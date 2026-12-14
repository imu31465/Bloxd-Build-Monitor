export const id = 190;
export const ids = [190];
export const modules = {
  9568: (YY, QY, bY) => {
    bY.r(QY), bY.d(QY, {
      BloxdDiscordActivitySdk: () => mY
    });
    var lY = bY(9576),
      HY = bY(432),
      vY = bY(739),
      qY = bY(2297),
      BY = bY(1765),
      VY = bY(16),
      yY = bY(1529),
      pY = bY(131),
      ZY = bY(1517),
      fY = bY(1561),
      CY = bY(2969);
    const oY = {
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
      FY = {
        goalRush: "Playing",
        heroesvbrainrots: "Battling",
        hideseek: "Playing",
        bingo: "Playing"
      };
    async function xY() {
      const YY = (0, BY.e)(),
        {
          verb: QY,
          title: bY
        } = await async function(YY) {
          var QY;
          const bY = "Playing";
          if ((0, vY.E)(YY)) return {
            verb: bY,
            title: "Bloxd"
          };
          const lY = (0, pY.o)(YY);
          var HY;
          if (null !== lY) return {
            verb: null !== (HY = FY[YY]) && void 0 !== HY ? HY : oY[lY.type],
            title: await (0, ZY.x)(fY.e.ENGLISH, lY.title)
          };
          const qY = await (0, CY.e)(YY);
          return {
            verb: null !== (QY = qY && oY[qY.gameCategory]) && void 0 !== QY ? QY : bY,
            title: (null === qY || void 0 === qY ? void 0 : qY.name) || "a Custom World"
          }
        }(YY.requestedGameNameWithVariation);
      if ((0, BY.i)(YY)) return {
        primary: `${QY} in a Discord World`
      };
      const lY = `${QY} in ${bY}`;
      return (0, vY.E)(YY.lobbyName) ? {
        primary: lY
      } : {
        primary: lY,
        secondary: `Lobby ${YY.lobbyName}`
      }
    }
    var KY = bY(252);
    class eY {
      constructor(YY, QY, bY) {
        this.fetchCount = YY, this.subscribeToCount = QY, this.onChange = bY, this.count = null
      }
      async start() {
        this.subscribeToCount((YY => {
          this.set(YY)
        })).catch((YY => {
          console.error("Failed to follow the Discord Activity's participants:", YY)
        }));
        try {
          const YY = await this.fetchCount();
          null === this.count && (this.count = YY)
        } catch (YY) {
          console.error("Failed to get the Discord Activity's participants:", YY)
        }
      }
      getCount() {
        return this.count
      }
      set(YY) {
        YY !== this.count && (this.count = YY, this.onChange())
      }
    }
    var DY = bY(2439);
    class GY {
      constructor(YY) {
        this.discordSdk = YY
      }
      async getSkus() {
        const {
          skus: YY
        } = await (0, DY.e)("getSkus", this.discordSdk.commands.getSkus()), QY = fY.g.get().getCurrentLanguageCode();
        return YY.map((YY => {
          let {
            id: bY,
            price: HY
          } = YY;
          return {
            id: bY,
            displayPrice: lY.g.formatPrice(HY, QY)
          }
        }))
      }
      async getEntitlements() {
        return (await (0, DY.e)("getEntitlements", this.discordSdk.commands.getEntitlements())).entitlements
      }
      startPurchase(YY) {
        return (0, DY.e)("startPurchase", this.discordSdk.commands.startPurchase({
          sku_id: YY
        }))
      }
      async onEntitlementCreated(YY) {
        const QY = QY => {
          let {
            entitlement: bY
          } = QY;
          YY(bY)
        };
        return await (0, DY.e)("subscribe", this.discordSdk.subscribe("ENTITLEMENT_CREATE", QY)), () => {
          (0, DY.e)("unsubscribe", this.discordSdk.unsubscribe("ENTITLEMENT_CREATE", QY)).catch((YY => {
            console.error("Billing: unsubscribing from Discord's ENTITLEMENT_CREATE failed:", YY)
          }))
        }
      }
    }
    var AY = function(YY) {
        return YY.APPLICATION_COMMANDS = "applications.commands", YY.IDENTIFY = "identify", YY.GUILDS = "guilds", YY.READ_DM_CHANNELS = "dm_channels.read", YY.WRITE_ACTIVITIES = "rpc.activities.write", YY
      }(AY || {}),
      LY = function(YY) {
        return YY[YY.PLAYING = 0] = "PLAYING", YY
      }(LY || {});
    class mY {
      constructor(YY) {
        this.discordSdk = YY, this.guildNameCache = {}, this.startTime = Date.now(), this.cachedAccessToken = null, this.activityUpdateId = 0, this.authenticatedAccessToken = null, this.presence = null, this.participants = new eY((async () => {
          const {
            participants: YY
          } = await (0, DY.e)("getActivityInstanceConnectedParticipants", this.discordSdk.commands.getActivityInstanceConnectedParticipants());
          return YY.length
        }), (YY => (0, DY.e)("subscribe", this.discordSdk.subscribe("ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE", (QY => {
          let {
            participants: bY
          } = QY;
          YY(bY.length)
        })))), (() => {
          null !== this.presence && null !== this.presence.partyCap && this.sendPresence()
        })), this.store = void 0, this.store = new GY(YY)
      }
      static async setup() {
        console.log("Setting up Discord SDK with client id", yY.c.discordClientID);
        const YY = new lY.b(yY.c.discordClientID, {
          disableConsoleLogOverride: !0
        });
        let QY = !1;
        setTimeout((() => {
          QY || (console.warn("Discord SDK took too long to initialize"), (0, qY.reloadBloxd)())
        }), 15e3), await YY.ready(), QY = !0;
        const bY = new mY(YY);
        return bY.isMobilePlatform() ? (bY.applyDiscordSafeAreaNotch(), window.addEventListener("resize", (() => {
          bY.applyDiscordSafeAreaNotch()
        }))) : await bY.encourageHardwareAcceleration(), bY
      }
      async encourageHardwareAcceleration() {
        try {
          const {
            enabled: YY
          } = await (0, DY.e)("encourageHardwareAcceleration", this.discordSdk.commands.encourageHardwareAcceleration());
          YY || console.warn("Hardware acceleration not enabled in the Discord client")
        } catch (YY) {
          console.error("Failed to encourage hardware acceleration in the Discord client", YY)
        }
      }
      async updateActivityDescription(YY) {
        const QY = ++this.activityUpdateId,
          {
            primary: bY,
            secondary: lY
          } = "homePage" === YY ? {
            primary: "Chilling in the Main Menu",
            secondary: void 0
          } : await xY();
        var HY, vY;
        QY === this.activityUpdateId && (this.presence = {
          details: bY,
          state: lY,
          partyCap: (HY = "homePage" === YY, vY = (0, BY.i)((0, BY.e)()), HY || vY ? KY.b : null)
        }, await this.sendPresence())
      }
      async sendPresence() {
        if (null === this.authenticatedAccessToken || null === this.presence) return;
        const {
          details: YY,
          state: QY,
          partyCap: bY
        } = this.presence, lY = (HY = this.participants.getCount(), vY = bY, null === HY || null === vY ? null : [Math.min(HY, vY), vY]);
        var HY, vY;
        await (0, DY.e)("setActivity", this.discordSdk.commands.setActivity({
          activity: {
            type: LY.PLAYING,
            details: YY,
            state: QY,
            assets: {
              large_image: "icon",
              large_text: YY
            },
            timestamps: {
              start: this.startTime
            },
            party: null === lY ? void 0 : {
              size: lY
            }
          }
        })).catch((QY => {
          console.error(`Failed to update Discord activity rich presence with description="${YY}":`, QY)
        }))
      }
      async invite(YY, QY) {
        try {
          return await (0, DY.e)("openInviteDialog", this.discordSdk.commands.openInviteDialog()), "dialog"
        } catch (lY) {
          console.log("Discord's invite dialog didn't open, so sharing a link instead:", lY)
        }
        const {
          success: bY
        } = await (0, DY.e)("shareLink", this.discordSdk.commands.shareLink({
          message: QY,
          custom_id: null !== YY && void 0 !== YY ? YY : void 0
        }));
        return bY ? "share_link" : "share_link_closed"
      }
      getLaunchCustomId() {
        return this.discordSdk.customId
      }
      getCurrentChannelType() {
        const {
          channelId: YY,
          guildId: QY
        } = this.getCurrentChannelAndGuild();
        return null !== QY ? HY.d.GUILD : null !== YY ? HY.d.DM : null
      }
      getRequiredScopeForCurrentChannel() {
        const YY = this.getCurrentChannelType(),
          QY = [AY.APPLICATION_COMMANDS, AY.IDENTIFY, AY.GUILDS, AY.WRITE_ACTIVITIES];
        switch (YY) {
          case HY.d.DM:
          case HY.d.GUILD:
            return [...QY];
          default:
            throw new Error(`Unknown Discord channel type: ${YY}`)
        }
      }
      getCurrentChannelAndGuild() {
        const {
          channelId: YY,
          guildId: QY
        } = this.discordSdk;
        return {
          channelId: null !== YY && void 0 !== YY ? YY : null,
          guildId: null !== QY && void 0 !== QY ? QY : null
        }
      }
      async askDiscordUserForAuthorization() {
        const YY = this.getRequiredScopeForCurrentChannel(),
          {
            code: QY
          } = await (0, DY.e)("authorize", this.discordSdk.commands.authorize({
            client_id: yY.c.discordClientID,
            response_type: "code",
            state: "",
            prompt: "none",
            scope: YY
          }));
        return QY
      }
      getCachedAccessToken() {
        return this.cachedAccessToken
      }
      setCachedAccessToken(YY) {
        this.cachedAccessToken = YY
      }
      isAuthenticatedWith(YY) {
        return this.authenticatedAccessToken === YY
      }
      registerGuild(YY, QY) {
        this.guildNameCache[YY] = QY
      }
      async authenticate(YY) {
        await (0, DY.e)("authenticate", this.discordSdk.commands.authenticate({
          access_token: YY
        }));
        const QY = null === this.authenticatedAccessToken;
        this.authenticatedAccessToken = YY, QY && this.participants.start().then((() => this.sendPresence()))
      }
      async getUserLocale() {
        try {
          const {
            locale: YY
          } = await (0, DY.e)("userSettingsGetLocale", this.discordSdk.commands.userSettingsGetLocale());
          return YY
        } catch (YY) {
          return console.error("Failed to get user locale from Discord:", YY), null
        }
      }
      async getChannelName(YY) {
        return (0, DY.e)("getChannel", this.discordSdk.commands.getChannel({
          channel_id: YY
        })).then((YY => YY.name)).catch((() => "Your Current Discord Chat"))
      }
      async getDiscordContextFromChannelId(YY) {
        const QY = await this.getChannelName(YY);
        return HY.h.from({
          type: HY.d.DM,
          channelId: YY,
          channelName: QY
        })
      }
      getDiscordContextFromGuildId(YY) {
        const QY = this.guildNameCache[YY];
        return (0, vY.E)(QY) ? null : HY.e.from({
          type: HY.d.GUILD,
          guildId: YY,
          guildName: QY
        })
      }
      async getCurrentDiscordContext() {
        const {
          channelId: YY,
          guildId: QY
        } = this.getCurrentChannelAndGuild();
        return null !== QY ? this.getDiscordContextFromGuildId(QY) : null !== YY ? this.getDiscordContextFromChannelId(YY) : null
      }
      async openExternalLink(YY) {
        await (0, DY.e)("openExternalLink", this.discordSdk.commands.openExternalLink({
          url: YY
        }))
      }
      exit(YY) {
        console.log("Exiting Discord Activity:", YY), this.discordSdk.close(lY.k.CLOSE_NORMAL, YY)
      }
      isMobilePlatform() {
        return this.discordSdk.platform === lY.d.MOBILE
      }
      applyDiscordSafeAreaNotch() {
        const YY = getComputedStyle(document.documentElement),
          QY = (QY, bY) => {
            const lY = parseFloat(YY.getPropertyValue(`--discord-safe-area-inset-${QY}`));
            return isNaN(lY) || 0 === bY ? 0 : lY / bY * 100
          };
        VY.d.set({
          notchSize: {
            top: QY("top", window.innerHeight),
            right: Math.max(QY("right", window.innerWidth), 7),
            bottom: 0,
            left: QY("left", window.innerWidth)
          }
        })
      }
    }
  }
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);