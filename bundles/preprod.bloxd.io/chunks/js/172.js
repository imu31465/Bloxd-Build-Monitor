export const id = 172;
export const ids = [172];
export const modules = {
  8805: (PP, JP, RP) => {
    RP.r(JP), RP.d(JP, {
      BloxdDiscordActivitySdk: () => TP
    });
    var AP = RP(8812),
      fP = RP(436),
      sP = RP(766),
      SP = RP(2160),
      GP = RP(1637),
      lP = RP(16),
      wP = RP(1462),
      IP = RP(143),
      gP = RP(1442),
      jP = RP(1486),
      vP = RP(3812);
    const yP = {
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
      zP = {
        goalRush: "Playing",
        heroesvbrainrots: "Battling",
        hideseek: "Playing",
        bingo: "Playing"
      };
    async function pP() {
      const PP = (0, GP.c)(),
        {
          verb: JP,
          title: RP
        } = await async function(PP) {
          var JP;
          const RP = "Playing";
          if ((0, sP.J)(PP)) return {
            verb: RP,
            title: "Bloxd"
          };
          const AP = (0, IP.n)(PP);
          var fP;
          if (null !== AP) return {
            verb: null !== (fP = zP[PP]) && void 0 !== fP ? fP : yP[AP.type],
            title: await (0, gP.y)(jP.d.ENGLISH, AP.title)
          };
          const SP = await (0, vP.d)(PP);
          return {
            verb: null !== (JP = SP && yP[SP.gameCategory]) && void 0 !== JP ? JP : RP,
            title: (null === SP || void 0 === SP ? void 0 : SP.name) || "a Custom World"
          }
        }(PP.requestedGameNameWithVariation);
      if ((0, GP.h)(PP)) return {
        primary: `${JP} in a Discord World`
      };
      const AP = `${JP} in ${RP}`;
      return (0, sP.J)(PP.lobbyName) ? {
        primary: AP
      } : {
        primary: AP,
        secondary: `Lobby ${PP.lobbyName}`
      }
    }
    var xP = RP(255);
    class LP {
      constructor(PP, JP, RP) {
        this.fetchCount = PP, this.subscribeToCount = JP, this.onChange = RP, this.count = null
      }
      async start() {
        this.subscribeToCount((PP => {
          this.set(PP)
        })).catch((PP => {
          console.error("Failed to follow the Discord Activity's participants:", PP)
        }));
        try {
          const PP = await this.fetchCount();
          null === this.count && (this.count = PP)
        } catch (PP) {
          console.error("Failed to get the Discord Activity's participants:", PP)
        }
      }
      getCount() {
        return this.count
      }
      set(PP) {
        PP !== this.count && (this.count = PP, this.onChange())
      }
    }
    var HP = RP(2298);
    class ZP {
      constructor(PP) {
        this.discordSdk = PP
      }
      async getSkus() {
        const {
          skus: PP
        } = await (0, HP.h)("getSkus", this.discordSdk.commands.getSkus()), JP = jP.g.get().getCurrentLanguageCode();
        return PP.map((PP => {
          let {
            id: RP,
            price: fP
          } = PP;
          return {
            id: RP,
            displayPrice: AP.k.formatPrice(fP, JP)
          }
        }))
      }
      async getEntitlements() {
        return (await (0, HP.h)("getEntitlements", this.discordSdk.commands.getEntitlements())).entitlements
      }
      startPurchase(PP) {
        return (0, HP.h)("startPurchase", this.discordSdk.commands.startPurchase({
          sku_id: PP
        }))
      }
      async onEntitlementCreated(PP) {
        const JP = JP => {
          let {
            entitlement: RP
          } = JP;
          PP(RP)
        };
        return await (0, HP.h)("subscribe", this.discordSdk.subscribe("ENTITLEMENT_CREATE", JP)), () => {
          (0, HP.h)("unsubscribe", this.discordSdk.unsubscribe("ENTITLEMENT_CREATE", JP)).catch((PP => {
            console.error("Billing: unsubscribing from Discord's ENTITLEMENT_CREATE failed:", PP)
          }))
        }
      }
    }
    var nP = function(PP) {
        return PP.APPLICATION_COMMANDS = "applications.commands", PP.IDENTIFY = "identify", PP.GUILDS = "guilds", PP.READ_DM_CHANNELS = "dm_channels.read", PP.WRITE_ACTIVITIES = "rpc.activities.write", PP
      }(nP || {}),
      DP = function(PP) {
        return PP[PP.PLAYING = 0] = "PLAYING", PP
      }(DP || {});
    class TP {
      constructor(PP) {
        this.discordSdk = PP, this.guildNameCache = {}, this.startTime = Date.now(), this.cachedAccessToken = null, this.activityUpdateId = 0, this.authenticatedAccessToken = null, this.presence = null, this.participants = new LP((async () => {
          const {
            participants: PP
          } = await (0, HP.h)("getActivityInstanceConnectedParticipants", this.discordSdk.commands.getActivityInstanceConnectedParticipants());
          return PP.length
        }), (PP => (0, HP.h)("subscribe", this.discordSdk.subscribe("ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE", (JP => {
          let {
            participants: RP
          } = JP;
          PP(RP.length)
        })))), (() => {
          null !== this.presence && null !== this.presence.partyCap && this.sendPresence()
        })), this.store = void 0, this.store = new ZP(PP)
      }
      static async setup() {
        console.log("Setting up Discord SDK with client id", wP.d.discordClientID);
        const PP = new AP.d(wP.d.discordClientID, {
          disableConsoleLogOverride: !0
        });
        let JP = !1;
        setTimeout((() => {
          JP || (console.warn("Discord SDK took too long to initialize"), (0, SP.reloadBloxd)())
        }), 15e3), await PP.ready(), JP = !0;
        const RP = new TP(PP);
        return RP.isMobilePlatform() ? (RP.applyDiscordSafeAreaNotch(), window.addEventListener("resize", (() => {
          RP.applyDiscordSafeAreaNotch()
        }))) : await RP.encourageHardwareAcceleration(), RP
      }
      async encourageHardwareAcceleration() {
        try {
          const {
            enabled: PP
          } = await (0, HP.h)("encourageHardwareAcceleration", this.discordSdk.commands.encourageHardwareAcceleration());
          PP || console.warn("Hardware acceleration not enabled in the Discord client")
        } catch (PP) {
          console.error("Failed to encourage hardware acceleration in the Discord client", PP)
        }
      }
      async updateActivityDescription(PP) {
        const JP = ++this.activityUpdateId,
          {
            primary: RP,
            secondary: AP
          } = "homePage" === PP ? {
            primary: "Chilling in the Main Menu",
            secondary: void 0
          } : await pP();
        var fP, sP;
        JP === this.activityUpdateId && (this.presence = {
          details: RP,
          state: AP,
          partyCap: (fP = "homePage" === PP, sP = (0, GP.h)((0, GP.c)()), fP || sP ? xP.d : null)
        }, await this.sendPresence())
      }
      async sendPresence() {
        if (null === this.authenticatedAccessToken || null === this.presence) return;
        const {
          details: PP,
          state: JP,
          partyCap: RP
        } = this.presence, AP = (fP = this.participants.getCount(), sP = RP, null === fP || null === sP ? null : [Math.min(fP, sP), sP]);
        var fP, sP;
        await (0, HP.h)("setActivity", this.discordSdk.commands.setActivity({
          activity: {
            type: DP.PLAYING,
            details: PP,
            state: JP,
            assets: {
              large_image: "icon",
              large_text: PP
            },
            timestamps: {
              start: this.startTime
            },
            party: null === AP ? void 0 : {
              size: AP
            }
          }
        })).catch((JP => {
          console.error(`Failed to update Discord activity rich presence with description="${PP}":`, JP)
        }))
      }
      async invite(PP, JP) {
        try {
          return await (0, HP.h)("openInviteDialog", this.discordSdk.commands.openInviteDialog()), "dialog"
        } catch (AP) {
          console.log("Discord's invite dialog didn't open, so sharing a link instead:", AP)
        }
        const {
          success: RP
        } = await (0, HP.h)("shareLink", this.discordSdk.commands.shareLink({
          message: JP,
          custom_id: null !== PP && void 0 !== PP ? PP : void 0
        }));
        return RP ? "share_link" : "share_link_closed"
      }
      getLaunchCustomId() {
        return this.discordSdk.customId
      }
      getCurrentChannelType() {
        const {
          channelId: PP,
          guildId: JP
        } = this.getCurrentChannelAndGuild();
        return null !== JP ? fP.b.GUILD : null !== PP ? fP.b.DM : null
      }
      getRequiredScopeForCurrentChannel() {
        const PP = this.getCurrentChannelType(),
          JP = [nP.APPLICATION_COMMANDS, nP.IDENTIFY, nP.GUILDS, nP.WRITE_ACTIVITIES];
        switch (PP) {
          case fP.b.DM:
          case fP.b.GUILD:
            return [...JP];
          default:
            throw new Error(`Unknown Discord channel type: ${PP}`)
        }
      }
      getCurrentChannelAndGuild() {
        const {
          channelId: PP,
          guildId: JP
        } = this.discordSdk;
        return {
          channelId: null !== PP && void 0 !== PP ? PP : null,
          guildId: null !== JP && void 0 !== JP ? JP : null
        }
      }
      async askDiscordUserForAuthorization() {
        const PP = this.getRequiredScopeForCurrentChannel(),
          {
            code: JP
          } = await (0, HP.h)("authorize", this.discordSdk.commands.authorize({
            client_id: wP.d.discordClientID,
            response_type: "code",
            state: "",
            prompt: "none",
            scope: PP
          }));
        return JP
      }
      getCachedAccessToken() {
        return this.cachedAccessToken
      }
      setCachedAccessToken(PP) {
        this.cachedAccessToken = PP
      }
      isAuthenticatedWith(PP) {
        return this.authenticatedAccessToken === PP
      }
      registerGuild(PP, JP) {
        this.guildNameCache[PP] = JP
      }
      async authenticate(PP) {
        await (0, HP.h)("authenticate", this.discordSdk.commands.authenticate({
          access_token: PP
        }));
        const JP = null === this.authenticatedAccessToken;
        this.authenticatedAccessToken = PP, JP && this.participants.start().then((() => this.sendPresence()))
      }
      async getUserLocale() {
        try {
          const {
            locale: PP
          } = await (0, HP.h)("userSettingsGetLocale", this.discordSdk.commands.userSettingsGetLocale());
          return PP
        } catch (PP) {
          return console.error("Failed to get user locale from Discord:", PP), null
        }
      }
      async getChannelName(PP) {
        return (0, HP.h)("getChannel", this.discordSdk.commands.getChannel({
          channel_id: PP
        })).then((PP => PP.name)).catch((() => "Your Current Discord Chat"))
      }
      async getDiscordContextFromChannelId(PP) {
        const JP = await this.getChannelName(PP);
        return fP.g.from({
          type: fP.b.DM,
          channelId: PP,
          channelName: JP
        })
      }
      getDiscordContextFromGuildId(PP) {
        const JP = this.guildNameCache[PP];
        return (0, sP.J)(JP) ? null : fP.e.from({
          type: fP.b.GUILD,
          guildId: PP,
          guildName: JP
        })
      }
      async getCurrentDiscordContext() {
        const {
          channelId: PP,
          guildId: JP
        } = this.getCurrentChannelAndGuild();
        return null !== JP ? this.getDiscordContextFromGuildId(JP) : null !== PP ? this.getDiscordContextFromChannelId(PP) : null
      }
      async openExternalLink(PP) {
        await (0, HP.h)("openExternalLink", this.discordSdk.commands.openExternalLink({
          url: PP
        }))
      }
      exit(PP) {
        console.log("Exiting Discord Activity:", PP), this.discordSdk.close(AP.o.CLOSE_NORMAL, PP)
      }
      isMobilePlatform() {
        return this.discordSdk.platform === AP.g.MOBILE
      }
      applyDiscordSafeAreaNotch() {
        const PP = getComputedStyle(document.documentElement),
          JP = (JP, RP) => {
            const AP = parseFloat(PP.getPropertyValue(`--discord-safe-area-inset-${JP}`));
            return isNaN(AP) || 0 === RP ? 0 : AP / RP * 100
          };
        lP.e.set({
          notchSize: {
            top: JP("top", window.innerHeight),
            right: Math.max(JP("right", window.innerWidth), 7),
            bottom: 0,
            left: JP("left", window.innerWidth)
          }
        })
      }
    }
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);