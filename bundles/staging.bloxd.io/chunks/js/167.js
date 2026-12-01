export const id = 167;
export const ids = [167];
export const modules = {
  7902: (ee, Me, Pe) => {
    Pe.r(Me), Pe.d(Me, {
      BloxdDiscordActivitySdk: () => Ze
    });
    var Be = Pe(7910),
      fe = Pe(1400),
      Ee = Pe(1355),
      Ne = Pe(666),
      Qe = Pe(1415),
      Fe = Pe(2034),
      ge = Pe(1551),
      Ue = Pe(928),
      Ke = Pe(24),
      ke = Pe(1372),
      ie = Pe(3443),
      de = function(ee) {
        return ee.APPLICATION_COMMANDS = "applications.commands", ee.IDENTIFY = "identify", ee.EMAIL = "email", ee.GUILDS = "guilds", ee.READ_DM_CHANNELS = "dm_channels.read", ee.WRITE_ACTIVITIES = "rpc.activities.write", ee
      }(de || {}),
      me = function(ee) {
        return ee[ee.CLOSE_NORMAL = 1e3] = "CLOSE_NORMAL", ee[ee.CLOSE_UNSUPPORTED = 1003] = "CLOSE_UNSUPPORTED", ee[ee.CLOSE_ABNORMAL = 1006] = "CLOSE_ABNORMAL", ee[ee.INVALID_CLIENTID = 4e3] = "INVALID_CLIENTID", ee[ee.INVALID_ORIGIN = 4001] = "INVALID_ORIGIN", ee[ee.RATELIMITED = 4002] = "RATELIMITED", ee[ee.TOKEN_REVOKED = 4003] = "TOKEN_REVOKED", ee[ee.INVALID_VERSION = 4004] = "INVALID_VERSION", ee[ee.INVALID_ENCODING = 4005] = "INVALID_ENCODING", ee
      }(me || {}),
      Oe = function(ee) {
        return ee[ee.PLAYING = 0] = "PLAYING", ee[ee.STREAMING = 1] = "STREAMING", ee[ee.LISTENING = 2] = "LISTENING", ee[ee.WATCHING = 3] = "WATCHING", ee[ee.CUSTOM = 4] = "CUSTOM", ee[ee.COMPETING = 5] = "COMPETING", ee
      }(Oe || {});
    const Re = {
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
      ue = {
        goalRush: "Playing",
        heroesvbrainrots: "Battling",
        hideseek: "Playing",
        bingo: "Playing"
      };
    class Ze {
      constructor(ee) {
        this.discordSdk = ee, this.guildNameCache = {}, this.startTime = Date.now(), this.cachedAccessToken = null, this.activityUpdateId = 0
      }
      static async setup() {
        console.log("Setting up Discord SDK with client id", ke.b.discordClientID);
        const ee = new Be.c(ke.b.discordClientID);
        let Me = !1;
        setTimeout((() => {
          Me || (console.warn("Discord SDK took too long to initialize"), (0, Fe.reloadBloxd)())
        }), 15e3), await ee.ready(), Me = !0;
        try {
          const {
            enabled: Me
          } = await ee.commands.encourageHardwareAcceleration();
          Me || console.warn("Hardware acceleration not enabled in the Discord client")
        } catch (fe) {
          console.error("Failed to encourage hardware acceleration in the Discord client", fe)
        }
        const Pe = new Ze(ee);
        return Pe.isMobilePlatform() && (Pe.applyDiscordSafeAreaNotch(), window.addEventListener("resize", (() => {
          Pe.applyDiscordSafeAreaNotch()
        }))), Pe
      }
      async updateActivityDescription(ee) {
        const Me = ++this.activityUpdateId;
        let Pe, Be;
        switch (ee) {
          case "homePage":
            Pe = "Chilling in the Main Menu";
            break;
          case "inGame": {
            const ee = await this.getInGameDescriptions();
            Pe = ee.primary, Be = ee.secondary;
            break
          }
        }
        Me === this.activityUpdateId && await this.discordSdk.commands.setActivity({
          activity: {
            type: Oe.PLAYING,
            details: Pe,
            state: Be,
            assets: {
              large_image: "icon",
              large_text: Pe
            },
            timestamps: {
              start: this.startTime
            }
          }
        }).catch((ee => {
          console.error(`Failed to update Discord activity rich presence with description="${Pe}":`, ee)
        }))
      }
      async getInGameDescriptions() {
        const ee = (0, ge.c)(),
          {
            verb: Me,
            title: Pe
          } = await this.getGameVerbAndTitle(ee.requestedGameNameWithVariation);
        if ((0, ge.j)(ee)) return {
          primary: `${Me} in a Discord World`
        };
        const Be = `${Me} in ${Pe}`;
        return (0, Ne.M)(ee.lobbyName) ? {
          primary: Be
        } : {
          primary: Be,
          secondary: `Lobby ${ee.lobbyName}`
        }
      }
      async getGameVerbAndTitle(ee) {
        var Me;
        const Pe = "Playing";
        if ((0, Ne.M)(ee)) return {
          verb: Pe,
          title: "Bloxd"
        };
        const Be = (0, Ue.l)(ee);
        var fe;
        if (null !== Be) return {
          verb: null !== (fe = ue[ee]) && void 0 !== fe ? fe : Re[Be.type],
          title: await (0, Ee.x)(Qe.c.ENGLISH, Be.title)
        };
        const Fe = await (0, ie.b)(ee);
        return {
          verb: null !== (Me = Fe && Re[Fe.gameCategory]) && void 0 !== Me ? Me : Pe,
          title: (null === Fe || void 0 === Fe ? void 0 : Fe.name) || "a Custom World"
        }
      }
      getCurrentChannelType() {
        const {
          channelId: ee,
          guildId: Me
        } = this.getCurrentChannelAndGuild();
        return null !== Me ? fe.e.GUILD : null !== ee ? fe.e.DM : null
      }
      getRequiredScopeForCurrentChannel() {
        const ee = this.getCurrentChannelType(),
          Me = [de.APPLICATION_COMMANDS, de.IDENTIFY, de.EMAIL, de.GUILDS, de.WRITE_ACTIVITIES];
        switch (ee) {
          case fe.e.DM:
          case fe.e.GUILD:
            return [...Me];
          default:
            throw new Error(`Unknown Discord channel type: ${ee}`)
        }
      }
      getCurrentChannelAndGuild() {
        const {
          channelId: ee,
          guildId: Me
        } = this.discordSdk;
        return {
          channelId: null !== ee && void 0 !== ee ? ee : null,
          guildId: null !== Me && void 0 !== Me ? Me : null
        }
      }
      getInstanceId() {
        return this.discordSdk.instanceId
      }
      async askDiscordUserForAuthorization() {
        const ee = this.getRequiredScopeForCurrentChannel(),
          {
            code: Me
          } = await this.discordSdk.commands.authorize({
            client_id: ke.b.discordClientID,
            response_type: "code",
            state: "",
            prompt: "none",
            scope: ee
          });
        return Me
      }
      getCachedAccessToken() {
        return this.cachedAccessToken
      }
      setCachedAccessToken(ee) {
        this.cachedAccessToken = ee
      }
      registerGuild(ee, Me) {
        this.guildNameCache[ee] = Me
      }
      async authenticate(ee) {
        return this.discordSdk.commands.authenticate({
          access_token: ee
        }).then((ee => null !== ee))
      }
      async getUserLocale() {
        try {
          const {
            locale: ee
          } = await this.discordSdk.commands.userSettingsGetLocale();
          return ee
        } catch (ee) {
          return console.error("Failed to get user locale from Discord:", ee.stack), null
        }
      }
      async getChannelName(ee) {
        return this.discordSdk.commands.getChannel({
          channel_id: ee
        }).then((ee => ee.name)).catch((ee => "Your Current Discord Chat"))
      }
      async getDiscordContextFromChannelId(ee) {
        const Me = await this.getChannelName(ee);
        return fe.k.from({
          type: fe.e.DM,
          channelId: ee,
          channelName: Me
        })
      }
      getDiscordContextFromGuildId(ee) {
        const Me = this.guildNameCache[ee];
        return (0, Ne.M)(Me) ? null : fe.h.from({
          type: fe.e.GUILD,
          guildId: ee,
          guildName: Me
        })
      }
      async getCurrentDiscordContext() {
        const {
          channelId: ee,
          guildId: Me
        } = this.getCurrentChannelAndGuild();
        return null !== Me ? this.getDiscordContextFromGuildId(Me) : null !== ee ? this.getDiscordContextFromChannelId(ee) : null
      }
      exit(ee) {
        console.log("Exiting Discord Activity:", ee), this.discordSdk.close(me.CLOSE_NORMAL, ee)
      }
      isMobilePlatform() {
        return this.discordSdk.platform === Be.f.MOBILE
      }
      applyDiscordSafeAreaNotch() {
        const ee = getComputedStyle(document.documentElement),
          Me = (Me, Pe) => {
            const Be = parseFloat(ee.getPropertyValue(`--discord-safe-area-inset-${Me}`));
            return isNaN(Be) || 0 === Pe ? 0 : Be / Pe * 100
          };
        Ke.d.set({
          notchSize: {
            top: Me("top", window.innerHeight),
            right: Math.max(Me("right", window.innerWidth), 7),
            bottom: 0,
            left: Me("left", window.innerWidth)
          }
        })
      }
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);