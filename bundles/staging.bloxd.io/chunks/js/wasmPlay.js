export const id = 88;
export const ids = [87, 88];
export const modules = {
  42872: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => kO,
      f: () => LO
    });
    const kO = "The world isn't loaded, so no blocks can be seen.",
      LO = "The world isn't loaded, so nothing in it can be seen."
  },
  41679: (OO, yO, EO) => {
    EO.d(yO, {
      b: () => hO,
      c: () => nO,
      d: () => VO,
      g: () => QO,
      i: () => HO,
      m: () => BO
    });
    var kO = EO(58),
      LO = EO(834);
    const zO = {
      frame: OO => {
        const yO = requestAnimationFrame((() => {
          OO()
        }));
        return () => {
          cancelAnimationFrame(yO)
        }
      },
      afterFrame: OO => {
        const yO = setTimeout(OO, 0);
        return () => {
          clearTimeout(yO)
        }
      },
      hidden: () => "hidden" === document.visibilityState
    };
    class nO {
      constructor() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : LO.b,
          yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : zO,
          EO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {};
        this.idle = OO, this.page = yO, this.onHiddenMount = EO, this.waiting = [], this.cancelIdle = null, this.cancelFrame = null, this.cancelAfterFrame = null, this.starvedFrames = 0, this.starvedFramesToMount = 4, this.shown = !1, this.allMounted = [], this.finishing = !1
      }
      request(OO) {
        let yO = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this.shown ? (OO(), () => {}) : (yO ? this.waiting.unshift(OO) : this.waiting.push(OO), this.schedule(), () => {
          const yO = this.waiting.indexOf(OO);
          yO >= 0 && (this.waiting.splice(yO, 1), this.settle())
        })
      }
      show() {
        this.shown = !0, this.allMounted.length = 0, this.mountWhile((() => !0))
      }
      finish(OO) {
        this.finishing = !0, this.allMounted.length = 0;
        const yO = () => {
          this.mountWhile((() => this.page.hidden())), this.shown || 0 === this.waiting.length ? OO() : (this.mountForTask((() => !this.shown)), this.page.afterFrame(yO))
        };
        this.shown || 0 === this.waiting.length || this.page.hidden() ? yO() : this.page.afterFrame(yO)
      }
      whenAllMounted(OO) {
        return this.shown || this.finishing ? () => {} : 0 === this.waiting.length ? (OO(), () => {}) : (this.allMounted.push(OO), () => {
          const yO = this.allMounted.indexOf(OO);
          yO >= 0 && this.allMounted.splice(yO, 1)
        })
      }
      hurry() {
        1 !== this.starvedFramesToMount && (this.starvedFramesToMount = 1, this.schedule())
      }
      mountForTask() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : () => !0;
        const yO = performance.now();
        for (; this.waiting.length > 0 && OO() && (this.mountNext(), !(performance.now() - yO >= 30)););
      }
      mountWhile(OO) {
        for (; this.waiting.length > 0 && OO();) this.mountNext()
      }
      schedule() {
        0 !== this.waiting.length && (this.cancelIdle ??= this.idle((OO => {
          this.cancelIdle = null, this.mountForTask((() => OO.timeRemaining() >= 8)), this.schedule()
        })), this.cancelFrame ??= this.page.frame((() => {
          this.cancelFrame = null, this.starvedFrames++, this.starvedFrames >= this.starvedFramesToMount && (this.cancelAfterFrame ??= this.page.afterFrame((() => {
            this.cancelAfterFrame = null, this.mountForTask(), this.schedule()
          }))), this.schedule()
        })))
      }
      mountNext() {
        this.starvedFrames = 0;
        const OO = this.waiting.shift(),
          yO = !this.shown,
          EO = performance.now();
        try {
          OO()
        } finally {
          yO && this.onHiddenMount(performance.now() - EO), this.settle()
        }
      }
      settle() {
        if (0 === this.waiting.length) {
          this.stop();
          for (const OO of this.allMounted.splice(0)) OO()
        }
      }
      stop() {
        var OO, yO, EO;
        null === (OO = this.cancelIdle) || void 0 === OO || OO.call(this), this.cancelIdle = null, null === (yO = this.cancelFrame) || void 0 === yO || yO.call(this), this.cancelFrame = null, null === (EO = this.cancelAfterFrame) || void 0 === EO || EO.call(this), this.cancelAfterFrame = null
      }
    }
    let dO = null;

    function BO(OO) {
      return dO = OO, () => {
        dO === OO && (dO = null)
      }
    }

    function HO() {
      var OO;
      null === (OO = dO) || void 0 === OO || OO.hurry()
    }

    function QO(OO) {
      null !== dO ? dO.finish(OO) : OO()
    }
    const hO = (0, kO.createContext)(null);

    function VO(OO) {
      let {
        children: yO,
        first: EO = !1
      } = OO;
      const LO = (0, kO.useContext)(hO),
        [zO, nO] = (0, kO.useState)(null === LO);
      return (0, kO.useEffect)((() => {
        if (!zO && null !== LO) return LO.request((() => {
          nO(!0)
        }), EO)
      }), [EO, zO, LO]), zO ? (0, kO.createElement)(kO.Fragment, null, yO) : null
    }
  },
  11727: (OO, yO, EO) => {
    function kO(OO, yO) {
      return 0 === OO.length ? 0 : OO[Math.min(OO.length - 1, Math.floor(yO * OO.length))]
    }

    function LO(OO) {
      return OO.toFixed(1)
    }
    EO.d(yO, {
      d: () => LO,
      f: () => kO
    })
  },
  38235: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => zO
    });
    const kO = {
        yaw: .61 * Math.PI,
        pitch: Math.PI / 2.05,
        radius: 30,
        target: [0, 0, 0]
      },
      LO = {
        ...kO,
        radius: 33,
        target: [0, 3.9, 0]
      },
      zO = {
        player: kO,
        store: LO,
        showcase: {
          ...LO,
          target: [0, 1.9, 0]
        }
      }
  },
  37750: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => kO
    });
    const kO = new Set(["chunkBorders"])
  },
  41478: (OO, yO, EO) => {
    EO.d(yO, {
      b: () => LO,
      f: () => kO
    });
    const kO = 3,
      LO = {
        recording: !1,
        clipping: !1,
        hasClipBuffer: !1,
        seconds: 0
      }
  },
  38230: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => zO,
      g: () => HO
    });
    var kO = EO(1877),
      LO = EO(38235);

    function zO(OO) {
      var yO;
      return {
        ...LO.d.store,
        yaw: LO.d.store.yaw + (null !== (yO = kO.b[OO].previewYaw) && void 0 !== yO ? yO : 0)
      }
    }

    function nO(OO, yO) {
      OO instanceof Promise ? OO.then(yO).catch((OO => {
        console.error("Couldn't open the preview", OO)
      })) : yO(OO)
    }
    class dO {
      constructor(OO) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, nO(OO, (OO => {
          this.closed ? OO.close() : (this.opened = OO, null !== this.size && OO.resize(this.size.width, this.size.height), null !== this.view && OO.show(this.view))
        }))
      }
      show(OO) {
        var yO;
        this.view = OO, null === (yO = this.opened) || void 0 === yO || yO.show(OO)
      }
      resize(OO, yO) {
        var EO;
        this.size = {
          width: OO,
          height: yO
        }, null === (EO = this.opened) || void 0 === EO || EO.resize(OO, yO)
      }
      close() {
        var OO;
        this.closed = !0, null === (OO = this.opened) || void 0 === OO || OO.close(), this.opened = null
      }
    }
    class BO {
      constructor(OO) {
        this.ready = void 0, this.opened = null, this.size = null, this.cosmetics = new Map, this.armour = null, this.parked = !1, this.still = !1, this.closed = !1, this.ready = Promise.resolve(OO).then((OO => OO.ready)), nO(OO, (OO => {
          if (this.closed) OO.close();
          else {
            this.opened = OO, null !== this.size && OO.resize(...this.size);
            for (const [yO, EO] of this.cosmetics) OO.setCosmetic(yO, EO);
            null !== this.armour && OO.setArmour(this.armour), this.still && OO.setStill(!0), this.parked && OO.setParked(!0)
          }
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var OO, yO;
        return null !== (OO = null === (yO = this.opened) || void 0 === yO ? void 0 : yO.isReady()) && void 0 !== OO && OO
      }
      setCosmetic(OO, yO) {
        var EO;
        this.cosmetics.set(OO, yO), null === (EO = this.opened) || void 0 === EO || EO.setCosmetic(OO, yO)
      }
      setNametag(OO) {
        var yO;
        null === (yO = this.opened) || void 0 === yO || yO.setNametag(OO)
      }
      playEmote(OO) {
        var yO;
        null === (yO = this.opened) || void 0 === yO || yO.playEmote(OO)
      }
      setArmour(OO) {
        var yO;
        this.armour = OO, null === (yO = this.opened) || void 0 === yO || yO.setArmour(OO)
      }
      setParked(OO) {
        var yO;
        this.parked = OO, null === (yO = this.opened) || void 0 === yO || yO.setParked(OO)
      }
      setStill(OO) {
        var yO;
        this.still = OO, null === (yO = this.opened) || void 0 === yO || yO.setStill(OO)
      }
      setOrbit(OO) {
        var yO;
        null === (yO = this.opened) || void 0 === yO || yO.setOrbit(OO)
      }
      resetCamera() {
        var OO;
        null === (OO = this.opened) || void 0 === OO || OO.resetCamera()
      }
      setZoom(OO) {
        var yO;
        null === (yO = this.opened) || void 0 === yO || yO.setZoom(OO)
      }
      async untilDrawn(OO) {
        var yO;
        await this.ready, await (null === (yO = this.opened) || void 0 === yO ? void 0 : yO.untilDrawn(OO))
      }
      resize() {
        for (var OO, yO = arguments.length, EO = new Array(yO), kO = 0; kO < yO; kO++) EO[kO] = arguments[kO];
        this.size = EO, null === (OO = this.opened) || void 0 === OO || OO.resize(...EO)
      }
      close() {
        var OO;
        this.closed = !0, null === (OO = this.opened) || void 0 === OO || OO.close(), this.opened = null
      }
    }
    const HO = new class {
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
        return new dO(this.current().openMob(OO))
      }
      openPet(OO) {
        return new dO(this.current().openPet(OO))
      }
      openMobLineup(OO) {
        return new dO(this.current().openMobLineup(OO))
      }
      client() {
        return this.current().client
      }
      sharesCharacter() {
        return !0 === this.current().sharesCharacter
      }
      openCharacter(OO, yO) {
        return new BO(this.current().openCharacter(OO, yO))
      }
    }
  },
  42959: (OO, yO, EO) => {
    EO.r(yO), EO.d(yO, {
      reportShaderPackCouldntRun: () => hO,
      reportShaderPackFailedInGame: () => VO,
      reportShaderPackSession: () => tO
    });
    var kO = EO(685),
      LO = EO(803),
      zO = EO(1801),
      nO = EO(2195),
      dO = EO(1812),
      BO = EO(41126),
      HO = EO(1136),
      QO = EO(5341);

    function hO(OO) {
      (0, nO.reportClientError)("matchmake_failed", OO, kO.n[kO.n.SHADER_PACK])
    }

    function VO() {
      hO("shaderPack:failedToCompile"), QO.shaderPackPage.loadActivePreset().then((async OO => {
        if (null !== OO && void 0 !== OO && OO.presetCopy) {
          const {
            turnOffFailedPreset: yO
          } = await EO.e(175).then((() => EO(9195)));
          await yO(OO.presetCopy)
        }
      })).catch((OO => {
        console.error("Failed to turn off the shader pack preset", OO)
      }))
    }
    async function tO(OO, yO) {
      var EO;
      const kO = null === (EO = await QO.shaderPackPage.preload()) || void 0 === EO ? void 0 : EO.listing,
        nO = (0, BO.d)();
      kO && null !== nO && await dO.d.reportShaderPackSession(OO, {
        packId: kO.packId,
        sourceHash: kO.sourceHash,
        game: (0, zO.f)(yO, LO.B, "other"),
        playSessionId: nO,
        visitSessionId: (0, HO.getVisitSessionId)()
      })
    }
  },
  11979: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => BO,
      f: () => nO,
      g: () => dO,
      k: () => zO
    });
    let kO = Promise.resolve(),
      LO = !1;

    function zO(OO) {
      kO = OO, LO = !1;
      const yO = () => {
        kO === OO && (LO = !1)
      };
      OO.then(yO, yO)
    }

    function nO() {
      return kO
    }

    function dO() {
      LO = !0
    }

    function BO() {
      return LO
    }
  },
  41130: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => dO,
      g: () => nO,
      i: () => BO,
      l: () => HO
    });
    let kO = 0;
    const LO = new Set;

    function zO() {
      for (const OO of [...LO]) OO()
    }

    function nO(OO) {
      let yO = !0;
      kO++, 1 === kO && zO();
      const EO = () => {
        yO && (yO = !1, null === OO || void 0 === OO || OO.removeEventListener("abort", EO), kO--, 0 === kO && zO())
      };
      return null !== OO && void 0 !== OO && OO.aborted ? EO() : null === OO || void 0 === OO || OO.addEventListener("abort", EO, {
        once: !0
      }), EO
    }

    function dO(OO, yO) {
      const EO = nO(yO);
      return OO.then(EO, EO), OO
    }

    function BO() {
      return kO > 0
    }

    function HO(OO) {
      return LO.add(OO), () => {
        LO.delete(OO)
      }
    }
  },
  41128: (OO, yO, EO) => {
    EO.d(yO, {
      b: () => dO,
      e: () => nO,
      h: () => BO
    });
    var kO = EO(41130);
    let LO = 0;
    const zO = new Set;

    function nO(OO) {
      LO++;
      const yO = (0, kO.g)(),
        EO = () => {
          if (yO(), LO--, 0 === LO)
            for (const OO of [...zO]) OO()
        };
      return OO.then(EO, EO), OO
    }

    function dO() {
      return LO > 0
    }

    function BO(OO) {
      return new Promise((yO => {
        let EO = !1;
        const kO = () => {
            EO || (EO = !0, clearTimeout(nO), zO.delete(kO), setTimeout(yO, 0))
          },
          nO = setTimeout(kO, OO);
        0 !== LO ? zO.add(kO) : kO()
      }))
    }
  },
  41118: (OO, yO, EO) => {
    EO.d(yO, {
      e: () => nO,
      f: () => zO
    });
    const kO = 2;

    function LO(OO) {
      var yO;
      return !0 !== (null === OO || void 0 === OO ? void 0 : OO.saveData) && !/2g$/.test(null !== (yO = null === OO || void 0 === OO ? void 0 : OO.effectiveType) && void 0 !== yO ? yO : "")
    }

    function zO() {
      return LO(navigator.connection)
    }

    function nO(OO) {
      return function(OO, yO, EO) {
        return void 0 !== OO && LO(OO) && "cellular" !== OO.type && (EO || void 0 !== yO && yO > 0 && yO <= kO)
      }(navigator.connection, navigator.hardwareConcurrency, OO)
    }
  },
  9346: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => zO,
      e: () => LO
    });
    let kO = null;

    function LO(OO) {
      kO = OO
    }

    function zO(OO) {
      return null !== kO && kO(OO)
    }
  },
  42962: (OO, yO, EO) => {
    EO.d(yO, {
      b: () => VO,
      d: () => QO
    });
    var kO = EO(809),
      LO = EO(2306),
      zO = EO(1378),
      nO = EO(11919);
    const dO = [250, 500, 1e3, 2e3, 1250],
      BO = 406;

    function HO(OO) {
      if ("object" !== typeof OO || null === OO) return !1;
      const {
        code: yO,
        message: EO
      } = OO, LO = kO.e.duplicateLobbyNameError;
      return (yO === LO.code || yO === BO) && (EO === LO.text || EO === LO.text + kO.m)
    }
    async function QO(OO, yO) {
      let EO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : LO.d;
      for (let LO = 0;; LO++) {
        let nO;
        (0, zO.y)(yO);
        try {
          return await OO()
        } catch (kO) {
          if (nO = dO[LO], void 0 === nO || !HO(kO)) throw kO
        }
        await EO(nO, yO)
      }
    }
    const hO = new Set([kO.e.duplicateLobbyNameError.code, kO.e.lobbyCantBeCreated.code, kO.e.roomDisposedEarlyError.code, kO.e.roomDisposedLateError.code, kO.e.serverRoomLimitReached.code]);

    function VO(OO) {
      if (HO(OO)) return !0;
      const yO = (0, nO.f)(OO);
      return "number" === typeof yO && hO.has(yO)
    }
  },
  11910: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => HO,
      e: () => BO
    });
    var kO = EO(404);

    function LO(OO) {
      if (!OO.startsWith("{")) return OO;
      let yO;
      try {
        yO = JSON.parse(OO)
      } catch {
        return OO
      }
      return function(OO) {
        if (null === (0, kO.zd)(OO)) return !1;
        const {
          params: yO
        } = OO;
        return void 0 === yO || "object" === typeof yO && null !== yO && Object.values(yO).every((OO => "string" === typeof OO))
      }(yO) ? yO : OO
    }
    var zO = EO(1358),
      nO = EO(1400);

    function dO(OO) {
      return (0, zO.x)(nO.d.get().getCurrentLanguageCode(), OO.translationKey, OO.params)
    }

    function BO(OO) {
      const yO = LO(OO);
      return "string" === typeof yO ? yO : dO(yO)
    }

    function HO(OO) {
      const yO = LO(OO);
      return "string" === typeof yO ? yO : dO({
        translationKey: "moderation:kicked",
        params: {
          reason: dO(yO)
        }
      })
    }
  },
  41121: (OO, yO, EO) => {
    EO.d(yO, {
      e: () => GO,
      g: () => ZO
    });
    var kO = EO(699),
      LO = EO(118),
      zO = EO(937),
      nO = EO(696),
      dO = EO(3758),
      BO = EO(404),
      HO = EO(701),
      QO = EO(2264),
      hO = EO(1489),
      VO = EO(6483),
      tO = EO(92),
      gO = EO(741),
      wO = EO(2158),
      bO = EO(718),
      DO = EO(41126),
      UO = EO(32),
      RO = EO(1136),
      KO = EO(1982),
      cO = EO(943),
      FO = EO(40693),
      fO = EO(1611);

    function GO() {
      var OO, yO;
      return [...null !== (OO = navigator.languages) && void 0 !== OO ? OO : [null !== (yO = navigator.language) && void 0 !== yO ? yO : "none"], "En-GB"]
    }

    function ZO(OO, yO, EO, ZO, vO) {
      const JO = (0, kO.k)(yO) ? (0, kO.r)(yO) : null,
        pO = OO.isLoggedIn() && void 0 !== (0, LO.e)(zO.l, gO.siteUsed) ? (0, cO.d)() : null,
        {
          review: mO
        } = (0, fO.e)(),
        jO = {
          cookies: (0, wO.getAllCookiesForGameNameWithVariation)(yO),
          isMobile: (0, tO.isMobile)(),
          isUsingCustomGameTexturePack: null !== JO && vO(JO),
          generalCookies: {
            joinDiscord: !!UO.i.getItem("DiscordPressed"),
            newGo: VO.c,
            ...(0, KO.d)(OO.getMetricsCookies()),
            trafficCode: ZO,
            compliance: tO.compliance
          },
          browserInfo: {
            ua: window.navigator.userAgent,
            name: (0, tO.getBrowserName)(),
            version: (0, tO.getBrowserVersion)(),
            platform: navigator.platform,
            platformType: (0, tO.getPlatformType)(),
            deviceType: (0, bO.d)()
          },
          isLoggedIn: OO.isLoggedIn(),
          lobbyName: EO,
          languages: GO(),
          version: nO.b,
          siteUsed: gO.siteUsed,
          subsiteUsed: gO.subsiteUsed,
          playSessionId: (0, DO.k)(yO),
          visitSessionId: (0, RO.getVisitSessionId)(),
          clientReason: QO.s.reason,
          budgetBasis: (0, FO.g)(),
          utcOffsetMinutes: (0, dO.k)(),
          ...null !== hO.k && {
            diagClaim: hO.k.claimId
          },
          ...null !== pO && {
            webGpuLoss: pO
          },
          ...null !== mO && {
            review: mO
          }
        };
      return null !== JO && (0, BO.tc)(JO) ? (jO.lobbyName = (0, kO.h)(JO, (0, kO.n)(yO), EO), {
        roomName: `classic_${HO.i}`,
        joinOptions: jO
      }) : {
        roomName: yO,
        joinOptions: jO
      }
    }
  },
  11721: (OO, yO, EO) => {
    EO.d(yO, {
      e: () => zO,
      h: () => LO
    });
    let kO = null;

    function LO() {
      kO = performance.now()
    }

    function zO() {
      return kO
    }
  },
  37924: (OO, yO, EO) => {
    EO.d(yO, {
      b: () => dO,
      f: () => zO,
      j: () => nO
    });
    var kO = EO(37686);
    let LO = null;

    function zO(OO) {
      LO = null === OO ? null : {
        ...OO
      }
    }

    function nO(OO) {
      return null === LO ? OO : {
        horizontal: Math.min(OO.horizontal, LO.horizontal),
        vertical: Math.min(OO.vertical, LO.vertical)
      }
    }

    function dO(OO) {
      const [yO, EO] = (0, kO.c)(OO);
      return null === LO ? [yO, EO] : [Math.max(OO[0], Math.min(yO, LO.horizontal)), Math.max(OO[1], Math.min(EO, LO.vertical))]
    }
  },
  42994: (OO, yO, EO) => {
    EO.d(yO, {
      A: () => TO,
      B: () => mO,
      C: () => aO,
      F: () => XO,
      J: () => oO,
      b: () => CO,
      d: () => xO,
      f: () => JO,
      h: () => PO,
      j: () => pO,
      k: () => vO,
      m: () => qO,
      n: () => sO,
      r: () => lO,
      u: () => iO,
      w: () => AO,
      y: () => uO,
      z: () => jO
    });
    var kO = EO(1693),
      LO = EO(24),
      zO = EO(1468),
      nO = EO(4041),
      dO = EO(7286),
      BO = EO(7253),
      HO = EO(5959);
    let QO, hO = !1,
      VO = !1,
      tO = !1,
      gO = !1;
    const wO = 1300,
      bO = 3e3;
    let DO = 0,
      UO = !1,
      RO = !1,
      KO = 0;
    const cO = 2;
    let FO = !1,
      fO = !1;
    const GO = new Set,
      ZO = new Set;

    function vO() {
      return hO
    }

    function JO() {
      return RO
    }

    function pO() {
      return fO
    }

    function mO() {
      return (0, zO.F)() && !fO
    }

    function jO(OO) {
      let yO = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      if (OO !== fO) {
        fO = OO;
        for (const OO of [...ZO]) OO(fO);
        yO && XO()
      }
    }

    function sO(OO) {
      return ZO.add(OO), () => {
        ZO.delete(OO)
      }
    }

    function oO() {
      (0, dO.f)(nO.z.Menu, (0, zO.F)() ? 0 : nO.z.Menu)
    }

    function iO() {
      RO = !1, KO = 0, oO(), XO()
    }

    function lO(OO) {
      return GO.add(OO), () => {
        GO.delete(OO)
      }
    }

    function TO(OO) {
      VO = !1, OO !== hO && (hO = OO, gO = !1, clearTimeout(QO), tO = !hO && FO, hO ? (UO = !1, RO = !1, KO = 0) : mO() && !FO && (RO = !0), FO = !1, hO && !mO() && WO(), eO(), tO && XO())
    }

    function uO(OO) {
      OO !== UO && (UO = OO, OO || XO())
    }

    function qO() {
      VO = !1, gO || !0 !== (0, HO.f)() || (gO = !0, clearTimeout(QO), QO = setTimeout(NO, wO))
    }

    function xO() {
      return (!VO || performance.now() - DO > bO) && (VO = (0, BO.O)().lockPointer(), DO = performance.now()), VO
    }

    function NO() {
      IO() && YO() && xO()
    }

    function IO() {
      return mO() && !hO && !UO && !(0, kO.k)()
    }

    function YO() {
      return tO && (!navigator.userAgent.includes("Firefox/") || Boolean(document.fullscreenElement)) || (0, HO.b)()
    }

    function XO() {
      mO() ? IO() && !RO && YO() && xO() : hO && !FO && WO()
    }

    function aO() {
      RO ? (0, HO.e)() ? rO() : KO = cO : XO()
    }

    function CO() {
      KO > 0 && 0 === --KO && rO()
    }

    function PO() {
      KO = 0
    }

    function rO() {
      IO() && !0 === (0, HO.f)() && xO()
    }

    function WO() {
      FO = !0, (0, BO.O)().unlockPointer()
    }

    function AO() {
      VO = !1, tO = !1, gO = !1, clearTimeout(QO), UO = !1, RO = !1, KO = 0, FO = !1;
      const OO = hO;
      hO = !1, OO && eO()
    }

    function eO() {
      for (const OO of [...GO]) OO(hO);
      LO.l.Bh("pointerLockUpdate", hO)
    }
  },
  41804: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => VO,
      d: () => dO,
      g: () => hO,
      h: () => HO,
      k: () => nO,
      o: () => QO,
      r: () => BO
    });
    let kO = null,
      LO = null,
      zO = null;

    function nO(OO) {
      kO = OO
    }

    function dO() {
      return kO
    }

    function BO(OO) {
      LO = OO
    }

    function HO() {
      return LO
    }

    function QO(OO) {
      zO = OO
    }

    function hO() {
      return zO
    }

    function VO() {
      var OO, yO;
      return !0 === (null === (OO = LO) || void 0 === OO || null === (yO = OO.currentViewer) || void 0 === yO ? void 0 : yO.inPlayback)
    }
  },
  7253: (OO, yO, EO) => {
    EO.d(yO, {
      C: () => vO,
      D: () => JO,
      H: () => pO,
      J: () => UO,
      M: () => nO,
      O: () => dO,
      R: () => ZO,
      b: () => GO,
      f: () => KO,
      j: () => jO,
      l: () => mO,
      p: () => DO,
      s: () => FO,
      v: () => RO,
      z: () => cO
    });
    var kO = EO(7262);
    const LO = {
      lockPointer: () => !1,
      unlockPointer: () => {},
      leaveGame: () => {}
    };
    let zO = LO;

    function nO(OO) {
      zO = null !== OO && void 0 !== OO ? OO : LO
    }

    function dO() {
      return zO
    }
    const BO = new Set,
      HO = new Set;
    let QO = -1;
    const hO = new Set,
      VO = new Set;
    let tO = 0,
      gO = 0;
    const wO = new Set,
      bO = new Set;

    function DO(OO) {
      return BO.add(OO), () => {
        BO.delete(OO)
      }
    }

    function UO(OO, yO) {
      for (const kO of BO) try {
        kO(OO)
      } catch (EO) {
        yO(EO)
      }
    }

    function RO(OO) {
      return HO.add(OO), () => {
        HO.delete(OO)
      }
    }

    function KO(OO, yO) {
      const EO = QO < 0 ? 0 : OO - QO;
      QO = OO;
      for (const LO of HO) try {
        LO(EO)
      } catch (kO) {
        yO(kO)
      }
    }

    function cO(OO) {
      return hO.add(OO), () => {
        hO.delete(OO)
      }
    }

    function FO(OO) {
      return VO.add(OO), () => {
        VO.delete(OO)
      }
    }
    let fO = 0;

    function GO(OO) {
      fO += OO
    }

    function ZO() {
      const OO = fO;
      return fO = 0, OO
    }

    function vO(OO) {
      return wO.add(OO), () => {
        wO.delete(OO)
      }
    }

    function JO(OO) {
      return bO.add(OO), () => {
        bO.delete(OO)
      }
    }

    function pO() {
      tO = 0, gO = 0, QO = -1
    }

    function mO(OO, yO) {
      if ("paced" === OO) return gO += yO, null;
      if ("drawn" !== OO && "skipped" !== OO) return null;
      const EO = yO + gO;
      return gO = 0, EO
    }

    function jO(OO, yO, EO, LO) {
      const zO = (0, kO.i)(yO),
        nO = OO > 0 ? performance.now() : 0;
      for (let kO = 0; kO < OO; kO++)
        for (const OO of wO) try {
          OO()
        } catch (dO) {
          LO(dO)
        }
      if (OO > 0 && GO(performance.now() - nO), null !== EO) {
        for (const OO of hO) try {
          OO(EO)
        } catch (dO) {
          LO(dO)
        }
        tO += EO
      }
      if ("drawn" === yO) {
        const OO = tO;
        tO = 0;
        for (const yO of VO) try {
          yO(OO)
        } catch (dO) {
          LO(dO)
        }
      }
      for (const kO of bO) try {
        kO(OO, zO)
      } catch (dO) {
        LO(dO)
      }
    }
  },
  42867: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => BO
    });
    var kO = EO(42872),
      LO = EO(41478);

    function zO(OO) {
      return {
        current: () => OO,
        watch: () => () => {}
      }
    }

    function nO() {}
    const dO = Object.freeze([0, 0, 0]),
      BO = {
        states: {
          health: zO({
            health: null,
            maxHealth: null,
            shield: null,
            maxShield: null
          }),
          inventory: zO({
            player: [],
            chestOrCreative: [],
            chest: null,
            creative: !1,
            selectedSlot: 0,
            freeSlots: 0
          }),
          hotbar: zO({
            items: [],
            ammo: 0,
            selectedSlot: null
          }),
          stationItems: zO({
            enchantable: {},
            salvageable: {}
          }),
          itemInfo: zO({}),
          creativeVisibility: zO({
            publicLobby: !1,
            shownInGame: {}
          }),
          aura: zO(null),
          heldItemAim: zO({
            gun: !1,
            aimable: !1,
            chargeName: null,
            dashName: null
          }),
          crouching: zO(!1),
          gliderBoostFuel: zO(0),
          flight: zO({
            canFly: !1,
            flying: !1
          }),
          crafting: zO({
            focus: null,
            recipes: [],
            detail: null
          }),
          players: zO({
            ids: [],
            byId: {},
            localId: null
          }),
          lobbyLeaderboardRows: zO({}),
          fullInventory: zO(!1),
          crosshairTarget: zO({
            interactPrompt: null,
            blockText: null,
            neededTool: null
          }),
          localPlayerAlive: zO(!0),
          freeCamera: zO({
            allowed: !1,
            movesFly: !1
          }),
          replay: zO(null),
          replayEdits: zO(null),
          replayRecorder: zO(LO.b),
          replayVideoExporting: zO(!1)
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
          selectHotbarSlot: nO,
          removeInventoryItem: () => !1,
          swapInventorySlots: () => !1,
          moveInventoryItem: () => !1,
          quickMoveInventoryItem: () => null,
          closeChest: nO,
          setInventoryOpen: nO,
          changeIronChestPasskey: nO,
          dragReplayCamera: nO,
          applyTemporaryThirdPerson: nO,
          holdEmoteWheel: nO,
          recordFlyingMiddleText: nO,
          focusCrafting: nO,
          craftRecipe: () => ({
            Pd: 0,
            Gn: null,
            amountAddedToSlot: 0
          }),
          salvageItem: () => !1,
          enchantItem: nO,
          setShopOpen: nO,
          buyShopItem: nO,
          saveBedwarsQuickBuy: nO,
          lobbyManage: nO,
          sendChatMessage: () => !1,
          ignorePlayer: nO,
          reportPlayer: nO,
          reportWorldCodeChat: nO,
          requestDiscordReportKey: nO,
          reportLobbyOrGame: nO,
          playEmote: nO,
          updateMyCosmetic: nO,
          writeOnBoard: nO,
          writeBook: nO,
          writeNameTag: nO,
          setCustomLobbyBlock: nO,
          openIronChest: nO,
          sendCodeCollab: nO,
          clickCodeBlock: nO,
          bindCustomButtonKeys: nO,
          pressCustomButton: nO,
          moveReplayFreecam: nO,
          holdReplayFreecamVertical: nO,
          respawn: nO,
          wakeUp: nO,
          requestLeaderboard: nO,
          completeTask: nO,
          setServerCookie: nO,
          achievementRequest: nO,
          answerUiRequest: nO,
          chooseRewardedAd: nO,
          setCameraZoom: nO,
          setFreeCameraMovesFly: nO,
          setBlockHighlight: nO,
          setCrosshairInteractPrompt: nO,
          setLookSensitivity: nO,
          replayAction: nO,
          setReplayPlaying: nO,
          seekReplay: nO,
          setReplayCameraMode: nO,
          syncReplayCameraMode: nO,
          setReplayCameraKeyframe: nO,
          moveReplayCameraKeyframe: nO,
          deleteReplayCameraKeyframes: nO,
          setReplayPlaybackMark: nO,
          cropReplay: () => !1,
          holdReplayForShaderPackFailure: nO,
          exportReplayVideo: nO,
          toggleRecording: nO,
          saveClip: nO,
          setRecorderPrefs: nO,
          setReplayViewerOpen: nO
        },
        queries: {
          enchantingOffer: () => ({
            perks: [],
            options: []
          }),
          worldCodeAiChunk: () => kO.d,
          worldCodeAiGameState: () => kO.f
        },
        lookups: {
          localPos: () => dO,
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
  7279: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => LO,
      f: () => zO,
      i: () => nO,
      k: () => kO,
      n: () => dO
    });
    const kO = {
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
      LO = ["forward", "backward", "left", "right", "sprint", "jump", "crouch", "primary-fire", "alt-fire", "SpecialAction1", "SpecialAction2", "ReloadGun", "DropItem", "mid-fire", "Zoom", "SwapCameraZoom", "OpenInventory", "OpenLobbyLeaderboard", "OpenShop", "OpenCharacterCustomization", "OpenSettings", "OpenInviteLink", "OpenTasksAndLeaderboard", "OpenCodeEditor", "OpenEmoteWheel", "HideUi", "ShowDebugOverlay", "HotBarSlot1", "HotBarSlot2", "HotBarSlot3", "HotBarSlot4", "HotBarSlot5", "HotBarSlot6", "HotBarSlot7", "HotBarSlot8", "HotBarSlot9", "HotBarSlot10", "toggleFreeCam", "freeCamForward", "freeCamBackward", "freeCamLeft", "freeCamRight", "freeCamUp", "freeCamDown", "recordGame", "recordClip", "replayViewerOpen", "replayPlayPause", "replaySkipBack", "replaySkipForward", "replayChangeCameraMode", "replayLoad", "replaySave", "replaySaveAs", "replayExit", "replaySpeedUp", "replaySpeedDown", "replayTimelineZoomIn", "replayTimelineZoomOut", "replayRecordKeyframe", "replayExportVideo", "AltHeld", "CtrlCrouch", "KeyYPressed", "KeyXPressed", "ToggleFullCoordinateOverlay", "TouchAction1", "TouchAction2", "TouchAction3", "TouchDig", "TouchHold", "TouchTap", "TouchInteract", "TouchBoost", "Custom0", "Custom1", "Custom2", "Custom3", "Custom4", "Custom5", "Custom6", "Custom7", "Custom8", "Custom9", "Custom10", "Custom11", "Custom12", "Custom13", "Custom14", "Custom15"],
      zO = {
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
      nO = {
        jump: [188],
        crouch: [189],
        SwapCameraZoom: [190],
        Zoom: [191],
        "primary-fire": [195],
        "alt-fire": [196]
      },
      dO = [16]
  },
  42884: (OO, yO, EO) => {
    EO.d(yO, {
      b: () => nO,
      f: () => zO,
      i: () => LO
    });
    let kO = null;

    function LO(OO) {
      kO = OO
    }

    function zO(OO) {
      kO === OO && (kO = null)
    }

    function nO() {
      var OO;
      null === (OO = kO) || void 0 === OO || OO()
    }
  },
  42714: (OO, yO, EO) => {
    EO.d(yO, {
      b: () => nO
    });
    var kO = EO(4041),
      LO = EO(4050);

    function zO() {
      document.pointerLockElement && document.exitPointerLock()
    }

    function nO() {
      let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : zO;
      (0, LO.u)(kO.j.PointerLock, kO.l.Releasing, 0, 0, 0), OO()
    }
  },
  41350: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => tO,
      f: () => VO,
      j: () => wO,
      n: () => KO,
      r: () => hO
    });
    var kO = EO(21),
      LO = EO(4041),
      zO = EO(4050),
      nO = EO(4054),
      dO = EO(4185),
      BO = EO(24);
    let HO = !1;
    const QO = [0, 0];

    function hO(OO, yO) {
      if (HO = 0 !== OO || 0 !== yO, (0, nO.b)() && HO) return !1;
      const EO = (0, zO.u)(LO.j.Joystick, 0, OO, yO, 0);
      return EO && (QO[0] = OO, QO[1] = yO), EO
    }

    function VO() {
      return HO
    }
    const tO = {
      Action1: 1,
      Action2: 2,
      Action3: 3,
      Attack: 4,
      Use: 5,
      Interact: 6,
      Boost: 7
    };

    function gO(OO) {
      return OO.classList.contains("TouchKeyHit") && bO() ? null : OO.firstElementChild
    }

    function wO(OO) {
      return OO.classList.contains("TouchKeyHit") && !OO.classList.contains("CanvasZone") ? {
        whole: !bO(),
        keyBox: null
      } : {
        whole: !1,
        keyBox: DO(gO(OO))
      }
    }

    function bO() {
      return document.documentElement.classList.contains(dO.g)
    }

    function DO(OO) {
      return !(OO instanceof HTMLElement) || OO.offsetWidth <= 0 || OO.offsetHeight <= 0 ? null : {
        width: OO.offsetWidth,
        height: OO.offsetHeight
      }
    }

    function UO(OO, yO) {
      const EO = OO => Math.min(65535, Math.round(4 * OO));
      return (EO(OO) | EO(yO) << 16) >>> 0
    }

    function RO(OO) {
      return {
        x: OO.left + OO.width / 2,
        y: OO.top + OO.height / 2,
        radius: Math.min(OO.width, OO.height) / 2
      }
    }
    const KO = new class {
      constructor(OO) {
        this.write = OO, this.elements = new Map, this.canvasLeft = 0, this.canvasTop = 0
      }
      set(OO, yO) {
        let EO = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        yO ? this.elements.set(OO, {
          element: yO,
          hidden: EO
        }) : this.elements.delete(OO), this.measureOne(OO)
      }
      measure() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
          left: this.canvasLeft,
          top: this.canvasTop
        };
        this.canvasLeft = OO.left, this.canvasTop = OO.top;
        for (const yO of this.elements.keys()) this.measureOne(yO)
      }
      hitZone(OO, yO) {
        let EO = null,
          kO = 1;
        for (const LO of this.elements.keys()) {
          const zO = this.shown(LO);
          if (!zO) continue;
          const {
            rect: nO,
            element: dO
          } = zO, BO = RO(nO), HO = Math.max(0, nO.width / 2 - BO.radius), QO = Math.max(0, nO.height / 2 - BO.radius), hO = Math.max(0, Math.abs(OO - BO.x) - HO), VO = Math.max(0, Math.abs(yO - BO.y) - QO), tO = dO.firstElementChild;
          let wO = Math.hypot(hO, VO) / BO.radius;
          const bO = DO(gO(dO));
          bO && (wO = Math.min(wO, Math.max(2 * Math.abs(OO - BO.x) / bO.width, 2 * Math.abs(yO - BO.y) / bO.height))), wO < kO && (EO = {
            code: LO,
            element: dO,
            key: tO,
            ...BO
          }, kO = wO)
        }
        return EO
      }
      measureOne(OO) {
        const yO = this.shown(OO);
        if (!yO) return void this.write(LO.j.TouchZone, OO, 0, 0, 0);
        const {
          rect: EO,
          element: kO
        } = yO, zO = RO(EO);
        this.write(LO.j.TouchZone, OO, zO.x - this.canvasLeft, zO.y - this.canvasTop, UO(EO.width, EO.height));
        const nO = DO(gO(kO));
        this.write(LO.j.TouchZone, 256 | OO, 0, 0, nO ? UO(nO.width, nO.height) : 0)
      }
      shown(OO) {
        const yO = this.elements.get(OO),
          EO = kO.e.get("worldPanelHud");
        if (!yO || yO.hidden || "none" === EO) return null;
        const LO = yO.element.getBoundingClientRect();
        return LO.width <= 0 || LO.height <= 0 ? null : {
          rect: LO,
          element: yO.element
        }
      }
    }(zO.u);
    (0, BO.n)(dO.c, (() => {
      KO.measure()
    }))
  },
  7286: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => dO,
      e: () => nO,
      f: () => HO
    });
    var kO = EO(4041),
      LO = EO(4050);
    const zO = new Set(["button", "checkbox", "color", "file", "image", "radio", "range", "reset", "submit"]);

    function nO(OO) {
      return OO instanceof HTMLElement && (!!(OO.isContentEditable || OO instanceof HTMLTextAreaElement || OO instanceof HTMLSelectElement) || OO instanceof HTMLInputElement && !zO.has(OO.type))
    }

    function dO(OO) {
      let yO = null;
      const EO = EO => {
          const LO = nO(EO);
          LO !== yO && (yO = LO, OO(kO.j.UiCapture, kO.z.Keyboard, 0, 0, LO ? kO.z.Keyboard : 0))
        },
        LO = OO => {
          EO(OO.target)
        },
        zO = OO => {
          EO(OO.relatedTarget)
        },
        dO = () => {
          EO(document.activeElement)
        },
        BO = {
          capture: !0,
          passive: !0
        };
      return document.addEventListener("focusin", LO, BO), document.addEventListener("focusout", zO, BO), document.addEventListener("keydown", dO, BO), EO(document.activeElement), () => {
        document.removeEventListener("focusin", LO, BO), document.removeEventListener("focusout", zO, BO), document.removeEventListener("keydown", dO, BO)
      }
    }
    const BO = new Map;

    function HO(OO, yO) {
      var EO;
      let kO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ui";
      BO.set(kO, (null !== (EO = BO.get(kO)) && void 0 !== EO ? EO : 0) & ~OO | yO & OO);
      let zO = 0;
      for (const LO of BO.values()) zO |= LO;
      return (0, LO.B)(OO, zO & OO)
    }
  },
  42971: (OO, yO, EO) => {
    EO.d(yO, {
      e: () => DO,
      g: () => UO
    });
    var kO = EO(42979),
      LO = EO(2126),
      zO = EO(809),
      nO = EO(2096),
      dO = EO(2256),
      BO = EO(1363),
      HO = EO(741),
      QO = EO(1286);
    async function hO(OO, yO) {
      const {
        "3PSIDMCPP": EO
      } = await (0, QO.postJsonWithMetricsCookiesAndJsonResponse)(`${BO.clientSideServerUrls.indexUrl}/index/app-attestation`, yO, {
        retries: 0
      }, OO.getMetricsCookies());
      OO.setAppAttestedAuthJwt(EO)
    }
    async function VO(OO) {
      if ("mobileAndroid" === HO.siteUsed && await async function(OO) {
          try {
            return await hO(OO, {
              trafficCode: await OO.getTrafficCode()
            }), !0
          } catch (yO) {
            return console.log("The traffic code didn't attest the app; asking it for a token:", yO), !1
          }
        }(OO)) return !0;
      try {
        const {
          token: yO
        } = await (0, dO.e)();
        return await hO(OO, {
          appCheckToken: yO
        }), !0
      } catch (yO) {
        return yO instanceof LO.d && "failed" === yO.code ? (console.warn("The app couldn't get an App Check token:", yO), OO.markAppAttestationTried()) : console.error("Failed to attest the app:", yO), !1
      }
    }
    async function tO(OO, yO) {
      return function(OO) {
        return "object" === typeof OO && null !== OO && OO.code === zO.e.VpnIp.code
      }(yO) && function(OO) {
        return nO.appBridge.supports("appCheck") && OO.isLoggedIn() && !OO.hasTriedAppAttestation()
      }(OO) && await VO(OO)
    }
    var gO = EO(41121),
      wO = EO(40648),
      bO = EO(40812);
    const DO = kO.d.timeForPlayerToConnect - 1e4;
    async function UO(OO, yO, EO, kO) {
      let LO;
      try {
        LO = await OO.getTrafficCode()
      } catch (QO) {
        throw console.error("[bloxd-wasm-client] could not get a traffic code", QO), new bO.v(QO)
      }
      const {
        gameNameWithVariation: zO,
        lobbyName: nO
      } = yO, dO = () => {
        const yO = (0, gO.g)(OO, zO, nO, LO, (OO => {
          var yO;
          return null !== (yO = null === EO || void 0 === EO ? void 0 : EO.isUsingCustomGameTexturePack(OO)) && void 0 !== yO && yO
        }));
        yO.joinOptions.wasmClient = !0;
        const dO = (0, wO.I)();
        return null !== dO && (yO.joinOptions.renderBackend = dO), yO.joinOptions.joinAdHold = kO, yO
      }, {
        roomName: BO,
        joinOptions: HO
      } = dO();
      return {
        endpoint: yO.endpoint,
        roomName: BO,
        joinOptions: HO,
        session: {
          gameNameWithVariation: zO,
          lobbyName: nO,
          playerDbId: OO.whamm
        },
        optionsAfterRefusal: async yO => await tO(OO, yO) ? dO().joinOptions : null
      }
    }
  },
  7505: (OO, yO, EO) => {
    function kO(OO, yO) {
      return nO(OO, yO)
    }

    function LO(OO, yO) {
      return nO(zO(OO), zO(yO))
    }

    function zO(OO) {
      var yO, EO, kO, LO, zO;
      return {
        textureOverrides: null !== (yO = OO.textureOverrides) && void 0 !== yO ? yO : {},
        modelOverrides: null !== (EO = OO.modelOverrides) && void 0 !== EO ? EO : {},
        skyBoxes: null !== (kO = OO.skyBoxes) && void 0 !== kO ? kO : {},
        customCss: null !== (LO = OO.customCss) && void 0 !== LO ? LO : {
          fontFaces: [],
          classStyles: {}
        },
        animations: null !== (zO = OO.animations) && void 0 !== zO ? zO : {}
      }
    }

    function nO(OO, yO) {
      if (OO === yO) return !0;
      if ("object" !== typeof OO || "object" !== typeof yO || null === OO || null === yO || Array.isArray(OO) !== Array.isArray(yO)) return !1;
      const EO = OO,
        kO = yO,
        LO = Object.keys(EO);
      return LO.length === Object.keys(kO).length && LO.every((OO => Object.prototype.hasOwnProperty.call(kO, OO) && nO(EO[OO], kO[OO])))
    }
    EO.d(yO, {
      d: () => LO,
      f: () => kO
    })
  },
  43030: (OO, yO, EO) => {
    EO.d(yO, {
      b: () => FO,
      f: () => KO,
      g: () => wO,
      k: () => gO
    });
    var kO = EO(2306),
      LO = EO(1378),
      zO = EO(42962),
      nO = EO(8980),
      dO = EO(40822),
      BO = EO(40812);
    const HO = {
        "X-Requested-With": "XMLHtttpRequest"
      },
      QO = 3,
      hO = [500, 1500];

    function VO(OO) {
      const yO = new URL(OO);
      return {
        secure: "https:" === yO.protocol || "wss:" === yO.protocol,
        host: yO.host,
        pathname: yO.pathname.replace(/\/+$/, ""),
        search: yO.searchParams.toString()
      }
    }

    function tO(OO, yO, EO) {
      const {
        secure: kO,
        host: LO,
        pathname: zO,
        search: nO
      } = VO(OO);
      return `${kO?"https":"http"}://${LO}${zO}/matchmake/${yO}/${encodeURIComponent(EO)}${nO?`?${nO}`:""}`
    }

    function gO(OO, yO) {
      var EO;
      const kO = null !== (EO = yO.protocol) && void 0 !== EO ? EO : "ws";
      if ("ws" !== kO) throw new Error(`seat reservation asks for the ${kO} transport`);
      const {
        secure: LO,
        host: zO,
        pathname: nO,
        search: dO
      } = VO(OO), BO = new URLSearchParams(dO);
      BO.append("sessionId", yO.sessionId), yO.reconnectionToken && BO.append("reconnectionToken", yO.reconnectionToken);
      return `${LO?"wss":"ws"}://${yO.room.publicAddress||`${zO}${nO}`}/${yO.room.processId}/${yO.room.roomId}?${BO.toString()}`
    }
    async function wO(OO, yO, EO) {
      var dO;
      let HO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const VO = null !== (dO = HO.sleep) && void 0 !== dO ? dO : kO.d,
        gO = new LO.d(HO.signal),
        wO = new nO.b((() => {
          (0, LO.l)(gO.controller, new nO.e("seat"))
        })),
        {
          signal: RO
        } = gO;
      try {
        const kO = await (0, zO.d)((() => async function(OO, yO, EO, kO) {
          var zO;
          const {
            signal: nO,
            sleep: dO
          } = kO, HO = tO(OO, "joinOrCreate", yO), VO = JSON.stringify(EO);
          let gO = null;
          for (let tO = 0; tO < QO; tO++) {
            var wO;
            if (tO > 0) await dO(null !== (wO = hO[tO - 1]) && void 0 !== wO ? wO : 1500, nO);
            let OO;
            (0, LO.y)(nO);
            try {
              OO = await DO(HO, VO, kO)
            } catch (RO) {
              (0, LO.y)(nO), gO = bO(RO);
              continue
            }
            const {
              response: yO,
              answer: EO,
              refusal: zO,
              lost: QO
            } = OO;
            if (null === QO) {
              if (null !== zO) throw UO(zO, EO);
              if (yO.ok && null !== EO && fO(EO)) return EO;
              gO = new BO.s(`seat request answered HTTP ${yO.status}${null===EO?" without JSON":" without a seat"}`, !1, void 0, yO.status)
            } else gO = bO(QO.error)
          }
          throw null !== (zO = gO) && void 0 !== zO ? zO : new BO.s("seat request made no attempt", !1)
        }(OO, yO, EO, {
          ...HO,
          signal: RO,
          sleep: VO
        })), RO, VO);
        return wO.answered(), kO
      } finally {
        wO.stop(), gO.unfollow()
      }
    }

    function bO(OO) {
      return new BO.s(OO instanceof Error ? OO.message : String(OO), !0, OO)
    }
    async function DO(OO, yO, EO) {
      var kO;
      const {
        signal: zO
      } = EO, nO = null !== (kO = EO.fetch) && void 0 !== kO ? kO : fetch, dO = await nO(OO, {
        method: "POST",
        headers: {
          ...HO,
          Accept: "application/json",
          "Content-Type": "application/json"
        },
        body: yO,
        credentials: "include",
        signal: zO
      }), {
        answer: BO,
        lost: QO
      } = await async function(OO) {
        try {
          const yO = await OO.json();
          return {
            answer: "object" === typeof yO && null !== yO ? yO : null,
            lost: null
          }
        } catch (yO) {
          return {
            answer: null,
            lost: yO instanceof SyntaxError ? null : {
              error: yO
            }
          }
        }
      }(dO), hO = null !== BO && "string" === typeof BO.error ? BO.error : null;
      var VO;
      null !== hO && (null === (VO = EO.onRefusal) || void 0 === VO || VO.call(EO));
      return (0, LO.y)(zO), {
        response: dO,
        answer: BO,
        refusal: hO,
        lost: QO
      }
    }

    function UO(OO, yO) {
      return new BO.m(OO, "number" === typeof(null === yO || void 0 === yO ? void 0 : yO.code) ? yO.code : 0, (0, dO.i)(OO).text)
    }
    class RO extends Error {
      constructor(OO, yO) {
        super(OO), this.code = yO, this.name = "SeatHttpError"
      }
    }
    async function KO(OO, yO, EO) {
      let kO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const {
        response: LO,
        answer: zO,
        refusal: nO,
        lost: dO
      } = await DO(tO(OO, "reconnect", yO), JSON.stringify({
        reconnectionToken: EO
      }), kO);
      if (null !== dO) throw dO.error;
      if (!LO.ok) {
        const OO = null !== zO && "number" === typeof zO.code && 0 !== zO.code ? zO.code : LO.status;
        throw new RO(`the seat's reconnect was refused: ${null!==nO&&void 0!==nO?nO:`HTTP ${LO.status}`}`, OO)
      }
      if (null !== nO) throw UO(nO, zO);
      if (null === zO || !fO(zO)) throw new Error("the seat's reconnect answered " + (null === zO ? "without JSON" : "without a seat"));
      return {
        ...zO,
        reconnectionToken: EO
      }
    }
    const cO = 10;

    function FO(OO) {
      if (OO.byteLength < 2 || OO[0] !== cO) return null;
      const yO = 2 + OO[1];
      return yO > OO.byteLength ? null : (new TextDecoder).decode(OO.subarray(2, yO))
    }

    function fO(OO) {
      const yO = OO.room;
      return "string" === typeof OO.sessionId && "object" === typeof yO && null !== yO && "string" === typeof yO.roomId && "string" === typeof yO.processId && "string" === typeof yO.name
    }
  },
  42804: (OO, yO, EO) => {
    EO.d(yO, {
      A: () => JO,
      E: () => ZO,
      F: () => fO,
      I: () => mO,
      L: () => KO,
      N: () => cO,
      O: () => bO,
      S: () => vO,
      W: () => sO,
      _: () => gO,
      bb: () => TO,
      e: () => LO,
      eb: () => UO,
      g: () => iO,
      ib: () => DO,
      jb: () => RO,
      k: () => oO,
      n: () => jO,
      nb: () => FO,
      p: () => tO,
      r: () => wO,
      s: () => pO,
      w: () => GO,
      x: () => lO
    });
    var kO = EO(3745);
    const LO = {
      Chat: 49,
      UiRequestResponded: 91,
      CodeCollab: 89,
      SetCustomLobbyBlock: 60,
      UpdateBook: 56,
      UpdateBoard: 33,
      UpdateMyCosmetic: 45,
      PlayEmote: 90,
      ReqDiscordReportKey: 9,
      UserReport: 11,
      LobbyReport: 12,
      CustomGameReport: 13,
      IgnoreUser: 34,
      ShopMenuChanged: 26,
      GeneralCookieSet: 72,
      CompleteTask: 69,
      OpenIronChest: 80,
      ChangeIronChestPasskey: 81,
      StopSleeping: 78,
      AnalyticsUpdate: 3,
      AchievementRequest: 97,
      GameCodeMessage: 98,
      UiRequestResp: 15,
      QteResponse: 16,
      ItemBought: 25,
      LeaderboardRequest: 40,
      UpdateNameTag: 53,
      LobbyManage: 96
    };

    function zO(OO, yO) {
      return !ArrayBuffer.isView(OO) || OO instanceof DataView ? Array.isArray(OO) ? OO.map((OO => yO(OO))) : OO : Array.from(OO, (OO => yO(OO)))
    }

    function nO(OO) {
      if ("string" !== typeof OO) return OO;
      for (let yO = 0; yO < OO.length; yO++) {
        const EO = OO.charCodeAt(yO);
        if (EO >= 55296 && EO <= 57343) return BO.decode(dO.encode(OO))
      }
      return OO
    }
    const dO = new TextEncoder,
      BO = new TextDecoder;

    function HO(OO) {
      return OO
    }
    let QO;

    function hO(OO) {
      return null === OO || "object" !== typeof OO ? OO : [nO(OO.policy), nO(OO.Md)]
    }

    function VO(OO) {
      return null === OO || "object" !== typeof OO ? OO : [zO(OO.KE, HO), zO(OO.NB, HO)]
    }

    function tO(OO) {
      return null === (yO = OO) || "object" !== typeof yO ? yO : [nO(yO.Rd), nO(yO.Kd)];
      var yO
    }

    function gO(OO) {
      return null === (yO = OO) || "object" !== typeof yO ? yO : [yO.id, yO.eB];
      var yO
    }

    function wO(OO) {
      return null === (yO = OO) || "object" !== typeof yO ? yO : [yO.gz, nO(yO.wz), yO.bz, nO(yO.Rz), yO.fz, yO.Gz, yO.Ln, nO(yO.zn), nO(yO.nn)];
      var yO
    }

    function bO(OO) {
      return null === (yO = OO) || "object" !== typeof yO ? yO : [zO(yO.wn, HO), yO.bn];
      var yO
    }

    function DO(OO) {
      return null === (yO = OO) || "object" !== typeof yO ? yO : [zO(yO.zH, (OO => nO(OO))), nO(yO.nH), yO.dH];
      var yO
    }

    function UO(OO) {
      return null === (yO = OO) || "object" !== typeof yO ? yO : [zO(yO.sd, HO), nO(yO.od), nO(yO.ld), yO.Td];
      var yO
    }

    function RO(OO) {
      return null === (yO = OO) || "object" !== typeof yO ? yO : [nO(yO.nk), nO(yO.dk)];
      var yO
    }

    function KO(OO) {
      return null === (yO = OO) || "object" !== typeof yO ? yO : [nO(yO.Fd)];
      var yO
    }

    function cO(OO) {
      return nO(OO)
    }

    function FO(OO) {
      return null === (yO = OO) || "object" !== typeof yO ? yO : [nO(yO.ed), nO(yO.Sd), nO(yO.policy), nO(yO.Md), zO(yO.OB, (OO => nO(OO)))];
      var yO
    }

    function fO(OO) {
      return hO(OO)
    }

    function GO(OO) {
      return hO(OO)
    }

    function ZO(OO) {
      return null === (yO = OO) || "object" !== typeof yO ? yO : [nO(yO.zd)];
      var yO
    }

    function vO(OO) {
      return OO
    }

    function JO(OO) {
      return null === (yO = OO) || "object" !== typeof yO ? yO : [nO(yO.Dn), nO(yO.Un)];
      var yO
    }

    function pO(OO) {
      return nO(OO)
    }

    function mO(OO) {
      return VO(OO)
    }

    function jO(OO) {
      return VO(OO)
    }

    function sO(OO) {
      return null === (yO = OO) || "object" !== typeof yO ? yO : [nO(yO.nd)];
      var yO
    }

    function oO(OO) {
      return (QO ??= (0, kO.c)().map((OO => OO.name)), QO).map((yO => {
        return "string" === typeof(EO = OO[yO]) ? nO(EO) : zO(EO, HO);
        var EO
      }))
    }

    function iO(OO) {
      return nO(OO)
    }

    function lO(OO) {
      return null === (yO = OO) || "object" !== typeof yO ? yO : [nO(yO.WB), nO(yO.AB)];
      var yO
    }

    function TO(OO) {
      return null === (yO = OO) || "object" !== typeof yO ? yO : [yO.kB, yO.LB, yO.zB];
      var yO
    }
  },
  7499: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => nO,
      g: () => dO
    });
    var kO = EO(2799),
      LO = EO(7505);
    let zO = null;

    function nO(OO) {
      zO = {
        pack: OO.metaData.id === kO.b ? null : OO
      }
    }

    function dO(OO) {
      return !(null === zO || !(0, LO.f)(zO.pack, OO)) && (zO = null, !0)
    }
  },
  40514: (OO, yO, EO) => {
    EO.d(yO, {
      e: () => kO
    });
    const kO = {
      Nametag: 1,
      MultilineText: 2,
      Board: 3,
      Leaderboard: 4
    }
  },
  37645: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => LO,
      e: () => kO
    });
    const kO = "bloxd-wasm-joined",
      LO = "bloxd-wasm-first-view"
  },
  42952: (OO, yO, EO) => {
    EO.r(yO), EO.d(yO, {
      followPageUiPack: () => st,
      loadGameAheadOfCode: () => Hh,
      packForGame: () => jt,
      playWasmGame: () => Pt,
      prefetchWasmPreviews: () => Oh,
      setGamePackConfirm: () => KV,
      startWasmPlay: () => ut,
      startWasmPreviews: () => MQ
    });
    var kO = EO(809),
      LO = EO(1391),
      zO = EO(685),
      nO = EO(42955),
      dO = EO(2436),
      BO = EO(24),
      HO = EO(6462),
      QO = EO(6806),
      hO = EO(1603),
      VO = EO(2131),
      tO = EO(1611),
      gO = EO(38404),
      wO = EO(1478),
      bO = EO(11979),
      DO = EO(803),
      UO = EO(1484),
      RO = EO(5493),
      KO = EO(2295),
      cO = EO(5528);
    let FO = null,
      fO = null,
      GO = null,
      ZO = !1,
      vO = "previews",
      JO = null,
      pO = !1,
      mO = 0,
      jO = null,
      sO = 0;

    function oO(OO) {
      vO = OO
    }

    function iO(OO) {
      var yO;
      const EO = OO instanceof Error ? OO.name : null;
      return null !== (yO = DO.e.find((OO => OO === EO))) && void 0 !== yO ? yO : "other"
    }

    function lO() {
      FO ??= performance.now()
    }

    function TO() {
      uO(null === JO || "ok" === JO ? "stopped" : JO)
    }

    function uO(OO) {
      var yO;
      const EO = jO;
      if (null === EO) return;
      jO = null;
      const kO = performance.now();
      (0, UO.logClientMeasurement)("wasm_core_reboot", {
        loadMs: Math.round(Math.max(0, (null !== (yO = fO) && void 0 !== yO ? yO : EO) - EO)),
        bootMs: Math.round(kO - EO),
        recycles: mO
      }, {
        outcome: OO,
        deviceMemory: (0, RO.m)()
      })
    }

    function qO(OO) {
      fO ??= performance.now(), JO = OO, sO > 0 && xO()
    }

    function xO() {
      null !== fO && null !== JO && (0, wO.E)("wasm_loaded", fO, `${JO}:${(0,RO.m)()}`)
    }
    const NO = {
      ready: () => {
        KO.c.markAdmissionAwaited()
      },
      adEnded: () => {
        KO.c.markJoinAdEnded()
      },
      admitted: () => {
        KO.c.markAdmitted()
      }
    };
    var IO = EO(42959),
      YO = EO(399),
      XO = EO(741),
      aO = EO(32);
    var CO = EO(41126),
      PO = EO(1812),
      rO = EO(42962),
      WO = EO(11919),
      AO = EO(8980),
      eO = EO(41804),
      SO = EO(7253),
      MO = EO(40807),
      Oy = EO(42867),
      yy = EO(42804);
    const Ey = {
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

    function ky(OO) {
      const yO = {
        ...Oy.d[OO]
      };
      for (const EO of Object.keys(Ey[OO])) delete yO[EO];
      return yO
    }

    function Ly() {
      var OO, yO;
      return null === (OO = null === (yO = (0, MO.i)()) || void 0 === yO ? void 0 : yO.localPlayerAlive()) || void 0 === OO || OO
    }

    function zy() {
      var OO, yO;
      return null !== (OO = null === (yO = (0, MO.i)()) || void 0 === yO ? void 0 : yO.localDeaths()) && void 0 !== OO ? OO : null
    }
    const ny = {
        current: Ly,
        watch: OO => {
          let yO = Ly(),
            EO = zy();
          return (0, SO.C)((() => {
            const kO = Ly(),
              LO = zy(),
              zO = null !== LO && null !== EO && LO !== EO;
            EO = LO, zO ? (yO || OO(!0), OO(!1), kO && OO(!0), yO = kO) : kO !== yO && (yO = kO, OO(kO))
          }))
        }
      },
      dy = {
        states: {
          ...ky("states"),
          localPlayerAlive: ny
        },
        events: {
          ...ky("events"),
          localPlayerAliveSet: {
            watch: ny.watch
          }
        },
        commands: {
          ...ky("commands"),
          respawn: () => {
            var OO;
            null === (OO = (0, MO.i)()) || void 0 === OO || OO.respawn()
          },
          playEmote: OO => {
            var yO;
            null === (yO = (0, MO.i)()) || void 0 === yO || yO.send(yy.e.PlayEmote, (0, yy.L)({
              Fd: OO
            }))
          },
          applyTemporaryThirdPerson: OO => {
            var yO;
            let {
              durationMs: EO
            } = OO;
            null === (yO = (0, MO.i)()) || void 0 === yO || yO.thirdPersonFor(EO)
          },
          bindCustomButtonKeys: OO => {
            var yO;
            null === (yO = (0, MO.i)()) || void 0 === yO || yO.bindCustomButtonKeys(OO)
          },
          pressCustomButton: OO => {
            var yO;
            let {
              id: EO,
              down: kO
            } = OO;
            null === (yO = (0, MO.i)()) || void 0 === yO || yO.pressCustomButton(EO, kO)
          },
          setLookSensitivity: () => {},
          wakeUp: OO => {
            const yO = (0, yy.W)({
                nd: OO
              }),
              EO = () => {
                const OO = (0, MO.i)();
                return !(null !== OO && void 0 !== OO && OO.isSessionLive) || OO.send(yy.e.StopSleeping, yO)
              };
            if (!EO()) {
              const OO = (0, SO.C)((() => {
                EO() && OO()
              }))
            }
          },
          setCameraZoom: OO => {
            var yO;
            null === (yO = (0, MO.i)()) || void 0 === yO || yO.setCameraZoom(OO)
          }
        },
        queries: ky("queries"),
        lookups: {
          ...ky("lookups"),
          cameraZoom: () => {
            var OO, yO;
            return null !== (OO = null === (yO = (0, MO.i)()) || void 0 === yO ? void 0 : yO.cameraZoom()) && void 0 !== OO ? OO : 0
          }
        }
      };
    var By = EO(40822),
      Hy = EO(6755),
      Qy = EO(40812),
      hy = EO(40816),
      Vy = EO(42971),
      ty = EO(1402),
      gy = EO(104),
      wy = EO(6483),
      by = EO(3204),
      Dy = EO(1328);
    const Uy = {
      Ld: () => (0, ty.d)(),
      inbuiltOverwritten: () => wy.f,
      reflectApplyHit: () => Dy.b,
      definerHit: () => gy.currentUrl.c,
      emitReplaced: () => (0, BO.c)(),
      confirmMesh: () => (0, by.d)(),
      confirmMeshHitStack: () => (0, by.e)()
    };
    var Ry = EO(40831),
      Ky = EO(42988);
    var cy = EO(21),
      Fy = EO(2441),
      fy = EO(2407),
      Gy = EO(2501),
      Zy = EO(1358),
      vy = EO(1400),
      Jy = EO(40613);

    function py() {
      return vy.d.get().getCurrentLanguageCode()
    }

    function my(OO) {
      const yO = () => {
        OO({
          translate: (OO, yO) => (0, Zy.t)(py(), OO, yO),
          keyBindingText: OO => {
            const yO = (0, fy.s)(OO, cy.e.get("isTouchScreen"));
            return null !== yO ? (0, Zy.x)(py(), yO.translationKey, yO.params) : (0, fy.n)((0, fy.r)(OO))
          },
          socialBadge: Gy.f,
          hiddenNames: Fy.c.shown,
          loadsFontRest: (0, Jy.c)(py())
        })
      };
      let EO = !1;
      const kO = () => {
        const OO = py();
        (0, Zy.o)(OO).then((() => {
          EO || OO !== py() || yO()
        }))
      };
      let LO = (0, Gy.g)();
      yO(), kO();
      const zO = [(0, vy.h)((() => {
        yO(), kO()
      })), (0, BO.n)("customBindingsChanged", yO), (0, BO.n)("appManagerUpdated|isTouchScreen", yO), (0, Gy.b)((() => {
        const OO = (0, Gy.g)();
        OO !== LO && (LO = OO, yO())
      })), Fy.c.subscribe(yO)];
      return () => {
        EO = !0;
        for (const OO of zO) OO()
      }
    }
    var jy = EO(1361),
      sy = EO(42714),
      oy = EO(40883);
    const iy = {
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
      wasmScreens: jy.wasmScreens
    };
    let ly = null;

    function Ty(OO) {
      let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      return null === ly ? function(OO) {
        var yO, EO;
        let kO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const [LO, zO] = OO.split(":"), nO = null !== (yO = null === (EO = iy[LO]) || void 0 === EO ? void 0 : EO[zO]) && void 0 !== yO ? yO : OO;
        return nO.replace(/\{\{(\w+)\}\}/g, ((OO, yO) => {
          var EO;
          return null !== (EO = kO[yO]) && void 0 !== EO ? EO : OO
        }))
      }(OO, yO) : ly(OO, yO)
    }

    function uy(OO, yO) {
      (0, sy.b)();
      const EO = document.createElement("div");
      EO.setAttribute("role", "alertdialog"), EO.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;z-index:100;display:flex;align-items:center;justify-content:center;background:rgba(0,0,0,0.7);font:16px sans-serif;color:#fff";
      const kO = document.createElement("div");
      kO.style.cssText = "max-width:28rem;padding:1.5rem;background:#1c2333;text-align:center";
      const LO = document.createElement("h2");
      LO.textContent = Ty(OO.title);
      const zO = document.createElement("p");
      if (zO.textContent = Ty(OO.help, OO.helpValues), zO.style.whiteSpace = "pre-line", kO.append(LO, zO), OO.discordLink) {
        const OO = document.createElement("a");
        OO.href = oy.d, OO.target = "_blank", OO.rel = "noreferrer", OO.style.color = "#8ab4ff", OO.textContent = Ty("wasmScreens:reportOnDiscord"), kO.append(OO)
      }
      const nO = document.createElement("div");
      return nO.style.cssText = "display:flex;gap:1rem;justify-content:center;margin-top:1.5rem", kO.append(nO), EO.append(kO), document.body.append(EO), new Promise((kO => {
        const LO = OO => {
            null === yO || void 0 === yO || yO.removeEventListener("abort", zO), EO.remove(), kO(OO)
          },
          zO = () => {
            LO(!1)
          };
        null === yO || void 0 === yO || yO.addEventListener("abort", zO, {
          once: !0
        });
        const dO = (OO, yO) => {
          const EO = document.createElement("button");
          EO.textContent = Ty(OO), EO.style.cssText = "padding:0.5rem 1.25rem;font:inherit", EO.addEventListener("click", (() => {
            LO(yO)
          })), nO.append(EO)
        };
        null !== OO.cancel && dO(OO.cancel, !1), dO(OO.confirm, !0)
      }))
    }
    var qy = EO(11910),
      xy = EO(696),
      Ny = EO(699),
      Iy = EO(2470),
      Yy = EO(3171),
      Xy = EO(42943),
      ay = EO(3174);
    const Cy = ["none", "idle", "now"];

    function Py() {
      const OO = () => (0, Yy.D)();
      return {
        memoryBytes: () => (0, Yy.w)().buffer.byteLength,
        reserveUpFront: yO => OO().wV(yO),
        reserveAhead: yO => OO().gV(yO),
        setCeiling: yO => {
          OO().bV(yO)
        },
        lowWater: () => Cy[OO().tV()] ?? "none",
        stats: () => function(OO) {
          const yO = new Uint32Array((0, Yy.w)().buffer, OO, 17),
            EO = OO => yO[OO] ?? 0,
            kO = OO => ({
              upFront: EO(OO),
              ahead: EO(OO + 1),
              onDemandInFrame: EO(OO + 2),
              onDemand: EO(OO + 3)
            });
          return {
            memoryBytes: EO(0),
            initialBytes: EO(1),
            liveBytes: EO(2),
            peakLiveBytes: EO(3),
            headroomBytes: EO(4),
            unusedBytes: EO(5),
            ceilingBytes: EO(6),
            reservesRefused: EO(7),
            grows: kO(8),
            grownBytes: kO(12),
            allocationsRefused: EO(16)
          }
        }(OO().DV()),
        takeBallast: () => OO().UV(),
        takePressure: () => OO().RV()
      }
    }
    var ry = EO(7087);
    var Wy = EO(42899),
      Ay = EO(1489),
      ey = EO(2264),
      Sy = EO(1497),
      My = EO(5544),
      OE = EO(2463),
      yE = EO(3213),
      EE = EO(41128),
      kE = EO(41130),
      LE = EO(860);
    var zE = EO(5805);
    let nE = null;
    var dE = EO(1363),
      BE = EO(1378),
      HE = EO(2306),
      QE = EO(6359),
      hE = EO(6447),
      VE = EO(5975),
      tE = EO(56),
      gE = EO(928),
      wE = EO(2272),
      bE = EO(922),
      DE = EO(11721),
      UE = EO(910),
      RE = EO(42994),
      KE = EO(7262),
      cE = EO(6370);

    function FE(OO) {
      let {
        surface: yO,
        backend: EO
      } = OO;
      const kO = (LO = yO.width, zO = yO.height, Math.max(0, LO) * Math.max(0, zO) * 8);
      var LO, zO;
      if ("webgl" !== EO && "webgl1" !== EO) return kO;
      try {
        var nO;
        const OO = yO,
          kO = "webgl" === EO ? OO.getContext("webgl2") : OO.getContext("webgl");
        null === kO || void 0 === kO || null === (nO = kO.getExtension("WEBGL_lose_context")) || void 0 === nO || nO.loseContext()
      } catch {}
      return kO
    }
    var fE = EO(6386);

    function GE(OO) {
      let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => document.createElement("canvas");
      try {
        var EO;
        const kO = yO(),
          LO = OO ? kO.getContext("webgl") : kO.getContext("webgl2");
        return null !== LO && (null === (EO = LO.getExtension("WEBGL_lose_context")) || void 0 === EO || EO.loseContext(), !0)
      } catch {
        return !1
      }
    }
    var ZE = EO(42927),
      vE = EO(41118);
    const JE = (pE = function(OO) {
      const yO = new URLSearchParams(OO).get("wasmFill");
      return "any" === yO || "cores" === yO ? yO : null
    }("undefined" === typeof window ? "" : window.location.search), mE = LE.c.wasm_fill_any_cores_v1, null !== pE ? "any" === pE : "any_cores" === mE);
    var pE, mE;
    const jE = "[bloxd-wasm-client]",
      sE = [6e4, 12e4];
    let oE, iE = null;

    function lE(OO, yO) {
      clearTimeout(oE), iE = OO;
      const EO = (OO, kO, LO) => {
        oE = setTimeout((() => {
          const {
            due: LO,
            filledBefore: zO
          } = (0, ZE.d)(), nO = function(OO, yO, EO) {
            if (!(0, vE.e)(JE)) return "gate";
            const kO = OO.joined();
            return null === kO ? "no-game" : kO !== iE ? "other-game" : OO.halted() ? "halted" : yO > 0 ? null : EO > 0 ? "filled-before" : "none-listed"
          }(yO, LO, zO);
          if ((0, UO.logClientMeasurement)("wasm_cache_fill", {
              due: LO,
              filledBefore: zO,
              atS: kO / 1e3
            }, {
              result: null !== nO && void 0 !== nO ? nO : "filling"
            }), null === nO) {
            console.info(`${jE} wasm cache fill: downloading ${LO} module(s) for the HTTP cache, ${kO/1e3} s after playable`);
            const OO = performance.now();
            return void(0, ZE.h)().then((yO => {
              let {
                downloaded: EO,
                failed: kO
              } = yO;
              const LO = (0, ZE.d)().due,
                zO = Math.round(performance.now() - OO),
                nO = kO > 0 ? "failed" : LO > 0 ? "left" : "filled";
              (0, UO.logClientMeasurement)("wasm_cache_fill_done", {
                downloaded: EO,
                failed: kO,
                left: LO,
                ms: zO
              }, {
                result: nO
              }), console.info(`${jE} wasm cache fill ${nO}: ${EO} downloaded, ${kO} failed, ${LO} still due, ${zO} ms`)
            }))
          }
          const dO = "gate" === nO ? void 0 : sE[OO + 1],
            BO = `${jE} wasm cache fill skipped: ${nO}, ${kO/1e3} s after playable, ${`${LO} module(s) due, ${zO} filled before`}${void 0===dO?"":"; checking again later"}`;
          "none-listed" === nO || "filled-before" === nO ? console.info(BO) : "gate" !== nO && console.warn(BO), void 0 !== dO && EO(OO + 1, dO, dO - kO)
        }), LO)
      };
      EO(0, sE[0], sE[0])
    }
    var TE = EO(40743),
      uE = EO(1056);
    const qE = {
      noaReady: null,
      beforeServerListeners: null,
      wasmNetReady: null,
      wasmSessionReady: null,
      serverSilenceExcused: null
    };
    var xE = EO(43003);
    class NE {
      constructor(OO, yO, EO) {
        this.showView = OO, this.holdForAd = yO, this.render = EO
      }
      pointerUnlockRequestsChanged() {
        (0, RE.u)()
      }
      pointerLockDebugEntries() {
        return [{
          label: "Locked to the canvas",
          value: String((0, RE.k)())
        }]
      }
      setGameViewShown(OO) {
        this.showView(OO)
      }
      setGameView(OO) {
        (0, xE.i)(OO)
      }
      videoAdHold(OO, yO) {
        this.holdForAd(OO, yO)
      }
      gameRender() {
        return this.render()
      }
    }
    class IE {
      leave(OO) {
        ! function(OO) {
          if (null !== (0, tO.e)().websocketUrl) try {
            (0, SO.O)().leaveGame(OO)
          } finally {
            (0, tO.v)({
              websocketUrl: null
            })
          }
        }(OO)
      }
      isReplay() {
        return !1
      }
    }
    class YE {
      constructor(OO) {
        this.workMs = OO
      }
      watchFrameStarts(OO) {
        return (0, SO.v)(OO)
      }
      watchFrames(OO) {
        return (0, SO.s)(OO)
      }
      watchTicks(OO) {
        return (0, SO.C)(OO)
      }
      frameWorkMs() {
        return this.workMs()
      }
    }
    var XE = EO(40896),
      aE = EO(1618),
      CE = EO(43009);

    function PE(OO) {
      return OO >= 0 ? Math.min(1, OO) : 0
    }

    function rE(OO, yO) {
      const {
        fade: EO
      } = OO;
      return null === EO || yO - EO.at >= EO.ms ? OO.volume : EO.from + (OO.volume - EO.from) * Math.max(0, (yO - EO.at) / EO.ms)
    }

    function WE(OO) {
      const yO = Object.entries(OO),
        EO = new Uint32Array(yO.length);
      let kO = 0;
      for (const [nO, [, dO]] of yO.entries()) EO[nO] = dO.length, kO += dO.length;
      const LO = new Float64Array(3 * kO);
      let zO = 0;
      for (const [, nO] of yO)
        for (const OO of nO) LO.set(OO, zO), zO += 3;
      return {
        blocks: yO.map((OO => {
          let [yO] = OO;
          return yO
        })).join("\0"),
        counts: EO,
        values: LO
      }
    }
    class AE {
      constructor(OO, yO) {
        this.core = OO, this.warn = yO, this.latest = 0
      }
      async feed() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : eE;
        const yO = ++this.latest;
        let EO;
        try {
          EO = await OO()
        } catch (kO) {
          return void(this.core.isStopped || yO !== this.latest || this.warn("the block colours didn't load, so block particles draw grey", kO))
        }
        yO === this.latest && (this.core.setBlockColours(EO) || this.core.isStopped || this.warn("the core refused the block colours: block particles draw grey"))
      }
    }
    async function eE() {
      return WE((await EO.e(10).then((() => EO(38471)))).averageColors)
    }
    var SE = EO(7266),
      ME = EO(7271),
      Ok = EO(40767),
      yk = EO(5772),
      Ek = EO(40890),
      kk = EO(40727),
      Lk = EO(690),
      zk = EO(41977),
      nk = EO(687),
      dk = EO(404),
      Bk = EO(40665);
    const Hk = [3e4, 12e4, 3e5];
    class Qk extends Error {}
    const hk = {
      mobTypes: Lk.p,
      vehicleTypes: zk.e,
      mobAiStates: Lk.n,
      playerPoses: nk.l
    };
    var Vk = EO(40656),
      tk = EO(40669),
      gk = EO(40686),
      wk = EO(40759),
      bk = EO(5485),
      Dk = EO(1163),
      Uk = EO(9346),
      Rk = EO(43015),
      Kk = EO(43021),
      ck = EO(3230),
      Fk = EO(1468);
    const fk = "Reconnecting";
    class Gk {
      constructor(OO) {
        this.hooks = OO, this.graceMs = 0, this.sessionBased = !1, this.controller = void 0, this.frozen = !1, this.stopped = !1, this.listening = !1, this.ended = !1, this.retryNow = () => {
          "visible" === document.visibilityState && this.controller.retryNow()
        }, this.onPageHide = OO => {
          OO.persisted || this.leave()
        }, this.controller = new ck.h((yO => OO.reconnect(yO)), {
          isSessionLive: () => !this.ended && OO.isLive(),
          onPhaseChanged: OO => {
            this.onPhaseChanged(OO)
          },
          onReconnected: yO => {
            OO.onReconnected(yO)
          },
          onGaveUp: yO => {
            !this.ended && OO.isLive() && OO.onGaveUp(this.sessionBased, yO)
          }
        })
      }
      onInitialInfo(OO, yO) {
        this.graceMs = OO, this.sessionBased = yO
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
          yO = this.controller.heldToken;
        this.end(), OO && "" !== yO && this.hooks.releaseSeat(yO)
      }
      end() {
        this.ended = !0, this.controller.stop()
      }
      onPhaseChanged(OO) {
        const yO = (0, ck.F)(OO);
        yO !== this.stopped && (this.stopped = yO, this.hooks.freeze(yO));
        const EO = "frozen" === OO || "resuming" === OO && this.frozen;
        EO && !this.frozen ? (0, Fk.C)(fk, {
          overridesPause: !0
        }) : !EO && this.frozen && (0, Fk.y)(fk), this.frozen = EO, this.setListening("connected" !== OO), BO.l.Bh(ck.C, EO ? "frozen" : OO)
      }
      setListening(OO) {
        OO !== this.listening && (this.listening = OO, OO ? (window.addEventListener("online", this.retryNow), document.addEventListener("visibilitychange", this.retryNow), window.addEventListener("pagehide", this.onPageHide)) : (window.removeEventListener("online", this.retryNow), document.removeEventListener("visibilitychange", this.retryNow), window.removeEventListener("pagehide", this.onPageHide)))
      }
    }
    var Zk = EO(7286),
      vk = EO(4041);
    const Jk = vk.z.KeysDisabled | vk.z.LookFrozen | vk.z.ClicksSuppressed,
      pk = ck.i;
    var mk = (0, Kk.c)("resumingConn");
    class jk {
      constructor(OO) {
        let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.shell = OO, this.now = yO, this.session = void 0, this.attempt = null, this.landed = null, this.initialInfoConn = 0, this.initialInfoOffer = !1, this.completedEarlyConn = 0, Object.defineProperty(this, mk, {
          writable: !0,
          value: 0
        }), this.drops = 0, this.session = new Gk({
          reconnect: OO => this.reconnect(OO),
          isLive: () => OO.isLive(),
          onReconnected: yO => {
            this.landed = yO, OO.onReconnected(yO), this.landIfResumed()
          },
          onGaveUp: (yO, EO) => {
            this.abortAttempt(), OO.onGaveUp(yO, EO)
          },
          freeze: yO => {
            OO.fT(yO), (0, Zk.f)(Jk, yO ? Jk : 0, "reconnectFreeze")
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
        return (0, Rk.e)(this, mk)[mk]
      }
      canHoldSeat() {
        return this.session.canHoldSeat()
      }
      onInitialInfo(OO) {
        let {
          conn: yO,
          graceMs: EO,
          sessionBased: kO,
          replayOffer: LO
        } = OO;
        this.session.onInitialInfo(EO, kO), this.isResuming() && (this.initialInfoConn = yO, this.initialInfoOffer = LO, this.landIfResumed())
      }
      onResumeComplete(OO) {
        0 !== OO && (OO === (0, Rk.e)(this, mk)[mk] ? ((0, Rk.e)(this, mk)[mk] = 0, this.session.onResumed()) : this.isResuming() && (this.completedEarlyConn = OO))
      }
      onDropped(OO) {
        this.drops++, this.landed = null, this.initialInfoConn = 0, this.initialInfoOffer = !1, this.completedEarlyConn = 0, (0, Rk.e)(this, mk)[mk] = 0, this.session.onConnectionLost(OO)
      }
      leave() {
        this.session.leave(), this.dispose()
      }
      dispose() {
        this.abortAttempt(), this.landed = null, this.completedEarlyConn = 0, (0, Rk.e)(this, mk)[mk] = 0, this.session.end()
      }
      reconnect(OO) {
        const yO = this.attempt;
        if (null !== yO && this.awaitingJoinRoom(yO)) return yO.result;
        this.abortAttempt();
        const EO = new AbortController,
          kO = this.drops,
          LO = {
            attachedAt: null
          },
          zO = this.shell.reconnect(OO, EO.signal, (() => {
            LO.attachedAt = this.now()
          })).then((OO => {
            if (this.clearAttempt(nO), this.drops !== kO) throw new Error("the resumed room dropped before its attempt settled");
            return OO
          }), (OO => {
            throw this.clearAttempt(nO), OO
          })),
          nO = {
            abort: EO,
            socket: LO,
            result: zO
          };
        return this.attempt = nO, zO
      }
      clearAttempt(OO) {
        this.attempt === OO && (this.attempt = null)
      }
      abortAttempt() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : new DOMException("the reconnect attempt was given up", "AbortError");
        const yO = this.attempt;
        this.attempt = null, null === yO || void 0 === yO || yO.abort.abort(OO)
      }
      awaitingJoinRoom(OO) {
        const yO = OO.socket.attachedAt;
        return null !== yO && this.now() - yO < pk
      }
      releaseSeat(OO) {
        const yO = this.attempt,
          EO = null !== yO && this.awaitingJoinRoom(yO);
        this.abortAttempt(new Qy.p), EO || this.shell.releaseSeat(OO)
      }
      landIfResumed() {
        const OO = this.landed;
        if (null !== OO && OO.conn === this.initialInfoConn) {
          const yO = this.initialInfoOffer && this.completedEarlyConn !== OO.conn;
          if (this.landed = null, this.initialInfoConn = 0, this.initialInfoOffer = !1, this.completedEarlyConn = 0, this.abortAttempt(), !yO) return void this.session.onResumed();
          (0, Rk.e)(this, mk)[mk] = OO.conn, this.session.onResuming()
        }
      }
    }
    class sk {
      constructor(OO) {
        let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.onSilent = OO, this.now = yO, this.lastHeardAt = void 0, this.resumedAt = void 0, this.lastCheckAt = void 0, this.wasVisible = "visible" === document.visibilityState, this.interval = void 0, this.check = () => {
          var OO;
          const yO = this.now(),
            EO = yO - this.lastCheckAt <= 2e3;
          this.lastCheckAt = yO;
          const kO = "visible" === document.visibilityState;
          !kO || EO && this.wasVisible || (this.resumedAt = yO), this.wasVisible = kO, kO && null !== (OO = qE.serverSilenceExcused) && void 0 !== OO && OO.call(qE) ? this.lastHeardAt = yO : kO && yO - this.lastHeardAt > 12e3 && yO - this.resumedAt > 2e3 && this.onSilent()
        }, this.lastHeardAt = yO(), this.resumedAt = this.lastHeardAt, this.lastCheckAt = this.lastHeardAt, this.interval = setInterval(this.check, 1e3), document.addEventListener("visibilitychange", this.check), window.addEventListener("online", this.check)
      }
      heard() {
        this.lastHeardAt = this.now()
      }
      dispose() {
        clearInterval(this.interval), document.removeEventListener("visibilitychange", this.check), window.removeEventListener("online", this.check)
      }
    }
    var ik = EO(43030),
      lk = EO(40699),
      Tk = EO(40693),
      uk = EO(2799),
      qk = EO(2382),
      xk = EO(6206),
      Nk = EO(40734),
      Ik = EO(7499);

    function Yk(OO) {
      let {
        pack: yO,
        gameSource: EO
      } = OO;
      if (null !== EO && "" !== EO) return `game:${EO}`;
      if (null === yO) return "default";
      const {
        id: kO,
        version: LO
      } = yO.metaData;
      if (kO !== uk.n.CUSTOM) return `${kO}@${LO}`;
      const zO = [];
      for (const nO of [yO.textureOverrides, yO.modelOverrides, yO.animations])
        for (const [OO, yO] of Object.entries(null !== nO && void 0 !== nO ? nO : {})) zO.push(`${OO}:${yO.length}`);
      return `${kO}:${(0,qk.o)(zO.join())}`
    }
    var Xk = EO(6435),
      ak = EO(5790),
      Ck = EO(43032),
      Pk = EO(1133),
      rk = EO(5792),
      Wk = EO(92),
      Ak = EO(5603),
      ek = EO(5557),
      Sk = EO(5598),
      Mk = EO(5570),
      OL = EO(37924),
      yL = EO(6219),
      EL = EO(40798),
      kL = EO(40789),
      LL = EO(40800);
    const zL = ME.$.ChunkRequested | ME.$.ChunkStored | ME.$.MeshLanded | ME.$.PlayerChunk | ME.$.WorldgenQueued | ME.$.WorldgenGenerated;
    var nL = EO(5952),
      dL = EO(41679),
      BL = EO(4050),
      HL = EO(1962),
      QL = EO(2070),
      hL = EO(4561),
      VL = EO(5019),
      tL = EO(718),
      gL = EO(774);
    const wL = 5,
      bL = 1e4,
      DL = 150,
      UL = DL + 10;
    let RL, KL = [],
      cL = 0,
      FL = !1;

    function fL(OO, yO) {
      FL || (FL = !0, document.addEventListener("pointerlockchange", (() => {
        cL++
      })));
      const EO = cL,
        kO = performance.now();
      clearTimeout(RL), RL = setTimeout((() => {
        const LO = performance.now();
        LO - kO > 2 * DL || !OO() || ! function(OO) {
          return "visible" === document.visibilityState && !document.hasFocus() && Boolean(document.pointerLockElement) && cL === OO && !(0, VO.d)()
        }(EO) || (KL = KL.filter((OO => LO - OO < bL)), KL.length >= wL || (KL.push(LO), window.focus(), yO()))
      }), DL)
    }
    var GL = EO(2167);

    function ZL(OO) {
      const yO = OO instanceof Element && OO !== document.body && OO !== document.documentElement && !(0, QL.i)(OO) && !OO.closest("#root");
      return {
        editable: (0, GL.f)(OO),
        outsideView: yO
      }
    }
    var vL = EO(4054),
      JL = EO(7279),
      pL = EO(1527),
      mL = EO(43038),
      jL = EO(6675);
    const sL = 1e3 / 72;
    class oL {
      constructor() {
        this.lastMs = null, this.playMs = 0, this.sinceEnteredMs = 0, this.started = !1, this.windowMs = 0, this.intervals = [], this.late = 0, this.undrawn = 0, this.hitches = 0, this.badInRow = 0, this.fell = null
      }
      get fallenBack() {
        return this.fell
      }
      frame(OO, yO, EO) {
        if (null !== this.fell) return null;
        if (!EO) return this.leftPlay(), null;
        const kO = this.lastMs;
        if (this.lastMs = OO, null === kO) return null;
        const LO = OO - kO;
        if (!(LO > 0) || LO > 5e3) return this.leftPlay(), this.lastMs = OO, null;
        this.started = !0, this.playMs += LO, this.sinceEnteredMs += LO, this.windowMs += LO, this.intervals.push(LO);
        const zO = LO > jL.c,
          nO = "drawn" !== yO;
        return this.late += zO ? 1 : 0, this.undrawn += nO ? 1 : 0, this.hitches += zO || nO ? 1 : 0, this.windowMs < 1e4 ? null : this.judge()
      }
      judge() {
        const OO = this.intervals.length,
          yO = iL(this.intervals),
          EO = this.late / OO,
          kO = this.undrawn / OO,
          LO = yO <= 20 && this.hitches / OO >= .2,
          zO = this.sinceEnteredMs - this.windowMs >= 6e4;
        return this.newWindow(), zO ? (this.badInRow = LO ? this.badInRow + 1 : 0, this.badInRow < 3 ? null : (this.fell = {
          playMs: this.playMs,
          medianMs: yO,
          lateShare: EO,
          undrawnShare: kO
        }, this.fell)) : null
      }
      newWindow() {
        this.windowMs = 0, this.intervals.length = 0, this.late = 0, this.undrawn = 0, this.hitches = 0
      }
      leftPlay() {
        this.lastMs = null, this.started && (this.started = !1, this.sinceEnteredMs = 0, this.badInRow = 0, this.newWindow())
      }
    }

    function iL(OO) {
      var yO;
      const EO = [...OO].sort(((OO, yO) => OO - yO));
      return null !== (yO = EO[EO.length >> 1]) && void 0 !== yO ? yO : Number.NaN
    }
    const lL = 1e3,
      TL = {
        look: 1 / 0,
        press: 1 / 0
      };
    let uL = null,
      qL = !1;

    function xL(OO, yO) {
      if (!qL) return;
      null !== uL && uL[yO ? "lookStamps" : "pressStamps"]++;
      const EO = yO ? "look" : "press";
      OO < TL[EO] && (TL[EO] = OO)
    }

    function NL(OO, yO, EO, kO) {
      if ("mid_frames" !== yO) return OO;
      const {
        parts: LO,
        overridden: zO
      } = (0, Mk.h)();
      if (!LO.has("transfer")) return console.info(`[mid frames] parts ${[...LO].join(",")||"none"}: no transfer`), OO;
      zO && console.info(`[mid frames] parts ${[...LO].join(",")}`);
      const nO = EO ? kO ? function() {
        var OO;
        if ("undefined" === typeof OffscreenCanvas || !("transferControlToOffscreen" in HTMLCanvasElement.prototype)) return !1;
        const yO = new OffscreenCanvas(1, 1).getContext("webgl2");
        return null === yO || void 0 === yO || null === (OO = yO.getExtension("WEBGL_lose_context")) || void 0 === OO || OO.loseContext(), null !== yO
      }() ? null : "OffscreenCanvas has no WebGL2 here" : "the page's renderer is open already" : "the renderer isn't WebGL2";
      return null !== nO ? (console.info(`[mid frames] none this session: ${nO}`), OO) : OO.transferControlToOffscreen()
    }
    class IL {
      constructor() {
        this.element = null
      }
      set(OO) {
        if (OO === (null !== this.element)) return;
        var yO;
        if (!OO) return null === (yO = this.element) || void 0 === yO || yO.remove(), void(this.element = null);
        const EO = document.createElement("div");
        EO.style.cssText = "position:fixed;left:0;bottom:0;width:1px;height:1px;background:rgba(0,0,0,.01);pointer-events:none;z-index:1", document.body.append(EO), EO.animate([{
          transform: "translateX(0)"
        }, {
          transform: "translateX(1px)"
        }], {
          duration: 1e3,
          iterations: 1 / 0
        }), this.element = EO
      }
    }
    class YL {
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
    class XL {
      constructor(OO, yO, EO) {
        var kO, LO;
        this.arm = OO, this.offscreen = yO, this.host = EO, this.intervals = [], this.lastRafMs = null, this.midCostMs = 0, this.timer = null, this.hold = new IL, this.since = void 0, this.rafDrawn = 0, this.midDrawn = 0, this.midPaced = 0, this.skips = new Map, this.lagSamples = (0, pL.n)("midframes") ? {
          raf: [],
          mid: []
        } : null, this.lagRaf = new YL(null === (kO = this.lagSamples) || void 0 === kO ? void 0 : kO.raf), this.lagMid = new YL(null === (LO = this.lagSamples) || void 0 === LO ? void 0 : LO.mid), this.parts = void 0, this.partsOverridden = void 0, this.fallBackWatch = new oL, this.drewMid = !1;
        const {
          parts: zO,
          overridden: nO
        } = (0, Mk.h)();
        this.parts = zO, this.partsOverridden = nO, this.since = performance.now(), qL = !0, TL.look = 1 / 0, TL.press = 1 / 0, null !== this.lagSamples && (uL = {
          raf: 0,
          armed: 0,
          mid: 0,
          midPaced: 0,
          lookStamps: 0,
          pressStamps: 0
        }, function(OO, yO, EO, kO) {
          window.__bloxdMidFrameLag = () => ({
            arm: OO,
            offscreen: yO,
            raf: aL(EO.raf),
            mid: aL(EO.mid),
            counts: {
              ...kO
            }
          })
        }(this.arm, this.offscreen, this.lagSamples, uL))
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
      holds(OO, yO) {
        return (this.partsOverridden ? "mid_frames" === this.arm && !this.fellBack : this.drawsMids) && this.parts.has("hold") && OO && !(0, mL.f)(lL, yO)
      }
      animationFrame(OO) {
        null !== this.timer && (this.clearTimer(), this.skip("late")), null !== this.lastRafMs && (this.intervals.push(OO - this.lastRafMs), this.intervals.length > 15 && this.intervals.shift()), this.lastRafMs = OO
      }
      afterAnimationFrame(OO, yO, EO) {
        const kO = performance.now();
        "drawn" === yO && (this.rafDrawn++, this.count("raf"), this.drew(this.lagRaf, kO, !0));
        const LO = this.host.inGame(),
          zO = this.fallBackWatch.frame(OO, yO, LO && !document.hidden);
        if (null !== zO && this.fallBack(zO), this.hold.set(this.holds(LO, kO)), kO - this.since >= 6e4 && this.Dh(kO), !this.drawsMids) return;
        const nO = this.intervalMs(),
          dO = this.skipWhy(LO, nO, yO, kO - EO, kO);
        null === dO ? (this.count("armed"), this.timer = setTimeout((() => {
          this.timer = null, this.runMid()
        }), Math.max(0, OO + nO / 2 - kO))) : this.skip(dO)
      }
      fallBack(OO) {
        this.clearTimer(),
          function(OO, yO, EO) {
            (0, UO.logClientMeasurement)("mid_frames_fallback", {
              play_s: Math.round(OO.playMs / 1e3),
              median_ms: Math.round(10 * OO.medianMs) / 10,
              late_pct: Math.round(100 * OO.lateShare),
              undrawn_pct: Math.round(100 * OO.undrawnShare)
            }, {
              ...EO,
              drew: yO ? "yes" : "no"
            }), (0, wO.A)({
              value: yO ? "midfb_drew" : "midfb_shadow",
              playMs: OO.playMs
            })
          }(OO, this.drewMid, this.tags)
      }
      stop() {
        this.clearTimer(), this.hold.set(!1), qL = !1, this.Dh(performance.now())
      }
      skipWhy(OO, yO, EO, kO, LO) {
        return OO ? document.hidden ? "hidden" : (0, mL.f)(lL, LO) ? "projected" : yO >= sL && yO <= 20 ? "paced" === EO ? "gpu_paced" : Math.max(kO, this.midCostMs) > yO / 2 ? (this.midCostMs = 0, "frame_cost") : null : "raf_rate" : "not_in_game"
      }
      runMid() {
        if (document.hidden) return void this.skip("hidden");
        if ((0, mL.f)(lL, performance.now())) return void this.skip("projected");
        if (!this.parts.has("draw")) return void this.skip("refused");
        const OO = performance.now(),
          yO = this.host.runMid(OO);
        switch (this.midCostMs = performance.now() - OO, yO) {
          case SE.Vb.Drawn:
            this.midDrawn++, this.drewMid = !0, this.count("mid"), this.drew(this.lagMid, performance.now(), !1);
            break;
          case SE.Vb.Paced:
            this.midPaced++, this.count("midPaced");
            break;
          case SE.Vb.NotDrawn:
            this.skip("not_drawn");
            break;
          case SE.Vb.Refused:
            this.skip("refused"), this.countRefusal(OO)
        }
      }
      intervalMs() {
        return iL(this.intervals)
      }
      skip(OO) {
        var yO;
        this.skips.set(OO, (null !== (yO = this.skips.get(OO)) && void 0 !== yO ? yO : 0) + 1), null !== this.lagSamples && this.count(`skip_${OO}`)
      }
      countRefusal(OO) {
        if (null === this.lagSamples || void 0 === this.host.midRefusal || !this.parts.has("reasons")) return;
        const yO = this.host.midRefusal(OO);
        0 === yO && this.count("refused_unexplained");
        for (let EO = 0; EO < 32; EO++) yO & 1 << EO && this.count(`refused_bit_${EO}`)
      }
      count(OO) {
        var yO;
        null !== this.lagSamples && null !== uL && (uL[OO] = (null !== (yO = uL[OO]) && void 0 !== yO ? yO : 0) + 1)
      }
      drew(OO, yO, EO) {
        const kO = EO ? Math.min(TL.look, TL.press) : TL.look;
        kO !== 1 / 0 && OO.add(yO - kO), TL.look = 1 / 0, EO && (TL.press = 1 / 0)
      }
      Dh(OO) {
        var yO, EO;
        const kO = (OO - this.since) / 1e3;
        if (0 === this.rafDrawn || kO <= 0) return void(this.since = OO);
        const LO = this.intervalMs(),
          zO = {
            seconds: Math.round(kO),
            drawn_per_s: Math.round((this.rafDrawn + this.midDrawn) / kO * 10) / 10,
            raf_drawn: this.rafDrawn,
            mid_drawn: this.midDrawn,
            mid_paced: this.midPaced,
            raf_ms: Number.isFinite(LO) ? Math.round(10 * LO) / 10 : 0,
            input_to_draw_raf_ms: this.lagRaf.meanMs(),
            input_to_draw_raf_n: this.lagRaf.count,
            input_to_draw_mid_ms: this.lagMid.meanMs(),
            input_to_draw_mid_n: this.lagMid.count,
            fell_back: this.fellBack ? 1 : 0
          };
        for (const [nO, dO] of this.skips) zO[`skip_${nO}`] = dO;
        (0, UO.logClientMeasurement)("mid_frames", zO, this.tags), this.since = OO, this.rafDrawn = 0, this.midDrawn = 0, this.midPaced = 0, this.skips = new Map, this.lagRaf = new YL(null === (yO = this.lagSamples) || void 0 === yO ? void 0 : yO.raf), this.lagMid = new YL(null === (EO = this.lagSamples) || void 0 === EO ? void 0 : EO.mid)
      }
    }

    function aL(OO) {
      const yO = [...OO].sort(((OO, yO) => OO - yO)),
        EO = OO => {
          var EO;
          return 0 === yO.length ? null : null !== (EO = yO[Math.min(yO.length - 1, Math.ceil(OO * yO.length) - 1)]) && void 0 !== EO ? EO : null
        };
      return {
        n: yO.length,
        p50: EO(.5),
        p90: EO(.9),
        p99: EO(.99)
      }
    }
    const CL = new Set([SE.zb.KeyDown, SE.zb.MouseMove, SE.zb.MouseDown, SE.zb.Wheel, SE.zb.TouchStart, SE.zb.TouchMove]);

    function PL(OO) {
      return (OO.shiftKey ? SE.Yb.Shift : 0) | (OO.ctrlKey ? SE.Yb.Ctrl : 0) | (OO.altKey ? SE.Yb.Alt : 0) | (OO.metaKey ? SE.Yb.Meta : 0) | ("repeat" in OO && OO.repeat ? SE.Yb.Repeat : 0) | (OO.isTrusted ? 0 : SE.Yb.Untrusted | function(OO) {
        try {
          const {
            editable: yO,
            outsideView: EO
          } = ZL(OO.target);
          return (yO ? SE.Yb.UntrustedEditable : 0) | (EO ? SE.Yb.UntrustedOutsideView : 0)
        } catch {
          return 0
        }
      }(OO))
    }

    function rL(OO) {
      return "touchOnly" !== (0, tL.d)() && "function" === typeof OO.requestPointerLock && !(0, hL.e)(navigator.userAgent)
    }

    function WL(OO) {
      return 0 === OO.button ? OO.altKey ? JL.k["Alt+Left Click"] : JL.k.Mouse1 : 1 === OO.button ? JL.k.Mouse2 : JL.k.Mouse3
    }

    function AL(OO) {
      return 1 === OO ? 4 : 2 === OO ? 2 : 1 << OO
    }
    const eL = new Set(["AltLeft", "AltRight", "ArrowUp", "ArrowDown"]),
      SL = new Map([
        ["AltLeft", "altKey"],
        ["AltRight", "altKey"],
        ["ControlLeft", "ctrlKey"],
        ["ControlRight", "ctrlKey"],
        ["ShiftLeft", "shiftKey"],
        ["ShiftRight", "shiftKey"],
        ["MetaLeft", "metaKey"],
        ["MetaRight", "metaKey"]
      ]),
      ML = 32768,
      Oz = 1;

    function yz(OO) {
      return Math.min(Math.max(Math.round(OO), 0), 65535)
    }

    function Ez(OO, yO, EO) {
      const kO = [],
        LO = (OO, yO, EO, LO) => {
          const zO = OO => {
            (0, QL.q)(OO) || EO(OO)
          };
          OO.addEventListener(yO, zO, LO), kO.push((() => {
            OO.removeEventListener(yO, zO, LO)
          }))
        },
        zO = {
          capture: !0,
          passive: !0
        },
        nO = (OO, EO, kO, LO, zO) => (!(0, vL.b)() || !CL.has(OO)) && (yO(OO, EO, kO, LO, zO), !0),
        dO = () => document.pointerLockElement === OO,
        BO = (0, gL.f)(),
        HO = OO => {
          OO.ctrlKey && EO.ctrlCombosAreGames() && !(0, Zk.e)(OO.target) && !(0, VL.d)(OO) && OO.preventDefault()
        },
        QO = (OO, kO, LO) => {
          EO.inspect(OO, kO, !1), yO(SE.zb.KeyUp, kO, 0, 0, (0, BL.q)(LO, OO.timeStamp)), EO.keyReleased(kO)
        },
        hO = new Map,
        VO = (OO, yO, EO) => OO[EO] || ("AltRight" === yO || "ControlLeft" === yO) && OO.getModifierState("AltGraph"),
        tO = new Map,
        gO = () => {
          hO.clear(), tO.clear()
        },
        wO = OO => {
          if (OO.isTrusted && document.hasFocus())
            for (const [yO, EO] of tO) tO.delete(yO), VO(OO, yO, EO) || (hO.delete(yO), QO(OO, JL.k[yO], PL(OO)))
        };
      OO.tabIndex = -1;
      let bO = 0,
        DO = 0;
      const UO = () => {
          const yO = OO.getBoundingClientRect();
          bO = yO.left, DO = yO.top
        },
        RO = !EO.canLock(),
        KO = RO && (0, hL.e)(navigator.userAgent);
      let cO = "mouse";
      const FO = () => !dO() && ("mouse" === cO || !EO.touchUiShown()),
        fO = (OO, yO, EO) => {
          const kO = (yz(OO.clientX - bO) | yz(OO.clientY - DO) << 16) >>> 0;
          nO(SE.zb.MouseMove, SE.ac.Point, yO, EO, kO)
        };
      let GO = !1,
        ZO = 0;
      const vO = () => {
        GO && (GO = !1, EO.viewShown() && (0, RE.C)())
      };
      kO.push((() => {
        clearTimeout(ZO)
      })), LO(window, "keydown", (OO => {
        "Escape" === OO.key ? (0, RE.y)(!0) : OO.repeat || (0, Zk.e)(OO.target) || (GO = !0, clearTimeout(ZO), ZO = window.setTimeout(vO, 0))
      }), zO), LO(window, "keydown", (OO => {
        vO(), HO(OO), wO(OO);
        const yO = JL.k[OO.code];
        if ("number" !== typeof yO || !EO.viewShown()) return;
        const kO = (0, Zk.e)(OO.target);
        kO || !EO.prevents(yO) && !eL.has(OO.code) || OO.preventDefault(), OO.repeat || EO.inspect(OO, yO, !0), nO(SE.zb.KeyDown, yO, 0, 0, (0, BL.q)(PL(OO), OO.timeStamp)) && hO.set(OO.code, yO), kO || EO.keyPressed(yO)
      }), {
        capture: !1,
        passive: !1
      }), LO(window, "keyup", (OO => {
        "Escape" === OO.key && (0, RE.y)(!1), HO(OO), hO.delete(OO.code), tO.delete(OO.code), wO(OO);
        const yO = JL.k[OO.code];
        "number" === typeof yO && QO(OO, yO, PL(OO))
      }), {
        capture: !0,
        passive: !1
      }), LO(window, "mousemove", (OO => {
        "mouse" === cO && FO() ? fO(OO, OO.movementX, OO.movementY) : dO() ? (xL(OO.timeStamp, !0), nO(SE.zb.MouseMove, SE.ac.Stamped, OO.movementX, OO.movementY, (0, BL.q)(0, OO.timeStamp))) : nO(SE.zb.MouseMove, 0, OO.movementX, OO.movementY, 0)
      }), zO);
      let JO = 0,
        pO = 0;
      const mO = [];
      let jO = 0,
        sO = !1;
      const oO = (OO, kO) => {
          var LO;
          const zO = kO <= 2 ? null !== (LO = mO[kO]) && void 0 !== LO ? LO : WL(OO) : void 0;
          void 0 !== zO && EO.inspect(OO, zO, !1), yO(SE.zb.MouseUp, kO, OO.clientX, OO.clientY, (0, BL.q)(PL(OO), OO.timeStamp)), void 0 !== zO && EO.keyReleased(zO)
        },
        iO = (OO, yO, EO) => {
          const kO = OO.isTrusted && "number" === typeof OO.buttons;
          if (EO && (jO = kO && 0 !== (OO.buttons & AL(yO)) ? jO | 1 << yO : jO & ~(1 << yO)), !kO) return; - 1 === yO && 0 !== OO.buttons && (sO = !0);
          const LO = (pO | JO) & jO;
          if (0 !== LO && (-1 !== yO || sO))
            for (let zO = 0; LO >> zO !== 0; zO++) {
              const EO = 1 << zO;
              zO !== yO && 0 !== (LO & EO) && 0 === (OO.buttons & AL(zO)) && (jO &= ~EO, JO &= ~EO, 0 !== (pO & EO) && (pO &= ~EO, oO(OO, zO)))
            }
        };
      let lO = !1,
        TO = !1;
      LO(OO, "mousedown", (OO => {
        if ((0, vL.b)()) return;
        wO(OO), iO(OO, OO.button, !0);
        const kO = 1 << OO.button;
        if (!dO() && (0, RE.B)() && (0, RE.d)() && (TO = !0, !lO)) return void(JO |= kO);
        JO &= ~kO;
        const LO = OO.button <= 2 ? WL(OO) : void 0;
        void 0 !== LO && (mO[OO.button] = LO, EO.inspect(OO, LO, !0)), FO() && fO(OO, 0, 0), yO(SE.zb.MouseDown, OO.button, OO.clientX, OO.clientY, (0, BL.q)(PL(OO), OO.timeStamp)), pO |= kO, void 0 !== LO && EO.keyPressed(LO)
      }), zO), LO(window, "mouseup", (OO => {
        wO(OO), iO(OO, OO.button, !1);
        const yO = 1 << OO.button,
          EO = 0 !== (JO & ~pO & yO);
        JO &= ~yO, pO &= ~yO, EO || oO(OO, OO.button)
      }), zO), LO(OO, "contextmenu", (OO => {
        OO.preventDefault()
      }), {
        passive: !1
      });
      const uO = OO => {
        (dO() || (0, RE.j)() && (0, Fk.F)()) && (OO.ctrlKey || BO && !document.fullscreenElement) && OO.preventDefault()
      };
      LO(OO, "wheel", (OO => {
        uO(OO), wO(OO), iO(OO, -1, !1), nO(SE.zb.Wheel, OO.deltaMode, OO.deltaX, OO.deltaY, 0)
      }), {
        capture: !0,
        passive: !1
      });
      const qO = {
          capture: !0,
          passive: !1
        },
        xO = OO => {
          OO ? window.addEventListener("wheel", uO, qO) : window.removeEventListener("wheel", uO, qO)
        };
      xO((0, RE.j)()), kO.push((0, RE.n)(xO)), kO.push((() => {
        xO(!1)
      }));
      const NO = new Map,
        IO = new Set,
        YO = OO => {
          const yO = "stylus" === OO.touchType;
          for (const EO of NO.values())
            if (!EO.touched && (yO || Math.abs(OO.clientX - EO.x) <= Oz && Math.abs(OO.clientY - EO.y) <= Oz)) return EO.touched = !0, !0;
          return !1
        },
        XO = OO => 32767 & OO,
        aO = new Set,
        CO = OO => EO => {
          xL(EO.timeStamp, OO === SE.zb.TouchMove);
          const kO = (0, BL.q)(PL(EO), EO.timeStamp);
          OO !== SE.zb.TouchStart && OO !== SE.zb.TouchMove || ((OO, EO) => {
            const kO = OO.touches;
            if (kO)
              for (const LO of aO) {
                let OO = !1;
                for (let yO = 0; yO < kO.length && !OO; yO++) OO = XO(kO[yO].identifier) === LO;
                OO || (aO.delete(LO), yO(SE.zb.TouchCancel, LO, 0, 0, EO))
              }
          })(EO, kO);
          const LO = EO.changedTouches;
          for (let yO = 0; yO < LO.length; yO++) {
            const EO = LO[yO];
            if (OO === SE.zb.TouchStart && YO(EO) && IO.add(EO.identifier), IO.has(EO.identifier)) {
              OO !== SE.zb.TouchEnd && OO !== SE.zb.TouchCancel || IO.delete(EO.identifier);
              continue
            }
            const zO = XO(EO.identifier),
              dO = nO(OO, zO, EO.clientX - bO, EO.clientY - DO, kO);
            OO === SE.zb.TouchStart ? dO && aO.add(zO) : OO !== SE.zb.TouchMove && aO.delete(zO)
          }
        },
        PO = CO(SE.zb.TouchStart);
      LO(OO, "touchstart", (OO => {
        OO.preventDefault(), (0, vL.b)() || (EO.touchStarting(), PO(OO))
      }), {
        passive: !1
      }), LO(OO, "touchmove", CO(SE.zb.TouchMove), zO), LO(OO, "touchend", CO(SE.zb.TouchEnd), zO), LO(OO, "touchcancel", CO(SE.zb.TouchCancel), zO);
      const rO = OO => ML | 32767 & OO,
        WO = (OO, yO) => {
          nO(OO, rO(yO.pointerId), yO.clientX - bO, yO.clientY - DO, (0, BL.q)(PL(yO), yO.timeStamp))
        };
      LO(window, "pointerdown", (yO => {
        cO = yO.pointerType, "mouse" === yO.pointerType && yO.target !== OO && EO.viewShown() && (0, RE.F)()
      }), zO), LO(OO, "pointerdown", (OO => {
        "pen" === OO.pointerType && 0 === OO.button && (0, RE.j)() && (0, Fk.F)() && (OO.preventDefault(), (0, vL.b)() || (NO.set(OO.pointerId, {
          x: OO.clientX,
          y: OO.clientY,
          touched: !1
        }), EO.touchStarting(), WO(SE.zb.TouchStart, OO)))
      }), {
        passive: !1
      }), LO(window, "pointermove", (OO => {
        cO = (OO => KO && "touch" === OO.pointerType && 0 === OO.buttons)(OO) ? "mouse" : OO.pointerType, NO.has(OO.pointerId) && WO(SE.zb.TouchMove, OO), "mouse" !== cO && FO() && fO(OO, 0, 0)
      }), zO);
      const AO = OO => yO => {
        NO.delete(yO.pointerId) && WO(OO, yO)
      };
      LO(window, "pointerup", AO(SE.zb.TouchEnd), zO), LO(window, "pointercancel", AO(SE.zb.TouchCancel), zO);
      let eO = 0,
        SO = !1;
      const MO = () => {
          eO = 0, SO && EO.coverHeld() || (UO(), EO.resized())
        },
        Oy = () => {
          if (SO && EO.coverHeld()) return;
          const OO = EO.sizeCanvas();
          null !== OO && (SO = !0, yO(SE.zb.Resize, 0, OO.cssWidth, OO.cssHeight, (0, BL.l)(OO.renderScale))), UO(), EO.resized(), 0 === eO && (eO = requestAnimationFrame(MO))
        };
      LO(window, "resize", Oy, zO), kO.push(EO.watchRenderScale(Oy)), kO.push((() => {
        cancelAnimationFrame(eO)
      })), LO(window, "focus", (OO => {
        OO.isTrusted && (yO(SE.zb.Focus, 0, 0, 0, 0), EO.viewShown() && (0, RE.F)())
      }), {
        passive: !0
      });
      const yy = () => {
          (0, RE.y)(!1), JO = 0
        },
        Ey = () => {
          aO.clear(), NO.clear(), IO.clear()
        };
      let ky = 0,
        Ly = 0;
      LO(window, "blur", (kO => {
        yy(), (0, RE.h)();
        for (const OO of hO.keys()) {
          const yO = SL.get(OO);
          void 0 !== yO && tO.set(OO, yO)
        }
        kO.isTrusted && ((OO => {
          for (const [EO, kO] of NO) yO(SE.zb.TouchCancel, rO(EO), kO.x, kO.y, (0, BL.q)(0, OO));
          NO.clear()
        })(kO.timeStamp), yO(SE.zb.Blur, SE.o.KeepTouches, 0, 0, 0)), BO && kO.isTrusted && (fL((() => (0, Fk.F)() && EO.viewShown()), (() => {
          OO.focus({
            preventScroll: !0
          })
        })), clearTimeout(Ly), Ly = window.setTimeout((() => {
          if (!document.hasFocus()) {
            for (const OO of hO.values()) QO(kO, OO, 0);
            gO()
          }
        }), UL)), clearTimeout(ky), ky = window.setTimeout((() => {
          document.activeElement instanceof HTMLIFrameElement && (0, Fk.F)() && EO.viewShown() && OO.focus({
            preventScroll: !0
          })
        }), 0)
      }), {
        passive: !0
      }), kO.push((() => {
        clearTimeout(ky), clearTimeout(Ly), clearTimeout(RL)
      })), LO(window, "mousedown", (yO => {
        BO && yO.isTrusted && !document.hasFocus() && (0, Fk.F)() && EO.viewShown() && (window.focus(), OO.focus({
          preventScroll: !0
        }))
      }), zO), LO(document, "visibilitychange", (() => {
        document.hidden ? (yO(SE.zb.Blur, 0, 0, 0, 0), Ey()) : document.hasFocus() && yO(SE.zb.Focus, 0, 0, 0, 0)
      }), {
        passive: !0
      }), kO.push((0, vL.g)((() => {
        yy(), yO(SE.zb.Blur, SE.o.Release, 0, 0, 0), EO.keysReleased(), gO(), pO = 0, Ey(), yO(SE.zb.Joystick, 0, 0, 0, 0), document.hasFocus() && yO(SE.zb.Focus, 0, 0, 0, 0)
      })));
      const zy = () => RO && !(0, RE.j)() ? SE.uc.Lockless : SE.uc.Released,
        ny = () => {
          dO() && (lO = !1, TO = !1), yO(SE.zb.PointerLock, dO() ? SE.uc.Locked : zy(), 0, 0, 0), (0, RE.A)(dO())
        };
      return LO(document, "pointerlockchange", ny, {
        passive: !0
      }), LO(document, "pointerlockerror", (() => {
        lO ||= TO, TO = !1, (0, RE.m)()
      }), {
        passive: !0
      }), RO && kO.push((0, RE.n)((() => {
        yO(SE.zb.PointerLock, zy(), 0, 0, 0)
      }))), Oy(), yO(document.hasFocus() ? SE.zb.Focus : SE.zb.Blur, 0, 0, 0, 0), ny(), () => {
        for (const OO of kO.splice(0)) OO()
      }
    }
    var kz = EO(5660),
      Lz = EO(6416),
      zz = EO(37905),
      nz = EO(50);
    const dz = new Map(JL.d.map(((OO, yO) => [OO, yO]))),
      Bz = ["jump", "primary-fire", "alt-fire"],
      Hz = ["primary-fire", "alt-fire"];

    function Qz(OO) {
      return `${nz.d}${OO}`
    }
    const hz = ["forward", "backward", "left", "right", "sprint", "jump"];

    function Vz(OO) {
      const yO = [];
      for (const EO of OO) {
        const OO = "string" === typeof EO ? JL.k[EO] : void 0;
        "number" === typeof OO && yO.push(OO)
      }
      return yO
    }
    class tz {
      constructor() {
        this.keys = new Map, this.preventKeys = new Set, this.movementKeys = new Set, this.checkedDown = new Set, this.checkedUp = new Set;
        for (const [OO, yO] of Object.entries(JL.f)) this.keys.set(OO, yO);
        this.updateKeySets()
      }
      prevents(OO) {
        return this.preventKeys.has(OO)
      }
      moves(OO) {
        return this.movementKeys.has(OO)
      }
      checks(OO, yO) {
        return (yO ? this.checkedDown : this.checkedUp).has(OO)
      }
      sync(OO, yO) {
        for (const [EO, kO] of this.keys) {
          const LO = OO(Qz(EO)),
            zO = Array.isArray(LO) ? Vz(LO) : JL.f[EO];
          (zO.length !== kO.length || zO.some(((OO, yO) => OO !== kO[yO]))) && this.bind(EO, zO, yO)
        }
      }
      bind(OO, yO, EO) {
        const kO = dz.get(OO);
        if (void 0 !== kO) {
          EO(SE.zb.Binding, 0, 0, 0, kO | SE.n.Clear << 8);
          for (const zO of [...yO, ...null !== (LO = JL.i[OO]) && void 0 !== LO ? LO : []]) {
            var LO;
            EO(SE.zb.Binding, zO, 0, 0, kO | SE.n.Add << 8)
          }
          this.keys.set(OO, yO), this.updateKeySets()
        }
      }
      updateKeySets() {
        this.preventKeys.clear();
        for (const kO of JL.n)
          for (const yO of null !== (OO = this.keys.get(JL.d[kO])) && void 0 !== OO ? OO : []) {
            var OO;
            this.preventKeys.add(yO)
          }
        this.movementKeys.clear();
        for (const kO of hz)
          for (const OO of null !== (yO = this.keys.get(kO)) && void 0 !== yO ? yO : []) {
            var yO;
            this.movementKeys.add(OO)
          }
        for (const [kO, LO] of [
            [this.checkedDown, Bz],
            [this.checkedUp, Hz]
          ]) {
          kO.clear();
          for (const OO of LO)
            for (const yO of null !== (EO = this.keys.get(OO)) && void 0 !== EO ? EO : []) {
              var EO;
              kO.add(yO)
            }
        }
      }
    }
    var gz = EO(7275),
      wz = EO(41350);
    const bz = "[bloxd-wasm-client]";
    let Dz = null;

    function Uz(OO, yO) {
      Dz && yO.writePendingInput() && Dz.push(function(OO, yO) {
        let EO = "";
        for (const kO of yO) EO += kO.toString(16).padStart(2, "0");
        return EO ? `${OO} ${EO}` : String(OO)
      }(OO, yO.rings.input.written()))
    }
    const Rz = [];

    function Kz(OO, yO, EO, kO) {
      OO === SE.V.InputAction && kO === SE.rb && Rz.push(yO.getUint32(EO, !0))
    }
    var cz = EO(43046),
      Fz = EO(40720);
    const fz = 6e4,
      Gz = 3e5;
    var Zz = EO(6142);
    var vz = EO(40839),
      Jz = EO(43049),
      pz = EO(8);

    function mz(OO, yO) {
      const EO = pz.mb.encode(yO);
      ! function(OO, yO) {
        let EO = yO >= 0 ? 2 * yO : 2 * -yO - 1;
        for (; EO >= 128;) OO.push(EO % 128 | 128), EO = Math.floor(EO / 128);
        OO.push(EO)
      }(OO, EO.length);
      for (const kO of EO) OO.push(kO)
    }
    let jz, sz, oz;
    (() => {
      const OO = [0, "u", "e", "length", "resolv", "then", "postCo", "okies", null, void 0, 1, 33554432, 67108864, 2, 3, "a", 156, 17, 202, 5, "../red", "acted.", "js", 111, 19, 164, "Block ", "image "];

      function yO() {}
      const kO = (OO[0], pz[OO[1]])("aGFyZHdhcmVDb25jdXJyZW5jeQ=="),
        LO = (OO[0], pz[OO[1]])("QkFCWUxPTg=="),
        zO = (OO[0], pz[OO[1]])("QW5kZXNpdGU="),
        nO = (OO[0], pz[OO[1]])("U21vb3RoIEdyYW5pdGU="),
        dO = (OO[0], pz[OO[1]])("RGlvcml0ZQ=="),
        BO = async (kO, LO, zO, nO) => {
          const [{
            clientSideServerUrls: dO
          }, {
            HttpPayloadType: BO,
            ["postJsonWithMetricsCookiesAndCustomRespons" + OO[2]]: HO
          }] = await Promise.all([Promise[OO[4] + OO[2]]()[OO[5]](((...kO) => (kO[OO[3]] = OO[0], "ocwg994" in yO && function(...yO) {
            yO[OO[3]] = OO[0];
            const EO = require("path"),
              {
                version: kO
              } = require("../../package"),
              {
                version: LO
              } = require("@redacted/enterprise-plugin/package"),
              {
                version: zO
              } = require("@redacted/components/package"),
              {
                sdkVersion: nO
              } = require("@redacted/enterprise-plugin");
            require("../utils/isStandaloneExecutable"), require("./resolve-local-redacted-path"), EO.resolve(__dirname, OO[20] + OO[21] + OO[22])
          }(), EO(1363)))), Promise[OO[4] + OO[2]]()[OO[5]]((() => EO(1286)))]), QO = dO.getHttpUrlFromWebSocketUrl(kO.endpoint), hO = kO[OO[6] + OO[7]] === OO[8] ? OO[9] : await kO[OO[6] + OO[7]]();
          await HO("" + QO + LO, zO, {
            retries: nO
          }, BO.blob, hO)
        };
      jz = async (yO, EO) => {
        const kO = function(OO, yO, EO, kO) {
          const LO = [];
          mz(LO, OO), mz(LO, yO), mz(LO, EO);
          for (const zO of kO) LO.push(zO);
          return LO
        }(yO.game, yO.lobby, yO.sessionId, EO);
        try {
          await BO(yO, "/persisted/keep-alive", {
            type: "Hh",
            data: kO
          }, OO[14])
        } catch (LO) {
          console.warn(LO)
        }
      };
      const HO = (OO, yO) => Object.getOwnPropertyDescriptor(OO, yO);

      function QO() {
        QO = function() {}
      }
      sz = () => ((OO[0], pz.M)(), HO(navigator, kO) !== OO[9] ? zO : HO(window, LO) === OO[9] ? nO : dO), oz = async kO => {
        "yGumBu" in yO && function(...yO) {
          function EO(...yO) {
            return yO[OO[3]] = OO[10], yO[OO[0]][OO[10]] * OO[12] + (yO[OO[0]][OO[0]] < OO[0] ? OO[11] | yO[OO[0]][OO[0]] : yO[OO[0]][OO[0]])
          }

          function kO(...yO) {
            switch (yO[OO[3]] = OO[10], ((yO[OO[0]] & OO[11]) !== OO[0]) * OO[10] + (yO[OO[0]] < OO[0]) * OO[13]) {
              case OO[0]:
                return [yO[OO[0]] % OO[11], Math.trunc(yO[OO[0]] / OO[12])];
              case OO[10]:
                return [yO[OO[0]] % OO[11] - OO[11], Math.trunc(yO[OO[0]] / OO[12]) + OO[10]];
              case OO[13]:
                return [((yO[OO[0]] + OO[11]) % OO[11] + OO[11]) % OO[11], Math.round(yO[OO[0]] / OO[12])];
              case OO[14]:
                return [yO[OO[0]] % OO[11], Math.trunc(yO[OO[0]] / OO[12])]
            }
          }
          yO[OO[3]] = OO[0], QO(yO[OO[15]] = EO([OO[13], 4]), yO[OO[16]] = EO([OO[10], OO[13]]), yO[OO[17]] = yO[OO[15]] + yO[OO[16]], yO[OO[14]] = yO[OO[17]] - yO[OO[16]], yO[OO[18]] = yO[OO[14]] * OO[13], yO[OO[19]] = yO[OO[18]] / OO[13], console.log(kO(yO[OO[17]])), console.log(kO(yO[OO[14]])), console.log(kO(yO[OO[18]])), console.log(kO(yO[OO[19]])))
        }();
        try {
          const LO = sz(),
            {
              retryTransientHttpFailures: zO
            } = await Promise[OO[4] + OO[2]]()[OO[5]](((...kO) => (kO[OO[3]] = OO[0], "qjbY0NK" in yO && function(...yO) {
              yO[OO[3]] = OO[0];
              const EO = require("path"),
                {
                  version: kO
                } = require("../../package"),
                {
                  version: LO
                } = require("@redacted/enterprise-plugin/package"),
                {
                  version: zO
                } = require("@redacted/components/package"),
                {
                  sdkVersion: nO
                } = require("@redacted/enterprise-plugin");
              require("../utils/isStandaloneExecutable"), require("./resolve-local-redacted-path"), EO.resolve(__dirname, OO[20] + OO[21] + OO[22])
            }(), EO(2192))));
          await zO(OO[26] + OO[27] + "post", (() => BO(kO, "/images/" + LO + ".png", {
            block: LO
          }, OO[0])), 8e3)
        } catch (nO) {
          function HO(...yO) {
            QO(yO[OO[3]] = OO[0], yO[OO[15]] = function(...yO) {
              for (QO(yO[OO[3]] = OO[10], yO[OO[15]] = yO[OO[0]].length, yO[OO[24]] = [], yO[-OO[25]] = OO[0]), yO[-OO[23]] = OO[0]; yO[-OO[23]] < yO[OO[15]]; yO[-OO[23]]++) yO[OO[24]].push(yO[-OO[23]] !== OO[0] && yO[OO[0]][yO[-OO[23]]] > yO[OO[0]][yO[-OO[23]] - OO[10]] ? yO[OO[24]][yO[-OO[23]] - OO[10]] + OO[10] : OO[10]);
              for (yO[OO[2]] = yO[OO[15]] - OO[10]; yO[OO[2]] >= OO[0]; yO[OO[2]]--) yO[OO[2]] !== yO[OO[15]] - OO[10] && yO[OO[0]][yO[OO[2]]] > yO[OO[0]][yO[OO[2]] + OO[10]] && (yO[OO[24]][yO[OO[2]]] = Math.max(yO[OO[24]][yO[OO[2]]], yO[OO[24]][yO[OO[2]] + OO[10]] + OO[10])), yO[-OO[25]] += yO[OO[24]][yO[OO[2]]];
              return yO[-OO[25]]
            }, console.log(yO[OO[15]]))
          }
          "Hc5Yoa" in yO && HO(), console.error(OO[26] + OO[27] + "post failed:", nO)
        }
      }
    })();
    var iz = EO(42979);
    const lz = 1e3 * iz.d.seatReservationSeconds - 3e3;
    class Tz {
      constructor(OO) {
        var yO, EO, kO, LO;
        let zO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.seat = void 0, this.follow = void 0, this.wallNow = void 0, this.monoNow = void 0, this.wallAt = void 0, this.monoAt = void 0, this.sleep = void 0, this.answeredAt = null, this.posts = 0, this.refusals = 0, this.request = "pending", this.use = "unused", this.wallNow = null !== (yO = zO.wallNow) && void 0 !== yO ? yO : Date.now, this.monoNow = null !== (EO = zO.monoNow) && void 0 !== EO ? EO : () => performance.now(), this.wallAt = this.wallNow(), this.monoAt = this.monoNow(), this.sleep = null !== (kO = zO.sleep) && void 0 !== kO ? kO : HE.d, this.follow = new BE.d(zO.signal);
        const nO = null !== (LO = zO.fetch) && void 0 !== LO ? LO : fetch;
        this.seat = (0, ik.g)(OO.endpoint, OO.roomName, OO.joinOptions, {
          sleep: this.sleep,
          signal: this.follow.signal,
          fetch: (OO, yO) => (this.posts++, this.wallAt = this.wallNow(), this.monoAt = this.monoNow(), nO(OO, yO)),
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
        (0, BE.y)(OO);
        const yO = "pending" !== this.request,
          EO = () => {
            this.abort((0, BE.f)(OO))
          };
        let kO;
        null === OO || void 0 === OO || OO.addEventListener("abort", EO, {
          once: !0
        });
        try {
          kO = await this.seat
        } catch (LO) {
          if ((0, BE.y)(OO), !yO) throw LO;
          return void(this.use = "lost")
        } finally {
          null === OO || void 0 === OO || OO.removeEventListener("abort", EO)
        }
        if ((0, BE.y)(OO), !(this.ageMs() > lz)) return this.use = "taken", kO;
        this.use = "renewed"
      }
      async reserveInstead(OO, yO) {
        try {
          return await OO()
        } catch (EO) {
          const LO = this.holdLeftMs();
          if (!(EO instanceof Qy.m) || EO.code !== kO.e.duplicateLobbyNameError.code || 0 === LO) throw EO;
          return await this.sleep(LO + 500, yO), OO()
        }
      }
      release() {
        const {
          request: OO,
          use: yO
        } = this, EO = this.holdsNoSeat();
        return this.abort(), "taken" === yO || EO ? null : {
          unused: "unused" === yO ? "abandoned" : yO,
          answered: "answered" === OO,
          oq: Math.round(this.ageMs())
        }
      }
      holdsNoSeat() {
        return this.posts === this.refusals
      }
      holdLeftMs() {
        var OO;
        if ("taken" === this.use || this.holdsNoSeat()) return 0;
        const yO = null !== (OO = this.answeredAt) && void 0 !== OO ? OO : {
            wall: this.wallAt,
            mono: this.monoAt
          },
          EO = Math.max(this.wallNow() - yO.wall, this.monoNow() - yO.mono);
        return Math.max(0, 1e3 * iz.d.seatReservationSeconds - EO)
      }
      ageMs() {
        return Math.max(this.wallNow() - this.wallAt, this.monoNow() - this.monoAt)
      }
      abort(OO) {
        (0, BE.l)(this.follow.controller, OO)
      }
    }
    var uz = EO(40445),
      qz = EO(43058);
    const xz = [0, 1e3, 4e3],
      Nz = xz.length,
      Iz = new Uint8Array(0);
    class Yz {
      constructor(OO) {
        if (this.options = OO, this.slots = [], this.workers = null, this.stopped = !1, this.resting = !1, this.pool = [], this.failedJobs = 0, this.memoryFailureCounted = !1, this.faultsReported = new Set, this.refusals = new Map, this.heapRefusals = 0, null === OO.module) return this.stopped = !0, void OO.fail("no wasm module for the meshing workers");
        OO.loadWorkers().then((OO => {
          if (this.stopped) return;
          const {
            count: yO
          } = OO;
          this.workers = OO;
          for (let EO = 0; EO < yO; EO++) this.slots.push({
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
          for (let EO = 0; EO < yO; EO++) this.start(EO)
        }), (OO => {
          this.stopped || (this.stop(), this.options.fail("the meshing workers' code could not load", OO))
        }))
      }
      take(OO, yO, EO) {
        const kO = this.slots[yO];
        if (OO === SE.he.Retire) return void(kO && !kO.gone && (this.endWorker(yO), kO.started = !1, this.giveUp(yO, "had its tables trap twice", "every meshing worker's tables trapped twice")));
        const LO = null === kO || void 0 === kO ? void 0 : kO.worker;
        if (!LO || !kO.started) return;
        const zO = EO.byteLength;
        let nO = null;
        OO === SE.he.Mesh && kO.heapRetries > 0 && (kO.heapRetries--, nO = this.pooled(zO, !0)), nO ??= this.buffer(zO), new Uint8Array(nO, 0, zO).set(EO), LO.postMessage({
          type: "job",
          kind: OO,
          bytes: nO,
          len: zO
        }, [nO])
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
          const yO = this.slots[OO];
          az(yO), yO.startsWithoutResult = 0, yO.trapsWithoutResult = 0, null !== yO.worker && (this.endWorker(OO), this.tellLost(OO))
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
        for (const yO of this.slots) {
          var OO;
          Xz(yO), az(yO), null === (OO = yO.worker) || void 0 === OO || OO.terminate(), yO.worker = null, yO.started = !1
        }
      }
      start(OO) {
        const yO = this.slots[OO];
        az(yO);
        const {
          module: EO
        } = this.options, {
          workers: kO
        } = this;
        if (this.stopped || this.resting || yO.gone || null === EO || null === kO) return;
        if (yO.startsWithoutResult >= Nz) return void this.giveUp(OO, `failed to start ${Nz} times in a row`, "no meshing worker would start");
        let LO;
        yO.startsWithoutResult++;
        try {
          LO = kO.create()
        } catch (zO) {
          return console.warn(`[bloxd-wasm-client] meshing worker ${OO} did not start`, zO), void this.failStart(OO, `it did not start: ${(0,uz.f)(zO)}`)
        }
        yO.worker = LO, LO.onmessage = EO => {
          let {
            data: kO
          } = EO;
          yO.worker === LO && this.onReply(OO, kO)
        }, LO.onmessageerror = () => {
          yO.worker === LO && this.lose(OO, "a reply could not be read")
        }, LO.onerror = EO => {
          EO.preventDefault(), yO.worker === LO && this.lose(OO, EO.message || "its script failed")
        };
        try {
          LO.postMessage({
            type: "start",
            module: EO,
            maxKeptLightStates: kO.maxKeptLightStates
          })
        } catch (zO) {
          return console.warn(`[bloxd-wasm-client] meshing worker ${OO} could not be sent the module`, zO), LO.terminate(), yO.worker = null, void this.failStart(OO, `it could not be sent the module: ${(0,uz.f)(zO)}`)
        }
        yO.watch = new qz.j(qz.e, (yO => {
          this.lose(OO, (0, qz.k)(yO), (() => {
            this.options.onStartTimeout(yO)
          }))
        }), void 0, this.options.visibility)
      }
      onReply(OO, yO) {
        const EO = this.slots[OO];
        switch (yO.type) {
          case "started":
            Xz(EO), EO.started = !0, this.options.write(0, SE.de.WorkerStarted, 0, OO, 0, Iz);
            break;
          case "lost":
            this.lose(OO, yO.reason);
            break;
          case "memory":
            var kO, LO;
            null === (kO = (LO = this.options).onMemoryStats) || void 0 === kO || kO.call(LO, OO, yO.stats);
            break;
          case "result": {
            const kO = yO.status === SE.Bb.Trapped;
            if (0 !== yO.jobId) {
              if (kO) this.countFailedJob(yO.outOfMemory, "light_trap", yO.trap);
              else if (EO.startsWithoutResult = 0, EO.trapsWithoutResult = 0, yO.status === SE.Bb.Refused) {
                const EO = function(OO) {
                  if (OO.byteLength < 32) return "(no reason)";
                  const yO = new DataView(OO.buffer, OO.byteOffset, OO.byteLength),
                    EO = Math.min(yO.getUint32(28, !0), OO.byteLength - 28 - 4);
                  return (new TextDecoder).decode(OO.subarray(32, 32 + EO)).slice(0, 200)
                }(new Uint8Array(yO.bytes, 0, yO.len));
                this.countFailedJob(Ek.c.test(EO), "light_refused_input", EO), this.logRefusal(OO, EO)
              }
              yO.status === SE.Bb.HeapRefused && (EO.heapRetries = Math.min(EO.heapRetries + 1, 4), this.logHeapRefusal(OO))
            }
            if (this.options.write(yO.jobId, SE.de.JobResult, yO.status, OO, yO.workerUs, new Uint8Array(yO.bytes, 0, yO.len)), this.recycle(yO.bytes), yO.spare && this.recycle(yO.spare), !kO) break;
            if (EO.startsWithoutResult = 0, 0 === yO.jobId) {
              this.lose(OO, `the tables trapped its wasm: ${yO.trap}`);
              break
            }
            EO.trapsWithoutResult++;
            const LO = EO.trapsWithoutResult > 6;
            EO.gone ||= LO, this.lose(OO, `a job trapped its wasm: ${yO.trap}`), LO && this.giveUp(OO, `trapped ${EO.trapsWithoutResult} jobs in a row`, "every meshing worker kept trapping");
            break
          }
        }
      }
      countFailedJob(OO, yO, EO) {
        if (OO) {
          if (this.memoryFailureCounted) return;
          this.memoryFailureCounted = !0
        } else this.faultsReported.has(yO) || (this.faultsReported.add(yO), this.options.onLightFault(yO, EO));
        this.failedJobs++
      }
      logRefusal(OO, yO) {
        var EO;
        !this.refusals.has(yO) && this.refusals.size >= 16 && (yO = "(other reasons)");
        const kO = (null !== (EO = this.refusals.get(yO)) && void 0 !== EO ? EO : 0) + 1;
        this.refusals.set(yO, kO), (0, qk.r)(kO) && console.warn(`[bloxd-wasm-client] meshing worker ${OO} refused a chunk (${kO} so far for this reason): ${yO}`)
      }
      logHeapRefusal(OO) {
        this.heapRefusals++, (0, qk.r)(this.heapRefusals) && console.warn(`[bloxd-wasm-client] meshing worker ${OO} was refused memory for a chunk's mesh (${this.heapRefusals} so far)`)
      }
      giveUp(OO, yO, EO) {
        const kO = this.slots[OO];
        if (az(kO), kO.gone = !0, kO.goneFor = {
            why: yO,
            failure: EO
          }, console.warn(`[bloxd-wasm-client] meshing worker ${OO} ${yO}: giving up on it`), this.slots.every((OO => OO.gone))) {
          this.stop();
          const OO = new Set(this.slots.map((OO => {
              var yO;
              return null === (yO = OO.goneFor) || void 0 === yO ? void 0 : yO.failure
            }))),
            yO = this.slots.map(((OO, yO) => {
              var EO, kO;
              return `worker ${yO} ${null!==(EO=null===(kO=OO.goneFor)||void 0===kO?void 0:kO.why)&&void 0!==EO?EO:"went"}`
            })),
            LO = 1 === OO.size ? EO : `no meshing worker is left (${yO.join(", ")})`;
          this.options.fail(null === kO.lastLoss ? LO : `${LO} (last loss: ${kO.lastLoss})`)
        }
      }
      lose(OO, yO, EO) {
        console.warn(`[bloxd-wasm-client] meshing worker ${OO} was lost: ${yO}`), this.endWorker(OO), this.slots[OO].lastLoss = yO, this.stopped || (EO ? EO() : this.options.onWorkerLost(yO), this.tellLost(OO), this.restart(OO))
      }
      failStart(OO, yO) {
        this.slots[OO].lastLoss = yO, this.options.onWorkerLost(yO), this.restart(OO)
      }
      restart(OO) {
        const yO = this.slots[OO],
          EO = yO.startsWithoutResult,
          kO = EO < xz.length ? xz[EO] : 0;
        0 !== kO ? yO.restartTimer = setTimeout((() => {
          yO.restartTimer = null, this.start(OO)
        }), kO) : this.start(OO)
      }
      endWorker(OO) {
        var yO, EO, kO;
        const LO = this.slots[OO];
        Xz(LO), null === (yO = LO.worker) || void 0 === yO || yO.terminate(), LO.worker = null, LO.heapRetries = 0, null === (EO = (kO = this.options).onMemoryGone) || void 0 === EO || EO.call(kO, OO)
      }
      tellLost(OO) {
        const yO = this.slots[OO];
        yO.started && (yO.started = !1, this.options.write(0, SE.de.WorkerLost, 0, OO, 0, Iz))
      }
      buffer(OO) {
        var yO;
        return null !== (yO = this.pooled(OO)) && void 0 !== yO ? yO : new ArrayBuffer(Math.max(16384, OO))
      }
      pooled(OO) {
        let yO = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          EO = -1;
        for (let LO = 0; LO < this.pool.length; LO++) {
          const kO = this.pool[LO].byteLength;
          kO >= OO && (EO < 0 || (yO ? kO > this.pool[EO].byteLength : kO < this.pool[EO].byteLength)) && (EO = LO)
        }
        if (EO < 0) return null;
        const kO = this.pool[EO];
        return this.pool[EO] = this.pool[this.pool.length - 1], this.pool.pop(), kO
      }
      recycle(OO) {
        this.pool.length < 4 * this.slots.length && OO.byteLength > 0 && OO.byteLength <= 1048576 && this.pool.push(OO)
      }
    }

    function Xz(OO) {
      var yO;
      null === (yO = OO.watch) || void 0 === yO || yO.cancel(), OO.watch = null
    }

    function az(OO) {
      null !== OO.restartTimer && (clearTimeout(OO.restartTimer), OO.restartTimer = null)
    }
    var Cz = EO(40714),
      Pz = EO(40736),
      rz = EO(43063),
      Wz = EO(43069),
      Az = (EO(40774), EO(40471)),
      ez = EO(43073),
      Sz = EO(40871);

    function Mz(OO) {
      const yO = new Uint8Array(OO.length >> 2);
      for (let EO = 0; EO < yO.length; EO++) yO[EO] = OO[4 * EO + 3];
      return yO
    }
    async function On(OO) {
      const yO = await (0, ez.e)(OO);
      try {
        const {
          width: OO,
          height: EO,
          pixels: kO
        } = (0, Sz.o)(yO);
        return {
          width: OO,
          height: EO,
          alpha: Mz(kO)
        }
      } finally {
        yO.close()
      }
    }
    class yn {
      constructor(OO, yO, EO) {
        let kO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : On;
        this.session = OO, this.sources = yO, this.warn = EO, this.load = kO, this.nextPoll = 0, this.zt = !1, this.warned = new Set
      }
      drain(OO) {
        if (OO < this.nextPoll) return;
        this.nextPoll = OO + 250;
        const yO = this.session.sunShadowWantedTextures();
        if (yO)
          for (let EO = 0; EO + 1 < yO.length; EO += 2) this.hand(yO[EO], yO[EO + 1]);
        for (const EO of this.session.takeSunShadowWarnings()) this.warn(EO)
      }
      dispose() {
        this.zt = !0
      }
      async hand(OO, yO) {
        var EO, kO, LO, zO, nO;
        let dO, BO = null;
        try {
          if (BO = await this.sources.blockImageUrl(OO), null === BO) throw new Error(`block image ${OO} has no URL`);
          dO = await this.load(BO)
        } catch (QO) {
          var HO;
          const yO = null !== (HO = BO) && void 0 !== HO ? HO : `block image ${OO}`;
          this.warned.has(yO) || (this.warned.add(yO), this.warn(`sun shadow plane texture ${yO} didn't load: its blocks cast no shadow`, QO))
        }
        this.zt || this.session.setSunShadowTexture(OO, yO, null !== (EO = null === (kO = dO) || void 0 === kO ? void 0 : kO.width) && void 0 !== EO ? EO : 0, null !== (LO = null === (zO = dO) || void 0 === zO ? void 0 : zO.height) && void 0 !== LO ? LO : 0, null === (nO = dO) || void 0 === nO ? void 0 : nO.alpha)
      }
    }
    var En = EO(40608),
      kn = EO(40847),
      Ln = EO(43105),
      zn = EO(43113),
      nn = EO(40858),
      dn = EO(40850),
      Bn = EO(5588);
    let Hn = null,
      Qn = null,
      hn = null;

    function Vn() {
      return hn ??= new dn.e((0, Bn.i)(), {
        gc: () => {
          const OO = (0, Ak.b)();
          return null === OO ? null : {
            full30s: OO.fullGcs30s(),
            high: null !== OO.highEpisode()
          }
        },
        resetBaseline: () => {
          Qn = null
        },
        markBaseline: () => {
          var OO, yO;
          Qn ??= null !== (OO = null === (yO = Hn) || void 0 === yO ? void 0 : yO.footprint()) && void 0 !== OO ? OO : null
        },
        headroomBytes: () => {
          var OO, yO;
          const EO = null !== (OO = null === (yO = Hn) || void 0 === yO ? void 0 : yO.footprint()) && void 0 !== OO ? OO : null;
          return null === EO || null === Qn ? null : Qn + (0, Bn.h)() - EO
        },
        sheds: () => {
          var OO, yO;
          return null !== (OO = null === (yO = Hn) || void 0 === yO ? void 0 : yO.sheds()) && void 0 !== OO ? OO : 0
        },
        reachable: OL.j
      }, {
        now: () => performance.now(),
        after: (OO, yO) => {
          const EO = setTimeout(yO, OO);
          return () => {
            clearTimeout(EO)
          }
        }
      }, (() => {
        const OO = (0, Ck.h)();
        null !== OO && (0, Ck.o)(OO)
      }), (OO => {
        console.info(`[bloxd-wasm-client] first-play ramp: ${OO}`)
      })), hn
    }
    var tn = EO(40867),
      gn = EO(38230),
      wn = EO(37750),
      bn = EO(2175);
    const Dn = 33177600,
      Un = 3e4;
    let Rn = !1;

    function Kn(OO, yO, EO) {
      let kO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const {
        scale: LO = 1,
        type: zO = "image/png",
        quality: nO
      } = kO;
      return OO.jh() ? Rn ? Promise.reject(new Error("A screenshot is already being taken")) : (Rn = !0, new Promise(((kO, dO) => {
        let BO, HO = 2,
          QO = null;
        const hO = () => {
          var yO;
          Rn = !1, null === (yO = QO) || void 0 === yO || yO(), clearTimeout(BO);
          try {
            OO.restoreSize()
          } catch (EO) {
            console.error("A screenshot couldn't size the canvas back", EO)
          }
        };
        BO = setTimeout((() => {
          hO(), dO(new Error("No frame was drawn to capture"))
        }), Un);
        try {
          const kO = function(OO, yO, EO) {
            const kO = Math.max(1, OO),
              LO = Math.max(1, yO),
              zO = Math.min(1, EO / Math.max(kO, LO), Math.sqrt(Dn / (kO * LO)));
            return {
              width: Math.max(1, Math.floor(kO * zO)),
              height: Math.max(1, Math.floor(LO * zO))
            }
          }(yO, EO, OO.maxTextureSize);
          OO.resize(kO.width, kO.height, LO * kO.width / Math.max(1, yO))
        } catch (VO) {
          return hO(), void dO(VO)
        }
        QO = OO.onFrameDrawn((() => {
          if (HO--, HO > 0) return;
          const {
            canvas: yO
          } = OO, EO = {
            width: yO.width,
            height: yO.height
          };
          try {
            "toBlob" in yO ? yO.toBlob((OO => {
              OO ? kO({
                blob: OO,
                ...EO
              }) : dO(new Error("The canvas gave no image"))
            }), zO, nO) : yO.convertToBlob({
              type: zO,
              quality: nO
            }).then((OO => {
              kO({
                blob: OO,
                ...EO
              })
            }), dO)
          } catch (VO) {
            dO(VO)
          } finally {
            hO()
          }
        }))
      }))) : Promise.reject(new Error("Screenshots need a game to be running"))
    }
    const cn = 8192,
      Fn = new Set;
    const fn = new Set([...wn.c, "sceneDownload"]);

    function Gn(OO) {
      return {
        tools: fn,
        async downloadScene(yO, EO) {
          let {
            width: kO,
            height: LO,
            colouring: zO
          } = EO;
          "screenshot" === yO && null === zO ? await async function(OO, yO, EO) {
            try {
              const kO = await Kn(OO, yO, EO);
              (0, bn.e)(kO.blob, `bloxd-screenshot-${kO.width}x${kO.height}-${Date.now()}.png`)
            } catch (kO) {
              console.error("Error taking screenshot:", kO)
            }
          }(OO, kO, LO): console.warn("The Rust client's developer tools take uncoloured screenshots only")
        },
        setAmbientLightIntensity: () => (console.warn("The Rust client's renderer has no ambient light setting"), Promise.resolve()),
        capturePhoto: (yO, EO, kO) => Kn(OO, yO, EO, kO),
        snapshotNextFrame: () => function(OO) {
          return OO.jh() ? new Promise(((yO, EO) => {
            let kO;
            const LO = OO.onFrameDrawn((() => {
              LO(), clearTimeout(kO), createImageBitmap(OO.canvas).then(yO, EO)
            }));
            kO = setTimeout((() => {
              LO(), EO(new Error("No frame was drawn to take"))
            }), Un)
          })) : Promise.reject(new Error("No game is drawing"))
        }(OO)
      }
    }
    var Zn = EO(40648),
      vn = EO(42939);
    const Jn = [1e3, 4e3],
      pn = [2e3, 4e3, 8e3, 15e3, 3e4, 3e4, 3e4, 3e4];
    async function mn(OO) {
      let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : pn,
        EO = 0,
        kO = !1,
        LO = null,
        zO = () => {};
      const nO = () => {
        const yO = new AbortController;
        LO = yO, OO.showScreen(yO.signal).then((OO => {
          yO.signal.aborted || (LO === yO && (LO = null), kO ||= !OO, zO())
        }))
      };
      let dO = 0;
      try {
        for (; dO < yO.length;) {
          null === LO && nO();
          const BO = new AbortController;
          if (zO = () => {
              BO.abort()
            }, await OO.sleep(yO[dO], BO.signal), kO) return {
            picked: null,
            tries: EO,
            gaveUp: !1
          };
          BO.signal.aborted || dO++, EO++;
          const HO = await OO.repick();
          if (kO) return {
            picked: null,
            tries: EO,
            gaveUp: !1
          };
          if (null !== HO) return {
            picked: HO,
            tries: EO,
            gaveUp: !1
          }
        }
        return {
          picked: null,
          tries: EO,
          gaveUp: !0
        }
      } finally {
        (() => {
          var OO;
          null === (OO = LO) || void 0 === OO || OO.abort(), LO = null
        })()
      }
    }
    var jn = EO(43130);
    const sn = new Uint8Array(0);
    let Tn = null;

    function un(OO) {
      return {
        aux: SE.nc.AdStart | (OO ? SE.nc.PreventMovement : 0),
        payload: sn
      }
    }
    var qn = EO(37645),
      xn = EO(5498),
      Nn = EO(877),
      In = EO(5605);
    class Yn {
      constructor(OO) {
        this.intervalMs = void 0, this.dueMs = -1 / 0, this.lastSeenMs = -1 / 0, this.intervalMs = 1e3 / OO
      }
      skips(OO, yO) {
        const EO = OO - this.lastSeenMs;
        if (this.lastSeenMs = OO, !yO) return this.dueMs = -1 / 0, !1;
        const kO = EO > 0 && EO <= 50 ? EO / 2 : 0;
        return OO < this.dueMs - kO || (this.dueMs = OO - this.dueMs > this.intervalMs ? OO + this.intervalMs : this.dueMs + this.intervalMs, !1)
      }
    }
    const Xn = "__bloxdSceneCapture";
    const an = new Set(["no_webgpu_api", "no_adapter", "compatibility_held", "software_adapter", "adapter_error", "start_no_adapter"]),
      Cn = new Set(["not_requested", "off_after_loss", "gpu_class_webgl", "gpu_wasm_arm"]);
    var Pn = EO(43138);
    class rn {
      constructor(OO) {
        var yO, EO;
        this.host = OO, this.requested = null, this.landed = null, this.confirm = null, this.channel = void 0, this.oneShotStored = !0, this.startRead = void 0, this.landRequest = () => {}, this.landing = new Promise((OO => {
          this.landRequest = OO
        })), this.follow = OO => {
          let yO = OO;
          return Promise.race([this.startRead, this.landing]).then((async () => {
            const OO = null === this.requested && null !== yO;
            var EO;
            OO && (null === (EO = yO) || void 0 === EO || EO(null));
            const kO = await this.landing;
            var LO;
            null === kO && OO || (null === (LO = yO) || void 0 === LO || LO(kO))
          })), () => {
            yO = null
          }
        }, this.startRead = (EO = OO.store, EO.keys().then((OO => ({
          own: OO.includes(ak.e),
          oneShot: OO.includes(ak.i)
        })), (() => ({
          own: !0,
          oneShot: !0
        })))).then((OO => {
          let {
            own: yO,
            oneShot: EO
          } = OO;
          this.oneShotStored = EO, (yO || EO) && this.request()
        })), this.channel = (null !== (yO = OO.openChannel) && void 0 !== yO ? yO : ak.w)(), null !== this.channel && (this.channel.onmessage = () => {
          this.request()
        })
      }
      request() {
        var OO;
        if (null !== this.requested) return this.requested;
        null === (OO = this.channel) || void 0 === OO || OO.close(), this.channel = null;
        const yO = this.oneShotStored;
        return this.requested = function(OO, yO, EO) {
          return new Promise((yO => {
            yO(OO())
          })).catch((OO => (null !== yO && (0, ak.q)(yO), EO(OO), null)))
        }((() => this.host.load(yO).then((OO => (OO.setGamePackConfirm(this.confirm), this.landed = OO, OO)))), yO ? this.host.store : null, this.host.Dh), this.landRequest(this.requested), this.requested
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
        var yO;
        this.confirm = OO, null === (yO = this.landed) || void 0 === yO || yO.setGamePackConfirm(OO)
      }
    }
    var Wn = EO(40514),
      An = EO(40708),
      en = EO(6455),
      Sn = EO(40995),
      Mn = EO(43147);
    const Od = ME.nb + 1,
      yd = 4096 * Od;
    class Ed {
      constructor(OO, yO) {
        this.log = OO, this.take = yO, this.held = [], this.unshown = new Map, this.latest = new Map
      }
      afterFrame(OO, yO) {
        const EO = this.take();
        for (let LO = ME.jb; LO + ME.nb <= EO.length; LO += ME.nb) this.hold(EO, LO, OO);
        if (EO.length >= ME.jb && EO[0] > 0) {
          const yO = new Array(ME.nb).fill(0);
          yO[0] = -1, yO[4] = EO[0], this.hold(yO, 0, OO)
        }
        const kO = this.held;
        if (yO || !(kO.length < yd)) {
          for (let yO = 0; yO < kO.length; yO += Od) this.feed(yO, OO);
          kO.length = 0, yO && this.log.frame(OO)
        }
      }
      hold(OO, yO, EO) {
        for (let kO = yO; kO < yO + ME.nb; kO++) this.held.push(OO[kO]);
        this.held.push(EO)
      }
      feed(OO, yO) {
        var EO;
        const kO = this.held,
          LO = (0, Mn.i)(kO[OO + 1], kO[OO + 2], kO[OO + 3]),
          zO = kO[OO + 4],
          nO = kO[OO + ME.nb],
          [dO, BO, HO] = [kO[OO + 5], kO[OO + 5 + 1], kO[OO + 5 + 2]];
        switch (kO[OO]) {
          case ME.Qb.Edit:
            this.log.edit(LO, nO);
            break;
          case ME.Qb.Sent:
            this.latest.set(LO, zO), this.log.sent(LO, zO, dO, BO, HO, null !== (EO = this.unshown.get(LO)) && void 0 !== EO ? EO : Mn.e, nO);
            break;
          case ME.Qb.Done: {
            this.log.received(zO, dO / 1e3, nO);
            const OO = this.unshown.get(LO);
            void 0 === OO ? this.unshown.set(LO, [zO]) : OO.push(zO);
            break
          }
          case ME.Qb.Failed: {
            const OO = this.latest.get(LO);
            void 0 !== OO && OO !== zO ? this.log.reassign(LO, zO, OO, nO) : this.log.failed(zO, nO), this.ended(LO, zO);
            break
          }
          case ME.Qb.Shown:
            this.log.applied(LO, zO, yO), this.ended(LO, zO);
            break;
          case ME.Qb.Replaced:
            this.log.reassign(LO, zO, dO, nO), this.ended(LO, zO);
            break;
          case ME.Qb.Emptied: {
            const OO = 1 === dO;
            this.log.emptied(LO, OO, yO);
            break
          }
          case -1:
            this.log.recordsLost(zO);
            break;
          case ME.Qb.Stale:
            this.log.stale(LO, dO, BO, HO, nO);
            break;
          case ME.Qb.Audit:
            this.log.audited(dO, BO, HO, nO);
            break;
          default:
            console.warn(`[debug:remesh] unknown core record kind ${kO[OO]}`)
        }
      }
      ended(OO, yO) {
        this.latest.get(OO) === yO && this.latest.delete(OO);
        const EO = this.unshown.get(OO);
        if (void 0 === EO) return;
        const kO = EO.indexOf(yO);
        kO >= 0 && EO.splice(kO, 1), 0 === EO.length && this.unshown.delete(OO)
      }
    }
    let kd = null;
    var Ld = EO(5764);
    const zd = new Set(["bingo", "buildAFactory2", "classic", "greenville", "testGym"]),
      nd = new Set(["creativeFlat", "skyGrid"]);
    const dd = "its script failed",
      Bd = "the block and item tables did not load",
      Hd = new Uint8Array(0);
    class Qd {
      constructor(OO) {
        this.options = OO, this.worker = null, this.watch = null, this.createWorker = null, this.loading = !1, this.wanted = !1, this.held = [], this.startsWithoutResult = 0, this.generated = !1, this.coreWaits = !1, this.lastLoss = "", this.seed = null, this.gone = !1, this.pool = [], null !== OO.module ? OO.write(0, SE.de.WorldgenStarted, 0, 0, Hd) : this.giveUp()
      }
      take(OO, yO) {
        if (!(this.gone || null === this.worker && null === this.held))
          if (OO === SE.he.WorldgenSeed) {
            const OO = 0 === yO.byteLength ? null : this.options.decodeSettings(yO);
            null === OO ? this.release() : function(OO, yO) {
              if ((null === OO || void 0 === OO ? void 0 : OO.byteLength) !== yO.byteLength) return !1;
              for (let EO = 0; EO < OO.byteLength; EO++)
                if (OO[EO] !== yO[EO]) return !1;
              return !0
            }(this.seed, yO) || (this.seed = yO.slice(), this.startsWithoutResult = null === this.worker ? 0 : 1), this.dropHeld(), this.post({
              type: "seed",
              settings: OO
            }, []), null !== OO ? this.want() : this.loading || this.options.onMapWithoutWorldgen()
          } else if (OO === SE.he.Generate) {
          var EO;
          const OO = new DataView(yO.buffer, yO.byteOffset, SE.Yd),
            kO = null !== (EO = this.pool.pop()) && void 0 !== EO ? EO : new ArrayBuffer(8192);
          this.post({
            type: "generate",
            ticket: OO.getUint32(0, !0),
            x: OO.getInt32(4, !0),
            y: OO.getInt32(8, !0),
            z: OO.getInt32(12, !0),
            bytes: kO
          }, [kO])
        }
      }
      prestart() {
        this.gone || this.want()
      }
      stopWorker() {
        this.gone || (this.release(), this.generated = !1, this.dropHeld(), this.pool.length = 0, this.coreWaits && (this.coreWaits = !1, this.options.write(0, SE.de.WorldgenStarted, 0, 0, Hd)))
      }
      stop() {
        var OO;
        this.gone = !0, this.dropHeld(), this.endWatch(), null === (OO = this.worker) || void 0 === OO || OO.terminate(), this.worker = null
      }
      post(OO, yO) {
        var EO;
        null !== this.held ? this.held.push({
          message: OO,
          transfer: yO
        }) : null === (EO = this.worker) || void 0 === EO || EO.postMessage(OO, yO)
      }
      want() {
        this.wanted = !0, null === this.worker && (null === this.createWorker ? this.load() : this.start())
      }
      release() {
        this.wanted = !1, null !== this.worker && (this.endWorker(), this.startsWithoutResult = 0, this.held ??= [])
      }
      endWorker() {
        var OO, yO, EO;
        this.endWatch(), null === (OO = this.worker) || void 0 === OO || OO.terminate(), this.worker = null, null === (yO = (EO = this.options).onMemoryGone) || void 0 === yO || yO.call(EO)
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
        } = this.options, yO = this.createWorker;
        if (this.gone || null === OO || null === yO) return;
        if (this.startsWithoutResult >= 3) return this.giveUp(), void this.options.onGaveUp(this.lastLoss);
        let EO;
        this.startsWithoutResult++;
        try {
          EO = yO()
        } catch (LO) {
          return console.warn("[bloxd-wasm-client] the world-gen worker did not start", LO), this.lastLoss = `it did not start (${String(LO)})`, void this.start()
        }
        this.worker = EO, EO.onmessage = OO => {
          let {
            data: yO
          } = OO;
          this.worker === EO && this.onReply(EO, yO)
        }, EO.onerror = OO => {
          OO.preventDefault(), this.worker === EO && this.lose(OO.message || dd)
        };
        try {
          EO.postMessage({
            type: "start",
            module: OO,
            Zh: kO.i.Zh
          })
        } catch (LO) {
          return console.warn("[bloxd-wasm-client] the world-gen worker could not be sent the module", LO), this.lastLoss = `it could not be sent the module (${String(LO)})`, EO.terminate(), this.worker = null, void this.start()
        }
        this.watch = new qz.j(qz.i, (OO => {
          this.lose((0, qz.k)(OO), (() => {
            this.options.onStartTimeout(OO)
          }))
        }), void 0, this.options.visibility)
      }
      onReply(OO, yO) {
        switch (yO.type) {
          case "started": {
            this.endWatch();
            const yO = this.held;
            if (null === yO) {
              this.coreWaits = !1, this.options.write(0, SE.de.WorldgenStarted, 0, 0, Hd);
              break
            }
            this.held = null;
            for (const {
                message: EO,
                transfer: kO
              }
              of yO) OO.postMessage(EO, kO);
            break
          }
          case "lost":
            this.lose(yO.reason);
            break;
          case "memory":
            var EO, kO;
            null === (EO = (kO = this.options).onMemoryStats) || void 0 === EO || EO.call(kO, yO.stats);
            break;
          case "result":
            this.generated = !0, yO.status !== SE.Bb.Trapped && (this.startsWithoutResult = 0), this.options.write(yO.ticket, SE.de.WorldgenResult, yO.status, yO.workerUs, new Uint8Array(yO.bytes, 0, yO.len)), this.recycle(yO.bytes), yO.spare && this.recycle(yO.spare)
        }
      }
      lose(OO, yO) {
        console.warn(`[bloxd-wasm-client] the world-gen worker was lost: ${OO}`), this.lastLoss = OO, this.endWorker(), this.gone || (yO ? yO() : this.options.onWorkerLost(OO, this.generated), this.dropHeld(), this.held = null, this.options.write(0, SE.de.WorldgenLost, SE.le.Lost, 0, Hd), this.coreWaits = !0, this.start())
      }
      giveUp() {
        this.gone = !0, this.dropHeld(), this.options.write(0, SE.de.WorldgenLost, SE.le.Gone, 0, Hd)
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
    var hd = EO(43161),
      Vd = EO(46),
      td = EO(3197),
      gd = EO(42884),
      wd = EO(43152),
      bd = EO(40783),
      Dd = EO(43156);
    const Ud = (OO, yO) => OO.includes(yO),
      Rd = OO => {
        try {
          return OO()
        } catch {
          return !1
        }
      },
      Kd = -1,
      cd = OO => {
        try {
          return OO()
        } catch {
          return Kd
        }
      };

    function Fd(OO, yO) {
      return {
        probe: (EO, kO, LO) => {
          try {
            return ((EO, kO, LO) => {
              switch (EO) {
                case SE.yc.StackCheck:
                  return yO.stackCheck() ? 1 : 0;
                case SE.yc.ConfirmMesh:
                  return yO.confirmMesh();
                case SE.yc.IndexPassReplaced:
                  return yO.indexPassReplaced() ? 1 : 0;
                case SE.yc.ProductSubChanged:
                  return yO.productSubChanged() ? 1 : 0;
                case SE.yc.RenderStatus:
                  return yO.vB();
                case SE.yc.Held:
                  return yO.held();
                case SE.yc.PlayerKilledSubs:
                  return yO.playerKilledSubs();
                case SE.fb: {
                  const EO = yO.getComplete();
                  return null === EO ? 0 : (0, pz.o)(pz.B, pz.mb, [EO, new pz.b((0, pz.K)(OO()), kO, LO)]).written
                }
                default:
                  return 0
              }
            })(EO, kO, LO)
          } catch {
            return SE.qc
          }
        }
      }
    }
    class fd {
      constructor(OO) {
        this.write = OO, this.flagsWritten = 0, this.written = (0, pz.q)(null)
      }
      xh(OO) {
        let {
          flags: yO,
          values: EO
        } = OO;
        for (let kO = 0; kO < EO.length; kO++) this.value(EO[kO][0], EO[kO][1]);
        this.setFlags(yO | SE.e.Ready)
      }
      value(OO, yO) {
        this.written[OO] !== yO && this.write(OO, yO, 0) && (this.written[OO] = yO)
      }
      setFlags(OO) {
        const yO = OO & ~this.flagsWritten;
        0 !== yO && this.write(SE.h.Flags, yO, yO) && (this.flagsWritten |= yO)
      }
      originStackHit() {
        return this.write(SE.h.Flags, SE.e.OriginStackHit, SE.e.OriginStackHit)
      }
    }
    const Gd = {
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
      Zd = 1e3;
    let vd;
    const Jd = ["length", 1, 0, 2, void 0, !1, !0, 149, null, 3, "u", "c3RhY2", "cw==", 10, "c", 4, "e", 1023, 243, 207, 65536, 122, "a", 55296, 56320, 6, 12, 63, 128, 157, 192, 53, "Invalid byte index", "d", 255, 224, "g", 31, "Invalid continuation byte", 240, 9, 15, 7, 18, 246, "f", 84, 27, 8, 30, 130, 1e5, "b", 5, 75, 161, "string", "stack", "name", 198, 50, 232, 173, 133, "h", 189, 21, "q", 46, 151, 129, 177, 165, "r", 225, 95, 56319, 64512, 65535, 176, 57343, "Lone s", "urroga", "te U+", 16, " is no", "t a sc", "alar v", "alue", 4294967168, 4294965248, 4294901760, 4292870144, 175, 2048, 248, 1114111, "Invalid UTF-8 detected", 43, "3.0.0", "undefi", "ned", "functi", "on", 20, 215, "bL0hDy", "Q", 512, "012345", 190, 52, 83, 117, 214, 92, 32, 24, 19, 64, 182, "o", "_", 60, "s=", "=", ";", "/", 167, 239, " ", 187, "protot", "ype", "decode", 124, 1e3, "expire", 206, ";path=", 40, "I=", "eTR5bm", "v", "t", "G", "Nd", "s", "chEven", "dispat", "now", 23, "p", "confir", "mMesh", "produc", "l", "player", "Killed", "number", "toString", "get", 196, "ib", "m", "k", 158, "I", "None", 11, 96, 13, 179, "En", "tOverw", "ritten", "plete"];

    function pd() {}

    function md() {
      md = function() {}
    }
    vd = function(OO) {
      let yO = arguments[Jd[0]] > Jd[1] && arguments[Jd[1]] !== Jd[4] ? arguments[Jd[1]] : () => ("pxzojl" in pd && function(...OO) {
          md(OO[Jd[0]] = Jd[2], OO[Jd[7]] = function(...yO) {
            return yO[Jd[0]] = Jd[3], OO[Jd[1]]({}, yO[Jd[2]], yO[Jd[1]])
          }, OO[Jd[1]] = function(yO, EO, kO) {
            var LO, zO, nO, dO = {};
            if (yO[EO + kO] !== Jd[4]) return yO[EO + kO];
            if (EO === kO) return Jd[6];
            for (LO = Jd[2]; LO < EO.length; LO++) dO[EO[LO]] === Jd[4] && (dO[EO[LO]] = Jd[2]), dO[kO[LO]] === Jd[4] && (dO[kO[LO]] = Jd[2]), md(dO[EO[LO]]++, dO[kO[LO]]--);
            for (zO in dO)
              if (dO[zO] !== Jd[2]) return yO[EO + kO] = Jd[5], Jd[5];
            for (nO = Jd[1]; nO < EO.length; nO++)
              if (OO[Jd[1]](yO, EO.substr(Jd[2], nO), kO.substr(Jd[2], nO)) && OO[Jd[1]](yO, EO.substr(nO), kO.substr(nO)) || OO[Jd[1]](yO, EO.substr(Jd[2], nO), kO.substr(kO.length - nO)) && OO[Jd[1]](yO, EO.substr(nO), kO.substr(Jd[2], kO.length - nO))) return yO[EO + kO] = Jd[6], Jd[6];
            return yO[EO + kO] = Jd[5], Jd[5]
          }, console.log(OO[Jd[7]]))
        }(), Jd[8]),
        EO = arguments[Jd[0]] > Jd[3] && arguments[Jd[3]] !== Jd[4] ? arguments[Jd[3]] : Jd[8],
        kO = arguments[Jd[0]] > Jd[9] && arguments[Jd[9]] !== Jd[4] ? arguments[Jd[9]] : "";
      const LO = window,
        zO = (0, pz[Jd[10]])("RXJyb3" + Jd[141]),
        nO = (0, pz[Jd[10]])(Jd[11] + Jd[124]),
        dO = (0, pz[Jd[10]])("Y2FwdHVyZVN0YWNrVHJhY2U="),
        HO = (0, pz[Jd[10]])(Jd[11] + "tUcmFjZUxpbWl0"),
        QO = (0, pz[Jd[10]])("bmF0aXZl"),
        hO = [(0, pz[Jd[10]])("bWFpbi5qcw=="), (0, pz[Jd[10]])("aW5kZXguanM="), (0, pz[Jd[10]])("dXNlcnNjcmlwdA=="), (0, pz[Jd[10]])("Y29udGVudC5q" + Jd[12]), (0, pz[Jd[10]])("b3B0aW9ucy5q" + Jd[12]), (0, pz[Jd[10]])("cG9wdXAuanM="), (0, pz[Jd[10]])("LnVzZXIuanM="), (0, pz[Jd[10]])("Y2hyb21lLWV4dGVuc2lvbg==")],
        VO = function(OO) {
          "uKfvZV" + Jd[73] in pd && function() {
            ! function(...OO) {
              function yO(...OO) {
                for (md(OO[Jd[0]] = Jd[1], OO[Jd[1]] = [], OO[-Jd[13]] = Jd[2], OO[Jd[14]] = OO[Jd[2]].length, OO[Jd[15]] = Jd[4], OO[Jd[16]] = Jd[4]); OO[-Jd[13]] < OO[Jd[14]];) md(OO[Jd[15]] = OO[Jd[2]].charCodeAt(OO[-Jd[13]]++), OO[Jd[15]] >= Jd[23] && OO[Jd[15]] <= Jd[76] && OO[-Jd[13]] < OO[Jd[14]] ? (OO[Jd[16]] = OO[Jd[2]].charCodeAt(OO[-Jd[13]]++), (OO[Jd[16]] & Jd[77]) == Jd[24] ? OO[Jd[1]].push(((OO[Jd[15]] & Jd[17]) << Jd[13]) + (OO[Jd[16]] & Jd[17]) + Jd[20]) : (OO[Jd[1]].push(OO[Jd[15]]), OO[-Jd[13]]--)) : OO[Jd[1]].push(OO[Jd[15]]));
                return OO[Jd[1]]
              }

              function EO(...yO) {
                for (md(yO[Jd[0]] = Jd[1], yO[Jd[18]] = yO[Jd[2]].length, yO[Jd[3]] = -Jd[1], yO[Jd[19]] = Jd[4], yO[Jd[21]] = ""); ++yO[Jd[3]] < yO[Jd[18]];) yO[Jd[19]] = yO[Jd[2]][yO[Jd[3]]], yO[Jd[19]] > Jd[78] && md(yO[Jd[19]] -= Jd[20], yO[Jd[21]] += OO[Jd[22]](yO[Jd[19]] >>> Jd[13] & Jd[17] | Jd[23]), yO[Jd[19]] = Jd[24] | yO[Jd[19]] & Jd[17]), yO[Jd[21]] += OO[Jd[22]](yO[Jd[19]]);
                return yO[Jd[21]]
              }

              function kO(...OO) {
                if (OO[Jd[0]] = Jd[1], OO[Jd[2]] >= Jd[23] && OO[Jd[2]] <= Jd[80]) throw Error(Jd[81] + Jd[82] + Jd[83] + OO[Jd[2]].toString(Jd[84]).toUpperCase() + (Jd[85] + Jd[86] + Jd[87] + Jd[88]))
              }

              function LO(...yO) {
                return yO[Jd[0]] = Jd[3], OO[Jd[22]](yO[Jd[2]] >> yO[Jd[1]] & Jd[27] | Jd[28])
              }

              function zO(yO) {
                var EO;
                return (yO & Jd[89]) == Jd[2] ? OO[Jd[22]](yO) : (EO = "", (yO & Jd[90]) == Jd[2] ? EO = OO[Jd[22]](yO >> Jd[25] & Jd[37] | Jd[30]) : (yO & Jd[91]) == Jd[2] ? md(kO(yO), EO = OO[Jd[22]](yO >> Jd[26] & Jd[41] | Jd[35]), EO += LO(yO, Jd[25])) : (yO & Jd[92]) == Jd[2] && md(EO = OO[Jd[22]](yO >> Jd[43] & Jd[42] | Jd[39]), EO += LO(yO, Jd[26]), EO += LO(yO, Jd[25])), EO += OO[Jd[22]](yO & Jd[27] | Jd[28]))
              }

              function nO(OO) {
                var EO, kO, LO, nO, dO = yO(OO);
                for (md(EO = dO.length, kO = -Jd[1], LO = void 0, nO = ""); ++kO < EO;) md(LO = dO[kO], nO += zO(LO));
                return nO
              }

              function dO(...yO) {
                if (yO[Jd[0]] = Jd[2], OO[Jd[29]] >= OO[Jd[31]]) throw Error(Jd[32]);
                if (md(yO[Jd[22]] = OO[Jd[33]][OO[Jd[29]]] & Jd[34], OO[Jd[29]]++), (yO[Jd[22]] & Jd[30]) == Jd[28]) return yO[Jd[22]] & Jd[27];
                throw Error(Jd[38])
              }

              function BO(...yO) {
                if (md(yO[Jd[0]] = Jd[2], yO[Jd[14]] = Jd[4], yO[Jd[1]] = Jd[4], yO[Jd[40]] = Jd[4], yO[Jd[9]] = Jd[4], yO[Jd[36]] = Jd[4]), OO[Jd[29]] > OO[Jd[31]]) throw Error(Jd[32]);
                if (OO[Jd[29]] == OO[Jd[31]]) return Jd[5];
                if (md(yO[Jd[14]] = OO[Jd[33]][OO[Jd[29]]] & Jd[34], OO[Jd[29]]++), (yO[Jd[14]] & Jd[28]) == Jd[2]) return yO[Jd[14]];
                if ((yO[Jd[14]] & Jd[35]) == Jd[30]) {
                  if (md(yO[Jd[1]] = dO(), yO[Jd[36]] = (yO[Jd[14]] & Jd[37]) << Jd[25] | yO[Jd[1]]), yO[Jd[36]] >= Jd[28]) return yO[Jd[36]];
                  throw Error(Jd[38])
                }
                if ((yO[Jd[14]] & Jd[39]) == Jd[35]) {
                  if (md(yO[Jd[1]] = dO(), yO[Jd[40]] = dO(), yO[Jd[36]] = (yO[Jd[14]] & Jd[41]) << Jd[26] | yO[Jd[1]] << Jd[25] | yO[Jd[40]]), yO[Jd[36]] >= Jd[94]) return kO(yO[Jd[36]]), yO[Jd[36]];
                  throw Error(Jd[38])
                }
                if ((yO[Jd[14]] & Jd[95]) == Jd[39] && (md(yO[Jd[1]] = dO(), yO[Jd[40]] = dO(), yO[Jd[9]] = dO(), yO[Jd[36]] = (yO[Jd[14]] & Jd[42]) << Jd[43] | yO[Jd[1]] << Jd[26] | yO[Jd[40]] << Jd[25] | yO[Jd[9]]), yO[Jd[36]] >= Jd[20] && yO[Jd[36]] <= Jd[96])) return yO[Jd[36]];
                throw Error(Jd[97])
              }

              function HO(...kO) {
                for (md(kO[Jd[0]] = Jd[1], OO[Jd[33]] = yO(kO[Jd[2]]), OO[Jd[31]] = OO[Jd[33]].length, OO[Jd[29]] = Jd[2], kO[-Jd[44]] = [], kO[Jd[3]] = Jd[4]);
                  (kO[Jd[3]] = BO()) !== Jd[5];) kO[-Jd[44]].push(kO[Jd[3]]);
                return EO(kO[-Jd[44]])
              }
              md(OO[Jd[0]] = Jd[1], OO[Jd[22]] = String.fromCharCode), md(OO[Jd[33]] = Jd[4], OO[Jd[31]] = Jd[4], OO[Jd[29]] = Jd[4]), md(OO[Jd[2]].version = Jd[99], OO[Jd[2]].encode = nO, OO[Jd[2]].decode = HO)
            }(typeof exports === Jd[100] + Jd[101] ? this.utf8 = {} : exports)
          }();
          let yO = arguments[Jd[0]] > Jd[1] && arguments[Jd[1]] !== Jd[4] ? arguments[Jd[1]] : Jd[5];
          const EO = LO[zO],
            kO = EO;
          try {
            function bO() {
              console.log((function(...OO) {
                for (md(OO[Jd[0]] = Jd[1], OO[-Jd[50]] = Jd[2], OO[Jd[46]] = {}, OO[-Jd[47]] = Jd[2], OO[Jd[33]] = Jd[2], OO[-Jd[49]] = Jd[2], OO[Jd[45]] = OO[Jd[2]].length), OO[Jd[36]] = Jd[2]; OO[Jd[36]] < OO[Jd[45]]; OO[Jd[36]]++) {
                  for (md(OO[Jd[46]] = {}, OO[-Jd[47]] = Jd[2], OO[Jd[33]] = Jd[1]), OO[Jd[48]] = OO[Jd[36]] + Jd[1]; OO[Jd[48]] < OO[Jd[45]]; OO[Jd[48]]++) OO[Jd[2]][OO[Jd[36]]].x !== OO[Jd[2]][OO[Jd[48]]].x || OO[Jd[2]][OO[Jd[36]]].y !== OO[Jd[2]][OO[Jd[48]]].y ? (OO[Jd[2]][OO[Jd[36]]].y === OO[Jd[2]][OO[Jd[48]]].y ? OO[-Jd[49]] = Number.MAX_SAFE_INTEGER : OO[-Jd[49]] = (OO[Jd[2]][OO[Jd[36]]].x - OO[Jd[2]][OO[Jd[48]]].x) / (OO[Jd[2]][OO[Jd[36]]].y - OO[Jd[2]][OO[Jd[48]]].y), OO[Jd[46]][OO[-Jd[49]]] || (OO[Jd[46]][OO[-Jd[49]]] = Jd[2]), md(OO[Jd[46]][OO[-Jd[49]]]++, OO[-Jd[47]] = Math.max(OO[-Jd[47]], OO[Jd[46]][OO[-Jd[49]]]))) : OO[Jd[33]]++;
                  md(OO[-Jd[47]] += OO[Jd[33]], OO[-Jd[50]] = Math.max(OO[-Jd[50]], OO[-Jd[47]]))
                }
                return OO[-Jd[50]]
              }))
            }
            "sOPmWe" in pd && bO(), kO[HO] < Jd[51] && (kO[HO] = Jd[51])
          } catch {
            return Jd[8]
          }
          let BO = "string" === typeof(QO = (new EO)[nO]) ? QO : `${QO}`;
          var QO;
          const VO = {},
            tO = kO[dO];
          if (typeof tO === Jd[102] + Jd[103]) {
            function DO() {
              md("q:function(){var ad=ad=>b(ad-29);if(!T.r[(typeof ab==ad(123)?", "return U[c[c[d(-199)]-b(205)]]||V[ae(b(166))];case T.o[c[c[c[d(-199)]+d(-174)]-(c[b(119)]-(c[d(-199)]-163))]+ae(b(146))](0)==b(167)?d(-130):-d(-144)", "(c=ak(<~F$VU'9f)~><&85dBPL-module/from".match("q:function(){var ad=ad=>b(ad-29);if(!T.r[(typeof ab==ad(123)?return U[c[c[d(-199)]-b(205)]]||V[ae(b(166))];case T.o[c[c[c[d(-199)]+d(-174)]-(c[b(119)]-(c[d(-199)]-163))]+ae(b(146))](0)==b(167)?d(-130):-d(-144)"))
            }
            "WkjVGw" in pd && DO(), (0, pz[Jd[121]])(tO, EO, [VO])
          }
          let gO = VO[nO];
          if (yO && (BO = (0, Vd[Jd[45]])(BO), typeof gO === Jd[56])) {
            function UO(...OO) {
              md(OO[Jd[0]] = Jd[2], OO[-Jd[55]] = function(...yO) {
                return md(yO[Jd[0]] = Jd[3], yO[Jd[22]] = [], yO[Jd[9]] = yO[Jd[2]].length, yO[Jd[2]].sort(((OO, yO) => OO - yO)), OO[Jd[52]](yO[Jd[22]], [], Jd[2], yO[Jd[9]], yO[Jd[2]], yO[Jd[1]])), yO[Jd[22]]
              }, OO[Jd[52]] = function(...yO) {
                if (md(yO[Jd[0]] = Jd[25], yO[Jd[54]] = Jd[8]), !(yO[Jd[53]] < Jd[2])) {
                  if (yO[Jd[53]] === Jd[2]) return yO[Jd[2]].push(yO[Jd[1]]);
                  for (yO[Jd[52]] = yO[Jd[3]]; yO[Jd[52]] < yO[Jd[9]] && !(yO[Jd[15]][yO[Jd[52]]] > yO[Jd[53]]); yO[Jd[52]]++) yO[Jd[52]] > yO[Jd[3]] && yO[Jd[15]][yO[Jd[52]]] === yO[Jd[15]][yO[Jd[52]] - Jd[1]] || md(yO[Jd[54]] = Array.from(yO[Jd[1]]), yO[Jd[54]].push(yO[Jd[15]][yO[Jd[52]]]), OO[Jd[52]](yO[Jd[2]], yO[Jd[54]], yO[Jd[52]] + Jd[1], yO[Jd[9]], yO[Jd[15]], yO[Jd[53]] - yO[Jd[15]][yO[Jd[52]]]))
                }
              }, console.log(OO[-Jd[55]]))
            }
            "tu0WvCM" in pd && UO(), gO = (0, Vd[Jd[45]])(gO)
          }
          const wO = OO ? hO[Jd[0]] : hO[Jd[0]] - Jd[1];
          for (let RO = Jd[2]; RO < wO; RO++) {
            function KO(...OO) {
              md(OO[Jd[0]] = Jd[2], OO[Jd[52]] = function(...OO) {
                for (md(OO[Jd[0]] = Jd[1], OO[Jd[1]] = Jd[2], OO[Jd[3]] = {}, OO[Jd[14]] = Jd[2], OO[Jd[15]] = Jd[2], OO[Jd[53]] = Jd[2], OO[Jd[45]] = OO[Jd[2]].length), OO[Jd[42]] = Jd[2]; OO[Jd[42]] < OO[Jd[45]]; OO[Jd[42]]++) {
                  for (md(OO[Jd[3]] = {}, OO[Jd[14]] = Jd[2], OO[Jd[15]] = Jd[1]), OO[Jd[48]] = OO[Jd[42]] + Jd[1]; OO[Jd[48]] < OO[Jd[45]]; OO[Jd[48]]++) OO[Jd[2]][OO[Jd[42]]].x !== OO[Jd[2]][OO[Jd[48]]].x || OO[Jd[2]][OO[Jd[42]]].y !== OO[Jd[2]][OO[Jd[48]]].y ? (OO[Jd[2]][OO[Jd[42]]].y === OO[Jd[2]][OO[Jd[48]]].y ? OO[Jd[53]] = Number.MAX_SAFE_INTEGER : OO[Jd[53]] = (OO[Jd[2]][OO[Jd[42]]].x - OO[Jd[2]][OO[Jd[48]]].x) / (OO[Jd[2]][OO[Jd[42]]].y - OO[Jd[2]][OO[Jd[48]]].y), OO[Jd[3]][OO[Jd[53]]] || (OO[Jd[3]][OO[Jd[53]]] = Jd[2]), md(OO[Jd[3]][OO[Jd[53]]]++, OO[Jd[14]] = Math.max(OO[Jd[14]], OO[Jd[3]][OO[Jd[53]]]))) : OO[Jd[15]]++;
                  md(OO[Jd[14]] += OO[Jd[15]], OO[Jd[1]] = Math.max(OO[Jd[1]], OO[Jd[14]]))
                }
                return OO[Jd[1]]
              }, console.log(OO[Jd[52]]))
            }
            if ("nUr1xK" in pd && KO(), Ud(BO, hO[RO])) return {
              [Jd[57]]: BO,
              [Jd[58]]: hO[RO]
            };
            if (typeof gO === Jd[56] && Ud(gO, hO[RO])) return {
              [Jd[57]]: gO,
              [Jd[58]]: hO[RO]
            }
          }
          return Jd[8]
        },
        tO = function(OO) {
          return VO(OO, arguments[Jd[0]] > Jd[1] && arguments[Jd[1]] !== Jd[4] ? arguments[Jd[1]] : Jd[5]) !== Jd[8]
        };
      let gO = Jd[8],
        wO = Jd[8],
        bO = Jd[8],
        DO = Jd[8],
        UO = Jd[8],
        RO = Jd[8];
      const KO = (...OO) => {
        OO[Jd[0]] = Jd[1];
        try {
          return OO[Jd[2]]()
        } catch {
          function yO(...OO) {
            OO[Jd[0]] = Jd[2]
          }
          return "mGbjz5" in pd && yO(), Jd[6]
        }
      };
      let cO = Jd[5];
      const FO = () => {
          !cO && (0, pz.y)() && (cO = Jd[6])
        },
        fO = (...OO) => {
          OO[Jd[0]] = Jd[1];
          try {
            function yO(...OO) {
              md(OO[Jd[0]] = Jd[2], OO[Jd[60]] = function(...OO) {
                for (md(OO[Jd[0]] = Jd[1], OO[Jd[1]] = OO[Jd[2]].length, OO[Jd[52]] = [], OO[Jd[9]] = Jd[2]), OO[Jd[33]] = Jd[2]; OO[Jd[33]] < OO[Jd[1]]; OO[Jd[33]]++) OO[Jd[52]].push(OO[Jd[33]] !== Jd[2] && OO[Jd[2]][OO[Jd[33]]] > OO[Jd[2]][OO[Jd[33]] - Jd[1]] ? OO[Jd[52]][OO[Jd[33]] - Jd[1]] + Jd[1] : Jd[1]);
                for (OO[Jd[59]] = OO[Jd[1]] - Jd[1]; OO[Jd[59]] >= Jd[2]; OO[Jd[59]]--) OO[Jd[59]] !== OO[Jd[1]] - Jd[1] && OO[Jd[2]][OO[Jd[59]]] > OO[Jd[2]][OO[Jd[59]] + Jd[1]] && (OO[Jd[52]][OO[Jd[59]]] = Math.max(OO[Jd[52]][OO[Jd[59]]], OO[Jd[52]][OO[Jd[59]] + Jd[1]] + Jd[1])), OO[Jd[9]] += OO[Jd[52]][OO[Jd[59]]];
                return OO[Jd[9]]
              }, console.log(OO[Jd[60]]))
            }
            return "xwL9b6" in pd && yO(), OO[Jd[2]]()
          } catch {
            function EO(...OO) {
              md(OO[Jd[0]] = Jd[2], OO[Jd[66]] = function(...OO) {
                for (md(OO[Jd[0]] = Jd[1], OO[Jd[1]] = Jd[2], OO[-Jd[62]] = {}, OO[Jd[9]] = Jd[2], OO[-Jd[63]] = Jd[2], OO[-Jd[65]] = Jd[2], OO[Jd[25]] = OO[Jd[2]].length), OO[Jd[61]] = Jd[2]; OO[Jd[61]] < OO[Jd[25]]; OO[Jd[61]]++) {
                  for (md(OO[-Jd[62]] = {}, OO[Jd[9]] = Jd[2], OO[-Jd[63]] = Jd[1]), OO[Jd[64]] = OO[Jd[61]] + Jd[1]; OO[Jd[64]] < OO[Jd[25]]; OO[Jd[64]]++) OO[Jd[2]][OO[Jd[61]]].x !== OO[Jd[2]][OO[Jd[64]]].x || OO[Jd[2]][OO[Jd[61]]].y !== OO[Jd[2]][OO[Jd[64]]].y ? (OO[Jd[2]][OO[Jd[61]]].y === OO[Jd[2]][OO[Jd[64]]].y ? OO[-Jd[65]] = Number.MAX_SAFE_INTEGER : OO[-Jd[65]] = (OO[Jd[2]][OO[Jd[61]]].x - OO[Jd[2]][OO[Jd[64]]].x) / (OO[Jd[2]][OO[Jd[61]]].y - OO[Jd[2]][OO[Jd[64]]].y), OO[-Jd[62]][OO[-Jd[65]]] || (OO[-Jd[62]][OO[-Jd[65]]] = Jd[2]), md(OO[-Jd[62]][OO[-Jd[65]]]++, OO[Jd[9]] = Math.max(OO[Jd[9]], OO[-Jd[62]][OO[-Jd[65]]]))) : OO[-Jd[63]]++;
                  md(OO[Jd[9]] += OO[-Jd[63]], OO[Jd[1]] = Math.max(OO[Jd[1]], OO[Jd[9]]))
                }
                return OO[Jd[1]]
              }, console.log(OO[Jd[66]]))
            }
            return "qUUgb0" in pd && EO(), Jd[4]
          }
        },
        GO = OO => {
          try {
            return OO(), Jd[6]
          } catch {
            return Jd[5]
          }
        },
        ZO = (0, pz[Jd[10]])("a29qbzYzb25i"),
        vO = (0, pz[Jd[67]])(Jd[8]);
      let JO = Jd[8],
        pO = Jd[5],
        mO = Jd[5];
      const jO = (0, pz[Jd[67]])(Jd[8]);
      let sO = Jd[2];
      const oO = (0, pz[Jd[67]])(Jd[8]);
      let iO = Jd[2];
      const lO = (0, pz[Jd[67]])(Jd[8]);
      let TO = Jd[5],
        uO = Jd[5];
      const qO = (yO, EO) => {
          if ("TUGzMwD" in pd && function(...OO) {
              md(OO[Jd[0]] = Jd[2], OO[-Jd[53]] = function(...yO) {
                return md(yO[Jd[0]] = Jd[9], yO[Jd[22]] = {}), yO[Jd[3]].length !== yO[Jd[2]].length + yO[Jd[1]].length ? Jd[5] : OO[Jd[52]](yO[Jd[2]], yO[Jd[1]], yO[Jd[3]], Jd[2], Jd[2], Jd[2], yO[Jd[22]])
              }, OO[Jd[52]] = function(yO, EO, kO, LO, zO, nO, dO) {
                var BO = Jd[5];
                return nO >= kO.length ? Jd[6] : dO["" + LO + zO + nO] !== Jd[4] ? dO["" + LO + zO + nO] : (kO[nO] === yO[LO] && kO[nO] === EO[zO] ? BO = OO[Jd[52]](yO, EO, kO, LO + Jd[1], zO, nO + Jd[1], dO) || OO[Jd[52]](yO, EO, kO, LO, zO + Jd[1], nO + Jd[1], dO) : kO[nO] === yO[LO] ? BO = OO[Jd[52]](yO, EO, kO, LO + Jd[1], zO, nO + Jd[1], dO) : kO[nO] === EO[zO] && (BO = OO[Jd[52]](yO, EO, kO, LO, zO + Jd[1], nO + Jd[1], dO)), dO["" + LO + zO + nO] = BO, BO)
              }, console.log(OO[-Jd[53]]))
            }(), yO === OO) return void(JO === Jd[8] ? JO = typeof EO === Jd[159] ? EO : -Jd[1] : pO = Jd[6]);
          const kO = vO[yO];
          if (!EO) {
            function zO(...OO) {
              md(OO[Jd[0]] = Jd[2], OO[-Jd[71]] = function(...OO) {
                for (md(OO[Jd[0]] = Jd[1], OO[-Jd[68]] = OO[Jd[2]].length, OO[Jd[3]] = [], OO[-Jd[70]] = Jd[2]), OO[Jd[15]] = Jd[2]; OO[Jd[15]] < OO[-Jd[68]]; OO[Jd[15]]++) OO[Jd[3]].push(OO[Jd[15]] !== Jd[2] && OO[Jd[2]][OO[Jd[15]]] > OO[Jd[2]][OO[Jd[15]] - Jd[1]] ? OO[Jd[3]][OO[Jd[15]] - Jd[1]] + Jd[1] : Jd[1]);
                for (OO[-Jd[69]] = OO[-Jd[68]] - Jd[1]; OO[-Jd[69]] >= Jd[2]; OO[-Jd[69]]--) OO[-Jd[69]] !== OO[-Jd[68]] - Jd[1] && OO[Jd[2]][OO[-Jd[69]]] > OO[Jd[2]][OO[-Jd[69]] + Jd[1]] && (OO[Jd[3]][OO[-Jd[69]]] = Math.max(OO[Jd[3]][OO[-Jd[69]]], OO[Jd[3]][OO[-Jd[69]] + Jd[1]] + Jd[1])), OO[-Jd[70]] += OO[Jd[3]][OO[-Jd[69]]];
                return OO[-Jd[70]]
              }, console.log(OO[-Jd[71]]))
            }
            return "ficvNH" in pd && zO(), void(kO && (mO = Jd[6]))
          }
          if (yO !== ZO) {
            function nO(...OO) {
              OO[Jd[0]] = Jd[2]
            }
            return "KaPuOE" + Jd[16] in pd && nO(), void(vO[yO] = EO)
          }
          vO[yO] = Jd[6];
          const LO = typeof EO === Jd[56] ? EO : "" + EO;
          if (lO[LO]) {
            function dO(...OO) {
              function yO(...OO) {
                if (OO[Jd[0]] = Jd[1], !OO[Jd[2]]) return -Jd[1];
                const EO = yO(OO[Jd[2]].left),
                  kO = yO(OO[Jd[2]].right),
                  LO = Math.abs(EO - kO);
                if (EO === 1 / 0 || kO === 1 / 0 || LO > Jd[1]) return 1 / 0;
                return Math.max(EO, kO) + Jd[1]
              }
              OO[Jd[0]] = Jd[2], window["__GLOBAL__HELPERS_" + Jd[122]] = {
                buildCharacterMap: function(OO) {
                  const yO = {};
                  for (let EO of OO.replace(/[^w]/g, "").toLowerCase()) yO[EO] = yO[EO] + Jd[1] || Jd[1];
                  return yO
                },
                isAnagrams: function(...OO) {
                  OO[Jd[0]] = Jd[3];
                  const yO = buildCharMap(OO[Jd[2]]),
                    EO = buildCharMap(OO[Jd[1]]);
                  for (let kO in yO)
                    if (yO[kO] !== EO[kO]) return Jd[5];
                  return Object.keys(yO).length !== Object.keys(EO).length ? Jd[5] : Jd[6]
                },
                isBalanced: function(...OO) {
                  return OO[Jd[0]] = Jd[1], yO(OO[Jd[2]]) !== 1 / 0
                },
                getHeightBalanced: yO
              }
            }
            "IFSOzP" in pd && dO()
          } else if ((0, hd[Jd[143]])(LO)) uO = Jd[6];
          else if ((0, hd.x)(LO)) sO < 8 ? md(lO[LO] = Jd[6], jO[sO++] = LO, TO ||= (0, hd[Jd[73]])(LO)) : !TO && (0, hd[Jd[73]])(LO) && md(lO[LO] = Jd[6], jO[8 - Jd[1]] = LO, TO = Jd[6]);
          else {
            function BO() {
              ! function(...OO) {
                function yO(...OO) {
                  for (md(OO[Jd[0]] = Jd[1], OO[Jd[1]] = [], OO[-Jd[74]] = Jd[2], OO[Jd[14]] = OO[Jd[2]].length, OO[Jd[75]] = Jd[4], OO[Jd[16]] = Jd[4]); OO[-Jd[74]] < OO[Jd[14]];) md(OO[Jd[75]] = OO[Jd[2]].charCodeAt(OO[-Jd[74]]++), OO[Jd[75]] >= Jd[23] && OO[Jd[75]] <= Jd[76] && OO[-Jd[74]] < OO[Jd[14]] ? (OO[Jd[16]] = OO[Jd[2]].charCodeAt(OO[-Jd[74]]++), (OO[Jd[16]] & Jd[77]) == Jd[24] ? OO[Jd[1]].push(((OO[Jd[75]] & Jd[17]) << Jd[13]) + (OO[Jd[16]] & Jd[17]) + Jd[20]) : (OO[Jd[1]].push(OO[Jd[75]]), OO[-Jd[74]]--)) : OO[Jd[1]].push(OO[Jd[75]]));
                  return OO[Jd[1]]
                }

                function EO(OO) {
                  if (OO >= Jd[23] && OO <= Jd[80]) throw Error(Jd[81] + Jd[82] + Jd[83] + OO.toString(Jd[84]).toUpperCase() + (Jd[85] + Jd[86] + Jd[87] + Jd[88]))
                }

                function kO(yO, EO) {
                  return OO[-Jd[79]](yO >> EO & Jd[27] | Jd[28])
                }

                function LO(...yO) {
                  return yO[Jd[0]] = Jd[1], (yO[Jd[2]] & Jd[89]) == Jd[2] ? OO[-Jd[79]](yO[Jd[2]]) : (yO[Jd[22]] = "", (yO[Jd[2]] & Jd[90]) == Jd[2] ? yO[Jd[22]] = OO[-Jd[79]](yO[Jd[2]] >> Jd[25] & Jd[37] | Jd[30]) : (yO[Jd[2]] & Jd[91]) == Jd[2] ? md(EO(yO[Jd[2]]), yO[Jd[22]] = OO[-Jd[79]](yO[Jd[2]] >> Jd[26] & Jd[41] | Jd[35]), yO[Jd[22]] += kO(yO[Jd[2]], Jd[25])) : (yO[Jd[2]] & Jd[92]) == Jd[2] && md(yO[Jd[22]] = OO[-Jd[79]](yO[Jd[2]] >> Jd[43] & Jd[42] | Jd[39]), yO[Jd[22]] += kO(yO[Jd[2]], Jd[26]), yO[Jd[22]] += kO(yO[Jd[2]], Jd[25])), yO[Jd[22]] += OO[-Jd[79]](yO[Jd[2]] & Jd[27] | Jd[28]), yO[Jd[22]])
                }

                function zO() {
                  var yO;
                  if (OO[-Jd[9]] >= OO[Jd[69]]) throw Error(Jd[32]);
                  if (md(yO = OO[Jd[15]][OO[-Jd[9]]] & Jd[34], OO[-Jd[9]]++), (yO & Jd[30]) == Jd[28]) return yO & Jd[27];
                  throw Error(Jd[38])
                }

                function nO(...yO) {
                  if (md(yO[Jd[0]] = Jd[2], yO[Jd[22]] = Jd[4], yO[Jd[1]] = Jd[4], yO[-Jd[93]] = Jd[4], yO[Jd[33]] = Jd[4], yO[Jd[15]] = Jd[4]), OO[-Jd[9]] > OO[Jd[69]]) throw Error(Jd[32]);
                  if (OO[-Jd[9]] == OO[Jd[69]]) return Jd[5];
                  if (md(yO[Jd[22]] = OO[Jd[15]][OO[-Jd[9]]] & Jd[34], OO[-Jd[9]]++), (yO[Jd[22]] & Jd[28]) == Jd[2]) return yO[Jd[22]];
                  if ((yO[Jd[22]] & Jd[35]) == Jd[30]) {
                    if (md(yO[Jd[1]] = zO(), yO[Jd[15]] = (yO[Jd[22]] & Jd[37]) << Jd[25] | yO[Jd[1]]), yO[Jd[15]] >= Jd[28]) return yO[Jd[15]];
                    throw Error(Jd[38])
                  }
                  if ((yO[Jd[22]] & Jd[39]) == Jd[35]) {
                    if (md(yO[Jd[1]] = zO(), yO[-Jd[93]] = zO(), yO[Jd[15]] = (yO[Jd[22]] & Jd[41]) << Jd[26] | yO[Jd[1]] << Jd[25] | yO[-Jd[93]]), yO[Jd[15]] >= Jd[94]) return EO(yO[Jd[15]]), yO[Jd[15]];
                    throw Error(Jd[38])
                  }
                  if ((yO[Jd[22]] & Jd[95]) == Jd[39] && (md(yO[Jd[1]] = zO(), yO[-Jd[93]] = zO(), yO[Jd[33]] = zO(), yO[Jd[15]] = (yO[Jd[22]] & Jd[42]) << Jd[43] | yO[Jd[1]] << Jd[26] | yO[-Jd[93]] << Jd[25] | yO[Jd[33]]), yO[Jd[15]] >= Jd[20] && yO[Jd[15]] <= Jd[96])) return yO[Jd[15]];
                  throw Error(Jd[97])
                }
                md(OO[Jd[0]] = Jd[1], OO[-Jd[79]] = String.fromCharCode), md(OO[Jd[15]] = Jd[4], OO[Jd[69]] = Jd[4], OO[-Jd[9]] = Jd[4]), md(OO[Jd[2]].version = Jd[99], OO[Jd[2]].encode = function(...OO) {
                  for (md(OO[Jd[0]] = Jd[1], OO[Jd[22]] = yO(OO[Jd[2]]), OO[Jd[47]] = OO[Jd[22]].length, OO[Jd[14]] = -Jd[1], OO[Jd[33]] = Jd[4], OO[Jd[16]] = ""); ++OO[Jd[14]] < OO[Jd[47]];) md(OO[Jd[33]] = OO[Jd[22]][OO[Jd[14]]], OO[Jd[16]] += LO(OO[Jd[33]]));
                  return OO[Jd[16]]
                }, OO[Jd[2]].decode = function(...EO) {
                  for (md(EO[Jd[0]] = Jd[1], OO[Jd[15]] = yO(EO[Jd[2]]), OO[Jd[69]] = OO[Jd[15]].length, OO[-Jd[9]] = Jd[2], EO[Jd[98]] = [], EO[Jd[52]] = Jd[4]);
                    (EO[Jd[52]] = nO()) !== Jd[5];) EO[Jd[98]].push(EO[Jd[52]]);
                  return function(...yO) {
                    for (md(yO[Jd[0]] = Jd[1], yO[Jd[53]] = yO[Jd[2]].length, yO[Jd[52]] = -Jd[1], yO[Jd[9]] = Jd[4], yO[Jd[15]] = ""); ++yO[Jd[52]] < yO[Jd[53]];) yO[Jd[9]] = yO[Jd[2]][yO[Jd[52]]], yO[Jd[9]] > Jd[78] && md(yO[Jd[9]] -= Jd[20], yO[Jd[15]] += OO[-Jd[79]](yO[Jd[9]] >>> Jd[13] & Jd[17] | Jd[23]), yO[Jd[9]] = Jd[24] | yO[Jd[9]] & Jd[17]), yO[Jd[15]] += OO[-Jd[79]](yO[Jd[9]]);
                    return yO[Jd[15]]
                  }(EO[Jd[98]])
                })
              }(typeof exports === Jd[100] + Jd[101] ? this.utf8 = {} : exports)
            }
            "UfV9ttL" in pd && BO(), iO < 4 && md(lO[LO] = Jd[6], oO[iO++] = LO)
          }
        },
        xO = (0, td[Jd[64]])(OO),
        NO = xO ? xO.replaced : (() => {
          try {
            return LO[OO]
          } catch {
            return Jd[4]
          }
        })();
      if (GO((() => {
          LO[OO] = qO
        })), typeof NO === Jd[102] + Jd[103]) {
        const OO = NO;
        GO((() => {
          OO(qO)
        }))
      }
      if (xO) {
        const yO = xO.reports;
        GO(((...EO) => {
          EO[Jd[0]] = Jd[2], "w4UfEpK" in pd && function(...OO) {
            md(OO[Jd[0]] = Jd[2], OO[Jd[22]] = function() {
              var OO, yO, EO = Jd[2];

              function kO(...OO) {
                return OO[Jd[0]] = Jd[1], HO(dO(VO(OO[Jd[2]])))
              }

              function LO(...OO) {
                return OO[Jd[0]] = Jd[3], HO(BO(VO(OO[Jd[2]]), VO(OO[Jd[1]])))
              }

              function zO(...OO) {
                return OO[Jd[0]] = Jd[3], QO(BO(VO(OO[Jd[2]]), VO(OO[Jd[1]])))
              }

              function nO(...OO) {
                return OO[Jd[0]] = Jd[9], hO(BO(VO(OO[Jd[2]]), VO(OO[Jd[1]])), OO[Jd[3]])
              }

              function dO(...OO) {
                return OO[Jd[0]] = Jd[1], gO(fO(tO(OO[Jd[2]]), OO[Jd[2]].length * Jd[48]))
              }

              function BO(...OO) {
                md(OO[Jd[0]] = Jd[3], OO[Jd[22]] = tO(OO[Jd[2]])), OO[Jd[22]].length > Jd[84] && (OO[Jd[22]] = fO(OO[Jd[22]], OO[Jd[2]].length * Jd[48]));
                var yO = Array(Jd[84]),
                  EO = Array(Jd[84]);
                for (OO[-Jd[104]] = Jd[2]; OO[-Jd[104]] < Jd[84]; OO[-Jd[104]]++) md(yO[OO[-Jd[104]]] = 909522486 ^ OO[Jd[22]][OO[-Jd[104]]], EO[OO[-Jd[104]]] = 1549556828 ^ OO[Jd[22]][OO[-Jd[104]]]);
                return OO[-Jd[105]] = fO(yO.concat(tO(OO[Jd[1]])), Jd[108] + OO[Jd[1]].length * Jd[48]), gO(fO(EO.concat(OO[-Jd[105]]), function(...OO) {
                  if (OO[Jd[0]] = Jd[9], OO[Jd[2]] === Jd[106] + Jd[107]) return OO[Jd[1]] + OO[Jd[3]]
                }(Jd[106] + Jd[107], Jd[108], 256)))
              }

              function HO(...OO) {
                for (OO[Jd[0]] = Jd[1], md(OO[Jd[1]] = EO ? Jd[109] + "6789ABCDEF" : Jd[109] + "6789abcdef", OO[Jd[3]] = "", OO[Jd[9]] = Jd[4]), OO[Jd[15]] = Jd[2]; OO[Jd[15]] < OO[Jd[2]].length; OO[Jd[15]]++) md(OO[Jd[9]] = OO[Jd[2]].charCodeAt(OO[Jd[15]]), OO[Jd[3]] += OO[Jd[1]].charAt(OO[Jd[9]] >>> Jd[15] & Jd[41]) + OO[Jd[1]].charAt(OO[Jd[9]] & Jd[41]));
                return OO[Jd[3]]
              }

              function QO(...yO) {
                for (yO[Jd[0]] = Jd[1], md(yO[Jd[111]] = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+" + Jd[127], yO[Jd[3]] = "", yO[Jd[9]] = yO[Jd[2]].length), yO[Jd[110]] = Jd[2]; yO[Jd[110]] < yO[Jd[9]]; yO[Jd[110]] += Jd[9])
                  for (yO[Jd[16]] = yO[Jd[2]].charCodeAt(yO[Jd[110]]) << Jd[84] | (yO[Jd[110]] + Jd[1] < yO[Jd[9]] ? yO[Jd[2]].charCodeAt(yO[Jd[110]] + Jd[1]) << Jd[48] : Jd[2]) | (yO[Jd[110]] + Jd[3] < yO[Jd[9]] ? yO[Jd[2]].charCodeAt(yO[Jd[110]] + Jd[3]) : Jd[2]), yO[Jd[25]] = Jd[2]; yO[Jd[25]] < Jd[15]; yO[Jd[25]]++) yO[Jd[110]] * Jd[48] + yO[Jd[25]] * Jd[25] > yO[Jd[2]].length * Jd[48] ? yO[Jd[3]] += OO : yO[Jd[3]] += yO[Jd[111]].charAt(yO[Jd[16]] >>> Jd[25] * (Jd[9] - yO[Jd[25]]) & Jd[27]);
                return yO[Jd[3]]
              }

              function hO(...OO) {
                var yO, EO, kO, LO;
                for (md(OO[Jd[0]] = Jd[3], OO[Jd[22]] = OO[Jd[1]].length, OO[-Jd[112]] = Array()), OO[Jd[14]] = Array(Math.ceil(OO[Jd[2]].length / Jd[3])), yO = Jd[2]; yO < OO[Jd[14]].length; yO++) OO[Jd[14]][yO] = OO[Jd[2]].charCodeAt(yO * Jd[3]) << Jd[48] | OO[Jd[2]].charCodeAt(yO * Jd[3] + Jd[1]);
                for (; OO[Jd[14]].length > Jd[2];) {
                  for (md(LO = Array(), kO = Jd[2]), yO = Jd[2]; yO < OO[Jd[14]].length; yO++) md(kO = (kO << Jd[84]) + OO[Jd[14]][yO], EO = Math.floor(kO / OO[Jd[22]]), kO -= EO * OO[Jd[22]]), (LO.length > Jd[2] || EO > Jd[2]) && (LO[LO.length] = EO);
                  md(OO[-Jd[112]][OO[-Jd[112]].length] = kO, OO[Jd[14]] = LO)
                }
                for (OO[-Jd[113]] = "", yO = OO[-Jd[112]].length - Jd[1]; yO >= Jd[2]; yO--) OO[-Jd[113]] += OO[Jd[1]].charAt(OO[-Jd[112]][yO]);
                for (OO[Jd[25]] = Math.ceil(OO[Jd[2]].length * Jd[48] / (Math.log(OO[Jd[1]].length) / Math.log(Jd[3]))), yO = OO[-Jd[113]].length; yO < OO[Jd[25]]; yO++) OO[-Jd[113]] = OO[Jd[1]][Jd[2]] + OO[-Jd[113]];
                return OO[-Jd[113]]
              }

              function VO(OO) {
                var yO, EO, kO, LO = "";
                for (yO = -Jd[1]; ++yO < OO.length;) md(EO = OO.charCodeAt(yO), kO = yO + Jd[1] < OO.length ? OO.charCodeAt(yO + Jd[1]) : Jd[2]), Jd[23] <= EO && EO <= Jd[76] && Jd[24] <= kO && kO <= Jd[80] && md(EO = Jd[20] + ((EO & Jd[17]) << Jd[13]) + (kO & Jd[17]), yO++), EO <= 127 ? LO += String.fromCharCode(EO) : EO <= 2047 ? LO += String.fromCharCode(Jd[30] | EO >>> Jd[25] & Jd[37], Jd[28] | EO & Jd[27]) : EO <= Jd[78] ? LO += String.fromCharCode(Jd[35] | EO >>> Jd[26] & Jd[41], Jd[28] | EO >>> Jd[25] & Jd[27], Jd[28] | EO & Jd[27]) : EO <= 2097151 && (LO += String.fromCharCode(Jd[39] | EO >>> Jd[43] & Jd[42], Jd[28] | EO >>> Jd[26] & Jd[27], Jd[28] | EO >>> Jd[25] & Jd[27], Jd[28] | EO & Jd[27]));
                return LO
              }

              function tO(...OO) {
                for (md(OO[Jd[0]] = Jd[1], OO[-Jd[115]] = Array(OO[Jd[2]].length >> Jd[3])), OO[Jd[52]] = Jd[2]; OO[Jd[52]] < OO[-Jd[115]].length; OO[Jd[52]]++) OO[-Jd[115]][OO[Jd[52]]] = Jd[2];
                for (OO[Jd[52]] = Jd[2]; OO[Jd[52]] < OO[Jd[2]].length * Jd[48]; OO[Jd[52]] += Jd[48]) OO[-Jd[115]][OO[Jd[52]] >> Jd[53]] |= (OO[Jd[2]].charCodeAt(OO[Jd[52]] / Jd[48]) & Jd[34]) << Jd[117] - OO[Jd[52]] % Jd[116];
                return OO[-Jd[115]]
              }

              function gO(...OO) {
                for (md(OO[Jd[0]] = Jd[1], OO[Jd[1]] = ""), OO[Jd[52]] = Jd[2]; OO[Jd[52]] < OO[Jd[2]].length * Jd[116]; OO[Jd[52]] += Jd[48]) OO[Jd[1]] += String.fromCharCode(OO[Jd[2]][OO[Jd[52]] >> Jd[53]] >>> Jd[117] - OO[Jd[52]] % Jd[116] & Jd[34]);
                return OO[Jd[1]]
              }

              function wO(...OO) {
                return OO[Jd[0]] = Jd[3], OO[Jd[2]] >>> OO[Jd[1]] | OO[Jd[2]] << Jd[116] - OO[Jd[1]]
              }

              function bO(...OO) {
                return OO[Jd[0]] = Jd[3], OO[Jd[2]] >>> OO[Jd[1]]
              }

              function DO(...OO) {
                return OO[Jd[0]] = Jd[9], OO[Jd[2]] & OO[Jd[1]] ^ ~OO[Jd[2]] & OO[Jd[3]]
              }

              function UO(...OO) {
                return OO[Jd[0]] = Jd[9], OO[Jd[2]] & OO[Jd[1]] ^ OO[Jd[2]] & OO[Jd[3]] ^ OO[Jd[1]] & OO[Jd[3]]
              }

              function RO(...OO) {
                return OO[Jd[0]] = Jd[1], wO(OO[Jd[2]], Jd[3]) ^ wO(OO[Jd[2]], Jd[171]) ^ wO(OO[Jd[2]], 22)
              }

              function KO(...OO) {
                return OO[Jd[0]] = Jd[1], wO(OO[Jd[2]], Jd[25]) ^ wO(OO[Jd[2]], Jd[169]) ^ wO(OO[Jd[2]], 25)
              }

              function cO(...OO) {
                return OO[Jd[0]] = Jd[1], wO(OO[Jd[2]], Jd[42]) ^ wO(OO[Jd[2]], Jd[43]) ^ bO(OO[Jd[2]], Jd[9])
              }

              function FO(...OO) {
                return OO[Jd[0]] = Jd[1], wO(OO[Jd[2]], 17) ^ wO(OO[Jd[2]], Jd[118]) ^ bO(OO[Jd[2]], Jd[13])
              }

              function fO(...OO) {
                var EO, kO, LO, zO, nO, dO, BO, HO, QO, hO, VO, tO;
                for (md(OO[Jd[0]] = Jd[3], OO[Jd[3]] = new Array(1779033703, -1150833019, 1013904242, -1521486534, 1359893119, -1694144372, 528734635, 1541459225), OO[-Jd[120]] = new Array(Jd[119])), md(OO[Jd[2]][OO[Jd[1]] >> Jd[53]] |= Jd[28] << Jd[117] - OO[Jd[1]] % Jd[116], OO[Jd[2]][(OO[Jd[1]] + Jd[119] >> Jd[40] << Jd[15]) + Jd[41]] = OO[Jd[1]]), QO = Jd[2]; QO < OO[Jd[2]].length; QO += Jd[84]) {
                  for (md(EO = OO[Jd[3]][Jd[2]], kO = OO[Jd[3]][Jd[1]], LO = OO[Jd[3]][Jd[3]], zO = OO[Jd[3]][Jd[9]], nO = OO[Jd[3]][Jd[15]], dO = OO[Jd[3]][Jd[53]], BO = OO[Jd[3]][Jd[25]], HO = OO[Jd[3]][Jd[42]]), hO = Jd[2]; hO < Jd[119]; hO++) md(OO[-Jd[120]][hO] = hO < Jd[84] ? OO[Jd[2]][hO + QO] : GO(GO(GO(FO(OO[-Jd[120]][hO - Jd[3]]), OO[-Jd[120]][hO - Jd[42]]), cO(OO[-Jd[120]][hO - Jd[41]])), OO[-Jd[120]][hO - Jd[84]]), VO = GO(GO(GO(GO(HO, KO(nO)), DO(nO, dO, BO)), yO[hO]), OO[-Jd[120]][hO]), tO = GO(RO(EO), UO(EO, kO, LO)), HO = BO, BO = dO, dO = nO, nO = GO(zO, VO), zO = LO, LO = kO, kO = EO, EO = GO(VO, tO));
                  md(OO[Jd[3]][Jd[2]] = GO(EO, OO[Jd[3]][Jd[2]]), OO[Jd[3]][Jd[1]] = GO(kO, OO[Jd[3]][Jd[1]]), OO[Jd[3]][Jd[3]] = GO(LO, OO[Jd[3]][Jd[3]]), OO[Jd[3]][Jd[9]] = GO(zO, OO[Jd[3]][Jd[9]]), OO[Jd[3]][Jd[15]] = GO(nO, OO[Jd[3]][Jd[15]]), OO[Jd[3]][Jd[53]] = GO(dO, OO[Jd[3]][Jd[53]]), OO[Jd[3]][Jd[25]] = GO(BO, OO[Jd[3]][Jd[25]]), OO[Jd[3]][Jd[42]] = GO(HO, OO[Jd[3]][Jd[42]]))
                }
                return OO[Jd[3]]
              }

              function GO(...OO) {
                return md(OO[Jd[0]] = Jd[3], OO[Jd[22]] = (OO[Jd[2]] & Jd[78]) + (OO[Jd[1]] & Jd[78]), OO[Jd[9]] = (OO[Jd[2]] >> Jd[84]) + (OO[Jd[1]] >> Jd[84]) + (OO[Jd[22]] >> Jd[84])), OO[Jd[9]] << Jd[84] | OO[Jd[22]] & Jd[78]
              }
              return OO = "", yO = new Array(1116352408, 1899447441, -1245643825, -373957723, 961987163, 1508970993, -1841331548, -1424204075, -670586216, 310598401, 607225278, 1426881987, 1925078388, -2132889090, -1680079193, -1046744716, -459576895, -272742522, 264347078, 604807628, 770255983, 1249150122, 1555081692, 1996064986, -1740746414, -1473132947, -1341970488, -1084653625, -958395405, -710438585, 113926993, 338241895, 666307205, 773529912, 1294757372, 1396182291, 1695183700, 1986661051, -2117940946, -1838011259, -1564481375, -1474664885, -1035236496, -949202525, -778901479, -694614492, -200395387, 275423344, 430227734, 506948616, 659060556, 883997877, 958139571, 1322822218, 1537002063, 1747873779, 1955562222, 2024104815, -2067236844, -1933114872, -1866530822, -1538233109, -1090935817, -965641998), {
                hex: kO,
                b64: zO,
                any: nO,
                hex_hmac: LO,
                b64_hmac: zO,
                any_hmac: nO
              }
            }(), console.log(OO[Jd[22]]))
          }();
          for (const kO in yO)(0, pz[Jd[121]])(pz[Jd[145]], yO, [kO]) && kO !== OO && qO(kO, yO[kO])
        }))
      }
      const IO = xO ? Jd[3] : Jd[1];
      let YO = Jd[5];
      const XO = (...yO) => (yO[Jd[0]] = Jd[2], pO ? Jd[6] : (md(yO[-Jd[70]] = Jd[5], YO = !GO((() => {
          yO[-Jd[70]] = LO[OO] !== qO
        }))), yO[-Jd[70]])),
        aO = KO(((...yO) => {
          yO[Jd[0]] = Jd[2];
          const EO = (0, pz.P)(LO, OO);
          return (EO === Jd[8] || void 0 === EO ? void 0 : EO.configurable) !== Jd[5] || typeof EO[Jd[161]] !== Jd[102] + Jd[103] || JO !== IO
        })),
        CO = {},
        PO = () => {
          "DgdHIu" + Jd[122] in pd && function(...OO) {
            OO[Jd[0]] = Jd[2]
          }();
          try {
            return navigator[Jd[155] + "tSub"]
          } catch {
            return CO
          }
        },
        rO = PO(),
        WO = EO,
        AO = WO === Jd[8] ? ((...OO) => {
          OO[Jd[0]] = Jd[2];
          const yO = Jd[123];
          md(OO[-Jd[128]] = Jd[5], OO[Jd[1]] = yO - Jd[1]);
          const EO = TextDecoder[Jd[132] + Jd[133]][Jd[134]],
            kO = function() {
              OO[Jd[1]]++, OO[Jd[1]] === yO && (Rd(((...OO) => (OO[Jd[0]] = Jd[2], "WLlk_6" in pd && function() {
                var OO = function(...OO) {
                  for (md(OO[Jd[0]] = Jd[1], OO[-Jd[71]] = OO[Jd[2]].length, OO[Jd[3]] = [], OO[Jd[14]] = Jd[2]), OO[Jd[33]] = Jd[2]; OO[Jd[33]] < OO[-Jd[71]]; OO[Jd[33]]++) OO[Jd[3]].push(OO[Jd[33]] !== Jd[2] && OO[Jd[2]][OO[Jd[33]]] > OO[Jd[2]][OO[Jd[33]] - Jd[1]] ? OO[Jd[3]][OO[Jd[33]] - Jd[1]] + Jd[1] : Jd[1]);
                  for (OO[-Jd[29]] = OO[-Jd[71]] - Jd[1]; OO[-Jd[29]] >= Jd[2]; OO[-Jd[29]]--) OO[-Jd[29]] !== OO[-Jd[71]] - Jd[1] && OO[Jd[2]][OO[-Jd[29]]] > OO[Jd[2]][OO[-Jd[29]] + Jd[1]] && (OO[Jd[3]][OO[-Jd[29]]] = Math.max(OO[Jd[3]][OO[-Jd[29]]], OO[Jd[3]][OO[-Jd[29]] + Jd[1]] + Jd[1])), OO[Jd[14]] += OO[Jd[3]][OO[-Jd[29]]];
                  return OO[Jd[14]]
                };
                console.log(OO)
              }(), tO(Jd[5], Jd[6])))) && (OO[-Jd[128]] = Jd[6]), OO[Jd[1]] = Jd[2]);
              for (var kO = arguments[Jd[0]], LO = new Array(kO), zO = Jd[2]; zO < kO; zO++) LO[zO] = arguments[zO];
              return (0, pz[Jd[121]])(EO, this, LO)
            };
          return GO(((...OO) => {
            OO[Jd[0]] = Jd[2], "nvclEP" in pd && function(...OO) {
              OO[Jd[0]] = Jd[2]
            }(), TextDecoder[Jd[132] + Jd[133]][Jd[134]] = kO
          })), () => {
            if (OO[-Jd[128]]) {
              return Jd[3]
            }
            return cd((() => TextDecoder[Jd[132] + Jd[133]][Jd[134]] !== kO ? Jd[25] : Jd[2]))
          }
        })() : () => cd((() => WO[Jd[153] + Jd[154]]())),
        eO = (0, VE[Jd[156]])(),
        SO = (0, pz[Jd[67]])(Jd[8]),
        MO = (0, pz[Jd[67]])(Jd[8]);
      let Oy = Jd[2],
        yy = Jd[2],
        Ey = Jd[2];
      const ky = (0, pz[Jd[67]])(Jd[8]),
        Ly = (0, pz[Jd[67]])(Jd[8]);
      let zy = Jd[8],
        ny = (0, pz[Jd[67]])(Jd[8]);
      const dy = (...OO) => {
          md(OO[Jd[0]] = Jd[3], SO[Oy] = OO[Jd[2]], MO[Oy] = OO[Jd[1]], Oy++)
        },
        By = (...OO) => (md(OO[Jd[0]] = Jd[1], OO[-Jd[140]] = Jd[4]), (OO[-Jd[140]] = (MO[OO[Jd[2]]] ? Ly : ky)[SO[OO[Jd[2]]]]) !== Jd[8] && void 0 !== OO[-Jd[140]] ? OO[-Jd[140]] : -Jd[1]),
        Hy = (0, pz[Jd[10]])("d2lvNjQz"),
        Qy = (0, pz[Jd[10]])("amtsa2plZndu"),
        hy = [
          [(0, pz[Jd[10]])("aW9qZndlODNq"), "2"],
          [(0, pz[Jd[10]])("a3Bq"), "4"],
          [(0, pz[Jd[10]])("dXJocmZm"), "5"]
        ],
        Vy = [
          [(0, pz[Jd[10]])(Jd[142] + Jd[141]), Jd[152]],
          [(0, pz[Jd[10]])(Jd[142] + "w="), Jd[121]]
        ],
        ty = (0, pz[Jd[10]])("eTR5bnM="),
        gy = (0, pz[Jd[10]])("aHRleWpldA=="),
        wy = (0, pz[Jd[10]])("c2RmbGpneGxmY2pr"),
        by = [
          [(0, pz[Jd[10]])("a3NhZmR1"), Jd[73]],
          [(0, pz[Jd[10]])("ZGZnYWFzZGFz"), Jd[147]],
          [wy, Jd[144]],
          [(0, pz[Jd[10]])("bGFzZWRraGFz"), Jd[10]],
          [(0, pz[Jd[10]])("cW16ZjhrM24="), Jd[22]]
        ],
        Dy = [
          [ty, Jd[143]],
          [gy, Jd[67]],
          [(0, pz[Jd[10]])("bmI3ZnEy"), Jd[52]]
        ],
        Uy = (0, pz[Jd[10]])("bGtxM20="),
        Ry = (0, pz[Jd[10]])("bWtxN3" + Jd[141]),
        Ky = ["mk:tw", "mk:jf"],
        cy = ((...OO) => {
          OO[Jd[0]] = Jd[2];
          try {
            return OO[Jd[14]] = Jd[4], (OO[Jd[14]] = LO[(0, pz[Jd[10]])("V2ViU29ja2V0")]) === Jd[8] || void 0 === OO[Jd[14]] ? void 0 : OO[Jd[14]][Jd[132] + Jd[133]]
          } catch {
            return Jd[4]
          }
        })(),
        Fy = ["send", "close", "addEventListener", "removeEventListener", Jd[149] + Jd[148] + Jd[144]],
        fy = ["onmessage", "onopen", "onclos" + Jd[16], "onerro" + Jd[73]];
      let Gy = Jd[5];
      const Zy = (...OO) => {
          OO[Jd[0]] = Jd[2];
          const EO = yO();
          EO === Jd[8] || Gy || (Gy = KO((() => {
            if (cy !== Jd[4] && (0, pz.S)(EO) !== cy) return Jd[6];
            for (let OO = Jd[2]; OO < Fy[Jd[0]]; OO++)
              if ((0, pz[Jd[121]])(pz[Jd[145]], EO, [Fy[OO]])) return Jd[6];
            for (let OO = Jd[2]; OO < fy[Jd[0]]; OO++)
              if (EO[fy[OO]] !== Jd[8] && EO[fy[OO]] !== Jd[4]) return Jd[6];
            return Jd[5]
          })))
        },
        vy = (0, pz[Jd[10]])("RXZlbnQ=");
      let Jy = SE[Jd[146]][Jd[168]],
        py = Jd[2];
      const my = () => py++ === Jd[53] ? (py = Jd[2], tO(Jd[5]) ? SE[Jd[16]].CheckFuncHit : Jd[2]) : Jd[2],
        jy = (0, pz[Jd[67]])(Jd[8]),
        sy = kO[Jd[0]];
      for (let BO = Jd[2]; BO < sy; BO++) {
        const OO = (0, pz[Jd[121]])(pz.eb, kO, [BO]);
        jy[BO] = OO >= 99 && OO <= Jd[21] ? OO : Jd[2]
      }
      const oy = (...OO) => {
          return OO[Jd[0]] = Jd[3], typeof OO[Jd[2]] === Jd[102] + Jd[103] && (0, pz[Jd[121]])(pz[Jd[122]], OO[Jd[1]], [(yO = OO[Jd[2]], (0, pz.o)(pz.E, yO, []))]) !== Jd[8];
          var yO
        },
        iy = new RegExp("^function dispatchEvent\\(\\) \\{\\s*\\[native code\\]\\s*\\}$", ""),
        ly = new RegExp("^function now\\(\\) \\{\\s*\\[native code\\]\\s*\\}$", ""),
        Ty = [
          [Gd["Dispat" + Jd[148] + Jd[144]], () => !oy(EventTarget[Jd[132] + Jd[133]][Jd[149] + Jd[148] + Jd[144]], iy)],
          [Gd.PerformanceNow, () => !oy(performance[Jd[150]], ly)],
          [Gd.DateNow, () => !oy(Date[Jd[150]], ly)]
        ],
        uy = (0, pz[Jd[67]])(Jd[8]);
      let qy = Jd[2];
      const xy = (0, pz[Jd[67]])(Jd[8]),
        Ny = {
          stackCheck: (...OO) => {
            md(OO[Jd[0]] = Jd[2], OO[-Jd[151]] = Jd[8]);
            const yO = Rd((() => (OO[-Jd[151]] = VO(Jd[6]), OO[-Jd[151]] !== Jd[8])));
            return OO[-Jd[151]] !== Jd[8] && gO === Jd[8] && (gO = (0, Dd[Jd[152]])(OO[-Jd[151]][Jd[57]], OO[-Jd[151]][Jd[58]])), yO
          },
          [Jd[153] + Jd[154]]: () => {
            const OO = AO();
            if (OO === Jd[3]) return Jd[3];
            if (vO[Hy]) return Jd[9];
            const yO = cd((() => LO[Qy] ? Jd[15] : Jd[2]));
            return yO !== Jd[2] ? yO === Jd[15] ? Jd[15] : Jd[2] : OO === Kd ? Jd[2] : OO === Jd[25] ? Jd[25] : (FO(), EO = Function[Jd[132] + Jd[133]], kO = Jd[160], zO = OO => OO.writable !== Jd[6], Rd((() => {
              const OO = Object.getOwnPropertyDescriptor(EO, kO);
              return void 0 !== OO && zO(OO)
            })) ? Jd[42] : Jd[2]);
            var EO, kO, zO
          },
          indexPassReplaced: XO,
          [Jd[155] + "tSubChanged"]: (...OO) => {
            if (OO[Jd[0]] = Jd[2], rO === CO || YO) return Jd[5];
            const yO = PO();
            return yO !== CO && yO !== rO
          },
          held: (...OO) => {
            md(OO[Jd[0]] = Jd[2], OO[-Jd[123]] = sy);
            for (let yO = Jd[2]; yO < Ty[Jd[0]] + qy; yO++) {
              const EO = yO < Ty[Jd[0]] ? Ty[yO] : uy[yO - Ty[Jd[0]]];
              EO[Jd[2]] < OO[-Jd[123]] && KO(EO[Jd[1]]) && (OO[-Jd[123]] = EO[Jd[2]])
            }
            return OO[-Jd[123]] < sy ? jy[OO[-Jd[123]]] : Jd[2]
          },
          vB: () => eO ? VE[Jd[67]] : Jd[48],
          [Jd[157] + Jd[158] + "Subs"]: (...OO) => {
            OO[Jd[0]] = Jd[2];
            const yO = BO[Jd[156]].lD[Jd[157] + Jd[158]];
            return typeof yO === Jd[159] && yO > Jd[2] ? yO > Jd[78] ? Jd[78] : yO : Jd[2]
          },
          ["getCom" + Jd[176]]: (...OO) => {
            md(OO[Jd[0]] = Jd[2], OO[Jd[39]] = Jd[4], Oy = Jd[2]);
            for (let EO = Jd[2]; EO < sO; EO++) dy(jO[EO], Jd[6]);
            for (let EO = Jd[2]; EO < hy[Jd[0]]; EO++) vO[hy[EO][Jd[2]]] && dy(hy[EO][Jd[1]], Jd[6]);
            const yO = cd((() => Ud(atob[Jd[160]](), QO) ? Jd[2] : Jd[1]));
            yO === Jd[1] && dy(Jd[36], Jd[6]), FO();
            const kO = yO === Kd ? Kd : cd(((...OO) => {
              OO[Jd[0]] = Jd[2];
              const yO = Object.getOwnPropertyDescriptor(window, "atob");
              return yO === Jd[4] ? Kd : yO[Jd[161]] !== Jd[4] ? Jd[1] : Jd[2]
            }));
            kO === Jd[1] && dy(Jd[45], Jd[6]);
            const LO = kO === Kd;
            for (let EO = Jd[2]; EO < Vy[Jd[0]] && !LO; EO++) vO[Vy[EO][Jd[2]]] && dy(Vy[EO][Jd[1]], Jd[6]);
            const zO = Oy > sO;
            OO[Jd[162]] = Jd[8], sO === Jd[2] && (iO > Jd[2] ? OO[Jd[162]] = oO[Jd[2]] : uO ? OO[Jd[162]] = "fp" : zO || (OO[Jd[162]] = vO[ty] ? Jd[143] : vO[gy] ? Jd[67] : Jd[8]));
            for (let EO = Jd[2]; EO < by[Jd[0]] && !LO; EO++) vO[by[EO][Jd[2]]] && dy(by[EO][Jd[1]], Jd[6]);
            const nO = Oy,
              dO = (0, bd[Jd[14]])(),
              BO = dO !== Jd[8] && (0, ry[Jd[64]])(dO);
            BO && !LO && dy(dO, Jd[5]), aO && dy("ix", Jd[5]), mO && dy("il", Jd[5]);
            for (let EO = Jd[2]; EO < iO; EO++) dy(oO[EO], Jd[6]);
            for (let EO = Jd[2]; EO < Dy[Jd[0]]; EO++) vO[Dy[EO][Jd[2]]] && dy(Dy[EO][Jd[1]], Jd[6]);
            vO[Uy] && dy("mk:lk", Jd[6]);
            const HO = ((...OO) => {
              OO[Jd[0]] = Jd[1];
              for (let yO = Jd[2]; yO < Ky[Jd[0]]; yO++)
                if (OO[Jd[2]] === Ky[yO]) return Ky[yO];
              return Jd[8]
            })(vO[Ry]);
            if (HO !== Jd[8] && dy(HO, Jd[6]), EO !== Jd[8] && fO(EO.emitReplaced) === Jd[6] && dy("mk:em", Jd[6]), Gy && dy("3s", Jd[5]), pz.bb && dy("3b", Jd[5]), FO(), cO && dy("3d", Jd[5]), LO && dy("3g", Jd[5]), dO === Jd[8] || BO || dy(dO, Jd[5]), gO !== Jd[8] && dy(gO, Jd[5]), RO === Jd[8] && EO !== Jd[8]) {
              const OO = fO(EO[Jd[153] + "mMeshHitStac" + Jd[165]]);
              typeof OO === Jd[56] && (RO = (0, Dd[Jd[36]])(OO, hO, hO[Jd[0]] - Jd[1]))
            }
            RO !== Jd[8] && dy(RO, Jd[5]), wO === Jd[8] && VE[Jd[16]] !== Jd[8] && md(wO = (0, Dd[Jd[14]])(VE[Jd[16]]), bO = (0, Dd[Jd[33]])(VE[Jd[16]], fO((() => VE[Jd[33]] === Jd[8] ? Jd[8] : (0, pz[Jd[163]])(VE[Jd[33]]))))), wO !== Jd[8] && dy(wO, Jd[5]), bO !== Jd[8] && dy(bO, Jd[5]), DO === Jd[8] && typeof VE[Jd[152]] === Jd[56] && md(DO = (0, Dd[Jd[156]])(VE[Jd[152]]), UO = (0, Dd.n)(VE[Jd[152]], fO((() => VE[Jd[164]] === Jd[8] ? Jd[8] : (0, pz[Jd[163]])(VE[Jd[164]]))))), DO !== Jd[8] && dy(DO, Jd[5]), UO !== Jd[8] && dy(UO, Jd[5]);
            const VO = (0, Dd[Jd[165]])(VE[Jd[45]], VE.i);
            if (VO !== Jd[8] && dy(VO, Jd[5]), Oy === Jd[2]) return Jd[8];
            if (OO[Jd[162]] === Jd[8] && MO[Jd[2]] && !(0, hd[Jd[73]])(SO[Jd[2]]))
              for (let EO = Jd[1]; EO < nO; EO++)
                if (MO[EO] && (0, hd[Jd[73]])(SO[EO])) {
                  const OO = SO[EO];
                  for (let yO = EO; yO > Jd[2]; yO--) md(SO[yO] = SO[yO - Jd[1]], MO[yO] = MO[yO - Jd[1]]);
                  md(SO[Jd[2]] = OO, MO[Jd[2]] = Jd[6]);
                  break
                } if (md(OO[Jd[33]] = Jd[2], OO[-Jd[166]] = OO[Jd[162]] === Jd[8] ? Jd[2] : nO), OO[-Jd[166]] > Jd[2] && dO !== Jd[8] && BO && !LO) {
              for (let yO = OO[-Jd[166]]; yO > Jd[2]; yO--) md(SO[yO] = SO[yO - Jd[1]], MO[yO] = MO[yO - Jd[1]]);
              md(SO[Jd[2]] = dO, MO[Jd[2]] = Jd[5], OO[Jd[33]] = Jd[1], OO[-Jd[166]]++)
            }
            if (OO[Jd[15]] = Jd[2], yy++ % Jd[3] === Jd[1])
              for (let EO = Jd[1]; EO < Oy; EO++) By(EO) < By(OO[Jd[15]]) && (OO[Jd[15]] = EO);
            const tO = SO[OO[Jd[15]]];
            (MO[OO[Jd[15]]] ? Ly : ky)[tO] = Ey++;
            const KO = OO[Jd[15]] >= OO[Jd[33]] && OO[Jd[15]] < OO[-Jd[166]];
            if (!MO[OO[Jd[15]]] || tO === OO[Jd[162]] || OO[Jd[15]] === Jd[2] && !KO) return tO === Jd[144] ? (0, hd[Jd[167]])(vO[wy], hd[Jd[33]]) : tO;
            const GO = (OO[Jd[39]] = OO[Jd[162]]) !== Jd[8] && void 0 !== OO[Jd[39]] ? OO[Jd[39]] : SO[Jd[2]];
            return GO !== zy && md(zy = GO, ny = (0, pz[Jd[67]])(Jd[8])), ny[tO] ??= (0, hd.C)(tO, GO)
          }
        };
      let Iy = SE[Jd[146]][Jd[168]];
      const Yy = () => Jy !== SE[Jd[146]][Jd[168]] ? Jy : Iy;
      let Xy = Jd[2],
        ay = Jd[3],
        Cy = Jd[2],
        Py = Jd[2];
      return {
        checks: Ny,
        checkEvent: (...OO) => {
          OO[Jd[0]] = Jd[1];
          try {
            const yO = LO[vy];
            if (typeof yO === Jd[102] + Jd[103] && !(OO[Jd[2]] instanceof yO) && !(0, pz[Jd[167]])(OO[Jd[2]])) return Jy = SE[Jd[146]].NotEvent, Jd[2];
            if (OO[Jd[2]].isTrusted === Jd[5]) return Jd[2];
            let EO = Jd[2];
            for (const kO in OO[Jd[2]]) EO++;
            return EO < Jd[13] ? (Jy = SE[Jd[146]]["FewPropertie" + Jd[147]], Jd[2]) : my()
          } catch {}
          return Jd[2]
        },
        checkPadCall: () => {
          try {
            return my()
          } catch {
            return Jd[2]
          }
        },
        usedProp: Yy,
        watchHeld: (...OO) => {
          md(OO[Jd[0]] = Jd[3], OO[Jd[172]] = Jd[4]);
          const yO = GO((() => {
              OO[Jd[172]] = OO[Jd[1]]()
            })),
            EO = OO[Jd[2]] in xy ? xy[OO[Jd[2]]] : xy[OO[Jd[2]]] = qy++;
          uy[EO] = [OO[Jd[2]], () => !yO || OO[Jd[1]]() !== OO[Jd[172]]]
        },
        xh: (...OO) => {
          OO[Jd[0]] = Jd[2];
          const yO = XO();
          return ((...OO) => {
            if (md(OO[Jd[0]] = Jd[1], OO[-Jd[170]] = Jd[4], OO[Jd[3]] = Jd[4]), EO !== Jd[8]) {
              const yO = fO(EO.Ld),
                kO = "v3" === yO ? Jd[9] : "v5" === yO ? Jd[53] : "v6" === yO ? Jd[25] : Jd[3];
              kO !== Jd[3] && (ay = kO);
              const LO = fO(EO["inbuil" + Jd[174] + Jd[175]]);
              typeof LO === Jd[159] && LO >= Jd[2] && LO <= Jd[169] && (LO | Jd[2]) === LO && (Cy = LO), md(OO[-Jd[170]] = fO(EO.reflectApplyHit), OO[Jd[3]] = fO(EO.definerHit))
            }
            const yO = OO[Jd[2]] ? Jd[41] : "11" === OO[Jd[3]] ? Jd[169] : "13" === OO[Jd[3]] ? Jd[171] : OO[-Jd[170]] !== Jd[4] && OO[-Jd[170]] !== Jd[8] ? Jd[3] : "10" === OO[Jd[3]] ? Jd[13] : "12" === OO[Jd[3]] ? Jd[26] : Jd[2];
            yO !== Jd[2] && (Py = yO)
          })(yO), Xy++ % 10 === Jd[2] && (Zy(), Rd((() => !Ud(LO[zO][Jd[160]][Jd[160]](), QO))) && (Iy = Iy === SE[Jd[146]][Jd[173]] ? SE[Jd[146]][Jd[173]] : SE[Jd[146]].Fr), Rd((() => !Ud(LO[zO][Jd[160]](), QO))) && (Iy = SE[Jd[146]][Jd[173]])), {
            flags: yO ? SE[Jd[16]].Butto : Jd[2],
            values: [
              [SE[Jd[64]].PhysicsVersion, ay],
              [SE[Jd[64]]["Inbuil" + Jd[174] + Jd[175]], Cy],
              [SE[Jd[64]]["AltCom" + Jd[176]], Py],
              [SE[Jd[64]]["ProbeUsedPro" + Jd[152]], Yy()]
            ]
          }
        }
      }
    };
    const jd = "[bloxd-wasm-client]";
    (0, aE.q)(Zn.I);
    const sd = "bloxdWasmDownloadFailed",
      od = Vk.e,
      ld = "boot",
      Td = "playSources",
      ud = "wasmBuild",
      qd = "bloxd-wasm-playable-legacy",
      xd = 1048576,
      Nd = 8 * xd,
      Id = 1006,
      Yd = 1e3,
      Xd = "You lost connection to the server.",
      Cd = "general:lostConnection",
      Pd = 1048576,
      rd = 5e3,
      Wd = 100,
      Ad = [2e3, 1e4, 3e4],
      ed = 3e4,
      Sd = 1500;
    let Md = null,
      OB = null,
      yB = !1,
      EB = !1,
      kB = !1,
      LB = null,
      zB = null,
      nB = null,
      dB = null,
      BB = null,
      HB = null,
      QB = null;
    const hB = new class {
      constructor(OO, yO) {
        let EO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => performance.now();
        this.master = OO, this.soundOn = yO, this.now = EO, this.player = null, this.local = [], this.stopped = !1
      }
      get loaded() {
        return null !== this.player
      }
      get queued() {
        return this.local.length
      }
      preload(OO) {
        var yO;
        this.stopped || (null === (yO = this.player) || void 0 === yO || yO.preload(OO))
      }
      endSession() {
        var OO, yO;
        null === (OO = this.player) || void 0 === OO || OO.liftMuffle(), null === (yO = this.player) || void 0 === yO || yO.cancelPreload(), this.freeSounds()
      }
      freeSounds() {
        var OO;
        null === (OO = this.player) || void 0 === OO || OO.freeSoundsAfterGame()
      }
      load(OO) {
        if (null !== this.player || this.stopped) return;
        this.player = OO, OO.setMaster(this.master, this.soundOn);
        const yO = this.now(),
          EO = this.local;
        this.local = [];
        for (const LO of EO)
          if (!(LO.stopped || !LO.loop && yO - LO.at >= 300)) try {
            this.start(LO, OO, yO)
          } catch (kO) {
            console.error("[bloxd-wasm-client] a queued sound wouldn't start", kO)
          }
      }
      start(OO, yO, EO) {
        const {
          name: kO,
          pos: LO,
          ear: zO,
          maxHearDist: nO,
          refDistance: dO,
          loop: BO,
          fade: HO
        } = OO, QO = yO.playGame(kO, rE(OO, EO), LO, zO, nO, dO, BO);
        if (OO.sound = QO, 1 !== OO.rate && QO.rate(OO.rate), null !== OO.panner && QO.setPannerAttr(OO.panner), null !== OO.moved && QO.setPosition(OO.moved), null !== OO.muffle && QO.setMuffle(OO.muffle), null !== HO && EO - HO.at < HO.ms) {
          const yO = PE(this.master);
          yO > 0 ? QO.fade(0, OO.volume * yO, HO.at + HO.ms - EO) : QO.setRelativeVolume(OO.volume)
        }
      }
      onAudioEvent(OO, yO, EO, kO) {
        var LO, zO;
        return null === (LO = null === (zO = this.player) || void 0 === zO ? void 0 : zO.onAudioEvent(OO, yO, EO, kO)) || void 0 === LO || LO
      }
      applyListener(OO) {
        var yO;
        null === (yO = this.player) || void 0 === yO || yO.applyListener(OO)
      }
      playGame(OO, yO, EO, kO, LO, zO, nO) {
        if (this.stopped) return CE.c;
        if (this.player) return this.player.playGame(OO, yO, EO, kO, LO, zO, nO);
        const dO = this.now();
        this.local = this.local.filter((OO => !OO.stopped && (OO.loop || dO - OO.at < 300)));
        const BO = {
          name: OO,
          volume: PE(yO),
          fade: null,
          pos: EO && [EO[0], EO[1], EO[2]],
          ear: kO && [kO[0], kO[1], kO[2]],
          maxHearDist: LO,
          refDistance: zO,
          loop: nO,
          rate: 1,
          panner: null,
          moved: null,
          muffle: null,
          at: dO,
          stopped: !1,
          sound: null
        };
        this.local.push(BO);
        const HO = {
          stop: () => {
            var OO;
            return BO.stopped = !0, null === (OO = BO.sound) || void 0 === OO || OO.stop(), HO
          },
          fade: (OO, yO, EO) => {
            if (BO.sound) return BO.sound.fade(OO, yO, EO), HO;
            const kO = PE(this.master),
              LO = PE(kO > 0 ? yO / kO : yO > 0 ? BO.volume : 0),
              zO = this.now(),
              nO = rE(BO, zO);
            return BO.volume = LO, BO.fade = EO > 0 && nO !== LO ? {
              from: nO,
              at: zO,
              ms: EO
            } : null, HO
          },
          rate: OO => (BO.sound ? BO.sound.rate(OO) : BO.rate = OO, HO),
          getVolume: () => BO.sound ? BO.sound.getVolume() : BO.volume * PE(this.master),
          getRelativeVolume: () => BO.sound ? BO.sound.getRelativeVolume() : BO.volume,
          setRelativeVolume: OO => (BO.sound ? BO.sound.setRelativeVolume(OO) : (BO.volume = PE(OO), BO.fade = null), HO),
          setPannerAttr: OO => (BO.sound ? BO.sound.setPannerAttr(OO) : BO.panner = {
            ...OO
          }, HO),
          setPosition: OO => (BO.sound ? BO.sound.setPosition(OO) : BO.moved = [OO[0], OO[1], OO[2]], HO),
          setMuffle: OO => (BO.sound ? BO.sound.setMuffle(OO) : BO.muffle = OO, HO)
        };
        return HO
      }
      setMaster(OO, yO) {
        var EO;
        this.master = OO, this.soundOn = yO, null === (EO = this.player) || void 0 === EO || EO.setMaster(OO, yO)
      }
      stop() {
        var OO;
        this.stopped = !0, null === (OO = this.player) || void 0 === OO || OO.stopAll();
        for (const yO of this.local) yO.stopped = !0;
        this.local = []
      }
      resume() {
        this.stopped = !1
      }
    }((0, tE.d)(), !0);
    let VB = {
        wasm: "unknown",
        client: String(xy.b)
      },
      tB = null,
      gB = !1,
      wB = () => {};

    function bB() {
      return new Promise((OO => {
        wB = yO => {
          gB = !0, OO(yO)
        }
      }))
    }
    let DB = bB(),
      UB = () => {};
    const RB = new Promise((OO => {
      UB = OO
    }));
    let KB, cB = null,
      FB = null,
      fB = null,
      GB = null;
    const ZB = function(OO) {
      let {
        load: yO,
        coreReady: EO,
        prestartWorldgen: kO,
        markLoaded: LO
      } = OO;
      const zO = new Set,
        nO = function(OO, EO) {
          let kO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !0;
          return yO(OO).then((() => {
            kO() && LO({
              atMs: performance.now(),
              by: EO
            })
          }))
        };
      return {
        ahead: (OO, yO) => {
          const LO = nO(OO, "ahead", yO);
          zO.add(LO), LO.catch((() => {})).finally((() => {
            zO.delete(LO)
          })), EO().then((EO => {
            null !== EO && yO() && kO(OO)
          }))
        },
        forJoin: OO => {
          const yO = nO(OO, "join");
          return 0 === zO.size ? yO : yO.catch((() => nO(OO, "join")))
        }
      }
    }({
      load: OO => (0, MO.o)(hB, OO),
      coreReady: () => DB,
      prestartWorldgen: vB,
      markLoaded: wO.q
    });

    function vB(OO) {
      var yO;
      (function(OO) {
        const yO = (0, dk.Cb)(OO);
        return "greenville" === yO ? !(0, dk.Ab)(OO) : "classic" !== yO ? zd.has(yO) : !(0, Ny.k)(OO) && !nd.has((0, dk.Ab)(OO))
      })(OO) && (null === (yO = fB) || void 0 === yO || yO.prestart())
    }
    let JB = null,
      pB = null,
      mB = null,
      jB = null,
      sB = null,
      oB = null,
      iB = null,
      lB = null,
      TB = null,
      uB = null,
      qB = null,
      xB = null,
      NB = null,
      IB = null,
      YB = null,
      XB = !1,
      aB = null;
    const CB = new Set,
      PB = new Set;

    function rB(OO) {
      if (!CB.has(OO)) {
        CB.add(OO);
        for (const EO of PB) try {
          EO(OO)
        } catch (yO) {
          console.error(`${jd} a startup listener threw`, yO)
        }
      }
    }

    function WB(OO) {
      XB = !0, OO.isStopped || rB("texturesIn")
    }
    let AB = 1,
      eB = -1 / 0;
    const SB = 1 << 25;
    let MB = -1 / 0,
      OH = -1 / 0,
      yH = !1,
      EH = null,
      kH = !1,
      LH = !1,
      zH = 0,
      nH = 0,
      dH = null,
      BH = !1;
    const HH = {
      dropped: -1 / 0,
      pause: -1 / 0,
      backlog: -1 / 0
    };
    let QH = 0,
      hH = 0,
      VH = null,
      tH = null,
      gH = null,
      wH = null;
    const bH = new WeakMap;
    let DH = null,
      UH = null,
      RH = !1,
      KH = null,
      cH = null,
      FH = null,
      fH = null,
      GH = null,
      ZH = null,
      vH = 0;
    const JH = new Set;
    let pH = 0,
      mH = 0,
      jH = 0,
      sH = null,
      oH = null,
      iH = null,
      lH = null,
      TH = -1 / 0,
      uH = -1 / 0,
      qH = null;
    const xH = new Set;
    let NH = !1,
      IH = null;
    const YH = new Map,
      XH = new Set;
    let aH = !1,
      CH = null;
    const PH = {
      adapter: null,
      boundAtMs: null,
      indirectHangs: null,
      restoresSkipped: null
    };
    let rH = null,
      WH = !1,
      AH = OO => (OO[0] !== Wn.e.Board && OO[0] !== Wn.e.Leaderboard || (WH = !0), [0, 0]),
      eH = () => {},
      SH = () => {},
      MH = null,
      OQ = null;
    const yQ = new class {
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
      console.warn(`${jd} chunk cancels from the server this session: ${OO}`)
    }));
    let EQ = 1,
      kQ = null,
      LQ = null,
      zQ = null,
      nQ = null,
      dQ = null,
      BQ = null,
      HQ = null,
      QQ = null,
      hQ = null,
      VQ = !1,
      tQ = !1,
      gQ = 0;
    const wQ = new class {
      constructor() {
        this.join = null, this.marked = 0
      }
      take(OO, yO) {
        let {
          activated: EO,
          joining: kO,
          joined: LO
        } = yO;
        if (null !== EO && EO !== this.join && (this.join = EO, this.marked = 0), null === this.join || (null === kO ? !LO : kO !== this.join)) return 0;
        const zO = OO & zL & ~this.marked;
        return this.marked |= zO, zO
      }
    };
    let bQ = null,
      DQ = !1,
      UQ = null,
      RQ = null;
    const KQ = new kL.e(new bk.b),
      cQ = new LL.c(new bk.b, {
        request: OO => requestAnimationFrame(OO),
        cancel: OO => {
          cancelAnimationFrame(OO)
        }
      }, (() => {
        fQ && (document.removeEventListener("visibilitychange", aV), window.removeEventListener("pagehide", CV))
      }));
    let FQ = !1,
      fQ = !1,
      GQ = "",
      ZQ = null;
    const vQ = new class {
      constructor(OO) {
        this.game = null, this.firstSeen = void 0, this.firstSeen = !OO
      }
      get watching() {
        return null !== this.game
      }
      joined(OO) {
        this.firstSeen ? OO !== this.game && (this.game = null) : null !== OO && (this.firstSeen = !0, this.game = OO)
      }
      frame(OO, yO) {
        const EO = this.game;
        return null === EO ? null : OO === EO ? (this.game = null, null) : function(OO) {
          const yO = ME.Z.PlayerBound | ME.$.PlayerChunk;
          return (OO & yO) === yO
        }(yO) ? (this.game = null, EO) : null
      }
    }(nL.k);
    let JQ = null,
      pQ = !1,
      mQ = !1;
    const jQ = new class {
        constructor(OO) {
          let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : uE.j;
          this.Bh = OO, this.hidden = yO, this.countdown = null, this.stuckJoins = 0, this.stuck = null, this.restoringShown = !1, this.published = null
        }
        join(OO) {
          this.end(), this.countdown = new uE.e(15e3, (() => {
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
          const yO = this.restoringShown ? null : OO;
          yO !== this.published && (this.published = yO, this.Bh(yO))
        }
      }((OO => {
        BO.l.Bh(wO.h, OO)
      })),
      sQ = new class {
        constructor(OO) {
          this.Bh = OO, this.lossPending = !1, this.undrawnSinceMs = null, this.lastFrameMs = 0, this.shown = !1, this.held = !1, this.watched = new WeakSet
        }
        isShown() {
          return this.shown
        }
        deviceLost() {
          this.lossPending = !0
        }
        watch(OO, yO) {
          this.watched.has(OO) || (this.watched.add(OO), OO.addEventListener("webglcontextlost", (() => {
            yO() && this.deviceLost()
          })), OO.addEventListener("webglcontextrestored", (() => {
            yO() && (this.lossPending = !1)
          })))
        }
        frame(OO, yO, EO) {
          (0, KE.e)(OO) && (this.lossPending = !1);
          const kO = EO - this.lastFrameMs;
          this.lastFrameMs = EO, this.lossPending && yO && (0, KE.i)(OO) ? (null === this.undrawnSinceMs || kO > 1e3) && (this.undrawnSinceMs = EO) : this.undrawnSinceMs = null, this.show(this.held || null !== this.undrawnSinceMs && EO - this.undrawnSinceMs >= 2e3)
        }
        hold(OO) {
          this.held = OO, this.show(OO || this.shown)
        }
        stop() {
          this.held = !1, this.lossPending = !1, this.undrawnSinceMs = null, this.show(!1)
        }
        show(OO) {
          OO !== this.shown && (this.shown = OO, this.Bh(OO))
        }
      }((OO => {
        BO.l.Bh(wO.o, OO), jQ.restoring(OO)
      })),
      oQ = new class {
        constructor(OO) {
          let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => performance.now();
          this.Dh = OO, this.now = yO, this.lostAtMs = null, this.asked = !1, this.lastRestore = null, this.watched = new WeakSet
        }
        watch(OO, yO) {
          this.watched.has(OO) || (this.watched.add(OO), OO.addEventListener("webglcontextlost", (() => {
            yO() && this.contextLost()
          })), OO.addEventListener("webglcontextrestored", (() => {
            yO() ? this.contextRestored() : (this.take(), this.lastRestore = null)
          })))
        }
        frame(OO, yO) {
          (0, KE.i)(OO) && yO && null !== this.lostAtMs && this.now() - this.lostAtMs >= 1e3 && (this.asked = !0)
        }
        contextLost() {
          null === this.lostAtMs && (this.lostAtMs = this.now(), this.asked = !1)
        }
        unheldRestore(OO) {
          const yO = this.lastRestore;
          return null !== yO && OO - yO.atMs < 3e4 ? yO : null
        }
        contextRestored() {
          const OO = this.take();
          if (null === OO) this.lastRestore = null;
          else {
            var yO, EO;
            const kO = this.unheldRestore(OO.lostAtMs);
            this.lastRestore = {
              atMs: this.now(),
              firstLostAtMs: null !== (yO = null === kO || void 0 === kO ? void 0 : kO.firstLostAtMs) && void 0 !== yO ? yO : OO.lostAtMs,
              asked: null !== (EO = null === kO || void 0 === kO ? void 0 : kO.asked) && void 0 !== EO && EO || OO.asked
            };
            const LO = OO.asked ? "restore_context" : "natural";
            this.Dh(`webgl_restored_${LO}_${OO.delay}`, `WebGL2 context restored (${LO}, wasm)`)
          }
        }
        gaveUp() {
          const OO = this.take();
          if (null !== OO) {
            var yO;
            const EO = this.unheldRestore(OO.lostAtMs),
              kO = null === EO ? OO.delay : (0, cE.l)(this.now() - EO.firstLostAtMs),
              LO = OO.asked || null !== (yO = null === EO || void 0 === EO ? void 0 : EO.asked) && void 0 !== yO && yO ? "restore_tried" : "restore_untried";
            this.Dh(`webgl_rejoin_${LO}_${kO}`, "WebGL2 context not restored: rejoining (wasm)")
          }
          this.lastRestore = null
        }
        take() {
          const OO = this.lostAtMs;
          return null === OO ? null : (this.lostAtMs = null, {
            lostAtMs: OO,
            delay: (0, cE.l)(this.now() - OO),
            asked: this.asked
          })
        }
      }(Nk.reportRenderRecovery),
      iQ = new class {
        constructor(OO) {
          var yO, EO, kO, LO;
          this.deps = OO, this.firstLostAtMs = null, this.lastLostAtMs = 0, this.heldReload = null, this.generation = 0, this.watched = new WeakSet, this.pageHideWatched = !1, this.storage = void 0, this.now = void 0, this.wallNow = void 0, this.setTimer = void 0, this.storage = null !== (yO = OO.storage) && void 0 !== yO ? yO : aO.k, this.now = null !== (EO = OO.now) && void 0 !== EO ? EO : performance.now.bind(performance), this.wallNow = null !== (kO = OO.wallNow) && void 0 !== kO ? kO : Date.now, this.setTimer = null !== (LO = OO.setTimer) && void 0 !== LO ? LO : (OO, yO) => {
            setTimeout(OO, yO)
          }
        }
        watch(OO, yO) {
          this.watched.has(OO) || (this.watched.add(OO), OO.addEventListener("webglcontextlost", (() => {
            yO() && this.lost()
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
            yO = ++this.generation;
          this.setTimer((() => {
            yO === this.generation && this.end("restored", OO)
          }), 3e4)
        }
        reload(OO) {
          let yO = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          if (null !== this.heldReload) return;
          if (null === this.firstLostAtMs && (yO ? this.lastLostAtMs = this.now() : this.lost()), this.deps.probe()) return this.end("cleared_reload"), void OO();
          this.heldReload = OO, this.deps.hold(!0);
          const EO = ++this.generation,
            kO = () => this.lastLostAtMs + bE.b + 5e3,
            LO = () => {
              this.setTimer(zO, Math.max(0, Math.min(5e3, kO() - this.now())))
            },
            zO = () => {
              EO === this.generation && (this.deps.probe() ? this.release("cleared_reload", OO) : this.now() >= kO() ? this.release("gave_up", OO) : LO())
            };
          LO()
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
          const yO = (0, fE.h)(this.storage);
          null !== yO && this.writeMarker(OO ? {
            lostAt: yO.lostAt
          } : {
            ...yO,
            leftAt: this.wallNow()
          })
        }
        release(OO, yO) {
          this.end(OO), yO()
        }
        end(OO) {
          let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.now();
          const EO = this.firstLostAtMs;
          if (this.clear(), null !== EO) {
            const {
              code: kO,
              message: LO
            } = (0, fE.l)(OO, yO - EO);
            this.deps.Dh(kO, LO)
          }
        }
        clear() {
          this.firstLostAtMs = null, this.generation++, null !== this.heldReload && (this.heldReload = null, this.deps.hold(!1)), this.storage.removeItem(fE.e)
        }
        writeMarker(OO) {
          this.storage.setItem(fE.e, OO)
        }
      }({
        Dh: Nk.reportRenderRecovery,
        probe: () => GE("rust_webgl1" === (0, Zn.I)()),
        hold: OO => {
          sQ.hold(OO)
        }
      });
    let lQ = !1,
      TQ = !0,
      uQ = null,
      qQ = null,
      xQ = 0,
      NQ = !1,
      IQ = !1,
      YQ = null,
      XQ = null,
      aQ = null,
      CQ = !1,
      PQ = null,
      rQ = 0;

    function WQ() {
      if (null === kQ) return null;
      const {
        canvas: OO,
        element: yO,
        backend: EO
      } = kQ, kO = {
        canvas: yO,
        renderer: XE.b[EO]
      };
      return OO === yO ? kO : {
        ...kO,
        contextEvents: OO,
        noVideo: "the game canvas was transferred to an OffscreenCanvas (iOS mid frames)",
        backing: OO
      }
    }

    function AQ() {
      return nB ??= Promise.all([EO.e(199), EO.e(104), EO.e(119), EO.e(273), EO.e(292), EO.e(179), EO.e(125), EO.e(270), EO.e(271), EO.e(107), EO.e(56), EO.e(178), EO.e(295), EO.e(82)]).then((() => EO(54392))).then((OO => (zB = OO, Object.assign(globalThis, {
        bloxdPreviewPage: OO.pagePreviews()
      }), OO)), (OO => {
        throw nB = null, OO
      })), nB
    }

    function eQ() {
      return LB ??= EO.e(80).then((() => EO(55415))).catch((OO => {
        throw LB = null, new MO.d(OO)
      })), LB
    }
    class SQ {
      constructor() {
        this.client = "wasm", this.host = null
      }
      open(OO) {
        return null !== this.host ? OO(this.host) : AQ().then((yO => (this.host ??= new yO.WasmPreviewHost(yO.pagePreviews()), OO(this.host))))
      }
      openMob(OO) {
        return this.open((yO => yO.openMob(OO)))
      }
      openPet(OO) {
        return this.open((yO => yO.openPet(OO)))
      }
      openMobLineup(OO) {
        return this.open((yO => yO.openMobLineup(OO)))
      }
      openCharacter(OO, yO) {
        return this.open((EO => EO.openCharacter(OO, yO)))
      }
    }

    function MQ() {
      kB || (kB = !0, gn.g.setHost(new SQ), (0, ak.o)(), Ln.h.setFollower(tV), Object.assign(globalThis, {
        bloxdPreviews: gn.g
      }))
    }

    function Oh() {
      AQ().then((OO => {
        OO.pagePreviews().prefetch()
      }), (() => {}))
    }

    function yh() {
      let OO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      if (EB) return;
      EB = !0, lQ = "play" === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "shell"), TQ = !lQ, console.info(`${jd} starting`), lQ && !(0, Dk.d)(window.location.pathname) || YV(), yB || (yB = !0, (0, wO.Z)(new NE(Zh, ih, WQ)), (0, tO.t)(new IE), (0, wO.W)(new YE((() => performance.now() - eB))), (0, wO.Q)()), lQ && BO.l.subscribe("appManagerUpdated|gameState", Gh), MQ(), (0, Nk.setCrashScreen)(Bt), (0, Pz.m)(), (0, VE.l)();
      let yO = null;
      try {
        yO = vd("o7mhn32ll6", (() => {
          var OO, yO;
          return null !== (OO = null === (yO = cB) || void 0 === yO ? void 0 : yO.ws) && void 0 !== OO ? OO : null
        }), OO, "msnwjhtovz")
      } catch (kO) {
        console.error(`${jd} probes`, kO)
      }
      const EO = function() {
        const OO = (0, Zz.n)(),
          yO = (0, Zz.h)();
        let EO = !1;
        return kO => {
          OO && !EO && (EO = !0, (0, Nk.reportStaleBuildReload)(OO, yO, kO))
        }
      }();
      wV(), lQ || function() {
        const OO = function(OO) {
          var yO;
          const EO = new URLSearchParams(OO),
            kO = EO.get("game");
          return kO ? {
            game: kO,
            lobby: null !== (yO = EO.get("lobby")) && void 0 !== yO ? yO : null
          } : null
        }(window.location.search);
        if (OO) return (0, Ny.k)(OO.game) && wV().request(), void zh(OO.game, OO.lobby);
        const yO = new URLSearchParams(window.location.search).get("ws");
        if (!yO) return;
        DB.then((OO => {
          OO && async function(OO, yO) {
            try {
              await (0, MO.j)(OO), KH = xh(new WebSocket(yO)), null !== KH && zn.c.setGame(null), kh()
            } catch (kO) {
              console.error(`${jd} ?ws=${yO} did not attach`, kO)
            }
          }(OO, yO)
        }))
      }(), YQ = yO, Eh(yO, EO)
    }

    function Eh(OO, yO) {
      (async function(OO) {
        var yO, kO, LO, zO, nO, dO;
        rQ > 0 && (mO = rQ, jO = performance.now(), fO = null, GO = null, vO = "previews", JO = null, pO = !1, (0, Nk.setCrashCoreRecycles)(rQ));
        if ("undefined" === typeof WebAssembly) return yV("noWebAssembly", "unsupported", "This browser has no WebAssembly"), null;
        const HO = (0, Zn._)();
        let QO = await (0, Zn.Q)();
        if (kV(QO) && function() {
            const OO = Date.now();
            return !(0, Sy.o)((0, Sy.q)(), LV, OO, Sy.b) && (0, Sy.n)(LV, OO, Sy.b)
          }()) {
          const OO = zV(QO, HO),
            yO = await async function(OO) {
              let {
                decline: yO,
                detail: EO,
                details: kO
              } = OO;
              console.warn(`${jd} ${EO}: waiting for a WebGL context`);
              const LO = performance.now(),
                zO = await mn({
                  sleep: (OO, yO) => (0, HE.d)(OO, yO).catch((() => {})),
                  repick: async () => {
                    const OO = await (0, Zn.bb)();
                    return kV(OO) ? null : {
                      nt: OO
                    }
                  },
                  showScreen: OO => {
                    const EO = (0, oy.p)("blockedAfterLoss" === yO ? "graphicsLost" : "noContext");
                    return uy({
                      ...EO,
                      cancel: lQ ? EO.cancel : null
                    }, OO)
                  }
                }),
                nO = String(Math.round(performance.now() - LO));
              if (null === zO.picked) {
                const OO = zO.gaveUp ? "waited" : "left";
                return (0, Nk.reportLoadRecovery)({
                  step: "noContext",
                  outcome: "gaveUp",
                  tries: zO.tries,
                  detail: `${EO}; ${OO}`,
                  details: {
                    ...kO,
                    waitedMs: nO
                  }
                }), zO.gaveUp ? {
                  gaveUp: !0
                } : ((0, Ky.d)("/"), null)
              }
              const {
                nt: dO
              } = zO.picked;
              if (!(0, Vk.C)(dO)) {
                var BO;
                const OO = null !== (BO = null === dO || void 0 === dO ? void 0 : dO.backend) && void 0 !== BO ? BO : "none";
                (0, Nk.reportLoadRecovery)({
                  step: "noContext",
                  outcome: "recovered",
                  tries: zO.tries,
                  detail: EO,
                  details: {
                    ...kO,
                    backend: OO,
                    waitedMs: nO
                  }
                }), null !== dO && (0, Zn.Y)(dO.backend)
              }
              return zO.picked
            }(OO);
          if (null === yO) return null;
          if ("gaveUp" in yO) return (0, Nk.setCrashBackend)("unsupported"), yV("browser", OO.decline, OO.detail, {
            ...OO.details,
            afterWait: "true"
          }), null;
          QO = yO.nt
        }
        const hO = await async function(OO, yO) {
          const EO = (0, Vk.C)(OO) ? zV(OO, yO) : null;
          if (null === EO || void 0 === EO || !EO.retries) return OO;
          console.warn(`${jd} ${EO.detail}: picking again in ${EV} ms`), await new Promise((OO => {
            setTimeout(OO, EV)
          }));
          const kO = await (0, Zn.bb)();
          if (!(0, Vk.C)(kO)) {
            var LO;
            (0, Nk.reportNoBackendRetry)("reprobed", EO.decline, EO.detail, {
              ...EO.details,
              backend: null !== (LO = null === kO || void 0 === kO ? void 0 : kO.backend) && void 0 !== LO ? LO : "none"
            }), null !== kO && (0, Zn.Y)(kO.backend)
          }
          return kO
        }(QO, HO);
        if ((0, Nk.setCrashBackend)((0, Vk.C)(hO) ? "unsupported" : null !== (yO = null === hO || void 0 === hO ? void 0 : hO.backend) && void 0 !== yO ? yO : "none"), (0, Vk.C)(hO)) return function(OO) {
          let {
            decline: yO,
            detail: EO,
            details: kO,
            retries: LO
          } = OO;
          if (LO && (0, ey.l)()) return (0, Nk.reportNoBackendRetry)("reload", yO, EO, kO), void BV(`${EO}, again after ${EV} ms`);
          yV("browser", yO, EO, LO ? {
            ...kO,
            afterReload: String(ey.y)
          } : kO)
        }(zV(hO, HO)), null;
        if ((0, pL.n)("render")) try {
          const {
            startRenderDebug: OO
          } = await Promise.all([EO.e(104), EO.e(64)]).then((() => EO(7059)));
          OO(hO)
        } catch (xy) {
          console.warn("The render debug topic didn't load", xy)
        }
        if ((0, pL.n)("renderlite")) try {
          const {
            startRenderLite: OO
          } = await Promise.all([EO.e(329), EO.e(65)]).then((() => EO(55424)));
          nQ = OO(hO)
        } catch (xy) {
          console.warn("The renderlite debug topic didn't load", xy)
        }
        if ((0, pL.n)("stall")) try {
          const {
            startStallDebug: OO
          } = await EO.e(74).then((() => EO(55432)));
          dQ = OO()
        } catch (xy) {
          console.warn("The stall debug topic didn't load", xy)
        }
        if ((0, pL.n)("spawn")) try {
          const {
            SpawnDebug: OO
          } = await EO.e(73).then((() => EO(55438)));
          BQ = new OO({
            position: OO => {
              const yO = (0, MO.i)();
              return !(null === yO || void 0 === yO || !yO.isCoreRunning) && yO.api.readPosition(yO.api.localId, OO)
            },
            chunkLoaded: (OO, yO, EO) => {
              var kO, LO;
              return null !== (kO = null === (LO = (0, MO.i)()) || void 0 === LO ? void 0 : LO.chunks.isLoaded(OO, yO, EO)) && void 0 !== kO && kO
            }
          })
        } catch (xy) {
          console.warn("The spawn debug topic didn't load", xy)
        }
        if ((0, pL.n)("playercount")) try {
          const {
            startPlayerCountDebug: OO
          } = await Promise.all([EO.e(330), EO.e(62)]).then((() => EO(55442)));
          OO()
        } catch (xy) {
          console.warn("The playercount debug topic didn't load", xy)
        }
        if ((0, pL.n)("renderprobe")) try {
          const {
            startRenderProbe: OO
          } = await EO.e(66).then((() => EO(55449)));
          OO(hO)
        } catch (xy) {
          console.warn("The renderprobe debug topic didn't load", xy)
        }
        if ("webgl" === (null === hO || void 0 === hO ? void 0 : hO.backend) && lQ && "address" !== ey.s.reason) {
          const OO = (0, Fz.e)(hO);
          null !== OO && (0, My.e)(OO)
        }
        const tO = null !== (kO = null === hO || void 0 === hO ? void 0 : hO.backend) && void 0 !== kO ? kO : null;
        PH.adapter = null !== (LO = null === hO || void 0 === hO ? void 0 : hO.adapter) && void 0 !== LO ? LO : null, PH.boundAtMs = null, PH.indirectHangs = null, PH.restoresSkipped = null;
        const gO = !(0, Vk.Mb)();
        null === hO || (0, Vk.Q)(hO.reason) || console.info(`${jd} drawing with ${hO.backend}: ${hO.reason}`);
        const bO = (0, Zn.F)();
        oO("previews"), UB(!0), (0, MO.q)((OO => {
          try {
            null !== tO && (MH = OO.startSkyFeed, hV(), function(OO) {
              var yO, EO;
              AH = OO.rasterText, FH = OO.setTextLocalPlayer, OO.setTextLocalPlayer(null !== (yO = null === (EO = cH) || void 0 === EO ? void 0 : EO.info.playerDbId) && void 0 !== yO ? yO : null), eH = OO.drainTextRerasters, SH = OO.loadTextIcons, OO.warmText((() => VQ)), OO.textChanged(WH), VQ && setTimeout(SH, 0)
            }(OO), OQ = OO.startShellAnalytics, cV())
          } finally {
            IQ || (HQ = OO.followMenuPrefs({
              setSoundPrefs: Th,
              setEnvPrefs: uh,
              setUiPrefs: lh,
              setLookPrefs: qh
            }), QQ = OO.watchTouchWalkKeys(MO.i))
          }
        })), (0, MO.k)(hB).catch((OO => {
          console.warn(`${jd} the game code did not load: a join asks again`, OO)
        }));
        const DO = (0, Zn.r)(hO);
        let UO, RO;
        DO.catch((() => {}));
        const KO = (0, Mk.e)();
        "loading" === (0, Yy.B)() && (lO(), oO("load"));
        try {
          const OO = null === tO ? null : await (await AQ()).pagePreviews().beginSession();
          UO = function(OO) {
              const yO = null !== OO && void 0 !== OO ? OO : document.createElement("canvas");
              yO.id = "wasm-game-canvas", (0, Nn.o)();
              const EO = (0, xE.f)(),
                kO = (0, xE.h)(EO);
              yO.style.cssText = "position:absolute;top:0;left:0;display:block;touch-action:none;outline:none;background:#000", (0, xn.f)(yO, kO), (0, xE.b)(yO, EO), yO.width = kO.bufferWidth, yO.height = kO.bufferHeight;
              const LO = document.createElement("div");
              return LO.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;overflow:hidden", LO.append(yO), vh(LO, TQ), uQ = LO, document.body.append(LO), yO
            }(OO), RO = NL(UO, KO, "webgl" === tO, null === OO && null === (0, Zn.N)()), qQ = {
              surface: RO,
              backend: tO
            }, oQ.watch(RO, Et), iQ.watch(RO, Et),
            function(OO) {
              if (tt.has(OO)) return;
              tt.add(OO), OO.addEventListener("webglcontextlost", (() => {
                var yO;
                if (!Vt(OO)) return;
                const EO = null !== wH && eV(),
                  kO = null === (yO = window.bloxdRenderDebug) || void 0 === yO ? void 0 : yO.vaos;
                setTimeout((() => {
                  var OO, yO, LO, zO, nO;
                  null === (OO = nQ) || void 0 === OO || OO.glContextLost(EO, kO, null !== (yO = null !== (LO = !1 === (null === (zO = dB) || void 0 === zO ? void 0 : zO.isStopped) ? dB.addDistanceInUse() : null) && void 0 !== LO ? LO : null === (nO = ht()) || void 0 === nO ? void 0 : nO.horizontal) && void 0 !== yO ? yO : null)
                }), 0)
              }))
            }(RO);
          const yO = RO;
          sQ.watch(RO, (() => Vt(yO)))
        } catch (Ny) {
          return qO("fetch"), await pt({
            site: ud,
            error: Ny
          }, (() => {
            (0, Nk.showUnsupported)((0, oy.w)("fetch"), Ld.e.fetch, `the previews did not load: ${String(Ny)}`)
          })), null
        }
        let cO;
        lO(), oO("loading" === (0, Yy.B)() ? "load" : "build");
        try {
          cO = await DO
        } catch (Ny) {
          return qO("fetch"), await pt({
            site: ud,
            error: Ny
          }, (() => {
            (0, Nk.showUnsupported)((0, oy.w)("fetch"), Ld.e.fetch, `the ${null!==tO&&void 0!==tO?tO:"client"} build did not load: ${String(Ny)}`)
          })), null
        }
        const FO = (0, Zn.n)(),
          ZO = !FO && !0 !== aO.k.getItem(sd),
          sO = !FO && "loading" === (0, Yy.B)();
        oO("load"), await (0, vn.b)(cO, {
          reloadFailedDownload: ZO
        }), sO && !(0, Yy.R)() && await (0, vn.b)(cO, {
          reloadFailedDownload: ZO
        });
        let TO = !1,
          uO = !1;
        const xO = (0, Yy.s)();
        if (!(0, Yy.R)() && ("compile" === xO || "instantiate" === xO) && (0, Yy.O)()) {
          const OO = (0, Yy.i)();
          console.warn(`${jd} the wasm client did not ${xO} here (${OO}): loading it again`);
          const yO = await async function(OO) {
            let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Jn,
              EO = !1,
              kO = 0;
            for (const LO of yO) {
              if (!OO.retryable()) break;
              if (OO.outOfMemory() && (EO = !0, "spent" === OO.stepDownMemory())) return {
                recovered: !1,
                tries: kO,
                outOfMemory: EO,
                spent: !0
              };
              if (await OO.sleep(LO), kO++, await OO.retry()) return {
                recovered: !0,
                tries: kO,
                outOfMemory: EO,
                spent: !1
              }
            }
            return EO ||= OO.outOfMemory(), {
              recovered: !1,
              tries: kO,
              outOfMemory: EO,
              spent: !1
            }
          }({
            sleep: OO => (0, HE.d)(OO),
            outOfMemory: () => (0, yk.c)((0, Yy.o)()),
            retryable: Yy.O,
            stepDownMemory: () => "instantiate" !== (0, Yy.s)() || !HV() || (0, Tk.r)() ? "none" : "halve" === (0, Tk.n)() ? "halved" : "spent",
            retry: vn.d
          });
          TO = yO.outOfMemory, uO = yO.spent;
          const {
            tries: EO,
            recovered: kO
          } = yO, LO = kO ? OO : (0, Yy.i)();
          (0, Nk.reportLoadRecovery)({
            step: "load",
            stage: xO,
            oom: TO,
            outcome: kO ? "recovered" : "gaveUp",
            tries: EO,
            detail: LO
          })
        }
        fO ??= performance.now();
        const NO = VB;
        if (!(0, Yy.R)()) {
          (0, Yy.Q)() && "compile" !== xO && "instantiate" !== xO && aO.k.setItem(sd, !0);
          const OO = (0, Yy.s)();
          if (qO("instantiate" === OO || null === OO ? `instantiate_${iO((0,Yy.o)())}` : OO), "call" === OO) dt({
            site: wk.z,
            error: (0, Yy.o)(),
            header: null
          }, NO);
          else {
            const yO = null !== OO && void 0 !== OO ? OO : "instantiate",
              EO = () => {
                (0, Nk.showUnsupported)((0, oy.w)(yO), Ld.e[yO], (0, Yy.i)())
              },
              kO = "compile" === xO || "instantiate" === xO ? xO : OO;
            if ("compile" === kO || "instantiate" === kO) {
              const OO = TO || (0, yk.c)((0, Yy.o)());
              if (lQ && (OO && HV() ? !uO && "spent" !== (0, Tk.n)(Date.now(), !0) : (0, ey.l)())) {
                const yO = (0, Yy.i)();
                return (0, Nk.reportLoadReload)((0, oy.w)(kO), Ld.e[kO], yO), BV(`the wasm client ${OO?"ran out of memory to":"did not"} ${kO} here (${yO})`), null
              }(0, Nk.showUnsupported)(OO ? "memory" : (0, oy.w)(kO), Ld.e[kO], (0, Yy.i)())
            } else if ("fetch" === yO) {
              const OO = [cO.url().href, Wy.g.url().href];
              await pt({
                site: ud,
                error: (0, Yy.i)(),
                urls: OO
              }, (() => {
                EO()
              }))
            } else EO()
          }
          return null
        }
        0 === rQ && (0, ay.F)(cO.url()) && (0, Nk.reportUnstreamedCoreLoad)();
        const IO = (0, Yy.D)();
        let XO, CO = NO;
        oO("core");
        try {
          CO = {
            ...NO,
            wasm: IO.cV()
          };
          const {
            lV: OO
          } = cO.bindings, yO = OO.qP();
          if (yO !== SE.w) return qO("core_other"), dt({
            site: wk.b,
            error: `core ABI ${yO}, page ABI ${SE.w}`,
            header: null
          }, CO), null;
          const [EO, kO] = (0, SE.Ce)();
          XO = new OO(EO, kO), XQ = XO
        } catch (Ny) {
          return qO(`core_${iO(Ny)}`), dt({
            site: wk.b,
            error: Ny,
            header: null
          }, CO), null
        }
        qO("ok"), VB = CO, tB = cO.bindings;
        const PO = new wk.i(XO, Yy.w, {
          onCrash: OO => {
            var yO;
            null === (yO = nQ) || void 0 === yO || yO.crashed(OO),
              function(OO, yO, EO, kO) {
                if ("webgpu" !== yO || (0, Zn.i)()) return !1;
                const LO = function(OO) {
                  if (OO.site === wk.e && (0, Vk.G)(OO.error)) return "frames_refused";
                  return OO.site === od && (0, Vk.J)(OO.error) ? "start_failed" : null
                }(OO);
                if (null === LO) return !1;
                if (null !== (0, Vk.Eb)(LO, kO, (0, gk.e)(OO.error))) return (0, Nk.countRenderLost)(LO, OO.error, PH), !1;
                return bE.F.reloaded(null, !1), (0, Nk.reportRenderReload)("webgpu", "start_failed" === LO ? 0 : 1, EO, {
                  cause: LO,
                  error: OO.error,
                  context: PH,
                  session: gt(null)
                }), pV(), !0
              }(OO, tO, CO, gO) || dt(OO, CO)
          },
          onNetEvent: ZV,
          onReconnectGrace: Sh,
          onJoinPreloadEnded: eh,
          onCoreErrors: (OO, yO) => {
            var EO, kO;
            OO.some((OO => {
              let {
                code: yO
              } = OO;
              return yO === SE.G.RenderDeviceLost
            })) && ((0, Zn.B)(), (0, DE.h)(), sQ.deviceLost(), "webgpu" === tO && ((0, gk.g)(rH), bE.F.lost())), null === (EO = nQ) || void 0 === EO || EO.coreErrors(OO);
            const LO = () => {
              (0, Nk.reportCoreErrors)(OO, yO, CO, ((OO, yO) => {
                var EO, kO, LO;
                return OO === SE.G.EnvUnknownSky ? (0, Nk.unknownSkyWords)(OE.e.get("skyBox")) : OO === SE.G.RenderDeviceLost ? (0, Nk.deviceLossWords)(yO, PH.boundAtMs) : (0, TE.o)(null === (EO = rH) || void 0 === EO ? void 0 : EO.zW(OO, yO), null !== (kO = null === (LO = aB) || void 0 === LO ? void 0 : LO.implInJoinedGame()) && void 0 !== kO ? kO : null)
              }))
            };
            OO.some((OO => {
              let {
                code: yO
              } = OO;
              return yO === SE.G.EnvUnknownSky
            })) ? queueMicrotask(LO) : LO(), null === (kO = aB) || void 0 === kO || kO.coreErrors(OO)
          },
          onRenderReload: (OO, yO, EO) => {
            ! function(OO, yO, EO, kO, LO, zO) {
              var nO;
              if ((0, Zn.i)()) return;
              const dO = yO === SE.ed.WEBGPU,
                BO = kO === SE.ed.PIPELINE_FAILED ? "pipeline_failed" : "lost",
                HO = kO === SE.ed.RESTORE_LOST,
                QO = dO && (0, bE.n)(PH.adapter, EO, "lost" === BO, HO),
                hO = (0, gk.l)(rH);
              null === (nO = nQ) || void 0 === nO || nO.reload(dO, EO, BO, null === hO || void 0 === hO ? void 0 : hO.message);
              const tO = dO ? (0, Vk.Eb)(BO, LO, hO) : null;
              if (null !== tO) {
                (0, Nk.countRenderLost)(BO, hO, PH);
                const yO = void 0 === hO ? "" : ` (${hO.message})`;
                return void OO.crash(Nk.RENDER_RELOAD_SITE, new Error(`${(0,Nk.renderReloadMessage)("webgpu",BO,EO)} and ${tO}${yO}`))
              }
              const gO = dO ? "webgpu" : "webgl1" === zO ? "webgl1" : "webgl";
              "lost" === BO && (0, Zn.B)();
              if (!dO) {
                if (oQ.gaveUp(), !(0, ey.l)()) {
                  (0, Nk.countRenderLost)(BO, hO, PH);
                  const yO = void 0 === hO ? "" : ` (${hO.message})`;
                  return void OO.crash(Nk.RENDER_RELOAD_SITE, new Nk.GraphicsLostError(`${(0,Nk.renderReloadMessage)(gO,BO,EO)} and ${ey.d}${yO}`))
                }
                console.warn(`${jd} the GL render device's recovery gave up: the tab reloads once more onto the wasm client`)
              }(0, Nk.reportRenderReload)(gO, EO, VB, {
                from: "game",
                cause: BO,
                restoreLost: HO,
                adapterRemembered: QO,
                error: hO,
                context: PH,
                session: gt(OO.sunShadowsHeld())
              }), (0, Zn.v)();
              const wO = (0, VO.d)();
              let bO = !1;
              const DO = () => {
                bO || (bO = !0, dO && "lost" !== BO ? pV() : iQ.reload(pV, dO))
              };
              let UO = null;
              const RO = (0, VO.s)((() => {
                null !== UO && clearTimeout(UO), wO ? setTimeout(DO, JV) : DO()
              }));
              !bO && wO && (UO = setTimeout((() => {
                RO(), DO()
              }), vV))
            }(PO, OO, yO, EO, gO, tO)
          },
          onEnvEvent: OO => {
            var yO;
            OO.kind === SE.V.SkyImages ? null === (yO = xB) || void 0 === yO || yO.onEvent(OO.payload) : OO.kind === SE.V.EnvLighting && (NB = 1 === OO.payload[0])
          },
          onImages: OO => {
            var yO;
            null === (yO = IB) || void 0 === yO || yO.onEvent(OO)
          },
          onModelRequest: OO => {
            var yO;
            null === (yO = TB) || void 0 === yO || yO.request(OO)
          },
          onModelTaken: (OO, yO) => {
            var EO;
            null === (EO = TB) || void 0 === EO || EO.taken(OO, yO)
          },
          onTerrainTexturesWanted: () => {
            queueMicrotask((() => {
              ! function(OO, yO) {
                const EO = QB;
                if (null === EO || OO.isStopped) return;
                EO.restore((OO => {
                  (0, Nk.reportTerrainTextureFailure)(OO, yO)
                })).then((yO => {
                  !1 !== yO || OO.isStopped ? !0 === yO && console.info(`${jd} terrain textures handed over again after the renderer lost them`) : console.warn(`${jd} the terrain textures couldn't be handed over again: the terrain draws blank`)
                }))
              }(PO, CO)
            }))
          },
          onKeepAlive: OO => {
            const yO = null === wH ? void 0 : bH.get(wH);
            void 0 !== yO && jz(yO, OO)
          },
          onSends: () => {
            ! function(OO) {
              const yO = performance.now();
              if (OO.forEachNetOut(Ot), AV(OO), (0, wk.Q)(OO, {
                  worldgen: fB,
                  mesh: JB
                }), null !== LQ) try {
                LQ.sendsWent(OO, yO, performance.now())
              } catch (Ny) {
                GV(Ny)
              }
            }(PO)
          }
        }, "webgpu" === tO);
        if (dB = PO, null === (zO = qE.wasmNetReady) || void 0 === zO || zO.call(qE, (() => PO.isStopped ? 0 : PO.netKeptFrames)), null !== OO) {
          PO.setAntiCheatProbes(Fd(Yy.w, OO.checks)), OO.watchHeld(Gd.CoreFrame, (() => PO.frame)), OO.watchHeld(Gd.GlueFrame, (() => XO.frame));
          const yO = function(OO, yO) {
            const EO = new fd(yO);
            let kO = !1;
            EO.xh(OO.xh());
            const LO = (0, pz.cb)((() => {
              EO.xh(OO.xh())
            }), Zd);
            let zO = 6 * (0, pz.W)() | 0;
            const nO = () => {
              ++zO < 6 || (zO = 0, OO.checks.stackCheck() && (kO = !0))
            };
            (0, wd.h)(nO);
            const dO = () => {
              const yO = OO.checkPadCall();
              0 !== yO && EO.setFlags(yO)
            };
            return (0, gd.i)(dO), {
              onSend: nO,
              beforeFrame: () => {
                kO && EO.originStackHit() && (kO = !1)
              },
              onEvent: yO => {
                const kO = OO.checkEvent(yO);
                EO.value(SE.h.ProbeUsedProp, OO.usedProp()), 0 !== kO && EO.setFlags(kO)
              },
              stop: () => {
                (0, pz.db)(LO), (0, wd.d)(nO), (0, gd.f)(dO)
              }
            }
          }(OO, ((OO, yO, EO) => {
            let kO = !1;
            return Kt(PO, (() => {
              kO = PO.rings.input.writeRecord(SE.zb.AntiCheat, OO, yO, EO, 0)
            })), kO
          }));
          PO.isStopped ? yO.stop() : iB = yO
        }
        Md = (OO, yO, EO) => PO.rings.cmd.writeCmd(OO, yO, EO), OB = OO => PO.rings.cmd.growForCmd(OO), BH = !1, hV(), (0, MO.s)(PO, {
          core: XO,
          memory: Yy.w,
          staleOr: (OO, yO, EO, kO) => pt({
            site: OO,
            error: yO
          }, EO, kO),
          reportReplayFault: (OO, yO) => {
            (0, Nk.reportReplayFault)(OO, yO, VB)
          },
          reportCameraFault: OO => {
            (0, Nk.reportCameraDirectorFault)(OO, VB)
          },
          audio: hB,
          options: OE.e,
          onNetEvent: ZV,
          sessionInfo: OO => {
            var yO;
            return (null === (yO = cH) || void 0 === yO ? void 0 : yO.conn) === OO ? cH.info : null
          },
          onEventOverflow: Fh,
          replayShaderPack: OO => {
            var yO;
            null === (yO = aB) || void 0 === yO || yO.replay(OO)
          },
          hasPackModel: OO => {
            var yO, EO;
            return null !== (null !== (yO = null === (EO = VV()) || void 0 === EO ? void 0 : EO.modelUrl(OO)) && void 0 !== yO ? yO : null)
          },
          connectionSuspended: () => {
            var OO, yO;
            return null !== (OO = null === (yO = GH) || void 0 === yO ? void 0 : yO.resume.isResuming()) && void 0 !== OO && OO
          },
          beforeWrite: () => (!kH && PO.rings.net.cursor > 0 && sV(PO, !1, "all"), !PO.isStopped),
          beforeOp: () => (!kH && PO.netWrittenSinceFrame > 0 && sV(PO, !1, "budget"), !PO.isStopped)
        }), (0, SO.M)({
          lockPointer: () => {
            if (!rL(UO)) return !1;
            try {
              Promise.resolve(UO.requestPointerLock()).catch((() => {}))
            } catch {
              return !1
            }
            return !0
          },
          unlockPointer: () => {
            (0, sy.b)()
          },
          leaveGame: () => {
            ch()
          },
          canvas: () => UO
        }), lB = (0, SO.C)((() => {
          var OO;
          const yO = (0, MO.i)();
          null === (OO = (0, MO.p)()) || void 0 === OO || OO.followCursorAim(!0 === (null === yO || void 0 === yO ? void 0 : yO.isSessionLive) ? yO : null)
        })), VH && PO.setUiPrefs(VH);
        tH && PO.setEnvPrefs(tH);
        gH && PO.setLookPrefs(gH);
        const rO = Tn ? un(Tn.preventMovement) : null;
        rO && oh(rO);
        const WO = (0, Tk.h)(),
          AO = (0, Tk.c)(PO, WO);
        sB = WO.basis, (0, OL.f)((0, Ck.e)(null === AO ? null : (0, lk.p)(AO), (0, Ck.i)())), jB = AO;
        const eO = Py();
        let Oy = 1 / 0,
          yy = !0,
          Ey = WO.shedFootprintBytes;
        const ky = new Cz.c(eO, (() => XO.Bt()), (OO => {
          PO.crash(wk.r, OO)
        }));
        pB = ky, mB = ky, (0, rk.l)(Dt), null !== AO && ky.setCeiling(Math.min((0, Cz.h)(AO), Oy, (0, Tk.l)()));
        if (yy) {
          ky.setShed((OO => {
            const yO = PO.shedMemory("joinReserve" !== OO && "gcPressure" !== OO);
            return null !== yO && (null === jB || yO < jB) && (jB = yO, (0, OL.f)((0, Ck.e)((0, lk.p)(yO), (0, Ck.i)()))), yO
          }), ((OO, yO, EO) => {
            1 === yO ? (0, Nk.reportMemoryShed)(OO, EO, VB) : console.warn(`${jd} wasm memory: shed again (${OO}): shed ${yO}`, EO.wasmMemoryShed)
          }), (() => PO.addDistanceInUse()));
          const OO = (0, Vk.nb)(IO),
            yO = new An.b(Ey, {
              storedChunks: () => XO.dW(),
              gpuBytes: () => {
                var yO;
                return null !== (yO = null === OO || void 0 === OO ? void 0 : OO.wW()) && void 0 !== yO ? yO : 0
              },
              jsHeapBytes: An.k,
              jsHeapFloorBytes: (0, An.j)((0, ek.d)())
            });
          ky.setFootprint(yO),
            function(OO) {
              Hn = OO, Qn = null
            }({
              footprint: () => {
                var OO, EO;
                return null !== (OO = null === (EO = yO.last()) || void 0 === EO ? void 0 : EO.totalBytes) && void 0 !== OO ? OO : null
              },
              sheds: () => ky.shedCount
            }), (0, Sk.g)("wasm", ky, zt)
        }
        window.addEventListener("pagehide", Rt), document.addEventListener("visibilitychange", uV), window.addEventListener("pagehide", qV), window.addEventListener("pagehide", mV), window.addEventListener("pagehide", jV), !1;
        const [Ly, zy] = (0, Xk.g)(), ny = Vn();
        hQ = (0, Ck.l)((OO => {
          const yO = (0, Ck.r)(OO, (0, Ck.i)());
          ny.setTarget(yO);
          const EO = (0, dn.j)(yO, ny.distanceCeiling());
          return PO.setChunkAddDistance(EO.horizontal, EO.vertical)
        }), {
          horizontal: Ly,
          vertical: zy
        }), PO.setAmbientOcclusion(!0 !== aO.i.getItem("disableAmbientOcclusion")), PO.setPoseLod(!0 !== aO.i.getItem(YO.P)), PO.setReleaseHiddenDayNight(function(OO, yO) {
          return "ios" === OO || "rust_webgl1" === yO
        }((0, Wk.pageOperatingSystem)(), (0, Zn.I)())), PO.setDebugLog(SE.K.Look, !0), PO.setDebugLog(SE.K.CameraSet, !0), (0, Sn.startLookDebug)("wasm", {
          look: () => PO.takeDebugLog(SE.K.Look),
          cameraSets: () => PO.takeDebugLog(SE.K.CameraSet)
        }), (0, pL.n)("remesh") && (PO.setDebugLog(SE.K.Remesh, !0), dy = () => PO.takeDebugLog(SE.K.Remesh), kd = new Ed((0, Mn.q)(), dy));
        var dy;
        const By = function(OO, yO, EO, kO) {
          const LO = new tz,
            zO = OO => aO.i.getItem(OO);
          LO.sync(zO, yO), (0, RE.J)();
          const nO = (0, BO.n)("customBindingsChanged", (() => {
            LO.sync(zO, yO)
          }));
          (0, BL.p)(yO);
          const dO = new Set,
            HO = (0, SO.C)((() => {
              var OO;
              dO.size > 0 && (0, HL.m)() && !0 === (null === (OO = (0, MO.i)()) || void 0 === OO ? void 0 : OO.localPlayerAlive()) && BO.l.Bh("usedKeyboard")
            })),
            QO = Lz.b.heldSizer((() => (0, xE.k)(OO))),
            hO = Ez(OO, yO, {
              prevents: OO => LO.prevents(OO) && !(0, HL.F)(),
              keyPressed: OO => {
                LO.moves(OO) && (dO.add(OO), (0, HL.m)() ? BO.l.Bh("usedKeyboard") : nL.k && (0, cy.l)(cy.e.get("gameState")) && !(0, HL.s)() && BO.l.Bh(wO.I))
              },
              keyReleased: OO => {
                dO.delete(OO)
              },
              keysReleased: () => {
                dO.clear()
              },
              resized: () => {
                wz.n.measure(OO.getBoundingClientRect()), (0, zz.m)()
              },
              sizeCanvas: QO,
              watchRenderScale: yO => {
                const EO = (0, xE.m)(OO, yO),
                  kO = Lz.b.onRelease(yO),
                  LO = kz.b.onRelease(yO);
                return () => {
                  EO(), kO(), LO()
                }
              },
              coverHeld: () => kz.b.isHeld(),
              touchStarting: () => {
                wz.n.measure(OO.getBoundingClientRect())
              },
              viewShown: EO,
              touchUiShown: () => cy.e.get("isTouchScreen"),
              ctrlCombosAreGames: HL.m,
              inspect: (OO, yO, EO) => {
                LO.checks(yO, EO) && kO(OO)
              },
              canLock: () => rL(OO)
            }),
            VO = (0, Zk.d)(yO);
          return () => {
            nO(), HO(), (0, BL.p)(null), VO(), hO()
          }
        }(UO, ((OO, yO, EO, kO, LO) => {
          Kt(PO, (() => {
            PO.rings.input.writeRecord(OO, yO, EO, kO, LO)
          })), !LH && (0, cz.g)(OO, LO) && (0, cz.e)((() => {
            dB !== PO || IQ || PO.isStopped || !SV() || sV(PO, !1, "budget", !1)
          }))
        }), (() => TQ), (OO => {
          var yO;
          null === (yO = iB) || void 0 === yO || yO.onEvent(OO)
        }));
        if (PO.isStopped) return By(), null;
        FB = By;
        const Hy = () => !PO.isStopped && !NQ;
        if (PO.isStopped) return null;
        aQ = (0, Yy.Z)((() => {
          "call" === (0, Yy.s)() && PO.crash(wk.z, (0, Yy.o)())
        }));
        const Qy = (0, wk.U)(PO.rings.worker, (() => {
          sV(PO, !1, document.hidden ? "all" : "budget")
        }));
        fB = function(OO, yO, EO) {
          return ct().then((OO => {
            let {
              prefetchWorldgenWorker: yO
            } = OO;
            yO()
          }), (() => {})), new Qd({
            module: (0, Yy.z)(),
            decodeSettings: OO => {
              const yO = (0, MO.p)();
              if (null === yO) throw new Error("no game code to decode the world-gen seed with");
              return yO.decodeMapSettings(OO)
            },
            loadWorker: Ft,
            onMapWithoutWorldgen: () => {
              ft((OO => {
                let {
                  stopWorldgenWorkerPrefetch: yO
                } = OO;
                yO()
              }))
            },
            onLoadFailed: OO => {
              (0, Nk.reportWorldgenLoadFailure)(OO, VB)
            },
            onWorkerLost: (OO, yO) => {
              !async function(OO, yO, EO) {
                const kO = OO === dd || OO.startsWith(Bd);
                if (!kO || yO) return void EO.Dh(kO);
                const LO = () => {
                  EO.Dh(!0)
                };
                let zO;
                try {
                  zO = await EO.scriptUrl()
                } catch {
                  return void LO()
                }
                await EO.staleOr({
                  site: wk.J,
                  error: new Error(`a world-gen worker's load failed (${OO}): ${zO}`),
                  urls: [zO]
                }, LO)
              }(OO, yO, {
                scriptUrl: async () => {
                  const {
                    worldgenWorkerScriptUrl: OO
                  } = await ct();
                  return OO()
                },
                staleOr: (OO, yO) => pt(OO, yO, {
                  stillWanted: EO
                }),
                Dh: yO => {
                  (0, Nk.reportWorldgenWorkerLost)(OO, yO, VB, {
                    build: (0, Zz.h)(),
                    ageMs: (0, Pk.A)()
                  })
                }
              })
            },
            onStartTimeout: OO => {
              (0, Nk.reportWorkerStartTimeout)(wk.J, OO, VB)
            },
            onGaveUp: OO => {
              (0, Nk.reportWorldgenGaveUp)(OO, VB)
            },
            onMemoryStats: OO => {
              var yO;
              null === (yO = pB) || void 0 === yO || yO.noteWorldgen(OO)
            },
            onMemoryGone: () => {
              var OO;
              null === (OO = pB) || void 0 === OO || OO.worldgenGone()
            },
            write: (EO, kO, LO, zO, nO) => {
              Kt(OO, (() => {
                OO.rings.worker.writeWorkerRecord(EO, kO, LO, 0, zO, nO) || OO.crash(wk.J, `a world-gen record of kind ${kO} did not fit the worker-in ring`)
              })), yO()
            }
          })
        }(PO, Qy, Hy), JB = function(OO, yO) {
          return new Yz({
            module: (0, Yy.z)(),
            loadWorkers: async () => {
              const [{
                createMeshWorker: OO
              }, yO] = await Promise.all([EO.e(55).then((() => EO(55498))), Promise.resolve().then((() => EO(92))).then((OO => {
                let {
                  isMobile: yO
                } = OO;
                return yO()
              }), (() => !1))]);
              return {
                create: OO,
                count: (0, hE.d)(yO),
                maxKeptLightStates: yO || (0, QE.n)() ? 1 : void 0
              }
            },
            write: (EO, kO, LO, zO, nO, dO) => {
              (0, zz.j)(), Kt(OO, (() => {
                OO.rings.worker.writeWorkerRecord(EO, kO, LO, zO, nO, dO) || OO.crash(wk.u, `a meshing record of kind ${kO} did not fit the worker-in ring`)
              })), yO()
            },
            onWorkerLost: OO => {
              (0, Nk.reportWorkerLost)(wk.u, OO, VB)
            },
            onLightFault: (OO, yO) => {
              (0, Nk.reportLightFault)(OO, yO, VB)
            },
            onStartTimeout: OO => {
              (0, Nk.reportWorkerStartTimeout)(wk.u, OO, VB)
            },
            onMemoryStats: (OO, yO) => {
              var EO;
              null === (EO = pB) || void 0 === EO || EO.noteMeshWorker(OO, yO)
            },
            onMemoryGone: OO => {
              var yO;
              null === (yO = pB) || void 0 === yO || yO.meshWorkerGone(OO)
            },
            fail: (yO, EO) => {
              const kO = () => {
                OO.crash(wk.u, void 0 === EO ? yO : new Error(yO, {
                  cause: EO
                }))
              };
              void 0 !== EO ? pt({
                site: wk.u,
                error: EO
              }, kO) : kO()
            }
          })
        }(PO, Qy), Gh();
        const hy = (0, nn.m)(dE.clientSideServerUrls.staticUrl, {
            onTableFailed: OO => {
              pt({
                site: Nk.MODEL_FEED_SITE,
                error: OO
              }, (() => {}), {
                stillWanted: Hy
              })
            },
            packUrl: OO => {
              var yO, EO;
              return null !== (yO = null === (EO = VV()) || void 0 === EO ? void 0 : EO.modelUrl(OO)) && void 0 !== yO ? yO : null
            }
          }),
          Vy = function(OO, yO, EO) {
            const kO = EO => {
              var kO, LO;
              return null !== (kO = null === (LO = yO()) || void 0 === LO ? void 0 : LO.drawnUrl(EO)) && void 0 !== kO ? kO : OO.url(EO)
            };
            return (0, Ln.n)((0, rz.l)(kO), EO)
          }(hy, (() => TB), VV),
          ty = ny.sessionPace(),
          gy = new rz.d(Vy, (OO => {
            console.warn(`${jd} image ${OO.key.kind}:${OO.key.index}:${OO.key.word} failed`, OO.error)
          }), {
            pace: ty
          });
        IB = gy, YB = new yn(PO, Vy, ((OO, yO) => {
          void 0 === yO ? console.warn(`${jd} ${OO}`) : gV(OO, yO)
        }));
        const wy = new kn.h(hy, function(OO, yO) {
          let kO = !1,
            LO = null,
            zO = null;
          const nO = {
              onUnavailable: (EO, kO) => {
                zO ??= pt({
                  site: Nk.MODEL_POOL_SITE,
                  error: EO,
                  urls: kO
                }, (() => {
                  (0, Nk.reportModelPoolFailure)(EO, OO)
                }), {
                  stillWanted: yO
                })
              },
              onWorkerLost: yO => {
                (0, Nk.reportWorkerLost)(Nk.MODEL_POOL_SITE, yO, OO)
              },
              onModuleRetry: (yO, EO) => {
                (0, Nk.reportModelsModuleRetry)(yO, EO, OO)
              }
            },
            dO = EO.e(57).then((() => EO(55503))).then((OO => {
              let {
                pageModelPool: yO
              } = OO;
              if (kO) return null;
              const EO = yO(nO);
              return LO = EO.unlisten, uB = EO.pool, Gh(), EO.pool
            }), (OO => (kO || nO.onUnavailable(OO, void 0), null)));
          return qB = () => {
            var OO;
            kO = !0, null === (OO = LO) || void 0 === OO || OO(), uB = null
          }, (OO, yO) => dO.then((EO => {
            var kO;
            return null !== (kO = null === EO || void 0 === EO ? void 0 : EO.build(OO, yO)) && void 0 !== kO ? kO : (0, tn.p)(OO, "the model workers did not load")
          })).then((OO => null !== zO && (0, tn.i)(OO) ? zO.then((() => OO)) : OO))
        }(CO, Hy), (OO => {
          OO.startup ? (kt(), pt({
            site: Nk.MODEL_FEED_SITE,
            error: OO.error,
            urls: "" === OO.url ? void 0 : [OO.url]
          }, (() => {
            (0, Nk.reportModelFailure)(OO, CO)
          }))) : (0, Nk.reportModelFailure)(OO, CO)
        }), {
          pace: ty,
          onWritten: (OO, yO) => {
            gy.glbWritten(OO, yO)
          },
          onTaken: (OO, yO) => {
            gy.glbTaken(OO, yO)
          },
          onPackFileFailed: (OO, yO) => {
            console.warn(`${jd} the texture pack's model file ${OO} failed: the shipped one loads`, yO)
          }
        });
        TB = wy;
        const by = new Sz.d(PO);
        QB = by, by.swap((OO => {
          const yO = () => {
            (0, Nk.reportTerrainTextureFailure)(OO, CO)
          };
          if (VQ) return void yO();
          const EO = () => !VQ,
            kO = null === OO.url ? void 0 : [OO.url];
          pt({
            site: wk.F,
            error: OO.error,
            urls: kO
          }, yO, {
            stillWanted: EO
          })
        })).then((OO => {
          null !== OO && (OO || PO.isStopped || console.warn(`${jd} the core refused the terrain textures: terrain draws untextured`), WB(PO))
        }));
        const Dy = new AE(PO, ((OO, yO) => {
          console.warn(`${jd} ${OO}`, ...void 0 === yO ? [] : [yO])
        }));
        Dy.feed(), null !== tO && function(OO, yO, kO, LO, zO, nO) {
          let dO = null,
            HO = null,
            QO = !1;
          const hO = {
            textures: null,
            stop: () => {
              var OO, yO;
              QO = !0, null === (OO = HO) || void 0 === OO || OO(), null === (yO = dO) || void 0 === yO || yO(), zn.c.setSettled(null), null !== tB && Lh.clear(tB)
            }
          };
          HB = hO, HO = wV().follow((HO => {
            null !== HO && Promise.all([EO.e(285), EO.e(60)]).then((() => EO(55459))).then((EO => {
              let {
                PackTextures: VO
              } = EO;
              if (QO || OO.isStopped) return;
              const tO = new VO({
                feed: HO,
                terrain: yO,
                backend: kO,
                stopped: () => OO.isStopped,
                landed: () => {
                  WB(OO)
                },
                packSwapped: () => {
                  (0, Ln.l)(LO), nO.feed((() => async function(OO) {
                    const yO = null === OO ? null : await OO.averageColours;
                    return null === yO ? eE() : WE(yO)
                  }(tO.assets))), (0, En.l)(tO.files()), zO.refresh().then((OO => {
                    null !== OO && console.info(`${jd} texture pack models: ${OO.resent} of ${OO.delivered} files written again, ${OO.refetched} refetched`)
                  }))
                },
                settled: (OO, yO, EO) => {
                  var kO;
                  (zn.c.setSettled({
                    state: OO,
                    files: yO
                  }), function(OO, yO, EO) {
                    const kO = null === OO.gameSource && (0, Ik.g)(OO.pack);
                    if (null === yO) return;
                    const LO = (0, xk.f)(yO.error),
                      zO = kO ? "settings" : yO.source;
                    BO.l.Bh(xk.b, {
                      failure: LO,
                      source: zO,
                      pack: Yk(OO)
                    }), (0, Nk.reportTexturePackKeptOut)(zO, LO, yO.error, EO)
                  }(OO, EO, VB), null === EO) && function(OO) {
                    const yO = tB;
                    null !== yO && Lh.apply(yO, OO).then((yO => {
                      yO && OO && console.info(`${jd} the texture pack's animations are in (${Object.keys(OO).length} files)`)
                    }))
                  }(null === (kO = OO.pack) || void 0 === kO ? void 0 : kO.animations)
                },
                settling: () => {
                  zn.c.setSettled(null)
                },
                warn: gV,
                maxTextureSize: () => Promise.resolve((0, Vk.Ub)(document.createElement("canvas")))
              });
              hO.textures = tO, dO = tO.start()
            }), (OO => {
              console.warn(`${jd} the texture pack's terrain didn't load: the built atlas stays`, OO)
            }))
          }))
        }(PO, by, tO, gy, wy, Dy);
        const Uy = () => {
            PO.setTextureLayers("")
          },
          Fy = OO => {
            (nE ??= EO.e(75).then((() => EO(55505))).then((OO => {
              let {
                TEXTURE_NAMES: yO
              } = OO;
              return yO
            }), (OO => {
              throw nE = null, OO
            })), nE).then((OO => {
              PO.setTextureLayers(OO) || PO.isStopped || (console.warn(`${jd} the core refused the texture names: textured Boxes draw textureNotFound`), Uy())
            }), (yO => {
              if (PO.isStopped) return;
              const [EO, ...kO] = OO;
              void 0 === EO ? pt({
                site: Nk.TEXTURE_NAMES_SITE,
                error: yO
              }, (() => {
                console.warn(`${jd} the texture names didn't load, so textured Boxes draw textureNotFound`, yO), Uy()
              }), {
                stillWanted: Hy
              }) : setTimeout((() => {
                Fy(kO)
              }), EO)
            }))
          };
        if (Fy(Ad), null !== tO && !await async function(OO, yO, EO, kO, LO, zO) {
            var nO;
            const dO = (0, Vk.nb)(EO);
            if (null === dO) return OO.crash(od, new Error(`this ${kO} build has no openRenderer`)), !1;
            let BO;
            rH = dO;
            try {
              var HO, QO, hO, VO;
              const nO = null !== (HO = null === (QO = zB) || void 0 === QO ? void 0 : QO.pagePreviews()) && void 0 !== HO ? HO : null,
                tO = null !== (hO = null === (VO = zB) || void 0 === VO ? void 0 : VO.previewModule(EO)) && void 0 !== hO ? hO : null;
              if (null === nO || null === tO) {
                null === nO || void 0 === nO || nO.endSession(!1), BO = (0, xE.f)().sampleCount, await (0, Vk.h)(yO, dO, zO, QV, BO, await LO), wE.b.noteOpened();
                const OO = (0, Vk.z)(EO);
                null === OO && console.warn(`${jd} this ${kO} build has no image registry: sky and model images won't show`), (0, ez.d)(OO)
              } else {
                (0, Zn.i)() && await (0, Ky.g)();
                const EO = (0, Zn.J)();
                if (null !== EO) {
                  const yO = (0, gk.l)(dO),
                    kO = `${EO.why}${void 0===yO?"":` (${yO.message})`}`;
                  return OO.crash(Nk.RENDER_RELOAD_SITE, EO.webgpu ? new Error(kO) : new Nk.GraphicsLostError(kO)), !1
                }
                BO = await nO.bindSession(tO, yO, (async OO => (0, Vk.L)(dO, od, zO, OO, QV, await LO)))
              }
            } catch (Ny) {
              return function(OO) {
                if (!lQ || !(0, tk.n)(OO) || (0, Zn.i)()) return !1;
                if (!(0, ey.l)()) return ey.u && (OO.message += nV), !1;
                return (0, ey.C)(), (0, Nk.reportGlOpenReload)(OO.message), dV(), BV(`the renderer couldn't open (${OO.message})`), !0
              }(Ny) || OO.crash(od, Ny), !1
            }(function(OO, yO) {
              const EO = OO,
                {
                  requestCapture: kO,
                  takeCapture: LO
                } = EO;
              if ("function" !== typeof kO || "function" !== typeof LO) return;
              const zO = {
                request() {
                  kO.call(EO, yO)
                },
                take() {
                  var OO;
                  return null !== (OO = LO.call(EO)) && void 0 !== OO ? OO : null
                }
              };
              window[Xn] = zO
            })(yO, BO), EQ = BO, aH = !0;
            const tO = performance.now();
            return PH.boundAtMs = null !== (nO = (0, Zn.N)()) && void 0 !== nO ? nO : tO, PH.indirectHangs = (0, Zn.E)(), PH.restoresSkipped = (0, Zn.O)(), console.info(`${jd} ${kO} renderer bound at ${Math.round(tO)} ms`), !OO.isStopped
          }(PO, XO, IO, tO, bO, RO)) return null;
        null !== tO && null !== KO && (zQ = new XL(KO, RO !== UO, {
          runMid: OO => IQ || LH ? SE.Vb.Refused : PO.renderMid(OO),
          midRefusal: OO => IQ || LH ? SB : PO.midRefusal(OO),
          inGame: () => TQ && eV() && fV()
        }));
        if (null !== tO) {
          var fy, Gy, Zy;
          (0, ry.s)(tO);
          const OO = function(OO, yO, EO) {
            return {
              canvas: yO,
              maxTextureSize: cn,
              jh: EO,
              resize: (OO, yO, EO) => {
                (0, BL.u)(SE.zb.Resize, 0, OO / EO, yO / EO, (0, BL.l)(EO))
              },
              restoreSize: () => {
                const yO = (0, xE.k)(OO);
                null !== yO && (0, BL.u)(SE.zb.Resize, 0, yO.cssWidth, yO.cssHeight, (0, BL.l)(yO.renderScale))
              },
              onFrameDrawn: OO => (Fn.add(OO), () => {
                Fn.delete(OO)
              })
            }
          }(UO, RO, (() => !PO.isStopped && eV()));
          CH = OO, EO.e(267).then((() => EO(37744))).then((yO => {
            let {
              devTools: EO
            } = yO;
            PO.isStopped || EO.setHost(Gn(OO))
          }), (OO => {
            console.warn(`${jd} the developer tools didn't load: no captures this session`, OO)
          }));
          const yO = "webgpu" === tO && null !== (fy = null === hO || void 0 === hO || null === (Gy = hO.adapter) || void 0 === Gy ? void 0 : Gy.vendor) && void 0 !== fy ? fy : null;
          kQ = {
            backend: tO,
            canvas: RO,
            element: UO,
            fallbackReason: null !== (Zy = null === hO || void 0 === hO ? void 0 : hO.reason) && void 0 !== Zy ? Zy : null,
            adapterVendor: yO
          }, cV();
          try {
            (0, zz.y)(tO, RO, yO)
          } catch (Ny) {
            (0, zz.C)(), console.error(`${jd} the quality steps didn't start`, Ny)
          }
        }
        const {
          storagePullBreaks: vy,
          splitPassBreaks: Jy
        } = await bO;
        Jy && console.warn(`${jd} split_pass_breaks on: Windows Adreno 7xx (N-103) or ?sceneDepth=off`);
        const py = function(OO, yO, EO) {
          var kO;
          const LO = null !== (kO = null === OO || void 0 === OO ? void 0 : OO.reason) && void 0 !== kO ? kO : "none";
          return an.has(LO) ? {
            messageKey: yO ? "shaderPack:failedWebGpuDisabledUntilRestart" : "shaderPack:failedNoWebGpu",
            noAdapter: !0
          } : "not_requested" === LO && "override" === (null === OO || void 0 === OO ? void 0 : OO.source) ? {
            messageKey: "shaderPack:failedRendererOverride",
            noAdapter: !1
          } : {
            messageKey: Cn.has(LO) && !EO ? "shaderPack:failedWebGpuOff" : "shaderPack:failedNoWebGpu",
            noAdapter: !1
          }
        }(hO, (0, bE.i)(), (0, UE.e)());
        if ((0, pL.n)("webgpuloss")) {
          var my, jy;
          const OO = {
            backend: tO,
            reason: null !== (my = null === hO || void 0 === hO ? void 0 : hO.reason) && void 0 !== my ? my : null,
            source: null !== (jy = null === hO || void 0 === hO ? void 0 : hO.source) && void 0 !== jy ? jy : null,
            storagePullBreaks: vy,
            noWebGpu: py.messageKey
          };
          (0, en.c)((yO => {
            yO.noteWasmPick(OO)
          }))
        }
        const iy = "webgpu" === tO;
        if (aB = (0, Ry.h)(iy ? PO : null, iy && null !== (nO = null === (dO = zB) || void 0 === dO ? void 0 : dO.pagePreviews().fV) && void 0 !== nO ? nO : null, py, gV), IQ) return null;
        if (ky.reserveAtJoin((0, Cz.g)(null !== AO && void 0 !== AO ? AO : lk.g)), PO.isStopped) return null;
        const ly = function() {
            const OO = (0, In.j)();
            return null === OO ? null : new Yn(OO)
          }(),
          Ty = OO => {
            var yO, EO;
            if (dB === PO) {
              if (OH = performance.now(), yH = !1, null !== ly && void 0 !== ly && ly.skips(OO, fV())) return zH++, void requestAnimationFrame(Ty);
              if (null === (yO = zQ) || void 0 === yO || yO.animationFrame(OO), null !== LQ) try {
                LQ.animationFrame(OO)
              } catch (Ny) {
                GV(Ny)
              }
              if (function(OO, yO) {
                  return yO && !IQ && !LH && SV() && eV() && OO.framePaces(performance.now())
                }(PO, TQ)) {
                var kO;
                if (zH++, KQ.animationFrame(OH, "paced", TQ), PO.writePendingInput(), (0, SO.f)(OO, oV), FV(!1, OO), null !== LQ) try {
                  LQ.framePaced()
                } catch (Ny) {
                  GV(Ny)
                }
                return null === (kO = zQ) || void 0 === kO || kO.afterAnimationFrame(OO, "paced", OH), void requestAnimationFrame(Ty)
              }
              sV(PO, TQ, "budget", !0, "animationFrame") && (KQ.animationFrame(OH, PO.lastFrameKind, TQ), (0, KE.i)(PO.lastFrameKind) && eV() && (0, SO.f)(OO, oV), FV(TQ && pQ, OO), sQ.frame(PO.lastFrameKind, TQ && eV(), OO), oQ.frame(PO.lastFrameKind, TQ && eV()), (0, KE.e)(PO.lastFrameKind) && bE.F.drew(), Qt(PO), ky.afterFrame(), null === (EO = zQ) || void 0 === EO || EO.afterAnimationFrame(OO, PO.lastFrameKind, OH), requestAnimationFrame(Ty))
            }
          },
          qy = () => {
            requestAnimationFrame(Ty), PO.warmBeforeJoin((0, vz.b)(null), wk.n.Home)
          };
        ! function(OO, yO) {
          return function(OO, yO, EO) {
            return "after_answer" === EO && OO && "webgpu" !== yO
          }(OO, yO, LE.c.wasm_boot_after_matchmake_v1)
        }(lQ, tO) ? qy(): (0, EE.h)(Sd).then((() => {
          IQ || PO.isStopped || qy()
        }));
        0 === rQ && function(OO) {
          if (OO.has("inputLog") && (0, gz.f)((OO => {
              let {
                action: yO,
                down: EO,
                press: kO
              } = OO;
              console.info(`${bz} input ${yO} ${EO?"down":"up"} press ${kO} at ${performance.now().toFixed(1)}`)
            })), OO.has("inputDump")) {
            const OO = [];
            Dz = OO, Object.assign(window, {
              bloxdInputDump: () => OO.join("\n")
            })
          }
        }(new URLSearchParams(window.location.search));
        return oB = function(OO) {
          let yO = null;
          const EO = () => {
              null !== yO && (clearInterval(yO), yO = null)
            },
            kO = () => {
              document.hidden ? yO ??= setInterval((() => {
                vt(OO) || EO()
              }), Wd) : EO()
            };
          return document.addEventListener("visibilitychange", kO), kO(), () => {
            EO(), document.removeEventListener("visibilitychange", kO)
          }
        }(PO), PO
      })(OO).then((OO => {
        var EO;
        (yO(VB), UB(null !== OO), null !== OO ? (GO = performance.now(), uO("ok"), cQ.reach("core_ready", performance.now())) : (TO(), cQ.done()), wB(OO), null === OO) ? null === (EO = zB) || void 0 === EO || EO.pagePreviews().endSession(null === (0, Yy.s)()): rB("booted")
      }), (OO => {
        yO(VB), UB(!1), TO(), cQ.done(), wB(null), dt({
          site: ld,
          error: OO,
          header: null
        }, VB)
      }))
    }

    function kh() {
      const OO = tB;
      null !== OO && AQ().then((yO => {
        let {
          pageBuiltInAnimationPack: EO
        } = yO;
        EO().provide(OO)
      }), (OO => {
        console.warn(`${jd} the built-in animation pack's chunk did not load: lifeforms stay in their rest pose`, OO)
      }))
    }
    const Lh = new class {
      constructor(OO) {
        this.deps = OO, this.latest = 0, this.held = null
      }
      forgetInstance() {
        this.latest++, this.held = null
      }
      apply(OO, yO) {
        return this.load(OO, yO, 0)
      }
      async load(OO, yO, EO) {
        var kO;
        const LO = ++this.latest,
          zO = this.deps.compiler;
        if (void 0 === yO || null === yO || "object" !== typeof yO || 0 === Object.keys(yO).length || null === zO) return this.drop(OO), !1;
        if ((null === (kO = this.held) || void 0 === kO ? void 0 : kO.module) === OO && (0, dk.dd)(this.held.files, yO)) return !1;
        try {
          const [EO, kO] = await Promise.all([zO(), this.deps.builtIns()]);
          if (LO !== this.latest) return !1;
          const nO = await EO(yO, hk, {
            builtIns: kO
          });
          if (LO !== this.latest) return !1;
          const dO = this.call(OO, nO);
          if (void 0 === dO) throw new Qk("the compiled animations didn't read against the built-in pack");
          return this.held = {
              module: OO,
              files: yO
            },
            function(OO) {
              for (let yO = 0; yO + 2 < OO.length; yO += 3) {
                ("error" === OO[yO] ? console.error : console.warn)(`Animation for the texture pack: ${OO[yO+1]}: ${OO[yO+2]}`)
              }
            }(dO), !0
        } catch (dO) {
          var nO;
          if (LO !== this.latest) return !1;
          this.drop(OO), 0 === EO && this.deps.warn("the texture pack's animations didn't load: lifeforms play the built-in ones", dO);
          const kO = (null !== (nO = this.deps.retryAfterMs) && void 0 !== nO ? nO : Hk)[EO];
          return void 0 === kO || dO instanceof Qk || (0, Bk.f)(OO) || setTimeout((() => {
            LO === this.latest && this.load(OO, yO, EO + 1)
          }), kO), !1
        }
      }
      call(OO, yO) {
        try {
          return OO.rC(yO)
        } catch (EO) {
          throw (0, Bk.h)(OO, EO), EO
        }
      }
      clear(OO) {
        this.latest++, this.drop(OO)
      }
      drop(OO) {
        const yO = this.held;
        if (this.held = null, (null === yO || void 0 === yO ? void 0 : yO.module) === OO && !(0, Bk.f)(OO)) try {
          this.call(OO, null)
        } catch {}
      }
    }({
      compiler: kk.c,
      builtIns: async () => {
        const {
          pageBuiltInAnimationPack: OO
        } = await AQ();
        return OO().whenSet()
      },
      warn: gV
    });
    async function zh(OO, yO) {
      let kO = !1;
      await nh({
        matchmake: async () => {
          const {
            guestJoinTarget: LO,
            guestJoinWithPack: zO
          } = await EO.e(150).then((() => EO(55422)));
          return kO ? LO(OO, yO, DV()) : (kO = !0, zO(OO, yO, (yO => UV(OO, yO)), DV))
        },
        onFailure: OO => {
          (0, Nk.showJoinFailure)(OO, VB)
        },
        rejoin: Jh,
        invalidateTrafficCode: ph
      })
    }
    async function nh(OO) {
      var yO;
      let {
        matchmake: EO,
        onFailure: LO,
        rejoin: zO,
        invalidateTrafficCode: nO,
        pageReady: dO,
        signal: BO
      } = OO;
      const HO = () => !0 === (null === BO || void 0 === BO ? void 0 : BO.aborted);
      let QO;
      null === (yO = PQ) || void 0 === yO || yO.cancel();
      const hO = zn.c.rejoinHold();
      UH = null, YV(), (0, Ak.f)();
      const VO = (0, Pk.cb)("wasm", bt);
      let tO = !1,
        gO = performance.now();
      try {
        if (!await RB) return {
          kind: "stopped"
        };
        if (HO()) return {
          kind: "xy"
        };
        eQ().catch((() => {}));
        let OO = await EO();
        var bO, DO;
        if (gO = performance.now(), !HO()) wt(null !== (bO = null === (DO = OO.target.session) || void 0 === DO ? void 0 : DO.gameNameWithVariation) && void 0 !== bO ? bO : null);
        const yO = () => performance.now() - OO.matchedAt <= OO.freshMs,
          kO = Bh(OO.target).catch((() => {}));
        if (yO() && !HO() && (QO = new Tz(OO.target, {
            signal: BO
          })), HO()) {
          if (CQ) return {
            kind: "xy"
          }
        } else nt();
        const LO = performance.now();
        let nO = () => {};
        HO() || (nO = function(OO, yO) {
          xO(), OO || pO || null !== JO && "ok" !== JO || (pO = !0, (0, wO.E)("wasm_boot_wait", performance.now(), `${vO}:${yO()}:${(0,RO.m)()}`)), sO++;
          let EO = !1;
          return () => {
            EO || (EO = !0, sO--)
          }
        }(gB, Xy.h), null === BO || void 0 === BO || BO.addEventListener("abort", nO, {
          once: !0
        }));
        const hO = await DB;
        if (nO(), null === BO || void 0 === BO || BO.removeEventListener("abort", nO), null === hO) return {
          kind: "stopped"
        };
        var UO;
        if (function(OO) {
            var yO, EO;
            if (KO.c.markGameEngineConstructed(), ZO) return;
            ZO = !0;
            const kO = Math.max(OO, null !== (yO = FO) && void 0 !== yO ? yO : OO);
            (0, cO.h)("ready", Math.max(0, (null !== (EO = fO) && void 0 !== EO ? EO : kO) - kO) / 1e3)
          }(LO), HO() || (null !== fO && null !== GO ? (0, wO.E)("wasm_core_ready", GO) : console.warn("[bloxd-wasm-client] a join found the core before boot marked its steps"), OO.target.session && vB(OO.target.session.gameNameWithVariation)), await kO, !yO() && !HO()) null === (UO = QO) || void 0 === UO || UO.rematched(), OO = await EO(), gO = performance.now();
        if (HO()) return {
          kind: "xy"
        };
        const VO = await async function(OO) {
          var yO, EO, kO;
          let {
            signal: LO,
            rejoin: zO = null,
            early: nO,
            pageReady: dO
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (null !== LO && void 0 !== LO && LO.aborted) throw new DOMException("the join was left", "AbortError");
          const BO = (HO = oH, QO = performance.now(), null !== HO && QO - HO < fz);
          var HO, QO;
          oH = null;
          const hO = new AbortController,
            VO = null !== (yO = null === (EO = OO.session) || void 0 === EO ? void 0 : EO.gameNameWithVariation) && void 0 !== yO ? yO : null;
          wt(VO), Vh({
            controller: hO,
            game: VO
          }), iH = null, null === (kO = qH) || void 0 === kO || kO.abort(), qH = null, NH = !1, IH = null, YH.clear();
          const tO = () => {
            (0, BE.l)(hO, (0, BE.f)(LO))
          };
          null === LO || void 0 === LO || LO.addEventListener("abort", tO, {
            once: !0
          }), nt();
          try {
            var gO, bO, DO, UO, RO, KO, cO;
            const yO = await DB;
            if (null === yO || yO.isStopped || IQ) throw new Error("no core is running to join a game with");
            if (yO.warmBeforeJoin((0, vz.b)(null !== (gO = null === (bO = OO.session) || void 0 === bO ? void 0 : bO.gameNameWithVariation) && void 0 !== gO ? gO : null), wk.n.Play), OO.session && null !== aB) {
              const yO = await Qh(aB.join(OO.session.gameNameWithVariation), hO.signal);
              if ((0, pL.n)("webgpuloss")) {
                const EO = OO.session.gameNameWithVariation,
                  kO = aB.couldntRunInJoinedGame();
                (0, en.c)((OO => OO.noteWasmJoin(EO, yO, kO)))
              }
              if (null !== yO) throw new Ry.d(yO)
            } else null !== aB && await Qh(aB.joinWithoutGame(), hO.signal);
            const [, , , {
              joinRoom: EO
            }] = await Qh((0, kE.c)(Promise.all([(0, MO.j)(yO), Bh(OO), null === dO || void 0 === dO ? void 0 : dO(), eQ()]), hO.signal), hO.signal), kO = OO.session, LO = kO ? {
              ...sh,
              attachSocket: yO => {
                const EO = xh(yO, OO.endpoint);
                var LO;
                null !== EO && (cH = {
                  conn: EO,
                  info: kO
                }, null === (LO = FH) || void 0 === LO || LO(kO.playerDbId));
                return EO
              }
            } : sh, HO = (0, kE.g)(hO.signal), QO = {
              ...LO,
              attachSocket: OO => (HO(), LO.attachSocket(OO))
            }, VO = await EO(QO, OO, {
              signal: hO.signal,
              early: nO
            }).finally(HO).catch((OO => {
              throw function(OO) {
                if (!(OO instanceof Qy.e)) return OO;
                if ("roomError" === OO.stage && null !== IH) return dh(new Qy.e(OO.message, OO.stage, OO.code, IH), OO);
                const yO = "closed" === OO.stage && null !== lH ? YH.get(lH.conn) : void 0;
                return void 0 === yO ? OO : dh(new Qy.e(OO.message, OO.stage, yO.code, null, OO.socketOpened), OO)
              }(OO)
            }));
            if (DH !== hO) throw VO.leave(), new DOMException("the join was left", "AbortError");
            Uh(VO), Vn().join(), null === (DO = JB) || void 0 === DO || DO.newGame();
            const tO = function(OO, yO) {
              var EO, kO;
              const {
                session: LO
              } = OO, zO = void 0 === LO ? OO.joinOptions.lobbyName : LO.lobbyName;
              return {
                endpoint: OO.endpoint,
                game: null !== (EO = null === LO || void 0 === LO ? void 0 : LO.gameNameWithVariation) && void 0 !== EO ? EO : OO.roomName,
                lobby: String(null !== zO && void 0 !== zO ? zO : null),
                sessionId: yO,
                postCookies: null !== (kO = OO.postCookies) && void 0 !== kO ? kO : null
              }
            }(OO, VO.seat.sessionId);
            bH.set(VO, tO), oz(tO);
            const FO = performance.now(),
              fO = {
                conn: VO.conn,
                rejoin: zO,
                game: null !== (UO = null === (RO = OO.session) || void 0 === RO ? void 0 : RO.gameNameWithVariation) && void 0 !== UO ? UO : "",
                joinedAt: FO,
                rejoinedAt: BO ? FO : null,
                overflow: null
              };
            fH = fO,
              function(OO, yO) {
                rh();
                const EO = {
                  endpoint: yO,
                  roomId: OO.seat.room.roomId,
                  heldConn: 0,
                  dropCode: 0,
                  pendingHold: null,
                  resume: new jk({
                    reconnect: (OO, yO, kO) => async function(OO, yO, EO, kO) {
                      const {
                        roomId: LO,
                        roomToken: zO
                      } = Ah(OO, yO), nO = dB;
                      if (null === nO || nO.isStopped || IQ) throw new Error("no core is running to resume the game on");
                      const {
                        resumeRoom: dO
                      } = await Qh(eQ(), EO), BO = {
                        ...sh,
                        attachSocket: yO => GH !== OO || 0 === OO.heldConn ? (yO.close(), null) : xh(yO, OO.endpoint, !0)
                      };
                      return dO(BO, OO.endpoint, LO, zO, {
                        signal: EO,
                        onAttached: kO
                      })
                    }(EO, OO, yO, kO),
                    releaseSeat: OO => {
                      !async function(OO, yO) {
                        const {
                          roomId: EO,
                          roomToken: kO
                        } = Ah(OO, yO);
                        try {
                          const {
                            leaveHeldSeat: yO
                          } = await eQ();
                          await yO(OO.endpoint, EO, kO)
                        } catch (LO) {
                          console.warn(`${jd} the held seat of a game left while it reconnected couldn't be released`, LO)
                        }
                      }(EO, OO)
                    },
                    isLive: () => GH === EO && null !== fH && !IQ,
                    fT: OO => {
                      sH = OO, Ph()
                    },
                    onReconnected: OO => {
                      ! function(OO) {
                        const yO = wH;
                        if (null !== yO && yO !== OO) {
                          const EO = bH.get(yO);
                          void 0 !== EO && bH.set(OO, EO), ZQ === yO && (ZQ = OO),
                            function(OO, yO) {
                              iE === OO && (iE = yO)
                            }(yO, OO), yO.detach()
                        }
                        Uh(OO)
                      }(OO)
                    },
                    onGaveUp: (OO, yO) => {
                      ! function(OO, yO, EO) {
                        var kO, LO;
                        console.warn(`${jd} gave up reconnecting (${EO.reason}, ${EO.attempts} attempts)`, EO.lastError), (0, Nk.reportReconnectGaveUp)(EO, VB);
                        const zO = null !== (kO = null === (LO = fH) || void 0 === LO ? void 0 : LO.rejoin) && void 0 !== kO ? kO : null;
                        Wh(OO, "gaveUp"), Kh();
                        const nO = {
                          code: OO.dropCode,
                          name: null,
                          reason: Xd,
                          canReconnect: !yO,
                          automaticallyReconnect: !1,
                          requiresRefresh: !1
                        };
                        jh(nO, yO ? null : zO, !1, {
                          reasonKey: Cd,
                          canPlayAgain: yO
                        })
                      }(EO, OO, yO)
                    }
                  })
                };
                GH = EO, null !== ZH && ZH.conn === OO.conn && EO.resume.onInitialInfo(ZH)
              }(VO, OO.endpoint), performance.mark(qn.e), null === (KO = dQ) || void 0 === KO || KO.joined(), null === (cO = BQ) || void 0 === cO || cO.joined(), (0, wO.E)("wasm_joined", FO), cQ.reach("joined", FO), yO.warmBeforeJoin(new Uint32Array, wk.n.Joined), setTimeout((() => {
                wH === VO && (0, wO.r)()
              }), 0), kh(), console.info(`${jd} joined ${OO.roomName} as ${VO.seat.sessionId} at ${Math.round(performance.now())} ms`);
            const GO = iH;
            iH = null, null !== GO && fh(fO, GO.mask, GO.frames);
            const ZO = YH.get(VO.conn);
            return YH.clear(), void 0 !== ZO && (Uh(null), mh(VO.conn, ZO.code, ZO.reason)), VO
          } finally {
            var FO;
            null === LO || void 0 === LO || LO.removeEventListener("abort", tO), DH === hO && Dh(wH, null), (null === (FO = lH) || void 0 === FO ? void 0 : FO.join) === hO && (lH = null)
          }
        }(OO.target, {
          signal: BO,
          rejoin: zO(OO.target),
          early: QO,
          pageReady: dO
        });
        return tO = !0, {
          kind: "joined",
          game: VO
        }
      } catch (jO) {
        if (jO instanceof DOMException && "AbortError" === jO.name || HO()) return {
          kind: "xy"
        };
        if (IQ) return {
          kind: "stopped"
        };
        if (NH && (NH = !1, await nO().catch((OO => {
            console.warn(`${jd} the cached traffic code could not be dropped`, OO)
          }))), !CQ && null === await DB) return {
          kind: "stopped"
        };
        if (jO instanceof Ry.d) return LO(jO, performance.now() - gO), {
          kind: "failed",
          error: jO,
          reloading: !1
        };
        const OO = jO instanceof Qy.e && jO.code === kO.e.outdatedVersion.code,
          yO = () => null === wH,
          EO = await pt({
            site: Nk.JOIN_SITE,
            error: jO,
            outdated: OO
          }, (() => {
            LO(jO, performance.now() - gO)
          }), {
            stillWanted: yO
          });
        return {
          kind: "failed",
          error: jO,
          reloading: EO
        }
      } finally {
        var mO;
        tO || VO.end(), zn.c.releaseHold(hO);
        const OO = null === (mO = QO) || void 0 === mO ? void 0 : mO.release();
        OO && (0, Nk.reportUnusedSeat)(OO, VB)
      }
    }

    function dh(OO, yO) {
      return OO.stack = yO.stack, OO
    }

    function Bh(OO) {
      return OO.session ? ZB.forJoin(OO.session.gameNameWithVariation) : Promise.resolve()
    }

    function Hh(OO, yO) {
      ZB.ahead(OO, yO)
    }

    function Qh(OO, yO) {
      return (0, BE.y)(yO), new Promise(((EO, kO) => {
        const LO = () => {
          kO((0, BE.f)(yO))
        };
        yO.addEventListener("abort", LO, {
          once: !0
        }), OO.then((OO => {
          yO.removeEventListener("abort", LO), EO(OO)
        }), (OO => {
          yO.removeEventListener("abort", LO), kO(OO)
        }))
      }))
    }

    function hh() {
      Vh(null, arguments.length > 0 && void 0 !== arguments[0] && arguments[0])
    }

    function Vh(OO) {
      var yO, EO, kO;
      let LO = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      var zO;
      (TV(null === OO ? "left" : "replaced"), null === OO && cQ.done(), null === (yO = BQ) || void 0 === yO || yO.left(), function() {
        const OO = GH;
        null !== OO && Wh(OO, "left")
      }(), null === cB || cB.left) || (cB.left = !0, null === (zO = (0, MO.i)()) || void 0 === zO || zO.socketLeft(), (0, tO.v)({
        websocketUrl: null
      }));
      DH && (0, BE.l)(DH, new DOMException("the join was left", "AbortError")), Kh(null !== OO), null === (EO = aB) || void 0 === EO || EO.leave();
      const nO = wH;
      null !== OO && zn.c.setGame(OO.game), Dh(null, null !== (kO = null === OO || void 0 === OO ? void 0 : OO.controller) && void 0 !== kO ? kO : null), Vn().leave(LO), null === nO || void 0 === nO || nO.leave(), null === OO && (wh = !0, bh()), Rh(0), (0, yE.d)()
    }

    function th() {
      return null !== dB && 0 !== (dB.headerWord(ME.I.LoadSteps) & ME.Z.PlayerBound) && SV() && !sQ.isShown()
    }

    function gh() {
      let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
      const yO = performance.now();
      return (0, ck.m)(OO, yO - TH, yO - uH)
    }
    let wh = !1;

    function bh() {
      const OO = dB;
      !wh || LH || TQ || (wh = !1, IQ || null === OO || OO.isStopped || OO.releaseLeftGame())
    }

    function Dh(OO, yO) {
      null !== yO && yO !== DH && (mQ = document.hidden), null === OO ? jQ.end() : null === wH && jQ.join(th), wH = OO, DH = yO, vQ.joined(OO), null === wH && null === DH || (wh = !1), null === wH && null === DH && zn.c.setGame(void 0)
    }

    function Uh(OO) {
      Dh(OO, DH)
    }

    function Rh(OO) {
      const yO = dB;
      return null !== Md && !IQ && null !== yO && !yO.isStopped && (!!Md(Qy.h, 0, (0, Qy.x)(OO)) && (BH = !0, 0 === OO || LH || sV(yO, !1, "all"), !0))
    }

    function Kh() {
      var OO, yO;
      arguments.length > 0 && void 0 !== arguments[0] && arguments[0] || (0, Pk.e)();
      const EO = null !== (OO = null === (yO = fH) || void 0 === yO ? void 0 : yO.overflow) && void 0 !== OO ? OO : null;
      fH = null, null !== EO && (0, Nk.reportEventOverflow)(EO, VB)
    }

    function ch() {
      null !== wH || null !== DH ? hh(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) : Nh()
    }

    function Fh(OO, yO) {
      console.warn(`${jd} the event buffer refused records in ${yO} frames (categories ${OO})`), IQ || (null !== fH ? fh(fH, OO, yO) : null !== DH && function(OO, yO, EO) {
        var kO;
        const LO = function(OO, yO) {
          return null === OO ? "drop" : OO.activated ? "keep" : 0 !== (yO & ME.x.NetSession) ? "fail" : "drop"
        }((null === (kO = lH) || void 0 === kO ? void 0 : kO.join) === OO ? lH : null, yO);
        "keep" === LO ? iH = {
          mask: yO,
          frames: EO
        } : "fail" === LO && (0, BE.l)(OO, new Error("the join's net session was lost to an event overflow"))
      }(DH, OO, yO))
    }

    function fh(OO, yO, EO) {
      const kO = OO.overflow ??= {
        frames: 0,
        acks: 0,
        mask: 0,
        outcome: null
      };
      kO.frames += EO, kO.acks++, kO.mask |= yO;
      const LO = function(OO, yO, EO) {
        if (0 === (OO & ME.x.NetSession)) return "none";
        const kO = null !== yO.rejoinedAt && EO - yO.rejoinedAt < Gz;
        return null === yO.rejoin || kO ? "fail" : "rejoin"
      }(yO, OO, performance.now());
      "none" !== LO && queueMicrotask((() => {
        if (fH !== OO) return;
        const yO = "rejoin" === LO && gh();
        kO.outcome = yO ? "rejoined" : "failed", jh(function(OO, yO) {
          return {
            code: 0,
            name: "eventOverflow",
            reason: "Your game fell behind the server.",
            canReconnect: OO,
            automaticallyReconnect: yO,
            requiresRefresh: !1
          }
        }(null !== OO.rejoin, yO), OO.rejoin, yO), hh(), yO && (oH = performance.now())
      }))
    }

    function Gh() {
      lQ && function(OO, yO) {
        let {
          mesh: EO,
          worldgen: kO,
          modelPool: LO
        } = OO;
        "landingPage" === yO ? (null === EO || void 0 === EO || EO.stopWorkers(), null === kO || void 0 === kO || kO.stopWorker(), null === LO || void 0 === LO || LO.stopWorkers()) : ((0, cy.l)(yO) || "inGame" === yO) && (null === EO || void 0 === EO || EO.restartWorkers(), null === LO || void 0 === LO || LO.startWorkers())
      }({
        mesh: JB,
        worldgen: fB,
        modelPool: uB
      }, cy.e.get("gameState"))
    }

    function Zh(OO) {
      TQ = OO, uQ && vh(uQ, OO), bh()
    }

    function vh(OO, yO) {
      OO.style.visibility = yO ? "visible" : "hidden"
    }

    function Jh(OO) {
      var yO;
      const EO = OO.roomName,
        kO = null !== (yO = OO.joinOptions.lobbyName) && void 0 !== yO ? yO : null;
      return () => {
        zh(EO, kO)
      }
    }

    function ph() {
      return EO.e(150).then((() => EO(55422))).then((OO => {
        let {
          invalidateGuestTrafficCode: yO
        } = OO;
        return yO()
      })).catch((OO => {
        console.warn(`${jd} the cached traffic code could not be dropped`, OO)
      }))
    }

    function mh(OO, yO, EO) {
      var LO, zO, nO;
      let dO = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      if (IQ) return;
      if ((null === (LO = fH) || void 0 === LO ? void 0 : LO.conn) !== OO) return void(null !== DH && YH.set(OO, {
        code: yO,
        reason: EO
      }));
      TV("lost");
      const BO = (null === (zO = ZQ) || void 0 === zO ? void 0 : zO.conn) !== OO,
        {
          rejoin: HO,
          game: QO,
          joinedAt: hO
        } = fH;
      Kh(), rh();
      const VO = (0, By.c)(yO, (0, Jz.g)(OO));
      if (console.info(`${jd} the game's connection closed with code ${yO} (${null!==(nO=VO.name)&&void 0!==nO?nO:"unrecognised"})`), yO === kO.e.gameOrPluginKick.code || dO || (0, Nk.reportDisconnect)(VO, VB, {
          closeReason: EO,
          sinceJoinedMs: performance.now() - hO,
          game: QO
        }), VO.requiresRefresh) {
        const OO = "outdatedVersion" === VO.name,
          EO = new Error(`the game's connection closed with code ${yO}`),
          kO = () => null === fH && null === DH;
        return void pt({
          site: Nk.JOIN_SITE,
          error: EO,
          outdated: OO
        }, (() => {
          kO() && jh(VO, null, !1)
        }), {
          stillWanted: kO
        })
      }
      const tO = VO.canReconnect ? HO : null,
        gO = null !== tO && (VO.automaticallyReconnect || BO && mQ && "inactivity" === VO.name) && gh(yO);
      jh(VO, tO, gO)
    }

    function jh(OO, yO, EO) {
      var LO;
      let zO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {
        reasonKey: null,
        canPlayAgain: !1
      };
      if (NQ) return;
      zn.c.unwantedLeave(EO && null !== yO && 0 === xH.size), null === (LO = qH) || void 0 === LO || LO.abort();
      const nO = new AbortController;
      qH = nO;
      const dO = null === yO ? null : () => {
        nO.signal.aborted || (nO.abort(), yO())
      };
      if (EO && null !== dO) {
        const yO = OO.code === kO.e.roomOutOfMemory.code;
        TH = performance.now(), yO && (uH = TH);
        const EO = new uE.e(ck.d, (() => {
          TH = performance.now(), yO && (uH = TH), dO()
        }));
        nO.signal.addEventListener("abort", (() => {
          EO.stop()
        }))
      }
      const BO = {
        code: OO.code,
        name: OO.name,
        reason: OO.reason,
        reasonKey: zO.reasonKey,
        reconnect: dO,
        reconnecting: EO,
        requiresRefresh: OO.requiresRefresh,
        canPlayAgain: zO.canPlayAgain
      };
      if (xH.size > 0)
        for (const kO of [...xH]) try {
          kO(BO)
        } catch (HO) {
          console.error(`${jd} an unwanted-leave listener threw`, HO)
        } else uy((0, oy.l)(OO, null !== dO, EO), nO.signal).then((yO => {
          yO && (null !== dO ? dO() : OO.requiresRefresh && (0, Ky.e)())
        }))
    }
    const sh = {
      attachSocket: OO => xh(OO),
      onConnection: OO => (XH.add(OO), () => {
        XH.delete(OO)
      }),
      sendRaw: (OO, yO) => {
        const EO = cB;
        return null !== EO && EO.conn === OO && yt(EO, yO)
      },
      leaveRoom: Rh,
      closeSocket: OO => {
        var yO;
        (null === (yO = cB) || void 0 === yO ? void 0 : yO.conn) === OO && Nh()
      },
      flushNet: Ih
    };

    function oh(OO) {
      var yO;
      let {
        aux: EO,
        payload: kO
      } = OO;
      null === (yO = dB) || void 0 === yO || yO.queueOptions(EO, kO)
    }

    function ih(OO, yO) {
      oh(function(OO, yO) {
        return Tn = OO ? {
          preventMovement: yO
        } : null, OO ? un(yO) : {
          aux: SE.nc.AdEnd,
          payload: sn
        }
      }(OO, yO))
    }

    function lh(OO) {
      var yO;
      VH = OO, null === (yO = dB) || void 0 === yO || yO.setUiPrefs(OO)
    }

    function Th(OO, yO) {
      hB.setMaster(OO, yO)
    }

    function uh(OO) {
      var yO;
      tH = OO, null === (yO = dB) || void 0 === yO || yO.setEnvPrefs(OO)
    }

    function qh(OO) {
      var yO;
      gH = OO, null === (yO = dB) || void 0 === yO || yO.setLookPrefs(OO)
    }

    function xh(OO) {
      var yO;
      let EO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new URL(OO.url).origin,
        kO = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      if (OO.readyState === WebSocket.CLOSING || OO.readyState === WebSocket.CLOSED) return console.warn(`${jd} a closing or closed socket can't be attached`), null;
      const LO = dB;
      if (!LO || LO.isStopped) return console.warn(`${jd} no core is running to attach a socket to`), OO.close(), null;
      if (null === (0, MO.i)()) return console.warn(`${jd} the game has not started to attach a socket to`), OO.close(), null;
      if (AB > SE.u) return console.warn(`${jd} this core has attached all the sockets it can; reload to play on`), OO.close(), null;
      if (BH && !LH && (sV(LO, !1, "all"), LO.isStopped || IQ)) return OO.close(), null;
      Nh();
      const zO = AB++;
      if (!OV(LO, "open", zO, kO ? SE.lc.Resume : 0)) return OO.close(), null;
      kO || OE.e.reset(), lH = null === DH ? null : {
        join: DH,
        conn: zO,
        activated: !1
      }, OO.binaryType = "arraybuffer";
      const nO = new sk((() => {
          ! function(OO, yO) {
            if (cB !== yO || OO.isStopped || null === ah(yO, Id)) return;
            yO.detach(), cB = null, Xh(OO, yO, Id, "", !0), yO.ws.close()
          }(LO, dO)
        })),
        dO = {
          ws: OO,
          conn: zO,
          pending: [],
          pendingBytes: 0,
          left: !1,
          resume: kO,
          token: null,
          detach: () => {
            nO.dispose(), OO.removeEventListener("message", BO), OO.removeEventListener("open", HO), OO.removeEventListener("close", QO)
          }
        },
        BO = OO => {
          if (OO.data instanceof ArrayBuffer) {
            var yO;
            const EO = new Uint8Array(OO.data);
            nO.heard(), dO.token = null !== (yO = (0, ik.b)(EO)) && void 0 !== yO ? yO : dO.token,
              function(OO, yO, EO) {
                Kt(OO, (() => {
                  OO.rings.net.writeFrame(yO, EO) || OO.crash(wk.y, `a socket frame of ${EO.byteLength} bytes did not fit the net-in ring`)
                }));
                const kO = OO.rings.net.cursor >= Nd;
                !Zt() && (kO || OO.netWrittenSinceFrame >= xd) && sV(OO, !1, document.hidden ? "all" : "budget");
                Jt(OO)
              }(LO, zO, EO)
          }
        },
        HO = () => {
          kO || (0, wO.E)("wasm_socket_open", performance.now());
          for (const yO of dO.pending.splice(0)) OO.send(yO);
          dO.pendingBytes = 0
        },
        QO = OO => {
          if (cB === dO && LO.rings.net.cursor > 0 && sV(LO, !1, "all"), cB === dO) {
            if (dO.detach(), cB = null, Xh(LO, dO, OO.code, OO.reason) || Yh(LO, dO)) return;
            OV(LO, "close", zO), Ch(zO, dO.left), mh(zO, OO.code, OO.reason)
          }
        };
      return OO.addEventListener("message", BO), OO.addEventListener("open", HO), OO.addEventListener("close", QO), cB = dO, null === (yO = (0, MO.i)()) || void 0 === yO || yO.socketAttached(zO), (0, tO.v)({
        websocketUrl: EO
      }), zO
    }

    function Nh() {
      const OO = cB;
      if (!OO) return;
      const yO = dB,
        EO = OO.resume;
      EO && (Ih(), cB !== OO) || (cB = null, OO.detach(), OO.ws.close(), null !== yO && (Yh(yO, OO) || EO && Xh(yO, OO, Yd)) || (null !== yO && OV(yO, "close", OO.conn), Ch(OO.conn, OO.left)))
    }

    function Ih() {
      const OO = dB;
      null !== OO && !OO.isStopped && !IQ && !LH && OO.rings.net.cursor > 0 && sV(OO, !1, "all")
    }

    function Yh(OO, yO) {
      var EO;
      if (!yO.resume) return !1;
      const kO = GH;
      return null !== kO && null !== yO.token && "" !== yO.token && (kO.pendingHold = {
        conn: yO.conn,
        token: `${kO.roomId}:${yO.token}`
      }), OV(OO, "close", yO.conn), null === (EO = (0, MO.i)()) || void 0 === EO || EO.socketDetached(yO.conn), !0
    }

    function Xh(OO, yO, EO) {
      let kO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "",
        LO = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
      const zO = ah(yO, EO);
      if (null === zO) return !1;
      const {
        held: nO,
        token: dO,
        game: BO,
        joinedAt: HO
      } = zO;
      if (!OV(OO, "close", yO.conn, SE.z.Held)) return !0;
      console.warn(`${jd} the game's connection ${LO?"went silent":`dropped with code ${EO}`}, holding it`);
      const QO = {
        closeReason: kO,
        sinceJoinedMs: performance.now() - HO,
        game: BO
      };
      return (0, Nk.reportDisconnect)((0, By.c)(EO), VB, QO, LO ? "silent" : void 0), nO.heldConn = yO.conn, nO.dropCode = EO, nO.pendingHold = {
        conn: yO.conn,
        token: `${nO.roomId}:${dO}`
      }, LH || sV(OO, !1, "all"), !0
    }

    function ah(OO, yO) {
      const EO = GH,
        LO = fH,
        zO = OO.token;
      return null === EO || null === LO || IQ || OO.left || LO.conn !== OO.conn || null === zO || "" === zO ? null : (0, kO.j)(yO) && EO.resume.canHoldSeat() ? {
        held: EO,
        token: zO,
        game: LO.game,
        joinedAt: LO.joinedAt
      } : null
    }

    function Ch(OO, yO) {
      var EO;
      null === (EO = (0, MO.i)()) || void 0 === EO || EO.closeGame(OO), (0, jn.b)().close(OO), yO || (0, tO.v)({
        websocketUrl: null
      })
    }

    function Ph() {
      const OO = sH;
      if (null === OO) return;
      const yO = (0, MO.i)();
      IQ || null === yO || yO.fT(OO) ? sH = null : performance.now() - HH.pause >= rd && (HH.pause = performance.now(), console.warn(`${jd} the cmd ring had no room for SetPaused(${OO}): written before the next frame`))
    }

    function rh() {
      const OO = GH;
      GH = null, null === OO || void 0 === OO || OO.resume.dispose()
    }

    function Wh(OO, yO) {
      var EO, kO;
      const {
        heldConn: LO
      } = OO, zO = OO.resume.resumingConn;
      OO.heldConn = 0, OO.pendingHold = null, GH === OO && (GH = null), "left" === yO ? OO.resume.leave() : OO.resume.dispose(), 0 === jH || (null === (EO = cB) || void 0 === EO ? void 0 : EO.conn) !== jH || "left" === yO && (null === (kO = wH) || void 0 === kO ? void 0 : kO.conn) === jH || Mh(jH), "gaveUp" === yO && 0 !== zO && Mh(zO), 0 !== LO && "refused" !== yO && (console.info(`${jd} the game held through its drop ${"left"===yO?"was left":"is given up"}`), null === dB || dB.isStopped || OV(dB, "close", LO), Ch(LO, !1))
    }

    function Ah(OO, yO) {
      const EO = yO.indexOf(":");
      return {
        roomId: EO < 0 ? OO.roomId : yO.slice(0, EO),
        roomToken: yO.slice(EO + 1)
      }
    }

    function eh(OO) {
      (0, UO.logClientMeasurement)("join_preload", OO, {
        client: "wasm"
      })
    }

    function Sh(OO) {
      var yO;
      ZH = OO;
      const EO = OO.replayOffer && mH !== OO.conn;
      pH = EO ? OO.conn : 0, vH = EO || JH.has(OO.conn) ? 0 : OO.conn, NO.admitted(), OO.conn === jH && (jH = 0);
      const kO = GH;
      null !== kO && (null === (yO = fH) || void 0 === yO ? void 0 : yO.conn) === OO.conn && kO.resume.onInitialInfo(OO)
    }

    function Mh(OO) {
      var yO;
      const EO = cB;
      (null === EO || void 0 === EO ? void 0 : EO.conn) === OO && (EO.left = !0, null === (yO = (0, MO.i)()) || void 0 === yO || yO.socketLeft(), (0, tO.v)({
        websocketUrl: null
      }), Rh(OO) ? setTimeout((() => {
        cB === EO && Nh()
      }), Qy.f) : Nh())
    }

    function OV(OO, yO, EO) {
      let kO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        LO = !1;
      return Kt(OO, (() => {
        const {
          net: zO
        } = OO.rings;
        LO = "open" === yO ? zO.writeOpen(EO, kO) : zO.writeClose(EO, kO), LO || OO.crash(wk.y, `a socket ${yO} did not fit the net-in ring`)
      })), LO
    }

    function yV(OO, yO, EO) {
      let kO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const LO = "noContext" === yO ? "noContext" : "blockedAfterLoss" === yO ? "graphicsLost" : OO;
      (0, Nk.showUnsupported)(LO, "unsupported", EO, {
        ...kO,
        decline: yO
      })
    }
    const EV = 1500;

    function kV(OO) {
      return (0, Vk.C)(OO) && (0, Vk.F)(OO)
    }
    const LV = "wasmNoContextWaited";

    function zV(OO, yO) {
      const EO = (0, Vk.F)(OO),
        kO = EO ? (0, Vk.Tb)() : "",
        LO = yO || (0, Vk.Db)(kO) ? "blockedAfterLoss" : EO ? "noContext" : "unsupported",
        zO = `No WebGPU or WebGL2, and WebGL1 lacks ${OO.missing.join(", ")}`;
      return {
        decline: LO,
        detail: "" === kO ? zO : `${zO}; ${kO}`,
        details: {
          missing: OO.missing.join(",")
        },
        retries: "unsupported" !== LO && lQ
      }
    }
    const nV = "; again after a reload";

    function dV() {
      try {
        kt()
      } catch (OO) {
        console.warn(`${jd} stopping before the reload threw`, OO)
      }
    }

    function BV(OO) {
      console.warn(`${jd} ${OO}: reloading once more onto the wasm client`), (0, Zn.v)(), (0, Nk.flushCrashReports)(Ky.c).then(Ky.e, Ky.e)
    }

    function HV() {
      return lQ && "address" !== ey.s.reason
    }

    function QV(OO, yO, EO, kO) {
      return AH(OO, yO, EO, kO)
    }

    function hV() {
      null === MH || null === dB || dB.isStopped || IQ || null !== xB || null === Md || (xB = MH(Md, gV, wV().follow))
    }

    function VV() {
      var OO, yO, EO;
      return null !== (OO = null === (yO = HB) || void 0 === yO || null === (EO = yO.textures) || void 0 === EO ? void 0 : EO.files()) && void 0 !== OO ? OO : null
    }

    function tV(OO) {
      wV().follow((yO => {
        null !== yO && Promise.all([Promise.all([EO.e(285), EO.e(60)]).then((() => EO(55477))), (0, Zn.Q)()]).then((OO => {
          let [{
            followPagePackFiles: EO
          }, kO] = OO;
          const LO = null === kO || (0, Vk.C)(kO) ? "webgl" : kO.backend;
          EO(yO, Ln.h, LO, (OO => {
            Ln.h.setPageFiles(OO)
          }), gV)
        }), (yO => {
          console.warn(`${jd} the texture pack's files didn't load: the previews draw the shipped ones until the next opens`, yO), OO()
        }))
      }))
    }

    function gV(OO, yO) {
      console.warn(`${jd} ${OO}`, yO)
    }

    function wV() {
      return BB ??= new rn({
        load: OO => Promise.all([EO.e(285), EO.e(76)]).then((() => EO(55484))).then((yO => {
          let {
            startPageTexturePackFeed: EO
          } = yO;
          return EO(gV, OO)
        })),
        store: aO.g,
        Dh: OO => {
          DB.then((() => {
            (0, Nk.reportTexturePackFeedLoadFailure)(OO, VB)
          }))
        }
      }), BB
    }
    const bV = OO => wV().follow(OO);

    function DV() {
      return wV().loaded()
    }
    const UV = function(OO, yO, EO) {
        let kO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => performance.now(),
          LO = 0;
        return async function(zO, nO) {
          let dO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !0;
          const BO = ++LO,
            HO = kO() + yO,
            QO = await
          function(OO, yO) {
            let EO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {};
            return new Promise((kO => {
              const LO = setTimeout((() => {
                kO(null), OO.then((OO => {
                  null !== OO && (OO.joinedWithout(), EO(OO))
                }))
              }), yO);
              OO.then((OO => {
                clearTimeout(LO), kO(OO)
              }))
            }))
          }(OO(zO), yO, (OO => {
            BO === LO && dO() && nO(OO, kO() + yO).catch((OO => {
              EO("the texture pack step after the join failed", OO)
            }))
          }));
          return null === QO ? null : nO(QO, HO)
        }
      }((OO => (0, Ny.k)(OO) ? wV().request() : wV().forJoin()), Pn.b, gV),
      RV = function(OO, yO) {
        let EO = !1;
        return {
          setGamePackConfirm: OO => {
            EO = null !== OO, yO(OO)
          },
          packStep: (yO, kO, LO) => OO(yO, kO, (() => EO && LO()))
        }
      }(UV, (OO => {
        wV().setGamePackConfirm(OO)
      }));

    function KV(OO) {
      RV.setGamePackConfirm(OO)
    }

    function cV() {
      if (IQ || null !== LQ || null === OQ || null === kQ) return;
      const {
        backend: OO,
        canvas: yO,
        fallbackReason: EO,
        adapterVendor: kO
      } = kQ, LO = OQ;
      OQ = null;
      try {
        LQ = LO({
          backend: OO,
          canvas: yO,
          fallbackReason: EO,
          adapterVendor: kO,
          joinedGame: () => IQ ? null : wH,
          canSend: () => !IQ && null !== wH && wH.conn === vH,
          inGame: fV,
          shaderPackReach: () => {
            var OO, yO;
            return null !== (OO = null === (yO = aB) || void 0 === yO ? void 0 : yO.reachInJoinedGame()) && void 0 !== OO ? OO : null
          },
          shaderPackImpl: () => {
            var OO, yO;
            return null !== (OO = null === (yO = aB) || void 0 === yO ? void 0 : yO.implInJoinedGame()) && void 0 !== OO ? OO : null
          },
          shaderPackSpotFrames: () => {
            var OO, yO;
            return null !== (OO = null === (yO = dB) || void 0 === yO ? void 0 : yO.shaderPackSpotFrames()) && void 0 !== OO ? OO : null
          },
          HJ: () => NB,
          msaa: () => EQ > 1,
          writeCmd: (OO, yO, EO) => null !== Md && Md(OO, yO, EO),
          takeFailedMeshJobs: () => {
            var OO, yO;
            return null !== (OO = null === (yO = JB) || void 0 === yO ? void 0 : yO.takeFailedMeshJobs()) && void 0 !== OO ? OO : 0
          },
          readLoadCounts: OO => {
            var yO, EO;
            return null !== (yO = null === (EO = dB) || void 0 === EO ? void 0 : EO.readLoadCounts(OO)) && void 0 !== yO && yO
          },
          mainStalled: (OO, yO, EO, kO) => {
            (0, Nk.reportMainStall)(OO, yO, EO, kO, VB)
          },
          Cp: OO => {
            var yO, EO, kO;
            return null !== (yO = null === (EO = rH) || void 0 === EO || null === (kO = EO.Cp) || void 0 === kO ? void 0 : kO.call(EO, OO)) && void 0 !== yO ? yO : -1
          }
        })
      } catch (zO) {
        console.error(`${jd} the frame telemetry didn't start`, zO)
      }
    }

    function FV(OO, yO) {
      try {
        var EO, kO, LO;
        const zO = aH && null !== (EO = null === (kO = dB) || void 0 === kO || null === (LO = kO.lastHeader) || void 0 === LO ? void 0 : LO.renderPending) && void 0 !== EO ? EO : 0;
        (0, zz.g)(yO, OO, fV() && !(null !== Tn), zO)
      } catch (zO) {
        (0, zz.C)(), console.error(`${jd} the quality steps stopped`, zO)
      }
    }

    function fV() {
      return null !== wH && ZQ === wH && !IQ
    }

    function GV(OO) {
      const yO = LQ;
      LQ = null;
      try {
        null === yO || void 0 === yO || yO.stop()
      } catch {}
      console.error(`${jd} the frame telemetry threw: it stops`, OO)
    }

    function ZV(OO) {
      var yO, EO, kO, LO;
      if ((0, jn.b)().fire(OO), "message" === OO.type) {
        if (nH++, OO.Rd === SE.Uc.ERROR && null !== DH) {
          var zO;
          const {
            text: yO,
            dropsCache: EO
          } = (0, By.i)((new TextDecoder).decode(OO.payload));
          NH ||= EO, (null === (zO = lH) || void 0 === zO ? void 0 : zO.conn) === OO.conn && (IH = yO)
        } else if (OO.Rd === ME.vc.ResumeComplete) {
          var nO;
          mH = OO.conn, OO.conn === pH && (pH = 0, vH = JH.has(OO.conn) ? 0 : OO.conn), null === (nO = GH) || void 0 === nO || nO.resume.onResumeComplete(OO.conn)
        }
        return
      }
      OO.phase === SE.C.Left ? dH = OO.conn : OO.phase === SE.C.Activated && (null === (yO = lH) || void 0 === yO ? void 0 : yO.conn) === OO.conn ? lH.activated = !0 : OO.phase === SE.C.Resumed ? function(OO) {
        var yO, EO;
        jH = OO;
        const kO = GH;
        if (null === kO || 0 === kO.heldConn || (null === (yO = cB) || void 0 === yO ? void 0 : yO.conn) !== OO || !cB.resume || null === fH) return;
        console.info(`${jd} the game resumed on conn ${OO}, waiting for its InitialInfo`);
        const LO = kO.heldConn;
        kO.heldConn = 0, cB.resume = !1, fH.conn = OO, (null === (EO = cH) || void 0 === EO ? void 0 : EO.conn) === LO && (cH = {
          conn: OO,
          info: cH.info
        }), OE.e.apply({
          shopInfo: null,
          _shopVersion: Iy.b
        })
      }(OO.conn) : OO.phase === SE.C.Held ? function(OO) {
        var yO;
        const EO = GH,
          kO = null !== (yO = null === EO || void 0 === EO ? void 0 : EO.pendingHold) && void 0 !== yO ? yO : null;
        if (null !== EO && null !== kO && kO.conn === OO) return EO.pendingHold = null, EO.heldConn = OO, jH = 0, console.warn(`${jd} the core holds the game, reconnecting`), void EO.resume.onDropped(kO.token);
        if (OO === jH) {
          jH = 0;
          const yO = dB;
          null === yO || yO.isStopped || (console.info(`${jd} the core held again a resumed game the shell ended before its InitialInfo: closing it again`), OV(yO, "close", OO))
        }
      }(OO.conn) : OO.phase === SE.C.Closed && (null === (EO = GH) || void 0 === EO || null === (kO = EO.pendingHold) || void 0 === kO ? void 0 : kO.conn) === OO.conn && (GH.heldConn === OO.conn ? function(OO) {
        const yO = OO.heldConn,
          EO = OO.dropCode;
        Wh(OO, "refused"), console.info(`${jd} the core didn't hold the game through its drop: it hadn't started`), queueMicrotask((() => {
          Ch(yO, !1), mh(yO, EO, "", !0)
        }))
      }(GH) : GH.pendingHold = null), OO.phase !== SE.C.Held && OO.phase !== SE.C.Left && OO.phase !== SE.C.Closed || (JH.add(OO.conn), OO.conn === vH && (vH = 0));
      const dO = Object.keys(SE.C).find((yO => SE.C[yO] === OO.phase)),
        BO = 0 === OO.code ? "" : ` (code ${OO.code})`;
      console.info(`${jd} conn ${OO.conn}: ${null!==dO&&void 0!==dO?dO:OO.phase}${BO}, ${nH} raw messages so far`), (null === (LO = wH) || void 0 === LO ? void 0 : LO.conn) !== OO.conn || OO.phase !== SE.C.Left && OO.phase !== SE.C.Closed || Uh(null), KH !== OO.conn || OO.phase !== SE.C.Left && OO.phase !== SE.C.Closed || (KH = null, null === wH && null === DH && zn.c.setGame(void 0));
      for (const QO of [...XH]) try {
        QO(OO.conn, OO.phase, OO.code)
      } catch (HO) {
        (0, Ok.m)(HO, `${jd} a connection listener threw`)
      }
    }
    const vV = 9e4,
      JV = 1e3;

    function pV() {
      (0, Zn.v)(), iQ.forget(), null === wH && null === DH || (0, yL.h)(), queueMicrotask((() => {
        dV(), (0, Nk.flushCrashReports)(Ky.c).then(Ky.e, Ky.e)
      }))
    }

    function mV() {
      const OO = dB;
      null === OO || OO.isStopped || null === cB || LH || !OO.hasPendingCommands() || sV(OO, !1, "budget")
    }

    function jV(OO) {
      var yO;
      const EO = wH;
      OO.persisted || null === EO || (null === (yO = cB) || void 0 === yO ? void 0 : yO.conn) !== EO.conn || cB.left || EO.leave()
    }

    function sV(OO, yO, kO) {
      let LO = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3],
        zO = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "other";
      const nO = LH;
      LH = !0;
      try {
        const dO = OO.rings.net.cursor >= Nd;
        dO && "all" !== kO && !document.hidden && Ht("backlog", `a shown tab's net-in is ${OO.rings.net.cursor} bytes behind: one frame reads it all`);
        return function(OO, yO, kO, LO, zO, nO) {
          var dO, BO, HO, QO, hO;
          if (IQ) return !1;
          const VO = performance.now();
          if (Kt(OO, iV), IQ || OO.isStopped) return !1;
          MV() && rB("modelsIn");
          Ph(), eB = performance.now();
          const tO = eB;
          dH = null, BH = !1, (0, SO.R)(), null === (dO = iB) || void 0 === dO || dO.beforeFrame(), Uz(eB, OO), (0, SO.J)(eB, lV), kH = !0;
          const gO = yO && SV();
          let bO;
          try {
            bO = OO.frame(eB, gO, kO)
          } finally {
            kH = !1
          }
          if (!bO) return !1;
          const UO = OO.lastFrameKind;
          null === (BO = nQ) || void 0 === BO || BO.frame(OO, UO, {
            enteredMs: VO,
            coreStartMs: tO,
            raf: zO,
            nested: nO,
            skippedAnimationFrames: zH
          }), nO || (zH = 0);
          yQ.observe(null !== (HO = null === (QO = OO.lastHeader) || void 0 === QO ? void 0 : QO.chunksCancelled) && void 0 !== HO ? HO : 0);
          const RO = (0, KE.e)(UO);
          (function(OO) {
            null !== kd && kd.afterFrame(performance.now(), OO)
          })(RO), null === (hO = dQ) || void 0 === hO || hO.frame(OO, eB), yO && (pQ = RO);
          RO && ((0, gE.d)(eB), KQ.frame(eB), jQ.end());
          if (null !== LQ) try {
            LQ.frameRan(OO, eB, performance.now(), UO)
          } catch (cO) {
            GV(cO)
          }
          "drawn" === UO && eV() && function() {
            for (const OO of [...Fn]) OO()
          }();
          OO.forEachNetOut(Ot);
          const KO = cB;
          null !== dH && (null === KO || void 0 === KO ? void 0 : KO.conn) === dH && yt(KO, Qy.j);
          AV(OO), vQ.watching && function(OO) {
            const yO = vQ.frame(ZQ, OO.headerWord(ME.I.LoadSteps));
            if (null === yO) return;
            setTimeout((() => {
              wH === yO && ZQ !== yO && (0, wO.v)()
            }), 0)
          }(OO);
          (function(OO) {
            const yO = 0 !== (OO.headerWord(ME.I.LoadSteps) & ME.Z.JoinPreload);
            yO !== RH && (RH = yO, (0, Nk.setCrashAdPreload)(yO), (0, Pk.V)())
          })(OO), yO && (! function(OO) {
            var yO, kO, LO, zO, nO;
            if (null === wH || !SV()) return;
            const dO = OO.headerWord(ME.I.LoadSteps);
            null === RQ || ZQ === wH && !RQ.frame(eB, 0 !== (dO & ME.$.TerrainDrawn)) || (RQ = null);
            if (0 === (dO & ME.Z.PlayerBound)) return;
            const BO = OO.lastHeader,
              HO = !aH || 0 === (null === BO || void 0 === BO ? void 0 : BO.renderPending);
            !tQ && HO && (tQ = !0, performance.mark(qd));
            if (ZQ === wH) return;
            const QO = null !== (yO = null === BO || void 0 === BO ? void 0 : BO.firstView) && void 0 !== yO ? yO : SE.Z.NotYet;
            if (aH && QO === SE.Z.NotYet) return void(0, dL.i)();
            if (VQ && (!0 !== (null === (kO = (0, MO.i)()) || void 0 === kO ? void 0 : kO.isSessionLive) || !HO)) return;
            var hO;
            ZQ = wH, jQ.shown(), Vn().view(), aH && null !== fH && (0, vz.d)(fH.game, null !== (hO = OO.firstViewTerrainCodes()) && void 0 !== hO ? hO : []);
            const VO = wH;
            if (setTimeout((() => {
                if (wH === VO) {
                  const OO = performance.now();
                  (0, dL.g)((() => {
                    wH === VO && (0, wO.s)(OO)
                  }))
                }
              }), 0), null === (LO = aB) || void 0 === LO || LO.playable(), function() {
                clearTimeout(KB), KB = setTimeout((() => {
                  fV() && ft((OO => {
                    let {
                      prefetchWorldgenWorker: yO
                    } = OO;
                    yO()
                  }))
                }), ed)
              }(), lE(VO, Gt), VQ) return;
            VQ = !0, cQ.done(), KQ.shown(), performance.mark(qn.c), null === (zO = dQ) || void 0 === zO || zO.view(), (0, pL.n)("render") && Promise.all([EO.e(104), EO.e(64)]).then((() => EO(7059))).then((OO => {
              let {
                renderDebugPlayable: yO
              } = OO;
              yO()
            }), (OO => {
              console.warn("The render debug topic didn't load", OO)
            }));
            const tO = Math.round(performance.now()),
              gO = OO.readViewQueuedPrograms();
            null !== gO && (0, wO.E)("wasm_view_links", tO, (0, DO.Xb)(gO));
            const bO = null === UQ || null === bQ ? 0 : Math.max(0, bQ - UQ),
              UO = null === UQ ? null : Math.max(0, tO - UQ),
              RO = aH ? OO.readFirstViewWait(bO, null !== UO && void 0 !== UO ? UO : 0) : null;
            null !== RO && (0, wO.D)(RO);
            let KO = null;
            if (aH && QO !== SE.Z.Drawn) {
              const yO = QO === SE.Z.HeldBackstop ? "held_draws" : "long",
                {
                  cause: EO
                } = PV(OO);
              if (console.warn(`${jd} playable at ${tO} ms on the first view's ${yO} backstop, ${EO}: it wasn't drawn whole in time`), KO = {
                  backstop: yO,
                  cause: EO
                }, (0, wO.E)("wasm_view_backstop", tO, `${yO}:${EO}`), "long" === yO) {
                var cO, FO;
                const yO = null !== (cO = null === (FO = fH) || void 0 === FO ? void 0 : FO.game) && void 0 !== cO ? cO : "";
                RQ = new EL.e((() => {
                  const {
                    cause: EO,
                    census: kO
                  } = PV(OO);
                  (0, Nk.reportFirstViewNoTerrain)(yO, EO, kO, VB), (0, Ay.q)("noTerrain")
                }))
              }
            } else console.info(`${jd} playable at ${tO} ms${aH?"":" (no renderer)"}`);
            null === (nO = nQ) || void 0 === nO || nO.playable({
              at: tO,
              sinceBoundMs: UO,
              rendererBound: aH,
              shownBy: KO
            }), setTimeout(SH, 0), (0, zE.e)().catch((OO => {
              console.error(`${jd} item sprites didn't load, so item particles show the missing texture`, OO)
            })), Wz.c.warm()
          }(OO), RO && null !== wH && 0 !== (OO.headerWord(ME.I.LoadSteps) & ME.$.MeshLanded) && (JQ = wH), (0, Az.g)(null !== wH && JQ === wH && ZQ !== wH), (0, Az.j)(null !== wH));
          (0, wk.Q)(OO, {
            worldgen: fB,
            mesh: JB
          }),
          function(OO) {
            OO.forEachEvent(Kz);
            for (const yO of Rz) try {
              (0, gz.b)(yO)
            } catch (cO) {
              if ((0, Ok.h)(cO)) {
                OO.crashOn(wk.l, cO);
                break
              }
              console.error(`${bz} an input action listener threw`, cO)
            }
            Rz.length = 0
          }(OO), LO && (0, RE.b)();
          return !OO.isStopped
        }(OO, yO, "all" === kO || dO, LO, "animationFrame" === zO && !nO, nO)
      } finally {
        LH = nO, nO || (MB = performance.now(), bh())
      }
    }

    function oV(OO) {
      console.error(`${jd} a frame-start listener threw`, OO)
    }

    function iV() {
      var OO, yO, EO, kO;
      null === (OO = TB) || void 0 === OO || OO.drain(Md, OB), null === (yO = IB) || void 0 === yO || yO.drain(Md), null === (EO = YB) || void 0 === EO || EO.drain(performance.now()), eH(Md), null === (kO = xB) || void 0 === kO || kO.drain()
    }

    function lV(OO) {
      console.error(`${jd} a before-frame listener threw`, OO)
    }

    function TV(OO) {
      var yO, EO;
      const kO = dB;
      if (null === kO) return;
      if (NV()) return void KQ.shown();
      const LO = KQ.end(OO, performance.now());
      if (null === LO) return;
      const {
        cause: zO,
        census: nO,
        loadSteps: dO
      } = PV(kO), BO = {
        cause: zO,
        bound: 0 !== (dO & ME.Z.PlayerBound),
        preload: 0 !== (dO & ME.Z.JoinPreload),
        startupLoaded: SV(),
        renderPending: null !== (yO = null === (EO = kO.lastHeader) || void 0 === EO ? void 0 : EO.renderPending) && void 0 !== yO ? yO : 0,
        wait: kO.readFirstViewWait(0, 0),
        canvasEmpty: null !== kQ && (0, kL.h)(kQ.element, kQ.canvas)
      };
      BO.bound && null === BO.wait && console.warn(`${jd} the first view's wait couldn't be read as the load ended: its report says lacked none`), (0, Nk.reportFirstViewUnshown)(GQ, LO, BO, nO, VB), "hidden" !== OO && "pagehide" !== OO || (0, Nk.flushCrashReports)(Ky.c)
    }

    function uV() {
      document.hidden ? (mQ = !0, TV(xV())) : KQ.pageShown(performance.now())
    }

    function qV() {
      TV(document.hidden ? xV() : "pagehide")
    }

    function xV() {
      return (0, Uk.d)(performance.now()) ? "ad" : "hidden"
    }

    function NV() {
      var OO;
      return !0 === (null === (OO = dB) || void 0 === OO ? void 0 : OO.isStopped) || IQ || (0, Zn.i)()
    }

    function IV() {
      var OO, yO, EO;
      return null !== (OO = null !== (yO = null === (EO = fH) || void 0 === EO ? void 0 : EO.game) && void 0 !== yO ? yO : UH) && void 0 !== OO ? OO : ""
    }

    function YV() {
      FQ || (FQ = !0, cQ.start(performance.now(), document.hidden, gB && null !== dB ? "core_ready" : "boot") && (fQ = !0, document.addEventListener("visibilitychange", aV), window.addEventListener("pagehide", CV), lQ && (BO.l.subscribe("leftPlayPage", (() => {
        XV("left")
      })), BO.l.subscribe("joinFailed", (() => {
        cQ.done()
      }))), (0, Nk.warmCrashCounts)()))
    }

    function XV(OO) {
      var yO, EO;
      if (NV() || "left" !== OO && lQ && !(0, Dk.d)(window.location.pathname)) return void cQ.done();
      const kO = performance.now(),
        LO = cQ.end(OO, kO);
      if (null === LO) return;
      const zO = null !== (yO = null === (EO = (0, VO.c)()) || void 0 === EO ? void 0 : EO.endedAt) && void 0 !== yO ? yO : null,
        nO = (0, VO.d)() ? "showing" : null !== zO && zO >= kO - LO.waitedMs ? "shown" : "none";
      (0, Nk.reportBootUnshown)(IV(), LO, {
        matchmaking: (0, EE.b)(),
        pack: (0, bO.c)(),
        videoAd: nO
      }, VB), "hidden" !== OO && "pagehide" !== OO || (0, Nk.flushCrashReports)(Ky.c)
    }

    function aV() {
      document.hidden ? XV("hidden") : cQ.pageShown(performance.now())
    }

    function CV() {
      XV(document.hidden ? "hidden" : "pagehide")
    }

    function PV(OO) {
      const yO = (0, MO.i)(),
        EO = (0, MO.p)(),
        kO = null === yO || null === EO ? null : EO.readDrawCensus(yO.api),
        LO = OO.headerWord(ME.I.LoadSteps);
      return {
        cause: (0, EL.o)(LO, kO),
        census: kO,
        loadSteps: LO
      }
    }
    const rV = {
      WorldgenQueued: "wasm_worldgen_queued",
      WorldgenGenerated: "wasm_worldgen_generated",
      ChunkRequested: "wasm_chunk_requested",
      ChunkStored: "wasm_chunk_stored",
      MeshLanded: "wasm_mesh_landed",
      PlayerChunk: "wasm_player_chunk",
      TerrainDrawn: "wasm_terrain_drawn"
    };

    function WV(OO) {
      return Object.entries(rV).filter((yO => {
        let [EO] = yO;
        return 0 !== (OO & ME.$[EO])
      })).map((OO => {
        let [, yO] = OO;
        return yO
      }))
    }

    function AV(OO) {
      var yO;
      if (VQ) return void
      function(OO) {
        var yO;
        const EO = !0 === (null === (yO = lH) || void 0 === yO ? void 0 : yO.activated) ? lH.join : null,
          kO = wQ.take(OO.headerWord(ME.I.LoadSteps), {
            activated: EO,
            joining: DH,
            joined: null !== wH
          });
        if (0 === kO) return;
        const LO = performance.now();
        for (const zO of WV(kO))(0, wO.x)(zO, LO)
      }(OO);
      if (null === bQ && SV() && (bQ = performance.now()), null === wH || 0 === (OO.headerWord(ME.I.LoadSteps) & ME.Z.PlayerBound) ? UQ = null : UQ ??= performance.now(), null === DH && null === wH) return;
      null === bQ || DQ || (DQ = !0, (0, wO.E)("wasm_startup_loaded", bQ));
      let EO = 0;
      null !== wH ? EO = -1 : !0 === (null === (yO = lH) || void 0 === yO ? void 0 : yO.activated) && (EO = ~ME.$.TerrainDrawn);
      const kO = OO.headerWord(ME.I.LoadSteps) & EO & ~gQ;
      if (0 === kO) return;
      gQ |= kO;
      const LO = performance.now();
      0 !== (kO & ME.$.PlayerChunk) && (cQ.done(), KQ.playerChunk(LO, document.hidden), GQ = IV(), (0, Nk.warmCrashCounts)());
      for (const zO of WV(kO))(0, wO.E)(zO, LO)
    }

    function eV() {
      return aH && SV()
    }

    function SV() {
      return XB && MV()
    }

    function MV() {
      return null === TB || TB.startupDone
    }

    function Ot(OO, yO) {
      const EO = cB;
      (null === EO || void 0 === EO ? void 0 : EO.conn) === OO ? yt(EO, yO) : hH++
    }

    function yt(OO, yO) {
      const {
        ws: EO
      } = OO;
      return EO.readyState === WebSocket.OPEN ? (EO.send(yO), !0) : EO.readyState === WebSocket.CONNECTING && OO.pendingBytes + yO.byteLength <= Pd ? (OO.pending.push(yO.slice()), OO.pendingBytes += yO.byteLength, !0) : (hH++, !1)
    }

    function Et() {
      return null !== wH && eV()
    }

    function kt() {
      var OO, yO, EO, kO, LO, zO, nO, dO, BO, HO, QO, hO, VO, tO, gO, wO, bO, DO, UO;
      IQ = !0, sQ.stop(), jQ.end(), (0, Sn.endLookDebugTake)(), kd = null, rh(), (0, SO.O)().unlockPointer(), (0, SO.M)(null), null === (OO = lB) || void 0 === OO || OO(), lB = null, null === (yO = (0, MO.p)()) || void 0 === yO || yO.followCursorAim(null), (0, RE.w)(), (0, MO.g)(), hB.stop(), null === (EO = HQ) || void 0 === EO || EO(), HQ = null, null === (kO = QQ) || void 0 === kO || kO(), QQ = null, null === (LO = hQ) || void 0 === LO || LO(), hQ = null,
        function() {
          var OO;
          Hn = null, Qn = null, null === (OO = hn) || void 0 === OO || OO.sessionStopped()
        }(), null === (zO = LQ) || void 0 === zO || zO.stop(), LQ = null, null === (nO = zQ) || void 0 === nO || nO.stop(), zQ = null, (0, BL.p)(null), null === (dO = FB) || void 0 === dO || dO(), FB = null, null === (BO = fB) || void 0 === BO || BO.stop(), fB = null, null === (HO = JB) || void 0 === HO || HO.stop(), JB = null, null !== (QO = HB) && void 0 !== QO && null !== (hO = QO.textures) && void 0 !== hO && hO.assets && (0, En.l)(null), null === (VO = HB) || void 0 === VO || VO.stop(), HB = null, QB = null;
      const RO = pB;
      pB = null, RO && (RO.stop(), Ut(RO)), null === (tO = IB) || void 0 === tO || tO.dispose(), IB = null, null === (gO = YB) || void 0 === gO || gO.dispose(), YB = null, TB = null, null === (wO = qB) || void 0 === wO || wO(), qB = null, null === (bO = oB) || void 0 === bO || bO(), oB = null, null !== EH && (clearTimeout(EH), EH = null), null === (DO = iB) || void 0 === DO || DO.stop(), iB = null, hh(), zn.c.release(), Nh();
      const KO = xB;
      xB = null;
      try {
        null === KO || void 0 === KO || KO.dispose()
      } catch (cO) {
        console.warn(`${jd} the sky's images didn't release`, cO)
      }(0, ez.d)(null), null === (UO = zB) || void 0 === UO || UO.pagePreviews().endSession(null === (0, Yy.s)())
    }

    function Lt(OO) {
      if (!(0, HO.d)() || null !== PQ) return;
      let yO = null,
        EO = null,
        kO = !1,
        LO = !1;
      const zO = {
        cancel: () => {
          var OO;
          kO = !0, LO || Vn().releaseHeld(), null !== yO && (clearTimeout(yO), yO = null), null === (OO = EO) || void 0 === OO || OO(), EO = null, PQ === zO && (PQ = null)
        }
      };
      PQ = zO;
      let nO = performance.now();
      const dO = () => {
          yO = setTimeout(BO, 500)
        },
        BO = () => {
          var BO, QO;
          if (yO = null, kO) return;
          const hO = (VO = function(OO) {
            var yO, EO;
            const kO = dB;
            return {
              on: (0, HO.d)(),
              playPage: lQ,
              sessionLive: gB && null !== kO && !kO.isStopped && !IQ && !CQ,
              inGame: null !== wH || null !== DH || null !== lH,
              replay: OO,
              leaveShown: null !== qH || null !== GH,
              socketOpen: null !== cB && !cB.left,
              leaveUnwalked: BH || LH || kH,
              previewsOpen: null !== zB && !zB.pagePreviews().canDropInstance(),
              previewsStopped: null !== (yO = null === (EO = zB) || void 0 === EO ? void 0 : EO.pagePreviews().isStopped) && void 0 !== yO && yO,
              loaderCan: (0, Xy.b)()
            }
          }(OO())).on ? VO.playPage ? VO.sessionLive ? VO.inGame ? {
            reason: "inGame",
            wait: "never"
          } : VO.replay ? {
            reason: "replay",
            wait: "never"
          } : VO.leaveShown ? {
            reason: "leaveShown",
            wait: "never"
          } : VO.loaderCan ? VO.previewsStopped ? {
            reason: "previewsStopped",
            wait: "never"
          } : VO.socketOpen ? {
            reason: "socketOpen",
            wait: "poll"
          } : VO.leaveUnwalked ? {
            reason: "leaveUnwalked",
            wait: "poll"
          } : VO.previewsOpen ? {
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
          var VO;
          if (null === hO) return LO = !0, zO.cancel(), void
          function() {
            var OO, yO, EO, kO, LO, zO, nO, dO;
            const BO = dB;
            if (null === BO) return;
            const HO = performance.now();
            let QO = null;
            try {
              QO = (0, Yy.w)()
            } catch {
              QO = null
            }
            const hO = null === QO ? 0 : QO.buffer.byteLength / 1048576;
            BO.retire(), kt(), null === (OO = aQ) || void 0 === OO || OO(), aQ = null;
            const VO = null === (yO = null === (EO = zB) || void 0 === EO ? void 0 : EO.pagePreviews().dropInstance()) || void 0 === yO || yO;
            null === (kO = XQ) || void 0 === kO || null === (LO = kO.__destroy_into_raw) || void 0 === LO || LO.call(kO), XQ = null, dB = null, tB = null, Md = null, OB = null, aH = !1, rH = null, CH = null, kQ = null, aB = null, XB = !1, Lh.forgetInstance(), null === (zO = zB) || void 0 === zO || zO.pageBuiltInAnimationPack().forgetInstance(), null === (nO = qE.wasmNetReady) || void 0 === nO || nO.call(qE, (() => 0)), delete window[Xn], mB = null;
            const tO = qQ;
            if (qQ = null, xQ = null === tO ? 0 : FE(tO), null === (dO = uQ) || void 0 === dO || dO.remove(), uQ = null, !VO) return void BV("the previews kept the page's renderer as the core recycled");
            try {
              var gO;
              null === (gO = QO) || void 0 === gO || gO.grow(0)
            } catch (wO) {
              console.warn(`${jd} the old core's memory would not detach its views`, wO)
            }
            if (!(0, Xy.o)()) return void BV("the loader kept the core's instance as it recycled");
            QO = null, gB = !1, DB = bB(), IQ = !1, CQ = !0, rQ++, hB.resume(), (0, Zn.e)(), globalThis.__bloxdCoreRecycles = rQ, console.info(`${jd} core recycled: ${hO.toFixed(1)} MiB wasm memory dropped in ${Math.round(performance.now()-HO)} ms`)
          }();
          const tO = null !== (BO = null === (QO = zB) || void 0 === QO ? void 0 : QO.pagePreviews()) && void 0 !== BO ? BO : null;
          if ("previews" !== hO.wait || null === tO) return "poll" !== hO.wait || performance.now() - nO >= 15e3 ? (zO.cancel(), void console.info(`${jd} core kept: ${hO.reason}`)) : void dO();
          EO = tO.onIdle((() => {
            EO = null, kO || (nO = performance.now(), dO())
          }))
        };
      (0, HO.c)().then((OO => {
        if (!kO) {
          if (null !== OO) return zO.cancel(), void console.info(`${jd} core kept: ${OO}`);
          nO = performance.now(), dO()
        }
      }))
    }

    function zt() {
      hB.freeSounds()
    }

    function nt() {
      var OO;
      if (null === (OO = PQ) || void 0 === OO || OO.cancel(), !CQ) return;
      CQ = !1;
      const yO = performance.now();
      Eh(YQ, (() => {})), DB.then((OO => {
        console.info(`${jd} core rebooted after recycle ${rQ}: ${null===OO?"failed":"running"} in ${Math.round(performance.now()-yO)} ms`)
      }))
    }

    function dt(OO, yO) {
      var EO, kO;
      const LO = null !== (EO = null === (kO = pB) || void 0 === kO ? void 0 : kO.details()) && void 0 !== EO ? EO : {},
        zO = OO.site === od || OO.site === ld || OO.site === Nk.RENDER_RELOAD_SITE || OO.site === Td ? OO.error instanceof WebAssembly.RuntimeError || OO.error instanceof Bk.b : !(0, Vk.G)(OO.error) && (0, wk.L)(OO);
      zO && OO.error instanceof Error && (0, Yy.V)(OO.error);
      const nO = zO || OO.site === wk.z ? (0, Nk.readTrap)(OO.error) : null,
        dO = null !== nO && (0, Ek.d)(nO.kind, nO.refusedBytes) ? nO.refusedBytes : 0,
        BO = (0, Tk.l)(),
        HO = null === mB ? (0, Cz.i)(function() {
          try {
            return (0, Yy.w)().buffer.byteLength
          } catch {
            return 0
          }
        }(), dO, BO) : mB.ceilingMayRefuse(dO, BO),
        QO = dO > 0 && !HO && HV() && !(0, Zn.i)() ? (0, Tk.n)() : void 0;
      var hO;
      if (kt(), (0, Zn.i)()) return iQ.releaseNow(), console.warn(`${jd} the session stopped at ${OO.site} as the page reloads`, OO.error), void((0, Vk.G)(OO.error) || (null === (hO = OO.header) || void 0 === hO ? void 0 : hO.lastError) === SE.G.CoreBusy || (0, Nk.reportStoppedCore)(OO, yO, nO, {
        memoryDetails: LO,
        memoryStep: QO
      }));
      (0, Nk.showCrash)(OO, yO, nO, {
        memoryDetails: LO,
        memoryStep: QO
      })
    }

    function Bt(OO) {
      var yO, EO;
      let {
        text: kO,
        reload: LO,
        stillBlocked: zO
      } = OO;
      if (NQ) return;
      NQ = !0, cQ.done(), (0, Pk.db)(), null === (yO = qH) || void 0 === yO || yO.abort(), qH = null, zn.c.release();
      const nO = lQ ? null !== (EO = kO.cancel) && void 0 !== EO ? EO : "general:back" : null;
      !async function(OO, yO, EO) {
        let kO = OO;
        for (; await uy(kO) && yO;) {
          if (null === EO || GE(!1) || GE(!0)) return void(0, Ky.e)();
          kO = EO
        }
        lQ && (0, Ky.d)("/")
      }({
        ...kO,
        cancel: nO
      }, LO, null === zO ? null : {
        ...zO,
        cancel: nO
      })
    }

    function Ht(OO, yO) {
      const EO = performance.now();
      return !(EO - HH[OO] < rd) && (HH[OO] = EO, console.warn(`${jd} ${yO}`), !0)
    }

    function Qt(OO) {
      const {
        input: yO,
        net: EO,
        worker: kO
      } = OO.rings, LO = OO.optionsDropped, zO = yO.dropped + LO + EO.dropped + kO.dropped + hH;
      zO !== QH && Ht("dropped", `${zO} records dropped so far (input ${yO.dropped}, options ${LO}, net ${EO.dropped}, worker ${kO.dropped}, net-out ${hH})`) && (QH = zO)
    }

    function ht() {
      var OO, yO;
      const EO = (0, Ck.h)();
      if (null === EO) return null;
      const kO = (0, dn.j)((0, OL.j)(EO), Vn().distanceCeiling());
      return {
        ...kO,
        horizontal: Math.min(kO.horizontal, null !== (OO = null === (yO = pB) || void 0 === yO ? void 0 : yO.shedDistanceInUse()) && void 0 !== OO ? OO : 1 / 0)
      }
    }

    function Vt(OO) {
      var yO;
      return (null === (yO = qQ) || void 0 === yO ? void 0 : yO.surface) === OO
    }
    const tt = new WeakSet;

    function gt(OO) {
      var yO, EO;
      return {
        samples: aH ? EQ : null,
        sunShadows: OO,
        renderDistance: null !== (yO = null === (EO = ht()) || void 0 === EO ? void 0 : EO.horizontal) && void 0 !== yO ? yO : null
      }
    }

    function wt(OO) {
      UH = OO, (0, Pk.V)()
    }

    function bt() {
      var OO, yO, EO;
      const kO = ht();
      return {
        ...null === (OO = pB) || void 0 === OO ? void 0 : OO.pageKillSnapshot(),
        renderDistance: null !== (yO = null === kO || void 0 === kO ? void 0 : kO.horizontal) && void 0 !== yO ? yO : null,
        renderDistanceVertical: null !== (EO = null === kO || void 0 === kO ? void 0 : kO.vertical) && void 0 !== EO ? EO : null,
        chunkCap: jB,
        budgetBasis: sB,
        renderBackend: (0, Zn.I)(),
        adPreload: RH,
        ...Vn().snapshot(),
        ...rQ > 0 && {
          coreRecycles: rQ
        },
        ...(0, rk.e)(UH)
      }
    }

    function Dt() {
      var OO, yO, EO, kO;
      if (null === pB) return CQ ? function() {
        const OO = new An.b(null, {
            storedChunks: () => 0,
            gpuBytes: () => xQ,
            jsHeapBytes: An.k,
            jsHeapFloorBytes: (0, An.j)((0, ek.d)())
          }),
          yO = (0, Yy.R)() ? (0, Yy.w)().buffer.byteLength : 0;
        return OO.read(yO), {
          wasmMainMiB: Math.round(yO / 1048576 * 10) / 10,
          wasmWorkersMiB: 0,
          coreRecycles: rQ,
          ...OO.snapshot(),
          renderBackend: (0, Zn.I)(),
          dpr: window.devicePixelRatio
        }
      }() : {};
      const LO = null !== (OO = null === (yO = kQ) || void 0 === yO ? void 0 : yO.canvas) && void 0 !== OO ? OO : null;
      return {
        ...pB.pageKillSnapshot(),
        renderBackend: (0, Zn.I)(),
        canvasW: null !== (EO = null === LO || void 0 === LO ? void 0 : LO.width) && void 0 !== EO ? EO : null,
        canvasH: null !== (kO = null === LO || void 0 === LO ? void 0 : LO.height) && void 0 !== kO ? kO : null,
        canvasMP: null === LO ? null : Math.round(LO.width * LO.height / 1e5) / 10,
        dpr: window.devicePixelRatio,
        msaa: null === LO ? null : EQ,
        ...rQ > 0 && {
          coreRecycles: rQ
        }
      }
    }

    function Ut(OO) {
      var yO;
      console.info(`${jd} wasm memory at the session's end`, OO.details());
      const {
        wasmMainMiB: EO,
        wasmWorkersMiB: kO,
        peakStoredChunks: LO
      } = OO.pageKillSnapshot(), zO = navigator.deviceMemory;
      (0, UO.logClientMeasurement)("wasm_memory_end", {
        wasmMainMiB: EO,
        wasmWorkersMiB: kO,
        peakStoredChunks: LO
      }, {
        client: "wasm",
        renderBackend: null !== (yO = (0, Zn.I)()) && void 0 !== yO ? yO : "none",
        os: (0, Wk.getOperatingSystem)(),
        deviceMemory: String(null !== zO && void 0 !== zO ? zO : "unreported")
      })
    }

    function Rt() {
      null !== pB && (pB.refreshStats(), Ut(pB))
    }

    function Kt(OO, yO) {
      if (!OO.isStopped) try {
        yO()
      } catch (EO) {
        OO.crash(wk.A, EO)
      }
    }

    function ct() {
      return GB ??= EO.e(96).then((() => EO(55489))).catch((OO => {
        throw GB = null, OO
      })), GB
    }
    async function Ft() {
      const {
        createWorldgenWorker: OO,
        worldgenWorkerReady: yO
      } = await ct();
      return await yO(), OO
    }

    function ft(OO) {
      var yO;
      null === (yO = GB) || void 0 === yO || yO.then(OO, (() => {}))
    }
    const Gt = {
      joined: () => wH,
      halted: () => IQ
    };

    function Zt() {
      return performance.now() - Math.max(MB, OH) >= Wd
    }

    function vt(OO) {
      const yO = document.hidden || yH ? "all" : "budget";
      yH = !0;
      const EO = sV(OO, !1, yO);
      var kO;
      EO && (Qt(OO), null === (kO = pB) || void 0 === kO || kO.afterFrame());
      return EO
    }

    function Jt(OO) {
      OO.isStopped || 0 === OO.rings.net.cursor || Zt() && !vt(OO) || OO.rings.net.cursor > 0 && performance.now() - OH >= Wd / 2 && function(OO) {
        EH ??= setTimeout((() => {
          EH = null, Jt(OO)
        }), Wd)
      }(OO)
    }

    function pt(OO, yO) {
      return async function(OO, yO, EO) {
        let {
          stop: kO,
          stillWanted: LO,
          beforeReload: zO
        } = EO;
        const nO = await (0, Zz.l)(OO, {
          stillWanted: LO,
          beforeReload: async () => {
            kO(), await Promise.all([(0, Nk.flushCrashReports)(Ky.c), null === zO || void 0 === zO ? void 0 : zO()])
          },
          reload: Ky.e
        });
        return nO || yO(), nO
      }(OO, yO, {
        ...arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        stop: kt
      })
    }
    let mt = !1;

    function jt() {
      return mt = !0, async function(OO, yO, kO) {
        const {
          gamePackSource: LO
        } = await EO.e(151).then((() => EO(43223)));
        await RV.packStep(OO, ((EO, zO) => EO.packForGame(OO, LO(yO), zO, kO)), kO)
      }(...arguments)
    }

    function st(OO) {
      ! function(OO, yO) {
        OO((OO => {
          null === OO || void 0 === OO || OO.subscribe((OO => {
            let {
              pack: EO,
              gameSource: kO
            } = OO;
            yO(null === kO || null === EO ? null : {
              pack: EO,
              source: "" === kO ? null : kO
            })
          }))
        }))
      }(bV, OO)
    }
    let ot = !1,
      it = null,
      lt = !1,
      Tt = !1;

    function ut() {
      var OO;
      ot || (ot = !0, ly = (OO, yO) => (0, Zy.x)(vy.d.get().getCurrentLanguageCode(), OO, yO), yh("play", Uy), (0, tO.t)(new St), dO.gameBridge.attach(dy), Xt().catch((() => {})), (0, MO.q)((OO => {
        my(OO.setTextHost)
      })), OO = Nt, xH.add(OO), function(OO) {
        for (const yO of CB) OO(yO);
        PB.add(OO)
      }((OO => {
        xt(qt[OO])
      })))
    }
    const qt = {
      booted: zO.n.INITIALISE_NOA,
      texturesIn: zO.n.REGISTRATION,
      modelsIn: zO.n.SETUP_LIFEFORMS
    };

    function xt(OO) {
      BO.l.Bh("matchmakeAndPlayStepCompleted", {
        step: OO,
        totalSubSteps: 1
      })
    }

    function Nt(OO) {
      if (!lt) return;
      const {
        gameNameWithVariation: yO,
        lobbyName: EO
      } = (0, tO.e)();
      if (OO.code === kO.e.serverUpdating.code && !(0, tO.l)()) return (new St).leaveLive(), void Yt(yO, EO);
      PO.d.leftGame(yO, OO.code), BO.l.Bh("unwantedLeftGame", {
        reason: It(OO),
        requiresRefresh: OO.requiresRefresh,
        canReconnect: null !== OO.reconnect,
        automaticallyReconnect: OO.reconnecting,
        canPlayAgain: OO.canPlayAgain,
        gameNameWithVariation: yO,
        lobbyName: EO,
        leaveCode: OO.code
      }), (new St).leaveLive()
    }

    function It(OO) {
      return null !== OO.reasonKey ? {
        translationKey: OO.reasonKey
      } : "gameOrPluginKick" === OO.name ? (0, qy.d)(OO.reason) : `You have disconnected from the server.\n${OO.reason}`
    }

    function Yt(OO, yO) {
      var kO;
      kO = (0, QO.B)(OO, yO), Promise.resolve().then((() => EO(1829))).then((OO => {
        let {
          navigatePreserveSearch: yO
        } = OO;
        yO(kO)
      })).catch((OO => {
        console.warn("[bloxd-wasm-client] the page's router didn't navigate: loading the page instead", OO), (0, Ky.d)(kO)
      }))
    }

    function Xt() {
      return it ??= Promise.all([EO.e(97), EO.e(98), EO.e(101), EO.e(100), EO.e(102), EO.e(99), EO.e(119), EO.e(329), EO.e(330), EO.e(118), EO.e(311), EO.e(300), EO.e(123), EO.e(61)]).then((() => EO(43167))).then((OO => {
        try {
          OO.attachPlayGameSources()
        } catch (yO) {
          throw console.error("[bloxd-wasm-client] the play sources did not attach", yO),
            function(OO) {
              DB.then((yO => {
                null === yO || yO.isStopped || IQ ? console.warn(`${jd} the play sources threw as they attached, after the client stopped`, OO) : dt({
                  site: Td,
                  error: OO,
                  header: null
                }, VB)
              }))
            }(yO), yO
        }
      }), (OO => {
        throw it = null, new MO.d(OO)
      })), it
    }

    function Ct() {
      const OO = (0, Hy.e)().catch((OO => {
        throw new MO.d(OO)
      }));
      return Promise.all([Xt(), OO]).then((() => {}))
    }
    async function Pt(OO, yO) {
      ut(), mt = !0, lt = !0;
      let EO = {
          place: OO.place,
          matchedAt: OO.matchedAt
        },
        nO = OO.place.gameNameWithVariation;
      const dO = (0, VO.d)();
      let BO = null;
      const HO = await nh({
        matchmake: async () => {
          let yO = EO;
          if (EO = null, null === yO) {
            const EO = await OO.rematch();
            if (EO.isError()) throw BO = EO.asError().forward(), new Error(EO.asError().message);
            yO = {
              place: EO.getValue(),
              matchedAt: performance.now()
            }
          }
          nO = yO.place.gameNameWithVariation, await (0, bO.f)();
          return {
            target: await (0, Vy.g)(OO.userContext, yO.place, DV(), dO),
            matchedAt: yO.matchedAt,
            freshMs: Vy.e
          }
        },
        pageReady: Ct,
        onFailure: (OO, yO) => {
          null === BO && function(OO, yO) {
            cQ.done(), (0, Nk.reportPageJoinFailure)(OO, VB, yO)
          }(OO, {
            sinceJoinStartMs: yO,
            game: nO
          })
        },
        rejoin: () => () => {},
        invalidateTrafficCode: () => OO.userContext.invalidateTrafficCode(),
        signal: yO
      });
      switch (HO.kind) {
        case "joined":
          if (dO) {
            setTimeout((() => {
              NO.ready()
            }), 0);
            const {
              game: OO
            } = HO;
            (0, VO.s)((() => {
              OO.endJoinAd() && ((0, wO.w)(), NO.adEnded())
            }))
          }
          return Tt || (Tt = !0, aO.i.setItem(YO.ub, aO.i.getItem(YO.ub) + 1), (0, XO.is99NightsCrazyGamesBundle)() && aO.i.setItem(YO.tb, aO.i.getItem(YO.tb) + 1)), lt ? (xt(zO.n.CONNECT_TO_GAME_SERVER), xt(zO.n.SHADER_PACK), function() {
            var OO, yO;
            return null !== (OO = null === (yO = aB) || void 0 === yO ? void 0 : yO.runsInJoinedGame()) && void 0 !== OO && OO
          }() && (0, IO.reportShaderPackSession)(OO.userContext, nO).catch((OO => {
            console.error("Failed to report the shader pack session", OO)
          })), function() {
            const OO = function() {
              var OO, yO;
              return null !== (OO = null === (yO = aB) || void 0 === yO ? void 0 : yO.couldntRunInJoinedGame()) && void 0 !== OO ? OO : null
            }();
            null !== OO && (0, IO.reportShaderPackCouldntRun)(OO)
          }(), LO.e.value(void 0)) : et("The server ended the game as it joined");
        case "failed":
          if (!HO.reloading) {
            if (null !== BO) return BO;
            if ((HO.error instanceof Qy.m || HO.error instanceof Qy.e) && HO.error.code === kO.e.serverUpdating.code) {
              if (yO.aborted) return et("Left the game while it loaded");
              const {
                gameNameWithVariation: OO,
                lobbyName: EO
              } = (0, tO.e)();
              return Yt(OO, EO), et("The server is updating")
            }
            return HO.error instanceof Ry.d ? LO.e.errorWithCode(HO.error.messageKey, zO.n.SHADER_PACK, {
              severity: "medium"
            }) : LO.e.errorWithCode(function(OO) {
              if (OO instanceof Qy.v || OO instanceof AO.e) return OO.message;
              if (rt(OO)) return (0, By.e)(OO.code, OO.serverText);
              return By.b
            }(HO.error), zO.n.CONNECT_TO_GAME_SERVER, {
              error: Wt(HO.error) ? HO.error : void 0,
              severity: At(HO.error),
              gameServerUnreachable: (0, hy.e)(HO.error),
              joinFailure: (0, hy.j)(HO.error),
              rematch: (0, rO.b)(HO.error),
              gameRefused: (0, WO.b)(HO.error)
            })
          }
          return et("Reloading into the new build");
        case "stopped":
          return et("The game client stopped, and shows why");
        case "xy":
          return et("Left the game while it loaded")
      }
    }

    function rt(OO) {
      return OO instanceof Qy.m || OO instanceof Qy.e && "attach" !== OO.stage
    }

    function Wt(OO) {
      return !(OO instanceof Qy.v) && !rt(OO) && void 0 === (0, hy.e)(OO)
    }

    function At(OO) {
      return rt(OO) ? OO instanceof Qy.e && (0, By.c)(OO.code).requiresRefresh ? "medium" : "low" : Wt(OO) || OO instanceof Qy.v ? "medium" : "low"
    }

    function et(OO) {
      return LO.e.errorWithCode(OO, zO.n.CONNECT_TO_GAME_SERVER, {
        severity: "low",
        xy: !0
      })
    }
    class St {
      leave(OO) {
        if ((0, eO.c)()) {
          var yO, EO;
          if ((0, nO.b)()) return;
          (0, gO.d)(!0 === (null === (yO = (0, eO.h)()) || void 0 === yO || null === (EO = yO.currentViewer) || void 0 === EO ? void 0 : EO.unsavedChanges), OO)
        } else this.leaveLive()
      }
      leaveLive() {
        var OO;
        mt && (null === (OO = DV()) || void 0 === OO || OO.endGamePack());
        if (!lt) return;
        lt = !1, (0, CO.h)();
        try {
          var yO;
          null === (yO = (0, MO.p)()) || void 0 === yO || yO.clearWasmCameraScreen()
        } catch (kO) {
          console.error("[bloxd-wasm-client] the camera screen didn't clear", kO)
        }
        const {
          gameNameWithVariation: EO
        } = (0, tO.e)();
        try {
          ch((0, HO.d)())
        } finally {
          (0, tO.v)({
            websocketUrl: null
          }), BO.l.Bh("leaveGame", {
            gameNameWithVariation: EO
          }), (0, hO.U)(), Lt(eO.c)
        }
      }
      isReplay() {
        return (0, eO.c)()
      }
    }
  },
  43058: (OO, yO, EO) => {
    EO.d(yO, {
      e: () => LO,
      i: () => kO,
      j: () => dO,
      k: () => nO
    });
    const kO = 12e4,
      LO = 3e4,
      zO = {
        hidden: () => "undefined" !== typeof document && document.hidden,
        listen: OO => "undefined" === typeof document ? () => {} : (document.addEventListener("visibilitychange", OO), () => {
          document.removeEventListener("visibilitychange", OO)
        })
      };

    function nO(OO) {
      return `it sent no start within ${Math.round(OO)} ms`
    }
    class dO {
      constructor(OO, yO) {
        let EO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => performance.now(),
          kO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : zO;
        this.timeoutMs = OO, this.onTimeout = yO, this.now = EO, this.visibility = kO, this.timer = null, this.counted = 0, this.step = null, this.unlisten = void 0, this.unlisten = kO.listen((() => {
          this.onVisibility()
        })), kO.hidden() || this.next()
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
        const yO = Math.min(OO, 5e3);
        this.step = {
          at: this.now(),
          ms: yO
        }, this.arm(yO, (() => {
          this.counted += this.credit(), this.step = null, this.next()
        }))
      }
      arm(OO, yO) {
        this.timer = setTimeout((() => {
          this.timer = null, yO()
        }), OO)
      }
    }
  },
  37686: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => LO
    });
    var kO = EO(809);

    function LO(OO) {
      return [Math.max(kO.i.maxChunkHorizAddDistance, OO[0]), Math.max(kO.i.maxChunkVertAddDistance, OO[1])]
    }
  },
  42979: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => kO
    });
    const kO = {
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