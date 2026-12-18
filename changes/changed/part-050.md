# Changed — Bundle Modifications Report (Part 050 / 129)

- **Updated at**: `2026-12-19T01:32 JST`
- **Part**: `50 / 129` (**287** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 049](part-049.md) · [Part 051 →](part-051.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/266.js` (a7xjci.ad8fa6df → wnn0nb.b9159c50 · continued)

- **File**: `bundles/bloxd.io/chunks/js/266.js` (363 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e)

#### 29. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L885-L888` → after: `L428-L454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L428-L454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L428-L454) · [Before (L885-L888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L885-L888)

```diff
-         } catch (jU) {
-           console.error("[WorldCodeDirectorySync] Failed to write remote doc to disk", jU), this.bridge.setMessage(this.bridge.t("codeEditor:directorySyncError"), "warning")
-         } finally {
-           this.flushingDocText = !1, this.applying = !1, this.settleAfterApplying()
+         }(ee, qe) && Ne.add(ee.index))
+       }))), Pe.flatMap(((ee, Pe) => Ne.has(Pe) ? [] : [Pe]))
+     }
+ 
+     function IP(ee) {
+       if (!(ee instanceof MP.b)) return {
+         ok: !1,
+         reason: "failed"
+       };
+       if (435 === ee.httpCode) {
+         const Pe = ee.responseBody,
+           Ne = function(ee) {
+             return "string" === typeof ee && PP.includes(ee)
+           }(null === Pe || void 0 === Pe ? void 0 : Pe.reason) ? Pe.reason : "invalid";
+         return "disabled" === Ne ? (function() {
+           const ee = oP();
+ ... (11 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L891-L904` → after: `L457-L466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L457-L466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L457-L466) · [Before (L891-L904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L891-L904)

```diff
-       settleAfterApplying() {
-         this.flushDocTextToDisk(), this.recheckDiskFiles()
-       }
-       async recheckDiskFiles() {
-         if (this.running && this.handle && !this.applying && !this.recheckingDisk) {
-           this.recheckingDisk = !0;
-           try {
-             await this.onDiskFilesChanged(await (0, PU.B)(this.handle))
-           } catch (UU) {
-             console.error("[WorldCodeDirectorySync] Failed to re-check disk after sync", UU)
-           } finally {
-             this.recheckingDisk = !1
-           }
-         }
+       return 429 === ee.httpCode ? {
+         ok: !1,
+         reason: "rateLimited"
+       } : 413 === ee.httpCode || 400 === ee.httpCode ? {
+         ok: !1,
+         reason: "refused",
+         refusal: "invalid"
+       } : {
+         ok: !1,
+         reason: "failed"
```

#### 31. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L906-L929` → after: `L468-L508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L468-L508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L468-L508) · [Before (L906-L929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L906-L929)

```diff
-       async runInitialReconcileAndSync() {
-         if (this.handle && !this.reconcileInFlight) {
-           this.reconcileInFlight = !0;
-           try {
-             if (!await (0, PU.l)(this.handle, "readwrite")) return this.bridge.setMessage(this.bridge.t("codeEditor:directorySyncPermissionDenied"), "warning"), void(this.reconcileSettled = !0);
-             await this.bridge.pullLobbyFiles();
-             const jU = this.bridge.getLobbyFiles(),
-               eU = await (0, PU.B)(this.handle);
-             for (const UU of Object.keys(jU).filter(iU.e)) {
-               if (eU[UU] === PU.q) return void this.bridge.setMessage(`Move ${UU} outside the linked folder before syncing its placeholder.`, "warning");
-               eU[UU] = iU.k
-             }
-             if (jj(eU, jU)) {
-               for (const UU of Object.keys(jU).filter(iU.e)) await (0, PU.N)(this.handle, UU, iU.k);
-               return this.lastSynced = {
-                 ...eU
- ... (8 more removed lines; see GitHub link above)
+     }
+ 
+     function iP(ee) {
+       return (0, YP.postJsonWithMetricsCookiesAndJsonResponse)(`${yP.clientSideServerUrls.indexUrl}/index/player-report/submit`, ee, {
+         retries: 0
+       })
+     }
+     async function OP(ee) {
+       try {
+         if (!1 === AP || UP) return {
+           ok: !1,
+           reason: "disabled"
+         };
+         const Ne = {
+             ...ee,
+             text: ee.text.trim(),
+ ... (25 more added lines; see GitHub link above)
```

#### 32. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L931-L940` → after: `L510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L510) · [Before (L931-L940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L931-L940)

```diff
-               if ("local" === nU) {
-                 if (!this.bridge.canEditCode()) return this.bridge.setMessage(this.bridge.t("codeEditor:directorySyncNeedEdit"), "warning"), void(this.reconcileSettled = !0);
-                 await this.applyLocalTreeToLobby(eU);
-                 for (const UU of Object.keys(jU).filter(iU.e)) await (0, PU.N)(this.handle, UU, iU.k);
-                 this.lastSynced = {
-                   ...await (0, PU.B)(this.handle)
-                 }
-               } else await (0, PU.O)(this.handle, jU), this.lastSynced = {
-                 ...jU
-               }
+               return await iP(Pe)
```

#### 33. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L942-L944` → after: `L512-L514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L512-L514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L512-L514) · [Before (L942-L944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L942-L944)

```diff
-               return console.error("[WorldCodeDirectorySync] Reconcile failed", UU), this.bridge.setMessage(this.bridge.t("codeEditor:directorySyncError"), "warning"), void(this.reconcileSettled = !0)
-             } finally {
-               this.applying = !1, this.settleAfterApplying()
+               const Me = QP(ee, 0);
+               if (!(Ne instanceof MP.b) || 413 !== Ne.httpCode || JSON.stringify(Me) === JSON.stringify(Pe)) throw Ne;
+               return await iP(Me)
```

#### 34. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L946-L1025` → after: `L516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L516) · [Before (L946-L1025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L946-L1025)

```diff
-             this.beginWatch()
-           } finally {
-             this.reconcileInFlight = !1
-           }
-         }
-       }
-       async promptReconcile(UU) {
-         return await new Promise((jU => {
-           const eU = [{
-               choice: "local",
-               Button: aU.f,
-               labelKey: "directorySyncUseLocal",
-               descriptionKey: "directorySyncUseLocalDescription"
-             }, {
-               choice: "live",
-               Button: aU.f,
- ... (64 more removed lines; see GitHub link above)
+           }(Ye)
```

#### 35. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L1027-L1067` → after: `L518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L518) · [Before (L1027-L1067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L1027-L1067)

```diff
-           console.error("[WorldCodeDirectorySync] Lobby poll failed", UU)
-         }
-       }
-       async onDiskFilesChanged(UU) {
-         if (!this.running || !this.handle || this.applying) return;
-         if (!this.bridge.canEditCode()) return;
-         const jU = this.bridge.getLobbyFiles();
-         let eU = nj(UU, this.lastSynced);
-         for (const OU in jU)
-           if ((0, iU.e)(OU) && eU[OU] === PU.q) return void this.bridge.setMessage("Move binary schematic files outside the linked folder. Add them through the Code Editor.", "warning");
-         const nU = Object.keys(eU).filter((UU => (0, iU.e)(UU) && !(UU in jU)));
-         nU.length > 0 && this.bridge.setMessage("Add or rename schematics in the Code Editor. Unknown local schematic files are not uploaded.", "warning");
-         for (const OU of Object.keys(jU).filter(iU.e))(OU in eU || nU.length > 0 || !(OU in this.lastSynced)) && (eU[OU] = iU.k);
-         if (!jj(eU, UU)) {
-           this.applying = !0;
-           try {
- ... (25 more removed lines; see GitHub link above)
+           return IP(Pe)
```

#### 36. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L1069-L1105` → after: `L520-L526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L520-L526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L520-L526) · [Before (L1069-L1105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L1069-L1105)

```diff
-       }
-       async applyRemoteTreeToDisk(UU) {
-         if (!this.handle) return;
-         const jU = this.lastLobbySeen;
-         if (null === jU) return void(this.lastLobbySeen = {
-           ...UU
-         });
-         const eU = Object.keys(UU).filter((eU => jU[eU] !== UU[eU])),
-           nU = Object.keys(jU).filter((jU => !(jU in UU)));
-         if (0 !== eU.length || 0 !== nU.length) {
-           this.applying = !0;
-           try {
-             for (const jU of [...nU, ...eU]) try {
-               if (jU in UU) await (0, PU.N)(this.handle, jU, UU[jU]), this.lastSynced = {
-                 ...this.lastSynced,
-                 [jU]: UU[jU]
- ... (21 more removed lines; see GitHub link above)
+         const le = !0 === te.attachmentsRefused,
+           se = le ? [] : await fP(Array.isArray(te.uploads) ? te.uploads : [], Ne.files);
+         return {
+           ok: !0,
+           reportId: String(te.reportId),
+           attachmentsFailed: se.length,
+           attachmentsRefused: le
```

#### 37. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L1107-L1137` → after: `L528-L531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L528-L531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L528-L531) · [Before (L1107-L1137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L1107-L1137)

```diff
-       }
-       async renameLobbyEntryIfSwitched(UU, jU) {
-         const eU = function(UU, jU) {
-           const eU = (0, NU.e)(UU),
-             nU = (0, NU.e)(jU);
-           return eU && nU && eU !== nU ? {
-             from: eU,
-             to: nU
-           } : null
-         }(UU, jU);
-         return !!eU && (this.bridge.renameFile(eU.from, eU.to), await this.bridge.waitForLobbyPath(eU.to, !0), !0)
-       }
-       async applyLocalTreeToLobby(UU) {
-         var jU;
-         const eU = this.bridge.getActivePath();
-         await this.renameLobbyEntryIfSwitched(this.bridge.getLobbyFiles(), UU);
- ... (15 more removed lines; see GitHub link above)
+       } catch (Ne) {
+         return console.warn("A player report couldn't be sent", Ne instanceof Error ? Ne.name : ""), {
+           ok: !1,
+           reason: "failed"
```

#### 38. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L1161-L1188` → after: `L537-L557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L537-L557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L537-L557) · [Before (L1161-L1188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L1161-L1188)

```diff
-       const {
-         websocketUrl: UU,
-         gameNameWithVariation: jU,
-         lobbyName: eU
-       } = KU.gameBridge.latest("connectedGame");
-       return {
-         gsUrl: Kj.clientSideServerUrls.getHttpUrlFromWebSocketUrl(UU),
-         gameNameWithVariation: jU,
-         lobbyName: eU
-       }
-     }
-     async function wj(UU) {
-       const {
-         gsUrl: jU,
-         gameNameWithVariation: eU,
-         lobbyName: nU
- ... (12 more removed lines; see GitHub link above)
+       const [ee, Pe] = (0, Me.useState)(GP);
+       return (0, Me.useEffect)((() => {
+         const ee = () => {
+           Pe(GP())
+         };
+         return ee(), Ne = ee, TP.add(Ne), () => {
+           TP.delete(Ne)
+         };
+         var Ne
+       }), []), ee
+     }
+     var aP = Ne(38667),
+       bP = Ne(38675),
+       eN = Ne(1974),
+       PN = Ne(1874),
+       NN = Ne(1982),
+ ... (5 more added lines; see GitHub link above)
```

#### 39. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L1192-L1193` → after: `L561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L561) · [Before (L1192-L1193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L1192-L1193)

```diff
-         path: jU,
-         revision: eU
+         setApplySettingsCallback: Pe
```

#### 40. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L1195-L1215` → after: `L563-L584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L563-L584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L563-L584) · [Before (L1195-L1215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L1195-L1215)

```diff
-       const [FU, OU] = (0, nU.useState)(""), [pU, KU] = (0, nU.useState)(!1), [TU, wU] = (0, nU.useState)(0);
-       return (0, nU.useEffect)((() => {
-         let UU = !1;
-         return OU(""), KU(!1), wj({
-           action: "preview",
-           path: jU
-         }).then((jU => {
-           UU || OU(`data:image/webp;base64,${jU.previewBase64}`)
-         })).catch((jU => {
-           console.error("Could not load schematic preview", jU), UU || KU(!0)
-         })), () => {
-           UU = !0
-         }
-       }), [jU, eU, TU]), (0, IU.jsxs)("div", {
-         className: "SchematicPreview",
-         children: [FU && (0, IU.jsx)("img", {
- ... (5 more removed lines; see GitHub link above)
+       const {
+         clientEscMenuOptions: Ne
+       } = (0, Le.m)(["clientEscMenuOptions"]), [qe, ye] = (0, Me.useState)(!1), [Ye, te] = (0, Me.useState)(!1), [le, se] = (0, Me.useState)(6400), [Qe, xe] = (0, Me.useState)(3600), [Re, me] = (0, Me.useState)(!1), [he, ue] = (0, Me.useState)(!1);
+ 
+       function He(ee) {
+         const Pe = "screenshot" === ee ? te : ye;
+         Pe(!0);
+         const Ne = Re ? "normals" : he ? "depth" : null;
+         yN.devTools.downloadScene(ee, {
+           width: le,
+           height: Qe,
+           colouring: Ne
+         }).catch((ee => {
+           console.error("Couldn't download the scene", ee)
+         })).finally((() => {
+           Pe(!1)
+ ... (6 more added lines; see GitHub link above)
```

#### 41. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L1217-L1224` → after: `L586-L590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L586-L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L586-L590) · [Before (L1217-L1224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L1217-L1224)

```diff
-             className: "SmallTextLight",
-             role: "status",
-             children: "Preview unavailable."
-           }), (0, IU.jsx)(aU.f, {
-             onClick: () => {
-               wU(TU + 1)
-             },
-             children: "Retry preview"
+             className: "SettingLabel",
+             children: "Console logs"
+           }), (0, tN.jsx)(eN.e, {
+             onClick: YN.d,
+             children: "Open Console"
```

#### 42. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L1226-L1362` → after: `L592-L678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L592-L678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L592-L678) · [Before (L1226-L1362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L1226-L1362)

```diff
-         })]
-       })
-     }
-     var Jj = eU(6202);
- 
-     function Wj(UU) {
-       var jU;
-       let {
-         initialPath: eU,
-         onChanged: FU,
-         onClose: OU
-       } = UU;
-       const pU = "" === eU,
-         [KU, TU] = (0, nU.useState)(null),
-         [wU, qU] = (0, nU.useState)(eU),
-         [uU, lU] = (0, nU.useState)(!1),
- ... (121 more removed lines; see GitHub link above)
+         }), (0, tN.jsx)(qN.d, {
+           label: "Disable Ambient Occlusion",
+           checked: Ne.disableAmbientOcclusion,
+           onClick: ee => {
+             Le.d.setClientEscMenuOptions({
+               disableAmbientOcclusion: ee
+             }), Pe(qN.m)
+           },
+           circleInfoText: "Disables ambient occlusion which is the shadow effect that makes corners and crevices darker."
+         }), yN.devTools.supports("ambientLight") && (0, tN.jsx)(qN.i, {
+           name: "Ambient Lighting Intensity",
+           min: 0,
+           max: 1,
+           step: .01,
+           initValue: Ne.ambientLightIntensity,
+           onChange: ee => {
+ ... (71 more added lines; see GitHub link above)
```

#### 43. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L1364` → after: `L680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L680) · [Before (L1364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L1364)

```diff
-                   (0, Jj.e)(LU.current)
+                   He("screenshot")
```

#### 44. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L1366-L1369` → after: `L682-L684`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L682-L684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L682-L684) · [Before (L1366-L1369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L1366-L1369)

```diff
-                 children: "Upload Schematic"
-               }), (0, IU.jsx)(aU.f, {
-                 className: "InputGenericPopupButton",
-                 disabled: ZU || !BU,
+                 disabled: Ye,
+                 children: [Ye && (0, tN.jsx)(NN.b, {}), "Download Screenshot"]
+               }), (0, tN.jsxs)(eN.e, {
```

#### 45. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L1371-L1381` → after: `L686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR686) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L686) · [Before (L1371-L1381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L1371-L1381)

```diff
-                   !async function() {
-                     if (WU(!0), RU(""), !zU) try {
-                       const UU = await (0, AU.postJsonWithMetricsCookiesAndJsonResponse)(`${Kj.clientSideServerUrls.indexUrl}/index/schematic/get-owned-schematics`, {}, {
-                         retries: 0,
-                         minTimeout: 3e3
-                       });
-                       cU.current && fU(UU)
-                     } catch (UU) {
-                       console.error("Could not load profile schematics", UU), cU.current && (WU(!1), RU("Could not load your schematics. Try again."))
-                     }
-                   }()
+                   He("glb")
```

#### 46. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L1383` → after: `L688-L689`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L688-L689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L688-L689) · [Before (L1383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L1383)

```diff
-                 children: "Choose from profile"
+                 disabled: qe,
+                 children: [qe && (0, tN.jsx)(NN.b, {}), "Download GLB"]
```

#### 47. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L1459-L1461` → after: `L692-L694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L692-L694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L692-L694) · [Before (L1459-L1461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L1459-L1461)

```diff
-           }) : KU && (0, IU.jsx)("div", {
-             className: "SmallTextLight",
-             children: "This schematic is no longer in the project."
+           }), (0, tN.jsx)("div", {
+             className: "SettingBox SettingsBoxWarning",
+             children: 'To download GLB of scene with textures you need to "Disable Block Texture Atlas" in graphic settings first (you will need to reload the page to apply the setting).'
```

#### 48. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L1468-L1478` → after: `L722-L749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L722-L749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L722-L749) · [Before (L1468-L1478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L1468-L1478)

```diff
-       if ("string" !== typeof UU) return null;
-       try {
-         const jU = JSON.parse(UU);
-         return (0, NU.l)(null === jU || void 0 === jU ? void 0 : jU.worldCodeEngine) && "boolean" === typeof jU.engineLocked && function(UU) {
-           if (null === UU) return !0;
-           const jU = null === UU || void 0 === UU ? void 0 : UU.location;
-           return "string" === typeof(null === UU || void 0 === UU ? void 0 : UU.reason) && (null === jU || "string" === typeof(null === jU || void 0 === jU ? void 0 : jU.path) && Number.isInteger(jU.line))
-         }(jU.fallback) ? jU : (console.error("[CodeCollab] Malformed engine settings", UU), null)
-       } catch (jU) {
-         return console.error("[CodeCollab] Failed to parse engine settings", jU), null
-       }
+       let {
+         preview: Pe
+       } = ee;
+       const {
+         t: Ne
+       } = (0, se.D)(), Me = (0, DN.k)(Pe, "store:retiredRankRefundText"), qe = Pe.premiumCurrency.toLocaleString();
+       return (0, tN.jsx)(tN.Fragment, {
+         children: Ne("store:retiredRankRefundText", {
+           time: Me,
+           amount: qe,
+           superFriendLimit: (0, KN.d)([FN.q.rank]),
+           friendLimit: (0, KN.d)([])
+         })
+       })
+     }
+ 
+ ... (12 more added lines; see GitHub link above)
```

#### 49. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L1483-L1484` → after: `L754`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR754) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L754) · [Before (L1483-L1484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L1483-L1484)

```diff
-         length: jU,
-         worldCodeOtherFilesLength: eU
+         className: Pe
```

#### 50. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L1487-L1510` → after: `L757-L795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR757) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L757-L795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L757-L795) · [Before (L1487-L1510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L1487-L1510)

```diff
-         t: nU,
-         selectedLanguage: FU
-       } = (0, RU.P)(), OU = void 0 !== eU, pU = OU ? (TU = eU, (KU = jU) >= (0, oU.H)(TU) ? "full" : KU + TU >= 48e4 ? "counter" : "none") : function(UU) {
-         return UU >= oU.e ? "full" : UU >= 3e4 ? "counter" : "none"
-       }(jU);
-       var KU, TU;
-       const wU = "full" === pU ? OU ? "codeEditor:worldCodeFull" : "codeEditor:codeBlockFull" : "codeEditor:codeBlockLength",
-         qU = (0, RU.t)(FU.code, wU),
-         uU = (OU ? oU.P : oU.e).toLocaleString(qU),
-         AU = OU ? jU + eU : jU;
-       return (0, IU.jsxs)(IU.Fragment, {
-         children: ["counter" === pU && (0, IU.jsx)("div", {
-           className: "CodeEditorLengthNotice CodeEditorLengthCounter",
-           children: nU(wU, {
-             length: AU.toLocaleString(qU),
-             max: uU
- ... (8 more removed lines; see GitHub link above)
+         t: Ne
+       } = (0, se.D)(), [qe, ye] = (0, Me.useState)(!1);
+       return (0, tN.jsx)(eN.i, {
+         className: Pe,
+         loading: qe,
+         analyticsClick: {
+           id: "store.retired_rank_refund"
+         },
+         onClick: () => {
+           ye(!0), async function() {
+             let ee;
+             try {
+               ee = await (0, zN.k)()
+             } catch (Pe) {
+               return void pN("loading the preview", Pe, "store:rankCheckFailed")
+             }
+ ... (23 more added lines; see GitHub link above)
```

#### 51. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L1516-L1517` → after: `L808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L808) · [Before (L1516-L1517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L1516-L1517)

```diff
-         fallback: jU,
-         onGoToLine: eU
+         className: Pe
```

#### 52. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L1521-L1539` → after: `L812-L829`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L812-L829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L812-L829) · [Before (L1521-L1539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L1521-L1539)

```diff
-       } = (0, RU.P)(), {
-         location: FU
-       } = jU;
-       return (0, IU.jsxs)("div", {
-         className: "CodeEditorEngineNotice",
-         children: [nU("codeEditorEngine:notice", {
-           reason: jU.reason
-         }), FU && (0, IU.jsxs)(IU.Fragment, {
-           children: [" ", (0, IU.jsx)("button", {
-             type: "button",
-             className: "CodeEditorEngineNoticeLink",
-             onClick: () => {
-               eU(FU.path, FU.line)
-             },
-             children: nU("codeEditorEngine:goToLine", {
-               line: String(FU.line)
- ... (3 more removed lines; see GitHub link above)
+       } = (0, se.D)(), Me = function() {
+         const {
+           userContext: ee
+         } = (0, ye.d)(), {
+           superRankInfo: Pe
+         } = ee, Ne = (0, VN.uc)(Pe) ? Pe.tier : null, Me = null === Ne ? null : (0, FN.k)(Ne), qe = null === Me ? null : {
+           entitlementId: Me,
+           placementId: (0, SN.s)(FN.g.id).placementId
+         }, Ye = (0, oN.e)(qe, null !== Ne || ee.ranksMayChange);
+         return {
+           ...Ye,
+           tierId: null === Ye.subscription ? null : Ne
+         }
+       }();
+       return (0, tN.jsx)(gN.c, {
+         management: Me,
+ ... (2 more added lines; see GitHub link above)
```

#### 53. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L1542-L1568` → after: `L832-L840`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR832) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L832-L840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L832-L840) · [Before (L1542-L1568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L1542-L1568)

```diff
-     var tj = eU(42588),
-       Hj = eU(8137),
-       Dj = eU(42635),
-       Rj = eU(6948),
-       Lj = eU(42641),
-       Sj = eU(42643),
-       cj = eU(42655),
-       Nj = eU(42664),
-       Xj = eU(91),
-       oj = eU(1173),
-       Ej = eU(42667);
-     const Bj = ["chat", "console", "worldView", "docs", "ai"],
-       Zj = {
-         chat: "codeEditorChat:title",
-         console: "codeEditorConsole:title",
-         worldView: "codeEditorWorld:title",
- ... (11 more removed lines; see GitHub link above)
+     var rN = Ne(3235),
+       BN = Ne(4657),
+       CN = Ne(2742),
+       fN = Ne(4728),
+       IN = Ne(4628),
+       iN = Ne(2212),
+       ON = Ne(4772),
+       cN = Ne(10064),
+       aN = Ne(10070);
```

#### 54. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L1572-L1573` → after: `L869-L872`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR869) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L869-L872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L869-L872) · [Before (L1572-L1573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L1572-L1573)

```diff
-         ids: [UU],
-         active: UU
+         text: Pe(me, {
+           date: he
+         }),
+         manageUrl: He
```

#### 55. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L1576-L1581` → after: `L875-L878`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR875) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L875-L878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L875-L878) · [Before (L1576-L1581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L1576-L1581)

```diff
-     const Gj = {
-       left: [Ij("chat")],
-       right: [Ij("worldView"), Ij("docs"), Ij("ai")],
-       top: [],
-       bottom: [Ij("console")]
-     };
+     var eM = Ne(5206),
+       PM = Ne(5274),
+       NM = Ne(1373),
+       MM = Ne.n(NM);
```

#### 56. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L1584-L1606` → after: `L881-L914`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR881) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L881-L914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L881-L914) · [Before (L1584-L1606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L1584-L1606)

```diff
-       return "left" === UU || "right" === UU
-     }
- 
-     function Vj(UU, jU) {
-       return Yj.find((eU => UU[eU].some((UU => UU.ids.includes(jU)))))
-     }
- 
-     function yj(UU, jU) {
-       return UU[Vj(UU, jU)].find((UU => UU.ids.includes(jU)))
-     }
- 
-     function ij(UU, jU) {
-       return Object.fromEntries(Yj.map((eU => [eU, UU[eU].map(jU).filter((UU => UU.ids.length > 0))])))
-     }
- 
-     function gj(UU, jU) {
- ... (7 more removed lines; see GitHub link above)
+       let {
+         subscribable: Pe,
+         days: Ne,
+         price: qe,
+         buying: ye,
+         onBuyDays: Ye
+       } = ee;
+       const {
+         t: te
+       } = (0, se.D)(), [le, Qe] = (0, Me.useState)(CN.subscriptionsSold), xe = (0, eM.e)(Pe && le), Re = Pe && le && !xe;
+       return (0, tN.jsxs)(tN.Fragment, {
+         children: [Pe && (0, tN.jsx)("div", {
+           className: "AccountSettingsHyperRankSubscribe",
+           children: (0, tN.jsx)(PM.c, {
+             onOfferedChange: Qe,
+             source: "accountSettings"
+ ... (18 more added lines; see GitHub link above)
```

#### 57. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L1609-L1618` → after: `L921-L953`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR921) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L921-L953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L921-L953) · [Before (L1609-L1618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L1609-L1618)

```diff
-     function Qj(UU, jU, eU) {
-       if ("join" in eU) return eU.join === jU ? UU : ij(UU, (UU => {
-         const nU = gj(UU, jU);
-         return nU.ids.includes(eU.join) ? {
-           ids: [...nU.ids, jU],
-           active: jU
-         } : nU
-       }));
-       const nU = ij(UU, (UU => gj(UU, jU)));
-       return nU[eU.dock].push(Ij(jU)), nU
+     function sM() {
+       const {
+         t: ee
+       } = (0, se.D)(), {
+         data: Pe,
+         failed: Ne
+       } = (0, IN.i)(tM.c, !0);
+       return 0 === (null === Pe || void 0 === Pe ? void 0 : Pe.length) || null === Pe && !Ne ? null : (0, tN.jsxs)("div", {
+         className: "SettingBox AccountSettingsPaymentHistory",
+         children: [(0, tN.jsx)("div", {
+           className: "AccountSettingsLabel",
+           children: ee("paymentHistory:title")
+         }), null === Pe && Ne && (0, tN.jsx)("div", {
+           className: "AccountSettingsPaymentHistoryError",
+           children: ee("paymentHistory:loadFailed")
+         }), null !== Pe && (0, tN.jsx)("ul", {
+ ... (17 more added lines; see GitHub link above)
```

#### 58. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L1621-L1625` → after: `L965-L966`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR965) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L965-L966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L965-L966) · [Before (L1621-L1625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L1621-L1625)

```diff
-     function Cj(UU, jU) {
-       return yj(UU, jU).active === jU ? UU : ij(UU, (UU => UU.ids.includes(jU) ? {
-         ...UU,
-         active: jU
-       } : UU))
+     function dM() {
+       return QM.h ? (0, tN.jsx)(VM, {}) : null
```

#### 59. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L1628-L1635` → after: `L969-L1037`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR969) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L969-L1037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L969-L1037) · [Before (L1628-L1635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L1628-L1635)

```diff
-     function mj(UU, jU) {
-       return ij(UU, (UU => {
-         const eU = UU.ids.filter((UU => jU.includes(UU)));
-         return {
-           ids: eU,
-           active: eU.includes(UU.active) ? UU.active : eU[0]
-         }
-       }))
+     function VM() {
+       var ee;
+       const {
+         t: Pe
+       } = (0, se.D)(), {
+         data: Ne,
+         failed: Me
+       } = (0, xM.h)(), qe = (0, oN.e)(RM.h, !0), ye = null !== (ee = null === Ne || void 0 === Ne ? void 0 : Ne.active) && void 0 !== ee ? ee : [], Ye = null !== Ne && (Ne.ownedCores > 0 || ye.length > 0) || null !== qe.subscription && (null !== Ne || Me), te = null !== Ne && qe. … [truncated]
+       return Ye || null !== le ? (0, tN.jsxs)("div", {
+         className: "SettingBox AccountSettingsMemberCores",
+         children: [(0, tN.jsxs)("div", {
+           className: "AccountSettingsLabel AccountSettingsLabelMemberCores",
+           children: [(0, tN.jsx)(HM.c, {}), Pe("memberCores:planName"), null !== Ne && Ne.ownedCores > 0 && (0, tN.jsxs)("div", {
+             className: "AccountSettingsMemberCoresFree",
+             children: ["(", Pe("memberCores:freeCount", {
+               free: String(Ne.freeCores),
+ ... (53 more added lines; see GitHub link above)
```

#### 60. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L1638-L1642` → after: `L1043-L1057`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR1043) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L1043-L1057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L1043-L1057) · [Before (L1638-L1642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L1638-L1642)

```diff
-     function kj(UU, jU) {
-       return Yj.every((eU => UU[eU].length === jU[eU].length && UU[eU].every(((UU, nU) => {
-         const FU = jU[eU][nU];
-         return UU.active === FU.active && UU.ids.length === FU.ids.length && UU.ids.every(((UU, jU) => FU.ids[jU] === UU))
-       }))))
+     function jM() {
+       WN.NotificationProvider.showCustomPopup({
+         body: ee => (0, tN.jsx)(ZM.c, {
+           initialCode: null,
+           onSpend: () => {
+             ee(), (0, rN.o)({
+               mode: "self",
+               source: "giftCardRedeem"
+             })
+           }
+         }),
+         middleScreenPopupClassName: "GiftCardRedeemPopup",
+         ignoreBackgroundPress: !0,
+         unlockPointerKey: "GiftCardRedeemPopup"
+       })
```

#### 61. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L1666-L1667` → after: `L1060-L1073`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR1060) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L1060-L1073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L1060-L1073) · [Before (L1666-L1667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L1666-L1667)

```diff
-     function bj(UU) {
-       sj.set(Cj(sj.get(), UU))
+     function KM() {
+       const {
+         t: ee
+       } = (0, se.D)();
+       return (0, SM.h)() ? (0, tN.jsxs)("div", {
+         className: "SettingBox",
+         children: [(0, tN.jsx)("div", {
+           className: "AccountSettingsLabel",
+           children: ee("giftCardRedeem:settingsLabel")
+         }), (0, tN.jsx)(FM.d, {
+           onClick: jM,
+           children: ee("giftCardRedeem:link")
+         })]
+       }) : null
```

#### 62. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L1672-L1677` → after: `L1100-L1101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR1100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L1100-L1101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L1100-L1101) · [Before (L1672-L1677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L1672-L1677)

```diff
-         ids: jU,
-         front: eU,
-         closers: nU,
-         activate: FU,
-         onPress: OU,
-         consumeClick: pU
+         warnings: Pe,
+         subscriptions: Ne
```

#### 63. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L1681-L1764` → after: `L1105-L1131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR1105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L1105-L1131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L1105-L1131) · [Before (L1681-L1764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L1681-L1764)

```diff
-       } = (0, RU.P)();
-       return (0, IU.jsx)("div", {
-         className: "PanelTabStrip",
-         role: "tablist",
-         "data-pad-tabs": "2",
-         children: jU.map((UU => {
-           const jU = KU(Zj[UU]),
-             TU = nU[UU],
-             wU = "worldView" === UU && UU !== eU;
-           return (0, IU.jsxs)("div", {
-             className: DU()("PanelTab", {
-               Front: UU === eU,
-               Closable: !!TU,
-               Paused: wU
-             }),
-             children: [(0, IU.jsxs)("button", {
- ... (68 more removed lines; see GitHub link above)
+       } = (0, se.D)();
+       return (0, tN.jsxs)("div", {
+         className: "DeleteAccountSubtitle",
+         children: [Pe.map((ee => (0, tN.jsx)("div", {
+           className: "DeleteAccountSubtitleWarning",
+           children: Me(ee)
+         }, ee))), null === Ne && (0, tN.jsx)("div", {
+           className: "DeleteAccountSubtitleNote",
+           children: Me("auth:deleteAccountSubscriptionsLoadFailed")
+         }), null !== Ne && Ne.length > 0 && (0, tN.jsxs)(tN.Fragment, {
+           children: [(0, tN.jsx)("div", {
+             className: "DeleteAccountSubtitleNote",
+             children: Me("auth:deleteAccountStoreSubscriptions")
+           }), (0, tN.jsx)(AM.c, {
+             className: "DeleteAccountSubtitleLinks",
+             links: Ne.map((ee => {
+ ... (11 more added lines; see GitHub link above)
```

#### 64. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L1770-L1781` → after: `L1137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR1137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L1137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L1137) · [Before (L1770-L1781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L1770-L1781)

```diff
-         dock: jU,
-         groups: eU,
-         groupKey: nU,
-         size: FU,
-         hostFor: OU,
-         closers: pU,
-         worldExpanded: KU,
-         movable: TU,
-         onPress: wU,
-         consumeClick: qU,
-         activate: uU,
-         hint: AU
+         deletion: Pe
```

#### 65. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L1867-L2025` → after: `L1140-L1155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR1140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L1140-L1155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L1140-L1155) · [Before (L1867-L2025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L1867-L2025)

```diff
-         left: eU,
-         top: nU,
-         width: FU,
-         height: OU
-       } = UU;
-       return jU ? {
-         left: eU,
-         top: nU + OU / 2,
-         width: FU,
-         height: OU / 2
-       } : {
-         left: eU + FU / 2,
-         top: nU,
-         width: FU / 2,
-         height: OU
-       }
- ... (143 more removed lines; see GitHub link above)
+         t: Ne,
+         selectedLanguage: Me
+       } = (0, se.D)(), qe = ee => null === ee ? "" : (0, se.g)(Me.code, Pe.message, ee, {
+         dateStyle: "medium"
+       });
+       return (0, tN.jsxs)("div", {
+         className: "DeleteAccountSubtitle",
+         children: [Ne(Pe.message, {
+           date: qe(Pe.erasesAt),
+           until: qe(Pe.keptUntil),
+           reviewDate: qe(Pe.reviewAt)
+         }), (0, tN.jsx)("div", {
+           className: "DeleteAccountSubtitleNote",
+           children: Ne("auth:accountDeletionFooter")
+         })]
+       })
```

#### 66. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L2027-L2042` → after: `L1157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR1157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L1157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L1157) · [Before (L2027-L2042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L2027-L2042)

```diff
-     const ue = {
-       left: {
-         name: "arrow-left"
-       },
-       right: {
-         name: "arrow-left",
-         flip: "horizontal"
-       },
-       top: {
-         name: "arrow-up"
-       },
-       bottom: {
-         name: "arrow-up",
-         flip: "vertical"
-       }
-     };
+     var EM = Ne(7321);
```

#### 67. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L2044-L2047` → after: `L1159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR1159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L1159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L1159) · [Before (L2044-L2047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L2044-L2047)

```diff
-     function Ae(UU) {
-       let {
-         drag: jU
-       } = UU;
+     function TM() {
```

#### 68. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L2050-L2059` → after: `L1165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR1165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L1165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L1165) · [Before (L2050-L2059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L2050-L2059)

```diff
-       } = (0, RU.P)(), {
-         main: nU,
-         guides: FU,
-         target: OU
-       } = jU, pU = UU => ({
-         left: UU.left - nU.left,
-         top: UU.top - nU.top,
-         width: UU.width,
-         height: UU.height
-       }), KU = FU.some((UU => "compass" === UU.kind)), TU = jU.x - nU.left > nU.width - 200;
+       } = (0, se.D)(), [qe, Ye] = (0, Me.useState)(!1), [te, Qe] = (0, Me.useState)(null), [xe, Re] = (0, Me.useState)(null), me = (0, pM.d)(), he = Pe || qe, ue = qe || Pe && (null === xe || void 0 === xe ? void 0 : xe.account) === ee.whamm;
```

#### 69. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L2061-L2095` → after: `L1167-L1225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR1167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L1167-L1225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L1167-L1225) · [Before (L2061-L2095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L2061-L2095)

```diff
-         className: "PanelDockGuides",
-         children: [OU && (0, IU.jsx)("div", {
-           className: "PanelDockPreview",
-           style: pU(OU.preview)
-         }), KU && (0, IU.jsx)(lU.c, {
-           level: 2,
-           className: "PanelDockCompassPlate",
-           style: pU(Fe(jU.code))
-         }), FU.map((UU => {
-           const jU = UU.arrow && ue[UU.arrow];
-           return (0, IU.jsxs)("div", {
-             className: DU()("PanelDockGuide", `PanelDockGuide-${UU.kind}`, {
-               Targeted: UU === OU
-             }),
-             style: pU({
-               left: UU.x - 20,
- ... (19 more removed lines; see GitHub link above)
+         className: "AccountSettingsDeleteAccount",
+         children: [(0, tN.jsxs)(FM.d, {
+           onClick: async function() {
+             if (!qe) {
+               Ye(!0);
+               try {
+                 const Pe = await async function() {
+                   const [Pe, Me] = await Promise.all([(0, cN.d)(), gM(ee)]);
+                   if (!me.current) return WM.e.ok();
+                   const qe = (0, kM.d)(ee.getPlayerName(), !le.featureFlags.canSeeRealPlayerNames);
+                   if (!0 !== await WN.NotificationProvider.showPromptPopup({
+                       title: "auth:deleteAccountPopupTitleNamed",
+                       textOpts: {
+                         title: {
+                           playerName: qe
+                         }
+ ... (43 more added lines; see GitHub link above)
```

#### 70. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L2097-L2101` → after: `L1227-L1233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR1227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L1227-L1233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L1227-L1233) · [Before (L2097-L2101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L2097-L2101)

```diff
-           children: [eU(Zj[jU.id]), OU && "join" in OU.place && (0, IU.jsx)("div", {
-             className: "PanelDockDragNote",
-             children: eU(OU.keepsCodeRoom ? "codeEditorPanels:joinsForCode" : "codeEditorPanels:joins", {
-               group: eU(Zj[OU.place.join])
-             })
+           className: "AccountSettingsDeleteAccountLink",
+           disabled: he,
+           children: [Ne("auth:deleteAccount"), ue ? (0, tN.jsx)("span", {
+             className: "DeletingAccountLoader",
+             children: (0, tN.jsx)(NN.b, {})
+           }) : (0, tN.jsx)(PN.b, {
+             name: "arrow-up-right-from-square"
```

#### 71. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L2111-L2160` → after: `L1243-L1244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR1243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L1243-L1244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L1243-L1244) · [Before (L2111-L2160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L2111-L2160)

```diff
-       (0, nU.useEffect)((() => {
-         if (!UU) return;
-         const eU = UU => {
-           if ("Escape" === UU.key) {
-             if (!(0, Je.v)(jU)) return;
-             UU.stopPropagation(), UU.preventDefault(), jU()
-           } else eU = UU.code, Object.entries(fU.x).some((UU => {
-             let [jU, nU] = UU;
-             const FU = le.f[jU];
-             return FU.includes("ui") && !FU.includes("core") && nU.includes(eU)
-           })) && !(0, We.isTextEntry)(UU.target) && UU.preventDefault();
-           var eU
-         };
-         window.addEventListener("keydown", eU, !0);
-         const nU = (0, Je.p)(jU);
-         return () => {
- ... (34 more removed lines; see GitHub link above)
+       const Ne = ee ? ["auth:deleteAccountPromptWarning"] : [Pe ? "auth:deleteGuestAccountLossWarning" : "auth:deleteGuestAccountWarning"];
+       return (0, de.isDiscordClient)() ? [...Ne, "auth:discordActivityKickWarning"] : Ne
```

#### 72. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L2162-L2244` → after: `L1246-L1255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR1246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L1246-L1255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L1246-L1255) · [Before (L2162-L2244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L2162-L2244)

```diff
- 
-     function te(UU, jU, eU) {
-       const [FU, OU] = (0, nU.useState)(null), pU = (0, nU.useRef)({
-         layout: UU,
-         shown: jU,
-         onDrop: eU
-       });
-       pU.current = {
-         layout: UU,
-         shown: jU,
-         onDrop: eU
-       };
-       const KU = (0, nU.useRef)(null),
-         TU = (0, nU.useRef)(!1);
-       ae(null !== FU, (0, nU.useCallback)((() => {
-         var UU;
- ... (67 more removed lines; see GitHub link above)
+     async function gM(ee) {
+       try {
+         const {
+           accountCreatedAt: Pe
+         } = await (0, JM.m)(dN.c.getPlayerProfile(ee, {
+           lowerCaseName: ee.getPlayerName().toLowerCase()
+         }), 5e3, "The player's profile got no answer in 5 s");
+         return null !== Pe && Date.now() - Pe >= 7 * VN.i
+       } catch (Pe) {
+         return console.error("Delete Account: loading the account's age failed, so the prompt asks for its name:", Pe), !0
```

#### 73. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L2265-L2270` → after: `L1264-L1311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR1264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L1264-L1311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L1264-L1311) · [Before (L2265-L2270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L2265-L2270)

```diff
-         layout: jU
-       } = He();
-       return function(UU, jU) {
-         const eU = mj(UU, jU);
-         return Yj.flatMap((UU => eU[UU].map((UU => UU.active))))
-       }(jU, UU)
+         t: ee
+       } = (0, se.D)(), {
+         data: Pe,
+         failed: Ne
+       } = (0, IN.i)(GM.c, !0), Me = null === Pe ? null : (0, GM.d)(Pe);
+       return (0, tN.jsxs)("div", {
+         className: "SettingBox BlockedAndIgnoredPlayers",
+         children: [(0, tN.jsx)("div", {
+           className: "AccountSettingsLabel",
+           children: ee("settingsMenu:blockedAndIgnoredPlayers")
+         }), null === Me && !Ne && (0, tN.jsx)(NN.b, {}), null === Me && Ne && (0, tN.jsxs)("div", {
+           className: "BlockedAndIgnoredPlayersError",
+           children: [ee("settingsMenu:blockedAndIgnoredPlayersLoadFailed"), (0, tN.jsx)(eN.e, {
+             className: "SmallTextLight",
+             onClick: () => {
+               GM.c.refresh()
+ ... (32 more added lines; see GitHub link above)
```

#### 74. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L2272-L2273` → after: `L1313-L1314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR1313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L1313-L1314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L1313-L1314) · [Before (L2272-L2273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L2272-L2273)

```diff
- 
-     function Re(UU) {
+     const fM = (0, Me.memo)((function(ee) {
+       var Pe;
```

#### 75. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L2275-L2277` → after: `L1316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR1316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L1316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L1316) · [Before (L2275-L2277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L2275-L2277)

```diff
-         panels: jU,
-         worldExpanded: eU,
-         children: FU
+         inGame: Ne
```

#### 76. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L2280-L2305` → after: `L1319-L1382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR1319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L1319-L1382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L1319-L1382) · [Before (L2280-L2305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L2280-L2305)

```diff
-         t: OU
-       } = (0, RU.P)(), {
-         narrow: pU,
-         layout: KU,
-         setLayout: TU
-       } = He(), wU = !pU && !eU, qU = Bj.filter((UU => !1 !== jU[UU])), uU = UU => jU[UU], [AU] = (0, nU.useState)((() => new Map)), lU = (0, nU.useRef)(KU), JU = (0, nU.useRef)(null);
-       kj(lU.current, KU) || (JU.current ??= function(UU) {
-         const jU = [],
-           eU = document.activeElement;
-         let nU = null;
-         for (const FU of UU) {
-           for (const UU of FU.querySelectorAll("*")) 0 === UU.scrollTop && 0 === UU.scrollLeft || jU.push([UU, UU.scrollTop, UU.scrollLeft]);
-           eU instanceof HTMLElement && FU.contains(eU) && (nU = () => eU)
-         }
-         return () => {
-           var UU, eU;
- ... (10 more removed lines; see GitHub link above)
+         t: qe,
+         selectedLanguage: Ye
+       } = (0, se.D)(), {
+         hideSocialLocationFrom: te
+       } = (0, Le.m)(["hideSocialLocationFrom"]), Qe = (0, CN.usePurchasesAllowed)(), xe = (0, zM.k)();
+       (0, TN.h)();
+       const Re = (0, sN.d)(),
+         {
+           userContext: he,
+           isUserContextUpdating: ue
+         } = (0, ye.d)(),
+         He = (0, VN.cc)((0, se.s)(Ye.code, "general:timeLeft"), he.superRankInfo),
+         Xe = null === (Pe = bN(!0)) || void 0 === Pe ? void 0 : Pe.text,
+         de = Date.now(),
+         Ve = (0, ZN.k)(de),
+         Fe = (0, SN.A)(de),
+ ... (48 more added lines; see GitHub link above)
```

#### 77. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L2307-L2310` → after: `L1384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR1384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L1384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L1384) · [Before (L2307-L2310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L2307-L2310)

```diff
-         if (!WU) return;
-         const UU = setTimeout((() => {
-           aU(null)
-         }), 5e3);
+         const ee = setInterval(Re, 1e3);
```

#### 78. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L2312` → after: `L1386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR1386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L1386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L1386) · [Before (L2312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L2312)

```diff
-           clearTimeout(UU)
+           clearInterval(ee)
```

#### 79. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L2314-L2405` → after: `L1388-L1408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR1388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L1388-L1408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L1388-L1408) · [Before (L2314-L2405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L2314-L2405)

```diff
-       }), [WU]);
-       const zU = (0, nU.useCallback)(((UU, jU) => {
-           aU({
-             front: UU,
-             content: OU("codeEditorPanels:joinedForCode", {
-               panel: OU(Zj[UU]),
-               group: OU(Zj[jU])
-             })
-           })
-         }), [OU]),
-         fU = (0, nU.useCallback)(((UU, jU, eU) => {
-           TU(Qj(sj.get(), UU, jU)), eU && "join" in jU && zU(UU, jU.join)
-         }), [TU, zU]),
-         {
-           drag: tU,
-           press: HU,
- ... (76 more removed lines; see GitHub link above)
+       }), [Re]), (0, Me.useEffect)((() => {
+         if (!fe || ue) return;
+         let ee = !1;
+         return Ce(!0), re([]), dN.c.getPlayerProfile(he, {
+           lowerCaseName: he.getPlayerName().toLowerCase()
+         }).then((Pe => {
+           ee || re(Pe.socialLinks)
+         })).catch((ee => {
+           console.error("Failed to load social links", ee)
+         })).finally((() => {
+           ee || Ce(!1)
+         })), () => {
+           ee = !0
+         }
+       }), [fe, ue, he]);
+       const ie = (0, tN.jsxs)("div", {
+ ... (5 more added lines; see GitHub link above)
```

#### 80. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L2407-L2428` → after: `L1410-L1415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR1410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L1410-L1415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L1410-L1415) · [Before (L2407-L2428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L2407-L2428)

```diff
-           children: [YU("top"), (0, IU.jsx)("div", {
-             className: "CodeEditorCentreRow",
-             children: FU
-           }), YU("bottom")]
-         }), YU("right"), tU && (0, IU.jsx)(Ae, {
-           drag: tU
-         }), qU.map((UU => (0, Xj.createPortal)(uU(UU).content, cU(UU), UU)))]
-       })
-     }
- 
-     function Le(UU) {
-       let {
-         label: jU,
-         hint: eU
-       } = UU;
-       return (0, IU.jsxs)("span", {
- ... (6 more removed lines; see GitHub link above)
+           onClick: Ne ? void 0 : () => {
+             me.h.close()
+           },
+           children: [(0, tN.jsx)(PN.b, {
+             name: "arrow-up-right-from-square"
+           }), " ", qe(Ne ? "profileCard:viewProfileLeavesGame" : "profileCard:viewProfile")]
```

#### 81. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L2430-L2449` → after: `L1417-L1551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR1417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L1417-L1551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L1417-L1551) · [Before (L2430-L2449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L2430-L2449)

```diff
-       })
-     }
- 
-     function Se(UU) {
-       let {
-         label: jU,
-         hint: eU,
-         checked: nU,
-         onChange: FU
-       } = UU;
-       return (0, IU.jsxs)("label", {
-         className: "CodeEditorMoreOptionsRow CodeEditorOptionSwitch",
-         children: [(0, IU.jsx)(Le, {
-           label: jU,
-           hint: eU
-         }), (0, IU.jsx)(Rj.d, {
- ... (4 more removed lines; see GitHub link above)
+       });
+       return (0, tN.jsxs)("div", {
+         className: "SettingsMenuRightInner AccountSettings",
+         children: [Ne && (0, tN.jsx)(yM.e, {
+           level: 3,
+           className: "AccountSettingsInGameWarning",
+           children: qe("settingsMenu:accountSettingsInGameWarning")
+         }), Ne && (0, tN.jsx)("div", {
+           className: "SettingBox AccountSettingsInGameProfile SmallTextLight",
+           children: ie
+         }), (0, tN.jsxs)("div", {
+           ref: Te,
+           className: MM()("AccountSettingsLockable", {
+             AccountSettingsLocked: Ne
+           }),
+           "data-pad-ignore": Ne || void 0,
+ ... (119 more added lines; see GitHub link above)
```

#### 82. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L2452-L2467` → after: `L1554-L1560`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR1554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L1554-L1560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L1554-L1560) · [Before (L2452-L2467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L2452-L2467)

```diff
-     }
- 
-     function ce(UU) {
-       let {
-         setting: jU,
-         label: eU,
-         hint: nU
-       } = UU;
-       const [FU, OU] = (0, cj.u)(jU);
-       return (0, IU.jsx)(Se, {
-         label: eU,
-         hint: nU,
-         checked: FU,
-         onChange: OU
-       })
-     }
+     }));
+     var IM = Ne(38777),
+       iM = Ne(5255),
+       OM = Ne(38792),
+       cM = Ne(2705),
+       aM = Ne(12894),
+       bM = Ne(38795);
```

#### 83. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L2472-L2490` → after: `L1565-L1570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR1565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L1565-L1570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L1565-L1570) · [Before (L2472-L2490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L2472-L2490)

```diff
-       } = (0, RU.P)(), jU = (0, Dj.d)(), eU = (0, Dj.f)();
-       return jU ? (0, IU.jsx)(IU.Fragment, {
-         children: ["logs", "errors"].map((nU => {
-           var FU;
-           const OU = tj.q[nU],
-             pU = jU.state.rules.find((UU => UU.key === OU));
-           return pU ? (0, IU.jsx)(Se, {
-             label: UU("logs" === nU ? "codeEditorConsole:logsInChat" : "codeEditorConsole:errorsInChat"),
-             hint: UU("codeEditorConsole:inChatHint"),
-             checked: null !== (FU = eU.get(OU)) && void 0 !== FU ? FU : !0 === pU.value,
-             onChange: UU => {
-               eU.hold(OU, UU, jU.send({
-                 type: "setRule",
-                 key: OU,
-                 value: UU
-               }, `rule:${OU}`))
- ... (3 more removed lines; see GitHub link above)
+       } = (0, se.D)();
+       return (0, cM.m)("localPlayerAlive") ? (0, tN.jsx)(aM.b, {
+         icon: "camera-alt",
+         title: ee("screenshotMode:title"),
+         sub: ee("screenshotMode:entrySub"),
+         onClick: bM.d
```

#### 84. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L2496-L2508` → after: `L1579-L1592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR1579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L1579-L1592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L1579-L1592) · [Before (L2496-L2508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L2496-L2508)

```diff
-         t: UU
-       } = (0, RU.P)(), {
-         reset: jU
-       } = He();
-       return jU ? (0, IU.jsxs)("div", {
-         className: "CodeEditorMoreOptionsRow",
-         children: [(0, IU.jsx)(Le, {
-           label: UU("codeEditorPanels:panelLayout"),
-           hint: UU("codeEditorPanels:panelLayoutHint")
-         }), (0, IU.jsx)(aU.i, {
-           className: "CodeEditorButton",
-           onClick: jU,
-           children: UU("codeEditorPanels:resetLayout")
+         state: ee
+       } = (0, Nq.B)();
+       return (0, Mq.i)() && (0, Nq.j)(ee) ? (0, tN.jsxs)("div", {
+         className: "SettingBox SettingsGamePicks",
+         children: [(0, tN.jsx)("span", {
+           className: "SliderText",
+           children: "Your game picks"
+         }), (0, tN.jsx)(eN.e, {
+           onClick: () => {
+             var ee, Pe;
+             me.h.close();
+             (null !== (ee = null === (Pe = (0, Mq.p)()) || void 0 === Pe ? void 0 : Pe.changePicks) && void 0 !== ee ? ee : Nq.n)()
+           },
+           children: "Change"
```

#### 85. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L2513` → after: `L1598-L1601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR1598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L1598-L1601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L1598-L1601) · [Before (L2513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L2513)

```diff
-     function oe(UU) {
+     function Yq(ee, Pe) {
+       if (null !== ee && "site" !== ee) return Pe("disableChat" === ee ? "settingsMenu:chatOffOnCrazyGames" : "settingsMenu:chatUnavailable")
+     }
+     const tq = (0, Me.memo)((function(ee) {
```

#### 86. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L2515-L2519` → after: `L1603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR1603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L1603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L1603) · [Before (L2515-L2519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L2515-L2519)

```diff
-         engine: jU,
-         onSetEngine: eU,
-         aiHints: nU,
-         isWorldCode: FU,
-         variation: OU
+         inGame: Pe
```

#### 87. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L2522-L2534` → after: `L1606-L1665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR1606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L1606-L1665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L1606-L1665) · [Before (L2522-L2534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L2522-L2534)

```diff
-         t: pU
-       } = (0, RU.P)(), [KU] = (0, cj.u)(cj.h), {
-         answer: TU,
-         hasPlayer: wU
-       } = (0, Sj.d)(Lj.j);
-       return (0, IU.jsxs)("div", {
-         className: "CodeEditorMoreOptions",
-         children: [(0, IU.jsx)(Uj.c, {
-           children: pU("codeEditor:moreOptions")
-         }), jU && (0, IU.jsx)(Se, {
-           label: pU("codeEditorEngine:toggle"),
-           hint: pU("codeEditorEngine:toggleHint"),
-           checked: "ses" === jU,
+         t: Ne,
+         selectedLanguage: Me
+       } = (0, se.D)(), {
+         clientEscMenuOptions: qe,
+         showDebugOverlay: ye,
+         isTouchScreen: Ye
+       } = (0, Le.m)(["clientEscMenuOptions", "showDebugOverlay", "isTouchScreen"]), Qe = (0, te.j)("hideCoordinates"), xe = (0, OM.h)();
+       let Re = "settingsMenu:showCoordinates",
+         me = "settingsMenu:showChunkCoordinates";
+ 
+       function he(ee) {
+         const Pe = new Intl.DisplayNames([ee], {
+           type: "language"
+         }).of(ee);
+         return Pe.charAt(0).toUpperCase() + Pe.slice(1)
+       }
+ ... (44 more added lines; see GitHub link above)
```

#### 88. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L2536-L2574` → after: `L1667-L1668`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR1667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L1667-L1668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L1667-L1668) · [Before (L2536-L2574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L2536-L2574)

```diff
-             eU(UU ? "ses" : "quickjs")
-           }
-         }), nU && (0, IU.jsx)(Se, {
-           label: pU("codeEditorAiHints:toggle"),
-           hint: pU("codeEditorAiHints:toggleHint"),
-           checked: nU.shown,
-           onChange: nU.setShown
-         }), nU && wU && (0, IU.jsx)(Se, {
-           label: pU("aiHelperSafetyCheck:toggle"),
-           hint: pU("aiHelperSafetyCheck:toggleHint"),
-           checked: !0 === TU,
-           onChange: Nj.e
-         }), nU && cj.h.canChange && (0, IU.jsx)(Se, {
-           label: pU("codeEditorAiKeySafetyCheck:toggle"),
-           hint: pU("codeEditorAiKeySafetyCheck:toggleHint"),
-           checked: KU,
- ... (23 more removed lines; see GitHub link above)
+             Le.d.setClientEscMenuOptions({
+               uiSize: Number(ee)
```

#### 89. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L2576-L2579` → after: `L1670-L1742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR1670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L1670-L1742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L1670-L1742) · [Before (L2576-L2579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L2576-L2579)

```diff
-           }), (0, IU.jsx)(aU.I, {
-             className: "CodeEditorButton",
-             onClick: OU.reload,
-             children: pU("codeEditor:reloadAsVariation")
+           },
+           circleInfoText: Ne("settingsMenu:uiSizeInfo")
+         }), Pe && Ye && (0, Pq.b)() && (0, tN.jsx)(eq, {}), !(0, le.isMobileApp)() && (0, ZP.m)() && le.featureFlags.useForceRotateForceFullscreenOverlay && (0, tN.jsx)(qN.d, {
+           label: Ne("settingsMenu:disableFullscreenMode"),
+           checked: qe.disableFullscreen,
+           onClick: ee => {
+             Le.d.setClientEscMenuOptions({
+               disableFullscreen: ee
+             })
+           }
+         }), (0, tN.jsxs)("div", {
+           className: "SettingBoxGroup",
+           children: [(0, tN.jsx)(qN.d, {
+             label: Ne(Re),
+             checked: qe.showCoordinates,
+             onClick: ee => {
+ ... (57 more added lines; see GitHub link above)
```

#### 90. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L2583-L2586` → after: `L1755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR1755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L1755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L1755) · [Before (L2583-L2586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L2583-L2586)

```diff
-     }
-     var Ee = eU(1863),
-       Be = eU(39120),
-       Ze = eU(39122);
+     }));
```

#### 91. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L2589-L2591` → after: `L1758-L1760`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR1758) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L1758-L1760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L1758-L1760) · [Before (L2589-L2591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L2589-L2591)

```diff
-       let {
-         close: jU
-       } = UU;
+       return `${Math.round(100*ee)}%`
+     }
+     const sq = (0, Me.memo)((function() {
```

#### 92. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L2594-L2603` → after: `L1763-L1767`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR1763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L1763-L1767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L1763-L1767) · [Before (L2594-L2603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L2594-L2603)

```diff
-       } = (0, RU.P)(), nU = [{
-         name: eU("codeEditor:welcomeTutorial"),
-         tutorial: "welcome"
-       }, {
-         name: eU("codeEditor:docsOverviewTutorial"),
-         tutorial: "docsOverview"
-       }, {
-         name: eU("codeEditorAiTutorial:tutorialName"),
-         tutorial: "aiHelperOverview"
-       }];
+       } = (0, se.D)(), {
+         soundVolume: Pe,
+         musicVolume: Ne,
+         clientEscMenuOptions: Me
+       } = (0, Le.m)(["soundVolume", "musicVolume", "clientEscMenuOptions"]);
```

#### 93. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L2605-L2613` → after: `L1769-L1781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR1769) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L1769-L1781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L1769-L1781) · [Before (L2605-L2613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L2605-L2613)

```diff
-         className: "PromptGenericPopup CodeEditorTutorialsPopup",
-         children: [(0, IU.jsx)(Uj.c, {
-           children: eU("codeEditor:tutorialsTitle")
-         }), (0, IU.jsx)("div", {
-           className: "CodeEditorTutorialsList",
-           children: nU.map((UU => (0, IU.jsx)(aU.f, {
-             className: "CodeEditorTutorialsListButton",
-             onClick: () => {
-               jU(), (0, Ze.H)(UU.tutorial)
+         className: "SettingsMenuRightInner",
+         children: [(0, tN.jsxs)("div", {
+           className: "SettingBoxGroup",
+           children: [(0, tN.jsx)(qN.i, {
+             name: ee("settingsMenu:musicVolume"),
+             min: 0,
+             max: 1,
+             step: .01,
+             initValue: Ne,
+             onChange: ee => {
+               Le.d.set({
+                 musicVolume: Math.round(100 * ee) / 100
+               })
```

#### 94. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L2615-L2616` → after: `L1783-L1805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR1783) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L1783-L1805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L1783-L1805) · [Before (L2615-L2616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L2615-L2616)

```diff
-             children: UU.name
-           }, UU.tutorial)))
+             format: lq
+           }), (0, tN.jsx)(qN.i, {
+             name: ee("settingsMenu:soundEffectsVolume"),
+             min: 0,
+             max: 1,
+             step: .01,
+             initValue: Pe,
+             onChange: ee => {
+               Le.d.set({
+                 soundVolume: Math.round(100 * ee) / 100
+               })
+             },
+             format: lq
+           })]
+         }), (0, tN.jsx)(qN.d, {
+           label: ee("settingsMenu:showSoundDirections"),
+ ... (7 more added lines; see GitHub link above)
```

#### 95. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L2619-L2620` → after: `L1808-L1816`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR1808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L1808-L1816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L1808-L1816) · [Before (L2619-L2620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L2619-L2620)

```diff
-     }
-     var Ye = eU(32);
+     }));
+     var Qq = Ne(1112),
+       xq = Ne(3213),
+       Rq = Ne(3201);
+     const Lq = {
+       app: "notificationSettings:pushTargetsApp",
+       browser: "notificationSettings:pushTargetsBrowser",
+       msnPlay: "notificationSettings:pushTargetsMsnPlay"
+     };
```

#### 96. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L2625` → after: `L1821-L1839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR1821) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L1821-L1839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L1821-L1839) · [Before (L2625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L2625)

```diff
-       } = (0, RU.P)();
+       } = (0, se.D)(), Pe = (0, pM.d)(), {
+         mobilePushNotificationsCanAsk: Ne
+       } = (0, Le.m)(["mobilePushNotificationsCanAsk"]), [qe, ye] = (0, Me.useState)(null), [Ye, te] = (0, Me.useState)(!1), [le, Qe] = (0, Me.useState)(null), [xe, Re] = (0, Me.useState)(!1), me = (0, Me.useCallback)((() => {
+         (0, xq.e)().then((ee => {
+           Pe.current && (ye(ee), te(!1))
+         })).catch((ee => {
+           console.error("Failed to load push notification targets:", ee), Pe.current && te(!0)
+         }))
+       }), [Pe]), he = (0, Me.useCallback)((() => {
+         (0, Rq.e)().then((ee => {
+           Pe.current && Qe((() => ee))
+         }))
+       }), [Pe]);
+       (0, Me.useEffect)((() => {
+         me()
+       }), [me]), (0, Me.useEffect)((() => {
+ ... (3 more added lines; see GitHub link above)
```

#### 97. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L2627-L2631` → after: `L1841-L1871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR1841) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L1841-L1871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L1841-L1871) · [Before (L2627-L2631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L2627-L2631)

```diff
-         className: "WinterGameJamDescription",
-         children: [(0, IU.jsx)("p", {
-           children: UU("winterGameJam:enter")
-         }), (0, IU.jsx)("p", {
-           children: UU("winterGameJam:prize")
+         className: "SettingBox PushNotificationSettings",
+         children: [(0, tN.jsx)("div", {
+           className: "SliderText",
+           children: ee("notificationSettings:pushNotifications")
+         }), null === qe && Ye && (0, tN.jsx)("div", {
+           className: "PushNotificationSettingsText",
+           children: ee("notificationSettings:pushTargetsLoadFailed")
+         }), null !== qe && 0 === He.length && (0, tN.jsx)("div", {
+           className: "PushNotificationSettingsText",
+           children: ee("notificationSettings:pushTargetsNone")
+         }), He.length > 0 && (0, tN.jsx)("ul", {
+           className: "PushNotificationSettingsTargets",
+           children: He.map((Pe => {
+             var Ne;
+             return (0, tN.jsx)("li", {
+               children: ee(Lq[Pe], {
+ ... (15 more added lines; see GitHub link above)
```

#### 98. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L2635-L2636` → after: `L1875-L1880`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR1875) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L1875-L1880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L1875-L1880) · [Before (L2635-L2636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L2635-L2636)

```diff
-     const Ge = "winterGameJamPopupShown",
-       he = ["welcome", "docsOverview", "aiHelperOverview"];
+     var hq = Ne(4548),
+       uq = Ne(3177),
+       Hq = Ne(2225);
+     async function Xq() {
+       return "dailyDropReminderAsked_" + (await YP.userContextManager.getCurrentUserContext()).whamm
+     }
```

#### 99. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L2639-L2640` → after: `L1883-L1938`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR1883) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L1883-L1938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L1883-L1938) · [Before (L2639-L2640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L2639-L2640)

```diff
-       let {
-         onExport: jU
+       return async function(ee) {
+         if (ee.remindersOn || (0, Le.h)(Le.d.get("gameState"))) return null;
+         const Pe = await Xq();
+         if (null !== je.k.getItem(Pe)) return null;
+         const [Ne, Me] = await Promise.all([(0, Rq.e)().catch((ee => (console.error("Couldn't tell whether this device can take push notifications:", ee), null))), Vq()]);
+         if (null === Ne && !Me) return null;
+         if (null !== Ne && ((0, uq.b)() || (0, Rq.i)())) return null;
+         return {
+           askedKey: Pe,
+           requester: Ne
+         }
+       }(ee).catch((ee => (console.error("Failed to tell whether to ask about Lucky Skin Block reminders:", ee), null)))
+     }
+ 
+     function Vq() {
+       return (0, xq.e)().then((ee => ee.app + ee.browser + ee.msnPlay > 0), (ee => (console.error("Couldn't tell where push notifications reach this account:", ee), !0)))
+ ... (40 more added lines; see GitHub link above)
```

#### 100. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L2644-L2671` → after: `L1942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR1942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L1942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L1942) · [Before (L2644-L2671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L2644-L2671)

```diff
-       } = (0, RU.P)(), FU = (0, nU.useRef)(null), OU = (0, nU.useRef)(jU);
-       OU.current = jU;
-       const pU = () => {
-         Ye.g.setItem(Ge, !0), FU.current = function(UU) {
-           let {
-             onPublish: jU
-           } = UU;
-           return rU.NotificationProvider.showCustomPopup({
-             body: UU => (0, IU.jsx)(ZU.n, {
-               className: "WinterGameJamPopup",
-               title: "winterGameJam:title",
-               subtitle: (0, IU.jsx)(Ie, {}),
-               confirm: {
-                 text: "winterGameJam:publish",
-                 onClick: () => {
-                   UU(), jU()
- ... (12 more removed lines; see GitHub link above)
+       } = (0, se.D)(), ye = (0, pM.d)(), [Ye, te] = (0, Me.useState)(null), [le, Qe] = (0, Me.useState)(!1), [xe, Re] = (0, Me.useState)(null);
```

#### 101. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L2673-L2684` → after: `L1944-L1971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR1944) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L1944-L1971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L1944-L1971) · [Before (L2673-L2684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L2673-L2684)

```diff
-         const UU = () => {
-           !0 === Ye.g.getItem(Ge) || he.some((UU => null !== (0, Ze.m)(UU))) || rU.NotificationProvider.hasPopup() || pU()
-         };
-         let jU = setTimeout(UU, 0);
-         const eU = () => {
-             clearTimeout(jU), jU = setTimeout(UU, 0)
-           },
-           nU = (0, Ze.I)(eU),
-           OU = rU.NotificationProvider.subscribePopupChanges(eU);
-         return () => {
-           var UU;
-           clearTimeout(jU), nU(), OU(), null === (UU = FU.current) || void 0 === UU || UU.tearDownNotification()
+         "remindersOn" === Pe && (0, Rq.e)().then((ee => {
+           ye.current && Re((() => ee))
+         }), (ee => {
+           console.error("Couldn't tell whether this device can take push notifications:", ee)
+         }))
+       }), [Pe, ye]), (0, tN.jsx)(qN.d, {
+         className: MM()({
+           DailyDropSettingFailed: le
+         }),
+         label: qe(Zq[Pe].label),
+         checked: null !== Ye && void 0 !== Ye ? Ye : Ne,
+         note: le ? qe("dailyDrop:settingFailed") : void 0,
+         onClick: ee => {
+           null === Ye && (te(ee), Qe(!1), ee && null !== xe && xe().catch((ee => {
+             console.error("Failed to ask for push notifications for Lucky Skin Block reminders:", ee)
+           })), (0, hq.n)("daily_drop.setting", `${Zq[Pe].reportAs}_${ee?"on":"off"}`), "remindersOn" === Pe && Xq().then((ee => {
+ ... (12 more added lines; see GitHub link above)
```

#### 102. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L2698-L2713` → after: `L1975`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR1975) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L1975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L1975) · [Before (L2698-L2713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L2698-L2713)

```diff
-     var ye = eU(819),
-       ie = eU(2648),
-       ge = eU(42267),
-       Qe = eU(5699);
-     const Ce = (0, nU.forwardRef)((function(UU, jU) {
-       let {
-         value: eU,
-         onChange: nU,
-         onSubmit: FU,
-         placeholder: OU,
-         maxLength: pU,
-         rows: KU = 2,
-         allowNewLines: TU = !1,
-         onKeyDown: wU,
-         before: qU
-       } = UU;
+     const Kq = (0, Me.memo)((function() {
```

#### 103. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L2716-L2718` → after: `L1978-L1982`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR1978) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L1978-L1982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L1978-L1982) · [Before (L2716-L2718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L2716-L2718)

```diff
-       } = (0, RU.P)(), AU = "" !== eU.trim(), lU = () => {
-         AU && FU()
-       };
+       } = (0, se.D)(), {
+         clientEscMenuOptions: Pe
+       } = (0, Le.m)(["clientEscMenuOptions"]), {
+         userContext: Ne
+       } = (0, ye.d)(), Me = Ne.dailyDrop;
```

#### 104. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L2720-L2729` → after: `L1984-L1991`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR1984) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L1984-L1991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L1984-L1991) · [Before (L2720-L2729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L2720-L2729)

```diff
-         className: "PanelPromptInputRow",
-         children: [qU, (0, IU.jsx)("textarea", {
-           ref: jU,
-           className: "PanelPromptInput",
-           value: eU,
-           maxLength: pU,
-           rows: KU,
-           placeholder: OU,
-           spellCheck: !1,
-           autoComplete: "off",
+         className: "SettingsMenuRightInner",
+         children: [le.featureFlags.useSocialFeatures && (0, tN.jsx)(qN.e, {
+           label: ee("notificationSettings:friendRequests"),
+           options: Qq.c.map((Pe => ({
+             value: Pe,
+             label: ee(Sq[Pe].label)
+           }))),
+           value: Pe.friendRequestNotifications,
```

#### 105. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L2731` → after: `L1993-L1995`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR1993) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L1993-L1995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L1993-L1995) · [Before (L2731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L2731)

```diff
-             nU(TU ? UU.target.value : UU.target.value.replace(/\r?\n/g, " "))
+             Le.d.setClientEscMenuOptions({
+               friendRequestNotifications: ee
+             })
```

#### 106. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L2733-L2742` → after: `L1997-L2003`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR1997) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L1997-L2003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L1997-L2003) · [Before (L2733-L2742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L2733-L2742)

```diff
-           onKeyDown: UU => {
-             UU.nativeEvent.isComposing || 229 === UU.nativeEvent.keyCode ? UU.stopPropagation() : "Escape" !== UU.key && (UU.stopPropagation(), null === wU || void 0 === wU || wU(UU), UU.defaultPrevented || "Enter" !== UU.key || TU && UU.shiftKey || (UU.preventDefault(), lU()))
-           }
-         }), (0, IU.jsx)(aU.f, {
-           className: "PanelPromptSend",
-           disabled: !AU,
-           onClick: lU,
-           ariaLabel: uU("codeEditorPanels:send"),
-           children: (0, IU.jsx)(BU.c, {
-             name: "arrow-up"
+           circleInfoText: (0, tN.jsx)("div", {
+             className: "NotificationSettingLevelsInfo",
+             children: Qq.c.map((Pe => (0, tN.jsxs)("div", {
+               children: [(0, tN.jsx)("b", {
+                 children: ee(Sq[Pe].label)
+               }), ": ", ee(Sq[Pe].info)]
+             }, Pe)))
```

#### 107. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L2744` → after: `L2005-L2021`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR2005) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L2005-L2021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L2005-L2021) · [Before (L2744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L2744)

```diff
-         })]
+         }), le.featureFlags.useSocialFeatures && (0, tN.jsx)(qN.d, {
+           label: ee("settingsMenu:showFriendOnlineToasts"),
+           checked: Pe.showFriendOnlineToasts,
+           onClick: ee => {
+             Le.d.setClientEscMenuOptions({
+               showFriendOnlineToasts: ee
+             })
+           }
+         }), null !== Me && (0, tN.jsxs)(tN.Fragment, {
+           children: [(0, tN.jsx)(jq, {
+             setting: "remindersOn",
+             value: Me.remindersOn
+           }), (0, tN.jsx)(jq, {
+             setting: "hidden",
+             value: Me.hidden
+           })]
+ ... (1 more added lines; see GitHub link above)
```

#### 108. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L2750` → after: `L2109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR2109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L2109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L2109) · [Before (L2750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L2750)

```diff
-         inputRef: jU
+         on: Pe
```

#### 109. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L2754-L2761` → after: `L2113-L2211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR2113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L2113-L2211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L2113-L2211) · [Before (L2754-L2761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L2754-L2761)

```diff
-       } = (0, RU.P)(), {
-         messages: FU,
-         reportedPlayers: OU,
-         channel: pU
-       } = (0, Qe.m)(), [KU, TU] = (0, nU.useState)(""), wU = (0, nU.useRef)({
-         stepsBack: 0,
-         text: ""
-       });
+       } = (0, se.D)();
+       return (0, tN.jsx)(eN.Z, {
+         ariaLabel: Ne("settingsMenu:pixelScaleAutoLabel"),
+         active: Pe,
+         pressed: Pe,
+         onClick: () => {
+           Pe ? (0, Eq.j)("pixelScale") : ((0, Eq.d)("pixelScale"), Le.d.setClientEscMenuOptions({
+             pixelScale: (0, le.getDeviceDefaultPixelScale)()
+           })), (0, Tq.g)()
+         },
+         children: Ne("settingsMenu:pixelScaleAuto")
+       })
+     }
+     var Gq = Ne(38824),
+       rq = Ne(38832),
+       Bq = Ne(38841);
+ ... (83 more added lines; see GitHub link above)
```

#### 110. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L2763-L2800` → after: `L2213-L2227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR2213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L2213-L2227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L2213-L2227) · [Before (L2763-L2800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L2763-L2800)

```diff
-         className: "CodeEditorChatPanel",
-         "data-replay-redact": !0,
-         children: [(0, IU.jsx)("div", {
-           className: "CodeEditorChatHeader",
-           "data-panel-drag": !0,
-           children: (0, IU.jsx)("span", {
-             className: "CodeEditorChatTitle",
-             children: eU("codeEditorChat:title")
-           })
-         }), 0 === FU.length ? (0, IU.jsx)("div", {
-           className: "CodeEditorChatEmpty",
-           children: eU("codeEditorChat:empty")
-         }) : (0, IU.jsx)("div", {
-           className: "ChatMessages CodeEditorChatMessages",
-           children: (0, IU.jsx)(ge.b, {
-             messages: FU,
- ... (22 more removed lines; see GitHub link above)
+         className: "SettingsMenuRightInner",
+         children: [(0, tN.jsxs)("div", {
+           className: "SettingBoxGroup",
+           children: [(0, tN.jsx)(qN.i, {
+             name: me("settingsMenu:horizontalChunkLoadDistance"),
+             min: Ye[0],
+             max: Ie,
+             selectableMax: Oe,
+             cappedNote: ae,
+             cappedNoteOnPush: !0,
+             formatLabel: ve(Oe, eP, Ye),
+             step: 1,
+             initValue: be,
+             onChange: ee => {
+               !0 === Qe("showFog") && ee < Qe("fogChunkDistance") && xe("fogChunkDistance", ee), xe("chunkHorizAddDist", ee, eP.toSave(ee, Oe, Ye)), vq.l.Dx("updatedChunkLoadDist")
```

#### 111. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L2802-L2803` → after: `L2229-L2253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR2229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L2229-L2253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L2229-L2253) · [Before (L2802-L2803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L2802-L2803)

```diff
-             onClick: () => {
-               Qe.b.selectNextChannel(), jU.current.focus()
+             circleInfoText: me("settingsMenu:chunkLoadDistanceInfo")
+           }), (0, tN.jsx)(qN.i, {
+             name: me("settingsMenu:verticalChunkLoadDistance"),
+             min: Ye[1],
+             max: ie,
+             selectableMax: ce,
+             cappedNote: ae,
+             cappedNoteOnPush: !0,
+             formatLabel: ve(ce, PP, Ye),
+             step: 1,
+             initValue: Math.min(null !== (qe = Qe("chunkVertAddDist")) && void 0 !== qe ? qe : Ye[1], ce),
+             onChange: ee => {
+               xe("chunkVertAddDist", ee, PP.toSave(ee, ce, Ye)), vq.l.Dx("updatedChunkLoadDist")
+             },
+             circleInfoText: me("settingsMenu:chunkLoadDistanceInfo")
+           })]
+ ... (9 more added lines; see GitHub link above)
```

#### 112. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L2805-L2806` → after: `L2255-L2257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR2255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L2255-L2257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L2255-L2257) · [Before (L2805-L2806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L2805-L2806)

```diff
-             children: (0, IU.jsx)(ie.c, {
-               text: pU.elementContent
+             disabled: Ce,
+             className: MM()({
+               SettingBoxWarning: NP
```

#### 113. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L2808-L2817` → after: `L2259-L2359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR2259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L2259-L2359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L2259-L2359) · [Before (L2808-L2817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L2808-L2817)

```diff
-           }),
-           onKeyDown: UU => {
-             const jU = KU === wU.current.text;
-             if ("ArrowUp" !== UU.key && "ArrowDown" !== UU.key || !jU && "" !== KU) "Tab" === UU.key && !UU.shiftKey && pU && (UU.preventDefault(), Qe.b.selectNextChannel());
-             else {
-               UU.preventDefault();
-               const eU = jU ? wU.current.stepsBack : 0;
-               wU.current = (0, Qe.i)(eU + ("ArrowUp" === UU.key ? 1 : -1)), TU(wU.current.text)
-             }
-           }
+           }), (0, tN.jsx)(qN.i, {
+             name: me("settingsMenu:fogChunkDistance"),
+             min: Ye[0],
+             max: zq.d.maxChunkHorizAddDistance,
+             step: 1,
+             initValue: null !== (ye = he.fogChunkDistance) && void 0 !== ye ? ye : Ye[0],
+             onChange: ee => {
+               Le.d.setClientEscMenuOptions({
+                 fogChunkDistance: ee
+               }), vq.l.Dx("fogChunkDistanceChanged", ee)
+             },
+             circleInfoText: me("settingsMenu:fogChunkDistanceInfo"),
+             disabled: Ce || !1 === Qe("showFog"),
+             className: MM()({
+               SettingBoxWarning: NP
+             })
+ ... (85 more added lines; see GitHub link above)
```

#### 114. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L2821-L2863` → after: `L2363-L2392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR2363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L2363-L2392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L2363-L2392) · [Before (L2821-L2863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L2821-L2863)

```diff
-     var ke = eU(15),
-       se = eU(2650),
-       be = eU(1679);
-     class Me {
-       constructor(UU, jU, eU) {
-         this.measure = UU, this.apply = jU, this.now = eU, this.last = null, this.resizedAt = -1 / 0, this.resizing = !1, this.stretchedAt = null
-       }
-       get rect() {
-         var UU, jU;
-         return null !== (UU = null === (jU = this.last) || void 0 === jU ? void 0 : jU.rect) && void 0 !== UU ? UU : null
-       }
-       sync() {
-         const UU = function(UU) {
-           const jU = Math.round(UU.left),
-             eU = Math.round(UU.top);
-           return {
- ... (27 more removed lines; see GitHub link above)
+     var fq = Ne(12866),
+       Iq = Ne(38843),
+       iq = Ne(12878),
+       Oq = Ne(12958),
+       cq = Ne(38851);
+     const aq = {
+         color: 16777215,
+         name: "white"
+       },
+       bq = {
+         color: 0,
+         name: "black"
+       },
+       ey = [aq, {
+         color: 5046092,
+         name: "green"
+ ... (14 more added lines; see GitHub link above)
```

#### 115. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L2866-L2874` → after: `L2395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR2395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L2395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L2395) · [Before (L2866-L2874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L2866-L2874)

```diff
-       const {
-         style: jU
-       } = document.documentElement;
-       for (const [eU, nU] of [
-           ["--worldViewLeft", null === UU || void 0 === UU ? void 0 : UU.left],
-           ["--worldViewTop", null === UU || void 0 === UU ? void 0 : UU.top],
-           ["--worldViewWidth", null === UU || void 0 === UU ? void 0 : UU.width],
-           ["--worldViewHeight", null === UU || void 0 === UU ? void 0 : UU.height]
-         ]) void 0 === nU ? jU.removeProperty(eU) : jU.setProperty(eU, `${nU}px`)
+       return `${ee} px`
```

#### 116. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L2879-L2883` → after: `L2399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR2399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L2399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L2399) · [Before (L2879-L2883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L2879-L2883)

```diff
-       return (0, ve.w)().some((jU => jU !== UU))
-     }
- 
-     function de(UU, jU) {
-       return UU.map((UU => jU ? String(UU) : UU.toFixed(1))).join(", ")
+       return `${ee}%`
```

#### 117. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L2888-L2890` → after: `L2404-L2405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR2404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L2404-L2405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L2404-L2405) · [Before (L2888-L2890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L2888-L2890)

```diff
-         freeCamera: jU,
-         picking: eU,
-         hovered: FU
+         settings: Pe,
+         onChange: Ne
```

#### 118. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L2894-L2926` → after: `L2409-L2482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR2409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L2409-L2482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L2409-L2482) · [Before (L2894-L2926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L2894-L2926)

```diff
-       } = (0, RU.P)(), pU = (0, nU.useRef)(null), TU = (0, nU.useRef)(null);
-       return (0, nU.useEffect)((() => {
-         const UU = (UU, jU) => {
-             UU.textContent !== jU && (UU.textContent = jU)
-           },
-           eU = () => {
-             const eU = jU ? KU.gameBridge.lookup("freeCameraPos", null) : null;
-             UU(pU.current, de(null !== eU && void 0 !== eU ? eU : KU.gameBridge.lookup("localPos", null), !1));
-             const nU = KU.gameBridge.lookup("targetedBlockPos", null);
-             UU(TU.current, nU ? de(nU, !0) : "-")
-           };
-         return eU(), (0, be.V)(eU)
-       }), [jU]), (0, IU.jsxs)("div", {
-         className: "WorldPanelCoordinates",
-         children: [(0, IU.jsx)("span", {
-           className: "WorldPanelCoordsLabel",
- ... (17 more removed lines; see GitHub link above)
+       } = (0, se.D)(), qe = (ee, Me) => {
+         Ne((0, cq.z)(Pe, ee, Me))
+       }, ye = function(ee, Ne) {
+         let Me = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Ny;
+         const {
+           min: ye,
+           max: Ye,
+           step: te
+         } = cq.c[ee];
+         return (0, tN.jsx)(qN.i, {
+           name: Ne,
+           min: ye,
+           max: Ye,
+           step: te,
+           initValue: Pe[ee],
+           format: Me,
+ ... (58 more added lines; see GitHub link above)
```

#### 119. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L2929-L2930` → after: `L2485-L2491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR2485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L2485-L2491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L2485-L2491) · [Before (L2929-L2930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L2929-L2930)

```diff
-     var jn = eU(42672),
-       en = eU(1995);
+     var yy = Ne(1639),
+       Yy = Ne(7424),
+       ty = Ne(7539),
+       ly = Ne(7571),
+       sy = Ne(7583);
+     const Qy = ["sky", "grass", "stone", "sand", "snow", "night"],
+       xy = "4rem";
```

#### 120. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L2935-L2936` → after: `L2495-L2498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR2495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L2495-L2498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L2495-L2498) · [Before (L2935-L2936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L2935-L2936)

```diff
-         x: (UU.clientX - jU.left) / jU.width,
-         y: (UU.clientY - jU.top) / jU.height
+         backgroundImage: `url(${ee})`,
+         backgroundSize: `${xy} ${xy}`,
+         backgroundRepeat: "repeat",
+         imageRendering: "pixelated"
```

#### 121. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L2986-L2989` → after: `L2504-L2524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR2504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L2504-L2524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L2504-L2524) · [Before (L2986-L2989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L2986-L2989)

```diff
-         picking: jU,
-         setPicking: eU,
-         hovered: FU,
-         slotHandlers: uU
+         ...(() => {
+           switch (ee) {
+             case "sky":
+               return {
+                 backgroundImage: "linear-gradient(#3d8fe0 0%, #8cc8f5 45%, #d6eefc 58%, #6fae4a 58.01%, #4f8a33 100%)", backgroundSize: "100vw 100vh", backgroundRepeat: "no-repeat"
+               };
+             case "grass":
+               return Ry(Yy);
+             case "stone":
+               return Ry(ty);
+             case "sand":
+               return Ry(ly);
+             case "snow":
+               return Ry(sy);
+             case "night":
+               return {
+ ... (5 more added lines; see GitHub link above)
```

#### 122. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L2994` → after: `L2529-L2535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR2529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L2529-L2535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L2529-L2535) · [Before (L2994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L2994)

```diff
-       KU.gameBridge.send("setFreeCameraMovesFly", UU)
+       return Object.freeze({
+         ...cq.f,
+         style: "shapes",
+         outline: 1,
+         lines: !1,
+         ...ee
+       })
```

#### 123. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L2999-L3003` → after: `L2609-L2614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR2609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L2609-L2614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L2609-L2614) · [Before (L2999-L3003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L2999-L3003)

```diff
-         shown: jU,
-         inView: eU,
-         setShown: pU,
-         canInsertCode: KU,
-         unlock: TU
+         label: Pe,
+         selected: Ne,
+         onClick: Me,
+         className: qe,
+         style: ye,
+         children: Ye
```

#### 124. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L3005-L3190` → after: `L2616-L2628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR2616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L2616-L2628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L2616-L2628) · [Before (L3005-L3190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L3005-L3190)

```diff
-       const {
-         t: wU
-       } = (0, RU.P)(), {
-         isTouchScreen: uU
-       } = (0, ke.p)(["isTouchScreen"]), AU = (0, nU.useRef)(null), lU = (0, nU.useCallback)((() => {
-         var UU;
-         null === (UU = AU.current.closest(".CodeEditorBg").querySelector(".cm-content")) || void 0 === UU || UU.focus()
-       }), []), {
-         control: JU,
-         take: zU,
-         release: fU,
-         blocked: tU
-       } = function(UU, jU) {
-         const [eU, FU] = (0, nU.useState)("none"), pU = (0, nU.useRef)("none"), [KU, TU] = (0, nU.useState)(!1), wU = UU => {
-           pU.current = UU, FU(UU)
-         }, qU = (0, nU.useCallback)((() => {
- ... (170 more removed lines; see GitHub link above)
+       return (0, tN.jsx)("button", {
+         type: "button",
+         role: "radio",
+         "aria-checked": Ne,
+         title: Pe,
+         "aria-label": Pe,
+         "data-pad-focusable": !0,
+         className: MM()("CrosshairBackdropSwatch", qe, {
+           Selected: Ne
+         }),
+         style: ye,
+         onClick: Me,
+         children: Ye
```

#### 125. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L3199-L3213` → after: `L2633-L2660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR2633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L2633-L2660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L2633-L2660) · [Before (L3199-L3213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L3199-L3213)

```diff
-       return "notStarted" === UU.verdict || "failed" === UU.verdict || "notRun" === UU.verdict
-     }
- 
-     function An(UU, jU) {
-       return "pending" === jU.verdict ? UU("codeEditorConsole:blockRunPending", {
-         n: jU.id
-       }) : "failed" === jU.verdict ? UU("codeEditorConsole:blockRunFailed", {
-         n: jU.id
-       }) : "notRun" === jU.verdict ? void 0 === jU.reason ? UU("codeEditorConsole:blockRunNotRun", {
-         n: jU.id
-       }) : UU("codeEditorConsole:blockRunNotRunBecause", {
-         n: jU.id,
-         reason: jU.reason
-       }) : UU("codeEditorConsole:blockRunRan", {
-         n: jU.id
+       let {
+         backdrop: Pe,
+         onChange: Ne,
+         game: Me
+       } = ee;
+       const {
+         t: qe
+       } = (0, se.D)();
+       return (0, tN.jsxs)("div", {
+         className: "CrosshairBackdrops",
+         role: "radiogroup",
+         "aria-label": qe("crosshairSettings:background"),
+         children: [Me && (0, tN.jsx)(Xy, {
+           label: qe("crosshairSettings:bg_game"),
+           selected: Me.selected,
+           onClick: Me.onSelect,
+ ... (12 more added lines; see GitHub link above)
```

#### 126. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L3217-L3231` → after: `L2664`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR2664) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L2664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L2664) · [Before (L3217-L3231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L3217-L3231)

```diff
-     function Jn(UU, jU) {
-       return "pending" === jU.verdict ? UU("codeEditorConsole:runPending", {
-         n: jU.id
-       }) : un(jU) ? UU("failed" === jU.verdict ? "codeEditorConsole:runFailed" : "codeEditorConsole:runNotStarted", {
-         n: jU.id
-       }) : "unchanged" === jU.verdict ? UU("codeEditorConsole:runUnchanged", {
-         n: jU.id
-       }) : jU.callbacks.length > 0 ? UU("codeEditorConsole:runRunning", {
-         n: jU.id,
-         callbacks: jU.callbacks.join(", ")
-       }) : UU("codeEditorConsole:runRunningNoCallbacks", {
-         n: jU.id
-       })
-     }
-     const Wn = (0, nU.memo)((function(UU) {
+     function Vy(ee) {
```

#### 127. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L3233-L3234` → after: `L2666-L2669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR2666) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L2666-L2669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L2666-L2669) · [Before (L3233-L3234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L3233-L3234)

```diff
-         entry: jU,
-         goToLine: eU
+         settings: Pe,
+         touch: Ne,
+         backdrop: Me,
+         onChange: qe
```

#### 128. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L3238-L3261` → after: `L2673-L2683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR2673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L2673-L2683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L2673-L2683) · [Before (L3238-L3261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L3238-L3261)

```diff
-       } = (0, RU.P)(), [OU, pU] = (0, nU.useState)(!1), KU = (0, tj.n)(jU.kind), {
-         location: TU
-       } = jU;
-       return (0, IU.jsxs)("div", {
-         className: DU()("ConsoleRow", {
-           ConsoleRowError: KU,
-           ConsoleRowNotice: "notice" === jU.kind,
-           ConsoleRowResult: "result" === jU.kind
-         }),
-         children: [(0, IU.jsxs)("div", {
-           className: "ConsoleRowMain",
-           children: [void 0 !== jU.callback && (0, IU.jsx)("span", {
-             className: "ConsoleRowCallback",
-             children: jU.callback
-           }), (0, IU.jsx)("span", {
-             className: "ConsoleRowText",
- ... (8 more removed lines; see GitHub link above)
+       } = (0, se.D)(), Ye = function(ee) {
+         var Pe;
+         return null !== (Pe = hy.find((Pe => (0, cq.v)(Pe.settings, ee, uy)))) && void 0 !== Pe ? Pe : null
+       }(Pe);
+       return (0, tN.jsx)("div", {
+         className: "CrosshairPresets",
+         role: "radiogroup",
+         "aria-label": ye("crosshairSettings:presets"),
+         children: hy.map((ee => {
+           const te = (null === Ye || void 0 === Ye ? void 0 : Ye.id) === ee.id;
+           return (0, tN.jsxs)("button", {
```

#### 129. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L3263-L3268` → after: `L2685-L2689`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR2685) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L2685-L2689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L2685-L2689) · [Before (L3263-L3268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L3263-L3268)

```diff
-             className: "ConsoleRowLine",
-             "aria-label": jU.codeBlock ? FU("codeEditorConsole:goToBlockLine", {
-               line: TU.line
-             }) : FU("codeEditorConsole:goToLine", {
-               path: TU.path,
-               line: TU.line
+             role: "radio",
+             "aria-checked": te,
+             "data-pad-focusable": !0,
+             className: MM()("CrosshairPreset", {
+               Selected: te
```

#### 130. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L3271-L3281` → after: `L2692-L2698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR2692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L2692-L2698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L2692-L2698) · [Before (L3271-L3281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L3271-L3281)

```diff
-               eU(TU)
-             },
-             children: jU.codeBlock ? FU("codeEditorConsole:blockLine", {
-               line: TU.line
-             }) : `${TU.path}:${TU.line}`
-           }), KU && (0, IU.jsx)("button", {
-             type: "button",
-             className: "ConsoleRowDetails",
-             "aria-expanded": OU,
-             onClick: () => {
-               pU(!OU)
+               qe(function(ee, Pe) {
+                 return {
+                   ...Pe.settings,
+                   growOnClick: ee.growOnClick,
+                   forGuns: ee.forGuns
+                 }
+               }(Pe, ee))
```

#### 131. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L3283-L3288` → after: `L2700-L2713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR2700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L2700-L2713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L2700-L2713) · [Before (L3283-L3288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L3283-L3288)

```diff
-             children: FU(OU ? "codeEditorConsole:hideDetails" : "codeEditorConsole:showDetails")
-           })]
-         }), OU && (0, IU.jsx)("pre", {
-           className: "ConsoleRowRaw",
-           children: jU.text
-         })]
+             children: [(0, tN.jsx)("div", {
+               className: "CrosshairPresetStage",
+               style: Ly(Me),
+               children: (0, tN.jsx)(Hy.c, {
+                 settings: ee.settings,
+                 touch: Ne,
+                 inPreview: !0
+               })
+             }), (0, tN.jsx)("div", {
+               className: "CrosshairPresetName",
+               children: ye(`crosshairSettings:preset_${ee.id}`)
+             })]
+           }, ee.id)
+         }))
```

#### 132. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L3290` → after: `L2715-L2755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR2715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L2715-L2755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L2715-L2755) · [Before (L3290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L3290)

```diff
-     }));
+     }
+     var Fy = Ne(2318);
+ 
+     function Sy(ee, Pe) {
+       const [Ne, qe] = (0, Me.useState)(!1), ye = () => {
+         qe(!1)
+       }, [Ye, te] = (0, Me.useState)(!1), le = (0, Me.useRef)({
+         growOnClick: ee.growOnClick,
+         forGuns: ee.forGuns
+       });
+       (0, Me.useEffect)((() => {
+         const Pe = le.current;
+         le.current = {
+           growOnClick: ee.growOnClick,
+           forGuns: ee.forGuns
+         }, (ee.growOnClick && !Pe.growOnClick || ee.forGuns && !Pe.forGuns) && te(!0)
+ ... (25 more added lines; see GitHub link above)
```

#### 133. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L3295-L3298` → after: `L2759-L2795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR2759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L2759-L2795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L2759-L2795) · [Before (L3295-L3298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L3295-L3298)

```diff
-         state: eU,
-         filter: FU,
-         codeBlock: OU,
-         goToLine: pU
+         settings: Pe,
+         touch: Ne,
+         backdrop: Me,
+         className: qe,
+         children: ye,
+         label: Ye
+       } = ee;
+       const te = Sy(Pe, ".CrosshairStageControls");
+       return (0, tN.jsxs)(yM.e, {
+         level: 2,
+         className: MM()("CrosshairStage", qe),
+         style: Ly(Me),
+         ...te.handlers,
+         children: [(0, tN.jsx)("div", {
+           className: "CrosshairStageHold",
+           role: "img",
+ ... (21 more added lines; see GitHub link above)
```

#### 134. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L3302-L3312` → after: `L2799-L2824`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR2799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L2799-L2824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L2799-L2824) · [Before (L3302-L3312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L3302-L3312)

```diff
-       } = (0, RU.P)(), TU = (0, nU.useRef)(null), wU = (0, nU.useRef)(!0), qU = (0, nU.useRef)(0);
-       (0, nU.useLayoutEffect)((() => {
-         const UU = TU.current;
-         wU.current && (UU.scrollTop = UU.scrollHeight)
-       }), [eU.entries, eU.runs, FU]), (0, nU.useEffect)((() => {
-         const UU = TU.current,
-           jU = new ResizeObserver((() => {
-             wU.current && (UU.scrollTop = UU.scrollHeight)
-           }));
-         return jU.observe(UU), () => {
-           jU.disconnect()
+       } = (0, se.D)(), Re = (0, Me.useRef)(null);
+       (0, yy.m)("popup", Re, Qe),
+       function(ee) {
+         const Pe = (0, Me.useRef)(ee);
+         Pe.current = ee, (0, Me.useEffect)((() => {
+           window.history.pushState({
+             ...window.history.state,
+             [jy]: !0
+           }, "");
+           let ee = !1;
+           const Ne = () => {
+             ee = !0, Pe.current()
+           };
+           return window.addEventListener("popstate", Ne), () => {
+             var Pe;
+             window.removeEventListener("popstate", Ne), !ee && null !== (Pe = window.history.state) && void 0 !== Pe && Pe[jy] && window.history.back()
+ ... (10 more added lines; see GitHub link above)
```

#### 135. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L3315-L3347` → after: `L2827-L2896`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR2827) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L2827-L2896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L2827-L2896) · [Before (L3315-L3347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L3315-L3347)

```diff
-       const uU = new Map;
-       for (const nU of eU.entries) {
-         if (!(0, qn.c)(nU, FU)) continue;
-         const UU = uU.get(nU.runId);
-         UU ? UU.push(nU) : uU.set(nU.runId, [nU])
-       }
-       const AU = UU => (0, IU.jsx)(Wn, {
-         entry: UU,
-         goToLine: pU
-       }, UU.id);
-       return (0, IU.jsx)("div", {
-         className: "ConsoleListView",
-         children: (0, IU.jsxs)("div", {
-           ref: TU,
-           className: "ConsoleList",
-           onScroll: UU => {
- ... (17 more removed lines; see GitHub link above)
+       const he = Sy(Pe, ".CrosshairFullScreenPanel"),
+         [ue, He] = (0, Me.useState)(!0),
+         Xe = ue && te;
+       (0, Me.useEffect)((() => {
+         if (Xe) return Le.d.set({
+           crosshairGameView: !0
+         }), () => {
+           Le.d.set({
+             crosshairGameView: !1
+           })
+         }
+       }), [Xe]);
+       const [de, Ve] = (0, Me.useState)(!0);
+       return (0, qe.createPortal)((0, tN.jsxs)("div", {
+         ref: Re,
+         className: "CrosshairFullScreen",
+ ... (54 more added lines; see GitHub link above)
```

#### 136. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L3352-L3355` → after: `L2903-L2904`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR2903) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L2903-L2904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L2903-L2904) · [Before (L3352-L3355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L3352-L3355)

```diff
-         store: jU,
-         codeBlock: eU,
-         run: FU,
-         goToLine: OU
+         settings: Pe,
+         onChange: Ne
```

#### 137. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L3359` → after: `L2908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR2908) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L2908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L2908) · [Before (L3359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L3359)

```diff
-       } = (0, RU.P)(), KU = (0, Tn.b)(jU), [TU, wU] = (0, nU.useState)("all"), qU = 0 === KU.entries.length && 0 === KU.runs.length;
+       } = (0, se.D)(), ye = (0, Wy.f)(Pe), [Ye, te] = (0, zy.k)(), [le, Qe] = (0, Me.useState)(!1), xe = (0, Me.useRef)(null), [Re, Le] = (0, zy.k)(), [me, he] = (0, Me.useState)(!1);
```

#### 138. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L3361-L3362` → after: `L2910`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR2910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L2910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L2910) · [Before (L3361-L3362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L3361-L3362)

```diff
-         className: "CodeEditorConsolePanel",
-         "data-replay-redact": !0,
+         className: "SettingBox CrosshairShare",
```

#### 139. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L3364-L3389` → after: `L2912-L2922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR2912) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L2912-L2922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L2912-L2922) · [Before (L3364-L3389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L3364-L3389)

```diff
-           className: "CodeEditorConsoleHeader",
-           "data-panel-drag": !0,
-           children: [(0, IU.jsx)("span", {
-             className: "CodeEditorConsoleTitle",
-             children: pU("codeEditorConsole:title")
-           }), FU && (0, IU.jsx)(Ee.f, {
-             tooltipInner: pU(eU ? "codeEditorConsole:blockRunTooltip" : "codeEditorConsole:runTooltip"),
-             hoverOnly: !0,
-             children: (0, IU.jsxs)(aU.o, {
-               className: "CodeEditorConsoleButton",
-               onClick: FU,
-               children: [(0, IU.jsx)(BU.c, {
-                 name: "play"
-               }), pU("codeEditorConsole:run")]
-             })
-           }), (0, IU.jsx)(Ee.f, {
- ... (10 more removed lines; see GitHub link above)
+           className: "CrosshairShareRow",
+           children: [(0, tN.jsxs)(eN.Z, {
+             className: MM()("CrosshairCopy", {
+               ActiveSecondaryButton: Ye
+             }),
+             onClick: () => {
+               (0, zy.h)(ye, {
+                 useShareSheet: !1,
+                 onOutcome: ee => {
+                   Qe("failed" === ee), "copied" === ee && te()
+                 }
```

#### 140. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L3391` → after: `L2924-L2953`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR2924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L2924-L2953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L2924-L2953) · [Before (L3391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L3391)

```diff
-             })
+             },
+             children: [(0, tN.jsx)(PN.b, {
+               name: Ye ? "check" : "copy"
+             }), " ", qe(Ye ? "general:copied" : "crosshairSettings:copy")]
+           }), (0, tN.jsx)(MN.b, {
+             className: "CrosshairPaste",
+             domRef: xe,
+             ariaLabel: qe("crosshairSettings:paste"),
+             placeholderText: qe("crosshairSettings:paste"),
+             onValueChange: ee => {
+               const Pe = (0, Wy.e)(ee);
+               he(!Pe && ee.trim().length >= Wy.d), Pe && (Ne(Pe), xe.current.value = "", Le())
+             }
+           })]
+         }), le && (0, tN.jsx)("input", {
+           className: "CrosshairCode",
+ ... (14 more added lines; see GitHub link above)
```

#### 141. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L3422` → after: `L2958-L2959`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR2958) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L2958-L2959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L2958-L2959) · [Before (L3422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L3422)

```diff
-     var fn = eU(42692);
+     var Dy = Ne(38871);
+     let Jy = "sky";
```

#### 142. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L3424-L3449` → after: `L2961-L3021`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR2961) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L2961-L3021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L2961-L3021) · [Before (L3424-L3449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L3424-L3449)

```diff
-     function tn(UU) {
-       let {
-         store: jU,
-         codeBlock: eU,
-         run: FU,
-         goToLine: OU
-       } = UU;
-       const [pU, KU] = (0, cj.u)(cj.l), TU = null !== jU && pU, wU = (0, nU.useCallback)((() => {
-         KU(!0), bj("console")
-       }), [KU]), qU = (0, nU.useCallback)((() => {
-         KU(!1)
-       }), [KU]), uU = (0, nU.useCallback)((() => {
-         pU ? qU() : wU()
-       }), [pU, qU, wU]);
-       (0, nU.useEffect)((() => {
-         if (null !== jU) return function(UU, jU, eU) {
- ... (10 more removed lines; see GitHub link above)
+     function vy() {
+       const {
+         t: ee
+       } = (0, se.D)(), {
+         isTouchScreen: Pe,
+         gameState: Ne,
+         clientEscMenuOptions: qe
+       } = (0, Le.m)(["isTouchScreen", "gameState", "clientEscMenuOptions"]), ye = (0, Dy.l)(), [Ye, te] = (0, Me.useState)(Jy), le = ee => {
+         Jy = ee, te(ee)
+       }, [Qe, xe] = (0, Me.useState)(!1);
+       return (0, tN.jsxs)("div", {
+         className: "SettingsMenuRightInner CrosshairCategory",
+         children: [(0, tN.jsx)("div", {
+           className: "CrosshairPreviewSticky",
+           children: (0, tN.jsx)(Zy, {
+             className: "CrosshairPreviewStage",
+ ... (45 more added lines; see GitHub link above)
```

#### 143. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L3451-L3474` → after: `L3023-L3045`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR3023) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L3023-L3045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L3023-L3045) · [Before (L3451-L3474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L3451-L3474)

```diff
-           let OU = null !== (nU = null === (FU = UU.getState().runs.at(-1)) || void 0 === FU ? void 0 : FU.id) && void 0 !== nU ? nU : 0;
-           return UU.subscribe((() => {
-             const jU = UU.getState().runs.at(-1);
-             "failed" !== (null === jU || void 0 === jU ? void 0 : jU.verdict) || jU.id === OU || (0, Ej.f)() || (OU = jU.id, eU())
-           }))
-         }(jU, eU, wU)
-       }), [jU, eU, wU]);
-       const AU = (0, nU.useCallback)((UU => {
-         let {
-           path: jU,
-           line: eU,
-           column: nU
-         } = UU;
-         OU(jU, eU, void 0 === nU ? void 0 : nU - 1)
-       }), [OU]);
-       return {
- ... (8 more removed lines; see GitHub link above)
+         })]
+       })
+     }
+     var py = Ne(12871),
+       Ay = Ne(8105),
+       ny = Ne(38875),
+       Uy = Ne(6654),
+       wy = Ne(2614),
+       Ey = Ne(38880),
+       Ty = Ne(12995),
+       oy = Ne(1114);
+     const gy = (0, Me.memo)((function() {
+       const {
+         clientEscMenuOptions: ee
+       } = (0, Le.m)(["clientEscMenuOptions"]), {
+         recording: Pe,
+ ... (7 more added lines; see GitHub link above)
```

#### 144. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L3484-L3485` → after: `L3201-L3202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR3201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L3201-L3202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L3201-L3202) · [Before (L3484-L3485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L3484-L3485)

```diff
-     function cn(UU) {
-       return UU.join(",")
+     function iy(ee, Pe) {
+       return ee.kind === Pe.kind && ee.categories.bug === Pe.categories.bug && ee.categories.feedback === Pe.categories.feedback && ee.severities.bug === Pe.severities.bug && ee.severities.feedback === Pe.severities.feedback && ee.text === Pe.text && ee.game === Pe.game
```

#### 145. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L3487-L3561` → after: `L3204-L3210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR3204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L3204-L3210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L3204-L3210) · [Before (L3487-L3561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L3487-L3561)

```diff
-     const Nn = {
-       entries: [],
-       runs: [],
-       activity: null
-     };
-     class Xn {
-       constructor() {
-         this.state = Nn, this.nextRunId = 1, this.merger = new Ln.d, this.listeners = new Set, this.getState = () => this.state, this.subscribe = UU => (this.listeners.add(UU), () => {
-           this.listeners.delete(UU)
-         }), this.clear = () => {
-           this.merger.forgetRepeats();
-           const UU = this.state.runs.at(-1);
-           this.setState({
-             ...this.state,
-             entries: [],
-             runs: this.state.runs.filter((jU => jU === UU || (0, qn.g)(jU)))
- ... (59 more removed lines; see GitHub link above)
+ 
+     function Oy() {
+       const ee = Iy();
+       return null !== ee && null !== Cy && ee !== Cy && ay(), {
+         opened: By,
+         owner: null !== ee && void 0 !== ee ? ee : Cy,
+         confirmedSends: fy
```

#### 146. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L3564-L3604` → after: `L3213-L3215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR3213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L3213-L3215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L3213-L3215) · [Before (L3564-L3604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L3564-L3604)

```diff
-     const En = new class {
-       constructor(UU) {
-         this.deps = UU, this.blocks = new Map, this.leaveArmed = !1, UU.source.subscribeChat((UU => {
-           this.addLine(UU)
-         })), UU.source.subscribeRuns((UU => {
-           this.settleRun(UU)
-         }))
-       }
-       forBlock(UU) {
-         return this.blockAt(UU)
-       }
-       startRun(UU) {
-         const jU = this.blockAt(UU),
-           eU = jU.startRun(this.deps.now());
-         return this.deps.setTimeout((() => {
-           jU.settle(eU.id, {
- ... (25 more removed lines; see GitHub link above)
+ 
+     function cy(ee, Pe) {
+       By = function(ee) {
```

#### 147. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L3606-L3607` → after: `L3217-L3219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR3217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L3217-L3219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L3217-L3219) · [Before (L3606-L3607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L3606-L3607)

```diff
-           content: jU,
-           worldCodeOutput: eU
+           categories: Pe,
+           text: Ne,
+           game: Me
```

#### 148. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L3609-L3653` → after: `L3221-L3222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR3221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L3221-L3222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L3221-L3222) · [Before (L3609-L3653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L3609-L3653)

```diff
-         var nU;
-         null !== eU && void 0 !== eU && eU.codeBlock && (null === (nU = this.blocks.get(cn(eU.codeBlock.pos))) || void 0 === nU || nU.addLine((0, Hn.b)(jU), eU, this.deps.now()))
-       }
-     }({
-       source: new Sn.b,
-       onNextLeave: Dn.d,
-       now: Date.now,
-       setTimeout: (UU, jU) => {
-         window.setTimeout(UU, jU)
-       }
-     });
- 
-     function Bn(UU) {
-       let {
-         Cu: jU,
-         setWorld: eU,
- ... (29 more removed lines; see GitHub link above)
+         return null === Pe.bug && null === Pe.feedback && "" === Ne && "" === Me
+       }(ee) ? ry : ee, Cy = null !== Pe && void 0 !== Pe ? Pe : Iy()
```

#### 149. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L3658-L3693` → after: `L3225-L3226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR3225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L3225-L3226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L3225-L3226) · [Before (L3658-L3693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L3658-L3693)

```diff
-     function Yn(UU) {
-       let {
-         forceOpen: jU,
-         children: eU
-       } = UU;
-       const {
-         t: FU
-       } = (0, RU.P)(), [OU, pU] = (0, nU.useState)(!1), KU = OU || jU, TU = (0, nU.useRef)(null), wU = (0, nU.useRef)(null), qU = (0, nU.useCallback)((() => {
-         pU(!1)
-       }), []);
-       return (0, rn.e)(TU, qU), ae(OU, qU), (0, Zn.r)("popup", wU, qU, KU), (0, IU.jsxs)("div", {
-         ref: TU,
-         className: "CodeEditorWindowsMenu",
-         children: [(0, IU.jsx)(Ee.f, {
-           tooltipInner: FU("codeEditorPanels:windowsTooltip"),
-           placement: "top",
- ... (20 more removed lines; see GitHub link above)
+     function ay() {
+       By = ry, Cy = null
```

#### 150. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L3727-L3728` → after: `L3229-L3230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR3229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L3229-L3230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L3229-L3230) · [Before (L3727-L3728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L3727-L3728)

```diff
-         request: ve.d,
-         wanted: () => (0, yn.e)(Vn.d.stack())
+         bug: "feedback:kindBug",
+         feedback: "feedback:kindFeedback"
```

#### 151. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L3731-L3735` → after: `L3233-L3277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR3233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L3233-L3277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L3233-L3277) · [Before (L3731-L3735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L3731-L3735)

```diff
-         request: ve.g,
-         wanted: () => null !== Vn.d.topDialog()
-       };
-     var kn = eU(1957),
-       sn = eU(2436);
+         performance: "feedback:bugPerformance",
+         connection: "feedback:bugConnection",
+         gameplay: "feedback:bugGameplay",
+         controls: "feedback:bugControls",
+         graphics: "feedback:bugGraphics",
+         ui: "feedback:bugUi",
+         audio: "feedback:bugAudio",
+         account: "feedback:bugAccount",
+         shop: "feedback:bugShop",
+         worlds: "feedback:bugWorlds",
+         social: "feedback:bugSocial",
+         other: "feedback:other"
+       },
+       PY = {
+         idea: "feedback:feedbackIdea",
+         balance: "feedback:feedbackBalance",
+ ... (29 more added lines; see GitHub link above)
```

#### 152. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L3737-L3740` → after: `L3279-L3288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR3279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L3279-L3288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L3279-L3288) · [Before (L3737-L3740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L3737-L3740)

```diff
-     function bn() {
-       return (0, kn.o)({
-         byPlayer: !0
-       }), !0
+     function tY(ee) {
+       return ee.contentTypes.some((ee => ee.startsWith("video/")))
+     }
+ 
+     function lY(ee) {
+       return {
+         min: String(ee.minTextLength),
+         max: String(ee.maxFiles),
+         size: String(Math.floor(ee.maxFileBytes / YY))
+       }
```

#### 153. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L3744-L3760` → after: `L3302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR3302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L3302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L3302) · [Before (L3744-L3760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L3744-L3760)

```diff
-       const eU = (0, nU.useRef)(jU);
-       eU.current = jU, (0, nU.useEffect)((() => {
-         if (!UU) return;
-         const jU = UU => {
-           (0, We.isTextEntry)(UU.target) && !(0, sn.e)(UU) && (0, fU.v)(UU.code) && (UU.stopPropagation(), UU.preventDefault(), function(UU) {
-             const jU = eU => {
-               eU.code === UU && ("keyup" === eU.type ? (window.removeEventListener("keydown", jU, !0), window.removeEventListener("keyup", jU, !0)) : eU.repeat && eU.stopPropagation())
-             };
-             window.addEventListener("keydown", jU, !0), window.addEventListener("keyup", jU, !0)
-           }(UU.code), eU.current())
-         };
-         window.addEventListener("keydown", jU, !0);
-         const nU = (0, Je.d)(bn);
-         return () => {
-           window.removeEventListener("keydown", jU, !0), nU()
-         }
- ... (1 more removed lines; see GitHub link above)
+       return "attachmentTypeNotAllowed" !== ee || tY(Pe) ? sY[ee] : "feedback:fileTypeImages"
```

#### 154. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L3762-L3767` → after: `L3304-L3312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR3304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L3304-L3312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L3304-L3312) · [Before (L3762-L3767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L3762-L3767)

```diff
-     var xn = eU(42721),
-       vn = eU(2004),
-       Pn = eU(4327);
-     const dn = (0, nU.lazy)((() => Promise.all([eU.e(371), eU.e(368), eU.e(370), eU.e(367), eU.e(123), eU.e(369), eU.e(140), eU.e(167), eU.e(366)]).then((() => eU(55741))))),
-       UF = (0, nU.lazy)((() => Promise.all([eU.e(118), eU.e(120), eU.e(121), eU.e(119), eU.e(373)]).then((() => eU(55902))))),
-       jF = (0, nU.lazy)((() => Promise.all([eU.e(371), eU.e(370), eU.e(123), eU.e(120), eU.e(121), eU.e(119), eU.e(369), eU.e(140), eU.e(131)]).then((() => eU(55910)))));
+     var xY = Ne(6143);
+     const RY = {
+       png: "image/png",
+       jpg: "image/jpeg",
+       jpeg: "image/jpeg",
+       webp: "image/webp",
+       mp4: "video/mp4",
+       webm: "video/webm"
+     };
```

#### 155. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L3770` → after: `L3315-L3321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR3315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L3315-L3321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L3315-L3321) · [Before (L3770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L3770)

```diff
-       return KU.gameBridge.query("worldCodeAiChunk", UU)
+       var Pe;
+       const Ne = null === (Pe = /\.([a-z0-9]+)$/i.exec(ee.name)) || void 0 === Pe ? void 0 : Pe[1].toLowerCase(),
+         Me = "" === ee.type && void 0 !== Ne ? RY[Ne] : void 0;
+       return void 0 === Me ? ee : new File([ee], ee.name, {
+         type: Me,
+         lastModified: ee.lastModified
+       })
```

#### 156. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L3773-L3774` → after: `L3324-L3325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR3324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L3324-L3325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L3324-L3325) · [Before (L3773-L3774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L3773-L3774)

```diff
-     function nF() {
-       return KU.gameBridge.query("worldCodeAiGameState", null)
+     function mY(ee, Pe) {
+       return ee.contentTypes.some((ee => ee === Pe))
```

#### 157. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L3779-L3788` → after: `L3336-L3413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR3336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L3336-L3413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L3336-L3413) · [Before (L3779-L3788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L3779-L3788)

```diff
-         gsUrl: jU,
-         gameNameWithVariation: eU,
-         lobbyName: nU
-       } = Tj();
-       return (0, AU.postJsonWithMetricsCookiesAndJsonResponse)(`${jU}/code/get-lobby-code`, uU.Sc["get-lobby-code"].toBuffer({
-         gameNameWithVariation: eU,
-         lobbyName: nU,
-         path: UU
-       }), {
-         retries: 1
+         t: Ye
+       } = (0, se.D)(), te = (0, Me.useRef)(null), [le, Qe] = (0, Me.useState)(null), xe = lY(qe);
+       return (0, tN.jsxs)("div", {
+         className: "PlayerFeedbackAttachments",
+         children: [(0, tN.jsxs)("div", {
+           className: "PlayerFeedbackAttachRow",
+           children: [(0, tN.jsxs)("div", {
+             className: "PlayerFeedbackHint",
+             children: [tY(qe) && Ye("feedback:attachHintClips", xe), !tY(qe) && Ye("feedback:attachHintImages", xe)]
+           }), (0, tN.jsx)("input", {
+             ref: te,
+             type: "file",
+             accept: qe.contentTypes.join(","),
+             multiple: !0,
+             hidden: !0,
+             onChange: ee => {
+ ... (62 more added lines; see GitHub link above)
```

#### 158. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L3792-L3796` → after: `L3417-L3418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR3417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L3417-L3418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L3417-L3418) · [Before (L3792-L3796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L3792-L3796)

```diff
-     function OF(UU) {
-       void 0 !== UU && (0, vn.reportAnalyticsClick)({
-         id: "code_editor.open",
-         value: UU
-       })
+     function uY(ee, Pe, Ne) {
+       return ee.attachmentsRefused && Pe > 0 ? "feedback:sentWithoutAttachments" : ee.attachmentsFailed > 0 ? "feedback:sentAttachmentFailed" : yY[Ne]
```

#### 159. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L3905-L4006` → after: `L3421-L3476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR3421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L3421-L3476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L3421-L3476) · [Before (L3905-L4006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L3905-L4006)

```diff
-         function Jn(UU) {
-           jj(UU), clearTimeout(qe.current), qe.current = setTimeout((() => {
-             jj({
-               message: null,
-               type: null
-             })
-           }), 3e3)
-         }
-         const Wn = (0, nU.useCallback)((function() {
-             let UU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-             Me.current && xe.current && (KU.gameBridge.send("sendCodeCollab", {
-               Zn: cU.e.Leave,
-               rn: (0, cU.x)(xe.current),
-               Eq: !!UU || null
-             }), Me.current = !1, xe.current = null), Le(null)
-           }), []),
- ... (86 more removed lines; see GitHub link above)
+     function HY(ee) {
+       let {
+         onSent: Pe
+       } = ee;
+       const {
+         t: Ne
+       } = (0, se.D)(), {
+         gameState: qe
+       } = (0, Le.m)(["gameState"]), ye = BP(), [Ye] = (0, Me.useState)(Oy), {
+         opened: te
+       } = Ye, [Qe, xe] = (0, Me.useState)(te.kind), [Re, he] = (0, Me.useState)(te.categories), [ue, Xe] = (0, Me.useState)(te.severities), [de, Ve] = (0, Me.useState)(te.text), [Fe, Se] = (0, Me.useState)(te.game), [Ze, je] = (0, Me.useState)([]), [Ke, ze] = (0, Me.useState)(!1) … [truncated]
+       Ae.current = {
+         kind: Qe,
+         categories: Re,
+         severities: ue,
+         text: de,
+ ... (40 more added lines; see GitHub link above)
```

#### 160. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L4008-L4010` → after: `L3478-L3488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR3478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L3478-L3488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L3478-L3488) · [Before (L4008-L4010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L4008-L4010)

```diff
-             null === (jU = qn.current) || void 0 === jU || jU.onLobbyFilesChanged({
-               ...FU,
-               ...(0, iU.j)(he.current.assets)
+           }
+           if (!0 === qe.ok) return fy++, iy(By, Me) && ay(), Hq.g.showMessage({
+             translationKey: uY(qe, Ze.length, Qe)
+           }), void Pe();
+           if (!ve.current) {
+             const ee = "disabled" === qe.reason ? "feedback:disabled" : function(ee) {
+               const Pe = Iy();
+               return iy(By, ee) && (null === Pe || null === Cy || Pe === Cy)
+             }(Me) ? "feedback:failedKept" : "feedback:failed";
+             return void Hq.g.showMessage({
+               translationKey: ee
```

#### 161. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L4012-L4021` → after: `L3490-L3500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR3490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L3490-L3500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L3490-L3500) · [Before (L4012-L4021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L4012-L4021)

```diff
-           }), [Ln]),
-           Nn = (0, nU.useCallback)((() => FF(ve.current).then((async UU => {
-             if (!Me.current || !UU.files) return null;
-             cn(UU.files);
-             const jU = await wj({
-               action: "state"
-             });
-             return ye(jU), {
-               ...UU.files,
-               ...(0, iU.j)(jU.assets)
+           }
+           const te = function(ee, Pe) {
+             switch (ee.reason) {
+               case "rateLimited":
+                 return "feedback:rateLimited";
+               case "disabled":
+                 return "feedback:disabled";
+               case "refused":
+                 return QY(ee.refusal, Pe);
+               default:
+                 return "feedback:failed"
```

#### 162. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L4023-L4044` → after: `L3502-L3648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR3502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L3502-L3648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L3502-L3648) · [Before (L4023-L4044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L4023-L4044)

```diff
-           })).catch((UU => (console.error("[CodeCollab] Failed to fetch lobby files via HTTP", UU), Jn({
-             message: "Could not refresh the file list",
-             type: "warning"
-           }), null)))), [cn, ye]),
-           Xn = () => {
-             QU()
-           },
-           Zn = yU && (0, Pn.l)(Zj);
-         Mn(Zn, Xn), (0, nU.useEffect)((() => {
-           if (nj(""), !yU || !kU) return;
-           let UU = !1;
-           return he.current = {
-             assets: {},
-             revision: 0
-           }, Ge(he.current), wj({
-             action: "state"
- ... (6 more removed lines; see GitHub link above)
+           }(qe, ye);
+           pe.current = !1, ze(!1), ke(te)
+         }, Ce = ne ? Ie.map((ee => ({
+           value: ee,
+           label: Ne(eY[ee])
+         }))) : ie.map((ee => ({
+           value: ee,
+           label: Ne(PY[ee])
+         })));
+       return (0, tN.jsxs)("div", {
+         className: "PlayerFeedbackForm",
+         children: [(0, tN.jsx)("fieldset", {
+           className: "PlayerFeedbackFieldset",
+           disabled: Ke,
+           children: (0, tN.jsxs)("div", {
+             className: "PlayerFeedbackFields",
+ ... (131 more added lines; see GitHub link above)
```

#### 163. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L4046-L4070` → after: `L3650-L3777`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR3650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L3650-L3777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L3650-L3777) · [Before (L4046-L4070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L4046-L4070)

```diff
-         }), [yU, kU, ye]);
-         const rn = (0, nU.useCallback)((function() {
-             let UU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-             xe.current && ("lobby" === xe.current.kind && fn.e.startRun(), KU.gameBridge.send("sendCodeCollab", {
-               Zn: cU.e.Submit,
-               rn: (0, cU.x)(xe.current),
-               ...UU ? {
-                 Vn: "keepOpen"
-               } : {}
-             }))
-           }), []),
-           kn = function() {
-             let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
-             "exportButton" === Ue && ((0, Ze.c)("exportButton"), Te.current = !0), (0, TU.l)(UU), we.current = !0, Xn()
-           },
-           sn = (0, nU.useCallback)((() => {
- ... (9 more removed lines; see GitHub link above)
+         }()
+       }), []), (0, tN.jsx)("div", {
+         className: "SettingsMenuRightInner",
+         children: (0, tN.jsx)(HY, {
+           onSent: () => {
+             Pe((ee => ee + 1))
+           }
+         }, ee)
+       })
+     }
+     var dY = Ne(4149),
+       VY = Ne(4144);
+ 
+     function FY() {
+       me.h.close()
+     }
+ ... (112 more added lines; see GitHub link above)
```

#### 164. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L4072-L4080` → after: `L3779-L3796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR3779) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L3779-L3796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L3779-L3796) · [Before (L4072-L4080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L4072-L4080)

```diff
-           }), [ue]),
-           vn = (0, nU.useCallback)((UU => {
-             KU.gameBridge.send("sendCodeCollab", {
-               Zn: cU.e.SetEngine,
-               rn: (0, cU.x)({
-                 kind: "lobby",
-                 path: ve.current
-               }),
-               Vn: UU
+           });
+         case "controls":
+           return (0, tN.jsx)(fq.e, {});
+         case "crosshair":
+           return (0, tN.jsx)(vy, {});
+         case "controller":
+           return (0, tN.jsx)(py.c, {});
+         case "updateLog":
+           return (0, tN.jsx)(SY, {});
+         case "information":
+           return (0, tN.jsx)("div", {
+             className: "SettingsMenuRightInner",
+             children: (0, tN.jsx)("div", {
+               className: "SettingBox",
+               children: (0, tN.jsx)(Me.Suspense, {
+                 fallback: null,
+ ... (2 more added lines; see GitHub link above)
```

#### 165. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L4082-L4144` → after: `L3798-L3855`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR3798) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L3798-L3855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L3798-L3855) · [Before (L4082-L4144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L4082-L4144)

```diff
-           }), []),
-           wF = (0, nU.useCallback)((UU => {
-             if (!Pe.current && Pj && (xU.current || kU)) {
-               if (kU) {
-                 var jU;
-                 const eU = (0, NU.q)(en.current, ve.current),
-                   nU = (0, oU.o)(UU, eU);
-                 return sU.current = nU, ce((UU => ({
-                   ...UU,
-                   [ve.current]: nU
-                 }))), void(null === (jU = qn.current) || void 0 === jU || jU.onDocTextChanged(ve.current, nU))
-               }
-               sU.current = UU, kj(UU)
-             }
-           }), [Pj, kU]);
-         (0, OU.f)("EditLobbyCode", (UU => {
- ... (47 more removed lines; see GitHub link above)
+           });
+         case "alternativeDomains":
+           return (0, tN.jsx)(kY, {});
+         case "replayViewer":
+           return (0, tN.jsx)(gy, {});
+         case "developerTools":
+           return (0, tN.jsx)("div", {
+             className: "SettingsMenuRightInner",
+             children: (0, tN.jsx)(lN, {
+               setApplySettingsCallback: ye
+             })
+           });
+         case "feedback":
+           return (0, tN.jsx)(XY, {})
+       }
+     }));
+ ... (42 more added lines; see GitHub link above)
```

#### 166. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L4146-L4256` → after: `L3857-L3869`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR3857) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L3857-L3869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L3857-L3869) · [Before (L4146-L4256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L4146-L4256)

```diff
-           if (UU.type === cU.h.EngineSettings && kU) return void ze(aj(UU.engineSettings));
-           const nU = UU.type === cU.h.Joined ? (0, cU.k)(UU.docKey) : null,
-             OU = kU && "lobby" === (null === (jU = xe.current) || void 0 === jU ? void 0 : jU.kind) && (0, NU.k)(xe.current.path) && "lobby" === (null === nU || void 0 === nU ? void 0 : nU.kind) && (0, NU.k)(nU.path);
-           if (!eU || UU.docKey === eU || OU)
-             if (UU.type !== cU.h.ForceClose) {
-               if (yU)
-                 if (UU.type === cU.h.Joined) {
-                   var pU;
-                   const wU = JSON.parse(UU.peers),
-                     qU = UU.existingCursors ? JSON.parse(UU.existingCursors) : [],
-                     lU = (0, hU.d)(),
-                     JU = Tj(),
-                     {
-                       gsUrl: WU,
-                       gameNameWithVariation: aU,
-                       lobbyName: zU
- ... (95 more removed lines; see GitHub link above)
+         }, be = Ee.tab, eP = Object.keys(Se.b).filter((ee => ae(ee, be, ze || Ie))), PP = eP.includes(be) ? be : JY(Ue), [NP, MP] = (0, Me.useState)(!1);
+         if (NP !== Pe && (MP(Pe), oe.current++, Pe)) {
+           const ee = Le.d.get("openSettingsCategory");
+           Oe.current = ee, ie(ze);
+           const Pe = (0, Ze.j)() ? vY.get(Ue) : void 0,
+             Ne = null !== ee && void 0 !== ee ? ee : Pe;
+           Te({
+             tab: void 0 !== Ne && ae(Ne, Ne, ze) ? Ne : JY(Ue),
+             seq: Ee.seq + 1
+           }), re(null)
+         }(0, ue.i)("toggleFullCoordinateOverlay", (() => {
+           const ee = ke("showCoordinates") && ke("showChunkCoordinates") && ke("showFPS");
+           pe("showCoordinates", !ee), pe("showChunkCoordinates", !ee), pe("showFPS", !ee)
```

#### 167. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L4258-L4263` → after: `L3871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR3871) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L3871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L3871) · [Before (L4258-L4263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L4258-L4263)

```diff
-         const qF = (0, nU.useCallback)((() => {
-             yU && (tj(!1), window.open("/docs", "_blank", "popup=yes,width=1200,height=800"))
-           }), [yU]),
-           uF = (0, nU.useCallback)((() => {
-             tj(!1)
-           }), []);
+         const qP = null !== De && void 0 !== De ? De : We;
```

#### 168. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L4265-L4268` → after: `L3873-L3903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR3873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L3873-L3903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L3873-L3903) · [Before (L4265-L4268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L4265-L4268)

```diff
-           yU && Pj && ("docsButton" === ne && Jj ? (0, Ze.c)("docsButton") : ne && Ze.f.includes(ne) && !Jj && (tj(!0), Ij(!1)))
-         }), [yU, Pj, ne, Jj, Ij]);
-         const AF = (0, nU.useCallback)((() => {
-           Ij(!1)
+           if (Pe && null !== qP) return function(ee) {
+             if (we) return () => {};
+             let Pe = null,
+               Ne = null;
+             const Me = () => {
+                 var ee;
+                 null !== Ne && (clearTimeout(Ne), Ne = null), null === (ee = Pe) || void 0 === ee || ee.disconnect(), Pe = null
+               },
+               qe = () => {
+                 const Pe = ge(ee);
+                 null !== Pe && (we = !0, Me(), (0, ne.reportAnalyticsClick)({
+                   id: "settings.unknown_tab_seen",
+                   value: Ce(window.location.hostname, Be(Pe))
+                 }))
+               };
+             return Ne = setTimeout((() => {
+ ... (15 more added lines; see GitHub link above)
```

#### 169. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L4270-L4276` → after: `L3905-L3933`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR3905) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L3905-L3933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L3905-L3933) · [Before (L4270-L4276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L4270-L4276)

```diff
-         (0, nU.useEffect)((() => {
-           yU && Pj && vj && ("aiHelperButton" === Ke && Yj ? (0, Ze.c)("aiHelperButton") : Ke && Ze.b.includes(Ke) && !Yj && (Ij(!0), tj(!1)))
-         }), [yU, Pj, vj, Ke, Yj, Ij]), (0, nU.useEffect)((() => {
-           if (!Zn || !Pj) return;
-           const UU = kU ? "worldCode" : "codeBlock";
-           return (0, Ze.C)(UU, !0), () => {
-             (0, Ze.C)(UU, !1)
+         const yP = (0, Me.useCallback)((ee => {
+             re((() => ee))
+           }), []),
+           YP = (0, Me.useRef)(!1),
+           tP = (0, Me.useCallback)((async () => {
+             const ee = fe.current;
+             if (null !== ee) {
+               fe.current = null, re(null), YP.current = !0;
+               try {
+                 await ee()
+               } finally {
+                 YP.current = !1
+               }
+             }
+           }), []),
+           lP = (0, Me.useCallback)((async ee => {
+ ... (13 more added lines; see GitHub link above)
```

#### 170. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L4279-L4280` → after: `L3936-L3941`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR3936) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L3936-L3941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L3936-L3941) · [Before (L4279-L4280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L4279-L4280)

```diff
-           if (yU) return () => {
-             Te.current ? Te.current = !1 : (0, Ze.z)()
+           if (!Pe) return;
+           const ee = me.h.registerStepBack((() => !!YP.current || null !== fe.current && (tP().then((() => {
+             (0, he.x)(me.h.stack()) === He.k.SETTINGS && me.h.back()
+           })), !0)));
+           return () => {
+             ee(), tP()
```

#### 171. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L4282-L4284` → after: `L3943-L10885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR3943) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L3943-L10885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L3943-L10885) · [Before (L4282-L4284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L4282-L4284)

```diff
-         }), [yU]), (0, nU.useEffect)((() => {
-           (0, Ze.G)("exportButton", !!dj)
-         }), [dj]);
+         }), [Pe, tP]), Pe ? (0, tN.jsx)(bP.d, {
+           tabs: eP.map((ee => ({
+             value: ee,
+             icon: Se.b[ee].icon,
+             label: Ke(Se.b[ee].displayName)
+           }))),
+           value: PP,
+           ariaLabel: Ke("general:settings"),
+           swipeable: !0,
+           tabsRef: Je,
+           tallTabs: !0,
+           onChange: ee => {
+             lP(ee)
+           },
+           children: (0, tN.jsx)("div", {
+             ref: ve,
+ ... (6927 more added lines; see GitHub link above)
```

#### 172. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L4286-L4319` → after: `L10887-L10889`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR10887) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L10887-L10889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L10887-L10889) · [Before (L4286-L4319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L4286-L4319)

```diff
-           t: lF
-         } = (0, RU.P)(), JF = !Yj && ij > Qj, WF = JF ? aU.T : aU.I, aF = (0, nU.useCallback)(((UU, jU, eU) => {
-           FU.m.Au("CodeEditorGoToLine", {
-             path: UU,
-             line: jU,
-             column: eU
-           }), kU && Ln(UU)
-         }), [kU, Ln]), zF = (0, nU.useMemo)((() => kU ? fn.e : bU && En.forBlock(bU)), [kU, bU]), fF = (0, nU.useCallback)((() => {
-           const UU = xe.current;
-           "codeBlock" === (null === UU || void 0 === UU ? void 0 : UU.kind) ? FU.m.Au("codeCollabRun", {
-             docKey: (0, cU.x)(UU),
-             runId: En.startRun(UU.pos)
-           }): rn(!0)
-         }), [rn]), tF = !!Pj && (kU || !!xU.current), HF = tn({
-           store: zF,
-           codeBlock: !kU,
- ... (18 more removed lines; see GitHub link above)
+           state: Ne,
+           view: qe
+         } = (0, hq.q)(), [ye, Ye] = (0, Me.useState)(!1), [te, le] = (0, Me.useState)(!1), [se, Qe] = (0, Me.useState)(null), xe = (0, Me.useRef)(null), Re = (0, Me.useRef)(!1), Le = Pe && "ready" === (null === qe || void 0 === qe ? void 0 : qe.kind);
```

#### 173. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L4321-L4357` → after: `L10891-L10930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR10891) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L10891-L10930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L10891-L10930) · [Before (L4321-L4357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L4321-L4357)

```diff
-           RF && Qe && !RF.includes(Qe) && (Ce(null), be(null), kU && !Me.current && an(ve.current))
-         }), [Qe, RF, kU, an]), un.current = {
-           collabState: He,
-           ensureJoinedPath: zn,
-           waitForLobbyPath: Hn,
-           pullLobbyFiles: Nn,
-           t: lF,
-           canEditCode: !!Pj
-         }, qn.current || (qn.current = new pj({
-           getLobbyFiles: () => ({
-             ...en.current,
-             ...(0, iU.j)(he.current.assets)
-           }),
-           deleteSchematic: async UU => {
-             const jU = await wj({
-               action: "remove",
- ... (21 more removed lines; see GitHub link above)
+           ee ? Le && !Re.current && (Re.current = !0, (0, hq.n)("daily_drop.shown", "tile")) : Re.current = !1
+         }), [ee, Le]), (0, Me.useEffect)((() => {
+           ee || (de(), le(!1))
+         }), [ee]);
+         const he = ee && null === se && !(0, hq.k)(qe);
+         (0, Me.useEffect)((() => {
+           he && me.h.openPage(He.k.CUSTOMISATION)
+         }), [he]);
+         const ue = (0, Me.useRef)(!1),
+           Xe = (0, Me.useRef)(ee);
+ 
+         function de() {
+           null !== xe.current && (xe.current = null, Qe(null))
+         }
+         return Xe.current = ee, {
+           state: Ne,
+ ... (24 more added lines; see GitHub link above)
```

#### 174. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L4359-L4367` → after: `L10932-L11017`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR10932) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L10932-L11017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L10932-L11017) · [Before (L4359-L4367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L4359-L4367)

```diff
-           ensureJoined: UU => un.current.ensureJoinedPath(UU),
-           createFile: (UU, jU) => {
-             !1 !== (null === jU || void 0 === jU ? void 0 : jU.focus) && (nn.current = UU), KU.gameBridge.send("sendCodeCollab", {
-               Zn: cU.e.CreateFile,
-               rn: (0, cU.x)({
-                 kind: "lobby",
-                 path: ve.current
-               }),
-               Bq: UU
+           closeReveal: de
+         }
+       }(ee, Pe);
+       return {
+         shown: (0, hq.k)(qe.view) || null !== qe.reveal,
+         tile: qe.state && qe.view && (0, tN.jsx)(XR, {
+           state: qe.state,
+           view: qe.view,
+           claiming: qe.claiming,
+           onOpen: qe.open
+         }),
+         claimFailed: qe.claimFailed && (0, tN.jsx)("div", {
+           className: "StoreNotice StoreNoticeError",
+           children: Ne("dailyDrop:claimFailed")
+         }),
+         reveal: qe.reveal && (0, tN.jsx)(nR, {
+ ... (70 more added lines; see GitHub link above)
```

#### 175. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L4370-L4382` → after: `L11050-L11252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR11050) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L11050-L11252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L11050-L11252) · [Before (L4370-L4382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L4370-L4382)

```diff
-           renameFile: (UU, jU) => {
-             const eU = (0, cU.x)({
-               kind: "lobby",
-               path: ve.current
-             });
-             ve.current === UU && (Fn.current = {
-               fromPath: UU,
-               toPath: jU
-             }, ge(jU)), KU.gameBridge.send("sendCodeCollab", {
-               Zn: cU.e.RenameFile,
-               rn: eU,
-               Bq: UU,
-               Zq: jU
+           Ye = () => (0, Le.h)(Le.d.get("gameState")),
+           te = (0, NR.v)(Date.now());
+         (0, NR.d)({
+           giftCardsInStore: Pe,
+           menuClosed: ye(),
+           inGame: Ye(),
+           idleVisit: (0, NR.w)(qe) && "giftCardRedeem" !== (0, rN.j)(),
+           ...(0, NR.n)(),
+           today: te
+         }) && (0, BR.d)((() => {
+           ye() && !Ye() && (0, NR.n)().lastShownDay !== te && ((0, NR.u)(te), WN.NotificationProvider.showCustomPopup({
+             body: ee => (0, tN.jsx)(CR, {
+               close: ee
+             }),
+             disableExitButton: !0,
+             unlockPointerKey: "GiftCardExitPrompt"
+ ... (187 more added lines; see GitHub link above)
```

#### 176. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L4384-L4385` → after: `L11254-L11434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR11254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L11254-L11434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L11254-L11434) · [Before (L4384-L4385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L4384-L4385)

```diff
-           },
-           deleteFile: UU => {
+           }
+           Be.current = null
+         }
+       }), [de, Ne]), (0, Me.useEffect)((() => {
+         Je(null)
+       }), [Qe.query, de]), (0, Me.useEffect)((() => {
+         if (!ve) return;
+         const ee = setTimeout((() => {
+           pe(null)
+         }), 8e3);
+         return () => {
+           clearTimeout(ee)
+         }
+       }), [ve]);
+       const be = Ye.superRankInfo,
+         eP = Ye.getOwnedCosmeticPacks(),
+ ... (165 more added lines; see GitHub link above)
```

#### 177. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L4388-L4397` → after: `L11437-L11438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR11437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L11437-L11438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L11437-L11438) · [Before (L4388-L4397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L4388-L4397)

```diff
-           waitForLobbyPath: (UU, jU, eU) => un.current.waitForLobbyPath(UU, jU, eU),
-           pullLobbyFiles: () => un.current.pullLobbyFiles(),
-           setMessage: (UU, jU) => {
-             Jn({
-               message: UU,
-               type: jU
-             })
-           },
-           onUnlinked: () => {
-             Kn(!1)
+           onChooseRecipient: () => {
+             Xe(NL), Oe()
```

#### 178. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L4399-L4406` → after: `L11440-L11441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR11440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L11440-L11441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L11440-L11441) · [Before (L4399-L4406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L4399-L4406)

```diff
-           t: UU => un.current.t(UU),
-           canEditCode: () => un.current.canEditCode,
-           getStorageKey: () => {
-             const {
-               gameNameWithVariation: UU,
-               lobbyName: jU
-             } = KU.gameBridge.latest("connectedGame");
-             return (0, PU.i)(UU, jU)
+           onAct: () => {
+             VP("superRank")
```

#### 179. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L4408-L4456` → after: `L11443-L11504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR11443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L11443-L11504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L11443-L11504) · [Before (L4408-L4456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L4408-L4456)

```diff
-         }));
-         const LF = (0, nU.useCallback)((async UU => {
-             const jU = qn.current;
-             if (!jU) return !1;
-             try {
-               return await jU.writeLobbyFiles(UU)
-             } catch (eU) {
-               return console.error("World Code AI: couldn't write the change", eU), !1
-             }
-           }), []),
-           SF = (0, nU.useCallback)((async UU => {
-             var jU, eU;
-             const nU = null === (jU = UU.find((UU => UU.path === Rn.e))) || void 0 === jU ? void 0 : jU.text,
-               FU = xe.current;
-             return void 0 !== nU && "codeBlock" === (null === FU || void 0 === FU ? void 0 : FU.kind) && (!(null === (eU = An.current) || void 0 === eU || !eU.call(An, (0, cU.x)(FU), nU)) && (sU.current = nU, kj(nU), !0))
-           }), []),
- ... (33 more removed lines; see GitHub link above)
+         })
+       }));
+       const jP = null === SP;
+       if (jP && !ge && Ge(!0), !jP && !ge) return SP;
+       const KP = (0, tN.jsx)(lx.d, {
+         selfName: le ? Ye.getPlayerName() : "",
+         giftRecipient: Qe,
+         suggestionsVersion: null !== (Pe = null === ve || void 0 === ve ? void 0 : ve.seq) && void 0 !== Pe ? Pe : 0,
+         pulseSignal: jP ? je : 0,
+         focusedSignalRef: ze,
+         disabled: uP || !le,
+         self: Ze ? "menu" : "radio",
+         onAskForName: Oe
+       });
+       return (0, tN.jsxs)(tN.Fragment, {
+         children: [SP, (0, tN.jsx)(bP.b, {
+ ... (46 more added lines; see GitHub link above)
```

#### 180. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L4458-L4475` → after: `L11506-L11514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR11506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L11506-L11514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L11506-L11514) · [Before (L4458-L4475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L4458-L4475)

```diff
-               }]
-             })
-           }), [rn, kU]),
-           EF = (0, nU.useCallback)((UU => {
-             const jU = bU,
-               eU = xU.current;
-             kU || !jU || KU.gameBridge.lookup("codeBlockClickable", jU) ? (0, hn.n)(UU, {
-               submit: () => {
-                 rn(), FU.m.Au("chat", {
-                   content: [{
-                     str: "\ud83e\udd16 Testing your change. The AI Helper comes back in a moment.",
-                     style: {
-                       color: EU.B.cyanUiText
-                     }
-                   }]
-                 }), !kU && jU && setTimeout((() => {
- ... (2 more removed lines; see GitHub link above)
+               } : null,
+               superRankTotalDays: (0, Nx.x)(be),
+               busy: uP,
+               highlightItem: Ae,
+               onOpen: function(ee) {
+                 (0, ne.reportAnalyticsClick)({
+                   id: "store.item_open",
+                   value: ee
+                 }), Xe((0, rN.f)(ee))
```

#### 181. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L4477-L4609` → after: `L11516-L11528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR11516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L11516-L11528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L11516-L11528) · [Before (L4477-L4609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L4477-L4609)

```diff
-               reopen: () => {
-                 (0, Je.s)() || (kU ? FU.m.Au("EditLobbyCode", {
-                   pos: jU
-                 }) : FU.m.Au("EditCodeBlock", {
-                   pos: jU,
-                   canChangePos: eU
-                 }))
-               }
-             }) : oF()
-           }), [rn, kU, bU, oF]),
-           BF = (0, nU.useCallback)((() => {
-             Ij(!1)
-           }), [Ij]),
-           ZF = (0, nU.useRef)(Xn);
-         ZF.current = Xn;
-         const rF = (0, nU.useCallback)((function(UU) {
- ... (117 more removed lines; see GitHub link above)
+               onAct: VP,
+               onNeedRecipient: Oe,
+               dailyDropTile: QP && xP.tile,
+               rankWearer: HP,
+               portrait: LP,
+               memberCoresShown: "self" === PP && Se,
+               dealBanner: "self" === PP && null !== ce && (0, tN.jsx)(aR, {
+                 view: ce,
+                 highlight: Ae,
+                 scrollSignal: we,
+                 onScrolledIntoView: () => {
+                   Ee(0)
+                 }
```

#### 182. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L4611-L4647` → after: `L11530-L11575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR11530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L11530-L11575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L11530-L11575) · [Before (L4611-L4647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L4611-L4647)

```diff
-             }
-           }), [Tn, lF]),
-           xF = (0, nU.useCallback)((async () => {
-             qn.current && await qn.current.unlinkFolder()
-           }), []),
-           vF = (0, nU.useCallback)((() => {
-             Tn ? On ? xF() : MF() : rU.NotificationProvider.showAlertPopup({
-               title: "codeEditor:directorySyncUnsupported",
-               subtitle: "codeEditor:directorySyncUnsupportedBody",
-               confirmText: "general:ok",
-               middleScreenPopupContainerClassName: CU.b
-             })
-           }), [Tn, On, MF, xF]),
-           PF = {
-             chat: Hj && Sj,
-             console: HF.shown,
- ... (21 more removed lines; see GitHub link above)
+             }), xP.reveal]
+           })
+         })]
+       })
+     }));
+     var YL = Ne(12636),
+       tL = Ne(5706),
+       lL = (Ne(38408), Ne(3129)),
+       sL = Ne(1847),
+       QL = Ne(38416),
+       xL = Ne(5519),
+       RL = Ne(5388),
+       LL = Ne(5547),
+       mL = Ne(5531),
+       hL = Ne(5634),
+       uL = Ne(5567),
+ ... (30 more added lines; see GitHub link above)
```

#### 183. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L4649-L4657` → after: `L11577-L11590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR11577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L11577-L11590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L11577-L11590) · [Before (L4649-L4657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L4649-L4657)

```diff
-           pO = (0, IU.jsx)(nU.Suspense, {
-             fallback: (0, IU.jsx)("div", {
-               className: "DocsPanel",
-               children: (0, IU.jsx)(tU.e, {})
-             }),
-             children: (0, IU.jsx)(UF, {
-               popOutDocs: qF,
-               hideDocs: uF,
-               tutorialEnabled: !!Pj
+           meta: (0, tN.jsxs)(tN.Fragment, {
+             children: [(0, tN.jsx)(mL.b, {
+               count: Pe.length
+             }), Pe.length >= (0, KN.d)(te.getPlayerRanks()) && (0, tN.jsx)("span", {
+               className: "SocialSectionTitleLimit",
+               children: Ye("socialBar:limitReached")
+             })]
+           })
+         }), qe && (0, tN.jsxs)("div", {
+           className: "SocialMenuHiddenLocationWarning",
+           children: [(0, tN.jsx)("div", {
+             className: "SocialMenuHiddenLocationWarningIcon",
+             children: (0, tN.jsx)(PN.b, {
+               name: "info-circle"
```

#### 184. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L4659-L4716` → after: `L11592-L11618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR11592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L11592-L11618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L11592-L11618) · [Before (L4659-L4716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L4659-L4716)

```diff
-           }),
-           KO = CF && (0, IU.jsx)(nU.Suspense, {
-             fallback: (0, IU.jsx)("div", {
-               className: "CodeEditorPanelLoading",
-               children: (0, IU.jsx)(tU.e, {})
-             }),
-             children: (0, IU.jsx)(jF, {
-               target: Mj,
-               chatKey: `${fe.gameNameWithVariation}/${fe.lobbyName}/aiHelper`,
-               historyKey: `${fe.gameNameWithVariation}/${fe.lobbyName}/${Mj.key}`,
-               schematicId: Ne,
-               files: Mj.codeBlock ? NF : Se,
-               activePath: Mj.codeBlock ? Rn.e : ie,
-               canEdit: !!Pj && (Mj.codeBlock ? !!xU.current : !Qe),
-               isLoaded: null !== He,
-               errors: Vj,
- ... (42 more removed lines; see GitHub link above)
+           }), (0, tN.jsx)("div", {
+             className: "SocialMenuHiddenLocationWarningText",
+             children: Ye("socialBar:locationIsHidden")
+           })]
+         }), Ne && (0, tN.jsx)("div", {
+           className: "SocialMenuLoading",
+           children: (0, tN.jsx)(NN.b, {})
+         }), !Ne && 0 === Pe.length && (0, tN.jsx)(hL.d, {
+           icon: "user-plus",
+           children: Ye("socialBar:noFriends")
+         }), !Ne && Pe.length > 0 && (0, tN.jsx)("div", {
+           className: "PlayerRows",
+           children: (0, tN.jsx)(ft.d, {
+             lazyLoadedClassName: "SocialMenuFriendsLazy",
+             observerUpdateDeps: [Pe],
+             children: Pe.map(((ee, Ne) => (0, tN.jsx)(RL.i, {
+ ... (11 more added lines; see GitHub link above)
```

#### 185. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L4718-L4753` → after: `L11620-L11669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR11620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L11620-L11669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L11620-L11669) · [Before (L4718-L4753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L4718-L4753)

```diff
-             }), dj && Date.now() < Date.UTC(2027, 0, 1) && (0, IU.jsx)(Ve, {
-               onExport: kn
-             }), (0, IU.jsx)(Bn, {
-               Cu: VF,
-               setWorld: yF,
-               toggleWorld: iF,
-               aiShown: CF,
-               closeAi: BF
-             })]
-           }),
-           uO = Pj && (0, IU.jsx)(Ee.f, {
-             tooltipInner: lF("codeEditor:helpTooltip"),
-             hideTooltip: "helpButton" === Ue,
-             children: (0, IU.jsx)(Be.j, {
-               tutorial: "welcome",
-               step: "helpButton",
- ... (20 more removed lines; see GitHub link above)
+             }, `${ee.name}_${ee.isError}`)))
+           })
+         })]
+       })
+     }
+     var kL = Ne(5490);
+ 
+     function DL(ee) {
+       let {
+         show: Pe
+       } = ee;
+       return Pe ? (0, tN.jsx)(JL, {}) : null
+     }
+ 
+     function JL() {
+       const {
+ ... (34 more added lines; see GitHub link above)
```

#### 186. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L4755-L4918` → after: `L11671-L11677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR11671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L11671-L11677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L11671-L11677) · [Before (L4755-L4918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L4755-L4918)

```diff
-             })
-           }),
-           AO = (0, IU.jsxs)(IU.Fragment, {
-             children: [(0, IU.jsx)(Be.d, {
-               tutorial: "welcome",
-               step: "codeBlockIntro",
-               text: lF("codeEditor:tutorialCodeBlockIntro"),
-               enabled: !!Pj && !kU
-             }), (0, IU.jsx)(Be.d, {
-               tutorial: "welcome",
-               step: "worldCodeIntro",
-               text: (0, IU.jsxs)(IU.Fragment, {
-                 children: [(0, IU.jsx)("p", {
-                   children: lF("codeEditor:tutorialWorldCodeWelcome")
-                 }), (0, IU.jsxs)("ul", {
-                   className: "TutorialStepList",
- ... (148 more removed lines; see GitHub link above)
+             }), (0, tN.jsxs)(zL.b, {
+               className: "SocialMenuBox SocialMenuAddFriend",
+               children: [(0, tN.jsx)(mL.f, {
+                 label: (0, tN.jsxs)(tN.Fragment, {
+                   children: [(0, tN.jsx)(PN.b, {
+                     name: "user-plus"
+                   }), " ", ee("socialBar:addFriend")]
```

#### 187. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L4921-L4931` → after: `L11685-L11686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR11685) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L11685-L11686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L11685-L11686) · [Before (L4921-L4931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L4921-L4931)

```diff
-             }), !kU && Pj && xU.current && (0, IU.jsx)(zj, {
-               length: mj.length
-             }), kU && Pj && !Qe && (0, IU.jsx)(zj, {
-               length: null !== (HU = null === (YU = Se[ie]) || void 0 === YU ? void 0 : YU.length) && void 0 !== HU ? HU : 0,
-               worldCodeOtherFilesLength: (0, NU.q)(Se, ie)
-             }), (null === de || void 0 === de ? void 0 : de.fallback) && (0, IU.jsx)(fj, {
-               fallback: de.fallback,
-               onGoToLine: aF
-             }), (0, IU.jsxs)("div", {
-               className: "CodeEditorButtons",
-               "data-pad-hint-bar-avoid": !0,
+             }), te.length > 0 && (0, tN.jsxs)(zL.b, {
+               className: "SocialMenuBox SocialMenuInvites",
```

#### 188. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L4933-L4940` → after: `L11688-L11704`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR11688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L11688-L11704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L11688-L11704) · [Before (L4933-L4940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L4933-L4940)

```diff
-                 tooltipInner: lF(qj ? "codeEditor:switchToDarkMode" : "codeEditor:switchToLightMode"),
-                 placement: "top",
-                 children: (0, IU.jsx)(aU.f, {
-                   className: "CodeEditorButton CodeEditorThemeButton",
-                   ariaLabel: lF(qj ? "codeEditor:switchToDarkMode" : "codeEditor:switchToLightMode"),
-                   onClick: () => {
-                     uj(!qj)
-                   },
+                 label: (0, tN.jsxs)(tN.Fragment, {
+                   children: [(0, tN.jsx)(PN.b, {
+                     name: "bell"
+                   }), " ", ee("socialBar:invites")]
+                 }),
+                 meta: (0, tN.jsx)(mL.b, {
+                   count: te.length
+                 })
+               }), te.map((Pe => (0, tN.jsxs)("div", {
+                 className: "SocialMenuInvite",
+                 children: [(0, tN.jsx)("div", {
+                   className: "SocialMenuInviteIcon",
+                   children: (0, tN.jsx)(XL.b, {
+                     invite: Pe
+                   })
+                 }), (0, tN.jsx)("div", {
+ ... (1 more added lines; see GitHub link above)
```

#### 189. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L4942` → after: `L11706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR11706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L11706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L11706) · [Before (L4942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L4942)

```diff
-                     name: qj ? "moon" : "sun-bright"
+                     invite: Pe
```

#### 190. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L4944-L4949` → after: `L11708-L11709`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR11708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L11708-L11709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L11708-L11709) · [Before (L4944-L4949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L4944-L4949)

```diff
-                 })
-               }), (0, IU.jsx)(Ee.f, {
-                 tooltipInner: lF(TO ? "codeEditorWorld:submitCodeTooltip" : "codeEditor:submitCodeTooltip"),
-                 placement: "top",
-                 children: (0, IU.jsx)(aU.o, {
-                   className: "CodeEditorButton",
+                 }), (0, tN.jsx)(eN.m, {
+                   className: "SocialMenuInviteJoin SmallTextLight",
```

#### 191. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L4951` → after: `L11711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR11711) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L11711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L11711) · [Before (L4951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L4951)

```diff
-                     rn(TO), TO && bj("worldView")
+                     (0, dL.g)(Pe)
```

#### 192. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L4953-L4971` → after: `L11713-L11729`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR11713) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L11713-L11729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L11713-L11729) · [Before (L4953-L4971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L4953-L4971)

```diff
-                   padDefaultFocus: !0,
-                   children: lF("codeEditor:submitCode")
-                 })
-               }), (0, IU.jsxs)(Yn, {
-                 forceOpen: Fe,
-                 children: [(0, IU.jsx)(Be.j, {
-                   tutorial: ee,
-                   step: Jj ? "hideDocsButton" : "docsButton",
-                   text: lF(Jj ? "codeEditor:tutorialHideDocs" : "codeEditor:tutorialDocs"),
-                   enabled: !!Pj,
-                   placement: "top",
-                   waitForClick: !0,
-                   onPrevious: Jj && "welcome" === ee ? uF : void 0,
-                   children: (0, IU.jsx)(In, {
-                     id: "docs",
-                     shown: UO("docs"),
- ... (3 more removed lines; see GitHub link above)
+                   analyticsClick: (0, dL.j)(Pe, !0, "social_menu"),
+                   children: "playRequest" === Pe.destination.kind ? ee("general:accept") : ee("general:join")
+                 }), (0, tN.jsx)(sL.i, {
+                   tooltipInner: (0, tN.jsx)(tN.Fragment, {
+                     children: ee("general:decline")
+                   }),
+                   delayShow: 0,
+                   children: (0, tN.jsx)(eN.i, {
+                     className: "SocialMenuInviteDecline",
+                     padDefaultFocus: "invite" === (null === Re || void 0 === Re ? void 0 : Re.kind) && Re.inviteId === Pe.id,
+                     onClick: () => {
+                       iN.d.declineInvite(Pe.id)
+                     },
+                     analyticsClick: (0, dL.j)(Pe, !1, "social_menu"),
+                     children: (0, tN.jsx)(PN.b, {
+                       name: "xmark"
+ ... (1 more added lines; see GitHub link above)
```

#### 193. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L4989-L5012` → after: `L11732-L11747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR11732) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L11732-L11747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L11732-L11747) · [Before (L4989-L5012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L4989-L5012)

```diff
-               }), vj && (0, IU.jsx)(Be.j, {
-                 tutorial: pe,
-                 step: Yj ? "hideAiHelperButton" : "aiHelperButton",
-                 text: lF(Yj ? "codeEditorAiTutorial:hideAiHelperButton" : "welcome" === pe ? "codeEditorAiTutorial:welcomeAiHelperButton" : "codeEditorAiTutorial:aiHelperButton"),
-                 enabled: !!Pj,
-                 placement: "top",
-                 waitForClick: !0,
-                 onPrevious: Yj && "welcome" === pe ? AF : void 0,
-                 children: (0, IU.jsx)(WF, {
-                   className: "CodeEditorButton",
-                   onClick: nO("ai", (() => {
-                     (0, Ze.c)(Yj ? "hideAiHelperButton" : "aiHelperButton"), Ij(!Yj), tj(!1)
-                   })),
-                   children: Yj && !eO("ai") ? "Hide AI Helper" : JF ? "Fix error with AI" : "AI Helper"
-                 })
-               }), (0, IU.jsx)(Ee.f, {
- ... (8 more removed lines; see GitHub link above)
+               }, Pe.id)))]
+             }), (0, tN.jsxs)(zL.b, {
+               className: "SocialMenuBox SocialMenuRequests",
+               children: [(0, tN.jsx)(mL.f, {
+                 label: (0, tN.jsxs)(tN.Fragment, {
+                   children: [(0, tN.jsx)(PN.b, {
+                     name: FL.f
+                   }), " ", ee("socialBar:requests")]
+                 }),
+                 meta: (0, tN.jsxs)(tN.Fragment, {
+                   children: [(0, tN.jsx)(mL.b, {
+                     count: Ye.length
+                   }), Ye.length === KN.s && (0, tN.jsx)("span", {
+                     className: "SocialSectionTitleLimit",
+                     children: ee("socialBar:limitReached")
+                   })]
```

#### 194. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L5014-L5032` → after: `L11749-L11813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR11749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L11749-L11813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L11749-L11813) · [Before (L5014-L5032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L5014-L5032)

```diff
-               }), (0, IU.jsx)(Ee.f, {
-                 tooltipInner: lF("codeEditor:copyCodeTooltip"),
-                 placement: "top",
-                 children: (0, IU.jsx)(aU.f, {
-                   className: "CodeEditorButton",
-                   onClick: () => {
-                     navigator.clipboard.writeText(sU.current).then((() => {
-                       Jn({
-                         message: "Successfully copied code to clipboard",
-                         type: "success"
-                       })
-                     })).catch((() => {
-                       Jn({
-                         message: "Failed to copy code to clipboard",
-                         type: "warning"
-                       })
- ... (3 more removed lines; see GitHub link above)
+               }), qe && (0, tN.jsx)("div", {
+                 className: "SocialMenuLoading",
+                 children: (0, tN.jsx)(NN.b, {})
+               }), !qe && 0 === Ye.length && (0, tN.jsx)(hL.d, {
+                 icon: "user-check",
+                 children: ee("socialBar:noFriendRequests")
+               }), !qe && Ye.length > 0 && (0, tN.jsx)("div", {
+                 className: "PlayerRows",
+                 children: (0, tN.jsx)(ft.d, {
+                   lazyLoadedClassName: "SocialMenuRequestsLazy",
+                   observerUpdateDeps: [Ye],
+                   children: Ye.map(((Pe, Ne) => {
+                     const Me = Xe.get(Pe.name);
+                     return (0, tN.jsxs)(RL.i, {
+                       playerSocialPreview: Pe,
+                       zIndex: Ye.length - Ne,
+ ... (49 more added lines; see GitHub link above)
```

#### 195. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L5034-L5042` → after: `L11815-L11825`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR11815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L11815-L11825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L11815-L11825) · [Before (L5034-L5042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L5034-L5042)

```diff
-               }), (0, IU.jsx)(Ee.f, {
-                 tooltipInner: lF(Oj ? "codeEditor:hideTooltipsTooltip" : "codeEditor:showTooltipsTooltip"),
-                 placement: "top",
-                 children: (0, IU.jsx)(aU.f, {
-                   className: "CodeEditorButton",
-                   onClick: () => {
-                     Kj(!Oj)
-                   },
-                   children: lF(Oj ? "codeEditor:hideTooltips" : "codeEditor:showTooltips")
+               })]
+             }), (0, tN.jsx)(uL.i, {}), (KL.l || (0, Mq.i)()) && !qe && le.length > 0 && (0, tN.jsxs)(zL.b, {
+               className: "SocialMenuBox SocialMenuSameNetwork",
+               children: [(0, tN.jsx)(mL.f, {
+                 label: (0, tN.jsxs)(tN.Fragment, {
+                   children: [(0, tN.jsx)(PN.b, {
+                     name: "wifi"
+                   }), " ", ee("socialBar:sameNetwork")]
+                 }),
+                 meta: (0, tN.jsx)(mL.b, {
+                   count: le.length
```

#### 196. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L5044-L5062` → after: `L11827-L11912`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR11827) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L11827-L11912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L11827-L11912) · [Before (L5044-L5062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L5044-L5062)

```diff
-               }), !kU && (0, IU.jsx)(Ee.f, {
-                 tooltipInner: lF("codeEditor:worldCodeTooltip"),
-                 placement: "top",
-                 hideTooltip: "worldCodeButton" === Ue,
-                 children: (0, IU.jsx)(Be.j, {
-                   tutorial: "welcome",
-                   step: "worldCodeButton",
-                   text: lF("codeEditor:tutorialWorldCodeButton"),
-                   enabled: !!Pj,
-                   placement: "top",
-                   waitForClick: !0,
-                   children: (0, IU.jsx)(aU.I, {
-                     className: "CodeEditorButton",
-                     onClick: () => {
-                       "worldCodeButton" === Ue && ((0, Ze.c)("worldCodeButton"), Te.current = !0), FU.m.Au("EditLobbyCode", {
-                         pos: bU
- ... (3 more removed lines; see GitHub link above)
+               }), (0, tN.jsx)(LL.c, {
+                 players: le,
+                 friends: ye,
+                 followsLeader: Pe
+               })]
+             })]
+           }), (0, tN.jsx)("div", {
+             className: "SocialMenuSide",
+             children: (0, tN.jsx)(WL, {
+               friends: ye,
+               loading: qe,
+               followsLeader: Pe,
+               showHiddenLocationWarning: xe
+             })
+           })]
+         })
+ ... (70 more added lines; see GitHub link above)
```

#### 197. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L5064-L5074` → after: `L11914-L11917`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR11914) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L11914-L11917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L11914-L11917) · [Before (L5064-L5074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L5064-L5074)

```diff
-                 })
-               }), (kU || Un || vj) && (0, IU.jsx)(Ee.f, {
-                 tooltipInner: lF("codeEditor:moreOptionsTooltip"),
-                 placement: "top",
-                 children: (0, IU.jsx)(aU.f, {
-                   className: "CodeEditorButton CodeEditorMoreButton",
-                   onClick: () => {
-                     We(!0)
-                   },
-                   children: (0, IU.jsx)(BU.c, {
-                     name: "ellipsis"
+                 }), (0, tN.jsx)("li", {
+                   children: Me("seasonPass:infoTiers", {
+                     xp: Ye.xpPerTier,
+                     tiers: Ye.tierCount
```

#### 198. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L5076-L5095` → after: `L11919-L11923`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR11919) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L11919-L11923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L11919-L11923) · [Before (L5076-L5095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L5076-L5095)

```diff
-                 })
-               })]
-             }), le && (0, IU.jsx)(ZU.d, {
-               middleScreenPopupContainerClassName: "CodeEditorMoreOptionsPopup",
-               close: () => {
-                 We(!1)
-               },
-               body: (0, IU.jsx)(oe, {
-                 engine: Un,
-                 onSetEngine: vn,
-                 aiHints: vj ? {
-                   shown: Aj,
-                   setShown: lj
-                 } : null,
-                 isWorldCode: kU,
-                 variation: te ? {
- ... (4 more removed lines; see GitHub link above)
+                 }), (0, tN.jsx)("li", {
+                   children: Me("seasonPass:infoTracks")
+                 }), (0, tN.jsx)("li", {
+                   children: Me("seasonPass:infoHyperLater")
+                 })]
```

#### 199. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L5098-L5124` → after: `L11926-L11942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR11926) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L11926-L11942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L11926-L11942) · [Before (L5098-L5124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L5098-L5124)

```diff
-           });
-         return kU ? yU && (0, IU.jsxs)(gn.c, {
-           className: DU()("CodeEditorBg", wO),
-           bleed: !0,
-           "data-taps-while-playing": "",
-           children: [(0, IU.jsx)(Qn.e, {
-             children: (0, IU.jsxs)("div", {
-               className: "CodeEditorBarControls",
-               children: [qO, uO]
-             })
-           }), AO]
-         }) : (0, IU.jsxs)(JU.d, {
-           className: DU()("CodeEditorBg", wO),
-           close: Xn,
-           escDoesExit: !1,
-           show: yU,
- ... (11 more removed lines; see GitHub link above)
+           }), (0, tN.jsxs)("span", {
+             className: "SeasonPassHeaderTimeLeft",
+             children: [(0, tN.jsx)(PN.b, {
+               name: "hourglass"
+             }), " ", me ? Me("seasonPass:endsIn", {
+               time: (0, oL.d)((Pe.endsAtMs - Le) / 6e4)
+             }) : (0, sQ.b)(Pe.claimEndsAtMs, Me, Le)]
+           })]
+         }), (0, tN.jsxs)("div", {
+           className: "SeasonPassHeaderProgress",
+           children: [(0, tN.jsxs)("div", {
+             className: "SeasonPassHeaderProgressRow",
+             children: [(0, tN.jsx)("span", {
+               className: "SeasonPassHeaderTierBadge",
+               title: Me("seasonPass:tier"),
+               "aria-label": Re ? void 0 : `${Me("seasonPass:tier")} ${le}`,
+ ... (1 more added lines; see GitHub link above)
```

#### 200. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L5126-L5137` → after: `L11944-L11968`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR11944) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L11944-L11968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L11944-L11968) · [Before (L5126-L5137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L5126-L5137)

```diff
-               className: "CodeEditorTopRight",
-               children: [uO, (0, IU.jsx)(Ee.f, {
-                 tooltipInner: lF("codeEditor:closeTooltip"),
-                 children: (0, IU.jsx)("div", {
-                   className: "CodeEditorCloseButtonClickZone",
-                   onClick: () => {
-                     Xn()
-                   },
-                   children: (0, IU.jsx)(aU.l, {
-                     className: "CodeEditorCloseButton"
-                   })
-                 })
+               className: "SeasonPassHeaderBar",
+               role: "progressbar",
+               "aria-valuemin": 0,
+               "aria-valuemax": 100,
+               "aria-valuenow": Re ? void 0 : Math.round(He),
+               "aria-busy": Re,
+               children: [(0, tN.jsx)("div", {
+                 className: "SeasonPassHeaderBarFill",
+                 style: {
+                   width: `${He}%`
+                 }
+               }), (0, tN.jsxs)("span", {
+                 className: "SeasonPassHeaderBarText SmallTextBold",
+                 children: [!Re && he && Me("seasonPass:passComplete"), ue && Me("seasonPass:xpProgress", {
+                   xp: Qe,
+                   xpForNextTier: xe
+ ... (9 more added lines; see GitHub link above)
```

#### 201. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L5140` → after: `L11971-L12051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR11971) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L11971-L12051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L11971-L12051) · [Before (L5140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L5140)

```diff
-           }), AO]
+           }), (0, tN.jsxs)("div", {
+             className: "SeasonPassHeaderFootnotes",
+             children: [me && !he && Xe && (0, tN.jsxs)("span", {
+               className: "SeasonPassHeaderBoost",
+               children: [(0, tN.jsx)(PN.b, {
+                 name: "angles-up"
+               }), " ", Me("seasonPass:xpBoostActive", {
+                 multiplier: Xe.multiplier,
+                 time: (0, oL.d)(Math.ceil((Xe.endsAtMs - Le) / 6e4))
+               })]
+             }), me && !he && !Xe && (0, tN.jsx)("span", {
+               className: "SeasonPassHeaderHint",
+               children: Me("seasonPass:playToEarn")
+             }), qe.type === TL.d.ANONYMOUS && (0, tN.jsx)("span", {
+               className: "SeasonPassHeaderGuest",
+               children: Me("seasonPass:logInToKeep")
+ ... (65 more added lines; see GitHub link above)
```

#### 202. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L5142-L5155` → after: `L12053-L12061`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR12053) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L12053-L12061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L12053-L12061) · [Before (L5142-L5155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L5142-L5155)

```diff
-       }))
-   },
-   42667: (UU, jU, eU) => {
-     eU.d(jU, {
-       d: () => uU,
-       f: () => qU
-     });
-     var nU = eU(70),
-       FU = eU(1406),
-       OU = eU.n(FU),
-       pU = eU(1979),
-       KU = eU(1435);
-     const TU = 200,
-       wU = 160;
+       })
+     }
+     var OL = Ne(39076),
+       cL = Ne(38695),
+       aL = Ne(7206),
+       bL = Ne(948);
+     const em = {
+       display: "none"
+     };
```

#### 203. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L5157-L5158` → after: `L12063-L12093`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR12063) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L12063-L12093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L12063-L12093) · [Before (L5157-L5158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L5157-L5158)

```diff
-     function qU() {
-       return window.matchMedia("(max-width: 900px)").matches
+     function Pm(ee) {
+       const [Pe, Ne] = (0, Me.useState)({
+         show: ee,
+         key: 0,
+         hiddenKeys: []
+       });
+       Pe.show !== ee && Ne(ee ? {
+         ...Pe,
+         show: ee
+       } : {
+         show: ee,
+         key: Pe.key + 1,
+         hiddenKeys: [...Pe.hiddenKeys, Pe.key]
+       });
+       const qe = Pe.hiddenKeys.length > 0;
+       return (0, Me.useEffect)((() => {
+ ... (15 more added lines; see GitHub link above)
```

#### 204. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L5163-L5168` → after: `L12107-L12111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR12107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L12107-L12111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L12107-L12111) · [Before (L5163-L5168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L5163-L5168)

```diff
-         side: jU,
-         defaultSize: eU,
-         covers: FU,
-         onClose: qU,
-         className: uU,
-         children: AU
+         view: qe,
+         claimingKeys: Ye,
+         hyperWaitingCount: te,
+         onClaim: le,
+         hidden: Qe = !1
```

#### 205. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L5170-L5179` → after: `L12113-L12161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR12113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L12113-L12161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L12113-L12161) · [Before (L5170-L5179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L5170-L5179)

```diff
-       const lU = (0, nU.useRef)(null),
-         [JU, WU] = (0, nU.useState)(null),
-         [aU, zU] = (0, nU.useState)(eU);
-       aU !== eU && (zU(eU), WU(null));
-       const fU = (0, nU.useRef)(null),
-         tU = "top" === jU || "bottom" === jU,
-         HU = UU => tU ? UU.clientY : UU.clientX,
-         DU = () => {
-           fU.current = null
-         };
+       const {
+         t: xe
+       } = (0, se.D)(), Re = (0, Me.useRef)(null), Le = (0, Me.useRef)(null);
+       (0, Jx.e)(Le);
+       const {
+         config: me,
+         tier: he,
+         xpIntoTier: ue,
+         xpForNextTier: He,
+         state: Xe
+       } = qe, de = (0, ye.d)().userContext.getOwnedCosmeticPacks(), Ve = (0, AL.k)(qe), Fe = (0, fL.l)(Xe.hasHyperRank, Ve), Se = (0, Me.useRef)(!1);
+       (0, Me.useLayoutEffect)((() => {
+         qe.placeholder || (Se.current = !1)
+       }), [qe.placeholder]);
+       const Ze = null !== (Pe = null === (Ne = qe.claimable[0]) || void 0 === Ne ? void 0 : Ne.tier) && void 0 !== Pe ? Pe : Math.min(he + 1, me.tierCount),
+         {
+ ... (33 more added lines; see GitHub link above)
```

#### 206. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L5181-L5185` → after: `L12163-L12164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR12163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L12163-L12164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L12163-L12164) · [Before (L5181-L5185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L5181-L5185)

```diff
-         ref: lU,
-         className: OU()("ResizableSidePanel", jU && `ResizableSidePanel-${jU}`, uU, {
-           Covers: "always" === FU,
-           CoversWhenNarrow: "narrow" === FU,
-           Dragged: null !== JU
+         className: MM()("SeasonPassTrack", {
+           SeasonPassTrackHyperLocked: !Xe.hasHyperRank
```

#### 207. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L5187-L5215` → after: `L12166-L12194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR12166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L12166-L12194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L12166-L12194) · [Before (L5187-L5215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L5187-L5215)

```diff
-         style: {
-           [tU ? "height" : "width"]: null !== JU && void 0 !== JU ? JU : eU
-         },
-         children: [AU, jU && (0, KU.jsx)("div", {
-           className: "ResizableSidePanelHandle",
-           role: "separator",
-           "aria-orientation": tU ? "horizontal" : "vertical",
-           onPointerDown: UU => {
-             if (0 !== UU.button) return;
-             UU.preventDefault();
-             const jU = lU.current,
-               eU = Array.from(jU.parentElement.children).reduce(((UU, eU) => {
-                 const nU = getComputedStyle(eU);
-                 if (eU === jU || "0" === nU.flexGrow) return UU;
-                 const FU = tU ? nU.minHeight : nU.minWidth,
-                   OU = parseFloat(FU);
- ... (13 more removed lines; see GitHub link above)
+         style: Qe ? em : void 0,
+         children: [(0, tN.jsxs)("div", {
+           className: "SeasonPassTrackLabels",
+           children: [(0, tN.jsxs)("div", {
+             className: MM()("SeasonPassTrackLabel SeasonPassTrackLabelHyper", {
+               SeasonPassTrackLabelWithUpsell: !Xe.hasHyperRank || Fe
+             }),
+             ref: Le,
+             children: [(0, tN.jsx)(BL.d, {
+               track: "hyper",
+               name: xe("seasonPass:hyperTrack"),
+               locked: !Xe.hasHyperRank
+             }), (0, tN.jsx)(fL.e, {
+               waitingCount: te,
+               hasHyperRank: Xe.hasHyperRank,
+               accruing: Ve
+ ... (13 more added lines; see GitHub link above)
```

#### 208. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L5217-L5221` → after: `L12196-L12202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR12196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L12196-L12202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L12196-L12202) · [Before (L5217-L5221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L5217-L5221)

```diff
-           onPointerMove: UU => {
-             const eU = fU.current;
-             if (!eU) return;
-             const nU = "right" === jU || "bottom" === jU ? eU.start - HU(UU) : HU(UU) - eU.start;
-             WU(Math.min(eU.maxSize, Math.max(eU.minSize, eU.startSize + nU)))
+           onScroll: ee => {
+             const Pe = ke.current,
+               {
+                 scrollLeft: Ne,
+                 scrollTop: Me
+               } = ee.currentTarget;
+             Ke || (null === Pe || void 0 === Pe ? void 0 : Pe.left) === Ne && Pe.top === Me || We()
```

#### 209. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L5223-L5228` → after: `L12204-L12264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR12204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L12204-L12264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L12204-L12264) · [Before (L5223-L5228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L5223-L5228)

```diff
-           onPointerUp: DU,
-           onPointerCancel: DU,
-           onLostPointerCapture: DU
-         }), qU && (0, KU.jsx)(pU.l, {
-           className: "ResizableSidePanelClose",
-           onClick: qU
+           children: (0, tN.jsxs)("div", {
+             className: "SeasonPassTrackRow",
+             children: [me.tiers.map((ee => {
+               const Pe = ee.tier,
+                 Ne = function(ee, Pe, Ne) {
+                   if (ee <= Pe) return "reached";
+                   return Ne && ee === Pe + 1 ? "earning" : "locked"
+                 }(Pe, he, Ve),
+                 Me = "earning" === Ne,
+                 ye = Pe === me.tierCount,
+                 te = function(ee, Pe, Ne, Me, qe) {
+                   const ye = Math.max(0, Math.min(1, qe));
+                   if (ee < Pe) return Nm;
+                   const Ye = Me && Pe < Ne;
+                   return ee === Pe ? Ye ? {
+                     left: 1,
+ ... (45 more added lines; see GitHub link above)
```

#### 210. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L5232-L5237` → after: `L12268-L12330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR12268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L12268-L12330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L12268-L12330) · [Before (L5232-L5237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L5232-L5237)

```diff
-   },
-   42677: (UU, jU, eU) => {
-     eU.d(jU, {
-       b: () => FU
-     });
-     var nU = eU(42588);
+     const ym = 2;
+     const Ym = (0, Me.memo)((function(ee) {
+       let {
+         tierRewards: Pe,
+         final: Ne,
+         drawTiles: Me,
+         nodeState: qe,
+         roadFillLeft: ye,
+         roadFillRight: Ye,
+         progress: te,
+         freeState: le,
+         hyperState: se,
+         freeClaiming: Qe,
+         hyperClaiming: xe,
+         freeOwnedSuperGems: Re,
+         hyperOwnedSuperGems: Le,
+ ... (47 more added lines; see GitHub link above)
```

#### 211. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L5239-L5254` → after: `L12332-L12349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR12332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L12332-L12349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L12332-L12349) · [Before (L5239-L5254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L5239-L5254)

```diff
-     function FU(UU, jU) {
-       var eU;
-       const nU = OU(UU, !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2]),
-         FU = null === (eU = /^([\w$.]+) (?:needs|couldn't|didn't|isn't a function)/.exec(nU)) || void 0 === eU ? void 0 : eU[1],
-         pU = FU && void 0 !== jU ? function(UU, jU) {
-           const eU = jU.replace(/[$.]/g, "\\$&"),
-             nU = new RegExp(`(^|[^\\w$.])${eU}\\s*\\(`),
-             FU = UU.split("\n").flatMap(((UU, jU) => nU.test(UU) ? [jU + 1] : []));
-           return 1 === FU.length ? FU[0] : void 0
-         }(jU, FU) : void 0;
-       return pU ? {
-         text: OU(UU, !1),
-         line: pU
-       } : {
-         text: nU
-       }
+     function tm(ee) {
+       let {
+         side: Pe,
+         fill: Ne
+       } = ee;
+       return (0, tN.jsx)("span", {
+         className: MM()("SeasonPassTrackRoadHalf", {
+           SeasonPassTrackRoadLeft: "left" === Pe,
+           SeasonPassTrackRoadRight: "right" === Pe,
+           SeasonPassTrackRoadFilled: Ne >= 1
+         }),
+         children: Ne > 0 && Ne < 1 && (0, tN.jsx)("span", {
+           className: "SeasonPassTrackRoadProgress",
+           style: {
+             "--seasonPassRoadFill": Ne
+           }
+ ... (2 more added lines; see GitHub link above)
```

#### 212. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L5258-L5363` → after: `L12353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR12353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L12353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L12353) · [Before (L5258-L5363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L5258-L5363)

```diff
-       const eU = UU.replace(nU.m, ""),
-         [FU, ...OU] = eU.split("\n"),
-         {
-           when: pU,
-           rest: KU
-         } = function(UU) {
-           const jU = /^Error in world code init:\s*/.exec(UU);
-           if (jU) return {
-             when: "when your world started",
-             rest: UU.slice(jU[0].length)
-           };
-           const eU = /^World code (?:error|could not start):\s*/.exec(UU);
-           if (eU) return {
-             when: "",
-             rest: UU.slice(eU[0].length)
-           };
- ... (90 more removed lines; see GitHub link above)
+       return ee ? null : "claimed" === Pe ? "bolt" : "padlock"
```

#### 213. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L5365-L5405` → after: `L12355-L12410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR12355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L12355-L12410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L12355-L12410) · [Before (L5365-L5405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L5365-L5405)

```diff
-   },
-   42648: (UU, jU, eU) => {
-     eU.d(jU, {
-       b: () => FU
-     });
-     var nU = eU(42609);
-     class FU {
-       constructor(UU, jU) {
-         this.accept = UU, this.popup = jU, this.isAsking = !1, this.closePopup = null
-       }
-       async ask() {
-         if (this.isAsking) return !1;
-         this.isAsking = !0;
-         try {
-           var UU, jU;
-           const [{
- ... (25 more removed lines; see GitHub link above)
+ 
+     function sm(ee) {
+       let {
+         tier: Pe,
+         track: Ne,
+         reward: Me,
+         tileState: qe,
+         claiming: ye,
+         ownedSuperGems: Ye,
+         hyperMark: te,
+         final: le,
+         onClaim: Qe
+       } = ee;
+       const {
+         t: xe
+       } = (0, se.D)();
+ ... (40 more added lines; see GitHub link above)
```

#### 214. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L5419` → after: `L12413-L12414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR12413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L12413-L12414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L12413-L12414) · [Before (L5419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L5419)

```diff
-     function FU(UU, jU, eU) {
+     function mm(ee) {
+       var Pe;
```

#### 215. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L5421-L5425` → after: `L12416-L12417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR12416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L12416-L12417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L12416-L12417) · [Before (L5421-L5425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L5421-L5425)

```diff
-         key: UU,
-         label: `Code block at ${jU.join(", ")}`,
-         codeBlock: !0,
-         pos: jU,
-         canChangePos: eU
+         name: null !== (Pe = iQ.d[ee].displayName) && void 0 !== Pe ? Pe : ee,
+         previewUrl: (0, Rm.c)(ee)
```

#### 216. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L5440` → after: `L12422-L12440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR12422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L12422-L12440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L12422-L12440) · [Before (L5440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L5440)

```diff
-       return UU.trim().toLowerCase().startsWith(FU.toLowerCase())
+       let {
+         className: Pe,
+         onBeforeOpen: Ne
+       } = ee;
+       const {
+         t: Me
+       } = (0, se.D)();
+       return (0, CN.usePurchasesAllowed)() ? (0, tN.jsxs)(eN.m, {
+         className: Pe,
+         onClick: () => {
+           null === Ne || void 0 === Ne || Ne(), (0, rN.o)({
+             mode: "gift",
+             source: "seasonPass"
+           })
+         },
+         children: [(0, tN.jsx)(PN.b, {
+ ... (3 more added lines; see GitHub link above)
```

#### 217. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L5443-L5497` → after: `L12443-L12450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR12443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L12443-L12450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L12443-L12450) · [Before (L5443-L5497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L5443-L5497)

```diff
-     function pU(UU) {
-       return UU.trim().slice(FU.length).replace(/^\.?\//, "")
-     }
-   },
-   42643: (UU, jU, eU) => {
-     eU.d(jU, {
-       b: () => TU,
-       d: () => qU
-     });
-     var nU = eU(70),
-       FU = eU(22),
-       OU = eU(32);
-     let pU = null;
-     async function KU() {
-       var UU, jU;
-       return pU ??= Promise.resolve().then((() => eU(1475))).then((UU => UU.userContextManager)), null !== (UU = null === (jU = (await pU).peekCurrentUserContextOwner()) || void 0 === jU ? void 0 : jU.whamm) && void 0 !== UU ? UU : null
- ... (39 more removed lines; see GitHub link above)
+     function um(ee, Pe, Ne) {
+       let Me = null;
+       return null !== Ne && (Me = Ne.unlocked[Pe] ? 0 : ee.superGems - Ne.superGems), {
+         pack: ee.pack,
+         earnedBy: (0, tN.jsx)(HM.d, {
+           amount: ee.superGems
+         }),
+         toGo: Me
```

#### 218. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L5502-L5505` → after: `L12462-L12536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR12462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L12462-L12536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L12462-L12536) · [Before (L5502-L5505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L5502-L5505)

```diff
-       return {
-         answer: UU.get(),
-         hasPlayer: null !== UU.getPlayer()
-       }
+       let {
+         prize: {
+           pack: Pe,
+           earnedBy: Ne,
+           toGo: qe,
+           topPlaces: ye
+         },
+         accruing: Ye
+       } = ee;
+       const {
+         t: te
+       } = (0, se.D)(), le = Lm(Pe, te), Qe = (0, Me.useMemo)((() => null === Pe ? null : (0, sQ.l)(Pe)), [Pe]), xe = function(ee, Pe, Ne) {
+         if (null === Pe) return null;
+         if (0 === Pe) return ee("seasonPass:giftingUnlocked");
+         return Ne ? ee("seasonPass:giftingPreviewLocked", {
+           superGems: Pe.toLocaleString()
+ ... (59 more added lines; see GitHub link above)
```

#### 219. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L5509-L5515` → after: `L12541-L12614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR12541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L12541-L12614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L12541-L12614) · [Before (L5509-L5515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L5509-L5515)

```diff
-       const [jU, eU] = (0, nU.useState)((() => wU(UU)));
-       return (0, nU.useEffect)((() => {
-         const jU = UU.subscribe((() => {
-           eU(wU(UU))
-         }));
-         return UU.refresh(), jU
-       }), [UU]), jU
+       let {
+         config: Pe,
+         own: Ne,
+         accruing: Me
+       } = ee;
+       const {
+         t: qe
+       } = (0, se.D)(), ye = (0, CN.usePurchasesAllowed)(), Ye = (0, dm.f)(Me && ye);
+       return (0, tN.jsxs)(yM.e, {
+         level: 3,
+         size: "medium",
+         surface: "panel",
+         as: "aside",
+         className: "SeasonGiftingCard SeasonGiftingExplainer",
+         children: [(0, tN.jsxs)("div", {
+           children: [(0, tN.jsxs)("div", {
+ ... (58 more added lines; see GitHub link above)
```

#### 220. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L5517-L5550` → after: `L12616-L12649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR12616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L12616-L12649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L12616-L12649) · [Before (L5517-L5550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L5517-L5550)

```diff
-   },
-   42655: (UU, jU, eU) => {
-     eU.d(jU, {
-       c: () => pU,
-       f: () => wU,
-       h: () => qU,
-       l: () => JU,
-       m: () => uU,
-       n: () => TU,
-       r: () => AU,
-       s: () => lU,
-       u: () => WU
-     });
-     var nU = eU(70),
-       FU = eU(32),
-       OU = eU(113);
- ... (18 more removed lines; see GitHub link above)
+ 
+     function Fm(ee) {
+       let {
+         prize: Pe,
+         accruing: Ne
+       } = ee;
+       const {
+         t: Me
+       } = (0, se.D)(), qe = Lm(Pe.pack, Me);
+       return (0, tN.jsxs)("button", {
+         type: "button",
+         className: MM()("SeasonGiftingExplainerPrize", {
+           SeasonGiftingExplainerPrizeUltra: null === Pe.pack
+         }),
+         onClick: () => {
+           Hm(Pe, Ne)
+ ... (18 more added lines; see GitHub link above)
```

#### 221. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L5554` → after: `L12657-L12739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR12657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L12657-L12739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L12657-L12739) · [Before (L5554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L5554)

```diff
-       return "boolean" === typeof UU ? UU : null
+       var Pe, Ne;
+       let {
+         leaderboard: Me,
+         config: qe,
+         accruing: Ye
+       } = ee;
+       const {
+         t: te
+       } = (0, se.D)(), le = (0, xm.f)(Me), Qe = (0, Rm.c)((0, Sm.f)(qe).pack), {
+         userContext: xe
+       } = (0, ye.d)(), Re = (0, Sm.j)(qe.tiers, Me.own.superGems, xe.playerHasRank("developer"), !0 === Me.totalsForAll) ? Me.own.superGems : null, Le = qe.tiers.length, me = void 0 !== Me.around && Me.around.length > 0 ? Me.around : null, he = null !== me && me[0].rank > (null ! … [truncated]
+       return (0, tN.jsxs)(yM.e, {
+         level: 3,
+         size: "medium",
+         surface: "panel",
+         as: "section",
+ ... (67 more added lines; see GitHub link above)
```

#### 222. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L5565-L5569` → after: `L12743-L12797`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR12743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L12743-L12797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L12743-L12797) · [Before (L5565-L5569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L5565-L5569)

```diff
-       const [jU, eU] = (0, nU.useState)(UU.get);
-       return (0, nU.useEffect)((() => {
-         const jU = UU.subscribe(eU);
-         return eU(UU.get()), jU
-       }), [UU]), [jU, UU.set]
+       let {
+         entry: Pe,
+         totalsForAll: Ne,
+         config: Me,
+         accruing: qe,
+         topPackUrl: ye,
+         lastTier: Ye
+       } = ee;
+       const {
+         t: te
+       } = (0, se.D)();
+       return (0, tN.jsxs)("li", {
+         className: MM()("SeasonGiftingRow", {
+           SeasonGiftingRowOwn: Pe.isOwn,
+           SeasonGiftingRowTop: null !== Pe.topPlace
+         }),
+ ... (39 more added lines; see GitHub link above)
```

#### 223. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L5571-L5586` → after: `L12799-L12801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR12799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L12799-L12801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L12799-L12801) · [Before (L5571-L5586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L5571-L5586)

```diff
-   },
-   42609: (UU, jU, eU) => {
-     eU.d(jU, {
-       b: () => nU
-     });
-     const nU = "CodeEditorPopup"
-   },
-   42664: (UU, jU, eU) => {
-     eU.d(jU, {
-       c: () => wU,
-       e: () => TU
-     });
-     var nU = eU(1853),
-       FU = eU(42641),
-       OU = eU(42655),
-       pU = eU(42609);
+     const Wm = {
+       seasonGifting1GiftBot: "robot"
+     };
```

#### 224. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L5588-L5597` → after: `L12803-L12877`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR12803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L12803-L12877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L12803-L12877) · [Before (L5588-L5597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L5588-L5597)

```diff
-     function KU(UU, jU, eU) {
-       UU ? eU(!0) : nU.NotificationProvider.showPromptPopup({
-         title: jU,
-         confirmText: "general:yes",
-         tone: "destructive",
-         cancelText: "general:no",
-         middleScreenPopupContainerClassName: pU.b
-       }).getResult().then((UU => {
-         !0 === UU && eU(!1)
-       }))
+     function km(ee) {
+       let {
+         topPlace: Pe,
+         config: Ne,
+         accruing: Me
+       } = ee;
+       const {
+         t: qe
+       } = (0, se.D)(), Ye = (0, ye.d)().userContext.getOwnedCosmeticPacks();
+       if (null === Pe) return null;
+       const te = [];
+       1 === Pe && te.push({
+         key: "ultra",
+         name: qe("seasonPass:giftingUltraCharacter"),
+         previewUrl: null,
+         icon: "crown",
+ ... (59 more added lines; see GitHub link above)
```

#### 225. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L5601-L5603` → after: `L12881-L12897`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR12881) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L12881-L12897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L12881-L12897) · [Before (L5601-L5603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L5601-L5603)

```diff
-       KU(UU, "aiHelperSafetyCheck:offWarning", (UU => {
-         FU.j.set(UU)
-       }))
+       let {
+         superGems: Pe,
+         lastTier: Ne
+       } = ee;
+       const {
+         t: Me
+       } = (0, se.D)();
+       return null === Pe ? (0, tN.jsx)(sL.e, {
+         className: "SeasonGiftingRowGemsHidden",
+         icon: "circle-question",
+         hoverInfo: Me("seasonPass:giftingTotalsHidden", {
+           tier: Ne
+         })
+       }) : (0, tN.jsx)(HM.d, {
+         className: "SeasonGiftingRowGems SmallTextBold",
+         amount: Pe
+ ... (1 more added lines; see GitHub link above)
```

#### 226. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L5607` → after: `L12901-L13002`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR12901) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L12901-L13002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L12901-L13002) · [Before (L5607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L5607)

```diff
-       KU(UU, "codeEditorAiKeySafetyCheck:offWarning", OU.h.set)
+       var Pe, Ne;
+       let {
+         config: qe,
+         own: ye,
+         accruing: Ye
+       } = ee;
+       const {
+         t: te
+       } = (0, se.D)(), le = null !== (Pe = null === ye || void 0 === ye ? void 0 : ye.superGems) && void 0 !== Pe ? Pe : 0, Qe = null !== (Ne = null === ye || void 0 === ye ? void 0 : ye.unlocked) && void 0 !== Ne ? Ne : [], xe = qe.tiers[qe.tiers.length - 1], Re = null !== ye && … [truncated]
+       return (0, tN.jsxs)(yM.e, {
+         level: 3,
+         size: "medium",
+         surface: "panel",
+         as: "section",
+         className: "SeasonGiftingCard SeasonGiftingRoad",
+         children: [(0, tN.jsxs)("div", {
+ ... (86 more added lines; see GitHub link above)
```

#### 227. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L5618-L5619` → after: `L13005-L13023`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR13005) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L13005-L13023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L13005-L13023) · [Before (L5618-L5619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L5618-L5619)

```diff
-     function FU(UU, jU) {
-       return "errors" === jU ? (0, nU.n)(UU.kind) : "logs" !== jU || ("log" === UU.kind || "result" === UU.kind)
+     function pm(ee) {
+       let {
+         message: Pe,
+         onRetry: Ne
+       } = ee;
+       const {
+         t: Me
+       } = (0, se.D)();
+       return (0, tN.jsxs)("div", {
+         className: "SeasonPassScreenNotice",
+         children: [(0, tN.jsx)("p", {
+           className: "SeasonPassScreenMessage",
+           children: Pe
+         }), (0, tN.jsx)(eN.e, {
+           className: "SeasonPassScreenRetry",
+           onClick: Ne,
+ ... (3 more added lines; see GitHub link above)
```

#### 228. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L5623` → after: `L13028-L13083`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR13028) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L13028-L13083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L13028-L13083) · [Before (L5623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L5623)

```diff
-       return "pending" === UU.verdict
+       let {
+         seasonId: Pe,
+         config: Ne,
+         accruing: Me
+       } = ee;
+       const {
+         t: qe
+       } = (0, se.D)(), {
+         state: Ye,
+         retry: te
+       } = (0, Am.b)(Pe, !0), le = (0, ye.d)().userContext.getOwnedCosmeticPacks(), Qe = "loaded" === Ye.status ? {
+         superGems: Ye.leaderboard.own.superGems,
+         unlocked: (0, xm.i)(Ne.tiers, Ye.leaderboard.own.superGems, le),
+         topPacksOwned: Ne.topPacks.map((ee => {
+           let {
+             pack: Pe
+ ... (40 more added lines; see GitHub link above)
```

#### 229. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L5627` → after: `L13088-L13099`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR13088) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L13088-L13099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L13088-L13099) · [Before (L5627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L5627)

```diff
-       return UU.findLast((UU => !OU(UU)))
+       let {
+         show: Pe
+       } = ee;
+       const {
+         keys: Ne,
+         shownKey: Me
+       } = Pm(Pe);
+       return (0, tN.jsx)(tN.Fragment, {
+         children: Ne.map((ee => (0, tN.jsx)(Em, {
+           show: ee === Me
+         }, ee)))
+       })
```

#### 230. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L5639-L5643` → after: `L13104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR13104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L13104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L13104) · [Before (L5639-L5643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L5639-L5643)

```diff
-         kind: eU,
-         text: nU,
-         callback: FU,
-         codeBlock: OU,
-         location: pU
+         show: Pe
```

#### 231. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L5645-L5869` → after: `L13106-L13113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR13106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L13106-L13113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L13106-L13113) · [Before (L5645-L5869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L5645-L5869)

```diff
-       return JSON.stringify([eU, null !== FU && void 0 !== FU ? FU : null, null !== OU && void 0 !== OU ? OU : null, pU ? [pU.path, pU.line, null !== (jU = pU.column) && void 0 !== jU ? jU : null] : null, nU])
-     }
-     class OU {
-       constructor() {
-         this.nextEntryId = 1, this.outputRunEntryIds = new Map
-       }
-       forgetRepeats() {
-         this.outputRunEntryIds.clear()
-       }
-       add(UU, jU, eU, OU, pU, KU) {
-         var TU, wU;
-         const qU = function(UU, jU) {
-             return "log" === UU ? jU.replace(/^Log: /, "") : "error" === UU ? jU.replace(nU.m, "") : jU
-           }(eU.kind, OU),
-           uU = null !== (TU = eU.repeats) && void 0 !== TU ? TU : 1,
-           AU = null === (wU = eU.codeBlock) || void 0 === wU ? void 0 : wU.pos,
- ... (209 more removed lines; see GitHub link above)
+       const {
+         t: Ne
+       } = (0, se.D)(), qe = (0, TY.d)();
+       (0, Me.useEffect)((() => Pe ? CL.e : void 0), [Pe]);
+       const [Ye, te] = (0, pL.g)(Pe, (ee => {
+         (0, ne.reportAnalyticsClick)({
+           id: "season_pass.open",
+           value: ee
```

#### 232. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L5871-L5886` → after: `L13115-L13117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR13115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L13115-L13117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L13115-L13117) · [Before (L5871-L5886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L5871-L5886)

```diff
-       }
-       followLoad(UU, jU) {
-         var eU;
-         const nU = this.outputLoad;
-         if (null !== nU && UU <= nU.load && (null !== nU.runId || !jU)) return this.outputLoad = {
-           ...nU,
-           started: nU.started || jU
-         }, this.outputLoad;
-         const FU = null === nU && !jU && !this.state.runs.some(KU.g) ? null : null !== (eU = this.answerRun("running")) && void 0 !== eU ? eU : this.addRun("running", !1);
-         return this.outputLoad = {
-           load: UU,
-           runId: FU,
-           started: jU
-         }, this.outputLoad
-       }
-       addLine(UU) {
+       })), {
+         userContext: le
+       } = (0, ye.d)(), Qe = "loaded" === qe.status ? qe.view : "noSeason" === qe.status ? null : function(ee) {
```

#### 233. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L5888-L5922` → after: `L13119-L13124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR13119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L13119-L13124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L13119-L13124) · [Before (L5888-L5922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L5888-L5922)

```diff
-         let {
-           content: eU,
-           worldCodeOutput: OU
-         } = UU;
-         if (!OU) return;
-         this.armLeave();
-         const pU = void 0 === OU.load ? null : this.followLoad(OU.load, "started" === OU.kind);
-         if ("started" === OU.kind) {
-           var TU;
-           if (pU && null !== pU.runId) this.updateRun(pU.runId, {
-             verdict: "running",
-             callbacks: null !== (TU = OU.callbacks) && void 0 !== TU ? TU : [],
-             mine: !0 === OU.submittedByYou
-           });
-           return
-         }
- ... (19 more removed lines; see GitHub link above)
+         let Ne = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
+         const Me = (0, Ex.u)(Ne),
+           qe = (0, nL.g)(Me);
+         if (null === qe) return null;
+         if ((null === (Pe = UL) || void 0 === Pe ? void 0 : Pe.config) !== qe || UL.state.hasHyperRank !== ee || wL !== (0, Ex.g)()) {
+           wL = (0, Ex.g)();
```

#### 234. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L5924-L5926` → after: `L13126-L13134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR13126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L13126-L13134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L13126-L13134) · [Before (L5924-L5926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L5924-L5926)

```diff
-             text: qU,
-             runId: AU,
-             mine: null !== (aU = null === uU || void 0 === uU ? void 0 : uU.mine) && void 0 !== aU && aU
+             seasonId: qe.seasonId,
+             seasonNumber: qe.seasonNumber,
+             xp: 0,
+             endsInMs: qe.endsAtMs - Me,
+             claimEndsInMs: qe.endsAtMs + qe.claimGraceMs - Me,
+             hasHyperRank: ee,
+             claimedFree: [],
+             claimedHyper: [],
+             xpBoost: null
```

#### 235. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L5940-L5992` → after: `L13137-L13162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR13137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L13137-L13162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L13137-L13162) · [Before (L5940-L5992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L5940-L5992)

```diff
-             windowMs: eU,
-             callbacks: nU.map((UU => {
-               let {
-                 callback: jU,
-                 runs: eU,
-                 recentRuns: nU,
-                 errors: OU,
-                 ms: pU,
-                 lastRanMsAgo: KU
-               } = UU;
-               return {
-                 callback: jU,
-                 runs: eU,
-                 recentRuns: nU,
-                 errors: OU,
-                 ms: pU,
- ... (37 more removed lines; see GitHub link above)
+             ...(0, AL.e)(qe, Pe, Ne),
+             claimable: [],
+             placeholder: !0
+           }
+         }
+         return UL
+       }(le.getPlayerRanks().includes("hyper"));
+       return (0, tN.jsxs)(bP.b, {
+         className: "SeasonPassScreen",
+         style: Pe ? void 0 : em,
+         bleed: !0,
+         children: [null === Qe && "loading" === qe.status && (0, tN.jsx)(NN.b, {}), null === Qe && "error" === qe.status && (0, tN.jsx)(Tm, {}), "noSeason" === qe.status && (0, tN.jsx)("div", {
+           className: "SeasonPassScreenNotice",
+           children: (0, tN.jsx)("p", {
+             className: "SeasonPassScreenMessage",
+             children: (0, sQ.f)(Ne)
+ ... (10 more added lines; see GitHub link above)
```

#### 236. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L6020-L6021` → after: `L13165-L13174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR13165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L13165-L13174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L13165-L13174) · [Before (L6020-L6021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L6020-L6021)

```diff
-     function TU(UU, jU) {
-       return `${UU}::${jU}`
+     function Tm() {
+       const {
+         t: ee
+       } = (0, se.D)();
+       return (0, tN.jsx)(pm, {
+         message: ee("seasonPass:errorLoad"),
+         onRetry: () => {
+           TY.b.retry()
+         }
+       })
```

#### 237. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L6023` → after: `L13176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR13176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L13176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L13176) · [Before (L6023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L6023)

```diff
-     const wU = new Set(["node_modules", ".git"]);
+     const om = new Set;
```

#### 238. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L6025-L6026` → after: `L13178-L13271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR13178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L13178-L13271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L13178-L13271) · [Before (L6025-L6026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L6025-L6026)

```diff
-     function qU() {
-       return "undefined" !== typeof window && "function" === typeof window.showDirectoryPicker
+     function gm(ee) {
+       let {
+         show: Pe,
+         view: Ne,
+         claimingKeys: qe,
+         loadFailed: ye,
+         tab: Ye,
+         onTabChange: te
+       } = ee;
+       const {
+         t: le
+       } = (0, se.D)(), Qe = Ne.config.gifting, xe = null !== Qe && "gifting" === Ye, Re = Ne.config.tiers.filter((ee => "needsHyper" === Ne.tileState({
+         tier: ee.tier,
+         track: "hyper"
+       }))).length, Le = qe.size > 0, me = (0, Qm.y)(), he = (0, Me.useRef)({
+         view: Ne,
+ ... (78 more added lines; see GitHub link above)
```

#### 239. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L6030-L6041` → after: `L13276-L13279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR13276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L13276-L13279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L13276-L13279) · [Before (L6030-L6041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L6030-L6041)

```diff
-       return new Promise(((UU, jU) => {
-         const eU = indexedDB.open(OU, 1);
-         eU.onupgradeneeded = () => {
-           const UU = eU.result;
-           UU.objectStoreNames.contains(pU) || UU.createObjectStore(pU)
-         }, eU.onsuccess = () => {
-           UU(eU.result)
-         }, eU.onerror = () => {
-           var UU;
-           jU(null !== (UU = eU.error) && void 0 !== UU ? UU : new Error("Failed to open directory sync IndexedDB"))
-         }
-       }))
+       return (0, tN.jsx)(Gm.c, {
+         source: "menuWallet",
+         className: "MenuBarWallet"
+       })
```

#### 240. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L6043-L6057` → after: `L13281-L13290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR13281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L13281-L13290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L13281-L13290) · [Before (L6043-L6057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L6043-L6057)

```diff
-     async function AU(UU, jU) {
-       const eU = await uU();
-       try {
-         await new Promise(((nU, FU) => {
-           const OU = eU.transaction(pU, "readwrite");
-           OU.objectStore(pU).put(jU, UU), OU.oncomplete = () => {
-             nU()
-           }, OU.onerror = () => {
-             var UU;
-             FU(null !== (UU = OU.error) && void 0 !== UU ? UU : new Error("Failed to store directory handle"))
-           }
-         }))
-       } finally {
-         eU.close()
-       }
+     var Bm = Ne(1632);
+ 
+     function Cm(ee) {
+       let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
+       return Ne => (0, tN.jsxs)(tN.Fragment, {
+         children: [(0, tN.jsx)("span", {
+           className: Ne,
+           children: ee
+         }), Pe]
+       })
```

#### 241. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L6059-L6074` → after: `L13292-L13294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR13292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L13292-L13294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L13292-L13294) · [Before (L6059-L6074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L6059-L6074)

```diff
-     async function lU(UU) {
-       const jU = await uU();
-       try {
-         return await new Promise(((eU, nU) => {
-           const FU = jU.transaction(pU, "readonly").objectStore(pU).get(UU);
-           FU.onsuccess = () => {
-             var UU;
-             eU(null !== (UU = FU.result) && void 0 !== UU ? UU : null)
-           }, FU.onerror = () => {
-             var UU;
-             nU(null !== (UU = FU.error) && void 0 !== UU ? UU : new Error("Failed to load directory handle"))
-           }
-         }))
-       } finally {
-         jU.close()
-       }
+ 
+     function fm(ee) {
+       return (0, he.q)((0, he.A)(ee))
```

#### 242. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L6076-L6089` → after: `L13296-L13361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR13296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L13296-L13361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L13296-L13361) · [Before (L6076-L6089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L6076-L6089)

```diff
-     async function JU(UU) {
-       const jU = await uU();
-       try {
-         await new Promise(((eU, nU) => {
-           const FU = jU.transaction(pU, "readwrite");
-           FU.objectStore(pU).delete(UU), FU.oncomplete = () => {
-             eU()
-           }, FU.onerror = () => {
-             var UU;
-             nU(null !== (UU = FU.error) && void 0 !== UU ? UU : new Error("Failed to clear directory handle"))
-           }
-         }))
-       } finally {
-         jU.close()
+ 
+     function Im() {
+       const {
+         t: ee
+       } = (0, se.D)(), {
+         gameState: Pe
+       } = (0, Le.m)(["gameState"]), Ne = (0, TY.f)(), Me = wQ(), qe = !!(0, te.j)("canCustomiseChar"), ye = gQ(), Ye = "inGame" === Pe, Qe = ee => () => {
+         me.h.openPage(ee)
+       }, xe = [{
+         key: fm(He.k.SETTINGS),
+         page: He.k.SETTINGS,
+         seasonPassTab: null,
+         icon: "gear",
+         title: ee("general:settings"),
+         name: Cm(ee("general:settings")),
+         open: Qe(He.k.SETTINGS),
+ ... (50 more added lines; see GitHub link above)
```

#### 243. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L6091-L6109` → after: `L13363-L13379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR13363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L13363-L13379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L13363-L13379) · [Before (L6091-L6109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L6091-L6109)

```diff
-     }
-     async function WU(UU) {
-       const jU = {
-         mode: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "readwrite"
-       };
-       return "granted" === await UU.queryPermission(jU) || "granted" === await UU.requestPermission(jU)
-     }
-     async function aU(UU) {
-       if (!qU()) return null;
-       try {
-         const jU = await window.showDirectoryPicker({
-           mode: "readwrite"
-         });
-         return await AU(UU, jU), jU
-       } catch (jU) {
-         if (function(UU) {
- ... (3 more removed lines; see GitHub link above)
+       if (RQ) {
+         const {
+           Label: ee,
+           Shown: Pe
+         } = RQ;
+         xe.push({
+           key: fm(He.w),
+           page: He.w,
+           seasonPassTab: null,
+           icon: "trophy",
+           title: null,
+           name: Pe => (0, tN.jsx)(ee, {
+             nameClassName: Pe
+           }),
+           open: Qe(He.w),
+           Shown: Pe
+ ... (1 more added lines; see GitHub link above)
```

#### 244. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L6114` → after: `L13405-L13420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR13405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L13405-L13420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L13405-L13420) · [Before (L6114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L6114)

```diff
-       return UU.startsWith(".") || wU.has(UU)
+       let {
+         entry: Pe,
+         children: Ne
+       } = ee;
+       const {
+         Shown: Me
+       } = Pe;
+       return null === Me ? (0, tN.jsx)(tN.Fragment, {
+         children: Ne
+       }) : (0, tN.jsx)(Me, {
+         children: Ne
+       })
+     }
+ 
+     function Om(ee, Pe, Ne) {
+       return ee.page === Pe && (null === ee.seasonPassTab || ee.seasonPassTab === Ne)
```

#### 245. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L6118-L6141` → after: `L13426-L13469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR13426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L13426-L13469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L13426-L13469) · [Before (L6118-L6141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L6118-L6141)

```diff
-       if (!UU) return !0;
-       const jU = UU.split("/");
-       for (const eU of jU)
-         if ("" === eU || "." === eU || ".." === eU) return !1;
-       return !0
-     }
-     async function tU(UU, jU, eU) {
-       for await (const [OU, pU] of UU.entries()) {
-         if ("directory" === pU.kind) {
-           if (zU(OU)) continue;
-           const UU = jU ? `${jU}/${OU}` : OU;
-           if (!fU(UU)) continue;
-           await tU(pU, UU, eU);
-           continue
-         }
-         const UU = jU ? `${jU}/${OU}` : OU;
- ... (8 more removed lines; see GitHub link above)
+       var Pe;
+       let {
+         entry: Ne,
+         open: Me,
+         joined: qe,
+         inGame: ye
+       } = ee;
+       const Ye = {
+           ...ye ? {
+             role: "button"
+           } : (0, eN.jb)({
+             focusOnClick: !1
+           }),
+           ...Bm.f
+         },
+         te = (0, xs.h)((ee => {
+ ... (28 more added lines; see GitHub link above)
```

#### 246. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L6145-L6160` → after: `L13473-L13475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR13473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L13473-L13475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L13473-L13475) · [Before (L6145-L6160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L6145-L6160)

```diff
-       return !(!UU || UU !== UU.trim() || UU.startsWith("/") || UU.includes("\\") || UU.includes("\0")) && fU(UU)
-     }
-     async function RU(UU, jU, eU) {
-       const nU = jU.split("/"),
-         FU = nU[nU.length - 1];
-       let OU = UU;
-       for (let pU = 0; pU < nU.length - 1; pU++) OU = await OU.getDirectoryHandle(nU[pU], {
-         create: eU
-       });
-       return {
-         dir: OU,
-         fileName: FU
-       }
-     }
-     async function LU(UU, jU, eU) {
-       if (!DU(jU)) throw new Error(`Refusing to write unsafe path: ${jU}`);
+       let {
+         page: Pe
+       } = ee;
```

#### 247. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L6162-L6181` → after: `L13477-L13507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR13477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L13477-L13507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L13477-L13507) · [Before (L6162-L6181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L6162-L6181)

```diff
-         dir: nU,
-         fileName: FU
-       } = await RU(UU, jU, !0), OU = await nU.getFileHandle(FU, {
-         create: !0
-       }), pU = await OU.createWritable();
-       await pU.write(eU), await pU.close()
-     }
-     async function SU(UU, jU, eU) {
-       const nU = await async function(UU, jU) {
-         if (!DU(jU)) return null;
-         try {
-           const {
-             dir: eU,
-             fileName: nU
-           } = await RU(UU, jU, !1), FU = await eU.getFileHandle(nU), OU = await FU.getFile();
-           return await OU.text()
- ... (4 more removed lines; see GitHub link above)
+         t: Ne
+       } = (0, se.D)(), {
+         gameState: qe
+       } = (0, Le.m)(["gameState"]), ye = Im(), Ye = (0, pL.i)(), [te, le] = (0, Me.useState)(null), [Qe, xe] = (0, Me.useState)(null);
+       ! function(ee, Pe) {
+         (0, Me.useLayoutEffect)((() => {
+           if (!ee || !Pe) return;
+           const Ne = ee.parentElement,
+             Me = () => Pe.offsetWidth <= ee.clientWidth + 1,
+             qe = new ResizeObserver((() => {
+               var ee;
+               if ((0, cm.m)(window.innerWidth, window.innerHeight)) return void(Ne.dataset.pageTabs = "dropdown");
+               let Pe = am.indexOf(null !== (ee = Ne.dataset.pageTabs) && void 0 !== ee ? ee : "");
+               if (-1 === Pe && (Pe = void 0 === Ne.dataset.pageTabs ? 0 : am.length - 1, Ne.dataset.pageTabs = am[Pe]), Me()) {
+                 for (; Pe > 0; Pe--)
+                   if (Ne.dataset.pageTabs = am[Pe - 1], !Me()) return void(Ne.dataset.pageTabs = am[Pe])
+ ... (15 more added lines; see GitHub link above)
```

#### 248. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L6183-L6243` → after: `L13509-L13529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR13509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L13509-L13529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L13509-L13529) · [Before (L6183-L6243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L6183-L6243)

```diff
-       nU !== eU && await LU(UU, jU, eU)
-     }
-     async function cU(UU, jU, eU) {
-       if (!(0, nU.s)(jU) && !(0, FU.e)(jU)) throw new Error(`Refusing to write non-allowlisted path: ${jU}`);
-       if ((0, FU.e)(jU)) {
-         if (await BU(UU, jU) === KU) throw new Error(`Move the binary schematic ${jU} outside the linked folder before syncing its placeholder`)
-       }
-       await LU(UU, jU, eU)
-     }
-     async function NU(UU, jU) {
-       if (!DU(jU)) throw new Error(`Refusing to remove unsafe path: ${jU}`);
-       try {
-         const {
-           dir: eU,
-           fileName: nU
-         } = await RU(UU, jU, !1);
- ... (45 more removed lines; see GitHub link above)
+       const Re = "inGame" === qe;
+       return (0, tN.jsx)("div", {
+         ref: le,
+         className: "MenuPageTabs",
+         children: (0, tN.jsx)("div", {
+           ref: xe,
+           className: "MenuPageTabsRow",
+           role: "group",
+           "aria-label": Ne("settingsMenu:menuPages"),
+           "data-pad-tabs": "1",
+           children: ye.map(((ee, Ne) => (0, tN.jsx)(im, {
+             entry: ee,
+             children: (0, tN.jsx)(bm, {
+               entry: ee,
+               open: Om(ee, Pe, Ye),
+               joined: Ne > 0 && ye[Ne - 1].page === ee.page,
+ ... (5 more added lines; see GitHub link above)
```

#### 249. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L6245-L6248` → after: `L13531-L13540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR13531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L13531-L13540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L13531-L13540) · [Before (L6245-L6248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L6245-L6248)

```diff
-     async function ZU(UU, jU) {
-       const eU = await HU(UU);
-       for (const nU of Object.keys(eU)) nU in jU || (0, FU.e)(nU) || await oU(UU, nU);
-       for (const [OU, pU] of Object.entries(jU))((0, nU.s)(OU) || (0, FU.e)(OU)) && await cU(UU, OU, pU)
+     var Ph = Ne(2197);
+ 
+     function Nh(ee) {
+       let {
+         entryKey: Pe,
+         onCount: Ne
+       } = ee;
+       return (0, Me.useEffect)((() => (Ne(Pe, 1), () => {
+         Ne(Pe, -1)
+       })), [Pe, Ne]), null
```

#### 250. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L6251-L6263` → after: `L13543-L13554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR13543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L13543-L13554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L13543-L13554) · [Before (L6251-L6263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L6251-L6263)

```diff
-     function rU(UU, jU) {
-       var eU, nU;
-       let FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
-       const OU = null !== (eU = FU.debounceMs) && void 0 !== eU ? eU : 300,
-         pU = null !== (nU = FU.pollMs) && void 0 !== nU ? nU : 1e3;
-       let KU = !1,
-         TU = null,
-         wU = null,
-         qU = null;
-       const uU = () => {
-           KU || (TU && clearTimeout(TU), TU = setTimeout((() => {
-             TU = null, AU()
-           }), OU))
+     function Mh(ee) {
+       let {
+         entry: Pe,
+         onTouchPick: Ne
+       } = ee;
+       const Me = (0, xs.h)((() => {
+         Ne(Pe)
+       }), "pointerup");
+       return (0, tN.jsxs)("div", {
+         ...Bm.f,
+         onPointerDown: ee => {
+           Bm.f.onPointerDown(ee), Me.onPointerDown(ee)
```

#### 251. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L6265-L6289` → after: `L13556-L13564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR13556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L13556-L13564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L13556-L13564) · [Before (L6265-L6289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L6265-L6289)

```diff
-         AU = async () => {
-           if (!KU) try {
-             if (!await WU(UU, "readwrite")) return;
-             const eU = await HU(UU);
-             KU || jU(eU)
-           } catch (eU) {
-             console.error("[WorldCodeDirectorySync] Failed to read watched directory", eU)
-           }
-         };
-       AU();
-       const lU = window.FileSystemObserver;
-       if (lU) try {
-         qU = new lU((() => {
-           uU()
-         })), qU.observe(UU, {
-           recursive: !0
- ... (9 more removed lines; see GitHub link above)
+         onPointerUp: ee => {
+           Bm.f.onPointerUp(ee), Me.onPointerUp(ee)
+         },
+         className: "MenuPageTabsDropdownRow",
+         children: [(0, tN.jsx)(PN.b, {
+           name: Pe.icon,
+           fixedWidth: !0
+         }), Pe.name("MenuPageTabsDropdownRowName")]
+       })
```

#### 252. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L6314-L6316` → after: `L13570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR13570) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L13570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L13570) · [Before (L6314-L6316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L6314-L6316)

```diff
-         className: jU,
-         triggerElementRef: eU,
-         options: KU
+         page: qe
```

#### 253. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L6320-L6323` → after: `L13574-L13581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR13574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L13574-L13581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L13574-L13581) · [Before (L6320-L6323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L6320-L6323)

```diff
-       } = (0, pU.P)(), [tU, HU] = (0, FU.useState)(!1), [DU, RU] = (0, FU.useState)({
-         x: 0,
-         y: 0
-       }), LU = (0, FU.useRef)(null);
+       } = (0, se.D)(), {
+         gameState: Ye
+       } = (0, Le.m)(["gameState"]), te = Im(), le = (0, pL.i)(), Qe = (0, Me.useRef)(null), [xe, Re] = (0, Me.useState)((() => new Map)), me = (0, Me.useCallback)(((ee, Pe) => {
+         Re((Ne => {
+           var Me;
+           return new Map(Ne).set(ee, (null !== (Me = Ne.get(ee)) && void 0 !== Me ? Me : 0) + Pe)
+         }))
+       }), []);
```

#### 254. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L6325-L6347` → after: `L13583-L13592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR13583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L13583-L13592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L13583-L13592) · [Before (L6325-L6347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L6325-L6347)

```diff
-         let UU = null;
-         const jU = jU => {
-             UU = {
-               x: jU.clientX,
-               y: jU.clientY
-             }
-           },
-           nU = jU => {
-             if (null === UU || !(0, JU.d)(UU, jU)) return;
-             UU = null;
-             const eU = zU * (0, wU.getRemInPx)();
-             RU({
-               x: Math.min(jU.clientX, window.innerWidth - eU - 5),
-               y: jU.clientY
-             }), HU((UU => !UU))
-           },
- ... (7 more removed lines; see GitHub link above)
+         const ee = Qe.current;
+         return (0, Ph.b)((() => (0, Ph.u)() && (0, iM.e)(ee)))
+       }), []), (0, Me.useEffect)((() => {
+         const ee = Qe.current,
+           Pe = new ResizeObserver((Pe => {
+             let [Ne] = Pe;
+             0 === Ne.contentRect.height && (0, iM.e)(ee)
+           }));
+         return Pe.observe(ee), () => {
+           Pe.disconnect()
```

#### 255. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L6349-L6367` → after: `L13594-L13610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR13594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L13594-L13610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L13594-L13610) · [Before (L6349-L6367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L6349-L6367)

```diff
-       }), [eU]), (0, FU.useEffect)((() => {
-         if (tU) return (0, lU.c)("pointerdown", (UU => {
-           !LU.current || LU.current.contains(UU.target) || eU.current.contains(UU.target) || HU(!1)
-         }))
-       }), [tU, eU]), (0, FU.useLayoutEffect)((() => {
-         if (!tU || !LU.current) return;
-         const UU = LU.current.getBoundingClientRect().height,
-           jU = Math.max(5, window.innerHeight - UU - 5);
-         DU.y > jU && RU({
-           x: DU.x,
-           y: jU
-         })
-       }), [tU, DU]), (0, uU.r)("popup", LU, (() => {
-         HU(!1)
-       }), tU);
-       const SU = KU.filter((UU => !1 !== UU.show));
- ... (3 more removed lines; see GitHub link above)
+       }), []);
+       const he = te.filter((ee => null !== ee.Shown)),
+         ue = te.filter((ee => {
+           var Pe;
+           return null === ee.Shown || (null !== (Pe = xe.get(ee.key)) && void 0 !== Pe ? Pe : 0) > 0
+         })),
+         He = te.find((ee => Om(ee, qe, le))),
+         Xe = ee => {
+           ee !== He && ((0, ne.reportAnalyticsClick)({
+             id: "menu.page_tab",
+             value: ee.key
+           }), ee.open())
+         },
+         de = ee => {
+           (0, iM.e)(Qe.current), Xe(ee)
+         };
+ ... (1 more added lines; see GitHub link above)
```

#### 256. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L6369-L6375` → after: `L13612-L13614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR13612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L13612-L13614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L13612-L13614) · [Before (L6369-L6375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L6369-L6375)

```diff
-         className: TU()("FloatingActions", {
-           [jU]: jU
-         }),
-         style: {
-           width: `${zU}rem`,
-           top: DU.y,
-           left: DU.x
+         className: "MenuPageTabsDropdown",
+         onPointerDownCapture: ee => {
+           (0, eN.eb)(ee.currentTarget)
```

#### 257. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L6377-L6393` → after: `L13616-L13640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR13616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L13616-L13640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L13616-L13640) · [Before (L6377-L6393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L6377-L6393)

```diff
-         children: SU.map((UU => {
-           let {
-             icon: jU,
-             text: eU,
-             onPointerDown: nU,
-             analyticsClick: FU
-           } = UU;
-           return (0, aU.jsxs)("div", {
-             className: "FloatingAction",
-             "data-pad-focusable": !0,
-             onPointerUp: UU => {
-               void 0 !== FU && (0, AU.reportAnalyticsClick)(FU), nU(UU), HU(!1), UU.stopPropagation()
-             },
-             children: [(0, aU.jsx)(qU.c, {
-               name: jU
-             }), (0, aU.jsx)("div", {
- ... (1 more removed lines; see GitHub link above)
+         children: [he.map((ee => (0, tN.jsx)(im, {
+           entry: ee,
+           children: (0, tN.jsx)(Nh, {
+             entryKey: ee.key,
+             onCount: me
+           })
+         }, ee.key))), (0, tN.jsx)(iM.d, {
+           options: ue.map((ee => ({
+             value: ee.key,
+             label: (0, tN.jsx)(Mh, {
+               entry: ee,
+               onTouchPick: de
+             })
+           }))),
+           value: null !== (Pe = null === He || void 0 === He ? void 0 : He.key) && void 0 !== Pe ? Pe : "",
+           label: (0, tN.jsxs)(tN.Fragment, {
+ ... (9 more added lines; see GitHub link above)
```

#### 258. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L6395-L6397` → after: `L13642-L13651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR13642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L13642-L13651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L13642-L13651) · [Before (L6395-L6397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L6395-L6397)

```diff
-           }, eU)
-         }))
-       }), (0, WU.e)()) : null
+           }),
+           keyboard: "inGame" !== Ye,
+           controlClassName: "MenuPageTabsDropdownControl",
+           menuClassName: "MenuPageTabsDropdownMenu",
+           onChange: ee => {
+             const Pe = ue.find((Pe => Pe.key === ee.value));
+             Xe(Pe)
+           }
+         })]
+       })
```

#### 259. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L6399-L6412` → after: `L13653-L13661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR13653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L13653-L13661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L13653-L13661) · [Before (L6399-L6412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L6399-L6412)

```diff
-   },
-   42278: (UU, jU, eU) => {
-     eU.d(jU, {
-       b: () => uU
-     });
-     var nU = eU(2719),
-       FU = eU(4364),
-       OU = eU(42284),
-       pU = eU(42292);
-     const KU = {
-       kick: "lobbyManageEntry:kicked",
-       ban: "lobbyManageEntry:banned",
-       unban: "lobbyManageEntry:unbanned"
-     };
+     var yh = Ne(4123),
+       Yh = Ne(39093),
+       th = Ne(39101),
+       lh = Ne(5991),
+       sh = Ne(39107),
+       Qh = Ne(1394);
+     const xh = (0, Me.lazy)((() => Promise.all([Ne.e(155), Ne.e(264), Ne.e(265)]).then((() => Ne(42155))).then((ee => ({
+       default: ee.CodeEditor
+     })))));
```

#### 260. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L6414-L6432` → after: `L13663-L13664`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR13663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L13663-L13664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L13663-L13664) · [Before (L6414-L6432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L6414-L6432)

```diff
-     function TU(UU, jU) {
-       return async () => function(UU, jU, eU) {
-         return null === jU ? {
-           message: {
-             key: "lobbyManageEntry:noAnswer"
-           },
-           next: null
-         } : jU.ok ? {
-           message: {
-             key: KU[UU.type]
-           },
-           next: eU
-         } : {
-           message: {
-             fromServer: jU.message
-           },
- ... (3 more removed lines; see GitHub link above)
+     function Rh() {
+       me.h.openPage(He.k.WORLD_CODE)
```

#### 261. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L6435-L6466` → after: `L13667-L13668`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR13667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L13667-L13668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L13667-L13668) · [Before (L6435-L6466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L6435-L6466)

```diff
-     function wU(UU) {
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
-         run: TU({
-           type: "ban",
-           name: UU
-         }, (() => function(UU) {
-           return {
- ... (16 more removed lines; see GitHub link above)
+     function Lh() {
+       null === me.h.topDialog() ? me.h.close() : me.h.closePage(He.k.WORLD_CODE)
```

#### 262. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L6469-L6503` → after: `L13690-L13909`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR13690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L13690-L13909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L13690-L13909) · [Before (L6469-L6503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L6469-L6503)

```diff
-     function qU(UU, jU) {
-       if (null === UU) return [];
-       const eU = [],
-         nU = function(UU, jU) {
-           var eU, nU;
-           return null !== (eU = null !== (nU = UU.here.find((UU => UU.name === jU))) && void 0 !== nU ? nU : UU.away.find((UU => UU.name === jU))) && void 0 !== eU ? eU : null
-         }(UU, jU);
-       var OU, KU;
-       null !== nU && void 0 !== nU && nU.can.kick && eU.push((OU = jU, KU = nU.can.ban, {
-         kind: "act",
-         icon: "person-falling-burst",
-         text: "lobbyManageEntry:kick",
-         destructive: !1,
-         confirm: null,
-         analyticsClick: {
-           id: "lobby_manage.kick",
- ... (19 more removed lines; see GitHub link above)
+     function Hh() {
+       return (0, QQ.c)() ? Promise.all([Ne.e(275), Ne.e(320), Ne.e(273), Ne.e(324), Ne.e(360), Ne.e(359)]).then((() => Ne(44515))).then((ee => {
+         uh = ee.default
+       })) : Promise.resolve()
+     }
+     const Xh = (0, Me.memo)((function() {
+       var ee, Pe, Ne;
+       const {
+         t: Ye
+       } = (0, se.D)(), {
+         gameState: te,
+         crosshairGameView: Qe,
+         everythingMenuOverLoadingScreen: xe,
+         worldPanelHud: Re
+       } = (0, Le.m)(["gameState", "crosshairGameView", "everythingMenuOverLoadingScreen", "worldPanelHud"]), Xe = function() {
+         const [ee, Pe] = (0, Me.useState)((() => Le.d.get("clientEscMenuOptions").legacyNavigationBar));
+ ... (204 more added lines; see GitHub link above)
```

#### 263. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L6505-L6512` → after: `L13911-L13913`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR13911) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L13911-L13913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L13911-L13913) · [Before (L6505-L6512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L6505-L6512)

```diff
-         }
-       }), eU
-     }
- 
-     function uU(UU) {
-       var jU;
-       return qU(null !== (jU = nU.e.get("lobbyManage")) && void 0 !== jU ? jU : null, UU)
-     }
+         })
+       })
+     }))
```

#### 264. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L6514` → after: `L13915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR13915) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L13915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L13915) · [Before (L6514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L6514)

```diff
-   42284: (UU, jU, eU) => {
+   39007: (ee, Pe, Ne) => {
```

#### 265. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L6517` → after: `L13918`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR13918) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L13918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L13918) · [Before (L6517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L6517)

```diff
-       f: () => TU
+       d: () => Qe
```

#### 266. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L6519-L6603` → after: `L13920-L13933`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR13920) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L13920-L13933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L13920-L13933) · [Before (L6519-L6603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L6519-L6603)

```diff
-     var nU = eU(2004),
-       FU = eU(2719),
-       OU = eU(2690);
-     const pU = 1e4;
-     let KU = 0;
- 
-     function TU(UU) {
-       const jU = ++KU;
-       return new Promise((eU => {
-         const KU = jU => {
-             TU(), clearTimeout(wU), !1 === (null === jU || void 0 === jU ? void 0 : jU.ok) && (0, nU.reportAnalyticsClick)({
-               id: "lobby_manage.refused",
-               value: UU.type
-             }), eU(jU)
-           },
-           TU = FU.e.subscribe("lobbyManage", (UU => {
- ... (69 more removed lines; see GitHub link above)
+     const Me = Ne.p + "static/media/giftCard2100.1e9900c2f585fe0ff91c.webp",
+       qe = Ne.p + "static/media/giftCard2100_small.163477753d762e232e88.webp",
+       ye = Ne.p + "static/media/giftCard5250.2ed4e9ee30146af0e587.webp",
+       Ye = Ne.p + "static/media/giftCard11000.3e5f7d5784d8e615234e.webp",
+       te = Ne.p + "static/media/giftCard22000.df0ce854936817fd62f1.webp",
+       le = new Map([
+         [2100, Me],
+         [5250, ye],
+         [11e3, Ye],
+         [22e3, te]
+       ]);
+ 
+     function se(ee) {
+       return le.get(ee)
```

#### 267. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L6606` → after: `L13937`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR13937) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L13937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L13937) · [Before (L6606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L6606)

```diff
-   42292: (UU, jU, eU) => {
+   39034: (ee, Pe, Ne) => {
```

#### 268. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L6609-L6614` → after: `L13940`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR13940) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L13940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L13940) · [Before (L6609-L6614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L6609-L6614)

```diff
-       f: () => uU,
-       g: () => qU,
-       i: () => wU,
-       j: () => pU,
-       n: () => nU,
-       p: () => OU
+       f: () => He
```

#### 269. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L6616` → after: `L13942-L13954`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR13942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L13942-L13954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L13942-L13954) · [Before (L6616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L6616)

```diff
-     const nU = 2;
+     Ne(39039);
+     var Me = Ne(64),
+       qe = Ne(1373),
+       ye = Ne.n(qe),
+       Ye = Ne(1535),
+       te = Ne(1623),
+       le = Ne(1974),
+       se = Ne(4609),
+       Qe = Ne(1874),
+       xe = Ne(4217),
+       Re = Ne(5013),
+       Le = Ne(3237),
+       me = Ne(1411);
```

#### 270. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L6618-L6622` → after: `L13956-L13971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR13956) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L13956-L13971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L13956-L13971) · [Before (L6618-L6622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L6618-L6622)

```diff
-     function FU(UU, jU, eU) {
-       const nU = UU.filter((UU => UU.name !== jU)),
-         FU = nU.filter((UU => "none" === UU.role)).sort(((UU, jU) => jU.at - UU.at)),
-         OU = nU.filter((UU => "none" !== UU.role)).sort(((UU, jU) => eU.indexOf(UU.role) - eU.indexOf(jU.role) || jU.at - UU.at));
-       return [...UU.some((UU => UU.name === jU)) && null !== jU ? [jU] : [], ...[...FU, ...OU].map((UU => UU.name))]
+     function he(ee) {
+       let {
+         endsAt: Pe,
+         className: Ne,
+         children: Me
+       } = ee;
+       return (0, me.jsxs)(te.e, {
+         level: 2,
+         as: "span",
+         className: ye()("NewPlayerDealClock", Ne),
+         children: [(0, me.jsx)(Qe.b, {
+           name: "hourglass"
+         }), (0, me.jsx)(se.e, {
+           toTime: Pe
+         }), Me]
+       })
```

#### 271. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L6625-L6632` → after: `L13974-L14046`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR13974) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L13974-L14046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L13974-L14046) · [Before (L6625-L6632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L6625-L6632)

```diff
-     function OU(UU, jU) {
-       const eU = UU.banned.map((UU => UU.name)),
-         nU = new Set(eU);
-       return {
-         here: FU(UU.here, jU, UU.roles.map((UU => UU.role))),
-         away: UU.away.filter((UU => !nU.has(UU.name))).map((UU => UU.name)),
-         banned: eU
-       }
+     function ue(ee) {
+       let {
+         offered: Pe,
+         needsLogin: Ne,
+         busy: Me,
+         highlight: qe,
+         lit: se,
+         onBuy: Qe
+       } = ee;
+       const {
+         t: he
+       } = (0, Ye.D)(), {
+         pack: ue
+       } = Pe, He = (0, Re.g)(Pe.package), Xe = he("newPlayerDeal:split", {
+         usual: ue.usualGems.toLocaleString(),
+         bonus: (ue.gems - ue.usualGems).toLocaleString()
+ ... (57 more added lines; see GitHub link above)
```

#### 272. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L6635-L6647` → after: `L14049-L14088`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR14049) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L14049-L14088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L14049-L14088) · [Before (L6635-L6647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L6635-L6647)

```diff
-     function pU(UU, jU, eU) {
-       const nU = new Set([...UU.here, ...UU.away, ...UU.banned]),
-         FU = OU(jU, eU),
-         pU = jU => {
-           const eU = FU[jU].filter((UU => !nU.has(UU)));
-           for (const UU of eU) nU.add(UU);
-           return [...UU[jU], ...eU]
-         };
-       return {
-         here: pU("here"),
-         away: pU("away"),
-         banned: pU("banned")
-       }
+     function He(ee) {
+       let {
+         view: Pe,
+         needsLogin: Ne,
+         busy: qe,
+         highlight: le,
+         lit: se = !1,
+         limitBelow: Qe = !0,
+         onBuy: xe
+       } = ee;
+       const {
+         t: Re
+       } = (0, Ye.D)();
+       return (0, me.jsxs)("div", {
+         className: ye()("NewPlayerDealPacks", Pe.packs.length > 1 ? "NewPlayerDealPacksTwo" : "NewPlayerDealPacksOne"),
+         children: [Pe.packs.map(((ee, Pe) => (0, me.jsxs)(Me.Fragment, {
+ ... (24 more added lines; see GitHub link above)
```

#### 273. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L6651-L6667` → after: `L14118-L14121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR14118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L14118-L14121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L14118-L14121) · [Before (L6651-L6667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L6651-L6667)

```diff
-       const eU = UU.here.find((UU => UU.name === jU));
-       if (eU) return {
-         section: "here",
-         player: eU
-       };
-       const nU = UU.banned.find((UU => UU.name === jU));
-       if (nU) return {
-         section: "banned",
-         bannedAt: nU.at
-       };
-       const FU = UU.away.find((UU => UU.name === jU));
-       return FU ? {
-         section: "away",
-         player: FU
-       } : {
-         section: "gone"
- ... (1 more removed lines; see GitHub link above)
+       return (null === ee || !(0, He.o)(ee)) && ((0, qe.reportAnalyticsClick)({
+         id: "store.purchase_done",
+         value: `self:${Pe.pack.packageId}`
+       }), null !== ee && (0, He.v)(ee), (0, ue.t)() || Ze(Pe.pack.gems), !0)
```

#### 274. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L6679-L6680` → after: `L14125-L14132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR14125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L14125-L14132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L14125-L14132) · [Before (L6679-L6680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L6679-L6680)

```diff
-       const jU = UU.can.roles.filter((jU => "none" !== jU || "none" !== UU.role));
-       return jU.some((jU => jU !== UU.role)) ? jU : []
+       Qe.NotificationProvider.showCustomPopup({
+         body: Pe => (0, Ve.jsx)(je, {
+           gems: ee,
+           close: Pe
+         }),
+         middleScreenPopupClassName: "NewPlayerDealAddedPopup",
+         disableExitButton: !0
+       })
```

#### 275. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L6683-L6688` → after: `L14135-L14139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR14135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L14135-L14139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L14135-L14139) · [Before (L6683-L6688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L6683-L6688)

```diff
-     function qU(UU, jU) {
-       if ("banned" === UU.section) return {
-         ...TU,
-         unban: !0
-       };
-       if ("gone" === UU.section) return TU;
+     function je(ee) {
+       let {
+         gems: Pe,
+         close: Ne
+       } = ee;
```

#### 276. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L6690-L6699` → after: `L14141-L14159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR14141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L14141-L14159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L14141-L14159) · [Before (L6690-L6699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L6690-L6699)

```diff
-         player: eU
-       } = UU, nU = "here" === UU.section, FU = wU(eU), OU = nU && jU && null !== eU.gamemode && eU.can.gamemode;
-       return {
-         gamemode: OU,
-         roles: FU,
-         fixedRole: 0 !== FU.length || "none" === eU.role && !OU ? null : eU.role,
-         kick: nU && eU.can.kick,
-         ban: eU.can.ban,
-         unban: !1
-       }
+         t: Me
+       } = (0, se.D)();
+       return (0, Ve.jsxs)("div", {
+         className: "NewPlayerDealAdded",
+         children: [(0, Ve.jsxs)("div", {
+           className: "NewPlayerDealAddedHead",
+           children: [(0, Ve.jsx)(Le.b, {
+             name: "circle-check"
+           }), (0, Ve.jsx)(me.d, {
+             amount: Pe
+           }), (0, Ve.jsx)("span", {
+             children: Me("newPlayerDeal:added")
+           })]
+         }), (0, Ve.jsx)(Re.m, {
+           className: "NewPlayerDealAddedOk",
+           onClick: Ne,
+ ... (3 more added lines; see GitHub link above)
```

#### 277. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L6702-L6703` → after: `L14162-L14219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR14162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L14162-L14219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L14162-L14219) · [Before (L6702-L6703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L6702-L6703)

```diff
-     function uU(UU, jU) {
-       return UU.here.filter((UU => UU.name !== jU && "none" === UU.role && UU.can.kick)).length
+     function Ke(ee) {
+       let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => {};
+       const {
+         userContext: Ne
+       } = (0, xe.d)(), qe = (ee, Ne) => {
+         Pe(), (0, ye.c)(ee, Ne, {
+           newPlayerDeal: !0
+         })
+       }, {
+         purchaseUnderWay: te,
+         notice: se,
+         buy: Qe
+       } = (0, Ye.e)(qe), Re = (0, le.usePageBillingEligible)(Ne), Le = (0, Xe.j)(), me = null === Le ? !Re : Le.guest && !Ne.isLoggedIn();
+       return {
+         purchaseUnderWay: te,
+         notice: se,
+ ... (42 more added lines; see GitHub link above)
```

#### 278. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L6706` → after: `L14222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR14222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L14222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L14222) · [Before (L6706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L6706)

```diff
-   42635: (UU, jU, eU) => {
+   39107: (ee, Pe, Ne) => {
```

#### 279. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L6709` → after: `L14225-L14226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR14225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L14225-L14226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L14225-L14226) · [Before (L6709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L6709)

```diff
-       f: () => KU
+       e: () => je,
+       h: () => Ze
```

#### 280. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L6711-L6713` → after: `L14228-L14259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR14228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L14228-L14259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L14228-L14259) · [Before (L6711-L6713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L6711-L6713)

```diff
-     var nU = eU(70),
-       FU = eU(4340),
-       OU = eU(42284);
+     var Me = Ne(64),
+       qe = Ne(449),
+       ye = Ne(4262),
+       Ye = Ne(1623),
+       te = Ne(1974),
+       le = Ne(1874),
+       se = Ne(1535),
+       Qe = Ne(23),
+       xe = Ne(1389),
+       Re = Ne(39109),
+       Le = Ne(39111),
+       me = Ne(39135);
+     const he = ["", "postMatch:potgKill", "postMatch:potgDoubleKill", "postMatch:potgTripleKill", "postMatch:potgQuadKill"];
+ 
+     function ue(ee, Pe) {
+       const Ne = 0 === ee.kills ? null : Pe(1 === ee.kills && ee.finalKill ? "postMatch:potgFinalKill" : he[Math.min(ee.kills, he.length - 1)]);
+ ... (16 more added lines; see GitHub link above)
```

#### 281. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L6716-L6739` → after: `L14262-L14279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR14262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L14262-L14279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L14262-L14279) · [Before (L6716-L6739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L6716-L6739)

```diff
-       const UU = (0, FU.h)("lobbyManage"),
-         [jU, eU] = (0, nU.useReducer)((UU => UU + 1), 0),
-         [pU] = (0, nU.useState)((() => new OU.c(eU)));
-       return (0, nU.useEffect)((() => {
-         const UU = pU.nextDeadline();
-         if (null === UU) return;
-         const jU = setTimeout((() => {
-           pU.expire(Date.now()), eU()
-         }), Math.max(0, UU - Date.now()));
-         return () => {
-           clearTimeout(jU)
-         }
-       })), (0, nU.useMemo)((() => null === UU ? null : {
-         state: UU,
-         send: (UU, jU, nU) => {
-           const FU = pU.send(UU, jU, null !== nU && void 0 !== nU ? nU : null);
- ... (8 more removed lines; see GitHub link above)
+       const ee = Ze(),
+         Pe = function() {
+           const [ee, Pe] = (0, Me.useState)(de);
+           return (0, Me.useEffect)((() => {
+             const ee = () => {
+               Pe(de)
+             };
+             return Ve.add(ee), ee(), () => {
+               Ve.delete(ee)
+             }
+           }), []), ee
+         }(),
+         Ne = (0, He.j)(),
+         qe = (0, Re.b)(),
+         {
+           isUiHidden: ye
+ ... (2 more added lines; see GitHub link above)
```

#### 282. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L6743-L6754` → after: `L14283-L14310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR14283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L14283-L14310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L14283-L14310) · [Before (L6743-L6754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L6743-L6754)

```diff
-       const [UU, jU] = (0, nU.useState)(new Map);
-       return {
-         get: jU => UU.get(jU),
-         hold: (0, nU.useCallback)(((UU, eU, nU) => {
-           jU((jU => new Map(jU).set(UU, eU))), nU.then((() => {
-             jU((jU => {
-               const eU = new Map(jU);
-               return eU.delete(UU), eU
-             }))
-           }))
-         }), [])
-       }
+       const ee = Fe(),
+         Pe = function() {
+           const {
+             isTouchScreen: ee,
+             menuStack: Pe
+           } = (0, Qe.m)(["isTouchScreen", "menuStack"]);
+           return !ee && (0, xe.g)(Pe) && !(0, xe.j)(Pe, qe.k.SHOP) && !(0, xe.j)(Pe, qe.k.WORLD_CODE)
+         }(),
+         {
+           crosshairGameView: Ne
+         } = (0, Qe.m)(["crosshairGameView"]);
+       return null === ee || !Pe || Ne ? null : (0, Xe.jsx)("div", {
+         className: "MatchReplayMenuRow",
+         children: (0, Xe.jsx)(je, {
+           offer: ee,
+           close: () => {
+ ... (12 more added lines; see GitHub link above)
```

#### 283. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L6774-L6778` → after: `L14315-L14316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR14315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L14315-L14316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L14315-L14316) · [Before (L6774-L6778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L6774-L6778)

```diff
-         loading: jU,
-         schematics: eU,
-         onSchematicPicked: nU,
-         selectedSchematicIdList: FU = [],
-         disableAutoExport: TU
+         offer: Pe,
+         close: Ne
```

#### 284. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L6782-L6794` → after: `L14320-L14337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR14320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L14320-L14337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L14320-L14337) · [Before (L6782-L6794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L6782-L6794)

```diff
-       } = (0, OU.P)();
-       return (0, uU.jsxs)("div", {
-         className: "SchematicList",
-         children: [jU && (0, uU.jsx)(pU.e, {}), !jU && 0 === eU.length && (0, uU.jsx)("div", {
-           className: "NoSchematicsText",
-           children: wU("worldBuilder:noSavedSchematic")
-         }), !jU && eU.map((UU => (0, uU.jsx)(KU.e, {
-           source: {
-             type: "schematic",
-             schematic: UU
-           },
-           gameWidth: "25%",
-           useLongRatio: !0,
+       } = (0, se.D)();
+       return (0, Xe.jsxs)(Ye.e, {
+         level: 2,
+         surface: "hud",
+         className: "MatchReplayCard",
+         children: [null !== Pe.play && (0, Xe.jsxs)("div", {
+           className: "MatchReplayCardText",
+           children: [(0, Xe.jsx)("div", {
+             className: "MatchReplayCardTitle SmallTextBold",
+             children: Me("postMatch:playOfTheGame", {
+               name: Pe.play.name
+             })
+           }), (0, Xe.jsx)("div", {
+             className: "MatchReplayCardPlay SmallTextLight",
+             children: ue(Pe.play, Me)
+           })]
+ ... (2 more added lines; see GitHub link above)
```

#### 285. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L6796` → after: `L14339-L14340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR14339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L14339-L14340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L14339-L14340) · [Before (L6796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L6796)

```diff
-             nU(UU)
+             var ee, Ne;
+             (0, Le.k)(Pe.key, null !== (ee = null === (Ne = Pe.play) || void 0 === Ne ? void 0 : Ne.playerEntityId) && void 0 !== ee ? ee : null).catch(me.f)
```

#### 286. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L6798-L6805` → after: `L14342-L14353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR14342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L14342-L14353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L14342-L14353) · [Before (L6798-L6805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L6798-L6805)

```diff
-           isSelected: FU.includes(UU.schematicId),
-           hideCcu: !0,
-           hideFavourites: !0,
-           showPublishedChip: !0,
-           hideUnpublishedChip: !0,
-           disabled: UU.isAutoExported && TU,
-           disabledReason: "worldBuilder:autoExportDisabled"
-         }, UU.schematicId)))]
+           analyticsClick: {
+             id: "post_match.watch_replay"
+           },
+           touchPressOn: "pointerup",
+           children: [(0, Xe.jsx)(le.b, {
+             name: "play"
+           }), " ", null !== Pe.play ? Me("postMatch:watch") : Me("postMatch:watchMatch")]
+         }), void 0 !== Ne && (0, Xe.jsx)(te.l, {
+           className: "MatchReplayCardClose",
+           onClick: Ne,
+           touchPressOn: "pointerup"
+         })]
```

#### 287. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L6811-L6813` → after: `L14375-L14377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR14375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L14375-L14377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L14375-L14377) · [Before (L6811-L6813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L6811-L6813)

```diff
-         ownedSchematics: jU,
-         currentWorldSchematicId: eU,
-         onClose: FU
+         onRenamed: Ne,
+         passEscape: Le = !1,
+         autoFocus: me = !1
```

#### 288. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L6817-L6839` → after: `L14381-L14423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR14381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L14381-L14423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L14381-L14423) · [Before (L6817-L6839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L6817-L6839)

```diff
-       } = (0, OU.P)(), [KU, lU] = (0, nU.useState)(null);
-       return (0, uU.jsxs)("div", {
-         className: "SchematicListWindow",
-         children: [null === KU && (0, uU.jsxs)(uU.Fragment, {
-           children: [(0, uU.jsx)(qU.c, {
-             role: "heading",
-             "aria-level": 1,
-             children: pU("worldBuilder:schematicList")
-           }), (0, uU.jsxs)("div", {
-             className: "SchematicPopupBody",
-             children: [(0, uU.jsx)("h2", {
-               className: "SchematicPopupSubtitle",
-               children: pU("worldBuilder:clickSchematicForOptions")
-             }), (0, uU.jsx)(wU.c, {
-               level: 2,
-               className: "SchematicPopupSchematicListContainer",
- ... (7 more removed lines; see GitHub link above)
+       } = (0, ye.D)(), {
+         userContext: ue
+       } = (0, le.d)(), [He, Xe] = (0, Me.useState)(null !== (Pe = ue.getPlayerName()) && void 0 !== Pe ? Pe : ""), [de, Ve] = (0, Me.useState)(null), [Fe, Se] = (0, Me.useState)(!1), Ze = (0, Me.useRef)(null), je = (0, Me.useRef)(Ne);
+       je.current = Ne;
+       const Ke = (0, Me.useRef)(!0);
+ 
+       function ze(ee) {
+         ee !== He && ((0, qe.m)(ee) ? (ee = (0, qe.o)(ee), Ve(he("homePage:nameCharacters"))) : Ve(null), Ze.current && (Ze.current.value = ee), Xe(ee))
+       }
+       return (0, Me.useEffect)((() => (Ke.current = !0, () => {
+         Ke.current = !1
+       })), []), (0, Me.useEffect)((() => {
+         var ee;
+         Xe(null !== (ee = ue.getPlayerName()) && void 0 !== ee ? ee : "")
+       }), [ue]), (0, Me.useEffect)((() => {
+         var ee;
+ ... (27 more added lines; see GitHub link above)
```

#### 289. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L6843-L6851` → after: `L14445-L14447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR14445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L14445-L14447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L14445-L14447) · [Before (L6843-L6851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L6843-L6851)

```diff
-         }), null !== KU && (0, uU.jsx)(TU.j, {
-           schematic: KU,
-           inSourceWorld: KU.schematicId === eU,
-           onSchematicUpdate: UU => {
-             lU(UU)
-           },
-           onClose: () => {
-             lU(null), FU()
-           }
+         }), de && (0, Re.jsx)("div", {
+           className: "ChooseAccNameError",
+           children: de
```

#### 290. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L6858-L6860` → after: `L14479-L14484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR14479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L14479-L14484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L14479-L14484) · [Before (L6858-L6860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L6858-L6860)

```diff
-         ownedSchematics: jU,
-         currentWorldSchematicId: eU,
-         onClose: nU
+         title: qe,
+         buttonText: Re,
+         onClick: Le,
+         analyticsClick: me,
+         touchPressOn: he,
+         compact: ue = !1
```

#### 291. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L6862-L6866` → after: `L14486-L14489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR14486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L14486-L14489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L14486-L14489) · [Before (L6862-L6866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L6862-L6866)

```diff
-       FU.NotificationProvider.showCustomPopup({
-         body: UU => (0, uU.jsx)(lU, {
-           ownedSchematics: jU,
-           currentWorldSchematicId: eU,
-           onClose: UU
+       return (0, Qe.jsxs)(Me.e, {
+         level: 2,
+         className: ye()("ShopHyperOffer", {
+           Compact: ue
```

#### 292. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L6868-L6870` → after: `L14491-L14508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR14491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L14491-L14508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L14491-L14508) · [Before (L6868-L6870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L6868-L6870)

```diff
-         middleScreenPopupClassName: "SchematicPopup",
-         onClose: nU,
-         unlockPointerKey: "schematicListPopup"
+         "data-pad-focusable": !0,
+         ...(0, Ye.getAnalyticsClickAttributes)(me),
+         ...he ? (0, te.h)(Le, he) : {
+           onClick: Le
+         },
+         children: [(0, Qe.jsx)(le.b, {
+           className: "ShopHyperOfferLogo"
+         }), (0, Qe.jsx)("div", {
+           className: "ShopHyperOfferTitle",
+           children: (0, Qe.jsx)(se.b, {
+             text: null !== (Pe = xe(qe)) && void 0 !== Pe ? Pe : ""
+           })
+         }), !ue && void 0 !== Re && (0, Qe.jsx)("div", {
+           className: "ShopHyperOfferButton",
+           children: (0, Qe.jsx)(se.b, {
+             text: null !== (Ne = xe(Re)) && void 0 !== Ne ? Ne : ""
+ ... (2 more added lines; see GitHub link above)
```

#### 293. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L6874` → after: `L14512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR14512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L14512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L14512) · [Before (L6874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L6874)

```diff
-   39120: (UU, jU, eU) => {
+   38726: (ee, Pe, Ne) => {
```

#### 294. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L6876-L6879` → after: `L14514-L14515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR14514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L14514-L14515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L14514-L14515) · [Before (L6876-L6879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L6876-L6879)

```diff
-       d: () => SU,
-       g: () => RU,
-       j: () => LU,
-       k: () => JU
+       c: () => xe,
+       f: () => Qe
```

#### 295. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L6881-L6891` → after: `L14517-L14523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR14517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L14517-L14523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L14517-L14523) · [Before (L6881-L6891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L6881-L6891)

```diff
-     var nU = eU(1406),
-       FU = eU.n(nU),
-       OU = eU(70),
-       pU = eU(91),
-       KU = eU(1868),
-       TU = eU(1979),
-       wU = eU(1863),
-       qU = eU(1637),
-       uU = eU(1527),
-       AU = eU(39122),
-       lU = eU(1435);
+     var Me = Ne(1535),
+       qe = Ne(99),
+       ye = Ne(7303),
+       Ye = Ne(1458),
+       te = Ne(1974),
+       le = Ne(1874),
+       se = Ne(1411);
```

#### 296. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L6894-L6901` → after: `L14526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR14526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L14526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L14526) · [Before (L6894-L6901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L6894-L6901)

```diff
-       const [jU, eU] = (0, OU.useState)((() => (0, AU.m)(UU)));
-       return (0, OU.useEffect)((() => (eU((0, AU.m)(UU)), (0, AU.I)((() => {
-         eU((0, AU.m)(UU))
-       })))), [UU]), jU
-     }
- 
-     function WU(UU, jU) {
-       "function" === typeof UU ? UU(jU) : UU && (UU.current = jU)
+       return qe.featureFlags.useLogin && (null !== ee.loggedInInfo || ee.isLoggedIn())
```

#### 297. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L6906-L6908` → after: `L14531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR14531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L14531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L14531) · [Before (L6906-L6908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L6906-L6908)

```diff
-         tutorial: jU,
-         step: eU,
-         enabled: nU = !0
+         className: Pe
```

#### 298. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L6910-L6917` → after: `L14533-L14550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR14533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L14533-L14550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L14533-L14550) · [Before (L6910-L6917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L6910-L6917)

```diff
-       const FU = JU(jU);
-       return nU && FU === eU
-     }
- 
-     function zU(UU, jU) {
-       const eU = (0, AU.n)(UU),
-         nU = eU.indexOf(jU);
-       return !eU.slice(nU + 1).some((jU => (0, AU.v)(UU, jU)))
+       const {
+         t: Ne
+       } = (0, Me.D)(), {
+         userContext: qe
+       } = (0, Ye.d)();
+       return Qe(qe) ? (0, se.jsxs)(te.R, {
+         onClick: () => {
+           (0, ye.f)(qe.whamm)
+         },
+         analyticsClick: {
+           id: "auth.sign_out",
+           value: qe.type
+         },
+         className: Pe,
+         children: [(0, se.jsx)(le.b, {
+           name: "right-from-bracket"
+ ... (2 more added lines; see GitHub link above)
```

#### 299. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L6920` → after: `L14596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR14596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L14596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L14596) · [Before (L6920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L6920)

```diff
-     function fU(UU, jU, eU, nU) {
+     function he(ee) {
```

#### 300. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L6922-L6925` → after: `L14598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR14598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L14598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L14598) · [Before (L6922-L6925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L6922-L6925)

```diff
-         tutorial: FU,
-         step: OU,
-         waitForClick: pU = !1,
-         onPrevious: KU
+         platform: Pe
```

#### 301. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L6927-L6935` → after: `L14600-L14611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR14600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L14600-L14611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L14600-L14611) · [Before (L6927-L6935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L6927-L6935)

```diff
-       const TU = jU && (0, AU.s)(FU, OU),
-         wU = jU && !zU(FU, OU),
-         uU = pU ? nU : eU;
-       let lU = null;
-       TU ? lU = () => {
-         null === KU || void 0 === KU || KU(), (0, AU.q)(FU, OU)
-       } : wU && (lU = () => {
-         (0, AU.j)(FU)
-       }), (0, qU.r)("popup", null !== uU && void 0 !== uU ? uU : eU, lU, jU && null !== uU, null, TU ? void 0 : "controller:menusSkipTutorial")
+       const Ne = "youtube" === Pe;
+       return (0, Le.jsxs)("span", {
+         className: qe()("PlayerProfileSocialLinkIcon", {
+           PlayerProfileSocialLinkIconYoutube: Ne
+         }),
+         children: [Ne && (0, Le.jsx)(xe.c, {
+           variant: "white"
+         }), !Ne && (0, Le.jsx)(te.b, {
+           name: me[Pe].icon,
+           kit: "brands"
+         })]
+       })
```

#### 302. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L6940-L6944` → after: `L14616-L14620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR14616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L14616-L14620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L14616-L14620) · [Before (L6940-L6944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L6940-L6944)

```diff
-         tutorial: jU,
-         step: eU,
-         text: nU,
-         waitForClick: FU = !1,
-         onPrevious: OU
+         platform: Pe,
+         link: Ne,
+         editable: Me,
+         userContext: qe,
+         onLinksUpdated: xe
```

#### 303. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L6948-L6971` → after: `L14624-L14687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR14624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L14624-L14687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L14624-L14687) · [Before (L6948-L6971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L6948-L6971)

```diff
-       } = (0, uU.P)(), KU = zU(jU, eU);
-       return (0, lU.jsxs)(lU.Fragment, {
-         children: [(0, lU.jsx)("div", {
-           className: "TutorialStepText",
-           children: nU
-         }), (0, lU.jsxs)("div", {
-           className: "TutorialStepButtons",
-           children: [(0, AU.s)(jU, eU) && (0, lU.jsx)(TU.i, {
-             className: "TutorialStepButton",
-             onClick: () => {
-               null === OU || void 0 === OU || OU(), (0, AU.q)(jU, eU)
-             },
-             children: pU("tutorial:back")
-           }), !FU && (0, lU.jsx)(TU.f, {
-             className: "TutorialStepButton",
-             onClick: () => {
- ... (8 more removed lines; see GitHub link above)
+       } = (0, Ye.D)(), He = me[Pe];
+       if (!Ne && !Me) return null;
+ 
+       function Xe() {
+         var ee;
+         if (!qe || !xe) return;
+         Qe.NotificationProvider.showInputPopup({
+           title: "homePage:profileSocialLinkEditTitle",
+           textOpts: {
+             title: {
+               platform: He.name
+             }
+           },
+           prefixText: ye.w[Pe],
+           placeholderText: "playBloxd",
+           initialValue: null !== (ee = null === Ne || void 0 === Ne ? void 0 : Ne.handle) && void 0 !== ee ? ee : "",
+ ... (48 more added lines; see GitHub link above)
```

#### 304. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L6973` → after: `L14689-L14722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR14689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L14689-L14722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L14689-L14722) · [Before (L6973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L6973)

```diff
-             children: pU("tutorial:skip")
+             children: (0, Le.jsx)(te.b, {
+               name: "pen-to-square"
+             })
+           }), !Me && (0, Le.jsx)("span", {
+             className: "PlayerProfileSocialLinkArrow",
+             children: (0, Le.jsx)(te.b, {
+               name: "arrow-up-right-from-square"
+             })
+           })]
+         })
+       }
+       return (0, Le.jsxs)(Re.e, {
+         as: "button",
+         level: 3,
+         interactive: !0,
+         type: "button",
+ ... (18 more added lines; see GitHub link above)
```

#### 305. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L6982-L6983` → after: `L14737-L14740`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR14737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L14737-L14740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L14737-L14740) · [Before (L6982-L6983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L6982-L6983)

```diff
-         rect: jU,
-         margin: eU
+         socialLinks: Pe,
+         editable: Ne = !1,
+         userContext: Me,
+         onLinksUpdated: qe
```

#### 306. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L6985-L7022` → after: `L14742-L14756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR14742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L14742-L14756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L14742-L14756) · [Before (L6985-L7022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L6985-L7022)

```diff
-       const nU = Math.max(0, jU.top - eU),
-         FU = jU.bottom + eU,
-         OU = Math.max(0, jU.left - eU),
-         pU = jU.right + eU;
-       return (0, lU.jsxs)(lU.Fragment, {
-         children: [(0, lU.jsx)("div", {
-           className: "TutorialSpotlightBackdrop",
-           style: {
-             top: 0,
-             left: 0,
-             right: 0,
-             height: nU
-           }
-         }), (0, lU.jsx)("div", {
-           className: "TutorialSpotlightBackdrop",
-           style: {
- ... (22 more removed lines; see GitHub link above)
+       if (!Ne && 0 === Pe.length) return null;
+       const Ye = new Map(Pe.map((ee => [ee.platform, ee]))),
+         te = Ne ? ye.s : Pe.map((ee => ee.platform));
+       return (0, Le.jsx)("div", {
+         className: "PlayerProfileSocialLinks",
+         children: (0, Le.jsx)("div", {
+           className: "PlayerProfileSocialLinksList",
+           children: te.map((ee => (0, Le.jsx)(ue, {
+             platform: ee,
+             link: Ye.get(ee),
+             editable: Ne,
+             userContext: Me,
+             onLinksUpdated: qe
+           }, ee)))
+         })
```

#### 307. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L7028-L7034` → after: `L14768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR14768) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L14768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L14768) · [Before (L7028-L7034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L7028-L7034)

```diff
-         target: jU,
-         placement: eU,
-         boxRef: nU,
-         className: TU,
-         spotlight: qU = !0,
-         spotlightMargin: uU = HU,
-         children: AU
+         title: Pe
```

#### 308. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L7036-L7102` → after: `L14770-L14789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR14770) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L14770-L14789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L14770-L14789) · [Before (L7036-L7102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L7036-L7102)

```diff
-       const {
-         getArrowProps: JU,
-         getTooltipProps: WU,
-         setTooltipRef: aU,
-         setTriggerRef: zU,
-         update: fU
-       } = (0, KU.b)({
-         placement: eU,
-         trigger: null,
-         visible: !0,
-         interactive: !0,
-         closeOnOutsideClick: !1,
-         offset: [0, uU]
-       });
-       (0, OU.useLayoutEffect)((() => {
-         zU(jU)
- ... (51 more removed lines; see GitHub link above)
+       return (0, Me.jsx)("h2", {
+         className: "StoreSectionDivider",
+         children: (0, Me.jsx)("span", {
+           className: "StoreSectionDividerTitle",
+           children: Pe
+         })
+       })
+     }
+   },
+   38367: (ee, Pe, Ne) => {
+     Ne.r(Pe), Ne.d(Pe, {
+       prefetchStoreOffers: () => Ye
+     });
+     var Me = Ne(23),
+       qe = Ne(4720),
+       ye = Ne(10087);
+ ... (4 more added lines; see GitHub link above)
```

#### 309. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L7104` → after: `L14791-L14800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR14791) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L14791-L14800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L14791-L14800) · [Before (L7104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L7104)

```diff
-     const LU = (0, OU.forwardRef)((function(UU, jU) {
+   },
+   38944: (ee, Pe, Ne) => {
+     Ne.d(Pe, {
+       e: () => Ye
+     });
+     var Me = Ne(1373),
+       qe = Ne.n(Me),
+       ye = Ne(1411);
+ 
+     function Ye(ee) {
```

#### 310. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L7106-L7108` → after: `L14802-L14803`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR14802) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L14802-L14803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L14802-L14803) · [Before (L7106-L7108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L7106-L7108)

```diff
-         placement: eU = "right",
-         children: nU,
-         ...FU
+         owned: Pe,
+         total: Ne
```

#### 311. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L7110-L7125` → after: `L14805-L14811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR14805) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L14805-L14811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L14805-L14811) · [Before (L7110-L7125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L7110-L7125)

```diff
-       const pU = aU(FU),
-         KU = (0, OU.useRef)(null),
-         TU = (0, OU.useRef)(null);
-       fU(FU, pU, KU, TU);
-       const [wU, qU] = (0, OU.useState)(null), uU = nU.ref, AU = (0, OU.useCallback)((UU => {
-         TU.current = UU, qU(UU), WU(jU, UU), WU(uU, UU)
-       }), [jU, uU]);
-       return (0, lU.jsxs)(lU.Fragment, {
-         children: [(0, OU.cloneElement)(nU, {
-           ref: AU
-         }), pU && (0, lU.jsx)(RU, {
-           target: wU,
-           placement: eU,
-           boxRef: KU,
-           children: (0, lU.jsx)(tU, {
-             ...FU
+       return Ne <= 1 ? null : (0, ye.jsx)("span", {
+         className: "TierPips",
+         children: Array.from({
+           length: Ne
+         }, ((ee, Ne) => (0, ye.jsx)("span", {
+           className: qe()("TierPip", {
+             Filled: Ne < Pe
```

#### 312. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L7127` → after: `L14813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR14813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L14813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L14813) · [Before (L7127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L7127)

```diff
-         })]
+         }, Ne)))
```

#### 313. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L7146` → after: `L14817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR14817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L14817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L14817) · [Before (L7146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L7146)

```diff
-   42598: (UU, jU, eU) => {
+   39101: (ee, Pe, Ne) => {
```

#### 314. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L7150-L7152` → after: `L14821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR14821) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L14821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L14821) · [Before (L7150-L7152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L7150-L7152)

```diff
-     var nU = eU(2723),
-       FU = eU(2719),
-       OU = eU(2690);
+     var Me = Ne(64);
```

#### 315. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L7154-L7164` → after: `L14823-L14830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR14823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L14823-L14830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L14823-L14830) · [Before (L7154-L7164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L7154-L7164)

```diff
-     function pU() {
-       var UU, jU;
-       const eU = null === (UU = FU.e.get("shopInfo")) || void 0 === UU || null === (jU = UU[nU.p]) || void 0 === jU ? void 0 : jU.items[nU.t];
-       !eU || eU.hidden ? OU.gameBridge.send("sendChatMessage", {
-         DK: "//export",
-         channelName: null
-       }) : OU.gameBridge.send("buyShopItem", {
-         categoryKey: nU.p,
-         itemKey: nU.t,
-         userInput: ""
-       })
+     function qe(ee, Pe) {
+       (0, Me.useLayoutEffect)((() => {
+         if (!Pe) return;
+         const Ne = document.documentElement.classList;
+         return Ne.add(ee), () => {
+           Ne.remove(ee)
+         }
+       }), [ee, Pe])
```
