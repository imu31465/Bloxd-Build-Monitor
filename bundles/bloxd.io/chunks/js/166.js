export const id = 166;
export const ids = [166];
export const modules = {
  8504: (FF, cF, IF) => {
    IF.r(cF), IF.d(cF, {
      BloxdDiscordActivitySdk: () => fF
    });
    var KF = IF(8506),
      sF = IF(435),
      AF = IF(741),
      uF = IF(2029),
      iF = IF(1582),
      bF = IF(26),
      oF = IF(1407),
      rF = IF(144),
      GF = IF(1393),
      kF = IF(1442),
      QF = IF(3671);
    const YF = {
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
      zF = {
        goalRush: "Playing",
        heroesvbrainrots: "Battling",
        hideseek: "Playing",
        bingo: "Playing"
      };
    async function BF() {
      const FF = (0, iF.e)(),
        {
          verb: cF,
          title: IF
        } = await async function(FF) {
          var cF;
          const IF = "Playing";
          if ((0, AF.y)(FF)) return {
            verb: IF,
            title: "Bloxd"
          };
          const KF = (0, rF.i)(FF);
          var sF;
          if (null !== KF) return {
            verb: null !== (sF = zF[FF]) && void 0 !== sF ? sF : YF[KF.type],
            title: await (0, GF.B)(kF.d.ENGLISH, KF.title)
          };
          const uF = await (0, QF.e)(FF);
          return {
            verb: null !== (cF = uF && YF[uF.gameCategory]) && void 0 !== cF ? cF : IF,
            title: (null === uF || void 0 === uF ? void 0 : uF.name) || "a Custom World"
          }
        }(FF.requestedGameNameWithVariation);
      if ((0, iF.h)(FF)) return {
        primary: `${cF} in a Discord World`
      };
      const KF = `${cF} in ${IF}`;
      return (0, AF.y)(FF.lobbyName) ? {
        primary: KF
      } : {
        primary: KF,
        secondary: `Lobby ${FF.lobbyName}`
      }
    }
    var JF = IF(267);
    class SF {
      constructor(FF, cF, IF) {
        this.fetchCount = FF, this.subscribeToCount = cF, this.onChange = IF, this.count = null
      }
      async start() {
        this.subscribeToCount((FF => {
          this.set(FF)
        })).catch((FF => {
          console.error("Failed to follow the Discord Activity's participants:", FF)
        }));
        try {
          const FF = await this.fetchCount();
          null === this.count && (this.count = FF)
        } catch (FF) {
          console.error("Failed to get the Discord Activity's participants:", FF)
        }
      }
      getCount() {
        return this.count
      }
      set(FF) {
        FF !== this.count && (this.count = FF, this.onChange())
      }
    }
    var VF = IF(2164);
    async function tF(FF, cF) {
      try {
        return await cF
      } catch (IF) {
        if ("object" === typeof IF && null !== IF && "message" in IF && "string" === typeof IF.message) throw new VF.d(FF, "code" in IF && "number" === typeof IF.code ? IF.code : null, IF.message);
        throw new VF.d(FF, null, String(IF))
      }
    }
    var RF = function(FF) {
        return FF.APPLICATION_COMMANDS = "applications.commands", FF.IDENTIFY = "identify", FF.GUILDS = "guilds", FF.READ_DM_CHANNELS = "dm_channels.read", FF.WRITE_ACTIVITIES = "rpc.activities.write", FF
      }(RF || {}),
      pF = function(FF) {
        return FF[FF.PLAYING = 0] = "PLAYING", FF
      }(pF || {});
    class fF {
      constructor(FF) {
        this.discordSdk = FF, this.guildNameCache = {}, this.startTime = Date.now(), this.cachedAccessToken = null, this.activityUpdateId = 0, this.authenticated = !1, this.presence = null, this.participants = new SF((async () => {
          const {
            participants: FF
          } = await tF("getActivityInstanceConnectedParticipants", this.discordSdk.commands.getActivityInstanceConnectedParticipants());
          return FF.length
        }), (FF => tF("subscribe", this.discordSdk.subscribe("ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE", (cF => {
          let {
            participants: IF
          } = cF;
          FF(IF.length)
        })))), (() => {
          null !== this.presence && null !== this.presence.partyCap && this.sendPresence()
        }))
      }
      static async setup() {
        console.log("Setting up Discord SDK with client id", oF.c.discordClientID);
        const FF = new KF.b(oF.c.discordClientID, {
          disableConsoleLogOverride: !0
        });
        let cF = !1;
        setTimeout((() => {
          cF || (console.warn("Discord SDK took too long to initialize"), (0, uF.reloadBloxd)())
        }), 15e3), await FF.ready(), cF = !0;
        const IF = new fF(FF);
        return IF.isMobilePlatform() ? (IF.applyDiscordSafeAreaNotch(), window.addEventListener("resize", (() => {
          IF.applyDiscordSafeAreaNotch()
        }))) : await IF.encourageHardwareAcceleration(), IF
      }
      async encourageHardwareAcceleration() {
        try {
          const {
            enabled: FF
          } = await tF("encourageHardwareAcceleration", this.discordSdk.commands.encourageHardwareAcceleration());
          FF || console.warn("Hardware acceleration not enabled in the Discord client")
        } catch (FF) {
          console.error("Failed to encourage hardware acceleration in the Discord client", FF)
        }
      }
      async updateActivityDescription(FF) {
        const cF = ++this.activityUpdateId,
          {
            primary: IF,
            secondary: KF
          } = "homePage" === FF ? {
            primary: "Chilling in the Main Menu",
            secondary: void 0
          } : await BF();
        var sF, AF;
        cF === this.activityUpdateId && (this.presence = {
          details: IF,
          state: KF,
          partyCap: (sF = "homePage" === FF, AF = (0, iF.h)((0, iF.e)()), sF || AF ? JF.c : null)
        }, await this.sendPresence())
      }
      async sendPresence() {
        if (!this.authenticated || null === this.presence) return;
        const {
          details: FF,
          state: cF,
          partyCap: IF
        } = this.presence, KF = (sF = this.participants.getCount(), AF = IF, null === sF || null === AF ? null : [Math.min(sF, AF), AF]);
        var sF, AF;
        await tF("setActivity", this.discordSdk.commands.setActivity({
          activity: {
            type: pF.PLAYING,
            details: FF,
            state: cF,
            assets: {
              large_image: "icon",
              large_text: FF
            },
            timestamps: {
              start: this.startTime
            },
            party: null === KF ? void 0 : {
              size: KF
            }
          }
        })).catch((cF => {
          console.error(`Failed to update Discord activity rich presence with description="${FF}":`, cF)
        }))
      }
      async invite(FF, cF) {
        try {
          return await tF("openInviteDialog", this.discordSdk.commands.openInviteDialog()), "dialog"
        } catch (KF) {
          console.log("Discord's invite dialog didn't open, so sharing a link instead:", KF)
        }
        const {
          success: IF
        } = await tF("shareLink", this.discordSdk.commands.shareLink({
          message: cF,
          custom_id: null !== FF && void 0 !== FF ? FF : void 0
        }));
        return IF ? "share_link" : "share_link_closed"
      }
      getLaunchCustomId() {
        return this.discordSdk.customId
      }
      getCurrentChannelType() {
        const {
          channelId: FF,
          guildId: cF
        } = this.getCurrentChannelAndGuild();
        return null !== cF ? sF.b.GUILD : null !== FF ? sF.b.DM : null
      }
      getRequiredScopeForCurrentChannel() {
        const FF = this.getCurrentChannelType(),
          cF = [RF.APPLICATION_COMMANDS, RF.IDENTIFY, RF.GUILDS, RF.WRITE_ACTIVITIES];
        switch (FF) {
          case sF.b.DM:
          case sF.b.GUILD:
            return [...cF];
          default:
            throw new Error(`Unknown Discord channel type: ${FF}`)
        }
      }
      getCurrentChannelAndGuild() {
        const {
          channelId: FF,
          guildId: cF
        } = this.discordSdk;
        return {
          channelId: null !== FF && void 0 !== FF ? FF : null,
          guildId: null !== cF && void 0 !== cF ? cF : null
        }
      }
      async askDiscordUserForAuthorization() {
        const FF = this.getRequiredScopeForCurrentChannel(),
          {
            code: cF
          } = await tF("authorize", this.discordSdk.commands.authorize({
            client_id: oF.c.discordClientID,
            response_type: "code",
            state: "",
            prompt: "none",
            scope: FF
          }));
        return cF
      }
      getCachedAccessToken() {
        return this.cachedAccessToken
      }
      setCachedAccessToken(FF) {
        this.cachedAccessToken = FF
      }
      registerGuild(FF, cF) {
        this.guildNameCache[FF] = cF
      }
      async authenticate(FF) {
        await tF("authenticate", this.discordSdk.commands.authenticate({
          access_token: FF
        })), this.authenticated || (this.authenticated = !0, this.participants.start().then((() => this.sendPresence())))
      }
      async getUserLocale() {
        try {
          const {
            locale: FF
          } = await tF("userSettingsGetLocale", this.discordSdk.commands.userSettingsGetLocale());
          return FF
        } catch (FF) {
          return console.error("Failed to get user locale from Discord:", FF), null
        }
      }
      async getChannelName(FF) {
        return tF("getChannel", this.discordSdk.commands.getChannel({
          channel_id: FF
        })).then((FF => FF.name)).catch((() => "Your Current Discord Chat"))
      }
      async getDiscordContextFromChannelId(FF) {
        const cF = await this.getChannelName(FF);
        return sF.g.from({
          type: sF.b.DM,
          channelId: FF,
          channelName: cF
        })
      }
      getDiscordContextFromGuildId(FF) {
        const cF = this.guildNameCache[FF];
        return (0, AF.y)(cF) ? null : sF.d.from({
          type: sF.b.GUILD,
          guildId: FF,
          guildName: cF
        })
      }
      async getCurrentDiscordContext() {
        const {
          channelId: FF,
          guildId: cF
        } = this.getCurrentChannelAndGuild();
        return null !== cF ? this.getDiscordContextFromGuildId(cF) : null !== FF ? this.getDiscordContextFromChannelId(FF) : null
      }
      exit(FF) {
        console.log("Exiting Discord Activity:", FF), this.discordSdk.close(KF.d.CLOSE_NORMAL, FF)
      }
      isMobilePlatform() {
        return this.discordSdk.platform === KF.c.MOBILE
      }
      applyDiscordSafeAreaNotch() {
        const FF = getComputedStyle(document.documentElement),
          cF = (cF, IF) => {
            const KF = parseFloat(FF.getPropertyValue(`--discord-safe-area-inset-${cF}`));
            return isNaN(KF) || 0 === IF ? 0 : KF / IF * 100
          };
        bF.c.set({
          notchSize: {
            top: cF("top", window.innerHeight),
            right: Math.max(cF("right", window.innerWidth), 7),
            bottom: 0,
            left: cF("left", window.innerWidth)
          }
        })
      }
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);