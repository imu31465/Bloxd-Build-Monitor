export const id = 181;
export const ids = [181];
export const modules = {
  8958: (rr, Wr, or) => {
    or.r(Wr), or.d(Wr, {
      BloxdDiscordActivitySdk: () => Qr
    });
    var mr = or(8960),
      xr = or(405),
      Vr = or(699),
      Zr = or(2083),
      dr = or(1587),
      Rr = or(20),
      gr = or(1345),
      Xr = or(125),
      nr = or(1329),
      Sr = or(1383),
      Er = or(2735);
    const Br = {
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
      Nr = {
        goalRush: "Playing",
        heroesvbrainrots: "Battling",
        hideseek: "Playing",
        bingo: "Playing"
      };
    async function Ur() {
      const rr = (0, dr.c)(),
        {
          verb: Wr,
          title: or
        } = await async function(rr) {
          var Wr;
          const or = "Playing";
          if ((0, Vr.E)(rr)) return {
            verb: or,
            title: "Bloxd"
          };
          const mr = (0, Xr.k)(rr);
          var xr;
          if (null !== mr) return {
            verb: null !== (xr = Nr[rr]) && void 0 !== xr ? xr : Br[mr.type],
            title: await (0, nr.t)(Sr.d.ENGLISH, mr.title)
          };
          const Zr = await (0, Er.e)(rr);
          return {
            verb: null !== (Wr = Zr && Br[Zr.gameCategory]) && void 0 !== Wr ? Wr : or,
            title: (null === Zr || void 0 === Zr ? void 0 : Zr.name) || "a Custom World"
          }
        }(rr.requestedGameNameWithVariation);
      if ((0, dr.j)(rr)) return {
        primary: `${Wr} in a Discord World`
      };
      const mr = `${Wr} in ${or}`;
      return (0, Vr.E)(rr.lobbyName) ? {
        primary: mr
      } : {
        primary: mr,
        secondary: `Lobby ${rr.lobbyName}`
      }
    }
    var zr = or(260);
    class Dr {
      constructor(rr, Wr, or) {
        this.fetchCount = rr, this.subscribeToCount = Wr, this.onChange = or, this.count = null
      }
      async start() {
        this.subscribeToCount((rr => {
          this.set(rr)
        })).catch((rr => {
          console.error("Failed to follow the Discord Activity's participants:", rr)
        }));
        try {
          const rr = await this.fetchCount();
          null === this.count && (this.count = rr)
        } catch (rr) {
          console.error("Failed to get the Discord Activity's participants:", rr)
        }
      }
      getCount() {
        return this.count
      }
      set(rr) {
        rr !== this.count && (this.count = rr, this.onChange())
      }
    }
    var pr = or(2220);
    class Kr {
      constructor(rr) {
        this.discordSdk = rr
      }
      async getSkus() {
        const {
          skus: rr
        } = await (0, pr.g)("getSkus", this.discordSdk.commands.getSkus()), Wr = Sr.h.get().getCurrentLanguageCode();
        return rr.map((rr => {
          let {
            id: or,
            price: xr
          } = rr;
          return {
            id: or,
            displayPrice: mr.h.formatPrice(xr, Wr)
          }
        }))
      }
      async getEntitlements() {
        return (await (0, pr.g)("getEntitlements", this.discordSdk.commands.getEntitlements())).entitlements
      }
      startPurchase(rr) {
        return (0, pr.g)("startPurchase", this.discordSdk.commands.startPurchase({
          sku_id: rr
        }))
      }
      async onEntitlementCreated(rr) {
        const Wr = Wr => {
          let {
            entitlement: or
          } = Wr;
          rr(or)
        };
        return await (0, pr.g)("subscribe", this.discordSdk.subscribe("ENTITLEMENT_CREATE", Wr)), () => {
          (0, pr.g)("unsubscribe", this.discordSdk.unsubscribe("ENTITLEMENT_CREATE", Wr)).catch((rr => {
            console.error("Billing: unsubscribing from Discord's ENTITLEMENT_CREATE failed:", rr)
          }))
        }
      }
    }
    var Lr = function(rr) {
        return rr.APPLICATION_COMMANDS = "applications.commands", rr.IDENTIFY = "identify", rr.GUILDS = "guilds", rr.READ_DM_CHANNELS = "dm_channels.read", rr.WRITE_ACTIVITIES = "rpc.activities.write", rr
      }(Lr || {}),
      lr = function(rr) {
        return rr[rr.PLAYING = 0] = "PLAYING", rr
      }(lr || {});
    class Qr {
      constructor(rr) {
        this.discordSdk = rr, this.guildNameCache = {}, this.startTime = Date.now(), this.cachedAccessToken = null, this.activityUpdateId = 0, this.authenticatedAccessToken = null, this.presence = null, this.participants = new Dr((async () => {
          const {
            participants: rr
          } = await (0, pr.g)("getActivityInstanceConnectedParticipants", this.discordSdk.commands.getActivityInstanceConnectedParticipants());
          return rr.length
        }), (rr => (0, pr.g)("subscribe", this.discordSdk.subscribe("ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE", (Wr => {
          let {
            participants: or
          } = Wr;
          rr(or.length)
        })))), (() => {
          null !== this.presence && null !== this.presence.partyCap && this.sendPresence()
        })), this.store = void 0, this.store = new Kr(rr)
      }
      static async setup() {
        console.log("Setting up Discord SDK with client id", gr.c.discordClientID);
        const rr = new mr.b(gr.c.discordClientID, {
          disableConsoleLogOverride: !0
        });
        let Wr = !1;
        setTimeout((() => {
          Wr || (console.warn("Discord SDK took too long to initialize"), (0, Zr.reloadBloxd)())
        }), 15e3), await rr.ready(), Wr = !0;
        const or = new Qr(rr);
        return or.isMobilePlatform() ? (or.applyDiscordSafeAreaNotch(), window.addEventListener("resize", (() => {
          or.applyDiscordSafeAreaNotch()
        }))) : await or.encourageHardwareAcceleration(), or
      }
      async encourageHardwareAcceleration() {
        try {
          const {
            enabled: rr
          } = await (0, pr.g)("encourageHardwareAcceleration", this.discordSdk.commands.encourageHardwareAcceleration());
          rr || console.warn("Hardware acceleration not enabled in the Discord client")
        } catch (rr) {
          console.error("Failed to encourage hardware acceleration in the Discord client", rr)
        }
      }
      async updateActivityDescription(rr) {
        const Wr = ++this.activityUpdateId,
          {
            primary: or,
            secondary: mr
          } = "homePage" === rr ? {
            primary: "Chilling in the Main Menu",
            secondary: void 0
          } : await Ur();
        var xr, Vr;
        Wr === this.activityUpdateId && (this.presence = {
          details: or,
          state: mr,
          partyCap: (xr = "homePage" === rr, Vr = (0, dr.j)((0, dr.c)()), xr || Vr ? zr.e : null)
        }, await this.sendPresence())
      }
      async sendPresence() {
        if (null === this.authenticatedAccessToken || null === this.presence) return;
        const {
          details: rr,
          state: Wr,
          partyCap: or
        } = this.presence, mr = (xr = this.participants.getCount(), Vr = or, null === xr || null === Vr ? null : [Math.min(xr, Vr), Vr]);
        var xr, Vr;
        await (0, pr.g)("setActivity", this.discordSdk.commands.setActivity({
          activity: {
            type: lr.PLAYING,
            details: rr,
            state: Wr,
            assets: {
              large_image: "icon",
              large_text: rr
            },
            timestamps: {
              start: this.startTime
            },
            party: null === mr ? void 0 : {
              size: mr
            }
          }
        })).catch((Wr => {
          console.error(`Failed to update Discord activity rich presence with description="${rr}":`, Wr)
        }))
      }
      async invite(rr, Wr) {
        try {
          return await (0, pr.g)("openInviteDialog", this.discordSdk.commands.openInviteDialog()), "dialog"
        } catch (mr) {
          console.log("Discord's invite dialog didn't open, so sharing a link instead:", mr)
        }
        const {
          success: or
        } = await (0, pr.g)("shareLink", this.discordSdk.commands.shareLink({
          message: Wr,
          custom_id: null !== rr && void 0 !== rr ? rr : void 0
        }));
        return or ? "share_link" : "share_link_closed"
      }
      getLaunchCustomId() {
        return this.discordSdk.customId
      }
      getCurrentChannelType() {
        const {
          channelId: rr,
          guildId: Wr
        } = this.getCurrentChannelAndGuild();
        return null !== Wr ? xr.e.GUILD : null !== rr ? xr.e.DM : null
      }
      getRequiredScopeForCurrentChannel() {
        const rr = this.getCurrentChannelType(),
          Wr = [Lr.APPLICATION_COMMANDS, Lr.IDENTIFY, Lr.GUILDS, Lr.WRITE_ACTIVITIES];
        switch (rr) {
          case xr.e.DM:
          case xr.e.GUILD:
            return [...Wr];
          default:
            throw new Error(`Unknown Discord channel type: ${rr}`)
        }
      }
      getCurrentChannelAndGuild() {
        const {
          channelId: rr,
          guildId: Wr
        } = this.discordSdk;
        return {
          channelId: null !== rr && void 0 !== rr ? rr : null,
          guildId: null !== Wr && void 0 !== Wr ? Wr : null
        }
      }
      async askDiscordUserForAuthorization() {
        const rr = this.getRequiredScopeForCurrentChannel(),
          {
            code: Wr
          } = await (0, pr.g)("authorize", this.discordSdk.commands.authorize({
            client_id: gr.c.discordClientID,
            response_type: "code",
            state: "",
            prompt: "none",
            scope: rr
          }));
        return Wr
      }
      getCachedAccessToken() {
        return this.cachedAccessToken
      }
      setCachedAccessToken(rr) {
        this.cachedAccessToken = rr
      }
      isAuthenticatedWith(rr) {
        return this.authenticatedAccessToken === rr
      }
      registerGuild(rr, Wr) {
        this.guildNameCache[rr] = Wr
      }
      async authenticate(rr) {
        await (0, pr.g)("authenticate", this.discordSdk.commands.authenticate({
          access_token: rr
        }));
        const Wr = null === this.authenticatedAccessToken;
        this.authenticatedAccessToken = rr, Wr && this.participants.start().then((() => this.sendPresence()))
      }
      async getUserLocale() {
        try {
          const {
            locale: rr
          } = await (0, pr.g)("userSettingsGetLocale", this.discordSdk.commands.userSettingsGetLocale());
          return rr
        } catch (rr) {
          return console.error("Failed to get user locale from Discord:", rr), null
        }
      }
      async getChannelName(rr) {
        return (0, pr.g)("getChannel", this.discordSdk.commands.getChannel({
          channel_id: rr
        })).then((rr => rr.name)).catch((() => "Your Current Discord Chat"))
      }
      async getDiscordContextFromChannelId(rr) {
        const Wr = await this.getChannelName(rr);
        return xr.l.from({
          type: xr.e.DM,
          channelId: rr,
          channelName: Wr
        })
      }
      getDiscordContextFromGuildId(rr) {
        const Wr = this.guildNameCache[rr];
        return (0, Vr.E)(Wr) ? null : xr.i.from({
          type: xr.e.GUILD,
          guildId: rr,
          guildName: Wr
        })
      }
      async getCurrentDiscordContext() {
        const {
          channelId: rr,
          guildId: Wr
        } = this.getCurrentChannelAndGuild();
        return null !== Wr ? this.getDiscordContextFromGuildId(Wr) : null !== rr ? this.getDiscordContextFromChannelId(rr) : null
      }
      async openExternalLink(rr) {
        await (0, pr.g)("openExternalLink", this.discordSdk.commands.openExternalLink({
          url: rr
        }))
      }
      exit(rr) {
        console.log("Exiting Discord Activity:", rr), this.discordSdk.close(mr.i.CLOSE_NORMAL, rr)
      }
      isMobilePlatform() {
        return this.discordSdk.platform === mr.d.MOBILE
      }
      applyDiscordSafeAreaNotch() {
        const rr = getComputedStyle(document.documentElement),
          Wr = (Wr, or) => {
            const mr = parseFloat(rr.getPropertyValue(`--discord-safe-area-inset-${Wr}`));
            return isNaN(mr) || 0 === or ? 0 : mr / or * 100
          };
        Rr.d.set({
          notchSize: {
            top: Wr("top", window.innerHeight),
            right: Math.max(Wr("right", window.innerWidth), 7),
            bottom: 0,
            left: Wr("left", window.innerWidth)
          }
        })
      }
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);