export const id = 93;
export const ids = [93];
export const modules = {
  43740: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => Me,
      f: () => qe
    });
    const Me = "The world isn't loaded, so no blocks can be seen.",
      qe = "The world isn't loaded, so nothing in it can be seen."
  },
  12838: (ee, Pe, Ne) => {
    function Me(ee, Pe) {
      return 0 === ee.length ? 0 : ee[Math.min(ee.length - 1, Math.floor(Pe * ee.length))]
    }

    function qe(ee) {
      return ee.toFixed(1)
    }
    Ne.d(Pe, {
      d: () => qe,
      h: () => Me
    })
  },
  38724: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => Me
    });
    const Me = new Set(["chunkBorders"])
  },
  42115: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      b: () => qe,
      c: () => Me
    });
    const Me = 3,
      qe = {
        recording: !1,
        clipping: !1,
        hasClipBuffer: !1,
        seconds: 0
      }
  },
  39e3: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => Ye,
      f: () => Qe
    });
    var Me = Ne(2080),
      qe = Ne(4885),
      ye = Ne(4900);

    function Ye(ee) {
      var Pe;
      return {
        ...qe.d.store,
        yaw: qe.d.store.yaw + (null !== (Pe = Me.e[ee].previewYaw) && void 0 !== Pe ? Pe : 0)
      }
    }

    function te(ee, Pe) {
      ee instanceof Promise ? ee.then(Pe).catch((ee => {
        console.error("Couldn't open the preview", ee)
      })) : Pe(ee)
    }
    class le {
      constructor(ee) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, te(ee, (ee => {
          this.closed ? ee.close() : (this.opened = ee, null !== this.size && ee.resize(this.size.width, this.size.height), null !== this.view && ee.show(this.view))
        }))
      }
      show(ee) {
        var Pe;
        this.view = ee, null === (Pe = this.opened) || void 0 === Pe || Pe.show(ee)
      }
      resize(ee, Pe) {
        var Ne;
        this.size = {
          width: ee,
          height: Pe
        }, null === (Ne = this.opened) || void 0 === Ne || Ne.resize(ee, Pe)
      }
      close() {
        var ee;
        this.closed = !0, null === (ee = this.opened) || void 0 === ee || ee.close(), this.opened = null
      }
    }
    class se {
      constructor(ee) {
        this.ready = void 0, this.opened = null, this.size = null, this.cosmetics = new Map, this.armour = null, this.parked = !1, this.still = !1, this.sceneShown = !1, this.closed = !1, this.ready = Promise.resolve(ee).then((ee => ee.ready)), te(ee, (ee => {
          if (this.closed) ee.close();
          else {
            this.opened = ee, null !== this.size && ee.resize(...this.size);
            for (const [Pe, Ne] of this.cosmetics) ee.setCosmetic(Pe, Ne);
            null !== this.armour && ee.setArmour(this.armour), this.still && ee.setStill(!0), this.sceneShown && ee.showScene(!0), this.parked && ee.setParked(!0)
          }
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var ee, Pe;
        return null !== (ee = null === (Pe = this.opened) || void 0 === Pe ? void 0 : Pe.isReady()) && void 0 !== ee && ee
      }
      setCosmetic(ee, Pe) {
        var Ne;
        this.cosmetics.set(ee, Pe), null === (Ne = this.opened) || void 0 === Ne || Ne.setCosmetic(ee, Pe)
      }
      setNametag(ee) {
        var Pe;
        null === (Pe = this.opened) || void 0 === Pe || Pe.setNametag(ee)
      }
      playEmote(ee) {
        var Pe;
        null === (Pe = this.opened) || void 0 === Pe || Pe.playEmote(ee)
      }
      setArmour(ee) {
        var Pe;
        this.armour = ee, null === (Pe = this.opened) || void 0 === Pe || Pe.setArmour(ee)
      }
      showScene(ee) {
        var Pe;
        this.sceneShown = ee, null === (Pe = this.opened) || void 0 === Pe || Pe.showScene(ee)
      }
      setParked(ee) {
        var Pe;
        this.parked = ee, null === (Pe = this.opened) || void 0 === Pe || Pe.setParked(ee)
      }
      setStill(ee) {
        var Pe;
        this.still = ee, null === (Pe = this.opened) || void 0 === Pe || Pe.setStill(ee)
      }
      setOrbit(ee) {
        var Pe;
        null === (Pe = this.opened) || void 0 === Pe || Pe.setOrbit(ee)
      }
      resetCamera() {
        var ee;
        null === (ee = this.opened) || void 0 === ee || ee.resetCamera()
      }
      setZoom(ee) {
        var Pe;
        null === (Pe = this.opened) || void 0 === Pe || Pe.setZoom(ee)
      }
      async untilDrawn(ee) {
        var Pe;
        await this.ready, await (null === (Pe = this.opened) || void 0 === Pe ? void 0 : Pe.untilDrawn(ee))
      }
      drawWaitState() {
        var ee, Pe, Ne;
        return null === this.opened ? {
          opened: "false"
        } : null !== (ee = null === (Pe = (Ne = this.opened).drawWaitState) || void 0 === Pe ? void 0 : Pe.call(Ne)) && void 0 !== ee ? ee : {}
      }
      cantDraw() {
        var ee, Pe, Ne;
        return null !== (ee = null === (Pe = this.opened) || void 0 === Pe || null === (Ne = Pe.cantDraw) || void 0 === Ne ? void 0 : Ne.call(Pe)) && void 0 !== ee && ee
      }
      resize() {
        for (var ee, Pe = arguments.length, Ne = new Array(Pe), Me = 0; Me < Pe; Me++) Ne[Me] = arguments[Me];
        this.size = Ne, null === (ee = this.opened) || void 0 === ee || ee.resize(...Ne)
      }
      close() {
        var ee;
        this.closed = !0, null === (ee = this.opened) || void 0 === ee || ee.close(), this.opened = null
      }
    }
    const Qe = new class {
      constructor() {
        this.host = null, this.makeDefault = null
      }
      setHost(ee) {
        this.host = ee
      }
      setDefaultHost(ee) {
        this.makeDefault = ee
      }
      current() {
        if (null === this.host) {
          if (null === this.makeDefault) throw new Error("no preview host");
          this.host = this.makeDefault()
        }
        return this.host
      }
      openMob(ee) {
        return new le(this.current().openMob(ee))
      }
      openPet(ee) {
        return new le(this.current().openPet(ee))
      }
      openMobLineup(ee) {
        return new le(this.current().openMobLineup(ee))
      }
      client() {
        return this.current().client
      }
      sharesCharacter() {
        return !0 === this.current().sharesCharacter
      }
      openCharacter(ee, Pe) {
        return new se(this.current().openCharacter(ee, Pe))
      }
    };
    (0, ye.f)((() => Qe.client()))
  },
  43839: (ee, Pe, Ne) => {
    Ne.r(Pe), Ne.d(Pe, {
      reportLowDroppedToClassic: () => Le,
      reportShaderPackCouldntRun: () => xe,
      reportShaderPackFailedInGame: () => Re,
      reportShaderPackSession: () => me
    });
    var Me = Ne(742),
      qe = Ne(916),
      ye = Ne(1998),
      Ye = Ne(2429),
      te = Ne(2006),
      le = Ne(41760),
      se = Ne(1235),
      Qe = Ne(5762);

    function xe(ee) {
      (0, Ye.reportClientError)("matchmake_failed", ee, Me.m[Me.m.SHADER_PACK])
    }

    function Re() {
      xe("shaderPack:failedToCompile"), Qe.shaderPackPage.loadActivePreset().then((async ee => {
        if (null !== ee && void 0 !== ee && ee.presetCopy) {
          const {
            turnOffFailedPreset: Pe
          } = await Ne.e(196).then((() => Ne(10251)));
          await Pe(ee.presetCopy)
        } else if (null !== ee && void 0 !== ee && ee.fromTestArm) {
          const {
            noteShaderPackPresetV2LowFailed: ee
          } = await Promise.resolve().then((() => Ne(5839)));
          ee()
        }
      })).catch((ee => {
        console.error("Failed to turn off the shader pack preset", ee)
      }))
    }

    function Le() {
      xe("shaderPack:lowDroppedToClassic"), Qe.shaderPackPage.loadActivePreset().then((async ee => {
        if (null !== ee && void 0 !== ee && ee.presetCopy) {
          const {
            turnOffFailedPreset: Pe
          } = await Ne.e(196).then((() => Ne(10251)));
          await Pe(ee.presetCopy)
        } else if (null !== ee && void 0 !== ee && ee.fromTestArm) {
          const {
            noteShaderPackPresetV2LowDroppedOnGl: ee
          } = await Promise.resolve().then((() => Ne(5839)));
          ee()
        }
      })).catch((ee => {
        console.error("Failed to turn off the Low WebGL2 dropped", ee)
      }))
    }
    async function me(ee, Pe) {
      var Ne;
      const Me = null === (Ne = await Qe.shaderPackPage.preload()) || void 0 === Ne ? void 0 : Ne.listing,
        Ye = (0, le.e)();
      Me && null !== Ye && await te.c.reportShaderPackSession(ee, {
        packId: Me.packId,
        sourceHash: Me.sourceHash,
        game: (0, ye.e)(Pe, qe.I, "other"),
        playSessionId: Ye,
        visitSessionId: (0, se.getVisitSessionId)()
      })
    }
  },
  13029: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      b: () => le,
      c: () => Ye,
      d: () => te,
      g: () => ye
    });
    let Me = Promise.resolve(),
      qe = !1;

    function ye(ee) {
      Me = ee, qe = !1;
      const Pe = () => {
        Me === ee && (qe = !1)
      };
      ee.then(Pe, Pe)
    }

    function Ye() {
      return Me
    }

    function te() {
      qe = !0
    }

    function le() {
      return qe
    }
  },
  41767: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => te,
      d: () => Ye,
      f: () => le
    });
    var Me = Ne(41770);
    let qe = 0;
    const ye = new Set;

    function Ye(ee) {
      qe++;
      const Pe = (0, Me.f)(),
        Ne = () => {
          if (Pe(), qe--, 0 === qe)
            for (const ee of [...ye]) ee()
        };
      return ee.then(Ne, Ne), ee
    }

    function te() {
      return qe > 0
    }

    function le(ee) {
      return new Promise((Pe => {
        let Ne = !1;
        const Me = () => {
            Ne || (Ne = !0, clearTimeout(Ye), ye.delete(Me), setTimeout(Pe, 0))
          },
          Ye = setTimeout(Me, ee);
        0 !== qe ? ye.add(Me) : Me()
      }))
    }
  },
  38466: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => Ye,
      d: () => ye
    });
    const Me = 2;

    function qe(ee) {
      var Pe;
      return !0 !== (null === ee || void 0 === ee ? void 0 : ee.saveData) && !/2g$/.test(null !== (Pe = null === ee || void 0 === ee ? void 0 : ee.effectiveType) && void 0 !== Pe ? Pe : "")
    }

    function ye() {
      return qe(navigator.connection)
    }

    function Ye(ee) {
      return function(ee, Pe, Ne) {
        return void 0 !== ee && qe(ee) && "cellular" !== ee.type && (Ne || void 0 !== Pe && Pe > 0 && Pe <= Me)
      }(navigator.connection, navigator.hardwareConcurrency, ee)
    }
  },
  10403: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => ye,
      f: () => qe
    });
    let Me = null;

    function qe(ee) {
      Me = ee
    }

    function ye(ee) {
      return null !== Me && Me(ee)
    }
  },
  43848: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => Re,
      h: () => Qe
    });
    var Me = Ne(923),
      qe = Ne(2527),
      ye = Ne(1565),
      Ye = Ne(12978);
    const te = [250, 500, 1e3, 2e3, 1250],
      le = 406;

    function se(ee) {
      if ("object" !== typeof ee || null === ee) return !1;
      const {
        code: Pe,
        message: Ne
      } = ee, qe = Me.c.duplicateLobbyNameError;
      return (Pe === qe.code || Pe === le) && (Ne === qe.text || Ne === qe.text + Me.f)
    }
    async function Qe(ee, Pe) {
      let Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : qe.b;
      for (let qe = 0;; qe++) {
        let Ye;
        (0, ye.u)(Pe);
        try {
          return await ee()
        } catch (Me) {
          if (Ye = te[qe], void 0 === Ye || !se(Me)) throw Me
        }
        await Ne(Ye, Pe)
      }
    }
    const xe = new Set([Me.c.duplicateLobbyNameError.code, Me.c.lobbyCantBeCreated.code, Me.c.roomDisposedEarlyError.code, Me.c.roomDisposedLateError.code, Me.c.serverRoomLimitReached.code]);

    function Re(ee) {
      if (se(ee)) return !0;
      const Pe = (0, Ye.d)(ee);
      return "number" === typeof Pe && xe.has(Pe)
    }
  },
  12975: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => se,
      g: () => le
    });
    var Me = Ne(459);

    function qe(ee) {
      if (!ee.startsWith("{")) return ee;
      let Pe;
      try {
        Pe = JSON.parse(ee)
      } catch {
        return ee
      }
      return function(ee) {
        if (null === (0, Me.zd)(ee)) return !1;
        const {
          params: Pe
        } = ee;
        return void 0 === Pe || "object" === typeof Pe && null !== Pe && Object.values(Pe).every((ee => "string" === typeof ee))
      }(Pe) ? Pe : ee
    }
    var ye = Ne(1535),
      Ye = Ne(1590);

    function te(ee) {
      return (0, ye.z)(Ye.h.get().getCurrentLanguageCode(), ee.translationKey, ee.params)
    }

    function le(ee) {
      const Pe = qe(ee);
      return "string" === typeof Pe ? Pe : te(Pe)
    }

    function se(ee) {
      const Pe = qe(ee);
      return "string" === typeof Pe ? Pe : te({
        translationKey: "moderation:kicked",
        params: {
          reason: te(Pe)
        }
      })
    }
  },
  41756: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => je,
      e: () => Ke
    });
    var Me = Ne(767),
      qe = Ne(141),
      ye = Ne(1035),
      Ye = Ne(760),
      te = Ne(3941),
      le = Ne(459),
      se = Ne(775),
      Qe = Ne(2488),
      xe = Ne(1673),
      Re = Ne(7013),
      Le = Ne(99),
      me = Ne(846),
      he = Ne(2398),
      ue = Ne(804),
      He = Ne(41760),
      Xe = Ne(37),
      de = Ne(1235),
      Ve = Ne(2217),
      Fe = Ne(1043),
      Se = Ne(41374),
      Ze = Ne(1818);

    function je() {
      var ee, Pe;
      return [...null !== (ee = navigator.languages) && void 0 !== ee ? ee : [null !== (Pe = navigator.language) && void 0 !== Pe ? Pe : "none"], "en-Gb"]
    }

    function Ke(ee, Pe, Ne, Ke, ze) {
      const We = (0, Me.h)(Pe) ? (0, Me.w)(Pe) : null,
        ke = ee.isLoggedIn() && void 0 !== (0, qe.e)(ye.q, me.siteUsed) ? (0, Fe.h)() : null,
        {
          review: De
        } = (0, Ze.e)(),
        Je = {
          cookies: (0, he.getAllCookiesForGameNameWithVariation)(Pe),
          isMobile: (0, Le.isMobile)(),
          isUsingCustomGameTexturePack: null !== We && ze(We),
          generalCookies: {
            joinDiscord: !!Xe.k.getItem("DiscordPressed"),
            newGo: Re.d,
            ...(0, Ve.f)(ee.getMetricsCookies()),
            trafficCode: Ke,
            compliance: Le.compliance
          },
          browserInfo: {
            ua: window.navigator.userAgent,
            name: (0, Le.getBrowserName)(),
            version: (0, Le.getBrowserVersion)(),
            platform: navigator.platform,
            platformType: (0, Le.getPlatformType)(),
            deviceType: (0, ue.d)()
          },
          isLoggedIn: ee.isLoggedIn(),
          lobbyName: Ne,
          languages: je(),
          version: Ye.b,
          siteUsed: me.siteUsed,
          subsiteUsed: me.subsiteUsed,
          playSessionId: (0, He.j)(Pe),
          visitSessionId: (0, de.getVisitSessionId)(),
          clientReason: Qe.r.reason,
          budgetBasis: (0, Se.h)(),
          utcOffsetMinutes: (0, te.i)(),
          ...null !== xe.l && {
            diagClaim: xe.l.claimId
          },
          ...null !== ke && {
            webGpuLoss: ke
          },
          ...null !== De && {
            review: De
          }
        };
      return null !== We && (0, le.yc)(We) ? (Je.lobbyName = (0, Me.f)(We, (0, Me.t)(Pe), Ne), {
        roomName: `classic_${se.g}`,
        joinOptions: Je
      }) : {
        roomName: Pe,
        joinOptions: Je
      }
    }
  },
  12835: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => ye,
      h: () => qe
    });
    let Me = null;

    function qe() {
      Me = performance.now()
    }

    function ye() {
      return Me
    }
  },
  38832: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => te,
      f: () => ye,
      g: () => Ye
    });
    var Me = Ne(38650);
    let qe = null;

    function ye(ee) {
      qe = null === ee ? null : {
        ...ee
      }
    }

    function Ye(ee) {
      return null === qe ? ee : {
        horizontal: Math.min(ee.horizontal, qe.horizontal),
        vertical: Math.min(ee.vertical, qe.vertical)
      }
    }

    function te(ee) {
      const [Pe, Ne] = (0, Me.c)(ee);
      return null === qe ? [Pe, Ne] : [Math.max(ee[0], Math.min(Pe, qe.horizontal)), Math.max(ee[1], Math.min(Ne, qe.vertical))]
    }
  },
  7832: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      C: () => Ye,
      E: () => te,
      G: () => Ke,
      b: () => je,
      d: () => Ve,
      e: () => Je,
      i: () => De,
      m: () => He,
      p: () => Se,
      q: () => de,
      s: () => Fe,
      w: () => ze,
      x: () => We,
      y: () => ke,
      z: () => Xe
    });
    var Me = Ne(7841);
    const qe = {
      lockPointer: () => !1,
      unlockPointer: () => {},
      leaveGame: () => {}
    };
    let ye = qe;

    function Ye(ee) {
      ye = null !== ee && void 0 !== ee ? ee : qe
    }

    function te() {
      return ye
    }
    const le = new Set,
      se = new Set;
    let Qe = -1;
    const xe = new Set,
      Re = new Set;
    let Le = 0,
      me = 0;
    const he = new Set,
      ue = new Set;

    function He(ee) {
      return le.add(ee), () => {
        le.delete(ee)
      }
    }

    function Xe(ee, Pe) {
      for (const Me of le) try {
        Me(ee)
      } catch (Ne) {
        Pe(Ne)
      }
    }

    function de(ee) {
      return se.add(ee), () => {
        se.delete(ee)
      }
    }

    function Ve(ee, Pe) {
      const Ne = Qe < 0 ? 0 : ee - Qe;
      Qe = ee;
      for (const qe of se) try {
        qe(Ne)
      } catch (Me) {
        Pe(Me)
      }
    }

    function Fe(ee) {
      return xe.add(ee), () => {
        xe.delete(ee)
      }
    }

    function Se(ee) {
      return Re.add(ee), () => {
        Re.delete(ee)
      }
    }
    let Ze = 0;

    function je(ee) {
      Ze += ee
    }

    function Ke() {
      const ee = Ze;
      return Ze = 0, ee
    }

    function ze(ee) {
      return he.add(ee), () => {
        he.delete(ee)
      }
    }

    function We(ee) {
      return ue.add(ee), () => {
        ue.delete(ee)
      }
    }

    function ke() {
      Le = 0, me = 0, Qe = -1
    }

    function De(ee, Pe) {
      if ("paced" === ee) return me += Pe, null;
      if ("drawn" !== ee && "skipped" !== ee) return null;
      const Ne = Pe + me;
      return me = 0, Ne
    }

    function Je(ee, Pe, Ne, qe) {
      const ye = (0, Me.i)(Pe),
        Ye = ee > 0 ? performance.now() : 0;
      for (let Me = 0; Me < ee; Me++)
        for (const ee of he) try {
          ee()
        } catch (te) {
          qe(te)
        }
      if (ee > 0 && je(performance.now() - Ye), null !== Ne) {
        for (const ee of xe) try {
          ee(Ne)
        } catch (te) {
          qe(te)
        }
        Le += Ne
      }
      if ("drawn" === Pe) {
        const ee = Le;
        Le = 0;
        for (const Pe of Re) try {
          Pe(ee)
        } catch (te) {
          qe(te)
        }
      }
      for (const Me of ue) try {
        Me(ee, ye)
      } catch (te) {
        qe(te)
      }
    }
  },
  43731: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => le
    });
    var Me = Ne(43740),
      qe = Ne(42115);

    function ye(ee) {
      return {
        current: () => ee,
        watch: () => () => {}
      }
    }

    function Ye() {}
    const te = Object.freeze([0, 0, 0]),
      le = {
        states: {
          health: ye({
            health: null,
            maxHealth: null,
            shield: null,
            maxShield: null
          }),
          inventory: ye({
            player: [],
            chestOrCreative: [],
            chest: null,
            creative: !1,
            selectedSlot: 0,
            freeSlots: 0
          }),
          hotbar: ye({
            items: [],
            ammo: 0,
            selectedSlot: null
          }),
          stationItems: ye({
            enchantable: {},
            salvageable: {}
          }),
          itemInfo: ye({}),
          creativeVisibility: ye({
            publicLobby: !1,
            shownInGame: {}
          }),
          aura: ye(null),
          heldItemAim: ye({
            gun: !1,
            aimable: !1,
            chargeName: null,
            dashName: null
          }),
          crouching: ye(!1),
          gliderBoostFuel: ye(0),
          flight: ye({
            canFly: !1,
            flying: !1
          }),
          crafting: ye({
            focus: null,
            recipes: [],
            detail: null
          }),
          players: ye({
            ids: [],
            byId: {},
            localId: null
          }),
          lobbyLeaderboardRows: ye({}),
          fullInventory: ye(!1),
          crosshairTarget: ye({
            interactPrompt: null,
            blockText: null,
            neededTool: null
          }),
          localPlayerAlive: ye(!0),
          freeCamera: ye({
            allowed: !1,
            movesFly: !1
          }),
          replay: ye(null),
          replayEdits: ye(null),
          replayRecorder: ye(qe.b),
          replayVideoExporting: ye(!1)
        },
        events: {
          hotbarSlotRequested: {
            watch: () => () => {}
          },
          hotbarScrolled: {
            watch: () => () => {}
          },
          hotbarDropRequested: {
            watch: () => () => {}
          },
          inventoryDropRequested: {
            watch: () => () => {}
          },
          numberKeyPressed: {
            watch: () => () => {}
          },
          chestToggled: {
            watch: () => () => {}
          },
          chestRefreshed: {
            watch: () => () => {}
          },
          inventorySynced: {
            watch: () => () => {}
          },
          enchantingTableOpened: {
            watch: () => () => {}
          },
          cosmeticsUpdated: {
            watch: () => () => {}
          },
          shotDamageToShow: {
            watch: () => () => {}
          },
          boardEditRequested: {
            watch: () => () => {}
          },
          kill: {
            watch: () => () => {}
          },
          chatReceived: {
            watch: () => () => {}
          },
          chatRemoved: {
            watch: () => () => {}
          },
          ironChestOpenRequested: {
            watch: () => () => {}
          },
          localEffectUpdated: {
            watch: () => () => {}
          },
          localPlayerAliveSet: {
            watch: () => () => {}
          },
          replayUiActionRequested: {
            watch: () => () => {}
          },
          replayViewerRequested: {
            watch: () => () => {}
          }
        },
        commands: {
          selectHotbarSlot: Ye,
          removeInventoryItem: () => !1,
          swapInventorySlots: () => !1,
          moveInventoryItem: () => !1,
          quickMoveInventoryItem: () => null,
          closeChest: Ye,
          setInventoryOpen: Ye,
          changeIronChestPasskey: Ye,
          dragReplayCamera: Ye,
          applyTemporaryThirdPerson: Ye,
          holdEmoteWheel: Ye,
          recordFlyingMiddleText: Ye,
          focusCrafting: Ye,
          craftRecipe: () => ({
            ux: 0,
            el: null,
            amountAddedToSlot: 0
          }),
          salvageItem: () => !1,
          enchantItem: Ye,
          setShopOpen: Ye,
          buyShopItem: Ye,
          saveBedwarsQuickBuy: Ye,
          setLobbyPromoShown: Ye,
          lobbyManage: Ye,
          sendChatMessage: () => !1,
          ignorePlayer: Ye,
          reportPlayer: Ye,
          reportWorldCodeChat: Ye,
          requestDiscordReportKey: Ye,
          reportLobbyOrGame: Ye,
          playEmote: Ye,
          updateMyCosmetic: Ye,
          writeOnBoard: Ye,
          writeBook: Ye,
          writeNameTag: Ye,
          setCustomLobbyBlock: Ye,
          openIronChest: Ye,
          sendCodeCollab: Ye,
          clickCodeBlock: Ye,
          bindCustomButtonKeys: Ye,
          pressCustomButton: Ye,
          moveReplayFreecam: Ye,
          holdReplayFreecamVertical: Ye,
          respawn: Ye,
          wakeUp: Ye,
          requestLeaderboard: Ye,
          completeTask: Ye,
          setServerCookie: Ye,
          achievementRequest: Ye,
          answerUiRequest: Ye,
          chooseRewardedAd: Ye,
          answerCreatorPurchase: Ye,
          setCameraZoom: Ye,
          setFreeCameraMovesFly: Ye,
          setBlockHighlight: Ye,
          setCrosshairInteractPrompt: Ye,
          setLookSensitivity: Ye,
          replayAction: Ye,
          setReplayPlaying: Ye,
          seekReplay: Ye,
          setReplayCameraMode: Ye,
          syncReplayCameraMode: Ye,
          setReplayCameraKeyframe: Ye,
          moveReplayCameraKeyframe: Ye,
          deleteReplayCameraKeyframes: Ye,
          setReplayPlaybackMark: Ye,
          cropReplay: () => !1,
          holdReplayForShaderPackFailure: Ye,
          exportReplayVideo: Ye,
          toggleRecording: Ye,
          saveClip: Ye,
          setRecorderPrefs: Ye,
          setReplayViewerOpen: Ye
        },
        queries: {
          enchantingOffer: () => ({
            perks: [],
            options: []
          }),
          worldCodeAiChunk: () => Me.e,
          worldCodeAiGameState: () => Me.f
        },
        lookups: {
          localPos: () => te,
          targetedBlockPos: () => null,
          blockAtViewPoint: () => null,
          momentumFrac: () => 0,
          screenPos: () => ({
            x: 0,
            y: 0
          }),
          cameraZoom: () => 0,
          freeCameraPos: () => null,
          blocksStandingOn: () => [],
          dropAhead: () => !1,
          replayCamera: () => null,
          leaveGameReloadsPage: () => !1,
          codeBlockClickable: () => !1
        }
      }
  },
  7864: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => qe,
      e: () => ye,
      g: () => Ye,
      k: () => Me,
      m: () => te
    });
    const Me = {
        Mouse1: 1,
        Mouse2: 2,
        Mouse3: 3,
        "Alt+Left Click": 4,
        F2: 5,
        F4: 6,
        F5: 7,
        F8: 8,
        F9: 9,
        Digit0: 10,
        Digit1: 11,
        Digit2: 12,
        Digit3: 13,
        Digit4: 14,
        Digit5: 15,
        Digit6: 16,
        Digit7: 17,
        Digit8: 18,
        Digit9: 19,
        KeyQ: 20,
        KeyW: 21,
        KeyE: 22,
        KeyR: 23,
        KeyT: 24,
        KeyY: 25,
        KeyU: 26,
        KeyI: 27,
        KeyO: 28,
        KeyP: 29,
        KeyA: 30,
        KeyS: 31,
        KeyD: 32,
        KeyF: 33,
        KeyG: 34,
        KeyH: 35,
        KeyJ: 36,
        KeyK: 37,
        KeyL: 38,
        KeyZ: 39,
        KeyX: 40,
        KeyC: 41,
        KeyV: 42,
        KeyB: 43,
        KeyN: 44,
        KeyM: 45,
        ArrowUp: 46,
        ArrowLeft: 47,
        ArrowRight: 48,
        ArrowDown: 49,
        ShiftLeft: 50,
        ShiftRight: 51,
        ControlLeft: 52,
        ControlRight: 53,
        Minus: 54,
        Equal: 55,
        BracketLeft: 56,
        BracketRight: 57,
        Tab: 58,
        Space: 59,
        CapsLock: 60,
        Backslash: 61,
        IntlBackslash: 62,
        PageUp: 63,
        PageDown: 64,
        Backquote: 65,
        Comma: 66,
        IntlRo: 67,
        IntlYen: 68,
        Period: 69,
        Quote: 70,
        Semicolon: 71,
        Slash: 72,
        AltLeft: 73,
        AltRight: 74,
        Backspace: 75,
        ContextMenu: 76,
        Enter: 77,
        MetaLeft: 78,
        MetaRight: 79,
        Convert: 80,
        KanaMode: 81,
        Lang1: 82,
        Lang2: 83,
        Lang3: 84,
        Lang4: 85,
        Lang5: 86,
        NonConvert: 87,
        Delete: 88,
        End: 89,
        Help: 90,
        Home: 91,
        Insert: 92,
        NumLock: 93,
        Numpad0: 94,
        Numpad1: 95,
        Numpad2: 96,
        Numpad3: 97,
        Numpad4: 98,
        Numpad5: 99,
        Numpad6: 100,
        Numpad7: 101,
        Numpad8: 102,
        Numpad9: 103,
        NumpadAdd: 104,
        NumpadBackspace: 105,
        NumpadClear: 106,
        NumpadClearEntry: 107,
        NumpadComma: 108,
        NumpadDecimal: 109,
        NumpadDivide: 110,
        NumpadEnter: 111,
        NumpadEqual: 112,
        NumpadHash: 113,
        NumpadMemoryAdd: 114,
        NumpadMemoryClear: 115,
        NumpadMemoryRecall: 116,
        NumpadMemoryStore: 117,
        NumpadMemorySubtract: 118,
        NumpadMultiply: 119,
        NumpadParenLeft: 120,
        NumpadParenRight: 121,
        NumpadStar: 122,
        NumpadSubtract: 123,
        Escape: 124,
        F1: 125,
        F3: 126,
        F6: 127,
        F7: 128,
        F10: 129,
        F11: 130,
        F12: 131,
        F13: 132,
        F14: 133,
        F15: 134,
        F16: 135,
        F17: 136,
        F18: 137,
        F19: 138,
        F20: 139,
        F21: 140,
        F22: 141,
        F23: 142,
        F24: 143,
        Fn: 144,
        FnLock: 145,
        PrintScreen: 146,
        ScrollLock: 147,
        Pause: 148,
        BrowserBack: 149,
        BrowserFavorites: 150,
        BrowserForward: 151,
        BrowserHome: 152,
        BrowserRefresh: 153,
        BrowserSearch: 154,
        BrowserStop: 155,
        Eject: 156,
        LaunchApp1: 157,
        LaunchApp2: 158,
        LaunchMail: 159,
        MediaPlayPause: 160,
        MediaSelect: 161,
        MediaStop: 162,
        MediaTrackNext: 163,
        MediaTrackPrevious: 164,
        Power: 165,
        Sleep: 166,
        AudioVolumeDown: 167,
        AudioVolumeMute: 168,
        AudioVolumeUp: 169,
        WakeUp: 170,
        Hyper: 171,
        Super: 172,
        Turbo: 173,
        Abort: 174,
        Resume: 175,
        Suspend: 176,
        Again: 177,
        Copy: 178,
        Cut: 179,
        Find: 180,
        Open: 181,
        Paste: 182,
        Props: 183,
        Select: 184,
        Undo: 185,
        Hiragana: 186,
        Katakana: 187,
        TouchJump: 188,
        TouchCrouch: 189,
        TouchPov: 190,
        TouchZoom: 191,
        TouchAction1: 192,
        TouchAction2: 193,
        TouchAction3: 194,
        TouchAttack: 195,
        TouchUse: 196
      },
      qe = ["forward", "backward", "left", "right", "sprint", "jump", "crouch", "primary-fire", "alt-fire", "SpecialAction1", "SpecialAction2", "ReloadGun", "DropItem", "mid-fire", "Zoom", "SwapCameraZoom", "OpenInventory", "OpenLobbyLeaderboard", "OpenShop", "OpenCharacterCustomization", "OpenSettings", "OpenInviteLink", "OpenTasksAndLeaderboard", "OpenCodeEditor", "OpenEmoteWheel", "HideUi", "ShowDebugOverlay", "HotBarSlot1", "HotBarSlot2", "HotBarSlot3", "HotBarSlot4", "HotBarSlot5", "HotBarSlot6", "HotBarSlot7", "HotBarSlot8", "HotBarSlot9", "HotBarSlot10", "toggleFreeCam", "freeCamForward", "freeCamBackward", "freeCamLeft", "freeCamRight", "freeCamUp", "freeCamDown", "recordGame", "recordClip", "replayViewerOpen", "replayPlayPause", "replaySkipBack", "replaySkipForward", "replayChangeCameraMode", "replayLoad", "replaySave", "replaySaveAs", "replayExit", "replaySpeedUp", "replaySpeedDown", "replayTimelineZoomIn", "replayTimelineZoomOut", "replayRecordKeyframe", "replayExportVideo", "AltHeld", "CtrlCrouch", "KeyYPressed", "KeyXPressed", "ToggleFullCoordinateOverlay", "TouchAction1", "TouchAction2", "TouchAction3", "TouchDig", "TouchHold", "TouchTap", "TouchInteract", "TouchBoost", "Custom0", "Custom1", "Custom2", "Custom3", "Custom4", "Custom5", "Custom6", "Custom7", "Custom8", "Custom9", "Custom10", "Custom11", "Custom12", "Custom13", "Custom14", "Custom15"],
      ye = {
        forward: [21, 46],
        backward: [31, 49],
        left: [30, 47],
        right: [32, 48],
        sprint: [50, 51],
        jump: [59],
        crouch: [52, 41, 60, 61, 62, 53],
        "primary-fire": [1],
        "alt-fire": [3, 22],
        SpecialAction1: [23],
        SpecialAction2: [33],
        ReloadGun: [23],
        DropItem: [20],
        "mid-fire": [2, 4],
        Zoom: [42],
        SwapCameraZoom: [29, 7],
        OpenInventory: [58],
        OpenLobbyLeaderboard: [34],
        OpenShop: [43],
        OpenCharacterCustomization: [44],
        OpenSettings: [28],
        OpenInviteLink: [27],
        OpenTasksAndLeaderboard: [45],
        OpenCodeEditor: [8],
        OpenEmoteWheel: [39, 2],
        HideUi: [6],
        ShowDebugOverlay: [5],
        HotBarSlot1: [11],
        HotBarSlot2: [12],
        HotBarSlot3: [13],
        HotBarSlot4: [14],
        HotBarSlot5: [15],
        HotBarSlot6: [16],
        HotBarSlot7: [17],
        HotBarSlot8: [18],
        HotBarSlot9: [19],
        HotBarSlot10: [10],
        toggleFreeCam: [9],
        freeCamForward: [46],
        freeCamBackward: [49],
        freeCamLeft: [47],
        freeCamRight: [48],
        freeCamUp: [63],
        freeCamDown: [64],
        recordGame: [56],
        recordClip: [35],
        replayViewerOpen: [26],
        replayPlayPause: [42, 58],
        replaySkipBack: [20],
        replaySkipForward: [22],
        replayChangeCameraMode: [23],
        replayLoad: [38],
        replaySave: [37],
        replaySaveAs: [36],
        replayExit: [29],
        replaySpeedUp: [55],
        replaySpeedDown: [54],
        replayTimelineZoomIn: [10],
        replayTimelineZoomOut: [19],
        replayRecordKeyframe: [24],
        replayExportVideo: [40]
      },
      Ye = {
        jump: [188],
        crouch: [189],
        SwapCameraZoom: [190],
        Zoom: [191],
        "primary-fire": [195],
        "alt-fire": [196]
      },
      te = [16]
  },
  43752: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      b: () => Ye,
      f: () => ye,
      g: () => qe
    });
    let Me = null;

    function qe(ee) {
      Me = ee
    }

    function ye(ee) {
      Me === ee && (Me = null)
    }

    function Ye() {
      var ee;
      null === (ee = Me) || void 0 === ee || ee()
    }
  },
  43584: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => Ye
    });
    var Me = Ne(4223),
      qe = Ne(4231);

    function ye() {
      document.pointerLockElement && document.exitPointerLock()
    }

    function Ye() {
      let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : ye;
      (0, qe.t)(Me.g.PointerLock, Me.i.Releasing, 0, 0, 0), ee()
    }
  },
  41968: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => Le,
      e: () => Re,
      h: () => he,
      j: () => Ve,
      l: () => xe
    });
    var Me = Ne(23),
      qe = Ne(4223),
      ye = Ne(4231),
      Ye = Ne(4238),
      te = Ne(4402),
      le = Ne(29);
    let se = !1;
    const Qe = [0, 0];

    function xe(ee, Pe) {
      if (se = 0 !== ee || 0 !== Pe, (0, Ye.c)() && se) return !1;
      const Ne = (0, ye.t)(qe.g.Joystick, 0, ee, Pe, 0);
      return Ne && (Qe[0] = ee, Qe[1] = Pe), Ne
    }

    function Re() {
      return se
    }
    const Le = {
      Action1: 1,
      Action2: 2,
      Action3: 3,
      Attack: 4,
      Use: 5,
      Interact: 6,
      Boost: 7
    };

    function me(ee) {
      return ee.classList.contains("TouchKeyHit") && ue() ? null : ee.firstElementChild
    }

    function he(ee) {
      return ee.classList.contains("TouchKeyHit") && !ee.classList.contains("CanvasZone") ? {
        whole: !ue(),
        keyBox: null
      } : {
        whole: !1,
        keyBox: He(me(ee))
      }
    }

    function ue() {
      return document.documentElement.classList.contains(te.r)
    }

    function He(ee) {
      return !(ee instanceof HTMLElement) || ee.offsetWidth <= 0 || ee.offsetHeight <= 0 ? null : {
        width: ee.offsetWidth,
        height: ee.offsetHeight
      }
    }

    function Xe(ee, Pe) {
      const Ne = ee => Math.min(65535, Math.round(4 * ee));
      return (Ne(ee) | Ne(Pe) << 16) >>> 0
    }

    function de(ee) {
      return {
        x: ee.left + ee.width / 2,
        y: ee.top + ee.height / 2,
        radius: Math.min(ee.width, ee.height) / 2
      }
    }
    const Ve = new class {
      constructor(ee) {
        this.write = ee, this.elements = new Map, this.canvasLeft = 0, this.canvasTop = 0
      }
      set(ee, Pe) {
        let Ne = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        Pe ? this.elements.set(ee, {
          element: Pe,
          hidden: Ne
        }) : this.elements.delete(ee), this.measureOne(ee)
      }
      measure() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
          left: this.canvasLeft,
          top: this.canvasTop
        };
        this.canvasLeft = ee.left, this.canvasTop = ee.top;
        for (const Pe of this.elements.keys()) this.measureOne(Pe)
      }
      hitZone(ee, Pe) {
        let Ne = null,
          Me = 1;
        for (const qe of this.elements.keys()) {
          const ye = this.shown(qe);
          if (!ye) continue;
          const {
            rect: Ye,
            element: te
          } = ye, le = de(Ye), se = Math.max(0, Ye.width / 2 - le.radius), Qe = Math.max(0, Ye.height / 2 - le.radius), xe = Math.max(0, Math.abs(ee - le.x) - se), Re = Math.max(0, Math.abs(Pe - le.y) - Qe), Le = te.firstElementChild;
          let he = Math.hypot(xe, Re) / le.radius;
          const ue = He(me(te));
          ue && (he = Math.min(he, Math.max(2 * Math.abs(ee - le.x) / ue.width, 2 * Math.abs(Pe - le.y) / ue.height))), he < Me && (Ne = {
            code: qe,
            element: te,
            key: Le,
            ...le
          }, Me = he)
        }
        return Ne
      }
      measureOne(ee) {
        const Pe = this.shown(ee);
        if (!Pe) return void this.write(qe.g.TouchZone, ee, 0, 0, 0);
        const {
          rect: Ne,
          element: Me
        } = Pe, ye = de(Ne);
        this.write(qe.g.TouchZone, ee, ye.x - this.canvasLeft, ye.y - this.canvasTop, Xe(Ne.width, Ne.height));
        const Ye = He(me(Me));
        this.write(qe.g.TouchZone, 256 | ee, 0, 0, Ye ? Xe(Ye.width, Ye.height) : 0)
      }
      shown(ee) {
        const Pe = this.elements.get(ee),
          Ne = Me.d.get("worldPanelHud");
        if (!Pe || Pe.hidden || "none" === Ne) return null;
        const qe = Pe.element.getBoundingClientRect();
        return qe.width <= 0 || qe.height <= 0 ? null : {
          rect: qe,
          element: Pe.element
        }
      }
    }(ye.t);
    (0, le.m)(te.f, (() => {
      Ve.measure()
    }))
  },
  7721: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => te,
      g: () => Ye,
      i: () => se
    });
    var Me = Ne(4223),
      qe = Ne(4231);
    const ye = new Set(["button", "checkbox", "color", "file", "image", "radio", "range", "reset", "submit"]);

    function Ye(ee) {
      return ee instanceof HTMLElement && (!!(ee.isContentEditable || ee instanceof HTMLTextAreaElement || ee instanceof HTMLSelectElement) || ee instanceof HTMLInputElement && !ye.has(ee.type))
    }

    function te(ee) {
      let Pe = null;
      const Ne = Ne => {
          const qe = Ye(Ne);
          qe !== Pe && (Pe = qe, ee(Me.g.UiCapture, Me.u.Keyboard, 0, 0, qe ? Me.u.Keyboard : 0))
        },
        qe = ee => {
          Ne(ee.target)
        },
        ye = ee => {
          Ne(ee.relatedTarget)
        },
        te = () => {
          Ne(document.activeElement)
        },
        le = {
          capture: !0,
          passive: !0
        };
      return document.addEventListener("focusin", qe, le), document.addEventListener("focusout", ye, le), document.addEventListener("keydown", te, le), Ne(document.activeElement), () => {
        document.removeEventListener("focusin", qe, le), document.removeEventListener("focusout", ye, le), document.removeEventListener("keydown", te, le)
      }
    }
    const le = new Map;

    function se(ee, Pe) {
      var Ne;
      let Me = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ui";
      le.set(Me, (null !== (Ne = le.get(Me)) && void 0 !== Ne ? Ne : 0) & ~ee | Pe & ee);
      let ye = 0;
      for (const qe of le.values()) ye |= qe;
      return (0, qe.z)(ee, ye & ee)
    }
  },
  43854: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => He,
      g: () => Xe
    });
    var Me = Ne(43860),
      qe = Ne(2375),
      ye = Ne(923),
      Ye = Ne(2351),
      te = Ne(2483),
      le = Ne(1541),
      se = Ne(846),
      Qe = Ne(1464);
    async function xe(ee, Pe) {
      const {
        "3PSIDMCPP": Ne
      } = await (0, Qe.postJsonWithMetricsCookiesAndJsonResponse)(`${le.clientSideServerUrls.indexUrl}/index/app-attestation`, Pe, {
        retries: 0
      }, ee.getMetricsCookies());
      ee.setAppAttestedAuthJwt(Ne)
    }
    async function Re(ee) {
      if ("mobileAndroid" === se.siteUsed && await async function(ee) {
          try {
            return await xe(ee, {
              trafficCode: await ee.getTrafficCode()
            }), !0
          } catch (Pe) {
            return console.log("The traffic code didn't attest the app; asking it for a token:", Pe), !1
          }
        }(ee)) return !0;
      try {
        const {
          token: Pe
        } = await (0, te.d)();
        return await xe(ee, {
          appCheckToken: Pe
        }), !0
      } catch (Pe) {
        return Pe instanceof qe.b && "failed" === Pe.code ? (console.warn("The app couldn't get an App Check token:", Pe), ee.markAppAttestationTried()) : console.error("Failed to attest the app:", Pe), !1
      }
    }
    async function Le(ee, Pe) {
      return function(ee) {
        return "object" === typeof ee && null !== ee && ee.code === ye.c.VpnIp.code
      }(Pe) && function(ee) {
        return Ye.appBridge.supports("appCheck") && ee.isLoggedIn() && !ee.hasTriedAppAttestation()
      }(ee) && await Re(ee)
    }
    var me = Ne(41756),
      he = Ne(41307),
      ue = Ne(41503);
    const He = Me.b.timeForPlayerToConnect - 1e4;
    async function Xe(ee, Pe, Ne, Me) {
      let qe;
      try {
        qe = await ee.getTrafficCode()
      } catch (Qe) {
        throw console.error("[bloxd-wasm-client] could not get a traffic code", Qe), new ue.x(Qe)
      }
      const {
        gameNameWithVariation: ye,
        lobbyName: Ye
      } = Pe, te = () => {
        const Pe = (0, me.e)(ee, ye, Ye, qe, (ee => {
          var Pe;
          return null !== (Pe = null === Ne || void 0 === Ne ? void 0 : Ne.isUsingCustomGameTexturePack(ee)) && void 0 !== Pe && Pe
        }));
        Pe.joinOptions.wasmClient = !0;
        const te = (0, he.Q)();
        return null !== te && (Pe.joinOptions.renderBackend = te), Pe.joinOptions.joinAdHold = Me, Pe
      }, {
        roomName: le,
        joinOptions: se
      } = te();
      return {
        endpoint: Pe.endpoint,
        roomName: le,
        joinOptions: se,
        session: {
          gameNameWithVariation: ye,
          lobbyName: Ye,
          playerDbId: ee.whamm
        },
        optionsAfterRefusal: async Pe => await Le(ee, Pe) ? te().joinOptions : null
      }
    }
  },
  44008: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => me,
      g: () => Re,
      i: () => xe,
      j: () => Le
    });
    var Me = Ne(6037),
      qe = Ne(38832),
      ye = Ne(6016),
      Ye = Ne(43924),
      te = Ne(41545);
    let le = null,
      se = null,
      Qe = null;

    function xe(ee) {
      le = ee, se = null
    }

    function Re() {
      var ee, Pe;
      return null !== (ee = null === (Pe = le) || void 0 === Pe ? void 0 : Pe.footprint()) && void 0 !== ee ? ee : null
    }

    function Le() {
      var ee;
      le = null, se = null, null === (ee = Qe) || void 0 === ee || ee.sessionStopped()
    }

    function me() {
      return Qe ??= new te.e((0, ye.o)(), {
        gc: () => {
          const ee = (0, Me.d)();
          return null === ee ? null : {
            full30s: ee.fullGcs30s(),
            high: null !== ee.highEpisode()
          }
        },
        resetBaseline: () => {
          se = null
        },
        markBaseline: () => {
          se ??= Re()
        },
        headroomBytes: () => {
          const ee = Re();
          return null === ee || null === se ? null : se + (0, ye.l)() - ee
        },
        sheds: () => {
          var ee, Pe;
          return null !== (ee = null === (Pe = le) || void 0 === Pe ? void 0 : Pe.sheds()) && void 0 !== ee ? ee : 0
        },
        reachable: qe.g
      }, {
        now: () => performance.now(),
        after: (ee, Pe) => {
          const Ne = setTimeout(Pe, ee);
          return () => {
            clearTimeout(Ne)
          }
        }
      }, (() => {
        const ee = (0, Ye.f)();
        null !== ee && (0, Ye.j)(ee)
      }), (ee => {
        console.info(`[bloxd-wasm-client] first-play ramp: ${ee}`)
      })), Qe
    }
  },
  8125: (ee, Pe, Ne) => {
    function Me(ee, Pe) {
      return Ye(ee, Pe)
    }

    function qe(ee, Pe) {
      return Ye(ye(ee), ye(Pe))
    }

    function ye(ee) {
      var Pe, Ne, Me, qe, ye;
      return {
        textureOverrides: null !== (Pe = ee.textureOverrides) && void 0 !== Pe ? Pe : {},
        modelOverrides: null !== (Ne = ee.modelOverrides) && void 0 !== Ne ? Ne : {},
        skyBoxes: null !== (Me = ee.skyBoxes) && void 0 !== Me ? Me : {},
        customCss: null !== (qe = ee.customCss) && void 0 !== qe ? qe : {
          fontFaces: [],
          classStyles: {}
        },
        animations: null !== (ye = ee.animations) && void 0 !== ye ? ye : {}
      }
    }

    function Ye(ee, Pe) {
      if (ee === Pe) return !0;
      if ("object" !== typeof ee || "object" !== typeof Pe || null === ee || null === Pe || Array.isArray(ee) !== Array.isArray(Pe)) return !1;
      const Ne = ee,
        Me = Pe,
        qe = Object.keys(Ne);
      return qe.length === Object.keys(Me).length && qe.every((ee => Object.prototype.hasOwnProperty.call(Me, ee) && Ye(Ne[ee], Me[ee])))
    }
    Ne.d(Pe, {
      e: () => qe,
      h: () => Me
    })
  },
  43917: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => Se,
      h: () => Ve,
      k: () => he,
      m: () => me
    });
    var Me = Ne(2527),
      qe = Ne(1565),
      ye = Ne(43848),
      Ye = Ne(9605),
      te = Ne(41517),
      le = Ne(41503);
    const se = {
        "X-Requested-With": "XMLHtttpRequest"
      },
      Qe = 3,
      xe = [500, 1500];

    function Re(ee) {
      const Pe = new URL(ee);
      return {
        secure: "https:" === Pe.protocol || "wss:" === Pe.protocol,
        host: Pe.host,
        pathname: Pe.pathname.replace(/\/+$/, ""),
        search: Pe.searchParams.toString()
      }
    }

    function Le(ee, Pe, Ne) {
      const {
        secure: Me,
        host: qe,
        pathname: ye,
        search: Ye
      } = Re(ee);
      return `${Me?"https":"http"}://${qe}${ye}/matchmake/${Pe}/${encodeURIComponent(Ne)}${Ye?`?${Ye}`:""}`
    }

    function me(ee, Pe) {
      var Ne;
      const Me = null !== (Ne = Pe.protocol) && void 0 !== Ne ? Ne : "ws";
      if ("ws" !== Me) throw new Error(`seat reservation asks for the ${Me} transport`);
      const {
        secure: qe,
        host: ye,
        pathname: Ye,
        search: te
      } = Re(ee), le = new URLSearchParams(te);
      le.append("sessionId", Pe.sessionId), Pe.reconnectionToken && le.append("reconnectionToken", Pe.reconnectionToken);
      return `${qe?"wss":"ws"}://${Pe.room.publicAddress||`${ye}${Ye}`}/${Pe.room.processId}/${Pe.room.roomId}?${le.toString()}`
    }
    async function he(ee, Pe, Ne) {
      var te;
      let se = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const Re = null !== (te = se.sleep) && void 0 !== te ? te : Me.b,
        me = new qe.b(se.signal),
        he = new Ye.b((() => {
          (0, qe.n)(me.controller, new Ye.d("seat"))
        })),
        {
          signal: de
        } = me;
      try {
        const Me = await (0, ye.h)((() => async function(ee, Pe, Ne, Me) {
          var ye;
          const {
            signal: Ye,
            sleep: te
          } = Me, se = Le(ee, "joinOrCreate", Pe), Re = JSON.stringify(Ne);
          let me = null;
          for (let Le = 0; Le < Qe; Le++) {
            var he;
            if (Le > 0) await te(null !== (he = xe[Le - 1]) && void 0 !== he ? he : 1500, Ye);
            let ee;
            (0, qe.u)(Ye);
            try {
              ee = await He(se, Re, Me)
            } catch (de) {
              (0, qe.u)(Ye), me = ue(de);
              continue
            }
            const {
              response: Pe,
              answer: Ne,
              refusal: ye,
              lost: Qe
            } = ee;
            if (null === Qe) {
              if (null !== ye) throw Xe(ye, Ne);
              if (Pe.ok && null !== Ne && Ze(Ne)) return Ne;
              me = new le.v(`seat request answered HTTP ${Pe.status}${null===Ne?" without JSON":" without a seat"}`, !1, void 0, Pe.status)
            } else me = ue(Qe.error)
          }
          throw null !== (ye = me) && void 0 !== ye ? ye : new le.v("seat request made no attempt", !1)
        }(ee, Pe, Ne, {
          ...se,
          signal: de,
          sleep: Re
        })), de, Re);
        return he.answered(), Me
      } finally {
        he.stop(), me.unfollow()
      }
    }

    function ue(ee) {
      return new le.v(ee instanceof Error ? ee.message : String(ee), !0, ee)
    }
    async function He(ee, Pe, Ne) {
      var Me;
      const {
        signal: ye
      } = Ne, Ye = null !== (Me = Ne.fetch) && void 0 !== Me ? Me : fetch, te = await Ye(ee, {
        method: "POST",
        headers: {
          ...se,
          Accept: "application/json",
          "Content-Type": "application/json"
        },
        body: Pe,
        credentials: "include",
        signal: ye
      }), {
        answer: le,
        lost: Qe
      } = await async function(ee) {
        try {
          const Pe = await ee.json();
          return {
            answer: "object" === typeof Pe && null !== Pe ? Pe : null,
            lost: null
          }
        } catch (Pe) {
          return {
            answer: null,
            lost: Pe instanceof SyntaxError ? null : {
              error: Pe
            }
          }
        }
      }(te), xe = null !== le && "string" === typeof le.error ? le.error : null;
      var Re;
      null !== xe && (null === (Re = Ne.onRefusal) || void 0 === Re || Re.call(Ne));
      return (0, qe.u)(ye), {
        response: te,
        answer: le,
        refusal: xe,
        lost: Qe
      }
    }

    function Xe(ee, Pe) {
      return new le.o(ee, "number" === typeof(null === Pe || void 0 === Pe ? void 0 : Pe.code) ? Pe.code : 0, (0, te.o)(ee).text)
    }
    class de extends Error {
      constructor(ee, Pe) {
        super(ee), this.code = Pe, this.name = "SeatHttpError"
      }
    }
    async function Ve(ee, Pe, Ne) {
      let Me = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const {
        response: qe,
        answer: ye,
        refusal: Ye,
        lost: te
      } = await He(Le(ee, "reconnect", Pe), JSON.stringify({
        reconnectionToken: Ne
      }), Me);
      if (null !== te) throw te.error;
      if (!qe.ok) {
        const ee = null !== ye && "number" === typeof ye.code && 0 !== ye.code ? ye.code : qe.status;
        throw new de(`the seat's reconnect was refused: ${null!==Ye&&void 0!==Ye?Ye:`HTTP ${qe.status}`}`, ee)
      }
      if (null !== Ye) throw Xe(Ye, ye);
      if (null === ye || !Ze(ye)) throw new Error("the seat's reconnect answered " + (null === ye ? "without JSON" : "without a seat"));
      return {
        ...ye,
        reconnectionToken: Ne
      }
    }
    const Fe = 10;

    function Se(ee) {
      if (ee.byteLength < 2 || ee[0] !== Fe) return null;
      const Pe = 2 + ee[1];
      return Pe > ee.byteLength ? null : (new TextDecoder).decode(ee.subarray(2, Pe))
    }

    function Ze(ee) {
      const Pe = ee.room;
      return "string" === typeof ee.sessionId && "object" === typeof Pe && null !== Pe && "string" === typeof Pe.roomId && "string" === typeof Pe.processId && "string" === typeof Pe.name
    }
  },
  8119: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => Ye,
      h: () => te
    });
    var Me = Ne(3070),
      qe = Ne(8125);
    let ye = null;

    function Ye(ee) {
      ye = {
        pack: ee.metaData.id === Me.e ? null : ee
      }
    }

    function te(ee) {
      return !(null === ye || !(0, qe.h)(ye.pack, ee)) && (ye = null, !0)
    }
  },
  41166: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      b: () => Me
    });
    const Me = {
      Nametag: 1,
      MultilineText: 2,
      Board: 3,
      Leaderboard: 4
    }
  },
  38607: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => qe,
      e: () => Me
    });
    const Me = "bloxd-wasm-joined",
      qe = "bloxd-wasm-first-view"
  },
  43827: (ee, Pe, Ne) => {
    Ne.r(Pe), Ne.d(Pe, {
      followPageUiPack: () => aL,
      loadGameAheadOfCode: () => kx,
      packForGame: () => cL,
      playWasmGame: () => xm,
      prefetchWasmPreviews: () => dx,
      setGamePackConfirm: () => oR,
      startWasmPlay: () => Mm,
      startWasmPreviews: () => Xx
    });
    var Me = Ne(923),
      qe = Ne(1583),
      ye = Ne(742),
      Ye = Ne(43830),
      te = Ne(2640),
      le = Ne(29),
      se = Ne(7004),
      Qe = Ne(7378),
      xe = Ne(1802),
      Re = Ne(2380),
      Le = Ne(1818),
      me = Ne(39132),
      he = Ne(1668),
      ue = Ne(13029),
      He = Ne(916),
      Xe = Ne(1670),
      de = Ne(5910),
      Ve = Ne(2513),
      Fe = Ne(5942);
    let Se = null,
      Ze = null,
      je = null,
      Ke = !1,
      ze = "previews",
      We = null,
      ke = !1,
      De = 0,
      Je = null,
      ve = 0;

    function pe(ee) {
      ze = ee
    }

    function Ae(ee) {
      var Pe;
      const Ne = ee instanceof Error ? ee.name : null;
      return null !== (Pe = He.h.find((ee => ee === Ne))) && void 0 !== Pe ? Pe : "other"
    }

    function ne() {
      Se ??= performance.now()
    }

    function Ue() {
      we(null === We || "ok" === We ? "stopped" : We)
    }

    function we(ee) {
      var Pe;
      const Ne = Je;
      if (null === Ne) return;
      Je = null;
      const Me = performance.now();
      (0, Xe.logClientMeasurement)("wasm_core_reboot", {
        loadMs: Math.round(Math.max(0, (null !== (Pe = Ze) && void 0 !== Pe ? Pe : Ne) - Ne)),
        bootMs: Math.round(Me - Ne),
        recycles: De
      }, {
        outcome: ee,
        deviceMemory: (0, de.l)()
      })
    }

    function Ee(ee) {
      Ze ??= performance.now(), We = ee, ve > 0 && Te()
    }

    function Te() {
      null !== Ze && null !== We && (0, he.Q)("wasm_loaded", Ze, `${We}:${(0,de.l)()}`)
    }
    const oe = {
      ready: () => {
        Ve.b.markAdmissionAwaited()
      },
      adEnded: () => {
        Ve.b.markJoinAdEnded()
      },
      admitted: () => {
        Ve.b.markAdmitted()
      }
    };
    var ge = Ne(43839),
      Ge = Ne(449),
      re = Ne(846),
      Be = Ne(37);
    var Ce = Ne(41760),
      fe = Ne(2006),
      Ie = Ne(43848),
      ie = Ne(12978),
      Oe = Ne(9605),
      ce = Ne(42504),
      ae = Ne(7832),
      be = Ne(41496),
      eP = Ne(43731),
      PP = Ne(43677);
    const NP = {
      states: {
        health: !0,
        aura: !0,
        hotbar: !0,
        heldItemAim: !0,
        crouching: !0,
        flight: !0,
        gliderBoostFuel: !0,
        crosshairTarget: !0,
        inventory: !0,
        crafting: !0,
        stationItems: !0,
        itemInfo: !0,
        creativeVisibility: !0,
        fullInventory: !0,
        replay: !0,
        replayEdits: !0,
        replayRecorder: !0,
        replayVideoExporting: !0,
        players: !0,
        lobbyLeaderboardRows: !0,
        freeCamera: !0
      },
      events: {
        hotbarSlotRequested: !0,
        hotbarScrolled: !0,
        numberKeyPressed: !0,
        shotDamageToShow: !0,
        chatReceived: !0,
        chatRemoved: !0,
        chestToggled: !0,
        chestRefreshed: !0,
        inventorySynced: !0,
        inventoryDropRequested: !0,
        enchantingTableOpened: !0,
        localEffectUpdated: !0,
        kill: !0,
        replayUiActionRequested: !0,
        replayViewerRequested: !0,
        cosmeticsUpdated: !0,
        boardEditRequested: !0,
        ironChestOpenRequested: !0
      },
      commands: {
        clickCodeBlock: !0,
        selectHotbarSlot: !0,
        setCrosshairInteractPrompt: !0,
        sendChatMessage: !0,
        removeInventoryItem: !0,
        swapInventorySlots: !0,
        moveInventoryItem: !0,
        quickMoveInventoryItem: !0,
        setInventoryOpen: !0,
        closeChest: !0,
        focusCrafting: !0,
        craftRecipe: !0,
        salvageItem: !0,
        enchantItem: !0,
        changeIronChestPasskey: !0,
        openIronChest: !0,
        completeTask: !0,
        setServerCookie: !0,
        achievementRequest: !0,
        answerUiRequest: !0,
        requestLeaderboard: !0,
        chooseRewardedAd: !0,
        answerCreatorPurchase: !0,
        ignorePlayer: !0,
        reportPlayer: !0,
        reportWorldCodeChat: !0,
        requestDiscordReportKey: !0,
        reportLobbyOrGame: !0,
        updateMyCosmetic: !0,
        holdEmoteWheel: !0,
        writeOnBoard: !0,
        writeBook: !0,
        writeNameTag: !0,
        setCustomLobbyBlock: !0,
        sendCodeCollab: !0,
        replayAction: !0,
        setReplayPlaying: !0,
        seekReplay: !0,
        setReplayCameraMode: !0,
        syncReplayCameraMode: !0,
        setReplayCameraKeyframe: !0,
        moveReplayCameraKeyframe: !0,
        deleteReplayCameraKeyframes: !0,
        setReplayPlaybackMark: !0,
        cropReplay: !0,
        holdReplayForShaderPackFailure: !0,
        exportReplayVideo: !0,
        toggleRecording: !0,
        saveClip: !0,
        setRecorderPrefs: !0,
        setReplayViewerOpen: !0,
        recordFlyingMiddleText: !0,
        dragReplayCamera: !0,
        moveReplayFreecam: !0,
        holdReplayFreecamVertical: !0,
        setShopOpen: !0,
        buyShopItem: !0,
        saveBedwarsQuickBuy: !0,
        setLobbyPromoShown: !0,
        setFreeCameraMovesFly: !0,
        setBlockHighlight: !0,
        lobbyManage: !0
      },
      queries: {
        enchantingOffer: !0,
        worldCodeAiChunk: !0,
        worldCodeAiGameState: !0
      },
      lookups: {
        momentumFrac: !0,
        localPos: !0,
        targetedBlockPos: !0,
        blockAtViewPoint: !0,
        screenPos: !0,
        codeBlockClickable: !0,
        blocksStandingOn: !0,
        dropAhead: !0,
        replayCamera: !0,
        leaveGameReloadsPage: !0,
        freeCameraPos: !0
      }
    };

    function MP(ee) {
      const Pe = {
        ...eP.d[ee]
      };
      for (const Ne of Object.keys(NP[ee])) delete Pe[Ne];
      return Pe
    }

    function qP() {
      var ee, Pe;
      return null === (ee = null === (Pe = (0, be.i)()) || void 0 === Pe ? void 0 : Pe.localPlayerAlive()) || void 0 === ee || ee
    }

    function yP() {
      var ee, Pe;
      return null !== (ee = null === (Pe = (0, be.i)()) || void 0 === Pe ? void 0 : Pe.localDeaths()) && void 0 !== ee ? ee : null
    }
    const YP = {
        current: qP,
        watch: ee => {
          let Pe = qP(),
            Ne = yP();
          return (0, ae.w)((() => {
            const Me = qP(),
              qe = yP(),
              ye = null !== qe && null !== Ne && qe !== Ne;
            Ne = qe, ye ? (Pe || ee(!0), ee(!1), Me && ee(!0), Pe = Me) : Me !== Pe && (Pe = Me, ee(Me))
          }))
        }
      },
      tP = {
        states: {
          ...MP("states"),
          localPlayerAlive: YP
        },
        events: {
          ...MP("events"),
          localPlayerAliveSet: {
            watch: YP.watch
          }
        },
        commands: {
          ...MP("commands"),
          respawn: () => {
            var ee;
            null === (ee = (0, be.i)()) || void 0 === ee || ee.respawn()
          },
          playEmote: ee => {
            var Pe;
            null === (Pe = (0, be.i)()) || void 0 === Pe || Pe.send(PP.e.PlayEmote, (0, PP.G)({
              zx: ee
            }))
          },
          applyTemporaryThirdPerson: ee => {
            var Pe;
            let {
              durationMs: Ne
            } = ee;
            null === (Pe = (0, be.i)()) || void 0 === Pe || Pe.thirdPersonFor(Ne)
          },
          bindCustomButtonKeys: ee => {
            var Pe;
            null === (Pe = (0, be.i)()) || void 0 === Pe || Pe.bindCustomButtonKeys(ee)
          },
          pressCustomButton: ee => {
            var Pe;
            let {
              id: Ne,
              down: Me
            } = ee;
            null === (Pe = (0, be.i)()) || void 0 === Pe || Pe.pressCustomButton(Ne, Me)
          },
          setLookSensitivity: () => {},
          wakeUp: ee => {
            const Pe = (0, PP.R)({
                TQ: ee
              }),
              Ne = () => {
                const ee = (0, be.i)();
                return !(null !== ee && void 0 !== ee && ee.isSessionLive) || ee.send(PP.e.StopSleeping, Pe)
              };
            if (!Ne()) {
              const ee = (0, ae.w)((() => {
                Ne() && ee()
              }))
            }
          },
          setCameraZoom: ee => {
            var Pe;
            null === (Pe = (0, be.i)()) || void 0 === Pe || Pe.setCameraZoom(ee)
          }
        },
        queries: MP("queries"),
        lookups: {
          ...MP("lookups"),
          cameraZoom: () => {
            var ee, Pe;
            return null !== (ee = null === (Pe = (0, be.i)()) || void 0 === Pe ? void 0 : Pe.cameraZoom()) && void 0 !== ee ? ee : 0
          }
        }
      };
    var lP = Ne(41517),
      sP = Ne(7314),
      QP = Ne(41503),
      xP = Ne(41508),
      RP = Ne(43854),
      LP = Ne(1597),
      mP = Ne(114),
      hP = Ne(7013),
      uP = Ne(3433),
      HP = Ne(1500);
    const XP = {
      et: () => (0, LP.d)(),
      inbuiltOverwritten: () => hP.e,
      reflectApplyHit: () => HP.b,
      definerHit: () => mP.currentUrl.c,
      emitReplaced: () => (0, le.e)(),
      confirmMesh: () => (0, uP.b)(),
      confirmMeshHitStack: () => (0, uP.d)()
    };
    var dP = Ne(41522),
      VP = Ne(43864);
    var FP = Ne(23),
      SP = Ne(2645),
      ZP = Ne(2617),
      jP = Ne(2710),
      KP = Ne(1535),
      zP = Ne(1590),
      WP = Ne(41282);

    function kP() {
      return zP.h.get().getCurrentLanguageCode()
    }

    function DP(ee) {
      const Pe = () => {
        ee({
          translate: (ee, Pe) => (0, KP.v)(kP(), ee, Pe),
          keyBindingText: ee => {
            const Pe = (0, ZP.y)(ee, FP.d.get("isTouchScreen"));
            return null !== Pe ? (0, KP.z)(kP(), Pe.translationKey, Pe.params) : (0, ZP.r)((0, ZP.u)(ee))
          },
          socialBadge: jP.i,
          hiddenNames: SP.d.shown,
          loadsFontRest: (0, WP.b)(kP())
        })
      };
      let Ne = !1;
      const Me = () => {
        const ee = kP();
        (0, KP.r)(ee).then((() => {
          Ne || ee !== kP() || Pe()
        }))
      };
      let qe = (0, jP.l)();
      Pe(), Me();
      const ye = [(0, zP.k)((() => {
        Pe(), Me()
      })), (0, le.m)("customBindingsChanged", Pe), (0, le.m)("appManagerUpdated|isTouchScreen", Pe), (0, jP.d)((() => {
        const ee = (0, jP.l)();
        ee !== qe && (qe = ee, Pe())
      })), SP.d.subscribe(Pe)];
      return () => {
        Ne = !0;
        for (const ee of ye) ee()
      }
    }
    var JP = Ne(1539),
      vP = Ne(43584),
      pP = Ne(41575);
    const AP = {
      general: {
        ok: "OK",
        tryAgain: "Try Again",
        back: "Back",
        reload: "Reload",
        reconnect: "Rejoin"
      },
      wasmUnsupported: {
        title: "This browser can\u2019t run Bloxd",
        help: "Update your browser, or try another browser or device.",
        noWebAssemblyHelp: "Turn off your browser\u2019s strict security mode, update it, or try another browser.",
        titleApp: "This device can\u2019t run Bloxd",
        helpApp: "Update your device or try another one to play.",
        memoryTitle: "Bloxd ran out of memory",
        memoryHelp: "Close other tabs or apps, then try again.",
        memoryHelpApp: "Close other apps, then try again.",
        noContextTitle: "3D graphics are turned off",
        noContextHelp: "Turn on hardware acceleration in your browser\u2019s settings, or try another browser.",
        noContextHelpApp: "Restart the app, then try again.",
        graphicsLostTitle: "3D graphics stopped working",
        graphicsLostHelp: "Press your browser\u2019s reload button, or restart your browser.",
        graphicsLostHelpApp: "Restart the app, then try again.",
        noContextStillHelp: "Still off. Turn on hardware acceleration in your browser\u2019s settings, then restart your browser.",
        graphicsLostStillHelp: "Still blocked. Press your browser\u2019s reload button, or restart your browser.",
        stillBlockedHelpApp: "Still blocked. Close the app fully, then open it again."
      },
      wasmScreens: JP.wasmScreens
    };
    let nP = null;

    function UP(ee) {
      let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      return null === nP ? function(ee) {
        var Pe, Ne;
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const [qe, ye] = ee.split(":"), Ye = null !== (Pe = null === (Ne = AP[qe]) || void 0 === Ne ? void 0 : Ne[ye]) && void 0 !== Pe ? Pe : ee;
        return Ye.replace(/\{\{(\w+)\}\}/g, ((ee, Pe) => {
          var Ne;
          return null !== (Ne = Me[Pe]) && void 0 !== Ne ? Ne : ee
        }))
      }(ee, Pe) : nP(ee, Pe)
    }

    function wP(ee, Pe) {
      (0, vP.e)();
      const Ne = document.createElement("div");
      Ne.setAttribute("role", "alertdialog"), Ne.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;z-index:100;display:flex;align-items:center;justify-content:center;background:rgba(0,0,0,0.7);font:16px sans-serif;color:#fff";
      const Me = document.createElement("div");
      Me.style.cssText = "max-width:28rem;padding:1.5rem;background:#1c2333;text-align:center";
      const qe = document.createElement("h2");
      qe.textContent = UP(ee.title);
      const ye = document.createElement("p");
      if (ye.textContent = UP(ee.help, ee.helpValues), ye.style.whiteSpace = "pre-line", Me.append(qe, ye), ee.discordLink) {
        const ee = document.createElement("a");
        ee.href = pP.d, ee.target = "_blank", ee.rel = "noreferrer", ee.style.color = "#8ab4ff", ee.textContent = UP("wasmScreens:reportOnDiscord"), Me.append(ee)
      }
      const Ye = document.createElement("div");
      return Ye.style.cssText = "display:flex;gap:1rem;justify-content:center;margin-top:1.5rem", Me.append(Ye), Ne.append(Me), document.body.append(Ne), new Promise((Me => {
        const qe = ee => {
            null === Pe || void 0 === Pe || Pe.removeEventListener("abort", ye), Ne.remove(), Me(ee)
          },
          ye = () => {
            qe(!1)
          };
        null === Pe || void 0 === Pe || Pe.addEventListener("abort", ye, {
          once: !0
        });
        const te = (ee, Pe) => {
          const Ne = document.createElement("button");
          Ne.textContent = UP(ee), Ne.style.cssText = "padding:0.5rem 1.25rem;font:inherit", Ne.addEventListener("click", (() => {
            qe(Pe)
          })), Ye.append(Ne)
        };
        null !== ee.cancel && te(ee.cancel, !1), te(ee.confirm, !0)
      }))
    }
    var EP = Ne(12975),
      TP = Ne(760),
      oP = Ne(767),
      gP = Ne(2681),
      GP = Ne(3393),
      rP = Ne(43820),
      BP = Ne(3402);
    const CP = ["none", "idle", "now"];

    function fP() {
      const ee = () => (0, GP.A)();
      return {
        memoryBytes: () => (0, GP.t)().buffer.byteLength,
        reserveUpFront: Pe => ee().vR(Pe),
        reserveAhead: Pe => ee().JR(Pe),
        setCeiling: Pe => {
          ee().pR(Pe)
        },
        lowWater: () => CP[ee().DR()] ?? "none",
        stats: () => function(ee) {
          const Pe = new Uint32Array((0, GP.t)().buffer, ee, 17),
            Ne = ee => Pe[ee] ?? 0,
            Me = ee => ({
              upFront: Ne(ee),
              ahead: Ne(ee + 1),
              onDemandInFrame: Ne(ee + 2),
              onDemand: Ne(ee + 3)
            });
          return {
            memoryBytes: Ne(0),
            initialBytes: Ne(1),
            liveBytes: Ne(2),
            peakLiveBytes: Ne(3),
            headroomBytes: Ne(4),
            unusedBytes: Ne(5),
            ceilingBytes: Ne(6),
            reservesRefused: Ne(7),
            grows: Me(8),
            grownBytes: Me(12),
            allocationsRefused: Ne(16)
          }
        }(ee().nR()),
        takeBallast: () => ee().UR(),
        takePressure: () => ee().wR()
      }
    }
    var IP = Ne(7653),
      iP = Ne(6073);
    var OP = Ne(43766),
      cP = Ne(1673),
      aP = Ne(2488),
      bP = Ne(1680),
      eN = Ne(5959),
      PN = Ne(2676),
      NN = Ne(3437),
      MN = Ne(41767),
      qN = Ne(41770),
      yN = Ne(827);
    var YN = Ne(6314);
    let tN = null;
    var lN = Ne(1541),
      sN = Ne(1565),
      QN = Ne(2527),
      xN = Ne(6877),
      RN = Ne(6978),
      LN = Ne(6467),
      mN = Ne(58),
      hN = Ne(1033),
      uN = Ne(2495),
      HN = Ne(1024),
      XN = Ne(12835),
      dN = Ne(1014),
      VN = Ne(43870),
      FN = Ne(7841),
      SN = Ne(42146),
      ZN = Ne(6899);
    const jN = "webGpuHiddenKillRetry",
      KN = 144e5;
    var zN = Ne(43879);

    function WN(ee) {
      let {
        surface: Pe,
        backend: Ne
      } = ee;
      const Me = (qe = Pe.width, ye = Pe.height, Math.max(0, qe) * Math.max(0, ye) * 8);
      var qe, ye;
      if ("webgl" !== Ne && "webgl1" !== Ne) return Me;
      try {
        var Ye;
        const ee = Pe,
          Me = "webgl" === Ne ? ee.getContext("webgl2") : ee.getContext("webgl");
        null === Me || void 0 === Me || null === (Ye = Me.getExtension("WEBGL_lose_context")) || void 0 === Ye || Ye.loseContext()
      } catch {}
      return Me
    }
    var kN = Ne(6913);

    function DN(ee) {
      let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => document.createElement("canvas");
      try {
        var Ne;
        const Me = Pe(),
          qe = ee ? Me.getContext("webgl") : Me.getContext("webgl2");
        return null !== qe && (null === (Ne = qe.getExtension("WEBGL_lose_context")) || void 0 === Ne || Ne.loseContext(), !0)
      } catch {
        return !1
      }
    }
    var JN = Ne(43803),
      vN = Ne(38466);
    const pN = (AN = function(ee) {
      const Pe = new URLSearchParams(ee).get("wasmFill");
      return "any" === Pe || "cores" === Pe ? Pe : null
    }("undefined" === typeof window ? "" : window.location.search), nN = yN.e.wasm_fill_any_cores_v1, null !== AN ? "any" === AN : "any_cores" === nN);
    var AN, nN;
    const UN = "[bloxd-wasm-client]",
      wN = [6e4, 12e4];
    let EN, TN = null;

    function oN(ee, Pe) {
      clearTimeout(EN), TN = ee;
      const Ne = (ee, Me, qe) => {
        EN = setTimeout((() => {
          const {
            due: qe,
            filledBefore: ye
          } = (0, JN.d)(), Ye = function(ee, Pe, Ne) {
            if (!(0, vN.c)(pN)) return "gate";
            const Me = ee.joined();
            return null === Me ? "no-game" : Me !== TN ? "other-game" : ee.halted() ? "halted" : Pe > 0 ? null : Ne > 0 ? "filled-before" : "none-listed"
          }(Pe, qe, ye);
          if ((0, Xe.logClientMeasurement)("wasm_cache_fill", {
              due: qe,
              filledBefore: ye,
              atS: Me / 1e3
            }, {
              result: null !== Ye && void 0 !== Ye ? Ye : "filling"
            }), null === Ye) {
            console.info(`${UN} wasm cache fill: downloading ${qe} module(s) for the HTTP cache, ${Me/1e3} s after playable`);
            const ee = performance.now();
            return void(0, JN.g)().then((Pe => {
              let {
                downloaded: Ne,
                failed: Me
              } = Pe;
              const qe = (0, JN.d)().due,
                ye = Math.round(performance.now() - ee),
                Ye = Me > 0 ? "failed" : qe > 0 ? "left" : "filled";
              (0, Xe.logClientMeasurement)("wasm_cache_fill_done", {
                downloaded: Ne,
                failed: Me,
                left: qe,
                ms: ye
              }, {
                result: Ye
              }), console.info(`${UN} wasm cache fill ${Ye}: ${Ne} downloaded, ${Me} failed, ${qe} still due, ${ye} ms`)
            }))
          }
          const te = "gate" === Ye ? void 0 : wN[ee + 1],
            le = `${UN} wasm cache fill skipped: ${Ye}, ${Me/1e3} s after playable, ${`${qe} module(s) due, ${ye} filled before`}${void 0===te?"":"; checking again later"}`;
          "none-listed" === Ye || "filled-before" === Ye ? console.info(le) : "gate" !== Ye && console.warn(le), void 0 !== te && Ne(ee + 1, te, te - Me)
        }), qe)
      };
      Ne(0, wN[0], wN[0])
    }
    var gN = Ne(41424),
      GN = Ne(1136);
    const rN = {
      noaReady: null,
      beforeServerListeners: null,
      wasmNetReady: null,
      wasmSessionReady: null,
      serverSilenceExcused: null
    };
    var BN = Ne(43888);
    class CN {
      constructor(ee, Pe, Ne) {
        this.showView = ee, this.holdForAd = Pe, this.render = Ne
      }
      pointerUnlockRequestsChanged() {
        (0, VN.z)()
      }
      pointerLockDebugEntries() {
        return [{
          label: "Locked to the canvas",
          value: String((0, VN.m)())
        }]
      }
      setGameViewShown(ee) {
        this.showView(ee)
      }
      setGameView(ee) {
        (0, BN.j)(ee)
      }
      videoAdHold(ee, Pe) {
        this.holdForAd(ee, Pe)
      }
      gameRender() {
        return this.render()
      }
    }
    class fN {
      leave(ee) {
        ! function(ee) {
          if (null !== (0, Le.e)().websocketUrl) try {
            (0, ae.E)().leaveGame(ee)
          } finally {
            (0, Le.r)({
              websocketUrl: null
            })
          }
        }(ee)
      }
      isReplay() {
        return !1
      }
    }
    class IN {
      constructor(ee) {
        this.workMs = ee
      }
      watchFrameStarts(ee) {
        return (0, ae.q)(ee)
      }
      watchFrames(ee) {
        return (0, ae.p)(ee)
      }
      watchTicks(ee) {
        return (0, ae.w)(ee)
      }
      frameWorkMs() {
        return this.workMs()
      }
    }
    var iN = Ne(41590),
      ON = Ne(1820),
      cN = Ne(43897);

    function aN(ee) {
      return ee >= 0 ? Math.min(1, ee) : 0
    }

    function bN(ee, Pe) {
      const {
        fade: Ne
      } = ee;
      return null === Ne || Pe - Ne.at >= Ne.ms ? ee.volume : Ne.from + (ee.volume - Ne.from) * Math.max(0, (Pe - Ne.at) / Ne.ms)
    }

    function eM(ee) {
      const Pe = Object.entries(ee),
        Ne = new Uint32Array(Pe.length);
      let Me = 0;
      for (const [Ye, [, te]] of Pe.entries()) Ne[Ye] = te.length, Me += te.length;
      const qe = new Float64Array(3 * Me);
      let ye = 0;
      for (const [, Ye] of Pe)
        for (const ee of Ye) qe.set(ee, ye), ye += 3;
      return {
        blocks: Pe.map((ee => {
          let [Pe] = ee;
          return Pe
        })).join("\0"),
        counts: Ne,
        values: qe
      }
    }
    class PM {
      constructor(ee, Pe) {
        this.core = ee, this.warn = Pe, this.latest = 0
      }
      async feed() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : NM;
        const Pe = ++this.latest;
        let Ne;
        try {
          Ne = await ee()
        } catch (Me) {
          return void(this.core.isStopped || Pe !== this.latest || this.warn("the block colours didn't load, so block particles draw grey", Me))
        }
        Pe === this.latest && (this.core.setBlockColours(Ne) || this.core.isStopped || this.warn("the core refused the block colours: block particles draw grey"))
      }
    }
    async function NM() {
      return eM((await Ne.e(10).then((() => Ne(39170)))).averageColors)
    }
    var MM = Ne(7847),
      qM = Ne(7850),
      yM = Ne(41447),
      YM = Ne(6283),
      tM = Ne(41584),
      lM = Ne(41405),
      sM = Ne(749),
      QM = Ne(9911),
      xM = Ne(746),
      RM = Ne(459),
      LM = Ne(41330);
    const mM = [3e4, 12e4, 3e5];
    class hM extends Error {}
    const uM = {
      mobTypes: sM.p,
      vehicleTypes: QM.b,
      mobAiStates: sM.l,
      playerPoses: xM.k
    };
    var HM = Ne(41311),
      XM = Ne(41332),
      dM = Ne(41361),
      VM = Ne(41438),
      FM = Ne(5905),
      SM = Ne(1258),
      ZM = Ne(10403),
      jM = Ne(43904),
      KM = Ne(43913),
      zM = Ne(3462),
      WM = Ne(1663);
    const kM = "Reconnecting";
    class DM {
      constructor(ee) {
        this.hooks = ee, this.graceMs = 0, this.sessionBased = !1, this.controller = void 0, this.frozen = !1, this.stopped = !1, this.listening = !1, this.ended = !1, this.retryNow = () => {
          "visible" === document.visibilityState && this.controller.retryNow()
        }, this.onPageHide = ee => {
          ee.persisted || this.leave()
        }, this.controller = new zM.e((Pe => ee.reconnect(Pe)), {
          isSessionLive: () => !this.ended && ee.isLive(),
          onPhaseChanged: ee => {
            this.onPhaseChanged(ee)
          },
          onReconnected: Pe => {
            ee.onReconnected(Pe)
          },
          onGaveUp: Pe => {
            !this.ended && ee.isLive() && ee.onGaveUp(this.sessionBased, Pe)
          }
        })
      }
      onInitialInfo(ee, Pe) {
        this.graceMs = ee, this.sessionBased = Pe
      }
      canHoldSeat() {
        return this.graceMs > 0 && !this.ended
      }
      isResuming() {
        return "connected" !== this.controller.phase
      }
      onConnectionLost(ee) {
        this.ended || this.controller.onConnectionLost(ee, this.graceMs)
      }
      onResuming() {
        this.ended || this.controller.onResuming()
      }
      onResumed() {
        this.controller.stop()
      }
      leave() {
        const ee = this.isResuming() && !this.controller.awaitingResumeOnRoom,
          Pe = this.controller.heldToken;
        this.end(), ee && "" !== Pe && this.hooks.releaseSeat(Pe)
      }
      end() {
        this.ended = !0, this.controller.stop()
      }
      onPhaseChanged(ee) {
        const Pe = (0, zM.E)(ee);
        Pe !== this.stopped && (this.stopped = Pe, this.hooks.freeze(Pe));
        const Ne = "frozen" === ee || "resuming" === ee && this.frozen;
        Ne && !this.frozen ? (0, WM.A)(kM, {
          overridesPause: !0
        }) : !Ne && this.frozen && (0, WM.w)(kM), this.frozen = Ne, this.setListening("connected" !== ee), le.l.Dx(zM.x, Ne ? "frozen" : ee)
      }
      setListening(ee) {
        ee !== this.listening && (this.listening = ee, ee ? (window.addEventListener("online", this.retryNow), document.addEventListener("visibilitychange", this.retryNow), window.addEventListener("pagehide", this.onPageHide)) : (window.removeEventListener("online", this.retryNow), document.removeEventListener("visibilitychange", this.retryNow), window.removeEventListener("pagehide", this.onPageHide)))
      }
    }
    var JM = Ne(7721),
      vM = Ne(4223);
    const pM = vM.u.KeysDisabled | vM.u.LookFrozen | vM.u.ClicksSuppressed,
      AM = zM.f;
    var nM = (0, KM.c)("resumingConn");
    class UM {
      constructor(ee) {
        let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.shell = ee, this.now = Pe, this.session = void 0, this.attempt = null, this.landed = null, this.initialInfoConn = 0, this.initialInfoOffer = !1, this.completedEarlyConn = 0, Object.defineProperty(this, nM, {
          writable: !0,
          value: 0
        }), this.drops = 0, this.session = new DM({
          reconnect: ee => this.reconnect(ee),
          isLive: () => ee.isLive(),
          onReconnected: Pe => {
            this.landed = Pe, ee.onReconnected(Pe), this.landIfResumed()
          },
          onGaveUp: (Pe, Ne) => {
            this.abortAttempt(), ee.onGaveUp(Pe, Ne)
          },
          freeze: Pe => {
            ee.QJ(Pe), (0, JM.i)(pM, Pe ? pM : 0, "reconnectFreeze")
          },
          releaseSeat: ee => {
            this.releaseSeat(ee)
          }
        })
      }
      isResuming() {
        return this.session.isResuming()
      }
      get resumingConn() {
        return (0, jM.c)(this, nM)[nM]
      }
      canHoldSeat() {
        return this.session.canHoldSeat()
      }
      onInitialInfo(ee) {
        let {
          conn: Pe,
          graceMs: Ne,
          sessionBased: Me,
          replayOffer: qe
        } = ee;
        this.session.onInitialInfo(Ne, Me), this.isResuming() && (this.initialInfoConn = Pe, this.initialInfoOffer = qe, this.landIfResumed())
      }
      onResumeComplete(ee) {
        0 !== ee && (ee === (0, jM.c)(this, nM)[nM] ? ((0, jM.c)(this, nM)[nM] = 0, this.session.onResumed()) : this.isResuming() && (this.completedEarlyConn = ee))
      }
      onDropped(ee) {
        this.drops++, this.landed = null, this.initialInfoConn = 0, this.initialInfoOffer = !1, this.completedEarlyConn = 0, (0, jM.c)(this, nM)[nM] = 0, this.session.onConnectionLost(ee)
      }
      leave() {
        this.session.leave(), this.dispose()
      }
      dispose() {
        this.abortAttempt(), this.landed = null, this.completedEarlyConn = 0, (0, jM.c)(this, nM)[nM] = 0, this.session.end()
      }
      reconnect(ee) {
        const Pe = this.attempt;
        if (null !== Pe && this.awaitingJoinRoom(Pe)) return Pe.result;
        this.abortAttempt();
        const Ne = new AbortController,
          Me = this.drops,
          qe = {
            attachedAt: null
          },
          ye = this.shell.reconnect(ee, Ne.signal, (() => {
            qe.attachedAt = this.now()
          })).then((ee => {
            if (this.clearAttempt(Ye), this.drops !== Me) throw new Error("the resumed room dropped before its attempt settled");
            return ee
          }), (ee => {
            throw this.clearAttempt(Ye), ee
          })),
          Ye = {
            abort: Ne,
            socket: qe,
            result: ye
          };
        return this.attempt = Ye, ye
      }
      clearAttempt(ee) {
        this.attempt === ee && (this.attempt = null)
      }
      abortAttempt() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : new DOMException("the reconnect attempt was given up", "AbortError");
        const Pe = this.attempt;
        this.attempt = null, null === Pe || void 0 === Pe || Pe.abort.abort(ee)
      }
      awaitingJoinRoom(ee) {
        const Pe = ee.socket.attachedAt;
        return null !== Pe && this.now() - Pe < AM
      }
      releaseSeat(ee) {
        const Pe = this.attempt,
          Ne = null !== Pe && this.awaitingJoinRoom(Pe);
        this.abortAttempt(new QP.s), Ne || this.shell.releaseSeat(ee)
      }
      landIfResumed() {
        const ee = this.landed;
        if (null !== ee && ee.conn === this.initialInfoConn) {
          const Pe = this.initialInfoOffer && this.completedEarlyConn !== ee.conn;
          if (this.landed = null, this.initialInfoConn = 0, this.initialInfoOffer = !1, this.completedEarlyConn = 0, this.abortAttempt(), !Pe) return void this.session.onResumed();
          (0, jM.c)(this, nM)[nM] = ee.conn, this.session.onResuming()
        }
      }
    }
    class wM {
      constructor(ee) {
        let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.onSilent = ee, this.now = Pe, this.lastHeardAt = void 0, this.resumedAt = void 0, this.lastCheckAt = void 0, this.wasVisible = "visible" === document.visibilityState, this.interval = void 0, this.check = () => {
          var ee;
          const Pe = this.now(),
            Ne = Pe - this.lastCheckAt <= 2e3;
          this.lastCheckAt = Pe;
          const Me = "visible" === document.visibilityState;
          !Me || Ne && this.wasVisible || (this.resumedAt = Pe), this.wasVisible = Me, Me && null !== (ee = rN.serverSilenceExcused) && void 0 !== ee && ee.call(rN) ? this.lastHeardAt = Pe : Me && Pe - this.lastHeardAt > 12e3 && Pe - this.resumedAt > 2e3 && this.onSilent()
        }, this.lastHeardAt = Pe(), this.resumedAt = this.lastHeardAt, this.lastCheckAt = this.lastHeardAt, this.interval = setInterval(this.check, 1e3), document.addEventListener("visibilitychange", this.check), window.addEventListener("online", this.check)
      }
      heard() {
        this.lastHeardAt = this.now()
      }
      dispose() {
        clearInterval(this.interval), document.removeEventListener("visibilitychange", this.check), window.removeEventListener("online", this.check)
      }
    }
    var EM = Ne(43917),
      TM = Ne(41382),
      oM = Ne(41374),
      gM = Ne(3070),
      GM = Ne(2608),
      rM = Ne(6738),
      BM = Ne(41408),
      CM = Ne(8119);

    function fM(ee) {
      let {
        pack: Pe,
        gameSource: Ne
      } = ee;
      if (null !== Ne && "" !== Ne) return `game:${Ne}`;
      if (null === Pe) return "default";
      const {
        id: Me,
        version: qe
      } = Pe.metaData;
      if (Me !== gM.p.CUSTOM) return `${Me}@${qe}`;
      const ye = [];
      for (const Ye of [Pe.textureOverrides, Pe.modelOverrides, Pe.animations])
        for (const [ee, Pe] of Object.entries(null !== Ye && void 0 !== Ye ? Ye : {})) ye.push(`${ee}:${Pe.length}`);
      return `${Me}:${(0,GM.t)(ye.join())}`
    }
    var IM = Ne(6964),
      iM = Ne(6303),
      OM = Ne(43924),
      cM = Ne(1227),
      aM = Ne(6305),
      bM = Ne(99),
      eq = Ne(6037),
      Pq = Ne(5993),
      Nq = Ne(6030),
      Mq = Ne(6007),
      qq = Ne(38832),
      yq = Ne(6754),
      Yq = Ne(41482),
      tq = Ne(41478),
      lq = Ne(41489);
    const sq = qM.Z.ChunkRequested | qM.Z.ChunkStored | qM.Z.MeshLanded | qM.Z.PlayerChunk | qM.Z.WorldgenQueued | qM.Z.WorldgenGenerated;
    var Qq = Ne(6448),
      xq = Ne(42351),
      Rq = Ne(4231),
      Lq = Ne(2197),
      mq = Ne(2315),
      hq = Ne(1922),
      uq = Ne(5398),
      Hq = Ne(804),
      Xq = Ne(876);
    const dq = 5,
      Vq = 1e4,
      Fq = 150,
      Sq = Fq + 10;
    let Zq, jq = [],
      Kq = 0,
      zq = !1;

    function Wq(ee, Pe) {
      zq || (zq = !0, document.addEventListener("pointerlockchange", (() => {
        Kq++
      })));
      const Ne = Kq,
        Me = performance.now();
      clearTimeout(Zq), Zq = setTimeout((() => {
        const qe = performance.now();
        qe - Me > 2 * Fq || !ee() || ! function(ee) {
          return "visible" === document.visibilityState && !document.hasFocus() && Boolean(document.pointerLockElement) && Kq === ee && !(0, Re.h)()
        }(Ne) || (jq = jq.filter((ee => qe - ee < Vq)), jq.length >= dq || (jq.push(qe), window.focus(), Pe()))
      }), Fq)
    }
    var kq = Ne(2405);

    function Dq(ee) {
      const Pe = ee instanceof Element && ee !== document.body && ee !== document.documentElement && !(0, mq.m)(ee) && !ee.closest("#root");
      return {
        editable: (0, kq.h)(ee),
        outsideView: Pe
      }
    }
    var Jq = Ne(4238),
      vq = Ne(7864),
      pq = Ne(6456);
    const Aq = ["button:not(:disabled)", "a[href]", "input:not(:disabled)", "select:not(:disabled)", "textarea:not(:disabled)", "label", "summary", "[contenteditable='']", "[contenteditable='true']", ...["button", "link", "checkbox", "radio", "switch", "tab", "menuitem", "option", "slider"].map((ee => `[role='${ee}']:not([aria-disabled='true'])`))].join(", ");
    class nq {
      constructor(ee) {
        this.ask = ee, this.askTimer = void 0, this.askFrame = 0, this.onPointer = ee => {
          (0, VN.l)() && "mouse" === ee.pointerType && ("pointercancel" === ee.type ? this.end(!1) : "pointerup" !== ee.type && 0 !== ee.buttons || this.end(!0))
        }
      }
      press(ee) {
        this.end(!1);
        const Pe = function(ee) {
          return ee instanceof Element && (null !== ee.closest(Aq) || "pointer" === getComputedStyle(ee).cursor)
        }(ee);
        return Pe && (0, VN.J)(!0), Pe
      }
      end(ee) {
        clearTimeout(this.askTimer), cancelAnimationFrame(this.askFrame), this.askFrame = 0, (0, VN.l)() && ((0, VN.J)(!1), ee && ((0, pq.g)() ? this.askTimer = setTimeout(this.ask, 0) : this.askFrame = requestAnimationFrame((() => {
          this.askFrame = requestAnimationFrame((() => {
            this.askFrame = 0, this.ask()
          }))
        }))))
      }
    }
    var Uq = Ne(1723),
      wq = Ne(43930),
      Eq = Ne(7233);
    const Tq = 1e3 / 72;
    class oq {
      constructor() {
        this.lastMs = null, this.playMs = 0, this.sinceEnteredMs = 0, this.started = !1, this.windowMs = 0, this.intervals = [], this.late = 0, this.undrawn = 0, this.hitches = 0, this.badInRow = 0, this.fell = null
      }
      get fallenBack() {
        return this.fell
      }
      frame(ee, Pe, Ne) {
        if (null !== this.fell) return null;
        if (!Ne) return this.leftPlay(), null;
        const Me = this.lastMs;
        if (this.lastMs = ee, null === Me) return null;
        const qe = ee - Me;
        if (!(qe > 0) || qe > 5e3) return this.leftPlay(), this.lastMs = ee, null;
        this.started = !0, this.playMs += qe, this.sinceEnteredMs += qe, this.windowMs += qe, this.intervals.push(qe);
        const ye = qe > Eq.b,
          Ye = "drawn" !== Pe;
        return this.late += ye ? 1 : 0, this.undrawn += Ye ? 1 : 0, this.hitches += ye || Ye ? 1 : 0, this.windowMs < 1e4 ? null : this.judge()
      }
      judge() {
        const ee = this.intervals.length,
          Pe = gq(this.intervals),
          Ne = this.late / ee,
          Me = this.undrawn / ee,
          qe = Pe <= 20 && this.hitches / ee >= .2,
          ye = this.sinceEnteredMs - this.windowMs >= 6e4;
        return this.newWindow(), ye ? (this.badInRow = qe ? this.badInRow + 1 : 0, this.badInRow < 3 ? null : (this.fell = {
          playMs: this.playMs,
          medianMs: Pe,
          lateShare: Ne,
          undrawnShare: Me
        }, this.fell)) : null
      }
      newWindow() {
        this.windowMs = 0, this.intervals.length = 0, this.late = 0, this.undrawn = 0, this.hitches = 0
      }
      leftPlay() {
        this.lastMs = null, this.started && (this.started = !1, this.sinceEnteredMs = 0, this.badInRow = 0, this.newWindow())
      }
    }

    function gq(ee) {
      var Pe;
      const Ne = [...ee].sort(((ee, Pe) => ee - Pe));
      return null !== (Pe = Ne[Ne.length >> 1]) && void 0 !== Pe ? Pe : Number.NaN
    }
    const Gq = 1e3,
      rq = {
        look: 1 / 0,
        press: 1 / 0
      };
    let Bq = null,
      Cq = !1;

    function fq(ee, Pe) {
      if (!Cq) return;
      null !== Bq && Bq[Pe ? "lookStamps" : "pressStamps"]++;
      const Ne = Pe ? "look" : "press";
      ee < rq[Ne] && (rq[Ne] = ee)
    }

    function Iq(ee, Pe, Ne, Me) {
      if ("mid_frames" !== Pe) return ee;
      const {
        parts: qe,
        overridden: ye
      } = (0, Mq.j)();
      if (!qe.has("transfer")) return console.info(`[mid frames] parts ${[...qe].join(",")||"none"}: no transfer`), ee;
      ye && console.info(`[mid frames] parts ${[...qe].join(",")}`);
      const Ye = Ne ? Me ? function() {
        var ee;
        if ("undefined" === typeof OffscreenCanvas || !("transferControlToOffscreen" in HTMLCanvasElement.prototype)) return !1;
        const Pe = new OffscreenCanvas(1, 1).getContext("webgl2");
        return null === Pe || void 0 === Pe || null === (ee = Pe.getExtension("WEBGL_lose_context")) || void 0 === ee || ee.loseContext(), null !== Pe
      }() ? null : "OffscreenCanvas has no WebGL2 here" : "the page's renderer is open already" : "the renderer isn't WebGL2";
      return null !== Ye ? (console.info(`[mid frames] none this session: ${Ye}`), ee) : ee.transferControlToOffscreen()
    }
    class iq {
      constructor() {
        this.element = null
      }
      set(ee) {
        if (ee === (null !== this.element)) return;
        var Pe;
        if (!ee) return null === (Pe = this.element) || void 0 === Pe || Pe.remove(), void(this.element = null);
        const Ne = document.createElement("div");
        Ne.style.cssText = "position:fixed;left:0;bottom:0;width:1px;height:1px;background:rgba(0,0,0,.01);pointer-events:none;z-index:1", document.body.append(Ne), Ne.animate([{
          transform: "translateX(0)"
        }, {
          transform: "translateX(1px)"
        }], {
          duration: 1e3,
          iterations: 1 / 0
        }), this.element = Ne
      }
    }
    class Oq {
      constructor() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        this.samples = ee, this.sumMs = 0, this.count = 0
      }
      add(ee) {
        this.sumMs += ee, this.count++, null !== this.samples && this.samples.length < 5e3 && this.samples.push(Math.round(10 * ee) / 10)
      }
      meanMs() {
        return 0 === this.count ? 0 : Math.round(this.sumMs / this.count * 10) / 10
      }
    }
    class cq {
      constructor(ee, Pe, Ne) {
        var Me, qe;
        this.arm = ee, this.offscreen = Pe, this.host = Ne, this.intervals = [], this.lastRafMs = null, this.midCostMs = 0, this.timer = null, this.hold = new iq, this.since = void 0, this.rafDrawn = 0, this.midDrawn = 0, this.midPaced = 0, this.skips = new Map, this.lagSamples = (0, Uq.p)("midframes") ? {
          raf: [],
          mid: []
        } : null, this.lagRaf = new Oq(null === (Me = this.lagSamples) || void 0 === Me ? void 0 : Me.raf), this.lagMid = new Oq(null === (qe = this.lagSamples) || void 0 === qe ? void 0 : qe.mid), this.parts = void 0, this.partsOverridden = void 0, this.fallBackWatch = new oq, this.drewMid = !1;
        const {
          parts: ye,
          overridden: Ye
        } = (0, Mq.j)();
        this.parts = ye, this.partsOverridden = Ye, this.since = performance.now(), Cq = !0, rq.look = 1 / 0, rq.press = 1 / 0, null !== this.lagSamples && (Bq = {
          raf: 0,
          armed: 0,
          mid: 0,
          midPaced: 0,
          lookStamps: 0,
          pressStamps: 0
        }, function(ee, Pe, Ne, Me) {
          window.__bloxdMidFrameLag = () => ({
            arm: ee,
            offscreen: Pe,
            raf: aq(Ne.raf),
            mid: aq(Ne.mid),
            counts: {
              ...Me
            }
          })
        }(this.arm, this.offscreen, this.lagSamples, Bq))
      }
      get fellBack() {
        return null !== this.fallBackWatch.fallenBack
      }
      get tags() {
        return {
          arm: this.arm,
          surface: this.offscreen ? "offscreen" : "element"
        }
      }
      clearTimer() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
      get drawsMids() {
        return "mid_frames" === this.arm && this.offscreen && this.parts.has("timer") && !this.fellBack
      }
      holds(ee, Pe) {
        return (this.partsOverridden ? "mid_frames" === this.arm && !this.fellBack : this.drawsMids) && this.parts.has("hold") && ee && !(0, wq.h)(Gq, Pe)
      }
      animationFrame(ee) {
        null !== this.timer && (this.clearTimer(), this.skip("late")), null !== this.lastRafMs && (this.intervals.push(ee - this.lastRafMs), this.intervals.length > 15 && this.intervals.shift()), this.lastRafMs = ee
      }
      afterAnimationFrame(ee, Pe, Ne) {
        const Me = performance.now();
        "drawn" === Pe && (this.rafDrawn++, this.count("raf"), this.drew(this.lagRaf, Me, !0));
        const qe = this.host.inGame(),
          ye = this.fallBackWatch.frame(ee, Pe, qe && !document.hidden);
        if (null !== ye && this.fallBack(ye), this.hold.set(this.holds(qe, Me)), Me - this.since >= 6e4 && this.Tx(Me), !this.drawsMids) return;
        const Ye = this.intervalMs(),
          te = this.skipWhy(qe, Ye, Pe, Me - Ne, Me);
        null === te ? (this.count("armed"), this.timer = setTimeout((() => {
          this.timer = null, this.runMid()
        }), Math.max(0, ee + Ye / 2 - Me))) : this.skip(te)
      }
      fallBack(ee) {
        this.clearTimer(),
          function(ee, Pe, Ne) {
            (0, Xe.logClientMeasurement)("mid_frames_fallback", {
              play_s: Math.round(ee.playMs / 1e3),
              median_ms: Math.round(10 * ee.medianMs) / 10,
              late_pct: Math.round(100 * ee.lateShare),
              undrawn_pct: Math.round(100 * ee.undrawnShare)
            }, {
              ...Ne,
              drew: Pe ? "yes" : "no"
            }), (0, he.C)({
              value: Pe ? "midfb_drew" : "midfb_shadow",
              playMs: ee.playMs
            })
          }(ee, this.drewMid, this.tags)
      }
      stop() {
        this.clearTimer(), this.hold.set(!1), Cq = !1, this.Tx(performance.now())
      }
      skipWhy(ee, Pe, Ne, Me, qe) {
        return ee ? document.hidden ? "hidden" : (0, wq.h)(Gq, qe) ? "projected" : Pe >= Tq && Pe <= 20 ? "paced" === Ne ? "gpu_paced" : Math.max(Me, this.midCostMs) > Pe / 2 ? (this.midCostMs = 0, "frame_cost") : null : "raf_rate" : "not_in_game"
      }
      runMid() {
        if (document.hidden) return void this.skip("hidden");
        if ((0, wq.h)(Gq, performance.now())) return void this.skip("projected");
        if (!this.parts.has("draw")) return void this.skip("refused");
        const ee = performance.now(),
          Pe = this.host.runMid(ee);
        switch (this.midCostMs = performance.now() - ee, Pe) {
          case MM._b.Drawn:
            this.midDrawn++, this.drewMid = !0, this.count("mid"), this.drew(this.lagMid, performance.now(), !1);
            break;
          case MM._b.Paced:
            this.midPaced++, this.count("midPaced");
            break;
          case MM._b.NotDrawn:
            this.skip("not_drawn");
            break;
          case MM._b.Refused:
            this.skip("refused"), this.countRefusal(ee)
        }
      }
      intervalMs() {
        return gq(this.intervals)
      }
      skip(ee) {
        var Pe;
        this.skips.set(ee, (null !== (Pe = this.skips.get(ee)) && void 0 !== Pe ? Pe : 0) + 1), null !== this.lagSamples && this.count(`skip_${ee}`)
      }
      countRefusal(ee) {
        if (null === this.lagSamples || void 0 === this.host.midRefusal || !this.parts.has("reasons")) return;
        const Pe = this.host.midRefusal(ee);
        0 === Pe && this.count("refused_unexplained");
        for (let Ne = 0; Ne < 32; Ne++) Pe & 1 << Ne && this.count(`refused_bit_${Ne}`)
      }
      count(ee) {
        var Pe;
        null !== this.lagSamples && null !== Bq && (Bq[ee] = (null !== (Pe = Bq[ee]) && void 0 !== Pe ? Pe : 0) + 1)
      }
      drew(ee, Pe, Ne) {
        const Me = Ne ? Math.min(rq.look, rq.press) : rq.look;
        Me !== 1 / 0 && ee.add(Pe - Me), rq.look = 1 / 0, Ne && (rq.press = 1 / 0)
      }
      Tx(ee) {
        var Pe, Ne;
        const Me = (ee - this.since) / 1e3;
        if (0 === this.rafDrawn || Me <= 0) return void(this.since = ee);
        const qe = this.intervalMs(),
          ye = {
            seconds: Math.round(Me),
            drawn_per_s: Math.round((this.rafDrawn + this.midDrawn) / Me * 10) / 10,
            raf_drawn: this.rafDrawn,
            mid_drawn: this.midDrawn,
            mid_paced: this.midPaced,
            raf_ms: Number.isFinite(qe) ? Math.round(10 * qe) / 10 : 0,
            input_to_draw_raf_ms: this.lagRaf.meanMs(),
            input_to_draw_raf_n: this.lagRaf.count,
            input_to_draw_mid_ms: this.lagMid.meanMs(),
            input_to_draw_mid_n: this.lagMid.count,
            fell_back: this.fellBack ? 1 : 0
          };
        for (const [Ye, te] of this.skips) ye[`skip_${Ye}`] = te;
        (0, Xe.logClientMeasurement)("mid_frames", ye, this.tags), this.since = ee, this.rafDrawn = 0, this.midDrawn = 0, this.midPaced = 0, this.skips = new Map, this.lagRaf = new Oq(null === (Pe = this.lagSamples) || void 0 === Pe ? void 0 : Pe.raf), this.lagMid = new Oq(null === (Ne = this.lagSamples) || void 0 === Ne ? void 0 : Ne.mid)
      }
    }

    function aq(ee) {
      const Pe = [...ee].sort(((ee, Pe) => ee - Pe)),
        Ne = ee => {
          var Ne;
          return 0 === Pe.length ? null : null !== (Ne = Pe[Math.min(Pe.length - 1, Math.ceil(ee * Pe.length) - 1)]) && void 0 !== Ne ? Ne : null
        };
      return {
        n: Pe.length,
        p50: Ne(.5),
        p90: Ne(.9),
        p99: Ne(.99)
      }
    }
    const bq = new Set([MM.zb.KeyDown, MM.zb.MouseMove, MM.zb.MouseDown, MM.zb.Wheel, MM.zb.TouchStart, MM.zb.TouchMove]);

    function ey(ee) {
      return (ee.shiftKey ? MM.cc.Shift : 0) | (ee.ctrlKey ? MM.cc.Ctrl : 0) | (ee.altKey ? MM.cc.Alt : 0) | (ee.metaKey ? MM.cc.Meta : 0) | ("repeat" in ee && ee.repeat ? MM.cc.Repeat : 0) | (ee.isTrusted ? 0 : MM.cc.Untrusted | function(ee) {
        try {
          const {
            editable: Pe,
            outsideView: Ne
          } = Dq(ee.target);
          return (Pe ? MM.cc.UntrustedEditable : 0) | (Ne ? MM.cc.UntrustedOutsideView : 0)
        } catch {
          return 0
        }
      }(ee))
    }

    function Py(ee) {
      return "touchOnly" !== (0, Hq.d)() && "function" === typeof ee.requestPointerLock && !(0, hq.g)(navigator.userAgent)
    }

    function Ny(ee) {
      return 0 === ee.button ? ee.altKey ? vq.k["Alt+Left Click"] : vq.k.Mouse1 : 1 === ee.button ? vq.k.Mouse2 : vq.k.Mouse3
    }

    function My(ee) {
      return 1 === ee ? 4 : 2 === ee ? 2 : 1 << ee
    }
    const qy = new Set(["AltLeft", "AltRight", "ArrowUp", "ArrowDown"]),
      yy = new Map([
        ["AltLeft", "altKey"],
        ["AltRight", "altKey"],
        ["ControlLeft", "ctrlKey"],
        ["ControlRight", "ctrlKey"],
        ["ShiftLeft", "shiftKey"],
        ["ShiftRight", "shiftKey"],
        ["MetaLeft", "metaKey"],
        ["MetaRight", "metaKey"]
      ]),
      Yy = 32768,
      ty = 1;

    function ly(ee) {
      return Math.min(Math.max(Math.round(ee), 0), 65535)
    }

    function sy(ee, Pe, Ne) {
      const Me = [],
        qe = (ee, Pe, Ne, qe) => {
          const ye = ee => {
            (0, mq.s)(ee) || Ne(ee)
          };
          ee.addEventListener(Pe, ye, qe), Me.push((() => {
            ee.removeEventListener(Pe, ye, qe)
          }))
        },
        ye = {
          capture: !0,
          passive: !0
        },
        Ye = (ee, Ne, Me, qe, ye) => (!(0, Jq.c)() || !bq.has(ee)) && (Pe(ee, Ne, Me, qe, ye), !0),
        te = () => document.pointerLockElement === ee,
        le = (0, Xq.c)(),
        se = ee => {
          ee.ctrlKey && Ne.ctrlCombosAreGames() && !(0, JM.g)(ee.target) && !(0, uq.f)(ee) && ee.preventDefault()
        },
        Qe = (ee, Me, qe) => {
          Ne.inspect(ee, Me, !1), Pe(MM.zb.KeyUp, Me, 0, 0, (0, Rq.q)(qe, ee.timeStamp)), Ne.keyReleased(Me)
        },
        xe = new Map,
        Re = (ee, Pe, Ne) => ee[Ne] || ("AltRight" === Pe || "ControlLeft" === Pe) && ee.getModifierState("AltGraph"),
        Le = new Map,
        me = () => {
          xe.clear(), Le.clear()
        },
        he = ee => {
          if (ee.isTrusted && document.hasFocus())
            for (const [Pe, Ne] of Le) Le.delete(Pe), Re(ee, Pe, Ne) || (xe.delete(Pe), Qe(ee, vq.k[Pe], ey(ee)))
        };
      ee.tabIndex = -1;
      let ue = 0,
        He = 0;
      const Xe = () => {
          const Pe = ee.getBoundingClientRect();
          ue = Pe.left, He = Pe.top
        },
        de = !Ne.canLock(),
        Ve = de && (0, hq.g)(navigator.userAgent);
      let Fe = "mouse";
      const Se = () => !te() && ("mouse" === Fe || !Ne.touchUiShown()),
        Ze = (ee, Pe, Ne) => {
          const Me = (ly(ee.clientX - ue) | ly(ee.clientY - He) << 16) >>> 0;
          Ye(MM.zb.MouseMove, MM.dc.Point, Pe, Ne, Me)
        },
        je = () => {
          Ne.viewShown() && (0, VN.X)()
        };
      let Ke = !1,
        ze = 0;
      const We = () => {
        Ke && (Ke = !1, Ne.viewShown() && (0, VN.T)())
      };
      Me.push((() => {
        clearTimeout(ze)
      })), qe(window, "keydown", (ee => {
        "Escape" === ee.key ? (0, VN.F)(!0) : ee.repeat || (0, JM.g)(ee.target) || (Ke = !0, clearTimeout(ze), ze = window.setTimeout(We, 0))
      }), ye), qe(window, "keydown", (ee => {
        We(), se(ee), he(ee);
        const Pe = vq.k[ee.code];
        if ("number" !== typeof Pe || !Ne.viewShown()) return;
        const Me = (0, JM.g)(ee.target);
        Me || !Ne.prevents(Pe) && !qy.has(ee.code) || ee.preventDefault(), ee.repeat || Ne.inspect(ee, Pe, !0), Ye(MM.zb.KeyDown, Pe, 0, 0, (0, Rq.q)(ey(ee), ee.timeStamp)) && xe.set(ee.code, Pe), Me || Ne.keyPressed(Pe)
      }), {
        capture: !1,
        passive: !1
      }), qe(window, "keyup", (ee => {
        "Escape" === ee.key && (0, VN.F)(!1), se(ee), xe.delete(ee.code), Le.delete(ee.code), he(ee);
        const Pe = vq.k[ee.code];
        "number" === typeof Pe && Qe(ee, Pe, ey(ee))
      }), {
        capture: !0,
        passive: !1
      }), qe(window, "mousemove", (ee => {
        "mouse" === Fe && Se() ? Ze(ee, ee.movementX, ee.movementY) : te() ? (fq(ee.timeStamp, !0), Ye(MM.zb.MouseMove, MM.dc.Stamped, ee.movementX, ee.movementY, (0, Rq.q)(0, ee.timeStamp))) : Ye(MM.zb.MouseMove, 0, ee.movementX, ee.movementY, 0)
      }), ye);
      let ke = 0,
        De = 0;
      const Je = [];
      let ve = 0,
        pe = !1;
      const Ae = (ee, Me) => {
          var qe;
          const ye = Me <= 2 ? null !== (qe = Je[Me]) && void 0 !== qe ? qe : Ny(ee) : void 0;
          void 0 !== ye && Ne.inspect(ee, ye, !1), Pe(MM.zb.MouseUp, Me, ee.clientX, ee.clientY, (0, Rq.q)(ey(ee), ee.timeStamp)), void 0 !== ye && Ne.keyReleased(ye)
        },
        ne = (ee, Pe, Ne) => {
          const Me = ee.isTrusted && "number" === typeof ee.buttons;
          if (Ne && (ve = Me && 0 !== (ee.buttons & My(Pe)) ? ve | 1 << Pe : ve & ~(1 << Pe)), !Me) return; - 1 === Pe && 0 !== ee.buttons && (pe = !0);
          const qe = (De | ke) & ve;
          if (0 !== qe && (-1 !== Pe || pe))
            for (let ye = 0; qe >> ye !== 0; ye++) {
              const Ne = 1 << ye;
              ye !== Pe && 0 !== (qe & Ne) && 0 === (ee.buttons & My(ye)) && (ve &= ~Ne, ke &= ~Ne, 0 !== (De & Ne) && (De &= ~Ne, Ae(ee, ye)))
            }
        };
      let Ue = !1,
        we = !1;
      qe(ee, "mousedown", (ee => {
        if ((0, Jq.c)()) return;
        he(ee), ne(ee, ee.button, !0);
        const Me = 1 << ee.button;
        if (!te() && (0, VN.P)() && (0, VN.c)() && (we = !0, !Ue)) return void(ke |= Me);
        ke &= ~Me;
        const qe = ee.button <= 2 ? Ny(ee) : void 0;
        void 0 !== qe && (Je[ee.button] = qe, Ne.inspect(ee, qe, !0)), Se() && Ze(ee, 0, 0), Pe(MM.zb.MouseDown, ee.button, ee.clientX, ee.clientY, (0, Rq.q)(ey(ee), ee.timeStamp)), De |= Me, void 0 !== qe && Ne.keyPressed(qe)
      }), ye), qe(window, "mouseup", (ee => {
        he(ee), ne(ee, ee.button, !1);
        const Pe = 1 << ee.button,
          Ne = 0 !== (ke & ~De & Pe);
        ke &= ~Pe, De &= ~Pe, Ne || Ae(ee, ee.button)
      }), ye), qe(ee, "contextmenu", (ee => {
        ee.preventDefault()
      }), {
        passive: !1
      });
      const Ee = ee => {
        (te() || (0, VN.h)() && (0, WM.E)()) && (ee.ctrlKey || le && !document.fullscreenElement) && ee.preventDefault()
      };
      qe(ee, "wheel", (ee => {
        Ee(ee), he(ee), ne(ee, -1, !1), Ye(MM.zb.Wheel, ee.deltaMode, ee.deltaX, ee.deltaY, 0)
      }), {
        capture: !0,
        passive: !1
      });
      const Te = {
          capture: !0,
          passive: !1
        },
        oe = ee => {
          ee ? window.addEventListener("wheel", Ee, Te) : window.removeEventListener("wheel", Ee, Te)
        };
      oe((0, VN.h)()), Me.push((0, VN.r)(oe)), Me.push((() => {
        oe(!1)
      }));
      const ge = new Map,
        Ge = new Set,
        re = ee => {
          const Pe = "stylus" === ee.touchType;
          for (const Ne of ge.values())
            if (!Ne.touched && (Pe || Math.abs(ee.clientX - Ne.x) <= ty && Math.abs(ee.clientY - Ne.y) <= ty)) return Ne.touched = !0, !0;
          return !1
        },
        Be = ee => 32767 & ee,
        Ce = new Set,
        fe = ee => Ne => {
          fq(Ne.timeStamp, ee === MM.zb.TouchMove);
          const Me = (0, Rq.q)(ey(Ne), Ne.timeStamp);
          ee !== MM.zb.TouchStart && ee !== MM.zb.TouchMove || ((ee, Ne) => {
            const Me = ee.touches;
            if (Me)
              for (const qe of Ce) {
                let ee = !1;
                for (let Pe = 0; Pe < Me.length && !ee; Pe++) ee = Be(Me[Pe].identifier) === qe;
                ee || (Ce.delete(qe), Pe(MM.zb.TouchCancel, qe, 0, 0, Ne))
              }
          })(Ne, Me);
          const qe = Ne.changedTouches;
          for (let Pe = 0; Pe < qe.length; Pe++) {
            const Ne = qe[Pe];
            if (ee === MM.zb.TouchStart && re(Ne) && Ge.add(Ne.identifier), Ge.has(Ne.identifier)) {
              ee !== MM.zb.TouchEnd && ee !== MM.zb.TouchCancel || Ge.delete(Ne.identifier);
              continue
            }
            const ye = Be(Ne.identifier),
              te = Ye(ee, ye, Ne.clientX - ue, Ne.clientY - He, Me);
            ee === MM.zb.TouchStart ? te && Ce.add(ye) : ee !== MM.zb.TouchMove && Ce.delete(ye)
          }
        },
        Ie = fe(MM.zb.TouchStart);
      qe(ee, "touchstart", (ee => {
        ee.preventDefault(), (0, Jq.c)() || (Ne.touchStarting(), Ie(ee))
      }), {
        passive: !1
      }), qe(ee, "touchmove", fe(MM.zb.TouchMove), ye), qe(ee, "touchend", fe(MM.zb.TouchEnd), ye), qe(ee, "touchcancel", fe(MM.zb.TouchCancel), ye);
      const ie = ee => Yy | 32767 & ee,
        Oe = (ee, Pe) => {
          Ye(ee, ie(Pe.pointerId), Pe.clientX - ue, Pe.clientY - He, (0, Rq.q)(ey(Pe), Pe.timeStamp))
        },
        ce = new nq(je);
      qe(window, "pointerdown", (Pe => {
        Fe = Pe.pointerType, "mouse" === Pe.pointerType && (Pe.target === ee ? ce.end(!1) : ce.press(Pe.target) || je())
      }), ye);
      for (const sP of ["pointerup", "pointercancel", "pointermove"]) qe(window, sP, ce.onPointer, ye);
      Me.push((() => {
        ce.end(!1)
      })), qe(ee, "pointerdown", (ee => {
        "pen" === ee.pointerType && 0 === ee.button && (0, VN.h)() && (0, WM.E)() && (ee.preventDefault(), (0, Jq.c)() || (ge.set(ee.pointerId, {
          x: ee.clientX,
          y: ee.clientY,
          touched: !1
        }), Ne.touchStarting(), Oe(MM.zb.TouchStart, ee)))
      }), {
        passive: !1
      }), qe(window, "pointermove", (ee => {
        Fe = (ee => Ve && "touch" === ee.pointerType && 0 === ee.buttons)(ee) ? "mouse" : ee.pointerType, ge.has(ee.pointerId) && Oe(MM.zb.TouchMove, ee), "mouse" !== Fe && Se() && Ze(ee, 0, 0)
      }), ye);
      const ae = ee => Pe => {
        ge.delete(Pe.pointerId) && Oe(ee, Pe)
      };
      qe(window, "pointerup", ae(MM.zb.TouchEnd), ye), qe(window, "pointercancel", ae(MM.zb.TouchCancel), ye);
      let be = 0,
        eP = !1;
      const PP = () => {
          be = 0, eP && Ne.coverHeld() || (Xe(), Ne.resized())
        },
        NP = () => {
          if (eP && Ne.coverHeld()) return;
          const ee = Ne.sizeCanvas();
          null !== ee && (eP = !0, Pe(MM.zb.Resize, 0, ee.cssWidth, ee.cssHeight, (0, Rq.k)(ee.renderScale))), Xe(), Ne.resized(), 0 === be && (be = requestAnimationFrame(PP))
        };
      qe(window, "resize", NP, ye), Me.push(Ne.watchRenderScale(NP)), Me.push((() => {
        cancelAnimationFrame(be)
      })), qe(window, "focus", (ee => {
        ee.isTrusted && (Pe(MM.zb.Focus, 0, 0, 0, 0), Ne.viewShown() && (0, VN.X)())
      }), {
        passive: !0
      });
      const MP = () => {
          (0, VN.F)(!1), ce.end(!1), ke = 0
        },
        qP = () => {
          Ce.clear(), ge.clear(), Ge.clear()
        };
      let yP = 0,
        YP = 0;
      qe(window, "blur", (Me => {
        MP(), (0, VN.e)();
        for (const ee of xe.keys()) {
          const Pe = yy.get(ee);
          void 0 !== Pe && Le.set(ee, Pe)
        }
        Me.isTrusted && ((ee => {
          for (const [Ne, Me] of ge) Pe(MM.zb.TouchCancel, ie(Ne), Me.x, Me.y, (0, Rq.q)(0, ee));
          ge.clear()
        })(Me.timeStamp), Pe(MM.zb.Blur, MM.p.KeepTouches, 0, 0, 0)), le && Me.isTrusted && (Wq((() => (0, WM.E)() && Ne.viewShown()), (() => {
          ee.focus({
            preventScroll: !0
          })
        })), clearTimeout(YP), YP = window.setTimeout((() => {
          if (!document.hasFocus()) {
            for (const ee of xe.values()) Qe(Me, ee, 0);
            me()
          }
        }), Sq)), clearTimeout(yP), yP = window.setTimeout((() => {
          document.activeElement instanceof HTMLIFrameElement && (0, WM.E)() && Ne.viewShown() && ee.focus({
            preventScroll: !0
          })
        }), 0)
      }), {
        passive: !0
      }), Me.push((() => {
        clearTimeout(yP), clearTimeout(YP), clearTimeout(Zq)
      })), qe(window, "mousedown", (Pe => {
        le && Pe.isTrusted && !document.hasFocus() && (0, WM.E)() && Ne.viewShown() && (window.focus(), ee.focus({
          preventScroll: !0
        }))
      }), ye), qe(document, "visibilitychange", (() => {
        document.hidden ? (Pe(MM.zb.Blur, 0, 0, 0, 0), qP()) : document.hasFocus() && Pe(MM.zb.Focus, 0, 0, 0, 0)
      }), {
        passive: !0
      }), Me.push((0, Jq.f)((() => {
        MP(), Pe(MM.zb.Blur, MM.p.Release, 0, 0, 0), Ne.keysReleased(), me(), De = 0, qP(), Pe(MM.zb.Joystick, 0, 0, 0, 0), document.hasFocus() && Pe(MM.zb.Focus, 0, 0, 0, 0)
      })));
      const tP = () => de && !(0, VN.h)() ? MM.Dc.Lockless : MM.Dc.Released,
        lP = ee => {
          te() && (Ue = !1, we = !1), Pe(MM.zb.PointerLock, te() ? MM.Dc.Locked : tP(), 0, 0, 0), (0, VN.M)(te(), null === ee || void 0 === ee ? void 0 : ee.timeStamp)
        };
      return qe(document, "pointerlockchange", lP, {
        passive: !0
      }), qe(document, "pointerlockerror", (() => {
        Ue ||= we, we = !1, (0, VN.q)()
      }), {
        passive: !0
      }), de && Me.push((0, VN.r)((() => {
        Pe(MM.zb.PointerLock, tP(), 0, 0, 0)
      }))), NP(), Pe(document.hasFocus() ? MM.zb.Focus : MM.zb.Blur, 0, 0, 0, 0), lP(), () => {
        for (const ee of Me.splice(0)) ee()
      }
    }
    var Qy = Ne(6151),
      xy = Ne(6943),
      Ry = Ne(38817),
      Ly = Ne(55);
    const my = new Map(vq.d.map(((ee, Pe) => [ee, Pe]))),
      hy = ["jump", "primary-fire", "alt-fire"],
      uy = ["primary-fire", "alt-fire"];

    function Hy(ee) {
      return `${Ly.d}${ee}`
    }
    const Xy = ["forward", "backward", "left", "right", "sprint", "jump"];

    function dy(ee) {
      const Pe = [];
      for (const Ne of ee) {
        const ee = "string" === typeof Ne ? vq.k[Ne] : void 0;
        "number" === typeof ee && Pe.push(ee)
      }
      return Pe
    }
    class Vy {
      constructor() {
        this.keys = new Map, this.preventKeys = new Set, this.movementKeys = new Set, this.checkedDown = new Set, this.checkedUp = new Set;
        for (const [ee, Pe] of Object.entries(vq.e)) this.keys.set(ee, Pe);
        this.updateKeySets()
      }
      prevents(ee) {
        return this.preventKeys.has(ee)
      }
      moves(ee) {
        return this.movementKeys.has(ee)
      }
      checks(ee, Pe) {
        return (Pe ? this.checkedDown : this.checkedUp).has(ee)
      }
      sync(ee, Pe) {
        for (const [Ne, Me] of this.keys) {
          const qe = ee(Hy(Ne)),
            ye = Array.isArray(qe) ? dy(qe) : vq.e[Ne];
          (ye.length !== Me.length || ye.some(((ee, Pe) => ee !== Me[Pe]))) && this.bind(Ne, ye, Pe)
        }
      }
      bind(ee, Pe, Ne) {
        const Me = my.get(ee);
        if (void 0 !== Me) {
          Ne(MM.zb.Binding, 0, 0, 0, Me | MM.m.Clear << 8);
          for (const ye of [...Pe, ...null !== (qe = vq.g[ee]) && void 0 !== qe ? qe : []]) {
            var qe;
            Ne(MM.zb.Binding, ye, 0, 0, Me | MM.m.Add << 8)
          }
          this.keys.set(ee, Pe), this.updateKeySets()
        }
      }
      updateKeySets() {
        this.preventKeys.clear();
        for (const Me of vq.m)
          for (const Pe of null !== (ee = this.keys.get(vq.d[Me])) && void 0 !== ee ? ee : []) {
            var ee;
            this.preventKeys.add(Pe)
          }
        this.movementKeys.clear();
        for (const Me of Xy)
          for (const ee of null !== (Pe = this.keys.get(Me)) && void 0 !== Pe ? Pe : []) {
            var Pe;
            this.movementKeys.add(ee)
          }
        for (const [Me, qe] of [
            [this.checkedDown, hy],
            [this.checkedUp, uy]
          ]) {
          Me.clear();
          for (const ee of qe)
            for (const Pe of null !== (Ne = this.keys.get(ee)) && void 0 !== Ne ? Ne : []) {
              var Ne;
              Me.add(Pe)
            }
        }
      }
    }
    var Fy = Ne(7855),
      Sy = Ne(41968);
    const Zy = "[bloxd-wasm-client]";
    let jy = null;

    function Ky(ee, Pe) {
      jy && Pe.writePendingInput() && jy.push(function(ee, Pe) {
        let Ne = "";
        for (const Me of Pe) Ne += Me.toString(16).padStart(2, "0");
        return Ne ? `${ee} ${Ne}` : String(ee)
      }(ee, Pe.rings.input.written()))
    }
    const zy = [];

    function Wy(ee, Pe, Ne, Me) {
      ee === MM.Z.InputAction && Me === MM.rb && zy.push(Pe.getUint32(Ne, !0))
    }
    var ky = Ne(43936),
      Dy = Ne(41400);
    const Jy = 6e4,
      vy = 3e5;
    var py = Ne(6647);
    var Ay = Ne(41530),
      ny = Ne(43938),
      Uy = Ne(6);

    function wy(ee, Pe) {
      const Ne = Uy.sb.encode(Pe);
      ! function(ee, Pe) {
        let Ne = Pe >= 0 ? 2 * Pe : 2 * -Pe - 1;
        for (; Ne >= 128;) ee.push(Ne % 128 | 128), Ne = Math.floor(Ne / 128);
        ee.push(Ne)
      }(ee, Ne.length);
      for (const Me of Ne) ee.push(Me)
    }
    let Ey, Ty, oy;
    (() => {
      const ee = [0, "w", "e", "resolv", "then", "postCo", "okies", "length", 1, 33554432, 2, 67108864, 3, 241, 97, 114, "f", 8, 16, "b", 168, "fMX1vK", 512, 150, "012345", "c", void 0, 4, 15, 116, 148, 130, "a", 165, 6, 7, "d", 22, 1023, 228, 63, 128, 12, 44, 255, 32, 5, 24, 18, 10, 19, 64, 65535, 83, 119, null, 200, "g", 157, 139, "Block ", "image "];

      function Pe() {}
      const Me = (ee[0], Uy[ee[1]])("aGFyZHdhcmVDb25jdXJyZW5jeQ=="),
        qe = (ee[0], Uy[ee[1]])("QkFCWUxPTg=="),
        ye = (ee[0], Uy[ee[1]])("QW5kZXNpdGU="),
        Ye = (ee[0], Uy[ee[1]])("U21vb3RoIEdyYW5pdGU="),
        te = (ee[0], Uy[ee[1]])("RGlvcml0ZQ=="),
        le = async (Pe, Me, qe, ye) => {
          const [{
            clientSideServerUrls: Ye
          }, {
            HttpPayloadType: te,
            ["postJsonWithMetricsCookiesAndCustomRespons" + ee[2]]: le
          }] = await Promise.all([Promise[ee[3] + ee[2]]()[ee[4]]((() => Ne(1541))), Promise[ee[3] + ee[2]]()[ee[4]]((() => Ne(1464)))]), se = Ye.getHttpUrlFromWebSocketUrl(Pe.endpoint), Qe = Pe[ee[5] + ee[6]] === ee[55] ? ee[26] : await Pe[ee[5] + ee[6]]();
          await le("" + se + Me, qe, {
            retries: ye
          }, te.blob, Qe)
        };
      Ey = async (Ne, Me) => {
        "AHAazz" in Pe && function(...Pe) {
          function Ne(...Pe) {
            return Pe[ee[7]] = ee[8], Pe[ee[0]][ee[8]] * ee[11] + (Pe[ee[0]][ee[0]] < ee[0] ? ee[9] | Pe[ee[0]][ee[0]] : Pe[ee[0]][ee[0]])
          }

          function Me(...Pe) {
            switch (Pe[ee[7]] = ee[8], ((Pe[ee[0]] & ee[9]) !== ee[0]) * ee[8] + (Pe[ee[0]] < ee[0]) * ee[10]) {
              case ee[0]:
                return [Pe[ee[0]] % ee[9], Math.trunc(Pe[ee[0]] / ee[11])];
              case ee[8]:
                return [Pe[ee[0]] % ee[9] - ee[9], Math.trunc(Pe[ee[0]] / ee[11]) + ee[8]];
              case ee[10]:
                return [((Pe[ee[0]] + ee[9]) % ee[9] + ee[9]) % ee[9], Math.round(Pe[ee[0]] / ee[11])];
              case ee[12]:
                return [Pe[ee[0]] % ee[9], Math.trunc(Pe[ee[0]] / ee[11])]
            }
          }
          Pe[ee[7]] = ee[0], Qe(Pe[ee[13]] = Ne([ee[10], ee[27]]), Pe[ee[8]] = Ne([ee[8], ee[10]]), Pe[ee[10]] = Pe[ee[13]] + Pe[ee[8]], Pe[-ee[14]] = Pe[ee[10]] - Pe[ee[8]], Pe[ee[15]] = Pe[-ee[14]] * ee[10], Pe[ee[16]] = Pe[ee[15]] / ee[10], console.log(Me(Pe[ee[10]])), console.log(Me(Pe[-ee[14]])), console.log(Me(Pe[ee[15]])), console.log(Me(Pe[ee[16]])))
        }();
        const ye = function(ee, Pe, Ne, Me) {
          const qe = [];
          wy(qe, ee), wy(qe, Pe), wy(qe, Ne);
          for (const ye of Me) qe.push(ye);
          return qe
        }(Ne.game, Ne.lobby, Ne.sessionId, Me);
        try {
          function Ye(...Pe) {
            Qe(Pe[ee[7]] = ee[0], Pe[ee[54]] = function(...Pe) {
              function Ne(...Pe) {
                return Pe[ee[7]] = ee[10], te(ye(le(Pe[ee[0]]), le(Pe[ee[8]])))
              }

              function Me(...Pe) {
                return Pe[ee[7]] = ee[12],
                  function(...Pe) {
                    var Ne, Me, qe, ye;
                    for (Qe(Pe[ee[7]] = ee[10], Pe[-ee[35]] = Pe[ee[8]].length, Pe[ee[12]] = Array()), Pe[ee[27]] = Array(Math.ceil(Pe[ee[0]].length / ee[10])), Ne = ee[0]; Ne < Pe[ee[27]].length; Ne++) Pe[ee[27]][Ne] = Pe[ee[0]].charCodeAt(Ne * ee[10]) << ee[17] | Pe[ee[0]].charCodeAt(Ne * ee[10] + ee[8]);
                    for (; Pe[ee[27]].length > ee[0];) {
                      for (Qe(ye = Array(), qe = ee[0]), Ne = ee[0]; Ne < Pe[ee[27]].length; Ne++) Qe(qe = (qe << ee[18]) + Pe[ee[27]][Ne], Me = Math.floor(qe / Pe[-ee[35]]), qe -= Me * Pe[-ee[35]]), (ye.length > ee[0] || Me > ee[0]) && (ye[ye.length] = Me);
                      Qe(Pe[ee[12]][Pe[ee[12]].length] = qe, Pe[ee[27]] = ye)
                    }
                    for (Pe[ee[36]] = "", Ne = Pe[ee[12]].length - ee[8]; Ne >= ee[0]; Ne--) Pe[ee[36]] += Pe[ee[8]].charAt(Pe[ee[12]][Ne]);
                    for (Pe[ee[2]] = Math.ceil(Pe[ee[0]].length * ee[17] / (Math.log(Pe[ee[8]].length) / Math.log(ee[10]))), Ne = Pe[ee[36]].length; Ne < Pe[ee[2]]; Ne++) Pe[ee[36]] = Pe[ee[8]][ee[0]] + Pe[ee[36]];
                    return Pe[ee[36]]
                  }(ye(le(Pe[ee[0]]), le(Pe[ee[8]])), Pe[ee[10]])
              }

              function ye(...Pe) {
                Qe(Pe[ee[7]] = ee[10], Pe[ee[10]] = se(Pe[ee[0]])), Pe[ee[10]].length > ee[18] && (Pe[ee[10]] = Ve(Pe[ee[10]], Pe[ee[0]].length * ee[17]));
                var Ne = Array(ee[18]),
                  Me = Array(ee[18]);
                for (Pe[ee[19]] = ee[0]; Pe[ee[19]] < ee[18]; Pe[ee[19]]++) Qe(Ne[Pe[ee[19]]] = 909522486 ^ Pe[ee[10]][Pe[ee[19]]], Me[Pe[ee[19]]] = 1549556828 ^ Pe[ee[10]][Pe[ee[19]]]);
                return Pe[-ee[20]] = Ve(Ne.concat(se(Pe[ee[8]])), ee[22] + Pe[ee[8]].length * ee[17]), xe(Ve(Me.concat(Pe[-ee[20]]), function(...Pe) {
                  if (Pe[ee[7]] = ee[12], Pe[ee[0]] === ee[21]) return Pe[ee[8]] + Pe[ee[10]]
                }(ee[21], ee[22], 256)))
              }

              function Ye(...Ne) {
                Ne[ee[7]] = ee[8];
                try {
                  Pe[ee[23]]
                } catch (qe) {
                  Pe[ee[23]] = ee[0]
                }
                for (Qe(Ne[ee[8]] = Pe[ee[23]] ? ee[24] + "6789ABCDEF" : ee[24] + "6789abcdef", Ne[ee[19]] = "", Ne[ee[25]] = ee[26]), Ne[ee[10]] = ee[0]; Ne[ee[10]] < Ne[ee[0]].length; Ne[ee[10]]++) Qe(Ne[ee[25]] = Ne[ee[0]].charCodeAt(Ne[ee[10]]), Ne[ee[19]] += Ne[ee[8]].charAt(Ne[ee[25]] >>> ee[27] & ee[28]) + Ne[ee[8]].charAt(Ne[ee[25]] & ee[28]));
                return Ne[ee[19]]
              }

              function te(...Ne) {
                Ne[ee[7]] = ee[8];
                try {
                  Pe[ee[25]]
                } catch (qe) {
                  Pe[ee[25]] = ""
                }
                for (Qe(Ne[ee[32]] = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", Ne[ee[10]] = "", Ne[-ee[30]] = Ne[ee[0]].length), Ne[ee[29]] = ee[0]; Ne[ee[29]] < Ne[-ee[30]]; Ne[ee[29]] += ee[12])
                  for (Ne[-ee[33]] = Ne[ee[0]].charCodeAt(Ne[ee[29]]) << ee[18] | (Ne[ee[29]] + ee[8] < Ne[-ee[30]] ? Ne[ee[0]].charCodeAt(Ne[ee[29]] + ee[8]) << ee[17] : ee[0]) | (Ne[ee[29]] + ee[10] < Ne[-ee[30]] ? Ne[ee[0]].charCodeAt(Ne[ee[29]] + ee[10]) : ee[0]), Ne[-ee[31]] = ee[0]; Ne[-ee[31]] < ee[27]; Ne[-ee[31]]++) Ne[ee[29]] * ee[17] + Ne[-ee[31]] * ee[34] > Ne[ee[0]].length * ee[17] ? Ne[ee[10]] += Pe[ee[25]] : Ne[ee[10]] += Ne[ee[32]].charAt(Ne[-ee[33]] >>> ee[34] * (ee[12] - Ne[-ee[31]]) & ee[40]);
                return Ne[ee[10]]
              }

              function le(...Pe) {
                var Ne, Me;
                for (Qe(Pe[ee[7]] = ee[8], Pe[-ee[39]] = "", Pe[-ee[37]] = -ee[8]); ++Pe[-ee[37]] < Pe[ee[0]].length;) Qe(Ne = Pe[ee[0]].charCodeAt(Pe[-ee[37]]), Me = Pe[-ee[37]] + ee[8] < Pe[ee[0]].length ? Pe[ee[0]].charCodeAt(Pe[-ee[37]] + ee[8]) : ee[0]), 55296 <= Ne && Ne <= 56319 && 56320 <= Me && Me <= 57343 && Qe(Ne = 65536 + ((Ne & ee[38]) << ee[49]) + (Me & ee[38]), Pe[-ee[37]]++), Ne <= 127 ? Pe[-ee[39]] += String.fromCharCode(Ne) : Ne <= 2047 ? Pe[-ee[39]] += String.fromCharCode(192 | Ne >>> ee[34] & 31, ee[41] | Ne & ee[40]) : Ne <= ee[52] ? Pe[-ee[39]] += String.fromCharCode(224 | Ne >>> ee[42] & ee[28], ee[41] | Ne >>> ee[34] & ee[40], ee[41] | Ne & ee[40]) : Ne <= 2097151 && (Pe[-ee[39]] += String.fromCharCode(240 | Ne >>> ee[48] & ee[35], ee[41] | Ne >>> ee[42] & ee[40], ee[41] | Ne >>> ee[34] & ee[40], ee[41] | Ne & ee[40]));
                return Pe[-ee[39]]
              }

              function se(...Pe) {
                for (Qe(Pe[ee[7]] = ee[8], Pe[ee[8]] = Array(Pe[ee[0]].length >> ee[10])), Pe[ee[10]] = ee[0]; Pe[ee[10]] < Pe[ee[8]].length; Pe[ee[10]]++) Pe[ee[8]][Pe[ee[10]]] = ee[0];
                for (Pe[ee[10]] = ee[0]; Pe[ee[10]] < Pe[ee[0]].length * ee[17]; Pe[ee[10]] += ee[17]) Pe[ee[8]][Pe[ee[10]] >> ee[46]] |= (Pe[ee[0]].charCodeAt(Pe[ee[10]] / ee[17]) & ee[44]) << ee[47] - Pe[ee[10]] % ee[45];
                return Pe[ee[8]]
              }

              function xe(...Pe) {
                for (Qe(Pe[ee[7]] = ee[8], Pe[ee[8]] = ""), Pe[ee[10]] = ee[0]; Pe[ee[10]] < Pe[ee[0]].length * ee[45]; Pe[ee[10]] += ee[17]) Pe[ee[8]] += String.fromCharCode(Pe[ee[0]][Pe[ee[10]] >> ee[46]] >>> ee[47] - Pe[ee[10]] % ee[45] & ee[44]);
                return Pe[ee[8]]
              }

              function Re(...Pe) {
                return Pe[ee[7]] = ee[10], Pe[ee[0]] >>> Pe[ee[8]] | Pe[ee[0]] << ee[45] - Pe[ee[8]]
              }

              function Le(...Pe) {
                return Pe[ee[7]] = ee[10], Pe[ee[0]] >>> Pe[ee[8]]
              }

              function me(...Pe) {
                return Pe[ee[7]] = ee[12], Pe[ee[0]] & Pe[ee[8]] ^ ~Pe[ee[0]] & Pe[ee[10]]
              }

              function he(...Pe) {
                return Pe[ee[7]] = ee[12], Pe[ee[0]] & Pe[ee[8]] ^ Pe[ee[0]] & Pe[ee[10]] ^ Pe[ee[8]] & Pe[ee[10]]
              }

              function ue(...Pe) {
                return Pe[ee[7]] = ee[8], Re(Pe[ee[0]], ee[10]) ^ Re(Pe[ee[0]], 13) ^ Re(Pe[ee[0]], ee[37])
              }

              function He(...Pe) {
                return Pe[ee[7]] = ee[8], Re(Pe[ee[0]], ee[34]) ^ Re(Pe[ee[0]], 11) ^ Re(Pe[ee[0]], 25)
              }

              function Xe(...Pe) {
                return Pe[ee[7]] = ee[8], Re(Pe[ee[0]], ee[35]) ^ Re(Pe[ee[0]], ee[48]) ^ Le(Pe[ee[0]], ee[12])
              }

              function de(...Pe) {
                return Pe[ee[7]] = ee[8], Re(Pe[ee[0]], 17) ^ Re(Pe[ee[0]], ee[50]) ^ Le(Pe[ee[0]], ee[49])
              }

              function Ve(...Ne) {
                var Me, qe, ye, Ye, te, le, se, xe, Re, Le, Ve, Se;
                for (Qe(Ne[ee[7]] = ee[10], Ne[ee[10]] = new Array(1779033703, -1150833019, 1013904242, -1521486534, 1359893119, -1694144372, 528734635, 1541459225), Ne[ee[12]] = new Array(ee[51])), Qe(Ne[ee[0]][Ne[ee[8]] >> ee[46]] |= ee[41] << ee[47] - Ne[ee[8]] % ee[45], Ne[ee[0]][(Ne[ee[8]] + ee[51] >> 9 << ee[27]) + ee[28]] = Ne[ee[8]]), Re = ee[0]; Re < Ne[ee[0]].length; Re += ee[18]) {
                  for (Qe(Me = Ne[ee[10]][ee[0]], qe = Ne[ee[10]][ee[8]], ye = Ne[ee[10]][ee[10]], Ye = Ne[ee[10]][ee[12]], te = Ne[ee[10]][ee[27]], le = Ne[ee[10]][ee[46]], se = Ne[ee[10]][ee[34]], xe = Ne[ee[10]][ee[35]]), Le = ee[0]; Le < ee[51]; Le++) Qe(Le < ee[18] ? Ne[ee[12]][Le] = Ne[ee[0]][Le + Re] : Ne[ee[12]][Le] = Fe(Fe(Fe(de(Ne[ee[12]][Le - ee[10]]), Ne[ee[12]][Le - ee[35]]), Xe(Ne[ee[12]][Le - ee[28]])), Ne[ee[12]][Le - ee[18]]), Ve = Fe(Fe(Fe(Fe(xe, He(te)), me(te, le, se)), Pe[ee[34]][Le]), Ne[ee[12]][Le]), Se = Fe(ue(Me), he(Me, qe, ye)), xe = se, se = le, le = te, te = Fe(Ye, Ve), Ye = ye, ye = qe, qe = Me, Me = Fe(Ve, Se));
                  Qe(Ne[ee[10]][ee[0]] = Fe(Me, Ne[ee[10]][ee[0]]), Ne[ee[10]][ee[8]] = Fe(qe, Ne[ee[10]][ee[8]]), Ne[ee[10]][ee[10]] = Fe(ye, Ne[ee[10]][ee[10]]), Ne[ee[10]][ee[12]] = Fe(Ye, Ne[ee[10]][ee[12]]), Ne[ee[10]][ee[27]] = Fe(te, Ne[ee[10]][ee[27]]), Ne[ee[10]][ee[46]] = Fe(le, Ne[ee[10]][ee[46]]), Ne[ee[10]][ee[34]] = Fe(se, Ne[ee[10]][ee[34]]), Ne[ee[10]][ee[35]] = Fe(xe, Ne[ee[10]][ee[35]]))
                }
                return Ne[ee[10]]
              }

              function Fe(...Pe) {
                return Qe(Pe[ee[7]] = ee[10], Pe[ee[53]] = (Pe[ee[0]] & ee[52]) + (Pe[ee[8]] & ee[52]), Pe[ee[12]] = (Pe[ee[0]] >> ee[18]) + (Pe[ee[8]] >> ee[18]) + (Pe[ee[53]] >> ee[18])), Pe[ee[12]] << ee[18] | Pe[ee[53]] & ee[52]
              }
              return Qe(Pe[ee[7]] = ee[0], Pe[ee[23]] = ee[0], Pe[ee[25]] = ""), Pe[ee[34]] = new Array(1116352408, 1899447441, -1245643825, -373957723, 961987163, 1508970993, -1841331548, -1424204075, -670586216, 310598401, 607225278, 1426881987, 1925078388, -2132889090, -1680079193, -1046744716, -459576895, -272742522, 264347078, 604807628, 770255983, 1249150122, 1555081692, 1996064986, -1740746414, -1473132947, -1341970488, -1084653625, -958395405, -710438585, 113926993, 338241895, 666307205, 773529912, 1294757372, 1396182291, 1695183700, 1986661051, -2117940946, -1838011259, -1564481375, -1474664885, -1035236496, -949202525, -778901479, -694614492, -200395387, 275423344, 430227734, 506948616, 659060556, 883997877, 958139571, 1322822218, 1537002063, 1747873779, 1955562222, 2024104815, -2067236844, -1933114872, -1866530822, -1538233109, -1090935817, -965641998), {
                hex: function(...Pe) {
                  return Pe[ee[7]] = ee[8], Ye(function(...Pe) {
                    return Pe[ee[7]] = ee[8], xe(Ve(se(Pe[ee[0]]), Pe[ee[0]].length * ee[17]))
                  }(le(Pe[ee[0]])))
                },
                b64: Ne,
                any: Me,
                hex_hmac: function(...Pe) {
                  return Pe[ee[7]] = ee[10], Ye(ye(le(Pe[ee[0]]), le(Pe[ee[8]])))
                },
                b64_hmac: Ne,
                any_hmac: Me
              }
            }(), console.log(Pe[ee[54]]))
          }
          "ce0kkK" + ee[19] in Pe && Ye(), await le(Ne, "/persisted/keep-alive", {
            type: "Jx",
            data: ye
          }, ee[12])
        } catch (te) {
          function xe(...Pe) {
            Pe[ee[7]] = ee[0]
          }
          "q45teI" in Pe && xe(), console.warn(te)
        }
      };
      const se = (...Ne) => (Ne[ee[7]] = ee[10], "H8Telh" in Pe && function(...Pe) {
        Qe(Pe[ee[7]] = ee[0], Pe[ee[19]] = function(...Pe) {
          for (Qe(Pe[ee[7]] = ee[8], Pe[ee[8]] = Pe[ee[0]].length, Pe[ee[10]] = [], Pe[ee[12]] = ee[0]), Pe[ee[27]] = ee[0]; Pe[ee[27]] < Pe[ee[8]]; Pe[ee[27]]++) Pe[ee[10]].push(Pe[ee[27]] !== ee[0] && Pe[ee[0]][Pe[ee[27]]] > Pe[ee[0]][Pe[ee[27]] - ee[8]] ? Pe[ee[10]][Pe[ee[27]] - ee[8]] + ee[8] : ee[8]);
          for (Pe[ee[33]] = Pe[ee[8]] - ee[8]; Pe[ee[33]] >= ee[0]; Pe[ee[33]]--) Pe[ee[33]] !== Pe[ee[8]] - ee[8] && Pe[ee[0]][Pe[ee[33]]] > Pe[ee[0]][Pe[ee[33]] + ee[8]] && (Pe[ee[10]][Pe[ee[33]]] = Math.max(Pe[ee[10]][Pe[ee[33]]], Pe[ee[10]][Pe[ee[33]] + ee[8]] + ee[8])), Pe[ee[12]] += Pe[ee[10]][Pe[ee[33]]];
          return Pe[ee[12]]
        }, console.log(Pe[ee[19]]))
      }(), Object.getOwnPropertyDescriptor(Ne[ee[0]], Ne[ee[8]]));

      function Qe() {
        Qe = function() {}
      }
      Ty = (...Ne) => {
        if (Ne[ee[7]] = ee[0], "KgCCZJ7" in Pe && function(...Pe) {
            Qe(Pe[ee[7]] = ee[0], Pe[-ee[56]] = function(...Pe) {
              for (Qe(Pe[ee[7]] = ee[8], Pe[-ee[48]] = Pe[ee[0]].length, Pe[ee[19]] = [], Pe[ee[12]] = ee[0]), Pe[ee[36]] = ee[0]; Pe[ee[36]] < Pe[-ee[48]]; Pe[ee[36]]++) Pe[ee[19]].push(Pe[ee[36]] !== ee[0] && Pe[ee[0]][Pe[ee[36]]] > Pe[ee[0]][Pe[ee[36]] - ee[8]] ? Pe[ee[19]][Pe[ee[36]] - ee[8]] + ee[8] : ee[8]);
              for (Pe[ee[2]] = Pe[-ee[48]] - ee[8]; Pe[ee[2]] >= ee[0]; Pe[ee[2]]--) Pe[ee[2]] !== Pe[-ee[48]] - ee[8] && Pe[ee[0]][Pe[ee[2]]] > Pe[ee[0]][Pe[ee[2]] + ee[8]] && (Pe[ee[19]][Pe[ee[2]]] = Math.max(Pe[ee[19]][Pe[ee[2]]], Pe[ee[19]][Pe[ee[2]] + ee[8]] + ee[8])), Pe[ee[12]] += Pe[ee[19]][Pe[ee[2]]];
              return Pe[ee[12]]
            }, console.log(Pe[-ee[56]]))
          }(), (ee[0], Uy.L)(), se(navigator, Me) !== ee[26]) return ye;
        if (se(window, qe) === ee[26]) {
          function le(...Pe) {
            Qe(Pe[ee[7]] = ee[0], Pe[ee[19]] = function(...Pe) {
              for (Qe(Pe[ee[7]] = ee[8], Pe[ee[59]] = ee[0], Pe[ee[10]] = {}, Pe[ee[25]] = ee[0], Pe[-ee[58]] = ee[0], Pe[ee[2]] = ee[0], Pe[ee[34]] = Pe[ee[0]].length), Pe[ee[57]] = ee[0]; Pe[ee[57]] < Pe[ee[34]]; Pe[ee[57]]++) {
                for (Qe(Pe[ee[10]] = {}, Pe[ee[25]] = ee[0], Pe[-ee[58]] = ee[8]), Pe[-ee[59]] = Pe[ee[57]] + ee[8]; Pe[-ee[59]] < Pe[ee[34]]; Pe[-ee[59]]++) Pe[ee[0]][Pe[ee[57]]].x !== Pe[ee[0]][Pe[-ee[59]]].x || Pe[ee[0]][Pe[ee[57]]].y !== Pe[ee[0]][Pe[-ee[59]]].y ? (Pe[ee[0]][Pe[ee[57]]].y === Pe[ee[0]][Pe[-ee[59]]].y ? Pe[ee[2]] = Number.MAX_SAFE_INTEGER : Pe[ee[2]] = (Pe[ee[0]][Pe[ee[57]]].x - Pe[ee[0]][Pe[-ee[59]]].x) / (Pe[ee[0]][Pe[ee[57]]].y - Pe[ee[0]][Pe[-ee[59]]].y), Pe[ee[10]][Pe[ee[2]]] || (Pe[ee[10]][Pe[ee[2]]] = ee[0]), Qe(Pe[ee[10]][Pe[ee[2]]]++, Pe[ee[25]] = Math.max(Pe[ee[25]], Pe[ee[10]][Pe[ee[2]]]))) : Pe[-ee[58]]++;
                Qe(Pe[ee[25]] += Pe[-ee[58]], Pe[ee[59]] = Math.max(Pe[ee[59]], Pe[ee[25]]))
              }
              return Pe[ee[59]]
            }, console.log(Pe[ee[19]]))
          }
          return "uOyPG6O" in Pe && le(), Ye
        }
        return te
      }, oy = async Pe => {
        try {
          const Me = Ty(),
            {
              retryTransientHttpFailures: qe
            } = await Promise[ee[3] + ee[2]]()[ee[4]]((() => Ne(2427)));
          await qe(ee[60] + ee[61] + "post", (() => le(Pe, "/images/" + Me + ".png", {
            block: Me
          }, ee[0])), 8e3)
        } catch (Me) {
          console.error(ee[60] + ee[61] + "post failed:", Me)
        }
      }
    })();
    var gy = Ne(43860);
    const Gy = 1e3 * gy.b.seatReservationSeconds - 3e3;
    class ry {
      constructor(ee) {
        var Pe, Ne, Me, qe;
        let ye = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.seat = void 0, this.follow = void 0, this.wallNow = void 0, this.monoNow = void 0, this.wallAt = void 0, this.monoAt = void 0, this.sleep = void 0, this.answeredAt = null, this.posts = 0, this.refusals = 0, this.request = "pending", this.use = "unused", this.wallNow = null !== (Pe = ye.wallNow) && void 0 !== Pe ? Pe : Date.now, this.monoNow = null !== (Ne = ye.monoNow) && void 0 !== Ne ? Ne : () => performance.now(), this.wallAt = this.wallNow(), this.monoAt = this.monoNow(), this.sleep = null !== (Me = ye.sleep) && void 0 !== Me ? Me : QN.b, this.follow = new sN.b(ye.signal);
        const Ye = null !== (qe = ye.fetch) && void 0 !== qe ? qe : fetch;
        this.seat = (0, EM.k)(ee.endpoint, ee.roomName, ee.joinOptions, {
          sleep: this.sleep,
          signal: this.follow.signal,
          fetch: (ee, Pe) => (this.posts++, this.wallAt = this.wallNow(), this.monoAt = this.monoNow(), Ye(ee, Pe)),
          onRefusal: () => {
            this.refusals++
          }
        }), this.seat.then((() => {
          this.follow.unfollow(), this.request = "answered", this.answeredAt = {
            wall: this.wallNow(),
            mono: this.monoNow()
          }
        }), (() => {
          this.follow.unfollow(), this.request = "failed"
        }))
      }
      rematched() {
        "unused" === this.use && (this.use = "rematched"), this.abort()
      }
      async take(ee) {
        if ("rematched" === this.use) return;
        (0, sN.u)(ee);
        const Pe = "pending" !== this.request,
          Ne = () => {
            this.abort((0, sN.f)(ee))
          };
        let Me;
        null === ee || void 0 === ee || ee.addEventListener("abort", Ne, {
          once: !0
        });
        try {
          Me = await this.seat
        } catch (qe) {
          if ((0, sN.u)(ee), !Pe) throw qe;
          return void(this.use = "lost")
        } finally {
          null === ee || void 0 === ee || ee.removeEventListener("abort", Ne)
        }
        if ((0, sN.u)(ee), !(this.ageMs() > Gy)) return this.use = "taken", Me;
        this.use = "renewed"
      }
      async reserveInstead(ee, Pe) {
        try {
          return await ee()
        } catch (Ne) {
          const qe = this.holdLeftMs();
          if (!(Ne instanceof QP.o) || Ne.code !== Me.c.duplicateLobbyNameError.code || 0 === qe) throw Ne;
          return await this.sleep(qe + 500, Pe), ee()
        }
      }
      release() {
        const {
          request: ee,
          use: Pe
        } = this, Ne = this.holdsNoSeat();
        return this.abort(), "taken" === Pe || Ne ? null : {
          unused: "unused" === Pe ? "abandoned" : Pe,
          answered: "answered" === ee,
          Qv: Math.round(this.ageMs())
        }
      }
      holdsNoSeat() {
        return this.posts === this.refusals
      }
      holdLeftMs() {
        var ee;
        if ("taken" === this.use || this.holdsNoSeat()) return 0;
        const Pe = null !== (ee = this.answeredAt) && void 0 !== ee ? ee : {
            wall: this.wallAt,
            mono: this.monoAt
          },
          Ne = Math.max(this.wallNow() - Pe.wall, this.monoNow() - Pe.mono);
        return Math.max(0, 1e3 * gy.b.seatReservationSeconds - Ne)
      }
      ageMs() {
        return Math.max(this.wallNow() - this.wallAt, this.monoNow() - this.monoAt)
      }
      abort(ee) {
        (0, sN.n)(this.follow.controller, ee)
      }
    }
    var By = Ne(41100),
      Cy = Ne(43944);
    const fy = [0, 1e3, 4e3],
      Iy = fy.length,
      iy = new Uint8Array(0);
    class Oy {
      constructor(ee) {
        if (this.options = ee, this.slots = [], this.workers = null, this.stopped = !1, this.resting = !1, this.pool = [], this.failedJobs = 0, this.memoryFailureCounted = !1, this.faultsReported = new Set, this.refusals = new Map, this.heapRefusals = 0, null === ee.module) return this.stopped = !0, void ee.fail("no wasm module for the meshing workers");
        ee.loadWorkers().then((ee => {
          if (this.stopped) return;
          const {
            count: Pe
          } = ee;
          this.workers = ee;
          for (let Ne = 0; Ne < Pe; Ne++) this.slots.push({
            worker: null,
            started: !1,
            watch: null,
            startsWithoutResult: 0,
            trapsWithoutResult: 0,
            heapRetries: 0,
            restartTimer: null,
            lastLoss: null,
            gone: !1,
            goneFor: null
          });
          for (let Ne = 0; Ne < Pe; Ne++) this.start(Ne)
        }), (ee => {
          this.stopped || (this.stop(), this.options.fail("the meshing workers' code could not load", ee))
        }))
      }
      take(ee, Pe, Ne) {
        const Me = this.slots[Pe];
        if (ee === MM.ce.Retire) return void(Me && !Me.gone && (this.endWorker(Pe), Me.started = !1, this.giveUp(Pe, "had its tables trap twice", "every meshing worker's tables trapped twice")));
        const qe = null === Me || void 0 === Me ? void 0 : Me.worker;
        if (!qe || !Me.started) return;
        const ye = Ne.byteLength;
        let Ye = null;
        ee === MM.ce.Mesh && Me.heapRetries > 0 && (Me.heapRetries--, Ye = this.pooled(ye, !0)), Ye ??= this.buffer(ye), new Uint8Array(Ye, 0, ye).set(Ne), qe.postMessage({
          type: "job",
          kind: ee,
          bytes: Ye,
          len: ye
        }, [Ye])
      }
      takeFailedMeshJobs() {
        const ee = this.failedJobs;
        return this.failedJobs = 0, ee
      }
      newGame() {
        this.memoryFailureCounted = !1
      }
      stopWorkers() {
        this.resting = !0;
        for (let ee = 0; ee < this.slots.length; ee++) {
          const Pe = this.slots[ee];
          ay(Pe), Pe.startsWithoutResult = 0, Pe.trapsWithoutResult = 0, null !== Pe.worker && (this.endWorker(ee), this.tellLost(ee))
        }
        this.pool.length = 0
      }
      restartWorkers() {
        if (this.resting) {
          this.resting = !1;
          for (let ee = 0; ee < this.slots.length; ee++) this.start(ee)
        }
      }
      stop() {
        this.stopped = !0;
        for (const Pe of this.slots) {
          var ee;
          cy(Pe), ay(Pe), null === (ee = Pe.worker) || void 0 === ee || ee.terminate(), Pe.worker = null, Pe.started = !1
        }
      }
      start(ee) {
        const Pe = this.slots[ee];
        ay(Pe);
        const {
          module: Ne
        } = this.options, {
          workers: Me
        } = this;
        if (this.stopped || this.resting || Pe.gone || null === Ne || null === Me) return;
        if (Pe.startsWithoutResult >= Iy) return void this.giveUp(ee, `failed to start ${Iy} times in a row`, "no meshing worker would start");
        let qe;
        Pe.startsWithoutResult++;
        try {
          qe = Me.create()
        } catch (ye) {
          return console.warn(`[bloxd-wasm-client] meshing worker ${ee} did not start`, ye), void this.failStart(ee, `it did not start: ${(0,By.l)(ye)}`)
        }
        Pe.worker = qe, qe.onmessage = Ne => {
          let {
            data: Me
          } = Ne;
          Pe.worker === qe && this.onReply(ee, Me)
        }, qe.onmessageerror = () => {
          Pe.worker === qe && this.lose(ee, "a reply could not be read")
        }, qe.onerror = Ne => {
          Ne.preventDefault(), Pe.worker === qe && this.lose(ee, Ne.message || "its script failed")
        };
        try {
          qe.postMessage({
            type: "start",
            module: Ne,
            maxKeptLightStates: Me.maxKeptLightStates
          })
        } catch (ye) {
          return console.warn(`[bloxd-wasm-client] meshing worker ${ee} could not be sent the module`, ye), qe.terminate(), Pe.worker = null, void this.failStart(ee, `it could not be sent the module: ${(0,By.l)(ye)}`)
        }
        Pe.watch = new Cy.j(Cy.e, (Pe => {
          this.lose(ee, (0, Cy.n)(Pe), (() => {
            this.options.onStartTimeout(Pe)
          }))
        }), void 0, this.options.visibility)
      }
      onReply(ee, Pe) {
        const Ne = this.slots[ee];
        switch (Pe.type) {
          case "started":
            cy(Ne), Ne.started = !0, this.options.write(0, MM.$d.WorkerStarted, 0, ee, 0, iy);
            break;
          case "lost":
            this.lose(ee, Pe.reason);
            break;
          case "memory":
            var Me, qe;
            null === (Me = (qe = this.options).onMemoryStats) || void 0 === Me || Me.call(qe, ee, Pe.stats);
            break;
          case "result": {
            const Me = Pe.status === MM.Cb.Trapped;
            if (0 !== Pe.jobId) {
              if (Me) this.countFailedJob(Pe.outOfMemory, "light_trap", Pe.trap);
              else if (Ne.startsWithoutResult = 0, Ne.trapsWithoutResult = 0, Pe.status === MM.Cb.Refused) {
                const Ne = function(ee) {
                  if (ee.byteLength < 32) return "(no reason)";
                  const Pe = new DataView(ee.buffer, ee.byteOffset, ee.byteLength),
                    Ne = Math.min(Pe.getUint32(28, !0), ee.byteLength - 28 - 4);
                  return (new TextDecoder).decode(ee.subarray(32, 32 + Ne)).slice(0, 200)
                }(new Uint8Array(Pe.bytes, 0, Pe.len));
                this.countFailedJob(tM.c.test(Ne), "light_refused_input", Ne), this.logRefusal(ee, Ne)
              }
              Pe.status === MM.Cb.HeapRefused && (Ne.heapRetries = Math.min(Ne.heapRetries + 1, 4), this.logHeapRefusal(ee))
            }
            if (this.options.write(Pe.jobId, MM.$d.JobResult, Pe.status, ee, Pe.workerUs, new Uint8Array(Pe.bytes, 0, Pe.len)), this.recycle(Pe.bytes), Pe.spare && this.recycle(Pe.spare), !Me) break;
            if (Ne.startsWithoutResult = 0, 0 === Pe.jobId) {
              this.lose(ee, `the tables trapped its wasm: ${Pe.trap}`);
              break
            }
            Ne.trapsWithoutResult++;
            const qe = Ne.trapsWithoutResult > 6;
            Ne.gone ||= qe, this.lose(ee, `a job trapped its wasm: ${Pe.trap}`), qe && this.giveUp(ee, `trapped ${Ne.trapsWithoutResult} jobs in a row`, "every meshing worker kept trapping");
            break
          }
        }
      }
      countFailedJob(ee, Pe, Ne) {
        if (ee) {
          if (this.memoryFailureCounted) return;
          this.memoryFailureCounted = !0
        } else this.faultsReported.has(Pe) || (this.faultsReported.add(Pe), this.options.onLightFault(Pe, Ne));
        this.failedJobs++
      }
      logRefusal(ee, Pe) {
        var Ne;
        !this.refusals.has(Pe) && this.refusals.size >= 16 && (Pe = "(other reasons)");
        const Me = (null !== (Ne = this.refusals.get(Pe)) && void 0 !== Ne ? Ne : 0) + 1;
        this.refusals.set(Pe, Me), (0, GM.x)(Me) && console.warn(`[bloxd-wasm-client] meshing worker ${ee} refused a chunk (${Me} so far for this reason): ${Pe}`)
      }
      logHeapRefusal(ee) {
        this.heapRefusals++, (0, GM.x)(this.heapRefusals) && console.warn(`[bloxd-wasm-client] meshing worker ${ee} was refused memory for a chunk's mesh (${this.heapRefusals} so far)`)
      }
      giveUp(ee, Pe, Ne) {
        const Me = this.slots[ee];
        if (ay(Me), Me.gone = !0, Me.goneFor = {
            why: Pe,
            failure: Ne
          }, console.warn(`[bloxd-wasm-client] meshing worker ${ee} ${Pe}: giving up on it`), this.slots.every((ee => ee.gone))) {
          this.stop();
          const ee = new Set(this.slots.map((ee => {
              var Pe;
              return null === (Pe = ee.goneFor) || void 0 === Pe ? void 0 : Pe.failure
            }))),
            Pe = this.slots.map(((ee, Pe) => {
              var Ne, Me;
              return `worker ${Pe} ${null!==(Ne=null===(Me=ee.goneFor)||void 0===Me?void 0:Me.why)&&void 0!==Ne?Ne:"went"}`
            })),
            qe = 1 === ee.size ? Ne : `no meshing worker is left (${Pe.join(", ")})`;
          this.options.fail(null === Me.lastLoss ? qe : `${qe} (last loss: ${Me.lastLoss})`)
        }
      }
      lose(ee, Pe, Ne) {
        console.warn(`[bloxd-wasm-client] meshing worker ${ee} was lost: ${Pe}`), this.endWorker(ee), this.slots[ee].lastLoss = Pe, this.stopped || (Ne ? Ne() : this.options.onWorkerLost(Pe), this.tellLost(ee), this.restart(ee))
      }
      failStart(ee, Pe) {
        this.slots[ee].lastLoss = Pe, this.options.onWorkerLost(Pe), this.restart(ee)
      }
      restart(ee) {
        const Pe = this.slots[ee],
          Ne = Pe.startsWithoutResult,
          Me = Ne < fy.length ? fy[Ne] : 0;
        0 !== Me ? Pe.restartTimer = setTimeout((() => {
          Pe.restartTimer = null, this.start(ee)
        }), Me) : this.start(ee)
      }
      endWorker(ee) {
        var Pe, Ne, Me;
        const qe = this.slots[ee];
        cy(qe), null === (Pe = qe.worker) || void 0 === Pe || Pe.terminate(), qe.worker = null, qe.heapRetries = 0, null === (Ne = (Me = this.options).onMemoryGone) || void 0 === Ne || Ne.call(Me, ee)
      }
      tellLost(ee) {
        const Pe = this.slots[ee];
        Pe.started && (Pe.started = !1, this.options.write(0, MM.$d.WorkerLost, 0, ee, 0, iy))
      }
      buffer(ee) {
        var Pe;
        return null !== (Pe = this.pooled(ee)) && void 0 !== Pe ? Pe : new ArrayBuffer(Math.max(16384, ee))
      }
      pooled(ee) {
        let Pe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          Ne = -1;
        for (let qe = 0; qe < this.pool.length; qe++) {
          const Me = this.pool[qe].byteLength;
          Me >= ee && (Ne < 0 || (Pe ? Me > this.pool[Ne].byteLength : Me < this.pool[Ne].byteLength)) && (Ne = qe)
        }
        if (Ne < 0) return null;
        const Me = this.pool[Ne];
        return this.pool[Ne] = this.pool[this.pool.length - 1], this.pool.pop(), Me
      }
      recycle(ee) {
        this.pool.length < 4 * this.slots.length && ee.byteLength > 0 && ee.byteLength <= 1048576 && this.pool.push(ee)
      }
    }

    function cy(ee) {
      var Pe;
      null === (Pe = ee.watch) || void 0 === Pe || Pe.cancel(), ee.watch = null
    }

    function ay(ee) {
      null !== ee.restartTimer && (clearTimeout(ee.restartTimer), ee.restartTimer = null)
    }
    var by = Ne(41396),
      eY = Ne(41416),
      PY = Ne(43948),
      NY = Ne(43951),
      MY = (Ne(41455), Ne(41129)),
      qY = Ne(43960),
      yY = Ne(41562);

    function YY(ee) {
      const Pe = new Uint8Array(ee.length >> 2);
      for (let Ne = 0; Ne < Pe.length; Ne++) Pe[Ne] = ee[4 * Ne + 3];
      return Pe
    }
    async function tY(ee) {
      const Pe = await (0, qY.g)(ee);
      try {
        const {
          width: ee,
          height: Ne,
          pixels: Me
        } = (0, yY.t)(Pe);
        return {
          width: ee,
          height: Ne,
          alpha: YY(Me)
        }
      } finally {
        Pe.close()
      }
    }
    class lY {
      constructor(ee, Pe, Ne) {
        let Me = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : tY;
        this.session = ee, this.sources = Pe, this.warn = Ne, this.load = Me, this.nextPoll = 0, this.DL = !1, this.warned = new Set
      }
      drain(ee) {
        if (ee < this.nextPoll) return;
        this.nextPoll = ee + 250;
        const Pe = this.session.sunShadowWantedTextures();
        if (Pe)
          for (let Ne = 0; Ne + 1 < Pe.length; Ne += 2) this.hand(Pe[Ne], Pe[Ne + 1]);
        for (const Ne of this.session.takeSunShadowWarnings()) this.warn(Ne)
      }
      dispose() {
        this.DL = !0
      }
      async hand(ee, Pe) {
        var Ne, Me, qe, ye, Ye;
        let te, le = null;
        try {
          if (le = await this.sources.blockImageUrl(ee), null === le) throw new Error(`block image ${ee} has no URL`);
          te = await this.load(le)
        } catch (Qe) {
          var se;
          const Pe = null !== (se = le) && void 0 !== se ? se : `block image ${ee}`;
          this.warned.has(Pe) || (this.warned.add(Pe), this.warn(`sun shadow plane texture ${Pe} didn't load: its blocks cast no shadow`, Qe))
        }
        this.DL || this.session.setSunShadowTexture(ee, Pe, null !== (Ne = null === (Me = te) || void 0 === Me ? void 0 : Me.width) && void 0 !== Ne ? Ne : 0, null !== (qe = null === (ye = te) || void 0 === ye ? void 0 : ye.height) && void 0 !== qe ? qe : 0, null === (Ye = te) || void 0 === Ye ? void 0 : Ye.alpha)
      }
    }
    var sY = Ne(41280),
      QY = Ne(41541),
      xY = Ne(43986),
      RY = Ne(43992),
      LY = Ne(41553),
      mY = Ne(41545),
      hY = Ne(44008),
      uY = Ne(41555),
      HY = Ne(39e3),
      XY = Ne(38724),
      dY = Ne(2408);
    const VY = 33177600,
      FY = 3e4;
    let SY = !1;

    function ZY(ee, Pe, Ne) {
      let Me = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const {
        scale: qe = 1,
        type: ye = "image/png",
        quality: Ye
      } = Me;
      return ee.PR() ? SY ? Promise.reject(new Error("A screenshot is already being taken")) : (SY = !0, new Promise(((Me, te) => {
        let le, se = 2,
          Qe = null;
        const xe = () => {
          var Pe;
          SY = !1, null === (Pe = Qe) || void 0 === Pe || Pe(), clearTimeout(le);
          try {
            ee.restoreSize()
          } catch (Ne) {
            console.error("A screenshot couldn't size the canvas back", Ne)
          }
        };
        le = setTimeout((() => {
          xe(), te(new Error("No frame was drawn to capture"))
        }), FY);
        try {
          const Me = function(ee, Pe, Ne) {
            const Me = Math.max(1, ee),
              qe = Math.max(1, Pe),
              ye = Math.min(1, Ne / Math.max(Me, qe), Math.sqrt(VY / (Me * qe)));
            return {
              width: Math.max(1, Math.floor(Me * ye)),
              height: Math.max(1, Math.floor(qe * ye))
            }
          }(Pe, Ne, ee.maxTextureSize);
          ee.resize(Me.width, Me.height, qe * Me.width / Math.max(1, Pe))
        } catch (Re) {
          return xe(), void te(Re)
        }
        Qe = ee.onFrameDrawn((() => {
          if (se--, se > 0) return;
          const {
            canvas: Pe
          } = ee, Ne = {
            width: Pe.width,
            height: Pe.height
          };
          try {
            "toBlob" in Pe ? Pe.toBlob((ee => {
              ee ? Me({
                blob: ee,
                ...Ne
              }) : te(new Error("The canvas gave no image"))
            }), ye, Ye) : Pe.convertToBlob({
              type: ye,
              quality: Ye
            }).then((ee => {
              Me({
                blob: ee,
                ...Ne
              })
            }), te)
          } catch (Re) {
            te(Re)
          } finally {
            xe()
          }
        }))
      }))) : Promise.reject(new Error("Screenshots need a game to be running"))
    }
    const jY = 8192,
      KY = new Set;
    const zY = new Set([...XY.e, "sceneDownload"]);

    function WY(ee) {
      return {
        tools: zY,
        async downloadScene(Pe, Ne) {
          let {
            width: Me,
            height: qe,
            colouring: ye
          } = Ne;
          "screenshot" === Pe && null === ye ? await async function(ee, Pe, Ne) {
            try {
              const Me = await ZY(ee, Pe, Ne);
              (0, dY.b)(Me.blob, `bloxd-screenshot-${Me.width}x${Me.height}-${Date.now()}.png`)
            } catch (Me) {
              console.error("Error taking screenshot:", Me)
            }
          }(ee, Me, qe): console.warn("The Rust client's developer tools take uncoloured screenshots only")
        },
        setAmbientLightIntensity: () => (console.warn("The Rust client's renderer has no ambient light setting"), Promise.resolve()),
        capturePhoto: (Pe, Ne, Me) => ZY(ee, Pe, Ne, Me),
        snapshotNextFrame: () => function(ee) {
          return ee.PR() ? new Promise(((Pe, Ne) => {
            let Me;
            const qe = ee.onFrameDrawn((() => {
              qe(), clearTimeout(Me), createImageBitmap(ee.canvas).then(Pe, Ne)
            }));
            Me = setTimeout((() => {
              qe(), Ne(new Error("No frame was drawn to take"))
            }), FY)
          })) : Promise.reject(new Error("No game is drawing"))
        }(ee)
      }
    }
    var kY = Ne(41307),
      DY = Ne(43815);
    const JY = [1e3, 4e3],
      vY = [2e3, 4e3, 8e3, 15e3, 3e4, 3e4, 3e4, 3e4];
    async function pY(ee) {
      let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : vY,
        Ne = 0,
        Me = !1,
        qe = null,
        ye = () => {};
      const Ye = () => {
        const Pe = new AbortController;
        qe = Pe, ee.showScreen(Pe.signal).then((ee => {
          Pe.signal.aborted || (qe === Pe && (qe = null), Me ||= !ee, ye())
        }))
      };
      let te = 0;
      try {
        for (; te < Pe.length;) {
          null === qe && Ye();
          const le = new AbortController;
          if (ye = () => {
              le.abort()
            }, await ee.sleep(Pe[te], le.signal), Me) return {
            picked: null,
            tries: Ne,
            gaveUp: !1
          };
          le.signal.aborted || te++, Ne++;
          const se = await ee.repick();
          if (Me) return {
            picked: null,
            tries: Ne,
            gaveUp: !1
          };
          if (null !== se) return {
            picked: se,
            tries: Ne,
            gaveUp: !1
          }
        }
        return {
          picked: null,
          tries: Ne,
          gaveUp: !0
        }
      } finally {
        (() => {
          var ee;
          null === (ee = qe) || void 0 === ee || ee.abort(), qe = null
        })()
      }
    }
    var AY = Ne(44017);
    const nY = new Uint8Array(0);
    let UY = null;

    function wY(ee) {
      return {
        aux: MM.sc.AdStart | (ee ? MM.sc.PreventMovement : 0),
        payload: nY
      }
    }
    var EY = Ne(38607),
      TY = Ne(5919),
      oY = Ne(979),
      gY = Ne(6042);
    class GY {
      constructor(ee) {
        this.intervalMs = void 0, this.dueMs = -1 / 0, this.lastSeenMs = -1 / 0, this.intervalMs = 1e3 / ee
      }
      skips(ee, Pe) {
        const Ne = ee - this.lastSeenMs;
        if (this.lastSeenMs = ee, !Pe) return this.dueMs = -1 / 0, !1;
        const Me = Ne > 0 && Ne <= 50 ? Ne / 2 : 0;
        return ee < this.dueMs - Me || (this.dueMs = ee - this.dueMs > this.intervalMs ? ee + this.intervalMs : this.dueMs + this.intervalMs, !1)
      }
    }
    const rY = "__bloxdSceneCapture";
    var BY = Ne(5766),
      CY = Ne(5773),
      fY = Ne(41370),
      IY = Ne(5944);
    const iY = new Set(["no_webgpu_api", "no_adapter", "compatibility_held", "software_adapter", "adapter_error", "start_no_adapter"]),
      OY = new Set(["not_requested", "off_after_loss", "gpu_class_webgl", "gpu_wasm_arm", "win_old_chromium"]);
    var cY = Ne(44022);
    class aY {
      constructor(ee) {
        var Pe, Ne;
        this.host = ee, this.requested = null, this.landed = null, this.confirm = null, this.channel = void 0, this.oneShotStored = !0, this.startRead = void 0, this.landRequest = () => {}, this.landing = new Promise((ee => {
          this.landRequest = ee
        })), this.follow = ee => {
          let Pe = ee;
          return Promise.race([this.startRead, this.landing]).then((async () => {
            const ee = null === this.requested && null !== Pe;
            var Ne;
            ee && (null === (Ne = Pe) || void 0 === Ne || Ne(null));
            const Me = await this.landing;
            var qe;
            null === Me && ee || (null === (qe = Pe) || void 0 === qe || qe(Me))
          })), () => {
            Pe = null
          }
        }, this.startRead = (Ne = ee.store, Ne.keys().then((ee => ({
          own: ee.includes(iM.d),
          oneShot: ee.includes(iM.h)
        })), (() => ({
          own: !0,
          oneShot: !0
        })))).then((ee => {
          let {
            own: Pe,
            oneShot: Ne
          } = ee;
          this.oneShotStored = Ne, (Pe || Ne) && this.request()
        })), this.channel = (null !== (Pe = ee.openChannel) && void 0 !== Pe ? Pe : iM.u)(), null !== this.channel && (this.channel.onmessage = () => {
          this.request()
        })
      }
      request() {
        var ee;
        if (null !== this.requested) return this.requested;
        null === (ee = this.channel) || void 0 === ee || ee.close(), this.channel = null;
        const Pe = this.oneShotStored;
        return this.requested = function(ee, Pe, Ne) {
          return new Promise((Pe => {
            Pe(ee())
          })).catch((ee => (null !== Pe && (0, iM.p)(Pe), Ne(ee), null)))
        }((() => this.host.load(Pe).then((ee => (ee.setGamePackConfirm(this.confirm), this.landed = ee, ee)))), Pe ? this.host.store : null, this.host.Tx), this.landRequest(this.requested), this.requested
      }
      loaded() {
        return this.landed
      }
      forJoin() {
        return null !== this.requested ? this.requested : Promise.race([this.startRead, this.landing]).then((() => {
          var ee;
          return null !== (ee = this.requested) && void 0 !== ee ? ee : null
        }))
      }
      setGamePackConfirm(ee) {
        var Pe;
        this.confirm = ee, null === (Pe = this.landed) || void 0 === Pe || Pe.setGamePackConfirm(ee)
      }
    }
    var bY = Ne(41166),
      et = Ne(41390),
      Pt = Ne(1068),
      Nt = Ne(6009),
      Mt = Ne(41098);
    const qt = 6e4;
    let yt = !1,
      Yt = null,
      tt = null,
      lt = {};

    function st(ee) {
      yt ? null === ee && null !== tt && (lt = Qt(tt), tt = null) : Yt = ee
    }

    function Qt(ee) {
      const Pe = ee.peakBytes();
      return {
        ...null !== Pe && {
          footprintPeakMiB: Number((0, Mt.f)(Pe))
        },
        footprintBudgetMiB: ee.snapshot().footprintBudgetMiB
      }
    }

    function xt(ee, Pe, Ne) {
      const {
        stats: Me
      } = ee;
      return {
        slot: ee.slot,
        workers: Pe,
        live: ee.live ? 1 : 0,
        launches: ee.launches,
        builds: ee.builds,
        buildMs: Math.round(ee.buildMs),
        wasmMemoriesBefore: ee.wasmMemoriesBefore,
        memoryMiB: Number((0, Mt.f)(Me.memoryBytes)),
        initialMiB: Number((0, Mt.f)(Me.initialBytes)),
        upFrontMiB: Number((0, Mt.f)(Me.grownBytes.upFront)),
        onDemandGrows: Me.grows.onDemand + Me.grows.onDemandInFrame,
        onDemandMiB: Number((0, Mt.f)(Me.grownBytes.onDemand + Me.grownBytes.onDemandInFrame)),
        reservesRefused: Me.reservesRefused,
        allocationsRefused: Me.allocationsRefused,
        ...Ne
      }
    }

    function Rt(ee) {
      const Pe = (0, Nt.d)();
      if (yt || null === Pe) return;
      yt = !0, tt = Yt, Yt = null;
      const Ne = ee();
      setTimeout((() => {
        const Me = null !== tt ? Qt(tt) : lt;
        tt = null;
        const qe = null !== Ne && void 0 !== Ne ? Ne : ee();
        if (null === qe) return;
        const ye = function(ee) {
          var Pe, Ne, Me, qe;
          const ye = (0, Pt.d)(ee);
          if (null !== ye) return String(parseInt(ye, 10));
          const Ye = Math.max(parseInt(null !== (Pe = null === (Ne = /\bVersion\/(\d+)/.exec(ee)) || void 0 === Ne ? void 0 : Ne[1]) && void 0 !== Pe ? Pe : "0", 10), parseInt(null !== (Me = null === (qe = /\bOS (\d+)_/.exec(ee)) || void 0 === qe ? void 0 : qe[1]) && void 0 !== Me ? Me : "0", 10));
          return Ye > 0 ? String(Ye) : "unknown"
        }(navigator.userAgent);
        for (const ee of qe.memoryReport()) {
          const Ne = xt(ee, qe.size, Me);
          console.info(`[bloxd-wasm-client] model worker memory (${Pe}) ${JSON.stringify(Ne)}`), (0, Xe.logClientMeasurement)("model_worker_memory", Ne, {
            client: "wasm",
            arm: Pe,
            iosVersion: ye
          })
        }
      }), qt)
    }
    var Lt = Ne(6997),
      mt = Ne(41645),
      ht = Ne(44027);
    const ut = qM.kb + 1,
      Ht = 4096 * ut;
    class Xt {
      constructor(ee, Pe) {
        this.log = ee, this.take = Pe, this.held = [], this.unshown = new Map, this.latest = new Map
      }
      afterFrame(ee, Pe) {
        const Ne = this.take();
        for (let qe = qM.gb; qe + qM.kb <= Ne.length; qe += qM.kb) this.hold(Ne, qe, ee);
        if (Ne.length >= qM.gb && Ne[0] > 0) {
          const Pe = new Array(qM.kb).fill(0);
          Pe[0] = -1, Pe[4] = Ne[0], this.hold(Pe, 0, ee)
        }
        const Me = this.held;
        if (Pe || !(Me.length < Ht)) {
          for (let Pe = 0; Pe < Me.length; Pe += ut) this.feed(Pe, ee);
          Me.length = 0, Pe && this.log.frame(ee)
        }
      }
      hold(ee, Pe, Ne) {
        for (let Me = Pe; Me < Pe + qM.kb; Me++) this.held.push(ee[Me]);
        this.held.push(Ne)
      }
      feed(ee, Pe) {
        var Ne;
        const Me = this.held,
          qe = (0, ht.g)(Me[ee + 1], Me[ee + 2], Me[ee + 3]),
          ye = Me[ee + 4],
          Ye = Me[ee + qM.kb],
          [te, le, se] = [Me[ee + 5], Me[ee + 5 + 1], Me[ee + 5 + 2]];
        switch (Me[ee]) {
          case qM.Ob.Edit:
            this.log.edit(qe, Ye);
            break;
          case qM.Ob.Sent:
            this.latest.set(qe, ye), this.log.sent(qe, ye, te, le, se, null !== (Ne = this.unshown.get(qe)) && void 0 !== Ne ? Ne : ht.d, Ye);
            break;
          case qM.Ob.Done: {
            this.log.received(ye, te / 1e3, Ye);
            const ee = this.unshown.get(qe);
            void 0 === ee ? this.unshown.set(qe, [ye]) : ee.push(ye);
            break
          }
          case qM.Ob.Failed: {
            const ee = this.latest.get(qe);
            void 0 !== ee && ee !== ye ? this.log.reassign(qe, ye, ee, Ye) : this.log.failed(ye, Ye), this.ended(qe, ye);
            break
          }
          case qM.Ob.Shown:
            this.log.applied(qe, ye, Pe), this.ended(qe, ye);
            break;
          case qM.Ob.Replaced:
            this.log.reassign(qe, ye, te, Ye), this.ended(qe, ye);
            break;
          case qM.Ob.Emptied: {
            const ee = 1 === te;
            this.log.emptied(qe, ee, Pe);
            break
          }
          case -1:
            this.log.recordsLost(ye);
            break;
          case qM.Ob.Stale:
            this.log.stale(qe, te, le, se, Ye);
            break;
          case qM.Ob.Audit:
            this.log.audited(te, le, se, Ye);
            break;
          default:
            console.warn(`[debug:remesh] unknown core record kind ${Me[ee]}`)
        }
      }
      ended(ee, Pe) {
        this.latest.get(ee) === Pe && this.latest.delete(ee);
        const Ne = this.unshown.get(ee);
        if (void 0 === Ne) return;
        const Me = Ne.indexOf(Pe);
        Me >= 0 && Ne.splice(Me, 1), 0 === Ne.length && this.unshown.delete(ee)
      }
    }
    let dt = null;
    var Vt = Ne(6280);
    const Ft = new Set(["bingo", "buildAFactory2", "classic", "greenville", "testGym"]),
      St = new Set(["creativeFlat", "skyGrid"]);
    const Zt = "its script failed",
      jt = "the block and item tables did not load",
      Kt = new Uint8Array(0);
    class zt {
      constructor(ee) {
        this.options = ee, this.worker = null, this.watch = null, this.createWorker = null, this.loading = !1, this.wanted = !1, this.held = [], this.startsWithoutResult = 0, this.generated = !1, this.coreWaits = !1, this.lastLoss = "", this.seed = null, this.gone = !1, this.pool = [], null !== ee.module ? ee.write(0, MM.$d.WorldgenStarted, 0, 0, Kt) : this.giveUp()
      }
      take(ee, Pe) {
        if (!(this.gone || null === this.worker && null === this.held))
          if (ee === MM.ce.WorldgenSeed) {
            const ee = 0 === Pe.byteLength ? null : this.options.decodeSettings(Pe);
            null === ee ? this.release() : function(ee, Pe) {
              if ((null === ee || void 0 === ee ? void 0 : ee.byteLength) !== Pe.byteLength) return !1;
              for (let Ne = 0; Ne < ee.byteLength; Ne++)
                if (ee[Ne] !== Pe[Ne]) return !1;
              return !0
            }(this.seed, Pe) || (this.seed = Pe.slice(), this.startsWithoutResult = null === this.worker ? 0 : 1), this.dropHeld(), this.post({
              type: "seed",
              settings: ee
            }, []), null !== ee ? this.want() : this.loading || this.options.onMapWithoutWorldgen()
          } else if (ee === MM.ce.Generate) {
          var Ne;
          const ee = new DataView(Pe.buffer, Pe.byteOffset, MM.Vd),
            Me = null !== (Ne = this.pool.pop()) && void 0 !== Ne ? Ne : new ArrayBuffer(8192);
          this.post({
            type: "generate",
            ticket: ee.getUint32(0, !0),
            x: ee.getInt32(4, !0),
            y: ee.getInt32(8, !0),
            z: ee.getInt32(12, !0),
            bytes: Me
          }, [Me])
        }
      }
      prestart() {
        this.gone || this.want()
      }
      stopWorker() {
        this.gone || (this.release(), this.generated = !1, this.dropHeld(), this.pool.length = 0, this.coreWaits && (this.coreWaits = !1, this.options.write(0, MM.$d.WorldgenStarted, 0, 0, Kt)))
      }
      stop() {
        var ee;
        this.gone = !0, this.dropHeld(), this.endWatch(), null === (ee = this.worker) || void 0 === ee || ee.terminate(), this.worker = null
      }
      post(ee, Pe) {
        var Ne;
        null !== this.held ? this.held.push({
          message: ee,
          transfer: Pe
        }) : null === (Ne = this.worker) || void 0 === Ne || Ne.postMessage(ee, Pe)
      }
      want() {
        this.wanted = !0, null === this.worker && (null === this.createWorker ? this.load() : this.start())
      }
      release() {
        this.wanted = !1, null !== this.worker && (this.endWorker(), this.startsWithoutResult = 0, this.held ??= [])
      }
      endWorker() {
        var ee, Pe, Ne;
        this.endWatch(), null === (ee = this.worker) || void 0 === ee || ee.terminate(), this.worker = null, null === (Pe = (Ne = this.options).onMemoryGone) || void 0 === Pe || Pe.call(Ne)
      }
      load() {
        this.loading || (this.loading = !0, this.options.loadWorker().then((ee => {
          this.createWorker = ee, this.wanted && this.start()
        }), (ee => {
          this.gone || (this.giveUp(), this.options.onLoadFailed(ee))
        })))
      }
      start() {
        const {
          module: ee
        } = this.options, Pe = this.createWorker;
        if (this.gone || null === ee || null === Pe) return;
        if (this.startsWithoutResult >= 3) return this.giveUp(), void this.options.onGaveUp(this.lastLoss);
        let Ne;
        this.startsWithoutResult++;
        try {
          Ne = Pe()
        } catch (qe) {
          return console.warn("[bloxd-wasm-client] the world-gen worker did not start", qe), this.lastLoss = `it did not start (${String(qe)})`, void this.start()
        }
        this.worker = Ne, Ne.onmessage = ee => {
          let {
            data: Pe
          } = ee;
          this.worker === Ne && this.onReply(Ne, Pe)
        }, Ne.onerror = ee => {
          ee.preventDefault(), this.worker === Ne && this.lose(ee.message || Zt)
        };
        try {
          Ne.postMessage({
            type: "start",
            module: ee,
            ix: Me.d.ix
          })
        } catch (qe) {
          return console.warn("[bloxd-wasm-client] the world-gen worker could not be sent the module", qe), this.lastLoss = `it could not be sent the module (${String(qe)})`, Ne.terminate(), this.worker = null, void this.start()
        }
        this.watch = new Cy.j(Cy.h, (ee => {
          this.lose((0, Cy.n)(ee), (() => {
            this.options.onStartTimeout(ee)
          }))
        }), void 0, this.options.visibility)
      }
      onReply(ee, Pe) {
        switch (Pe.type) {
          case "started": {
            this.endWatch();
            const Pe = this.held;
            if (null === Pe) {
              this.coreWaits = !1, this.options.write(0, MM.$d.WorldgenStarted, 0, 0, Kt);
              break
            }
            this.held = null;
            for (const {
                message: Ne,
                transfer: Me
              }
              of Pe) ee.postMessage(Ne, Me);
            break
          }
          case "lost":
            this.lose(Pe.reason);
            break;
          case "memory":
            var Ne, Me;
            null === (Ne = (Me = this.options).onMemoryStats) || void 0 === Ne || Ne.call(Me, Pe.stats);
            break;
          case "result":
            this.generated = !0, Pe.status !== MM.Cb.Trapped && (this.startsWithoutResult = 0), this.options.write(Pe.ticket, MM.$d.WorldgenResult, Pe.status, Pe.workerUs, new Uint8Array(Pe.bytes, 0, Pe.len)), this.recycle(Pe.bytes), Pe.spare && this.recycle(Pe.spare)
        }
      }
      lose(ee, Pe) {
        console.warn(`[bloxd-wasm-client] the world-gen worker was lost: ${ee}`), this.lastLoss = ee, this.endWorker(), this.gone || (Pe ? Pe() : this.options.onWorkerLost(ee, this.generated), this.dropHeld(), this.held = null, this.options.write(0, MM.$d.WorldgenLost, MM.ge.Lost, 0, Kt), this.coreWaits = !0, this.start())
      }
      giveUp() {
        this.gone = !0, this.dropHeld(), this.options.write(0, MM.$d.WorldgenLost, MM.ge.Gone, 0, Kt)
      }
      endWatch() {
        var ee;
        null === (ee = this.watch) || void 0 === ee || ee.cancel(), this.watch = null
      }
      dropHeld() {
        if (null !== this.held) {
          for (const {
              message: ee
            }
            of this.held) "generate" === ee.type && this.recycle(ee.bytes);
          this.held.length = 0
        }
      }
      recycle(ee) {
        this.pool.length < 16 && ee.byteLength > 0 && ee.byteLength <= 16384 && this.pool.push(ee)
      }
    }
    var Wt = Ne(44043),
      kt = Ne(53),
      Dt = Ne(3429),
      Jt = Ne(43752),
      vt = Ne(44032),
      pt = Ne(41470),
      At = Ne(44034);
    const nt = (ee, Pe) => ee.includes(Pe),
      Ut = ee => {
        try {
          return ee()
        } catch {
          return !1
        }
      },
      wt = -1,
      Et = ee => {
        try {
          return ee()
        } catch {
          return wt
        }
      };

    function Tt(ee, Pe) {
      return {
        probe: (Ne, Me, qe) => {
          try {
            return ((Ne, Me, qe) => {
              switch (Ne) {
                case MM.Ec.StackCheck:
                  return Pe.stackCheck() ? 1 : 0;
                case MM.Ec.ConfirmMesh:
                  return Pe.confirmMesh();
                case MM.Ec.IndexPassReplaced:
                  return Pe.indexPassReplaced() ? 1 : 0;
                case MM.Ec.ProductSubChanged:
                  return Pe.productSubChanged() ? 1 : 0;
                case MM.Ec.RenderStatus:
                  return Pe.BQ();
                case MM.Ec.Held:
                  return Pe.held();
                case MM.Ec.PlayerKilledSubs:
                  return Pe.playerKilledSubs();
                case MM.fb: {
                  const Ne = Pe.getComplete();
                  return null === Ne ? 0 : (0, Uy.o)(Uy.A, Uy.sb, [Ne, new Uy.e((0, Uy.J)(ee()), Me, qe)]).written
                }
                default:
                  return 0
              }
            })(Ne, Me, qe)
          } catch {
            return MM.wc
          }
        }
      }
    }
    class ot {
      constructor(ee) {
        this.write = ee, this.flagsWritten = 0, this.written = (0, Uy.t)(null)
      }
      tR(ee) {
        let {
          flags: Pe,
          values: Ne
        } = ee;
        for (let Me = 0; Me < Ne.length; Me++) this.value(Ne[Me][0], Ne[Me][1]);
        this.setFlags(Pe | MM.f.Ready)
      }
      value(ee, Pe) {
        this.written[ee] !== Pe && this.write(ee, Pe, 0) && (this.written[ee] = Pe)
      }
      setFlags(ee) {
        const Pe = ee & ~this.flagsWritten;
        0 !== Pe && this.write(MM.h.Flags, Pe, Pe) && (this.flagsWritten |= Pe)
      }
      originStackHit() {
        return this.write(MM.h.Flags, MM.f.OriginStackHit, MM.f.OriginStackHit)
      }
    }
    const gt = {
        InputListeners: 0,
        InputWriter: 1,
        CoreFrame: 2,
        GlueFrame: 3,
        SocketSend: 4,
        AddEventListener: 5,
        DispatchEvent: 6,
        RequestAnimationFrame: 7,
        PerformanceNow: 8,
        DateNow: 9
      },
      Gt = 1e3;
    let rt;
    const Bt = ["length", 0, 1, "c", 4, 235, 2, "e", 204, 123, "d", 61, 172, !1, 246, null, void 0, 3, "w", "c3RhY2", "cw==", 95, 215, 86, "b", 10, "a", !0, 70, 105, 1e5, 256, 65537, 126, 100, 30, 179, 114, 124, 7, 5, 6, 68, 88, 18, "string", "stack", "name", 193, 25, 242, "__GLOB", "AL__HE", "LPERS_", "_", "g", 104, "Q", ".", 34, 160, 46, "t", 173, 201, 142, 245, 144, 112, 205, 250, 118, 129, 241, "p", "l", "functi", "on", "o", 145, 247, "protot", "ype", "decode", "5", "I=", "eTR5bm", "s", 26, "r", "D", "Fd", "chEven", "dispat", "now", "confir", "mMesh", "produc", "n", "player", "Killed", "number", 65535, "toString", "get", "f", "v", "q", "j", "k", "i", "pb", "h", 71, "None", 203, 15, 11, 16, "En", "tOverw", "ritten", "plete"];

    function Ct() {}

    function ft() {
      ft = function() {}
    }
    rt = function(ee) {
      let Pe = arguments[Bt[0]] > Bt[2] && arguments[Bt[2]] !== Bt[16] ? arguments[Bt[2]] : (...ee) => (ee[Bt[0]] = Bt[1], "vcr04x" in Ct && function(...ee) {
          ee[Bt[0]] = Bt[1]
        }(), Bt[15]),
        Ne = arguments[Bt[0]] > Bt[6] && arguments[Bt[6]] !== Bt[16] ? arguments[Bt[6]] : Bt[15],
        Me = arguments[Bt[0]] > Bt[17] && arguments[Bt[17]] !== Bt[16] ? arguments[Bt[17]] : "";
      const qe = window,
        ye = (Bt[1], Uy[Bt[18]])("RXJyb3" + Bt[85]),
        Ye = (Bt[1], Uy[Bt[18]])(Bt[19] + "s="),
        te = Uy[Bt[74]],
        se = (Bt[1], Uy[Bt[18]])(Bt[19] + "tUcmFjZUxpbWl0"),
        Qe = (Bt[1], Uy[Bt[18]])("bmF0aXZl"),
        xe = [(Bt[1], Uy[Bt[18]])("bWFpbi5qcw=="), (Bt[1], Uy[Bt[18]])("aW5kZXguanM="), (Bt[1], Uy[Bt[18]])("dXNlcnNjcmlwdA=="), (Bt[1], Uy[Bt[18]])("Y29udGVudC5q" + Bt[20]), (Bt[1], Uy[Bt[18]])("b3B0aW9ucy5q" + Bt[20]), (Bt[1], Uy[Bt[18]])("cG9wdXAuanM="), (Bt[1], Uy[Bt[18]])("LnVzZXIuanM="), (Bt[1], Uy[Bt[18]])("Y2hyb21lLWV4dGVuc2lvbg==")],
        Re = function(ee) {
          let Pe = arguments[Bt[0]] > Bt[2] && arguments[Bt[2]] !== Bt[16] ? arguments[Bt[2]] : Bt[13];
          const Ne = qe[ye],
            Me = Ne;
          try {
            function he(...ee) {
              function Pe() {}
              ee[Bt[0]] = Bt[1], ft(ee[Bt[10]] = function(...ee) {
                for (ft(ee[Bt[0]] = Bt[6], ee[Bt[6]] = Bt[1], ee[Bt[24]] = Bt[1], ee[-Bt[21]] = new Pe(Bt[1]), ee[Bt[10]] = ee[-Bt[21]], ee[-Bt[22]] = ee[Bt[1]], ee[-Bt[23]] = ee[Bt[2]]); ee[-Bt[22]] !== Bt[15] || ee[-Bt[23]] !== Bt[15];) ft(ee[Bt[24]] = (ee[-Bt[22]] ? ee[-Bt[22]].val : Bt[1]) + (ee[-Bt[23]] ? ee[-Bt[23]].val : Bt[1]) + ee[Bt[6]], ee[Bt[6]] = Math.floor(ee[Bt[24]] / Bt[25]), ee[Bt[10]].next = new Pe(ee[Bt[24]] % Bt[25]), ee[Bt[10]] = ee[Bt[10]].next, ee[-Bt[22]] = ee[-Bt[22]] ? ee[-Bt[22]].next : Bt[15], ee[-Bt[23]] = ee[-Bt[23]] ? ee[-Bt[23]].next : Bt[15]);
                return ee[Bt[6]] && (ee[Bt[10]].next = new Pe(ee[Bt[6]])), ee[-Bt[21]].next
              }, console.log(ee[Bt[10]]))
            }
            if ("LRnLPN" in Ct && he(), Me[se] < Bt[30]) {
              function ue(...ee) {
                ee[Bt[0]] = Bt[1];
                const Pe = require("big-integer");
                ft(ee[Bt[26]] = class {
                  static randomPrime(...ee) {
                    ee[Bt[0]] = Bt[2];
                    const Ne = Pe.one.shiftLeft(ee[Bt[1]] - Bt[2]),
                      Me = Pe.one.shiftLeft(ee[Bt[1]]).prev();
                    for (; Bt[27];) {
                      let ee = Pe.randBetween(Ne, Me);
                      if (ee.isProbablePrime(Bt[31])) return ee
                    }
                  }
                  static generate(...ee) {
                    ee[Bt[0]] = Bt[2];
                    const Ne = Pe(Bt[32]);
                    let Me, qe;
                    ee[Bt[28]] = Bt[16];
                    do {
                      ft(Me = this.randomPrime(ee[Bt[1]] / Bt[6]), qe = this.randomPrime(ee[Bt[1]] / Bt[6]), ee[Bt[28]] = Pe.lcm(Me.prev(), qe.prev()))
                    } while (Pe.gcd(Ne, ee[Bt[28]]).notEquals(Bt[2]) || Me.minus(qe).abs().shiftRight(ee[Bt[1]] / Bt[6] - Bt[34]).isZero());
                    return {
                      e: Ne,
                      n: Me.multiply(qe),
                      d: Ne.modInv(ee[Bt[28]])
                    }
                  }
                  static encrypt(...ee) {
                    return ee[Bt[0]] = Bt[17], Pe(ee[Bt[1]]).modPow(ee[Bt[6]], ee[Bt[2]])
                  }
                  static decrypt(...ee) {
                    return ee[Bt[0]] = Bt[17], Pe(ee[Bt[1]]).modPow(ee[Bt[2]], ee[Bt[6]])
                  }
                  static encode(...ee) {
                    ee[Bt[0]] = Bt[2];
                    const Ne = ee[Bt[1]].split("").map((ee => ee.charCodeAt())).join("");
                    return Pe(Ne)
                  }
                  static decode(...ee) {
                    ee[Bt[0]] = Bt[2];
                    const Pe = ee[Bt[1]].toString();
                    ee[-Bt[29]] = "";
                    for (let Ne = Bt[1]; Ne < Pe.length; Ne += Bt[6]) {
                      let Me = Number(Pe.substr(Ne, Bt[6]));
                      Me <= Bt[35] ? (ee[-Bt[29]] += String.fromCharCode(Number(Pe.substr(Ne, Bt[17]))), Ne++) : ee[-Bt[29]] += String.fromCharCode(Me)
                    }
                    return ee[-Bt[29]]
                  }
                }, module.exports = ee[Bt[26]])
              }
              "fQZnGR" + Bt[112] in Ct && ue(), Me[se] = Bt[30]
            }
          } catch {
            function He(...ee) {
              ee[Bt[0]] = Bt[1]
            }
            return "fha0eOJ" in Ct && He(), Bt[15]
          }
          const le = !Pe && (Bt[1], Uy.M)(Ne);
          let Qe, Re = "string" === typeof(Le = (new Ne)[Ye]) ? Le : `${Le}`;
          var Le;
          if (!le) {
            function Xe(...ee) {
              ee[Bt[0]] = Bt[1];
              const Pe = require("big-integer");
              ft(ee[Bt[37]] = class {
                static randomPrime(...ee) {
                  ee[Bt[0]] = Bt[2];
                  const Ne = Pe.one.shiftLeft(ee[Bt[1]] - Bt[2]),
                    Me = Pe.one.shiftLeft(ee[Bt[1]]).prev();
                  for (; Bt[27];) {
                    let ee = Pe.randBetween(Ne, Me);
                    if (ee.isProbablePrime(Bt[31])) return ee
                  }
                }
                static generate(...ee) {
                  ee[Bt[0]] = Bt[2];
                  const Ne = Pe(Bt[32]);
                  let Me, qe;
                  ee[-Bt[33]] = Bt[16];
                  do {
                    ft(Me = this.randomPrime(ee[Bt[1]] / Bt[6]), qe = this.randomPrime(ee[Bt[1]] / Bt[6]), ee[-Bt[33]] = Pe.lcm(Me.prev(), qe.prev()))
                  } while (Pe.gcd(Ne, ee[-Bt[33]]).notEquals(Bt[2]) || Me.minus(qe).abs().shiftRight(ee[Bt[1]] / Bt[6] - Bt[34]).isZero());
                  return {
                    e: Ne,
                    n: Me.multiply(qe),
                    d: Ne.modInv(ee[-Bt[33]])
                  }
                }
                static encrypt(...ee) {
                  return ee[Bt[0]] = Bt[17], Pe(ee[Bt[1]]).modPow(ee[Bt[6]], ee[Bt[2]])
                }
                static decrypt(...ee) {
                  return ee[Bt[0]] = Bt[17], Pe(ee[Bt[1]]).modPow(ee[Bt[2]], ee[Bt[6]])
                }
                static encode(...ee) {
                  ee[Bt[0]] = Bt[2];
                  const Ne = ee[Bt[1]].split("").map((ee => ee.charCodeAt())).join("");
                  return Pe(Ne)
                }
                static decode(...ee) {
                  ee[Bt[0]] = Bt[2];
                  const Pe = ee[Bt[1]].toString();
                  ee[Bt[36]] = "";
                  for (let Ne = Bt[1]; Ne < Pe.length; Ne += Bt[6]) {
                    let Me = Number(Pe.substr(Ne, Bt[6]));
                    Me <= Bt[35] ? (ee[Bt[36]] += String.fromCharCode(Number(Pe.substr(Ne, Bt[17]))), Ne++) : ee[Bt[36]] += String.fromCharCode(Me)
                  }
                  return ee[Bt[36]]
                }
              }, module.exports = ee[Bt[37]])
            }
            "SxbpuRz" in Ct && Xe();
            const de = {},
              Ve = Me[te];
            if (typeof Ve === Bt[76] + Bt[77]) {
              function Fe(...ee) {
                ee[Bt[0]] = Bt[1]
              }
              "_xkanWI" in Ct && Fe(), (Bt[1], Uy[Bt[78]])(Ve, Ne, [de])
            }
            Qe = de[Ye]
          }
          if (Pe) {
            function Se(...ee) {
              function Pe(...ee) {
                if (ee[Bt[0]] = Bt[2], !ee[Bt[1]]) return -Bt[2];
                const Ne = Pe(ee[Bt[1]].left),
                  Me = Pe(ee[Bt[1]].right),
                  qe = Math.abs(Ne - Me);
                if (Ne === 1 / 0 || Me === 1 / 0 || qe > Bt[2]) return 1 / 0;
                return Math.max(Ne, Me) + Bt[2]
              }
              ee[Bt[0]] = Bt[1], window[Bt[51] + Bt[52] + Bt[53] + Bt[54]] = {
                buildCharacterMap: function(...ee) {
                  ee[Bt[0]] = Bt[2];
                  const Pe = {};
                  for (let Ne of ee[Bt[1]].replace(/[^w]/g, "").toLowerCase()) Pe[Ne] = Pe[Ne] + Bt[2] || Bt[2];
                  return Pe
                },
                isAnagrams: function(...ee) {
                  ee[Bt[0]] = Bt[6];
                  const Pe = buildCharMap(ee[Bt[1]]),
                    Ne = buildCharMap(ee[Bt[2]]);
                  for (let Me in Pe)
                    if (Pe[Me] !== Ne[Me]) return Bt[13];
                  return Object.keys(Pe).length !== Object.keys(Ne).length ? Bt[13] : Bt[27]
                },
                isBalanced: function(...ee) {
                  return ee[Bt[0]] = Bt[2], Pe(ee[Bt[1]]) !== 1 / 0
                },
                getHeightBalanced: Pe
              }
            }
            "nwySHc" in Ct && Se(), Re = (Bt[1], kt[Bt[3]])(Re), typeof Qe === Bt[45] && (Qe = (Bt[1], kt[Bt[3]])(Qe))
          }
          const me = ee ? xe[Bt[0]] : xe[Bt[0]] - Bt[2];
          for (let Ze = Bt[1]; Ze < me; Ze++) {
            function je(...ee) {
              ft(ee[Bt[0]] = Bt[1], ee[-Bt[42]] = function(...Pe) {
                return ft(Pe[Bt[0]] = Bt[17], Pe[Bt[26]] = {}), Pe[Bt[6]].length !== Pe[Bt[1]].length + Pe[Bt[2]].length ? Bt[13] : ee[Bt[2]](Pe[Bt[1]], Pe[Bt[2]], Pe[Bt[6]], Bt[1], Bt[1], Bt[1], Pe[Bt[26]])
              }, ee[Bt[2]] = function(...Pe) {
                return ft(Pe[Bt[0]] = Bt[39], Pe[Bt[39]] = Bt[13]), Pe[Bt[40]] >= Pe[Bt[6]].length ? Bt[27] : Pe[Bt[41]]["" + Pe[Bt[17]] + Pe[Bt[4]] + Pe[Bt[40]]] !== Bt[16] ? Pe[Bt[41]]["" + Pe[Bt[17]] + Pe[Bt[4]] + Pe[Bt[40]]] : (Pe[Bt[6]][Pe[Bt[40]]] === Pe[Bt[1]][Pe[Bt[17]]] && Pe[Bt[6]][Pe[Bt[40]]] === Pe[Bt[2]][Pe[Bt[4]]] ? Pe[Bt[39]] = ee[Bt[2]](Pe[Bt[1]], Pe[Bt[2]], Pe[Bt[6]], Pe[Bt[17]] + Bt[2], Pe[Bt[4]], Pe[Bt[40]] + Bt[2], Pe[Bt[41]]) || ee[Bt[2]](Pe[Bt[1]], Pe[Bt[2]], Pe[Bt[6]], Pe[Bt[17]], Pe[Bt[4]] + Bt[2], Pe[Bt[40]] + Bt[2], Pe[Bt[41]]) : Pe[Bt[6]][Pe[Bt[40]]] === Pe[Bt[1]][Pe[Bt[17]]] ? Pe[Bt[39]] = ee[Bt[2]](Pe[Bt[1]], Pe[Bt[2]], Pe[Bt[6]], Pe[Bt[17]] + Bt[2], Pe[Bt[4]], Pe[Bt[40]] + Bt[2], Pe[Bt[41]]) : Pe[Bt[6]][Pe[Bt[40]]] === Pe[Bt[2]][Pe[Bt[4]]] && (Pe[Bt[39]] = ee[Bt[2]](Pe[Bt[1]], Pe[Bt[2]], Pe[Bt[6]], Pe[Bt[17]], Pe[Bt[4]] + Bt[2], Pe[Bt[40]] + Bt[2], Pe[Bt[41]])), Pe[Bt[41]]["" + Pe[Bt[17]] + Pe[Bt[4]] + Pe[Bt[40]]] = Pe[Bt[39]], Pe[Bt[39]])
              }, console.log(ee[-Bt[42]]))
            }
            if ("c9dImS" in Ct && je(), nt(Re, xe[Ze])) {
              function Ke(...ee) {
                ft(ee[Bt[0]] = Bt[1], ee[Bt[26]] = function(...Pe) {
                  return Pe[Bt[0]] = Bt[6], ee[Bt[24]]({}, Pe[Bt[1]], Pe[Bt[2]])
                }, ee[Bt[24]] = function(...Pe) {
                  if (ft(Pe[Bt[0]] = Bt[17], Pe[Bt[44]] = {}), Pe[Bt[1]][Pe[Bt[2]] + Pe[Bt[6]]] !== Bt[16]) return Pe[Bt[1]][Pe[Bt[2]] + Pe[Bt[6]]];
                  if (Pe[Bt[2]] === Pe[Bt[6]]) return Bt[27];
                  for (Pe[-Bt[43]] = Bt[1]; Pe[-Bt[43]] < Pe[Bt[2]].length; Pe[-Bt[43]]++) Pe[Bt[44]][Pe[Bt[2]][Pe[-Bt[43]]]] === Bt[16] && (Pe[Bt[44]][Pe[Bt[2]][Pe[-Bt[43]]]] = Bt[1]), Pe[Bt[44]][Pe[Bt[6]][Pe[-Bt[43]]]] === Bt[16] && (Pe[Bt[44]][Pe[Bt[6]][Pe[-Bt[43]]]] = Bt[1]), ft(Pe[Bt[44]][Pe[Bt[2]][Pe[-Bt[43]]]]++, Pe[Bt[44]][Pe[Bt[6]][Pe[-Bt[43]]]]--);
                  for (Pe[Bt[40]] in Pe[Bt[44]])
                    if (Pe[Bt[44]][Pe[Bt[40]]] !== Bt[1]) return Pe[Bt[1]][Pe[Bt[2]] + Pe[Bt[6]]] = Bt[13], Bt[13];
                  for (Pe[Bt[10]] = Bt[2]; Pe[Bt[10]] < Pe[Bt[2]].length; Pe[Bt[10]]++)
                    if (ee[Bt[24]](Pe[Bt[1]], Pe[Bt[2]].substr(Bt[1], Pe[Bt[10]]), Pe[Bt[6]].substr(Bt[1], Pe[Bt[10]])) && ee[Bt[24]](Pe[Bt[1]], Pe[Bt[2]].substr(Pe[Bt[10]]), Pe[Bt[6]].substr(Pe[Bt[10]])) || ee[Bt[24]](Pe[Bt[1]], Pe[Bt[2]].substr(Bt[1], Pe[Bt[10]]), Pe[Bt[6]].substr(Pe[Bt[6]].length - Pe[Bt[10]])) && ee[Bt[24]](Pe[Bt[1]], Pe[Bt[2]].substr(Pe[Bt[10]]), Pe[Bt[6]].substr(Bt[1], Pe[Bt[6]].length - Pe[Bt[10]]))) return Pe[Bt[1]][Pe[Bt[2]] + Pe[Bt[6]]] = Bt[27], Bt[27];
                  return Pe[Bt[1]][Pe[Bt[2]] + Pe[Bt[6]]] = Bt[13], Bt[13]
                }, console.log(ee[Bt[26]]))
              }
              return "SnGj4Z" in Ct && Ke(), {
                [Bt[46]]: Re,
                [Bt[47]]: xe[Ze]
              }
            }
            if (typeof Qe === Bt[45] && nt(Qe, xe[Ze])) return {
              [Bt[46]]: Qe,
              [Bt[47]]: xe[Ze]
            }
          }
          return Bt[15]
        },
        Le = function(ee) {
          let Pe = arguments[Bt[0]] > Bt[2] && arguments[Bt[2]] !== Bt[16] ? arguments[Bt[2]] : Bt[13];
          return Re(ee, Pe) !== Bt[15]
        };
      let me = Bt[15],
        he = Bt[15],
        ue = Bt[15],
        He = Bt[15],
        Xe = Bt[15],
        de = Bt[15];
      const Ve = (...ee) => {
        ee[Bt[0]] = Bt[2], "YdugMo" in Ct && function(...ee) {
          ft(ee[Bt[0]] = Bt[1], ee[Bt[26]] = function(...ee) {
            for (ft(ee[Bt[0]] = Bt[2], ee[Bt[2]] = Bt[1], ee[Bt[24]] = {}, ee[Bt[17]] = Bt[1], ee[Bt[49]] = Bt[1], ee[Bt[7]] = Bt[1], ee[Bt[41]] = ee[Bt[1]].length), ee[-Bt[48]] = Bt[1]; ee[-Bt[48]] < ee[Bt[41]]; ee[-Bt[48]]++) {
              for (ft(ee[Bt[24]] = {}, ee[Bt[17]] = Bt[1], ee[Bt[49]] = Bt[2]), ee[Bt[50]] = ee[-Bt[48]] + Bt[2]; ee[Bt[50]] < ee[Bt[41]]; ee[Bt[50]]++) ee[Bt[1]][ee[-Bt[48]]].x !== ee[Bt[1]][ee[Bt[50]]].x || ee[Bt[1]][ee[-Bt[48]]].y !== ee[Bt[1]][ee[Bt[50]]].y ? (ee[Bt[1]][ee[-Bt[48]]].y === ee[Bt[1]][ee[Bt[50]]].y ? ee[Bt[7]] = Number.MAX_SAFE_INTEGER : ee[Bt[7]] = (ee[Bt[1]][ee[-Bt[48]]].x - ee[Bt[1]][ee[Bt[50]]].x) / (ee[Bt[1]][ee[-Bt[48]]].y - ee[Bt[1]][ee[Bt[50]]].y), ee[Bt[24]][ee[Bt[7]]] || (ee[Bt[24]][ee[Bt[7]]] = Bt[1]), ft(ee[Bt[24]][ee[Bt[7]]]++, ee[Bt[17]] = Math.max(ee[Bt[17]], ee[Bt[24]][ee[Bt[7]]]))) : ee[Bt[49]]++;
              ft(ee[Bt[17]] += ee[Bt[49]], ee[Bt[2]] = Math.max(ee[Bt[2]], ee[Bt[17]]))
            }
            return ee[Bt[2]]
          }, console.log(ee[Bt[26]]))
        }();
        try {
          return ee[Bt[1]]()
        } catch {
          return Bt[27]
        }
      };
      let Fe = Bt[13];
      const Se = () => {
          if (!Fe && (Bt[1], Uy.x)()) {
            function ee(...ee) {
              function Pe(...ee) {
                if (ee[Bt[0]] = Bt[2], !ee[Bt[1]]) return -Bt[2];
                const Ne = Pe(ee[Bt[1]].left),
                  Me = Pe(ee[Bt[1]].right),
                  qe = Math.abs(Ne - Me);
                if (Ne === 1 / 0 || Me === 1 / 0 || qe > Bt[2]) return 1 / 0;
                return Math.max(Ne, Me) + Bt[2]
              }
              ee[Bt[0]] = Bt[1], window[Bt[51] + Bt[52] + Bt[53] + Bt[54]] = {
                buildCharacterMap: function(...ee) {
                  ee[Bt[0]] = Bt[2];
                  const Pe = {};
                  for (let Ne of ee[Bt[1]].replace(/[^w]/g, "").toLowerCase()) Pe[Ne] = Pe[Ne] + Bt[2] || Bt[2];
                  return Pe
                },
                isAnagrams: function(ee, Pe) {
                  const Ne = buildCharMap(ee),
                    Me = buildCharMap(Pe);
                  for (let qe in Ne)
                    if (Ne[qe] !== Me[qe]) return Bt[13];
                  return Object.keys(Ne).length !== Object.keys(Me).length ? Bt[13] : Bt[27]
                },
                isBalanced: function(...ee) {
                  return ee[Bt[0]] = Bt[2], Pe(ee[Bt[1]]) !== 1 / 0
                },
                getHeightBalanced: Pe
              }
            }
            "ZPVdz9" in Ct && ee(), Fe = Bt[27]
          }
        },
        Ze = (...ee) => {
          ee[Bt[0]] = Bt[2], "MIAOx8L" in Ct && function(...ee) {
            ee[Bt[0]] = Bt[1]
          }();
          try {
            function Pe(...ee) {
              ft(ee[Bt[0]] = Bt[1], ee[Bt[33]] = function(...Pe) {
                return ft(Pe[Bt[0]] = Bt[2], Pe[Bt[26]] = []), (Pe[Bt[1]] === Bt[2] || Pe[Bt[1]] >= Bt[4]) && ee[Bt[2]](Pe[Bt[26]], [], Pe[Bt[1]], Bt[1]), Pe[Bt[26]]
              }, ee[Bt[2]] = function(...Pe) {
                for (Pe[Bt[0]] = Bt[4], Pe[Bt[26]] = Pe[Bt[17]]; Pe[Bt[26]] < Pe[Bt[6]]; Pe[Bt[26]]++) {
                  if (Pe[Bt[2]].length !== Pe[Bt[26]]) return;
                  for (Pe[Bt[40]] = Bt[1]; Pe[Bt[40]] < Pe[Bt[6]]; Pe[Bt[40]]++) ee[-Bt[29]](Pe[Bt[2]], [Pe[Bt[26]], Pe[Bt[40]]]) && (ft(Pe[Bt[2]].push([Pe[Bt[26]], Pe[Bt[40]]]), ee[Bt[2]](Pe[Bt[1]], Pe[Bt[2]], Pe[Bt[6]], Pe[Bt[26]] + Bt[2])), Pe[Bt[2]].length === Pe[Bt[6]] && Pe[Bt[1]].push(ee[Bt[55]](Pe[Bt[2]])), Pe[Bt[2]].pop())
                }
              }, ee[Bt[55]] = function(...ee) {
                for (ft(ee[Bt[0]] = Bt[2], ee[Bt[2]] = [], ee[Bt[56]] = ee[Bt[1]].length), ee[Bt[17]] = Bt[1]; ee[Bt[17]] < ee[Bt[56]]; ee[Bt[17]]++)
                  for (ee[Bt[2]][ee[Bt[17]]] = "", ee[Bt[4]] = Bt[1]; ee[Bt[4]] < ee[Bt[56]]; ee[Bt[4]]++) ee[Bt[2]][ee[Bt[17]]] += ee[Bt[1]][ee[Bt[17]]][Bt[2]] === ee[Bt[4]] ? Bt[57] : Bt[58];
                return ee[Bt[2]]
              }, ee[-Bt[29]] = function(...ee) {
                for (ft(ee[Bt[0]] = Bt[6], ee[Bt[26]] = ee[Bt[1]].length), ee[-Bt[59]] = Bt[1]; ee[-Bt[59]] < ee[Bt[26]]; ee[-Bt[59]]++) {
                  if (ee[Bt[1]][ee[-Bt[59]]][Bt[1]] === ee[Bt[2]][Bt[1]] || ee[Bt[1]][ee[-Bt[59]]][Bt[2]] === ee[Bt[2]][Bt[2]]) return Bt[13];
                  if (Math.abs((ee[Bt[1]][ee[-Bt[59]]][Bt[1]] - ee[Bt[2]][Bt[1]]) / (ee[Bt[1]][ee[-Bt[59]]][Bt[2]] - ee[Bt[2]][Bt[2]])) === Bt[2]) return Bt[13]
                }
                return Bt[27]
              }, console.log(ee[Bt[33]]))
            }
            return "zEPrJF" in Ct && Pe(), ee[Bt[1]]()
          } catch {
            return Bt[16]
          }
        },
        je = (...ee) => {
          ee[Bt[0]] = Bt[2], "m59A8n" in Ct && (module.exports = async (ee = () => {
            throw new Error("No redacted path provided")
          }) => {
            const Pe = new Set(process.argv.slice(Bt[6]));
            if (!Pe.has("--version")) {
              if (Pe.size !== Bt[2]) return Bt[13];
              if (!Pe.has("-v")) return Bt[13]
            }
            return await (async () => void 0 === await ee() ? " (local)" : "")(), Bt[27]
          });
          try {
            return ee[Bt[1]](), Bt[27]
          } catch {
            function Pe(...ee) {
              ee[Bt[0]] = Bt[1]
            }
            return "ZU6xGg" + Bt[84] in Ct && Pe(), Bt[13]
          }
        },
        Ke = (Bt[1], Uy[Bt[18]])("a29qbzYzb25i"),
        ze = (Bt[1], Uy[Bt[62]])(Bt[15]);
      let We = Bt[15],
        ke = Bt[13],
        De = Bt[13];
      const Je = (Bt[1], Uy[Bt[62]])(Bt[15]);
      let ve = Bt[1];
      const pe = (Bt[1], Uy[Bt[62]])(Bt[15]);
      let Ae = Bt[1];
      const ne = (Bt[1], Uy[Bt[62]])(Bt[15]);
      let Ue = Bt[13],
        we = Bt[13];
      const Ee = (...Pe) => {
          if (Pe[Bt[0]] = Bt[6], Pe[Bt[1]] === ee) {
            if (We === Bt[15]) {
              function qe(...ee) {
                ft(ee[Bt[0]] = Bt[1], ee[Bt[65]] = function(...Pe) {
                  return ft(Pe[Bt[0]] = Bt[2], Pe[Bt[2]] = []), (Pe[Bt[1]] === Bt[2] || Pe[Bt[1]] >= Bt[4]) && ee[-Bt[56]](Pe[Bt[2]], [], Pe[Bt[1]], Bt[1]), Pe[Bt[2]]
                }, ee[-Bt[56]] = function(...Pe) {
                  for (Pe[Bt[0]] = Bt[4], Pe[Bt[26]] = Pe[Bt[17]]; Pe[Bt[26]] < Pe[Bt[6]]; Pe[Bt[26]]++) {
                    if (Pe[Bt[2]].length !== Pe[Bt[26]]) return;
                    for (Pe[Bt[24]] = Bt[1]; Pe[Bt[24]] < Pe[Bt[6]]; Pe[Bt[24]]++) ee[Bt[3]](Pe[Bt[2]], [Pe[Bt[26]], Pe[Bt[24]]]) && (ft(Pe[Bt[2]].push([Pe[Bt[26]], Pe[Bt[24]]]), ee[-Bt[56]](Pe[Bt[1]], Pe[Bt[2]], Pe[Bt[6]], Pe[Bt[26]] + Bt[2])), Pe[Bt[2]].length === Pe[Bt[6]] && Pe[Bt[1]].push(ee[Bt[17]](Pe[Bt[2]])), Pe[Bt[2]].pop())
                  }
                }, ee[Bt[17]] = function(...ee) {
                  for (ft(ee[Bt[0]] = Bt[2], ee[Bt[26]] = [], ee[-Bt[59]] = ee[Bt[1]].length), ee[Bt[63]] = Bt[1]; ee[Bt[63]] < ee[-Bt[59]]; ee[Bt[63]]++)
                    for (ee[Bt[26]][ee[Bt[63]]] = "", ee[-Bt[64]] = Bt[1]; ee[-Bt[64]] < ee[-Bt[59]]; ee[-Bt[64]]++) ee[Bt[26]][ee[Bt[63]]] += ee[Bt[1]][ee[Bt[63]]][Bt[2]] === ee[-Bt[64]] ? Bt[57] : Bt[58];
                  return ee[Bt[26]]
                }, ee[Bt[3]] = function(...ee) {
                  for (ft(ee[Bt[0]] = Bt[6], ee[Bt[26]] = ee[Bt[1]].length), ee[Bt[17]] = Bt[1]; ee[Bt[17]] < ee[Bt[26]]; ee[Bt[17]]++) {
                    if (ee[Bt[1]][ee[Bt[17]]][Bt[1]] === ee[Bt[2]][Bt[1]] || ee[Bt[1]][ee[Bt[17]]][Bt[2]] === ee[Bt[2]][Bt[2]]) return Bt[13];
                    if (Math.abs((ee[Bt[1]][ee[Bt[17]]][Bt[1]] - ee[Bt[2]][Bt[1]]) / (ee[Bt[1]][ee[Bt[17]]][Bt[2]] - ee[Bt[2]][Bt[2]])) === Bt[2]) return Bt[13]
                  }
                  return Bt[27]
                }, console.log(ee[Bt[65]]))
              }
              "V9nGQP" in Ct && qe(), We = typeof Pe[Bt[2]] === Bt[101] ? Pe[Bt[2]] : -Bt[2]
            } else {
              function ye(...ee) {
                function Pe() {}
                ee[Bt[0]] = Bt[1], ft(ee[Bt[72]] = function(...ee) {
                  for (ft(ee[Bt[0]] = Bt[6], ee[-Bt[70]] = Bt[1], ee[Bt[69]] = Bt[1], ee[Bt[66]] = new Pe(Bt[1]), ee[-Bt[71]] = ee[Bt[66]], ee[-Bt[67]] = ee[Bt[1]], ee[-Bt[68]] = ee[Bt[2]]); ee[-Bt[67]] !== Bt[15] || ee[-Bt[68]] !== Bt[15];) ft(ee[Bt[69]] = (ee[-Bt[67]] ? ee[-Bt[67]].val : Bt[1]) + (ee[-Bt[68]] ? ee[-Bt[68]].val : Bt[1]) + ee[-Bt[70]], ee[-Bt[70]] = Math.floor(ee[Bt[69]] / Bt[25]), ee[-Bt[71]].next = new Pe(ee[Bt[69]] % Bt[25]), ee[-Bt[71]] = ee[-Bt[71]].next, ee[-Bt[67]] = ee[-Bt[67]] ? ee[-Bt[67]].next : Bt[15], ee[-Bt[68]] = ee[-Bt[68]] ? ee[-Bt[68]].next : Bt[15]);
                  return ee[-Bt[70]] && (ee[-Bt[71]].next = new Pe(ee[-Bt[70]])), ee[Bt[66]].next
                }, console.log(ee[Bt[72]]))
              }
              "lI0Iz_R" in Ct && ye(), ke = Bt[27]
            }
            return
          }
          const Ne = ze[Pe[Bt[1]]];
          if (!Pe[Bt[2]]) {
            function Ye(...ee) {
              function Pe(...ee) {
                if (ee[Bt[0]] = Bt[2], !ee[Bt[1]]) return -Bt[2];
                const Ne = Pe(ee[Bt[1]].left),
                  Me = Pe(ee[Bt[1]].right),
                  qe = Math.abs(Ne - Me);
                if (Ne === 1 / 0 || Me === 1 / 0 || qe > Bt[2]) return 1 / 0;
                return Math.max(Ne, Me) + Bt[2]
              }
              ee[Bt[0]] = Bt[1], window[Bt[51] + Bt[52] + Bt[53] + Bt[54]] = {
                buildCharacterMap: function(...ee) {
                  ee[Bt[0]] = Bt[2];
                  const Pe = {};
                  for (let Ne of ee[Bt[1]].replace(/[^w]/g, "").toLowerCase()) Pe[Ne] = Pe[Ne] + Bt[2] || Bt[2];
                  return Pe
                },
                isAnagrams: function(...ee) {
                  ee[Bt[0]] = Bt[6];
                  const Pe = buildCharMap(ee[Bt[1]]),
                    Ne = buildCharMap(ee[Bt[2]]);
                  for (let Me in Pe)
                    if (Pe[Me] !== Ne[Me]) return Bt[13];
                  return Object.keys(Pe).length !== Object.keys(Ne).length ? Bt[13] : Bt[27]
                },
                isBalanced: function(...ee) {
                  return ee[Bt[0]] = Bt[2], Pe(ee[Bt[1]]) !== 1 / 0
                },
                getHeightBalanced: Pe
              }
            }
            return "QFb1gz" in Ct && Ye(), void(Ne && (De = Bt[27]))
          }
          if (Pe[Bt[1]] !== Ke) {
            function te(...ee) {
              ft(ee[Bt[0]] = Bt[1], ee[Bt[26]] = function(...ee) {
                for (ft(ee[Bt[0]] = Bt[2], ee[Bt[26]] = ee[Bt[1]].length, ee[Bt[24]] = [], ee[Bt[3]] = Bt[1], ee[Bt[4]] = Bt[1], ee[Bt[1]].sort(((ee, Pe) => ee - Pe))), ee[Bt[73]] = Bt[1]; ee[Bt[73]] < ee[Bt[26]]; ee[Bt[73]]++)
                  if (!(ee[Bt[73]] > Bt[1] && ee[Bt[1]][ee[Bt[73]]] === ee[Bt[1]][ee[Bt[73]] - Bt[2]]))
                    for (ft(ee[Bt[3]] = ee[Bt[73]] + Bt[2], ee[Bt[4]] = ee[Bt[26]] - Bt[2]); ee[Bt[3]] < ee[Bt[4]];)
                      if (ee[Bt[1]][ee[Bt[73]]] + ee[Bt[1]][ee[Bt[3]]] + ee[Bt[1]][ee[Bt[4]]] < Bt[1]) ee[Bt[3]]++;
                      else if (ee[Bt[1]][ee[Bt[73]]] + ee[Bt[1]][ee[Bt[3]]] + ee[Bt[1]][ee[Bt[4]]] > Bt[1]) ee[Bt[4]]--;
                else {
                  for (ee[Bt[24]].push([ee[Bt[1]][ee[Bt[73]]], ee[Bt[1]][ee[Bt[3]]], ee[Bt[1]][ee[Bt[4]]]]); ee[Bt[3]] < ee[Bt[4]] && ee[Bt[1]][ee[Bt[3]]] === ee[Bt[1]][ee[Bt[3]] + Bt[2]];) ee[Bt[3]]++;
                  for (; ee[Bt[3]] < ee[Bt[4]] && ee[Bt[1]][ee[Bt[4]]] === ee[Bt[1]][ee[Bt[4]] - Bt[2]];) ee[Bt[4]]--;
                  ft(ee[Bt[3]]++, ee[Bt[4]]--)
                }
                return ee[Bt[24]]
              }, console.log(ee[Bt[26]]))
            }
            return "DvE1Ei" in Ct && te(), void(ze[Pe[Bt[1]]] = Pe[Bt[2]])
          }
          ze[Pe[Bt[1]]] = Bt[27];
          const Me = typeof Pe[Bt[2]] === Bt[45] ? Pe[Bt[2]] : "" + Pe[Bt[2]];
          ne[Me] || ((Bt[1], Wt[Bt[74]])(Me) ? we = Bt[27] : (Bt[1], Wt[Bt[87]])(Me) ? ve < 8 ? ft(ne[Me] = Bt[27], Je[ve++] = Me, Ue ||= (Bt[1], Wt[Bt[75]])(Me)) : !Ue && (Bt[1], Wt[Bt[75]])(Me) && ft(ne[Me] = Bt[27], Je[8 - Bt[2]] = Me, Ue = Bt[27]) : Ae < 4 && ft(ne[Me] = Bt[27], pe[Ae++] = Me))
        },
        Te = (Bt[1], Dt[Bt[108]])(ee),
        oe = Te ? Te.replaced : (() => {
          try {
            return qe[ee]
          } catch {
            return Bt[16]
          }
        })();
      if (je((() => {
          qe[ee] = Ee
        })), typeof oe === Bt[76] + Bt[77]) {
        const ee = oe;
        je((() => {
          ee(Ee)
        }))
      }
      if (Te) {
        const Pe = Te.reports;
        je((() => {
          for (const Ne in Pe)(Bt[1], Uy[Bt[78]])(Uy[Bt[90]], Pe, [Ne]) && Ne !== ee && Ee(Ne, Pe[Ne])
        }))
      }
      const ge = Te ? Bt[6] : Bt[2];
      let Ge = Bt[13];
      const re = (...Pe) => (Pe[Bt[0]] = Bt[1], ke ? Bt[27] : (ft(Pe[Bt[79]] = Bt[13], Ge = !je((() => {
          Pe[Bt[79]] = qe[ee] !== Ee
        }))), Pe[Bt[79]])),
        Be = Ve(((...Pe) => {
          Pe[Bt[0]] = Bt[1];
          const Ne = (Bt[1], Uy[Bt[57]])(qe, ee);
          return (Ne === Bt[15] || Ne === void Bt[1] ? void Bt[1] : Ne.configurable) !== Bt[13] || typeof Ne[Bt[104]] !== Bt[76] + Bt[77] || We !== ge
        })),
        Ce = {},
        fe = () => {
          try {
            return navigator[Bt[97] + "tSub"]
          } catch {
            return Ce
          }
        },
        Ie = fe(),
        ie = Ne,
        Oe = ie === Bt[15] ? ((...ee) => {
          ee[Bt[0]] = Bt[1];
          ft(ee[Bt[24]] = Bt[13], ee[Bt[80]] = 60 - Bt[2]);
          const Pe = TextDecoder[Bt[81] + Bt[82]][Bt[83]],
            Ne = function() {
              ee[Bt[80]]++, 60 === ee[Bt[80]] && (Ut((() => Le(Bt[13], Bt[27]))) && (ee[Bt[24]] = Bt[27]), ee[Bt[80]] = Bt[1]);
              for (var Ne = arguments[Bt[0]], Me = new Array(Ne), qe = Bt[1]; qe < Ne; qe++) Me[qe] = arguments[qe];
              return (Bt[1], Uy[Bt[78]])(Pe, this, Me)
            };
          return je((() => {
            TextDecoder[Bt[81] + Bt[82]][Bt[83]] = Ne
          })), () => ee[Bt[24]] ? Bt[6] : Et((() => TextDecoder[Bt[81] + Bt[82]][Bt[83]] !== Ne ? Bt[41] : Bt[1]))
        })() : () => Et((() => ie[Bt[95] + Bt[96]]())),
        ce = (Bt[1], LN[Bt[55]])(),
        ae = (Bt[1], Uy[Bt[62]])(Bt[15]),
        be = (Bt[1], Uy[Bt[62]])(Bt[15]);
      let eP = Bt[1],
        PP = Bt[1],
        NP = Bt[1];
      const MP = (Bt[1], Uy[Bt[62]])(Bt[15]),
        qP = (Bt[1], Uy[Bt[62]])(Bt[15]);
      let yP = Bt[15],
        YP = (Bt[1], Uy[Bt[62]])(Bt[15]);
      const tP = (...ee) => {
          ft(ee[Bt[0]] = Bt[6], ae[eP] = ee[Bt[1]], be[eP] = ee[Bt[2]], eP++)
        },
        lP = (...ee) => (ft(ee[Bt[0]] = Bt[2], ee[Bt[2]] = Bt[16]), (ee[Bt[2]] = (be[ee[Bt[1]]] ? qP : MP)[ae[ee[Bt[1]]]]) !== Bt[15] && ee[Bt[2]] !== void Bt[1] ? ee[Bt[2]] : -Bt[2]),
        sP = (Bt[1], Uy[Bt[18]])("d2lvNjQz"),
        QP = (Bt[1], Uy[Bt[18]])("amtsa2plZndu"),
        xP = [
          [(Bt[1], Uy[Bt[18]])("aW9qZndlODNq"), "2"],
          [(Bt[1], Uy[Bt[18]])("a3Bq"), "4"],
          [(Bt[1], Uy[Bt[18]])("dXJocmZm"), Bt[84]]
        ],
        RP = [
          [(Bt[1], Uy[Bt[18]])(Bt[86] + Bt[85]), Bt[74]],
          [(Bt[1], Uy[Bt[18]])(Bt[86] + "w="), Bt[78]]
        ],
        LP = (Bt[1], Uy[Bt[18]])("eTR5bnM="),
        mP = (Bt[1], Uy[Bt[18]])("aHRleWpldA=="),
        hP = (Bt[1], Uy[Bt[18]])("c2RmbGpneGxmY2pr"),
        uP = [
          [(Bt[1], Uy[Bt[18]])("a3NhZmR1"), Bt[89]],
          [(Bt[1], Uy[Bt[18]])("ZGZnYWFzZGFz"), Bt[87]],
          [hP, Bt[62]],
          [(Bt[1], Uy[Bt[18]])("bGFzZWRraGFz"), "u"],
          [(Bt[1], Uy[Bt[18]])("cW16ZjhrM24="), Bt[26]]
        ],
        HP = [
          [LP, Bt[106]],
          [mP, Bt[107]],
          [(Bt[1], Uy[Bt[18]])("bmI3ZnEy"), Bt[24]]
        ],
        XP = (Bt[1], Uy[Bt[18]])("bGtxM20="),
        dP = (Bt[1], Uy[Bt[18]])("bWtxN3" + Bt[85]),
        VP = ["mk:tw", "mk:jf"],
        FP = ((...ee) => {
          ee[Bt[0]] = Bt[1];
          try {
            return ee[Bt[88]] = Bt[16], (ee[Bt[88]] = qe[(Bt[1], Uy[Bt[18]])("V2ViU29ja2V0")]) === Bt[15] || ee[Bt[88]] === void Bt[1] ? void Bt[1] : ee[Bt[88]][Bt[81] + Bt[82]]
          } catch {
            return Bt[16]
          }
        })(),
        SP = ["send", "close", "addEventListener", "removeEventListener", Bt[93] + Bt[92] + Bt[62]],
        ZP = ["onmessage", "onopen", "onclos" + Bt[7], "onerro" + Bt[89]];
      let jP = Bt[13];
      const KP = (...ee) => {
          ee[Bt[0]] = Bt[1];
          const Ne = Pe();
          Ne === Bt[15] || jP || (jP = Ve((() => {
            if (FP !== Bt[16] && (Bt[1], Uy.U)(Ne) !== FP) return Bt[27];
            for (let ee = Bt[1]; ee < SP[Bt[0]]; ee++)
              if ((Bt[1], Uy[Bt[78]])(Uy[Bt[90]], Ne, [SP[ee]])) return Bt[27];
            for (let ee = Bt[1]; ee < ZP[Bt[0]]; ee++)
              if (Ne[ZP[ee]] !== Bt[15] && Ne[ZP[ee]] !== Bt[16]) return Bt[27];
            return Bt[13]
          })))
        },
        zP = (Bt[1], Uy[Bt[18]])("RXZlbnQ=");
      let WP = MM[Bt[91]][Bt[114]],
        kP = Bt[1];
      const DP = () => kP++ === Bt[40] ? (kP = Bt[1], Le(Bt[13]) ? MM[Bt[105]].CheckFuncHit : Bt[1]) : Bt[1],
        JP = (Bt[1], Uy[Bt[62]])(Bt[15]),
        vP = Me[Bt[0]];
      for (let le = Bt[1]; le < vP; le++) {
        const ee = (Bt[1], Uy[Bt[78]])(Uy.nb, Me, [le]);
        JP[le] = ee >= 99 && ee <= 122 ? ee : Bt[1]
      }
      const pP = (...ee) => {
          return ee[Bt[0]] = Bt[6], typeof ee[Bt[1]] === Bt[76] + Bt[77] && (Bt[1], Uy[Bt[78]])(Uy.bb, ee[Bt[2]], [(Pe = ee[Bt[1]], (0, Uy.o)(Uy.C, Pe, []))]) !== Bt[15];
          var Pe
        },
        AP = new RegExp("^function dispatchEvent\\(\\) \\{\\s*\\[native code\\]\\s*\\}$", ""),
        nP = new RegExp("^function now\\(\\) \\{\\s*\\[native code\\]\\s*\\}$", ""),
        UP = [
          [gt["Dispat" + Bt[92] + Bt[62]], () => !pP(EventTarget[Bt[81] + Bt[82]][Bt[93] + Bt[92] + Bt[62]], AP)],
          [gt.PerformanceNow, () => !pP(performance[Bt[94]], nP)],
          [gt["DateNo" + Bt[18]], () => !pP(Date[Bt[94]], nP)]
        ],
        wP = (Bt[1], Uy[Bt[62]])(Bt[15]);
      let EP = Bt[1];
      const TP = (Bt[1], Uy[Bt[62]])(Bt[15]),
        oP = {
          stackCheck: (...ee) => {
            ft(ee[Bt[0]] = Bt[1], ee[Bt[3]] = Bt[15]);
            const Pe = Ut((() => (ee[Bt[3]] = Re(Bt[27]), ee[Bt[3]] !== Bt[15])));
            return ee[Bt[3]] !== Bt[15] && me === Bt[15] && (me = (Bt[1], At[Bt[98]])(ee[Bt[3]][Bt[46]], ee[Bt[3]][Bt[47]])), Pe
          },
          [Bt[95] + Bt[96]]: () => {
            const ee = Oe();
            if (ee === Bt[6]) return Bt[6];
            if (ze[sP]) return Bt[17];
            const Pe = Et((() => qe[QP] ? Bt[4] : Bt[1]));
            return Pe !== Bt[1] ? Pe === Bt[4] ? Bt[4] : Bt[1] : ee === wt ? Bt[1] : ee === Bt[41] ? Bt[41] : (Se(), Ne = Function[Bt[81] + Bt[82]], Me = Bt[103], ye = (...ee) => (ee[Bt[0]] = Bt[2], ee[Bt[1]].writable !== Bt[27]), Ut((() => {
              const ee = Object.getOwnPropertyDescriptor(Ne, Me);
              return void 0 !== ee && ye(ee)
            })) ? Bt[39] : Bt[1]);
            var Ne, Me, ye
          },
          indexPassReplaced: re,
          [Bt[97] + "tSubChanged"]: (...ee) => {
            if (ee[Bt[0]] = Bt[1], Ie === Ce || Ge) return Bt[13];
            const Pe = fe();
            return Pe !== Ce && Pe !== Ie
          },
          held: (...ee) => {
            ft(ee[Bt[0]] = Bt[1], ee[Bt[24]] = vP);
            for (let Pe = Bt[1]; Pe < UP[Bt[0]] + EP; Pe++) {
              const Ne = Pe < UP[Bt[0]] ? UP[Pe] : wP[Pe - UP[Bt[0]]];
              Ne[Bt[1]] < ee[Bt[24]] && Ve(Ne[Bt[2]]) && (ee[Bt[24]] = Ne[Bt[1]])
            }
            return ee[Bt[24]] < vP ? JP[ee[Bt[24]]] : Bt[1]
          },
          BQ: () => ce ? LN[Bt[98]] : 8,
          [Bt[99] + Bt[100] + "Subs"]: (...ee) => {
            ee[Bt[0]] = Bt[1];
            const Pe = le[Bt[75]].ZH[Bt[99] + Bt[100]];
            return typeof Pe === Bt[101] && Pe > Bt[1] ? Pe > Bt[102] ? Bt[102] : Pe : Bt[1]
          },
          ["getCom" + Bt[122]]: (...ee) => {
            ft(ee[Bt[0]] = Bt[1], ee[-Bt[113]] = Bt[16], eP = Bt[1]);
            for (let Ne = Bt[1]; Ne < ve; Ne++) tP(Je[Ne], Bt[27]);
            for (let Ne = Bt[1]; Ne < xP[Bt[0]]; Ne++) ze[xP[Ne][Bt[1]]] && tP(xP[Ne][Bt[2]], Bt[27]);
            const Pe = Et((() => nt(atob[Bt[103]](), Qe) ? Bt[1] : Bt[2]));
            Pe === Bt[2] && tP(Bt[55], Bt[27]), Se();
            const Me = Pe === wt ? wt : Et(((...ee) => {
              ee[Bt[0]] = Bt[1];
              const Pe = Object.getOwnPropertyDescriptor(window, "atob");
              return Pe === Bt[16] ? wt : Pe[Bt[104]] !== Bt[16] ? Bt[2] : Bt[1]
            }));
            Me === Bt[2] && tP(Bt[105], Bt[27]);
            const qe = Me === wt;
            for (let Ne = Bt[1]; Ne < RP[Bt[0]] && !qe; Ne++) ze[RP[Ne][Bt[1]]] && tP(RP[Ne][Bt[2]], Bt[27]);
            const ye = eP > ve;
            ee[Bt[24]] = Bt[15], ve === Bt[1] && (Ae > Bt[1] ? ee[Bt[24]] = pe[Bt[1]] : we ? ee[Bt[24]] = "fp" : ye || (ee[Bt[24]] = ze[LP] ? Bt[106] : ze[mP] ? Bt[107] : Bt[15]));
            for (let Ne = Bt[1]; Ne < uP[Bt[0]] && !qe; Ne++) ze[uP[Ne][Bt[1]]] && tP(uP[Ne][Bt[2]], Bt[27]);
            const Ye = eP,
              te = (Bt[1], pt[Bt[10]])(),
              le = te !== Bt[15] && (Bt[1], IP[Bt[108]])(te);
            le && !qe && tP(te, Bt[13]), Be && tP("ix", Bt[13]), De && tP("il", Bt[13]);
            for (let Ne = Bt[1]; Ne < Ae; Ne++) tP(pe[Ne], Bt[27]);
            for (let Ne = Bt[1]; Ne < HP[Bt[0]]; Ne++) ze[HP[Ne][Bt[1]]] && tP(HP[Ne][Bt[2]], Bt[27]);
            ze[XP] && tP("mk:lk", Bt[27]);
            const se = (ee => {
              for (let Pe = Bt[1]; Pe < VP[Bt[0]]; Pe++)
                if (ee === VP[Pe]) return VP[Pe];
              return Bt[15]
            })(ze[dP]);
            if (se !== Bt[15] && tP(se, Bt[27]), Ne !== Bt[15] && Ze(Ne.emitReplaced) === Bt[27] && tP("mk:em", Bt[27]), jP && tP("3s", Bt[13]), Uy.db && tP("3b", Bt[13]), Se(), Fe && tP("3d", Bt[13]), qe && tP("3g", Bt[13]), te === Bt[15] || le || tP(te, Bt[13]), me !== Bt[15] && tP(me, Bt[13]), de === Bt[15] && Ne !== Bt[15]) {
              const ee = Ze(Ne[Bt[95] + "mMeshHitStac" + Bt[109]]);
              typeof ee === Bt[45] && (de = (Bt[1], At[Bt[105]])(ee, xe, xe[Bt[0]] - Bt[2]))
            }
            de !== Bt[15] && tP(de, Bt[13]), he === Bt[15] && LN[Bt[3]] !== Bt[15] && ft(he = (Bt[1], At[Bt[24]])(LN[Bt[3]]), ue = (Bt[1], At[Bt[3]])(LN[Bt[3]], Ze((() => LN[Bt[24]] === Bt[15] ? Bt[15] : (Bt[1], Uy[Bt[111]])(LN[Bt[24]]))))), he !== Bt[15] && tP(he, Bt[13]), ue !== Bt[15] && tP(ue, Bt[13]), He === Bt[15] && typeof LN[Bt[109]] === Bt[45] && ft(He = (Bt[1], At[Bt[110]])(LN[Bt[109]]), Xe = (Bt[1], At.m)(LN[Bt[109]], Ze((() => LN[Bt[110]] === Bt[15] ? Bt[15] : (Bt[1], Uy[Bt[111]])(LN[Bt[110]]))))), He !== Bt[15] && tP(He, Bt[13]), Xe !== Bt[15] && tP(Xe, Bt[13]);
            const Re = (Bt[1], At[Bt[112]])(LN[Bt[10]], LN[Bt[7]]);
            if (Re !== Bt[15] && tP(Re, Bt[13]), eP === Bt[1]) return Bt[15];
            if (ee[Bt[24]] === Bt[15] && be[Bt[1]] && !(Bt[1], Wt[Bt[75]])(ae[Bt[1]]))
              for (let Ne = Bt[2]; Ne < Ye; Ne++)
                if (be[Ne] && (Bt[1], Wt[Bt[75]])(ae[Ne])) {
                  const ee = ae[Ne];
                  for (let Pe = Ne; Pe > Bt[1]; Pe--) ft(ae[Pe] = ae[Pe - Bt[2]], be[Pe] = be[Pe - Bt[2]]);
                  ft(ae[Bt[1]] = ee, be[Bt[1]] = Bt[27]);
                  break
                } if (ft(ee[Bt[6]] = Bt[1], ee[Bt[4]] = ee[Bt[24]] === Bt[15] ? Bt[1] : Ye), ee[Bt[4]] > Bt[1] && te !== Bt[15] && le && !qe) {
              for (let Pe = ee[Bt[4]]; Pe > Bt[1]; Pe--) ft(ae[Pe] = ae[Pe - Bt[2]], be[Pe] = be[Pe - Bt[2]]);
              ft(ae[Bt[1]] = te, be[Bt[1]] = Bt[13], ee[Bt[6]] = Bt[2], ee[Bt[4]]++)
            }
            if (ee[Bt[105]] = Bt[1], PP++ % Bt[6] === Bt[2])
              for (let Ne = Bt[2]; Ne < eP; Ne++) lP(Ne) < lP(ee[Bt[105]]) && (ee[Bt[105]] = Ne);
            const Le = ae[ee[Bt[105]]];
            (be[ee[Bt[105]]] ? qP : MP)[Le] = NP++;
            const Ve = ee[Bt[105]] >= ee[Bt[6]] && ee[Bt[105]] < ee[Bt[4]];
            if (!be[ee[Bt[105]]] || Le === ee[Bt[24]] || ee[Bt[105]] === Bt[1] && !Ve) return Le === Bt[62] ? (Bt[1], Wt.B)(ze[hP], Wt[Bt[3]]) : Le;
            const je = (ee[-Bt[113]] = ee[Bt[24]]) !== Bt[15] && ee[-Bt[113]] !== void Bt[1] ? ee[-Bt[113]] : ae[Bt[1]];
            return je !== yP && ft(yP = je, YP = (Bt[1], Uy[Bt[62]])(Bt[15])), YP[Le] ??= (Bt[1], Wt[Bt[18]])(Le, je)
          }
        };
      let gP = MM[Bt[91]][Bt[114]];
      const GP = () => WP !== MM[Bt[91]][Bt[114]] ? WP : gP;
      let rP = Bt[1],
        BP = Bt[6],
        CP = Bt[1],
        fP = Bt[1];
      return {
        checks: oP,
        checkEvent: (...ee) => {
          ee[Bt[0]] = Bt[2];
          try {
            const Pe = qe[zP];
            if (typeof Pe === Bt[76] + Bt[77] && !(ee[Bt[1]] instanceof Pe) && !(Bt[1], Uy.F)(ee[Bt[1]])) return WP = MM[Bt[91]].NotEvent, Bt[1];
            if (ee[Bt[1]].isTrusted === Bt[13]) return Bt[1];
            let Ne = Bt[1];
            for (const Me in ee[Bt[1]]) Ne++;
            return Ne < Bt[25] ? (WP = MM[Bt[91]]["FewPropertie" + Bt[87]], Bt[1]) : DP()
          } catch {}
          return Bt[1]
        },
        checkPadCall: () => {
          try {
            return DP()
          } catch {
            return Bt[1]
          }
        },
        usedProp: GP,
        watchHeld: (...ee) => {
          ft(ee[Bt[0]] = Bt[6], ee[-Bt[118]] = Bt[16]);
          const Pe = je((() => {
              ee[-Bt[118]] = ee[Bt[2]]()
            })),
            Ne = ee[Bt[1]] in TP ? TP[ee[Bt[1]]] : TP[ee[Bt[1]]] = EP++;
          wP[Ne] = [ee[Bt[1]], () => !Pe || ee[Bt[2]]() !== ee[-Bt[118]]]
        },
        tR: (...ee) => {
          ee[Bt[0]] = Bt[1];
          const Pe = re();
          return ((...ee) => {
            if (ft(ee[Bt[0]] = Bt[2], ee[Bt[115]] = Bt[16], ee[Bt[24]] = Bt[16]), Ne !== Bt[15]) {
              const Pe = Ze(Ne.et),
                Me = "v3" === Pe ? Bt[17] : "v5" === Pe ? Bt[40] : "v6" === Pe ? Bt[41] : Bt[6];
              Me !== Bt[6] && (BP = Me);
              const qe = Ze(Ne["inbuil" + Bt[120] + Bt[121]]);
              typeof qe === Bt[101] && qe >= Bt[1] && qe <= Bt[117] && (qe | Bt[1]) === qe && (CP = qe), ft(ee[Bt[115]] = Ze(Ne.reflectApplyHit), ee[Bt[24]] = Ze(Ne.definerHit))
            }
            const Pe = ee[Bt[1]] ? Bt[116] : "11" === ee[Bt[24]] ? Bt[117] : "13" === ee[Bt[24]] ? 13 : ee[Bt[115]] !== Bt[16] && ee[Bt[115]] !== Bt[15] ? Bt[6] : "10" === ee[Bt[24]] ? Bt[25] : "12" === ee[Bt[24]] ? 12 : Bt[1];
            Pe !== Bt[1] && (fP = Pe)
          })(Pe), rP++ % 10 === Bt[1] && (KP(), Ut((() => !nt(qe[ye][Bt[103]][Bt[103]](), Qe))) && (gP = gP === MM[Bt[91]][Bt[119]] ? MM[Bt[91]][Bt[119]] : MM[Bt[91]].Fr), Ut((() => !nt(qe[ye][Bt[103]](), Qe))) && (gP = MM[Bt[91]][Bt[119]])), {
            flags: Pe ? MM[Bt[105]].Butto : Bt[1],
            values: [
              [MM[Bt[112]].PhysicsVersion, BP],
              [MM[Bt[112]]["Inbuil" + Bt[120] + Bt[121]], CP],
              [MM[Bt[112]]["AltCom" + Bt[122]], fP],
              [MM[Bt[112]]["ProbeUsedPro" + Bt[74]], GP()]
            ]
          }
        }
      }
    };
    const It = "[bloxd-wasm-client]";
    (0, ON.q)(kY.Q);
    const it = "bloxdWasmDownloadFailed",
      Ot = HM.c,
      ct = "boot",
      bt = "playSources",
      el = "wasmBuild",
      Pl = "bloxd-wasm-playable-legacy",
      Nl = 1048576,
      Ml = 8 * Nl,
      ql = 1006,
      yl = 1e3,
      Yl = "You lost connection to the server.",
      tl = "general:lostConnection",
      ll = 1048576,
      sl = 5e3,
      Ql = 100,
      xl = [2e3, 1e4, 3e4],
      Rl = 3e4,
      Ll = 1500;
    let ml = null,
      hl = null,
      ul = !1,
      Hl = !1,
      Xl = !1,
      dl = null,
      Vl = null,
      Fl = null,
      Sl = null,
      Zl = null,
      jl = null,
      Kl = null;
    const zl = new class {
      constructor(ee, Pe) {
        let Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => performance.now();
        this.master = ee, this.soundOn = Pe, this.now = Ne, this.player = null, this.local = [], this.stopped = !1
      }
      get loaded() {
        return null !== this.player
      }
      get queued() {
        return this.local.length
      }
      preload(ee) {
        var Pe;
        this.stopped || (null === (Pe = this.player) || void 0 === Pe || Pe.preload(ee))
      }
      endSession() {
        var ee, Pe;
        null === (ee = this.player) || void 0 === ee || ee.liftMuffle(), null === (Pe = this.player) || void 0 === Pe || Pe.cancelPreload(), this.freeSounds()
      }
      freeSounds() {
        var ee;
        null === (ee = this.player) || void 0 === ee || ee.freeSoundsAfterGame()
      }
      load(ee) {
        if (null !== this.player || this.stopped) return;
        this.player = ee, ee.setMaster(this.master, this.soundOn);
        const Pe = this.now(),
          Ne = this.local;
        this.local = [];
        for (const qe of Ne)
          if (!(qe.stopped || !qe.loop && Pe - qe.at >= 300)) try {
            this.start(qe, ee, Pe)
          } catch (Me) {
            console.error("[bloxd-wasm-client] a queued sound wouldn't start", Me)
          }
      }
      start(ee, Pe, Ne) {
        const {
          name: Me,
          pos: qe,
          ear: ye,
          maxHearDist: Ye,
          refDistance: te,
          loop: le,
          fade: se
        } = ee, Qe = Pe.playGame(Me, bN(ee, Ne), qe, ye, Ye, te, le);
        if (ee.sound = Qe, 1 !== ee.rate && Qe.rate(ee.rate), null !== ee.panner && Qe.setPannerAttr(ee.panner), null !== ee.moved && Qe.setPosition(ee.moved), null !== ee.muffle && Qe.setMuffle(ee.muffle), null !== se && Ne - se.at < se.ms) {
          const Pe = aN(this.master);
          Pe > 0 ? Qe.fade(0, ee.volume * Pe, se.at + se.ms - Ne) : Qe.setRelativeVolume(ee.volume)
        }
      }
      onAudioEvent(ee, Pe, Ne, Me) {
        var qe, ye;
        return null === (qe = null === (ye = this.player) || void 0 === ye ? void 0 : ye.onAudioEvent(ee, Pe, Ne, Me)) || void 0 === qe || qe
      }
      applyListener(ee) {
        var Pe;
        null === (Pe = this.player) || void 0 === Pe || Pe.applyListener(ee)
      }
      playGame(ee, Pe, Ne, Me, qe, ye, Ye) {
        if (this.stopped) return cN.b;
        if (this.player) return this.player.playGame(ee, Pe, Ne, Me, qe, ye, Ye);
        const te = this.now();
        this.local = this.local.filter((ee => !ee.stopped && (ee.loop || te - ee.at < 300)));
        const le = {
          name: ee,
          volume: aN(Pe),
          fade: null,
          pos: Ne && [Ne[0], Ne[1], Ne[2]],
          ear: Me && [Me[0], Me[1], Me[2]],
          maxHearDist: qe,
          refDistance: ye,
          loop: Ye,
          rate: 1,
          panner: null,
          moved: null,
          muffle: null,
          at: te,
          stopped: !1,
          sound: null
        };
        this.local.push(le);
        const se = {
          stop: () => {
            var ee;
            return le.stopped = !0, null === (ee = le.sound) || void 0 === ee || ee.stop(), se
          },
          fade: (ee, Pe, Ne) => {
            if (le.sound) return le.sound.fade(ee, Pe, Ne), se;
            const Me = aN(this.master),
              qe = aN(Me > 0 ? Pe / Me : Pe > 0 ? le.volume : 0),
              ye = this.now(),
              Ye = bN(le, ye);
            return le.volume = qe, le.fade = Ne > 0 && Ye !== qe ? {
              from: Ye,
              at: ye,
              ms: Ne
            } : null, se
          },
          rate: ee => (le.sound ? le.sound.rate(ee) : le.rate = ee, se),
          getVolume: () => le.sound ? le.sound.getVolume() : le.volume * aN(this.master),
          getRelativeVolume: () => le.sound ? le.sound.getRelativeVolume() : le.volume,
          setRelativeVolume: ee => (le.sound ? le.sound.setRelativeVolume(ee) : (le.volume = aN(ee), le.fade = null), se),
          setPannerAttr: ee => (le.sound ? le.sound.setPannerAttr(ee) : le.panner = {
            ...ee
          }, se),
          setPosition: ee => (le.sound ? le.sound.setPosition(ee) : le.moved = [ee[0], ee[1], ee[2]], se),
          setMuffle: ee => (le.sound ? le.sound.setMuffle(ee) : le.muffle = ee, se)
        };
        return se
      }
      setMaster(ee, Pe) {
        var Ne;
        this.master = ee, this.soundOn = Pe, null === (Ne = this.player) || void 0 === Ne || Ne.setMaster(ee, Pe)
      }
      stop() {
        var ee;
        this.stopped = !0, null === (ee = this.player) || void 0 === ee || ee.stopAll();
        for (const Pe of this.local) Pe.stopped = !0;
        this.local = []
      }
      resume() {
        this.stopped = !1
      }
    }((0, mN.c)(), !0);
    let Wl = {
        wasm: "unknown",
        client: String(TP.b)
      },
      kl = null,
      Dl = !1,
      Jl = () => {};

    function vl() {
      return new Promise((ee => {
        Jl = Pe => {
          Dl = !0, ee(Pe)
        }
      }))
    }
    let pl = vl(),
      Al = () => {};
    const nl = new Promise((ee => {
      Al = ee
    }));
    let Ul, wl = null,
      El = null,
      Tl = null,
      ol = null;
    const gl = function(ee) {
      let {
        load: Pe,
        coreReady: Ne,
        prestartWorldgen: Me,
        markLoaded: qe
      } = ee;
      const ye = new Set,
        Ye = function(ee, Ne) {
          let Me = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !0;
          return Pe(ee).then((() => {
            Me() && qe({
              atMs: performance.now(),
              by: Ne
            })
          }))
        };
      return {
        ahead: (ee, Pe) => {
          const qe = Ye(ee, "ahead", Pe);
          ye.add(qe), qe.catch((() => {})).finally((() => {
            ye.delete(qe)
          })), Ne().then((Ne => {
            null !== Ne && Pe() && Me(ee)
          }))
        },
        forJoin: ee => {
          const Pe = Ye(ee, "join");
          return 0 === ye.size ? Pe : Pe.catch((() => Ye(ee, "join")))
        }
      }
    }({
      load: ee => (0, be.l)(zl, ee),
      coreReady: () => pl,
      prestartWorldgen: Gl,
      markLoaded: he.o
    });

    function Gl(ee) {
      var Pe;
      (function(ee) {
        const Pe = (0, RM.Qb)(ee);
        return "greenville" === Pe ? !(0, RM.Jb)(ee) : "classic" !== Pe ? Ft.has(Pe) : !(0, oP.h)(ee) && !St.has((0, RM.Jb)(ee))
      })(ee) && (null === (Pe = Tl) || void 0 === Pe || Pe.prestart())
    }
    let rl = null,
      Bl = null,
      Cl = null,
      fl = null,
      Il = null,
      il = null,
      Ol = null,
      cl = null,
      al = null,
      bl = null,
      es = null,
      Ps = null,
      Ns = null,
      Ms = null,
      qs = null,
      ys = !1,
      Ys = null,
      ts = null;
    async function ls() {
      const ee = ts;
      if (null !== ee) try {
        var Pe, Ne;
        await ee.ensure(null !== (Pe = null === (Ne = Ys) || void 0 === Ne ? void 0 : Ne.joinedGlLook()) && void 0 !== Pe ? Pe : "classic")
      } catch (Me) {
        throw new be.d(Me)
      }
    }
    const ss = new Set,
      Qs = new Set;

    function xs(ee) {
      if (!ss.has(ee)) {
        ss.add(ee);
        for (const Ne of Qs) try {
          Ne(ee)
        } catch (Pe) {
          console.error(`${It} a startup listener threw`, Pe)
        }
      }
    }

    function Rs(ee) {
      ys = !0, ee.isStopped || xs("texturesIn")
    }
    let Ls = 1,
      ms = -1 / 0;
    const hs = 1 << 25;
    let us = -1 / 0,
      Hs = -1 / 0,
      Xs = !1,
      ds = null,
      Vs = !1,
      Fs = !1,
      Ss = 0,
      Zs = 0,
      Ks = null,
      zs = !1;
    const Ws = {
      dropped: -1 / 0,
      pause: -1 / 0,
      backlog: -1 / 0
    };
    let ks = 0,
      Ds = 0,
      vs = null,
      ps = null,
      As = null,
      ns = null;
    const Us = new WeakMap;
    let ws = null,
      Es = null,
      Ts = !1,
      os = null,
      gs = null,
      Gs = null,
      rs = null,
      Bs = null,
      Cs = null,
      fs = 0;
    const Is = new Set;
    let is = 0,
      Os = 0,
      cs = 0,
      as = null,
      bs = null,
      eQ = null,
      PQ = null,
      NQ = -1 / 0,
      MQ = -1 / 0,
      qQ = null;
    const yQ = new Set;
    let YQ = !1,
      tQ = null;
    const lQ = new Map,
      sQ = new Set;
    let QQ = !1,
      xQ = null;
    const RQ = {
      adapter: null,
      boundAtMs: null,
      indirectHangs: null,
      restoresSkipped: null
    };
    let LQ = null,
      mQ = !1,
      hQ = ee => (ee[0] !== bY.b.Board && ee[0] !== bY.b.Leaderboard || (mQ = !0), [0, 0]),
      uQ = () => {},
      HQ = () => {},
      XQ = null,
      dQ = null;
    const VQ = new class {
      constructor(ee) {
        this.reached = ee, this.next = 1
      }
      observe(ee) {
        if (!(ee < this.next)) {
          for (; this.next <= ee;) this.next *= 2;
          this.reached(ee)
        }
      }
    }((ee => {
      console.warn(`${It} chunk cancels from the server this session: ${ee}`)
    }));
    let FQ = 1,
      SQ = null,
      ZQ = null,
      jQ = null,
      KQ = null,
      zQ = null,
      WQ = null,
      kQ = null,
      DQ = null,
      JQ = null,
      vQ = !1,
      pQ = !1,
      AQ = 0;
    const nQ = new class {
      constructor() {
        this.join = null, this.marked = 0
      }
      take(ee, Pe) {
        let {
          activated: Ne,
          joining: Me,
          joined: qe
        } = Pe;
        if (null !== Ne && Ne !== this.join && (this.join = Ne, this.marked = 0), null === this.join || (null === Me ? !qe : Me !== this.join)) return 0;
        const ye = ee & sq & ~this.marked;
        return this.marked |= ye, ye
      }
    };
    let UQ = null,
      wQ = !1,
      EQ = null,
      TQ = null;
    const oQ = new tq.b(new FM.c),
      gQ = new lq.b(new FM.c, {
        request: ee => requestAnimationFrame(ee),
        cancel: ee => {
          cancelAnimationFrame(ee)
        }
      }, (() => {
        rQ && (document.removeEventListener("visibilitychange", QL), window.removeEventListener("pagehide", xL))
      }));
    let GQ = !1,
      rQ = !1,
      BQ = "",
      CQ = null;
    const fQ = new class {
      constructor(ee) {
        this.game = null, this.firstSeen = void 0, this.firstSeen = !ee
      }
      get watching() {
        return null !== this.game
      }
      joined(ee) {
        this.firstSeen ? ee !== this.game && (this.game = null) : null !== ee && (this.firstSeen = !0, this.game = ee)
      }
      frame(ee, Pe) {
        const Ne = this.game;
        return null === Ne ? null : ee === Ne ? (this.game = null, null) : function(ee) {
          const Pe = qM.Y.PlayerBound | qM.Z.PlayerChunk;
          return (ee & Pe) === Pe
        }(Pe) ? (this.game = null, Ne) : null
      }
    }(Qq.k);
    let IQ = null,
      iQ = !1,
      OQ = !1;
    const cQ = new class {
        constructor(ee) {
          let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : GN.k;
          this.Dx = ee, this.hidden = Pe, this.countdown = null, this.stuckJoins = 0, this.stuck = null, this.restoringShown = !1, this.published = null
        }
        join(ee) {
          this.end(), this.countdown = new GN.d(15e3, (() => {
            this.countdown = null, this.stuckJoins++, this.show(this.stuckJoins > 2 ? "reload" : "retry")
          }), (() => this.hidden() || !ee()))
        }
        shown() {
          this.stuckJoins = 0, this.end()
        }
        end() {
          var ee;
          null === (ee = this.countdown) || void 0 === ee || ee.stop(), this.countdown = null, this.show(null)
        }
        restoring(ee) {
          this.restoringShown = ee, this.show(this.stuck)
        }
        show(ee) {
          this.stuck = ee;
          const Pe = this.restoringShown ? null : ee;
          Pe !== this.published && (this.published = Pe, this.Dx(Pe))
        }
      }((ee => {
        le.l.Dx(he.e, ee)
      })),
      aQ = new class {
        constructor(ee) {
          this.Dx = ee, this.lossPending = !1, this.undrawnSinceMs = null, this.lastFrameMs = 0, this.shown = !1, this.held = !1, this.watched = new WeakSet
        }
        isShown() {
          return this.shown
        }
        deviceLost() {
          this.lossPending = !0
        }
        watch(ee, Pe) {
          this.watched.has(ee) || (this.watched.add(ee), ee.addEventListener("webglcontextlost", (() => {
            Pe() && this.deviceLost()
          })), ee.addEventListener("webglcontextrestored", (() => {
            Pe() && (this.lossPending = !1)
          })))
        }
        frame(ee, Pe, Ne) {
          (0, FN.d)(ee) && (this.lossPending = !1);
          const Me = Ne - this.lastFrameMs;
          this.lastFrameMs = Ne, this.lossPending && Pe && (0, FN.i)(ee) ? (null === this.undrawnSinceMs || Me > 1e3) && (this.undrawnSinceMs = Ne) : this.undrawnSinceMs = null, this.show(this.held || null !== this.undrawnSinceMs && Ne - this.undrawnSinceMs >= 2e3)
        }
        hold(ee) {
          this.held = ee, this.show(ee || this.shown)
        }
        stop() {
          this.held = !1, this.lossPending = !1, this.undrawnSinceMs = null, this.show(!1)
        }
        show(ee) {
          ee !== this.shown && (this.shown = ee, this.Dx(ee))
        }
      }((ee => {
        le.l.Dx(he.l, ee), cQ.restoring(ee)
      })),
      bQ = new class {
        constructor(ee) {
          let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => performance.now();
          this.Tx = ee, this.now = Pe, this.lostAtMs = null, this.asked = !1, this.lastRestore = null, this.watched = new WeakSet
        }
        watch(ee, Pe) {
          this.watched.has(ee) || (this.watched.add(ee), ee.addEventListener("webglcontextlost", (() => {
            Pe() && this.contextLost()
          })), ee.addEventListener("webglcontextrestored", (() => {
            Pe() ? this.contextRestored() : (this.take(), this.lastRestore = null)
          })))
        }
        frame(ee, Pe) {
          (0, FN.i)(ee) && Pe && null !== this.lostAtMs && this.now() - this.lostAtMs >= 1e3 && (this.asked = !0)
        }
        contextLost() {
          null === this.lostAtMs && (this.lostAtMs = this.now(), this.asked = !1)
        }
        unheldRestore(ee) {
          const Pe = this.lastRestore;
          return null !== Pe && ee - Pe.atMs < 3e4 ? Pe : null
        }
        contextRestored() {
          const ee = this.take();
          if (null === ee) this.lastRestore = null;
          else {
            var Pe, Ne;
            const Me = this.unheldRestore(ee.lostAtMs);
            this.lastRestore = {
              atMs: this.now(),
              firstLostAtMs: null !== (Pe = null === Me || void 0 === Me ? void 0 : Me.firstLostAtMs) && void 0 !== Pe ? Pe : ee.lostAtMs,
              asked: null !== (Ne = null === Me || void 0 === Me ? void 0 : Me.asked) && void 0 !== Ne && Ne || ee.asked
            };
            const qe = ee.asked ? "restore_context" : "natural";
            this.Tx(`webgl_restored_${qe}_${ee.delay}`, `WebGL2 context restored (${qe}, wasm)`)
          }
        }
        gaveUp() {
          const ee = this.take();
          if (null !== ee) {
            var Pe;
            const Ne = this.unheldRestore(ee.lostAtMs),
              Me = null === Ne ? ee.delay : (0, ZN.k)(this.now() - Ne.firstLostAtMs),
              qe = ee.asked || null !== (Pe = null === Ne || void 0 === Ne ? void 0 : Ne.asked) && void 0 !== Pe && Pe ? "restore_tried" : "restore_untried";
            this.Tx(`webgl_rejoin_${qe}_${Me}`, "WebGL2 context not restored: rejoining (wasm)")
          }
          this.lastRestore = null
        }
        take() {
          const ee = this.lostAtMs;
          return null === ee ? null : (this.lostAtMs = null, {
            lostAtMs: ee,
            delay: (0, ZN.k)(this.now() - ee),
            asked: this.asked
          })
        }
      }(BM.reportRenderRecovery),
      ex = new class {
        constructor(ee) {
          var Pe, Ne, Me, qe;
          this.deps = ee, this.firstLostAtMs = null, this.lastLostAtMs = 0, this.heldReload = null, this.generation = 0, this.watched = new WeakSet, this.pageHideWatched = !1, this.storage = void 0, this.now = void 0, this.wallNow = void 0, this.setTimer = void 0, this.storage = null !== (Pe = ee.storage) && void 0 !== Pe ? Pe : Be.n, this.now = null !== (Ne = ee.now) && void 0 !== Ne ? Ne : performance.now.bind(performance), this.wallNow = null !== (Me = ee.wallNow) && void 0 !== Me ? Me : Date.now, this.setTimer = null !== (qe = ee.setTimer) && void 0 !== qe ? qe : (ee, Pe) => {
            setTimeout(ee, Pe)
          }
        }
        watch(ee, Pe) {
          this.watched.has(ee) || (this.watched.add(ee), ee.addEventListener("webglcontextlost", (() => {
            Pe() && this.lost()
          })), ee.addEventListener("webglcontextrestored", (() => {
            this.restored()
          })), this.pageHideWatched || (this.pageHideWatched = !0, window.addEventListener("pagehide", (() => {
            this.pageHide()
          })), document.addEventListener("visibilitychange", (() => {
            this.pageHide(!document.hidden)
          }))))
        }
        lost() {
          const ee = this.now();
          null === this.firstLostAtMs && (this.firstLostAtMs = ee, this.writeMarker({
            lostAt: this.wallNow()
          })), this.lastLostAtMs = ee, null === this.heldReload && this.generation++
        }
        restored() {
          if (null === this.firstLostAtMs || null !== this.heldReload) return;
          const ee = this.now(),
            Pe = ++this.generation;
          this.setTimer((() => {
            Pe === this.generation && this.end("restored", ee)
          }), 3e4)
        }
        reload(ee) {
          let Pe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          if (null !== this.heldReload) return;
          if (null === this.firstLostAtMs && (Pe ? this.lastLostAtMs = this.now() : this.lost()), this.deps.probe()) return this.end("cleared_reload"), void ee();
          this.heldReload = ee, this.deps.hold(!0);
          const Ne = ++this.generation,
            Me = () => this.lastLostAtMs + HN.c + 5e3,
            qe = () => {
              this.setTimer(ye, Math.max(0, Math.min(5e3, Me() - this.now())))
            },
            ye = () => {
              Ne === this.generation && (this.deps.probe() ? this.release("cleared_reload", ee) : this.now() >= Me() ? this.release("gave_up", ee) : qe())
            };
          qe()
        }
        releaseNow() {
          null !== this.heldReload && this.release("gave_up", this.heldReload)
        }
        forget() {
          null !== this.firstLostAtMs && this.clear()
        }
        pageHide() {
          let ee = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          if (null === this.firstLostAtMs) return;
          const Pe = (0, kN.i)(this.storage);
          null !== Pe && this.writeMarker(ee ? {
            lostAt: Pe.lostAt
          } : {
            ...Pe,
            leftAt: this.wallNow()
          })
        }
        release(ee, Pe) {
          this.end(ee), Pe()
        }
        end(ee) {
          let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.now();
          const Ne = this.firstLostAtMs;
          if (this.clear(), null !== Ne) {
            const {
              code: Me,
              message: qe
            } = (0, kN.n)(ee, Pe - Ne);
            this.deps.Tx(Me, qe)
          }
        }
        clear() {
          this.firstLostAtMs = null, this.generation++, null !== this.heldReload && (this.heldReload = null, this.deps.hold(!1)), this.storage.removeItem(kN.e)
        }
        writeMarker(ee) {
          this.storage.setItem(kN.e, ee)
        }
      }({
        Tx: BM.reportRenderRecovery,
        probe: () => DN("rust_webgl1" === (0, kY.Q)()),
        hold: ee => {
          aQ.hold(ee)
        }
      });
    let Px = !1,
      Nx = !0,
      Mx = null,
      qx = null,
      yx = 0,
      Yx = !1,
      tx = !1,
      lx = null,
      sx = null,
      Qx = null,
      xx = !1,
      Rx = null,
      Lx = 0;

    function mx() {
      if (null === SQ) return null;
      const {
        canvas: ee,
        element: Pe,
        backend: Ne
      } = SQ, Me = {
        canvas: Pe,
        renderer: iN.d[Ne]
      };
      return ee === Pe ? Me : {
        ...Me,
        contextEvents: ee,
        noVideo: "the game canvas was transferred to an OffscreenCanvas (iOS mid frames)",
        backing: ee
      }
    }

    function hx() {
      return Fl ??= Promise.all([Ne.e(219), Ne.e(110), Ne.e(125), Ne.e(296), Ne.e(315), Ne.e(200), Ne.e(295), Ne.e(132), Ne.e(294), Ne.e(116), Ne.e(61), Ne.e(199), Ne.e(354), Ne.e(353), Ne.e(87)]).then((() => Ne(55020))).then((ee => (Vl = ee, Object.assign(globalThis, {
        bloxdPreviewPage: ee.pagePreviews()
      }), ee)), (ee => {
        throw Fl = null, ee
      })), Fl
    }

    function ux() {
      return dl ??= Ne.e(85).then((() => Ne(56009))).catch((ee => {
        throw dl = null, new be.d(ee)
      })), dl
    }
    class Hx {
      constructor() {
        this.client = "wasm", this.host = null
      }
      open(ee) {
        return null !== this.host ? ee(this.host) : hx().then((Pe => (this.host ??= new Pe.WasmPreviewHost(Pe.pagePreviews()), ee(this.host))))
      }
      openMob(ee) {
        return this.open((Pe => Pe.openMob(ee)))
      }
      openPet(ee) {
        return this.open((Pe => Pe.openPet(ee)))
      }
      openMobLineup(ee) {
        return this.open((Pe => Pe.openMobLineup(ee)))
      }
      openCharacter(ee, Pe) {
        return this.open((Ne => Ne.openCharacter(ee, Pe)))
      }
    }

    function Xx() {
      Xl || (Xl = !0, HY.f.setHost(new Hx), (0, iM.n)(), xY.e.setFollower(pR), Object.assign(globalThis, {
        bloxdPreviews: HY.f
      }))
    }

    function dx() {
      hx().then((ee => {
        ee.pagePreviews().prefetch()
      }), (() => {}))
    }

    function Vx() {
      let ee = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      if (Hl) return;
      Hl = !0, Px = "play" === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "shell"), Nx = !Px, console.info(`${It} starting`), Px && !(0, SM.h)(window.location.pathname) || lL(), ul || (ul = !0, (0, he.lb)(new CN(Cx, eR, mx)), (0, Le.n)(new fN), (0, he.kb)(new IN((() => performance.now() - ms))), (0, he.db)()), Px && le.l.subscribe("appManagerUpdated|gameState", Bx), Xx(), (0, BM.setCrashScreen)(WL), (0, eY.g)(), (0, LN.g)();
      let Pe = null;
      try {
        Pe = rt("9u7f287qgs", (() => {
          var ee, Pe;
          return null !== (ee = null === (Pe = wl) || void 0 === Pe ? void 0 : Pe.ws) && void 0 !== ee ? ee : null
        }), ee, "xkfnmhdwet")
      } catch (Me) {
        console.error(`${It} probes`, Me)
      }
      const Ne = function() {
        const ee = (0, py.o)(),
          Pe = (0, py.k)();
        let Ne = !1;
        return Me => {
          ee && !Ne && (Ne = !0, (0, BM.reportStaleBuildReload)(ee, Pe, Me))
        }
      }();
      nR(), Px || function() {
        const ee = function(ee) {
          var Pe;
          const Ne = new URLSearchParams(ee),
            Me = Ne.get("game");
          return Me ? {
            game: Me,
            lobby: null !== (Pe = Ne.get("lobby")) && void 0 !== Pe ? Pe : null
          } : null
        }(window.location.search);
        if (ee) return (0, oP.h)(ee.game) && nR().request(), void jx(ee.game, ee.lobby);
        const Pe = new URLSearchParams(window.location.search).get("ws");
        if (!Pe) return;
        pl.then((ee => {
          ee && async function(ee, Pe) {
            try {
              await (0, be.j)(ee), os = yR(new WebSocket(Pe)), null !== os && RY.d.setGame(null), Sx()
            } catch (Me) {
              console.error(`${It} ?ws=${Pe} did not attach`, Me)
            }
          }(ee, Pe)
        }))
      }(), lx = Pe, Fx(Pe, Ne)
    }

    function Fx(ee, Pe) {
      (async function(ee) {
        var Pe, Me, qe, ye, Ye, te;
        Lx > 0 && (De = Lx, Je = performance.now(), Ze = null, je = null, ze = "previews", We = null, ke = !1, (0, BM.setCrashCoreRecycles)(Lx));
        if ("undefined" === typeof WebAssembly) return VR("noWebAssembly", "unsupported", "This browser has no WebAssembly"), null;
        const se = (0, kY.jb)();
        let Qe = await (0, kY.cb)();
        if (SR(Qe) && (0, bP.f)(ZR, Date.now(), bP.d)) {
          const ee = jR(Qe, se),
            Pe = await async function(ee) {
              let {
                decline: Pe,
                detail: Ne,
                details: Me
              } = ee;
              console.warn(`${It} ${Ne}: waiting for a WebGL context`);
              const qe = performance.now(),
                ye = await pY({
                  sleep: (ee, Pe) => (0, QN.b)(ee, Pe).catch((() => {})),
                  repick: async () => {
                    const ee = await (0, kY.nb)();
                    return SR(ee) ? null : {
                      JL: ee
                    }
                  },
                  showScreen: ee => {
                    const Ne = (0, pP.k)("blockedAfterLoss" === Pe ? "graphicsLost" : "noContext");
                    return wP({
                      ...Ne,
                      cancel: Px ? Ne.cancel : null
                    }, ee)
                  }
                }),
                Ye = String(Math.round(performance.now() - qe));
              if (null === ye.picked) {
                const ee = ye.gaveUp ? "waited" : "left";
                return (0, BM.reportLoadRecovery)({
                  step: "noContext",
                  outcome: "gaveUp",
                  tries: ye.tries,
                  detail: `${Ne}; ${ee}`,
                  details: {
                    ...Me,
                    waitedMs: Ye
                  }
                }), ye.gaveUp ? {
                  gaveUp: !0
                } : ((0, VP.f)("/"), null)
              }
              const {
                JL: te
              } = ye.picked;
              if (!(0, HM.z)(te)) {
                var le;
                const ee = null !== (le = null === te || void 0 === te ? void 0 : te.backend) && void 0 !== le ? le : "none";
                (0, BM.reportLoadRecovery)({
                  step: "noContext",
                  outcome: "recovered",
                  tries: ye.tries,
                  detail: Ne,
                  details: {
                    ...Me,
                    backend: ee,
                    waitedMs: Ye
                  }
                }), null !== te && (0, kY.gb)(te.backend)
              }
              return ye.picked
            }(ee);
          if (null === Pe) return null;
          if ("gaveUp" in Pe) return (0, BM.setCrashBackend)("unsupported"), VR("browser", ee.decline, ee.detail, {
            ...ee.details,
            afterWait: "true"
          }), null;
          Qe = Pe.JL
        }
        const xe = await async function(ee, Pe) {
          const Ne = (0, HM.z)(ee) ? jR(ee, Pe) : null;
          if (null === Ne || void 0 === Ne || !Ne.retries) return ee;
          console.warn(`${It} ${Ne.detail}: picking again in ${FR} ms`), await new Promise((ee => {
            setTimeout(ee, FR)
          }));
          const Me = await (0, kY.nb)();
          if (!(0, HM.z)(Me)) {
            var qe;
            (0, BM.reportNoBackendRetry)("reprobed", Ne.decline, Ne.detail, {
              ...Ne.details,
              backend: null !== (qe = null === Me || void 0 === Me ? void 0 : Me.backend) && void 0 !== qe ? qe : "none"
            }), null !== Me && (0, kY.gb)(Me.backend)
          }
          return Me
        }(Qe, se);
        if ((0, BM.setCrashBackend)((0, HM.z)(xe) ? "unsupported" : null !== (Pe = null === xe || void 0 === xe ? void 0 : xe.backend) && void 0 !== Pe ? Pe : "none"), (0, HM.z)(xe)) return function(ee) {
          let {
            decline: Pe,
            detail: Ne,
            details: Me,
            retries: qe
          } = ee;
          if (qe && (0, aP.n)()) return (0, BM.reportNoBackendRetry)("reload", Pe, Ne, Me), void WR(`${Ne}, again after ${FR} ms`);
          VR("browser", Pe, Ne, qe ? {
            ...Me,
            afterReload: String(aP.B)
          } : Me)
        }(jR(xe, se)), null;
        if ((0, Uq.p)("render")) try {
          const {
            startRenderDebug: ee
          } = await Promise.all([Ne.e(110), Ne.e(69)]).then((() => Ne(7631)));
          ee(xe)
        } catch (gP) {
          console.warn("The render debug topic didn't load", gP)
        }
        if ((0, Uq.p)("renderlite")) try {
          const {
            startRenderLite: ee
          } = await Promise.all([Ne.e(351), Ne.e(70)]).then((() => Ne(56021)));
          KQ = ee(xe)
        } catch (gP) {
          console.warn("The renderlite debug topic didn't load", gP)
        }
        if ((0, Uq.p)("stall")) try {
          const {
            startStallDebug: ee
          } = await Ne.e(79).then((() => Ne(56030)));
          zQ = ee()
        } catch (gP) {
          console.warn("The stall debug topic didn't load", gP)
        }
        if ((0, Uq.p)("spawn")) try {
          const {
            SpawnDebug: ee
          } = await Ne.e(78).then((() => Ne(56033)));
          WQ = new ee({
            position: ee => {
              const Pe = (0, be.i)();
              return !(null === Pe || void 0 === Pe || !Pe.isCoreRunning) && Pe.api.readPosition(Pe.api.localId, ee)
            },
            chunkLoaded: (ee, Pe, Ne) => {
              var Me, qe;
              return null !== (Me = null === (qe = (0, be.i)()) || void 0 === qe ? void 0 : qe.chunks.isLoaded(ee, Pe, Ne)) && void 0 !== Me && Me
            }
          })
        } catch (gP) {
          console.warn("The spawn debug topic didn't load", gP)
        }
        if ((0, Uq.p)("playercount")) try {
          const {
            startPlayerCountDebug: ee
          } = await Promise.all([Ne.e(352), Ne.e(67)]).then((() => Ne(56037)));
          ee()
        } catch (gP) {
          console.warn("The playercount debug topic didn't load", gP)
        }
        if ((0, Uq.p)("renderprobe")) try {
          const {
            startRenderProbe: ee
          } = await Ne.e(71).then((() => Ne(56046)));
          ee(xe)
        } catch (gP) {
          console.warn("The renderprobe debug topic didn't load", gP)
        }
        if ("webgl" === (null === xe || void 0 === xe ? void 0 : xe.backend) && Px && "address" !== aP.r.reason) {
          const ee = (0, Dy.e)(xe);
          null !== ee && (0, eN.i)(ee)
        }
        const Le = null !== (Me = null === xe || void 0 === xe ? void 0 : xe.backend) && void 0 !== Me ? Me : null;
        RQ.adapter = null !== (qe = null === xe || void 0 === xe ? void 0 : xe.adapter) && void 0 !== qe ? qe : null, RQ.boundAtMs = null, RQ.indirectHangs = null, RQ.restoresSkipped = null;
        const me = !(0, HM.Ib)();
        null === xe || (0, HM.K)(xe.reason) || console.info(`${It} drawing with ${xe.backend}: ${xe.reason}`);
        const ue = (0, kY.M)();
        pe("previews"), Al(!0), (0, be.o)((ee => {
          try {
            null !== Le && (XQ = ee.startSkyFeed, JR(), function(ee) {
              var Pe, Ne;
              hQ = ee.rasterText, Gs = ee.setTextLocalPlayer, ee.setTextLocalPlayer(null !== (Pe = null === (Ne = gs) || void 0 === Ne ? void 0 : Ne.info.playerDbId) && void 0 !== Pe ? Pe : null), uQ = ee.drainTextRerasters, HQ = ee.loadTextIcons, ee.warmText((() => vQ)), ee.textChanged(mQ), vQ && setTimeout(HQ, 0)
            }(ee), dQ = ee.startShellAnalytics, gR())
          } finally {
            tx || (kQ = ee.followMenuPrefs({
              setSoundPrefs: NR,
              setEnvPrefs: MR,
              setUiPrefs: PR,
              setLookPrefs: qR
            }), DQ = ee.watchTouchWalkKeys(be.i))
          }
        })), (0, be.k)(zl).catch((ee => {
          console.warn(`${It} the game code did not load: a join asks again`, ee)
        }));
        const He = (0, kY.t)(xe);
        He.catch((() => {}));
        const Xe = "webgl" === Le ? (0, fY.k)() : null;
        null !== Xe && (0, fY.e)(Xe).catch((ee => {
          console.warn(`${It} WebGL2's ${Xe} look did not download: a join asks again`, ee)
        }));
        let de, Ve;
        const Fe = (0, Mq.b)();
        "loading" === (0, GP.w)() && (ne(), pe("load"));
        try {
          const ee = null === Le ? null : await (await hx()).pagePreviews().beginSession();
          de = function(ee) {
              const Pe = null !== ee && void 0 !== ee ? ee : document.createElement("canvas");
              Pe.id = "wasm-game-canvas", (0, oY.m)();
              const Ne = (0, BN.d)(),
                Me = (0, BN.g)(Ne);
              Pe.style.cssText = "position:absolute;top:0;left:0;display:block;touch-action:none;outline:none;background:#000", (0, TY.i)(Pe, Me), (0, BN.b)(Pe, Ne), Pe.width = Me.bufferWidth, Pe.height = Me.bufferHeight;
              const qe = document.createElement("div");
              return qe.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;overflow:hidden", qe.append(Pe), fx(qe, Nx), Mx = qe, document.body.append(qe), Pe
            }(ee), Ve = Iq(de, Fe, "webgl" === Le, null === ee && null === (0, kY.W)()), qx = {
              surface: Ve,
              backend: Le
            }, bQ.watch(Ve, FL), ex.watch(Ve, FL),
            function(ee) {
              if (pL.has(ee)) return;
              pL.add(ee), ee.addEventListener("webglcontextlost", (() => {
                var Pe;
                if (!vL(ee)) return;
                const Ne = null !== ns && uL(),
                  Me = null === (Pe = window.bloxdRenderDebug) || void 0 === Pe ? void 0 : Pe.vaos;
                setTimeout((() => {
                  var ee, Pe, qe, ye, Ye;
                  null === (ee = KQ) || void 0 === ee || ee.glContextLost(Ne, Me, null !== (Pe = null !== (qe = !1 === (null === (ye = Sl) || void 0 === ye ? void 0 : ye.isStopped) ? Sl.addDistanceInUse() : null) && void 0 !== qe ? qe : null === (Ye = JL()) || void 0 === Ye ? void 0 : Ye.horizontal) && void 0 !== Pe ? Pe : null)
                }), 0)
              }))
            }(Ve);
          const Pe = Ve;
          aQ.watch(Ve, (() => vL(Pe)))
        } catch (rP) {
          return Ee("fetch"), await iL({
            site: el,
            error: rP
          }, (() => {
            (0, BM.showUnsupported)((0, pP.s)("fetch"), Vt.h.fetch, `the previews did not load: ${String(rP)}`)
          })), null
        }
        let Se;
        ne(), pe("loading" === (0, GP.w)() ? "load" : "build");
        try {
          Se = await He
        } catch (rP) {
          return Ee("fetch"), await iL({
            site: el,
            error: rP
          }, (() => {
            (0, BM.showUnsupported)((0, pP.s)("fetch"), Vt.h.fetch, `the ${null!==Le&&void 0!==Le?Le:"client"} build did not load: ${String(rP)}`)
          })), null
        }
        const Ke = (0, kY.o)(),
          ve = !Ke && !0 !== Be.n.getItem(it),
          Ue = !Ke && "loading" === (0, GP.w)();
        pe("load"), await (0, DY.c)(Se, {
          reloadFailedDownload: ve
        }), Ue && !(0, GP.N)() && await (0, DY.c)(Se, {
          reloadFailedDownload: ve
        });
        let we = !1,
          Te = !1;
        const oe = (0, GP.p)();
        if (!(0, GP.N)() && ("compile" === oe || "instantiate" === oe) && (0, GP.H)()) {
          const ee = (0, GP.i)();
          console.warn(`${It} the wasm client did not ${oe} here (${ee}): loading it again`);
          const Pe = await async function(ee) {
            let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : JY,
              Ne = !1,
              Me = 0;
            for (const qe of Pe) {
              if (!ee.retryable()) break;
              if (ee.outOfMemory() && (Ne = !0, "spent" === ee.stepDownMemory())) return {
                recovered: !1,
                tries: Me,
                outOfMemory: Ne,
                spent: !0
              };
              if (await ee.sleep(qe), Me++, await ee.retry()) return {
                recovered: !0,
                tries: Me,
                outOfMemory: Ne,
                spent: !1
              }
            }
            return Ne ||= ee.outOfMemory(), {
              recovered: !1,
              tries: Me,
              outOfMemory: Ne,
              spent: !1
            }
          }({
            sleep: ee => (0, QN.b)(ee),
            outOfMemory: () => (0, YM.b)((0, GP.m)()),
            retryable: GP.H,
            stepDownMemory: () => "instantiate" !== (0, GP.p)() || !kR() || (0, oM.r)() ? "none" : "halve" === (0, oM.n)() ? "halved" : "spent",
            retry: DY.f
          });
          we = Pe.outOfMemory, Te = Pe.spent;
          const {
            tries: Ne,
            recovered: Me
          } = Pe, qe = Me ? ee : (0, GP.i)();
          (0, BM.reportLoadRecovery)({
            step: "load",
            stage: oe,
            oom: we,
            outcome: Me ? "recovered" : "gaveUp",
            tries: Ne,
            detail: qe
          })
        }
        Ze ??= performance.now();
        const ge = Wl;
        if (!(0, GP.N)()) {
          (0, GP.J)() && "compile" !== oe && "instantiate" !== oe && Be.n.setItem(it, !0);
          const ee = (0, GP.p)();
          if (Ee("instantiate" === ee || null === ee ? `instantiate_${Ae((0,GP.m)())}` : ee), "call" === ee) zL({
            site: VM.y,
            error: (0, GP.m)(),
            header: null
          }, ge);
          else {
            const Pe = null !== ee && void 0 !== ee ? ee : "instantiate",
              Ne = () => {
                (0, BM.showUnsupported)((0, pP.s)(Pe), Vt.h[Pe], (0, GP.i)())
              },
              Me = "compile" === oe || "instantiate" === oe ? oe : ee;
            if ("compile" === Me || "instantiate" === Me) {
              const ee = we || (0, YM.b)((0, GP.m)());
              if (Px && (ee && kR() ? !Te && "spent" !== (0, oM.n)(Date.now(), !0) : (0, aP.n)())) {
                const Pe = (0, GP.i)();
                return (0, BM.reportLoadReload)((0, pP.s)(Me), Vt.h[Me], Pe), WR(`the wasm client ${ee?"ran out of memory to":"did not"} ${Me} here (${Pe})`), null
              }(0, BM.showUnsupported)(ee ? "memory" : (0, pP.s)(Me), Vt.h[Me], (0, GP.i)())
            } else if ("fetch" === Pe) {
              const ee = [Se.url().href, OP.i.url().href];
              await iL({
                site: el,
                error: (0, GP.i)(),
                urls: ee
              }, (() => {
                Ne()
              }))
            } else Ne()
          }
          return null
        }
        0 === Lx && (0, BP.E)(Se.url()) && (0, BM.reportUnstreamedCoreLoad)();
        const re = (0, GP.A)();
        let Ce, fe = ge;
        pe("core");
        try {
          fe = {
            ...ge,
            wasm: re.gR()
          };
          const {
            sL: ee
          } = Se.bindings, Pe = ee.mG();
          if (Pe !== MM.y) return Ee("core_other"), zL({
            site: VM.d,
            error: `core ABI ${Pe}, page ABI ${MM.y}`,
            header: null
          }, fe), null;
          const [Ne, Me] = (0, MM.De)();
          Ce = new ee(Ne, Me), sx = Ce
        } catch (rP) {
          return Ee(`core_${Ae(rP)}`), zL({
            site: VM.d,
            error: rP,
            header: null
          }, fe), null
        }
        Ee("ok"), Wl = fe, kl = Se.bindings;
        const Ie = new VM.i(Ce, GP.t, {
          onCrash: ee => {
            var Pe;
            null === (Pe = KQ) || void 0 === Pe || Pe.crashed(ee),
              function(ee, Pe, Ne, Me) {
                if ("webgpu" !== Pe || (0, kY.g)()) return !1;
                const qe = function(ee) {
                  if (ee.site === VM.e && (0, HM.D)(ee.error)) return "frames_refused";
                  return ee.site === Ot && (0, HM.F)(ee.error) ? "start_failed" : null
                }(ee);
                if (null === qe) return !1;
                if (null !== (0, HM.Ab)(qe, Me, (0, dM.b)(ee.error))) return (0, BM.countRenderLost)(qe, ee.error, RQ), !1;
                return HN.C.reloaded(null, !1), (0, BM.reportRenderReload)("webgpu", "start_failed" === qe ? 0 : 1, Ne, {
                  cause: qe,
                  error: ee.error,
                  context: RQ,
                  session: AL(null),
                  hiddenRestores: zN.d.restored
                }), iR(), !0
              }(ee, Le, fe, me) || zL(ee, fe)
          },
          onNetEvent: CR,
          onReconnectGrace: HR,
          onJoinPreloadEnded: uR,
          onCoreErrors: (ee, Pe) => {
            var Ne, Me;
            let qe, ye = 0;
            void 0 !== ee.find((ee => {
              let {
                code: Pe
              } = ee;
              return Pe === MM.K.RenderDeviceLost
            })) && ((0, kY.F)(), (0, XN.h)(), (0, iP.l)((0, HN.h)((0, hN.l)())), aQ.deviceLost(), "webgpu" === Le && ((0, dM.e)(LQ), HN.C.lost(), ye = zN.d.lost(kl) ? zN.d.restored : 0, qe = ye > 0 ? `hiddenRestore${ye}` : void 0)), null === (Ne = KQ) || void 0 === Ne || Ne.coreErrors(ee);
            const Ye = () => {
              (0, BM.reportCoreErrors)(ee, Pe, fe, ((ee, Pe) => {
                var Ne, Me, qe;
                return ee === MM.K.EnvUnknownSky ? (0, BM.unknownSkyWords)(PN.b.get("skyBox")) : ee === MM.K.RenderDeviceLost ? (0, BM.deviceLossWords)(Pe, RQ.boundAtMs, performance.now(), ye, (0, iP.h)()) : (0, gN.K)(null === (Ne = LQ) || void 0 === Ne ? void 0 : Ne.uG(ee, Pe), null !== (Me = null === (qe = Ys) || void 0 === qe ? void 0 : qe.implInJoinedGame()) && void 0 !== Me ? Me : null)
              }), qe)
            };
            ee.some((ee => {
              let {
                code: Pe
              } = ee;
              return Pe === MM.K.EnvUnknownSky
            })) ? queueMicrotask(Ye) : Ye(), null === (Me = Ys) || void 0 === Me || Me.coreErrors(ee)
          },
          onRenderReload: (ee, Pe, Ne) => {
            ! function(ee, Pe, Ne, Me, qe, ye) {
              var Ye;
              if ((0, kY.g)()) return;
              const te = Pe === MM.ed.WEBGPU,
                le = Me === MM.ed.PIPELINE_FAILED ? "pipeline_failed" : "lost",
                se = Me === MM.ed.RESTORE_LOST,
                Qe = (0, dM.h)(LQ),
                xe = te && "lost" === le && function(ee) {
                  let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (0, HN.h)((0, hN.l)()),
                    Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
                  return !("hidden" !== Pe || void 0 === ee || !(0, ZN.r)(ee)) && (0, bP.f)(jN, Ne, KN)
                }(null === Qe || void 0 === Qe ? void 0 : Qe.message),
                Le = te && (0, HN.j)(RQ.adapter, Ne, "lost" === le, se && !xe);
              null === (Ye = KQ) || void 0 === Ye || Ye.reload(te, Ne, le, null === Qe || void 0 === Qe ? void 0 : Qe.message);
              const me = te && !xe ? (0, HM.Ab)(le, qe, Qe) : null;
              if (null !== me) {
                (0, BM.countRenderLost)(le, Qe, RQ);
                const Pe = void 0 === Qe ? "" : ` (${Qe.message})`;
                return void ee.crash(BM.RENDER_RELOAD_SITE, new Error(`${(0,BM.renderReloadMessage)("webgpu",le,Ne)} and ${me}${Pe}`))
              }
              const he = te ? "webgpu" : "webgl1" === ye ? "webgl1" : "webgl";
              "lost" === le && (0, kY.F)();
              if (!te) {
                if (bQ.gaveUp(), !(0, aP.n)()) {
                  (0, BM.countRenderLost)(le, Qe, RQ);
                  const Pe = void 0 === Qe ? "" : ` (${Qe.message})`;
                  return void ee.crash(BM.RENDER_RELOAD_SITE, new BM.GraphicsLostError(`${(0,BM.renderReloadMessage)(he,le,Ne)} and ${aP.i}${Pe}`))
                }
                console.warn(`${It} the GL render device's recovery gave up: the tab reloads once more onto the wasm client`)
              }(0, BM.reportRenderReload)(he, Ne, Wl, {
                from: "game",
                cause: le,
                restoreLost: se,
                adapterRemembered: Le,
                error: Qe,
                context: RQ,
                session: AL(ee.sunShadowsHeld()),
                hiddenRestores: zN.d.restored,
                hiddenKillRetry: xe
              }), (0, kY.x)();
              const ue = (0, Re.h)();
              let He = !1;
              const Xe = () => {
                He || (He = !0, te && "lost" !== le ? iR() : ex.reload(iR, te))
              };
              let de = null;
              const Ve = (0, Re.x)((() => {
                null !== de && clearTimeout(de), ue ? setTimeout(Xe, IR) : Xe()
              }));
              !He && ue && (de = setTimeout((() => {
                Ve(), Xe()
              }), fR))
            }(Ie, ee, Pe, Ne, me, Le)
          },
          onEnvEvent: ee => {
            var Pe;
            ee.kind === MM.Z.SkyImages ? null === (Pe = Ps) || void 0 === Pe || Pe.onEvent(ee.payload) : ee.kind === MM.Z.EnvLighting && (Ns = 1 === ee.payload[0])
          },
          onImages: ee => {
            var Pe;
            null === (Pe = Ms) || void 0 === Pe || Pe.onEvent(ee)
          },
          onModelRequest: ee => {
            var Pe;
            null === (Pe = al) || void 0 === Pe || Pe.request(ee)
          },
          onModelTaken: (ee, Pe) => {
            var Ne;
            null === (Ne = al) || void 0 === Ne || Ne.taken(ee, Pe)
          },
          onTerrainTexturesWanted: () => {
            queueMicrotask((() => {
              ! function(ee, Pe) {
                const Ne = Kl;
                if (null === Ne || ee.isStopped) return;
                Ne.restore((ee => {
                  (0, BM.reportTerrainTextureFailure)(ee, Pe)
                })).then((Pe => {
                  !1 !== Pe || ee.isStopped ? !0 === Pe && console.info(`${It} terrain textures handed over again after the renderer lost them`) : console.warn(`${It} the terrain textures couldn't be handed over again: the terrain draws blank`)
                }))
              }(Ie, fe)
            }))
          },
          onKeepAlive: ee => {
            const Pe = null === ns ? void 0 : Us.get(ns);
            void 0 !== Pe && Ey(Pe, ee)
          },
          onSends: () => {
            ! function(ee) {
              const Pe = performance.now();
              if (ee.forEachNetOut(dL), hL(ee), (0, VM.N)(ee, {
                  worldgen: Tl,
                  mesh: rl
                }), null !== ZQ) try {
                ZQ.sendsWent(ee, Pe, performance.now())
              } catch (rP) {
                BR(rP)
              }
            }(Ie)
          }
        }, "webgpu" === Le);
        if (Sl = Ie, null === (ye = rN.wasmNetReady) || void 0 === ye || ye.call(rN, (() => Ie.isStopped ? 0 : Ie.netKeptFrames)), null !== ee) {
          Ie.setAntiCheatProbes(Tt(GP.t, ee.checks)), ee.watchHeld(gt.CoreFrame, (() => Ie.frame)), ee.watchHeld(gt.GlueFrame, (() => Ce.frame));
          const Pe = function(ee, Pe) {
            const Ne = new ot(Pe);
            let Me = !1;
            Ne.tR(ee.tR());
            const qe = (0, Uy.gb)((() => {
              Ne.tR(ee.tR())
            }), Gt);
            let ye = 6 * (0, Uy.X)() | 0;
            const Ye = () => {
              ++ye < 6 || (ye = 0, ee.checks.stackCheck() && (Me = !0))
            };
            (0, vt.g)(Ye);
            const te = () => {
              const Pe = ee.checkPadCall();
              0 !== Pe && Ne.setFlags(Pe)
            };
            return (0, Jt.g)(te), {
              onSend: Ye,
              beforeFrame: () => {
                Me && Ne.originStackHit() && (Me = !1)
              },
              onEvent: Pe => {
                const Me = ee.checkEvent(Pe);
                Ne.value(MM.h.ProbeUsedProp, ee.usedProp()), 0 !== Me && Ne.setFlags(Me)
              },
              stop: () => {
                (0, Uy.kb)(qe), (0, vt.f)(Ye), (0, Jt.f)(te)
              }
            }
          }(ee, ((ee, Pe, Ne) => {
            let Me = !1;
            return oL(Ie, (() => {
              Me = Ie.rings.input.writeRecord(MM.zb.AntiCheat, ee, Pe, Ne, 0)
            })), Me
          }));
          Ie.isStopped ? Pe.stop() : Ol = Pe
        }
        ml = (ee, Pe, Ne) => Ie.rings.cmd.writeCmd(ee, Pe, Ne), hl = ee => Ie.rings.cmd.growForCmd(ee), zs = !1, JR(), (0, be.r)(Ie, {
          core: Ce,
          memory: GP.t,
          staleOr: (ee, Pe, Ne, Me) => iL({
            site: ee,
            error: Pe
          }, Ne, Me),
          reportReplayFault: (ee, Pe) => {
            (0, BM.reportReplayFault)(ee, Pe, Wl)
          },
          reportCameraFault: ee => {
            (0, BM.reportCameraDirectorFault)(ee, Wl)
          },
          audio: zl,
          options: PN.b,
          onNetEvent: CR,
          sessionInfo: ee => {
            var Pe;
            return (null === (Pe = gs) || void 0 === Pe ? void 0 : Pe.conn) === ee ? gs.info : null
          },
          onEventOverflow: Gx,
          replayShaderPack: ee => {
            var Pe;
            null === (Pe = Ys) || void 0 === Pe || Pe.replay(ee)
          },
          hasPackModel: ee => {
            var Pe, Ne;
            return null !== (null !== (Pe = null === (Ne = vR()) || void 0 === Ne ? void 0 : Ne.modelUrl(ee)) && void 0 !== Pe ? Pe : null)
          },
          connectionSuspended: () => {
            var ee, Pe;
            return null !== (ee = null === (Pe = Bs) || void 0 === Pe ? void 0 : Pe.resume.isResuming()) && void 0 !== ee && ee
          },
          beforeWrite: () => (!Vs && Ie.rings.net.cursor > 0 && aR(Ie, !1, "all"), !Ie.isStopped),
          beforeOp: () => (!Vs && Ie.netWrittenSinceFrame > 0 && aR(Ie, !1, "budget"), !Ie.isStopped)
        }), (0, ae.C)({
          lockPointer: () => {
            if (!Py(de)) return !1;
            try {
              Promise.resolve(de.requestPointerLock()).catch((() => {}))
            } catch {
              return !1
            }
            return !0
          },
          unlockPointer: () => {
            (0, vP.e)()
          },
          leaveGame: () => {
            gx()
          },
          canvas: () => de
        }), cl = (0, ae.w)((() => {
          var ee;
          const Pe = (0, be.i)();
          null === (ee = (0, be.n)()) || void 0 === ee || ee.followCursorAim(!0 === (null === Pe || void 0 === Pe ? void 0 : Pe.isSessionLive) ? Pe : null)
        })), vs && Ie.setUiPrefs(vs);
        ps && Ie.setEnvPrefs(ps);
        As && Ie.setLookPrefs(As);
        const ie = UY ? wY(UY.preventMovement) : null;
        ie && bx(ie);
        const Oe = (0, oM.i)(),
          ce = (0, oM.f)(Ie, Oe);
        Il = Oe.basis, (0, qq.f)((0, OM.c)(null === ce ? null : (0, TM.t)(ce), (0, OM.h)())), fl = ce;
        const eP = fP();
        let PP = 1 / 0,
          NP = !0,
          MP = Oe.shedFootprintBytes;
        const qP = new by.d(eP, (() => Ce.vL()), (ee => {
          Ie.crash(VM.r, ee)
        }));
        Bl = qP, Cl = qP, (0, aM.n)(wL), null !== ce && qP.setCeiling(Math.min((0, by.m)(ce), PP, (0, oM.k)()));
        if (NP) {
          qP.setShed((ee => {
            const Pe = Ie.shedMemory("joinReserve" !== ee && "gcPressure" !== ee);
            return null !== Pe && (null === fl || Pe < fl) && (fl = Pe, (0, qq.f)((0, OM.c)((0, TM.t)(Pe), (0, OM.h)()))), Pe
          }), ((ee, Pe, Ne) => {
            1 === Pe ? (0, BM.reportMemoryShed)(ee, Ne, Wl) : console.warn(`${It} wasm memory: shed again (${ee}): shed ${Pe}`, Ne.wasmMemoryShed)
          }), (() => Ie.addDistanceInUse())), qP.setShedUntilBallast();
          const ee = (0, HM.gb)(re),
            Pe = new et.d(MP, {
              storedChunks: () => Ce.JG(),
              gpuBytes: () => {
                var Pe;
                return null !== (Pe = null === ee || void 0 === ee ? void 0 : ee.vG()) && void 0 !== Pe ? Pe : 0
              },
              jsHeapBytes: et.p,
              jsHeapFloorBytes: (0, et.l)((0, Pq.e)())
            });
          qP.setFootprint(Pe), st(Pe), (0, hY.i)({
            footprint: () => {
              var ee, Ne;
              return null !== (ee = null === (Ne = Pe.last()) || void 0 === Ne ? void 0 : Ne.totalBytes) && void 0 !== ee ? ee : null
            },
            sheds: () => qP.shedCount
          }), (0, Nq.h)("wasm", qP, jL)
        }
        window.addEventListener("pagehide", TL), document.addEventListener("visibilitychange", ML), window.addEventListener("pagehide", qL), window.addEventListener("pagehide", OR), window.addEventListener("pagehide", cR), !1;
        const [yP, YP] = (0, IM.d)(), tP = (0, hY.c)();
        JQ = (0, OM.i)((ee => {
          const Pe = (0, OM.k)(ee, (0, OM.h)());
          tP.setTarget(Pe);
          const Ne = (0, mY.g)(Pe, tP.distanceCeiling());
          return Ie.setChunkAddDistance(Ne.horizontal, Ne.vertical)
        }), {
          horizontal: yP,
          vertical: YP
        }), Ie.setAmbientOcclusion(!0 !== Be.k.getItem("disableAmbientOcclusion")), Ie.setPoseLod(!0 !== Be.k.getItem(Ge.M)), Ie.setReleaseHiddenDayNight(function(ee, Pe) {
          return "ios" === ee || "rust_webgl1" === Pe
        }((0, bM.pageOperatingSystem)(), (0, kY.Q)())), Ie.setDebugLog(MM.R.Look, !0), Ie.setDebugLog(MM.R.CameraSet, !0), (0, mt.startLookDebug)("wasm", {
          look: () => Ie.takeDebugLog(MM.R.Look),
          cameraSets: () => Ie.takeDebugLog(MM.R.CameraSet)
        }), (0, Uq.p)("remesh") && (Ie.setDebugLog(MM.R.Remesh, !0), lP = () => Ie.takeDebugLog(MM.R.Remesh), dt = new Xt((0, ht.l)(), lP));
        var lP;
        const sP = function(ee, Pe, Ne, Me) {
          const qe = new Vy,
            ye = ee => Be.k.getItem(ee);
          qe.sync(ye, Pe), (0, VN._)();
          const Ye = (0, le.m)("customBindingsChanged", (() => {
            qe.sync(ye, Pe)
          }));
          (0, Rq.n)(Pe);
          const te = new Set,
            se = (0, ae.w)((() => {
              var ee;
              te.size > 0 && (0, Lq.m)() && !0 === (null === (ee = (0, be.i)()) || void 0 === ee ? void 0 : ee.localPlayerAlive()) && le.l.Dx("usedKeyboard")
            })),
            Qe = xy.b.heldSizer((() => (0, BN.k)(ee))),
            xe = sy(ee, Pe, {
              prevents: ee => qe.prevents(ee) && !(0, Lq.H)(),
              keyPressed: ee => {
                qe.moves(ee) && (te.add(ee), (0, Lq.m)() ? le.l.Dx("usedKeyboard") : Qq.k && (0, FP.k)(FP.d.get("gameState")) && !(0, Lq.u)() && le.l.Dx(he.U))
              },
              keyReleased: ee => {
                te.delete(ee)
              },
              keysReleased: () => {
                te.clear()
              },
              resized: () => {
                Sy.j.measure(ee.getBoundingClientRect()), (0, Ry.n)()
              },
              sizeCanvas: Qe,
              watchRenderScale: Pe => {
                const Ne = (0, BN.n)(ee, Pe),
                  Me = xy.b.onRelease(Pe),
                  qe = Qy.b.onRelease(Pe);
                return () => {
                  Ne(), Me(), qe()
                }
              },
              coverHeld: () => Qy.b.isHeld(),
              touchStarting: () => {
                Sy.j.measure(ee.getBoundingClientRect())
              },
              viewShown: Ne,
              touchUiShown: () => FP.d.get("isTouchScreen"),
              ctrlCombosAreGames: Lq.m,
              inspect: (ee, Pe, Ne) => {
                qe.checks(Pe, Ne) && Me(ee)
              },
              canLock: () => Py(ee)
            }),
            Re = (0, JM.d)(Pe);
          return () => {
            Ye(), se(), (0, Rq.n)(null), Re(), xe()
          }
        }(de, ((ee, Pe, Ne, Me, qe) => {
          oL(Ie, (() => {
            Ie.rings.input.writeRecord(ee, Pe, Ne, Me, qe)
          })), !Fs && (0, ky.d)(ee, qe) && (0, ky.b)((() => {
            Sl !== Ie || tx || Ie.isStopped || !HL() || aR(Ie, !1, "budget", !1)
          }))
        }), (() => Nx), (ee => {
          var Pe;
          null === (Pe = Ol) || void 0 === Pe || Pe.onEvent(ee)
        }));
        if (Ie.isStopped) return sP(), null;
        El = sP;
        const QP = () => !Ie.isStopped && !Yx;
        if (Ie.isStopped) return null;
        Qx = (0, GP.S)((() => {
          "call" === (0, GP.p)() && Ie.crash(VM.y, (0, GP.m)())
        }));
        const xP = (0, VM.Q)(Ie.rings.worker, (() => {
          aR(Ie, !1, document.hidden ? "all" : "budget")
        }));
        Tl = function(ee, Pe, Ne) {
          return gL().then((ee => {
            let {
              prefetchWorldgenWorker: Pe
            } = ee;
            Pe()
          }), (() => {})), new zt({
            module: (0, GP.u)(),
            decodeSettings: ee => {
              const Pe = (0, be.n)();
              if (null === Pe) throw new Error("no game code to decode the world-gen seed with");
              return Pe.decodeMapSettings(ee)
            },
            loadWorker: GL,
            onMapWithoutWorldgen: () => {
              rL((ee => {
                let {
                  stopWorldgenWorkerPrefetch: Pe
                } = ee;
                Pe()
              }))
            },
            onLoadFailed: ee => {
              (0, BM.reportWorldgenLoadFailure)(ee, Wl)
            },
            onWorkerLost: (ee, Pe) => {
              !async function(ee, Pe, Ne) {
                const Me = ee === Zt || ee.startsWith(jt);
                if (!Me || Pe) return void Ne.Tx(Me);
                const qe = () => {
                  Ne.Tx(!0)
                };
                let ye;
                try {
                  ye = await Ne.scriptUrl()
                } catch {
                  return void qe()
                }
                await Ne.staleOr({
                  site: VM.F,
                  error: new Error(`a world-gen worker's load failed (${ee}): ${ye}`),
                  urls: [ye]
                }, qe)
              }(ee, Pe, {
                scriptUrl: async () => {
                  const {
                    worldgenWorkerScriptUrl: ee
                  } = await gL();
                  return ee()
                },
                staleOr: (ee, Pe) => iL(ee, Pe, {
                  stillWanted: Ne
                }),
                Tx: Pe => {
                  (0, BM.reportWorldgenWorkerLost)(ee, Pe, Wl, {
                    build: (0, py.k)(),
                    ageMs: (0, cM.C)()
                  })
                }
              })
            },
            onStartTimeout: ee => {
              (0, BM.reportWorkerStartTimeout)(VM.F, ee, Wl)
            },
            onGaveUp: ee => {
              (0, BM.reportWorldgenGaveUp)(ee, Wl)
            },
            onMemoryStats: ee => {
              var Pe;
              null === (Pe = Bl) || void 0 === Pe || Pe.noteWorldgen(ee)
            },
            onMemoryGone: () => {
              var ee;
              null === (ee = Bl) || void 0 === ee || ee.worldgenGone()
            },
            write: (Ne, Me, qe, ye, Ye) => {
              oL(ee, (() => {
                ee.rings.worker.writeWorkerRecord(Ne, Me, qe, 0, ye, Ye) || ee.crash(VM.F, `a world-gen record of kind ${Me} did not fit the worker-in ring`)
              })), Pe()
            }
          })
        }(Ie, xP, QP), rl = function(ee, Pe) {
          return new Oy({
            module: (0, GP.u)(),
            loadWorkers: async () => {
              const [{
                createMeshWorker: ee
              }, Pe] = await Promise.all([Ne.e(60).then((() => Ne(56075))), Promise.resolve().then((() => Ne(99))).then((ee => {
                let {
                  isMobile: Pe
                } = ee;
                return Pe()
              }), (() => !1))]);
              return {
                create: ee,
                count: (0, RN.d)(Pe),
                maxKeptLightStates: Pe || (0, xN.g)() ? 1 : void 0
              }
            },
            write: (Ne, Me, qe, ye, Ye, te) => {
              (0, Ry.l)(), oL(ee, (() => {
                ee.rings.worker.writeWorkerRecord(Ne, Me, qe, ye, Ye, te) || ee.crash(VM.v, `a meshing record of kind ${Me} did not fit the worker-in ring`)
              })), Pe()
            },
            onWorkerLost: ee => {
              (0, BM.reportWorkerLost)(VM.v, ee, Wl)
            },
            onLightFault: (ee, Pe) => {
              (0, BM.reportLightFault)(ee, Pe, Wl)
            },
            onStartTimeout: ee => {
              (0, BM.reportWorkerStartTimeout)(VM.v, ee, Wl)
            },
            onMemoryStats: (ee, Pe) => {
              var Ne;
              null === (Ne = Bl) || void 0 === Ne || Ne.noteMeshWorker(ee, Pe)
            },
            onMemoryGone: ee => {
              var Pe;
              null === (Pe = Bl) || void 0 === Pe || Pe.meshWorkerGone(ee)
            },
            fail: (Pe, Ne) => {
              const Me = () => {
                ee.crash(VM.v, void 0 === Ne ? Pe : new Error(Pe, {
                  cause: Ne
                }))
              };
              void 0 !== Ne ? iL({
                site: VM.v,
                error: Ne
              }, Me) : Me()
            }
          })
        }(Ie, xP), Bx();
        const RP = (0, LY.s)(lN.clientSideServerUrls.staticUrl, {
            onTableFailed: ee => {
              iL({
                site: BM.MODEL_FEED_SITE,
                error: ee
              }, (() => {}), {
                stillWanted: QP
              })
            },
            packUrl: ee => {
              var Pe, Ne;
              return null !== (Pe = null === (Ne = vR()) || void 0 === Ne ? void 0 : Ne.modelUrl(ee)) && void 0 !== Pe ? Pe : null
            }
          }),
          LP = function(ee, Pe, Ne) {
            const Me = Ne => {
              var Me, qe;
              return null !== (Me = null === (qe = Pe()) || void 0 === qe ? void 0 : qe.drawnUrl(Ne)) && void 0 !== Me ? Me : ee.url(Ne)
            };
            return (0, xY.h)((0, PY.l)(Me), Ne)
          }(RP, (() => al), vR),
          mP = tP.sessionPace(),
          hP = new PY.g(LP, (ee => {
            console.warn(`${It} image ${ee.key.kind}:${ee.key.index}:${ee.key.word} failed`, ee.error)
          }), {
            pace: mP
          });
        Ms = hP, qs = new lY(Ie, LP, ((ee, Pe) => {
          void 0 === Pe ? console.warn(`${It} ${ee}`) : AR(ee, Pe)
        }));
        const uP = new QY.h(RP, function(ee, Pe) {
          let Me = !1,
            qe = null,
            ye = null;
          const Ye = {
              onUnavailable: (Ne, Me) => {
                ye ??= iL({
                  site: BM.MODEL_POOL_SITE,
                  error: Ne,
                  urls: Me
                }, (() => {
                  (0, BM.reportModelPoolFailure)(Ne, ee)
                }), {
                  stillWanted: Pe
                })
              },
              onWorkerLost: Pe => {
                (0, BM.reportWorkerLost)(BM.MODEL_POOL_SITE, Pe, ee)
              },
              onModuleRetry: (Pe, Ne) => {
                (0, BM.reportModelsModuleRetry)(Pe, Ne, ee)
              }
            },
            te = Ne.e(62).then((() => Ne(56078))).then((ee => {
              let {
                pageModelPool: Pe
              } = ee;
              if (Me) return null;
              const Ne = Pe(Ye);
              return qe = Ne.unlisten, bl = Ne.pool, Bx(), Ne.pool
            }), (ee => (Me || Ye.onUnavailable(ee, void 0), null)));
          return es = () => {
            var ee;
            Me = !0, null === (ee = qe) || void 0 === ee || ee(), bl = null
          }, (ee, Pe) => te.then((Ne => {
            var Me;
            return null !== (Me = null === Ne || void 0 === Ne ? void 0 : Ne.build(ee, Pe)) && void 0 !== Me ? Me : (0, uY.r)(ee, "the model workers did not load")
          })).then((ee => null !== ye && (0, uY.i)(ee) ? ye.then((() => ee)) : ee))
        }(fe, QP), (ee => {
          ee.startup ? (SL(), iL({
            site: BM.MODEL_FEED_SITE,
            error: ee.error,
            urls: "" === ee.url ? void 0 : [ee.url]
          }, (() => {
            (0, BM.reportModelFailure)(ee, fe)
          }))) : (0, BM.reportModelFailure)(ee, fe)
        }), {
          pace: mP,
          onWritten: (ee, Pe) => {
            hP.glbWritten(ee, Pe)
          },
          onTaken: (ee, Pe) => {
            hP.glbTaken(ee, Pe)
          },
          onPackFileFailed: (ee, Pe) => {
            console.warn(`${It} the texture pack's model file ${ee} failed: the shipped one loads`, Pe)
          }
        });
        al = uP;
        const HP = new yY.f(Ie);
        Kl = HP, HP.swap((ee => {
          const Pe = () => {
            (0, BM.reportTerrainTextureFailure)(ee, fe)
          };
          if (vQ) return void Pe();
          const Ne = () => !vQ,
            Me = null === ee.url ? void 0 : [ee.url];
          iL({
            site: VM.E,
            error: ee.error,
            urls: Me
          }, Pe, {
            stillWanted: Ne
          })
        })).then((ee => {
          null !== ee && (ee || Ie.isStopped || console.warn(`${It} the core refused the terrain textures: terrain draws untextured`), Rs(Ie))
        }));
        const XP = new PM(Ie, ((ee, Pe) => {
          console.warn(`${It} ${ee}`, ...void 0 === Pe ? [] : [Pe])
        }));
        XP.feed(), null !== Le && function(ee, Pe, Me, qe, ye, Ye) {
          let te = null,
            se = null,
            Qe = !1;
          const xe = {
            textures: null,
            stop: () => {
              var ee, Pe;
              Qe = !0, null === (ee = se) || void 0 === ee || ee(), null === (Pe = te) || void 0 === Pe || Pe(), RY.d.setSettled(null), null !== kl && Zx.clear(kl)
            }
          };
          jl = xe, se = nR().follow((se => {
            null !== se && Promise.all([Ne.e(308), Ne.e(65)]).then((() => Ne(56056))).then((Ne => {
              let {
                PackTextures: Re
              } = Ne;
              if (Qe || ee.isStopped) return;
              const Le = new Re({
                feed: se,
                terrain: Pe,
                backend: Me,
                stopped: () => ee.isStopped,
                landed: () => {
                  Rs(ee)
                },
                packSwapped: () => {
                  (0, xY.g)(qe), Ye.feed((() => async function(ee) {
                    const Pe = null === ee ? null : await ee.averageColours;
                    return null === Pe ? NM() : eM(Pe)
                  }(Le.assets))), (0, sY.p)(Le.files()), ye.refresh().then((ee => {
                    null !== ee && console.info(`${It} texture pack models: ${ee.resent} of ${ee.delivered} files written again, ${ee.refetched} refetched`)
                  }))
                },
                settled: (ee, Pe, Ne) => {
                  var Me;
                  (RY.d.setSettled({
                    state: ee,
                    files: Pe
                  }), function(ee, Pe, Ne) {
                    const Me = null === ee.gameSource && (0, CM.h)(ee.pack);
                    if (null === Pe) return;
                    const qe = (0, rM.g)(Pe.error),
                      ye = Me ? "settings" : Pe.source;
                    le.l.Dx(rM.c, {
                      failure: qe,
                      source: ye,
                      pack: fM(ee)
                    }), (0, BM.reportTexturePackKeptOut)(ye, qe, Pe.error, Ne)
                  }(ee, Ne, Wl), null === Ne) && function(ee) {
                    const Pe = kl;
                    null !== Pe && Zx.apply(Pe, ee).then((Pe => {
                      Pe && ee && console.info(`${It} the texture pack's animations are in (${Object.keys(ee).length} files)`)
                    }))
                  }(null === (Me = ee.pack) || void 0 === Me ? void 0 : Me.animations)
                },
                settling: () => {
                  RY.d.setSettled(null)
                },
                warn: AR,
                maxTextureSize: () => Promise.resolve((0, HM.Sb)(document.createElement("canvas")))
              });
              xe.textures = Le, te = Le.start()
            }), (ee => {
              console.warn(`${It} the texture pack's terrain didn't load: the built atlas stays`, ee)
            }))
          }))
        }(Ie, HP, Le, hP, uP, XP);
        const SP = () => {
            Ie.setTextureLayers("")
          },
          ZP = ee => {
            (tN ??= Ne.e(80).then((() => Ne(56082))).then((ee => {
              let {
                TEXTURE_NAMES: Pe
              } = ee;
              return Pe
            }), (ee => {
              throw tN = null, ee
            })), tN).then((ee => {
              Ie.setTextureLayers(ee) || Ie.isStopped || (console.warn(`${It} the core refused the texture names: textured Boxes draw textureNotFound`), SP())
            }), (Pe => {
              if (Ie.isStopped) return;
              const [Ne, ...Me] = ee;
              void 0 === Ne ? iL({
                site: BM.TEXTURE_NAMES_SITE,
                error: Pe
              }, (() => {
                console.warn(`${It} the texture names didn't load, so textured Boxes draw textureNotFound`, Pe), SP()
              }), {
                stillWanted: QP
              }) : setTimeout((() => {
                ZP(Me)
              }), Ne)
            }))
          };
        if (ZP(xl), null !== Le && !await async function(ee, Pe, Ne, Me, qe, ye) {
            var Ye;
            const te = (0, HM.gb)(Ne);
            if (null === te) return ee.crash(Ot, new Error(`this ${Me} build has no openRenderer`)), !1;
            let le;
            LQ = te, (0, SN.h)(te);
            try {
              var se, Qe, xe, Re;
              const Ye = null !== (se = null === (Qe = Vl) || void 0 === Qe ? void 0 : Qe.pagePreviews()) && void 0 !== se ? se : null,
                Le = null !== (xe = null === (Re = Vl) || void 0 === Re ? void 0 : Re.previewModule(Ne)) && void 0 !== xe ? xe : null;
              if (null === Ye || null === Le) {
                null === Ye || void 0 === Ye || Ye.endSession(!1), le = (0, BN.d)().sampleCount, await (0, HM.i)(Pe, te, ye, DR, le, await qe), uN.d.noteOpened();
                const ee = (0, HM.x)(Ne);
                null === ee && console.warn(`${It} this ${Me} build has no image registry: sky and model images won't show`), (0, qY.e)(ee)
              } else {
                (0, kY.g)() && await (0, VP.k)();
                const Ne = (0, kY.U)();
                if (null !== Ne) {
                  const Pe = (0, dM.h)(te),
                    Me = `${Ne.why}${void 0===Pe?"":` (${Pe.message})`}`;
                  return ee.crash(BM.RENDER_RELOAD_SITE, Ne.webgpu ? new Error(Me) : new BM.GraphicsLostError(Me)), !1
                }
                le = await Ye.bindSession(Le, Pe, (async ee => (0, HM.H)(te, Ot, ye, ee, DR, await qe)))
              }
            } catch (rP) {
              return function(ee) {
                if (!Px || !(0, XM.m)(ee) || (0, kY.g)()) return !1;
                if (!(0, aP.n)()) return aP.x && (ee.message += KR), !1;
                return (0, aP.D)(), (0, BM.reportGlOpenReload)(ee.message), zR(), WR(`the renderer couldn't open (${ee.message})`), !0
              }(rP) || ee.crash(Ot, rP), !1
            }(function(ee, Pe) {
              const Ne = ee,
                {
                  requestCapture: Me,
                  takeCapture: qe
                } = Ne;
              if ("function" !== typeof Me || "function" !== typeof qe) return;
              const ye = {
                request() {
                  Me.call(Ne, Pe)
                },
                take() {
                  var ee;
                  return null !== (ee = qe.call(Ne)) && void 0 !== ee ? ee : null
                }
              };
              window[rY] = ye
            })(Pe, le), FQ = le, QQ = !0;
            const Le = performance.now();
            return RQ.boundAtMs = null !== (Ye = (0, kY.W)()) && void 0 !== Ye ? Ye : Le, RQ.indirectHangs = (0, kY.J)(), RQ.restoresSkipped = (0, kY._)(), console.info(`${It} ${Me} renderer bound at ${Math.round(Le)} ms`), !ee.isStopped
          }(Ie, Ce, re, Le, ue, Ve)) return null;
        ts = "webgl" === Le ? (0, fY.h)(re) : null;
        const jP = ts;
        null !== jP && (0, IY.k)((() => jP.BX()));
        null !== ts && null !== Xe && ts.ensure(Xe).catch((ee => {
          console.warn(`${It} WebGL2's ${Xe} look did not load: a join asks again`, ee)
        }));
        null !== Le && null !== Fe && (jQ = new cq(Fe, Ve !== de, {
          runMid: ee => tx || Fs ? MM._b.Refused : Ie.renderMid(ee),
          midRefusal: ee => tx || Fs ? hs : Ie.midRefusal(ee),
          inGame: () => Nx && uL() && rR()
        }));
        if (null !== Le) {
          var KP, zP, WP;
          (0, IP.s)(Le);
          const ee = function(ee, Pe, Ne) {
            return {
              canvas: Pe,
              maxTextureSize: jY,
              PR: Ne,
              resize: (ee, Pe, Ne) => {
                (0, Rq.t)(MM.zb.Resize, 0, ee / Ne, Pe / Ne, (0, Rq.k)(Ne))
              },
              restoreSize: () => {
                const Pe = (0, BN.k)(ee);
                null !== Pe && (0, Rq.t)(MM.zb.Resize, 0, Pe.cssWidth, Pe.cssHeight, (0, Rq.k)(Pe.renderScale))
              },
              onFrameDrawn: ee => (KY.add(ee), () => {
                KY.delete(ee)
              })
            }
          }(de, Ve, (() => !Ie.isStopped && uL()));
          xQ = ee, Ne.e(289).then((() => Ne(38716))).then((Pe => {
            let {
              devTools: Ne
            } = Pe;
            Ie.isStopped || Ne.setHost(WY(ee))
          }), (ee => {
            console.warn(`${It} the developer tools didn't load: no captures this session`, ee)
          }));
          const Pe = "webgpu" === Le && null !== (KP = null === xe || void 0 === xe || null === (zP = xe.adapter) || void 0 === zP ? void 0 : zP.vendor) && void 0 !== KP ? KP : null;
          SQ = {
            backend: Le,
            canvas: Ve,
            element: de,
            fallbackReason: null !== (WP = null === xe || void 0 === xe ? void 0 : xe.reason) && void 0 !== WP ? WP : null,
            adapterVendor: Pe
          }, gR();
          try {
            (0, Ry.v)(Le, Ve, Pe)
          } catch (rP) {
            (0, Ry.w)(), console.error(`${It} the quality steps didn't start`, rP)
          }
        }
        const {
          storagePullBreaks: kP,
          splitPassBreaks: DP
        } = await ue;
        DP && console.warn(`${It} split_pass_breaks on: Windows Adreno 7xx (N-103) or ?sceneDepth=off`);
        const JP = function(ee, Pe, Ne) {
          var Me;
          const qe = null !== (Me = null === ee || void 0 === ee ? void 0 : ee.reason) && void 0 !== Me ? Me : "none";
          return iY.has(qe) ? {
            messageKey: Pe ? "shaderPack:failedWebGpuDisabledUntilRestart" : "shaderPack:failedNoWebGpu",
            noAdapter: !0
          } : "not_requested" === qe && "override" === (null === ee || void 0 === ee ? void 0 : ee.source) ? {
            messageKey: "shaderPack:failedRendererOverride",
            noAdapter: !1
          } : {
            messageKey: OY.has(qe) && !Ne ? "shaderPack:failedWebGpuOff" : "shaderPack:failedNoWebGpu",
            noAdapter: !1
          }
        }(xe, (0, HN.g)(), (0, dN.b)());
        if ((0, Uq.p)("webgpuloss")) {
          var AP, nP;
          const ee = {
            backend: Le,
            reason: null !== (AP = null === xe || void 0 === xe ? void 0 : xe.reason) && void 0 !== AP ? AP : null,
            source: null !== (nP = null === xe || void 0 === xe ? void 0 : xe.source) && void 0 !== nP ? nP : null,
            storagePullBreaks: kP,
            noWebGpu: JP.messageKey
          };
          (0, Lt.b)((Pe => {
            Pe.noteWasmPick(ee)
          }))
        }
        const UP = "webgpu" === Le || "webgl" === Le && (CY.i || (0, BY.q)());
        if (Ys = (0, dP.c)(UP ? Ie : null, UP && null !== (Ye = null === (te = Vl) || void 0 === te ? void 0 : te.pagePreviews().fR) && void 0 !== Ye ? Ye : null, JP, AR, xe, UP ? ts : null), tx) return null;
        if (qP.reserveAtJoin((0, by.k)(null !== ce && void 0 !== ce ? ce : TM.l)), Ie.isStopped) return null;
        const EP = function() {
            const ee = (0, gY.i)();
            return null === ee ? null : new GY(ee)
          }(),
          TP = ee => {
            var Pe, Ne;
            if (Sl === Ie) {
              if (Hs = performance.now(), Xs = !1, null !== EP && void 0 !== EP && EP.skips(ee, rR())) return Ss++, void requestAnimationFrame(TP);
              if (null === (Pe = jQ) || void 0 === Pe || Pe.animationFrame(ee), null !== ZQ) try {
                ZQ.animationFrame(ee)
              } catch (rP) {
                BR(rP)
              }
              if (function(ee, Pe) {
                  return Pe && !tx && !Fs && HL() && uL() && ee.framePaces(performance.now())
                }(Ie, Nx)) {
                var Me;
                if (Ss++, oQ.animationFrame(Hs, "paced", Nx), Ie.writePendingInput(), (0, ae.d)(ee, bR), GR(!1, ee), null !== ZQ) try {
                  ZQ.framePaced()
                } catch (rP) {
                  BR(rP)
                }
                return null === (Me = jQ) || void 0 === Me || Me.afterAnimationFrame(ee, "paced", Hs), void requestAnimationFrame(TP)
              }
              aR(Ie, Nx, "budget", !0, "animationFrame") && (oQ.animationFrame(Hs, Ie.lastFrameKind, Nx), (0, FN.i)(Ie.lastFrameKind) && uL() && (0, ae.d)(ee, bR), GR(Nx && iQ, ee), aQ.frame(Ie.lastFrameKind, Nx && uL(), ee), bQ.frame(Ie.lastFrameKind, Nx && uL()), (0, FN.d)(Ie.lastFrameKind) && HN.C.drew(), DL(Ie), qP.afterFrame(), null === (Ne = jQ) || void 0 === Ne || Ne.afterAnimationFrame(ee, Ie.lastFrameKind, Hs), requestAnimationFrame(TP))
            }
          },
          oP = () => {
            requestAnimationFrame(TP), Ie.warmBeforeJoin((0, Ay.c)(null), VM.o.Home)
          };
        ! function(ee, Pe) {
          return function(ee, Pe, Ne) {
            return "after_answer" === Ne && ee && "webgpu" !== Pe
          }(ee, Pe, yN.e.wasm_boot_after_matchmake_v1)
        }(Px, Le) ? oP(): (0, MN.f)(Ll).then((() => {
          tx || Ie.isStopped || oP()
        }));
        0 === Lx && function(ee) {
          if (ee.has("inputLog") && (0, Fy.i)((ee => {
              let {
                action: Pe,
                down: Ne,
                press: Me
              } = ee;
              console.info(`${Zy} input ${Pe} ${Ne?"down":"up"} press ${Me} at ${performance.now().toFixed(1)}`)
            })), ee.has("inputDump")) {
            const ee = [];
            jy = ee, Object.assign(window, {
              bloxdInputDump: () => ee.join("\n")
            })
          }
        }(new URLSearchParams(window.location.search));
        return il = function(ee) {
          let Pe = null;
          const Ne = () => {
              null !== Pe && (clearInterval(Pe), Pe = null)
            },
            Me = () => {
              document.hidden ? Pe ??= setInterval((() => {
                fL(ee) || Ne()
              }), Ql) : Ne()
            };
          return document.addEventListener("visibilitychange", Me), Me(), () => {
            Ne(), document.removeEventListener("visibilitychange", Me)
          }
        }(Ie), Ie
      })(ee).then((ee => {
        var Ne;
        (Pe(Wl), Al(null !== ee), null !== ee ? (je = performance.now(), we("ok"), gQ.reach("core_ready", performance.now())) : (Ue(), gQ.done()), Jl(ee), null === ee) ? null === (Ne = Vl) || void 0 === Ne || Ne.pagePreviews().endSession(null === (0, GP.p)()): xs("booted")
      }), (ee => {
        Pe(Wl), Al(!1), Ue(), gQ.done(), Jl(null), zL({
          site: ct,
          error: ee,
          header: null
        }, Wl)
      }))
    }

    function Sx() {
      const ee = kl;
      null !== ee && hx().then((Pe => {
        let {
          pageBuiltInAnimationPack: Ne
        } = Pe;
        Ne().provide(ee)
      }), (ee => {
        console.warn(`${It} the built-in animation pack's chunk did not load: lifeforms stay in their rest pose`, ee)
      }))
    }
    const Zx = new class {
      constructor(ee) {
        this.deps = ee, this.latest = 0, this.held = null
      }
      forgetInstance() {
        this.latest++, this.held = null
      }
      apply(ee, Pe) {
        return this.load(ee, Pe, 0)
      }
      async load(ee, Pe, Ne) {
        var Me;
        const qe = ++this.latest,
          ye = this.deps.compiler;
        if (void 0 === Pe || null === Pe || "object" !== typeof Pe || 0 === Object.keys(Pe).length || null === ye) return this.drop(ee), !1;
        if ((null === (Me = this.held) || void 0 === Me ? void 0 : Me.module) === ee && (0, RM.dd)(this.held.files, Pe)) return !1;
        try {
          const [Ne, Me] = await Promise.all([ye(), this.deps.builtIns()]);
          if (qe !== this.latest) return !1;
          const Ye = await Ne(Pe, uM, {
            builtIns: Me
          });
          if (qe !== this.latest) return !1;
          const te = this.call(ee, Ye);
          if (void 0 === te) throw new hM("the compiled animations didn't read against the built-in pack");
          return this.held = {
              module: ee,
              files: Pe
            },
            function(ee) {
              for (let Pe = 0; Pe + 2 < ee.length; Pe += 3) {
                ("error" === ee[Pe] ? console.error : console.warn)(`Animation for the texture pack: ${ee[Pe+1]}: ${ee[Pe+2]}`)
              }
            }(te), !0
        } catch (te) {
          var Ye;
          if (qe !== this.latest) return !1;
          this.drop(ee), 0 === Ne && this.deps.warn("the texture pack's animations didn't load: lifeforms play the built-in ones", te);
          const Me = (null !== (Ye = this.deps.retryAfterMs) && void 0 !== Ye ? Ye : mM)[Ne];
          return void 0 === Me || te instanceof hM || (0, LM.h)(ee) || setTimeout((() => {
            qe === this.latest && this.load(ee, Pe, Ne + 1)
          }), Me), !1
        }
      }
      call(ee, Pe) {
        try {
          return ee.sG(Pe)
        } catch (Ne) {
          throw (0, LM.k)(ee, Ne), Ne
        }
      }
      clear(ee) {
        this.latest++, this.drop(ee)
      }
      drop(ee) {
        const Pe = this.held;
        if (this.held = null, (null === Pe || void 0 === Pe ? void 0 : Pe.module) === ee && !(0, LM.h)(ee)) try {
          this.call(ee, null)
        } catch {}
      }
    }({
      compiler: lM.d,
      builtIns: async () => {
        const {
          pageBuiltInAnimationPack: ee
        } = await hx();
        return ee().whenSet()
      },
      warn: AR
    });
    async function jx(ee, Pe) {
      let Me = !1;
      await Kx({
        matchmake: async () => {
          const {
            guestJoinTarget: qe,
            guestJoinWithPack: ye
          } = await Ne.e(163).then((() => Ne(56013)));
          return Me ? qe(ee, Pe, wR()) : (Me = !0, ye(ee, Pe, (Pe => ER(ee, Pe)), wR))
        },
        onFailure: ee => {
          (0, BM.showJoinFailure)(ee, Wl)
        },
        rejoin: Ix,
        invalidateTrafficCode: ix
      })
    }
    async function Kx(ee) {
      var Pe;
      let {
        matchmake: Ne,
        onFailure: qe,
        rejoin: ye,
        invalidateTrafficCode: Ye,
        pageReady: te,
        signal: le
      } = ee;
      const se = () => !0 === (null === le || void 0 === le ? void 0 : le.aborted);
      let Qe;
      null === (Pe = Rx) || void 0 === Pe || Pe.cancel();
      const xe = RY.d.rejoinHold();
      Es = null, lL(), (0, eq.f)();
      const Re = (0, cM.ab)("wasm", UL);
      let Le = !1,
        me = performance.now();
      try {
        if (!await nl) return {
          kind: "stopped"
        };
        if (se()) return {
          kind: "fN"
        };
        ux().catch((() => {}));
        let ee = await Ne();
        var ue, He;
        if (me = performance.now(), !se()) nL(null !== (ue = null === (He = ee.target.session) || void 0 === He ? void 0 : He.gameNameWithVariation) && void 0 !== ue ? ue : null);
        const Pe = () => performance.now() - ee.matchedAt <= ee.freshMs,
          Me = Wx(ee.target).catch((() => {}));
        if (Pe() && !se() && (Qe = new ry(ee.target, {
            signal: le
          })), se()) {
          if (xx) return {
            kind: "fN"
          }
        } else KL();
        const qe = performance.now();
        let Ye = () => {};
        se() || (Ye = function(ee, Pe) {
          Te(), ee || ke || null !== We && "ok" !== We || (ke = !0, (0, he.Q)("wasm_boot_wait", performance.now(), `${ze}:${Pe()}:${(0,de.l)()}`)), ve++;
          let Ne = !1;
          return () => {
            Ne || (Ne = !0, ve--)
          }
        }(Dl, rP.m), null === le || void 0 === le || le.addEventListener("abort", Ye, {
          once: !0
        }));
        const xe = await pl;
        if (Ye(), null === le || void 0 === le || le.removeEventListener("abort", Ye), null === xe) return {
          kind: "stopped"
        };
        var Xe;
        if (function(ee) {
            var Pe, Ne;
            if (Ve.b.markGameEngineConstructed(), Ke) return;
            Ke = !0;
            const Me = Math.max(ee, null !== (Pe = Se) && void 0 !== Pe ? Pe : ee);
            (0, Fe.d)("ready", Math.max(0, (null !== (Ne = Ze) && void 0 !== Ne ? Ne : Me) - Me) / 1e3)
          }(qe), se() || (null !== Ze && null !== je ? (0, he.Q)("wasm_core_ready", je) : console.warn("[bloxd-wasm-client] a join found the core before boot marked its steps"), ee.target.session && Gl(ee.target.session.gameNameWithVariation)), await Me, !Pe() && !se()) null === (Xe = Qe) || void 0 === Xe || Xe.rematched(), ee = await Ne(), me = performance.now();
        if (se()) return {
          kind: "fN"
        };
        const Re = await async function(ee) {
          var Pe, Ne, Me;
          let {
            signal: qe,
            rejoin: ye = null,
            early: Ye,
            pageReady: te
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (null !== qe && void 0 !== qe && qe.aborted) throw new DOMException("the join was left", "AbortError");
          const le = (se = bs, Qe = performance.now(), null !== se && Qe - se < Jy);
          var se, Qe;
          bs = null;
          const xe = new AbortController,
            Re = null !== (Pe = null === (Ne = ee.session) || void 0 === Ne ? void 0 : Ne.gameNameWithVariation) && void 0 !== Pe ? Pe : null;
          nL(Re), vx({
            controller: xe,
            game: Re
          }), eQ = null, null === (Me = qQ) || void 0 === Me || Me.abort(), qQ = null, YQ = !1, tQ = null, lQ.clear();
          const Le = () => {
            (0, sN.n)(xe, (0, sN.f)(qe))
          };
          null === qe || void 0 === qe || qe.addEventListener("abort", Le, {
            once: !0
          }), KL();
          try {
            var me, ue, He, Xe, de, Ve, Fe;
            const Pe = await pl;
            if (null === Pe || Pe.isStopped || tx) throw new Error("no core is running to join a game with");
            if (Pe.warmBeforeJoin((0, Ay.c)(null !== (me = null === (ue = ee.session) || void 0 === ue ? void 0 : ue.gameNameWithVariation) && void 0 !== me ? me : null), VM.o.Play), ee.session && null !== Ys) {
              const Pe = await Dx(Ys.join(ee.session.gameNameWithVariation), xe.signal);
              if ((0, Uq.p)("webgpuloss")) {
                const Ne = ee.session.gameNameWithVariation,
                  Me = Ys.couldntRunInJoinedGame();
                (0, Lt.b)((ee => ee.noteWasmJoin(Ne, Pe, Me)))
              }
              if (null !== Pe) throw new dP.b(Pe)
            } else null !== Ys && await Dx(Ys.joinWithoutGame(), xe.signal);
            const [, , , {
              joinRoom: Ne
            }] = await Dx((0, qN.c)(Promise.all([(0, be.j)(Pe), Wx(ee), null === te || void 0 === te ? void 0 : te(), ux(), ls()]), xe.signal), xe.signal), Me = ee.session, qe = Me ? {
              ...ax,
              attachSocket: Pe => {
                const Ne = yR(Pe, ee.endpoint);
                var qe;
                null !== Ne && (gs = {
                  conn: Ne,
                  info: Me
                }, null === (qe = Gs) || void 0 === qe || qe(Me.playerDbId));
                return Ne
              }
            } : ax, se = (0, qN.f)(xe.signal), Qe = {
              ...qe,
              attachSocket: ee => (se(), qe.attachSocket(ee))
            }, Re = await Ne(Qe, ee, {
              signal: xe.signal,
              early: Ye
            }).finally(se).catch((ee => {
              throw function(ee) {
                if (!(ee instanceof QP.d)) return ee;
                if ("roomError" === ee.stage && null !== tQ) return zx(new QP.d(ee.message, ee.stage, ee.code, tQ), ee);
                const Pe = "closed" === ee.stage && null !== PQ ? lQ.get(PQ.conn) : void 0;
                return void 0 === Pe ? ee : zx(new QP.d(ee.message, ee.stage, Pe.code, null, ee.socketOpened), ee)
              }(ee)
            }));
            if (ws !== xe) throw Re.leave(), new DOMException("the join was left", "AbortError");
            Ex(Re), (0, hY.c)().join(), null === (He = rl) || void 0 === He || He.newGame();
            const Le = function(ee, Pe) {
              var Ne, Me;
              const {
                session: qe
              } = ee, ye = void 0 === qe ? ee.joinOptions.lobbyName : qe.lobbyName;
              return {
                endpoint: ee.endpoint,
                game: null !== (Ne = null === qe || void 0 === qe ? void 0 : qe.gameNameWithVariation) && void 0 !== Ne ? Ne : ee.roomName,
                lobby: String(null !== ye && void 0 !== ye ? ye : null),
                sessionId: Pe,
                postCookies: null !== (Me = ee.postCookies) && void 0 !== Me ? Me : null
              }
            }(ee, Re.seat.sessionId);
            Us.set(Re, Le), oy(Le);
            const Se = performance.now(),
              Ze = {
                conn: Re.conn,
                rejoin: ye,
                game: null !== (Xe = null === (de = ee.session) || void 0 === de ? void 0 : de.gameNameWithVariation) && void 0 !== Xe ? Xe : "",
                joinedAt: Se,
                rejoinedAt: le ? Se : null,
                overflow: null
              };
            rs = Ze,
              function(ee, Pe) {
                LR();
                const Ne = {
                  endpoint: Pe,
                  roomId: ee.seat.room.roomId,
                  heldConn: 0,
                  dropCode: 0,
                  pendingHold: null,
                  resume: new UM({
                    reconnect: (ee, Pe, Me) => async function(ee, Pe, Ne, Me) {
                      const {
                        roomId: qe,
                        roomToken: ye
                      } = hR(ee, Pe), Ye = Sl;
                      if (null === Ye || Ye.isStopped || tx) throw new Error("no core is running to resume the game on");
                      const {
                        resumeRoom: te
                      } = await Dx(ux(), Ne), le = {
                        ...ax,
                        attachSocket: Pe => Bs !== ee || 0 === ee.heldConn ? (Pe.close(), null) : yR(Pe, ee.endpoint, !0)
                      };
                      return te(le, ee.endpoint, qe, ye, {
                        signal: Ne,
                        onAttached: Me
                      })
                    }(Ne, ee, Pe, Me),
                    releaseSeat: ee => {
                      !async function(ee, Pe) {
                        const {
                          roomId: Ne,
                          roomToken: Me
                        } = hR(ee, Pe);
                        try {
                          const {
                            leaveHeldSeat: Pe
                          } = await ux();
                          await Pe(ee.endpoint, Ne, Me)
                        } catch (qe) {
                          console.warn(`${It} the held seat of a game left while it reconnected couldn't be released`, qe)
                        }
                      }(Ne, ee)
                    },
                    isLive: () => Bs === Ne && null !== rs && !tx,
                    QJ: ee => {
                      as = ee, RR()
                    },
                    onReconnected: ee => {
                      ! function(ee) {
                        const Pe = ns;
                        if (null !== Pe && Pe !== ee) {
                          const Ne = Us.get(Pe);
                          void 0 !== Ne && Us.set(ee, Ne), CQ === Pe && (CQ = ee),
                            function(ee, Pe) {
                              TN === ee && (TN = Pe)
                            }(Pe, ee), Pe.detach()
                        }
                        Ex(ee)
                      }(ee)
                    },
                    onGaveUp: (ee, Pe) => {
                      ! function(ee, Pe, Ne) {
                        var Me, qe;
                        console.warn(`${It} gave up reconnecting (${Ne.reason}, ${Ne.attempts} attempts)`, Ne.lastError), (0, BM.reportReconnectGaveUp)(Ne, Wl);
                        const ye = null !== (Me = null === (qe = rs) || void 0 === qe ? void 0 : qe.rejoin) && void 0 !== Me ? Me : null;
                        mR(ee, "gaveUp"), ox();
                        const Ye = {
                          code: ee.dropCode,
                          name: null,
                          reason: Yl,
                          canReconnect: !Pe,
                          automaticallyReconnect: !1,
                          requiresRefresh: !1
                        };
                        cx(Ye, Pe ? null : ye, !1, {
                          reasonKey: tl,
                          canPlayAgain: Pe
                        })
                      }(Ne, ee, Pe)
                    }
                  })
                };
                Bs = Ne, null !== Cs && Cs.conn === ee.conn && Ne.resume.onInitialInfo(Cs)
              }(Re, ee.endpoint), performance.mark(EY.e), null === (Ve = zQ) || void 0 === Ve || Ve.joined(), null === (Fe = WQ) || void 0 === Fe || Fe.joined(), (0, he.Q)("wasm_joined", Se), gQ.reach("joined", Se), Pe.warmBeforeJoin(new Uint32Array, VM.o.Joined), setTimeout((() => {
                ns === Re && (0, he.s)()
              }), 0), Sx(), console.info(`${It} joined ${ee.roomName} as ${Re.seat.sessionId} at ${Math.round(performance.now())} ms`);
            const je = eQ;
            eQ = null, null !== je && rx(Ze, je.mask, je.frames);
            const Ke = lQ.get(Re.conn);
            return lQ.clear(), void 0 !== Ke && (Ex(null), Ox(Re.conn, Ke.code, Ke.reason)), Re
          } finally {
            var Se;
            null === qe || void 0 === qe || qe.removeEventListener("abort", Le), ws === xe && wx(ns, null), (null === (Se = PQ) || void 0 === Se ? void 0 : Se.join) === xe && (PQ = null)
          }
        }(ee.target, {
          signal: le,
          rejoin: ye(ee.target),
          early: Qe,
          pageReady: te
        });
        return Le = !0, {
          kind: "joined",
          game: Re
        }
      } catch (Je) {
        if (Je instanceof DOMException && "AbortError" === Je.name || se()) return {
          kind: "fN"
        };
        if (tx) return {
          kind: "stopped"
        };
        if (YQ && (YQ = !1, await Ye().catch((ee => {
            console.warn(`${It} the cached traffic code could not be dropped`, ee)
          }))), !xx && null === await pl) return {
          kind: "stopped"
        };
        if (Je instanceof dP.b) return qe(Je, performance.now() - me), {
          kind: "failed",
          error: Je,
          reloading: !1
        };
        const ee = Je instanceof QP.d && Je.code === Me.c.outdatedVersion.code,
          Pe = () => null === ns,
          Ne = await iL({
            site: BM.JOIN_SITE,
            error: Je,
            outdated: ee
          }, (() => {
            qe(Je, performance.now() - me)
          }), {
            stillWanted: Pe
          });
        return {
          kind: "failed",
          error: Je,
          reloading: Ne
        }
      } finally {
        var De;
        Le || Re.end(), RY.d.releaseHold(xe);
        const ee = null === (De = Qe) || void 0 === De ? void 0 : De.release();
        ee && (0, BM.reportUnusedSeat)(ee, Wl)
      }
    }

    function zx(ee, Pe) {
      return ee.stack = Pe.stack, ee
    }

    function Wx(ee) {
      return ee.session ? gl.forJoin(ee.session.gameNameWithVariation) : Promise.resolve()
    }

    function kx(ee, Pe) {
      gl.ahead(ee, Pe)
    }

    function Dx(ee, Pe) {
      return (0, sN.u)(Pe), new Promise(((Ne, Me) => {
        const qe = () => {
          Me((0, sN.f)(Pe))
        };
        Pe.addEventListener("abort", qe, {
          once: !0
        }), ee.then((ee => {
          Pe.removeEventListener("abort", qe), Ne(ee)
        }), (ee => {
          Pe.removeEventListener("abort", qe), Me(ee)
        }))
      }))
    }

    function Jx() {
      vx(null, arguments.length > 0 && void 0 !== arguments[0] && arguments[0])
    }

    function vx(ee) {
      var Pe, Ne, Me;
      let qe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      var ye;
      (NL(null === ee ? "left" : "replaced"), null === ee && gQ.done(), null === (Pe = WQ) || void 0 === Pe || Pe.left(), function() {
        const ee = Bs;
        null !== ee && mR(ee, "left")
      }(), null === wl || wl.left) || (wl.left = !0, null === (ye = (0, be.i)()) || void 0 === ye || ye.socketLeft(), (0, Le.r)({
        websocketUrl: null
      }));
      ws && (0, sN.n)(ws, new DOMException("the join was left", "AbortError")), ox(null !== ee), null === (Ne = Ys) || void 0 === Ne || Ne.leave();
      const Ye = ns;
      null !== ee && RY.d.setGame(ee.game), wx(null, null !== (Me = null === ee || void 0 === ee ? void 0 : ee.controller) && void 0 !== Me ? Me : null), (0, hY.c)().leave(qe), null === Ye || void 0 === Ye || Ye.leave(), null === ee && (nx = !0, Ux()), Tx(0), (0, NN.g)()
    }

    function px() {
      return null !== Sl && 0 !== (Sl.headerWord(qM.K.LoadSteps) & qM.Y.PlayerBound) && HL() && !aQ.isShown()
    }

    function Ax() {
      let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
      const Pe = performance.now();
      return (0, zM.i)(ee, Pe - NQ, Pe - MQ)
    }
    let nx = !1;

    function Ux() {
      const ee = Sl;
      !nx || Fs || Nx || (nx = !1, tx || null === ee || ee.isStopped || ee.releaseLeftGame())
    }

    function wx(ee, Pe) {
      null !== Pe && Pe !== ws && (OQ = document.hidden), null === ee ? cQ.end() : null === ns && cQ.join(px);
      const Ne = ee !== ns;
      if (ns = ee, ws = Pe, fQ.joined(ee), Ne && null !== ZQ) try {
        ZQ.joinChanged()
      } catch (Me) {
        BR(Me)
      }
      null === ns && null === ws || (nx = !1), null === ns && null === ws && RY.d.setGame(void 0)
    }

    function Ex(ee) {
      wx(ee, ws)
    }

    function Tx(ee) {
      const Pe = Sl;
      return null !== ml && !tx && null !== Pe && !Pe.isStopped && (!!ml(QP.h, 0, (0, QP.y)(ee)) && (zs = !0, 0 === ee || Fs || aR(Pe, !1, "all"), !0))
    }

    function ox() {
      var ee, Pe;
      arguments.length > 0 && void 0 !== arguments[0] && arguments[0] || (0, cM.i)();
      const Ne = null !== (ee = null === (Pe = rs) || void 0 === Pe ? void 0 : Pe.overflow) && void 0 !== ee ? ee : null;
      rs = null, null !== Ne && (0, BM.reportEventOverflow)(Ne, Wl)
    }

    function gx() {
      null !== ns || null !== ws ? Jx(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) : YR()
    }

    function Gx(ee, Pe) {
      console.warn(`${It} the event buffer refused records in ${Pe} frames (categories ${ee})`), tx || (null !== rs ? rx(rs, ee, Pe) : null !== ws && function(ee, Pe, Ne) {
        var Me;
        const qe = function(ee, Pe) {
          return null === ee ? "drop" : ee.activated ? "keep" : 0 !== (Pe & qM.x.NetSession) ? "fail" : "drop"
        }((null === (Me = PQ) || void 0 === Me ? void 0 : Me.join) === ee ? PQ : null, Pe);
        "keep" === qe ? eQ = {
          mask: Pe,
          frames: Ne
        } : "fail" === qe && (0, sN.n)(ee, new Error("the join's net session was lost to an event overflow"))
      }(ws, ee, Pe))
    }

    function rx(ee, Pe, Ne) {
      const Me = ee.overflow ??= {
        frames: 0,
        acks: 0,
        mask: 0,
        outcome: null
      };
      Me.frames += Ne, Me.acks++, Me.mask |= Pe;
      const qe = function(ee, Pe, Ne) {
        if (0 === (ee & qM.x.NetSession)) return "none";
        const Me = null !== Pe.rejoinedAt && Ne - Pe.rejoinedAt < vy;
        return null === Pe.rejoin || Me ? "fail" : "rejoin"
      }(Pe, ee, performance.now());
      "none" !== qe && queueMicrotask((() => {
        if (rs !== ee) return;
        const Pe = "rejoin" === qe && Ax();
        Me.outcome = Pe ? "rejoined" : "failed", cx(function(ee, Pe) {
          return {
            code: 0,
            name: "eventOverflow",
            reason: "Your game fell behind the server.",
            canReconnect: ee,
            automaticallyReconnect: Pe,
            requiresRefresh: !1
          }
        }(null !== ee.rejoin, Pe), ee.rejoin, Pe), Jx(), Pe && (bs = performance.now())
      }))
    }

    function Bx() {
      Px && function(ee, Pe) {
        let {
          mesh: Ne,
          worldgen: Me,
          modelPool: qe
        } = ee;
        "landingPage" === Pe ? (null === Ne || void 0 === Ne || Ne.stopWorkers(), null === Me || void 0 === Me || Me.stopWorker(), null === qe || void 0 === qe || qe.stopWorkers()) : ((0, FP.k)(Pe) || "inGame" === Pe) && (null === Ne || void 0 === Ne || Ne.restartWorkers(), null === qe || void 0 === qe || qe.startWorkers())
      }({
        mesh: rl,
        worldgen: Tl,
        modelPool: bl
      }, FP.d.get("gameState"))
    }

    function Cx(ee) {
      Nx = ee, Mx && fx(Mx, ee), Ux()
    }

    function fx(ee, Pe) {
      ee.style.visibility = Pe ? "visible" : "hidden"
    }

    function Ix(ee) {
      var Pe;
      const Ne = ee.roomName,
        Me = null !== (Pe = ee.joinOptions.lobbyName) && void 0 !== Pe ? Pe : null;
      return () => {
        jx(Ne, Me)
      }
    }

    function ix() {
      return Ne.e(163).then((() => Ne(56013))).then((ee => {
        let {
          invalidateGuestTrafficCode: Pe
        } = ee;
        return Pe()
      })).catch((ee => {
        console.warn(`${It} the cached traffic code could not be dropped`, ee)
      }))
    }

    function Ox(ee, Pe, Ne) {
      var qe, ye, Ye;
      let te = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      if (tx) return;
      if ((null === (qe = rs) || void 0 === qe ? void 0 : qe.conn) !== ee) return void(null !== ws && lQ.set(ee, {
        code: Pe,
        reason: Ne
      }));
      NL("lost");
      const le = (null === (ye = CQ) || void 0 === ye ? void 0 : ye.conn) !== ee,
        {
          rejoin: se,
          game: Qe,
          joinedAt: xe
        } = rs;
      ox(), LR();
      const Re = (0, lP.i)(Pe, (0, ny.f)(ee));
      if (console.info(`${It} the game's connection closed with code ${Pe} (${null!==(Ye=Re.name)&&void 0!==Ye?Ye:"unrecognised"})`), Pe === Me.c.gameOrPluginKick.code || te || (0, BM.reportDisconnect)(Re, Wl, {
          closeReason: Ne,
          sinceJoinedMs: performance.now() - xe,
          game: Qe
        }), Re.requiresRefresh) {
        const ee = "outdatedVersion" === Re.name,
          Ne = new Error(`the game's connection closed with code ${Pe}`),
          Me = () => null === rs && null === ws;
        return void iL({
          site: BM.JOIN_SITE,
          error: Ne,
          outdated: ee
        }, (() => {
          Me() && cx(Re, null, !1)
        }), {
          stillWanted: Me
        })
      }
      const Le = Re.canReconnect ? se : null,
        me = null !== Le && (Re.automaticallyReconnect || le && OQ && "inactivity" === Re.name) && Ax(Pe);
      cx(Re, Le, me)
    }

    function cx(ee, Pe, Ne) {
      var qe;
      let ye = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {
        reasonKey: null,
        canPlayAgain: !1
      };
      if (Yx) return;
      RY.d.unwantedLeave(Ne && null !== Pe && 0 === yQ.size), null === (qe = qQ) || void 0 === qe || qe.abort();
      const Ye = new AbortController;
      qQ = Ye;
      const te = null === Pe ? null : () => {
        Ye.signal.aborted || (Ye.abort(), Pe())
      };
      if (Ne && null !== te) {
        const Pe = ee.code === Me.c.roomOutOfMemory.code;
        NQ = performance.now(), Pe && (MQ = NQ);
        const Ne = new GN.d(zM.c, (() => {
          NQ = performance.now(), Pe && (MQ = NQ), te()
        }));
        Ye.signal.addEventListener("abort", (() => {
          Ne.stop()
        }))
      }
      const le = {
        code: ee.code,
        name: ee.name,
        reason: ee.reason,
        reasonKey: ye.reasonKey,
        reconnect: te,
        reconnecting: Ne,
        requiresRefresh: ee.requiresRefresh,
        canPlayAgain: ye.canPlayAgain
      };
      if (yQ.size > 0)
        for (const Me of [...yQ]) try {
          Me(le)
        } catch (se) {
          console.error(`${It} an unwanted-leave listener threw`, se)
        } else wP((0, pP.j)(ee, null !== te, Ne), Ye.signal).then((Pe => {
          Pe && (null !== te ? te() : ee.requiresRefresh && (0, VP.i)())
        }))
    }
    const ax = {
      attachSocket: ee => yR(ee),
      onConnection: ee => (sQ.add(ee), () => {
        sQ.delete(ee)
      }),
      sendRaw: (ee, Pe) => {
        const Ne = wl;
        return null !== Ne && Ne.conn === ee && VL(Ne, Pe)
      },
      leaveRoom: Tx,
      closeSocket: ee => {
        var Pe;
        (null === (Pe = wl) || void 0 === Pe ? void 0 : Pe.conn) === ee && YR()
      },
      flushNet: tR
    };

    function bx(ee) {
      var Pe;
      let {
        aux: Ne,
        payload: Me
      } = ee;
      null === (Pe = Sl) || void 0 === Pe || Pe.queueOptions(Ne, Me)
    }

    function eR(ee, Pe) {
      bx(function(ee, Pe) {
        return UY = ee ? {
          preventMovement: Pe
        } : null, ee ? wY(Pe) : {
          aux: MM.sc.AdEnd,
          payload: nY
        }
      }(ee, Pe))
    }

    function PR(ee) {
      var Pe;
      vs = ee, null === (Pe = Sl) || void 0 === Pe || Pe.setUiPrefs(ee)
    }

    function NR(ee, Pe) {
      zl.setMaster(ee, Pe)
    }

    function MR(ee) {
      var Pe;
      ps = ee, null === (Pe = Sl) || void 0 === Pe || Pe.setEnvPrefs(ee)
    }

    function qR(ee) {
      var Pe;
      As = ee, null === (Pe = Sl) || void 0 === Pe || Pe.setLookPrefs(ee)
    }

    function yR(ee) {
      var Pe;
      let Ne = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new URL(ee.url).origin,
        Me = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      if (ee.readyState === WebSocket.CLOSING || ee.readyState === WebSocket.CLOSED) return console.warn(`${It} a closing or closed socket can't be attached`), null;
      const qe = Sl;
      if (!qe || qe.isStopped) return console.warn(`${It} no core is running to attach a socket to`), ee.close(), null;
      if (null === (0, be.i)()) return console.warn(`${It} the game has not started to attach a socket to`), ee.close(), null;
      if (Ls > MM.w) return console.warn(`${It} this core has attached all the sockets it can; reload to play on`), ee.close(), null;
      if (zs && !Fs && (aR(qe, !1, "all"), qe.isStopped || tx)) return ee.close(), null;
      YR();
      const ye = Ls++;
      if (!dR(qe, "open", ye, Me ? MM.qc.Resume : 0)) return ee.close(), null;
      Me || PN.b.reset(), PQ = null === ws ? null : {
        join: ws,
        conn: ye,
        activated: !1
      }, ee.binaryType = "arraybuffer";
      const Ye = new wM((() => {
          ! function(ee, Pe) {
            if (wl !== Pe || ee.isStopped || null === QR(Pe, ql)) return;
            Pe.detach(), wl = null, sR(ee, Pe, ql, "", !0), Pe.ws.close()
          }(qe, te)
        })),
        te = {
          ws: ee,
          conn: ye,
          pending: [],
          pendingBytes: 0,
          left: !1,
          resume: Me,
          token: null,
          detach: () => {
            Ye.dispose(), ee.removeEventListener("message", le), ee.removeEventListener("open", se), ee.removeEventListener("close", Qe)
          }
        },
        le = ee => {
          if (ee.data instanceof ArrayBuffer) {
            var Pe;
            const Ne = new Uint8Array(ee.data);
            Ye.heard(), te.token = null !== (Pe = (0, EM.e)(Ne)) && void 0 !== Pe ? Pe : te.token,
              function(ee, Pe, Ne) {
                oL(ee, (() => {
                  ee.rings.net.writeFrame(Pe, Ne) || ee.crash(VM.w, `a socket frame of ${Ne.byteLength} bytes did not fit the net-in ring`)
                }));
                const Me = ee.rings.net.cursor >= Ml;
                !CL() && (Me || ee.netWrittenSinceFrame >= Nl) && aR(ee, !1, document.hidden ? "all" : "budget");
                IL(ee)
              }(qe, ye, Ne)
          }
        },
        se = () => {
          Me || (0, he.Q)("wasm_socket_open", performance.now());
          for (const Pe of te.pending.splice(0)) ee.send(Pe);
          te.pendingBytes = 0
        },
        Qe = ee => {
          if (wl === te && qe.rings.net.cursor > 0 && aR(qe, !1, "all"), wl === te) {
            if (te.detach(), wl = null, sR(qe, te, ee.code, ee.reason) || lR(qe, te)) return;
            dR(qe, "close", ye), xR(ye, te.left), Ox(ye, ee.code, ee.reason)
          }
        };
      return ee.addEventListener("message", le), ee.addEventListener("open", se), ee.addEventListener("close", Qe), wl = te, null === (Pe = (0, be.i)()) || void 0 === Pe || Pe.socketAttached(ye), (0, Le.r)({
        websocketUrl: Ne
      }), ye
    }

    function YR() {
      const ee = wl;
      if (!ee) return;
      const Pe = Sl,
        Ne = ee.resume;
      Ne && (tR(), wl !== ee) || (wl = null, ee.detach(), ee.ws.close(), null !== Pe && (lR(Pe, ee) || Ne && sR(Pe, ee, yl)) || (null !== Pe && dR(Pe, "close", ee.conn), xR(ee.conn, ee.left)))
    }

    function tR() {
      const ee = Sl;
      null !== ee && !ee.isStopped && !tx && !Fs && ee.rings.net.cursor > 0 && aR(ee, !1, "all")
    }

    function lR(ee, Pe) {
      var Ne;
      if (!Pe.resume) return !1;
      const Me = Bs;
      return null !== Me && null !== Pe.token && "" !== Pe.token && (Me.pendingHold = {
        conn: Pe.conn,
        token: `${Me.roomId}:${Pe.token}`
      }), dR(ee, "close", Pe.conn), null === (Ne = (0, be.i)()) || void 0 === Ne || Ne.socketDetached(Pe.conn), !0
    }

    function sR(ee, Pe, Ne) {
      let Me = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "",
        qe = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
      const ye = QR(Pe, Ne);
      if (null === ye) return !1;
      const {
        held: Ye,
        token: te,
        game: le,
        joinedAt: se
      } = ye;
      if (!dR(ee, "close", Pe.conn, MM.C.Held)) return !0;
      console.warn(`${It} the game's connection ${qe?"went silent":`dropped with code ${Ne}`}, holding it`);
      const Qe = {
        closeReason: Me,
        sinceJoinedMs: performance.now() - se,
        game: le
      };
      return (0, BM.reportDisconnect)((0, lP.i)(Ne), Wl, Qe, qe ? "silent" : void 0), Ye.heldConn = Pe.conn, Ye.dropCode = Ne, Ye.pendingHold = {
        conn: Pe.conn,
        token: `${Ye.roomId}:${te}`
      }, Fs || aR(ee, !1, "all"), !0
    }

    function QR(ee, Pe) {
      const Ne = Bs,
        qe = rs,
        ye = ee.token;
      return null === Ne || null === qe || tx || ee.left || qe.conn !== ee.conn || null === ye || "" === ye ? null : (0, Me.e)(Pe) && Ne.resume.canHoldSeat() ? {
        held: Ne,
        token: ye,
        game: qe.game,
        joinedAt: qe.joinedAt
      } : null
    }

    function xR(ee, Pe) {
      var Ne;
      null === (Ne = (0, be.i)()) || void 0 === Ne || Ne.closeGame(ee), (0, AY.c)().close(ee), Pe || (0, Le.r)({
        websocketUrl: null
      })
    }

    function RR() {
      const ee = as;
      if (null === ee) return;
      const Pe = (0, be.i)();
      tx || null === Pe || Pe.QJ(ee) ? as = null : performance.now() - Ws.pause >= sl && (Ws.pause = performance.now(), console.warn(`${It} the cmd ring had no room for SetPaused(${ee}): written before the next frame`))
    }

    function LR() {
      const ee = Bs;
      Bs = null, null === ee || void 0 === ee || ee.resume.dispose()
    }

    function mR(ee, Pe) {
      var Ne, Me;
      const {
        heldConn: qe
      } = ee, ye = ee.resume.resumingConn;
      ee.heldConn = 0, ee.pendingHold = null, Bs === ee && (Bs = null), "left" === Pe ? ee.resume.leave() : ee.resume.dispose(), 0 === cs || (null === (Ne = wl) || void 0 === Ne ? void 0 : Ne.conn) !== cs || "left" === Pe && (null === (Me = ns) || void 0 === Me ? void 0 : Me.conn) === cs || XR(cs), "gaveUp" === Pe && 0 !== ye && XR(ye), 0 !== qe && "refused" !== Pe && (console.info(`${It} the game held through its drop ${"left"===Pe?"was left":"is given up"}`), null === Sl || Sl.isStopped || dR(Sl, "close", qe), xR(qe, !1))
    }

    function hR(ee, Pe) {
      const Ne = Pe.indexOf(":");
      return {
        roomId: Ne < 0 ? ee.roomId : Pe.slice(0, Ne),
        roomToken: Pe.slice(Ne + 1)
      }
    }

    function uR(ee) {
      (0, Xe.logClientMeasurement)("join_preload", ee, {
        client: "wasm"
      })
    }

    function HR(ee) {
      var Pe;
      Cs = ee;
      const Ne = ee.replayOffer && Os !== ee.conn;
      is = Ne ? ee.conn : 0, fs = Ne || Is.has(ee.conn) ? 0 : ee.conn, oe.admitted(), ee.conn === cs && (cs = 0);
      const Me = Bs;
      null !== Me && (null === (Pe = rs) || void 0 === Pe ? void 0 : Pe.conn) === ee.conn && Me.resume.onInitialInfo(ee)
    }

    function XR(ee) {
      var Pe;
      const Ne = wl;
      (null === Ne || void 0 === Ne ? void 0 : Ne.conn) === ee && (Ne.left = !0, null === (Pe = (0, be.i)()) || void 0 === Pe || Pe.socketLeft(), (0, Le.r)({
        websocketUrl: null
      }), Tx(ee) ? setTimeout((() => {
        wl === Ne && YR()
      }), QP.f) : YR())
    }

    function dR(ee, Pe, Ne) {
      let Me = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        qe = !1;
      return oL(ee, (() => {
        const {
          net: ye
        } = ee.rings;
        qe = "open" === Pe ? ye.writeOpen(Ne, Me) : ye.writeClose(Ne, Me), qe || ee.crash(VM.w, `a socket ${Pe} did not fit the net-in ring`)
      })), qe
    }

    function VR(ee, Pe, Ne) {
      let Me = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const qe = "noContext" === Pe ? "noContext" : "blockedAfterLoss" === Pe ? "graphicsLost" : ee;
      (0, BM.showUnsupported)(qe, "unsupported", Ne, {
        ...Me,
        decline: Pe
      })
    }
    const FR = 1500;

    function SR(ee) {
      return (0, HM.z)(ee) && (0, HM.A)(ee)
    }
    const ZR = "wasmNoContextWaited";

    function jR(ee, Pe) {
      const Ne = (0, HM.A)(ee),
        Me = Ne ? (0, HM.Ob)() : "",
        qe = Pe || (0, HM.xb)(Me) ? "blockedAfterLoss" : Ne ? "noContext" : "unsupported",
        ye = `No WebGPU or WebGL2, and WebGL1 lacks ${ee.missing.join(", ")}`;
      return {
        decline: qe,
        detail: "" === Me ? ye : `${ye}; ${Me}`,
        details: {
          missing: ee.missing.join(",")
        },
        retries: "unsupported" !== qe && Px
      }
    }
    const KR = "; again after a reload";

    function zR() {
      try {
        SL()
      } catch (ee) {
        console.warn(`${It} stopping before the reload threw`, ee)
      }
    }

    function WR(ee) {
      console.warn(`${It} ${ee}: reloading once more onto the wasm client`), (0, kY.x)(), (0, BM.flushCrashReports)(VP.c).then(VP.i, VP.i)
    }

    function kR() {
      return Px && "address" !== aP.r.reason
    }

    function DR(ee, Pe, Ne, Me) {
      return hQ(ee, Pe, Ne, Me)
    }

    function JR() {
      null === XQ || null === Sl || Sl.isStopped || tx || null !== Ps || null === ml || (Ps = XQ(ml, AR, nR().follow))
    }

    function vR() {
      var ee, Pe, Ne;
      return null !== (ee = null === (Pe = jl) || void 0 === Pe || null === (Ne = Pe.textures) || void 0 === Ne ? void 0 : Ne.files()) && void 0 !== ee ? ee : null
    }

    function pR(ee) {
      nR().follow((Pe => {
        null !== Pe && Promise.all([Promise.all([Ne.e(308), Ne.e(65)]).then((() => Ne(56064))), (0, kY.cb)()]).then((ee => {
          let [{
            followPagePackFiles: Ne
          }, Me] = ee;
          const qe = null === Me || (0, HM.z)(Me) ? "webgl" : Me.backend;
          Ne(Pe, xY.e, qe, (ee => {
            xY.e.setPageFiles(ee)
          }), AR)
        }), (Pe => {
          console.warn(`${It} the texture pack's files didn't load: the previews draw the shipped ones until the next opens`, Pe), ee()
        }))
      }))
    }

    function AR(ee, Pe) {
      console.warn(`${It} ${ee}`, Pe)
    }

    function nR() {
      return Zl ??= new aY({
        load: ee => Promise.all([Ne.e(308), Ne.e(81)]).then((() => Ne(56066))).then((Pe => {
          let {
            startPageTexturePackFeed: Ne
          } = Pe;
          return Ne(AR, ee)
        })),
        store: Be.i,
        Tx: ee => {
          pl.then((() => {
            (0, BM.reportTexturePackFeedLoadFailure)(ee, Wl)
          }))
        }
      }), Zl
    }
    const UR = ee => nR().follow(ee);

    function wR() {
      return nR().loaded()
    }
    const ER = function(ee, Pe, Ne) {
        let Me = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => performance.now(),
          qe = 0;
        return async function(ye, Ye) {
          let te = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !0;
          const le = ++qe,
            se = Me() + Pe,
            Qe = await
          function(ee, Pe) {
            let Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {};
            return new Promise((Me => {
              const qe = setTimeout((() => {
                Me(null), ee.then((ee => {
                  null !== ee && (ee.joinedWithout(), Ne(ee))
                }))
              }), Pe);
              ee.then((ee => {
                clearTimeout(qe), Me(ee)
              }))
            }))
          }(ee(ye), Pe, (ee => {
            le === qe && te() && Ye(ee, Me() + Pe).catch((ee => {
              Ne("the texture pack step after the join failed", ee)
            }))
          }));
          return null === Qe ? null : Ye(Qe, se)
        }
      }((ee => (0, oP.h)(ee) ? nR().request() : nR().forJoin()), cY.d, AR),
      TR = function(ee, Pe) {
        let Ne = !1;
        return {
          setGamePackConfirm: ee => {
            Ne = null !== ee, Pe(ee)
          },
          packStep: (Pe, Me, qe) => ee(Pe, Me, (() => Ne && qe()))
        }
      }(ER, (ee => {
        nR().setGamePackConfirm(ee)
      }));

    function oR(ee) {
      TR.setGamePackConfirm(ee)
    }

    function gR() {
      if (tx || null !== ZQ || null === dQ || null === SQ) return;
      const {
        backend: ee,
        canvas: Pe,
        fallbackReason: Ne,
        adapterVendor: Me
      } = SQ, qe = dQ;
      dQ = null;
      try {
        ZQ = qe({
          backend: ee,
          canvas: Pe,
          fallbackReason: Ne,
          adapterVendor: Me,
          joinedGame: () => tx ? null : ns,
          canSend: () => !tx && null !== ns && ns.conn === fs,
          inGame: rR,
          shaderPackReach: () => {
            var ee, Pe;
            return null !== (ee = null === (Pe = Ys) || void 0 === Pe ? void 0 : Pe.reachInJoinedGame()) && void 0 !== ee ? ee : null
          },
          shaderPackImpl: () => {
            var ee, Pe;
            return null !== (ee = null === (Pe = Ys) || void 0 === Pe ? void 0 : Pe.implInJoinedGame()) && void 0 !== ee ? ee : null
          },
          shaderPackSpotFrames: () => {
            var ee, Pe;
            return null !== (ee = null === (Pe = Sl) || void 0 === Pe ? void 0 : Pe.shaderPackSpotFrames()) && void 0 !== ee ? ee : null
          },
          Xk: () => Ns,
          msaa: () => FQ > 1,
          writeCmd: (ee, Pe, Ne) => null !== ml && ml(ee, Pe, Ne),
          takeFailedMeshJobs: () => {
            var ee, Pe;
            return null !== (ee = null === (Pe = rl) || void 0 === Pe ? void 0 : Pe.takeFailedMeshJobs()) && void 0 !== ee ? ee : 0
          },
          readLoadCounts: ee => {
            var Pe, Ne;
            return null !== (Pe = null === (Ne = Sl) || void 0 === Ne ? void 0 : Ne.readLoadCounts(ee)) && void 0 !== Pe && Pe
          },
          mainStalled: (ee, Pe, Ne, Me) => {
            (0, BM.reportMainStall)(ee, Pe, Ne, Me, Wl)
          },
          zD: ee => {
            var Pe, Ne, Me;
            return null !== (Pe = null === (Ne = LQ) || void 0 === Ne || null === (Me = Ne.zD) || void 0 === Me ? void 0 : Me.call(Ne, ee)) && void 0 !== Pe ? Pe : -1
          }
        })
      } catch (ye) {
        console.error(`${It} the frame telemetry didn't start`, ye)
      }
    }

    function GR(ee, Pe) {
      try {
        var Ne, Me, qe;
        const ye = QQ && null !== (Ne = null === (Me = Sl) || void 0 === Me || null === (qe = Me.lastHeader) || void 0 === qe ? void 0 : qe.renderPending) && void 0 !== Ne ? Ne : 0;
        (0, Ry.j)(Pe, ee, rR() && !(null !== UY), ye)
      } catch (ye) {
        (0, Ry.w)(), console.error(`${It} the quality steps stopped`, ye)
      }
    }

    function rR() {
      return null !== ns && CQ === ns && !tx
    }

    function BR(ee) {
      const Pe = ZQ;
      ZQ = null;
      try {
        null === Pe || void 0 === Pe || Pe.stop()
      } catch {}
      console.error(`${It} the frame telemetry threw: it stops`, ee)
    }

    function CR(ee) {
      var Pe, Ne, Me, qe;
      if ((0, AY.c)().fire(ee), "message" === ee.type) {
        if (Zs++, ee.Rt === MM.Wc.ERROR && null !== ws) {
          var ye;
          const {
            text: Pe,
            dropsCache: Ne
          } = (0, lP.o)((new TextDecoder).decode(ee.payload));
          YQ ||= Ne, (null === (ye = PQ) || void 0 === ye ? void 0 : ye.conn) === ee.conn && (tQ = Pe)
        } else if (ee.Rt === qM.sc.ResumeComplete) {
          var Ye;
          Os = ee.conn, ee.conn === is && (is = 0, fs = Is.has(ee.conn) ? 0 : ee.conn), null === (Ye = Bs) || void 0 === Ye || Ye.resume.onResumeComplete(ee.conn)
        }
        return
      }
      ee.phase === MM.F.Left ? Ks = ee.conn : ee.phase === MM.F.Activated && (null === (Pe = PQ) || void 0 === Pe ? void 0 : Pe.conn) === ee.conn ? PQ.activated = !0 : ee.phase === MM.F.Resumed ? function(ee) {
        var Pe, Ne;
        cs = ee;
        const Me = Bs;
        if (null === Me || 0 === Me.heldConn || (null === (Pe = wl) || void 0 === Pe ? void 0 : Pe.conn) !== ee || !wl.resume || null === rs) return;
        console.info(`${It} the game resumed on conn ${ee}, waiting for its InitialInfo`);
        const qe = Me.heldConn;
        Me.heldConn = 0, wl.resume = !1, rs.conn = ee, (null === (Ne = gs) || void 0 === Ne ? void 0 : Ne.conn) === qe && (gs = {
          conn: ee,
          info: gs.info
        }), PN.b.apply({
          shopInfo: null,
          _shopVersion: gP.d
        })
      }(ee.conn) : ee.phase === MM.F.Held ? function(ee) {
        var Pe;
        const Ne = Bs,
          Me = null !== (Pe = null === Ne || void 0 === Ne ? void 0 : Ne.pendingHold) && void 0 !== Pe ? Pe : null;
        if (null !== Ne && null !== Me && Me.conn === ee) return Ne.pendingHold = null, Ne.heldConn = ee, cs = 0, console.warn(`${It} the core holds the game, reconnecting`), void Ne.resume.onDropped(Me.token);
        if (ee === cs) {
          cs = 0;
          const Pe = Sl;
          null === Pe || Pe.isStopped || (console.info(`${It} the core held again a resumed game the shell ended before its InitialInfo: closing it again`), dR(Pe, "close", ee))
        }
      }(ee.conn) : ee.phase === MM.F.Closed && (null === (Ne = Bs) || void 0 === Ne || null === (Me = Ne.pendingHold) || void 0 === Me ? void 0 : Me.conn) === ee.conn && (Bs.heldConn === ee.conn ? function(ee) {
        const Pe = ee.heldConn,
          Ne = ee.dropCode;
        mR(ee, "refused"), console.info(`${It} the core didn't hold the game through its drop: it hadn't started`), queueMicrotask((() => {
          xR(Pe, !1), Ox(Pe, Ne, "", !0)
        }))
      }(Bs) : Bs.pendingHold = null), ee.phase !== MM.F.Held && ee.phase !== MM.F.Left && ee.phase !== MM.F.Closed || (Is.add(ee.conn), ee.conn === fs && (fs = 0));
      const te = Object.keys(MM.F).find((Pe => MM.F[Pe] === ee.phase)),
        le = 0 === ee.code ? "" : ` (code ${ee.code})`;
      console.info(`${It} conn ${ee.conn}: ${null!==te&&void 0!==te?te:ee.phase}${le}, ${Zs} raw messages so far`), (null === (qe = ns) || void 0 === qe ? void 0 : qe.conn) !== ee.conn || ee.phase !== MM.F.Left && ee.phase !== MM.F.Closed || Ex(null), os !== ee.conn || ee.phase !== MM.F.Left && ee.phase !== MM.F.Closed || (os = null, null === ns && null === ws && RY.d.setGame(void 0));
      for (const Qe of [...sQ]) try {
        Qe(ee.conn, ee.phase, ee.code)
      } catch (se) {
        (0, yM.k)(se, `${It} a connection listener threw`)
      }
    }
    const fR = 9e4,
      IR = 1e3;

    function iR() {
      (0, kY.x)(), ex.forget(), null === ns && null === ws || (0, yq.f)(), queueMicrotask((() => {
        zR(), (0, BM.flushCrashReports)(VP.c).then(VP.i, VP.i)
      }))
    }

    function OR() {
      const ee = Sl;
      null === ee || ee.isStopped || null === wl || Fs || !ee.hasPendingCommands() || aR(ee, !1, "budget")
    }

    function cR(ee) {
      var Pe;
      const Ne = ns;
      ee.persisted || null === Ne || (null === (Pe = wl) || void 0 === Pe ? void 0 : Pe.conn) !== Ne.conn || wl.left || Ne.leave()
    }

    function aR(ee, Pe, Me) {
      let qe = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3],
        ye = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "other";
      const Ye = Fs;
      Fs = !0;
      try {
        const te = ee.rings.net.cursor >= Ml;
        te && "all" !== Me && !document.hidden && kL("backlog", `a shown tab's net-in is ${ee.rings.net.cursor} bytes behind: one frame reads it all`);
        return function(ee, Pe, Me, qe, ye, Ye) {
          var te, le, se, Qe, xe;
          if (tx) return !1;
          const Re = performance.now();
          if (oL(ee, eL), tx || ee.isStopped) return !1;
          XL() && xs("modelsIn");
          RR(), ms = performance.now();
          const Le = ms;
          Ks = null, zs = !1, (0, ae.G)(), null === (te = Ol) || void 0 === te || te.beforeFrame(), Ky(ms, ee), (0, ae.z)(ms, PL), Vs = !0;
          const me = Pe && HL();
          null !== kl && zN.d.beforeFrame(kl, ms);
          let ue;
          try {
            ue = ee.frame(ms, me, Me)
          } finally {
            Vs = !1
          }
          if (!ue) return !1;
          const Xe = ee.lastFrameKind;
          null === (le = KQ) || void 0 === le || le.frame(ee, Xe, {
            enteredMs: Re,
            coreStartMs: Le,
            raf: ye,
            nested: Ye,
            skippedAnimationFrames: Ss
          }), Ye || (Ss = 0);
          VQ.observe(null !== (se = null === (Qe = ee.lastHeader) || void 0 === Qe ? void 0 : Qe.chunksCancelled) && void 0 !== se ? se : 0);
          const de = (0, FN.d)(Xe);
          (function(ee) {
            null !== dt && dt.afterFrame(performance.now(), ee)
          })(de), null === (xe = zQ) || void 0 === xe || xe.frame(ee, ms), Pe && (iQ = de);
          de && ((0, iP.d)(), (0, hN.e)(ms), oQ.frame(ms), cQ.end());
          if (null !== ZQ) try {
            ZQ.frameRan(ee, ms, performance.now(), Xe)
          } catch (Fe) {
            BR(Fe)
          }
          "drawn" === Xe && uL() && function() {
            for (const ee of [...KY]) ee()
          }();
          ee.forEachNetOut(dL);
          const Ve = wl;
          null !== Ks && (null === Ve || void 0 === Ve ? void 0 : Ve.conn) === Ks && VL(Ve, QP.k);
          hL(ee), fQ.watching && function(ee) {
            const Pe = fQ.frame(CQ, ee.headerWord(qM.K.LoadSteps));
            if (null === Pe) return;
            setTimeout((() => {
              ns === Pe && CQ !== Pe && (0, he.x)()
            }), 0)
          }(ee);
          (function(ee) {
            const Pe = 0 !== (ee.headerWord(qM.K.LoadSteps) & qM.Y.JoinPreload);
            Pe !== Ts && (Ts = Pe, (0, BM.setCrashAdPreload)(Pe), (0, cM.V)())
          })(ee), Pe && (! function(ee) {
            var Pe, Me, qe, ye, Ye;
            if (null === ns || !HL()) return;
            const te = ee.headerWord(qM.K.LoadSteps);
            null === TQ || CQ === ns && !TQ.frame(ms, 0 !== (te & qM.Z.TerrainDrawn)) || (TQ = null);
            if (0 === (te & qM.Y.PlayerBound)) return;
            const le = ee.lastHeader,
              se = !QQ || 0 === (null === le || void 0 === le ? void 0 : le.renderPending);
            !pQ && se && (pQ = !0, performance.mark(Pl));
            if (CQ === ns) return;
            const Qe = null !== (Pe = null === le || void 0 === le ? void 0 : le.firstView) && void 0 !== Pe ? Pe : MM._.NotYet;
            if (QQ && Qe === MM._.NotYet) return void(0, xq.j)();
            if (vQ && (!0 !== (null === (Me = (0, be.i)()) || void 0 === Me ? void 0 : Me.isSessionLive) || !se)) return;
            var xe;
            CQ = ns, cQ.shown(), (0, hY.c)().view(), QQ && null !== rs && (0, Ay.g)(rs.game, null !== (xe = ee.firstViewTerrainCodes()) && void 0 !== xe ? xe : []);
            const Re = ns;
            if (setTimeout((() => {
                if (ns === Re) {
                  const ee = performance.now();
                  (0, xq.i)((() => {
                    ns === Re && (0, he.t)(ee)
                  }))
                }
              }), 0), null === (qe = Ys) || void 0 === qe || qe.playable(), function() {
                clearTimeout(Ul), Ul = setTimeout((() => {
                  rR() && rL((ee => {
                    let {
                      prefetchWorldgenWorker: Pe
                    } = ee;
                    Pe()
                  }))
                }), Rl)
              }(), oN(Re, BL), vQ) return;
            vQ = !0, gQ.done(), oQ.shown(), performance.mark(EY.d), null === (ye = zQ) || void 0 === ye || ye.view(), Rt((() => bl)), (0, Uq.p)("render") && Promise.all([Ne.e(110), Ne.e(69)]).then((() => Ne(7631))).then((ee => {
              let {
                renderDebugPlayable: Pe
              } = ee;
              Pe()
            }), (ee => {
              console.warn("The render debug topic didn't load", ee)
            }));
            const Le = Math.round(performance.now()),
              me = ee.readViewQueuedPrograms();
            null !== me && (0, he.Q)("wasm_view_links", Le, (0, He.fc)(me));
            const ue = null === EQ || null === UQ ? 0 : Math.max(0, UQ - EQ),
              Xe = null === EQ ? null : Math.max(0, Le - EQ),
              de = QQ ? ee.readFirstViewWait(ue, null !== Xe && void 0 !== Xe ? Xe : 0) : null;
            null !== de && (0, he.P)(de);
            let Ve = null;
            if (QQ && Qe !== MM._.Drawn) {
              const Pe = Qe === MM._.HeldBackstop ? "held_draws" : "long",
                {
                  cause: Ne
                } = RL(ee);
              if (console.warn(`${It} playable at ${Le} ms on the first view's ${Pe} backstop, ${Ne}: it wasn't drawn whole in time`), Ve = {
                  backstop: Pe,
                  cause: Ne
                }, (0, he.Q)("wasm_view_backstop", Le, `${Pe}:${Ne}`), "long" === Pe) {
                var Fe, Se;
                const Pe = null !== (Fe = null === (Se = rs) || void 0 === Se ? void 0 : Se.game) && void 0 !== Fe ? Fe : "";
                TQ = new Yq.c((() => {
                  const {
                    cause: Ne,
                    census: Me
                  } = RL(ee);
                  (0, BM.reportFirstViewNoTerrain)(Pe, Ne, Me, Wl), (0, cP.q)("noTerrain")
                }))
              }
            } else console.info(`${It} playable at ${Le} ms${QQ?"":" (no renderer)"}`);
            null === (Ye = KQ) || void 0 === Ye || Ye.playable({
              at: Le,
              sinceBoundMs: Xe,
              rendererBound: QQ,
              shownBy: Ve
            }), setTimeout(HQ, 0), (0, YN.d)().catch((ee => {
              console.error(`${It} item sprites didn't load, so item particles show the missing texture`, ee)
            })), NY.c.warm()
          }(ee), de && null !== ns && 0 !== (ee.headerWord(qM.K.LoadSteps) & qM.Z.MeshLanded) && (IQ = ns), (0, MY.j)(null !== ns && IQ === ns && CQ !== ns), (0, MY.n)(null !== ns), (0, MY.q)(null !== ns && CQ === ns));
          (0, VM.N)(ee, {
            worldgen: Tl,
            mesh: rl
          }),
          function(ee) {
            ee.forEachEvent(Wy);
            for (const Pe of zy) try {
              (0, Fy.c)(Pe)
            } catch (Fe) {
              if ((0, yM.e)(Fe)) {
                ee.crashOn(VM.l, Fe);
                break
              }
              console.error(`${Zy} an input action listener threw`, Fe)
            }
            zy.length = 0
          }(ee), qe && (0, VN.b)();
          return !ee.isStopped
        }(ee, Pe, "all" === Me || te, qe, "animationFrame" === ye && !Ye, Ye)
      } finally {
        Fs = Ye, Ye || (us = performance.now(), Ux())
      }
    }

    function bR(ee) {
      console.error(`${It} a frame-start listener threw`, ee)
    }

    function eL() {
      var ee, Pe, Ne, Me;
      null === (ee = al) || void 0 === ee || ee.drain(ml, hl), null === (Pe = Ms) || void 0 === Pe || Pe.drain(ml), null === (Ne = qs) || void 0 === Ne || Ne.drain(performance.now()), uQ(ml), null === (Me = Ps) || void 0 === Me || Me.drain()
    }

    function PL(ee) {
      console.error(`${It} a before-frame listener threw`, ee)
    }

    function NL(ee) {
      var Pe, Ne;
      const Me = Sl;
      if (null === Me) return;
      if (YL()) return void oQ.shown();
      const qe = oQ.end(ee, performance.now());
      if (null === qe) return;
      const {
        cause: ye,
        census: Ye,
        loadSteps: te
      } = RL(Me), le = {
        cause: ye,
        bound: 0 !== (te & qM.Y.PlayerBound),
        preload: 0 !== (te & qM.Y.JoinPreload),
        startupLoaded: HL(),
        renderPending: null !== (Pe = null === (Ne = Me.lastHeader) || void 0 === Ne ? void 0 : Ne.renderPending) && void 0 !== Pe ? Pe : 0,
        wait: Me.readFirstViewWait(0, 0),
        canvasEmpty: null !== SQ && (0, tq.c)(SQ.element, SQ.canvas)
      };
      le.bound && null === le.wait && console.warn(`${It} the first view's wait couldn't be read as the load ended: its report says lacked none`), (0, BM.reportFirstViewUnshown)(BQ, qe, le, Ye, Wl), "hidden" !== ee && "pagehide" !== ee || (0, BM.flushCrashReports)(VP.c)
    }

    function ML() {
      document.hidden ? (OQ = !0, NL(yL())) : oQ.pageShown(performance.now())
    }

    function qL() {
      NL(document.hidden ? yL() : "pagehide")
    }

    function yL() {
      return (0, ZM.d)(performance.now()) ? "ad" : "hidden"
    }

    function YL() {
      var ee;
      return !0 === (null === (ee = Sl) || void 0 === ee ? void 0 : ee.isStopped) || tx || (0, kY.g)()
    }

    function tL() {
      var ee, Pe, Ne;
      return null !== (ee = null !== (Pe = null === (Ne = rs) || void 0 === Ne ? void 0 : Ne.game) && void 0 !== Pe ? Pe : Es) && void 0 !== ee ? ee : ""
    }

    function lL() {
      GQ || (GQ = !0, gQ.start(performance.now(), document.hidden, Dl && null !== Sl ? "core_ready" : "boot") && (rQ = !0, document.addEventListener("visibilitychange", QL), window.addEventListener("pagehide", xL), Px && (le.l.subscribe("leftPlayPage", (() => {
        sL("left")
      })), le.l.subscribe("joinFailed", (() => {
        gQ.done()
      }))), (0, BM.warmCrashCounts)()))
    }

    function sL(ee) {
      var Pe, Ne;
      if (YL() || "left" !== ee && Px && !(0, SM.h)(window.location.pathname)) return void gQ.done();
      const Me = performance.now(),
        qe = gQ.end(ee, Me);
      if (null === qe) return;
      const ye = null !== (Pe = null === (Ne = (0, Re.d)()) || void 0 === Ne ? void 0 : Ne.endedAt) && void 0 !== Pe ? Pe : null,
        Ye = (0, Re.h)() ? "showing" : null !== ye && ye >= Me - qe.waitedMs ? "shown" : "none";
      (0, BM.reportBootUnshown)(tL(), qe, {
        matchmaking: (0, MN.c)(),
        pack: (0, ue.b)(),
        videoAd: Ye
      }, Wl), "hidden" !== ee && "pagehide" !== ee || (0, BM.flushCrashReports)(VP.c)
    }

    function QL() {
      document.hidden ? sL("hidden") : gQ.pageShown(performance.now())
    }

    function xL() {
      sL(document.hidden ? "hidden" : "pagehide")
    }

    function RL(ee) {
      const Pe = (0, be.i)(),
        Ne = (0, be.n)(),
        Me = null === Pe || null === Ne ? null : Ne.readDrawCensus(Pe.api),
        qe = ee.headerWord(qM.K.LoadSteps);
      return {
        cause: (0, Yq.j)(qe, Me),
        census: Me,
        loadSteps: qe
      }
    }
    const LL = {
      WorldgenQueued: "wasm_worldgen_queued",
      WorldgenGenerated: "wasm_worldgen_generated",
      ChunkRequested: "wasm_chunk_requested",
      ChunkStored: "wasm_chunk_stored",
      MeshLanded: "wasm_mesh_landed",
      PlayerChunk: "wasm_player_chunk",
      TerrainDrawn: "wasm_terrain_drawn"
    };

    function mL(ee) {
      return Object.entries(LL).filter((Pe => {
        let [Ne] = Pe;
        return 0 !== (ee & qM.Z[Ne])
      })).map((ee => {
        let [, Pe] = ee;
        return Pe
      }))
    }

    function hL(ee) {
      var Pe;
      if (vQ) return void
      function(ee) {
        var Pe;
        const Ne = !0 === (null === (Pe = PQ) || void 0 === Pe ? void 0 : Pe.activated) ? PQ.join : null,
          Me = nQ.take(ee.headerWord(qM.K.LoadSteps), {
            activated: Ne,
            joining: ws,
            joined: null !== ns
          });
        if (0 === Me) return;
        const qe = performance.now();
        for (const ye of mL(Me))(0, he.B)(ye, qe)
      }(ee);
      if (null === UQ && HL() && (UQ = performance.now()), null === ns || 0 === (ee.headerWord(qM.K.LoadSteps) & qM.Y.PlayerBound) ? EQ = null : EQ ??= performance.now(), null === ws && null === ns) return;
      null === UQ || wQ || (wQ = !0, (0, he.Q)("wasm_startup_loaded", UQ));
      let Ne = 0;
      null !== ns ? Ne = -1 : !0 === (null === (Pe = PQ) || void 0 === Pe ? void 0 : Pe.activated) && (Ne = ~qM.Z.TerrainDrawn);
      const Me = ee.headerWord(qM.K.LoadSteps) & Ne & ~AQ;
      if (0 === Me) return;
      AQ |= Me;
      const qe = performance.now();
      0 !== (Me & qM.Z.PlayerChunk) && (gQ.done(), oQ.playerChunk(qe, document.hidden), BQ = tL(), (0, BM.warmCrashCounts)());
      for (const ye of mL(Me))(0, he.Q)(ye, qe)
    }

    function uL() {
      return QQ && HL()
    }

    function HL() {
      return ys && XL()
    }

    function XL() {
      return null === al || al.startupDone
    }

    function dL(ee, Pe) {
      const Ne = wl;
      (null === Ne || void 0 === Ne ? void 0 : Ne.conn) === ee ? VL(Ne, Pe) : Ds++
    }

    function VL(ee, Pe) {
      const {
        ws: Ne
      } = ee;
      return Ne.readyState === WebSocket.OPEN ? (Ne.send(Pe), !0) : Ne.readyState === WebSocket.CONNECTING && ee.pendingBytes + Pe.byteLength <= ll ? (ee.pending.push(Pe.slice()), ee.pendingBytes += Pe.byteLength, !0) : (Ds++, !1)
    }

    function FL() {
      return null !== ns && uL()
    }

    function SL() {
      var ee, Pe, Ne, Me, qe, ye, Ye, te, le, se, Qe, xe, Re, Le, me, he, ue, He, Xe;
      tx = !0, aQ.stop(), cQ.end(), (0, mt.endLookDebugTake)(), dt = null, LR(), (0, ae.E)().unlockPointer(), (0, ae.C)(null), null === (ee = cl) || void 0 === ee || ee(), cl = null, null === (Pe = (0, be.n)()) || void 0 === Pe || Pe.followCursorAim(null), (0, VN.C)(), (0, be.f)(), zl.stop(), null === (Ne = kQ) || void 0 === Ne || Ne(), kQ = null, null === (Me = DQ) || void 0 === Me || Me(), DQ = null, null === (qe = JQ) || void 0 === qe || qe(), JQ = null, (0, hY.j)(), st(null), null === (ye = ZQ) || void 0 === ye || ye.stop(), ZQ = null, null === (Ye = jQ) || void 0 === Ye || Ye.stop(), jQ = null, (0, Rq.n)(null), null === (te = El) || void 0 === te || te(), El = null, null === (le = Tl) || void 0 === le || le.stop(), Tl = null, null === (se = rl) || void 0 === se || se.stop(), rl = null, null !== (Qe = jl) && void 0 !== Qe && null !== (xe = Qe.textures) && void 0 !== xe && xe.assets && (0, sY.p)(null), null === (Re = jl) || void 0 === Re || Re.stop(), jl = null, Kl = null;
      const de = Bl;
      Bl = null, de && (de.stop(), EL(de)), null === (Le = Ms) || void 0 === Le || Le.dispose(), Ms = null, null === (me = qs) || void 0 === me || me.dispose(), qs = null, al = null, null === (he = es) || void 0 === he || he(), es = null, null === (ue = il) || void 0 === ue || ue(), il = null, null !== ds && (clearTimeout(ds), ds = null), null === (He = Ol) || void 0 === He || He.stop(), Ol = null, Jx(), RY.d.release(), YR();
      const Ve = Ps;
      Ps = null;
      try {
        null === Ve || void 0 === Ve || Ve.dispose()
      } catch (Fe) {
        console.warn(`${It} the sky's images didn't release`, Fe)
      }(0, qY.e)(null), null === (Xe = Vl) || void 0 === Xe || Xe.pagePreviews().endSession(null === (0, GP.p)())
    }

    function ZL(ee) {
      if (!(0, se.d)() || null !== Rx) return;
      let Pe = null,
        Ne = null,
        Me = !1,
        qe = !1;
      const ye = {
        cancel: () => {
          var ee;
          Me = !0, qe || (0, hY.c)().releaseHeld(), null !== Pe && (clearTimeout(Pe), Pe = null), null === (ee = Ne) || void 0 === ee || ee(), Ne = null, Rx === ye && (Rx = null)
        }
      };
      Rx = ye;
      let Ye = performance.now();
      const te = () => {
          Pe = setTimeout(le, 500)
        },
        le = () => {
          var le, Qe;
          if (Pe = null, Me) return;
          const xe = (Re = function(ee) {
            var Pe, Ne;
            const Me = Sl;
            return {
              on: (0, se.d)(),
              playPage: Px,
              sessionLive: Dl && null !== Me && !Me.isStopped && !tx && !xx,
              inGame: null !== ns || null !== ws || null !== PQ,
              replay: ee,
              leaveShown: null !== qQ || null !== Bs,
              socketOpen: null !== wl && !wl.left,
              leaveUnwalked: zs || Fs || Vs,
              previewsOpen: null !== Vl && !Vl.pagePreviews().canDropInstance(),
              previewsStopped: null !== (Pe = null === (Ne = Vl) || void 0 === Ne ? void 0 : Ne.pagePreviews().isStopped) && void 0 !== Pe && Pe,
              loaderCan: (0, rP.d)()
            }
          }(ee())).on ? Re.playPage ? Re.sessionLive ? Re.inGame ? {
            reason: "inGame",
            wait: "never"
          } : Re.replay ? {
            reason: "replay",
            wait: "never"
          } : Re.leaveShown ? {
            reason: "leaveShown",
            wait: "never"
          } : Re.loaderCan ? Re.previewsStopped ? {
            reason: "previewsStopped",
            wait: "never"
          } : Re.socketOpen ? {
            reason: "socketOpen",
            wait: "poll"
          } : Re.leaveUnwalked ? {
            reason: "leaveUnwalked",
            wait: "poll"
          } : Re.previewsOpen ? {
            reason: "previewsOpen",
            wait: "previews"
          } : null : {
            reason: "loaderCannot",
            wait: "never"
          } : {
            reason: "noSession",
            wait: "never"
          } : {
            reason: "notPlayPage",
            wait: "never"
          } : {
            reason: "off",
            wait: "never"
          };
          var Re;
          if (null === xe) return qe = !0, ye.cancel(), void
          function() {
            var ee, Pe, Ne, Me, qe, ye, Ye, te;
            const le = Sl;
            if (null === le) return;
            const se = performance.now();
            let Qe = null;
            try {
              Qe = (0, GP.t)()
            } catch {
              Qe = null
            }
            const xe = null === Qe ? 0 : Qe.buffer.byteLength / 1048576;
            le.retire(), SL(), null === (ee = Qx) || void 0 === ee || ee(), Qx = null;
            const Re = null === (Pe = null === (Ne = Vl) || void 0 === Ne ? void 0 : Ne.pagePreviews().dropInstance()) || void 0 === Pe || Pe;
            null === (Me = sx) || void 0 === Me || null === (qe = Me.__destroy_into_raw) || void 0 === qe || qe.call(Me), sx = null, Sl = null, kl = null, ml = null, hl = null, QQ = !1, LQ = null, (0, SN.h)(null), xQ = null, SQ = null, Ys = null, ys = !1, Zx.forgetInstance(), null === (ye = Vl) || void 0 === ye || ye.pageBuiltInAnimationPack().forgetInstance(), null === (Ye = rN.wasmNetReady) || void 0 === Ye || Ye.call(rN, (() => 0)), delete window[rY], Cl = null;
            const Le = qx;
            if (qx = null, yx = null === Le ? 0 : WN(Le), null === (te = Mx) || void 0 === te || te.remove(), Mx = null, !Re) return void WR("the previews kept the page's renderer as the core recycled");
            try {
              var me;
              null === (me = Qe) || void 0 === me || me.grow(0)
            } catch (he) {
              console.warn(`${It} the old core's memory would not detach its views`, he)
            }
            if ((0, IY.h)(), !(0, rP.x)()) return void WR("the loader kept the core's instance as it recycled");
            Qe = null, Dl = !1, pl = vl(), tx = !1, xx = !0, Lx++, zl.resume(), (0, kY.d)(), globalThis.__bloxdCoreRecycles = Lx, console.info(`${It} core recycled: ${xe.toFixed(1)} MiB wasm memory dropped in ${Math.round(performance.now()-se)} ms`)
          }();
          const Le = null !== (le = null === (Qe = Vl) || void 0 === Qe ? void 0 : Qe.pagePreviews()) && void 0 !== le ? le : null;
          if ("previews" !== xe.wait || null === Le) return "poll" !== xe.wait || performance.now() - Ye >= 15e3 ? (ye.cancel(), void console.info(`${It} core kept: ${xe.reason}`)) : void te();
          Ne = Le.onIdle((() => {
            Ne = null, Me || (Ye = performance.now(), te())
          }))
        };
      (0, se.c)().then((ee => {
        if (!Me) {
          if (null !== ee) return ye.cancel(), void console.info(`${It} core kept: ${ee}`);
          Ye = performance.now(), te()
        }
      }))
    }

    function jL() {
      zl.freeSounds()
    }

    function KL() {
      var ee;
      if (null === (ee = Rx) || void 0 === ee || ee.cancel(), !xx) return;
      xx = !1;
      const Pe = performance.now();
      Fx(lx, (() => {})), pl.then((ee => {
        console.info(`${It} core rebooted after recycle ${Lx}: ${null===ee?"failed":"running"} in ${Math.round(performance.now()-Pe)} ms`)
      }))
    }

    function zL(ee, Pe) {
      var Ne, Me;
      const qe = null !== (Ne = null === (Me = Bl) || void 0 === Me ? void 0 : Me.details()) && void 0 !== Ne ? Ne : {},
        ye = ee.site === Ot || ee.site === ct || ee.site === BM.RENDER_RELOAD_SITE || ee.site === bt ? ee.error instanceof WebAssembly.RuntimeError || ee.error instanceof LM.d : !(0, HM.D)(ee.error) && (0, VM.J)(ee);
      ye && ee.error instanceof Error && (0, GP.R)(ee.error);
      const Ye = ye || ee.site === VM.y ? (0, BM.readTrap)(ee.error) : null,
        te = null !== Ye && (0, tM.g)(Ye.kind, Ye.refusedBytes) ? Ye.refusedBytes : 0,
        le = (0, oM.k)(),
        se = null === Cl ? (0, by.q)(function() {
          try {
            return (0, GP.t)().buffer.byteLength
          } catch {
            return 0
          }
        }(), te, le) : Cl.ceilingMayRefuse(te, le),
        Qe = te > 0 && !se && kR() && !(0, kY.g)() ? (0, oM.n)() : void 0;
      var xe;
      if (SL(), (0, kY.g)()) return ex.releaseNow(), console.warn(`${It} the session stopped at ${ee.site} as the page reloads`, ee.error), void((0, HM.D)(ee.error) || (null === (xe = ee.header) || void 0 === xe ? void 0 : xe.lastError) === MM.K.CoreBusy || (0, BM.reportStoppedCore)(ee, Pe, Ye, {
        memoryDetails: qe,
        memoryStep: Qe
      }));
      (0, BM.showCrash)(ee, Pe, Ye, {
        memoryDetails: qe,
        memoryStep: Qe
      })
    }

    function WL(ee) {
      var Pe, Ne;
      let {
        text: Me,
        reload: qe,
        stillBlocked: ye
      } = ee;
      if (Yx) return;
      Yx = !0, gQ.done(), (0, cM.db)(), null === (Pe = qQ) || void 0 === Pe || Pe.abort(), qQ = null, RY.d.release();
      const Ye = Px ? null !== (Ne = Me.cancel) && void 0 !== Ne ? Ne : "general:back" : null;
      !async function(ee, Pe, Ne) {
        let Me = ee;
        for (; await wP(Me) && Pe;) {
          if (null === Ne || DN(!1) || DN(!0)) return void(0, VP.i)();
          Me = Ne
        }
        Px && (0, VP.f)("/")
      }({
        ...Me,
        cancel: Ye
      }, qe, null === ye ? null : {
        ...ye,
        cancel: Ye
      })
    }

    function kL(ee, Pe) {
      const Ne = performance.now();
      return !(Ne - Ws[ee] < sl) && (Ws[ee] = Ne, console.warn(`${It} ${Pe}`), !0)
    }

    function DL(ee) {
      const {
        input: Pe,
        net: Ne,
        worker: Me
      } = ee.rings, qe = ee.optionsDropped, ye = Pe.dropped + qe + Ne.dropped + Me.dropped + Ds;
      ye !== ks && kL("dropped", `${ye} records dropped so far (input ${Pe.dropped}, options ${qe}, net ${Ne.dropped}, worker ${Me.dropped}, net-out ${Ds})`) && (ks = ye)
    }

    function JL() {
      var ee, Pe;
      const Ne = (0, OM.f)();
      if (null === Ne) return null;
      const Me = (0, mY.g)((0, qq.g)(Ne), (0, hY.c)().distanceCeiling());
      return {
        ...Me,
        horizontal: Math.min(Me.horizontal, null !== (ee = null === (Pe = Bl) || void 0 === Pe ? void 0 : Pe.shedDistanceInUse()) && void 0 !== ee ? ee : 1 / 0)
      }
    }

    function vL(ee) {
      var Pe;
      return (null === (Pe = qx) || void 0 === Pe ? void 0 : Pe.surface) === ee
    }
    const pL = new WeakSet;

    function AL(ee) {
      var Pe, Ne;
      return {
        samples: QQ ? FQ : null,
        sunShadows: ee,
        renderDistance: null !== (Pe = null === (Ne = JL()) || void 0 === Ne ? void 0 : Ne.horizontal) && void 0 !== Pe ? Pe : null
      }
    }

    function nL(ee) {
      Es = ee, (0, cM.V)()
    }

    function UL() {
      var ee, Pe, Ne;
      const Me = JL();
      return {
        ...null === (ee = Bl) || void 0 === ee ? void 0 : ee.pageKillSnapshot(),
        renderDistance: null !== (Pe = null === Me || void 0 === Me ? void 0 : Me.horizontal) && void 0 !== Pe ? Pe : null,
        renderDistanceVertical: null !== (Ne = null === Me || void 0 === Me ? void 0 : Me.vertical) && void 0 !== Ne ? Ne : null,
        chunkCap: fl,
        budgetBasis: Il,
        renderBackend: (0, kY.Q)(),
        adPreload: Ts,
        ...(0, hY.c)().snapshot(),
        ...Lx > 0 && {
          coreRecycles: Lx
        },
        ...(0, ce.i)(),
        ...(0, aM.e)(Es)
      }
    }

    function wL() {
      var ee, Pe, Ne, Me;
      if (null === Bl) return xx ? function() {
        const ee = new et.d(null, {
            storedChunks: () => 0,
            gpuBytes: () => yx,
            jsHeapBytes: et.p,
            jsHeapFloorBytes: (0, et.l)((0, Pq.e)())
          }),
          Pe = (0, GP.N)() ? (0, GP.t)().buffer.byteLength : 0;
        return ee.read(Pe), {
          wasmMainMiB: Math.round(Pe / 1048576 * 10) / 10,
          wasmWorkersMiB: 0,
          coreRecycles: Lx,
          ...ee.snapshot(),
          renderBackend: (0, kY.Q)(),
          dpr: window.devicePixelRatio
        }
      }() : {};
      const qe = null !== (ee = null === (Pe = SQ) || void 0 === Pe ? void 0 : Pe.canvas) && void 0 !== ee ? ee : null;
      return {
        ...Bl.pageKillSnapshot(),
        renderBackend: (0, kY.Q)(),
        canvasW: null !== (Ne = null === qe || void 0 === qe ? void 0 : qe.width) && void 0 !== Ne ? Ne : null,
        canvasH: null !== (Me = null === qe || void 0 === qe ? void 0 : qe.height) && void 0 !== Me ? Me : null,
        canvasMP: null === qe ? null : Math.round(qe.width * qe.height / 1e5) / 10,
        dpr: window.devicePixelRatio,
        msaa: null === qe ? null : FQ,
        ...Lx > 0 && {
          coreRecycles: Lx
        }
      }
    }

    function EL(ee) {
      var Pe;
      console.info(`${It} wasm memory at the session's end`, ee.details());
      const {
        wasmMainMiB: Ne,
        wasmWorkersMiB: Me,
        peakStoredChunks: qe
      } = ee.pageKillSnapshot(), ye = navigator.deviceMemory;
      (0, Xe.logClientMeasurement)("wasm_memory_end", {
        wasmMainMiB: Ne,
        wasmWorkersMiB: Me,
        peakStoredChunks: qe
      }, {
        client: "wasm",
        renderBackend: null !== (Pe = (0, kY.Q)()) && void 0 !== Pe ? Pe : "none",
        os: (0, bM.getOperatingSystem)(),
        deviceMemory: String(null !== ye && void 0 !== ye ? ye : "unreported")
      })
    }

    function TL() {
      null !== Bl && (Bl.refreshStats(), EL(Bl))
    }

    function oL(ee, Pe) {
      if (!ee.isStopped) try {
        Pe()
      } catch (Ne) {
        ee.crash(VM.z, Ne)
      }
    }

    function gL() {
      return ol ??= Ne.e(101).then((() => Ne(56069))).catch((ee => {
        throw ol = null, ee
      })), ol
    }
    async function GL() {
      const {
        createWorldgenWorker: ee,
        worldgenWorkerReady: Pe
      } = await gL();
      return await Pe(), ee
    }

    function rL(ee) {
      var Pe;
      null === (Pe = ol) || void 0 === Pe || Pe.then(ee, (() => {}))
    }
    const BL = {
      joined: () => ns,
      halted: () => tx
    };

    function CL() {
      return performance.now() - Math.max(us, Hs) >= Ql
    }

    function fL(ee) {
      const Pe = document.hidden || Xs ? "all" : "budget";
      Xs = !0;
      const Ne = aR(ee, !1, Pe);
      var Me;
      Ne && (DL(ee), null === (Me = Bl) || void 0 === Me || Me.afterFrame());
      return Ne
    }

    function IL(ee) {
      ee.isStopped || 0 === ee.rings.net.cursor || CL() && !fL(ee) || ee.rings.net.cursor > 0 && performance.now() - Hs >= Ql / 2 && function(ee) {
        ds ??= setTimeout((() => {
          ds = null, IL(ee)
        }), Ql)
      }(ee)
    }

    function iL(ee, Pe) {
      return async function(ee, Pe, Ne) {
        let {
          stop: Me,
          stillWanted: qe,
          beforeReload: ye
        } = Ne;
        const Ye = await (0, py.m)(ee, {
          stillWanted: qe,
          beforeReload: async () => {
            Me(), await Promise.all([(0, BM.flushCrashReports)(VP.c), null === ye || void 0 === ye ? void 0 : ye()])
          },
          reload: VP.i
        });
        return Ye || Pe(), Ye
      }(ee, Pe, {
        ...arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        stop: SL
      })
    }
    let OL = !1;

    function cL() {
      return OL = !0, async function(ee, Pe, Me) {
        const {
          gamePackSource: qe
        } = await Ne.e(164).then((() => Ne(44108)));
        await TR.packStep(ee, ((Ne, ye) => Ne.packForGame(ee, qe(Pe), ye, Me)), Me)
      }(...arguments)
    }

    function aL(ee) {
      ! function(ee, Pe) {
        ee((ee => {
          null === ee || void 0 === ee || ee.subscribe((ee => {
            let {
              pack: Ne,
              gameSource: Me
            } = ee;
            Pe(null === Me || null === Ne ? null : {
              pack: Ne,
              source: "" === Me ? null : Me
            })
          }))
        }))
      }(UR, ee)
    }
    let bL = !1,
      em = null,
      Pm = !1,
      Nm = !1;

    function Mm() {
      var ee;
      bL || (bL = !0, nP = (ee, Pe) => (0, KP.z)(zP.h.get().getCurrentLanguageCode(), ee, Pe), Vx("play", XP), (0, Le.n)(new um), te.gameBridge.attach(tP), sm().catch((() => {})), (0, be.o)((ee => {
        DP(ee.setTextHost)
      })), ee = Ym, yQ.add(ee), function(ee) {
        for (const Pe of ss) ee(Pe);
        Qs.add(ee)
      }((ee => {
        ym(qm[ee])
      })))
    }
    const qm = {
      booted: ye.m.INITIALISE_NOA,
      texturesIn: ye.m.REGISTRATION,
      modelsIn: ye.m.SETUP_LIFEFORMS
    };

    function ym(ee) {
      le.l.Dx("matchmakeAndPlayStepCompleted", {
        step: ee,
        totalSubSteps: 1
      })
    }

    function Ym(ee) {
      if (!Pm) return;
      const {
        gameNameWithVariation: Pe,
        lobbyName: Ne
      } = (0, Le.e)();
      if (ee.code === Me.c.serverUpdating.code && !(0, Le.i)()) return (new um).leaveLive(), void lm(Pe, Ne);
      fe.c.leftGame(Pe, ee.code), le.l.Dx("unwantedLeftGame", {
        reason: tm(ee),
        requiresRefresh: ee.requiresRefresh,
        canReconnect: null !== ee.reconnect,
        automaticallyReconnect: ee.reconnecting,
        canPlayAgain: ee.canPlayAgain,
        gameNameWithVariation: Pe,
        lobbyName: Ne,
        leaveCode: ee.code
      }), (new um).leaveLive()
    }

    function tm(ee) {
      return null !== ee.reasonKey ? {
        translationKey: ee.reasonKey
      } : "gameOrPluginKick" === ee.name ? (0, EP.e)(ee.reason) : `You have disconnected from the server.\n${ee.reason}`
    }

    function lm(ee, Pe) {
      var Me;
      Me = (0, Qe.y)(ee, Pe), Promise.resolve().then((() => Ne(2028))).then((ee => {
        let {
          navigatePreserveSearch: Pe
        } = ee;
        Pe(Me)
      })).catch((ee => {
        console.warn("[bloxd-wasm-client] the page's router didn't navigate: loading the page instead", ee), (0, VP.f)(Me)
      }))
    }

    function sm() {
      return em ??= Promise.all([Ne.e(104), Ne.e(105), Ne.e(107), Ne.e(106), Ne.e(108), Ne.e(103), Ne.e(125), Ne.e(351), Ne.e(352), Ne.e(115), Ne.e(337), Ne.e(323), Ne.e(314), Ne.e(129), Ne.e(66)]).then((() => Ne(44045))).then((ee => {
        try {
          ee.attachPlayGameSources()
        } catch (Pe) {
          throw console.error("[bloxd-wasm-client] the play sources did not attach", Pe),
            function(ee) {
              pl.then((Pe => {
                null === Pe || Pe.isStopped || tx ? console.warn(`${It} the play sources threw as they attached, after the client stopped`, ee) : zL({
                  site: bt,
                  error: ee,
                  header: null
                }, Wl)
              }))
            }(Pe), Pe
        }
      }), (ee => {
        throw em = null, new be.d(ee)
      })), em
    }

    function Qm() {
      const ee = (0, sP.f)().catch((ee => {
        throw new be.d(ee)
      }));
      return Promise.all([sm(), ee]).then((() => {}))
    }
    async function xm(ee, Pe) {
      Mm(), OL = !0, Pm = !0;
      let Ne = {
          place: ee.place,
          matchedAt: ee.matchedAt
        },
        Ye = ee.place.gameNameWithVariation;
      const te = (0, Re.h)();
      let le = null;
      const se = await Kx({
        matchmake: async () => {
          let Pe = Ne;
          if (Ne = null, null === Pe) {
            const Ne = await ee.rematch();
            if (Ne.isError()) throw le = Ne.asError().forward(), new Error(Ne.asError().message);
            Pe = {
              place: Ne.getValue(),
              matchedAt: performance.now()
            }
          }
          Ye = Pe.place.gameNameWithVariation, await (0, ue.c)();
          return {
            target: await (0, RP.g)(ee.userContext, Pe.place, wR(), te),
            matchedAt: Pe.matchedAt,
            freshMs: RP.c
          }
        },
        pageReady: Qm,
        onFailure: (ee, Pe) => {
          null === le && function(ee, Pe) {
            gQ.done(), (0, BM.reportPageJoinFailure)(ee, Wl, Pe)
          }(ee, {
            sinceJoinStartMs: Pe,
            game: Ye
          })
        },
        rejoin: () => () => {},
        invalidateTrafficCode: () => ee.userContext.invalidateTrafficCode(),
        signal: Pe
      });
      switch (se.kind) {
        case "joined":
          if (te) {
            setTimeout((() => {
              oe.ready()
            }), 0);
            const {
              game: ee
            } = se;
            (0, Re.x)((() => {
              ee.endJoinAd() && ((0, he.A)(), oe.adEnded())
            }))
          }
          return Nm || (Nm = !0, Be.k.setItem(Ge.Eb, Be.k.getItem(Ge.Eb) + 1), (0, re.is99NightsCrazyGamesBundle)() && Be.k.setItem(Ge.Cb, Be.k.getItem(Ge.Cb) + 1)), Pm ? (ym(ye.m.CONNECT_TO_GAME_SERVER), ym(ye.m.SHADER_PACK), function() {
            var ee, Pe;
            return null !== (ee = null === (Pe = Ys) || void 0 === Pe ? void 0 : Pe.runsInJoinedGame()) && void 0 !== ee && ee
          }() && (0, ge.reportShaderPackSession)(ee.userContext, Ye).catch((ee => {
            console.error("Failed to report the shader pack session", ee)
          })), function() {
            const ee = function() {
              var ee, Pe;
              return null !== (ee = null === (Pe = Ys) || void 0 === Pe ? void 0 : Pe.couldntRunInJoinedGame()) && void 0 !== ee ? ee : null
            }();
            null !== ee && (0, ge.reportShaderPackCouldntRun)(ee)
          }(), qe.e.value(void 0)) : hm("The server ended the game as it joined");
        case "failed":
          if (!se.reloading) {
            if (null !== le) return le;
            if ((se.error instanceof QP.o || se.error instanceof QP.d) && se.error.code === Me.c.serverUpdating.code) {
              if (Pe.aborted) return hm("Left the game while it loaded");
              const {
                gameNameWithVariation: ee,
                lobbyName: Ne
              } = (0, Le.e)();
              return lm(ee, Ne), hm("The server is updating")
            }
            return se.error instanceof dP.b ? qe.e.errorWithCode(se.error.messageKey, ye.m.SHADER_PACK, {
              severity: "medium"
            }) : qe.e.errorWithCode(function(ee) {
              if (ee instanceof QP.x || ee instanceof Oe.d) return ee.message;
              if (Rm(ee)) return (0, lP.k)(ee.code, ee.serverText);
              return lP.e
            }(se.error), ye.m.CONNECT_TO_GAME_SERVER, {
              error: Lm(se.error) ? se.error : void 0,
              severity: mm(se.error),
              gameServerUnreachable: (0, xP.e)(se.error),
              joinFailure: (0, xP.i)(se.error),
              rematch: (0, Ie.e)(se.error),
              gameRefused: (0, ie.b)(se.error)
            })
          }
          return hm("Reloading into the new build");
        case "stopped":
          return hm("The game client stopped, and shows why");
        case "fN":
          return hm("Left the game while it loaded")
      }
    }

    function Rm(ee) {
      return ee instanceof QP.o || ee instanceof QP.d && "attach" !== ee.stage
    }

    function Lm(ee) {
      return !(ee instanceof QP.x) && !Rm(ee) && void 0 === (0, xP.e)(ee)
    }

    function mm(ee) {
      return Rm(ee) ? ee instanceof QP.d && (0, lP.i)(ee.code).requiresRefresh ? "medium" : "low" : Lm(ee) || ee instanceof QP.x ? "medium" : "low"
    }

    function hm(ee) {
      return qe.e.errorWithCode(ee, ye.m.CONNECT_TO_GAME_SERVER, {
        severity: "low",
        fN: !0
      })
    }
    class um {
      leave(ee) {
        if ((0, ce.d)()) {
          var Pe, Ne;
          if ((0, Ye.e)()) return;
          (0, me.b)(!0 === (null === (Pe = (0, ce.p)()) || void 0 === Pe || null === (Ne = Pe.currentViewer) || void 0 === Ne ? void 0 : Ne.unsavedChanges), ee)
        } else this.leaveLive()
      }
      leaveLive() {
        var ee;
        OL && (null === (ee = wR()) || void 0 === ee || ee.endGamePack());
        if (!Pm) return;
        Pm = !1, (0, Ce.h)();
        try {
          var Pe;
          null === (Pe = (0, be.n)()) || void 0 === Pe || Pe.clearWasmCameraScreen()
        } catch (Me) {
          console.error("[bloxd-wasm-client] the camera screen didn't clear", Me)
        }
        const {
          gameNameWithVariation: Ne
        } = (0, Le.e)();
        try {
          gx((0, se.d)())
        } finally {
          (0, Le.r)({
            websocketUrl: null
          }), le.l.Dx("leaveGame", {
            gameNameWithVariation: Ne
          }), (0, xe.db)(), ZL(ce.d)
        }
      }
      isReplay() {
        return (0, ce.d)()
      }
    }
  },
  43944: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => qe,
      h: () => Me,
      j: () => te,
      n: () => Ye
    });
    const Me = 12e4,
      qe = 3e4,
      ye = {
        hidden: () => "undefined" !== typeof document && document.hidden,
        listen: ee => "undefined" === typeof document ? () => {} : (document.addEventListener("visibilitychange", ee), () => {
          document.removeEventListener("visibilitychange", ee)
        })
      };

    function Ye(ee) {
      return `it sent no start within ${Math.round(ee)} ms`
    }
    class te {
      constructor(ee, Pe) {
        let Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => performance.now(),
          Me = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : ye;
        this.timeoutMs = ee, this.onTimeout = Pe, this.now = Ne, this.visibility = Me, this.timer = null, this.counted = 0, this.step = null, this.unlisten = void 0, this.unlisten = Me.listen((() => {
          this.onVisibility()
        })), Me.hidden() || this.next()
      }
      cancel() {
        this.pause(), this.unlisten()
      }
      onVisibility() {
        this.visibility.hidden() ? (this.counted += this.credit(), this.pause()) : null === this.timer && this.next()
      }
      credit() {
        const ee = this.step;
        return null === ee ? 0 : Math.min(this.now() - ee.at, ee.ms)
      }
      pause() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null), this.step = null
      }
      next() {
        const ee = this.timeoutMs - this.counted;
        if (ee <= 0) return void this.arm(1e3, (() => {
          this.cancel(), this.onTimeout(this.counted)
        }));
        const Pe = Math.min(ee, 5e3);
        this.step = {
          at: this.now(),
          ms: Pe
        }, this.arm(Pe, (() => {
          this.counted += this.credit(), this.step = null, this.next()
        }))
      }
      arm(ee, Pe) {
        this.timer = setTimeout((() => {
          this.timer = null, Pe()
        }), ee)
      }
    }
  },
  38650: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => qe
    });
    var Me = Ne(923);

    function qe(ee) {
      return [Math.max(Me.d.maxChunkHorizAddDistance, ee[0]), Math.max(Me.d.maxChunkVertAddDistance, ee[1])]
    }
  },
  43860: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      b: () => Me
    });
    const Me = {
      roomsPerServerMax: 30,
      timeForPlayerToConnect: 3e4,
      seatReservationSeconds: 15,
      healthWindowMs: 3e5,
      minAttemptsForRoomHealthWindow: 6,
      minAttemptsForServerHealthWindow: 20,
      minAttemptsForEmptyServerHealthWindow: 6,
      playerTimeoutThreshold: .8,
      gameServerMatchmakingHeartbeatInterval: 2e3,
      gameServerMatchmakingAnalyticsHeartbeatInterval: 1e4,
      SetRoomsHeartbeatBackoffMultiplier: 1.5,
      SetRoomsHeartbeatMaxInterval: 1e4,
      AnalyticsHeartbeatBackoffMultiplier: 1.2,
      AnalyticsHeartbeatMaxInterval: 3e4,
      defaultSubtractionFromMaxPlayersForSoftCap: 2,
      saveExpectedPlayersEvery: 1e4,
      unregisterFrozenGameServersIntervalMs: 1e3,
      gameServerFrozenThresholdMs: 3e4,
      matchmakingSkipsDrainingLobbies: !0,
      minNotDrainingShareToSkipDrainingLobbies: .5,
      drainingSessionLobbyFillMs: 3e5
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);