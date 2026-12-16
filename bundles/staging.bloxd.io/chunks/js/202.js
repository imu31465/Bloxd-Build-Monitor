export const id = 202;
export const ids = [202];
export const modules = {
  9773: (ww, Pw, Uw) => {
    Uw.r(Pw), Uw.d(Pw, {
      BloxdDiscordActivitySdk: () => lw
    });
    var Fw = Uw(9777),
      Dw = Uw(457),
      uw = Uw(797),
      jw = Uw(2360),
      pw = Uw(1784),
      ow = Uw(18),
      Lw = Uw(1541),
      Kw = Uw(157),
      tw = Uw(1527),
      ew = Uw(1577),
      Qw = Uw(3111);
    const hw = {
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
      Ew = {
        goalRush: "Playing",
        heroesvbrainrots: "Battling",
        hideseek: "Playing",
        bingo: "Playing"
      };
    async function Zw() {
      const ww = (0, pw.e)(),
        {
          verb: Pw,
          title: Uw
        } = await async function(ww) {
          var Pw;
          const Uw = "Playing";
          if ((0, uw.C)(ww)) return {
            verb: Uw,
            title: "Bloxd"
          };
          const Fw = (0, Kw.l)(ww);
          var Dw;
          if (null !== Fw) return {
            verb: null !== (Dw = Ew[ww]) && void 0 !== Dw ? Dw : hw[Fw.type],
            title: await (0, tw.B)(ew.e.ENGLISH, Fw.title)
          };
          const jw = await (0, Qw.i)(ww);
          return {
            verb: null !== (Pw = jw && hw[jw.gameCategory]) && void 0 !== Pw ? Pw : Uw,
            title: (null === jw || void 0 === jw ? void 0 : jw.name) || "a Custom World"
          }
        }(ww.requestedGameNameWithVariation);
      if ((0, pw.i)(ww)) return {
        primary: `${Pw} in a Discord World`
      };
      const Fw = `${Pw} in ${Uw}`;
      return (0, uw.C)(ww.lobbyName) ? {
        primary: Fw
      } : {
        primary: Fw,
        secondary: `Lobby ${ww.lobbyName}`
      }
    }
    var gw = Uw(293);
    class Ww {
      constructor(ww, Pw, Uw) {
        this.fetchCount = ww, this.subscribeToCount = Pw, this.onChange = Uw, this.count = null
      }
      async start() {
        this.subscribeToCount((ww => {
          this.set(ww)
        })).catch((ww => {
          console.error("Failed to follow the Discord Activity's participants:", ww)
        }));
        try {
          const ww = await this.fetchCount();
          null === this.count && (this.count = ww)
        } catch (ww) {
          console.error("Failed to get the Discord Activity's participants:", ww)
        }
      }
      getCount() {
        return this.count
      }
      set(ww) {
        ww !== this.count && (this.count = ww, this.onChange())
      }
    }
    var nw = Uw(2527);
    class sw {
      constructor(ww) {
        this.discordSdk = ww
      }
      async getSkus() {
        const {
          skus: ww
        } = await (0, nw.e)("getSkus", this.discordSdk.commands.getSkus()), Pw = ew.i.get().getCurrentLanguageCode();
        return ww.map((ww => {
          let {
            id: Uw,
            price: Dw
          } = ww;
          return {
            id: Uw,
            displayPrice: Fw.j.formatPrice(Dw, Pw)
          }
        }))
      }
      async getEntitlements() {
        return (await (0, nw.e)("getEntitlements", this.discordSdk.commands.getEntitlements())).entitlements
      }
      startPurchase(ww) {
        return (0, nw.e)("startPurchase", this.discordSdk.commands.startPurchase({
          sku_id: ww
        }))
      }
      async onEntitlementCreated(ww) {
        const Pw = Pw => {
          let {
            entitlement: Uw
          } = Pw;
          ww(Uw)
        };
        return await (0, nw.e)("subscribe", this.discordSdk.subscribe("ENTITLEMENT_CREATE", Pw)), () => {
          (0, nw.e)("unsubscribe", this.discordSdk.unsubscribe("ENTITLEMENT_CREATE", Pw)).catch((ww => {
            console.error("Billing: unsubscribing from Discord's ENTITLEMENT_CREATE failed:", ww)
          }))
        }
      }
    }
    var aw = function(ww) {
        return ww.APPLICATION_COMMANDS = "applications.commands", ww.IDENTIFY = "identify", ww.GUILDS = "guilds", ww.READ_DM_CHANNELS = "dm_channels.read", ww.WRITE_ACTIVITIES = "rpc.activities.write", ww
      }(aw || {}),
      Aw = function(ww) {
        return ww[ww.PLAYING = 0] = "PLAYING", ww
      }(Aw || {});
    class lw {
      constructor(ww) {
        this.discordSdk = ww, this.guildNameCache = {}, this.startTime = Date.now(), this.cachedAccessToken = null, this.activityUpdateId = 0, this.authenticatedAccessToken = null, this.presence = null, this.participants = new Ww((async () => {
          const {
            participants: ww
          } = await (0, nw.e)("getActivityInstanceConnectedParticipants", this.discordSdk.commands.getActivityInstanceConnectedParticipants());
          return ww.length
        }), (ww => (0, nw.e)("subscribe", this.discordSdk.subscribe("ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE", (Pw => {
          let {
            participants: Uw
          } = Pw;
          ww(Uw.length)
        })))), (() => {
          null !== this.presence && null !== this.presence.partyCap && this.sendPresence()
        })), this.store = void 0, this.store = new sw(ww)
      }
      static async setup() {
        console.log("Setting up Discord SDK with client id", Lw.b.discordClientID);
        const ww = new Fw.d(Lw.b.discordClientID, {
          disableConsoleLogOverride: !0
        });
        let Pw = !1;
        setTimeout((() => {
          Pw || (console.warn("Discord SDK took too long to initialize"), (0, jw.reloadBloxd)())
        }), 15e3), await ww.ready(), Pw = !0;
        const Uw = new lw(ww);
        return Uw.isMobilePlatform() ? (Uw.applyDiscordSafeAreaNotch(), window.addEventListener("resize", (() => {
          Uw.applyDiscordSafeAreaNotch()
        }))) : await Uw.encourageHardwareAcceleration(), Uw
      }
      async encourageHardwareAcceleration() {
        try {
          const {
            enabled: ww
          } = await (0, nw.e)("encourageHardwareAcceleration", this.discordSdk.commands.encourageHardwareAcceleration());
          ww || console.warn("Hardware acceleration not enabled in the Discord client")
        } catch (ww) {
          console.error("Failed to encourage hardware acceleration in the Discord client", ww)
        }
      }
      async updateActivityDescription(ww) {
        const Pw = ++this.activityUpdateId,
          {
            primary: Uw,
            secondary: Fw
          } = "homePage" === ww ? {
            primary: "Chilling in the Main Menu",
            secondary: void 0
          } : await Zw();
        var Dw, uw;
        Pw === this.activityUpdateId && (this.presence = {
          details: Uw,
          state: Fw,
          partyCap: (Dw = "homePage" === ww, uw = (0, pw.i)((0, pw.e)()), Dw || uw ? gw.b : null)
        }, await this.sendPresence())
      }
      async sendPresence() {
        if (null === this.authenticatedAccessToken || null === this.presence) return;
        const {
          details: ww,
          state: Pw,
          partyCap: Uw
        } = this.presence, Fw = (Dw = this.participants.getCount(), uw = Uw, null === Dw || null === uw ? null : [Math.min(Dw, uw), uw]);
        var Dw, uw;
        await (0, nw.e)("setActivity", this.discordSdk.commands.setActivity({
          activity: {
            type: Aw.PLAYING,
            details: ww,
            state: Pw,
            assets: {
              large_image: "icon",
              large_text: ww
            },
            timestamps: {
              start: this.startTime
            },
            party: null === Fw ? void 0 : {
              size: Fw
            }
          }
        })).catch((Pw => {
          console.error(`Failed to update Discord activity rich presence with description="${ww}":`, Pw)
        }))
      }
      async invite(ww, Pw) {
        try {
          return await (0, nw.e)("openInviteDialog", this.discordSdk.commands.openInviteDialog()), "dialog"
        } catch (Fw) {
          console.log("Discord's invite dialog didn't open, so sharing a link instead:", Fw)
        }
        const {
          success: Uw
        } = await (0, nw.e)("shareLink", this.discordSdk.commands.shareLink({
          message: Pw,
          custom_id: null !== ww && void 0 !== ww ? ww : void 0
        }));
        return Uw ? "share_link" : "share_link_closed"
      }
      getLaunchCustomId() {
        return this.discordSdk.customId
      }
      getCurrentChannelType() {
        const {
          channelId: ww,
          guildId: Pw
        } = this.getCurrentChannelAndGuild();
        return null !== Pw ? Dw.e.GUILD : null !== ww ? Dw.e.DM : null
      }
      getRequiredScopeForCurrentChannel() {
        const ww = this.getCurrentChannelType(),
          Pw = [aw.APPLICATION_COMMANDS, aw.IDENTIFY, aw.GUILDS, aw.WRITE_ACTIVITIES];
        switch (ww) {
          case Dw.e.DM:
          case Dw.e.GUILD:
            return [...Pw];
          default:
            throw new Error(`Unknown Discord channel type: ${ww}`)
        }
      }
      getCurrentChannelAndGuild() {
        const {
          channelId: ww,
          guildId: Pw
        } = this.discordSdk;
        return {
          channelId: null !== ww && void 0 !== ww ? ww : null,
          guildId: null !== Pw && void 0 !== Pw ? Pw : null
        }
      }
      async askDiscordUserForAuthorization() {
        const ww = this.getRequiredScopeForCurrentChannel(),
          {
            code: Pw
          } = await (0, nw.e)("authorize", this.discordSdk.commands.authorize({
            client_id: Lw.b.discordClientID,
            response_type: "code",
            state: "",
            prompt: "none",
            scope: ww
          }));
        return Pw
      }
      getCachedAccessToken() {
        return this.cachedAccessToken
      }
      setCachedAccessToken(ww) {
        this.cachedAccessToken = ww
      }
      isAuthenticatedWith(ww) {
        return this.authenticatedAccessToken === ww
      }
      registerGuild(ww, Pw) {
        this.guildNameCache[ww] = Pw
      }
      async authenticate(ww) {
        await (0, nw.e)("authenticate", this.discordSdk.commands.authenticate({
          access_token: ww
        }));
        const Pw = null === this.authenticatedAccessToken;
        this.authenticatedAccessToken = ww, Pw && this.participants.start().then((() => this.sendPresence()))
      }
      async getUserLocale() {
        try {
          const {
            locale: ww
          } = await (0, nw.e)("userSettingsGetLocale", this.discordSdk.commands.userSettingsGetLocale());
          return ww
        } catch (ww) {
          return console.error("Failed to get user locale from Discord:", ww), null
        }
      }
      async getChannelName(ww) {
        return (0, nw.e)("getChannel", this.discordSdk.commands.getChannel({
          channel_id: ww
        })).then((ww => ww.name)).catch((() => "Your Current Discord Chat"))
      }
      async getDiscordContextFromChannelId(ww) {
        const Pw = await this.getChannelName(ww);
        return Dw.j.from({
          type: Dw.e.DM,
          channelId: ww,
          channelName: Pw
        })
      }
      getDiscordContextFromGuildId(ww) {
        const Pw = this.guildNameCache[ww];
        return (0, uw.C)(Pw) ? null : Dw.f.from({
          type: Dw.e.GUILD,
          guildId: ww,
          guildName: Pw
        })
      }
      async getCurrentDiscordContext() {
        const {
          channelId: ww,
          guildId: Pw
        } = this.getCurrentChannelAndGuild();
        return null !== Pw ? this.getDiscordContextFromGuildId(Pw) : null !== ww ? this.getDiscordContextFromChannelId(ww) : null
      }
      async openExternalLink(ww) {
        await (0, nw.e)("openExternalLink", this.discordSdk.commands.openExternalLink({
          url: ww
        }))
      }
      exit(ww) {
        console.log("Exiting Discord Activity:", ww), this.discordSdk.close(Fw.k.CLOSE_NORMAL, ww)
      }
      isMobilePlatform() {
        return this.discordSdk.platform === Fw.g.MOBILE
      }
      applyDiscordSafeAreaNotch() {
        const ww = getComputedStyle(document.documentElement),
          Pw = (Pw, Uw) => {
            const Fw = parseFloat(ww.getPropertyValue(`--discord-safe-area-inset-${Pw}`));
            return isNaN(Fw) || 0 === Uw ? 0 : Fw / Uw * 100
          };
        ow.d.set({
          notchSize: {
            top: Pw("top", window.innerHeight),
            right: Math.max(Pw("right", window.innerWidth), 7),
            bottom: 0,
            left: Pw("left", window.innerWidth)
          }
        })
      }
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);