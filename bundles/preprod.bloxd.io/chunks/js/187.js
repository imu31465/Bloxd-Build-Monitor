export const id = 187;
export const ids = [187];
export const modules = {
  9163: (TT, wT, NT) => {
    NT.r(wT), NT.d(wT, {
      BloxdDiscordActivitySdk: () => kT
    });
    var dT = NT(9171),
      yT = NT(421),
      rT = NT(727),
      xT = NT(2230),
      YT = NT(1706),
      GT = NT(26),
      oT = NT(1432),
      VT = NT(143),
      hT = NT(1414),
      mT = NT(1475),
      WT = NT(2938);
    const BT = {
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
      FT = {
        goalRush: "Playing",
        heroesvbrainrots: "Battling",
        hideseek: "Playing",
        bingo: "Playing"
      };
    async function RT() {
      const TT = (0, YT.e)(),
        {
          verb: wT,
          title: NT
        } = await async function(TT) {
          var wT;
          const NT = "Playing";
          if ((0, rT.s)(TT)) return {
            verb: NT,
            title: "Bloxd"
          };
          const dT = (0, VT.k)(TT);
          var yT;
          if (null !== dT) return {
            verb: null !== (yT = FT[TT]) && void 0 !== yT ? yT : BT[dT.type],
            title: await (0, hT.D)(mT.d.ENGLISH, dT.title)
          };
          const xT = await (0, WT.c)(TT);
          return {
            verb: null !== (wT = xT && BT[xT.gameCategory]) && void 0 !== wT ? wT : NT,
            title: (null === xT || void 0 === xT ? void 0 : xT.name) || "a Custom World"
          }
        }(TT.requestedGameNameWithVariation);
      if ((0, YT.l)(TT)) return {
        primary: `${wT} in a Discord World`
      };
      const dT = `${wT} in ${NT}`;
      return (0, rT.s)(TT.lobbyName) ? {
        primary: dT
      } : {
        primary: dT,
        secondary: `Lobby ${TT.lobbyName}`
      }
    }
    var ST = NT(265);
    class AT {
      constructor(TT, wT, NT) {
        this.fetchCount = TT, this.subscribeToCount = wT, this.onChange = NT, this.count = null
      }
      async start() {
        this.subscribeToCount((TT => {
          this.set(TT)
        })).catch((TT => {
          console.error("Failed to follow the Discord Activity's participants:", TT)
        }));
        try {
          const TT = await this.fetchCount();
          null === this.count && (this.count = TT)
        } catch (TT) {
          console.error("Failed to get the Discord Activity's participants:", TT)
        }
      }
      getCount() {
        return this.count
      }
      set(TT) {
        TT !== this.count && (this.count = TT, this.onChange())
      }
    }
    var DT = NT(2392);
    class MT {
      constructor(TT) {
        this.discordSdk = TT
      }
      async getSkus() {
        const {
          skus: TT
        } = await (0, DT.f)("getSkus", this.discordSdk.commands.getSkus()), wT = mT.f.get().getCurrentLanguageCode();
        return TT.map((TT => {
          let {
            id: NT,
            price: yT
          } = TT;
          return {
            id: NT,
            displayPrice: dT.j.formatPrice(yT, wT)
          }
        }))
      }
      async getEntitlements() {
        return (await (0, DT.f)("getEntitlements", this.discordSdk.commands.getEntitlements())).entitlements
      }
      startPurchase(TT) {
        return (0, DT.f)("startPurchase", this.discordSdk.commands.startPurchase({
          sku_id: TT
        }))
      }
      async onEntitlementCreated(TT) {
        const wT = wT => {
          let {
            entitlement: NT
          } = wT;
          TT(NT)
        };
        return await (0, DT.f)("subscribe", this.discordSdk.subscribe("ENTITLEMENT_CREATE", wT)), () => {
          (0, DT.f)("unsubscribe", this.discordSdk.unsubscribe("ENTITLEMENT_CREATE", wT)).catch((TT => {
            console.error("Billing: unsubscribing from Discord's ENTITLEMENT_CREATE failed:", TT)
          }))
        }
      }
    }
    var uT = function(TT) {
        return TT.APPLICATION_COMMANDS = "applications.commands", TT.IDENTIFY = "identify", TT.GUILDS = "guilds", TT.READ_DM_CHANNELS = "dm_channels.read", TT.WRITE_ACTIVITIES = "rpc.activities.write", TT
      }(uT || {}),
      fT = function(TT) {
        return TT[TT.PLAYING = 0] = "PLAYING", TT
      }(fT || {});
    class kT {
      constructor(TT) {
        this.discordSdk = TT, this.guildNameCache = {}, this.startTime = Date.now(), this.cachedAccessToken = null, this.activityUpdateId = 0, this.authenticatedAccessToken = null, this.presence = null, this.participants = new AT((async () => {
          const {
            participants: TT
          } = await (0, DT.f)("getActivityInstanceConnectedParticipants", this.discordSdk.commands.getActivityInstanceConnectedParticipants());
          return TT.length
        }), (TT => (0, DT.f)("subscribe", this.discordSdk.subscribe("ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE", (wT => {
          let {
            participants: NT
          } = wT;
          TT(NT.length)
        })))), (() => {
          null !== this.presence && null !== this.presence.partyCap && this.sendPresence()
        })), this.store = void 0, this.store = new MT(TT)
      }
      static async setup() {
        console.log("Setting up Discord SDK with client id", oT.e.discordClientID);
        const TT = new dT.c(oT.e.discordClientID, {
          disableConsoleLogOverride: !0
        });
        let wT = !1;
        setTimeout((() => {
          wT || (console.warn("Discord SDK took too long to initialize"), (0, xT.reloadBloxd)())
        }), 15e3), await TT.ready(), wT = !0;
        const NT = new kT(TT);
        return NT.isMobilePlatform() ? (NT.applyDiscordSafeAreaNotch(), window.addEventListener("resize", (() => {
          NT.applyDiscordSafeAreaNotch()
        }))) : await NT.encourageHardwareAcceleration(), NT
      }
      async encourageHardwareAcceleration() {
        try {
          const {
            enabled: TT
          } = await (0, DT.f)("encourageHardwareAcceleration", this.discordSdk.commands.encourageHardwareAcceleration());
          TT || console.warn("Hardware acceleration not enabled in the Discord client")
        } catch (TT) {
          console.error("Failed to encourage hardware acceleration in the Discord client", TT)
        }
      }
      async updateActivityDescription(TT) {
        const wT = ++this.activityUpdateId,
          {
            primary: NT,
            secondary: dT
          } = "homePage" === TT ? {
            primary: "Chilling in the Main Menu",
            secondary: void 0
          } : await RT();
        var yT, rT;
        wT === this.activityUpdateId && (this.presence = {
          details: NT,
          state: dT,
          partyCap: (yT = "homePage" === TT, rT = (0, YT.l)((0, YT.e)()), yT || rT ? ST.c : null)
        }, await this.sendPresence())
      }
      async sendPresence() {
        if (null === this.authenticatedAccessToken || null === this.presence) return;
        const {
          details: TT,
          state: wT,
          partyCap: NT
        } = this.presence, dT = (yT = this.participants.getCount(), rT = NT, null === yT || null === rT ? null : [Math.min(yT, rT), rT]);
        var yT, rT;
        await (0, DT.f)("setActivity", this.discordSdk.commands.setActivity({
          activity: {
            type: fT.PLAYING,
            details: TT,
            state: wT,
            assets: {
              large_image: "icon",
              large_text: TT
            },
            timestamps: {
              start: this.startTime
            },
            party: null === dT ? void 0 : {
              size: dT
            }
          }
        })).catch((wT => {
          console.error(`Failed to update Discord activity rich presence with description="${TT}":`, wT)
        }))
      }
      async invite(TT, wT) {
        try {
          return await (0, DT.f)("openInviteDialog", this.discordSdk.commands.openInviteDialog()), "dialog"
        } catch (dT) {
          console.log("Discord's invite dialog didn't open, so sharing a link instead:", dT)
        }
        const {
          success: NT
        } = await (0, DT.f)("shareLink", this.discordSdk.commands.shareLink({
          message: wT,
          custom_id: null !== TT && void 0 !== TT ? TT : void 0
        }));
        return NT ? "share_link" : "share_link_closed"
      }
      getLaunchCustomId() {
        return this.discordSdk.customId
      }
      getCurrentChannelType() {
        const {
          channelId: TT,
          guildId: wT
        } = this.getCurrentChannelAndGuild();
        return null !== wT ? yT.c.GUILD : null !== TT ? yT.c.DM : null
      }
      getRequiredScopeForCurrentChannel() {
        const TT = this.getCurrentChannelType(),
          wT = [uT.APPLICATION_COMMANDS, uT.IDENTIFY, uT.GUILDS, uT.WRITE_ACTIVITIES];
        switch (TT) {
          case yT.c.DM:
          case yT.c.GUILD:
            return [...wT];
          default:
            throw new Error(`Unknown Discord channel type: ${TT}`)
        }
      }
      getCurrentChannelAndGuild() {
        const {
          channelId: TT,
          guildId: wT
        } = this.discordSdk;
        return {
          channelId: null !== TT && void 0 !== TT ? TT : null,
          guildId: null !== wT && void 0 !== wT ? wT : null
        }
      }
      async askDiscordUserForAuthorization() {
        const TT = this.getRequiredScopeForCurrentChannel(),
          {
            code: wT
          } = await (0, DT.f)("authorize", this.discordSdk.commands.authorize({
            client_id: oT.e.discordClientID,
            response_type: "code",
            state: "",
            prompt: "none",
            scope: TT
          }));
        return wT
      }
      getCachedAccessToken() {
        return this.cachedAccessToken
      }
      setCachedAccessToken(TT) {
        this.cachedAccessToken = TT
      }
      isAuthenticatedWith(TT) {
        return this.authenticatedAccessToken === TT
      }
      registerGuild(TT, wT) {
        this.guildNameCache[TT] = wT
      }
      async authenticate(TT) {
        await (0, DT.f)("authenticate", this.discordSdk.commands.authenticate({
          access_token: TT
        }));
        const wT = null === this.authenticatedAccessToken;
        this.authenticatedAccessToken = TT, wT && this.participants.start().then((() => this.sendPresence()))
      }
      async getUserLocale() {
        try {
          const {
            locale: TT
          } = await (0, DT.f)("userSettingsGetLocale", this.discordSdk.commands.userSettingsGetLocale());
          return TT
        } catch (TT) {
          return console.error("Failed to get user locale from Discord:", TT), null
        }
      }
      async getChannelName(TT) {
        return (0, DT.f)("getChannel", this.discordSdk.commands.getChannel({
          channel_id: TT
        })).then((TT => TT.name)).catch((() => "Your Current Discord Chat"))
      }
      async getDiscordContextFromChannelId(TT) {
        const wT = await this.getChannelName(TT);
        return yT.j.from({
          type: yT.c.DM,
          channelId: TT,
          channelName: wT
        })
      }
      getDiscordContextFromGuildId(TT) {
        const wT = this.guildNameCache[TT];
        return (0, rT.s)(wT) ? null : yT.g.from({
          type: yT.c.GUILD,
          guildId: TT,
          guildName: wT
        })
      }
      async getCurrentDiscordContext() {
        const {
          channelId: TT,
          guildId: wT
        } = this.getCurrentChannelAndGuild();
        return null !== wT ? this.getDiscordContextFromGuildId(wT) : null !== TT ? this.getDiscordContextFromChannelId(TT) : null
      }
      async openExternalLink(TT) {
        await (0, DT.f)("openExternalLink", this.discordSdk.commands.openExternalLink({
          url: TT
        }))
      }
      exit(TT) {
        console.log("Exiting Discord Activity:", TT), this.discordSdk.close(dT.l.CLOSE_NORMAL, TT)
      }
      isMobilePlatform() {
        return this.discordSdk.platform === dT.f.MOBILE
      }
      applyDiscordSafeAreaNotch() {
        const TT = getComputedStyle(document.documentElement),
          wT = (wT, NT) => {
            const dT = parseFloat(TT.getPropertyValue(`--discord-safe-area-inset-${wT}`));
            return isNaN(dT) || 0 === NT ? 0 : dT / NT * 100
          };
        GT.b.set({
          notchSize: {
            top: wT("top", window.innerHeight),
            right: Math.max(wT("right", window.innerWidth), 7),
            bottom: 0,
            left: wT("left", window.innerWidth)
          }
        })
      }
    }
  }
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);