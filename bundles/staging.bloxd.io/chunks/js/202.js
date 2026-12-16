export const id = 202;
export const ids = [202];
export const modules = {
  10007: (II, JI, iI) => {
    iI.r(JI), iI.d(JI, {
      BloxdDiscordActivitySdk: () => yI
    });
    var pI = iI(10011),
      rI = iI(448),
      mI = iI(784),
      EI = iI(2421),
      gI = iI(1829),
      wI = iI(12),
      MI = iI(1576),
      uI = iI(134),
      xI = iI(1566),
      kI = iI(1612),
      eI = iI(3153);
    const PI = {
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
      DI = {
        goalRush: "Playing",
        heroesvbrainrots: "Battling",
        hideseek: "Playing",
        bingo: "Playing"
      };
    async function LI() {
      const II = (0, gI.c)(),
        {
          verb: JI,
          title: iI
        } = await async function(II) {
          var JI;
          const iI = "Playing";
          if ((0, mI.G)(II)) return {
            verb: iI,
            title: "Bloxd"
          };
          const pI = (0, uI.m)(II);
          var rI;
          if (null !== pI) return {
            verb: null !== (rI = DI[II]) && void 0 !== rI ? rI : PI[pI.type],
            title: await (0, xI.A)(kI.e.ENGLISH, pI.title)
          };
          const EI = await (0, eI.g)(II);
          return {
            verb: null !== (JI = EI && PI[EI.gameCategory]) && void 0 !== JI ? JI : iI,
            title: (null === EI || void 0 === EI ? void 0 : EI.name) || "a Custom World"
          }
        }(II.requestedGameNameWithVariation);
      if ((0, gI.h)(II)) return {
        primary: `${JI} in a Discord World`
      };
      const pI = `${JI} in ${iI}`;
      return (0, mI.G)(II.lobbyName) ? {
        primary: pI
      } : {
        primary: pI,
        secondary: `Lobby ${II.lobbyName}`
      }
    }
    var XI = iI(259);
    class HI {
      constructor(II, JI, iI) {
        this.fetchCount = II, this.subscribeToCount = JI, this.onChange = iI, this.count = null
      }
      async start() {
        this.subscribeToCount((II => {
          this.set(II)
        })).catch((II => {
          console.error("Failed to follow the Discord Activity's participants:", II)
        }));
        try {
          const II = await this.fetchCount();
          null === this.count && (this.count = II)
        } catch (II) {
          console.error("Failed to get the Discord Activity's participants:", II)
        }
      }
      getCount() {
        return this.count
      }
      set(II) {
        II !== this.count && (this.count = II, this.onChange())
      }
    }
    var qI = iI(2565);
    class hI {
      constructor(II) {
        this.discordSdk = II
      }
      async getSkus() {
        const {
          skus: II
        } = await (0, qI.e)("getSkus", this.discordSdk.commands.getSkus()), JI = kI.i.get().getCurrentLanguageCode();
        return II.map((II => {
          let {
            id: iI,
            price: rI
          } = II;
          return {
            id: iI,
            displayPrice: pI.j.formatPrice(rI, JI)
          }
        }))
      }
      async getEntitlements() {
        return (await (0, qI.e)("getEntitlements", this.discordSdk.commands.getEntitlements())).entitlements
      }
      startPurchase(II) {
        return (0, qI.e)("startPurchase", this.discordSdk.commands.startPurchase({
          sku_id: II
        }))
      }
      async onEntitlementCreated(II) {
        const JI = JI => {
          let {
            entitlement: iI
          } = JI;
          II(iI)
        };
        return await (0, qI.e)("subscribe", this.discordSdk.subscribe("ENTITLEMENT_CREATE", JI)), () => {
          (0, qI.e)("unsubscribe", this.discordSdk.unsubscribe("ENTITLEMENT_CREATE", JI)).catch((II => {
            console.error("Billing: unsubscribing from Discord's ENTITLEMENT_CREATE failed:", II)
          }))
        }
      }
    }
    var ZI = function(II) {
        return II.APPLICATION_COMMANDS = "applications.commands", II.IDENTIFY = "identify", II.GUILDS = "guilds", II.READ_DM_CHANNELS = "dm_channels.read", II.WRITE_ACTIVITIES = "rpc.activities.write", II
      }(ZI || {}),
      KI = function(II) {
        return II[II.PLAYING = 0] = "PLAYING", II
      }(KI || {});
    class yI {
      constructor(II) {
        this.discordSdk = II, this.guildNameCache = {}, this.startTime = Date.now(), this.cachedAccessToken = null, this.activityUpdateId = 0, this.authenticatedAccessToken = null, this.presence = null, this.participants = new HI((async () => {
          const {
            participants: II
          } = await (0, qI.e)("getActivityInstanceConnectedParticipants", this.discordSdk.commands.getActivityInstanceConnectedParticipants());
          return II.length
        }), (II => (0, qI.e)("subscribe", this.discordSdk.subscribe("ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE", (JI => {
          let {
            participants: iI
          } = JI;
          II(iI.length)
        })))), (() => {
          null !== this.presence && null !== this.presence.partyCap && this.sendPresence()
        })), this.store = void 0, this.store = new hI(II)
      }
      static async setup() {
        console.log("Setting up Discord SDK with client id", MI.b.discordClientID);
        const II = new pI.c(MI.b.discordClientID, {
          disableConsoleLogOverride: !0
        });
        let JI = !1;
        setTimeout((() => {
          JI || (console.warn("Discord SDK took too long to initialize"), (0, EI.reloadBloxd)())
        }), 15e3), await II.ready(), JI = !0;
        const iI = new yI(II);
        return iI.isMobilePlatform() ? (iI.applyDiscordSafeAreaNotch(), window.addEventListener("resize", (() => {
          iI.applyDiscordSafeAreaNotch()
        }))) : await iI.encourageHardwareAcceleration(), iI
      }
      async encourageHardwareAcceleration() {
        try {
          const {
            enabled: II
          } = await (0, qI.e)("encourageHardwareAcceleration", this.discordSdk.commands.encourageHardwareAcceleration());
          II || console.warn("Hardware acceleration not enabled in the Discord client")
        } catch (II) {
          console.error("Failed to encourage hardware acceleration in the Discord client", II)
        }
      }
      async updateActivityDescription(II) {
        const JI = ++this.activityUpdateId,
          {
            primary: iI,
            secondary: pI
          } = "homePage" === II ? {
            primary: "Chilling in the Main Menu",
            secondary: void 0
          } : await LI();
        var rI, mI;
        JI === this.activityUpdateId && (this.presence = {
          details: iI,
          state: pI,
          partyCap: (rI = "homePage" === II, mI = (0, gI.h)((0, gI.c)()), rI || mI ? XI.b : null)
        }, await this.sendPresence())
      }
      async sendPresence() {
        if (null === this.authenticatedAccessToken || null === this.presence) return;
        const {
          details: II,
          state: JI,
          partyCap: iI
        } = this.presence, pI = (rI = this.participants.getCount(), mI = iI, null === rI || null === mI ? null : [Math.min(rI, mI), mI]);
        var rI, mI;
        await (0, qI.e)("setActivity", this.discordSdk.commands.setActivity({
          activity: {
            type: KI.PLAYING,
            details: II,
            state: JI,
            assets: {
              large_image: "icon",
              large_text: II
            },
            timestamps: {
              start: this.startTime
            },
            party: null === pI ? void 0 : {
              size: pI
            }
          }
        })).catch((JI => {
          console.error(`Failed to update Discord activity rich presence with description="${II}":`, JI)
        }))
      }
      async invite(II, JI) {
        try {
          return await (0, qI.e)("openInviteDialog", this.discordSdk.commands.openInviteDialog()), "dialog"
        } catch (pI) {
          console.log("Discord's invite dialog didn't open, so sharing a link instead:", pI)
        }
        const {
          success: iI
        } = await (0, qI.e)("shareLink", this.discordSdk.commands.shareLink({
          message: JI,
          custom_id: null !== II && void 0 !== II ? II : void 0
        }));
        return iI ? "share_link" : "share_link_closed"
      }
      getLaunchCustomId() {
        return this.discordSdk.customId
      }
      getCurrentChannelType() {
        const {
          channelId: II,
          guildId: JI
        } = this.getCurrentChannelAndGuild();
        return null !== JI ? rI.b.GUILD : null !== II ? rI.b.DM : null
      }
      getRequiredScopeForCurrentChannel() {
        const II = this.getCurrentChannelType(),
          JI = [ZI.APPLICATION_COMMANDS, ZI.IDENTIFY, ZI.GUILDS, ZI.WRITE_ACTIVITIES];
        switch (II) {
          case rI.b.DM:
          case rI.b.GUILD:
            return [...JI];
          default:
            throw new Error(`Unknown Discord channel type: ${II}`)
        }
      }
      getCurrentChannelAndGuild() {
        const {
          channelId: II,
          guildId: JI
        } = this.discordSdk;
        return {
          channelId: null !== II && void 0 !== II ? II : null,
          guildId: null !== JI && void 0 !== JI ? JI : null
        }
      }
      async askDiscordUserForAuthorization() {
        const II = this.getRequiredScopeForCurrentChannel(),
          {
            code: JI
          } = await (0, qI.e)("authorize", this.discordSdk.commands.authorize({
            client_id: MI.b.discordClientID,
            response_type: "code",
            state: "",
            prompt: "none",
            scope: II
          }));
        return JI
      }
      getCachedAccessToken() {
        return this.cachedAccessToken
      }
      setCachedAccessToken(II) {
        this.cachedAccessToken = II
      }
      isAuthenticatedWith(II) {
        return this.authenticatedAccessToken === II
      }
      registerGuild(II, JI) {
        this.guildNameCache[II] = JI
      }
      async authenticate(II) {
        await (0, qI.e)("authenticate", this.discordSdk.commands.authenticate({
          access_token: II
        }));
        const JI = null === this.authenticatedAccessToken;
        this.authenticatedAccessToken = II, JI && this.participants.start().then((() => this.sendPresence()))
      }
      async getUserLocale() {
        try {
          const {
            locale: II
          } = await (0, qI.e)("userSettingsGetLocale", this.discordSdk.commands.userSettingsGetLocale());
          return II
        } catch (II) {
          return console.error("Failed to get user locale from Discord:", II), null
        }
      }
      async getChannelName(II) {
        return (0, qI.e)("getChannel", this.discordSdk.commands.getChannel({
          channel_id: II
        })).then((II => II.name)).catch((() => "Your Current Discord Chat"))
      }
      async getDiscordContextFromChannelId(II) {
        const JI = await this.getChannelName(II);
        return rI.f.from({
          type: rI.b.DM,
          channelId: II,
          channelName: JI
        })
      }
      getDiscordContextFromGuildId(II) {
        const JI = this.guildNameCache[II];
        return (0, mI.G)(JI) ? null : rI.d.from({
          type: rI.b.GUILD,
          guildId: II,
          guildName: JI
        })
      }
      async getCurrentDiscordContext() {
        const {
          channelId: II,
          guildId: JI
        } = this.getCurrentChannelAndGuild();
        return null !== JI ? this.getDiscordContextFromGuildId(JI) : null !== II ? this.getDiscordContextFromChannelId(II) : null
      }
      async openExternalLink(II) {
        await (0, qI.e)("openExternalLink", this.discordSdk.commands.openExternalLink({
          url: II
        }))
      }
      exit(II) {
        console.log("Exiting Discord Activity:", II), this.discordSdk.close(pI.m.CLOSE_NORMAL, II)
      }
      isMobilePlatform() {
        return this.discordSdk.platform === pI.g.MOBILE
      }
      applyDiscordSafeAreaNotch() {
        const II = getComputedStyle(document.documentElement),
          JI = (JI, iI) => {
            const pI = parseFloat(II.getPropertyValue(`--discord-safe-area-inset-${JI}`));
            return isNaN(pI) || 0 === iI ? 0 : pI / iI * 100
          };
        wI.d.set({
          notchSize: {
            top: JI("top", window.innerHeight),
            right: Math.max(JI("right", window.innerWidth), 7),
            bottom: 0,
            left: JI("left", window.innerWidth)
          }
        })
      }
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);