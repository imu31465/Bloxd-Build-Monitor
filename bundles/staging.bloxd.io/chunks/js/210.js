export const id = 210;
export const ids = [210];
export const modules = {
  10249: (kk, Rk, jk) => {
    jk.r(Rk), jk.d(Rk, {
      BloxdDiscordActivitySdk: () => qk
    });
    var rk = jk(10258),
      Yk = jk(454),
      Qk = jk(776),
      wk = jk(2375),
      Tk = jk(1802),
      ck = jk(21),
      yk = jk(1545),
      Uk = jk(147),
      Ak = jk(1528),
      Ck = jk(1583),
      Ek = jk(3109);
    const Gk = {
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
      Lk = {
        goalRush: "Playing",
        heroesvbrainrots: "Battling",
        hideseek: "Playing",
        bingo: "Playing"
      };
    async function Dk() {
      const kk = (0, Tk.e)(),
        {
          verb: Rk,
          title: jk
        } = await async function(kk) {
          var Rk;
          const jk = "Playing";
          if ((0, Qk.B)(kk)) return {
            verb: jk,
            title: "Bloxd"
          };
          const rk = (0, Uk.m)(kk);
          var Yk;
          if (null !== rk) return {
            verb: null !== (Yk = Lk[kk]) && void 0 !== Yk ? Yk : Gk[rk.type],
            title: await (0, Ak.z)(Ck.e.ENGLISH, rk.title)
          };
          const wk = await (0, Ek.g)(kk);
          return {
            verb: null !== (Rk = wk && Gk[wk.gameCategory]) && void 0 !== Rk ? Rk : jk,
            title: (null === wk || void 0 === wk ? void 0 : wk.name) || "a Custom World"
          }
        }(kk.requestedGameNameWithVariation);
      if ((0, Tk.m)(kk)) return {
        primary: `${Rk} in a Discord World`
      };
      const rk = `${Rk} in ${jk}`;
      return (0, Qk.B)(kk.lobbyName) ? {
        primary: rk
      } : {
        primary: rk,
        secondary: `Lobby ${kk.lobbyName}`
      }
    }
    var bk = jk(287);
    class Bk {
      constructor(kk, Rk, jk) {
        this.fetchCount = kk, this.subscribeToCount = Rk, this.onChange = jk, this.count = null
      }
      async start() {
        this.subscribeToCount((kk => {
          this.set(kk)
        })).catch((kk => {
          console.error("Failed to follow the Discord Activity's participants:", kk)
        }));
        try {
          const kk = await this.fetchCount();
          null === this.count && (this.count = kk)
        } catch (kk) {
          console.error("Failed to get the Discord Activity's participants:", kk)
        }
      }
      getCount() {
        return this.count
      }
      set(kk) {
        kk !== this.count && (this.count = kk, this.onChange())
      }
    }
    var Ik = jk(2524);
    class dk {
      constructor(kk) {
        this.discordSdk = kk
      }
      async getSkus() {
        const {
          skus: kk
        } = await (0, Ik.e)("getSkus", this.discordSdk.commands.getSkus()), Rk = Ck.i.get().getCurrentLanguageCode();
        return kk.map((kk => {
          let {
            id: jk,
            price: Yk
          } = kk;
          return {
            id: jk,
            displayPrice: rk.g.formatPrice(Yk, Rk)
          }
        }))
      }
      async getEntitlements() {
        return (await (0, Ik.e)("getEntitlements", this.discordSdk.commands.getEntitlements())).entitlements
      }
      startPurchase(kk) {
        return (0, Ik.e)("startPurchase", this.discordSdk.commands.startPurchase({
          sku_id: kk
        }))
      }
      async onEntitlementCreated(kk) {
        const Rk = Rk => {
          let {
            entitlement: jk
          } = Rk;
          kk(jk)
        };
        return await (0, Ik.e)("subscribe", this.discordSdk.subscribe("ENTITLEMENT_CREATE", Rk)), () => {
          (0, Ik.e)("unsubscribe", this.discordSdk.unsubscribe("ENTITLEMENT_CREATE", Rk)).catch((kk => {
            console.error("Billing: unsubscribing from Discord's ENTITLEMENT_CREATE failed:", kk)
          }))
        }
      }
    }
    var lk = function(kk) {
        return kk.APPLICATION_COMMANDS = "applications.commands", kk.IDENTIFY = "identify", kk.GUILDS = "guilds", kk.READ_DM_CHANNELS = "dm_channels.read", kk.WRITE_ACTIVITIES = "rpc.activities.write", kk
      }(lk || {}),
      Sk = function(kk) {
        return kk[kk.PLAYING = 0] = "PLAYING", kk
      }(Sk || {});
    class qk {
      constructor(kk) {
        this.discordSdk = kk, this.guildNameCache = {}, this.startTime = Date.now(), this.cachedAccessToken = null, this.activityUpdateId = 0, this.authenticatedAccessToken = null, this.presence = null, this.participants = new Bk((async () => {
          const {
            participants: kk
          } = await (0, Ik.e)("getActivityInstanceConnectedParticipants", this.discordSdk.commands.getActivityInstanceConnectedParticipants());
          return kk.length
        }), (kk => (0, Ik.e)("subscribe", this.discordSdk.subscribe("ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE", (Rk => {
          let {
            participants: jk
          } = Rk;
          kk(jk.length)
        })))), (() => {
          null !== this.presence && null !== this.presence.partyCap && this.sendPresence()
        })), this.store = void 0, this.store = new dk(kk)
      }
      static async setup() {
        console.log("Setting up Discord SDK with client id", yk.b.discordClientID);
        const kk = new rk.c(yk.b.discordClientID, {
          disableConsoleLogOverride: !0
        });
        let Rk = !1;
        setTimeout((() => {
          Rk || (console.warn("Discord SDK took too long to initialize"), (0, wk.reloadBloxd)())
        }), 15e3), await kk.ready(), Rk = !0;
        const jk = new qk(kk);
        return jk.isMobilePlatform() ? (jk.applyDiscordSafeAreaNotch(), window.addEventListener("resize", (() => {
          jk.applyDiscordSafeAreaNotch()
        }))) : await jk.encourageHardwareAcceleration(), jk
      }
      async encourageHardwareAcceleration() {
        try {
          const {
            enabled: kk
          } = await (0, Ik.e)("encourageHardwareAcceleration", this.discordSdk.commands.encourageHardwareAcceleration());
          kk || console.warn("Hardware acceleration not enabled in the Discord client")
        } catch (kk) {
          console.error("Failed to encourage hardware acceleration in the Discord client", kk)
        }
      }
      async updateActivityDescription(kk) {
        const Rk = ++this.activityUpdateId,
          {
            primary: jk,
            secondary: rk
          } = "homePage" === kk ? {
            primary: "Chilling in the Main Menu",
            secondary: void 0
          } : await Dk();
        var Yk, Qk;
        Rk === this.activityUpdateId && (this.presence = {
          details: jk,
          state: rk,
          partyCap: (Yk = "homePage" === kk, Qk = (0, Tk.m)((0, Tk.e)()), Yk || Qk ? bk.d : null)
        }, await this.sendPresence())
      }
      async sendPresence() {
        if (null === this.authenticatedAccessToken || null === this.presence) return;
        const {
          details: kk,
          state: Rk,
          partyCap: jk
        } = this.presence, rk = (Yk = this.participants.getCount(), Qk = jk, null === Yk || null === Qk ? null : [Math.min(Yk, Qk), Qk]);
        var Yk, Qk;
        await (0, Ik.e)("setActivity", this.discordSdk.commands.setActivity({
          activity: {
            type: Sk.PLAYING,
            details: kk,
            state: Rk,
            assets: {
              large_image: "icon",
              large_text: kk
            },
            timestamps: {
              start: this.startTime
            },
            party: null === rk ? void 0 : {
              size: rk
            }
          }
        })).catch((Rk => {
          console.error(`Failed to update Discord activity rich presence with description="${kk}":`, Rk)
        }))
      }
      async invite(kk, Rk) {
        try {
          return await (0, Ik.e)("openInviteDialog", this.discordSdk.commands.openInviteDialog()), "dialog"
        } catch (rk) {
          console.log("Discord's invite dialog didn't open, so sharing a link instead:", rk)
        }
        const {
          success: jk
        } = await (0, Ik.e)("shareLink", this.discordSdk.commands.shareLink({
          message: Rk,
          custom_id: null !== kk && void 0 !== kk ? kk : void 0
        }));
        return jk ? "share_link" : "share_link_closed"
      }
      getLaunchCustomId() {
        return this.discordSdk.customId
      }
      getCurrentChannelType() {
        const {
          channelId: kk,
          guildId: Rk
        } = this.getCurrentChannelAndGuild();
        return null !== Rk ? Yk.e.GUILD : null !== kk ? Yk.e.DM : null
      }
      getRequiredScopeForCurrentChannel() {
        const kk = this.getCurrentChannelType(),
          Rk = [lk.APPLICATION_COMMANDS, lk.IDENTIFY, lk.GUILDS, lk.WRITE_ACTIVITIES];
        switch (kk) {
          case Yk.e.DM:
          case Yk.e.GUILD:
            return [...Rk];
          default:
            throw new Error(`Unknown Discord channel type: ${kk}`)
        }
      }
      getCurrentChannelAndGuild() {
        const {
          channelId: kk,
          guildId: Rk
        } = this.discordSdk;
        return {
          channelId: null !== kk && void 0 !== kk ? kk : null,
          guildId: null !== Rk && void 0 !== Rk ? Rk : null
        }
      }
      async askDiscordUserForAuthorization() {
        const kk = this.getRequiredScopeForCurrentChannel(),
          {
            code: Rk
          } = await (0, Ik.e)("authorize", this.discordSdk.commands.authorize({
            client_id: yk.b.discordClientID,
            response_type: "code",
            state: "",
            prompt: "none",
            scope: kk
          }));
        return Rk
      }
      getCachedAccessToken() {
        return this.cachedAccessToken
      }
      setCachedAccessToken(kk) {
        this.cachedAccessToken = kk
      }
      isAuthenticatedWith(kk) {
        return this.authenticatedAccessToken === kk
      }
      registerGuild(kk, Rk) {
        this.guildNameCache[kk] = Rk
      }
      async authenticate(kk) {
        await (0, Ik.e)("authenticate", this.discordSdk.commands.authenticate({
          access_token: kk
        }));
        const Rk = null === this.authenticatedAccessToken;
        this.authenticatedAccessToken = kk, Rk && this.participants.start().then((() => this.sendPresence()))
      }
      async getUserLocale() {
        try {
          const {
            locale: kk
          } = await (0, Ik.e)("userSettingsGetLocale", this.discordSdk.commands.userSettingsGetLocale());
          return kk
        } catch (kk) {
          return console.error("Failed to get user locale from Discord:", kk), null
        }
      }
      async getChannelName(kk) {
        return (0, Ik.e)("getChannel", this.discordSdk.commands.getChannel({
          channel_id: kk
        })).then((kk => kk.name)).catch((() => "Your Current Discord Chat"))
      }
      async getDiscordContextFromChannelId(kk) {
        const Rk = await this.getChannelName(kk);
        return Yk.h.from({
          type: Yk.e.DM,
          channelId: kk,
          channelName: Rk
        })
      }
      getDiscordContextFromGuildId(kk) {
        const Rk = this.guildNameCache[kk];
        return (0, Qk.B)(Rk) ? null : Yk.f.from({
          type: Yk.e.GUILD,
          guildId: kk,
          guildName: Rk
        })
      }
      async getCurrentDiscordContext() {
        const {
          channelId: kk,
          guildId: Rk
        } = this.getCurrentChannelAndGuild();
        return null !== Rk ? this.getDiscordContextFromGuildId(Rk) : null !== kk ? this.getDiscordContextFromChannelId(kk) : null
      }
      async openExternalLink(kk) {
        await (0, Ik.e)("openExternalLink", this.discordSdk.commands.openExternalLink({
          url: kk
        }))
      }
      exit(kk) {
        console.log("Exiting Discord Activity:", kk), this.discordSdk.close(rk.j.CLOSE_NORMAL, kk)
      }
      isMobilePlatform() {
        return this.discordSdk.platform === rk.d.MOBILE
      }
      applyDiscordSafeAreaNotch() {
        const kk = getComputedStyle(document.documentElement),
          Rk = (Rk, jk) => {
            const rk = parseFloat(kk.getPropertyValue(`--discord-safe-area-inset-${Rk}`));
            return isNaN(rk) || 0 === jk ? 0 : rk / jk * 100
          };
        ck.c.set({
          notchSize: {
            top: Rk("top", window.innerHeight),
            right: Math.max(Rk("right", window.innerWidth), 7),
            bottom: 0,
            left: Rk("left", window.innerWidth)
          }
        })
      }
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);