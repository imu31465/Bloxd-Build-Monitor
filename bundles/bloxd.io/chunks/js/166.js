export const id = 166;
export const ids = [166];
export const modules = {
  8365: (UU, uU, FU) => {
    FU.r(uU), FU.d(uU, {
      BloxdDiscordActivitySdk: () => CU
    });
    var tU = FU(8374),
      aU = FU(1474),
      gU = FU(1424),
      pU = FU(721),
      nU = FU(1498),
      NU = FU(2155),
      dU = FU(1646),
      AU = FU(990),
      oU = FU(22),
      WU = FU(1444),
      KU = FU(3755),
      xU = function(UU) {
        return UU.APPLICATION_COMMANDS = "applications.commands", UU.IDENTIFY = "identify", UU.EMAIL = "email", UU.GUILDS = "guilds", UU.READ_DM_CHANNELS = "dm_channels.read", UU.WRITE_ACTIVITIES = "rpc.activities.write", UU
      }(xU || {}),
      LU = function(UU) {
        return UU[UU.CLOSE_NORMAL = 1e3] = "CLOSE_NORMAL", UU[UU.CLOSE_UNSUPPORTED = 1003] = "CLOSE_UNSUPPORTED", UU[UU.CLOSE_ABNORMAL = 1006] = "CLOSE_ABNORMAL", UU[UU.INVALID_CLIENTID = 4e3] = "INVALID_CLIENTID", UU[UU.INVALID_ORIGIN = 4001] = "INVALID_ORIGIN", UU[UU.RATELIMITED = 4002] = "RATELIMITED", UU[UU.TOKEN_REVOKED = 4003] = "TOKEN_REVOKED", UU[UU.INVALID_VERSION = 4004] = "INVALID_VERSION", UU[UU.INVALID_ENCODING = 4005] = "INVALID_ENCODING", UU
      }(LU || {}),
      eU = function(UU) {
        return UU[UU.PLAYING = 0] = "PLAYING", UU[UU.STREAMING = 1] = "STREAMING", UU[UU.LISTENING = 2] = "LISTENING", UU[UU.WATCHING = 3] = "WATCHING", UU[UU.CUSTOM = 4] = "CUSTOM", UU[UU.COMPETING = 5] = "COMPETING", UU
      }(eU || {});
    const bU = {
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
      qU = {
        goalRush: "Playing",
        heroesvbrainrots: "Battling",
        hideseek: "Playing",
        bingo: "Playing"
      };
    class CU {
      constructor(UU) {
        this.discordSdk = UU, this.guildNameCache = {}, this.startTime = Date.now(), this.cachedAccessToken = null, this.activityUpdateId = 0
      }
      static async setup() {
        console.log("Setting up Discord SDK with client id", WU.c.discordClientID);
        const UU = new tU.e(WU.c.discordClientID);
        let uU = !1;
        setTimeout((() => {
          uU || (console.warn("Discord SDK took too long to initialize"), (0, NU.reloadBloxd)())
        }), 15e3), await UU.ready(), uU = !0;
        try {
          const {
            enabled: uU
          } = await UU.commands.encourageHardwareAcceleration();
          uU || console.warn("Hardware acceleration not enabled in the Discord client")
        } catch (aU) {
          console.error("Failed to encourage hardware acceleration in the Discord client", aU)
        }
        const FU = new CU(UU);
        return FU.isMobilePlatform() && (FU.applyDiscordSafeAreaNotch(), window.addEventListener("resize", (() => {
          FU.applyDiscordSafeAreaNotch()
        }))), FU
      }
      async updateActivityDescription(UU) {
        const uU = ++this.activityUpdateId;
        let FU, tU;
        switch (UU) {
          case "homePage":
            FU = "Chilling in the Main Menu";
            break;
          case "inGame": {
            const UU = await this.getInGameDescriptions();
            FU = UU.primary, tU = UU.secondary;
            break
          }
        }
        uU === this.activityUpdateId && await this.discordSdk.commands.setActivity({
          activity: {
            type: eU.PLAYING,
            details: FU,
            state: tU,
            assets: {
              large_image: "icon",
              large_text: FU
            },
            timestamps: {
              start: this.startTime
            }
          }
        }).catch((UU => {
          console.error(`Failed to update Discord activity rich presence with description="${FU}":`, UU)
        }))
      }
      async getInGameDescriptions() {
        const UU = (0, dU.c)(),
          {
            verb: uU,
            title: FU
          } = await this.getGameVerbAndTitle(UU.requestedGameNameWithVariation);
        if ((0, dU.i)(UU)) return {
          primary: `${uU} in a Discord World`
        };
        const tU = `${uU} in ${FU}`;
        return (0, pU.Q)(UU.lobbyName) ? {
          primary: tU
        } : {
          primary: tU,
          secondary: `Lobby ${UU.lobbyName}`
        }
      }
      async getGameVerbAndTitle(UU) {
        var uU;
        const FU = "Playing";
        if ((0, pU.Q)(UU)) return {
          verb: FU,
          title: "Bloxd"
        };
        const tU = (0, AU.k)(UU);
        var aU;
        if (null !== tU) return {
          verb: null !== (aU = qU[UU]) && void 0 !== aU ? aU : bU[tU.type],
          title: await (0, gU.y)(nU.d.ENGLISH, tU.title)
        };
        const NU = await (0, KU.d)(UU);
        return {
          verb: null !== (uU = NU && bU[NU.gameCategory]) && void 0 !== uU ? uU : FU,
          title: (null === NU || void 0 === NU ? void 0 : NU.name) || "a Custom World"
        }
      }
      getCurrentChannelType() {
        const {
          channelId: UU,
          guildId: uU
        } = this.getCurrentChannelAndGuild();
        return null !== uU ? aU.b.GUILD : null !== UU ? aU.b.DM : null
      }
      getRequiredScopeForCurrentChannel() {
        const UU = this.getCurrentChannelType(),
          uU = [xU.APPLICATION_COMMANDS, xU.IDENTIFY, xU.EMAIL, xU.GUILDS, xU.WRITE_ACTIVITIES];
        switch (UU) {
          case aU.b.DM:
          case aU.b.GUILD:
            return [...uU];
          default:
            throw new Error(`Unknown Discord channel type: ${UU}`)
        }
      }
      getCurrentChannelAndGuild() {
        const {
          channelId: UU,
          guildId: uU
        } = this.discordSdk;
        return {
          channelId: null !== UU && void 0 !== UU ? UU : null,
          guildId: null !== uU && void 0 !== uU ? uU : null
        }
      }
      getInstanceId() {
        return this.discordSdk.instanceId
      }
      async askDiscordUserForAuthorization() {
        const UU = this.getRequiredScopeForCurrentChannel(),
          {
            code: uU
          } = await this.discordSdk.commands.authorize({
            client_id: WU.c.discordClientID,
            response_type: "code",
            state: "",
            prompt: "none",
            scope: UU
          });
        return uU
      }
      getCachedAccessToken() {
        return this.cachedAccessToken
      }
      setCachedAccessToken(UU) {
        this.cachedAccessToken = UU
      }
      registerGuild(UU, uU) {
        this.guildNameCache[UU] = uU
      }
      async authenticate(UU) {
        return this.discordSdk.commands.authenticate({
          access_token: UU
        }).then((UU => null !== UU))
      }
      async getUserLocale() {
        try {
          const {
            locale: UU
          } = await this.discordSdk.commands.userSettingsGetLocale();
          return UU
        } catch (UU) {
          return console.error("Failed to get user locale from Discord:", UU.stack), null
        }
      }
      async getChannelName(UU) {
        return this.discordSdk.commands.getChannel({
          channel_id: UU
        }).then((UU => UU.name)).catch((UU => "Your Current Discord Chat"))
      }
      async getDiscordContextFromChannelId(UU) {
        const uU = await this.getChannelName(UU);
        return aU.j.from({
          type: aU.b.DM,
          channelId: UU,
          channelName: uU
        })
      }
      getDiscordContextFromGuildId(UU) {
        const uU = this.guildNameCache[UU];
        return (0, pU.Q)(uU) ? null : aU.f.from({
          type: aU.b.GUILD,
          guildId: UU,
          guildName: uU
        })
      }
      async getCurrentDiscordContext() {
        const {
          channelId: UU,
          guildId: uU
        } = this.getCurrentChannelAndGuild();
        return null !== uU ? this.getDiscordContextFromGuildId(uU) : null !== UU ? this.getDiscordContextFromChannelId(UU) : null
      }
      exit(UU) {
        console.log("Exiting Discord Activity:", UU), this.discordSdk.close(LU.CLOSE_NORMAL, UU)
      }
      isMobilePlatform() {
        return this.discordSdk.platform === tU.g.MOBILE
      }
      applyDiscordSafeAreaNotch() {
        const UU = getComputedStyle(document.documentElement),
          uU = (uU, FU) => {
            const tU = parseFloat(UU.getPropertyValue(`--discord-safe-area-inset-${uU}`));
            return isNaN(tU) || 0 === FU ? 0 : tU / FU * 100
          };
        oU.d.set({
          notchSize: {
            top: uU("top", window.innerHeight),
            right: Math.max(uU("right", window.innerWidth), 7),
            bottom: 0,
            left: uU("left", window.innerWidth)
          }
        })
      }
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);