# Changed — Bundle Modifications Report (Part 018 / 093)

- **Updated at**: `2026-12-30T01:09 JST`
- **Part**: `18 / 93` (**300** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 017](part-017.md) · [Part 019 →](part-019.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/217.js` (vulf6.a745cd61 → vzkonn.8dead62b · continued)

- **File**: `bundles/bloxd.io/chunks/js/217.js` (41 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0)

#### 12. `bundles/bloxd.io/chunks/js/217.js` (Changed code · before: `L499-L506` → after: `L131-L133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0R131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0) · [After (L131-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/217.js#L131-L133) · [Before (L499-L506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/217.js#L499-L506)

```diff
-           return "invalid_enum_value" === fZ.code ? {
-             message: null !== yZ && void 0 !== yZ ? yZ : sZ.defaultError
-           } : "undefined" === typeof sZ.data ? {
-             message: null !== (GZ = null !== yZ && void 0 !== yZ ? yZ : aZ) && void 0 !== GZ ? GZ : sZ.defaultError
-           } : "invalid_type" !== fZ.code ? {
-             message: sZ.defaultError
-           } : {
-             message: null !== (pZ = null !== yZ && void 0 !== yZ ? yZ : QZ) && void 0 !== pZ ? pZ : sZ.defaultError
+           return {
+             id: Bh,
+             displayPrice: xh.g.formatPrice(Vh, bh)
```

#### 13. `bundles/bloxd.io/chunks/js/217.js` (Changed code · before: `L508-L514` → after: `L135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0R135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0) · [After (L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/217.js#L135) · [Before (L508-L514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/217.js#L508-L514)

```diff
-         },
-         description: sZ
-       }
-     }
-     class UZ {
-       constructor(ZZ) {
-         this.spa = this.safeParseAsync, this._def = ZZ, this.parse = this.parse.bind(this), this.safeParse = this.safeParse.bind(this), this.parseAsync = this.parseAsync.bind(this), this.safeParseAsync = this.safeParseAsync.bind(this), this.spa = this.spa.bind(this), this.refine  … [truncated]
+         }))
```

#### 14. `bundles/bloxd.io/chunks/js/217.js` (Changed code · before: `L516-L517` → after: `L137-L138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0R137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0) · [After (L137-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/217.js#L137-L138) · [Before (L516-L517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/217.js#L516-L517)

```diff
-       get description() {
-         return this._def.description
+       async getEntitlements() {
+         return (await (0, mh.e)("getEntitlements", this.discordSdk.commands.getEntitlements())).entitlements
```

#### 15. `bundles/bloxd.io/chunks/js/217.js` (Changed code · before: `L519-L520` → after: `L140-L143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0R140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0) · [After (L140-L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/217.js#L140-L143) · [Before (L519-L520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/217.js#L519-L520)

```diff
-       _getType(ZZ) {
-         return KZ(ZZ.data)
+       startPurchase(hh) {
+         return (0, mh.e)("startPurchase", this.discordSdk.commands.startPurchase({
+           sku_id: hh
+         }))
```

#### 16. `bundles/bloxd.io/chunks/js/217.js` (Changed code · before: `L522-L529` → after: `L145-L155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0R145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0) · [After (L145-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/217.js#L145-L155) · [Before (L522-L529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/217.js#L522-L529)

```diff
-       _getOrReturnCtx(ZZ, fZ) {
-         return fZ || {
-           common: ZZ.parent.common,
-           data: ZZ.data,
-           parsedType: KZ(ZZ.data),
-           schemaErrorMap: this._def.errorMap,
-           path: ZZ.path,
-           parent: ZZ.parent
+       async onEntitlementCreated(hh) {
+         const bh = bh => {
+           let {
+             entitlement: Bh
+           } = bh;
+           hh(Bh)
+         };
+         return await (0, mh.e)("subscribe", this.discordSdk.subscribe("ENTITLEMENT_CREATE", bh)), () => {
+           (0, mh.e)("unsubscribe", this.discordSdk.unsubscribe("ENTITLEMENT_CREATE", bh)).catch((hh => {
+             console.error("Billing: unsubscribing from Discord's ENTITLEMENT_CREATE failed:", hh)
+           }))
```

#### 17. `bundles/bloxd.io/chunks/js/217.js` (Changed code · before: `L532-L542` → after: `L158-L202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0R158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0) · [After (L158-L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/217.js#L158-L202) · [Before (L532-L542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/217.js#L532-L542)

```diff
-       _processInputParams(ZZ) {
-         return {
-           status: new JZ,
-           ctx: {
-             common: ZZ.parent.common,
-             data: ZZ.data,
-             parsedType: KZ(ZZ.data),
-             schemaErrorMap: this._def.errorMap,
-             path: ZZ.path,
-             parent: ZZ.parent
-           }
+     }
+     var lh = function(hh) {
+         return hh.APPLICATION_COMMANDS = "applications.commands", hh.IDENTIFY = "identify", hh.GUILDS = "guilds", hh.READ_DM_CHANNELS = "dm_channels.read", hh.WRITE_ACTIVITIES = "rpc.activities.write", hh
+       }(lh || {}),
+       Ch = function(hh) {
+         return hh[hh.PLAYING = 0] = "PLAYING", hh
+       }(Ch || {});
+     class ih {
+       constructor(hh) {
+         this.discordSdk = hh, this.guildNameCache = {}, this.startTime = Date.now(), this.cachedAccessToken = null, this.activityUpdateId = 0, this.authenticatedAccessToken = null, this.presence = null, this.participants = new Kh((async () => {
+           const {
+             participants: hh
+           } = await (0, mh.e)("getActivityInstanceConnectedParticipants", this.discordSdk.commands.getActivityInstanceConnectedParticipants());
+           return hh.length
+         }), (hh => (0, mh.e)("subscribe", this.discordSdk.subscribe("ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE", (bh => {
+           let {
+ ... (29 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/217.js` (Changed code · before: `L545-L565` → after: `L205-L236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0R205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0) · [After (L205-L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/217.js#L205-L236) · [Before (L545-L565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/217.js#L545-L565)

```diff
-       _parseSync(ZZ) {
-         const fZ = this._parse(ZZ);
-         if (eZ(fZ)) throw new Error("Synchronous parse encountered promise.");
-         return fZ
-       }
-       _parseAsync(ZZ) {
-         const fZ = this._parse(ZZ);
-         return Promise.resolve(fZ)
-       }
-       parse(ZZ, fZ) {
-         const QZ = this.safeParse(ZZ, fZ);
-         if (QZ.success) return QZ.data;
-         throw QZ.error
-       }
-       safeParse(ZZ, fZ) {
-         var QZ;
- ... (5 more removed lines; see GitHub link above)
+       async updateActivityDescription(hh) {
+         const bh = ++this.activityUpdateId,
+           {
+             primary: Bh,
+             secondary: xh
+           } = "homePage" === hh ? {
+             primary: "Chilling in the Main Menu",
+             secondary: void 0
+           } : await fh();
+         var Vh, kh;
+         bh === this.activityUpdateId && (this.presence = {
+           details: Bh,
+           state: xh,
+           partyCap: (Vh = "homePage" === hh, kh = (0, vh.h)((0, vh.c)()), Vh || kh ? Xh.e : null)
+         }, await this.sendPresence())
+       }
+ ... (16 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/217.js` (Changed code · before: `L567-L590` → after: `L238-L239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0R238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0) · [After (L238-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/217.js#L238-L239) · [Before (L567-L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/217.js#L567-L590)

```diff
-             path: (null === fZ || void 0 === fZ ? void 0 : fZ.path) || [],
-             schemaErrorMap: this._def.errorMap,
-             parent: null,
-             data: ZZ,
-             parsedType: KZ(ZZ)
-           },
-           sZ = this._parseSync({
-             data: ZZ,
-             path: aZ.path,
-             parent: aZ
-           });
-         return HZ(aZ, sZ)
-       }
-       async parseAsync(ZZ, fZ) {
-         const QZ = await this.safeParseAsync(ZZ, fZ);
-         if (QZ.success) return QZ.data;
- ... (8 more removed lines; see GitHub link above)
+             timestamps: {
+               start: this.startTime
```

#### 20. `bundles/bloxd.io/chunks/js/217.js` (Changed code · before: `L592-L663` → after: `L241-L243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0R241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0) · [After (L241-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/217.js#L241-L243) · [Before (L592-L663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/217.js#L592-L663)

```diff
-             path: (null === fZ || void 0 === fZ ? void 0 : fZ.path) || [],
-             schemaErrorMap: this._def.errorMap,
-             parent: null,
-             data: ZZ,
-             parsedType: KZ(ZZ)
-           },
-           aZ = this._parse({
-             data: ZZ,
-             path: QZ.path,
-             parent: QZ
-           }),
-           sZ = await (eZ(aZ) ? aZ : Promise.resolve(aZ));
-         return HZ(QZ, sZ)
-       }
-       refine(ZZ, fZ) {
-         const QZ = ZZ => "string" === typeof fZ || "undefined" === typeof fZ ? {
- ... (56 more removed lines; see GitHub link above)
+             party: null === xh ? void 0 : {
+               size: xh
+             }
```

#### 21. `bundles/bloxd.io/chunks/js/217.js` (Changed code · before: `L665-L707` → after: `L245-L247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0R245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0) · [After (L245-L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/217.js#L245-L247) · [Before (L665-L707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/217.js#L665-L707)

```diff
-         })
-       }
-       default (ZZ) {
-         const fZ = "function" === typeof ZZ ? ZZ : () => ZZ;
-         return new Vf({
-           ...PZ(this._def),
-           innerType: this,
-           defaultValue: fZ,
-           typeName: xf.ZodDefault
-         })
-       }
-       brand() {
-         return new Ff({
-           typeName: xf.ZodBranded,
-           type: this,
-           ...PZ(this._def)
- ... (27 more removed lines; see GitHub link above)
+         })).catch((bh => {
+           console.error(`Failed to update Discord activity rich presence with description="${hh}":`, bh)
+         }))
```

#### 22. `bundles/bloxd.io/chunks/js/217.js` (Changed code · before: `L709-L822` → after: `L249-L251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0R249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0) · [After (L249-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/217.js#L249-L251) · [Before (L709-L822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/217.js#L709-L822)

```diff
-     }
-     const kZ = /^c[^\s-]{8,}$/i,
-       VZ = /^[0-9a-z]+$/,
-       DZ = /^[0-9A-HJKMNP-TV-Z]{26}$/,
-       YZ = /^[0-9a-fA-F]{8}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{12}$/i,
-       OZ = /^[a-z0-9_-]{21}$/i,
-       FZ = /^[-+]?P(?!$)(?:(?:[-+]?\d+Y)|(?:[-+]?\d+[.,]\d+Y$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:(?:[-+]?\d+W)|(?:[-+]?\d+[.,]\d+W$))?(?:(?:[-+]?\d+D)|(?:[-+]?\d+[.,]\d+D$))?(?:T(?=[\d+-])(?:(?:[-+]?\d+H)|(?:[-+]?\d+[.,]\d+H$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(? … [truncated]
-       TZ = /^(?!\.)(?!.*\.\.)([A-Z0-9_'+\-\.]*)[A-Z0-9_+-]@([A-Z0-9][A-Z0-9\-]*\.)+[A-Z]{2,}$/i;
-     let RZ;
-     const mZ = /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
-       lZ = /^(([a-f0-9]{1,4}:){7}|::([a-f0-9]{1,4}:){0,6}|([a-f0-9]{1,4}:){1}:([a-f0-9]{1,4}:){0,5}|([a-f0-9]{1,4}:){2}:([a-f0-9]{1,4}:){0,4}|([a-f0-9]{1,4}:){3}:([a-f0-9]{1,4}:){0,3}|([a-f0-9]{1,4}:){4}:([a-f0-9]{1,4}:){0,2}|([a-f0-9]{1,4}:){5}:([a-f0-9]{1,4}:){0,1})([a-f0-9]{1, … [truncated]
-       xZ = /^([0-9a-zA-Z+/]{4})*(([0-9a-zA-Z+/]{2}==)|([0-9a-zA-Z+/]{3}=))?$/,
-       wZ = "((\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-((0[13578]|1[02])-(0[1-9]|[12]\\d|3[01])|(0[469]|11)-(0[1-9]|[12]\\d|30)|(02)-(0[1-9]|1\\d|2[0-8])))",
-       jZ = new RegExp(`^${wZ}$`);
- 
-     function BZ(ZZ) {
- ... (98 more removed lines; see GitHub link above)
+       async invite(hh, bh) {
+         try {
+           return await (0, mh.e)("openInviteDialog", this.discordSdk.commands.openInviteDialog()), "dialog"
```

#### 23. `bundles/bloxd.io/chunks/js/217.js` (Changed code · before: `L824-L894` → after: `L253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0R253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0) · [After (L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/217.js#L253) · [Before (L824-L894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/217.js#L824-L894)

```diff
-           QZ = this._getOrReturnCtx(ZZ, QZ), nZ(QZ, {
-             validation: "url",
-             code: vZ.invalid_string,
-             message: sZ.message
-           }), fZ.WU()
-         } else if ("regex" === sZ.kind) {
-           sZ.regex.lastIndex = 0;
-           sZ.regex.test(ZZ.data) || (QZ = this._getOrReturnCtx(ZZ, QZ), nZ(QZ, {
-             validation: "regex",
-             code: vZ.invalid_string,
-             message: sZ.message
-           }), fZ.WU())
-         } else if ("trim" === sZ.kind) ZZ.data = ZZ.data.trim();
-         else if ("includes" === sZ.kind) ZZ.data.includes(sZ.value, sZ.position) || (QZ = this._getOrReturnCtx(ZZ, QZ), nZ(QZ, {
-           code: vZ.invalid_string,
-           validation: {
- ... (55 more removed lines; see GitHub link above)
+           console.log("Discord's invite dialog didn't open, so sharing a link instead:", xh)
```

#### 24. `bundles/bloxd.io/chunks/js/217.js` (Changed code · before: `L897-L1157` → after: `L263-L264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0R263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0) · [After (L263-L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/217.js#L263-L264) · [Before (L897-L1157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/217.js#L897-L1157)

```diff
-       _regex(ZZ, fZ, QZ) {
-         return this.refinement((fZ => ZZ.test(fZ)), {
-           validation: fZ,
-           code: vZ.invalid_string,
-           ...dZ.errToObj(QZ)
-         })
-       }
-       _addCheck(ZZ) {
-         return new Qf({
-           ...this._def,
-           checks: [...this._def.checks, ZZ]
-         })
-       }
-       email(ZZ) {
-         return this._addCheck({
-           kind: "email",
- ... (245 more removed lines; see GitHub link above)
+       getLaunchCustomId() {
+         return this.discordSdk.customId
```

#### 25. `bundles/bloxd.io/chunks/js/217.js` (Changed code · before: `L1159-L1167` → after: `L266-L281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0R266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0) · [After (L266-L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/217.js#L266-L281) · [Before (L1159-L1167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/217.js#L1159-L1167)

```diff
-       _parse(ZZ) {
-         this._def.coerce && (ZZ.data = Number(ZZ.data));
-         if (this._getType(ZZ) !== CZ.number) {
-           const fZ = this._getOrReturnCtx(ZZ);
-           return nZ(fZ, {
-             code: vZ.invalid_type,
-             expected: CZ.number,
-             received: fZ.parsedType
-           }), cZ
+       getCurrentChannelType() {
+         const {
+           channelId: hh,
+           guildId: bh
+         } = this.getCurrentChannelAndGuild();
+         return null !== bh ? Vh.e.GUILD : null !== hh ? Vh.e.DM : null
+       }
+       getRequiredScopeForCurrentChannel() {
+         const hh = this.getCurrentChannelType(),
+           bh = [lh.APPLICATION_COMMANDS, lh.IDENTIFY, lh.GUILDS, lh.WRITE_ACTIVITIES];
+         switch (hh) {
+           case Vh.e.DM:
+           case Vh.e.GUILD:
+             return [...bh];
+           default:
+             throw new Error(`Unknown Discord channel type: ${hh}`)
```

#### 26. `bundles/bloxd.io/chunks/js/217.js` (Changed code · before: `L1169-L1203` → after: `L283-L288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0R283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0) · [After (L283-L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/217.js#L283-L288) · [Before (L1169-L1203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/217.js#L1169-L1203)

```diff
-         let fZ;
-         const QZ = new JZ;
-         for (const aZ of this._def.checks)
-           if ("int" === aZ.kind) rZ.isInteger(ZZ.data) || (fZ = this._getOrReturnCtx(ZZ, fZ), nZ(fZ, {
-             code: vZ.invalid_type,
-             expected: "integer",
-             received: "float",
-             message: aZ.message
-           }), QZ.WU());
-           else if ("min" === aZ.kind) {
-           (aZ.inclusive ? ZZ.data < aZ.value : ZZ.data <= aZ.value) && (fZ = this._getOrReturnCtx(ZZ, fZ), nZ(fZ, {
-             code: vZ.too_small,
-             minimum: aZ.value,
-             type: "number",
-             inclusive: aZ.inclusive,
-             exact: !1,
- ... (19 more removed lines; see GitHub link above)
+       }
+       getCurrentChannelAndGuild() {
+         const {
+           channelId: hh,
+           guildId: bh
+         } = this.discordSdk;
```

#### 27. `bundles/bloxd.io/chunks/js/217.js` (Changed code · before: `L1205-L1206` → after: `L290-L291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0R290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0) · [After (L290-L291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/217.js#L290-L291) · [Before (L1205-L1206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/217.js#L1205-L1206)

```diff
-           status: QZ.value,
-           value: ZZ.data
+           channelId: null !== hh && void 0 !== hh ? hh : null,
+           guildId: null !== bh && void 0 !== bh ? bh : null
```

#### 28. `bundles/bloxd.io/chunks/js/217.js` (Changed code · before: `L1209-L1210` → after: `L294-L305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0R294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0) · [After (L294-L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/217.js#L294-L305) · [Before (L1209-L1210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/217.js#L1209-L1210)

```diff
-       gte(ZZ, fZ) {
-         return this.setLimit("min", ZZ, !0, dZ.toString(fZ))
+       async askDiscordUserForAuthorization() {
+         const hh = this.getRequiredScopeForCurrentChannel(),
+           {
+             code: bh
+           } = await (0, mh.e)("authorize", this.discordSdk.commands.authorize({
+             client_id: Rh.e.discordClientID,
+             response_type: "code",
+             state: "",
+             prompt: "none",
+             scope: hh
+           }));
+         return bh
```

#### 29. `bundles/bloxd.io/chunks/js/217.js` (Changed code · before: `L1212-L1213` → after: `L307-L308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0R307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0) · [After (L307-L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/217.js#L307-L308) · [Before (L1212-L1213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/217.js#L1212-L1213)

```diff
-       gt(ZZ, fZ) {
-         return this.setLimit("min", ZZ, !1, dZ.toString(fZ))
+       getCachedAccessToken() {
+         return this.cachedAccessToken
```

#### 30. `bundles/bloxd.io/chunks/js/217.js` (Changed code · before: `L1215-L1216` → after: `L310-L311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0R310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0) · [After (L310-L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/217.js#L310-L311) · [Before (L1215-L1216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/217.js#L1215-L1216)

```diff
-       lte(ZZ, fZ) {
-         return this.setLimit("max", ZZ, !0, dZ.toString(fZ))
+       setCachedAccessToken(hh) {
+         this.cachedAccessToken = hh
```

#### 31. `bundles/bloxd.io/chunks/js/217.js` (Changed code · before: `L1218-L1219` → after: `L313-L314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0R313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0) · [After (L313-L314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/217.js#L313-L314) · [Before (L1218-L1219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/217.js#L1218-L1219)

```diff
-       lt(ZZ, fZ) {
-         return this.setLimit("max", ZZ, !1, dZ.toString(fZ))
+       isAuthenticatedWith(hh) {
+         return this.authenticatedAccessToken === hh
```

#### 32. `bundles/bloxd.io/chunks/js/217.js` (Changed code · before: `L1221-L1230` → after: `L316-L323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0R316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0) · [After (L316-L323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/217.js#L316-L323) · [Before (L1221-L1230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/217.js#L1221-L1230)

```diff
-       setLimit(ZZ, fZ, QZ, aZ) {
-         return new sf({
-           ...this._def,
-           checks: [...this._def.checks, {
-             kind: ZZ,
-             value: fZ,
-             inclusive: QZ,
-             message: dZ.toString(aZ)
-           }]
-         })
+       setGuilds(hh) {
+         this.guildNameCache = Object.fromEntries(hh.map((hh => {
+           let {
+             id: bh,
+             name: Bh
+           } = hh;
+           return [bh, Bh]
+         })))
```

#### 33. `bundles/bloxd.io/chunks/js/217.js` (Changed code · before: `L1232-L1236` → after: `L325-L330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0R325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0) · [After (L325-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/217.js#L325-L330) · [Before (L1232-L1236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/217.js#L1232-L1236)

```diff
-       _addCheck(ZZ) {
-         return new sf({
-           ...this._def,
-           checks: [...this._def.checks, ZZ]
-         })
+       async authenticate(hh) {
+         await (0, mh.e)("authenticate", this.discordSdk.commands.authenticate({
+           access_token: hh
+         }));
+         const bh = null === this.authenticatedAccessToken;
+         this.authenticatedAccessToken = hh, bh && this.participants.start().then((() => this.sendPresence()))
```

#### 34. `bundles/bloxd.io/chunks/js/217.js` (Changed code · before: `L1238-L1242` → after: `L332-L340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0R332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0) · [After (L332-L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/217.js#L332-L340) · [Before (L1238-L1242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/217.js#L1238-L1242)

```diff
-       int(ZZ) {
-         return this._addCheck({
-           kind: "int",
-           message: dZ.toString(ZZ)
-         })
+       async getUserLocale() {
+         try {
+           const {
+             locale: hh
+           } = await (0, mh.e)("userSettingsGetLocale", this.discordSdk.commands.userSettingsGetLocale());
+           return hh
+         } catch (hh) {
+           return console.error("Failed to get user locale from Discord:", hh), null
+         }
```

#### 35. `bundles/bloxd.io/chunks/js/217.js` (Changed code · before: `L1244-L1250` → after: `L342-L345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0R342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0) · [After (L342-L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/217.js#L342-L345) · [Before (L1244-L1250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/217.js#L1244-L1250)

```diff
-       positive(ZZ) {
-         return this._addCheck({
-           kind: "min",
-           value: 0,
-           inclusive: !1,
-           message: dZ.toString(ZZ)
-         })
+       async getChannelName(hh) {
+         return (0, mh.e)("getChannel", this.discordSdk.commands.getChannel({
+           channel_id: hh
+         })).then((hh => hh.name)).catch((() => "Your Current Discord Chat"))
```

#### 36. `bundles/bloxd.io/chunks/js/217.js` (Changed code · before: `L1252-L1257` → after: `L347-L352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0R347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0) · [After (L347-L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/217.js#L347-L352) · [Before (L1252-L1257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/217.js#L1252-L1257)

```diff
-       negative(ZZ) {
-         return this._addCheck({
-           kind: "max",
-           value: 0,
-           inclusive: !1,
-           message: dZ.toString(ZZ)
+       async getDiscordContextFromChannelId(hh) {
+         const bh = await this.getChannelName(hh);
+         return Vh.m.from({
+           type: Vh.e.DM,
+           channelId: hh,
+           channelName: bh
```

#### 37. `bundles/bloxd.io/chunks/js/217.js` (Changed code · before: `L1260-L1265` → after: `L355-L360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0R355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0) · [After (L355-L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/217.js#L355-L360) · [Before (L1260-L1265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/217.js#L1260-L1265)

```diff
-       nonpositive(ZZ) {
-         return this._addCheck({
-           kind: "max",
-           value: 0,
-           inclusive: !0,
-           message: dZ.toString(ZZ)
+       getDiscordContextFromGuildId(hh) {
+         const bh = this.guildNameCache[hh];
+         return (0, kh.K)(bh) ? null : Vh.i.from({
+           type: Vh.e.GUILD,
+           guildId: hh,
+           guildName: bh
```

#### 38. `bundles/bloxd.io/chunks/js/217.js` (Changed code · before: `L1268-L1274` → after: `L363-L373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0R363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0) · [After (L363-L373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/217.js#L363-L373) · [Before (L1268-L1274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/217.js#L1268-L1274)

```diff
-       nonnegative(ZZ) {
-         return this._addCheck({
-           kind: "min",
-           value: 0,
-           inclusive: !0,
-           message: dZ.toString(ZZ)
-         })
+       async getCurrentDiscordContext() {
+         const {
+           channelId: hh,
+           guildId: bh
+         } = this.getCurrentChannelAndGuild();
+         return null !== bh ? this.getDiscordContextFromGuildId(bh) : null !== hh ? this.getDiscordContextFromChannelId(hh) : null
+       }
+       async openExternalLink(hh) {
+         await (0, mh.e)("openExternalLink", this.discordSdk.commands.openExternalLink({
+           url: hh
+         }))
```

#### 39. `bundles/bloxd.io/chunks/js/217.js` (Changed code · before: `L1276-L1281` → after: `L375-L376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0R375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0) · [After (L375-L376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/217.js#L375-L376) · [Before (L1276-L1281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/217.js#L1276-L1281)

```diff
-       multipleOf(ZZ, fZ) {
-         return this._addCheck({
-           kind: "multipleOf",
-           value: ZZ,
-           message: dZ.toString(fZ)
-         })
+       exit(hh) {
+         console.log("Exiting Discord Activity:", hh), this.discordSdk.close(xh.h.CLOSE_NORMAL, hh)
```

#### 40. `bundles/bloxd.io/chunks/js/217.js` (Changed code · before: `L1283-L1287` → after: `L378-L379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0R378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0) · [After (L378-L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/217.js#L378-L379) · [Before (L1283-L1287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/217.js#L1283-L1287)

```diff
-       finite(ZZ) {
-         return this._addCheck({
-           kind: "finite",
-           message: dZ.toString(ZZ)
-         })
+       isMobilePlatform() {
+         return this.discordSdk.platform === xh.f.MOBILE
```

#### 41. `bundles/bloxd.io/chunks/js/217.js` (Changed code · before: `L1289-L1299` → after: `L381-L393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0R381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0) · [After (L381-L393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/217.js#L381-L393) · [Before (L1289-L1299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/217.js#L1289-L1299)

```diff
-       safe(ZZ) {
-         return this._addCheck({
-           kind: "min",
-           inclusive: !0,
-           value: Number.MIN_SAFE_INTEGER,
-           message: dZ.toString(ZZ)
-         })._addCheck({
-           kind: "max",
-           inclusive: !0,
-           value: Number.MAX_SAFE_INTEGER,
-           message: dZ.toString(ZZ)
+       applyDiscordSafeAreaNotch() {
+         const hh = getComputedStyle(document.documentElement),
+           bh = (bh, Bh) => {
+             const xh = parseFloat(hh.getPropertyValue(`--discord-safe-area-inset-${bh}`));
+             return isNaN(xh) || 0 === Bh ? 0 : xh / Bh * 100
+           };
+         Zh.d.set({
+           notchSize: {
+             top: bh("top", window.innerHeight),
+             right: Math.max(bh("right", window.innerWidth), 7),
+             bottom: 0,
+             left: bh("left", window.innerWidth)
+           }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/218.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/218.js` (30 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b)

#### 1. `bundles/bloxd.io/chunks/js/218.js` (Changed code · before: `L4` → after: `L4-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b) · [After (L4-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/218.js#L4-L11) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/218.js#L4)

```diff
-   11014: (ZZ, fZ, QZ) => {
+   11038: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       e: () => gk,
+       f: () => EB,
+       g: () => fO,
+       h: () => UB
+     });
+     var xh = {};
```

#### 2. `bundles/bloxd.io/chunks/js/218.js` (Changed code · before: `L6-L7` → after: `L13-L5253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17bR13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b) · [After (L13-L5253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/218.js#L13-L5253) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/218.js#L6-L7)

```diff
-       BloxdMsnAccountSdk: () => IZ,
-       MsnSdkAdaptor: () => uZ
+       d: () => sx,
+       i: () => cx,
+       f: () => zx,
+       l: () => Lx,
+       o: () => Qx,
+       s: () => RV,
+       v: () => Jx,
+       u: () => Sx,
+       x: () => WV,
+       z: () => xV,
+       B: () => oV,
+       F: () => px,
+       J: () => dx,
+       M: () => kV,
+       P: () => ZV,
+       T: () => nV,
+ ... (5225 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/218.js` (Changed code · before: `L9-L15` → after: `L5255-L5264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17bR5255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b) · [After (L5255-L5264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/218.js#L5255-L5264) · [Before (L9-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/218.js#L9-L15)

```diff
-     var aZ = QZ(1752),
-       sZ = QZ(1482),
-       GZ = QZ(6900),
-       pZ = QZ(472),
-       yZ = QZ(2321);
-     const rZ = "https://assets.msn.com/staticsb/statics/latest/msstart-games-sdk/msstart-v1.0.0-rc.23.min.js";
-     let NZ = null;
+     const eV = RB({
+         code: Ab(),
+         message: Ub().optional()
+       }),
+       GV = RB({
+         evt: Ub().nullable(),
+         nonce: Ub().nullable(),
+         data: kB().nullable(),
+         cmd: Ub()
+       }).passthrough();
```

#### 4. `bundles/bloxd.io/chunks/js/218.js` (Changed code · before: `L17-L21` → after: `L5266-L5425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17bR5266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b) · [After (L5266-L5425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/218.js#L5266-L5425) · [Before (L17-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/218.js#L17-L21)

```diff
-     function gZ() {
-       return NZ ??= async function() {
-         await (0, sZ.b)(rZ, {}, !1);
-         for (let ZZ = 0; ZZ < 50 && !window.$msstart; ZZ++) await (0, pZ.N)(100)
-       }(), NZ
+     function yV(hh) {
+       const bh = GV.parse(hh);
+       return null != bh.evt ? bh.evt === TV ? fV.parse(bh) : function(hh) {
+         const bh = hh.evt;
+         if (!(bh in HV)) throw new Error(`Unrecognized event type ${hh.evt}`);
+         return mV[bh].payload.parse(hh)
+       }(KV.parse(bh)) : function(hh) {
+         return Object.assign(Object.assign({}, hh), {
+           data: jV(hh)
+         })
+       }(DV.passthrough().parse(bh))
+     }
+ 
+     function PV(hh, bh, Bh) {
+       let xh = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {};
+       const Vh = px.extend({
+ ... (144 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/218.js` (Changed code · before: `L24-L30` → after: `L5433-L5558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17bR5433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b) · [After (L5433-L5558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/218.js#L5433-L5558) · [Before (L24-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/218.js#L24-L30)

```diff
-       constructor() {}
-       static async setup() {
-         if (null !== (0, yZ.d)()) return new IZ;
-         try {
-           await Promise.race([gZ(), (0, pZ.N)(1e4).then((() => {
-             throw new Error("Not loaded after 10000ms")
-           }))])
+       getTransfer(hh) {
+         var bh;
+         switch (hh.cmd) {
+           case Lx.SUBSCRIBE:
+           case Lx.UNSUBSCRIBE:
+             return;
+           default:
+             return null !== (bh = hh.transfer) && void 0 !== bh ? bh : void 0
+         }
+       }
+       constructor(hh, bh) {
+         var Bh;
+         if (this.sdkVersion = "2.5.0", this.mobileAppVersion = null, this.source = null, this.sourceOrigin = "", this.eventBus = new oh, this.pendingCommands = new Map, this.sendCommand = hh => {
+             var bh;
+             if (null == this.source) throw new Error("Attempting to send message before initialization");
+             const Bh = Sk();
+ ... (110 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/218.js` (Changed code · before: `L32` → after: `L5560`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17bR5560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b) · [After (L5560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/218.js#L5560) · [Before (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/218.js#L32)

```diff
-           return console.error("MSN Play SDK failed to load, so MSN Play accounts are unavailable:", ZZ), null
+           return -1
```

#### 7. `bundles/bloxd.io/chunks/js/218.js` (Changed code · before: `L34` → after: `L5562-L5601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17bR5562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b) · [After (L5562-L5601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/218.js#L5562-L5601) · [Before (L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/218.js#L34)

```diff
-         return window.$msstart ? new IZ : (console.error("MSN Play SDK script loaded but window.$msstart is missing, so MSN Play accounts are unavailable"), null)
+         return -1
+       }
+       handshake() {
+         var hh;
+         const bh = {
+             v: 1,
+             encoding: "json",
+             client_id: this.clientId,
+             frame_id: this.frameId
+           },
+           Bh = this.parseMajorMobileVersion();
+         (this.platform === EB.DESKTOP || Bh >= 250) && (bh.sdk_version = this.sdkVersion), null === (hh = this.source) || void 0 === hh || hh.postMessage([ak.HANDSHAKE, bh], this.sourceOrigin)
+       }
+       addOnReadyListener() {
+         this.eventBus.once(HV.READY, (() => {
+           this.overrideConsoleLogging(), this.isReady = !0
+ ... (24 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/218.js` (Changed code · before: `L36-L38` → after: `L5603-L5606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17bR5603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b) · [After (L5603-L5606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/218.js#L5603-L5606) · [Before (L36-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/218.js#L36-L38)

```diff
-       async getSignedInUser() {
-         const ZZ = (0, yZ.d)();
-         if (null !== ZZ) return ZZ;
+       handleHandshake() {}
+       handleFrame(hh) {
+         var bh, Bh;
+         let xh;
```

#### 9. `bundles/bloxd.io/chunks/js/218.js` (Changed code · before: `L40-L42` → after: `L5608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17bR5608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b) · [After (L5608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/218.js#L5608) · [Before (L40-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/218.js#L40-L42)

```diff
-           return await Promise.race([window.$msstart.getSignedInUserAsync(), (0, pZ.N)(1e4).then((() => {
-             throw new Error("No answer after 10000ms")
-           }))])
+           xh = yV(hh)
```

#### 10. `bundles/bloxd.io/chunks/js/218.js` (Changed code · before: `L44` → after: `L5610-L5619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17bR5610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b) · [After (L5610-L5619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/218.js#L5610-L5619) · [Before (L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/218.js#L44)

```diff
-           return "USER_NOT_CONSENTED" !== (null === fZ || void 0 === fZ ? void 0 : fZ.code) && console.error("Failed to get the signed-in MSN Play player:", fZ), null
+           return console.error("Failed to parse", hh), void console.error(Vh)
+         }
+         if ("DISPATCH" === xh.cmd) this.eventBus.emit(xh.evt, xh.data);
+         else {
+           if (xh.evt === TV) {
+             if (null != xh.nonce) return null === (bh = this.pendingCommands.get(xh.nonce)) || void 0 === bh || bh.reject(xh.data), void this.pendingCommands.delete(xh.nonce);
+             this.eventBus.emit("error", new Qk(xh.data.code, xh.data.message))
+           }
+           if (null == xh.nonce) return void console.error("Missing nonce", hh);
+           null === (Bh = this.pendingCommands.get(xh.nonce)) || void 0 === Bh || Bh.resolve(xh), this.pendingCommands.delete(xh.nonce)
```

#### 11. `bundles/bloxd.io/chunks/js/218.js` (Changed code · before: `L47-L49` → after: `L5622-L5623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17bR5622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b) · [After (L5622-L5623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/218.js#L5622-L5623) · [Before (L47-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/218.js#L47-L49)

```diff
-       async signIn() {
-         var ZZ;
-         return null !== (ZZ = (0, yZ.d)()) && void 0 !== ZZ ? ZZ : await window.$msstart.signInAsync()
+       _getSearch() {
+         return "undefined" === typeof window ? "" : window.location.search
```

#### 12. `bundles/bloxd.io/chunks/js/218.js` (Changed code · before: `L51-L55` → after: `L5625-L5799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17bR5625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b) · [After (L5625-L5799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/218.js#L5625-L5799) · [Before (L51-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/218.js#L51-L55)

```diff
-       async iap() {
-         var ZZ;
-         await gZ();
-         const fZ = null === (ZZ = window.$msstart) || void 0 === ZZ ? void 0 : ZZ.iap;
-         if (void 0 === fZ) throw new Error("MSN Play's SDK has no in-app purchases");
+     }
+     var Fk, sk = 1e9,
+       qk = !0,
+       zk = "[DecimalError] ",
+       ck = zk + "Invalid argument: ",
+       Dk = zk + "Exponent out of range: ",
+       jk = Math.floor,
+       ek = Math.pow,
+       Gk = /^(\d+(\.\d*)?|\.\d+)(e[+-]?\d+)?$/i,
+       yk = 1e7,
+       Pk = 9007199254740991,
+       rk = jk(1286742750677284.5),
+       Uk = {};
+ 
+     function Ak(hh, bh) {
+       var Bh, xh, Vh, kh, Oh, vh, Zh, Rh, nh = hh.constructor,
+ ... (159 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/218.js` (Changed code · before: `L59-L96` → after: `L5886-L6243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17bR5886) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b) · [After (L5886-L6243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/218.js#L5886-L6243) · [Before (L59-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/218.js#L59-L96)

```diff
-     const CZ = 20,
-       KZ = {
-         top: [{
-           width: 970,
-           height: 250
-         }, {
-           width: 728,
-           height: 90
-         }, {
-           width: 320,
-           height: 50
-         }],
-         right: [{
-           width: 300,
-           height: 600
-         }, {
- ... (22 more removed lines; see GitHub link above)
+ 
+     function bO(hh) {
+       for (var bh = 7 * hh.e, Bh = hh.d[0]; Bh >= 10; Bh /= 10) bh++;
+       return bh
+     }
+ 
+     function BO(hh, bh, Bh) {
+       if (bh > hh.LN10.sd()) throw qk = !0, Bh && (hh.precision = Bh), Error(zk + "LN10 precision limit exceeded");
+       return OO(new hh(hh.LN10), bh)
+     }
+ 
+     function xO(hh) {
+       for (var bh = ""; hh--;) bh += "0";
+       return bh
+     }
+ 
+ ... (342 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/218.js` (Changed code · before: `L99-L108` → after: `L6246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17bR6246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b) · [After (L6246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/218.js#L6246) · [Before (L99-L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/218.js#L99-L108)

```diff
-         leaderboard: {
-           1: ["right", "left"],
-           5: ["top", "left"]
-         },
-         square: {
-           1: []
-         },
-         skyscraper: {
-           2: []
-         }
+         exports: {}
```

#### 15. `bundles/bloxd.io/chunks/js/218.js` (Changed code · before: `L110-L112` → after: `L6248-L6292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17bR6248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b) · [After (L6248-L6292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/218.js#L6248-L6292) · [Before (L110-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/218.js#L110-L112)

```diff
-     class uZ extends aZ.d {
-       constructor() {
-         super(), this.name = "msn", this.currentlyShowingBannerPlacement = null, this.isCurrentlyClearingAllBanners = !1
+     tO || (tO = 1, function(hh, bh) {
+       var Bh = "__lodash_hash_undefined__",
+         xh = 9007199254740991,
+         kh = "[object Arguments]",
+         Oh = "[object Array]",
+         vh = "[object Boolean]",
+         Zh = "[object Date]",
+         Rh = "[object Error]",
+         nh = "[object Function]",
+         oh = "[object Map]",
+         Wh = "[object Number]",
+         Th = "[object Object]",
+         Hh = "[object Promise]",
+         th = "[object RegExp]",
+         fh = "[object Set]",
+         Xh = "[object String]",
+ ... (29 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/218.js` (Changed code · before: `L114-L115` → after: `L6294-L6298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17bR6294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b) · [After (L6294-L6298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/218.js#L6294-L6298) · [Before (L114-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/218.js#L114-L115)

```diff
-       static async setup() {
-         return await gZ(), new uZ
+ 
+       function ch(hh, bh) {
+         for (var Bh = -1, xh = hh ? hh.length : 0; ++Bh < xh;)
+           if (bh(hh[Bh], Bh, hh)) return !0;
+         return !1
```

#### 17. `bundles/bloxd.io/chunks/js/218.js` (Changed code · before: `L117-L118` → after: `L6300-L6306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17bR6300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b) · [After (L6300-L6306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/218.js#L6300-L6306) · [Before (L117-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/218.js#L117-L118)

```diff
-       playVideoAd(ZZ, fZ) {
-         this.playVideoOrRewarded("video", ZZ, ZZ)
+ 
+       function Dh(hh) {
+         var bh = !1;
+         if (null != hh && "function" != typeof hh.toString) try {
+           bh = !!(hh + "")
+         } catch (Bh) {}
+         return bh
```

#### 18. `bundles/bloxd.io/chunks/js/218.js` (Changed code · before: `L120-L121` → after: `L6308-L6314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17bR6308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b) · [After (L6308-L6314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/218.js#L6308-L6314) · [Before (L120-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/218.js#L120-L121)

```diff
-       playRewarded(ZZ, fZ) {
-         this.playVideoOrRewarded("rewarded", ZZ, fZ)
+ 
+       function jh(hh) {
+         var bh = -1,
+           Bh = Array(hh.size);
+         return hh.forEach((function(hh, xh) {
+           Bh[++bh] = [xh, hh]
+         })), Bh
```

#### 19. `bundles/bloxd.io/chunks/js/218.js` (Changed code · before: `L123-L126` → after: `L6316-L6320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17bR6316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b) · [After (L6316-L6320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/218.js#L6316-L6320) · [Before (L123-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/218.js#L123-L126)

```diff
-       canShowBloxdAd(ZZ) {
-         for (const fZ in vZ)
-           if (ZZ.adId in vZ[fZ]) return !1;
-         return !0
+ 
+       function eh(hh, bh) {
+         return function(Bh) {
+           return hh(bh(Bh))
+         }
```

#### 20. `bundles/bloxd.io/chunks/js/218.js` (Changed code · before: `L128-L142` → after: `L6322-L6575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17bR6322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b) · [After (L6322-L6575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/218.js#L6322-L6575) · [Before (L128-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/218.js#L128-L142)

```diff
-       async renderBanner(ZZ) {
-         if (null !== this.currentlyShowingBannerPlacement) return void console.log(`AD ${(0,GZ.b)(ZZ)}: msn placement is already showing so not requesting`);
-         const fZ = vZ[ZZ.adType][ZZ.adId];
-         if ((0, pZ.I)(fZ)) return void console.warn(`AD ${(0,GZ.b)(ZZ)}: no msn placement is configured for this bloxd placement so not showing any ad`);
-         const QZ = [];
-         for (const aZ of fZ)
-           for (const ZZ of KZ[aZ])
-             if (ZZ.width <= window.innerWidth - 40 && ZZ.height <= window.innerHeight - 40) {
-               const fZ = {
-                 placement: aZ,
-                 width: ZZ.width,
-                 height: ZZ.height
-               };
-               if (!QZ.some((ZZ => zZ(fZ, ZZ)))) {
-                 QZ.push(fZ);
+ 
+       function Gh(hh) {
+         var bh = -1,
+           Bh = Array(hh.size);
+         return hh.forEach((function(hh) {
+           Bh[++bh] = hh
+         })), Bh
+       }
+       var yh = Array.prototype,
+         Ph = Function.prototype,
+         rh = Object.prototype,
+         Uh = ah["__core-js_shared__"],
+         Ah = function() {
+           var hh = /[^.]+$/.exec(Uh && Uh.keys && Uh.keys.IE_PROTO || "");
+           return hh ? "Symbol(src)_1." + hh : ""
+         }(),
+ ... (238 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/218.js` (Changed code · before: `L145-L154` → after: `L6578-L6639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17bR6578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b) · [After (L6578-L6639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/218.js#L6578-L6639) · [Before (L145-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/218.js#L145-L154)

```diff
-             } if (QZ.length > 0) {
-           console.log(`AD ${(0,GZ.b)(ZZ)}: Attempting to show msn units: `, QZ);
-           const fZ = QZ.map((ZZ => `${ZZ.placement}:${ZZ.width}x${ZZ.height}`));
-           this.currentlyShowingBannerPlacement = {
-             placementId: (0, GZ.b)(ZZ),
-             renderPromise: window.$msstart.showDisplayAdsAsync(fZ).then((() => {
-               console.log(`AD ${(0,GZ.b)(ZZ)}: Successfully request msn banner ad`)
-             })).catch((fZ => {
-               console.log(`AD ${(0,GZ.b)(ZZ)}: Error while requesting msn banner ad`, fZ)
-             }))
+               th || (th = "constructor" == Wh)
+             }
+             if (Hh && !th) {
+               var mh = hh.constructor,
+                 wh = bh.constructor;
+               mh == wh || !("constructor" in hh) || !("constructor" in bh) || "function" == typeof mh && mh instanceof mh && "function" == typeof wh && wh instanceof wh || (Hh = !1)
+             }
+             return kh.delete(hh), kh.delete(bh), Hh
+           }(hh, bh, Bh, xh, Vh, nh))
+         }(hh, bh, Nb, Bh, xh, Vh))
+       }
+ 
+       function gb(hh) {
+         return !(!VB(hh) || (bh = hh, Ah && Ah in bh)) && (BB(hh) || Dh(hh) ? hb : ph).test(Ab(hh));
+         var bh
+       }
+ ... (46 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/218.js` (Changed code · before: `L156` → after: `L6641-L6651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17bR6641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b) · [After (L6641-L6651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/218.js#L6641-L6651) · [Before (L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/218.js#L156)

```diff
-         } else console.warn(`AD ${(0,GZ.b)(ZZ)}: couldn't find an msn unit that fit screen size`)
+         }(hh) : function(hh) {
+           return Gb(hh) ? (bh = Ub(hh), function(hh) {
+             return null == hh ? void 0 : hh[bh]
+           }) : function(hh) {
+             return function(bh) {
+               return Sb(bh, hh)
+             }
+           }(hh);
+           var bh
+         }(hh);
+         var bh, Bh
```

#### 23. `bundles/bloxd.io/chunks/js/218.js` (Changed code · before: `L158-L159` → after: `L6653-L6662`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17bR6653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b) · [After (L6653-L6662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/218.js#L6653-L6662) · [Before (L158-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/218.js#L158-L159)

```diff
-       async clearBanner(ZZ) {
-         null !== this.currentlyShowingBannerPlacement && (0, GZ.b)(ZZ) === this.currentlyShowingBannerPlacement.placementId && (console.log(`AD ${(0,GZ.b)(ZZ)}: Attempting to clear msn banner ads for banner`, ZZ), await this.clearAllBannerAds())
+ 
+       function sb(hh) {
+         if (! function(hh) {
+             var bh = hh && hh.constructor,
+               Bh = "function" == typeof bh && bh.prototype || rh;
+             return hh === Bh
+           }(hh)) return vb(hh);
+         var bh = [];
+         for (var Bh in Object(hh)) Eh.call(hh, Bh) && "constructor" != Bh && bh.push(Bh);
+         return bh
```

#### 24. `bundles/bloxd.io/chunks/js/218.js` (Changed code · before: `L161-L168` → after: `L6664-L6784`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17bR6664) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b) · [After (L6664-L6784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/218.js#L6664-L6784) · [Before (L161-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/218.js#L161-L168)

```diff
-       async clearAllBannerAds() {
-         try {
-           if (this.isCurrentlyClearingAllBanners) return;
-           this.isCurrentlyClearingAllBanners = !0, null !== this.currentlyShowingBannerPlacement && await this.currentlyShowingBannerPlacement.renderPromise, await window.$msstart.hideDisplayAdsAsync(), console.log("AD: Successfully cleared all msn banner ads")
-         } catch (ZZ) {
-           console.log("AD: Error while clearing all msn banner ads", ZZ)
-         } finally {
-           this.currentlyShowingBannerPlacement = null, this.isCurrentlyClearingAllBanners = !1
+ 
+       function qb(hh) {
+         return hB(hh) ? hh : rb(hh)
+       }
+ 
+       function zb(hh, bh, Bh, xh, Vh, kh) {
+         var Oh = 2 & Vh,
+           vh = hh.length,
+           Zh = bh.length;
+         if (vh != Zh && !(Oh && Zh > vh)) return !1;
+         var Rh = kh.get(hh);
+         if (Rh && kh.get(bh)) return Rh == bh;
+         var nh = -1,
+           oh = !0,
+           Wh = 1 & Vh ? new Qb : void 0;
+         for (kh.set(hh, bh), kh.set(bh, hh); ++nh < vh;) {
+ ... (105 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/218.js` (Changed code · before: `L171-L173` → after: `L6788-L6797`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17bR6788) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b) · [After (L6788-L6797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/218.js#L6788-L6797) · [Before (L171-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/218.js#L171-L173)

```diff
-       playVideoOrRewarded(ZZ, fZ, QZ) {
-         const aZ = fZ => {
-           console.error(`AD: Error while playing MSN ${ZZ} ad: `, fZ), document.getElementById("GenericVideoWrapper").style.display = "none", window.adCompleteSoResume(), QZ()
+ 
+       function Mb(hh, bh) {
+         if ("function" != typeof hh || bh && "function" != typeof bh) throw new TypeError("Expected a function");
+         var Bh = function() {
+           var xh = arguments,
+             Vh = bh ? bh.apply(this, xh) : xh[0],
+             kh = Bh.cache;
+           if (kh.has(Vh)) return kh.get(Vh);
+           var Oh = hh.apply(this, xh);
+           return Bh.cache = kh.set(Vh, Oh), Oh
```

#### 26. `bundles/bloxd.io/chunks/js/218.js` (Changed code · before: `L175-L189` → after: `L6799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17bR6799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b) · [After (L6799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/218.js#L6799) · [Before (L175-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/218.js#L175-L189)

```diff
-         if (window.$msstart) {
-           console.log(`AD: Attempting to play MSN ${ZZ} ad`), document.getElementById("GenericVideoWrapper").style.display = "flex";
-           const QZ = async () => {
-             try {
-               const QZ = await window.$msstart.loadAdsAsync("rewarded" === ZZ),
-                 aZ = await window.$msstart.showAdsAsync(QZ.instanceId);
-               this.clearAllBannerAds(), await aZ.showAdsCompletedAsync, console.log(`AD: Successfully finished MSN ${ZZ} ad`), document.getElementById("GenericVideoWrapper").style.display = "none", window.adCompleteSoResume(), fZ()
-             } catch (QZ) {
-               aZ(QZ)
-             }
-           };
-           window.adStartSoPause(null, {
-             preventMovement: !0
-           }), QZ()
-         } else aZ(`AD: Can't play MSN ${ZZ} ad because sdk is not loaded`)
+         return Bh.cache = new(Mb.Cache || Yb), Bh
```

#### 27. `bundles/bloxd.io/chunks/js/218.js` (Changed code · before: `L193-L203` → after: `L6802-L6803`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17bR6802) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b) · [After (L6802-L6803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/218.js#L6802-L6803) · [Before (L193-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/218.js#L193-L203)

```diff
-     function qZ(ZZ) {
-       let fZ, QZ;
-       switch (ZZ.placement) {
-         case "top":
-           fZ = (window.innerWidth - ZZ.width) / 2, QZ = CZ;
-           break;
-         case "right":
-           fZ = window.innerWidth - ZZ.width - CZ, QZ = window.innerHeight / 2 - ZZ.height / 2 - 10;
-           break;
-         case "left":
-           fZ = CZ, QZ = window.innerHeight / 2 - ZZ.height / 2 - 10
+       function Eb(hh, bh) {
+         return hh === bh || hh !== hh && bh !== bh
```

#### 28. `bundles/bloxd.io/chunks/js/218.js` (Changed code · before: `L205-L209` → after: `L6805-L6809`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17bR6805) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b) · [After (L6805-L6809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/218.js#L6805-L6809) · [Before (L205-L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/218.js#L205-L209)

```diff
-       return {
-         x1: fZ,
-         y1: QZ,
-         x2: fZ + ZZ.width,
-         y2: QZ + ZZ.height
+ 
+       function ub(hh) {
+         return function(hh) {
+           return kB(hh) && bB(hh)
+         }(hh) && Eh.call(hh, "callee") && (!kb.call(hh, "callee") || uh.call(hh) == kh)
```

#### 29. `bundles/bloxd.io/chunks/js/218.js` (Changed code · before: `L211` → after: `L6811-L6812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17bR6811) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b) · [After (L6811-L6812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/218.js#L6811-L6812) · [Before (L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/218.js#L211)

```diff
-     }
+       Mb.Cache = Yb;
+       var hB = Array.isArray;
```

#### 30. `bundles/bloxd.io/chunks/js/218.js` (Changed code · before: `L213-L217` → after: `L6814-L6867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17bR6814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b) · [After (L6814-L6867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/218.js#L6814-L6867) · [Before (L213-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/218.js#L213-L217)

```diff
-     function zZ(ZZ, fZ) {
-       const QZ = qZ(ZZ),
-         aZ = qZ(fZ);
-       return !(QZ.x2 <= aZ.x1 || aZ.x2 <= QZ.x1 || QZ.y2 <= aZ.y1 || aZ.y2 <= QZ.y1)
-     }
+       function bB(hh) {
+         return null != hh && xB(hh.length) && !BB(hh)
+       }
+ 
+       function BB(hh) {
+         var bh = VB(hh) ? uh.call(hh) : "";
+         return bh == nh || "[object GeneratorFunction]" == bh
+       }
+ 
+       function xB(hh) {
+         return "number" == typeof hh && hh > -1 && hh % 1 == 0 && hh <= xh
+       }
+ 
+       function VB(hh) {
+         var bh = typeof hh;
+         return !!hh && ("object" == bh || "function" == bh)
+ ... (38 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/219.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/219.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217)

#### 1. `bundles/bloxd.io/chunks/js/219.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/219.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/219.js#L4)

```diff
-   11019: (ZZ, fZ, QZ) => {
+   11040: (hh, bh, Bh) => {
```

#### 2. `bundles/bloxd.io/chunks/js/219.js` (Changed code · before: `L6` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/219.js#L6-L7) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/219.js#L6)

```diff
-       GameDistributionSdkAdaptor: () => GZ
+       BloxdMsnAccountSdk: () => Wh,
+       MsnSdkAdaptor: () => fh
```

#### 3. `bundles/bloxd.io/chunks/js/219.js` (Changed code · before: `L8-L9` → after: `L9-L110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217) · [After (L9-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/219.js#L9-L110) · [Before (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/219.js#L8-L9)

```diff
-     var aZ = QZ(1752),
-       sZ = QZ(1482);
+     var xh = Bh(1746),
+       Vh = Bh(1436),
+       kh = Bh(2347),
+       Oh = Bh(6967),
+       vh = Bh(419),
+       Zh = Bh(2341);
+     const Rh = "https://assets.msn.com/staticsb/statics/latest/msstart-games-sdk/msstart-v1.0.0-rc.23.min.js";
+     let nh = null;
+ 
+     function oh() {
+       return nh ??= async function() {
+         await (0, Vh.c)(Rh, {}, !1);
+         for (let hh = 0; hh < 50 && !window.$msstart; hh++) await (0, vh.P)(100)
+       }(), nh
+     }
+     class Wh {
+ ... (86 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/219.js` (Changed code · before: `L11-L12` → after: `L112-L113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217R112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217) · [After (L112-L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/219.js#L112-L113) · [Before (L11-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/219.js#L11-L12)

```diff
-       constructor(ZZ) {
-         super(), this.setOnEndCb = ZZ, this.name = "gamedistribution"
+       constructor() {
+         super(), this.name = "msn", this.currentlyShowingBannerPlacement = null, this.isCurrentlyClearingAllBanners = !1
```

#### 5. `bundles/bloxd.io/chunks/js/219.js` (Changed code · before: `L15-L46` → after: `L116-L190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217R116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217) · [After (L116-L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/219.js#L116-L190) · [Before (L15-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/219.js#L15-L46)

```diff
-         let ZZ;
-         let fZ;
-         return window.GD_OPTIONS = {
-           gameId: "b35b336d21654aa5a378480d13ed7225",
-           onEvent: QZ => {
-             const aZ = () => {
-               fZ && (window.adCompleteSoResume(), fZ = !1), ZZ && (ZZ(), ZZ = null)
-             };
-             switch (QZ.name) {
-               case "SDK_GAME_START":
-                 console.log("Gamedis SDK_GAME_START"), fZ = !1, ZZ ? (ZZ(), ZZ = null, window.adCompleteSoResume()) : console.error("onEndCb is not defined during SDK_GAME_START for gamedis sdk. Probably means error happened before.");
-                 break;
-               case "SDK_GAME_PAUSE":
-                 console.log("Gamedis SDK_GAME_PAUSE"), window.adStartSoPause(null, {
-                   preventMovement: !0
-                 }), fZ = !0;
- ... (16 more removed lines; see GitHub link above)
+         return await oh(), new fh
+       }
+       playVideoAd(hh, bh) {
+         this.playVideoOrRewarded("video", hh, hh)
+       }
+       playRewarded(hh, bh) {
+         this.playVideoOrRewarded("rewarded", hh, bh)
+       }
+       canShowBloxdAd(hh) {
+         for (const bh in th)
+           if (hh.adId in th[bh]) return !1;
+         return !0
+       }
+       async renderBanner(hh) {
+         if (null !== this.currentlyShowingBannerPlacement) return void console.log(`AD ${(0,Oh.d)(hh)}: msn placement is already showing so not requesting`);
+         const bh = th[hh.adType][hh.adId];
+ ... (59 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/219.js` (Changed code · before: `L48-L65` → after: `L192-L223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217R192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217) · [After (L192-L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/219.js#L192-L223) · [Before (L48-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/219.js#L48-L65)

```diff
-           }
-         }, await (0, sZ.b)("https://html5.api.gamedistribution.com/main.min.js", {
-           id: "gamedistribution-jssdk"
-         }), new GZ((fZ => {
-           ZZ = fZ
-         }))
-       }
-       playVideoAd(ZZ, fZ) {
-         this.setOnEndCb(ZZ), console.log("Requesting gamedis preroll"), window.gdsdk.showAd()
-       }
-       willRequestBanner() {
-         return void 0 !== window.gdsdk.AdType.Display
-       }
-       renderBanner(ZZ) {
-         console.log("Getting new gamedis banners"), this.willRequestBanner() ? (console.log("requesting gamedis banner into", document.getElementById(ZZ.divId)), console.log("Params to window.gdsdk.showAd", window.gdsdk.AdType.Display, ZZ.divId), window.gdsdk.showAd(window.gdsdk. … [truncated]
-           containerId: ZZ.divId
- ... (2 more removed lines; see GitHub link above)
+           };
+           window.adStartSoPause(null, {
+             preventMovement: !0
+           }), Bh()
+         } else xh(`AD: Can't play MSN ${hh} ad because sdk is not loaded`)
+       }
+     }
+ 
+     function Xh(hh) {
+       let bh, Bh;
+       switch (hh.placement) {
+         case "top":
+           bh = (window.innerWidth - hh.width) / 2, Bh = Th;
+           break;
+         case "right":
+           bh = window.innerWidth - hh.width - Th, Bh = window.innerHeight / 2 - hh.height / 2 - 10;
+ ... (16 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/220.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/220.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc)

#### 1. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L4-L6` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/220.js#L4-L7) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/220.js#L4-L6)

```diff
-   11024: (ZZ, fZ, QZ) => {
-     QZ.r(fZ), QZ.d(fZ, {
-       CoolMathGamesSdkAdaptor: () => GZ
+   11049: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       EmptyBannerSdkAdaptor: () => kh,
+       UnusedBannerSdkAdaptor: () => Oh
```

#### 2. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L8-L9` → after: `L9-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/220.js#L9-L10) · [Before (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/220.js#L8-L9)

```diff
-     var aZ = QZ(1752),
-       sZ = QZ(1482);
+     var xh = Bh(2351),
+       Vh = Bh(1746);
```

#### 3. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L11-L16` → after: `L12-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L12-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/220.js#L12-L13) · [Before (L11-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/220.js#L11-L16)

```diff
-       constructor() {
-         super(), this.name = "coolmathgames", this.adBreakStartCallback = () => {
-           console.error("adBreakStartCallback not set")
-         }, this.adBreakCompleteCallback = () => {
-           console.error("adBreakCompleteCallback not set")
-         }, document.addEventListener("adBreakStart", this.doAdBreakStart.bind(this)), document.addEventListener("adBreakComplete", this.doAdBreakComplete.bind(this))
+       constructor(hh) {
+         super(), this.wrapperDepth = hh, this.name = "emptybanners", this.slots = new WeakMap
```

#### 4. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L18-L21` → after: `L15-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L15-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/220.js#L15-L36) · [Before (L18-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/220.js#L18-L21)

```diff
-       doAdBreakStart() {
-         this.adBreakStartCallback();
-         const ZZ = document.getElementsByClassName("ads-popup");
-         for (const fZ of ZZ) fZ instanceof HTMLElement && (fZ.style.position = "fixed")
+       renderBanner(hh) {
+         var bh;
+         const Bh = document.getElementById(hh.divId);
+         if (null === Bh) return void console.warn(`AD ${hh.divId}: no slot for the empty box`);
+         this.slots.set(hh, Bh);
+         ! function(hh, bh, Bh) {
+           let {
+             width: xh,
+             height: Vh
+           } = bh, kh = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
+           const Oh = document.createElement("iframe");
+           Oh.style.cssText = `display:block;width:${xh}px;height:${Vh}px;border:0`, Bh(Oh);
+           let vh = document.createElement("div");
+           vh.append(Oh);
+           for (let Zh = 0; Zh < kh; Zh++) {
+             const hh = document.createElement("div");
+ ... (6 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L23-L24` → after: `L38-L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L38-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/220.js#L38-L40) · [Before (L23-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/220.js#L23-L24)

```diff
-       doAdBreakComplete() {
-         this.adBreakCompleteCallback()
+       clearBanner(hh) {
+         var bh;
+         null === (bh = this.slots.get(hh)) || void 0 === bh || bh.replaceChildren()
```

#### 6. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L26-L27` → after: `L42-L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR42) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L42-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/220.js#L42-L45) · [Before (L26-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/220.js#L26-L27)

```diff
-       static async setup() {
-         return await (0, sZ.b)("https://ajax.googleapis.com/ajax/libs/jquery/3.6.3/jquery.min.js"), await (0, sZ.b)("https://www.coolmathgames.com/sites/default/files/cmg-ads.js"), new GZ
+     }
+     class Oh extends Vh.d {
+       canShowBloxdAd() {
+         return !1
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/221.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/221.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-f9cb0cdadd6ebe34ceae285ecc911f3056158fcfb2d31e5298a1b49b0c653928)

#### 1. `bundles/bloxd.io/chunks/js/221.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-f9cb0cdadd6ebe34ceae285ecc911f3056158fcfb2d31e5298a1b49b0c653928R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-f9cb0cdadd6ebe34ceae285ecc911f3056158fcfb2d31e5298a1b49b0c653928) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/221.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/221.js#L4)

```diff
-   11026: (ZZ, fZ, QZ) => {
+   11051: (hh, bh, Bh) => {
```

#### 2. `bundles/bloxd.io/chunks/js/221.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-f9cb0cdadd6ebe34ceae285ecc911f3056158fcfb2d31e5298a1b49b0c653928R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-f9cb0cdadd6ebe34ceae285ecc911f3056158fcfb2d31e5298a1b49b0c653928) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/221.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/221.js#L6)

```diff
-       AdMobSdkAdaptor: () => tZ
+       GameDistributionSdkAdaptor: () => kh
```

#### 3. `bundles/bloxd.io/chunks/js/221.js` (Changed code · before: `L8-L174` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-f9cb0cdadd6ebe34ceae285ecc911f3056158fcfb2d31e5298a1b49b0c653928R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-f9cb0cdadd6ebe34ceae285ecc911f3056158fcfb2d31e5298a1b49b0c653928) · [After (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/221.js#L8-L9) · [Before (L8-L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/221.js#L8-L174)

```diff
-     var aZ = QZ(1752),
-       sZ = QZ(20),
-       GZ = QZ(7627),
-       pZ = QZ(2282),
-       yZ = QZ(2310),
-       rZ = QZ(904),
-       NZ = QZ(11030),
-       gZ = QZ(1940),
-       IZ = QZ(1951),
-       CZ = QZ(1946);
- 
-     function KZ(ZZ, fZ, QZ) {
-       try {
-         (0, IZ.reportClientAnalyticsEvent)({
-           type: "milestone",
-           milestone: ZZ,
- ... (151 more removed lines; see GitHub link above)
+     var xh = Bh(1746),
+       Vh = Bh(1436);
```

#### 4. `bundles/bloxd.io/chunks/js/221.js` (Changed code · before: `L177-L195` → after: `L12-L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-f9cb0cdadd6ebe34ceae285ecc911f3056158fcfb2d31e5298a1b49b0c653928R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-f9cb0cdadd6ebe34ceae285ecc911f3056158fcfb2d31e5298a1b49b0c653928) · [After (L12-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/221.js#L12-L52) · [Before (L177-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/221.js#L177-L195)

```diff
-         super(), this.name = "admob", this.bannerAutoRefresh = "alwaysOn", this.adUnitIds = void 0, this.bannerPlacementByBloxdId = new Map, this.renderedDivByBloxdId = new Map, this.loadedUnitByBloxdId = new Map, this.filledPlacements = new Set, this.keptBloxdIds = new Set, this … [truncated]
-           const fZ = this.unsettledInterstitials[0];
-           var QZ;
-           "ads.showInterstitial" !== ZZ || void 0 === fZ || fZ.opened || (fZ.opened = !0, null === (QZ = fZ.onCovers) || void 0 === QZ || QZ.call(fZ))
-         })), pZ.appBridge.on("ads.bannerStatus", (ZZ => {
-           let {
-             placementId: fZ,
-             shown: QZ,
-             error: aZ
-           } = ZZ;
-           const sZ = this.loadsAwaitingAnswer.delete(fZ),
-             GZ = this.isPlacementUp(fZ);
-           if (this.answers.answered(fZ, {
-               answersLoad: sZ,
-               up: GZ,
-               ZC: this.isPlacementKept(fZ)
- ... (3 more removed lines; see GitHub link above)
+         super(), this.setOnEndCb = hh, this.name = "gamedistribution"
+       }
+       static async setup() {
+         let hh;
+         let bh;
+         return window.GD_OPTIONS = {
+           gameId: "b35b336d21654aa5a378480d13ed7225",
+           onEvent: Bh => {
+             const xh = () => {
+               bh && (window.adCompleteSoResume(), bh = !1), hh && (hh(), hh = null)
+             };
+             switch (Bh.name) {
+               case "SDK_GAME_START":
+                 console.log("Gamedis SDK_GAME_START"), bh = !1, hh ? (hh(), hh = null, window.adCompleteSoResume()) : console.error("onEndCb is not defined during SDK_GAME_START for gamedis sdk. Probably means error happened before.");
+                 break;
+               case "SDK_GAME_PAUSE":
+ ... (25 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/221.js` (Changed code · before: `L198-L200` → after: `L55-L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-f9cb0cdadd6ebe34ceae285ecc911f3056158fcfb2d31e5298a1b49b0c653928R55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-f9cb0cdadd6ebe34ceae285ecc911f3056158fcfb2d31e5298a1b49b0c653928) · [After (L55-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/221.js#L55-L56) · [Before (L198-L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/221.js#L198-L200)

```diff
-       static async setup() {
-         const ZZ = "mobileIos" === nZ.siteUsed ? "mobileIos" : "mobileAndroid";
-         return console.log(`AD: AdMobSDK initialised for ${ZZ}`), new tZ(ZZ)
+       playVideoAd(hh, bh) {
+         this.setOnEndCb(hh), console.log("Requesting gamedis preroll"), window.gdsdk.showAd()
```

#### 6. `bundles/bloxd.io/chunks/js/221.js` (Changed code · before: `L202-L273` → after: `L58-L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-f9cb0cdadd6ebe34ceae285ecc911f3056158fcfb2d31e5298a1b49b0c653928R58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-f9cb0cdadd6ebe34ceae285ecc911f3056158fcfb2d31e5298a1b49b0c653928) · [After (L58-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/221.js#L58-L59) · [Before (L202-L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/221.js#L202-L273)

```diff
-       muteGameDuring(ZZ) {
-         return this.fullScreenAdsInFlight++, sZ.e.set({
-           soundOnFromAd: !1
-         }), ZZ.finally((() => {
-           this.fullScreenAdsInFlight--, 0 === this.fullScreenAdsInFlight && (sZ.e.set({
-             soundOnFromAd: !0
-           }), GZ.c.recoverAudio())
-         }))
-       }
-       playRewarded(ZZ, fZ) {
-         const QZ = this.adUnitIds.rewarded,
-           aZ = pZ.appBridge.request("ads.showRewarded", {
-             placementId: QZ
-           });
-         hZ("rewarded", "ads.showRewarded", aZ, this.muteGameDuring(aZ).then((QZ => {
-           let {
- ... (56 more removed lines; see GitHub link above)
+       willRequestBanner() {
+         return void 0 !== window.gdsdk.AdType.Display
```

#### 7. `bundles/bloxd.io/chunks/js/221.js` (Changed code · before: `L276-L326` → after: `L62-L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-f9cb0cdadd6ebe34ceae285ecc911f3056158fcfb2d31e5298a1b49b0c653928R62) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-f9cb0cdadd6ebe34ceae285ecc911f3056158fcfb2d31e5298a1b49b0c653928) · [After (L62-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/221.js#L62-L64) · [Before (L276-L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/221.js#L276-L326)

```diff
-         var fZ;
-         const QZ = (0, JZ.b)(ZZ),
-           aZ = this.adUnitIds.banners[QZ];
-         if (void 0 === aZ) return;
-         const sZ = document.getElementById(ZZ.divId);
-         if (!sZ) return console.warn(`AD ${QZ}: AdMob renderBanner called but div ${ZZ.divId} is not in DOM`), void this.clearKeptBanner(ZZ);
-         const GZ = sZ.getBoundingClientRect(),
-           yZ = window.innerWidth,
-           rZ = window.innerHeight;
-         if (0 === yZ || 0 === rZ) return console.warn(`AD ${QZ}: AdMob renderBanner skipped \u2014 viewport has zero dimension`), void this.clearKeptBanner(ZZ);
-         const NZ = (0, eZ.h)(ZZ.alias, GZ.width, GZ.height);
-         if (0 === NZ.length) {
-           console.log(`AD ${QZ}: AdMob renderBanner skipped \u2014 no AdMob size fits its ${GZ.width}x${GZ.height} slot`);
-           const ZZ = this.bannerPlacementByBloxdId.get(QZ);
-           return void(void 0 !== ZZ && this.dropBanner(QZ, ZZ))
-         }
- ... (35 more removed lines; see GitHub link above)
+         console.log("Getting new gamedis banners"), this.willRequestBanner() ? (console.log("requesting gamedis banner into", document.getElementById(hh.divId)), console.log("Params to window.gdsdk.showAd", window.gdsdk.AdType.Display, hh.divId), window.gdsdk.showAd(window.gdsdk. … [truncated]
+           containerId: hh.divId
+         }).then((() => console.info("showAd(window.gdsdk.AdType.Display) resolved."))).catch((hh => console.info(hh)))) : console.error("window.gdsdk.AdType.Display is undefined")
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/222.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/222.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-3bcbac8c7ba6a74f67b74726197715de04c40b5b32a446edd2b88a3cc659c783)

#### 1. `bundles/bloxd.io/chunks/js/222.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-3bcbac8c7ba6a74f67b74726197715de04c40b5b32a446edd2b88a3cc659c783R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-3bcbac8c7ba6a74f67b74726197715de04c40b5b32a446edd2b88a3cc659c783) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/222.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/222.js#L4)

```diff
-   11044: (ZZ, fZ, QZ) => {
+   11054: (hh, bh, Bh) => {
```

#### 2. `bundles/bloxd.io/chunks/js/222.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-3bcbac8c7ba6a74f67b74726197715de04c40b5b32a446edd2b88a3cc659c783R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-3bcbac8c7ba6a74f67b74726197715de04c40b5b32a446edd2b88a3cc659c783) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/222.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/222.js#L6)

```diff
-       AdsenseForGamesSdkAdaptor: () => GZ
+       CoolMathGamesSdkAdaptor: () => kh
```

#### 3. `bundles/bloxd.io/chunks/js/222.js` (Changed code · before: `L8-L9` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-3bcbac8c7ba6a74f67b74726197715de04c40b5b32a446edd2b88a3cc659c783R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-3bcbac8c7ba6a74f67b74726197715de04c40b5b32a446edd2b88a3cc659c783) · [After (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/222.js#L8-L9) · [Before (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/222.js#L8-L9)

```diff
-     var aZ = QZ(1752),
-       sZ = QZ(1482);
+     var xh = Bh(1746),
+       Vh = Bh(1436);
```

#### 4. `bundles/bloxd.io/chunks/js/222.js` (Changed code · before: `L12` → after: `L12-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-3bcbac8c7ba6a74f67b74726197715de04c40b5b32a446edd2b88a3cc659c783R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-3bcbac8c7ba6a74f67b74726197715de04c40b5b32a446edd2b88a3cc659c783) · [After (L12-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/222.js#L12-L24) · [Before (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/222.js#L12)

```diff
-         super(), this.name = "adsense"
+         super(), this.name = "coolmathgames", this.adBreakStartCallback = () => {
+           console.error("adBreakStartCallback not set")
+         }, this.adBreakCompleteCallback = () => {
+           console.error("adBreakCompleteCallback not set")
+         }, document.addEventListener("adBreakStart", this.doAdBreakStart.bind(this)), document.addEventListener("adBreakComplete", this.doAdBreakComplete.bind(this))
+       }
+       doAdBreakStart() {
+         this.adBreakStartCallback();
+         const hh = document.getElementsByClassName("ads-popup");
+         for (const bh of hh) bh instanceof HTMLElement && (bh.style.position = "fixed")
+       }
+       doAdBreakComplete() {
+         this.adBreakCompleteCallback()
```

#### 5. `bundles/bloxd.io/chunks/js/222.js` (Changed code · before: `L15-L27` → after: `L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-3bcbac8c7ba6a74f67b74726197715de04c40b5b32a446edd2b88a3cc659c783R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-3bcbac8c7ba6a74f67b74726197715de04c40b5b32a446edd2b88a3cc659c783) · [After (L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/222.js#L27) · [Before (L15-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/222.js#L15-L27)

```diff
-         return window.adsbygoogle = window.adsbygoogle || [], window.adBreak = window.adConfig = function(ZZ) {
-           window.adsbygoogle.push(ZZ)
-         }, window.adConfig({
-           preloadAdBreaks: "on",
-           sound: "on",
-           onReady: () => {
-             console.log("adsense for games ready")
-           }
-         }), await (0, sZ.b)("https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js", {
-           "data-ad-client": "ca-pub-5991928098122027",
-           "data-ad-frequency-hint": "120s",
-           type: "text/javascript"
-         }), console.log("Loaded adsense for games"), new GZ
+         return await (0, Vh.c)("https://ajax.googleapis.com/ajax/libs/jquery/3.6.3/jquery.min.js"), await (0, Vh.c)("https://www.coolmathgames.com/sites/default/files/cmg-ads.js"), new kh
```

#### 6. `bundles/bloxd.io/chunks/js/222.js` (Changed code · before: `L30-L49` → after: `L30-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-3bcbac8c7ba6a74f67b74726197715de04c40b5b32a446edd2b88a3cc659c783R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-3bcbac8c7ba6a74f67b74726197715de04c40b5b32a446edd2b88a3cc659c783) · [After (L30-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/222.js#L30-L36) · [Before (L30-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/222.js#L30-L49)

```diff
-         console.log("playPreroll requested");
-         let QZ = !1;
-         const aZ = setTimeout((() => {
-           console.log("Calling onEnd from timeout - window.adBreak did not respond after 3 seconds"), QZ = !0, ZZ()
-         }), 3e3);
-         window.adBreak({
-           type: "video_start" === fZ ? "start" : "next",
-           name: fZ,
-           beforeAd: () => {
-             console.log("beforeAd called"), clearTimeout(aZ), window.adStartSoPause(null, {
-               preventMovement: !0
-             })
-           },
-           afterAd: () => {
-             console.log("afterAd called"), window.adCompleteSoResume()
-           },
- ... (4 more removed lines; see GitHub link above)
+         this.adBreakStartCallback = () => {
+           console.log("CoolMathGames adBreak Started"), window.adStartSoPause(null, {
+             preventMovement: !0
+           })
+         }, this.adBreakCompleteCallback = () => {
+           console.log("CoolMathGames adBreak Complete"), window.adCompleteSoResume(), hh()
+         }, window.hasOwnProperty("cmgAdBreak") && window.cmgAdBreak()
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/223.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/223.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26e)

#### 1. `bundles/bloxd.io/chunks/js/223.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26e) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/223.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/223.js#L4)

```diff
-   11050: (ZZ, fZ, QZ) => {
+   11059: (hh, bh, Bh) => {
```

#### 2. `bundles/bloxd.io/chunks/js/223.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26eR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26e) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/223.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/223.js#L6)

```diff
-       AditudeSdkAdaptor: () => pZ
+       AdMobSdkAdaptor: () => Nh
```

#### 3. `bundles/bloxd.io/chunks/js/223.js` (Changed code · before: `L8-L9` → after: `L8-L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26eR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26e) · [After (L8-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/223.js#L8-L148) · [Before (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/223.js#L8-L9)

```diff
-     var aZ = QZ(1752),
-       sZ = QZ(1482);
+     var xh = Bh(1746),
+       Vh = Bh(19),
+       kh = Bh(7672),
+       Oh = Bh(2280),
+       vh = Bh(2319),
+       Zh = Bh(886),
+       Rh = Bh(11067),
+       nh = Bh(1952),
+       oh = Bh(1960),
+       Wh = Bh(1958);
+ 
+     function Th(hh, bh, Bh) {
+       try {
+         (0, oh.reportClientAnalyticsEvent)({
+           type: "milestone",
+           milestone: hh,
+ ... (125 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/223.js` (Changed code · before: `L11-L12` → after: `L150-L173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26eR150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26e) · [After (L150-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/223.js#L150-L173) · [Before (L11-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/223.js#L11-L12)

```diff
-       video: "pb-slot-interstitial-video",
-       rewarded: "pb-slot-rewarded-video"
+       mobileAndroid: {
+         banners: {
+           leaderboard_1: "ca-app-pub-5991928098122027/7081016880",
+           leaderboard_4: "ca-app-pub-5991928098122027/6301601920",
+           leaderboard_5: "ca-app-pub-5991928098122027/7592152779",
+           skyscraper_1: "ca-app-pub-5991928098122027/1026744422",
+           skyscraper_2: "ca-app-pub-5991928098122027/3483866894",
+           square_1: "ca-app-pub-5991928098122027/6381115670"
+         },
+         rewarded: "ca-app-pub-5991928098122027/5726886857",
+         interstitial: "ca-app-pub-5991928098122027/1979213537"
+       },
+       mobileIos: {
+         banners: {
+           leaderboard_1: "ca-app-pub-5991928098122027/4652945503",
+           leaderboard_4: "ca-app-pub-5991928098122027/2921518285",
+ ... (8 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/223.js` (Changed code · before: `L15-L16` → after: `L176-L196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26eR176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26e) · [After (L176-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/223.js#L176-L196) · [Before (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/223.js#L15-L16)

```diff
-       constructor() {
-         super(), this.name = "aditude"
+       constructor(hh) {
+         super(), this.name = "admob", this.bannerAutoRefresh = "alwaysOn", this.adUnitIds = void 0, this.bannerPlacementByBloxdId = new Map, this.renderedDivByBloxdId = new Map, this.loadedUnitByBloxdId = new Map, this.filledPlacements = new Set, this.keptBloxdIds = new Set, this … [truncated]
+           const bh = this.unsettledInterstitials[0];
+           var Bh;
+           "ads.showInterstitial" !== hh || void 0 === bh || bh.opened || (bh.opened = !0, null === (Bh = bh.onCovers) || void 0 === Bh || Bh.call(bh))
+         })), Oh.appBridge.on("ads.bannerStatus", (hh => {
+           let {
+             placementId: bh,
+             shown: Bh,
+             error: xh
+           } = hh;
+           const Vh = this.loadsAwaitingAnswer.delete(bh),
+             kh = this.isPlacementUp(bh);
+           if (this.answers.answered(bh, {
+               answersLoad: Vh,
+               up: kh,
+ ... (5 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/223.js` (Changed code · before: `L19-L24` → after: `L199-L209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26eR199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26e) · [After (L199-L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/223.js#L199-L209) · [Before (L19-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/223.js#L19-L24)

```diff
-         return window.tude = window.tude || {
-           cmd: []
-         }, await (0, sZ.b)("https://edge.aditude.io/site/bloxd-Jf9xJheMSn/bloxd-longform/bloxd.io/prod/load.js"), new pZ
-       }
-       playVideoAd(ZZ, fZ) {
-         this.playVideoOrRewarded("video", ZZ, ZZ)
+         const hh = "mobileIos" === wh.siteUsed ? "mobileIos" : "mobileAndroid";
+         return console.log(`AD: AdMobSDK initialised for ${hh}`), new Nh(hh)
+       }
+       muteGameDuring(hh) {
+         return this.fullScreenAdsInFlight++, Vh.d.set({
+           soundOnFromAd: !1
+         }), hh.finally((() => {
+           this.fullScreenAdsInFlight--, 0 === this.fullScreenAdsInFlight && (Vh.d.set({
+             soundOnFromAd: !0
+           }), kh.c.recoverAudio())
+         }))
```

#### 7. `bundles/bloxd.io/chunks/js/223.js` (Changed code · before: `L27` → after: `L212-L273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26eR212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26e) · [After (L212-L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/223.js#L212-L273) · [Before (L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/223.js#L27)

```diff
-         this.playVideoOrRewarded("rewarded", ZZ, fZ)
+         const Bh = this.adUnitIds.rewarded,
+           xh = Oh.appBridge.request("ads.showRewarded", {
+             placementId: Bh
+           });
+         Kh("rewarded", "ads.showRewarded", xh, this.muteGameDuring(xh).then((Bh => {
+           let {
+             rewarded: xh
+           } = Bh;
+           xh ? hh() : bh()
+         }), (hh => {
+           console.warn(`AD ${Bh}: AdMob rewarded failed:`, hh), bh()
+         })), (hh => {
+           let {
+             rewarded: bh
+           } = hh;
+           return bh ? "rewarded" : "not_rewarded"
+ ... (46 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/223.js` (Changed code · before: `L43-L69` → after: `L277-L304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26eR277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26e) · [After (L277-L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/223.js#L277-L304) · [Before (L43-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/223.js#L43-L69)

```diff
-         let sZ = !1;
-         const pZ = () => {
-             document.getElementById("GenericVideoWrapper").style.display = "none", sZ = !0
-           },
-           yZ = (ZZ, fZ) => {
-             console.error(`AD: Error while playing Aditude video ad: ${ZZ}:`, fZ), pZ(), QZ()
-           };
-         if (console.log(`AD: Requesting Aditude ${ZZ} ad`), void 0 === (null === (aZ = window.tude) || void 0 === aZ ? void 0 : aZ.requestInstreamPlayer)) return console.log(`AD: Aditude ad lib not loaded, no ${ZZ} ad playing`), void yZ("Aditude ad lib not loaded", null);
-         document.getElementById("GenericVideoWrapper").style.display = "flex", document.getElementById("GenericVideoInner").classList.add("AditudeVideo"), window.tude.cmd.push((function() {
-           console.log("AD: Inside Aditude window.tude.cmd.push");
-           try {
-             window.tude.requestInstreamPlayer({
-               code: GZ[ZZ],
-               divId: "GenericVideoInner",
-               mode: "adOnly"
-             }).then((QZ => {
- ... (11 more removed lines; see GitHub link above)
+         const Bh = (0, lh.d)(hh),
+           xh = this.adUnitIds.banners[Bh];
+         if (void 0 === xh) return;
+         const Vh = document.getElementById(hh.divId);
+         if (!Vh) return console.warn(`AD ${Bh}: AdMob renderBanner called but div ${hh.divId} is not in DOM`), void this.clearKeptBanner(hh);
+         const kh = Vh.getBoundingClientRect(),
+           vh = window.innerWidth,
+           Zh = window.innerHeight;
+         if (0 === vh || 0 === Zh) return console.warn(`AD ${Bh}: AdMob renderBanner skipped \u2014 viewport has zero dimension`), void this.clearKeptBanner(hh);
+         const Rh = (0, dh.i)(hh.alias, kh.width, kh.height);
+         if (0 === Rh.length) {
+           console.log(`AD ${Bh}: AdMob renderBanner skipped \u2014 no AdMob size fits its ${kh.width}x${kh.height} slot`);
+           const hh = this.bannerPlacementByBloxdId.get(Bh);
+           return void(void 0 !== hh && this.dropBanner(Bh, hh))
+         }
+         const nh = this.bannerPlacementByBloxdId.get(Bh) === xh,
+ ... (12 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/223.js` (Changed code · before: `L71-L79` → after: `L306-L386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26eR306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26e) · [After (L306-L386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/223.js#L306-L386) · [Before (L71-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/223.js#L71-L79)

```diff
-               aZ(500), aZ(1e3), aZ(1500), aZ(2e3)
-             })).catch((ZZ => {
-               yZ("Error occurred while requesting instream player", ZZ)
-             }))
-           } catch (QZ) {
-             yZ("Failed to request instream player", QZ)
-           }
-         }))
-       }
+             return Oh.left >= -1 && Oh.top >= -1 && Oh.right <= Bh.width + 1 && Oh.bottom <= Bh.height + 1 ? (0, Jh.f)(Oh, bh.width * xh / 2, bh.height * xh / 2) : {
+               left: Ih.e.clamp(hh.left, 0, Bh.width),
+               top: Ih.e.clamp(hh.top, 0, Bh.height),
+               right: Ih.e.clamp(hh.right, 0, Bh.width),
+               bottom: Ih.e.clamp(hh.bottom, 0, Bh.height)
+             }
+           }(kh, Th, {
+             width: vh,
+             height: Zh
+           }, dh.e),
+           th = {
+             x1: Hh.left / vh * 100,
+             y1: Hh.top / Zh * 100,
+             x2: Hh.right / vh * 100,
+             y2: Hh.bottom / Zh * 100
+           };
+ ... (65 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/224.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/224.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-bba9acb318f5a7cf254e55539f4d7804f9c4a32b9a3951fd5e21ed41c595c57a)

#### 1. `bundles/bloxd.io/chunks/js/224.js` (Changed code · before: `L5-L3063` → after: `L4-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-bba9acb318f5a7cf254e55539f4d7804f9c4a32b9a3951fd5e21ed41c595c57aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-bba9acb318f5a7cf254e55539f4d7804f9c4a32b9a3951fd5e21ed41c595c57a) · [After (L4-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/224.js#L4-L51) · [Before (L5-L3063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/224.js#L5-L3063)

```diff
-   11085: (ZZ, fZ, QZ) => {
-     var aZ = QZ(11091);
-     fZ.d = {
-       prefix: aZ.prefix,
-       iconName: aZ.iconName,
-       icon: [aZ.width, aZ.height, aZ.aliases, aZ.unicode, aZ.svgPathData]
-     }, fZ.g = fZ.d, aZ.prefix, aZ.iconName, aZ.width, aZ.height, aZ.aliases, aZ.unicode, aZ.svgPathData, aZ.aliases
-   },
-   11099: (ZZ, fZ) => {
-     var QZ = "alarm-clock",
-       aZ = [9200],
-       sZ = "f34e",
-       GZ = "M504.4 132.5c-4.5 10.5-18.4 9.8-24.9 .4-27.8-40-66.1-72.2-111-92.6-10.4-4.7-13.7-18.3-4.1-24.6 15-9.9 33-15.7 52.3-15.7 52.6 0 95.2 42.6 95.2 95.2 0 13.2-2.7 25.8-7.6 37.3zm-471.9 .4c-6.5 9.4-20.5 10.1-24.9-.4-4.9-11.5-7.6-24.1-7.6-37.3 0-52.6 42.6-95.2 95.2-95.2 19.3 … [truncated]
-     fZ.e = {
-       prefix: "fas",
-       iconName: QZ,
- ... (3043 more removed lines; see GitHub link above)
+   11083: (hh, bh, Bh) => {
+     Bh.r(bh), Bh.d(bh, {
+       AdsenseForGamesSdkAdaptor: () => kh
+     });
+     var xh = Bh(1746),
+       Vh = Bh(1436);
+     class kh extends xh.d {
+       constructor() {
+         super(), this.name = "adsense"
+       }
+       static async setup() {
+         return window.adsbygoogle = window.adsbygoogle || [], window.adBreak = window.adConfig = function(hh) {
+           window.adsbygoogle.push(hh)
+         }, window.adConfig({
+           preloadAdBreaks: "on",
+           sound: "on",
+ ... (32 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/225.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/225.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789)

#### 1. `bundles/bloxd.io/chunks/js/225.js` (Changed code · before: `L4-L28` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/225.js#L4-L6) · [Before (L4-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/225.js#L4-L28)

```diff
-   12758: (ZZ, fZ) => {
-     var QZ = "youtube",
-       aZ = [61802],
-       sZ = "f167",
-       GZ = "M549.7 124.1C543.5 100.4 524.9 81.8 501.4 75.5 458.9 64 288.1 64 288.1 64S117.3 64 74.7 75.5C51.2 81.8 32.7 100.4 26.4 124.1 15 167 15 256.4 15 256.4s0 89.4 11.4 132.3c6.3 23.6 24.8 41.5 48.3 47.8 42.6 11.5 213.4 11.5 213.4 11.5s170.8 0 213.4-11.5c23.5-6.3 42-24.2 48. … [truncated]
-     fZ.e = {
-       prefix: "fab",
-       iconName: QZ,
-       icon: [576, 512, aZ, sZ, GZ]
-     }, fZ.h = fZ.e
-   },
-   42155: (ZZ, fZ) => {
-     var QZ = "anchor",
-       aZ = [9875],
-       sZ = "f13d",
-       GZ = "M288 64a32 32 0 1 0 0 64 32 32 0 1 0 0-64zM192 96c0-53 43-96 96-96s96 43 96 96c0 41.8-26.7 77.4-64 90.5l0 257.9c62.9-14.3 110.2-69.7 111.9-136.5l-16.1 14.1c-10 8.7-25.1 7.7-33.9-2.3s-7.7-25.1 2.3-33.9l64-56c9-7.9 22.6-7.9 31.6 0l64 56c10 8.7 11 23.9 2.3 33.9s-23.9 11- … [truncated]
- ... (9 more removed lines; see GitHub link above)
+   11091: (hh, bh, Bh) => {
+     Bh.r(bh), Bh.d(bh, {
+       AditudeSdkAdaptor: () => Oh
```

#### 2. `bundles/bloxd.io/chunks/js/225.js` (Changed code · before: `L30-L281` → after: `L8-L80`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789) · [After (L8-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/225.js#L8-L80) · [Before (L30-L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/225.js#L30-L281)

```diff
-     var QZ = "bolt",
-       aZ = [9889, "zap"],
-       sZ = "f0e7",
-       GZ = "M338.8-9.9c11.9 8.6 16.3 24.2 10.9 37.8L271.3 224 416 224c13.5 0 25.5 8.4 30.1 21.1s.7 26.9-9.6 35.5l-288 240c-11.3 9.4-27.4 9.9-39.3 1.3s-16.3-24.2-10.9-37.8L176.7 288 32 288c-13.5 0-25.5-8.4-30.1-21.1s-.7-26.9 9.6-35.5l288-240c11.3-9.4 27.4-9.9 39.3-1.3z";
-     fZ.definition = {
-       prefix: "fas",
-       iconName: QZ,
-       icon: [448, 512, aZ, sZ, GZ]
-     }, fZ.faBolt = fZ.definition, fZ.prefix = "fas", fZ.iconName = QZ, fZ.width = 448, fZ.height = 512, fZ.ligatures = aZ, fZ.unicode = sZ, fZ.svgPathData = GZ, fZ.aliases = aZ
-   },
-   11350: (ZZ, fZ) => {
-     var QZ = "circle",
-       aZ = [128308, 128309, 128992, 128993, 128994, 128995, 128996, 9679, 9898, 9899, 11044, 61708, 61915],
-       sZ = "f111",
-       GZ = "M0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0z";
-     fZ.b = {
- ... (236 more removed lines; see GitHub link above)
+     var xh = Bh(1746),
+       Vh = Bh(1436);
+     const kh = {
+       video: "pb-slot-interstitial-video",
+       rewarded: "pb-slot-rewarded-video"
+     };
+     class Oh extends xh.d {
+       constructor() {
+         super(), this.name = "aditude"
+       }
+       static async setup() {
+         return window.tude = window.tude || {
+           cmd: []
+         }, await (0, Vh.c)("https://edge.aditude.io/site/bloxd-Jf9xJheMSn/bloxd-longform/bloxd.io/prod/load.js"), new Oh
+       }
+       playVideoAd(hh, bh) {
+ ... (57 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/226.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/226.js` (34 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65)

#### 1. `bundles/bloxd.io/chunks/js/226.js` (Changed code · before: `L4-L11` → after: `L5-L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65R5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65) · [After (L5-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/226.js#L5-L56) · [Before (L4-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/226.js#L4-L11)

```diff
-   13419: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       b: () => zZ,
-       d: () => uZ,
-       h: () => qZ,
-       k: () => vZ,
-       m: () => KZ,
-       q: () => CZ
+   11109: (hh, bh, Bh) => {
+     var xh = Bh(11111);
+     bh.d = {
+       prefix: xh.prefix,
+       iconName: xh.iconName,
+       icon: [xh.width, xh.height, xh.aliases, xh.unicode, xh.svgPathData]
+     }, bh.g = bh.d, xh.prefix, xh.iconName, xh.width, xh.height, xh.aliases, xh.unicode, xh.svgPathData, xh.aliases
+   },
+   11113: (hh, bh) => {
+     var Bh = "alarm-clock",
+       xh = [9200],
+       Vh = "f34e",
+       kh = "M504.4 132.5c-4.5 10.5-18.4 9.8-24.9 .4-27.8-40-66.1-72.2-111-92.6-10.4-4.7-13.7-18.3-4.1-24.6 15-9.9 33-15.7 52.3-15.7 52.6 0 95.2 42.6 95.2 95.2 0 13.2-2.7 25.8-7.6 37.3zm-471.9 .4c-6.5 9.4-20.5 10.1-24.9-.4-4.9-11.5-7.6-24.1-7.6-37.3 0-52.6 42.6-95.2 95.2-95.2 19.3 … [truncated]
+     bh.d = {
+       prefix: "fas",
+       iconName: Bh,
+ ... (36 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/226.js` (Changed code · before: `L13-L137` → after: `L58-L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65R58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65) · [After (L58-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/226.js#L58-L136) · [Before (L13-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/226.js#L13-L137)

```diff
-     QZ(74);
-     var aZ = QZ(1360),
-       sZ = QZ.n(aZ),
-       GZ = QZ(764),
-       pZ = QZ(3354),
-       yZ = QZ(1509),
-       rZ = QZ(5396),
-       NZ = QZ(13428),
-       gZ = QZ(1395);
- 
-     function IZ(ZZ) {
-       return (0, NZ.s)(ZZ, GZ.j, NZ.d, NZ.h, NZ.l)
-     }
- 
-     function CZ(ZZ) {
-       const fZ = [];
- ... (109 more removed lines; see GitHub link above)
+     var Bh = "angles-up",
+       xh = ["angle-double-up"],
+       Vh = "f102",
+       kh = "M214.6 41.4c-12.5-12.5-32.8-12.5-45.3 0l-160 160c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L192 109.3 329.4 246.6c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3l-160-160zm160 352l-160-160c-12.5-12.5-32.8-12.5-45.3 0l-160 160c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0 … [truncated]
+     bh.definition = {
+       prefix: "fas",
+       iconName: Bh,
+       icon: [384, 512, xh, Vh, kh]
+     }, bh.faAnglesUp = bh.definition, bh.prefix = "fas", bh.iconName = Bh, bh.width = 384, bh.height = 512, bh.ligatures = xh, bh.unicode = Vh, bh.svgPathData = kh, bh.aliases = xh
+   },
+   11138: (hh, bh) => {
+     var Bh = "archway",
+       xh = [],
+       Vh = "f557",
+       kh = "M32 32C14.3 32 0 46.3 0 64S14.3 96 32 96l448 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L32 32zm0 384c-17.7 0-32 14.3-32 32s14.3 32 32 32l128 0 0-128c0-53 43-96 96-96s96 43 96 96l0 128 128 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l0-272-448 0 0 272z";
+     bh.d = {
+ ... (63 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/226.js` (Changed code · before: `L139-L329` → after: `L138-L166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65R138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65) · [After (L138-L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/226.js#L138-L166) · [Before (L139-L329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/226.js#L139-L329)

```diff
-     var aZ = QZ(74),
-       sZ = QZ(7450),
-       GZ = QZ(1422),
-       pZ = QZ(1900),
-       yZ = QZ(23),
-       rZ = QZ(6844),
-       NZ = QZ(3354),
-       gZ = QZ(764),
-       IZ = QZ(2637),
-       CZ = QZ(2696),
-       KZ = QZ(1509),
-       vZ = QZ(20),
-       uZ = QZ(2126),
-       qZ = QZ(13419),
-       zZ = QZ(13432),
-       hZ = QZ(13428),
- ... (175 more removed lines; see GitHub link above)
+     var Bh = "arrow-up-right-from-square",
+       xh = ["external-link"],
+       Vh = "f08e",
+       kh = "M320 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l82.7 0-201.4 201.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L448 109.3 448 192c0 17.7 14.3 32 32 32s32-14.3 32-32l0-160c0-17.7-14.3-32-32-32L320 0zM80 96C35.8 96 0 131.8 0 176L0 432c0 44.2 35.8 80 80 80l256 0c44.2 0 80-35. … [truncated]
+     bh.definition = {
+       prefix: "fas",
+       iconName: Bh,
+       icon: [512, 512, xh, Vh, kh]
+     }, bh.faArrowUpRightFromSquare = bh.definition, bh.prefix = "fas", bh.iconName = Bh, bh.width = 512, bh.height = 512, bh.ligatures = xh, bh.unicode = Vh, bh.svgPathData = kh, bh.aliases = xh
+   },
+   11176: (hh, bh, Bh) => {
+     var xh = Bh(11178);
+     bh.e = {
+       prefix: xh.prefix,
+       iconName: xh.iconName,
+       icon: [xh.width, xh.height, xh.aliases, xh.unicode, xh.svgPathData]
+ ... (13 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/226.js` (Changed code · before: `L331-L334` → after: `L168-L176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65R168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65) · [After (L168-L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/226.js#L168-L176) · [Before (L331-L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/226.js#L331-L334)

```diff
-     var aZ = QZ(2619);
-     const sZ = /^(?:Key[A-Z]|Digit[0-9]|Arrow(?:Up|Down|Left|Right)|Space)$/,
-       GZ = ZZ => "string" === typeof ZZ.icon && "" !== ZZ.icon && "string" === typeof ZZ.keycode && sZ.test(ZZ.keycode),
-       pZ = ZZ => "Space" === ZZ ? "_" : aZ.e[ZZ]
+     var Bh = "arrows-left-right",
+       xh = ["arrows-h"],
+       Vh = "f07e",
+       kh = "M470.6 374.6l96-96c12.5-12.5 12.5-32.8 0-45.3l-96-96c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3l41.4 41.4-357.5 0 41.4-41.4c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0l-96 96c-6 6-9.4 14.1-9.4 22.6s3.4 16.6 9.4 22.6l96 96c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45. … [truncated]
+     bh.definition = {
+       prefix: "fas",
+       iconName: Bh,
+       icon: [576, 512, xh, Vh, kh]
+     }, bh.faArrowsLeftRight = bh.definition, bh.prefix = "fas", bh.iconName = Bh, bh.width = 576, bh.height = 512, bh.ligatures = xh, bh.unicode = Vh, bh.svgPathData = kh, bh.aliases = xh
```

#### 5. `bundles/bloxd.io/chunks/js/226.js` (Changed code · before: `L336-L338` → after: `L178-L180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65R178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65) · [After (L178-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/226.js#L178-L180) · [Before (L336-L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/226.js#L336-L338)

```diff
-   13432: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       e: () => sZ
+   11192: (hh, bh) => {
+     Object.defineProperty(bh, "__esModule", {
+       value: !0
```

#### 6. `bundles/bloxd.io/chunks/js/226.js` (Changed code · before: `L340-L344` → after: `L182-L190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65R182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65) · [After (L182-L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/226.js#L182-L190) · [Before (L340-L344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/226.js#L340-L344)

```diff
-     var aZ = QZ(20);
- 
-     function sZ() {
-       return !aZ.e.get("isTouchScreen") && null !== document.pointerLockElement
-     }
+     var Bh = "arrows-rotate",
+       xh = [128472, "refresh", "sync"],
+       Vh = "f021",
+       kh = "M65.9 228.5c13.3-93 93.4-164.5 190.1-164.5 53 0 101 21.5 135.8 56.2 .2 .2 .4 .4 .6 .6l7.6 7.2-47.9 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l128 0c17.7 0 32-14.3 32-32l0-128c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 53.4-11.3-10.7C390.5 28.6 326.5 0 256 0 127 0 20.3 95.4 2.6  … [truncated]
+     bh.definition = {
+       prefix: "fas",
+       iconName: Bh,
+       icon: [512, 512, xh, Vh, kh]
+     }, bh.faArrowsRotate = bh.definition, bh.prefix = "fas", bh.iconName = Bh, bh.width = 512, bh.height = 512, bh.ligatures = xh, bh.unicode = Vh, bh.svgPathData = kh, bh.aliases = xh
```

#### 7. `bundles/bloxd.io/chunks/js/226.js` (Changed code · before: `L346-L354` → after: `L192-L194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65R192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65) · [After (L192-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/226.js#L192-L194) · [Before (L346-L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/226.js#L346-L354)

```diff
-   13459: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       d: () => IZ,
-       f: () => uZ,
-       j: () => vZ,
-       k: () => oZ,
-       m: () => qZ,
-       p: () => hZ,
-       r: () => zZ
+   11178: (hh, bh) => {
+     Object.defineProperty(bh, "__esModule", {
+       value: !0
```

#### 8. `bundles/bloxd.io/chunks/js/226.js` (Changed code · before: `L356-L527` → after: `L196-L240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65R196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65) · [After (L196-L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/226.js#L196-L240) · [Before (L356-L527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/226.js#L356-L527)

```diff
-     var aZ = QZ(74),
-       sZ = QZ(4579),
-       GZ = QZ(23),
-       pZ = QZ(20),
-       yZ = QZ(13464),
-       rZ = QZ(13456),
-       NZ = QZ(944),
-       gZ = QZ(5363);
-     const IZ = 2e3,
-       CZ = 2,
-       KZ = 8;
- 
-     function vZ(ZZ, fZ) {
-       let {
-         lowPriority: QZ = !1
-       } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
- ... (156 more removed lines; see GitHub link above)
+     var Bh = "arrows-up-down-left-right",
+       xh = ["arrows"],
+       Vh = "f047",
+       kh = "M278.6 9.4c-12.5-12.5-32.8-12.5-45.3 0l-64 64c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0l9.4-9.4 0 114.7-114.7 0 9.4-9.4c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0l-64 64c-12.5 12.5-12.5 32.8 0 45.3l64 64c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3l-9.4-9.4 114.7  … [truncated]
+     bh.definition = {
+       prefix: "fas",
+       iconName: Bh,
+       icon: [512, 512, xh, Vh, kh]
+     }, bh.faArrowsUpDownLeftRight = bh.definition, bh.prefix = "fas", bh.iconName = Bh, bh.width = 512, bh.height = 512, bh.ligatures = xh, bh.unicode = Vh, bh.svgPathData = kh, bh.aliases = xh
+   },
+   11196: (hh, bh) => {
+     var Bh = "award",
+       xh = [],
+       Vh = "f559",
+       kh = "M245.9-25.9c-13.4-8.2-30.3-8.2-43.7 0-24.4 14.9-39.5 18.9-68.1 18.3-15.7-.4-30.3 8.1-37.9 21.9-13.7 25.1-24.8 36.2-49.9 49.9-13.8 7.5-22.2 22.2-21.9 37.9 .7 28.6-3.4 43.7-18.3 68.1-8.2 13.4-8.2 30.3 0 43.7 14.9 24.4 18.9 39.5 18.3 68.1-.4 15.7 8.1 30.3 21.9 37.9 22.1  … [truncated]
+     bh.b = {
+ ... (29 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/226.js` (Changed code · before: `L529-L556` → after: `L242-L318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65R242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65) · [After (L242-L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/226.js#L242-L318) · [Before (L529-L556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/226.js#L529-L556)

```diff
-     const aZ = 14,
-       sZ = 6,
-       GZ = (aZ + sZ) / 2,
-       pZ = 200,
-       yZ = pZ / 2,
-       rZ = pZ / 2 - 1,
-       NZ = sZ / aZ * (pZ / 2),
-       gZ = (ZZ, fZ) => -Math.PI / 2 + 2 * ZZ * Math.PI / fZ,
-       IZ = (ZZ, fZ, QZ) => {
-         const aZ = 2 * Math.PI / QZ;
-         return (Math.round((Math.atan2(fZ, ZZ) + Math.PI / 2) / aZ) % QZ + QZ) % QZ
-       },
-       CZ = .5,
-       KZ = (ZZ, fZ, QZ) => Math.hypot(ZZ.x, ZZ.y) < CZ ? QZ : IZ(ZZ.x, ZZ.y, fZ),
-       vZ = (ZZ, fZ, QZ, aZ, sZ) => {
-         const GZ = Math.PI / fZ,
- ... (12 more removed lines; see GitHub link above)
+     var Bh = "bars",
+       xh = ["navicon"],
+       Vh = "f0c9",
+       kh = "M0 96C0 78.3 14.3 64 32 64l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 128C14.3 128 0 113.7 0 96zM0 256c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 288c-17.7 0-32-14.3-32-32zM448 416c0 17.7-14.3 32-32 32L32 448c-17.7 0-32-14.3-32-32s14.3-32 32-3 … [truncated]
+     bh.definition = {
+       prefix: "fas",
+       iconName: Bh,
+       icon: [448, 512, xh, Vh, kh]
+     }, bh.faBars = bh.definition, bh.prefix = "fas", bh.iconName = Bh, bh.width = 448, bh.height = 512, bh.ligatures = xh, bh.unicode = Vh, bh.svgPathData = kh, bh.aliases = xh
+   },
+   11230: (hh, bh) => {
+     var Bh = [128716],
+       xh = "f236",
+       Vh = "M32 32c17.7 0 32 14.3 32 32l0 224 224 0 0-128c0-17.7 14.3-32 32-32l160 0c53 0 96 43 96 96l0 224c0 17.7-14.3 32-32 32s-32-14.3-32-32l0-64-448 0 0 64c0 17.7-14.3 32-32 32S0 465.7 0 448L0 64C0 46.3 14.3 32 32 32zm80 160a64 64 0 1 1 128 0 64 64 0 1 1 -128 0z";
+     bh.b = {
+       prefix: "fas",
+ ... (61 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/226.js` (Changed code · before: `L558-L654` → after: `L320-L375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65R320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65) · [After (L320-L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/226.js#L320-L375) · [Before (L558-L654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/226.js#L558-L654)

```diff
-     var aZ = QZ(74),
-       sZ = QZ(20),
-       GZ = QZ(13456),
-       pZ = QZ(13459),
-       yZ = QZ(5363),
-       rZ = QZ(13419),
-       NZ = QZ(13464),
-       gZ = QZ(2275);
-     const IZ = 150,
-       CZ = 1e3;
- 
-     function KZ() {
-       const ZZ = (0, gZ.k)("wheelClosedDraw");
-       return "zero" === ZZ || "off" === ZZ ? ZZ : "nearZero"
-     }
- 
- ... (81 more removed lines; see GitHub link above)
+     var Bh = "bolt",
+       xh = [9889, "zap"],
+       Vh = "f0e7",
+       kh = "M338.8-9.9c11.9 8.6 16.3 24.2 10.9 37.8L271.3 224 416 224c13.5 0 25.5 8.4 30.1 21.1s.7 26.9-9.6 35.5l-288 240c-11.3 9.4-27.4 9.9-39.3 1.3s-16.3-24.2-10.9-37.8L176.7 288 32 288c-13.5 0-25.5-8.4-30.1-21.1s-.7-26.9 9.6-35.5l288-240c11.3-9.4 27.4-9.9 39.3-1.3z";
+     bh.definition = {
+       prefix: "fas",
+       iconName: Bh,
+       icon: [448, 512, xh, Vh, kh]
+     }, bh.faBolt = bh.definition, bh.prefix = "fas", bh.iconName = Bh, bh.width = 448, bh.height = 512, bh.ligatures = xh, bh.unicode = Vh, bh.svgPathData = kh, bh.aliases = xh
+   },
+   11268: (hh, bh) => {
+     var Bh = "bookmark",
+       xh = [128278, 61591],
+       Vh = "f02e",
+       kh = "M64 0C28.7 0 0 28.7 0 64L0 480c0 11.5 6.2 22.2 16.2 27.8s22.3 5.5 32.2-.4L192 421.3 335.5 507.4c9.9 5.9 22.2 6.1 32.2 .4S384 491.5 384 480l0-416c0-35.3-28.7-64-64-64L64 0z";
+     bh.c = {
+ ... (40 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/226.js` (Changed code · before: `L656-L673` → after: `L377-L452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65R377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65) · [After (L377-L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/226.js#L377-L452) · [Before (L656-L673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/226.js#L656-L673)

```diff
-     var aZ = QZ(74),
-       sZ = QZ(13394),
-       GZ = QZ(4573);
- 
-     function pZ() {
-       const ZZ = (0, GZ.i)("shopInfo"),
-         [, fZ] = (0, aZ.useState)((() => (0, sZ.c)(ZZ)));
-       return (0, GZ.g)("shopInfo", (ZZ => {
-         fZ((0, sZ.c)(ZZ))
-       })), !(0, sZ.c)(ZZ)
-     }
-   },
-   13366: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       e: () => GZ,
-       f: () => pZ,
- ... (2 more removed lines; see GitHub link above)
+     var Bh = "camera",
+       xh = [62258, "camera-alt"],
+       Vh = "f030",
+       kh = "M149.1 64.8L138.7 96 64 96C28.7 96 0 124.7 0 160L0 416c0 35.3 28.7 64 64 64l384 0c35.3 0 64-28.7 64-64l0-256c0-35.3-28.7-64-64-64l-74.7 0-10.4-31.2C356.4 45.2 338.1 32 317.4 32L194.6 32c-20.7 0-39 13.2-45.5 32.8zM256 192a96 96 0 1 1 0 192 96 96 0 1 1 0-192z";
+     bh.definition = {
+       prefix: "fas",
+       iconName: Bh,
+       icon: [512, 512, xh, Vh, kh]
+     }, bh.faCamera = bh.definition, bh.prefix = "fas", bh.iconName = Bh, bh.width = 512, bh.height = 512, bh.ligatures = xh, bh.unicode = Vh, bh.svgPathData = kh, bh.aliases = xh
+   },
+   11278: (hh, bh, Bh) => {
+     var xh = Bh(11286);
+     bh.d = {
+       prefix: xh.prefix,
+       iconName: xh.iconName,
+       icon: [xh.width, xh.height, xh.aliases, xh.unicode, xh.svgPathData]
+ ... (60 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/226.js` (Changed code · before: `L675-L717` → after: `L454-L532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65R454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65) · [After (L454-L532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/226.js#L454-L532) · [Before (L675-L717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/226.js#L675-L717)

```diff
-     var aZ = QZ(13371);
-     const sZ = ZZ => {
-         const fZ = [];
-         ZZ.holdingGun && fZ.push({
-           kind: "reload"
-         }), ZZ.touchscreenActionButton && fZ.push({
-           kind: "touchButton",
-           label: ZZ.touchscreenActionButton
-         });
-         for (const GZ of null !== (QZ = null === (sZ = ZZ.customButtons) || void 0 === sZ ? void 0 : sZ.filter(aZ.h)) && void 0 !== QZ ? QZ : []) {
-           var QZ, sZ;
-           fZ.push({
-             kind: "customButton",
-             id: GZ.id,
-             icon: GZ.icon,
-             description: GZ.description
- ... (27 more removed lines; see GitHub link above)
+     var Bh = "cart-shopping",
+       xh = [128722, "shopping-cart"],
+       Vh = "f07a",
+       kh = "M24-16C10.7-16 0-5.3 0 8S10.7 32 24 32l45.3 0c3.9 0 7.2 2.8 7.9 6.6l52.1 286.3c6.2 34.2 36 59.1 70.8 59.1L456 384c13.3 0 24-10.7 24-24s-10.7-24-24-24l-255.9 0c-11.6 0-21.5-8.3-23.6-19.7l-5.1-28.3 303.6 0c30.8 0 57.2-21.9 62.9-52.2L568.9 69.9C572.6 50.2 557.5 32 537.4  … [truncated]
+     bh.definition = {
+       prefix: "fas",
+       iconName: Bh,
+       icon: [640, 512, xh, Vh, kh]
+     }, bh.faCartShopping = bh.definition, bh.prefix = "fas", bh.iconName = Bh, bh.width = 640, bh.height = 512, bh.ligatures = xh, bh.unicode = Vh, bh.svgPathData = kh, bh.aliases = xh
+   },
+   11328: (hh, bh) => {
+     var Bh = "check",
+       xh = [10003, 10004],
+       Vh = "f00c",
+       kh = "M434.8 70.1c14.3 10.4 17.5 30.4 7.1 44.7l-256 352c-5.5 7.6-14 12.3-23.4 13.1s-18.5-2.7-25.1-9.3l-128-128c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0l101.5 101.5 234-321.7c10.4-14.3 30.4-17.5 44.7-7.1z";
+     bh.c = {
+ ... (63 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/226.js` (Changed code · before: `L719-L740` → after: `L534-L542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65R534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65) · [After (L534-L542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/226.js#L534-L542) · [Before (L719-L740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/226.js#L719-L740)

```diff
-     var aZ = QZ(74),
-       sZ = QZ(23),
-       GZ = QZ(1900),
-       pZ = QZ(13366),
-       yZ = QZ(13375);
-     let rZ = null;
-     const NZ = () => rZ,
-       gZ = ZZ => {
-         (0, pZ.i)(rZ, ZZ) || (rZ = ZZ, sZ.l.jI(yZ.d, rZ))
-       },
-       IZ = () => {
-         const [ZZ, fZ] = (0, aZ.useState)(NZ);
-         return (0, GZ.i)(yZ.d, fZ), ZZ
-       };
-     let CZ = !1;
-     const KZ = ZZ => {
- ... (6 more removed lines; see GitHub link above)
+     var Bh = "circle-info",
+       xh = ["info-circle"],
+       Vh = "f05a",
+       kh = "M256 512a256 256 0 1 0 0-512 256 256 0 1 0 0 512zM224 160a32 32 0 1 1 64 0 32 32 0 1 1 -64 0zm-8 64l48 0c13.3 0 24 10.7 24 24l0 88 8 0c13.3 0 24 10.7 24 24s-10.7 24-24 24l-80 0c-13.3 0-24-10.7-24-24s10.7-24 24-24l24 0 0-64-24 0c-13.3 0-24-10.7-24-24s10.7-24 24-24z";
+     bh.definition = {
+       prefix: "fas",
+       iconName: Bh,
+       icon: [512, 512, xh, Vh, kh]
+     }, bh.faCircleInfo = bh.definition, bh.prefix = "fas", bh.iconName = Bh, bh.width = 512, bh.height = 512, bh.ligatures = xh, bh.unicode = Vh, bh.svgPathData = kh, bh.aliases = xh
```

#### 14. `bundles/bloxd.io/chunks/js/226.js` (Changed code · before: `L742-L750` → after: `L544-L546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65R544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65) · [After (L544-L546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/226.js#L544-L546) · [Before (L742-L750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/226.js#L742-L750)

```diff
-   13375: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       b: () => GZ,
-       d: () => aZ,
-       f: () => sZ,
-       i: () => yZ,
-       j: () => rZ,
-       n: () => NZ,
-       r: () => pZ
+   11358: (hh, bh) => {
+     Object.defineProperty(bh, "__esModule", {
+       value: !0
```

#### 15. `bundles/bloxd.io/chunks/js/226.js` (Changed code · before: `L752-L765` → after: `L548-L571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65R548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65) · [After (L548-L571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/226.js#L548-L571) · [Before (L752-L765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/226.js#L752-L765)

```diff
-     const aZ = "controllerActionHintChanged",
-       sZ = "controllerActionWheelHintChanged",
-       GZ = "controllerOpenChat",
-       pZ = "controllerSneakToggledChanged",
-       yZ = "controllerAttackLatchedChanged",
-       rZ = "controllerDropStackHoldChanged",
-       NZ = "controllerPickBlockHintChanged"
-   },
-   13293: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       c: () => pZ,
-       e: () => GZ,
-       f: () => rZ,
-       i: () => yZ
+     var Bh = "circle-plus",
+       xh = ["plus-circle"],
+       Vh = "f055",
+       kh = "M256 512a256 256 0 1 0 0-512 256 256 0 1 0 0 512zM232 344l0-64-64 0c-13.3 0-24-10.7-24-24s10.7-24 24-24l64 0 0-64c0-13.3 10.7-24 24-24s24 10.7 24 24l0 64 64 0c13.3 0 24 10.7 24 24s-10.7 24-24 24l-64 0 0 64c0 13.3-10.7 24-24 24s-24-10.7-24-24z";
+     bh.definition = {
+       prefix: "fas",
+       iconName: Bh,
+       icon: [512, 512, xh, Vh, kh]
+     }, bh.faCirclePlus = bh.definition, bh.prefix = "fas", bh.iconName = Bh, bh.width = 512, bh.height = 512, bh.ligatures = xh, bh.unicode = Vh, bh.svgPathData = kh, bh.aliases = xh
+   },
+   11362: (hh, bh) => {
+     var Bh = "circle-xmark",
+       xh = [61532, "times-circle", "xmark-circle"],
+       Vh = "f057",
+       kh = "M256 512a256 256 0 1 0 0-512 256 256 0 1 0 0 512zM167 167c9.4-9.4 24.6-9.4 33.9 0l55 55 55-55c9.4-9.4 24.6-9.4 33.9 0s9.4 24.6 0 33.9l-55 55 55 55c9.4 9.4 9.4 24.6 0 33.9s-24.6 9.4-33.9 0l-55-55-55 55c-9.4 9.4-24.6 9.4-33.9 0s-9.4-24.6 0-33.9l55-55-55-55c-9.4-9.4-9.4- … [truncated]
+     bh.c = {
+ ... (8 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/226.js` (Changed code · before: `L767-L791` → after: `L573-L581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65R573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65) · [After (L573-L581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/226.js#L573-L581) · [Before (L767-L791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/226.js#L767-L791)

```diff
-     var aZ = QZ(1900),
-       sZ = QZ(1857);
-     const GZ = "controllerInventoryCursorChanged",
-       pZ = {
-         showing: !1,
-         kind: null,
-         holding: !1,
-         slotHasItem: !1,
-         pressHints: null,
-         hasCategories: !1,
-         hasList: !1,
-         openButtonCloses: !1,
-         steppingSlots: !1,
-         quickMoveToHotbar: !1,
-         dropStackHold: null,
-         hotbarPicking: !1
- ... (9 more removed lines; see GitHub link above)
+     var Bh = "clock-rotate-left",
+       xh = ["history"],
+       Vh = "f1da",
+       kh = "M288 64c106 0 192 86 192 192S394 448 288 448c-65.2 0-122.9-32.5-157.6-82.3-10.1-14.5-30.1-18-44.6-7.9s-18 30.1-7.9 44.6C124.1 468.6 201 512 288 512 429.4 512 544 397.4 544 256S429.4 0 288 0C202.3 0 126.5 42.1 80 106.7L80 80c0-17.7-14.3-32-32-32S16 62.3 16 80l0 112c0 1 … [truncated]
+     bh.definition = {
+       prefix: "fas",
+       iconName: Bh,
+       icon: [576, 512, xh, Vh, kh]
+     }, bh.faClockRotateLeft = bh.definition, bh.prefix = "fas", bh.iconName = Bh, bh.width = 576, bh.height = 512, bh.ligatures = xh, bh.unicode = Vh, bh.svgPathData = kh, bh.aliases = xh
```

#### 17. `bundles/bloxd.io/chunks/js/226.js` (Changed code · before: `L793-L801` → after: `L583-L670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65R583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65) · [After (L583-L670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/226.js#L583-L670) · [Before (L793-L801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/226.js#L793-L801)

```diff
-   13285: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       d: () => CZ,
-       e: () => yZ,
-       g: () => rZ,
-       j: () => pZ,
-       n: () => GZ,
-       r: () => gZ,
-       s: () => IZ
+   11377: (hh, bh) => {
+     var Bh = "cloud-bolt",
+       xh = [127785, "thunderstorm"],
+       Vh = "f76c",
+       kh = "M0 224c0 53 43 96 96 96l38.6 0 124.1-111c12.2-10.9 28-17 44.4-17 44.6 0 76.5 43 63.7 85.7L354.1 320 416 320c53 0 96-43 96-96s-43-96-96-96c-.5 0-1.1 0-1.6 0 1.1-5.2 1.6-10.5 1.6-16 0-44.2-35.8-80-80-80-24.3 0-46.1 10.9-60.8 28-18.7-35.7-56.1-60-99.2-60-61.9 0-112 50.1- … [truncated]
+     bh.e = {
+       prefix: "fas",
+       iconName: Bh,
+       icon: [512, 512, xh, Vh, kh]
+     }, bh.g = bh.e
+   },
+   11385: (hh, bh) => {
+     var Bh = "cloud-fog",
+       xh = [127787, "fog"],
+       Vh = "f74e",
+       kh = "M32 224c0 53 43 96 96 96l320 0c53 0 96-43 96-96s-43-96-96-96c-.5 0-1.1 0-1.6 0 1.1-5.2 1.6-10.5 1.6-16 0-44.2-35.8-80-80-80-24.3 0-46.1 10.9-60.8 28-18.7-35.7-56.1-60-99.2-60-61.9 0-112 50.1-112 112 0 7.1 .7 14.1 1.9 20.8-38.3 12.6-65.9 48.7-65.9 91.2zM512 392c0-13.3- … [truncated]
+ ... (72 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/226.js` (Changed code · before: `L803-L827` → after: `L672-L680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65R672) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65) · [After (L672-L680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/226.js#L672-L680) · [Before (L803-L827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/226.js#L803-L827)

```diff
-     let aZ = null;
-     const sZ = new Set,
-       GZ = ZZ => (aZ = ZZ, () => {
-         if (aZ === ZZ) {
-           aZ = null;
-           for (const ZZ of sZ) ZZ()
-         }
-       }),
-       pZ = ZZ => (sZ.add(ZZ), () => {
-         sZ.delete(ZZ)
-       }),
-       yZ = () => aZ,
-       rZ = () => null !== aZ;
-     let NZ = null;
-     const gZ = ZZ => {
-         NZ = ZZ
- ... (9 more removed lines; see GitHub link above)
+     var Bh = "comment-dots",
+       xh = [128172, 62075, "commenting"],
+       Vh = "f4ad",
+       kh = "M256 480c141.4 0 256-107.5 256-240S397.4 0 256 0 0 107.5 0 240c0 54.3 19.2 104.3 51.6 144.5L2.8 476.8c-4.8 9-3.3 20 3.6 27.5s17.8 9.8 27.1 5.8l118.4-50.7C183.7 472.6 218.9 480 256 480zM128 208a32 32 0 1 1 0 64 32 32 0 1 1 0-64zm128 0a32 32 0 1 1 0 64 32 32 0 1 1 0-64z … [truncated]
+     bh.definition = {
+       prefix: "fas",
+       iconName: Bh,
+       icon: [512, 512, xh, Vh, kh]
+     }, bh.faCommentDots = bh.definition, bh.prefix = "fas", bh.iconName = Bh, bh.width = 512, bh.height = 512, bh.ligatures = xh, bh.unicode = Vh, bh.svgPathData = kh, bh.aliases = xh
```

#### 19. `bundles/bloxd.io/chunks/js/226.js` (Changed code · before: `L829-L832` → after: `L682-L714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65R682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65) · [After (L682-L714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/226.js#L682-L714) · [Before (L829-L832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/226.js#L829-L832)

```diff
-   13302: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       b: () => GZ,
-       d: () => pZ
+   11426: (hh, bh) => {
+     var Bh = "comment-smile",
+       xh = [],
+       Vh = "f4b4",
+       kh = "M256 480c141.4 0 256-107.5 256-240S397.4 0 256 0 0 107.5 0 240c0 54.3 19.2 104.3 51.6 144.5L2.8 476.8c-4.8 9-3.3 20 3.6 27.5s17.8 9.8 27.1 5.8l118.4-50.7C183.7 472.6 218.9 480 256 480zM192 160a32 32 0 1 1 0 64 32 32 0 1 1 0-64zm128 0a32 32 0 1 1 0 64 32 32 0 1 1 0-64z … [truncated]
+     bh.d = {
+       prefix: "fas",
+       iconName: Bh,
+       icon: [512, 512, xh, Vh, kh]
+     }, bh.h = bh.d
+   },
+   11433: (hh, bh, Bh) => {
+     var xh = Bh(11422);
+     bh.d = {
+       prefix: xh.prefix,
+       iconName: xh.iconName,
+ ... (17 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/226.js` (Changed code · before: `L834-L858` → after: `L716-L884`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65R716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65) · [After (L716-L884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/226.js#L716-L884) · [Before (L834-L858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/226.js#L834-L858)

```diff
-     var aZ = QZ(74);
-     const sZ = new WeakMap,
-       GZ = ZZ => {
-         var fZ, QZ;
-         return null !== (fZ = null === (QZ = sZ.get(ZZ)) || void 0 === QZ ? void 0 : QZ.current) && void 0 !== fZ ? fZ : null
-       },
-       pZ = (ZZ, fZ) => {
-         const QZ = (0, aZ.useRef)(fZ);
-         QZ.current = fZ;
-         const GZ = (0, aZ.useRef)(null);
-         (0, aZ.useEffect)((() => {
-           const fZ = ZZ.current,
-             aZ = GZ.current;
-           fZ !== aZ && (aZ && sZ.get(aZ) === QZ && sZ.delete(aZ), GZ.current = fZ, fZ && sZ.set(fZ, QZ))
-         })), (0, aZ.useEffect)((() => () => {
-           const ZZ = GZ.current;
- ... (9 more removed lines; see GitHub link above)
+     var Bh = "computer-mouse",
+       xh = [128433, "mouse"],
+       Vh = "f8cc",
+       kh = "M0 192l168 0 0-192-8 0C71.6 0 0 71.6 0 160l0 32zm0 48L0 352c0 88.4 71.6 160 160 160l64 0c88.4 0 160-71.6 160-160l0-112-384 0zm384-48l0-32C384 71.6 312.4 0 224 0l-8 0 0 192 168 0z";
+     bh.definition = {
+       prefix: "fas",
+       iconName: Bh,
+       icon: [384, 512, xh, Vh, kh]
+     }, bh.faComputerMouse = bh.definition, bh.prefix = "fas", bh.iconName = Bh, bh.width = 384, bh.height = 512, bh.ligatures = xh, bh.unicode = Vh, bh.svgPathData = kh, bh.aliases = xh
+   },
+   11453: (hh, bh) => {
+     var Bh = "cookie",
+       xh = [127850],
+       Vh = "f563",
+       kh = "M247.2 17c-22.1-3.1-44.6 .9-64.4 11.4l-74 39.5C89.1 78.4 73.2 94.9 63.4 115L26.7 190.6c-9.8 20.1-13 42.9-9.1 64.9l14.5 82.8c3.9 22.1 14.6 42.3 30.7 57.9l60.3 58.4c16.1 15.6 36.6 25.6 58.7 28.7l83 11.7c22.1 3.1 44.6-.9 64.4-11.4l74-39.5c19.7-10.5 35.6-27 45.4-47.2l36.7 … [truncated]
+     bh.e = {
+ ... (153 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/226.js` (Changed code · before: `L860-L870` → after: `L886-L894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65R886) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65) · [After (L886-L894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/226.js#L886-L894) · [Before (L860-L870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/226.js#L860-L870)

```diff
-     QZ(23);
-     var aZ = QZ(2631),
-       sZ = QZ(1857),
-       GZ = QZ(1845);
-     const pZ = ZZ => {
-         var fZ, QZ;
-         return (0, GZ.k)() && null !== (fZ = null === (QZ = (0, sZ.e)()) || void 0 === QZ ? void 0 : QZ.getGlyphForNoaAction(ZZ)) && void 0 !== fZ ? fZ : null
-       },
-       yZ = "controllerGlyph:",
-       rZ = ZZ => ZZ.startsWith(yZ);
-     GZ.d, aZ.e, aZ.c
+     var Bh = "ellipsis",
+       xh = ["ellipsis-h"],
+       Vh = "f141",
+       kh = "M0 256a56 56 0 1 1 112 0 56 56 0 1 1 -112 0zm168 0a56 56 0 1 1 112 0 56 56 0 1 1 -112 0zm224-56a56 56 0 1 1 0 112 56 56 0 1 1 0-112z";
+     bh.definition = {
+       prefix: "fas",
+       iconName: Bh,
+       icon: [448, 512, xh, Vh, kh]
+     }, bh.faEllipsis = bh.definition, bh.prefix = "fas", bh.iconName = Bh, bh.width = 448, bh.height = 512, bh.ligatures = xh, bh.unicode = Vh, bh.svgPathData = kh, bh.aliases = xh
```

#### 22. `bundles/bloxd.io/chunks/js/226.js` (Changed code · before: `L872-L876` → after: `L896-L986`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65R896) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65) · [After (L896-L986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/226.js#L896-L986) · [Before (L872-L876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/226.js#L872-L876)

```diff
-   12786: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       b: () => pZ,
-       c: () => rZ,
-       d: () => GZ
+   11569: (hh, bh, Bh) => {
+     var xh = Bh(11562);
+     bh.d = {
+       prefix: xh.prefix,
+       iconName: xh.iconName,
+       icon: [xh.width, xh.height, xh.aliases, xh.unicode, xh.svgPathData]
+     }, bh.h = bh.d, xh.prefix, xh.iconName, xh.width, xh.height, xh.aliases, xh.unicode, xh.svgPathData, xh.aliases
+   },
+   11578: (hh, bh) => {
+     var Bh = "exclamation",
+       xh = [10069, 10071, 61738],
+       Vh = "M64 432c22.1 0 40 17.9 40 40s-17.9 40-40 40-40-17.9-40-40c0-22.1 17.9-40 40-40zM64 0c26.5 0 48 21.5 48 48 0 .6 0 1.1 0 1.7l-16 304c-.9 17-15 30.3-32 30.3S33 370.7 32 353.7L16 49.7c0-.6 0-1.1 0-1.7 0-26.5 21.5-48 48-48z";
+     bh.e = {
+       prefix: "fas",
+       iconName: Bh,
+       icon: [128, 512, xh, "21", Vh]
+ ... (75 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/226.js` (Changed code · before: `L878-L938` → after: `L988-L1011`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65R988) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65) · [After (L988-L1011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/226.js#L988-L1011) · [Before (L878-L938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/226.js#L878-L938)

```diff
-     const aZ = (ZZ, fZ) => {
-         var QZ, aZ;
-         return null !== (QZ = ZZ && (null === (aZ = Object.getOwnPropertyDescriptor(ZZ, fZ)) || void 0 === aZ ? void 0 : aZ.get)) && void 0 !== QZ ? QZ : null
-       },
-       sZ = ZZ => {
-         const fZ = ZZ.vendorName;
-         return "string" === typeof fZ ? fZ : void 0
-       },
-       GZ = ZZ => {
-         const fZ = ZZ;
-         return {
-           index: fZ.index,
-           id: fZ.id,
-           connected: fZ.connected,
-           mapping: fZ.mapping,
-           buttons: Array.from(fZ.buttons, (ZZ => ({
- ... (45 more removed lines; see GitHub link above)
+     var Bh = "face-dizzy",
+       xh = ["dizzy"],
+       Vh = "f567",
+       kh = "M256 512a256 256 0 1 0 0-512 256 256 0 1 0 0 512zM134.1 153.9l25.9 25.9 25.9-25.9c7.8-7.8 20.5-7.8 28.3 0s7.8 20.5 0 28.3l-25.9 25.9 25.9 25.9c7.8 7.8 7.8 20.5 0 28.3s-20.5 7.8-28.3 0l-25.9-25.9-25.9 25.9c-7.8 7.8-20.5 7.8-28.3 0s-7.8-20.5 0-28.3l25.9-25.9-25.9-25.9c- … [truncated]
+     bh.definition = {
+       prefix: "fas",
+       iconName: Bh,
+       icon: [512, 512, xh, Vh, kh]
+     }, bh.faFaceDizzy = bh.definition, bh.prefix = "fas", bh.iconName = Bh, bh.width = 512, bh.height = 512, bh.ligatures = xh, bh.unicode = Vh, bh.svgPathData = kh, bh.aliases = xh
+   },
+   11638: (hh, bh) => {
+     var Bh = "face-raised-eyebrow",
+       xh = [],
+       Vh = "e388",
+       kh = "M0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0zm208 0a32 32 0 1 0 -64 0 32 32 0 1 0 64 0zm128 32a32 32 0 1 0 0-64 32 32 0 1 0 0 64zM160 360c0 13.3 10.7 24 24 24l144 0c13.3 0 24-10.7 24-24s-10.7-24-24-24l-144 0c-13.3 0-24 10.7-24 24zM343.1 170.8c5.6-2.8 12.3-2.8 17.9  … [truncated]
+     bh.e = {
+ ... (8 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/226.js` (Changed code · before: `L940-L978` → after: `L1013-L1044`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65R1013) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65) · [After (L1013-L1044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/226.js#L1013-L1044) · [Before (L940-L978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/226.js#L940-L978)

```diff
-     const aZ = {
-         min: .1,
-         max: .3
-       },
-       sZ = 1e3,
-       GZ = 100;
-     class pZ {
-       constructor() {
-         this.deadzone = 0, this.anchor = null, this.steadyMs = 0, this.lastMs = null, this.returning = !0, this.anchorLearned = !1
-       }
-       observe(ZZ, fZ) {
-         const QZ = null === this.lastMs ? 0 : Math.min(Math.max(0, fZ - this.lastMs), GZ);
-         this.lastMs = fZ;
-         const pZ = Math.hypot(ZZ.x, ZZ.y);
-         if (pZ >= aZ.max) return this.anchor = null, void(this.returning = !0);
-         pZ >= aZ.min || (this.returning = !1);
- ... (23 more removed lines; see GitHub link above)
+     var Bh = "face-smile",
+       xh = [128578, "smile"],
+       Vh = "f118",
+       kh = "M256 512a256 256 0 1 0 0-512 256 256 0 1 0 0 512zM165.4 321.9c20.4 28 53.4 46.1 90.6 46.1s70.2-18.1 90.6-46.1c7.8-10.7 22.8-13.1 33.5-5.3s13.1 22.8 5.3 33.5C356.3 390 309.2 416 256 416s-100.3-26-129.4-65.9c-7.8-10.7-5.4-25.7 5.3-33.5s25.7-5.4 33.5 5.3zM144 208a32 32 0 … [truncated]
+     bh.definition = {
+       prefix: "fas",
+       iconName: Bh,
+       icon: [512, 512, xh, Vh, kh]
+     }, bh.faFaceSmile = bh.definition, bh.prefix = "fas", bh.iconName = Bh, bh.width = 512, bh.height = 512, bh.ligatures = xh, bh.unicode = Vh, bh.svgPathData = kh, bh.aliases = xh
+   },
+   11645: (hh, bh) => {
+     var Bh = "face-worried",
+       xh = [],
+       Vh = "e3a3",
+       kh = "M256 512a256 256 0 1 0 0-512 256 256 0 1 0 0 512zm-73.6-97.5c-12.4 5.2-26.5-4.1-21.1-16.4 16-36.6 52.4-62.1 94.8-62.1s78.8 25.6 94.8 62.1c5.4 12.3-8.7 21.6-21.1 16.4-22.4-9.5-47.4-14.8-73.7-14.8s-51.3 5.3-73.7 14.8zM144 272a32 32 0 1 1 64 0 32 32 0 1 1 -64 0zm192-32a3 … [truncated]
+     bh.d = {
+ ... (16 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/226.js` (Changed code · before: `L980-L1019` → after: `L1046-L1074`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65R1046) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65) · [After (L1046-L1074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/226.js#L1046-L1074) · [Before (L980-L1019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/226.js#L980-L1019)

```diff
-     const aZ = ZZ => ({
-         pressed: ZZ,
-         value: ZZ ? 1 : 0
-       }),
-       sZ = ZZ => {
-         const fZ = fZ => {
-             var QZ;
-             return null !== (QZ = ZZ.buttons[fZ]) && void 0 !== QZ ? QZ : aZ(!1)
-           },
-           QZ = fZ => {
-             var QZ;
-             return null !== (QZ = ZZ.axes[fZ]) && void 0 !== QZ ? QZ : 0
-           },
-           sZ = ZZ.axes.length > 9,
-           GZ = sZ ? (ZZ => {
-             const fZ = 0 !== ZZ;
- ... (24 more removed lines; see GitHub link above)
+     var Bh = "feather-pointed",
+       xh = ["feather-alt"],
+       Vh = "f56b",
+       kh = "M475.3 .1c9.9-.8 19.6 3 26.6 10s10.8 16.7 10 26.6c-4 49.3-17.4 126.2-46.3 199.7-1.8 4.5-5.5 7.9-10.2 9.3L374.5 270c-3.9 1.2-6.5 4.7-6.5 8.8 0 5.1 4.1 9.2 9.2 9.2l38.6 0c12 0 19.7 12.8 13.5 23.1-4 6.7-8.3 13.2-12.7 19.6-2 2.9-5 5-8.4 6.1L310.5 366c-3.9 1.2-6.5 4.7-6.5  … [truncated]
+     bh.definition = {
+       prefix: "fas",
+       iconName: Bh,
+       icon: [512, 512, xh, Vh, kh]
+     }, bh.faFeatherPointed = bh.definition, bh.prefix = "fas", bh.iconName = Bh, bh.width = 512, bh.height = 512, bh.ligatures = xh, bh.unicode = Vh, bh.svgPathData = kh, bh.aliases = xh
+   },
+   11668: (hh, bh, Bh) => {
+     var xh = Bh(11673);
+     bh.b = {
+       prefix: xh.prefix,
+       iconName: xh.iconName,
+       icon: [xh.width, xh.height, xh.aliases, xh.unicode, xh.svgPathData]
+ ... (13 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/226.js` (Changed code · before: `L1021-L1034` → after: `L1076-L1084`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65R1076) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65) · [After (L1076-L1084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/226.js#L1076-L1084) · [Before (L1021-L1034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/226.js#L1021-L1034)

```diff
-     let aZ = null;
-     const sZ = function(ZZ) {
-         const fZ = {
-           cycle: ZZ,
-           canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
-         };
-         return aZ = fZ, () => {
-           aZ === fZ && (aZ = null)
-         }
-       },
-       GZ = () => {
-         var ZZ;
-         return null !== (ZZ = aZ) && void 0 !== ZZ && ZZ.canCycle() ? aZ.cycle : null
-       }
+     var Bh = "file-lines",
+       xh = [128441, 128462, 61686, "file-alt", "file-text"],
+       Vh = "f15c",
+       kh = "M0 64C0 28.7 28.7 0 64 0L213.5 0c17 0 33.3 6.7 45.3 18.7L365.3 125.3c12 12 18.7 28.3 18.7 45.3L384 448c0 35.3-28.7 64-64 64L64 512c-35.3 0-64-28.7-64-64L0 64zm208-5.5l0 93.5c0 13.3 10.7 24 24 24L325.5 176 208 58.5zM120 256c-13.3 0-24 10.7-24 24s10.7 24 24 24l144 0c13. … [truncated]
+     bh.definition = {
+       prefix: "fas",
+       iconName: Bh,
+       icon: [384, 512, xh, Vh, kh]
+     }, bh.faFileLines = bh.definition, bh.prefix = "fas", bh.iconName = Bh, bh.width = 384, bh.height = 512, bh.ligatures = xh, bh.unicode = Vh, bh.svgPathData = kh, bh.aliases = xh
```

#### 27. `bundles/bloxd.io/chunks/js/226.js` (Changed code · before: `L1036-L1044` → after: `L1086-L1192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65R1086) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65) · [After (L1086-L1192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/226.js#L1086-L1192) · [Before (L1036-L1044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/226.js#L1036-L1044)

```diff
-   13441: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       b: () => sZ,
-       c: () => pZ,
-       e: () => GZ,
-       h: () => aZ,
-       k: () => yZ,
-       o: () => NZ,
-       p: () => gZ
+   11691: (hh, bh, Bh) => {
+     var xh = Bh(11673);
+     bh.c = {
+       prefix: xh.prefix,
+       iconName: xh.iconName,
+       icon: [xh.width, xh.height, xh.aliases, xh.unicode, xh.svgPathData]
+     }, bh.e = bh.c, xh.prefix, xh.iconName, xh.width, xh.height, xh.aliases, xh.unicode, xh.svgPathData, xh.aliases
+   },
+   11698: (hh, bh) => {
+     var Bh = "film",
+       xh = [127902, 62368, "film-alt", "film-simple"],
+       Vh = "f008",
+       kh = "M0 96C0 60.7 28.7 32 64 32l320 0c35.3 0 64 28.7 64 64l0 320c0 35.3-28.7 64-64 64L64 480c-35.3 0-64-28.7-64-64L0 96zM48 368l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0c-8.8 0-16 7.2-16 16zm304-16c-8.8 0-16 7.2-16 16l0 32c0 8.8 7.2 16 1 … [truncated]
+     bh.b = {
+       prefix: "fas",
+       iconName: Bh,
+ ... (91 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/226.js` (Changed code · before: `L1046-L1060` → after: `L1194-L1217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65R1194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65) · [After (L1194-L1217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/226.js#L1194-L1217) · [Before (L1046-L1060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/226.js#L1046-L1060)

```diff
-     const aZ = "controllerActionWheelOpen",
-       sZ = "controllerActionWheelAim",
-       GZ = "controllerActionWheelCommit",
-       pZ = "controllerActionWheelClose",
-       yZ = "controllerActionWheelPick";
-     let rZ = !1;
-     const NZ = () => rZ,
-       gZ = ZZ => {
-         rZ = ZZ
-       }
-   },
-   13437: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       e: () => GZ,
-       h: () => sZ
+     var Bh = "gauge-high",
+       xh = [62461, "tachometer-alt", "tachometer-alt-fast"],
+       Vh = "f625",
+       kh = "M0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0zM288 96a32 32 0 1 0 -64 0 32 32 0 1 0 64 0zM256 416c35.3 0 64-28.7 64-64 0-16.2-6-31.1-16-42.3l69.5-138.9c5.9-11.9 1.1-26.3-10.7-32.2s-26.3-1.1-32.2 10.7L261.1 288.2c-1.7-.1-3.4-.2-5.1-.2-35.3 0-64 28.7-64 64s28.7 64 64  … [truncated]
+     bh.definition = {
+       prefix: "fas",
+       iconName: Bh,
+       icon: [512, 512, xh, Vh, kh]
+     }, bh.faGaugeHigh = bh.definition, bh.prefix = "fas", bh.iconName = Bh, bh.width = 512, bh.height = 512, bh.ligatures = xh, bh.unicode = Vh, bh.svgPathData = kh, bh.aliases = xh
+   },
+   11761: (hh, bh) => {
+     var Bh = "gavel",
+       xh = ["legal"],
+       Vh = "f0e3",
+       kh = "M169.6 153.4l-18.7-18.7c-12.5-12.5-12.5-32.8 0-45.3L265.6-25.4c12.5-12.5 32.8-12.5 45.3 0L329.6-6.6c12.5 12.5 12.5 32.8 0 45.3L214.9 153.4c-12.5 12.5-32.8 12.5-45.3 0zM276 211.7l-31.4-31.4 112-112 119.4 119.4-112 112-31.4-31.4-232 232c-15.6 15.6-40.9 15.6-56.6 0s-15.6 … [truncated]
+     bh.d = {
+ ... (8 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/226.js` (Changed code · before: `L1062-L1066` → after: `L1219-L1227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65R1219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65) · [After (L1219-L1227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/226.js#L1219-L1227) · [Before (L1062-L1066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/226.js#L1062-L1066)

```diff
-     let aZ = 0;
-     const sZ = () => {
-         aZ++
-       },
-       GZ = () => aZ
+     var Bh = "gear",
+       xh = [9881, "cog"],
+       Vh = "f013",
+       kh = "M195.1 9.5C198.1-5.3 211.2-16 226.4-16l59.8 0c15.2 0 28.3 10.7 31.3 25.5L332 79.5c14.1 6 27.3 13.7 39.3 22.8l67.8-22.5c14.4-4.8 30.2 1.2 37.8 14.4l29.9 51.8c7.6 13.2 4.9 29.8-6.5 39.9L447 233.3c.9 7.4 1.3 15 1.3 22.7s-.5 15.3-1.3 22.7l53.4 47.5c11.4 10.1 14 26.8 6.5 3 … [truncated]
+     bh.definition = {
+       prefix: "fas",
+       iconName: Bh,
+       icon: [512, 512, xh, Vh, kh]
+     }, bh.faGear = bh.definition, bh.prefix = "fas", bh.iconName = Bh, bh.width = 512, bh.height = 512, bh.ligatures = xh, bh.unicode = Vh, bh.svgPathData = kh, bh.aliases = xh
```

#### 30. `bundles/bloxd.io/chunks/js/226.js` (Changed code · before: `L1068-L1075` → after: `L1229-L1318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65R1229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65) · [After (L1229-L1318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/226.js#L1229-L1318) · [Before (L1068-L1075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/226.js#L1068-L1075)

```diff
-   13322: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       d: () => rZ,
-       h: () => sZ,
-       l: () => pZ,
-       n: () => GZ,
-       p: () => aZ,
-       r: () => NZ
+   11763: (hh, bh) => {
+     var Bh = [128142],
+       xh = "f3a5",
+       Vh = "M116.7 33.8c4.5-6.1 11.7-9.8 19.3-9.8l240 0c7.6 0 14.8 3.6 19.3 9.8l112 152c6.8 9.2 6.1 21.9-1.5 30.4l-232 256c-4.5 5-11 7.9-17.8 7.9s-13.2-2.9-17.8-7.9l-232-256c-7.7-8.5-8.3-21.2-1.5-30.4l112-152zm38.5 39.8c-3.3 2.5-4.2 7-2.1 10.5L210.5 179.8 63.3 192c-4.1 .3-7.3 3.8 … [truncated]
+     bh.d = {
+       prefix: "fas",
+       iconName: "gem",
+       icon: [512, 512, Bh, xh, Vh]
+     }, bh.g = bh.d
+   },
+   11768: (hh, bh) => {
+     var Bh = "gift",
+       xh = [127873],
+       Vh = "f06b",
+       kh = "M321.5 68.8C329.1 55.9 342.9 48 357.8 48l2.2 0c22.1 0 40 17.9 40 40s-17.9 40-40 40l-73.3 0 34.8-59.2zm-131 0l34.8 59.2-73.3 0c-22.1 0-40-17.9-40-40s17.9-40 40-40l2.2 0c14.9 0 28.8 7.9 36.3 20.8zm89.6-24.3l-24.1 41-24.1-41C215.7 16.9 186.1 0 154.2 0L152 0c-48.6 0-88 39 … [truncated]
+     bh.c = {
+ ... (74 more added lines; see GitHub link above)
```

#### 31. `bundles/bloxd.io/chunks/js/226.js` (Changed code · before: `L1077-L1089` → after: `L1320-L1480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65R1320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65) · [After (L1320-L1480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/226.js#L1320-L1480) · [Before (L1077-L1089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/226.js#L1077-L1089)

```diff
-     const aZ = "controllerQuickChatWheelOpen",
-       sZ = "controllerQuickChatWheelAim",
-       GZ = "controllerQuickChatWheelCommit",
-       pZ = "controllerQuickChatWheelClose";
-     let yZ = !1;
-     const rZ = () => yZ,
-       NZ = ZZ => {
-         yZ = ZZ
-       }
-   },
-   13456: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       b: () => qZ
+     var Bh = "hand-fist",
+       xh = [9994, "fist-raised"],
+       Vh = "f6de",
+       kh = "M160 0c17.7 0 32 14.3 32 32l0 112-64 0 0-112c0-17.7 14.3-32 32-32zM32 64c0-17.7 14.3-32 32-32S96 46.3 96 64l0 80-64 0 0-80zm192 0c0-17.7 14.3-32 32-32s32 14.3 32 32l0 96c0 17.7-14.3 32-32 32s-32-14.3-32-32l0-96zm96 64c0-17.7 14.3-32 32-32s32 14.3 32 32l0 64c0 17.7-14. … [truncated]
+     bh.definition = {
+       prefix: "fas",
+       iconName: Bh,
+       icon: [384, 512, xh, Vh, kh]
+     }, bh.faHandFist = bh.definition, bh.prefix = "fas", bh.iconName = Bh, bh.width = 384, bh.height = 512, bh.ligatures = xh, bh.unicode = Vh, bh.svgPathData = kh, bh.aliases = xh
+   },
+   12020: (hh, bh) => {
+     var Bh = "hand-holding-box",
+       xh = [],
+       Vh = "f47b",
+       kh = "M224 121.7L224 0 176 0c-26.5 0-48 21.5-48 48l0 160c0 26.5 21.5 48 48 48l224 0c26.5 0 48-21.5 48-48l0-160c0-26.5-21.5-48-48-48l-48 0 0 121.7c0 3.5-2.8 6.3-6.3 6.3-1.1 0-2.2-.3-3.1-.8l-46.6-26.6c-4.9-2.8-11-2.8-15.9 0l-46.6 26.6c-1 .5-2 .8-3.1 .8-3.5 0-6.3-2.8-6.3-6.3zM … [truncated]
+     bh.d = {
+ ... (145 more added lines; see GitHub link above)
```

#### 32. `bundles/bloxd.io/chunks/js/226.js` (Changed code · before: `L1091-L1173` → after: `L1482-L3052`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65R1482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65) · [After (L1482-L3052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/226.js#L1482-L3052) · [Before (L1091-L1173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/226.js#L1091-L1173)

```diff
-     var aZ = QZ(1608),
-       sZ = QZ(7364),
-       GZ = QZ(12786),
-       pZ = QZ(1864),
-       yZ = QZ(12783),
-       rZ = QZ(1872),
-       NZ = QZ(12793),
-       gZ = QZ(1241);
-     const IZ = 2e3,
-       CZ = 300,
-       KZ = .25,
-       vZ = ["keydown", "keyup", "pointerdown", "pointerup", "pointercancel", "touchstart", "wheel"],
-       uZ = ["pointermove", "touchmove"];
- 
-     function qZ() {
-       let ZZ = performance.now();
- ... (67 more removed lines; see GitHub link above)
+     var Bh = "hourglass",
+       xh = [9203, 62032, "hourglass-empty"],
+       Vh = "f254",
+       kh = "M0 32C0 14.3 14.3 0 32 0L352 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l0 11c0 42.4-16.9 83.1-46.9 113.1l-67.9 67.9 67.9 67.9c30 30 46.9 70.7 46.9 113.1l0 11c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 512c-17.7 0-32-14.3-32-32s14.3-32 32-32l0-11c0-42.4 16.9-83.1 46.9-113.1l67. … [truncated]
+     bh.definition = {
+       prefix: "fas",
+       iconName: Bh,
+       icon: [384, 512, xh, Vh, kh]
+     }, bh.faHourglass = bh.definition, bh.prefix = "fas", bh.iconName = Bh, bh.width = 384, bh.height = 512, bh.ligatures = xh, bh.unicode = Vh, bh.svgPathData = kh, bh.aliases = xh
+   },
+   11910: (hh, bh) => {
+     var Bh = "hourglass-clock",
+       xh = [],
+       Vh = "e41b",
+       kh = "M32 32C32 14.3 46.3 0 64 0L384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l0 11c0 42.4-16.9 83.1-46.9 113.1l-67.9 67.9 17.9 17.9c-14.4 16.5-26 35.6-34.1 56.4l-29-29-67.9 67.9c-18 18-28.1 42.4-28.1 67.9l0 11 118 0c6 23.3 16.3 45 30 64L64 512c-17.7 0-32-14.3-32-32s14.3-32 32- … [truncated]
+     bh.e = {
+ ... (1555 more added lines; see GitHub link above)
```

#### 33. `bundles/bloxd.io/chunks/js/226.js` (Changed code · before: `L1175` → after: `L3054-L3055`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65R3054) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65) · [After (L3054-L3055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/226.js#L3054-L3055) · [Before (L1175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/226.js#L1175)

```diff
-       c: () => pZ
+       b: () => Vh,
+       f: () => kh
```

#### 34. `bundles/bloxd.io/chunks/js/226.js` (Changed code · before: `L1177-L1194` → after: `L3057-L3064`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65R3057) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65) · [After (L3057-L3064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/226.js#L3057-L3064) · [Before (L1177-L1194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/226.js#L1177-L1194)

```diff
-     var aZ = QZ(13401),
-       sZ = QZ(472),
-       GZ = QZ(826);
- 
-     function pZ(ZZ) {
-       var fZ, QZ;
-       if ((0, sZ.I)(ZZ)) return !0;
-       const pZ = null !== (fZ = null === (QZ = GZ.siteUsedData[GZ.siteUsed]) || void 0 === QZ ? void 0 : QZ.adConfig.showRewardedAds) && void 0 !== fZ && fZ;
-       for (const sZ in ZZ) {
-         const fZ = ZZ[sZ];
-         if (null !== fZ && void 0 !== fZ && fZ.items)
-           for (const ZZ in fZ.items)
-             if ((0, aZ.g)(fZ.items[ZZ], pZ)) return !1
-       }
-       return !0
-     }
- ... (2 more removed lines; see GitHub link above)
+     var xh = {
+         prefix: "fas",
+         iconName: "shirt",
+         icon: [640, 512, [128085, "t-shirt", "tshirt"], "f553", "M320.2 112c44.2 0 80-35.8 80-80l53.5 0c17 0 33.3 6.7 45.3 18.7L617.6 169.4c12.5 12.5 12.5 32.8 0 45.3l-50.7 50.7c-12.5 12.5-32.8 12.5-45.3 0l-41.4-41.4 0 224c0 35.3-28.7 64-64 64l-192 0c-35.3 0-64-28.7-64-64l0-224-4 … [truncated]
+       },
+       Vh = xh,
+       kh = xh
+   }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/227.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/227.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-f78886e0c43ac7f001bb49cab333d5d2b37f178aa0ec8dc795abf8bdd6c4af2c)

#### 1. `bundles/bloxd.io/chunks/js/227.js` (Changed code · before: `L4-L12` → after: `L4-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-f78886e0c43ac7f001bb49cab333d5d2b37f178aa0ec8dc795abf8bdd6c4af2cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-f78886e0c43ac7f001bb49cab333d5d2b37f178aa0ec8dc795abf8bdd6c4af2c) · [After (L4-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/227.js#L4-L28) · [Before (L4-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/227.js#L4-L12)

```diff
-   42900: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       c: () => qZ,
-       e: () => hZ,
-       g: () => KZ,
-       i: () => nZ,
-       l: () => CZ,
-       o: () => oZ,
-       q: () => zZ
+   12839: (hh, bh) => {
+     var Bh = "youtube",
+       xh = [61802],
+       Vh = "f167",
+       kh = "M549.7 124.1C543.5 100.4 524.9 81.8 501.4 75.5 458.9 64 288.1 64 288.1 64S117.3 64 74.7 75.5C51.2 81.8 32.7 100.4 26.4 124.1 15 167 15 256.4 15 256.4s0 89.4 11.4 132.3c6.3 23.6 24.8 41.5 48.3 47.8 42.6 11.5 213.4 11.5 213.4 11.5s170.8 0 213.4-11.5c23.5-6.3 42-24.2 48. … [truncated]
+     bh.e = {
+       prefix: "fab",
+       iconName: Bh,
+       icon: [576, 512, xh, Vh, kh]
+     }, bh.h = bh.e
+   },
+   42101: (hh, bh) => {
+     var Bh = "anchor",
+       xh = [9875],
+       Vh = "f13d",
+       kh = "M288 64a32 32 0 1 0 0 64 32 32 0 1 0 0-64zM192 96c0-53 43-96 96-96s96 43 96 96c0 41.8-26.7 77.4-64 90.5l0 257.9c62.9-14.3 110.2-69.7 111.9-136.5l-16.1 14.1c-10 8.7-25.1 7.7-33.9-2.3s-7.7-25.1 2.3-33.9l64-56c9-7.9 22.6-7.9 31.6 0l64 56c10 8.7 11 23.9 2.3 33.9s-23.9 11- … [truncated]
+ ... (9 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/227.js` (Changed code · before: `L14-L97` → after: `L30-L141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-f78886e0c43ac7f001bb49cab333d5d2b37f178aa0ec8dc795abf8bdd6c4af2cR30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-f78886e0c43ac7f001bb49cab333d5d2b37f178aa0ec8dc795abf8bdd6c4af2c) · [After (L30-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/227.js#L30-L141) · [Before (L14-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/227.js#L14-L97)

```diff
-     var aZ = QZ(39794),
-       sZ = QZ(4607),
-       GZ = QZ(4610),
-       pZ = QZ(13327),
-       yZ = QZ(1900),
-       rZ = QZ(7099),
-       NZ = QZ(74),
-       gZ = QZ(92),
-       IZ = QZ(1395);
- 
-     function CZ() {
-       var ZZ;
-       return (0, yZ.k)(sZ.d, (0, sZ.u)()), (0, IZ.jsx)(IZ.Fragment, {
-         children: null === (ZZ = (0, sZ.u)()) || void 0 === ZZ ? void 0 : ZZ.content
-       })
-     }
- ... (68 more removed lines; see GitHub link above)
+     var Bh = "bolt",
+       xh = [9889, "zap"],
+       Vh = "f0e7",
+       kh = "M338.8-9.9c11.9 8.6 16.3 24.2 10.9 37.8L271.3 224 416 224c13.5 0 25.5 8.4 30.1 21.1s.7 26.9-9.6 35.5l-288 240c-11.3 9.4-27.4 9.9-39.3 1.3s-16.3-24.2-10.9-37.8L176.7 288 32 288c-13.5 0-25.5-8.4-30.1-21.1s-.7-26.9 9.6-35.5l288-240c11.3-9.4 27.4-9.9 39.3-1.3z";
+     bh.definition = {
+       prefix: "fas",
+       iconName: Bh,
+       icon: [448, 512, xh, Vh, kh]
+     }, bh.faBolt = bh.definition, bh.prefix = "fas", bh.iconName = Bh, bh.width = 448, bh.height = 512, bh.ligatures = xh, bh.unicode = Vh, bh.svgPathData = kh, bh.aliases = xh
+   },
+   11342: (hh, bh) => {
+     var Bh = "circle",
+       xh = [128308, 128309, 128992, 128993, 128994, 128995, 128996, 9679, 9898, 9899, 11044, 61708, 61915],
+       Vh = "f111",
+       kh = "M0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0z";
+     bh.b = {
+ ... (96 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/227.js` (Changed code · before: `L99-L118` → after: `L143-L252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-f78886e0c43ac7f001bb49cab333d5d2b37f178aa0ec8dc795abf8bdd6c4af2cR143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-f78886e0c43ac7f001bb49cab333d5d2b37f178aa0ec8dc795abf8bdd6c4af2c) · [After (L143-L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/227.js#L143-L252) · [Before (L99-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/227.js#L99-L118)

```diff
-     var aZ = QZ(7458),
-       sZ = QZ(7450);
- 
-     function GZ(ZZ) {
-       let {
-         children: fZ,
-         showing: QZ,
-         globallyUniqueKey: GZ,
-         alwaysMountChildren: pZ = !1,
-         doGameplayStartStopOnShow: yZ = !0,
-         keepsMovement: rZ = !1
-       } = ZZ;
-       return (0, sZ.b)(!0, QZ, GZ, rZ), (0, aZ.c)(yZ, QZ), QZ || pZ ? fZ : null
-     }
-   },
-   42908: (ZZ, fZ, QZ) => {
- ... (4 more removed lines; see GitHub link above)
+     var Bh = "plus",
+       xh = [10133, 61543, "add"],
+       Vh = "M256 64c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 160-160 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l160 0 0 160c0 17.7 14.3 32 32 32s32-14.3 32-32l0-160 160 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-160 0 0-160z";
+     bh.definition = {
+       prefix: "fas",
+       iconName: Bh,
+       icon: [448, 512, xh, "2b", Vh]
+     }, bh.faPlus = bh.definition, bh.prefix = "fas", bh.iconName = Bh, bh.width = 448, bh.height = 512, bh.ligatures = xh, bh.unicode = "2b", bh.svgPathData = Vh, bh.aliases = xh
+   },
+   12391: (hh, bh) => {
+     var Bh = "snowflake",
+       xh = [10052, 10054],
+       Vh = "f2dc",
+       kh = "M288.2 0c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 62.1-15-15c-9.4-9.4-24.6-9.4-33.9 0s-9.4 24.6 0 33.9l49 49 0 70.6-61.2-35.3-17.9-66.9c-3.4-12.8-16.6-20.4-29.4-17S95.3 98 98.7 110.8l5.5 20.5-53.7-31C35.2 91.5 15.6 96.7 6.8 112s-3.6 34.9 11.7 43.7l53.7 31-20.5 5.5c-12.8  … [truncated]
+     bh.e = {
+       prefix: "fas",
+ ... (94 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/227.js` (Changed code · before: `L120-L604` → after: `L254-L281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-f78886e0c43ac7f001bb49cab333d5d2b37f178aa0ec8dc795abf8bdd6c4af2cR254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-f78886e0c43ac7f001bb49cab333d5d2b37f178aa0ec8dc795abf8bdd6c4af2c) · [After (L254-L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/227.js#L254-L281) · [Before (L120-L604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/227.js#L120-L604)

```diff
-     var aZ = QZ(74);
- 
-     function sZ(ZZ) {
-       return yZ(ZZ, rZ)
-     }
- 
-     function GZ(ZZ) {
-       return yZ(ZZ, NZ)
-     }
- 
-     function pZ(ZZ) {
-       return `${Math.floor(ZZ/60)}:${String(ZZ%60).padStart(2,"0")}`
-     }
- 
-     function yZ(ZZ, fZ) {
-       const [, QZ] = (0, aZ.useState)(null);
- ... (469 more removed lines; see GitHub link above)
+     var Bh = "wifi",
+       xh = ["wifi-3", "wifi-strong"],
+       Vh = "f1eb",
+       kh = "M288 96c-90.9 0-173.2 36-233.7 94.6-12.7 12.3-33 12-45.2-.7s-12-33 .7-45.2C81.7 74.9 179.9 32 288 32S494.3 74.9 566.3 144.7c12.7 12.3 13 32.6 .7 45.2s-32.6 13-45.2 .7C461.2 132 378.9 96 288 96zM240 432a48 48 0 1 1 96 0 48 48 0 1 1 -96 0zM168 326.2c-11.7 13.3-31.9 14.5 … [truncated]
+     bh.definition = {
+       prefix: "fas",
+       iconName: Bh,
+       icon: [576, 512, xh, Vh, kh]
+     }, bh.faWifi = bh.definition, bh.prefix = "fas", bh.iconName = Bh, bh.width = 576, bh.height = 512, bh.ligatures = xh, bh.unicode = Vh, bh.svgPathData = kh, bh.aliases = xh
+   },
+   12678: (hh, bh) => {
+     var Bh = "wrench",
+       xh = [128295],
+       Vh = "f0ad",
+       kh = "M509.4 98.6c7.6-7.6 20.3-5.7 24.1 4.3 6.8 17.7 10.5 37 10.5 57.1 0 88.4-71.6 160-160 160-17.5 0-34.4-2.8-50.2-8L146.9 498.9c-28.1 28.1-73.7 28.1-101.8 0s-28.1-73.7 0-101.8L232 210.2c-5.2-15.8-8-32.6-8-50.2 0-88.4 71.6-160 160-160 20.1 0 39.4 3.7 57.1 10.5 10 3.8 11.8  … [truncated]
+     bh.e = {
+ ... (12 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/228.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/228.js` (56 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84ba)

#### 1. `bundles/bloxd.io/chunks/js/228.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84baR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84ba) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/228.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/228.js#L4)

```diff
-   42900: (ZZ, fZ, QZ) => {
+   13528: (hh, bh, Bh) => {
```

#### 2. `bundles/bloxd.io/chunks/js/228.js` (Changed code · before: `L8-L9` → after: `L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84baR7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84ba) · [After (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/228.js#L7) · [Before (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/228.js#L8-L9)

```diff
-       g: () => KZ,
-       i: () => nZ,
+       h: () => th,
```

#### 3. `bundles/bloxd.io/chunks/js/228.js` (Changed code · before: `L11-L12` → after: `L9-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84baR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84ba) · [After (L9-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/228.js#L9-L11) · [Before (L11-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/228.js#L11-L12)

```diff
-       o: () => oZ,
-       q: () => zZ
+       m: () => Hh,
+       p: () => Th,
+       t: () => Wh
```

#### 4. `bundles/bloxd.io/chunks/js/228.js` (Changed code · before: `L14-L22` → after: `L13-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84baR13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84ba) · [After (L13-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/228.js#L13-L21) · [Before (L14-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/228.js#L14-L22)

```diff
-     var aZ = QZ(39794),
-       sZ = QZ(4607),
-       GZ = QZ(4610),
-       pZ = QZ(13327),
-       yZ = QZ(1900),
-       rZ = QZ(7099),
-       NZ = QZ(74),
-       gZ = QZ(92),
-       IZ = QZ(1395);
+     Bh(52);
+     var xh = Bh(1326),
+       Vh = Bh.n(xh),
+       kh = Bh(747),
+       Oh = Bh(3645),
+       vh = Bh(1467),
+       Zh = Bh(5596),
+       Rh = Bh(13536),
+       nh = Bh(1364);
```

#### 5. `bundles/bloxd.io/chunks/js/228.js` (Changed code · before: `L24-L28` → after: `L23-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84baR23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84ba) · [After (L23-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/228.js#L23-L24) · [Before (L24-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/228.js#L24-L28)

```diff
-     function CZ() {
-       var ZZ;
-       return (0, yZ.k)(sZ.d, (0, sZ.u)()), (0, IZ.jsx)(IZ.Fragment, {
-         children: null === (ZZ = (0, sZ.u)()) || void 0 === ZZ ? void 0 : ZZ.content
-       })
+     function oh(hh) {
+       return (0, Rh.A)(hh, kh.p, Rh.i, Rh.m, Rh.o)
```

#### 6. `bundles/bloxd.io/chunks/js/228.js` (Changed code · before: `L32-L38` → after: `L28-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84baR28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84ba) · [After (L28-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/228.js#L28-L29) · [Before (L32-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/228.js#L32-L38)

```diff
-       var fZ;
-       let {
-         show: QZ
-       } = ZZ;
-       (0, yZ.k)(sZ.d, (0, sZ.u)());
-       const rZ = null === (fZ = (0, sZ.u)()) || void 0 === fZ ? void 0 : fZ.menu;
-       return (0, NZ.useEffect)((() => {
+       const bh = [];
+       for (let xh = 0; xh < kh.p; xh++) {
```

#### 7. `bundles/bloxd.io/chunks/js/228.js` (Changed code · before: `L40-L45` → after: `L31-L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84baR31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84ba) · [After (L31-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/228.js#L31-L33) · [Before (L40-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/228.js#L40-L45)

```diff
-         QZ || (null === rZ || void 0 === rZ || null === (ZZ = rZ.onClose) || void 0 === ZZ || ZZ.call(rZ), (0, GZ.o)())
-       }), [QZ, rZ]), (0, NZ.useEffect)((() => QZ ? (0, pZ.e)(GZ.v, GZ.e) : void 0), [QZ]), (0, IZ.jsx)(aZ.b, {
-         showing: QZ,
-         globallyUniqueKey: "clientGameMenu",
-         children: null === rZ || void 0 === rZ ? void 0 : rZ.content
-       })
+         bh.push(null !== (Bh = hh[xh]) && void 0 !== Bh ? Bh : null)
+       }
+       return bh
```

#### 8. `bundles/bloxd.io/chunks/js/228.js` (Changed code · before: `L50-L51` → after: `L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84baR37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84ba) · [After (L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/228.js#L37) · [Before (L50-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/228.js#L50-L51)

```diff
-       let fZ = vZ.get(ZZ);
-       return fZ || (fZ = new rZ.c, vZ.set(ZZ, fZ)), fZ
+       return hh.findIndex((hh => null !== hh))
```

#### 9. `bundles/bloxd.io/chunks/js/228.js` (Changed code · before: `L56` → after: `L42-L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84baR42) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84ba) · [After (L42-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/228.js#L42-L45) · [Before (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/228.js#L56)

```diff
-         placement: fZ = "bottom"
+         closed: bh,
+         closedDrawing: Bh,
+         closedHighlight: xh,
+         pad: kh = !1
```

#### 10. `bundles/bloxd.io/chunks/js/228.js` (Changed code · before: `L58-L64` → after: `L47-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84baR47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84ba) · [After (L47-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/228.js#L47-L51) · [Before (L58-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/228.js#L58-L64)

```diff
-       const QZ = (0, NZ.useRef)(null);
-       return (0, NZ.useLayoutEffect)((() => uZ(fZ).claim(QZ.current)), [fZ]), (0, IZ.jsx)("div", {
-         ref: QZ,
-         id: `clientGameHud-${fZ}`,
-         style: {
-           display: "contents"
-         }
+       return Vh()("EmoteWheelOverlay EmoteWheelOverlayInPlace", {
+         EmoteWheelOverlayPad: kh,
+         EmoteWheelOverlayClosed: bh,
+         EmoteWheelOverlayClosedDrawing: bh && Bh,
+         EmoteWheelOverlayClosedHighlight: bh && xh
```

#### 11. `bundles/bloxd.io/chunks/js/228.js` (Changed code · before: `L69` → after: `L56-L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84baR56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84ba) · [After (L56-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/228.js#L56-L64) · [Before (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/228.js#L69)

```diff
-       return (0, rZ.d)(uZ(ZZ))
+       return hh.flatMap((hh => {
+         const bh = null !== hh ? (0, Zh.d)("emote", hh) : null;
+         return null !== bh ? [bh] : []
+       }))
+     }
+ 
+     function fh(hh, bh, Bh) {
+       const xh = null !== bh ? hh[bh] : null;
+       return null !== xh ? (0, Oh.h)(xh).displayName : Bh("emotes:pickEmote")
```

#### 12. `bundles/bloxd.io/chunks/js/228.js` (Changed code · before: `L74-L75` → after: `L69-L72`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84baR69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84ba) · [After (L69-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/228.js#L69-L72) · [Before (L74-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/228.js#L74-L75)

```diff
-         children: fZ,
-         placement: QZ = "bottom"
+         slots: bh,
+         highlightedSlotIdx: Bh,
+         centreLabel: xh,
+         onSelect: Wh
```

#### 13. `bundles/bloxd.io/chunks/js/228.js` (Changed code · before: `L77-L87` → after: `L74-L81`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84baR74) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84ba) · [After (L74-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/228.js#L74-L81) · [Before (L77-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/228.js#L77-L87)

```diff
-       const aZ = zZ(QZ);
-       return aZ ? (0, gZ.createPortal)(fZ, aZ) : null
-     }
-     const oZ = new rZ.c;
- 
-     function nZ() {
-       const ZZ = (0, rZ.d)(oZ);
-       return (0, IZ.jsx)("div", {
-         className: "ClientGameTopCentre",
-         style: null === ZZ ? void 0 : {
-           "--top-hud-floor": `${ZZ}px`
+       const {
+         t: Th
+       } = (0, vh.D)();
+       return (0, nh.jsxs)("div", {
+         className: "EmoteWheel",
+         style: {
+           width: 2 * Rh.w + "rem",
+           height: 2 * Rh.w + "rem"
```

#### 14. `bundles/bloxd.io/chunks/js/228.js` (Changed code · before: `L89-L91` → after: `L83-L130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84baR83) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84ba) · [After (L83-L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/228.js#L83-L130) · [Before (L89-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/228.js#L89-L91)

```diff
-         children: (0, IZ.jsx)(qZ, {
-           placement: "topCentre"
-         })
+         children: [(0, nh.jsxs)("svg", {
+           className: "EmoteWheelSvg",
+           viewBox: `0 0 ${Rh.q} ${Rh.q}`,
+           children: [bh.map(((hh, bh) => (0, nh.jsx)("path", {
+             d: oh(bh),
+             "data-click-sound": Wh && null !== hh ? "on" : void 0,
+             className: Vh()("EmoteWheelWedge", {
+               EmoteWheelWedgeHighlighted: bh === Bh,
+               EmoteWheelWedgeDisabled: null === hh
+             }),
+             onClick: bh => {
+               bh.stopPropagation(), null !== hh && (null === Wh || void 0 === Wh || Wh(hh))
+             },
+             "aria-label": null !== hh ? (0, Oh.h)(hh).displayName : Th("emotes:emptySlot")
+           }, bh))), (0, nh.jsx)("circle", {
+             className: "EmoteWheelOuterRing",
+ ... (32 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/228.js` (Changed code · before: `L95` → after: `L134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84baR134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84ba) · [After (L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/228.js#L134) · [Before (L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/228.js#L95)

```diff
-   39794: (ZZ, fZ, QZ) => {
+   13525: (hh, bh, Bh) => {
```

#### 16. `bundles/bloxd.io/chunks/js/228.js` (Changed code · before: `L97` → after: `L136-L138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84baR136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84ba) · [After (L136-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/228.js#L136-L138) · [Before (L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/228.js#L97)

```diff
-       b: () => GZ
+       d: () => Ih,
+       g: () => Lh,
+       k: () => ph
```

#### 17. `bundles/bloxd.io/chunks/js/228.js` (Changed code · before: `L99-L100` → after: `L140-L162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84baR140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84ba) · [After (L140-L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/228.js#L140-L162) · [Before (L99-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/228.js#L99-L100)

```diff
-     var aZ = QZ(7458),
-       sZ = QZ(7450);
+     var xh = Bh(52),
+       Vh = Bh(7492),
+       kh = Bh(1388),
+       Oh = Bh(1910),
+       vh = Bh(23),
+       Zh = Bh(6928),
+       Rh = Bh(3645),
+       nh = Bh(747),
+       oh = Bh(2639),
+       Wh = Bh(2706),
+       Th = Bh(1467),
+       Hh = Bh(19),
+       th = Bh(2129),
+       fh = Bh(13528),
+       Xh = Bh(13542),
+       Kh = Bh(13536),
+ ... (7 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/228.js` (Changed code · before: `L102-L111` → after: `L164-L169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84baR164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84ba) · [After (L164-L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/228.js#L164-L169) · [Before (L102-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/228.js#L102-L111)

```diff
-     function GZ(ZZ) {
-       let {
-         children: fZ,
-         showing: QZ,
-         globallyUniqueKey: GZ,
-         alwaysMountChildren: pZ = !1,
-         doGameplayStartStopOnShow: yZ = !0,
-         keepsMovement: rZ = !1
-       } = ZZ;
-       return (0, sZ.b)(!0, QZ, GZ, rZ), (0, aZ.c)(yZ, QZ), QZ || pZ ? fZ : null
+     function Lh() {
+       return null !== Qh
+     }
+ 
+     function ph() {
+       return "pad" === Qh
```

#### 19. `bundles/bloxd.io/chunks/js/228.js` (Changed code · before: `L114` → after: `L327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84baR327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84ba) · [After (L327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/228.js#L327) · [Before (L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/228.js#L114)

```diff
-   13327: (ZZ, fZ, QZ) => {
+   13484: (hh, bh, Bh) => {
```

#### 20. `bundles/bloxd.io/chunks/js/228.js` (Changed code · before: `L116-L117` → after: `L329-L330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84baR329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84ba) · [After (L329-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/228.js#L329-L330) · [Before (L116-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/228.js#L116-L117)

```diff
-       c: () => GZ,
-       e: () => sZ
+       b: () => Oh,
+       c: () => kh
```

#### 21. `bundles/bloxd.io/chunks/js/228.js` (Changed code · before: `L119-L132` → after: `L332-L335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84baR332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84ba) · [After (L332-L335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/228.js#L332-L335) · [Before (L119-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/228.js#L119-L132)

```diff
-     let aZ = null;
-     const sZ = function(ZZ) {
-         const fZ = {
-           cycle: ZZ,
-           canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
-         };
-         return aZ = fZ, () => {
-           aZ === fZ && (aZ = null)
-         }
-       },
-       GZ = () => {
-         var ZZ;
-         return null !== (ZZ = aZ) && void 0 !== ZZ && ZZ.canCycle() ? aZ.cycle : null
-       }
+     var xh = Bh(2613);
+     const Vh = /^(?:Key[A-Z]|Digit[0-9]|Arrow(?:Up|Down|Left|Right)|Space)$/,
+       kh = hh => "string" === typeof hh.icon && "" !== hh.icon && "string" === typeof hh.keycode && Vh.test(hh.keycode),
+       Oh = hh => "Space" === hh ? "_" : xh.h[hh]
```

#### 22. `bundles/bloxd.io/chunks/js/228.js` (Changed code · before: `L134` → after: `L337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84baR337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84ba) · [After (L337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/228.js#L337) · [Before (L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/228.js#L134)

```diff
-   66001: (ZZ, fZ, QZ) => {
+   13542: (hh, bh, Bh) => {
```

#### 23. `bundles/bloxd.io/chunks/js/228.js` (Changed code · before: `L136-L142` → after: `L339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84baR339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84ba) · [After (L339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/228.js#L339) · [Before (L136-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/228.js#L136-L142)

```diff
-       c: () => rZ,
-       f: () => pZ,
-       h: () => yZ,
-       l: () => NZ,
-       p: () => IZ,
-       s: () => CZ,
-       u: () => gZ
+       b: () => Vh
```

#### 24. `bundles/bloxd.io/chunks/js/228.js` (Changed code · before: `L144-L146` → after: `L341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84baR341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84ba) · [After (L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/228.js#L341) · [Before (L144-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/228.js#L144-L146)

```diff
-     const aZ = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
-       sZ = [0, 1, 2, 0, 2, 3],
-       GZ = [4, 5];
+     var xh = Bh(19);
```

#### 25. `bundles/bloxd.io/chunks/js/228.js` (Changed code · before: `L148-L149` → after: `L343-L344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84baR343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84ba) · [After (L343-L344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/228.js#L343-L344) · [Before (L148-L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/228.js#L148-L149)

```diff
-     function pZ(ZZ, fZ, QZ, aZ, sZ) {
-       for (let pZ = 0; pZ < 6; pZ++) GZ.includes(pZ) === sZ && KZ(ZZ, fZ, QZ, aZ, pZ)
+     function Vh() {
+       return !xh.d.get("isTouchScreen") && null !== document.pointerLockElement
```

#### 26. `bundles/bloxd.io/chunks/js/228.js` (Changed code · before: `L152-L153` → after: `L369-L384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84baR369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84ba) · [After (L369-L384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/228.js#L369-L384) · [Before (L152-L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/228.js#L152-L153)

```diff
-     function yZ(ZZ, fZ, QZ, aZ) {
-       for (let sZ = 0; sZ < 6; sZ++) KZ(ZZ, fZ, QZ, aZ, sZ)
+     function Hh(hh, bh) {
+       let {
+         lowPriority: Bh = !1
+       } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
+       const xh = hh.map((hh => {
+         const bh = new Image;
+         return Bh && (bh.fetchPriority = "low"), bh.src = hh, bh.decode().catch((() => {}))
+       }));
+       return new Promise((hh => {
+         const Bh = setTimeout((() => {
+           hh("timed out")
+         }), bh);
+         Promise.all(xh).then((() => {
+           clearTimeout(Bh), hh("decoded")
+         }))
+       }))
```

#### 27. `bundles/bloxd.io/chunks/js/228.js` (Changed code · before: `L156-L165` → after: `L387-L394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84baR387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84ba) · [After (L387-L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/228.js#L387-L394) · [Before (L156-L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/228.js#L156-L165)

```diff
-     function rZ(ZZ, fZ, QZ, aZ, sZ) {
-       for (let GZ = 0; GZ < 3; GZ++) {
-         const [pZ, rZ] = [(GZ + 1) % 3, (GZ + 2) % 3];
-         for (const NZ of [-1, 1])
-           for (const gZ of [-1, 1]) {
-             const IZ = [QZ[0], QZ[1], QZ[2]];
-             IZ[pZ] += NZ * aZ[pZ] / 2, IZ[rZ] += gZ * aZ[rZ] / 2;
-             const CZ = [sZ, sZ, sZ];
-             CZ[GZ] = aZ[GZ] + sZ, yZ(ZZ, fZ, IZ, CZ)
-           }
+     function th(hh) {
+       let bh = 0,
+         Bh = 0;
+       const xh = () => {
+         bh++, bh > Wh ? hh() : Bh = requestAnimationFrame(xh)
+       };
+       return Bh = requestAnimationFrame(xh), () => {
+         cancelAnimationFrame(Bh)
```

#### 28. `bundles/bloxd.io/chunks/js/228.js` (Changed code · before: `L169-L200` → after: `L398-L406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84baR398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84ba) · [After (L398-L406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/228.js#L398-L406) · [Before (L169-L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/228.js#L169-L200)

```diff
-     function NZ(ZZ, fZ, QZ, GZ, pZ) {
-       for (let yZ = 0; yZ < 6; yZ++)
-         for (const rZ of [0, 1]) {
-           const [NZ, gZ, IZ] = [rZ + 2, rZ + 1, (rZ + 3) % 4], CZ = ZZ.length / 3;
-           for (const [fZ, sZ] of [
-               [rZ, gZ],
-               [NZ, gZ],
-               [NZ, IZ],
-               [rZ, IZ]
-             ])
-             for (let rZ = 0; rZ < 3; rZ++) {
-               const NZ = aZ[3 * (4 * yZ + fZ) + rZ],
-                 gZ = aZ[3 * (4 * yZ + sZ) + rZ];
-               ZZ.push((NZ + (gZ - NZ) * pZ) * GZ / 2 + QZ[rZ])
-             }
-           for (const ZZ of sZ) fZ.push(CZ + ZZ)
- ... (16 more removed lines; see GitHub link above)
+     function fh(hh) {
+       let bh = () => {};
+       const Bh = () => {
+         bh = (0, Rh.h)((bh => {
+           bh.timeRemaining() < Th ? Bh() : hh()
+         }))
+       };
+       return Bh(), () => {
+         bh()
```

#### 29. `bundles/bloxd.io/chunks/js/228.js` (Changed code · before: `L205-L213` → after: `L410-L422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84baR410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84ba) · [After (L410-L422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/228.js#L410-L422) · [Before (L205-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/228.js#L205-L213)

```diff
-     function IZ(ZZ, fZ, QZ) {
-       const aZ = fZ[0][0],
-         sZ = [],
-         GZ = [];
-       for (const [pZ, rZ] of fZ) yZ(sZ, GZ, [pZ[0] - aZ[0], pZ[1] - aZ[1], pZ[2] - aZ[2]], rZ);
-       return ZZ.createGameMesh({
-         positions: sZ,
-         indices: GZ
-       }, QZ, aZ)
+     function Xh(hh, bh) {
+       let Bh = () => {},
+         xh = null;
+       const Vh = () => {
+         Bh = hh((() => {
+           const hh = (0, nh.f)();
+           null !== hh ? (xh = hh, bh(hh)) : Bh = (0, nh.x)(Vh)
+         }))
+       };
+       return Vh(), () => {
+         var hh;
+         Bh(), null === (hh = xh) || void 0 === hh || hh()
+       }
```

#### 30. `bundles/bloxd.io/chunks/js/228.js` (Changed code · before: `L216-L223` → after: `L425-L439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84baR425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84ba) · [After (L425-L439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/228.js#L425-L439) · [Before (L216-L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/228.js#L216-L223)

```diff
-     function CZ(ZZ, fZ, QZ, aZ) {
-       const sZ = [],
-         GZ = [];
-       for (const [pZ, rZ, NZ, gZ, IZ, CZ] of fZ) yZ(sZ, GZ, [gZ + .5, IZ + .5, CZ + .5], [pZ, rZ, NZ]);
-       return ZZ.createGameMesh({
-         positions: sZ,
-         indices: GZ
-       }, QZ, aZ)
+     function Kh(hh, bh) {
+       return Xh((bh => function(hh, bh) {
+         let Bh, xh = !1,
+           Vh = () => {};
+         const kh = () => {
+           if (xh) return;
+           const Oh = hh.pollMsUntilIdle();
+           Oh > 0 ? Bh = setTimeout(kh, Oh) : Vh = (0, Rh.h)((Bh => {
+             xh || (Bh.timeRemaining() < Th || hh.pollMsUntilIdle() > 0 ? kh() : bh())
+           }))
+         };
+         return kh(), () => {
+           xh = !0, clearTimeout(Bh), Vh()
+         }
+       }(hh, bh)), bh)
```

#### 31. `bundles/bloxd.io/chunks/js/228.js` (Changed code · before: `L226-L230` → after: `L442-L512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84baR442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84ba) · [After (L442-L512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/228.js#L442-L512) · [Before (L226-L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/228.js#L226-L230)

```diff
-     function KZ(ZZ, fZ, QZ, GZ, pZ) {
-       let [yZ, rZ, NZ] = QZ, [gZ, IZ, CZ] = GZ;
-       const KZ = ZZ.length / 3;
-       for (let sZ = 4 * pZ; sZ < 4 * pZ + 4; sZ++) ZZ.push(aZ[3 * sZ] * gZ / 2 + yZ, aZ[3 * sZ + 1] * IZ / 2 + rZ, aZ[3 * sZ + 2] * CZ / 2 + NZ);
-       for (const aZ of sZ) fZ.push(KZ + aZ)
+     function mh(hh, bh) {
+       let {
+         drawsOnShow: Bh = !1,
+         keepsWatching: Rh = !1
+       } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
+       const nh = Bh || Rh,
+         oh = (0, Vh.m)(),
+         [Wh, Th] = (0, xh.useState)((() => oh.shown || !nh && Oh.d.get("isAppSkipped"))),
+         [Hh, fh] = (0, xh.useState)(!1);
+       return (0, xh.useEffect)((() => {
+         if (Wh) return;
+         let Bh, xh = !1,
+           Vh = () => {},
+           Hh = performance.now(),
+           Xh = () => {},
+           mh = !nh,
+ ... (55 more added lines; see GitHub link above)
```

#### 32. `bundles/bloxd.io/chunks/js/228.js` (Changed code · before: `L233` → after: `L515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84baR515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84ba) · [After (L515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/228.js#L515) · [Before (L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/228.js#L233)

```diff
-   66216: (ZZ, fZ, QZ) => {
+   13536: (hh, bh, Bh) => {
```

#### 33. `bundles/bloxd.io/chunks/js/228.js` (Changed code · before: `L235` → after: `L517-L528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84baR517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84ba) · [After (L517-L528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/228.js#L517-L528) · [Before (L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/228.js#L235)

```diff
-       c: () => yZ
+       A: () => Hh,
+       D: () => oh,
+       H: () => nh,
+       J: () => Wh,
+       M: () => Th,
+       e: () => kh,
+       i: () => vh,
+       m: () => Rh,
+       o: () => Zh,
+       q: () => Oh,
+       s: () => Vh,
+       w: () => xh
```

#### 34. `bundles/bloxd.io/chunks/js/228.js` (Changed code · before: `L237-L253` → after: `L530-L551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84baR530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84ba) · [After (L530-L551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/228.js#L530-L551) · [Before (L237-L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/228.js#L237-L253)

```diff
-     var aZ = QZ(66207);
-     const sZ = 5,
-       GZ = [0, 0, 0],
-       pZ = {
-         x: 0,
-         y: 0,
-         distSq: 0
-       };
- 
-     function yZ(ZZ, fZ, QZ, yZ, rZ, NZ) {
-       let [gZ, IZ, CZ] = yZ;
-       const KZ = (gZ + .5 - QZ[0]) ** 2 + (IZ - QZ[1]) ** 2 + (CZ + .5 - QZ[2]) ** 2;
-       let vZ = null;
-       KZ <= NZ ** 2 && (GZ[0] = gZ + .5, GZ[1] = IZ + rZ, GZ[2] = CZ + .5, vZ = fZ.projectWorldPosToViewport(GZ));
-       const uZ = null !== vZ && vZ.x > -sZ && vZ.x < 100 + sZ && vZ.y > -sZ && vZ.y < 100 + sZ;
-       return (0, aZ.d)(ZZ, !uZ), uZ ? (pZ.x = vZ.x, pZ.y = vZ.y, pZ.distSq = KZ, pZ) : null
- ... (1 more removed lines; see GitHub link above)
+     const xh = 14,
+       Vh = 6,
+       kh = (xh + Vh) / 2,
+       Oh = 200,
+       vh = Oh / 2,
+       Zh = Oh / 2 - 1,
+       Rh = Vh / xh * (Oh / 2),
+       nh = (hh, bh) => -Math.PI / 2 + 2 * hh * Math.PI / bh,
+       oh = (hh, bh, Bh) => {
+         const xh = 2 * Math.PI / Bh;
+         return (Math.round((Math.atan2(bh, hh) + Math.PI / 2) / xh) % Bh + Bh) % Bh
+       },
+       Wh = .5,
+       Th = (hh, bh, Bh) => Math.hypot(hh.x, hh.y) < Wh ? Bh : oh(hh.x, hh.y, bh),
+       Hh = (hh, bh, Bh, xh, Vh) => {
+         const kh = Math.PI / bh,
+ ... (6 more added lines; see GitHub link above)
```

#### 35. `bundles/bloxd.io/chunks/js/228.js` (Changed code · before: `L255` → after: `L553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84baR553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84ba) · [After (L553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/228.js#L553) · [Before (L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/228.js#L255)

```diff
-   66207: (ZZ, fZ, QZ) => {
+   13561: (hh, bh, Bh) => {
```

#### 36. `bundles/bloxd.io/chunks/js/228.js` (Changed code · before: `L257-L258` → after: `L555-L557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84baR555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84ba) · [After (L555-L557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/228.js#L555-L557) · [Before (L257-L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/228.js#L257-L258)

```diff
-       c: () => pZ,
-       d: () => GZ
+       e: () => oh,
+       g: () => Th,
+       i: () => Hh
```

#### 37. `bundles/bloxd.io/chunks/js/228.js` (Changed code · before: `L260` → after: `L559-L568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84baR559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84ba) · [After (L559-L568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/228.js#L559-L568) · [Before (L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/228.js#L260)

```diff
-     const aZ = new WeakMap;
+     var xh = Bh(52),
+       Vh = Bh(19),
+       kh = Bh(13563),
+       Oh = Bh(13572),
+       vh = Bh(5554),
+       Zh = Bh(13528),
+       Rh = Bh(13577),
+       nh = Bh(2275);
+     const oh = 150,
+       Wh = 1e3;
```

#### 38. `bundles/bloxd.io/chunks/js/228.js` (Changed code · before: `L262-L268` → after: `L570-L572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84baR570) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84ba) · [After (L570-L572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/228.js#L570-L572) · [Before (L262-L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/228.js#L262-L268)

```diff
-     function sZ(ZZ) {
-       let fZ = aZ.get(ZZ);
-       return fZ || (fZ = {
-         hidden: ZZ.hidden,
-         x: NaN,
-         y: NaN
-       }, aZ.set(ZZ, fZ)), fZ
+     function Th() {
+       const hh = (0, nh.i)("wheelClosedDraw");
+       return "zero" === hh || "off" === hh ? hh : "nearZero"
```

#### 39. `bundles/bloxd.io/chunks/js/228.js` (Changed code · before: `L272-L273` → after: `L576-L650`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84baR576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84ba) · [After (L576-L650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/228.js#L576-L650) · [Before (L272-L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/228.js#L272-L273)

```diff
-       const QZ = sZ(ZZ);
-       QZ.hidden !== fZ && (QZ.hidden = fZ, ZZ.hidden = fZ)
+       const [Bh, nh] = (0, xh.useState)(!1), [Hh, th] = (0, xh.useState)(!1), [fh, Xh] = (0, xh.useState)(null), [Kh, mh] = (0, xh.useState)(0), wh = (0, xh.useRef)(null), lh = (0, xh.useRef)(hh);
+       lh.current = hh;
+       const Ch = (0, xh.useRef)(bh);
+       Ch.current = bh;
+       const ih = (0, xh.useRef)(!1),
+         Yh = (0, xh.useCallback)((() => {
+           ih.current && (ih.current = !1, (0, Rh.g)(lh.current))
+         }), []);
+       (0, xh.useEffect)((() => Yh), [Yh]);
+       const Qh = (0, xh.useCallback)((hh => {
+         const bh = wh.current;
+         ih.current = !0, (0, Rh.o)(hh, lh.current, null !== bh), null !== bh && (bh(), mh((hh => hh + 1))), nh(!0)
+       }), []);
+       return (0, xh.useEffect)((() => {
+         const hh = Th();
+         if ("off" === hh) return void(0, Rh.d)();
+ ... (59 more added lines; see GitHub link above)
```

#### 40. `bundles/bloxd.io/chunks/js/228.js` (Changed code · before: `L276-L278` → after: `L661-L666`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84baR661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84ba) · [After (L661-L666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/228.js#L661-L666) · [Before (L276-L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/228.js#L276-L278)

```diff
-     function pZ(ZZ, fZ, QZ) {
-       const aZ = sZ(ZZ);
-       aZ.x === fZ && aZ.y === QZ || (aZ.x = fZ, aZ.y = QZ, ZZ.style.translate = `${fZ}vw ${QZ}vh`)
+     function Oh() {
+       const hh = (0, kh.h)("shopInfo"),
+         [, bh] = (0, xh.useState)((() => (0, Vh.c)(hh)));
+       return (0, kh.g)("shopInfo", (hh => {
+         bh((0, Vh.c)(hh))
+       })), !(0, Vh.c)(hh)
```

#### 41. `bundles/bloxd.io/chunks/js/228.js` (Changed code · before: `L281` → after: `L669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84baR669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84ba) · [After (L669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/228.js#L669) · [Before (L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/228.js#L281)

```diff
-   66198: (ZZ, fZ, QZ) => {
+   13480: (hh, bh, Bh) => {
```

#### 42. `bundles/bloxd.io/chunks/js/228.js` (Changed code · before: `L295-L298` → after: `L751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84baR751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84ba) · [After (L751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/228.js#L751) · [Before (L295-L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/228.js#L295-L298)

```diff
-       r: () => pZ,
-       t: () => GZ,
-       v: () => KZ,
-       z: () => cZ
+       r: () => Oh
```

#### 43. `bundles/bloxd.io/chunks/js/228.js` (Changed code · before: `L300-L360` → after: `L753-L770`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84baR753) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84ba) · [After (L753-L770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/228.js#L753-L770) · [Before (L300-L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/228.js#L300-L360)

```diff
-     var aZ = QZ(10341);
- 
-     function sZ(ZZ) {
-       return Math.floor(ZZ).toLocaleString("en-US")
-     }
-     const GZ = 2e3,
-       pZ = .005,
-       yZ = .001,
-       rZ = 2,
-       NZ = "Fluid Tank",
-       gZ = "Coolant Mixer",
-       IZ = 144;
- 
-     function CZ(ZZ) {
-       const fZ = ZZ.split("|")[0];
-       return (0, aZ.n)(fZ) ? fZ === aZ.c ? "cryo" : "water" : null
- ... (45 more removed lines; see GitHub link above)
+     const xh = "controllerActionHintChanged",
+       Vh = "controllerActionWheelHintChanged",
+       kh = "controllerOpenChat",
+       Oh = "controllerSneakToggledChanged",
+       vh = "controllerAttackLatchedChanged",
+       Zh = "controllerDropStackHoldChanged",
+       Rh = "controllerPickBlockHintChanged"
+   },
+   13417: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       e: () => Oh,
+       g: () => kh,
+       k: () => Zh,
+       l: () => vh
+     });
+     var xh = Bh(1910),
+ ... (2 more added lines; see GitHub link above)
```

#### 44. `bundles/bloxd.io/chunks/js/228.js` (Changed code · before: `L362-L406` → after: `L772-L809`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84baR772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84ba) · [After (L772-L809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/228.js#L772-L809) · [Before (L362-L406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/228.js#L362-L406)

```diff
-         Condenser: {
-           kind: "Condenser",
-           opMs: 2e3,
-           inputSlot: null,
-           fuelSlot: null,
-           outputSlots: [],
-           recipes: [],
-           powerPerOp: 60,
-           fluidMade: 12,
-           couplable: !0,
-           couplerSlot: 0
-         },
-         Centrifuge: {
-           kind: "Centrifuge",
-           opMs: 12e3,
-           inputSlot: 0,
- ... (29 more removed lines; see GitHub link above)
+         showing: !1,
+         kind: null,
+         holding: !1,
+         slotHasItem: !1,
+         pressHints: null,
+         hasCategories: !1,
+         hasList: !1,
+         openButtonCloses: !1,
+         steppingSlots: !1,
+         quickMoveToHotbar: !1,
+         dropStackHold: null,
+         hotbarPicking: !1
+       },
+       vh = () => {
+         var hh, bh;
+         return (0, xh.i)(kh, null !== (hh = null === (bh = (0, Vh.g)()) || void 0 === bh ? void 0 : bh.getInventoryCursorState()) && void 0 !== hh ? hh : Oh)
+ ... (22 more added lines; see GitHub link above)
```

#### 45. `bundles/bloxd.io/chunks/js/228.js` (Changed code · before: `L408-L420` → after: `L811-L828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84baR811) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84ba) · [After (L811-L828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/228.js#L811-L828) · [Before (L408-L420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/228.js#L408-L420)

```diff
-       };
- 
-     function nZ(ZZ, fZ) {
-       return 1e3 * (null !== fZ && void 0 !== fZ ? fZ : 0) / ZZ.opMs
-     }
- 
-     function JZ(ZZ) {
-       let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
-       const QZ = nZ(oZ["Coolant Mixer"], IZ) * fZ;
-       return ZZ <= 0 ? 0 : Math.ceil(ZZ / QZ - 1e-9)
-     }
-     const cZ = "baf2Water",
-       bZ = "baf2WaterRequest"
+       }),
+       Oh = hh => (Vh.add(hh), () => {
+         Vh.delete(hh)
+       }),
+       vh = () => xh,
+       Zh = () => null !== xh;
+     let Rh = null;
+     const nh = hh => {
+         Rh = hh
+       },
+       oh = () => {
+         const hh = Rh;
+         return Rh = null, hh
+       },
+       Wh = (hh, bh) => {
+         var Bh, xh;
+ ... (2 more added lines; see GitHub link above)
```

#### 46. `bundles/bloxd.io/chunks/js/228.js` (Changed code · before: `L422` → after: `L830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84baR830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84ba) · [After (L830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/228.js#L830) · [Before (L422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/228.js#L422)

```diff
-   66237: (ZZ, fZ, QZ) => {
+   13426: (hh, bh, Bh) => {
```

#### 47. `bundles/bloxd.io/chunks/js/228.js` (Changed code · before: `L428-L447` → after: `L879-L881`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84baR879) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84ba) · [After (L879-L881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/228.js#L879-L881) · [Before (L428-L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/228.js#L428-L447)

```diff
-     var aZ = QZ(10264),
-       sZ = QZ(10285),
-       GZ = QZ(10341),
-       pZ = QZ(66198),
-       yZ = QZ(10334);
-     const rZ = (0, pZ.I)("pipe"),
-       NZ = (0, pZ.I)("tank"),
-       gZ = (0, pZ.I)("port"),
-       IZ = "Reactor Port";
- 
-     function CZ(ZZ, fZ, QZ) {
-       const aZ = new Set([GZ.f, GZ.c, IZ, ...fZ, ...QZ, ...ZZ ? [pZ.n] : []]);
-       return {
-         makers: new Set(fZ),
-         roots: aZ
-       }
- ... (4 more removed lines; see GitHub link above)
+     const xh = (hh, bh) => {
+         var Bh, xh;
+         return null !== (Bh = hh && (null === (xh = Object.getOwnPropertyDescriptor(hh, bh)) || void 0 === xh ? void 0 : xh.get)) && void 0 !== Bh ? Bh : null
```

#### 48. `bundles/bloxd.io/chunks/js/228.js` (Changed code · before: `L449-L456` → after: `L883-L885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84baR883) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84ba) · [After (L883-L885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/228.js#L883-L885) · [Before (L449-L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/228.js#L449-L456)

```diff
-       vZ = new Set([...KZ.water.roots, ...KZ.cryo.roots]),
-       uZ = {
-         nx: [-1, 0, 0],
-         ny: [0, -1, 0],
-         nz: [0, 0, -1],
-         px: [1, 0, 0],
-         py: [0, 1, 0],
-         pz: [0, 0, 1]
+       Vh = hh => {
+         const bh = hh.vendorName;
+         return "string" === typeof bh ? bh : void 0
```

#### 49. `bundles/bloxd.io/chunks/js/228.js` (Changed code · before: `L458-L529` → after: `L887-L946`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84baR887) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84ba) · [After (L887-L946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/228.js#L887-L946) · [Before (L458-L529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/228.js#L458-L529)

```diff
-       qZ = sZ.f.map((ZZ => uZ[ZZ])),
-       zZ = qZ.map((ZZ => {
-         let [fZ, QZ, aZ] = ZZ;
-         return pZ.v.findIndex((ZZ => {
-           let [sZ, GZ, pZ] = ZZ;
-           return sZ === fZ && GZ === QZ && pZ === aZ
-         }))
-       }));
- 
-     function hZ(ZZ) {
-       let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "water";
-       const QZ = aZ.j[ZZ],
-         sZ = null === QZ || void 0 === QZ ? void 0 : QZ.meta.rootName,
-         CZ = KZ[fZ];
-       if (!sZ || !CZ.roots.has(sZ)) return null;
-       if ((0, GZ.n)(sZ)) return (0, pZ.H)(QZ.name) === fZ ? rZ : null;
- ... (56 more removed lines; see GitHub link above)
+       kh = hh => {
+         const bh = hh;
+         return {
+           index: bh.index,
+           id: bh.id,
+           connected: bh.connected,
+           mapping: bh.mapping,
+           buttons: Array.from(bh.buttons, (hh => ({
+             pressed: hh.pressed,
+             value: hh.value
+           }))),
+           axes: Array.from(bh.axes),
+           vendorName: Vh(hh)
+         }
+       },
+       Oh = ((hh, bh) => {
+ ... (44 more added lines; see GitHub link above)
```

#### 50. `bundles/bloxd.io/chunks/js/228.js` (Changed code · before: `L532` → after: `L949`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84baR949) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84ba) · [After (L949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/228.js#L949) · [Before (L532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/228.js#L532)

```diff
-         this.reshapeOffsets = qZ
+         this.deadzone = 0, this.anchor = null, this.steadyMs = 0, this.lastMs = null, this.returning = !0, this.anchorLearned = !1
```

#### 51. `bundles/bloxd.io/chunks/js/228.js` (Changed code · before: `L534-L535` → after: `L951-L964`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84baR951) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84ba) · [After (L951-L964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/228.js#L951-L964) · [Before (L534-L535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/228.js#L534-L535)

```diff
-       handles(ZZ) {
-         return null !== nZ(ZZ)
+       observe(hh, bh) {
+         const Bh = null === this.lastMs ? 0 : Math.min(Math.max(0, bh - this.lastMs), kh);
+         this.lastMs = bh;
+         const Oh = Math.hypot(hh.x, hh.y);
+         if (Oh >= xh.max) return this.anchor = null, void(this.returning = !0);
+         Oh >= xh.min || (this.returning = !1);
+         const vh = this.anchor;
+         if (!vh || Math.hypot(hh.x - vh.x, hh.y - vh.y) > .03) return this.anchorLearned && (this.returning = !1), this.anchor = {
+           x: hh.x,
+           y: hh.y
+         }, this.steadyMs = 0, void(this.anchorLearned = !1);
+         if (this.steadyMs += Bh, this.steadyMs < Vh) return;
+         const Zh = Math.max(Oh, Math.hypot(vh.x, vh.y));
+         Zh < xh.min ? this.deadzone = 0 : this.returning && (this.deadzone = Zh + .05, this.anchorLearned = !0)
```

#### 52. `bundles/bloxd.io/chunks/js/228.js` (Changed code · before: `L537-L539` → after: `L966-L967`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84baR966) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84ba) · [After (L966-L967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/228.js#L966-L967) · [Before (L537-L539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/228.js#L537-L539)

```diff
-       affects(ZZ) {
-         var fZ, QZ;
-         return vZ.has(null !== (fZ = null === (QZ = aZ.j[ZZ]) || void 0 === QZ ? void 0 : QZ.meta.rootName) && void 0 !== fZ ? fZ : "")
+       getDeadzone() {
+         return this.deadzone
```

#### 53. `bundles/bloxd.io/chunks/js/228.js` (Changed code · before: `L541-L543` → after: `L969-L973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84baR969) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84ba) · [After (L969-L973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/228.js#L969-L973) · [Before (L541-L543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/228.js#L541-L543)

```diff
-       placedBy(ZZ) {
-         var fZ;
-         return (null === (fZ = aZ.j[ZZ]) || void 0 === fZ ? void 0 : fZ.meta.rootName) === GZ.c ? GZ.f : null
+       apply(hh) {
+         return Math.hypot(hh.x, hh.y) < this.deadzone ? {
+           x: 0,
+           y: 0
+         } : hh
```

#### 54. `bundles/bloxd.io/chunks/js/228.js` (Changed code · before: `L545-L564` → after: `L975-L986`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84baR975) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84ba) · [After (L975-L986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/228.js#L975-L986) · [Before (L545-L564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/228.js#L545-L564)

```diff
-       shape(ZZ, fZ, QZ, sZ, yZ, NZ) {
-         var gZ, IZ, CZ;
-         const KZ = null !== (gZ = null === (IZ = aZ.j[yZ]) || void 0 === IZ ? void 0 : IZ.name) && void 0 !== gZ ? gZ : "",
-           vZ = NZ || KZ !== GZ.f ? null !== (CZ = (0, pZ.H)(KZ)) && void 0 !== CZ ? CZ : "water" : function(ZZ, fZ, QZ, aZ) {
-             return qZ.some(((sZ, GZ) => {
-               let [yZ, NZ, gZ] = sZ;
-               const IZ = hZ(ZZ(fZ + yZ, QZ + NZ, aZ + gZ), "cryo");
-               return null !== IZ && "port" !== IZ.kind && (0, pZ.L)(rZ, IZ, zZ[GZ])
-             })) ? "cryo" : "water"
-           }(ZZ, fZ, QZ, sZ),
-           uZ = function(ZZ, fZ, QZ, aZ) {
-             let sZ = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "water",
-               GZ = 0;
-             return qZ.forEach(((yZ, NZ) => {
-               let [gZ, IZ, CZ] = yZ;
-               const KZ = hZ(ZZ(fZ + gZ, QZ + IZ, aZ + CZ), sZ);
- ... (4 more removed lines; see GitHub link above)
+     }
+   },
+   12883: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       d: () => Vh
+     });
+     const xh = hh => ({
+         pressed: hh,
+         value: hh ? 1 : 0
+       }),
+       Vh = hh => {
+         const bh = bh => {
```

#### 55. `bundles/bloxd.io/chunks/js/228.js` (Changed code · before: `L566-L568` → after: `L988-L1170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84baR988) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84ba) · [After (L988-L1170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/228.js#L988-L1170) · [Before (L566-L568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/228.js#L566-L568)

```diff
-             return !0 === (null === (fZ = cZ(ZZ)) || void 0 === fZ ? void 0 : fZ.full)
-           }(KZ) : AZ(ZZ, fZ, QZ, sZ, vZ, uZ);
-         return (0, aZ.k)((0, GZ.r)(vZ, uZ, oZ))
+             return null !== (Bh = hh.buttons[bh]) && void 0 !== Bh ? Bh : xh(!1)
+           },
+           Bh = bh => {
+             var Bh;
+             return null !== (Bh = hh.axes[bh]) && void 0 !== Bh ? Bh : 0
+           },
+           Vh = hh.axes.length > 9,
+           kh = Vh ? (hh => {
+             const bh = 0 !== hh;
+             return {
+               up: bh && (hh >= -1 && hh < -.7 || hh >= .95 && hh <= 1),
+               right: bh && hh >= -.75 && hh < -.1,
+               down: bh && hh >= -.2 && hh < .45,
+               left: bh && hh >= .4 && hh <= 1
+             }
+           })(Bh(9)) : {
+ ... (167 more added lines; see GitHub link above)
```

#### 56. `bundles/bloxd.io/chunks/js/228.js` (Changed code · before: `L571` → after: `L1173-L1195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84baR1173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84ba) · [After (L1173-L1195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/228.js#L1173-L1195) · [Before (L571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/228.js#L571)

```diff
-   }
+   },
+   13501: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       c: () => Oh
+     });
+     var xh = Bh(13504),
+       Vh = Bh(419),
+       kh = Bh(810);
+ 
+     function Oh(hh) {
+       var bh, Bh;
+       if ((0, Vh.K)(hh)) return !0;
+       const Oh = null !== (bh = null === (Bh = kh.siteUsedData[kh.siteUsed]) || void 0 === Bh ? void 0 : Bh.adConfig.showRewardedAds) && void 0 !== bh && bh;
+       for (const Vh in hh) {
+         const bh = hh[Vh];
+         if (null !== bh && void 0 !== bh && bh.items)
+ ... (7 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/229.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/229.js` (18 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0)

#### 1. `bundles/bloxd.io/chunks/js/229.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/229.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/229.js#L4)

```diff
-   42900: (ZZ, fZ, QZ) => {
+   42840: (hh, bh, Bh) => {
```

#### 2. `bundles/bloxd.io/chunks/js/229.js` (Changed code · before: `L12-L22` → after: `L12-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0) · [After (L12-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/229.js#L12-L22) · [Before (L12-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/229.js#L12-L22)

```diff
-       q: () => zZ
-     });
-     var aZ = QZ(39794),
-       sZ = QZ(4607),
-       GZ = QZ(4610),
-       pZ = QZ(13327),
-       yZ = QZ(1900),
-       rZ = QZ(7099),
-       NZ = QZ(74),
-       gZ = QZ(92),
-       IZ = QZ(1395);
+       p: () => Xh
+     });
+     var xh = Bh(39752),
+       Vh = Bh(4905),
+       kh = Bh(4907),
+       Oh = Bh(13446),
+       vh = Bh(1910),
+       Zh = Bh(7166),
+       Rh = Bh(52),
+       nh = Bh(66),
+       oh = Bh(1364);
```

#### 3. `bundles/bloxd.io/chunks/js/229.js` (Changed code · before: `L26-L27` → after: `L26-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0R26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0) · [After (L26-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/229.js#L26-L27) · [Before (L26-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/229.js#L26-L27)

```diff
-       return (0, yZ.k)(sZ.d, (0, sZ.u)()), (0, IZ.jsx)(IZ.Fragment, {
-         children: null === (ZZ = (0, sZ.u)()) || void 0 === ZZ ? void 0 : ZZ.content
+       return (0, vh.i)(Vh.g, (0, Vh.F)()), (0, oh.jsx)(oh.Fragment, {
+         children: null === (hh = (0, Vh.F)()) || void 0 === hh ? void 0 : hh.content
```

#### 4. `bundles/bloxd.io/chunks/js/229.js` (Changed code · before: `L36-L37` → after: `L36-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0R36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0) · [After (L36-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/229.js#L36-L37) · [Before (L36-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/229.js#L36-L37)

```diff
-       (0, yZ.k)(sZ.d, (0, sZ.u)());
-       const rZ = null === (fZ = (0, sZ.u)()) || void 0 === fZ ? void 0 : fZ.menu;
+       (0, vh.i)(Vh.g, (0, Vh.F)());
+       const Zh = null === (bh = (0, Vh.F)()) || void 0 === bh ? void 0 : bh.menu;
```

#### 5. `bundles/bloxd.io/chunks/js/229.js` (Changed code · before: `L40-L41` → after: `L40-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0R40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0) · [After (L40-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/229.js#L40-L41) · [Before (L40-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/229.js#L40-L41)

```diff
-         QZ || (null === rZ || void 0 === rZ || null === (ZZ = rZ.onClose) || void 0 === ZZ || ZZ.call(rZ), (0, GZ.o)())
-       }), [QZ, rZ]), (0, NZ.useEffect)((() => QZ ? (0, pZ.e)(GZ.v, GZ.e) : void 0), [QZ]), (0, IZ.jsx)(aZ.b, {
+         Bh || (null === Zh || void 0 === Zh || null === (hh = Zh.onClose) || void 0 === hh || hh.call(Zh), (0, kh.k)())
+       }), [Bh, Zh]), (0, Rh.useEffect)((() => Bh ? (0, Oh.h)(kh.r, kh.c) : void 0), [Bh]), (0, oh.jsx)(xh.b, {
```

#### 6. `bundles/bloxd.io/chunks/js/229.js` (Changed code · before: `L61` → after: `L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0R61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0) · [After (L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/229.js#L61) · [Before (L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/229.js#L61)

```diff
-         id: `clientGameHud-${fZ}`,
+         id: `clientGameHud-${bh}`,
```

#### 7. `bundles/bloxd.io/chunks/js/229.js` (Changed code · before: `L69` → after: `L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0R69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0) · [After (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/229.js#L69) · [Before (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/229.js#L69)

```diff
-       return (0, rZ.d)(uZ(ZZ))
+       return (0, Zh.g)(th(hh))
```

#### 8. `bundles/bloxd.io/chunks/js/229.js` (Changed code · before: `L83` → after: `L83`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0R83) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0) · [After (L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/229.js#L83) · [Before (L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/229.js#L83)

```diff
-       const ZZ = (0, rZ.d)(oZ);
+       const hh = (0, Zh.g)(mh);
```

#### 9. `bundles/bloxd.io/chunks/js/229.js` (Changed code · before: `L87` → after: `L87`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0R87) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0) · [After (L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/229.js#L87) · [Before (L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/229.js#L87)

```diff
-           "--top-hud-floor": `${ZZ}px`
+           "--top-hud-floor": `${hh}px`
```

#### 10. `bundles/bloxd.io/chunks/js/229.js` (Changed code · before: `L95` → after: `L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0R95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0) · [After (L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/229.js#L95) · [Before (L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/229.js#L95)

```diff
-   39794: (ZZ, fZ, QZ) => {
+   39752: (hh, bh, Bh) => {
```

#### 11. `bundles/bloxd.io/chunks/js/229.js` (Changed code · before: `L99-L100` → after: `L99-L100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0R99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0) · [After (L99-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/229.js#L99-L100) · [Before (L99-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/229.js#L99-L100)

```diff
-     var aZ = QZ(7458),
-       sZ = QZ(7450);
+     var xh = Bh(7502),
+       Vh = Bh(7492);
```

#### 12. `bundles/bloxd.io/chunks/js/229.js` (Changed code · before: `L111-L117` → after: `L111-L162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0R111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0) · [After (L111-L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/229.js#L111-L162) · [Before (L111-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/229.js#L111-L117)

```diff
-       return (0, sZ.b)(!0, QZ, GZ, rZ), (0, aZ.c)(yZ, QZ), QZ || pZ ? fZ : null
-     }
-   },
-   13327: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       c: () => GZ,
-       e: () => sZ
+       return (0, Vh.b)(!0, Bh, kh, Zh), (0, xh.c)(vh, Bh), Bh || Oh ? bh : null
+     }
+   },
+   42848: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       d: () => Oh,
+       h: () => Vh,
+       i: () => kh
+     });
+     var xh = Bh(52);
+ 
+     function Vh(hh) {
+       return vh(hh, Zh)
+     }
+ 
+     function kh(hh) {
+ ... (36 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/229.js` (Changed code · before: `L134-L139` → after: `L179-L217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0R179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0) · [After (L179-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/229.js#L179-L217) · [Before (L134-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/229.js#L134-L139)

```diff
-   68808: (ZZ, fZ, QZ) => {
-     QZ.r(fZ), QZ.d(fZ, {
-       Smp2OnboardingUi: () => qZ
-     });
-     var aZ = QZ(74),
-       sZ = QZ(1360),
+   66090: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       e: () => Vh
+     });
+     const xh = 1e3;
+ 
+     function Vh(hh, bh) {
+       const Bh = performance.now() + hh;
+       return 0 !== bh && Math.abs(Bh - bh) < xh ? bh : Bh
+     }
+   },
+   66096: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       c: () => Oh
+     });
+     var xh = Bh(2706),
+ ... (23 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/229.js` (Changed code · before: `L141` → after: `L219-L226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0R219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0) · [After (L219-L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/229.js#L219-L226) · [Before (L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/229.js#L141)

```diff
-       pZ = QZ(66254),
+       Oh = Bh(1835),
+       vh = Bh(1546),
+       Zh = Bh(7145),
+       Rh = Bh(1384),
+       nh = Bh(42848),
+       oh = Bh(1114),
+       Wh = Bh(19),
+       Th = Bh(1467),
```

#### 15. `bundles/bloxd.io/chunks/js/229.js` (Changed code · before: `L143-L180` → after: `L228-L295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0R228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0) · [After (L228-L295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/229.js#L228-L295) · [Before (L143-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/229.js#L143-L180)

```diff
-       rZ = QZ(42900),
-       NZ = QZ(4044),
-       gZ = QZ(2820),
-       IZ = QZ(1581),
-       CZ = QZ(5803),
-       KZ = QZ(1364),
-       vZ = QZ(66250),
-       uZ = QZ(1395);
- 
-     function qZ(ZZ) {
-       let {
-         store: fZ
-       } = ZZ;
-       const QZ = function(ZZ) {
-           const [fZ, QZ] = (0, aZ.useState)((() => ZZ.get()));
-           return (0, aZ.useEffect)((() => {
- ... (22 more removed lines; see GitHub link above)
+       th = Bh(66103),
+       fh = Bh(66115),
+       Xh = Bh(1364);
+     const Kh = 10;
+ 
+     function mh(hh) {
+       let {
+         waiting: bh,
+         waitingFor: Bh,
+         startsAt: Vh,
+         lead: kh,
+         children: Oh
+       } = hh;
+       const [nh, Th] = (0, xh.useState)(null), [Kh, mh] = (0, xh.useState)(null), {
+         isTouchScreen: lh
+       } = (0, Wh.m)(["isTouchScreen"]), Ch = (0, oh.k)(Rh.s) && lh, {
+ ... (52 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/229.js` (Changed code · before: `L182-L188` → after: `L297-L438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0R297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0) · [After (L297-L438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/229.js#L297-L438) · [Before (L182-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/229.js#L182-L188)

```diff
-         }), QZ.reward && (0, uZ.jsxs)(IZ.d, {
-           level: 3,
-           surface: "hud",
-           className: "Smp2RewardCard",
-           role: "status",
-           style: {
-             "--smp2-reward-show-ms": `${vZ.d}ms`
+         }), !bh && (0, Xh.jsxs)(Xh.Fragment, {
+           children: [(0, Xh.jsx)("span", {
+             className: "LobbyCountdownLabel",
+             children: Oh("clientGameLobby:startingIn")
+           }), (0, Xh.jsx)("span", {
+             className: kh()("LobbyCountdownTime", {
+               Soon: Zh < Kh
+             }),
+             children: (0, nh.d)(Zh)
+           })]
+         })]
+       })
+     }
+ 
+     function lh(hh) {
+       let {
+ ... (126 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/229.js` (Changed code · before: `L190-L217` → after: `L440-L507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0R440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0) · [After (L440-L507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/229.js#L440-L507) · [Before (L190-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/229.js#L190-L217)

```diff
-           children: [(0, uZ.jsx)("span", {
-             className: "Smp2RewardBurst",
-             "aria-hidden": "true"
-           }), (0, uZ.jsx)("div", {
-             className: "Smp2RewardIcon",
-             children: (0, uZ.jsx)(gZ.d, {
-               itemName: QZ.reward.icon,
-               amount: 1
-             })
-           }), (0, uZ.jsxs)("div", {
-             className: "Smp2RewardText",
-             children: [(0, uZ.jsx)("strong", {
-               children: QZ.reward.title
-             }), (0, uZ.jsx)("span", {
-               children: QZ.reward.text
-             })]
- ... (12 more removed lines; see GitHub link above)
+           Qh = new ResizeObserver(Yh);
+         Ch(), wh.current = () => {
+           !Bh && xh() && Ch()
+         };
+         const Lh = setInterval(Ch, Wh);
+         window.addEventListener("resize", Yh);
+         const ph = [(0, Rh.m)(Vh.i, Yh), (0, Rh.m)(Oh.c, Yh), (0, Rh.m)(nh, Yh), (0, Rh.m)(vh.d, Yh)];
+         return () => {
+           wh.current = null, Qh.disconnect(), clearInterval(Lh), cancelAnimationFrame(ih), window.removeEventListener("resize", Yh);
+           for (const hh of ph) hh()
+         }
+       }), [hh, bh]), (0, xh.useLayoutEffect)((() => {
+         var hh;
+         null === (hh = wh.current) || void 0 === hh || hh.call(wh)
+       }), [Bh]), Bh
+     }
+ ... (52 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/229.js` (Changed code · before: `L219-L251` → after: `L509-L603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0R509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0) · [After (L509-L603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/229.js#L509-L603) · [Before (L219-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/229.js#L219-L251)

```diff
-         surface: "hud",
-         className: "Smp2PathCard",
-         children: [(0, uZ.jsx)("span", {
-           className: "Smp2PathTitle",
-           children: fZ.title
-         }), (0, uZ.jsx)("div", {
-           className: "Smp2PathSegments",
-           "aria-hidden": "true",
-           children: fZ.steps.map(((ZZ, QZ) => (0, uZ.jsx)("span", {
-             className: GZ()("Smp2PathSegment", {
-               Filled: QZ < fZ.step,
-               Current: QZ === fZ.step
-             })
-           }, ZZ.key)))
-         }), (0, uZ.jsxs)("div", {
-           className: "Smp2PathStep",
- ... (17 more removed lines; see GitHub link above)
+         surface: Oh,
+         className: "MatchStat",
+         children: [(0, nh.jsxs)("b", {
+           className: kh()("FullyFancyText", {
+             Gold: Vh
+           }),
+           children: [bh, Bh]
+         }), (0, nh.jsx)("span", {
+           className: "SmallTextBold",
+           children: xh
+         })]
+       })
+     }
+ 
+     function fh(hh) {
+       let {
+ ... (79 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/230.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/230.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-4bd4fe37b1a176a3896fdf77583aed9993fc7a5995d50ce66eed1d0741c67e26)

#### 1. `bundles/bloxd.io/chunks/js/230.js` (Changed code · before: `L4-L43` → after: `L4-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-4bd4fe37b1a176a3896fdf77583aed9993fc7a5995d50ce66eed1d0741c67e26R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-4bd4fe37b1a176a3896fdf77583aed9993fc7a5995d50ce66eed1d0741c67e26) · [After (L4-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/230.js#L4-L24) · [Before (L4-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/230.js#L4-L43)

```diff
-   13394: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       c: () => pZ
-     });
-     var aZ = QZ(13401),
-       sZ = QZ(472),
-       GZ = QZ(826);
- 
-     function pZ(ZZ) {
-       var fZ, QZ;
-       if ((0, sZ.I)(ZZ)) return !0;
-       const pZ = null !== (fZ = null === (QZ = GZ.siteUsedData[GZ.siteUsed]) || void 0 === QZ ? void 0 : QZ.adConfig.showRewardedAds) && void 0 !== fZ && fZ;
-       for (const sZ in ZZ) {
-         const fZ = ZZ[sZ];
-         if (null !== fZ && void 0 !== fZ && fZ.items)
-           for (const ZZ in fZ.items)
- ... (24 more removed lines; see GitHub link above)
+   42840: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       c: () => fh,
+       g: () => Kh,
+       i: () => Th,
+       l: () => wh,
+       m: () => Wh,
+       o: () => mh,
+       p: () => Xh
+     });
+     var xh = Bh(39752),
+       Vh = Bh(4905),
+       kh = Bh(4907),
+       Oh = Bh(13446),
+       vh = Bh(1910),
+       Zh = Bh(7166),
+ ... (5 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/230.js` (Changed code · before: `L45-L53` → after: `L26-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-4bd4fe37b1a176a3896fdf77583aed9993fc7a5995d50ce66eed1d0741c67e26R26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-4bd4fe37b1a176a3896fdf77583aed9993fc7a5995d50ce66eed1d0741c67e26) · [After (L26-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/230.js#L26-L31) · [Before (L45-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/230.js#L45-L53)

```diff
-       if ("dropdown" === (null === (QZ = ZZ.userInput) || void 0 === QZ ? void 0 : QZ.type) && "object" === typeof ZZ.userInput.dropdownOptions[0]) {
-         for (const QZ of ZZ.userInput.dropdownOptions)
-           if (sZ(QZ) === fZ) return "object" === typeof QZ ? QZ.cost : ZZ.cost;
-         console.error("Didn't find matching option for dropdown item. Item:", ZZ, "input:", fZ)
-       }
-       return ZZ.cost
-     }
- 
-     function pZ(ZZ, fZ, QZ) {
+       return (0, vh.i)(Vh.g, (0, Vh.F)()), (0, oh.jsx)(oh.Fragment, {
+         children: null === (hh = (0, Vh.F)()) || void 0 === hh ? void 0 : hh.content
+       })
+     }
+ 
+     function Th(hh) {
```

#### 3. `bundles/bloxd.io/chunks/js/230.js` (Changed code · before: `L55-L57` → after: `L33-L134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-4bd4fe37b1a176a3896fdf77583aed9993fc7a5995d50ce66eed1d0741c67e26R33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-4bd4fe37b1a176a3896fdf77583aed9993fc7a5995d50ce66eed1d0741c67e26) · [After (L33-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/230.js#L33-L134) · [Before (L55-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/230.js#L55-L57)

```diff
-       const sZ = null !== (aZ = QZ.excludedPlayers) && void 0 !== aZ ? aZ : [fZ];
-       return ZZ.filter((ZZ => !sZ.includes(ZZ)))
-     }
+       let {
+         show: Bh
+       } = hh;
+       (0, vh.i)(Vh.g, (0, Vh.F)());
+       const Zh = null === (bh = (0, Vh.F)()) || void 0 === bh ? void 0 : bh.menu;
+       return (0, Rh.useEffect)((() => {
+         var hh;
+         Bh || (null === Zh || void 0 === Zh || null === (hh = Zh.onClose) || void 0 === hh || hh.call(Zh), (0, kh.k)())
+       }), [Bh, Zh]), (0, Rh.useEffect)((() => Bh ? (0, Oh.h)(kh.r, kh.c) : void 0), [Bh]), (0, oh.jsx)(xh.b, {
+         showing: Bh,
+         globallyUniqueKey: "clientGameMenu",
+         children: null === Zh || void 0 === Zh ? void 0 : Zh.content
+       })
+     }
+     const Hh = new Map;
+ 
+ ... (86 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/230.js` (Changed code · before: `L62-L63` → after: `L139-L570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-4bd4fe37b1a176a3896fdf77583aed9993fc7a5995d50ce66eed1d0741c67e26R139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-4bd4fe37b1a176a3896fdf77583aed9993fc7a5995d50ce66eed1d0741c67e26) · [After (L139-L570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/230.js#L139-L570) · [Before (L62-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/230.js#L62-L63)

```diff
-       g: () => aZ
-     })
+       i: () => Rh,
+       l: () => oh,
+       p: () => Wh,
+       t: () => nh
+     });
+     const xh = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
+       Vh = [0, 1, 2, 0, 2, 3],
+       kh = [4, 5];
+ 
+     function Oh(hh, bh, Bh, xh, Vh) {
+       for (let Oh = 0; Oh < 6; Oh++) kh.includes(Oh) === Vh && Th(hh, bh, Bh, xh, Oh)
+     }
+ 
+     function vh(hh, bh, Bh, xh) {
+       for (let Vh = 0; Vh < 6; Vh++) Th(hh, bh, Bh, xh, Vh)
+     }
+ ... (416 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/231.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/231.js` (36 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26)

#### 1. `bundles/bloxd.io/chunks/js/231.js` (Changed code · before: `L4-L223` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/231.js#L4) · [Before (L4-L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/231.js#L4-L223)

```diff
-   40028: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       d: () => cZ,
-       h: () => AZ,
-       i: () => bZ
-     });
-     var aZ = QZ(74),
-       sZ = QZ(481),
-       GZ = QZ(4573),
-       pZ = QZ(1581),
-       yZ = QZ(1909),
-       rZ = QZ(1829),
-       NZ = QZ(1509),
-       gZ = QZ(20),
-       IZ = QZ(1381),
-       CZ = QZ(40033),
- ... (204 more removed lines; see GitHub link above)
+   42840: (hh, bh, Bh) => {
```

#### 2. `bundles/bloxd.io/chunks/js/231.js` (Changed code · before: `L227-L279` → after: `L8-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26) · [After (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/231.js#L8-L12) · [Before (L227-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/231.js#L227-L279)

```diff
-       h: () => pZ
-     });
-     var aZ = QZ(1782),
-       sZ = QZ(10648);
-     const GZ = "Failed to load recording";
- 
-     function pZ(ZZ, fZ, QZ) {
-       var GZ;
-       console.error(fZ), aZ.NotificationProvider.showAlertPopup({
-         title: ZZ,
-         subtitle: null !== (GZ = (0, sZ.n)(fZ)) && void 0 !== GZ ? GZ : QZ,
-         confirmText: "OK"
-       })
-     }
- 
-     function yZ(ZZ) {
- ... (37 more removed lines; see GitHub link above)
+       i: () => Th,
+       l: () => wh,
+       m: () => Wh,
+       o: () => mh,
+       p: () => Xh
```

#### 3. `bundles/bloxd.io/chunks/js/231.js` (Changed code · before: `L281-L285` → after: `L14-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26) · [After (L14-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/231.js#L14-L22) · [Before (L281-L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/231.js#L281-L285)

```diff
-     var aZ = QZ(137),
-       sZ = QZ(20),
-       GZ = QZ(2696),
-       pZ = QZ(1743),
-       yZ = QZ(1970);
+     var xh = Bh(39752),
+       Vh = Bh(4905),
+       kh = Bh(4907),
+       Oh = Bh(13446),
+       vh = Bh(1910),
+       Zh = Bh(7166),
+       Rh = Bh(52),
+       nh = Bh(66),
+       oh = Bh(1364);
```

#### 4. `bundles/bloxd.io/chunks/js/231.js` (Changed code · before: `L372-L417` → after: `L26-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26R26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26) · [After (L26-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/231.js#L26-L27) · [Before (L372-L417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/231.js#L372-L417)

```diff
-       const QZ = null === (fZ = (0, bZ.d)(ZZ, "hud").wire) || void 0 === fZ ? void 0 : fZ[0],
-         {
-           wire: aZ,
-           lobbyAt: sZ
-         } = (0, bZ.d)(ZZ, "roundEnd"),
-         GZ = (0, cZ.h)(sZ) > 0;
-       return "ended" === QZ && "roundEnd" === aZ[0] && "spectated" !== aZ[1] && GZ ? aZ : null
-     }
- 
-     function dZ(ZZ) {
-       let {
-         result: fZ
-       } = ZZ;
-       const {
-         t: QZ
-       } = (0, hZ.J)(), aZ = fZ[3];
- ... (30 more removed lines; see GitHub link above)
+       return (0, vh.i)(Vh.g, (0, Vh.F)()), (0, oh.jsx)(oh.Fragment, {
+         children: null === (hh = (0, Vh.F)()) || void 0 === hh ? void 0 : hh.content
```

#### 5. `bundles/bloxd.io/chunks/js/231.js` (Changed code · before: `L424-L485` → after: `L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26) · [After (L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/231.js#L34) · [Before (L424-L485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/231.js#L424-L485)

```diff
-         store: QZ,
-         titleKey: aZ
-       } = ZZ;
-       const {
-         t: sZ
-       } = (0, hZ.J)(), pZ = (0, bZ.d)(QZ, "leaderboard"), yZ = (0, bZ.d)(QZ, "spectators"), gZ = (0, nZ.q)(), [, IZ = "", vZ = "", qZ = "", , JZ = []] = null !== (fZ = (0, bZ.d)(QZ, "hud").wire) && void 0 !== fZ ? fZ : [], cZ = JZ.filter((ZZ => ZZ[3] > 0)), LZ = (0, AZ.O)(cZ, qZ) … [truncated]
-       return (0, WZ.jsx)(oZ.f, {
-         titleId: "bedwarsBoardTitle",
-         title: sZ(`${SZ}${aZ}`),
-         className: rZ()("BedwarsBoard", {
-           BedwarsBoardCols3: HZ(JZ.length)
-         }),
-         leading: (0, WZ.jsxs)(zZ.M, {
-           className: "BedwarsBoardLeave",
-           onClick: () => {
-             (0, KZ.e)()
- ... (46 more removed lines; see GitHub link above)
+         show: Bh
```

#### 6. `bundles/bloxd.io/chunks/js/231.js` (Changed code · before: `L487-L801` → after: `L36-L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26R36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26) · [After (L36-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/231.js#L36-L44) · [Before (L487-L801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/231.js#L487-L801)

```diff
-       const {
-         t: yZ
-       } = (0, hZ.J)(), NZ = (0, nZ.q)(), gZ = (0, nZ.l)(), IZ = (0, vZ.i)("lobbyLeaderboardRows"), CZ = (0, vZ.i)("players"), KZ = [{
-         key: "name",
-         header: (0, WZ.jsxs)("span", {
-           className: "MatchBoardTeam",
-           children: [(0, WZ.jsxs)("span", {
-             className: "BedwarsBoardTeamName",
-             children: [(0, WZ.jsx)(EZ, {
-               team: fZ,
-               gone: "gone" === QZ
-             }), (0, AZ.m)(yZ, fZ), GZ && (0, WZ.jsxs)("span", {
-               className: "MatchBoardYou",
-               children: [" \xb7 ", yZ(`${SZ}you`)]
-             })]
-           }), (0, WZ.jsxs)("span", {
- ... (299 more removed lines; see GitHub link above)
+       (0, vh.i)(Vh.g, (0, Vh.F)());
+       const Zh = null === (bh = (0, Vh.F)()) || void 0 === bh ? void 0 : bh.menu;
+       return (0, Rh.useEffect)((() => {
+         var hh;
+         Bh || (null === Zh || void 0 === Zh || null === (hh = Zh.onClose) || void 0 === hh || hh.call(Zh), (0, kh.k)())
+       }), [Bh, Zh]), (0, Rh.useEffect)((() => Bh ? (0, Oh.h)(kh.r, kh.c) : void 0), [Bh]), (0, oh.jsx)(xh.b, {
+         showing: Bh,
+         globallyUniqueKey: "clientGameMenu",
+         children: null === Zh || void 0 === Zh ? void 0 : Zh.content
```

#### 7. `bundles/bloxd.io/chunks/js/231.js` (Changed code · before: `L806-L827` → after: `L50-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26R50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26) · [After (L50-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/231.js#L50-L51) · [Before (L806-L827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/231.js#L806-L827)

```diff
-       let {
-         myTeam: fZ
-       } = ZZ;
-       const {
-         t: QZ
-       } = (0, hZ.J)();
-       return (0, WZ.jsxs)("div", {
-         className: "BedwarsBedLostBanner",
-         children: [(0, WZ.jsxs)("div", {
-           className: "BedwarsBedLostTitle FullyFancyText",
-           children: [(0, WZ.jsx)("span", {
-             className: "BedwarsBedLostItem",
-             children: (0, WZ.jsx)(JZ.d, {
-               itemName: (0, AZ.i)(fZ),
-               amount: 0
-             })
- ... (6 more removed lines; see GitHub link above)
+       let bh = Hh.get(hh);
+       return bh || (bh = new Zh.c, Hh.set(hh, bh)), bh
```

#### 8. `bundles/bloxd.io/chunks/js/231.js` (Changed code · before: `L832-L836` → after: `L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26R56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26) · [After (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/231.js#L56) · [Before (L832-L836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/231.js#L832-L836)

```diff
-         hud: fZ,
-         wire: QZ,
-         moments: sZ,
-         matchEvents: GZ,
-         onToastsUnder: pZ
+         placement: bh = "bottom"
```

#### 9. `bundles/bloxd.io/chunks/js/231.js` (Changed code · before: `L838-L847` → after: `L58-L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26R58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26) · [After (L58-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/231.js#L58-L59) · [Before (L838-L847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/231.js#L838-L847)

```diff
-       const [yZ, NZ] = (0, aZ.useState)(null), [gZ, IZ] = (0, aZ.useState)(null), {
-         top: CZ
-       } = (0, Zf.$)(gZ, yZ), {
-         isTouchScreen: KZ
-       } = (0, wZ.p)(["isTouchScreen"]), vZ = (0, Qf.o)(ff.p) && KZ;
-       (0, af.b)(gZ, CZ), (0, sf.d)(gZ, CZ, pZ);
-       const [, , , uZ, , qZ, zZ, hZ, oZ] = QZ, nZ = null !== sZ.toast && (0, WZ.jsx)(vf, {
-         toast: sZ.toast
-       }, `toast-${sZ.toast.id}`), JZ = "scheduled" === hZ[0] && (0 === zZ.length || fZ.shrinkAt < fZ.scheduleAt[0]);
-       return (0, WZ.jsxs)("div", {
+       const Bh = (0, Rh.useRef)(null);
+       return (0, Rh.useLayoutEffect)((() => th(bh).claim(Bh.current)), [bh]), (0, oh.jsx)("div", {
```

#### 10. `bundles/bloxd.io/chunks/js/231.js` (Changed code · before: `L849-L984` → after: `L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26R61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26) · [After (L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/231.js#L61) · [Before (L849-L984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/231.js#L849-L984)

```diff
-         className: "BedwarsTopHud",
-         style: null === CZ ? void 0 : {
-           top: CZ
-         },
-         children: [(0, WZ.jsxs)("div", {
-           ref: IZ,
-           className: "BedwarsTopStatus",
-           children: [(0, WZ.jsx)("div", {
-             className: "BedwarsTeamStrip",
-             children: (0, AZ.O)(qZ, uZ).map((ZZ => (0, WZ.jsx)(Nf, {
-               team: ZZ,
-               mine: ZZ[0] === uZ,
-               flashing: sZ.flashes.has(ZZ[0])
-             }, ZZ[0])))
-           }), (0, WZ.jsxs)("div", {
-             className: rZ()("BedwarsPhaseRow", {
- ... (120 more removed lines; see GitHub link above)
+         id: `clientGameHud-${bh}`,
```

#### 11. `bundles/bloxd.io/chunks/js/231.js` (Changed code · before: `L986-L1014` → after: `L63-L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26R63) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26) · [After (L63-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/231.js#L63-L64) · [Before (L986-L1014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/231.js#L986-L1014)

```diff
-           "--event": NZ
-         },
-         children: [(0, WZ.jsx)("span", {
-           className: "BedwarsEventIcon",
-           children: (0, WZ.jsx)(jZ.e, {
-             icon: yZ,
-             style: {
-               color: NZ,
-               fontSize: "1em"
-             }
-           })
-         }), !IZ && (0, WZ.jsx)("span", {
-           children: aZ(`${AZ.f}matchEventIn`, {
-             name: gZ
-           })
-         }), IZ && (0, WZ.jsxs)(WZ.Fragment, {
- ... (13 more removed lines; see GitHub link above)
+           display: "contents"
+         }
```

#### 12. `bundles/bloxd.io/chunks/js/231.js` (Changed code · before: `L1019-L1039` → after: `L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26R69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26) · [After (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/231.js#L69) · [Before (L1019-L1039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/231.js#L1019-L1039)

```diff
-       let {
-         endsAt: fZ
-       } = ZZ;
-       const {
-         t: QZ
-       } = (0, hZ.J)(), aZ = (0, cZ.h)(fZ);
-       return (0, WZ.jsxs)(BZ.d, {
-         level: 3,
-         surface: "hud",
-         className: rZ()("BedwarsPhaseChip Red SmallTextBold", {
-           Pulse: 0 !== fZ && aZ <= 10
-         }),
-         children: [(0, WZ.jsx)(uZ.d, {
-           name: "triangle-exclamation",
-           className: "BedwarsPhaseIcon"
-         }), (0, WZ.jsx)("span", {
- ... (5 more removed lines; see GitHub link above)
+       return (0, Zh.g)(th(hh))
```

#### 13. `bundles/bloxd.io/chunks/js/231.js` (Changed code · before: `L1054-L1055` → after: `L74-L75`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26R74) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26) · [After (L74-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/231.js#L74-L75) · [Before (L1054-L1055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/231.js#L1054-L1055)

```diff
-         toast: fZ,
-         sizer: QZ = !1
+         children: bh,
+         placement: Bh = "bottom"
```

#### 14. `bundles/bloxd.io/chunks/js/231.js` (Changed code · before: `L1057-L1088` → after: `L77-L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26R77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26) · [After (L77-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/231.js#L77-L78) · [Before (L1057-L1088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/231.js#L1057-L1088)

```diff
-       const {
-         accent: aZ,
-         iconItem: sZ,
-         icon: GZ = "arrow-up",
-         title: pZ,
-         sub: yZ
-       } = fZ, NZ = "team" in aZ ? aZ.team : null;
-       return (0, WZ.jsxs)(BZ.d, {
-         level: 3,
-         surface: "hud",
-         className: rZ()("BedwarsToast SmallTextBold", "tone" in aZ ? aZ.tone : "Team", {
-           BedwarsToastSizer: QZ
-         }),
-         style: null === NZ ? void 0 : (0, AZ.q)(NZ),
-         "aria-hidden": QZ || void 0,
-         children: [null !== sZ && (0, WZ.jsx)("span", {
- ... (16 more removed lines; see GitHub link above)
+       const xh = Xh(Bh);
+       return xh ? (0, nh.createPortal)(bh, xh) : null
```

#### 15. `bundles/bloxd.io/chunks/js/231.js` (Changed code · before: `L1090-L1095` → after: `L80`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26R80) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26) · [After (L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/231.js#L80) · [Before (L1090-L1095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/231.js#L1090-L1095)

```diff
-     var uf = QZ(1381),
-       qf = QZ(4573),
-       zf = QZ(42900),
-       hf = QZ(66141);
-     const of = "BedwarsWalletAboveBars";
-     let nf = 1;
+     const mh = new Zh.c;
```

#### 16. `bundles/bloxd.io/chunks/js/231.js` (Changed code · before: `L1098-L1100` → after: `L83-L88`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26R83) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26) · [After (L83-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/231.js#L83-L88) · [Before (L1098-L1100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/231.js#L1098-L1100)

```diff
-       const ZZ = (0, qf.i)("currencyAmounts");
-       return ZZ ? (0, WZ.jsx)(zf.e, {
-         placement: "statBars",
+       const hh = (0, Zh.g)(mh);
+       return (0, oh.jsx)("div", {
+         className: "ClientGameTopCentre",
+         style: null === hh ? void 0 : {
+           "--top-hud-floor": `${hh}px`
+         },
```

#### 17. `bundles/bloxd.io/chunks/js/231.js` (Changed code · before: `L1102` → after: `L90`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26R90) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26) · [After (L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/231.js#L90) · [Before (L1102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/231.js#L1102)

```diff
-           currencies: ZZ
+           placement: "topCentre"
```

#### 18. `bundles/bloxd.io/chunks/js/231.js` (Changed code · before: `L1104` → after: `L92`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26R92) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26) · [After (L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/231.js#L92) · [Before (L1104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/231.js#L1104)

```diff
-       }) : null
+       })
```

#### 19. `bundles/bloxd.io/chunks/js/231.js` (Changed code · before: `L1109` → after: `L104-L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26R104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26) · [After (L104-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/231.js#L104-L109) · [Before (L1109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/231.js#L1109)

```diff
-         currencies: fZ
+         children: bh,
+         showing: Bh,
+         globallyUniqueKey: kh,
+         alwaysMountChildren: Oh = !1,
+         doGameplayStartStopOnShow: vh = !0,
+         keepsMovement: Zh = !1
```

#### 20. `bundles/bloxd.io/chunks/js/231.js` (Changed code · before: `L1111-L1232` → after: `L111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26R111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26) · [After (L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/231.js#L111) · [Before (L1111-L1232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/231.js#L1111-L1232)

```diff
-       const [QZ, sZ] = (0, aZ.useState)(null), [GZ, pZ] = (0, aZ.useState)(null), yZ = function(ZZ, fZ) {
-         const [QZ, sZ] = (0, aZ.useState)(!1);
-         return (0, aZ.useLayoutEffect)((() => {
-           const QZ = null === ZZ || void 0 === ZZ ? void 0 : ZZ.closest(".BottomScreenStatBarList");
-           if (!ZZ || !fZ || !QZ) return;
-           const aZ = () => {
-             const aZ = QZ.getBoundingClientRect(),
-               GZ = QZ.querySelector(".BottomScreenStatBarWrapper"),
-               pZ = aZ.left + fZ.getBoundingClientRect().width,
-               yZ = GZ ? GZ.getBoundingClientRect().left - 8 : aZ.right;
-             sZ(yZ - pZ < ZZ.scrollWidth)
-           };
-           aZ();
-           const GZ = new ResizeObserver(aZ);
-           GZ.observe(QZ), GZ.observe(ZZ), GZ.observe(fZ);
-           const pZ = new MutationObserver(aZ);
- ... (106 more removed lines; see GitHub link above)
+       return (0, Vh.b)(!0, Bh, kh, Zh), (0, xh.c)(vh, Bh), Bh || Oh ? bh : null
```

#### 21. `bundles/bloxd.io/chunks/js/231.js` (Changed code · before: `L1234-L1243` → after: `L113-L126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26R113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26) · [After (L113-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/231.js#L113-L126) · [Before (L1234-L1243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/231.js#L1234-L1243)

```diff
-     let ef = 1;
- 
-     function Mf(ZZ, fZ) {
-       var QZ, sZ;
-       const {
-         t: GZ
-       } = (0, hZ.J)(), pZ = (0, nZ.q)(), yZ = (0, nZ.l)(), [rZ, NZ] = (0, aZ.useState)(Sf), gZ = (0, aZ.useRef)(0), IZ = (0, aZ.useRef)(0);
-       (0, aZ.useEffect)((() => {
-         if (fZ) return () => {
-           IZ.current = performance.now()
+   },
+   13446: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       e: () => kh,
+       h: () => Vh
+     });
+     let xh = null;
+     const Vh = function(hh) {
+         const bh = {
+           cycle: hh,
+           canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
+         };
+         return xh = bh, () => {
+           xh === bh && (xh = null)
```

#### 22. `bundles/bloxd.io/chunks/js/231.js` (Changed code · before: `L1245-L1365` → after: `L128-L129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26R128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26) · [After (L128-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/231.js#L128-L129) · [Before (L1245-L1365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/231.js#L1245-L1365)

```diff
-       }), [fZ]);
-       const [, CZ] = (0, aZ.useReducer)((ZZ => ZZ + 1), 0), [KZ, uZ] = (0, aZ.useState)(new Map), [qZ, zZ] = (0, aZ.useState)(null), [oZ, JZ] = (0, aZ.useState)(null), cZ = (0, aZ.useRef)(null);
-       cZ.current ??= Xf(ZZ.get("hud"));
-       const bZ = ZZ => {
-         const fZ = performance.now();
-         NZ((QZ => function(ZZ, fZ) {
-           return {
-             ...ZZ,
-             waiting: Lf([...ZZ.waiting, fZ])
-           }
-         }(QZ, {
-           ...ZZ,
-           id: ef++,
-           at: fZ
-         })))
-       };
- ... (105 more removed lines; see GitHub link above)
+       },
+       kh = () => {
```

#### 23. `bundles/bloxd.io/chunks/js/231.js` (Changed code · before: `L1367-L1428` → after: `L131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26R131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26) · [After (L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/231.js#L131) · [Before (L1367-L1428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/231.js#L1367-L1428)

```diff
-         const QZ = Xf(ZZ),
-           aZ = performance.now();
-         if ("match" === (null === (fZ = ZZ.wire) || void 0 === fZ ? void 0 : fZ[0]))
-           for (const [pZ, yZ] of null !== (sZ = cZ.current) && void 0 !== sZ ? sZ : []) {
-             var sZ;
-             !QZ.has(pZ) && yZ <= aZ + 2e3 && bZ({
-               accent: {
-                 tone: "bedsGone" === pZ ? "Red" : "Cyan"
-               },
-               iconItem: (0, AZ.G)(pZ),
-               title: (0, AZ.j)(GZ, pZ),
-               sub: GZ(`${AZ.f}phaseReached_${pZ}`)
-             })
-           }
-         cZ.current = QZ
-       }));
- ... (46 more removed lines; see GitHub link above)
+         return null !== (hh = xh) && void 0 !== hh && hh.canCycle() ? xh.cycle : null
```

#### 24. `bundles/bloxd.io/chunks/js/231.js` (Changed code · before: `L1430-L1438` → after: `L133-L150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26R133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26) · [After (L133-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/231.js#L133-L150) · [Before (L1430-L1438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/231.js#L1430-L1438)

```diff
-     }
- 
-     function Xf(ZZ) {
-       var fZ, QZ;
-       return new Map((null !== (fZ = null === (QZ = ZZ.wire) || void 0 === QZ ? void 0 : QZ[6]) && void 0 !== fZ ? fZ : []).map(((fZ, QZ) => {
-         let [aZ] = fZ;
-         return [aZ, ZZ.scheduleAt[QZ]]
-       })))
-     }
+   },
+   68760: (hh, bh, Bh) => {
+     Bh.r(bh), Bh.d(bh, {
+       Smp2OnboardingUi: () => fh
+     });
+     var xh = Bh(52),
+       Vh = Bh(1326),
+       kh = Bh.n(Vh),
+       Oh = Bh(66247),
+       vh = Bh(23),
+       Zh = Bh(42840),
+       Rh = Bh(4689),
+       nh = Bh(2802),
+       oh = Bh(1546),
+       Wh = Bh(5972),
+       Th = Bh(1334),
+ ... (2 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/231.js` (Changed code · before: `L1442-L1443` → after: `L154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26R154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26) · [After (L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/231.js#L154) · [Before (L1442-L1443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/231.js#L1442-L1443)

```diff
-         store: fZ,
-         mode: QZ
+         store: bh
```

#### 26. `bundles/bloxd.io/chunks/js/231.js` (Changed code · before: `L1445-L1465` → after: `L156-L160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26R156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26) · [After (L156-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/231.js#L156-L160) · [Before (L1445-L1465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/231.js#L1445-L1465)

```diff
-       const sZ = (0, bZ.d)(fZ, "hud"),
-         GZ = (0, nZ.p)(),
-         [pZ, yZ] = (0, aZ.useState)(!1),
-         rZ = Mf(fZ, pZ),
-         {
-           t: NZ
-         } = (0, hZ.J)();
-       ! function(ZZ, fZ) {
-         (0, aZ.useEffect)((() => (0, xZ.o)({
-           mark: (QZ, aZ) => function(ZZ, fZ, QZ, aZ) {
-             const sZ = null === fZ.victim.id ? (0, AZ.K)(fZ.withItem) : null;
-             if (null !== sZ) return {
-               tag: null,
-               className: "BedwarsBedRow",
-               victimName: aZ(`${AZ.f}bedRow`, {
-                 team: (0, AZ.m)(aZ, sZ)
- ... (5 more removed lines; see GitHub link above)
+       const Bh = function(hh) {
+           const [bh, Bh] = (0, xh.useState)((() => hh.get()));
+           return (0, xh.useEffect)((() => {
+             const bh = vh.i.subscribe(Hh.d, (hh => {
+               Bh(hh)
```

#### 27. `bundles/bloxd.io/chunks/js/231.js` (Changed code · before: `L1467-L1545` → after: `L162-L178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26R162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26) · [After (L162-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/231.js#L162-L178) · [Before (L1467-L1545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/231.js#L1467-L1545)

```diff
-             return ZZ.get("finalKills").some((ZZ => {
-               let {
-                 at: aZ,
-                 wire: sZ
-               } = ZZ;
-               return sZ[4] === fZ.victim.id && (!GZ || sZ[1] === fZ.killer.id) && Math.abs(aZ - QZ) < 1e3
-             })) ? {
-               tag: aZ(`${AZ.f}finalTag`),
-               className: null,
-               victimName: null
-             } : null
-           }(ZZ, QZ, aZ, fZ)
-         })), [ZZ, fZ]), (0, lZ.i)(DZ("finalKills"), xZ.m)
-       }(fZ, NZ);
-       const gZ = sZ.wire;
-       if (!gZ || "match" !== gZ[0] || GZ) return null;
- ... (63 more removed lines; see GitHub link above)
+             return Bh(hh.get()), () => {
+               vh.i.unsubscribe(bh)
+             }
+           }), [hh]), bh
+         }(bh),
+         Vh = (0, Wh.c)(),
+         kh = (0, Th.n)().length > 0,
+         Oh = !Vh && !kh;
+       (0, xh.useEffect)((() => {
+         bh.setShowing(Oh)
+       }), [bh, Oh]);
+       const fh = Boolean(Bh.path);
+       return (0, xh.useEffect)((() => {
+         if (fh) return (0, Rh.e)()
+       }), [fh]), Oh ? (0, th.jsxs)(th.Fragment, {
+         children: [Bh.path && (0, th.jsx)(Zh.g, {
+ ... (1 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/231.js` (Changed code · before: `L1547-L1598` → after: `L180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26R180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26) · [After (L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/231.js#L180) · [Before (L1547-L1598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/231.js#L1547-L1598)

```diff
-             result: gZ
-           })
-         }), (0, WZ.jsx)(Hf.e, {
-           killerId: zZ ? CZ : null,
-           eyebrow: zZ && GZ(`${SZ}killedBy`),
-           title: zZ ? pZ(KZ) : eZ(GZ, IZ),
-           detail: cZ || LZ,
-           state: aZ
-         }), (0, WZ.jsxs)("div", {
-           className: "BedwarsDeathLife",
-           children: [NZ && oZ && (0, WZ.jsxs)(BZ.d, {
-             as: "span",
-             level: 3,
-             surface: "card",
-             className: rZ()("BedwarsDeathChip SmallTextBold", "gone" === oZ ? "Bad" : "Good"),
-             children: [(0, WZ.jsx)(EZ, {
- ... (36 more removed lines; see GitHub link above)
+             path: Bh.path
```

#### 29. `bundles/bloxd.io/chunks/js/231.js` (Changed code · before: `L1600-L1641` → after: `L182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26R182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26) · [After (L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/231.js#L182) · [Before (L1600-L1641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/231.js#L1600-L1641)

```diff
-         }), sZ(`${SZ}tool_${fZ}`), ": ", (0, WZ.jsx)("s", {
-           children: QZ
-         }), "" !== aZ && ` \u2192 ${aZ}`]
-       })
-     }
- 
-     function kf(ZZ) {
-       var fZ;
-       let {
-         store: QZ,
-         actions: sZ,
-         showing: GZ
-       } = ZZ;
-       const {
-         t: pZ
-       } = (0, hZ.J)(), yZ = (0, bZ.d)(QZ, "hud").wire, rZ = (0, bZ.d)(QZ, "eliminations"), NZ = (0, bZ.d)(QZ, "leaderboard"), gZ = XZ(QZ), IZ = (0, nZ.l)(), [CZ, KZ] = (0, aZ.useState)(null);
- ... (26 more removed lines; see GitHub link above)
+         }), Bh.reward && (0, th.jsxs)(oh.c, {
```

#### 30. `bundles/bloxd.io/chunks/js/231.js` (Changed code · before: `L1643-L1783` → after: `L184-L198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26R184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26) · [After (L184-L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/231.js#L184-L198) · [Before (L1643-L1783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/231.js#L1643-L1783)

```diff
-           surface: "panel",
-           ref: KZ,
-           className: "BedwarsEliminatedCard",
-           children: [gZ && (0, WZ.jsx)(dZ, {
-             result: gZ
-           }), !gZ && (0, WZ.jsxs)(WZ.Fragment, {
-             children: [(0, WZ.jsxs)("div", {
-               className: "BedwarsEliminatedTitle FullyFancyText",
-               children: [(0, WZ.jsx)(uZ.d, {
-                 name: "skull"
-               }), pZ(`${SZ}eliminated`)]
-             }), (0, WZ.jsxs)("div", {
-               className: "BedwarsEliminatedPlace FullyFancyText",
-               children: [zZ && (0, WZ.jsxs)(WZ.Fragment, {
-                 children: ["#", zZ[2], " ", (0, WZ.jsx)("span", {
-                   children: pZ(`${SZ}ofTeams`, {
- ... (125 more removed lines; see GitHub link above)
+           surface: "hud",
+           className: "Smp2RewardCard",
+           role: "status",
+           style: {
+             "--smp2-reward-show-ms": `${Hh.h}ms`
+           },
+           children: [(0, th.jsx)("span", {
+             className: "Smp2RewardBurst",
+             "aria-hidden": "true"
+           }), (0, th.jsx)("div", {
+             className: "Smp2RewardIcon",
+             children: (0, th.jsx)(nh.e, {
+               itemName: Bh.reward.icon,
+               amount: 1
+             })
```

#### 31. `bundles/bloxd.io/chunks/js/231.js` (Changed code · before: `L1785-L1808` → after: `L200-L204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26R200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26) · [After (L200-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/231.js#L200-L204) · [Before (L1785-L1808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/231.js#L1785-L1808)

```diff
-             className: "BedwarsResultsActions",
-             children: [(0, WZ.jsxs)(zZ.M, {
-               onClick: Vf.h,
-               disabled: !IZ,
-               touchPressOn: "pointerup",
-               children: [(0, WZ.jsx)(uZ.d, {
-                 name: "door-open"
-               }), " ", pZ(`${SZ}leave`)]
-             }), (0, WZ.jsx)(zZ.d, {
-               onClick: GZ,
-               disabled: !IZ,
-               touchPressOn: "pointerup",
-               children: pZ("sessionBasedGame:stayInLobby")
-             }), (0, WZ.jsxs)(zZ.k, {
-               className: "BedwarsResultsPlayAgain",
-               onClick: yZ,
- ... (8 more removed lines; see GitHub link above)
+             className: "Smp2RewardText",
+             children: [(0, th.jsx)("strong", {
+               children: Bh.reward.title
+             }), (0, th.jsx)("span", {
+               children: Bh.reward.text
```

#### 32. `bundles/bloxd.io/chunks/js/231.js` (Changed code · before: `L1813-L1814` → after: `L207-L208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26R207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26) · [After (L207-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/231.js#L207-L208) · [Before (L1813-L1814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/231.js#L1813-L1814)

```diff
-         })
-       })
+         }, Bh.reward.id)]
+       }) : null
```

#### 33. `bundles/bloxd.io/chunks/js/231.js` (Changed code · before: `L1819` → after: `L213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26R213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26) · [After (L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/231.js#L213) · [Before (L1819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/231.js#L1819)

```diff
-         mvp: [fZ, QZ, aZ, , , sZ, GZ]
+         path: bh
```

#### 34. `bundles/bloxd.io/chunks/js/231.js` (Changed code · before: `L1821-L1828` → after: `L215-L220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26R215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26) · [After (L215-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/231.js#L215-L220) · [Before (L1821-L1828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/231.js#L1821-L1828)

```diff
-       const {
-         t: pZ
-       } = (0, hZ.J)(), yZ = (0, nZ.q)();
-       return (0, WZ.jsxs)(BZ.d, {
-         level: 3,
-         surface: "panel",
-         className: "BedwarsResultsMvp",
-         style: (0, AZ.q)(aZ),
+       const Bh = bh.steps[bh.step],
+         xh = (0, Oh.k)(Bh);
+       return (0, th.jsxs)(oh.c, {
+         level: 2,
+         surface: "hud",
+         className: "Smp2PathCard",
```

#### 35. `bundles/bloxd.io/chunks/js/231.js` (Changed code · before: `L1830-L1841` → after: `L222-L223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26R222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26) · [After (L222-L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/231.js#L222-L223) · [Before (L1830-L1841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/231.js#L1830-L1841)

```diff
-           className: "BedwarsResultsCrown",
-           children: (0, WZ.jsx)(uZ.d, {
-             name: "crown"
-           })
-         }), (0, WZ.jsx)("div", {
-           className: "BedwarsResultsMvpHead",
-           children: (0, WZ.jsx)(nZ.c, {
-             playerId: fZ
-           })
-         }), (0, WZ.jsx)("div", {
-           className: "BedwarsResultsMvpLabel SmallTextBold",
-           children: pZ(`${SZ}mvp`)
+           className: "Smp2PathTitle",
+           children: bh.title
```

#### 36. `bundles/bloxd.io/chunks/js/231.js` (Changed code · before: `L1843-L1916` → after: `L225-L250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26R225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26) · [After (L225-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/231.js#L225-L250) · [Before (L1843-L1916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/231.js#L1843-L1916)

```diff
-           className: "BedwarsResultsMvpName SmallTextBold",
-           children: yZ(QZ)
-         }), (0, WZ.jsx)("div", {
-           className: "BedwarsResultsMvpStats SmallTextBold",
-           children: pZ(`${SZ}mvpStats`, {
-             finalKills: String(sZ),
-             beds: String(GZ)
-           })
-         })]
-       })
-     }
- 
-     function wf(ZZ) {
-       let {
-         entry: [fZ, QZ],
-         mine: aZ
- ... (58 more removed lines; see GitHub link above)
+           className: "Smp2PathSegments",
+           "aria-hidden": "true",
+           children: bh.steps.map(((hh, Bh) => (0, th.jsx)("span", {
+             className: kh()("Smp2PathSegment", {
+               Filled: Bh < bh.step,
+               Current: Bh === bh.step
+             })
+           }, hh.key)))
+         }), (0, th.jsxs)("div", {
+           className: "Smp2PathStep",
+           children: [(0, th.jsx)(oh.c, {
+             level: 2,
+             surface: "tint",
+             className: "Smp2PathStepIcon",
+             children: (0, th.jsx)(nh.e, {
+               itemName: Bh.icon,
+ ... (10 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/232.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/232.js` (11 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-94489a3353a4ec3cbb29ea6ef404e5e748ca8fe058e812843a379f81cd2e1608)

#### 1. `bundles/bloxd.io/chunks/js/232.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-94489a3353a4ec3cbb29ea6ef404e5e748ca8fe058e812843a379f81cd2e1608R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-94489a3353a4ec3cbb29ea6ef404e5e748ca8fe058e812843a379f81cd2e1608) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/232.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/232.js#L4)

```diff
-   13593: (ZZ, fZ, QZ) => {
+   13501: (hh, bh, Bh) => {
```

#### 2. `bundles/bloxd.io/chunks/js/232.js` (Changed code · before: `L6-L7` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-94489a3353a4ec3cbb29ea6ef404e5e748ca8fe058e812843a379f81cd2e1608R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-94489a3353a4ec3cbb29ea6ef404e5e748ca8fe058e812843a379f81cd2e1608) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/232.js#L6) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/232.js#L6-L7)

```diff
-       b: () => GZ,
-       d: () => yZ
+       c: () => Oh
```

#### 3. `bundles/bloxd.io/chunks/js/232.js` (Changed code · before: `L9-L46` → after: `L8-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-94489a3353a4ec3cbb29ea6ef404e5e748ca8fe058e812843a379f81cd2e1608R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-94489a3353a4ec3cbb29ea6ef404e5e748ca8fe058e812843a379f81cd2e1608) · [After (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/232.js#L8-L10) · [Before (L9-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/232.js#L9-L46)

```diff
-     var aZ = QZ(904),
-       sZ = QZ(2206);
-     class GZ {
-       constructor() {
-         this.marks = new Map, this.asks = new Map, this.fromTap = !1
-       }
-       mark(ZZ) {
-         let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
-         this.marks.has(ZZ) || this.marks.set(ZZ, fZ)
-       }
-       markAnswer(ZZ, fZ) {
-         this.mark("ahead" === ZZ ? "phase_ahead_answered" : "phase_own_answered", fZ.at);
-         const QZ = "ahead" === ZZ ? "phase_ahead_arrived" : "phase_own_arrived";
-         void 0 === fZ.askedAt || this.asks.has(QZ) || this.asks.set(QZ, {
-           sentAtMs: fZ.askedAt,
-           readAtMs: fZ.at
- ... (22 more removed lines; see GitHub link above)
+     var xh = Bh(13504),
+       Vh = Bh(419),
+       kh = Bh(810);
```

#### 4. `bundles/bloxd.io/chunks/js/232.js` (Changed code · before: `L49` → after: `L13-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-94489a3353a4ec3cbb29ea6ef404e5e748ca8fe058e812843a379f81cd2e1608R13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-94489a3353a4ec3cbb29ea6ef404e5e748ca8fe058e812843a379f81cd2e1608) · [After (L13-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/232.js#L13-L22) · [Before (L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/232.js#L49)

```diff
-       pZ.mark(ZZ)
+       var bh, Bh;
+       if ((0, Vh.K)(hh)) return !0;
+       const Oh = null !== (bh = null === (Bh = kh.siteUsedData[kh.siteUsed]) || void 0 === Bh ? void 0 : Bh.adConfig.showRewardedAds) && void 0 !== bh && bh;
+       for (const Vh in hh) {
+         const bh = hh[Vh];
+         if (null !== bh && void 0 !== bh && bh.items)
+           for (const hh in bh.items)
+             if ((0, xh.i)(bh.items[hh], Oh)) return !1
+       }
+       return !0
```

#### 5. `bundles/bloxd.io/chunks/js/232.js` (Changed code · before: `L52` → after: `L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-94489a3353a4ec3cbb29ea6ef404e5e748ca8fe058e812843a379f81cd2e1608R25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-94489a3353a4ec3cbb29ea6ef404e5e748ca8fe058e812843a379f81cd2e1608) · [After (L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/232.js#L25) · [Before (L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/232.js#L52)

```diff
-   13584: (ZZ, fZ, QZ) => {
+   65944: (hh, bh, Bh) => {
```

#### 6. `bundles/bloxd.io/chunks/js/232.js` (Changed code · before: `L54-L57` → after: `L27-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-94489a3353a4ec3cbb29ea6ef404e5e748ca8fe058e812843a379f81cd2e1608R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-94489a3353a4ec3cbb29ea6ef404e5e748ca8fe058e812843a379f81cd2e1608) · [After (L27-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/232.js#L27-L29) · [Before (L54-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/232.js#L54-L57)

```diff
-       importClientLoad: () => KZ,
-       loadWasmPlay: () => oZ,
-       loadWasmPlayAhead: () => nZ,
-       loadWasmPreviews: () => JZ
+       getClientGameLeaderboardKey: () => xh.x,
+       getClientGameMapKey: () => xh.z,
+       shopIsEmpty: () => Vh.c
```

#### 7. `bundles/bloxd.io/chunks/js/232.js` (Changed code · before: `L59-L71` → after: `L31-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-94489a3353a4ec3cbb29ea6ef404e5e748ca8fe058e812843a379f81cd2e1608R31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-94489a3353a4ec3cbb29ea6ef404e5e748ca8fe058e812843a379f81cd2e1608) · [After (L31-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/232.js#L31-L36) · [Before (L59-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/232.js#L59-L71)

```diff
-     var aZ = QZ(6557),
-       sZ = QZ(3301),
-       GZ = QZ(3064),
-       pZ = QZ(7627),
-       yZ = QZ(5619),
-       rZ = QZ(7665),
-       NZ = QZ(13593),
-       gZ = QZ(6349),
-       IZ = QZ(23);
-     let CZ = null;
- 
-     function KZ() {
-       return Promise.all([QZ.e(105), QZ.e(121), QZ.e(304), QZ.e(151), QZ.e(171), QZ.e(122), QZ.e(312), QZ.e(313), QZ.e(204), QZ.e(311), QZ.e(83)]).then((() => QZ(44548)))
+     var xh = Bh(4905),
+       Vh = Bh(13501)
+   },
+   13504: (hh, bh, Bh) => {
+     function xh(hh, bh) {
+       return !hh.hidden && (bh || !hh.isRewardedAd)
```

#### 8. `bundles/bloxd.io/chunks/js/232.js` (Changed code · before: `L74-L75` → after: `L39-L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-94489a3353a4ec3cbb29ea6ef404e5e748ca8fe058e812843a379f81cd2e1608R39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-94489a3353a4ec3cbb29ea6ef404e5e748ca8fe058e812843a379f81cd2e1608) · [After (L39-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/232.js#L39-L40) · [Before (L74-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/232.js#L74-L75)

```diff
-     function vZ() {
-       return Promise.all([QZ.e(102), QZ.e(105), QZ.e(121), QZ.e(165), QZ.e(304), QZ.e(151), QZ.e(171), QZ.e(122), QZ.e(312), QZ.e(313), QZ.e(308), QZ.e(288), QZ.e(204), QZ.e(346), QZ.e(332), QZ.e(307), QZ.e(319), QZ.e(311), QZ.e(125), QZ.e(90)]).then((() => QZ(44599)))
+     function Vh(hh) {
+       return "object" === typeof hh ? hh.option : hh
```

#### 9. `bundles/bloxd.io/chunks/js/232.js` (Changed code · before: `L78-L89` → after: `L43-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-94489a3353a4ec3cbb29ea6ef404e5e748ca8fe058e812843a379f81cd2e1608R43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-94489a3353a4ec3cbb29ea6ef404e5e748ca8fe058e812843a379f81cd2e1608) · [After (L43-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/232.js#L43-L50) · [Before (L78-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/232.js#L78-L89)

```diff
-     function uZ() {
-       Promise.all([QZ.e(101), QZ.e(103), QZ.e(102), QZ.e(104), QZ.e(100), QZ.e(121), QZ.e(344), QZ.e(345), QZ.e(308), QZ.e(110), QZ.e(332), QZ.e(123), QZ.e(303), QZ.e(125), QZ.e(64)]).then((() => QZ(44851))).catch((() => {}))
-     }
-     let qZ = null,
-       zZ = !1;
- 
-     function hZ() {
-       QZ.e(348).then((() => QZ(44908))).then((ZZ => {
-         ZZ.loadIconPack()
-       }), (ZZ => {
-         console.warn("[bloxd-wasm-client] the packed icon files did not load", ZZ)
-       }))
+     function kh(hh, bh) {
+       var Bh;
+       if ("dropdown" === (null === (Bh = hh.userInput) || void 0 === Bh ? void 0 : Bh.type) && "object" === typeof hh.userInput.dropdownOptions[0]) {
+         for (const Bh of hh.userInput.dropdownOptions)
+           if (Vh(Bh) === bh) return "object" === typeof Bh ? Bh.cost : hh.cost;
+         console.error("Didn't find matching option for dropdown item. Item:", hh, "input:", bh)
+       }
+       return hh.cost
```

#### 10. `bundles/bloxd.io/chunks/js/232.js` (Changed code · before: `L92-L113` → after: `L53-L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-94489a3353a4ec3cbb29ea6ef404e5e748ca8fe058e812843a379f81cd2e1608R53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-94489a3353a4ec3cbb29ea6ef404e5e748ca8fe058e812843a379f81cd2e1608) · [After (L53-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/232.js#L53-L56) · [Before (L92-L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/232.js#L92-L113)

```diff
-     function oZ() {
-       return pZ.c.cancelDownloadForJoin(), (0, yZ.c)(), (0, sZ.f)(), (0, rZ.f)(), (0, GZ.o)(), qZ = null, (0, gZ.m)() && (0, GZ.B)(hZ), (0, gZ.k)() && (zZ || (zZ = !0, IZ.l.subscribe("gameJoined", (() => {
-         qZ = null
-       })), IZ.l.subscribe("gamePlayable", (() => {
-         qZ = performance.now()
-       }))), QZ.e(53).then((() => QZ(44911))).then((ZZ => {
-         let {
-           startJsHeapCutReport: fZ
-         } = ZZ;
-         fZ(qZ)
-       })).catch((ZZ => {
-         console.warn("[bloxd-wasm-client] ios_jsheap_cut_v1's MiB did not start", ZZ)
-       }))), uZ(), KZ().then((ZZ => {
-         let {
-           startJoinLoad: fZ
-         } = ZZ;
- ... (6 more removed lines; see GitHub link above)
+     function Oh(hh, bh, Bh) {
+       var xh;
+       const Vh = null !== (xh = Bh.excludedPlayers) && void 0 !== xh ? xh : [bh];
+       return hh.filter((hh => !Vh.includes(hh)))
```

#### 11. `bundles/bloxd.io/chunks/js/232.js` (Changed code · before: `L115-L126` → after: `L58-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-94489a3353a4ec3cbb29ea6ef404e5e748ca8fe058e812843a379f81cd2e1608R58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-94489a3353a4ec3cbb29ea6ef404e5e748ca8fe058e812843a379f81cd2e1608) · [After (L58-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/232.js#L58-L63) · [Before (L115-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/232.js#L115-L126)

```diff
- 
-     function nZ() {
-       return uZ(), QZ.e(160).then((() => QZ(44920))).catch((() => {})), vZ().then((() => {
-         (0, NZ.d)("phase_chunk")
-       }))
-     }
- 
-     function JZ() {
-       return vZ().then((ZZ => {
-         ZZ.startWasmPreviews(), ZZ.prefetchWasmPreviews()
-       }))
-     }
+     Bh.d(bh, {
+       c: () => kh,
+       f: () => Vh,
+       h: () => Oh,
+       i: () => xh
+     })
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/233.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/233.js` (40 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786c)

#### 1. `bundles/bloxd.io/chunks/js/233.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786cR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786c) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/233.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/233.js#L2)

```diff
- export const ids = [232, 233];
+ export const ids = [233];
```

#### 2. `bundles/bloxd.io/chunks/js/233.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786c) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/233.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/233.js#L4)

```diff
-   13593: (ZZ, fZ, QZ) => {
+   39982: (hh, bh, Bh) => {
```

#### 3. `bundles/bloxd.io/chunks/js/233.js` (Changed code · before: `L6-L7` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786cR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786c) · [After (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/233.js#L6-L8) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/233.js#L6-L7)

```diff
-       b: () => GZ,
-       d: () => yZ
+       e: () => Ch,
+       i: () => Yh,
+       m: () => ih
```

#### 4. `bundles/bloxd.io/chunks/js/233.js` (Changed code · before: `L9-L24` → after: `L10-L85`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786cR10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786c) · [After (L10-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/233.js#L10-L85) · [Before (L9-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/233.js#L9-L24)

```diff
-     var aZ = QZ(904),
-       sZ = QZ(2206);
-     class GZ {
-       constructor() {
-         this.marks = new Map, this.asks = new Map, this.fromTap = !1
-       }
-       mark(ZZ) {
-         let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
-         this.marks.has(ZZ) || this.marks.set(ZZ, fZ)
-       }
-       markAnswer(ZZ, fZ) {
-         this.mark("ahead" === ZZ ? "phase_ahead_answered" : "phase_own_answered", fZ.at);
-         const QZ = "ahead" === ZZ ? "phase_ahead_arrived" : "phase_own_arrived";
-         void 0 === fZ.askedAt || this.asks.has(QZ) || this.asks.set(QZ, {
-           sentAtMs: fZ.askedAt,
-           readAtMs: fZ.at
+     var xh = Bh(52),
+       Vh = Bh(429),
+       kh = Bh(4869),
+       Oh = Bh(1546),
+       vh = Bh(1924),
+       Zh = Bh(1835),
+       Rh = Bh(1467),
+       nh = Bh(19),
+       oh = Bh(1342),
+       Wh = Bh(39988),
+       Th = Bh(10680),
+       Hh = Bh(39993);
+     const th = ["", "postMatch:potgKill", "postMatch:potgDoubleKill", "postMatch:potgTripleKill", "postMatch:potgQuadKill"];
+ 
+     function fh(hh, bh) {
+       const Bh = 0 === hh.kills ? null : bh(1 === hh.kills && hh.finalKill ? "postMatch:potgFinalKill" : th[Math.min(hh.kills, th.length - 1)]);
+ ... (60 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/233.js` (Changed code · before: `L26-L44` → after: `L87-L92`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786cR87) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786c) · [After (L87-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/233.js#L87-L92) · [Before (L26-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/233.js#L26-L44)

```diff
-       }
-       arrivals() {
-         return aZ.lb.flatMap((ZZ => {
-           const fZ = this.asks.get(ZZ),
-             QZ = void 0 === fZ ? void 0 : (0, sZ.g)(fZ.sentAtMs, fZ.readAtMs);
-           return void 0 === QZ ? [] : [
-             [ZZ, QZ]
-           ]
-         }))
-       }
-       marked() {
-         return aZ.lb.flatMap((ZZ => {
-           var fZ;
-           const QZ = null !== (fZ = this.marks.get(ZZ)) && void 0 !== fZ ? fZ : pZ.marks.get(ZZ);
-           return void 0 === QZ ? [] : [
-             [ZZ, QZ]
- ... (3 more removed lines; see GitHub link above)
+       })
+     }
+ 
+     function ih() {
+       const hh = (0, kh.h)("matchReplay");
+       return null !== hh && (0, Th.e)(hh.key) ? null : hh
```

#### 6. `bundles/bloxd.io/chunks/js/233.js` (Changed code · before: `L49` → after: `L96-L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786cR96) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786c) · [After (L96-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/233.js#L96-L136) · [Before (L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/233.js#L49)

```diff
-       pZ.mark(ZZ)
+       let {
+         offer: bh,
+         close: Bh
+       } = hh;
+       const {
+         t: xh
+       } = (0, Rh.D)();
+       return (0, Kh.jsxs)(Oh.c, {
+         level: 2,
+         surface: "hud",
+         className: "MatchReplayCard",
+         children: [null !== bh.play && (0, Kh.jsxs)("div", {
+           className: "MatchReplayCardText",
+           children: [(0, Kh.jsx)("div", {
+             className: "MatchReplayCardTitle SmallTextBold",
+             children: xh("postMatch:playOfTheGame", {
+ ... (25 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/233.js` (Changed code · before: `L52` → after: `L139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786cR139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786c) · [After (L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/233.js#L139) · [Before (L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/233.js#L52)

```diff
-   13604: (ZZ, fZ, QZ) => {
+   39995: (hh, bh, Bh) => {
```

#### 8. `bundles/bloxd.io/chunks/js/233.js` (Changed code · before: `L55-L58` → after: `L142-L146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786cR142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786c) · [After (L142-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/233.js#L142-L146) · [Before (L55-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/233.js#L55-L58)

```diff
-       f: () => GZ,
-       i: () => yZ,
-       m: () => pZ,
-       o: () => rZ
+       e: () => Xh,
+       h: () => Zh,
+       k: () => nh,
+       o: () => Wh,
+       p: () => th
```

#### 9. `bundles/bloxd.io/chunks/js/233.js` (Changed code · before: `L60-L61` → after: `L148-L152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786cR148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786c) · [After (L148-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/233.js#L148-L152) · [Before (L60-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/233.js#L60-L61)

```diff
-     let aZ = null,
-       sZ = 0;
+     var xh = Bh(52),
+       Vh = Bh(1587),
+       kh = Bh(19);
+     let Oh = !1;
+     const vh = new Vh.b;
```

#### 10. `bundles/bloxd.io/chunks/js/233.js` (Changed code · before: `L63-L64` → after: `L154-L156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786cR154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786c) · [After (L154-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/233.js#L154-L156) · [Before (L63-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/233.js#L63-L64)

```diff
-     function GZ(ZZ, fZ) {
-       return `${fZ}\n${null!==ZZ&&void 0!==ZZ?ZZ:""}`
+     function Zh() {
+       const [hh, bh] = (0, xh.useState)(Oh);
+       return (0, xh.useEffect)((() => (bh(Oh), vh.add(bh))), []), hh
```

#### 11. `bundles/bloxd.io/chunks/js/233.js` (Changed code · before: `L68` → after: `L161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786cR161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786c) · [After (L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/233.js#L161) · [Before (L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/233.js#L68)

```diff
-       null === ZZ && sZ++, aZ = ZZ
+       return mh(hh + Rh)
```

#### 12. `bundles/bloxd.io/chunks/js/233.js` (Changed code · before: `L71-L72` → after: `L165-L166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786cR165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786c) · [After (L165-L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/233.js#L165-L166) · [Before (L71-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/233.js#L71-L72)

```diff
-     function yZ() {
-       return sZ
+     function Wh(hh) {
+       return mh(hh + oh)
```

#### 13. `bundles/bloxd.io/chunks/js/233.js` (Changed code · before: `L76-L77` → after: `L172-L176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786cR172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786c) · [After (L172-L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/233.js#L172-L176) · [Before (L76-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/233.js#L76-L77)

```diff
-       const fZ = aZ;
-       return aZ = null, null !== fZ && fZ.key === ZZ ? fZ.settled : null
+       (0, xh.useEffect)((() => {
+         if (hh) return Kh(Th + 1, Hh), () => {
+           Kh(Th - 1, Hh)
+         }
+       }), [hh])
```

#### 14. `bundles/bloxd.io/chunks/js/233.js` (Changed code · before: `L80-L87` → after: `L179-L188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786cR179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786c) · [After (L179-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/233.js#L179-L188) · [Before (L80-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/233.js#L80-L87)

```diff
-     function NZ(ZZ, fZ, QZ, aZ) {
-       let sZ = !1;
-       const GZ = () => {
-         null !== fZ && !sZ && aZ() && (sZ = !0, fZ())
-       };
-       null !== fZ && setTimeout(GZ, 0), ZZ.then((ZZ => {
-         GZ(), QZ(ZZ)
-       }))
+     function fh(hh) {
+       (0, xh.useEffect)((() => {
+         if (hh) return kh.d.set({
+           isChatFoldedByPostMatch: !0
+         }), () => {
+           kh.d.set({
+             isChatFoldedByPostMatch: !1
+           })
+         }
+       }), [hh])
```

#### 15. `bundles/bloxd.io/chunks/js/233.js` (Changed code · before: `L108-L109` → after: `L191-L196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786cR191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786c) · [After (L191-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/233.js#L191-L196) · [Before (L108-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/233.js#L108-L109)

```diff
-     function KZ() {
-       return Promise.all([QZ.e(105), QZ.e(121), QZ.e(304), QZ.e(151), QZ.e(171), QZ.e(122), QZ.e(312), QZ.e(313), QZ.e(204), QZ.e(311), QZ.e(83)]).then((() => QZ(44548)))
+     function Xh(hh) {
+       (0, xh.useEffect)((() => {
+         if (hh) return Kh(Th, Hh + 1), () => {
+           Kh(Th, Hh - 1)
+         }
+       }), [hh])
```

#### 16. `bundles/bloxd.io/chunks/js/233.js` (Changed code · before: `L112-L113` → after: `L199-L206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786cR199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786c) · [After (L199-L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/233.js#L199-L206) · [Before (L112-L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/233.js#L112-L113)

```diff
-     function vZ() {
-       return Promise.all([QZ.e(102), QZ.e(105), QZ.e(121), QZ.e(165), QZ.e(304), QZ.e(151), QZ.e(171), QZ.e(122), QZ.e(312), QZ.e(313), QZ.e(308), QZ.e(288), QZ.e(204), QZ.e(346), QZ.e(332), QZ.e(307), QZ.e(319), QZ.e(311), QZ.e(125), QZ.e(90)]).then((() => QZ(44599)))
+     function Kh(hh, bh) {
+       Th = hh, Hh = bh, kh.d.set({
+         isUiHiddenByPostMatch: hh > 0
+       });
+       const Bh = hh + bh > 0;
+       Bh !== Oh && (Oh = Bh, vh.forEach((hh => {
+         hh(Bh)
+       })))
```

#### 17. `bundles/bloxd.io/chunks/js/233.js` (Changed code · before: `L116-L117` → after: `L209-L220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786cR209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786c) · [After (L209-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/233.js#L209-L220) · [Before (L116-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/233.js#L116-L117)

```diff
-     function uZ() {
-       Promise.all([QZ.e(101), QZ.e(103), QZ.e(102), QZ.e(104), QZ.e(100), QZ.e(121), QZ.e(344), QZ.e(345), QZ.e(308), QZ.e(110), QZ.e(332), QZ.e(123), QZ.e(303), QZ.e(125), QZ.e(64)]).then((() => QZ(44851))).catch((() => {}))
+     function mh(hh) {
+       const [bh, Bh] = (0, xh.useState)(null);
+       return (0, xh.useEffect)((() => {
+         const bh = hh - performance.now();
+         if (bh <= 0) return void Bh(hh);
+         const xh = window.setTimeout((() => {
+           Bh(hh)
+         }), bh);
+         return () => {
+           window.clearTimeout(xh)
+         }
+       }), [hh]), bh === hh || performance.now() >= hh
```

#### 18. `bundles/bloxd.io/chunks/js/233.js` (Changed code · before: `L119-L120` → after: `L222-L231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786cR222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786c) · [After (L222-L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/233.js#L222-L231) · [Before (L119-L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/233.js#L119-L120)

```diff
-     let qZ = null,
-       zZ = !1;
+   },
+   39993: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       c: () => kh,
+       e: () => vh,
+       f: () => Oh
+     });
+     var xh = Bh(1804),
+       Vh = Bh(10688);
+     const kh = "Failed to load recording";
```

#### 19. `bundles/bloxd.io/chunks/js/233.js` (Changed code · before: `L122-L127` → after: `L233-L239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786cR233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786c) · [After (L233-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/233.js#L233-L239) · [Before (L122-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/233.js#L122-L127)

```diff
-     function hZ() {
-       QZ.e(348).then((() => QZ(44908))).then((ZZ => {
-         ZZ.loadIconPack()
-       }), (ZZ => {
-         console.warn("[bloxd-wasm-client] the packed icon files did not load", ZZ)
-       }))
+     function Oh(hh, bh, Bh) {
+       var kh;
+       console.error(bh), xh.NotificationProvider.showAlertPopup({
+         title: hh,
+         subtitle: null !== (kh = (0, Vh.l)(bh)) && void 0 !== kh ? kh : Bh,
+         confirmText: "OK"
+       })
```

#### 20. `bundles/bloxd.io/chunks/js/233.js` (Changed code · before: `L130-L151` → after: `L242-L243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786cR242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786c) · [After (L242-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/233.js#L242-L243) · [Before (L130-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/233.js#L130-L151)

```diff
-     function oZ() {
-       return pZ.c.cancelDownloadForJoin(), (0, yZ.c)(), (0, sZ.f)(), (0, rZ.f)(), (0, GZ.o)(), qZ = null, (0, gZ.m)() && (0, GZ.B)(hZ), (0, gZ.k)() && (zZ || (zZ = !0, IZ.l.subscribe("gameJoined", (() => {
-         qZ = null
-       })), IZ.l.subscribe("gamePlayable", (() => {
-         qZ = performance.now()
-       }))), QZ.e(53).then((() => QZ(44911))).then((ZZ => {
-         let {
-           startJsHeapCutReport: fZ
-         } = ZZ;
-         fZ(qZ)
-       })).catch((ZZ => {
-         console.warn("[bloxd-wasm-client] ios_jsheap_cut_v1's MiB did not start", ZZ)
-       }))), uZ(), KZ().then((ZZ => {
-         let {
-           startJoinLoad: fZ
-         } = ZZ;
- ... (6 more removed lines; see GitHub link above)
+     function vh(hh) {
+       Oh(kh, hh, Vh.d.cantOpen.text)
```

#### 21. `bundles/bloxd.io/chunks/js/233.js` (Changed code · before: `L155-L157` → after: `L254-L274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786cR254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786c) · [After (L254-L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/233.js#L254-L274) · [Before (L155-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/233.js#L155-L157)

```diff
-       return uZ(), QZ.e(160).then((() => QZ(44920))).catch((() => {})), vZ().then((() => {
-         (0, NZ.d)("phase_chunk")
-       }))
+       const hh = (0, Vh.i)(),
+         bh = (0, xh.j)("replay", (hh => null !== hh));
+       return hh || bh
+     }
+   },
+   42886: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       c: () => Oh
+     });
+     var xh = Bh(52),
+       Vh = Bh(13467),
+       kh = Bh(2706);
+ 
+     function Oh(hh) {
+       (0, kh.e)("shotDamageToShow", hh);
+       const bh = (0, xh.useRef)(hh);
+ ... (5 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/233.js` (Changed code · before: `L161-L163` → after: `L288-L297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786cR288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786c) · [After (L288-L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/233.js#L288-L297) · [Before (L161-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/233.js#L161-L163)

```diff
-       return vZ().then((ZZ => {
-         ZZ.startWasmPreviews(), ZZ.prefetchWasmPreviews()
-       }))
+       const hh = (0, vh.useNavigatePreserveSearch)(),
+         {
+           gameNameWithVariation: bh,
+           review: Bh
+         } = (0, kh.m)("connectedGame");
+       return () => {
+         Bh ? (0, vh.navigateToHomePage)() : (0, Oh.bb)((() => {
+           (0, Vh.l)("inGameReplay"), hh((0, xh.d)(bh))
+         }), "video_start")
+       }
```

#### 23. `bundles/bloxd.io/chunks/js/233.js` (Changed code · before: `L166` → after: `L300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786cR300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786c) · [After (L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/233.js#L300) · [Before (L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/233.js#L166)

```diff
-   13601: (ZZ, fZ, QZ) => {
+   13616: (hh, bh, Bh) => {
```

#### 24. `bundles/bloxd.io/chunks/js/233.js` (Changed code · before: `L171-L176` → after: `L304-L355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786cR304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786c) · [After (L304-L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/233.js#L304-L355) · [Before (L171-L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/233.js#L171-L176)

```diff
-     var aZ = QZ(459),
-       sZ = QZ(2379),
-       GZ = QZ(6675),
-       pZ = QZ(7143),
-       yZ = QZ(2325);
-     const rZ = new WeakSet;
+     var xh = Bh(19),
+       Vh = Bh(3046),
+       kh = Bh(1804),
+       Oh = Bh(1851),
+       vh = Bh(7191);
+     const Zh = async () => {
+       if ((0, Oh.i)()) {
+         if (!0 !== await kh.NotificationProvider.showPromptPopup({
+             title: "controller:menusLeaveGameTitle",
+             confirmText: "controller:menusLeaveGameLeave",
+             cancelText: "controller:menusLeaveGameStay",
+             tone: "destructive"
+           }).getResult() || "inGame" !== xh.d.get("gameState")) return
+       }
+       const hh = await (0, vh.b)();
+       "stay" !== hh && "inGame" === xh.d.get("gameState") && ("save" === hh && (0, vh.g)(), (0, Vh.f)())
+ ... (36 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/233.js` (Changed code · before: `L178-L179` → after: `L357-L367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786cR357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786c) · [After (L357-L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/233.js#L357-L367) · [Before (L178-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/233.js#L178-L179)

```diff
-     function NZ(ZZ) {
-       return !0 !== ZZ.GZ && !(0, yZ.d)(ZZ.error)
+     function dh(hh, bh) {
+       return hh(ph["player" === bh ? "other" : bh])
+     }
+ 
+     function Ih(hh, bh) {
+       const [, Bh, xh, Vh, kh] = bh;
+       return "spectated" === Bh ? "" === Vh ? hh(`${Lh}matchOver`) : hh(`${Lh}teamWins`, {
+         team: (0, Yh.o)(hh, Vh)
+       }) : "win" === Bh ? hh(`${Lh}victory`) : 0 === xh || kh.length <= 2 ? hh(`${Lh}defeat`) : hh(`${Lh}placeTitle`, {
+         place: String(xh)
+       })
```

#### 26. `bundles/bloxd.io/chunks/js/233.js` (Changed code · before: `L183` → after: `L371-L372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786cR371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786c) · [After (L371-L372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/233.js#L371-L372) · [Before (L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/233.js#L183)

```diff
-       const fZ = ZZ.asError(),
+       var bh;
+       const Bh = null === (bh = (0, ih.e)(hh, "hud").wire) || void 0 === bh ? void 0 : bh[0],
```

#### 27. `bundles/bloxd.io/chunks/js/233.js` (Changed code · before: `L185-L190` → after: `L374-L426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786cR374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786c) · [After (L374-L426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/233.js#L374-L426) · [Before (L185-L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/233.js#L185-L190)

```diff
-           debugResult: QZ
-         } = fZ;
-       if (rZ.has(QZ) || !NZ(QZ)) return;
-       rZ.add(QZ), console.log("Failed to join lobby:", fZ.message);
-       const yZ = "timedOut" === QZ.gameServerUnreachable;
-       (0, sZ.reportClientError)("matchmake_failed", fZ.message, yZ ? "CONNECT_TO_GAME_SERVER_TIMEOUT" : aZ.n[fZ.code]);
+           wire: xh,
+           lobbyAt: Vh
+         } = (0, ih.e)(hh, "roundEnd"),
+         kh = (0, Ch.i)(Vh) > 0;
+       return "ended" === Bh && "roundEnd" === xh[0] && "spectated" !== xh[1] && kh ? xh : null
+     }
+ 
+     function Sh(hh) {
+       let {
+         result: bh
+       } = hh;
+       const {
+         t: Bh
+       } = (0, Kh.D)(), xh = bh[3];
+       return (0, Qh.jsxs)("div", {
+         className: Zh()("BedwarsResultHeading", {
+ ... (37 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/233.js` (Changed code · before: `L192` → after: `L428-L485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786cR428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786c) · [After (L428-L485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/233.js#L428-L485) · [Before (L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/233.js#L192)

```diff
-         error: gZ
+         t: Vh
+       } = (0, Kh.D)(), Oh = (0, ih.e)(Bh, "leaderboard"), vh = (0, ih.e)(Bh, "spectators"), nh = (0, wh.o)(), [, oh = "", Hh = "", fh = "", , lh = []] = null !== (bh = (0, ih.e)(Bh, "hud").wire) && void 0 !== bh ? bh : [], Ch = lh.filter((hh => hh[3] > 0)), ph = (0, Yh.E)(Ch, fh) … [truncated]
+       return (0, Qh.jsx)(mh.g, {
+         titleId: "bedwarsBoardTitle",
+         title: Vh(`${Lh}${xh}`),
+         className: Zh()("BedwarsBoard", {
+           BedwarsBoardCols3: Fh(lh.length)
+         }),
+         leading: (0, Qh.jsxs)(Xh.R, {
+           className: "BedwarsBoardLeave",
+           onClick: () => {
+             (0, Th.d)()
+           },
+           children: [(0, Qh.jsx)(th.b, {
+             name: "arrow-left"
+           }), " ", Vh(`${Lh}leave`)]
+ ... (42 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/233.js` (Changed code · before: `L194-L196` → after: `L487-L690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786cR487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786c) · [After (L487-L690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/233.js#L487-L690) · [Before (L194-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/233.js#L194-L196)

```diff
-       if (gZ instanceof GZ.k && "default" !== gZ.packSource) {
-         const ZZ = (0, pZ.g)("js", "game" === gZ.packSource ? "game" : "page", (0, pZ.h)(gZ));
-         (0, sZ.reportClientError)("texture_pack", gZ, ZZ)
+       const {
+         t: vh
+       } = (0, Kh.D)(), Rh = (0, wh.o)(), nh = (0, wh.j)(), oh = (0, Hh.m)("lobbyLeaderboardRows"), Wh = (0, Hh.m)("players"), Th = [{
+         key: "name",
+         header: (0, Qh.jsxs)("span", {
+           className: "MatchBoardTeam",
+           children: [(0, Qh.jsxs)("span", {
+             className: "BedwarsBoardTeamName",
+             children: [(0, Qh.jsx)(ah, {
+               team: bh,
+               gone: "gone" === Bh
+             }), (0, Yh.o)(vh, bh), kh && (0, Qh.jsxs)("span", {
+               className: "MatchBoardYou",
+               children: [" \xb7 ", vh(`${Lh}you`)]
+             })]
+           }), (0, Qh.jsxs)("span", {
+ ... (188 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/233.js` (Changed code · before: `L199-L211` → after: `L693-L963`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786cR693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786c) · [After (L693-L963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/233.js#L693-L963) · [Before (L199-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/233.js#L199-L211)

```diff
-   },
-   13607: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       d: () => CZ,
-       g: () => rZ,
-       i: () => NZ,
-       l: () => IZ,
-       p: () => KZ
-     });
-     var aZ = QZ(459),
-       sZ = QZ(1552),
-       GZ = QZ(2374);
-     const pZ = 5e3;
+     var eh = Bh(66096),
+       Gh = Bh(66100),
+       yh = Bh(66119);
+ 
+     function Ph(hh) {
+       let {
+         store: bh,
+         votes: Bh,
+         mode: xh
+       } = hh;
+       const Vh = (0, ih.e)(bh, "lobby");
+       if ("lobby" !== Vh.wire[0]) return null;
+       const kh = Vh.wire;
+       return (0, Qh.jsx)(eh.c, {
+         status: (0, Qh.jsx)(rh, {
+           wire: kh,
+ ... (255 more added lines; see GitHub link above)
```

#### 31. `bundles/bloxd.io/chunks/js/233.js` (Changed code · before: `L214` → after: `L966-L1130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786cR966) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786c) · [After (L966-L1130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/233.js#L966-L1130) · [Before (L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/233.js#L214)

```diff
-       return ZZ.code !== aZ.n.REQUEST_TO_MATCHMAKING || !0 === ZZ.debugResult.GZ ? null : void 0 !== ZZ.debugResult.error ? (0, GZ.b)(ZZ.debugResult.error) ? "unreachable" : null : ZZ.message === aZ.o || ZZ.message === aZ.k ? "noServer" : null
+       let {
+         phase: bh,
+         endsAt: Bh
+       } = hh;
+       const {
+         t: xh
+       } = (0, Kh.D)(), Vh = (0, Ch.i)(Bh), kh = (0, Yh.A)(bh);
+       return (0, Qh.jsxs)(uh.c, {
+         level: 3,
+         surface: "hud",
+         className: Zh()("BedwarsPhaseChip SmallTextBold", {
+           Red: "bedsGone" === bh,
+           Pulse: Vh <= 10
+         }),
+         children: [null !== kh && (0, Qh.jsx)("span", {
+           className: "BedwarsPhaseItem",
+ ... (149 more added lines; see GitHub link above)
```

#### 32. `bundles/bloxd.io/chunks/js/233.js` (Changed code · before: `L218-L222` → after: `L1263-L1711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786cR1263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786c) · [After (L1263-L1711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/233.js#L1263-L1711) · [Before (L218-L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/233.js#L218-L222)

```diff
-       return sZ.d.errorWithCode(ZZ, aZ.n.REQUEST_TO_MATCHMAKING, {
-         severity: "low",
-         ...void 0 !== fZ && Number.isFinite(fZ) ? {
-           retryAfterMs: fZ
-         } : {}
+       var Bh, Vh;
+       const {
+         t: kh
+       } = (0, Kh.D)(), Oh = (0, wh.o)(), vh = (0, wh.j)(), [Zh, Rh] = (0, xh.useState)(pb), nh = (0, xh.useRef)(0), oh = (0, xh.useRef)(0);
+       (0, xh.useEffect)((() => {
+         if (bh) return () => {
+           oh.current = performance.now()
+         }
+       }), [bh]);
+       const [, Wh] = (0, xh.useReducer)((hh => hh + 1), 0), [Th, th] = (0, xh.useState)(new Map), [fh, Xh] = (0, xh.useState)(null), [mh, lh] = (0, xh.useState)(null), Ch = (0, xh.useRef)(null);
+       Ch.current ??= Sb(hh.get("hud"));
+       const ih = hh => {
+         const bh = performance.now();
+         Rh((Bh => function(hh, bh) {
+           return {
+             ...hh,
+ ... (433 more added lines; see GitHub link above)
```

#### 33. `bundles/bloxd.io/chunks/js/233.js` (Changed code · before: `L227-L229` → after: `L1723-L1748`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786cR1723) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786c) · [After (L1723-L1748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/233.js#L1723-L1748) · [Before (L227-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/233.js#L227-L229)

```diff
-       return sZ.d.errorWithCode(String(ZZ), aZ.n.REQUEST_TO_MATCHMAKING, {
-         error: ZZ,
-         severity: "medium"
+       var bh;
+       let {
+         store: Bh
+       } = hh;
+       const Vh = (0, ih.e)(Bh, "roundEnd"),
+         [kh, , , Oh = ""] = null !== (bh = (0, ih.e)(Bh, "hud").wire) && void 0 !== bh ? bh : [],
+         vh = (0, Hh.m)("localPlayerAlive"),
+         Zh = (0, Ch.i)(Vh.lobbyAt),
+         Rh = (0, wh.k)(),
+         [nh, oh] = (0, xh.useState)(0),
+         {
+           isUiHidden: Wh
+         } = (0, Mh.m)(["isUiHidden"]),
+         Th = !1 === (0, jb.k)(),
+         th = "roundEnd" === Vh.wire[0] && "ended" === kh && vh && Zh > 0 && !Rh && nh !== Vh.lobbyAt && !Wh && Th;
+       return (0, gb.p)(th), (0, Qh.jsx)(Gb.b, {
+ ... (10 more added lines; see GitHub link above)
```

#### 34. `bundles/bloxd.io/chunks/js/233.js` (Changed code · before: `L235` → after: `L1753-L1840`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786cR1753) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786c) · [After (L1753-L1840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/233.js#L1753-L1840) · [Before (L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/233.js#L235)

```diff
-       gZ.add(ZZ)
+       let {
+         wire: bh,
+         myTeam: Bh,
+         secondsLeft: Vh,
+         close: kh
+       } = hh;
+       const {
+         t: Oh
+       } = (0, Kh.D)(), vh = (0, eb.d)(), Rh = (0, Db.m)(), [nh] = (0, xh.useState)((() => performance.now())), oh = (0, gb.k)(nh), [, Wh, , Th, Hh, fh, mh, lh, Ch, ih] = bh;
+       return (0, Qh.jsx)(yb.c, {
+         close: kh,
+         togglePointerLock: !1,
+         closeOnPressBackground: !1,
+         className: "BedwarsResultsScreen MatchResultsScreen",
+         children: (0, Qh.jsxs)("section", {
+           className: Zh()("BedwarsResults", "win" === Wh ? "Won" : "Lost"),
+ ... (72 more added lines; see GitHub link above)
```

#### 35. `bundles/bloxd.io/chunks/js/233.js` (Changed code · before: `L238-L239` → after: `L1947-L1948`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786cR1947) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786c) · [After (L1947-L1948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/233.js#L1947-L1948) · [Before (L238-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/233.js#L238-L239)

```diff
-       constructor(ZZ, fZ) {
-         this.joinSignal = ZZ, this.onWaiting = fZ, this.deadline = null, this.transientDeadline = null, this.restartWaits = 0, this.transientWaits = 0, this.shownWaiting = !1, gZ.has(ZZ) && (this.deadline = performance.now(), this.transientDeadline = this.deadline)
+       constructor(hh) {
+         this.mode = hh, this.store = new jh, this.votes = null, this.unregisterUi = null
```

#### 36. `bundles/bloxd.io/chunks/js/233.js` (Changed code · before: `L241` → after: `L1950`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786cR1950) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786c) · [After (L1950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/233.js#L1950) · [Before (L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/233.js#L241)

```diff
-       async waitToAskAgain(ZZ) {
+       open(hh) {
```

#### 37. `bundles/bloxd.io/chunks/js/233.js` (Changed code · before: `L243-L265` → after: `L1952-L2002`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786cR1952) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786c) · [After (L1952-L2002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/233.js#L1952-L2002) · [Before (L243-L265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/233.js#L243-L265)

```diff
-         if (this.joinSignal.aborted) return "left";
-         const QZ = function(ZZ, fZ) {
-             let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
-             const aZ = Math.min(Math.max(ZZ * 2 ** fZ, 2e3), 15e3);
-             return Math.round(aZ * (.75 + .5 * QZ()))
-           }(ZZ, null === fZ ? this.restartWaits : this.transientWaits),
-           aZ = performance.now();
-         let sZ;
-         return null === fZ ? (this.deadline ??= aZ + 18e4, sZ = this.deadline) : (this.transientDeadline ??= fZ + 6e4, sZ = this.transientDeadline), aZ + QZ > sZ ? "over" : (null === fZ ? (this.restartWaits++, this.shownWaiting = !0, this.onWaiting(!0)) : this.transientWaits++, a … [truncated]
-           function(ZZ, fZ) {
-             if (fZ.aborted) return Promise.resolve(!1);
-             return new Promise((QZ => {
-               const aZ = () => {
-                   clearTimeout(sZ), QZ(!1)
-                 },
-                 sZ = setTimeout((() => {
- ... (7 more removed lines; see GitHub link above)
+         document.body.classList.add(hB);
+         const Bh = (0, Oh.f)(hh);
+         this.votes = Bh, this.unregisterUi = (0, kh.U)((0, xh.createElement)(xh.Fragment, null, (0, xh.createElement)(ub, {
+           store: this.store,
+           votes: Bh,
+           mode: this.mode
+         }), bh), {
+           content: (0, xh.createElement)(Nh, {
+             store: this.store,
+             titleKey: this.mode.boardTitleKey
+           })
+         })
+       }
+       close() {
+         var hh, bh;
+         document.body.classList.remove(hB), null === (hh = this.unregisterUi) || void 0 === hh || hh.call(this), this.unregisterUi = null, null === (bh = this.votes) || void 0 === bh || bh.dispose(), this.votes = null
+ ... (35 more added lines; see GitHub link above)
```

#### 38. `bundles/bloxd.io/chunks/js/233.js` (Changed code · before: `L267-L268` → after: `L2004-L2049`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786cR2004) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786c) · [After (L2004-L2049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/233.js#L2004-L2049) · [Before (L267-L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/233.js#L267-L268)

```diff
-       placed() {
-         this.shownWaiting && this.onWaiting(!1)
+     }
+ 
+     function vh(hh) {
+       return `${(0,xh.E)(hh)} Bed`
+     }
+ 
+     function Zh(hh) {
+       const bh = /^_?(\w+) Bed$/.exec(hh);
+       return bh ? (0, xh.w)(bh[1]) : null
+     }
+ 
+     function Rh(hh, bh) {
+       return hh(`${Vh}team_${bh}`)
+     }
+ 
+     function nh(hh, bh) {
+ ... (30 more added lines; see GitHub link above)
```

#### 39. `bundles/bloxd.io/chunks/js/233.js` (Changed code · before: `L271-L274` → after: `L2052-L2081`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786cR2052) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786c) · [After (L2052-L2081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/233.js#L2052-L2081) · [Before (L271-L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/233.js#L271-L274)

```diff
-     async function KZ(ZZ, fZ, QZ) {
-       let aZ = ZZ,
-         GZ = !1;
-       for (;;) {
+ 
+     function Th(hh) {
+       return "slowerRespawns" === hh ? "hourglass" : "shield-halved"
+     }
+     const Hh = new Set(["armour", "damage", "generator", "fortune", "bedTrap"]);
+ 
+     function th(hh, bh, Bh) {
+       return Hh.has(bh) ? hh(`${Vh}upgrade_${bh}`, {
+         level: (0, xh.A)(Bh)
+       }) : hh("alarm" === bh && Bh >= 2 ? `${Vh}upgrade_recallAlarm` : `${Vh}upgrade_${bh}`)
+     }
+ 
+     function fh(hh) {
+       return hh.chest ? null : kh.map((bh => {
+         let Bh = 0;
+         for (const Vh of hh.player) {
+ ... (14 more added lines; see GitHub link above)
```

#### 40. `bundles/bloxd.io/chunks/js/233.js` (Changed code · before: `L276-L295` → after: `L2083-L2117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786cR2083) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786c) · [After (L2083-L2117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/233.js#L2083-L2117) · [Before (L276-L295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/233.js#L276-L295)

```diff
-         if (!aZ.result.isError()) return QZ.placed(), aZ;
-         const ZZ = aZ.result.asError(),
-           {
-             retryAfterMs: NZ,
-             ...gZ
-           } = ZZ.debugResult,
-           IZ = void 0 === NZ ? yZ(ZZ) : null;
-         if (void 0 === NZ && null === IZ) return aZ;
-         const CZ = await QZ.waitToAskAgain(null !== NZ && void 0 !== NZ ? NZ : pZ, null === IZ ? null : null !== (rZ = aZ.askedAt) && void 0 !== rZ ? rZ : aZ.at);
-         if ("left" === CZ) return null;
-         if ("over" === CZ) {
-           if (null !== IZ && !GZ) return aZ;
-           return {
-             result: sZ.d.errorWithCode(ZZ.message, ZZ.code, {
-               ...gZ,
-               serverWaitEnded: !0
- ... (4 more removed lines; see GitHub link above)
+         const kh = hh[bh],
+           Oh = null !== (Vh = null === kh || void 0 === kh ? void 0 : kh.amount) && void 0 !== Vh ? Vh : 0,
+           vh = null === kh || void 0 === kh ? void 0 : kh.inventoryAmount;
+         return [bh, Bh && void 0 !== vh ? Math.max(0, Oh + Bh[xh] - vh) : Oh]
+       })))
+     }
+ 
+     function mh(hh, bh) {
+       const Bh = Xh(bh);
+       return kh.every(((bh, xh) => {
+         var Vh;
+         return (null === (Vh = hh[bh]) || void 0 === Vh ? void 0 : Vh.inventoryAmount) === Bh[xh]
+       }))
+     }
+   },
+   66061: (hh, bh, Bh) => {
+ ... (19 more added lines; see GitHub link above)
```
