export const id = 163;
export const ids = [163];
export const modules = {
  8030: (xx, Hx, Ox) => {
    Ox.r(Hx), Ox.d(Hx, {
      BloxdDiscordActivitySdk: () => Tx
    });
    var rx = Ox(8036),
      Kx = Ox(1408),
      hx = Ox(1360),
      cx = Ox(730),
      Jx = Ox(1430),
      tx = Ox(2082),
      Sx = Ox(1602),
      Dx = Ox(941),
      ox = Ox(17),
      ix = Ox(1376),
      Xx = Ox(3528),
      Ix = function(xx) {
        return xx.APPLICATION_COMMANDS = "applications.commands", xx.IDENTIFY = "identify", xx.EMAIL = "email", xx.GUILDS = "guilds", xx.READ_DM_CHANNELS = "dm_channels.read", xx.WRITE_ACTIVITIES = "rpc.activities.write", xx
      }(Ix || {}),
      jx = function(xx) {
        return xx[xx.CLOSE_NORMAL = 1e3] = "CLOSE_NORMAL", xx[xx.CLOSE_UNSUPPORTED = 1003] = "CLOSE_UNSUPPORTED", xx[xx.CLOSE_ABNORMAL = 1006] = "CLOSE_ABNORMAL", xx[xx.INVALID_CLIENTID = 4e3] = "INVALID_CLIENTID", xx[xx.INVALID_ORIGIN = 4001] = "INVALID_ORIGIN", xx[xx.RATELIMITED = 4002] = "RATELIMITED", xx[xx.TOKEN_REVOKED = 4003] = "TOKEN_REVOKED", xx[xx.INVALID_VERSION = 4004] = "INVALID_VERSION", xx[xx.INVALID_ENCODING = 4005] = "INVALID_ENCODING", xx
      }(jx || {}),
      Nx = function(xx) {
        return xx[xx.PLAYING = 0] = "PLAYING", xx[xx.STREAMING = 1] = "STREAMING", xx[xx.LISTENING = 2] = "LISTENING", xx[xx.WATCHING = 3] = "WATCHING", xx[xx.CUSTOM = 4] = "CUSTOM", xx[xx.COMPETING = 5] = "COMPETING", xx
      }(Nx || {});
    const Ax = {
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
      fx = {
        goalRush: "Playing",
        heroesvbrainrots: "Battling",
        hideseek: "Playing",
        bingo: "Playing"
      };
    class Tx {
      constructor(xx) {
        this.discordSdk = xx, this.guildNameCache = {}, this.startTime = Date.now(), this.cachedAccessToken = null, this.activityUpdateId = 0
      }
      static async setup() {
        console.log("Setting up Discord SDK with client id", ix.e.discordClientID);
        const xx = new rx.e(ix.e.discordClientID);
        let Hx = !1;
        setTimeout((() => {
          Hx || (console.warn("Discord SDK took too long to initialize"), (0, tx.reloadBloxd)())
        }), 15e3), await xx.ready(), Hx = !0;
        try {
          const {
            enabled: Hx
          } = await xx.commands.encourageHardwareAcceleration();
          Hx || console.warn("Hardware acceleration not enabled in the Discord client")
        } catch (Kx) {
          console.error("Failed to encourage hardware acceleration in the Discord client", Kx)
        }
        const Ox = new Tx(xx);
        return Ox.isMobilePlatform() && (Ox.applyDiscordSafeAreaNotch(), window.addEventListener("resize", (() => {
          Ox.applyDiscordSafeAreaNotch()
        }))), Ox
      }
      async updateActivityDescription(xx) {
        const Hx = ++this.activityUpdateId;
        let Ox, rx;
        switch (xx) {
          case "homePage":
            Ox = "Chilling in the Main Menu";
            break;
          case "inGame": {
            const xx = await this.getInGameDescriptions();
            Ox = xx.primary, rx = xx.secondary;
            break
          }
        }
        Hx === this.activityUpdateId && await this.discordSdk.commands.setActivity({
          activity: {
            type: Nx.PLAYING,
            details: Ox,
            state: rx,
            assets: {
              large_image: "icon",
              large_text: Ox
            },
            timestamps: {
              start: this.startTime
            }
          }
        }).catch((xx => {
          console.error(`Failed to update Discord activity rich presence with description="${Ox}":`, xx)
        }))
      }
      async getInGameDescriptions() {
        const xx = (0, Sx.c)(),
          {
            verb: Hx,
            title: Ox
          } = await this.getGameVerbAndTitle(xx.requestedGameNameWithVariation);
        if ((0, Sx.j)(xx)) return {
          primary: `${Hx} in a Discord World`
        };
        const rx = `${Hx} in ${Ox}`;
        return (0, cx.O)(xx.lobbyName) ? {
          primary: rx
        } : {
          primary: rx,
          secondary: `Lobby ${xx.lobbyName}`
        }
      }
      async getGameVerbAndTitle(xx) {
        var Hx;
        const Ox = "Playing";
        if ((0, cx.O)(xx)) return {
          verb: Ox,
          title: "Bloxd"
        };
        const rx = (0, Dx.o)(xx);
        var Kx;
        if (null !== rx) return {
          verb: null !== (Kx = fx[xx]) && void 0 !== Kx ? Kx : Ax[rx.type],
          title: await (0, hx.B)(Jx.e.ENGLISH, rx.title)
        };
        const tx = await (0, Xx.c)(xx);
        return {
          verb: null !== (Hx = tx && Ax[tx.gameCategory]) && void 0 !== Hx ? Hx : Ox,
          title: (null === tx || void 0 === tx ? void 0 : tx.name) || "a Custom World"
        }
      }
      getCurrentChannelType() {
        const {
          channelId: xx,
          guildId: Hx
        } = this.getCurrentChannelAndGuild();
        return null !== Hx ? Kx.c.GUILD : null !== xx ? Kx.c.DM : null
      }
      getRequiredScopeForCurrentChannel() {
        const xx = this.getCurrentChannelType(),
          Hx = [Ix.APPLICATION_COMMANDS, Ix.IDENTIFY, Ix.EMAIL, Ix.GUILDS, Ix.WRITE_ACTIVITIES];
        switch (xx) {
          case Kx.c.DM:
          case Kx.c.GUILD:
            return [...Hx];
          default:
            throw new Error(`Unknown Discord channel type: ${xx}`)
        }
      }
      getCurrentChannelAndGuild() {
        const {
          channelId: xx,
          guildId: Hx
        } = this.discordSdk;
        return {
          channelId: null !== xx && void 0 !== xx ? xx : null,
          guildId: null !== Hx && void 0 !== Hx ? Hx : null
        }
      }
      getInstanceId() {
        return this.discordSdk.instanceId
      }
      async askDiscordUserForAuthorization() {
        const xx = this.getRequiredScopeForCurrentChannel(),
          {
            code: Hx
          } = await this.discordSdk.commands.authorize({
            client_id: ix.e.discordClientID,
            response_type: "code",
            state: "",
            prompt: "none",
            scope: xx
          });
        return Hx
      }
      getCachedAccessToken() {
        return this.cachedAccessToken
      }
      setCachedAccessToken(xx) {
        this.cachedAccessToken = xx
      }
      registerGuild(xx, Hx) {
        this.guildNameCache[xx] = Hx
      }
      async authenticate(xx) {
        return this.discordSdk.commands.authenticate({
          access_token: xx
        }).then((xx => null !== xx))
      }
      async getUserLocale() {
        try {
          const {
            locale: xx
          } = await this.discordSdk.commands.userSettingsGetLocale();
          return xx
        } catch (xx) {
          return console.error("Failed to get user locale from Discord:", xx.stack), null
        }
      }
      async getChannelName(xx) {
        return this.discordSdk.commands.getChannel({
          channel_id: xx
        }).then((xx => xx.name)).catch((xx => "Your Current Discord Chat"))
      }
      async getDiscordContextFromChannelId(xx) {
        const Hx = await this.getChannelName(xx);
        return Kx.h.from({
          type: Kx.c.DM,
          channelId: xx,
          channelName: Hx
        })
      }
      getDiscordContextFromGuildId(xx) {
        const Hx = this.guildNameCache[xx];
        return (0, cx.O)(Hx) ? null : Kx.f.from({
          type: Kx.c.GUILD,
          guildId: xx,
          guildName: Hx
        })
      }
      async getCurrentDiscordContext() {
        const {
          channelId: xx,
          guildId: Hx
        } = this.getCurrentChannelAndGuild();
        return null !== Hx ? this.getDiscordContextFromGuildId(Hx) : null !== xx ? this.getDiscordContextFromChannelId(xx) : null
      }
      exit(xx) {
        console.log("Exiting Discord Activity:", xx), this.discordSdk.close(jx.CLOSE_NORMAL, xx)
      }
      isMobilePlatform() {
        return this.discordSdk.platform === rx.g.MOBILE
      }
      applyDiscordSafeAreaNotch() {
        const xx = getComputedStyle(document.documentElement),
          Hx = (Hx, Ox) => {
            const rx = parseFloat(xx.getPropertyValue(`--discord-safe-area-inset-${Hx}`));
            return isNaN(rx) || 0 === Ox ? 0 : rx / Ox * 100
          };
        ox.b.set({
          notchSize: {
            top: Hx("top", window.innerHeight),
            right: Math.max(Hx("right", window.innerWidth), 7),
            bottom: 0,
            left: Hx("left", window.innerWidth)
          }
        })
      }
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);