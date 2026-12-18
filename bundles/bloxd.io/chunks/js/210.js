export const id = 210;
export const ids = [210];
export const modules = {
  10369: (ee, Pe, Ne) => {
    Ne.r(Pe), Ne.d(Pe, {
      BloxdDiscordActivitySdk: () => Ze
    });
    var Me = Ne(10378),
      qe = Ne(445),
      ye = Ne(755),
      Ye = Ne(2398),
      te = Ne(1818),
      le = Ne(23),
      se = Ne(1550),
      Qe = Ne(124),
      xe = Ne(1535),
      Re = Ne(1590),
      Le = Ne(3123);
    const me = {
        Minigames: "Playing",
        Puzzle: "Solving",
        Escape: "Escaping",
        Parkour: "Parkouring",
        "Cool Parkour": "Parkouring",
        "Two Player Parkour": "Parkouring",
        "Clutch Parkour": "Parkouring",
        "Challenging Parkour": "Parkouring",
        "Progressive Parkour": "Parkouring",
        "Themed Parkour": "Parkouring",
        Obby: "Parkouring",
        Tower: "Climbing",
        Roleplay: "Roleplaying",
        Arena: "Battling",
        Duels: "Duelling",
        Shooting: "Shooting",
        Survival: "Surviving",
        Simulator: "Grinding",
        Tycoon: "Building",
        Clicker: "Clicking",
        PvE: "Battling",
        Building: "Building",
        Horror: "Surviving",
        "Lucky Block": "Battling",
        Racing: "Racing",
        Driving: "Driving",
        "Cool Build": "Building",
        Holiday: "Celebrating",
        Adventure: "Adventuring",
        Other: "Being mischievous"
      },
      he = {
        goalRush: "Playing",
        heroesvbrainrots: "Battling",
        hideseek: "Playing",
        bingo: "Playing"
      };
    async function ue() {
      const ee = (0, te.e)(),
        {
          verb: Pe,
          title: Ne
        } = await async function(ee) {
          var Pe;
          const Ne = "Playing";
          if ((0, ye.B)(ee)) return {
            verb: Ne,
            title: "Bloxd"
          };
          const Me = (0, Qe.r)(ee);
          var qe;
          if (null !== Me) return {
            verb: null !== (qe = he[ee]) && void 0 !== qe ? qe : me[Me.type],
            title: await (0, xe.A)(Re.d.ENGLISH, Me.title)
          };
          const Ye = await (0, Le.d)(ee);
          return {
            verb: null !== (Pe = Ye && me[Ye.gameCategory]) && void 0 !== Pe ? Pe : Ne,
            title: (null === Ye || void 0 === Ye ? void 0 : Ye.name) || "a Custom World"
          }
        }(ee.requestedGameNameWithVariation);
      if ((0, te.h)(ee)) return {
        primary: `${Pe} in a Discord World`
      };
      const Me = `${Pe} in ${Ne}`;
      return (0, ye.B)(ee.lobbyName) ? {
        primary: Me
      } : {
        primary: Me,
        secondary: `Lobby ${ee.lobbyName}`
      }
    }
    var He = Ne(264);
    class Xe {
      constructor(ee, Pe, Ne) {
        this.fetchCount = ee, this.subscribeToCount = Pe, this.onChange = Ne, this.count = null
      }
      async start() {
        this.subscribeToCount((ee => {
          this.set(ee)
        })).catch((ee => {
          console.error("Failed to follow the Discord Activity's participants:", ee)
        }));
        try {
          const ee = await this.fetchCount();
          null === this.count && (this.count = ee)
        } catch (ee) {
          console.error("Failed to get the Discord Activity's participants:", ee)
        }
      }
      getCount() {
        return this.count
      }
      set(ee) {
        ee !== this.count && (this.count = ee, this.onChange())
      }
    }
    var de = Ne(2547);
    class Ve {
      constructor(ee) {
        this.discordSdk = ee
      }
      async getSkus() {
        const {
          skus: ee
        } = await (0, de.g)("getSkus", this.discordSdk.commands.getSkus()), Pe = Re.h.get().getCurrentLanguageCode();
        return ee.map((ee => {
          let {
            id: Ne,
            price: qe
          } = ee;
          return {
            id: Ne,
            displayPrice: Me.k.formatPrice(qe, Pe)
          }
        }))
      }
      async getEntitlements() {
        return (await (0, de.g)("getEntitlements", this.discordSdk.commands.getEntitlements())).entitlements
      }
      startPurchase(ee) {
        return (0, de.g)("startPurchase", this.discordSdk.commands.startPurchase({
          sku_id: ee
        }))
      }
      async onEntitlementCreated(ee) {
        const Pe = Pe => {
          let {
            entitlement: Ne
          } = Pe;
          ee(Ne)
        };
        return await (0, de.g)("subscribe", this.discordSdk.subscribe("ENTITLEMENT_CREATE", Pe)), () => {
          (0, de.g)("unsubscribe", this.discordSdk.unsubscribe("ENTITLEMENT_CREATE", Pe)).catch((ee => {
            console.error("Billing: unsubscribing from Discord's ENTITLEMENT_CREATE failed:", ee)
          }))
        }
      }
    }
    var Fe = function(ee) {
        return ee.APPLICATION_COMMANDS = "applications.commands", ee.IDENTIFY = "identify", ee.GUILDS = "guilds", ee.READ_DM_CHANNELS = "dm_channels.read", ee.WRITE_ACTIVITIES = "rpc.activities.write", ee
      }(Fe || {}),
      Se = function(ee) {
        return ee[ee.PLAYING = 0] = "PLAYING", ee
      }(Se || {});
    class Ze {
      constructor(ee) {
        this.discordSdk = ee, this.guildNameCache = {}, this.startTime = Date.now(), this.cachedAccessToken = null, this.activityUpdateId = 0, this.authenticatedAccessToken = null, this.presence = null, this.participants = new Xe((async () => {
          const {
            participants: ee
          } = await (0, de.g)("getActivityInstanceConnectedParticipants", this.discordSdk.commands.getActivityInstanceConnectedParticipants());
          return ee.length
        }), (ee => (0, de.g)("subscribe", this.discordSdk.subscribe("ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE", (Pe => {
          let {
            participants: Ne
          } = Pe;
          ee(Ne.length)
        })))), (() => {
          null !== this.presence && null !== this.presence.partyCap && this.sendPresence()
        })), this.store = void 0, this.store = new Ve(ee)
      }
      static async setup() {
        console.log("Setting up Discord SDK with client id", se.d.discordClientID);
        const ee = new Me.d(se.d.discordClientID, {
          disableConsoleLogOverride: !0
        });
        let Pe = !1;
        setTimeout((() => {
          Pe || (console.warn("Discord SDK took too long to initialize"), (0, Ye.reloadBloxd)())
        }), 15e3), await ee.ready(), Pe = !0;
        const Ne = new Ze(ee);
        return Ne.isMobilePlatform() ? (Ne.applyDiscordSafeAreaNotch(), window.addEventListener("resize", (() => {
          Ne.applyDiscordSafeAreaNotch()
        }))) : await Ne.encourageHardwareAcceleration(), Ne
      }
      async encourageHardwareAcceleration() {
        try {
          const {
            enabled: ee
          } = await (0, de.g)("encourageHardwareAcceleration", this.discordSdk.commands.encourageHardwareAcceleration());
          ee || console.warn("Hardware acceleration not enabled in the Discord client")
        } catch (ee) {
          console.error("Failed to encourage hardware acceleration in the Discord client", ee)
        }
      }
      async updateActivityDescription(ee) {
        const Pe = ++this.activityUpdateId,
          {
            primary: Ne,
            secondary: Me
          } = "homePage" === ee ? {
            primary: "Chilling in the Main Menu",
            secondary: void 0
          } : await ue();
        var qe, ye;
        Pe === this.activityUpdateId && (this.presence = {
          details: Ne,
          state: Me,
          partyCap: (qe = "homePage" === ee, ye = (0, te.h)((0, te.e)()), qe || ye ? He.c : null)
        }, await this.sendPresence())
      }
      async sendPresence() {
        if (null === this.authenticatedAccessToken || null === this.presence) return;
        const {
          details: ee,
          state: Pe,
          partyCap: Ne
        } = this.presence, Me = (qe = this.participants.getCount(), ye = Ne, null === qe || null === ye ? null : [Math.min(qe, ye), ye]);
        var qe, ye;
        await (0, de.g)("setActivity", this.discordSdk.commands.setActivity({
          activity: {
            type: Se.PLAYING,
            details: ee,
            state: Pe,
            assets: {
              large_image: "icon",
              large_text: ee
            },
            timestamps: {
              start: this.startTime
            },
            party: null === Me ? void 0 : {
              size: Me
            }
          }
        })).catch((Pe => {
          console.error(`Failed to update Discord activity rich presence with description="${ee}":`, Pe)
        }))
      }
      async invite(ee, Pe) {
        try {
          return await (0, de.g)("openInviteDialog", this.discordSdk.commands.openInviteDialog()), "dialog"
        } catch (Me) {
          console.log("Discord's invite dialog didn't open, so sharing a link instead:", Me)
        }
        const {
          success: Ne
        } = await (0, de.g)("shareLink", this.discordSdk.commands.shareLink({
          message: Pe,
          custom_id: null !== ee && void 0 !== ee ? ee : void 0
        }));
        return Ne ? "share_link" : "share_link_closed"
      }
      getLaunchCustomId() {
        return this.discordSdk.customId
      }
      getCurrentChannelType() {
        const {
          channelId: ee,
          guildId: Pe
        } = this.getCurrentChannelAndGuild();
        return null !== Pe ? qe.e.GUILD : null !== ee ? qe.e.DM : null
      }
      getRequiredScopeForCurrentChannel() {
        const ee = this.getCurrentChannelType(),
          Pe = [Fe.APPLICATION_COMMANDS, Fe.IDENTIFY, Fe.GUILDS, Fe.WRITE_ACTIVITIES];
        switch (ee) {
          case qe.e.DM:
          case qe.e.GUILD:
            return [...Pe];
          default:
            throw new Error(`Unknown Discord channel type: ${ee}`)
        }
      }
      getCurrentChannelAndGuild() {
        const {
          channelId: ee,
          guildId: Pe
        } = this.discordSdk;
        return {
          channelId: null !== ee && void 0 !== ee ? ee : null,
          guildId: null !== Pe && void 0 !== Pe ? Pe : null
        }
      }
      async askDiscordUserForAuthorization() {
        const ee = this.getRequiredScopeForCurrentChannel(),
          {
            code: Pe
          } = await (0, de.g)("authorize", this.discordSdk.commands.authorize({
            client_id: se.d.discordClientID,
            response_type: "code",
            state: "",
            prompt: "none",
            scope: ee
          }));
        return Pe
      }
      getCachedAccessToken() {
        return this.cachedAccessToken
      }
      setCachedAccessToken(ee) {
        this.cachedAccessToken = ee
      }
      isAuthenticatedWith(ee) {
        return this.authenticatedAccessToken === ee
      }
      registerGuild(ee, Pe) {
        this.guildNameCache[ee] = Pe
      }
      async authenticate(ee) {
        await (0, de.g)("authenticate", this.discordSdk.commands.authenticate({
          access_token: ee
        }));
        const Pe = null === this.authenticatedAccessToken;
        this.authenticatedAccessToken = ee, Pe && this.participants.start().then((() => this.sendPresence()))
      }
      async getUserLocale() {
        try {
          const {
            locale: ee
          } = await (0, de.g)("userSettingsGetLocale", this.discordSdk.commands.userSettingsGetLocale());
          return ee
        } catch (ee) {
          return console.error("Failed to get user locale from Discord:", ee), null
        }
      }
      async getChannelName(ee) {
        return (0, de.g)("getChannel", this.discordSdk.commands.getChannel({
          channel_id: ee
        })).then((ee => ee.name)).catch((() => "Your Current Discord Chat"))
      }
      async getDiscordContextFromChannelId(ee) {
        const Pe = await this.getChannelName(ee);
        return qe.k.from({
          type: qe.e.DM,
          channelId: ee,
          channelName: Pe
        })
      }
      getDiscordContextFromGuildId(ee) {
        const Pe = this.guildNameCache[ee];
        return (0, ye.B)(Pe) ? null : qe.h.from({
          type: qe.e.GUILD,
          guildId: ee,
          guildName: Pe
        })
      }
      async getCurrentDiscordContext() {
        const {
          channelId: ee,
          guildId: Pe
        } = this.getCurrentChannelAndGuild();
        return null !== Pe ? this.getDiscordContextFromGuildId(Pe) : null !== ee ? this.getDiscordContextFromChannelId(ee) : null
      }
      async openExternalLink(ee) {
        await (0, de.g)("openExternalLink", this.discordSdk.commands.openExternalLink({
          url: ee
        }))
      }
      exit(ee) {
        console.log("Exiting Discord Activity:", ee), this.discordSdk.close(Me.m.CLOSE_NORMAL, ee)
      }
      isMobilePlatform() {
        return this.discordSdk.platform === Me.g.MOBILE
      }
      applyDiscordSafeAreaNotch() {
        const ee = getComputedStyle(document.documentElement),
          Pe = (Pe, Ne) => {
            const Me = parseFloat(ee.getPropertyValue(`--discord-safe-area-inset-${Pe}`));
            return isNaN(Me) || 0 === Ne ? 0 : Me / Ne * 100
          };
        le.d.set({
          notchSize: {
            top: Pe("top", window.innerHeight),
            right: Math.max(Pe("right", window.innerWidth), 7),
            bottom: 0,
            left: Pe("left", window.innerWidth)
          }
        })
      }
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);