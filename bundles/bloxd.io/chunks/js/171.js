export const id = 171;
export const ids = [171];
export const modules = {
  8969: (ss, ws, Gs) => {
    Gs.r(ws), Gs.d(ws, {
      BloxdDiscordActivitySdk: () => Ds
    });
    var us = Gs(8976),
      ns = Gs(401),
      cs = Gs(701),
      Es = Gs(2090),
      Ks = Gs(1593),
      bs = Gs(22),
      os = Gs(1404),
      Zs = Gs(123),
      Us = Gs(1389),
      Ps = Gs(1436),
      xs = Gs(2725);
    const qs = {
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
      ks = {
        goalRush: "Playing",
        heroesvbrainrots: "Battling",
        hideseek: "Playing",
        bingo: "Playing"
      };
    async function Qs() {
      const ss = (0, Ks.b)(),
        {
          verb: ws,
          title: Gs
        } = await async function(ss) {
          var ws;
          const Gs = "Playing";
          if ((0, cs.H)(ss)) return {
            verb: Gs,
            title: "Bloxd"
          };
          const us = (0, Zs.k)(ss);
          var ns;
          if (null !== us) return {
            verb: null !== (ns = ks[ss]) && void 0 !== ns ? ns : qs[us.type],
            title: await (0, Us.A)(Ps.d.ENGLISH, us.title)
          };
          const Es = await (0, xs.e)(ss);
          return {
            verb: null !== (ws = Es && qs[Es.gameCategory]) && void 0 !== ws ? ws : Gs,
            title: (null === Es || void 0 === Es ? void 0 : Es.name) || "a Custom World"
          }
        }(ss.requestedGameNameWithVariation);
      if ((0, Ks.g)(ss)) return {
        primary: `${ws} in a Discord World`
      };
      const us = `${ws} in ${Gs}`;
      return (0, cs.H)(ss.lobbyName) ? {
        primary: us
      } : {
        primary: us,
        secondary: `Lobby ${ss.lobbyName}`
      }
    }
    var Ms = Gs(227);
    class ls {
      constructor(ss, ws, Gs) {
        this.fetchCount = ss, this.subscribeToCount = ws, this.onChange = Gs, this.count = null
      }
      async start() {
        this.subscribeToCount((ss => {
          this.set(ss)
        })).catch((ss => {
          console.error("Failed to follow the Discord Activity's participants:", ss)
        }));
        try {
          const ss = await this.fetchCount();
          null === this.count && (this.count = ss)
        } catch (ss) {
          console.error("Failed to get the Discord Activity's participants:", ss)
        }
      }
      getCount() {
        return this.count
      }
      set(ss) {
        ss !== this.count && (this.count = ss, this.onChange())
      }
    }
    var Cs = Gs(2203);
    class ms {
      constructor(ss) {
        this.discordSdk = ss
      }
      async getSkus() {
        const {
          skus: ss
        } = await (0, Cs.f)("getSkus", this.discordSdk.commands.getSkus()), ws = Ps.f.get().getCurrentLanguageCode();
        return ss.map((ss => {
          let {
            id: Gs,
            price: ns
          } = ss;
          return {
            id: Gs,
            displayPrice: us.j.formatPrice(ns, ws)
          }
        }))
      }
      async getEntitlements() {
        return (await (0, Cs.f)("getEntitlements", this.discordSdk.commands.getEntitlements())).entitlements
      }
      startPurchase(ss) {
        return (0, Cs.f)("startPurchase", this.discordSdk.commands.startPurchase({
          sku_id: ss
        }))
      }
      async onEntitlementCreated(ss) {
        const ws = ws => {
          let {
            entitlement: Gs
          } = ws;
          ss(Gs)
        };
        return await (0, Cs.f)("subscribe", this.discordSdk.subscribe("ENTITLEMENT_CREATE", ws)), () => {
          (0, Cs.f)("unsubscribe", this.discordSdk.unsubscribe("ENTITLEMENT_CREATE", ws)).catch((ss => {
            console.error("Billing: unsubscribing from Discord's ENTITLEMENT_CREATE failed:", ss)
          }))
        }
      }
    }
    var gs = function(ss) {
        return ss.APPLICATION_COMMANDS = "applications.commands", ss.IDENTIFY = "identify", ss.GUILDS = "guilds", ss.READ_DM_CHANNELS = "dm_channels.read", ss.WRITE_ACTIVITIES = "rpc.activities.write", ss
      }(gs || {}),
      rs = function(ss) {
        return ss[ss.PLAYING = 0] = "PLAYING", ss
      }(rs || {});
    class Ds {
      constructor(ss) {
        this.discordSdk = ss, this.guildNameCache = {}, this.startTime = Date.now(), this.cachedAccessToken = null, this.activityUpdateId = 0, this.authenticatedAccessToken = null, this.presence = null, this.participants = new ls((async () => {
          const {
            participants: ss
          } = await (0, Cs.f)("getActivityInstanceConnectedParticipants", this.discordSdk.commands.getActivityInstanceConnectedParticipants());
          return ss.length
        }), (ss => (0, Cs.f)("subscribe", this.discordSdk.subscribe("ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE", (ws => {
          let {
            participants: Gs
          } = ws;
          ss(Gs.length)
        })))), (() => {
          null !== this.presence && null !== this.presence.partyCap && this.sendPresence()
        })), this.store = void 0, this.store = new ms(ss)
      }
      static async setup() {
        console.log("Setting up Discord SDK with client id", os.c.discordClientID);
        const ss = new us.c(os.c.discordClientID, {
          disableConsoleLogOverride: !0
        });
        let ws = !1;
        setTimeout((() => {
          ws || (console.warn("Discord SDK took too long to initialize"), (0, Es.reloadBloxd)())
        }), 15e3), await ss.ready(), ws = !0;
        const Gs = new Ds(ss);
        return Gs.isMobilePlatform() ? (Gs.applyDiscordSafeAreaNotch(), window.addEventListener("resize", (() => {
          Gs.applyDiscordSafeAreaNotch()
        }))) : await Gs.encourageHardwareAcceleration(), Gs
      }
      async encourageHardwareAcceleration() {
        try {
          const {
            enabled: ss
          } = await (0, Cs.f)("encourageHardwareAcceleration", this.discordSdk.commands.encourageHardwareAcceleration());
          ss || console.warn("Hardware acceleration not enabled in the Discord client")
        } catch (ss) {
          console.error("Failed to encourage hardware acceleration in the Discord client", ss)
        }
      }
      async updateActivityDescription(ss) {
        const ws = ++this.activityUpdateId,
          {
            primary: Gs,
            secondary: us
          } = "homePage" === ss ? {
            primary: "Chilling in the Main Menu",
            secondary: void 0
          } : await Qs();
        var ns, cs;
        ws === this.activityUpdateId && (this.presence = {
          details: Gs,
          state: us,
          partyCap: (ns = "homePage" === ss, cs = (0, Ks.g)((0, Ks.b)()), ns || cs ? Ms.b : null)
        }, await this.sendPresence())
      }
      async sendPresence() {
        if (null === this.authenticatedAccessToken || null === this.presence) return;
        const {
          details: ss,
          state: ws,
          partyCap: Gs
        } = this.presence, us = (ns = this.participants.getCount(), cs = Gs, null === ns || null === cs ? null : [Math.min(ns, cs), cs]);
        var ns, cs;
        await (0, Cs.f)("setActivity", this.discordSdk.commands.setActivity({
          activity: {
            type: rs.PLAYING,
            details: ss,
            state: ws,
            assets: {
              large_image: "icon",
              large_text: ss
            },
            timestamps: {
              start: this.startTime
            },
            party: null === us ? void 0 : {
              size: us
            }
          }
        })).catch((ws => {
          console.error(`Failed to update Discord activity rich presence with description="${ss}":`, ws)
        }))
      }
      async invite(ss, ws) {
        try {
          return await (0, Cs.f)("openInviteDialog", this.discordSdk.commands.openInviteDialog()), "dialog"
        } catch (us) {
          console.log("Discord's invite dialog didn't open, so sharing a link instead:", us)
        }
        const {
          success: Gs
        } = await (0, Cs.f)("shareLink", this.discordSdk.commands.shareLink({
          message: ws,
          custom_id: null !== ss && void 0 !== ss ? ss : void 0
        }));
        return Gs ? "share_link" : "share_link_closed"
      }
      getLaunchCustomId() {
        return this.discordSdk.customId
      }
      getCurrentChannelType() {
        const {
          channelId: ss,
          guildId: ws
        } = this.getCurrentChannelAndGuild();
        return null !== ws ? ns.b.GUILD : null !== ss ? ns.b.DM : null
      }
      getRequiredScopeForCurrentChannel() {
        const ss = this.getCurrentChannelType(),
          ws = [gs.APPLICATION_COMMANDS, gs.IDENTIFY, gs.GUILDS, gs.WRITE_ACTIVITIES];
        switch (ss) {
          case ns.b.DM:
          case ns.b.GUILD:
            return [...ws];
          default:
            throw new Error(`Unknown Discord channel type: ${ss}`)
        }
      }
      getCurrentChannelAndGuild() {
        const {
          channelId: ss,
          guildId: ws
        } = this.discordSdk;
        return {
          channelId: null !== ss && void 0 !== ss ? ss : null,
          guildId: null !== ws && void 0 !== ws ? ws : null
        }
      }
      async askDiscordUserForAuthorization() {
        const ss = this.getRequiredScopeForCurrentChannel(),
          {
            code: ws
          } = await (0, Cs.f)("authorize", this.discordSdk.commands.authorize({
            client_id: os.c.discordClientID,
            response_type: "code",
            state: "",
            prompt: "none",
            scope: ss
          }));
        return ws
      }
      getCachedAccessToken() {
        return this.cachedAccessToken
      }
      setCachedAccessToken(ss) {
        this.cachedAccessToken = ss
      }
      isAuthenticatedWith(ss) {
        return this.authenticatedAccessToken === ss
      }
      registerGuild(ss, ws) {
        this.guildNameCache[ss] = ws
      }
      async authenticate(ss) {
        await (0, Cs.f)("authenticate", this.discordSdk.commands.authenticate({
          access_token: ss
        }));
        const ws = null === this.authenticatedAccessToken;
        this.authenticatedAccessToken = ss, ws && this.participants.start().then((() => this.sendPresence()))
      }
      async getUserLocale() {
        try {
          const {
            locale: ss
          } = await (0, Cs.f)("userSettingsGetLocale", this.discordSdk.commands.userSettingsGetLocale());
          return ss
        } catch (ss) {
          return console.error("Failed to get user locale from Discord:", ss), null
        }
      }
      async getChannelName(ss) {
        return (0, Cs.f)("getChannel", this.discordSdk.commands.getChannel({
          channel_id: ss
        })).then((ss => ss.name)).catch((() => "Your Current Discord Chat"))
      }
      async getDiscordContextFromChannelId(ss) {
        const ws = await this.getChannelName(ss);
        return ns.h.from({
          type: ns.b.DM,
          channelId: ss,
          channelName: ws
        })
      }
      getDiscordContextFromGuildId(ss) {
        const ws = this.guildNameCache[ss];
        return (0, cs.H)(ws) ? null : ns.e.from({
          type: ns.b.GUILD,
          guildId: ss,
          guildName: ws
        })
      }
      async getCurrentDiscordContext() {
        const {
          channelId: ss,
          guildId: ws
        } = this.getCurrentChannelAndGuild();
        return null !== ws ? this.getDiscordContextFromGuildId(ws) : null !== ss ? this.getDiscordContextFromChannelId(ss) : null
      }
      async openExternalLink(ss) {
        await (0, Cs.f)("openExternalLink", this.discordSdk.commands.openExternalLink({
          url: ss
        }))
      }
      exit(ss) {
        console.log("Exiting Discord Activity:", ss), this.discordSdk.close(us.n.CLOSE_NORMAL, ss)
      }
      isMobilePlatform() {
        return this.discordSdk.platform === us.f.MOBILE
      }
      applyDiscordSafeAreaNotch() {
        const ss = getComputedStyle(document.documentElement),
          ws = (ws, Gs) => {
            const us = parseFloat(ss.getPropertyValue(`--discord-safe-area-inset-${ws}`));
            return isNaN(us) || 0 === Gs ? 0 : us / Gs * 100
          };
        bs.e.set({
          notchSize: {
            top: ws("top", window.innerHeight),
            right: Math.max(ws("right", window.innerWidth), 7),
            bottom: 0,
            left: ws("left", window.innerWidth)
          }
        })
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);