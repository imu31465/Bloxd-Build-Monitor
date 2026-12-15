export const id = 197;
export const ids = [197];
export const modules = {
  9631: (DD, JD, FD) => {
    FD.r(JD), FD.d(JD, {
      BloxdDiscordActivitySdk: () => qD
    });
    var kD = FD(9634),
      sD = FD(412),
      UD = FD(723),
      xD = FD(2481),
      dD = FD(1725),
      uD = FD(18),
      pD = FD(1459),
      zD = FD(128),
      jD = FD(1447),
      tD = FD(1495),
      eD = FD(3109);
    const yD = {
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
      hD = {
        goalRush: "Playing",
        heroesvbrainrots: "Battling",
        hideseek: "Playing",
        bingo: "Playing"
      };
    async function rD() {
      const DD = (0, dD.d)(),
        {
          verb: JD,
          title: FD
        } = await async function(DD) {
          var JD;
          const FD = "Playing";
          if ((0, UD.B)(DD)) return {
            verb: FD,
            title: "Bloxd"
          };
          const kD = (0, zD.m)(DD);
          var sD;
          if (null !== kD) return {
            verb: null !== (sD = hD[DD]) && void 0 !== sD ? sD : yD[kD.type],
            title: await (0, jD.E)(tD.e.ENGLISH, kD.title)
          };
          const xD = await (0, eD.e)(DD);
          return {
            verb: null !== (JD = xD && yD[xD.gameCategory]) && void 0 !== JD ? JD : FD,
            title: (null === xD || void 0 === xD ? void 0 : xD.name) || "a Custom World"
          }
        }(DD.requestedGameNameWithVariation);
      if ((0, dD.k)(DD)) return {
        primary: `${JD} in a Discord World`
      };
      const kD = `${JD} in ${FD}`;
      return (0, UD.B)(DD.lobbyName) ? {
        primary: kD
      } : {
        primary: kD,
        secondary: `Lobby ${DD.lobbyName}`
      }
    }
    var GD = FD(264);
    class BD {
      constructor(DD, JD, FD) {
        this.fetchCount = DD, this.subscribeToCount = JD, this.onChange = FD, this.count = null
      }
      async start() {
        this.subscribeToCount((DD => {
          this.set(DD)
        })).catch((DD => {
          console.error("Failed to follow the Discord Activity's participants:", DD)
        }));
        try {
          const DD = await this.fetchCount();
          null === this.count && (this.count = DD)
        } catch (DD) {
          console.error("Failed to get the Discord Activity's participants:", DD)
        }
      }
      getCount() {
        return this.count
      }
      set(DD) {
        DD !== this.count && (this.count = DD, this.onChange())
      }
    }
    var LD = FD(2619);
    class SD {
      constructor(DD) {
        this.discordSdk = DD
      }
      async getSkus() {
        const {
          skus: DD
        } = await (0, LD.e)("getSkus", this.discordSdk.commands.getSkus()), JD = tD.g.get().getCurrentLanguageCode();
        return DD.map((DD => {
          let {
            id: FD,
            price: sD
          } = DD;
          return {
            id: FD,
            displayPrice: kD.i.formatPrice(sD, JD)
          }
        }))
      }
      async getEntitlements() {
        return (await (0, LD.e)("getEntitlements", this.discordSdk.commands.getEntitlements())).entitlements
      }
      startPurchase(DD) {
        return (0, LD.e)("startPurchase", this.discordSdk.commands.startPurchase({
          sku_id: DD
        }))
      }
      async onEntitlementCreated(DD) {
        const JD = JD => {
          let {
            entitlement: FD
          } = JD;
          DD(FD)
        };
        return await (0, LD.e)("subscribe", this.discordSdk.subscribe("ENTITLEMENT_CREATE", JD)), () => {
          (0, LD.e)("unsubscribe", this.discordSdk.unsubscribe("ENTITLEMENT_CREATE", JD)).catch((DD => {
            console.error("Billing: unsubscribing from Discord's ENTITLEMENT_CREATE failed:", DD)
          }))
        }
      }
    }
    var fD = function(DD) {
        return DD.APPLICATION_COMMANDS = "applications.commands", DD.IDENTIFY = "identify", DD.GUILDS = "guilds", DD.READ_DM_CHANNELS = "dm_channels.read", DD.WRITE_ACTIVITIES = "rpc.activities.write", DD
      }(fD || {}),
      nD = function(DD) {
        return DD[DD.PLAYING = 0] = "PLAYING", DD
      }(nD || {});
    class qD {
      constructor(DD) {
        this.discordSdk = DD, this.guildNameCache = {}, this.startTime = Date.now(), this.cachedAccessToken = null, this.activityUpdateId = 0, this.authenticatedAccessToken = null, this.presence = null, this.participants = new BD((async () => {
          const {
            participants: DD
          } = await (0, LD.e)("getActivityInstanceConnectedParticipants", this.discordSdk.commands.getActivityInstanceConnectedParticipants());
          return DD.length
        }), (DD => (0, LD.e)("subscribe", this.discordSdk.subscribe("ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE", (JD => {
          let {
            participants: FD
          } = JD;
          DD(FD.length)
        })))), (() => {
          null !== this.presence && null !== this.presence.partyCap && this.sendPresence()
        })), this.store = void 0, this.store = new SD(DD)
      }
      static async setup() {
        console.log("Setting up Discord SDK with client id", pD.e.discordClientID);
        const DD = new kD.e(pD.e.discordClientID, {
          disableConsoleLogOverride: !0
        });
        let JD = !1;
        setTimeout((() => {
          JD || (console.warn("Discord SDK took too long to initialize"), (0, xD.reloadBloxd)())
        }), 15e3), await DD.ready(), JD = !0;
        const FD = new qD(DD);
        return FD.isMobilePlatform() ? (FD.applyDiscordSafeAreaNotch(), window.addEventListener("resize", (() => {
          FD.applyDiscordSafeAreaNotch()
        }))) : await FD.encourageHardwareAcceleration(), FD
      }
      async encourageHardwareAcceleration() {
        try {
          const {
            enabled: DD
          } = await (0, LD.e)("encourageHardwareAcceleration", this.discordSdk.commands.encourageHardwareAcceleration());
          DD || console.warn("Hardware acceleration not enabled in the Discord client")
        } catch (DD) {
          console.error("Failed to encourage hardware acceleration in the Discord client", DD)
        }
      }
      async updateActivityDescription(DD) {
        const JD = ++this.activityUpdateId,
          {
            primary: FD,
            secondary: kD
          } = "homePage" === DD ? {
            primary: "Chilling in the Main Menu",
            secondary: void 0
          } : await rD();
        var sD, UD;
        JD === this.activityUpdateId && (this.presence = {
          details: FD,
          state: kD,
          partyCap: (sD = "homePage" === DD, UD = (0, dD.k)((0, dD.d)()), sD || UD ? GD.b : null)
        }, await this.sendPresence())
      }
      async sendPresence() {
        if (null === this.authenticatedAccessToken || null === this.presence) return;
        const {
          details: DD,
          state: JD,
          partyCap: FD
        } = this.presence, kD = (sD = this.participants.getCount(), UD = FD, null === sD || null === UD ? null : [Math.min(sD, UD), UD]);
        var sD, UD;
        await (0, LD.e)("setActivity", this.discordSdk.commands.setActivity({
          activity: {
            type: nD.PLAYING,
            details: DD,
            state: JD,
            assets: {
              large_image: "icon",
              large_text: DD
            },
            timestamps: {
              start: this.startTime
            },
            party: null === kD ? void 0 : {
              size: kD
            }
          }
        })).catch((JD => {
          console.error(`Failed to update Discord activity rich presence with description="${DD}":`, JD)
        }))
      }
      async invite(DD, JD) {
        try {
          return await (0, LD.e)("openInviteDialog", this.discordSdk.commands.openInviteDialog()), "dialog"
        } catch (kD) {
          console.log("Discord's invite dialog didn't open, so sharing a link instead:", kD)
        }
        const {
          success: FD
        } = await (0, LD.e)("shareLink", this.discordSdk.commands.shareLink({
          message: JD,
          custom_id: null !== DD && void 0 !== DD ? DD : void 0
        }));
        return FD ? "share_link" : "share_link_closed"
      }
      getLaunchCustomId() {
        return this.discordSdk.customId
      }
      getCurrentChannelType() {
        const {
          channelId: DD,
          guildId: JD
        } = this.getCurrentChannelAndGuild();
        return null !== JD ? sD.d.GUILD : null !== DD ? sD.d.DM : null
      }
      getRequiredScopeForCurrentChannel() {
        const DD = this.getCurrentChannelType(),
          JD = [fD.APPLICATION_COMMANDS, fD.IDENTIFY, fD.GUILDS, fD.WRITE_ACTIVITIES];
        switch (DD) {
          case sD.d.DM:
          case sD.d.GUILD:
            return [...JD];
          default:
            throw new Error(`Unknown Discord channel type: ${DD}`)
        }
      }
      getCurrentChannelAndGuild() {
        const {
          channelId: DD,
          guildId: JD
        } = this.discordSdk;
        return {
          channelId: null !== DD && void 0 !== DD ? DD : null,
          guildId: null !== JD && void 0 !== JD ? JD : null
        }
      }
      async askDiscordUserForAuthorization() {
        const DD = this.getRequiredScopeForCurrentChannel(),
          {
            code: JD
          } = await (0, LD.e)("authorize", this.discordSdk.commands.authorize({
            client_id: pD.e.discordClientID,
            response_type: "code",
            state: "",
            prompt: "none",
            scope: DD
          }));
        return JD
      }
      getCachedAccessToken() {
        return this.cachedAccessToken
      }
      setCachedAccessToken(DD) {
        this.cachedAccessToken = DD
      }
      isAuthenticatedWith(DD) {
        return this.authenticatedAccessToken === DD
      }
      registerGuild(DD, JD) {
        this.guildNameCache[DD] = JD
      }
      async authenticate(DD) {
        await (0, LD.e)("authenticate", this.discordSdk.commands.authenticate({
          access_token: DD
        }));
        const JD = null === this.authenticatedAccessToken;
        this.authenticatedAccessToken = DD, JD && this.participants.start().then((() => this.sendPresence()))
      }
      async getUserLocale() {
        try {
          const {
            locale: DD
          } = await (0, LD.e)("userSettingsGetLocale", this.discordSdk.commands.userSettingsGetLocale());
          return DD
        } catch (DD) {
          return console.error("Failed to get user locale from Discord:", DD), null
        }
      }
      async getChannelName(DD) {
        return (0, LD.e)("getChannel", this.discordSdk.commands.getChannel({
          channel_id: DD
        })).then((DD => DD.name)).catch((() => "Your Current Discord Chat"))
      }
      async getDiscordContextFromChannelId(DD) {
        const JD = await this.getChannelName(DD);
        return sD.j.from({
          type: sD.d.DM,
          channelId: DD,
          channelName: JD
        })
      }
      getDiscordContextFromGuildId(DD) {
        const JD = this.guildNameCache[DD];
        return (0, UD.B)(JD) ? null : sD.h.from({
          type: sD.d.GUILD,
          guildId: DD,
          guildName: JD
        })
      }
      async getCurrentDiscordContext() {
        const {
          channelId: DD,
          guildId: JD
        } = this.getCurrentChannelAndGuild();
        return null !== JD ? this.getDiscordContextFromGuildId(JD) : null !== DD ? this.getDiscordContextFromChannelId(DD) : null
      }
      async openExternalLink(DD) {
        await (0, LD.e)("openExternalLink", this.discordSdk.commands.openExternalLink({
          url: DD
        }))
      }
      exit(DD) {
        console.log("Exiting Discord Activity:", DD), this.discordSdk.close(kD.j.CLOSE_NORMAL, DD)
      }
      isMobilePlatform() {
        return this.discordSdk.platform === kD.h.MOBILE
      }
      applyDiscordSafeAreaNotch() {
        const DD = getComputedStyle(document.documentElement),
          JD = (JD, FD) => {
            const kD = parseFloat(DD.getPropertyValue(`--discord-safe-area-inset-${JD}`));
            return isNaN(kD) || 0 === FD ? 0 : kD / FD * 100
          };
        uD.e.set({
          notchSize: {
            top: JD("top", window.innerHeight),
            right: Math.max(JD("right", window.innerWidth), 7),
            bottom: 0,
            left: JD("left", window.innerWidth)
          }
        })
      }
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);