export const id = 187;
export const ids = [187];
export const modules = {
  9167: (xx, Ex, Hx) => {
    Hx.r(Ex), Hx.d(Ex, {
      BloxdDiscordActivitySdk: () => tx
    });
    var Kx = Hx(9170),
      rx = Hx(450),
      vx = Hx(735),
      Bx = Hx(2185),
      ox = Hx(1646),
      fx = Hx(25),
      cx = Hx(1407),
      Tx = Hx(139),
      px = Hx(1391),
      hx = Hx(1435),
      Px = Hx(2855);
    const Zx = {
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
      jx = {
        goalRush: "Playing",
        heroesvbrainrots: "Battling",
        hideseek: "Playing",
        bingo: "Playing"
      };
    async function Yx() {
      const xx = (0, ox.c)(),
        {
          verb: Ex,
          title: Hx
        } = await async function(xx) {
          var Ex;
          const Hx = "Playing";
          if ((0, vx.F)(xx)) return {
            verb: Hx,
            title: "Bloxd"
          };
          const Kx = (0, Tx.r)(xx);
          var rx;
          if (null !== Kx) return {
            verb: null !== (rx = jx[xx]) && void 0 !== rx ? rx : Zx[Kx.type],
            title: await (0, px.F)(hx.b.ENGLISH, Kx.title)
          };
          const Bx = await (0, Px.d)(xx);
          return {
            verb: null !== (Ex = Bx && Zx[Bx.gameCategory]) && void 0 !== Ex ? Ex : Hx,
            title: (null === Bx || void 0 === Bx ? void 0 : Bx.name) || "a Custom World"
          }
        }(xx.requestedGameNameWithVariation);
      if ((0, ox.g)(xx)) return {
        primary: `${Ex} in a Discord World`
      };
      const Kx = `${Ex} in ${Hx}`;
      return (0, vx.F)(xx.lobbyName) ? {
        primary: Kx
      } : {
        primary: Kx,
        secondary: `Lobby ${xx.lobbyName}`
      }
    }
    var Sx = Hx(251);
    class dx {
      constructor(xx, Ex, Hx) {
        this.fetchCount = xx, this.subscribeToCount = Ex, this.onChange = Hx, this.count = null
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
    var Gx = Hx(2330);
    class ux {
      constructor(xx) {
        this.discordSdk = xx
      }
      async getSkus() {
        const {
          skus: xx
        } = await (0, Gx.d)("getSkus", this.discordSdk.commands.getSkus()), Ex = hx.c.get().getCurrentLanguageCode();
        return xx.map((xx => {
          let {
            id: Hx,
            price: rx
          } = xx;
          return {
            id: Hx,
            displayPrice: Kx.k.formatPrice(rx, Ex)
          }
        }))
      }
      async getEntitlements() {
        return (await (0, Gx.d)("getEntitlements", this.discordSdk.commands.getEntitlements())).entitlements
      }
      startPurchase(xx) {
        return (0, Gx.d)("startPurchase", this.discordSdk.commands.startPurchase({
          sku_id: xx
        }))
      }
      async onEntitlementCreated(xx) {
        const Ex = Ex => {
          let {
            entitlement: Hx
          } = Ex;
          xx(Hx)
        };
        return await (0, Gx.d)("subscribe", this.discordSdk.subscribe("ENTITLEMENT_CREATE", Ex)), () => {
          (0, Gx.d)("unsubscribe", this.discordSdk.unsubscribe("ENTITLEMENT_CREATE", Ex)).catch((xx => {
            console.error("Billing: unsubscribing from Discord's ENTITLEMENT_CREATE failed:", xx)
          }))
        }
      }
    }
    var ax = function(xx) {
        return xx.APPLICATION_COMMANDS = "applications.commands", xx.IDENTIFY = "identify", xx.GUILDS = "guilds", xx.READ_DM_CHANNELS = "dm_channels.read", xx.WRITE_ACTIVITIES = "rpc.activities.write", xx
      }(ax || {}),
      Rx = function(xx) {
        return xx[xx.PLAYING = 0] = "PLAYING", xx
      }(Rx || {});
    class tx {
      constructor(xx) {
        this.discordSdk = xx, this.guildNameCache = {}, this.startTime = Date.now(), this.cachedAccessToken = null, this.activityUpdateId = 0, this.authenticatedAccessToken = null, this.presence = null, this.participants = new dx((async () => {
          const {
            participants: xx
          } = await (0, Gx.d)("getActivityInstanceConnectedParticipants", this.discordSdk.commands.getActivityInstanceConnectedParticipants());
          return xx.length
        }), (xx => (0, Gx.d)("subscribe", this.discordSdk.subscribe("ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE", (Ex => {
          let {
            participants: Hx
          } = Ex;
          xx(Hx.length)
        })))), (() => {
          null !== this.presence && null !== this.presence.partyCap && this.sendPresence()
        })), this.store = void 0, this.store = new ux(xx)
      }
      static async setup() {
        console.log("Setting up Discord SDK with client id", cx.b.discordClientID);
        const xx = new Kx.d(cx.b.discordClientID, {
          disableConsoleLogOverride: !0
        });
        let Ex = !1;
        setTimeout((() => {
          Ex || (console.warn("Discord SDK took too long to initialize"), (0, Bx.reloadBloxd)())
        }), 15e3), await xx.ready(), Ex = !0;
        const Hx = new tx(xx);
        return Hx.isMobilePlatform() ? (Hx.applyDiscordSafeAreaNotch(), window.addEventListener("resize", (() => {
          Hx.applyDiscordSafeAreaNotch()
        }))) : await Hx.encourageHardwareAcceleration(), Hx
      }
      async encourageHardwareAcceleration() {
        try {
          const {
            enabled: xx
          } = await (0, Gx.d)("encourageHardwareAcceleration", this.discordSdk.commands.encourageHardwareAcceleration());
          xx || console.warn("Hardware acceleration not enabled in the Discord client")
        } catch (xx) {
          console.error("Failed to encourage hardware acceleration in the Discord client", xx)
        }
      }
      async updateActivityDescription(xx) {
        const Ex = ++this.activityUpdateId,
          {
            primary: Hx,
            secondary: Kx
          } = "homePage" === xx ? {
            primary: "Chilling in the Main Menu",
            secondary: void 0
          } : await Yx();
        var rx, vx;
        Ex === this.activityUpdateId && (this.presence = {
          details: Hx,
          state: Kx,
          partyCap: (rx = "homePage" === xx, vx = (0, ox.g)((0, ox.c)()), rx || vx ? Sx.d : null)
        }, await this.sendPresence())
      }
      async sendPresence() {
        if (null === this.authenticatedAccessToken || null === this.presence) return;
        const {
          details: xx,
          state: Ex,
          partyCap: Hx
        } = this.presence, Kx = (rx = this.participants.getCount(), vx = Hx, null === rx || null === vx ? null : [Math.min(rx, vx), vx]);
        var rx, vx;
        await (0, Gx.d)("setActivity", this.discordSdk.commands.setActivity({
          activity: {
            type: Rx.PLAYING,
            details: xx,
            state: Ex,
            assets: {
              large_image: "icon",
              large_text: xx
            },
            timestamps: {
              start: this.startTime
            },
            party: null === Kx ? void 0 : {
              size: Kx
            }
          }
        })).catch((Ex => {
          console.error(`Failed to update Discord activity rich presence with description="${xx}":`, Ex)
        }))
      }
      async invite(xx, Ex) {
        try {
          return await (0, Gx.d)("openInviteDialog", this.discordSdk.commands.openInviteDialog()), "dialog"
        } catch (Kx) {
          console.log("Discord's invite dialog didn't open, so sharing a link instead:", Kx)
        }
        const {
          success: Hx
        } = await (0, Gx.d)("shareLink", this.discordSdk.commands.shareLink({
          message: Ex,
          custom_id: null !== xx && void 0 !== xx ? xx : void 0
        }));
        return Hx ? "share_link" : "share_link_closed"
      }
      getLaunchCustomId() {
        return this.discordSdk.customId
      }
      getCurrentChannelType() {
        const {
          channelId: xx,
          guildId: Ex
        } = this.getCurrentChannelAndGuild();
        return null !== Ex ? rx.e.GUILD : null !== xx ? rx.e.DM : null
      }
      getRequiredScopeForCurrentChannel() {
        const xx = this.getCurrentChannelType(),
          Ex = [ax.APPLICATION_COMMANDS, ax.IDENTIFY, ax.GUILDS, ax.WRITE_ACTIVITIES];
        switch (xx) {
          case rx.e.DM:
          case rx.e.GUILD:
            return [...Ex];
          default:
            throw new Error(`Unknown Discord channel type: ${xx}`)
        }
      }
      getCurrentChannelAndGuild() {
        const {
          channelId: xx,
          guildId: Ex
        } = this.discordSdk;
        return {
          channelId: null !== xx && void 0 !== xx ? xx : null,
          guildId: null !== Ex && void 0 !== Ex ? Ex : null
        }
      }
      async askDiscordUserForAuthorization() {
        const xx = this.getRequiredScopeForCurrentChannel(),
          {
            code: Ex
          } = await (0, Gx.d)("authorize", this.discordSdk.commands.authorize({
            client_id: cx.b.discordClientID,
            response_type: "code",
            state: "",
            prompt: "none",
            scope: xx
          }));
        return Ex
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
      registerGuild(xx, Ex) {
        this.guildNameCache[xx] = Ex
      }
      async authenticate(xx) {
        await (0, Gx.d)("authenticate", this.discordSdk.commands.authenticate({
          access_token: xx
        }));
        const Ex = null === this.authenticatedAccessToken;
        this.authenticatedAccessToken = xx, Ex && this.participants.start().then((() => this.sendPresence()))
      }
      async getUserLocale() {
        try {
          const {
            locale: xx
          } = await (0, Gx.d)("userSettingsGetLocale", this.discordSdk.commands.userSettingsGetLocale());
          return xx
        } catch (xx) {
          return console.error("Failed to get user locale from Discord:", xx), null
        }
      }
      async getChannelName(xx) {
        return (0, Gx.d)("getChannel", this.discordSdk.commands.getChannel({
          channel_id: xx
        })).then((xx => xx.name)).catch((() => "Your Current Discord Chat"))
      }
      async getDiscordContextFromChannelId(xx) {
        const Ex = await this.getChannelName(xx);
        return rx.l.from({
          type: rx.e.DM,
          channelId: xx,
          channelName: Ex
        })
      }
      getDiscordContextFromGuildId(xx) {
        const Ex = this.guildNameCache[xx];
        return (0, vx.F)(Ex) ? null : rx.h.from({
          type: rx.e.GUILD,
          guildId: xx,
          guildName: Ex
        })
      }
      async getCurrentDiscordContext() {
        const {
          channelId: xx,
          guildId: Ex
        } = this.getCurrentChannelAndGuild();
        return null !== Ex ? this.getDiscordContextFromGuildId(Ex) : null !== xx ? this.getDiscordContextFromChannelId(xx) : null
      }
      async openExternalLink(xx) {
        await (0, Gx.d)("openExternalLink", this.discordSdk.commands.openExternalLink({
          url: xx
        }))
      }
      exit(xx) {
        console.log("Exiting Discord Activity:", xx), this.discordSdk.close(Kx.m.CLOSE_NORMAL, xx)
      }
      isMobilePlatform() {
        return this.discordSdk.platform === Kx.h.MOBILE
      }
      applyDiscordSafeAreaNotch() {
        const xx = getComputedStyle(document.documentElement),
          Ex = (Ex, Hx) => {
            const Kx = parseFloat(xx.getPropertyValue(`--discord-safe-area-inset-${Ex}`));
            return isNaN(Kx) || 0 === Hx ? 0 : Kx / Hx * 100
          };
        fx.d.set({
          notchSize: {
            top: Ex("top", window.innerHeight),
            right: Math.max(Ex("right", window.innerWidth), 7),
            bottom: 0,
            left: Ex("left", window.innerWidth)
          }
        })
      }
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);