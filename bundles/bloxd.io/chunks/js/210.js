export const id = 210;
export const ids = [210];
export const modules = {
  10194: (OO, DO, MO) => {
    MO.r(DO), MO.d(DO, {
      BloxdDiscordActivitySdk: () => UO
    });
    var TO = MO(10200),
      SO = MO(374),
      HO = MO(675),
      IO = MO(2341),
      uO = MO(1779),
      kO = MO(13),
      aO = MO(1510),
      QO = MO(111),
      LO = MO(1489),
      gO = MO(1540),
      zO = MO(3073);
    const EO = {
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
      PO = {
        goalRush: "Playing",
        heroesvbrainrots: "Battling",
        hideseek: "Playing",
        bingo: "Playing"
      };
    async function xO() {
      const OO = (0, uO.b)(),
        {
          verb: DO,
          title: MO
        } = await async function(OO) {
          var DO;
          const MO = "Playing";
          if ((0, HO.B)(OO)) return {
            verb: MO,
            title: "Bloxd"
          };
          const TO = (0, QO.k)(OO);
          var SO;
          if (null !== TO) return {
            verb: null !== (SO = PO[OO]) && void 0 !== SO ? SO : EO[TO.type],
            title: await (0, LO.D)(gO.b.ENGLISH, TO.title)
          };
          const IO = await (0, zO.f)(OO);
          return {
            verb: null !== (DO = IO && EO[IO.gameCategory]) && void 0 !== DO ? DO : MO,
            title: (null === IO || void 0 === IO ? void 0 : IO.name) || "a Custom World"
          }
        }(OO.requestedGameNameWithVariation);
      if ((0, uO.g)(OO)) return {
        primary: `${DO} in a Discord World`
      };
      const TO = `${DO} in ${MO}`;
      return (0, HO.B)(OO.lobbyName) ? {
        primary: TO
      } : {
        primary: TO,
        secondary: `Lobby ${OO.lobbyName}`
      }
    }
    var XO = MO(238);
    class pO {
      constructor(OO, DO, MO) {
        this.fetchCount = OO, this.subscribeToCount = DO, this.onChange = MO, this.count = null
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
    var wO = MO(2498);
    class CO {
      constructor(OO) {
        this.discordSdk = OO
      }
      async getSkus() {
        const {
          skus: OO
        } = await (0, wO.d)("getSkus", this.discordSdk.commands.getSkus()), DO = gO.d.get().getCurrentLanguageCode();
        return OO.map((OO => {
          let {
            id: MO,
            price: SO
          } = OO;
          return {
            id: MO,
            displayPrice: TO.i.formatPrice(SO, DO)
          }
        }))
      }
      async getEntitlements() {
        return (await (0, wO.d)("getEntitlements", this.discordSdk.commands.getEntitlements())).entitlements
      }
      startPurchase(OO) {
        return (0, wO.d)("startPurchase", this.discordSdk.commands.startPurchase({
          sku_id: OO
        }))
      }
      async onEntitlementCreated(OO) {
        const DO = DO => {
          let {
            entitlement: MO
          } = DO;
          OO(MO)
        };
        return await (0, wO.d)("subscribe", this.discordSdk.subscribe("ENTITLEMENT_CREATE", DO)), () => {
          (0, wO.d)("unsubscribe", this.discordSdk.unsubscribe("ENTITLEMENT_CREATE", DO)).catch((OO => {
            console.error("Billing: unsubscribing from Discord's ENTITLEMENT_CREATE failed:", OO)
          }))
        }
      }
    }
    var ZO = function(OO) {
        return OO.APPLICATION_COMMANDS = "applications.commands", OO.IDENTIFY = "identify", OO.GUILDS = "guilds", OO.READ_DM_CHANNELS = "dm_channels.read", OO.WRITE_ACTIVITIES = "rpc.activities.write", OO
      }(ZO || {}),
      KO = function(OO) {
        return OO[OO.PLAYING = 0] = "PLAYING", OO
      }(KO || {});
    class UO {
      constructor(OO) {
        this.discordSdk = OO, this.guildNameCache = {}, this.startTime = Date.now(), this.cachedAccessToken = null, this.activityUpdateId = 0, this.authenticatedAccessToken = null, this.presence = null, this.participants = new pO((async () => {
          const {
            participants: OO
          } = await (0, wO.d)("getActivityInstanceConnectedParticipants", this.discordSdk.commands.getActivityInstanceConnectedParticipants());
          return OO.length
        }), (OO => (0, wO.d)("subscribe", this.discordSdk.subscribe("ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE", (DO => {
          let {
            participants: MO
          } = DO;
          OO(MO.length)
        })))), (() => {
          null !== this.presence && null !== this.presence.partyCap && this.sendPresence()
        })), this.store = void 0, this.store = new CO(OO)
      }
      static async setup() {
        console.log("Setting up Discord SDK with client id", aO.e.discordClientID);
        const OO = new TO.c(aO.e.discordClientID, {
          disableConsoleLogOverride: !0
        });
        let DO = !1;
        setTimeout((() => {
          DO || (console.warn("Discord SDK took too long to initialize"), (0, IO.reloadBloxd)())
        }), 15e3), await OO.ready(), DO = !0;
        const MO = new UO(OO);
        return MO.isMobilePlatform() ? (MO.applyDiscordSafeAreaNotch(), window.addEventListener("resize", (() => {
          MO.applyDiscordSafeAreaNotch()
        }))) : await MO.encourageHardwareAcceleration(), MO
      }
      async encourageHardwareAcceleration() {
        try {
          const {
            enabled: OO
          } = await (0, wO.d)("encourageHardwareAcceleration", this.discordSdk.commands.encourageHardwareAcceleration());
          OO || console.warn("Hardware acceleration not enabled in the Discord client")
        } catch (OO) {
          console.error("Failed to encourage hardware acceleration in the Discord client", OO)
        }
      }
      async updateActivityDescription(OO) {
        const DO = ++this.activityUpdateId,
          {
            primary: MO,
            secondary: TO
          } = "homePage" === OO ? {
            primary: "Chilling in the Main Menu",
            secondary: void 0
          } : await xO();
        var SO, HO;
        DO === this.activityUpdateId && (this.presence = {
          details: MO,
          state: TO,
          partyCap: (SO = "homePage" === OO, HO = (0, uO.g)((0, uO.b)()), SO || HO ? XO.e : null)
        }, await this.sendPresence())
      }
      async sendPresence() {
        if (null === this.authenticatedAccessToken || null === this.presence) return;
        const {
          details: OO,
          state: DO,
          partyCap: MO
        } = this.presence, TO = (SO = this.participants.getCount(), HO = MO, null === SO || null === HO ? null : [Math.min(SO, HO), HO]);
        var SO, HO;
        await (0, wO.d)("setActivity", this.discordSdk.commands.setActivity({
          activity: {
            type: KO.PLAYING,
            details: OO,
            state: DO,
            assets: {
              large_image: "icon",
              large_text: OO
            },
            timestamps: {
              start: this.startTime
            },
            party: null === TO ? void 0 : {
              size: TO
            }
          }
        })).catch((DO => {
          console.error(`Failed to update Discord activity rich presence with description="${OO}":`, DO)
        }))
      }
      async invite(OO, DO) {
        try {
          return await (0, wO.d)("openInviteDialog", this.discordSdk.commands.openInviteDialog()), "dialog"
        } catch (TO) {
          console.log("Discord's invite dialog didn't open, so sharing a link instead:", TO)
        }
        const {
          success: MO
        } = await (0, wO.d)("shareLink", this.discordSdk.commands.shareLink({
          message: DO,
          custom_id: null !== OO && void 0 !== OO ? OO : void 0
        }));
        return MO ? "share_link" : "share_link_closed"
      }
      getLaunchCustomId() {
        return this.discordSdk.customId
      }
      getCurrentChannelType() {
        const {
          channelId: OO,
          guildId: DO
        } = this.getCurrentChannelAndGuild();
        return null !== DO ? SO.d.GUILD : null !== OO ? SO.d.DM : null
      }
      getRequiredScopeForCurrentChannel() {
        const OO = this.getCurrentChannelType(),
          DO = [ZO.APPLICATION_COMMANDS, ZO.IDENTIFY, ZO.GUILDS, ZO.WRITE_ACTIVITIES];
        switch (OO) {
          case SO.d.DM:
          case SO.d.GUILD:
            return [...DO];
          default:
            throw new Error(`Unknown Discord channel type: ${OO}`)
        }
      }
      getCurrentChannelAndGuild() {
        const {
          channelId: OO,
          guildId: DO
        } = this.discordSdk;
        return {
          channelId: null !== OO && void 0 !== OO ? OO : null,
          guildId: null !== DO && void 0 !== DO ? DO : null
        }
      }
      async askDiscordUserForAuthorization() {
        const OO = this.getRequiredScopeForCurrentChannel(),
          {
            code: DO
          } = await (0, wO.d)("authorize", this.discordSdk.commands.authorize({
            client_id: aO.e.discordClientID,
            response_type: "code",
            state: "",
            prompt: "none",
            scope: OO
          }));
        return DO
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
      registerGuild(OO, DO) {
        this.guildNameCache[OO] = DO
      }
      async authenticate(OO) {
        await (0, wO.d)("authenticate", this.discordSdk.commands.authenticate({
          access_token: OO
        }));
        const DO = null === this.authenticatedAccessToken;
        this.authenticatedAccessToken = OO, DO && this.participants.start().then((() => this.sendPresence()))
      }
      async getUserLocale() {
        try {
          const {
            locale: OO
          } = await (0, wO.d)("userSettingsGetLocale", this.discordSdk.commands.userSettingsGetLocale());
          return OO
        } catch (OO) {
          return console.error("Failed to get user locale from Discord:", OO), null
        }
      }
      async getChannelName(OO) {
        return (0, wO.d)("getChannel", this.discordSdk.commands.getChannel({
          channel_id: OO
        })).then((OO => OO.name)).catch((() => "Your Current Discord Chat"))
      }
      async getDiscordContextFromChannelId(OO) {
        const DO = await this.getChannelName(OO);
        return SO.g.from({
          type: SO.d.DM,
          channelId: OO,
          channelName: DO
        })
      }
      getDiscordContextFromGuildId(OO) {
        const DO = this.guildNameCache[OO];
        return (0, HO.B)(DO) ? null : SO.e.from({
          type: SO.d.GUILD,
          guildId: OO,
          guildName: DO
        })
      }
      async getCurrentDiscordContext() {
        const {
          channelId: OO,
          guildId: DO
        } = this.getCurrentChannelAndGuild();
        return null !== DO ? this.getDiscordContextFromGuildId(DO) : null !== OO ? this.getDiscordContextFromChannelId(OO) : null
      }
      async openExternalLink(OO) {
        await (0, wO.d)("openExternalLink", this.discordSdk.commands.openExternalLink({
          url: OO
        }))
      }
      exit(OO) {
        console.log("Exiting Discord Activity:", OO), this.discordSdk.close(TO.l.CLOSE_NORMAL, OO)
      }
      isMobilePlatform() {
        return this.discordSdk.platform === TO.e.MOBILE
      }
      applyDiscordSafeAreaNotch() {
        const OO = getComputedStyle(document.documentElement),
          DO = (DO, MO) => {
            const TO = parseFloat(OO.getPropertyValue(`--discord-safe-area-inset-${DO}`));
            return isNaN(TO) || 0 === MO ? 0 : TO / MO * 100
          };
        kO.e.set({
          notchSize: {
            top: DO("top", window.innerHeight),
            right: Math.max(DO("right", window.innerWidth), 7),
            bottom: 0,
            left: DO("left", window.innerWidth)
          }
        })
      }
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);