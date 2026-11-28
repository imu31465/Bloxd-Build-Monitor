export const id = 167;
export const ids = [167];
export const modules = {
  7785: (JJ, ZJ, cJ) => {
    cJ.r(ZJ), cJ.d(ZJ, {
      BloxdDiscordActivitySdk: () => jJ
    });
    var eJ = cJ(7787),
      sJ = cJ(1250),
      nJ = cJ(1201),
      WJ = cJ(640),
      PJ = cJ(1278),
      xJ = cJ(1880),
      FJ = cJ(1385),
      iJ = cJ(829),
      hJ = cJ(16),
      SJ = cJ(1220),
      RJ = cJ(3376),
      CJ = function(JJ) {
        return JJ.APPLICATION_COMMANDS = "applications.commands", JJ.IDENTIFY = "identify", JJ.EMAIL = "email", JJ.GUILDS = "guilds", JJ.READ_DM_CHANNELS = "dm_channels.read", JJ.WRITE_ACTIVITIES = "rpc.activities.write", JJ
      }(CJ || {}),
      tJ = function(JJ) {
        return JJ[JJ.CLOSE_NORMAL = 1e3] = "CLOSE_NORMAL", JJ[JJ.CLOSE_UNSUPPORTED = 1003] = "CLOSE_UNSUPPORTED", JJ[JJ.CLOSE_ABNORMAL = 1006] = "CLOSE_ABNORMAL", JJ[JJ.INVALID_CLIENTID = 4e3] = "INVALID_CLIENTID", JJ[JJ.INVALID_ORIGIN = 4001] = "INVALID_ORIGIN", JJ[JJ.RATELIMITED = 4002] = "RATELIMITED", JJ[JJ.TOKEN_REVOKED = 4003] = "TOKEN_REVOKED", JJ[JJ.INVALID_VERSION = 4004] = "INVALID_VERSION", JJ[JJ.INVALID_ENCODING = 4005] = "INVALID_ENCODING", JJ
      }(tJ || {}),
      gJ = function(JJ) {
        return JJ[JJ.PLAYING = 0] = "PLAYING", JJ[JJ.STREAMING = 1] = "STREAMING", JJ[JJ.LISTENING = 2] = "LISTENING", JJ[JJ.WATCHING = 3] = "WATCHING", JJ[JJ.CUSTOM = 4] = "CUSTOM", JJ[JJ.COMPETING = 5] = "COMPETING", JJ
      }(gJ || {});
    const pJ = {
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
      qJ = {
        goalRush: "Playing",
        heroesvbrainrots: "Battling",
        hideseek: "Playing",
        bingo: "Playing"
      };
    class jJ {
      constructor(JJ) {
        this.discordSdk = JJ, this.guildNameCache = {}, this.startTime = Date.now(), this.cachedAccessToken = null, this.activityUpdateId = 0
      }
      static async setup() {
        console.log("Setting up Discord SDK with client id", SJ.e.discordClientID);
        const JJ = new eJ.c(SJ.e.discordClientID);
        let ZJ = !1;
        setTimeout((() => {
          ZJ || (console.warn("Discord SDK took too long to initialize"), (0, xJ.reloadBloxd)())
        }), 15e3), await JJ.ready(), ZJ = !0;
        try {
          const {
            enabled: ZJ
          } = await JJ.commands.encourageHardwareAcceleration();
          ZJ || console.warn("Hardware acceleration not enabled in the Discord client")
        } catch (sJ) {
          console.error("Failed to encourage hardware acceleration in the Discord client", sJ)
        }
        const cJ = new jJ(JJ);
        return cJ.isMobilePlatform() && (cJ.applyDiscordSafeAreaNotch(), window.addEventListener("resize", (() => {
          cJ.applyDiscordSafeAreaNotch()
        }))), cJ
      }
      async updateActivityDescription(JJ) {
        const ZJ = ++this.activityUpdateId;
        let cJ, eJ;
        switch (JJ) {
          case "homePage":
            cJ = "Chilling in the Main Menu";
            break;
          case "inGame": {
            const JJ = await this.getInGameDescriptions();
            cJ = JJ.primary, eJ = JJ.secondary;
            break
          }
        }
        ZJ === this.activityUpdateId && await this.discordSdk.commands.setActivity({
          activity: {
            type: gJ.PLAYING,
            details: cJ,
            state: eJ,
            assets: {
              large_image: "icon",
              large_text: cJ
            },
            timestamps: {
              start: this.startTime
            }
          }
        }).catch((JJ => {
          console.error(`Failed to update Discord activity rich presence with description="${cJ}":`, JJ)
        }))
      }
      async getInGameDescriptions() {
        const JJ = (0, FJ.b)(),
          {
            verb: ZJ,
            title: cJ
          } = await this.getGameVerbAndTitle(JJ.requestedGameNameWithVariation);
        if ((0, FJ.h)(JJ)) return {
          primary: `${ZJ} in a Discord World`
        };
        const eJ = `${ZJ} in ${cJ}`;
        return (0, WJ.G)(JJ.lobbyName) ? {
          primary: eJ
        } : {
          primary: eJ,
          secondary: `Lobby ${JJ.lobbyName}`
        }
      }
      async getGameVerbAndTitle(JJ) {
        var ZJ;
        const cJ = "Playing";
        if ((0, WJ.G)(JJ)) return {
          verb: cJ,
          title: "Bloxd"
        };
        const eJ = (0, iJ.o)(JJ);
        var sJ;
        if (null !== eJ) return {
          verb: null !== (sJ = qJ[JJ]) && void 0 !== sJ ? sJ : pJ[eJ.type],
          title: await (0, nJ.w)(PJ.c.ENGLISH, eJ.title)
        };
        const xJ = await (0, RJ.e)(JJ);
        return {
          verb: null !== (ZJ = xJ && pJ[xJ.gameCategory]) && void 0 !== ZJ ? ZJ : cJ,
          title: (null === xJ || void 0 === xJ ? void 0 : xJ.name) || "a Custom World"
        }
      }
      getCurrentChannelType() {
        const {
          channelId: JJ,
          guildId: ZJ
        } = this.getCurrentChannelAndGuild();
        return null !== ZJ ? sJ.e.GUILD : null !== JJ ? sJ.e.DM : null
      }
      getRequiredScopeForCurrentChannel() {
        const JJ = this.getCurrentChannelType(),
          ZJ = [CJ.APPLICATION_COMMANDS, CJ.IDENTIFY, CJ.EMAIL, CJ.GUILDS, CJ.WRITE_ACTIVITIES];
        switch (JJ) {
          case sJ.e.DM:
          case sJ.e.GUILD:
            return [...ZJ];
          default:
            throw new Error(`Unknown Discord channel type: ${JJ}`)
        }
      }
      getCurrentChannelAndGuild() {
        const {
          channelId: JJ,
          guildId: ZJ
        } = this.discordSdk;
        return {
          channelId: null !== JJ && void 0 !== JJ ? JJ : null,
          guildId: null !== ZJ && void 0 !== ZJ ? ZJ : null
        }
      }
      getInstanceId() {
        return this.discordSdk.instanceId
      }
      async askDiscordUserForAuthorization() {
        const JJ = this.getRequiredScopeForCurrentChannel(),
          {
            code: ZJ
          } = await this.discordSdk.commands.authorize({
            client_id: SJ.e.discordClientID,
            response_type: "code",
            state: "",
            prompt: "none",
            scope: JJ
          });
        return ZJ
      }
      getCachedAccessToken() {
        return this.cachedAccessToken
      }
      setCachedAccessToken(JJ) {
        this.cachedAccessToken = JJ
      }
      registerGuild(JJ, ZJ) {
        this.guildNameCache[JJ] = ZJ
      }
      async authenticate(JJ) {
        return this.discordSdk.commands.authenticate({
          access_token: JJ
        }).then((JJ => null !== JJ))
      }
      async getUserLocale() {
        try {
          const {
            locale: JJ
          } = await this.discordSdk.commands.userSettingsGetLocale();
          return JJ
        } catch (JJ) {
          return console.error("Failed to get user locale from Discord:", JJ.stack), null
        }
      }
      async getChannelName(JJ) {
        return this.discordSdk.commands.getChannel({
          channel_id: JJ
        }).then((JJ => JJ.name)).catch((JJ => "Your Current Discord Chat"))
      }
      async getDiscordContextFromChannelId(JJ) {
        const ZJ = await this.getChannelName(JJ);
        return sJ.j.from({
          type: sJ.e.DM,
          channelId: JJ,
          channelName: ZJ
        })
      }
      getDiscordContextFromGuildId(JJ) {
        const ZJ = this.guildNameCache[JJ];
        return (0, WJ.G)(ZJ) ? null : sJ.f.from({
          type: sJ.e.GUILD,
          guildId: JJ,
          guildName: ZJ
        })
      }
      async getCurrentDiscordContext() {
        const {
          channelId: JJ,
          guildId: ZJ
        } = this.getCurrentChannelAndGuild();
        return null !== ZJ ? this.getDiscordContextFromGuildId(ZJ) : null !== JJ ? this.getDiscordContextFromChannelId(JJ) : null
      }
      exit(JJ) {
        console.log("Exiting Discord Activity:", JJ), this.discordSdk.close(tJ.CLOSE_NORMAL, JJ)
      }
      isMobilePlatform() {
        return this.discordSdk.platform === eJ.d.MOBILE
      }
      applyDiscordSafeAreaNotch() {
        const JJ = getComputedStyle(document.documentElement),
          ZJ = (ZJ, cJ) => {
            const eJ = parseFloat(JJ.getPropertyValue(`--discord-safe-area-inset-${ZJ}`));
            return isNaN(eJ) || 0 === cJ ? 0 : eJ / cJ * 100
          };
        hJ.d.set({
          notchSize: {
            top: ZJ("top", window.innerHeight),
            right: Math.max(ZJ("right", window.innerWidth), 7),
            bottom: 0,
            left: ZJ("left", window.innerWidth)
          }
        })
      }
    }
  }
};
Object.freeze(modules);
for (const JJ in modules) Object.freeze(modules[JJ]);