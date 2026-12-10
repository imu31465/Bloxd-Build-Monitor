export const id = 181;
export const ids = [181];
export const modules = {
  8879: (ff, tf, If) => {
    If.r(tf), If.d(tf, {
      BloxdDiscordActivitySdk: () => kf
    });
    var bf = If(8881),
      ef = If(433),
      Lf = If(730),
      nf = If(2142),
      Ef = If(1628),
      af = If(22),
      df = If(1395),
      sf = If(120),
      Df = If(1379),
      zf = If(1431),
      uf = If(2819);
    const Xf = {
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
      of = {
        goalRush: "Playing",
        heroesvbrainrots: "Battling",
        hideseek: "Playing",
        bingo: "Playing"
      };
    async function Cf() {
      const ff = (0, Ef.c)(),
        {
          verb: tf,
          title: If
        } = await async function(ff) {
          var tf;
          const If = "Playing";
          if ((0, Lf.D)(ff)) return {
            verb: If,
            title: "Bloxd"
          };
          const bf = (0, sf.p)(ff);
          var ef;
          if (null !== bf) return {
            verb: null !== (ef = of [ff]) && void 0 !== ef ? ef : Xf[bf.type],
            title: await (0, Df.z)(zf.d.ENGLISH, bf.title)
          };
          const nf = await (0, uf.d)(ff);
          return {
            verb: null !== (tf = nf && Xf[nf.gameCategory]) && void 0 !== tf ? tf : If,
            title: (null === nf || void 0 === nf ? void 0 : nf.name) || "a Custom World"
          }
        }(ff.requestedGameNameWithVariation);
      if ((0, Ef.i)(ff)) return {
        primary: `${tf} in a Discord World`
      };
      const bf = `${tf} in ${If}`;
      return (0, Lf.D)(ff.lobbyName) ? {
        primary: bf
      } : {
        primary: bf,
        secondary: `Lobby ${ff.lobbyName}`
      }
    }
    var wf = If(254);
    class Uf {
      constructor(ff, tf, If) {
        this.fetchCount = ff, this.subscribeToCount = tf, this.onChange = If, this.count = null
      }
      async start() {
        this.subscribeToCount((ff => {
          this.set(ff)
        })).catch((ff => {
          console.error("Failed to follow the Discord Activity's participants:", ff)
        }));
        try {
          const ff = await this.fetchCount();
          null === this.count && (this.count = ff)
        } catch (ff) {
          console.error("Failed to get the Discord Activity's participants:", ff)
        }
      }
      getCount() {
        return this.count
      }
      set(ff) {
        ff !== this.count && (this.count = ff, this.onChange())
      }
    }
    var Jf = If(2313);
    class rf {
      constructor(ff) {
        this.discordSdk = ff
      }
      async getSkus() {
        const {
          skus: ff
        } = await (0, Jf.d)("getSkus", this.discordSdk.commands.getSkus()), tf = zf.f.get().getCurrentLanguageCode();
        return ff.map((ff => {
          let {
            id: If,
            price: ef
          } = ff;
          return {
            id: If,
            displayPrice: bf.h.formatPrice(ef, tf)
          }
        }))
      }
      async getEntitlements() {
        return (await (0, Jf.d)("getEntitlements", this.discordSdk.commands.getEntitlements())).entitlements
      }
      startPurchase(ff) {
        return (0, Jf.d)("startPurchase", this.discordSdk.commands.startPurchase({
          sku_id: ff
        }))
      }
      async onEntitlementCreated(ff) {
        const tf = tf => {
          let {
            entitlement: If
          } = tf;
          ff(If)
        };
        return await (0, Jf.d)("subscribe", this.discordSdk.subscribe("ENTITLEMENT_CREATE", tf)), () => {
          (0, Jf.d)("unsubscribe", this.discordSdk.unsubscribe("ENTITLEMENT_CREATE", tf)).catch((ff => {
            console.error("Billing: unsubscribing from Discord's ENTITLEMENT_CREATE failed:", ff)
          }))
        }
      }
    }
    var Tf = function(ff) {
        return ff.APPLICATION_COMMANDS = "applications.commands", ff.IDENTIFY = "identify", ff.GUILDS = "guilds", ff.READ_DM_CHANNELS = "dm_channels.read", ff.WRITE_ACTIVITIES = "rpc.activities.write", ff
      }(Tf || {}),
      Of = function(ff) {
        return ff[ff.PLAYING = 0] = "PLAYING", ff
      }(Of || {});
    class kf {
      constructor(ff) {
        this.discordSdk = ff, this.guildNameCache = {}, this.startTime = Date.now(), this.cachedAccessToken = null, this.activityUpdateId = 0, this.authenticatedAccessToken = null, this.presence = null, this.participants = new Uf((async () => {
          const {
            participants: ff
          } = await (0, Jf.d)("getActivityInstanceConnectedParticipants", this.discordSdk.commands.getActivityInstanceConnectedParticipants());
          return ff.length
        }), (ff => (0, Jf.d)("subscribe", this.discordSdk.subscribe("ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE", (tf => {
          let {
            participants: If
          } = tf;
          ff(If.length)
        })))), (() => {
          null !== this.presence && null !== this.presence.partyCap && this.sendPresence()
        })), this.store = void 0, this.store = new rf(ff)
      }
      static async setup() {
        console.log("Setting up Discord SDK with client id", df.e.discordClientID);
        const ff = new bf.b(df.e.discordClientID, {
          disableConsoleLogOverride: !0
        });
        let tf = !1;
        setTimeout((() => {
          tf || (console.warn("Discord SDK took too long to initialize"), (0, nf.reloadBloxd)())
        }), 15e3), await ff.ready(), tf = !0;
        const If = new kf(ff);
        return If.isMobilePlatform() ? (If.applyDiscordSafeAreaNotch(), window.addEventListener("resize", (() => {
          If.applyDiscordSafeAreaNotch()
        }))) : await If.encourageHardwareAcceleration(), If
      }
      async encourageHardwareAcceleration() {
        try {
          const {
            enabled: ff
          } = await (0, Jf.d)("encourageHardwareAcceleration", this.discordSdk.commands.encourageHardwareAcceleration());
          ff || console.warn("Hardware acceleration not enabled in the Discord client")
        } catch (ff) {
          console.error("Failed to encourage hardware acceleration in the Discord client", ff)
        }
      }
      async updateActivityDescription(ff) {
        const tf = ++this.activityUpdateId,
          {
            primary: If,
            secondary: bf
          } = "homePage" === ff ? {
            primary: "Chilling in the Main Menu",
            secondary: void 0
          } : await Cf();
        var ef, Lf;
        tf === this.activityUpdateId && (this.presence = {
          details: If,
          state: bf,
          partyCap: (ef = "homePage" === ff, Lf = (0, Ef.i)((0, Ef.c)()), ef || Lf ? wf.e : null)
        }, await this.sendPresence())
      }
      async sendPresence() {
        if (null === this.authenticatedAccessToken || null === this.presence) return;
        const {
          details: ff,
          state: tf,
          partyCap: If
        } = this.presence, bf = (ef = this.participants.getCount(), Lf = If, null === ef || null === Lf ? null : [Math.min(ef, Lf), Lf]);
        var ef, Lf;
        await (0, Jf.d)("setActivity", this.discordSdk.commands.setActivity({
          activity: {
            type: Of.PLAYING,
            details: ff,
            state: tf,
            assets: {
              large_image: "icon",
              large_text: ff
            },
            timestamps: {
              start: this.startTime
            },
            party: null === bf ? void 0 : {
              size: bf
            }
          }
        })).catch((tf => {
          console.error(`Failed to update Discord activity rich presence with description="${ff}":`, tf)
        }))
      }
      async invite(ff, tf) {
        try {
          return await (0, Jf.d)("openInviteDialog", this.discordSdk.commands.openInviteDialog()), "dialog"
        } catch (bf) {
          console.log("Discord's invite dialog didn't open, so sharing a link instead:", bf)
        }
        const {
          success: If
        } = await (0, Jf.d)("shareLink", this.discordSdk.commands.shareLink({
          message: tf,
          custom_id: null !== ff && void 0 !== ff ? ff : void 0
        }));
        return If ? "share_link" : "share_link_closed"
      }
      getLaunchCustomId() {
        return this.discordSdk.customId
      }
      getCurrentChannelType() {
        const {
          channelId: ff,
          guildId: tf
        } = this.getCurrentChannelAndGuild();
        return null !== tf ? ef.c.GUILD : null !== ff ? ef.c.DM : null
      }
      getRequiredScopeForCurrentChannel() {
        const ff = this.getCurrentChannelType(),
          tf = [Tf.APPLICATION_COMMANDS, Tf.IDENTIFY, Tf.GUILDS, Tf.WRITE_ACTIVITIES];
        switch (ff) {
          case ef.c.DM:
          case ef.c.GUILD:
            return [...tf];
          default:
            throw new Error(`Unknown Discord channel type: ${ff}`)
        }
      }
      getCurrentChannelAndGuild() {
        const {
          channelId: ff,
          guildId: tf
        } = this.discordSdk;
        return {
          channelId: null !== ff && void 0 !== ff ? ff : null,
          guildId: null !== tf && void 0 !== tf ? tf : null
        }
      }
      async askDiscordUserForAuthorization() {
        const ff = this.getRequiredScopeForCurrentChannel(),
          {
            code: tf
          } = await (0, Jf.d)("authorize", this.discordSdk.commands.authorize({
            client_id: df.e.discordClientID,
            response_type: "code",
            state: "",
            prompt: "none",
            scope: ff
          }));
        return tf
      }
      getCachedAccessToken() {
        return this.cachedAccessToken
      }
      setCachedAccessToken(ff) {
        this.cachedAccessToken = ff
      }
      isAuthenticatedWith(ff) {
        return this.authenticatedAccessToken === ff
      }
      registerGuild(ff, tf) {
        this.guildNameCache[ff] = tf
      }
      async authenticate(ff) {
        await (0, Jf.d)("authenticate", this.discordSdk.commands.authenticate({
          access_token: ff
        }));
        const tf = null === this.authenticatedAccessToken;
        this.authenticatedAccessToken = ff, tf && this.participants.start().then((() => this.sendPresence()))
      }
      async getUserLocale() {
        try {
          const {
            locale: ff
          } = await (0, Jf.d)("userSettingsGetLocale", this.discordSdk.commands.userSettingsGetLocale());
          return ff
        } catch (ff) {
          return console.error("Failed to get user locale from Discord:", ff), null
        }
      }
      async getChannelName(ff) {
        return (0, Jf.d)("getChannel", this.discordSdk.commands.getChannel({
          channel_id: ff
        })).then((ff => ff.name)).catch((() => "Your Current Discord Chat"))
      }
      async getDiscordContextFromChannelId(ff) {
        const tf = await this.getChannelName(ff);
        return ef.g.from({
          type: ef.c.DM,
          channelId: ff,
          channelName: tf
        })
      }
      getDiscordContextFromGuildId(ff) {
        const tf = this.guildNameCache[ff];
        return (0, Lf.D)(tf) ? null : ef.e.from({
          type: ef.c.GUILD,
          guildId: ff,
          guildName: tf
        })
      }
      async getCurrentDiscordContext() {
        const {
          channelId: ff,
          guildId: tf
        } = this.getCurrentChannelAndGuild();
        return null !== tf ? this.getDiscordContextFromGuildId(tf) : null !== ff ? this.getDiscordContextFromChannelId(ff) : null
      }
      async openExternalLink(ff) {
        await (0, Jf.d)("openExternalLink", this.discordSdk.commands.openExternalLink({
          url: ff
        }))
      }
      exit(ff) {
        console.log("Exiting Discord Activity:", ff), this.discordSdk.close(bf.j.CLOSE_NORMAL, ff)
      }
      isMobilePlatform() {
        return this.discordSdk.platform === bf.d.MOBILE
      }
      applyDiscordSafeAreaNotch() {
        const ff = getComputedStyle(document.documentElement),
          tf = (tf, If) => {
            const bf = parseFloat(ff.getPropertyValue(`--discord-safe-area-inset-${tf}`));
            return isNaN(bf) || 0 === If ? 0 : bf / If * 100
          };
        af.c.set({
          notchSize: {
            top: tf("top", window.innerHeight),
            right: Math.max(tf("right", window.innerWidth), 7),
            bottom: 0,
            left: tf("left", window.innerWidth)
          }
        })
      }
    }
  }
};
Object.freeze(modules);
for (const ff in modules) Object.freeze(modules[ff]);