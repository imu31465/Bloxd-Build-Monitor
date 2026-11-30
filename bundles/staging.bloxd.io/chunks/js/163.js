export const id = 163;
export const ids = [163];
export const modules = {
  7887: (ss, Qs, fs) => {
    fs.r(Qs), fs.d(Qs, {
      BloxdDiscordActivitySdk: () => ns
    });
    var Ts = fs(7889),
      ws = fs(1310),
      Ds = fs(1260),
      Ks = fs(641),
      ls = fs(1326),
      Fs = fs(1921),
      vs = fs(1461),
      Us = fs(869),
      Hs = fs(20),
      as = fs(1279),
      Bs = fs(3403),
      Os = function(ss) {
        return ss.APPLICATION_COMMANDS = "applications.commands", ss.IDENTIFY = "identify", ss.EMAIL = "email", ss.GUILDS = "guilds", ss.READ_DM_CHANNELS = "dm_channels.read", ss.WRITE_ACTIVITIES = "rpc.activities.write", ss
      }(Os || {}),
      As = function(ss) {
        return ss[ss.CLOSE_NORMAL = 1e3] = "CLOSE_NORMAL", ss[ss.CLOSE_UNSUPPORTED = 1003] = "CLOSE_UNSUPPORTED", ss[ss.CLOSE_ABNORMAL = 1006] = "CLOSE_ABNORMAL", ss[ss.INVALID_CLIENTID = 4e3] = "INVALID_CLIENTID", ss[ss.INVALID_ORIGIN = 4001] = "INVALID_ORIGIN", ss[ss.RATELIMITED = 4002] = "RATELIMITED", ss[ss.TOKEN_REVOKED = 4003] = "TOKEN_REVOKED", ss[ss.INVALID_VERSION = 4004] = "INVALID_VERSION", ss[ss.INVALID_ENCODING = 4005] = "INVALID_ENCODING", ss
      }(As || {}),
      Ms = function(ss) {
        return ss[ss.PLAYING = 0] = "PLAYING", ss[ss.STREAMING = 1] = "STREAMING", ss[ss.LISTENING = 2] = "LISTENING", ss[ss.WATCHING = 3] = "WATCHING", ss[ss.CUSTOM = 4] = "CUSTOM", ss[ss.COMPETING = 5] = "COMPETING", ss
      }(Ms || {});
    const ys = {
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
      es = {
        goalRush: "Playing",
        heroesvbrainrots: "Battling",
        hideseek: "Playing",
        bingo: "Playing"
      };
    class ns {
      constructor(ss) {
        this.discordSdk = ss, this.guildNameCache = {}, this.startTime = Date.now(), this.cachedAccessToken = null, this.activityUpdateId = 0
      }
      static async setup() {
        console.log("Setting up Discord SDK with client id", as.e.discordClientID);
        const ss = new Ts.d(as.e.discordClientID);
        let Qs = !1;
        setTimeout((() => {
          Qs || (console.warn("Discord SDK took too long to initialize"), (0, Fs.reloadBloxd)())
        }), 15e3), await ss.ready(), Qs = !0;
        try {
          const {
            enabled: Qs
          } = await ss.commands.encourageHardwareAcceleration();
          Qs || console.warn("Hardware acceleration not enabled in the Discord client")
        } catch (ws) {
          console.error("Failed to encourage hardware acceleration in the Discord client", ws)
        }
        const fs = new ns(ss);
        return fs.isMobilePlatform() && (fs.applyDiscordSafeAreaNotch(), window.addEventListener("resize", (() => {
          fs.applyDiscordSafeAreaNotch()
        }))), fs
      }
      async updateActivityDescription(ss) {
        const Qs = ++this.activityUpdateId;
        let fs, Ts;
        switch (ss) {
          case "homePage":
            fs = "Chilling in the Main Menu";
            break;
          case "inGame": {
            const ss = await this.getInGameDescriptions();
            fs = ss.primary, Ts = ss.secondary;
            break
          }
        }
        Qs === this.activityUpdateId && await this.discordSdk.commands.setActivity({
          activity: {
            type: Ms.PLAYING,
            details: fs,
            state: Ts,
            assets: {
              large_image: "icon",
              large_text: fs
            },
            timestamps: {
              start: this.startTime
            }
          }
        }).catch((ss => {
          console.error(`Failed to update Discord activity rich presence with description="${fs}":`, ss)
        }))
      }
      async getInGameDescriptions() {
        const ss = (0, vs.e)(),
          {
            verb: Qs,
            title: fs
          } = await this.getGameVerbAndTitle(ss.requestedGameNameWithVariation);
        if ((0, vs.h)(ss)) return {
          primary: `${Qs} in a Discord World`
        };
        const Ts = `${Qs} in ${fs}`;
        return (0, Ks.O)(ss.lobbyName) ? {
          primary: Ts
        } : {
          primary: Ts,
          secondary: `Lobby ${ss.lobbyName}`
        }
      }
      async getGameVerbAndTitle(ss) {
        var Qs;
        const fs = "Playing";
        if ((0, Ks.O)(ss)) return {
          verb: fs,
          title: "Bloxd"
        };
        const Ts = (0, Us.m)(ss);
        var ws;
        if (null !== Ts) return {
          verb: null !== (ws = es[ss]) && void 0 !== ws ? ws : ys[Ts.type],
          title: await (0, Ds.C)(ls.c.ENGLISH, Ts.title)
        };
        const Fs = await (0, Bs.b)(ss);
        return {
          verb: null !== (Qs = Fs && ys[Fs.gameCategory]) && void 0 !== Qs ? Qs : fs,
          title: (null === Fs || void 0 === Fs ? void 0 : Fs.name) || "a Custom World"
        }
      }
      getCurrentChannelType() {
        const {
          channelId: ss,
          guildId: Qs
        } = this.getCurrentChannelAndGuild();
        return null !== Qs ? ws.b.GUILD : null !== ss ? ws.b.DM : null
      }
      getRequiredScopeForCurrentChannel() {
        const ss = this.getCurrentChannelType(),
          Qs = [Os.APPLICATION_COMMANDS, Os.IDENTIFY, Os.EMAIL, Os.GUILDS, Os.WRITE_ACTIVITIES];
        switch (ss) {
          case ws.b.DM:
          case ws.b.GUILD:
            return [...Qs];
          default:
            throw new Error(`Unknown Discord channel type: ${ss}`)
        }
      }
      getCurrentChannelAndGuild() {
        const {
          channelId: ss,
          guildId: Qs
        } = this.discordSdk;
        return {
          channelId: null !== ss && void 0 !== ss ? ss : null,
          guildId: null !== Qs && void 0 !== Qs ? Qs : null
        }
      }
      getInstanceId() {
        return this.discordSdk.instanceId
      }
      async askDiscordUserForAuthorization() {
        const ss = this.getRequiredScopeForCurrentChannel(),
          {
            code: Qs
          } = await this.discordSdk.commands.authorize({
            client_id: as.e.discordClientID,
            response_type: "code",
            state: "",
            prompt: "none",
            scope: ss
          });
        return Qs
      }
      getCachedAccessToken() {
        return this.cachedAccessToken
      }
      setCachedAccessToken(ss) {
        this.cachedAccessToken = ss
      }
      registerGuild(ss, Qs) {
        this.guildNameCache[ss] = Qs
      }
      async authenticate(ss) {
        return this.discordSdk.commands.authenticate({
          access_token: ss
        }).then((ss => null !== ss))
      }
      async getUserLocale() {
        try {
          const {
            locale: ss
          } = await this.discordSdk.commands.userSettingsGetLocale();
          return ss
        } catch (ss) {
          return console.error("Failed to get user locale from Discord:", ss.stack), null
        }
      }
      async getChannelName(ss) {
        return this.discordSdk.commands.getChannel({
          channel_id: ss
        }).then((ss => ss.name)).catch((ss => "Your Current Discord Chat"))
      }
      async getDiscordContextFromChannelId(ss) {
        const Qs = await this.getChannelName(ss);
        return ws.f.from({
          type: ws.b.DM,
          channelId: ss,
          channelName: Qs
        })
      }
      getDiscordContextFromGuildId(ss) {
        const Qs = this.guildNameCache[ss];
        return (0, Ks.O)(Qs) ? null : ws.e.from({
          type: ws.b.GUILD,
          guildId: ss,
          guildName: Qs
        })
      }
      async getCurrentDiscordContext() {
        const {
          channelId: ss,
          guildId: Qs
        } = this.getCurrentChannelAndGuild();
        return null !== Qs ? this.getDiscordContextFromGuildId(Qs) : null !== ss ? this.getDiscordContextFromChannelId(ss) : null
      }
      exit(ss) {
        console.log("Exiting Discord Activity:", ss), this.discordSdk.close(As.CLOSE_NORMAL, ss)
      }
      isMobilePlatform() {
        return this.discordSdk.platform === Ts.h.MOBILE
      }
      applyDiscordSafeAreaNotch() {
        const ss = getComputedStyle(document.documentElement),
          Qs = (Qs, fs) => {
            const Ts = parseFloat(ss.getPropertyValue(`--discord-safe-area-inset-${Qs}`));
            return isNaN(Ts) || 0 === fs ? 0 : Ts / fs * 100
          };
        Hs.d.set({
          notchSize: {
            top: Qs("top", window.innerHeight),
            right: Math.max(Qs("right", window.innerWidth), 7),
            bottom: 0,
            left: Qs("left", window.innerWidth)
          }
        })
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);