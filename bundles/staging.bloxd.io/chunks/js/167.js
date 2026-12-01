export const id = 167;
export const ids = [167];
export const modules = {
  7988: (rr, Lr, tr) => {
    tr.r(Lr), tr.d(Lr, {
      BloxdDiscordActivitySdk: () => wr
    });
    var pr = tr(7991),
      sr = tr(1371),
      Kr = tr(1317),
      Cr = tr(674),
      br = tr(1389),
      kr = tr(1995),
      Sr = tr(1516),
      Rr = tr(906),
      Nr = tr(26),
      yr = tr(1338),
      qr = tr(3525),
      Br = function(rr) {
        return rr.APPLICATION_COMMANDS = "applications.commands", rr.IDENTIFY = "identify", rr.EMAIL = "email", rr.GUILDS = "guilds", rr.READ_DM_CHANNELS = "dm_channels.read", rr.WRITE_ACTIVITIES = "rpc.activities.write", rr
      }(Br || {}),
      ar = function(rr) {
        return rr[rr.CLOSE_NORMAL = 1e3] = "CLOSE_NORMAL", rr[rr.CLOSE_UNSUPPORTED = 1003] = "CLOSE_UNSUPPORTED", rr[rr.CLOSE_ABNORMAL = 1006] = "CLOSE_ABNORMAL", rr[rr.INVALID_CLIENTID = 4e3] = "INVALID_CLIENTID", rr[rr.INVALID_ORIGIN = 4001] = "INVALID_ORIGIN", rr[rr.RATELIMITED = 4002] = "RATELIMITED", rr[rr.TOKEN_REVOKED = 4003] = "TOKEN_REVOKED", rr[rr.INVALID_VERSION = 4004] = "INVALID_VERSION", rr[rr.INVALID_ENCODING = 4005] = "INVALID_ENCODING", rr
      }(ar || {}),
      er = function(rr) {
        return rr[rr.PLAYING = 0] = "PLAYING", rr[rr.STREAMING = 1] = "STREAMING", rr[rr.LISTENING = 2] = "LISTENING", rr[rr.WATCHING = 3] = "WATCHING", rr[rr.CUSTOM = 4] = "CUSTOM", rr[rr.COMPETING = 5] = "COMPETING", rr
      }(er || {});
    const Zr = {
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
      vr = {
        goalRush: "Playing",
        heroesvbrainrots: "Battling",
        hideseek: "Playing",
        bingo: "Playing"
      };
    class wr {
      constructor(rr) {
        this.discordSdk = rr, this.guildNameCache = {}, this.startTime = Date.now(), this.cachedAccessToken = null, this.activityUpdateId = 0
      }
      static async setup() {
        console.log("Setting up Discord SDK with client id", yr.e.discordClientID);
        const rr = new pr.c(yr.e.discordClientID);
        let Lr = !1;
        setTimeout((() => {
          Lr || (console.warn("Discord SDK took too long to initialize"), (0, kr.reloadBloxd)())
        }), 15e3), await rr.ready(), Lr = !0;
        try {
          const {
            enabled: Lr
          } = await rr.commands.encourageHardwareAcceleration();
          Lr || console.warn("Hardware acceleration not enabled in the Discord client")
        } catch (sr) {
          console.error("Failed to encourage hardware acceleration in the Discord client", sr)
        }
        const tr = new wr(rr);
        return tr.isMobilePlatform() && (tr.applyDiscordSafeAreaNotch(), window.addEventListener("resize", (() => {
          tr.applyDiscordSafeAreaNotch()
        }))), tr
      }
      async updateActivityDescription(rr) {
        const Lr = ++this.activityUpdateId;
        let tr, pr;
        switch (rr) {
          case "homePage":
            tr = "Chilling in the Main Menu";
            break;
          case "inGame": {
            const rr = await this.getInGameDescriptions();
            tr = rr.primary, pr = rr.secondary;
            break
          }
        }
        Lr === this.activityUpdateId && await this.discordSdk.commands.setActivity({
          activity: {
            type: er.PLAYING,
            details: tr,
            state: pr,
            assets: {
              large_image: "icon",
              large_text: tr
            },
            timestamps: {
              start: this.startTime
            }
          }
        }).catch((rr => {
          console.error(`Failed to update Discord activity rich presence with description="${tr}":`, rr)
        }))
      }
      async getInGameDescriptions() {
        const rr = (0, Sr.b)(),
          {
            verb: Lr,
            title: tr
          } = await this.getGameVerbAndTitle(rr.requestedGameNameWithVariation);
        if ((0, Sr.g)(rr)) return {
          primary: `${Lr} in a Discord World`
        };
        const pr = `${Lr} in ${tr}`;
        return (0, Cr.R)(rr.lobbyName) ? {
          primary: pr
        } : {
          primary: pr,
          secondary: `Lobby ${rr.lobbyName}`
        }
      }
      async getGameVerbAndTitle(rr) {
        var Lr;
        const tr = "Playing";
        if ((0, Cr.R)(rr)) return {
          verb: tr,
          title: "Bloxd"
        };
        const pr = (0, Rr.i)(rr);
        var sr;
        if (null !== pr) return {
          verb: null !== (sr = vr[rr]) && void 0 !== sr ? sr : Zr[pr.type],
          title: await (0, Kr.y)(br.c.ENGLISH, pr.title)
        };
        const kr = await (0, qr.d)(rr);
        return {
          verb: null !== (Lr = kr && Zr[kr.gameCategory]) && void 0 !== Lr ? Lr : tr,
          title: (null === kr || void 0 === kr ? void 0 : kr.name) || "a Custom World"
        }
      }
      getCurrentChannelType() {
        const {
          channelId: rr,
          guildId: Lr
        } = this.getCurrentChannelAndGuild();
        return null !== Lr ? sr.d.GUILD : null !== rr ? sr.d.DM : null
      }
      getRequiredScopeForCurrentChannel() {
        const rr = this.getCurrentChannelType(),
          Lr = [Br.APPLICATION_COMMANDS, Br.IDENTIFY, Br.EMAIL, Br.GUILDS, Br.WRITE_ACTIVITIES];
        switch (rr) {
          case sr.d.DM:
          case sr.d.GUILD:
            return [...Lr];
          default:
            throw new Error(`Unknown Discord channel type: ${rr}`)
        }
      }
      getCurrentChannelAndGuild() {
        const {
          channelId: rr,
          guildId: Lr
        } = this.discordSdk;
        return {
          channelId: null !== rr && void 0 !== rr ? rr : null,
          guildId: null !== Lr && void 0 !== Lr ? Lr : null
        }
      }
      getInstanceId() {
        return this.discordSdk.instanceId
      }
      async askDiscordUserForAuthorization() {
        const rr = this.getRequiredScopeForCurrentChannel(),
          {
            code: Lr
          } = await this.discordSdk.commands.authorize({
            client_id: yr.e.discordClientID,
            response_type: "code",
            state: "",
            prompt: "none",
            scope: rr
          });
        return Lr
      }
      getCachedAccessToken() {
        return this.cachedAccessToken
      }
      setCachedAccessToken(rr) {
        this.cachedAccessToken = rr
      }
      registerGuild(rr, Lr) {
        this.guildNameCache[rr] = Lr
      }
      async authenticate(rr) {
        return this.discordSdk.commands.authenticate({
          access_token: rr
        }).then((rr => null !== rr))
      }
      async getUserLocale() {
        try {
          const {
            locale: rr
          } = await this.discordSdk.commands.userSettingsGetLocale();
          return rr
        } catch (rr) {
          return console.error("Failed to get user locale from Discord:", rr.stack), null
        }
      }
      async getChannelName(rr) {
        return this.discordSdk.commands.getChannel({
          channel_id: rr
        }).then((rr => rr.name)).catch((rr => "Your Current Discord Chat"))
      }
      async getDiscordContextFromChannelId(rr) {
        const Lr = await this.getChannelName(rr);
        return sr.g.from({
          type: sr.d.DM,
          channelId: rr,
          channelName: Lr
        })
      }
      getDiscordContextFromGuildId(rr) {
        const Lr = this.guildNameCache[rr];
        return (0, Cr.R)(Lr) ? null : sr.f.from({
          type: sr.d.GUILD,
          guildId: rr,
          guildName: Lr
        })
      }
      async getCurrentDiscordContext() {
        const {
          channelId: rr,
          guildId: Lr
        } = this.getCurrentChannelAndGuild();
        return null !== Lr ? this.getDiscordContextFromGuildId(Lr) : null !== rr ? this.getDiscordContextFromChannelId(rr) : null
      }
      exit(rr) {
        console.log("Exiting Discord Activity:", rr), this.discordSdk.close(ar.CLOSE_NORMAL, rr)
      }
      isMobilePlatform() {
        return this.discordSdk.platform === pr.f.MOBILE
      }
      applyDiscordSafeAreaNotch() {
        const rr = getComputedStyle(document.documentElement),
          Lr = (Lr, tr) => {
            const pr = parseFloat(rr.getPropertyValue(`--discord-safe-area-inset-${Lr}`));
            return isNaN(pr) || 0 === tr ? 0 : pr / tr * 100
          };
        Nr.d.set({
          notchSize: {
            top: Lr("top", window.innerHeight),
            right: Math.max(Lr("right", window.innerWidth), 7),
            bottom: 0,
            left: Lr("left", window.innerWidth)
          }
        })
      }
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);