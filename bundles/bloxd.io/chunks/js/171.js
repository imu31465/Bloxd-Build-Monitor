export const id = 171;
export const ids = [171];
export const modules = {
  9074: (tt, pt, ht) => {
    ht.r(pt), ht.d(pt, {
      BloxdDiscordActivitySdk: () => Bt
    });
    var Lt = ht(9082),
      Rt = ht(421),
      At = ht(723),
      bt = ht(2169),
      Ut = ht(1613),
      Gt = ht(22),
      et = ht(1432),
      kt = ht(123),
      mt = ht(1418),
      Tt = ht(1460),
      Ot = ht(2767);
    const rt = {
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
      ft = {
        goalRush: "Playing",
        heroesvbrainrots: "Battling",
        hideseek: "Playing",
        bingo: "Playing"
      };
    async function Kt() {
      const tt = (0, Ut.d)(),
        {
          verb: pt,
          title: ht
        } = await async function(tt) {
          var pt;
          const ht = "Playing";
          if ((0, At.I)(tt)) return {
            verb: ht,
            title: "Bloxd"
          };
          const Lt = (0, kt.p)(tt);
          var Rt;
          if (null !== Lt) return {
            verb: null !== (Rt = ft[tt]) && void 0 !== Rt ? Rt : rt[Lt.type],
            title: await (0, mt.x)(Tt.d.ENGLISH, Lt.title)
          };
          const bt = await (0, Ot.c)(tt);
          return {
            verb: null !== (pt = bt && rt[bt.gameCategory]) && void 0 !== pt ? pt : ht,
            title: (null === bt || void 0 === bt ? void 0 : bt.name) || "a Custom World"
          }
        }(tt.requestedGameNameWithVariation);
      if ((0, Ut.f)(tt)) return {
        primary: `${pt} in a Discord World`
      };
      const Lt = `${pt} in ${ht}`;
      return (0, At.I)(tt.lobbyName) ? {
        primary: Lt
      } : {
        primary: Lt,
        secondary: `Lobby ${tt.lobbyName}`
      }
    }
    var it = ht(243);
    class qt {
      constructor(tt, pt, ht) {
        this.fetchCount = tt, this.subscribeToCount = pt, this.onChange = ht, this.count = null
      }
      async start() {
        this.subscribeToCount((tt => {
          this.set(tt)
        })).catch((tt => {
          console.error("Failed to follow the Discord Activity's participants:", tt)
        }));
        try {
          const tt = await this.fetchCount();
          null === this.count && (this.count = tt)
        } catch (tt) {
          console.error("Failed to get the Discord Activity's participants:", tt)
        }
      }
      getCount() {
        return this.count
      }
      set(tt) {
        tt !== this.count && (this.count = tt, this.onChange())
      }
    }
    var ot = ht(2280);
    class It {
      constructor(tt) {
        this.discordSdk = tt
      }
      async getSkus() {
        const {
          skus: tt
        } = await (0, ot.f)("getSkus", this.discordSdk.commands.getSkus()), pt = Tt.f.get().getCurrentLanguageCode();
        return tt.map((tt => {
          let {
            id: ht,
            price: Rt
          } = tt;
          return {
            id: ht,
            displayPrice: Lt.i.formatPrice(Rt, pt)
          }
        }))
      }
      async getEntitlements() {
        return (await (0, ot.f)("getEntitlements", this.discordSdk.commands.getEntitlements())).entitlements
      }
      startPurchase(tt) {
        return (0, ot.f)("startPurchase", this.discordSdk.commands.startPurchase({
          sku_id: tt
        }))
      }
      async onEntitlementCreated(tt) {
        const pt = pt => {
          let {
            entitlement: ht
          } = pt;
          tt(ht)
        };
        return await (0, ot.f)("subscribe", this.discordSdk.subscribe("ENTITLEMENT_CREATE", pt)), () => {
          (0, ot.f)("unsubscribe", this.discordSdk.unsubscribe("ENTITLEMENT_CREATE", pt)).catch((tt => {
            console.error("Billing: unsubscribing from Discord's ENTITLEMENT_CREATE failed:", tt)
          }))
        }
      }
    }
    var Qt = function(tt) {
        return tt.APPLICATION_COMMANDS = "applications.commands", tt.IDENTIFY = "identify", tt.GUILDS = "guilds", tt.READ_DM_CHANNELS = "dm_channels.read", tt.WRITE_ACTIVITIES = "rpc.activities.write", tt
      }(Qt || {}),
      Yt = function(tt) {
        return tt[tt.PLAYING = 0] = "PLAYING", tt
      }(Yt || {});
    class Bt {
      constructor(tt) {
        this.discordSdk = tt, this.guildNameCache = {}, this.startTime = Date.now(), this.cachedAccessToken = null, this.activityUpdateId = 0, this.authenticatedAccessToken = null, this.presence = null, this.participants = new qt((async () => {
          const {
            participants: tt
          } = await (0, ot.f)("getActivityInstanceConnectedParticipants", this.discordSdk.commands.getActivityInstanceConnectedParticipants());
          return tt.length
        }), (tt => (0, ot.f)("subscribe", this.discordSdk.subscribe("ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE", (pt => {
          let {
            participants: ht
          } = pt;
          tt(ht.length)
        })))), (() => {
          null !== this.presence && null !== this.presence.partyCap && this.sendPresence()
        })), this.store = void 0, this.store = new It(tt)
      }
      static async setup() {
        console.log("Setting up Discord SDK with client id", et.d.discordClientID);
        const tt = new Lt.c(et.d.discordClientID, {
          disableConsoleLogOverride: !0
        });
        let pt = !1;
        setTimeout((() => {
          pt || (console.warn("Discord SDK took too long to initialize"), (0, bt.reloadBloxd)())
        }), 15e3), await tt.ready(), pt = !0;
        const ht = new Bt(tt);
        return ht.isMobilePlatform() ? (ht.applyDiscordSafeAreaNotch(), window.addEventListener("resize", (() => {
          ht.applyDiscordSafeAreaNotch()
        }))) : await ht.encourageHardwareAcceleration(), ht
      }
      async encourageHardwareAcceleration() {
        try {
          const {
            enabled: tt
          } = await (0, ot.f)("encourageHardwareAcceleration", this.discordSdk.commands.encourageHardwareAcceleration());
          tt || console.warn("Hardware acceleration not enabled in the Discord client")
        } catch (tt) {
          console.error("Failed to encourage hardware acceleration in the Discord client", tt)
        }
      }
      async updateActivityDescription(tt) {
        const pt = ++this.activityUpdateId,
          {
            primary: ht,
            secondary: Lt
          } = "homePage" === tt ? {
            primary: "Chilling in the Main Menu",
            secondary: void 0
          } : await Kt();
        var Rt, At;
        pt === this.activityUpdateId && (this.presence = {
          details: ht,
          state: Lt,
          partyCap: (Rt = "homePage" === tt, At = (0, Ut.f)((0, Ut.d)()), Rt || At ? it.c : null)
        }, await this.sendPresence())
      }
      async sendPresence() {
        if (null === this.authenticatedAccessToken || null === this.presence) return;
        const {
          details: tt,
          state: pt,
          partyCap: ht
        } = this.presence, Lt = (Rt = this.participants.getCount(), At = ht, null === Rt || null === At ? null : [Math.min(Rt, At), At]);
        var Rt, At;
        await (0, ot.f)("setActivity", this.discordSdk.commands.setActivity({
          activity: {
            type: Yt.PLAYING,
            details: tt,
            state: pt,
            assets: {
              large_image: "icon",
              large_text: tt
            },
            timestamps: {
              start: this.startTime
            },
            party: null === Lt ? void 0 : {
              size: Lt
            }
          }
        })).catch((pt => {
          console.error(`Failed to update Discord activity rich presence with description="${tt}":`, pt)
        }))
      }
      async invite(tt, pt) {
        try {
          return await (0, ot.f)("openInviteDialog", this.discordSdk.commands.openInviteDialog()), "dialog"
        } catch (Lt) {
          console.log("Discord's invite dialog didn't open, so sharing a link instead:", Lt)
        }
        const {
          success: ht
        } = await (0, ot.f)("shareLink", this.discordSdk.commands.shareLink({
          message: pt,
          custom_id: null !== tt && void 0 !== tt ? tt : void 0
        }));
        return ht ? "share_link" : "share_link_closed"
      }
      getLaunchCustomId() {
        return this.discordSdk.customId
      }
      getCurrentChannelType() {
        const {
          channelId: tt,
          guildId: pt
        } = this.getCurrentChannelAndGuild();
        return null !== pt ? Rt.c.GUILD : null !== tt ? Rt.c.DM : null
      }
      getRequiredScopeForCurrentChannel() {
        const tt = this.getCurrentChannelType(),
          pt = [Qt.APPLICATION_COMMANDS, Qt.IDENTIFY, Qt.GUILDS, Qt.WRITE_ACTIVITIES];
        switch (tt) {
          case Rt.c.DM:
          case Rt.c.GUILD:
            return [...pt];
          default:
            throw new Error(`Unknown Discord channel type: ${tt}`)
        }
      }
      getCurrentChannelAndGuild() {
        const {
          channelId: tt,
          guildId: pt
        } = this.discordSdk;
        return {
          channelId: null !== tt && void 0 !== tt ? tt : null,
          guildId: null !== pt && void 0 !== pt ? pt : null
        }
      }
      async askDiscordUserForAuthorization() {
        const tt = this.getRequiredScopeForCurrentChannel(),
          {
            code: pt
          } = await (0, ot.f)("authorize", this.discordSdk.commands.authorize({
            client_id: et.d.discordClientID,
            response_type: "code",
            state: "",
            prompt: "none",
            scope: tt
          }));
        return pt
      }
      getCachedAccessToken() {
        return this.cachedAccessToken
      }
      setCachedAccessToken(tt) {
        this.cachedAccessToken = tt
      }
      isAuthenticatedWith(tt) {
        return this.authenticatedAccessToken === tt
      }
      registerGuild(tt, pt) {
        this.guildNameCache[tt] = pt
      }
      async authenticate(tt) {
        await (0, ot.f)("authenticate", this.discordSdk.commands.authenticate({
          access_token: tt
        }));
        const pt = null === this.authenticatedAccessToken;
        this.authenticatedAccessToken = tt, pt && this.participants.start().then((() => this.sendPresence()))
      }
      async getUserLocale() {
        try {
          const {
            locale: tt
          } = await (0, ot.f)("userSettingsGetLocale", this.discordSdk.commands.userSettingsGetLocale());
          return tt
        } catch (tt) {
          return console.error("Failed to get user locale from Discord:", tt), null
        }
      }
      async getChannelName(tt) {
        return (0, ot.f)("getChannel", this.discordSdk.commands.getChannel({
          channel_id: tt
        })).then((tt => tt.name)).catch((() => "Your Current Discord Chat"))
      }
      async getDiscordContextFromChannelId(tt) {
        const pt = await this.getChannelName(tt);
        return Rt.i.from({
          type: Rt.c.DM,
          channelId: tt,
          channelName: pt
        })
      }
      getDiscordContextFromGuildId(tt) {
        const pt = this.guildNameCache[tt];
        return (0, At.I)(pt) ? null : Rt.f.from({
          type: Rt.c.GUILD,
          guildId: tt,
          guildName: pt
        })
      }
      async getCurrentDiscordContext() {
        const {
          channelId: tt,
          guildId: pt
        } = this.getCurrentChannelAndGuild();
        return null !== pt ? this.getDiscordContextFromGuildId(pt) : null !== tt ? this.getDiscordContextFromChannelId(tt) : null
      }
      async openExternalLink(tt) {
        await (0, ot.f)("openExternalLink", this.discordSdk.commands.openExternalLink({
          url: tt
        }))
      }
      exit(tt) {
        console.log("Exiting Discord Activity:", tt), this.discordSdk.close(Lt.j.CLOSE_NORMAL, tt)
      }
      isMobilePlatform() {
        return this.discordSdk.platform === Lt.g.MOBILE
      }
      applyDiscordSafeAreaNotch() {
        const tt = getComputedStyle(document.documentElement),
          pt = (pt, ht) => {
            const Lt = parseFloat(tt.getPropertyValue(`--discord-safe-area-inset-${pt}`));
            return isNaN(Lt) || 0 === ht ? 0 : Lt / ht * 100
          };
        Gt.b.set({
          notchSize: {
            top: pt("top", window.innerHeight),
            right: Math.max(pt("right", window.innerWidth), 7),
            bottom: 0,
            left: pt("left", window.innerWidth)
          }
        })
      }
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);