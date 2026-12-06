export const id = 166;
export const ids = [166];
export const modules = {
  8646: (ss, Cs, ts) => {
    ts.r(Cs), ts.d(Cs, {
      BloxdDiscordActivitySdk: () => ns
    });
    var ks = ts(8651),
      os = ts(389),
      Es = ts(707),
      Ps = ts(2083),
      Os = ts(1619),
      zs = ts(12),
      hs = ts(1440),
      ps = ts(108),
      xs = ts(1428),
      Ds = ts(1464),
      qs = ts(3730);
    const fs = {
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
      Hs = {
        goalRush: "Playing",
        heroesvbrainrots: "Battling",
        hideseek: "Playing",
        bingo: "Playing"
      };
    async function Ts() {
      const ss = (0, Os.b)(),
        {
          verb: Cs,
          title: ts
        } = await async function(ss) {
          var Cs;
          const ts = "Playing";
          if ((0, Es.N)(ss)) return {
            verb: ts,
            title: "Bloxd"
          };
          const ks = (0, ps.l)(ss);
          var os;
          if (null !== ks) return {
            verb: null !== (os = Hs[ss]) && void 0 !== os ? os : fs[ks.type],
            title: await (0, xs.B)(Ds.c.ENGLISH, ks.title)
          };
          const Ps = await (0, qs.d)(ss);
          return {
            verb: null !== (Cs = Ps && fs[Ps.gameCategory]) && void 0 !== Cs ? Cs : ts,
            title: (null === Ps || void 0 === Ps ? void 0 : Ps.name) || "a Custom World"
          }
        }(ss.requestedGameNameWithVariation);
      if ((0, Os.h)(ss)) return {
        primary: `${Cs} in a Discord World`
      };
      const ks = `${Cs} in ${ts}`;
      return (0, Es.N)(ss.lobbyName) ? {
        primary: ks
      } : {
        primary: ks,
        secondary: `Lobby ${ss.lobbyName}`
      }
    }
    var Ms = ts(233);
    class ws {
      constructor(ss, Cs, ts) {
        this.fetchCount = ss, this.subscribeToCount = Cs, this.onChange = ts, this.count = null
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
    var Xs = ts(2214);
    async function As(ss, Cs) {
      try {
        return await Cs
      } catch (ts) {
        if ("object" === typeof ts && null !== ts && "message" in ts && "string" === typeof ts.message) throw new Xs.b(ss, "code" in ts && "number" === typeof ts.code ? ts.code : null, ts.message);
        throw new Xs.b(ss, null, String(ts))
      }
    }
    var Ss = function(ss) {
        return ss.APPLICATION_COMMANDS = "applications.commands", ss.IDENTIFY = "identify", ss.GUILDS = "guilds", ss.READ_DM_CHANNELS = "dm_channels.read", ss.WRITE_ACTIVITIES = "rpc.activities.write", ss
      }(Ss || {}),
      us = function(ss) {
        return ss[ss.PLAYING = 0] = "PLAYING", ss
      }(us || {});
    class ns {
      constructor(ss) {
        this.discordSdk = ss, this.guildNameCache = {}, this.startTime = Date.now(), this.cachedAccessToken = null, this.activityUpdateId = 0, this.authenticated = !1, this.presence = null, this.participants = new ws((async () => {
          const {
            participants: ss
          } = await As("getActivityInstanceConnectedParticipants", this.discordSdk.commands.getActivityInstanceConnectedParticipants());
          return ss.length
        }), (ss => As("subscribe", this.discordSdk.subscribe("ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE", (Cs => {
          let {
            participants: ts
          } = Cs;
          ss(ts.length)
        })))), (() => {
          null !== this.presence && null !== this.presence.partyCap && this.sendPresence()
        }))
      }
      static async setup() {
        console.log("Setting up Discord SDK with client id", hs.d.discordClientID);
        const ss = new ks.b(hs.d.discordClientID, {
          disableConsoleLogOverride: !0
        });
        let Cs = !1;
        setTimeout((() => {
          Cs || (console.warn("Discord SDK took too long to initialize"), (0, Ps.reloadBloxd)())
        }), 15e3), await ss.ready(), Cs = !0;
        const ts = new ns(ss);
        return ts.isMobilePlatform() ? (ts.applyDiscordSafeAreaNotch(), window.addEventListener("resize", (() => {
          ts.applyDiscordSafeAreaNotch()
        }))) : await ts.encourageHardwareAcceleration(), ts
      }
      async encourageHardwareAcceleration() {
        try {
          const {
            enabled: ss
          } = await As("encourageHardwareAcceleration", this.discordSdk.commands.encourageHardwareAcceleration());
          ss || console.warn("Hardware acceleration not enabled in the Discord client")
        } catch (ss) {
          console.error("Failed to encourage hardware acceleration in the Discord client", ss)
        }
      }
      async updateActivityDescription(ss) {
        const Cs = ++this.activityUpdateId,
          {
            primary: ts,
            secondary: ks
          } = "homePage" === ss ? {
            primary: "Chilling in the Main Menu",
            secondary: void 0
          } : await Ts();
        var os, Es;
        Cs === this.activityUpdateId && (this.presence = {
          details: ts,
          state: ks,
          partyCap: (os = "homePage" === ss, Es = (0, Os.h)((0, Os.b)()), os || Es ? Ms.c : null)
        }, await this.sendPresence())
      }
      async sendPresence() {
        if (!this.authenticated || null === this.presence) return;
        const {
          details: ss,
          state: Cs,
          partyCap: ts
        } = this.presence, ks = (os = this.participants.getCount(), Es = ts, null === os || null === Es ? null : [Math.min(os, Es), Es]);
        var os, Es;
        await As("setActivity", this.discordSdk.commands.setActivity({
          activity: {
            type: us.PLAYING,
            details: ss,
            state: Cs,
            assets: {
              large_image: "icon",
              large_text: ss
            },
            timestamps: {
              start: this.startTime
            },
            party: null === ks ? void 0 : {
              size: ks
            }
          }
        })).catch((Cs => {
          console.error(`Failed to update Discord activity rich presence with description="${ss}":`, Cs)
        }))
      }
      async invite(ss, Cs) {
        try {
          return await As("openInviteDialog", this.discordSdk.commands.openInviteDialog()), "dialog"
        } catch (ks) {
          console.log("Discord's invite dialog didn't open, so sharing a link instead:", ks)
        }
        const {
          success: ts
        } = await As("shareLink", this.discordSdk.commands.shareLink({
          message: Cs,
          custom_id: null !== ss && void 0 !== ss ? ss : void 0
        }));
        return ts ? "share_link" : "share_link_closed"
      }
      getLaunchCustomId() {
        return this.discordSdk.customId
      }
      getCurrentChannelType() {
        const {
          channelId: ss,
          guildId: Cs
        } = this.getCurrentChannelAndGuild();
        return null !== Cs ? os.e.GUILD : null !== ss ? os.e.DM : null
      }
      getRequiredScopeForCurrentChannel() {
        const ss = this.getCurrentChannelType(),
          Cs = [Ss.APPLICATION_COMMANDS, Ss.IDENTIFY, Ss.GUILDS, Ss.WRITE_ACTIVITIES];
        switch (ss) {
          case os.e.DM:
          case os.e.GUILD:
            return [...Cs];
          default:
            throw new Error(`Unknown Discord channel type: ${ss}`)
        }
      }
      getCurrentChannelAndGuild() {
        const {
          channelId: ss,
          guildId: Cs
        } = this.discordSdk;
        return {
          channelId: null !== ss && void 0 !== ss ? ss : null,
          guildId: null !== Cs && void 0 !== Cs ? Cs : null
        }
      }
      async askDiscordUserForAuthorization() {
        const ss = this.getRequiredScopeForCurrentChannel(),
          {
            code: Cs
          } = await As("authorize", this.discordSdk.commands.authorize({
            client_id: hs.d.discordClientID,
            response_type: "code",
            state: "",
            prompt: "none",
            scope: ss
          }));
        return Cs
      }
      getCachedAccessToken() {
        return this.cachedAccessToken
      }
      setCachedAccessToken(ss) {
        this.cachedAccessToken = ss
      }
      registerGuild(ss, Cs) {
        this.guildNameCache[ss] = Cs
      }
      async authenticate(ss) {
        await As("authenticate", this.discordSdk.commands.authenticate({
          access_token: ss
        })), this.authenticated || (this.authenticated = !0, this.participants.start().then((() => this.sendPresence())))
      }
      async getUserLocale() {
        try {
          const {
            locale: ss
          } = await As("userSettingsGetLocale", this.discordSdk.commands.userSettingsGetLocale());
          return ss
        } catch (ss) {
          return console.error("Failed to get user locale from Discord:", ss), null
        }
      }
      async getChannelName(ss) {
        return As("getChannel", this.discordSdk.commands.getChannel({
          channel_id: ss
        })).then((ss => ss.name)).catch((() => "Your Current Discord Chat"))
      }
      async getDiscordContextFromChannelId(ss) {
        const Cs = await this.getChannelName(ss);
        return os.m.from({
          type: os.e.DM,
          channelId: ss,
          channelName: Cs
        })
      }
      getDiscordContextFromGuildId(ss) {
        const Cs = this.guildNameCache[ss];
        return (0, Es.N)(Cs) ? null : os.i.from({
          type: os.e.GUILD,
          guildId: ss,
          guildName: Cs
        })
      }
      async getCurrentDiscordContext() {
        const {
          channelId: ss,
          guildId: Cs
        } = this.getCurrentChannelAndGuild();
        return null !== Cs ? this.getDiscordContextFromGuildId(Cs) : null !== ss ? this.getDiscordContextFromChannelId(ss) : null
      }
      exit(ss) {
        console.log("Exiting Discord Activity:", ss), this.discordSdk.close(ks.g.CLOSE_NORMAL, ss)
      }
      isMobilePlatform() {
        return this.discordSdk.platform === ks.d.MOBILE
      }
      applyDiscordSafeAreaNotch() {
        const ss = getComputedStyle(document.documentElement),
          Cs = (Cs, ts) => {
            const ks = parseFloat(ss.getPropertyValue(`--discord-safe-area-inset-${Cs}`));
            return isNaN(ks) || 0 === ts ? 0 : ks / ts * 100
          };
        zs.c.set({
          notchSize: {
            top: Cs("top", window.innerHeight),
            right: Math.max(Cs("right", window.innerWidth), 7),
            bottom: 0,
            left: Cs("left", window.innerWidth)
          }
        })
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);