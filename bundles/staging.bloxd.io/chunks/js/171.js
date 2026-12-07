export const id = 171;
export const ids = [171];
export const modules = {
  8738: (bb, Lb, Qb) => {
    Qb.r(Lb), Qb.d(Lb, {
      BloxdDiscordActivitySdk: () => zb
    });
    var Yb = Qb(8743),
      Vb = Qb(427),
      Hb = Qb(745),
      Sb = Qb(2169),
      rb = Qb(1676),
      fb = Qb(23),
      mb = Qb(1489),
      Ab = Qb(127),
      Fb = Qb(1477),
      wb = Qb(1518),
      Xb = Qb(3769);
    const Gb = {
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
      Tb = {
        goalRush: "Playing",
        heroesvbrainrots: "Battling",
        hideseek: "Playing",
        bingo: "Playing"
      };
    async function kb() {
      const bb = (0, rb.e)(),
        {
          verb: Lb,
          title: Qb
        } = await async function(bb) {
          var Lb;
          const Qb = "Playing";
          if ((0, Hb.I)(bb)) return {
            verb: Qb,
            title: "Bloxd"
          };
          const Yb = (0, Ab.n)(bb);
          var Vb;
          if (null !== Yb) return {
            verb: null !== (Vb = Tb[bb]) && void 0 !== Vb ? Vb : Gb[Yb.type],
            title: await (0, Fb.D)(wb.e.ENGLISH, Yb.title)
          };
          const Sb = await (0, Xb.b)(bb);
          return {
            verb: null !== (Lb = Sb && Gb[Sb.gameCategory]) && void 0 !== Lb ? Lb : Qb,
            title: (null === Sb || void 0 === Sb ? void 0 : Sb.name) || "a Custom World"
          }
        }(bb.requestedGameNameWithVariation);
      if ((0, rb.i)(bb)) return {
        primary: `${Lb} in a Discord World`
      };
      const Yb = `${Lb} in ${Qb}`;
      return (0, Hb.I)(bb.lobbyName) ? {
        primary: Yb
      } : {
        primary: Yb,
        secondary: `Lobby ${bb.lobbyName}`
      }
    }
    var ib = Qb(249);
    class ab {
      constructor(bb, Lb, Qb) {
        this.fetchCount = bb, this.subscribeToCount = Lb, this.onChange = Qb, this.count = null
      }
      async start() {
        this.subscribeToCount((bb => {
          this.set(bb)
        })).catch((bb => {
          console.error("Failed to follow the Discord Activity's participants:", bb)
        }));
        try {
          const bb = await this.fetchCount();
          null === this.count && (this.count = bb)
        } catch (bb) {
          console.error("Failed to get the Discord Activity's participants:", bb)
        }
      }
      getCount() {
        return this.count
      }
      set(bb) {
        bb !== this.count && (this.count = bb, this.onChange())
      }
    }
    var lb = Qb(2306);
    class Nb {
      constructor(bb) {
        this.discordSdk = bb
      }
      async getSkus() {
        const {
          skus: bb
        } = await (0, lb.e)("getSkus", this.discordSdk.commands.getSkus()), Lb = wb.f.get().getCurrentLanguageCode();
        return bb.map((bb => {
          let {
            id: Qb,
            price: Vb
          } = bb;
          return {
            id: Qb,
            displayPrice: Yb.g.formatPrice(Vb, Lb)
          }
        }))
      }
      async getEntitlements() {
        return (await (0, lb.e)("getEntitlements", this.discordSdk.commands.getEntitlements())).entitlements
      }
      startPurchase(bb) {
        return (0, lb.e)("startPurchase", this.discordSdk.commands.startPurchase({
          sku_id: bb
        }))
      }
      async onEntitlementCreated(bb) {
        const Lb = Lb => {
          let {
            entitlement: Qb
          } = Lb;
          bb(Qb)
        };
        return await (0, lb.e)("subscribe", this.discordSdk.subscribe("ENTITLEMENT_CREATE", Lb)), () => {
          (0, lb.e)("unsubscribe", this.discordSdk.unsubscribe("ENTITLEMENT_CREATE", Lb)).catch((bb => {
            console.error("Billing: unsubscribing from Discord's ENTITLEMENT_CREATE failed:", bb)
          }))
        }
      }
    }
    var sb = function(bb) {
        return bb.APPLICATION_COMMANDS = "applications.commands", bb.IDENTIFY = "identify", bb.GUILDS = "guilds", bb.READ_DM_CHANNELS = "dm_channels.read", bb.WRITE_ACTIVITIES = "rpc.activities.write", bb
      }(sb || {}),
      xb = function(bb) {
        return bb[bb.PLAYING = 0] = "PLAYING", bb
      }(xb || {});
    class zb {
      constructor(bb) {
        this.discordSdk = bb, this.guildNameCache = {}, this.startTime = Date.now(), this.cachedAccessToken = null, this.activityUpdateId = 0, this.authenticatedAccessToken = null, this.presence = null, this.participants = new ab((async () => {
          const {
            participants: bb
          } = await (0, lb.e)("getActivityInstanceConnectedParticipants", this.discordSdk.commands.getActivityInstanceConnectedParticipants());
          return bb.length
        }), (bb => (0, lb.e)("subscribe", this.discordSdk.subscribe("ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE", (Lb => {
          let {
            participants: Qb
          } = Lb;
          bb(Qb.length)
        })))), (() => {
          null !== this.presence && null !== this.presence.partyCap && this.sendPresence()
        })), this.store = void 0, this.store = new Nb(bb)
      }
      static async setup() {
        console.log("Setting up Discord SDK with client id", mb.b.discordClientID);
        const bb = new Yb.b(mb.b.discordClientID, {
          disableConsoleLogOverride: !0
        });
        let Lb = !1;
        setTimeout((() => {
          Lb || (console.warn("Discord SDK took too long to initialize"), (0, Sb.reloadBloxd)())
        }), 15e3), await bb.ready(), Lb = !0;
        const Qb = new zb(bb);
        return Qb.isMobilePlatform() ? (Qb.applyDiscordSafeAreaNotch(), window.addEventListener("resize", (() => {
          Qb.applyDiscordSafeAreaNotch()
        }))) : await Qb.encourageHardwareAcceleration(), Qb
      }
      async encourageHardwareAcceleration() {
        try {
          const {
            enabled: bb
          } = await (0, lb.e)("encourageHardwareAcceleration", this.discordSdk.commands.encourageHardwareAcceleration());
          bb || console.warn("Hardware acceleration not enabled in the Discord client")
        } catch (bb) {
          console.error("Failed to encourage hardware acceleration in the Discord client", bb)
        }
      }
      async updateActivityDescription(bb) {
        const Lb = ++this.activityUpdateId,
          {
            primary: Qb,
            secondary: Yb
          } = "homePage" === bb ? {
            primary: "Chilling in the Main Menu",
            secondary: void 0
          } : await kb();
        var Vb, Hb;
        Lb === this.activityUpdateId && (this.presence = {
          details: Qb,
          state: Yb,
          partyCap: (Vb = "homePage" === bb, Hb = (0, rb.i)((0, rb.e)()), Vb || Hb ? ib.b : null)
        }, await this.sendPresence())
      }
      async sendPresence() {
        if (null === this.authenticatedAccessToken || null === this.presence) return;
        const {
          details: bb,
          state: Lb,
          partyCap: Qb
        } = this.presence, Yb = (Vb = this.participants.getCount(), Hb = Qb, null === Vb || null === Hb ? null : [Math.min(Vb, Hb), Hb]);
        var Vb, Hb;
        await (0, lb.e)("setActivity", this.discordSdk.commands.setActivity({
          activity: {
            type: xb.PLAYING,
            details: bb,
            state: Lb,
            assets: {
              large_image: "icon",
              large_text: bb
            },
            timestamps: {
              start: this.startTime
            },
            party: null === Yb ? void 0 : {
              size: Yb
            }
          }
        })).catch((Lb => {
          console.error(`Failed to update Discord activity rich presence with description="${bb}":`, Lb)
        }))
      }
      async invite(bb, Lb) {
        try {
          return await (0, lb.e)("openInviteDialog", this.discordSdk.commands.openInviteDialog()), "dialog"
        } catch (Yb) {
          console.log("Discord's invite dialog didn't open, so sharing a link instead:", Yb)
        }
        const {
          success: Qb
        } = await (0, lb.e)("shareLink", this.discordSdk.commands.shareLink({
          message: Lb,
          custom_id: null !== bb && void 0 !== bb ? bb : void 0
        }));
        return Qb ? "share_link" : "share_link_closed"
      }
      getLaunchCustomId() {
        return this.discordSdk.customId
      }
      getCurrentChannelType() {
        const {
          channelId: bb,
          guildId: Lb
        } = this.getCurrentChannelAndGuild();
        return null !== Lb ? Vb.d.GUILD : null !== bb ? Vb.d.DM : null
      }
      getRequiredScopeForCurrentChannel() {
        const bb = this.getCurrentChannelType(),
          Lb = [sb.APPLICATION_COMMANDS, sb.IDENTIFY, sb.GUILDS, sb.WRITE_ACTIVITIES];
        switch (bb) {
          case Vb.d.DM:
          case Vb.d.GUILD:
            return [...Lb];
          default:
            throw new Error(`Unknown Discord channel type: ${bb}`)
        }
      }
      getCurrentChannelAndGuild() {
        const {
          channelId: bb,
          guildId: Lb
        } = this.discordSdk;
        return {
          channelId: null !== bb && void 0 !== bb ? bb : null,
          guildId: null !== Lb && void 0 !== Lb ? Lb : null
        }
      }
      async askDiscordUserForAuthorization() {
        const bb = this.getRequiredScopeForCurrentChannel(),
          {
            code: Lb
          } = await (0, lb.e)("authorize", this.discordSdk.commands.authorize({
            client_id: mb.b.discordClientID,
            response_type: "code",
            state: "",
            prompt: "none",
            scope: bb
          }));
        return Lb
      }
      getCachedAccessToken() {
        return this.cachedAccessToken
      }
      setCachedAccessToken(bb) {
        this.cachedAccessToken = bb
      }
      isAuthenticatedWith(bb) {
        return this.authenticatedAccessToken === bb
      }
      registerGuild(bb, Lb) {
        this.guildNameCache[bb] = Lb
      }
      async authenticate(bb) {
        await (0, lb.e)("authenticate", this.discordSdk.commands.authenticate({
          access_token: bb
        }));
        const Lb = null === this.authenticatedAccessToken;
        this.authenticatedAccessToken = bb, Lb && this.participants.start().then((() => this.sendPresence()))
      }
      async getUserLocale() {
        try {
          const {
            locale: bb
          } = await (0, lb.e)("userSettingsGetLocale", this.discordSdk.commands.userSettingsGetLocale());
          return bb
        } catch (bb) {
          return console.error("Failed to get user locale from Discord:", bb), null
        }
      }
      async getChannelName(bb) {
        return (0, lb.e)("getChannel", this.discordSdk.commands.getChannel({
          channel_id: bb
        })).then((bb => bb.name)).catch((() => "Your Current Discord Chat"))
      }
      async getDiscordContextFromChannelId(bb) {
        const Lb = await this.getChannelName(bb);
        return Vb.l.from({
          type: Vb.d.DM,
          channelId: bb,
          channelName: Lb
        })
      }
      getDiscordContextFromGuildId(bb) {
        const Lb = this.guildNameCache[bb];
        return (0, Hb.I)(Lb) ? null : Vb.h.from({
          type: Vb.d.GUILD,
          guildId: bb,
          guildName: Lb
        })
      }
      async getCurrentDiscordContext() {
        const {
          channelId: bb,
          guildId: Lb
        } = this.getCurrentChannelAndGuild();
        return null !== Lb ? this.getDiscordContextFromGuildId(Lb) : null !== bb ? this.getDiscordContextFromChannelId(bb) : null
      }
      async openExternalLink(bb) {
        await (0, lb.e)("openExternalLink", this.discordSdk.commands.openExternalLink({
          url: bb
        }))
      }
      exit(bb) {
        console.log("Exiting Discord Activity:", bb), this.discordSdk.close(Yb.k.CLOSE_NORMAL, bb)
      }
      isMobilePlatform() {
        return this.discordSdk.platform === Yb.f.MOBILE
      }
      applyDiscordSafeAreaNotch() {
        const bb = getComputedStyle(document.documentElement),
          Lb = (Lb, Qb) => {
            const Yb = parseFloat(bb.getPropertyValue(`--discord-safe-area-inset-${Lb}`));
            return isNaN(Yb) || 0 === Qb ? 0 : Yb / Qb * 100
          };
        fb.c.set({
          notchSize: {
            top: Lb("top", window.innerHeight),
            right: Math.max(Lb("right", window.innerWidth), 7),
            bottom: 0,
            left: Lb("left", window.innerWidth)
          }
        })
      }
    }
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);