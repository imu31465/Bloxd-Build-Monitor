export const id = 172;
export const ids = [172];
export const modules = {
  8742: (ee, Qe, je) => {
    je.r(Qe), je.d(Qe, {
      BloxdDiscordActivitySdk: () => he
    });
    var le = je(8746),
      Me = je(436),
      ae = je(735),
      Re = je(2119),
      ne = je(1624),
      Ye = je(20),
      re = je(1432),
      oe = je(145),
      Ke = je(1412),
      ie = je(1474),
      Ae = je(3828);
    const we = {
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
      fe = {
        goalRush: "Playing",
        heroesvbrainrots: "Battling",
        hideseek: "Playing",
        bingo: "Playing"
      };
    async function Ne() {
      const ee = (0, ne.d)(),
        {
          verb: Qe,
          title: je
        } = await async function(ee) {
          var Qe;
          const je = "Playing";
          if ((0, ae.F)(ee)) return {
            verb: je,
            title: "Bloxd"
          };
          const le = (0, oe.i)(ee);
          var Me;
          if (null !== le) return {
            verb: null !== (Me = fe[ee]) && void 0 !== Me ? Me : we[le.type],
            title: await (0, Ke.D)(ie.d.ENGLISH, le.title)
          };
          const Re = await (0, Ae.d)(ee);
          return {
            verb: null !== (Qe = Re && we[Re.gameCategory]) && void 0 !== Qe ? Qe : je,
            title: (null === Re || void 0 === Re ? void 0 : Re.name) || "a Custom World"
          }
        }(ee.requestedGameNameWithVariation);
      if ((0, ne.l)(ee)) return {
        primary: `${Qe} in a Discord World`
      };
      const le = `${Qe} in ${je}`;
      return (0, ae.F)(ee.lobbyName) ? {
        primary: le
      } : {
        primary: le,
        secondary: `Lobby ${ee.lobbyName}`
      }
    }
    var Pe = je(273);
    class me {
      constructor(ee, Qe, je) {
        this.fetchCount = ee, this.subscribeToCount = Qe, this.onChange = je, this.count = null
      }
      async start() {
        this.subscribeToCount((ee => {
          this.set(ee)
        })).catch((ee => {
          console.error("Failed to follow the Discord Activity's participants:", ee)
        }));
        try {
          const ee = await this.fetchCount();
          null === this.count && (this.count = ee)
        } catch (ee) {
          console.error("Failed to get the Discord Activity's participants:", ee)
        }
      }
      getCount() {
        return this.count
      }
      set(ee) {
        ee !== this.count && (this.count = ee, this.onChange())
      }
    }
    var pe = je(2250);
    class ce {
      constructor(ee) {
        this.discordSdk = ee
      }
      async getSkus() {
        const {
          skus: ee
        } = await (0, pe.f)("getSkus", this.discordSdk.commands.getSkus()), Qe = ie.h.get().getCurrentLanguageCode();
        return ee.map((ee => {
          let {
            id: je,
            price: Me
          } = ee;
          return {
            id: je,
            displayPrice: le.h.formatPrice(Me, Qe)
          }
        }))
      }
      async getEntitlements() {
        return (await (0, pe.f)("getEntitlements", this.discordSdk.commands.getEntitlements())).entitlements
      }
      startPurchase(ee) {
        return (0, pe.f)("startPurchase", this.discordSdk.commands.startPurchase({
          sku_id: ee
        }))
      }
      async onEntitlementCreated(ee) {
        const Qe = Qe => {
          let {
            entitlement: je
          } = Qe;
          ee(je)
        };
        return await (0, pe.f)("subscribe", this.discordSdk.subscribe("ENTITLEMENT_CREATE", Qe)), () => {
          (0, pe.f)("unsubscribe", this.discordSdk.unsubscribe("ENTITLEMENT_CREATE", Qe)).catch((ee => {
            console.error("Billing: unsubscribing from Discord's ENTITLEMENT_CREATE failed:", ee)
          }))
        }
      }
    }
    var ve = function(ee) {
        return ee.APPLICATION_COMMANDS = "applications.commands", ee.IDENTIFY = "identify", ee.GUILDS = "guilds", ee.READ_DM_CHANNELS = "dm_channels.read", ee.WRITE_ACTIVITIES = "rpc.activities.write", ee
      }(ve || {}),
      Se = function(ee) {
        return ee[ee.PLAYING = 0] = "PLAYING", ee
      }(Se || {});
    class he {
      constructor(ee) {
        this.discordSdk = ee, this.guildNameCache = {}, this.startTime = Date.now(), this.cachedAccessToken = null, this.activityUpdateId = 0, this.authenticatedAccessToken = null, this.presence = null, this.participants = new me((async () => {
          const {
            participants: ee
          } = await (0, pe.f)("getActivityInstanceConnectedParticipants", this.discordSdk.commands.getActivityInstanceConnectedParticipants());
          return ee.length
        }), (ee => (0, pe.f)("subscribe", this.discordSdk.subscribe("ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE", (Qe => {
          let {
            participants: je
          } = Qe;
          ee(je.length)
        })))), (() => {
          null !== this.presence && null !== this.presence.partyCap && this.sendPresence()
        })), this.store = void 0, this.store = new ce(ee)
      }
      static async setup() {
        console.log("Setting up Discord SDK with client id", re.c.discordClientID);
        const ee = new le.c(re.c.discordClientID, {
          disableConsoleLogOverride: !0
        });
        let Qe = !1;
        setTimeout((() => {
          Qe || (console.warn("Discord SDK took too long to initialize"), (0, Re.reloadBloxd)())
        }), 15e3), await ee.ready(), Qe = !0;
        const je = new he(ee);
        return je.isMobilePlatform() ? (je.applyDiscordSafeAreaNotch(), window.addEventListener("resize", (() => {
          je.applyDiscordSafeAreaNotch()
        }))) : await je.encourageHardwareAcceleration(), je
      }
      async encourageHardwareAcceleration() {
        try {
          const {
            enabled: ee
          } = await (0, pe.f)("encourageHardwareAcceleration", this.discordSdk.commands.encourageHardwareAcceleration());
          ee || console.warn("Hardware acceleration not enabled in the Discord client")
        } catch (ee) {
          console.error("Failed to encourage hardware acceleration in the Discord client", ee)
        }
      }
      async updateActivityDescription(ee) {
        const Qe = ++this.activityUpdateId,
          {
            primary: je,
            secondary: le
          } = "homePage" === ee ? {
            primary: "Chilling in the Main Menu",
            secondary: void 0
          } : await Ne();
        var Me, ae;
        Qe === this.activityUpdateId && (this.presence = {
          details: je,
          state: le,
          partyCap: (Me = "homePage" === ee, ae = (0, ne.l)((0, ne.d)()), Me || ae ? Pe.b : null)
        }, await this.sendPresence())
      }
      async sendPresence() {
        if (null === this.authenticatedAccessToken || null === this.presence) return;
        const {
          details: ee,
          state: Qe,
          partyCap: je
        } = this.presence, le = (Me = this.participants.getCount(), ae = je, null === Me || null === ae ? null : [Math.min(Me, ae), ae]);
        var Me, ae;
        await (0, pe.f)("setActivity", this.discordSdk.commands.setActivity({
          activity: {
            type: Se.PLAYING,
            details: ee,
            state: Qe,
            assets: {
              large_image: "icon",
              large_text: ee
            },
            timestamps: {
              start: this.startTime
            },
            party: null === le ? void 0 : {
              size: le
            }
          }
        })).catch((Qe => {
          console.error(`Failed to update Discord activity rich presence with description="${ee}":`, Qe)
        }))
      }
      async invite(ee, Qe) {
        try {
          return await (0, pe.f)("openInviteDialog", this.discordSdk.commands.openInviteDialog()), "dialog"
        } catch (le) {
          console.log("Discord's invite dialog didn't open, so sharing a link instead:", le)
        }
        const {
          success: je
        } = await (0, pe.f)("shareLink", this.discordSdk.commands.shareLink({
          message: Qe,
          custom_id: null !== ee && void 0 !== ee ? ee : void 0
        }));
        return je ? "share_link" : "share_link_closed"
      }
      getLaunchCustomId() {
        return this.discordSdk.customId
      }
      getCurrentChannelType() {
        const {
          channelId: ee,
          guildId: Qe
        } = this.getCurrentChannelAndGuild();
        return null !== Qe ? Me.c.GUILD : null !== ee ? Me.c.DM : null
      }
      getRequiredScopeForCurrentChannel() {
        const ee = this.getCurrentChannelType(),
          Qe = [ve.APPLICATION_COMMANDS, ve.IDENTIFY, ve.GUILDS, ve.WRITE_ACTIVITIES];
        switch (ee) {
          case Me.c.DM:
          case Me.c.GUILD:
            return [...Qe];
          default:
            throw new Error(`Unknown Discord channel type: ${ee}`)
        }
      }
      getCurrentChannelAndGuild() {
        const {
          channelId: ee,
          guildId: Qe
        } = this.discordSdk;
        return {
          channelId: null !== ee && void 0 !== ee ? ee : null,
          guildId: null !== Qe && void 0 !== Qe ? Qe : null
        }
      }
      async askDiscordUserForAuthorization() {
        const ee = this.getRequiredScopeForCurrentChannel(),
          {
            code: Qe
          } = await (0, pe.f)("authorize", this.discordSdk.commands.authorize({
            client_id: re.c.discordClientID,
            response_type: "code",
            state: "",
            prompt: "none",
            scope: ee
          }));
        return Qe
      }
      getCachedAccessToken() {
        return this.cachedAccessToken
      }
      setCachedAccessToken(ee) {
        this.cachedAccessToken = ee
      }
      isAuthenticatedWith(ee) {
        return this.authenticatedAccessToken === ee
      }
      registerGuild(ee, Qe) {
        this.guildNameCache[ee] = Qe
      }
      async authenticate(ee) {
        await (0, pe.f)("authenticate", this.discordSdk.commands.authenticate({
          access_token: ee
        }));
        const Qe = null === this.authenticatedAccessToken;
        this.authenticatedAccessToken = ee, Qe && this.participants.start().then((() => this.sendPresence()))
      }
      async getUserLocale() {
        try {
          const {
            locale: ee
          } = await (0, pe.f)("userSettingsGetLocale", this.discordSdk.commands.userSettingsGetLocale());
          return ee
        } catch (ee) {
          return console.error("Failed to get user locale from Discord:", ee), null
        }
      }
      async getChannelName(ee) {
        return (0, pe.f)("getChannel", this.discordSdk.commands.getChannel({
          channel_id: ee
        })).then((ee => ee.name)).catch((() => "Your Current Discord Chat"))
      }
      async getDiscordContextFromChannelId(ee) {
        const Qe = await this.getChannelName(ee);
        return Me.h.from({
          type: Me.c.DM,
          channelId: ee,
          channelName: Qe
        })
      }
      getDiscordContextFromGuildId(ee) {
        const Qe = this.guildNameCache[ee];
        return (0, ae.F)(Qe) ? null : Me.d.from({
          type: Me.c.GUILD,
          guildId: ee,
          guildName: Qe
        })
      }
      async getCurrentDiscordContext() {
        const {
          channelId: ee,
          guildId: Qe
        } = this.getCurrentChannelAndGuild();
        return null !== Qe ? this.getDiscordContextFromGuildId(Qe) : null !== ee ? this.getDiscordContextFromChannelId(ee) : null
      }
      async openExternalLink(ee) {
        await (0, pe.f)("openExternalLink", this.discordSdk.commands.openExternalLink({
          url: ee
        }))
      }
      exit(ee) {
        console.log("Exiting Discord Activity:", ee), this.discordSdk.close(le.i.CLOSE_NORMAL, ee)
      }
      isMobilePlatform() {
        return this.discordSdk.platform === le.g.MOBILE
      }
      applyDiscordSafeAreaNotch() {
        const ee = getComputedStyle(document.documentElement),
          Qe = (Qe, je) => {
            const le = parseFloat(ee.getPropertyValue(`--discord-safe-area-inset-${Qe}`));
            return isNaN(le) || 0 === je ? 0 : le / je * 100
          };
        Ye.d.set({
          notchSize: {
            top: Qe("top", window.innerHeight),
            right: Math.max(Qe("right", window.innerWidth), 7),
            bottom: 0,
            left: Qe("left", window.innerWidth)
          }
        })
      }
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);