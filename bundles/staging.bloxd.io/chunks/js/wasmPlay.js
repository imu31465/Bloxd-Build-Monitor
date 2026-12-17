export const id = 93;
export const ids = [93];
export const modules = {
  43845: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => TO,
      f: () => SO
    });
    const TO = "The world isn't loaded, so no blocks can be seen.",
      SO = "The world isn't loaded, so nothing in it can be seen."
  },
  12702: (OO, DO, MO) => {
    function TO(OO, DO) {
      return 0 === OO.length ? 0 : OO[Math.min(OO.length - 1, Math.floor(DO * OO.length))]
    }

    function SO(OO) {
      return OO.toFixed(1)
    }
    MO.d(DO, {
      d: () => SO,
      f: () => TO
    })
  },
  38766: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => TO
    });
    const TO = new Set(["chunkBorders"])
  },
  42182: (OO, DO, MO) => {
    MO.d(DO, {
      b: () => SO,
      c: () => TO
    });
    const TO = 3,
      SO = {
        recording: !1,
        clipping: !1,
        hasClipBuffer: !1,
        seconds: 0
      }
  },
  39049: (OO, DO, MO) => {
    MO.d(DO, {
      b: () => IO,
      e: () => QO
    });
    var TO = MO(2048),
      SO = MO(4811),
      HO = MO(4823);

    function IO(OO) {
      var DO;
      return {
        ...SO.e.store,
        yaw: SO.e.store.yaw + (null !== (DO = TO.e[OO].previewYaw) && void 0 !== DO ? DO : 0)
      }
    }

    function uO(OO, DO) {
      OO instanceof Promise ? OO.then(DO).catch((OO => {
        console.error("Couldn't open the preview", OO)
      })) : DO(OO)
    }
    class kO {
      constructor(OO) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, uO(OO, (OO => {
          this.closed ? OO.close() : (this.opened = OO, null !== this.size && OO.resize(this.size.width, this.size.height), null !== this.view && OO.show(this.view))
        }))
      }
      show(OO) {
        var DO;
        this.view = OO, null === (DO = this.opened) || void 0 === DO || DO.show(OO)
      }
      resize(OO, DO) {
        var MO;
        this.size = {
          width: OO,
          height: DO
        }, null === (MO = this.opened) || void 0 === MO || MO.resize(OO, DO)
      }
      close() {
        var OO;
        this.closed = !0, null === (OO = this.opened) || void 0 === OO || OO.close(), this.opened = null
      }
    }
    class aO {
      constructor(OO) {
        this.ready = void 0, this.opened = null, this.size = null, this.cosmetics = new Map, this.armour = null, this.parked = !1, this.still = !1, this.closed = !1, this.ready = Promise.resolve(OO).then((OO => OO.ready)), uO(OO, (OO => {
          if (this.closed) OO.close();
          else {
            this.opened = OO, null !== this.size && OO.resize(...this.size);
            for (const [DO, MO] of this.cosmetics) OO.setCosmetic(DO, MO);
            null !== this.armour && OO.setArmour(this.armour), this.still && OO.setStill(!0), this.parked && OO.setParked(!0)
          }
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var OO, DO;
        return null !== (OO = null === (DO = this.opened) || void 0 === DO ? void 0 : DO.isReady()) && void 0 !== OO && OO
      }
      setCosmetic(OO, DO) {
        var MO;
        this.cosmetics.set(OO, DO), null === (MO = this.opened) || void 0 === MO || MO.setCosmetic(OO, DO)
      }
      setNametag(OO) {
        var DO;
        null === (DO = this.opened) || void 0 === DO || DO.setNametag(OO)
      }
      playEmote(OO) {
        var DO;
        null === (DO = this.opened) || void 0 === DO || DO.playEmote(OO)
      }
      setArmour(OO) {
        var DO;
        this.armour = OO, null === (DO = this.opened) || void 0 === DO || DO.setArmour(OO)
      }
      setParked(OO) {
        var DO;
        this.parked = OO, null === (DO = this.opened) || void 0 === DO || DO.setParked(OO)
      }
      setStill(OO) {
        var DO;
        this.still = OO, null === (DO = this.opened) || void 0 === DO || DO.setStill(OO)
      }
      setOrbit(OO) {
        var DO;
        null === (DO = this.opened) || void 0 === DO || DO.setOrbit(OO)
      }
      resetCamera() {
        var OO;
        null === (OO = this.opened) || void 0 === OO || OO.resetCamera()
      }
      setZoom(OO) {
        var DO;
        null === (DO = this.opened) || void 0 === DO || DO.setZoom(OO)
      }
      async untilDrawn(OO) {
        var DO;
        await this.ready, await (null === (DO = this.opened) || void 0 === DO ? void 0 : DO.untilDrawn(OO))
      }
      drawWaitState() {
        var OO, DO, MO;
        return null === this.opened ? {
          opened: "false"
        } : null !== (OO = null === (DO = (MO = this.opened).drawWaitState) || void 0 === DO ? void 0 : DO.call(MO)) && void 0 !== OO ? OO : {}
      }
      cantDraw() {
        var OO, DO, MO;
        return null !== (OO = null === (DO = this.opened) || void 0 === DO || null === (MO = DO.cantDraw) || void 0 === MO ? void 0 : MO.call(DO)) && void 0 !== OO && OO
      }
      resize() {
        for (var OO, DO = arguments.length, MO = new Array(DO), TO = 0; TO < DO; TO++) MO[TO] = arguments[TO];
        this.size = MO, null === (OO = this.opened) || void 0 === OO || OO.resize(...MO)
      }
      close() {
        var OO;
        this.closed = !0, null === (OO = this.opened) || void 0 === OO || OO.close(), this.opened = null
      }
    }
    const QO = new class {
      constructor() {
        this.host = null, this.makeDefault = null
      }
      setHost(OO) {
        this.host = OO
      }
      setDefaultHost(OO) {
        this.makeDefault = OO
      }
      current() {
        if (null === this.host) {
          if (null === this.makeDefault) throw new Error("no preview host");
          this.host = this.makeDefault()
        }
        return this.host
      }
      openMob(OO) {
        return new kO(this.current().openMob(OO))
      }
      openPet(OO) {
        return new kO(this.current().openPet(OO))
      }
      openMobLineup(OO) {
        return new kO(this.current().openMobLineup(OO))
      }
      client() {
        return this.current().client
      }
      sharesCharacter() {
        return !0 === this.current().sharesCharacter
      }
      openCharacter(OO, DO) {
        return new aO(this.current().openCharacter(OO, DO))
      }
    };
    (0, HO.e)((() => QO.client()))
  },
  43932: (OO, DO, MO) => {
    MO.r(DO), MO.d(DO, {
      reportLowDroppedToClassic: () => zO,
      reportShaderPackCouldntRun: () => LO,
      reportShaderPackFailedInGame: () => gO,
      reportShaderPackSession: () => EO
    });
    var TO = MO(662),
      SO = MO(854),
      HO = MO(1972),
      IO = MO(2386),
      uO = MO(1989),
      kO = MO(41803),
      aO = MO(1173),
      QO = MO(5637);

    function LO(OO) {
      (0, IO.reportClientError)("matchmake_failed", OO, TO.l[TO.l.SHADER_PACK])
    }

    function gO() {
      LO("shaderPack:failedToCompile"), QO.shaderPackPage.loadActivePreset().then((async OO => {
        if (null !== OO && void 0 !== OO && OO.presetCopy) {
          const {
            turnOffFailedPreset: DO
          } = await MO.e(196).then((() => MO(10088)));
          await DO(OO.presetCopy)
        } else if (null !== OO && void 0 !== OO && OO.fromTestArm) {
          const {
            noteShaderPackPresetV2LowFailed: OO
          } = await Promise.resolve().then((() => MO(5711)));
          OO()
        }
      })).catch((OO => {
        console.error("Failed to turn off the shader pack preset", OO)
      }))
    }

    function zO() {
      LO("shaderPack:lowDroppedToClassic"), QO.shaderPackPage.loadActivePreset().then((async OO => {
        if (null !== OO && void 0 !== OO && OO.presetCopy) {
          const {
            turnOffFailedPreset: DO
          } = await MO.e(196).then((() => MO(10088)));
          await DO(OO.presetCopy)
        } else if (null !== OO && void 0 !== OO && OO.fromTestArm) {
          const {
            noteShaderPackPresetV2LowDroppedOnGl: OO
          } = await Promise.resolve().then((() => MO(5711)));
          OO()
        }
      })).catch((OO => {
        console.error("Failed to turn off the Low WebGL2 dropped", OO)
      }))
    }
    async function EO(OO, DO) {
      var MO;
      const TO = null === (MO = await QO.shaderPackPage.preload()) || void 0 === MO ? void 0 : MO.listing,
        IO = (0, kO.d)();
      TO && null !== IO && await uO.d.reportShaderPackSession(OO, {
        packId: TO.packId,
        sourceHash: TO.sourceHash,
        game: (0, HO.f)(DO, SO.L, "other"),
        playSessionId: IO,
        visitSessionId: (0, aO.getVisitSessionId)()
      })
    }
  },
  12935: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => kO,
      h: () => IO,
      k: () => uO,
      m: () => HO
    });
    let TO = Promise.resolve(),
      SO = !1;

    function HO(OO) {
      TO = OO, SO = !1;
      const DO = () => {
        TO === OO && (SO = !1)
      };
      OO.then(DO, DO)
    }

    function IO() {
      return TO
    }

    function uO() {
      SO = !0
    }

    function kO() {
      return SO
    }
  },
  41810: (OO, DO, MO) => {
    MO.d(DO, {
      b: () => uO,
      d: () => IO,
      g: () => kO
    });
    var TO = MO(41813);
    let SO = 0;
    const HO = new Set;

    function IO(OO) {
      SO++;
      const DO = (0, TO.f)(),
        MO = () => {
          if (DO(), SO--, 0 === SO)
            for (const OO of [...HO]) OO()
        };
      return OO.then(MO, MO), OO
    }

    function uO() {
      return SO > 0
    }

    function kO(OO) {
      return new Promise((DO => {
        let MO = !1;
        const TO = () => {
            MO || (MO = !0, clearTimeout(IO), HO.delete(TO), setTimeout(DO, 0))
          },
          IO = setTimeout(TO, OO);
        0 !== SO ? HO.add(TO) : TO()
      }))
    }
  },
  41787: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => IO,
      h: () => HO
    });
    const TO = 2;

    function SO(OO) {
      var DO;
      return !0 !== (null === OO || void 0 === OO ? void 0 : OO.saveData) && !/2g$/.test(null !== (DO = null === OO || void 0 === OO ? void 0 : OO.effectiveType) && void 0 !== DO ? DO : "")
    }

    function HO() {
      return SO(navigator.connection)
    }

    function IO(OO) {
      return function(OO, DO, MO) {
        return void 0 !== OO && SO(OO) && "cellular" !== OO.type && (MO || void 0 !== DO && DO > 0 && DO <= TO)
      }(navigator.connection, navigator.hardwareConcurrency, OO)
    }
  },
  10226: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => HO,
      e: () => SO
    });
    let TO = null;

    function SO(OO) {
      TO = OO
    }

    function HO(OO) {
      return null !== TO && TO(OO)
    }
  },
  43937: (OO, DO, MO) => {
    MO.d(DO, {
      b: () => gO,
      d: () => QO
    });
    var TO = MO(861),
      SO = MO(2476),
      HO = MO(1520),
      IO = MO(12880);
    const uO = [250, 500, 1e3, 2e3, 1250],
      kO = 406;

    function aO(OO) {
      if ("object" !== typeof OO || null === OO) return !1;
      const {
        code: DO,
        message: MO
      } = OO, SO = TO.d.duplicateLobbyNameError;
      return (DO === SO.code || DO === kO) && (MO === SO.text || MO === SO.text + TO.i)
    }
    async function QO(OO, DO) {
      let MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : SO.d;
      for (let SO = 0;; SO++) {
        let IO;
        (0, HO.x)(DO);
        try {
          return await OO()
        } catch (TO) {
          if (IO = uO[SO], void 0 === IO || !aO(TO)) throw TO
        }
        await MO(IO, DO)
      }
    }
    const LO = new Set([TO.d.duplicateLobbyNameError.code, TO.d.lobbyCantBeCreated.code, TO.d.roomDisposedEarlyError.code, TO.d.roomDisposedLateError.code, TO.d.serverRoomLimitReached.code]);

    function gO(OO) {
      if (aO(OO)) return !0;
      const DO = (0, IO.g)(OO);
      return "number" === typeof DO && LO.has(DO)
    }
  },
  12872: (OO, DO, MO) => {
    MO.d(DO, {
      b: () => aO,
      f: () => kO
    });
    var TO = MO(390);

    function SO(OO) {
      if (!OO.startsWith("{")) return OO;
      let DO;
      try {
        DO = JSON.parse(OO)
      } catch {
        return OO
      }
      return function(OO) {
        if (null === (0, TO.Wd)(OO)) return !1;
        const {
          params: DO
        } = OO;
        return void 0 === DO || "object" === typeof DO && null !== DO && Object.values(DO).every((OO => "string" === typeof OO))
      }(DO) ? DO : OO
    }
    var HO = MO(1489),
      IO = MO(1540);

    function uO(OO) {
      return (0, HO.z)(IO.d.get().getCurrentLanguageCode(), OO.translationKey, OO.params)
    }

    function kO(OO) {
      const DO = SO(OO);
      return "string" === typeof DO ? DO : uO(DO)
    }

    function aO(OO) {
      const DO = SO(OO);
      return "string" === typeof DO ? DO : uO({
        translationKey: "moderation:kicked",
        params: {
          reason: uO(DO)
        }
      })
    }
  },
  41794: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => sO,
      g: () => AO
    });
    var TO = MO(685),
      SO = MO(115),
      HO = MO(976),
      IO = MO(679),
      uO = MO(3892),
      kO = MO(390),
      aO = MO(693),
      QO = MO(2444),
      LO = MO(1636),
      gO = MO(6953),
      zO = MO(96),
      EO = MO(761),
      PO = MO(2341),
      xO = MO(718),
      XO = MO(41803),
      pO = MO(27),
      wO = MO(1173),
      CO = MO(2155),
      ZO = MO(983),
      KO = MO(41428),
      UO = MO(1779);

    function sO() {
      var OO, DO;
      return [...null !== (OO = navigator.languages) && void 0 !== OO ? OO : [null !== (DO = navigator.language) && void 0 !== DO ? DO : "none"], "EN-gb"]
    }

    function AO(OO, DO, MO, AO, RO) {
      const jO = (0, TO.m)(DO) ? (0, TO.w)(DO) : null,
        eO = OO.isLoggedIn() && void 0 !== (0, SO.e)(HO.j, EO.siteUsed) ? (0, ZO.f)() : null,
        {
          review: yO
        } = (0, UO.b)(),
        iO = {
          cookies: (0, PO.getAllCookiesForGameNameWithVariation)(DO),
          isMobile: (0, zO.isMobile)(),
          isUsingCustomGameTexturePack: null !== jO && RO(jO),
          generalCookies: {
            joinDiscord: !!pO.g.getItem("DiscordPressed"),
            newGo: gO.b,
            ...(0, CO.f)(OO.getMetricsCookies()),
            trafficCode: AO,
            compliance: zO.compliance
          },
          browserInfo: {
            ua: window.navigator.userAgent,
            name: (0, zO.getBrowserName)(),
            version: (0, zO.getBrowserVersion)(),
            platform: navigator.platform,
            platformType: (0, zO.getPlatformType)(),
            deviceType: (0, xO.c)()
          },
          isLoggedIn: OO.isLoggedIn(),
          lobbyName: MO,
          languages: sO(),
          version: IO.b,
          siteUsed: EO.siteUsed,
          subsiteUsed: EO.subsiteUsed,
          playSessionId: (0, XO.j)(DO),
          visitSessionId: (0, wO.getVisitSessionId)(),
          clientReason: QO.p.reason,
          budgetBasis: (0, KO.g)(),
          utcOffsetMinutes: (0, uO.j)(),
          ...null !== LO.o && {
            diagClaim: LO.o.claimId
          },
          ...null !== eO && {
            webGpuLoss: eO
          },
          ...null !== yO && {
            review: yO
          }
        };
      return null !== jO && (0, kO.Pc)(jO) ? (iO.lobbyName = (0, TO.i)(jO, (0, TO.t)(DO), MO), {
        roomName: `classic_${aO.e}`,
        joinOptions: iO
      }) : {
        roomName: DO,
        joinOptions: iO
      }
    }
  },
  12694: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => HO,
      f: () => SO
    });
    let TO = null;

    function SO() {
      TO = performance.now()
    }

    function HO() {
      return TO
    }
  },
  38882: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => uO,
      f: () => HO,
      h: () => IO
    });
    var TO = MO(38706);
    let SO = null;

    function HO(OO) {
      SO = null === OO ? null : {
        ...OO
      }
    }

    function IO(OO) {
      return null === SO ? OO : {
        horizontal: Math.min(OO.horizontal, SO.horizontal),
        vertical: Math.min(OO.vertical, SO.vertical)
      }
    }

    function uO(OO) {
      const [DO, MO] = (0, TO.e)(OO);
      return null === SO ? [DO, MO] : [Math.max(OO[0], Math.min(DO, SO.horizontal)), Math.max(OO[1], Math.min(MO, SO.vertical))]
    }
  },
  7725: (OO, DO, MO) => {
    MO.d(DO, {
      B: () => pO,
      E: () => IO,
      F: () => uO,
      J: () => AO,
      c: () => sO,
      e: () => CO,
      f: () => iO,
      g: () => yO,
      h: () => XO,
      j: () => KO,
      l: () => wO,
      p: () => ZO,
      r: () => RO,
      v: () => jO,
      z: () => eO
    });
    var TO = MO(7729);
    const SO = {
      lockPointer: () => !1,
      unlockPointer: () => {},
      leaveGame: () => {}
    };
    let HO = SO;

    function IO(OO) {
      HO = null !== OO && void 0 !== OO ? OO : SO
    }

    function uO() {
      return HO
    }
    const kO = new Set,
      aO = new Set;
    let QO = -1;
    const LO = new Set,
      gO = new Set;
    let zO = 0,
      EO = 0;
    const PO = new Set,
      xO = new Set;

    function XO(OO) {
      return kO.add(OO), () => {
        kO.delete(OO)
      }
    }

    function pO(OO, DO) {
      for (const TO of kO) try {
        TO(OO)
      } catch (MO) {
        DO(MO)
      }
    }

    function wO(OO) {
      return aO.add(OO), () => {
        aO.delete(OO)
      }
    }

    function CO(OO, DO) {
      const MO = QO < 0 ? 0 : OO - QO;
      QO = OO;
      for (const SO of aO) try {
        SO(MO)
      } catch (TO) {
        DO(TO)
      }
    }

    function ZO(OO) {
      return LO.add(OO), () => {
        LO.delete(OO)
      }
    }

    function KO(OO) {
      return gO.add(OO), () => {
        gO.delete(OO)
      }
    }
    let UO = 0;

    function sO(OO) {
      UO += OO
    }

    function AO() {
      const OO = UO;
      return UO = 0, OO
    }

    function RO(OO) {
      return PO.add(OO), () => {
        PO.delete(OO)
      }
    }

    function jO(OO) {
      return xO.add(OO), () => {
        xO.delete(OO)
      }
    }

    function eO() {
      zO = 0, EO = 0, QO = -1
    }

    function yO(OO, DO) {
      if ("paced" === OO) return EO += DO, null;
      if ("drawn" !== OO && "skipped" !== OO) return null;
      const MO = DO + EO;
      return EO = 0, MO
    }

    function iO(OO, DO, MO, SO) {
      const HO = (0, TO.h)(DO),
        IO = OO > 0 ? performance.now() : 0;
      for (let TO = 0; TO < OO; TO++)
        for (const OO of PO) try {
          OO()
        } catch (uO) {
          SO(uO)
        }
      if (OO > 0 && sO(performance.now() - IO), null !== MO) {
        for (const OO of LO) try {
          OO(MO)
        } catch (uO) {
          SO(uO)
        }
        zO += MO
      }
      if ("drawn" === DO) {
        const OO = zO;
        zO = 0;
        for (const DO of gO) try {
          DO(OO)
        } catch (uO) {
          SO(uO)
        }
      }
      for (const TO of xO) try {
        TO(OO, HO)
      } catch (uO) {
        SO(uO)
      }
    }
  },
  43843: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => kO
    });
    var TO = MO(43845),
      SO = MO(42182);

    function HO(OO) {
      return {
        current: () => OO,
        watch: () => () => {}
      }
    }

    function IO() {}
    const uO = Object.freeze([0, 0, 0]),
      kO = {
        states: {
          health: HO({
            health: null,
            maxHealth: null,
            shield: null,
            maxShield: null
          }),
          inventory: HO({
            player: [],
            chestOrCreative: [],
            chest: null,
            creative: !1,
            selectedSlot: 0,
            freeSlots: 0
          }),
          hotbar: HO({
            items: [],
            ammo: 0,
            selectedSlot: null
          }),
          stationItems: HO({
            enchantable: {},
            salvageable: {}
          }),
          itemInfo: HO({}),
          creativeVisibility: HO({
            publicLobby: !1,
            shownInGame: {}
          }),
          aura: HO(null),
          heldItemAim: HO({
            gun: !1,
            aimable: !1,
            chargeName: null,
            dashName: null
          }),
          crouching: HO(!1),
          gliderBoostFuel: HO(0),
          flight: HO({
            canFly: !1,
            flying: !1
          }),
          crafting: HO({
            focus: null,
            recipes: [],
            detail: null
          }),
          players: HO({
            ids: [],
            byId: {},
            localId: null
          }),
          lobbyLeaderboardRows: HO({}),
          fullInventory: HO(!1),
          crosshairTarget: HO({
            interactPrompt: null,
            blockText: null,
            neededTool: null
          }),
          localPlayerAlive: HO(!0),
          freeCamera: HO({
            allowed: !1,
            movesFly: !1
          }),
          replay: HO(null),
          replayEdits: HO(null),
          replayRecorder: HO(SO.b),
          replayVideoExporting: HO(!1)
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
          selectHotbarSlot: IO,
          removeInventoryItem: () => !1,
          swapInventorySlots: () => !1,
          moveInventoryItem: () => !1,
          quickMoveInventoryItem: () => null,
          closeChest: IO,
          setInventoryOpen: IO,
          changeIronChestPasskey: IO,
          dragReplayCamera: IO,
          applyTemporaryThirdPerson: IO,
          holdEmoteWheel: IO,
          recordFlyingMiddleText: IO,
          focusCrafting: IO,
          craftRecipe: () => ({
            mI: 0,
            ca: null,
            amountAddedToSlot: 0
          }),
          salvageItem: () => !1,
          enchantItem: IO,
          setShopOpen: IO,
          buyShopItem: IO,
          saveBedwarsQuickBuy: IO,
          lobbyManage: IO,
          sendChatMessage: () => !1,
          ignorePlayer: IO,
          reportPlayer: IO,
          reportWorldCodeChat: IO,
          requestDiscordReportKey: IO,
          reportLobbyOrGame: IO,
          playEmote: IO,
          updateMyCosmetic: IO,
          writeOnBoard: IO,
          writeBook: IO,
          writeNameTag: IO,
          setCustomLobbyBlock: IO,
          openIronChest: IO,
          sendCodeCollab: IO,
          clickCodeBlock: IO,
          bindCustomButtonKeys: IO,
          pressCustomButton: IO,
          moveReplayFreecam: IO,
          holdReplayFreecamVertical: IO,
          respawn: IO,
          wakeUp: IO,
          requestLeaderboard: IO,
          completeTask: IO,
          setServerCookie: IO,
          achievementRequest: IO,
          answerUiRequest: IO,
          chooseRewardedAd: IO,
          answerCreatorPurchase: IO,
          setCameraZoom: IO,
          setFreeCameraMovesFly: IO,
          setBlockHighlight: IO,
          setCrosshairInteractPrompt: IO,
          setLookSensitivity: IO,
          replayAction: IO,
          setReplayPlaying: IO,
          seekReplay: IO,
          setReplayCameraMode: IO,
          syncReplayCameraMode: IO,
          setReplayCameraKeyframe: IO,
          moveReplayCameraKeyframe: IO,
          deleteReplayCameraKeyframes: IO,
          setReplayPlaybackMark: IO,
          cropReplay: () => !1,
          holdReplayForShaderPackFailure: IO,
          exportReplayVideo: IO,
          toggleRecording: IO,
          saveClip: IO,
          setRecorderPrefs: IO,
          setReplayViewerOpen: IO
        },
        queries: {
          enchantingOffer: () => ({
            perks: [],
            options: []
          }),
          worldCodeAiChunk: () => TO.d,
          worldCodeAiGameState: () => TO.f
        },
        lookups: {
          localPos: () => uO,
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
  7749: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => SO,
      f: () => HO,
      g: () => IO,
      i: () => TO,
      l: () => uO
    });
    const TO = {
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
      SO = ["forward", "backward", "left", "right", "sprint", "jump", "crouch", "primary-fire", "alt-fire", "SpecialAction1", "SpecialAction2", "ReloadGun", "DropItem", "mid-fire", "Zoom", "SwapCameraZoom", "OpenInventory", "OpenLobbyLeaderboard", "OpenShop", "OpenCharacterCustomization", "OpenSettings", "OpenInviteLink", "OpenTasksAndLeaderboard", "OpenCodeEditor", "OpenEmoteWheel", "HideUi", "ShowDebugOverlay", "HotBarSlot1", "HotBarSlot2", "HotBarSlot3", "HotBarSlot4", "HotBarSlot5", "HotBarSlot6", "HotBarSlot7", "HotBarSlot8", "HotBarSlot9", "HotBarSlot10", "toggleFreeCam", "freeCamForward", "freeCamBackward", "freeCamLeft", "freeCamRight", "freeCamUp", "freeCamDown", "recordGame", "recordClip", "replayViewerOpen", "replayPlayPause", "replaySkipBack", "replaySkipForward", "replayChangeCameraMode", "replayLoad", "replaySave", "replaySaveAs", "replayExit", "replaySpeedUp", "replaySpeedDown", "replayTimelineZoomIn", "replayTimelineZoomOut", "replayRecordKeyframe", "replayExportVideo", "AltHeld", "CtrlCrouch", "KeyYPressed", "KeyXPressed", "ToggleFullCoordinateOverlay", "TouchAction1", "TouchAction2", "TouchAction3", "TouchDig", "TouchHold", "TouchTap", "TouchInteract", "TouchBoost", "Custom0", "Custom1", "Custom2", "Custom3", "Custom4", "Custom5", "Custom6", "Custom7", "Custom8", "Custom9", "Custom10", "Custom11", "Custom12", "Custom13", "Custom14", "Custom15"],
      HO = {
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
      IO = {
        jump: [188],
        crouch: [189],
        SwapCameraZoom: [190],
        Zoom: [191],
        "primary-fire": [195],
        "alt-fire": [196]
      },
      uO = [16]
  },
  43856: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => IO,
      f: () => HO,
      i: () => SO
    });
    let TO = null;

    function SO(OO) {
      TO = OO
    }

    function HO(OO) {
      TO === OO && (TO = null)
    }

    function IO() {
      var OO;
      null === (OO = TO) || void 0 === OO || OO()
    }
  },
  43701: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => IO
    });
    var TO = MO(4205),
      SO = MO(4209);

    function HO() {
      document.pointerLockElement && document.exitPointerLock()
    }

    function IO() {
      let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : HO;
      (0, SO.r)(TO.i.PointerLock, TO.k.Releasing, 0, 0, 0), OO()
    }
  },
  42042: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => zO,
      g: () => gO,
      h: () => PO,
      i: () => CO,
      m: () => LO
    });
    var TO = MO(13),
      SO = MO(4205),
      HO = MO(4209),
      IO = MO(4215),
      uO = MO(4370),
      kO = MO(18);
    let aO = !1;
    const QO = [0, 0];

    function LO(OO, DO) {
      if (aO = 0 !== OO || 0 !== DO, (0, IO.c)() && aO) return !1;
      const MO = (0, HO.r)(SO.i.Joystick, 0, OO, DO, 0);
      return MO && (QO[0] = OO, QO[1] = DO), MO
    }

    function gO() {
      return aO
    }
    const zO = {
      Action1: 1,
      Action2: 2,
      Action3: 3,
      Attack: 4,
      Use: 5,
      Interact: 6,
      Boost: 7
    };

    function EO(OO) {
      return OO.classList.contains("TouchKeyHit") && xO() ? null : OO.firstElementChild
    }

    function PO(OO) {
      return OO.classList.contains("TouchKeyHit") && !OO.classList.contains("CanvasZone") ? {
        whole: !xO(),
        keyBox: null
      } : {
        whole: !1,
        keyBox: XO(EO(OO))
      }
    }

    function xO() {
      return document.documentElement.classList.contains(uO.q)
    }

    function XO(OO) {
      return !(OO instanceof HTMLElement) || OO.offsetWidth <= 0 || OO.offsetHeight <= 0 ? null : {
        width: OO.offsetWidth,
        height: OO.offsetHeight
      }
    }

    function pO(OO, DO) {
      const MO = OO => Math.min(65535, Math.round(4 * OO));
      return (MO(OO) | MO(DO) << 16) >>> 0
    }

    function wO(OO) {
      return {
        x: OO.left + OO.width / 2,
        y: OO.top + OO.height / 2,
        radius: Math.min(OO.width, OO.height) / 2
      }
    }
    const CO = new class {
      constructor(OO) {
        this.write = OO, this.elements = new Map, this.canvasLeft = 0, this.canvasTop = 0
      }
      set(OO, DO) {
        let MO = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        DO ? this.elements.set(OO, {
          element: DO,
          hidden: MO
        }) : this.elements.delete(OO), this.measureOne(OO)
      }
      measure() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
          left: this.canvasLeft,
          top: this.canvasTop
        };
        this.canvasLeft = OO.left, this.canvasTop = OO.top;
        for (const DO of this.elements.keys()) this.measureOne(DO)
      }
      hitZone(OO, DO) {
        let MO = null,
          TO = 1;
        for (const SO of this.elements.keys()) {
          const HO = this.shown(SO);
          if (!HO) continue;
          const {
            rect: IO,
            element: uO
          } = HO, kO = wO(IO), aO = Math.max(0, IO.width / 2 - kO.radius), QO = Math.max(0, IO.height / 2 - kO.radius), LO = Math.max(0, Math.abs(OO - kO.x) - aO), gO = Math.max(0, Math.abs(DO - kO.y) - QO), zO = uO.firstElementChild;
          let PO = Math.hypot(LO, gO) / kO.radius;
          const xO = XO(EO(uO));
          xO && (PO = Math.min(PO, Math.max(2 * Math.abs(OO - kO.x) / xO.width, 2 * Math.abs(DO - kO.y) / xO.height))), PO < TO && (MO = {
            code: SO,
            element: uO,
            key: zO,
            ...kO
          }, TO = PO)
        }
        return MO
      }
      measureOne(OO) {
        const DO = this.shown(OO);
        if (!DO) return void this.write(SO.i.TouchZone, OO, 0, 0, 0);
        const {
          rect: MO,
          element: TO
        } = DO, HO = wO(MO);
        this.write(SO.i.TouchZone, OO, HO.x - this.canvasLeft, HO.y - this.canvasTop, pO(MO.width, MO.height));
        const IO = XO(EO(TO));
        this.write(SO.i.TouchZone, 256 | OO, 0, 0, IO ? pO(IO.width, IO.height) : 0)
      }
      shown(OO) {
        const DO = this.elements.get(OO),
          MO = TO.e.get("worldPanelHud");
        if (!DO || DO.hidden || "none" === MO) return null;
        const SO = DO.element.getBoundingClientRect();
        return SO.width <= 0 || SO.height <= 0 ? null : {
          rect: SO,
          element: DO.element
        }
      }
    }(HO.r);
    (0, kO.o)(uO.f, (() => {
      CO.measure()
    }))
  },
  7615: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => uO,
      h: () => IO,
      k: () => aO
    });
    var TO = MO(4205),
      SO = MO(4209);
    const HO = new Set(["button", "checkbox", "color", "file", "image", "radio", "range", "reset", "submit"]);

    function IO(OO) {
      return OO instanceof HTMLElement && (!!(OO.isContentEditable || OO instanceof HTMLTextAreaElement || OO instanceof HTMLSelectElement) || OO instanceof HTMLInputElement && !HO.has(OO.type))
    }

    function uO(OO) {
      let DO = null;
      const MO = MO => {
          const SO = IO(MO);
          SO !== DO && (DO = SO, OO(TO.i.UiCapture, TO.w.Keyboard, 0, 0, SO ? TO.w.Keyboard : 0))
        },
        SO = OO => {
          MO(OO.target)
        },
        HO = OO => {
          MO(OO.relatedTarget)
        },
        uO = () => {
          MO(document.activeElement)
        },
        kO = {
          capture: !0,
          passive: !0
        };
      return document.addEventListener("focusin", SO, kO), document.addEventListener("focusout", HO, kO), document.addEventListener("keydown", uO, kO), MO(document.activeElement), () => {
        document.removeEventListener("focusin", SO, kO), document.removeEventListener("focusout", HO, kO), document.removeEventListener("keydown", uO, kO)
      }
    }
    const kO = new Map;

    function aO(OO, DO) {
      var MO;
      let TO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ui";
      kO.set(TO, (null !== (MO = kO.get(TO)) && void 0 !== MO ? MO : 0) & ~OO | DO & OO);
      let HO = 0;
      for (const SO of kO.values()) HO |= SO;
      return (0, SO.w)(OO, HO & OO)
    }
  },
  43939: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => XO,
      i: () => pO
    });
    var TO = MO(43948),
      SO = MO(2301),
      HO = MO(861),
      IO = MO(2256),
      uO = MO(2438),
      kO = MO(1501),
      aO = MO(761),
      QO = MO(1415);
    async function LO(OO, DO) {
      const {
        "3PSIDMCPP": MO
      } = await (0, QO.postJsonWithMetricsCookiesAndJsonResponse)(`${kO.clientSideServerUrls.indexUrl}/index/app-attestation`, DO, {
        retries: 0
      }, OO.getMetricsCookies());
      OO.setAppAttestedAuthJwt(MO)
    }
    async function gO(OO) {
      if ("mobileAndroid" === aO.siteUsed && await async function(OO) {
          try {
            return await LO(OO, {
              trafficCode: await OO.getTrafficCode()
            }), !0
          } catch (DO) {
            return console.log("The traffic code didn't attest the app; asking it for a token:", DO), !1
          }
        }(OO)) return !0;
      try {
        const {
          token: DO
        } = await (0, uO.d)();
        return await LO(OO, {
          appCheckToken: DO
        }), !0
      } catch (DO) {
        return DO instanceof SO.e && "failed" === DO.code ? (console.warn("The app couldn't get an App Check token:", DO), OO.markAppAttestationTried()) : console.error("Failed to attest the app:", DO), !1
      }
    }
    async function zO(OO, DO) {
      return function(OO) {
        return "object" === typeof OO && null !== OO && OO.code === HO.d.VpnIp.code
      }(DO) && function(OO) {
        return IO.appBridge.supports("appCheck") && OO.isLoggedIn() && !OO.hasTriedAppAttestation()
      }(OO) && await gO(OO)
    }
    var EO = MO(41794),
      PO = MO(41369),
      xO = MO(41539);
    const XO = TO.d.timeForPlayerToConnect - 1e4;
    async function pO(OO, DO, MO, TO) {
      let SO;
      try {
        SO = await OO.getTrafficCode()
      } catch (QO) {
        throw console.error("[bloxd-wasm-client] could not get a traffic code", QO), new xO.t(QO)
      }
      const {
        gameNameWithVariation: HO,
        lobbyName: IO
      } = DO, uO = () => {
        const DO = (0, EO.g)(OO, HO, IO, SO, (OO => {
          var DO;
          return null !== (DO = null === MO || void 0 === MO ? void 0 : MO.isUsingCustomGameTexturePack(OO)) && void 0 !== DO && DO
        }));
        DO.joinOptions.wasmClient = !0;
        const uO = (0, PO.C)();
        return null !== uO && (DO.joinOptions.renderBackend = uO), DO.joinOptions.joinAdHold = TO, DO
      }, {
        roomName: kO,
        joinOptions: aO
      } = uO();
      return {
        endpoint: DO.endpoint,
        roomName: kO,
        joinOptions: aO,
        session: {
          gameNameWithVariation: HO,
          lobbyName: IO,
          playerDbId: OO.whamm
        },
        optionsAfterRefusal: async DO => await zO(OO, DO) ? uO().joinOptions : null
      }
    }
  },
  44090: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => EO,
      g: () => gO,
      h: () => LO,
      k: () => zO
    });
    var TO = MO(5923),
      SO = MO(38882),
      HO = MO(5898),
      IO = MO(43999),
      uO = MO(41585);
    let kO = null,
      aO = null,
      QO = null;

    function LO(OO) {
      kO = OO, aO = null
    }

    function gO() {
      var OO, DO;
      return null !== (OO = null === (DO = kO) || void 0 === DO ? void 0 : DO.footprint()) && void 0 !== OO ? OO : null
    }

    function zO() {
      var OO;
      kO = null, aO = null, null === (OO = QO) || void 0 === OO || OO.sessionStopped()
    }

    function EO() {
      return QO ??= new uO.d((0, HO.n)(), {
        gc: () => {
          const OO = (0, TO.e)();
          return null === OO ? null : {
            full30s: OO.fullGcs30s(),
            high: null !== OO.highEpisode()
          }
        },
        resetBaseline: () => {
          aO = null
        },
        markBaseline: () => {
          aO ??= gO()
        },
        headroomBytes: () => {
          const OO = gO();
          return null === OO || null === aO ? null : aO + (0, HO.k)() - OO
        },
        sheds: () => {
          var OO, DO;
          return null !== (OO = null === (DO = kO) || void 0 === DO ? void 0 : DO.sheds()) && void 0 !== OO ? OO : 0
        },
        reachable: SO.h
      }, {
        now: () => performance.now(),
        after: (OO, DO) => {
          const MO = setTimeout(DO, OO);
          return () => {
            clearTimeout(MO)
          }
        }
      }, (() => {
        const OO = (0, IO.f)();
        null !== OO && (0, IO.i)(OO)
      }), (OO => {
        console.info(`[bloxd-wasm-client] first-play ramp: ${OO}`)
      })), QO
    }
  },
  7954: (OO, DO, MO) => {
    function TO(OO, DO) {
      return IO(OO, DO)
    }

    function SO(OO, DO) {
      return IO(HO(OO), HO(DO))
    }

    function HO(OO) {
      var DO, MO, TO, SO, HO;
      return {
        textureOverrides: null !== (DO = OO.textureOverrides) && void 0 !== DO ? DO : {},
        modelOverrides: null !== (MO = OO.modelOverrides) && void 0 !== MO ? MO : {},
        skyBoxes: null !== (TO = OO.skyBoxes) && void 0 !== TO ? TO : {},
        customCss: null !== (SO = OO.customCss) && void 0 !== SO ? SO : {
          fontFaces: [],
          classStyles: {}
        },
        animations: null !== (HO = OO.animations) && void 0 !== HO ? HO : {}
      }
    }

    function IO(OO, DO) {
      if (OO === DO) return !0;
      if ("object" !== typeof OO || "object" !== typeof DO || null === OO || null === DO || Array.isArray(OO) !== Array.isArray(DO)) return !1;
      const MO = OO,
        TO = DO,
        SO = Object.keys(MO);
      return SO.length === Object.keys(TO).length && SO.every((OO => Object.prototype.hasOwnProperty.call(TO, OO) && IO(MO[OO], TO[OO])))
    }
    MO.d(DO, {
      e: () => SO,
      h: () => TO
    })
  },
  43996: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => KO,
      g: () => CO,
      j: () => PO,
      l: () => EO
    });
    var TO = MO(2476),
      SO = MO(1520),
      HO = MO(43937),
      IO = MO(9472),
      uO = MO(41557),
      kO = MO(41539);
    const aO = {
        "X-Requested-With": "XMLHtttpRequest"
      },
      QO = 3,
      LO = [500, 1500];

    function gO(OO) {
      const DO = new URL(OO);
      return {
        secure: "https:" === DO.protocol || "wss:" === DO.protocol,
        host: DO.host,
        pathname: DO.pathname.replace(/\/+$/, ""),
        search: DO.searchParams.toString()
      }
    }

    function zO(OO, DO, MO) {
      const {
        secure: TO,
        host: SO,
        pathname: HO,
        search: IO
      } = gO(OO);
      return `${TO?"https":"http"}://${SO}${HO}/matchmake/${DO}/${encodeURIComponent(MO)}${IO?`?${IO}`:""}`
    }

    function EO(OO, DO) {
      var MO;
      const TO = null !== (MO = DO.protocol) && void 0 !== MO ? MO : "ws";
      if ("ws" !== TO) throw new Error(`seat reservation asks for the ${TO} transport`);
      const {
        secure: SO,
        host: HO,
        pathname: IO,
        search: uO
      } = gO(OO), kO = new URLSearchParams(uO);
      kO.append("sessionId", DO.sessionId), DO.reconnectionToken && kO.append("reconnectionToken", DO.reconnectionToken);
      return `${SO?"wss":"ws"}://${DO.room.publicAddress||`${HO}${IO}`}/${DO.room.processId}/${DO.room.roomId}?${kO.toString()}`
    }
    async function PO(OO, DO, MO) {
      var uO;
      let aO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const gO = null !== (uO = aO.sleep) && void 0 !== uO ? uO : TO.d,
        EO = new SO.d(aO.signal),
        PO = new IO.e((() => {
          (0, SO.m)(EO.controller, new IO.g("seat"))
        })),
        {
          signal: wO
        } = EO;
      try {
        const TO = await (0, HO.d)((() => async function(OO, DO, MO, TO) {
          var HO;
          const {
            signal: IO,
            sleep: uO
          } = TO, aO = zO(OO, "joinOrCreate", DO), gO = JSON.stringify(MO);
          let EO = null;
          for (let zO = 0; zO < QO; zO++) {
            var PO;
            if (zO > 0) await uO(null !== (PO = LO[zO - 1]) && void 0 !== PO ? PO : 1500, IO);
            let OO;
            (0, SO.x)(IO);
            try {
              OO = await XO(aO, gO, TO)
            } catch (wO) {
              (0, SO.x)(IO), EO = xO(wO);
              continue
            }
            const {
              response: DO,
              answer: MO,
              refusal: HO,
              lost: QO
            } = OO;
            if (null === QO) {
              if (null !== HO) throw pO(HO, MO);
              if (DO.ok && null !== MO && UO(MO)) return MO;
              EO = new kO.p(`seat request answered HTTP ${DO.status}${null===MO?" without JSON":" without a seat"}`, !1, void 0, DO.status)
            } else EO = xO(QO.error)
          }
          throw null !== (HO = EO) && void 0 !== HO ? HO : new kO.p("seat request made no attempt", !1)
        }(OO, DO, MO, {
          ...aO,
          signal: wO,
          sleep: gO
        })), wO, gO);
        return PO.answered(), TO
      } finally {
        PO.stop(), EO.unfollow()
      }
    }

    function xO(OO) {
      return new kO.p(OO instanceof Error ? OO.message : String(OO), !0, OO)
    }
    async function XO(OO, DO, MO) {
      var TO;
      const {
        signal: HO
      } = MO, IO = null !== (TO = MO.fetch) && void 0 !== TO ? TO : fetch, uO = await IO(OO, {
        method: "POST",
        headers: {
          ...aO,
          Accept: "application/json",
          "Content-Type": "application/json"
        },
        body: DO,
        credentials: "include",
        signal: HO
      }), {
        answer: kO,
        lost: QO
      } = await async function(OO) {
        try {
          const DO = await OO.json();
          return {
            answer: "object" === typeof DO && null !== DO ? DO : null,
            lost: null
          }
        } catch (DO) {
          return {
            answer: null,
            lost: DO instanceof SyntaxError ? null : {
              error: DO
            }
          }
        }
      }(uO), LO = null !== kO && "string" === typeof kO.error ? kO.error : null;
      var gO;
      null !== LO && (null === (gO = MO.onRefusal) || void 0 === gO || gO.call(MO));
      return (0, SO.x)(HO), {
        response: uO,
        answer: kO,
        refusal: LO,
        lost: QO
      }
    }

    function pO(OO, DO) {
      return new kO.i(OO, "number" === typeof(null === DO || void 0 === DO ? void 0 : DO.code) ? DO.code : 0, (0, uO.j)(OO).text)
    }
    class wO extends Error {
      constructor(OO, DO) {
        super(OO), this.code = DO, this.name = "SeatHttpError"
      }
    }
    async function CO(OO, DO, MO) {
      let TO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const {
        response: SO,
        answer: HO,
        refusal: IO,
        lost: uO
      } = await XO(zO(OO, "reconnect", DO), JSON.stringify({
        reconnectionToken: MO
      }), TO);
      if (null !== uO) throw uO.error;
      if (!SO.ok) {
        const OO = null !== HO && "number" === typeof HO.code && 0 !== HO.code ? HO.code : SO.status;
        throw new wO(`the seat's reconnect was refused: ${null!==IO&&void 0!==IO?IO:`HTTP ${SO.status}`}`, OO)
      }
      if (null !== IO) throw pO(IO, HO);
      if (null === HO || !UO(HO)) throw new Error("the seat's reconnect answered " + (null === HO ? "without JSON" : "without a seat"));
      return {
        ...HO,
        reconnectionToken: MO
      }
    }
    const ZO = 10;

    function KO(OO) {
      if (OO.byteLength < 2 || OO[0] !== ZO) return null;
      const DO = 2 + OO[1];
      return DO > OO.byteLength ? null : (new TextDecoder).decode(OO.subarray(2, DO))
    }

    function UO(OO) {
      const DO = OO.room;
      return "string" === typeof OO.sessionId && "object" === typeof DO && null !== DO && "string" === typeof DO.roomId && "string" === typeof DO.processId && "string" === typeof DO.name
    }
  },
  7950: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => IO,
      f: () => uO
    });
    var TO = MO(2988),
      SO = MO(7954);
    let HO = null;

    function IO(OO) {
      HO = {
        pack: OO.metaData.id === TO.d ? null : OO
      }
    }

    function uO(OO) {
      return !(null === HO || !(0, SO.h)(HO.pack, OO)) && (HO = null, !0)
    }
  },
  41223: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => TO
    });
    const TO = {
      Nametag: 1,
      MultilineText: 2,
      Board: 3,
      Leaderboard: 4
    }
  },
  38651: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => SO,
      g: () => TO
    });
    const TO = "bloxd-wasm-joined",
      SO = "bloxd-wasm-first-view"
  },
  43914: (OO, DO, MO) => {
    MO.r(DO), MO.d(DO, {
      followPageUiPack: () => Vz,
      loadGameAheadOfCode: () => RL,
      packForGame: () => vz,
      playWasmGame: () => aE,
      prefetchWasmPreviews: () => XL,
      setGamePackConfirm: () => qg,
      startWasmPlay: () => DE,
      startWasmPreviews: () => xL
    });
    var TO = MO(861),
      SO = MO(1538),
      HO = MO(662),
      IO = MO(43923),
      uO = MO(2601),
      kO = MO(18),
      aO = MO(6951),
      QO = MO(7298),
      LO = MO(1770),
      gO = MO(2310),
      zO = MO(1779),
      EO = MO(39193),
      PO = MO(1624),
      xO = MO(12935),
      XO = MO(854),
      pO = MO(1627),
      wO = MO(5780),
      CO = MO(2466),
      ZO = MO(5814);
    let KO = null,
      UO = null,
      sO = null,
      AO = !1,
      RO = "previews",
      jO = null,
      eO = !1,
      yO = 0,
      iO = null,
      YO = 0;

    function WO(OO) {
      RO = OO
    }

    function fO(OO) {
      var DO;
      const MO = OO instanceof Error ? OO.name : null;
      return null !== (DO = XO.h.find((OO => OO === MO))) && void 0 !== DO ? DO : "other"
    }

    function NO() {
      KO ??= performance.now()
    }

    function lO() {
      dO(null === jO || "ok" === jO ? "stopped" : jO)
    }

    function dO(OO) {
      var DO;
      const MO = iO;
      if (null === MO) return;
      iO = null;
      const TO = performance.now();
      (0, pO.logClientMeasurement)("wasm_core_reboot", {
        loadMs: Math.round(Math.max(0, (null !== (DO = UO) && void 0 !== DO ? DO : MO) - MO)),
        bootMs: Math.round(TO - MO),
        recycles: yO
      }, {
        outcome: OO,
        deviceMemory: (0, wO.k)()
      })
    }

    function qO(OO) {
      UO ??= performance.now(), jO = OO, YO > 0 && hO()
    }

    function hO() {
      null !== UO && null !== jO && (0, PO.P)("wasm_loaded", UO, `${jO}:${(0,wO.k)()}`)
    }
    const rO = {
      ready: () => {
        CO.d.markAdmissionAwaited()
      },
      adEnded: () => {
        CO.d.markJoinAdEnded()
      },
      admitted: () => {
        CO.d.markAdmitted()
      }
    };
    var cO = MO(43932),
      JO = MO(383),
      BO = MO(761),
      mO = MO(27);
    var FO = MO(41803),
      tO = MO(1989),
      oO = MO(43937),
      vO = MO(12880),
      VO = MO(9472),
      bO = MO(42557),
      GO = MO(7725),
      nO = MO(41535),
      OD = MO(43843),
      DD = MO(43789);
    const MD = {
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

    function TD(OO) {
      const DO = {
        ...OD.e[OO]
      };
      for (const MO of Object.keys(MD[OO])) delete DO[MO];
      return DO
    }

    function SD() {
      var OO, DO;
      return null === (OO = null === (DO = (0, nO.l)()) || void 0 === DO ? void 0 : DO.localPlayerAlive()) || void 0 === OO || OO
    }

    function HD() {
      var OO, DO;
      return null !== (OO = null === (DO = (0, nO.l)()) || void 0 === DO ? void 0 : DO.localDeaths()) && void 0 !== OO ? OO : null
    }
    const ID = {
        current: SD,
        watch: OO => {
          let DO = SD(),
            MO = HD();
          return (0, GO.r)((() => {
            const TO = SD(),
              SO = HD(),
              HO = null !== SO && null !== MO && SO !== MO;
            MO = SO, HO ? (DO || OO(!0), OO(!1), TO && OO(!0), DO = TO) : TO !== DO && (DO = TO, OO(TO))
          }))
        }
      },
      uD = {
        states: {
          ...TD("states"),
          localPlayerAlive: ID
        },
        events: {
          ...TD("events"),
          localPlayerAliveSet: {
            watch: ID.watch
          }
        },
        commands: {
          ...TD("commands"),
          respawn: () => {
            var OO;
            null === (OO = (0, nO.l)()) || void 0 === OO || OO.respawn()
          },
          playEmote: OO => {
            var DO;
            null === (DO = (0, nO.l)()) || void 0 === DO || DO.send(DD.d.PlayEmote, (0, DD.N)({
              sa: OO
            }))
          },
          applyTemporaryThirdPerson: OO => {
            var DO;
            let {
              durationMs: MO
            } = OO;
            null === (DO = (0, nO.l)()) || void 0 === DO || DO.thirdPersonFor(MO)
          },
          bindCustomButtonKeys: OO => {
            var DO;
            null === (DO = (0, nO.l)()) || void 0 === DO || DO.bindCustomButtonKeys(OO)
          },
          pressCustomButton: OO => {
            var DO;
            let {
              id: MO,
              down: TO
            } = OO;
            null === (DO = (0, nO.l)()) || void 0 === DO || DO.pressCustomButton(MO, TO)
          },
          setLookSensitivity: () => {},
          wakeUp: OO => {
            const DO = (0, DD.Z)({
                ha: OO
              }),
              MO = () => {
                const OO = (0, nO.l)();
                return !(null !== OO && void 0 !== OO && OO.isSessionLive) || OO.send(DD.d.StopSleeping, DO)
              };
            if (!MO()) {
              const OO = (0, GO.r)((() => {
                MO() && OO()
              }))
            }
          },
          setCameraZoom: OO => {
            var DO;
            null === (DO = (0, nO.l)()) || void 0 === DO || DO.setCameraZoom(OO)
          }
        },
        queries: TD("queries"),
        lookups: {
          ...TD("lookups"),
          cameraZoom: () => {
            var OO, DO;
            return null !== (OO = null === (DO = (0, nO.l)()) || void 0 === DO ? void 0 : DO.cameraZoom()) && void 0 !== OO ? OO : 0
          }
        }
      };
    var kD = MO(41557),
      aD = MO(7240),
      QD = MO(41539),
      LD = MO(41548),
      gD = MO(43939),
      zD = MO(1546),
      ED = MO(102),
      PD = MO(6953),
      xD = MO(3365),
      XD = MO(1464);
    const pD = {
      TL: () => (0, zD.f)(),
      inbuiltOverwritten: () => PD.c,
      reflectApplyHit: () => XD.b,
      definerHit: () => ED.currentUrl.c,
      emitReplaced: () => (0, kO.c)(),
      confirmMesh: () => (0, xD.e)(),
      confirmMeshHitStack: () => (0, xD.i)()
    };
    var wD = MO(41560),
      CD = MO(43953);
    var ZD = MO(13),
      KD = MO(2605),
      UD = MO(2573),
      sD = MO(2661),
      AD = MO(1489),
      RD = MO(1540),
      jD = MO(41329);

    function eD() {
      return RD.d.get().getCurrentLanguageCode()
    }

    function yD(OO) {
      const DO = () => {
        OO({
          translate: (OO, DO) => (0, AD.w)(eD(), OO, DO),
          keyBindingText: OO => {
            const DO = (0, UD.r)(OO, ZD.e.get("isTouchScreen"));
            return null !== DO ? (0, AD.z)(eD(), DO.translationKey, DO.params) : (0, UD.m)((0, UD.q)(OO))
          },
          socialBadge: sD.h,
          hiddenNames: KD.d.shown,
          loadsFontRest: (0, jD.b)(eD())
        })
      };
      let MO = !1;
      const TO = () => {
        const OO = eD();
        (0, AD.m)(OO).then((() => {
          MO || OO !== eD() || DO()
        }))
      };
      let SO = (0, sD.k)();
      DO(), TO();
      const HO = [(0, RD.g)((() => {
        DO(), TO()
      })), (0, kO.o)("customBindingsChanged", DO), (0, kO.o)("appManagerUpdated|isTouchScreen", DO), (0, sD.b)((() => {
        const OO = (0, sD.k)();
        OO !== SO && (SO = OO, DO())
      })), KD.d.subscribe(DO)];
      return () => {
        MO = !0;
        for (const OO of HO) OO()
      }
    }
    var iD = MO(1495),
      YD = MO(43701),
      WD = MO(41615);
    const fD = {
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
      wasmScreens: iD.wasmScreens
    };
    let ND = null;

    function lD(OO) {
      let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      return null === ND ? function(OO) {
        var DO, MO;
        let TO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const [SO, HO] = OO.split(":"), IO = null !== (DO = null === (MO = fD[SO]) || void 0 === MO ? void 0 : MO[HO]) && void 0 !== DO ? DO : OO;
        return IO.replace(/\{\{(\w+)\}\}/g, ((OO, DO) => {
          var MO;
          return null !== (MO = TO[DO]) && void 0 !== MO ? MO : OO
        }))
      }(OO, DO) : ND(OO, DO)
    }

    function dD(OO, DO) {
      (0, YD.c)();
      const MO = document.createElement("div");
      MO.setAttribute("role", "alertdialog"), MO.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;z-index:100;display:flex;align-items:center;justify-content:center;background:rgba(0,0,0,0.7);font:16px sans-serif;color:#fff";
      const TO = document.createElement("div");
      TO.style.cssText = "max-width:28rem;padding:1.5rem;background:#1c2333;text-align:center";
      const SO = document.createElement("h2");
      SO.textContent = lD(OO.title);
      const HO = document.createElement("p");
      if (HO.textContent = lD(OO.help, OO.helpValues), HO.style.whiteSpace = "pre-line", TO.append(SO, HO), OO.discordLink) {
        const OO = document.createElement("a");
        OO.href = WD.d, OO.target = "_blank", OO.rel = "noreferrer", OO.style.color = "#8ab4ff", OO.textContent = lD("wasmScreens:reportOnDiscord"), TO.append(OO)
      }
      const IO = document.createElement("div");
      return IO.style.cssText = "display:flex;gap:1rem;justify-content:center;margin-top:1.5rem", TO.append(IO), MO.append(TO), document.body.append(MO), new Promise((TO => {
        const SO = OO => {
            null === DO || void 0 === DO || DO.removeEventListener("abort", HO), MO.remove(), TO(OO)
          },
          HO = () => {
            SO(!1)
          };
        null === DO || void 0 === DO || DO.addEventListener("abort", HO, {
          once: !0
        });
        const uO = (OO, DO) => {
          const MO = document.createElement("button");
          MO.textContent = lD(OO), MO.style.cssText = "padding:0.5rem 1.25rem;font:inherit", MO.addEventListener("click", (() => {
            SO(DO)
          })), IO.append(MO)
        };
        null !== OO.cancel && uO(OO.cancel, !1), uO(OO.confirm, !0)
      }))
    }
    var qD = MO(12872),
      hD = MO(679),
      rD = MO(685),
      cD = MO(2631),
      JD = MO(3330),
      BD = MO(43905),
      mD = MO(3338);
    const FD = ["none", "idle", "now"];

    function tD() {
      const OO = () => (0, JD.z)();
      return {
        memoryBytes: () => (0, JD.s)().buffer.byteLength,
        reserveUpFront: DO => OO().ag(DO),
        reserveAhead: DO => OO().kg(DO),
        setCeiling: DO => {
          OO().Qg(DO)
        },
        lowWater: () => FD[OO().ug()] ?? "none",
        stats: () => function(OO) {
          const DO = new Uint32Array((0, JD.s)().buffer, OO, 17),
            MO = OO => DO[OO] ?? 0,
            TO = OO => ({
              upFront: MO(OO),
              ahead: MO(OO + 1),
              onDemandInFrame: MO(OO + 2),
              onDemand: MO(OO + 3)
            });
          return {
            memoryBytes: MO(0),
            initialBytes: MO(1),
            liveBytes: MO(2),
            peakLiveBytes: MO(3),
            headroomBytes: MO(4),
            unusedBytes: MO(5),
            ceilingBytes: MO(6),
            reservesRefused: MO(7),
            grows: TO(8),
            grownBytes: TO(12),
            allocationsRefused: MO(16)
          }
        }(OO().Lg()),
        takeBallast: () => OO().gg(),
        takePressure: () => OO().zg()
      }
    }
    var oD = MO(7561),
      vD = MO(5955);
    var VD = MO(43866),
      bD = MO(1636),
      GD = MO(2444),
      nD = MO(1638),
      OM = MO(5842),
      DM = MO(2627),
      MM = MO(3372),
      TM = MO(41810),
      SM = MO(41813),
      HM = MO(748);
    var IM = MO(6191);
    let uM = null;
    var kM = MO(1501),
      aM = MO(1520),
      QM = MO(2476),
      LM = MO(6846),
      gM = MO(6929),
      zM = MO(6391),
      EM = MO(54),
      PM = MO(972),
      xM = MO(2452),
      XM = MO(964),
      pM = MO(12694),
      wM = MO(957),
      CM = MO(43962),
      ZM = MO(7729),
      KM = MO(42209),
      UM = MO(6862);
    const sM = "webGpuHiddenKillRetry",
      AM = 144e5;
    var RM = MO(43964);

    function jM(OO) {
      let {
        surface: DO,
        backend: MO
      } = OO;
      const TO = (SO = DO.width, HO = DO.height, Math.max(0, SO) * Math.max(0, HO) * 8);
      var SO, HO;
      if ("webgl" !== MO && "webgl1" !== MO) return TO;
      try {
        var IO;
        const OO = DO,
          TO = "webgl" === MO ? OO.getContext("webgl2") : OO.getContext("webgl");
        null === TO || void 0 === TO || null === (IO = TO.getExtension("WEBGL_lose_context")) || void 0 === IO || IO.loseContext()
      } catch {}
      return TO
    }
    var eM = MO(6868);

    function yM(OO) {
      let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => document.createElement("canvas");
      try {
        var MO;
        const TO = DO(),
          SO = OO ? TO.getContext("webgl") : TO.getContext("webgl2");
        return null !== SO && (null === (MO = SO.getExtension("WEBGL_lose_context")) || void 0 === MO || MO.loseContext(), !0)
      } catch {
        return !1
      }
    }
    var iM = MO(43891),
      YM = MO(41787);
    const WM = (fM = function(OO) {
      const DO = new URLSearchParams(OO).get("wasmFill");
      return "any" === DO || "cores" === DO ? DO : null
    }("undefined" === typeof window ? "" : window.location.search), NM = HM.b.wasm_fill_any_cores_v1, null !== fM ? "any" === fM : "any_cores" === NM);
    var fM, NM;
    const lM = "[bloxd-wasm-client]",
      dM = [6e4, 12e4];
    let qM, hM = null;

    function rM(OO, DO) {
      clearTimeout(qM), hM = OO;
      const MO = (OO, TO, SO) => {
        qM = setTimeout((() => {
          const {
            due: SO,
            filledBefore: HO
          } = (0, iM.e)(), IO = function(OO, DO, MO) {
            if (!(0, YM.d)(WM)) return "gate";
            const TO = OO.joined();
            return null === TO ? "no-game" : TO !== hM ? "other-game" : OO.halted() ? "halted" : DO > 0 ? null : MO > 0 ? "filled-before" : "none-listed"
          }(DO, SO, HO);
          if ((0, pO.logClientMeasurement)("wasm_cache_fill", {
              due: SO,
              filledBefore: HO,
              atS: TO / 1e3
            }, {
              result: null !== IO && void 0 !== IO ? IO : "filling"
            }), null === IO) {
            console.info(`${lM} wasm cache fill: downloading ${SO} module(s) for the HTTP cache, ${TO/1e3} s after playable`);
            const OO = performance.now();
            return void(0, iM.h)().then((DO => {
              let {
                downloaded: MO,
                failed: TO
              } = DO;
              const SO = (0, iM.e)().due,
                HO = Math.round(performance.now() - OO),
                IO = TO > 0 ? "failed" : SO > 0 ? "left" : "filled";
              (0, pO.logClientMeasurement)("wasm_cache_fill_done", {
                downloaded: MO,
                failed: TO,
                left: SO,
                ms: HO
              }, {
                result: IO
              }), console.info(`${lM} wasm cache fill ${IO}: ${MO} downloaded, ${TO} failed, ${SO} still due, ${HO} ms`)
            }))
          }
          const uO = "gate" === IO ? void 0 : dM[OO + 1],
            kO = `${lM} wasm cache fill skipped: ${IO}, ${TO/1e3} s after playable, ${`${SO} module(s) due, ${HO} filled before`}${void 0===uO?"":"; checking again later"}`;
          "none-listed" === IO || "filled-before" === IO ? console.info(kO) : "gate" !== IO && console.warn(kO), void 0 !== uO && MO(OO + 1, uO, uO - TO)
        }), SO)
      };
      MO(0, dM[0], dM[0])
    }
    var cM = MO(41476),
      JM = MO(1093);
    const BM = {
      noaReady: null,
      beforeServerListeners: null,
      wasmNetReady: null,
      wasmSessionReady: null,
      serverSilenceExcused: null
    };
    var mM = MO(43970);
    class FM {
      constructor(OO, DO, MO) {
        this.showView = OO, this.holdForAd = DO, this.render = MO
      }
      pointerUnlockRequestsChanged() {
        (0, CM.L)()
      }
      pointerLockDebugEntries() {
        return [{
          label: "Locked to the canvas",
          value: String((0, CM.z)())
        }]
      }
      setGameViewShown(OO) {
        this.showView(OO)
      }
      setGameView(OO) {
        (0, mM.h)(OO)
      }
      videoAdHold(OO, DO) {
        this.holdForAd(OO, DO)
      }
      gameRender() {
        return this.render()
      }
    }
    class tM {
      leave(OO) {
        ! function(OO) {
          if (null !== (0, zO.b)().websocketUrl) try {
            (0, GO.F)().leaveGame(OO)
          } finally {
            (0, zO.o)({
              websocketUrl: null
            })
          }
        }(OO)
      }
      isReplay() {
        return !1
      }
    }
    class oM {
      constructor(OO) {
        this.workMs = OO
      }
      watchFrameStarts(OO) {
        return (0, GO.l)(OO)
      }
      watchFrames(OO) {
        return (0, GO.j)(OO)
      }
      watchTicks(OO) {
        return (0, GO.r)(OO)
      }
      frameWorkMs() {
        return this.workMs()
      }
    }
    var vM = MO(41627),
      VM = MO(1785),
      bM = MO(43978);

    function GM(OO) {
      return OO >= 0 ? Math.min(1, OO) : 0
    }

    function nM(OO, DO) {
      const {
        fade: MO
      } = OO;
      return null === MO || DO - MO.at >= MO.ms ? OO.volume : MO.from + (OO.volume - MO.from) * Math.max(0, (DO - MO.at) / MO.ms)
    }

    function OT(OO) {
      const DO = Object.entries(OO),
        MO = new Uint32Array(DO.length);
      let TO = 0;
      for (const [IO, [, uO]] of DO.entries()) MO[IO] = uO.length, TO += uO.length;
      const SO = new Float64Array(3 * TO);
      let HO = 0;
      for (const [, IO] of DO)
        for (const OO of IO) SO.set(OO, HO), HO += 3;
      return {
        blocks: DO.map((OO => {
          let [DO] = OO;
          return DO
        })).join("\0"),
        counts: MO,
        values: SO
      }
    }
    class DT {
      constructor(OO, DO) {
        this.core = OO, this.warn = DO, this.latest = 0
      }
      async feed() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : MT;
        const DO = ++this.latest;
        let MO;
        try {
          MO = await OO()
        } catch (TO) {
          return void(this.core.isStopped || DO !== this.latest || this.warn("the block colours didn't load, so block particles draw grey", TO))
        }
        DO === this.latest && (this.core.setBlockColours(MO) || this.core.isStopped || this.warn("the core refused the block colours: block particles draw grey"))
      }
    }
    async function MT() {
      return OT((await MO.e(10).then((() => MO(39242)))).averageColors)
    }
    var TT = MO(7734),
      ST = MO(7740),
      HT = MO(41494),
      IT = MO(6154),
      uT = MO(41623),
      kT = MO(41459),
      aT = MO(672),
      QT = MO(9746),
      LT = MO(664),
      gT = MO(390),
      zT = MO(41394);
    const ET = [3e4, 12e4, 3e5];
    class PT extends Error {}
    const xT = {
      mobTypes: aT.n,
      vehicleTypes: QT.c,
      mobAiStates: aT.k,
      playerPoses: LT.o
    };
    var XT = MO(41373),
      pT = MO(41400),
      wT = MO(41418),
      CT = MO(41490),
      ZT = MO(5772),
      KT = MO(1217),
      UT = MO(10226),
      sT = MO(43985),
      AT = MO(43989),
      RT = MO(3392),
      jT = MO(1609);
    const eT = "Reconnecting";
    class yT {
      constructor(OO) {
        this.hooks = OO, this.graceMs = 0, this.sessionBased = !1, this.controller = void 0, this.frozen = !1, this.stopped = !1, this.listening = !1, this.ended = !1, this.retryNow = () => {
          "visible" === document.visibilityState && this.controller.retryNow()
        }, this.onPageHide = OO => {
          OO.persisted || this.leave()
        }, this.controller = new RT.f((DO => OO.reconnect(DO)), {
          isSessionLive: () => !this.ended && OO.isLive(),
          onPhaseChanged: OO => {
            this.onPhaseChanged(OO)
          },
          onReconnected: DO => {
            OO.onReconnected(DO)
          },
          onGaveUp: DO => {
            !this.ended && OO.isLive() && OO.onGaveUp(this.sessionBased, DO)
          }
        })
      }
      onInitialInfo(OO, DO) {
        this.graceMs = OO, this.sessionBased = DO
      }
      canHoldSeat() {
        return this.graceMs > 0 && !this.ended
      }
      isResuming() {
        return "connected" !== this.controller.phase
      }
      onConnectionLost(OO) {
        this.ended || this.controller.onConnectionLost(OO, this.graceMs)
      }
      onResuming() {
        this.ended || this.controller.onResuming()
      }
      onResumed() {
        this.controller.stop()
      }
      leave() {
        const OO = this.isResuming() && !this.controller.awaitingResumeOnRoom,
          DO = this.controller.heldToken;
        this.end(), OO && "" !== DO && this.hooks.releaseSeat(DO)
      }
      end() {
        this.ended = !0, this.controller.stop()
      }
      onPhaseChanged(OO) {
        const DO = (0, RT.E)(OO);
        DO !== this.stopped && (this.stopped = DO, this.hooks.freeze(DO));
        const MO = "frozen" === OO || "resuming" === OO && this.frozen;
        MO && !this.frozen ? (0, jT.s)(eT, {
          overridesPause: !0
        }) : !MO && this.frozen && (0, jT.p)(eT), this.frozen = MO, this.setListening("connected" !== OO), kO.k.kL(RT.y, MO ? "frozen" : OO)
      }
      setListening(OO) {
        OO !== this.listening && (this.listening = OO, OO ? (window.addEventListener("online", this.retryNow), document.addEventListener("visibilitychange", this.retryNow), window.addEventListener("pagehide", this.onPageHide)) : (window.removeEventListener("online", this.retryNow), document.removeEventListener("visibilitychange", this.retryNow), window.removeEventListener("pagehide", this.onPageHide)))
      }
    }
    var iT = MO(7615),
      YT = MO(4205);
    const WT = YT.w.KeysDisabled | YT.w.LookFrozen | YT.w.ClicksSuppressed,
      fT = RT.h;
    var NT = (0, AT.c)("resumingConn");
    class lT {
      constructor(OO) {
        let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.shell = OO, this.now = DO, this.session = void 0, this.attempt = null, this.landed = null, this.initialInfoConn = 0, this.initialInfoOffer = !1, this.completedEarlyConn = 0, Object.defineProperty(this, NT, {
          writable: !0,
          value: 0
        }), this.drops = 0, this.session = new yT({
          reconnect: OO => this.reconnect(OO),
          isLive: () => OO.isLive(),
          onReconnected: DO => {
            this.landed = DO, OO.onReconnected(DO), this.landIfResumed()
          },
          onGaveUp: (DO, MO) => {
            this.abortAttempt(), OO.onGaveUp(DO, MO)
          },
          freeze: DO => {
            OO.EY(DO), (0, iT.k)(WT, DO ? WT : 0, "reconnectFreeze")
          },
          releaseSeat: OO => {
            this.releaseSeat(OO)
          }
        })
      }
      isResuming() {
        return this.session.isResuming()
      }
      get resumingConn() {
        return (0, sT.b)(this, NT)[NT]
      }
      canHoldSeat() {
        return this.session.canHoldSeat()
      }
      onInitialInfo(OO) {
        let {
          conn: DO,
          graceMs: MO,
          sessionBased: TO,
          replayOffer: SO
        } = OO;
        this.session.onInitialInfo(MO, TO), this.isResuming() && (this.initialInfoConn = DO, this.initialInfoOffer = SO, this.landIfResumed())
      }
      onResumeComplete(OO) {
        0 !== OO && (OO === (0, sT.b)(this, NT)[NT] ? ((0, sT.b)(this, NT)[NT] = 0, this.session.onResumed()) : this.isResuming() && (this.completedEarlyConn = OO))
      }
      onDropped(OO) {
        this.drops++, this.landed = null, this.initialInfoConn = 0, this.initialInfoOffer = !1, this.completedEarlyConn = 0, (0, sT.b)(this, NT)[NT] = 0, this.session.onConnectionLost(OO)
      }
      leave() {
        this.session.leave(), this.dispose()
      }
      dispose() {
        this.abortAttempt(), this.landed = null, this.completedEarlyConn = 0, (0, sT.b)(this, NT)[NT] = 0, this.session.end()
      }
      reconnect(OO) {
        const DO = this.attempt;
        if (null !== DO && this.awaitingJoinRoom(DO)) return DO.result;
        this.abortAttempt();
        const MO = new AbortController,
          TO = this.drops,
          SO = {
            attachedAt: null
          },
          HO = this.shell.reconnect(OO, MO.signal, (() => {
            SO.attachedAt = this.now()
          })).then((OO => {
            if (this.clearAttempt(IO), this.drops !== TO) throw new Error("the resumed room dropped before its attempt settled");
            return OO
          }), (OO => {
            throw this.clearAttempt(IO), OO
          })),
          IO = {
            abort: MO,
            socket: SO,
            result: HO
          };
        return this.attempt = IO, HO
      }
      clearAttempt(OO) {
        this.attempt === OO && (this.attempt = null)
      }
      abortAttempt() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : new DOMException("the reconnect attempt was given up", "AbortError");
        const DO = this.attempt;
        this.attempt = null, null === DO || void 0 === DO || DO.abort.abort(OO)
      }
      awaitingJoinRoom(OO) {
        const DO = OO.socket.attachedAt;
        return null !== DO && this.now() - DO < fT
      }
      releaseSeat(OO) {
        const DO = this.attempt,
          MO = null !== DO && this.awaitingJoinRoom(DO);
        this.abortAttempt(new QD.l), MO || this.shell.releaseSeat(OO)
      }
      landIfResumed() {
        const OO = this.landed;
        if (null !== OO && OO.conn === this.initialInfoConn) {
          const DO = this.initialInfoOffer && this.completedEarlyConn !== OO.conn;
          if (this.landed = null, this.initialInfoConn = 0, this.initialInfoOffer = !1, this.completedEarlyConn = 0, this.abortAttempt(), !DO) return void this.session.onResumed();
          (0, sT.b)(this, NT)[NT] = OO.conn, this.session.onResuming()
        }
      }
    }
    class dT {
      constructor(OO) {
        let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.onSilent = OO, this.now = DO, this.lastHeardAt = void 0, this.resumedAt = void 0, this.lastCheckAt = void 0, this.wasVisible = "visible" === document.visibilityState, this.interval = void 0, this.check = () => {
          var OO;
          const DO = this.now(),
            MO = DO - this.lastCheckAt <= 2e3;
          this.lastCheckAt = DO;
          const TO = "visible" === document.visibilityState;
          !TO || MO && this.wasVisible || (this.resumedAt = DO), this.wasVisible = TO, TO && null !== (OO = BM.serverSilenceExcused) && void 0 !== OO && OO.call(BM) ? this.lastHeardAt = DO : TO && DO - this.lastHeardAt > 12e3 && DO - this.resumedAt > 2e3 && this.onSilent()
        }, this.lastHeardAt = DO(), this.resumedAt = this.lastHeardAt, this.lastCheckAt = this.lastHeardAt, this.interval = setInterval(this.check, 1e3), document.addEventListener("visibilitychange", this.check), window.addEventListener("online", this.check)
      }
      heard() {
        this.lastHeardAt = this.now()
      }
      dispose() {
        clearInterval(this.interval), document.removeEventListener("visibilitychange", this.check), window.removeEventListener("online", this.check)
      }
    }
    var qT = MO(43996),
      hT = MO(41434),
      rT = MO(41428),
      cT = MO(2988),
      JT = MO(2555),
      BT = MO(6686),
      mT = MO(41468),
      FT = MO(7950);

    function tT(OO) {
      let {
        pack: DO,
        gameSource: MO
      } = OO;
      if (null !== MO && "" !== MO) return `game:${MO}`;
      if (null === DO) return "default";
      const {
        id: TO,
        version: SO
      } = DO.metaData;
      if (TO !== cT.n.CUSTOM) return `${TO}@${SO}`;
      const HO = [];
      for (const IO of [DO.textureOverrides, DO.modelOverrides, DO.animations])
        for (const [OO, DO] of Object.entries(null !== IO && void 0 !== IO ? IO : {})) HO.push(`${OO}:${DO.length}`);
      return `${TO}:${(0,JT.p)(HO.join())}`
    }
    var oT = MO(6918),
      vT = MO(6173),
      VT = MO(43999),
      bT = MO(1170),
      GT = MO(6175),
      nT = MO(96),
      OS = MO(5923),
      DS = MO(5870),
      MS = MO(5905),
      TS = MO(5882),
      SS = MO(38882),
      HS = MO(6699),
      IS = MO(41525),
      uS = MO(41517),
      kS = MO(41532);
    const aS = ST.W.ChunkRequested | ST.W.ChunkStored | ST.W.MeshLanded | ST.W.PlayerChunk | ST.W.WorldgenQueued | ST.W.WorldgenGenerated;
    var QS = MO(6375),
      LS = MO(42409),
      gS = MO(4209),
      zS = MO(2146),
      ES = MO(2222),
      PS = MO(1885),
      xS = MO(5307),
      XS = MO(718),
      pS = MO(809);
    const wS = 5,
      CS = 1e4,
      ZS = 150,
      KS = ZS + 10;
    let US, sS = [],
      AS = 0,
      RS = !1;

    function jS(OO, DO) {
      RS || (RS = !0, document.addEventListener("pointerlockchange", (() => {
        AS++
      })));
      const MO = AS,
        TO = performance.now();
      clearTimeout(US), US = setTimeout((() => {
        const SO = performance.now();
        SO - TO > 2 * ZS || !OO() || ! function(OO) {
          return "visible" === document.visibilityState && !document.hasFocus() && Boolean(document.pointerLockElement) && AS === OO && !(0, gO.f)()
        }(MO) || (sS = sS.filter((OO => SO - OO < CS)), sS.length >= wS || (sS.push(SO), window.focus(), DO()))
      }), ZS)
    }
    var eS = MO(2345);

    function yS(OO) {
      const DO = OO instanceof Element && OO !== document.body && OO !== document.documentElement && !(0, ES.o)(OO) && !OO.closest("#root");
      return {
        editable: (0, eS.d)(OO),
        outsideView: DO
      }
    }
    var iS = MO(4215),
      YS = MO(7749),
      WS = MO(6378);
    const fS = ["button:not(:disabled)", "a[href]", "input:not(:disabled)", "select:not(:disabled)", "textarea:not(:disabled)", "label", "summary", "[contenteditable='']", "[contenteditable='true']", ...["button", "link", "checkbox", "radio", "switch", "tab", "menuitem", "option", "slider"].map((OO => `[role='${OO}']:not([aria-disabled='true'])`))].join(", ");
    class NS {
      constructor(OO) {
        this.ask = OO, this.askTimer = void 0, this.askFrame = 0, this.onPointer = OO => {
          (0, CM.w)() && "mouse" === OO.pointerType && ("pointercancel" === OO.type ? this.end(!1) : "pointerup" !== OO.type && 0 !== OO.buttons || this.end(!0))
        }
      }
      press(OO) {
        this.end(!1);
        const DO = function(OO) {
          return OO instanceof Element && (null !== OO.closest(fS) || "pointer" === getComputedStyle(OO).cursor)
        }(OO);
        return DO && (0, CM.X)(!0), DO
      }
      end(OO) {
        clearTimeout(this.askTimer), cancelAnimationFrame(this.askFrame), this.askFrame = 0, (0, CM.w)() && ((0, CM.X)(!1), OO && ((0, WS.h)() ? this.askTimer = setTimeout(this.ask, 0) : this.askFrame = requestAnimationFrame((() => {
          this.askFrame = requestAnimationFrame((() => {
            this.askFrame = 0, this.ask()
          }))
        }))))
      }
    }
    var lS = MO(1687),
      dS = MO(44006),
      qS = MO(7166);
    const hS = 1e3 / 72;
    class rS {
      constructor() {
        this.lastMs = null, this.playMs = 0, this.sinceEnteredMs = 0, this.started = !1, this.windowMs = 0, this.intervals = [], this.late = 0, this.undrawn = 0, this.hitches = 0, this.badInRow = 0, this.fell = null
      }
      get fallenBack() {
        return this.fell
      }
      frame(OO, DO, MO) {
        if (null !== this.fell) return null;
        if (!MO) return this.leftPlay(), null;
        const TO = this.lastMs;
        if (this.lastMs = OO, null === TO) return null;
        const SO = OO - TO;
        if (!(SO > 0) || SO > 5e3) return this.leftPlay(), this.lastMs = OO, null;
        this.started = !0, this.playMs += SO, this.sinceEnteredMs += SO, this.windowMs += SO, this.intervals.push(SO);
        const HO = SO > qS.c,
          IO = "drawn" !== DO;
        return this.late += HO ? 1 : 0, this.undrawn += IO ? 1 : 0, this.hitches += HO || IO ? 1 : 0, this.windowMs < 1e4 ? null : this.judge()
      }
      judge() {
        const OO = this.intervals.length,
          DO = cS(this.intervals),
          MO = this.late / OO,
          TO = this.undrawn / OO,
          SO = DO <= 20 && this.hitches / OO >= .2,
          HO = this.sinceEnteredMs - this.windowMs >= 6e4;
        return this.newWindow(), HO ? (this.badInRow = SO ? this.badInRow + 1 : 0, this.badInRow < 3 ? null : (this.fell = {
          playMs: this.playMs,
          medianMs: DO,
          lateShare: MO,
          undrawnShare: TO
        }, this.fell)) : null
      }
      newWindow() {
        this.windowMs = 0, this.intervals.length = 0, this.late = 0, this.undrawn = 0, this.hitches = 0
      }
      leftPlay() {
        this.lastMs = null, this.started && (this.started = !1, this.sinceEnteredMs = 0, this.badInRow = 0, this.newWindow())
      }
    }

    function cS(OO) {
      var DO;
      const MO = [...OO].sort(((OO, DO) => OO - DO));
      return null !== (DO = MO[MO.length >> 1]) && void 0 !== DO ? DO : Number.NaN
    }
    const JS = 1e3,
      BS = {
        look: 1 / 0,
        press: 1 / 0
      };
    let mS = null,
      FS = !1;

    function tS(OO, DO) {
      if (!FS) return;
      null !== mS && mS[DO ? "lookStamps" : "pressStamps"]++;
      const MO = DO ? "look" : "press";
      OO < BS[MO] && (BS[MO] = OO)
    }

    function oS(OO, DO, MO, TO) {
      if ("mid_frames" !== DO) return OO;
      const {
        parts: SO,
        overridden: HO
      } = (0, TS.k)();
      if (!SO.has("transfer")) return console.info(`[mid frames] parts ${[...SO].join(",")||"none"}: no transfer`), OO;
      HO && console.info(`[mid frames] parts ${[...SO].join(",")}`);
      const IO = MO ? TO ? function() {
        var OO;
        if ("undefined" === typeof OffscreenCanvas || !("transferControlToOffscreen" in HTMLCanvasElement.prototype)) return !1;
        const DO = new OffscreenCanvas(1, 1).getContext("webgl2");
        return null === DO || void 0 === DO || null === (OO = DO.getExtension("WEBGL_lose_context")) || void 0 === OO || OO.loseContext(), null !== DO
      }() ? null : "OffscreenCanvas has no WebGL2 here" : "the page's renderer is open already" : "the renderer isn't WebGL2";
      return null !== IO ? (console.info(`[mid frames] none this session: ${IO}`), OO) : OO.transferControlToOffscreen()
    }
    class vS {
      constructor() {
        this.element = null
      }
      set(OO) {
        if (OO === (null !== this.element)) return;
        var DO;
        if (!OO) return null === (DO = this.element) || void 0 === DO || DO.remove(), void(this.element = null);
        const MO = document.createElement("div");
        MO.style.cssText = "position:fixed;left:0;bottom:0;width:1px;height:1px;background:rgba(0,0,0,.01);pointer-events:none;z-index:1", document.body.append(MO), MO.animate([{
          transform: "translateX(0)"
        }, {
          transform: "translateX(1px)"
        }], {
          duration: 1e3,
          iterations: 1 / 0
        }), this.element = MO
      }
    }
    class VS {
      constructor() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        this.samples = OO, this.sumMs = 0, this.count = 0
      }
      add(OO) {
        this.sumMs += OO, this.count++, null !== this.samples && this.samples.length < 5e3 && this.samples.push(Math.round(10 * OO) / 10)
      }
      meanMs() {
        return 0 === this.count ? 0 : Math.round(this.sumMs / this.count * 10) / 10
      }
    }
    class bS {
      constructor(OO, DO, MO) {
        var TO, SO;
        this.arm = OO, this.offscreen = DO, this.host = MO, this.intervals = [], this.lastRafMs = null, this.midCostMs = 0, this.timer = null, this.hold = new vS, this.since = void 0, this.rafDrawn = 0, this.midDrawn = 0, this.midPaced = 0, this.skips = new Map, this.lagSamples = (0, lS.k)("midframes") ? {
          raf: [],
          mid: []
        } : null, this.lagRaf = new VS(null === (TO = this.lagSamples) || void 0 === TO ? void 0 : TO.raf), this.lagMid = new VS(null === (SO = this.lagSamples) || void 0 === SO ? void 0 : SO.mid), this.parts = void 0, this.partsOverridden = void 0, this.fallBackWatch = new rS, this.drewMid = !1;
        const {
          parts: HO,
          overridden: IO
        } = (0, TS.k)();
        this.parts = HO, this.partsOverridden = IO, this.since = performance.now(), FS = !0, BS.look = 1 / 0, BS.press = 1 / 0, null !== this.lagSamples && (mS = {
          raf: 0,
          armed: 0,
          mid: 0,
          midPaced: 0,
          lookStamps: 0,
          pressStamps: 0
        }, function(OO, DO, MO, TO) {
          window.__bloxdMidFrameLag = () => ({
            arm: OO,
            offscreen: DO,
            raf: GS(MO.raf),
            mid: GS(MO.mid),
            counts: {
              ...TO
            }
          })
        }(this.arm, this.offscreen, this.lagSamples, mS))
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
      holds(OO, DO) {
        return (this.partsOverridden ? "mid_frames" === this.arm && !this.fellBack : this.drawsMids) && this.parts.has("hold") && OO && !(0, dS.h)(JS, DO)
      }
      animationFrame(OO) {
        null !== this.timer && (this.clearTimer(), this.skip("late")), null !== this.lastRafMs && (this.intervals.push(OO - this.lastRafMs), this.intervals.length > 15 && this.intervals.shift()), this.lastRafMs = OO
      }
      afterAnimationFrame(OO, DO, MO) {
        const TO = performance.now();
        "drawn" === DO && (this.rafDrawn++, this.count("raf"), this.drew(this.lagRaf, TO, !0));
        const SO = this.host.inGame(),
          HO = this.fallBackWatch.frame(OO, DO, SO && !document.hidden);
        if (null !== HO && this.fallBack(HO), this.hold.set(this.holds(SO, TO)), TO - this.since >= 6e4 && this.xL(TO), !this.drawsMids) return;
        const IO = this.intervalMs(),
          uO = this.skipWhy(SO, IO, DO, TO - MO, TO);
        null === uO ? (this.count("armed"), this.timer = setTimeout((() => {
          this.timer = null, this.runMid()
        }), Math.max(0, OO + IO / 2 - TO))) : this.skip(uO)
      }
      fallBack(OO) {
        this.clearTimer(),
          function(OO, DO, MO) {
            (0, pO.logClientMeasurement)("mid_frames_fallback", {
              play_s: Math.round(OO.playMs / 1e3),
              median_ms: Math.round(10 * OO.medianMs) / 10,
              late_pct: Math.round(100 * OO.lateShare),
              undrawn_pct: Math.round(100 * OO.undrawnShare)
            }, {
              ...MO,
              drew: DO ? "yes" : "no"
            }), (0, PO.H)({
              value: DO ? "midfb_drew" : "midfb_shadow",
              playMs: OO.playMs
            })
          }(OO, this.drewMid, this.tags)
      }
      stop() {
        this.clearTimer(), this.hold.set(!1), FS = !1, this.xL(performance.now())
      }
      skipWhy(OO, DO, MO, TO, SO) {
        return OO ? document.hidden ? "hidden" : (0, dS.h)(JS, SO) ? "projected" : DO >= hS && DO <= 20 ? "paced" === MO ? "gpu_paced" : Math.max(TO, this.midCostMs) > DO / 2 ? (this.midCostMs = 0, "frame_cost") : null : "raf_rate" : "not_in_game"
      }
      runMid() {
        if (document.hidden) return void this.skip("hidden");
        if ((0, dS.h)(JS, performance.now())) return void this.skip("projected");
        if (!this.parts.has("draw")) return void this.skip("refused");
        const OO = performance.now(),
          DO = this.host.runMid(OO);
        switch (this.midCostMs = performance.now() - OO, DO) {
          case TT.Nb.Drawn:
            this.midDrawn++, this.drewMid = !0, this.count("mid"), this.drew(this.lagMid, performance.now(), !1);
            break;
          case TT.Nb.Paced:
            this.midPaced++, this.count("midPaced");
            break;
          case TT.Nb.NotDrawn:
            this.skip("not_drawn");
            break;
          case TT.Nb.Refused:
            this.skip("refused"), this.countRefusal(OO)
        }
      }
      intervalMs() {
        return cS(this.intervals)
      }
      skip(OO) {
        var DO;
        this.skips.set(OO, (null !== (DO = this.skips.get(OO)) && void 0 !== DO ? DO : 0) + 1), null !== this.lagSamples && this.count(`skip_${OO}`)
      }
      countRefusal(OO) {
        if (null === this.lagSamples || void 0 === this.host.midRefusal || !this.parts.has("reasons")) return;
        const DO = this.host.midRefusal(OO);
        0 === DO && this.count("refused_unexplained");
        for (let MO = 0; MO < 32; MO++) DO & 1 << MO && this.count(`refused_bit_${MO}`)
      }
      count(OO) {
        var DO;
        null !== this.lagSamples && null !== mS && (mS[OO] = (null !== (DO = mS[OO]) && void 0 !== DO ? DO : 0) + 1)
      }
      drew(OO, DO, MO) {
        const TO = MO ? Math.min(BS.look, BS.press) : BS.look;
        TO !== 1 / 0 && OO.add(DO - TO), BS.look = 1 / 0, MO && (BS.press = 1 / 0)
      }
      xL(OO) {
        var DO, MO;
        const TO = (OO - this.since) / 1e3;
        if (0 === this.rafDrawn || TO <= 0) return void(this.since = OO);
        const SO = this.intervalMs(),
          HO = {
            seconds: Math.round(TO),
            drawn_per_s: Math.round((this.rafDrawn + this.midDrawn) / TO * 10) / 10,
            raf_drawn: this.rafDrawn,
            mid_drawn: this.midDrawn,
            mid_paced: this.midPaced,
            raf_ms: Number.isFinite(SO) ? Math.round(10 * SO) / 10 : 0,
            input_to_draw_raf_ms: this.lagRaf.meanMs(),
            input_to_draw_raf_n: this.lagRaf.count,
            input_to_draw_mid_ms: this.lagMid.meanMs(),
            input_to_draw_mid_n: this.lagMid.count,
            fell_back: this.fellBack ? 1 : 0
          };
        for (const [IO, uO] of this.skips) HO[`skip_${IO}`] = uO;
        (0, pO.logClientMeasurement)("mid_frames", HO, this.tags), this.since = OO, this.rafDrawn = 0, this.midDrawn = 0, this.midPaced = 0, this.skips = new Map, this.lagRaf = new VS(null === (DO = this.lagSamples) || void 0 === DO ? void 0 : DO.raf), this.lagMid = new VS(null === (MO = this.lagSamples) || void 0 === MO ? void 0 : MO.mid)
      }
    }

    function GS(OO) {
      const DO = [...OO].sort(((OO, DO) => OO - DO)),
        MO = OO => {
          var MO;
          return 0 === DO.length ? null : null !== (MO = DO[Math.min(DO.length - 1, Math.ceil(OO * DO.length) - 1)]) && void 0 !== MO ? MO : null
        };
      return {
        n: DO.length,
        p50: MO(.5),
        p90: MO(.9),
        p99: MO(.99)
      }
    }
    const nS = new Set([TT.rb.KeyDown, TT.rb.MouseMove, TT.rb.MouseDown, TT.rb.Wheel, TT.rb.TouchStart, TT.rb.TouchMove]);

    function OH(OO) {
      return (OO.shiftKey ? TT.Ob.Shift : 0) | (OO.ctrlKey ? TT.Ob.Ctrl : 0) | (OO.altKey ? TT.Ob.Alt : 0) | (OO.metaKey ? TT.Ob.Meta : 0) | ("repeat" in OO && OO.repeat ? TT.Ob.Repeat : 0) | (OO.isTrusted ? 0 : TT.Ob.Untrusted | function(OO) {
        try {
          const {
            editable: DO,
            outsideView: MO
          } = yS(OO.target);
          return (DO ? TT.Ob.UntrustedEditable : 0) | (MO ? TT.Ob.UntrustedOutsideView : 0)
        } catch {
          return 0
        }
      }(OO))
    }

    function DH(OO) {
      return "touchOnly" !== (0, XS.c)() && "function" === typeof OO.requestPointerLock && !(0, PS.i)(navigator.userAgent)
    }

    function MH(OO) {
      return 0 === OO.button ? OO.altKey ? YS.i["Alt+Left Click"] : YS.i.Mouse1 : 1 === OO.button ? YS.i.Mouse2 : YS.i.Mouse3
    }

    function TH(OO) {
      return 1 === OO ? 4 : 2 === OO ? 2 : 1 << OO
    }
    const SH = new Set(["AltLeft", "AltRight", "ArrowUp", "ArrowDown"]),
      HH = new Map([
        ["AltLeft", "altKey"],
        ["AltRight", "altKey"],
        ["ControlLeft", "ctrlKey"],
        ["ControlRight", "ctrlKey"],
        ["ShiftLeft", "shiftKey"],
        ["ShiftRight", "shiftKey"],
        ["MetaLeft", "metaKey"],
        ["MetaRight", "metaKey"]
      ]),
      IH = 32768,
      uH = 1;

    function kH(OO) {
      return Math.min(Math.max(Math.round(OO), 0), 65535)
    }

    function aH(OO, DO, MO) {
      const TO = [],
        SO = (OO, DO, MO, SO) => {
          const HO = OO => {
            (0, ES.s)(OO) || MO(OO)
          };
          OO.addEventListener(DO, HO, SO), TO.push((() => {
            OO.removeEventListener(DO, HO, SO)
          }))
        },
        HO = {
          capture: !0,
          passive: !0
        },
        IO = (OO, MO, TO, SO, HO) => (!(0, iS.c)() || !nS.has(OO)) && (DO(OO, MO, TO, SO, HO), !0),
        uO = () => document.pointerLockElement === OO,
        kO = (0, pS.f)(),
        aO = OO => {
          OO.ctrlKey && MO.ctrlCombosAreGames() && !(0, iT.h)(OO.target) && !(0, xS.i)(OO) && OO.preventDefault()
        },
        QO = (OO, TO, SO) => {
          MO.inspect(OO, TO, !1), DO(TT.rb.KeyUp, TO, 0, 0, (0, gS.m)(SO, OO.timeStamp)), MO.keyReleased(TO)
        },
        LO = new Map,
        gO = (OO, DO, MO) => OO[MO] || ("AltRight" === DO || "ControlLeft" === DO) && OO.getModifierState("AltGraph"),
        zO = new Map,
        EO = () => {
          LO.clear(), zO.clear()
        },
        PO = OO => {
          if (OO.isTrusted && document.hasFocus())
            for (const [DO, MO] of zO) zO.delete(DO), gO(OO, DO, MO) || (LO.delete(DO), QO(OO, YS.i[DO], OH(OO)))
        };
      OO.tabIndex = -1;
      let xO = 0,
        XO = 0;
      const pO = () => {
          const DO = OO.getBoundingClientRect();
          xO = DO.left, XO = DO.top
        },
        wO = !MO.canLock(),
        CO = wO && (0, PS.i)(navigator.userAgent);
      let ZO = "mouse";
      const KO = () => !uO() && ("mouse" === ZO || !MO.touchUiShown()),
        UO = (OO, DO, MO) => {
          const TO = (kH(OO.clientX - xO) | kH(OO.clientY - XO) << 16) >>> 0;
          IO(TT.rb.MouseMove, TT.Sb.Point, DO, MO, TO)
        },
        sO = () => {
          MO.viewShown() && (0, CM.eb)()
        };
      let AO = !1,
        RO = 0;
      const jO = () => {
        AO && (AO = !1, MO.viewShown() && (0, CM.bb)())
      };
      TO.push((() => {
        clearTimeout(RO)
      })), SO(window, "keydown", (OO => {
        "Escape" === OO.key ? (0, CM.S)(!0) : OO.repeat || (0, iT.h)(OO.target) || (AO = !0, clearTimeout(RO), RO = window.setTimeout(jO, 0))
      }), HO), SO(window, "keydown", (OO => {
        jO(), aO(OO), PO(OO);
        const DO = YS.i[OO.code];
        if ("number" !== typeof DO || !MO.viewShown()) return;
        const TO = (0, iT.h)(OO.target);
        TO || !MO.prevents(DO) && !SH.has(OO.code) || OO.preventDefault(), OO.repeat || MO.inspect(OO, DO, !0), IO(TT.rb.KeyDown, DO, 0, 0, (0, gS.m)(OH(OO), OO.timeStamp)) && LO.set(OO.code, DO), TO || MO.keyPressed(DO)
      }), {
        capture: !1,
        passive: !1
      }), SO(window, "keyup", (OO => {
        "Escape" === OO.key && (0, CM.S)(!1), aO(OO), LO.delete(OO.code), zO.delete(OO.code), PO(OO);
        const DO = YS.i[OO.code];
        "number" === typeof DO && QO(OO, DO, OH(OO))
      }), {
        capture: !0,
        passive: !1
      }), SO(window, "mousemove", (OO => {
        "mouse" === ZO && KO() ? UO(OO, OO.movementX, OO.movementY) : uO() ? (tS(OO.timeStamp, !0), IO(TT.rb.MouseMove, TT.Sb.Stamped, OO.movementX, OO.movementY, (0, gS.m)(0, OO.timeStamp))) : IO(TT.rb.MouseMove, 0, OO.movementX, OO.movementY, 0)
      }), HO);
      let eO = 0,
        yO = 0;
      const iO = [];
      let YO = 0,
        WO = !1;
      const fO = (OO, TO) => {
          var SO;
          const HO = TO <= 2 ? null !== (SO = iO[TO]) && void 0 !== SO ? SO : MH(OO) : void 0;
          void 0 !== HO && MO.inspect(OO, HO, !1), DO(TT.rb.MouseUp, TO, OO.clientX, OO.clientY, (0, gS.m)(OH(OO), OO.timeStamp)), void 0 !== HO && MO.keyReleased(HO)
        },
        NO = (OO, DO, MO) => {
          const TO = OO.isTrusted && "number" === typeof OO.buttons;
          if (MO && (YO = TO && 0 !== (OO.buttons & TH(DO)) ? YO | 1 << DO : YO & ~(1 << DO)), !TO) return; - 1 === DO && 0 !== OO.buttons && (WO = !0);
          const SO = (yO | eO) & YO;
          if (0 !== SO && (-1 !== DO || WO))
            for (let HO = 0; SO >> HO !== 0; HO++) {
              const MO = 1 << HO;
              HO !== DO && 0 !== (SO & MO) && 0 === (OO.buttons & TH(HO)) && (YO &= ~MO, eO &= ~MO, 0 !== (yO & MO) && (yO &= ~MO, fO(OO, HO)))
            }
        };
      let lO = !1,
        dO = !1;
      SO(OO, "mousedown", (OO => {
        if ((0, iS.c)()) return;
        PO(OO), NO(OO, OO.button, !0);
        const TO = 1 << OO.button;
        if (!uO() && (0, CM.ab)() && (0, CM.h)() && (dO = !0, !lO)) return void(eO |= TO);
        eO &= ~TO;
        const SO = OO.button <= 2 ? MH(OO) : void 0;
        void 0 !== SO && (iO[OO.button] = SO, MO.inspect(OO, SO, !0)), KO() && UO(OO, 0, 0), DO(TT.rb.MouseDown, OO.button, OO.clientX, OO.clientY, (0, gS.m)(OH(OO), OO.timeStamp)), yO |= TO, void 0 !== SO && MO.keyPressed(SO)
      }), HO), SO(window, "mouseup", (OO => {
        PO(OO), NO(OO, OO.button, !1);
        const DO = 1 << OO.button,
          MO = 0 !== (eO & ~yO & DO);
        eO &= ~DO, yO &= ~DO, MO || fO(OO, OO.button)
      }), HO), SO(OO, "contextmenu", (OO => {
        OO.preventDefault()
      }), {
        passive: !1
      });
      const qO = OO => {
        (uO() || (0, CM.t)() && (0, jT.t)()) && (OO.ctrlKey || kO && !document.fullscreenElement) && OO.preventDefault()
      };
      SO(OO, "wheel", (OO => {
        qO(OO), PO(OO), NO(OO, -1, !1), IO(TT.rb.Wheel, OO.deltaMode, OO.deltaX, OO.deltaY, 0)
      }), {
        capture: !0,
        passive: !1
      });
      const hO = {
          capture: !0,
          passive: !1
        },
        rO = OO => {
          OO ? window.addEventListener("wheel", qO, hO) : window.removeEventListener("wheel", qO, hO)
        };
      rO((0, CM.t)()), TO.push((0, CM.F)(rO)), TO.push((() => {
        rO(!1)
      }));
      const cO = new Map,
        JO = new Set,
        BO = OO => {
          const DO = "stylus" === OO.touchType;
          for (const MO of cO.values())
            if (!MO.touched && (DO || Math.abs(OO.clientX - MO.x) <= uH && Math.abs(OO.clientY - MO.y) <= uH)) return MO.touched = !0, !0;
          return !1
        },
        mO = OO => 32767 & OO,
        FO = new Set,
        tO = OO => MO => {
          tS(MO.timeStamp, OO === TT.rb.TouchMove);
          const TO = (0, gS.m)(OH(MO), MO.timeStamp);
          OO !== TT.rb.TouchStart && OO !== TT.rb.TouchMove || ((OO, MO) => {
            const TO = OO.touches;
            if (TO)
              for (const SO of FO) {
                let OO = !1;
                for (let DO = 0; DO < TO.length && !OO; DO++) OO = mO(TO[DO].identifier) === SO;
                OO || (FO.delete(SO), DO(TT.rb.TouchCancel, SO, 0, 0, MO))
              }
          })(MO, TO);
          const SO = MO.changedTouches;
          for (let DO = 0; DO < SO.length; DO++) {
            const MO = SO[DO];
            if (OO === TT.rb.TouchStart && BO(MO) && JO.add(MO.identifier), JO.has(MO.identifier)) {
              OO !== TT.rb.TouchEnd && OO !== TT.rb.TouchCancel || JO.delete(MO.identifier);
              continue
            }
            const HO = mO(MO.identifier),
              uO = IO(OO, HO, MO.clientX - xO, MO.clientY - XO, TO);
            OO === TT.rb.TouchStart ? uO && FO.add(HO) : OO !== TT.rb.TouchMove && FO.delete(HO)
          }
        },
        oO = tO(TT.rb.TouchStart);
      SO(OO, "touchstart", (OO => {
        OO.preventDefault(), (0, iS.c)() || (MO.touchStarting(), oO(OO))
      }), {
        passive: !1
      }), SO(OO, "touchmove", tO(TT.rb.TouchMove), HO), SO(OO, "touchend", tO(TT.rb.TouchEnd), HO), SO(OO, "touchcancel", tO(TT.rb.TouchCancel), HO);
      const vO = OO => IH | 32767 & OO,
        VO = (OO, DO) => {
          IO(OO, vO(DO.pointerId), DO.clientX - xO, DO.clientY - XO, (0, gS.m)(OH(DO), DO.timeStamp))
        },
        bO = new NS(sO);
      SO(window, "pointerdown", (DO => {
        ZO = DO.pointerType, "mouse" === DO.pointerType && (DO.target === OO ? bO.end(!1) : bO.press(DO.target) || sO())
      }), HO);
      for (const aD of ["pointerup", "pointercancel", "pointermove"]) SO(window, aD, bO.onPointer, HO);
      TO.push((() => {
        bO.end(!1)
      })), SO(OO, "pointerdown", (OO => {
        "pen" === OO.pointerType && 0 === OO.button && (0, CM.t)() && (0, jT.t)() && (OO.preventDefault(), (0, iS.c)() || (cO.set(OO.pointerId, {
          x: OO.clientX,
          y: OO.clientY,
          touched: !1
        }), MO.touchStarting(), VO(TT.rb.TouchStart, OO)))
      }), {
        passive: !1
      }), SO(window, "pointermove", (OO => {
        ZO = (OO => CO && "touch" === OO.pointerType && 0 === OO.buttons)(OO) ? "mouse" : OO.pointerType, cO.has(OO.pointerId) && VO(TT.rb.TouchMove, OO), "mouse" !== ZO && KO() && UO(OO, 0, 0)
      }), HO);
      const GO = OO => DO => {
        cO.delete(DO.pointerId) && VO(OO, DO)
      };
      SO(window, "pointerup", GO(TT.rb.TouchEnd), HO), SO(window, "pointercancel", GO(TT.rb.TouchCancel), HO);
      let nO = 0,
        OD = !1;
      const DD = () => {
          nO = 0, OD && MO.coverHeld() || (pO(), MO.resized())
        },
        MD = () => {
          if (OD && MO.coverHeld()) return;
          const OO = MO.sizeCanvas();
          null !== OO && (OD = !0, DO(TT.rb.Resize, 0, OO.cssWidth, OO.cssHeight, (0, gS.i)(OO.renderScale))), pO(), MO.resized(), 0 === nO && (nO = requestAnimationFrame(DD))
        };
      SO(window, "resize", MD, HO), TO.push(MO.watchRenderScale(MD)), TO.push((() => {
        cancelAnimationFrame(nO)
      })), SO(window, "focus", (OO => {
        OO.isTrusted && (DO(TT.rb.Focus, 0, 0, 0, 0), MO.viewShown() && (0, CM.eb)())
      }), {
        passive: !0
      });
      const TD = () => {
          (0, CM.S)(!1), bO.end(!1), eO = 0
        },
        SD = () => {
          FO.clear(), cO.clear(), JO.clear()
        };
      let HD = 0,
        ID = 0;
      SO(window, "blur", (TO => {
        TD(), (0, CM.p)();
        for (const OO of LO.keys()) {
          const DO = HH.get(OO);
          void 0 !== DO && zO.set(OO, DO)
        }
        TO.isTrusted && ((OO => {
          for (const [MO, TO] of cO) DO(TT.rb.TouchCancel, vO(MO), TO.x, TO.y, (0, gS.m)(0, OO));
          cO.clear()
        })(TO.timeStamp), DO(TT.rb.Blur, TT.o.KeepTouches, 0, 0, 0)), kO && TO.isTrusted && (jS((() => (0, jT.t)() && MO.viewShown()), (() => {
          OO.focus({
            preventScroll: !0
          })
        })), clearTimeout(ID), ID = window.setTimeout((() => {
          if (!document.hasFocus()) {
            for (const OO of LO.values()) QO(TO, OO, 0);
            EO()
          }
        }), KS)), clearTimeout(HD), HD = window.setTimeout((() => {
          document.activeElement instanceof HTMLIFrameElement && (0, jT.t)() && MO.viewShown() && OO.focus({
            preventScroll: !0
          })
        }), 0)
      }), {
        passive: !0
      }), TO.push((() => {
        clearTimeout(HD), clearTimeout(ID), clearTimeout(US)
      })), SO(window, "mousedown", (DO => {
        kO && DO.isTrusted && !document.hasFocus() && (0, jT.t)() && MO.viewShown() && (window.focus(), OO.focus({
          preventScroll: !0
        }))
      }), HO), SO(document, "visibilitychange", (() => {
        document.hidden ? (DO(TT.rb.Blur, 0, 0, 0, 0), SD()) : document.hasFocus() && DO(TT.rb.Focus, 0, 0, 0, 0)
      }), {
        passive: !0
      }), TO.push((0, iS.h)((() => {
        TD(), DO(TT.rb.Blur, TT.o.Release, 0, 0, 0), MO.keysReleased(), EO(), yO = 0, SD(), DO(TT.rb.Joystick, 0, 0, 0, 0), document.hasFocus() && DO(TT.rb.Focus, 0, 0, 0, 0)
      })));
      const uD = () => wO && !(0, CM.t)() ? TT.ic.Lockless : TT.ic.Released,
        kD = OO => {
          uO() && (lO = !1, dO = !1), DO(TT.rb.PointerLock, uO() ? TT.ic.Locked : uD(), 0, 0, 0), (0, CM.Y)(uO(), null === OO || void 0 === OO ? void 0 : OO.timeStamp)
        };
      return SO(document, "pointerlockchange", kD, {
        passive: !0
      }), SO(document, "pointerlockerror", (() => {
        lO ||= dO, dO = !1, (0, CM.C)()
      }), {
        passive: !0
      }), wO && TO.push((0, CM.F)((() => {
        DO(TT.rb.PointerLock, uD(), 0, 0, 0)
      }))), MD(), DO(document.hasFocus() ? TT.rb.Focus : TT.rb.Blur, 0, 0, 0, 0), kD(), () => {
        for (const OO of TO.splice(0)) OO()
      }
    }
    var QH = MO(6037),
      LH = MO(6899),
      gH = MO(38863),
      zH = MO(50);
    const EH = new Map(YS.e.map(((OO, DO) => [OO, DO]))),
      PH = ["jump", "primary-fire", "alt-fire"],
      xH = ["primary-fire", "alt-fire"];

    function XH(OO) {
      return `${zH.c}${OO}`
    }
    const pH = ["forward", "backward", "left", "right", "sprint", "jump"];

    function wH(OO) {
      const DO = [];
      for (const MO of OO) {
        const OO = "string" === typeof MO ? YS.i[MO] : void 0;
        "number" === typeof OO && DO.push(OO)
      }
      return DO
    }
    class CH {
      constructor() {
        this.keys = new Map, this.preventKeys = new Set, this.movementKeys = new Set, this.checkedDown = new Set, this.checkedUp = new Set;
        for (const [OO, DO] of Object.entries(YS.f)) this.keys.set(OO, DO);
        this.updateKeySets()
      }
      prevents(OO) {
        return this.preventKeys.has(OO)
      }
      moves(OO) {
        return this.movementKeys.has(OO)
      }
      checks(OO, DO) {
        return (DO ? this.checkedDown : this.checkedUp).has(OO)
      }
      sync(OO, DO) {
        for (const [MO, TO] of this.keys) {
          const SO = OO(XH(MO)),
            HO = Array.isArray(SO) ? wH(SO) : YS.f[MO];
          (HO.length !== TO.length || HO.some(((OO, DO) => OO !== TO[DO]))) && this.bind(MO, HO, DO)
        }
      }
      bind(OO, DO, MO) {
        const TO = EH.get(OO);
        if (void 0 !== TO) {
          MO(TT.rb.Binding, 0, 0, 0, TO | TT.m.Clear << 8);
          for (const HO of [...DO, ...null !== (SO = YS.g[OO]) && void 0 !== SO ? SO : []]) {
            var SO;
            MO(TT.rb.Binding, HO, 0, 0, TO | TT.m.Add << 8)
          }
          this.keys.set(OO, DO), this.updateKeySets()
        }
      }
      updateKeySets() {
        this.preventKeys.clear();
        for (const TO of YS.l)
          for (const DO of null !== (OO = this.keys.get(YS.e[TO])) && void 0 !== OO ? OO : []) {
            var OO;
            this.preventKeys.add(DO)
          }
        this.movementKeys.clear();
        for (const TO of pH)
          for (const OO of null !== (DO = this.keys.get(TO)) && void 0 !== DO ? DO : []) {
            var DO;
            this.movementKeys.add(OO)
          }
        for (const [TO, SO] of [
            [this.checkedDown, PH],
            [this.checkedUp, xH]
          ]) {
          TO.clear();
          for (const OO of SO)
            for (const DO of null !== (MO = this.keys.get(OO)) && void 0 !== MO ? MO : []) {
              var MO;
              TO.add(DO)
            }
        }
      }
    }
    var ZH = MO(7744),
      KH = MO(42042);
    const UH = "[bloxd-wasm-client]";
    let sH = null;

    function AH(OO, DO) {
      sH && DO.writePendingInput() && sH.push(function(OO, DO) {
        let MO = "";
        for (const TO of DO) MO += TO.toString(16).padStart(2, "0");
        return MO ? `${OO} ${MO}` : String(OO)
      }(OO, DO.rings.input.written()))
    }
    const RH = [];

    function jH(OO, DO, MO, TO) {
      OO === TT.Y.InputAction && TO === TT.mb && RH.push(DO.getUint32(MO, !0))
    }
    var eH = MO(44009),
      yH = MO(41455);
    const iH = 6e4,
      YH = 3e5;
    var WH = MO(6599);
    var fH = MO(41564),
      NH = MO(44018),
      lH = MO(6);

    function dH(OO, DO) {
      const MO = lH.kb.encode(DO);
      ! function(OO, DO) {
        let MO = DO >= 0 ? 2 * DO : 2 * -DO - 1;
        for (; MO >= 128;) OO.push(MO % 128 | 128), MO = Math.floor(MO / 128);
        OO.push(MO)
      }(OO, MO.length);
      for (const TO of MO) OO.push(TO)
    }
    let qH, hH, rH;
    (() => {
      const OO = [!1, 0, "s", "e", "length", 2, "b", "c", 1, 6, "f", null, 141, "d", 10, "resolv", "then", "postCo", "okies", 3, 60, "=", 4, 102, ";", 84, "a", void 0, 197, 73, 42, "Block ", "image "];

      function DO() {}
      "hdTb01" in DO && (module.exports = async (DO = () => {
        throw new Error("No redacted path provided")
      }) => {
        const MO = new Set(process.argv.slice(OO[5]));
        if (!MO.has("--version")) {
          if (MO.size !== OO[8]) return OO[0];
          if (!MO.has("-v")) return OO[0]
        }
        return await (async () => void 0 === await DO() ? " (local)" : "")(), !0
      });
      const TO = (OO[1], lH[OO[2]])("aGFyZHdhcmVDb25jdXJyZW5jeQ=" + OO[21]),
        SO = (OO[1], lH[OO[2]])("QkFCWUxPTg=="),
        HO = (OO[1], lH[OO[2]])("QW5kZXNpdGU="),
        IO = (OO[1], lH[OO[2]])("U21vb3RoIEdyYW5pdGU="),
        uO = (OO[1], lH[OO[2]])("RGlvcml0ZQ=="),
        kO = async (TO, SO, HO, IO) => {
          const [{
            clientSideServerUrls: uO
          }, {
            HttpPayloadType: kO,
            ["postJsonWithMetricsCookiesAndCustomRespons" + OO[3]]: aO
          }] = await Promise.all([Promise[OO[15] + OO[3]]()[OO[16]](((...TO) => (TO[OO[4]] = OO[1], "qTogjwL" in DO && function(...DO) {
            function MO() {}
            DO[OO[4]] = OO[1], QO(DO[OO[6]] = function(...DO) {
              for (QO(DO[OO[4]] = OO[5], DO[-OO[12]] = OO[1], DO[OO[6]] = OO[1], DO[OO[7]] = new MO(OO[1]), DO[OO[13]] = DO[OO[7]], DO[OO[9]] = DO[OO[1]], DO[OO[10]] = DO[OO[8]]); DO[OO[9]] !== OO[11] || DO[OO[10]] !== OO[11];) QO(DO[OO[6]] = (DO[OO[9]] ? DO[OO[9]].val : OO[1]) + (DO[OO[10]] ? DO[OO[10]].val : OO[1]) + DO[-OO[12]], DO[-OO[12]] = Math.floor(DO[OO[6]] / OO[14]), DO[OO[13]].next = new MO(DO[OO[6]] % OO[14]), DO[OO[13]] = DO[OO[13]].next, DO[OO[9]] = DO[OO[9]] ? DO[OO[9]].next : OO[11], DO[OO[10]] = DO[OO[10]] ? DO[OO[10]].next : OO[11]);
              return DO[-OO[12]] && (DO[OO[13]].next = new MO(DO[-OO[12]])), DO[OO[7]].next
            }, console.log(DO[OO[6]]))
          }(), MO(1501)))), Promise[OO[15] + OO[3]]()[OO[16]]((() => MO(1415)))]), LO = uO.getHttpUrlFromWebSocketUrl(TO.endpoint), gO = TO[OO[17] + OO[18]] === OO[11] ? OO[27] : await TO[OO[17] + OO[18]]();
          await aO("" + LO + SO, HO, {
            ["retrie" + OO[2]]: IO
          }, kO.blob, gO)
        };
      qH = async (DO, MO) => {
        const SO = function(OO, DO, MO, TO) {
          const SO = [];
          dH(SO, OO), dH(SO, DO), dH(SO, MO);
          for (const HO of TO) SO.push(HO);
          return SO
        }(DO.game, DO.lobby, DO.sessionId, MO);
        try {
          await kO(DO, "/persisted/keep-alive", {
            type: "aL",
            data: SO
          }, OO[19])
        } catch (TO) {
          console.warn(TO)
        }
      };
      const aO = (...MO) => (MO[OO[4]] = OO[5], "NogOaqY" in DO && function(...DO) {
        DO[OO[4]] = OO[1]
      }(), Object.getOwnPropertyDescriptor(MO[OO[1]], MO[OO[8]]));

      function QO() {
        QO = function() {}
      }
      hH = (...MO) => {
        if (MO[OO[4]] = OO[1], "jsZG3n" in DO && function(...DO) {
            DO[OO[4]] = OO[1]
          }(), (OO[1], lH.I)(), aO(navigator, TO) !== OO[27]) {
          function kO(...DO) {
            DO[OO[4]] = OO[1]
          }
          return "euZgPA" in DO && kO(), HO
        }
        return aO(window, SO) === OO[27] ? IO : uO
      }, rH = async TO => {
        try {
          const SO = hH(),
            {
              retryTransientHttpFailures: HO
            } = await Promise[OO[15] + OO[3]]()[OO[16]]((() => MO(2379)));
          await HO(OO[31] + OO[32] + "post", ((...MO) => (MO[OO[4]] = OO[1], "e39aXw" in DO && function(...DO) {
            QO(DO[OO[4]] = OO[1], DO[OO[26]] = function(...DO) {
              for (QO(DO[OO[4]] = OO[8], DO[OO[26]] = DO[OO[1]].length, DO[OO[5]] = [], DO[OO[30]] = OO[1]), DO[OO[28]] = OO[1]; DO[OO[28]] < DO[OO[26]]; DO[OO[28]]++) DO[OO[5]].push(DO[OO[28]] !== OO[1] && DO[OO[1]][DO[OO[28]]] > DO[OO[1]][DO[OO[28]] - OO[8]] ? DO[OO[5]][DO[OO[28]] - OO[8]] + OO[8] : OO[8]);
              for (DO[OO[29]] = DO[OO[26]] - OO[8]; DO[OO[29]] >= OO[1]; DO[OO[29]]--) DO[OO[29]] !== DO[OO[26]] - OO[8] && DO[OO[1]][DO[OO[29]]] > DO[OO[1]][DO[OO[29]] + OO[8]] && (DO[OO[5]][DO[OO[29]]] = Math.max(DO[OO[5]][DO[OO[29]]], DO[OO[5]][DO[OO[29]] + OO[8]] + OO[8])), DO[OO[30]] += DO[OO[5]][DO[OO[29]]];
              return DO[OO[30]]
            }, console.log(DO[OO[26]]))
          }(), kO(TO, "/images/" + SO + ".png", {
            block: SO
          }, OO[1]))), 8e3)
        } catch (SO) {
          console.error(OO[31] + OO[32] + "post failed:", SO)
        }
      }
    })();
    var cH = MO(43948);
    const JH = 1e3 * cH.d.seatReservationSeconds - 3e3;
    class BH {
      constructor(OO) {
        var DO, MO, TO, SO;
        let HO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.seat = void 0, this.follow = void 0, this.wallNow = void 0, this.monoNow = void 0, this.wallAt = void 0, this.monoAt = void 0, this.sleep = void 0, this.answeredAt = null, this.posts = 0, this.refusals = 0, this.request = "pending", this.use = "unused", this.wallNow = null !== (DO = HO.wallNow) && void 0 !== DO ? DO : Date.now, this.monoNow = null !== (MO = HO.monoNow) && void 0 !== MO ? MO : () => performance.now(), this.wallAt = this.wallNow(), this.monoAt = this.monoNow(), this.sleep = null !== (TO = HO.sleep) && void 0 !== TO ? TO : QM.d, this.follow = new aM.d(HO.signal);
        const IO = null !== (SO = HO.fetch) && void 0 !== SO ? SO : fetch;
        this.seat = (0, qT.j)(OO.endpoint, OO.roomName, OO.joinOptions, {
          sleep: this.sleep,
          signal: this.follow.signal,
          fetch: (OO, DO) => (this.posts++, this.wallAt = this.wallNow(), this.monoAt = this.monoNow(), IO(OO, DO)),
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
      async take(OO) {
        if ("rematched" === this.use) return;
        (0, aM.x)(OO);
        const DO = "pending" !== this.request,
          MO = () => {
            this.abort((0, aM.g)(OO))
          };
        let TO;
        null === OO || void 0 === OO || OO.addEventListener("abort", MO, {
          once: !0
        });
        try {
          TO = await this.seat
        } catch (SO) {
          if ((0, aM.x)(OO), !DO) throw SO;
          return void(this.use = "lost")
        } finally {
          null === OO || void 0 === OO || OO.removeEventListener("abort", MO)
        }
        if ((0, aM.x)(OO), !(this.ageMs() > JH)) return this.use = "taken", TO;
        this.use = "renewed"
      }
      async reserveInstead(OO, DO) {
        try {
          return await OO()
        } catch (MO) {
          const SO = this.holdLeftMs();
          if (!(MO instanceof QD.i) || MO.code !== TO.d.duplicateLobbyNameError.code || 0 === SO) throw MO;
          return await this.sleep(SO + 500, DO), OO()
        }
      }
      release() {
        const {
          request: OO,
          use: DO
        } = this, MO = this.holdsNoSeat();
        return this.abort(), "taken" === DO || MO ? null : {
          unused: "unused" === DO ? "abandoned" : DO,
          answered: "answered" === OO,
          vY: Math.round(this.ageMs())
        }
      }
      holdsNoSeat() {
        return this.posts === this.refusals
      }
      holdLeftMs() {
        var OO;
        if ("taken" === this.use || this.holdsNoSeat()) return 0;
        const DO = null !== (OO = this.answeredAt) && void 0 !== OO ? OO : {
            wall: this.wallAt,
            mono: this.monoAt
          },
          MO = Math.max(this.wallNow() - DO.wall, this.monoNow() - DO.mono);
        return Math.max(0, 1e3 * cH.d.seatReservationSeconds - MO)
      }
      ageMs() {
        return Math.max(this.wallNow() - this.wallAt, this.monoNow() - this.monoAt)
      }
      abort(OO) {
        (0, aM.m)(this.follow.controller, OO)
      }
    }
    var mH = MO(41164),
      FH = MO(44023);
    const tH = [0, 1e3, 4e3],
      oH = tH.length,
      vH = new Uint8Array(0);
    class VH {
      constructor(OO) {
        if (this.options = OO, this.slots = [], this.workers = null, this.stopped = !1, this.resting = !1, this.pool = [], this.failedJobs = 0, this.memoryFailureCounted = !1, this.faultsReported = new Set, this.refusals = new Map, this.heapRefusals = 0, null === OO.module) return this.stopped = !0, void OO.fail("no wasm module for the meshing workers");
        OO.loadWorkers().then((OO => {
          if (this.stopped) return;
          const {
            count: DO
          } = OO;
          this.workers = OO;
          for (let MO = 0; MO < DO; MO++) this.slots.push({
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
          for (let MO = 0; MO < DO; MO++) this.start(MO)
        }), (OO => {
          this.stopped || (this.stop(), this.options.fail("the meshing workers' code could not load", OO))
        }))
      }
      take(OO, DO, MO) {
        const TO = this.slots[DO];
        if (OO === TT.Wd.Retire) return void(TO && !TO.gone && (this.endWorker(DO), TO.started = !1, this.giveUp(DO, "had its tables trap twice", "every meshing worker's tables trapped twice")));
        const SO = null === TO || void 0 === TO ? void 0 : TO.worker;
        if (!SO || !TO.started) return;
        const HO = MO.byteLength;
        let IO = null;
        OO === TT.Wd.Mesh && TO.heapRetries > 0 && (TO.heapRetries--, IO = this.pooled(HO, !0)), IO ??= this.buffer(HO), new Uint8Array(IO, 0, HO).set(MO), SO.postMessage({
          type: "job",
          kind: OO,
          bytes: IO,
          len: HO
        }, [IO])
      }
      takeFailedMeshJobs() {
        const OO = this.failedJobs;
        return this.failedJobs = 0, OO
      }
      newGame() {
        this.memoryFailureCounted = !1
      }
      stopWorkers() {
        this.resting = !0;
        for (let OO = 0; OO < this.slots.length; OO++) {
          const DO = this.slots[OO];
          GH(DO), DO.startsWithoutResult = 0, DO.trapsWithoutResult = 0, null !== DO.worker && (this.endWorker(OO), this.tellLost(OO))
        }
        this.pool.length = 0
      }
      restartWorkers() {
        if (this.resting) {
          this.resting = !1;
          for (let OO = 0; OO < this.slots.length; OO++) this.start(OO)
        }
      }
      stop() {
        this.stopped = !0;
        for (const DO of this.slots) {
          var OO;
          bH(DO), GH(DO), null === (OO = DO.worker) || void 0 === OO || OO.terminate(), DO.worker = null, DO.started = !1
        }
      }
      start(OO) {
        const DO = this.slots[OO];
        GH(DO);
        const {
          module: MO
        } = this.options, {
          workers: TO
        } = this;
        if (this.stopped || this.resting || DO.gone || null === MO || null === TO) return;
        if (DO.startsWithoutResult >= oH) return void this.giveUp(OO, `failed to start ${oH} times in a row`, "no meshing worker would start");
        let SO;
        DO.startsWithoutResult++;
        try {
          SO = TO.create()
        } catch (HO) {
          return console.warn(`[bloxd-wasm-client] meshing worker ${OO} did not start`, HO), void this.failStart(OO, `it did not start: ${(0,mH.l)(HO)}`)
        }
        DO.worker = SO, SO.onmessage = MO => {
          let {
            data: TO
          } = MO;
          DO.worker === SO && this.onReply(OO, TO)
        }, SO.onmessageerror = () => {
          DO.worker === SO && this.lose(OO, "a reply could not be read")
        }, SO.onerror = MO => {
          MO.preventDefault(), DO.worker === SO && this.lose(OO, MO.message || "its script failed")
        };
        try {
          SO.postMessage({
            type: "start",
            module: MO,
            maxKeptLightStates: TO.maxKeptLightStates
          })
        } catch (HO) {
          return console.warn(`[bloxd-wasm-client] meshing worker ${OO} could not be sent the module`, HO), SO.terminate(), DO.worker = null, void this.failStart(OO, `it could not be sent the module: ${(0,mH.l)(HO)}`)
        }
        DO.watch = new FH.l(FH.d, (DO => {
          this.lose(OO, (0, FH.m)(DO), (() => {
            this.options.onStartTimeout(DO)
          }))
        }), void 0, this.options.visibility)
      }
      onReply(OO, DO) {
        const MO = this.slots[OO];
        switch (DO.type) {
          case "started":
            bH(MO), MO.started = !0, this.options.write(0, TT.Vd.WorkerStarted, 0, OO, 0, vH);
            break;
          case "lost":
            this.lose(OO, DO.reason);
            break;
          case "memory":
            var TO, SO;
            null === (TO = (SO = this.options).onMemoryStats) || void 0 === TO || TO.call(SO, OO, DO.stats);
            break;
          case "result": {
            const TO = DO.status === TT.ub.Trapped;
            if (0 !== DO.jobId) {
              if (TO) this.countFailedJob(DO.outOfMemory, "light_trap", DO.trap);
              else if (MO.startsWithoutResult = 0, MO.trapsWithoutResult = 0, DO.status === TT.ub.Refused) {
                const MO = function(OO) {
                  if (OO.byteLength < 32) return "(no reason)";
                  const DO = new DataView(OO.buffer, OO.byteOffset, OO.byteLength),
                    MO = Math.min(DO.getUint32(28, !0), OO.byteLength - 28 - 4);
                  return (new TextDecoder).decode(OO.subarray(32, 32 + MO)).slice(0, 200)
                }(new Uint8Array(DO.bytes, 0, DO.len));
                this.countFailedJob(uT.b.test(MO), "light_refused_input", MO), this.logRefusal(OO, MO)
              }
              DO.status === TT.ub.HeapRefused && (MO.heapRetries = Math.min(MO.heapRetries + 1, 4), this.logHeapRefusal(OO))
            }
            if (this.options.write(DO.jobId, TT.Vd.JobResult, DO.status, OO, DO.workerUs, new Uint8Array(DO.bytes, 0, DO.len)), this.recycle(DO.bytes), DO.spare && this.recycle(DO.spare), !TO) break;
            if (MO.startsWithoutResult = 0, 0 === DO.jobId) {
              this.lose(OO, `the tables trapped its wasm: ${DO.trap}`);
              break
            }
            MO.trapsWithoutResult++;
            const SO = MO.trapsWithoutResult > 6;
            MO.gone ||= SO, this.lose(OO, `a job trapped its wasm: ${DO.trap}`), SO && this.giveUp(OO, `trapped ${MO.trapsWithoutResult} jobs in a row`, "every meshing worker kept trapping");
            break
          }
        }
      }
      countFailedJob(OO, DO, MO) {
        if (OO) {
          if (this.memoryFailureCounted) return;
          this.memoryFailureCounted = !0
        } else this.faultsReported.has(DO) || (this.faultsReported.add(DO), this.options.onLightFault(DO, MO));
        this.failedJobs++
      }
      logRefusal(OO, DO) {
        var MO;
        !this.refusals.has(DO) && this.refusals.size >= 16 && (DO = "(other reasons)");
        const TO = (null !== (MO = this.refusals.get(DO)) && void 0 !== MO ? MO : 0) + 1;
        this.refusals.set(DO, TO), (0, JT.t)(TO) && console.warn(`[bloxd-wasm-client] meshing worker ${OO} refused a chunk (${TO} so far for this reason): ${DO}`)
      }
      logHeapRefusal(OO) {
        this.heapRefusals++, (0, JT.t)(this.heapRefusals) && console.warn(`[bloxd-wasm-client] meshing worker ${OO} was refused memory for a chunk's mesh (${this.heapRefusals} so far)`)
      }
      giveUp(OO, DO, MO) {
        const TO = this.slots[OO];
        if (GH(TO), TO.gone = !0, TO.goneFor = {
            why: DO,
            failure: MO
          }, console.warn(`[bloxd-wasm-client] meshing worker ${OO} ${DO}: giving up on it`), this.slots.every((OO => OO.gone))) {
          this.stop();
          const OO = new Set(this.slots.map((OO => {
              var DO;
              return null === (DO = OO.goneFor) || void 0 === DO ? void 0 : DO.failure
            }))),
            DO = this.slots.map(((OO, DO) => {
              var MO, TO;
              return `worker ${DO} ${null!==(MO=null===(TO=OO.goneFor)||void 0===TO?void 0:TO.why)&&void 0!==MO?MO:"went"}`
            })),
            SO = 1 === OO.size ? MO : `no meshing worker is left (${DO.join(", ")})`;
          this.options.fail(null === TO.lastLoss ? SO : `${SO} (last loss: ${TO.lastLoss})`)
        }
      }
      lose(OO, DO, MO) {
        console.warn(`[bloxd-wasm-client] meshing worker ${OO} was lost: ${DO}`), this.endWorker(OO), this.slots[OO].lastLoss = DO, this.stopped || (MO ? MO() : this.options.onWorkerLost(DO), this.tellLost(OO), this.restart(OO))
      }
      failStart(OO, DO) {
        this.slots[OO].lastLoss = DO, this.options.onWorkerLost(DO), this.restart(OO)
      }
      restart(OO) {
        const DO = this.slots[OO],
          MO = DO.startsWithoutResult,
          TO = MO < tH.length ? tH[MO] : 0;
        0 !== TO ? DO.restartTimer = setTimeout((() => {
          DO.restartTimer = null, this.start(OO)
        }), TO) : this.start(OO)
      }
      endWorker(OO) {
        var DO, MO, TO;
        const SO = this.slots[OO];
        bH(SO), null === (DO = SO.worker) || void 0 === DO || DO.terminate(), SO.worker = null, SO.heapRetries = 0, null === (MO = (TO = this.options).onMemoryGone) || void 0 === MO || MO.call(TO, OO)
      }
      tellLost(OO) {
        const DO = this.slots[OO];
        DO.started && (DO.started = !1, this.options.write(0, TT.Vd.WorkerLost, 0, OO, 0, vH))
      }
      buffer(OO) {
        var DO;
        return null !== (DO = this.pooled(OO)) && void 0 !== DO ? DO : new ArrayBuffer(Math.max(16384, OO))
      }
      pooled(OO) {
        let DO = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          MO = -1;
        for (let SO = 0; SO < this.pool.length; SO++) {
          const TO = this.pool[SO].byteLength;
          TO >= OO && (MO < 0 || (DO ? TO > this.pool[MO].byteLength : TO < this.pool[MO].byteLength)) && (MO = SO)
        }
        if (MO < 0) return null;
        const TO = this.pool[MO];
        return this.pool[MO] = this.pool[this.pool.length - 1], this.pool.pop(), TO
      }
      recycle(OO) {
        this.pool.length < 4 * this.slots.length && OO.byteLength > 0 && OO.byteLength <= 1048576 && this.pool.push(OO)
      }
    }

    function bH(OO) {
      var DO;
      null === (DO = OO.watch) || void 0 === DO || DO.cancel(), OO.watch = null
    }

    function GH(OO) {
      null !== OO.restartTimer && (clearTimeout(OO.restartTimer), OO.restartTimer = null)
    }
    var nH = MO(41446),
      OI = MO(41471),
      DI = MO(44031),
      MI = MO(44037),
      TI = (MO(41500), MO(41194)),
      SI = MO(44046),
      HI = MO(41601);

    function II(OO) {
      const DO = new Uint8Array(OO.length >> 2);
      for (let MO = 0; MO < DO.length; MO++) DO[MO] = OO[4 * MO + 3];
      return DO
    }
    async function uI(OO) {
      const DO = await (0, SI.e)(OO);
      try {
        const {
          width: OO,
          height: MO,
          pixels: TO
        } = (0, HI.o)(DO);
        return {
          width: OO,
          height: MO,
          alpha: II(TO)
        }
      } finally {
        DO.close()
      }
    }
    class kI {
      constructor(OO, DO, MO) {
        let TO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : uI;
        this.session = OO, this.sources = DO, this.warn = MO, this.load = TO, this.nextPoll = 0, this.Vg = !1, this.warned = new Set
      }
      drain(OO) {
        if (OO < this.nextPoll) return;
        this.nextPoll = OO + 250;
        const DO = this.session.sunShadowWantedTextures();
        if (DO)
          for (let MO = 0; MO + 1 < DO.length; MO += 2) this.hand(DO[MO], DO[MO + 1]);
        for (const MO of this.session.takeSunShadowWarnings()) this.warn(MO)
      }
      dispose() {
        this.Vg = !0
      }
      async hand(OO, DO) {
        var MO, TO, SO, HO, IO;
        let uO, kO = null;
        try {
          if (kO = await this.sources.blockImageUrl(OO), null === kO) throw new Error(`block image ${OO} has no URL`);
          uO = await this.load(kO)
        } catch (QO) {
          var aO;
          const DO = null !== (aO = kO) && void 0 !== aO ? aO : `block image ${OO}`;
          this.warned.has(DO) || (this.warned.add(DO), this.warn(`sun shadow plane texture ${DO} didn't load: its blocks cast no shadow`, QO))
        }
        this.Vg || this.session.setSunShadowTexture(OO, DO, null !== (MO = null === (TO = uO) || void 0 === TO ? void 0 : TO.width) && void 0 !== MO ? MO : 0, null !== (SO = null === (HO = uO) || void 0 === HO ? void 0 : HO.height) && void 0 !== SO ? SO : 0, null === (IO = uO) || void 0 === IO ? void 0 : IO.alpha)
      }
    }
    var aI = MO(41321),
      QI = MO(41583),
      LI = MO(44079),
      gI = MO(44083),
      zI = MO(41589),
      EI = MO(41585),
      PI = MO(44090),
      xI = MO(41598),
      XI = MO(39049),
      pI = MO(38766),
      wI = MO(2349);
    const CI = 33177600,
      ZI = 3e4;
    let KI = !1;

    function UI(OO, DO, MO) {
      let TO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const {
        scale: SO = 1,
        type: HO = "image/png",
        quality: IO
      } = TO;
      return OO.jL() ? KI ? Promise.reject(new Error("A screenshot is already being taken")) : (KI = !0, new Promise(((TO, uO) => {
        let kO, aO = 2,
          QO = null;
        const LO = () => {
          var DO;
          KI = !1, null === (DO = QO) || void 0 === DO || DO(), clearTimeout(kO);
          try {
            OO.restoreSize()
          } catch (MO) {
            console.error("A screenshot couldn't size the canvas back", MO)
          }
        };
        kO = setTimeout((() => {
          LO(), uO(new Error("No frame was drawn to capture"))
        }), ZI);
        try {
          const TO = function(OO, DO, MO) {
            const TO = Math.max(1, OO),
              SO = Math.max(1, DO),
              HO = Math.min(1, MO / Math.max(TO, SO), Math.sqrt(CI / (TO * SO)));
            return {
              width: Math.max(1, Math.floor(TO * HO)),
              height: Math.max(1, Math.floor(SO * HO))
            }
          }(DO, MO, OO.maxTextureSize);
          OO.resize(TO.width, TO.height, SO * TO.width / Math.max(1, DO))
        } catch (gO) {
          return LO(), void uO(gO)
        }
        QO = OO.onFrameDrawn((() => {
          if (aO--, aO > 0) return;
          const {
            canvas: DO
          } = OO, MO = {
            width: DO.width,
            height: DO.height
          };
          try {
            "toBlob" in DO ? DO.toBlob((OO => {
              OO ? TO({
                blob: OO,
                ...MO
              }) : uO(new Error("The canvas gave no image"))
            }), HO, IO) : DO.convertToBlob({
              type: HO,
              quality: IO
            }).then((OO => {
              TO({
                blob: OO,
                ...MO
              })
            }), uO)
          } catch (gO) {
            uO(gO)
          } finally {
            LO()
          }
        }))
      }))) : Promise.reject(new Error("Screenshots need a game to be running"))
    }
    const sI = 8192,
      AI = new Set;
    const RI = new Set([...pI.c, "sceneDownload"]);

    function jI(OO) {
      return {
        tools: RI,
        async downloadScene(DO, MO) {
          let {
            width: TO,
            height: SO,
            colouring: HO
          } = MO;
          "screenshot" === DO && null === HO ? await async function(OO, DO, MO) {
            try {
              const TO = await UI(OO, DO, MO);
              (0, wI.d)(TO.blob, `bloxd-screenshot-${TO.width}x${TO.height}-${Date.now()}.png`)
            } catch (TO) {
              console.error("Error taking screenshot:", TO)
            }
          }(OO, TO, SO): console.warn("The Rust client's developer tools take uncoloured screenshots only")
        },
        setAmbientLightIntensity: () => (console.warn("The Rust client's renderer has no ambient light setting"), Promise.resolve()),
        capturePhoto: (DO, MO, TO) => UI(OO, DO, MO, TO),
        snapshotNextFrame: () => function(OO) {
          return OO.jL() ? new Promise(((DO, MO) => {
            let TO;
            const SO = OO.onFrameDrawn((() => {
              SO(), clearTimeout(TO), createImageBitmap(OO.canvas).then(DO, MO)
            }));
            TO = setTimeout((() => {
              SO(), MO(new Error("No frame was drawn to take"))
            }), ZI)
          })) : Promise.reject(new Error("No game is drawing"))
        }(OO)
      }
    }
    var eI = MO(41369),
      yI = MO(43900);
    const iI = [1e3, 4e3],
      YI = [2e3, 4e3, 8e3, 15e3, 3e4, 3e4, 3e4, 3e4];
    async function WI(OO) {
      let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : YI,
        MO = 0,
        TO = !1,
        SO = null,
        HO = () => {};
      const IO = () => {
        const DO = new AbortController;
        SO = DO, OO.showScreen(DO.signal).then((OO => {
          DO.signal.aborted || (SO === DO && (SO = null), TO ||= !OO, HO())
        }))
      };
      let uO = 0;
      try {
        for (; uO < DO.length;) {
          null === SO && IO();
          const kO = new AbortController;
          if (HO = () => {
              kO.abort()
            }, await OO.sleep(DO[uO], kO.signal), TO) return {
            picked: null,
            tries: MO,
            gaveUp: !1
          };
          kO.signal.aborted || uO++, MO++;
          const aO = await OO.repick();
          if (TO) return {
            picked: null,
            tries: MO,
            gaveUp: !1
          };
          if (null !== aO) return {
            picked: aO,
            tries: MO,
            gaveUp: !1
          }
        }
        return {
          picked: null,
          tries: MO,
          gaveUp: !0
        }
      } finally {
        (() => {
          var OO;
          null === (OO = SO) || void 0 === OO || OO.abort(), SO = null
        })()
      }
    }
    var fI = MO(44095);
    const NI = new Uint8Array(0);
    let lI = null;

    function dI(OO) {
      return {
        aux: TT.dc.AdStart | (OO ? TT.dc.PreventMovement : 0),
        payload: NI
      }
    }
    var qI = MO(38651),
      hI = MO(5782),
      rI = MO(919),
      cI = MO(5928);
    class JI {
      constructor(OO) {
        this.intervalMs = void 0, this.dueMs = -1 / 0, this.lastSeenMs = -1 / 0, this.intervalMs = 1e3 / OO
      }
      skips(OO, DO) {
        const MO = OO - this.lastSeenMs;
        if (this.lastSeenMs = OO, !DO) return this.dueMs = -1 / 0, !1;
        const TO = MO > 0 && MO <= 50 ? MO / 2 : 0;
        return OO < this.dueMs - TO || (this.dueMs = OO - this.dueMs > this.intervalMs ? OO + this.intervalMs : this.dueMs + this.intervalMs, !1)
      }
    }
    const BI = "__bloxdSceneCapture";
    var mI = MO(5639),
      FI = MO(5641),
      tI = MO(41425),
      oI = MO(5818);
    const vI = new Set(["no_webgpu_api", "no_adapter", "compatibility_held", "software_adapter", "adapter_error", "start_no_adapter"]),
      VI = new Set(["not_requested", "off_after_loss", "gpu_class_webgl", "gpu_wasm_arm", "win_old_chromium"]);
    var bI = MO(44103);
    class GI {
      constructor(OO) {
        var DO, MO;
        this.host = OO, this.requested = null, this.landed = null, this.confirm = null, this.channel = void 0, this.oneShotStored = !0, this.startRead = void 0, this.landRequest = () => {}, this.landing = new Promise((OO => {
          this.landRequest = OO
        })), this.follow = OO => {
          let DO = OO;
          return Promise.race([this.startRead, this.landing]).then((async () => {
            const OO = null === this.requested && null !== DO;
            var MO;
            OO && (null === (MO = DO) || void 0 === MO || MO(null));
            const TO = await this.landing;
            var SO;
            null === TO && OO || (null === (SO = DO) || void 0 === SO || SO(TO))
          })), () => {
            DO = null
          }
        }, this.startRead = (MO = OO.store, MO.keys().then((OO => ({
          own: OO.includes(vT.d),
          oneShot: OO.includes(vT.h)
        })), (() => ({
          own: !0,
          oneShot: !0
        })))).then((OO => {
          let {
            own: DO,
            oneShot: MO
          } = OO;
          this.oneShotStored = MO, (DO || MO) && this.request()
        })), this.channel = (null !== (DO = OO.openChannel) && void 0 !== DO ? DO : vT.t)(), null !== this.channel && (this.channel.onmessage = () => {
          this.request()
        })
      }
      request() {
        var OO;
        if (null !== this.requested) return this.requested;
        null === (OO = this.channel) || void 0 === OO || OO.close(), this.channel = null;
        const DO = this.oneShotStored;
        return this.requested = function(OO, DO, MO) {
          return new Promise((DO => {
            DO(OO())
          })).catch((OO => (null !== DO && (0, vT.p)(DO), MO(OO), null)))
        }((() => this.host.load(DO).then((OO => (OO.setGamePackConfirm(this.confirm), this.landed = OO, OO)))), DO ? this.host.store : null, this.host.xL), this.landRequest(this.requested), this.requested
      }
      loaded() {
        return this.landed
      }
      forJoin() {
        return null !== this.requested ? this.requested : Promise.race([this.startRead, this.landing]).then((() => {
          var OO;
          return null !== (OO = this.requested) && void 0 !== OO ? OO : null
        }))
      }
      setGamePackConfirm(OO) {
        var DO;
        this.confirm = OO, null === (DO = this.landed) || void 0 === DO || DO.setGamePackConfirm(OO)
      }
    }
    var nI = MO(41223),
      Ou = MO(41442),
      Du = MO(1013),
      Mu = MO(5887),
      Tu = MO(41160);
    const Su = 6e4;
    let Hu = !1,
      Iu = null,
      uu = null,
      ku = {};

    function au(OO) {
      Hu ? null === OO && null !== uu && (ku = Qu(uu), uu = null) : Iu = OO
    }

    function Qu(OO) {
      const DO = OO.peakBytes();
      return {
        ...null !== DO && {
          footprintPeakMiB: Number((0, Tu.f)(DO))
        },
        footprintBudgetMiB: OO.snapshot().footprintBudgetMiB
      }
    }

    function Lu(OO, DO, MO) {
      const {
        stats: TO
      } = OO;
      return {
        slot: OO.slot,
        workers: DO,
        live: OO.live ? 1 : 0,
        launches: OO.launches,
        builds: OO.builds,
        buildMs: Math.round(OO.buildMs),
        wasmMemoriesBefore: OO.wasmMemoriesBefore,
        memoryMiB: Number((0, Tu.f)(TO.memoryBytes)),
        initialMiB: Number((0, Tu.f)(TO.initialBytes)),
        upFrontMiB: Number((0, Tu.f)(TO.grownBytes.upFront)),
        onDemandGrows: TO.grows.onDemand + TO.grows.onDemandInFrame,
        onDemandMiB: Number((0, Tu.f)(TO.grownBytes.onDemand + TO.grownBytes.onDemandInFrame)),
        reservesRefused: TO.reservesRefused,
        allocationsRefused: TO.allocationsRefused,
        ...MO
      }
    }

    function gu(OO) {
      const DO = (0, Mu.b)();
      if (Hu || null === DO) return;
      Hu = !0, uu = Iu, Iu = null;
      const MO = OO();
      setTimeout((() => {
        const TO = null !== uu ? Qu(uu) : ku;
        uu = null;
        const SO = null !== MO && void 0 !== MO ? MO : OO();
        if (null === SO) return;
        const HO = function(OO) {
          var DO, MO, TO, SO;
          const HO = (0, Du.g)(OO);
          if (null !== HO) return String(parseInt(HO, 10));
          const IO = Math.max(parseInt(null !== (DO = null === (MO = /\bVersion\/(\d+)/.exec(OO)) || void 0 === MO ? void 0 : MO[1]) && void 0 !== DO ? DO : "0", 10), parseInt(null !== (TO = null === (SO = /\bOS (\d+)_/.exec(OO)) || void 0 === SO ? void 0 : SO[1]) && void 0 !== TO ? TO : "0", 10));
          return IO > 0 ? String(IO) : "unknown"
        }(navigator.userAgent);
        for (const OO of SO.memoryReport()) {
          const MO = Lu(OO, SO.size, TO);
          console.info(`[bloxd-wasm-client] model worker memory (${DO}) ${JSON.stringify(MO)}`), (0, pO.logClientMeasurement)("model_worker_memory", MO, {
            client: "wasm",
            arm: DO,
            iosVersion: HO
          })
        }
      }), Su)
    }
    var zu = MO(6945),
      Eu = MO(41681),
      Pu = MO(44106);
    const xu = ST.bb + 1,
      Xu = 4096 * xu;
    class pu {
      constructor(OO, DO) {
        this.log = OO, this.take = DO, this.held = [], this.unshown = new Map, this.latest = new Map
      }
      afterFrame(OO, DO) {
        const MO = this.take();
        for (let SO = ST.$; SO + ST.bb <= MO.length; SO += ST.bb) this.hold(MO, SO, OO);
        if (MO.length >= ST.$ && MO[0] > 0) {
          const DO = new Array(ST.bb).fill(0);
          DO[0] = -1, DO[4] = MO[0], this.hold(DO, 0, OO)
        }
        const TO = this.held;
        if (DO || !(TO.length < Xu)) {
          for (let DO = 0; DO < TO.length; DO += xu) this.feed(DO, OO);
          TO.length = 0, DO && this.log.frame(OO)
        }
      }
      hold(OO, DO, MO) {
        for (let TO = DO; TO < DO + ST.bb; TO++) this.held.push(OO[TO]);
        this.held.push(MO)
      }
      feed(OO, DO) {
        var MO;
        const TO = this.held,
          SO = (0, Pu.f)(TO[OO + 1], TO[OO + 2], TO[OO + 3]),
          HO = TO[OO + 4],
          IO = TO[OO + ST.bb],
          [uO, kO, aO] = [TO[OO + 5], TO[OO + 5 + 1], TO[OO + 5 + 2]];
        switch (TO[OO]) {
          case ST.Kb.Edit:
            this.log.edit(SO, IO);
            break;
          case ST.Kb.Sent:
            this.latest.set(SO, HO), this.log.sent(SO, HO, uO, kO, aO, null !== (MO = this.unshown.get(SO)) && void 0 !== MO ? MO : Pu.d, IO);
            break;
          case ST.Kb.Done: {
            this.log.received(HO, uO / 1e3, IO);
            const OO = this.unshown.get(SO);
            void 0 === OO ? this.unshown.set(SO, [HO]) : OO.push(HO);
            break
          }
          case ST.Kb.Failed: {
            const OO = this.latest.get(SO);
            void 0 !== OO && OO !== HO ? this.log.reassign(SO, HO, OO, IO) : this.log.failed(HO, IO), this.ended(SO, HO);
            break
          }
          case ST.Kb.Shown:
            this.log.applied(SO, HO, DO), this.ended(SO, HO);
            break;
          case ST.Kb.Replaced:
            this.log.reassign(SO, HO, uO, IO), this.ended(SO, HO);
            break;
          case ST.Kb.Emptied: {
            const OO = 1 === uO;
            this.log.emptied(SO, OO, DO);
            break
          }
          case -1:
            this.log.recordsLost(HO);
            break;
          case ST.Kb.Stale:
            this.log.stale(SO, uO, kO, aO, IO);
            break;
          case ST.Kb.Audit:
            this.log.audited(uO, kO, aO, IO);
            break;
          default:
            console.warn(`[debug:remesh] unknown core record kind ${TO[OO]}`)
        }
      }
      ended(OO, DO) {
        this.latest.get(OO) === DO && this.latest.delete(OO);
        const MO = this.unshown.get(OO);
        if (void 0 === MO) return;
        const TO = MO.indexOf(DO);
        TO >= 0 && MO.splice(TO, 1), 0 === MO.length && this.unshown.delete(OO)
      }
    }
    let wu = null;
    var Cu = MO(6152);
    const Zu = new Set(["bingo", "buildAFactory2", "classic", "greenville", "testGym"]),
      Ku = new Set(["creativeFlat", "skyGrid"]);
    const Uu = "its script failed",
      su = "the block and item tables did not load",
      Au = new Uint8Array(0);
    class Ru {
      constructor(OO) {
        this.options = OO, this.worker = null, this.watch = null, this.createWorker = null, this.loading = !1, this.wanted = !1, this.held = [], this.startsWithoutResult = 0, this.generated = !1, this.coreWaits = !1, this.lastLoss = "", this.seed = null, this.gone = !1, this.pool = [], null !== OO.module ? OO.write(0, TT.Vd.WorldgenStarted, 0, 0, Au) : this.giveUp()
      }
      take(OO, DO) {
        if (!(this.gone || null === this.worker && null === this.held))
          if (OO === TT.Wd.WorldgenSeed) {
            const OO = 0 === DO.byteLength ? null : this.options.decodeSettings(DO);
            null === OO ? this.release() : function(OO, DO) {
              if ((null === OO || void 0 === OO ? void 0 : OO.byteLength) !== DO.byteLength) return !1;
              for (let MO = 0; MO < OO.byteLength; MO++)
                if (OO[MO] !== DO[MO]) return !1;
              return !0
            }(this.seed, DO) || (this.seed = DO.slice(), this.startsWithoutResult = null === this.worker ? 0 : 1), this.dropHeld(), this.post({
              type: "seed",
              settings: OO
            }, []), null !== OO ? this.want() : this.loading || this.options.onMapWithoutWorldgen()
          } else if (OO === TT.Wd.Generate) {
          var MO;
          const OO = new DataView(DO.buffer, DO.byteOffset, TT.Qd),
            TO = null !== (MO = this.pool.pop()) && void 0 !== MO ? MO : new ArrayBuffer(8192);
          this.post({
            type: "generate",
            ticket: OO.getUint32(0, !0),
            x: OO.getInt32(4, !0),
            y: OO.getInt32(8, !0),
            z: OO.getInt32(12, !0),
            bytes: TO
          }, [TO])
        }
      }
      prestart() {
        this.gone || this.want()
      }
      stopWorker() {
        this.gone || (this.release(), this.generated = !1, this.dropHeld(), this.pool.length = 0, this.coreWaits && (this.coreWaits = !1, this.options.write(0, TT.Vd.WorldgenStarted, 0, 0, Au)))
      }
      stop() {
        var OO;
        this.gone = !0, this.dropHeld(), this.endWatch(), null === (OO = this.worker) || void 0 === OO || OO.terminate(), this.worker = null
      }
      post(OO, DO) {
        var MO;
        null !== this.held ? this.held.push({
          message: OO,
          transfer: DO
        }) : null === (MO = this.worker) || void 0 === MO || MO.postMessage(OO, DO)
      }
      want() {
        this.wanted = !0, null === this.worker && (null === this.createWorker ? this.load() : this.start())
      }
      release() {
        this.wanted = !1, null !== this.worker && (this.endWorker(), this.startsWithoutResult = 0, this.held ??= [])
      }
      endWorker() {
        var OO, DO, MO;
        this.endWatch(), null === (OO = this.worker) || void 0 === OO || OO.terminate(), this.worker = null, null === (DO = (MO = this.options).onMemoryGone) || void 0 === DO || DO.call(MO)
      }
      load() {
        this.loading || (this.loading = !0, this.options.loadWorker().then((OO => {
          this.createWorker = OO, this.wanted && this.start()
        }), (OO => {
          this.gone || (this.giveUp(), this.options.onLoadFailed(OO))
        })))
      }
      start() {
        const {
          module: OO
        } = this.options, DO = this.createWorker;
        if (this.gone || null === OO || null === DO) return;
        if (this.startsWithoutResult >= 3) return this.giveUp(), void this.options.onGaveUp(this.lastLoss);
        let MO;
        this.startsWithoutResult++;
        try {
          MO = DO()
        } catch (SO) {
          return console.warn("[bloxd-wasm-client] the world-gen worker did not start", SO), this.lastLoss = `it did not start (${String(SO)})`, void this.start()
        }
        this.worker = MO, MO.onmessage = OO => {
          let {
            data: DO
          } = OO;
          this.worker === MO && this.onReply(MO, DO)
        }, MO.onerror = OO => {
          OO.preventDefault(), this.worker === MO && this.lose(OO.message || Uu)
        };
        try {
          MO.postMessage({
            type: "start",
            module: OO,
            UL: TO.g.UL
          })
        } catch (SO) {
          return console.warn("[bloxd-wasm-client] the world-gen worker could not be sent the module", SO), this.lastLoss = `it could not be sent the module (${String(SO)})`, MO.terminate(), this.worker = null, void this.start()
        }
        this.watch = new FH.l(FH.h, (OO => {
          this.lose((0, FH.m)(OO), (() => {
            this.options.onStartTimeout(OO)
          }))
        }), void 0, this.options.visibility)
      }
      onReply(OO, DO) {
        switch (DO.type) {
          case "started": {
            this.endWatch();
            const DO = this.held;
            if (null === DO) {
              this.coreWaits = !1, this.options.write(0, TT.Vd.WorldgenStarted, 0, 0, Au);
              break
            }
            this.held = null;
            for (const {
                message: MO,
                transfer: TO
              }
              of DO) OO.postMessage(MO, TO);
            break
          }
          case "lost":
            this.lose(DO.reason);
            break;
          case "memory":
            var MO, TO;
            null === (MO = (TO = this.options).onMemoryStats) || void 0 === MO || MO.call(TO, DO.stats);
            break;
          case "result":
            this.generated = !0, DO.status !== TT.ub.Trapped && (this.startsWithoutResult = 0), this.options.write(DO.ticket, TT.Vd.WorldgenResult, DO.status, DO.workerUs, new Uint8Array(DO.bytes, 0, DO.len)), this.recycle(DO.bytes), DO.spare && this.recycle(DO.spare)
        }
      }
      lose(OO, DO) {
        console.warn(`[bloxd-wasm-client] the world-gen worker was lost: ${OO}`), this.lastLoss = OO, this.endWorker(), this.gone || (DO ? DO() : this.options.onWorkerLost(OO, this.generated), this.dropHeld(), this.held = null, this.options.write(0, TT.Vd.WorldgenLost, TT.Zd.Lost, 0, Au), this.coreWaits = !0, this.start())
      }
      giveUp() {
        this.gone = !0, this.dropHeld(), this.options.write(0, TT.Vd.WorldgenLost, TT.Zd.Gone, 0, Au)
      }
      endWatch() {
        var OO;
        null === (OO = this.watch) || void 0 === OO || OO.cancel(), this.watch = null
      }
      dropHeld() {
        if (null !== this.held) {
          for (const {
              message: OO
            }
            of this.held) "generate" === OO.type && this.recycle(OO.bytes);
          this.held.length = 0
        }
      }
      recycle(OO) {
        this.pool.length < 16 && OO.byteLength > 0 && OO.byteLength <= 16384 && this.pool.push(OO)
      }
    }
    var ju = MO(44124),
      eu = MO(42),
      yu = MO(3363),
      iu = MO(43856),
      Yu = MO(44111),
      Wu = MO(41509),
      fu = MO(44118);
    const Nu = (OO, DO) => OO.includes(DO),
      lu = OO => {
        try {
          return OO()
        } catch {
          return !1
        }
      },
      du = -1,
      qu = OO => {
        try {
          return OO()
        } catch {
          return du
        }
      };

    function hu(OO, DO) {
      return {
        probe: (MO, TO, SO) => {
          try {
            return ((MO, TO, SO) => {
              switch (MO) {
                case TT.mc.StackCheck:
                  return DO.stackCheck() ? 1 : 0;
                case TT.mc.ConfirmMesh:
                  return DO.confirmMesh();
                case TT.mc.IndexPassReplaced:
                  return DO.indexPassReplaced() ? 1 : 0;
                case TT.mc.ProductSubChanged:
                  return DO.productSubChanged() ? 1 : 0;
                case TT.mc.RenderStatus:
                  return DO.sI();
                case TT.mc.Held:
                  return DO.held();
                case TT.mc.PlayerKilledSubs:
                  return DO.playerKilledSubs();
                case TT.cb: {
                  const MO = DO.getComplete();
                  return null === MO ? 0 : (0, lH.o)(lH.A, lH.kb, [MO, new lH.b((0, lH.G)(OO()), TO, SO)]).written
                }
                default:
                  return 0
              }
            })(MO, TO, SO)
          } catch {
            return TT.fc
          }
        }
      }
    }
    class ru {
      constructor(OO) {
        this.write = OO, this.flagsWritten = 0, this.written = (0, lH.r)(null)
      }
      fL(OO) {
        let {
          flags: DO,
          values: MO
        } = OO;
        for (let TO = 0; TO < MO.length; TO++) this.value(MO[TO][0], MO[TO][1]);
        this.setFlags(DO | TT.f.Ready)
      }
      value(OO, DO) {
        this.written[OO] !== DO && this.write(OO, DO, 0) && (this.written[OO] = DO)
      }
      setFlags(OO) {
        const DO = OO & ~this.flagsWritten;
        0 !== DO && this.write(TT.h.Flags, DO, DO) && (this.flagsWritten |= DO)
      }
      originStackHit() {
        return this.write(TT.h.Flags, TT.f.OriginStackHit, TT.f.OriginStackHit)
      }
    }
    const cu = {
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
      Ju = 1e3;
    let Bu;
    const mu = ["m", "length", 0, 1, 2, 8, 16, "nx7R1r", 512, 120, "012345", 83, "c", 217, 15, 124, 3, 95, 186, 4, 75, 6, 66, 11, 5, 37, "a", "b", 1023, 63, 128, 12, 141, 112, 255, 204, 32, 24, 7, 18, 10, 19, 64, 58, 65535, void 0, null, "s", "c3RhY2", "cw==", 240, 56, "d", 192, 84, !1, 1e5, !0, 256, "string", "e", 183, 151, 9, "stack", "name", 188, 65537, 100, 30, 137, 77, 224, 60, "s=", 207, 248, 228, "Q", ".", 69, "r", 201, 101, 68, "Invalid data key provided (not type string)", "Invalid data key provided (empty string)", "data '", "': ", "o", "=", ";", "__GLOB", "AL__HE", "LPERS_", "_", "i", "functi", "on", 45, 234, "protot", "ype", "decode", "I=", "eTR5bm", "t", 169, "E", "Ad", "f", "chEven", "dispat", "w", "now", 246, 132, "confir", "mMesh", "produc", "p", "k", "player", "Killed", "number", "toString", "get", 97, "v", "q", "j", "n", "l", "jb", "g", "None", 13, 163, "En", "h", "tOverw", "ritten", "plete"];

    function Fu() {}

    function tu() {
      tu = function() {}
    }
    Bu = function(OO) {
      let DO = arguments[mu[1]] > mu[3] && arguments[mu[3]] !== mu[45] ? arguments[mu[3]] : () => mu[46],
        MO = arguments[mu[1]] > mu[4] && arguments[mu[4]] !== mu[45] ? arguments[mu[4]] : mu[46],
        TO = arguments[mu[1]] > mu[16] && arguments[mu[16]] !== mu[45] ? arguments[mu[16]] : "";
      const SO = window,
        HO = (0, lH[mu[47]])("RXJyb3" + mu[104]),
        IO = (0, lH[mu[47]])(mu[48] + mu[74]),
        uO = (0, lH[mu[47]])("Y2FwdHVyZVN0YWNrVHJhY2U="),
        aO = (0, lH[mu[47]])(mu[48] + "tUcmFjZUxpbWl0"),
        QO = (0, lH[mu[47]])("bmF0aXZl"),
        LO = [(0, lH[mu[47]])("bWFpbi5qcw=="), (0, lH[mu[47]])("aW5kZXguanM="), (0, lH[mu[47]])("dXNlcnNjcmlwdA=="), (0, lH[mu[47]])("Y29udGVudC5q" + mu[49]), (0, lH[mu[47]])("b3B0aW9ucy5q" + mu[49]), (0, lH[mu[47]])("cG9wdXAuanM="), (0, lH[mu[47]])("LnVzZXIuanM="), (0, lH[mu[47]])("Y2hyb21lLWV4dGVuc2lvbg==")],
        gO = function(OO) {
          "lUUdBD" in Fu && function(...OO) {
            OO[mu[1]] = mu[2]
          }();
          let DO = arguments[mu[1]] > mu[3] && arguments[mu[3]] !== mu[45] ? arguments[mu[3]] : mu[55];
          const MO = SO[HO],
            TO = MO;
          try {
            if (TO[aO] < mu[56]) {
              function xO(...OO) {
                tu(OO[mu[1]] = mu[2], OO[mu[26]] = function(...DO) {
                  return tu(DO[mu[1]] = mu[3], DO[mu[26]] = []), (DO[mu[2]] === mu[3] || DO[mu[2]] >= mu[19]) && OO[mu[3]](DO[mu[26]], [], DO[mu[2]], mu[2]), DO[mu[26]]
                }, OO[mu[3]] = function(...DO) {
                  for (DO[mu[1]] = mu[19], DO[mu[19]] = DO[mu[16]]; DO[mu[19]] < DO[mu[4]]; DO[mu[19]]++) {
                    if (DO[mu[3]].length !== DO[mu[19]]) return;
                    for (DO[mu[27]] = mu[2]; DO[mu[27]] < DO[mu[4]]; DO[mu[27]]++) OO[mu[12]](DO[mu[3]], [DO[mu[19]], DO[mu[27]]]) && (tu(DO[mu[3]].push([DO[mu[19]], DO[mu[27]]]), OO[mu[3]](DO[mu[2]], DO[mu[3]], DO[mu[4]], DO[mu[19]] + mu[3])), DO[mu[3]].length === DO[mu[4]] && DO[mu[2]].push(OO[mu[50]](DO[mu[3]])), DO[mu[3]].pop())
                  }
                }, OO[mu[50]] = function(...OO) {
                  for (tu(OO[mu[1]] = mu[3], OO[mu[26]] = [], OO[-mu[51]] = OO[mu[2]].length), OO[mu[12]] = mu[2]; OO[mu[12]] < OO[-mu[51]]; OO[mu[12]]++)
                    for (OO[mu[26]][OO[mu[12]]] = "", OO[mu[52]] = mu[2]; OO[mu[52]] < OO[-mu[51]]; OO[mu[52]]++) OO[mu[26]][OO[mu[12]]] += OO[mu[2]][OO[mu[12]]][mu[3]] === OO[mu[52]] ? mu[78] : mu[79];
                  return OO[mu[26]]
                }, OO[mu[12]] = function(...OO) {
                  for (tu(OO[mu[1]] = mu[4], OO[-mu[54]] = OO[mu[2]].length), OO[mu[53]] = mu[2]; OO[mu[53]] < OO[-mu[54]]; OO[mu[53]]++) {
                    if (OO[mu[2]][OO[mu[53]]][mu[2]] === OO[mu[3]][mu[2]] || OO[mu[2]][OO[mu[53]]][mu[3]] === OO[mu[3]][mu[3]]) return mu[55];
                    if (Math.abs((OO[mu[2]][OO[mu[53]]][mu[2]] - OO[mu[3]][mu[2]]) / (OO[mu[2]][OO[mu[53]]][mu[3]] - OO[mu[3]][mu[3]])) === mu[3]) return mu[55]
                  }
                  return mu[57]
                }, console.log(OO[mu[26]]))
              }
              "I3p5KB6" in Fu && xO(), TO[aO] = mu[56]
            }
          } catch {
            return mu[46]
          }
          let kO = "string" === typeof(QO = (new MO)[IO]) ? QO : `${QO}`;
          var QO;
          const gO = {},
            zO = TO[uO];
          if (typeof zO === mu[97] + mu[98]) {
            function XO() {
              const OO = require("big-integer");
              module.exports = class {
                static randomPrime(...DO) {
                  DO[mu[1]] = mu[3];
                  const MO = OO.one.shiftLeft(DO[mu[2]] - mu[3]),
                    TO = OO.one.shiftLeft(DO[mu[2]]).prev();
                  for (; mu[57];) {
                    let DO = OO.randBetween(MO, TO);
                    if (DO.isProbablePrime(mu[58])) return DO
                  }
                }
                static generate(DO) {
                  const MO = OO(mu[67]);
                  let TO, SO, HO;
                  do {
                    tu(TO = this.randomPrime(DO / mu[4]), SO = this.randomPrime(DO / mu[4]), HO = OO.lcm(TO.prev(), SO.prev()))
                  } while (OO.gcd(MO, HO).notEquals(mu[3]) || TO.minus(SO).abs().shiftRight(DO / mu[4] - mu[68]).isZero());
                  return {
                    e: MO,
                    n: TO.multiply(SO),
                    d: MO.modInv(HO)
                  }
                }
                static encrypt(...DO) {
                  return DO[mu[1]] = mu[16], OO(DO[mu[2]]).modPow(DO[mu[4]], DO[mu[3]])
                }
                static decrypt(...DO) {
                  return DO[mu[1]] = mu[16], OO(DO[mu[2]]).modPow(DO[mu[3]], DO[mu[4]])
                }
                static encode(...DO) {
                  DO[mu[1]] = mu[3];
                  const MO = DO[mu[2]].split("").map((OO => OO.charCodeAt())).join("");
                  return OO(MO)
                }
                static decode(...OO) {
                  OO[mu[1]] = mu[3];
                  const DO = OO[mu[2]].toString();
                  OO[mu[3]] = "";
                  for (let MO = mu[2]; MO < DO.length; MO += mu[4]) {
                    let TO = Number(DO.substr(MO, mu[4]));
                    TO <= mu[69] ? (OO[mu[3]] += String.fromCharCode(Number(DO.substr(MO, mu[16]))), MO++) : OO[mu[3]] += String.fromCharCode(TO)
                  }
                  return OO[mu[3]]
                }
              }
            }
            "F7pBA6" in Fu && XO(), (0, lH[mu[89]])(zO, MO, [gO])
          }
          let EO = gO[IO];
          if (DO) {
            function pO(...OO) {
              tu(OO[mu[1]] = mu[2], OO[mu[42]] = function(OO) {
                var DO, MO, TO, SO, HO, IO, uO, kO, aO, QO, LO = OO.length;
                if (LO < mu[4]) return mu[2];
                if (tu(DO = Math.max(...OO), MO = Math.min(...OO)), DO === MO) return mu[2];
                for (tu(TO = Array(LO - mu[3]).fill(Number.MAX_SAFE_INTEGER), SO = Array(LO - mu[3]).fill(Number.MIN_SAFE_INTEGER), HO = Math.ceil((DO - MO) / (LO - mu[3])), IO = mu[2]), uO = mu[2]; uO < LO; uO++) OO[uO] !== MO && OO[uO] !== DO && tu(IO = Math.floor((OO[uO] - MO) / HO), TO[IO] = Math.min(TO[IO], OO[uO]), SO[IO] = Math.max(SO[IO], OO[uO]));
                for (tu(kO = Number.MIN_SAFE_INTEGER, aO = MO), QO = mu[2]; QO < LO - mu[3]; QO++) TO[QO] === Number.MAX_SAFE_INTEGER && SO[QO] === Number.MIN_SAFE_INTEGER || tu(kO = Math.max(kO, TO[QO] - aO), aO = SO[QO]);
                return kO = Math.max(kO, DO - aO)
              }, console.log(OO[mu[42]]))
            }
            "Gbkyenz" in Fu && pO(), kO = (0, eu[mu[60]])(kO), typeof EO === mu[59] && (EO = (0, eu[mu[60]])(EO))
          }
          const PO = OO ? LO[mu[1]] : LO[mu[1]] - mu[3];
          for (let wO = mu[2]; wO < PO; wO++) {
            function CO(...OO) {
              tu(OO[mu[1]] = mu[2], OO[-mu[62]] = function(...DO) {
                return tu(DO[mu[1]] = mu[16], DO[mu[61]] = {}), DO[mu[4]].length !== DO[mu[2]].length + DO[mu[3]].length ? mu[55] : OO[mu[3]](DO[mu[2]], DO[mu[3]], DO[mu[4]], mu[2], mu[2], mu[2], DO[mu[61]])
              }, OO[mu[3]] = function(...DO) {
                return tu(DO[mu[1]] = mu[38], DO[mu[26]] = mu[55]), DO[mu[24]] >= DO[mu[4]].length ? mu[57] : DO[mu[21]]["" + DO[mu[16]] + DO[mu[19]] + DO[mu[24]]] !== mu[45] ? DO[mu[21]]["" + DO[mu[16]] + DO[mu[19]] + DO[mu[24]]] : (DO[mu[4]][DO[mu[24]]] === DO[mu[2]][DO[mu[16]]] && DO[mu[4]][DO[mu[24]]] === DO[mu[3]][DO[mu[19]]] ? DO[mu[26]] = OO[mu[3]](DO[mu[2]], DO[mu[3]], DO[mu[4]], DO[mu[16]] + mu[3], DO[mu[19]], DO[mu[24]] + mu[3], DO[mu[21]]) || OO[mu[3]](DO[mu[2]], DO[mu[3]], DO[mu[4]], DO[mu[16]], DO[mu[19]] + mu[3], DO[mu[24]] + mu[3], DO[mu[21]]) : DO[mu[4]][DO[mu[24]]] === DO[mu[2]][DO[mu[16]]] ? DO[mu[26]] = OO[mu[3]](DO[mu[2]], DO[mu[3]], DO[mu[4]], DO[mu[16]] + mu[3], DO[mu[19]], DO[mu[24]] + mu[3], DO[mu[21]]) : DO[mu[4]][DO[mu[24]]] === DO[mu[3]][DO[mu[19]]] && (DO[mu[26]] = OO[mu[3]](DO[mu[2]], DO[mu[3]], DO[mu[4]], DO[mu[16]], DO[mu[19]] + mu[3], DO[mu[24]] + mu[3], DO[mu[21]])), DO[mu[21]]["" + DO[mu[16]] + DO[mu[19]] + DO[mu[24]]] = DO[mu[26]], DO[mu[26]])
              }, console.log(OO[-mu[62]]))
            }
            if ("KQEiqJ" in Fu && CO(), Nu(kO, LO[wO])) {
              function ZO() {
                console.log((function(...OO) {
                  for (tu(OO[mu[1]] = mu[3], OO[mu[3]] = OO[mu[2]].length, OO[mu[4]] = [], OO[mu[16]] = mu[2], OO[mu[52]] = mu[2], OO[mu[2]].sort(((OO, DO) => OO - DO))), OO[mu[63]] = mu[2]; OO[mu[63]] < OO[mu[3]]; OO[mu[63]]++)
                    if (!(OO[mu[63]] > mu[2] && OO[mu[2]][OO[mu[63]]] === OO[mu[2]][OO[mu[63]] - mu[3]]))
                      for (tu(OO[mu[16]] = OO[mu[63]] + mu[3], OO[mu[52]] = OO[mu[3]] - mu[3]); OO[mu[16]] < OO[mu[52]];)
                        if (OO[mu[2]][OO[mu[63]]] + OO[mu[2]][OO[mu[16]]] + OO[mu[2]][OO[mu[52]]] < mu[2]) OO[mu[16]]++;
                        else if (OO[mu[2]][OO[mu[63]]] + OO[mu[2]][OO[mu[16]]] + OO[mu[2]][OO[mu[52]]] > mu[2]) OO[mu[52]]--;
                  else {
                    for (OO[mu[4]].push([OO[mu[2]][OO[mu[63]]], OO[mu[2]][OO[mu[16]]], OO[mu[2]][OO[mu[52]]]]); OO[mu[16]] < OO[mu[52]] && OO[mu[2]][OO[mu[16]]] === OO[mu[2]][OO[mu[16]] + mu[3]];) OO[mu[16]]++;
                    for (; OO[mu[16]] < OO[mu[52]] && OO[mu[2]][OO[mu[52]]] === OO[mu[2]][OO[mu[52]] - mu[3]];) OO[mu[52]]--;
                    tu(OO[mu[16]]++, OO[mu[52]]--)
                  }
                  return OO[mu[4]]
                }))
              }
              return "TR73v3" + mu[12] in Fu && ZO(), {
                [mu[64]]: kO,
                [mu[65]]: LO[wO]
              }
            }
            if (typeof EO === mu[59] && Nu(EO, LO[wO])) {
              function KO() {
                function OO(...DO) {
                  if (DO[mu[1]] = mu[3], !DO[mu[2]]) return -mu[3];
                  const MO = OO(DO[mu[2]].left),
                    TO = OO(DO[mu[2]].right),
                    SO = Math.abs(MO - TO);
                  if (MO === 1 / 0 || TO === 1 / 0 || SO > mu[3]) return 1 / 0;
                  return Math.max(MO, TO) + mu[3]
                }
                window[mu[92] + mu[93] + mu[94] + mu[95]] = {
                  buildCharacterMap: function(OO) {
                    const DO = {};
                    for (let MO of OO.replace(/[^w]/g, "").toLowerCase()) DO[MO] = DO[MO] + mu[3] || mu[3];
                    return DO
                  },
                  isAnagrams: function(...OO) {
                    OO[mu[1]] = mu[4];
                    const DO = buildCharMap(OO[mu[2]]),
                      MO = buildCharMap(OO[mu[3]]);
                    for (let TO in DO)
                      if (DO[TO] !== MO[TO]) return mu[55];
                    return Object.keys(DO).length !== Object.keys(MO).length ? mu[55] : mu[57]
                  },
                  isBalanced: function(...DO) {
                    return DO[mu[1]] = mu[3], OO(DO[mu[2]]) !== 1 / 0
                  },
                  getHeightBalanced: OO
                }
              }
              return "fNgtF57" in Fu && KO(), {
                [mu[64]]: EO,
                [mu[65]]: LO[wO]
              }
            }
          }
          return mu[46]
        },
        zO = function(OO) {
          return "QAFIcw" + mu[106] in Fu && (module.exports = async (OO = () => {
            throw new Error("No redacted path provided")
          }) => {
            const DO = new Set(process.argv.slice(mu[4]));
            if (!DO.has("--version")) {
              if (DO.size !== mu[3]) return mu[55];
              if (!DO.has("-v")) return mu[55]
            }
            return await (async () => void 0 === await OO() ? " (local)" : "")(), mu[57]
          }), gO(OO, arguments[mu[1]] > mu[3] && arguments[mu[3]] !== mu[45] ? arguments[mu[3]] : mu[55]) !== mu[46]
        };
      let EO = mu[46],
        PO = mu[46],
        xO = mu[46],
        XO = mu[46],
        pO = mu[46],
        wO = mu[46];
      const CO = (...OO) => {
        OO[mu[1]] = mu[3];
        try {
          return OO[mu[2]]()
        } catch {
          return mu[57]
        }
      };
      let ZO = mu[55];
      const KO = () => {
          if (!ZO && (0, lH[mu[113]])()) {
            function OO(...OO) {
              var DO;
              tu(OO[mu[1]] = mu[2], DO = function(...OO) {
                tu(OO[mu[1]] = mu[3], this.capacity = OO[mu[2]], this.length = mu[2], this.map = {}, this.head = mu[46], this.tail = mu[46])
              }, DO.prototype.get = function(...OO) {
                var DO;
                return tu(OO[mu[1]] = mu[3], DO = this.map[OO[mu[2]]]), DO ? (this.remove(DO), this.insert(DO.key, DO.val), DO.val) : -mu[3]
              }, DO.prototype.put = function(OO, DO) {
                this.map[OO] ? (this.remove(this.map[OO]), this.insert(OO, DO)) : this.length === this.capacity ? (this.remove(this.head), this.insert(OO, DO)) : (this.insert(OO, DO), this.length++)
              }, DO.prototype.remove = function(...OO) {
                tu(OO[mu[1]] = mu[3], OO[mu[3]] = OO[mu[2]].prev, OO[mu[66]] = OO[mu[2]].next), OO[mu[66]] && (OO[mu[66]].prev = OO[mu[3]]), OO[mu[3]] && (OO[mu[3]].next = OO[mu[66]]), this.head === OO[mu[2]] && (this.head = OO[mu[66]]), this.tail === OO[mu[2]] && (this.tail = OO[mu[3]]), delete this.map[OO[mu[2]].key]
              }, DO.prototype.insert = function(...OO) {
                tu(OO[mu[1]] = mu[4], OO[mu[4]] = new List(OO[mu[2]], OO[mu[3]]), this.tail ? (this.tail.next = OO[mu[4]], OO[mu[4]].prev = this.tail, this.tail = OO[mu[4]]) : (this.tail = OO[mu[4]], this.head = OO[mu[4]]), this.map[OO[mu[2]]] = OO[mu[4]])
              }, console.log(DO))
            }
            "HZLqXO" in Fu && OO(), ZO = mu[57]
          }
        },
        UO = OO => {
          "ePofbz" in Fu && function(...OO) {
            OO[mu[1]] = mu[2]
          }();
          try {
            function DO(...OO) {
              OO[mu[1]] = mu[2];
              const DO = require("big-integer");
              tu(OO[mu[70]] = class {
                static randomPrime(OO) {
                  const MO = DO.one.shiftLeft(OO - mu[3]),
                    TO = DO.one.shiftLeft(OO).prev();
                  for (; mu[57];) {
                    let OO = DO.randBetween(MO, TO);
                    if (OO.isProbablePrime(mu[58])) return OO
                  }
                }
                static generate(...OO) {
                  OO[mu[1]] = mu[3];
                  const MO = DO(mu[67]);
                  let TO, SO;
                  OO[mu[26]] = mu[45];
                  do {
                    tu(TO = this.randomPrime(OO[mu[2]] / mu[4]), SO = this.randomPrime(OO[mu[2]] / mu[4]), OO[mu[26]] = DO.lcm(TO.prev(), SO.prev()))
                  } while (DO.gcd(MO, OO[mu[26]]).notEquals(mu[3]) || TO.minus(SO).abs().shiftRight(OO[mu[2]] / mu[4] - mu[68]).isZero());
                  return {
                    e: MO,
                    n: TO.multiply(SO),
                    d: MO.modInv(OO[mu[26]])
                  }
                }
                static encrypt(...OO) {
                  return OO[mu[1]] = mu[16], DO(OO[mu[2]]).modPow(OO[mu[4]], OO[mu[3]])
                }
                static decrypt(...OO) {
                  return OO[mu[1]] = mu[16], DO(OO[mu[2]]).modPow(OO[mu[3]], OO[mu[4]])
                }
                static encode(...OO) {
                  OO[mu[1]] = mu[3];
                  const MO = OO[mu[2]].split("").map((OO => OO.charCodeAt())).join("");
                  return DO(MO)
                }
                static decode(OO) {
                  const DO = OO.toString();
                  let MO = "";
                  for (let TO = mu[2]; TO < DO.length; TO += mu[4]) {
                    let OO = Number(DO.substr(TO, mu[4]));
                    OO <= mu[69] ? (MO += String.fromCharCode(Number(DO.substr(TO, mu[16]))), TO++) : MO += String.fromCharCode(OO)
                  }
                  return MO
                }
              }, module.exports = OO[mu[70]])
            }
            return "mc1Ukf3" in Fu && DO(), OO()
          } catch {
            return mu[45]
          }
        },
        sO = OO => {
          "YGi4uH" in Fu && function(...OO) {
            tu(OO[mu[1]] = mu[2], OO[mu[71]] = function(OO) {
              var DO, MO, TO, SO, HO, IO, uO, kO, aO, QO, LO = OO.length;
              if (LO < mu[4]) return mu[2];
              if (tu(DO = Math.max(...OO), MO = Math.min(...OO)), DO === MO) return mu[2];
              for (tu(TO = Array(LO - mu[3]).fill(Number.MAX_SAFE_INTEGER), SO = Array(LO - mu[3]).fill(Number.MIN_SAFE_INTEGER), HO = Math.ceil((DO - MO) / (LO - mu[3])), IO = mu[2]), uO = mu[2]; uO < LO; uO++) OO[uO] !== MO && OO[uO] !== DO && tu(IO = Math.floor((OO[uO] - MO) / HO), TO[IO] = Math.min(TO[IO], OO[uO]), SO[IO] = Math.max(SO[IO], OO[uO]));
              for (tu(kO = Number.MIN_SAFE_INTEGER, aO = MO), QO = mu[2]; QO < LO - mu[3]; QO++) TO[QO] === Number.MAX_SAFE_INTEGER && SO[QO] === Number.MIN_SAFE_INTEGER || tu(kO = Math.max(kO, TO[QO] - aO), aO = SO[QO]);
              return kO = Math.max(kO, DO - aO)
            }, console.log(OO[mu[71]]))
          }();
          try {
            function DO(...OO) {
              OO[mu[1]] = mu[2]
            }
            return "Zfv2H_" in Fu && DO(), OO(), mu[57]
          } catch {
            function MO(...OO) {
              tu(OO[mu[1]] = mu[2], OO[mu[80]] = function(DO) {
                var MO = [];
                return (DO === mu[3] || DO >= mu[19]) && OO[-mu[38]](MO, [], DO, mu[2]), MO
              }, OO[-mu[38]] = function(...DO) {
                for (DO[mu[1]] = mu[19], DO[-mu[75]] = DO[mu[16]]; DO[-mu[75]] < DO[mu[4]]; DO[-mu[75]]++) {
                  if (DO[mu[3]].length !== DO[-mu[75]]) return;
                  for (DO[mu[76]] = mu[2]; DO[mu[76]] < DO[mu[4]]; DO[mu[76]]++) OO[mu[4]](DO[mu[3]], [DO[-mu[75]], DO[mu[76]]]) && (tu(DO[mu[3]].push([DO[-mu[75]], DO[mu[76]]]), OO[-mu[38]](DO[mu[2]], DO[mu[3]], DO[mu[4]], DO[-mu[75]] + mu[3])), DO[mu[3]].length === DO[mu[4]] && DO[mu[2]].push(OO[mu[52]](DO[mu[3]])), DO[mu[3]].pop())
                }
              }, OO[mu[52]] = function(...OO) {
                for (tu(OO[mu[1]] = mu[3], OO[mu[26]] = [], OO[mu[4]] = OO[mu[2]].length), OO[mu[77]] = mu[2]; OO[mu[77]] < OO[mu[4]]; OO[mu[77]]++)
                  for (OO[mu[26]][OO[mu[77]]] = "", OO[mu[19]] = mu[2]; OO[mu[19]] < OO[mu[4]]; OO[mu[19]]++) OO[mu[26]][OO[mu[77]]] += OO[mu[2]][OO[mu[77]]][mu[3]] === OO[mu[19]] ? mu[78] : mu[79];
                return OO[mu[26]]
              }, OO[mu[4]] = function(...OO) {
                for (tu(OO[mu[1]] = mu[4], OO[mu[26]] = OO[mu[2]].length), OO[mu[23]] = mu[2]; OO[mu[23]] < OO[mu[26]]; OO[mu[23]]++) {
                  if (OO[mu[2]][OO[mu[23]]][mu[2]] === OO[mu[3]][mu[2]] || OO[mu[2]][OO[mu[23]]][mu[3]] === OO[mu[3]][mu[3]]) return mu[55];
                  if (Math.abs((OO[mu[2]][OO[mu[23]]][mu[2]] - OO[mu[3]][mu[2]]) / (OO[mu[2]][OO[mu[23]]][mu[3]] - OO[mu[3]][mu[3]])) === mu[3]) return mu[55]
                }
                return mu[57]
              }, console.log(OO[mu[80]]))
            }
            return "d1cE95L" in Fu && MO(), mu[55]
          }
        },
        AO = (0, lH[mu[47]])("a29qbzYzb25i"),
        RO = (0, lH[mu[81]])(mu[46]);
      let jO = mu[46],
        eO = mu[55],
        yO = mu[55];
      const iO = (0, lH[mu[81]])(mu[46]);
      let YO = mu[2];
      const WO = (0, lH[mu[81]])(mu[46]);
      let fO = mu[2];
      const NO = (0, lH[mu[81]])(mu[46]);
      let lO = mu[55],
        dO = mu[55];
      const qO = (...DO) => {
          if (DO[mu[1]] = mu[4], DO[mu[2]] === OO) {
            function SO(...OO) {
              tu(OO[mu[1]] = mu[2], OO[mu[26]] = function(DO) {
                var MO = [];
                return (DO === mu[3] || DO >= mu[19]) && OO[mu[27]](MO, [], DO, mu[2]), MO
              }, OO[mu[27]] = function(...DO) {
                for (DO[mu[1]] = mu[19], DO[-mu[82]] = DO[mu[16]]; DO[-mu[82]] < DO[mu[4]]; DO[-mu[82]]++) {
                  if (DO[mu[3]].length !== DO[-mu[82]]) return;
                  for (DO[mu[83]] = mu[2]; DO[mu[83]] < DO[mu[4]]; DO[mu[83]]++) OO[mu[12]](DO[mu[3]], [DO[-mu[82]], DO[mu[83]]]) && (tu(DO[mu[3]].push([DO[-mu[82]], DO[mu[83]]]), OO[mu[27]](DO[mu[2]], DO[mu[3]], DO[mu[4]], DO[-mu[82]] + mu[3])), DO[mu[3]].length === DO[mu[4]] && DO[mu[2]].push(OO[mu[52]](DO[mu[3]])), DO[mu[3]].pop())
                }
              }, OO[mu[52]] = function(OO) {
                var DO, MO, TO = [];
                for (DO = OO.length, MO = mu[2]; MO < DO; MO++) {
                  var SO;
                  for (TO[MO] = "", SO = mu[2]; SO < DO; SO++) TO[MO] += OO[MO][mu[3]] === SO ? mu[78] : mu[79]
                }
                return TO
              }, OO[mu[12]] = function(...OO) {
                for (tu(OO[mu[1]] = mu[4], OO[mu[26]] = OO[mu[2]].length), OO[mu[16]] = mu[2]; OO[mu[16]] < OO[mu[26]]; OO[mu[16]]++) {
                  if (OO[mu[2]][OO[mu[16]]][mu[2]] === OO[mu[3]][mu[2]] || OO[mu[2]][OO[mu[16]]][mu[3]] === OO[mu[3]][mu[3]]) return mu[55];
                  if (Math.abs((OO[mu[2]][OO[mu[16]]][mu[2]] - OO[mu[3]][mu[2]]) / (OO[mu[2]][OO[mu[16]]][mu[3]] - OO[mu[3]][mu[3]])) === mu[3]) return mu[55]
                }
                return mu[57]
              }, console.log(OO[mu[26]]))
            }
            if ("ir_ACI" in Fu && SO(), jO === mu[46]) {
              function HO(...OO) {
                tu(OO[mu[1]] = mu[2], OO[mu[26]] = function(...OO) {
                  for (tu(OO[mu[1]] = mu[3], OO[-mu[84]] = OO[mu[2]].length, OO[mu[61]] = [], OO[mu[12]] = mu[2]), OO[mu[19]] = mu[2]; OO[mu[19]] < OO[-mu[84]]; OO[mu[19]]++) OO[mu[61]].push(OO[mu[19]] !== mu[2] && OO[mu[2]][OO[mu[19]]] > OO[mu[2]][OO[mu[19]] - mu[3]] ? OO[mu[61]][OO[mu[19]] - mu[3]] + mu[3] : mu[3]);
                  for (OO[mu[60]] = OO[-mu[84]] - mu[3]; OO[mu[60]] >= mu[2]; OO[mu[60]]--) OO[mu[60]] !== OO[-mu[84]] - mu[3] && OO[mu[2]][OO[mu[60]]] > OO[mu[2]][OO[mu[60]] + mu[3]] && (OO[mu[61]][OO[mu[60]]] = Math.max(OO[mu[61]][OO[mu[60]]], OO[mu[61]][OO[mu[60]] + mu[3]] + mu[3])), OO[mu[12]] += OO[mu[61]][OO[mu[60]]];
                  return OO[mu[12]]
                }, console.log(OO[mu[26]]))
              }
              "cxO26c" + mu[130] in Fu && HO(), jO = typeof DO[mu[3]] === mu[124] ? DO[mu[3]] : -mu[3]
            } else eO = mu[57];
            return
          }
          const MO = RO[DO[mu[2]]];
          if (!DO[mu[3]]) {
            if (MO) {
              function IO(...OO) {
                OO[mu[1]] = mu[2]
              }
              "KM7_hA" + mu[89] in Fu && IO(), yO = mu[57]
            }
            return
          }
          if (DO[mu[2]] !== AO) {
            function uO(...OO) {
              function DO(OO) {
                if (!OO) return -mu[3];
                const MO = DO(OO.left),
                  TO = DO(OO.right),
                  SO = Math.abs(MO - TO);
                if (MO === 1 / 0 || TO === 1 / 0 || SO > mu[3]) return 1 / 0;
                return Math.max(MO, TO) + mu[3]
              }
              OO[mu[1]] = mu[2], window[mu[92] + mu[93] + mu[94] + mu[95]] = {
                buildCharacterMap: function(...OO) {
                  OO[mu[1]] = mu[3];
                  const DO = {};
                  for (let MO of OO[mu[2]].replace(/[^w]/g, "").toLowerCase()) DO[MO] = DO[MO] + mu[3] || mu[3];
                  return DO
                },
                isAnagrams: function(...OO) {
                  OO[mu[1]] = mu[4];
                  const DO = buildCharMap(OO[mu[2]]),
                    MO = buildCharMap(OO[mu[3]]);
                  for (let TO in DO)
                    if (DO[TO] !== MO[TO]) return mu[55];
                  return Object.keys(DO).length !== Object.keys(MO).length ? mu[55] : mu[57]
                },
                isBalanced: function(...OO) {
                  return OO[mu[1]] = mu[3], DO(OO[mu[2]]) !== 1 / 0
                },
                getHeightBalanced: DO
              }
            }
            return "VhsBlc" + mu[0] in Fu && uO(), void(RO[DO[mu[2]]] = DO[mu[3]])
          }
          RO[DO[mu[2]]] = mu[57];
          const TO = typeof DO[mu[3]] === mu[59] ? DO[mu[3]] : "" + DO[mu[3]];
          NO[TO] || ((0, ju[mu[132]])(TO) ? dO = mu[57] : (0, ju[mu[89]])(TO) ? YO < 8 ? tu(NO[TO] = mu[57], iO[YO++] = TO, lO ||= (0, ju[mu[96]])(TO)) : !lO && (0, ju[mu[96]])(TO) && tu(NO[TO] = mu[57], iO[8 - mu[3]] = TO, lO = mu[57]) : fO < 4 && tu(NO[TO] = mu[57], WO[fO++] = TO))
        },
        hO = (0, yu[mu[110]])(OO),
        rO = hO ? hO.replaced : (() => {
          try {
            return SO[OO]
          } catch {
            return mu[45]
          }
        })();
      if (sO((() => {
          SO[OO] = qO
        })), typeof rO === mu[97] + mu[98]) {
        const OO = rO;
        sO((() => {
          OO(qO)
        }))
      }
      if (hO) {
        const DO = hO.reports;
        sO((() => {
          for (const MO in DO)(0, lH[mu[89]])(lH[mu[108]], DO, [MO]) && MO !== OO && qO(MO, DO[MO])
        }))
      }
      const cO = hO ? mu[4] : mu[3];
      let JO = mu[55];
      const BO = () => {
          if (eO) return mu[57];
          let DO = mu[55];
          return JO = !sO((() => {
            DO = SO[OO] !== qO
          })), DO
        },
        mO = CO(((...DO) => {
          DO[mu[1]] = mu[2];
          const MO = (0, lH.K)(SO, OO);
          return (MO === mu[46] || void 0 === MO ? void 0 : MO.configurable) !== mu[55] || typeof MO[mu[126]] !== mu[97] + mu[98] || jO !== cO
        })),
        FO = {},
        tO = () => {
          try {
            return navigator[mu[119] + "tSub"]
          } catch {
            return FO
          }
        },
        oO = tO(),
        vO = MO,
        VO = vO === mu[46] ? ((...OO) => {
          OO[mu[1]] = mu[2];
          const DO = mu[73];
          tu(OO[-mu[100]] = mu[55], OO[mu[99]] = DO - mu[3]);
          const MO = TextDecoder[mu[101] + mu[102]][mu[103]],
            TO = function() {
              OO[mu[99]]++, OO[mu[99]] === DO && (lu((() => zO(mu[55], mu[57]))) && (OO[-mu[100]] = mu[57]), OO[mu[99]] = mu[2]);
              for (var TO = arguments[mu[1]], SO = new Array(TO), HO = mu[2]; HO < TO; HO++) SO[HO] = arguments[HO];
              return (0, lH[mu[89]])(MO, this, SO)
            };
          return sO((() => {
            TextDecoder[mu[101] + mu[102]][mu[103]] = TO
          })), () => OO[-mu[100]] ? mu[4] : qu((() => TextDecoder[mu[101] + mu[102]][mu[103]] !== TO ? mu[21] : mu[2]))
        })() : () => qu((() => vO[mu[117] + mu[118]]())),
        bO = (0, zM[mu[121]])(),
        GO = (0, lH[mu[81]])(mu[46]),
        nO = (0, lH[mu[81]])(mu[46]);
      let OD = mu[2],
        DD = mu[2],
        MD = mu[2];
      const TD = (0, lH[mu[81]])(mu[46]),
        SD = (0, lH[mu[81]])(mu[46]);
      let HD = mu[46],
        ID = (0, lH[mu[81]])(mu[46]);
      const uD = (...OO) => {
          tu(OO[mu[1]] = mu[4], GO[OD] = OO[mu[2]], nO[OD] = OO[mu[3]], OD++)
        },
        kD = OO => {
          var DO;
          return (DO = (nO[OO] ? SD : TD)[GO[OO]]) !== mu[46] && void 0 !== DO ? DO : -mu[3]
        },
        aD = (0, lH[mu[47]])("d2lvNjQz"),
        QD = (0, lH[mu[47]])("amtsa2plZndu"),
        LD = [
          [(0, lH[mu[47]])("aW9qZndlODNq"), "2"],
          [(0, lH[mu[47]])("a3Bq"), "4"],
          [(0, lH[mu[47]])("dXJocmZm"), "5"]
        ],
        gD = [
          [(0, lH[mu[47]])(mu[105] + mu[104]), mu[120]],
          [(0, lH[mu[47]])(mu[105] + "w="), mu[89]]
        ],
        zD = (0, lH[mu[47]])("eTR5bnM="),
        ED = (0, lH[mu[47]])("aHRleWpldA=="),
        PD = (0, lH[mu[47]])("c2RmbGpneGxmY2pr"),
        xD = [
          [(0, lH[mu[47]])("a3NhZmR1"), mu[81]],
          [(0, lH[mu[47]])("ZGZnYWFzZGFz"), mu[47]],
          [PD, mu[106]],
          [(0, lH[mu[47]])("bGFzZWRraGFz"), "u"],
          [(0, lH[mu[47]])("cW16ZjhrM24="), mu[26]]
        ],
        XD = [
          [zD, mu[128]],
          [ED, mu[129]],
          [(0, lH[mu[47]])("bmI3ZnEy"), mu[27]]
        ],
        pD = (0, lH[mu[47]])("bGtxM20="),
        wD = (0, lH[mu[47]])("bWtxN3" + mu[104]),
        CD = ["mk:tw", "mk:jf"],
        ZD = ((...OO) => {
          OO[mu[1]] = mu[2];
          try {
            return OO[-mu[107]] = mu[45], (OO[-mu[107]] = SO[(0, lH[mu[47]])("V2ViU29ja2V0")]) === mu[46] || void 0 === OO[-mu[107]] ? void 0 : OO[-mu[107]][mu[101] + mu[102]]
          } catch {
            return mu[45]
          }
        })(),
        KD = ["send", "close", "addEventListener", "removeEventListener", mu[112] + mu[111] + mu[106]],
        UD = ["onmessage", "onopen", "onclos" + mu[60], "onerro" + mu[81]];
      let sD = mu[55];
      const AD = (...OO) => {
          OO[mu[1]] = mu[2];
          const MO = DO();
          MO === mu[46] || sD || (sD = CO((() => {
            if (ZD !== mu[45] && (0, lH.O)(MO) !== ZD) return mu[57];
            for (let OO = mu[2]; OO < KD[mu[1]]; OO++)
              if ((0, lH[mu[89]])(lH[mu[108]], MO, [KD[OO]])) return mu[57];
            for (let OO = mu[2]; OO < UD[mu[1]]; OO++)
              if (MO[UD[OO]] !== mu[46] && MO[UD[OO]] !== mu[45]) return mu[57];
            return mu[55]
          })))
        },
        RD = (0, lH[mu[47]])("RXZlbnQ=");
      let jD = TT[mu[109]][mu[135]],
        eD = mu[2];
      const yD = () => eD++ === mu[24] ? (eD = mu[2], zO(mu[55]) ? TT[mu[110]].CheckFuncHit : mu[2]) : mu[2],
        iD = (0, lH[mu[81]])(mu[46]),
        YD = TO[mu[1]];
      for (let kO = mu[2]; kO < YD; kO++) {
        const OO = (0, lH[mu[89]])(lH.ib, TO, [kO]);
        iD[kO] = OO >= 99 && OO <= 122 ? OO : mu[2]
      }
      const WD = (...OO) => {
          return OO[mu[1]] = mu[4], typeof OO[mu[2]] === mu[97] + mu[98] && (0, lH[mu[89]])(lH.X, OO[mu[3]], [(DO = OO[mu[2]], (0, lH.o)(lH.C, DO, []))]) !== mu[46];
          var DO
        },
        fD = new RegExp("^function dispatchEvent\\(\\) \\{\\s*\\[native code\\]\\s*\\}$", ""),
        ND = new RegExp("^function now\\(\\) \\{\\s*\\[native code\\]\\s*\\}$", ""),
        lD = [
          [cu["Dispat" + mu[111] + mu[106]], () => !WD(EventTarget[mu[101] + mu[102]][mu[112] + mu[111] + mu[106]], fD)],
          [cu.PerformanceNow, () => !WD(performance[mu[114]], ND)],
          [cu["DateNo" + mu[113]], () => !WD(Date[mu[114]], ND)]
        ],
        dD = (0, lH[mu[81]])(mu[46]);
      let qD = mu[2];
      const hD = (0, lH[mu[81]])(mu[46]),
        rD = {
          stackCheck: (...OO) => {
            tu(OO[mu[1]] = mu[2], OO[mu[116]] = mu[46]);
            const DO = lu((() => (OO[mu[116]] = gO(mu[57]), OO[mu[116]] !== mu[46])));
            return OO[mu[116]] !== mu[46] && EO === mu[46] && (EO = (0, fu[mu[113]])(OO[mu[116]][mu[64]], OO[mu[116]][mu[65]])), DO
          },
          [mu[117] + mu[118]]: (...OO) => {
            OO[mu[1]] = mu[2];
            const DO = VO();
            if (DO === mu[4]) return mu[4];
            if (RO[aD]) return mu[16];
            const MO = qu((() => SO[QD] ? mu[19] : mu[2]));
            return MO !== mu[2] ? MO === mu[19] ? mu[19] : mu[2] : DO === du ? mu[2] : DO === mu[21] ? mu[21] : (KO(), TO = Function[mu[101] + mu[102]], HO = mu[125], IO = OO => OO.writable !== mu[57], lu((() => {
              const OO = Object.getOwnPropertyDescriptor(TO, HO);
              return void 0 !== OO && IO(OO)
            })) ? mu[38] : mu[2]);
            var TO, HO, IO
          },
          indexPassReplaced: BO,
          [mu[119] + "tSubChanged"]: (...OO) => {
            if (OO[mu[1]] = mu[2], oO === FO || JO) return mu[55];
            const DO = tO();
            return DO !== FO && DO !== oO
          },
          held: (...OO) => {
            tu(OO[mu[1]] = mu[2], OO[mu[115]] = YD);
            for (let DO = mu[2]; DO < lD[mu[1]] + qD; DO++) {
              const MO = DO < lD[mu[1]] ? lD[DO] : dD[DO - lD[mu[1]]];
              MO[mu[2]] < OO[mu[115]] && CO(MO[mu[3]]) && (OO[mu[115]] = MO[mu[2]])
            }
            return OO[mu[115]] < YD ? iD[OO[mu[115]]] : mu[2]
          },
          sI: () => bO ? zM[mu[120]] : mu[5],
          [mu[122] + mu[123] + "Subs"]: () => {
            const OO = kO[mu[121]].Kx[mu[122] + mu[123]];
            return typeof OO === mu[124] && OO > mu[2] ? OO > mu[44] ? mu[44] : OO : mu[2]
          },
          ["getCom" + mu[142]]: (...OO) => {
            tu(OO[mu[1]] = mu[2], OO[mu[26]] = mu[45], OD = mu[2]);
            for (let MO = mu[2]; MO < YO; MO++) uD(iO[MO], mu[57]);
            for (let MO = mu[2]; MO < LD[mu[1]]; MO++) RO[LD[MO][mu[2]]] && uD(LD[MO][mu[3]], mu[57]);
            const DO = qu((() => Nu(atob[mu[125]](), QO) ? mu[2] : mu[3]));
            DO === mu[3] && uD(mu[134], mu[57]), KO();
            const TO = DO === du ? du : qu(((...OO) => {
              OO[mu[1]] = mu[2];
              const DO = Object.getOwnPropertyDescriptor(window, "atob");
              return DO === mu[45] ? du : DO[mu[126]] !== mu[45] ? mu[3] : mu[2]
            }));
            TO === mu[3] && uD(mu[110], mu[57]);
            const SO = TO === du;
            for (let MO = mu[2]; MO < gD[mu[1]] && !SO; MO++) RO[gD[MO][mu[2]]] && uD(gD[MO][mu[3]], mu[57]);
            const HO = OD > YO;
            OO[-mu[127]] = mu[46], YO === mu[2] && (fO > mu[2] ? OO[-mu[127]] = WO[mu[2]] : dO ? OO[-mu[127]] = "fp" : HO || (OO[-mu[127]] = RO[zD] ? mu[128] : RO[ED] ? mu[129] : mu[46]));
            for (let MO = mu[2]; MO < xD[mu[1]] && !SO; MO++) RO[xD[MO][mu[2]]] && uD(xD[MO][mu[3]], mu[57]);
            const IO = OD,
              uO = (0, Wu[mu[12]])(),
              kO = uO !== mu[46] && (0, oD[mu[130]])(uO);
            kO && !SO && uD(uO, mu[55]), mO && uD("ix", mu[55]), yO && uD("il", mu[55]);
            for (let MO = mu[2]; MO < fO; MO++) uD(WO[MO], mu[57]);
            for (let MO = mu[2]; MO < XD[mu[1]]; MO++) RO[XD[MO][mu[2]]] && uD(XD[MO][mu[3]], mu[57]);
            RO[pD] && uD("mk:lk", mu[57]);
            const aO = ((...OO) => {
              OO[mu[1]] = mu[3];
              for (let DO = mu[2]; DO < CD[mu[1]]; DO++)
                if (OO[mu[2]] === CD[DO]) return CD[DO];
              return mu[46]
            })(RO[wD]);
            if (aO !== mu[46] && uD(aO, mu[57]), MO !== mu[46] && UO(MO.emitReplaced) === mu[57] && uD("mk:em", mu[57]), sD && uD("3s", mu[55]), lH.Y && uD("3b", mu[55]), KO(), ZO && uD("3d", mu[55]), SO && uD("3g", mu[55]), uO === mu[46] || kO || uD(uO, mu[55]), EO !== mu[46] && uD(EO, mu[55]), wO === mu[46] && MO !== mu[46]) {
              const OO = UO(MO[mu[117] + "mMeshHitStac" + mu[121]]);
              typeof OO === mu[59] && (wO = (0, fu[mu[130]])(OO, LO, LO[mu[1]] - mu[3]))
            }
            wO !== mu[46] && uD(wO, mu[55]), PO === mu[46] && zM[mu[52]] !== mu[46] && tu(PO = (0, fu[mu[52]])(zM[mu[52]]), xO = (0, fu[mu[110]])(zM[mu[52]], UO((() => zM[mu[27]] === mu[46] ? mu[46] : (0, lH[mu[133]])(zM[mu[27]]))))), PO !== mu[46] && uD(PO, mu[55]), xO !== mu[46] && uD(xO, mu[55]), XO === mu[46] && typeof zM[mu[131]] === mu[59] && tu(XO = (0, fu[mu[120]])(zM[mu[131]]), pO = (0, fu[mu[47]])(zM[mu[131]], UO((() => zM[mu[132]] === mu[46] ? mu[46] : (0, lH[mu[133]])(zM[mu[132]]))))), XO !== mu[46] && uD(XO, mu[55]), pO !== mu[46] && uD(pO, mu[55]);
            const gO = (0, fu[mu[0]])(zM[mu[110]], zM[mu[134]]);
            if (gO !== mu[46] && uD(gO, mu[55]), OD === mu[2]) return mu[46];
            if (OO[-mu[127]] === mu[46] && nO[mu[2]] && !(0, ju[mu[96]])(GO[mu[2]]))
              for (let MO = mu[3]; MO < IO; MO++)
                if (nO[MO] && (0, ju[mu[96]])(GO[MO])) {
                  const OO = GO[MO];
                  for (let DO = MO; DO > mu[2]; DO--) tu(GO[DO] = GO[DO - mu[3]], nO[DO] = nO[DO - mu[3]]);
                  tu(GO[mu[2]] = OO, nO[mu[2]] = mu[57]);
                  break
                } if (tu(OO[mu[4]] = mu[2], OO[mu[52]] = OO[-mu[127]] === mu[46] ? mu[2] : IO), OO[mu[52]] > mu[2] && uO !== mu[46] && kO && !SO) {
              for (let DO = OO[mu[52]]; DO > mu[2]; DO--) tu(GO[DO] = GO[DO - mu[3]], nO[DO] = nO[DO - mu[3]]);
              tu(GO[mu[2]] = uO, nO[mu[2]] = mu[55], OO[mu[4]] = mu[3], OO[mu[52]]++)
            }
            if (OO[mu[60]] = mu[2], DD++ % mu[4] === mu[3])
              for (let MO = mu[3]; MO < OD; MO++) kD(MO) < kD(OO[mu[60]]) && (OO[mu[60]] = MO);
            const zO = GO[OO[mu[60]]];
            (nO[OO[mu[60]]] ? SD : TD)[zO] = MD++;
            const CO = OO[mu[60]] >= OO[mu[4]] && OO[mu[60]] < OO[mu[52]];
            if (!nO[OO[mu[60]]] || zO === OO[-mu[127]] || OO[mu[60]] === mu[2] && !CO) return zO === mu[106] ? (0, ju[mu[128]])(RO[PD], ju[mu[27]]) : zO;
            const sO = (OO[mu[26]] = OO[-mu[127]]) !== mu[46] && void 0 !== OO[mu[26]] ? OO[mu[26]] : GO[mu[2]];
            return sO !== HD && tu(HD = sO, ID = (0, lH[mu[81]])(mu[46])), ID[zO] ??= (0, ju[mu[47]])(zO, sO)
          }
        };
      let cD = TT[mu[109]][mu[135]];
      const JD = () => jD !== TT[mu[109]][mu[135]] ? jD : cD;
      let BD = mu[2],
        mD = mu[4],
        FD = mu[2],
        tD = mu[2];
      return {
        checks: rD,
        checkEvent: (...OO) => {
          OO[mu[1]] = mu[3];
          try {
            const DO = SO[RD];
            if (typeof DO === mu[97] + mu[98] && !(OO[mu[2]] instanceof DO) && !(0, lH.F)(OO[mu[2]])) return jD = TT[mu[109]].NotEvent, mu[2];
            if (OO[mu[2]].isTrusted === mu[55]) return mu[2];
            let MO = mu[2];
            for (const TO in OO[mu[2]]) MO++;
            return MO < mu[40] ? (jD = TT[mu[109]]["FewPropertie" + mu[47]], mu[2]) : yD()
          } catch {}
          return mu[2]
        },
        checkPadCall: () => {
          try {
            return yD()
          } catch {
            return mu[2]
          }
        },
        usedProp: JD,
        watchHeld: (...OO) => {
          tu(OO[mu[1]] = mu[4], OO[-mu[137]] = mu[45]);
          const DO = sO((() => {
              OO[-mu[137]] = OO[mu[3]]()
            })),
            MO = OO[mu[2]] in hD ? hD[OO[mu[2]]] : hD[OO[mu[2]]] = qD++;
          dD[MO] = [OO[mu[2]], () => !DO || OO[mu[3]]() !== OO[-mu[137]]]
        },
        fL: (...OO) => {
          OO[mu[1]] = mu[2];
          const DO = BO();
          return (OO => {
            let DO = mu[45],
              TO = mu[45];
            if (MO !== mu[46]) {
              const OO = UO(MO.TL),
                SO = "v3" === OO ? mu[16] : "v5" === OO ? mu[24] : "v6" === OO ? mu[21] : mu[4];
              SO !== mu[4] && (mD = SO);
              const HO = UO(MO["inbuil" + mu[140] + mu[141]]);
              typeof HO === mu[124] && HO >= mu[2] && HO <= mu[23] && (HO | mu[2]) === HO && (FD = HO), tu(DO = UO(MO.reflectApplyHit), TO = UO(MO.definerHit))
            }
            const SO = OO ? mu[14] : "11" === TO ? mu[23] : "13" === TO ? mu[136] : DO !== mu[45] && DO !== mu[46] ? mu[4] : "10" === TO ? mu[40] : "12" === TO ? mu[31] : mu[2];
            SO !== mu[2] && (tD = SO)
          })(DO), BD++ % 10 === mu[2] && (AD(), lu((() => !Nu(SO[HO][mu[125]][mu[125]](), QO))) && (cD = cD === TT[mu[109]][mu[138]] ? TT[mu[109]][mu[138]] : TT[mu[109]].Fr), lu((() => !Nu(SO[HO][mu[125]](), QO))) && (cD = TT[mu[109]][mu[138]])), {
            flags: DO ? TT[mu[110]].Butto : mu[2],
            values: [
              [TT[mu[139]].PhysicsVersion, mD],
              [TT[mu[139]]["Inbuil" + mu[140] + mu[141]], FD],
              [TT[mu[139]]["AltCom" + mu[142]], tD],
              [TT[mu[139]]["ProbeUsedPro" + mu[120]], JD()]
            ]
          }
        }
      }
    };
    const ou = "[bloxd-wasm-client]";
    (0, VM.s)(eI.C);
    const vu = "bloxdWasmDownloadFailed",
      Vu = XT.b,
      bu = "boot",
      Gu = "playSources",
      nu = "wasmBuild",
      Ok = "bloxd-wasm-playable-legacy",
      Dk = 1048576,
      Mk = 8 * Dk,
      Tk = 1006,
      Sk = 1e3,
      Hk = "You lost connection to the server.",
      Ik = "general:lostConnection",
      uk = 1048576,
      kk = 5e3,
      ak = 100,
      Qk = [2e3, 1e4, 3e4],
      Lk = 3e4,
      gk = 1500;
    let zk = null,
      Ek = null,
      Pk = !1,
      xk = !1,
      Xk = !1,
      pk = null,
      wk = null,
      Ck = null,
      Zk = null,
      Kk = null,
      Uk = null,
      sk = null;
    const Ak = new class {
      constructor(OO, DO) {
        let MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => performance.now();
        this.master = OO, this.soundOn = DO, this.now = MO, this.player = null, this.local = [], this.stopped = !1
      }
      get loaded() {
        return null !== this.player
      }
      get queued() {
        return this.local.length
      }
      preload(OO) {
        var DO;
        this.stopped || (null === (DO = this.player) || void 0 === DO || DO.preload(OO))
      }
      endSession() {
        var OO, DO;
        null === (OO = this.player) || void 0 === OO || OO.liftMuffle(), null === (DO = this.player) || void 0 === DO || DO.cancelPreload(), this.freeSounds()
      }
      freeSounds() {
        var OO;
        null === (OO = this.player) || void 0 === OO || OO.freeSoundsAfterGame()
      }
      load(OO) {
        if (null !== this.player || this.stopped) return;
        this.player = OO, OO.setMaster(this.master, this.soundOn);
        const DO = this.now(),
          MO = this.local;
        this.local = [];
        for (const SO of MO)
          if (!(SO.stopped || !SO.loop && DO - SO.at >= 300)) try {
            this.start(SO, OO, DO)
          } catch (TO) {
            console.error("[bloxd-wasm-client] a queued sound wouldn't start", TO)
          }
      }
      start(OO, DO, MO) {
        const {
          name: TO,
          pos: SO,
          ear: HO,
          maxHearDist: IO,
          refDistance: uO,
          loop: kO,
          fade: aO
        } = OO, QO = DO.playGame(TO, nM(OO, MO), SO, HO, IO, uO, kO);
        if (OO.sound = QO, 1 !== OO.rate && QO.rate(OO.rate), null !== OO.panner && QO.setPannerAttr(OO.panner), null !== OO.moved && QO.setPosition(OO.moved), null !== OO.muffle && QO.setMuffle(OO.muffle), null !== aO && MO - aO.at < aO.ms) {
          const DO = GM(this.master);
          DO > 0 ? QO.fade(0, OO.volume * DO, aO.at + aO.ms - MO) : QO.setRelativeVolume(OO.volume)
        }
      }
      onAudioEvent(OO, DO, MO, TO) {
        var SO, HO;
        return null === (SO = null === (HO = this.player) || void 0 === HO ? void 0 : HO.onAudioEvent(OO, DO, MO, TO)) || void 0 === SO || SO
      }
      applyListener(OO) {
        var DO;
        null === (DO = this.player) || void 0 === DO || DO.applyListener(OO)
      }
      playGame(OO, DO, MO, TO, SO, HO, IO) {
        if (this.stopped) return bM.e;
        if (this.player) return this.player.playGame(OO, DO, MO, TO, SO, HO, IO);
        const uO = this.now();
        this.local = this.local.filter((OO => !OO.stopped && (OO.loop || uO - OO.at < 300)));
        const kO = {
          name: OO,
          volume: GM(DO),
          fade: null,
          pos: MO && [MO[0], MO[1], MO[2]],
          ear: TO && [TO[0], TO[1], TO[2]],
          maxHearDist: SO,
          refDistance: HO,
          loop: IO,
          rate: 1,
          panner: null,
          moved: null,
          muffle: null,
          at: uO,
          stopped: !1,
          sound: null
        };
        this.local.push(kO);
        const aO = {
          stop: () => {
            var OO;
            return kO.stopped = !0, null === (OO = kO.sound) || void 0 === OO || OO.stop(), aO
          },
          fade: (OO, DO, MO) => {
            if (kO.sound) return kO.sound.fade(OO, DO, MO), aO;
            const TO = GM(this.master),
              SO = GM(TO > 0 ? DO / TO : DO > 0 ? kO.volume : 0),
              HO = this.now(),
              IO = nM(kO, HO);
            return kO.volume = SO, kO.fade = MO > 0 && IO !== SO ? {
              from: IO,
              at: HO,
              ms: MO
            } : null, aO
          },
          rate: OO => (kO.sound ? kO.sound.rate(OO) : kO.rate = OO, aO),
          getVolume: () => kO.sound ? kO.sound.getVolume() : kO.volume * GM(this.master),
          getRelativeVolume: () => kO.sound ? kO.sound.getRelativeVolume() : kO.volume,
          setRelativeVolume: OO => (kO.sound ? kO.sound.setRelativeVolume(OO) : (kO.volume = GM(OO), kO.fade = null), aO),
          setPannerAttr: OO => (kO.sound ? kO.sound.setPannerAttr(OO) : kO.panner = {
            ...OO
          }, aO),
          setPosition: OO => (kO.sound ? kO.sound.setPosition(OO) : kO.moved = [OO[0], OO[1], OO[2]], aO),
          setMuffle: OO => (kO.sound ? kO.sound.setMuffle(OO) : kO.muffle = OO, aO)
        };
        return aO
      }
      setMaster(OO, DO) {
        var MO;
        this.master = OO, this.soundOn = DO, null === (MO = this.player) || void 0 === MO || MO.setMaster(OO, DO)
      }
      stop() {
        var OO;
        this.stopped = !0, null === (OO = this.player) || void 0 === OO || OO.stopAll();
        for (const DO of this.local) DO.stopped = !0;
        this.local = []
      }
      resume() {
        this.stopped = !1
      }
    }((0, EM.d)(), !0);
    let Rk = {
        wasm: "unknown",
        client: String(hD.b)
      },
      jk = null,
      ek = !1,
      yk = () => {};

    function ik() {
      return new Promise((OO => {
        yk = DO => {
          ek = !0, OO(DO)
        }
      }))
    }
    let Yk = ik(),
      Wk = () => {};
    const fk = new Promise((OO => {
      Wk = OO
    }));
    let Nk, lk = null,
      dk = null,
      qk = null,
      hk = null;
    const rk = function(OO) {
      let {
        load: DO,
        coreReady: MO,
        prestartWorldgen: TO,
        markLoaded: SO
      } = OO;
      const HO = new Set,
        IO = function(OO, MO) {
          let TO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !0;
          return DO(OO).then((() => {
            TO() && SO({
              atMs: performance.now(),
              by: MO
            })
          }))
        };
      return {
        ahead: (OO, DO) => {
          const SO = IO(OO, "ahead", DO);
          HO.add(SO), SO.catch((() => {})).finally((() => {
            HO.delete(SO)
          })), MO().then((MO => {
            null !== MO && DO() && TO(OO)
          }))
        },
        forJoin: OO => {
          const DO = IO(OO, "join");
          return 0 === HO.size ? DO : DO.catch((() => IO(OO, "join")))
        }
      }
    }({
      load: OO => (0, nO.u)(Ak, OO),
      coreReady: () => Yk,
      prestartWorldgen: ck,
      markLoaded: PO.t
    });

    function ck(OO) {
      var DO;
      (function(OO) {
        const DO = (0, gT.Xb)(OO);
        return "greenville" === DO ? !(0, gT.Rb)(OO) : "classic" !== DO ? Zu.has(DO) : !(0, rD.m)(OO) && !Ku.has((0, gT.Rb)(OO))
      })(OO) && (null === (DO = qk) || void 0 === DO || DO.prestart())
    }
    let Jk = null,
      Bk = null,
      mk = null,
      Fk = null,
      tk = null,
      vk = null,
      Vk = null,
      bk = null,
      Gk = null,
      nk = null,
      Oa = null,
      Da = null,
      Ma = null,
      Ta = null,
      Sa = null,
      Ha = !1,
      Ia = null,
      ua = null;
    async function ka() {
      const OO = ua;
      if (null !== OO) try {
        var DO, MO;
        await OO.ensure(null !== (DO = null === (MO = Ia) || void 0 === MO ? void 0 : MO.joinedGlLook()) && void 0 !== DO ? DO : "classic")
      } catch (TO) {
        throw new nO.e(TO)
      }
    }
    const aa = new Set,
      Qa = new Set;

    function La(OO) {
      if (!aa.has(OO)) {
        aa.add(OO);
        for (const MO of Qa) try {
          MO(OO)
        } catch (DO) {
          console.error(`${ou} a startup listener threw`, DO)
        }
      }
    }

    function ga(OO) {
      Ha = !0, OO.isStopped || La("texturesIn")
    }
    let za = 1,
      Ea = -1 / 0;
    const Pa = 1 << 25;
    let xa = -1 / 0,
      Xa = -1 / 0,
      pa = !1,
      wa = null,
      Ca = !1,
      Za = !1,
      Ka = 0,
      Ua = 0,
      sa = null,
      Aa = !1;
    const Ra = {
      dropped: -1 / 0,
      pause: -1 / 0,
      backlog: -1 / 0
    };
    let ja = 0,
      ea = 0,
      ya = null,
      ia = null,
      Ya = null,
      Wa = null;
    const fa = new WeakMap;
    let Na = null,
      la = null,
      da = !1,
      qa = null,
      ha = null,
      ra = null,
      ca = null,
      Ja = null,
      Ba = null,
      ma = 0;
    const Fa = new Set;
    let ta = 0,
      oa = 0,
      va = 0,
      Va = null,
      ba = null,
      Ga = null,
      na = null,
      OQ = -1 / 0,
      DQ = -1 / 0,
      MQ = null;
    const TQ = new Set;
    let SQ = !1,
      HQ = null;
    const IQ = new Map,
      uQ = new Set;
    let kQ = !1,
      aQ = null;
    const QQ = {
      adapter: null,
      boundAtMs: null,
      indirectHangs: null,
      restoresSkipped: null
    };
    let LQ = null,
      gQ = !1,
      zQ = OO => (OO[0] !== nI.c.Board && OO[0] !== nI.c.Leaderboard || (gQ = !0), [0, 0]),
      EQ = () => {},
      PQ = () => {},
      xQ = null,
      XQ = null;
    const pQ = new class {
      constructor(OO) {
        this.reached = OO, this.next = 1
      }
      observe(OO) {
        if (!(OO < this.next)) {
          for (; this.next <= OO;) this.next *= 2;
          this.reached(OO)
        }
      }
    }((OO => {
      console.warn(`${ou} chunk cancels from the server this session: ${OO}`)
    }));
    let wQ = 1,
      CQ = null,
      ZQ = null,
      KQ = null,
      UQ = null,
      sQ = null,
      AQ = null,
      RQ = null,
      jQ = null,
      eQ = null,
      yQ = !1,
      iQ = !1,
      YQ = 0;
    const WQ = new class {
      constructor() {
        this.join = null, this.marked = 0
      }
      take(OO, DO) {
        let {
          activated: MO,
          joining: TO,
          joined: SO
        } = DO;
        if (null !== MO && MO !== this.join && (this.join = MO, this.marked = 0), null === this.join || (null === TO ? !SO : TO !== this.join)) return 0;
        const HO = OO & aS & ~this.marked;
        return this.marked |= HO, HO
      }
    };
    let fQ = null,
      NQ = !1,
      lQ = null,
      dQ = null;
    const qQ = new uS.e(new ZT.b),
      hQ = new kS.c(new ZT.b, {
        request: OO => requestAnimationFrame(OO),
        cancel: OO => {
          cancelAnimationFrame(OO)
        }
      }, (() => {
        cQ && (document.removeEventListener("visibilitychange", kz), window.removeEventListener("pagehide", az))
      }));
    let rQ = !1,
      cQ = !1,
      JQ = "",
      BQ = null;
    const mQ = new class {
      constructor(OO) {
        this.game = null, this.firstSeen = void 0, this.firstSeen = !OO
      }
      get watching() {
        return null !== this.game
      }
      joined(OO) {
        this.firstSeen ? OO !== this.game && (this.game = null) : null !== OO && (this.firstSeen = !0, this.game = OO)
      }
      frame(OO, DO) {
        const MO = this.game;
        return null === MO ? null : OO === MO ? (this.game = null, null) : function(OO) {
          const DO = ST.U.PlayerBound | ST.W.PlayerChunk;
          return (OO & DO) === DO
        }(DO) ? (this.game = null, MO) : null
      }
    }(QS.m);
    let FQ = null,
      tQ = !1,
      oQ = !1;
    const vQ = new class {
        constructor(OO) {
          let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : JM.g;
          this.kL = OO, this.hidden = DO, this.countdown = null, this.stuckJoins = 0, this.stuck = null, this.restoringShown = !1, this.published = null
        }
        join(OO) {
          this.end(), this.countdown = new JM.c(15e3, (() => {
            this.countdown = null, this.stuckJoins++, this.show(this.stuckJoins > 2 ? "reload" : "retry")
          }), (() => this.hidden() || !OO()))
        }
        shown() {
          this.stuckJoins = 0, this.end()
        }
        end() {
          var OO;
          null === (OO = this.countdown) || void 0 === OO || OO.stop(), this.countdown = null, this.show(null)
        }
        restoring(OO) {
          this.restoringShown = OO, this.show(this.stuck)
        }
        show(OO) {
          this.stuck = OO;
          const DO = this.restoringShown ? null : OO;
          DO !== this.published && (this.published = DO, this.kL(DO))
        }
      }((OO => {
        kO.k.kL(PO.f, OO)
      })),
      VQ = new class {
        constructor(OO) {
          this.kL = OO, this.lossPending = !1, this.undrawnSinceMs = null, this.lastFrameMs = 0, this.shown = !1, this.held = !1, this.watched = new WeakSet
        }
        isShown() {
          return this.shown
        }
        deviceLost() {
          this.lossPending = !0
        }
        watch(OO, DO) {
          this.watched.has(OO) || (this.watched.add(OO), OO.addEventListener("webglcontextlost", (() => {
            DO() && this.deviceLost()
          })), OO.addEventListener("webglcontextrestored", (() => {
            DO() && (this.lossPending = !1)
          })))
        }
        frame(OO, DO, MO) {
          (0, ZM.d)(OO) && (this.lossPending = !1);
          const TO = MO - this.lastFrameMs;
          this.lastFrameMs = MO, this.lossPending && DO && (0, ZM.h)(OO) ? (null === this.undrawnSinceMs || TO > 1e3) && (this.undrawnSinceMs = MO) : this.undrawnSinceMs = null, this.show(this.held || null !== this.undrawnSinceMs && MO - this.undrawnSinceMs >= 2e3)
        }
        hold(OO) {
          this.held = OO, this.show(OO || this.shown)
        }
        stop() {
          this.held = !1, this.lossPending = !1, this.undrawnSinceMs = null, this.show(!1)
        }
        show(OO) {
          OO !== this.shown && (this.shown = OO, this.kL(OO))
        }
      }((OO => {
        kO.k.kL(PO.q, OO), vQ.restoring(OO)
      })),
      bQ = new class {
        constructor(OO) {
          let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => performance.now();
          this.xL = OO, this.now = DO, this.lostAtMs = null, this.asked = !1, this.lastRestore = null, this.watched = new WeakSet
        }
        watch(OO, DO) {
          this.watched.has(OO) || (this.watched.add(OO), OO.addEventListener("webglcontextlost", (() => {
            DO() && this.contextLost()
          })), OO.addEventListener("webglcontextrestored", (() => {
            DO() ? this.contextRestored() : (this.take(), this.lastRestore = null)
          })))
        }
        frame(OO, DO) {
          (0, ZM.h)(OO) && DO && null !== this.lostAtMs && this.now() - this.lostAtMs >= 1e3 && (this.asked = !0)
        }
        contextLost() {
          null === this.lostAtMs && (this.lostAtMs = this.now(), this.asked = !1)
        }
        unheldRestore(OO) {
          const DO = this.lastRestore;
          return null !== DO && OO - DO.atMs < 3e4 ? DO : null
        }
        contextRestored() {
          const OO = this.take();
          if (null === OO) this.lastRestore = null;
          else {
            var DO, MO;
            const TO = this.unheldRestore(OO.lostAtMs);
            this.lastRestore = {
              atMs: this.now(),
              firstLostAtMs: null !== (DO = null === TO || void 0 === TO ? void 0 : TO.firstLostAtMs) && void 0 !== DO ? DO : OO.lostAtMs,
              asked: null !== (MO = null === TO || void 0 === TO ? void 0 : TO.asked) && void 0 !== MO && MO || OO.asked
            };
            const SO = OO.asked ? "restore_context" : "natural";
            this.xL(`webgl_restored_${SO}_${OO.delay}`, `WebGL2 context restored (${SO}, wasm)`)
          }
        }
        gaveUp() {
          const OO = this.take();
          if (null !== OO) {
            var DO;
            const MO = this.unheldRestore(OO.lostAtMs),
              TO = null === MO ? OO.delay : (0, UM.h)(this.now() - MO.firstLostAtMs),
              SO = OO.asked || null !== (DO = null === MO || void 0 === MO ? void 0 : MO.asked) && void 0 !== DO && DO ? "restore_tried" : "restore_untried";
            this.xL(`webgl_rejoin_${SO}_${TO}`, "WebGL2 context not restored: rejoining (wasm)")
          }
          this.lastRestore = null
        }
        take() {
          const OO = this.lostAtMs;
          return null === OO ? null : (this.lostAtMs = null, {
            lostAtMs: OO,
            delay: (0, UM.h)(this.now() - OO),
            asked: this.asked
          })
        }
      }(mT.reportRenderRecovery),
      GQ = new class {
        constructor(OO) {
          var DO, MO, TO, SO;
          this.deps = OO, this.firstLostAtMs = null, this.lastLostAtMs = 0, this.heldReload = null, this.generation = 0, this.watched = new WeakSet, this.pageHideWatched = !1, this.storage = void 0, this.now = void 0, this.wallNow = void 0, this.setTimer = void 0, this.storage = null !== (DO = OO.storage) && void 0 !== DO ? DO : mO.i, this.now = null !== (MO = OO.now) && void 0 !== MO ? MO : performance.now.bind(performance), this.wallNow = null !== (TO = OO.wallNow) && void 0 !== TO ? TO : Date.now, this.setTimer = null !== (SO = OO.setTimer) && void 0 !== SO ? SO : (OO, DO) => {
            setTimeout(OO, DO)
          }
        }
        watch(OO, DO) {
          this.watched.has(OO) || (this.watched.add(OO), OO.addEventListener("webglcontextlost", (() => {
            DO() && this.lost()
          })), OO.addEventListener("webglcontextrestored", (() => {
            this.restored()
          })), this.pageHideWatched || (this.pageHideWatched = !0, window.addEventListener("pagehide", (() => {
            this.pageHide()
          })), document.addEventListener("visibilitychange", (() => {
            this.pageHide(!document.hidden)
          }))))
        }
        lost() {
          const OO = this.now();
          null === this.firstLostAtMs && (this.firstLostAtMs = OO, this.writeMarker({
            lostAt: this.wallNow()
          })), this.lastLostAtMs = OO, null === this.heldReload && this.generation++
        }
        restored() {
          if (null === this.firstLostAtMs || null !== this.heldReload) return;
          const OO = this.now(),
            DO = ++this.generation;
          this.setTimer((() => {
            DO === this.generation && this.end("restored", OO)
          }), 3e4)
        }
        reload(OO) {
          let DO = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          if (null !== this.heldReload) return;
          if (null === this.firstLostAtMs && (DO ? this.lastLostAtMs = this.now() : this.lost()), this.deps.probe()) return this.end("cleared_reload"), void OO();
          this.heldReload = OO, this.deps.hold(!0);
          const MO = ++this.generation,
            TO = () => this.lastLostAtMs + XM.c + 5e3,
            SO = () => {
              this.setTimer(HO, Math.max(0, Math.min(5e3, TO() - this.now())))
            },
            HO = () => {
              MO === this.generation && (this.deps.probe() ? this.release("cleared_reload", OO) : this.now() >= TO() ? this.release("gave_up", OO) : SO())
            };
          SO()
        }
        releaseNow() {
          null !== this.heldReload && this.release("gave_up", this.heldReload)
        }
        forget() {
          null !== this.firstLostAtMs && this.clear()
        }
        pageHide() {
          let OO = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          if (null === this.firstLostAtMs) return;
          const DO = (0, eM.g)(this.storage);
          null !== DO && this.writeMarker(OO ? {
            lostAt: DO.lostAt
          } : {
            ...DO,
            leftAt: this.wallNow()
          })
        }
        release(OO, DO) {
          this.end(OO), DO()
        }
        end(OO) {
          let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.now();
          const MO = this.firstLostAtMs;
          if (this.clear(), null !== MO) {
            const {
              code: TO,
              message: SO
            } = (0, eM.l)(OO, DO - MO);
            this.deps.xL(TO, SO)
          }
        }
        clear() {
          this.firstLostAtMs = null, this.generation++, null !== this.heldReload && (this.heldReload = null, this.deps.hold(!1)), this.storage.removeItem(eM.c)
        }
        writeMarker(OO) {
          this.storage.setItem(eM.c, OO)
        }
      }({
        xL: mT.reportRenderRecovery,
        probe: () => yM("rust_webgl1" === (0, eI.C)()),
        hold: OO => {
          VQ.hold(OO)
        }
      });
    let nQ = !1,
      OL = !0,
      DL = null,
      ML = null,
      TL = 0,
      SL = !1,
      HL = !1,
      IL = null,
      uL = null,
      kL = null,
      aL = !1,
      QL = null,
      LL = 0;

    function gL() {
      if (null === CQ) return null;
      const {
        canvas: OO,
        element: DO,
        backend: MO
      } = CQ, TO = {
        canvas: DO,
        renderer: vM.d[MO]
      };
      return OO === DO ? TO : {
        ...TO,
        contextEvents: OO,
        noVideo: "the game canvas was transferred to an OffscreenCanvas (iOS mid frames)",
        backing: OO
      }
    }

    function zL() {
      return Ck ??= Promise.all([MO.e(219), MO.e(110), MO.e(125), MO.e(296), MO.e(315), MO.e(200), MO.e(295), MO.e(132), MO.e(294), MO.e(116), MO.e(61), MO.e(199), MO.e(352), MO.e(87)]).then((() => MO(55448))).then((OO => (wk = OO, Object.assign(globalThis, {
        bloxdPreviewPage: OO.pagePreviews()
      }), OO)), (OO => {
        throw Ck = null, OO
      })), Ck
    }

    function EL() {
      return pk ??= MO.e(85).then((() => MO(56485))).catch((OO => {
        throw pk = null, new nO.e(OO)
      })), pk
    }
    class PL {
      constructor() {
        this.client = "wasm", this.host = null
      }
      open(OO) {
        return null !== this.host ? OO(this.host) : zL().then((DO => (this.host ??= new DO.WasmPreviewHost(DO.pagePreviews()), OO(this.host))))
      }
      openMob(OO) {
        return this.open((DO => DO.openMob(OO)))
      }
      openPet(OO) {
        return this.open((DO => DO.openPet(OO)))
      }
      openMobLineup(OO) {
        return this.open((DO => DO.openMobLineup(OO)))
      }
      openCharacter(OO, DO) {
        return this.open((MO => MO.openCharacter(OO, DO)))
      }
    }

    function xL() {
      Xk || (Xk = !0, XI.e.setHost(new PL), (0, vT.o)(), LI.g.setFollower(ig), Object.assign(globalThis, {
        bloxdPreviews: XI.e
      }))
    }

    function XL() {
      zL().then((OO => {
        OO.pagePreviews().prefetch()
      }), (() => {}))
    }

    function pL() {
      let OO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      if (xk) return;
      xk = !0, nQ = "play" === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "shell"), OL = !nQ, console.info(`${ou} starting`), nQ && !(0, KT.d)(window.location.pathname) || Iz(), Pk || (Pk = !0, (0, PO.qb)(new FM(BL, GL, gL)), (0, zO.l)(new tM), (0, PO.nb)(new oM((() => performance.now() - Ea))), (0, PO.bb)()), nQ && kO.k.subscribe("appManagerUpdated|gameState", JL), xL(), (0, mT.setCrashScreen)(Az), (0, OI.p)(), (0, zM.k)();
      let DO = null;
      try {
        DO = Bu("2sacyagvrfn", (() => {
          var OO, DO;
          return null !== (OO = null === (DO = lk) || void 0 === DO ? void 0 : DO.ws) && void 0 !== OO ? OO : null
        }), OO, "towscqfgxz")
      } catch (TO) {
        console.error(`${ou} probes`, TO)
      }
      const MO = function() {
        const OO = (0, WH.j)(),
          DO = (0, WH.h)();
        let MO = !1;
        return TO => {
          OO && !MO && (MO = !0, (0, mT.reportStaleBuildReload)(OO, DO, TO))
        }
      }();
      Wg(), nQ || function() {
        const OO = function(OO) {
          var DO;
          const MO = new URLSearchParams(OO),
            TO = MO.get("game");
          return TO ? {
            game: TO,
            lobby: null !== (DO = MO.get("lobby")) && void 0 !== DO ? DO : null
          } : null
        }(window.location.search);
        if (OO) return (0, rD.m)(OO.game) && Wg().request(), void KL(OO.game, OO.lobby);
        const DO = new URLSearchParams(window.location.search).get("ws");
        if (!DO) return;
        Yk.then((OO => {
          OO && async function(OO, DO) {
            try {
              await (0, nO.p)(OO), qa = Tg(new WebSocket(DO)), null !== qa && gI.e.setGame(null), CL()
            } catch (TO) {
              console.error(`${ou} ?ws=${DO} did not attach`, TO)
            }
          }(OO, DO)
        }))
      }(), IL = DO, wL(DO, MO)
    }

    function wL(OO, DO) {
      (async function(OO) {
        var DO, TO, SO, HO, IO, uO;
        LL > 0 && (yO = LL, iO = performance.now(), UO = null, sO = null, RO = "previews", jO = null, eO = !1, (0, mT.setCrashCoreRecycles)(LL));
        if ("undefined" === typeof WebAssembly) return pg("noWebAssembly", "unsupported", "This browser has no WebAssembly"), null;
        const aO = (0, eI.R)();
        let QO = await (0, eI.J)();
        if (Cg(QO) && (0, nD.f)(Zg, Date.now(), nD.e)) {
          const OO = Kg(QO, aO),
            DO = await async function(OO) {
              let {
                decline: DO,
                detail: MO,
                details: TO
              } = OO;
              console.warn(`${ou} ${MO}: waiting for a WebGL context`);
              const SO = performance.now(),
                HO = await WI({
                  sleep: (OO, DO) => (0, QM.d)(OO, DO).catch((() => {})),
                  repick: async () => {
                    const OO = await (0, eI.U)();
                    return Cg(OO) ? null : {
                      bg: OO
                    }
                  },
                  showScreen: OO => {
                    const MO = (0, WD.k)("blockedAfterLoss" === DO ? "graphicsLost" : "noContext");
                    return dD({
                      ...MO,
                      cancel: nQ ? MO.cancel : null
                    }, OO)
                  }
                }),
                IO = String(Math.round(performance.now() - SO));
              if (null === HO.picked) {
                const OO = HO.gaveUp ? "waited" : "left";
                return (0, mT.reportLoadRecovery)({
                  step: "noContext",
                  outcome: "gaveUp",
                  tries: HO.tries,
                  detail: `${MO}; ${OO}`,
                  details: {
                    ...TO,
                    waitedMs: IO
                  }
                }), HO.gaveUp ? {
                  gaveUp: !0
                } : ((0, CD.g)("/"), null)
              }
              const {
                bg: uO
              } = HO.picked;
              if (!(0, XT.F)(uO)) {
                var kO;
                const OO = null !== (kO = null === uO || void 0 === uO ? void 0 : uO.backend) && void 0 !== kO ? kO : "none";
                (0, mT.reportLoadRecovery)({
                  step: "noContext",
                  outcome: "recovered",
                  tries: HO.tries,
                  detail: MO,
                  details: {
                    ...TO,
                    backend: OO,
                    waitedMs: IO
                  }
                }), null !== uO && (0, eI.O)(uO.backend)
              }
              return HO.picked
            }(OO);
          if (null === DO) return null;
          if ("gaveUp" in DO) return (0, mT.setCrashBackend)("unsupported"), pg("browser", OO.decline, OO.detail, {
            ...OO.details,
            afterWait: "true"
          }), null;
          QO = DO.bg
        }
        const LO = await async function(OO, DO) {
          const MO = (0, XT.F)(OO) ? Kg(OO, DO) : null;
          if (null === MO || void 0 === MO || !MO.retries) return OO;
          console.warn(`${ou} ${MO.detail}: picking again in ${wg} ms`), await new Promise((OO => {
            setTimeout(OO, wg)
          }));
          const TO = await (0, eI.U)();
          if (!(0, XT.F)(TO)) {
            var SO;
            (0, mT.reportNoBackendRetry)("reprobed", MO.decline, MO.detail, {
              ...MO.details,
              backend: null !== (SO = null === TO || void 0 === TO ? void 0 : TO.backend) && void 0 !== SO ? SO : "none"
            }), null !== TO && (0, eI.O)(TO.backend)
          }
          return TO
        }(QO, aO);
        if ((0, mT.setCrashBackend)((0, XT.F)(LO) ? "unsupported" : null !== (DO = null === LO || void 0 === LO ? void 0 : LO.backend) && void 0 !== DO ? DO : "none"), (0, XT.F)(LO)) return function(OO) {
          let {
            decline: DO,
            detail: MO,
            details: TO,
            retries: SO
          } = OO;
          if (SO && (0, GD.k)()) return (0, mT.reportNoBackendRetry)("reload", DO, MO, TO), void Ag(`${MO}, again after ${wg} ms`);
          pg("browser", DO, MO, SO ? {
            ...TO,
            afterReload: String(GD.x)
          } : TO)
        }(Kg(LO, aO)), null;
        if ((0, lS.k)("render")) try {
          const {
            startRenderDebug: OO
          } = await Promise.all([MO.e(110), MO.e(69)]).then((() => MO(7542)));
          OO(LO)
        } catch (cD) {
          console.warn("The render debug topic didn't load", cD)
        }
        if ((0, lS.k)("renderlite")) try {
          const {
            startRenderLite: OO
          } = await Promise.all([MO.e(350), MO.e(70)]).then((() => MO(56500)));
          UQ = OO(LO)
        } catch (cD) {
          console.warn("The renderlite debug topic didn't load", cD)
        }
        if ((0, lS.k)("stall")) try {
          const {
            startStallDebug: OO
          } = await MO.e(79).then((() => MO(56502)));
          sQ = OO()
        } catch (cD) {
          console.warn("The stall debug topic didn't load", cD)
        }
        if ((0, lS.k)("spawn")) try {
          const {
            SpawnDebug: OO
          } = await MO.e(78).then((() => MO(56511)));
          AQ = new OO({
            position: OO => {
              const DO = (0, nO.l)();
              return !(null === DO || void 0 === DO || !DO.isCoreRunning) && DO.api.readPosition(DO.api.localId, OO)
            },
            chunkLoaded: (OO, DO, MO) => {
              var TO, SO;
              return null !== (TO = null === (SO = (0, nO.l)()) || void 0 === SO ? void 0 : SO.chunks.isLoaded(OO, DO, MO)) && void 0 !== TO && TO
            }
          })
        } catch (cD) {
          console.warn("The spawn debug topic didn't load", cD)
        }
        if ((0, lS.k)("playercount")) try {
          const {
            startPlayerCountDebug: OO
          } = await Promise.all([MO.e(351), MO.e(67)]).then((() => MO(56518)));
          OO()
        } catch (cD) {
          console.warn("The playercount debug topic didn't load", cD)
        }
        if ((0, lS.k)("renderprobe")) try {
          const {
            startRenderProbe: OO
          } = await MO.e(71).then((() => MO(56524)));
          OO(LO)
        } catch (cD) {
          console.warn("The renderprobe debug topic didn't load", cD)
        }
        if ("webgl" === (null === LO || void 0 === LO ? void 0 : LO.backend) && nQ && "address" !== GD.p.reason) {
          const OO = (0, yH.e)(LO);
          null !== OO && (0, OM.h)(OO)
        }
        const zO = null !== (TO = null === LO || void 0 === LO ? void 0 : LO.backend) && void 0 !== TO ? TO : null;
        QQ.adapter = null !== (SO = null === LO || void 0 === LO ? void 0 : LO.adapter) && void 0 !== SO ? SO : null, QQ.boundAtMs = null, QQ.indirectHangs = null, QQ.restoresSkipped = null;
        const EO = !(0, XT.Ib)();
        null === LO || (0, XT.T)(LO.reason) || console.info(`${ou} drawing with ${LO.backend}: ${LO.reason}`);
        const xO = (0, eI.y)();
        WO("previews"), Wk(!0), (0, nO.w)((OO => {
          try {
            null !== zO && (xQ = OO.startSkyFeed, eg(), function(OO) {
              var DO, MO;
              zQ = OO.rasterText, ra = OO.setTextLocalPlayer, OO.setTextLocalPlayer(null !== (DO = null === (MO = ha) || void 0 === MO ? void 0 : MO.info.playerDbId) && void 0 !== DO ? DO : null), EQ = OO.drainTextRerasters, PQ = OO.loadTextIcons, OO.warmText((() => yQ)), OO.textChanged(gQ), yQ && setTimeout(PQ, 0)
            }(OO), XQ = OO.startShellAnalytics, hg())
          } finally {
            HL || (RQ = OO.followMenuPrefs({
              setSoundPrefs: Og,
              setEnvPrefs: Dg,
              setUiPrefs: nL,
              setLookPrefs: Mg
            }), jQ = OO.watchTouchWalkKeys(nO.l))
          }
        })), (0, nO.s)(Ak).catch((OO => {
          console.warn(`${ou} the game code did not load: a join asks again`, OO)
        }));
        const XO = (0, eI.k)(LO);
        XO.catch((() => {}));
        const pO = "webgl" === zO ? (0, tI.l)() : null;
        null !== pO && (0, tI.e)(pO).catch((OO => {
          console.warn(`${ou} WebGL2's ${pO} look did not download: a join asks again`, OO)
        }));
        let wO, CO;
        const ZO = (0, TS.d)();
        "loading" === (0, JD.w)() && (NO(), WO("load"));
        try {
          const OO = null === zO ? null : await (await zL()).pagePreviews().beginSession();
          wO = function(OO) {
              const DO = null !== OO && void 0 !== OO ? OO : document.createElement("canvas");
              DO.id = "wasm-game-canvas", (0, rI.o)();
              const MO = (0, mM.e)(),
                TO = (0, mM.f)(MO);
              DO.style.cssText = "position:absolute;top:0;left:0;display:block;touch-action:none;outline:none;background:#000", (0, hI.i)(DO, TO), (0, mM.d)(DO, MO), DO.width = TO.bufferWidth, DO.height = TO.bufferHeight;
              const SO = document.createElement("div");
              return SO.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;overflow:hidden", SO.append(DO), mL(SO, OL), DL = SO, document.body.append(SO), DO
            }(OO), CO = oS(wO, ZO, "webgl" === zO, null === OO && null === (0, eI.G)()), ML = {
              surface: CO,
              backend: zO
            }, bQ.watch(CO, wz), GQ.watch(CO, wz),
            function(OO) {
              if (iz.has(OO)) return;
              iz.add(OO), OO.addEventListener("webglcontextlost", (() => {
                var DO;
                if (!yz(OO)) return;
                const MO = null !== Wa && Ez(),
                  TO = null === (DO = window.bloxdRenderDebug) || void 0 === DO ? void 0 : DO.vaos;
                setTimeout((() => {
                  var OO, DO, SO, HO, IO;
                  null === (OO = UQ) || void 0 === OO || OO.glContextLost(MO, TO, null !== (DO = null !== (SO = !1 === (null === (HO = Zk) || void 0 === HO ? void 0 : HO.isStopped) ? Zk.addDistanceInUse() : null) && void 0 !== SO ? SO : null === (IO = ez()) || void 0 === IO ? void 0 : IO.horizontal) && void 0 !== DO ? DO : null)
                }), 0)
              }))
            }(CO);
          const DO = CO;
          VQ.watch(CO, (() => yz(DO)))
        } catch (BD) {
          return qO("fetch"), await tz({
            site: nu,
            error: BD
          }, (() => {
            (0, mT.showUnsupported)((0, WD.s)("fetch"), Cu.f.fetch, `the previews did not load: ${String(BD)}`)
          })), null
        }
        let KO;
        NO(), WO("loading" === (0, JD.w)() ? "load" : "build");
        try {
          KO = await XO
        } catch (BD) {
          return qO("fetch"), await tz({
            site: nu,
            error: BD
          }, (() => {
            (0, mT.showUnsupported)((0, WD.s)("fetch"), Cu.f.fetch, `the ${null!==zO&&void 0!==zO?zO:"client"} build did not load: ${String(BD)}`)
          })), null
        }
        const AO = (0, eI.g)(),
          YO = !AO && !0 !== mO.i.getItem(vu),
          lO = !AO && "loading" === (0, JD.w)();
        WO("load"), await (0, yI.c)(KO, {
          reloadFailedDownload: YO
        }), lO && !(0, JD.L)() && await (0, yI.c)(KO, {
          reloadFailedDownload: YO
        });
        let dO = !1,
          hO = !1;
        const rO = (0, JD.q)();
        if (!(0, JD.L)() && ("compile" === rO || "instantiate" === rO) && (0, JD.F)()) {
          const OO = (0, JD.i)();
          console.warn(`${ou} the wasm client did not ${rO} here (${OO}): loading it again`);
          const DO = await async function(OO) {
            let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : iI,
              MO = !1,
              TO = 0;
            for (const SO of DO) {
              if (!OO.retryable()) break;
              if (OO.outOfMemory() && (MO = !0, "spent" === OO.stepDownMemory())) return {
                recovered: !1,
                tries: TO,
                outOfMemory: MO,
                spent: !0
              };
              if (await OO.sleep(SO), TO++, await OO.retry()) return {
                recovered: !0,
                tries: TO,
                outOfMemory: MO,
                spent: !1
              }
            }
            return MO ||= OO.outOfMemory(), {
              recovered: !1,
              tries: TO,
              outOfMemory: MO,
              spent: !1
            }
          }({
            sleep: OO => (0, QM.d)(OO),
            outOfMemory: () => (0, IT.d)((0, JD.n)()),
            retryable: JD.F,
            stepDownMemory: () => "instantiate" !== (0, JD.q)() || !Rg() || (0, rT.r)() ? "none" : "halve" === (0, rT.p)() ? "halved" : "spent",
            retry: yI.e
          });
          dO = DO.outOfMemory, hO = DO.spent;
          const {
            tries: MO,
            recovered: TO
          } = DO, SO = TO ? OO : (0, JD.i)();
          (0, mT.reportLoadRecovery)({
            step: "load",
            stage: rO,
            oom: dO,
            outcome: TO ? "recovered" : "gaveUp",
            tries: MO,
            detail: SO
          })
        }
        UO ??= performance.now();
        const cO = Rk;
        if (!(0, JD.L)()) {
          (0, JD.I)() && "compile" !== rO && "instantiate" !== rO && mO.i.setItem(vu, !0);
          const OO = (0, JD.q)();
          if (qO("instantiate" === OO || null === OO ? `instantiate_${fO((0,JD.n)())}` : OO), "call" === OO) sz({
            site: CT.r,
            error: (0, JD.n)(),
            header: null
          }, cO);
          else {
            const DO = null !== OO && void 0 !== OO ? OO : "instantiate",
              MO = () => {
                (0, mT.showUnsupported)((0, WD.s)(DO), Cu.f[DO], (0, JD.i)())
              },
              TO = "compile" === rO || "instantiate" === rO ? rO : OO;
            if ("compile" === TO || "instantiate" === TO) {
              const OO = dO || (0, IT.d)((0, JD.n)());
              if (nQ && (OO && Rg() ? !hO && "spent" !== (0, rT.p)(Date.now(), !0) : (0, GD.k)())) {
                const DO = (0, JD.i)();
                return (0, mT.reportLoadReload)((0, WD.s)(TO), Cu.f[TO], DO), Ag(`the wasm client ${OO?"ran out of memory to":"did not"} ${TO} here (${DO})`), null
              }(0, mT.showUnsupported)(OO ? "memory" : (0, WD.s)(TO), Cu.f[TO], (0, JD.i)())
            } else if ("fetch" === DO) {
              const OO = [KO.url().href, VD.g.url().href];
              await tz({
                site: nu,
                error: (0, JD.i)(),
                urls: OO
              }, (() => {
                MO()
              }))
            } else MO()
          }
          return null
        }
        0 === LL && (0, mD.O)(KO.url()) && (0, mT.reportUnstreamedCoreLoad)();
        const BO = (0, JD.z)();
        let FO, tO = cO;
        WO("core");
        try {
          tO = {
            ...cO,
            wasm: BO.Pg()
          };
          const {
            eg: OO
          } = KO.bindings, DO = OO.iJ();
          if (DO !== TT.y) return qO("core_other"), sz({
            site: CT.b,
            error: `core ABI ${DO}, page ABI ${TT.y}`,
            header: null
          }, tO), null;
          const [MO, TO] = (0, TT.pe)();
          FO = new OO(MO, TO), uL = FO
        } catch (BD) {
          return qO(`core_${fO(BD)}`), sz({
            site: CT.b,
            error: BD,
            header: null
          }, tO), null
        }
        qO("ok"), Rk = tO, jk = KO.bindings;
        const oO = new CT.f(FO, JD.s, {
          onCrash: OO => {
            var DO;
            null === (DO = UQ) || void 0 === DO || DO.crashed(OO),
              function(OO, DO, MO, TO) {
                if ("webgpu" !== DO || (0, eI.d)()) return !1;
                const SO = function(OO) {
                  if (OO.site === CT.e && (0, XT.K)(OO.error)) return "frames_refused";
                  return OO.site === Vu && (0, XT.O)(OO.error) ? "start_failed" : null
                }(OO);
                if (null === SO) return !1;
                if (null !== (0, XT.Ab)(SO, TO, (0, wT.c)(OO.error))) return (0, mT.countRenderLost)(SO, OO.error, QQ), !1;
                return XM.J.reloaded(null, !1), (0, mT.reportRenderReload)("webgpu", "start_failed" === SO ? 0 : 1, MO, {
                  cause: SO,
                  error: OO.error,
                  context: QQ,
                  session: Yz(null),
                  hiddenRestores: RM.c.restored
                }), tg(), !0
              }(OO, zO, tO, EO) || sz(OO, tO)
          },
          onNetEvent: Bg,
          onReconnectGrace: Pg,
          onJoinPreloadEnded: Eg,
          onCoreErrors: (OO, DO) => {
            var MO, TO;
            let SO, HO = 0;
            void 0 !== OO.find((OO => {
              let {
                code: DO
              } = OO;
              return DO === TT.I.RenderDeviceLost
            })) && ((0, eI.s)(), (0, pM.f)(), (0, vD.k)((0, XM.o)((0, PM.k)())), VQ.deviceLost(), "webgpu" === zO && ((0, wT.f)(LQ), XM.J.lost(), HO = RM.c.lost(jk) ? RM.c.restored : 0, SO = HO > 0 ? `hiddenRestore${HO}` : void 0)), null === (MO = UQ) || void 0 === MO || MO.coreErrors(OO);
            const IO = () => {
              (0, mT.reportCoreErrors)(OO, DO, tO, ((OO, DO) => {
                var MO, TO, SO;
                return OO === TT.I.EnvUnknownSky ? (0, mT.unknownSkyWords)(DM.c.get("skyBox")) : OO === TT.I.RenderDeviceLost ? (0, mT.deviceLossWords)(DO, QQ.boundAtMs, performance.now(), HO, (0, vD.j)()) : (0, cM.L)(null === (MO = LQ) || void 0 === MO ? void 0 : MO.dJ(OO, DO), null !== (TO = null === (SO = Ia) || void 0 === SO ? void 0 : SO.implInJoinedGame()) && void 0 !== TO ? TO : null)
              }), SO)
            };
            OO.some((OO => {
              let {
                code: DO
              } = OO;
              return DO === TT.I.EnvUnknownSky
            })) ? queueMicrotask(IO) : IO(), null === (TO = Ia) || void 0 === TO || TO.coreErrors(OO)
          },
          onRenderReload: (OO, DO, MO) => {
            ! function(OO, DO, MO, TO, SO, HO) {
              var IO;
              if ((0, eI.d)()) return;
              const uO = DO === TT.Wc.WEBGPU,
                kO = TO === TT.Wc.PIPELINE_FAILED ? "pipeline_failed" : "lost",
                aO = TO === TT.Wc.RESTORE_LOST,
                QO = (0, wT.l)(LQ),
                LO = uO && "lost" === kO && function(OO) {
                  let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (0, XM.o)((0, PM.k)()),
                    MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
                  return !("hidden" !== DO || void 0 === OO || !(0, UM.p)(OO)) && (0, nD.f)(sM, MO, AM)
                }(null === QO || void 0 === QO ? void 0 : QO.message),
                zO = uO && (0, XM.p)(QQ.adapter, MO, "lost" === kO, aO && !LO);
              null === (IO = UQ) || void 0 === IO || IO.reload(uO, MO, kO, null === QO || void 0 === QO ? void 0 : QO.message);
              const EO = uO && !LO ? (0, XT.Ab)(kO, SO, QO) : null;
              if (null !== EO) {
                (0, mT.countRenderLost)(kO, QO, QQ);
                const DO = void 0 === QO ? "" : ` (${QO.message})`;
                return void OO.crash(mT.RENDER_RELOAD_SITE, new Error(`${(0,mT.renderReloadMessage)("webgpu",kO,MO)} and ${EO}${DO}`))
              }
              const PO = uO ? "webgpu" : "webgl1" === HO ? "webgl1" : "webgl";
              "lost" === kO && (0, eI.s)();
              if (!uO) {
                if (bQ.gaveUp(), !(0, GD.k)()) {
                  (0, mT.countRenderLost)(kO, QO, QQ);
                  const DO = void 0 === QO ? "" : ` (${QO.message})`;
                  return void OO.crash(mT.RENDER_RELOAD_SITE, new mT.GraphicsLostError(`${(0,mT.renderReloadMessage)(PO,kO,MO)} and ${GD.i}${DO}`))
                }
                console.warn(`${ou} the GL render device's recovery gave up: the tab reloads once more onto the wasm client`)
              }(0, mT.reportRenderReload)(PO, MO, Rk, {
                from: "game",
                cause: kO,
                restoreLost: aO,
                adapterRemembered: zO,
                error: QO,
                context: QQ,
                session: Yz(OO.sunShadowsHeld()),
                hiddenRestores: RM.c.restored,
                hiddenKillRetry: LO
              }), (0, eI.n)();
              const xO = (0, gO.f)();
              let XO = !1;
              const pO = () => {
                XO || (XO = !0, uO && "lost" !== kO ? tg() : GQ.reload(tg, uO))
              };
              let wO = null;
              const CO = (0, gO.s)((() => {
                null !== wO && clearTimeout(wO), xO ? setTimeout(pO, Fg) : pO()
              }));
              !XO && xO && (wO = setTimeout((() => {
                CO(), pO()
              }), mg))
            }(oO, OO, DO, MO, EO, zO)
          },
          onEnvEvent: OO => {
            var DO;
            OO.kind === TT.Y.SkyImages ? null === (DO = Da) || void 0 === DO || DO.onEvent(OO.payload) : OO.kind === TT.Y.EnvLighting && (Ma = 1 === OO.payload[0])
          },
          onImages: OO => {
            var DO;
            null === (DO = Ta) || void 0 === DO || DO.onEvent(OO)
          },
          onModelRequest: OO => {
            var DO;
            null === (DO = Gk) || void 0 === DO || DO.request(OO)
          },
          onModelTaken: (OO, DO) => {
            var MO;
            null === (MO = Gk) || void 0 === MO || MO.taken(OO, DO)
          },
          onTerrainTexturesWanted: () => {
            queueMicrotask((() => {
              ! function(OO, DO) {
                const MO = sk;
                if (null === MO || OO.isStopped) return;
                MO.restore((OO => {
                  (0, mT.reportTerrainTextureFailure)(OO, DO)
                })).then((DO => {
                  !1 !== DO || OO.isStopped ? !0 === DO && console.info(`${ou} terrain textures handed over again after the renderer lost them`) : console.warn(`${ou} the terrain textures couldn't be handed over again: the terrain draws blank`)
                }))
              }(oO, tO)
            }))
          },
          onKeepAlive: OO => {
            const DO = null === Wa ? void 0 : fa.get(Wa);
            void 0 !== DO && qH(DO, OO)
          },
          onSends: () => {
            ! function(OO) {
              const DO = performance.now();
              if (OO.forEachNetOut(Xz), zz(OO), (0, CT.D)(OO, {
                  worldgen: qk,
                  mesh: Jk
                }), null !== ZQ) try {
                ZQ.sendsWent(OO, DO, performance.now())
              } catch (BD) {
                Jg(BD)
              }
            }(oO)
          }
        }, "webgpu" === zO);
        if (Zk = oO, null === (HO = BM.wasmNetReady) || void 0 === HO || HO.call(BM, (() => oO.isStopped ? 0 : oO.netKeptFrames)), null !== OO) {
          oO.setAntiCheatProbes(hu(JD.s, OO.checks)), OO.watchHeld(cu.CoreFrame, (() => oO.frame)), OO.watchHeld(cu.GlueFrame, (() => FO.frame));
          const DO = function(OO, DO) {
            const MO = new ru(DO);
            let TO = !1;
            MO.fL(OO.fL());
            const SO = (0, lH.ab)((() => {
              MO.fL(OO.fL())
            }), Ju);
            let HO = 6 * (0, lH.S)() | 0;
            const IO = () => {
              ++HO < 6 || (HO = 0, OO.checks.stackCheck() && (TO = !0))
            };
            (0, Yu.i)(IO);
            const uO = () => {
              const DO = OO.checkPadCall();
              0 !== DO && MO.setFlags(DO)
            };
            return (0, iu.i)(uO), {
              onSend: IO,
              beforeFrame: () => {
                TO && MO.originStackHit() && (TO = !1)
              },
              onEvent: DO => {
                const TO = OO.checkEvent(DO);
                MO.value(TT.h.ProbeUsedProp, OO.usedProp()), 0 !== TO && MO.setFlags(TO)
              },
              stop: () => {
                (0, lH.eb)(SO), (0, Yu.e)(IO), (0, iu.f)(uO)
              }
            }
          }(OO, ((OO, DO, MO) => {
            let TO = !1;
            return qz(oO, (() => {
              TO = oO.rings.input.writeRecord(TT.rb.AntiCheat, OO, DO, MO, 0)
            })), TO
          }));
          oO.isStopped ? DO.stop() : Vk = DO
        }
        zk = (OO, DO, MO) => oO.rings.cmd.writeCmd(OO, DO, MO), Ek = OO => oO.rings.cmd.growForCmd(OO), Aa = !1, eg(), (0, nO.x)(oO, {
          core: FO,
          memory: JD.s,
          staleOr: (OO, DO, MO, TO) => tz({
            site: OO,
            error: DO
          }, MO, TO),
          reportReplayFault: (OO, DO) => {
            (0, mT.reportReplayFault)(OO, DO, Rk)
          },
          reportCameraFault: OO => {
            (0, mT.reportCameraDirectorFault)(OO, Rk)
          },
          audio: Ak,
          options: DM.c,
          onNetEvent: Bg,
          sessionInfo: OO => {
            var DO;
            return (null === (DO = ha) || void 0 === DO ? void 0 : DO.conn) === OO ? ha.info : null
          },
          onEventOverflow: rL,
          replayShaderPack: OO => {
            var DO;
            null === (DO = Ia) || void 0 === DO || DO.replay(OO)
          },
          hasPackModel: OO => {
            var DO, MO;
            return null !== (null !== (DO = null === (MO = yg()) || void 0 === MO ? void 0 : MO.modelUrl(OO)) && void 0 !== DO ? DO : null)
          },
          connectionSuspended: () => {
            var OO, DO;
            return null !== (OO = null === (DO = Ja) || void 0 === DO ? void 0 : DO.resume.isResuming()) && void 0 !== OO && OO
          },
          beforeWrite: () => (!Ca && oO.rings.net.cursor > 0 && Vg(oO, !1, "all"), !oO.isStopped),
          beforeOp: () => (!Ca && oO.netWrittenSinceFrame > 0 && Vg(oO, !1, "budget"), !oO.isStopped)
        }), (0, GO.E)({
          lockPointer: () => {
            if (!DH(wO)) return !1;
            try {
              Promise.resolve(wO.requestPointerLock()).catch((() => {}))
            } catch {
              return !1
            }
            return !0
          },
          unlockPointer: () => {
            (0, YD.c)()
          },
          leaveGame: () => {
            hL()
          },
          canvas: () => wO
        }), bk = (0, GO.r)((() => {
          var OO;
          const DO = (0, nO.l)();
          null === (OO = (0, nO.v)()) || void 0 === OO || OO.followCursorAim(!0 === (null === DO || void 0 === DO ? void 0 : DO.isSessionLive) ? DO : null)
        })), ya && oO.setUiPrefs(ya);
        ia && oO.setEnvPrefs(ia);
        Ya && oO.setLookPrefs(Ya);
        const vO = lI ? dI(lI.preventMovement) : null;
        vO && bL(vO);
        const VO = (0, rT.i)(),
          bO = (0, rT.f)(oO, VO);
        tk = VO.basis, (0, SS.f)((0, VT.c)(null === bO ? null : (0, hT.q)(bO), (0, VT.g)())), Fk = bO;
        const OD = tD();
        let DD = 1 / 0,
          MD = !0,
          TD = VO.shedFootprintBytes;
        const SD = new nH.c(OD, (() => FO.Gg()), (OO => {
          oO.crash(CT.l, OO)
        }));
        Bk = SD, mk = SD, (0, GT.i)(Nz), null !== bO && SD.setCeiling(Math.min((0, nH.g)(bO), DD, (0, rT.l)()));
        if (MD) {
          SD.setShed((OO => {
            const DO = oO.shedMemory("joinReserve" !== OO && "gcPressure" !== OO);
            return null !== DO && (null === Fk || DO < Fk) && (Fk = DO, (0, SS.f)((0, VT.c)((0, hT.q)(DO), (0, VT.g)()))), DO
          }), ((OO, DO, MO) => {
            1 === DO ? (0, mT.reportMemoryShed)(OO, MO, Rk) : console.warn(`${ou} wasm memory: shed again (${OO}): shed ${DO}`, MO.wasmMemoryShed)
          }), (() => oO.addDistanceInUse())), SD.setShedUntilBallast();
          const OO = (0, XT.ib)(BO),
            DO = new Ou.c(TD, {
              storedChunks: () => FO.qJ(),
              gpuBytes: () => {
                var DO;
                return null !== (DO = null === OO || void 0 === OO ? void 0 : OO.mJ()) && void 0 !== DO ? DO : 0
              },
              jsHeapBytes: Ou.i,
              jsHeapFloorBytes: (0, Ou.g)((0, DS.c)())
            });
          SD.setFootprint(DO), au(DO), (0, PI.h)({
            footprint: () => {
              var OO, MO;
              return null !== (OO = null === (MO = DO.last()) || void 0 === MO ? void 0 : MO.totalBytes) && void 0 !== OO ? OO : null
            },
            sheds: () => SD.shedCount
          }), (0, MS.f)("wasm", SD, Kz)
        }
        window.addEventListener("pagehide", dz), document.addEventListener("visibilitychange", Dz), window.addEventListener("pagehide", Mz), window.addEventListener("pagehide", og), window.addEventListener("pagehide", vg), !1;
        const [HD, ID] = (0, oT.e)(), uD = (0, PI.d)();
        eQ = (0, VT.h)((OO => {
          const DO = (0, VT.k)(OO, (0, VT.g)());
          uD.setTarget(DO);
          const MO = (0, EI.i)(DO, uD.distanceCeiling());
          return oO.setChunkAddDistance(MO.horizontal, MO.vertical)
        }), {
          horizontal: HD,
          vertical: ID
        }), oO.setAmbientOcclusion(!0 !== mO.g.getItem("disableAmbientOcclusion")), oO.setPoseLod(!0 !== mO.g.getItem(JO.eb)), oO.setReleaseHiddenDayNight(function(OO, DO) {
          return "ios" === OO || "rust_webgl1" === DO
        }((0, nT.pageOperatingSystem)(), (0, eI.C)())), oO.setDebugLog(TT.N.Look, !0), oO.setDebugLog(TT.N.CameraSet, !0), (0, Eu.startLookDebug)("wasm", {
          look: () => oO.takeDebugLog(TT.N.Look),
          cameraSets: () => oO.takeDebugLog(TT.N.CameraSet)
        }), (0, lS.k)("remesh") && (oO.setDebugLog(TT.N.Remesh, !0), kD = () => oO.takeDebugLog(TT.N.Remesh), wu = new pu((0, Pu.l)(), kD));
        var kD;
        const aD = function(OO, DO, MO, TO) {
          const SO = new CH,
            HO = OO => mO.g.getItem(OO);
          SO.sync(HO, DO), (0, CM.gb)();
          const IO = (0, kO.o)("customBindingsChanged", (() => {
            SO.sync(HO, DO)
          }));
          (0, gS.k)(DO);
          const uO = new Set,
            aO = (0, GO.r)((() => {
              var OO;
              uO.size > 0 && (0, zS.n)() && !0 === (null === (OO = (0, nO.l)()) || void 0 === OO ? void 0 : OO.localPlayerAlive()) && kO.k.kL("usedKeyboard")
            })),
            QO = LH.c.heldSizer((() => (0, mM.k)(OO))),
            LO = aH(OO, DO, {
              prevents: OO => SO.prevents(OO) && !(0, zS.I)(),
              keyPressed: OO => {
                SO.moves(OO) && (uO.add(OO), (0, zS.n)() ? kO.k.kL("usedKeyboard") : QS.m && (0, ZD.i)(ZD.e.get("gameState")) && !(0, zS.w)() && kO.k.kL(PO.R))
              },
              keyReleased: OO => {
                uO.delete(OO)
              },
              keysReleased: () => {
                uO.clear()
              },
              resized: () => {
                KH.i.measure(OO.getBoundingClientRect()), (0, gH.m)()
              },
              sizeCanvas: QO,
              watchRenderScale: DO => {
                const MO = (0, mM.m)(OO, DO),
                  TO = LH.c.onRelease(DO),
                  SO = QH.b.onRelease(DO);
                return () => {
                  MO(), TO(), SO()
                }
              },
              coverHeld: () => QH.b.isHeld(),
              touchStarting: () => {
                KH.i.measure(OO.getBoundingClientRect())
              },
              viewShown: MO,
              touchUiShown: () => ZD.e.get("isTouchScreen"),
              ctrlCombosAreGames: zS.n,
              inspect: (OO, DO, MO) => {
                SO.checks(DO, MO) && TO(OO)
              },
              canLock: () => DH(OO)
            }),
            gO = (0, iT.d)(DO);
          return () => {
            IO(), aO(), (0, gS.k)(null), gO(), LO()
          }
        }(wO, ((OO, DO, MO, TO, SO) => {
          qz(oO, (() => {
            oO.rings.input.writeRecord(OO, DO, MO, TO, SO)
          })), !Za && (0, eH.f)(OO, SO) && (0, eH.b)((() => {
            Zk !== oO || HL || oO.isStopped || !Pz() || Vg(oO, !1, "budget", !1)
          }))
        }), (() => OL), (OO => {
          var DO;
          null === (DO = Vk) || void 0 === DO || DO.onEvent(OO)
        }));
        if (oO.isStopped) return aD(), null;
        dk = aD;
        const QD = () => !oO.isStopped && !SL;
        if (oO.isStopped) return null;
        kL = (0, JD.R)((() => {
          "call" === (0, JD.q)() && oO.crash(CT.r, (0, JD.n)())
        }));
        const LD = (0, CT.H)(oO.rings.worker, (() => {
          Vg(oO, !1, document.hidden ? "all" : "budget")
        }));
        qk = function(OO, DO, MO) {
          return hz().then((OO => {
            let {
              prefetchWorldgenWorker: DO
            } = OO;
            DO()
          }), (() => {})), new Ru({
            module: (0, JD.v)(),
            decodeSettings: OO => {
              const DO = (0, nO.v)();
              if (null === DO) throw new Error("no game code to decode the world-gen seed with");
              return DO.decodeMapSettings(OO)
            },
            loadWorker: rz,
            onMapWithoutWorldgen: () => {
              cz((OO => {
                let {
                  stopWorldgenWorkerPrefetch: DO
                } = OO;
                DO()
              }))
            },
            onLoadFailed: OO => {
              (0, mT.reportWorldgenLoadFailure)(OO, Rk)
            },
            onWorkerLost: (OO, DO) => {
              !async function(OO, DO, MO) {
                const TO = OO === Uu || OO.startsWith(su);
                if (!TO || DO) return void MO.xL(TO);
                const SO = () => {
                  MO.xL(!0)
                };
                let HO;
                try {
                  HO = await MO.scriptUrl()
                } catch {
                  return void SO()
                }
                await MO.staleOr({
                  site: CT.w,
                  error: new Error(`a world-gen worker's load failed (${OO}): ${HO}`),
                  urls: [HO]
                }, SO)
              }(OO, DO, {
                scriptUrl: async () => {
                  const {
                    worldgenWorkerScriptUrl: OO
                  } = await hz();
                  return OO()
                },
                staleOr: (OO, DO) => tz(OO, DO, {
                  stillWanted: MO
                }),
                xL: DO => {
                  (0, mT.reportWorldgenWorkerLost)(OO, DO, Rk, {
                    build: (0, WH.h)(),
                    ageMs: (0, bT.E)()
                  })
                }
              })
            },
            onStartTimeout: OO => {
              (0, mT.reportWorkerStartTimeout)(CT.w, OO, Rk)
            },
            onGaveUp: OO => {
              (0, mT.reportWorldgenGaveUp)(OO, Rk)
            },
            onMemoryStats: OO => {
              var DO;
              null === (DO = Bk) || void 0 === DO || DO.noteWorldgen(OO)
            },
            onMemoryGone: () => {
              var OO;
              null === (OO = Bk) || void 0 === OO || OO.worldgenGone()
            },
            write: (MO, TO, SO, HO, IO) => {
              qz(OO, (() => {
                OO.rings.worker.writeWorkerRecord(MO, TO, SO, 0, HO, IO) || OO.crash(CT.w, `a world-gen record of kind ${TO} did not fit the worker-in ring`)
              })), DO()
            }
          })
        }(oO, LD, QD), Jk = function(OO, DO) {
          return new VH({
            module: (0, JD.v)(),
            loadWorkers: async () => {
              const [{
                createMeshWorker: OO
              }, DO] = await Promise.all([MO.e(60).then((() => MO(56581))), Promise.resolve().then((() => MO(96))).then((OO => {
                let {
                  isMobile: DO
                } = OO;
                return DO()
              }), (() => !1))]);
              return {
                create: OO,
                count: (0, gM.d)(DO),
                maxKeptLightStates: DO || (0, LM.l)() ? 1 : void 0
              }
            },
            write: (MO, TO, SO, HO, IO, uO) => {
              (0, gH.l)(), qz(OO, (() => {
                OO.rings.worker.writeWorkerRecord(MO, TO, SO, HO, IO, uO) || OO.crash(CT.m, `a meshing record of kind ${TO} did not fit the worker-in ring`)
              })), DO()
            },
            onWorkerLost: OO => {
              (0, mT.reportWorkerLost)(CT.m, OO, Rk)
            },
            onLightFault: (OO, DO) => {
              (0, mT.reportLightFault)(OO, DO, Rk)
            },
            onStartTimeout: OO => {
              (0, mT.reportWorkerStartTimeout)(CT.m, OO, Rk)
            },
            onMemoryStats: (OO, DO) => {
              var MO;
              null === (MO = Bk) || void 0 === MO || MO.noteMeshWorker(OO, DO)
            },
            onMemoryGone: OO => {
              var DO;
              null === (DO = Bk) || void 0 === DO || DO.meshWorkerGone(OO)
            },
            fail: (DO, MO) => {
              const TO = () => {
                OO.crash(CT.m, void 0 === MO ? DO : new Error(DO, {
                  cause: MO
                }))
              };
              void 0 !== MO ? tz({
                site: CT.m,
                error: MO
              }, TO) : TO()
            }
          })
        }(oO, LD), JL();
        const gD = (0, zI.m)(kM.clientSideServerUrls.staticUrl, {
            onTableFailed: OO => {
              tz({
                site: mT.MODEL_FEED_SITE,
                error: OO
              }, (() => {}), {
                stillWanted: QD
              })
            },
            packUrl: OO => {
              var DO, MO;
              return null !== (DO = null === (MO = yg()) || void 0 === MO ? void 0 : MO.modelUrl(OO)) && void 0 !== DO ? DO : null
            }
          }),
          zD = function(OO, DO, MO) {
            const TO = MO => {
              var TO, SO;
              return null !== (TO = null === (SO = DO()) || void 0 === SO ? void 0 : SO.drawnUrl(MO)) && void 0 !== TO ? TO : OO.url(MO)
            };
            return (0, LI.j)((0, DI.l)(TO), MO)
          }(gD, (() => Gk), yg),
          ED = uD.sessionPace(),
          PD = new DI.f(zD, (OO => {
            console.warn(`${ou} image ${OO.key.kind}:${OO.key.index}:${OO.key.word} failed`, OO.error)
          }), {
            pace: ED
          });
        Ta = PD, Sa = new kI(oO, zD, ((OO, DO) => {
          void 0 === DO ? console.warn(`${ou} ${OO}`) : Yg(OO, DO)
        }));
        const xD = new QI.e(gD, function(OO, DO) {
          let TO = !1,
            SO = null,
            HO = null;
          const IO = {
              onUnavailable: (MO, TO) => {
                HO ??= tz({
                  site: mT.MODEL_POOL_SITE,
                  error: MO,
                  urls: TO
                }, (() => {
                  (0, mT.reportModelPoolFailure)(MO, OO)
                }), {
                  stillWanted: DO
                })
              },
              onWorkerLost: DO => {
                (0, mT.reportWorkerLost)(mT.MODEL_POOL_SITE, DO, OO)
              },
              onModuleRetry: (DO, MO) => {
                (0, mT.reportModelsModuleRetry)(DO, MO, OO)
              }
            },
            uO = MO.e(62).then((() => MO(56587))).then((OO => {
              let {
                pageModelPool: DO
              } = OO;
              if (TO) return null;
              const MO = DO(IO);
              return SO = MO.unlisten, nk = MO.pool, JL(), MO.pool
            }), (OO => (TO || IO.onUnavailable(OO, void 0), null)));
          return Oa = () => {
            var OO;
            TO = !0, null === (OO = SO) || void 0 === OO || OO(), nk = null
          }, (OO, DO) => uO.then((MO => {
            var TO;
            return null !== (TO = null === MO || void 0 === MO ? void 0 : MO.build(OO, DO)) && void 0 !== TO ? TO : (0, xI.u)(OO, "the model workers did not load")
          })).then((OO => null !== HO && (0, xI.l)(OO) ? HO.then((() => OO)) : OO))
        }(tO, QD), (OO => {
          OO.startup ? (Cz(), tz({
            site: mT.MODEL_FEED_SITE,
            error: OO.error,
            urls: "" === OO.url ? void 0 : [OO.url]
          }, (() => {
            (0, mT.reportModelFailure)(OO, tO)
          }))) : (0, mT.reportModelFailure)(OO, tO)
        }), {
          pace: ED,
          onWritten: (OO, DO) => {
            PD.glbWritten(OO, DO)
          },
          onTaken: (OO, DO) => {
            PD.glbTaken(OO, DO)
          },
          onPackFileFailed: (OO, DO) => {
            console.warn(`${ou} the texture pack's model file ${OO} failed: the shipped one loads`, DO)
          }
        });
        Gk = xD;
        const XD = new HI.d(oO);
        sk = XD, XD.swap((OO => {
          const DO = () => {
            (0, mT.reportTerrainTextureFailure)(OO, tO)
          };
          if (yQ) return void DO();
          const MO = () => !yQ,
            TO = null === OO.url ? void 0 : [OO.url];
          tz({
            site: CT.u,
            error: OO.error,
            urls: TO
          }, DO, {
            stillWanted: MO
          })
        })).then((OO => {
          null !== OO && (OO || oO.isStopped || console.warn(`${ou} the core refused the terrain textures: terrain draws untextured`), ga(oO))
        }));
        const pD = new DT(oO, ((OO, DO) => {
          console.warn(`${ou} ${OO}`, ...void 0 === DO ? [] : [DO])
        }));
        pD.feed(), null !== zO && function(OO, DO, TO, SO, HO, IO) {
          let uO = null,
            aO = null,
            QO = !1;
          const LO = {
            textures: null,
            stop: () => {
              var OO, DO;
              QO = !0, null === (OO = aO) || void 0 === OO || OO(), null === (DO = uO) || void 0 === DO || DO(), gI.e.setSettled(null), null !== jk && ZL.clear(jk)
            }
          };
          Uk = LO, aO = Wg().follow((aO => {
            null !== aO && Promise.all([MO.e(308), MO.e(65)]).then((() => MO(56535))).then((MO => {
              let {
                PackTextures: gO
              } = MO;
              if (QO || OO.isStopped) return;
              const zO = new gO({
                feed: aO,
                terrain: DO,
                backend: TO,
                stopped: () => OO.isStopped,
                landed: () => {
                  ga(OO)
                },
                packSwapped: () => {
                  (0, LI.h)(SO), IO.feed((() => async function(OO) {
                    const DO = null === OO ? null : await OO.averageColours;
                    return null === DO ? MT() : OT(DO)
                  }(zO.assets))), (0, aI.o)(zO.files()), HO.refresh().then((OO => {
                    null !== OO && console.info(`${ou} texture pack models: ${OO.resent} of ${OO.delivered} files written again, ${OO.refetched} refetched`)
                  }))
                },
                settled: (OO, DO, MO) => {
                  var TO;
                  (gI.e.setSettled({
                    state: OO,
                    files: DO
                  }), function(OO, DO, MO) {
                    const TO = null === OO.gameSource && (0, FT.f)(OO.pack);
                    if (null === DO) return;
                    const SO = (0, BT.i)(DO.error),
                      HO = TO ? "settings" : DO.source;
                    kO.k.kL(BT.e, {
                      failure: SO,
                      source: HO,
                      pack: tT(OO)
                    }), (0, mT.reportTexturePackKeptOut)(HO, SO, DO.error, MO)
                  }(OO, MO, Rk), null === MO) && function(OO) {
                    const DO = jk;
                    null !== DO && ZL.apply(DO, OO).then((DO => {
                      DO && OO && console.info(`${ou} the texture pack's animations are in (${Object.keys(OO).length} files)`)
                    }))
                  }(null === (TO = OO.pack) || void 0 === TO ? void 0 : TO.animations)
                },
                settling: () => {
                  gI.e.setSettled(null)
                },
                warn: Yg,
                maxTextureSize: () => Promise.resolve((0, XT.Qb)(document.createElement("canvas")))
              });
              LO.textures = zO, uO = zO.start()
            }), (OO => {
              console.warn(`${ou} the texture pack's terrain didn't load: the built atlas stays`, OO)
            }))
          }))
        }(oO, XD, zO, PD, xD, pD);
        const KD = () => {
            oO.setTextureLayers("")
          },
          UD = OO => {
            (uM ??= MO.e(80).then((() => MO(56595))).then((OO => {
              let {
                TEXTURE_NAMES: DO
              } = OO;
              return DO
            }), (OO => {
              throw uM = null, OO
            })), uM).then((OO => {
              oO.setTextureLayers(OO) || oO.isStopped || (console.warn(`${ou} the core refused the texture names: textured Boxes draw textureNotFound`), KD())
            }), (DO => {
              if (oO.isStopped) return;
              const [MO, ...TO] = OO;
              void 0 === MO ? tz({
                site: mT.TEXTURE_NAMES_SITE,
                error: DO
              }, (() => {
                console.warn(`${ou} the texture names didn't load, so textured Boxes draw textureNotFound`, DO), KD()
              }), {
                stillWanted: QD
              }) : setTimeout((() => {
                UD(TO)
              }), MO)
            }))
          };
        if (UD(Qk), null !== zO && !await async function(OO, DO, MO, TO, SO, HO) {
            var IO;
            const uO = (0, XT.ib)(MO);
            if (null === uO) return OO.crash(Vu, new Error(`this ${TO} build has no openRenderer`)), !1;
            let kO;
            LQ = uO, (0, KM.h)(uO);
            try {
              var aO, QO, LO, gO;
              const IO = null !== (aO = null === (QO = wk) || void 0 === QO ? void 0 : QO.pagePreviews()) && void 0 !== aO ? aO : null,
                zO = null !== (LO = null === (gO = wk) || void 0 === gO ? void 0 : gO.previewModule(MO)) && void 0 !== LO ? LO : null;
              if (null === IO || null === zO) {
                null === IO || void 0 === IO || IO.endSession(!1), kO = (0, mM.e)().sampleCount, await (0, XT.m)(DO, uO, HO, jg, kO, await SO), xM.c.noteOpened();
                const OO = (0, XT.E)(MO);
                null === OO && console.warn(`${ou} this ${TO} build has no image registry: sky and model images won't show`), (0, SI.d)(OO)
              } else {
                (0, eI.d)() && await (0, CD.l)();
                const MO = (0, eI.D)();
                if (null !== MO) {
                  const DO = (0, wT.l)(uO),
                    TO = `${MO.why}${void 0===DO?"":` (${DO.message})`}`;
                  return OO.crash(mT.RENDER_RELOAD_SITE, MO.webgpu ? new Error(TO) : new mT.GraphicsLostError(TO)), !1
                }
                kO = await IO.bindSession(zO, DO, (async OO => (0, XT.R)(uO, Vu, HO, OO, jg, await SO)))
              }
            } catch (BD) {
              return function(OO) {
                if (!nQ || !(0, pT.n)(OO) || (0, eI.d)()) return !1;
                if (!(0, GD.k)()) return GD.v && (OO.message += Ug), !1;
                return (0, GD.z)(), (0, mT.reportGlOpenReload)(OO.message), sg(), Ag(`the renderer couldn't open (${OO.message})`), !0
              }(BD) || OO.crash(Vu, BD), !1
            }(function(OO, DO) {
              const MO = OO,
                {
                  requestCapture: TO,
                  takeCapture: SO
                } = MO;
              if ("function" !== typeof TO || "function" !== typeof SO) return;
              const HO = {
                request() {
                  TO.call(MO, DO)
                },
                take() {
                  var OO;
                  return null !== (OO = SO.call(MO)) && void 0 !== OO ? OO : null
                }
              };
              window[BI] = HO
            })(DO, kO), wQ = kO, kQ = !0;
            const zO = performance.now();
            return QQ.boundAtMs = null !== (IO = (0, eI.G)()) && void 0 !== IO ? IO : zO, QQ.indirectHangs = (0, eI.v)(), QQ.restoresSkipped = (0, eI.H)(), console.info(`${ou} ${TO} renderer bound at ${Math.round(zO)} ms`), !OO.isStopped
          }(oO, FO, BO, zO, xO, CO)) return null;
        ua = "webgl" === zO ? (0, tI.i)(BO) : null;
        const sD = ua;
        null !== sD && (0, oI.n)((() => sD.Bp()));
        null !== ua && null !== pO && ua.ensure(pO).catch((OO => {
          console.warn(`${ou} WebGL2's ${pO} look did not load: a join asks again`, OO)
        }));
        null !== zO && null !== ZO && (KQ = new bS(ZO, CO !== wO, {
          runMid: OO => HL || Za ? TT.Nb.Refused : oO.renderMid(OO),
          midRefusal: OO => HL || Za ? Pa : oO.midRefusal(OO),
          inGame: () => OL && Ez() && cg()
        }));
        if (null !== zO) {
          var AD, RD, jD;
          (0, oD.q)(zO);
          const OO = function(OO, DO, MO) {
            return {
              canvas: DO,
              maxTextureSize: sI,
              jL: MO,
              resize: (OO, DO, MO) => {
                (0, gS.r)(TT.rb.Resize, 0, OO / MO, DO / MO, (0, gS.i)(MO))
              },
              restoreSize: () => {
                const DO = (0, mM.k)(OO);
                null !== DO && (0, gS.r)(TT.rb.Resize, 0, DO.cssWidth, DO.cssHeight, (0, gS.i)(DO.renderScale))
              },
              onFrameDrawn: OO => (AI.add(OO), () => {
                AI.delete(OO)
              })
            }
          }(wO, CO, (() => !oO.isStopped && Ez()));
          aQ = OO, MO.e(289).then((() => MO(38762))).then((DO => {
            let {
              devTools: MO
            } = DO;
            oO.isStopped || MO.setHost(jI(OO))
          }), (OO => {
            console.warn(`${ou} the developer tools didn't load: no captures this session`, OO)
          }));
          const DO = "webgpu" === zO && null !== (AD = null === LO || void 0 === LO || null === (RD = LO.adapter) || void 0 === RD ? void 0 : RD.vendor) && void 0 !== AD ? AD : null;
          CQ = {
            backend: zO,
            canvas: CO,
            element: wO,
            fallbackReason: null !== (jD = null === LO || void 0 === LO ? void 0 : LO.reason) && void 0 !== jD ? jD : null,
            adapterVendor: DO
          }, hg();
          try {
            (0, gH.z)(zO, CO, DO)
          } catch (BD) {
            (0, gH.C)(), console.error(`${ou} the quality steps didn't start`, BD)
          }
        }
        const {
          storagePullBreaks: eD,
          splitPassBreaks: yD
        } = await xO;
        yD && console.warn(`${ou} split_pass_breaks on: Windows Adreno 7xx (N-103) or ?sceneDepth=off`);
        const iD = function(OO, DO, MO) {
          var TO;
          const SO = null !== (TO = null === OO || void 0 === OO ? void 0 : OO.reason) && void 0 !== TO ? TO : "none";
          return vI.has(SO) ? {
            messageKey: DO ? "shaderPack:failedWebGpuDisabledUntilRestart" : "shaderPack:failedNoWebGpu",
            noAdapter: !0
          } : "not_requested" === SO && "override" === (null === OO || void 0 === OO ? void 0 : OO.source) ? {
            messageKey: "shaderPack:failedRendererOverride",
            noAdapter: !1
          } : {
            messageKey: VI.has(SO) && !MO ? "shaderPack:failedWebGpuOff" : "shaderPack:failedNoWebGpu",
            noAdapter: !1
          }
        }(LO, (0, XM.l)(), (0, wM.b)());
        if ((0, lS.k)("webgpuloss")) {
          var fD, ND;
          const OO = {
            backend: zO,
            reason: null !== (fD = null === LO || void 0 === LO ? void 0 : LO.reason) && void 0 !== fD ? fD : null,
            source: null !== (ND = null === LO || void 0 === LO ? void 0 : LO.source) && void 0 !== ND ? ND : null,
            storagePullBreaks: eD,
            noWebGpu: iD.messageKey
          };
          (0, zu.c)((DO => {
            DO.noteWasmPick(OO)
          }))
        }
        const lD = "webgpu" === zO || "webgl" === zO && (FI.d || (0, mI.i)());
        if (Ia = (0, wD.h)(lD ? oO : null, lD && null !== (IO = null === (uO = wk) || void 0 === uO ? void 0 : uO.pagePreviews().Xg) && void 0 !== IO ? IO : null, iD, Yg, LO, lD ? ua : null), HL) return null;
        if (SD.reserveAtJoin((0, nH.f)(null !== bO && void 0 !== bO ? bO : hT.h)), oO.isStopped) return null;
        const qD = function() {
            const OO = (0, cI.i)();
            return null === OO ? null : new JI(OO)
          }(),
          hD = OO => {
            var DO, MO;
            if (Zk === oO) {
              if (Xa = performance.now(), pa = !1, null !== qD && void 0 !== qD && qD.skips(OO, cg())) return Ka++, void requestAnimationFrame(hD);
              if (null === (DO = KQ) || void 0 === DO || DO.animationFrame(OO), null !== ZQ) try {
                ZQ.animationFrame(OO)
              } catch (BD) {
                Jg(BD)
              }
              if (function(OO, DO) {
                  return DO && !HL && !Za && Pz() && Ez() && OO.framePaces(performance.now())
                }(oO, OL)) {
                var TO;
                if (Ka++, qQ.animationFrame(Xa, "paced", OL), oO.writePendingInput(), (0, GO.e)(OO, bg), rg(!1, OO), null !== ZQ) try {
                  ZQ.framePaced()
                } catch (BD) {
                  Jg(BD)
                }
                return null === (TO = KQ) || void 0 === TO || TO.afterAnimationFrame(OO, "paced", Xa), void requestAnimationFrame(hD)
              }
              Vg(oO, OL, "budget", !0, "animationFrame") && (qQ.animationFrame(Xa, oO.lastFrameKind, OL), (0, ZM.h)(oO.lastFrameKind) && Ez() && (0, GO.e)(OO, bg), rg(OL && tQ, OO), VQ.frame(oO.lastFrameKind, OL && Ez(), OO), bQ.frame(oO.lastFrameKind, OL && Ez()), (0, ZM.d)(oO.lastFrameKind) && XM.J.drew(), jz(oO), SD.afterFrame(), null === (MO = KQ) || void 0 === MO || MO.afterAnimationFrame(OO, oO.lastFrameKind, Xa), requestAnimationFrame(hD))
            }
          },
          rD = () => {
            requestAnimationFrame(hD), oO.warmBeforeJoin((0, fH.b)(null), CT.j.Home)
          };
        ! function(OO, DO) {
          return function(OO, DO, MO) {
            return "after_answer" === MO && OO && "webgpu" !== DO
          }(OO, DO, HM.b.wasm_boot_after_matchmake_v1)
        }(nQ, zO) ? rD(): (0, TM.g)(gk).then((() => {
          HL || oO.isStopped || rD()
        }));
        0 === LL && function(OO) {
          if (OO.has("inputLog") && (0, ZH.g)((OO => {
              let {
                action: DO,
                down: MO,
                press: TO
              } = OO;
              console.info(`${UH} input ${DO} ${MO?"down":"up"} press ${TO} at ${performance.now().toFixed(1)}`)
            })), OO.has("inputDump")) {
            const OO = [];
            sH = OO, Object.assign(window, {
              bloxdInputDump: () => OO.join("\n")
            })
          }
        }(new URLSearchParams(window.location.search));
        return vk = function(OO) {
          let DO = null;
          const MO = () => {
              null !== DO && (clearInterval(DO), DO = null)
            },
            TO = () => {
              document.hidden ? DO ??= setInterval((() => {
                mz(OO) || MO()
              }), ak) : MO()
            };
          return document.addEventListener("visibilitychange", TO), TO(), () => {
            MO(), document.removeEventListener("visibilitychange", TO)
          }
        }(oO), oO
      })(OO).then((OO => {
        var MO;
        (DO(Rk), Wk(null !== OO), null !== OO ? (sO = performance.now(), dO("ok"), hQ.reach("core_ready", performance.now())) : (lO(), hQ.done()), yk(OO), null === OO) ? null === (MO = wk) || void 0 === MO || MO.pagePreviews().endSession(null === (0, JD.q)()): La("booted")
      }), (OO => {
        DO(Rk), Wk(!1), lO(), hQ.done(), yk(null), sz({
          site: bu,
          error: OO,
          header: null
        }, Rk)
      }))
    }

    function CL() {
      const OO = jk;
      null !== OO && zL().then((DO => {
        let {
          pageBuiltInAnimationPack: MO
        } = DO;
        MO().provide(OO)
      }), (OO => {
        console.warn(`${ou} the built-in animation pack's chunk did not load: lifeforms stay in their rest pose`, OO)
      }))
    }
    const ZL = new class {
      constructor(OO) {
        this.deps = OO, this.latest = 0, this.held = null
      }
      forgetInstance() {
        this.latest++, this.held = null
      }
      apply(OO, DO) {
        return this.load(OO, DO, 0)
      }
      async load(OO, DO, MO) {
        var TO;
        const SO = ++this.latest,
          HO = this.deps.compiler;
        if (void 0 === DO || null === DO || "object" !== typeof DO || 0 === Object.keys(DO).length || null === HO) return this.drop(OO), !1;
        if ((null === (TO = this.held) || void 0 === TO ? void 0 : TO.module) === OO && (0, gT.Ad)(this.held.files, DO)) return !1;
        try {
          const [MO, TO] = await Promise.all([HO(), this.deps.builtIns()]);
          if (SO !== this.latest) return !1;
          const IO = await MO(DO, xT, {
            builtIns: TO
          });
          if (SO !== this.latest) return !1;
          const uO = this.call(OO, IO);
          if (void 0 === uO) throw new PT("the compiled animations didn't read against the built-in pack");
          return this.held = {
              module: OO,
              files: DO
            },
            function(OO) {
              for (let DO = 0; DO + 2 < OO.length; DO += 3) {
                ("error" === OO[DO] ? console.error : console.warn)(`Animation for the texture pack: ${OO[DO+1]}: ${OO[DO+2]}`)
              }
            }(uO), !0
        } catch (uO) {
          var IO;
          if (SO !== this.latest) return !1;
          this.drop(OO), 0 === MO && this.deps.warn("the texture pack's animations didn't load: lifeforms play the built-in ones", uO);
          const TO = (null !== (IO = this.deps.retryAfterMs) && void 0 !== IO ? IO : ET)[MO];
          return void 0 === TO || uO instanceof PT || (0, zT.g)(OO) || setTimeout((() => {
            SO === this.latest && this.load(OO, DO, MO + 1)
          }), TO), !1
        }
      }
      call(OO, DO) {
        try {
          return OO.xJ(DO)
        } catch (MO) {
          throw (0, zT.k)(OO, MO), MO
        }
      }
      clear(OO) {
        this.latest++, this.drop(OO)
      }
      drop(OO) {
        const DO = this.held;
        if (this.held = null, (null === DO || void 0 === DO ? void 0 : DO.module) === OO && !(0, zT.g)(OO)) try {
          this.call(OO, null)
        } catch {}
      }
    }({
      compiler: kT.c,
      builtIns: async () => {
        const {
          pageBuiltInAnimationPack: OO
        } = await zL();
        return OO().whenSet()
      },
      warn: Yg
    });
    async function KL(OO, DO) {
      let TO = !1;
      await UL({
        matchmake: async () => {
          const {
            guestJoinTarget: SO,
            guestJoinWithPack: HO
          } = await MO.e(163).then((() => MO(56493)));
          return TO ? SO(OO, DO, Ng()) : (TO = !0, HO(OO, DO, (DO => lg(OO, DO)), Ng))
        },
        onFailure: OO => {
          (0, mT.showJoinFailure)(OO, Rk)
        },
        rejoin: FL,
        invalidateTrafficCode: tL
      })
    }
    async function UL(OO) {
      var DO;
      let {
        matchmake: MO,
        onFailure: SO,
        rejoin: HO,
        invalidateTrafficCode: IO,
        pageReady: uO,
        signal: kO
      } = OO;
      const aO = () => !0 === (null === kO || void 0 === kO ? void 0 : kO.aborted);
      let QO;
      null === (DO = QL) || void 0 === DO || DO.cancel();
      const LO = gI.e.rejoinHold();
      la = null, Iz(), (0, OS.i)();
      const gO = (0, bT.ib)("wasm", fz);
      let zO = !1,
        EO = performance.now();
      try {
        if (!await fk) return {
          kind: "stopped"
        };
        if (aO()) return {
          kind: "WO"
        };
        EL().catch((() => {}));
        let OO = await MO();
        var xO, XO;
        if (EO = performance.now(), !aO()) Wz(null !== (xO = null === (XO = OO.target.session) || void 0 === XO ? void 0 : XO.gameNameWithVariation) && void 0 !== xO ? xO : null);
        const DO = () => performance.now() - OO.matchedAt <= OO.freshMs,
          TO = AL(OO.target).catch((() => {}));
        if (DO() && !aO() && (QO = new BH(OO.target, {
            signal: kO
          })), aO()) {
          if (aL) return {
            kind: "WO"
          }
        } else Uz();
        const SO = performance.now();
        let IO = () => {};
        aO() || (IO = function(OO, DO) {
          hO(), OO || eO || null !== jO && "ok" !== jO || (eO = !0, (0, PO.P)("wasm_boot_wait", performance.now(), `${RO}:${DO()}:${(0,wO.k)()}`)), YO++;
          let MO = !1;
          return () => {
            MO || (MO = !0, YO--)
          }
        }(ek, BD.l), null === kO || void 0 === kO || kO.addEventListener("abort", IO, {
          once: !0
        }));
        const LO = await Yk;
        if (IO(), null === kO || void 0 === kO || kO.removeEventListener("abort", IO), null === LO) return {
          kind: "stopped"
        };
        var pO;
        if (function(OO) {
            var DO, MO;
            if (CO.d.markGameEngineConstructed(), AO) return;
            AO = !0;
            const TO = Math.max(OO, null !== (DO = KO) && void 0 !== DO ? DO : OO);
            (0, ZO.g)("ready", Math.max(0, (null !== (MO = UO) && void 0 !== MO ? MO : TO) - TO) / 1e3)
          }(SO), aO() || (null !== UO && null !== sO ? (0, PO.P)("wasm_core_ready", sO) : console.warn("[bloxd-wasm-client] a join found the core before boot marked its steps"), OO.target.session && ck(OO.target.session.gameNameWithVariation)), await TO, !DO() && !aO()) null === (pO = QO) || void 0 === pO || pO.rematched(), OO = await MO(), EO = performance.now();
        if (aO()) return {
          kind: "WO"
        };
        const gO = await async function(OO) {
          var DO, MO, TO;
          let {
            signal: SO,
            rejoin: HO = null,
            early: IO,
            pageReady: uO
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (null !== SO && void 0 !== SO && SO.aborted) throw new DOMException("the join was left", "AbortError");
          const kO = (aO = ba, QO = performance.now(), null !== aO && QO - aO < iH);
          var aO, QO;
          ba = null;
          const LO = new AbortController,
            gO = null !== (DO = null === (MO = OO.session) || void 0 === MO ? void 0 : MO.gameNameWithVariation) && void 0 !== DO ? DO : null;
          Wz(gO), yL({
            controller: LO,
            game: gO
          }), Ga = null, null === (TO = MQ) || void 0 === TO || TO.abort(), MQ = null, SQ = !1, HQ = null, IQ.clear();
          const zO = () => {
            (0, aM.m)(LO, (0, aM.g)(SO))
          };
          null === SO || void 0 === SO || SO.addEventListener("abort", zO, {
            once: !0
          }), Uz();
          try {
            var EO, xO, XO, pO, wO, CO, ZO;
            const DO = await Yk;
            if (null === DO || DO.isStopped || HL) throw new Error("no core is running to join a game with");
            if (DO.warmBeforeJoin((0, fH.b)(null !== (EO = null === (xO = OO.session) || void 0 === xO ? void 0 : xO.gameNameWithVariation) && void 0 !== EO ? EO : null), CT.j.Play), OO.session && null !== Ia) {
              const DO = await jL(Ia.join(OO.session.gameNameWithVariation), LO.signal);
              if ((0, lS.k)("webgpuloss")) {
                const MO = OO.session.gameNameWithVariation,
                  TO = Ia.couldntRunInJoinedGame();
                (0, zu.c)((OO => OO.noteWasmJoin(MO, DO, TO)))
              }
              if (null !== DO) throw new wD.d(DO)
            } else null !== Ia && await jL(Ia.joinWithoutGame(), LO.signal);
            const [, , , {
              joinRoom: MO
            }] = await jL((0, SM.e)(Promise.all([(0, nO.p)(DO), AL(OO), null === uO || void 0 === uO ? void 0 : uO(), EL(), ka()]), LO.signal), LO.signal), TO = OO.session, SO = TO ? {
              ...VL,
              attachSocket: DO => {
                const MO = Tg(DO, OO.endpoint);
                var SO;
                null !== MO && (ha = {
                  conn: MO,
                  info: TO
                }, null === (SO = ra) || void 0 === SO || SO(TO.playerDbId));
                return MO
              }
            } : VL, aO = (0, SM.f)(LO.signal), QO = {
              ...SO,
              attachSocket: OO => (aO(), SO.attachSocket(OO))
            }, gO = await MO(QO, OO, {
              signal: LO.signal,
              early: IO
            }).finally(aO).catch((OO => {
              throw function(OO) {
                if (!(OO instanceof QD.c)) return OO;
                if ("roomError" === OO.stage && null !== HQ) return sL(new QD.c(OO.message, OO.stage, OO.code, HQ), OO);
                const DO = "closed" === OO.stage && null !== na ? IQ.get(na.conn) : void 0;
                return void 0 === DO ? OO : sL(new QD.c(OO.message, OO.stage, DO.code, null, OO.socketOpened), OO)
              }(OO)
            }));
            if (Na !== LO) throw gO.leave(), new DOMException("the join was left", "AbortError");
            lL(gO), (0, PI.d)().join(), null === (XO = Jk) || void 0 === XO || XO.newGame();
            const zO = function(OO, DO) {
              var MO, TO;
              const {
                session: SO
              } = OO, HO = void 0 === SO ? OO.joinOptions.lobbyName : SO.lobbyName;
              return {
                endpoint: OO.endpoint,
                game: null !== (MO = null === SO || void 0 === SO ? void 0 : SO.gameNameWithVariation) && void 0 !== MO ? MO : OO.roomName,
                lobby: String(null !== HO && void 0 !== HO ? HO : null),
                sessionId: DO,
                postCookies: null !== (TO = OO.postCookies) && void 0 !== TO ? TO : null
              }
            }(OO, gO.seat.sessionId);
            fa.set(gO, zO), rH(zO);
            const KO = performance.now(),
              UO = {
                conn: gO.conn,
                rejoin: HO,
                game: null !== (pO = null === (wO = OO.session) || void 0 === wO ? void 0 : wO.gameNameWithVariation) && void 0 !== pO ? pO : "",
                joinedAt: KO,
                rejoinedAt: kO ? KO : null,
                overflow: null
              };
            ca = UO,
              function(OO, DO) {
                Lg();
                const MO = {
                  endpoint: DO,
                  roomId: OO.seat.room.roomId,
                  heldConn: 0,
                  dropCode: 0,
                  pendingHold: null,
                  resume: new lT({
                    reconnect: (OO, DO, TO) => async function(OO, DO, MO, TO) {
                      const {
                        roomId: SO,
                        roomToken: HO
                      } = zg(OO, DO), IO = Zk;
                      if (null === IO || IO.isStopped || HL) throw new Error("no core is running to resume the game on");
                      const {
                        resumeRoom: uO
                      } = await jL(EL(), MO), kO = {
                        ...VL,
                        attachSocket: DO => Ja !== OO || 0 === OO.heldConn ? (DO.close(), null) : Tg(DO, OO.endpoint, !0)
                      };
                      return uO(kO, OO.endpoint, SO, HO, {
                        signal: MO,
                        onAttached: TO
                      })
                    }(MO, OO, DO, TO),
                    releaseSeat: OO => {
                      !async function(OO, DO) {
                        const {
                          roomId: MO,
                          roomToken: TO
                        } = zg(OO, DO);
                        try {
                          const {
                            leaveHeldSeat: DO
                          } = await EL();
                          await DO(OO.endpoint, MO, TO)
                        } catch (SO) {
                          console.warn(`${ou} the held seat of a game left while it reconnected couldn't be released`, SO)
                        }
                      }(MO, OO)
                    },
                    isLive: () => Ja === MO && null !== ca && !HL,
                    EY: OO => {
                      Va = OO, Qg()
                    },
                    onReconnected: OO => {
                      ! function(OO) {
                        const DO = Wa;
                        if (null !== DO && DO !== OO) {
                          const MO = fa.get(DO);
                          void 0 !== MO && fa.set(OO, MO), BQ === DO && (BQ = OO),
                            function(OO, DO) {
                              hM === OO && (hM = DO)
                            }(DO, OO), DO.detach()
                        }
                        lL(OO)
                      }(OO)
                    },
                    onGaveUp: (OO, DO) => {
                      ! function(OO, DO, MO) {
                        var TO, SO;
                        console.warn(`${ou} gave up reconnecting (${MO.reason}, ${MO.attempts} attempts)`, MO.lastError), (0, mT.reportReconnectGaveUp)(MO, Rk);
                        const HO = null !== (TO = null === (SO = ca) || void 0 === SO ? void 0 : SO.rejoin) && void 0 !== TO ? TO : null;
                        gg(OO, "gaveUp"), qL();
                        const IO = {
                          code: OO.dropCode,
                          name: null,
                          reason: Hk,
                          canReconnect: !DO,
                          automaticallyReconnect: !1,
                          requiresRefresh: !1
                        };
                        vL(IO, DO ? null : HO, !1, {
                          reasonKey: Ik,
                          canPlayAgain: DO
                        })
                      }(MO, OO, DO)
                    }
                  })
                };
                Ja = MO, null !== Ba && Ba.conn === OO.conn && MO.resume.onInitialInfo(Ba)
              }(gO, OO.endpoint), performance.mark(qI.g), null === (CO = sQ) || void 0 === CO || CO.joined(), null === (ZO = AQ) || void 0 === ZO || ZO.joined(), (0, PO.P)("wasm_joined", KO), hQ.reach("joined", KO), DO.warmBeforeJoin(new Uint32Array, CT.j.Joined), setTimeout((() => {
                Wa === gO && (0, PO.w)()
              }), 0), CL(), console.info(`${ou} joined ${OO.roomName} as ${gO.seat.sessionId} at ${Math.round(performance.now())} ms`);
            const sO = Ga;
            Ga = null, null !== sO && cL(UO, sO.mask, sO.frames);
            const AO = IQ.get(gO.conn);
            return IQ.clear(), void 0 !== AO && (lL(null), oL(gO.conn, AO.code, AO.reason)), gO
          } finally {
            var KO;
            null === SO || void 0 === SO || SO.removeEventListener("abort", zO), Na === LO && NL(Wa, null), (null === (KO = na) || void 0 === KO ? void 0 : KO.join) === LO && (na = null)
          }
        }(OO.target, {
          signal: kO,
          rejoin: HO(OO.target),
          early: QO,
          pageReady: uO
        });
        return zO = !0, {
          kind: "joined",
          game: gO
        }
      } catch (iO) {
        if (iO instanceof DOMException && "AbortError" === iO.name || aO()) return {
          kind: "WO"
        };
        if (HL) return {
          kind: "stopped"
        };
        if (SQ && (SQ = !1, await IO().catch((OO => {
            console.warn(`${ou} the cached traffic code could not be dropped`, OO)
          }))), !aL && null === await Yk) return {
          kind: "stopped"
        };
        if (iO instanceof wD.d) return SO(iO, performance.now() - EO), {
          kind: "failed",
          error: iO,
          reloading: !1
        };
        const OO = iO instanceof QD.c && iO.code === TO.d.outdatedVersion.code,
          DO = () => null === Wa,
          MO = await tz({
            site: mT.JOIN_SITE,
            error: iO,
            outdated: OO
          }, (() => {
            SO(iO, performance.now() - EO)
          }), {
            stillWanted: DO
          });
        return {
          kind: "failed",
          error: iO,
          reloading: MO
        }
      } finally {
        var yO;
        zO || gO.end(), gI.e.releaseHold(LO);
        const OO = null === (yO = QO) || void 0 === yO ? void 0 : yO.release();
        OO && (0, mT.reportUnusedSeat)(OO, Rk)
      }
    }

    function sL(OO, DO) {
      return OO.stack = DO.stack, OO
    }

    function AL(OO) {
      return OO.session ? rk.forJoin(OO.session.gameNameWithVariation) : Promise.resolve()
    }

    function RL(OO, DO) {
      rk.ahead(OO, DO)
    }

    function jL(OO, DO) {
      return (0, aM.x)(DO), new Promise(((MO, TO) => {
        const SO = () => {
          TO((0, aM.g)(DO))
        };
        DO.addEventListener("abort", SO, {
          once: !0
        }), OO.then((OO => {
          DO.removeEventListener("abort", SO), MO(OO)
        }), (OO => {
          DO.removeEventListener("abort", SO), TO(OO)
        }))
      }))
    }

    function eL() {
      yL(null, arguments.length > 0 && void 0 !== arguments[0] && arguments[0])
    }

    function yL(OO) {
      var DO, MO, TO;
      let SO = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      var HO;
      (Oz(null === OO ? "left" : "replaced"), null === OO && hQ.done(), null === (DO = AQ) || void 0 === DO || DO.left(), function() {
        const OO = Ja;
        null !== OO && gg(OO, "left")
      }(), null === lk || lk.left) || (lk.left = !0, null === (HO = (0, nO.l)()) || void 0 === HO || HO.socketLeft(), (0, zO.o)({
        websocketUrl: null
      }));
      Na && (0, aM.m)(Na, new DOMException("the join was left", "AbortError")), qL(null !== OO), null === (MO = Ia) || void 0 === MO || MO.leave();
      const IO = Wa;
      null !== OO && gI.e.setGame(OO.game), NL(null, null !== (TO = null === OO || void 0 === OO ? void 0 : OO.controller) && void 0 !== TO ? TO : null), (0, PI.d)().leave(SO), null === IO || void 0 === IO || IO.leave(), null === OO && (WL = !0, fL()), dL(0), (0, MM.e)()
    }

    function iL() {
      return null !== Zk && 0 !== (Zk.headerWord(ST.K.LoadSteps) & ST.U.PlayerBound) && Pz() && !VQ.isShown()
    }

    function YL() {
      let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
      const DO = performance.now();
      return (0, RT.i)(OO, DO - OQ, DO - DQ)
    }
    let WL = !1;

    function fL() {
      const OO = Zk;
      !WL || Za || OL || (WL = !1, HL || null === OO || OO.isStopped || OO.releaseLeftGame())
    }

    function NL(OO, DO) {
      null !== DO && DO !== Na && (oQ = document.hidden), null === OO ? vQ.end() : null === Wa && vQ.join(iL);
      const MO = OO !== Wa;
      if (Wa = OO, Na = DO, mQ.joined(OO), MO && null !== ZQ) try {
        ZQ.joinChanged()
      } catch (TO) {
        Jg(TO)
      }
      null === Wa && null === Na || (WL = !1), null === Wa && null === Na && gI.e.setGame(void 0)
    }

    function lL(OO) {
      NL(OO, Na)
    }

    function dL(OO) {
      const DO = Zk;
      return null !== zk && !HL && null !== DO && !DO.isStopped && (!!zk(QD.e, 0, (0, QD.v)(OO)) && (Aa = !0, 0 === OO || Za || Vg(DO, !1, "all"), !0))
    }

    function qL() {
      var OO, DO;
      arguments.length > 0 && void 0 !== arguments[0] && arguments[0] || (0, bT.f)();
      const MO = null !== (OO = null === (DO = ca) || void 0 === DO ? void 0 : DO.overflow) && void 0 !== OO ? OO : null;
      ca = null, null !== MO && (0, mT.reportEventOverflow)(MO, Rk)
    }

    function hL() {
      null !== Wa || null !== Na ? eL(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) : Sg()
    }

    function rL(OO, DO) {
      console.warn(`${ou} the event buffer refused records in ${DO} frames (categories ${OO})`), HL || (null !== ca ? cL(ca, OO, DO) : null !== Na && function(OO, DO, MO) {
        var TO;
        const SO = function(OO, DO) {
          return null === OO ? "drop" : OO.activated ? "keep" : 0 !== (DO & ST.t.NetSession) ? "fail" : "drop"
        }((null === (TO = na) || void 0 === TO ? void 0 : TO.join) === OO ? na : null, DO);
        "keep" === SO ? Ga = {
          mask: DO,
          frames: MO
        } : "fail" === SO && (0, aM.m)(OO, new Error("the join's net session was lost to an event overflow"))
      }(Na, OO, DO))
    }

    function cL(OO, DO, MO) {
      const TO = OO.overflow ??= {
        frames: 0,
        acks: 0,
        mask: 0,
        outcome: null
      };
      TO.frames += MO, TO.acks++, TO.mask |= DO;
      const SO = function(OO, DO, MO) {
        if (0 === (OO & ST.t.NetSession)) return "none";
        const TO = null !== DO.rejoinedAt && MO - DO.rejoinedAt < YH;
        return null === DO.rejoin || TO ? "fail" : "rejoin"
      }(DO, OO, performance.now());
      "none" !== SO && queueMicrotask((() => {
        if (ca !== OO) return;
        const DO = "rejoin" === SO && YL();
        TO.outcome = DO ? "rejoined" : "failed", vL(function(OO, DO) {
          return {
            code: 0,
            name: "eventOverflow",
            reason: "Your game fell behind the server.",
            canReconnect: OO,
            automaticallyReconnect: DO,
            requiresRefresh: !1
          }
        }(null !== OO.rejoin, DO), OO.rejoin, DO), eL(), DO && (ba = performance.now())
      }))
    }

    function JL() {
      nQ && function(OO, DO) {
        let {
          mesh: MO,
          worldgen: TO,
          modelPool: SO
        } = OO;
        "landingPage" === DO ? (null === MO || void 0 === MO || MO.stopWorkers(), null === TO || void 0 === TO || TO.stopWorker(), null === SO || void 0 === SO || SO.stopWorkers()) : ((0, ZD.i)(DO) || "inGame" === DO) && (null === MO || void 0 === MO || MO.restartWorkers(), null === SO || void 0 === SO || SO.startWorkers())
      }({
        mesh: Jk,
        worldgen: qk,
        modelPool: nk
      }, ZD.e.get("gameState"))
    }

    function BL(OO) {
      OL = OO, DL && mL(DL, OO), fL()
    }

    function mL(OO, DO) {
      OO.style.visibility = DO ? "visible" : "hidden"
    }

    function FL(OO) {
      var DO;
      const MO = OO.roomName,
        TO = null !== (DO = OO.joinOptions.lobbyName) && void 0 !== DO ? DO : null;
      return () => {
        KL(MO, TO)
      }
    }

    function tL() {
      return MO.e(163).then((() => MO(56493))).then((OO => {
        let {
          invalidateGuestTrafficCode: DO
        } = OO;
        return DO()
      })).catch((OO => {
        console.warn(`${ou} the cached traffic code could not be dropped`, OO)
      }))
    }

    function oL(OO, DO, MO) {
      var SO, HO, IO;
      let uO = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      if (HL) return;
      if ((null === (SO = ca) || void 0 === SO ? void 0 : SO.conn) !== OO) return void(null !== Na && IQ.set(OO, {
        code: DO,
        reason: MO
      }));
      Oz("lost");
      const kO = (null === (HO = BQ) || void 0 === HO ? void 0 : HO.conn) !== OO,
        {
          rejoin: aO,
          game: QO,
          joinedAt: LO
        } = ca;
      qL(), Lg();
      const gO = (0, kD.g)(DO, (0, NH.h)(OO));
      if (console.info(`${ou} the game's connection closed with code ${DO} (${null!==(IO=gO.name)&&void 0!==IO?IO:"unrecognised"})`), DO === TO.d.gameOrPluginKick.code || uO || (0, mT.reportDisconnect)(gO, Rk, {
          closeReason: MO,
          sinceJoinedMs: performance.now() - LO,
          game: QO
        }), gO.requiresRefresh) {
        const OO = "outdatedVersion" === gO.name,
          MO = new Error(`the game's connection closed with code ${DO}`),
          TO = () => null === ca && null === Na;
        return void tz({
          site: mT.JOIN_SITE,
          error: MO,
          outdated: OO
        }, (() => {
          TO() && vL(gO, null, !1)
        }), {
          stillWanted: TO
        })
      }
      const zO = gO.canReconnect ? aO : null,
        EO = null !== zO && (gO.automaticallyReconnect || kO && oQ && "inactivity" === gO.name) && YL(DO);
      vL(gO, zO, EO)
    }

    function vL(OO, DO, MO) {
      var SO;
      let HO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {
        reasonKey: null,
        canPlayAgain: !1
      };
      if (SL) return;
      gI.e.unwantedLeave(MO && null !== DO && 0 === TQ.size), null === (SO = MQ) || void 0 === SO || SO.abort();
      const IO = new AbortController;
      MQ = IO;
      const uO = null === DO ? null : () => {
        IO.signal.aborted || (IO.abort(), DO())
      };
      if (MO && null !== uO) {
        const DO = OO.code === TO.d.roomOutOfMemory.code;
        OQ = performance.now(), DO && (DQ = OQ);
        const MO = new JM.c(RT.d, (() => {
          OQ = performance.now(), DO && (DQ = OQ), uO()
        }));
        IO.signal.addEventListener("abort", (() => {
          MO.stop()
        }))
      }
      const kO = {
        code: OO.code,
        name: OO.name,
        reason: OO.reason,
        reasonKey: HO.reasonKey,
        reconnect: uO,
        reconnecting: MO,
        requiresRefresh: OO.requiresRefresh,
        canPlayAgain: HO.canPlayAgain
      };
      if (TQ.size > 0)
        for (const TO of [...TQ]) try {
          TO(kO)
        } catch (aO) {
          console.error(`${ou} an unwanted-leave listener threw`, aO)
        } else dD((0, WD.j)(OO, null !== uO, MO), IO.signal).then((DO => {
          DO && (null !== uO ? uO() : OO.requiresRefresh && (0, CD.k)())
        }))
    }
    const VL = {
      attachSocket: OO => Tg(OO),
      onConnection: OO => (uQ.add(OO), () => {
        uQ.delete(OO)
      }),
      sendRaw: (OO, DO) => {
        const MO = lk;
        return null !== MO && MO.conn === OO && pz(MO, DO)
      },
      leaveRoom: dL,
      closeSocket: OO => {
        var DO;
        (null === (DO = lk) || void 0 === DO ? void 0 : DO.conn) === OO && Sg()
      },
      flushNet: Hg
    };

    function bL(OO) {
      var DO;
      let {
        aux: MO,
        payload: TO
      } = OO;
      null === (DO = Zk) || void 0 === DO || DO.queueOptions(MO, TO)
    }

    function GL(OO, DO) {
      bL(function(OO, DO) {
        return lI = OO ? {
          preventMovement: DO
        } : null, OO ? dI(DO) : {
          aux: TT.dc.AdEnd,
          payload: NI
        }
      }(OO, DO))
    }

    function nL(OO) {
      var DO;
      ya = OO, null === (DO = Zk) || void 0 === DO || DO.setUiPrefs(OO)
    }

    function Og(OO, DO) {
      Ak.setMaster(OO, DO)
    }

    function Dg(OO) {
      var DO;
      ia = OO, null === (DO = Zk) || void 0 === DO || DO.setEnvPrefs(OO)
    }

    function Mg(OO) {
      var DO;
      Ya = OO, null === (DO = Zk) || void 0 === DO || DO.setLookPrefs(OO)
    }

    function Tg(OO) {
      var DO;
      let MO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new URL(OO.url).origin,
        TO = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      if (OO.readyState === WebSocket.CLOSING || OO.readyState === WebSocket.CLOSED) return console.warn(`${ou} a closing or closed socket can't be attached`), null;
      const SO = Zk;
      if (!SO || SO.isStopped) return console.warn(`${ou} no core is running to attach a socket to`), OO.close(), null;
      if (null === (0, nO.l)()) return console.warn(`${ou} the game has not started to attach a socket to`), OO.close(), null;
      if (za > TT.w) return console.warn(`${ou} this core has attached all the sockets it can; reload to play on`), OO.close(), null;
      if (Aa && !Za && (Vg(SO, !1, "all"), SO.isStopped || HL)) return OO.close(), null;
      Sg();
      const HO = za++;
      if (!Xg(SO, "open", HO, TO ? TT.bc.Resume : 0)) return OO.close(), null;
      TO || DM.c.reset(), na = null === Na ? null : {
        join: Na,
        conn: HO,
        activated: !1
      }, OO.binaryType = "arraybuffer";
      const IO = new dT((() => {
          ! function(OO, DO) {
            if (lk !== DO || OO.isStopped || null === kg(DO, Tk)) return;
            DO.detach(), lk = null, ug(OO, DO, Tk, "", !0), DO.ws.close()
          }(SO, uO)
        })),
        uO = {
          ws: OO,
          conn: HO,
          pending: [],
          pendingBytes: 0,
          left: !1,
          resume: TO,
          token: null,
          detach: () => {
            IO.dispose(), OO.removeEventListener("message", kO), OO.removeEventListener("open", aO), OO.removeEventListener("close", QO)
          }
        },
        kO = OO => {
          if (OO.data instanceof ArrayBuffer) {
            var DO;
            const MO = new Uint8Array(OO.data);
            IO.heard(), uO.token = null !== (DO = (0, qT.c)(MO)) && void 0 !== DO ? DO : uO.token,
              function(OO, DO, MO) {
                qz(OO, (() => {
                  OO.rings.net.writeFrame(DO, MO) || OO.crash(CT.p, `a socket frame of ${MO.byteLength} bytes did not fit the net-in ring`)
                }));
                const TO = OO.rings.net.cursor >= Mk;
                !Bz() && (TO || OO.netWrittenSinceFrame >= Dk) && Vg(OO, !1, document.hidden ? "all" : "budget");
                Fz(OO)
              }(SO, HO, MO)
          }
        },
        aO = () => {
          TO || (0, PO.P)("wasm_socket_open", performance.now());
          for (const DO of uO.pending.splice(0)) OO.send(DO);
          uO.pendingBytes = 0
        },
        QO = OO => {
          if (lk === uO && SO.rings.net.cursor > 0 && Vg(SO, !1, "all"), lk === uO) {
            if (uO.detach(), lk = null, ug(SO, uO, OO.code, OO.reason) || Ig(SO, uO)) return;
            Xg(SO, "close", HO), ag(HO, uO.left), oL(HO, OO.code, OO.reason)
          }
        };
      return OO.addEventListener("message", kO), OO.addEventListener("open", aO), OO.addEventListener("close", QO), lk = uO, null === (DO = (0, nO.l)()) || void 0 === DO || DO.socketAttached(HO), (0, zO.o)({
        websocketUrl: MO
      }), HO
    }

    function Sg() {
      const OO = lk;
      if (!OO) return;
      const DO = Zk,
        MO = OO.resume;
      MO && (Hg(), lk !== OO) || (lk = null, OO.detach(), OO.ws.close(), null !== DO && (Ig(DO, OO) || MO && ug(DO, OO, Sk)) || (null !== DO && Xg(DO, "close", OO.conn), ag(OO.conn, OO.left)))
    }

    function Hg() {
      const OO = Zk;
      null !== OO && !OO.isStopped && !HL && !Za && OO.rings.net.cursor > 0 && Vg(OO, !1, "all")
    }

    function Ig(OO, DO) {
      var MO;
      if (!DO.resume) return !1;
      const TO = Ja;
      return null !== TO && null !== DO.token && "" !== DO.token && (TO.pendingHold = {
        conn: DO.conn,
        token: `${TO.roomId}:${DO.token}`
      }), Xg(OO, "close", DO.conn), null === (MO = (0, nO.l)()) || void 0 === MO || MO.socketDetached(DO.conn), !0
    }

    function ug(OO, DO, MO) {
      let TO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "",
        SO = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
      const HO = kg(DO, MO);
      if (null === HO) return !1;
      const {
        held: IO,
        token: uO,
        game: kO,
        joinedAt: aO
      } = HO;
      if (!Xg(OO, "close", DO.conn, TT.z.Held)) return !0;
      console.warn(`${ou} the game's connection ${SO?"went silent":`dropped with code ${MO}`}, holding it`);
      const QO = {
        closeReason: TO,
        sinceJoinedMs: performance.now() - aO,
        game: kO
      };
      return (0, mT.reportDisconnect)((0, kD.g)(MO), Rk, QO, SO ? "silent" : void 0), IO.heldConn = DO.conn, IO.dropCode = MO, IO.pendingHold = {
        conn: DO.conn,
        token: `${IO.roomId}:${uO}`
      }, Za || Vg(OO, !1, "all"), !0
    }

    function kg(OO, DO) {
      const MO = Ja,
        SO = ca,
        HO = OO.token;
      return null === MO || null === SO || HL || OO.left || SO.conn !== OO.conn || null === HO || "" === HO ? null : (0, TO.h)(DO) && MO.resume.canHoldSeat() ? {
        held: MO,
        token: HO,
        game: SO.game,
        joinedAt: SO.joinedAt
      } : null
    }

    function ag(OO, DO) {
      var MO;
      null === (MO = (0, nO.l)()) || void 0 === MO || MO.closeGame(OO), (0, fI.e)().close(OO), DO || (0, zO.o)({
        websocketUrl: null
      })
    }

    function Qg() {
      const OO = Va;
      if (null === OO) return;
      const DO = (0, nO.l)();
      HL || null === DO || DO.EY(OO) ? Va = null : performance.now() - Ra.pause >= kk && (Ra.pause = performance.now(), console.warn(`${ou} the cmd ring had no room for SetPaused(${OO}): written before the next frame`))
    }

    function Lg() {
      const OO = Ja;
      Ja = null, null === OO || void 0 === OO || OO.resume.dispose()
    }

    function gg(OO, DO) {
      var MO, TO;
      const {
        heldConn: SO
      } = OO, HO = OO.resume.resumingConn;
      OO.heldConn = 0, OO.pendingHold = null, Ja === OO && (Ja = null), "left" === DO ? OO.resume.leave() : OO.resume.dispose(), 0 === va || (null === (MO = lk) || void 0 === MO ? void 0 : MO.conn) !== va || "left" === DO && (null === (TO = Wa) || void 0 === TO ? void 0 : TO.conn) === va || xg(va), "gaveUp" === DO && 0 !== HO && xg(HO), 0 !== SO && "refused" !== DO && (console.info(`${ou} the game held through its drop ${"left"===DO?"was left":"is given up"}`), null === Zk || Zk.isStopped || Xg(Zk, "close", SO), ag(SO, !1))
    }

    function zg(OO, DO) {
      const MO = DO.indexOf(":");
      return {
        roomId: MO < 0 ? OO.roomId : DO.slice(0, MO),
        roomToken: DO.slice(MO + 1)
      }
    }

    function Eg(OO) {
      (0, pO.logClientMeasurement)("join_preload", OO, {
        client: "wasm"
      })
    }

    function Pg(OO) {
      var DO;
      Ba = OO;
      const MO = OO.replayOffer && oa !== OO.conn;
      ta = MO ? OO.conn : 0, ma = MO || Fa.has(OO.conn) ? 0 : OO.conn, rO.admitted(), OO.conn === va && (va = 0);
      const TO = Ja;
      null !== TO && (null === (DO = ca) || void 0 === DO ? void 0 : DO.conn) === OO.conn && TO.resume.onInitialInfo(OO)
    }

    function xg(OO) {
      var DO;
      const MO = lk;
      (null === MO || void 0 === MO ? void 0 : MO.conn) === OO && (MO.left = !0, null === (DO = (0, nO.l)()) || void 0 === DO || DO.socketLeft(), (0, zO.o)({
        websocketUrl: null
      }), dL(OO) ? setTimeout((() => {
        lk === MO && Sg()
      }), QD.d) : Sg())
    }

    function Xg(OO, DO, MO) {
      let TO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        SO = !1;
      return qz(OO, (() => {
        const {
          net: HO
        } = OO.rings;
        SO = "open" === DO ? HO.writeOpen(MO, TO) : HO.writeClose(MO, TO), SO || OO.crash(CT.p, `a socket ${DO} did not fit the net-in ring`)
      })), SO
    }

    function pg(OO, DO, MO) {
      let TO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const SO = "noContext" === DO ? "noContext" : "blockedAfterLoss" === DO ? "graphicsLost" : OO;
      (0, mT.showUnsupported)(SO, "unsupported", MO, {
        ...TO,
        decline: DO
      })
    }
    const wg = 1500;

    function Cg(OO) {
      return (0, XT.F)(OO) && (0, XT.G)(OO)
    }
    const Zg = "wasmNoContextWaited";

    function Kg(OO, DO) {
      const MO = (0, XT.G)(OO),
        TO = MO ? (0, XT.Nb)() : "",
        SO = DO || (0, XT.zb)(TO) ? "blockedAfterLoss" : MO ? "noContext" : "unsupported",
        HO = `No WebGPU or WebGL2, and WebGL1 lacks ${OO.missing.join(", ")}`;
      return {
        decline: SO,
        detail: "" === TO ? HO : `${HO}; ${TO}`,
        details: {
          missing: OO.missing.join(",")
        },
        retries: "unsupported" !== SO && nQ
      }
    }
    const Ug = "; again after a reload";

    function sg() {
      try {
        Cz()
      } catch (OO) {
        console.warn(`${ou} stopping before the reload threw`, OO)
      }
    }

    function Ag(OO) {
      console.warn(`${ou} ${OO}: reloading once more onto the wasm client`), (0, eI.n)(), (0, mT.flushCrashReports)(CD.e).then(CD.k, CD.k)
    }

    function Rg() {
      return nQ && "address" !== GD.p.reason
    }

    function jg(OO, DO, MO, TO) {
      return zQ(OO, DO, MO, TO)
    }

    function eg() {
      null === xQ || null === Zk || Zk.isStopped || HL || null !== Da || null === zk || (Da = xQ(zk, Yg, Wg().follow))
    }

    function yg() {
      var OO, DO, MO;
      return null !== (OO = null === (DO = Uk) || void 0 === DO || null === (MO = DO.textures) || void 0 === MO ? void 0 : MO.files()) && void 0 !== OO ? OO : null
    }

    function ig(OO) {
      Wg().follow((DO => {
        null !== DO && Promise.all([Promise.all([MO.e(308), MO.e(65)]).then((() => MO(56553))), (0, eI.J)()]).then((OO => {
          let [{
            followPagePackFiles: MO
          }, TO] = OO;
          const SO = null === TO || (0, XT.F)(TO) ? "webgl" : TO.backend;
          MO(DO, LI.g, SO, (OO => {
            LI.g.setPageFiles(OO)
          }), Yg)
        }), (DO => {
          console.warn(`${ou} the texture pack's files didn't load: the previews draw the shipped ones until the next opens`, DO), OO()
        }))
      }))
    }

    function Yg(OO, DO) {
      console.warn(`${ou} ${OO}`, DO)
    }

    function Wg() {
      return Kk ??= new GI({
        load: OO => Promise.all([MO.e(308), MO.e(81)]).then((() => MO(56555))).then((DO => {
          let {
            startPageTexturePackFeed: MO
          } = DO;
          return MO(Yg, OO)
        })),
        store: mO.f,
        xL: OO => {
          Yk.then((() => {
            (0, mT.reportTexturePackFeedLoadFailure)(OO, Rk)
          }))
        }
      }), Kk
    }
    const fg = OO => Wg().follow(OO);

    function Ng() {
      return Wg().loaded()
    }
    const lg = function(OO, DO, MO) {
        let TO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => performance.now(),
          SO = 0;
        return async function(HO, IO) {
          let uO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !0;
          const kO = ++SO,
            aO = TO() + DO,
            QO = await
          function(OO, DO) {
            let MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {};
            return new Promise((TO => {
              const SO = setTimeout((() => {
                TO(null), OO.then((OO => {
                  null !== OO && (OO.joinedWithout(), MO(OO))
                }))
              }), DO);
              OO.then((OO => {
                clearTimeout(SO), TO(OO)
              }))
            }))
          }(OO(HO), DO, (OO => {
            kO === SO && uO() && IO(OO, TO() + DO).catch((OO => {
              MO("the texture pack step after the join failed", OO)
            }))
          }));
          return null === QO ? null : IO(QO, aO)
        }
      }((OO => (0, rD.m)(OO) ? Wg().request() : Wg().forJoin()), bI.c, Yg),
      dg = function(OO, DO) {
        let MO = !1;
        return {
          setGamePackConfirm: OO => {
            MO = null !== OO, DO(OO)
          },
          packStep: (DO, TO, SO) => OO(DO, TO, (() => MO && SO()))
        }
      }(lg, (OO => {
        Wg().setGamePackConfirm(OO)
      }));

    function qg(OO) {
      dg.setGamePackConfirm(OO)
    }

    function hg() {
      if (HL || null !== ZQ || null === XQ || null === CQ) return;
      const {
        backend: OO,
        canvas: DO,
        fallbackReason: MO,
        adapterVendor: TO
      } = CQ, SO = XQ;
      XQ = null;
      try {
        ZQ = SO({
          backend: OO,
          canvas: DO,
          fallbackReason: MO,
          adapterVendor: TO,
          joinedGame: () => HL ? null : Wa,
          canSend: () => !HL && null !== Wa && Wa.conn === ma,
          inGame: cg,
          shaderPackReach: () => {
            var OO, DO;
            return null !== (OO = null === (DO = Ia) || void 0 === DO ? void 0 : DO.reachInJoinedGame()) && void 0 !== OO ? OO : null
          },
          shaderPackImpl: () => {
            var OO, DO;
            return null !== (OO = null === (DO = Ia) || void 0 === DO ? void 0 : DO.implInJoinedGame()) && void 0 !== OO ? OO : null
          },
          shaderPackSpotFrames: () => {
            var OO, DO;
            return null !== (OO = null === (DO = Zk) || void 0 === DO ? void 0 : DO.shaderPackSpotFrames()) && void 0 !== OO ? OO : null
          },
          jR: () => Ma,
          msaa: () => wQ > 1,
          writeCmd: (OO, DO, MO) => null !== zk && zk(OO, DO, MO),
          takeFailedMeshJobs: () => {
            var OO, DO;
            return null !== (OO = null === (DO = Jk) || void 0 === DO ? void 0 : DO.takeFailedMeshJobs()) && void 0 !== OO ? OO : 0
          },
          readLoadCounts: OO => {
            var DO, MO;
            return null !== (DO = null === (MO = Zk) || void 0 === MO ? void 0 : MO.readLoadCounts(OO)) && void 0 !== DO && DO
          },
          mainStalled: (OO, DO, MO, TO) => {
            (0, mT.reportMainStall)(OO, DO, MO, TO, Rk)
          },
          Py: OO => {
            var DO, MO, TO;
            return null !== (DO = null === (MO = LQ) || void 0 === MO || null === (TO = MO.Py) || void 0 === TO ? void 0 : TO.call(MO, OO)) && void 0 !== DO ? DO : -1
          }
        })
      } catch (HO) {
        console.error(`${ou} the frame telemetry didn't start`, HO)
      }
    }

    function rg(OO, DO) {
      try {
        var MO, TO, SO;
        const HO = kQ && null !== (MO = null === (TO = Zk) || void 0 === TO || null === (SO = TO.lastHeader) || void 0 === SO ? void 0 : SO.renderPending) && void 0 !== MO ? MO : 0;
        (0, gH.i)(DO, OO, cg() && !(null !== lI), HO)
      } catch (HO) {
        (0, gH.C)(), console.error(`${ou} the quality steps stopped`, HO)
      }
    }

    function cg() {
      return null !== Wa && BQ === Wa && !HL
    }

    function Jg(OO) {
      const DO = ZQ;
      ZQ = null;
      try {
        null === DO || void 0 === DO || DO.stop()
      } catch {}
      console.error(`${ou} the frame telemetry threw: it stops`, OO)
    }

    function Bg(OO) {
      var DO, MO, TO, SO;
      if ((0, fI.e)().fire(OO), "message" === OO.type) {
        if (Ua++, OO.xu === TT.Lc.ERROR && null !== Na) {
          var HO;
          const {
            text: DO,
            dropsCache: MO
          } = (0, kD.j)((new TextDecoder).decode(OO.payload));
          SQ ||= MO, (null === (HO = na) || void 0 === HO ? void 0 : HO.conn) === OO.conn && (HQ = DO)
        } else if (OO.xu === ST.ic.ResumeComplete) {
          var IO;
          oa = OO.conn, OO.conn === ta && (ta = 0, ma = Fa.has(OO.conn) ? 0 : OO.conn), null === (IO = Ja) || void 0 === IO || IO.resume.onResumeComplete(OO.conn)
        }
        return
      }
      OO.phase === TT.D.Left ? sa = OO.conn : OO.phase === TT.D.Activated && (null === (DO = na) || void 0 === DO ? void 0 : DO.conn) === OO.conn ? na.activated = !0 : OO.phase === TT.D.Resumed ? function(OO) {
        var DO, MO;
        va = OO;
        const TO = Ja;
        if (null === TO || 0 === TO.heldConn || (null === (DO = lk) || void 0 === DO ? void 0 : DO.conn) !== OO || !lk.resume || null === ca) return;
        console.info(`${ou} the game resumed on conn ${OO}, waiting for its InitialInfo`);
        const SO = TO.heldConn;
        TO.heldConn = 0, lk.resume = !1, ca.conn = OO, (null === (MO = ha) || void 0 === MO ? void 0 : MO.conn) === SO && (ha = {
          conn: OO,
          info: ha.info
        }), DM.c.apply({
          shopInfo: null,
          _shopVersion: cD.c
        })
      }(OO.conn) : OO.phase === TT.D.Held ? function(OO) {
        var DO;
        const MO = Ja,
          TO = null !== (DO = null === MO || void 0 === MO ? void 0 : MO.pendingHold) && void 0 !== DO ? DO : null;
        if (null !== MO && null !== TO && TO.conn === OO) return MO.pendingHold = null, MO.heldConn = OO, va = 0, console.warn(`${ou} the core holds the game, reconnecting`), void MO.resume.onDropped(TO.token);
        if (OO === va) {
          va = 0;
          const DO = Zk;
          null === DO || DO.isStopped || (console.info(`${ou} the core held again a resumed game the shell ended before its InitialInfo: closing it again`), Xg(DO, "close", OO))
        }
      }(OO.conn) : OO.phase === TT.D.Closed && (null === (MO = Ja) || void 0 === MO || null === (TO = MO.pendingHold) || void 0 === TO ? void 0 : TO.conn) === OO.conn && (Ja.heldConn === OO.conn ? function(OO) {
        const DO = OO.heldConn,
          MO = OO.dropCode;
        gg(OO, "refused"), console.info(`${ou} the core didn't hold the game through its drop: it hadn't started`), queueMicrotask((() => {
          ag(DO, !1), oL(DO, MO, "", !0)
        }))
      }(Ja) : Ja.pendingHold = null), OO.phase !== TT.D.Held && OO.phase !== TT.D.Left && OO.phase !== TT.D.Closed || (Fa.add(OO.conn), OO.conn === ma && (ma = 0));
      const uO = Object.keys(TT.D).find((DO => TT.D[DO] === OO.phase)),
        kO = 0 === OO.code ? "" : ` (code ${OO.code})`;
      console.info(`${ou} conn ${OO.conn}: ${null!==uO&&void 0!==uO?uO:OO.phase}${kO}, ${Ua} raw messages so far`), (null === (SO = Wa) || void 0 === SO ? void 0 : SO.conn) !== OO.conn || OO.phase !== TT.D.Left && OO.phase !== TT.D.Closed || lL(null), qa !== OO.conn || OO.phase !== TT.D.Left && OO.phase !== TT.D.Closed || (qa = null, null === Wa && null === Na && gI.e.setGame(void 0));
      for (const QO of [...uQ]) try {
        QO(OO.conn, OO.phase, OO.code)
      } catch (aO) {
        (0, HT.o)(aO, `${ou} a connection listener threw`)
      }
    }
    const mg = 9e4,
      Fg = 1e3;

    function tg() {
      (0, eI.n)(), GQ.forget(), null === Wa && null === Na || (0, HS.d)(), queueMicrotask((() => {
        sg(), (0, mT.flushCrashReports)(CD.e).then(CD.k, CD.k)
      }))
    }

    function og() {
      const OO = Zk;
      null === OO || OO.isStopped || null === lk || Za || !OO.hasPendingCommands() || Vg(OO, !1, "budget")
    }

    function vg(OO) {
      var DO;
      const MO = Wa;
      OO.persisted || null === MO || (null === (DO = lk) || void 0 === DO ? void 0 : DO.conn) !== MO.conn || lk.left || MO.leave()
    }

    function Vg(OO, DO, TO) {
      let SO = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3],
        HO = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "other";
      const IO = Za;
      Za = !0;
      try {
        const uO = OO.rings.net.cursor >= Mk;
        uO && "all" !== TO && !document.hidden && Rz("backlog", `a shown tab's net-in is ${OO.rings.net.cursor} bytes behind: one frame reads it all`);
        return function(OO, DO, TO, SO, HO, IO) {
          var uO, kO, aO, QO, LO;
          if (HL) return !1;
          const gO = performance.now();
          if (qz(OO, Gg), HL || OO.isStopped) return !1;
          xz() && La("modelsIn");
          Qg(), Ea = performance.now();
          const zO = Ea;
          sa = null, Aa = !1, (0, GO.J)(), null === (uO = Vk) || void 0 === uO || uO.beforeFrame(), AH(Ea, OO), (0, GO.B)(Ea, ng), Ca = !0;
          const EO = DO && Pz();
          null !== jk && RM.c.beforeFrame(jk, Ea);
          let xO;
          try {
            xO = OO.frame(Ea, EO, TO)
          } finally {
            Ca = !1
          }
          if (!xO) return !1;
          const pO = OO.lastFrameKind;
          null === (kO = UQ) || void 0 === kO || kO.frame(OO, pO, {
            enteredMs: gO,
            coreStartMs: zO,
            raf: HO,
            nested: IO,
            skippedAnimationFrames: Ka
          }), IO || (Ka = 0);
          pQ.observe(null !== (aO = null === (QO = OO.lastHeader) || void 0 === QO ? void 0 : QO.chunksCancelled) && void 0 !== aO ? aO : 0);
          const wO = (0, ZM.d)(pO);
          (function(OO) {
            null !== wu && wu.afterFrame(performance.now(), OO)
          })(wO), null === (LO = sQ) || void 0 === LO || LO.frame(OO, Ea), DO && (tQ = wO);
          wO && ((0, vD.e)(), (0, PM.e)(Ea), qQ.frame(Ea), vQ.end());
          if (null !== ZQ) try {
            ZQ.frameRan(OO, Ea, performance.now(), pO)
          } catch (ZO) {
            Jg(ZO)
          }
          "drawn" === pO && Ez() && function() {
            for (const OO of [...AI]) OO()
          }();
          OO.forEachNetOut(Xz);
          const CO = lk;
          null !== sa && (null === CO || void 0 === CO ? void 0 : CO.conn) === sa && pz(CO, QD.g);
          zz(OO), mQ.watching && function(OO) {
            const DO = mQ.frame(BQ, OO.headerWord(ST.K.LoadSteps));
            if (null === DO) return;
            setTimeout((() => {
              Wa === DO && BQ !== DO && (0, PO.A)()
            }), 0)
          }(OO);
          (function(OO) {
            const DO = 0 !== (OO.headerWord(ST.K.LoadSteps) & ST.U.JoinPreload);
            DO !== da && (da = DO, (0, mT.setCrashAdPreload)(DO), (0, bT._)())
          })(OO), DO && (! function(OO) {
            var DO, TO, SO, HO, IO;
            if (null === Wa || !Pz()) return;
            const uO = OO.headerWord(ST.K.LoadSteps);
            null === dQ || BQ === Wa && !dQ.frame(Ea, 0 !== (uO & ST.W.TerrainDrawn)) || (dQ = null);
            if (0 === (uO & ST.U.PlayerBound)) return;
            const kO = OO.lastHeader,
              aO = !kQ || 0 === (null === kO || void 0 === kO ? void 0 : kO.renderPending);
            !iQ && aO && (iQ = !0, performance.mark(Ok));
            if (BQ === Wa) return;
            const QO = null !== (DO = null === kO || void 0 === kO ? void 0 : kO.firstView) && void 0 !== DO ? DO : TT.Z.NotYet;
            if (kQ && QO === TT.Z.NotYet) return void(0, LS.o)();
            if (yQ && (!0 !== (null === (TO = (0, nO.l)()) || void 0 === TO ? void 0 : TO.isSessionLive) || !aO)) return;
            var LO;
            BQ = Wa, vQ.shown(), (0, PI.d)().view(), kQ && null !== ca && (0, fH.f)(ca.game, null !== (LO = OO.firstViewTerrainCodes()) && void 0 !== LO ? LO : []);
            const gO = Wa;
            if (setTimeout((() => {
                if (Wa === gO) {
                  const OO = performance.now();
                  (0, LS.k)((() => {
                    Wa === gO && (0, PO.y)(OO)
                  }))
                }
              }), 0), null === (SO = Ia) || void 0 === SO || SO.playable(), function() {
                clearTimeout(Nk), Nk = setTimeout((() => {
                  cg() && cz((OO => {
                    let {
                      prefetchWorldgenWorker: DO
                    } = OO;
                    DO()
                  }))
                }), Lk)
              }(), rM(gO, Jz), yQ) return;
            yQ = !0, hQ.done(), qQ.shown(), performance.mark(qI.c), null === (HO = sQ) || void 0 === HO || HO.view(), gu((() => nk)), (0, lS.k)("render") && Promise.all([MO.e(110), MO.e(69)]).then((() => MO(7542))).then((OO => {
              let {
                renderDebugPlayable: DO
              } = OO;
              DO()
            }), (OO => {
              console.warn("The render debug topic didn't load", OO)
            }));
            const zO = Math.round(performance.now()),
              EO = OO.readViewQueuedPrograms();
            null !== EO && (0, PO.P)("wasm_view_links", zO, (0, XO.gc)(EO));
            const xO = null === lQ || null === fQ ? 0 : Math.max(0, fQ - lQ),
              pO = null === lQ ? null : Math.max(0, zO - lQ),
              wO = kQ ? OO.readFirstViewWait(xO, null !== pO && void 0 !== pO ? pO : 0) : null;
            null !== wO && (0, PO.L)(wO);
            let CO = null;
            if (kQ && QO !== TT.Z.Drawn) {
              const DO = QO === TT.Z.HeldBackstop ? "held_draws" : "long",
                {
                  cause: MO
                } = Qz(OO);
              if (console.warn(`${ou} playable at ${zO} ms on the first view's ${DO} backstop, ${MO}: it wasn't drawn whole in time`), CO = {
                  backstop: DO,
                  cause: MO
                }, (0, PO.P)("wasm_view_backstop", zO, `${DO}:${MO}`), "long" === DO) {
                var ZO, KO;
                const DO = null !== (ZO = null === (KO = ca) || void 0 === KO ? void 0 : KO.game) && void 0 !== ZO ? ZO : "";
                dQ = new IS.c((() => {
                  const {
                    cause: MO,
                    census: TO
                  } = Qz(OO);
                  (0, mT.reportFirstViewNoTerrain)(DO, MO, TO, Rk), (0, bD.v)("noTerrain")
                }))
              }
            } else console.info(`${ou} playable at ${zO} ms${kQ?"":" (no renderer)"}`);
            null === (IO = UQ) || void 0 === IO || IO.playable({
              at: zO,
              sinceBoundMs: pO,
              rendererBound: kQ,
              shownBy: CO
            }), setTimeout(PQ, 0), (0, IM.f)().catch((OO => {
              console.error(`${ou} item sprites didn't load, so item particles show the missing texture`, OO)
            })), MI.e.warm()
          }(OO), wO && null !== Wa && 0 !== (OO.headerWord(ST.K.LoadSteps) & ST.W.MeshLanded) && (FQ = Wa), (0, TI.k)(null !== Wa && FQ === Wa && BQ !== Wa), (0, TI.o)(null !== Wa), (0, TI.p)(null !== Wa && BQ === Wa));
          (0, CT.D)(OO, {
            worldgen: qk,
            mesh: Jk
          }),
          function(OO) {
            OO.forEachEvent(jH);
            for (const DO of RH) try {
              (0, ZH.b)(DO)
            } catch (ZO) {
              if ((0, HT.k)(ZO)) {
                OO.crashOn(CT.g, ZO);
                break
              }
              console.error(`${UH} an input action listener threw`, ZO)
            }
            RH.length = 0
          }(OO), SO && (0, CM.e)();
          return !OO.isStopped
        }(OO, DO, "all" === TO || uO, SO, "animationFrame" === HO && !IO, IO)
      } finally {
        Za = IO, IO || (xa = performance.now(), fL())
      }
    }

    function bg(OO) {
      console.error(`${ou} a frame-start listener threw`, OO)
    }

    function Gg() {
      var OO, DO, MO, TO;
      null === (OO = Gk) || void 0 === OO || OO.drain(zk, Ek), null === (DO = Ta) || void 0 === DO || DO.drain(zk), null === (MO = Sa) || void 0 === MO || MO.drain(performance.now()), EQ(zk), null === (TO = Da) || void 0 === TO || TO.drain()
    }

    function ng(OO) {
      console.error(`${ou} a before-frame listener threw`, OO)
    }

    function Oz(OO) {
      var DO, MO;
      const TO = Zk;
      if (null === TO) return;
      if (Sz()) return void qQ.shown();
      const SO = qQ.end(OO, performance.now());
      if (null === SO) return;
      const {
        cause: HO,
        census: IO,
        loadSteps: uO
      } = Qz(TO), kO = {
        cause: HO,
        bound: 0 !== (uO & ST.U.PlayerBound),
        preload: 0 !== (uO & ST.U.JoinPreload),
        startupLoaded: Pz(),
        renderPending: null !== (DO = null === (MO = TO.lastHeader) || void 0 === MO ? void 0 : MO.renderPending) && void 0 !== DO ? DO : 0,
        wait: TO.readFirstViewWait(0, 0),
        canvasEmpty: null !== CQ && (0, uS.f)(CQ.element, CQ.canvas)
      };
      kO.bound && null === kO.wait && console.warn(`${ou} the first view's wait couldn't be read as the load ended: its report says lacked none`), (0, mT.reportFirstViewUnshown)(JQ, SO, kO, IO, Rk), "hidden" !== OO && "pagehide" !== OO || (0, mT.flushCrashReports)(CD.e)
    }

    function Dz() {
      document.hidden ? (oQ = !0, Oz(Tz())) : qQ.pageShown(performance.now())
    }

    function Mz() {
      Oz(document.hidden ? Tz() : "pagehide")
    }

    function Tz() {
      return (0, UT.c)(performance.now()) ? "ad" : "hidden"
    }

    function Sz() {
      var OO;
      return !0 === (null === (OO = Zk) || void 0 === OO ? void 0 : OO.isStopped) || HL || (0, eI.d)()
    }

    function Hz() {
      var OO, DO, MO;
      return null !== (OO = null !== (DO = null === (MO = ca) || void 0 === MO ? void 0 : MO.game) && void 0 !== DO ? DO : la) && void 0 !== OO ? OO : ""
    }

    function Iz() {
      rQ || (rQ = !0, hQ.start(performance.now(), document.hidden, ek && null !== Zk ? "core_ready" : "boot") && (cQ = !0, document.addEventListener("visibilitychange", kz), window.addEventListener("pagehide", az), nQ && (kO.k.subscribe("leftPlayPage", (() => {
        uz("left")
      })), kO.k.subscribe("joinFailed", (() => {
        hQ.done()
      }))), (0, mT.warmCrashCounts)()))
    }

    function uz(OO) {
      var DO, MO;
      if (Sz() || "left" !== OO && nQ && !(0, KT.d)(window.location.pathname)) return void hQ.done();
      const TO = performance.now(),
        SO = hQ.end(OO, TO);
      if (null === SO) return;
      const HO = null !== (DO = null === (MO = (0, gO.c)()) || void 0 === MO ? void 0 : MO.endedAt) && void 0 !== DO ? DO : null,
        IO = (0, gO.f)() ? "showing" : null !== HO && HO >= TO - SO.waitedMs ? "shown" : "none";
      (0, mT.reportBootUnshown)(Hz(), SO, {
        matchmaking: (0, TM.b)(),
        pack: (0, xO.e)(),
        videoAd: IO
      }, Rk), "hidden" !== OO && "pagehide" !== OO || (0, mT.flushCrashReports)(CD.e)
    }

    function kz() {
      document.hidden ? uz("hidden") : hQ.pageShown(performance.now())
    }

    function az() {
      uz(document.hidden ? "hidden" : "pagehide")
    }

    function Qz(OO) {
      const DO = (0, nO.l)(),
        MO = (0, nO.v)(),
        TO = null === DO || null === MO ? null : MO.readDrawCensus(DO.api),
        SO = OO.headerWord(ST.K.LoadSteps);
      return {
        cause: (0, IS.k)(SO, TO),
        census: TO,
        loadSteps: SO
      }
    }
    const Lz = {
      WorldgenQueued: "wasm_worldgen_queued",
      WorldgenGenerated: "wasm_worldgen_generated",
      ChunkRequested: "wasm_chunk_requested",
      ChunkStored: "wasm_chunk_stored",
      MeshLanded: "wasm_mesh_landed",
      PlayerChunk: "wasm_player_chunk",
      TerrainDrawn: "wasm_terrain_drawn"
    };

    function gz(OO) {
      return Object.entries(Lz).filter((DO => {
        let [MO] = DO;
        return 0 !== (OO & ST.W[MO])
      })).map((OO => {
        let [, DO] = OO;
        return DO
      }))
    }

    function zz(OO) {
      var DO;
      if (yQ) return void
      function(OO) {
        var DO;
        const MO = !0 === (null === (DO = na) || void 0 === DO ? void 0 : DO.activated) ? na.join : null,
          TO = WQ.take(OO.headerWord(ST.K.LoadSteps), {
            activated: MO,
            joining: Na,
            joined: null !== Wa
          });
        if (0 === TO) return;
        const SO = performance.now();
        for (const HO of gz(TO))(0, PO.G)(HO, SO)
      }(OO);
      if (null === fQ && Pz() && (fQ = performance.now()), null === Wa || 0 === (OO.headerWord(ST.K.LoadSteps) & ST.U.PlayerBound) ? lQ = null : lQ ??= performance.now(), null === Na && null === Wa) return;
      null === fQ || NQ || (NQ = !0, (0, PO.P)("wasm_startup_loaded", fQ));
      let MO = 0;
      null !== Wa ? MO = -1 : !0 === (null === (DO = na) || void 0 === DO ? void 0 : DO.activated) && (MO = ~ST.W.TerrainDrawn);
      const TO = OO.headerWord(ST.K.LoadSteps) & MO & ~YQ;
      if (0 === TO) return;
      YQ |= TO;
      const SO = performance.now();
      0 !== (TO & ST.W.PlayerChunk) && (hQ.done(), qQ.playerChunk(SO, document.hidden), JQ = Hz(), (0, mT.warmCrashCounts)());
      for (const HO of gz(TO))(0, PO.P)(HO, SO)
    }

    function Ez() {
      return kQ && Pz()
    }

    function Pz() {
      return Ha && xz()
    }

    function xz() {
      return null === Gk || Gk.startupDone
    }

    function Xz(OO, DO) {
      const MO = lk;
      (null === MO || void 0 === MO ? void 0 : MO.conn) === OO ? pz(MO, DO) : ea++
    }

    function pz(OO, DO) {
      const {
        ws: MO
      } = OO;
      return MO.readyState === WebSocket.OPEN ? (MO.send(DO), !0) : MO.readyState === WebSocket.CONNECTING && OO.pendingBytes + DO.byteLength <= uk ? (OO.pending.push(DO.slice()), OO.pendingBytes += DO.byteLength, !0) : (ea++, !1)
    }

    function wz() {
      return null !== Wa && Ez()
    }

    function Cz() {
      var OO, DO, MO, TO, SO, HO, IO, uO, kO, aO, QO, LO, gO, zO, EO, PO, xO, XO, pO;
      HL = !0, VQ.stop(), vQ.end(), (0, Eu.endLookDebugTake)(), wu = null, Lg(), (0, GO.F)().unlockPointer(), (0, GO.E)(null), null === (OO = bk) || void 0 === OO || OO(), bk = null, null === (DO = (0, nO.v)()) || void 0 === DO || DO.followCursorAim(null), (0, CM.O)(), (0, nO.i)(), Ak.stop(), null === (MO = RQ) || void 0 === MO || MO(), RQ = null, null === (TO = jQ) || void 0 === TO || TO(), jQ = null, null === (SO = eQ) || void 0 === SO || SO(), eQ = null, (0, PI.k)(), au(null), null === (HO = ZQ) || void 0 === HO || HO.stop(), ZQ = null, null === (IO = KQ) || void 0 === IO || IO.stop(), KQ = null, (0, gS.k)(null), null === (uO = dk) || void 0 === uO || uO(), dk = null, null === (kO = qk) || void 0 === kO || kO.stop(), qk = null, null === (aO = Jk) || void 0 === aO || aO.stop(), Jk = null, null !== (QO = Uk) && void 0 !== QO && null !== (LO = QO.textures) && void 0 !== LO && LO.assets && (0, aI.o)(null), null === (gO = Uk) || void 0 === gO || gO.stop(), Uk = null, sk = null;
      const wO = Bk;
      Bk = null, wO && (wO.stop(), lz(wO)), null === (zO = Ta) || void 0 === zO || zO.dispose(), Ta = null, null === (EO = Sa) || void 0 === EO || EO.dispose(), Sa = null, Gk = null, null === (PO = Oa) || void 0 === PO || PO(), Oa = null, null === (xO = vk) || void 0 === xO || xO(), vk = null, null !== wa && (clearTimeout(wa), wa = null), null === (XO = Vk) || void 0 === XO || XO.stop(), Vk = null, eL(), gI.e.release(), Sg();
      const CO = Da;
      Da = null;
      try {
        null === CO || void 0 === CO || CO.dispose()
      } catch (ZO) {
        console.warn(`${ou} the sky's images didn't release`, ZO)
      }(0, SI.d)(null), null === (pO = wk) || void 0 === pO || pO.pagePreviews().endSession(null === (0, JD.q)())
    }

    function Zz(OO) {
      if (!(0, aO.f)() || null !== QL) return;
      let DO = null,
        MO = null,
        TO = !1,
        SO = !1;
      const HO = {
        cancel: () => {
          var OO;
          TO = !0, SO || (0, PI.d)().releaseHeld(), null !== DO && (clearTimeout(DO), DO = null), null === (OO = MO) || void 0 === OO || OO(), MO = null, QL === HO && (QL = null)
        }
      };
      QL = HO;
      let IO = performance.now();
      const uO = () => {
          DO = setTimeout(kO, 500)
        },
        kO = () => {
          var kO, QO;
          if (DO = null, TO) return;
          const LO = (gO = function(OO) {
            var DO, MO;
            const TO = Zk;
            return {
              on: (0, aO.f)(),
              playPage: nQ,
              sessionLive: ek && null !== TO && !TO.isStopped && !HL && !aL,
              inGame: null !== Wa || null !== Na || null !== na,
              replay: OO,
              leaveShown: null !== MQ || null !== Ja,
              socketOpen: null !== lk && !lk.left,
              leaveUnwalked: Aa || Za || Ca,
              previewsOpen: null !== wk && !wk.pagePreviews().canDropInstance(),
              previewsStopped: null !== (DO = null === (MO = wk) || void 0 === MO ? void 0 : MO.pagePreviews().isStopped) && void 0 !== DO && DO,
              loaderCan: (0, BD.e)()
            }
          }(OO())).on ? gO.playPage ? gO.sessionLive ? gO.inGame ? {
            reason: "inGame",
            wait: "never"
          } : gO.replay ? {
            reason: "replay",
            wait: "never"
          } : gO.leaveShown ? {
            reason: "leaveShown",
            wait: "never"
          } : gO.loaderCan ? gO.previewsStopped ? {
            reason: "previewsStopped",
            wait: "never"
          } : gO.socketOpen ? {
            reason: "socketOpen",
            wait: "poll"
          } : gO.leaveUnwalked ? {
            reason: "leaveUnwalked",
            wait: "poll"
          } : gO.previewsOpen ? {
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
          var gO;
          if (null === LO) return SO = !0, HO.cancel(), void
          function() {
            var OO, DO, MO, TO, SO, HO, IO, uO;
            const kO = Zk;
            if (null === kO) return;
            const aO = performance.now();
            let QO = null;
            try {
              QO = (0, JD.s)()
            } catch {
              QO = null
            }
            const LO = null === QO ? 0 : QO.buffer.byteLength / 1048576;
            kO.retire(), Cz(), null === (OO = kL) || void 0 === OO || OO(), kL = null;
            const gO = null === (DO = null === (MO = wk) || void 0 === MO ? void 0 : MO.pagePreviews().dropInstance()) || void 0 === DO || DO;
            null === (TO = uL) || void 0 === TO || null === (SO = TO.__destroy_into_raw) || void 0 === SO || SO.call(TO), uL = null, Zk = null, jk = null, zk = null, Ek = null, kQ = !1, LQ = null, (0, KM.h)(null), aQ = null, CQ = null, Ia = null, Ha = !1, ZL.forgetInstance(), null === (HO = wk) || void 0 === HO || HO.pageBuiltInAnimationPack().forgetInstance(), null === (IO = BM.wasmNetReady) || void 0 === IO || IO.call(BM, (() => 0)), delete window[BI], mk = null;
            const zO = ML;
            if (ML = null, TL = null === zO ? 0 : jM(zO), null === (uO = DL) || void 0 === uO || uO.remove(), DL = null, !gO) return void Ag("the previews kept the page's renderer as the core recycled");
            try {
              var EO;
              null === (EO = QO) || void 0 === EO || EO.grow(0)
            } catch (PO) {
              console.warn(`${ou} the old core's memory would not detach its views`, PO)
            }
            if ((0, oI.j)(), !(0, BD.q)()) return void Ag("the loader kept the core's instance as it recycled");
            QO = null, ek = !1, Yk = ik(), HL = !1, aL = !0, LL++, Ak.resume(), (0, eI.b)(), globalThis.__bloxdCoreRecycles = LL, console.info(`${ou} core recycled: ${LO.toFixed(1)} MiB wasm memory dropped in ${Math.round(performance.now()-aO)} ms`)
          }();
          const zO = null !== (kO = null === (QO = wk) || void 0 === QO ? void 0 : QO.pagePreviews()) && void 0 !== kO ? kO : null;
          if ("previews" !== LO.wait || null === zO) return "poll" !== LO.wait || performance.now() - IO >= 15e3 ? (HO.cancel(), void console.info(`${ou} core kept: ${LO.reason}`)) : void uO();
          MO = zO.onIdle((() => {
            MO = null, TO || (IO = performance.now(), uO())
          }))
        };
      (0, aO.b)().then((OO => {
        if (!TO) {
          if (null !== OO) return HO.cancel(), void console.info(`${ou} core kept: ${OO}`);
          IO = performance.now(), uO()
        }
      }))
    }

    function Kz() {
      Ak.freeSounds()
    }

    function Uz() {
      var OO;
      if (null === (OO = QL) || void 0 === OO || OO.cancel(), !aL) return;
      aL = !1;
      const DO = performance.now();
      wL(IL, (() => {})), Yk.then((OO => {
        console.info(`${ou} core rebooted after recycle ${LL}: ${null===OO?"failed":"running"} in ${Math.round(performance.now()-DO)} ms`)
      }))
    }

    function sz(OO, DO) {
      var MO, TO;
      const SO = null !== (MO = null === (TO = Bk) || void 0 === TO ? void 0 : TO.details()) && void 0 !== MO ? MO : {},
        HO = OO.site === Vu || OO.site === bu || OO.site === mT.RENDER_RELOAD_SITE || OO.site === Gu ? OO.error instanceof WebAssembly.RuntimeError || OO.error instanceof zT.d : !(0, XT.K)(OO.error) && (0, CT.z)(OO);
      HO && OO.error instanceof Error && (0, JD.P)(OO.error);
      const IO = HO || OO.site === CT.r ? (0, mT.readTrap)(OO.error) : null,
        uO = null !== IO && (0, uT.c)(IO.kind, IO.refusedBytes) ? IO.refusedBytes : 0,
        kO = (0, rT.l)(),
        aO = null === mk ? (0, nH.k)(function() {
          try {
            return (0, JD.s)().buffer.byteLength
          } catch {
            return 0
          }
        }(), uO, kO) : mk.ceilingMayRefuse(uO, kO),
        QO = uO > 0 && !aO && Rg() && !(0, eI.d)() ? (0, rT.p)() : void 0;
      var LO;
      if (Cz(), (0, eI.d)()) return GQ.releaseNow(), console.warn(`${ou} the session stopped at ${OO.site} as the page reloads`, OO.error), void((0, XT.K)(OO.error) || (null === (LO = OO.header) || void 0 === LO ? void 0 : LO.lastError) === TT.I.CoreBusy || (0, mT.reportStoppedCore)(OO, DO, IO, {
        memoryDetails: SO,
        memoryStep: QO
      }));
      (0, mT.showCrash)(OO, DO, IO, {
        memoryDetails: SO,
        memoryStep: QO
      })
    }

    function Az(OO) {
      var DO, MO;
      let {
        text: TO,
        reload: SO,
        stillBlocked: HO
      } = OO;
      if (SL) return;
      SL = !0, hQ.done(), (0, bT.lb)(), null === (DO = MQ) || void 0 === DO || DO.abort(), MQ = null, gI.e.release();
      const IO = nQ ? null !== (MO = TO.cancel) && void 0 !== MO ? MO : "general:back" : null;
      !async function(OO, DO, MO) {
        let TO = OO;
        for (; await dD(TO) && DO;) {
          if (null === MO || yM(!1) || yM(!0)) return void(0, CD.k)();
          TO = MO
        }
        nQ && (0, CD.g)("/")
      }({
        ...TO,
        cancel: IO
      }, SO, null === HO ? null : {
        ...HO,
        cancel: IO
      })
    }

    function Rz(OO, DO) {
      const MO = performance.now();
      return !(MO - Ra[OO] < kk) && (Ra[OO] = MO, console.warn(`${ou} ${DO}`), !0)
    }

    function jz(OO) {
      const {
        input: DO,
        net: MO,
        worker: TO
      } = OO.rings, SO = OO.optionsDropped, HO = DO.dropped + SO + MO.dropped + TO.dropped + ea;
      HO !== ja && Rz("dropped", `${HO} records dropped so far (input ${DO.dropped}, options ${SO}, net ${MO.dropped}, worker ${TO.dropped}, net-out ${ea})`) && (ja = HO)
    }

    function ez() {
      var OO, DO;
      const MO = (0, VT.f)();
      if (null === MO) return null;
      const TO = (0, EI.i)((0, SS.h)(MO), (0, PI.d)().distanceCeiling());
      return {
        ...TO,
        horizontal: Math.min(TO.horizontal, null !== (OO = null === (DO = Bk) || void 0 === DO ? void 0 : DO.shedDistanceInUse()) && void 0 !== OO ? OO : 1 / 0)
      }
    }

    function yz(OO) {
      var DO;
      return (null === (DO = ML) || void 0 === DO ? void 0 : DO.surface) === OO
    }
    const iz = new WeakSet;

    function Yz(OO) {
      var DO, MO;
      return {
        samples: kQ ? wQ : null,
        sunShadows: OO,
        renderDistance: null !== (DO = null === (MO = ez()) || void 0 === MO ? void 0 : MO.horizontal) && void 0 !== DO ? DO : null
      }
    }

    function Wz(OO) {
      la = OO, (0, bT._)()
    }

    function fz() {
      var OO, DO, MO;
      const TO = ez();
      return {
        ...null === (OO = Bk) || void 0 === OO ? void 0 : OO.pageKillSnapshot(),
        renderDistance: null !== (DO = null === TO || void 0 === TO ? void 0 : TO.horizontal) && void 0 !== DO ? DO : null,
        renderDistanceVertical: null !== (MO = null === TO || void 0 === TO ? void 0 : TO.vertical) && void 0 !== MO ? MO : null,
        chunkCap: Fk,
        budgetBasis: tk,
        renderBackend: (0, eI.C)(),
        adPreload: da,
        ...(0, PI.d)().snapshot(),
        ...LL > 0 && {
          coreRecycles: LL
        },
        ...(0, bO.f)(),
        ...(0, GT.c)(la)
      }
    }

    function Nz() {
      var OO, DO, MO, TO;
      if (null === Bk) return aL ? function() {
        const OO = new Ou.c(null, {
            storedChunks: () => 0,
            gpuBytes: () => TL,
            jsHeapBytes: Ou.i,
            jsHeapFloorBytes: (0, Ou.g)((0, DS.c)())
          }),
          DO = (0, JD.L)() ? (0, JD.s)().buffer.byteLength : 0;
        return OO.read(DO), {
          wasmMainMiB: Math.round(DO / 1048576 * 10) / 10,
          wasmWorkersMiB: 0,
          coreRecycles: LL,
          ...OO.snapshot(),
          renderBackend: (0, eI.C)(),
          dpr: window.devicePixelRatio
        }
      }() : {};
      const SO = null !== (OO = null === (DO = CQ) || void 0 === DO ? void 0 : DO.canvas) && void 0 !== OO ? OO : null;
      return {
        ...Bk.pageKillSnapshot(),
        renderBackend: (0, eI.C)(),
        canvasW: null !== (MO = null === SO || void 0 === SO ? void 0 : SO.width) && void 0 !== MO ? MO : null,
        canvasH: null !== (TO = null === SO || void 0 === SO ? void 0 : SO.height) && void 0 !== TO ? TO : null,
        canvasMP: null === SO ? null : Math.round(SO.width * SO.height / 1e5) / 10,
        dpr: window.devicePixelRatio,
        msaa: null === SO ? null : wQ,
        ...LL > 0 && {
          coreRecycles: LL
        }
      }
    }

    function lz(OO) {
      var DO;
      console.info(`${ou} wasm memory at the session's end`, OO.details());
      const {
        wasmMainMiB: MO,
        wasmWorkersMiB: TO,
        peakStoredChunks: SO
      } = OO.pageKillSnapshot(), HO = navigator.deviceMemory;
      (0, pO.logClientMeasurement)("wasm_memory_end", {
        wasmMainMiB: MO,
        wasmWorkersMiB: TO,
        peakStoredChunks: SO
      }, {
        client: "wasm",
        renderBackend: null !== (DO = (0, eI.C)()) && void 0 !== DO ? DO : "none",
        os: (0, nT.getOperatingSystem)(),
        deviceMemory: String(null !== HO && void 0 !== HO ? HO : "unreported")
      })
    }

    function dz() {
      null !== Bk && (Bk.refreshStats(), lz(Bk))
    }

    function qz(OO, DO) {
      if (!OO.isStopped) try {
        DO()
      } catch (MO) {
        OO.crash(CT.s, MO)
      }
    }

    function hz() {
      return hk ??= MO.e(101).then((() => MO(56564))).catch((OO => {
        throw hk = null, OO
      })), hk
    }
    async function rz() {
      const {
        createWorldgenWorker: OO,
        worldgenWorkerReady: DO
      } = await hz();
      return await DO(), OO
    }

    function cz(OO) {
      var DO;
      null === (DO = hk) || void 0 === DO || DO.then(OO, (() => {}))
    }
    const Jz = {
      joined: () => Wa,
      halted: () => HL
    };

    function Bz() {
      return performance.now() - Math.max(xa, Xa) >= ak
    }

    function mz(OO) {
      const DO = document.hidden || pa ? "all" : "budget";
      pa = !0;
      const MO = Vg(OO, !1, DO);
      var TO;
      MO && (jz(OO), null === (TO = Bk) || void 0 === TO || TO.afterFrame());
      return MO
    }

    function Fz(OO) {
      OO.isStopped || 0 === OO.rings.net.cursor || Bz() && !mz(OO) || OO.rings.net.cursor > 0 && performance.now() - Xa >= ak / 2 && function(OO) {
        wa ??= setTimeout((() => {
          wa = null, Fz(OO)
        }), ak)
      }(OO)
    }

    function tz(OO, DO) {
      return async function(OO, DO, MO) {
        let {
          stop: TO,
          stillWanted: SO,
          beforeReload: HO
        } = MO;
        const IO = await (0, WH.i)(OO, {
          stillWanted: SO,
          beforeReload: async () => {
            TO(), await Promise.all([(0, mT.flushCrashReports)(CD.e), null === HO || void 0 === HO ? void 0 : HO()])
          },
          reload: CD.k
        });
        return IO || DO(), IO
      }(OO, DO, {
        ...arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        stop: Cz
      })
    }
    let oz = !1;

    function vz() {
      return oz = !0, async function(OO, DO, TO) {
        const {
          gamePackSource: SO
        } = await MO.e(164).then((() => MO(44219)));
        await dg.packStep(OO, ((MO, HO) => MO.packForGame(OO, SO(DO), HO, TO)), TO)
      }(...arguments)
    }

    function Vz(OO) {
      ! function(OO, DO) {
        OO((OO => {
          null === OO || void 0 === OO || OO.subscribe((OO => {
            let {
              pack: MO,
              gameSource: TO
            } = OO;
            DO(null === TO || null === MO ? null : {
              pack: MO,
              source: "" === TO ? null : TO
            })
          }))
        }))
      }(fg, OO)
    }
    let bz = !1,
      Gz = null,
      nz = !1,
      OE = !1;

    function DE() {
      var OO;
      bz || (bz = !0, ND = (OO, DO) => (0, AD.z)(RD.d.get().getCurrentLanguageCode(), OO, DO), pL("play", pD), (0, zO.l)(new EE), uO.gameBridge.attach(uD), uE().catch((() => {})), (0, nO.w)((OO => {
        yD(OO.setTextHost)
      })), OO = SE, TQ.add(OO), function(OO) {
        for (const DO of aa) OO(DO);
        Qa.add(OO)
      }((OO => {
        TE(ME[OO])
      })))
    }
    const ME = {
      booted: HO.l.INITIALISE_NOA,
      texturesIn: HO.l.REGISTRATION,
      modelsIn: HO.l.SETUP_LIFEFORMS
    };

    function TE(OO) {
      kO.k.kL("matchmakeAndPlayStepCompleted", {
        step: OO,
        totalSubSteps: 1
      })
    }

    function SE(OO) {
      if (!nz) return;
      const {
        gameNameWithVariation: DO,
        lobbyName: MO
      } = (0, zO.b)();
      if (OO.code === TO.d.serverUpdating.code && !(0, zO.j)()) return (new EE).leaveLive(), void IE(DO, MO);
      tO.d.leftGame(DO, OO.code), kO.k.kL("unwantedLeftGame", {
        reason: HE(OO),
        requiresRefresh: OO.requiresRefresh,
        canReconnect: null !== OO.reconnect,
        automaticallyReconnect: OO.reconnecting,
        canPlayAgain: OO.canPlayAgain,
        gameNameWithVariation: DO,
        lobbyName: MO,
        leaveCode: OO.code
      }), (new EE).leaveLive()
    }

    function HE(OO) {
      return null !== OO.reasonKey ? {
        translationKey: OO.reasonKey
      } : "gameOrPluginKick" === OO.name ? (0, qD.b)(OO.reason) : `You have disconnected from the server.\n${OO.reason}`
    }

    function IE(OO, DO) {
      var TO;
      TO = (0, QO.B)(OO, DO), Promise.resolve().then((() => MO(2005))).then((OO => {
        let {
          navigatePreserveSearch: DO
        } = OO;
        DO(TO)
      })).catch((OO => {
        console.warn("[bloxd-wasm-client] the page's router didn't navigate: loading the page instead", OO), (0, CD.g)(TO)
      }))
    }

    function uE() {
      return Gz ??= Promise.all([MO.e(104), MO.e(105), MO.e(107), MO.e(106), MO.e(108), MO.e(103), MO.e(125), MO.e(350), MO.e(351), MO.e(115), MO.e(337), MO.e(323), MO.e(314), MO.e(129), MO.e(66)]).then((() => MO(44130))).then((OO => {
        try {
          OO.attachPlayGameSources()
        } catch (DO) {
          throw console.error("[bloxd-wasm-client] the play sources did not attach", DO),
            function(OO) {
              Yk.then((DO => {
                null === DO || DO.isStopped || HL ? console.warn(`${ou} the play sources threw as they attached, after the client stopped`, OO) : sz({
                  site: Gu,
                  error: OO,
                  header: null
                }, Rk)
              }))
            }(DO), DO
        }
      }), (OO => {
        throw Gz = null, new nO.e(OO)
      })), Gz
    }

    function kE() {
      const OO = (0, aD.e)().catch((OO => {
        throw new nO.e(OO)
      }));
      return Promise.all([uE(), OO]).then((() => {}))
    }
    async function aE(OO, DO) {
      DE(), oz = !0, nz = !0;
      let MO = {
          place: OO.place,
          matchedAt: OO.matchedAt
        },
        IO = OO.place.gameNameWithVariation;
      const uO = (0, gO.f)();
      let kO = null;
      const aO = await UL({
        matchmake: async () => {
          let DO = MO;
          if (MO = null, null === DO) {
            const MO = await OO.rematch();
            if (MO.isError()) throw kO = MO.asError().forward(), new Error(MO.asError().message);
            DO = {
              place: MO.getValue(),
              matchedAt: performance.now()
            }
          }
          IO = DO.place.gameNameWithVariation, await (0, xO.h)();
          return {
            target: await (0, gD.i)(OO.userContext, DO.place, Ng(), uO),
            matchedAt: DO.matchedAt,
            freshMs: gD.e
          }
        },
        pageReady: kE,
        onFailure: (OO, DO) => {
          null === kO && function(OO, DO) {
            hQ.done(), (0, mT.reportPageJoinFailure)(OO, Rk, DO)
          }(OO, {
            sinceJoinStartMs: DO,
            game: IO
          })
        },
        rejoin: () => () => {},
        invalidateTrafficCode: () => OO.userContext.invalidateTrafficCode(),
        signal: DO
      });
      switch (aO.kind) {
        case "joined":
          if (uO) {
            setTimeout((() => {
              rO.ready()
            }), 0);
            const {
              game: OO
            } = aO;
            (0, gO.s)((() => {
              OO.endJoinAd() && ((0, PO.C)(), rO.adEnded())
            }))
          }
          return OE || (OE = !0, mO.g.setItem(JO.ec, mO.g.getItem(JO.ec) + 1), (0, BO.is99NightsCrazyGamesBundle)() && mO.g.setItem(JO.cc, mO.g.getItem(JO.cc) + 1)), nz ? (TE(HO.l.CONNECT_TO_GAME_SERVER), TE(HO.l.SHADER_PACK), function() {
            var OO, DO;
            return null !== (OO = null === (DO = Ia) || void 0 === DO ? void 0 : DO.runsInJoinedGame()) && void 0 !== OO && OO
          }() && (0, cO.reportShaderPackSession)(OO.userContext, IO).catch((OO => {
            console.error("Failed to report the shader pack session", OO)
          })), function() {
            const OO = function() {
              var OO, DO;
              return null !== (OO = null === (DO = Ia) || void 0 === DO ? void 0 : DO.couldntRunInJoinedGame()) && void 0 !== OO ? OO : null
            }();
            null !== OO && (0, cO.reportShaderPackCouldntRun)(OO)
          }(), SO.d.value(void 0)) : zE("The server ended the game as it joined");
        case "failed":
          if (!aO.reloading) {
            if (null !== kO) return kO;
            if ((aO.error instanceof QD.i || aO.error instanceof QD.c) && aO.error.code === TO.d.serverUpdating.code) {
              if (DO.aborted) return zE("Left the game while it loaded");
              const {
                gameNameWithVariation: OO,
                lobbyName: MO
              } = (0, zO.b)();
              return IE(OO, MO), zE("The server is updating")
            }
            return aO.error instanceof wD.d ? SO.d.errorWithCode(aO.error.messageKey, HO.l.SHADER_PACK, {
              severity: "medium"
            }) : SO.d.errorWithCode(function(OO) {
              if (OO instanceof QD.t || OO instanceof VO.g) return OO.message;
              if (QE(OO)) return (0, kD.i)(OO.code, OO.serverText);
              return kD.d
            }(aO.error), HO.l.CONNECT_TO_GAME_SERVER, {
              error: LE(aO.error) ? aO.error : void 0,
              severity: gE(aO.error),
              gameServerUnreachable: (0, LD.d)(aO.error),
              joinFailure: (0, LD.i)(aO.error),
              rematch: (0, oO.b)(aO.error),
              gameRefused: (0, vO.e)(aO.error)
            })
          }
          return zE("Reloading into the new build");
        case "stopped":
          return zE("The game client stopped, and shows why");
        case "WO":
          return zE("Left the game while it loaded")
      }
    }

    function QE(OO) {
      return OO instanceof QD.i || OO instanceof QD.c && "attach" !== OO.stage
    }

    function LE(OO) {
      return !(OO instanceof QD.t) && !QE(OO) && void 0 === (0, LD.d)(OO)
    }

    function gE(OO) {
      return QE(OO) ? OO instanceof QD.c && (0, kD.g)(OO.code).requiresRefresh ? "medium" : "low" : LE(OO) || OO instanceof QD.t ? "medium" : "low"
    }

    function zE(OO) {
      return SO.d.errorWithCode(OO, HO.l.CONNECT_TO_GAME_SERVER, {
        severity: "low",
        WO: !0
      })
    }
    class EE {
      leave(OO) {
        if ((0, bO.b)()) {
          var DO, MO;
          if ((0, IO.d)()) return;
          (0, EO.b)(!0 === (null === (DO = (0, bO.p)()) || void 0 === DO || null === (MO = DO.currentViewer) || void 0 === MO ? void 0 : MO.unsavedChanges), OO)
        } else this.leaveLive()
      }
      leaveLive() {
        var OO;
        oz && (null === (OO = Ng()) || void 0 === OO || OO.endGamePack());
        if (!nz) return;
        nz = !1, (0, FO.g)();
        try {
          var DO;
          null === (DO = (0, nO.v)()) || void 0 === DO || DO.clearWasmCameraScreen()
        } catch (TO) {
          console.error("[bloxd-wasm-client] the camera screen didn't clear", TO)
        }
        const {
          gameNameWithVariation: MO
        } = (0, zO.b)();
        try {
          hL((0, aO.f)())
        } finally {
          (0, zO.o)({
            websocketUrl: null
          }), kO.k.kL("leaveGame", {
            gameNameWithVariation: MO
          }), (0, LO.$)(), Zz(bO.b)
        }
      }
      isReplay() {
        return (0, bO.b)()
      }
    }
  },
  44023: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => SO,
      h: () => TO,
      l: () => uO,
      m: () => IO
    });
    const TO = 12e4,
      SO = 3e4,
      HO = {
        hidden: () => "undefined" !== typeof document && document.hidden,
        listen: OO => "undefined" === typeof document ? () => {} : (document.addEventListener("visibilitychange", OO), () => {
          document.removeEventListener("visibilitychange", OO)
        })
      };

    function IO(OO) {
      return `it sent no start within ${Math.round(OO)} ms`
    }
    class uO {
      constructor(OO, DO) {
        let MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => performance.now(),
          TO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : HO;
        this.timeoutMs = OO, this.onTimeout = DO, this.now = MO, this.visibility = TO, this.timer = null, this.counted = 0, this.step = null, this.unlisten = void 0, this.unlisten = TO.listen((() => {
          this.onVisibility()
        })), TO.hidden() || this.next()
      }
      cancel() {
        this.pause(), this.unlisten()
      }
      onVisibility() {
        this.visibility.hidden() ? (this.counted += this.credit(), this.pause()) : null === this.timer && this.next()
      }
      credit() {
        const OO = this.step;
        return null === OO ? 0 : Math.min(this.now() - OO.at, OO.ms)
      }
      pause() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null), this.step = null
      }
      next() {
        const OO = this.timeoutMs - this.counted;
        if (OO <= 0) return void this.arm(1e3, (() => {
          this.cancel(), this.onTimeout(this.counted)
        }));
        const DO = Math.min(OO, 5e3);
        this.step = {
          at: this.now(),
          ms: DO
        }, this.arm(DO, (() => {
          this.counted += this.credit(), this.step = null, this.next()
        }))
      }
      arm(OO, DO) {
        this.timer = setTimeout((() => {
          this.timer = null, DO()
        }), OO)
      }
    }
  },
  38706: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => SO
    });
    var TO = MO(861);

    function SO(OO) {
      return [Math.max(TO.g.maxChunkHorizAddDistance, OO[0]), Math.max(TO.g.maxChunkVertAddDistance, OO[1])]
    }
  },
  43948: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => TO
    });
    const TO = {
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
for (const OO in modules) Object.freeze(modules[OO]);