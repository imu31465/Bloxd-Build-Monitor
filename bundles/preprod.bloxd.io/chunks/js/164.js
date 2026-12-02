export const id = 164;
export const ids = [164];
export const modules = {
  8178: (VV, XV, PV) => {
    PV.r(XV), PV.d(XV, {
      BloxdDiscordActivitySdk: () => sV
    });
    var tV = PV(8186),
      pV = PV(1382),
      fV = PV(1338),
      IV = PV(674),
      SV = PV(1406),
      gV = PV(2068),
      jV = PV(1559),
      ZV = PV(961),
      cV = PV(24),
      bV = PV(1353),
      kV = PV(3631),
      LV = function(VV) {
        return VV.APPLICATION_COMMANDS = "applications.commands", VV.IDENTIFY = "identify", VV.EMAIL = "email", VV.GUILDS = "guilds", VV.READ_DM_CHANNELS = "dm_channels.read", VV.WRITE_ACTIVITIES = "rpc.activities.write", VV
      }(LV || {}),
      TV = function(VV) {
        return VV[VV.CLOSE_NORMAL = 1e3] = "CLOSE_NORMAL", VV[VV.CLOSE_UNSUPPORTED = 1003] = "CLOSE_UNSUPPORTED", VV[VV.CLOSE_ABNORMAL = 1006] = "CLOSE_ABNORMAL", VV[VV.INVALID_CLIENTID = 4e3] = "INVALID_CLIENTID", VV[VV.INVALID_ORIGIN = 4001] = "INVALID_ORIGIN", VV[VV.RATELIMITED = 4002] = "RATELIMITED", VV[VV.TOKEN_REVOKED = 4003] = "TOKEN_REVOKED", VV[VV.INVALID_VERSION = 4004] = "INVALID_VERSION", VV[VV.INVALID_ENCODING = 4005] = "INVALID_ENCODING", VV
      }(TV || {}),
      wV = function(VV) {
        return VV[VV.PLAYING = 0] = "PLAYING", VV[VV.STREAMING = 1] = "STREAMING", VV[VV.LISTENING = 2] = "LISTENING", VV[VV.WATCHING = 3] = "WATCHING", VV[VV.CUSTOM = 4] = "CUSTOM", VV[VV.COMPETING = 5] = "COMPETING", VV
      }(wV || {});
    const nV = {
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
      eV = {
        goalRush: "Playing",
        heroesvbrainrots: "Battling",
        hideseek: "Playing",
        bingo: "Playing"
      };
    class sV {
      constructor(VV) {
        this.discordSdk = VV, this.guildNameCache = {}, this.startTime = Date.now(), this.cachedAccessToken = null, this.activityUpdateId = 0
      }
      static async setup() {
        console.log("Setting up Discord SDK with client id", bV.d.discordClientID);
        const VV = new tV.b(bV.d.discordClientID);
        let XV = !1;
        setTimeout((() => {
          XV || (console.warn("Discord SDK took too long to initialize"), (0, gV.reloadBloxd)())
        }), 15e3), await VV.ready(), XV = !0;
        try {
          const {
            enabled: XV
          } = await VV.commands.encourageHardwareAcceleration();
          XV || console.warn("Hardware acceleration not enabled in the Discord client")
        } catch (pV) {
          console.error("Failed to encourage hardware acceleration in the Discord client", pV)
        }
        const PV = new sV(VV);
        return PV.isMobilePlatform() && (PV.applyDiscordSafeAreaNotch(), window.addEventListener("resize", (() => {
          PV.applyDiscordSafeAreaNotch()
        }))), PV
      }
      async updateActivityDescription(VV) {
        const XV = ++this.activityUpdateId;
        let PV, tV;
        switch (VV) {
          case "homePage":
            PV = "Chilling in the Main Menu";
            break;
          case "inGame": {
            const VV = await this.getInGameDescriptions();
            PV = VV.primary, tV = VV.secondary;
            break
          }
        }
        XV === this.activityUpdateId && await this.discordSdk.commands.setActivity({
          activity: {
            type: wV.PLAYING,
            details: PV,
            state: tV,
            assets: {
              large_image: "icon",
              large_text: PV
            },
            timestamps: {
              start: this.startTime
            }
          }
        }).catch((VV => {
          console.error(`Failed to update Discord activity rich presence with description="${PV}":`, VV)
        }))
      }
      async getInGameDescriptions() {
        const VV = (0, jV.d)(),
          {
            verb: XV,
            title: PV
          } = await this.getGameVerbAndTitle(VV.requestedGameNameWithVariation);
        if ((0, jV.g)(VV)) return {
          primary: `${XV} in a Discord World`
        };
        const tV = `${XV} in ${PV}`;
        return (0, IV.K)(VV.lobbyName) ? {
          primary: tV
        } : {
          primary: tV,
          secondary: `Lobby ${VV.lobbyName}`
        }
      }
      async getGameVerbAndTitle(VV) {
        var XV;
        const PV = "Playing";
        if ((0, IV.K)(VV)) return {
          verb: PV,
          title: "Bloxd"
        };
        const tV = (0, ZV.j)(VV);
        var pV;
        if (null !== tV) return {
          verb: null !== (pV = eV[VV]) && void 0 !== pV ? pV : nV[tV.type],
          title: await (0, fV.E)(SV.d.ENGLISH, tV.title)
        };
        const gV = await (0, kV.d)(VV);
        return {
          verb: null !== (XV = gV && nV[gV.gameCategory]) && void 0 !== XV ? XV : PV,
          title: (null === gV || void 0 === gV ? void 0 : gV.name) || "a Custom World"
        }
      }
      getCurrentChannelType() {
        const {
          channelId: VV,
          guildId: XV
        } = this.getCurrentChannelAndGuild();
        return null !== XV ? pV.d.GUILD : null !== VV ? pV.d.DM : null
      }
      getRequiredScopeForCurrentChannel() {
        const VV = this.getCurrentChannelType(),
          XV = [LV.APPLICATION_COMMANDS, LV.IDENTIFY, LV.EMAIL, LV.GUILDS, LV.WRITE_ACTIVITIES];
        switch (VV) {
          case pV.d.DM:
          case pV.d.GUILD:
            return [...XV];
          default:
            throw new Error(`Unknown Discord channel type: ${VV}`)
        }
      }
      getCurrentChannelAndGuild() {
        const {
          channelId: VV,
          guildId: XV
        } = this.discordSdk;
        return {
          channelId: null !== VV && void 0 !== VV ? VV : null,
          guildId: null !== XV && void 0 !== XV ? XV : null
        }
      }
      getInstanceId() {
        return this.discordSdk.instanceId
      }
      async askDiscordUserForAuthorization() {
        const VV = this.getRequiredScopeForCurrentChannel(),
          {
            code: XV
          } = await this.discordSdk.commands.authorize({
            client_id: bV.d.discordClientID,
            response_type: "code",
            state: "",
            prompt: "none",
            scope: VV
          });
        return XV
      }
      getCachedAccessToken() {
        return this.cachedAccessToken
      }
      setCachedAccessToken(VV) {
        this.cachedAccessToken = VV
      }
      registerGuild(VV, XV) {
        this.guildNameCache[VV] = XV
      }
      async authenticate(VV) {
        return this.discordSdk.commands.authenticate({
          access_token: VV
        }).then((VV => null !== VV))
      }
      async getUserLocale() {
        try {
          const {
            locale: VV
          } = await this.discordSdk.commands.userSettingsGetLocale();
          return VV
        } catch (VV) {
          return console.error("Failed to get user locale from Discord:", VV.stack), null
        }
      }
      async getChannelName(VV) {
        return this.discordSdk.commands.getChannel({
          channel_id: VV
        }).then((VV => VV.name)).catch((VV => "Your Current Discord Chat"))
      }
      async getDiscordContextFromChannelId(VV) {
        const XV = await this.getChannelName(VV);
        return pV.i.from({
          type: pV.d.DM,
          channelId: VV,
          channelName: XV
        })
      }
      getDiscordContextFromGuildId(VV) {
        const XV = this.guildNameCache[VV];
        return (0, IV.K)(XV) ? null : pV.f.from({
          type: pV.d.GUILD,
          guildId: VV,
          guildName: XV
        })
      }
      async getCurrentDiscordContext() {
        const {
          channelId: VV,
          guildId: XV
        } = this.getCurrentChannelAndGuild();
        return null !== XV ? this.getDiscordContextFromGuildId(XV) : null !== VV ? this.getDiscordContextFromChannelId(VV) : null
      }
      exit(VV) {
        console.log("Exiting Discord Activity:", VV), this.discordSdk.close(TV.CLOSE_NORMAL, VV)
      }
      isMobilePlatform() {
        return this.discordSdk.platform === tV.e.MOBILE
      }
      applyDiscordSafeAreaNotch() {
        const VV = getComputedStyle(document.documentElement),
          XV = (XV, PV) => {
            const tV = parseFloat(VV.getPropertyValue(`--discord-safe-area-inset-${XV}`));
            return isNaN(tV) || 0 === PV ? 0 : tV / PV * 100
          };
        cV.b.set({
          notchSize: {
            top: XV("top", window.innerHeight),
            right: Math.max(XV("right", window.innerWidth), 7),
            bottom: 0,
            left: XV("left", window.innerWidth)
          }
        })
      }
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);