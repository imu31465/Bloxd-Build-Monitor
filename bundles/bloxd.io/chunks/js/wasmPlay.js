export const id = 93;
export const ids = [93];
export const modules = {
  44193: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => nU,
      d: () => FU
    });
    const nU = "The world isn't loaded, so no blocks can be seen.",
      FU = "The world isn't loaded, so nothing in it can be seen."
  },
  13028: (UU, jU, eU) => {
    function nU(UU, jU) {
      return 0 === UU.length ? 0 : UU[Math.min(UU.length - 1, Math.floor(jU * UU.length))]
    }

    function FU(UU) {
      return UU.toFixed(1)
    }
    eU.d(jU, {
      c: () => FU,
      d: () => nU
    })
  },
  39196: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => nU
    });
    const nU = new Set(["chunkBorders"])
  },
  42548: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => FU,
      g: () => nU
    });
    const nU = 3,
      FU = {
        recording: !1,
        clipping: !1,
        hasClipBuffer: !1,
        seconds: 0
      }
  },
  39477: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => pU,
      i: () => qU
    });
    var nU = eU(2098),
      FU = eU(4964),
      OU = eU(4985);

    function pU(UU) {
      var jU;
      return {
        ...FU.b.store,
        yaw: FU.b.store.yaw + (null !== (jU = nU.e[UU].previewYaw) && void 0 !== jU ? jU : 0)
      }
    }

    function KU(UU, jU) {
      UU instanceof Promise ? UU.then(jU).catch((UU => {
        console.error("Couldn't open the preview", UU)
      })) : jU(UU)
    }
    class TU {
      constructor(UU) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, KU(UU, (UU => {
          this.closed ? UU.close() : (this.opened = UU, null !== this.size && UU.resize(this.size.width, this.size.height), null !== this.view && UU.show(this.view))
        }))
      }
      show(UU) {
        var jU;
        this.view = UU, null === (jU = this.opened) || void 0 === jU || jU.show(UU)
      }
      resize(UU, jU) {
        var eU;
        this.size = {
          width: UU,
          height: jU
        }, null === (eU = this.opened) || void 0 === eU || eU.resize(UU, jU)
      }
      close() {
        var UU;
        this.closed = !0, null === (UU = this.opened) || void 0 === UU || UU.close(), this.opened = null
      }
    }
    class wU {
      constructor(UU) {
        this.ready = void 0, this.opened = null, this.size = null, this.cosmetics = new Map, this.armour = null, this.parked = !1, this.still = !1, this.closed = !1, this.ready = Promise.resolve(UU).then((UU => UU.ready)), KU(UU, (UU => {
          if (this.closed) UU.close();
          else {
            this.opened = UU, null !== this.size && UU.resize(...this.size);
            for (const [jU, eU] of this.cosmetics) UU.setCosmetic(jU, eU);
            null !== this.armour && UU.setArmour(this.armour), this.still && UU.setStill(!0), this.parked && UU.setParked(!0)
          }
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var UU, jU;
        return null !== (UU = null === (jU = this.opened) || void 0 === jU ? void 0 : jU.isReady()) && void 0 !== UU && UU
      }
      setCosmetic(UU, jU) {
        var eU;
        this.cosmetics.set(UU, jU), null === (eU = this.opened) || void 0 === eU || eU.setCosmetic(UU, jU)
      }
      setNametag(UU) {
        var jU;
        null === (jU = this.opened) || void 0 === jU || jU.setNametag(UU)
      }
      playEmote(UU) {
        var jU;
        null === (jU = this.opened) || void 0 === jU || jU.playEmote(UU)
      }
      setArmour(UU) {
        var jU;
        this.armour = UU, null === (jU = this.opened) || void 0 === jU || jU.setArmour(UU)
      }
      setParked(UU) {
        var jU;
        this.parked = UU, null === (jU = this.opened) || void 0 === jU || jU.setParked(UU)
      }
      setStill(UU) {
        var jU;
        this.still = UU, null === (jU = this.opened) || void 0 === jU || jU.setStill(UU)
      }
      setOrbit(UU) {
        var jU;
        null === (jU = this.opened) || void 0 === jU || jU.setOrbit(UU)
      }
      resetCamera() {
        var UU;
        null === (UU = this.opened) || void 0 === UU || UU.resetCamera()
      }
      setZoom(UU) {
        var jU;
        null === (jU = this.opened) || void 0 === jU || jU.setZoom(UU)
      }
      async untilDrawn(UU) {
        var jU;
        await this.ready, await (null === (jU = this.opened) || void 0 === jU ? void 0 : jU.untilDrawn(UU))
      }
      drawWaitState() {
        var UU, jU, eU;
        return null === this.opened ? {
          opened: "false"
        } : null !== (UU = null === (jU = (eU = this.opened).drawWaitState) || void 0 === jU ? void 0 : jU.call(eU)) && void 0 !== UU ? UU : {}
      }
      cantDraw() {
        var UU, jU, eU;
        return null !== (UU = null === (jU = this.opened) || void 0 === jU || null === (eU = jU.cantDraw) || void 0 === eU ? void 0 : eU.call(jU)) && void 0 !== UU && UU
      }
      resize() {
        for (var UU, jU = arguments.length, eU = new Array(jU), nU = 0; nU < jU; nU++) eU[nU] = arguments[nU];
        this.size = eU, null === (UU = this.opened) || void 0 === UU || UU.resize(...eU)
      }
      close() {
        var UU;
        this.closed = !0, null === (UU = this.opened) || void 0 === UU || UU.close(), this.opened = null
      }
    }
    const qU = new class {
      constructor() {
        this.host = null, this.makeDefault = null
      }
      setHost(UU) {
        this.host = UU
      }
      setDefaultHost(UU) {
        this.makeDefault = UU
      }
      current() {
        if (null === this.host) {
          if (null === this.makeDefault) throw new Error("no preview host");
          this.host = this.makeDefault()
        }
        return this.host
      }
      openMob(UU) {
        return new TU(this.current().openMob(UU))
      }
      openPet(UU) {
        return new TU(this.current().openPet(UU))
      }
      openMobLineup(UU) {
        return new TU(this.current().openMobLineup(UU))
      }
      client() {
        return this.current().client
      }
      sharesCharacter() {
        return !0 === this.current().sharesCharacter
      }
      openCharacter(UU, jU) {
        return new wU(this.current().openCharacter(UU, jU))
      }
    };
    (0, OU.e)((() => qU.client()))
  },
  44277: (UU, jU, eU) => {
    eU.r(jU), eU.d(jU, {
      reportLowDroppedToClassic: () => lU,
      reportShaderPackCouldntRun: () => uU,
      reportShaderPackFailedInGame: () => AU,
      reportShaderPackSession: () => JU
    });
    var nU = eU(769),
      FU = eU(926),
      OU = eU(2011),
      pU = eU(2471),
      KU = eU(2020),
      TU = eU(42199),
      wU = eU(1246),
      qU = eU(5825);

    function uU(UU) {
      (0, pU.reportClientError)("matchmake_failed", UU, nU.n[nU.n.SHADER_PACK])
    }

    function AU() {
      uU("shaderPack:failedToCompile"), qU.shaderPackPage.loadActivePreset().then((async UU => {
        if (null !== UU && void 0 !== UU && UU.presetCopy) {
          const {
            turnOffFailedPreset: jU
          } = await eU.e(196).then((() => eU(10417)));
          await jU(UU.presetCopy)
        } else if (null !== UU && void 0 !== UU && UU.fromTestArm) {
          const {
            noteShaderPackPresetV2LowFailed: UU
          } = await Promise.resolve().then((() => eU(5894)));
          UU()
        }
      })).catch((UU => {
        console.error("Failed to turn off the shader pack preset", UU)
      }))
    }

    function lU() {
      uU("shaderPack:lowDroppedToClassic"), qU.shaderPackPage.loadActivePreset().then((async UU => {
        if (null !== UU && void 0 !== UU && UU.presetCopy) {
          const {
            turnOffFailedPreset: jU
          } = await eU.e(196).then((() => eU(10417)));
          await jU(UU.presetCopy)
        } else if (null !== UU && void 0 !== UU && UU.fromTestArm) {
          const {
            noteShaderPackPresetV2LowDroppedOnGl: UU
          } = await Promise.resolve().then((() => eU(5894)));
          UU()
        }
      })).catch((UU => {
        console.error("Failed to turn off the Low WebGL2 dropped", UU)
      }))
    }
    async function JU(UU, jU) {
      var eU;
      const nU = null === (eU = await qU.shaderPackPage.preload()) || void 0 === eU ? void 0 : eU.listing,
        pU = (0, TU.c)();
      nU && null !== pU && await KU.e.reportShaderPackSession(UU, {
        packId: nU.packId,
        sourceHash: nU.sourceHash,
        game: (0, OU.e)(jU, FU.z, "other"),
        playSessionId: pU,
        visitSessionId: (0, wU.getVisitSessionId)()
      })
    }
  },
  13235: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => TU,
      f: () => pU,
      j: () => KU,
      n: () => OU
    });
    let nU = Promise.resolve(),
      FU = !1;

    function OU(UU) {
      nU = UU, FU = !1;
      const jU = () => {
        nU === UU && (FU = !1)
      };
      UU.then(jU, jU)
    }

    function pU() {
      return nU
    }

    function KU() {
      FU = !0
    }

    function TU() {
      return FU
    }
  },
  42206: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => KU,
      g: () => pU,
      k: () => TU
    });
    var nU = eU(42208);
    let FU = 0;
    const OU = new Set;

    function pU(UU) {
      FU++;
      const jU = (0, nU.f)(),
        eU = () => {
          if (jU(), FU--, 0 === FU)
            for (const UU of [...OU]) UU()
        };
      return UU.then(eU, eU), UU
    }

    function KU() {
      return FU > 0
    }

    function TU(UU) {
      return new Promise((jU => {
        let eU = !1;
        const nU = () => {
            eU || (eU = !0, clearTimeout(pU), OU.delete(nU), setTimeout(jU, 0))
          },
          pU = setTimeout(nU, UU);
        0 !== FU ? OU.add(nU) : nU()
      }))
    }
  },
  42186: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => pU,
      g: () => OU
    });
    const nU = 2;

    function FU(UU) {
      var jU;
      return !0 !== (null === UU || void 0 === UU ? void 0 : UU.saveData) && !/2g$/.test(null !== (jU = null === UU || void 0 === UU ? void 0 : UU.effectiveType) && void 0 !== jU ? jU : "")
    }

    function OU() {
      return FU(navigator.connection)
    }

    function pU(UU) {
      return function(UU, jU, eU) {
        return void 0 !== UU && FU(UU) && "cellular" !== UU.type && (eU || void 0 !== jU && jU > 0 && jU <= nU)
      }(navigator.connection, navigator.hardwareConcurrency, UU)
    }
  },
  10569: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => OU,
      e: () => FU
    });
    let nU = null;

    function FU(UU) {
      nU = UU
    }

    function OU(UU) {
      return null !== nU && nU(UU)
    }
  },
  44282: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => AU,
      f: () => qU
    });
    var nU = eU(938),
      FU = eU(2566),
      OU = eU(1560),
      pU = eU(13183);
    const KU = [250, 500, 1e3, 2e3, 1250],
      TU = 406;

    function wU(UU) {
      if ("object" !== typeof UU || null === UU) return !1;
      const {
        code: jU,
        message: eU
      } = UU, FU = nU.c.duplicateLobbyNameError;
      return (jU === FU.code || jU === TU) && (eU === FU.text || eU === FU.text + nU.j)
    }
    async function qU(UU, jU) {
      let eU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : FU.c;
      for (let FU = 0;; FU++) {
        let pU;
        (0, OU.w)(jU);
        try {
          return await UU()
        } catch (nU) {
          if (pU = KU[FU], void 0 === pU || !wU(nU)) throw nU
        }
        await eU(pU, jU)
      }
    }
    const uU = new Set([nU.c.duplicateLobbyNameError.code, nU.c.lobbyCantBeCreated.code, nU.c.roomDisposedEarlyError.code, nU.c.roomDisposedLateError.code, nU.c.serverRoomLimitReached.code]);

    function AU(UU) {
      if (wU(UU)) return !0;
      const jU = (0, pU.e)(UU);
      return "number" === typeof jU && uU.has(jU)
    }
  },
  13177: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => wU,
      i: () => TU
    });
    var nU = eU(474);

    function FU(UU) {
      if (!UU.startsWith("{")) return UU;
      let jU;
      try {
        jU = JSON.parse(UU)
      } catch {
        return UU
      }
      return function(UU) {
        if (null === (0, nU.Jd)(UU)) return !1;
        const {
          params: jU
        } = UU;
        return void 0 === jU || "object" === typeof jU && null !== jU && Object.values(jU).every((UU => "string" === typeof UU))
      }(jU) ? jU : UU
    }
    var OU = eU(1527),
      pU = eU(1586);

    function KU(UU) {
      return (0, OU.H)(pU.h.get().getCurrentLanguageCode(), UU.translationKey, UU.params)
    }

    function TU(UU) {
      const jU = FU(UU);
      return "string" === typeof jU ? jU : KU(jU)
    }

    function wU(UU) {
      const jU = FU(UU);
      return "string" === typeof jU ? jU : KU({
        translationKey: "moderation:kicked",
        params: {
          reason: KU(jU)
        }
      })
    }
  },
  42191: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => SU,
      d: () => cU
    });
    var nU = eU(789),
      FU = eU(144),
      OU = eU(1047),
      pU = eU(785),
      KU = eU(3977),
      TU = eU(474),
      wU = eU(794),
      qU = eU(2534),
      uU = eU(1692),
      AU = eU(7123),
      lU = eU(113),
      JU = eU(858),
      WU = eU(2427),
      aU = eU(819),
      zU = eU(42199),
      fU = eU(32),
      tU = eU(1246),
      HU = eU(2242),
      DU = eU(1054),
      RU = eU(41868),
      LU = eU(1827);

    function SU() {
      var UU, jU;
      return [...null !== (UU = navigator.languages) && void 0 !== UU ? UU : [null !== (jU = navigator.language) && void 0 !== jU ? jU : "none"], "EN-gb"]
    }

    function cU(UU, jU, eU, cU, NU) {
      const XU = (0, nU.i)(jU) ? (0, nU.v)(jU) : null,
        oU = UU.isLoggedIn() && void 0 !== (0, FU.c)(OU.i, JU.siteUsed) ? (0, DU.f)() : null,
        {
          review: EU
        } = (0, LU.d)(),
        BU = {
          cookies: (0, WU.getAllCookiesForGameNameWithVariation)(jU),
          isMobile: (0, lU.isMobile)(),
          isUsingCustomGameTexturePack: null !== XU && NU(XU),
          generalCookies: {
            joinDiscord: !!fU.g.getItem("DiscordPressed"),
            newGo: AU.e,
            ...(0, HU.g)(UU.getMetricsCookies()),
            trafficCode: cU,
            compliance: lU.compliance
          },
          browserInfo: {
            ua: window.navigator.userAgent,
            name: (0, lU.getBrowserName)(),
            version: (0, lU.getBrowserVersion)(),
            platform: navigator.platform,
            platformType: (0, lU.getPlatformType)(),
            deviceType: (0, aU.d)()
          },
          isLoggedIn: UU.isLoggedIn(),
          lobbyName: eU,
          languages: SU(),
          version: pU.b,
          siteUsed: JU.siteUsed,
          subsiteUsed: JU.subsiteUsed,
          playSessionId: (0, zU.j)(jU),
          visitSessionId: (0, tU.getVisitSessionId)(),
          clientReason: qU.p.reason,
          budgetBasis: (0, RU.l)(),
          utcOffsetMinutes: (0, KU.e)(),
          ...null !== uU.l && {
            diagClaim: uU.l.claimId
          },
          ...null !== oU && {
            webGpuLoss: oU
          },
          ...null !== EU && {
            review: EU
          }
        };
      return null !== XU && (0, TU.Hc)(XU) ? (BU.lobbyName = (0, nU.h)(XU, (0, nU.s)(jU), eU), {
        roomName: `classic_${wU.f}`,
        joinOptions: BU
      }) : {
        roomName: jU,
        joinOptions: BU
      }
    }
  },
  13024: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => OU,
      c: () => FU
    });
    let nU = null;

    function FU() {
      nU = performance.now()
    }

    function OU() {
      return nU
    }
  },
  39306: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => KU,
      g: () => OU,
      k: () => pU
    });
    var nU = eU(39137);
    let FU = null;

    function OU(UU) {
      FU = null === UU ? null : {
        ...UU
      }
    }

    function pU(UU) {
      return null === FU ? UU : {
        horizontal: Math.min(UU.horizontal, FU.horizontal),
        vertical: Math.min(UU.vertical, FU.vertical)
      }
    }

    function KU(UU) {
      const [jU, eU] = (0, nU.e)(UU);
      return null === FU ? [jU, eU] : [Math.max(UU[0], Math.min(jU, FU.horizontal)), Math.max(UU[1], Math.min(eU, FU.vertical))]
    }
  },
  7950: (UU, jU, eU) => {
    eU.d(jU, {
      D: () => oU,
      E: () => fU,
      F: () => pU,
      J: () => KU,
      K: () => cU,
      c: () => SU,
      e: () => HU,
      h: () => BU,
      k: () => EU,
      o: () => zU,
      s: () => RU,
      u: () => tU,
      v: () => DU,
      x: () => NU,
      z: () => XU
    });
    var nU = eU(7955);
    const FU = {
      lockPointer: () => !1,
      unlockPointer: () => {},
      leaveGame: () => {}
    };
    let OU = FU;

    function pU(UU) {
      OU = null !== UU && void 0 !== UU ? UU : FU
    }

    function KU() {
      return OU
    }
    const TU = new Set,
      wU = new Set;
    let qU = -1;
    const uU = new Set,
      AU = new Set;
    let lU = 0,
      JU = 0;
    const WU = new Set,
      aU = new Set;

    function zU(UU) {
      return TU.add(UU), () => {
        TU.delete(UU)
      }
    }

    function fU(UU, jU) {
      for (const nU of TU) try {
        nU(UU)
      } catch (eU) {
        jU(eU)
      }
    }

    function tU(UU) {
      return wU.add(UU), () => {
        wU.delete(UU)
      }
    }

    function HU(UU, jU) {
      const eU = qU < 0 ? 0 : UU - qU;
      qU = UU;
      for (const FU of wU) try {
        FU(eU)
      } catch (nU) {
        jU(nU)
      }
    }

    function DU(UU) {
      return uU.add(UU), () => {
        uU.delete(UU)
      }
    }

    function RU(UU) {
      return AU.add(UU), () => {
        AU.delete(UU)
      }
    }
    let LU = 0;

    function SU(UU) {
      LU += UU
    }

    function cU() {
      const UU = LU;
      return LU = 0, UU
    }

    function NU(UU) {
      return WU.add(UU), () => {
        WU.delete(UU)
      }
    }

    function XU(UU) {
      return aU.add(UU), () => {
        aU.delete(UU)
      }
    }

    function oU() {
      lU = 0, JU = 0, qU = -1
    }

    function EU(UU, jU) {
      if ("paced" === UU) return JU += jU, null;
      if ("drawn" !== UU && "skipped" !== UU) return null;
      const eU = jU + JU;
      return JU = 0, eU
    }

    function BU(UU, jU, eU, FU) {
      const OU = (0, nU.i)(jU),
        pU = UU > 0 ? performance.now() : 0;
      for (let nU = 0; nU < UU; nU++)
        for (const UU of WU) try {
          UU()
        } catch (KU) {
          FU(KU)
        }
      if (UU > 0 && SU(performance.now() - pU), null !== eU) {
        for (const UU of uU) try {
          UU(eU)
        } catch (KU) {
          FU(KU)
        }
        lU += eU
      }
      if ("drawn" === jU) {
        const UU = lU;
        lU = 0;
        for (const jU of AU) try {
          jU(UU)
        } catch (KU) {
          FU(KU)
        }
      }
      for (const nU of aU) try {
        nU(UU, OU)
      } catch (KU) {
        FU(KU)
      }
    }
  },
  44189: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => TU
    });
    var nU = eU(44193),
      FU = eU(42548);

    function OU(UU) {
      return {
        current: () => UU,
        watch: () => () => {}
      }
    }

    function pU() {}
    const KU = Object.freeze([0, 0, 0]),
      TU = {
        states: {
          health: OU({
            health: null,
            maxHealth: null,
            shield: null,
            maxShield: null
          }),
          inventory: OU({
            player: [],
            chestOrCreative: [],
            chest: null,
            creative: !1,
            selectedSlot: 0,
            freeSlots: 0
          }),
          hotbar: OU({
            items: [],
            ammo: 0,
            selectedSlot: null
          }),
          stationItems: OU({
            enchantable: {},
            salvageable: {}
          }),
          itemInfo: OU({}),
          creativeVisibility: OU({
            publicLobby: !1,
            shownInGame: {}
          }),
          aura: OU(null),
          heldItemAim: OU({
            gun: !1,
            aimable: !1,
            chargeName: null,
            dashName: null
          }),
          crouching: OU(!1),
          gliderBoostFuel: OU(0),
          flight: OU({
            canFly: !1,
            flying: !1
          }),
          crafting: OU({
            focus: null,
            recipes: [],
            detail: null
          }),
          players: OU({
            ids: [],
            byId: {},
            localId: null
          }),
          lobbyLeaderboardRows: OU({}),
          fullInventory: OU(!1),
          crosshairTarget: OU({
            interactPrompt: null,
            blockText: null,
            neededTool: null
          }),
          localPlayerAlive: OU(!0),
          freeCamera: OU({
            allowed: !1,
            movesFly: !1
          }),
          replay: OU(null),
          replayEdits: OU(null),
          replayRecorder: OU(FU.c),
          replayVideoExporting: OU(!1)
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
          selectHotbarSlot: pU,
          removeInventoryItem: () => !1,
          swapInventorySlots: () => !1,
          moveInventoryItem: () => !1,
          quickMoveInventoryItem: () => null,
          closeChest: pU,
          setInventoryOpen: pU,
          changeIronChestPasskey: pU,
          dragReplayCamera: pU,
          applyTemporaryThirdPerson: pU,
          holdEmoteWheel: pU,
          recordFlyingMiddleText: pU,
          focusCrafting: pU,
          craftRecipe: () => ({
            Mp: 0,
            bw: null,
            amountAddedToSlot: 0
          }),
          salvageItem: () => !1,
          enchantItem: pU,
          setShopOpen: pU,
          buyShopItem: pU,
          saveBedwarsQuickBuy: pU,
          lobbyManage: pU,
          sendChatMessage: () => !1,
          ignorePlayer: pU,
          reportPlayer: pU,
          reportWorldCodeChat: pU,
          requestDiscordReportKey: pU,
          reportLobbyOrGame: pU,
          playEmote: pU,
          updateMyCosmetic: pU,
          writeOnBoard: pU,
          writeBook: pU,
          writeNameTag: pU,
          setCustomLobbyBlock: pU,
          openIronChest: pU,
          sendCodeCollab: pU,
          clickCodeBlock: pU,
          bindCustomButtonKeys: pU,
          pressCustomButton: pU,
          moveReplayFreecam: pU,
          holdReplayFreecamVertical: pU,
          respawn: pU,
          wakeUp: pU,
          requestLeaderboard: pU,
          completeTask: pU,
          setServerCookie: pU,
          achievementRequest: pU,
          answerUiRequest: pU,
          chooseRewardedAd: pU,
          answerCreatorPurchase: pU,
          setCameraZoom: pU,
          setFreeCameraMovesFly: pU,
          setBlockHighlight: pU,
          setCrosshairInteractPrompt: pU,
          setLookSensitivity: pU,
          replayAction: pU,
          setReplayPlaying: pU,
          seekReplay: pU,
          setReplayCameraMode: pU,
          syncReplayCameraMode: pU,
          setReplayCameraKeyframe: pU,
          moveReplayCameraKeyframe: pU,
          deleteReplayCameraKeyframes: pU,
          setReplayPlaybackMark: pU,
          cropReplay: () => !1,
          holdReplayForShaderPackFailure: pU,
          exportReplayVideo: pU,
          toggleRecording: pU,
          saveClip: pU,
          setRecorderPrefs: pU,
          setReplayViewerOpen: pU
        },
        queries: {
          enchantingOffer: () => ({
            perks: [],
            options: []
          }),
          worldCodeAiChunk: () => nU.c,
          worldCodeAiGameState: () => nU.d
        },
        lookups: {
          localPos: () => KU,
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
  7981: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => FU,
      g: () => OU,
      i: () => pU,
      m: () => nU,
      q: () => KU
    });
    const nU = {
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
      FU = ["forward", "backward", "left", "right", "sprint", "jump", "crouch", "primary-fire", "alt-fire", "SpecialAction1", "SpecialAction2", "ReloadGun", "DropItem", "mid-fire", "Zoom", "SwapCameraZoom", "OpenInventory", "OpenLobbyLeaderboard", "OpenShop", "OpenCharacterCustomization", "OpenSettings", "OpenInviteLink", "OpenTasksAndLeaderboard", "OpenCodeEditor", "OpenEmoteWheel", "HideUi", "ShowDebugOverlay", "HotBarSlot1", "HotBarSlot2", "HotBarSlot3", "HotBarSlot4", "HotBarSlot5", "HotBarSlot6", "HotBarSlot7", "HotBarSlot8", "HotBarSlot9", "HotBarSlot10", "toggleFreeCam", "freeCamForward", "freeCamBackward", "freeCamLeft", "freeCamRight", "freeCamUp", "freeCamDown", "recordGame", "recordClip", "replayViewerOpen", "replayPlayPause", "replaySkipBack", "replaySkipForward", "replayChangeCameraMode", "replayLoad", "replaySave", "replaySaveAs", "replayExit", "replaySpeedUp", "replaySpeedDown", "replayTimelineZoomIn", "replayTimelineZoomOut", "replayRecordKeyframe", "replayExportVideo", "AltHeld", "CtrlCrouch", "KeyYPressed", "KeyXPressed", "ToggleFullCoordinateOverlay", "TouchAction1", "TouchAction2", "TouchAction3", "TouchDig", "TouchHold", "TouchTap", "TouchInteract", "TouchBoost", "Custom0", "Custom1", "Custom2", "Custom3", "Custom4", "Custom5", "Custom6", "Custom7", "Custom8", "Custom9", "Custom10", "Custom11", "Custom12", "Custom13", "Custom14", "Custom15"],
      OU = {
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
      pU = {
        jump: [188],
        crouch: [189],
        SwapCameraZoom: [190],
        Zoom: [191],
        "primary-fire": [195],
        "alt-fire": [196]
      },
      KU = [16]
  },
  44201: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => pU,
      c: () => OU,
      f: () => FU
    });
    let nU = null;

    function FU(UU) {
      nU = UU
    }

    function OU(UU) {
      nU === UU && (nU = null)
    }

    function pU() {
      var UU;
      null === (UU = nU) || void 0 === UU || UU()
    }
  },
  44042: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => pU
    });
    var nU = eU(4301),
      FU = eU(4307);

    function OU() {
      document.pointerLockElement && document.exitPointerLock()
    }

    function pU() {
      let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : OU;
      (0, FU.q)(nU.j.PointerLock, nU.k.Releasing, 0, 0, 0), UU()
    }
  },
  42421: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => lU,
      e: () => AU,
      g: () => WU,
      h: () => HU,
      i: () => uU
    });
    var nU = eU(15),
      FU = eU(4301),
      OU = eU(4307),
      pU = eU(4313),
      KU = eU(4478),
      TU = eU(22);
    let wU = !1;
    const qU = [0, 0];

    function uU(UU, jU) {
      if (wU = 0 !== UU || 0 !== jU, (0, pU.e)() && wU) return !1;
      const eU = (0, OU.q)(FU.j.Joystick, 0, UU, jU, 0);
      return eU && (qU[0] = UU, qU[1] = jU), eU
    }

    function AU() {
      return wU
    }
    const lU = {
      Action1: 1,
      Action2: 2,
      Action3: 3,
      Attack: 4,
      Use: 5,
      Interact: 6,
      Boost: 7
    };

    function JU(UU) {
      return UU.classList.contains("TouchKeyHit") && aU() ? null : UU.firstElementChild
    }

    function WU(UU) {
      return UU.classList.contains("TouchKeyHit") && !UU.classList.contains("CanvasZone") ? {
        whole: !aU(),
        keyBox: null
      } : {
        whole: !1,
        keyBox: zU(JU(UU))
      }
    }

    function aU() {
      return document.documentElement.classList.contains(KU.p)
    }

    function zU(UU) {
      return !(UU instanceof HTMLElement) || UU.offsetWidth <= 0 || UU.offsetHeight <= 0 ? null : {
        width: UU.offsetWidth,
        height: UU.offsetHeight
      }
    }

    function fU(UU, jU) {
      const eU = UU => Math.min(65535, Math.round(4 * UU));
      return (eU(UU) | eU(jU) << 16) >>> 0
    }

    function tU(UU) {
      return {
        x: UU.left + UU.width / 2,
        y: UU.top + UU.height / 2,
        radius: Math.min(UU.width, UU.height) / 2
      }
    }
    const HU = new class {
      constructor(UU) {
        this.write = UU, this.elements = new Map, this.canvasLeft = 0, this.canvasTop = 0
      }
      set(UU, jU) {
        let eU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        jU ? this.elements.set(UU, {
          element: jU,
          hidden: eU
        }) : this.elements.delete(UU), this.measureOne(UU)
      }
      measure() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
          left: this.canvasLeft,
          top: this.canvasTop
        };
        this.canvasLeft = UU.left, this.canvasTop = UU.top;
        for (const jU of this.elements.keys()) this.measureOne(jU)
      }
      hitZone(UU, jU) {
        let eU = null,
          nU = 1;
        for (const FU of this.elements.keys()) {
          const OU = this.shown(FU);
          if (!OU) continue;
          const {
            rect: pU,
            element: KU
          } = OU, TU = tU(pU), wU = Math.max(0, pU.width / 2 - TU.radius), qU = Math.max(0, pU.height / 2 - TU.radius), uU = Math.max(0, Math.abs(UU - TU.x) - wU), AU = Math.max(0, Math.abs(jU - TU.y) - qU), lU = KU.firstElementChild;
          let WU = Math.hypot(uU, AU) / TU.radius;
          const aU = zU(JU(KU));
          aU && (WU = Math.min(WU, Math.max(2 * Math.abs(UU - TU.x) / aU.width, 2 * Math.abs(jU - TU.y) / aU.height))), WU < nU && (eU = {
            code: FU,
            element: KU,
            key: lU,
            ...TU
          }, nU = WU)
        }
        return eU
      }
      measureOne(UU) {
        const jU = this.shown(UU);
        if (!jU) return void this.write(FU.j.TouchZone, UU, 0, 0, 0);
        const {
          rect: eU,
          element: nU
        } = jU, OU = tU(eU);
        this.write(FU.j.TouchZone, UU, OU.x - this.canvasLeft, OU.y - this.canvasTop, fU(eU.width, eU.height));
        const pU = zU(JU(nU));
        this.write(FU.j.TouchZone, 256 | UU, 0, 0, pU ? fU(pU.width, pU.height) : 0)
      }
      shown(UU) {
        const jU = this.elements.get(UU),
          eU = nU.e.get("worldPanelHud");
        if (!jU || jU.hidden || "none" === eU) return null;
        const FU = jU.element.getBoundingClientRect();
        return FU.width <= 0 || FU.height <= 0 ? null : {
          rect: FU,
          element: jU.element
        }
      }
    }(OU.q);
    (0, TU.q)(KU.g, (() => {
      HU.measure()
    }))
  },
  7849: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => KU,
      f: () => pU,
      g: () => wU
    });
    var nU = eU(4301),
      FU = eU(4307);
    const OU = new Set(["button", "checkbox", "color", "file", "image", "radio", "range", "reset", "submit"]);

    function pU(UU) {
      return UU instanceof HTMLElement && (!!(UU.isContentEditable || UU instanceof HTMLTextAreaElement || UU instanceof HTMLSelectElement) || UU instanceof HTMLInputElement && !OU.has(UU.type))
    }

    function KU(UU) {
      let jU = null;
      const eU = eU => {
          const FU = pU(eU);
          FU !== jU && (jU = FU, UU(nU.j.UiCapture, nU.x.Keyboard, 0, 0, FU ? nU.x.Keyboard : 0))
        },
        FU = UU => {
          eU(UU.target)
        },
        OU = UU => {
          eU(UU.relatedTarget)
        },
        KU = () => {
          eU(document.activeElement)
        },
        TU = {
          capture: !0,
          passive: !0
        };
      return document.addEventListener("focusin", FU, TU), document.addEventListener("focusout", OU, TU), document.addEventListener("keydown", KU, TU), eU(document.activeElement), () => {
        document.removeEventListener("focusin", FU, TU), document.removeEventListener("focusout", OU, TU), document.removeEventListener("keydown", KU, TU)
      }
    }
    const TU = new Map;

    function wU(UU, jU) {
      var eU;
      let nU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ui";
      TU.set(nU, (null !== (eU = TU.get(nU)) && void 0 !== eU ? eU : 0) & ~UU | jU & UU);
      let OU = 0;
      for (const FU of TU.values()) OU |= FU;
      return (0, FU.s)(UU, OU & UU)
    }
  },
  44287: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => zU,
      g: () => fU
    });
    var nU = eU(44291),
      FU = eU(2401),
      OU = eU(938),
      pU = eU(2367),
      KU = eU(2525),
      TU = eU(1538),
      wU = eU(858),
      qU = eU(1475);
    async function uU(UU, jU) {
      const {
        "3PSIDMCPP": eU
      } = await (0, qU.postJsonWithMetricsCookiesAndJsonResponse)(`${TU.clientSideServerUrls.indexUrl}/index/app-attestation`, jU, {
        retries: 0
      }, UU.getMetricsCookies());
      UU.setAppAttestedAuthJwt(eU)
    }
    async function AU(UU) {
      if ("mobileAndroid" === wU.siteUsed && await async function(UU) {
          try {
            return await uU(UU, {
              trafficCode: await UU.getTrafficCode()
            }), !0
          } catch (jU) {
            return console.log("The traffic code didn't attest the app; asking it for a token:", jU), !1
          }
        }(UU)) return !0;
      try {
        const {
          token: jU
        } = await (0, KU.e)();
        return await uU(UU, {
          appCheckToken: jU
        }), !0
      } catch (jU) {
        return jU instanceof FU.d && "failed" === jU.code ? (console.warn("The app couldn't get an App Check token:", jU), UU.markAppAttestationTried()) : console.error("Failed to attest the app:", jU), !1
      }
    }
    async function lU(UU, jU) {
      return function(UU) {
        return "object" === typeof UU && null !== UU && UU.code === OU.c.VpnIp.code
      }(jU) && function(UU) {
        return pU.appBridge.supports("appCheck") && UU.isLoggedIn() && !UU.hasTriedAppAttestation()
      }(UU) && await AU(UU)
    }
    var JU = eU(42191),
      WU = eU(41801),
      aU = eU(41952);
    const zU = nU.d.timeForPlayerToConnect - 1e4;
    async function fU(UU, jU, eU, nU) {
      let FU;
      try {
        FU = await UU.getTrafficCode()
      } catch (qU) {
        throw console.error("[bloxd-wasm-client] could not get a traffic code", qU), new aU.B(qU)
      }
      const {
        gameNameWithVariation: OU,
        lobbyName: pU
      } = jU, KU = () => {
        const jU = (0, JU.d)(UU, OU, pU, FU, (UU => {
          var jU;
          return null !== (jU = null === eU || void 0 === eU ? void 0 : eU.isUsingCustomGameTexturePack(UU)) && void 0 !== jU && jU
        }));
        jU.joinOptions.wasmClient = !0;
        const KU = (0, WU.N)();
        return null !== KU && (jU.joinOptions.renderBackend = KU), jU.joinOptions.joinAdHold = nU, jU
      }, {
        roomName: TU,
        joinOptions: wU
      } = KU();
      return {
        endpoint: jU.endpoint,
        roomName: TU,
        joinOptions: wU,
        session: {
          gameNameWithVariation: OU,
          lobbyName: pU,
          playerDbId: UU.whamm
        },
        optionsAfterRefusal: async jU => await lU(UU, jU) ? KU().joinOptions : null
      }
    }
  },
  44422: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => JU,
      d: () => AU,
      h: () => uU,
      i: () => lU
    });
    var nU = eU(6121),
      FU = eU(39306),
      OU = eU(6098),
      pU = eU(44343),
      KU = eU(41996);
    let TU = null,
      wU = null,
      qU = null;

    function uU(UU) {
      TU = UU, wU = null
    }

    function AU() {
      var UU, jU;
      return null !== (UU = null === (jU = TU) || void 0 === jU ? void 0 : jU.footprint()) && void 0 !== UU ? UU : null
    }

    function lU() {
      var UU;
      TU = null, wU = null, null === (UU = qU) || void 0 === UU || UU.sessionStopped()
    }

    function JU() {
      return qU ??= new KU.c((0, OU.l)(), {
        gc: () => {
          const UU = (0, nU.c)();
          return null === UU ? null : {
            full30s: UU.fullGcs30s(),
            high: null !== UU.highEpisode()
          }
        },
        resetBaseline: () => {
          wU = null
        },
        markBaseline: () => {
          wU ??= AU()
        },
        headroomBytes: () => {
          const UU = AU();
          return null === UU || null === wU ? null : wU + (0, OU.i)() - UU
        },
        sheds: () => {
          var UU, jU;
          return null !== (UU = null === (jU = TU) || void 0 === jU ? void 0 : jU.sheds()) && void 0 !== UU ? UU : 0
        },
        reachable: FU.k
      }, {
        now: () => performance.now(),
        after: (UU, jU) => {
          const eU = setTimeout(jU, UU);
          return () => {
            clearTimeout(eU)
          }
        }
      }, (() => {
        const UU = (0, pU.g)();
        null !== UU && (0, pU.p)(UU)
      }), (UU => {
        console.info(`[bloxd-wasm-client] first-play ramp: ${UU}`)
      })), qU
    }
  },
  8245: (UU, jU, eU) => {
    function nU(UU, jU) {
      return pU(UU, jU)
    }

    function FU(UU, jU) {
      return pU(OU(UU), OU(jU))
    }

    function OU(UU) {
      var jU, eU, nU, FU, OU;
      return {
        textureOverrides: null !== (jU = UU.textureOverrides) && void 0 !== jU ? jU : {},
        modelOverrides: null !== (eU = UU.modelOverrides) && void 0 !== eU ? eU : {},
        skyBoxes: null !== (nU = UU.skyBoxes) && void 0 !== nU ? nU : {},
        customCss: null !== (FU = UU.customCss) && void 0 !== FU ? FU : {
          fontFaces: [],
          classStyles: {}
        },
        animations: null !== (OU = UU.animations) && void 0 !== OU ? OU : {}
      }
    }

    function pU(UU, jU) {
      if (UU === jU) return !0;
      if ("object" !== typeof UU || "object" !== typeof jU || null === UU || null === jU || Array.isArray(UU) !== Array.isArray(jU)) return !1;
      const eU = UU,
        nU = jU,
        FU = Object.keys(eU);
      return FU.length === Object.keys(nU).length && FU.every((UU => Object.prototype.hasOwnProperty.call(nU, UU) && pU(eU[UU], nU[UU])))
    }
    eU.d(jU, {
      e: () => FU,
      f: () => nU
    })
  },
  44339: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => RU,
      d: () => HU,
      g: () => WU,
      i: () => JU
    });
    var nU = eU(2566),
      FU = eU(1560),
      OU = eU(44282),
      pU = eU(9828),
      KU = eU(41962),
      TU = eU(41952);
    const wU = {
        "X-Requested-With": "XMLHtttpRequest"
      },
      qU = 3,
      uU = [500, 1500];

    function AU(UU) {
      const jU = new URL(UU);
      return {
        secure: "https:" === jU.protocol || "wss:" === jU.protocol,
        host: jU.host,
        pathname: jU.pathname.replace(/\/+$/, ""),
        search: jU.searchParams.toString()
      }
    }

    function lU(UU, jU, eU) {
      const {
        secure: nU,
        host: FU,
        pathname: OU,
        search: pU
      } = AU(UU);
      return `${nU?"https":"http"}://${FU}${OU}/matchmake/${jU}/${encodeURIComponent(eU)}${pU?`?${pU}`:""}`
    }

    function JU(UU, jU) {
      var eU;
      const nU = null !== (eU = jU.protocol) && void 0 !== eU ? eU : "ws";
      if ("ws" !== nU) throw new Error(`seat reservation asks for the ${nU} transport`);
      const {
        secure: FU,
        host: OU,
        pathname: pU,
        search: KU
      } = AU(UU), TU = new URLSearchParams(KU);
      TU.append("sessionId", jU.sessionId), jU.reconnectionToken && TU.append("reconnectionToken", jU.reconnectionToken);
      return `${FU?"wss":"ws"}://${jU.room.publicAddress||`${OU}${pU}`}/${jU.room.processId}/${jU.room.roomId}?${TU.toString()}`
    }
    async function WU(UU, jU, eU) {
      var KU;
      let wU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const AU = null !== (KU = wU.sleep) && void 0 !== KU ? KU : nU.c,
        JU = new FU.d(wU.signal),
        WU = new pU.b((() => {
          (0, FU.m)(JU.controller, new pU.e("seat"))
        })),
        {
          signal: tU
        } = JU;
      try {
        const nU = await (0, OU.f)((() => async function(UU, jU, eU, nU) {
          var OU;
          const {
            signal: pU,
            sleep: KU
          } = nU, wU = lU(UU, "joinOrCreate", jU), AU = JSON.stringify(eU);
          let JU = null;
          for (let lU = 0; lU < qU; lU++) {
            var WU;
            if (lU > 0) await KU(null !== (WU = uU[lU - 1]) && void 0 !== WU ? WU : 1500, pU);
            let UU;
            (0, FU.w)(pU);
            try {
              UU = await zU(wU, AU, nU)
            } catch (tU) {
              (0, FU.w)(pU), JU = aU(tU);
              continue
            }
            const {
              response: jU,
              answer: eU,
              refusal: OU,
              lost: qU
            } = UU;
            if (null === qU) {
              if (null !== OU) throw fU(OU, eU);
              if (jU.ok && null !== eU && LU(eU)) return eU;
              JU = new TU.A(`seat request answered HTTP ${jU.status}${null===eU?" without JSON":" without a seat"}`, !1, void 0, jU.status)
            } else JU = aU(qU.error)
          }
          throw null !== (OU = JU) && void 0 !== OU ? OU : new TU.A("seat request made no attempt", !1)
        }(UU, jU, eU, {
          ...wU,
          signal: tU,
          sleep: AU
        })), tU, AU);
        return WU.answered(), nU
      } finally {
        WU.stop(), JU.unfollow()
      }
    }

    function aU(UU) {
      return new TU.A(UU instanceof Error ? UU.message : String(UU), !0, UU)
    }
    async function zU(UU, jU, eU) {
      var nU;
      const {
        signal: OU
      } = eU, pU = null !== (nU = eU.fetch) && void 0 !== nU ? nU : fetch, KU = await pU(UU, {
        method: "POST",
        headers: {
          ...wU,
          Accept: "application/json",
          "Content-Type": "application/json"
        },
        body: jU,
        credentials: "include",
        signal: OU
      }), {
        answer: TU,
        lost: qU
      } = await async function(UU) {
        try {
          const jU = await UU.json();
          return {
            answer: "object" === typeof jU && null !== jU ? jU : null,
            lost: null
          }
        } catch (jU) {
          return {
            answer: null,
            lost: jU instanceof SyntaxError ? null : {
              error: jU
            }
          }
        }
      }(KU), uU = null !== TU && "string" === typeof TU.error ? TU.error : null;
      var AU;
      null !== uU && (null === (AU = eU.onRefusal) || void 0 === AU || AU.call(eU));
      return (0, FU.w)(OU), {
        response: KU,
        answer: TU,
        refusal: uU,
        lost: qU
      }
    }

    function fU(UU, jU) {
      return new TU.r(UU, "number" === typeof(null === jU || void 0 === jU ? void 0 : jU.code) ? jU.code : 0, (0, KU.k)(UU).text)
    }
    class tU extends Error {
      constructor(UU, jU) {
        super(UU), this.code = jU, this.name = "SeatHttpError"
      }
    }
    async function HU(UU, jU, eU) {
      let nU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const {
        response: FU,
        answer: OU,
        refusal: pU,
        lost: KU
      } = await zU(lU(UU, "reconnect", jU), JSON.stringify({
        reconnectionToken: eU
      }), nU);
      if (null !== KU) throw KU.error;
      if (!FU.ok) {
        const UU = null !== OU && "number" === typeof OU.code && 0 !== OU.code ? OU.code : FU.status;
        throw new tU(`the seat's reconnect was refused: ${null!==pU&&void 0!==pU?pU:`HTTP ${FU.status}`}`, UU)
      }
      if (null !== pU) throw fU(pU, OU);
      if (null === OU || !LU(OU)) throw new Error("the seat's reconnect answered " + (null === OU ? "without JSON" : "without a seat"));
      return {
        ...OU,
        reconnectionToken: eU
      }
    }
    const DU = 10;

    function RU(UU) {
      if (UU.byteLength < 2 || UU[0] !== DU) return null;
      const jU = 2 + UU[1];
      return jU > UU.byteLength ? null : (new TextDecoder).decode(UU.subarray(2, jU))
    }

    function LU(UU) {
      const jU = UU.room;
      return "string" === typeof UU.sessionId && "object" === typeof jU && null !== jU && "string" === typeof jU.roomId && "string" === typeof jU.processId && "string" === typeof jU.name
    }
  },
  8236: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => pU,
      f: () => KU
    });
    var nU = eU(3115),
      FU = eU(8245);
    let OU = null;

    function pU(UU) {
      OU = {
        pack: UU.metaData.id === nU.e ? null : UU
      }
    }

    function KU(UU) {
      return !(null === OU || !(0, FU.f)(OU.pack, UU)) && (OU = null, !0)
    }
  },
  41664: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => nU
    });
    const nU = {
      Nametag: 1,
      MultilineText: 2,
      Board: 3,
      Leaderboard: 4
    }
  },
  39088: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => FU,
      c: () => nU
    });
    const nU = "bloxd-wasm-joined",
      FU = "bloxd-wasm-first-view"
  },
  44262: (UU, jU, eU) => {
    eU.r(jU), eU.d(jU, {
      followPageUiPack: () => UJ,
      loadGameAheadOfCode: () => Bu,
      packForGame: () => dl,
      playWasmGame: () => lJ,
      prefetchWasmPreviews: () => Du,
      setGamePackConfirm: () => QA,
      startWasmPlay: () => OJ,
      startWasmPreviews: () => Hu
    });
    var nU = eU(938),
      FU = eU(1580),
      OU = eU(769),
      pU = eU(44271),
      KU = eU(2690),
      TU = eU(22),
      wU = eU(7116),
      qU = eU(7488),
      uU = eU(1812),
      AU = eU(2408),
      lU = eU(1827),
      JU = eU(39633),
      WU = eU(1679),
      aU = eU(13235),
      zU = eU(926),
      fU = eU(1686),
      tU = eU(5969),
      HU = eU(2557),
      DU = eU(6004);
    let RU = null,
      LU = null,
      SU = null,
      cU = !1,
      NU = "previews",
      XU = null,
      oU = !1,
      EU = 0,
      BU = null,
      ZU = 0;

    function rU(UU) {
      NU = UU
    }

    function YU(UU) {
      var jU;
      const eU = UU instanceof Error ? UU.name : null;
      return null !== (jU = zU.e.find((UU => UU === eU))) && void 0 !== jU ? jU : "other"
    }

    function IU() {
      RU ??= performance.now()
    }

    function GU() {
      hU(null === XU || "ok" === XU ? "stopped" : XU)
    }

    function hU(UU) {
      var jU;
      const eU = BU;
      if (null === eU) return;
      BU = null;
      const nU = performance.now();
      (0, fU.logClientMeasurement)("wasm_core_reboot", {
        loadMs: Math.round(Math.max(0, (null !== (jU = LU) && void 0 !== jU ? jU : eU) - eU)),
        bootMs: Math.round(nU - eU),
        recycles: EU
      }, {
        outcome: UU,
        deviceMemory: (0, tU.l)()
      })
    }

    function VU(UU) {
      LU ??= performance.now(), XU = UU, ZU > 0 && yU()
    }

    function yU() {
      null !== LU && null !== XU && (0, WU.F)("wasm_loaded", LU, `${XU}:${(0,tU.l)()}`)
    }
    const iU = {
      ready: () => {
        HU.d.markAdmissionAwaited()
      },
      adEnded: () => {
        HU.d.markJoinAdEnded()
      },
      admitted: () => {
        HU.d.markAdmitted()
      }
    };
    var gU = eU(44277),
      QU = eU(460),
      CU = eU(858),
      mU = eU(32);
    var kU = eU(42199),
      sU = eU(2020),
      bU = eU(44282),
      MU = eU(13183),
      xU = eU(9828),
      vU = eU(42910),
      PU = eU(7950),
      dU = eU(41950),
      Uj = eU(44189),
      jj = eU(44141);
    const ej = {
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

    function nj(UU) {
      const jU = {
        ...Uj.e[UU]
      };
      for (const eU of Object.keys(ej[UU])) delete jU[eU];
      return jU
    }

    function Fj() {
      var UU, jU;
      return null === (UU = null === (jU = (0, dU.i)()) || void 0 === jU ? void 0 : jU.localPlayerAlive()) || void 0 === UU || UU
    }

    function Oj() {
      var UU, jU;
      return null !== (UU = null === (jU = (0, dU.i)()) || void 0 === jU ? void 0 : jU.localDeaths()) && void 0 !== UU ? UU : null
    }
    const pj = {
        current: Fj,
        watch: UU => {
          let jU = Fj(),
            eU = Oj();
          return (0, PU.x)((() => {
            const nU = Fj(),
              FU = Oj(),
              OU = null !== FU && null !== eU && FU !== eU;
            eU = FU, OU ? (jU || UU(!0), UU(!1), nU && UU(!0), jU = nU) : nU !== jU && (jU = nU, UU(nU))
          }))
        }
      },
      Kj = {
        states: {
          ...nj("states"),
          localPlayerAlive: pj
        },
        events: {
          ...nj("events"),
          localPlayerAliveSet: {
            watch: pj.watch
          }
        },
        commands: {
          ...nj("commands"),
          respawn: () => {
            var UU;
            null === (UU = (0, dU.i)()) || void 0 === UU || UU.respawn()
          },
          playEmote: UU => {
            var jU;
            null === (jU = (0, dU.i)()) || void 0 === jU || jU.send(jj.b.PlayEmote, (0, jj.T)({
              Ew: UU
            }))
          },
          applyTemporaryThirdPerson: UU => {
            var jU;
            let {
              durationMs: eU
            } = UU;
            null === (jU = (0, dU.i)()) || void 0 === jU || jU.thirdPersonFor(eU)
          },
          bindCustomButtonKeys: UU => {
            var jU;
            null === (jU = (0, dU.i)()) || void 0 === jU || jU.bindCustomButtonKeys(UU)
          },
          pressCustomButton: UU => {
            var jU;
            let {
              id: eU,
              down: nU
            } = UU;
            null === (jU = (0, dU.i)()) || void 0 === jU || jU.pressCustomButton(eU, nU)
          },
          setLookSensitivity: () => {},
          wakeUp: UU => {
            const jU = (0, jj.ab)({
                mw: UU
              }),
              eU = () => {
                const UU = (0, dU.i)();
                return !(null !== UU && void 0 !== UU && UU.isSessionLive) || UU.send(jj.b.StopSleeping, jU)
              };
            if (!eU()) {
              const UU = (0, PU.x)((() => {
                eU() && UU()
              }))
            }
          },
          setCameraZoom: UU => {
            var jU;
            null === (jU = (0, dU.i)()) || void 0 === jU || jU.setCameraZoom(UU)
          }
        },
        queries: nj("queries"),
        lookups: {
          ...nj("lookups"),
          cameraZoom: () => {
            var UU, jU;
            return null !== (UU = null === (jU = (0, dU.i)()) || void 0 === jU ? void 0 : jU.cameraZoom()) && void 0 !== UU ? UU : 0
          }
        }
      };
    var Tj = eU(41962),
      wj = eU(7419),
      qj = eU(41952),
      uj = eU(41958),
      Aj = eU(44287),
      lj = eU(1595),
      Jj = eU(123),
      Wj = eU(7123),
      aj = eU(3496),
      zj = eU(1497);
    const fj = {
      Tu: () => (0, lj.e)(),
      inbuiltOverwritten: () => Wj.h,
      reflectApplyHit: () => zj.b,
      definerHit: () => Jj.currentUrl.c,
      emitReplaced: () => (0, TU.e)(),
      confirmMesh: () => (0, aj.b)(),
      confirmMeshHitStack: () => (0, aj.f)()
    };
    var tj = eU(41969),
      Hj = eU(44298);
    var Dj = eU(15),
      Rj = eU(2698),
      Lj = eU(2656),
      Sj = eU(2746),
      cj = eU(1527),
      Nj = eU(1586),
      Xj = eU(41764);

    function oj() {
      return Nj.h.get().getCurrentLanguageCode()
    }

    function Ej(UU) {
      const jU = () => {
        UU({
          translate: (UU, jU) => (0, cj.D)(oj(), UU, jU),
          keyBindingText: UU => {
            const jU = (0, Lj.t)(UU, Dj.e.get("isTouchScreen"));
            return null !== jU ? (0, cj.H)(oj(), jU.translationKey, jU.params) : (0, Lj.o)((0, Lj.q)(UU))
          },
          socialBadge: Sj.h,
          hiddenNames: Rj.e.shown,
          loadsFontRest: (0, Xj.d)(oj())
        })
      };
      let eU = !1;
      const nU = () => {
        const UU = oj();
        (0, cj.q)(UU).then((() => {
          eU || UU !== oj() || jU()
        }))
      };
      let FU = (0, Sj.i)();
      jU(), nU();
      const OU = [(0, Nj.j)((() => {
        jU(), nU()
      })), (0, TU.q)("customBindingsChanged", jU), (0, TU.q)("appManagerUpdated|isTouchScreen", jU), (0, Sj.d)((() => {
        const UU = (0, Sj.i)();
        UU !== FU && (FU = UU, jU())
      })), Rj.e.subscribe(jU)];
      return () => {
        eU = !0;
        for (const UU of OU) UU()
      }
    }
    var Bj = eU(1532),
      Zj = eU(44042),
      rj = eU(42015);
    const Yj = {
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
      wasmScreens: Bj.wasmScreens
    };
    let Ij = null;

    function Gj(UU) {
      let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      return null === Ij ? function(UU) {
        var jU, eU;
        let nU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const [FU, OU] = UU.split(":"), pU = null !== (jU = null === (eU = Yj[FU]) || void 0 === eU ? void 0 : eU[OU]) && void 0 !== jU ? jU : UU;
        return pU.replace(/\{\{(\w+)\}\}/g, ((UU, jU) => {
          var eU;
          return null !== (eU = nU[jU]) && void 0 !== eU ? eU : UU
        }))
      }(UU, jU) : Ij(UU, jU)
    }

    function hj(UU, jU) {
      (0, Zj.d)();
      const eU = document.createElement("div");
      eU.setAttribute("role", "alertdialog"), eU.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;z-index:100;display:flex;align-items:center;justify-content:center;background:rgba(0,0,0,0.7);font:16px sans-serif;color:#fff";
      const nU = document.createElement("div");
      nU.style.cssText = "max-width:28rem;padding:1.5rem;background:#1c2333;text-align:center";
      const FU = document.createElement("h2");
      FU.textContent = Gj(UU.title);
      const OU = document.createElement("p");
      if (OU.textContent = Gj(UU.help, UU.helpValues), OU.style.whiteSpace = "pre-line", nU.append(FU, OU), UU.discordLink) {
        const UU = document.createElement("a");
        UU.href = rj.d, UU.target = "_blank", UU.rel = "noreferrer", UU.style.color = "#8ab4ff", UU.textContent = Gj("wasmScreens:reportOnDiscord"), nU.append(UU)
      }
      const pU = document.createElement("div");
      return pU.style.cssText = "display:flex;gap:1rem;justify-content:center;margin-top:1.5rem", nU.append(pU), eU.append(nU), document.body.append(eU), new Promise((nU => {
        const FU = UU => {
            null === jU || void 0 === jU || jU.removeEventListener("abort", OU), eU.remove(), nU(UU)
          },
          OU = () => {
            FU(!1)
          };
        null === jU || void 0 === jU || jU.addEventListener("abort", OU, {
          once: !0
        });
        const KU = (UU, jU) => {
          const eU = document.createElement("button");
          eU.textContent = Gj(UU), eU.style.cssText = "padding:0.5rem 1.25rem;font:inherit", eU.addEventListener("click", (() => {
            FU(jU)
          })), pU.append(eU)
        };
        null !== UU.cancel && KU(UU.cancel, !1), KU(UU.confirm, !0)
      }))
    }
    var Vj = eU(13177),
      yj = eU(785),
      ij = eU(789),
      gj = eU(2723),
      Qj = eU(3467),
      Cj = eU(44256),
      mj = eU(3470);
    const kj = ["none", "idle", "now"];

    function sj() {
      const UU = () => (0, Qj.D)();
      return {
        memoryBytes: () => (0, Qj.v)().buffer.byteLength,
        reserveUpFront: jU => UU().aA(jU),
        reserveAhead: jU => UU().WA(jU),
        setCeiling: jU => {
          UU().zA(jU)
        },
        lowWater: () => kj[UU().JA()] ?? "none",
        stats: () => function(UU) {
          const jU = new Uint32Array((0, Qj.v)().buffer, UU, 17),
            eU = UU => jU[UU] ?? 0,
            nU = UU => ({
              upFront: eU(UU),
              ahead: eU(UU + 1),
              onDemandInFrame: eU(UU + 2),
              onDemand: eU(UU + 3)
            });
          return {
            memoryBytes: eU(0),
            initialBytes: eU(1),
            liveBytes: eU(2),
            peakLiveBytes: eU(3),
            headroomBytes: eU(4),
            unusedBytes: eU(5),
            ceilingBytes: eU(6),
            reservesRefused: eU(7),
            grows: nU(8),
            grownBytes: nU(12),
            allocationsRefused: eU(16)
          }
        }(UU().fA()),
        takeBallast: () => UU().tA(),
        takePressure: () => UU().HA()
      }
    }
    var bj = eU(7771),
      Mj = eU(6141);
    var xj = eU(44215),
      vj = eU(1692),
      Pj = eU(2534),
      dj = eU(1694),
      Ue = eU(6025),
      je = eU(2719),
      ee = eU(3502),
      ne = eU(42206),
      Fe = eU(42208),
      Oe = eU(843);
    var pe = eU(6417);
    let Ke = null;
    var Te = eU(1538),
      we = eU(1560),
      qe = eU(2566),
      ue = eU(7007),
      Ae = eU(7091),
      le = eU(6603),
      Je = eU(68),
      We = eU(1040),
      ae = eU(2539),
      ze = eU(1032),
      fe = eU(13024),
      te = eU(1028),
      He = eU(44302),
      De = eU(7955),
      Re = eU(42573),
      Le = eU(7025);
    const Se = "webGpuHiddenKillRetry",
      ce = 144e5;
    var Ne = eU(44304);

    function Xe(UU) {
      let {
        surface: jU,
        backend: eU
      } = UU;
      const nU = (FU = jU.width, OU = jU.height, Math.max(0, FU) * Math.max(0, OU) * 8);
      var FU, OU;
      if ("webgl" !== eU && "webgl1" !== eU) return nU;
      try {
        var pU;
        const UU = jU,
          nU = "webgl" === eU ? UU.getContext("webgl2") : UU.getContext("webgl");
        null === nU || void 0 === nU || null === (pU = nU.getExtension("WEBGL_lose_context")) || void 0 === pU || pU.loseContext()
      } catch {}
      return nU
    }
    var oe = eU(7038);

    function Ee(UU) {
      let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => document.createElement("canvas");
      try {
        var eU;
        const nU = jU(),
          FU = UU ? nU.getContext("webgl") : nU.getContext("webgl2");
        return null !== FU && (null === (eU = FU.getExtension("WEBGL_lose_context")) || void 0 === eU || eU.loseContext(), !0)
      } catch {
        return !1
      }
    }
    var Be = eU(44235),
      Ze = eU(42186);
    const re = (Ye = function(UU) {
      const jU = new URLSearchParams(UU).get("wasmFill");
      return "any" === jU || "cores" === jU ? jU : null
    }("undefined" === typeof window ? "" : window.location.search), Ie = Oe.c.wasm_fill_any_cores_v1, null !== Ye ? "any" === Ye : "any_cores" === Ie);
    var Ye, Ie;
    const Ge = "[bloxd-wasm-client]",
      he = [6e4, 12e4];
    let Ve, ye = null;

    function ie(UU, jU) {
      clearTimeout(Ve), ye = UU;
      const eU = (UU, nU, FU) => {
        Ve = setTimeout((() => {
          const {
            due: FU,
            filledBefore: OU
          } = (0, Be.c)(), pU = function(UU, jU, eU) {
            if (!(0, Ze.c)(re)) return "gate";
            const nU = UU.joined();
            return null === nU ? "no-game" : nU !== ye ? "other-game" : UU.halted() ? "halted" : jU > 0 ? null : eU > 0 ? "filled-before" : "none-listed"
          }(jU, FU, OU);
          if ((0, fU.logClientMeasurement)("wasm_cache_fill", {
              due: FU,
              filledBefore: OU,
              atS: nU / 1e3
            }, {
              result: null !== pU && void 0 !== pU ? pU : "filling"
            }), null === pU) {
            console.info(`${Ge} wasm cache fill: downloading ${FU} module(s) for the HTTP cache, ${nU/1e3} s after playable`);
            const UU = performance.now();
            return void(0, Be.f)().then((jU => {
              let {
                downloaded: eU,
                failed: nU
              } = jU;
              const FU = (0, Be.c)().due,
                OU = Math.round(performance.now() - UU),
                pU = nU > 0 ? "failed" : FU > 0 ? "left" : "filled";
              (0, fU.logClientMeasurement)("wasm_cache_fill_done", {
                downloaded: eU,
                failed: nU,
                left: FU,
                ms: OU
              }, {
                result: pU
              }), console.info(`${Ge} wasm cache fill ${pU}: ${eU} downloaded, ${nU} failed, ${FU} still due, ${OU} ms`)
            }))
          }
          const KU = "gate" === pU ? void 0 : he[UU + 1],
            TU = `${Ge} wasm cache fill skipped: ${pU}, ${nU/1e3} s after playable, ${`${FU} module(s) due, ${OU} filled before`}${void 0===KU?"":"; checking again later"}`;
          "none-listed" === pU || "filled-before" === pU ? console.info(TU) : "gate" !== pU && console.warn(TU), void 0 !== KU && eU(UU + 1, KU, KU - nU)
        }), FU)
      };
      eU(0, he[0], he[0])
    }
    var ge = eU(41909),
      Qe = eU(1167);
    const Ce = {
      noaReady: null,
      beforeServerListeners: null,
      wasmNetReady: null,
      wasmSessionReady: null,
      serverSilenceExcused: null
    };
    var me = eU(44312);
    class ke {
      constructor(UU, jU, eU) {
        this.showView = UU, this.holdForAd = jU, this.render = eU
      }
      pointerUnlockRequestsChanged() {
        (0, He.B)()
      }
      pointerLockDebugEntries() {
        return [{
          label: "Locked to the canvas",
          value: String((0, He.q)())
        }]
      }
      setGameViewShown(UU) {
        this.showView(UU)
      }
      setGameView(UU) {
        (0, me.j)(UU)
      }
      videoAdHold(UU, jU) {
        this.holdForAd(UU, jU)
      }
      gameRender() {
        return this.render()
      }
    }
    class se {
      leave(UU) {
        ! function(UU) {
          if (null !== (0, lU.d)().websocketUrl) try {
            (0, PU.J)().leaveGame(UU)
          } finally {
            (0, lU.t)({
              websocketUrl: null
            })
          }
        }(UU)
      }
      isReplay() {
        return !1
      }
    }
    class be {
      constructor(UU) {
        this.workMs = UU
      }
      watchFrameStarts(UU) {
        return (0, PU.u)(UU)
      }
      watchFrames(UU) {
        return (0, PU.s)(UU)
      }
      watchTicks(UU) {
        return (0, PU.x)(UU)
      }
      frameWorkMs() {
        return this.workMs()
      }
    }
    var Me = eU(42025),
      xe = eU(1836),
      ve = eU(44317);

    function Pe(UU) {
      return UU >= 0 ? Math.min(1, UU) : 0
    }

    function de(UU, jU) {
      const {
        fade: eU
      } = UU;
      return null === eU || jU - eU.at >= eU.ms ? UU.volume : eU.from + (UU.volume - eU.from) * Math.max(0, (jU - eU.at) / eU.ms)
    }

    function Un(UU) {
      const jU = Object.entries(UU),
        eU = new Uint32Array(jU.length);
      let nU = 0;
      for (const [pU, [, KU]] of jU.entries()) eU[pU] = KU.length, nU += KU.length;
      const FU = new Float64Array(3 * nU);
      let OU = 0;
      for (const [, pU] of jU)
        for (const UU of pU) FU.set(UU, OU), OU += 3;
      return {
        blocks: jU.map((UU => {
          let [jU] = UU;
          return jU
        })).join("\0"),
        counts: eU,
        values: FU
      }
    }
    class jn {
      constructor(UU, jU) {
        this.core = UU, this.warn = jU, this.latest = 0
      }
      async feed() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : en;
        const jU = ++this.latest;
        let eU;
        try {
          eU = await UU()
        } catch (nU) {
          return void(this.core.isStopped || jU !== this.latest || this.warn("the block colours didn't load, so block particles draw grey", nU))
        }
        jU === this.latest && (this.core.setBlockColours(eU) || this.core.isStopped || this.warn("the core refused the block colours: block particles draw grey"))
      }
    }
    async function en() {
      return Un((await eU.e(10).then((() => eU(39671)))).averageColors)
    }
    var nn = eU(7964),
      Fn = eU(7970),
      On = eU(41925),
      pn = eU(6361),
      Kn = eU(42023),
      Tn = eU(41898),
      wn = eU(778),
      qn = eU(10114),
      un = eU(773),
      An = eU(474),
      Jn = eU(41826);
    const Wn = [3e4, 12e4, 3e5];
    class an extends Error {}
    const zn = {
      mobTypes: wn.o,
      vehicleTypes: qn.d,
      mobAiStates: wn.n,
      playerPoses: un.o
    };
    var fn = eU(41807),
      tn = eU(41834),
      Hn = eU(41858),
      Dn = eU(41922),
      Rn = eU(5961),
      Ln = eU(1292),
      Sn = eU(10569),
      cn = eU(44326),
      Nn = eU(44330),
      Xn = eU(3514),
      En = eU(1666);
    const Bn = "Reconnecting";
    class Zn {
      constructor(UU) {
        this.hooks = UU, this.graceMs = 0, this.sessionBased = !1, this.controller = void 0, this.frozen = !1, this.stopped = !1, this.listening = !1, this.ended = !1, this.retryNow = () => {
          "visible" === document.visibilityState && this.controller.retryNow()
        }, this.onPageHide = UU => {
          UU.persisted || this.leave()
        }, this.controller = new Xn.g((jU => UU.reconnect(jU)), {
          isSessionLive: () => !this.ended && UU.isLive(),
          onPhaseChanged: UU => {
            this.onPhaseChanged(UU)
          },
          onReconnected: jU => {
            UU.onReconnected(jU)
          },
          onGaveUp: jU => {
            !this.ended && UU.isLive() && UU.onGaveUp(this.sessionBased, jU)
          }
        })
      }
      onInitialInfo(UU, jU) {
        this.graceMs = UU, this.sessionBased = jU
      }
      canHoldSeat() {
        return this.graceMs > 0 && !this.ended
      }
      isResuming() {
        return "connected" !== this.controller.phase
      }
      onConnectionLost(UU) {
        this.ended || this.controller.onConnectionLost(UU, this.graceMs)
      }
      onResuming() {
        this.ended || this.controller.onResuming()
      }
      onResumed() {
        this.controller.stop()
      }
      leave() {
        const UU = this.isResuming() && !this.controller.awaitingResumeOnRoom,
          jU = this.controller.heldToken;
        this.end(), UU && "" !== jU && this.hooks.releaseSeat(jU)
      }
      end() {
        this.ended = !0, this.controller.stop()
      }
      onPhaseChanged(UU) {
        const jU = (0, Xn.I)(UU);
        jU !== this.stopped && (this.stopped = jU, this.hooks.freeze(jU));
        const eU = "frozen" === UU || "resuming" === UU && this.frozen;
        eU && !this.frozen ? (0, En.B)(Bn, {
          overridesPause: !0
        }) : !eU && this.frozen && (0, En.z)(Bn), this.frozen = eU, this.setListening("connected" !== UU), TU.m.Au(Xn.C, eU ? "frozen" : UU)
      }
      setListening(UU) {
        UU !== this.listening && (this.listening = UU, UU ? (window.addEventListener("online", this.retryNow), document.addEventListener("visibilitychange", this.retryNow), window.addEventListener("pagehide", this.onPageHide)) : (window.removeEventListener("online", this.retryNow), document.removeEventListener("visibilitychange", this.retryNow), window.removeEventListener("pagehide", this.onPageHide)))
      }
    }
    var rn = eU(7849),
      Yn = eU(4301);
    const In = Yn.x.KeysDisabled | Yn.x.LookFrozen | Yn.x.ClicksSuppressed,
      Gn = Xn.j;
    var hn = (0, Nn.e)("resumingConn");
    class Vn {
      constructor(UU) {
        let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.shell = UU, this.now = jU, this.session = void 0, this.attempt = null, this.landed = null, this.initialInfoConn = 0, this.initialInfoOffer = !1, this.completedEarlyConn = 0, Object.defineProperty(this, hn, {
          writable: !0,
          value: 0
        }), this.drops = 0, this.session = new Zn({
          reconnect: UU => this.reconnect(UU),
          isLive: () => UU.isLive(),
          onReconnected: jU => {
            this.landed = jU, UU.onReconnected(jU), this.landIfResumed()
          },
          onGaveUp: (jU, eU) => {
            this.abortAttempt(), UU.onGaveUp(jU, eU)
          },
          freeze: jU => {
            UU.ZY(jU), (0, rn.g)(In, jU ? In : 0, "reconnectFreeze")
          },
          releaseSeat: UU => {
            this.releaseSeat(UU)
          }
        })
      }
      isResuming() {
        return this.session.isResuming()
      }
      get resumingConn() {
        return (0, cn.d)(this, hn)[hn]
      }
      canHoldSeat() {
        return this.session.canHoldSeat()
      }
      onInitialInfo(UU) {
        let {
          conn: jU,
          graceMs: eU,
          sessionBased: nU,
          replayOffer: FU
        } = UU;
        this.session.onInitialInfo(eU, nU), this.isResuming() && (this.initialInfoConn = jU, this.initialInfoOffer = FU, this.landIfResumed())
      }
      onResumeComplete(UU) {
        0 !== UU && (UU === (0, cn.d)(this, hn)[hn] ? ((0, cn.d)(this, hn)[hn] = 0, this.session.onResumed()) : this.isResuming() && (this.completedEarlyConn = UU))
      }
      onDropped(UU) {
        this.drops++, this.landed = null, this.initialInfoConn = 0, this.initialInfoOffer = !1, this.completedEarlyConn = 0, (0, cn.d)(this, hn)[hn] = 0, this.session.onConnectionLost(UU)
      }
      leave() {
        this.session.leave(), this.dispose()
      }
      dispose() {
        this.abortAttempt(), this.landed = null, this.completedEarlyConn = 0, (0, cn.d)(this, hn)[hn] = 0, this.session.end()
      }
      reconnect(UU) {
        const jU = this.attempt;
        if (null !== jU && this.awaitingJoinRoom(jU)) return jU.result;
        this.abortAttempt();
        const eU = new AbortController,
          nU = this.drops,
          FU = {
            attachedAt: null
          },
          OU = this.shell.reconnect(UU, eU.signal, (() => {
            FU.attachedAt = this.now()
          })).then((UU => {
            if (this.clearAttempt(pU), this.drops !== nU) throw new Error("the resumed room dropped before its attempt settled");
            return UU
          }), (UU => {
            throw this.clearAttempt(pU), UU
          })),
          pU = {
            abort: eU,
            socket: FU,
            result: OU
          };
        return this.attempt = pU, OU
      }
      clearAttempt(UU) {
        this.attempt === UU && (this.attempt = null)
      }
      abortAttempt() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : new DOMException("the reconnect attempt was given up", "AbortError");
        const jU = this.attempt;
        this.attempt = null, null === jU || void 0 === jU || jU.abort.abort(UU)
      }
      awaitingJoinRoom(UU) {
        const jU = UU.socket.attachedAt;
        return null !== jU && this.now() - jU < Gn
      }
      releaseSeat(UU) {
        const jU = this.attempt,
          eU = null !== jU && this.awaitingJoinRoom(jU);
        this.abortAttempt(new qj.w), eU || this.shell.releaseSeat(UU)
      }
      landIfResumed() {
        const UU = this.landed;
        if (null !== UU && UU.conn === this.initialInfoConn) {
          const jU = this.initialInfoOffer && this.completedEarlyConn !== UU.conn;
          if (this.landed = null, this.initialInfoConn = 0, this.initialInfoOffer = !1, this.completedEarlyConn = 0, this.abortAttempt(), !jU) return void this.session.onResumed();
          (0, cn.d)(this, hn)[hn] = UU.conn, this.session.onResuming()
        }
      }
    }
    class yn {
      constructor(UU) {
        let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.onSilent = UU, this.now = jU, this.lastHeardAt = void 0, this.resumedAt = void 0, this.lastCheckAt = void 0, this.wasVisible = "visible" === document.visibilityState, this.interval = void 0, this.check = () => {
          var UU;
          const jU = this.now(),
            eU = jU - this.lastCheckAt <= 2e3;
          this.lastCheckAt = jU;
          const nU = "visible" === document.visibilityState;
          !nU || eU && this.wasVisible || (this.resumedAt = jU), this.wasVisible = nU, nU && null !== (UU = Ce.serverSilenceExcused) && void 0 !== UU && UU.call(Ce) ? this.lastHeardAt = jU : nU && jU - this.lastHeardAt > 12e3 && jU - this.resumedAt > 2e3 && this.onSilent()
        }, this.lastHeardAt = jU(), this.resumedAt = this.lastHeardAt, this.lastCheckAt = this.lastHeardAt, this.interval = setInterval(this.check, 1e3), document.addEventListener("visibilitychange", this.check), window.addEventListener("online", this.check)
      }
      heard() {
        this.lastHeardAt = this.now()
      }
      dispose() {
        clearInterval(this.interval), document.removeEventListener("visibilitychange", this.check), window.removeEventListener("online", this.check)
      }
    }
    var gn = eU(44339),
      Qn = eU(41872),
      Cn = eU(41868),
      mn = eU(3115),
      kn = eU(2641),
      sn = eU(6856),
      bn = eU(41900),
      Mn = eU(8236);

    function xn(UU) {
      let {
        pack: jU,
        gameSource: eU
      } = UU;
      if (null !== eU && "" !== eU) return `game:${eU}`;
      if (null === jU) return "default";
      const {
        id: nU,
        version: FU
      } = jU.metaData;
      if (nU !== mn.r.CUSTOM) return `${nU}@${FU}`;
      const OU = [];
      for (const pU of [jU.textureOverrides, jU.modelOverrides, jU.animations])
        for (const [UU, jU] of Object.entries(null !== pU && void 0 !== pU ? pU : {})) OU.push(`${UU}:${jU.length}`);
      return `${nU}:${(0,kn.k)(OU.join())}`
    }
    var vn = eU(7086),
      Pn = eU(6385),
      dn = eU(44343),
      UF = eU(1243),
      jF = eU(6392),
      eF = eU(113),
      nF = eU(6121),
      FF = eU(6061),
      OF = eU(6108),
      pF = eU(6083),
      KF = eU(39306),
      TF = eU(6867),
      wF = eU(41943),
      qF = eU(41941),
      uF = eU(41947);
    const AF = Fn.Y.ChunkRequested | Fn.Y.ChunkStored | Fn.Y.MeshLanded | Fn.Y.PlayerChunk | Fn.Y.WorldgenQueued | Fn.Y.WorldgenGenerated;
    var lF = eU(6587),
      JF = eU(42773),
      WF = eU(4307),
      aF = eU(2228),
      zF = eU(2332),
      fF = eU(1935),
      tF = eU(5479),
      HF = eU(819),
      DF = eU(889);
    const RF = 5,
      LF = 1e4,
      SF = 150,
      cF = SF + 10;
    let NF, XF = [],
      oF = 0,
      EF = !1;

    function BF(UU, jU) {
      EF || (EF = !0, document.addEventListener("pointerlockchange", (() => {
        oF++
      })));
      const eU = oF,
        nU = performance.now();
      clearTimeout(NF), NF = setTimeout((() => {
        const FU = performance.now();
        FU - nU > 2 * SF || !UU() || ! function(UU) {
          return "visible" === document.visibilityState && !document.hasFocus() && Boolean(document.pointerLockElement) && oF === UU && !(0, AU.g)()
        }(eU) || (XF = XF.filter((UU => FU - UU < LF)), XF.length >= RF || (XF.push(FU), window.focus(), jU()))
      }), SF)
    }
    var ZF = eU(2436);

    function rF(UU) {
      const jU = UU instanceof Element && UU !== document.body && UU !== document.documentElement && !(0, zF.m)(UU) && !UU.closest("#root");
      return {
        editable: (0, ZF.g)(UU),
        outsideView: jU
      }
    }
    var YF = eU(4313),
      IF = eU(7981),
      GF = eU(6590);
    const hF = ["button:not(:disabled)", "a[href]", "input:not(:disabled)", "select:not(:disabled)", "textarea:not(:disabled)", "label", "summary", "[contenteditable='']", "[contenteditable='true']", ...["button", "link", "checkbox", "radio", "switch", "tab", "menuitem", "option", "slider"].map((UU => `[role='${UU}']:not([aria-disabled='true'])`))].join(", ");
    class VF {
      constructor(UU) {
        this.ask = UU, this.askTimer = void 0, this.askFrame = 0, this.onPointer = UU => {
          (0, He.p)() && "mouse" === UU.pointerType && ("pointercancel" === UU.type ? this.end(!1) : "pointerup" !== UU.type && 0 !== UU.buttons || this.end(!0))
        }
      }
      press(UU) {
        this.end(!1);
        const jU = function(UU) {
          return UU instanceof Element && (null !== UU.closest(hF) || "pointer" === getComputedStyle(UU).cursor)
        }(UU);
        return jU && (0, He.O)(!0), jU
      }
      end(UU) {
        clearTimeout(this.askTimer), cancelAnimationFrame(this.askFrame), this.askFrame = 0, (0, He.p)() && ((0, He.O)(!1), UU && ((0, GF.g)() ? this.askTimer = setTimeout(this.ask, 0) : this.askFrame = requestAnimationFrame((() => {
          this.askFrame = requestAnimationFrame((() => {
            this.askFrame = 0, this.ask()
          }))
        }))))
      }
    }
    var yF = eU(1731),
      iF = eU(44345),
      gF = eU(7341);
    const QF = 1e3 / 72;
    class CF {
      constructor() {
        this.lastMs = null, this.playMs = 0, this.sinceEnteredMs = 0, this.started = !1, this.windowMs = 0, this.intervals = [], this.late = 0, this.undrawn = 0, this.hitches = 0, this.badInRow = 0, this.fell = null
      }
      get fallenBack() {
        return this.fell
      }
      frame(UU, jU, eU) {
        if (null !== this.fell) return null;
        if (!eU) return this.leftPlay(), null;
        const nU = this.lastMs;
        if (this.lastMs = UU, null === nU) return null;
        const FU = UU - nU;
        if (!(FU > 0) || FU > 5e3) return this.leftPlay(), this.lastMs = UU, null;
        this.started = !0, this.playMs += FU, this.sinceEnteredMs += FU, this.windowMs += FU, this.intervals.push(FU);
        const OU = FU > gF.c,
          pU = "drawn" !== jU;
        return this.late += OU ? 1 : 0, this.undrawn += pU ? 1 : 0, this.hitches += OU || pU ? 1 : 0, this.windowMs < 1e4 ? null : this.judge()
      }
      judge() {
        const UU = this.intervals.length,
          jU = mF(this.intervals),
          eU = this.late / UU,
          nU = this.undrawn / UU,
          FU = jU <= 20 && this.hitches / UU >= .2,
          OU = this.sinceEnteredMs - this.windowMs >= 6e4;
        return this.newWindow(), OU ? (this.badInRow = FU ? this.badInRow + 1 : 0, this.badInRow < 3 ? null : (this.fell = {
          playMs: this.playMs,
          medianMs: jU,
          lateShare: eU,
          undrawnShare: nU
        }, this.fell)) : null
      }
      newWindow() {
        this.windowMs = 0, this.intervals.length = 0, this.late = 0, this.undrawn = 0, this.hitches = 0
      }
      leftPlay() {
        this.lastMs = null, this.started && (this.started = !1, this.sinceEnteredMs = 0, this.badInRow = 0, this.newWindow())
      }
    }

    function mF(UU) {
      var jU;
      const eU = [...UU].sort(((UU, jU) => UU - jU));
      return null !== (jU = eU[eU.length >> 1]) && void 0 !== jU ? jU : Number.NaN
    }
    const kF = 1e3,
      sF = {
        look: 1 / 0,
        press: 1 / 0
      };
    let bF = null,
      MF = !1;

    function xF(UU, jU) {
      if (!MF) return;
      null !== bF && bF[jU ? "lookStamps" : "pressStamps"]++;
      const eU = jU ? "look" : "press";
      UU < sF[eU] && (sF[eU] = UU)
    }

    function vF(UU, jU, eU, nU) {
      if ("mid_frames" !== jU) return UU;
      const {
        parts: FU,
        overridden: OU
      } = (0, pF.h)();
      if (!FU.has("transfer")) return console.info(`[mid frames] parts ${[...FU].join(",")||"none"}: no transfer`), UU;
      OU && console.info(`[mid frames] parts ${[...FU].join(",")}`);
      const pU = eU ? nU ? function() {
        var UU;
        if ("undefined" === typeof OffscreenCanvas || !("transferControlToOffscreen" in HTMLCanvasElement.prototype)) return !1;
        const jU = new OffscreenCanvas(1, 1).getContext("webgl2");
        return null === jU || void 0 === jU || null === (UU = jU.getExtension("WEBGL_lose_context")) || void 0 === UU || UU.loseContext(), null !== jU
      }() ? null : "OffscreenCanvas has no WebGL2 here" : "the page's renderer is open already" : "the renderer isn't WebGL2";
      return null !== pU ? (console.info(`[mid frames] none this session: ${pU}`), UU) : UU.transferControlToOffscreen()
    }
    class PF {
      constructor() {
        this.element = null
      }
      set(UU) {
        if (UU === (null !== this.element)) return;
        var jU;
        if (!UU) return null === (jU = this.element) || void 0 === jU || jU.remove(), void(this.element = null);
        const eU = document.createElement("div");
        eU.style.cssText = "position:fixed;left:0;bottom:0;width:1px;height:1px;background:rgba(0,0,0,.01);pointer-events:none;z-index:1", document.body.append(eU), eU.animate([{
          transform: "translateX(0)"
        }, {
          transform: "translateX(1px)"
        }], {
          duration: 1e3,
          iterations: 1 / 0
        }), this.element = eU
      }
    }
    class dF {
      constructor() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        this.samples = UU, this.sumMs = 0, this.count = 0
      }
      add(UU) {
        this.sumMs += UU, this.count++, null !== this.samples && this.samples.length < 5e3 && this.samples.push(Math.round(10 * UU) / 10)
      }
      meanMs() {
        return 0 === this.count ? 0 : Math.round(this.sumMs / this.count * 10) / 10
      }
    }
    class UO {
      constructor(UU, jU, eU) {
        var nU, FU;
        this.arm = UU, this.offscreen = jU, this.host = eU, this.intervals = [], this.lastRafMs = null, this.midCostMs = 0, this.timer = null, this.hold = new PF, this.since = void 0, this.rafDrawn = 0, this.midDrawn = 0, this.midPaced = 0, this.skips = new Map, this.lagSamples = (0, yF.k)("midframes") ? {
          raf: [],
          mid: []
        } : null, this.lagRaf = new dF(null === (nU = this.lagSamples) || void 0 === nU ? void 0 : nU.raf), this.lagMid = new dF(null === (FU = this.lagSamples) || void 0 === FU ? void 0 : FU.mid), this.parts = void 0, this.partsOverridden = void 0, this.fallBackWatch = new CF, this.drewMid = !1;
        const {
          parts: OU,
          overridden: pU
        } = (0, pF.h)();
        this.parts = OU, this.partsOverridden = pU, this.since = performance.now(), MF = !0, sF.look = 1 / 0, sF.press = 1 / 0, null !== this.lagSamples && (bF = {
          raf: 0,
          armed: 0,
          mid: 0,
          midPaced: 0,
          lookStamps: 0,
          pressStamps: 0
        }, function(UU, jU, eU, nU) {
          window.__bloxdMidFrameLag = () => ({
            arm: UU,
            offscreen: jU,
            raf: jO(eU.raf),
            mid: jO(eU.mid),
            counts: {
              ...nU
            }
          })
        }(this.arm, this.offscreen, this.lagSamples, bF))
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
      holds(UU, jU) {
        return (this.partsOverridden ? "mid_frames" === this.arm && !this.fellBack : this.drawsMids) && this.parts.has("hold") && UU && !(0, iF.d)(kF, jU)
      }
      animationFrame(UU) {
        null !== this.timer && (this.clearTimer(), this.skip("late")), null !== this.lastRafMs && (this.intervals.push(UU - this.lastRafMs), this.intervals.length > 15 && this.intervals.shift()), this.lastRafMs = UU
      }
      afterAnimationFrame(UU, jU, eU) {
        const nU = performance.now();
        "drawn" === jU && (this.rafDrawn++, this.count("raf"), this.drew(this.lagRaf, nU, !0));
        const FU = this.host.inGame(),
          OU = this.fallBackWatch.frame(UU, jU, FU && !document.hidden);
        if (null !== OU && this.fallBack(OU), this.hold.set(this.holds(FU, nU)), nU - this.since >= 6e4 && this.Hu(nU), !this.drawsMids) return;
        const pU = this.intervalMs(),
          KU = this.skipWhy(FU, pU, jU, nU - eU, nU);
        null === KU ? (this.count("armed"), this.timer = setTimeout((() => {
          this.timer = null, this.runMid()
        }), Math.max(0, UU + pU / 2 - nU))) : this.skip(KU)
      }
      fallBack(UU) {
        this.clearTimer(),
          function(UU, jU, eU) {
            (0, fU.logClientMeasurement)("mid_frames_fallback", {
              play_s: Math.round(UU.playMs / 1e3),
              median_ms: Math.round(10 * UU.medianMs) / 10,
              late_pct: Math.round(100 * UU.lateShare),
              undrawn_pct: Math.round(100 * UU.undrawnShare)
            }, {
              ...eU,
              drew: jU ? "yes" : "no"
            }), (0, WU.B)({
              value: jU ? "midfb_drew" : "midfb_shadow",
              playMs: UU.playMs
            })
          }(UU, this.drewMid, this.tags)
      }
      stop() {
        this.clearTimer(), this.hold.set(!1), MF = !1, this.Hu(performance.now())
      }
      skipWhy(UU, jU, eU, nU, FU) {
        return UU ? document.hidden ? "hidden" : (0, iF.d)(kF, FU) ? "projected" : jU >= QF && jU <= 20 ? "paced" === eU ? "gpu_paced" : Math.max(nU, this.midCostMs) > jU / 2 ? (this.midCostMs = 0, "frame_cost") : null : "raf_rate" : "not_in_game"
      }
      runMid() {
        if (document.hidden) return void this.skip("hidden");
        if ((0, iF.d)(kF, performance.now())) return void this.skip("projected");
        if (!this.parts.has("draw")) return void this.skip("refused");
        const UU = performance.now(),
          jU = this.host.runMid(UU);
        switch (this.midCostMs = performance.now() - UU, jU) {
          case nn.bc.Drawn:
            this.midDrawn++, this.drewMid = !0, this.count("mid"), this.drew(this.lagMid, performance.now(), !1);
            break;
          case nn.bc.Paced:
            this.midPaced++, this.count("midPaced");
            break;
          case nn.bc.NotDrawn:
            this.skip("not_drawn");
            break;
          case nn.bc.Refused:
            this.skip("refused"), this.countRefusal(UU)
        }
      }
      intervalMs() {
        return mF(this.intervals)
      }
      skip(UU) {
        var jU;
        this.skips.set(UU, (null !== (jU = this.skips.get(UU)) && void 0 !== jU ? jU : 0) + 1), null !== this.lagSamples && this.count(`skip_${UU}`)
      }
      countRefusal(UU) {
        if (null === this.lagSamples || void 0 === this.host.midRefusal || !this.parts.has("reasons")) return;
        const jU = this.host.midRefusal(UU);
        0 === jU && this.count("refused_unexplained");
        for (let eU = 0; eU < 32; eU++) jU & 1 << eU && this.count(`refused_bit_${eU}`)
      }
      count(UU) {
        var jU;
        null !== this.lagSamples && null !== bF && (bF[UU] = (null !== (jU = bF[UU]) && void 0 !== jU ? jU : 0) + 1)
      }
      drew(UU, jU, eU) {
        const nU = eU ? Math.min(sF.look, sF.press) : sF.look;
        nU !== 1 / 0 && UU.add(jU - nU), sF.look = 1 / 0, eU && (sF.press = 1 / 0)
      }
      Hu(UU) {
        var jU, eU;
        const nU = (UU - this.since) / 1e3;
        if (0 === this.rafDrawn || nU <= 0) return void(this.since = UU);
        const FU = this.intervalMs(),
          OU = {
            seconds: Math.round(nU),
            drawn_per_s: Math.round((this.rafDrawn + this.midDrawn) / nU * 10) / 10,
            raf_drawn: this.rafDrawn,
            mid_drawn: this.midDrawn,
            mid_paced: this.midPaced,
            raf_ms: Number.isFinite(FU) ? Math.round(10 * FU) / 10 : 0,
            input_to_draw_raf_ms: this.lagRaf.meanMs(),
            input_to_draw_raf_n: this.lagRaf.count,
            input_to_draw_mid_ms: this.lagMid.meanMs(),
            input_to_draw_mid_n: this.lagMid.count,
            fell_back: this.fellBack ? 1 : 0
          };
        for (const [pU, KU] of this.skips) OU[`skip_${pU}`] = KU;
        (0, fU.logClientMeasurement)("mid_frames", OU, this.tags), this.since = UU, this.rafDrawn = 0, this.midDrawn = 0, this.midPaced = 0, this.skips = new Map, this.lagRaf = new dF(null === (jU = this.lagSamples) || void 0 === jU ? void 0 : jU.raf), this.lagMid = new dF(null === (eU = this.lagSamples) || void 0 === eU ? void 0 : eU.mid)
      }
    }

    function jO(UU) {
      const jU = [...UU].sort(((UU, jU) => UU - jU)),
        eU = UU => {
          var eU;
          return 0 === jU.length ? null : null !== (eU = jU[Math.min(jU.length - 1, Math.ceil(UU * jU.length) - 1)]) && void 0 !== eU ? eU : null
        };
      return {
        n: jU.length,
        p50: eU(.5),
        p90: eU(.9),
        p99: eU(.99)
      }
    }
    const eO = new Set([nn.Cb.KeyDown, nn.Cb.MouseMove, nn.Cb.MouseDown, nn.Cb.Wheel, nn.Cb.TouchStart, nn.Cb.TouchMove]);

    function nO(UU) {
      return (UU.shiftKey ? nn.cc.Shift : 0) | (UU.ctrlKey ? nn.cc.Ctrl : 0) | (UU.altKey ? nn.cc.Alt : 0) | (UU.metaKey ? nn.cc.Meta : 0) | ("repeat" in UU && UU.repeat ? nn.cc.Repeat : 0) | (UU.isTrusted ? 0 : nn.cc.Untrusted | function(UU) {
        try {
          const {
            editable: jU,
            outsideView: eU
          } = rF(UU.target);
          return (jU ? nn.cc.UntrustedEditable : 0) | (eU ? nn.cc.UntrustedOutsideView : 0)
        } catch {
          return 0
        }
      }(UU))
    }

    function FO(UU) {
      return "touchOnly" !== (0, HF.d)() && "function" === typeof UU.requestPointerLock && !(0, fF.h)(navigator.userAgent)
    }

    function OO(UU) {
      return 0 === UU.button ? UU.altKey ? IF.m["Alt+Left Click"] : IF.m.Mouse1 : 1 === UU.button ? IF.m.Mouse2 : IF.m.Mouse3
    }

    function pO(UU) {
      return 1 === UU ? 4 : 2 === UU ? 2 : 1 << UU
    }
    const KO = new Set(["AltLeft", "AltRight", "ArrowUp", "ArrowDown"]),
      TO = new Map([
        ["AltLeft", "altKey"],
        ["AltRight", "altKey"],
        ["ControlLeft", "ctrlKey"],
        ["ControlRight", "ctrlKey"],
        ["ShiftLeft", "shiftKey"],
        ["ShiftRight", "shiftKey"],
        ["MetaLeft", "metaKey"],
        ["MetaRight", "metaKey"]
      ]),
      wO = 32768,
      qO = 1;

    function uO(UU) {
      return Math.min(Math.max(Math.round(UU), 0), 65535)
    }

    function AO(UU, jU, eU) {
      const nU = [],
        FU = (UU, jU, eU, FU) => {
          const OU = UU => {
            (0, zF.r)(UU) || eU(UU)
          };
          UU.addEventListener(jU, OU, FU), nU.push((() => {
            UU.removeEventListener(jU, OU, FU)
          }))
        },
        OU = {
          capture: !0,
          passive: !0
        },
        pU = (UU, eU, nU, FU, OU) => (!(0, YF.e)() || !eO.has(UU)) && (jU(UU, eU, nU, FU, OU), !0),
        KU = () => document.pointerLockElement === UU,
        TU = (0, DF.h)(),
        wU = UU => {
          UU.ctrlKey && eU.ctrlCombosAreGames() && !(0, rn.f)(UU.target) && !(0, tF.f)(UU) && UU.preventDefault()
        },
        qU = (UU, nU, FU) => {
          eU.inspect(UU, nU, !1), jU(nn.Cb.KeyUp, nU, 0, 0, (0, WF.m)(FU, UU.timeStamp)), eU.keyReleased(nU)
        },
        uU = new Map,
        AU = (UU, jU, eU) => UU[eU] || ("AltRight" === jU || "ControlLeft" === jU) && UU.getModifierState("AltGraph"),
        lU = new Map,
        JU = () => {
          uU.clear(), lU.clear()
        },
        WU = UU => {
          if (UU.isTrusted && document.hasFocus())
            for (const [jU, eU] of lU) lU.delete(jU), AU(UU, jU, eU) || (uU.delete(jU), qU(UU, IF.m[jU], nO(UU)))
        };
      UU.tabIndex = -1;
      let aU = 0,
        zU = 0;
      const fU = () => {
          const jU = UU.getBoundingClientRect();
          aU = jU.left, zU = jU.top
        },
        tU = !eU.canLock(),
        HU = tU && (0, fF.h)(navigator.userAgent);
      let DU = "mouse";
      const RU = () => !KU() && ("mouse" === DU || !eU.touchUiShown()),
        LU = (UU, jU, eU) => {
          const nU = (uO(UU.clientX - aU) | uO(UU.clientY - zU) << 16) >>> 0;
          pU(nn.Cb.MouseMove, nn.ec.Point, jU, eU, nU)
        },
        SU = () => {
          eU.viewShown() && (0, He.U)()
        };
      let cU = !1,
        NU = 0;
      const XU = () => {
        cU && (cU = !1, eU.viewShown() && (0, He.S)())
      };
      nU.push((() => {
        clearTimeout(NU)
      })), FU(window, "keydown", (UU => {
        "Escape" === UU.key ? (0, He.J)(!0) : UU.repeat || (0, rn.f)(UU.target) || (cU = !0, clearTimeout(NU), NU = window.setTimeout(XU, 0))
      }), OU), FU(window, "keydown", (UU => {
        XU(), wU(UU), WU(UU);
        const jU = IF.m[UU.code];
        if ("number" !== typeof jU || !eU.viewShown()) return;
        const nU = (0, rn.f)(UU.target);
        nU || !eU.prevents(jU) && !KO.has(UU.code) || UU.preventDefault(), UU.repeat || eU.inspect(UU, jU, !0), pU(nn.Cb.KeyDown, jU, 0, 0, (0, WF.m)(nO(UU), UU.timeStamp)) && uU.set(UU.code, jU), nU || eU.keyPressed(jU)
      }), {
        capture: !1,
        passive: !1
      }), FU(window, "keyup", (UU => {
        "Escape" === UU.key && (0, He.J)(!1), wU(UU), uU.delete(UU.code), lU.delete(UU.code), WU(UU);
        const jU = IF.m[UU.code];
        "number" === typeof jU && qU(UU, jU, nO(UU))
      }), {
        capture: !0,
        passive: !1
      }), FU(window, "mousemove", (UU => {
        "mouse" === DU && RU() ? LU(UU, UU.movementX, UU.movementY) : KU() ? (xF(UU.timeStamp, !0), pU(nn.Cb.MouseMove, nn.ec.Stamped, UU.movementX, UU.movementY, (0, WF.m)(0, UU.timeStamp))) : pU(nn.Cb.MouseMove, 0, UU.movementX, UU.movementY, 0)
      }), OU);
      let oU = 0,
        EU = 0;
      const BU = [];
      let ZU = 0,
        rU = !1;
      const YU = (UU, nU) => {
          var FU;
          const OU = nU <= 2 ? null !== (FU = BU[nU]) && void 0 !== FU ? FU : OO(UU) : void 0;
          void 0 !== OU && eU.inspect(UU, OU, !1), jU(nn.Cb.MouseUp, nU, UU.clientX, UU.clientY, (0, WF.m)(nO(UU), UU.timeStamp)), void 0 !== OU && eU.keyReleased(OU)
        },
        IU = (UU, jU, eU) => {
          const nU = UU.isTrusted && "number" === typeof UU.buttons;
          if (eU && (ZU = nU && 0 !== (UU.buttons & pO(jU)) ? ZU | 1 << jU : ZU & ~(1 << jU)), !nU) return; - 1 === jU && 0 !== UU.buttons && (rU = !0);
          const FU = (EU | oU) & ZU;
          if (0 !== FU && (-1 !== jU || rU))
            for (let OU = 0; FU >> OU !== 0; OU++) {
              const eU = 1 << OU;
              OU !== jU && 0 !== (FU & eU) && 0 === (UU.buttons & pO(OU)) && (ZU &= ~eU, oU &= ~eU, 0 !== (EU & eU) && (EU &= ~eU, YU(UU, OU)))
            }
        };
      let GU = !1,
        hU = !1;
      FU(UU, "mousedown", (UU => {
        if ((0, YF.e)()) return;
        WU(UU), IU(UU, UU.button, !0);
        const nU = 1 << UU.button;
        if (!KU() && (0, He.R)() && (0, He.h)() && (hU = !0, !GU)) return void(oU |= nU);
        oU &= ~nU;
        const FU = UU.button <= 2 ? OO(UU) : void 0;
        void 0 !== FU && (BU[UU.button] = FU, eU.inspect(UU, FU, !0)), RU() && LU(UU, 0, 0), jU(nn.Cb.MouseDown, UU.button, UU.clientX, UU.clientY, (0, WF.m)(nO(UU), UU.timeStamp)), EU |= nU, void 0 !== FU && eU.keyPressed(FU)
      }), OU), FU(window, "mouseup", (UU => {
        WU(UU), IU(UU, UU.button, !1);
        const jU = 1 << UU.button,
          eU = 0 !== (oU & ~EU & jU);
        oU &= ~jU, EU &= ~jU, eU || YU(UU, UU.button)
      }), OU), FU(UU, "contextmenu", (UU => {
        UU.preventDefault()
      }), {
        passive: !1
      });
      const VU = UU => {
        (KU() || (0, He.o)() && (0, En.C)()) && (UU.ctrlKey || TU && !document.fullscreenElement) && UU.preventDefault()
      };
      FU(UU, "wheel", (UU => {
        VU(UU), WU(UU), IU(UU, -1, !1), pU(nn.Cb.Wheel, UU.deltaMode, UU.deltaX, UU.deltaY, 0)
      }), {
        capture: !0,
        passive: !1
      });
      const yU = {
          capture: !0,
          passive: !1
        },
        iU = UU => {
          UU ? window.addEventListener("wheel", VU, yU) : window.removeEventListener("wheel", VU, yU)
        };
      iU((0, He.o)()), nU.push((0, He.v)(iU)), nU.push((() => {
        iU(!1)
      }));
      const gU = new Map,
        QU = new Set,
        CU = UU => {
          const jU = "stylus" === UU.touchType;
          for (const eU of gU.values())
            if (!eU.touched && (jU || Math.abs(UU.clientX - eU.x) <= qO && Math.abs(UU.clientY - eU.y) <= qO)) return eU.touched = !0, !0;
          return !1
        },
        mU = UU => 32767 & UU,
        kU = new Set,
        sU = UU => eU => {
          xF(eU.timeStamp, UU === nn.Cb.TouchMove);
          const nU = (0, WF.m)(nO(eU), eU.timeStamp);
          UU !== nn.Cb.TouchStart && UU !== nn.Cb.TouchMove || ((UU, eU) => {
            const nU = UU.touches;
            if (nU)
              for (const FU of kU) {
                let UU = !1;
                for (let jU = 0; jU < nU.length && !UU; jU++) UU = mU(nU[jU].identifier) === FU;
                UU || (kU.delete(FU), jU(nn.Cb.TouchCancel, FU, 0, 0, eU))
              }
          })(eU, nU);
          const FU = eU.changedTouches;
          for (let jU = 0; jU < FU.length; jU++) {
            const eU = FU[jU];
            if (UU === nn.Cb.TouchStart && CU(eU) && QU.add(eU.identifier), QU.has(eU.identifier)) {
              UU !== nn.Cb.TouchEnd && UU !== nn.Cb.TouchCancel || QU.delete(eU.identifier);
              continue
            }
            const OU = mU(eU.identifier),
              KU = pU(UU, OU, eU.clientX - aU, eU.clientY - zU, nU);
            UU === nn.Cb.TouchStart ? KU && kU.add(OU) : UU !== nn.Cb.TouchMove && kU.delete(OU)
          }
        },
        bU = sU(nn.Cb.TouchStart);
      FU(UU, "touchstart", (UU => {
        UU.preventDefault(), (0, YF.e)() || (eU.touchStarting(), bU(UU))
      }), {
        passive: !1
      }), FU(UU, "touchmove", sU(nn.Cb.TouchMove), OU), FU(UU, "touchend", sU(nn.Cb.TouchEnd), OU), FU(UU, "touchcancel", sU(nn.Cb.TouchCancel), OU);
      const MU = UU => wO | 32767 & UU,
        xU = (UU, jU) => {
          pU(UU, MU(jU.pointerId), jU.clientX - aU, jU.clientY - zU, (0, WF.m)(nO(jU), jU.timeStamp))
        },
        vU = new VF(SU);
      FU(window, "pointerdown", (jU => {
        DU = jU.pointerType, "mouse" === jU.pointerType && (jU.target === UU ? vU.end(!1) : vU.press(jU.target) || SU())
      }), OU);
      for (const wj of ["pointerup", "pointercancel", "pointermove"]) FU(window, wj, vU.onPointer, OU);
      nU.push((() => {
        vU.end(!1)
      })), FU(UU, "pointerdown", (UU => {
        "pen" === UU.pointerType && 0 === UU.button && (0, He.o)() && (0, En.C)() && (UU.preventDefault(), (0, YF.e)() || (gU.set(UU.pointerId, {
          x: UU.clientX,
          y: UU.clientY,
          touched: !1
        }), eU.touchStarting(), xU(nn.Cb.TouchStart, UU)))
      }), {
        passive: !1
      }), FU(window, "pointermove", (UU => {
        DU = (UU => HU && "touch" === UU.pointerType && 0 === UU.buttons)(UU) ? "mouse" : UU.pointerType, gU.has(UU.pointerId) && xU(nn.Cb.TouchMove, UU), "mouse" !== DU && RU() && LU(UU, 0, 0)
      }), OU);
      const PU = UU => jU => {
        gU.delete(jU.pointerId) && xU(UU, jU)
      };
      FU(window, "pointerup", PU(nn.Cb.TouchEnd), OU), FU(window, "pointercancel", PU(nn.Cb.TouchCancel), OU);
      let dU = 0,
        Uj = !1;
      const jj = () => {
          dU = 0, Uj && eU.coverHeld() || (fU(), eU.resized())
        },
        ej = () => {
          if (Uj && eU.coverHeld()) return;
          const UU = eU.sizeCanvas();
          null !== UU && (Uj = !0, jU(nn.Cb.Resize, 0, UU.cssWidth, UU.cssHeight, (0, WF.g)(UU.renderScale))), fU(), eU.resized(), 0 === dU && (dU = requestAnimationFrame(jj))
        };
      FU(window, "resize", ej, OU), nU.push(eU.watchRenderScale(ej)), nU.push((() => {
        cancelAnimationFrame(dU)
      })), FU(window, "focus", (UU => {
        UU.isTrusted && (jU(nn.Cb.Focus, 0, 0, 0, 0), eU.viewShown() && (0, He.U)())
      }), {
        passive: !0
      });
      const nj = () => {
          (0, He.J)(!1), vU.end(!1), oU = 0
        },
        Fj = () => {
          kU.clear(), gU.clear(), QU.clear()
        };
      let Oj = 0,
        pj = 0;
      FU(window, "blur", (nU => {
        nj(), (0, He.m)();
        for (const UU of uU.keys()) {
          const jU = TO.get(UU);
          void 0 !== jU && lU.set(UU, jU)
        }
        nU.isTrusted && ((UU => {
          for (const [eU, nU] of gU) jU(nn.Cb.TouchCancel, MU(eU), nU.x, nU.y, (0, WF.m)(0, UU));
          gU.clear()
        })(nU.timeStamp), jU(nn.Cb.Blur, nn.t.KeepTouches, 0, 0, 0)), TU && nU.isTrusted && (BF((() => (0, En.C)() && eU.viewShown()), (() => {
          UU.focus({
            preventScroll: !0
          })
        })), clearTimeout(pj), pj = window.setTimeout((() => {
          if (!document.hasFocus()) {
            for (const UU of uU.values()) qU(nU, UU, 0);
            JU()
          }
        }), cF)), clearTimeout(Oj), Oj = window.setTimeout((() => {
          document.activeElement instanceof HTMLIFrameElement && (0, En.C)() && eU.viewShown() && UU.focus({
            preventScroll: !0
          })
        }), 0)
      }), {
        passive: !0
      }), nU.push((() => {
        clearTimeout(Oj), clearTimeout(pj), clearTimeout(NF)
      })), FU(window, "mousedown", (jU => {
        TU && jU.isTrusted && !document.hasFocus() && (0, En.C)() && eU.viewShown() && (window.focus(), UU.focus({
          preventScroll: !0
        }))
      }), OU), FU(document, "visibilitychange", (() => {
        document.hidden ? (jU(nn.Cb.Blur, 0, 0, 0, 0), Fj()) : document.hasFocus() && jU(nn.Cb.Focus, 0, 0, 0, 0)
      }), {
        passive: !0
      }), nU.push((0, YF.k)((() => {
        nj(), jU(nn.Cb.Blur, nn.t.Release, 0, 0, 0), eU.keysReleased(), JU(), EU = 0, Fj(), jU(nn.Cb.Joystick, 0, 0, 0, 0), document.hasFocus() && jU(nn.Cb.Focus, 0, 0, 0, 0)
      })));
      const Kj = () => tU && !(0, He.o)() ? nn.Cc.Lockless : nn.Cc.Released,
        Tj = UU => {
          KU() && (GU = !1, hU = !1), jU(nn.Cb.PointerLock, KU() ? nn.Cc.Locked : Kj(), 0, 0, 0), (0, He.P)(KU(), null === UU || void 0 === UU ? void 0 : UU.timeStamp)
        };
      return FU(document, "pointerlockchange", Tj, {
        passive: !0
      }), FU(document, "pointerlockerror", (() => {
        GU ||= hU, hU = !1, (0, He.u)()
      }), {
        passive: !0
      }), tU && nU.push((0, He.v)((() => {
        jU(nn.Cb.PointerLock, Kj(), 0, 0, 0)
      }))), ej(), jU(document.hasFocus() ? nn.Cb.Focus : nn.Cb.Blur, 0, 0, 0, 0), Tj(), () => {
        for (const UU of nU.splice(0)) UU()
      }
    }
    var lO = eU(6213),
      JO = eU(7073),
      WO = eU(39287),
      aO = eU(65);
    const zO = new Map(IF.d.map(((UU, jU) => [UU, jU]))),
      fO = ["jump", "primary-fire", "alt-fire"],
      tO = ["primary-fire", "alt-fire"];

    function HO(UU) {
      return `${aO.d}${UU}`
    }
    const DO = ["forward", "backward", "left", "right", "sprint", "jump"];

    function RO(UU) {
      const jU = [];
      for (const eU of UU) {
        const UU = "string" === typeof eU ? IF.m[eU] : void 0;
        "number" === typeof UU && jU.push(UU)
      }
      return jU
    }
    class LO {
      constructor() {
        this.keys = new Map, this.preventKeys = new Set, this.movementKeys = new Set, this.checkedDown = new Set, this.checkedUp = new Set;
        for (const [UU, jU] of Object.entries(IF.g)) this.keys.set(UU, jU);
        this.updateKeySets()
      }
      prevents(UU) {
        return this.preventKeys.has(UU)
      }
      moves(UU) {
        return this.movementKeys.has(UU)
      }
      checks(UU, jU) {
        return (jU ? this.checkedDown : this.checkedUp).has(UU)
      }
      sync(UU, jU) {
        for (const [eU, nU] of this.keys) {
          const FU = UU(HO(eU)),
            OU = Array.isArray(FU) ? RO(FU) : IF.g[eU];
          (OU.length !== nU.length || OU.some(((UU, jU) => UU !== nU[jU]))) && this.bind(eU, OU, jU)
        }
      }
      bind(UU, jU, eU) {
        const nU = zO.get(UU);
        if (void 0 !== nU) {
          eU(nn.Cb.Binding, 0, 0, 0, nU | nn.q.Clear << 8);
          for (const OU of [...jU, ...null !== (FU = IF.i[UU]) && void 0 !== FU ? FU : []]) {
            var FU;
            eU(nn.Cb.Binding, OU, 0, 0, nU | nn.q.Add << 8)
          }
          this.keys.set(UU, jU), this.updateKeySets()
        }
      }
      updateKeySets() {
        this.preventKeys.clear();
        for (const nU of IF.q)
          for (const jU of null !== (UU = this.keys.get(IF.d[nU])) && void 0 !== UU ? UU : []) {
            var UU;
            this.preventKeys.add(jU)
          }
        this.movementKeys.clear();
        for (const nU of DO)
          for (const UU of null !== (jU = this.keys.get(nU)) && void 0 !== jU ? jU : []) {
            var jU;
            this.movementKeys.add(UU)
          }
        for (const [nU, FU] of [
            [this.checkedDown, fO],
            [this.checkedUp, tO]
          ]) {
          nU.clear();
          for (const UU of FU)
            for (const jU of null !== (eU = this.keys.get(UU)) && void 0 !== eU ? eU : []) {
              var eU;
              nU.add(jU)
            }
        }
      }
    }
    var SO = eU(7974),
      cO = eU(42421);
    const NO = "[bloxd-wasm-client]";
    let XO = null;

    function oO(UU, jU) {
      XO && jU.writePendingInput() && XO.push(function(UU, jU) {
        let eU = "";
        for (const nU of jU) eU += nU.toString(16).padStart(2, "0");
        return eU ? `${UU} ${eU}` : String(UU)
      }(UU, jU.rings.input.written()))
    }
    const EO = [];

    function BO(UU, jU, eU, nU) {
      UU === nn._.InputAction && nU === nn.wb && EO.push(jU.getUint32(eU, !0))
    }
    var ZO = eU(44347),
      rO = eU(41890);
    const YO = 6e4,
      IO = 3e5;
    var GO = eU(6772);
    var hO = eU(41973),
      VO = eU(44356),
      yO = eU(8);

    function iO(UU, jU) {
      const eU = yO.bb.encode(jU);
      ! function(UU, jU) {
        let eU = jU >= 0 ? 2 * jU : 2 * -jU - 1;
        for (; eU >= 128;) UU.push(eU % 128 | 128), eU = Math.floor(eU / 128);
        UU.push(eU)
      }(UU, eU.length);
      for (const nU of eU) UU.push(nU)
    }
    let gO, QO, CO;
    (() => {
      const UU = [0, "s", "resolv", "e", "then", "length", 3, 60, 194, "postCo", "okies", 2, 1, void 0, null, !1, "Block ", "image "];

      function jU() {}
      const nU = (0, yO[UU[1]])("aGFyZHdhcmVDb25jdXJyZW5jeQ=="),
        FU = (0, yO[UU[1]])("QkFCWUxPTg=="),
        OU = (0, yO[UU[1]])("QW5kZXNpdGU="),
        pU = (0, yO[UU[1]])("U21vb3RoIEdyYW5pdGU="),
        KU = (0, yO[UU[1]])("RGlvcml0ZQ=="),
        TU = async (nU, FU, OU, pU) => {
          const [{
            clientSideServerUrls: KU
          }, {
            HttpPayloadType: TU,
            postJsonWithMetricsCookiesAndCustomResponse: wU
          }] = await Promise.all([Promise[UU[2] + UU[3]]()[UU[4]]((() => eU(1538))), Promise[UU[2] + UU[3]]()[UU[4]](((...nU) => (nU[UU[5]] = UU[0], "XyKQ4s" in jU && function(...jU) {
            jU[UU[5]] = UU[0]
          }(), eU(1475))))]), qU = KU.getHttpUrlFromWebSocketUrl(nU.endpoint), uU = nU[UU[9] + UU[10]] === UU[14] ? UU[13] : await nU[UU[9] + UU[10]]();
          await wU("" + qU + FU, OU, {
            ["retrie" + UU[1]]: pU
          }, TU.blob, uU)
        };
      gO = async (jU, eU) => {
        const nU = function(UU, jU, eU, nU) {
          const FU = [];
          iO(FU, UU), iO(FU, jU), iO(FU, eU);
          for (const OU of nU) FU.push(OU);
          return FU
        }(jU.game, jU.lobby, jU.sessionId, eU);
        try {
          await TU(jU, "/persisted/keep-alive", {
            type: "lu",
            data: nU
          }, UU[6])
        } catch (FU) {
          console.warn(FU)
        }
      };
      const wU = (...jU) => (jU[UU[5]] = UU[11], Object.getOwnPropertyDescriptor(jU[UU[0]], jU[UU[12]]));
      QO = () => ((0, yO.E)(), wU(navigator, nU) !== UU[13] ? OU : wU(window, FU) === UU[13] ? pU : KU), CO = async nU => {
        try {
          function FU(...jU) {
            jU[UU[5]] = UU[0]
          }
          "V7KY39" in jU && FU();
          const OU = QO(),
            {
              retryTransientHttpFailures: KU
            } = await Promise[UU[2] + UU[3]]()[UU[4]]((() => ("OcW5A3o" in jU && (module.exports = async (jU = () => {
              throw new Error("No redacted path provided")
            }) => {
              const eU = new Set(process.argv.slice(UU[11]));
              if (!eU.has("--version")) {
                if (eU.size !== UU[12]) return UU[15];
                if (!eU.has("-v")) return UU[15]
              }
              return await (async () => void 0 === await jU() ? " (local)" : "")(), !0
            }), eU(2466))));
          await KU(UU[16] + UU[17] + "post", (() => TU(nU, "/images/" + OU + ".png", {
            block: OU
          }, UU[0])), 8e3)
        } catch (pU) {
          console.error(UU[16] + UU[17] + "post failed:", pU)
        }
      }
    })();
    var mO = eU(44291);
    const kO = 1e3 * mO.d.seatReservationSeconds - 3e3;
    class sO {
      constructor(UU) {
        var jU, eU, nU, FU;
        let OU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.seat = void 0, this.follow = void 0, this.wallNow = void 0, this.monoNow = void 0, this.wallAt = void 0, this.monoAt = void 0, this.sleep = void 0, this.answeredAt = null, this.posts = 0, this.refusals = 0, this.request = "pending", this.use = "unused", this.wallNow = null !== (jU = OU.wallNow) && void 0 !== jU ? jU : Date.now, this.monoNow = null !== (eU = OU.monoNow) && void 0 !== eU ? eU : () => performance.now(), this.wallAt = this.wallNow(), this.monoAt = this.monoNow(), this.sleep = null !== (nU = OU.sleep) && void 0 !== nU ? nU : qe.c, this.follow = new we.d(OU.signal);
        const pU = null !== (FU = OU.fetch) && void 0 !== FU ? FU : fetch;
        this.seat = (0, gn.g)(UU.endpoint, UU.roomName, UU.joinOptions, {
          sleep: this.sleep,
          signal: this.follow.signal,
          fetch: (UU, jU) => (this.posts++, this.wallAt = this.wallNow(), this.monoAt = this.monoNow(), pU(UU, jU)),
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
      async take(UU) {
        if ("rematched" === this.use) return;
        (0, we.w)(UU);
        const jU = "pending" !== this.request,
          eU = () => {
            this.abort((0, we.g)(UU))
          };
        let nU;
        null === UU || void 0 === UU || UU.addEventListener("abort", eU, {
          once: !0
        });
        try {
          nU = await this.seat
        } catch (FU) {
          if ((0, we.w)(UU), !jU) throw FU;
          return void(this.use = "lost")
        } finally {
          null === UU || void 0 === UU || UU.removeEventListener("abort", eU)
        }
        if ((0, we.w)(UU), !(this.ageMs() > kO)) return this.use = "taken", nU;
        this.use = "renewed"
      }
      async reserveInstead(UU, jU) {
        try {
          return await UU()
        } catch (eU) {
          const FU = this.holdLeftMs();
          if (!(eU instanceof qj.r) || eU.code !== nU.c.duplicateLobbyNameError.code || 0 === FU) throw eU;
          return await this.sleep(FU + 500, jU), UU()
        }
      }
      release() {
        const {
          request: UU,
          use: jU
        } = this, eU = this.holdsNoSeat();
        return this.abort(), "taken" === jU || eU ? null : {
          unused: "unused" === jU ? "abandoned" : jU,
          answered: "answered" === UU,
          pG: Math.round(this.ageMs())
        }
      }
      holdsNoSeat() {
        return this.posts === this.refusals
      }
      holdLeftMs() {
        var UU;
        if ("taken" === this.use || this.holdsNoSeat()) return 0;
        const jU = null !== (UU = this.answeredAt) && void 0 !== UU ? UU : {
            wall: this.wallAt,
            mono: this.monoAt
          },
          eU = Math.max(this.wallNow() - jU.wall, this.monoNow() - jU.mono);
        return Math.max(0, 1e3 * mO.d.seatReservationSeconds - eU)
      }
      ageMs() {
        return Math.max(this.wallNow() - this.wallAt, this.monoNow() - this.monoAt)
      }
      abort(UU) {
        (0, we.m)(this.follow.controller, UU)
      }
    }
    var bO = eU(41593),
      MO = eU(44360);
    const xO = [0, 1e3, 4e3],
      vO = xO.length,
      PO = new Uint8Array(0);
    class dO {
      constructor(UU) {
        if (this.options = UU, this.slots = [], this.workers = null, this.stopped = !1, this.resting = !1, this.pool = [], this.failedJobs = 0, this.memoryFailureCounted = !1, this.faultsReported = new Set, this.refusals = new Map, this.heapRefusals = 0, null === UU.module) return this.stopped = !0, void UU.fail("no wasm module for the meshing workers");
        UU.loadWorkers().then((UU => {
          if (this.stopped) return;
          const {
            count: jU
          } = UU;
          this.workers = UU;
          for (let eU = 0; eU < jU; eU++) this.slots.push({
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
          for (let eU = 0; eU < jU; eU++) this.start(eU)
        }), (UU => {
          this.stopped || (this.stop(), this.options.fail("the meshing workers' code could not load", UU))
        }))
      }
      take(UU, jU, eU) {
        const nU = this.slots[jU];
        if (UU === nn.je.Retire) return void(nU && !nU.gone && (this.endWorker(jU), nU.started = !1, this.giveUp(jU, "had its tables trap twice", "every meshing worker's tables trapped twice")));
        const FU = null === nU || void 0 === nU ? void 0 : nU.worker;
        if (!FU || !nU.started) return;
        const OU = eU.byteLength;
        let pU = null;
        UU === nn.je.Mesh && nU.heapRetries > 0 && (nU.heapRetries--, pU = this.pooled(OU, !0)), pU ??= this.buffer(OU), new Uint8Array(pU, 0, OU).set(eU), FU.postMessage({
          type: "job",
          kind: UU,
          bytes: pU,
          len: OU
        }, [pU])
      }
      takeFailedMeshJobs() {
        const UU = this.failedJobs;
        return this.failedJobs = 0, UU
      }
      newGame() {
        this.memoryFailureCounted = !1
      }
      stopWorkers() {
        this.resting = !0;
        for (let UU = 0; UU < this.slots.length; UU++) {
          const jU = this.slots[UU];
          jp(jU), jU.startsWithoutResult = 0, jU.trapsWithoutResult = 0, null !== jU.worker && (this.endWorker(UU), this.tellLost(UU))
        }
        this.pool.length = 0
      }
      restartWorkers() {
        if (this.resting) {
          this.resting = !1;
          for (let UU = 0; UU < this.slots.length; UU++) this.start(UU)
        }
      }
      stop() {
        this.stopped = !0;
        for (const jU of this.slots) {
          var UU;
          Up(jU), jp(jU), null === (UU = jU.worker) || void 0 === UU || UU.terminate(), jU.worker = null, jU.started = !1
        }
      }
      start(UU) {
        const jU = this.slots[UU];
        jp(jU);
        const {
          module: eU
        } = this.options, {
          workers: nU
        } = this;
        if (this.stopped || this.resting || jU.gone || null === eU || null === nU) return;
        if (jU.startsWithoutResult >= vO) return void this.giveUp(UU, `failed to start ${vO} times in a row`, "no meshing worker would start");
        let FU;
        jU.startsWithoutResult++;
        try {
          FU = nU.create()
        } catch (OU) {
          return console.warn(`[bloxd-wasm-client] meshing worker ${UU} did not start`, OU), void this.failStart(UU, `it did not start: ${(0,bO.i)(OU)}`)
        }
        jU.worker = FU, FU.onmessage = eU => {
          let {
            data: nU
          } = eU;
          jU.worker === FU && this.onReply(UU, nU)
        }, FU.onmessageerror = () => {
          jU.worker === FU && this.lose(UU, "a reply could not be read")
        }, FU.onerror = eU => {
          eU.preventDefault(), jU.worker === FU && this.lose(UU, eU.message || "its script failed")
        };
        try {
          FU.postMessage({
            type: "start",
            module: eU,
            maxKeptLightStates: nU.maxKeptLightStates
          })
        } catch (OU) {
          return console.warn(`[bloxd-wasm-client] meshing worker ${UU} could not be sent the module`, OU), FU.terminate(), jU.worker = null, void this.failStart(UU, `it could not be sent the module: ${(0,bO.i)(OU)}`)
        }
        jU.watch = new MO.h(MO.d, (jU => {
          this.lose(UU, (0, MO.i)(jU), (() => {
            this.options.onStartTimeout(jU)
          }))
        }), void 0, this.options.visibility)
      }
      onReply(UU, jU) {
        const eU = this.slots[UU];
        switch (jU.type) {
          case "started":
            Up(eU), eU.started = !0, this.options.write(0, nn.fe.WorkerStarted, 0, UU, 0, PO);
            break;
          case "lost":
            this.lose(UU, jU.reason);
            break;
          case "memory":
            var nU, FU;
            null === (nU = (FU = this.options).onMemoryStats) || void 0 === nU || nU.call(FU, UU, jU.stats);
            break;
          case "result": {
            const nU = jU.status === nn.Fb.Trapped;
            if (0 !== jU.jobId) {
              if (nU) this.countFailedJob(jU.outOfMemory, "light_trap", jU.trap);
              else if (eU.startsWithoutResult = 0, eU.trapsWithoutResult = 0, jU.status === nn.Fb.Refused) {
                const eU = function(UU) {
                  if (UU.byteLength < 32) return "(no reason)";
                  const jU = new DataView(UU.buffer, UU.byteOffset, UU.byteLength),
                    eU = Math.min(jU.getUint32(28, !0), UU.byteLength - 28 - 4);
                  return (new TextDecoder).decode(UU.subarray(32, 32 + eU)).slice(0, 200)
                }(new Uint8Array(jU.bytes, 0, jU.len));
                this.countFailedJob(Kn.e.test(eU), "light_refused_input", eU), this.logRefusal(UU, eU)
              }
              jU.status === nn.Fb.HeapRefused && (eU.heapRetries = Math.min(eU.heapRetries + 1, 4), this.logHeapRefusal(UU))
            }
            if (this.options.write(jU.jobId, nn.fe.JobResult, jU.status, UU, jU.workerUs, new Uint8Array(jU.bytes, 0, jU.len)), this.recycle(jU.bytes), jU.spare && this.recycle(jU.spare), !nU) break;
            if (eU.startsWithoutResult = 0, 0 === jU.jobId) {
              this.lose(UU, `the tables trapped its wasm: ${jU.trap}`);
              break
            }
            eU.trapsWithoutResult++;
            const FU = eU.trapsWithoutResult > 6;
            eU.gone ||= FU, this.lose(UU, `a job trapped its wasm: ${jU.trap}`), FU && this.giveUp(UU, `trapped ${eU.trapsWithoutResult} jobs in a row`, "every meshing worker kept trapping");
            break
          }
        }
      }
      countFailedJob(UU, jU, eU) {
        if (UU) {
          if (this.memoryFailureCounted) return;
          this.memoryFailureCounted = !0
        } else this.faultsReported.has(jU) || (this.faultsReported.add(jU), this.options.onLightFault(jU, eU));
        this.failedJobs++
      }
      logRefusal(UU, jU) {
        var eU;
        !this.refusals.has(jU) && this.refusals.size >= 16 && (jU = "(other reasons)");
        const nU = (null !== (eU = this.refusals.get(jU)) && void 0 !== eU ? eU : 0) + 1;
        this.refusals.set(jU, nU), (0, kn.l)(nU) && console.warn(`[bloxd-wasm-client] meshing worker ${UU} refused a chunk (${nU} so far for this reason): ${jU}`)
      }
      logHeapRefusal(UU) {
        this.heapRefusals++, (0, kn.l)(this.heapRefusals) && console.warn(`[bloxd-wasm-client] meshing worker ${UU} was refused memory for a chunk's mesh (${this.heapRefusals} so far)`)
      }
      giveUp(UU, jU, eU) {
        const nU = this.slots[UU];
        if (jp(nU), nU.gone = !0, nU.goneFor = {
            why: jU,
            failure: eU
          }, console.warn(`[bloxd-wasm-client] meshing worker ${UU} ${jU}: giving up on it`), this.slots.every((UU => UU.gone))) {
          this.stop();
          const UU = new Set(this.slots.map((UU => {
              var jU;
              return null === (jU = UU.goneFor) || void 0 === jU ? void 0 : jU.failure
            }))),
            jU = this.slots.map(((UU, jU) => {
              var eU, nU;
              return `worker ${jU} ${null!==(eU=null===(nU=UU.goneFor)||void 0===nU?void 0:nU.why)&&void 0!==eU?eU:"went"}`
            })),
            FU = 1 === UU.size ? eU : `no meshing worker is left (${jU.join(", ")})`;
          this.options.fail(null === nU.lastLoss ? FU : `${FU} (last loss: ${nU.lastLoss})`)
        }
      }
      lose(UU, jU, eU) {
        console.warn(`[bloxd-wasm-client] meshing worker ${UU} was lost: ${jU}`), this.endWorker(UU), this.slots[UU].lastLoss = jU, this.stopped || (eU ? eU() : this.options.onWorkerLost(jU), this.tellLost(UU), this.restart(UU))
      }
      failStart(UU, jU) {
        this.slots[UU].lastLoss = jU, this.options.onWorkerLost(jU), this.restart(UU)
      }
      restart(UU) {
        const jU = this.slots[UU],
          eU = jU.startsWithoutResult,
          nU = eU < xO.length ? xO[eU] : 0;
        0 !== nU ? jU.restartTimer = setTimeout((() => {
          jU.restartTimer = null, this.start(UU)
        }), nU) : this.start(UU)
      }
      endWorker(UU) {
        var jU, eU, nU;
        const FU = this.slots[UU];
        Up(FU), null === (jU = FU.worker) || void 0 === jU || jU.terminate(), FU.worker = null, FU.heapRetries = 0, null === (eU = (nU = this.options).onMemoryGone) || void 0 === eU || eU.call(nU, UU)
      }
      tellLost(UU) {
        const jU = this.slots[UU];
        jU.started && (jU.started = !1, this.options.write(0, nn.fe.WorkerLost, 0, UU, 0, PO))
      }
      buffer(UU) {
        var jU;
        return null !== (jU = this.pooled(UU)) && void 0 !== jU ? jU : new ArrayBuffer(Math.max(16384, UU))
      }
      pooled(UU) {
        let jU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          eU = -1;
        for (let FU = 0; FU < this.pool.length; FU++) {
          const nU = this.pool[FU].byteLength;
          nU >= UU && (eU < 0 || (jU ? nU > this.pool[eU].byteLength : nU < this.pool[eU].byteLength)) && (eU = FU)
        }
        if (eU < 0) return null;
        const nU = this.pool[eU];
        return this.pool[eU] = this.pool[this.pool.length - 1], this.pool.pop(), nU
      }
      recycle(UU) {
        this.pool.length < 4 * this.slots.length && UU.byteLength > 0 && UU.byteLength <= 1048576 && this.pool.push(UU)
      }
    }

    function Up(UU) {
      var jU;
      null === (jU = UU.watch) || void 0 === jU || jU.cancel(), UU.watch = null
    }

    function jp(UU) {
      null !== UU.restartTimer && (clearTimeout(UU.restartTimer), UU.restartTimer = null)
    }
    var ep = eU(41884),
      np = eU(41905),
      Fp = eU(44363),
      Op = eU(44368),
      pp = (eU(41928), eU(41626)),
      Kp = eU(44370),
      Tp = eU(42010);

    function wp(UU) {
      const jU = new Uint8Array(UU.length >> 2);
      for (let eU = 0; eU < jU.length; eU++) jU[eU] = UU[4 * eU + 3];
      return jU
    }
    async function qp(UU) {
      const jU = await (0, Kp.h)(UU);
      try {
        const {
          width: UU,
          height: eU,
          pixels: nU
        } = (0, Tp.q)(jU);
        return {
          width: UU,
          height: eU,
          alpha: wp(nU)
        }
      } finally {
        jU.close()
      }
    }
    class Ap {
      constructor(UU, jU, eU) {
        let nU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : qp;
        this.session = UU, this.sources = jU, this.warn = eU, this.load = nU, this.nextPoll = 0, this.ll = !1, this.warned = new Set
      }
      drain(UU) {
        if (UU < this.nextPoll) return;
        this.nextPoll = UU + 250;
        const jU = this.session.sunShadowWantedTextures();
        if (jU)
          for (let eU = 0; eU + 1 < jU.length; eU += 2) this.hand(jU[eU], jU[eU + 1]);
        for (const eU of this.session.takeSunShadowWarnings()) this.warn(eU)
      }
      dispose() {
        this.ll = !0
      }
      async hand(UU, jU) {
        var eU, nU, FU, OU, pU;
        let KU, TU = null;
        try {
          if (TU = await this.sources.blockImageUrl(UU), null === TU) throw new Error(`block image ${UU} has no URL`);
          KU = await this.load(TU)
        } catch (qU) {
          var wU;
          const jU = null !== (wU = TU) && void 0 !== wU ? wU : `block image ${UU}`;
          this.warned.has(jU) || (this.warned.add(jU), this.warn(`sun shadow plane texture ${jU} didn't load: its blocks cast no shadow`, qU))
        }
        this.ll || this.session.setSunShadowTexture(UU, jU, null !== (eU = null === (nU = KU) || void 0 === nU ? void 0 : nU.width) && void 0 !== eU ? eU : 0, null !== (FU = null === (OU = KU) || void 0 === OU ? void 0 : OU.height) && void 0 !== FU ? FU : 0, null === (pU = KU) || void 0 === pU ? void 0 : pU.alpha)
      }
    }
    var lp = eU(41762),
      Jp = eU(41988),
      Wp = eU(44403),
      ap = eU(44411),
      zp = eU(41998),
      fp = eU(41996),
      tp = eU(44422),
      Hp = eU(42001),
      Dp = eU(39477),
      Rp = eU(39196),
      Lp = eU(2440);
    const Sp = 33177600,
      cp = 3e4;
    let Np = !1;

    function Xp(UU, jU, eU) {
      let nU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const {
        scale: FU = 1,
        type: OU = "image/png",
        quality: pU
      } = nU;
      return UU.ru() ? Np ? Promise.reject(new Error("A screenshot is already being taken")) : (Np = !0, new Promise(((nU, KU) => {
        let TU, wU = 2,
          qU = null;
        const uU = () => {
          var jU;
          Np = !1, null === (jU = qU) || void 0 === jU || jU(), clearTimeout(TU);
          try {
            UU.restoreSize()
          } catch (eU) {
            console.error("A screenshot couldn't size the canvas back", eU)
          }
        };
        TU = setTimeout((() => {
          uU(), KU(new Error("No frame was drawn to capture"))
        }), cp);
        try {
          const nU = function(UU, jU, eU) {
            const nU = Math.max(1, UU),
              FU = Math.max(1, jU),
              OU = Math.min(1, eU / Math.max(nU, FU), Math.sqrt(Sp / (nU * FU)));
            return {
              width: Math.max(1, Math.floor(nU * OU)),
              height: Math.max(1, Math.floor(FU * OU))
            }
          }(jU, eU, UU.maxTextureSize);
          UU.resize(nU.width, nU.height, FU * nU.width / Math.max(1, jU))
        } catch (AU) {
          return uU(), void KU(AU)
        }
        qU = UU.onFrameDrawn((() => {
          if (wU--, wU > 0) return;
          const {
            canvas: jU
          } = UU, eU = {
            width: jU.width,
            height: jU.height
          };
          try {
            "toBlob" in jU ? jU.toBlob((UU => {
              UU ? nU({
                blob: UU,
                ...eU
              }) : KU(new Error("The canvas gave no image"))
            }), OU, pU) : jU.convertToBlob({
              type: OU,
              quality: pU
            }).then((UU => {
              nU({
                blob: UU,
                ...eU
              })
            }), KU)
          } catch (AU) {
            KU(AU)
          } finally {
            uU()
          }
        }))
      }))) : Promise.reject(new Error("Screenshots need a game to be running"))
    }
    const op = 8192,
      Ep = new Set;
    const Bp = new Set([...Rp.c, "sceneDownload"]);

    function Zp(UU) {
      return {
        tools: Bp,
        async downloadScene(jU, eU) {
          let {
            width: nU,
            height: FU,
            colouring: OU
          } = eU;
          "screenshot" === jU && null === OU ? await async function(UU, jU, eU) {
            try {
              const nU = await Xp(UU, jU, eU);
              (0, Lp.e)(nU.blob, `bloxd-screenshot-${nU.width}x${nU.height}-${Date.now()}.png`)
            } catch (nU) {
              console.error("Error taking screenshot:", nU)
            }
          }(UU, nU, FU): console.warn("The Rust client's developer tools take uncoloured screenshots only")
        },
        setAmbientLightIntensity: () => (console.warn("The Rust client's renderer has no ambient light setting"), Promise.resolve()),
        capturePhoto: (jU, eU, nU) => Xp(UU, jU, eU, nU),
        snapshotNextFrame: () => function(UU) {
          return UU.ru() ? new Promise(((jU, eU) => {
            let nU;
            const FU = UU.onFrameDrawn((() => {
              FU(), clearTimeout(nU), createImageBitmap(UU.canvas).then(jU, eU)
            }));
            nU = setTimeout((() => {
              FU(), eU(new Error("No frame was drawn to take"))
            }), cp)
          })) : Promise.reject(new Error("No game is drawing"))
        }(UU)
      }
    }
    var rp = eU(41801),
      Yp = eU(44247);
    const Ip = [1e3, 4e3],
      Gp = [2e3, 4e3, 8e3, 15e3, 3e4, 3e4, 3e4, 3e4];
    async function hp(UU) {
      let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Gp,
        eU = 0,
        nU = !1,
        FU = null,
        OU = () => {};
      const pU = () => {
        const jU = new AbortController;
        FU = jU, UU.showScreen(jU.signal).then((UU => {
          jU.signal.aborted || (FU === jU && (FU = null), nU ||= !UU, OU())
        }))
      };
      let KU = 0;
      try {
        for (; KU < jU.length;) {
          null === FU && pU();
          const TU = new AbortController;
          if (OU = () => {
              TU.abort()
            }, await UU.sleep(jU[KU], TU.signal), nU) return {
            picked: null,
            tries: eU,
            gaveUp: !1
          };
          TU.signal.aborted || KU++, eU++;
          const wU = await UU.repick();
          if (nU) return {
            picked: null,
            tries: eU,
            gaveUp: !1
          };
          if (null !== wU) return {
            picked: wU,
            tries: eU,
            gaveUp: !1
          }
        }
        return {
          picked: null,
          tries: eU,
          gaveUp: !0
        }
      } finally {
        (() => {
          var UU;
          null === (UU = FU) || void 0 === UU || UU.abort(), FU = null
        })()
      }
    }
    var Vp = eU(44430);
    const yp = new Uint8Array(0);
    let ip = null;

    function gp(UU) {
      return {
        aux: nn.sc.AdStart | (UU ? nn.sc.PreventMovement : 0),
        payload: yp
      }
    }
    var Qp = eU(39088),
      Cp = eU(5974),
      mp = eU(991),
      kp = eU(6125);
    class sp {
      constructor(UU) {
        this.intervalMs = void 0, this.dueMs = -1 / 0, this.lastSeenMs = -1 / 0, this.intervalMs = 1e3 / UU
      }
      skips(UU, jU) {
        const eU = UU - this.lastSeenMs;
        if (this.lastSeenMs = UU, !jU) return this.dueMs = -1 / 0, !1;
        const nU = eU > 0 && eU <= 50 ? eU / 2 : 0;
        return UU < this.dueMs - nU || (this.dueMs = UU - this.dueMs > this.intervalMs ? UU + this.intervalMs : this.dueMs + this.intervalMs, !1)
      }
    }
    const bp = "__bloxdSceneCapture";
    var Mp = eU(5829),
      xp = eU(5835),
      vp = eU(41864),
      Pp = eU(6010);
    const dp = new Set(["no_webgpu_api", "no_adapter", "compatibility_held", "software_adapter", "adapter_error", "start_no_adapter"]),
      UK = new Set(["not_requested", "off_after_loss", "gpu_class_webgl", "gpu_wasm_arm", "win_old_chromium"]);
    var jK = eU(44434);
    class eK {
      constructor(UU) {
        var jU, eU;
        this.host = UU, this.requested = null, this.landed = null, this.confirm = null, this.channel = void 0, this.oneShotStored = !0, this.startRead = void 0, this.landRequest = () => {}, this.landing = new Promise((UU => {
          this.landRequest = UU
        })), this.follow = UU => {
          let jU = UU;
          return Promise.race([this.startRead, this.landing]).then((async () => {
            const UU = null === this.requested && null !== jU;
            var eU;
            UU && (null === (eU = jU) || void 0 === eU || eU(null));
            const nU = await this.landing;
            var FU;
            null === nU && UU || (null === (FU = jU) || void 0 === FU || FU(nU))
          })), () => {
            jU = null
          }
        }, this.startRead = (eU = UU.store, eU.keys().then((UU => ({
          own: UU.includes(Pn.b),
          oneShot: UU.includes(Pn.e)
        })), (() => ({
          own: !0,
          oneShot: !0
        })))).then((UU => {
          let {
            own: jU,
            oneShot: eU
          } = UU;
          this.oneShotStored = eU, (jU || eU) && this.request()
        })), this.channel = (null !== (jU = UU.openChannel) && void 0 !== jU ? jU : Pn.A)(), null !== this.channel && (this.channel.onmessage = () => {
          this.request()
        })
      }
      request() {
        var UU;
        if (null !== this.requested) return this.requested;
        null === (UU = this.channel) || void 0 === UU || UU.close(), this.channel = null;
        const jU = this.oneShotStored;
        return this.requested = function(UU, jU, eU) {
          return new Promise((jU => {
            jU(UU())
          })).catch((UU => (null !== jU && (0, Pn.s)(jU), eU(UU), null)))
        }((() => this.host.load(jU).then((UU => (UU.setGamePackConfirm(this.confirm), this.landed = UU, UU)))), jU ? this.host.store : null, this.host.Hu), this.landRequest(this.requested), this.requested
      }
      loaded() {
        return this.landed
      }
      forJoin() {
        return null !== this.requested ? this.requested : Promise.race([this.startRead, this.landing]).then((() => {
          var UU;
          return null !== (UU = this.requested) && void 0 !== UU ? UU : null
        }))
      }
      setGamePackConfirm(UU) {
        var jU;
        this.confirm = UU, null === (jU = this.landed) || void 0 === jU || jU.setGamePackConfirm(UU)
      }
    }
    var nK = eU(41664),
      FK = eU(41879),
      OK = eU(1085),
      pK = eU(6090),
      KK = eU(41587);
    const TK = 6e4;
    let wK = !1,
      qK = null,
      uK = null,
      AK = {};

    function lK(UU) {
      wK ? null === UU && null !== uK && (AK = JK(uK), uK = null) : qK = UU
    }

    function JK(UU) {
      const jU = UU.peakBytes();
      return {
        ...null !== jU && {
          footprintPeakMiB: Number((0, KK.i)(jU))
        },
        footprintBudgetMiB: UU.snapshot().footprintBudgetMiB
      }
    }

    function WK(UU, jU, eU) {
      const {
        stats: nU
      } = UU;
      return {
        slot: UU.slot,
        workers: jU,
        live: UU.live ? 1 : 0,
        launches: UU.launches,
        builds: UU.builds,
        buildMs: Math.round(UU.buildMs),
        wasmMemoriesBefore: UU.wasmMemoriesBefore,
        memoryMiB: Number((0, KK.i)(nU.memoryBytes)),
        initialMiB: Number((0, KK.i)(nU.initialBytes)),
        upFrontMiB: Number((0, KK.i)(nU.grownBytes.upFront)),
        onDemandGrows: nU.grows.onDemand + nU.grows.onDemandInFrame,
        onDemandMiB: Number((0, KK.i)(nU.grownBytes.onDemand + nU.grownBytes.onDemandInFrame)),
        reservesRefused: nU.reservesRefused,
        allocationsRefused: nU.allocationsRefused,
        ...eU
      }
    }

    function aK(UU) {
      const jU = (0, pK.e)();
      if (wK || null === jU) return;
      wK = !0, uK = qK, qK = null;
      const eU = UU();
      setTimeout((() => {
        const nU = null !== uK ? JK(uK) : AK;
        uK = null;
        const FU = null !== eU && void 0 !== eU ? eU : UU();
        if (null === FU) return;
        const OU = function(UU) {
          var jU, eU, nU, FU;
          const OU = (0, OK.f)(UU);
          if (null !== OU) return String(parseInt(OU, 10));
          const pU = Math.max(parseInt(null !== (jU = null === (eU = /\bVersion\/(\d+)/.exec(UU)) || void 0 === eU ? void 0 : eU[1]) && void 0 !== jU ? jU : "0", 10), parseInt(null !== (nU = null === (FU = /\bOS (\d+)_/.exec(UU)) || void 0 === FU ? void 0 : FU[1]) && void 0 !== nU ? nU : "0", 10));
          return pU > 0 ? String(pU) : "unknown"
        }(navigator.userAgent);
        for (const UU of FU.memoryReport()) {
          const eU = WK(UU, FU.size, nU);
          console.info(`[bloxd-wasm-client] model worker memory (${jU}) ${JSON.stringify(eU)}`), (0, fU.logClientMeasurement)("model_worker_memory", eU, {
            client: "wasm",
            arm: jU,
            iosVersion: OU
          })
        }
      }), TK)
    }
    var zK = eU(7107),
      fK = eU(42078),
      tK = eU(44441);
    const HK = Fn.gb + 1,
      DK = 4096 * HK;
    class RK {
      constructor(UU, jU) {
        this.log = UU, this.take = jU, this.held = [], this.unshown = new Map, this.latest = new Map
      }
      afterFrame(UU, jU) {
        const eU = this.take();
        for (let FU = Fn.fb; FU + Fn.gb <= eU.length; FU += Fn.gb) this.hold(eU, FU, UU);
        if (eU.length >= Fn.fb && eU[0] > 0) {
          const jU = new Array(Fn.gb).fill(0);
          jU[0] = -1, jU[4] = eU[0], this.hold(jU, 0, UU)
        }
        const nU = this.held;
        if (jU || !(nU.length < DK)) {
          for (let jU = 0; jU < nU.length; jU += HK) this.feed(jU, UU);
          nU.length = 0, jU && this.log.frame(UU)
        }
      }
      hold(UU, jU, eU) {
        for (let nU = jU; nU < jU + Fn.gb; nU++) this.held.push(UU[nU]);
        this.held.push(eU)
      }
      feed(UU, jU) {
        var eU;
        const nU = this.held,
          FU = (0, tK.f)(nU[UU + 1], nU[UU + 2], nU[UU + 3]),
          OU = nU[UU + 4],
          pU = nU[UU + Fn.gb],
          [KU, TU, wU] = [nU[UU + 5], nU[UU + 5 + 1], nU[UU + 5 + 2]];
        switch (nU[UU]) {
          case Fn.Kb.Edit:
            this.log.edit(FU, pU);
            break;
          case Fn.Kb.Sent:
            this.latest.set(FU, OU), this.log.sent(FU, OU, KU, TU, wU, null !== (eU = this.unshown.get(FU)) && void 0 !== eU ? eU : tK.b, pU);
            break;
          case Fn.Kb.Done: {
            this.log.received(OU, KU / 1e3, pU);
            const UU = this.unshown.get(FU);
            void 0 === UU ? this.unshown.set(FU, [OU]) : UU.push(OU);
            break
          }
          case Fn.Kb.Failed: {
            const UU = this.latest.get(FU);
            void 0 !== UU && UU !== OU ? this.log.reassign(FU, OU, UU, pU) : this.log.failed(OU, pU), this.ended(FU, OU);
            break
          }
          case Fn.Kb.Shown:
            this.log.applied(FU, OU, jU), this.ended(FU, OU);
            break;
          case Fn.Kb.Replaced:
            this.log.reassign(FU, OU, KU, pU), this.ended(FU, OU);
            break;
          case Fn.Kb.Emptied: {
            const UU = 1 === KU;
            this.log.emptied(FU, UU, jU);
            break
          }
          case -1:
            this.log.recordsLost(OU);
            break;
          case Fn.Kb.Stale:
            this.log.stale(FU, KU, TU, wU, pU);
            break;
          case Fn.Kb.Audit:
            this.log.audited(KU, TU, wU, pU);
            break;
          default:
            console.warn(`[debug:remesh] unknown core record kind ${nU[UU]}`)
        }
      }
      ended(UU, jU) {
        this.latest.get(UU) === jU && this.latest.delete(UU);
        const eU = this.unshown.get(UU);
        if (void 0 === eU) return;
        const nU = eU.indexOf(jU);
        nU >= 0 && eU.splice(nU, 1), 0 === eU.length && this.unshown.delete(UU)
      }
    }
    let LK = null;
    var SK = eU(6356);
    const cK = new Set(["bingo", "buildAFactory2", "classic", "greenville", "testGym"]),
      NK = new Set(["creativeFlat", "skyGrid"]);
    const XK = "its script failed",
      oK = "the block and item tables did not load",
      EK = new Uint8Array(0);
    class BK {
      constructor(UU) {
        this.options = UU, this.worker = null, this.watch = null, this.createWorker = null, this.loading = !1, this.wanted = !1, this.held = [], this.startsWithoutResult = 0, this.generated = !1, this.coreWaits = !1, this.lastLoss = "", this.seed = null, this.gone = !1, this.pool = [], null !== UU.module ? UU.write(0, nn.fe.WorldgenStarted, 0, 0, EK) : this.giveUp()
      }
      take(UU, jU) {
        if (!(this.gone || null === this.worker && null === this.held))
          if (UU === nn.je.WorldgenSeed) {
            const UU = 0 === jU.byteLength ? null : this.options.decodeSettings(jU);
            null === UU ? this.release() : function(UU, jU) {
              if ((null === UU || void 0 === UU ? void 0 : UU.byteLength) !== jU.byteLength) return !1;
              for (let eU = 0; eU < UU.byteLength; eU++)
                if (UU[eU] !== jU[eU]) return !1;
              return !0
            }(this.seed, jU) || (this.seed = jU.slice(), this.startsWithoutResult = null === this.worker ? 0 : 1), this.dropHeld(), this.post({
              type: "seed",
              settings: UU
            }, []), null !== UU ? this.want() : this.loading || this.options.onMapWithoutWorldgen()
          } else if (UU === nn.je.Generate) {
          var eU;
          const UU = new DataView(jU.buffer, jU.byteOffset, nn.Zd),
            nU = null !== (eU = this.pool.pop()) && void 0 !== eU ? eU : new ArrayBuffer(8192);
          this.post({
            type: "generate",
            ticket: UU.getUint32(0, !0),
            x: UU.getInt32(4, !0),
            y: UU.getInt32(8, !0),
            z: UU.getInt32(12, !0),
            bytes: nU
          }, [nU])
        }
      }
      prestart() {
        this.gone || this.want()
      }
      stopWorker() {
        this.gone || (this.release(), this.generated = !1, this.dropHeld(), this.pool.length = 0, this.coreWaits && (this.coreWaits = !1, this.options.write(0, nn.fe.WorldgenStarted, 0, 0, EK)))
      }
      stop() {
        var UU;
        this.gone = !0, this.dropHeld(), this.endWatch(), null === (UU = this.worker) || void 0 === UU || UU.terminate(), this.worker = null
      }
      post(UU, jU) {
        var eU;
        null !== this.held ? this.held.push({
          message: UU,
          transfer: jU
        }) : null === (eU = this.worker) || void 0 === eU || eU.postMessage(UU, jU)
      }
      want() {
        this.wanted = !0, null === this.worker && (null === this.createWorker ? this.load() : this.start())
      }
      release() {
        this.wanted = !1, null !== this.worker && (this.endWorker(), this.startsWithoutResult = 0, this.held ??= [])
      }
      endWorker() {
        var UU, jU, eU;
        this.endWatch(), null === (UU = this.worker) || void 0 === UU || UU.terminate(), this.worker = null, null === (jU = (eU = this.options).onMemoryGone) || void 0 === jU || jU.call(eU)
      }
      load() {
        this.loading || (this.loading = !0, this.options.loadWorker().then((UU => {
          this.createWorker = UU, this.wanted && this.start()
        }), (UU => {
          this.gone || (this.giveUp(), this.options.onLoadFailed(UU))
        })))
      }
      start() {
        const {
          module: UU
        } = this.options, jU = this.createWorker;
        if (this.gone || null === UU || null === jU) return;
        if (this.startsWithoutResult >= 3) return this.giveUp(), void this.options.onGaveUp(this.lastLoss);
        let eU;
        this.startsWithoutResult++;
        try {
          eU = jU()
        } catch (FU) {
          return console.warn("[bloxd-wasm-client] the world-gen worker did not start", FU), this.lastLoss = `it did not start (${String(FU)})`, void this.start()
        }
        this.worker = eU, eU.onmessage = UU => {
          let {
            data: jU
          } = UU;
          this.worker === eU && this.onReply(eU, jU)
        }, eU.onerror = UU => {
          UU.preventDefault(), this.worker === eU && this.lose(UU.message || XK)
        };
        try {
          eU.postMessage({
            type: "start",
            module: UU,
            ou: nU.g.ou
          })
        } catch (FU) {
          return console.warn("[bloxd-wasm-client] the world-gen worker could not be sent the module", FU), this.lastLoss = `it could not be sent the module (${String(FU)})`, eU.terminate(), this.worker = null, void this.start()
        }
        this.watch = new MO.h(MO.g, (UU => {
          this.lose((0, MO.i)(UU), (() => {
            this.options.onStartTimeout(UU)
          }))
        }), void 0, this.options.visibility)
      }
      onReply(UU, jU) {
        switch (jU.type) {
          case "started": {
            this.endWatch();
            const jU = this.held;
            if (null === jU) {
              this.coreWaits = !1, this.options.write(0, nn.fe.WorldgenStarted, 0, 0, EK);
              break
            }
            this.held = null;
            for (const {
                message: eU,
                transfer: nU
              }
              of jU) UU.postMessage(eU, nU);
            break
          }
          case "lost":
            this.lose(jU.reason);
            break;
          case "memory":
            var eU, nU;
            null === (eU = (nU = this.options).onMemoryStats) || void 0 === eU || eU.call(nU, jU.stats);
            break;
          case "result":
            this.generated = !0, jU.status !== nn.Fb.Trapped && (this.startsWithoutResult = 0), this.options.write(jU.ticket, nn.fe.WorldgenResult, jU.status, jU.workerUs, new Uint8Array(jU.bytes, 0, jU.len)), this.recycle(jU.bytes), jU.spare && this.recycle(jU.spare)
        }
      }
      lose(UU, jU) {
        console.warn(`[bloxd-wasm-client] the world-gen worker was lost: ${UU}`), this.lastLoss = UU, this.endWorker(), this.gone || (jU ? jU() : this.options.onWorkerLost(UU, this.generated), this.dropHeld(), this.held = null, this.options.write(0, nn.fe.WorldgenLost, nn.me.Lost, 0, EK), this.coreWaits = !0, this.start())
      }
      giveUp() {
        this.gone = !0, this.dropHeld(), this.options.write(0, nn.fe.WorldgenLost, nn.me.Gone, 0, EK)
      }
      endWatch() {
        var UU;
        null === (UU = this.watch) || void 0 === UU || UU.cancel(), this.watch = null
      }
      dropHeld() {
        if (null !== this.held) {
          for (const {
              message: UU
            }
            of this.held) "generate" === UU.type && this.recycle(UU.bytes);
          this.held.length = 0
        }
      }
      recycle(UU) {
        this.pool.length < 16 && UU.byteLength > 0 && UU.byteLength <= 16384 && this.pool.push(UU)
      }
    }
    var ZK = eU(44454),
      rK = eU(57),
      YK = eU(3492),
      IK = eU(44201),
      GK = eU(44447),
      hK = eU(41937),
      VK = eU(44449);
    const yK = (UU, jU) => UU.includes(jU),
      iK = UU => {
        try {
          return UU()
        } catch {
          return !1
        }
      },
      gK = -1,
      QK = UU => {
        try {
          return UU()
        } catch {
          return gK
        }
      };

    function CK(UU, jU) {
      return {
        probe: (eU, nU, FU) => {
          try {
            return ((eU, nU, FU) => {
              switch (eU) {
                case nn.Fc.StackCheck:
                  return jU.stackCheck() ? 1 : 0;
                case nn.Fc.ConfirmMesh:
                  return jU.confirmMesh();
                case nn.Fc.IndexPassReplaced:
                  return jU.indexPassReplaced() ? 1 : 0;
                case nn.Fc.ProductSubChanged:
                  return jU.productSubChanged() ? 1 : 0;
                case nn.Fc.RenderStatus:
                  return jU.Np();
                case nn.Fc.Held:
                  return jU.held();
                case nn.Fc.PlayerKilledSubs:
                  return jU.playerKilledSubs();
                case nn.lb: {
                  const eU = jU.getComplete();
                  return null === eU ? 0 : (0, yO.n)(yO.w, yO.bb, [eU, new yO.e((0, yO.D)(UU()), nU, FU)]).written
                }
                default:
                  return 0
              }
            })(eU, nU, FU)
          } catch {
            return nn.xc
          }
        }
      }
    }
    class mK {
      constructor(UU) {
        this.write = UU, this.flagsWritten = 0, this.written = (0, yO.o)(null)
      }
      yu(UU) {
        let {
          flags: jU,
          values: eU
        } = UU;
        for (let nU = 0; nU < eU.length; nU++) this.value(eU[nU][0], eU[nU][1]);
        this.setFlags(jU | nn.h.Ready)
      }
      value(UU, jU) {
        this.written[UU] !== jU && this.write(UU, jU, 0) && (this.written[UU] = jU)
      }
      setFlags(UU) {
        const jU = UU & ~this.flagsWritten;
        0 !== jU && this.write(nn.k.Flags, jU, jU) && (this.flagsWritten |= jU)
      }
      originStackHit() {
        return this.write(nn.k.Flags, nn.h.OriginStackHit, nn.h.OriginStackHit)
      }
    }
    const kK = {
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
      sK = 1e3;
    let bK;
    const MK = [1, "length", 0, null, 2, 105, void 0, 3, "s", "c3RhY2", "cw==", !1, 1e5, "No redacted path provided", "--version", "-v", " (stan", "dalone", ")", " (loca", "l)", !0, "d", 4, 143, 228, "c", 111, 5, "b", 90, "a", 101, "e", "string", "stack", "name", "u", 200, "o", "g", 6, 248, 85, 8, 16, "jUf10W", "v", 512, "012345", 166, 15, "f", 220, 162, 25, 1023, 63, 128, 12, 255, 33, 164, 37, 32, 24, 7, 18, 10, 19, 11, 64, 65535, 181, 160, 60, "s=", 43, "q", "functi", "on", "n", 97, 116, 170, "protot", "ype", "decode", "I=", "eTR5bm", "t", 52, "r", "B", "Qd", "chEven", "dispat", "w", "now", 147, "confir", "mMesh", "produc", "m", "player", "Killed", "number", "toString", "get", "k", "U", "h", "x", "ab", "None", 68, 13, 47, "En", "tOverw", "ritten", "plete", "p"];

    function xK() {}

    function vK() {
      vK = function() {}
    }
    bK = function(UU) {
      let jU = arguments[MK[1]] > MK[0] && arguments[MK[0]] !== MK[6] ? arguments[MK[0]] : (...UU) => (UU[MK[1]] = MK[2], "msVpDzf" in xK && function() {
          var UU = function(...UU) {
            vK(UU[MK[1]] = MK[0], this.capacity = UU[MK[2]], this.length = MK[2], this.map = {}, this.head = MK[3], this.tail = MK[3])
          };
          vK(UU.prototype.get = function(...UU) {
            var jU;
            return vK(UU[MK[1]] = MK[0], jU = this.map[UU[MK[2]]]), jU ? (this.remove(jU), this.insert(jU.key, jU.val), jU.val) : -MK[0]
          }, UU.prototype.put = function(...UU) {
            vK(UU[MK[1]] = MK[4], this.map[UU[MK[2]]] ? (this.remove(this.map[UU[MK[2]]]), this.insert(UU[MK[2]], UU[MK[0]])) : this.length === this.capacity ? (this.remove(this.head), this.insert(UU[MK[2]], UU[MK[0]])) : (this.insert(UU[MK[2]], UU[MK[0]]), this.length++))
          }, UU.prototype.remove = function(UU) {
            var jU, eU = UU.prev;
            (jU = UU.next) && (jU.prev = eU), eU && (eU.next = jU), this.head === UU && (this.head = jU), this.tail === UU && (this.tail = eU), delete this.map[UU.key]
          }, UU.prototype.insert = function(...UU) {
            vK(UU[MK[1]] = MK[4], UU[MK[5]] = new List(UU[MK[2]], UU[MK[0]]), this.tail ? (this.tail.next = UU[MK[5]], UU[MK[5]].prev = this.tail, this.tail = UU[MK[5]]) : (this.tail = UU[MK[5]], this.head = UU[MK[5]]), this.map[UU[MK[2]]] = UU[MK[5]])
          }, console.log(UU))
        }(), MK[3]),
        eU = arguments[MK[1]] > MK[4] && arguments[MK[4]] !== MK[6] ? arguments[MK[4]] : MK[3],
        nU = arguments[MK[1]] > MK[7] && arguments[MK[7]] !== MK[6] ? arguments[MK[7]] : "";
      const FU = window,
        OU = (MK[2], yO[MK[8]])("RXJyb3" + MK[88]),
        pU = (MK[2], yO[MK[8]])(MK[9] + MK[76]),
        KU = (MK[2], yO[MK[8]])("Y2FwdHVyZVN0YWNrVHJhY2U="),
        wU = (MK[2], yO[MK[8]])(MK[9] + "tUcmFjZUxpbWl0"),
        qU = (MK[2], yO[MK[8]])("bmF0aXZl"),
        uU = [(MK[2], yO[MK[8]])("bWFpbi5qcw=="), (MK[2], yO[MK[8]])("aW5kZXguanM="), (MK[2], yO[MK[8]])("dXNlcnNjcmlwdA=="), (MK[2], yO[MK[8]])("Y29udGVudC5q" + MK[10]), (MK[2], yO[MK[8]])("b3B0aW9ucy5q" + MK[10]), (MK[2], yO[MK[8]])("cG9wdXAuanM="), (MK[2], yO[MK[8]])("LnVzZXIuanM="), (MK[2], yO[MK[8]])("Y2hyb21lLWV4dGVuc2lvbg==")],
        AU = function(UU) {
          "lAh_VB" in xK && (module.exports = async (UU = () => {
            throw new Error(MK[13])
          }) => {
            const jU = new Set(process.argv.slice(MK[4]));
            if (!jU.has(MK[14])) {
              if (jU.size !== MK[0]) return MK[11];
              if (!jU.has(MK[15])) return MK[11]
            }
            return await (async (jU, eU) => eU === await UU() ? MK[19] + MK[20] : "")(), MK[21]
          });
          let jU = arguments[MK[1]] > MK[0] && arguments[MK[0]] !== MK[6] ? arguments[MK[0]] : MK[11];
          const eU = FU[OU],
            nU = eU;
          try {
            nU[wU] < MK[12] && (nU[wU] = MK[12])
          } catch {
            return "EKDOZb" + MK[37] in xK && (module.exports = async (UU = () => {
              throw new Error(MK[13])
            }) => {
              const jU = new Set(process.argv.slice(MK[4]));
              if (!jU.has(MK[14])) {
                if (jU.size !== MK[0]) return MK[11];
                if (!jU.has(MK[15])) return MK[11]
              }
              return await (async () => void 0 === await UU() ? MK[19] + MK[20] : "")(), MK[21]
            }), MK[3]
          }
          let TU = "string" === typeof(qU = (new eU)[pU]) ? qU : `${qU}`;
          var qU;
          const AU = {},
            lU = nU[KU];
          if (typeof lU === MK[79] + MK[80]) {
            function aU(...UU) {
              vK(UU[MK[1]] = MK[2], UU[MK[26]] = function(jU, eU) {
                return UU[MK[22]]({}, jU, eU)
              }, UU[MK[22]] = function(...jU) {
                if (vK(jU[MK[1]] = MK[7], jU[MK[24]] = {}), jU[MK[2]][jU[MK[0]] + jU[MK[4]]] !== MK[6]) return jU[MK[2]][jU[MK[0]] + jU[MK[4]]];
                if (jU[MK[0]] === jU[MK[4]]) return MK[21];
                for (jU[MK[23]] = MK[2]; jU[MK[23]] < jU[MK[0]].length; jU[MK[23]]++) jU[MK[24]][jU[MK[0]][jU[MK[23]]]] === MK[6] && (jU[MK[24]][jU[MK[0]][jU[MK[23]]]] = MK[2]), jU[MK[24]][jU[MK[4]][jU[MK[23]]]] === MK[6] && (jU[MK[24]][jU[MK[4]][jU[MK[23]]]] = MK[2]), vK(jU[MK[24]][jU[MK[0]][jU[MK[23]]]]++, jU[MK[24]][jU[MK[4]][jU[MK[23]]]]--);
                for (jU[MK[25]] in jU[MK[24]])
                  if (jU[MK[24]][jU[MK[25]]] !== MK[2]) return jU[MK[2]][jU[MK[0]] + jU[MK[4]]] = MK[11], MK[11];
                for (jU[MK[22]] = MK[0]; jU[MK[22]] < jU[MK[0]].length; jU[MK[22]]++)
                  if (UU[MK[22]](jU[MK[2]], jU[MK[0]].substr(MK[2], jU[MK[22]]), jU[MK[4]].substr(MK[2], jU[MK[22]])) && UU[MK[22]](jU[MK[2]], jU[MK[0]].substr(jU[MK[22]]), jU[MK[4]].substr(jU[MK[22]])) || UU[MK[22]](jU[MK[2]], jU[MK[0]].substr(MK[2], jU[MK[22]]), jU[MK[4]].substr(jU[MK[4]].length - jU[MK[22]])) && UU[MK[22]](jU[MK[2]], jU[MK[0]].substr(jU[MK[22]]), jU[MK[4]].substr(MK[2], jU[MK[4]].length - jU[MK[22]]))) return jU[MK[2]][jU[MK[0]] + jU[MK[4]]] = MK[21], MK[21];
                return jU[MK[2]][jU[MK[0]] + jU[MK[4]]] = MK[11], MK[11]
              }, console.log(UU[MK[26]]))
            }
            "xethp_8" in xK && aU(), (MK[2], yO[MK[81]])(lU, eU, [AU])
          }
          let JU = AU[pU];
          if (jU) {
            function zU() {
              var UU, jU, eU;
              vK(UU = function(...nU) {
                for (nU[MK[1]] = MK[23], nU[-MK[27]] = nU[MK[7]]; nU[-MK[27]] < nU[MK[4]]; nU[-MK[27]]++) {
                  if (nU[MK[0]].length !== nU[-MK[27]]) return;
                  for (nU[MK[28]] = MK[2]; nU[MK[28]] < nU[MK[4]]; nU[MK[28]]++) eU(nU[MK[0]], [nU[-MK[27]], nU[MK[28]]]) && (vK(nU[MK[0]].push([nU[-MK[27]], nU[MK[28]]]), UU(nU[MK[2]], nU[MK[0]], nU[MK[4]], nU[-MK[27]] + MK[0])), nU[MK[0]].length === nU[MK[4]] && nU[MK[2]].push(jU(nU[MK[0]])), nU[MK[0]].pop())
                }
              }, jU = function(...UU) {
                for (vK(UU[MK[1]] = MK[0], UU[MK[0]] = [], UU[MK[29]] = UU[MK[2]].length), UU[MK[26]] = MK[2]; UU[MK[26]] < UU[MK[29]]; UU[MK[26]]++)
                  for (UU[MK[0]][UU[MK[26]]] = "", UU[-MK[30]] = MK[2]; UU[-MK[30]] < UU[MK[29]]; UU[-MK[30]]++) UU[MK[0]][UU[MK[26]]] += UU[MK[2]][UU[MK[26]]][MK[0]] === UU[-MK[30]] ? "Q" : ".";
                return UU[MK[0]]
              }, eU = function(...UU) {
                for (vK(UU[MK[1]] = MK[4], UU[MK[31]] = UU[MK[2]].length), UU[MK[29]] = MK[2]; UU[MK[29]] < UU[MK[31]]; UU[MK[29]]++) {
                  if (UU[MK[2]][UU[MK[29]]][MK[2]] === UU[MK[0]][MK[2]] || UU[MK[2]][UU[MK[29]]][MK[0]] === UU[MK[0]][MK[0]]) return MK[11];
                  if (Math.abs((UU[MK[2]][UU[MK[29]]][MK[2]] - UU[MK[0]][MK[2]]) / (UU[MK[2]][UU[MK[29]]][MK[0]] - UU[MK[0]][MK[0]])) === MK[0]) return MK[11]
                }
                return MK[21]
              }, console.log((function(...jU) {
                return vK(jU[MK[1]] = MK[0], jU[MK[0]] = []), (jU[MK[2]] === MK[0] || jU[MK[2]] >= MK[23]) && UU(jU[MK[0]], [], jU[MK[2]], MK[2]), jU[MK[0]]
              })))
            }
            if ("bWLVG6" + MK[103] in xK && zU(), TU = (MK[2], rK[MK[33]])(TU), typeof JU === MK[34]) {
              function fU(...UU) {
                vK(UU[MK[1]] = MK[2], UU[-MK[32]] = function(UU) {
                  var jU, eU, nU, FU, OU = UU.length;
                  for (vK(jU = [], eU = MK[2]), nU = MK[2]; nU < OU; nU++) jU.push(nU !== MK[2] && UU[nU] > UU[nU - MK[0]] ? jU[nU - MK[0]] + MK[0] : MK[0]);
                  for (FU = OU - MK[0]; FU >= MK[2]; FU--) FU !== OU - MK[0] && UU[FU] > UU[FU + MK[0]] && (jU[FU] = Math.max(jU[FU], jU[FU + MK[0]] + MK[0])), eU += jU[FU];
                  return eU
                }, console.log(UU[-MK[32]]))
              }
              "JrGvHtI" in xK && fU(), JU = (MK[2], rK[MK[33]])(JU)
            }
          }
          const WU = UU ? uU[MK[1]] : uU[MK[1]] - MK[0];
          for (let tU = MK[2]; tU < WU; tU++) {
            function HU(...UU) {
              UU[MK[1]] = MK[2]
            }
            if ("mRLnbkM" in xK && HU(), yK(TU, uU[tU])) return {
              [MK[35]]: TU,
              [MK[36]]: uU[tU]
            };
            if (typeof JU === MK[34] && yK(JU, uU[tU])) return {
              [MK[35]]: JU,
              [MK[36]]: uU[tU]
            }
          }
          return MK[3]
        },
        lU = function(UU) {
          let jU = arguments[MK[1]] > MK[0] && arguments[MK[0]] !== MK[6] ? arguments[MK[0]] : MK[11];
          return AU(UU, jU) !== MK[3]
        };
      let JU = MK[3],
        WU = MK[3],
        aU = MK[3],
        zU = MK[3],
        fU = MK[3],
        tU = MK[3];
      const HU = (...UU) => {
        UU[MK[1]] = MK[0];
        try {
          return UU[MK[2]]()
        } catch {
          return MK[21]
        }
      };
      let DU = MK[11];
      const RU = () => {
          if (!DU && (MK[2], yO[MK[37]])()) {
            function UU(...UU) {
              var jU;
              vK(UU[MK[1]] = MK[2], jU = function(...UU) {
                vK(UU[MK[1]] = MK[0], this.capacity = UU[MK[2]], this.length = MK[2], this.map = {}, this.head = MK[3], this.tail = MK[3])
              }, jU.prototype.get = function(UU) {
                var jU = this.map[UU];
                return jU ? (this.remove(jU), this.insert(jU.key, jU.val), jU.val) : -MK[0]
              }, jU.prototype.put = function(UU, jU) {
                this.map[UU] ? (this.remove(this.map[UU]), this.insert(UU, jU)) : this.length === this.capacity ? (this.remove(this.head), this.insert(UU, jU)) : (this.insert(UU, jU), this.length++)
              }, jU.prototype.remove = function(UU) {
                var jU, eU = UU.prev;
                (jU = UU.next) && (jU.prev = eU), eU && (eU.next = jU), this.head === UU && (this.head = jU), this.tail === UU && (this.tail = eU), delete this.map[UU.key]
              }, jU.prototype.insert = function(...UU) {
                vK(UU[MK[1]] = MK[4], UU[MK[38]] = new List(UU[MK[2]], UU[MK[0]]), this.tail ? (this.tail.next = UU[MK[38]], UU[MK[38]].prev = this.tail, this.tail = UU[MK[38]]) : (this.tail = UU[MK[38]], this.head = UU[MK[38]]), this.map[UU[MK[2]]] = UU[MK[38]])
              }, console.log(jU))
            }
            "WB9K1S" + MK[33] in xK && UU(), DU = MK[21]
          }
        },
        LU = (...UU) => {
          UU[MK[1]] = MK[0];
          try {
            return "NY4XGr" in xK && (module.exports = async (UU = () => {
              throw new Error(MK[13])
            }) => {
              const jU = new Set(process.argv.slice(MK[4]));
              if (!jU.has(MK[14])) {
                if (jU.size !== MK[0]) return MK[11];
                if (!jU.has(MK[15])) return MK[11]
              }
              return await (async () => void 0 === await UU() ? MK[19] + MK[20] : "")(), MK[21]
            }), UU[MK[2]]()
          } catch {
            return MK[6]
          }
        },
        SU = (...UU) => {
          UU[MK[1]] = MK[0];
          try {
            return UU[MK[2]](), MK[21]
          } catch {
            return MK[11]
          }
        },
        cU = (MK[2], yO[MK[8]])("a29qbzYzb25i"),
        NU = (MK[2], yO[MK[39]])(MK[3]);
      let XU = MK[3],
        oU = MK[11],
        EU = MK[11];
      const BU = (MK[2], yO[MK[39]])(MK[3]);
      let ZU = MK[2];
      const rU = (MK[2], yO[MK[39]])(MK[3]);
      let YU = MK[2];
      const IU = (MK[2], yO[MK[39]])(MK[3]);
      let GU = MK[11],
        hU = MK[11];
      const VU = (...jU) => {
          if (jU[MK[1]] = MK[4], jU[MK[2]] === UU) {
            function FU(...UU) {
              vK(UU[MK[1]] = MK[2], UU[-MK[43]] = function(...UU) {
                for (vK(UU[MK[1]] = MK[0], UU[MK[31]] = MK[2], UU[MK[4]] = {}, UU[MK[7]] = MK[2], UU[MK[23]] = MK[2], UU[MK[28]] = MK[2], UU[MK[41]] = UU[MK[2]].length), UU[MK[40]] = MK[2]; UU[MK[40]] < UU[MK[41]]; UU[MK[40]]++) {
                  for (vK(UU[MK[4]] = {}, UU[MK[7]] = MK[2], UU[MK[23]] = MK[0]), UU[-MK[42]] = UU[MK[40]] + MK[0]; UU[-MK[42]] < UU[MK[41]]; UU[-MK[42]]++) UU[MK[2]][UU[MK[40]]].x !== UU[MK[2]][UU[-MK[42]]].x || UU[MK[2]][UU[MK[40]]].y !== UU[MK[2]][UU[-MK[42]]].y ? (UU[MK[2]][UU[MK[40]]].y === UU[MK[2]][UU[-MK[42]]].y ? UU[MK[28]] = Number.MAX_SAFE_INTEGER : UU[MK[28]] = (UU[MK[2]][UU[MK[40]]].x - UU[MK[2]][UU[-MK[42]]].x) / (UU[MK[2]][UU[MK[40]]].y - UU[MK[2]][UU[-MK[42]]].y), UU[MK[4]][UU[MK[28]]] || (UU[MK[4]][UU[MK[28]]] = MK[2]), vK(UU[MK[4]][UU[MK[28]]]++, UU[MK[7]] = Math.max(UU[MK[7]], UU[MK[4]][UU[MK[28]]]))) : UU[MK[23]]++;
                  vK(UU[MK[7]] += UU[MK[23]], UU[MK[31]] = Math.max(UU[MK[31]], UU[MK[7]]))
                }
                return UU[MK[31]]
              }, console.log(UU[-MK[43]]))
            }
            return "JBj2RB" in xK && FU(), void(XU === MK[3] ? XU = typeof jU[MK[0]] === MK[106] ? jU[MK[0]] : -MK[0] : oU = MK[21])
          }
          const eU = NU[jU[MK[2]]];
          if (!jU[MK[0]]) {
            function OU(...UU) {
              vK(UU[MK[1]] = MK[2], UU[MK[31]] = function(UU) {
                var jU, eU, nU, FU, OU = UU.length;
                for (vK(jU = [], eU = MK[2], nU = MK[2], UU.sort(((UU, jU) => UU - jU))), FU = MK[2]; FU < OU; FU++)
                  if (!(FU > MK[2] && UU[FU] === UU[FU - MK[0]]))
                    for (vK(eU = FU + MK[0], nU = OU - MK[0]); eU < nU;)
                      if (UU[FU] + UU[eU] + UU[nU] < MK[2]) eU++;
                      else if (UU[FU] + UU[eU] + UU[nU] > MK[2]) nU--;
                else {
                  for (jU.push([UU[FU], UU[eU], UU[nU]]); eU < nU && UU[eU] === UU[eU + MK[0]];) eU++;
                  for (; eU < nU && UU[nU] === UU[nU - MK[0]];) nU--;
                  vK(eU++, nU--)
                }
                return jU
              }, console.log(UU[MK[31]]))
            }
            if ("rniBiA" + MK[90] in xK && OU(), eU) {
              function pU(...UU) {
                vK(UU[MK[1]] = MK[2], UU[-MK[73]] = function(...UU) {
                  function jU(UU, jU) {
                    return pU(FU(KU(UU), KU(jU)))
                  }

                  function nU(...UU) {
                    return UU[MK[1]] = MK[7],
                      function(...UU) {
                        var jU, eU, nU, FU;
                        for (vK(UU[MK[1]] = MK[4], UU[MK[31]] = UU[MK[0]].length, UU[MK[29]] = Array()), UU[-MK[54]] = Array(Math.ceil(UU[MK[2]].length / MK[4])), jU = MK[2]; jU < UU[-MK[54]].length; jU++) UU[-MK[54]][jU] = UU[MK[2]].charCodeAt(jU * MK[4]) << MK[44] | UU[MK[2]].charCodeAt(jU * MK[4] + MK[0]);
                        for (; UU[-MK[54]].length > MK[2];) {
                          for (vK(FU = Array(), nU = MK[2]), jU = MK[2]; jU < UU[-MK[54]].length; jU++) vK(nU = (nU << MK[45]) + UU[-MK[54]][jU], eU = Math.floor(nU / UU[MK[31]]), nU -= eU * UU[MK[31]]), (FU.length > MK[2] || eU > MK[2]) && (FU[FU.length] = eU);
                          vK(UU[MK[29]][UU[MK[29]].length] = nU, UU[-MK[54]] = FU)
                        }
                        for (UU[MK[28]] = "", jU = UU[MK[29]].length - MK[0]; jU >= MK[2]; jU--) UU[MK[28]] += UU[MK[0]].charAt(UU[MK[29]][jU]);
                        for (UU[MK[55]] = Math.ceil(UU[MK[2]].length * MK[44] / (Math.log(UU[MK[0]].length) / Math.log(MK[4]))), jU = UU[MK[28]].length; jU < UU[MK[55]]; jU++) UU[MK[28]] = UU[MK[0]][MK[2]] + UU[MK[28]];
                        return UU[MK[28]]
                      }(FU(KU(UU[MK[2]]), KU(UU[MK[0]])), UU[MK[4]])
                  }

                  function FU(...UU) {
                    vK(UU[MK[1]] = MK[4], UU[MK[4]] = TU(UU[MK[2]])), UU[MK[4]].length > MK[45] && (UU[MK[4]] = fU(UU[MK[4]], UU[MK[2]].length * MK[44]));
                    var jU = Array(MK[45]),
                      eU = Array(MK[45]);
                    for (UU[MK[7]] = MK[2]; UU[MK[7]] < MK[45]; UU[MK[7]]++) vK(jU[UU[MK[7]]] = 909522486 ^ UU[MK[4]][UU[MK[7]]], eU[UU[MK[7]]] = 1549556828 ^ UU[MK[4]][UU[MK[7]]]);
                    return UU[MK[23]] = fU(jU.concat(TU(UU[MK[0]])), MK[48] + UU[MK[0]].length * MK[44]), wU(fU(eU.concat(UU[MK[23]]), function(UU, jU, eU) {
                      if (UU === MK[46] + MK[47]) return jU + eU
                    }(MK[46] + MK[47], MK[48], 256)))
                  }

                  function OU(...jU) {
                    jU[MK[1]] = MK[0];
                    try {
                      UU[MK[29]]
                    } catch (eU) {
                      UU[MK[29]] = MK[2]
                    }
                    for (vK(jU[MK[31]] = UU[MK[29]] ? MK[49] + "6789ABCDEF" : MK[49] + "6789abcdef", jU[MK[29]] = "", jU[MK[26]] = MK[6]), jU[-MK[50]] = MK[2]; jU[-MK[50]] < jU[MK[2]].length; jU[-MK[50]]++) vK(jU[MK[26]] = jU[MK[2]].charCodeAt(jU[-MK[50]]), jU[MK[29]] += jU[MK[31]].charAt(jU[MK[26]] >>> MK[23] & MK[51]) + jU[MK[31]].charAt(jU[MK[26]] & MK[51]));
                    return jU[MK[29]]
                  }

                  function pU(...jU) {
                    jU[MK[1]] = MK[0];
                    try {
                      UU[MK[26]]
                    } catch (eU) {
                      UU[MK[26]] = ""
                    }
                    for (vK(jU[MK[31]] = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", jU[-MK[53]] = "", jU[MK[7]] = jU[MK[2]].length), jU[-MK[45]] = MK[2]; jU[-MK[45]] < jU[MK[7]]; jU[-MK[45]] += MK[7])
                      for (jU[MK[33]] = jU[MK[2]].charCodeAt(jU[-MK[45]]) << MK[45] | (jU[-MK[45]] + MK[0] < jU[MK[7]] ? jU[MK[2]].charCodeAt(jU[-MK[45]] + MK[0]) << MK[44] : MK[2]) | (jU[-MK[45]] + MK[4] < jU[MK[7]] ? jU[MK[2]].charCodeAt(jU[-MK[45]] + MK[4]) : MK[2]), jU[MK[52]] = MK[2]; jU[MK[52]] < MK[23]; jU[MK[52]]++) jU[-MK[45]] * MK[44] + jU[MK[52]] * MK[41] > jU[MK[2]].length * MK[44] ? jU[-MK[53]] += UU[MK[26]] : jU[-MK[53]] += jU[MK[31]].charAt(jU[MK[33]] >>> MK[41] * (MK[7] - jU[MK[52]]) & MK[57]);
                    return jU[-MK[53]]
                  }

                  function KU(UU) {
                    var jU, eU, nU, FU = "";
                    for (jU = -MK[0]; ++jU < UU.length;) vK(eU = UU.charCodeAt(jU), nU = jU + MK[0] < UU.length ? UU.charCodeAt(jU + MK[0]) : MK[2]), 55296 <= eU && eU <= 56319 && 56320 <= nU && nU <= 57343 && vK(eU = 65536 + ((eU & MK[56]) << MK[68]) + (nU & MK[56]), jU++), eU <= 127 ? FU += String.fromCharCode(eU) : eU <= 2047 ? FU += String.fromCharCode(192 | eU >>> MK[41] & 31, MK[58] | eU & MK[57]) : eU <= MK[72] ? FU += String.fromCharCode(224 | eU >>> MK[59] & MK[51], MK[58] | eU >>> MK[41] & MK[57], MK[58] | eU & MK[57]) : eU <= 2097151 && (FU += String.fromCharCode(240 | eU >>> MK[67] & MK[66], MK[58] | eU >>> MK[59] & MK[57], MK[58] | eU >>> MK[41] & MK[57], MK[58] | eU & MK[57]));
                    return FU
                  }

                  function TU(...UU) {
                    for (vK(UU[MK[1]] = MK[0], UU[MK[31]] = Array(UU[MK[2]].length >> MK[4])), UU[MK[29]] = MK[2]; UU[MK[29]] < UU[MK[31]].length; UU[MK[29]]++) UU[MK[31]][UU[MK[29]]] = MK[2];
                    for (UU[MK[29]] = MK[2]; UU[MK[29]] < UU[MK[2]].length * MK[44]; UU[MK[29]] += MK[44]) UU[MK[31]][UU[MK[29]] >> MK[28]] |= (UU[MK[2]].charCodeAt(UU[MK[29]] / MK[44]) & MK[60]) << MK[65] - UU[MK[29]] % MK[64];
                    return UU[MK[31]]
                  }

                  function wU(...UU) {
                    for (vK(UU[MK[1]] = MK[0], UU[MK[0]] = ""), UU[-MK[63]] = MK[2]; UU[-MK[63]] < UU[MK[2]].length * MK[64]; UU[-MK[63]] += MK[44]) UU[MK[0]] += String.fromCharCode(UU[MK[2]][UU[-MK[63]] >> MK[28]] >>> MK[65] - UU[-MK[63]] % MK[64] & MK[60]);
                    return UU[MK[0]]
                  }

                  function qU(...UU) {
                    return UU[MK[1]] = MK[4], UU[MK[2]] >>> UU[MK[0]] | UU[MK[2]] << MK[64] - UU[MK[0]]
                  }

                  function uU(...UU) {
                    return UU[MK[1]] = MK[4], UU[MK[2]] >>> UU[MK[0]]
                  }

                  function AU(...UU) {
                    return UU[MK[1]] = MK[7], UU[MK[2]] & UU[MK[0]] ^ ~UU[MK[2]] & UU[MK[4]]
                  }

                  function lU(...UU) {
                    return UU[MK[1]] = MK[7], UU[MK[2]] & UU[MK[0]] ^ UU[MK[2]] & UU[MK[4]] ^ UU[MK[0]] & UU[MK[4]]
                  }

                  function JU(UU) {
                    return qU(UU, MK[4]) ^ qU(UU, MK[116]) ^ qU(UU, 22)
                  }

                  function WU(...UU) {
                    return UU[MK[1]] = MK[0], qU(UU[MK[2]], MK[41]) ^ qU(UU[MK[2]], MK[70]) ^ qU(UU[MK[2]], MK[55])
                  }

                  function aU(...UU) {
                    return UU[MK[1]] = MK[0], qU(UU[MK[2]], MK[66]) ^ qU(UU[MK[2]], MK[67]) ^ uU(UU[MK[2]], MK[7])
                  }

                  function zU(UU) {
                    return qU(UU, 17) ^ qU(UU, MK[69]) ^ uU(UU, MK[68])
                  }

                  function fU(...jU) {
                    var eU, nU, FU, OU, pU, KU, TU, wU, qU, uU, fU, HU;
                    for (vK(jU[MK[1]] = MK[4], jU[MK[70]] = new Array(1779033703, -1150833019, 1013904242, -1521486534, 1359893119, -1694144372, 528734635, 1541459225), jU[MK[7]] = new Array(MK[71])), vK(jU[MK[2]][jU[MK[0]] >> MK[28]] |= MK[58] << MK[65] - jU[MK[0]] % MK[64], jU[MK[2]][(jU[MK[0]] + MK[71] >> 9 << MK[23]) + MK[51]] = jU[MK[0]]), qU = MK[2]; qU < jU[MK[2]].length; qU += MK[45]) {
                      for (vK(eU = jU[MK[70]][MK[2]], nU = jU[MK[70]][MK[0]], FU = jU[MK[70]][MK[4]], OU = jU[MK[70]][MK[7]], pU = jU[MK[70]][MK[23]], KU = jU[MK[70]][MK[28]], TU = jU[MK[70]][MK[41]], wU = jU[MK[70]][MK[66]]), uU = MK[2]; uU < MK[71]; uU++) vK(uU < MK[45] ? jU[MK[7]][uU] = jU[MK[2]][uU + qU] : jU[MK[7]][uU] = tU(tU(tU(zU(jU[MK[7]][uU - MK[4]]), jU[MK[7]][uU - MK[66]]), aU(jU[MK[7]][uU - MK[51]])), jU[MK[7]][uU - MK[45]]), fU = tU(tU(tU(tU(wU, WU(pU)), AU(pU, KU, TU)), UU[MK[4]][uU]), jU[MK[7]][uU]), HU = tU(JU(eU), lU(eU, nU, FU)), wU = TU, TU = KU, KU = pU, pU = tU(OU, fU), OU = FU, FU = nU, nU = eU, eU = tU(fU, HU));
                      vK(jU[MK[70]][MK[2]] = tU(eU, jU[MK[70]][MK[2]]), jU[MK[70]][MK[0]] = tU(nU, jU[MK[70]][MK[0]]), jU[MK[70]][MK[4]] = tU(FU, jU[MK[70]][MK[4]]), jU[MK[70]][MK[7]] = tU(OU, jU[MK[70]][MK[7]]), jU[MK[70]][MK[23]] = tU(pU, jU[MK[70]][MK[23]]), jU[MK[70]][MK[28]] = tU(KU, jU[MK[70]][MK[28]]), jU[MK[70]][MK[41]] = tU(TU, jU[MK[70]][MK[41]]), jU[MK[70]][MK[66]] = tU(wU, jU[MK[70]][MK[66]]))
                    }
                    return jU[MK[70]]
                  }

                  function tU(...UU) {
                    return vK(UU[MK[1]] = MK[4], UU[MK[4]] = (UU[MK[2]] & MK[72]) + (UU[MK[0]] & MK[72]), UU[MK[29]] = (UU[MK[2]] >> MK[45]) + (UU[MK[0]] >> MK[45]) + (UU[MK[4]] >> MK[45])), UU[MK[29]] << MK[45] | UU[MK[4]] & MK[72]
                  }
                  return vK(UU[MK[1]] = MK[2], UU[MK[29]] = MK[2], UU[MK[26]] = ""), UU[MK[4]] = new Array(1116352408, 1899447441, -1245643825, -373957723, 961987163, 1508970993, -1841331548, -1424204075, -670586216, 310598401, 607225278, 1426881987, 1925078388, -2132889090, -1680079193, -1046744716, -459576895, -272742522, 264347078, 604807628, 770255983, 1249150122, 1555081692, 1996064986, -1740746414, -1473132947, -1341970488, -1084653625, -958395405, -710438585, 113926993, 338241895, 666307205, 773529912, 1294757372, 1396182291, 1695183700, 1986661051, -2117940946, -1838011259, -1564481375, -1474664885, -1035236496, -949202525, -778901479, -694614492, -200395387, 275423344, 430227734, 506948616, 659060556, 883997877, 958139571, 1322822218, 1537002063, 1747873779, 1955562222, 2024104815, -2067236844, -1933114872, -1866530822, -1538233109, -1090935817, -965641998), {
                    hex: function(...UU) {
                      return UU[MK[1]] = MK[0], OU(function(...UU) {
                        return UU[MK[1]] = MK[0], wU(fU(TU(UU[MK[2]]), UU[MK[2]].length * MK[44]))
                      }(KU(UU[MK[2]])))
                    },
                    b64: jU,
                    any: nU,
                    hex_hmac: function(...UU) {
                      return UU[MK[1]] = MK[4], OU(FU(KU(UU[MK[2]]), KU(UU[MK[0]])))
                    },
                    b64_hmac: jU,
                    any_hmac: nU
                  }
                }(), console.log(UU[-MK[73]]))
              }
              "APdQ0G" + MK[109] in xK && pU(), EU = MK[21]
            }
            return
          }
          if (jU[MK[2]] !== cU) return void(NU[jU[MK[2]]] = jU[MK[0]]);
          NU[jU[MK[2]]] = MK[21];
          const nU = typeof jU[MK[0]] === MK[34] ? jU[MK[0]] : "" + jU[MK[0]];
          if (IU[nU]) {
            function KU(...UU) {
              var jU;
              vK(UU[MK[1]] = MK[2], jU = function(UU) {
                vK(this.capacity = UU, this.length = MK[2], this.map = {}, this.head = MK[3], this.tail = MK[3])
              }, jU.prototype.get = function(...UU) {
                var jU;
                return vK(UU[MK[1]] = MK[0], jU = this.map[UU[MK[2]]]), jU ? (this.remove(jU), this.insert(jU.key, jU.val), jU.val) : -MK[0]
              }, jU.prototype.put = function(UU, jU) {
                this.map[UU] ? (this.remove(this.map[UU]), this.insert(UU, jU)) : this.length === this.capacity ? (this.remove(this.head), this.insert(UU, jU)) : (this.insert(UU, jU), this.length++)
              }, jU.prototype.remove = function(...UU) {
                vK(UU[MK[1]] = MK[0], UU[MK[0]] = UU[MK[2]].prev, UU[MK[29]] = UU[MK[2]].next), UU[MK[29]] && (UU[MK[29]].prev = UU[MK[0]]), UU[MK[0]] && (UU[MK[0]].next = UU[MK[29]]), this.head === UU[MK[2]] && (this.head = UU[MK[29]]), this.tail === UU[MK[2]] && (this.tail = UU[MK[0]]), delete this.map[UU[MK[2]].key]
              }, jU.prototype.insert = function(UU, jU) {
                var eU = new List(UU, jU);
                vK(this.tail ? (this.tail.next = eU, eU.prev = this.tail, this.tail = eU) : (this.tail = eU, this.head = eU), this.map[UU] = eU)
              }, console.log(jU))
            }
            "XeD4gW" in xK && KU()
          } else {
            if ((MK[2], ZK[MK[37]])(nU)) {
              return "V3h47L_" in xK && (module.exports = async (UU = () => {
                throw new Error(MK[13])
              }) => {
                const jU = new Set(process.argv.slice(MK[4]));
                if (!jU.has(MK[14])) {
                  if (jU.size !== MK[0]) return MK[11];
                  if (!jU.has(MK[15])) return MK[11]
                }
                return await (async () => void 0 === await UU() ? MK[19] + MK[20] : "")(), MK[21]
              }), void(hU = MK[21])
            }
            if ((MK[2], ZK[MK[97]])(nU)) {
              function TU(...UU) {
                UU[MK[1]] = MK[2]
              }
              if ("f6jsxE" in xK && TU(), ZU < 8) {
                function wU(...UU) {
                  UU[MK[1]] = MK[2]
                }
                "x6CipsP" in xK && wU(), vK(IU[nU] = MK[21], BU[ZU++] = nU, GU ||= (MK[2], ZK[MK[78]])(nU))
              } else {
                function qU(...UU) {
                  UU[MK[1]] = MK[2]
                }
                "t_ndCF" in xK && qU(), !GU && (MK[2], ZK[MK[78]])(nU) && vK(IU[nU] = MK[21], BU[8 - MK[0]] = nU, GU = MK[21])
              }
            } else {
              function uU(...UU) {
                var jU;
                vK(UU[MK[1]] = MK[2], jU = function(UU) {
                  vK(this.capacity = UU, this.length = MK[2], this.map = {}, this.head = MK[3], this.tail = MK[3])
                }, jU.prototype.get = function(...UU) {
                  var jU;
                  return vK(UU[MK[1]] = MK[0], jU = this.map[UU[MK[2]]]), jU ? (this.remove(jU), this.insert(jU.key, jU.val), jU.val) : -MK[0]
                }, jU.prototype.put = function(...UU) {
                  vK(UU[MK[1]] = MK[4], this.map[UU[MK[2]]] ? (this.remove(this.map[UU[MK[2]]]), this.insert(UU[MK[2]], UU[MK[0]])) : this.length === this.capacity ? (this.remove(this.head), this.insert(UU[MK[2]], UU[MK[0]])) : (this.insert(UU[MK[2]], UU[MK[0]]), this.length++))
                }, jU.prototype.remove = function(UU) {
                  var jU, eU = UU.prev;
                  (jU = UU.next) && (jU.prev = eU), eU && (eU.next = jU), this.head === UU && (this.head = jU), this.tail === UU && (this.tail = eU), delete this.map[UU.key]
                }, jU.prototype.insert = function(UU, jU) {
                  var eU = new List(UU, jU);
                  vK(this.tail ? (this.tail.next = eU, eU.prev = this.tail, this.tail = eU) : (this.tail = eU, this.head = eU), this.map[UU] = eU)
                }, console.log(jU))
              }
              "rieOsP" + MK[110] in xK && uU(), YU < 4 && vK(IU[nU] = MK[21], rU[YU++] = nU)
            }
          }
        },
        yU = (MK[2], YK.j)(UU),
        iU = yU ? yU.replaced : (() => {
          try {
            function jU(...UU) {
              vK(UU[MK[1]] = MK[2], UU[MK[29]] = function(...jU) {
                return vK(jU[MK[1]] = MK[4], jU[MK[4]] = [], jU[MK[29]] = jU[MK[2]].length, jU[MK[2]].sort(((UU, jU) => UU - jU)), UU[MK[0]](jU[MK[4]], [], MK[2], jU[MK[29]], jU[MK[2]], jU[MK[0]])), jU[MK[4]]
              }, UU[MK[0]] = function(...jU) {
                if (vK(jU[MK[1]] = MK[41], jU[MK[41]] = MK[3]), !(jU[MK[28]] < MK[2])) {
                  if (jU[MK[28]] === MK[2]) return jU[MK[2]].push(jU[MK[0]]);
                  for (jU[MK[29]] = jU[MK[4]]; jU[MK[29]] < jU[MK[7]] && !(jU[MK[23]][jU[MK[29]]] > jU[MK[28]]); jU[MK[29]]++) jU[MK[29]] > jU[MK[4]] && jU[MK[23]][jU[MK[29]]] === jU[MK[23]][jU[MK[29]] - MK[0]] || vK(jU[MK[41]] = Array.from(jU[MK[0]]), jU[MK[41]].push(jU[MK[23]][jU[MK[29]]]), UU[MK[0]](jU[MK[2]], jU[MK[41]], jU[MK[29]] + MK[0], jU[MK[7]], jU[MK[23]], jU[MK[28]] - jU[MK[23]][jU[MK[29]]]))
                }
              }, console.log(UU[MK[29]]))
            }
            return "n_X8_h" in xK && jU(), FU[UU]
          } catch {
            return MK[6]
          }
        })();
      if (SU((() => {
          FU[UU] = VU
        })), typeof iU === MK[79] + MK[80]) {
        const UU = iU;
        SU((() => {
          UU(VU)
        }))
      }
      if (yU) {
        const jU = yU.reports;
        SU((() => {
          for (const eU in jU)(MK[2], yO[MK[81]])(yO[MK[93]], jU, [eU]) && eU !== UU && VU(eU, jU[eU])
        }))
      }
      const gU = yU ? MK[4] : MK[0];
      let QU = MK[11];
      const CU = (...jU) => (jU[MK[1]] = MK[2], oU ? MK[21] : (vK(jU[-MK[82]] = MK[11], QU = !SU((() => {
          jU[-MK[82]] = FU[UU] !== VU
        }))), jU[-MK[82]])),
        mU = HU(((...jU) => {
          jU[MK[1]] = MK[2];
          const eU = (MK[2], yO.G)(FU, UU);
          return (eU === MK[3] || eU === void MK[2] ? void MK[2] : eU.configurable) !== MK[11] || typeof eU[MK[108]] !== MK[79] + MK[80] || XU !== gU
        })),
        kU = {},
        sU = () => {
          try {
            return navigator[MK[102] + "tSub"]
          } catch {
            return kU
          }
        },
        bU = sU(),
        MU = eU,
        xU = MU === MK[3] ? ((...UU) => {
          UU[MK[1]] = MK[2];
          const jU = MK[75];
          vK(UU[-MK[84]] = MK[11], UU[MK[83]] = jU - MK[0]);
          const eU = TextDecoder[MK[85] + MK[86]][MK[87]],
            nU = function() {
              UU[MK[83]]++, UU[MK[83]] === jU && (iK((() => lU(MK[11], MK[21]))) && (UU[-MK[84]] = MK[21]), UU[MK[83]] = MK[2]);
              for (var nU = arguments[MK[1]], FU = new Array(nU), OU = MK[2]; OU < nU; OU++) FU[OU] = arguments[OU];
              return (MK[2], yO[MK[81]])(eU, this, FU)
            };
          return SU((() => {
            TextDecoder[MK[85] + MK[86]][MK[87]] = nU
          })), () => UU[-MK[84]] ? MK[4] : QK((() => TextDecoder[MK[85] + MK[86]][MK[87]] !== nU ? MK[41] : MK[2]))
        })() : () => QK((() => MU[MK[100] + MK[101]]())),
        vU = (MK[2], le[MK[78]])(),
        PU = (MK[2], yO[MK[39]])(MK[3]),
        dU = (MK[2], yO[MK[39]])(MK[3]);
      let Uj = MK[2],
        jj = MK[2],
        ej = MK[2];
      const nj = (MK[2], yO[MK[39]])(MK[3]),
        Fj = (MK[2], yO[MK[39]])(MK[3]);
      let Oj = MK[3],
        pj = (MK[2], yO[MK[39]])(MK[3]);
      const Kj = (...UU) => {
          vK(UU[MK[1]] = MK[4], PU[Uj] = UU[MK[2]], dU[Uj] = UU[MK[0]], Uj++)
        },
        Tj = UU => {
          var jU;
          return (jU = (dU[UU] ? Fj : nj)[PU[UU]]) !== MK[3] && jU !== void MK[2] ? jU : -MK[0]
        },
        wj = (MK[2], yO[MK[8]])("d2lvNjQz"),
        qj = (MK[2], yO[MK[8]])("amtsa2plZndu"),
        uj = [
          [(MK[2], yO[MK[8]])("aW9qZndlODNq"), "2"],
          [(MK[2], yO[MK[8]])("a3Bq"), "4"],
          [(MK[2], yO[MK[8]])("dXJocmZm"), "5"]
        ],
        Aj = [
          [(MK[2], yO[MK[8]])(MK[89] + MK[88]), MK[122]],
          [(MK[2], yO[MK[8]])(MK[89] + "w="), MK[39]]
        ],
        lj = (MK[2], yO[MK[8]])("eTR5bnM="),
        Jj = (MK[2], yO[MK[8]])("aHRleWpldA=="),
        Wj = (MK[2], yO[MK[8]])("c2RmbGpneGxmY2pr"),
        aj = [
          [(MK[2], yO[MK[8]])("a3NhZmR1"), MK[92]],
          [(MK[2], yO[MK[8]])("ZGZnYWFzZGFz"), MK[8]],
          [Wj, MK[90]],
          [(MK[2], yO[MK[8]])("bGFzZWRraGFz"), MK[37]],
          [(MK[2], yO[MK[8]])("cW16ZjhrM24="), MK[31]]
        ],
        zj = [
          [lj, MK[47]],
          [Jj, MK[78]],
          [(MK[2], yO[MK[8]])("bmI3ZnEy"), MK[29]]
        ],
        fj = (MK[2], yO[MK[8]])("bGtxM20="),
        tj = (MK[2], yO[MK[8]])("bWtxN3" + MK[88]),
        Hj = ["mk:tw", "mk:jf"],
        Dj = ((...UU) => {
          UU[MK[1]] = MK[2];
          try {
            return UU[-MK[91]] = MK[6], (UU[-MK[91]] = FU[(MK[2], yO[MK[8]])("V2ViU29ja2V0")]) === MK[3] || UU[-MK[91]] === void MK[2] ? void MK[2] : UU[-MK[91]][MK[85] + MK[86]]
          } catch {
            return MK[6]
          }
        })(),
        Rj = ["send", "close", "addEventListener", "removeEventListener", MK[96] + MK[95] + MK[90]],
        Lj = ["onmessage", "onopen", "onclos" + MK[33], "onerro" + MK[92]];
      let Sj = MK[11];
      const cj = (...UU) => {
          UU[MK[1]] = MK[2];
          const eU = jU();
          eU === MK[3] || Sj || (Sj = HU((() => {
            if (Dj !== MK[6] && (MK[2], yO.J)(eU) !== Dj) return MK[21];
            for (let UU = MK[2]; UU < Rj[MK[1]]; UU++)
              if ((MK[2], yO[MK[81]])(yO[MK[93]], eU, [Rj[UU]])) return MK[21];
            for (let UU = MK[2]; UU < Lj[MK[1]]; UU++)
              if (eU[Lj[UU]] !== MK[3] && eU[Lj[UU]] !== MK[6]) return MK[21];
            return MK[11]
          })))
        },
        Nj = (MK[2], yO[MK[8]])("RXZlbnQ=");
      let Xj = nn[MK[94]][MK[114]],
        oj = MK[2];
      const Ej = () => oj++ === MK[28] ? (oj = MK[2], lU(MK[11]) ? nn[MK[111]].CheckFuncHit : MK[2]) : MK[2],
        Bj = (MK[2], yO[MK[39]])(MK[3]),
        Zj = nU[MK[1]];
      for (let TU = MK[2]; TU < Zj; TU++) {
        const UU = (MK[2], yO[MK[81]])(yO.$, nU, [TU]);
        Bj[TU] = UU >= 99 && UU <= 122 ? UU : MK[2]
      }
      const rj = (...UU) => {
          return UU[MK[1]] = MK[4], typeof UU[MK[2]] === MK[79] + MK[80] && (MK[2], yO[MK[81]])(yO.R, UU[MK[0]], [(jU = UU[MK[2]], (0, yO.n)(yO.z, jU, []))]) !== MK[3];
          var jU
        },
        Yj = new RegExp("^function dispatchEvent\\(\\) \\{\\s*\\[native code\\]\\s*\\}$", ""),
        Ij = new RegExp("^function now\\(\\) \\{\\s*\\[native code\\]\\s*\\}$", ""),
        Gj = [
          [kK["Dispat" + MK[95] + MK[90]], () => !rj(EventTarget[MK[85] + MK[86]][MK[96] + MK[95] + MK[90]], Yj)],
          [kK.PerformanceNow, () => !rj(performance[MK[98]], Ij)],
          [kK["DateNo" + MK[97]], () => !rj(Date[MK[98]], Ij)]
        ],
        hj = (MK[2], yO[MK[39]])(MK[3]);
      let Vj = MK[2];
      const yj = (MK[2], yO[MK[39]])(MK[3]),
        ij = {
          stackCheck: () => {
            let UU = MK[3];
            const jU = iK((() => (UU = AU(MK[21]), UU !== MK[3])));
            return UU !== MK[3] && JU === MK[3] && (JU = (MK[2], VK[MK[8]])(UU[MK[35]], UU[MK[36]])), jU
          },
          [MK[100] + MK[101]]: () => {
            const UU = xU();
            if (UU === MK[4]) return MK[4];
            if (NU[wj]) return MK[7];
            const jU = QK((() => FU[qj] ? MK[23] : MK[2]));
            return jU !== MK[2] ? jU === MK[23] ? MK[23] : MK[2] : UU === gK ? MK[2] : UU === MK[41] ? MK[41] : (RU(), eU = Function[MK[85] + MK[86]], nU = MK[107], OU = (...UU) => (UU[MK[1]] = MK[0], UU[MK[2]].writable !== MK[21]), iK((() => {
              const UU = Object.getOwnPropertyDescriptor(eU, nU);
              return void 0 !== UU && OU(UU)
            })) ? MK[66] : MK[2]);
            var eU, nU, OU
          },
          indexPassReplaced: CU,
          [MK[102] + "tSubChanged"]: () => {
            if (bU === kU || QU) return MK[11];
            const UU = sU();
            return UU !== kU && UU !== bU
          },
          held: (...UU) => {
            vK(UU[MK[1]] = MK[2], UU[MK[99]] = Zj);
            for (let jU = MK[2]; jU < Gj[MK[1]] + Vj; jU++) {
              const eU = jU < Gj[MK[1]] ? Gj[jU] : hj[jU - Gj[MK[1]]];
              eU[MK[2]] < UU[MK[99]] && HU(eU[MK[0]]) && (UU[MK[99]] = eU[MK[2]])
            }
            return UU[MK[99]] < Zj ? Bj[UU[MK[99]]] : MK[2]
          },
          Np: () => vU ? le.y : MK[44],
          [MK[104] + MK[105] + "Subs"]: (...UU) => {
            UU[MK[1]] = MK[2];
            const jU = TU[MK[103]].jH[MK[104] + MK[105]];
            return typeof jU === MK[106] && jU > MK[2] ? jU > MK[72] ? MK[72] : jU : MK[2]
          },
          ["getCom" + MK[121]]: () => {
            var UU;
            Uj = MK[2];
            for (let eU = MK[2]; eU < ZU; eU++) Kj(BU[eU], MK[21]);
            for (let eU = MK[2]; eU < uj[MK[1]]; eU++) NU[uj[eU][MK[2]]] && Kj(uj[eU][MK[0]], MK[21]);
            const jU = QK((() => yK(atob[MK[107]](), qU) ? MK[2] : MK[0]));
            jU === MK[0] && Kj(MK[40], MK[21]), RU();
            const nU = jU === gK ? gK : QK(((...UU) => {
              UU[MK[1]] = MK[2];
              const jU = Object.getOwnPropertyDescriptor(window, "atob");
              return jU === MK[6] ? gK : jU[MK[108]] !== MK[6] ? MK[0] : MK[2]
            }));
            nU === MK[0] && Kj(MK[52], MK[21]);
            const FU = nU === gK;
            for (let eU = MK[2]; eU < Aj[MK[1]] && !FU; eU++) NU[Aj[eU][MK[2]]] && Kj(Aj[eU][MK[0]], MK[21]);
            const OU = Uj > ZU;
            let pU = MK[3];
            ZU === MK[2] && (YU > MK[2] ? pU = rU[MK[2]] : hU ? pU = "fp" : OU || (pU = NU[lj] ? MK[47] : NU[Jj] ? MK[78] : MK[3]));
            for (let eU = MK[2]; eU < aj[MK[1]] && !FU; eU++) NU[aj[eU][MK[2]]] && Kj(aj[eU][MK[0]], MK[21]);
            const KU = Uj,
              TU = (MK[2], hK[MK[33]])(),
              wU = TU !== MK[3] && (MK[2], bj[MK[109]])(TU);
            wU && !FU && Kj(TU, MK[11]), mU && Kj("ix", MK[11]), EU && Kj("il", MK[11]);
            for (let eU = MK[2]; eU < YU; eU++) Kj(rU[eU], MK[21]);
            for (let eU = MK[2]; eU < zj[MK[1]]; eU++) NU[zj[eU][MK[2]]] && Kj(zj[eU][MK[0]], MK[21]);
            NU[fj] && Kj("mk:lk", MK[21]);
            const AU = ((...UU) => {
              UU[MK[1]] = MK[0];
              for (let jU = MK[2]; jU < Hj[MK[1]]; jU++)
                if (UU[MK[2]] === Hj[jU]) return Hj[jU];
              return MK[3]
            })(NU[tj]);
            if (AU !== MK[3] && Kj(AU, MK[21]), eU !== MK[3] && LU(eU.emitReplaced) === MK[21] && Kj("mk:em", MK[21]), Sj && Kj("3s", MK[11]), yO[MK[110]] && Kj("3b", MK[11]), RU(), DU && Kj("3d", MK[11]), FU && Kj("3g", MK[11]), TU === MK[3] || wU || Kj(TU, MK[11]), JU !== MK[3] && Kj(JU, MK[11]), tU === MK[3] && eU !== MK[3]) {
              const UU = LU(eU[MK[100] + "mMeshHitStac" + MK[109]]);
              typeof UU === MK[34] && (tU = (MK[2], VK[MK[111]])(UU, uU, uU[MK[1]] - MK[0]))
            }
            tU !== MK[3] && Kj(tU, MK[11]), WU === MK[3] && le[MK[40]] !== MK[3] && vK(WU = (MK[2], VK[MK[33]])(le[MK[40]]), aU = (MK[2], VK[MK[40]])(le[MK[40]], LU((() => le[MK[22]] === MK[3] ? MK[3] : (MK[2], yO[MK[113]])(le[MK[22]]))))), WU !== MK[3] && Kj(WU, MK[11]), aU !== MK[3] && Kj(aU, MK[11]), zU === MK[3] && typeof le[MK[112]] === MK[34] && vK(zU = (MK[2], VK[MK[103]])(le[MK[112]]), fU = (MK[2], VK[MK[39]])(le[MK[112]], LU((() => le[MK[37]] === MK[3] ? MK[3] : (MK[2], yO[MK[113]])(le[MK[37]]))))), zU !== MK[3] && Kj(zU, MK[11]), fU !== MK[3] && Kj(fU, MK[11]);
            const lU = (MK[2], VK[MK[109]])(le[MK[109]], le[MK[39]]);
            if (lU !== MK[3] && Kj(lU, MK[11]), Uj === MK[2]) return MK[3];
            if (pU === MK[3] && dU[MK[2]] && !(MK[2], ZK[MK[78]])(PU[MK[2]]))
              for (let eU = MK[0]; eU < KU; eU++)
                if (dU[eU] && (MK[2], ZK[MK[78]])(PU[eU])) {
                  const UU = PU[eU];
                  for (let jU = eU; jU > MK[2]; jU--) vK(PU[jU] = PU[jU - MK[0]], dU[jU] = dU[jU - MK[0]]);
                  vK(PU[MK[2]] = UU, dU[MK[2]] = MK[21]);
                  break
                } let HU = MK[2],
              SU = pU === MK[3] ? MK[2] : KU;
            if (SU > MK[2] && TU !== MK[3] && wU && !FU) {
              for (let UU = SU; UU > MK[2]; UU--) vK(PU[UU] = PU[UU - MK[0]], dU[UU] = dU[UU - MK[0]]);
              vK(PU[MK[2]] = TU, dU[MK[2]] = MK[11], HU = MK[0], SU++)
            }
            let cU = MK[2];
            if (jj++ % MK[4] === MK[0])
              for (let eU = MK[0]; eU < Uj; eU++) Tj(eU) < Tj(cU) && (cU = eU);
            const XU = PU[cU];
            (dU[cU] ? Fj : nj)[XU] = ej++;
            const oU = cU >= HU && cU < SU;
            if (!dU[cU] || XU === pU || cU === MK[2] && !oU) return XU === MK[90] ? (MK[2], ZK.H)(NU[Wj], ZK[MK[33]]) : XU;
            const IU = (UU = pU) !== MK[3] && UU !== void MK[2] ? UU : PU[MK[2]];
            return IU !== Oj && vK(Oj = IU, pj = (MK[2], yO[MK[39]])(MK[3])), pj[XU] ??= (MK[2], ZK[MK[93]])(XU, IU)
          }
        };
      let gj = nn[MK[94]][MK[114]];
      const Qj = () => Xj !== nn[MK[94]][MK[114]] ? Xj : gj;
      let Cj = MK[2],
        mj = MK[4],
        kj = MK[2],
        sj = MK[2];
      return {
        checks: ij,
        checkEvent: UU => {
          try {
            const jU = FU[Nj];
            if (typeof jU === MK[79] + MK[80] && !(UU instanceof jU) && !(MK[2], yO.C)(UU)) return Xj = nn[MK[94]].NotEvent, MK[2];
            if (UU.isTrusted === MK[11]) return MK[2];
            let eU = MK[2];
            for (const nU in UU) eU++;
            return eU < MK[68] ? (Xj = nn[MK[94]]["FewPropertie" + MK[8]], MK[2]) : Ej()
          } catch {}
          return MK[2]
        },
        checkPadCall: () => {
          try {
            return Ej()
          } catch {
            return MK[2]
          }
        },
        usedProp: Qj,
        watchHeld: (...UU) => {
          vK(UU[MK[1]] = MK[4], UU[-MK[117]] = MK[6]);
          const jU = SU((() => {
              UU[-MK[117]] = UU[MK[0]]()
            })),
            eU = UU[MK[2]] in yj ? yj[UU[MK[2]]] : yj[UU[MK[2]]] = Vj++;
          hj[eU] = [UU[MK[2]], () => !jU || UU[MK[0]]() !== UU[-MK[117]]]
        },
        yu: (...UU) => {
          UU[MK[1]] = MK[2];
          const jU = CU();
          return ((...UU) => {
            if (vK(UU[MK[1]] = MK[0], UU[-MK[115]] = MK[6], UU[MK[29]] = MK[6]), eU !== MK[3]) {
              const jU = LU(eU.Tu),
                nU = "v3" === jU ? MK[7] : "v5" === jU ? MK[28] : "v6" === jU ? MK[41] : MK[4];
              nU !== MK[4] && (mj = nU);
              const FU = LU(eU["inbuil" + MK[119] + MK[120]]);
              typeof FU === MK[106] && FU >= MK[2] && FU <= MK[70] && (FU | MK[2]) === FU && (kj = FU), vK(UU[-MK[115]] = LU(eU.reflectApplyHit), UU[MK[29]] = LU(eU.definerHit))
            }
            const jU = UU[MK[2]] ? MK[51] : "11" === UU[MK[29]] ? MK[70] : "13" === UU[MK[29]] ? MK[116] : UU[-MK[115]] !== MK[6] && UU[-MK[115]] !== MK[3] ? MK[4] : "10" === UU[MK[29]] ? MK[68] : "12" === UU[MK[29]] ? MK[59] : MK[2];
            jU !== MK[2] && (sj = jU)
          })(jU), Cj++ % 10 === MK[2] && (cj(), iK((() => !yK(FU[OU][MK[107]][MK[107]](), qU))) && (gj = gj === nn[MK[94]][MK[118]] ? nn[MK[94]][MK[118]] : nn[MK[94]].Fr), iK((() => !yK(FU[OU][MK[107]](), qU))) && (gj = nn[MK[94]][MK[118]])), {
            flags: jU ? nn[MK[111]].Butto : MK[2],
            values: [
              [nn[MK[109]].PhysicsVersion, mj],
              [nn[MK[109]]["Inbuil" + MK[119] + MK[120]], kj],
              [nn[MK[109]]["AltCom" + MK[121]], sj],
              [nn[MK[109]]["ProbeUsedPro" + MK[122]], Qj()]
            ]
          }
        }
      }
    };
    const PK = "[bloxd-wasm-client]";
    (0, xe.q)(rp.N);
    const dK = "bloxdWasmDownloadFailed",
      UT = fn.d,
      jT = "boot",
      eT = "playSources",
      nT = "wasmBuild",
      FT = "bloxd-wasm-playable-legacy",
      OT = 1048576,
      pT = 8 * OT,
      KT = 1006,
      TT = 1e3,
      wT = "You lost connection to the server.",
      qT = "general:lostConnection",
      uT = 1048576,
      AT = 5e3,
      lT = 100,
      JT = [2e3, 1e4, 3e4],
      WT = 3e4,
      aT = 1500;
    let zT = null,
      fT = null,
      tT = !1,
      HT = !1,
      DT = !1,
      RT = null,
      LT = null,
      ST = null,
      cT = null,
      NT = null,
      XT = null,
      oT = null;
    const ET = new class {
      constructor(UU, jU) {
        let eU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => performance.now();
        this.master = UU, this.soundOn = jU, this.now = eU, this.player = null, this.local = [], this.stopped = !1
      }
      get loaded() {
        return null !== this.player
      }
      get queued() {
        return this.local.length
      }
      preload(UU) {
        var jU;
        this.stopped || (null === (jU = this.player) || void 0 === jU || jU.preload(UU))
      }
      endSession() {
        var UU, jU;
        null === (UU = this.player) || void 0 === UU || UU.liftMuffle(), null === (jU = this.player) || void 0 === jU || jU.cancelPreload(), this.freeSounds()
      }
      freeSounds() {
        var UU;
        null === (UU = this.player) || void 0 === UU || UU.freeSoundsAfterGame()
      }
      load(UU) {
        if (null !== this.player || this.stopped) return;
        this.player = UU, UU.setMaster(this.master, this.soundOn);
        const jU = this.now(),
          eU = this.local;
        this.local = [];
        for (const FU of eU)
          if (!(FU.stopped || !FU.loop && jU - FU.at >= 300)) try {
            this.start(FU, UU, jU)
          } catch (nU) {
            console.error("[bloxd-wasm-client] a queued sound wouldn't start", nU)
          }
      }
      start(UU, jU, eU) {
        const {
          name: nU,
          pos: FU,
          ear: OU,
          maxHearDist: pU,
          refDistance: KU,
          loop: TU,
          fade: wU
        } = UU, qU = jU.playGame(nU, de(UU, eU), FU, OU, pU, KU, TU);
        if (UU.sound = qU, 1 !== UU.rate && qU.rate(UU.rate), null !== UU.panner && qU.setPannerAttr(UU.panner), null !== UU.moved && qU.setPosition(UU.moved), null !== UU.muffle && qU.setMuffle(UU.muffle), null !== wU && eU - wU.at < wU.ms) {
          const jU = Pe(this.master);
          jU > 0 ? qU.fade(0, UU.volume * jU, wU.at + wU.ms - eU) : qU.setRelativeVolume(UU.volume)
        }
      }
      onAudioEvent(UU, jU, eU, nU) {
        var FU, OU;
        return null === (FU = null === (OU = this.player) || void 0 === OU ? void 0 : OU.onAudioEvent(UU, jU, eU, nU)) || void 0 === FU || FU
      }
      applyListener(UU) {
        var jU;
        null === (jU = this.player) || void 0 === jU || jU.applyListener(UU)
      }
      playGame(UU, jU, eU, nU, FU, OU, pU) {
        if (this.stopped) return ve.b;
        if (this.player) return this.player.playGame(UU, jU, eU, nU, FU, OU, pU);
        const KU = this.now();
        this.local = this.local.filter((UU => !UU.stopped && (UU.loop || KU - UU.at < 300)));
        const TU = {
          name: UU,
          volume: Pe(jU),
          fade: null,
          pos: eU && [eU[0], eU[1], eU[2]],
          ear: nU && [nU[0], nU[1], nU[2]],
          maxHearDist: FU,
          refDistance: OU,
          loop: pU,
          rate: 1,
          panner: null,
          moved: null,
          muffle: null,
          at: KU,
          stopped: !1,
          sound: null
        };
        this.local.push(TU);
        const wU = {
          stop: () => {
            var UU;
            return TU.stopped = !0, null === (UU = TU.sound) || void 0 === UU || UU.stop(), wU
          },
          fade: (UU, jU, eU) => {
            if (TU.sound) return TU.sound.fade(UU, jU, eU), wU;
            const nU = Pe(this.master),
              FU = Pe(nU > 0 ? jU / nU : jU > 0 ? TU.volume : 0),
              OU = this.now(),
              pU = de(TU, OU);
            return TU.volume = FU, TU.fade = eU > 0 && pU !== FU ? {
              from: pU,
              at: OU,
              ms: eU
            } : null, wU
          },
          rate: UU => (TU.sound ? TU.sound.rate(UU) : TU.rate = UU, wU),
          getVolume: () => TU.sound ? TU.sound.getVolume() : TU.volume * Pe(this.master),
          getRelativeVolume: () => TU.sound ? TU.sound.getRelativeVolume() : TU.volume,
          setRelativeVolume: UU => (TU.sound ? TU.sound.setRelativeVolume(UU) : (TU.volume = Pe(UU), TU.fade = null), wU),
          setPannerAttr: UU => (TU.sound ? TU.sound.setPannerAttr(UU) : TU.panner = {
            ...UU
          }, wU),
          setPosition: UU => (TU.sound ? TU.sound.setPosition(UU) : TU.moved = [UU[0], UU[1], UU[2]], wU),
          setMuffle: UU => (TU.sound ? TU.sound.setMuffle(UU) : TU.muffle = UU, wU)
        };
        return wU
      }
      setMaster(UU, jU) {
        var eU;
        this.master = UU, this.soundOn = jU, null === (eU = this.player) || void 0 === eU || eU.setMaster(UU, jU)
      }
      stop() {
        var UU;
        this.stopped = !0, null === (UU = this.player) || void 0 === UU || UU.stopAll();
        for (const jU of this.local) jU.stopped = !0;
        this.local = []
      }
      resume() {
        this.stopped = !1
      }
    }((0, Je.d)(), !0);
    let BT = {
        wasm: "unknown",
        client: String(yj.b)
      },
      ZT = null,
      rT = !1,
      YT = () => {};

    function IT() {
      return new Promise((UU => {
        YT = jU => {
          rT = !0, UU(jU)
        }
      }))
    }
    let GT = IT(),
      hT = () => {};
    const VT = new Promise((UU => {
      hT = UU
    }));
    let yT, iT = null,
      gT = null,
      QT = null,
      CT = null;
    const mT = function(UU) {
      let {
        load: jU,
        coreReady: eU,
        prestartWorldgen: nU,
        markLoaded: FU
      } = UU;
      const OU = new Set,
        pU = function(UU, eU) {
          let nU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !0;
          return jU(UU).then((() => {
            nU() && FU({
              atMs: performance.now(),
              by: eU
            })
          }))
        };
      return {
        ahead: (UU, jU) => {
          const FU = pU(UU, "ahead", jU);
          OU.add(FU), FU.catch((() => {})).finally((() => {
            OU.delete(FU)
          })), eU().then((eU => {
            null !== eU && jU() && nU(UU)
          }))
        },
        forJoin: UU => {
          const jU = pU(UU, "join");
          return 0 === OU.size ? jU : jU.catch((() => pU(UU, "join")))
        }
      }
    }({
      load: UU => (0, dU.q)(ET, UU),
      coreReady: () => GT,
      prestartWorldgen: kT,
      markLoaded: WU.l
    });

    function kT(UU) {
      var jU;
      (function(UU) {
        const jU = (0, An.Nb)(UU);
        return "greenville" === jU ? !(0, An.Ib)(UU) : "classic" !== jU ? cK.has(jU) : !(0, ij.i)(UU) && !NK.has((0, An.Ib)(UU))
      })(UU) && (null === (jU = QT) || void 0 === jU || jU.prestart())
    }
    let sT = null,
      bT = null,
      MT = null,
      xT = null,
      vT = null,
      PT = null,
      dT = null,
      Uw = null,
      jw = null,
      ew = null,
      nw = null,
      Fw = null,
      Ow = null,
      pw = null,
      Kw = null,
      Tw = !1,
      ww = null,
      qw = null;
    async function uw() {
      const UU = qw;
      if (null !== UU) try {
        var jU, eU;
        await UU.ensure(null !== (jU = null === (eU = ww) || void 0 === eU ? void 0 : eU.joinedGlLook()) && void 0 !== jU ? jU : "classic")
      } catch (nU) {
        throw new dU.d(nU)
      }
    }
    const Aw = new Set,
      lw = new Set;

    function Jw(UU) {
      if (!Aw.has(UU)) {
        Aw.add(UU);
        for (const eU of lw) try {
          eU(UU)
        } catch (jU) {
          console.error(`${PK} a startup listener threw`, jU)
        }
      }
    }

    function Ww(UU) {
      Tw = !0, UU.isStopped || Jw("texturesIn")
    }
    let aw = 1,
      zw = -1 / 0;
    const fw = 1 << 25;
    let tw = -1 / 0,
      Hw = -1 / 0,
      Dw = !1,
      Rw = null,
      Lw = !1,
      Sw = !1,
      Nw = 0,
      Xw = 0,
      ow = null,
      Ew = !1;
    const Bw = {
      dropped: -1 / 0,
      pause: -1 / 0,
      backlog: -1 / 0
    };
    let Zw = 0,
      rw = 0,
      Yw = null,
      Iw = null,
      Gw = null,
      hw = null;
    const Vw = new WeakMap;
    let yw = null,
      iw = null,
      gw = !1,
      Qw = null,
      Cw = null,
      mw = null,
      kw = null,
      sw = null,
      bw = null,
      Mw = 0;
    const xw = new Set;
    let vw = 0,
      Pw = 0,
      dw = 0,
      Uq = null,
      jq = null,
      eq = null,
      nq = null,
      Fq = -1 / 0,
      Oq = -1 / 0,
      pq = null;
    const Kq = new Set;
    let Tq = !1,
      wq = null;
    const qq = new Map,
      uq = new Set;
    let Aq = !1,
      lq = null;
    const Jq = {
      adapter: null,
      boundAtMs: null,
      indirectHangs: null,
      restoresSkipped: null
    };
    let Wq = null,
      aq = !1,
      zq = UU => (UU[0] !== nK.c.Board && UU[0] !== nK.c.Leaderboard || (aq = !0), [0, 0]),
      fq = () => {},
      tq = () => {},
      Hq = null,
      Dq = null;
    const Rq = new class {
      constructor(UU) {
        this.reached = UU, this.next = 1
      }
      observe(UU) {
        if (!(UU < this.next)) {
          for (; this.next <= UU;) this.next *= 2;
          this.reached(UU)
        }
      }
    }((UU => {
      console.warn(`${PK} chunk cancels from the server this session: ${UU}`)
    }));
    let Lq = 1,
      Sq = null,
      cq = null,
      Nq = null,
      Xq = null,
      oq = null,
      Eq = null,
      Bq = null,
      Zq = null,
      rq = null,
      Yq = !1,
      Iq = !1,
      Gq = 0;
    const hq = new class {
      constructor() {
        this.join = null, this.marked = 0
      }
      take(UU, jU) {
        let {
          activated: eU,
          joining: nU,
          joined: FU
        } = jU;
        if (null !== eU && eU !== this.join && (this.join = eU, this.marked = 0), null === this.join || (null === nU ? !FU : nU !== this.join)) return 0;
        const OU = UU & AF & ~this.marked;
        return this.marked |= OU, OU
      }
    };
    let Vq = null,
      yq = !1,
      iq = null,
      gq = null;
    const Qq = new qF.b(new Rn.b),
      Cq = new uF.b(new Rn.b, {
        request: UU => requestAnimationFrame(UU),
        cancel: UU => {
          cancelAnimationFrame(UU)
        }
      }, (() => {
        kq && (document.removeEventListener("visibilitychange", Al), window.removeEventListener("pagehide", ll))
      }));
    let mq = !1,
      kq = !1,
      sq = "",
      bq = null;
    const Mq = new class {
      constructor(UU) {
        this.game = null, this.firstSeen = void 0, this.firstSeen = !UU
      }
      get watching() {
        return null !== this.game
      }
      joined(UU) {
        this.firstSeen ? UU !== this.game && (this.game = null) : null !== UU && (this.firstSeen = !0, this.game = UU)
      }
      frame(UU, jU) {
        const eU = this.game;
        return null === eU ? null : UU === eU ? (this.game = null, null) : function(UU) {
          const jU = Fn.X.PlayerBound | Fn.Y.PlayerChunk;
          return (UU & jU) === jU
        }(jU) ? (this.game = null, eU) : null
      }
    }(lF.f);
    let xq = null,
      vq = !1,
      Pq = !1;
    const dq = new class {
        constructor(UU) {
          let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Qe.i;
          this.Au = UU, this.hidden = jU, this.countdown = null, this.stuckJoins = 0, this.stuck = null, this.restoringShown = !1, this.published = null
        }
        join(UU) {
          this.end(), this.countdown = new Qe.d(15e3, (() => {
            this.countdown = null, this.stuckJoins++, this.show(this.stuckJoins > 2 ? "reload" : "retry")
          }), (() => this.hidden() || !UU()))
        }
        shown() {
          this.stuckJoins = 0, this.end()
        }
        end() {
          var UU;
          null === (UU = this.countdown) || void 0 === UU || UU.stop(), this.countdown = null, this.show(null)
        }
        restoring(UU) {
          this.restoringShown = UU, this.show(this.stuck)
        }
        show(UU) {
          this.stuck = UU;
          const jU = this.restoringShown ? null : UU;
          jU !== this.published && (this.published = jU, this.Au(jU))
        }
      }((UU => {
        TU.m.Au(WU.e, UU)
      })),
      Uu = new class {
        constructor(UU) {
          this.Au = UU, this.lossPending = !1, this.undrawnSinceMs = null, this.lastFrameMs = 0, this.shown = !1, this.held = !1, this.watched = new WeakSet
        }
        isShown() {
          return this.shown
        }
        deviceLost() {
          this.lossPending = !0
        }
        watch(UU, jU) {
          this.watched.has(UU) || (this.watched.add(UU), UU.addEventListener("webglcontextlost", (() => {
            jU() && this.deviceLost()
          })), UU.addEventListener("webglcontextrestored", (() => {
            jU() && (this.lossPending = !1)
          })))
        }
        frame(UU, jU, eU) {
          (0, De.d)(UU) && (this.lossPending = !1);
          const nU = eU - this.lastFrameMs;
          this.lastFrameMs = eU, this.lossPending && jU && (0, De.i)(UU) ? (null === this.undrawnSinceMs || nU > 1e3) && (this.undrawnSinceMs = eU) : this.undrawnSinceMs = null, this.show(this.held || null !== this.undrawnSinceMs && eU - this.undrawnSinceMs >= 2e3)
        }
        hold(UU) {
          this.held = UU, this.show(UU || this.shown)
        }
        stop() {
          this.held = !1, this.lossPending = !1, this.undrawnSinceMs = null, this.show(!1)
        }
        show(UU) {
          UU !== this.shown && (this.shown = UU, this.Au(UU))
        }
      }((UU => {
        TU.m.Au(WU.k, UU), dq.restoring(UU)
      })),
      ju = new class {
        constructor(UU) {
          let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => performance.now();
          this.Hu = UU, this.now = jU, this.lostAtMs = null, this.asked = !1, this.lastRestore = null, this.watched = new WeakSet
        }
        watch(UU, jU) {
          this.watched.has(UU) || (this.watched.add(UU), UU.addEventListener("webglcontextlost", (() => {
            jU() && this.contextLost()
          })), UU.addEventListener("webglcontextrestored", (() => {
            jU() ? this.contextRestored() : (this.take(), this.lastRestore = null)
          })))
        }
        frame(UU, jU) {
          (0, De.i)(UU) && jU && null !== this.lostAtMs && this.now() - this.lostAtMs >= 1e3 && (this.asked = !0)
        }
        contextLost() {
          null === this.lostAtMs && (this.lostAtMs = this.now(), this.asked = !1)
        }
        unheldRestore(UU) {
          const jU = this.lastRestore;
          return null !== jU && UU - jU.atMs < 3e4 ? jU : null
        }
        contextRestored() {
          const UU = this.take();
          if (null === UU) this.lastRestore = null;
          else {
            var jU, eU;
            const nU = this.unheldRestore(UU.lostAtMs);
            this.lastRestore = {
              atMs: this.now(),
              firstLostAtMs: null !== (jU = null === nU || void 0 === nU ? void 0 : nU.firstLostAtMs) && void 0 !== jU ? jU : UU.lostAtMs,
              asked: null !== (eU = null === nU || void 0 === nU ? void 0 : nU.asked) && void 0 !== eU && eU || UU.asked
            };
            const FU = UU.asked ? "restore_context" : "natural";
            this.Hu(`webgl_restored_${FU}_${UU.delay}`, `WebGL2 context restored (${FU}, wasm)`)
          }
        }
        gaveUp() {
          const UU = this.take();
          if (null !== UU) {
            var jU;
            const eU = this.unheldRestore(UU.lostAtMs),
              nU = null === eU ? UU.delay : (0, Le.k)(this.now() - eU.firstLostAtMs),
              FU = UU.asked || null !== (jU = null === eU || void 0 === eU ? void 0 : eU.asked) && void 0 !== jU && jU ? "restore_tried" : "restore_untried";
            this.Hu(`webgl_rejoin_${FU}_${nU}`, "WebGL2 context not restored: rejoining (wasm)")
          }
          this.lastRestore = null
        }
        take() {
          const UU = this.lostAtMs;
          return null === UU ? null : (this.lostAtMs = null, {
            lostAtMs: UU,
            delay: (0, Le.k)(this.now() - UU),
            asked: this.asked
          })
        }
      }(bn.reportRenderRecovery),
      eu = new class {
        constructor(UU) {
          var jU, eU, nU, FU;
          this.deps = UU, this.firstLostAtMs = null, this.lastLostAtMs = 0, this.heldReload = null, this.generation = 0, this.watched = new WeakSet, this.pageHideWatched = !1, this.storage = void 0, this.now = void 0, this.wallNow = void 0, this.setTimer = void 0, this.storage = null !== (jU = UU.storage) && void 0 !== jU ? jU : mU.h, this.now = null !== (eU = UU.now) && void 0 !== eU ? eU : performance.now.bind(performance), this.wallNow = null !== (nU = UU.wallNow) && void 0 !== nU ? nU : Date.now, this.setTimer = null !== (FU = UU.setTimer) && void 0 !== FU ? FU : (UU, jU) => {
            setTimeout(UU, jU)
          }
        }
        watch(UU, jU) {
          this.watched.has(UU) || (this.watched.add(UU), UU.addEventListener("webglcontextlost", (() => {
            jU() && this.lost()
          })), UU.addEventListener("webglcontextrestored", (() => {
            this.restored()
          })), this.pageHideWatched || (this.pageHideWatched = !0, window.addEventListener("pagehide", (() => {
            this.pageHide()
          })), document.addEventListener("visibilitychange", (() => {
            this.pageHide(!document.hidden)
          }))))
        }
        lost() {
          const UU = this.now();
          null === this.firstLostAtMs && (this.firstLostAtMs = UU, this.writeMarker({
            lostAt: this.wallNow()
          })), this.lastLostAtMs = UU, null === this.heldReload && this.generation++
        }
        restored() {
          if (null === this.firstLostAtMs || null !== this.heldReload) return;
          const UU = this.now(),
            jU = ++this.generation;
          this.setTimer((() => {
            jU === this.generation && this.end("restored", UU)
          }), 3e4)
        }
        reload(UU) {
          let jU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          if (null !== this.heldReload) return;
          if (null === this.firstLostAtMs && (jU ? this.lastLostAtMs = this.now() : this.lost()), this.deps.probe()) return this.end("cleared_reload"), void UU();
          this.heldReload = UU, this.deps.hold(!0);
          const eU = ++this.generation,
            nU = () => this.lastLostAtMs + ze.d + 5e3,
            FU = () => {
              this.setTimer(OU, Math.max(0, Math.min(5e3, nU() - this.now())))
            },
            OU = () => {
              eU === this.generation && (this.deps.probe() ? this.release("cleared_reload", UU) : this.now() >= nU() ? this.release("gave_up", UU) : FU())
            };
          FU()
        }
        releaseNow() {
          null !== this.heldReload && this.release("gave_up", this.heldReload)
        }
        forget() {
          null !== this.firstLostAtMs && this.clear()
        }
        pageHide() {
          let UU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          if (null === this.firstLostAtMs) return;
          const jU = (0, oe.f)(this.storage);
          null !== jU && this.writeMarker(UU ? {
            lostAt: jU.lostAt
          } : {
            ...jU,
            leftAt: this.wallNow()
          })
        }
        release(UU, jU) {
          this.end(UU), jU()
        }
        end(UU) {
          let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.now();
          const eU = this.firstLostAtMs;
          if (this.clear(), null !== eU) {
            const {
              code: nU,
              message: FU
            } = (0, oe.j)(UU, jU - eU);
            this.deps.Hu(nU, FU)
          }
        }
        clear() {
          this.firstLostAtMs = null, this.generation++, null !== this.heldReload && (this.heldReload = null, this.deps.hold(!1)), this.storage.removeItem(oe.b)
        }
        writeMarker(UU) {
          this.storage.setItem(oe.b, UU)
        }
      }({
        Hu: bn.reportRenderRecovery,
        probe: () => Ee("rust_webgl1" === (0, rp.N)()),
        hold: UU => {
          Uu.hold(UU)
        }
      });
    let nu = !1,
      Fu = !0,
      Ou = null,
      pu = null,
      Ku = 0,
      Tu = !1,
      wu = !1,
      qu = null,
      uu = null,
      Au = null,
      lu = !1,
      Ju = null,
      Wu = 0;

    function au() {
      if (null === Sq) return null;
      const {
        canvas: UU,
        element: jU,
        backend: eU
      } = Sq, nU = {
        canvas: jU,
        renderer: Me.c[eU]
      };
      return UU === jU ? nU : {
        ...nU,
        contextEvents: UU,
        noVideo: "the game canvas was transferred to an OffscreenCanvas (iOS mid frames)",
        backing: UU
      }
    }

    function zu() {
      return ST ??= Promise.all([eU.e(219), eU.e(110), eU.e(125), eU.e(296), eU.e(315), eU.e(200), eU.e(295), eU.e(132), eU.e(294), eU.e(116), eU.e(61), eU.e(199), eU.e(352), eU.e(87)]).then((() => eU(55708))).then((UU => (LT = UU, Object.assign(globalThis, {
        bloxdPreviewPage: UU.pagePreviews()
      }), UU)), (UU => {
        throw ST = null, UU
      })), ST
    }

    function fu() {
      return RT ??= eU.e(85).then((() => eU(56704))).catch((UU => {
        throw RT = null, new dU.d(UU)
      })), RT
    }
    class tu {
      constructor() {
        this.client = "wasm", this.host = null
      }
      open(UU) {
        return null !== this.host ? UU(this.host) : zu().then((jU => (this.host ??= new jU.WasmPreviewHost(jU.pagePreviews()), UU(this.host))))
      }
      openMob(UU) {
        return this.open((jU => jU.openMob(UU)))
      }
      openPet(UU) {
        return this.open((jU => jU.openPet(UU)))
      }
      openMobLineup(UU) {
        return this.open((jU => jU.openMobLineup(UU)))
      }
      openCharacter(UU, jU) {
        return this.open((eU => eU.openCharacter(UU, jU)))
      }
    }

    function Hu() {
      DT || (DT = !0, Dp.i.setHost(new tu), (0, Pn.p)(), Wp.h.setFollower(IA), Object.assign(globalThis, {
        bloxdPreviews: Dp.i
      }))
    }

    function Du() {
      zu().then((UU => {
        UU.pagePreviews().prefetch()
      }), (() => {}))
    }

    function Ru() {
      let UU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      if (HT) return;
      HT = !0, nu = "play" === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "shell"), Fu = !nu, console.info(`${PK} starting`), nu && !(0, Ln.f)(window.location.pathname) || ql(), tT || (tT = !0, (0, WU.fb)(new ke(bu, eA, au)), (0, lU.p)(new se), (0, WU.eb)(new be((() => performance.now() - zw))), (0, WU.W)()), nu && TU.m.subscribe("appManagerUpdated|gameState", su), Hu(), (0, bn.setCrashScreen)(El), (0, np.h)(), (0, le.q)();
      let jU = null;
      try {
        jU = bK("93znq5y0zk6", (() => {
          var UU, jU;
          return null !== (UU = null === (jU = iT) || void 0 === jU ? void 0 : jU.ws) && void 0 !== UU ? UU : null
        }), UU, "towscqfgxz")
      } catch (nU) {
        console.error(`${PK} probes`, nU)
      }
      const eU = function() {
        const UU = (0, GO.l)(),
          jU = (0, GO.i)();
        let eU = !1;
        return nU => {
          UU && !eU && (eU = !0, (0, bn.reportStaleBuildReload)(UU, jU, nU))
        }
      }();
      hA(), nu || function() {
        const UU = function(UU) {
          var jU;
          const eU = new URLSearchParams(UU),
            nU = eU.get("game");
          return nU ? {
            game: nU,
            lobby: null !== (jU = eU.get("lobby")) && void 0 !== jU ? jU : null
          } : null
        }(window.location.search);
        if (UU) return (0, ij.i)(UU.game) && hA().request(), void Nu(UU.game, UU.lobby);
        const jU = new URLSearchParams(window.location.search).get("ws");
        if (!jU) return;
        GT.then((UU => {
          UU && async function(UU, jU) {
            try {
              await (0, dU.m)(UU), Qw = KA(new WebSocket(jU)), null !== Qw && ap.c.setGame(null), Su()
            } catch (nU) {
              console.error(`${PK} ?ws=${jU} did not attach`, nU)
            }
          }(UU, jU)
        }))
      }(), qu = jU, Lu(jU, eU)
    }

    function Lu(UU, jU) {
      (async function(UU) {
        var jU, nU, FU, OU, pU, KU;
        Wu > 0 && (EU = Wu, BU = performance.now(), LU = null, SU = null, NU = "previews", XU = null, oU = !1, (0, bn.setCrashCoreRecycles)(Wu));
        if ("undefined" === typeof WebAssembly) return RA("noWebAssembly", "unsupported", "This browser has no WebAssembly"), null;
        const wU = (0, rp.fb)();
        let qU = await (0, rp.Y)();
        if (SA(qU) && (0, dj.e)(cA, Date.now(), dj.c)) {
          const UU = NA(qU, wU),
            jU = await async function(UU) {
              let {
                decline: jU,
                detail: eU,
                details: nU
              } = UU;
              console.warn(`${PK} ${eU}: waiting for a WebGL context`);
              const FU = performance.now(),
                OU = await hp({
                  sleep: (UU, jU) => (0, qe.c)(UU, jU).catch((() => {})),
                  repick: async () => {
                    const UU = await (0, rp.jb)();
                    return SA(UU) ? null : {
                      Jl: UU
                    }
                  },
                  showScreen: UU => {
                    const eU = (0, rj.k)("blockedAfterLoss" === jU ? "graphicsLost" : "noContext");
                    return hj({
                      ...eU,
                      cancel: nu ? eU.cancel : null
                    }, UU)
                  }
                }),
                pU = String(Math.round(performance.now() - FU));
              if (null === OU.picked) {
                const UU = OU.gaveUp ? "waited" : "left";
                return (0, bn.reportLoadRecovery)({
                  step: "noContext",
                  outcome: "gaveUp",
                  tries: OU.tries,
                  detail: `${eU}; ${UU}`,
                  details: {
                    ...nU,
                    waitedMs: pU
                  }
                }), OU.gaveUp ? {
                  gaveUp: !0
                } : ((0, Hj.g)("/"), null)
              }
              const {
                Jl: KU
              } = OU.picked;
              if (!(0, fn.G)(KU)) {
                var TU;
                const UU = null !== (TU = null === KU || void 0 === KU ? void 0 : KU.backend) && void 0 !== TU ? TU : "none";
                (0, bn.reportLoadRecovery)({
                  step: "noContext",
                  outcome: "recovered",
                  tries: OU.tries,
                  detail: eU,
                  details: {
                    ...nU,
                    backend: UU,
                    waitedMs: pU
                  }
                }), null !== KU && (0, rp.bb)(KU.backend)
              }
              return OU.picked
            }(UU);
          if (null === jU) return null;
          if ("gaveUp" in jU) return (0, bn.setCrashBackend)("unsupported"), RA("browser", UU.decline, UU.detail, {
            ...UU.details,
            afterWait: "true"
          }), null;
          qU = jU.Jl
        }
        const uU = await async function(UU, jU) {
          const eU = (0, fn.G)(UU) ? NA(UU, jU) : null;
          if (null === eU || void 0 === eU || !eU.retries) return UU;
          console.warn(`${PK} ${eU.detail}: picking again in ${LA} ms`), await new Promise((UU => {
            setTimeout(UU, LA)
          }));
          const nU = await (0, rp.jb)();
          if (!(0, fn.G)(nU)) {
            var FU;
            (0, bn.reportNoBackendRetry)("reprobed", eU.decline, eU.detail, {
              ...eU.details,
              backend: null !== (FU = null === nU || void 0 === nU ? void 0 : nU.backend) && void 0 !== FU ? FU : "none"
            }), null !== nU && (0, rp.bb)(nU.backend)
          }
          return nU
        }(qU, wU);
        if ((0, bn.setCrashBackend)((0, fn.G)(uU) ? "unsupported" : null !== (jU = null === uU || void 0 === uU ? void 0 : uU.backend) && void 0 !== jU ? jU : "none"), (0, fn.G)(uU)) return function(UU) {
          let {
            decline: jU,
            detail: eU,
            details: nU,
            retries: FU
          } = UU;
          if (FU && (0, Pj.m)()) return (0, bn.reportNoBackendRetry)("reload", jU, eU, nU), void EA(`${eU}, again after ${LA} ms`);
          RA("browser", jU, eU, FU ? {
            ...nU,
            afterReload: String(Pj.y)
          } : nU)
        }(NA(uU, wU)), null;
        if ((0, yF.k)("render")) try {
          const {
            startRenderDebug: UU
          } = await Promise.all([eU.e(110), eU.e(69)]).then((() => eU(7750)));
          UU(uU)
        } catch (gj) {
          console.warn("The render debug topic didn't load", gj)
        }
        if ((0, yF.k)("renderlite")) try {
          const {
            startRenderLite: UU
          } = await Promise.all([eU.e(350), eU.e(70)]).then((() => eU(56717)));
          Xq = UU(uU)
        } catch (gj) {
          console.warn("The renderlite debug topic didn't load", gj)
        }
        if ((0, yF.k)("stall")) try {
          const {
            startStallDebug: UU
          } = await eU.e(79).then((() => eU(56723)));
          oq = UU()
        } catch (gj) {
          console.warn("The stall debug topic didn't load", gj)
        }
        if ((0, yF.k)("spawn")) try {
          const {
            SpawnDebug: UU
          } = await eU.e(78).then((() => eU(56726)));
          Eq = new UU({
            position: UU => {
              const jU = (0, dU.i)();
              return !(null === jU || void 0 === jU || !jU.isCoreRunning) && jU.api.readPosition(jU.api.localId, UU)
            },
            chunkLoaded: (UU, jU, eU) => {
              var nU, FU;
              return null !== (nU = null === (FU = (0, dU.i)()) || void 0 === FU ? void 0 : FU.chunks.isLoaded(UU, jU, eU)) && void 0 !== nU && nU
            }
          })
        } catch (gj) {
          console.warn("The spawn debug topic didn't load", gj)
        }
        if ((0, yF.k)("playercount")) try {
          const {
            startPlayerCountDebug: UU
          } = await Promise.all([eU.e(351), eU.e(67)]).then((() => eU(56729)));
          UU()
        } catch (gj) {
          console.warn("The playercount debug topic didn't load", gj)
        }
        if ((0, yF.k)("renderprobe")) try {
          const {
            startRenderProbe: UU
          } = await eU.e(71).then((() => eU(56737)));
          UU(uU)
        } catch (gj) {
          console.warn("The renderprobe debug topic didn't load", gj)
        }
        if ("webgl" === (null === uU || void 0 === uU ? void 0 : uU.backend) && nu && "address" !== Pj.p.reason) {
          const UU = (0, rO.b)(uU);
          null !== UU && (0, Ue.e)(UU)
        }
        const lU = null !== (nU = null === uU || void 0 === uU ? void 0 : uU.backend) && void 0 !== nU ? nU : null;
        Jq.adapter = null !== (FU = null === uU || void 0 === uU ? void 0 : uU.adapter) && void 0 !== FU ? FU : null, Jq.boundAtMs = null, Jq.indirectHangs = null, Jq.restoresSkipped = null;
        const JU = !(0, fn.Kb)();
        null === uU || (0, fn.Y)(uU.reason) || console.info(`${PK} drawing with ${uU.backend}: ${uU.reason}`);
        const aU = (0, rp.M)();
        rU("previews"), hT(!0), (0, dU.u)((UU => {
          try {
            null !== lU && (Hq = UU.startSkyFeed, rA(), function(UU) {
              var jU, eU;
              zq = UU.rasterText, mw = UU.setTextLocalPlayer, UU.setTextLocalPlayer(null !== (jU = null === (eU = Cw) || void 0 === eU ? void 0 : eU.info.playerDbId) && void 0 !== jU ? jU : null), fq = UU.drainTextRerasters, tq = UU.loadTextIcons, UU.warmText((() => Yq)), UU.textChanged(aq), Yq && setTimeout(tq, 0)
            }(UU), Dq = UU.startShellAnalytics, CA())
          } finally {
            wu || (Bq = UU.followMenuPrefs({
              setSoundPrefs: FA,
              setEnvPrefs: OA,
              setUiPrefs: nA,
              setLookPrefs: pA
            }), Zq = UU.watchTouchWalkKeys(dU.i))
          }
        })), (0, dU.n)(ET).catch((UU => {
          console.warn(`${PK} the game code did not load: a join asks again`, UU)
        }));
        const zU = (0, rp.v)(uU);
        zU.catch((() => {}));
        const fU = "webgl" === lU ? (0, vp.g)() : null;
        null !== fU && (0, vp.e)(fU).catch((UU => {
          console.warn(`${PK} WebGL2's ${fU} look did not download: a join asks again`, UU)
        }));
        let tU, HU;
        const DU = (0, pF.b)();
        "loading" === (0, Qj.A)() && (IU(), rU("load"));
        try {
          const UU = null === lU ? null : await (await zu()).pagePreviews().beginSession();
          tU = function(UU) {
              const jU = null !== UU && void 0 !== UU ? UU : document.createElement("canvas");
              jU.id = "wasm-game-canvas", (0, mp.p)();
              const eU = (0, me.d)(),
                nU = (0, me.h)(eU);
              jU.style.cssText = "position:absolute;top:0;left:0;display:block;touch-action:none;outline:none;background:#000", (0, Cp.e)(jU, nU), (0, me.c)(jU, eU), jU.width = nU.bufferWidth, jU.height = nU.bufferHeight;
              const FU = document.createElement("div");
              return FU.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;overflow:hidden", FU.append(jU), Mu(FU, Fu), Ou = FU, document.body.append(FU), jU
            }(UU), HU = vF(tU, DU, "webgl" === lU, null === UU && null === (0, rp.S)()), pu = {
              surface: HU,
              backend: lU
            }, ju.watch(HU, Ll), eu.watch(HU, Ll),
            function(UU) {
              if (Il.has(UU)) return;
              Il.add(UU), UU.addEventListener("webglcontextlost", (() => {
                var jU;
                if (!Yl(UU)) return;
                const eU = null !== hw && fl(),
                  nU = null === (jU = window.bloxdRenderDebug) || void 0 === jU ? void 0 : jU.vaos;
                setTimeout((() => {
                  var UU, jU, FU, OU, pU;
                  null === (UU = Xq) || void 0 === UU || UU.glContextLost(eU, nU, null !== (jU = null !== (FU = !1 === (null === (OU = cT) || void 0 === OU ? void 0 : OU.isStopped) ? cT.addDistanceInUse() : null) && void 0 !== FU ? FU : null === (pU = rl()) || void 0 === pU ? void 0 : pU.horizontal) && void 0 !== jU ? jU : null)
                }), 0)
              }))
            }(HU);
          const jU = HU;
          Uu.watch(HU, (() => Yl(jU)))
        } catch (Cj) {
          return VU("fetch"), await vl({
            site: nT,
            error: Cj
          }, (() => {
            (0, bn.showUnsupported)((0, rj.s)("fetch"), SK.f.fetch, `the previews did not load: ${String(Cj)}`)
          })), null
        }
        let RU;
        IU(), rU("loading" === (0, Qj.A)() ? "load" : "build");
        try {
          RU = await zU
        } catch (Cj) {
          return VU("fetch"), await vl({
            site: nT,
            error: Cj
          }, (() => {
            (0, bn.showUnsupported)((0, rj.s)("fetch"), SK.f.fetch, `the ${null!==lU&&void 0!==lU?lU:"client"} build did not load: ${String(Cj)}`)
          })), null
        }
        const cU = (0, rp.o)(),
          ZU = !cU && !0 !== mU.h.getItem(dK),
          GU = !cU && "loading" === (0, Qj.A)();
        rU("load"), await (0, Yp.b)(RU, {
          reloadFailedDownload: ZU
        }), GU && !(0, Qj.R)() && await (0, Yp.b)(RU, {
          reloadFailedDownload: ZU
        });
        let hU = !1,
          yU = !1;
        const iU = (0, Qj.t)();
        if (!(0, Qj.R)() && ("compile" === iU || "instantiate" === iU) && (0, Qj.L)()) {
          const UU = (0, Qj.k)();
          console.warn(`${PK} the wasm client did not ${iU} here (${UU}): loading it again`);
          const jU = await async function(UU) {
            let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ip,
              eU = !1,
              nU = 0;
            for (const FU of jU) {
              if (!UU.retryable()) break;
              if (UU.outOfMemory() && (eU = !0, "spent" === UU.stepDownMemory())) return {
                recovered: !1,
                tries: nU,
                outOfMemory: eU,
                spent: !0
              };
              if (await UU.sleep(FU), nU++, await UU.retry()) return {
                recovered: !0,
                tries: nU,
                outOfMemory: eU,
                spent: !1
              }
            }
            return eU ||= UU.outOfMemory(), {
              recovered: !1,
              tries: nU,
              outOfMemory: eU,
              spent: !1
            }
          }({
            sleep: UU => (0, qe.c)(UU),
            outOfMemory: () => (0, pn.c)((0, Qj.q)()),
            retryable: Qj.L,
            stepDownMemory: () => "instantiate" !== (0, Qj.t)() || !BA() || (0, Cn.v)() ? "none" : "halve" === (0, Cn.r)() ? "halved" : "spent",
            retry: Yp.d
          });
          hU = jU.outOfMemory, yU = jU.spent;
          const {
            tries: eU,
            recovered: nU
          } = jU, FU = nU ? UU : (0, Qj.k)();
          (0, bn.reportLoadRecovery)({
            step: "load",
            stage: iU,
            oom: hU,
            outcome: nU ? "recovered" : "gaveUp",
            tries: eU,
            detail: FU
          })
        }
        LU ??= performance.now();
        const gU = BT;
        if (!(0, Qj.R)()) {
          (0, Qj.N)() && "compile" !== iU && "instantiate" !== iU && mU.h.setItem(dK, !0);
          const UU = (0, Qj.t)();
          if (VU("instantiate" === UU || null === UU ? `instantiate_${YU((0,Qj.q)())}` : UU), "call" === UU) ol({
            site: Dn.v,
            error: (0, Qj.q)(),
            header: null
          }, gU);
          else {
            const jU = null !== UU && void 0 !== UU ? UU : "instantiate",
              eU = () => {
                (0, bn.showUnsupported)((0, rj.s)(jU), SK.f[jU], (0, Qj.k)())
              },
              nU = "compile" === iU || "instantiate" === iU ? iU : UU;
            if ("compile" === nU || "instantiate" === nU) {
              const UU = hU || (0, pn.c)((0, Qj.q)());
              if (nu && (UU && BA() ? !yU && "spent" !== (0, Cn.r)(Date.now(), !0) : (0, Pj.m)())) {
                const jU = (0, Qj.k)();
                return (0, bn.reportLoadReload)((0, rj.s)(nU), SK.f[nU], jU), EA(`the wasm client ${UU?"ran out of memory to":"did not"} ${nU} here (${jU})`), null
              }(0, bn.showUnsupported)(UU ? "memory" : (0, rj.s)(nU), SK.f[nU], (0, Qj.k)())
            } else if ("fetch" === jU) {
              const UU = [RU.url().href, xj.g.url().href];
              await vl({
                site: nT,
                error: (0, Qj.k)(),
                urls: UU
              }, (() => {
                eU()
              }))
            } else eU()
          }
          return null
        }
        0 === Wu && (0, mj.E)(RU.url()) && (0, bn.reportUnstreamedCoreLoad)();
        const CU = (0, Qj.D)();
        let kU, sU = gU;
        rU("core");
        try {
          sU = {
            ...gU,
            wasm: CU.RA()
          };
          const {
            kA: UU
          } = RU.bindings, jU = UU.bC();
          if (jU !== nn.D) return VU("core_other"), ol({
            site: Dn.d,
            error: `core ABI ${jU}, page ABI ${nn.D}`,
            header: null
          }, sU), null;
          const [eU, nU] = (0, nn.Ee)();
          kU = new UU(eU, nU), uu = kU
        } catch (Cj) {
          return VU(`core_${YU(Cj)}`), ol({
            site: Dn.d,
            error: Cj,
            header: null
          }, sU), null
        }
        VU("ok"), BT = sU, ZT = RU.bindings;
        const bU = new Dn.i(kU, Qj.v, {
          onCrash: UU => {
            var jU;
            null === (jU = Xq) || void 0 === jU || jU.crashed(UU),
              function(UU, jU, eU, nU) {
                if ("webgpu" !== jU || (0, rp.g)()) return !1;
                const FU = function(UU) {
                  if (UU.site === Dn.e && (0, fn.N)(UU.error)) return "frames_refused";
                  return UU.site === UT && (0, fn.O)(UU.error) ? "start_failed" : null
                }(UU);
                if (null === FU) return !1;
                if (null !== (0, fn.Ab)(FU, nU, (0, Hn.e)(UU.error))) return (0, bn.countRenderLost)(FU, UU.error, Jq), !1;
                return ze.O.reloaded(null, !1), (0, bn.reportRenderReload)("webgpu", "start_failed" === FU ? 0 : 1, eU, {
                  cause: FU,
                  error: UU.error,
                  context: Jq,
                  session: Gl(null),
                  hiddenRestores: Ne.b.restored
                }), vA(), !0
              }(UU, lU, sU, JU) || ol(UU, sU)
          },
          onNetEvent: bA,
          onReconnectGrace: tA,
          onJoinPreloadEnded: fA,
          onCoreErrors: (UU, jU) => {
            var eU, nU;
            let FU, OU = 0;
            void 0 !== UU.find((UU => {
              let {
                code: jU
              } = UU;
              return jU === nn.M.RenderDeviceLost
            })) && ((0, rp.H)(), (0, fe.c)(), (0, Mj.k)((0, ze.o)((0, We.e)())), Uu.deviceLost(), "webgpu" === lU && ((0, Hn.h)(Wq), ze.O.lost(), OU = Ne.b.lost(ZT) ? Ne.b.restored : 0, FU = OU > 0 ? `hiddenRestore${OU}` : void 0)), null === (eU = Xq) || void 0 === eU || eU.coreErrors(UU);
            const pU = () => {
              (0, bn.reportCoreErrors)(UU, jU, sU, ((UU, jU) => {
                var eU, nU, FU;
                return UU === nn.M.EnvUnknownSky ? (0, bn.unknownSkyWords)(je.e.get("skyBox")) : UU === nn.M.RenderDeviceLost ? (0, bn.deviceLossWords)(jU, Jq.boundAtMs, performance.now(), OU, (0, Mj.i)()) : (0, ge.G)(null === (eU = Wq) || void 0 === eU ? void 0 : eU.Um(UU, jU), null !== (nU = null === (FU = ww) || void 0 === FU ? void 0 : FU.implInJoinedGame()) && void 0 !== nU ? nU : null)
              }), FU)
            };
            UU.some((UU => {
              let {
                code: jU
              } = UU;
              return jU === nn.M.EnvUnknownSky
            })) ? queueMicrotask(pU) : pU(), null === (nU = ww) || void 0 === nU || nU.coreErrors(UU)
          },
          onRenderReload: (UU, jU, eU) => {
            ! function(UU, jU, eU, nU, FU, OU) {
              var pU;
              if ((0, rp.g)()) return;
              const KU = jU === nn.jd.WEBGPU,
                TU = nU === nn.jd.PIPELINE_FAILED ? "pipeline_failed" : "lost",
                wU = nU === nn.jd.RESTORE_LOST,
                qU = (0, Hn.n)(Wq),
                uU = KU && "lost" === TU && function(UU) {
                  let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (0, ze.o)((0, We.e)()),
                    eU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
                  return !("hidden" !== jU || void 0 === UU || !(0, Le.v)(UU)) && (0, dj.e)(Se, eU, ce)
                }(null === qU || void 0 === qU ? void 0 : qU.message),
                lU = KU && (0, ze.s)(Jq.adapter, eU, "lost" === TU, wU && !uU);
              null === (pU = Xq) || void 0 === pU || pU.reload(KU, eU, TU, null === qU || void 0 === qU ? void 0 : qU.message);
              const JU = KU && !uU ? (0, fn.Ab)(TU, FU, qU) : null;
              if (null !== JU) {
                (0, bn.countRenderLost)(TU, qU, Jq);
                const jU = void 0 === qU ? "" : ` (${qU.message})`;
                return void UU.crash(bn.RENDER_RELOAD_SITE, new Error(`${(0,bn.renderReloadMessage)("webgpu",TU,eU)} and ${JU}${jU}`))
              }
              const WU = KU ? "webgpu" : "webgl1" === OU ? "webgl1" : "webgl";
              "lost" === TU && (0, rp.H)();
              if (!KU) {
                if (ju.gaveUp(), !(0, Pj.m)()) {
                  (0, bn.countRenderLost)(TU, qU, Jq);
                  const jU = void 0 === qU ? "" : ` (${qU.message})`;
                  return void UU.crash(bn.RENDER_RELOAD_SITE, new bn.GraphicsLostError(`${(0,bn.renderReloadMessage)(WU,TU,eU)} and ${Pj.e}${jU}`))
                }
                console.warn(`${PK} the GL render device's recovery gave up: the tab reloads once more onto the wasm client`)
              }(0, bn.reportRenderReload)(WU, eU, BT, {
                from: "game",
                cause: TU,
                restoreLost: wU,
                adapterRemembered: lU,
                error: qU,
                context: Jq,
                session: Gl(UU.sunShadowsHeld()),
                hiddenRestores: Ne.b.restored,
                hiddenKillRetry: uU
              }), (0, rp.A)();
              const aU = (0, AU.g)();
              let zU = !1;
              const fU = () => {
                zU || (zU = !0, KU && "lost" !== TU ? vA() : eu.reload(vA, KU))
              };
              let tU = null;
              const HU = (0, AU.v)((() => {
                null !== tU && clearTimeout(tU), aU ? setTimeout(fU, xA) : fU()
              }));
              !zU && aU && (tU = setTimeout((() => {
                HU(), fU()
              }), MA))
            }(bU, UU, jU, eU, JU, lU)
          },
          onEnvEvent: UU => {
            var jU;
            UU.kind === nn._.SkyImages ? null === (jU = Fw) || void 0 === jU || jU.onEvent(UU.payload) : UU.kind === nn._.EnvLighting && (Ow = 1 === UU.payload[0])
          },
          onImages: UU => {
            var jU;
            null === (jU = pw) || void 0 === jU || jU.onEvent(UU)
          },
          onModelRequest: UU => {
            var jU;
            null === (jU = jw) || void 0 === jU || jU.request(UU)
          },
          onModelTaken: (UU, jU) => {
            var eU;
            null === (eU = jw) || void 0 === eU || eU.taken(UU, jU)
          },
          onTerrainTexturesWanted: () => {
            queueMicrotask((() => {
              ! function(UU, jU) {
                const eU = oT;
                if (null === eU || UU.isStopped) return;
                eU.restore((UU => {
                  (0, bn.reportTerrainTextureFailure)(UU, jU)
                })).then((jU => {
                  !1 !== jU || UU.isStopped ? !0 === jU && console.info(`${PK} terrain textures handed over again after the renderer lost them`) : console.warn(`${PK} the terrain textures couldn't be handed over again: the terrain draws blank`)
                }))
              }(bU, sU)
            }))
          },
          onKeepAlive: UU => {
            const jU = null === hw ? void 0 : Vw.get(hw);
            void 0 !== jU && gO(jU, UU)
          },
          onSends: () => {
            ! function(UU) {
              const jU = performance.now();
              if (UU.forEachNetOut(Dl), zl(UU), (0, Dn.F)(UU, {
                  worldgen: QT,
                  mesh: sT
                }), null !== cq) try {
                cq.sendsWent(UU, jU, performance.now())
              } catch (Cj) {
                sA(Cj)
              }
            }(bU)
          }
        }, "webgpu" === lU);
        if (cT = bU, null === (OU = Ce.wasmNetReady) || void 0 === OU || OU.call(Ce, (() => bU.isStopped ? 0 : bU.netKeptFrames)), null !== UU) {
          bU.setAntiCheatProbes(CK(Qj.v, UU.checks)), UU.watchHeld(kK.CoreFrame, (() => bU.frame)), UU.watchHeld(kK.GlueFrame, (() => kU.frame));
          const jU = function(UU, jU) {
            const eU = new mK(jU);
            let nU = !1;
            eU.yu(UU.yu());
            const FU = (0, yO.Y)((() => {
              eU.yu(UU.yu())
            }), sK);
            let OU = 6 * (0, yO.M)() | 0;
            const pU = () => {
              ++OU < 6 || (OU = 0, UU.checks.stackCheck() && (nU = !0))
            };
            (0, GK.k)(pU);
            const KU = () => {
              const jU = UU.checkPadCall();
              0 !== jU && eU.setFlags(jU)
            };
            return (0, IK.f)(KU), {
              onSend: pU,
              beforeFrame: () => {
                nU && eU.originStackHit() && (nU = !1)
              },
              onEvent: jU => {
                const nU = UU.checkEvent(jU);
                eU.value(nn.k.ProbeUsedProp, UU.usedProp()), 0 !== nU && eU.setFlags(nU)
              },
              stop: () => {
                (0, yO._)(FU), (0, GK.h)(pU), (0, IK.c)(KU)
              }
            }
          }(UU, ((UU, jU, eU) => {
            let nU = !1;
            return Ql(bU, (() => {
              nU = bU.rings.input.writeRecord(nn.Cb.AntiCheat, UU, jU, eU, 0)
            })), nU
          }));
          bU.isStopped ? jU.stop() : dT = jU
        }
        zT = (UU, jU, eU) => bU.rings.cmd.writeCmd(UU, jU, eU), fT = UU => bU.rings.cmd.growForCmd(UU), Ew = !1, rA(), (0, dU.x)(bU, {
          core: kU,
          memory: Qj.v,
          staleOr: (UU, jU, eU, nU) => vl({
            site: UU,
            error: jU
          }, eU, nU),
          reportReplayFault: (UU, jU) => {
            (0, bn.reportReplayFault)(UU, jU, BT)
          },
          reportCameraFault: UU => {
            (0, bn.reportCameraDirectorFault)(UU, BT)
          },
          audio: ET,
          options: je.e,
          onNetEvent: bA,
          sessionInfo: UU => {
            var jU;
            return (null === (jU = Cw) || void 0 === jU ? void 0 : jU.conn) === UU ? Cw.info : null
          },
          onEventOverflow: mu,
          replayShaderPack: UU => {
            var jU;
            null === (jU = ww) || void 0 === jU || jU.replay(UU)
          },
          hasPackModel: UU => {
            var jU, eU;
            return null !== (null !== (jU = null === (eU = YA()) || void 0 === eU ? void 0 : eU.modelUrl(UU)) && void 0 !== jU ? jU : null)
          },
          connectionSuspended: () => {
            var UU, jU;
            return null !== (UU = null === (jU = sw) || void 0 === jU ? void 0 : jU.resume.isResuming()) && void 0 !== UU && UU
          },
          beforeWrite: () => (!Lw && bU.rings.net.cursor > 0 && Ul(bU, !1, "all"), !bU.isStopped),
          beforeOp: () => (!Lw && bU.netWrittenSinceFrame > 0 && Ul(bU, !1, "budget"), !bU.isStopped)
        }), (0, PU.F)({
          lockPointer: () => {
            if (!FO(tU)) return !1;
            try {
              Promise.resolve(tU.requestPointerLock()).catch((() => {}))
            } catch {
              return !1
            }
            return !0
          },
          unlockPointer: () => {
            (0, Zj.d)()
          },
          leaveGame: () => {
            Cu()
          },
          canvas: () => tU
        }), Uw = (0, PU.x)((() => {
          var UU;
          const jU = (0, dU.i)();
          null === (UU = (0, dU.r)()) || void 0 === UU || UU.followCursorAim(!0 === (null === jU || void 0 === jU ? void 0 : jU.isSessionLive) ? jU : null)
        })), Yw && bU.setUiPrefs(Yw);
        Iw && bU.setEnvPrefs(Iw);
        Gw && bU.setLookPrefs(Gw);
        const MU = ip ? gp(ip.preventMovement) : null;
        MU && jA(MU);
        const xU = (0, Cn.n)(),
          vU = (0, Cn.h)(bU, xU);
        vT = xU.basis, (0, KF.g)((0, dn.d)(null === vU ? null : (0, Qn.q)(vU), (0, dn.j)())), xT = vU;
        const Uj = sj();
        let jj = 1 / 0,
          ej = !0,
          nj = xU.shedFootprintBytes;
        const Fj = new ep.b(Uj, (() => kU.Wl()), (UU => {
          bU.crash(Dn.n, UU)
        }));
        bT = Fj, MT = Fj, (0, jF.i)(yl), null !== vU && Fj.setCeiling(Math.min((0, ep.i)(vU), jj, (0, Cn.p)()));
        if (ej) {
          Fj.setShed((UU => {
            const jU = bU.shedMemory("joinReserve" !== UU && "gcPressure" !== UU);
            return null !== jU && (null === xT || jU < xT) && (xT = jU, (0, KF.g)((0, dn.d)((0, Qn.q)(jU), (0, dn.j)()))), jU
          }), ((UU, jU, eU) => {
            1 === jU ? (0, bn.reportMemoryShed)(UU, eU, BT) : console.warn(`${PK} wasm memory: shed again (${UU}): shed ${jU}`, eU.wasmMemoryShed)
          }), (() => bU.addDistanceInUse())), Fj.setShedUntilBallast();
          const UU = (0, fn.lb)(CU),
            jU = new FK.d(nj, {
              storedChunks: () => kU.Tm(),
              gpuBytes: () => {
                var jU;
                return null !== (jU = null === UU || void 0 === UU ? void 0 : UU.qm()) && void 0 !== jU ? jU : 0
              },
              jsHeapBytes: FK.n,
              jsHeapFloorBytes: (0, FK.j)((0, FF.b)())
            });
          Fj.setFootprint(jU), lK(jU), (0, tp.h)({
            footprint: () => {
              var UU, eU;
              return null !== (UU = null === (eU = jU.last()) || void 0 === eU ? void 0 : eU.totalBytes) && void 0 !== UU ? UU : null
            },
            sheds: () => Fj.shedCount
          }), (0, OF.m)("wasm", Fj, Nl)
        }
        window.addEventListener("pagehide", gl), document.addEventListener("visibilitychange", Ol), window.addEventListener("pagehide", pl), window.addEventListener("pagehide", PA), window.addEventListener("pagehide", dA), !1;
        const [Oj, pj] = (0, vn.f)(), Kj = (0, tp.c)();
        rq = (0, dn.l)((UU => {
          const jU = (0, dn.q)(UU, (0, dn.j)());
          Kj.setTarget(jU);
          const eU = (0, fp.g)(jU, Kj.distanceCeiling());
          return bU.setChunkAddDistance(eU.horizontal, eU.vertical)
        }), {
          horizontal: Oj,
          vertical: pj
        }), bU.setAmbientOcclusion(!0 !== mU.g.getItem("disableAmbientOcclusion")), bU.setPoseLod(!0 !== mU.g.getItem(QU._)), bU.setReleaseHiddenDayNight(function(UU, jU) {
          return "ios" === UU || "rust_webgl1" === jU
        }((0, eF.pageOperatingSystem)(), (0, rp.N)())), bU.setDebugLog(nn.R.Look, !0), bU.setDebugLog(nn.R.CameraSet, !0), (0, fK.startLookDebug)("wasm", {
          look: () => bU.takeDebugLog(nn.R.Look),
          cameraSets: () => bU.takeDebugLog(nn.R.CameraSet)
        }), (0, yF.k)("remesh") && (bU.setDebugLog(nn.R.Remesh, !0), Tj = () => bU.takeDebugLog(nn.R.Remesh), LK = new RK((0, tK.k)(), Tj));
        var Tj;
        const wj = function(UU, jU, eU, nU) {
          const FU = new LO,
            OU = UU => mU.g.getItem(UU);
          FU.sync(OU, jU), (0, He.V)();
          const pU = (0, TU.q)("customBindingsChanged", (() => {
            FU.sync(OU, jU)
          }));
          (0, WF.i)(jU);
          const KU = new Set,
            wU = (0, PU.x)((() => {
              var UU;
              KU.size > 0 && (0, aF.o)() && !0 === (null === (UU = (0, dU.i)()) || void 0 === UU ? void 0 : UU.localPlayerAlive()) && TU.m.Au("usedKeyboard")
            })),
            qU = JO.b.heldSizer((() => (0, me.n)(UU))),
            uU = AO(UU, jU, {
              prevents: UU => FU.prevents(UU) && !(0, aF.F)(),
              keyPressed: UU => {
                FU.moves(UU) && (KU.add(UU), (0, aF.o)() ? TU.m.Au("usedKeyboard") : lF.f && (0, Dj.j)(Dj.e.get("gameState")) && !(0, aF.t)() && TU.m.Au(WU.J))
              },
              keyReleased: UU => {
                KU.delete(UU)
              },
              keysReleased: () => {
                KU.clear()
              },
              resized: () => {
                cO.h.measure(UU.getBoundingClientRect()), (0, WO.g)()
              },
              sizeCanvas: qU,
              watchRenderScale: jU => {
                const eU = (0, me.p)(UU, jU),
                  nU = JO.b.onRelease(jU),
                  FU = lO.e.onRelease(jU);
                return () => {
                  eU(), nU(), FU()
                }
              },
              coverHeld: () => lO.e.isHeld(),
              touchStarting: () => {
                cO.h.measure(UU.getBoundingClientRect())
              },
              viewShown: eU,
              touchUiShown: () => Dj.e.get("isTouchScreen"),
              ctrlCombosAreGames: aF.o,
              inspect: (UU, jU, eU) => {
                FU.checks(jU, eU) && nU(UU)
              },
              canLock: () => FO(UU)
            }),
            AU = (0, rn.c)(jU);
          return () => {
            pU(), wU(), (0, WF.i)(null), AU(), uU()
          }
        }(tU, ((UU, jU, eU, nU, FU) => {
          Ql(bU, (() => {
            bU.rings.input.writeRecord(UU, jU, eU, nU, FU)
          })), !Sw && (0, ZO.f)(UU, FU) && (0, ZO.b)((() => {
            cT !== bU || wu || bU.isStopped || !tl() || Ul(bU, !1, "budget", !1)
          }))
        }), (() => Fu), (UU => {
          var jU;
          null === (jU = dT) || void 0 === jU || jU.onEvent(UU)
        }));
        if (bU.isStopped) return wj(), null;
        gT = wj;
        const qj = () => !bU.isStopped && !Tu;
        if (bU.isStopped) return null;
        Au = (0, Qj.X)((() => {
          "call" === (0, Qj.t)() && bU.crash(Dn.v, (0, Qj.q)())
        }));
        const uj = (0, Dn.G)(bU.rings.worker, (() => {
          Ul(bU, !1, document.hidden ? "all" : "budget")
        }));
        QT = function(UU, jU, eU) {
          return Cl().then((UU => {
            let {
              prefetchWorldgenWorker: jU
            } = UU;
            jU()
          }), (() => {})), new BK({
            module: (0, Qj.x)(),
            decodeSettings: UU => {
              const jU = (0, dU.r)();
              if (null === jU) throw new Error("no game code to decode the world-gen seed with");
              return jU.decodeMapSettings(UU)
            },
            loadWorker: ml,
            onMapWithoutWorldgen: () => {
              kl((UU => {
                let {
                  stopWorldgenWorkerPrefetch: jU
                } = UU;
                jU()
              }))
            },
            onLoadFailed: UU => {
              (0, bn.reportWorldgenLoadFailure)(UU, BT)
            },
            onWorkerLost: (UU, jU) => {
              !async function(UU, jU, eU) {
                const nU = UU === XK || UU.startsWith(oK);
                if (!nU || jU) return void eU.Hu(nU);
                const FU = () => {
                  eU.Hu(!0)
                };
                let OU;
                try {
                  OU = await eU.scriptUrl()
                } catch {
                  return void FU()
                }
                await eU.staleOr({
                  site: Dn.C,
                  error: new Error(`a world-gen worker's load failed (${UU}): ${OU}`),
                  urls: [OU]
                }, FU)
              }(UU, jU, {
                scriptUrl: async () => {
                  const {
                    worldgenWorkerScriptUrl: UU
                  } = await Cl();
                  return UU()
                },
                staleOr: (UU, jU) => vl(UU, jU, {
                  stillWanted: eU
                }),
                Hu: jU => {
                  (0, bn.reportWorldgenWorkerLost)(UU, jU, BT, {
                    build: (0, GO.i)(),
                    ageMs: (0, UF.E)()
                  })
                }
              })
            },
            onStartTimeout: UU => {
              (0, bn.reportWorkerStartTimeout)(Dn.C, UU, BT)
            },
            onGaveUp: UU => {
              (0, bn.reportWorldgenGaveUp)(UU, BT)
            },
            onMemoryStats: UU => {
              var jU;
              null === (jU = bT) || void 0 === jU || jU.noteWorldgen(UU)
            },
            onMemoryGone: () => {
              var UU;
              null === (UU = bT) || void 0 === UU || UU.worldgenGone()
            },
            write: (eU, nU, FU, OU, pU) => {
              Ql(UU, (() => {
                UU.rings.worker.writeWorkerRecord(eU, nU, FU, 0, OU, pU) || UU.crash(Dn.C, `a world-gen record of kind ${nU} did not fit the worker-in ring`)
              })), jU()
            }
          })
        }(bU, uj, qj), sT = function(UU, jU) {
          return new dO({
            module: (0, Qj.x)(),
            loadWorkers: async () => {
              const [{
                createMeshWorker: UU
              }, jU] = await Promise.all([eU.e(60).then((() => eU(56797))), Promise.resolve().then((() => eU(113))).then((UU => {
                let {
                  isMobile: jU
                } = UU;
                return jU()
              }), (() => !1))]);
              return {
                create: UU,
                count: (0, Ae.d)(jU),
                maxKeptLightStates: jU || (0, ue.m)() ? 1 : void 0
              }
            },
            write: (eU, nU, FU, OU, pU, KU) => {
              (0, WO.f)(), Ql(UU, (() => {
                UU.rings.worker.writeWorkerRecord(eU, nU, FU, OU, pU, KU) || UU.crash(Dn.q, `a meshing record of kind ${nU} did not fit the worker-in ring`)
              })), jU()
            },
            onWorkerLost: UU => {
              (0, bn.reportWorkerLost)(Dn.q, UU, BT)
            },
            onLightFault: (UU, jU) => {
              (0, bn.reportLightFault)(UU, jU, BT)
            },
            onStartTimeout: UU => {
              (0, bn.reportWorkerStartTimeout)(Dn.q, UU, BT)
            },
            onMemoryStats: (UU, jU) => {
              var eU;
              null === (eU = bT) || void 0 === eU || eU.noteMeshWorker(UU, jU)
            },
            onMemoryGone: UU => {
              var jU;
              null === (jU = bT) || void 0 === jU || jU.meshWorkerGone(UU)
            },
            fail: (jU, eU) => {
              const nU = () => {
                UU.crash(Dn.q, void 0 === eU ? jU : new Error(jU, {
                  cause: eU
                }))
              };
              void 0 !== eU ? vl({
                site: Dn.q,
                error: eU
              }, nU) : nU()
            }
          })
        }(bU, uj), su();
        const Aj = (0, zp.p)(Te.clientSideServerUrls.staticUrl, {
            onTableFailed: UU => {
              vl({
                site: bn.MODEL_FEED_SITE,
                error: UU
              }, (() => {}), {
                stillWanted: qj
              })
            },
            packUrl: UU => {
              var jU, eU;
              return null !== (jU = null === (eU = YA()) || void 0 === eU ? void 0 : eU.modelUrl(UU)) && void 0 !== jU ? jU : null
            }
          }),
          lj = function(UU, jU, eU) {
            const nU = eU => {
              var nU, FU;
              return null !== (nU = null === (FU = jU()) || void 0 === FU ? void 0 : FU.drawnUrl(eU)) && void 0 !== nU ? nU : UU.url(eU)
            };
            return (0, Wp.j)((0, Fp.p)(nU), eU)
          }(Aj, (() => jw), YA),
          Jj = Kj.sessionPace(),
          Wj = new Fp.e(lj, (UU => {
            console.warn(`${PK} image ${UU.key.kind}:${UU.key.index}:${UU.key.word} failed`, UU.error)
          }), {
            pace: Jj
          });
        pw = Wj, Kw = new Ap(bU, lj, ((UU, jU) => {
          void 0 === jU ? console.warn(`${PK} ${UU}`) : GA(UU, jU)
        }));
        const aj = new Jp.k(Aj, function(UU, jU) {
          let nU = !1,
            FU = null,
            OU = null;
          const pU = {
              onUnavailable: (eU, nU) => {
                OU ??= vl({
                  site: bn.MODEL_POOL_SITE,
                  error: eU,
                  urls: nU
                }, (() => {
                  (0, bn.reportModelPoolFailure)(eU, UU)
                }), {
                  stillWanted: jU
                })
              },
              onWorkerLost: jU => {
                (0, bn.reportWorkerLost)(bn.MODEL_POOL_SITE, jU, UU)
              },
              onModuleRetry: (jU, eU) => {
                (0, bn.reportModelsModuleRetry)(jU, eU, UU)
              }
            },
            KU = eU.e(62).then((() => eU(56806))).then((UU => {
              let {
                pageModelPool: jU
              } = UU;
              if (nU) return null;
              const eU = jU(pU);
              return FU = eU.unlisten, ew = eU.pool, su(), eU.pool
            }), (UU => (nU || pU.onUnavailable(UU, void 0), null)));
          return nw = () => {
            var UU;
            nU = !0, null === (UU = FU) || void 0 === UU || UU(), ew = null
          }, (UU, jU) => KU.then((eU => {
            var nU;
            return null !== (nU = null === eU || void 0 === eU ? void 0 : eU.build(UU, jU)) && void 0 !== nU ? nU : (0, Hp.p)(UU, "the model workers did not load")
          })).then((UU => null !== OU && (0, Hp.i)(UU) ? OU.then((() => UU)) : UU))
        }(sU, qj), (UU => {
          UU.startup ? (Sl(), vl({
            site: bn.MODEL_FEED_SITE,
            error: UU.error,
            urls: "" === UU.url ? void 0 : [UU.url]
          }, (() => {
            (0, bn.reportModelFailure)(UU, sU)
          }))) : (0, bn.reportModelFailure)(UU, sU)
        }), {
          pace: Jj,
          onWritten: (UU, jU) => {
            Wj.glbWritten(UU, jU)
          },
          onTaken: (UU, jU) => {
            Wj.glbTaken(UU, jU)
          },
          onPackFileFailed: (UU, jU) => {
            console.warn(`${PK} the texture pack's model file ${UU} failed: the shipped one loads`, jU)
          }
        });
        jw = aj;
        const zj = new Tp.e(bU);
        oT = zj, zj.swap((UU => {
          const jU = () => {
            (0, bn.reportTerrainTextureFailure)(UU, sU)
          };
          if (Yq) return void jU();
          const eU = () => !Yq,
            nU = null === UU.url ? void 0 : [UU.url];
          vl({
            site: Dn.A,
            error: UU.error,
            urls: nU
          }, jU, {
            stillWanted: eU
          })
        })).then((UU => {
          null !== UU && (UU || bU.isStopped || console.warn(`${PK} the core refused the terrain textures: terrain draws untextured`), Ww(bU))
        }));
        const fj = new jn(bU, ((UU, jU) => {
          console.warn(`${PK} ${UU}`, ...void 0 === jU ? [] : [jU])
        }));
        fj.feed(), null !== lU && function(UU, jU, nU, FU, OU, pU) {
          let KU = null,
            wU = null,
            qU = !1;
          const uU = {
            textures: null,
            stop: () => {
              var UU, jU;
              qU = !0, null === (UU = wU) || void 0 === UU || UU(), null === (jU = KU) || void 0 === jU || jU(), ap.c.setSettled(null), null !== ZT && cu.clear(ZT)
            }
          };
          XT = uU, wU = hA().follow((wU => {
            null !== wU && Promise.all([eU.e(308), eU.e(65)]).then((() => eU(56752))).then((eU => {
              let {
                PackTextures: AU
              } = eU;
              if (qU || UU.isStopped) return;
              const lU = new AU({
                feed: wU,
                terrain: jU,
                backend: nU,
                stopped: () => UU.isStopped,
                landed: () => {
                  Ww(UU)
                },
                packSwapped: () => {
                  (0, Wp.i)(FU), pU.feed((() => async function(UU) {
                    const jU = null === UU ? null : await UU.averageColours;
                    return null === jU ? en() : Un(jU)
                  }(lU.assets))), (0, lp.n)(lU.files()), OU.refresh().then((UU => {
                    null !== UU && console.info(`${PK} texture pack models: ${UU.resent} of ${UU.delivered} files written again, ${UU.refetched} refetched`)
                  }))
                },
                settled: (UU, jU, eU) => {
                  var nU;
                  (ap.c.setSettled({
                    state: UU,
                    files: jU
                  }), function(UU, jU, eU) {
                    const nU = null === UU.gameSource && (0, Mn.f)(UU.pack);
                    if (null === jU) return;
                    const FU = (0, sn.i)(jU.error),
                      OU = nU ? "settings" : jU.source;
                    TU.m.Au(sn.b, {
                      failure: FU,
                      source: OU,
                      pack: xn(UU)
                    }), (0, bn.reportTexturePackKeptOut)(OU, FU, jU.error, eU)
                  }(UU, eU, BT), null === eU) && function(UU) {
                    const jU = ZT;
                    null !== jU && cu.apply(jU, UU).then((jU => {
                      jU && UU && console.info(`${PK} the texture pack's animations are in (${Object.keys(UU).length} files)`)
                    }))
                  }(null === (nU = UU.pack) || void 0 === nU ? void 0 : nU.animations)
                },
                settling: () => {
                  ap.c.setSettled(null)
                },
                warn: GA,
                maxTextureSize: () => Promise.resolve((0, fn.Ub)(document.createElement("canvas")))
              });
              uU.textures = lU, KU = lU.start()
            }), (UU => {
              console.warn(`${PK} the texture pack's terrain didn't load: the built atlas stays`, UU)
            }))
          }))
        }(bU, zj, lU, Wj, aj, fj);
        const Rj = () => {
            bU.setTextureLayers("")
          },
          Lj = UU => {
            (Ke ??= eU.e(80).then((() => eU(56814))).then((UU => {
              let {
                TEXTURE_NAMES: jU
              } = UU;
              return jU
            }), (UU => {
              throw Ke = null, UU
            })), Ke).then((UU => {
              bU.setTextureLayers(UU) || bU.isStopped || (console.warn(`${PK} the core refused the texture names: textured Boxes draw textureNotFound`), Rj())
            }), (jU => {
              if (bU.isStopped) return;
              const [eU, ...nU] = UU;
              void 0 === eU ? vl({
                site: bn.TEXTURE_NAMES_SITE,
                error: jU
              }, (() => {
                console.warn(`${PK} the texture names didn't load, so textured Boxes draw textureNotFound`, jU), Rj()
              }), {
                stillWanted: qj
              }) : setTimeout((() => {
                Lj(nU)
              }), eU)
            }))
          };
        if (Lj(JT), null !== lU && !await async function(UU, jU, eU, nU, FU, OU) {
            var pU;
            const KU = (0, fn.lb)(eU);
            if (null === KU) return UU.crash(UT, new Error(`this ${nU} build has no openRenderer`)), !1;
            let TU;
            Wq = KU, (0, Re.e)(KU);
            try {
              var wU, qU, uU, AU;
              const pU = null !== (wU = null === (qU = LT) || void 0 === qU ? void 0 : qU.pagePreviews()) && void 0 !== wU ? wU : null,
                lU = null !== (uU = null === (AU = LT) || void 0 === AU ? void 0 : AU.previewModule(eU)) && void 0 !== uU ? uU : null;
              if (null === pU || null === lU) {
                null === pU || void 0 === pU || pU.endSession(!1), TU = (0, me.d)().sampleCount, await (0, fn.h)(jU, KU, OU, ZA, TU, await FU), ae.e.noteOpened();
                const UU = (0, fn.E)(eU);
                null === UU && console.warn(`${PK} this ${nU} build has no image registry: sky and model images won't show`), (0, Kp.f)(UU)
              } else {
                (0, rp.g)() && await (0, Hj.m)();
                const eU = (0, rp.R)();
                if (null !== eU) {
                  const jU = (0, Hn.n)(KU),
                    nU = `${eU.why}${void 0===jU?"":` (${jU.message})`}`;
                  return UU.crash(bn.RENDER_RELOAD_SITE, eU.webgpu ? new Error(nU) : new bn.GraphicsLostError(nU)), !1
                }
                TU = await pU.bindSession(lU, jU, (async UU => (0, fn.S)(KU, UT, OU, UU, ZA, await FU)))
              }
            } catch (Cj) {
              return function(UU) {
                if (!nu || !(0, tn.n)(UU) || (0, rp.g)()) return !1;
                if (!(0, Pj.m)()) return Pj.w && (UU.message += XA), !1;
                return (0, Pj.A)(), (0, bn.reportGlOpenReload)(UU.message), oA(), EA(`the renderer couldn't open (${UU.message})`), !0
              }(Cj) || UU.crash(UT, Cj), !1
            }(function(UU, jU) {
              const eU = UU,
                {
                  requestCapture: nU,
                  takeCapture: FU
                } = eU;
              if ("function" !== typeof nU || "function" !== typeof FU) return;
              const OU = {
                request() {
                  nU.call(eU, jU)
                },
                take() {
                  var UU;
                  return null !== (UU = FU.call(eU)) && void 0 !== UU ? UU : null
                }
              };
              window[bp] = OU
            })(jU, TU), Lq = TU, Aq = !0;
            const lU = performance.now();
            return Jq.boundAtMs = null !== (pU = (0, rp.S)()) && void 0 !== pU ? pU : lU, Jq.indirectHangs = (0, rp.L)(), Jq.restoresSkipped = (0, rp.U)(), console.info(`${PK} ${nU} renderer bound at ${Math.round(lU)} ms`), !UU.isStopped
          }(bU, kU, CU, lU, aU, HU)) return null;
        qw = "webgl" === lU ? (0, vp.f)(CU) : null;
        const Sj = qw;
        null !== Sj && (0, Pp.i)((() => Sj.eD()));
        null !== qw && null !== fU && qw.ensure(fU).catch((UU => {
          console.warn(`${PK} WebGL2's ${fU} look did not load: a join asks again`, UU)
        }));
        null !== lU && null !== DU && (Nq = new UO(DU, HU !== tU, {
          runMid: UU => wu || Sw ? nn.bc.Refused : bU.renderMid(UU),
          midRefusal: UU => wu || Sw ? fw : bU.midRefusal(UU),
          inGame: () => Fu && fl() && kA()
        }));
        if (null !== lU) {
          var cj, Nj, Xj;
          (0, bj.x)(lU);
          const UU = function(UU, jU, eU) {
            return {
              canvas: jU,
              maxTextureSize: op,
              ru: eU,
              resize: (UU, jU, eU) => {
                (0, WF.q)(nn.Cb.Resize, 0, UU / eU, jU / eU, (0, WF.g)(eU))
              },
              restoreSize: () => {
                const jU = (0, me.n)(UU);
                null !== jU && (0, WF.q)(nn.Cb.Resize, 0, jU.cssWidth, jU.cssHeight, (0, WF.g)(jU.renderScale))
              },
              onFrameDrawn: UU => (Ep.add(UU), () => {
                Ep.delete(UU)
              })
            }
          }(tU, HU, (() => !bU.isStopped && fl()));
          lq = UU, eU.e(289).then((() => eU(39188))).then((jU => {
            let {
              devTools: eU
            } = jU;
            bU.isStopped || eU.setHost(Zp(UU))
          }), (UU => {
            console.warn(`${PK} the developer tools didn't load: no captures this session`, UU)
          }));
          const jU = "webgpu" === lU && null !== (cj = null === uU || void 0 === uU || null === (Nj = uU.adapter) || void 0 === Nj ? void 0 : Nj.vendor) && void 0 !== cj ? cj : null;
          Sq = {
            backend: lU,
            canvas: HU,
            element: tU,
            fallbackReason: null !== (Xj = null === uU || void 0 === uU ? void 0 : uU.reason) && void 0 !== Xj ? Xj : null,
            adapterVendor: jU
          }, CA();
          try {
            (0, WO.p)(lU, HU, jU)
          } catch (Cj) {
            (0, WO.r)(), console.error(`${PK} the quality steps didn't start`, Cj)
          }
        }
        const {
          storagePullBreaks: oj,
          splitPassBreaks: Ej
        } = await aU;
        Ej && console.warn(`${PK} split_pass_breaks on: Windows Adreno 7xx (N-103) or ?sceneDepth=off`);
        const Bj = function(UU, jU, eU) {
          var nU;
          const FU = null !== (nU = null === UU || void 0 === UU ? void 0 : UU.reason) && void 0 !== nU ? nU : "none";
          return dp.has(FU) ? {
            messageKey: jU ? "shaderPack:failedWebGpuDisabledUntilRestart" : "shaderPack:failedNoWebGpu",
            noAdapter: !0
          } : "not_requested" === FU && "override" === (null === UU || void 0 === UU ? void 0 : UU.source) ? {
            messageKey: "shaderPack:failedRendererOverride",
            noAdapter: !1
          } : {
            messageKey: UK.has(FU) && !eU ? "shaderPack:failedWebGpuOff" : "shaderPack:failedNoWebGpu",
            noAdapter: !1
          }
        }(uU, (0, ze.k)(), (0, te.d)());
        if ((0, yF.k)("webgpuloss")) {
          var Yj, Ij;
          const UU = {
            backend: lU,
            reason: null !== (Yj = null === uU || void 0 === uU ? void 0 : uU.reason) && void 0 !== Yj ? Yj : null,
            source: null !== (Ij = null === uU || void 0 === uU ? void 0 : uU.source) && void 0 !== Ij ? Ij : null,
            storagePullBreaks: oj,
            noWebGpu: Bj.messageKey
          };
          (0, zK.c)((jU => {
            jU.noteWasmPick(UU)
          }))
        }
        const Gj = "webgpu" === lU || "webgl" === lU && (xp.d || (0, Mp.f)());
        if (ww = (0, tj.e)(Gj ? bU : null, Gj && null !== (pU = null === (KU = LT) || void 0 === KU ? void 0 : KU.pagePreviews().XA) && void 0 !== pU ? pU : null, Bj, GA, uU, Gj ? qw : null), wu) return null;
        if (Fj.reserveAtJoin((0, ep.g)(null !== vU && void 0 !== vU ? vU : Qn.h)), bU.isStopped) return null;
        const Vj = function() {
            const UU = (0, kp.h)();
            return null === UU ? null : new sp(UU)
          }(),
          yj = UU => {
            var jU, eU;
            if (cT === bU) {
              if (Hw = performance.now(), Dw = !1, null !== Vj && void 0 !== Vj && Vj.skips(UU, kA())) return Nw++, void requestAnimationFrame(yj);
              if (null === (jU = Nq) || void 0 === jU || jU.animationFrame(UU), null !== cq) try {
                cq.animationFrame(UU)
              } catch (Cj) {
                sA(Cj)
              }
              if (function(UU, jU) {
                  return jU && !wu && !Sw && tl() && fl() && UU.framePaces(performance.now())
                }(bU, Fu)) {
                var nU;
                if (Nw++, Qq.animationFrame(Hw, "paced", Fu), bU.writePendingInput(), (0, PU.e)(UU, jl), mA(!1, UU), null !== cq) try {
                  cq.framePaced()
                } catch (Cj) {
                  sA(Cj)
                }
                return null === (nU = Nq) || void 0 === nU || nU.afterAnimationFrame(UU, "paced", Hw), void requestAnimationFrame(yj)
              }
              Ul(bU, Fu, "budget", !0, "animationFrame") && (Qq.animationFrame(Hw, bU.lastFrameKind, Fu), (0, De.i)(bU.lastFrameKind) && fl() && (0, PU.e)(UU, jl), mA(Fu && vq, UU), Uu.frame(bU.lastFrameKind, Fu && fl(), UU), ju.frame(bU.lastFrameKind, Fu && fl()), (0, De.d)(bU.lastFrameKind) && ze.O.drew(), Zl(bU), Fj.afterFrame(), null === (eU = Nq) || void 0 === eU || eU.afterAnimationFrame(UU, bU.lastFrameKind, Hw), requestAnimationFrame(yj))
            }
          },
          ij = () => {
            requestAnimationFrame(yj), bU.warmBeforeJoin((0, hO.b)(null), Dn.m.Home)
          };
        ! function(UU, jU) {
          return function(UU, jU, eU) {
            return "after_answer" === eU && UU && "webgpu" !== jU
          }(UU, jU, Oe.c.wasm_boot_after_matchmake_v1)
        }(nu, lU) ? ij(): (0, ne.k)(aT).then((() => {
          wu || bU.isStopped || ij()
        }));
        0 === Wu && function(UU) {
          if (UU.has("inputLog") && (0, SO.h)((UU => {
              let {
                action: jU,
                down: eU,
                press: nU
              } = UU;
              console.info(`${NO} input ${jU} ${eU?"down":"up"} press ${nU} at ${performance.now().toFixed(1)}`)
            })), UU.has("inputDump")) {
            const UU = [];
            XO = UU, Object.assign(window, {
              bloxdInputDump: () => UU.join("\n")
            })
          }
        }(new URLSearchParams(window.location.search));
        return PT = function(UU) {
          let jU = null;
          const eU = () => {
              null !== jU && (clearInterval(jU), jU = null)
            },
            nU = () => {
              document.hidden ? jU ??= setInterval((() => {
                Ml(UU) || eU()
              }), lT) : eU()
            };
          return document.addEventListener("visibilitychange", nU), nU(), () => {
            eU(), document.removeEventListener("visibilitychange", nU)
          }
        }(bU), bU
      })(UU).then((UU => {
        var eU;
        (jU(BT), hT(null !== UU), null !== UU ? (SU = performance.now(), hU("ok"), Cq.reach("core_ready", performance.now())) : (GU(), Cq.done()), YT(UU), null === UU) ? null === (eU = LT) || void 0 === eU || eU.pagePreviews().endSession(null === (0, Qj.t)()): Jw("booted")
      }), (UU => {
        jU(BT), hT(!1), GU(), Cq.done(), YT(null), ol({
          site: jT,
          error: UU,
          header: null
        }, BT)
      }))
    }

    function Su() {
      const UU = ZT;
      null !== UU && zu().then((jU => {
        let {
          pageBuiltInAnimationPack: eU
        } = jU;
        eU().provide(UU)
      }), (UU => {
        console.warn(`${PK} the built-in animation pack's chunk did not load: lifeforms stay in their rest pose`, UU)
      }))
    }
    const cu = new class {
      constructor(UU) {
        this.deps = UU, this.latest = 0, this.held = null
      }
      forgetInstance() {
        this.latest++, this.held = null
      }
      apply(UU, jU) {
        return this.load(UU, jU, 0)
      }
      async load(UU, jU, eU) {
        var nU;
        const FU = ++this.latest,
          OU = this.deps.compiler;
        if (void 0 === jU || null === jU || "object" !== typeof jU || 0 === Object.keys(jU).length || null === OU) return this.drop(UU), !1;
        if ((null === (nU = this.held) || void 0 === nU ? void 0 : nU.module) === UU && (0, An.od)(this.held.files, jU)) return !1;
        try {
          const [eU, nU] = await Promise.all([OU(), this.deps.builtIns()]);
          if (FU !== this.latest) return !1;
          const pU = await eU(jU, zn, {
            builtIns: nU
          });
          if (FU !== this.latest) return !1;
          const KU = this.call(UU, pU);
          if (void 0 === KU) throw new an("the compiled animations didn't read against the built-in pack");
          return this.held = {
              module: UU,
              files: jU
            },
            function(UU) {
              for (let jU = 0; jU + 2 < UU.length; jU += 3) {
                ("error" === UU[jU] ? console.error : console.warn)(`Animation for the texture pack: ${UU[jU+1]}: ${UU[jU+2]}`)
              }
            }(KU), !0
        } catch (KU) {
          var pU;
          if (FU !== this.latest) return !1;
          this.drop(UU), 0 === eU && this.deps.warn("the texture pack's animations didn't load: lifeforms play the built-in ones", KU);
          const nU = (null !== (pU = this.deps.retryAfterMs) && void 0 !== pU ? pU : Wn)[eU];
          return void 0 === nU || KU instanceof an || (0, Jn.i)(UU) || setTimeout((() => {
            FU === this.latest && this.load(UU, jU, eU + 1)
          }), nU), !1
        }
      }
      call(UU, jU) {
        try {
          return UU.YC(jU)
        } catch (eU) {
          throw (0, Jn.l)(UU, eU), eU
        }
      }
      clear(UU) {
        this.latest++, this.drop(UU)
      }
      drop(UU) {
        const jU = this.held;
        if (this.held = null, (null === jU || void 0 === jU ? void 0 : jU.module) === UU && !(0, Jn.i)(UU)) try {
          this.call(UU, null)
        } catch {}
      }
    }({
      compiler: Tn.b,
      builtIns: async () => {
        const {
          pageBuiltInAnimationPack: UU
        } = await zu();
        return UU().whenSet()
      },
      warn: GA
    });
    async function Nu(UU, jU) {
      let nU = !1;
      await Xu({
        matchmake: async () => {
          const {
            guestJoinTarget: FU,
            guestJoinWithPack: OU
          } = await eU.e(163).then((() => eU(56711)));
          return nU ? FU(UU, jU, yA()) : (nU = !0, OU(UU, jU, (jU => iA(UU, jU)), yA))
        },
        onFailure: UU => {
          (0, bn.showJoinFailure)(UU, BT)
        },
        rejoin: xu,
        invalidateTrafficCode: vu
      })
    }
    async function Xu(UU) {
      var jU;
      let {
        matchmake: eU,
        onFailure: FU,
        rejoin: OU,
        invalidateTrafficCode: pU,
        pageReady: KU,
        signal: TU
      } = UU;
      const wU = () => !0 === (null === TU || void 0 === TU ? void 0 : TU.aborted);
      let qU;
      null === (jU = Ju) || void 0 === jU || jU.cancel();
      const uU = ap.c.rejoinHold();
      iw = null, ql(), (0, nF.e)();
      const AU = (0, UF.fb)("wasm", Vl);
      let lU = !1,
        JU = performance.now();
      try {
        if (!await VT) return {
          kind: "stopped"
        };
        if (wU()) return {
          kind: "ZU"
        };
        fu().catch((() => {}));
        let UU = await eU();
        var aU, zU;
        if (JU = performance.now(), !wU()) hl(null !== (aU = null === (zU = UU.target.session) || void 0 === zU ? void 0 : zU.gameNameWithVariation) && void 0 !== aU ? aU : null);
        const jU = () => performance.now() - UU.matchedAt <= UU.freshMs,
          nU = Eu(UU.target).catch((() => {}));
        if (jU() && !wU() && (qU = new sO(UU.target, {
            signal: TU
          })), wU()) {
          if (lu) return {
            kind: "ZU"
          }
        } else Xl();
        const FU = performance.now();
        let pU = () => {};
        wU() || (pU = function(UU, jU) {
          yU(), UU || oU || null !== XU && "ok" !== XU || (oU = !0, (0, WU.F)("wasm_boot_wait", performance.now(), `${NU}:${jU()}:${(0,tU.l)()}`)), ZU++;
          let eU = !1;
          return () => {
            eU || (eU = !0, ZU--)
          }
        }(rT, Cj.l), null === TU || void 0 === TU || TU.addEventListener("abort", pU, {
          once: !0
        }));
        const uU = await GT;
        if (pU(), null === TU || void 0 === TU || TU.removeEventListener("abort", pU), null === uU) return {
          kind: "stopped"
        };
        var fU;
        if (function(UU) {
            var jU, eU;
            if (HU.d.markGameEngineConstructed(), cU) return;
            cU = !0;
            const nU = Math.max(UU, null !== (jU = RU) && void 0 !== jU ? jU : UU);
            (0, DU.h)("ready", Math.max(0, (null !== (eU = LU) && void 0 !== eU ? eU : nU) - nU) / 1e3)
          }(FU), wU() || (null !== LU && null !== SU ? (0, WU.F)("wasm_core_ready", SU) : console.warn("[bloxd-wasm-client] a join found the core before boot marked its steps"), UU.target.session && kT(UU.target.session.gameNameWithVariation)), await nU, !jU() && !wU()) null === (fU = qU) || void 0 === fU || fU.rematched(), UU = await eU(), JU = performance.now();
        if (wU()) return {
          kind: "ZU"
        };
        const AU = await async function(UU) {
          var jU, eU, nU;
          let {
            signal: FU,
            rejoin: OU = null,
            early: pU,
            pageReady: KU
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (null !== FU && void 0 !== FU && FU.aborted) throw new DOMException("the join was left", "AbortError");
          const TU = (wU = jq, qU = performance.now(), null !== wU && qU - wU < YO);
          var wU, qU;
          jq = null;
          const uU = new AbortController,
            AU = null !== (jU = null === (eU = UU.session) || void 0 === eU ? void 0 : eU.gameNameWithVariation) && void 0 !== jU ? jU : null;
          hl(AU), Yu({
            controller: uU,
            game: AU
          }), eq = null, null === (nU = pq) || void 0 === nU || nU.abort(), pq = null, Tq = !1, wq = null, qq.clear();
          const lU = () => {
            (0, we.m)(uU, (0, we.g)(FU))
          };
          null === FU || void 0 === FU || FU.addEventListener("abort", lU, {
            once: !0
          }), Xl();
          try {
            var JU, aU, zU, fU, tU, HU, DU;
            const jU = await GT;
            if (null === jU || jU.isStopped || wu) throw new Error("no core is running to join a game with");
            if (jU.warmBeforeJoin((0, hO.b)(null !== (JU = null === (aU = UU.session) || void 0 === aU ? void 0 : aU.gameNameWithVariation) && void 0 !== JU ? JU : null), Dn.m.Play), UU.session && null !== ww) {
              const jU = await Zu(ww.join(UU.session.gameNameWithVariation), uU.signal);
              if ((0, yF.k)("webgpuloss")) {
                const eU = UU.session.gameNameWithVariation,
                  nU = ww.couldntRunInJoinedGame();
                (0, zK.c)((UU => UU.noteWasmJoin(eU, jU, nU)))
              }
              if (null !== jU) throw new tj.b(jU)
            } else null !== ww && await Zu(ww.joinWithoutGame(), uU.signal);
            const [, , , {
              joinRoom: eU
            }] = await Zu((0, Fe.e)(Promise.all([(0, dU.m)(jU), Eu(UU), null === KU || void 0 === KU ? void 0 : KU(), fu(), uw()]), uU.signal), uU.signal), nU = UU.session, FU = nU ? {
              ...UA,
              attachSocket: jU => {
                const eU = KA(jU, UU.endpoint);
                var FU;
                null !== eU && (Cw = {
                  conn: eU,
                  info: nU
                }, null === (FU = mw) || void 0 === FU || FU(nU.playerDbId));
                return eU
              }
            } : UA, wU = (0, Fe.f)(uU.signal), qU = {
              ...FU,
              attachSocket: UU => (wU(), FU.attachSocket(UU))
            }, AU = await eU(qU, UU, {
              signal: uU.signal,
              early: pU
            }).finally(wU).catch((UU => {
              throw function(UU) {
                if (!(UU instanceof qj.d)) return UU;
                if ("roomError" === UU.stage && null !== wq) return ou(new qj.d(UU.message, UU.stage, UU.code, wq), UU);
                const jU = "closed" === UU.stage && null !== nq ? qq.get(nq.conn) : void 0;
                return void 0 === jU ? UU : ou(new qj.d(UU.message, UU.stage, jU.code, null, UU.socketOpened), UU)
              }(UU)
            }));
            if (yw !== uU) throw AU.leave(), new DOMException("the join was left", "AbortError");
            iu(AU), (0, tp.c)().join(), null === (zU = sT) || void 0 === zU || zU.newGame();
            const lU = function(UU, jU) {
              var eU, nU;
              const {
                session: FU
              } = UU, OU = void 0 === FU ? UU.joinOptions.lobbyName : FU.lobbyName;
              return {
                endpoint: UU.endpoint,
                game: null !== (eU = null === FU || void 0 === FU ? void 0 : FU.gameNameWithVariation) && void 0 !== eU ? eU : UU.roomName,
                lobby: String(null !== OU && void 0 !== OU ? OU : null),
                sessionId: jU,
                postCookies: null !== (nU = UU.postCookies) && void 0 !== nU ? nU : null
              }
            }(UU, AU.seat.sessionId);
            Vw.set(AU, lU), CO(lU);
            const RU = performance.now(),
              LU = {
                conn: AU.conn,
                rejoin: OU,
                game: null !== (fU = null === (tU = UU.session) || void 0 === tU ? void 0 : tU.gameNameWithVariation) && void 0 !== fU ? fU : "",
                joinedAt: RU,
                rejoinedAt: TU ? RU : null,
                overflow: null
              };
            kw = LU,
              function(UU, jU) {
                WA();
                const eU = {
                  endpoint: jU,
                  roomId: UU.seat.room.roomId,
                  heldConn: 0,
                  dropCode: 0,
                  pendingHold: null,
                  resume: new Vn({
                    reconnect: (UU, jU, nU) => async function(UU, jU, eU, nU) {
                      const {
                        roomId: FU,
                        roomToken: OU
                      } = zA(UU, jU), pU = cT;
                      if (null === pU || pU.isStopped || wu) throw new Error("no core is running to resume the game on");
                      const {
                        resumeRoom: KU
                      } = await Zu(fu(), eU), TU = {
                        ...UA,
                        attachSocket: jU => sw !== UU || 0 === UU.heldConn ? (jU.close(), null) : KA(jU, UU.endpoint, !0)
                      };
                      return KU(TU, UU.endpoint, FU, OU, {
                        signal: eU,
                        onAttached: nU
                      })
                    }(eU, UU, jU, nU),
                    releaseSeat: UU => {
                      !async function(UU, jU) {
                        const {
                          roomId: eU,
                          roomToken: nU
                        } = zA(UU, jU);
                        try {
                          const {
                            leaveHeldSeat: jU
                          } = await fu();
                          await jU(UU.endpoint, eU, nU)
                        } catch (FU) {
                          console.warn(`${PK} the held seat of a game left while it reconnected couldn't be released`, FU)
                        }
                      }(eU, UU)
                    },
                    isLive: () => sw === eU && null !== kw && !wu,
                    ZY: UU => {
                      Uq = UU, JA()
                    },
                    onReconnected: UU => {
                      ! function(UU) {
                        const jU = hw;
                        if (null !== jU && jU !== UU) {
                          const eU = Vw.get(jU);
                          void 0 !== eU && Vw.set(UU, eU), bq === jU && (bq = UU),
                            function(UU, jU) {
                              ye === UU && (ye = jU)
                            }(jU, UU), jU.detach()
                        }
                        iu(UU)
                      }(UU)
                    },
                    onGaveUp: (UU, jU) => {
                      ! function(UU, jU, eU) {
                        var nU, FU;
                        console.warn(`${PK} gave up reconnecting (${eU.reason}, ${eU.attempts} attempts)`, eU.lastError), (0, bn.reportReconnectGaveUp)(eU, BT);
                        const OU = null !== (nU = null === (FU = kw) || void 0 === FU ? void 0 : FU.rejoin) && void 0 !== nU ? nU : null;
                        aA(UU, "gaveUp"), Qu();
                        const pU = {
                          code: UU.dropCode,
                          name: null,
                          reason: wT,
                          canReconnect: !jU,
                          automaticallyReconnect: !1,
                          requiresRefresh: !1
                        };
                        du(pU, jU ? null : OU, !1, {
                          reasonKey: qT,
                          canPlayAgain: jU
                        })
                      }(eU, UU, jU)
                    }
                  })
                };
                sw = eU, null !== bw && bw.conn === UU.conn && eU.resume.onInitialInfo(bw)
              }(AU, UU.endpoint), performance.mark(Qp.c), null === (HU = oq) || void 0 === HU || HU.joined(), null === (DU = Eq) || void 0 === DU || DU.joined(), (0, WU.F)("wasm_joined", RU), Cq.reach("joined", RU), jU.warmBeforeJoin(new Uint32Array, Dn.m.Joined), setTimeout((() => {
                hw === AU && (0, WU.n)()
              }), 0), Su(), console.info(`${PK} joined ${UU.roomName} as ${AU.seat.sessionId} at ${Math.round(performance.now())} ms`);
            const SU = eq;
            eq = null, null !== SU && ku(LU, SU.mask, SU.frames);
            const cU = qq.get(AU.conn);
            return qq.clear(), void 0 !== cU && (iu(null), Pu(AU.conn, cU.code, cU.reason)), AU
          } finally {
            var RU;
            null === FU || void 0 === FU || FU.removeEventListener("abort", lU), yw === uU && yu(hw, null), (null === (RU = nq) || void 0 === RU ? void 0 : RU.join) === uU && (nq = null)
          }
        }(UU.target, {
          signal: TU,
          rejoin: OU(UU.target),
          early: qU,
          pageReady: KU
        });
        return lU = !0, {
          kind: "joined",
          game: AU
        }
      } catch (BU) {
        if (BU instanceof DOMException && "AbortError" === BU.name || wU()) return {
          kind: "ZU"
        };
        if (wu) return {
          kind: "stopped"
        };
        if (Tq && (Tq = !1, await pU().catch((UU => {
            console.warn(`${PK} the cached traffic code could not be dropped`, UU)
          }))), !lu && null === await GT) return {
          kind: "stopped"
        };
        if (BU instanceof tj.b) return FU(BU, performance.now() - JU), {
          kind: "failed",
          error: BU,
          reloading: !1
        };
        const UU = BU instanceof qj.d && BU.code === nU.c.outdatedVersion.code,
          jU = () => null === hw,
          eU = await vl({
            site: bn.JOIN_SITE,
            error: BU,
            outdated: UU
          }, (() => {
            FU(BU, performance.now() - JU)
          }), {
            stillWanted: jU
          });
        return {
          kind: "failed",
          error: BU,
          reloading: eU
        }
      } finally {
        var EU;
        lU || AU.end(), ap.c.releaseHold(uU);
        const UU = null === (EU = qU) || void 0 === EU ? void 0 : EU.release();
        UU && (0, bn.reportUnusedSeat)(UU, BT)
      }
    }

    function ou(UU, jU) {
      return UU.stack = jU.stack, UU
    }

    function Eu(UU) {
      return UU.session ? mT.forJoin(UU.session.gameNameWithVariation) : Promise.resolve()
    }

    function Bu(UU, jU) {
      mT.ahead(UU, jU)
    }

    function Zu(UU, jU) {
      return (0, we.w)(jU), new Promise(((eU, nU) => {
        const FU = () => {
          nU((0, we.g)(jU))
        };
        jU.addEventListener("abort", FU, {
          once: !0
        }), UU.then((UU => {
          jU.removeEventListener("abort", FU), eU(UU)
        }), (UU => {
          jU.removeEventListener("abort", FU), nU(UU)
        }))
      }))
    }

    function ru() {
      Yu(null, arguments.length > 0 && void 0 !== arguments[0] && arguments[0])
    }

    function Yu(UU) {
      var jU, eU, nU;
      let FU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      var OU;
      (Fl(null === UU ? "left" : "replaced"), null === UU && Cq.done(), null === (jU = Eq) || void 0 === jU || jU.left(), function() {
        const UU = sw;
        null !== UU && aA(UU, "left")
      }(), null === iT || iT.left) || (iT.left = !0, null === (OU = (0, dU.i)()) || void 0 === OU || OU.socketLeft(), (0, lU.t)({
        websocketUrl: null
      }));
      yw && (0, we.m)(yw, new DOMException("the join was left", "AbortError")), Qu(null !== UU), null === (eU = ww) || void 0 === eU || eU.leave();
      const pU = hw;
      null !== UU && ap.c.setGame(UU.game), yu(null, null !== (nU = null === UU || void 0 === UU ? void 0 : UU.controller) && void 0 !== nU ? nU : null), (0, tp.c)().leave(FU), null === pU || void 0 === pU || pU.leave(), null === UU && (hu = !0, Vu()), gu(0), (0, ee.e)()
    }

    function Iu() {
      return null !== cT && 0 !== (cT.headerWord(Fn.N.LoadSteps) & Fn.X.PlayerBound) && tl() && !Uu.isShown()
    }

    function Gu() {
      let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
      const jU = performance.now();
      return (0, Xn.n)(UU, jU - Fq, jU - Oq)
    }
    let hu = !1;

    function Vu() {
      const UU = cT;
      !hu || Sw || Fu || (hu = !1, wu || null === UU || UU.isStopped || UU.releaseLeftGame())
    }

    function yu(UU, jU) {
      null !== jU && jU !== yw && (Pq = document.hidden), null === UU ? dq.end() : null === hw && dq.join(Iu);
      const eU = UU !== hw;
      if (hw = UU, yw = jU, Mq.joined(UU), eU && null !== cq) try {
        cq.joinChanged()
      } catch (nU) {
        sA(nU)
      }
      null === hw && null === yw || (hu = !1), null === hw && null === yw && ap.c.setGame(void 0)
    }

    function iu(UU) {
      yu(UU, yw)
    }

    function gu(UU) {
      const jU = cT;
      return null !== zT && !wu && null !== jU && !jU.isStopped && (!!zT(qj.l, 0, (0, qj.F)(UU)) && (Ew = !0, 0 === UU || Sw || Ul(jU, !1, "all"), !0))
    }

    function Qu() {
      var UU, jU;
      arguments.length > 0 && void 0 !== arguments[0] && arguments[0] || (0, UF.e)();
      const eU = null !== (UU = null === (jU = kw) || void 0 === jU ? void 0 : jU.overflow) && void 0 !== UU ? UU : null;
      kw = null, null !== eU && (0, bn.reportEventOverflow)(eU, BT)
    }

    function Cu() {
      null !== hw || null !== yw ? ru(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) : TA()
    }

    function mu(UU, jU) {
      console.warn(`${PK} the event buffer refused records in ${jU} frames (categories ${UU})`), wu || (null !== kw ? ku(kw, UU, jU) : null !== yw && function(UU, jU, eU) {
        var nU;
        const FU = function(UU, jU) {
          return null === UU ? "drop" : UU.activated ? "keep" : 0 !== (jU & Fn.y.NetSession) ? "fail" : "drop"
        }((null === (nU = nq) || void 0 === nU ? void 0 : nU.join) === UU ? nq : null, jU);
        "keep" === FU ? eq = {
          mask: jU,
          frames: eU
        } : "fail" === FU && (0, we.m)(UU, new Error("the join's net session was lost to an event overflow"))
      }(yw, UU, jU))
    }

    function ku(UU, jU, eU) {
      const nU = UU.overflow ??= {
        frames: 0,
        acks: 0,
        mask: 0,
        outcome: null
      };
      nU.frames += eU, nU.acks++, nU.mask |= jU;
      const FU = function(UU, jU, eU) {
        if (0 === (UU & Fn.y.NetSession)) return "none";
        const nU = null !== jU.rejoinedAt && eU - jU.rejoinedAt < IO;
        return null === jU.rejoin || nU ? "fail" : "rejoin"
      }(jU, UU, performance.now());
      "none" !== FU && queueMicrotask((() => {
        if (kw !== UU) return;
        const jU = "rejoin" === FU && Gu();
        nU.outcome = jU ? "rejoined" : "failed", du(function(UU, jU) {
          return {
            code: 0,
            name: "eventOverflow",
            reason: "Your game fell behind the server.",
            canReconnect: UU,
            automaticallyReconnect: jU,
            requiresRefresh: !1
          }
        }(null !== UU.rejoin, jU), UU.rejoin, jU), ru(), jU && (jq = performance.now())
      }))
    }

    function su() {
      nu && function(UU, jU) {
        let {
          mesh: eU,
          worldgen: nU,
          modelPool: FU
        } = UU;
        "landingPage" === jU ? (null === eU || void 0 === eU || eU.stopWorkers(), null === nU || void 0 === nU || nU.stopWorker(), null === FU || void 0 === FU || FU.stopWorkers()) : ((0, Dj.j)(jU) || "inGame" === jU) && (null === eU || void 0 === eU || eU.restartWorkers(), null === FU || void 0 === FU || FU.startWorkers())
      }({
        mesh: sT,
        worldgen: QT,
        modelPool: ew
      }, Dj.e.get("gameState"))
    }

    function bu(UU) {
      Fu = UU, Ou && Mu(Ou, UU), Vu()
    }

    function Mu(UU, jU) {
      UU.style.visibility = jU ? "visible" : "hidden"
    }

    function xu(UU) {
      var jU;
      const eU = UU.roomName,
        nU = null !== (jU = UU.joinOptions.lobbyName) && void 0 !== jU ? jU : null;
      return () => {
        Nu(eU, nU)
      }
    }

    function vu() {
      return eU.e(163).then((() => eU(56711))).then((UU => {
        let {
          invalidateGuestTrafficCode: jU
        } = UU;
        return jU()
      })).catch((UU => {
        console.warn(`${PK} the cached traffic code could not be dropped`, UU)
      }))
    }

    function Pu(UU, jU, eU) {
      var FU, OU, pU;
      let KU = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      if (wu) return;
      if ((null === (FU = kw) || void 0 === FU ? void 0 : FU.conn) !== UU) return void(null !== yw && qq.set(UU, {
        code: jU,
        reason: eU
      }));
      Fl("lost");
      const TU = (null === (OU = bq) || void 0 === OU ? void 0 : OU.conn) !== UU,
        {
          rejoin: wU,
          game: qU,
          joinedAt: uU
        } = kw;
      Qu(), WA();
      const AU = (0, Tj.f)(jU, (0, VO.e)(UU));
      if (console.info(`${PK} the game's connection closed with code ${jU} (${null!==(pU=AU.name)&&void 0!==pU?pU:"unrecognised"})`), jU === nU.c.gameOrPluginKick.code || KU || (0, bn.reportDisconnect)(AU, BT, {
          closeReason: eU,
          sinceJoinedMs: performance.now() - uU,
          game: qU
        }), AU.requiresRefresh) {
        const UU = "outdatedVersion" === AU.name,
          eU = new Error(`the game's connection closed with code ${jU}`),
          nU = () => null === kw && null === yw;
        return void vl({
          site: bn.JOIN_SITE,
          error: eU,
          outdated: UU
        }, (() => {
          nU() && du(AU, null, !1)
        }), {
          stillWanted: nU
        })
      }
      const lU = AU.canReconnect ? wU : null,
        JU = null !== lU && (AU.automaticallyReconnect || TU && Pq && "inactivity" === AU.name) && Gu(jU);
      du(AU, lU, JU)
    }

    function du(UU, jU, eU) {
      var FU;
      let OU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {
        reasonKey: null,
        canPlayAgain: !1
      };
      if (Tu) return;
      ap.c.unwantedLeave(eU && null !== jU && 0 === Kq.size), null === (FU = pq) || void 0 === FU || FU.abort();
      const pU = new AbortController;
      pq = pU;
      const KU = null === jU ? null : () => {
        pU.signal.aborted || (pU.abort(), jU())
      };
      if (eU && null !== KU) {
        const jU = UU.code === nU.c.roomOutOfMemory.code;
        Fq = performance.now(), jU && (Oq = Fq);
        const eU = new Qe.d(Xn.d, (() => {
          Fq = performance.now(), jU && (Oq = Fq), KU()
        }));
        pU.signal.addEventListener("abort", (() => {
          eU.stop()
        }))
      }
      const TU = {
        code: UU.code,
        name: UU.name,
        reason: UU.reason,
        reasonKey: OU.reasonKey,
        reconnect: KU,
        reconnecting: eU,
        requiresRefresh: UU.requiresRefresh,
        canPlayAgain: OU.canPlayAgain
      };
      if (Kq.size > 0)
        for (const nU of [...Kq]) try {
          nU(TU)
        } catch (wU) {
          console.error(`${PK} an unwanted-leave listener threw`, wU)
        } else hj((0, rj.h)(UU, null !== KU, eU), pU.signal).then((jU => {
          jU && (null !== KU ? KU() : UU.requiresRefresh && (0, Hj.i)())
        }))
    }
    const UA = {
      attachSocket: UU => KA(UU),
      onConnection: UU => (uq.add(UU), () => {
        uq.delete(UU)
      }),
      sendRaw: (UU, jU) => {
        const eU = iT;
        return null !== eU && eU.conn === UU && Rl(eU, jU)
      },
      leaveRoom: gu,
      closeSocket: UU => {
        var jU;
        (null === (jU = iT) || void 0 === jU ? void 0 : jU.conn) === UU && TA()
      },
      flushNet: wA
    };

    function jA(UU) {
      var jU;
      let {
        aux: eU,
        payload: nU
      } = UU;
      null === (jU = cT) || void 0 === jU || jU.queueOptions(eU, nU)
    }

    function eA(UU, jU) {
      jA(function(UU, jU) {
        return ip = UU ? {
          preventMovement: jU
        } : null, UU ? gp(jU) : {
          aux: nn.sc.AdEnd,
          payload: yp
        }
      }(UU, jU))
    }

    function nA(UU) {
      var jU;
      Yw = UU, null === (jU = cT) || void 0 === jU || jU.setUiPrefs(UU)
    }

    function FA(UU, jU) {
      ET.setMaster(UU, jU)
    }

    function OA(UU) {
      var jU;
      Iw = UU, null === (jU = cT) || void 0 === jU || jU.setEnvPrefs(UU)
    }

    function pA(UU) {
      var jU;
      Gw = UU, null === (jU = cT) || void 0 === jU || jU.setLookPrefs(UU)
    }

    function KA(UU) {
      var jU;
      let eU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new URL(UU.url).origin,
        nU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      if (UU.readyState === WebSocket.CLOSING || UU.readyState === WebSocket.CLOSED) return console.warn(`${PK} a closing or closed socket can't be attached`), null;
      const FU = cT;
      if (!FU || FU.isStopped) return console.warn(`${PK} no core is running to attach a socket to`), UU.close(), null;
      if (null === (0, dU.i)()) return console.warn(`${PK} the game has not started to attach a socket to`), UU.close(), null;
      if (aw > nn.C) return console.warn(`${PK} this core has attached all the sockets it can; reload to play on`), UU.close(), null;
      if (Ew && !Sw && (Ul(FU, !1, "all"), FU.isStopped || wu)) return UU.close(), null;
      TA();
      const OU = aw++;
      if (!DA(FU, "open", OU, nU ? nn.oc.Resume : 0)) return UU.close(), null;
      nU || je.e.reset(), nq = null === yw ? null : {
        join: yw,
        conn: OU,
        activated: !1
      }, UU.binaryType = "arraybuffer";
      const pU = new yn((() => {
          ! function(UU, jU) {
            if (iT !== jU || UU.isStopped || null === AA(jU, KT)) return;
            jU.detach(), iT = null, uA(UU, jU, KT, "", !0), jU.ws.close()
          }(FU, KU)
        })),
        KU = {
          ws: UU,
          conn: OU,
          pending: [],
          pendingBytes: 0,
          left: !1,
          resume: nU,
          token: null,
          detach: () => {
            pU.dispose(), UU.removeEventListener("message", TU), UU.removeEventListener("open", wU), UU.removeEventListener("close", qU)
          }
        },
        TU = UU => {
          if (UU.data instanceof ArrayBuffer) {
            var jU;
            const eU = new Uint8Array(UU.data);
            pU.heard(), KU.token = null !== (jU = (0, gn.b)(eU)) && void 0 !== jU ? jU : KU.token,
              function(UU, jU, eU) {
                Ql(UU, (() => {
                  UU.rings.net.writeFrame(jU, eU) || UU.crash(Dn.t, `a socket frame of ${eU.byteLength} bytes did not fit the net-in ring`)
                }));
                const nU = UU.rings.net.cursor >= pT;
                !bl() && (nU || UU.netWrittenSinceFrame >= OT) && Ul(UU, !1, document.hidden ? "all" : "budget");
                xl(UU)
              }(FU, OU, eU)
          }
        },
        wU = () => {
          nU || (0, WU.F)("wasm_socket_open", performance.now());
          for (const jU of KU.pending.splice(0)) UU.send(jU);
          KU.pendingBytes = 0
        },
        qU = UU => {
          if (iT === KU && FU.rings.net.cursor > 0 && Ul(FU, !1, "all"), iT === KU) {
            if (KU.detach(), iT = null, uA(FU, KU, UU.code, UU.reason) || qA(FU, KU)) return;
            DA(FU, "close", OU), lA(OU, KU.left), Pu(OU, UU.code, UU.reason)
          }
        };
      return UU.addEventListener("message", TU), UU.addEventListener("open", wU), UU.addEventListener("close", qU), iT = KU, null === (jU = (0, dU.i)()) || void 0 === jU || jU.socketAttached(OU), (0, lU.t)({
        websocketUrl: eU
      }), OU
    }

    function TA() {
      const UU = iT;
      if (!UU) return;
      const jU = cT,
        eU = UU.resume;
      eU && (wA(), iT !== UU) || (iT = null, UU.detach(), UU.ws.close(), null !== jU && (qA(jU, UU) || eU && uA(jU, UU, TT)) || (null !== jU && DA(jU, "close", UU.conn), lA(UU.conn, UU.left)))
    }

    function wA() {
      const UU = cT;
      null !== UU && !UU.isStopped && !wu && !Sw && UU.rings.net.cursor > 0 && Ul(UU, !1, "all")
    }

    function qA(UU, jU) {
      var eU;
      if (!jU.resume) return !1;
      const nU = sw;
      return null !== nU && null !== jU.token && "" !== jU.token && (nU.pendingHold = {
        conn: jU.conn,
        token: `${nU.roomId}:${jU.token}`
      }), DA(UU, "close", jU.conn), null === (eU = (0, dU.i)()) || void 0 === eU || eU.socketDetached(jU.conn), !0
    }

    function uA(UU, jU, eU) {
      let nU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "",
        FU = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
      const OU = AA(jU, eU);
      if (null === OU) return !1;
      const {
        held: pU,
        token: KU,
        game: TU,
        joinedAt: wU
      } = OU;
      if (!DA(UU, "close", jU.conn, nn.E.Held)) return !0;
      console.warn(`${PK} the game's connection ${FU?"went silent":`dropped with code ${eU}`}, holding it`);
      const qU = {
        closeReason: nU,
        sinceJoinedMs: performance.now() - wU,
        game: TU
      };
      return (0, bn.reportDisconnect)((0, Tj.f)(eU), BT, qU, FU ? "silent" : void 0), pU.heldConn = jU.conn, pU.dropCode = eU, pU.pendingHold = {
        conn: jU.conn,
        token: `${pU.roomId}:${KU}`
      }, Sw || Ul(UU, !1, "all"), !0
    }

    function AA(UU, jU) {
      const eU = sw,
        FU = kw,
        OU = UU.token;
      return null === eU || null === FU || wu || UU.left || FU.conn !== UU.conn || null === OU || "" === OU ? null : (0, nU.h)(jU) && eU.resume.canHoldSeat() ? {
        held: eU,
        token: OU,
        game: FU.game,
        joinedAt: FU.joinedAt
      } : null
    }

    function lA(UU, jU) {
      var eU;
      null === (eU = (0, dU.i)()) || void 0 === eU || eU.closeGame(UU), (0, Vp.d)().close(UU), jU || (0, lU.t)({
        websocketUrl: null
      })
    }

    function JA() {
      const UU = Uq;
      if (null === UU) return;
      const jU = (0, dU.i)();
      wu || null === jU || jU.ZY(UU) ? Uq = null : performance.now() - Bw.pause >= AT && (Bw.pause = performance.now(), console.warn(`${PK} the cmd ring had no room for SetPaused(${UU}): written before the next frame`))
    }

    function WA() {
      const UU = sw;
      sw = null, null === UU || void 0 === UU || UU.resume.dispose()
    }

    function aA(UU, jU) {
      var eU, nU;
      const {
        heldConn: FU
      } = UU, OU = UU.resume.resumingConn;
      UU.heldConn = 0, UU.pendingHold = null, sw === UU && (sw = null), "left" === jU ? UU.resume.leave() : UU.resume.dispose(), 0 === dw || (null === (eU = iT) || void 0 === eU ? void 0 : eU.conn) !== dw || "left" === jU && (null === (nU = hw) || void 0 === nU ? void 0 : nU.conn) === dw || HA(dw), "gaveUp" === jU && 0 !== OU && HA(OU), 0 !== FU && "refused" !== jU && (console.info(`${PK} the game held through its drop ${"left"===jU?"was left":"is given up"}`), null === cT || cT.isStopped || DA(cT, "close", FU), lA(FU, !1))
    }

    function zA(UU, jU) {
      const eU = jU.indexOf(":");
      return {
        roomId: eU < 0 ? UU.roomId : jU.slice(0, eU),
        roomToken: jU.slice(eU + 1)
      }
    }

    function fA(UU) {
      (0, fU.logClientMeasurement)("join_preload", UU, {
        client: "wasm"
      })
    }

    function tA(UU) {
      var jU;
      bw = UU;
      const eU = UU.replayOffer && Pw !== UU.conn;
      vw = eU ? UU.conn : 0, Mw = eU || xw.has(UU.conn) ? 0 : UU.conn, iU.admitted(), UU.conn === dw && (dw = 0);
      const nU = sw;
      null !== nU && (null === (jU = kw) || void 0 === jU ? void 0 : jU.conn) === UU.conn && nU.resume.onInitialInfo(UU)
    }

    function HA(UU) {
      var jU;
      const eU = iT;
      (null === eU || void 0 === eU ? void 0 : eU.conn) === UU && (eU.left = !0, null === (jU = (0, dU.i)()) || void 0 === jU || jU.socketLeft(), (0, lU.t)({
        websocketUrl: null
      }), gu(UU) ? setTimeout((() => {
        iT === eU && TA()
      }), qj.h) : TA())
    }

    function DA(UU, jU, eU) {
      let nU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        FU = !1;
      return Ql(UU, (() => {
        const {
          net: OU
        } = UU.rings;
        FU = "open" === jU ? OU.writeOpen(eU, nU) : OU.writeClose(eU, nU), FU || UU.crash(Dn.t, `a socket ${jU} did not fit the net-in ring`)
      })), FU
    }

    function RA(UU, jU, eU) {
      let nU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const FU = "noContext" === jU ? "noContext" : "blockedAfterLoss" === jU ? "graphicsLost" : UU;
      (0, bn.showUnsupported)(FU, "unsupported", eU, {
        ...nU,
        decline: jU
      })
    }
    const LA = 1500;

    function SA(UU) {
      return (0, fn.G)(UU) && (0, fn.J)(UU)
    }
    const cA = "wasmNoContextWaited";

    function NA(UU, jU) {
      const eU = (0, fn.J)(UU),
        nU = eU ? (0, fn.Sb)() : "",
        FU = jU || (0, fn.zb)(nU) ? "blockedAfterLoss" : eU ? "noContext" : "unsupported",
        OU = `No WebGPU or WebGL2, and WebGL1 lacks ${UU.missing.join(", ")}`;
      return {
        decline: FU,
        detail: "" === nU ? OU : `${OU}; ${nU}`,
        details: {
          missing: UU.missing.join(",")
        },
        retries: "unsupported" !== FU && nu
      }
    }
    const XA = "; again after a reload";

    function oA() {
      try {
        Sl()
      } catch (UU) {
        console.warn(`${PK} stopping before the reload threw`, UU)
      }
    }

    function EA(UU) {
      console.warn(`${PK} ${UU}: reloading once more onto the wasm client`), (0, rp.A)(), (0, bn.flushCrashReports)(Hj.c).then(Hj.i, Hj.i)
    }

    function BA() {
      return nu && "address" !== Pj.p.reason
    }

    function ZA(UU, jU, eU, nU) {
      return zq(UU, jU, eU, nU)
    }

    function rA() {
      null === Hq || null === cT || cT.isStopped || wu || null !== Fw || null === zT || (Fw = Hq(zT, GA, hA().follow))
    }

    function YA() {
      var UU, jU, eU;
      return null !== (UU = null === (jU = XT) || void 0 === jU || null === (eU = jU.textures) || void 0 === eU ? void 0 : eU.files()) && void 0 !== UU ? UU : null
    }

    function IA(UU) {
      hA().follow((jU => {
        null !== jU && Promise.all([Promise.all([eU.e(308), eU.e(65)]).then((() => eU(56770))), (0, rp.Y)()]).then((UU => {
          let [{
            followPagePackFiles: eU
          }, nU] = UU;
          const FU = null === nU || (0, fn.G)(nU) ? "webgl" : nU.backend;
          eU(jU, Wp.h, FU, (UU => {
            Wp.h.setPageFiles(UU)
          }), GA)
        }), (jU => {
          console.warn(`${PK} the texture pack's files didn't load: the previews draw the shipped ones until the next opens`, jU), UU()
        }))
      }))
    }

    function GA(UU, jU) {
      console.warn(`${PK} ${UU}`, jU)
    }

    function hA() {
      return NT ??= new eK({
        load: UU => Promise.all([eU.e(308), eU.e(81)]).then((() => eU(56779))).then((jU => {
          let {
            startPageTexturePackFeed: eU
          } = jU;
          return eU(GA, UU)
        })),
        store: mU.d,
        Hu: UU => {
          GT.then((() => {
            (0, bn.reportTexturePackFeedLoadFailure)(UU, BT)
          }))
        }
      }), NT
    }
    const VA = UU => hA().follow(UU);

    function yA() {
      return hA().loaded()
    }
    const iA = function(UU, jU, eU) {
        let nU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => performance.now(),
          FU = 0;
        return async function(OU, pU) {
          let KU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !0;
          const TU = ++FU,
            wU = nU() + jU,
            qU = await
          function(UU, jU) {
            let eU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {};
            return new Promise((nU => {
              const FU = setTimeout((() => {
                nU(null), UU.then((UU => {
                  null !== UU && (UU.joinedWithout(), eU(UU))
                }))
              }), jU);
              UU.then((UU => {
                clearTimeout(FU), nU(UU)
              }))
            }))
          }(UU(OU), jU, (UU => {
            TU === FU && KU() && pU(UU, nU() + jU).catch((UU => {
              eU("the texture pack step after the join failed", UU)
            }))
          }));
          return null === qU ? null : pU(qU, wU)
        }
      }((UU => (0, ij.i)(UU) ? hA().request() : hA().forJoin()), jK.d, GA),
      gA = function(UU, jU) {
        let eU = !1;
        return {
          setGamePackConfirm: UU => {
            eU = null !== UU, jU(UU)
          },
          packStep: (jU, nU, FU) => UU(jU, nU, (() => eU && FU()))
        }
      }(iA, (UU => {
        hA().setGamePackConfirm(UU)
      }));

    function QA(UU) {
      gA.setGamePackConfirm(UU)
    }

    function CA() {
      if (wu || null !== cq || null === Dq || null === Sq) return;
      const {
        backend: UU,
        canvas: jU,
        fallbackReason: eU,
        adapterVendor: nU
      } = Sq, FU = Dq;
      Dq = null;
      try {
        cq = FU({
          backend: UU,
          canvas: jU,
          fallbackReason: eU,
          adapterVendor: nU,
          joinedGame: () => wu ? null : hw,
          canSend: () => !wu && null !== hw && hw.conn === Mw,
          inGame: kA,
          shaderPackReach: () => {
            var UU, jU;
            return null !== (UU = null === (jU = ww) || void 0 === jU ? void 0 : jU.reachInJoinedGame()) && void 0 !== UU ? UU : null
          },
          shaderPackImpl: () => {
            var UU, jU;
            return null !== (UU = null === (jU = ww) || void 0 === jU ? void 0 : jU.implInJoinedGame()) && void 0 !== UU ? UU : null
          },
          shaderPackSpotFrames: () => {
            var UU, jU;
            return null !== (UU = null === (jU = cT) || void 0 === jU ? void 0 : jU.shaderPackSpotFrames()) && void 0 !== UU ? UU : null
          },
          kE: () => Ow,
          msaa: () => Lq > 1,
          writeCmd: (UU, jU, eU) => null !== zT && zT(UU, jU, eU),
          takeFailedMeshJobs: () => {
            var UU, jU;
            return null !== (UU = null === (jU = sT) || void 0 === jU ? void 0 : jU.takeFailedMeshJobs()) && void 0 !== UU ? UU : 0
          },
          readLoadCounts: UU => {
            var jU, eU;
            return null !== (jU = null === (eU = cT) || void 0 === eU ? void 0 : eU.readLoadCounts(UU)) && void 0 !== jU && jU
          },
          mainStalled: (UU, jU, eU, nU) => {
            (0, bn.reportMainStall)(UU, jU, eU, nU, BT)
          },
          bZ: UU => {
            var jU, eU, nU;
            return null !== (jU = null === (eU = Wq) || void 0 === eU || null === (nU = eU.bZ) || void 0 === nU ? void 0 : nU.call(eU, UU)) && void 0 !== jU ? jU : -1
          }
        })
      } catch (OU) {
        console.error(`${PK} the frame telemetry didn't start`, OU)
      }
    }

    function mA(UU, jU) {
      try {
        var eU, nU, FU;
        const OU = Aq && null !== (eU = null === (nU = cT) || void 0 === nU || null === (FU = nU.lastHeader) || void 0 === FU ? void 0 : FU.renderPending) && void 0 !== eU ? eU : 0;
        (0, WO.e)(jU, UU, kA() && !(null !== ip), OU)
      } catch (OU) {
        (0, WO.r)(), console.error(`${PK} the quality steps stopped`, OU)
      }
    }

    function kA() {
      return null !== hw && bq === hw && !wu
    }

    function sA(UU) {
      const jU = cq;
      cq = null;
      try {
        null === jU || void 0 === jU || jU.stop()
      } catch {}
      console.error(`${PK} the frame telemetry threw: it stops`, UU)
    }

    function bA(UU) {
      var jU, eU, nU, FU;
      if ((0, Vp.d)().fire(UU), "message" === UU.type) {
        if (Xw++, UU.DK === nn.Yc.ERROR && null !== yw) {
          var OU;
          const {
            text: jU,
            dropsCache: eU
          } = (0, Tj.k)((new TextDecoder).decode(UU.payload));
          Tq ||= eU, (null === (OU = nq) || void 0 === OU ? void 0 : OU.conn) === UU.conn && (wq = jU)
        } else if (UU.DK === Fn.oc.ResumeComplete) {
          var pU;
          Pw = UU.conn, UU.conn === vw && (vw = 0, Mw = xw.has(UU.conn) ? 0 : UU.conn), null === (pU = sw) || void 0 === pU || pU.resume.onResumeComplete(UU.conn)
        }
        return
      }
      UU.phase === nn.H.Left ? ow = UU.conn : UU.phase === nn.H.Activated && (null === (jU = nq) || void 0 === jU ? void 0 : jU.conn) === UU.conn ? nq.activated = !0 : UU.phase === nn.H.Resumed ? function(UU) {
        var jU, eU;
        dw = UU;
        const nU = sw;
        if (null === nU || 0 === nU.heldConn || (null === (jU = iT) || void 0 === jU ? void 0 : jU.conn) !== UU || !iT.resume || null === kw) return;
        console.info(`${PK} the game resumed on conn ${UU}, waiting for its InitialInfo`);
        const FU = nU.heldConn;
        nU.heldConn = 0, iT.resume = !1, kw.conn = UU, (null === (eU = Cw) || void 0 === eU ? void 0 : eU.conn) === FU && (Cw = {
          conn: UU,
          info: Cw.info
        }), je.e.apply({
          shopInfo: null,
          _shopVersion: gj.e
        })
      }(UU.conn) : UU.phase === nn.H.Held ? function(UU) {
        var jU;
        const eU = sw,
          nU = null !== (jU = null === eU || void 0 === eU ? void 0 : eU.pendingHold) && void 0 !== jU ? jU : null;
        if (null !== eU && null !== nU && nU.conn === UU) return eU.pendingHold = null, eU.heldConn = UU, dw = 0, console.warn(`${PK} the core holds the game, reconnecting`), void eU.resume.onDropped(nU.token);
        if (UU === dw) {
          dw = 0;
          const jU = cT;
          null === jU || jU.isStopped || (console.info(`${PK} the core held again a resumed game the shell ended before its InitialInfo: closing it again`), DA(jU, "close", UU))
        }
      }(UU.conn) : UU.phase === nn.H.Closed && (null === (eU = sw) || void 0 === eU || null === (nU = eU.pendingHold) || void 0 === nU ? void 0 : nU.conn) === UU.conn && (sw.heldConn === UU.conn ? function(UU) {
        const jU = UU.heldConn,
          eU = UU.dropCode;
        aA(UU, "refused"), console.info(`${PK} the core didn't hold the game through its drop: it hadn't started`), queueMicrotask((() => {
          lA(jU, !1), Pu(jU, eU, "", !0)
        }))
      }(sw) : sw.pendingHold = null), UU.phase !== nn.H.Held && UU.phase !== nn.H.Left && UU.phase !== nn.H.Closed || (xw.add(UU.conn), UU.conn === Mw && (Mw = 0));
      const KU = Object.keys(nn.H).find((jU => nn.H[jU] === UU.phase)),
        TU = 0 === UU.code ? "" : ` (code ${UU.code})`;
      console.info(`${PK} conn ${UU.conn}: ${null!==KU&&void 0!==KU?KU:UU.phase}${TU}, ${Xw} raw messages so far`), (null === (FU = hw) || void 0 === FU ? void 0 : FU.conn) !== UU.conn || UU.phase !== nn.H.Left && UU.phase !== nn.H.Closed || iu(null), Qw !== UU.conn || UU.phase !== nn.H.Left && UU.phase !== nn.H.Closed || (Qw = null, null === hw && null === yw && ap.c.setGame(void 0));
      for (const qU of [...uq]) try {
        qU(UU.conn, UU.phase, UU.code)
      } catch (wU) {
        (0, On.k)(wU, `${PK} a connection listener threw`)
      }
    }
    const MA = 9e4,
      xA = 1e3;

    function vA() {
      (0, rp.A)(), eu.forget(), null === hw && null === yw || (0, TF.g)(), queueMicrotask((() => {
        oA(), (0, bn.flushCrashReports)(Hj.c).then(Hj.i, Hj.i)
      }))
    }

    function PA() {
      const UU = cT;
      null === UU || UU.isStopped || null === iT || Sw || !UU.hasPendingCommands() || Ul(UU, !1, "budget")
    }

    function dA(UU) {
      var jU;
      const eU = hw;
      UU.persisted || null === eU || (null === (jU = iT) || void 0 === jU ? void 0 : jU.conn) !== eU.conn || iT.left || eU.leave()
    }

    function Ul(UU, jU, nU) {
      let FU = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3],
        OU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "other";
      const pU = Sw;
      Sw = !0;
      try {
        const KU = UU.rings.net.cursor >= pT;
        KU && "all" !== nU && !document.hidden && Bl("backlog", `a shown tab's net-in is ${UU.rings.net.cursor} bytes behind: one frame reads it all`);
        return function(UU, jU, nU, FU, OU, pU) {
          var KU, TU, wU, qU, uU;
          if (wu) return !1;
          const AU = performance.now();
          if (Ql(UU, el), wu || UU.isStopped) return !1;
          Hl() && Jw("modelsIn");
          JA(), zw = performance.now();
          const lU = zw;
          ow = null, Ew = !1, (0, PU.K)(), null === (KU = dT) || void 0 === KU || KU.beforeFrame(), oO(zw, UU), (0, PU.E)(zw, nl), Lw = !0;
          const JU = jU && tl();
          null !== ZT && Ne.b.beforeFrame(ZT, zw);
          let aU;
          try {
            aU = UU.frame(zw, JU, nU)
          } finally {
            Lw = !1
          }
          if (!aU) return !1;
          const fU = UU.lastFrameKind;
          null === (TU = Xq) || void 0 === TU || TU.frame(UU, fU, {
            enteredMs: AU,
            coreStartMs: lU,
            raf: OU,
            nested: pU,
            skippedAnimationFrames: Nw
          }), pU || (Nw = 0);
          Rq.observe(null !== (wU = null === (qU = UU.lastHeader) || void 0 === qU ? void 0 : qU.chunksCancelled) && void 0 !== wU ? wU : 0);
          const tU = (0, De.d)(fU);
          (function(UU) {
            null !== LK && LK.afterFrame(performance.now(), UU)
          })(tU), null === (uU = oq) || void 0 === uU || uU.frame(UU, zw), jU && (vq = tU);
          tU && ((0, Mj.d)(), (0, We.c)(zw), Qq.frame(zw), dq.end());
          if (null !== cq) try {
            cq.frameRan(UU, zw, performance.now(), fU)
          } catch (DU) {
            sA(DU)
          }
          "drawn" === fU && fl() && function() {
            for (const UU of [...Ep]) UU()
          }();
          UU.forEachNetOut(Dl);
          const HU = iT;
          null !== ow && (null === HU || void 0 === HU ? void 0 : HU.conn) === ow && Rl(HU, qj.n);
          zl(UU), Mq.watching && function(UU) {
            const jU = Mq.frame(bq, UU.headerWord(Fn.N.LoadSteps));
            if (null === jU) return;
            setTimeout((() => {
              hw === jU && bq !== jU && (0, WU.s)()
            }), 0)
          }(UU);
          (function(UU) {
            const jU = 0 !== (UU.headerWord(Fn.N.LoadSteps) & Fn.X.JoinPreload);
            jU !== gw && (gw = jU, (0, bn.setCrashAdPreload)(jU), (0, UF.U)())
          })(UU), jU && (! function(UU) {
            var jU, nU, FU, OU, pU;
            if (null === hw || !tl()) return;
            const KU = UU.headerWord(Fn.N.LoadSteps);
            null === gq || bq === hw && !gq.frame(zw, 0 !== (KU & Fn.Y.TerrainDrawn)) || (gq = null);
            if (0 === (KU & Fn.X.PlayerBound)) return;
            const TU = UU.lastHeader,
              wU = !Aq || 0 === (null === TU || void 0 === TU ? void 0 : TU.renderPending);
            !Iq && wU && (Iq = !0, performance.mark(FT));
            if (bq === hw) return;
            const qU = null !== (jU = null === TU || void 0 === TU ? void 0 : TU.firstView) && void 0 !== jU ? jU : nn.cb.NotYet;
            if (Aq && qU === nn.cb.NotYet) return void(0, JF.m)();
            if (Yq && (!0 !== (null === (nU = (0, dU.i)()) || void 0 === nU ? void 0 : nU.isSessionLive) || !wU)) return;
            var uU;
            bq = hw, dq.shown(), (0, tp.c)().view(), Aq && null !== kw && (0, hO.c)(kw.game, null !== (uU = UU.firstViewTerrainCodes()) && void 0 !== uU ? uU : []);
            const AU = hw;
            if (setTimeout((() => {
                if (hw === AU) {
                  const UU = performance.now();
                  (0, JF.i)((() => {
                    hw === AU && (0, WU.q)(UU)
                  }))
                }
              }), 0), null === (FU = ww) || void 0 === FU || FU.playable(), function() {
                clearTimeout(yT), yT = setTimeout((() => {
                  kA() && kl((UU => {
                    let {
                      prefetchWorldgenWorker: jU
                    } = UU;
                    jU()
                  }))
                }), WT)
              }(), ie(AU, sl), Yq) return;
            Yq = !0, Cq.done(), Qq.shown(), performance.mark(Qp.b), null === (OU = oq) || void 0 === OU || OU.view(), aK((() => ew)), (0, yF.k)("render") && Promise.all([eU.e(110), eU.e(69)]).then((() => eU(7750))).then((UU => {
              let {
                renderDebugPlayable: jU
              } = UU;
              jU()
            }), (UU => {
              console.warn("The render debug topic didn't load", UU)
            }));
            const lU = Math.round(performance.now()),
              JU = UU.readViewQueuedPrograms();
            null !== JU && (0, WU.F)("wasm_view_links", lU, (0, zU.Mb)(JU));
            const aU = null === iq || null === Vq ? 0 : Math.max(0, Vq - iq),
              fU = null === iq ? null : Math.max(0, lU - iq),
              tU = Aq ? UU.readFirstViewWait(aU, null !== fU && void 0 !== fU ? fU : 0) : null;
            null !== tU && (0, WU.E)(tU);
            let HU = null;
            if (Aq && qU !== nn.cb.Drawn) {
              const jU = qU === nn.cb.HeldBackstop ? "held_draws" : "long",
                {
                  cause: eU
                } = Jl(UU);
              if (console.warn(`${PK} playable at ${lU} ms on the first view's ${jU} backstop, ${eU}: it wasn't drawn whole in time`), HU = {
                  backstop: jU,
                  cause: eU
                }, (0, WU.F)("wasm_view_backstop", lU, `${jU}:${eU}`), "long" === jU) {
                var DU, RU;
                const jU = null !== (DU = null === (RU = kw) || void 0 === RU ? void 0 : RU.game) && void 0 !== DU ? DU : "";
                gq = new wF.e((() => {
                  const {
                    cause: eU,
                    census: nU
                  } = Jl(UU);
                  (0, bn.reportFirstViewNoTerrain)(jU, eU, nU, BT), (0, vj.r)("noTerrain")
                }))
              }
            } else console.info(`${PK} playable at ${lU} ms${Aq?"":" (no renderer)"}`);
            null === (pU = Xq) || void 0 === pU || pU.playable({
              at: lU,
              sinceBoundMs: fU,
              rendererBound: Aq,
              shownBy: HU
            }), setTimeout(tq, 0), (0, pe.e)().catch((UU => {
              console.error(`${PK} item sprites didn't load, so item particles show the missing texture`, UU)
            })), Op.d.warm()
          }(UU), tU && null !== hw && 0 !== (UU.headerWord(Fn.N.LoadSteps) & Fn.Y.MeshLanded) && (xq = hw), (0, pp.h)(null !== hw && xq === hw && bq !== hw), (0, pp.k)(null !== hw), (0, pp.o)(null !== hw && bq === hw));
          (0, Dn.F)(UU, {
            worldgen: QT,
            mesh: sT
          }),
          function(UU) {
            UU.forEachEvent(BO);
            for (const jU of EO) try {
              (0, SO.e)(jU)
            } catch (DU) {
              if ((0, On.f)(DU)) {
                UU.crashOn(Dn.k, DU);
                break
              }
              console.error(`${NO} an input action listener threw`, DU)
            }
            EO.length = 0
          }(UU), FU && (0, He.d)();
          return !UU.isStopped
        }(UU, jU, "all" === nU || KU, FU, "animationFrame" === OU && !pU, pU)
      } finally {
        Sw = pU, pU || (tw = performance.now(), Vu())
      }
    }

    function jl(UU) {
      console.error(`${PK} a frame-start listener threw`, UU)
    }

    function el() {
      var UU, jU, eU, nU;
      null === (UU = jw) || void 0 === UU || UU.drain(zT, fT), null === (jU = pw) || void 0 === jU || jU.drain(zT), null === (eU = Kw) || void 0 === eU || eU.drain(performance.now()), fq(zT), null === (nU = Fw) || void 0 === nU || nU.drain()
    }

    function nl(UU) {
      console.error(`${PK} a before-frame listener threw`, UU)
    }

    function Fl(UU) {
      var jU, eU;
      const nU = cT;
      if (null === nU) return;
      if (Tl()) return void Qq.shown();
      const FU = Qq.end(UU, performance.now());
      if (null === FU) return;
      const {
        cause: OU,
        census: pU,
        loadSteps: KU
      } = Jl(nU), TU = {
        cause: OU,
        bound: 0 !== (KU & Fn.X.PlayerBound),
        preload: 0 !== (KU & Fn.X.JoinPreload),
        startupLoaded: tl(),
        renderPending: null !== (jU = null === (eU = nU.lastHeader) || void 0 === eU ? void 0 : eU.renderPending) && void 0 !== jU ? jU : 0,
        wait: nU.readFirstViewWait(0, 0),
        canvasEmpty: null !== Sq && (0, qF.e)(Sq.element, Sq.canvas)
      };
      TU.bound && null === TU.wait && console.warn(`${PK} the first view's wait couldn't be read as the load ended: its report says lacked none`), (0, bn.reportFirstViewUnshown)(sq, FU, TU, pU, BT), "hidden" !== UU && "pagehide" !== UU || (0, bn.flushCrashReports)(Hj.c)
    }

    function Ol() {
      document.hidden ? (Pq = !0, Fl(Kl())) : Qq.pageShown(performance.now())
    }

    function pl() {
      Fl(document.hidden ? Kl() : "pagehide")
    }

    function Kl() {
      return (0, Sn.b)(performance.now()) ? "ad" : "hidden"
    }

    function Tl() {
      var UU;
      return !0 === (null === (UU = cT) || void 0 === UU ? void 0 : UU.isStopped) || wu || (0, rp.g)()
    }

    function wl() {
      var UU, jU, eU;
      return null !== (UU = null !== (jU = null === (eU = kw) || void 0 === eU ? void 0 : eU.game) && void 0 !== jU ? jU : iw) && void 0 !== UU ? UU : ""
    }

    function ql() {
      mq || (mq = !0, Cq.start(performance.now(), document.hidden, rT && null !== cT ? "core_ready" : "boot") && (kq = !0, document.addEventListener("visibilitychange", Al), window.addEventListener("pagehide", ll), nu && (TU.m.subscribe("leftPlayPage", (() => {
        ul("left")
      })), TU.m.subscribe("joinFailed", (() => {
        Cq.done()
      }))), (0, bn.warmCrashCounts)()))
    }

    function ul(UU) {
      var jU, eU;
      if (Tl() || "left" !== UU && nu && !(0, Ln.f)(window.location.pathname)) return void Cq.done();
      const nU = performance.now(),
        FU = Cq.end(UU, nU);
      if (null === FU) return;
      const OU = null !== (jU = null === (eU = (0, AU.e)()) || void 0 === eU ? void 0 : eU.endedAt) && void 0 !== jU ? jU : null,
        pU = (0, AU.g)() ? "showing" : null !== OU && OU >= nU - FU.waitedMs ? "shown" : "none";
      (0, bn.reportBootUnshown)(wl(), FU, {
        matchmaking: (0, ne.c)(),
        pack: (0, aU.c)(),
        videoAd: pU
      }, BT), "hidden" !== UU && "pagehide" !== UU || (0, bn.flushCrashReports)(Hj.c)
    }

    function Al() {
      document.hidden ? ul("hidden") : Cq.pageShown(performance.now())
    }

    function ll() {
      ul(document.hidden ? "hidden" : "pagehide")
    }

    function Jl(UU) {
      const jU = (0, dU.i)(),
        eU = (0, dU.r)(),
        nU = null === jU || null === eU ? null : eU.readDrawCensus(jU.api),
        FU = UU.headerWord(Fn.N.LoadSteps);
      return {
        cause: (0, wF.k)(FU, nU),
        census: nU,
        loadSteps: FU
      }
    }
    const Wl = {
      WorldgenQueued: "wasm_worldgen_queued",
      WorldgenGenerated: "wasm_worldgen_generated",
      ChunkRequested: "wasm_chunk_requested",
      ChunkStored: "wasm_chunk_stored",
      MeshLanded: "wasm_mesh_landed",
      PlayerChunk: "wasm_player_chunk",
      TerrainDrawn: "wasm_terrain_drawn"
    };

    function al(UU) {
      return Object.entries(Wl).filter((jU => {
        let [eU] = jU;
        return 0 !== (UU & Fn.Y[eU])
      })).map((UU => {
        let [, jU] = UU;
        return jU
      }))
    }

    function zl(UU) {
      var jU;
      if (Yq) return void
      function(UU) {
        var jU;
        const eU = !0 === (null === (jU = nq) || void 0 === jU ? void 0 : jU.activated) ? nq.join : null,
          nU = hq.take(UU.headerWord(Fn.N.LoadSteps), {
            activated: eU,
            joining: yw,
            joined: null !== hw
          });
        if (0 === nU) return;
        const FU = performance.now();
        for (const OU of al(nU))(0, WU.A)(OU, FU)
      }(UU);
      if (null === Vq && tl() && (Vq = performance.now()), null === hw || 0 === (UU.headerWord(Fn.N.LoadSteps) & Fn.X.PlayerBound) ? iq = null : iq ??= performance.now(), null === yw && null === hw) return;
      null === Vq || yq || (yq = !0, (0, WU.F)("wasm_startup_loaded", Vq));
      let eU = 0;
      null !== hw ? eU = -1 : !0 === (null === (jU = nq) || void 0 === jU ? void 0 : jU.activated) && (eU = ~Fn.Y.TerrainDrawn);
      const nU = UU.headerWord(Fn.N.LoadSteps) & eU & ~Gq;
      if (0 === nU) return;
      Gq |= nU;
      const FU = performance.now();
      0 !== (nU & Fn.Y.PlayerChunk) && (Cq.done(), Qq.playerChunk(FU, document.hidden), sq = wl(), (0, bn.warmCrashCounts)());
      for (const OU of al(nU))(0, WU.F)(OU, FU)
    }

    function fl() {
      return Aq && tl()
    }

    function tl() {
      return Tw && Hl()
    }

    function Hl() {
      return null === jw || jw.startupDone
    }

    function Dl(UU, jU) {
      const eU = iT;
      (null === eU || void 0 === eU ? void 0 : eU.conn) === UU ? Rl(eU, jU) : rw++
    }

    function Rl(UU, jU) {
      const {
        ws: eU
      } = UU;
      return eU.readyState === WebSocket.OPEN ? (eU.send(jU), !0) : eU.readyState === WebSocket.CONNECTING && UU.pendingBytes + jU.byteLength <= uT ? (UU.pending.push(jU.slice()), UU.pendingBytes += jU.byteLength, !0) : (rw++, !1)
    }

    function Ll() {
      return null !== hw && fl()
    }

    function Sl() {
      var UU, jU, eU, nU, FU, OU, pU, KU, TU, wU, qU, uU, AU, lU, JU, WU, aU, zU, fU;
      wu = !0, Uu.stop(), dq.end(), (0, fK.endLookDebugTake)(), LK = null, WA(), (0, PU.J)().unlockPointer(), (0, PU.F)(null), null === (UU = Uw) || void 0 === UU || UU(), Uw = null, null === (jU = (0, dU.r)()) || void 0 === jU || jU.followCursorAim(null), (0, He.F)(), (0, dU.g)(), ET.stop(), null === (eU = Bq) || void 0 === eU || eU(), Bq = null, null === (nU = Zq) || void 0 === nU || nU(), Zq = null, null === (FU = rq) || void 0 === FU || FU(), rq = null, (0, tp.i)(), lK(null), null === (OU = cq) || void 0 === OU || OU.stop(), cq = null, null === (pU = Nq) || void 0 === pU || pU.stop(), Nq = null, (0, WF.i)(null), null === (KU = gT) || void 0 === KU || KU(), gT = null, null === (TU = QT) || void 0 === TU || TU.stop(), QT = null, null === (wU = sT) || void 0 === wU || wU.stop(), sT = null, null !== (qU = XT) && void 0 !== qU && null !== (uU = qU.textures) && void 0 !== uU && uU.assets && (0, lp.n)(null), null === (AU = XT) || void 0 === AU || AU.stop(), XT = null, oT = null;
      const tU = bT;
      bT = null, tU && (tU.stop(), il(tU)), null === (lU = pw) || void 0 === lU || lU.dispose(), pw = null, null === (JU = Kw) || void 0 === JU || JU.dispose(), Kw = null, jw = null, null === (WU = nw) || void 0 === WU || WU(), nw = null, null === (aU = PT) || void 0 === aU || aU(), PT = null, null !== Rw && (clearTimeout(Rw), Rw = null), null === (zU = dT) || void 0 === zU || zU.stop(), dT = null, ru(), ap.c.release(), TA();
      const HU = Fw;
      Fw = null;
      try {
        null === HU || void 0 === HU || HU.dispose()
      } catch (DU) {
        console.warn(`${PK} the sky's images didn't release`, DU)
      }(0, Kp.f)(null), null === (fU = LT) || void 0 === fU || fU.pagePreviews().endSession(null === (0, Qj.t)())
    }

    function cl(UU) {
      if (!(0, wU.c)() || null !== Ju) return;
      let jU = null,
        eU = null,
        nU = !1,
        FU = !1;
      const OU = {
        cancel: () => {
          var UU;
          nU = !0, FU || (0, tp.c)().releaseHeld(), null !== jU && (clearTimeout(jU), jU = null), null === (UU = eU) || void 0 === UU || UU(), eU = null, Ju === OU && (Ju = null)
        }
      };
      Ju = OU;
      let pU = performance.now();
      const KU = () => {
          jU = setTimeout(TU, 500)
        },
        TU = () => {
          var TU, qU;
          if (jU = null, nU) return;
          const uU = (AU = function(UU) {
            var jU, eU;
            const nU = cT;
            return {
              on: (0, wU.c)(),
              playPage: nu,
              sessionLive: rT && null !== nU && !nU.isStopped && !wu && !lu,
              inGame: null !== hw || null !== yw || null !== nq,
              replay: UU,
              leaveShown: null !== pq || null !== sw,
              socketOpen: null !== iT && !iT.left,
              leaveUnwalked: Ew || Sw || Lw,
              previewsOpen: null !== LT && !LT.pagePreviews().canDropInstance(),
              previewsStopped: null !== (jU = null === (eU = LT) || void 0 === eU ? void 0 : eU.pagePreviews().isStopped) && void 0 !== jU && jU,
              loaderCan: (0, Cj.c)()
            }
          }(UU())).on ? AU.playPage ? AU.sessionLive ? AU.inGame ? {
            reason: "inGame",
            wait: "never"
          } : AU.replay ? {
            reason: "replay",
            wait: "never"
          } : AU.leaveShown ? {
            reason: "leaveShown",
            wait: "never"
          } : AU.loaderCan ? AU.previewsStopped ? {
            reason: "previewsStopped",
            wait: "never"
          } : AU.socketOpen ? {
            reason: "socketOpen",
            wait: "poll"
          } : AU.leaveUnwalked ? {
            reason: "leaveUnwalked",
            wait: "poll"
          } : AU.previewsOpen ? {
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
          var AU;
          if (null === uU) return FU = !0, OU.cancel(), void
          function() {
            var UU, jU, eU, nU, FU, OU, pU, KU;
            const TU = cT;
            if (null === TU) return;
            const wU = performance.now();
            let qU = null;
            try {
              qU = (0, Qj.v)()
            } catch {
              qU = null
            }
            const uU = null === qU ? 0 : qU.buffer.byteLength / 1048576;
            TU.retire(), Sl(), null === (UU = Au) || void 0 === UU || UU(), Au = null;
            const AU = null === (jU = null === (eU = LT) || void 0 === eU ? void 0 : eU.pagePreviews().dropInstance()) || void 0 === jU || jU;
            null === (nU = uu) || void 0 === nU || null === (FU = nU.__destroy_into_raw) || void 0 === FU || FU.call(nU), uu = null, cT = null, ZT = null, zT = null, fT = null, Aq = !1, Wq = null, (0, Re.e)(null), lq = null, Sq = null, ww = null, Tw = !1, cu.forgetInstance(), null === (OU = LT) || void 0 === OU || OU.pageBuiltInAnimationPack().forgetInstance(), null === (pU = Ce.wasmNetReady) || void 0 === pU || pU.call(Ce, (() => 0)), delete window[bp], MT = null;
            const lU = pu;
            if (pu = null, Ku = null === lU ? 0 : Xe(lU), null === (KU = Ou) || void 0 === KU || KU.remove(), Ou = null, !AU) return void EA("the previews kept the page's renderer as the core recycled");
            try {
              var JU;
              null === (JU = qU) || void 0 === JU || JU.grow(0)
            } catch (WU) {
              console.warn(`${PK} the old core's memory would not detach its views`, WU)
            }
            if ((0, Pp.h)(), !(0, Cj.p)()) return void EA("the loader kept the core's instance as it recycled");
            qU = null, rT = !1, GT = IT(), wu = !1, lu = !0, Wu++, ET.resume(), (0, rp.e)(), globalThis.__bloxdCoreRecycles = Wu, console.info(`${PK} core recycled: ${uU.toFixed(1)} MiB wasm memory dropped in ${Math.round(performance.now()-wU)} ms`)
          }();
          const lU = null !== (TU = null === (qU = LT) || void 0 === qU ? void 0 : qU.pagePreviews()) && void 0 !== TU ? TU : null;
          if ("previews" !== uU.wait || null === lU) return "poll" !== uU.wait || performance.now() - pU >= 15e3 ? (OU.cancel(), void console.info(`${PK} core kept: ${uU.reason}`)) : void KU();
          eU = lU.onIdle((() => {
            eU = null, nU || (pU = performance.now(), KU())
          }))
        };
      (0, wU.b)().then((UU => {
        if (!nU) {
          if (null !== UU) return OU.cancel(), void console.info(`${PK} core kept: ${UU}`);
          pU = performance.now(), KU()
        }
      }))
    }

    function Nl() {
      ET.freeSounds()
    }

    function Xl() {
      var UU;
      if (null === (UU = Ju) || void 0 === UU || UU.cancel(), !lu) return;
      lu = !1;
      const jU = performance.now();
      Lu(qu, (() => {})), GT.then((UU => {
        console.info(`${PK} core rebooted after recycle ${Wu}: ${null===UU?"failed":"running"} in ${Math.round(performance.now()-jU)} ms`)
      }))
    }

    function ol(UU, jU) {
      var eU, nU;
      const FU = null !== (eU = null === (nU = bT) || void 0 === nU ? void 0 : nU.details()) && void 0 !== eU ? eU : {},
        OU = UU.site === UT || UU.site === jT || UU.site === bn.RENDER_RELOAD_SITE || UU.site === eT ? UU.error instanceof WebAssembly.RuntimeError || UU.error instanceof Jn.d : !(0, fn.N)(UU.error) && (0, Dn.D)(UU);
      OU && UU.error instanceof Error && (0, Qj.T)(UU.error);
      const pU = OU || UU.site === Dn.v ? (0, bn.readTrap)(UU.error) : null,
        KU = null !== pU && (0, Kn.h)(pU.kind, pU.refusedBytes) ? pU.refusedBytes : 0,
        TU = (0, Cn.p)(),
        wU = null === MT ? (0, ep.l)(function() {
          try {
            return (0, Qj.v)().buffer.byteLength
          } catch {
            return 0
          }
        }(), KU, TU) : MT.ceilingMayRefuse(KU, TU),
        qU = KU > 0 && !wU && BA() && !(0, rp.g)() ? (0, Cn.r)() : void 0;
      var uU;
      if (Sl(), (0, rp.g)()) return eu.releaseNow(), console.warn(`${PK} the session stopped at ${UU.site} as the page reloads`, UU.error), void((0, fn.N)(UU.error) || (null === (uU = UU.header) || void 0 === uU ? void 0 : uU.lastError) === nn.M.CoreBusy || (0, bn.reportStoppedCore)(UU, jU, pU, {
        memoryDetails: FU,
        memoryStep: qU
      }));
      (0, bn.showCrash)(UU, jU, pU, {
        memoryDetails: FU,
        memoryStep: qU
      })
    }

    function El(UU) {
      var jU, eU;
      let {
        text: nU,
        reload: FU,
        stillBlocked: OU
      } = UU;
      if (Tu) return;
      Tu = !0, Cq.done(), (0, UF.gb)(), null === (jU = pq) || void 0 === jU || jU.abort(), pq = null, ap.c.release();
      const pU = nu ? null !== (eU = nU.cancel) && void 0 !== eU ? eU : "general:back" : null;
      !async function(UU, jU, eU) {
        let nU = UU;
        for (; await hj(nU) && jU;) {
          if (null === eU || Ee(!1) || Ee(!0)) return void(0, Hj.i)();
          nU = eU
        }
        nu && (0, Hj.g)("/")
      }({
        ...nU,
        cancel: pU
      }, FU, null === OU ? null : {
        ...OU,
        cancel: pU
      })
    }

    function Bl(UU, jU) {
      const eU = performance.now();
      return !(eU - Bw[UU] < AT) && (Bw[UU] = eU, console.warn(`${PK} ${jU}`), !0)
    }

    function Zl(UU) {
      const {
        input: jU,
        net: eU,
        worker: nU
      } = UU.rings, FU = UU.optionsDropped, OU = jU.dropped + FU + eU.dropped + nU.dropped + rw;
      OU !== Zw && Bl("dropped", `${OU} records dropped so far (input ${jU.dropped}, options ${FU}, net ${eU.dropped}, worker ${nU.dropped}, net-out ${rw})`) && (Zw = OU)
    }

    function rl() {
      var UU, jU;
      const eU = (0, dn.g)();
      if (null === eU) return null;
      const nU = (0, fp.g)((0, KF.k)(eU), (0, tp.c)().distanceCeiling());
      return {
        ...nU,
        horizontal: Math.min(nU.horizontal, null !== (UU = null === (jU = bT) || void 0 === jU ? void 0 : jU.shedDistanceInUse()) && void 0 !== UU ? UU : 1 / 0)
      }
    }

    function Yl(UU) {
      var jU;
      return (null === (jU = pu) || void 0 === jU ? void 0 : jU.surface) === UU
    }
    const Il = new WeakSet;

    function Gl(UU) {
      var jU, eU;
      return {
        samples: Aq ? Lq : null,
        sunShadows: UU,
        renderDistance: null !== (jU = null === (eU = rl()) || void 0 === eU ? void 0 : eU.horizontal) && void 0 !== jU ? jU : null
      }
    }

    function hl(UU) {
      iw = UU, (0, UF.U)()
    }

    function Vl() {
      var UU, jU, eU;
      const nU = rl();
      return {
        ...null === (UU = bT) || void 0 === UU ? void 0 : UU.pageKillSnapshot(),
        renderDistance: null !== (jU = null === nU || void 0 === nU ? void 0 : nU.horizontal) && void 0 !== jU ? jU : null,
        renderDistanceVertical: null !== (eU = null === nU || void 0 === nU ? void 0 : nU.vertical) && void 0 !== eU ? eU : null,
        chunkCap: xT,
        budgetBasis: vT,
        renderBackend: (0, rp.N)(),
        adPreload: gw,
        ...(0, tp.c)().snapshot(),
        ...Wu > 0 && {
          coreRecycles: Wu
        },
        ...(0, vU.j)(),
        ...(0, jF.b)(iw)
      }
    }

    function yl() {
      var UU, jU, eU, nU;
      if (null === bT) return lu ? function() {
        const UU = new FK.d(null, {
            storedChunks: () => 0,
            gpuBytes: () => Ku,
            jsHeapBytes: FK.n,
            jsHeapFloorBytes: (0, FK.j)((0, FF.b)())
          }),
          jU = (0, Qj.R)() ? (0, Qj.v)().buffer.byteLength : 0;
        return UU.read(jU), {
          wasmMainMiB: Math.round(jU / 1048576 * 10) / 10,
          wasmWorkersMiB: 0,
          coreRecycles: Wu,
          ...UU.snapshot(),
          renderBackend: (0, rp.N)(),
          dpr: window.devicePixelRatio
        }
      }() : {};
      const FU = null !== (UU = null === (jU = Sq) || void 0 === jU ? void 0 : jU.canvas) && void 0 !== UU ? UU : null;
      return {
        ...bT.pageKillSnapshot(),
        renderBackend: (0, rp.N)(),
        canvasW: null !== (eU = null === FU || void 0 === FU ? void 0 : FU.width) && void 0 !== eU ? eU : null,
        canvasH: null !== (nU = null === FU || void 0 === FU ? void 0 : FU.height) && void 0 !== nU ? nU : null,
        canvasMP: null === FU ? null : Math.round(FU.width * FU.height / 1e5) / 10,
        dpr: window.devicePixelRatio,
        msaa: null === FU ? null : Lq,
        ...Wu > 0 && {
          coreRecycles: Wu
        }
      }
    }

    function il(UU) {
      var jU;
      console.info(`${PK} wasm memory at the session's end`, UU.details());
      const {
        wasmMainMiB: eU,
        wasmWorkersMiB: nU,
        peakStoredChunks: FU
      } = UU.pageKillSnapshot(), OU = navigator.deviceMemory;
      (0, fU.logClientMeasurement)("wasm_memory_end", {
        wasmMainMiB: eU,
        wasmWorkersMiB: nU,
        peakStoredChunks: FU
      }, {
        client: "wasm",
        renderBackend: null !== (jU = (0, rp.N)()) && void 0 !== jU ? jU : "none",
        os: (0, eF.getOperatingSystem)(),
        deviceMemory: String(null !== OU && void 0 !== OU ? OU : "unreported")
      })
    }

    function gl() {
      null !== bT && (bT.refreshStats(), il(bT))
    }

    function Ql(UU, jU) {
      if (!UU.isStopped) try {
        jU()
      } catch (eU) {
        UU.crash(Dn.w, eU)
      }
    }

    function Cl() {
      return CT ??= eU.e(101).then((() => eU(56788))).catch((UU => {
        throw CT = null, UU
      })), CT
    }
    async function ml() {
      const {
        createWorldgenWorker: UU,
        worldgenWorkerReady: jU
      } = await Cl();
      return await jU(), UU
    }

    function kl(UU) {
      var jU;
      null === (jU = CT) || void 0 === jU || jU.then(UU, (() => {}))
    }
    const sl = {
      joined: () => hw,
      halted: () => wu
    };

    function bl() {
      return performance.now() - Math.max(tw, Hw) >= lT
    }

    function Ml(UU) {
      const jU = document.hidden || Dw ? "all" : "budget";
      Dw = !0;
      const eU = Ul(UU, !1, jU);
      var nU;
      eU && (Zl(UU), null === (nU = bT) || void 0 === nU || nU.afterFrame());
      return eU
    }

    function xl(UU) {
      UU.isStopped || 0 === UU.rings.net.cursor || bl() && !Ml(UU) || UU.rings.net.cursor > 0 && performance.now() - Hw >= lT / 2 && function(UU) {
        Rw ??= setTimeout((() => {
          Rw = null, xl(UU)
        }), lT)
      }(UU)
    }

    function vl(UU, jU) {
      return async function(UU, jU, eU) {
        let {
          stop: nU,
          stillWanted: FU,
          beforeReload: OU
        } = eU;
        const pU = await (0, GO.k)(UU, {
          stillWanted: FU,
          beforeReload: async () => {
            nU(), await Promise.all([(0, bn.flushCrashReports)(Hj.c), null === OU || void 0 === OU ? void 0 : OU()])
          },
          reload: Hj.i
        });
        return pU || jU(), pU
      }(UU, jU, {
        ...arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        stop: Sl
      })
    }
    let Pl = !1;

    function dl() {
      return Pl = !0, async function(UU, jU, nU) {
        const {
          gamePackSource: FU
        } = await eU.e(164).then((() => eU(44522)));
        await gA.packStep(UU, ((eU, OU) => eU.packForGame(UU, FU(jU), OU, nU)), nU)
      }(...arguments)
    }

    function UJ(UU) {
      ! function(UU, jU) {
        UU((UU => {
          null === UU || void 0 === UU || UU.subscribe((UU => {
            let {
              pack: eU,
              gameSource: nU
            } = UU;
            jU(null === nU || null === eU ? null : {
              pack: eU,
              source: "" === nU ? null : nU
            })
          }))
        }))
      }(VA, UU)
    }
    let jJ = !1,
      eJ = null,
      nJ = !1,
      FJ = !1;

    function OJ() {
      var UU;
      jJ || (jJ = !0, Ij = (UU, jU) => (0, cj.H)(Nj.h.get().getCurrentLanguageCode(), UU, jU), Ru("play", fj), (0, lU.p)(new fJ), KU.gameBridge.attach(Kj), uJ().catch((() => {})), (0, dU.u)((UU => {
        Ej(UU.setTextHost)
      })), UU = TJ, Kq.add(UU), function(UU) {
        for (const jU of Aw) UU(jU);
        lw.add(UU)
      }((UU => {
        KJ(pJ[UU])
      })))
    }
    const pJ = {
      booted: OU.n.INITIALISE_NOA,
      texturesIn: OU.n.REGISTRATION,
      modelsIn: OU.n.SETUP_LIFEFORMS
    };

    function KJ(UU) {
      TU.m.Au("matchmakeAndPlayStepCompleted", {
        step: UU,
        totalSubSteps: 1
      })
    }

    function TJ(UU) {
      if (!nJ) return;
      const {
        gameNameWithVariation: jU,
        lobbyName: eU
      } = (0, lU.d)();
      if (UU.code === nU.c.serverUpdating.code && !(0, lU.l)()) return (new fJ).leaveLive(), void qJ(jU, eU);
      sU.e.leftGame(jU, UU.code), TU.m.Au("unwantedLeftGame", {
        reason: wJ(UU),
        requiresRefresh: UU.requiresRefresh,
        canReconnect: null !== UU.reconnect,
        automaticallyReconnect: UU.reconnecting,
        canPlayAgain: UU.canPlayAgain,
        gameNameWithVariation: jU,
        lobbyName: eU,
        leaveCode: UU.code
      }), (new fJ).leaveLive()
    }

    function wJ(UU) {
      return null !== UU.reasonKey ? {
        translationKey: UU.reasonKey
      } : "gameOrPluginKick" === UU.name ? (0, Vj.e)(UU.reason) : `You have disconnected from the server.\n${UU.reason}`
    }

    function qJ(UU, jU) {
      var nU;
      nU = (0, qU.C)(UU, jU), Promise.resolve().then((() => eU(2037))).then((UU => {
        let {
          navigatePreserveSearch: jU
        } = UU;
        jU(nU)
      })).catch((UU => {
        console.warn("[bloxd-wasm-client] the page's router didn't navigate: loading the page instead", UU), (0, Hj.g)(nU)
      }))
    }

    function uJ() {
      return eJ ??= Promise.all([eU.e(104), eU.e(105), eU.e(107), eU.e(106), eU.e(108), eU.e(103), eU.e(125), eU.e(350), eU.e(351), eU.e(115), eU.e(337), eU.e(323), eU.e(314), eU.e(129), eU.e(66)]).then((() => eU(44461))).then((UU => {
        try {
          UU.attachPlayGameSources()
        } catch (jU) {
          throw console.error("[bloxd-wasm-client] the play sources did not attach", jU),
            function(UU) {
              GT.then((jU => {
                null === jU || jU.isStopped || wu ? console.warn(`${PK} the play sources threw as they attached, after the client stopped`, UU) : ol({
                  site: eT,
                  error: UU,
                  header: null
                }, BT)
              }))
            }(jU), jU
        }
      }), (UU => {
        throw eJ = null, new dU.d(UU)
      })), eJ
    }

    function AJ() {
      const UU = (0, wj.e)().catch((UU => {
        throw new dU.d(UU)
      }));
      return Promise.all([uJ(), UU]).then((() => {}))
    }
    async function lJ(UU, jU) {
      OJ(), Pl = !0, nJ = !0;
      let eU = {
          place: UU.place,
          matchedAt: UU.matchedAt
        },
        pU = UU.place.gameNameWithVariation;
      const KU = (0, AU.g)();
      let TU = null;
      const wU = await Xu({
        matchmake: async () => {
          let jU = eU;
          if (eU = null, null === jU) {
            const eU = await UU.rematch();
            if (eU.isError()) throw TU = eU.asError().forward(), new Error(eU.asError().message);
            jU = {
              place: eU.getValue(),
              matchedAt: performance.now()
            }
          }
          pU = jU.place.gameNameWithVariation, await (0, aU.f)();
          return {
            target: await (0, Aj.g)(UU.userContext, jU.place, yA(), KU),
            matchedAt: jU.matchedAt,
            freshMs: Aj.c
          }
        },
        pageReady: AJ,
        onFailure: (UU, jU) => {
          null === TU && function(UU, jU) {
            Cq.done(), (0, bn.reportPageJoinFailure)(UU, BT, jU)
          }(UU, {
            sinceJoinStartMs: jU,
            game: pU
          })
        },
        rejoin: () => () => {},
        invalidateTrafficCode: () => UU.userContext.invalidateTrafficCode(),
        signal: jU
      });
      switch (wU.kind) {
        case "joined":
          if (KU) {
            setTimeout((() => {
              iU.ready()
            }), 0);
            const {
              game: UU
            } = wU;
            (0, AU.v)((() => {
              UU.endJoinAd() && ((0, WU.w)(), iU.adEnded())
            }))
          }
          return FJ || (FJ = !0, mU.g.setItem(QU.Qb, mU.g.getItem(QU.Qb) + 1), (0, CU.is99NightsCrazyGamesBundle)() && mU.g.setItem(QU.Mb, mU.g.getItem(QU.Mb) + 1)), nJ ? (KJ(OU.n.CONNECT_TO_GAME_SERVER), KJ(OU.n.SHADER_PACK), function() {
            var UU, jU;
            return null !== (UU = null === (jU = ww) || void 0 === jU ? void 0 : jU.runsInJoinedGame()) && void 0 !== UU && UU
          }() && (0, gU.reportShaderPackSession)(UU.userContext, pU).catch((UU => {
            console.error("Failed to report the shader pack session", UU)
          })), function() {
            const UU = function() {
              var UU, jU;
              return null !== (UU = null === (jU = ww) || void 0 === jU ? void 0 : jU.couldntRunInJoinedGame()) && void 0 !== UU ? UU : null
            }();
            null !== UU && (0, gU.reportShaderPackCouldntRun)(UU)
          }(), FU.e.value(void 0)) : zJ("The server ended the game as it joined");
        case "failed":
          if (!wU.reloading) {
            if (null !== TU) return TU;
            if ((wU.error instanceof qj.r || wU.error instanceof qj.d) && wU.error.code === nU.c.serverUpdating.code) {
              if (jU.aborted) return zJ("Left the game while it loaded");
              const {
                gameNameWithVariation: UU,
                lobbyName: eU
              } = (0, lU.d)();
              return qJ(UU, eU), zJ("The server is updating")
            }
            return wU.error instanceof tj.b ? FU.e.errorWithCode(wU.error.messageKey, OU.n.SHADER_PACK, {
              severity: "medium"
            }) : FU.e.errorWithCode(function(UU) {
              if (UU instanceof qj.B || UU instanceof xU.e) return UU.message;
              if (JJ(UU)) return (0, Tj.g)(UU.code, UU.serverText);
              return Tj.b
            }(wU.error), OU.n.CONNECT_TO_GAME_SERVER, {
              error: WJ(wU.error) ? wU.error : void 0,
              severity: aJ(wU.error),
              gameServerUnreachable: (0, uj.b)(wU.error),
              joinFailure: (0, uj.h)(wU.error),
              rematch: (0, bU.b)(wU.error),
              gameRefused: (0, MU.b)(wU.error)
            })
          }
          return zJ("Reloading into the new build");
        case "stopped":
          return zJ("The game client stopped, and shows why");
        case "ZU":
          return zJ("Left the game while it loaded")
      }
    }

    function JJ(UU) {
      return UU instanceof qj.r || UU instanceof qj.d && "attach" !== UU.stage
    }

    function WJ(UU) {
      return !(UU instanceof qj.B) && !JJ(UU) && void 0 === (0, uj.b)(UU)
    }

    function aJ(UU) {
      return JJ(UU) ? UU instanceof qj.d && (0, Tj.f)(UU.code).requiresRefresh ? "medium" : "low" : WJ(UU) || UU instanceof qj.B ? "medium" : "low"
    }

    function zJ(UU) {
      return FU.e.errorWithCode(UU, OU.n.CONNECT_TO_GAME_SERVER, {
        severity: "low",
        ZU: !0
      })
    }
    class fJ {
      leave(UU) {
        if ((0, vU.d)()) {
          var jU, eU;
          if ((0, pU.e)()) return;
          (0, JU.e)(!0 === (null === (jU = (0, vU.q)()) || void 0 === jU || null === (eU = jU.currentViewer) || void 0 === eU ? void 0 : eU.unsavedChanges), UU)
        } else this.leaveLive()
      }
      leaveLive() {
        var UU;
        Pl && (null === (UU = yA()) || void 0 === UU || UU.endGamePack());
        if (!nJ) return;
        nJ = !1, (0, kU.f)();
        try {
          var jU;
          null === (jU = (0, dU.r)()) || void 0 === jU || jU.clearWasmCameraScreen()
        } catch (nU) {
          console.error("[bloxd-wasm-client] the camera screen didn't clear", nU)
        }
        const {
          gameNameWithVariation: eU
        } = (0, lU.d)();
        try {
          Cu((0, wU.c)())
        } finally {
          (0, lU.t)({
            websocketUrl: null
          }), TU.m.Au("leaveGame", {
            gameNameWithVariation: eU
          }), (0, uU.V)(), cl(vU.d)
        }
      }
      isReplay() {
        return (0, vU.d)()
      }
    }
  },
  44360: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => FU,
      g: () => nU,
      h: () => KU,
      i: () => pU
    });
    const nU = 12e4,
      FU = 3e4,
      OU = {
        hidden: () => "undefined" !== typeof document && document.hidden,
        listen: UU => "undefined" === typeof document ? () => {} : (document.addEventListener("visibilitychange", UU), () => {
          document.removeEventListener("visibilitychange", UU)
        })
      };

    function pU(UU) {
      return `it sent no start within ${Math.round(UU)} ms`
    }
    class KU {
      constructor(UU, jU) {
        let eU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => performance.now(),
          nU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : OU;
        this.timeoutMs = UU, this.onTimeout = jU, this.now = eU, this.visibility = nU, this.timer = null, this.counted = 0, this.step = null, this.unlisten = void 0, this.unlisten = nU.listen((() => {
          this.onVisibility()
        })), nU.hidden() || this.next()
      }
      cancel() {
        this.pause(), this.unlisten()
      }
      onVisibility() {
        this.visibility.hidden() ? (this.counted += this.credit(), this.pause()) : null === this.timer && this.next()
      }
      credit() {
        const UU = this.step;
        return null === UU ? 0 : Math.min(this.now() - UU.at, UU.ms)
      }
      pause() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null), this.step = null
      }
      next() {
        const UU = this.timeoutMs - this.counted;
        if (UU <= 0) return void this.arm(1e3, (() => {
          this.cancel(), this.onTimeout(this.counted)
        }));
        const jU = Math.min(UU, 5e3);
        this.step = {
          at: this.now(),
          ms: jU
        }, this.arm(jU, (() => {
          this.counted += this.credit(), this.step = null, this.next()
        }))
      }
      arm(UU, jU) {
        this.timer = setTimeout((() => {
          this.timer = null, jU()
        }), UU)
      }
    }
  },
  39137: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => FU
    });
    var nU = eU(938);

    function FU(UU) {
      return [Math.max(nU.g.maxChunkHorizAddDistance, UU[0]), Math.max(nU.g.maxChunkVertAddDistance, UU[1])]
    }
  },
  44291: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => nU
    });
    const nU = {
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
for (const UU in modules) Object.freeze(modules[UU]);