export const id = 167;
export const ids = [167];
export const modules = {
  7662: (tt, jt, bt) => {
    bt.r(jt), bt.d(jt, {
      BloxdDiscordActivitySdk: () => Rt
    });
    var dt = bt(7667),
      qt = bt(1254),
      Kt = bt(1204),
      Wt = bt(645),
      Dt = bt(1274),
      Qt = bt(1880),
      Ct = bt(1403),
      Jt = bt(830),
      Vt = bt(16),
      pt = bt(1218),
      It = bt(3253),
      Tt = function(tt) {
        return tt.APPLICATION_COMMANDS = "applications.commands", tt.IDENTIFY = "identify", tt.EMAIL = "email", tt.GUILDS = "guilds", tt.READ_DM_CHANNELS = "dm_channels.read", tt.WRITE_ACTIVITIES = "rpc.activities.write", tt
      }(Tt || {}),
      nt = function(tt) {
        return tt[tt.CLOSE_NORMAL = 1e3] = "CLOSE_NORMAL", tt[tt.CLOSE_UNSUPPORTED = 1003] = "CLOSE_UNSUPPORTED", tt[tt.CLOSE_ABNORMAL = 1006] = "CLOSE_ABNORMAL", tt[tt.INVALID_CLIENTID = 4e3] = "INVALID_CLIENTID", tt[tt.INVALID_ORIGIN = 4001] = "INVALID_ORIGIN", tt[tt.RATELIMITED = 4002] = "RATELIMITED", tt[tt.TOKEN_REVOKED = 4003] = "TOKEN_REVOKED", tt[tt.INVALID_VERSION = 4004] = "INVALID_VERSION", tt[tt.INVALID_ENCODING = 4005] = "INVALID_ENCODING", tt
      }(nt || {}),
      ot = function(tt) {
        return tt[tt.PLAYING = 0] = "PLAYING", tt[tt.STREAMING = 1] = "STREAMING", tt[tt.LISTENING = 2] = "LISTENING", tt[tt.WATCHING = 3] = "WATCHING", tt[tt.CUSTOM = 4] = "CUSTOM", tt[tt.COMPETING = 5] = "COMPETING", tt
      }(ot || {});
    const rt = {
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
      it = {
        goalRush: "Playing",
        heroesvbrainrots: "Battling",
        hideseek: "Playing",
        bingo: "Playing"
      };
    class Rt {
      constructor(tt) {
        this.discordSdk = tt, this.guildNameCache = {}, this.startTime = Date.now(), this.cachedAccessToken = null, this.activityUpdateId = 0
      }
      static async setup() {
        console.log("Setting up Discord SDK with client id", pt.d.discordClientID);
        const tt = new dt.d(pt.d.discordClientID);
        let jt = !1;
        setTimeout((() => {
          jt || (console.warn("Discord SDK took too long to initialize"), (0, Qt.reloadBloxd)())
        }), 15e3), await tt.ready(), jt = !0;
        try {
          const {
            enabled: jt
          } = await tt.commands.encourageHardwareAcceleration();
          jt || console.warn("Hardware acceleration not enabled in the Discord client")
        } catch (qt) {
          console.error("Failed to encourage hardware acceleration in the Discord client", qt)
        }
        const bt = new Rt(tt);
        return bt.isMobilePlatform() && (bt.applyDiscordSafeAreaNotch(), window.addEventListener("resize", (() => {
          bt.applyDiscordSafeAreaNotch()
        }))), bt
      }
      async updateActivityDescription(tt) {
        const jt = ++this.activityUpdateId;
        let bt, dt;
        switch (tt) {
          case "homePage":
            bt = "Chilling in the Main Menu";
            break;
          case "inGame": {
            const tt = await this.getInGameDescriptions();
            bt = tt.primary, dt = tt.secondary;
            break
          }
        }
        jt === this.activityUpdateId && await this.discordSdk.commands.setActivity({
          activity: {
            type: ot.PLAYING,
            details: bt,
            state: dt,
            assets: {
              large_image: "icon",
              large_text: bt
            },
            timestamps: {
              start: this.startTime
            }
          }
        }).catch((tt => {
          console.error(`Failed to update Discord activity rich presence with description="${bt}":`, tt)
        }))
      }
      async getInGameDescriptions() {
        const tt = (0, Ct.e)(),
          {
            verb: jt,
            title: bt
          } = await this.getGameVerbAndTitle(tt.requestedGameNameWithVariation);
        if ((0, Ct.l)(tt)) return {
          primary: `${jt} in a Discord World`
        };
        const dt = `${jt} in ${bt}`;
        return (0, Wt.C)(tt.lobbyName) ? {
          primary: dt
        } : {
          primary: dt,
          secondary: `Lobby ${tt.lobbyName}`
        }
      }
      async getGameVerbAndTitle(tt) {
        var jt;
        const bt = "Playing";
        if ((0, Wt.C)(tt)) return {
          verb: bt,
          title: "Bloxd"
        };
        const dt = (0, Jt.l)(tt);
        var qt;
        if (null !== dt) return {
          verb: null !== (qt = it[tt]) && void 0 !== qt ? qt : rt[dt.type],
          title: await (0, Kt.H)(Dt.d.ENGLISH, dt.title)
        };
        const Qt = await (0, It.e)(tt);
        return {
          verb: null !== (jt = Qt && rt[Qt.gameCategory]) && void 0 !== jt ? jt : bt,
          title: (null === Qt || void 0 === Qt ? void 0 : Qt.name) || "a Custom World"
        }
      }
      getCurrentChannelType() {
        const {
          channelId: tt,
          guildId: jt
        } = this.getCurrentChannelAndGuild();
        return null !== jt ? qt.c.GUILD : null !== tt ? qt.c.DM : null
      }
      getRequiredScopeForCurrentChannel() {
        const tt = this.getCurrentChannelType(),
          jt = [Tt.APPLICATION_COMMANDS, Tt.IDENTIFY, Tt.EMAIL, Tt.GUILDS, Tt.WRITE_ACTIVITIES];
        switch (tt) {
          case qt.c.DM:
          case qt.c.GUILD:
            return [...jt];
          default:
            throw new Error(`Unknown Discord channel type: ${tt}`)
        }
      }
      getCurrentChannelAndGuild() {
        const {
          channelId: tt,
          guildId: jt
        } = this.discordSdk;
        return {
          channelId: null !== tt && void 0 !== tt ? tt : null,
          guildId: null !== jt && void 0 !== jt ? jt : null
        }
      }
      getInstanceId() {
        return this.discordSdk.instanceId
      }
      async askDiscordUserForAuthorization() {
        const tt = this.getRequiredScopeForCurrentChannel(),
          {
            code: jt
          } = await this.discordSdk.commands.authorize({
            client_id: pt.d.discordClientID,
            response_type: "code",
            state: "",
            prompt: "none",
            scope: tt
          });
        return jt
      }
      getCachedAccessToken() {
        return this.cachedAccessToken
      }
      setCachedAccessToken(tt) {
        this.cachedAccessToken = tt
      }
      registerGuild(tt, jt) {
        this.guildNameCache[tt] = jt
      }
      async authenticate(tt) {
        return this.discordSdk.commands.authenticate({
          access_token: tt
        }).then((tt => null !== tt))
      }
      async getUserLocale() {
        try {
          const {
            locale: tt
          } = await this.discordSdk.commands.userSettingsGetLocale();
          return tt
        } catch (tt) {
          return console.error("Failed to get user locale from Discord:", tt.stack), null
        }
      }
      async getChannelName(tt) {
        return this.discordSdk.commands.getChannel({
          channel_id: tt
        }).then((tt => tt.name)).catch((tt => "Your Current Discord Chat"))
      }
      async getDiscordContextFromChannelId(tt) {
        const jt = await this.getChannelName(tt);
        return qt.g.from({
          type: qt.c.DM,
          channelId: tt,
          channelName: jt
        })
      }
      getDiscordContextFromGuildId(tt) {
        const jt = this.guildNameCache[tt];
        return (0, Wt.C)(jt) ? null : qt.e.from({
          type: qt.c.GUILD,
          guildId: tt,
          guildName: jt
        })
      }
      async getCurrentDiscordContext() {
        const {
          channelId: tt,
          guildId: jt
        } = this.getCurrentChannelAndGuild();
        return null !== jt ? this.getDiscordContextFromGuildId(jt) : null !== tt ? this.getDiscordContextFromChannelId(tt) : null
      }
      exit(tt) {
        console.log("Exiting Discord Activity:", tt), this.discordSdk.close(nt.CLOSE_NORMAL, tt)
      }
      isMobilePlatform() {
        return this.discordSdk.platform === dt.h.MOBILE
      }
      applyDiscordSafeAreaNotch() {
        const tt = getComputedStyle(document.documentElement),
          jt = (jt, bt) => {
            const dt = parseFloat(tt.getPropertyValue(`--discord-safe-area-inset-${jt}`));
            return isNaN(dt) || 0 === bt ? 0 : dt / bt * 100
          };
        Vt.e.set({
          notchSize: {
            top: jt("top", window.innerHeight),
            right: Math.max(jt("right", window.innerWidth), 7),
            bottom: 0,
            left: jt("left", window.innerWidth)
          }
        })
      }
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);