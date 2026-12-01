export const id = 167;
export const ids = [167];
export const modules = {
  8044: (FF, jF, pF) => {
    pF.r(jF), pF.d(jF, {
      BloxdDiscordActivitySdk: () => RF
    });
    var HF = pF(8049),
      oF = pF(1354),
      vF = pF(1314),
      WF = pF(654),
      tF = pF(1389),
      KF = pF(2007),
      zF = pF(1518),
      CF = pF(930),
      qF = pF(20),
      gF = pF(1329),
      iF = pF(3442),
      lF = function(FF) {
        return FF.APPLICATION_COMMANDS = "applications.commands", FF.IDENTIFY = "identify", FF.EMAIL = "email", FF.GUILDS = "guilds", FF.READ_DM_CHANNELS = "dm_channels.read", FF.WRITE_ACTIVITIES = "rpc.activities.write", FF
      }(lF || {}),
      sF = function(FF) {
        return FF[FF.CLOSE_NORMAL = 1e3] = "CLOSE_NORMAL", FF[FF.CLOSE_UNSUPPORTED = 1003] = "CLOSE_UNSUPPORTED", FF[FF.CLOSE_ABNORMAL = 1006] = "CLOSE_ABNORMAL", FF[FF.INVALID_CLIENTID = 4e3] = "INVALID_CLIENTID", FF[FF.INVALID_ORIGIN = 4001] = "INVALID_ORIGIN", FF[FF.RATELIMITED = 4002] = "RATELIMITED", FF[FF.TOKEN_REVOKED = 4003] = "TOKEN_REVOKED", FF[FF.INVALID_VERSION = 4004] = "INVALID_VERSION", FF[FF.INVALID_ENCODING = 4005] = "INVALID_ENCODING", FF
      }(sF || {}),
      ZF = function(FF) {
        return FF[FF.PLAYING = 0] = "PLAYING", FF[FF.STREAMING = 1] = "STREAMING", FF[FF.LISTENING = 2] = "LISTENING", FF[FF.WATCHING = 3] = "WATCHING", FF[FF.CUSTOM = 4] = "CUSTOM", FF[FF.COMPETING = 5] = "COMPETING", FF
      }(ZF || {});
    const yF = {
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
      JF = {
        goalRush: "Playing",
        heroesvbrainrots: "Battling",
        hideseek: "Playing",
        bingo: "Playing"
      };
    class RF {
      constructor(FF) {
        this.discordSdk = FF, this.guildNameCache = {}, this.startTime = Date.now(), this.cachedAccessToken = null, this.activityUpdateId = 0
      }
      static async setup() {
        console.log("Setting up Discord SDK with client id", gF.b.discordClientID);
        const FF = new HF.d(gF.b.discordClientID);
        let jF = !1;
        setTimeout((() => {
          jF || (console.warn("Discord SDK took too long to initialize"), (0, KF.reloadBloxd)())
        }), 15e3), await FF.ready(), jF = !0;
        try {
          const {
            enabled: jF
          } = await FF.commands.encourageHardwareAcceleration();
          jF || console.warn("Hardware acceleration not enabled in the Discord client")
        } catch (oF) {
          console.error("Failed to encourage hardware acceleration in the Discord client", oF)
        }
        const pF = new RF(FF);
        return pF.isMobilePlatform() && (pF.applyDiscordSafeAreaNotch(), window.addEventListener("resize", (() => {
          pF.applyDiscordSafeAreaNotch()
        }))), pF
      }
      async updateActivityDescription(FF) {
        const jF = ++this.activityUpdateId;
        let pF, HF;
        switch (FF) {
          case "homePage":
            pF = "Chilling in the Main Menu";
            break;
          case "inGame": {
            const FF = await this.getInGameDescriptions();
            pF = FF.primary, HF = FF.secondary;
            break
          }
        }
        jF === this.activityUpdateId && await this.discordSdk.commands.setActivity({
          activity: {
            type: ZF.PLAYING,
            details: pF,
            state: HF,
            assets: {
              large_image: "icon",
              large_text: pF
            },
            timestamps: {
              start: this.startTime
            }
          }
        }).catch((FF => {
          console.error(`Failed to update Discord activity rich presence with description="${pF}":`, FF)
        }))
      }
      async getInGameDescriptions() {
        const FF = (0, zF.b)(),
          {
            verb: jF,
            title: pF
          } = await this.getGameVerbAndTitle(FF.requestedGameNameWithVariation);
        if ((0, zF.e)(FF)) return {
          primary: `${jF} in a Discord World`
        };
        const HF = `${jF} in ${pF}`;
        return (0, WF.P)(FF.lobbyName) ? {
          primary: HF
        } : {
          primary: HF,
          secondary: `Lobby ${FF.lobbyName}`
        }
      }
      async getGameVerbAndTitle(FF) {
        var jF;
        const pF = "Playing";
        if ((0, WF.P)(FF)) return {
          verb: pF,
          title: "Bloxd"
        };
        const HF = (0, CF.j)(FF);
        var oF;
        if (null !== HF) return {
          verb: null !== (oF = JF[FF]) && void 0 !== oF ? oF : yF[HF.type],
          title: await (0, vF.y)(tF.e.ENGLISH, HF.title)
        };
        const KF = await (0, iF.e)(FF);
        return {
          verb: null !== (jF = KF && yF[KF.gameCategory]) && void 0 !== jF ? jF : pF,
          title: (null === KF || void 0 === KF ? void 0 : KF.name) || "a Custom World"
        }
      }
      getCurrentChannelType() {
        const {
          channelId: FF,
          guildId: jF
        } = this.getCurrentChannelAndGuild();
        return null !== jF ? oF.e.GUILD : null !== FF ? oF.e.DM : null
      }
      getRequiredScopeForCurrentChannel() {
        const FF = this.getCurrentChannelType(),
          jF = [lF.APPLICATION_COMMANDS, lF.IDENTIFY, lF.EMAIL, lF.GUILDS, lF.WRITE_ACTIVITIES];
        switch (FF) {
          case oF.e.DM:
          case oF.e.GUILD:
            return [...jF];
          default:
            throw new Error(`Unknown Discord channel type: ${FF}`)
        }
      }
      getCurrentChannelAndGuild() {
        const {
          channelId: FF,
          guildId: jF
        } = this.discordSdk;
        return {
          channelId: null !== FF && void 0 !== FF ? FF : null,
          guildId: null !== jF && void 0 !== jF ? jF : null
        }
      }
      getInstanceId() {
        return this.discordSdk.instanceId
      }
      async askDiscordUserForAuthorization() {
        const FF = this.getRequiredScopeForCurrentChannel(),
          {
            code: jF
          } = await this.discordSdk.commands.authorize({
            client_id: gF.b.discordClientID,
            response_type: "code",
            state: "",
            prompt: "none",
            scope: FF
          });
        return jF
      }
      getCachedAccessToken() {
        return this.cachedAccessToken
      }
      setCachedAccessToken(FF) {
        this.cachedAccessToken = FF
      }
      registerGuild(FF, jF) {
        this.guildNameCache[FF] = jF
      }
      async authenticate(FF) {
        return this.discordSdk.commands.authenticate({
          access_token: FF
        }).then((FF => null !== FF))
      }
      async getUserLocale() {
        try {
          const {
            locale: FF
          } = await this.discordSdk.commands.userSettingsGetLocale();
          return FF
        } catch (FF) {
          return console.error("Failed to get user locale from Discord:", FF.stack), null
        }
      }
      async getChannelName(FF) {
        return this.discordSdk.commands.getChannel({
          channel_id: FF
        }).then((FF => FF.name)).catch((FF => "Your Current Discord Chat"))
      }
      async getDiscordContextFromChannelId(FF) {
        const jF = await this.getChannelName(FF);
        return oF.l.from({
          type: oF.e.DM,
          channelId: FF,
          channelName: jF
        })
      }
      getDiscordContextFromGuildId(FF) {
        const jF = this.guildNameCache[FF];
        return (0, WF.P)(jF) ? null : oF.h.from({
          type: oF.e.GUILD,
          guildId: FF,
          guildName: jF
        })
      }
      async getCurrentDiscordContext() {
        const {
          channelId: FF,
          guildId: jF
        } = this.getCurrentChannelAndGuild();
        return null !== jF ? this.getDiscordContextFromGuildId(jF) : null !== FF ? this.getDiscordContextFromChannelId(FF) : null
      }
      exit(FF) {
        console.log("Exiting Discord Activity:", FF), this.discordSdk.close(sF.CLOSE_NORMAL, FF)
      }
      isMobilePlatform() {
        return this.discordSdk.platform === HF.g.MOBILE
      }
      applyDiscordSafeAreaNotch() {
        const FF = getComputedStyle(document.documentElement),
          jF = (jF, pF) => {
            const HF = parseFloat(FF.getPropertyValue(`--discord-safe-area-inset-${jF}`));
            return isNaN(HF) || 0 === pF ? 0 : HF / pF * 100
          };
        qF.e.set({
          notchSize: {
            top: jF("top", window.innerHeight),
            right: Math.max(jF("right", window.innerWidth), 7),
            bottom: 0,
            left: jF("left", window.innerWidth)
          }
        })
      }
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);