export const id = 217;
export const ids = [217];
export const modules = {
  11309: (kk, ek, Ck) => {
    Ck.r(ek), Ck.d(ek, {
      BloxdDiscordActivitySdk: () => lk
    });
    var Xk = Ck(11311),
      Sk = Ck(747),
      Tk = Ck(435),
      wk = Ck(2501),
      ik = Ck(1808),
      Gk = Ck(21),
      Vk = Ck(1527),
      Yk = Ck(135),
      dk = Ck(1510),
      uk = Ck(1554),
      Kk = Ck(3272);
    const Qk = {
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
      Jk = {
        goalRush: "Playing",
        heroesvbrainrots: "Battling",
        hideseek: "Playing",
        bingo: "Playing"
      };
    async function Pk() {
      const kk = (0, ik.c)(),
        {
          verb: ek,
          title: Ck
        } = await async function(kk) {
          var ek;
          const Ck = "Playing";
          if ((0, Tk.L)(kk)) return {
            verb: Ck,
            title: "Bloxd"
          };
          const Xk = (0, Yk.q)(kk);
          var Sk;
          if (null !== Xk) return {
            verb: null !== (Sk = Jk[kk]) && void 0 !== Sk ? Sk : Qk[Xk.type],
            title: await (0, dk.z)(uk.d.ENGLISH, Xk.title)
          };
          const wk = await (0, Kk.e)(kk);
          return {
            verb: null !== (ek = wk && Qk[wk.gameCategory]) && void 0 !== ek ? ek : Ck,
            title: (null === wk || void 0 === wk ? void 0 : wk.name) || "a Custom World"
          }
        }(kk.requestedGameNameWithVariation);
      if ((0, ik.g)(kk)) return {
        primary: `${ek} in a Discord World`
      };
      const Xk = `${ek} in ${Ck}`;
      return (0, Tk.L)(kk.lobbyName) ? {
        primary: Xk
      } : {
        primary: Xk,
        secondary: `Lobby ${kk.lobbyName}`
      }
    }
    var xk = Ck(593);
    class ck {
      constructor(kk, ek, Ck) {
        this.fetchCount = kk, this.subscribeToCount = ek, this.onChange = Ck, this.count = null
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
    var Ak = Ck(2642);
    class yk {
      constructor(kk) {
        this.discordSdk = kk
      }
      async getSkus() {
        const {
          skus: kk
        } = await (0, Ak.d)("getSkus", this.discordSdk.commands.getSkus()), ek = uk.e.get().getCurrentLanguageCode();
        return kk.map((kk => {
          let {
            id: Ck,
            price: Sk
          } = kk;
          return {
            id: Ck,
            displayPrice: Xk.k.formatPrice(Sk, ek)
          }
        }))
      }
      async getEntitlements() {
        return (await (0, Ak.d)("getEntitlements", this.discordSdk.commands.getEntitlements())).entitlements
      }
      startPurchase(kk) {
        return (0, Ak.d)("startPurchase", this.discordSdk.commands.startPurchase({
          sku_id: kk
        }))
      }
      async onEntitlementCreated(kk) {
        const ek = ek => {
          let {
            entitlement: Ck
          } = ek;
          kk(Ck)
        };
        return await (0, Ak.d)("subscribe", this.discordSdk.subscribe("ENTITLEMENT_CREATE", ek)), () => {
          (0, Ak.d)("unsubscribe", this.discordSdk.unsubscribe("ENTITLEMENT_CREATE", ek)).catch((kk => {
            console.error("Billing: unsubscribing from Discord's ENTITLEMENT_CREATE failed:", kk)
          }))
        }
      }
    }
    var Uk = function(kk) {
        return kk.APPLICATION_COMMANDS = "applications.commands", kk.IDENTIFY = "identify", kk.GUILDS = "guilds", kk.READ_DM_CHANNELS = "dm_channels.read", kk.WRITE_ACTIVITIES = "rpc.activities.write", kk
      }(Uk || {}),
      Rk = function(kk) {
        return kk[kk.PLAYING = 0] = "PLAYING", kk
      }(Rk || {});
    class lk {
      constructor(kk) {
        this.discordSdk = kk, this.guildNameCache = {}, this.startTime = Date.now(), this.cachedAccessToken = null, this.activityUpdateId = 0, this.authenticatedAccessToken = null, this.presence = null, this.participants = new ck((async () => {
          const {
            participants: kk
          } = await (0, Ak.d)("getActivityInstanceConnectedParticipants", this.discordSdk.commands.getActivityInstanceConnectedParticipants());
          return kk.length
        }), (kk => (0, Ak.d)("subscribe", this.discordSdk.subscribe("ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE", (ek => {
          let {
            participants: Ck
          } = ek;
          kk(Ck.length)
        })))), (() => {
          null !== this.presence && null !== this.presence.partyCap && this.sendPresence()
        })), this.store = void 0, this.store = new yk(kk)
      }
      static async setup() {
        console.log("Setting up Discord SDK with client id", Vk.b.discordClientID);
        const kk = new Xk.c(Vk.b.discordClientID, {
          disableConsoleLogOverride: !0
        });
        let ek = !1;
        setTimeout((() => {
          ek || (console.warn("Discord SDK took too long to initialize"), (0, wk.reloadBloxd)())
        }), 15e3), await kk.ready(), ek = !0;
        const Ck = new lk(kk);
        return Ck.isMobilePlatform() ? (Ck.applyDiscordSafeAreaNotch(), window.addEventListener("resize", (() => {
          Ck.applyDiscordSafeAreaNotch()
        }))) : await Ck.encourageHardwareAcceleration(), Ck
      }
      async encourageHardwareAcceleration() {
        try {
          const {
            enabled: kk
          } = await (0, Ak.d)("encourageHardwareAcceleration", this.discordSdk.commands.encourageHardwareAcceleration());
          kk || console.warn("Hardware acceleration not enabled in the Discord client")
        } catch (kk) {
          console.error("Failed to encourage hardware acceleration in the Discord client", kk)
        }
      }
      async updateActivityDescription(kk) {
        const ek = ++this.activityUpdateId,
          {
            primary: Ck,
            secondary: Xk
          } = "homePage" === kk ? {
            primary: "Chilling in the Main Menu",
            secondary: void 0
          } : await Pk();
        var Sk, Tk;
        ek === this.activityUpdateId && (this.presence = {
          details: Ck,
          state: Xk,
          partyCap: (Sk = "homePage" === kk, Tk = (0, ik.g)((0, ik.c)()), Sk || Tk ? xk.e : null)
        }, await this.sendPresence())
      }
      async sendPresence() {
        if (null === this.authenticatedAccessToken || null === this.presence) return;
        const {
          details: kk,
          state: ek,
          partyCap: Ck
        } = this.presence, Xk = (Sk = this.participants.getCount(), Tk = Ck, null === Sk || null === Tk ? null : [Math.min(Sk, Tk), Tk]);
        var Sk, Tk;
        await (0, Ak.d)("setActivity", this.discordSdk.commands.setActivity({
          activity: {
            type: Rk.PLAYING,
            details: kk,
            state: ek,
            assets: {
              large_image: "icon",
              large_text: kk
            },
            timestamps: {
              start: this.startTime
            },
            party: null === Xk ? void 0 : {
              size: Xk
            }
          }
        })).catch((ek => {
          console.error(`Failed to update Discord activity rich presence with description="${kk}":`, ek)
        }))
      }
      async invite(kk, ek) {
        try {
          return await (0, Ak.d)("openInviteDialog", this.discordSdk.commands.openInviteDialog()), "dialog"
        } catch (Xk) {
          console.log("Discord's invite dialog didn't open, so sharing a link instead:", Xk)
        }
        const {
          success: Ck
        } = await (0, Ak.d)("shareLink", this.discordSdk.commands.shareLink({
          message: ek,
          custom_id: null !== kk && void 0 !== kk ? kk : void 0
        }));
        return Ck ? "share_link" : "share_link_closed"
      }
      getLaunchCustomId() {
        return this.discordSdk.customId
      }
      getCurrentChannelType() {
        const {
          channelId: kk,
          guildId: ek
        } = this.getCurrentChannelAndGuild();
        return null !== ek ? Sk.e.GUILD : null !== kk ? Sk.e.DM : null
      }
      getRequiredScopeForCurrentChannel() {
        const kk = this.getCurrentChannelType(),
          ek = [Uk.APPLICATION_COMMANDS, Uk.IDENTIFY, Uk.GUILDS, Uk.WRITE_ACTIVITIES];
        switch (kk) {
          case Sk.e.DM:
          case Sk.e.GUILD:
            return [...ek];
          default:
            throw new Error(`Unknown Discord channel type: ${kk}`)
        }
      }
      getCurrentChannelAndGuild() {
        const {
          channelId: kk,
          guildId: ek
        } = this.discordSdk;
        return {
          channelId: null !== kk && void 0 !== kk ? kk : null,
          guildId: null !== ek && void 0 !== ek ? ek : null
        }
      }
      async askDiscordUserForAuthorization() {
        const kk = this.getRequiredScopeForCurrentChannel(),
          {
            code: ek
          } = await (0, Ak.d)("authorize", this.discordSdk.commands.authorize({
            client_id: Vk.b.discordClientID,
            response_type: "code",
            state: "",
            prompt: "none",
            scope: kk
          }));
        return ek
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
      setGuilds(kk) {
        this.guildNameCache = Object.fromEntries(kk.map((kk => {
          let {
            id: ek,
            name: Ck
          } = kk;
          return [ek, Ck]
        })))
      }
      async authenticate(kk) {
        await (0, Ak.d)("authenticate", this.discordSdk.commands.authenticate({
          access_token: kk
        }));
        const ek = null === this.authenticatedAccessToken;
        this.authenticatedAccessToken = kk, ek && this.participants.start().then((() => this.sendPresence()))
      }
      async getUserLocale() {
        try {
          const {
            locale: kk
          } = await (0, Ak.d)("userSettingsGetLocale", this.discordSdk.commands.userSettingsGetLocale());
          return kk
        } catch (kk) {
          return console.error("Failed to get user locale from Discord:", kk), null
        }
      }
      async getChannelName(kk) {
        return (0, Ak.d)("getChannel", this.discordSdk.commands.getChannel({
          channel_id: kk
        })).then((kk => kk.name)).catch((() => "Your Current Discord Chat"))
      }
      async getDiscordContextFromChannelId(kk) {
        const ek = await this.getChannelName(kk);
        return Sk.j.from({
          type: Sk.e.DM,
          channelId: kk,
          channelName: ek
        })
      }
      getDiscordContextFromGuildId(kk) {
        const ek = this.guildNameCache[kk];
        return (0, Tk.L)(ek) ? null : Sk.f.from({
          type: Sk.e.GUILD,
          guildId: kk,
          guildName: ek
        })
      }
      async getCurrentDiscordContext() {
        const {
          channelId: kk,
          guildId: ek
        } = this.getCurrentChannelAndGuild();
        return null !== ek ? this.getDiscordContextFromGuildId(ek) : null !== kk ? this.getDiscordContextFromChannelId(kk) : null
      }
      async openExternalLink(kk) {
        await (0, Ak.d)("openExternalLink", this.discordSdk.commands.openExternalLink({
          url: kk
        }))
      }
      exit(kk) {
        console.log("Exiting Discord Activity:", kk), this.discordSdk.close(Xk.m.CLOSE_NORMAL, kk)
      }
      isMobilePlatform() {
        return this.discordSdk.platform === Xk.g.MOBILE
      }
      applyDiscordSafeAreaNotch() {
        const kk = getComputedStyle(document.documentElement),
          ek = (ek, Ck) => {
            const Xk = parseFloat(kk.getPropertyValue(`--discord-safe-area-inset-${ek}`));
            return isNaN(Xk) || 0 === Ck ? 0 : Xk / Ck * 100
          };
        Gk.b.set({
          notchSize: {
            top: ek("top", window.innerHeight),
            right: Math.max(ek("right", window.innerWidth), 7),
            bottom: 0,
            left: ek("left", window.innerWidth)
          }
        })
      }
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);