export const id = 167;
export const ids = [167];
export const modules = {
  7690: (XX, RX, CX) => {
    CX.r(RX), CX.d(RX, {
      BloxdDiscordActivitySdk: () => TX
    });
    var fX = CX(7694),
      aX = CX(1317),
      nX = CX(1275),
      AX = CX(685),
      oX = CX(1335),
      iX = CX(1926),
      LX = CX(1459),
      cX = CX(879),
      dX = CX(23),
      hX = CX(1293),
      PX = CX(3371),
      GX = function(XX) {
        return XX.APPLICATION_COMMANDS = "applications.commands", XX.IDENTIFY = "identify", XX.EMAIL = "email", XX.GUILDS = "guilds", XX.READ_DM_CHANNELS = "dm_channels.read", XX.WRITE_ACTIVITIES = "rpc.activities.write", XX
      }(GX || {}),
      NX = function(XX) {
        return XX[XX.CLOSE_NORMAL = 1e3] = "CLOSE_NORMAL", XX[XX.CLOSE_UNSUPPORTED = 1003] = "CLOSE_UNSUPPORTED", XX[XX.CLOSE_ABNORMAL = 1006] = "CLOSE_ABNORMAL", XX[XX.INVALID_CLIENTID = 4e3] = "INVALID_CLIENTID", XX[XX.INVALID_ORIGIN = 4001] = "INVALID_ORIGIN", XX[XX.RATELIMITED = 4002] = "RATELIMITED", XX[XX.TOKEN_REVOKED = 4003] = "TOKEN_REVOKED", XX[XX.INVALID_VERSION = 4004] = "INVALID_VERSION", XX[XX.INVALID_ENCODING = 4005] = "INVALID_ENCODING", XX
      }(NX || {}),
      eX = function(XX) {
        return XX[XX.PLAYING = 0] = "PLAYING", XX[XX.STREAMING = 1] = "STREAMING", XX[XX.LISTENING = 2] = "LISTENING", XX[XX.WATCHING = 3] = "WATCHING", XX[XX.CUSTOM = 4] = "CUSTOM", XX[XX.COMPETING = 5] = "COMPETING", XX
      }(eX || {});
    const bX = {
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
        Adventure: "Adventuring",
        Other: "Being mischievous"
      },
      QX = {
        goalRush: "Playing",
        heroesvbrainrots: "Battling",
        hideseek: "Playing",
        bingo: "Playing"
      };
    class TX {
      constructor(XX) {
        this.discordSdk = XX, this.guildNameCache = {}, this.startTime = Date.now(), this.cachedAccessToken = null, this.activityUpdateId = 0
      }
      static async setup() {
        console.log("Setting up Discord SDK with client id", hX.e.discordClientID);
        const XX = new fX.e(hX.e.discordClientID);
        let RX = !1;
        setTimeout((() => {
          RX || (console.warn("Discord SDK took too long to initialize"), (0, iX.reloadBloxd)())
        }), 15e3), await XX.ready(), RX = !0;
        try {
          const {
            enabled: RX
          } = await XX.commands.encourageHardwareAcceleration();
          RX || console.warn("Hardware acceleration not enabled in the Discord client")
        } catch (aX) {
          console.error("Failed to encourage hardware acceleration in the Discord client", aX)
        }
        const CX = new TX(XX);
        return CX.isMobilePlatform() && (CX.applyDiscordSafeAreaNotch(), window.addEventListener("resize", (() => {
          CX.applyDiscordSafeAreaNotch()
        }))), CX
      }
      async updateActivityDescription(XX) {
        const RX = ++this.activityUpdateId;
        let CX, fX;
        switch (XX) {
          case "homePage":
            CX = "Chilling in the Main Menu";
            break;
          case "inGame": {
            const XX = await this.getInGameDescriptions();
            CX = XX.primary, fX = XX.secondary;
            break
          }
        }
        RX === this.activityUpdateId && await this.discordSdk.commands.setActivity({
          activity: {
            type: eX.PLAYING,
            details: CX,
            state: fX,
            assets: {
              large_image: "icon",
              large_text: CX
            },
            timestamps: {
              start: this.startTime
            }
          }
        }).catch((XX => {
          console.error(`Failed to update Discord activity rich presence with description="${CX}":`, XX)
        }))
      }
      async getInGameDescriptions() {
        const XX = (0, LX.b)(),
          {
            verb: RX,
            title: CX
          } = await this.getGameVerbAndTitle(XX.requestedGameNameWithVariation);
        if ((0, LX.d)(XX)) return {
          primary: `${RX} in a Discord World`
        };
        const fX = `${RX} in ${CX}`;
        return (0, AX.E)(XX.lobbyName) ? {
          primary: fX
        } : {
          primary: fX,
          secondary: `Lobby ${XX.lobbyName}`
        }
      }
      async getGameVerbAndTitle(XX) {
        var RX;
        const CX = "Playing";
        if ((0, AX.E)(XX)) return {
          verb: CX,
          title: "Bloxd"
        };
        const fX = (0, cX.m)(XX);
        var aX;
        if (null !== fX) return {
          verb: null !== (aX = QX[XX]) && void 0 !== aX ? aX : bX[fX.type],
          title: await (0, nX.B)(oX.b.ENGLISH, fX.title)
        };
        const iX = await (0, PX.c)(XX);
        return {
          verb: null !== (RX = iX && bX[iX.gameCategory]) && void 0 !== RX ? RX : CX,
          title: (null === iX || void 0 === iX ? void 0 : iX.name) || "a Custom World"
        }
      }
      getCurrentChannelType() {
        const {
          channelId: XX,
          guildId: RX
        } = this.getCurrentChannelAndGuild();
        return null !== RX ? aX.b.GUILD : null !== XX ? aX.b.DM : null
      }
      getRequiredScopeForCurrentChannel() {
        const XX = this.getCurrentChannelType(),
          RX = [GX.APPLICATION_COMMANDS, GX.IDENTIFY, GX.EMAIL, GX.GUILDS, GX.WRITE_ACTIVITIES];
        switch (XX) {
          case aX.b.DM:
          case aX.b.GUILD:
            return [...RX];
          default:
            throw new Error(`Unknown Discord channel type: ${XX}`)
        }
      }
      getCurrentChannelAndGuild() {
        const {
          channelId: XX,
          guildId: RX
        } = this.discordSdk;
        return {
          channelId: null !== XX && void 0 !== XX ? XX : null,
          guildId: null !== RX && void 0 !== RX ? RX : null
        }
      }
      getInstanceId() {
        return this.discordSdk.instanceId
      }
      async askDiscordUserForAuthorization() {
        const XX = this.getRequiredScopeForCurrentChannel(),
          {
            code: RX
          } = await this.discordSdk.commands.authorize({
            client_id: hX.e.discordClientID,
            response_type: "code",
            state: "",
            prompt: "none",
            scope: XX
          });
        return RX
      }
      getCachedAccessToken() {
        return this.cachedAccessToken
      }
      setCachedAccessToken(XX) {
        this.cachedAccessToken = XX
      }
      registerGuild(XX, RX) {
        this.guildNameCache[XX] = RX
      }
      async authenticate(XX) {
        return this.discordSdk.commands.authenticate({
          access_token: XX
        }).then((XX => null !== XX))
      }
      async getUserLocale() {
        try {
          const {
            locale: XX
          } = await this.discordSdk.commands.userSettingsGetLocale();
          return XX
        } catch (XX) {
          return console.error("Failed to get user locale from Discord:", XX.stack), null
        }
      }
      async getChannelName(XX) {
        return this.discordSdk.commands.getChannel({
          channel_id: XX
        }).then((XX => XX.name)).catch((XX => "Your Current Discord Chat"))
      }
      async getDiscordContextFromChannelId(XX) {
        const RX = await this.getChannelName(XX);
        return aX.e.from({
          type: aX.b.DM,
          channelId: XX,
          channelName: RX
        })
      }
      getDiscordContextFromGuildId(XX) {
        const RX = this.guildNameCache[XX];
        return (0, AX.E)(RX) ? null : aX.d.from({
          type: aX.b.GUILD,
          guildId: XX,
          guildName: RX
        })
      }
      async getCurrentDiscordContext() {
        const {
          channelId: XX,
          guildId: RX
        } = this.getCurrentChannelAndGuild();
        return null !== RX ? this.getDiscordContextFromGuildId(RX) : null !== XX ? this.getDiscordContextFromChannelId(XX) : null
      }
      exit(XX) {
        console.log("Exiting Discord Activity:", XX), this.discordSdk.close(NX.CLOSE_NORMAL, XX)
      }
      isMobilePlatform() {
        return this.discordSdk.platform === fX.f.MOBILE
      }
      applyDiscordSafeAreaNotch() {
        const XX = getComputedStyle(document.documentElement),
          RX = (RX, CX) => {
            const fX = parseFloat(XX.getPropertyValue(`--discord-safe-area-inset-${RX}`));
            return isNaN(fX) || 0 === CX ? 0 : fX / CX * 100
          };
        dX.d.set({
          notchSize: {
            top: RX("top", window.innerHeight),
            right: Math.max(RX("right", window.innerWidth), 7),
            bottom: 0,
            left: RX("left", window.innerWidth)
          }
        })
      }
    }
  }
};
Object.freeze(modules);
for (const XX in modules) Object.freeze(modules[XX]);