export const id = 166;
export const ids = [166];
export const modules = {
  8475: (II, RI, sI) => {
    sI.r(RI), sI.d(RI, {
      BloxdDiscordActivitySdk: () => kI
    });
    var WI = sI(8482),
      QI = sI(1504),
      TI = sI(1468),
      eI = sI(744),
      gI = sI(1525),
      MI = sI(2200),
      OI = sI(1686),
      lI = sI(1012),
      AI = sI(30),
      cI = sI(1483),
      zI = sI(3737),
      JI = function(II) {
        return II.APPLICATION_COMMANDS = "applications.commands", II.IDENTIFY = "identify", II.EMAIL = "email", II.GUILDS = "guilds", II.READ_DM_CHANNELS = "dm_channels.read", II.WRITE_ACTIVITIES = "rpc.activities.write", II
      }(JI || {}),
      qI = function(II) {
        return II[II.CLOSE_NORMAL = 1e3] = "CLOSE_NORMAL", II[II.CLOSE_UNSUPPORTED = 1003] = "CLOSE_UNSUPPORTED", II[II.CLOSE_ABNORMAL = 1006] = "CLOSE_ABNORMAL", II[II.INVALID_CLIENTID = 4e3] = "INVALID_CLIENTID", II[II.INVALID_ORIGIN = 4001] = "INVALID_ORIGIN", II[II.RATELIMITED = 4002] = "RATELIMITED", II[II.TOKEN_REVOKED = 4003] = "TOKEN_REVOKED", II[II.INVALID_VERSION = 4004] = "INVALID_VERSION", II[II.INVALID_ENCODING = 4005] = "INVALID_ENCODING", II
      }(qI || {}),
      XI = function(II) {
        return II[II.PLAYING = 0] = "PLAYING", II[II.STREAMING = 1] = "STREAMING", II[II.LISTENING = 2] = "LISTENING", II[II.WATCHING = 3] = "WATCHING", II[II.CUSTOM = 4] = "CUSTOM", II[II.COMPETING = 5] = "COMPETING", II
      }(XI || {});
    const wI = {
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
      EI = {
        goalRush: "Playing",
        heroesvbrainrots: "Battling",
        hideseek: "Playing",
        bingo: "Playing"
      };
    class kI {
      constructor(II) {
        this.discordSdk = II, this.guildNameCache = {}, this.startTime = Date.now(), this.cachedAccessToken = null, this.activityUpdateId = 0
      }
      static async setup() {
        console.log("Setting up Discord SDK with client id", cI.e.discordClientID);
        const II = new WI.d(cI.e.discordClientID);
        let RI = !1;
        setTimeout((() => {
          RI || (console.warn("Discord SDK took too long to initialize"), (0, MI.reloadBloxd)())
        }), 15e3), await II.ready(), RI = !0;
        try {
          const {
            enabled: RI
          } = await II.commands.encourageHardwareAcceleration();
          RI || console.warn("Hardware acceleration not enabled in the Discord client")
        } catch (QI) {
          console.error("Failed to encourage hardware acceleration in the Discord client", QI)
        }
        const sI = new kI(II);
        return sI.isMobilePlatform() && (sI.applyDiscordSafeAreaNotch(), window.addEventListener("resize", (() => {
          sI.applyDiscordSafeAreaNotch()
        }))), sI
      }
      async updateActivityDescription(II) {
        const RI = ++this.activityUpdateId;
        let sI, WI;
        switch (II) {
          case "homePage":
            sI = "Chilling in the Main Menu";
            break;
          case "inGame": {
            const II = await this.getInGameDescriptions();
            sI = II.primary, WI = II.secondary;
            break
          }
        }
        RI === this.activityUpdateId && await this.discordSdk.commands.setActivity({
          activity: {
            type: XI.PLAYING,
            details: sI,
            state: WI,
            assets: {
              large_image: "icon",
              large_text: sI
            },
            timestamps: {
              start: this.startTime
            }
          }
        }).catch((II => {
          console.error(`Failed to update Discord activity rich presence with description="${sI}":`, II)
        }))
      }
      async getInGameDescriptions() {
        const II = (0, OI.b)(),
          {
            verb: RI,
            title: sI
          } = await this.getGameVerbAndTitle(II.requestedGameNameWithVariation);
        if ((0, OI.f)(II)) return {
          primary: `${RI} in a Discord World`
        };
        const WI = `${RI} in ${sI}`;
        return (0, eI.L)(II.lobbyName) ? {
          primary: WI
        } : {
          primary: WI,
          secondary: `Lobby ${II.lobbyName}`
        }
      }
      async getGameVerbAndTitle(II) {
        var RI;
        const sI = "Playing";
        if ((0, eI.L)(II)) return {
          verb: sI,
          title: "Bloxd"
        };
        const WI = (0, lI.j)(II);
        var QI;
        if (null !== WI) return {
          verb: null !== (QI = EI[II]) && void 0 !== QI ? QI : wI[WI.type],
          title: await (0, TI.F)(gI.b.ENGLISH, WI.title)
        };
        const MI = await (0, zI.c)(II);
        return {
          verb: null !== (RI = MI && wI[MI.gameCategory]) && void 0 !== RI ? RI : sI,
          title: (null === MI || void 0 === MI ? void 0 : MI.name) || "a Custom World"
        }
      }
      getCurrentChannelType() {
        const {
          channelId: II,
          guildId: RI
        } = this.getCurrentChannelAndGuild();
        return null !== RI ? QI.b.GUILD : null !== II ? QI.b.DM : null
      }
      getRequiredScopeForCurrentChannel() {
        const II = this.getCurrentChannelType(),
          RI = [JI.APPLICATION_COMMANDS, JI.IDENTIFY, JI.EMAIL, JI.GUILDS, JI.WRITE_ACTIVITIES];
        switch (II) {
          case QI.b.DM:
          case QI.b.GUILD:
            return [...RI];
          default:
            throw new Error(`Unknown Discord channel type: ${II}`)
        }
      }
      getCurrentChannelAndGuild() {
        const {
          channelId: II,
          guildId: RI
        } = this.discordSdk;
        return {
          channelId: null !== II && void 0 !== II ? II : null,
          guildId: null !== RI && void 0 !== RI ? RI : null
        }
      }
      getInstanceId() {
        return this.discordSdk.instanceId
      }
      async askDiscordUserForAuthorization() {
        const II = this.getRequiredScopeForCurrentChannel(),
          {
            code: RI
          } = await this.discordSdk.commands.authorize({
            client_id: cI.e.discordClientID,
            response_type: "code",
            state: "",
            prompt: "none",
            scope: II
          });
        return RI
      }
      getCachedAccessToken() {
        return this.cachedAccessToken
      }
      setCachedAccessToken(II) {
        this.cachedAccessToken = II
      }
      registerGuild(II, RI) {
        this.guildNameCache[II] = RI
      }
      async authenticate(II) {
        return this.discordSdk.commands.authenticate({
          access_token: II
        }).then((II => null !== II))
      }
      async getUserLocale() {
        try {
          const {
            locale: II
          } = await this.discordSdk.commands.userSettingsGetLocale();
          return II
        } catch (II) {
          return console.error("Failed to get user locale from Discord:", II.stack), null
        }
      }
      async getChannelName(II) {
        return this.discordSdk.commands.getChannel({
          channel_id: II
        }).then((II => II.name)).catch((II => "Your Current Discord Chat"))
      }
      async getDiscordContextFromChannelId(II) {
        const RI = await this.getChannelName(II);
        return QI.g.from({
          type: QI.b.DM,
          channelId: II,
          channelName: RI
        })
      }
      getDiscordContextFromGuildId(II) {
        const RI = this.guildNameCache[II];
        return (0, eI.L)(RI) ? null : QI.d.from({
          type: QI.b.GUILD,
          guildId: II,
          guildName: RI
        })
      }
      async getCurrentDiscordContext() {
        const {
          channelId: II,
          guildId: RI
        } = this.getCurrentChannelAndGuild();
        return null !== RI ? this.getDiscordContextFromGuildId(RI) : null !== II ? this.getDiscordContextFromChannelId(II) : null
      }
      exit(II) {
        console.log("Exiting Discord Activity:", II), this.discordSdk.close(qI.CLOSE_NORMAL, II)
      }
      isMobilePlatform() {
        return this.discordSdk.platform === WI.g.MOBILE
      }
      applyDiscordSafeAreaNotch() {
        const II = getComputedStyle(document.documentElement),
          RI = (RI, sI) => {
            const WI = parseFloat(II.getPropertyValue(`--discord-safe-area-inset-${RI}`));
            return isNaN(WI) || 0 === sI ? 0 : WI / sI * 100
          };
        AI.b.set({
          notchSize: {
            top: RI("top", window.innerHeight),
            right: Math.max(RI("right", window.innerWidth), 7),
            bottom: 0,
            left: RI("left", window.innerWidth)
          }
        })
      }
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);