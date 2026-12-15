export const id = 190;
export const ids = [190];
export const modules = {
  9305: (OO, yO, EO) => {
    EO.r(yO), EO.d(yO, {
      BloxdDiscordActivitySdk: () => fO
    });
    var kO = EO(9314),
      LO = EO(395),
      zO = EO(692),
      nO = EO(2158),
      dO = EO(1611),
      BO = EO(21),
      HO = EO(1365),
      QO = EO(111),
      hO = EO(1358),
      VO = EO(1400),
      tO = EO(2871);
    const gO = {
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
      wO = {
        goalRush: "Playing",
        heroesvbrainrots: "Battling",
        hideseek: "Playing",
        bingo: "Playing"
      };
    async function bO() {
      const OO = (0, dO.e)(),
        {
          verb: yO,
          title: EO
        } = await async function(OO) {
          var yO;
          const EO = "Playing";
          if ((0, zO.C)(OO)) return {
            verb: EO,
            title: "Bloxd"
          };
          const kO = (0, QO.p)(OO);
          var LO;
          if (null !== kO) return {
            verb: null !== (LO = wO[OO]) && void 0 !== LO ? LO : gO[kO.type],
            title: await (0, hO.A)(VO.c.ENGLISH, kO.title)
          };
          const nO = await (0, tO.c)(OO);
          return {
            verb: null !== (yO = nO && gO[nO.gameCategory]) && void 0 !== yO ? yO : EO,
            title: (null === nO || void 0 === nO ? void 0 : nO.name) || "a Custom World"
          }
        }(OO.requestedGameNameWithVariation);
      if ((0, dO.j)(OO)) return {
        primary: `${yO} in a Discord World`
      };
      const kO = `${yO} in ${EO}`;
      return (0, zO.C)(OO.lobbyName) ? {
        primary: kO
      } : {
        primary: kO,
        secondary: `Lobby ${OO.lobbyName}`
      }
    }
    var DO = EO(225);
    class UO {
      constructor(OO, yO, EO) {
        this.fetchCount = OO, this.subscribeToCount = yO, this.onChange = EO, this.count = null
      }
      async start() {
        this.subscribeToCount((OO => {
          this.set(OO)
        })).catch((OO => {
          console.error("Failed to follow the Discord Activity's participants:", OO)
        }));
        try {
          const OO = await this.fetchCount();
          null === this.count && (this.count = OO)
        } catch (OO) {
          console.error("Failed to get the Discord Activity's participants:", OO)
        }
      }
      getCount() {
        return this.count
      }
      set(OO) {
        OO !== this.count && (this.count = OO, this.onChange())
      }
    }
    var RO = EO(2323);
    class KO {
      constructor(OO) {
        this.discordSdk = OO
      }
      async getSkus() {
        const {
          skus: OO
        } = await (0, RO.e)("getSkus", this.discordSdk.commands.getSkus()), yO = VO.d.get().getCurrentLanguageCode();
        return OO.map((OO => {
          let {
            id: EO,
            price: LO
          } = OO;
          return {
            id: EO,
            displayPrice: kO.h.formatPrice(LO, yO)
          }
        }))
      }
      async getEntitlements() {
        return (await (0, RO.e)("getEntitlements", this.discordSdk.commands.getEntitlements())).entitlements
      }
      startPurchase(OO) {
        return (0, RO.e)("startPurchase", this.discordSdk.commands.startPurchase({
          sku_id: OO
        }))
      }
      async onEntitlementCreated(OO) {
        const yO = yO => {
          let {
            entitlement: EO
          } = yO;
          OO(EO)
        };
        return await (0, RO.e)("subscribe", this.discordSdk.subscribe("ENTITLEMENT_CREATE", yO)), () => {
          (0, RO.e)("unsubscribe", this.discordSdk.unsubscribe("ENTITLEMENT_CREATE", yO)).catch((OO => {
            console.error("Billing: unsubscribing from Discord's ENTITLEMENT_CREATE failed:", OO)
          }))
        }
      }
    }
    var cO = function(OO) {
        return OO.APPLICATION_COMMANDS = "applications.commands", OO.IDENTIFY = "identify", OO.GUILDS = "guilds", OO.READ_DM_CHANNELS = "dm_channels.read", OO.WRITE_ACTIVITIES = "rpc.activities.write", OO
      }(cO || {}),
      FO = function(OO) {
        return OO[OO.PLAYING = 0] = "PLAYING", OO
      }(FO || {});
    class fO {
      constructor(OO) {
        this.discordSdk = OO, this.guildNameCache = {}, this.startTime = Date.now(), this.cachedAccessToken = null, this.activityUpdateId = 0, this.authenticatedAccessToken = null, this.presence = null, this.participants = new UO((async () => {
          const {
            participants: OO
          } = await (0, RO.e)("getActivityInstanceConnectedParticipants", this.discordSdk.commands.getActivityInstanceConnectedParticipants());
          return OO.length
        }), (OO => (0, RO.e)("subscribe", this.discordSdk.subscribe("ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE", (yO => {
          let {
            participants: EO
          } = yO;
          OO(EO.length)
        })))), (() => {
          null !== this.presence && null !== this.presence.partyCap && this.sendPresence()
        })), this.store = void 0, this.store = new KO(OO)
      }
      static async setup() {
        console.log("Setting up Discord SDK with client id", HO.e.discordClientID);
        const OO = new kO.b(HO.e.discordClientID, {
          disableConsoleLogOverride: !0
        });
        let yO = !1;
        setTimeout((() => {
          yO || (console.warn("Discord SDK took too long to initialize"), (0, nO.reloadBloxd)())
        }), 15e3), await OO.ready(), yO = !0;
        const EO = new fO(OO);
        return EO.isMobilePlatform() ? (EO.applyDiscordSafeAreaNotch(), window.addEventListener("resize", (() => {
          EO.applyDiscordSafeAreaNotch()
        }))) : await EO.encourageHardwareAcceleration(), EO
      }
      async encourageHardwareAcceleration() {
        try {
          const {
            enabled: OO
          } = await (0, RO.e)("encourageHardwareAcceleration", this.discordSdk.commands.encourageHardwareAcceleration());
          OO || console.warn("Hardware acceleration not enabled in the Discord client")
        } catch (OO) {
          console.error("Failed to encourage hardware acceleration in the Discord client", OO)
        }
      }
      async updateActivityDescription(OO) {
        const yO = ++this.activityUpdateId,
          {
            primary: EO,
            secondary: kO
          } = "homePage" === OO ? {
            primary: "Chilling in the Main Menu",
            secondary: void 0
          } : await bO();
        var LO, zO;
        yO === this.activityUpdateId && (this.presence = {
          details: EO,
          state: kO,
          partyCap: (LO = "homePage" === OO, zO = (0, dO.j)((0, dO.e)()), LO || zO ? DO.b : null)
        }, await this.sendPresence())
      }
      async sendPresence() {
        if (null === this.authenticatedAccessToken || null === this.presence) return;
        const {
          details: OO,
          state: yO,
          partyCap: EO
        } = this.presence, kO = (LO = this.participants.getCount(), zO = EO, null === LO || null === zO ? null : [Math.min(LO, zO), zO]);
        var LO, zO;
        await (0, RO.e)("setActivity", this.discordSdk.commands.setActivity({
          activity: {
            type: FO.PLAYING,
            details: OO,
            state: yO,
            assets: {
              large_image: "icon",
              large_text: OO
            },
            timestamps: {
              start: this.startTime
            },
            party: null === kO ? void 0 : {
              size: kO
            }
          }
        })).catch((yO => {
          console.error(`Failed to update Discord activity rich presence with description="${OO}":`, yO)
        }))
      }
      async invite(OO, yO) {
        try {
          return await (0, RO.e)("openInviteDialog", this.discordSdk.commands.openInviteDialog()), "dialog"
        } catch (kO) {
          console.log("Discord's invite dialog didn't open, so sharing a link instead:", kO)
        }
        const {
          success: EO
        } = await (0, RO.e)("shareLink", this.discordSdk.commands.shareLink({
          message: yO,
          custom_id: null !== OO && void 0 !== OO ? OO : void 0
        }));
        return EO ? "share_link" : "share_link_closed"
      }
      getLaunchCustomId() {
        return this.discordSdk.customId
      }
      getCurrentChannelType() {
        const {
          channelId: OO,
          guildId: yO
        } = this.getCurrentChannelAndGuild();
        return null !== yO ? LO.e.GUILD : null !== OO ? LO.e.DM : null
      }
      getRequiredScopeForCurrentChannel() {
        const OO = this.getCurrentChannelType(),
          yO = [cO.APPLICATION_COMMANDS, cO.IDENTIFY, cO.GUILDS, cO.WRITE_ACTIVITIES];
        switch (OO) {
          case LO.e.DM:
          case LO.e.GUILD:
            return [...yO];
          default:
            throw new Error(`Unknown Discord channel type: ${OO}`)
        }
      }
      getCurrentChannelAndGuild() {
        const {
          channelId: OO,
          guildId: yO
        } = this.discordSdk;
        return {
          channelId: null !== OO && void 0 !== OO ? OO : null,
          guildId: null !== yO && void 0 !== yO ? yO : null
        }
      }
      async askDiscordUserForAuthorization() {
        const OO = this.getRequiredScopeForCurrentChannel(),
          {
            code: yO
          } = await (0, RO.e)("authorize", this.discordSdk.commands.authorize({
            client_id: HO.e.discordClientID,
            response_type: "code",
            state: "",
            prompt: "none",
            scope: OO
          }));
        return yO
      }
      getCachedAccessToken() {
        return this.cachedAccessToken
      }
      setCachedAccessToken(OO) {
        this.cachedAccessToken = OO
      }
      isAuthenticatedWith(OO) {
        return this.authenticatedAccessToken === OO
      }
      registerGuild(OO, yO) {
        this.guildNameCache[OO] = yO
      }
      async authenticate(OO) {
        await (0, RO.e)("authenticate", this.discordSdk.commands.authenticate({
          access_token: OO
        }));
        const yO = null === this.authenticatedAccessToken;
        this.authenticatedAccessToken = OO, yO && this.participants.start().then((() => this.sendPresence()))
      }
      async getUserLocale() {
        try {
          const {
            locale: OO
          } = await (0, RO.e)("userSettingsGetLocale", this.discordSdk.commands.userSettingsGetLocale());
          return OO
        } catch (OO) {
          return console.error("Failed to get user locale from Discord:", OO), null
        }
      }
      async getChannelName(OO) {
        return (0, RO.e)("getChannel", this.discordSdk.commands.getChannel({
          channel_id: OO
        })).then((OO => OO.name)).catch((() => "Your Current Discord Chat"))
      }
      async getDiscordContextFromChannelId(OO) {
        const yO = await this.getChannelName(OO);
        return LO.l.from({
          type: LO.e.DM,
          channelId: OO,
          channelName: yO
        })
      }
      getDiscordContextFromGuildId(OO) {
        const yO = this.guildNameCache[OO];
        return (0, zO.C)(yO) ? null : LO.h.from({
          type: LO.e.GUILD,
          guildId: OO,
          guildName: yO
        })
      }
      async getCurrentDiscordContext() {
        const {
          channelId: OO,
          guildId: yO
        } = this.getCurrentChannelAndGuild();
        return null !== yO ? this.getDiscordContextFromGuildId(yO) : null !== OO ? this.getDiscordContextFromChannelId(OO) : null
      }
      async openExternalLink(OO) {
        await (0, RO.e)("openExternalLink", this.discordSdk.commands.openExternalLink({
          url: OO
        }))
      }
      exit(OO) {
        console.log("Exiting Discord Activity:", OO), this.discordSdk.close(kO.l.CLOSE_NORMAL, OO)
      }
      isMobilePlatform() {
        return this.discordSdk.platform === kO.e.MOBILE
      }
      applyDiscordSafeAreaNotch() {
        const OO = getComputedStyle(document.documentElement),
          yO = (yO, EO) => {
            const kO = parseFloat(OO.getPropertyValue(`--discord-safe-area-inset-${yO}`));
            return isNaN(kO) || 0 === EO ? 0 : kO / EO * 100
          };
        BO.e.set({
          notchSize: {
            top: yO("top", window.innerHeight),
            right: Math.max(yO("right", window.innerWidth), 7),
            bottom: 0,
            left: yO("left", window.innerWidth)
          }
        })
      }
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);