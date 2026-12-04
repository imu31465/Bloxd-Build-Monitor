export const id = 166;
export const ids = [166];
export const modules = {
  8484: (ss, ds, xs) => {
    xs.r(ds), xs.d(ds, {
      BloxdDiscordActivitySdk: () => Rs
    });
    var fs = xs(8491),
      Bs = xs(443),
      Gs = xs(744),
      Ys = xs(2102),
      Xs = xs(1621),
      rs = xs(16),
      Es = xs(1437),
      qs = xs(136),
      Ns = xs(1418),
      Ks = xs(1477),
      ws = xs(3737);
    const Ls = {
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
      Vs = {
        goalRush: "Playing",
        heroesvbrainrots: "Battling",
        hideseek: "Playing",
        bingo: "Playing"
      };
    async function Fs() {
      const ss = (0, Xs.d)(),
        {
          verb: ds,
          title: xs
        } = await async function(ss) {
          var ds;
          const xs = "Playing";
          if ((0, Gs.P)(ss)) return {
            verb: xs,
            title: "Bloxd"
          };
          const fs = (0, qs.j)(ss);
          var Bs;
          if (null !== fs) return {
            verb: null !== (Bs = Vs[ss]) && void 0 !== Bs ? Bs : Ls[fs.type],
            title: await (0, Ns.F)(Ks.d.ENGLISH, fs.title)
          };
          const Ys = await (0, ws.e)(ss);
          return {
            verb: null !== (ds = Ys && Ls[Ys.gameCategory]) && void 0 !== ds ? ds : xs,
            title: (null === Ys || void 0 === Ys ? void 0 : Ys.name) || "a Custom World"
          }
        }(ss.requestedGameNameWithVariation);
      if ((0, Xs.h)(ss)) return {
        primary: `${ds} in a Discord World`
      };
      const fs = `${ds} in ${xs}`;
      return (0, Gs.P)(ss.lobbyName) ? {
        primary: fs
      } : {
        primary: fs,
        secondary: `Lobby ${ss.lobbyName}`
      }
    }
    var is = xs(249);
    class Os {
      constructor(ss, ds, xs) {
        this.fetchCount = ss, this.subscribeToCount = ds, this.onChange = xs, this.count = null
      }
      async start() {
        this.subscribeToCount((ss => {
          this.set(ss)
        })).catch((ss => {
          console.error("Failed to follow the Discord Activity's participants:", ss)
        }));
        try {
          const ss = await this.fetchCount();
          null === this.count && (this.count = ss)
        } catch (ss) {
          console.error("Failed to get the Discord Activity's participants:", ss)
        }
      }
      getCount() {
        return this.count
      }
      set(ss) {
        ss !== this.count && (this.count = ss, this.onChange())
      }
    }
    var ps = xs(2238);
    async function us(ss, ds) {
      try {
        return await ds
      } catch (xs) {
        if ("object" === typeof xs && null !== xs && "message" in xs && "string" === typeof xs.message) throw new ps.d(ss, "code" in xs && "number" === typeof xs.code ? xs.code : null, xs.message);
        throw new ps.d(ss, null, String(xs))
      }
    }
    var gs = function(ss) {
        return ss.APPLICATION_COMMANDS = "applications.commands", ss.IDENTIFY = "identify", ss.GUILDS = "guilds", ss.READ_DM_CHANNELS = "dm_channels.read", ss.WRITE_ACTIVITIES = "rpc.activities.write", ss
      }(gs || {}),
      es = function(ss) {
        return ss[ss.PLAYING = 0] = "PLAYING", ss
      }(es || {});
    class Rs {
      constructor(ss) {
        this.discordSdk = ss, this.guildNameCache = {}, this.startTime = Date.now(), this.cachedAccessToken = null, this.activityUpdateId = 0, this.authenticated = !1, this.presence = null, this.participants = new Os((async () => {
          const {
            participants: ss
          } = await us("getActivityInstanceConnectedParticipants", this.discordSdk.commands.getActivityInstanceConnectedParticipants());
          return ss.length
        }), (ss => us("subscribe", this.discordSdk.subscribe("ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE", (ds => {
          let {
            participants: xs
          } = ds;
          ss(xs.length)
        })))), (() => {
          null !== this.presence && null !== this.presence.partyCap && this.sendPresence()
        }))
      }
      static async setup() {
        console.log("Setting up Discord SDK with client id", Es.b.discordClientID);
        const ss = new fs.e(Es.b.discordClientID, {
          disableConsoleLogOverride: !0
        });
        let ds = !1;
        setTimeout((() => {
          ds || (console.warn("Discord SDK took too long to initialize"), (0, Ys.reloadBloxd)())
        }), 15e3), await ss.ready(), ds = !0;
        const xs = new Rs(ss);
        return xs.isMobilePlatform() ? (xs.applyDiscordSafeAreaNotch(), window.addEventListener("resize", (() => {
          xs.applyDiscordSafeAreaNotch()
        }))) : await xs.encourageHardwareAcceleration(), xs
      }
      async encourageHardwareAcceleration() {
        try {
          const {
            enabled: ss
          } = await us("encourageHardwareAcceleration", this.discordSdk.commands.encourageHardwareAcceleration());
          ss || console.warn("Hardware acceleration not enabled in the Discord client")
        } catch (ss) {
          console.error("Failed to encourage hardware acceleration in the Discord client", ss)
        }
      }
      async updateActivityDescription(ss) {
        const ds = ++this.activityUpdateId,
          {
            primary: xs,
            secondary: fs
          } = "homePage" === ss ? {
            primary: "Chilling in the Main Menu",
            secondary: void 0
          } : await Fs();
        var Bs, Gs;
        ds === this.activityUpdateId && (this.presence = {
          details: xs,
          state: fs,
          partyCap: (Bs = "homePage" === ss, Gs = (0, Xs.h)((0, Xs.d)()), Bs || Gs ? is.e : null)
        }, await this.sendPresence())
      }
      async sendPresence() {
        if (!this.authenticated || null === this.presence) return;
        const {
          details: ss,
          state: ds,
          partyCap: xs
        } = this.presence, fs = (Bs = this.participants.getCount(), Gs = xs, null === Bs || null === Gs ? null : [Math.min(Bs, Gs), Gs]);
        var Bs, Gs;
        await us("setActivity", this.discordSdk.commands.setActivity({
          activity: {
            type: es.PLAYING,
            details: ss,
            state: ds,
            assets: {
              large_image: "icon",
              large_text: ss
            },
            timestamps: {
              start: this.startTime
            },
            party: null === fs ? void 0 : {
              size: fs
            }
          }
        })).catch((ds => {
          console.error(`Failed to update Discord activity rich presence with description="${ss}":`, ds)
        }))
      }
      async invite(ss, ds) {
        try {
          return await us("openInviteDialog", this.discordSdk.commands.openInviteDialog()), "dialog"
        } catch (fs) {
          console.log("Discord's invite dialog didn't open, so sharing a link instead:", fs)
        }
        const {
          success: xs
        } = await us("shareLink", this.discordSdk.commands.shareLink({
          message: ds,
          custom_id: null !== ss && void 0 !== ss ? ss : void 0
        }));
        return xs ? "share_link" : "share_link_closed"
      }
      getLaunchCustomId() {
        return this.discordSdk.customId
      }
      getCurrentChannelType() {
        const {
          channelId: ss,
          guildId: ds
        } = this.getCurrentChannelAndGuild();
        return null !== ds ? Bs.d.GUILD : null !== ss ? Bs.d.DM : null
      }
      getRequiredScopeForCurrentChannel() {
        const ss = this.getCurrentChannelType(),
          ds = [gs.APPLICATION_COMMANDS, gs.IDENTIFY, gs.GUILDS, gs.WRITE_ACTIVITIES];
        switch (ss) {
          case Bs.d.DM:
          case Bs.d.GUILD:
            return [...ds];
          default:
            throw new Error(`Unknown Discord channel type: ${ss}`)
        }
      }
      getCurrentChannelAndGuild() {
        const {
          channelId: ss,
          guildId: ds
        } = this.discordSdk;
        return {
          channelId: null !== ss && void 0 !== ss ? ss : null,
          guildId: null !== ds && void 0 !== ds ? ds : null
        }
      }
      async askDiscordUserForAuthorization() {
        const ss = this.getRequiredScopeForCurrentChannel(),
          {
            code: ds
          } = await us("authorize", this.discordSdk.commands.authorize({
            client_id: Es.b.discordClientID,
            response_type: "code",
            state: "",
            prompt: "none",
            scope: ss
          }));
        return ds
      }
      getCachedAccessToken() {
        return this.cachedAccessToken
      }
      setCachedAccessToken(ss) {
        this.cachedAccessToken = ss
      }
      registerGuild(ss, ds) {
        this.guildNameCache[ss] = ds
      }
      async authenticate(ss) {
        await us("authenticate", this.discordSdk.commands.authenticate({
          access_token: ss
        })), this.authenticated || (this.authenticated = !0, this.participants.start().then((() => this.sendPresence())))
      }
      async getUserLocale() {
        try {
          const {
            locale: ss
          } = await us("userSettingsGetLocale", this.discordSdk.commands.userSettingsGetLocale());
          return ss
        } catch (ss) {
          return console.error("Failed to get user locale from Discord:", ss), null
        }
      }
      async getChannelName(ss) {
        return us("getChannel", this.discordSdk.commands.getChannel({
          channel_id: ss
        })).then((ss => ss.name)).catch((() => "Your Current Discord Chat"))
      }
      async getDiscordContextFromChannelId(ss) {
        const ds = await this.getChannelName(ss);
        return Bs.j.from({
          type: Bs.d.DM,
          channelId: ss,
          channelName: ds
        })
      }
      getDiscordContextFromGuildId(ss) {
        const ds = this.guildNameCache[ss];
        return (0, Gs.P)(ds) ? null : Bs.g.from({
          type: Bs.d.GUILD,
          guildId: ss,
          guildName: ds
        })
      }
      async getCurrentDiscordContext() {
        const {
          channelId: ss,
          guildId: ds
        } = this.getCurrentChannelAndGuild();
        return null !== ds ? this.getDiscordContextFromGuildId(ds) : null !== ss ? this.getDiscordContextFromChannelId(ss) : null
      }
      exit(ss) {
        console.log("Exiting Discord Activity:", ss), this.discordSdk.close(fs.l.CLOSE_NORMAL, ss)
      }
      isMobilePlatform() {
        return this.discordSdk.platform === fs.h.MOBILE
      }
      applyDiscordSafeAreaNotch() {
        const ss = getComputedStyle(document.documentElement),
          ds = (ds, xs) => {
            const fs = parseFloat(ss.getPropertyValue(`--discord-safe-area-inset-${ds}`));
            return isNaN(fs) || 0 === xs ? 0 : fs / xs * 100
          };
        rs.c.set({
          notchSize: {
            top: ds("top", window.innerHeight),
            right: Math.max(ds("right", window.innerWidth), 7),
            bottom: 0,
            left: ds("left", window.innerWidth)
          }
        })
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);