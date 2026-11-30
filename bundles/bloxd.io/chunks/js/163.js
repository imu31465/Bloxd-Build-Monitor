export const id = 163;
export const ids = [163];
export const modules = {
  7954: (CC, DC, lC) => {
    lC.r(DC), lC.d(DC, {
      BloxdDiscordActivitySdk: () => RC
    });
    var oC = lC(7960),
      aC = lC(1361),
      PC = lC(1312),
      AC = lC(702),
      KC = lC(1386),
      LC = lC(2004),
      vC = lC(1541),
      bC = lC(907),
      cC = lC(22),
      hC = lC(1323),
      kC = lC(3466),
      QC = function(CC) {
        return CC.APPLICATION_COMMANDS = "applications.commands", CC.IDENTIFY = "identify", CC.EMAIL = "email", CC.GUILDS = "guilds", CC.READ_DM_CHANNELS = "dm_channels.read", CC.WRITE_ACTIVITIES = "rpc.activities.write", CC
      }(QC || {}),
      rC = function(CC) {
        return CC[CC.CLOSE_NORMAL = 1e3] = "CLOSE_NORMAL", CC[CC.CLOSE_UNSUPPORTED = 1003] = "CLOSE_UNSUPPORTED", CC[CC.CLOSE_ABNORMAL = 1006] = "CLOSE_ABNORMAL", CC[CC.INVALID_CLIENTID = 4e3] = "INVALID_CLIENTID", CC[CC.INVALID_ORIGIN = 4001] = "INVALID_ORIGIN", CC[CC.RATELIMITED = 4002] = "RATELIMITED", CC[CC.TOKEN_REVOKED = 4003] = "TOKEN_REVOKED", CC[CC.INVALID_VERSION = 4004] = "INVALID_VERSION", CC[CC.INVALID_ENCODING = 4005] = "INVALID_ENCODING", CC
      }(rC || {}),
      yC = function(CC) {
        return CC[CC.PLAYING = 0] = "PLAYING", CC[CC.STREAMING = 1] = "STREAMING", CC[CC.LISTENING = 2] = "LISTENING", CC[CC.WATCHING = 3] = "WATCHING", CC[CC.CUSTOM = 4] = "CUSTOM", CC[CC.COMPETING = 5] = "COMPETING", CC
      }(yC || {});
    const iC = {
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
      XC = {
        goalRush: "Playing",
        heroesvbrainrots: "Battling",
        hideseek: "Playing",
        bingo: "Playing"
      };
    class RC {
      constructor(CC) {
        this.discordSdk = CC, this.guildNameCache = {}, this.startTime = Date.now(), this.cachedAccessToken = null, this.activityUpdateId = 0
      }
      static async setup() {
        console.log("Setting up Discord SDK with client id", hC.c.discordClientID);
        const CC = new oC.c(hC.c.discordClientID);
        let DC = !1;
        setTimeout((() => {
          DC || (console.warn("Discord SDK took too long to initialize"), (0, LC.reloadBloxd)())
        }), 15e3), await CC.ready(), DC = !0;
        try {
          const {
            enabled: DC
          } = await CC.commands.encourageHardwareAcceleration();
          DC || console.warn("Hardware acceleration not enabled in the Discord client")
        } catch (aC) {
          console.error("Failed to encourage hardware acceleration in the Discord client", aC)
        }
        const lC = new RC(CC);
        return lC.isMobilePlatform() && (lC.applyDiscordSafeAreaNotch(), window.addEventListener("resize", (() => {
          lC.applyDiscordSafeAreaNotch()
        }))), lC
      }
      async updateActivityDescription(CC) {
        const DC = ++this.activityUpdateId;
        let lC, oC;
        switch (CC) {
          case "homePage":
            lC = "Chilling in the Main Menu";
            break;
          case "inGame": {
            const CC = await this.getInGameDescriptions();
            lC = CC.primary, oC = CC.secondary;
            break
          }
        }
        DC === this.activityUpdateId && await this.discordSdk.commands.setActivity({
          activity: {
            type: yC.PLAYING,
            details: lC,
            state: oC,
            assets: {
              large_image: "icon",
              large_text: lC
            },
            timestamps: {
              start: this.startTime
            }
          }
        }).catch((CC => {
          console.error(`Failed to update Discord activity rich presence with description="${lC}":`, CC)
        }))
      }
      async getInGameDescriptions() {
        const CC = (0, vC.e)(),
          {
            verb: DC,
            title: lC
          } = await this.getGameVerbAndTitle(CC.requestedGameNameWithVariation);
        if ((0, vC.g)(CC)) return {
          primary: `${DC} in a Discord World`
        };
        const oC = `${DC} in ${lC}`;
        return (0, AC.O)(CC.lobbyName) ? {
          primary: oC
        } : {
          primary: oC,
          secondary: `Lobby ${CC.lobbyName}`
        }
      }
      async getGameVerbAndTitle(CC) {
        var DC;
        const lC = "Playing";
        if ((0, AC.O)(CC)) return {
          verb: lC,
          title: "Bloxd"
        };
        const oC = (0, bC.h)(CC);
        var aC;
        if (null !== oC) return {
          verb: null !== (aC = XC[CC]) && void 0 !== aC ? aC : iC[oC.type],
          title: await (0, PC.B)(KC.d.ENGLISH, oC.title)
        };
        const LC = await (0, kC.c)(CC);
        return {
          verb: null !== (DC = LC && iC[LC.gameCategory]) && void 0 !== DC ? DC : lC,
          title: (null === LC || void 0 === LC ? void 0 : LC.name) || "a Custom World"
        }
      }
      getCurrentChannelType() {
        const {
          channelId: CC,
          guildId: DC
        } = this.getCurrentChannelAndGuild();
        return null !== DC ? aC.e.GUILD : null !== CC ? aC.e.DM : null
      }
      getRequiredScopeForCurrentChannel() {
        const CC = this.getCurrentChannelType(),
          DC = [QC.APPLICATION_COMMANDS, QC.IDENTIFY, QC.EMAIL, QC.GUILDS, QC.WRITE_ACTIVITIES];
        switch (CC) {
          case aC.e.DM:
          case aC.e.GUILD:
            return [...DC];
          default:
            throw new Error(`Unknown Discord channel type: ${CC}`)
        }
      }
      getCurrentChannelAndGuild() {
        const {
          channelId: CC,
          guildId: DC
        } = this.discordSdk;
        return {
          channelId: null !== CC && void 0 !== CC ? CC : null,
          guildId: null !== DC && void 0 !== DC ? DC : null
        }
      }
      getInstanceId() {
        return this.discordSdk.instanceId
      }
      async askDiscordUserForAuthorization() {
        const CC = this.getRequiredScopeForCurrentChannel(),
          {
            code: DC
          } = await this.discordSdk.commands.authorize({
            client_id: hC.c.discordClientID,
            response_type: "code",
            state: "",
            prompt: "none",
            scope: CC
          });
        return DC
      }
      getCachedAccessToken() {
        return this.cachedAccessToken
      }
      setCachedAccessToken(CC) {
        this.cachedAccessToken = CC
      }
      registerGuild(CC, DC) {
        this.guildNameCache[CC] = DC
      }
      async authenticate(CC) {
        return this.discordSdk.commands.authenticate({
          access_token: CC
        }).then((CC => null !== CC))
      }
      async getUserLocale() {
        try {
          const {
            locale: CC
          } = await this.discordSdk.commands.userSettingsGetLocale();
          return CC
        } catch (CC) {
          return console.error("Failed to get user locale from Discord:", CC.stack), null
        }
      }
      async getChannelName(CC) {
        return this.discordSdk.commands.getChannel({
          channel_id: CC
        }).then((CC => CC.name)).catch((CC => "Your Current Discord Chat"))
      }
      async getDiscordContextFromChannelId(CC) {
        const DC = await this.getChannelName(CC);
        return aC.l.from({
          type: aC.e.DM,
          channelId: CC,
          channelName: DC
        })
      }
      getDiscordContextFromGuildId(CC) {
        const DC = this.guildNameCache[CC];
        return (0, AC.O)(DC) ? null : aC.i.from({
          type: aC.e.GUILD,
          guildId: CC,
          guildName: DC
        })
      }
      async getCurrentDiscordContext() {
        const {
          channelId: CC,
          guildId: DC
        } = this.getCurrentChannelAndGuild();
        return null !== DC ? this.getDiscordContextFromGuildId(DC) : null !== CC ? this.getDiscordContextFromChannelId(CC) : null
      }
      exit(CC) {
        console.log("Exiting Discord Activity:", CC), this.discordSdk.close(rC.CLOSE_NORMAL, CC)
      }
      isMobilePlatform() {
        return this.discordSdk.platform === oC.e.MOBILE
      }
      applyDiscordSafeAreaNotch() {
        const CC = getComputedStyle(document.documentElement),
          DC = (DC, lC) => {
            const oC = parseFloat(CC.getPropertyValue(`--discord-safe-area-inset-${DC}`));
            return isNaN(oC) || 0 === lC ? 0 : oC / lC * 100
          };
        cC.e.set({
          notchSize: {
            top: DC("top", window.innerHeight),
            right: Math.max(DC("right", window.innerWidth), 7),
            bottom: 0,
            left: DC("left", window.innerWidth)
          }
        })
      }
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);