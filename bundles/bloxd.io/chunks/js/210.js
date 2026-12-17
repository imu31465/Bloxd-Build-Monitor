export const id = 210;
export const ids = [210];
export const modules = {
  10532: (UU, jU, eU) => {
    eU.r(jU), eU.d(jU, {
      BloxdDiscordActivitySdk: () => LU
    });
    var nU = eU(10536),
      FU = eU(457),
      OU = eU(783),
      pU = eU(2427),
      KU = eU(1827),
      TU = eU(15),
      wU = eU(1545),
      qU = eU(136),
      uU = eU(1527),
      AU = eU(1586),
      lU = eU(3185);
    const JU = {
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
      WU = {
        goalRush: "Playing",
        heroesvbrainrots: "Battling",
        hideseek: "Playing",
        bingo: "Playing"
      };
    async function aU() {
      const UU = (0, KU.d)(),
        {
          verb: jU,
          title: eU
        } = await async function(UU) {
          var jU;
          const eU = "Playing";
          if ((0, OU.I)(UU)) return {
            verb: eU,
            title: "Bloxd"
          };
          const nU = (0, qU.k)(UU);
          var FU;
          if (null !== nU) return {
            verb: null !== (FU = WU[UU]) && void 0 !== FU ? FU : JU[nU.type],
            title: await (0, uU.L)(AU.e.ENGLISH, nU.title)
          };
          const pU = await (0, lU.d)(UU);
          return {
            verb: null !== (jU = pU && JU[pU.gameCategory]) && void 0 !== jU ? jU : eU,
            title: (null === pU || void 0 === pU ? void 0 : pU.name) || "a Custom World"
          }
        }(UU.requestedGameNameWithVariation);
      if ((0, KU.h)(UU)) return {
        primary: `${jU} in a Discord World`
      };
      const nU = `${jU} in ${eU}`;
      return (0, OU.I)(UU.lobbyName) ? {
        primary: nU
      } : {
        primary: nU,
        secondary: `Lobby ${UU.lobbyName}`
      }
    }
    var zU = eU(258);
    class fU {
      constructor(UU, jU, eU) {
        this.fetchCount = UU, this.subscribeToCount = jU, this.onChange = eU, this.count = null
      }
      async start() {
        this.subscribeToCount((UU => {
          this.set(UU)
        })).catch((UU => {
          console.error("Failed to follow the Discord Activity's participants:", UU)
        }));
        try {
          const UU = await this.fetchCount();
          null === this.count && (this.count = UU)
        } catch (UU) {
          console.error("Failed to get the Discord Activity's participants:", UU)
        }
      }
      getCount() {
        return this.count
      }
      set(UU) {
        UU !== this.count && (this.count = UU, this.onChange())
      }
    }
    var tU = eU(2585);
    class HU {
      constructor(UU) {
        this.discordSdk = UU
      }
      async getSkus() {
        const {
          skus: UU
        } = await (0, tU.d)("getSkus", this.discordSdk.commands.getSkus()), jU = AU.h.get().getCurrentLanguageCode();
        return UU.map((UU => {
          let {
            id: eU,
            price: FU
          } = UU;
          return {
            id: eU,
            displayPrice: nU.g.formatPrice(FU, jU)
          }
        }))
      }
      async getEntitlements() {
        return (await (0, tU.d)("getEntitlements", this.discordSdk.commands.getEntitlements())).entitlements
      }
      startPurchase(UU) {
        return (0, tU.d)("startPurchase", this.discordSdk.commands.startPurchase({
          sku_id: UU
        }))
      }
      async onEntitlementCreated(UU) {
        const jU = jU => {
          let {
            entitlement: eU
          } = jU;
          UU(eU)
        };
        return await (0, tU.d)("subscribe", this.discordSdk.subscribe("ENTITLEMENT_CREATE", jU)), () => {
          (0, tU.d)("unsubscribe", this.discordSdk.unsubscribe("ENTITLEMENT_CREATE", jU)).catch((UU => {
            console.error("Billing: unsubscribing from Discord's ENTITLEMENT_CREATE failed:", UU)
          }))
        }
      }
    }
    var DU = function(UU) {
        return UU.APPLICATION_COMMANDS = "applications.commands", UU.IDENTIFY = "identify", UU.GUILDS = "guilds", UU.READ_DM_CHANNELS = "dm_channels.read", UU.WRITE_ACTIVITIES = "rpc.activities.write", UU
      }(DU || {}),
      RU = function(UU) {
        return UU[UU.PLAYING = 0] = "PLAYING", UU
      }(RU || {});
    class LU {
      constructor(UU) {
        this.discordSdk = UU, this.guildNameCache = {}, this.startTime = Date.now(), this.cachedAccessToken = null, this.activityUpdateId = 0, this.authenticatedAccessToken = null, this.presence = null, this.participants = new fU((async () => {
          const {
            participants: UU
          } = await (0, tU.d)("getActivityInstanceConnectedParticipants", this.discordSdk.commands.getActivityInstanceConnectedParticipants());
          return UU.length
        }), (UU => (0, tU.d)("subscribe", this.discordSdk.subscribe("ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE", (jU => {
          let {
            participants: eU
          } = jU;
          UU(eU.length)
        })))), (() => {
          null !== this.presence && null !== this.presence.partyCap && this.sendPresence()
        })), this.store = void 0, this.store = new HU(UU)
      }
      static async setup() {
        console.log("Setting up Discord SDK with client id", wU.e.discordClientID);
        const UU = new nU.c(wU.e.discordClientID, {
          disableConsoleLogOverride: !0
        });
        let jU = !1;
        setTimeout((() => {
          jU || (console.warn("Discord SDK took too long to initialize"), (0, pU.reloadBloxd)())
        }), 15e3), await UU.ready(), jU = !0;
        const eU = new LU(UU);
        return eU.isMobilePlatform() ? (eU.applyDiscordSafeAreaNotch(), window.addEventListener("resize", (() => {
          eU.applyDiscordSafeAreaNotch()
        }))) : await eU.encourageHardwareAcceleration(), eU
      }
      async encourageHardwareAcceleration() {
        try {
          const {
            enabled: UU
          } = await (0, tU.d)("encourageHardwareAcceleration", this.discordSdk.commands.encourageHardwareAcceleration());
          UU || console.warn("Hardware acceleration not enabled in the Discord client")
        } catch (UU) {
          console.error("Failed to encourage hardware acceleration in the Discord client", UU)
        }
      }
      async updateActivityDescription(UU) {
        const jU = ++this.activityUpdateId,
          {
            primary: eU,
            secondary: nU
          } = "homePage" === UU ? {
            primary: "Chilling in the Main Menu",
            secondary: void 0
          } : await aU();
        var FU, OU;
        jU === this.activityUpdateId && (this.presence = {
          details: eU,
          state: nU,
          partyCap: (FU = "homePage" === UU, OU = (0, KU.h)((0, KU.d)()), FU || OU ? zU.d : null)
        }, await this.sendPresence())
      }
      async sendPresence() {
        if (null === this.authenticatedAccessToken || null === this.presence) return;
        const {
          details: UU,
          state: jU,
          partyCap: eU
        } = this.presence, nU = (FU = this.participants.getCount(), OU = eU, null === FU || null === OU ? null : [Math.min(FU, OU), OU]);
        var FU, OU;
        await (0, tU.d)("setActivity", this.discordSdk.commands.setActivity({
          activity: {
            type: RU.PLAYING,
            details: UU,
            state: jU,
            assets: {
              large_image: "icon",
              large_text: UU
            },
            timestamps: {
              start: this.startTime
            },
            party: null === nU ? void 0 : {
              size: nU
            }
          }
        })).catch((jU => {
          console.error(`Failed to update Discord activity rich presence with description="${UU}":`, jU)
        }))
      }
      async invite(UU, jU) {
        try {
          return await (0, tU.d)("openInviteDialog", this.discordSdk.commands.openInviteDialog()), "dialog"
        } catch (nU) {
          console.log("Discord's invite dialog didn't open, so sharing a link instead:", nU)
        }
        const {
          success: eU
        } = await (0, tU.d)("shareLink", this.discordSdk.commands.shareLink({
          message: jU,
          custom_id: null !== UU && void 0 !== UU ? UU : void 0
        }));
        return eU ? "share_link" : "share_link_closed"
      }
      getLaunchCustomId() {
        return this.discordSdk.customId
      }
      getCurrentChannelType() {
        const {
          channelId: UU,
          guildId: jU
        } = this.getCurrentChannelAndGuild();
        return null !== jU ? FU.e.GUILD : null !== UU ? FU.e.DM : null
      }
      getRequiredScopeForCurrentChannel() {
        const UU = this.getCurrentChannelType(),
          jU = [DU.APPLICATION_COMMANDS, DU.IDENTIFY, DU.GUILDS, DU.WRITE_ACTIVITIES];
        switch (UU) {
          case FU.e.DM:
          case FU.e.GUILD:
            return [...jU];
          default:
            throw new Error(`Unknown Discord channel type: ${UU}`)
        }
      }
      getCurrentChannelAndGuild() {
        const {
          channelId: UU,
          guildId: jU
        } = this.discordSdk;
        return {
          channelId: null !== UU && void 0 !== UU ? UU : null,
          guildId: null !== jU && void 0 !== jU ? jU : null
        }
      }
      async askDiscordUserForAuthorization() {
        const UU = this.getRequiredScopeForCurrentChannel(),
          {
            code: jU
          } = await (0, tU.d)("authorize", this.discordSdk.commands.authorize({
            client_id: wU.e.discordClientID,
            response_type: "code",
            state: "",
            prompt: "none",
            scope: UU
          }));
        return jU
      }
      getCachedAccessToken() {
        return this.cachedAccessToken
      }
      setCachedAccessToken(UU) {
        this.cachedAccessToken = UU
      }
      isAuthenticatedWith(UU) {
        return this.authenticatedAccessToken === UU
      }
      registerGuild(UU, jU) {
        this.guildNameCache[UU] = jU
      }
      async authenticate(UU) {
        await (0, tU.d)("authenticate", this.discordSdk.commands.authenticate({
          access_token: UU
        }));
        const jU = null === this.authenticatedAccessToken;
        this.authenticatedAccessToken = UU, jU && this.participants.start().then((() => this.sendPresence()))
      }
      async getUserLocale() {
        try {
          const {
            locale: UU
          } = await (0, tU.d)("userSettingsGetLocale", this.discordSdk.commands.userSettingsGetLocale());
          return UU
        } catch (UU) {
          return console.error("Failed to get user locale from Discord:", UU), null
        }
      }
      async getChannelName(UU) {
        return (0, tU.d)("getChannel", this.discordSdk.commands.getChannel({
          channel_id: UU
        })).then((UU => UU.name)).catch((() => "Your Current Discord Chat"))
      }
      async getDiscordContextFromChannelId(UU) {
        const jU = await this.getChannelName(UU);
        return FU.g.from({
          type: FU.e.DM,
          channelId: UU,
          channelName: jU
        })
      }
      getDiscordContextFromGuildId(UU) {
        const jU = this.guildNameCache[UU];
        return (0, OU.I)(jU) ? null : FU.f.from({
          type: FU.e.GUILD,
          guildId: UU,
          guildName: jU
        })
      }
      async getCurrentDiscordContext() {
        const {
          channelId: UU,
          guildId: jU
        } = this.getCurrentChannelAndGuild();
        return null !== jU ? this.getDiscordContextFromGuildId(jU) : null !== UU ? this.getDiscordContextFromChannelId(UU) : null
      }
      async openExternalLink(UU) {
        await (0, tU.d)("openExternalLink", this.discordSdk.commands.openExternalLink({
          url: UU
        }))
      }
      exit(UU) {
        console.log("Exiting Discord Activity:", UU), this.discordSdk.close(nU.i.CLOSE_NORMAL, UU)
      }
      isMobilePlatform() {
        return this.discordSdk.platform === nU.e.MOBILE
      }
      applyDiscordSafeAreaNotch() {
        const UU = getComputedStyle(document.documentElement),
          jU = (jU, eU) => {
            const nU = parseFloat(UU.getPropertyValue(`--discord-safe-area-inset-${jU}`));
            return isNaN(nU) || 0 === eU ? 0 : nU / eU * 100
          };
        TU.e.set({
          notchSize: {
            top: jU("top", window.innerHeight),
            right: Math.max(jU("right", window.innerWidth), 7),
            bottom: 0,
            left: jU("left", window.innerWidth)
          }
        })
      }
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);