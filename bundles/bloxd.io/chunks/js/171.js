export const id = 171;
export const ids = [171];
export const modules = {
  8778: (xx, px, gx) => {
    gx.r(px), gx.d(px, {
      BloxdDiscordActivitySdk: () => nx
    });
    var Zx = gx(8785),
      Px = gx(468),
      Ux = gx(757),
      bx = gx(2157),
      Fx = gx(1626),
      fx = gx(24),
      zx = gx(1449),
      kx = gx(135),
      sx = gx(1429),
      ax = gx(1480),
      wx = gx(3826);
    const Nx = {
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
      lx = {
        goalRush: "Playing",
        heroesvbrainrots: "Battling",
        hideseek: "Playing",
        bingo: "Playing"
      };
    async function Ix() {
      const xx = (0, Fx.c)(),
        {
          verb: px,
          title: gx
        } = await async function(xx) {
          var px;
          const gx = "Playing";
          if ((0, Ux.P)(xx)) return {
            verb: gx,
            title: "Bloxd"
          };
          const Zx = (0, kx.i)(xx);
          var Px;
          if (null !== Zx) return {
            verb: null !== (Px = lx[xx]) && void 0 !== Px ? Px : Nx[Zx.type],
            title: await (0, sx.C)(ax.d.ENGLISH, Zx.title)
          };
          const bx = await (0, wx.e)(xx);
          return {
            verb: null !== (px = bx && Nx[bx.gameCategory]) && void 0 !== px ? px : gx,
            title: (null === bx || void 0 === bx ? void 0 : bx.name) || "a Custom World"
          }
        }(xx.requestedGameNameWithVariation);
      if ((0, Fx.f)(xx)) return {
        primary: `${px} in a Discord World`
      };
      const Zx = `${px} in ${gx}`;
      return (0, Ux.P)(xx.lobbyName) ? {
        primary: Zx
      } : {
        primary: Zx,
        secondary: `Lobby ${xx.lobbyName}`
      }
    }
    var cx = gx(277);
    class vx {
      constructor(xx, px, gx) {
        this.fetchCount = xx, this.subscribeToCount = px, this.onChange = gx, this.count = null
      }
      async start() {
        this.subscribeToCount((xx => {
          this.set(xx)
        })).catch((xx => {
          console.error("Failed to follow the Discord Activity's participants:", xx)
        }));
        try {
          const xx = await this.fetchCount();
          null === this.count && (this.count = xx)
        } catch (xx) {
          console.error("Failed to get the Discord Activity's participants:", xx)
        }
      }
      getCount() {
        return this.count
      }
      set(xx) {
        xx !== this.count && (this.count = xx, this.onChange())
      }
    }
    var dx = gx(2298);
    class Yx {
      constructor(xx) {
        this.discordSdk = xx
      }
      async getSkus() {
        const {
          skus: xx
        } = await (0, dx.e)("getSkus", this.discordSdk.commands.getSkus()), px = ax.g.get().getCurrentLanguageCode();
        return xx.map((xx => {
          let {
            id: gx,
            price: Px
          } = xx;
          return {
            id: gx,
            displayPrice: Zx.j.formatPrice(Px, px)
          }
        }))
      }
      async getEntitlements() {
        return (await (0, dx.e)("getEntitlements", this.discordSdk.commands.getEntitlements())).entitlements
      }
      startPurchase(xx) {
        return (0, dx.e)("startPurchase", this.discordSdk.commands.startPurchase({
          sku_id: xx
        }))
      }
      async onEntitlementCreated(xx) {
        const px = px => {
          let {
            entitlement: gx
          } = px;
          xx(gx)
        };
        return await (0, dx.e)("subscribe", this.discordSdk.subscribe("ENTITLEMENT_CREATE", px)), () => {
          (0, dx.e)("unsubscribe", this.discordSdk.unsubscribe("ENTITLEMENT_CREATE", px)).catch((xx => {
            console.error("Billing: unsubscribing from Discord's ENTITLEMENT_CREATE failed:", xx)
          }))
        }
      }
    }
    var qx = function(xx) {
        return xx.APPLICATION_COMMANDS = "applications.commands", xx.IDENTIFY = "identify", xx.GUILDS = "guilds", xx.READ_DM_CHANNELS = "dm_channels.read", xx.WRITE_ACTIVITIES = "rpc.activities.write", xx
      }(qx || {}),
      hx = function(xx) {
        return xx[xx.PLAYING = 0] = "PLAYING", xx
      }(hx || {});
    class nx {
      constructor(xx) {
        this.discordSdk = xx, this.guildNameCache = {}, this.startTime = Date.now(), this.cachedAccessToken = null, this.activityUpdateId = 0, this.authenticatedAccessToken = null, this.presence = null, this.participants = new vx((async () => {
          const {
            participants: xx
          } = await (0, dx.e)("getActivityInstanceConnectedParticipants", this.discordSdk.commands.getActivityInstanceConnectedParticipants());
          return xx.length
        }), (xx => (0, dx.e)("subscribe", this.discordSdk.subscribe("ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE", (px => {
          let {
            participants: gx
          } = px;
          xx(gx.length)
        })))), (() => {
          null !== this.presence && null !== this.presence.partyCap && this.sendPresence()
        })), this.store = void 0, this.store = new Yx(xx)
      }
      static async setup() {
        console.log("Setting up Discord SDK with client id", zx.d.discordClientID);
        const xx = new Zx.d(zx.d.discordClientID, {
          disableConsoleLogOverride: !0
        });
        let px = !1;
        setTimeout((() => {
          px || (console.warn("Discord SDK took too long to initialize"), (0, bx.reloadBloxd)())
        }), 15e3), await xx.ready(), px = !0;
        const gx = new nx(xx);
        return gx.isMobilePlatform() ? (gx.applyDiscordSafeAreaNotch(), window.addEventListener("resize", (() => {
          gx.applyDiscordSafeAreaNotch()
        }))) : await gx.encourageHardwareAcceleration(), gx
      }
      async encourageHardwareAcceleration() {
        try {
          const {
            enabled: xx
          } = await (0, dx.e)("encourageHardwareAcceleration", this.discordSdk.commands.encourageHardwareAcceleration());
          xx || console.warn("Hardware acceleration not enabled in the Discord client")
        } catch (xx) {
          console.error("Failed to encourage hardware acceleration in the Discord client", xx)
        }
      }
      async updateActivityDescription(xx) {
        const px = ++this.activityUpdateId,
          {
            primary: gx,
            secondary: Zx
          } = "homePage" === xx ? {
            primary: "Chilling in the Main Menu",
            secondary: void 0
          } : await Ix();
        var Px, Ux;
        px === this.activityUpdateId && (this.presence = {
          details: gx,
          state: Zx,
          partyCap: (Px = "homePage" === xx, Ux = (0, Fx.f)((0, Fx.c)()), Px || Ux ? cx.e : null)
        }, await this.sendPresence())
      }
      async sendPresence() {
        if (null === this.authenticatedAccessToken || null === this.presence) return;
        const {
          details: xx,
          state: px,
          partyCap: gx
        } = this.presence, Zx = (Px = this.participants.getCount(), Ux = gx, null === Px || null === Ux ? null : [Math.min(Px, Ux), Ux]);
        var Px, Ux;
        await (0, dx.e)("setActivity", this.discordSdk.commands.setActivity({
          activity: {
            type: hx.PLAYING,
            details: xx,
            state: px,
            assets: {
              large_image: "icon",
              large_text: xx
            },
            timestamps: {
              start: this.startTime
            },
            party: null === Zx ? void 0 : {
              size: Zx
            }
          }
        })).catch((px => {
          console.error(`Failed to update Discord activity rich presence with description="${xx}":`, px)
        }))
      }
      async invite(xx, px) {
        try {
          return await (0, dx.e)("openInviteDialog", this.discordSdk.commands.openInviteDialog()), "dialog"
        } catch (Zx) {
          console.log("Discord's invite dialog didn't open, so sharing a link instead:", Zx)
        }
        const {
          success: gx
        } = await (0, dx.e)("shareLink", this.discordSdk.commands.shareLink({
          message: px,
          custom_id: null !== xx && void 0 !== xx ? xx : void 0
        }));
        return gx ? "share_link" : "share_link_closed"
      }
      getLaunchCustomId() {
        return this.discordSdk.customId
      }
      getCurrentChannelType() {
        const {
          channelId: xx,
          guildId: px
        } = this.getCurrentChannelAndGuild();
        return null !== px ? Px.b.GUILD : null !== xx ? Px.b.DM : null
      }
      getRequiredScopeForCurrentChannel() {
        const xx = this.getCurrentChannelType(),
          px = [qx.APPLICATION_COMMANDS, qx.IDENTIFY, qx.GUILDS, qx.WRITE_ACTIVITIES];
        switch (xx) {
          case Px.b.DM:
          case Px.b.GUILD:
            return [...px];
          default:
            throw new Error(`Unknown Discord channel type: ${xx}`)
        }
      }
      getCurrentChannelAndGuild() {
        const {
          channelId: xx,
          guildId: px
        } = this.discordSdk;
        return {
          channelId: null !== xx && void 0 !== xx ? xx : null,
          guildId: null !== px && void 0 !== px ? px : null
        }
      }
      async askDiscordUserForAuthorization() {
        const xx = this.getRequiredScopeForCurrentChannel(),
          {
            code: px
          } = await (0, dx.e)("authorize", this.discordSdk.commands.authorize({
            client_id: zx.d.discordClientID,
            response_type: "code",
            state: "",
            prompt: "none",
            scope: xx
          }));
        return px
      }
      getCachedAccessToken() {
        return this.cachedAccessToken
      }
      setCachedAccessToken(xx) {
        this.cachedAccessToken = xx
      }
      isAuthenticatedWith(xx) {
        return this.authenticatedAccessToken === xx
      }
      registerGuild(xx, px) {
        this.guildNameCache[xx] = px
      }
      async authenticate(xx) {
        await (0, dx.e)("authenticate", this.discordSdk.commands.authenticate({
          access_token: xx
        }));
        const px = null === this.authenticatedAccessToken;
        this.authenticatedAccessToken = xx, px && this.participants.start().then((() => this.sendPresence()))
      }
      async getUserLocale() {
        try {
          const {
            locale: xx
          } = await (0, dx.e)("userSettingsGetLocale", this.discordSdk.commands.userSettingsGetLocale());
          return xx
        } catch (xx) {
          return console.error("Failed to get user locale from Discord:", xx), null
        }
      }
      async getChannelName(xx) {
        return (0, dx.e)("getChannel", this.discordSdk.commands.getChannel({
          channel_id: xx
        })).then((xx => xx.name)).catch((() => "Your Current Discord Chat"))
      }
      async getDiscordContextFromChannelId(xx) {
        const px = await this.getChannelName(xx);
        return Px.i.from({
          type: Px.b.DM,
          channelId: xx,
          channelName: px
        })
      }
      getDiscordContextFromGuildId(xx) {
        const px = this.guildNameCache[xx];
        return (0, Ux.P)(px) ? null : Px.f.from({
          type: Px.b.GUILD,
          guildId: xx,
          guildName: px
        })
      }
      async getCurrentDiscordContext() {
        const {
          channelId: xx,
          guildId: px
        } = this.getCurrentChannelAndGuild();
        return null !== px ? this.getDiscordContextFromGuildId(px) : null !== xx ? this.getDiscordContextFromChannelId(xx) : null
      }
      async openExternalLink(xx) {
        await (0, dx.e)("openExternalLink", this.discordSdk.commands.openExternalLink({
          url: xx
        }))
      }
      exit(xx) {
        console.log("Exiting Discord Activity:", xx), this.discordSdk.close(Zx.m.CLOSE_NORMAL, xx)
      }
      isMobilePlatform() {
        return this.discordSdk.platform === Zx.h.MOBILE
      }
      applyDiscordSafeAreaNotch() {
        const xx = getComputedStyle(document.documentElement),
          px = (px, gx) => {
            const Zx = parseFloat(xx.getPropertyValue(`--discord-safe-area-inset-${px}`));
            return isNaN(Zx) || 0 === gx ? 0 : Zx / gx * 100
          };
        fx.e.set({
          notchSize: {
            top: px("top", window.innerHeight),
            right: Math.max(px("right", window.innerWidth), 7),
            bottom: 0,
            left: px("left", window.innerWidth)
          }
        })
      }
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);