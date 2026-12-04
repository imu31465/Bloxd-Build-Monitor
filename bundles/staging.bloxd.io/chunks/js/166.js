export const id = 166;
export const ids = [166];
export const modules = {
  8422: (ss, Ms, qs) => {
    qs.r(Ms), qs.d(Ms, {
      BloxdDiscordActivitySdk: () => Ws
    });
    var Ps = qs(8424),
      as = qs(429),
      Ys = qs(766),
      bs = qs(2114),
      gs = qs(1654),
      vs = qs(25),
      Fs = qs(1484),
      zs = qs(107),
      Xs = qs(1467),
      ds = qs(1511),
      os = qs(3721);
    const Bs = {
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
      Os = {
        goalRush: "Playing",
        heroesvbrainrots: "Battling",
        hideseek: "Playing",
        bingo: "Playing"
      };
    async function is() {
      const ss = (0, gs.e)(),
        {
          verb: Ms,
          title: qs
        } = await async function(ss) {
          var Ms;
          const qs = "Playing";
          if ((0, Ys.F)(ss)) return {
            verb: qs,
            title: "Bloxd"
          };
          const Ps = (0, zs.m)(ss);
          var as;
          if (null !== Ps) return {
            verb: null !== (as = Os[ss]) && void 0 !== as ? as : Bs[Ps.type],
            title: await (0, Xs.F)(ds.b.ENGLISH, Ps.title)
          };
          const bs = await (0, os.e)(ss);
          return {
            verb: null !== (Ms = bs && Bs[bs.gameCategory]) && void 0 !== Ms ? Ms : qs,
            title: (null === bs || void 0 === bs ? void 0 : bs.name) || "a Custom World"
          }
        }(ss.requestedGameNameWithVariation);
      if ((0, gs.j)(ss)) return {
        primary: `${Ms} in a Discord World`
      };
      const Ps = `${Ms} in ${qs}`;
      return (0, Ys.F)(ss.lobbyName) ? {
        primary: Ps
      } : {
        primary: Ps,
        secondary: `Lobby ${ss.lobbyName}`
      }
    }
    var Ds = qs(239);
    class ts {
      constructor(ss, Ms, qs) {
        this.fetchCount = ss, this.subscribeToCount = Ms, this.onChange = qs, this.count = null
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
    var Gs = qs(2262);
    async function Zs(ss, Ms) {
      try {
        return await Ms
      } catch (qs) {
        if ("object" === typeof qs && null !== qs && "message" in qs && "string" === typeof qs.message) throw new Gs.c(ss, "code" in qs && "number" === typeof qs.code ? qs.code : null, qs.message);
        throw new Gs.c(ss, null, String(qs))
      }
    }
    var Us = function(ss) {
        return ss.APPLICATION_COMMANDS = "applications.commands", ss.IDENTIFY = "identify", ss.GUILDS = "guilds", ss.READ_DM_CHANNELS = "dm_channels.read", ss.WRITE_ACTIVITIES = "rpc.activities.write", ss
      }(Us || {}),
      Qs = function(ss) {
        return ss[ss.PLAYING = 0] = "PLAYING", ss
      }(Qs || {});
    class Ws {
      constructor(ss) {
        this.discordSdk = ss, this.guildNameCache = {}, this.startTime = Date.now(), this.cachedAccessToken = null, this.activityUpdateId = 0, this.authenticated = !1, this.presence = null, this.participants = new ts((async () => {
          const {
            participants: ss
          } = await Zs("getActivityInstanceConnectedParticipants", this.discordSdk.commands.getActivityInstanceConnectedParticipants());
          return ss.length
        }), (ss => Zs("subscribe", this.discordSdk.subscribe("ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE", (Ms => {
          let {
            participants: qs
          } = Ms;
          ss(qs.length)
        })))), (() => {
          null !== this.presence && null !== this.presence.partyCap && this.sendPresence()
        }))
      }
      static async setup() {
        console.log("Setting up Discord SDK with client id", Fs.b.discordClientID);
        const ss = new Ps.b(Fs.b.discordClientID, {
          disableConsoleLogOverride: !0
        });
        let Ms = !1;
        setTimeout((() => {
          Ms || (console.warn("Discord SDK took too long to initialize"), (0, bs.reloadBloxd)())
        }), 15e3), await ss.ready(), Ms = !0;
        const qs = new Ws(ss);
        return qs.isMobilePlatform() ? (qs.applyDiscordSafeAreaNotch(), window.addEventListener("resize", (() => {
          qs.applyDiscordSafeAreaNotch()
        }))) : await qs.encourageHardwareAcceleration(), qs
      }
      async encourageHardwareAcceleration() {
        try {
          const {
            enabled: ss
          } = await Zs("encourageHardwareAcceleration", this.discordSdk.commands.encourageHardwareAcceleration());
          ss || console.warn("Hardware acceleration not enabled in the Discord client")
        } catch (ss) {
          console.error("Failed to encourage hardware acceleration in the Discord client", ss)
        }
      }
      async updateActivityDescription(ss) {
        const Ms = ++this.activityUpdateId,
          {
            primary: qs,
            secondary: Ps
          } = "homePage" === ss ? {
            primary: "Chilling in the Main Menu",
            secondary: void 0
          } : await is();
        var as, Ys;
        Ms === this.activityUpdateId && (this.presence = {
          details: qs,
          state: Ps,
          partyCap: (as = "homePage" === ss, Ys = (0, gs.j)((0, gs.e)()), as || Ys ? Ds.d : null)
        }, await this.sendPresence())
      }
      async sendPresence() {
        if (!this.authenticated || null === this.presence) return;
        const {
          details: ss,
          state: Ms,
          partyCap: qs
        } = this.presence, Ps = (as = this.participants.getCount(), Ys = qs, null === as || null === Ys ? null : [Math.min(as, Ys), Ys]);
        var as, Ys;
        await Zs("setActivity", this.discordSdk.commands.setActivity({
          activity: {
            type: Qs.PLAYING,
            details: ss,
            state: Ms,
            assets: {
              large_image: "icon",
              large_text: ss
            },
            timestamps: {
              start: this.startTime
            },
            party: null === Ps ? void 0 : {
              size: Ps
            }
          }
        })).catch((Ms => {
          console.error(`Failed to update Discord activity rich presence with description="${ss}":`, Ms)
        }))
      }
      async invite(ss, Ms) {
        try {
          return await Zs("openInviteDialog", this.discordSdk.commands.openInviteDialog()), "dialog"
        } catch (Ps) {
          console.log("Discord's invite dialog didn't open, so sharing a link instead:", Ps)
        }
        const {
          success: qs
        } = await Zs("shareLink", this.discordSdk.commands.shareLink({
          message: Ms,
          custom_id: null !== ss && void 0 !== ss ? ss : void 0
        }));
        return qs ? "share_link" : "share_link_closed"
      }
      getLaunchCustomId() {
        return this.discordSdk.customId
      }
      getCurrentChannelType() {
        const {
          channelId: ss,
          guildId: Ms
        } = this.getCurrentChannelAndGuild();
        return null !== Ms ? as.e.GUILD : null !== ss ? as.e.DM : null
      }
      getRequiredScopeForCurrentChannel() {
        const ss = this.getCurrentChannelType(),
          Ms = [Us.APPLICATION_COMMANDS, Us.IDENTIFY, Us.GUILDS, Us.WRITE_ACTIVITIES];
        switch (ss) {
          case as.e.DM:
          case as.e.GUILD:
            return [...Ms];
          default:
            throw new Error(`Unknown Discord channel type: ${ss}`)
        }
      }
      getCurrentChannelAndGuild() {
        const {
          channelId: ss,
          guildId: Ms
        } = this.discordSdk;
        return {
          channelId: null !== ss && void 0 !== ss ? ss : null,
          guildId: null !== Ms && void 0 !== Ms ? Ms : null
        }
      }
      async askDiscordUserForAuthorization() {
        const ss = this.getRequiredScopeForCurrentChannel(),
          {
            code: Ms
          } = await Zs("authorize", this.discordSdk.commands.authorize({
            client_id: Fs.b.discordClientID,
            response_type: "code",
            state: "",
            prompt: "none",
            scope: ss
          }));
        return Ms
      }
      getCachedAccessToken() {
        return this.cachedAccessToken
      }
      setCachedAccessToken(ss) {
        this.cachedAccessToken = ss
      }
      registerGuild(ss, Ms) {
        this.guildNameCache[ss] = Ms
      }
      async authenticate(ss) {
        await Zs("authenticate", this.discordSdk.commands.authenticate({
          access_token: ss
        })), this.authenticated || (this.authenticated = !0, this.participants.start().then((() => this.sendPresence())))
      }
      async getUserLocale() {
        try {
          const {
            locale: ss
          } = await Zs("userSettingsGetLocale", this.discordSdk.commands.userSettingsGetLocale());
          return ss
        } catch (ss) {
          return console.error("Failed to get user locale from Discord:", ss), null
        }
      }
      async getChannelName(ss) {
        return Zs("getChannel", this.discordSdk.commands.getChannel({
          channel_id: ss
        })).then((ss => ss.name)).catch((() => "Your Current Discord Chat"))
      }
      async getDiscordContextFromChannelId(ss) {
        const Ms = await this.getChannelName(ss);
        return as.j.from({
          type: as.e.DM,
          channelId: ss,
          channelName: Ms
        })
      }
      getDiscordContextFromGuildId(ss) {
        const Ms = this.guildNameCache[ss];
        return (0, Ys.F)(Ms) ? null : as.i.from({
          type: as.e.GUILD,
          guildId: ss,
          guildName: Ms
        })
      }
      async getCurrentDiscordContext() {
        const {
          channelId: ss,
          guildId: Ms
        } = this.getCurrentChannelAndGuild();
        return null !== Ms ? this.getDiscordContextFromGuildId(Ms) : null !== ss ? this.getDiscordContextFromChannelId(ss) : null
      }
      exit(ss) {
        console.log("Exiting Discord Activity:", ss), this.discordSdk.close(Ps.d.CLOSE_NORMAL, ss)
      }
      isMobilePlatform() {
        return this.discordSdk.platform === Ps.c.MOBILE
      }
      applyDiscordSafeAreaNotch() {
        const ss = getComputedStyle(document.documentElement),
          Ms = (Ms, qs) => {
            const Ps = parseFloat(ss.getPropertyValue(`--discord-safe-area-inset-${Ms}`));
            return isNaN(Ps) || 0 === qs ? 0 : Ps / qs * 100
          };
        vs.d.set({
          notchSize: {
            top: Ms("top", window.innerHeight),
            right: Math.max(Ms("right", window.innerWidth), 7),
            bottom: 0,
            left: Ms("left", window.innerWidth)
          }
        })
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);