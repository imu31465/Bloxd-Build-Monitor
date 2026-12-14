export const id = 190;
export const ids = [190];
export const modules = {
  9417: (pp, op, gp) => {
    gp.r(op), gp.d(op, {
      BloxdDiscordActivitySdk: () => Rp
    });
    var Zp = gp(9420),
      Tp = gp(430),
      zp = gp(776),
      Op = gp(2348),
      Dp = gp(1817),
      ap = gp(18),
      Bp = gp(1536),
      Ip = gp(129),
      lp = gp(1521),
      bp = gp(1574),
      jp = gp(3048);
    const qp = {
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
      Cp = {
        goalRush: "Playing",
        heroesvbrainrots: "Battling",
        hideseek: "Playing",
        bingo: "Playing"
      };
    async function ip() {
      const pp = (0, Dp.b)(),
        {
          verb: op,
          title: gp
        } = await async function(pp) {
          var op;
          const gp = "Playing";
          if ((0, zp.G)(pp)) return {
            verb: gp,
            title: "Bloxd"
          };
          const Zp = (0, Ip.o)(pp);
          var Tp;
          if (null !== Zp) return {
            verb: null !== (Tp = Cp[pp]) && void 0 !== Tp ? Tp : qp[Zp.type],
            title: await (0, lp.z)(bp.c.ENGLISH, Zp.title)
          };
          const Op = await (0, jp.d)(pp);
          return {
            verb: null !== (op = Op && qp[Op.gameCategory]) && void 0 !== op ? op : gp,
            title: (null === Op || void 0 === Op ? void 0 : Op.name) || "a Custom World"
          }
        }(pp.requestedGameNameWithVariation);
      if ((0, Dp.g)(pp)) return {
        primary: `${op} in a Discord World`
      };
      const Zp = `${op} in ${gp}`;
      return (0, zp.G)(pp.lobbyName) ? {
        primary: Zp
      } : {
        primary: Zp,
        secondary: `Lobby ${pp.lobbyName}`
      }
    }
    var Up = gp(235);
    class rp {
      constructor(pp, op, gp) {
        this.fetchCount = pp, this.subscribeToCount = op, this.onChange = gp, this.count = null
      }
      async start() {
        this.subscribeToCount((pp => {
          this.set(pp)
        })).catch((pp => {
          console.error("Failed to follow the Discord Activity's participants:", pp)
        }));
        try {
          const pp = await this.fetchCount();
          null === this.count && (this.count = pp)
        } catch (pp) {
          console.error("Failed to get the Discord Activity's participants:", pp)
        }
      }
      getCount() {
        return this.count
      }
      set(pp) {
        pp !== this.count && (this.count = pp, this.onChange())
      }
    }
    var dp = gp(2494);
    class Vp {
      constructor(pp) {
        this.discordSdk = pp
      }
      async getSkus() {
        const {
          skus: pp
        } = await (0, dp.e)("getSkus", this.discordSdk.commands.getSkus()), op = bp.f.get().getCurrentLanguageCode();
        return pp.map((pp => {
          let {
            id: gp,
            price: Tp
          } = pp;
          return {
            id: gp,
            displayPrice: Zp.h.formatPrice(Tp, op)
          }
        }))
      }
      async getEntitlements() {
        return (await (0, dp.e)("getEntitlements", this.discordSdk.commands.getEntitlements())).entitlements
      }
      startPurchase(pp) {
        return (0, dp.e)("startPurchase", this.discordSdk.commands.startPurchase({
          sku_id: pp
        }))
      }
      async onEntitlementCreated(pp) {
        const op = op => {
          let {
            entitlement: gp
          } = op;
          pp(gp)
        };
        return await (0, dp.e)("subscribe", this.discordSdk.subscribe("ENTITLEMENT_CREATE", op)), () => {
          (0, dp.e)("unsubscribe", this.discordSdk.unsubscribe("ENTITLEMENT_CREATE", op)).catch((pp => {
            console.error("Billing: unsubscribing from Discord's ENTITLEMENT_CREATE failed:", pp)
          }))
        }
      }
    }
    var vp = function(pp) {
        return pp.APPLICATION_COMMANDS = "applications.commands", pp.IDENTIFY = "identify", pp.GUILDS = "guilds", pp.READ_DM_CHANNELS = "dm_channels.read", pp.WRITE_ACTIVITIES = "rpc.activities.write", pp
      }(vp || {}),
      Sp = function(pp) {
        return pp[pp.PLAYING = 0] = "PLAYING", pp
      }(Sp || {});
    class Rp {
      constructor(pp) {
        this.discordSdk = pp, this.guildNameCache = {}, this.startTime = Date.now(), this.cachedAccessToken = null, this.activityUpdateId = 0, this.authenticatedAccessToken = null, this.presence = null, this.participants = new rp((async () => {
          const {
            participants: pp
          } = await (0, dp.e)("getActivityInstanceConnectedParticipants", this.discordSdk.commands.getActivityInstanceConnectedParticipants());
          return pp.length
        }), (pp => (0, dp.e)("subscribe", this.discordSdk.subscribe("ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE", (op => {
          let {
            participants: gp
          } = op;
          pp(gp.length)
        })))), (() => {
          null !== this.presence && null !== this.presence.partyCap && this.sendPresence()
        })), this.store = void 0, this.store = new Vp(pp)
      }
      static async setup() {
        console.log("Setting up Discord SDK with client id", Bp.e.discordClientID);
        const pp = new Zp.d(Bp.e.discordClientID, {
          disableConsoleLogOverride: !0
        });
        let op = !1;
        setTimeout((() => {
          op || (console.warn("Discord SDK took too long to initialize"), (0, Op.reloadBloxd)())
        }), 15e3), await pp.ready(), op = !0;
        const gp = new Rp(pp);
        return gp.isMobilePlatform() ? (gp.applyDiscordSafeAreaNotch(), window.addEventListener("resize", (() => {
          gp.applyDiscordSafeAreaNotch()
        }))) : await gp.encourageHardwareAcceleration(), gp
      }
      async encourageHardwareAcceleration() {
        try {
          const {
            enabled: pp
          } = await (0, dp.e)("encourageHardwareAcceleration", this.discordSdk.commands.encourageHardwareAcceleration());
          pp || console.warn("Hardware acceleration not enabled in the Discord client")
        } catch (pp) {
          console.error("Failed to encourage hardware acceleration in the Discord client", pp)
        }
      }
      async updateActivityDescription(pp) {
        const op = ++this.activityUpdateId,
          {
            primary: gp,
            secondary: Zp
          } = "homePage" === pp ? {
            primary: "Chilling in the Main Menu",
            secondary: void 0
          } : await ip();
        var Tp, zp;
        op === this.activityUpdateId && (this.presence = {
          details: gp,
          state: Zp,
          partyCap: (Tp = "homePage" === pp, zp = (0, Dp.g)((0, Dp.b)()), Tp || zp ? Up.d : null)
        }, await this.sendPresence())
      }
      async sendPresence() {
        if (null === this.authenticatedAccessToken || null === this.presence) return;
        const {
          details: pp,
          state: op,
          partyCap: gp
        } = this.presence, Zp = (Tp = this.participants.getCount(), zp = gp, null === Tp || null === zp ? null : [Math.min(Tp, zp), zp]);
        var Tp, zp;
        await (0, dp.e)("setActivity", this.discordSdk.commands.setActivity({
          activity: {
            type: Sp.PLAYING,
            details: pp,
            state: op,
            assets: {
              large_image: "icon",
              large_text: pp
            },
            timestamps: {
              start: this.startTime
            },
            party: null === Zp ? void 0 : {
              size: Zp
            }
          }
        })).catch((op => {
          console.error(`Failed to update Discord activity rich presence with description="${pp}":`, op)
        }))
      }
      async invite(pp, op) {
        try {
          return await (0, dp.e)("openInviteDialog", this.discordSdk.commands.openInviteDialog()), "dialog"
        } catch (Zp) {
          console.log("Discord's invite dialog didn't open, so sharing a link instead:", Zp)
        }
        const {
          success: gp
        } = await (0, dp.e)("shareLink", this.discordSdk.commands.shareLink({
          message: op,
          custom_id: null !== pp && void 0 !== pp ? pp : void 0
        }));
        return gp ? "share_link" : "share_link_closed"
      }
      getLaunchCustomId() {
        return this.discordSdk.customId
      }
      getCurrentChannelType() {
        const {
          channelId: pp,
          guildId: op
        } = this.getCurrentChannelAndGuild();
        return null !== op ? Tp.e.GUILD : null !== pp ? Tp.e.DM : null
      }
      getRequiredScopeForCurrentChannel() {
        const pp = this.getCurrentChannelType(),
          op = [vp.APPLICATION_COMMANDS, vp.IDENTIFY, vp.GUILDS, vp.WRITE_ACTIVITIES];
        switch (pp) {
          case Tp.e.DM:
          case Tp.e.GUILD:
            return [...op];
          default:
            throw new Error(`Unknown Discord channel type: ${pp}`)
        }
      }
      getCurrentChannelAndGuild() {
        const {
          channelId: pp,
          guildId: op
        } = this.discordSdk;
        return {
          channelId: null !== pp && void 0 !== pp ? pp : null,
          guildId: null !== op && void 0 !== op ? op : null
        }
      }
      async askDiscordUserForAuthorization() {
        const pp = this.getRequiredScopeForCurrentChannel(),
          {
            code: op
          } = await (0, dp.e)("authorize", this.discordSdk.commands.authorize({
            client_id: Bp.e.discordClientID,
            response_type: "code",
            state: "",
            prompt: "none",
            scope: pp
          }));
        return op
      }
      getCachedAccessToken() {
        return this.cachedAccessToken
      }
      setCachedAccessToken(pp) {
        this.cachedAccessToken = pp
      }
      isAuthenticatedWith(pp) {
        return this.authenticatedAccessToken === pp
      }
      registerGuild(pp, op) {
        this.guildNameCache[pp] = op
      }
      async authenticate(pp) {
        await (0, dp.e)("authenticate", this.discordSdk.commands.authenticate({
          access_token: pp
        }));
        const op = null === this.authenticatedAccessToken;
        this.authenticatedAccessToken = pp, op && this.participants.start().then((() => this.sendPresence()))
      }
      async getUserLocale() {
        try {
          const {
            locale: pp
          } = await (0, dp.e)("userSettingsGetLocale", this.discordSdk.commands.userSettingsGetLocale());
          return pp
        } catch (pp) {
          return console.error("Failed to get user locale from Discord:", pp), null
        }
      }
      async getChannelName(pp) {
        return (0, dp.e)("getChannel", this.discordSdk.commands.getChannel({
          channel_id: pp
        })).then((pp => pp.name)).catch((() => "Your Current Discord Chat"))
      }
      async getDiscordContextFromChannelId(pp) {
        const op = await this.getChannelName(pp);
        return Tp.k.from({
          type: Tp.e.DM,
          channelId: pp,
          channelName: op
        })
      }
      getDiscordContextFromGuildId(pp) {
        const op = this.guildNameCache[pp];
        return (0, zp.G)(op) ? null : Tp.h.from({
          type: Tp.e.GUILD,
          guildId: pp,
          guildName: op
        })
      }
      async getCurrentDiscordContext() {
        const {
          channelId: pp,
          guildId: op
        } = this.getCurrentChannelAndGuild();
        return null !== op ? this.getDiscordContextFromGuildId(op) : null !== pp ? this.getDiscordContextFromChannelId(pp) : null
      }
      async openExternalLink(pp) {
        await (0, dp.e)("openExternalLink", this.discordSdk.commands.openExternalLink({
          url: pp
        }))
      }
      exit(pp) {
        console.log("Exiting Discord Activity:", pp), this.discordSdk.close(Zp.k.CLOSE_NORMAL, pp)
      }
      isMobilePlatform() {
        return this.discordSdk.platform === Zp.f.MOBILE
      }
      applyDiscordSafeAreaNotch() {
        const pp = getComputedStyle(document.documentElement),
          op = (op, gp) => {
            const Zp = parseFloat(pp.getPropertyValue(`--discord-safe-area-inset-${op}`));
            return isNaN(Zp) || 0 === gp ? 0 : Zp / gp * 100
          };
        ap.b.set({
          notchSize: {
            top: op("top", window.innerHeight),
            right: Math.max(op("right", window.innerWidth), 7),
            bottom: 0,
            left: op("left", window.innerWidth)
          }
        })
      }
    }
  }
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);