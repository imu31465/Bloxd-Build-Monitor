export const id = 171;
export const ids = [171];
export const modules = {
  9188: (NN, nN, eN) => {
    eN.r(nN), eN.d(nN, {
      BloxdDiscordActivitySdk: () => iN
    });
    var tN = eN(9191),
      ON = eN(429),
      VN = eN(742),
      uN = eN(2152),
      KN = eN(1650),
      HN = eN(21),
      FN = eN(1456),
      fN = eN(143),
      rN = eN(1441),
      dN = eN(1485),
      LN = eN(2859);
    const BN = {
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
      jN = {
        goalRush: "Playing",
        heroesvbrainrots: "Battling",
        hideseek: "Playing",
        bingo: "Playing"
      };
    async function TN() {
      const NN = (0, KN.b)(),
        {
          verb: nN,
          title: eN
        } = await async function(NN) {
          var nN;
          const eN = "Playing";
          if ((0, VN.G)(NN)) return {
            verb: eN,
            title: "Bloxd"
          };
          const tN = (0, fN.j)(NN);
          var ON;
          if (null !== tN) return {
            verb: null !== (ON = jN[NN]) && void 0 !== ON ? ON : BN[tN.type],
            title: await (0, rN.A)(dN.b.ENGLISH, tN.title)
          };
          const uN = await (0, LN.b)(NN);
          return {
            verb: null !== (nN = uN && BN[uN.gameCategory]) && void 0 !== nN ? nN : eN,
            title: (null === uN || void 0 === uN ? void 0 : uN.name) || "a Custom World"
          }
        }(NN.requestedGameNameWithVariation);
      if ((0, KN.e)(NN)) return {
        primary: `${nN} in a Discord World`
      };
      const tN = `${nN} in ${eN}`;
      return (0, VN.G)(NN.lobbyName) ? {
        primary: tN
      } : {
        primary: tN,
        secondary: `Lobby ${NN.lobbyName}`
      }
    }
    var hN = eN(260);
    class RN {
      constructor(NN, nN, eN) {
        this.fetchCount = NN, this.subscribeToCount = nN, this.onChange = eN, this.count = null
      }
      async start() {
        this.subscribeToCount((NN => {
          this.set(NN)
        })).catch((NN => {
          console.error("Failed to follow the Discord Activity's participants:", NN)
        }));
        try {
          const NN = await this.fetchCount();
          null === this.count && (this.count = NN)
        } catch (NN) {
          console.error("Failed to get the Discord Activity's participants:", NN)
        }
      }
      getCount() {
        return this.count
      }
      set(NN) {
        NN !== this.count && (this.count = NN, this.onChange())
      }
    }
    var XN = eN(2311);
    class YN {
      constructor(NN) {
        this.discordSdk = NN
      }
      async getSkus() {
        const {
          skus: NN
        } = await (0, XN.d)("getSkus", this.discordSdk.commands.getSkus()), nN = dN.f.get().getCurrentLanguageCode();
        return NN.map((NN => {
          let {
            id: eN,
            price: ON
          } = NN;
          return {
            id: eN,
            displayPrice: tN.g.formatPrice(ON, nN)
          }
        }))
      }
      async getEntitlements() {
        return (await (0, XN.d)("getEntitlements", this.discordSdk.commands.getEntitlements())).entitlements
      }
      startPurchase(NN) {
        return (0, XN.d)("startPurchase", this.discordSdk.commands.startPurchase({
          sku_id: NN
        }))
      }
      async onEntitlementCreated(NN) {
        const nN = nN => {
          let {
            entitlement: eN
          } = nN;
          NN(eN)
        };
        return await (0, XN.d)("subscribe", this.discordSdk.subscribe("ENTITLEMENT_CREATE", nN)), () => {
          (0, XN.d)("unsubscribe", this.discordSdk.unsubscribe("ENTITLEMENT_CREATE", nN)).catch((NN => {
            console.error("Billing: unsubscribing from Discord's ENTITLEMENT_CREATE failed:", NN)
          }))
        }
      }
    }
    var gN = function(NN) {
        return NN.APPLICATION_COMMANDS = "applications.commands", NN.IDENTIFY = "identify", NN.GUILDS = "guilds", NN.READ_DM_CHANNELS = "dm_channels.read", NN.WRITE_ACTIVITIES = "rpc.activities.write", NN
      }(gN || {}),
      JN = function(NN) {
        return NN[NN.PLAYING = 0] = "PLAYING", NN
      }(JN || {});
    class iN {
      constructor(NN) {
        this.discordSdk = NN, this.guildNameCache = {}, this.startTime = Date.now(), this.cachedAccessToken = null, this.activityUpdateId = 0, this.authenticatedAccessToken = null, this.presence = null, this.participants = new RN((async () => {
          const {
            participants: NN
          } = await (0, XN.d)("getActivityInstanceConnectedParticipants", this.discordSdk.commands.getActivityInstanceConnectedParticipants());
          return NN.length
        }), (NN => (0, XN.d)("subscribe", this.discordSdk.subscribe("ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE", (nN => {
          let {
            participants: eN
          } = nN;
          NN(eN.length)
        })))), (() => {
          null !== this.presence && null !== this.presence.partyCap && this.sendPresence()
        })), this.store = void 0, this.store = new YN(NN)
      }
      static async setup() {
        console.log("Setting up Discord SDK with client id", FN.d.discordClientID);
        const NN = new tN.d(FN.d.discordClientID, {
          disableConsoleLogOverride: !0
        });
        let nN = !1;
        setTimeout((() => {
          nN || (console.warn("Discord SDK took too long to initialize"), (0, uN.reloadBloxd)())
        }), 15e3), await NN.ready(), nN = !0;
        const eN = new iN(NN);
        return eN.isMobilePlatform() ? (eN.applyDiscordSafeAreaNotch(), window.addEventListener("resize", (() => {
          eN.applyDiscordSafeAreaNotch()
        }))) : await eN.encourageHardwareAcceleration(), eN
      }
      async encourageHardwareAcceleration() {
        try {
          const {
            enabled: NN
          } = await (0, XN.d)("encourageHardwareAcceleration", this.discordSdk.commands.encourageHardwareAcceleration());
          NN || console.warn("Hardware acceleration not enabled in the Discord client")
        } catch (NN) {
          console.error("Failed to encourage hardware acceleration in the Discord client", NN)
        }
      }
      async updateActivityDescription(NN) {
        const nN = ++this.activityUpdateId,
          {
            primary: eN,
            secondary: tN
          } = "homePage" === NN ? {
            primary: "Chilling in the Main Menu",
            secondary: void 0
          } : await TN();
        var ON, VN;
        nN === this.activityUpdateId && (this.presence = {
          details: eN,
          state: tN,
          partyCap: (ON = "homePage" === NN, VN = (0, KN.e)((0, KN.b)()), ON || VN ? hN.d : null)
        }, await this.sendPresence())
      }
      async sendPresence() {
        if (null === this.authenticatedAccessToken || null === this.presence) return;
        const {
          details: NN,
          state: nN,
          partyCap: eN
        } = this.presence, tN = (ON = this.participants.getCount(), VN = eN, null === ON || null === VN ? null : [Math.min(ON, VN), VN]);
        var ON, VN;
        await (0, XN.d)("setActivity", this.discordSdk.commands.setActivity({
          activity: {
            type: JN.PLAYING,
            details: NN,
            state: nN,
            assets: {
              large_image: "icon",
              large_text: NN
            },
            timestamps: {
              start: this.startTime
            },
            party: null === tN ? void 0 : {
              size: tN
            }
          }
        })).catch((nN => {
          console.error(`Failed to update Discord activity rich presence with description="${NN}":`, nN)
        }))
      }
      async invite(NN, nN) {
        try {
          return await (0, XN.d)("openInviteDialog", this.discordSdk.commands.openInviteDialog()), "dialog"
        } catch (tN) {
          console.log("Discord's invite dialog didn't open, so sharing a link instead:", tN)
        }
        const {
          success: eN
        } = await (0, XN.d)("shareLink", this.discordSdk.commands.shareLink({
          message: nN,
          custom_id: null !== NN && void 0 !== NN ? NN : void 0
        }));
        return eN ? "share_link" : "share_link_closed"
      }
      getLaunchCustomId() {
        return this.discordSdk.customId
      }
      getCurrentChannelType() {
        const {
          channelId: NN,
          guildId: nN
        } = this.getCurrentChannelAndGuild();
        return null !== nN ? ON.e.GUILD : null !== NN ? ON.e.DM : null
      }
      getRequiredScopeForCurrentChannel() {
        const NN = this.getCurrentChannelType(),
          nN = [gN.APPLICATION_COMMANDS, gN.IDENTIFY, gN.GUILDS, gN.WRITE_ACTIVITIES];
        switch (NN) {
          case ON.e.DM:
          case ON.e.GUILD:
            return [...nN];
          default:
            throw new Error(`Unknown Discord channel type: ${NN}`)
        }
      }
      getCurrentChannelAndGuild() {
        const {
          channelId: NN,
          guildId: nN
        } = this.discordSdk;
        return {
          channelId: null !== NN && void 0 !== NN ? NN : null,
          guildId: null !== nN && void 0 !== nN ? nN : null
        }
      }
      async askDiscordUserForAuthorization() {
        const NN = this.getRequiredScopeForCurrentChannel(),
          {
            code: nN
          } = await (0, XN.d)("authorize", this.discordSdk.commands.authorize({
            client_id: FN.d.discordClientID,
            response_type: "code",
            state: "",
            prompt: "none",
            scope: NN
          }));
        return nN
      }
      getCachedAccessToken() {
        return this.cachedAccessToken
      }
      setCachedAccessToken(NN) {
        this.cachedAccessToken = NN
      }
      isAuthenticatedWith(NN) {
        return this.authenticatedAccessToken === NN
      }
      registerGuild(NN, nN) {
        this.guildNameCache[NN] = nN
      }
      async authenticate(NN) {
        await (0, XN.d)("authenticate", this.discordSdk.commands.authenticate({
          access_token: NN
        }));
        const nN = null === this.authenticatedAccessToken;
        this.authenticatedAccessToken = NN, nN && this.participants.start().then((() => this.sendPresence()))
      }
      async getUserLocale() {
        try {
          const {
            locale: NN
          } = await (0, XN.d)("userSettingsGetLocale", this.discordSdk.commands.userSettingsGetLocale());
          return NN
        } catch (NN) {
          return console.error("Failed to get user locale from Discord:", NN), null
        }
      }
      async getChannelName(NN) {
        return (0, XN.d)("getChannel", this.discordSdk.commands.getChannel({
          channel_id: NN
        })).then((NN => NN.name)).catch((() => "Your Current Discord Chat"))
      }
      async getDiscordContextFromChannelId(NN) {
        const nN = await this.getChannelName(NN);
        return ON.m.from({
          type: ON.e.DM,
          channelId: NN,
          channelName: nN
        })
      }
      getDiscordContextFromGuildId(NN) {
        const nN = this.guildNameCache[NN];
        return (0, VN.G)(nN) ? null : ON.i.from({
          type: ON.e.GUILD,
          guildId: NN,
          guildName: nN
        })
      }
      async getCurrentDiscordContext() {
        const {
          channelId: NN,
          guildId: nN
        } = this.getCurrentChannelAndGuild();
        return null !== nN ? this.getDiscordContextFromGuildId(nN) : null !== NN ? this.getDiscordContextFromChannelId(NN) : null
      }
      async openExternalLink(NN) {
        await (0, XN.d)("openExternalLink", this.discordSdk.commands.openExternalLink({
          url: NN
        }))
      }
      exit(NN) {
        console.log("Exiting Discord Activity:", NN), this.discordSdk.close(tN.h.CLOSE_NORMAL, NN)
      }
      isMobilePlatform() {
        return this.discordSdk.platform === tN.f.MOBILE
      }
      applyDiscordSafeAreaNotch() {
        const NN = getComputedStyle(document.documentElement),
          nN = (nN, eN) => {
            const tN = parseFloat(NN.getPropertyValue(`--discord-safe-area-inset-${nN}`));
            return isNaN(tN) || 0 === eN ? 0 : tN / eN * 100
          };
        HN.d.set({
          notchSize: {
            top: nN("top", window.innerHeight),
            right: Math.max(nN("right", window.innerWidth), 7),
            bottom: 0,
            left: nN("left", window.innerWidth)
          }
        })
      }
    }
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);