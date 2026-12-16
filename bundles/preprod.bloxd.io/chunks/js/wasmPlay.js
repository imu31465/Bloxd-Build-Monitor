export const id = 93;
export const ids = [92, 93];
export const modules = {
  44250: (II, JI, iI) => {
    iI.d(JI, {
      b: () => pI,
      d: () => rI
    });
    const pI = "The world isn't loaded, so no blocks can be seen.",
      rI = "The world isn't loaded, so nothing in it can be seen."
  },
  42782: (II, JI, iI) => {
    iI.d(JI, {
      e: () => xI,
      h: () => EI,
      l: () => kI,
      n: () => uI,
      o: () => MI,
      r: () => wI
    });
    var pI = iI(66),
      rI = iI(976);
    const mI = {
      frame: II => {
        const JI = requestAnimationFrame((() => {
          II()
        }));
        return () => {
          cancelAnimationFrame(JI)
        }
      },
      afterFrame: II => {
        const JI = setTimeout(II, 0);
        return () => {
          clearTimeout(JI)
        }
      },
      hidden: () => "hidden" === document.visibilityState
    };
    class EI {
      constructor() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : rI.b,
          JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : mI,
          iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {};
        this.idle = II, this.page = JI, this.onHiddenMount = iI, this.waiting = [], this.cancelIdle = null, this.cancelFrame = null, this.cancelAfterFrame = null, this.starvedFrames = 0, this.starvedFramesToMount = 4, this.shown = !1, this.allMounted = [], this.finishing = !1
      }
      request(II) {
        let JI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this.shown ? (II(), () => {}) : (JI ? this.waiting.unshift(II) : this.waiting.push(II), this.schedule(), () => {
          const JI = this.waiting.indexOf(II);
          JI >= 0 && (this.waiting.splice(JI, 1), this.settle())
        })
      }
      show() {
        this.shown = !0, this.allMounted.length = 0, this.mountWhile((() => !0))
      }
      finish(II) {
        this.finishing = !0, this.allMounted.length = 0;
        const JI = () => {
          this.mountWhile((() => this.page.hidden())), this.shown || 0 === this.waiting.length ? II() : (this.mountForTask((() => !this.shown)), this.page.afterFrame(JI))
        };
        this.shown || 0 === this.waiting.length || this.page.hidden() ? JI() : this.page.afterFrame(JI)
      }
      whenAllMounted(II) {
        return this.shown || this.finishing ? () => {} : 0 === this.waiting.length ? (II(), () => {}) : (this.allMounted.push(II), () => {
          const JI = this.allMounted.indexOf(II);
          JI >= 0 && this.allMounted.splice(JI, 1)
        })
      }
      hurry() {
        1 !== this.starvedFramesToMount && (this.starvedFramesToMount = 1, this.schedule())
      }
      mountForTask() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : () => !0;
        const JI = performance.now();
        for (; this.waiting.length > 0 && II() && (this.mountNext(), !(performance.now() - JI >= 30)););
      }
      mountWhile(II) {
        for (; this.waiting.length > 0 && II();) this.mountNext()
      }
      schedule() {
        0 !== this.waiting.length && (this.cancelIdle ??= this.idle((II => {
          this.cancelIdle = null, this.mountForTask((() => II.timeRemaining() >= 8)), this.schedule()
        })), this.cancelFrame ??= this.page.frame((() => {
          this.cancelFrame = null, this.starvedFrames++, this.starvedFrames >= this.starvedFramesToMount && (this.cancelAfterFrame ??= this.page.afterFrame((() => {
            this.cancelAfterFrame = null, this.mountForTask(), this.schedule()
          }))), this.schedule()
        })))
      }
      mountNext() {
        this.starvedFrames = 0;
        const II = this.waiting.shift(),
          JI = !this.shown,
          iI = performance.now();
        try {
          II()
        } finally {
          JI && this.onHiddenMount(performance.now() - iI), this.settle()
        }
      }
      settle() {
        if (0 === this.waiting.length) {
          this.stop();
          for (const II of this.allMounted.splice(0)) II()
        }
      }
      stop() {
        var II, JI, iI;
        null === (II = this.cancelIdle) || void 0 === II || II.call(this), this.cancelIdle = null, null === (JI = this.cancelFrame) || void 0 === JI || JI.call(this), this.cancelFrame = null, null === (iI = this.cancelAfterFrame) || void 0 === iI || iI.call(this), this.cancelAfterFrame = null
      }
    }
    let gI = null;

    function wI(II) {
      return gI = II, () => {
        gI === II && (gI = null)
      }
    }

    function MI() {
      var II;
      null === (II = gI) || void 0 === II || II.hurry()
    }

    function uI(II) {
      null !== gI ? gI.finish(II) : II()
    }
    const xI = (0, pI.createContext)(null);

    function kI(II) {
      let {
        children: JI,
        first: iI = !1
      } = II;
      const rI = (0, pI.useContext)(xI),
        [mI, EI] = (0, pI.useState)(null === rI);
      return (0, pI.useEffect)((() => {
        if (!mI && null !== rI) return rI.request((() => {
          EI(!0)
        }), iI)
      }), [iI, mI, rI]), mI ? (0, pI.createElement)(pI.Fragment, null, JI) : null
    }
  },
  12418: (II, JI, iI) => {
    function pI(II, JI) {
      return 0 === II.length ? 0 : II[Math.min(II.length - 1, Math.floor(JI * II.length))]
    }

    function rI(II) {
      return II.toFixed(1)
    }
    iI.d(JI, {
      c: () => rI,
      f: () => pI
    })
  },
  38673: (II, JI, iI) => {
    iI.d(JI, {
      d: () => pI
    });
    const pI = new Set(["chunkBorders"])
  },
  42566: (II, JI, iI) => {
    iI.d(JI, {
      d: () => rI,
      h: () => pI
    });
    const pI = 3,
      rI = {
        recording: !1,
        clipping: !1,
        hasClipBuffer: !1,
        seconds: 0
      }
  },
  39205: (II, JI, iI) => {
    iI.d(JI, {
      c: () => EI,
      f: () => uI
    });
    var pI = iI(2129),
      rI = iI(4984),
      mI = iI(5007);

    function EI(II) {
      var JI;
      return {
        ...rI.e.store,
        yaw: rI.e.store.yaw + (null !== (JI = pI.d[II].previewYaw) && void 0 !== JI ? JI : 0)
      }
    }

    function gI(II, JI) {
      II instanceof Promise ? II.then(JI).catch((II => {
        console.error("Couldn't open the preview", II)
      })) : JI(II)
    }
    class wI {
      constructor(II) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, gI(II, (II => {
          this.closed ? II.close() : (this.opened = II, null !== this.size && II.resize(this.size.width, this.size.height), null !== this.view && II.show(this.view))
        }))
      }
      show(II) {
        var JI;
        this.view = II, null === (JI = this.opened) || void 0 === JI || JI.show(II)
      }
      resize(II, JI) {
        var iI;
        this.size = {
          width: II,
          height: JI
        }, null === (iI = this.opened) || void 0 === iI || iI.resize(II, JI)
      }
      close() {
        var II;
        this.closed = !0, null === (II = this.opened) || void 0 === II || II.close(), this.opened = null
      }
    }
    class MI {
      constructor(II) {
        this.ready = void 0, this.opened = null, this.size = null, this.cosmetics = new Map, this.armour = null, this.parked = !1, this.still = !1, this.closed = !1, this.ready = Promise.resolve(II).then((II => II.ready)), gI(II, (II => {
          if (this.closed) II.close();
          else {
            this.opened = II, null !== this.size && II.resize(...this.size);
            for (const [JI, iI] of this.cosmetics) II.setCosmetic(JI, iI);
            null !== this.armour && II.setArmour(this.armour), this.still && II.setStill(!0), this.parked && II.setParked(!0)
          }
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var II, JI;
        return null !== (II = null === (JI = this.opened) || void 0 === JI ? void 0 : JI.isReady()) && void 0 !== II && II
      }
      setCosmetic(II, JI) {
        var iI;
        this.cosmetics.set(II, JI), null === (iI = this.opened) || void 0 === iI || iI.setCosmetic(II, JI)
      }
      setNametag(II) {
        var JI;
        null === (JI = this.opened) || void 0 === JI || JI.setNametag(II)
      }
      playEmote(II) {
        var JI;
        null === (JI = this.opened) || void 0 === JI || JI.playEmote(II)
      }
      setArmour(II) {
        var JI;
        this.armour = II, null === (JI = this.opened) || void 0 === JI || JI.setArmour(II)
      }
      setParked(II) {
        var JI;
        this.parked = II, null === (JI = this.opened) || void 0 === JI || JI.setParked(II)
      }
      setStill(II) {
        var JI;
        this.still = II, null === (JI = this.opened) || void 0 === JI || JI.setStill(II)
      }
      setOrbit(II) {
        var JI;
        null === (JI = this.opened) || void 0 === JI || JI.setOrbit(II)
      }
      resetCamera() {
        var II;
        null === (II = this.opened) || void 0 === II || II.resetCamera()
      }
      setZoom(II) {
        var JI;
        null === (JI = this.opened) || void 0 === JI || JI.setZoom(II)
      }
      async untilDrawn(II) {
        var JI;
        await this.ready, await (null === (JI = this.opened) || void 0 === JI ? void 0 : JI.untilDrawn(II))
      }
      drawWaitState() {
        var II, JI, iI;
        return null === this.opened ? {
          opened: "false"
        } : null !== (II = null === (JI = (iI = this.opened).drawWaitState) || void 0 === JI ? void 0 : JI.call(iI)) && void 0 !== II ? II : {}
      }
      cantDraw() {
        var II, JI, iI;
        return null !== (II = null === (JI = this.opened) || void 0 === JI || null === (iI = JI.cantDraw) || void 0 === iI ? void 0 : iI.call(JI)) && void 0 !== II && II
      }
      resize() {
        for (var II, JI = arguments.length, iI = new Array(JI), pI = 0; pI < JI; pI++) iI[pI] = arguments[pI];
        this.size = iI, null === (II = this.opened) || void 0 === II || II.resize(...iI)
      }
      close() {
        var II;
        this.closed = !0, null === (II = this.opened) || void 0 === II || II.close(), this.opened = null
      }
    }
    const uI = new class {
      constructor() {
        this.host = null, this.makeDefault = null
      }
      setHost(II) {
        this.host = II
      }
      setDefaultHost(II) {
        this.makeDefault = II
      }
      current() {
        if (null === this.host) {
          if (null === this.makeDefault) throw new Error("no preview host");
          this.host = this.makeDefault()
        }
        return this.host
      }
      openMob(II) {
        return new wI(this.current().openMob(II))
      }
      openPet(II) {
        return new wI(this.current().openPet(II))
      }
      openMobLineup(II) {
        return new wI(this.current().openMobLineup(II))
      }
      client() {
        return this.current().client
      }
      sharesCharacter() {
        return !0 === this.current().sharesCharacter
      }
      openCharacter(II, JI) {
        return new MI(this.current().openCharacter(II, JI))
      }
    };
    (0, mI.e)((() => uI.client()))
  },
  44345: (II, JI, iI) => {
    iI.r(JI), iI.d(JI, {
      reportLowDroppedToClassic: () => eI,
      reportShaderPackCouldntRun: () => xI,
      reportShaderPackFailedInGame: () => kI,
      reportShaderPackSession: () => PI
    });
    var pI = iI(765),
      rI = iI(946),
      mI = iI(2054),
      EI = iI(2462),
      gI = iI(2066),
      wI = iI(42197),
      MI = iI(1259),
      uI = iI(5802);

    function xI(II) {
      (0, EI.reportClientError)("matchmake_failed", II, pI.n[pI.n.SHADER_PACK])
    }

    function kI() {
      xI("shaderPack:failedToCompile"), uI.shaderPackPage.loadActivePreset().then((async II => {
        if (null !== II && void 0 !== II && II.presetCopy) {
          const {
            turnOffFailedPreset: JI
          } = await iI.e(186).then((() => iI(9891)));
          await JI(II.presetCopy)
        }
      })).catch((II => {
        console.error("Failed to turn off the shader pack preset", II)
      }))
    }

    function eI() {
      xI("shaderPack:lowDroppedToClassic")
    }
    async function PI(II, JI) {
      var iI;
      const pI = null === (iI = await uI.shaderPackPage.preload()) || void 0 === iI ? void 0 : iI.listing,
        EI = (0, wI.b)();
      pI && null !== EI && await gI.e.reportShaderPackSession(II, {
        packId: pI.packId,
        sourceHash: pI.sourceHash,
        game: (0, mI.e)(JI, rI.H, "other"),
        playSessionId: EI,
        visitSessionId: (0, MI.getVisitSessionId)()
      })
    }
  },
  12677: (II, JI, iI) => {
    iI.d(JI, {
      e: () => wI,
      f: () => EI,
      h: () => gI,
      j: () => mI
    });
    let pI = Promise.resolve(),
      rI = !1;

    function mI(II) {
      pI = II, rI = !1;
      const JI = () => {
        pI === II && (rI = !1)
      };
      II.then(JI, JI)
    }

    function EI() {
      return pI
    }

    function gI() {
      rI = !0
    }

    function wI() {
      return rI
    }
  },
  42210: (II, JI, iI) => {
    iI.d(JI, {
      b: () => gI,
      f: () => EI,
      h: () => wI,
      k: () => MI
    });
    let pI = 0;
    const rI = new Set;

    function mI() {
      for (const II of [...rI]) II()
    }

    function EI(II) {
      let JI = !0;
      pI++, 1 === pI && mI();
      const iI = () => {
        JI && (JI = !1, null === II || void 0 === II || II.removeEventListener("abort", iI), pI--, 0 === pI && mI())
      };
      return null !== II && void 0 !== II && II.aborted ? iI() : null === II || void 0 === II || II.addEventListener("abort", iI, {
        once: !0
      }), iI
    }

    function gI(II, JI) {
      const iI = EI(JI);
      return II.then(iI, iI), II
    }

    function wI() {
      return pI > 0
    }

    function MI(II) {
      return rI.add(II), () => {
        rI.delete(II)
      }
    }
  },
  42205: (II, JI, iI) => {
    iI.d(JI, {
      e: () => gI,
      f: () => EI,
      h: () => wI
    });
    var pI = iI(42210);
    let rI = 0;
    const mI = new Set;

    function EI(II) {
      rI++;
      const JI = (0, pI.f)(),
        iI = () => {
          if (JI(), rI--, 0 === rI)
            for (const II of [...mI]) II()
        };
      return II.then(iI, iI), II
    }

    function gI() {
      return rI > 0
    }

    function wI(II) {
      return new Promise((JI => {
        let iI = !1;
        const pI = () => {
            iI || (iI = !0, clearTimeout(EI), mI.delete(pI), setTimeout(JI, 0))
          },
          EI = setTimeout(pI, II);
        0 !== rI ? mI.add(pI) : pI()
      }))
    }
  },
  42183: (II, JI, iI) => {
    iI.d(JI, {
      d: () => EI,
      g: () => mI
    });
    const pI = 2;

    function rI(II) {
      var JI;
      return !0 !== (null === II || void 0 === II ? void 0 : II.saveData) && !/2g$/.test(null !== (JI = null === II || void 0 === II ? void 0 : II.effectiveType) && void 0 !== JI ? JI : "")
    }

    function mI() {
      return rI(navigator.connection)
    }

    function EI(II) {
      return function(II, JI, iI) {
        return void 0 !== II && rI(II) && "cellular" !== II.type && (iI || void 0 !== JI && JI > 0 && JI <= pI)
      }(navigator.connection, navigator.hardwareConcurrency, II)
    }
  },
  10042: (II, JI, iI) => {
    iI.d(JI, {
      d: () => mI,
      h: () => rI
    });
    let pI = null;

    function rI(II) {
      pI = II
    }

    function mI(II) {
      return null !== pI && pI(II)
    }
  },
  44347: (II, JI, iI) => {
    iI.d(JI, {
      e: () => kI,
      f: () => uI
    });
    var pI = iI(955),
      rI = iI(2549),
      mI = iI(1592),
      EI = iI(12627);
    const gI = [250, 500, 1e3, 2e3, 1250],
      wI = 406;

    function MI(II) {
      if ("object" !== typeof II || null === II) return !1;
      const {
        code: JI,
        message: iI
      } = II, rI = pI.e.duplicateLobbyNameError;
      return (JI === rI.code || JI === wI) && (iI === rI.text || iI === rI.text + pI.j)
    }
    async function uI(II, JI) {
      let iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : rI.c;
      for (let rI = 0;; rI++) {
        let EI;
        (0, mI.u)(JI);
        try {
          return await II()
        } catch (pI) {
          if (EI = gI[rI], void 0 === EI || !MI(pI)) throw pI
        }
        await iI(EI, JI)
      }
    }
    const xI = new Set([pI.e.duplicateLobbyNameError.code, pI.e.lobbyCantBeCreated.code, pI.e.roomDisposedEarlyError.code, pI.e.roomDisposedLateError.code, pI.e.serverRoomLimitReached.code]);

    function kI(II) {
      if (MI(II)) return !0;
      const JI = (0, EI.f)(II);
      return "number" === typeof JI && xI.has(JI)
    }
  },
  12625: (II, JI, iI) => {
    iI.d(JI, {
      b: () => MI,
      f: () => wI
    });
    var pI = iI(468);

    function rI(II) {
      if (!II.startsWith("{")) return II;
      let JI;
      try {
        JI = JSON.parse(II)
      } catch {
        return II
      }
      return function(II) {
        if (null === (0, pI.Ud)(II)) return !1;
        const {
          params: JI
        } = II;
        return void 0 === JI || "object" === typeof JI && null !== JI && Object.values(JI).every((II => "string" === typeof II))
      }(JI) ? JI : II
    }
    var mI = iI(1566),
      EI = iI(1612);

    function gI(II) {
      return (0, mI.x)(EI.i.get().getCurrentLanguageCode(), II.translationKey, II.params)
    }

    function wI(II) {
      const JI = rI(II);
      return "string" === typeof JI ? JI : gI(JI)
    }

    function MI(II) {
      const JI = rI(II);
      return "string" === typeof JI ? JI : gI({
        translationKey: "moderation:kicked",
        params: {
          reason: gI(JI)
        }
      })
    }
  },
  42192: (II, JI, iI) => {
    iI.d(JI, {
      b: () => cI,
      e: () => nI
    });
    var pI = iI(792),
      rI = iI(139),
      mI = iI(1058),
      EI = iI(789),
      gI = iI(4012),
      wI = iI(468),
      MI = iI(800),
      uI = iI(2513),
      xI = iI(1702),
      kI = iI(7051),
      eI = iI(114),
      PI = iI(870),
      DI = iI(2421),
      LI = iI(822),
      XI = iI(42197),
      HI = iI(32),
      qI = iI(1259),
      hI = iI(2247),
      ZI = iI(1065),
      KI = iI(41839),
      yI = iI(1829);

    function cI() {
      var II, JI;
      return [...null !== (II = navigator.languages) && void 0 !== II ? II : [null !== (JI = navigator.language) && void 0 !== JI ? JI : "none"], "En-Gb"]
    }

    function nI(II, JI, iI, nI, CI) {
      const FI = (0, pI.k)(JI) ? (0, pI.y)(JI) : null,
        NI = II.isLoggedIn() && void 0 !== (0, rI.b)(mI.o, PI.siteUsed) ? (0, ZI.g)() : null,
        {
          review: AI
        } = (0, yI.c)(),
        VI = {
          cookies: (0, DI.getAllCookiesForGameNameWithVariation)(JI),
          isMobile: (0, eI.isMobile)(),
          isUsingCustomGameTexturePack: null !== FI && CI(FI),
          generalCookies: {
            joinDiscord: !!HI.g.getItem("DiscordPressed"),
            newGo: kI.c,
            ...(0, hI.i)(II.getMetricsCookies()),
            trafficCode: nI,
            compliance: eI.compliance
          },
          browserInfo: {
            ua: window.navigator.userAgent,
            name: (0, eI.getBrowserName)(),
            version: (0, eI.getBrowserVersion)(),
            platform: navigator.platform,
            platformType: (0, eI.getPlatformType)(),
            deviceType: (0, LI.b)()
          },
          isLoggedIn: II.isLoggedIn(),
          lobbyName: iI,
          languages: cI(),
          version: EI.c,
          siteUsed: PI.siteUsed,
          subsiteUsed: PI.subsiteUsed,
          playSessionId: (0, XI.e)(JI),
          visitSessionId: (0, qI.getVisitSessionId)(),
          clientReason: uI.r.reason,
          budgetBasis: (0, KI.i)(),
          utcOffsetMinutes: (0, gI.h)(),
          ...null !== xI.m && {
            diagClaim: xI.m.claimId
          },
          ...null !== NI && {
            webGpuLoss: NI
          },
          ...null !== AI && {
            review: AI
          }
        };
      return null !== FI && (0, wI.Nc)(FI) ? (VI.lobbyName = (0, pI.h)(FI, (0, pI.u)(JI), iI), {
        roomName: `classic_${MI.f}`,
        joinOptions: VI
      }) : {
        roomName: JI,
        joinOptions: VI
      }
    }
  },
  12414: (II, JI, iI) => {
    iI.d(JI, {
      d: () => mI,
      f: () => rI
    });
    let pI = null;

    function rI() {
      pI = performance.now()
    }

    function mI() {
      return pI
    }
  },
  38902: (II, JI, iI) => {
    iI.d(JI, {
      e: () => gI,
      i: () => mI,
      l: () => EI
    });
    var pI = iI(38592);
    let rI = null;

    function mI(II) {
      rI = null === II ? null : {
        ...II
      }
    }

    function EI(II) {
      return null === rI ? II : {
        horizontal: Math.min(II.horizontal, rI.horizontal),
        vertical: Math.min(II.vertical, rI.vertical)
      }
    }

    function gI(II) {
      const [JI, iI] = (0, pI.e)(II);
      return null === rI ? [JI, iI] : [Math.max(II[0], Math.min(JI, rI.horizontal)), Math.max(II[1], Math.min(iI, rI.vertical))]
    }
  },
  7844: (II, JI, iI) => {
    iI.d(JI, {
      B: () => FI,
      C: () => NI,
      E: () => HI,
      G: () => EI,
      J: () => gI,
      M: () => nI,
      b: () => cI,
      e: () => hI,
      h: () => VI,
      k: () => AI,
      l: () => XI,
      m: () => KI,
      p: () => qI,
      t: () => ZI,
      x: () => CI
    });
    var pI = iI(7850);
    const rI = {
      lockPointer: () => !1,
      unlockPointer: () => {},
      leaveGame: () => {}
    };
    let mI = rI;

    function EI(II) {
      mI = null !== II && void 0 !== II ? II : rI
    }

    function gI() {
      return mI
    }
    const wI = new Set,
      MI = new Set;
    let uI = -1;
    const xI = new Set,
      kI = new Set;
    let eI = 0,
      PI = 0;
    const DI = new Set,
      LI = new Set;

    function XI(II) {
      return wI.add(II), () => {
        wI.delete(II)
      }
    }

    function HI(II, JI) {
      for (const pI of wI) try {
        pI(II)
      } catch (iI) {
        JI(iI)
      }
    }

    function qI(II) {
      return MI.add(II), () => {
        MI.delete(II)
      }
    }

    function hI(II, JI) {
      const iI = uI < 0 ? 0 : II - uI;
      uI = II;
      for (const rI of MI) try {
        rI(iI)
      } catch (pI) {
        JI(pI)
      }
    }

    function ZI(II) {
      return xI.add(II), () => {
        xI.delete(II)
      }
    }

    function KI(II) {
      return kI.add(II), () => {
        kI.delete(II)
      }
    }
    let yI = 0;

    function cI(II) {
      yI += II
    }

    function nI() {
      const II = yI;
      return yI = 0, II
    }

    function CI(II) {
      return DI.add(II), () => {
        DI.delete(II)
      }
    }

    function FI(II) {
      return LI.add(II), () => {
        LI.delete(II)
      }
    }

    function NI() {
      eI = 0, PI = 0, uI = -1
    }

    function AI(II, JI) {
      if ("paced" === II) return PI += JI, null;
      if ("drawn" !== II && "skipped" !== II) return null;
      const iI = JI + PI;
      return PI = 0, iI
    }

    function VI(II, JI, iI, rI) {
      const mI = (0, pI.j)(JI),
        EI = II > 0 ? performance.now() : 0;
      for (let pI = 0; pI < II; pI++)
        for (const II of DI) try {
          II()
        } catch (gI) {
          rI(gI)
        }
      if (II > 0 && cI(performance.now() - EI), null !== iI) {
        for (const II of xI) try {
          II(iI)
        } catch (gI) {
          rI(gI)
        }
        eI += iI
      }
      if ("drawn" === JI) {
        const II = eI;
        eI = 0;
        for (const JI of kI) try {
          JI(II)
        } catch (gI) {
          rI(gI)
        }
      }
      for (const pI of LI) try {
        pI(II, mI)
      } catch (gI) {
        rI(gI)
      }
    }
  },
  44243: (II, JI, iI) => {
    iI.d(JI, {
      c: () => wI
    });
    var pI = iI(44250),
      rI = iI(42566);

    function mI(II) {
      return {
        current: () => II,
        watch: () => () => {}
      }
    }

    function EI() {}
    const gI = Object.freeze([0, 0, 0]),
      wI = {
        states: {
          health: mI({
            health: null,
            maxHealth: null,
            shield: null,
            maxShield: null
          }),
          inventory: mI({
            player: [],
            chestOrCreative: [],
            chest: null,
            creative: !1,
            selectedSlot: 0,
            freeSlots: 0
          }),
          hotbar: mI({
            items: [],
            ammo: 0,
            selectedSlot: null
          }),
          stationItems: mI({
            enchantable: {},
            salvageable: {}
          }),
          itemInfo: mI({}),
          creativeVisibility: mI({
            publicLobby: !1,
            shownInGame: {}
          }),
          aura: mI(null),
          heldItemAim: mI({
            gun: !1,
            aimable: !1,
            chargeName: null,
            dashName: null
          }),
          crouching: mI(!1),
          gliderBoostFuel: mI(0),
          flight: mI({
            canFly: !1,
            flying: !1
          }),
          crafting: mI({
            focus: null,
            recipes: [],
            detail: null
          }),
          players: mI({
            ids: [],
            byId: {},
            localId: null
          }),
          lobbyLeaderboardRows: mI({}),
          fullInventory: mI(!1),
          crosshairTarget: mI({
            interactPrompt: null,
            blockText: null,
            neededTool: null
          }),
          localPlayerAlive: mI(!0),
          freeCamera: mI({
            allowed: !1,
            movesFly: !1
          }),
          replay: mI(null),
          replayEdits: mI(null),
          replayRecorder: mI(rI.d),
          replayVideoExporting: mI(!1)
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
          selectHotbarSlot: EI,
          removeInventoryItem: () => !1,
          swapInventorySlots: () => !1,
          moveInventoryItem: () => !1,
          quickMoveInventoryItem: () => null,
          closeChest: EI,
          setInventoryOpen: EI,
          changeIronChestPasskey: EI,
          dragReplayCamera: EI,
          applyTemporaryThirdPerson: EI,
          holdEmoteWheel: EI,
          recordFlyingMiddleText: EI,
          focusCrafting: EI,
          craftRecipe: () => ({
            OE: 0,
            Du: null,
            amountAddedToSlot: 0
          }),
          salvageItem: () => !1,
          enchantItem: EI,
          setShopOpen: EI,
          buyShopItem: EI,
          saveBedwarsQuickBuy: EI,
          lobbyManage: EI,
          sendChatMessage: () => !1,
          ignorePlayer: EI,
          reportPlayer: EI,
          reportWorldCodeChat: EI,
          requestDiscordReportKey: EI,
          reportLobbyOrGame: EI,
          playEmote: EI,
          updateMyCosmetic: EI,
          writeOnBoard: EI,
          writeBook: EI,
          writeNameTag: EI,
          setCustomLobbyBlock: EI,
          openIronChest: EI,
          sendCodeCollab: EI,
          clickCodeBlock: EI,
          bindCustomButtonKeys: EI,
          pressCustomButton: EI,
          moveReplayFreecam: EI,
          holdReplayFreecamVertical: EI,
          respawn: EI,
          wakeUp: EI,
          requestLeaderboard: EI,
          completeTask: EI,
          setServerCookie: EI,
          achievementRequest: EI,
          answerUiRequest: EI,
          chooseRewardedAd: EI,
          setCameraZoom: EI,
          setFreeCameraMovesFly: EI,
          setBlockHighlight: EI,
          setCrosshairInteractPrompt: EI,
          setLookSensitivity: EI,
          replayAction: EI,
          setReplayPlaying: EI,
          seekReplay: EI,
          setReplayCameraMode: EI,
          syncReplayCameraMode: EI,
          setReplayCameraKeyframe: EI,
          moveReplayCameraKeyframe: EI,
          deleteReplayCameraKeyframes: EI,
          setReplayPlaybackMark: EI,
          cropReplay: () => !1,
          holdReplayForShaderPackFailure: EI,
          exportReplayVideo: EI,
          toggleRecording: EI,
          saveClip: EI,
          setRecorderPrefs: EI,
          setReplayViewerOpen: EI
        },
        queries: {
          enchantingOffer: () => ({
            perks: [],
            options: []
          }),
          worldCodeAiChunk: () => pI.b,
          worldCodeAiGameState: () => pI.d
        },
        lookups: {
          localPos: () => gI,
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
  42596: (II, JI, iI) => {
    iI.d(JI, {
      c: () => EI,
      g: () => mI
    });
    var pI = iI(41810);
    let rI = null;

    function mI(II) {
      rI = II
    }

    function EI() {
      const II = rI;
      if (void 0 === (null === II || void 0 === II ? void 0 : II.pR)) return null;
      if ((0, pI.i)(II)) return !1;
      try {
        return II.pR()
      } catch (JI) {
        return (0, pI.l)(II, JI), !1
      }
    }
  },
  7873: (II, JI, iI) => {
    iI.d(JI, {
      e: () => rI,
      f: () => mI,
      h: () => EI,
      j: () => pI,
      l: () => gI
    });
    const pI = {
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
      rI = ["forward", "backward", "left", "right", "sprint", "jump", "crouch", "primary-fire", "alt-fire", "SpecialAction1", "SpecialAction2", "ReloadGun", "DropItem", "mid-fire", "Zoom", "SwapCameraZoom", "OpenInventory", "OpenLobbyLeaderboard", "OpenShop", "OpenCharacterCustomization", "OpenSettings", "OpenInviteLink", "OpenTasksAndLeaderboard", "OpenCodeEditor", "OpenEmoteWheel", "HideUi", "ShowDebugOverlay", "HotBarSlot1", "HotBarSlot2", "HotBarSlot3", "HotBarSlot4", "HotBarSlot5", "HotBarSlot6", "HotBarSlot7", "HotBarSlot8", "HotBarSlot9", "HotBarSlot10", "toggleFreeCam", "freeCamForward", "freeCamBackward", "freeCamLeft", "freeCamRight", "freeCamUp", "freeCamDown", "recordGame", "recordClip", "replayViewerOpen", "replayPlayPause", "replaySkipBack", "replaySkipForward", "replayChangeCameraMode", "replayLoad", "replaySave", "replaySaveAs", "replayExit", "replaySpeedUp", "replaySpeedDown", "replayTimelineZoomIn", "replayTimelineZoomOut", "replayRecordKeyframe", "replayExportVideo", "AltHeld", "CtrlCrouch", "KeyYPressed", "KeyXPressed", "ToggleFullCoordinateOverlay", "TouchAction1", "TouchAction2", "TouchAction3", "TouchDig", "TouchHold", "TouchTap", "TouchInteract", "TouchBoost", "Custom0", "Custom1", "Custom2", "Custom3", "Custom4", "Custom5", "Custom6", "Custom7", "Custom8", "Custom9", "Custom10", "Custom11", "Custom12", "Custom13", "Custom14", "Custom15"],
      mI = {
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
      EI = {
        jump: [188],
        crouch: [189],
        SwapCameraZoom: [190],
        Zoom: [191],
        "primary-fire": [195],
        "alt-fire": [196]
      },
      gI = [16]
  },
  44261: (II, JI, iI) => {
    iI.d(JI, {
      c: () => EI,
      f: () => mI,
      i: () => rI
    });
    let pI = null;

    function rI(II) {
      pI = II
    }

    function mI(II) {
      pI === II && (pI = null)
    }

    function EI() {
      var II;
      null === (II = pI) || void 0 === II || II()
    }
  },
  44094: (II, JI, iI) => {
    iI.d(JI, {
      c: () => EI
    });
    var pI = iI(4343),
      rI = iI(4349);

    function mI() {
      document.pointerLockElement && document.exitPointerLock()
    }

    function EI() {
      let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : mI;
      (0, rI.w)(pI.f.PointerLock, pI.i.Releasing, 0, 0, 0), II()
    }
  },
  42437: (II, JI, iI) => {
    iI.d(JI, {
      d: () => eI,
      h: () => kI,
      k: () => DI,
      o: () => hI,
      s: () => xI
    });
    var pI = iI(12),
      rI = iI(4343),
      mI = iI(4349),
      EI = iI(4357),
      gI = iI(4523),
      wI = iI(19);
    let MI = !1;
    const uI = [0, 0];

    function xI(II, JI) {
      if (MI = 0 !== II || 0 !== JI, (0, EI.b)() && MI) return !1;
      const iI = (0, mI.w)(rI.f.Joystick, 0, II, JI, 0);
      return iI && (uI[0] = II, uI[1] = JI), iI
    }

    function kI() {
      return MI
    }
    const eI = {
      Action1: 1,
      Action2: 2,
      Action3: 3,
      Attack: 4,
      Use: 5,
      Interact: 6,
      Boost: 7
    };

    function PI(II) {
      return II.classList.contains("TouchKeyHit") && LI() ? null : II.firstElementChild
    }

    function DI(II) {
      return II.classList.contains("TouchKeyHit") && !II.classList.contains("CanvasZone") ? {
        whole: !LI(),
        keyBox: null
      } : {
        whole: !1,
        keyBox: XI(PI(II))
      }
    }

    function LI() {
      return document.documentElement.classList.contains(gI.m)
    }

    function XI(II) {
      return !(II instanceof HTMLElement) || II.offsetWidth <= 0 || II.offsetHeight <= 0 ? null : {
        width: II.offsetWidth,
        height: II.offsetHeight
      }
    }

    function HI(II, JI) {
      const iI = II => Math.min(65535, Math.round(4 * II));
      return (iI(II) | iI(JI) << 16) >>> 0
    }

    function qI(II) {
      return {
        x: II.left + II.width / 2,
        y: II.top + II.height / 2,
        radius: Math.min(II.width, II.height) / 2
      }
    }
    const hI = new class {
      constructor(II) {
        this.write = II, this.elements = new Map, this.canvasLeft = 0, this.canvasTop = 0
      }
      set(II, JI) {
        let iI = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        JI ? this.elements.set(II, {
          element: JI,
          hidden: iI
        }) : this.elements.delete(II), this.measureOne(II)
      }
      measure() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
          left: this.canvasLeft,
          top: this.canvasTop
        };
        this.canvasLeft = II.left, this.canvasTop = II.top;
        for (const JI of this.elements.keys()) this.measureOne(JI)
      }
      hitZone(II, JI) {
        let iI = null,
          pI = 1;
        for (const rI of this.elements.keys()) {
          const mI = this.shown(rI);
          if (!mI) continue;
          const {
            rect: EI,
            element: gI
          } = mI, wI = qI(EI), MI = Math.max(0, EI.width / 2 - wI.radius), uI = Math.max(0, EI.height / 2 - wI.radius), xI = Math.max(0, Math.abs(II - wI.x) - MI), kI = Math.max(0, Math.abs(JI - wI.y) - uI), eI = gI.firstElementChild;
          let DI = Math.hypot(xI, kI) / wI.radius;
          const LI = XI(PI(gI));
          LI && (DI = Math.min(DI, Math.max(2 * Math.abs(II - wI.x) / LI.width, 2 * Math.abs(JI - wI.y) / LI.height))), DI < pI && (iI = {
            code: rI,
            element: gI,
            key: eI,
            ...wI
          }, pI = DI)
        }
        return iI
      }
      measureOne(II) {
        const JI = this.shown(II);
        if (!JI) return void this.write(rI.f.TouchZone, II, 0, 0, 0);
        const {
          rect: iI,
          element: pI
        } = JI, mI = qI(iI);
        this.write(rI.f.TouchZone, II, mI.x - this.canvasLeft, mI.y - this.canvasTop, HI(iI.width, iI.height));
        const EI = XI(PI(pI));
        this.write(rI.f.TouchZone, 256 | II, 0, 0, EI ? HI(EI.width, EI.height) : 0)
      }
      shown(II) {
        const JI = this.elements.get(II),
          iI = pI.d.get("worldPanelHud");
        if (!JI || JI.hidden || "none" === iI) return null;
        const rI = JI.element.getBoundingClientRect();
        return rI.width <= 0 || rI.height <= 0 ? null : {
          rect: rI,
          element: JI.element
        }
      }
    }(mI.w);
    (0, wI.r)(gI.g, (() => {
      hI.measure()
    }))
  },
  7724: (II, JI, iI) => {
    iI.d(JI, {
      b: () => gI,
      e: () => EI,
      i: () => MI
    });
    var pI = iI(4343),
      rI = iI(4349);
    const mI = new Set(["button", "checkbox", "color", "file", "image", "radio", "range", "reset", "submit"]);

    function EI(II) {
      return II instanceof HTMLElement && (!!(II.isContentEditable || II instanceof HTMLTextAreaElement || II instanceof HTMLSelectElement) || II instanceof HTMLInputElement && !mI.has(II.type))
    }

    function gI(II) {
      let JI = null;
      const iI = iI => {
          const rI = EI(iI);
          rI !== JI && (JI = rI, II(pI.f.UiCapture, pI.t.Keyboard, 0, 0, rI ? pI.t.Keyboard : 0))
        },
        rI = II => {
          iI(II.target)
        },
        mI = II => {
          iI(II.relatedTarget)
        },
        gI = () => {
          iI(document.activeElement)
        },
        wI = {
          capture: !0,
          passive: !0
        };
      return document.addEventListener("focusin", rI, wI), document.addEventListener("focusout", mI, wI), document.addEventListener("keydown", gI, wI), iI(document.activeElement), () => {
        document.removeEventListener("focusin", rI, wI), document.removeEventListener("focusout", mI, wI), document.removeEventListener("keydown", gI, wI)
      }
    }
    const wI = new Map;

    function MI(II, JI) {
      var iI;
      let pI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ui";
      wI.set(pI, (null !== (iI = wI.get(pI)) && void 0 !== iI ? iI : 0) & ~II | JI & II);
      let mI = 0;
      for (const rI of wI.values()) mI |= rI;
      return (0, rI.A)(II, mI & II)
    }
  },
  44356: (II, JI, iI) => {
    iI.d(JI, {
      e: () => XI,
      f: () => HI
    });
    var pI = iI(44364),
      rI = iI(2387),
      mI = iI(955),
      EI = iI(2358),
      gI = iI(2508),
      wI = iI(1574),
      MI = iI(870),
      uI = iI(1488);
    async function xI(II, JI) {
      const {
        "3PSIDMCPP": iI
      } = await (0, uI.postJsonWithMetricsCookiesAndJsonResponse)(`${wI.clientSideServerUrls.indexUrl}/index/app-attestation`, JI, {
        retries: 0
      }, II.getMetricsCookies());
      II.setAppAttestedAuthJwt(iI)
    }
    async function kI(II) {
      if ("mobileAndroid" === MI.siteUsed && await async function(II) {
          try {
            return await xI(II, {
              trafficCode: await II.getTrafficCode()
            }), !0
          } catch (JI) {
            return console.log("The traffic code didn't attest the app; asking it for a token:", JI), !1
          }
        }(II)) return !0;
      try {
        const {
          token: JI
        } = await (0, gI.c)();
        return await xI(II, {
          appCheckToken: JI
        }), !0
      } catch (JI) {
        return JI instanceof rI.b && "failed" === JI.code ? (console.warn("The app couldn't get an App Check token:", JI), II.markAppAttestationTried()) : console.error("Failed to attest the app:", JI), !1
      }
    }
    async function eI(II, JI) {
      return function(II) {
        return "object" === typeof II && null !== II && II.code === mI.e.VpnIp.code
      }(JI) && function(II) {
        return EI.appBridge.supports("appCheck") && II.isLoggedIn() && !II.hasTriedAppAttestation()
      }(II) && await kI(II)
    }
    var PI = iI(42192),
      DI = iI(41784),
      LI = iI(41952);
    const XI = pI.e.timeForPlayerToConnect - 1e4;
    async function HI(II, JI, iI, pI) {
      let rI;
      try {
        rI = await II.getTrafficCode()
      } catch (uI) {
        throw console.error("[bloxd-wasm-client] could not get a traffic code", uI), new LI.v(uI)
      }
      const {
        gameNameWithVariation: mI,
        lobbyName: EI
      } = JI, gI = () => {
        const JI = (0, PI.e)(II, mI, EI, rI, (II => {
          var JI;
          return null !== (JI = null === iI || void 0 === iI ? void 0 : iI.isUsingCustomGameTexturePack(II)) && void 0 !== JI && JI
        }));
        JI.joinOptions.wasmClient = !0;
        const gI = (0, DI.A)();
        return null !== gI && (JI.joinOptions.renderBackend = gI), JI.joinOptions.joinAdHold = pI, JI
      }, {
        roomName: wI,
        joinOptions: MI
      } = gI();
      return {
        endpoint: JI.endpoint,
        roomName: wI,
        joinOptions: MI,
        session: {
          gameNameWithVariation: mI,
          lobbyName: EI,
          playerDbId: II.whamm
        },
        optionsAfterRefusal: async JI => await eI(II, JI) ? gI().joinOptions : null
      }
    }
  },
  44487: (II, JI, iI) => {
    iI.d(JI, {
      b: () => PI,
      c: () => kI,
      d: () => xI,
      h: () => eI
    });
    var pI = iI(6083),
      rI = iI(38902),
      mI = iI(6054),
      EI = iI(44398),
      gI = iI(41991);
    let wI = null,
      MI = null,
      uI = null;

    function xI(II) {
      wI = II, MI = null
    }

    function kI() {
      var II, JI;
      return null !== (II = null === (JI = wI) || void 0 === JI ? void 0 : JI.footprint()) && void 0 !== II ? II : null
    }

    function eI() {
      var II;
      wI = null, MI = null, null === (II = uI) || void 0 === II || II.sessionStopped()
    }

    function PI() {
      return uI ??= new gI.e((0, mI.j)(), {
        gc: () => {
          const II = (0, pI.b)();
          return null === II ? null : {
            full30s: II.fullGcs30s(),
            high: null !== II.highEpisode()
          }
        },
        resetBaseline: () => {
          MI = null
        },
        markBaseline: () => {
          MI ??= kI()
        },
        headroomBytes: () => {
          const II = kI();
          return null === II || null === MI ? null : MI + (0, mI.g)() - II
        },
        sheds: () => {
          var II, JI;
          return null !== (II = null === (JI = wI) || void 0 === JI ? void 0 : JI.sheds()) && void 0 !== II ? II : 0
        },
        reachable: rI.l
      }, {
        now: () => performance.now(),
        after: (II, JI) => {
          const iI = setTimeout(JI, II);
          return () => {
            clearTimeout(iI)
          }
        }
      }, (() => {
        const II = (0, EI.e)();
        null !== II && (0, EI.m)(II)
      }), (II => {
        console.info(`[bloxd-wasm-client] first-play ramp: ${II}`)
      })), uI
    }
  },
  8096: (II, JI, iI) => {
    function pI(II, JI) {
      return EI(II, JI)
    }

    function rI(II, JI) {
      return EI(mI(II), mI(JI))
    }

    function mI(II) {
      var JI, iI, pI, rI, mI;
      return {
        textureOverrides: null !== (JI = II.textureOverrides) && void 0 !== JI ? JI : {},
        modelOverrides: null !== (iI = II.modelOverrides) && void 0 !== iI ? iI : {},
        skyBoxes: null !== (pI = II.skyBoxes) && void 0 !== pI ? pI : {},
        customCss: null !== (rI = II.customCss) && void 0 !== rI ? rI : {
          fontFaces: [],
          classStyles: {}
        },
        animations: null !== (mI = II.animations) && void 0 !== mI ? mI : {}
      }
    }

    function EI(II, JI) {
      if (II === JI) return !0;
      if ("object" !== typeof II || "object" !== typeof JI || null === II || null === JI || Array.isArray(II) !== Array.isArray(JI)) return !1;
      const iI = II,
        pI = JI,
        rI = Object.keys(iI);
      return rI.length === Object.keys(pI).length && rI.every((II => Object.prototype.hasOwnProperty.call(pI, II) && EI(iI[II], pI[II])))
    }
    iI.d(JI, {
      c: () => rI,
      f: () => pI
    })
  },
  44395: (II, JI, iI) => {
    iI.d(JI, {
      e: () => KI,
      h: () => hI,
      i: () => DI,
      j: () => PI
    });
    var pI = iI(2549),
      rI = iI(1592),
      mI = iI(44347),
      EI = iI(9666),
      gI = iI(41958),
      wI = iI(41952);
    const MI = {
        "X-Requested-With": "XMLHtttpRequest"
      },
      uI = 3,
      xI = [500, 1500];

    function kI(II) {
      const JI = new URL(II);
      return {
        secure: "https:" === JI.protocol || "wss:" === JI.protocol,
        host: JI.host,
        pathname: JI.pathname.replace(/\/+$/, ""),
        search: JI.searchParams.toString()
      }
    }

    function eI(II, JI, iI) {
      const {
        secure: pI,
        host: rI,
        pathname: mI,
        search: EI
      } = kI(II);
      return `${pI?"https":"http"}://${rI}${mI}/matchmake/${JI}/${encodeURIComponent(iI)}${EI?`?${EI}`:""}`
    }

    function PI(II, JI) {
      var iI;
      const pI = null !== (iI = JI.protocol) && void 0 !== iI ? iI : "ws";
      if ("ws" !== pI) throw new Error(`seat reservation asks for the ${pI} transport`);
      const {
        secure: rI,
        host: mI,
        pathname: EI,
        search: gI
      } = kI(II), wI = new URLSearchParams(gI);
      wI.append("sessionId", JI.sessionId), JI.reconnectionToken && wI.append("reconnectionToken", JI.reconnectionToken);
      return `${rI?"wss":"ws"}://${JI.room.publicAddress||`${mI}${EI}`}/${JI.room.processId}/${JI.room.roomId}?${wI.toString()}`
    }
    async function DI(II, JI, iI) {
      var gI;
      let MI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const kI = null !== (gI = MI.sleep) && void 0 !== gI ? gI : pI.c,
        PI = new rI.d(MI.signal),
        DI = new EI.b((() => {
          (0, rI.j)(PI.controller, new EI.f("seat"))
        })),
        {
          signal: qI
        } = PI;
      try {
        const pI = await (0, mI.f)((() => async function(II, JI, iI, pI) {
          var mI;
          const {
            signal: EI,
            sleep: gI
          } = pI, MI = eI(II, "joinOrCreate", JI), kI = JSON.stringify(iI);
          let PI = null;
          for (let eI = 0; eI < uI; eI++) {
            var DI;
            if (eI > 0) await gI(null !== (DI = xI[eI - 1]) && void 0 !== DI ? DI : 1500, EI);
            let II;
            (0, rI.u)(EI);
            try {
              II = await XI(MI, kI, pI)
            } catch (qI) {
              (0, rI.u)(EI), PI = LI(qI);
              continue
            }
            const {
              response: JI,
              answer: iI,
              refusal: mI,
              lost: uI
            } = II;
            if (null === uI) {
              if (null !== mI) throw HI(mI, iI);
              if (JI.ok && null !== iI && yI(iI)) return iI;
              PI = new wI.r(`seat request answered HTTP ${JI.status}${null===iI?" without JSON":" without a seat"}`, !1, void 0, JI.status)
            } else PI = LI(uI.error)
          }
          throw null !== (mI = PI) && void 0 !== mI ? mI : new wI.r("seat request made no attempt", !1)
        }(II, JI, iI, {
          ...MI,
          signal: qI,
          sleep: kI
        })), qI, kI);
        return DI.answered(), pI
      } finally {
        DI.stop(), PI.unfollow()
      }
    }

    function LI(II) {
      return new wI.r(II instanceof Error ? II.message : String(II), !0, II)
    }
    async function XI(II, JI, iI) {
      var pI;
      const {
        signal: mI
      } = iI, EI = null !== (pI = iI.fetch) && void 0 !== pI ? pI : fetch, gI = await EI(II, {
        method: "POST",
        headers: {
          ...MI,
          Accept: "application/json",
          "Content-Type": "application/json"
        },
        body: JI,
        credentials: "include",
        signal: mI
      }), {
        answer: wI,
        lost: uI
      } = await async function(II) {
        try {
          const JI = await II.json();
          return {
            answer: "object" === typeof JI && null !== JI ? JI : null,
            lost: null
          }
        } catch (JI) {
          return {
            answer: null,
            lost: JI instanceof SyntaxError ? null : {
              error: JI
            }
          }
        }
      }(gI), xI = null !== wI && "string" === typeof wI.error ? wI.error : null;
      var kI;
      null !== xI && (null === (kI = iI.onRefusal) || void 0 === kI || kI.call(iI));
      return (0, rI.u)(mI), {
        response: gI,
        answer: wI,
        refusal: xI,
        lost: uI
      }
    }

    function HI(II, JI) {
      return new wI.j(II, "number" === typeof(null === JI || void 0 === JI ? void 0 : JI.code) ? JI.code : 0, (0, gI.i)(II).text)
    }
    class qI extends Error {
      constructor(II, JI) {
        super(II), this.code = JI, this.name = "SeatHttpError"
      }
    }
    async function hI(II, JI, iI) {
      let pI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const {
        response: rI,
        answer: mI,
        refusal: EI,
        lost: gI
      } = await XI(eI(II, "reconnect", JI), JSON.stringify({
        reconnectionToken: iI
      }), pI);
      if (null !== gI) throw gI.error;
      if (!rI.ok) {
        const II = null !== mI && "number" === typeof mI.code && 0 !== mI.code ? mI.code : rI.status;
        throw new qI(`the seat's reconnect was refused: ${null!==EI&&void 0!==EI?EI:`HTTP ${rI.status}`}`, II)
      }
      if (null !== EI) throw HI(EI, mI);
      if (null === mI || !yI(mI)) throw new Error("the seat's reconnect answered " + (null === mI ? "without JSON" : "without a seat"));
      return {
        ...mI,
        reconnectionToken: iI
      }
    }
    const ZI = 10;

    function KI(II) {
      if (II.byteLength < 2 || II[0] !== ZI) return null;
      const JI = 2 + II[1];
      return JI > II.byteLength ? null : (new TextDecoder).decode(II.subarray(2, JI))
    }

    function yI(II) {
      const JI = II.room;
      return "string" === typeof II.sessionId && "object" === typeof JI && null !== JI && "string" === typeof JI.roomId && "string" === typeof JI.processId && "string" === typeof JI.name
    }
  },
  8092: (II, JI, iI) => {
    iI.d(JI, {
      c: () => EI,
      e: () => gI
    });
    var pI = iI(3070),
      rI = iI(8096);
    let mI = null;

    function EI(II) {
      mI = {
        pack: II.metaData.id === pI.b ? null : II
      }
    }

    function gI(II) {
      return !(null === mI || !(0, rI.f)(mI.pack, II)) && (mI = null, !0)
    }
  },
  41634: (II, JI, iI) => {
    iI.d(JI, {
      d: () => pI
    });
    const pI = {
      Nametag: 1,
      MultilineText: 2,
      Board: 3,
      Leaderboard: 4
    }
  },
  38546: (II, JI, iI) => {
    iI.d(JI, {
      e: () => rI,
      h: () => pI
    });
    const pI = "bloxd-wasm-joined",
      rI = "bloxd-wasm-first-view"
  },
  44337: (II, JI, iI) => {
    iI.r(JI), iI.d(JI, {
      followPageUiPack: () => Be,
      loadGameAheadOfCode: () => Nx,
      packForGame: () => ze,
      playWasmGame: () => kP,
      prefetchWasmPreviews: () => qx,
      setGamePackConfirm: () => Tk,
      startWasmPlay: () => rP,
      startWasmPreviews: () => Hx
    });
    var pI = iI(955),
      rI = iI(1604),
      mI = iI(765),
      EI = iI(44341),
      gI = iI(2679),
      wI = iI(19),
      MI = iI(7028),
      uI = iI(7385),
      xI = iI(1821),
      kI = iI(2394),
      eI = iI(1829),
      PI = iI(39455),
      DI = iI(1689),
      LI = iI(12677),
      XI = iI(946),
      HI = iI(1696),
      qI = iI(5929),
      hI = iI(2536),
      ZI = iI(5966);
    let KI = null,
      yI = null,
      cI = null,
      nI = !1,
      CI = "previews",
      FI = null,
      NI = !1,
      AI = 0,
      VI = null,
      bI = 0;

    function WI(II) {
      CI = II
    }

    function GI(II) {
      var JI;
      const iI = II instanceof Error ? II.name : null;
      return null !== (JI = XI.g.find((II => II === iI))) && void 0 !== JI ? JI : "other"
    }

    function jI() {
      KI ??= performance.now()
    }

    function oI() {
      fI(null === FI || "ok" === FI ? "stopped" : FI)
    }

    function fI(II) {
      var JI;
      const iI = VI;
      if (null === iI) return;
      VI = null;
      const pI = performance.now();
      (0, HI.logClientMeasurement)("wasm_core_reboot", {
        loadMs: Math.round(Math.max(0, (null !== (JI = yI) && void 0 !== JI ? JI : iI) - iI)),
        bootMs: Math.round(pI - iI),
        recycles: AI
      }, {
        outcome: II,
        deviceMemory: (0, qI.h)()
      })
    }

    function sI(II) {
      yI ??= performance.now(), FI = II, bI > 0 && tI()
    }

    function tI() {
      null !== yI && null !== FI && (0, DI.K)("wasm_loaded", yI, `${FI}:${(0,qI.h)()}`)
    }
    const SI = {
      ready: () => {
        hI.b.markAdmissionAwaited()
      },
      adEnded: () => {
        hI.b.markJoinAdEnded()
      },
      admitted: () => {
        hI.b.markAdmitted()
      }
    };
    var TI = iI(44345),
      dI = iI(453),
      aI = iI(870),
      OI = iI(32);
    var YI = iI(42197),
      RI = iI(2066),
      QI = iI(44347),
      UI = iI(12627),
      lI = iI(9666),
      vI = iI(42936),
      zI = iI(7844),
      BI = iI(41948),
      IJ = iI(44243),
      JJ = iI(44191);
    const iJ = {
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

    function pJ(II) {
      const JI = {
        ...IJ.c[II]
      };
      for (const iI of Object.keys(iJ[II])) delete JI[iI];
      return JI
    }

    function rJ() {
      var II, JI;
      return null === (II = null === (JI = (0, BI.i)()) || void 0 === JI ? void 0 : JI.localPlayerAlive()) || void 0 === II || II
    }

    function mJ() {
      var II, JI;
      return null !== (II = null === (JI = (0, BI.i)()) || void 0 === JI ? void 0 : JI.localDeaths()) && void 0 !== II ? II : null
    }
    const EJ = {
        current: rJ,
        watch: II => {
          let JI = rJ(),
            iI = mJ();
          return (0, zI.x)((() => {
            const pI = rJ(),
              rI = mJ(),
              mI = null !== rI && null !== iI && rI !== iI;
            iI = rI, mI ? (JI || II(!0), II(!1), pI && II(!0), JI = pI) : pI !== JI && (JI = pI, II(pI))
          }))
        }
      },
      gJ = {
        states: {
          ...pJ("states"),
          localPlayerAlive: EJ
        },
        events: {
          ...pJ("events"),
          localPlayerAliveSet: {
            watch: EJ.watch
          }
        },
        commands: {
          ...pJ("commands"),
          respawn: () => {
            var II;
            null === (II = (0, BI.i)()) || void 0 === II || II.respawn()
          },
          playEmote: II => {
            var JI;
            null === (JI = (0, BI.i)()) || void 0 === JI || JI.send(JJ.c.PlayEmote, (0, JJ.K)({
              ag: II
            }))
          },
          applyTemporaryThirdPerson: II => {
            var JI;
            let {
              durationMs: iI
            } = II;
            null === (JI = (0, BI.i)()) || void 0 === JI || JI.thirdPersonFor(iI)
          },
          bindCustomButtonKeys: II => {
            var JI;
            null === (JI = (0, BI.i)()) || void 0 === JI || JI.bindCustomButtonKeys(II)
          },
          pressCustomButton: II => {
            var JI;
            let {
              id: iI,
              down: pI
            } = II;
            null === (JI = (0, BI.i)()) || void 0 === JI || JI.pressCustomButton(iI, pI)
          },
          setLookSensitivity: () => {},
          wakeUp: II => {
            const JI = (0, JJ.T)({
                ru: II
              }),
              iI = () => {
                const II = (0, BI.i)();
                return !(null !== II && void 0 !== II && II.isSessionLive) || II.send(JJ.c.StopSleeping, JI)
              };
            if (!iI()) {
              const II = (0, zI.x)((() => {
                iI() && II()
              }))
            }
          },
          setCameraZoom: II => {
            var JI;
            null === (JI = (0, BI.i)()) || void 0 === JI || JI.setCameraZoom(II)
          }
        },
        queries: pJ("queries"),
        lookups: {
          ...pJ("lookups"),
          cameraZoom: () => {
            var II, JI;
            return null !== (II = null === (JI = (0, BI.i)()) || void 0 === JI ? void 0 : JI.cameraZoom()) && void 0 !== II ? II : 0
          }
        }
      };
    var wJ = iI(41958),
      MJ = iI(7326),
      uJ = iI(41952),
      xJ = iI(41956),
      kJ = iI(44356),
      eJ = iI(1614),
      PJ = iI(121),
      DJ = iI(7051),
      LJ = iI(3484),
      XJ = iI(1536);
    const HJ = {
      Xg: () => (0, eJ.e)(),
      inbuiltOverwritten: () => DJ.f,
      reflectApplyHit: () => XJ.b,
      definerHit: () => PJ.currentUrl.c,
      emitReplaced: () => (0, wI.e)(),
      confirmMesh: () => (0, LJ.c)(),
      confirmMeshHitStack: () => (0, LJ.e)()
    };
    var qJ = iI(41967),
      hJ = iI(44370);
    var ZJ = iI(12),
      KJ = iI(2687),
      yJ = iI(2651),
      cJ = iI(2740),
      nJ = iI(1566),
      CJ = iI(1612),
      FJ = iI(41748);

    function NJ() {
      return CJ.i.get().getCurrentLanguageCode()
    }

    function AJ(II) {
      const JI = () => {
        II({
          translate: (II, JI) => (0, nJ.t)(NJ(), II, JI),
          keyBindingText: II => {
            const JI = (0, yJ.t)(II, ZJ.d.get("isTouchScreen"));
            return null !== JI ? (0, nJ.x)(NJ(), JI.translationKey, JI.params) : (0, yJ.m)((0, yJ.p)(II))
          },
          socialBadge: cJ.h,
          hiddenNames: KJ.b.shown,
          loadsFontRest: (0, FJ.d)(NJ())
        })
      };
      let iI = !1;
      const pI = () => {
        const II = NJ();
        (0, nJ.l)(II).then((() => {
          iI || II !== NJ() || JI()
        }))
      };
      let rI = (0, cJ.l)();
      JI(), pI();
      const mI = [(0, CJ.m)((() => {
        JI(), pI()
      })), (0, wI.r)("customBindingsChanged", JI), (0, wI.r)("appManagerUpdated|isTouchScreen", JI), (0, cJ.c)((() => {
        const II = (0, cJ.l)();
        II !== rI && (rI = II, JI())
      })), KJ.b.subscribe(JI)];
      return () => {
        iI = !0;
        for (const II of mI) II()
      }
    }
    var VJ = iI(1569),
      bJ = iI(44094),
      WJ = iI(42023);
    const GJ = {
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
      wasmScreens: VJ.wasmScreens
    };
    let jJ = null;

    function oJ(II) {
      let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      return null === jJ ? function(II) {
        var JI, iI;
        let pI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const [rI, mI] = II.split(":"), EI = null !== (JI = null === (iI = GJ[rI]) || void 0 === iI ? void 0 : iI[mI]) && void 0 !== JI ? JI : II;
        return EI.replace(/\{\{(\w+)\}\}/g, ((II, JI) => {
          var iI;
          return null !== (iI = pI[JI]) && void 0 !== iI ? iI : II
        }))
      }(II, JI) : jJ(II, JI)
    }

    function fJ(II, JI) {
      (0, bJ.c)();
      const iI = document.createElement("div");
      iI.setAttribute("role", "alertdialog"), iI.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;z-index:100;display:flex;align-items:center;justify-content:center;background:rgba(0,0,0,0.7);font:16px sans-serif;color:#fff";
      const pI = document.createElement("div");
      pI.style.cssText = "max-width:28rem;padding:1.5rem;background:#1c2333;text-align:center";
      const rI = document.createElement("h2");
      rI.textContent = oJ(II.title);
      const mI = document.createElement("p");
      if (mI.textContent = oJ(II.help, II.helpValues), mI.style.whiteSpace = "pre-line", pI.append(rI, mI), II.discordLink) {
        const II = document.createElement("a");
        II.href = WJ.b, II.target = "_blank", II.rel = "noreferrer", II.style.color = "#8ab4ff", II.textContent = oJ("wasmScreens:reportOnDiscord"), pI.append(II)
      }
      const EI = document.createElement("div");
      return EI.style.cssText = "display:flex;gap:1rem;justify-content:center;margin-top:1.5rem", pI.append(EI), iI.append(pI), document.body.append(iI), new Promise((pI => {
        const rI = II => {
            null === JI || void 0 === JI || JI.removeEventListener("abort", mI), iI.remove(), pI(II)
          },
          mI = () => {
            rI(!1)
          };
        null === JI || void 0 === JI || JI.addEventListener("abort", mI, {
          once: !0
        });
        const gI = (II, JI) => {
          const iI = document.createElement("button");
          iI.textContent = oJ(II), iI.style.cssText = "padding:0.5rem 1.25rem;font:inherit", iI.addEventListener("click", (() => {
            rI(JI)
          })), EI.append(iI)
        };
        null !== II.cancel && gI(II.cancel, !1), gI(II.confirm, !0)
      }))
    }
    var sJ = iI(12625),
      tJ = iI(789),
      SJ = iI(792),
      TJ = iI(2710),
      dJ = iI(3453),
      aJ = iI(44328),
      OJ = iI(3461);
    const YJ = ["none", "idle", "now"];

    function RJ() {
      const II = () => (0, dJ.D)();
      return {
        memoryBytes: () => (0, dJ.t)().buffer.byteLength,
        reserveUpFront: JI => II().Ck(JI),
        reserveAhead: JI => II().nk(JI),
        setCeiling: JI => {
          II().Fk(JI)
        },
        lowWater: () => YJ[II().ck()] ?? "none",
        stats: () => function(II) {
          const JI = new Uint32Array((0, dJ.t)().buffer, II, 17),
            iI = II => JI[II] ?? 0,
            pI = II => ({
              upFront: iI(II),
              ahead: iI(II + 1),
              onDemandInFrame: iI(II + 2),
              onDemand: iI(II + 3)
            });
          return {
            memoryBytes: iI(0),
            initialBytes: iI(1),
            liveBytes: iI(2),
            peakLiveBytes: iI(3),
            headroomBytes: iI(4),
            unusedBytes: iI(5),
            ceilingBytes: iI(6),
            reservesRefused: iI(7),
            grows: pI(8),
            grownBytes: pI(12),
            allocationsRefused: iI(16)
          }
        }(II().Nk()),
        takeBallast: () => II().Ak(),
        takePressure: () => II().Vk()
      }
    }
    var QJ = iI(7672);
    var UJ = iI(44274),
      lJ = iI(1702),
      vJ = iI(2513),
      zJ = iI(1706),
      BJ = iI(5985),
      Ii = iI(2706),
      Ji = iI(3487),
      ii = iI(42205),
      ri = iI(42210),
      mi = iI(853);
    var Ei = iI(6327);
    let gi = null;
    var wi = iI(1574),
      Mi = iI(1592),
      ui = iI(2549),
      xi = iI(6903),
      ki = iI(7003),
      ei = iI(6492),
      Pi = iI(63),
      Di = iI(1051),
      Li = iI(2518),
      Xi = iI(1042),
      Hi = iI(12414),
      qi = iI(1029),
      Zi = iI(44377),
      Ki = iI(7850),
      yi = iI(42596),
      ci = iI(6920);
    const ni = "webGpuHiddenKillRetry",
      Ci = 144e5;
    var Fi = iI(44379);

    function Ni(II) {
      let {
        surface: JI,
        backend: iI
      } = II;
      const pI = (rI = JI.width, mI = JI.height, Math.max(0, rI) * Math.max(0, mI) * 8);
      var rI, mI;
      if ("webgl" !== iI && "webgl1" !== iI) return pI;
      try {
        var EI;
        const II = JI,
          pI = "webgl" === iI ? II.getContext("webgl2") : II.getContext("webgl");
        null === pI || void 0 === pI || null === (EI = pI.getExtension("WEBGL_lose_context")) || void 0 === EI || EI.loseContext()
      } catch {}
      return pI
    }
    var Ai = iI(6932);

    function Vi(II) {
      let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => document.createElement("canvas");
      try {
        var iI;
        const pI = JI(),
          rI = II ? pI.getContext("webgl") : pI.getContext("webgl2");
        return null !== rI && (null === (iI = rI.getExtension("WEBGL_lose_context")) || void 0 === iI || iI.loseContext(), !0)
      } catch {
        return !1
      }
    }
    var bi = iI(44304),
      Wi = iI(42183);
    const Gi = (ji = function(II) {
      const JI = new URLSearchParams(II).get("wasmFill");
      return "any" === JI || "cores" === JI ? JI : null
    }("undefined" === typeof window ? "" : window.location.search), oi = mi.c.wasm_fill_any_cores_v1, null !== ji ? "any" === ji : "any_cores" === oi);
    var ji, oi;
    const fi = "[bloxd-wasm-client]",
      si = [6e4, 12e4];
    let ti, Si = null;

    function Ti(II, JI) {
      clearTimeout(ti), Si = II;
      const iI = (II, pI, rI) => {
        ti = setTimeout((() => {
          const {
            due: rI,
            filledBefore: mI
          } = (0, bi.e)(), EI = function(II, JI, iI) {
            if (!(0, Wi.d)(Gi)) return "gate";
            const pI = II.joined();
            return null === pI ? "no-game" : pI !== Si ? "other-game" : II.halted() ? "halted" : JI > 0 ? null : iI > 0 ? "filled-before" : "none-listed"
          }(JI, rI, mI);
          if ((0, HI.logClientMeasurement)("wasm_cache_fill", {
              due: rI,
              filledBefore: mI,
              atS: pI / 1e3
            }, {
              result: null !== EI && void 0 !== EI ? EI : "filling"
            }), null === EI) {
            console.info(`${fi} wasm cache fill: downloading ${rI} module(s) for the HTTP cache, ${pI/1e3} s after playable`);
            const II = performance.now();
            return void(0, bi.i)().then((JI => {
              let {
                downloaded: iI,
                failed: pI
              } = JI;
              const rI = (0, bi.e)().due,
                mI = Math.round(performance.now() - II),
                EI = pI > 0 ? "failed" : rI > 0 ? "left" : "filled";
              (0, HI.logClientMeasurement)("wasm_cache_fill_done", {
                downloaded: iI,
                failed: pI,
                left: rI,
                ms: mI
              }, {
                result: EI
              }), console.info(`${fi} wasm cache fill ${EI}: ${iI} downloaded, ${pI} failed, ${rI} still due, ${mI} ms`)
            }))
          }
          const gI = "gate" === EI ? void 0 : si[II + 1],
            wI = `${fi} wasm cache fill skipped: ${EI}, ${pI/1e3} s after playable, ${`${rI} module(s) due, ${mI} filled before`}${void 0===gI?"":"; checking again later"}`;
          "none-listed" === EI || "filled-before" === EI ? console.info(wI) : "gate" !== EI && console.warn(wI), void 0 !== gI && iI(II + 1, gI, gI - pI)
        }), rI)
      };
      iI(0, si[0], si[0])
    }
    var di = iI(41876),
      ai = iI(1169);
    const Oi = {
      noaReady: null,
      beforeServerListeners: null,
      wasmNetReady: null,
      wasmSessionReady: null,
      serverSilenceExcused: null
    };
    var Yi = iI(44381);
    class Ri {
      constructor(II, JI, iI) {
        this.showView = II, this.holdForAd = JI, this.render = iI
      }
      pointerUnlockRequestsChanged() {
        (0, Zi.G)()
      }
      pointerLockDebugEntries() {
        return [{
          label: "Locked to the canvas",
          value: String((0, Zi.u)())
        }]
      }
      setGameViewShown(II) {
        this.showView(II)
      }
      setGameView(II) {
        (0, Yi.m)(II)
      }
      videoAdHold(II, JI) {
        this.holdForAd(II, JI)
      }
      gameRender() {
        return this.render()
      }
    }
    class Qi {
      leave(II) {
        ! function(II) {
          if (null !== (0, eI.c)().websocketUrl) try {
            (0, zI.J)().leaveGame(II)
          } finally {
            (0, eI.s)({
              websocketUrl: null
            })
          }
        }(II)
      }
      isReplay() {
        return !1
      }
    }
    class Ui {
      constructor(II) {
        this.workMs = II
      }
      watchFrameStarts(II) {
        return (0, zI.p)(II)
      }
      watchFrames(II) {
        return (0, zI.m)(II)
      }
      watchTicks(II) {
        return (0, zI.x)(II)
      }
      frameWorkMs() {
        return this.workMs()
      }
    }
    var li = iI(42033),
      vi = iI(1836),
      zi = iI(44385);

    function Bi(II) {
      return II >= 0 ? Math.min(1, II) : 0
    }

    function Ip(II, JI) {
      const {
        fade: iI
      } = II;
      return null === iI || JI - iI.at >= iI.ms ? II.volume : iI.from + (II.volume - iI.from) * Math.max(0, (JI - iI.at) / iI.ms)
    }

    function Jp(II) {
      const JI = Object.entries(II),
        iI = new Uint32Array(JI.length);
      let pI = 0;
      for (const [EI, [, gI]] of JI.entries()) iI[EI] = gI.length, pI += gI.length;
      const rI = new Float64Array(3 * pI);
      let mI = 0;
      for (const [, EI] of JI)
        for (const II of EI) rI.set(II, mI), mI += 3;
      return {
        blocks: JI.map((II => {
          let [JI] = II;
          return JI
        })).join("\0"),
        counts: iI,
        values: rI
      }
    }
    class ip {
      constructor(II, JI) {
        this.core = II, this.warn = JI, this.latest = 0
      }
      async feed() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : pp;
        const JI = ++this.latest;
        let iI;
        try {
          iI = await II()
        } catch (pI) {
          return void(this.core.isStopped || JI !== this.latest || this.warn("the block colours didn't load, so block particles draw grey", pI))
        }
        JI === this.latest && (this.core.setBlockColours(iI) || this.core.isStopped || this.warn("the core refused the block colours: block particles draw grey"))
      }
    }
    async function pp() {
      return Jp((await iI.e(10).then((() => iI(39517)))).averageColors)
    }
    var rp = iI(7856),
      mp = iI(7864),
      Ep = iI(41896),
      gp = iI(6284),
      wp = iI(42031),
      Mp = iI(41862),
      xp = iI(780),
      kp = iI(43115),
      ep = iI(773),
      Pp = iI(468),
      Dp = iI(41810);
    const Lp = [3e4, 12e4, 3e5];
    class Xp extends Error {}
    const Hp = {
      mobTypes: xp.q,
      vehicleTypes: kp.b,
      mobAiStates: xp.m,
      playerPoses: ep.l
    };
    var qp = iI(41789),
      hp = iI(41815),
      Zp = iI(41831),
      Kp = iI(41890),
      yp = iI(5926),
      cp = iI(1309),
      np = iI(10042),
      Cp = iI(44388),
      Fp = iI(44390),
      Np = iI(3507),
      Ap = iI(1680);
    const Vp = "Reconnecting";
    class bp {
      constructor(II) {
        this.hooks = II, this.graceMs = 0, this.sessionBased = !1, this.controller = void 0, this.frozen = !1, this.stopped = !1, this.listening = !1, this.ended = !1, this.retryNow = () => {
          "visible" === document.visibilityState && this.controller.retryNow()
        }, this.onPageHide = II => {
          II.persisted || this.leave()
        }, this.controller = new Np.g((JI => II.reconnect(JI)), {
          isSessionLive: () => !this.ended && II.isLive(),
          onPhaseChanged: II => {
            this.onPhaseChanged(II)
          },
          onReconnected: JI => {
            II.onReconnected(JI)
          },
          onGaveUp: JI => {
            !this.ended && II.isLive() && II.onGaveUp(this.sessionBased, JI)
          }
        })
      }
      onInitialInfo(II, JI) {
        this.graceMs = II, this.sessionBased = JI
      }
      canHoldSeat() {
        return this.graceMs > 0 && !this.ended
      }
      isResuming() {
        return "connected" !== this.controller.phase
      }
      onConnectionLost(II) {
        this.ended || this.controller.onConnectionLost(II, this.graceMs)
      }
      onResuming() {
        this.ended || this.controller.onResuming()
      }
      onResumed() {
        this.controller.stop()
      }
      leave() {
        const II = this.isResuming() && !this.controller.awaitingResumeOnRoom,
          JI = this.controller.heldToken;
        this.end(), II && "" !== JI && this.hooks.releaseSeat(JI)
      }
      end() {
        this.ended = !0, this.controller.stop()
      }
      onPhaseChanged(II) {
        const JI = (0, Np.H)(II);
        JI !== this.stopped && (this.stopped = JI, this.hooks.freeze(JI));
        const iI = "frozen" === II || "resuming" === II && this.frozen;
        iI && !this.frozen ? (0, Ap.u)(Vp, {
          overridesPause: !0
        }) : !iI && this.frozen && (0, Ap.r)(Vp), this.frozen = iI, this.setListening("connected" !== II), wI.p.Mx(Np.A, iI ? "frozen" : II)
      }
      setListening(II) {
        II !== this.listening && (this.listening = II, II ? (window.addEventListener("online", this.retryNow), document.addEventListener("visibilitychange", this.retryNow), window.addEventListener("pagehide", this.onPageHide)) : (window.removeEventListener("online", this.retryNow), document.removeEventListener("visibilitychange", this.retryNow), window.removeEventListener("pagehide", this.onPageHide)))
      }
    }
    var Wp = iI(7724),
      Gp = iI(4343);
    const jp = Gp.t.KeysDisabled | Gp.t.LookFrozen | Gp.t.ClicksSuppressed,
      op = Np.i;
    var fp = (0, Fp.d)("resumingConn");
    class sp {
      constructor(II) {
        let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.shell = II, this.now = JI, this.session = void 0, this.attempt = null, this.landed = null, this.initialInfoConn = 0, this.initialInfoOffer = !1, this.completedEarlyConn = 0, Object.defineProperty(this, fp, {
          writable: !0,
          value: 0
        }), this.drops = 0, this.session = new bp({
          reconnect: II => this.reconnect(II),
          isLive: () => II.isLive(),
          onReconnected: JI => {
            this.landed = JI, II.onReconnected(JI), this.landIfResumed()
          },
          onGaveUp: (JI, iI) => {
            this.abortAttempt(), II.onGaveUp(JI, iI)
          },
          freeze: JI => {
            II.RV(JI), (0, Wp.i)(jp, JI ? jp : 0, "reconnectFreeze")
          },
          releaseSeat: II => {
            this.releaseSeat(II)
          }
        })
      }
      isResuming() {
        return this.session.isResuming()
      }
      get resumingConn() {
        return (0, Cp.e)(this, fp)[fp]
      }
      canHoldSeat() {
        return this.session.canHoldSeat()
      }
      onInitialInfo(II) {
        let {
          conn: JI,
          graceMs: iI,
          sessionBased: pI,
          replayOffer: rI
        } = II;
        this.session.onInitialInfo(iI, pI), this.isResuming() && (this.initialInfoConn = JI, this.initialInfoOffer = rI, this.landIfResumed())
      }
      onResumeComplete(II) {
        0 !== II && (II === (0, Cp.e)(this, fp)[fp] ? ((0, Cp.e)(this, fp)[fp] = 0, this.session.onResumed()) : this.isResuming() && (this.completedEarlyConn = II))
      }
      onDropped(II) {
        this.drops++, this.landed = null, this.initialInfoConn = 0, this.initialInfoOffer = !1, this.completedEarlyConn = 0, (0, Cp.e)(this, fp)[fp] = 0, this.session.onConnectionLost(II)
      }
      leave() {
        this.session.leave(), this.dispose()
      }
      dispose() {
        this.abortAttempt(), this.landed = null, this.completedEarlyConn = 0, (0, Cp.e)(this, fp)[fp] = 0, this.session.end()
      }
      reconnect(II) {
        const JI = this.attempt;
        if (null !== JI && this.awaitingJoinRoom(JI)) return JI.result;
        this.abortAttempt();
        const iI = new AbortController,
          pI = this.drops,
          rI = {
            attachedAt: null
          },
          mI = this.shell.reconnect(II, iI.signal, (() => {
            rI.attachedAt = this.now()
          })).then((II => {
            if (this.clearAttempt(EI), this.drops !== pI) throw new Error("the resumed room dropped before its attempt settled");
            return II
          }), (II => {
            throw this.clearAttempt(EI), II
          })),
          EI = {
            abort: iI,
            socket: rI,
            result: mI
          };
        return this.attempt = EI, mI
      }
      clearAttempt(II) {
        this.attempt === II && (this.attempt = null)
      }
      abortAttempt() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : new DOMException("the reconnect attempt was given up", "AbortError");
        const JI = this.attempt;
        this.attempt = null, null === JI || void 0 === JI || JI.abort.abort(II)
      }
      awaitingJoinRoom(II) {
        const JI = II.socket.attachedAt;
        return null !== JI && this.now() - JI < op
      }
      releaseSeat(II) {
        const JI = this.attempt,
          iI = null !== JI && this.awaitingJoinRoom(JI);
        this.abortAttempt(new uJ.q), iI || this.shell.releaseSeat(II)
      }
      landIfResumed() {
        const II = this.landed;
        if (null !== II && II.conn === this.initialInfoConn) {
          const JI = this.initialInfoOffer && this.completedEarlyConn !== II.conn;
          if (this.landed = null, this.initialInfoConn = 0, this.initialInfoOffer = !1, this.completedEarlyConn = 0, this.abortAttempt(), !JI) return void this.session.onResumed();
          (0, Cp.e)(this, fp)[fp] = II.conn, this.session.onResuming()
        }
      }
    }
    class tp {
      constructor(II) {
        let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.onSilent = II, this.now = JI, this.lastHeardAt = void 0, this.resumedAt = void 0, this.lastCheckAt = void 0, this.wasVisible = "visible" === document.visibilityState, this.interval = void 0, this.check = () => {
          var II;
          const JI = this.now(),
            iI = JI - this.lastCheckAt <= 2e3;
          this.lastCheckAt = JI;
          const pI = "visible" === document.visibilityState;
          !pI || iI && this.wasVisible || (this.resumedAt = JI), this.wasVisible = pI, pI && null !== (II = Oi.serverSilenceExcused) && void 0 !== II && II.call(Oi) ? this.lastHeardAt = JI : pI && JI - this.lastHeardAt > 12e3 && JI - this.resumedAt > 2e3 && this.onSilent()
        }, this.lastHeardAt = JI(), this.resumedAt = this.lastHeardAt, this.lastCheckAt = this.lastHeardAt, this.interval = setInterval(this.check, 1e3), document.addEventListener("visibilitychange", this.check), window.addEventListener("online", this.check)
      }
      heard() {
        this.lastHeardAt = this.now()
      }
      dispose() {
        clearInterval(this.interval), document.removeEventListener("visibilitychange", this.check), window.removeEventListener("online", this.check)
      }
    }
    var Sp = iI(44395),
      Tp = iI(41842),
      dp = iI(41839),
      ap = iI(3070),
      Op = iI(2632),
      Yp = iI(6760),
      Rp = iI(41864),
      Qp = iI(8092);

    function Up(II) {
      let {
        pack: JI,
        gameSource: iI
      } = II;
      if (null !== iI && "" !== iI) return `game:${iI}`;
      if (null === JI) return "default";
      const {
        id: pI,
        version: rI
      } = JI.metaData;
      if (pI !== ap.o.CUSTOM) return `${pI}@${rI}`;
      const mI = [];
      for (const EI of [JI.textureOverrides, JI.modelOverrides, JI.animations])
        for (const [II, JI] of Object.entries(null !== EI && void 0 !== EI ? EI : {})) mI.push(`${II}:${JI.length}`);
      return `${pI}:${(0,Op.o)(mI.join())}`
    }
    var lp = iI(6986),
      vp = iI(6305),
      zp = iI(44398),
      Bp = iI(1257),
      Ir = iI(6313),
      Jr = iI(114),
      ir = iI(6083),
      pr = iI(6012),
      rr = iI(6072),
      mr = iI(6032),
      Er = iI(38902),
      gr = iI(6769),
      wr = iI(41930),
      Mr = iI(41921),
      ur = iI(41939);
    const xr = mp.Y.ChunkRequested | mp.Y.ChunkStored | mp.Y.MeshLanded | mp.Y.PlayerChunk | mp.Y.WorldgenQueued | mp.Y.WorldgenGenerated;
    var kr = iI(6473),
      er = iI(42782),
      Pr = iI(4349),
      Dr = iI(2228),
      Lr = iI(2327),
      Xr = iI(1955),
      Hr = iI(5483),
      qr = iI(822),
      hr = iI(904);
    const Zr = 5,
      Kr = 1e4,
      yr = 150,
      cr = yr + 10;
    let nr, Cr = [],
      Fr = 0,
      Nr = !1;

    function Ar(II, JI) {
      Nr || (Nr = !0, document.addEventListener("pointerlockchange", (() => {
        Fr++
      })));
      const iI = Fr,
        pI = performance.now();
      clearTimeout(nr), nr = setTimeout((() => {
        const rI = performance.now();
        rI - pI > 2 * yr || !II() || ! function(II) {
          return "visible" === document.visibilityState && !document.hasFocus() && Boolean(document.pointerLockElement) && Fr === II && !(0, kI.d)()
        }(iI) || (Cr = Cr.filter((II => rI - II < Kr)), Cr.length >= Zr || (Cr.push(rI), window.focus(), JI()))
      }), yr)
    }
    var Vr = iI(2424);

    function br(II) {
      const JI = II instanceof Element && II !== document.body && II !== document.documentElement && !(0, Lr.p)(II) && !II.closest("#root");
      return {
        editable: (0, Vr.g)(II),
        outsideView: JI
      }
    }
    var Wr = iI(4357),
      Gr = iI(7873),
      jr = iI(6477);
    const or = ["button:not(:disabled)", "a[href]", "input:not(:disabled)", "select:not(:disabled)", "textarea:not(:disabled)", "label", "summary", "[contenteditable='']", "[contenteditable='true']", ...["button", "link", "checkbox", "radio", "switch", "tab", "menuitem", "option", "slider"].map((II => `[role='${II}']:not([aria-disabled='true'])`))].join(", ");
    class fr {
      constructor(II) {
        this.ask = II, this.askTimer = void 0, this.askFrame = 0, this.onPointer = II => {
          (0, Zi.q)() && "mouse" === II.pointerType && ("pointercancel" === II.type ? this.end(!1) : "pointerup" !== II.type && 0 !== II.buttons || this.end(!0))
        }
      }
      press(II) {
        this.end(!1);
        const JI = function(II) {
          return II instanceof Element && (null !== II.closest(or) || "pointer" === getComputedStyle(II).cursor)
        }(II);
        return JI && (0, Zi.R)(!0), JI
      }
      end(II) {
        clearTimeout(this.askTimer), cancelAnimationFrame(this.askFrame), this.askFrame = 0, (0, Zi.q)() && ((0, Zi.R)(!1), II && ((0, jr.g)() ? this.askTimer = setTimeout(this.ask, 0) : this.askFrame = requestAnimationFrame((() => {
          this.askFrame = requestAnimationFrame((() => {
            this.askFrame = 0, this.ask()
          }))
        }))))
      }
    }
    var sr = iI(1746),
      tr = iI(44405),
      Sr = iI(7248);
    const Tr = 1e3 / 72;
    class dr {
      constructor() {
        this.lastMs = null, this.playMs = 0, this.sinceEnteredMs = 0, this.started = !1, this.windowMs = 0, this.intervals = [], this.late = 0, this.undrawn = 0, this.hitches = 0, this.badInRow = 0, this.fell = null
      }
      get fallenBack() {
        return this.fell
      }
      frame(II, JI, iI) {
        if (null !== this.fell) return null;
        if (!iI) return this.leftPlay(), null;
        const pI = this.lastMs;
        if (this.lastMs = II, null === pI) return null;
        const rI = II - pI;
        if (!(rI > 0) || rI > 5e3) return this.leftPlay(), this.lastMs = II, null;
        this.started = !0, this.playMs += rI, this.sinceEnteredMs += rI, this.windowMs += rI, this.intervals.push(rI);
        const mI = rI > Sr.b,
          EI = "drawn" !== JI;
        return this.late += mI ? 1 : 0, this.undrawn += EI ? 1 : 0, this.hitches += mI || EI ? 1 : 0, this.windowMs < 1e4 ? null : this.judge()
      }
      judge() {
        const II = this.intervals.length,
          JI = ar(this.intervals),
          iI = this.late / II,
          pI = this.undrawn / II,
          rI = JI <= 20 && this.hitches / II >= .2,
          mI = this.sinceEnteredMs - this.windowMs >= 6e4;
        return this.newWindow(), mI ? (this.badInRow = rI ? this.badInRow + 1 : 0, this.badInRow < 3 ? null : (this.fell = {
          playMs: this.playMs,
          medianMs: JI,
          lateShare: iI,
          undrawnShare: pI
        }, this.fell)) : null
      }
      newWindow() {
        this.windowMs = 0, this.intervals.length = 0, this.late = 0, this.undrawn = 0, this.hitches = 0
      }
      leftPlay() {
        this.lastMs = null, this.started && (this.started = !1, this.sinceEnteredMs = 0, this.badInRow = 0, this.newWindow())
      }
    }

    function ar(II) {
      var JI;
      const iI = [...II].sort(((II, JI) => II - JI));
      return null !== (JI = iI[iI.length >> 1]) && void 0 !== JI ? JI : Number.NaN
    }
    const Or = 1e3,
      Yr = {
        look: 1 / 0,
        press: 1 / 0
      };
    let Rr = null,
      Qr = !1;

    function Ur(II, JI) {
      if (!Qr) return;
      null !== Rr && Rr[JI ? "lookStamps" : "pressStamps"]++;
      const iI = JI ? "look" : "press";
      II < Yr[iI] && (Yr[iI] = II)
    }

    function lr(II, JI, iI, pI) {
      if ("mid_frames" !== JI) return II;
      const {
        parts: rI,
        overridden: mI
      } = (0, mr.i)();
      if (!rI.has("transfer")) return console.info(`[mid frames] parts ${[...rI].join(",")||"none"}: no transfer`), II;
      mI && console.info(`[mid frames] parts ${[...rI].join(",")}`);
      const EI = iI ? pI ? function() {
        var II;
        if ("undefined" === typeof OffscreenCanvas || !("transferControlToOffscreen" in HTMLCanvasElement.prototype)) return !1;
        const JI = new OffscreenCanvas(1, 1).getContext("webgl2");
        return null === JI || void 0 === JI || null === (II = JI.getExtension("WEBGL_lose_context")) || void 0 === II || II.loseContext(), null !== JI
      }() ? null : "OffscreenCanvas has no WebGL2 here" : "the page's renderer is open already" : "the renderer isn't WebGL2";
      return null !== EI ? (console.info(`[mid frames] none this session: ${EI}`), II) : II.transferControlToOffscreen()
    }
    class vr {
      constructor() {
        this.element = null
      }
      set(II) {
        if (II === (null !== this.element)) return;
        var JI;
        if (!II) return null === (JI = this.element) || void 0 === JI || JI.remove(), void(this.element = null);
        const iI = document.createElement("div");
        iI.style.cssText = "position:fixed;left:0;bottom:0;width:1px;height:1px;background:rgba(0,0,0,.01);pointer-events:none;z-index:1", document.body.append(iI), iI.animate([{
          transform: "translateX(0)"
        }, {
          transform: "translateX(1px)"
        }], {
          duration: 1e3,
          iterations: 1 / 0
        }), this.element = iI
      }
    }
    class zr {
      constructor() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        this.samples = II, this.sumMs = 0, this.count = 0
      }
      add(II) {
        this.sumMs += II, this.count++, null !== this.samples && this.samples.length < 5e3 && this.samples.push(Math.round(10 * II) / 10)
      }
      meanMs() {
        return 0 === this.count ? 0 : Math.round(this.sumMs / this.count * 10) / 10
      }
    }
    class Br {
      constructor(II, JI, iI) {
        var pI, rI;
        this.arm = II, this.offscreen = JI, this.host = iI, this.intervals = [], this.lastRafMs = null, this.midCostMs = 0, this.timer = null, this.hold = new vr, this.since = void 0, this.rafDrawn = 0, this.midDrawn = 0, this.midPaced = 0, this.skips = new Map, this.lagSamples = (0, sr.r)("midframes") ? {
          raf: [],
          mid: []
        } : null, this.lagRaf = new zr(null === (pI = this.lagSamples) || void 0 === pI ? void 0 : pI.raf), this.lagMid = new zr(null === (rI = this.lagSamples) || void 0 === rI ? void 0 : rI.mid), this.parts = void 0, this.partsOverridden = void 0, this.fallBackWatch = new dr, this.drewMid = !1;
        const {
          parts: mI,
          overridden: EI
        } = (0, mr.i)();
        this.parts = mI, this.partsOverridden = EI, this.since = performance.now(), Qr = !0, Yr.look = 1 / 0, Yr.press = 1 / 0, null !== this.lagSamples && (Rr = {
          raf: 0,
          armed: 0,
          mid: 0,
          midPaced: 0,
          lookStamps: 0,
          pressStamps: 0
        }, function(II, JI, iI, pI) {
          window.__bloxdMidFrameLag = () => ({
            arm: II,
            offscreen: JI,
            raf: Im(iI.raf),
            mid: Im(iI.mid),
            counts: {
              ...pI
            }
          })
        }(this.arm, this.offscreen, this.lagSamples, Rr))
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
      holds(II, JI) {
        return (this.partsOverridden ? "mid_frames" === this.arm && !this.fellBack : this.drawsMids) && this.parts.has("hold") && II && !(0, tr.d)(Or, JI)
      }
      animationFrame(II) {
        null !== this.timer && (this.clearTimer(), this.skip("late")), null !== this.lastRafMs && (this.intervals.push(II - this.lastRafMs), this.intervals.length > 15 && this.intervals.shift()), this.lastRafMs = II
      }
      afterAnimationFrame(II, JI, iI) {
        const pI = performance.now();
        "drawn" === JI && (this.rafDrawn++, this.count("raf"), this.drew(this.lagRaf, pI, !0));
        const rI = this.host.inGame(),
          mI = this.fallBackWatch.frame(II, JI, rI && !document.hidden);
        if (null !== mI && this.fallBack(mI), this.hold.set(this.holds(rI, pI)), pI - this.since >= 6e4 && this.qx(pI), !this.drawsMids) return;
        const EI = this.intervalMs(),
          gI = this.skipWhy(rI, EI, JI, pI - iI, pI);
        null === gI ? (this.count("armed"), this.timer = setTimeout((() => {
          this.timer = null, this.runMid()
        }), Math.max(0, II + EI / 2 - pI))) : this.skip(gI)
      }
      fallBack(II) {
        this.clearTimer(),
          function(II, JI, iI) {
            (0, HI.logClientMeasurement)("mid_frames_fallback", {
              play_s: Math.round(II.playMs / 1e3),
              median_ms: Math.round(10 * II.medianMs) / 10,
              late_pct: Math.round(100 * II.lateShare),
              undrawn_pct: Math.round(100 * II.undrawnShare)
            }, {
              ...iI,
              drew: JI ? "yes" : "no"
            }), (0, DI.G)({
              value: JI ? "midfb_drew" : "midfb_shadow",
              playMs: II.playMs
            })
          }(II, this.drewMid, this.tags)
      }
      stop() {
        this.clearTimer(), this.hold.set(!1), Qr = !1, this.qx(performance.now())
      }
      skipWhy(II, JI, iI, pI, rI) {
        return II ? document.hidden ? "hidden" : (0, tr.d)(Or, rI) ? "projected" : JI >= Tr && JI <= 20 ? "paced" === iI ? "gpu_paced" : Math.max(pI, this.midCostMs) > JI / 2 ? (this.midCostMs = 0, "frame_cost") : null : "raf_rate" : "not_in_game"
      }
      runMid() {
        if (document.hidden) return void this.skip("hidden");
        if ((0, tr.d)(Or, performance.now())) return void this.skip("projected");
        if (!this.parts.has("draw")) return void this.skip("refused");
        const II = performance.now(),
          JI = this.host.runMid(II);
        switch (this.midCostMs = performance.now() - II, JI) {
          case rp.Ub.Drawn:
            this.midDrawn++, this.drewMid = !0, this.count("mid"), this.drew(this.lagMid, performance.now(), !1);
            break;
          case rp.Ub.Paced:
            this.midPaced++, this.count("midPaced");
            break;
          case rp.Ub.NotDrawn:
            this.skip("not_drawn");
            break;
          case rp.Ub.Refused:
            this.skip("refused"), this.countRefusal(II)
        }
      }
      intervalMs() {
        return ar(this.intervals)
      }
      skip(II) {
        var JI;
        this.skips.set(II, (null !== (JI = this.skips.get(II)) && void 0 !== JI ? JI : 0) + 1), null !== this.lagSamples && this.count(`skip_${II}`)
      }
      countRefusal(II) {
        if (null === this.lagSamples || void 0 === this.host.midRefusal || !this.parts.has("reasons")) return;
        const JI = this.host.midRefusal(II);
        0 === JI && this.count("refused_unexplained");
        for (let iI = 0; iI < 32; iI++) JI & 1 << iI && this.count(`refused_bit_${iI}`)
      }
      count(II) {
        var JI;
        null !== this.lagSamples && null !== Rr && (Rr[II] = (null !== (JI = Rr[II]) && void 0 !== JI ? JI : 0) + 1)
      }
      drew(II, JI, iI) {
        const pI = iI ? Math.min(Yr.look, Yr.press) : Yr.look;
        pI !== 1 / 0 && II.add(JI - pI), Yr.look = 1 / 0, iI && (Yr.press = 1 / 0)
      }
      qx(II) {
        var JI, iI;
        const pI = (II - this.since) / 1e3;
        if (0 === this.rafDrawn || pI <= 0) return void(this.since = II);
        const rI = this.intervalMs(),
          mI = {
            seconds: Math.round(pI),
            drawn_per_s: Math.round((this.rafDrawn + this.midDrawn) / pI * 10) / 10,
            raf_drawn: this.rafDrawn,
            mid_drawn: this.midDrawn,
            mid_paced: this.midPaced,
            raf_ms: Number.isFinite(rI) ? Math.round(10 * rI) / 10 : 0,
            input_to_draw_raf_ms: this.lagRaf.meanMs(),
            input_to_draw_raf_n: this.lagRaf.count,
            input_to_draw_mid_ms: this.lagMid.meanMs(),
            input_to_draw_mid_n: this.lagMid.count,
            fell_back: this.fellBack ? 1 : 0
          };
        for (const [EI, gI] of this.skips) mI[`skip_${EI}`] = gI;
        (0, HI.logClientMeasurement)("mid_frames", mI, this.tags), this.since = II, this.rafDrawn = 0, this.midDrawn = 0, this.midPaced = 0, this.skips = new Map, this.lagRaf = new zr(null === (JI = this.lagSamples) || void 0 === JI ? void 0 : JI.raf), this.lagMid = new zr(null === (iI = this.lagSamples) || void 0 === iI ? void 0 : iI.mid)
      }
    }

    function Im(II) {
      const JI = [...II].sort(((II, JI) => II - JI)),
        iI = II => {
          var iI;
          return 0 === JI.length ? null : null !== (iI = JI[Math.min(JI.length - 1, Math.ceil(II * JI.length) - 1)]) && void 0 !== iI ? iI : null
        };
      return {
        n: JI.length,
        p50: iI(.5),
        p90: iI(.9),
        p99: iI(.99)
      }
    }
    const Jm = new Set([rp.ub.KeyDown, rp.ub.MouseMove, rp.ub.MouseDown, rp.ub.Wheel, rp.ub.TouchStart, rp.ub.TouchMove]);

    function im(II) {
      return (II.shiftKey ? rp.Wb.Shift : 0) | (II.ctrlKey ? rp.Wb.Ctrl : 0) | (II.altKey ? rp.Wb.Alt : 0) | (II.metaKey ? rp.Wb.Meta : 0) | ("repeat" in II && II.repeat ? rp.Wb.Repeat : 0) | (II.isTrusted ? 0 : rp.Wb.Untrusted | function(II) {
        try {
          const {
            editable: JI,
            outsideView: iI
          } = br(II.target);
          return (JI ? rp.Wb.UntrustedEditable : 0) | (iI ? rp.Wb.UntrustedOutsideView : 0)
        } catch {
          return 0
        }
      }(II))
    }

    function pm(II) {
      return "touchOnly" !== (0, qr.b)() && "function" === typeof II.requestPointerLock && !(0, Xr.i)(navigator.userAgent)
    }

    function rm(II) {
      return 0 === II.button ? II.altKey ? Gr.j["Alt+Left Click"] : Gr.j.Mouse1 : 1 === II.button ? Gr.j.Mouse2 : Gr.j.Mouse3
    }

    function mm(II) {
      return 1 === II ? 4 : 2 === II ? 2 : 1 << II
    }
    const Em = new Set(["AltLeft", "AltRight", "ArrowUp", "ArrowDown"]),
      gm = new Map([
        ["AltLeft", "altKey"],
        ["AltRight", "altKey"],
        ["ControlLeft", "ctrlKey"],
        ["ControlRight", "ctrlKey"],
        ["ShiftLeft", "shiftKey"],
        ["ShiftRight", "shiftKey"],
        ["MetaLeft", "metaKey"],
        ["MetaRight", "metaKey"]
      ]),
      wm = 32768,
      Mm = 1;

    function um(II) {
      return Math.min(Math.max(Math.round(II), 0), 65535)
    }

    function xm(II, JI, iI) {
      const pI = [],
        rI = (II, JI, iI, rI) => {
          const mI = II => {
            (0, Lr.t)(II) || iI(II)
          };
          II.addEventListener(JI, mI, rI), pI.push((() => {
            II.removeEventListener(JI, mI, rI)
          }))
        },
        mI = {
          capture: !0,
          passive: !0
        },
        EI = (II, iI, pI, rI, mI) => (!(0, Wr.b)() || !Jm.has(II)) && (JI(II, iI, pI, rI, mI), !0),
        gI = () => document.pointerLockElement === II,
        wI = (0, hr.g)(),
        MI = II => {
          II.ctrlKey && iI.ctrlCombosAreGames() && !(0, Wp.e)(II.target) && !(0, Hr.d)(II) && II.preventDefault()
        },
        uI = (II, pI, rI) => {
          iI.inspect(II, pI, !1), JI(rp.ub.KeyUp, pI, 0, 0, (0, Pr.r)(rI, II.timeStamp)), iI.keyReleased(pI)
        },
        xI = new Map,
        kI = (II, JI, iI) => II[iI] || ("AltRight" === JI || "ControlLeft" === JI) && II.getModifierState("AltGraph"),
        eI = new Map,
        PI = () => {
          xI.clear(), eI.clear()
        },
        DI = II => {
          if (II.isTrusted && document.hasFocus())
            for (const [JI, iI] of eI) eI.delete(JI), kI(II, JI, iI) || (xI.delete(JI), uI(II, Gr.j[JI], im(II)))
        };
      II.tabIndex = -1;
      let LI = 0,
        XI = 0;
      const HI = () => {
          const JI = II.getBoundingClientRect();
          LI = JI.left, XI = JI.top
        },
        qI = !iI.canLock(),
        hI = qI && (0, Xr.i)(navigator.userAgent);
      let ZI = "mouse";
      const KI = () => !gI() && ("mouse" === ZI || !iI.touchUiShown()),
        yI = (II, JI, iI) => {
          const pI = (um(II.clientX - LI) | um(II.clientY - XI) << 16) >>> 0;
          EI(rp.ub.MouseMove, rp.Xb.Point, JI, iI, pI)
        },
        cI = () => {
          iI.viewShown() && (0, Zi.bb)()
        };
      let nI = !1,
        CI = 0;
      const FI = () => {
        nI && (nI = !1, iI.viewShown() && (0, Zi._)())
      };
      pI.push((() => {
        clearTimeout(CI)
      })), rI(window, "keydown", (II => {
        "Escape" === II.key ? (0, Zi.K)(!0) : II.repeat || (0, Wp.e)(II.target) || (nI = !0, clearTimeout(CI), CI = window.setTimeout(FI, 0))
      }), mI), rI(window, "keydown", (II => {
        FI(), MI(II), DI(II);
        const JI = Gr.j[II.code];
        if ("number" !== typeof JI || !iI.viewShown()) return;
        const pI = (0, Wp.e)(II.target);
        pI || !iI.prevents(JI) && !Em.has(II.code) || II.preventDefault(), II.repeat || iI.inspect(II, JI, !0), EI(rp.ub.KeyDown, JI, 0, 0, (0, Pr.r)(im(II), II.timeStamp)) && xI.set(II.code, JI), pI || iI.keyPressed(JI)
      }), {
        capture: !1,
        passive: !1
      }), rI(window, "keyup", (II => {
        "Escape" === II.key && (0, Zi.K)(!1), MI(II), xI.delete(II.code), eI.delete(II.code), DI(II);
        const JI = Gr.j[II.code];
        "number" === typeof JI && uI(II, JI, im(II))
      }), {
        capture: !0,
        passive: !1
      }), rI(window, "mousemove", (II => {
        "mouse" === ZI && KI() ? yI(II, II.movementX, II.movementY) : gI() ? (Ur(II.timeStamp, !0), EI(rp.ub.MouseMove, rp.Xb.Stamped, II.movementX, II.movementY, (0, Pr.r)(0, II.timeStamp))) : EI(rp.ub.MouseMove, 0, II.movementX, II.movementY, 0)
      }), mI);
      let NI = 0,
        AI = 0;
      const VI = [];
      let bI = 0,
        WI = !1;
      const GI = (II, pI) => {
          var rI;
          const mI = pI <= 2 ? null !== (rI = VI[pI]) && void 0 !== rI ? rI : rm(II) : void 0;
          void 0 !== mI && iI.inspect(II, mI, !1), JI(rp.ub.MouseUp, pI, II.clientX, II.clientY, (0, Pr.r)(im(II), II.timeStamp)), void 0 !== mI && iI.keyReleased(mI)
        },
        jI = (II, JI, iI) => {
          const pI = II.isTrusted && "number" === typeof II.buttons;
          if (iI && (bI = pI && 0 !== (II.buttons & mm(JI)) ? bI | 1 << JI : bI & ~(1 << JI)), !pI) return; - 1 === JI && 0 !== II.buttons && (WI = !0);
          const rI = (AI | NI) & bI;
          if (0 !== rI && (-1 !== JI || WI))
            for (let mI = 0; rI >> mI !== 0; mI++) {
              const iI = 1 << mI;
              mI !== JI && 0 !== (rI & iI) && 0 === (II.buttons & mm(mI)) && (bI &= ~iI, NI &= ~iI, 0 !== (AI & iI) && (AI &= ~iI, GI(II, mI)))
            }
        };
      let oI = !1,
        fI = !1;
      rI(II, "mousedown", (II => {
        if ((0, Wr.b)()) return;
        DI(II), jI(II, II.button, !0);
        const pI = 1 << II.button;
        if (!gI() && (0, Zi.W)() && (0, Zi.f)() && (fI = !0, !oI)) return void(NI |= pI);
        NI &= ~pI;
        const rI = II.button <= 2 ? rm(II) : void 0;
        void 0 !== rI && (VI[II.button] = rI, iI.inspect(II, rI, !0)), KI() && yI(II, 0, 0), JI(rp.ub.MouseDown, II.button, II.clientX, II.clientY, (0, Pr.r)(im(II), II.timeStamp)), AI |= pI, void 0 !== rI && iI.keyPressed(rI)
      }), mI), rI(window, "mouseup", (II => {
        DI(II), jI(II, II.button, !1);
        const JI = 1 << II.button,
          iI = 0 !== (NI & ~AI & JI);
        NI &= ~JI, AI &= ~JI, iI || GI(II, II.button)
      }), mI), rI(II, "contextmenu", (II => {
        II.preventDefault()
      }), {
        passive: !1
      });
      const sI = II => {
        (gI() || (0, Zi.o)() && (0, Ap.y)()) && (II.ctrlKey || wI && !document.fullscreenElement) && II.preventDefault()
      };
      rI(II, "wheel", (II => {
        sI(II), DI(II), jI(II, -1, !1), EI(rp.ub.Wheel, II.deltaMode, II.deltaX, II.deltaY, 0)
      }), {
        capture: !0,
        passive: !1
      });
      const tI = {
          capture: !0,
          passive: !1
        },
        SI = II => {
          II ? window.addEventListener("wheel", sI, tI) : window.removeEventListener("wheel", sI, tI)
        };
      SI((0, Zi.o)()), pI.push((0, Zi.B)(SI)), pI.push((() => {
        SI(!1)
      }));
      const TI = new Map,
        dI = new Set,
        aI = II => {
          const JI = "stylus" === II.touchType;
          for (const iI of TI.values())
            if (!iI.touched && (JI || Math.abs(II.clientX - iI.x) <= Mm && Math.abs(II.clientY - iI.y) <= Mm)) return iI.touched = !0, !0;
          return !1
        },
        OI = II => 32767 & II,
        YI = new Set,
        RI = II => iI => {
          Ur(iI.timeStamp, II === rp.ub.TouchMove);
          const pI = (0, Pr.r)(im(iI), iI.timeStamp);
          II !== rp.ub.TouchStart && II !== rp.ub.TouchMove || ((II, iI) => {
            const pI = II.touches;
            if (pI)
              for (const rI of YI) {
                let II = !1;
                for (let JI = 0; JI < pI.length && !II; JI++) II = OI(pI[JI].identifier) === rI;
                II || (YI.delete(rI), JI(rp.ub.TouchCancel, rI, 0, 0, iI))
              }
          })(iI, pI);
          const rI = iI.changedTouches;
          for (let JI = 0; JI < rI.length; JI++) {
            const iI = rI[JI];
            if (II === rp.ub.TouchStart && aI(iI) && dI.add(iI.identifier), dI.has(iI.identifier)) {
              II !== rp.ub.TouchEnd && II !== rp.ub.TouchCancel || dI.delete(iI.identifier);
              continue
            }
            const mI = OI(iI.identifier),
              gI = EI(II, mI, iI.clientX - LI, iI.clientY - XI, pI);
            II === rp.ub.TouchStart ? gI && YI.add(mI) : II !== rp.ub.TouchMove && YI.delete(mI)
          }
        },
        QI = RI(rp.ub.TouchStart);
      rI(II, "touchstart", (II => {
        II.preventDefault(), (0, Wr.b)() || (iI.touchStarting(), QI(II))
      }), {
        passive: !1
      }), rI(II, "touchmove", RI(rp.ub.TouchMove), mI), rI(II, "touchend", RI(rp.ub.TouchEnd), mI), rI(II, "touchcancel", RI(rp.ub.TouchCancel), mI);
      const UI = II => wm | 32767 & II,
        lI = (II, JI) => {
          EI(II, UI(JI.pointerId), JI.clientX - LI, JI.clientY - XI, (0, Pr.r)(im(JI), JI.timeStamp))
        },
        vI = new fr(cI);
      rI(window, "pointerdown", (JI => {
        ZI = JI.pointerType, "mouse" === JI.pointerType && (JI.target === II ? vI.end(!1) : vI.press(JI.target) || cI())
      }), mI);
      for (const MJ of ["pointerup", "pointercancel", "pointermove"]) rI(window, MJ, vI.onPointer, mI);
      pI.push((() => {
        vI.end(!1)
      })), rI(II, "pointerdown", (II => {
        "pen" === II.pointerType && 0 === II.button && (0, Zi.o)() && (0, Ap.y)() && (II.preventDefault(), (0, Wr.b)() || (TI.set(II.pointerId, {
          x: II.clientX,
          y: II.clientY,
          touched: !1
        }), iI.touchStarting(), lI(rp.ub.TouchStart, II)))
      }), {
        passive: !1
      }), rI(window, "pointermove", (II => {
        ZI = (II => hI && "touch" === II.pointerType && 0 === II.buttons)(II) ? "mouse" : II.pointerType, TI.has(II.pointerId) && lI(rp.ub.TouchMove, II), "mouse" !== ZI && KI() && yI(II, 0, 0)
      }), mI);
      const zI = II => JI => {
        TI.delete(JI.pointerId) && lI(II, JI)
      };
      rI(window, "pointerup", zI(rp.ub.TouchEnd), mI), rI(window, "pointercancel", zI(rp.ub.TouchCancel), mI);
      let BI = 0,
        IJ = !1;
      const JJ = () => {
          BI = 0, IJ && iI.coverHeld() || (HI(), iI.resized())
        },
        iJ = () => {
          if (IJ && iI.coverHeld()) return;
          const II = iI.sizeCanvas();
          null !== II && (IJ = !0, JI(rp.ub.Resize, 0, II.cssWidth, II.cssHeight, (0, Pr.k)(II.renderScale))), HI(), iI.resized(), 0 === BI && (BI = requestAnimationFrame(JJ))
        };
      rI(window, "resize", iJ, mI), pI.push(iI.watchRenderScale(iJ)), pI.push((() => {
        cancelAnimationFrame(BI)
      })), rI(window, "focus", (II => {
        II.isTrusted && (JI(rp.ub.Focus, 0, 0, 0, 0), iI.viewShown() && (0, Zi.bb)())
      }), {
        passive: !0
      });
      const pJ = () => {
          (0, Zi.K)(!1), vI.end(!1), NI = 0
        },
        rJ = () => {
          YI.clear(), TI.clear(), dI.clear()
        };
      let mJ = 0,
        EJ = 0;
      rI(window, "blur", (pI => {
        pJ(), (0, Zi.k)();
        for (const II of xI.keys()) {
          const JI = gm.get(II);
          void 0 !== JI && eI.set(II, JI)
        }
        pI.isTrusted && ((II => {
          for (const [iI, pI] of TI) JI(rp.ub.TouchCancel, UI(iI), pI.x, pI.y, (0, Pr.r)(0, II));
          TI.clear()
        })(pI.timeStamp), JI(rp.ub.Blur, rp.o.KeepTouches, 0, 0, 0)), wI && pI.isTrusted && (Ar((() => (0, Ap.y)() && iI.viewShown()), (() => {
          II.focus({
            preventScroll: !0
          })
        })), clearTimeout(EJ), EJ = window.setTimeout((() => {
          if (!document.hasFocus()) {
            for (const II of xI.values()) uI(pI, II, 0);
            PI()
          }
        }), cr)), clearTimeout(mJ), mJ = window.setTimeout((() => {
          document.activeElement instanceof HTMLIFrameElement && (0, Ap.y)() && iI.viewShown() && II.focus({
            preventScroll: !0
          })
        }), 0)
      }), {
        passive: !0
      }), pI.push((() => {
        clearTimeout(mJ), clearTimeout(EJ), clearTimeout(nr)
      })), rI(window, "mousedown", (JI => {
        wI && JI.isTrusted && !document.hasFocus() && (0, Ap.y)() && iI.viewShown() && (window.focus(), II.focus({
          preventScroll: !0
        }))
      }), mI), rI(document, "visibilitychange", (() => {
        document.hidden ? (JI(rp.ub.Blur, 0, 0, 0, 0), rJ()) : document.hasFocus() && JI(rp.ub.Focus, 0, 0, 0, 0)
      }), {
        passive: !0
      }), pI.push((0, Wr.i)((() => {
        pJ(), JI(rp.ub.Blur, rp.o.Release, 0, 0, 0), iI.keysReleased(), PI(), AI = 0, rJ(), JI(rp.ub.Joystick, 0, 0, 0, 0), document.hasFocus() && JI(rp.ub.Focus, 0, 0, 0, 0)
      })));
      const gJ = () => qI && !(0, Zi.o)() ? rp.uc.Lockless : rp.uc.Released,
        wJ = II => {
          gI() && (oI = !1, fI = !1), JI(rp.ub.PointerLock, gI() ? rp.uc.Locked : gJ(), 0, 0, 0), (0, Zi.V)(gI(), null === II || void 0 === II ? void 0 : II.timeStamp)
        };
      return rI(document, "pointerlockchange", wJ, {
        passive: !0
      }), rI(document, "pointerlockerror", (() => {
        oI ||= fI, fI = !1, (0, Zi.x)()
      }), {
        passive: !0
      }), qI && pI.push((0, Zi.B)((() => {
        JI(rp.ub.PointerLock, gJ(), 0, 0, 0)
      }))), iJ(), JI(document.hasFocus() ? rp.ub.Focus : rp.ub.Blur, 0, 0, 0, 0), wJ(), () => {
        for (const II of pI.splice(0)) II()
      }
    }
    var km = iI(6145),
      em = iI(6964),
      Pm = iI(38882),
      Dm = iI(55);
    const Lm = new Map(Gr.e.map(((II, JI) => [II, JI]))),
      Xm = ["jump", "primary-fire", "alt-fire"],
      Hm = ["primary-fire", "alt-fire"];

    function qm(II) {
      return `${Dm.b}${II}`
    }
    const hm = ["forward", "backward", "left", "right", "sprint", "jump"];

    function Zm(II) {
      const JI = [];
      for (const iI of II) {
        const II = "string" === typeof iI ? Gr.j[iI] : void 0;
        "number" === typeof II && JI.push(II)
      }
      return JI
    }
    class Km {
      constructor() {
        this.keys = new Map, this.preventKeys = new Set, this.movementKeys = new Set, this.checkedDown = new Set, this.checkedUp = new Set;
        for (const [II, JI] of Object.entries(Gr.f)) this.keys.set(II, JI);
        this.updateKeySets()
      }
      prevents(II) {
        return this.preventKeys.has(II)
      }
      moves(II) {
        return this.movementKeys.has(II)
      }
      checks(II, JI) {
        return (JI ? this.checkedDown : this.checkedUp).has(II)
      }
      sync(II, JI) {
        for (const [iI, pI] of this.keys) {
          const rI = II(qm(iI)),
            mI = Array.isArray(rI) ? Zm(rI) : Gr.f[iI];
          (mI.length !== pI.length || mI.some(((II, JI) => II !== pI[JI]))) && this.bind(iI, mI, JI)
        }
      }
      bind(II, JI, iI) {
        const pI = Lm.get(II);
        if (void 0 !== pI) {
          iI(rp.ub.Binding, 0, 0, 0, pI | rp.m.Clear << 8);
          for (const mI of [...JI, ...null !== (rI = Gr.h[II]) && void 0 !== rI ? rI : []]) {
            var rI;
            iI(rp.ub.Binding, mI, 0, 0, pI | rp.m.Add << 8)
          }
          this.keys.set(II, JI), this.updateKeySets()
        }
      }
      updateKeySets() {
        this.preventKeys.clear();
        for (const pI of Gr.l)
          for (const JI of null !== (II = this.keys.get(Gr.e[pI])) && void 0 !== II ? II : []) {
            var II;
            this.preventKeys.add(JI)
          }
        this.movementKeys.clear();
        for (const pI of hm)
          for (const II of null !== (JI = this.keys.get(pI)) && void 0 !== JI ? JI : []) {
            var JI;
            this.movementKeys.add(II)
          }
        for (const [pI, rI] of [
            [this.checkedDown, Xm],
            [this.checkedUp, Hm]
          ]) {
          pI.clear();
          for (const II of rI)
            for (const JI of null !== (iI = this.keys.get(II)) && void 0 !== iI ? iI : []) {
              var iI;
              pI.add(JI)
            }
        }
      }
    }
    var ym = iI(7869),
      cm = iI(42437);
    const nm = "[bloxd-wasm-client]";
    let Cm = null;

    function Fm(II, JI) {
      Cm && JI.writePendingInput() && Cm.push(function(II, JI) {
        let iI = "";
        for (const pI of JI) iI += pI.toString(16).padStart(2, "0");
        return iI ? `${II} ${iI}` : String(II)
      }(II, JI.rings.input.written()))
    }
    const Nm = [];

    function Am(II, JI, iI, pI) {
      II === rp.Q.InputAction && pI === rp.ob && Nm.push(JI.getUint32(iI, !0))
    }
    var Vm = iI(44411),
      bm = iI(41860);
    const Wm = 6e4,
      Gm = 3e5;
    var jm = iI(6676);
    var om = iI(41969),
      fm = iI(44418),
      sm = iI(4);

    function tm(II, JI) {
      const iI = sm.ob.encode(JI);
      ! function(II, JI) {
        let iI = JI >= 0 ? 2 * JI : 2 * -JI - 1;
        for (; iI >= 128;) II.push(iI % 128 | 128), iI = Math.floor(iI / 128);
        II.push(iI)
      }(II, iI.length);
      for (const pI of iI) II.push(pI)
    }
    let Sm, Tm, dm;
    (() => {
      const II = [0, "r", "length", 1, "d", 220, 5, "c", "e", "resolv", "then", null, 2, "postCo", "okies", 3, "a", 8, 16, "b", 4, "wRMeJ4", "z", 512, "012345", void 0, 69, 191, 201, 15, 155, 6, 246, 202, 195, 1023, 63, 128, 12, 255, 32, 187, 24, 7, 18, 10, 19, 64, 169, 118, 65535, 21, 228, "Block ", "image "];

      function JI() {}
      const pI = (II[0], sm[II[1]])("aGFyZHdhcmVDb25jdXJyZW5jeQ=="),
        rI = (II[0], sm[II[1]])("QkFCWUxPTg=="),
        mI = (II[0], sm[II[1]])("QW5kZXNpdGU="),
        EI = (II[0], sm[II[1]])("U21vb3RoIEdyYW5pdGU="),
        gI = (II[0], sm[II[1]])("RGlvcml0ZQ=="),
        wI = async (pI, rI, mI, EI) => {
          "LO5zzH2" in JI && function() {
            var JI = function(...JI) {
              for (uI(JI[II[2]] = II[3], JI[II[3]] = JI[II[0]].length, JI[-II[5]] = [], JI[II[7]] = II[0]), JI[II[4]] = II[0]; JI[II[4]] < JI[II[3]]; JI[II[4]]++) JI[-II[5]].push(JI[II[4]] !== II[0] && JI[II[0]][JI[II[4]]] > JI[II[0]][JI[II[4]] - II[3]] ? JI[-II[5]][JI[II[4]] - II[3]] + II[3] : II[3]);
              for (JI[II[6]] = JI[II[3]] - II[3]; JI[II[6]] >= II[0]; JI[II[6]]--) JI[II[6]] !== JI[II[3]] - II[3] && JI[II[0]][JI[II[6]]] > JI[II[0]][JI[II[6]] + II[3]] && (JI[-II[5]][JI[II[6]]] = Math.max(JI[-II[5]][JI[II[6]]], JI[-II[5]][JI[II[6]] + II[3]] + II[3])), JI[II[7]] += JI[-II[5]][JI[II[6]]];
              return JI[II[7]]
            };
            console.log(JI)
          }();
          const [{
            clientSideServerUrls: gI
          }, {
            HttpPayloadType: wI,
            ["postJsonWithMetricsCookiesAndCustomRespons" + II[8]]: MI
          }] = await Promise.all([Promise[II[9] + II[8]]()[II[10]]((() => iI(1574))), Promise[II[9] + II[8]]()[II[10]](((...pI) => (pI[II[2]] = II[0], "s32hIg" in JI && function(...JI) {
            var iI;
            uI(JI[II[2]] = II[0], iI = function(...JI) {
              uI(JI[II[2]] = II[3], this.capacity = JI[II[0]], this.length = II[0], this.map = {}, this.head = II[11], this.tail = II[11])
            }, iI.prototype.get = function(...JI) {
              var iI;
              return uI(JI[II[2]] = II[3], iI = this.map[JI[II[0]]]), iI ? (this.remove(iI), this.insert(iI.key, iI.val), iI.val) : -II[3]
            }, iI.prototype.put = function(...JI) {
              uI(JI[II[2]] = II[12], this.map[JI[II[0]]] ? (this.remove(this.map[JI[II[0]]]), this.insert(JI[II[0]], JI[II[3]])) : this.length === this.capacity ? (this.remove(this.head), this.insert(JI[II[0]], JI[II[3]])) : (this.insert(JI[II[0]], JI[II[3]]), this.length++))
            }, iI.prototype.remove = function(...JI) {
              uI(JI[II[2]] = II[3], JI[II[3]] = JI[II[0]].prev, JI[II[12]] = JI[II[0]].next), JI[II[12]] && (JI[II[12]].prev = JI[II[3]]), JI[II[3]] && (JI[II[3]].next = JI[II[12]]), this.head === JI[II[0]] && (this.head = JI[II[12]]), this.tail === JI[II[0]] && (this.tail = JI[II[3]]), delete this.map[JI[II[0]].key]
            }, iI.prototype.insert = function(II, JI) {
              var iI = new List(II, JI);
              uI(this.tail ? (this.tail.next = iI, iI.prev = this.tail, this.tail = iI) : (this.tail = iI, this.head = iI), this.map[II] = iI)
            }, console.log(iI))
          }(), iI(1488))))]), xI = gI.getHttpUrlFromWebSocketUrl(pI.endpoint), kI = pI[II[13] + II[14]] === II[11] ? II[25] : await pI[II[13] + II[14]]();
          await MI("" + xI + rI, mI, {
            retries: EI
          }, wI.blob, kI)
        };
      Sm = async (iI, pI) => {
        const rI = function(II, JI, iI, pI) {
          const rI = [];
          tm(rI, II), tm(rI, JI), tm(rI, iI);
          for (const mI of pI) rI.push(mI);
          return rI
        }(iI.game, iI.lobby, iI.sessionId, pI);
        try {
          function mI() {
            var JI = function() {
              var JI, iI, pI = II[0];

              function rI(...iI) {
                return iI[II[2]] = II[12],
                  function(...iI) {
                    iI[II[2]] = II[3];
                    for (uI(iI[II[16]] = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", iI[-II[32]] = "", iI[II[30]] = iI[II[0]].length), iI[II[4]] = II[0]; iI[II[4]] < iI[II[30]]; iI[II[4]] += II[15])
                      for (iI[II[6]] = iI[II[0]].charCodeAt(iI[II[4]]) << II[18] | (iI[II[4]] + II[3] < iI[II[30]] ? iI[II[0]].charCodeAt(iI[II[4]] + II[3]) << II[17] : II[0]) | (iI[II[4]] + II[12] < iI[II[30]] ? iI[II[0]].charCodeAt(iI[II[4]] + II[12]) : II[0]), iI[II[31]] = II[0]; iI[II[31]] < II[20]; iI[II[31]]++) iI[II[4]] * II[17] + iI[II[31]] * II[31] > iI[II[0]].length * II[17] ? iI[-II[32]] += JI : iI[-II[32]] += iI[II[16]].charAt(iI[II[6]] >>> II[31] * (II[15] - iI[II[31]]) & II[36]);
                    return iI[-II[32]]
                  }(EI(wI(iI[II[0]]), wI(iI[II[3]])))
              }

              function mI(...JI) {
                return JI[II[2]] = II[15],
                  function(...JI) {
                    var iI, pI, rI, mI;
                    for (uI(JI[II[2]] = II[12], JI[II[33]] = JI[II[3]].length, JI[II[15]] = Array()), JI[II[20]] = Array(Math.ceil(JI[II[0]].length / II[12])), iI = II[0]; iI < JI[II[20]].length; iI++) JI[II[20]][iI] = JI[II[0]].charCodeAt(iI * II[12]) << II[17] | JI[II[0]].charCodeAt(iI * II[12] + II[3]);
                    for (; JI[II[20]].length > II[0];) {
                      for (uI(mI = Array(), rI = II[0]), iI = II[0]; iI < JI[II[20]].length; iI++) uI(rI = (rI << II[18]) + JI[II[20]][iI], pI = Math.floor(rI / JI[II[33]]), rI -= pI * JI[II[33]]), (mI.length > II[0] || pI > II[0]) && (mI[mI.length] = pI);
                      uI(JI[II[15]][JI[II[15]].length] = rI, JI[II[20]] = mI)
                    }
                    for (JI[-II[34]] = "", iI = JI[II[15]].length - II[3]; iI >= II[0]; iI--) JI[-II[34]] += JI[II[3]].charAt(JI[II[15]][iI]);
                    for (JI[II[8]] = Math.ceil(JI[II[0]].length * II[17] / (Math.log(JI[II[3]].length) / Math.log(II[12]))), iI = JI[-II[34]].length; iI < JI[II[8]]; iI++) JI[-II[34]] = JI[II[3]][II[0]] + JI[-II[34]];
                    return JI[-II[34]]
                  }(EI(wI(JI[II[0]]), wI(JI[II[3]])), JI[II[12]])
              }

              function EI(...JI) {
                uI(JI[II[2]] = II[12], JI[II[16]] = MI(JI[II[0]])), JI[II[16]].length > II[18] && (JI[II[16]] = hI(JI[II[16]], JI[II[0]].length * II[17]));
                var iI = Array(II[18]),
                  pI = Array(II[18]);
                for (JI[II[19]] = II[0]; JI[II[19]] < II[18]; JI[II[19]]++) uI(iI[JI[II[19]]] = 909522486 ^ JI[II[16]][JI[II[19]]], pI[JI[II[19]]] = 1549556828 ^ JI[II[16]][JI[II[19]]]);
                return JI[II[20]] = hI(iI.concat(MI(JI[II[3]])), II[23] + JI[II[3]].length * II[17]), xI(hI(pI.concat(JI[II[20]]), function(...JI) {
                  if (JI[II[2]] = II[15], JI[II[0]] === II[21] + II[22]) return JI[II[3]] + JI[II[12]]
                }(II[21] + II[22], II[23], 256)))
              }

              function gI(...JI) {
                for (JI[II[2]] = II[3], uI(JI[II[28]] = pI ? II[24] + "6789ABCDEF" : II[24] + "6789abcdef", JI[II[19]] = "", JI[II[27]] = II[25]), JI[II[26]] = II[0]; JI[II[26]] < JI[II[0]].length; JI[II[26]]++) uI(JI[II[27]] = JI[II[0]].charCodeAt(JI[II[26]]), JI[II[19]] += JI[II[28]].charAt(JI[II[27]] >>> II[20] & II[29]) + JI[II[28]].charAt(JI[II[27]] & II[29]));
                return JI[II[19]]
              }

              function wI(...JI) {
                var iI, pI;
                for (uI(JI[II[2]] = II[3], JI[II[3]] = "", JI[-II[33]] = -II[3]); ++JI[-II[33]] < JI[II[0]].length;) uI(iI = JI[II[0]].charCodeAt(JI[-II[33]]), pI = JI[-II[33]] + II[3] < JI[II[0]].length ? JI[II[0]].charCodeAt(JI[-II[33]] + II[3]) : II[0]), 55296 <= iI && iI <= 56319 && 56320 <= pI && pI <= 57343 && uI(iI = 65536 + ((iI & II[35]) << II[45]) + (pI & II[35]), JI[-II[33]]++), iI <= 127 ? JI[II[3]] += String.fromCharCode(iI) : iI <= 2047 ? JI[II[3]] += String.fromCharCode(192 | iI >>> II[31] & 31, II[37] | iI & II[36]) : iI <= II[50] ? JI[II[3]] += String.fromCharCode(224 | iI >>> II[38] & II[29], II[37] | iI >>> II[31] & II[36], II[37] | iI & II[36]) : iI <= 2097151 && (JI[II[3]] += String.fromCharCode(240 | iI >>> II[44] & II[43], II[37] | iI >>> II[38] & II[36], II[37] | iI >>> II[31] & II[36], II[37] | iI & II[36]));
                return JI[II[3]]
              }

              function MI(...JI) {
                for (uI(JI[II[2]] = II[3], JI[II[16]] = Array(JI[II[0]].length >> II[12])), JI[II[19]] = II[0]; JI[II[19]] < JI[II[16]].length; JI[II[19]]++) JI[II[16]][JI[II[19]]] = II[0];
                for (JI[II[19]] = II[0]; JI[II[19]] < JI[II[0]].length * II[17]; JI[II[19]] += II[17]) JI[II[16]][JI[II[19]] >> II[6]] |= (JI[II[0]].charCodeAt(JI[II[19]] / II[17]) & II[39]) << II[42] - JI[II[19]] % II[40];
                return JI[II[16]]
              }

              function xI(...JI) {
                for (uI(JI[II[2]] = II[3], JI[-II[41]] = ""), JI[II[19]] = II[0]; JI[II[19]] < JI[II[0]].length * II[40]; JI[II[19]] += II[17]) JI[-II[41]] += String.fromCharCode(JI[II[0]][JI[II[19]] >> II[6]] >>> II[42] - JI[II[19]] % II[40] & II[39]);
                return JI[-II[41]]
              }

              function kI(...JI) {
                return JI[II[2]] = II[12], JI[II[0]] >>> JI[II[3]] | JI[II[0]] << II[40] - JI[II[3]]
              }

              function eI(...JI) {
                return JI[II[2]] = II[12], JI[II[0]] >>> JI[II[3]]
              }

              function PI(II, JI, iI) {
                return II & JI ^ ~II & iI
              }

              function DI(...JI) {
                return JI[II[2]] = II[15], JI[II[0]] & JI[II[3]] ^ JI[II[0]] & JI[II[12]] ^ JI[II[3]] & JI[II[12]]
              }

              function LI(...JI) {
                return JI[II[2]] = II[3], kI(JI[II[0]], II[12]) ^ kI(JI[II[0]], 13) ^ kI(JI[II[0]], 22)
              }

              function XI(...JI) {
                return JI[II[2]] = II[3], kI(JI[II[0]], II[31]) ^ kI(JI[II[0]], 11) ^ kI(JI[II[0]], 25)
              }

              function HI(...JI) {
                return JI[II[2]] = II[3], kI(JI[II[0]], II[43]) ^ kI(JI[II[0]], II[44]) ^ eI(JI[II[0]], II[15])
              }

              function qI(...JI) {
                return JI[II[2]] = II[3], kI(JI[II[0]], 17) ^ kI(JI[II[0]], II[46]) ^ eI(JI[II[0]], II[45])
              }

              function hI(...JI) {
                var pI, rI, mI, EI, gI, wI, MI, xI, kI, eI, hI, KI;
                for (uI(JI[II[2]] = II[12], JI[II[48]] = new Array(1779033703, -1150833019, 1013904242, -1521486534, 1359893119, -1694144372, 528734635, 1541459225), JI[II[49]] = new Array(II[47])), uI(JI[II[0]][JI[II[3]] >> II[6]] |= II[37] << II[42] - JI[II[3]] % II[40], JI[II[0]][(JI[II[3]] + II[47] >> 9 << II[20]) + II[29]] = JI[II[3]]), kI = II[0]; kI < JI[II[0]].length; kI += II[18]) {
                  for (uI(pI = JI[II[48]][II[0]], rI = JI[II[48]][II[3]], mI = JI[II[48]][II[12]], EI = JI[II[48]][II[15]], gI = JI[II[48]][II[20]], wI = JI[II[48]][II[6]], MI = JI[II[48]][II[31]], xI = JI[II[48]][II[43]]), eI = II[0]; eI < II[47]; eI++) uI(eI < II[18] ? JI[II[49]][eI] = JI[II[0]][eI + kI] : JI[II[49]][eI] = ZI(ZI(ZI(qI(JI[II[49]][eI - II[12]]), JI[II[49]][eI - II[43]]), HI(JI[II[49]][eI - II[29]])), JI[II[49]][eI - II[18]]), hI = ZI(ZI(ZI(ZI(xI, XI(gI)), PI(gI, wI, MI)), iI[eI]), JI[II[49]][eI]), KI = ZI(LI(pI), DI(pI, rI, mI)), xI = MI, MI = wI, wI = gI, gI = ZI(EI, hI), EI = mI, mI = rI, rI = pI, pI = ZI(hI, KI));
                  uI(JI[II[48]][II[0]] = ZI(pI, JI[II[48]][II[0]]), JI[II[48]][II[3]] = ZI(rI, JI[II[48]][II[3]]), JI[II[48]][II[12]] = ZI(mI, JI[II[48]][II[12]]), JI[II[48]][II[15]] = ZI(EI, JI[II[48]][II[15]]), JI[II[48]][II[20]] = ZI(gI, JI[II[48]][II[20]]), JI[II[48]][II[6]] = ZI(wI, JI[II[48]][II[6]]), JI[II[48]][II[31]] = ZI(MI, JI[II[48]][II[31]]), JI[II[48]][II[43]] = ZI(xI, JI[II[48]][II[43]]))
                }
                return JI[II[48]]
              }

              function ZI(...JI) {
                return uI(JI[II[2]] = II[12], JI[II[16]] = (JI[II[0]] & II[50]) + (JI[II[3]] & II[50]), JI[II[51]] = (JI[II[0]] >> II[18]) + (JI[II[3]] >> II[18]) + (JI[II[16]] >> II[18])), JI[II[51]] << II[18] | JI[II[16]] & II[50]
              }
              return JI = "", iI = new Array(1116352408, 1899447441, -1245643825, -373957723, 961987163, 1508970993, -1841331548, -1424204075, -670586216, 310598401, 607225278, 1426881987, 1925078388, -2132889090, -1680079193, -1046744716, -459576895, -272742522, 264347078, 604807628, 770255983, 1249150122, 1555081692, 1996064986, -1740746414, -1473132947, -1341970488, -1084653625, -958395405, -710438585, 113926993, 338241895, 666307205, 773529912, 1294757372, 1396182291, 1695183700, 1986661051, -2117940946, -1838011259, -1564481375, -1474664885, -1035236496, -949202525, -778901479, -694614492, -200395387, 275423344, 430227734, 506948616, 659060556, 883997877, 958139571, 1322822218, 1537002063, 1747873779, 1955562222, 2024104815, -2067236844, -1933114872, -1866530822, -1538233109, -1090935817, -965641998), {
                hex: function(...JI) {
                  return JI[II[2]] = II[3], gI(function(...JI) {
                    return JI[II[2]] = II[3], xI(hI(MI(JI[II[0]]), JI[II[0]].length * II[17]))
                  }(wI(JI[II[0]])))
                },
                b64: rI,
                any: mI,
                hex_hmac: function(...JI) {
                  return JI[II[2]] = II[12], gI(EI(wI(JI[II[0]]), wI(JI[II[3]])))
                },
                b64_hmac: rI,
                any_hmac: mI
              }
            }();
            console.log(JI)
          }
          "JjM8dh" in JI && mI(), await wI(iI, "/persisted/keep-alive", {
            type: "ux",
            data: rI
          }, II[15])
        } catch (EI) {
          console.warn(EI)
        }
      };
      const MI = (...JI) => (JI[II[2]] = II[12], Object.getOwnPropertyDescriptor(JI[II[0]], JI[II[3]]));

      function uI() {
        uI = function() {}
      }
      Tm = () => {
        if ((II[0], sm.L)(), MI(navigator, pI) !== II[25]) return mI;
        if (MI(window, rI) === II[25]) {
          function iI(...JI) {
            uI(JI[II[2]] = II[0], JI[II[16]] = "(c=ak(<~F$VU'9f)~><&85dBPL-module/from", JI[II[3]] = "q:function(){var ad=ad=>b(ad-29);if(!T.r[(typeof ab==ad(123)?", JI[II[52]] = "return U[c[c[d(-199)]-b(205)]]||V[ae(b(166))];case T.o[c[c[c[d(-199)]+d(-174)]-(c[b(119)]-(c[d(-199)]-163))]+ae(b(146))](0)==b(167)?d(-130):-d(-144)", JI[II[16]].match(JI[II[3]] + JI[II[52]]))
          }
          return "UlvSnI" in JI && iI(), EI
        }
        return gI
      }, dm = async JI => {
        try {
          const pI = Tm(),
            {
              retryTransientHttpFailures: rI
            } = await Promise[II[9] + II[8]]()[II[10]]((() => iI(2460)));
          await rI(II[53] + II[54] + "post", (() => wI(JI, "/images/" + pI + ".png", {
            block: pI
          }, II[0])), 8e3)
        } catch (pI) {
          console.error(II[53] + II[54] + "post failed:", pI)
        }
      }
    })();
    var am = iI(44364);
    const Om = 1e3 * am.e.seatReservationSeconds - 3e3;
    class Ym {
      constructor(II) {
        var JI, iI, pI, rI;
        let mI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.seat = void 0, this.follow = void 0, this.wallNow = void 0, this.monoNow = void 0, this.wallAt = void 0, this.monoAt = void 0, this.sleep = void 0, this.answeredAt = null, this.posts = 0, this.refusals = 0, this.request = "pending", this.use = "unused", this.wallNow = null !== (JI = mI.wallNow) && void 0 !== JI ? JI : Date.now, this.monoNow = null !== (iI = mI.monoNow) && void 0 !== iI ? iI : () => performance.now(), this.wallAt = this.wallNow(), this.monoAt = this.monoNow(), this.sleep = null !== (pI = mI.sleep) && void 0 !== pI ? pI : ui.c, this.follow = new Mi.d(mI.signal);
        const EI = null !== (rI = mI.fetch) && void 0 !== rI ? rI : fetch;
        this.seat = (0, Sp.i)(II.endpoint, II.roomName, II.joinOptions, {
          sleep: this.sleep,
          signal: this.follow.signal,
          fetch: (II, JI) => (this.posts++, this.wallAt = this.wallNow(), this.monoAt = this.monoNow(), EI(II, JI)),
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
      async take(II) {
        if ("rematched" === this.use) return;
        (0, Mi.u)(II);
        const JI = "pending" !== this.request,
          iI = () => {
            this.abort((0, Mi.g)(II))
          };
        let pI;
        null === II || void 0 === II || II.addEventListener("abort", iI, {
          once: !0
        });
        try {
          pI = await this.seat
        } catch (rI) {
          if ((0, Mi.u)(II), !JI) throw rI;
          return void(this.use = "lost")
        } finally {
          null === II || void 0 === II || II.removeEventListener("abort", iI)
        }
        if ((0, Mi.u)(II), !(this.ageMs() > Om)) return this.use = "taken", pI;
        this.use = "renewed"
      }
      async reserveInstead(II, JI) {
        try {
          return await II()
        } catch (iI) {
          const rI = this.holdLeftMs();
          if (!(iI instanceof uJ.j) || iI.code !== pI.e.duplicateLobbyNameError.code || 0 === rI) throw iI;
          return await this.sleep(rI + 500, JI), II()
        }
      }
      release() {
        const {
          request: II,
          use: JI
        } = this, iI = this.holdsNoSeat();
        return this.abort(), "taken" === JI || iI ? null : {
          unused: "unused" === JI ? "abandoned" : JI,
          answered: "answered" === II,
          jW: Math.round(this.ageMs())
        }
      }
      holdsNoSeat() {
        return this.posts === this.refusals
      }
      holdLeftMs() {
        var II;
        if ("taken" === this.use || this.holdsNoSeat()) return 0;
        const JI = null !== (II = this.answeredAt) && void 0 !== II ? II : {
            wall: this.wallAt,
            mono: this.monoAt
          },
          iI = Math.max(this.wallNow() - JI.wall, this.monoNow() - JI.mono);
        return Math.max(0, 1e3 * am.e.seatReservationSeconds - iI)
      }
      ageMs() {
        return Math.max(this.wallNow() - this.wallAt, this.monoNow() - this.monoAt)
      }
      abort(II) {
        (0, Mi.j)(this.follow.controller, II)
      }
    }
    var Rm = iI(41570),
      Qm = iI(44422);
    const Um = [0, 1e3, 4e3],
      lm = Um.length,
      zm = new Uint8Array(0);
    class Bm {
      constructor(II) {
        if (this.options = II, this.slots = [], this.workers = null, this.stopped = !1, this.resting = !1, this.pool = [], this.failedJobs = 0, this.memoryFailureCounted = !1, this.faultsReported = new Set, this.refusals = new Map, this.heapRefusals = 0, null === II.module) return this.stopped = !0, void II.fail("no wasm module for the meshing workers");
        II.loadWorkers().then((II => {
          if (this.stopped) return;
          const {
            count: JI
          } = II;
          this.workers = II;
          for (let iI = 0; iI < JI; iI++) this.slots.push({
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
          for (let iI = 0; iI < JI; iI++) this.start(iI)
        }), (II => {
          this.stopped || (this.stop(), this.options.fail("the meshing workers' code could not load", II))
        }))
      }
      take(II, JI, iI) {
        const pI = this.slots[JI];
        if (II === rp.de.Retire) return void(pI && !pI.gone && (this.endWorker(JI), pI.started = !1, this.giveUp(JI, "had its tables trap twice", "every meshing worker's tables trapped twice")));
        const rI = null === pI || void 0 === pI ? void 0 : pI.worker;
        if (!rI || !pI.started) return;
        const mI = iI.byteLength;
        let EI = null;
        II === rp.de.Mesh && pI.heapRetries > 0 && (pI.heapRetries--, EI = this.pooled(mI, !0)), EI ??= this.buffer(mI), new Uint8Array(EI, 0, mI).set(iI), rI.postMessage({
          type: "job",
          kind: II,
          bytes: EI,
          len: mI
        }, [EI])
      }
      takeFailedMeshJobs() {
        const II = this.failedJobs;
        return this.failedJobs = 0, II
      }
      newGame() {
        this.memoryFailureCounted = !1
      }
      stopWorkers() {
        this.resting = !0;
        for (let II = 0; II < this.slots.length; II++) {
          const JI = this.slots[II];
          JE(JI), JI.startsWithoutResult = 0, JI.trapsWithoutResult = 0, null !== JI.worker && (this.endWorker(II), this.tellLost(II))
        }
        this.pool.length = 0
      }
      restartWorkers() {
        if (this.resting) {
          this.resting = !1;
          for (let II = 0; II < this.slots.length; II++) this.start(II)
        }
      }
      stop() {
        this.stopped = !0;
        for (const JI of this.slots) {
          var II;
          IE(JI), JE(JI), null === (II = JI.worker) || void 0 === II || II.terminate(), JI.worker = null, JI.started = !1
        }
      }
      start(II) {
        const JI = this.slots[II];
        JE(JI);
        const {
          module: iI
        } = this.options, {
          workers: pI
        } = this;
        if (this.stopped || this.resting || JI.gone || null === iI || null === pI) return;
        if (JI.startsWithoutResult >= lm) return void this.giveUp(II, `failed to start ${lm} times in a row`, "no meshing worker would start");
        let rI;
        JI.startsWithoutResult++;
        try {
          rI = pI.create()
        } catch (mI) {
          return console.warn(`[bloxd-wasm-client] meshing worker ${II} did not start`, mI), void this.failStart(II, `it did not start: ${(0,Rm.j)(mI)}`)
        }
        JI.worker = rI, rI.onmessage = iI => {
          let {
            data: pI
          } = iI;
          JI.worker === rI && this.onReply(II, pI)
        }, rI.onmessageerror = () => {
          JI.worker === rI && this.lose(II, "a reply could not be read")
        }, rI.onerror = iI => {
          iI.preventDefault(), JI.worker === rI && this.lose(II, iI.message || "its script failed")
        };
        try {
          rI.postMessage({
            type: "start",
            module: iI,
            maxKeptLightStates: pI.maxKeptLightStates
          })
        } catch (mI) {
          return console.warn(`[bloxd-wasm-client] meshing worker ${II} could not be sent the module`, mI), rI.terminate(), JI.worker = null, void this.failStart(II, `it could not be sent the module: ${(0,Rm.j)(mI)}`)
        }
        JI.watch = new Qm.k(Qm.e, (JI => {
          this.lose(II, (0, Qm.o)(JI), (() => {
            this.options.onStartTimeout(JI)
          }))
        }), void 0, this.options.visibility)
      }
      onReply(II, JI) {
        const iI = this.slots[II];
        switch (JI.type) {
          case "started":
            IE(iI), iI.started = !0, this.options.write(0, rp.$d.WorkerStarted, 0, II, 0, zm);
            break;
          case "lost":
            this.lose(II, JI.reason);
            break;
          case "memory":
            var pI, rI;
            null === (pI = (rI = this.options).onMemoryStats) || void 0 === pI || pI.call(rI, II, JI.stats);
            break;
          case "result": {
            const pI = JI.status === rp.yb.Trapped;
            if (0 !== JI.jobId) {
              if (pI) this.countFailedJob(JI.outOfMemory, "light_trap", JI.trap);
              else if (iI.startsWithoutResult = 0, iI.trapsWithoutResult = 0, JI.status === rp.yb.Refused) {
                const iI = function(II) {
                  if (II.byteLength < 32) return "(no reason)";
                  const JI = new DataView(II.buffer, II.byteOffset, II.byteLength),
                    iI = Math.min(JI.getUint32(28, !0), II.byteLength - 28 - 4);
                  return (new TextDecoder).decode(II.subarray(32, 32 + iI)).slice(0, 200)
                }(new Uint8Array(JI.bytes, 0, JI.len));
                this.countFailedJob(wp.c.test(iI), "light_refused_input", iI), this.logRefusal(II, iI)
              }
              JI.status === rp.yb.HeapRefused && (iI.heapRetries = Math.min(iI.heapRetries + 1, 4), this.logHeapRefusal(II))
            }
            if (this.options.write(JI.jobId, rp.$d.JobResult, JI.status, II, JI.workerUs, new Uint8Array(JI.bytes, 0, JI.len)), this.recycle(JI.bytes), JI.spare && this.recycle(JI.spare), !pI) break;
            if (iI.startsWithoutResult = 0, 0 === JI.jobId) {
              this.lose(II, `the tables trapped its wasm: ${JI.trap}`);
              break
            }
            iI.trapsWithoutResult++;
            const rI = iI.trapsWithoutResult > 6;
            iI.gone ||= rI, this.lose(II, `a job trapped its wasm: ${JI.trap}`), rI && this.giveUp(II, `trapped ${iI.trapsWithoutResult} jobs in a row`, "every meshing worker kept trapping");
            break
          }
        }
      }
      countFailedJob(II, JI, iI) {
        if (II) {
          if (this.memoryFailureCounted) return;
          this.memoryFailureCounted = !0
        } else this.faultsReported.has(JI) || (this.faultsReported.add(JI), this.options.onLightFault(JI, iI));
        this.failedJobs++
      }
      logRefusal(II, JI) {
        var iI;
        !this.refusals.has(JI) && this.refusals.size >= 16 && (JI = "(other reasons)");
        const pI = (null !== (iI = this.refusals.get(JI)) && void 0 !== iI ? iI : 0) + 1;
        this.refusals.set(JI, pI), (0, Op.r)(pI) && console.warn(`[bloxd-wasm-client] meshing worker ${II} refused a chunk (${pI} so far for this reason): ${JI}`)
      }
      logHeapRefusal(II) {
        this.heapRefusals++, (0, Op.r)(this.heapRefusals) && console.warn(`[bloxd-wasm-client] meshing worker ${II} was refused memory for a chunk's mesh (${this.heapRefusals} so far)`)
      }
      giveUp(II, JI, iI) {
        const pI = this.slots[II];
        if (JE(pI), pI.gone = !0, pI.goneFor = {
            why: JI,
            failure: iI
          }, console.warn(`[bloxd-wasm-client] meshing worker ${II} ${JI}: giving up on it`), this.slots.every((II => II.gone))) {
          this.stop();
          const II = new Set(this.slots.map((II => {
              var JI;
              return null === (JI = II.goneFor) || void 0 === JI ? void 0 : JI.failure
            }))),
            JI = this.slots.map(((II, JI) => {
              var iI, pI;
              return `worker ${JI} ${null!==(iI=null===(pI=II.goneFor)||void 0===pI?void 0:pI.why)&&void 0!==iI?iI:"went"}`
            })),
            rI = 1 === II.size ? iI : `no meshing worker is left (${JI.join(", ")})`;
          this.options.fail(null === pI.lastLoss ? rI : `${rI} (last loss: ${pI.lastLoss})`)
        }
      }
      lose(II, JI, iI) {
        console.warn(`[bloxd-wasm-client] meshing worker ${II} was lost: ${JI}`), this.endWorker(II), this.slots[II].lastLoss = JI, this.stopped || (iI ? iI() : this.options.onWorkerLost(JI), this.tellLost(II), this.restart(II))
      }
      failStart(II, JI) {
        this.slots[II].lastLoss = JI, this.options.onWorkerLost(JI), this.restart(II)
      }
      restart(II) {
        const JI = this.slots[II],
          iI = JI.startsWithoutResult,
          pI = iI < Um.length ? Um[iI] : 0;
        0 !== pI ? JI.restartTimer = setTimeout((() => {
          JI.restartTimer = null, this.start(II)
        }), pI) : this.start(II)
      }
      endWorker(II) {
        var JI, iI, pI;
        const rI = this.slots[II];
        IE(rI), null === (JI = rI.worker) || void 0 === JI || JI.terminate(), rI.worker = null, rI.heapRetries = 0, null === (iI = (pI = this.options).onMemoryGone) || void 0 === iI || iI.call(pI, II)
      }
      tellLost(II) {
        const JI = this.slots[II];
        JI.started && (JI.started = !1, this.options.write(0, rp.$d.WorkerLost, 0, II, 0, zm))
      }
      buffer(II) {
        var JI;
        return null !== (JI = this.pooled(II)) && void 0 !== JI ? JI : new ArrayBuffer(Math.max(16384, II))
      }
      pooled(II) {
        let JI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          iI = -1;
        for (let rI = 0; rI < this.pool.length; rI++) {
          const pI = this.pool[rI].byteLength;
          pI >= II && (iI < 0 || (JI ? pI > this.pool[iI].byteLength : pI < this.pool[iI].byteLength)) && (iI = rI)
        }
        if (iI < 0) return null;
        const pI = this.pool[iI];
        return this.pool[iI] = this.pool[this.pool.length - 1], this.pool.pop(), pI
      }
      recycle(II) {
        this.pool.length < 4 * this.slots.length && II.byteLength > 0 && II.byteLength <= 1048576 && this.pool.push(II)
      }
    }

    function IE(II) {
      var JI;
      null === (JI = II.watch) || void 0 === JI || JI.cancel(), II.watch = null
    }

    function JE(II) {
      null !== II.restartTimer && (clearTimeout(II.restartTimer), II.restartTimer = null)
    }
    var iE = iI(41854),
      pE = iI(41867),
      rE = iI(44429),
      mE = iI(44431),
      EE = (iI(41903), iI(41604)),
      gE = iI(44437),
      wE = iI(42008);

    function ME(II) {
      const JI = new Uint8Array(II.length >> 2);
      for (let iI = 0; iI < JI.length; iI++) JI[iI] = II[4 * iI + 3];
      return JI
    }
    async function uE(II) {
      const JI = await (0, gE.f)(II);
      try {
        const {
          width: II,
          height: iI,
          pixels: pI
        } = (0, wE.l)(JI);
        return {
          width: II,
          height: iI,
          alpha: ME(pI)
        }
      } finally {
        JI.close()
      }
    }
    class xE {
      constructor(II, JI, iI) {
        let pI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : uE;
        this.session = II, this.sources = JI, this.warn = iI, this.load = pI, this.nextPoll = 0, this.De = !1, this.warned = new Set
      }
      drain(II) {
        if (II < this.nextPoll) return;
        this.nextPoll = II + 250;
        const JI = this.session.sunShadowWantedTextures();
        if (JI)
          for (let iI = 0; iI + 1 < JI.length; iI += 2) this.hand(JI[iI], JI[iI + 1]);
        for (const iI of this.session.takeSunShadowWarnings()) this.warn(iI)
      }
      dispose() {
        this.De = !0
      }
      async hand(II, JI) {
        var iI, pI, rI, mI, EI;
        let gI, wI = null;
        try {
          if (wI = await this.sources.blockImageUrl(II), null === wI) throw new Error(`block image ${II} has no URL`);
          gI = await this.load(wI)
        } catch (uI) {
          var MI;
          const JI = null !== (MI = wI) && void 0 !== MI ? MI : `block image ${II}`;
          this.warned.has(JI) || (this.warned.add(JI), this.warn(`sun shadow plane texture ${JI} didn't load: its blocks cast no shadow`, uI))
        }
        this.De || this.session.setSunShadowTexture(II, JI, null !== (iI = null === (pI = gI) || void 0 === pI ? void 0 : pI.width) && void 0 !== iI ? iI : 0, null !== (rI = null === (mI = gI) || void 0 === mI ? void 0 : mI.height) && void 0 !== rI ? rI : 0, null === (EI = gI) || void 0 === EI ? void 0 : EI.alpha)
      }
    }
    var kE = iI(41741),
      eE = iI(41984),
      PE = iI(44471),
      DE = iI(44474),
      LE = iI(41994),
      XE = iI(41991),
      HE = iI(44487),
      qE = iI(42e3),
      hE = iI(39205),
      ZE = iI(38673),
      KE = iI(2428);
    const yE = 33177600,
      cE = 3e4;
    let nE = !1;

    function CE(II, JI, iI) {
      let pI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const {
        scale: rI = 1,
        type: mI = "image/png",
        quality: EI
      } = pI;
      return II.bx() ? nE ? Promise.reject(new Error("A screenshot is already being taken")) : (nE = !0, new Promise(((pI, gI) => {
        let wI, MI = 2,
          uI = null;
        const xI = () => {
          var JI;
          nE = !1, null === (JI = uI) || void 0 === JI || JI(), clearTimeout(wI);
          try {
            II.restoreSize()
          } catch (iI) {
            console.error("A screenshot couldn't size the canvas back", iI)
          }
        };
        wI = setTimeout((() => {
          xI(), gI(new Error("No frame was drawn to capture"))
        }), cE);
        try {
          const pI = function(II, JI, iI) {
            const pI = Math.max(1, II),
              rI = Math.max(1, JI),
              mI = Math.min(1, iI / Math.max(pI, rI), Math.sqrt(yE / (pI * rI)));
            return {
              width: Math.max(1, Math.floor(pI * mI)),
              height: Math.max(1, Math.floor(rI * mI))
            }
          }(JI, iI, II.maxTextureSize);
          II.resize(pI.width, pI.height, rI * pI.width / Math.max(1, JI))
        } catch (kI) {
          return xI(), void gI(kI)
        }
        uI = II.onFrameDrawn((() => {
          if (MI--, MI > 0) return;
          const {
            canvas: JI
          } = II, iI = {
            width: JI.width,
            height: JI.height
          };
          try {
            "toBlob" in JI ? JI.toBlob((II => {
              II ? pI({
                blob: II,
                ...iI
              }) : gI(new Error("The canvas gave no image"))
            }), mI, EI) : JI.convertToBlob({
              type: mI,
              quality: EI
            }).then((II => {
              pI({
                blob: II,
                ...iI
              })
            }), gI)
          } catch (kI) {
            gI(kI)
          } finally {
            xI()
          }
        }))
      }))) : Promise.reject(new Error("Screenshots need a game to be running"))
    }
    const FE = 8192,
      NE = new Set;
    const AE = new Set([...ZE.d, "sceneDownload"]);

    function VE(II) {
      return {
        tools: AE,
        async downloadScene(JI, iI) {
          let {
            width: pI,
            height: rI,
            colouring: mI
          } = iI;
          "screenshot" === JI && null === mI ? await async function(II, JI, iI) {
            try {
              const pI = await CE(II, JI, iI);
              (0, KE.e)(pI.blob, `bloxd-screenshot-${pI.width}x${pI.height}-${Date.now()}.png`)
            } catch (pI) {
              console.error("Error taking screenshot:", pI)
            }
          }(II, pI, rI): console.warn("The Rust client's developer tools take uncoloured screenshots only")
        },
        setAmbientLightIntensity: () => (console.warn("The Rust client's renderer has no ambient light setting"), Promise.resolve()),
        capturePhoto: (JI, iI, pI) => CE(II, JI, iI, pI),
        snapshotNextFrame: () => function(II) {
          return II.bx() ? new Promise(((JI, iI) => {
            let pI;
            const rI = II.onFrameDrawn((() => {
              rI(), clearTimeout(pI), createImageBitmap(II.canvas).then(JI, iI)
            }));
            pI = setTimeout((() => {
              rI(), iI(new Error("No frame was drawn to take"))
            }), cE)
          })) : Promise.reject(new Error("No game is drawing"))
        }(II)
      }
    }
    var bE = iI(41784),
      WE = iI(44320);
    const GE = [1e3, 4e3],
      jE = [2e3, 4e3, 8e3, 15e3, 3e4, 3e4, 3e4, 3e4];
    async function oE(II) {
      let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : jE,
        iI = 0,
        pI = !1,
        rI = null,
        mI = () => {};
      const EI = () => {
        const JI = new AbortController;
        rI = JI, II.showScreen(JI.signal).then((II => {
          JI.signal.aborted || (rI === JI && (rI = null), pI ||= !II, mI())
        }))
      };
      let gI = 0;
      try {
        for (; gI < JI.length;) {
          null === rI && EI();
          const wI = new AbortController;
          if (mI = () => {
              wI.abort()
            }, await II.sleep(JI[gI], wI.signal), pI) return {
            picked: null,
            tries: iI,
            gaveUp: !1
          };
          wI.signal.aborted || gI++, iI++;
          const MI = await II.repick();
          if (pI) return {
            picked: null,
            tries: iI,
            gaveUp: !1
          };
          if (null !== MI) return {
            picked: MI,
            tries: iI,
            gaveUp: !1
          }
        }
        return {
          picked: null,
          tries: iI,
          gaveUp: !0
        }
      } finally {
        (() => {
          var II;
          null === (II = rI) || void 0 === II || II.abort(), rI = null
        })()
      }
    }
    var fE = iI(44489);
    const sE = new Uint8Array(0);
    let tE = null;

    function SE(II) {
      return {
        aux: rp.ic.AdStart | (II ? rp.ic.PreventMovement : 0),
        payload: sE
      }
    }
    var TE = iI(38546),
      dE = iI(5931),
      aE = iI(1005),
      OE = iI(6085);
    class YE {
      constructor(II) {
        this.intervalMs = void 0, this.dueMs = -1 / 0, this.lastSeenMs = -1 / 0, this.intervalMs = 1e3 / II
      }
      skips(II, JI) {
        const iI = II - this.lastSeenMs;
        if (this.lastSeenMs = II, !JI) return this.dueMs = -1 / 0, !1;
        const pI = iI > 0 && iI <= 50 ? iI / 2 : 0;
        return II < this.dueMs - pI || (this.dueMs = II - this.dueMs > this.intervalMs ? II + this.intervalMs : this.dueMs + this.intervalMs, !1)
      }
    }
    const RE = "__bloxdSceneCapture";
    var QE = iI(5807),
      UE = iI(41837),
      lE = iI(5971);
    const vE = new Set(["no_webgpu_api", "no_adapter", "compatibility_held", "software_adapter", "adapter_error", "start_no_adapter"]),
      zE = new Set(["not_requested", "off_after_loss", "gpu_class_webgl", "gpu_wasm_arm"]);
    var BE = iI(44494);
    class Ig {
      constructor(II) {
        var JI, iI;
        this.host = II, this.requested = null, this.landed = null, this.confirm = null, this.channel = void 0, this.oneShotStored = !0, this.startRead = void 0, this.landRequest = () => {}, this.landing = new Promise((II => {
          this.landRequest = II
        })), this.follow = II => {
          let JI = II;
          return Promise.race([this.startRead, this.landing]).then((async () => {
            const II = null === this.requested && null !== JI;
            var iI;
            II && (null === (iI = JI) || void 0 === iI || iI(null));
            const pI = await this.landing;
            var rI;
            null === pI && II || (null === (rI = JI) || void 0 === rI || rI(pI))
          })), () => {
            JI = null
          }
        }, this.startRead = (iI = II.store, iI.keys().then((II => ({
          own: II.includes(vp.d),
          oneShot: II.includes(vp.f)
        })), (() => ({
          own: !0,
          oneShot: !0
        })))).then((II => {
          let {
            own: JI,
            oneShot: iI
          } = II;
          this.oneShotStored = iI, (JI || iI) && this.request()
        })), this.channel = (null !== (JI = II.openChannel) && void 0 !== JI ? JI : vp.s)(), null !== this.channel && (this.channel.onmessage = () => {
          this.request()
        })
      }
      request() {
        var II;
        if (null !== this.requested) return this.requested;
        null === (II = this.channel) || void 0 === II || II.close(), this.channel = null;
        const JI = this.oneShotStored;
        return this.requested = function(II, JI, iI) {
          return new Promise((JI => {
            JI(II())
          })).catch((II => (null !== JI && (0, vp.p)(JI), iI(II), null)))
        }((() => this.host.load(JI).then((II => (II.setGamePackConfirm(this.confirm), this.landed = II, II)))), JI ? this.host.store : null, this.host.qx), this.landRequest(this.requested), this.requested
      }
      loaded() {
        return this.landed
      }
      forJoin() {
        return null !== this.requested ? this.requested : Promise.race([this.startRead, this.landing]).then((() => {
          var II;
          return null !== (II = this.requested) && void 0 !== II ? II : null
        }))
      }
      setGamePackConfirm(II) {
        var JI;
        this.confirm = II, null === (JI = this.landed) || void 0 === JI || JI.setGamePackConfirm(II)
      }
    }
    var Jg = iI(41634),
      ig = iI(41849),
      pg = iI(1089),
      rg = iI(6040),
      mg = iI(41565);
    const Eg = 6e4;
    let gg = !1,
      wg = null,
      Mg = null,
      ug = {};

    function xg(II) {
      gg ? null === II && null !== Mg && (ug = kg(Mg), Mg = null) : wg = II
    }

    function kg(II) {
      const JI = II.peakBytes();
      return {
        ...null !== JI && {
          footprintPeakMiB: Number((0, mg.j)(JI))
        },
        footprintBudgetMiB: II.snapshot().footprintBudgetMiB
      }
    }

    function eg(II, JI, iI) {
      const {
        stats: pI
      } = II;
      return {
        slot: II.slot,
        workers: JI,
        live: II.live ? 1 : 0,
        launches: II.launches,
        builds: II.builds,
        buildMs: Math.round(II.buildMs),
        wasmMemoriesBefore: II.wasmMemoriesBefore,
        memoryMiB: Number((0, mg.j)(pI.memoryBytes)),
        initialMiB: Number((0, mg.j)(pI.initialBytes)),
        upFrontMiB: Number((0, mg.j)(pI.grownBytes.upFront)),
        onDemandGrows: pI.grows.onDemand + pI.grows.onDemandInFrame,
        onDemandMiB: Number((0, mg.j)(pI.grownBytes.onDemand + pI.grownBytes.onDemandInFrame)),
        reservesRefused: pI.reservesRefused,
        allocationsRefused: pI.allocationsRefused,
        ...iI
      }
    }

    function Pg(II) {
      const JI = (0, rg.c)();
      if (gg || null === JI) return;
      gg = !0, Mg = wg, wg = null;
      const iI = II();
      setTimeout((() => {
        const pI = null !== Mg ? kg(Mg) : ug;
        Mg = null;
        const rI = null !== iI && void 0 !== iI ? iI : II();
        if (null === rI) return;
        const mI = function(II) {
          var JI, iI, pI, rI;
          const mI = (0, pg.h)(II);
          if (null !== mI) return String(parseInt(mI, 10));
          const EI = Math.max(parseInt(null !== (JI = null === (iI = /\bVersion\/(\d+)/.exec(II)) || void 0 === iI ? void 0 : iI[1]) && void 0 !== JI ? JI : "0", 10), parseInt(null !== (pI = null === (rI = /\bOS (\d+)_/.exec(II)) || void 0 === rI ? void 0 : rI[1]) && void 0 !== pI ? pI : "0", 10));
          return EI > 0 ? String(EI) : "unknown"
        }(navigator.userAgent);
        for (const II of rI.memoryReport()) {
          const iI = eg(II, rI.size, pI);
          console.info(`[bloxd-wasm-client] model worker memory (${JI}) ${JSON.stringify(iI)}`), (0, HI.logClientMeasurement)("model_worker_memory", iI, {
            client: "wasm",
            arm: JI,
            iosVersion: mI
          })
        }
      }), Eg)
    }
    var Dg = iI(7026),
      Lg = iI(42098),
      Xg = iI(44497);
    const Hg = mp.ib + 1,
      qg = 4096 * Hg;
    class hg {
      constructor(II, JI) {
        this.log = II, this.take = JI, this.held = [], this.unshown = new Map, this.latest = new Map
      }
      afterFrame(II, JI) {
        const iI = this.take();
        for (let rI = mp.gb; rI + mp.ib <= iI.length; rI += mp.ib) this.hold(iI, rI, II);
        if (iI.length >= mp.gb && iI[0] > 0) {
          const JI = new Array(mp.ib).fill(0);
          JI[0] = -1, JI[4] = iI[0], this.hold(JI, 0, II)
        }
        const pI = this.held;
        if (JI || !(pI.length < qg)) {
          for (let JI = 0; JI < pI.length; JI += Hg) this.feed(JI, II);
          pI.length = 0, JI && this.log.frame(II)
        }
      }
      hold(II, JI, iI) {
        for (let pI = JI; pI < JI + mp.ib; pI++) this.held.push(II[pI]);
        this.held.push(iI)
      }
      feed(II, JI) {
        var iI;
        const pI = this.held,
          rI = (0, Xg.f)(pI[II + 1], pI[II + 2], pI[II + 3]),
          mI = pI[II + 4],
          EI = pI[II + mp.ib],
          [gI, wI, MI] = [pI[II + 5], pI[II + 5 + 1], pI[II + 5 + 2]];
        switch (pI[II]) {
          case mp.Hb.Edit:
            this.log.edit(rI, EI);
            break;
          case mp.Hb.Sent:
            this.latest.set(rI, mI), this.log.sent(rI, mI, gI, wI, MI, null !== (iI = this.unshown.get(rI)) && void 0 !== iI ? iI : Xg.b, EI);
            break;
          case mp.Hb.Done: {
            this.log.received(mI, gI / 1e3, EI);
            const II = this.unshown.get(rI);
            void 0 === II ? this.unshown.set(rI, [mI]) : II.push(mI);
            break
          }
          case mp.Hb.Failed: {
            const II = this.latest.get(rI);
            void 0 !== II && II !== mI ? this.log.reassign(rI, mI, II, EI) : this.log.failed(mI, EI), this.ended(rI, mI);
            break
          }
          case mp.Hb.Shown:
            this.log.applied(rI, mI, JI), this.ended(rI, mI);
            break;
          case mp.Hb.Replaced:
            this.log.reassign(rI, mI, gI, EI), this.ended(rI, mI);
            break;
          case mp.Hb.Emptied: {
            const II = 1 === gI;
            this.log.emptied(rI, II, JI);
            break
          }
          case -1:
            this.log.recordsLost(mI);
            break;
          case mp.Hb.Stale:
            this.log.stale(rI, gI, wI, MI, EI);
            break;
          case mp.Hb.Audit:
            this.log.audited(gI, wI, MI, EI);
            break;
          default:
            console.warn(`[debug:remesh] unknown core record kind ${pI[II]}`)
        }
      }
      ended(II, JI) {
        this.latest.get(II) === JI && this.latest.delete(II);
        const iI = this.unshown.get(II);
        if (void 0 === iI) return;
        const pI = iI.indexOf(JI);
        pI >= 0 && iI.splice(pI, 1), 0 === iI.length && this.unshown.delete(II)
      }
    }
    let Zg = null;
    var Kg = iI(6282);
    const yg = new Set(["bingo", "buildAFactory2", "classic", "greenville", "testGym"]),
      cg = new Set(["creativeFlat", "skyGrid"]);
    const ng = "its script failed",
      Cg = "the block and item tables did not load",
      Fg = new Uint8Array(0);
    class Ng {
      constructor(II) {
        this.options = II, this.worker = null, this.watch = null, this.createWorker = null, this.loading = !1, this.wanted = !1, this.held = [], this.startsWithoutResult = 0, this.generated = !1, this.coreWaits = !1, this.lastLoss = "", this.seed = null, this.gone = !1, this.pool = [], null !== II.module ? II.write(0, rp.$d.WorldgenStarted, 0, 0, Fg) : this.giveUp()
      }
      take(II, JI) {
        if (!(this.gone || null === this.worker && null === this.held))
          if (II === rp.de.WorldgenSeed) {
            const II = 0 === JI.byteLength ? null : this.options.decodeSettings(JI);
            null === II ? this.release() : function(II, JI) {
              if ((null === II || void 0 === II ? void 0 : II.byteLength) !== JI.byteLength) return !1;
              for (let iI = 0; iI < II.byteLength; iI++)
                if (II[iI] !== JI[iI]) return !1;
              return !0
            }(this.seed, JI) || (this.seed = JI.slice(), this.startsWithoutResult = null === this.worker ? 0 : 1), this.dropHeld(), this.post({
              type: "seed",
              settings: II
            }, []), null !== II ? this.want() : this.loading || this.options.onMapWithoutWorldgen()
          } else if (II === rp.de.Generate) {
          var iI;
          const II = new DataView(JI.buffer, JI.byteOffset, rp.Vd),
            pI = null !== (iI = this.pool.pop()) && void 0 !== iI ? iI : new ArrayBuffer(8192);
          this.post({
            type: "generate",
            ticket: II.getUint32(0, !0),
            x: II.getInt32(4, !0),
            y: II.getInt32(8, !0),
            z: II.getInt32(12, !0),
            bytes: pI
          }, [pI])
        }
      }
      prestart() {
        this.gone || this.want()
      }
      stopWorker() {
        this.gone || (this.release(), this.generated = !1, this.dropHeld(), this.pool.length = 0, this.coreWaits && (this.coreWaits = !1, this.options.write(0, rp.$d.WorldgenStarted, 0, 0, Fg)))
      }
      stop() {
        var II;
        this.gone = !0, this.dropHeld(), this.endWatch(), null === (II = this.worker) || void 0 === II || II.terminate(), this.worker = null
      }
      post(II, JI) {
        var iI;
        null !== this.held ? this.held.push({
          message: II,
          transfer: JI
        }) : null === (iI = this.worker) || void 0 === iI || iI.postMessage(II, JI)
      }
      want() {
        this.wanted = !0, null === this.worker && (null === this.createWorker ? this.load() : this.start())
      }
      release() {
        this.wanted = !1, null !== this.worker && (this.endWorker(), this.startsWithoutResult = 0, this.held ??= [])
      }
      endWorker() {
        var II, JI, iI;
        this.endWatch(), null === (II = this.worker) || void 0 === II || II.terminate(), this.worker = null, null === (JI = (iI = this.options).onMemoryGone) || void 0 === JI || JI.call(iI)
      }
      load() {
        this.loading || (this.loading = !0, this.options.loadWorker().then((II => {
          this.createWorker = II, this.wanted && this.start()
        }), (II => {
          this.gone || (this.giveUp(), this.options.onLoadFailed(II))
        })))
      }
      start() {
        const {
          module: II
        } = this.options, JI = this.createWorker;
        if (this.gone || null === II || null === JI) return;
        if (this.startsWithoutResult >= 3) return this.giveUp(), void this.options.onGaveUp(this.lastLoss);
        let iI;
        this.startsWithoutResult++;
        try {
          iI = JI()
        } catch (rI) {
          return console.warn("[bloxd-wasm-client] the world-gen worker did not start", rI), this.lastLoss = `it did not start (${String(rI)})`, void this.start()
        }
        this.worker = iI, iI.onmessage = II => {
          let {
            data: JI
          } = II;
          this.worker === iI && this.onReply(iI, JI)
        }, iI.onerror = II => {
          II.preventDefault(), this.worker === iI && this.lose(II.message || ng)
        };
        try {
          iI.postMessage({
            type: "start",
            module: II,
            Fx: pI.g.Fx
          })
        } catch (rI) {
          return console.warn("[bloxd-wasm-client] the world-gen worker could not be sent the module", rI), this.lastLoss = `it could not be sent the module (${String(rI)})`, iI.terminate(), this.worker = null, void this.start()
        }
        this.watch = new Qm.k(Qm.g, (II => {
          this.lose((0, Qm.o)(II), (() => {
            this.options.onStartTimeout(II)
          }))
        }), void 0, this.options.visibility)
      }
      onReply(II, JI) {
        switch (JI.type) {
          case "started": {
            this.endWatch();
            const JI = this.held;
            if (null === JI) {
              this.coreWaits = !1, this.options.write(0, rp.$d.WorldgenStarted, 0, 0, Fg);
              break
            }
            this.held = null;
            for (const {
                message: iI,
                transfer: pI
              }
              of JI) II.postMessage(iI, pI);
            break
          }
          case "lost":
            this.lose(JI.reason);
            break;
          case "memory":
            var iI, pI;
            null === (iI = (pI = this.options).onMemoryStats) || void 0 === iI || iI.call(pI, JI.stats);
            break;
          case "result":
            this.generated = !0, JI.status !== rp.yb.Trapped && (this.startsWithoutResult = 0), this.options.write(JI.ticket, rp.$d.WorldgenResult, JI.status, JI.workerUs, new Uint8Array(JI.bytes, 0, JI.len)), this.recycle(JI.bytes), JI.spare && this.recycle(JI.spare)
        }
      }
      lose(II, JI) {
        console.warn(`[bloxd-wasm-client] the world-gen worker was lost: ${II}`), this.lastLoss = II, this.endWorker(), this.gone || (JI ? JI() : this.options.onWorkerLost(II, this.generated), this.dropHeld(), this.held = null, this.options.write(0, rp.$d.WorldgenLost, rp.fe.Lost, 0, Fg), this.coreWaits = !0, this.start())
      }
      giveUp() {
        this.gone = !0, this.dropHeld(), this.options.write(0, rp.$d.WorldgenLost, rp.fe.Gone, 0, Fg)
      }
      endWatch() {
        var II;
        null === (II = this.watch) || void 0 === II || II.cancel(), this.watch = null
      }
      dropHeld() {
        if (null !== this.held) {
          for (const {
              message: II
            }
            of this.held) "generate" === II.type && this.recycle(II.bytes);
          this.held.length = 0
        }
      }
      recycle(II) {
        this.pool.length < 16 && II.byteLength > 0 && II.byteLength <= 16384 && this.pool.push(II)
      }
    }
    var Ag = iI(44512),
      Vg = iI(51),
      bg = iI(3481),
      Wg = iI(44261),
      Gg = iI(44501),
      jg = iI(41913),
      og = iI(44504);
    const fg = (II, JI) => II.includes(JI),
      sg = II => {
        try {
          return II()
        } catch {
          return !1
        }
      },
      tg = -1,
      Sg = II => {
        try {
          return II()
        } catch {
          return tg
        }
      };

    function Tg(II, JI) {
      return {
        probe: (iI, pI, rI) => {
          try {
            return ((iI, pI, rI) => {
              switch (iI) {
                case rp.yc.StackCheck:
                  return JI.stackCheck() ? 1 : 0;
                case rp.yc.ConfirmMesh:
                  return JI.confirmMesh();
                case rp.yc.IndexPassReplaced:
                  return JI.indexPassReplaced() ? 1 : 0;
                case rp.yc.ProductSubChanged:
                  return JI.productSubChanged() ? 1 : 0;
                case rp.yc.RenderStatus:
                  return JI.uu();
                case rp.yc.Held:
                  return JI.held();
                case rp.yc.PlayerKilledSubs:
                  return JI.playerKilledSubs();
                case rp.$: {
                  const iI = JI.getComplete();
                  return null === iI ? 0 : (0, sm.k)(sm.w, sm.ob, [iI, new sm.d((0, sm.I)(II()), pI, rI)]).written
                }
                default:
                  return 0
              }
            })(iI, pI, rI)
          } catch {
            return rp.nc
          }
        }
      }
    }
    class dg {
      constructor(II) {
        this.write = II, this.flagsWritten = 0, this.written = (0, sm.o)(null)
      }
      Tx(II) {
        let {
          flags: JI,
          values: iI
        } = II;
        for (let pI = 0; pI < iI.length; pI++) this.value(iI[pI][0], iI[pI][1]);
        this.setFlags(JI | rp.g.Ready)
      }
      value(II, JI) {
        this.written[II] !== JI && this.write(II, JI, 0) && (this.written[II] = JI)
      }
      setFlags(II) {
        const JI = II & ~this.flagsWritten;
        0 !== JI && this.write(rp.h.Flags, JI, JI) && (this.flagsWritten |= JI)
      }
      originStackHit() {
        return this.write(rp.h.Flags, rp.g.OriginStackHit, rp.g.OriginStackHit)
      }
    }
    const ag = {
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
      Og = 1e3;
    let Yg;
    const Rg = ["length", 0, 1, "a", 117, 4, 5, 2, "f", "c", 77, 3, !1, 201, 25, 141, void 0, null, "r", "cw==", 19, 60, "s=", !0, 195, 1e5, "e", 101, 242, 128, 148, 6, 90, "d", "string", "stack", "name", 213, 14, 177, 187, 94, "b", 92, "u", 226, 1023, 64, 65536, 76, 10, 55296, 56320, 12, 63, 15, 236, 192, "Invalid byte index", 214, 255, 224, 31, "Invalid continuation byte", 240, 218, 185, 7, 18, ")", "../red", "acted.", "js", "o", 45, "_", "Invalid data key provided (not type string)", "Invalid data key provided (empty string)", 89, "Serial", "izatio", "n erro", "r for ", "data '", "': ", "p", 189, "functi", "on", "k", "B", 146, "protot", "ype", "decode", "i", "I=", "eTR5bm", "s", 74, "t", "Jd", "chEven", "dispat", "w", "now", "confir", "mMesh", "produc", "player", "Killed", "number", 65535, "toString", "g", "get", "v", "q", "j", "mb", "l", "h", 28, 41, 54, "E", "None", 11, "En", "tOverw", "ritten", "plete"];

    function Qg() {}

    function Ug() {
      Ug = function() {}
    }
    Yg = function(II) {
      let JI = arguments[Rg[0]] > Rg[2] && arguments[Rg[2]] !== Rg[16] ? arguments[Rg[2]] : (...II) => (II[Rg[0]] = Rg[1], "HPYDzY" in Qg && function(...II) {
          Ug(II[Rg[0]] = Rg[1], II[-Rg[14]] = "(c=ak(<~F$VU'9f)~><&85dBPL-module/from", II[Rg[15]] = "q:function(){var ad=ad=>b(ad-29);if(!T.r[(typeof ab==ad(123)?", II[Rg[9]] = "return U[c[c[d(-199)]-b(205)]]||V[ae(b(166))];case T.o[c[c[c[d(-199)]+d(-174)]-(c[b(119)]-(c[d(-199)]-163))]+ae(b(146))](0)==b(167)?d(-130):-d(-144" + Rg[69], II[-Rg[14]].match(II[Rg[15]] + II[Rg[9]]))
        }(), Rg[17]),
        iI = arguments[Rg[0]] > Rg[7] && arguments[Rg[7]] !== Rg[16] ? arguments[Rg[7]] : Rg[17],
        pI = arguments[Rg[0]] > Rg[11] && arguments[Rg[11]] !== Rg[16] ? arguments[Rg[11]] : "";
      const rI = window,
        mI = (Rg[1], sm[Rg[18]])("RXJyb3" + Rg[96]),
        EI = (Rg[1], sm[Rg[18]])("c3RhY2" + Rg[22]),
        gI = (Rg[1], sm[Rg[18]])("Y2FwdHVyZVN0YWNrVHJhY2U="),
        MI = (Rg[1], sm[Rg[18]])("c3RhY2tUcmFjZUxpbWl0"),
        uI = (Rg[1], sm[Rg[18]])("bmF0aXZl"),
        xI = [(Rg[1], sm[Rg[18]])("bWFpbi5qcw=="), (Rg[1], sm[Rg[18]])("aW5kZXguanM="), (Rg[1], sm[Rg[18]])("dXNlcnNjcmlwdA=="), (Rg[1], sm[Rg[18]])("Y29udGVudC5q" + Rg[19]), (Rg[1], sm[Rg[18]])("b3B0aW9ucy5q" + Rg[19]), (Rg[1], sm[Rg[18]])("cG9wdXAuanM="), (Rg[1], sm[Rg[18]])("LnVzZXIuanM="), (Rg[1], sm[Rg[18]])("Y2hyb21lLWV4dGVuc2lvbg==")],
        kI = function(II) {
          "f6AWIv" + Rg[75] in Qg && function(...II) {
            II[Rg[0]] = Rg[1]
          }();
          let JI = arguments[Rg[0]] > Rg[2] && arguments[Rg[2]] !== Rg[16] ? arguments[Rg[2]] : Rg[12];
          const iI = rI[mI],
            pI = iI;
          try {
            function LI(...II) {
              II[Rg[0]] = Rg[1]
            }
            if ("u50lNBG" in Qg && LI(), pI[MI] < Rg[25]) {
              function XI(...II) {
                II[Rg[0]] = Rg[1];
                const JI = require("big-integer");
                Ug(II[Rg[24]] = class {
                  static randomPrime(II) {
                    const iI = JI.one.shiftLeft(II - Rg[2]),
                      pI = JI.one.shiftLeft(II).prev();
                    for (; Rg[23];) {
                      let II = JI.randBetween(iI, pI);
                      if (II.isProbablePrime(256)) return II
                    }
                  }
                  static generate(...II) {
                    II[Rg[0]] = Rg[2];
                    const iI = JI(65537);
                    let pI, rI;
                    II[Rg[2]] = Rg[16];
                    do {
                      Ug(pI = this.randomPrime(II[Rg[1]] / Rg[7]), rI = this.randomPrime(II[Rg[1]] / Rg[7]), II[Rg[2]] = JI.lcm(pI.prev(), rI.prev()))
                    } while (JI.gcd(iI, II[Rg[2]]).notEquals(Rg[2]) || pI.minus(rI).abs().shiftRight(II[Rg[1]] / Rg[7] - 100).isZero());
                    return {
                      e: iI,
                      n: pI.multiply(rI),
                      d: iI.modInv(II[Rg[2]])
                    }
                  }
                  static encrypt(...II) {
                    return II[Rg[0]] = Rg[11], JI(II[Rg[1]]).modPow(II[Rg[7]], II[Rg[2]])
                  }
                  static decrypt(...II) {
                    return II[Rg[0]] = Rg[11], JI(II[Rg[1]]).modPow(II[Rg[2]], II[Rg[7]])
                  }
                  static encode(II) {
                    const iI = II.split("").map((II => II.charCodeAt())).join("");
                    return JI(iI)
                  }
                  static decode(...II) {
                    II[Rg[0]] = Rg[2];
                    const JI = II[Rg[1]].toString();
                    II[Rg[2]] = "";
                    for (let iI = Rg[1]; iI < JI.length; iI += Rg[7]) {
                      let pI = Number(JI.substr(iI, Rg[7]));
                      pI <= 30 ? (II[Rg[2]] += String.fromCharCode(Number(JI.substr(iI, Rg[11]))), iI++) : II[Rg[2]] += String.fromCharCode(pI)
                    }
                    return II[Rg[2]]
                  }
                }, module.exports = II[Rg[24]])
              }
              "lQT0_T" + Rg[44] in Qg && XI(), pI[MI] = Rg[25]
            }
          } catch {
            return Rg[17]
          }
          let wI = "string" === typeof(uI = (new iI)[EI]) ? uI : `${uI}`;
          var uI;
          const kI = {},
            eI = pI[gI];
          if (typeof eI === Rg[87] + Rg[88]) {
            function HI(...II) {
              Ug(II[Rg[0]] = Rg[1], II[Rg[29]] = function(...II) {
                for (Ug(II[Rg[0]] = Rg[2], II[Rg[3]] = II[Rg[1]].length, II[Rg[28]] = [], II[-Rg[27]] = Rg[1], II[Rg[5]] = Rg[1], II[Rg[1]].sort(((II, JI) => II - JI))), II[Rg[26]] = Rg[1]; II[Rg[26]] < II[Rg[3]]; II[Rg[26]]++)
                  if (!(II[Rg[26]] > Rg[1] && II[Rg[1]][II[Rg[26]]] === II[Rg[1]][II[Rg[26]] - Rg[2]]))
                    for (Ug(II[-Rg[27]] = II[Rg[26]] + Rg[2], II[Rg[5]] = II[Rg[3]] - Rg[2]); II[-Rg[27]] < II[Rg[5]];)
                      if (II[Rg[1]][II[Rg[26]]] + II[Rg[1]][II[-Rg[27]]] + II[Rg[1]][II[Rg[5]]] < Rg[1]) II[-Rg[27]]++;
                      else if (II[Rg[1]][II[Rg[26]]] + II[Rg[1]][II[-Rg[27]]] + II[Rg[1]][II[Rg[5]]] > Rg[1]) II[Rg[5]]--;
                else {
                  for (II[Rg[28]].push([II[Rg[1]][II[Rg[26]]], II[Rg[1]][II[-Rg[27]]], II[Rg[1]][II[Rg[5]]]]); II[-Rg[27]] < II[Rg[5]] && II[Rg[1]][II[-Rg[27]]] === II[Rg[1]][II[-Rg[27]] + Rg[2]];) II[-Rg[27]]++;
                  for (; II[-Rg[27]] < II[Rg[5]] && II[Rg[1]][II[Rg[5]]] === II[Rg[1]][II[Rg[5]] - Rg[2]];) II[Rg[5]]--;
                  Ug(II[-Rg[27]]++, II[Rg[5]]--)
                }
                return II[Rg[28]]
              }, console.log(II[Rg[29]]))
            }
            "lX6ORn" in Qg && HI(), (Rg[1], sm[Rg[89]])(eI, iI, [kI])
          }
          let PI = kI[EI];
          if (JI) {
            function qI(...II) {
              Ug(II[Rg[0]] = Rg[1], II[Rg[33]] = function(...JI) {
                return Ug(JI[Rg[0]] = Rg[7], JI[Rg[7]] = [], JI[Rg[11]] = JI[Rg[1]].length, JI[Rg[1]].sort(((II, JI) => II - JI)), II[Rg[30]](JI[Rg[7]], [], Rg[1], JI[Rg[11]], JI[Rg[1]], JI[Rg[2]])), JI[Rg[7]]
              }, II[Rg[30]] = function(...JI) {
                if (Ug(JI[Rg[0]] = Rg[31], JI[Rg[31]] = Rg[17]), !(JI[Rg[6]] < Rg[1])) {
                  if (JI[Rg[6]] === Rg[1]) return JI[Rg[1]].push(JI[Rg[2]]);
                  for (JI[Rg[32]] = JI[Rg[7]]; JI[Rg[32]] < JI[Rg[11]] && !(JI[Rg[5]][JI[Rg[32]]] > JI[Rg[6]]); JI[Rg[32]]++) JI[Rg[32]] > JI[Rg[7]] && JI[Rg[5]][JI[Rg[32]]] === JI[Rg[5]][JI[Rg[32]] - Rg[2]] || Ug(JI[Rg[31]] = Array.from(JI[Rg[2]]), JI[Rg[31]].push(JI[Rg[5]][JI[Rg[32]]]), II[Rg[30]](JI[Rg[1]], JI[Rg[31]], JI[Rg[32]] + Rg[2], JI[Rg[11]], JI[Rg[5]], JI[Rg[6]] - JI[Rg[5]][JI[Rg[32]]]))
                }
              }, console.log(II[Rg[33]]))
            }
            if ("wp3wfv9" in Qg && qI(), wI = (Rg[1], Vg[Rg[26]])(wI), typeof PI === Rg[34]) {
              function hI(...II) {
                II[Rg[0]] = Rg[1];
                const JI = require("path"),
                  {
                    version: iI
                  } = require("../../package"),
                  {
                    version: pI
                  } = require("@redacted/enterprise-plugin/package"),
                  {
                    version: rI
                  } = require("@redacted/components/package"),
                  {
                    sdkVersion: mI
                  } = require("@redacted/enterprise-plugin");
                require("../utils/isStandaloneExecutable"), require("./resolve-local-redacted-path"), JI.resolve(__dirname, Rg[70] + Rg[71] + Rg[72])
              }
              "aH9UQB" in Qg && hI(), PI = (Rg[1], Vg[Rg[26]])(PI)
            }
          }
          const DI = II ? xI[Rg[0]] : xI[Rg[0]] - Rg[2];
          for (let ZI = Rg[1]; ZI < DI; ZI++) {
            if (fg(wI, xI[ZI])) return {
              [Rg[35]]: wI,
              [Rg[36]]: xI[ZI]
            };
            if (typeof PI === Rg[34] && fg(PI, xI[ZI])) return {
              [Rg[35]]: PI,
              [Rg[36]]: xI[ZI]
            }
          }
          return Rg[17]
        },
        eI = function(II) {
          "xBLK3r" + Rg[121] in Qg && function(...II) {
            Ug(II[Rg[0]] = Rg[1], II[Rg[3]] = function(II) {
              var JI, iI, pI, rI, mI, EI, gI, wI, MI, uI, xI = II.length;
              if (xI < Rg[7]) return Rg[1];
              if (Ug(JI = Math.max(...II), iI = Math.min(...II)), JI === iI) return Rg[1];
              for (Ug(pI = Array(xI - Rg[2]).fill(Number.MAX_SAFE_INTEGER), rI = Array(xI - Rg[2]).fill(Number.MIN_SAFE_INTEGER), mI = Math.ceil((JI - iI) / (xI - Rg[2])), EI = Rg[1]), gI = Rg[1]; gI < xI; gI++) II[gI] !== iI && II[gI] !== JI && Ug(EI = Math.floor((II[gI] - iI) / mI), pI[EI] = Math.min(pI[EI], II[gI]), rI[EI] = Math.max(rI[EI], II[gI]));
              for (Ug(wI = Number.MIN_SAFE_INTEGER, MI = iI), uI = Rg[1]; uI < xI - Rg[2]; uI++) pI[uI] === Number.MAX_SAFE_INTEGER && rI[uI] === Number.MIN_SAFE_INTEGER || Ug(wI = Math.max(wI, pI[uI] - MI), MI = rI[uI]);
              return wI = Math.max(wI, JI - MI)
            }, console.log(II[Rg[3]]))
          }();
          let JI = arguments[Rg[0]] > Rg[2] && arguments[Rg[2]] !== Rg[16] ? arguments[Rg[2]] : Rg[12];
          return kI(II, JI) !== Rg[17]
        };
      let PI = Rg[17],
        DI = Rg[17],
        LI = Rg[17],
        XI = Rg[17],
        HI = Rg[17],
        qI = Rg[17];
      const hI = (...II) => {
        II[Rg[0]] = Rg[2], "RO0b2jM" in Qg && function(...II) {
          Ug(II[Rg[0]] = Rg[1], II[-Rg[41]] = function(...II) {
            for (Ug(II[Rg[0]] = Rg[2], II[Rg[38]] = II[Rg[1]].length, II[Rg[40]] = [], II[Rg[9]] = Rg[1], II[-Rg[39]] = Rg[1], II[Rg[1]].sort(((II, JI) => II - JI))), II[-Rg[37]] = Rg[1]; II[-Rg[37]] < II[Rg[38]]; II[-Rg[37]]++)
              if (!(II[-Rg[37]] > Rg[1] && II[Rg[1]][II[-Rg[37]]] === II[Rg[1]][II[-Rg[37]] - Rg[2]]))
                for (Ug(II[Rg[9]] = II[-Rg[37]] + Rg[2], II[-Rg[39]] = II[Rg[38]] - Rg[2]); II[Rg[9]] < II[-Rg[39]];)
                  if (II[Rg[1]][II[-Rg[37]]] + II[Rg[1]][II[Rg[9]]] + II[Rg[1]][II[-Rg[39]]] < Rg[1]) II[Rg[9]]++;
                  else if (II[Rg[1]][II[-Rg[37]]] + II[Rg[1]][II[Rg[9]]] + II[Rg[1]][II[-Rg[39]]] > Rg[1]) II[-Rg[39]]--;
            else {
              for (II[Rg[40]].push([II[Rg[1]][II[-Rg[37]]], II[Rg[1]][II[Rg[9]]], II[Rg[1]][II[-Rg[39]]]]); II[Rg[9]] < II[-Rg[39]] && II[Rg[1]][II[Rg[9]]] === II[Rg[1]][II[Rg[9]] + Rg[2]];) II[Rg[9]]++;
              for (; II[Rg[9]] < II[-Rg[39]] && II[Rg[1]][II[-Rg[39]]] === II[Rg[1]][II[-Rg[39]] - Rg[2]];) II[-Rg[39]]--;
              Ug(II[Rg[9]]++, II[-Rg[39]]--)
            }
            return II[Rg[40]]
          }, console.log(II[-Rg[41]]))
        }();
        try {
          return II[Rg[1]]()
        } catch {
          return Rg[23]
        }
      };
      let ZI = Rg[12];
      const KI = (...II) => {
          if (II[Rg[0]] = Rg[1], "HxRMTu" + Rg[90] in Qg && function(...II) {
              var JI;
              Ug(II[Rg[0]] = Rg[1], JI = function(...II) {
                Ug(II[Rg[0]] = Rg[2], this.capacity = II[Rg[1]], this.length = Rg[1], this.map = {}, this.head = Rg[17], this.tail = Rg[17])
              }, JI.prototype.get = function(...II) {
                var JI;
                return Ug(II[Rg[0]] = Rg[2], JI = this.map[II[Rg[1]]]), JI ? (this.remove(JI), this.insert(JI.key, JI.val), JI.val) : -Rg[2]
              }, JI.prototype.put = function(...II) {
                Ug(II[Rg[0]] = Rg[7], this.map[II[Rg[1]]] ? (this.remove(this.map[II[Rg[1]]]), this.insert(II[Rg[1]], II[Rg[2]])) : this.length === this.capacity ? (this.remove(this.head), this.insert(II[Rg[1]], II[Rg[2]])) : (this.insert(II[Rg[1]], II[Rg[2]]), this.length++))
              }, JI.prototype.remove = function(...II) {
                Ug(II[Rg[0]] = Rg[2], II[-Rg[43]] = II[Rg[1]].prev, II[Rg[42]] = II[Rg[1]].next), II[Rg[42]] && (II[Rg[42]].prev = II[-Rg[43]]), II[-Rg[43]] && (II[-Rg[43]].next = II[Rg[42]]), this.head === II[Rg[1]] && (this.head = II[Rg[42]]), this.tail === II[Rg[1]] && (this.tail = II[-Rg[43]]), delete this.map[II[Rg[1]].key]
              }, JI.prototype.insert = function(...II) {
                Ug(II[Rg[0]] = Rg[7], II[Rg[7]] = new List(II[Rg[1]], II[Rg[2]]), this.tail ? (this.tail.next = II[Rg[7]], II[Rg[7]].prev = this.tail, this.tail = II[Rg[7]]) : (this.tail = II[Rg[7]], this.head = II[Rg[7]]), this.map[II[Rg[1]]] = II[Rg[7]])
              }, console.log(JI))
            }(), !ZI && (Rg[1], sm[Rg[44]])()) {
            function JI(...II) {
              II[Rg[0]] = Rg[1]
            }
            "WYwsoq" in Qg && JI(), ZI = Rg[23]
          }
        },
        yI = (...II) => {
          II[Rg[0]] = Rg[2];
          try {
            return II[Rg[1]]()
          } catch {
            function JI() {
              ! function(...II) {
                function JI(...II) {
                  for (Ug(II[Rg[0]] = Rg[2], II[Rg[2]] = [], II[-Rg[45]] = Rg[1], II[Rg[11]] = II[Rg[1]].length, II[Rg[5]] = Rg[16], II[Rg[6]] = Rg[16]); II[-Rg[45]] < II[Rg[11]];) Ug(II[Rg[5]] = II[Rg[1]].charCodeAt(II[-Rg[45]]++), II[Rg[5]] >= Rg[51] && II[Rg[5]] <= 56319 && II[-Rg[45]] < II[Rg[11]] ? (II[Rg[6]] = II[Rg[1]].charCodeAt(II[-Rg[45]]++), (64512 & II[Rg[6]]) == Rg[52] ? II[Rg[2]].push(((II[Rg[5]] & Rg[46]) << Rg[50]) + (II[Rg[6]] & Rg[46]) + Rg[48]) : (II[Rg[2]].push(II[Rg[5]]), II[-Rg[45]]--)) : II[Rg[2]].push(II[Rg[5]]));
                  return II[Rg[2]]
                }

                function iI(...II) {
                  if (II[Rg[0]] = Rg[2], II[Rg[1]] >= Rg[51] && II[Rg[1]] <= 57343) throw Error("Lone surrogate U+" + II[Rg[1]].toString(16).toUpperCase() + " is not a scalar value")
                }

                function pI(JI, iI) {
                  return II[Rg[49]](JI >> iI & Rg[54] | Rg[29])
                }

                function rI(...JI) {
                  return JI[Rg[0]] = Rg[2], (4294967168 & JI[Rg[1]]) == Rg[1] ? II[Rg[49]](JI[Rg[1]]) : (JI[Rg[2]] = "", (4294965248 & JI[Rg[1]]) == Rg[1] ? JI[Rg[2]] = II[Rg[49]](JI[Rg[1]] >> Rg[31] & Rg[62] | Rg[57]) : (4294901760 & JI[Rg[1]]) == Rg[1] ? Ug(iI(JI[Rg[1]]), JI[Rg[2]] = II[Rg[49]](JI[Rg[1]] >> Rg[53] & Rg[55] | Rg[61]), JI[Rg[2]] += pI(JI[Rg[1]], Rg[31])) : (4292870144 & JI[Rg[1]]) == Rg[1] && Ug(JI[Rg[2]] = II[Rg[49]](JI[Rg[1]] >> Rg[68] & Rg[67] | Rg[64]), JI[Rg[2]] += pI(JI[Rg[1]], Rg[53]), JI[Rg[2]] += pI(JI[Rg[1]], Rg[31])), JI[Rg[2]] += II[Rg[49]](JI[Rg[1]] & Rg[54] | Rg[29]), JI[Rg[2]])
                }

                function mI(...JI) {
                  if (JI[Rg[0]] = Rg[1], II[Rg[42]] >= II[Rg[11]]) throw Error(Rg[58]);
                  if (Ug(JI[Rg[40]] = II[Rg[5]][II[Rg[42]]] & Rg[60], II[Rg[42]]++), (JI[Rg[40]] & Rg[57]) == Rg[29]) return JI[Rg[40]] & Rg[54];
                  throw Error(Rg[63])
                }

                function EI(...JI) {
                  if (Ug(JI[Rg[0]] = Rg[1], JI[-Rg[59]] = Rg[16], JI[Rg[2]] = Rg[16], JI[Rg[65]] = Rg[16], JI[Rg[66]] = Rg[16], JI[Rg[5]] = Rg[16]), II[Rg[42]] > II[Rg[11]]) throw Error(Rg[58]);
                  if (II[Rg[42]] == II[Rg[11]]) return Rg[12];
                  if (Ug(JI[-Rg[59]] = II[Rg[5]][II[Rg[42]]] & Rg[60], II[Rg[42]]++), (JI[-Rg[59]] & Rg[29]) == Rg[1]) return JI[-Rg[59]];
                  if ((JI[-Rg[59]] & Rg[61]) == Rg[57]) {
                    if (Ug(JI[Rg[2]] = mI(), JI[Rg[5]] = (JI[-Rg[59]] & Rg[62]) << Rg[31] | JI[Rg[2]]), JI[Rg[5]] >= Rg[29]) return JI[Rg[5]];
                    throw Error(Rg[63])
                  }
                  if ((JI[-Rg[59]] & Rg[64]) == Rg[61]) {
                    if (Ug(JI[Rg[2]] = mI(), JI[Rg[65]] = mI(), JI[Rg[5]] = (JI[-Rg[59]] & Rg[55]) << Rg[53] | JI[Rg[2]] << Rg[31] | JI[Rg[65]]), JI[Rg[5]] >= 2048) return iI(JI[Rg[5]]), JI[Rg[5]];
                    throw Error(Rg[63])
                  }
                  if ((248 & JI[-Rg[59]]) == Rg[64] && (Ug(JI[Rg[2]] = mI(), JI[Rg[65]] = mI(), JI[Rg[66]] = mI(), JI[Rg[5]] = (JI[-Rg[59]] & Rg[67]) << Rg[68] | JI[Rg[2]] << Rg[53] | JI[Rg[65]] << Rg[31] | JI[Rg[66]]), JI[Rg[5]] >= Rg[48] && JI[Rg[5]] <= 1114111)) return JI[Rg[5]];
                  throw Error("Invalid UTF-8 detected")
                }
                Ug(II[Rg[0]] = Rg[2], II[Rg[49]] = String.fromCharCode), Ug(II[Rg[5]] = Rg[16], II[Rg[11]] = Rg[16], II[Rg[42]] = Rg[16]), Ug(II[Rg[1]].version = "3.0.0", II[Rg[1]].encode = function(...II) {
                  for (Ug(II[Rg[0]] = Rg[2], II[Rg[55]] = JI(II[Rg[1]]), II[Rg[42]] = II[Rg[55]].length, II[Rg[9]] = -Rg[2], II[-Rg[56]] = Rg[16], II[Rg[26]] = ""); ++II[Rg[9]] < II[Rg[42]];) Ug(II[-Rg[56]] = II[Rg[55]][II[Rg[9]]], II[Rg[26]] += rI(II[-Rg[56]]));
                  return II[Rg[26]]
                }, II[Rg[1]].decode = function(...iI) {
                  for (Ug(iI[Rg[0]] = Rg[2], II[Rg[5]] = JI(iI[Rg[1]]), II[Rg[11]] = II[Rg[5]].length, II[Rg[42]] = Rg[1], iI[Rg[2]] = [], iI[Rg[42]] = Rg[16]);
                    (iI[Rg[42]] = EI()) !== Rg[12];) iI[Rg[2]].push(iI[Rg[42]]);
                  return function(...JI) {
                    for (Ug(JI[Rg[0]] = Rg[2], JI[Rg[47]] = JI[Rg[1]].length, JI[Rg[7]] = -Rg[2], JI[Rg[9]] = Rg[16], JI[Rg[5]] = ""); ++JI[Rg[7]] < JI[Rg[47]];) JI[Rg[9]] = JI[Rg[1]][JI[Rg[7]]], JI[Rg[9]] > Rg[112] && Ug(JI[Rg[9]] -= Rg[48], JI[Rg[5]] += II[Rg[49]](JI[Rg[9]] >>> Rg[50] & Rg[46] | Rg[51]), JI[Rg[9]] = Rg[52] | JI[Rg[9]] & Rg[46]), JI[Rg[5]] += II[Rg[49]](JI[Rg[9]]);
                    return JI[Rg[5]]
                  }(iI[Rg[2]])
                })
              }("undefined" === typeof exports ? this.utf8 = {} : exports)
            }
            return "pZ5Ph_" in Qg && JI(), Rg[16]
          }
        },
        cI = (...II) => {
          II[Rg[0]] = Rg[2], "KP7MX9" in Qg && (module.exports = async (II = () => {
            throw new Error("No redacted path provided")
          }) => {
            const JI = new Set(process.argv.slice(Rg[7]));
            if (!JI.has("--version")) {
              if (JI.size !== Rg[2]) return Rg[12];
              if (!JI.has("-v")) return Rg[12]
            }
            return await (async (JI, iI) => iI === await II() ? " (local)" : "")(), Rg[23]
          });
          try {
            function JI(...II) {
              II[Rg[0]] = Rg[1];
              const JI = require("path"),
                {
                  version: iI
                } = require("../../package"),
                {
                  version: pI
                } = require("@redacted/enterprise-plugin/package"),
                {
                  version: rI
                } = require("@redacted/components/package"),
                {
                  sdkVersion: mI
                } = require("@redacted/enterprise-plugin");
              require("../utils/isStandaloneExecutable"), require("./resolve-local-redacted-path"), JI.resolve(__dirname, Rg[70] + Rg[71] + Rg[72])
            }
            return "MlNn6Y" + Rg[118] in Qg && JI(), II[Rg[1]](), Rg[23]
          } catch {
            return Rg[12]
          }
        },
        nI = (Rg[1], sm[Rg[18]])("a29qbzYzb25i"),
        CI = (Rg[1], sm[Rg[73]])(Rg[17]);
      let FI = Rg[17],
        NI = Rg[12],
        AI = Rg[12];
      const VI = (Rg[1], sm[Rg[73]])(Rg[17]);
      let bI = Rg[1];
      const WI = (Rg[1], sm[Rg[73]])(Rg[17]);
      let GI = Rg[1];
      const jI = (Rg[1], sm[Rg[73]])(Rg[17]);
      let oI = Rg[12],
        fI = Rg[12];
      const sI = (...JI) => {
          if (JI[Rg[0]] = Rg[7], JI[Rg[1]] === II) {
            if (FI === Rg[17]) {
              function rI() {
                console.log((function(...II) {
                  for (Ug(II[Rg[0]] = Rg[2], II[-Rg[74]] = II[Rg[1]].length, II[Rg[7]] = [], II[Rg[9]] = Rg[1]), II[Rg[33]] = Rg[1]; II[Rg[33]] < II[-Rg[74]]; II[Rg[33]]++) II[Rg[7]].push(II[Rg[33]] !== Rg[1] && II[Rg[1]][II[Rg[33]]] > II[Rg[1]][II[Rg[33]] - Rg[2]] ? II[Rg[7]][II[Rg[33]] - Rg[2]] + Rg[2] : Rg[2]);
                  for (II[Rg[6]] = II[-Rg[74]] - Rg[2]; II[Rg[6]] >= Rg[1]; II[Rg[6]]--) II[Rg[6]] !== II[-Rg[74]] - Rg[2] && II[Rg[1]][II[Rg[6]]] > II[Rg[1]][II[Rg[6]] + Rg[2]] && (II[Rg[7]][II[Rg[6]]] = Math.max(II[Rg[7]][II[Rg[6]]], II[Rg[7]][II[Rg[6]] + Rg[2]] + Rg[2])), II[Rg[9]] += II[Rg[7]][II[Rg[6]]];
                  return II[Rg[9]]
                }))
              }
              "mMkwKc" in Qg && rI(), FI = typeof JI[Rg[2]] === Rg[111] ? JI[Rg[2]] : -Rg[2]
            } else {
              function mI() {
                function II(...JI) {
                  if (JI[Rg[0]] = Rg[2], !JI[Rg[1]]) return -Rg[2];
                  const iI = II(JI[Rg[1]].left),
                    pI = II(JI[Rg[1]].right),
                    rI = Math.abs(iI - pI);
                  if (iI === 1 / 0 || pI === 1 / 0 || rI > Rg[2]) return 1 / 0;
                  return Math.max(iI, pI) + Rg[2]
                }
                window["__GLOBAL__HELPERS_" + Rg[75]] = {
                  buildCharacterMap: function(II) {
                    const JI = {};
                    for (let iI of II.replace(/[^w]/g, "").toLowerCase()) JI[iI] = JI[iI] + Rg[2] || Rg[2];
                    return JI
                  },
                  isAnagrams: function(...II) {
                    II[Rg[0]] = Rg[7];
                    const JI = buildCharMap(II[Rg[1]]),
                      iI = buildCharMap(II[Rg[2]]);
                    for (let pI in JI)
                      if (JI[pI] !== iI[pI]) return Rg[12];
                    return Object.keys(JI).length !== Object.keys(iI).length ? Rg[12] : Rg[23]
                  },
                  isBalanced: function(...JI) {
                    return JI[Rg[0]] = Rg[2], II(JI[Rg[1]]) !== 1 / 0
                  },
                  getHeightBalanced: II
                }
              }
              "daQEA_" in Qg && mI(), NI = Rg[23]
            }
            return
          }
          const iI = CI[JI[Rg[1]]];
          if (!JI[Rg[2]]) return void(iI && (AI = Rg[23]));
          if (JI[Rg[1]] !== nI) return void(CI[JI[Rg[1]]] = JI[Rg[2]]);
          CI[JI[Rg[1]]] = Rg[23];
          const pI = typeof JI[Rg[2]] === Rg[34] ? JI[Rg[2]] : "" + JI[Rg[2]];
          if (jI[pI]) {
            function EI(...II) {
              II[Rg[0]] = Rg[1]
            }
            "kl0zzE" in Qg && EI()
          } else {
            if ((Rg[1], Ag[Rg[98]])(pI)) {
              function gI() {
                var II;
                Ug(II = function(...JI) {
                  if (Ug(JI[Rg[0]] = Rg[11], JI[Rg[11]] = {}), JI[Rg[1]][JI[Rg[2]] + JI[Rg[7]]] !== Rg[16]) return JI[Rg[1]][JI[Rg[2]] + JI[Rg[7]]];
                  if (JI[Rg[2]] === JI[Rg[7]]) return Rg[23];
                  for (JI[-Rg[45]] = Rg[1]; JI[-Rg[45]] < JI[Rg[2]].length; JI[-Rg[45]]++) JI[Rg[11]][JI[Rg[2]][JI[-Rg[45]]]] === Rg[16] && (JI[Rg[11]][JI[Rg[2]][JI[-Rg[45]]]] = Rg[1]), JI[Rg[11]][JI[Rg[7]][JI[-Rg[45]]]] === Rg[16] && (JI[Rg[11]][JI[Rg[7]][JI[-Rg[45]]]] = Rg[1]), Ug(JI[Rg[11]][JI[Rg[2]][JI[-Rg[45]]]]++, JI[Rg[11]][JI[Rg[7]][JI[-Rg[45]]]]--);
                  for (JI[Rg[6]] in JI[Rg[11]])
                    if (JI[Rg[11]][JI[Rg[6]]] !== Rg[1]) return JI[Rg[1]][JI[Rg[2]] + JI[Rg[7]]] = Rg[12], Rg[12];
                  for (JI[Rg[43]] = Rg[2]; JI[Rg[43]] < JI[Rg[2]].length; JI[Rg[43]]++)
                    if (II(JI[Rg[1]], JI[Rg[2]].substr(Rg[1], JI[Rg[43]]), JI[Rg[7]].substr(Rg[1], JI[Rg[43]])) && II(JI[Rg[1]], JI[Rg[2]].substr(JI[Rg[43]]), JI[Rg[7]].substr(JI[Rg[43]])) || II(JI[Rg[1]], JI[Rg[2]].substr(Rg[1], JI[Rg[43]]), JI[Rg[7]].substr(JI[Rg[7]].length - JI[Rg[43]])) && II(JI[Rg[1]], JI[Rg[2]].substr(JI[Rg[43]]), JI[Rg[7]].substr(Rg[1], JI[Rg[7]].length - JI[Rg[43]]))) return JI[Rg[1]][JI[Rg[2]] + JI[Rg[7]]] = Rg[23], Rg[23];
                  return JI[Rg[1]][JI[Rg[2]] + JI[Rg[7]]] = Rg[12], Rg[12]
                }, console.log((function(...JI) {
                  return JI[Rg[0]] = Rg[7], II({}, JI[Rg[1]], JI[Rg[2]])
                })))
              }
              return "PaCXyo" in Qg && gI(), void(fI = Rg[23])
            }
            if ((Rg[1], Ag[Rg[104]])(pI)) {
              if (bI < 8) Ug(jI[pI] = Rg[23], VI[bI++] = pI, oI ||= (Rg[1], Ag[Rg[85]])(pI));
              else if (!oI && (Rg[1], Ag[Rg[85]])(pI)) {
                function wI(...II) {
                  var JI;
                  Ug(II[Rg[0]] = Rg[1], JI = function(...II) {
                    Ug(II[Rg[0]] = Rg[2], this.capacity = II[Rg[1]], this.length = Rg[1], this.map = {}, this.head = Rg[17], this.tail = Rg[17])
                  }, JI.prototype.get = function(...II) {
                    var JI;
                    return Ug(II[Rg[0]] = Rg[2], JI = this.map[II[Rg[1]]]), JI ? (this.remove(JI), this.insert(JI.key, JI.val), JI.val) : -Rg[2]
                  }, JI.prototype.put = function(II, JI) {
                    this.map[II] ? (this.remove(this.map[II]), this.insert(II, JI)) : this.length === this.capacity ? (this.remove(this.head), this.insert(II, JI)) : (this.insert(II, JI), this.length++)
                  }, JI.prototype.remove = function(...II) {
                    Ug(II[Rg[0]] = Rg[2], II[Rg[86]] = II[Rg[1]].prev, II[Rg[42]] = II[Rg[1]].next), II[Rg[42]] && (II[Rg[42]].prev = II[Rg[86]]), II[Rg[86]] && (II[Rg[86]].next = II[Rg[42]]), this.head === II[Rg[1]] && (this.head = II[Rg[42]]), this.tail === II[Rg[1]] && (this.tail = II[Rg[86]]), delete this.map[II[Rg[1]].key]
                  }, JI.prototype.insert = function(...II) {
                    Ug(II[Rg[0]] = Rg[7], II[Rg[7]] = new List(II[Rg[1]], II[Rg[2]]), this.tail ? (this.tail.next = II[Rg[7]], II[Rg[7]].prev = this.tail, this.tail = II[Rg[7]]) : (this.tail = II[Rg[7]], this.head = II[Rg[7]]), this.map[II[Rg[1]]] = II[Rg[7]])
                  }, console.log(JI))
                }
                "UNSvAi1" in Qg && wI(), Ug(jI[pI] = Rg[23], VI[8 - Rg[2]] = pI, oI = Rg[23])
              }
            } else GI < 4 && Ug(jI[pI] = Rg[23], WI[GI++] = pI)
          }
        },
        tI = (Rg[1], bg[Rg[95]])(II),
        SI = tI ? tI.replaced : (() => {
          try {
            return rI[II]
          } catch {
            return Rg[16]
          }
        })();
      if (cI((() => {
          rI[II] = sI
        })), typeof SI === Rg[87] + Rg[88]) {
        const II = SI;
        cI((() => {
          II(sI)
        }))
      }
      if (tI) {
        const JI = tI.reports;
        cI((() => {
          for (const iI in JI)(Rg[1], sm[Rg[89]])(sm[Rg[90]], JI, [iI]) && iI !== II && sI(iI, JI[iI])
        }))
      }
      const TI = tI ? Rg[7] : Rg[2];
      let dI = Rg[12];
      const aI = (...JI) => (JI[Rg[0]] = Rg[1], NI ? Rg[23] : (Ug(JI[Rg[3]] = Rg[12], dI = !cI((() => {
          JI[Rg[3]] = rI[II] !== sI
        }))), JI[Rg[3]])),
        OI = hI(((...JI) => {
          JI[Rg[0]] = Rg[1];
          const iI = (Rg[1], sm.P)(rI, II);
          return (iI === Rg[17] || iI === void Rg[1] ? void Rg[1] : iI.configurable) !== Rg[12] || typeof iI[Rg[115]] !== Rg[87] + Rg[88] || FI !== TI
        })),
        YI = {},
        RI = () => {
          try {
            return navigator[Rg[108] + "tSub"]
          } catch {
            return YI
          }
        },
        QI = RI(),
        UI = iI,
        lI = UI === Rg[17] ? ((...II) => {
          II[Rg[0]] = Rg[1];
          const JI = Rg[21];
          Ug(II[-Rg[68]] = Rg[12], II[-Rg[91]] = JI - Rg[2]);
          const iI = TextDecoder[Rg[92] + Rg[93]][Rg[94]],
            pI = function() {
              II[-Rg[91]]++, II[-Rg[91]] === JI && (sg((() => eI(Rg[12], Rg[23]))) && (II[-Rg[68]] = Rg[23]), II[-Rg[91]] = Rg[1]);
              for (var pI = arguments[Rg[0]], rI = new Array(pI), mI = Rg[1]; mI < pI; mI++) rI[mI] = arguments[mI];
              return (Rg[1], sm[Rg[89]])(iI, this, rI)
            };
          return cI((() => {
            TextDecoder[Rg[92] + Rg[93]][Rg[94]] = pI
          })), () => II[-Rg[68]] ? Rg[7] : Sg((() => TextDecoder[Rg[92] + Rg[93]][Rg[94]] !== pI ? Rg[31] : Rg[1]))
        })() : () => Sg((() => UI[Rg[106] + Rg[107]]())),
        vI = (Rg[1], ei[Rg[95]])(),
        zI = (Rg[1], sm[Rg[73]])(Rg[17]),
        BI = (Rg[1], sm[Rg[73]])(Rg[17]);
      let IJ = Rg[1],
        JJ = Rg[1],
        iJ = Rg[1];
      const pJ = (Rg[1], sm[Rg[73]])(Rg[17]),
        rJ = (Rg[1], sm[Rg[73]])(Rg[17]);
      let mJ = Rg[17],
        EJ = (Rg[1], sm[Rg[73]])(Rg[17]);
      const gJ = (II, JI) => {
          Ug(zI[IJ] = II, BI[IJ] = JI, IJ++)
        },
        wJ = (...II) => (Ug(II[Rg[0]] = Rg[2], II[Rg[2]] = Rg[16]), (II[Rg[2]] = (BI[II[Rg[1]]] ? rJ : pJ)[zI[II[Rg[1]]]]) !== Rg[17] && II[Rg[2]] !== void Rg[1] ? II[Rg[2]] : -Rg[2]),
        MJ = (Rg[1], sm[Rg[18]])("d2lvNjQz"),
        uJ = (Rg[1], sm[Rg[18]])("amtsa2plZndu"),
        xJ = [
          [(Rg[1], sm[Rg[18]])("aW9qZndlODNq"), "2"],
          [(Rg[1], sm[Rg[18]])("a3Bq"), "4"],
          [(Rg[1], sm[Rg[18]])("dXJocmZm"), "5"]
        ],
        kJ = [
          [(Rg[1], sm[Rg[18]])(Rg[97] + Rg[96]), Rg[85]],
          [(Rg[1], sm[Rg[18]])(Rg[97] + "w="), Rg[73]]
        ],
        eJ = (Rg[1], sm[Rg[18]])("eTR5bnM="),
        PJ = (Rg[1], sm[Rg[18]])("aHRleWpldA=="),
        DJ = (Rg[1], sm[Rg[18]])("c2RmbGpneGxmY2pr"),
        LJ = [
          [(Rg[1], sm[Rg[18]])("a3NhZmR1"), Rg[18]],
          [(Rg[1], sm[Rg[18]])("ZGZnYWFzZGFz"), Rg[98]],
          [DJ, Rg[100]],
          [(Rg[1], sm[Rg[18]])("bGFzZWRraGFz"), Rg[44]],
          [(Rg[1], sm[Rg[18]])("cW16ZjhrM24="), Rg[3]]
        ],
        XJ = [
          [eJ, Rg[116]],
          [PJ, Rg[117]],
          [(Rg[1], sm[Rg[18]])("bmI3ZnEy"), Rg[42]]
        ],
        HJ = (Rg[1], sm[Rg[18]])("bGtxM20="),
        qJ = (Rg[1], sm[Rg[18]])("bWtxN3" + Rg[96]),
        hJ = ["mk:tw", "mk:jf"],
        ZJ = ((...II) => {
          II[Rg[0]] = Rg[1];
          try {
            return II[-Rg[99]] = Rg[16], (II[-Rg[99]] = rI[(Rg[1], sm[Rg[18]])("V2ViU29ja2V0")]) === Rg[17] || II[-Rg[99]] === void Rg[1] ? void Rg[1] : II[-Rg[99]][Rg[92] + Rg[93]]
          } catch {
            return Rg[16]
          }
        })(),
        KJ = ["send", "close", "addEventListener", "removeEventListener", Rg[103] + Rg[102] + Rg[100]],
        yJ = ["onmessage", "onopen", "onclos" + Rg[26], "onerro" + Rg[18]];
      let cJ = Rg[12];
      const nJ = (...II) => {
          II[Rg[0]] = Rg[1];
          const iI = JI();
          iI === Rg[17] || cJ || (cJ = hI((() => {
            if (ZJ !== Rg[16] && (Rg[1], sm.S)(iI) !== ZJ) return Rg[23];
            for (let II = Rg[1]; II < KJ[Rg[0]]; II++)
              if ((Rg[1], sm[Rg[89]])(sm[Rg[90]], iI, [KJ[II]])) return Rg[23];
            for (let II = Rg[1]; II < yJ[Rg[0]]; II++)
              if (iI[yJ[II]] !== Rg[17] && iI[yJ[II]] !== Rg[16]) return Rg[23];
            return Rg[12]
          })))
        },
        CJ = (Rg[1], sm[Rg[18]])("RXZlbnQ=");
      let FJ = rp[Rg[101]][Rg[126]],
        NJ = Rg[1];
      const AJ = () => NJ++ === Rg[6] ? (NJ = Rg[1], eI(Rg[12]) ? rp[Rg[114]].CheckFuncHit : Rg[1]) : Rg[1],
        VJ = (Rg[1], sm[Rg[73]])(Rg[17]),
        bJ = pI[Rg[0]];
      for (let wI = Rg[1]; wI < bJ; wI++) {
        const II = (Rg[1], sm[Rg[89]])(sm.ib, pI, [wI]);
        VJ[wI] = II >= 99 && II <= 122 ? II : Rg[1]
      }
      const WJ = (...II) => {
          return II[Rg[0]] = Rg[7], typeof II[Rg[1]] === Rg[87] + Rg[88] && (Rg[1], sm[Rg[89]])(sm.$, II[Rg[2]], [(JI = II[Rg[1]], (0, sm.k)(sm.z, JI, []))]) !== Rg[17];
          var JI
        },
        GJ = new RegExp("^function dispatchEvent\\(\\) \\{\\s*\\[native code\\]\\s*\\}$", ""),
        jJ = new RegExp("^function now\\(\\) \\{\\s*\\[native code\\]\\s*\\}$", ""),
        oJ = [
          [ag["Dispat" + Rg[102] + Rg[100]], () => !WJ(EventTarget[Rg[92] + Rg[93]][Rg[103] + Rg[102] + Rg[100]], GJ)],
          [ag.PerformanceNow, () => !WJ(performance[Rg[105]], jJ)],
          [ag["DateNo" + Rg[104]], () => !WJ(Date[Rg[105]], jJ)]
        ],
        fJ = (Rg[1], sm[Rg[73]])(Rg[17]);
      let sJ = Rg[1];
      const tJ = (Rg[1], sm[Rg[73]])(Rg[17]),
        SJ = {
          stackCheck: (...II) => {
            Ug(II[Rg[0]] = Rg[1], II[Rg[3]] = Rg[17]);
            const JI = sg((() => (II[Rg[3]] = kI(Rg[23]), II[Rg[3]] !== Rg[17])));
            return II[Rg[3]] !== Rg[17] && PI === Rg[17] && (PI = (Rg[1], og[Rg[18]])(II[Rg[3]][Rg[35]], II[Rg[3]][Rg[36]])), JI
          },
          [Rg[106] + Rg[107]]: (...II) => {
            II[Rg[0]] = Rg[1];
            const JI = lI();
            if (JI === Rg[7]) return Rg[7];
            if (CI[MJ]) return Rg[11];
            const iI = Sg((() => rI[uJ] ? Rg[5] : Rg[1]));
            return iI !== Rg[1] ? iI === Rg[5] ? Rg[5] : Rg[1] : JI === tg ? Rg[1] : JI === Rg[31] ? Rg[31] : (KI(), pI = Function[Rg[92] + Rg[93]], mI = Rg[113], EI = (...II) => (II[Rg[0]] = Rg[2], II[Rg[1]].writable !== Rg[23]), sg((() => {
              const II = Object.getOwnPropertyDescriptor(pI, mI);
              return void 0 !== II && EI(II)
            })) ? Rg[67] : Rg[1]);
            var pI, mI, EI
          },
          indexPassReplaced: aI,
          [Rg[108] + "tSubChanged"]: () => {
            if (QI === YI || dI) return Rg[12];
            const II = RI();
            return II !== YI && II !== QI
          },
          held: (...II) => {
            Ug(II[Rg[0]] = Rg[1], II[Rg[3]] = bJ);
            for (let JI = Rg[1]; JI < oJ[Rg[0]] + sJ; JI++) {
              const iI = JI < oJ[Rg[0]] ? oJ[JI] : fJ[JI - oJ[Rg[0]]];
              iI[Rg[1]] < II[Rg[3]] && hI(iI[Rg[2]]) && (II[Rg[3]] = iI[Rg[1]])
            }
            return II[Rg[3]] < bJ ? VJ[II[Rg[3]]] : Rg[1]
          },
          uu: () => vI ? ei[Rg[100]] : 8,
          [Rg[109] + Rg[110] + "Subs"]: (...II) => {
            II[Rg[0]] = Rg[1];
            const JI = wI[Rg[85]].lL[Rg[109] + Rg[110]];
            return typeof JI === Rg[111] && JI > Rg[1] ? JI > Rg[112] ? Rg[112] : JI : Rg[1]
          },
          ["getCom" + Rg[131]]: (...II) => {
            Ug(II[Rg[0]] = Rg[1], II[-Rg[124]] = Rg[16], IJ = Rg[1]);
            for (let iI = Rg[1]; iI < bI; iI++) gJ(VI[iI], Rg[23]);
            for (let iI = Rg[1]; iI < xJ[Rg[0]]; iI++) CI[xJ[iI][Rg[1]]] && gJ(xJ[iI][Rg[2]], Rg[23]);
            const JI = Sg((() => fg(atob[Rg[113]](), uI) ? Rg[1] : Rg[2]));
            JI === Rg[2] && gJ(Rg[114], Rg[23]), KI();
            const pI = JI === tg ? tg : Sg(((...II) => {
              II[Rg[0]] = Rg[1];
              const JI = Object.getOwnPropertyDescriptor(window, "atob");
              return JI === Rg[16] ? tg : JI[Rg[115]] !== Rg[16] ? Rg[2] : Rg[1]
            }));
            pI === Rg[2] && gJ(Rg[8], Rg[23]);
            const rI = pI === tg;
            for (let iI = Rg[1]; iI < kJ[Rg[0]] && !rI; iI++) CI[kJ[iI][Rg[1]]] && gJ(kJ[iI][Rg[2]], Rg[23]);
            const mI = IJ > bI;
            II[Rg[2]] = Rg[17], bI === Rg[1] && (GI > Rg[1] ? II[Rg[2]] = WI[Rg[1]] : fI ? II[Rg[2]] = "fp" : mI || (II[Rg[2]] = CI[eJ] ? Rg[116] : CI[PJ] ? Rg[117] : Rg[17]));
            for (let iI = Rg[1]; iI < LJ[Rg[0]] && !rI; iI++) CI[LJ[iI][Rg[1]]] && gJ(LJ[iI][Rg[2]], Rg[23]);
            const EI = IJ,
              gI = (Rg[1], jg[Rg[26]])(),
              wI = gI !== Rg[17] && (Rg[1], QJ[Rg[118]])(gI);
            wI && !rI && gJ(gI, Rg[12]), OI && gJ("ix", Rg[12]), AI && gJ("il", Rg[12]);
            for (let iI = Rg[1]; iI < GI; iI++) gJ(WI[iI], Rg[23]);
            for (let iI = Rg[1]; iI < XJ[Rg[0]]; iI++) CI[XJ[iI][Rg[1]]] && gJ(XJ[iI][Rg[2]], Rg[23]);
            CI[HJ] && gJ("mk:lk", Rg[23]);
            const MI = ((...II) => {
              II[Rg[0]] = Rg[2];
              for (let JI = Rg[1]; JI < hJ[Rg[0]]; JI++)
                if (II[Rg[1]] === hJ[JI]) return hJ[JI];
              return Rg[17]
            })(CI[qJ]);
            if (MI !== Rg[17] && gJ(MI, Rg[23]), iI !== Rg[17] && yI(iI.emitReplaced) === Rg[23] && gJ("mk:em", Rg[23]), cJ && gJ("3s", Rg[12]), sm.cb && gJ("3b", Rg[12]), KI(), ZI && gJ("3d", Rg[12]), rI && gJ("3g", Rg[12]), gI === Rg[17] || wI || gJ(gI, Rg[12]), PI !== Rg[17] && gJ(PI, Rg[12]), qI === Rg[17] && iI !== Rg[17]) {
              const II = yI(iI[Rg[106] + "mMeshHitStac" + Rg[89]]);
              typeof II === Rg[34] && (qI = (Rg[1], og[Rg[8]])(II, xI, xI[Rg[0]] - Rg[2]))
            }
            qI !== Rg[17] && gJ(qI, Rg[12]), DI === Rg[17] && ei[Rg[26]] !== Rg[17] && Ug(DI = (Rg[1], og[Rg[9]])(ei[Rg[26]]), LI = (Rg[1], og[Rg[26]])(ei[Rg[26]], yI((() => ei[Rg[42]] === Rg[17] ? Rg[17] : (Rg[1], sm[Rg[119]])(ei[Rg[42]]))))), DI !== Rg[17] && gJ(DI, Rg[12]), LI !== Rg[17] && gJ(LI, Rg[12]), XI === Rg[17] && typeof ei[Rg[85]] === Rg[34] && Ug(XI = (Rg[1], og.n)(ei[Rg[85]]), HI = (Rg[1], og[Rg[85]])(ei[Rg[85]], yI((() => ei[Rg[120]] === Rg[17] ? Rg[17] : (Rg[1], sm[Rg[119]])(ei[Rg[120]]))))), XI !== Rg[17] && gJ(XI, Rg[12]), HI !== Rg[17] && gJ(HI, Rg[12]);
            const kI = (Rg[1], og[Rg[118]])(ei[Rg[8]], ei[Rg[121]]);
            if (kI !== Rg[17] && gJ(kI, Rg[12]), IJ === Rg[1]) return Rg[17];
            if (II[Rg[2]] === Rg[17] && BI[Rg[1]] && !(Rg[1], Ag[Rg[85]])(zI[Rg[1]]))
              for (let iI = Rg[2]; iI < EI; iI++)
                if (BI[iI] && (Rg[1], Ag[Rg[85]])(zI[iI])) {
                  const II = zI[iI];
                  for (let JI = iI; JI > Rg[1]; JI--) Ug(zI[JI] = zI[JI - Rg[2]], BI[JI] = BI[JI - Rg[2]]);
                  Ug(zI[Rg[1]] = II, BI[Rg[1]] = Rg[23]);
                  break
                } if (Ug(II[Rg[122]] = Rg[1], II[-Rg[74]] = II[Rg[2]] === Rg[17] ? Rg[1] : EI), II[-Rg[74]] > Rg[1] && gI !== Rg[17] && wI && !rI) {
              for (let JI = II[-Rg[74]]; JI > Rg[1]; JI--) Ug(zI[JI] = zI[JI - Rg[2]], BI[JI] = BI[JI - Rg[2]]);
              Ug(zI[Rg[1]] = gI, BI[Rg[1]] = Rg[12], II[Rg[122]] = Rg[2], II[-Rg[74]]++)
            }
            if (II[Rg[123]] = Rg[1], JJ++ % Rg[7] === Rg[2])
              for (let iI = Rg[2]; iI < IJ; iI++) wJ(iI) < wJ(II[Rg[123]]) && (II[Rg[123]] = iI);
            const eI = zI[II[Rg[123]]];
            (BI[II[Rg[123]]] ? rJ : pJ)[eI] = iJ++;
            const hI = II[Rg[123]] >= II[Rg[122]] && II[Rg[123]] < II[-Rg[74]];
            if (!BI[II[Rg[123]]] || eI === II[Rg[2]] || II[Rg[123]] === Rg[1] && !hI) return eI === Rg[100] ? (Rg[1], Ag.J)(CI[DJ], Ag[Rg[26]]) : eI;
            const cI = (II[-Rg[124]] = II[Rg[2]]) !== Rg[17] && II[-Rg[124]] !== void Rg[1] ? II[-Rg[124]] : zI[Rg[1]];
            return cI !== mJ && Ug(mJ = cI, EJ = (Rg[1], sm[Rg[73]])(Rg[17])), EJ[eI] ??= (Rg[1], Ag[Rg[125]])(eI, cI)
          }
        };
      let TJ = rp[Rg[101]][Rg[126]];
      const dJ = () => FJ !== rp[Rg[101]][Rg[126]] ? FJ : TJ;
      let aJ = Rg[1],
        OJ = Rg[7],
        YJ = Rg[1],
        RJ = Rg[1];
      return {
        checks: SJ,
        checkEvent: (...II) => {
          II[Rg[0]] = Rg[2];
          try {
            const JI = rI[CJ];
            if (typeof JI === Rg[87] + Rg[88] && !(II[Rg[1]] instanceof JI) && !(Rg[1], sm[Rg[125]])(II[Rg[1]])) return FJ = rp[Rg[101]].NotEvent, Rg[1];
            if (II[Rg[1]].isTrusted === Rg[12]) return Rg[1];
            let iI = Rg[1];
            for (const pI in II[Rg[1]]) iI++;
            return iI < Rg[50] ? (FJ = rp[Rg[101]]["FewPropertie" + Rg[98]], Rg[1]) : AJ()
          } catch {}
          return Rg[1]
        },
        checkPadCall: () => {
          try {
            return AJ()
          } catch {
            return Rg[1]
          }
        },
        usedProp: dJ,
        watchHeld: (...II) => {
          Ug(II[Rg[0]] = Rg[7], II[Rg[3]] = Rg[16]);
          const JI = cI((() => {
              II[Rg[3]] = II[Rg[2]]()
            })),
            iI = II[Rg[1]] in tJ ? tJ[II[Rg[1]]] : tJ[II[Rg[1]]] = sJ++;
          fJ[iI] = [II[Rg[1]], () => !JI || II[Rg[2]]() !== II[Rg[3]]]
        },
        Tx: (...II) => {
          II[Rg[0]] = Rg[1];
          const JI = aI();
          return ((...II) => {
            if (Ug(II[Rg[0]] = Rg[2], II[Rg[67]] = Rg[16], II[-Rg[43]] = Rg[16]), iI !== Rg[17]) {
              const JI = yI(iI.Xg),
                pI = "v3" === JI ? Rg[11] : "v5" === JI ? Rg[6] : "v6" === JI ? Rg[31] : Rg[7];
              pI !== Rg[7] && (OJ = pI);
              const rI = yI(iI["inbuil" + Rg[129] + Rg[130]]);
              typeof rI === Rg[111] && rI >= Rg[1] && rI <= Rg[127] && (rI | Rg[1]) === rI && (YJ = rI), Ug(II[Rg[67]] = yI(iI.reflectApplyHit), II[-Rg[43]] = yI(iI.definerHit))
            }
            const JI = II[Rg[1]] ? Rg[55] : "11" === II[-Rg[43]] ? Rg[127] : "13" === II[-Rg[43]] ? 13 : II[Rg[67]] !== Rg[16] && II[Rg[67]] !== Rg[17] ? Rg[7] : "10" === II[-Rg[43]] ? Rg[50] : "12" === II[-Rg[43]] ? Rg[53] : Rg[1];
            JI !== Rg[1] && (RJ = JI)
          })(JI), aJ++ % 10 === Rg[1] && (nJ(), sg((() => !fg(rI[mI][Rg[113]][Rg[113]](), uI))) && (TJ = TJ === rp[Rg[101]][Rg[128]] ? rp[Rg[101]][Rg[128]] : rp[Rg[101]].Fr), sg((() => !fg(rI[mI][Rg[113]](), uI))) && (TJ = rp[Rg[101]][Rg[128]])), {
            flags: JI ? rp[Rg[114]].Butto : Rg[1],
            values: [
              [rp[Rg[121]].PhysicsVersion, OJ],
              [rp[Rg[121]]["Inbuil" + Rg[129] + Rg[130]], YJ],
              [rp[Rg[121]]["AltCom" + Rg[131]], RJ],
              [rp[Rg[121]]["ProbeUsedPro" + Rg[85]], dJ()]
            ]
          }
        }
      }
    };
    const lg = "[bloxd-wasm-client]";
    (0, vi.o)(bE.A);
    const vg = "bloxdWasmDownloadFailed",
      zg = qp.c,
      Bg = "boot",
      Iw = "playSources",
      Jw = "wasmBuild",
      iw = "bloxd-wasm-playable-legacy",
      pw = 1048576,
      rw = 8 * pw,
      mw = 1006,
      Ew = 1e3,
      gw = "You lost connection to the server.",
      ww = "general:lostConnection",
      Mw = 1048576,
      uw = 5e3,
      xw = 100,
      kw = [2e3, 1e4, 3e4],
      ew = 3e4,
      Pw = 1500;
    let Dw = null,
      Lw = null,
      Xw = !1,
      Hw = !1,
      qw = !1,
      hw = null,
      Zw = null,
      Kw = null,
      yw = null,
      nw = null,
      Cw = null,
      Fw = null;
    const Nw = new class {
      constructor(II, JI) {
        let iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => performance.now();
        this.master = II, this.soundOn = JI, this.now = iI, this.player = null, this.local = [], this.stopped = !1
      }
      get loaded() {
        return null !== this.player
      }
      get queued() {
        return this.local.length
      }
      preload(II) {
        var JI;
        this.stopped || (null === (JI = this.player) || void 0 === JI || JI.preload(II))
      }
      endSession() {
        var II, JI;
        null === (II = this.player) || void 0 === II || II.liftMuffle(), null === (JI = this.player) || void 0 === JI || JI.cancelPreload(), this.freeSounds()
      }
      freeSounds() {
        var II;
        null === (II = this.player) || void 0 === II || II.freeSoundsAfterGame()
      }
      load(II) {
        if (null !== this.player || this.stopped) return;
        this.player = II, II.setMaster(this.master, this.soundOn);
        const JI = this.now(),
          iI = this.local;
        this.local = [];
        for (const rI of iI)
          if (!(rI.stopped || !rI.loop && JI - rI.at >= 300)) try {
            this.start(rI, II, JI)
          } catch (pI) {
            console.error("[bloxd-wasm-client] a queued sound wouldn't start", pI)
          }
      }
      start(II, JI, iI) {
        const {
          name: pI,
          pos: rI,
          ear: mI,
          maxHearDist: EI,
          refDistance: gI,
          loop: wI,
          fade: MI
        } = II, uI = JI.playGame(pI, Ip(II, iI), rI, mI, EI, gI, wI);
        if (II.sound = uI, 1 !== II.rate && uI.rate(II.rate), null !== II.panner && uI.setPannerAttr(II.panner), null !== II.moved && uI.setPosition(II.moved), null !== II.muffle && uI.setMuffle(II.muffle), null !== MI && iI - MI.at < MI.ms) {
          const JI = Bi(this.master);
          JI > 0 ? uI.fade(0, II.volume * JI, MI.at + MI.ms - iI) : uI.setRelativeVolume(II.volume)
        }
      }
      onAudioEvent(II, JI, iI, pI) {
        var rI, mI;
        return null === (rI = null === (mI = this.player) || void 0 === mI ? void 0 : mI.onAudioEvent(II, JI, iI, pI)) || void 0 === rI || rI
      }
      applyListener(II) {
        var JI;
        null === (JI = this.player) || void 0 === JI || JI.applyListener(II)
      }
      playGame(II, JI, iI, pI, rI, mI, EI) {
        if (this.stopped) return zi.b;
        if (this.player) return this.player.playGame(II, JI, iI, pI, rI, mI, EI);
        const gI = this.now();
        this.local = this.local.filter((II => !II.stopped && (II.loop || gI - II.at < 300)));
        const wI = {
          name: II,
          volume: Bi(JI),
          fade: null,
          pos: iI && [iI[0], iI[1], iI[2]],
          ear: pI && [pI[0], pI[1], pI[2]],
          maxHearDist: rI,
          refDistance: mI,
          loop: EI,
          rate: 1,
          panner: null,
          moved: null,
          muffle: null,
          at: gI,
          stopped: !1,
          sound: null
        };
        this.local.push(wI);
        const MI = {
          stop: () => {
            var II;
            return wI.stopped = !0, null === (II = wI.sound) || void 0 === II || II.stop(), MI
          },
          fade: (II, JI, iI) => {
            if (wI.sound) return wI.sound.fade(II, JI, iI), MI;
            const pI = Bi(this.master),
              rI = Bi(pI > 0 ? JI / pI : JI > 0 ? wI.volume : 0),
              mI = this.now(),
              EI = Ip(wI, mI);
            return wI.volume = rI, wI.fade = iI > 0 && EI !== rI ? {
              from: EI,
              at: mI,
              ms: iI
            } : null, MI
          },
          rate: II => (wI.sound ? wI.sound.rate(II) : wI.rate = II, MI),
          getVolume: () => wI.sound ? wI.sound.getVolume() : wI.volume * Bi(this.master),
          getRelativeVolume: () => wI.sound ? wI.sound.getRelativeVolume() : wI.volume,
          setRelativeVolume: II => (wI.sound ? wI.sound.setRelativeVolume(II) : (wI.volume = Bi(II), wI.fade = null), MI),
          setPannerAttr: II => (wI.sound ? wI.sound.setPannerAttr(II) : wI.panner = {
            ...II
          }, MI),
          setPosition: II => (wI.sound ? wI.sound.setPosition(II) : wI.moved = [II[0], II[1], II[2]], MI),
          setMuffle: II => (wI.sound ? wI.sound.setMuffle(II) : wI.muffle = II, MI)
        };
        return MI
      }
      setMaster(II, JI) {
        var iI;
        this.master = II, this.soundOn = JI, null === (iI = this.player) || void 0 === iI || iI.setMaster(II, JI)
      }
      stop() {
        var II;
        this.stopped = !0, null === (II = this.player) || void 0 === II || II.stopAll();
        for (const JI of this.local) JI.stopped = !0;
        this.local = []
      }
      resume() {
        this.stopped = !1
      }
    }((0, Pi.c)(), !0);
    let Aw = {
        wasm: "unknown",
        client: String(tJ.c)
      },
      Vw = null,
      bw = !1,
      Ww = () => {};

    function Gw() {
      return new Promise((II => {
        Ww = JI => {
          bw = !0, II(JI)
        }
      }))
    }
    let jw = Gw(),
      ow = () => {};
    const fw = new Promise((II => {
      ow = II
    }));
    let sw, tw = null,
      Sw = null,
      Tw = null,
      dw = null;
    const aw = function(II) {
      let {
        load: JI,
        coreReady: iI,
        prestartWorldgen: pI,
        markLoaded: rI
      } = II;
      const mI = new Set,
        EI = function(II, iI) {
          let pI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !0;
          return JI(II).then((() => {
            pI() && rI({
              atMs: performance.now(),
              by: iI
            })
          }))
        };
      return {
        ahead: (II, JI) => {
          const rI = EI(II, "ahead", JI);
          mI.add(rI), rI.catch((() => {})).finally((() => {
            mI.delete(rI)
          })), iI().then((iI => {
            null !== iI && JI() && pI(II)
          }))
        },
        forJoin: II => {
          const JI = EI(II, "join");
          return 0 === mI.size ? JI : JI.catch((() => EI(II, "join")))
        }
      }
    }({
      load: II => (0, BI.q)(Nw, II),
      coreReady: () => jw,
      prestartWorldgen: Ow,
      markLoaded: DI.r
    });

    function Ow(II) {
      var JI;
      (function(II) {
        const JI = (0, Pp.Xb)(II);
        return "greenville" === JI ? !(0, Pp.Rb)(II) : "classic" !== JI ? yg.has(JI) : !(0, SJ.k)(II) && !cg.has((0, Pp.Rb)(II))
      })(II) && (null === (JI = Tw) || void 0 === JI || JI.prestart())
    }
    let Yw = null,
      Rw = null,
      Qw = null,
      Uw = null,
      lw = null,
      vw = null,
      zw = null,
      Bw = null,
      IM = null,
      JM = null,
      iM = null,
      pM = null,
      rM = null,
      mM = null,
      EM = null,
      gM = !1,
      wM = null,
      MM = null;
    async function uM() {
      const II = MM;
      if (null !== II) try {
        var JI, iI;
        await II.ensure(null !== (JI = null === (iI = wM) || void 0 === iI ? void 0 : iI.joinedGlLook()) && void 0 !== JI ? JI : "classic")
      } catch (pI) {
        throw new BI.c(pI)
      }
    }
    const xM = new Set,
      kM = new Set;

    function eM(II) {
      if (!xM.has(II)) {
        xM.add(II);
        for (const iI of kM) try {
          iI(II)
        } catch (JI) {
          console.error(`${lg} a startup listener threw`, JI)
        }
      }
    }

    function PM(II) {
      gM = !0, II.isStopped || eM("texturesIn")
    }
    let DM = 1,
      LM = -1 / 0;
    const XM = 1 << 25;
    let HM = -1 / 0,
      qM = -1 / 0,
      hM = !1,
      ZM = null,
      KM = !1,
      yM = !1,
      cM = 0,
      nM = 0,
      CM = null,
      FM = !1;
    const NM = {
      dropped: -1 / 0,
      pause: -1 / 0,
      backlog: -1 / 0
    };
    let AM = 0,
      VM = 0,
      bM = null,
      WM = null,
      GM = null,
      jM = null;
    const oM = new WeakMap;
    let fM = null,
      sM = null,
      tM = !1,
      SM = null,
      TM = null,
      dM = null,
      aM = null,
      OM = null,
      YM = null,
      RM = 0;
    const QM = new Set;
    let UM = 0,
      lM = 0,
      vM = 0,
      zM = null,
      BM = null,
      Iu = null,
      Ju = null,
      iu = -1 / 0,
      pu = -1 / 0,
      ru = null;
    const mu = new Set;
    let Eu = !1,
      gu = null;
    const wu = new Map,
      Mu = new Set;
    let uu = !1,
      xu = null;
    const ku = {
      adapter: null,
      boundAtMs: null,
      indirectHangs: null,
      restoresSkipped: null
    };
    let eu = null,
      Pu = !1,
      Du = II => (II[0] !== Jg.d.Board && II[0] !== Jg.d.Leaderboard || (Pu = !0), [0, 0]),
      Lu = () => {},
      Xu = () => {},
      Hu = null,
      qu = null;
    const hu = new class {
      constructor(II) {
        this.reached = II, this.next = 1
      }
      observe(II) {
        if (!(II < this.next)) {
          for (; this.next <= II;) this.next *= 2;
          this.reached(II)
        }
      }
    }((II => {
      console.warn(`${lg} chunk cancels from the server this session: ${II}`)
    }));
    let Zu = 1,
      Ku = null,
      yu = null,
      cu = null,
      nu = null,
      Cu = null,
      Fu = null,
      Nu = null,
      Au = null,
      Vu = null,
      bu = !1,
      Wu = !1,
      Gu = 0;
    const ju = new class {
      constructor() {
        this.join = null, this.marked = 0
      }
      take(II, JI) {
        let {
          activated: iI,
          joining: pI,
          joined: rI
        } = JI;
        if (null !== iI && iI !== this.join && (this.join = iI, this.marked = 0), null === this.join || (null === pI ? !rI : pI !== this.join)) return 0;
        const mI = II & xr & ~this.marked;
        return this.marked |= mI, mI
      }
    };
    let ou = null,
      fu = !1,
      su = null,
      tu = null;
    const Su = new Mr.b(new yp.b),
      Tu = new ur.d(new yp.b, {
        request: II => requestAnimationFrame(II),
        cancel: II => {
          cancelAnimationFrame(II)
        }
      }, (() => {
        au && (document.removeEventListener("visibilitychange", xe), window.removeEventListener("pagehide", ke))
      }));
    let du = !1,
      au = !1,
      Ou = "",
      Yu = null;
    const Ru = new class {
      constructor(II) {
        this.game = null, this.firstSeen = void 0, this.firstSeen = !II
      }
      get watching() {
        return null !== this.game
      }
      joined(II) {
        this.firstSeen ? II !== this.game && (this.game = null) : null !== II && (this.firstSeen = !0, this.game = II)
      }
      frame(II, JI) {
        const iI = this.game;
        return null === iI ? null : II === iI ? (this.game = null, null) : function(II) {
          const JI = mp.V.PlayerBound | mp.Y.PlayerChunk;
          return (II & JI) === JI
        }(JI) ? (this.game = null, iI) : null
      }
    }(kr.g);
    let Qu = null,
      Uu = !1,
      lu = !1;
    const vu = new class {
        constructor(II) {
          let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ai.h;
          this.Mx = II, this.hidden = JI, this.countdown = null, this.stuckJoins = 0, this.stuck = null, this.restoringShown = !1, this.published = null
        }
        join(II) {
          this.end(), this.countdown = new ai.c(15e3, (() => {
            this.countdown = null, this.stuckJoins++, this.show(this.stuckJoins > 2 ? "reload" : "retry")
          }), (() => this.hidden() || !II()))
        }
        shown() {
          this.stuckJoins = 0, this.end()
        }
        end() {
          var II;
          null === (II = this.countdown) || void 0 === II || II.stop(), this.countdown = null, this.show(null)
        }
        restoring(II) {
          this.restoringShown = II, this.show(this.stuck)
        }
        show(II) {
          this.stuck = II;
          const JI = this.restoringShown ? null : II;
          JI !== this.published && (this.published = JI, this.Mx(JI))
        }
      }((II => {
        wI.p.Mx(DI.e, II)
      })),
      zu = new class {
        constructor(II) {
          this.Mx = II, this.lossPending = !1, this.undrawnSinceMs = null, this.lastFrameMs = 0, this.shown = !1, this.held = !1, this.watched = new WeakSet
        }
        isShown() {
          return this.shown
        }
        deviceLost() {
          this.lossPending = !0
        }
        watch(II, JI) {
          this.watched.has(II) || (this.watched.add(II), II.addEventListener("webglcontextlost", (() => {
            JI() && this.deviceLost()
          })), II.addEventListener("webglcontextrestored", (() => {
            JI() && (this.lossPending = !1)
          })))
        }
        frame(II, JI, iI) {
          (0, Ki.d)(II) && (this.lossPending = !1);
          const pI = iI - this.lastFrameMs;
          this.lastFrameMs = iI, this.lossPending && JI && (0, Ki.j)(II) ? (null === this.undrawnSinceMs || pI > 1e3) && (this.undrawnSinceMs = iI) : this.undrawnSinceMs = null, this.show(this.held || null !== this.undrawnSinceMs && iI - this.undrawnSinceMs >= 2e3)
        }
        hold(II) {
          this.held = II, this.show(II || this.shown)
        }
        stop() {
          this.held = !1, this.lossPending = !1, this.undrawnSinceMs = null, this.show(!1)
        }
        show(II) {
          II !== this.shown && (this.shown = II, this.Mx(II))
        }
      }((II => {
        wI.p.Mx(DI.n, II), vu.restoring(II)
      })),
      Bu = new class {
        constructor(II) {
          let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => performance.now();
          this.qx = II, this.now = JI, this.lostAtMs = null, this.asked = !1, this.lastRestore = null, this.watched = new WeakSet
        }
        watch(II, JI) {
          this.watched.has(II) || (this.watched.add(II), II.addEventListener("webglcontextlost", (() => {
            JI() && this.contextLost()
          })), II.addEventListener("webglcontextrestored", (() => {
            JI() ? this.contextRestored() : (this.take(), this.lastRestore = null)
          })))
        }
        frame(II, JI) {
          (0, Ki.j)(II) && JI && null !== this.lostAtMs && this.now() - this.lostAtMs >= 1e3 && (this.asked = !0)
        }
        contextLost() {
          null === this.lostAtMs && (this.lostAtMs = this.now(), this.asked = !1)
        }
        unheldRestore(II) {
          const JI = this.lastRestore;
          return null !== JI && II - JI.atMs < 3e4 ? JI : null
        }
        contextRestored() {
          const II = this.take();
          if (null === II) this.lastRestore = null;
          else {
            var JI, iI;
            const pI = this.unheldRestore(II.lostAtMs);
            this.lastRestore = {
              atMs: this.now(),
              firstLostAtMs: null !== (JI = null === pI || void 0 === pI ? void 0 : pI.firstLostAtMs) && void 0 !== JI ? JI : II.lostAtMs,
              asked: null !== (iI = null === pI || void 0 === pI ? void 0 : pI.asked) && void 0 !== iI && iI || II.asked
            };
            const rI = II.asked ? "restore_context" : "natural";
            this.qx(`webgl_restored_${rI}_${II.delay}`, `WebGL2 context restored (${rI}, wasm)`)
          }
        }
        gaveUp() {
          const II = this.take();
          if (null !== II) {
            var JI;
            const iI = this.unheldRestore(II.lostAtMs),
              pI = null === iI ? II.delay : (0, ci.q)(this.now() - iI.firstLostAtMs),
              rI = II.asked || null !== (JI = null === iI || void 0 === iI ? void 0 : iI.asked) && void 0 !== JI && JI ? "restore_tried" : "restore_untried";
            this.qx(`webgl_rejoin_${rI}_${pI}`, "WebGL2 context not restored: rejoining (wasm)")
          }
          this.lastRestore = null
        }
        take() {
          const II = this.lostAtMs;
          return null === II ? null : (this.lostAtMs = null, {
            lostAtMs: II,
            delay: (0, ci.q)(this.now() - II),
            asked: this.asked
          })
        }
      }(Rp.reportRenderRecovery),
      Ix = new class {
        constructor(II) {
          var JI, iI, pI, rI;
          this.deps = II, this.firstLostAtMs = null, this.lastLostAtMs = 0, this.heldReload = null, this.generation = 0, this.watched = new WeakSet, this.pageHideWatched = !1, this.storage = void 0, this.now = void 0, this.wallNow = void 0, this.setTimer = void 0, this.storage = null !== (JI = II.storage) && void 0 !== JI ? JI : OI.k, this.now = null !== (iI = II.now) && void 0 !== iI ? iI : performance.now.bind(performance), this.wallNow = null !== (pI = II.wallNow) && void 0 !== pI ? pI : Date.now, this.setTimer = null !== (rI = II.setTimer) && void 0 !== rI ? rI : (II, JI) => {
            setTimeout(II, JI)
          }
        }
        watch(II, JI) {
          this.watched.has(II) || (this.watched.add(II), II.addEventListener("webglcontextlost", (() => {
            JI() && this.lost()
          })), II.addEventListener("webglcontextrestored", (() => {
            this.restored()
          })), this.pageHideWatched || (this.pageHideWatched = !0, window.addEventListener("pagehide", (() => {
            this.pageHide()
          })), document.addEventListener("visibilitychange", (() => {
            this.pageHide(!document.hidden)
          }))))
        }
        lost() {
          const II = this.now();
          null === this.firstLostAtMs && (this.firstLostAtMs = II, this.writeMarker({
            lostAt: this.wallNow()
          })), this.lastLostAtMs = II, null === this.heldReload && this.generation++
        }
        restored() {
          if (null === this.firstLostAtMs || null !== this.heldReload) return;
          const II = this.now(),
            JI = ++this.generation;
          this.setTimer((() => {
            JI === this.generation && this.end("restored", II)
          }), 3e4)
        }
        reload(II) {
          let JI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          if (null !== this.heldReload) return;
          if (null === this.firstLostAtMs && (JI ? this.lastLostAtMs = this.now() : this.lost()), this.deps.probe()) return this.end("cleared_reload"), void II();
          this.heldReload = II, this.deps.hold(!0);
          const iI = ++this.generation,
            pI = () => this.lastLostAtMs + Xi.e + 5e3,
            rI = () => {
              this.setTimer(mI, Math.max(0, Math.min(5e3, pI() - this.now())))
            },
            mI = () => {
              iI === this.generation && (this.deps.probe() ? this.release("cleared_reload", II) : this.now() >= pI() ? this.release("gave_up", II) : rI())
            };
          rI()
        }
        releaseNow() {
          null !== this.heldReload && this.release("gave_up", this.heldReload)
        }
        forget() {
          null !== this.firstLostAtMs && this.clear()
        }
        pageHide() {
          let II = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          if (null === this.firstLostAtMs) return;
          const JI = (0, Ai.f)(this.storage);
          null !== JI && this.writeMarker(II ? {
            lostAt: JI.lostAt
          } : {
            ...JI,
            leftAt: this.wallNow()
          })
        }
        release(II, JI) {
          this.end(II), JI()
        }
        end(II) {
          let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.now();
          const iI = this.firstLostAtMs;
          if (this.clear(), null !== iI) {
            const {
              code: pI,
              message: rI
            } = (0, Ai.j)(II, JI - iI);
            this.deps.qx(pI, rI)
          }
        }
        clear() {
          this.firstLostAtMs = null, this.generation++, null !== this.heldReload && (this.heldReload = null, this.deps.hold(!1)), this.storage.removeItem(Ai.e)
        }
        writeMarker(II) {
          this.storage.setItem(Ai.e, II)
        }
      }({
        qx: Rp.reportRenderRecovery,
        probe: () => Vi("rust_webgl1" === (0, bE.A)()),
        hold: II => {
          zu.hold(II)
        }
      });
    let Jx = !1,
      ix = !0,
      px = null,
      rx = null,
      mx = 0,
      Ex = !1,
      gx = !1,
      wx = null,
      Mx = null,
      ux = null,
      xx = !1,
      kx = null,
      ex = 0;

    function Px() {
      if (null === Ku) return null;
      const {
        canvas: II,
        element: JI,
        backend: iI
      } = Ku, pI = {
        canvas: JI,
        renderer: li.d[iI]
      };
      return II === JI ? pI : {
        ...pI,
        contextEvents: II,
        noVideo: "the game canvas was transferred to an OffscreenCanvas (iOS mid frames)",
        backing: II
      }
    }

    function Dx() {
      return Kw ??= Promise.all([iI.e(211), iI.e(110), iI.e(292), iI.e(125), iI.e(310), iI.e(290), iI.e(190), iI.e(130), iI.e(291), iI.e(115), iI.e(61), iI.e(189), iI.e(313), iI.e(87)]).then((() => iI(56113))).then((II => (Zw = II, Object.assign(globalThis, {
        bloxdPreviewPage: II.pagePreviews()
      }), II)), (II => {
        throw Kw = null, II
      })), Kw
    }

    function Lx() {
      return hw ??= iI.e(85).then((() => iI(57138))).catch((II => {
        throw hw = null, new BI.c(II)
      })), hw
    }
    class Xx {
      constructor() {
        this.client = "wasm", this.host = null
      }
      open(II) {
        return null !== this.host ? II(this.host) : Dx().then((JI => (this.host ??= new JI.WasmPreviewHost(JI.pagePreviews()), II(this.host))))
      }
      openMob(II) {
        return this.open((JI => JI.openMob(II)))
      }
      openPet(II) {
        return this.open((JI => JI.openPet(II)))
      }
      openMobLineup(II) {
        return this.open((JI => JI.openMobLineup(II)))
      }
      openCharacter(II, JI) {
        return this.open((iI => iI.openCharacter(II, JI)))
      }
    }

    function Hx() {
      qw || (qw = !0, hE.f.setHost(new Xx), (0, vp.o)(), PE.e.setFollower(Wk), Object.assign(globalThis, {
        bloxdPreviews: hE.f
      }))
    }

    function qx() {
      Dx().then((II => {
        II.pagePreviews().prefetch()
      }), (() => {}))
    }

    function hx() {
      let II = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      if (Hw) return;
      Hw = !0, Jx = "play" === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "shell"), ix = !Jx, console.info(`${lg} starting`), Jx && !(0, cp.d)(window.location.pathname) || Me(), Xw || (Xw = !0, (0, DI.hb)(new Ri(Yx, Ik, Px)), (0, eI.o)(new Qi), (0, DI.eb)(new Ui((() => performance.now() - LM))), (0, DI.X)()), Jx && wI.p.subscribe("appManagerUpdated|gameState", Ox), Hx(), (0, Rp.setCrashScreen)(Ne), (0, pE.j)(), (0, ei.i)();
      let JI = null;
      try {
        JI = Yg("swflme9x15h", (() => {
          var II, JI;
          return null !== (II = null === (JI = tw) || void 0 === JI ? void 0 : JI.ws) && void 0 !== II ? II : null
        }), II, "mrkjzhftyv")
      } catch (pI) {
        console.error(`${lg} probes`, pI)
      }
      const iI = function() {
        const II = (0, jm.o)(),
          JI = (0, jm.l)();
        let iI = !1;
        return pI => {
          II && !iI && (iI = !0, (0, Rp.reportStaleBuildReload)(II, JI, pI))
        }
      }();
      jk(), Jx || function() {
        const II = function(II) {
          var JI;
          const iI = new URLSearchParams(II),
            pI = iI.get("game");
          return pI ? {
            game: pI,
            lobby: null !== (JI = iI.get("lobby")) && void 0 !== JI ? JI : null
          } : null
        }(window.location.search);
        if (II) return (0, SJ.k)(II.game) && jk().request(), void cx(II.game, II.lobby);
        const JI = new URLSearchParams(window.location.search).get("ws");
        if (!JI) return;
        jw.then((II => {
          II && async function(II, JI) {
            try {
              await (0, BI.l)(II), SM = mk(new WebSocket(JI)), null !== SM && DE.e.setGame(null), Kx()
            } catch (pI) {
              console.error(`${lg} ?ws=${JI} did not attach`, pI)
            }
          }(II, JI)
        }))
      }(), wx = JI, Zx(JI, iI)
    }

    function Zx(II, JI) {
      (async function(II) {
        var JI, pI, rI, mI, EI, gI;
        ex > 0 && (AI = ex, VI = performance.now(), yI = null, cI = null, CI = "previews", FI = null, NI = !1, (0, Rp.setCrashCoreRecycles)(ex));
        if ("undefined" === typeof WebAssembly) return hk("noWebAssembly", "unsupported", "This browser has no WebAssembly"), null;
        const MI = (0, bE.S)();
        let uI = await (0, bE.I)();
        if (Kk(uI) && (0, zJ.h)(yk, Date.now(), zJ.d)) {
          const II = ck(uI, MI),
            JI = await async function(II) {
              let {
                decline: JI,
                detail: iI,
                details: pI
              } = II;
              console.warn(`${lg} ${iI}: waiting for a WebGL context`);
              const rI = performance.now(),
                mI = await oE({
                  sleep: (II, JI) => (0, ui.c)(II, JI).catch((() => {})),
                  repick: async () => {
                    const II = await (0, bE.V)();
                    return Kk(II) ? null : {
                      Le: II
                    }
                  },
                  showScreen: II => {
                    const iI = (0, WJ.m)("blockedAfterLoss" === JI ? "graphicsLost" : "noContext");
                    return fJ({
                      ...iI,
                      cancel: Jx ? iI.cancel : null
                    }, II)
                  }
                }),
                EI = String(Math.round(performance.now() - rI));
              if (null === mI.picked) {
                const II = mI.gaveUp ? "waited" : "left";
                return (0, Rp.reportLoadRecovery)({
                  step: "noContext",
                  outcome: "gaveUp",
                  tries: mI.tries,
                  detail: `${iI}; ${II}`,
                  details: {
                    ...pI,
                    waitedMs: EI
                  }
                }), mI.gaveUp ? {
                  gaveUp: !0
                } : ((0, hJ.h)("/"), null)
              }
              const {
                Le: gI
              } = mI.picked;
              if (!(0, qp.s)(gI)) {
                var wI;
                const II = null !== (wI = null === gI || void 0 === gI ? void 0 : gI.backend) && void 0 !== wI ? wI : "none";
                (0, Rp.reportLoadRecovery)({
                  step: "noContext",
                  outcome: "recovered",
                  tries: mI.tries,
                  detail: iI,
                  details: {
                    ...pI,
                    backend: II,
                    waitedMs: EI
                  }
                }), null !== gI && (0, bE.Q)(gI.backend)
              }
              return mI.picked
            }(II);
          if (null === JI) return null;
          if ("gaveUp" in JI) return (0, Rp.setCrashBackend)("unsupported"), hk("browser", II.decline, II.detail, {
            ...II.details,
            afterWait: "true"
          }), null;
          uI = JI.Le
        }
        const xI = await async function(II, JI) {
          const iI = (0, qp.s)(II) ? ck(II, JI) : null;
          if (null === iI || void 0 === iI || !iI.retries) return II;
          console.warn(`${lg} ${iI.detail}: picking again in ${Zk} ms`), await new Promise((II => {
            setTimeout(II, Zk)
          }));
          const pI = await (0, bE.V)();
          if (!(0, qp.s)(pI)) {
            var rI;
            (0, Rp.reportNoBackendRetry)("reprobed", iI.decline, iI.detail, {
              ...iI.details,
              backend: null !== (rI = null === pI || void 0 === pI ? void 0 : pI.backend) && void 0 !== rI ? rI : "none"
            }), null !== pI && (0, bE.Q)(pI.backend)
          }
          return pI
        }(uI, MI);
        if ((0, Rp.setCrashBackend)((0, qp.s)(xI) ? "unsupported" : null !== (JI = null === xI || void 0 === xI ? void 0 : xI.backend) && void 0 !== JI ? JI : "none"), (0, qp.s)(xI)) return function(II) {
          let {
            decline: JI,
            detail: iI,
            details: pI,
            retries: rI
          } = II;
          if (rI && (0, vJ.m)()) return (0, Rp.reportNoBackendRetry)("reload", JI, iI, pI), void Fk(`${iI}, again after ${Zk} ms`);
          hk("browser", JI, iI, rI ? {
            ...pI,
            afterReload: String(vJ.B)
          } : pI)
        }(ck(xI, MI)), null;
        if ((0, sr.r)("render")) try {
          const {
            startRenderDebug: II
          } = await Promise.all([iI.e(110), iI.e(69)]).then((() => iI(7652)));
          II(xI)
        } catch (TJ) {
          console.warn("The render debug topic didn't load", TJ)
        }
        if ((0, sr.r)("renderlite")) try {
          const {
            startRenderLite: II
          } = await Promise.all([iI.e(349), iI.e(70)]).then((() => iI(57148)));
          nu = II(xI)
        } catch (TJ) {
          console.warn("The renderlite debug topic didn't load", TJ)
        }
        if ((0, sr.r)("stall")) try {
          const {
            startStallDebug: II
          } = await iI.e(79).then((() => iI(57151)));
          Cu = II()
        } catch (TJ) {
          console.warn("The stall debug topic didn't load", TJ)
        }
        if ((0, sr.r)("spawn")) try {
          const {
            SpawnDebug: II
          } = await iI.e(78).then((() => iI(57157)));
          Fu = new II({
            position: II => {
              const JI = (0, BI.i)();
              return !(null === JI || void 0 === JI || !JI.isCoreRunning) && JI.api.readPosition(JI.api.localId, II)
            },
            chunkLoaded: (II, JI, iI) => {
              var pI, rI;
              return null !== (pI = null === (rI = (0, BI.i)()) || void 0 === rI ? void 0 : rI.chunks.isLoaded(II, JI, iI)) && void 0 !== pI && pI
            }
          })
        } catch (TJ) {
          console.warn("The spawn debug topic didn't load", TJ)
        }
        if ((0, sr.r)("playercount")) try {
          const {
            startPlayerCountDebug: II
          } = await Promise.all([iI.e(350), iI.e(67)]).then((() => iI(57164)));
          II()
        } catch (TJ) {
          console.warn("The playercount debug topic didn't load", TJ)
        }
        if ((0, sr.r)("renderprobe")) try {
          const {
            startRenderProbe: II
          } = await iI.e(71).then((() => iI(57168)));
          II(xI)
        } catch (TJ) {
          console.warn("The renderprobe debug topic didn't load", TJ)
        }
        if ("webgl" === (null === xI || void 0 === xI ? void 0 : xI.backend) && Jx && "address" !== vJ.r.reason) {
          const II = (0, bm.d)(xI);
          null !== II && (0, BJ.h)(II)
        }
        const eI = null !== (pI = null === xI || void 0 === xI ? void 0 : xI.backend) && void 0 !== pI ? pI : null;
        ku.adapter = null !== (rI = null === xI || void 0 === xI ? void 0 : xI.adapter) && void 0 !== rI ? rI : null, ku.boundAtMs = null, ku.indirectHangs = null, ku.restoresSkipped = null;
        const PI = !(0, qp.wb)();
        null === xI || (0, qp.G)(xI.reason) || console.info(`${lg} drawing with ${xI.backend}: ${xI.reason}`);
        const LI = (0, bE.z)();
        WI("previews"), ow(!0), (0, BI.y)((II => {
          try {
            null !== eI && (Hu = II.startSkyFeed, Vk(), function(II) {
              var JI, iI;
              Du = II.rasterText, dM = II.setTextLocalPlayer, II.setTextLocalPlayer(null !== (JI = null === (iI = TM) || void 0 === iI ? void 0 : iI.info.playerDbId) && void 0 !== JI ? JI : null), Lu = II.drainTextRerasters, Xu = II.loadTextIcons, II.warmText((() => bu)), II.textChanged(Pu), bu && setTimeout(Xu, 0)
            }(II), qu = II.startShellAnalytics, dk())
          } finally {
            gx || (Nu = II.followMenuPrefs({
              setSoundPrefs: ik,
              setEnvPrefs: pk,
              setUiPrefs: Jk,
              setLookPrefs: rk
            }), Au = II.watchTouchWalkKeys(BI.i))
          }
        })), (0, BI.n)(Nw).catch((II => {
          console.warn(`${lg} the game code did not load: a join asks again`, II)
        }));
        const XI = (0, bE.n)(xI);
        XI.catch((() => {}));
        const HI = "webgl" === eI ? (0, UE.k)() : null;
        null !== HI && (0, UE.d)(HI).catch((II => {
          console.warn(`${lg} WebGL2's ${HI} look did not download: a join asks again`, II)
        }));
        let qI, hI;
        const ZI = (0, mr.c)();
        "loading" === (0, dJ.A)() && (jI(), WI("load"));
        try {
          const II = null === eI ? null : await (await Dx()).pagePreviews().beginSession();
          qI = function(II) {
              const JI = null !== II && void 0 !== II ? II : document.createElement("canvas");
              JI.id = "wasm-game-canvas", (0, aE.q)();
              const iI = (0, Yi.g)(),
                pI = (0, Yi.j)(iI);
              JI.style.cssText = "position:absolute;top:0;left:0;display:block;touch-action:none;outline:none;background:#000", (0, dE.g)(JI, pI), (0, Yi.d)(JI, iI), JI.width = pI.bufferWidth, JI.height = pI.bufferHeight;
              const rI = document.createElement("div");
              return rI.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;overflow:hidden", rI.append(JI), Rx(rI, ix), px = rI, document.body.append(rI), JI
            }(II), hI = lr(qI, ZI, "webgl" === eI, null === II && null === (0, bE.C)()), rx = {
              surface: hI,
              backend: eI
            }, Bu.watch(hI, Ke), Ix.watch(hI, Ke),
            function(II) {
              if (Ge.has(II)) return;
              Ge.add(II), II.addEventListener("webglcontextlost", (() => {
                var JI;
                if (!We(II)) return;
                const iI = null !== jM && Xe(),
                  pI = null === (JI = window.bloxdRenderDebug) || void 0 === JI ? void 0 : JI.vaos;
                setTimeout((() => {
                  var II, JI, rI, mI, EI;
                  null === (II = nu) || void 0 === II || II.glContextLost(iI, pI, null !== (JI = null !== (rI = !1 === (null === (mI = yw) || void 0 === mI ? void 0 : mI.isStopped) ? yw.addDistanceInUse() : null) && void 0 !== rI ? rI : null === (EI = be()) || void 0 === EI ? void 0 : EI.horizontal) && void 0 !== JI ? JI : null)
                }), 0)
              }))
            }(hI);
          const JI = hI;
          zu.watch(hI, (() => We(JI)))
        } catch (aJ) {
          return sI("fetch"), await le({
            site: Jw,
            error: aJ
          }, (() => {
            (0, Rp.showUnsupported)((0, WJ.u)("fetch"), Kg.f.fetch, `the previews did not load: ${String(aJ)}`)
          })), null
        }
        let KI;
        jI(), WI("loading" === (0, dJ.A)() ? "load" : "build");
        try {
          KI = await XI
        } catch (aJ) {
          return sI("fetch"), await le({
            site: Jw,
            error: aJ
          }, (() => {
            (0, Rp.showUnsupported)((0, WJ.u)("fetch"), Kg.f.fetch, `the ${null!==eI&&void 0!==eI?eI:"client"} build did not load: ${String(aJ)}`)
          })), null
        }
        const nI = (0, bE.h)(),
          bI = !nI && !0 !== OI.k.getItem(vg),
          oI = !nI && "loading" === (0, dJ.A)();
        WI("load"), await (0, WE.b)(KI, {
          reloadFailedDownload: bI
        }), oI && !(0, dJ.R)() && await (0, WE.b)(KI, {
          reloadFailedDownload: bI
        });
        let fI = !1,
          tI = !1;
        const SI = (0, dJ.q)();
        if (!(0, dJ.R)() && ("compile" === SI || "instantiate" === SI) && (0, dJ.M)()) {
          const II = (0, dJ.m)();
          console.warn(`${lg} the wasm client did not ${SI} here (${II}): loading it again`);
          const JI = await async function(II) {
            let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : GE,
              iI = !1,
              pI = 0;
            for (const rI of JI) {
              if (!II.retryable()) break;
              if (II.outOfMemory() && (iI = !0, "spent" === II.stepDownMemory())) return {
                recovered: !1,
                tries: pI,
                outOfMemory: iI,
                spent: !0
              };
              if (await II.sleep(rI), pI++, await II.retry()) return {
                recovered: !0,
                tries: pI,
                outOfMemory: iI,
                spent: !1
              }
            }
            return iI ||= II.outOfMemory(), {
              recovered: !1,
              tries: pI,
              outOfMemory: iI,
              spent: !1
            }
          }({
            sleep: II => (0, ui.c)(II),
            outOfMemory: () => (0, gp.e)((0, dJ.p)()),
            retryable: dJ.M,
            stepDownMemory: () => "instantiate" !== (0, dJ.q)() || !Nk() || (0, dp.s)() ? "none" : "halve" === (0, dp.q)() ? "halved" : "spent",
            retry: WE.c
          });
          fI = JI.outOfMemory, tI = JI.spent;
          const {
            tries: iI,
            recovered: pI
          } = JI, rI = pI ? II : (0, dJ.m)();
          (0, Rp.reportLoadRecovery)({
            step: "load",
            stage: SI,
            oom: fI,
            outcome: pI ? "recovered" : "gaveUp",
            tries: iI,
            detail: rI
          })
        }
        yI ??= performance.now();
        const TI = Aw;
        if (!(0, dJ.R)()) {
          (0, dJ.N)() && "compile" !== SI && "instantiate" !== SI && OI.k.setItem(vg, !0);
          const II = (0, dJ.q)();
          if (sI("instantiate" === II || null === II ? `instantiate_${GI((0,dJ.p)())}` : II), "call" === II) Fe({
            site: Kp.A,
            error: (0, dJ.p)(),
            header: null
          }, TI);
          else {
            const JI = null !== II && void 0 !== II ? II : "instantiate",
              iI = () => {
                (0, Rp.showUnsupported)((0, WJ.u)(JI), Kg.f[JI], (0, dJ.m)())
              },
              pI = "compile" === SI || "instantiate" === SI ? SI : II;
            if ("compile" === pI || "instantiate" === pI) {
              const II = fI || (0, gp.e)((0, dJ.p)());
              if (Jx && (II && Nk() ? !tI && "spent" !== (0, dp.q)(Date.now(), !0) : (0, vJ.m)())) {
                const JI = (0, dJ.m)();
                return (0, Rp.reportLoadReload)((0, WJ.u)(pI), Kg.f[pI], JI), Fk(`the wasm client ${II?"ran out of memory to":"did not"} ${pI} here (${JI})`), null
              }(0, Rp.showUnsupported)(II ? "memory" : (0, WJ.u)(pI), Kg.f[pI], (0, dJ.m)())
            } else if ("fetch" === JI) {
              const II = [KI.url().href, UJ.h.url().href];
              await le({
                site: Jw,
                error: (0, dJ.m)(),
                urls: II
              }, (() => {
                iI()
              }))
            } else iI()
          }
          return null
        }
        0 === ex && (0, OJ.I)(KI.url()) && (0, Rp.reportUnstreamedCoreLoad)();
        const aI = (0, dJ.D)();
        let YI, RI = TI;
        WI("core");
        try {
          RI = {
            ...TI,
            wasm: aI.Wk()
          };
          const {
            Uk: II
          } = KI.bindings, JI = II.yR();
          if (JI !== rp.B) return sI("core_other"), Fe({
            site: Kp.c,
            error: `core ABI ${JI}, page ABI ${rp.B}`,
            header: null
          }, RI), null;
          const [iI, pI] = (0, rp.Ae)();
          YI = new II(iI, pI), Mx = YI
        } catch (aJ) {
          return sI(`core_${GI(aJ)}`), Fe({
            site: Kp.c,
            error: aJ,
            header: null
          }, RI), null
        }
        sI("ok"), Aw = RI, Vw = KI.bindings;
        const QI = new Kp.g(YI, dJ.t, {
          onCrash: II => {
            var JI;
            null === (JI = nu) || void 0 === JI || JI.crashed(II),
              function(II, JI, iI, pI) {
                if ("webgpu" !== JI || (0, bE.e)()) return !1;
                const rI = function(II) {
                  if (II.site === Kp.d && (0, qp.z)(II.error)) return "frames_refused";
                  return II.site === zg && (0, qp.A)(II.error) ? "start_failed" : null
                }(II);
                if (null === rI) return !1;
                if (null !== (0, qp.nb)(rI, pI, (0, Zp.b)(II.error))) return (0, Rp.countRenderLost)(rI, II.error, ku), !1;
                return Xi.M.reloaded(null, !1), (0, Rp.reportRenderReload)("webgpu", "start_failed" === rI ? 0 : 1, iI, {
                  cause: rI,
                  error: II.error,
                  context: ku,
                  session: je(null),
                  hiddenRestores: Fi.b.restored
                }), lk(), !0
              }(II, eI, RI, PI) || Fe(II, RI)
          },
          onNetEvent: Rk,
          onReconnectGrace: Xk,
          onJoinPreloadEnded: Lk,
          onCoreErrors: (II, JI) => {
            var iI, pI;
            let rI, mI = 0;
            II.some((II => {
              let {
                code: JI
              } = II;
              return JI === rp.G.RenderDeviceLost
            })) && ((0, bE.w)(), (0, Hi.f)(), zu.deviceLost(), "webgpu" === eI && ((0, Zp.e)(eu), Xi.M.lost(), mI = Fi.b.lost(Vw) ? Fi.b.restored : 0, rI = mI > 0 ? `hiddenRestore${mI}` : void 0)), null === (iI = nu) || void 0 === iI || iI.coreErrors(II);
            const EI = () => {
              (0, Rp.reportCoreErrors)(II, JI, RI, ((II, JI) => {
                var iI, pI, rI;
                return II === rp.G.EnvUnknownSky ? (0, Rp.unknownSkyWords)(Ii.d.get("skyBox")) : II === rp.G.RenderDeviceLost ? (0, Rp.deviceLossWords)(JI, ku.boundAtMs, performance.now(), mI) : (0, di.y)(null === (iI = eu) || void 0 === iI ? void 0 : iI.bR(II, JI), null !== (pI = null === (rI = wM) || void 0 === rI ? void 0 : rI.implInJoinedGame()) && void 0 !== pI ? pI : null)
              }), rI)
            };
            II.some((II => {
              let {
                code: JI
              } = II;
              return JI === rp.G.EnvUnknownSky
            })) ? queueMicrotask(EI) : EI(), null === (pI = wM) || void 0 === pI || pI.coreErrors(II)
          },
          onRenderReload: (II, JI, iI) => {
            ! function(II, JI, iI, pI, rI, mI) {
              var EI;
              if ((0, bE.e)()) return;
              const gI = JI === rp.jd.WEBGPU,
                wI = pI === rp.jd.PIPELINE_FAILED ? "pipeline_failed" : "lost",
                MI = pI === rp.jd.RESTORE_LOST,
                uI = (0, Zp.l)(eu),
                xI = gI && "lost" === wI && function(II) {
                  let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (0, Xi.n)((0, Di.i)()),
                    iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
                  return !("hidden" !== JI || void 0 === II || !(0, ci.w)(II)) && (0, zJ.h)(ni, iI, Ci)
                }(null === uI || void 0 === uI ? void 0 : uI.message),
                eI = gI && (0, Xi.p)(ku.adapter, iI, "lost" === wI, MI && !xI);
              null === (EI = nu) || void 0 === EI || EI.reload(gI, iI, wI, null === uI || void 0 === uI ? void 0 : uI.message);
              const PI = gI && !xI ? (0, qp.nb)(wI, rI, uI) : null;
              if (null !== PI) {
                (0, Rp.countRenderLost)(wI, uI, ku);
                const JI = void 0 === uI ? "" : ` (${uI.message})`;
                return void II.crash(Rp.RENDER_RELOAD_SITE, new Error(`${(0,Rp.renderReloadMessage)("webgpu",wI,iI)} and ${PI}${JI}`))
              }
              const DI = gI ? "webgpu" : "webgl1" === mI ? "webgl1" : "webgl";
              "lost" === wI && (0, bE.w)();
              if (!gI) {
                if (Bu.gaveUp(), !(0, vJ.m)()) {
                  (0, Rp.countRenderLost)(wI, uI, ku);
                  const JI = void 0 === uI ? "" : ` (${uI.message})`;
                  return void II.crash(Rp.RENDER_RELOAD_SITE, new Rp.GraphicsLostError(`${(0,Rp.renderReloadMessage)(DI,wI,iI)} and ${vJ.g}${JI}`))
                }
                console.warn(`${lg} the GL render device's recovery gave up: the tab reloads once more onto the wasm client`)
              }(0, Rp.reportRenderReload)(DI, iI, Aw, {
                from: "game",
                cause: wI,
                restoreLost: MI,
                adapterRemembered: eI,
                error: uI,
                context: ku,
                session: je(II.sunShadowsHeld()),
                hiddenRestores: Fi.b.restored,
                hiddenKillRetry: xI
              }), (0, bE.q)();
              const LI = (0, kI.d)();
              let XI = !1;
              const HI = () => {
                XI || (XI = !0, gI && "lost" !== wI ? lk() : Ix.reload(lk, gI))
              };
              let qI = null;
              const hI = (0, kI.q)((() => {
                null !== qI && clearTimeout(qI), LI ? setTimeout(HI, Uk) : HI()
              }));
              !XI && LI && (qI = setTimeout((() => {
                hI(), HI()
              }), Qk))
            }(QI, II, JI, iI, PI, eI)
          },
          onEnvEvent: II => {
            var JI;
            II.kind === rp.Q.SkyImages ? null === (JI = pM) || void 0 === JI || JI.onEvent(II.payload) : II.kind === rp.Q.EnvLighting && (rM = 1 === II.payload[0])
          },
          onImages: II => {
            var JI;
            null === (JI = mM) || void 0 === JI || JI.onEvent(II)
          },
          onModelRequest: II => {
            var JI;
            null === (JI = IM) || void 0 === JI || JI.request(II)
          },
          onModelTaken: (II, JI) => {
            var iI;
            null === (iI = IM) || void 0 === iI || iI.taken(II, JI)
          },
          onTerrainTexturesWanted: () => {
            queueMicrotask((() => {
              ! function(II, JI) {
                const iI = Fw;
                if (null === iI || II.isStopped) return;
                iI.restore((II => {
                  (0, Rp.reportTerrainTextureFailure)(II, JI)
                })).then((JI => {
                  !1 !== JI || II.isStopped ? !0 === JI && console.info(`${lg} terrain textures handed over again after the renderer lost them`) : console.warn(`${lg} the terrain textures couldn't be handed over again: the terrain draws blank`)
                }))
              }(QI, RI)
            }))
          },
          onKeepAlive: II => {
            const JI = null === jM ? void 0 : oM.get(jM);
            void 0 !== JI && Sm(JI, II)
          },
          onSends: () => {
            ! function(II) {
              const JI = performance.now();
              if (II.forEachNetOut(he), Le(II), (0, Kp.X)(II, {
                  worldgen: Tw,
                  mesh: Yw
                }), null !== yu) try {
                yu.sendsWent(II, JI, performance.now())
              } catch (aJ) {
                Yk(aJ)
              }
            }(QI)
          }
        }, "webgpu" === eI);
        if (yw = QI, null === (mI = Oi.wasmNetReady) || void 0 === mI || mI.call(Oi, (() => QI.isStopped ? 0 : QI.netKeptFrames)), null !== II) {
          QI.setAntiCheatProbes(Tg(dJ.t, II.checks)), II.watchHeld(ag.CoreFrame, (() => QI.frame)), II.watchHeld(ag.GlueFrame, (() => YI.frame));
          const JI = function(II, JI) {
            const iI = new dg(JI);
            let pI = !1;
            iI.Tx(II.Tx());
            const rI = (0, sm.db)((() => {
              iI.Tx(II.Tx())
            }), Og);
            let mI = 6 * (0, sm.U)() | 0;
            const EI = () => {
              ++mI < 6 || (mI = 0, II.checks.stackCheck() && (pI = !0))
            };
            (0, Gg.g)(EI);
            const gI = () => {
              const JI = II.checkPadCall();
              0 !== JI && iI.setFlags(JI)
            };
            return (0, Wg.i)(gI), {
              onSend: EI,
              beforeFrame: () => {
                pI && iI.originStackHit() && (pI = !1)
              },
              onEvent: JI => {
                const pI = II.checkEvent(JI);
                iI.value(rp.h.ProbeUsedProp, II.usedProp()), 0 !== pI && iI.setFlags(pI)
              },
              stop: () => {
                (0, sm.eb)(rI), (0, Gg.c)(EI), (0, Wg.f)(gI)
              }
            }
          }(II, ((II, JI, iI) => {
            let pI = !1;
            return Te(QI, (() => {
              pI = QI.rings.input.writeRecord(rp.ub.AntiCheat, II, JI, iI, 0)
            })), pI
          }));
          QI.isStopped ? JI.stop() : zw = JI
        }
        Dw = (II, JI, iI) => QI.rings.cmd.writeCmd(II, JI, iI), Lw = II => QI.rings.cmd.growForCmd(II), FM = !1, Vk(), (0, BI.A)(QI, {
          core: YI,
          memory: dJ.t,
          staleOr: (II, JI, iI, pI) => le({
            site: II,
            error: JI
          }, iI, pI),
          reportReplayFault: (II, JI) => {
            (0, Rp.reportReplayFault)(II, JI, Aw)
          },
          reportCameraFault: II => {
            (0, Rp.reportCameraDirectorFault)(II, Aw)
          },
          audio: Nw,
          options: Ii.d,
          onNetEvent: Rk,
          sessionInfo: II => {
            var JI;
            return (null === (JI = TM) || void 0 === JI ? void 0 : JI.conn) === II ? TM.info : null
          },
          onEventOverflow: dx,
          replayShaderPack: II => {
            var JI;
            null === (JI = wM) || void 0 === JI || JI.replay(II)
          },
          hasPackModel: II => {
            var JI, iI;
            return null !== (null !== (JI = null === (iI = bk()) || void 0 === iI ? void 0 : iI.modelUrl(II)) && void 0 !== JI ? JI : null)
          },
          connectionSuspended: () => {
            var II, JI;
            return null !== (II = null === (JI = OM) || void 0 === JI ? void 0 : JI.resume.isResuming()) && void 0 !== II && II
          },
          beforeWrite: () => (!KM && QI.rings.net.cursor > 0 && Bk(QI, !1, "all"), !QI.isStopped),
          beforeOp: () => (!KM && QI.netWrittenSinceFrame > 0 && Bk(QI, !1, "budget"), !QI.isStopped)
        }), (0, zI.G)({
          lockPointer: () => {
            if (!pm(qI)) return !1;
            try {
              Promise.resolve(qI.requestPointerLock()).catch((() => {}))
            } catch {
              return !1
            }
            return !0
          },
          unlockPointer: () => {
            (0, bJ.c)()
          },
          leaveGame: () => {
            Tx()
          },
          canvas: () => qI
        }), Bw = (0, zI.x)((() => {
          var II;
          const JI = (0, BI.i)();
          null === (II = (0, BI.u)()) || void 0 === II || II.followCursorAim(!0 === (null === JI || void 0 === JI ? void 0 : JI.isSessionLive) ? JI : null)
        })), bM && QI.setUiPrefs(bM);
        WM && QI.setEnvPrefs(WM);
        GM && QI.setLookPrefs(GM);
        const UI = tE ? SE(tE.preventMovement) : null;
        UI && Bx(UI);
        const lI = (0, dp.l)(),
          vI = (0, dp.e)(QI, lI);
        lw = lI.basis, (0, Er.i)((0, zp.d)(null === vI ? null : (0, Tp.m)(vI), (0, zp.h)())), Uw = vI;
        const IJ = RJ();
        let JJ = 1 / 0,
          iJ = !0,
          pJ = lI.shedFootprintBytes;
        const rJ = new iE.c(IJ, (() => YI.Xe()), (II => {
          QI.crash(Kp.q, II)
        }));
        Rw = rJ, Qw = rJ, (0, Ir.j)(se), null !== vI && rJ.setCeiling(Math.min((0, iE.l)(vI), JJ, (0, dp.o)()));
        if (iJ) {
          rJ.setShed((II => {
            const JI = QI.shedMemory("joinReserve" !== II && "gcPressure" !== II);
            return null !== JI && (null === Uw || JI < Uw) && (Uw = JI, (0, Er.i)((0, zp.d)((0, Tp.m)(JI), (0, zp.h)()))), JI
          }), ((II, JI, iI) => {
            1 === JI ? (0, Rp.reportMemoryShed)(II, iI, Aw) : console.warn(`${lg} wasm memory: shed again (${II}): shed ${JI}`, iI.wasmMemoryShed)
          }), (() => QI.addDistanceInUse())), rJ.setShedUntilBallast();
          const II = (0, qp.Z)(aI),
            JI = new ig.c(pJ, {
              storedChunks: () => YI.jR(),
              gpuBytes: () => {
                var JI;
                return null !== (JI = null === II || void 0 === II ? void 0 : II.oR()) && void 0 !== JI ? JI : 0
              },
              jsHeapBytes: ig.n,
              jsHeapFloorBytes: (0, ig.j)((0, pr.d)())
            });
          rJ.setFootprint(JI), xg(JI), (0, HE.d)({
            footprint: () => {
              var II, iI;
              return null !== (II = null === (iI = JI.last()) || void 0 === iI ? void 0 : iI.totalBytes) && void 0 !== II ? II : null
            },
            sheds: () => rJ.shedCount
          }), (0, rr.h)("wasm", rJ, ne)
        }
        window.addEventListener("pagehide", Se), document.addEventListener("visibilitychange", re), window.addEventListener("pagehide", me), window.addEventListener("pagehide", vk), window.addEventListener("pagehide", zk), !1;
        const [mJ, EJ] = (0, lp.d)(), gJ = (0, HE.b)();
        Vu = (0, zp.l)((II => {
          const JI = (0, zp.p)(II, (0, zp.h)());
          gJ.setTarget(JI);
          const iI = (0, XE.h)(JI, gJ.distanceCeiling());
          return QI.setChunkAddDistance(iI.horizontal, iI.vertical)
        }), {
          horizontal: mJ,
          vertical: EJ
        }), QI.setAmbientOcclusion(!0 !== OI.g.getItem("disableAmbientOcclusion")), QI.setPoseLod(!0 !== OI.g.getItem(dI.Y)), QI.setReleaseHiddenDayNight(function(II, JI) {
          return "ios" === II || "rust_webgl1" === JI
        }((0, Jr.pageOperatingSystem)(), (0, bE.A)())), QI.setDebugLog(rp.I.Look, !0), QI.setDebugLog(rp.I.CameraSet, !0), (0, Lg.startLookDebug)("wasm", {
          look: () => QI.takeDebugLog(rp.I.Look),
          cameraSets: () => QI.takeDebugLog(rp.I.CameraSet)
        }), (0, sr.r)("remesh") && (QI.setDebugLog(rp.I.Remesh, !0), wJ = () => QI.takeDebugLog(rp.I.Remesh), Zg = new hg((0, Xg.m)(), wJ));
        var wJ;
        const MJ = function(II, JI, iI, pI) {
          const rI = new Km,
            mI = II => OI.g.getItem(II);
          rI.sync(mI, JI), (0, Zi.fb)();
          const EI = (0, wI.r)("customBindingsChanged", (() => {
            rI.sync(mI, JI)
          }));
          (0, Pr.o)(JI);
          const gI = new Set,
            MI = (0, zI.x)((() => {
              var II;
              gI.size > 0 && (0, Dr.n)() && !0 === (null === (II = (0, BI.i)()) || void 0 === II ? void 0 : II.localPlayerAlive()) && wI.p.Mx("usedKeyboard")
            })),
            uI = em.e.heldSizer((() => (0, Yi.q)(II))),
            xI = xm(II, JI, {
              prevents: II => rI.prevents(II) && !(0, Dr.K)(),
              keyPressed: II => {
                rI.moves(II) && (gI.add(II), (0, Dr.n)() ? wI.p.Mx("usedKeyboard") : kr.g && (0, ZJ.i)(ZJ.d.get("gameState")) && !(0, Dr.w)() && wI.p.Mx(DI.L))
              },
              keyReleased: II => {
                gI.delete(II)
              },
              keysReleased: () => {
                gI.clear()
              },
              resized: () => {
                cm.o.measure(II.getBoundingClientRect()), (0, Pm.n)()
              },
              sizeCanvas: uI,
              watchRenderScale: JI => {
                const iI = (0, Yi.s)(II, JI),
                  pI = em.e.onRelease(JI),
                  rI = km.d.onRelease(JI);
                return () => {
                  iI(), pI(), rI()
                }
              },
              coverHeld: () => km.d.isHeld(),
              touchStarting: () => {
                cm.o.measure(II.getBoundingClientRect())
              },
              viewShown: iI,
              touchUiShown: () => ZJ.d.get("isTouchScreen"),
              ctrlCombosAreGames: Dr.n,
              inspect: (II, JI, iI) => {
                rI.checks(JI, iI) && pI(II)
              },
              canLock: () => pm(II)
            }),
            kI = (0, Wp.b)(JI);
          return () => {
            EI(), MI(), (0, Pr.o)(null), kI(), xI()
          }
        }(qI, ((II, JI, iI, pI, rI) => {
          Te(QI, (() => {
            QI.rings.input.writeRecord(II, JI, iI, pI, rI)
          })), !yM && (0, Vm.i)(II, rI) && (0, Vm.e)((() => {
            yw !== QI || gx || QI.isStopped || !He() || Bk(QI, !1, "budget", !1)
          }))
        }), (() => ix), (II => {
          var JI;
          null === (JI = zw) || void 0 === JI || JI.onEvent(II)
        }));
        if (QI.isStopped) return MJ(), null;
        Sw = MJ;
        const uJ = () => !QI.isStopped && !Ex;
        if (QI.isStopped) return null;
        ux = (0, dJ.Y)((() => {
          "call" === (0, dJ.q)() && QI.crash(Kp.A, (0, dJ.p)())
        }));
        const xJ = (0, Kp._)(QI.rings.worker, (() => {
          Bk(QI, !1, document.hidden ? "all" : "budget")
        }));
        Tw = function(II, JI, iI) {
          return de().then((II => {
            let {
              prefetchWorldgenWorker: JI
            } = II;
            JI()
          }), (() => {})), new Ng({
            module: (0, dJ.w)(),
            decodeSettings: II => {
              const JI = (0, BI.u)();
              if (null === JI) throw new Error("no game code to decode the world-gen seed with");
              return JI.decodeMapSettings(II)
            },
            loadWorker: ae,
            onMapWithoutWorldgen: () => {
              Oe((II => {
                let {
                  stopWorldgenWorkerPrefetch: JI
                } = II;
                JI()
              }))
            },
            onLoadFailed: II => {
              (0, Rp.reportWorldgenLoadFailure)(II, Aw)
            },
            onWorkerLost: (II, JI) => {
              !async function(II, JI, iI) {
                const pI = II === ng || II.startsWith(Cg);
                if (!pI || JI) return void iI.qx(pI);
                const rI = () => {
                  iI.qx(!0)
                };
                let mI;
                try {
                  mI = await iI.scriptUrl()
                } catch {
                  return void rI()
                }
                await iI.staleOr({
                  site: Kp.L,
                  error: new Error(`a world-gen worker's load failed (${II}): ${mI}`),
                  urls: [mI]
                }, rI)
              }(II, JI, {
                scriptUrl: async () => {
                  const {
                    worldgenWorkerScriptUrl: II
                  } = await de();
                  return II()
                },
                staleOr: (II, JI) => le(II, JI, {
                  stillWanted: iI
                }),
                qx: JI => {
                  (0, Rp.reportWorldgenWorkerLost)(II, JI, Aw, {
                    build: (0, jm.l)(),
                    ageMs: (0, Bp.A)()
                  })
                }
              })
            },
            onStartTimeout: II => {
              (0, Rp.reportWorkerStartTimeout)(Kp.L, II, Aw)
            },
            onGaveUp: II => {
              (0, Rp.reportWorldgenGaveUp)(II, Aw)
            },
            onMemoryStats: II => {
              var JI;
              null === (JI = Rw) || void 0 === JI || JI.noteWorldgen(II)
            },
            onMemoryGone: () => {
              var II;
              null === (II = Rw) || void 0 === II || II.worldgenGone()
            },
            write: (iI, pI, rI, mI, EI) => {
              Te(II, (() => {
                II.rings.worker.writeWorkerRecord(iI, pI, rI, 0, mI, EI) || II.crash(Kp.L, `a world-gen record of kind ${pI} did not fit the worker-in ring`)
              })), JI()
            }
          })
        }(QI, xJ, uJ), Yw = function(II, JI) {
          return new Bm({
            module: (0, dJ.w)(),
            loadWorkers: async () => {
              const [{
                createMeshWorker: II
              }, JI] = await Promise.all([iI.e(60).then((() => iI(57225))), Promise.resolve().then((() => iI(114))).then((II => {
                let {
                  isMobile: JI
                } = II;
                return JI()
              }), (() => !1))]);
              return {
                create: II,
                count: (0, ki.b)(JI),
                maxKeptLightStates: JI || (0, xi.m)() ? 1 : void 0
              }
            },
            write: (iI, pI, rI, mI, EI, gI) => {
              (0, Pm.k)(), Te(II, (() => {
                II.rings.worker.writeWorkerRecord(iI, pI, rI, mI, EI, gI) || II.crash(Kp.s, `a meshing record of kind ${pI} did not fit the worker-in ring`)
              })), JI()
            },
            onWorkerLost: II => {
              (0, Rp.reportWorkerLost)(Kp.s, II, Aw)
            },
            onLightFault: (II, JI) => {
              (0, Rp.reportLightFault)(II, JI, Aw)
            },
            onStartTimeout: II => {
              (0, Rp.reportWorkerStartTimeout)(Kp.s, II, Aw)
            },
            onMemoryStats: (II, JI) => {
              var iI;
              null === (iI = Rw) || void 0 === iI || iI.noteMeshWorker(II, JI)
            },
            onMemoryGone: II => {
              var JI;
              null === (JI = Rw) || void 0 === JI || JI.meshWorkerGone(II)
            },
            fail: (JI, iI) => {
              const pI = () => {
                II.crash(Kp.s, void 0 === iI ? JI : new Error(JI, {
                  cause: iI
                }))
              };
              void 0 !== iI ? le({
                site: Kp.s,
                error: iI
              }, pI) : pI()
            }
          })
        }(QI, xJ), Ox();
        const kJ = (0, LE.p)(wi.clientSideServerUrls.staticUrl, {
            onTableFailed: II => {
              le({
                site: Rp.MODEL_FEED_SITE,
                error: II
              }, (() => {}), {
                stillWanted: uJ
              })
            },
            packUrl: II => {
              var JI, iI;
              return null !== (JI = null === (iI = bk()) || void 0 === iI ? void 0 : iI.modelUrl(II)) && void 0 !== JI ? JI : null
            }
          }),
          eJ = function(II, JI, iI) {
            const pI = iI => {
              var pI, rI;
              return null !== (pI = null === (rI = JI()) || void 0 === rI ? void 0 : rI.drawnUrl(iI)) && void 0 !== pI ? pI : II.url(iI)
            };
            return (0, PE.g)((0, rE.o)(pI), iI)
          }(kJ, (() => IM), bk),
          PJ = gJ.sessionPace(),
          DJ = new rE.h(eJ, (II => {
            console.warn(`${lg} image ${II.key.kind}:${II.key.index}:${II.key.word} failed`, II.error)
          }), {
            pace: PJ
          });
        mM = DJ, EM = new xE(QI, eJ, ((II, JI) => {
          void 0 === JI ? console.warn(`${lg} ${II}`) : Gk(II, JI)
        }));
        const LJ = new eE.k(kJ, function(II, JI) {
          let pI = !1,
            rI = null,
            mI = null;
          const EI = {
              onUnavailable: (iI, pI) => {
                mI ??= le({
                  site: Rp.MODEL_POOL_SITE,
                  error: iI,
                  urls: pI
                }, (() => {
                  (0, Rp.reportModelPoolFailure)(iI, II)
                }), {
                  stillWanted: JI
                })
              },
              onWorkerLost: JI => {
                (0, Rp.reportWorkerLost)(Rp.MODEL_POOL_SITE, JI, II)
              },
              onModuleRetry: (JI, iI) => {
                (0, Rp.reportModelsModuleRetry)(JI, iI, II)
              }
            },
            gI = iI.e(62).then((() => iI(57232))).then((II => {
              let {
                pageModelPool: JI
              } = II;
              if (pI) return null;
              const iI = JI(EI);
              return rI = iI.unlisten, JM = iI.pool, Ox(), iI.pool
            }), (II => (pI || EI.onUnavailable(II, void 0), null)));
          return iM = () => {
            var II;
            pI = !0, null === (II = rI) || void 0 === II || II(), JM = null
          }, (II, JI) => gI.then((iI => {
            var pI;
            return null !== (pI = null === iI || void 0 === iI ? void 0 : iI.build(II, JI)) && void 0 !== pI ? pI : (0, qE.r)(II, "the model workers did not load")
          })).then((II => null !== mI && (0, qE.i)(II) ? mI.then((() => II)) : II))
        }(RI, uJ), (II => {
          II.startup ? (ye(), le({
            site: Rp.MODEL_FEED_SITE,
            error: II.error,
            urls: "" === II.url ? void 0 : [II.url]
          }, (() => {
            (0, Rp.reportModelFailure)(II, RI)
          }))) : (0, Rp.reportModelFailure)(II, RI)
        }), {
          pace: PJ,
          onWritten: (II, JI) => {
            DJ.glbWritten(II, JI)
          },
          onTaken: (II, JI) => {
            DJ.glbTaken(II, JI)
          },
          onPackFileFailed: (II, JI) => {
            console.warn(`${lg} the texture pack's model file ${II} failed: the shipped one loads`, JI)
          }
        });
        IM = LJ;
        const XJ = new wE.c(QI);
        Fw = XJ, XJ.swap((II => {
          const JI = () => {
            (0, Rp.reportTerrainTextureFailure)(II, RI)
          };
          if (bu) return void JI();
          const iI = () => !bu,
            pI = null === II.url ? void 0 : [II.url];
          le({
            site: Kp.H,
            error: II.error,
            urls: pI
          }, JI, {
            stillWanted: iI
          })
        })).then((II => {
          null !== II && (II || QI.isStopped || console.warn(`${lg} the core refused the terrain textures: terrain draws untextured`), PM(QI))
        }));
        const HJ = new ip(QI, ((II, JI) => {
          console.warn(`${lg} ${II}`, ...void 0 === JI ? [] : [JI])
        }));
        HJ.feed(), null !== eI && function(II, JI, pI, rI, mI, EI) {
          let gI = null,
            MI = null,
            uI = !1;
          const xI = {
            textures: null,
            stop: () => {
              var II, JI;
              uI = !0, null === (II = MI) || void 0 === II || II(), null === (JI = gI) || void 0 === JI || JI(), DE.e.setSettled(null), null !== Vw && yx.clear(Vw)
            }
          };
          Cw = xI, MI = jk().follow((MI => {
            null !== MI && Promise.all([iI.e(304), iI.e(65)]).then((() => iI(57180))).then((iI => {
              let {
                PackTextures: kI
              } = iI;
              if (uI || II.isStopped) return;
              const eI = new kI({
                feed: MI,
                terrain: JI,
                backend: pI,
                stopped: () => II.isStopped,
                landed: () => {
                  PM(II)
                },
                packSwapped: () => {
                  (0, PE.f)(rI), EI.feed((() => async function(II) {
                    const JI = null === II ? null : await II.averageColours;
                    return null === JI ? pp() : Jp(JI)
                  }(eI.assets))), (0, kE.n)(eI.files()), mI.refresh().then((II => {
                    null !== II && console.info(`${lg} texture pack models: ${II.resent} of ${II.delivered} files written again, ${II.refetched} refetched`)
                  }))
                },
                settled: (II, JI, iI) => {
                  var pI;
                  (DE.e.setSettled({
                    state: II,
                    files: JI
                  }), function(II, JI, iI) {
                    const pI = null === II.gameSource && (0, Qp.e)(II.pack);
                    if (null === JI) return;
                    const rI = (0, Yp.g)(JI.error),
                      mI = pI ? "settings" : JI.source;
                    wI.p.Mx(Yp.d, {
                      failure: rI,
                      source: mI,
                      pack: Up(II)
                    }), (0, Rp.reportTexturePackKeptOut)(mI, rI, JI.error, iI)
                  }(II, iI, Aw), null === iI) && function(II) {
                    const JI = Vw;
                    null !== JI && yx.apply(JI, II).then((JI => {
                      JI && II && console.info(`${lg} the texture pack's animations are in (${Object.keys(II).length} files)`)
                    }))
                  }(null === (pI = II.pack) || void 0 === pI ? void 0 : pI.animations)
                },
                settling: () => {
                  DE.e.setSettled(null)
                },
                warn: Gk,
                maxTextureSize: () => Promise.resolve((0, qp.Db)(document.createElement("canvas")))
              });
              xI.textures = eI, gI = eI.start()
            }), (II => {
              console.warn(`${lg} the texture pack's terrain didn't load: the built atlas stays`, II)
            }))
          }))
        }(QI, XJ, eI, DJ, LJ, HJ);
        const KJ = () => {
            QI.setTextureLayers("")
          },
          yJ = II => {
            (gi ??= iI.e(80).then((() => iI(57237))).then((II => {
              let {
                TEXTURE_NAMES: JI
              } = II;
              return JI
            }), (II => {
              throw gi = null, II
            })), gi).then((II => {
              QI.setTextureLayers(II) || QI.isStopped || (console.warn(`${lg} the core refused the texture names: textured Boxes draw textureNotFound`), KJ())
            }), (JI => {
              if (QI.isStopped) return;
              const [iI, ...pI] = II;
              void 0 === iI ? le({
                site: Rp.TEXTURE_NAMES_SITE,
                error: JI
              }, (() => {
                console.warn(`${lg} the texture names didn't load, so textured Boxes draw textureNotFound`, JI), KJ()
              }), {
                stillWanted: uJ
              }) : setTimeout((() => {
                yJ(pI)
              }), iI)
            }))
          };
        if (yJ(kw), null !== eI && !await async function(II, JI, iI, pI, rI, mI) {
            var EI;
            const gI = (0, qp.Z)(iI);
            if (null === gI) return II.crash(zg, new Error(`this ${pI} build has no openRenderer`)), !1;
            let wI;
            eu = gI, (0, yi.g)(gI);
            try {
              var MI, uI, xI, kI;
              const EI = null !== (MI = null === (uI = Zw) || void 0 === uI ? void 0 : uI.pagePreviews()) && void 0 !== MI ? MI : null,
                eI = null !== (xI = null === (kI = Zw) || void 0 === kI ? void 0 : kI.previewModule(iI)) && void 0 !== xI ? xI : null;
              if (null === EI || null === eI) {
                null === EI || void 0 === EI || EI.endSession(!1), wI = (0, Yi.g)().sampleCount, await (0, qp.f)(JI, gI, mI, Ak, wI, await rI), Li.c.noteOpened();
                const II = (0, qp.o)(iI);
                null === II && console.warn(`${lg} this ${pI} build has no image registry: sky and model images won't show`), (0, gE.e)(II)
              } else {
                (0, bE.e)() && await (0, hJ.p)();
                const iI = (0, bE.B)();
                if (null !== iI) {
                  const JI = (0, Zp.l)(gI),
                    pI = `${iI.why}${void 0===JI?"":` (${JI.message})`}`;
                  return II.crash(Rp.RENDER_RELOAD_SITE, iI.webgpu ? new Error(pI) : new Rp.GraphicsLostError(pI)), !1
                }
                wI = await EI.bindSession(eI, JI, (async II => (0, qp.B)(gI, zg, mI, II, Ak, await rI)))
              }
            } catch (aJ) {
              return function(II) {
                if (!Jx || !(0, hp.l)(II) || (0, bE.e)()) return !1;
                if (!(0, vJ.m)()) return vJ.y && (II.message += nk), !1;
                return (0, vJ.C)(), (0, Rp.reportGlOpenReload)(II.message), Ck(), Fk(`the renderer couldn't open (${II.message})`), !0
              }(aJ) || II.crash(zg, aJ), !1
            }(function(II, JI) {
              const iI = II,
                {
                  requestCapture: pI,
                  takeCapture: rI
                } = iI;
              if ("function" !== typeof pI || "function" !== typeof rI) return;
              const mI = {
                request() {
                  pI.call(iI, JI)
                },
                take() {
                  var II;
                  return null !== (II = rI.call(iI)) && void 0 !== II ? II : null
                }
              };
              window[RE] = mI
            })(JI, wI), Zu = wI, uu = !0;
            const eI = performance.now();
            return ku.boundAtMs = null !== (EI = (0, bE.C)()) && void 0 !== EI ? EI : eI, ku.indirectHangs = (0, bE.x)(), ku.restoresSkipped = (0, bE.F)(), console.info(`${lg} ${pI} renderer bound at ${Math.round(eI)} ms`), !II.isStopped
          }(QI, YI, aI, eI, LI, hI)) return null;
        MM = "webgl" === eI ? (0, UE.h)(aI) : null;
        const cJ = MM;
        null !== cJ && (0, lE.i)((() => cJ.UH()));
        null !== MM && null !== HI && MM.ensure(HI).catch((II => {
          console.warn(`${lg} WebGL2's ${HI} look did not load: a join asks again`, II)
        }));
        null !== eI && null !== ZI && (cu = new Br(ZI, hI !== qI, {
          runMid: II => gx || yM ? rp.Ub.Refused : QI.renderMid(II),
          midRefusal: II => gx || yM ? XM : QI.midRefusal(II),
          inGame: () => ix && Xe() && Ok()
        }));
        if (null !== eI) {
          var nJ, CJ, FJ;
          (0, QJ.r)(eI);
          const II = function(II, JI, iI) {
            return {
              canvas: JI,
              maxTextureSize: FE,
              bx: iI,
              resize: (II, JI, iI) => {
                (0, Pr.w)(rp.ub.Resize, 0, II / iI, JI / iI, (0, Pr.k)(iI))
              },
              restoreSize: () => {
                const JI = (0, Yi.q)(II);
                null !== JI && (0, Pr.w)(rp.ub.Resize, 0, JI.cssWidth, JI.cssHeight, (0, Pr.k)(JI.renderScale))
              },
              onFrameDrawn: II => (NE.add(II), () => {
                NE.delete(II)
              })
            }
          }(qI, hI, (() => !QI.isStopped && Xe()));
          xu = II, iI.e(286).then((() => iI(38668))).then((JI => {
            let {
              devTools: iI
            } = JI;
            QI.isStopped || iI.setHost(VE(II))
          }), (II => {
            console.warn(`${lg} the developer tools didn't load: no captures this session`, II)
          }));
          const JI = "webgpu" === eI && null !== (nJ = null === xI || void 0 === xI || null === (CJ = xI.adapter) || void 0 === CJ ? void 0 : CJ.vendor) && void 0 !== nJ ? nJ : null;
          Ku = {
            backend: eI,
            canvas: hI,
            element: qI,
            fallbackReason: null !== (FJ = null === xI || void 0 === xI ? void 0 : xI.reason) && void 0 !== FJ ? FJ : null,
            adapterVendor: JI
          }, dk();
          try {
            (0, Pm.z)(eI, hI, JI)
          } catch (aJ) {
            (0, Pm.C)(), console.error(`${lg} the quality steps didn't start`, aJ)
          }
        }
        const {
          storagePullBreaks: NJ,
          splitPassBreaks: AJ
        } = await LI;
        AJ && console.warn(`${lg} split_pass_breaks on: Windows Adreno 7xx (N-103) or ?sceneDepth=off`);
        const VJ = function(II, JI, iI) {
          var pI;
          const rI = null !== (pI = null === II || void 0 === II ? void 0 : II.reason) && void 0 !== pI ? pI : "none";
          return vE.has(rI) ? {
            messageKey: JI ? "shaderPack:failedWebGpuDisabledUntilRestart" : "shaderPack:failedNoWebGpu",
            noAdapter: !0
          } : "not_requested" === rI && "override" === (null === II || void 0 === II ? void 0 : II.source) ? {
            messageKey: "shaderPack:failedRendererOverride",
            noAdapter: !1
          } : {
            messageKey: zE.has(rI) && !iI ? "shaderPack:failedWebGpuOff" : "shaderPack:failedNoWebGpu",
            noAdapter: !1
          }
        }(xI, (0, Xi.m)(), (0, qi.b)());
        if ((0, sr.r)("webgpuloss")) {
          var GJ, jJ;
          const II = {
            backend: eI,
            reason: null !== (GJ = null === xI || void 0 === xI ? void 0 : xI.reason) && void 0 !== GJ ? GJ : null,
            source: null !== (jJ = null === xI || void 0 === xI ? void 0 : xI.source) && void 0 !== jJ ? jJ : null,
            storagePullBreaks: NJ,
            noWebGpu: VJ.messageKey
          };
          (0, Dg.d)((JI => {
            JI.noteWasmPick(II)
          }))
        }
        const oJ = "webgpu" === eI || "webgl" === eI && (0, QE.i)();
        if (wM = (0, qJ.i)(oJ ? QI : null, oJ && null !== (EI = null === (gI = Zw) || void 0 === gI ? void 0 : gI.pagePreviews().jk) && void 0 !== EI ? EI : null, VJ, Gk, oJ ? MM : null), gx) return null;
        if (rJ.reserveAtJoin((0, iE.i)(null !== vI && void 0 !== vI ? vI : Tp.i)), QI.isStopped) return null;
        const sJ = function() {
            const II = (0, OE.f)();
            return null === II ? null : new YE(II)
          }(),
          tJ = II => {
            var JI, iI;
            if (yw === QI) {
              if (qM = performance.now(), hM = !1, null !== sJ && void 0 !== sJ && sJ.skips(II, Ok())) return cM++, void requestAnimationFrame(tJ);
              if (null === (JI = cu) || void 0 === JI || JI.animationFrame(II), null !== yu) try {
                yu.animationFrame(II)
              } catch (aJ) {
                Yk(aJ)
              }
              if (function(II, JI) {
                  return JI && !gx && !yM && He() && Xe() && II.framePaces(performance.now())
                }(QI, ix)) {
                var pI;
                if (cM++, Su.animationFrame(qM, "paced", ix), QI.writePendingInput(), (0, zI.e)(II, Ie), ak(!1, II), null !== yu) try {
                  yu.framePaced()
                } catch (aJ) {
                  Yk(aJ)
                }
                return null === (pI = cu) || void 0 === pI || pI.afterAnimationFrame(II, "paced", qM), void requestAnimationFrame(tJ)
              }
              Bk(QI, ix, "budget", !0, "animationFrame") && (Su.animationFrame(qM, QI.lastFrameKind, ix), (0, Ki.j)(QI.lastFrameKind) && Xe() && (0, zI.e)(II, Ie), ak(ix && Uu, II), zu.frame(QI.lastFrameKind, ix && Xe(), II), Bu.frame(QI.lastFrameKind, ix && Xe()), (0, Ki.d)(QI.lastFrameKind) && Xi.M.drew(), Ve(QI), rJ.afterFrame(), null === (iI = cu) || void 0 === iI || iI.afterAnimationFrame(II, QI.lastFrameKind, qM), requestAnimationFrame(tJ))
            }
          },
          SJ = () => {
            requestAnimationFrame(tJ), QI.warmBeforeJoin((0, om.c)(null), Kp.m.Home)
          };
        ! function(II, JI) {
          return function(II, JI, iI) {
            return "after_answer" === iI && II && "webgpu" !== JI
          }(II, JI, mi.c.wasm_boot_after_matchmake_v1)
        }(Jx, eI) ? SJ(): (0, ii.h)(Pw).then((() => {
          gx || QI.isStopped || SJ()
        }));
        0 === ex && function(II) {
          if (II.has("inputLog") && (0, ym.f)((II => {
              let {
                action: JI,
                down: iI,
                press: pI
              } = II;
              console.info(`${nm} input ${JI} ${iI?"down":"up"} press ${pI} at ${performance.now().toFixed(1)}`)
            })), II.has("inputDump")) {
            const II = [];
            Cm = II, Object.assign(window, {
              bloxdInputDump: () => II.join("\n")
            })
          }
        }(new URLSearchParams(window.location.search));
        return vw = function(II) {
          let JI = null;
          const iI = () => {
              null !== JI && (clearInterval(JI), JI = null)
            },
            pI = () => {
              document.hidden ? JI ??= setInterval((() => {
                Qe(II) || iI()
              }), xw) : iI()
            };
          return document.addEventListener("visibilitychange", pI), pI(), () => {
            iI(), document.removeEventListener("visibilitychange", pI)
          }
        }(QI), QI
      })(II).then((II => {
        var iI;
        (JI(Aw), ow(null !== II), null !== II ? (cI = performance.now(), fI("ok"), Tu.reach("core_ready", performance.now())) : (oI(), Tu.done()), Ww(II), null === II) ? null === (iI = Zw) || void 0 === iI || iI.pagePreviews().endSession(null === (0, dJ.q)()): eM("booted")
      }), (II => {
        JI(Aw), ow(!1), oI(), Tu.done(), Ww(null), Fe({
          site: Bg,
          error: II,
          header: null
        }, Aw)
      }))
    }

    function Kx() {
      const II = Vw;
      null !== II && Dx().then((JI => {
        let {
          pageBuiltInAnimationPack: iI
        } = JI;
        iI().provide(II)
      }), (II => {
        console.warn(`${lg} the built-in animation pack's chunk did not load: lifeforms stay in their rest pose`, II)
      }))
    }
    const yx = new class {
      constructor(II) {
        this.deps = II, this.latest = 0, this.held = null
      }
      forgetInstance() {
        this.latest++, this.held = null
      }
      apply(II, JI) {
        return this.load(II, JI, 0)
      }
      async load(II, JI, iI) {
        var pI;
        const rI = ++this.latest,
          mI = this.deps.compiler;
        if (void 0 === JI || null === JI || "object" !== typeof JI || 0 === Object.keys(JI).length || null === mI) return this.drop(II), !1;
        if ((null === (pI = this.held) || void 0 === pI ? void 0 : pI.module) === II && (0, Pp.yd)(this.held.files, JI)) return !1;
        try {
          const [iI, pI] = await Promise.all([mI(), this.deps.builtIns()]);
          if (rI !== this.latest) return !1;
          const EI = await iI(JI, Hp, {
            builtIns: pI
          });
          if (rI !== this.latest) return !1;
          const gI = this.call(II, EI);
          if (void 0 === gI) throw new Xp("the compiled animations didn't read against the built-in pack");
          return this.held = {
              module: II,
              files: JI
            },
            function(II) {
              for (let JI = 0; JI + 2 < II.length; JI += 3) {
                ("error" === II[JI] ? console.error : console.warn)(`Animation for the texture pack: ${II[JI+1]}: ${II[JI+2]}`)
              }
            }(gI), !0
        } catch (gI) {
          var EI;
          if (rI !== this.latest) return !1;
          this.drop(II), 0 === iI && this.deps.warn("the texture pack's animations didn't load: lifeforms play the built-in ones", gI);
          const pI = (null !== (EI = this.deps.retryAfterMs) && void 0 !== EI ? EI : Lp)[iI];
          return void 0 === pI || gI instanceof Xp || (0, Dp.i)(II) || setTimeout((() => {
            rI === this.latest && this.load(II, JI, iI + 1)
          }), pI), !1
        }
      }
      call(II, JI) {
        try {
          return II.gR(JI)
        } catch (iI) {
          throw (0, Dp.l)(II, iI), iI
        }
      }
      clear(II) {
        this.latest++, this.drop(II)
      }
      drop(II) {
        const JI = this.held;
        if (this.held = null, (null === JI || void 0 === JI ? void 0 : JI.module) === II && !(0, Dp.i)(II)) try {
          this.call(II, null)
        } catch {}
      }
    }({
      compiler: Mp.c,
      builtIns: async () => {
        const {
          pageBuiltInAnimationPack: II
        } = await Dx();
        return II().whenSet()
      },
      warn: Gk
    });
    async function cx(II, JI) {
      let pI = !1;
      await nx({
        matchmake: async () => {
          const {
            guestJoinTarget: rI,
            guestJoinWithPack: mI
          } = await iI.e(161).then((() => iI(57142)));
          return pI ? rI(II, JI, sk()) : (pI = !0, mI(II, JI, (JI => tk(II, JI)), sk))
        },
        onFailure: II => {
          (0, Rp.showJoinFailure)(II, Aw)
        },
        rejoin: Qx,
        invalidateTrafficCode: Ux
      })
    }
    async function nx(II) {
      var JI;
      let {
        matchmake: iI,
        onFailure: rI,
        rejoin: mI,
        invalidateTrafficCode: EI,
        pageReady: gI,
        signal: wI
      } = II;
      const MI = () => !0 === (null === wI || void 0 === wI ? void 0 : wI.aborted);
      let uI;
      null === (JI = kx) || void 0 === JI || JI.cancel();
      const xI = DE.e.rejoinHold();
      sM = null, Me(), (0, ir.f)();
      const kI = (0, Bp.cb)("wasm", fe);
      let eI = !1,
        PI = performance.now();
      try {
        if (!await fw) return {
          kind: "stopped"
        };
        if (MI()) return {
          kind: "lJ"
        };
        Lx().catch((() => {}));
        let II = await iI();
        var LI, XI;
        if (PI = performance.now(), !MI()) oe(null !== (LI = null === (XI = II.target.session) || void 0 === XI ? void 0 : XI.gameNameWithVariation) && void 0 !== LI ? LI : null);
        const JI = () => performance.now() - II.matchedAt <= II.freshMs,
          pI = Fx(II.target).catch((() => {}));
        if (JI() && !MI() && (uI = new Ym(II.target, {
            signal: wI
          })), MI()) {
          if (xx) return {
            kind: "lJ"
          }
        } else Ce();
        const rI = performance.now();
        let EI = () => {};
        MI() || (EI = function(II, JI) {
          tI(), II || NI || null !== FI && "ok" !== FI || (NI = !0, (0, DI.K)("wasm_boot_wait", performance.now(), `${CI}:${JI()}:${(0,qI.h)()}`)), bI++;
          let iI = !1;
          return () => {
            iI || (iI = !0, bI--)
          }
        }(bw, aJ.l), null === wI || void 0 === wI || wI.addEventListener("abort", EI, {
          once: !0
        }));
        const xI = await jw;
        if (EI(), null === wI || void 0 === wI || wI.removeEventListener("abort", EI), null === xI) return {
          kind: "stopped"
        };
        var HI;
        if (function(II) {
            var JI, iI;
            if (hI.b.markGameEngineConstructed(), nI) return;
            nI = !0;
            const pI = Math.max(II, null !== (JI = KI) && void 0 !== JI ? JI : II);
            (0, ZI.l)("ready", Math.max(0, (null !== (iI = yI) && void 0 !== iI ? iI : pI) - pI) / 1e3)
          }(rI), MI() || (null !== yI && null !== cI ? (0, DI.K)("wasm_core_ready", cI) : console.warn("[bloxd-wasm-client] a join found the core before boot marked its steps"), II.target.session && Ow(II.target.session.gameNameWithVariation)), await pI, !JI() && !MI()) null === (HI = uI) || void 0 === HI || HI.rematched(), II = await iI(), PI = performance.now();
        if (MI()) return {
          kind: "lJ"
        };
        const kI = await async function(II) {
          var JI, iI, pI;
          let {
            signal: rI,
            rejoin: mI = null,
            early: EI,
            pageReady: gI
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (null !== rI && void 0 !== rI && rI.aborted) throw new DOMException("the join was left", "AbortError");
          const wI = (MI = BM, uI = performance.now(), null !== MI && uI - MI < Wm);
          var MI, uI;
          BM = null;
          const xI = new AbortController,
            kI = null !== (JI = null === (iI = II.session) || void 0 === iI ? void 0 : iI.gameNameWithVariation) && void 0 !== JI ? JI : null;
          oe(kI), bx({
            controller: xI,
            game: kI
          }), Iu = null, null === (pI = ru) || void 0 === pI || pI.abort(), ru = null, Eu = !1, gu = null, wu.clear();
          const eI = () => {
            (0, Mi.j)(xI, (0, Mi.g)(rI))
          };
          null === rI || void 0 === rI || rI.addEventListener("abort", eI, {
            once: !0
          }), Ce();
          try {
            var PI, LI, XI, HI, qI, hI, ZI;
            const JI = await jw;
            if (null === JI || JI.isStopped || gx) throw new Error("no core is running to join a game with");
            if (JI.warmBeforeJoin((0, om.c)(null !== (PI = null === (LI = II.session) || void 0 === LI ? void 0 : LI.gameNameWithVariation) && void 0 !== PI ? PI : null), Kp.m.Play), II.session && null !== wM) {
              const JI = await Ax(wM.join(II.session.gameNameWithVariation), xI.signal);
              if ((0, sr.r)("webgpuloss")) {
                const iI = II.session.gameNameWithVariation,
                  pI = wM.couldntRunInJoinedGame();
                (0, Dg.d)((II => II.noteWasmJoin(iI, JI, pI)))
              }
              if (null !== JI) throw new qJ.e(JI)
            } else null !== wM && await Ax(wM.joinWithoutGame(), xI.signal);
            const [, , , {
              joinRoom: iI
            }] = await Ax((0, ri.b)(Promise.all([(0, BI.l)(JI), Fx(II), null === gI || void 0 === gI ? void 0 : gI(), Lx(), uM()]), xI.signal), xI.signal), pI = II.session, rI = pI ? {
              ...zx,
              attachSocket: JI => {
                const iI = mk(JI, II.endpoint);
                var rI;
                null !== iI && (TM = {
                  conn: iI,
                  info: pI
                }, null === (rI = dM) || void 0 === rI || rI(pI.playerDbId));
                return iI
              }
            } : zx, MI = (0, ri.f)(xI.signal), uI = {
              ...rI,
              attachSocket: II => (MI(), rI.attachSocket(II))
            }, kI = await iI(uI, II, {
              signal: xI.signal,
              early: EI
            }).finally(MI).catch((II => {
              throw function(II) {
                if (!(II instanceof uJ.b)) return II;
                if ("roomError" === II.stage && null !== gu) return Cx(new uJ.b(II.message, II.stage, II.code, gu), II);
                const JI = "closed" === II.stage && null !== Ju ? wu.get(Ju.conn) : void 0;
                return void 0 === JI ? II : Cx(new uJ.b(II.message, II.stage, JI.code, null, II.socketOpened), II)
              }(II)
            }));
            if (fM !== xI) throw kI.leave(), new DOMException("the join was left", "AbortError");
            sx(kI), (0, HE.b)().join(), null === (XI = Yw) || void 0 === XI || XI.newGame();
            const eI = function(II, JI) {
              var iI, pI;
              const {
                session: rI
              } = II, mI = void 0 === rI ? II.joinOptions.lobbyName : rI.lobbyName;
              return {
                endpoint: II.endpoint,
                game: null !== (iI = null === rI || void 0 === rI ? void 0 : rI.gameNameWithVariation) && void 0 !== iI ? iI : II.roomName,
                lobby: String(null !== mI && void 0 !== mI ? mI : null),
                sessionId: JI,
                postCookies: null !== (pI = II.postCookies) && void 0 !== pI ? pI : null
              }
            }(II, kI.seat.sessionId);
            oM.set(kI, eI), dm(eI);
            const KI = performance.now(),
              yI = {
                conn: kI.conn,
                rejoin: mI,
                game: null !== (HI = null === (qI = II.session) || void 0 === qI ? void 0 : qI.gameNameWithVariation) && void 0 !== HI ? HI : "",
                joinedAt: KI,
                rejoinedAt: wI ? KI : null,
                overflow: null
              };
            aM = yI,
              function(II, JI) {
                ek();
                const iI = {
                  endpoint: JI,
                  roomId: II.seat.room.roomId,
                  heldConn: 0,
                  dropCode: 0,
                  pendingHold: null,
                  resume: new sp({
                    reconnect: (II, JI, pI) => async function(II, JI, iI, pI) {
                      const {
                        roomId: rI,
                        roomToken: mI
                      } = Dk(II, JI), EI = yw;
                      if (null === EI || EI.isStopped || gx) throw new Error("no core is running to resume the game on");
                      const {
                        resumeRoom: gI
                      } = await Ax(Lx(), iI), wI = {
                        ...zx,
                        attachSocket: JI => OM !== II || 0 === II.heldConn ? (JI.close(), null) : mk(JI, II.endpoint, !0)
                      };
                      return gI(wI, II.endpoint, rI, mI, {
                        signal: iI,
                        onAttached: pI
                      })
                    }(iI, II, JI, pI),
                    releaseSeat: II => {
                      !async function(II, JI) {
                        const {
                          roomId: iI,
                          roomToken: pI
                        } = Dk(II, JI);
                        try {
                          const {
                            leaveHeldSeat: JI
                          } = await Lx();
                          await JI(II.endpoint, iI, pI)
                        } catch (rI) {
                          console.warn(`${lg} the held seat of a game left while it reconnected couldn't be released`, rI)
                        }
                      }(iI, II)
                    },
                    isLive: () => OM === iI && null !== aM && !gx,
                    RV: II => {
                      zM = II, kk()
                    },
                    onReconnected: II => {
                      ! function(II) {
                        const JI = jM;
                        if (null !== JI && JI !== II) {
                          const iI = oM.get(JI);
                          void 0 !== iI && oM.set(II, iI), Yu === JI && (Yu = II),
                            function(II, JI) {
                              Si === II && (Si = JI)
                            }(JI, II), JI.detach()
                        }
                        sx(II)
                      }(II)
                    },
                    onGaveUp: (II, JI) => {
                      ! function(II, JI, iI) {
                        var pI, rI;
                        console.warn(`${lg} gave up reconnecting (${iI.reason}, ${iI.attempts} attempts)`, iI.lastError), (0, Rp.reportReconnectGaveUp)(iI, Aw);
                        const mI = null !== (pI = null === (rI = aM) || void 0 === rI ? void 0 : rI.rejoin) && void 0 !== pI ? pI : null;
                        Pk(II, "gaveUp"), Sx();
                        const EI = {
                          code: II.dropCode,
                          name: null,
                          reason: gw,
                          canReconnect: !JI,
                          automaticallyReconnect: !1,
                          requiresRefresh: !1
                        };
                        vx(EI, JI ? null : mI, !1, {
                          reasonKey: ww,
                          canPlayAgain: JI
                        })
                      }(iI, II, JI)
                    }
                  })
                };
                OM = iI, null !== YM && YM.conn === II.conn && iI.resume.onInitialInfo(YM)
              }(kI, II.endpoint), performance.mark(TE.h), null === (hI = Cu) || void 0 === hI || hI.joined(), null === (ZI = Fu) || void 0 === ZI || ZI.joined(), (0, DI.K)("wasm_joined", KI), Tu.reach("joined", KI), JI.warmBeforeJoin(new Uint32Array, Kp.m.Joined), setTimeout((() => {
                jM === kI && (0, DI.s)()
              }), 0), Kx(), console.info(`${lg} joined ${II.roomName} as ${kI.seat.sessionId} at ${Math.round(performance.now())} ms`);
            const cI = Iu;
            Iu = null, null !== cI && ax(yI, cI.mask, cI.frames);
            const nI = wu.get(kI.conn);
            return wu.clear(), void 0 !== nI && (sx(null), lx(kI.conn, nI.code, nI.reason)), kI
          } finally {
            var KI;
            null === rI || void 0 === rI || rI.removeEventListener("abort", eI), fM === xI && fx(jM, null), (null === (KI = Ju) || void 0 === KI ? void 0 : KI.join) === xI && (Ju = null)
          }
        }(II.target, {
          signal: wI,
          rejoin: mI(II.target),
          early: uI,
          pageReady: gI
        });
        return eI = !0, {
          kind: "joined",
          game: kI
        }
      } catch (VI) {
        if (VI instanceof DOMException && "AbortError" === VI.name || MI()) return {
          kind: "lJ"
        };
        if (gx) return {
          kind: "stopped"
        };
        if (Eu && (Eu = !1, await EI().catch((II => {
            console.warn(`${lg} the cached traffic code could not be dropped`, II)
          }))), !xx && null === await jw) return {
          kind: "stopped"
        };
        if (VI instanceof qJ.e) return rI(VI, performance.now() - PI), {
          kind: "failed",
          error: VI,
          reloading: !1
        };
        const II = VI instanceof uJ.b && VI.code === pI.e.outdatedVersion.code,
          JI = () => null === jM,
          iI = await le({
            site: Rp.JOIN_SITE,
            error: VI,
            outdated: II
          }, (() => {
            rI(VI, performance.now() - PI)
          }), {
            stillWanted: JI
          });
        return {
          kind: "failed",
          error: VI,
          reloading: iI
        }
      } finally {
        var AI;
        eI || kI.end(), DE.e.releaseHold(xI);
        const II = null === (AI = uI) || void 0 === AI ? void 0 : AI.release();
        II && (0, Rp.reportUnusedSeat)(II, Aw)
      }
    }

    function Cx(II, JI) {
      return II.stack = JI.stack, II
    }

    function Fx(II) {
      return II.session ? aw.forJoin(II.session.gameNameWithVariation) : Promise.resolve()
    }

    function Nx(II, JI) {
      aw.ahead(II, JI)
    }

    function Ax(II, JI) {
      return (0, Mi.u)(JI), new Promise(((iI, pI) => {
        const rI = () => {
          pI((0, Mi.g)(JI))
        };
        JI.addEventListener("abort", rI, {
          once: !0
        }), II.then((II => {
          JI.removeEventListener("abort", rI), iI(II)
        }), (II => {
          JI.removeEventListener("abort", rI), pI(II)
        }))
      }))
    }

    function Vx() {
      bx(null, arguments.length > 0 && void 0 !== arguments[0] && arguments[0])
    }

    function bx(II) {
      var JI, iI, pI;
      let rI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      var mI;
      (pe(null === II ? "left" : "replaced"), null === II && Tu.done(), null === (JI = Fu) || void 0 === JI || JI.left(), function() {
        const II = OM;
        null !== II && Pk(II, "left")
      }(), null === tw || tw.left) || (tw.left = !0, null === (mI = (0, BI.i)()) || void 0 === mI || mI.socketLeft(), (0, eI.s)({
        websocketUrl: null
      }));
      fM && (0, Mi.j)(fM, new DOMException("the join was left", "AbortError")), Sx(null !== II), null === (iI = wM) || void 0 === iI || iI.leave();
      const EI = jM;
      null !== II && DE.e.setGame(II.game), fx(null, null !== (pI = null === II || void 0 === II ? void 0 : II.controller) && void 0 !== pI ? pI : null), (0, HE.b)().leave(rI), null === EI || void 0 === EI || EI.leave(), null === II && (jx = !0, ox()), tx(0), (0, Ji.f)()
    }

    function Wx() {
      return null !== yw && 0 !== (yw.headerWord(mp.I.LoadSteps) & mp.V.PlayerBound) && He() && !zu.isShown()
    }

    function Gx() {
      let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
      const JI = performance.now();
      return (0, Np.m)(II, JI - iu, JI - pu)
    }
    let jx = !1;

    function ox() {
      const II = yw;
      !jx || yM || ix || (jx = !1, gx || null === II || II.isStopped || II.releaseLeftGame())
    }

    function fx(II, JI) {
      null !== JI && JI !== fM && (lu = document.hidden), null === II ? vu.end() : null === jM && vu.join(Wx);
      const iI = II !== jM;
      if (jM = II, fM = JI, Ru.joined(II), iI && null !== yu) try {
        yu.joinChanged()
      } catch (pI) {
        Yk(pI)
      }
      null === jM && null === fM || (jx = !1), null === jM && null === fM && DE.e.setGame(void 0)
    }

    function sx(II) {
      fx(II, fM)
    }

    function tx(II) {
      const JI = yw;
      return null !== Dw && !gx && null !== JI && !JI.isStopped && (!!Dw(uJ.g, 0, (0, uJ.z)(II)) && (FM = !0, 0 === II || yM || Bk(JI, !1, "all"), !0))
    }

    function Sx() {
      var II, JI;
      arguments.length > 0 && void 0 !== arguments[0] && arguments[0] || (0, Bp.e)();
      const iI = null !== (II = null === (JI = aM) || void 0 === JI ? void 0 : JI.overflow) && void 0 !== II ? II : null;
      aM = null, null !== iI && (0, Rp.reportEventOverflow)(iI, Aw)
    }

    function Tx() {
      null !== jM || null !== fM ? Vx(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) : Ek()
    }

    function dx(II, JI) {
      console.warn(`${lg} the event buffer refused records in ${JI} frames (categories ${II})`), gx || (null !== aM ? ax(aM, II, JI) : null !== fM && function(II, JI, iI) {
        var pI;
        const rI = function(II, JI) {
          return null === II ? "drop" : II.activated ? "keep" : 0 !== (JI & mp.w.NetSession) ? "fail" : "drop"
        }((null === (pI = Ju) || void 0 === pI ? void 0 : pI.join) === II ? Ju : null, JI);
        "keep" === rI ? Iu = {
          mask: JI,
          frames: iI
        } : "fail" === rI && (0, Mi.j)(II, new Error("the join's net session was lost to an event overflow"))
      }(fM, II, JI))
    }

    function ax(II, JI, iI) {
      const pI = II.overflow ??= {
        frames: 0,
        acks: 0,
        mask: 0,
        outcome: null
      };
      pI.frames += iI, pI.acks++, pI.mask |= JI;
      const rI = function(II, JI, iI) {
        if (0 === (II & mp.w.NetSession)) return "none";
        const pI = null !== JI.rejoinedAt && iI - JI.rejoinedAt < Gm;
        return null === JI.rejoin || pI ? "fail" : "rejoin"
      }(JI, II, performance.now());
      "none" !== rI && queueMicrotask((() => {
        if (aM !== II) return;
        const JI = "rejoin" === rI && Gx();
        pI.outcome = JI ? "rejoined" : "failed", vx(function(II, JI) {
          return {
            code: 0,
            name: "eventOverflow",
            reason: "Your game fell behind the server.",
            canReconnect: II,
            automaticallyReconnect: JI,
            requiresRefresh: !1
          }
        }(null !== II.rejoin, JI), II.rejoin, JI), Vx(), JI && (BM = performance.now())
      }))
    }

    function Ox() {
      Jx && function(II, JI) {
        let {
          mesh: iI,
          worldgen: pI,
          modelPool: rI
        } = II;
        "landingPage" === JI ? (null === iI || void 0 === iI || iI.stopWorkers(), null === pI || void 0 === pI || pI.stopWorker(), null === rI || void 0 === rI || rI.stopWorkers()) : ((0, ZJ.i)(JI) || "inGame" === JI) && (null === iI || void 0 === iI || iI.restartWorkers(), null === rI || void 0 === rI || rI.startWorkers())
      }({
        mesh: Yw,
        worldgen: Tw,
        modelPool: JM
      }, ZJ.d.get("gameState"))
    }

    function Yx(II) {
      ix = II, px && Rx(px, II), ox()
    }

    function Rx(II, JI) {
      II.style.visibility = JI ? "visible" : "hidden"
    }

    function Qx(II) {
      var JI;
      const iI = II.roomName,
        pI = null !== (JI = II.joinOptions.lobbyName) && void 0 !== JI ? JI : null;
      return () => {
        cx(iI, pI)
      }
    }

    function Ux() {
      return iI.e(161).then((() => iI(57142))).then((II => {
        let {
          invalidateGuestTrafficCode: JI
        } = II;
        return JI()
      })).catch((II => {
        console.warn(`${lg} the cached traffic code could not be dropped`, II)
      }))
    }

    function lx(II, JI, iI) {
      var rI, mI, EI;
      let gI = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      if (gx) return;
      if ((null === (rI = aM) || void 0 === rI ? void 0 : rI.conn) !== II) return void(null !== fM && wu.set(II, {
        code: JI,
        reason: iI
      }));
      pe("lost");
      const wI = (null === (mI = Yu) || void 0 === mI ? void 0 : mI.conn) !== II,
        {
          rejoin: MI,
          game: uI,
          joinedAt: xI
        } = aM;
      Sx(), ek();
      const kI = (0, wJ.f)(JI, (0, fm.d)(II));
      if (console.info(`${lg} the game's connection closed with code ${JI} (${null!==(EI=kI.name)&&void 0!==EI?EI:"unrecognised"})`), JI === pI.e.gameOrPluginKick.code || gI || (0, Rp.reportDisconnect)(kI, Aw, {
          closeReason: iI,
          sinceJoinedMs: performance.now() - xI,
          game: uI
        }), kI.requiresRefresh) {
        const II = "outdatedVersion" === kI.name,
          iI = new Error(`the game's connection closed with code ${JI}`),
          pI = () => null === aM && null === fM;
        return void le({
          site: Rp.JOIN_SITE,
          error: iI,
          outdated: II
        }, (() => {
          pI() && vx(kI, null, !1)
        }), {
          stillWanted: pI
        })
      }
      const eI = kI.canReconnect ? MI : null,
        PI = null !== eI && (kI.automaticallyReconnect || wI && lu && "inactivity" === kI.name) && Gx(JI);
      vx(kI, eI, PI)
    }

    function vx(II, JI, iI) {
      var rI;
      let mI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {
        reasonKey: null,
        canPlayAgain: !1
      };
      if (Ex) return;
      DE.e.unwantedLeave(iI && null !== JI && 0 === mu.size), null === (rI = ru) || void 0 === rI || rI.abort();
      const EI = new AbortController;
      ru = EI;
      const gI = null === JI ? null : () => {
        EI.signal.aborted || (EI.abort(), JI())
      };
      if (iI && null !== gI) {
        const JI = II.code === pI.e.roomOutOfMemory.code;
        iu = performance.now(), JI && (pu = iu);
        const iI = new ai.c(Np.e, (() => {
          iu = performance.now(), JI && (pu = iu), gI()
        }));
        EI.signal.addEventListener("abort", (() => {
          iI.stop()
        }))
      }
      const wI = {
        code: II.code,
        name: II.name,
        reason: II.reason,
        reasonKey: mI.reasonKey,
        reconnect: gI,
        reconnecting: iI,
        requiresRefresh: II.requiresRefresh,
        canPlayAgain: mI.canPlayAgain
      };
      if (mu.size > 0)
        for (const pI of [...mu]) try {
          pI(wI)
        } catch (MI) {
          console.error(`${lg} an unwanted-leave listener threw`, MI)
        } else fJ((0, WJ.i)(II, null !== gI, iI), EI.signal).then((JI => {
          JI && (null !== gI ? gI() : II.requiresRefresh && (0, hJ.l)())
        }))
    }
    const zx = {
      attachSocket: II => mk(II),
      onConnection: II => (Mu.add(II), () => {
        Mu.delete(II)
      }),
      sendRaw: (II, JI) => {
        const iI = tw;
        return null !== iI && iI.conn === II && Ze(iI, JI)
      },
      leaveRoom: tx,
      closeSocket: II => {
        var JI;
        (null === (JI = tw) || void 0 === JI ? void 0 : JI.conn) === II && Ek()
      },
      flushNet: gk
    };

    function Bx(II) {
      var JI;
      let {
        aux: iI,
        payload: pI
      } = II;
      null === (JI = yw) || void 0 === JI || JI.queueOptions(iI, pI)
    }

    function Ik(II, JI) {
      Bx(function(II, JI) {
        return tE = II ? {
          preventMovement: JI
        } : null, II ? SE(JI) : {
          aux: rp.ic.AdEnd,
          payload: sE
        }
      }(II, JI))
    }

    function Jk(II) {
      var JI;
      bM = II, null === (JI = yw) || void 0 === JI || JI.setUiPrefs(II)
    }

    function ik(II, JI) {
      Nw.setMaster(II, JI)
    }

    function pk(II) {
      var JI;
      WM = II, null === (JI = yw) || void 0 === JI || JI.setEnvPrefs(II)
    }

    function rk(II) {
      var JI;
      GM = II, null === (JI = yw) || void 0 === JI || JI.setLookPrefs(II)
    }

    function mk(II) {
      var JI;
      let iI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new URL(II.url).origin,
        pI = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      if (II.readyState === WebSocket.CLOSING || II.readyState === WebSocket.CLOSED) return console.warn(`${lg} a closing or closed socket can't be attached`), null;
      const rI = yw;
      if (!rI || rI.isStopped) return console.warn(`${lg} no core is running to attach a socket to`), II.close(), null;
      if (null === (0, BI.i)()) return console.warn(`${lg} the game has not started to attach a socket to`), II.close(), null;
      if (DM > rp.x) return console.warn(`${lg} this core has attached all the sockets it can; reload to play on`), II.close(), null;
      if (FM && !yM && (Bk(rI, !1, "all"), rI.isStopped || gx)) return II.close(), null;
      Ek();
      const mI = DM++;
      if (!qk(rI, "open", mI, pI ? rp.fc.Resume : 0)) return II.close(), null;
      pI || Ii.d.reset(), Ju = null === fM ? null : {
        join: fM,
        conn: mI,
        activated: !1
      }, II.binaryType = "arraybuffer";
      const EI = new tp((() => {
          ! function(II, JI) {
            if (tw !== JI || II.isStopped || null === uk(JI, mw)) return;
            JI.detach(), tw = null, Mk(II, JI, mw, "", !0), JI.ws.close()
          }(rI, gI)
        })),
        gI = {
          ws: II,
          conn: mI,
          pending: [],
          pendingBytes: 0,
          left: !1,
          resume: pI,
          token: null,
          detach: () => {
            EI.dispose(), II.removeEventListener("message", wI), II.removeEventListener("open", MI), II.removeEventListener("close", uI)
          }
        },
        wI = II => {
          if (II.data instanceof ArrayBuffer) {
            var JI;
            const iI = new Uint8Array(II.data);
            EI.heard(), gI.token = null !== (JI = (0, Sp.e)(iI)) && void 0 !== JI ? JI : gI.token,
              function(II, JI, iI) {
                Te(II, (() => {
                  II.rings.net.writeFrame(JI, iI) || II.crash(Kp.w, `a socket frame of ${iI.byteLength} bytes did not fit the net-in ring`)
                }));
                const pI = II.rings.net.cursor >= rw;
                !Re() && (pI || II.netWrittenSinceFrame >= pw) && Bk(II, !1, document.hidden ? "all" : "budget");
                Ue(II)
              }(rI, mI, iI)
          }
        },
        MI = () => {
          pI || (0, DI.K)("wasm_socket_open", performance.now());
          for (const JI of gI.pending.splice(0)) II.send(JI);
          gI.pendingBytes = 0
        },
        uI = II => {
          if (tw === gI && rI.rings.net.cursor > 0 && Bk(rI, !1, "all"), tw === gI) {
            if (gI.detach(), tw = null, Mk(rI, gI, II.code, II.reason) || wk(rI, gI)) return;
            qk(rI, "close", mI), xk(mI, gI.left), lx(mI, II.code, II.reason)
          }
        };
      return II.addEventListener("message", wI), II.addEventListener("open", MI), II.addEventListener("close", uI), tw = gI, null === (JI = (0, BI.i)()) || void 0 === JI || JI.socketAttached(mI), (0, eI.s)({
        websocketUrl: iI
      }), mI
    }

    function Ek() {
      const II = tw;
      if (!II) return;
      const JI = yw,
        iI = II.resume;
      iI && (gk(), tw !== II) || (tw = null, II.detach(), II.ws.close(), null !== JI && (wk(JI, II) || iI && Mk(JI, II, Ew)) || (null !== JI && qk(JI, "close", II.conn), xk(II.conn, II.left)))
    }

    function gk() {
      const II = yw;
      null !== II && !II.isStopped && !gx && !yM && II.rings.net.cursor > 0 && Bk(II, !1, "all")
    }

    function wk(II, JI) {
      var iI;
      if (!JI.resume) return !1;
      const pI = OM;
      return null !== pI && null !== JI.token && "" !== JI.token && (pI.pendingHold = {
        conn: JI.conn,
        token: `${pI.roomId}:${JI.token}`
      }), qk(II, "close", JI.conn), null === (iI = (0, BI.i)()) || void 0 === iI || iI.socketDetached(JI.conn), !0
    }

    function Mk(II, JI, iI) {
      let pI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "",
        rI = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
      const mI = uk(JI, iI);
      if (null === mI) return !1;
      const {
        held: EI,
        token: gI,
        game: wI,
        joinedAt: MI
      } = mI;
      if (!qk(II, "close", JI.conn, rp.C.Held)) return !0;
      console.warn(`${lg} the game's connection ${rI?"went silent":`dropped with code ${iI}`}, holding it`);
      const uI = {
        closeReason: pI,
        sinceJoinedMs: performance.now() - MI,
        game: wI
      };
      return (0, Rp.reportDisconnect)((0, wJ.f)(iI), Aw, uI, rI ? "silent" : void 0), EI.heldConn = JI.conn, EI.dropCode = iI, EI.pendingHold = {
        conn: JI.conn,
        token: `${EI.roomId}:${gI}`
      }, yM || Bk(II, !1, "all"), !0
    }

    function uk(II, JI) {
      const iI = OM,
        rI = aM,
        mI = II.token;
      return null === iI || null === rI || gx || II.left || rI.conn !== II.conn || null === mI || "" === mI ? null : (0, pI.h)(JI) && iI.resume.canHoldSeat() ? {
        held: iI,
        token: mI,
        game: rI.game,
        joinedAt: rI.joinedAt
      } : null
    }

    function xk(II, JI) {
      var iI;
      null === (iI = (0, BI.i)()) || void 0 === iI || iI.closeGame(II), (0, fE.d)().close(II), JI || (0, eI.s)({
        websocketUrl: null
      })
    }

    function kk() {
      const II = zM;
      if (null === II) return;
      const JI = (0, BI.i)();
      gx || null === JI || JI.RV(II) ? zM = null : performance.now() - NM.pause >= uw && (NM.pause = performance.now(), console.warn(`${lg} the cmd ring had no room for SetPaused(${II}): written before the next frame`))
    }

    function ek() {
      const II = OM;
      OM = null, null === II || void 0 === II || II.resume.dispose()
    }

    function Pk(II, JI) {
      var iI, pI;
      const {
        heldConn: rI
      } = II, mI = II.resume.resumingConn;
      II.heldConn = 0, II.pendingHold = null, OM === II && (OM = null), "left" === JI ? II.resume.leave() : II.resume.dispose(), 0 === vM || (null === (iI = tw) || void 0 === iI ? void 0 : iI.conn) !== vM || "left" === JI && (null === (pI = jM) || void 0 === pI ? void 0 : pI.conn) === vM || Hk(vM), "gaveUp" === JI && 0 !== mI && Hk(mI), 0 !== rI && "refused" !== JI && (console.info(`${lg} the game held through its drop ${"left"===JI?"was left":"is given up"}`), null === yw || yw.isStopped || qk(yw, "close", rI), xk(rI, !1))
    }

    function Dk(II, JI) {
      const iI = JI.indexOf(":");
      return {
        roomId: iI < 0 ? II.roomId : JI.slice(0, iI),
        roomToken: JI.slice(iI + 1)
      }
    }

    function Lk(II) {
      (0, HI.logClientMeasurement)("join_preload", II, {
        client: "wasm"
      })
    }

    function Xk(II) {
      var JI;
      YM = II;
      const iI = II.replayOffer && lM !== II.conn;
      UM = iI ? II.conn : 0, RM = iI || QM.has(II.conn) ? 0 : II.conn, SI.admitted(), II.conn === vM && (vM = 0);
      const pI = OM;
      null !== pI && (null === (JI = aM) || void 0 === JI ? void 0 : JI.conn) === II.conn && pI.resume.onInitialInfo(II)
    }

    function Hk(II) {
      var JI;
      const iI = tw;
      (null === iI || void 0 === iI ? void 0 : iI.conn) === II && (iI.left = !0, null === (JI = (0, BI.i)()) || void 0 === JI || JI.socketLeft(), (0, eI.s)({
        websocketUrl: null
      }), tx(II) ? setTimeout((() => {
        tw === iI && Ek()
      }), uJ.c) : Ek())
    }

    function qk(II, JI, iI) {
      let pI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        rI = !1;
      return Te(II, (() => {
        const {
          net: mI
        } = II.rings;
        rI = "open" === JI ? mI.writeOpen(iI, pI) : mI.writeClose(iI, pI), rI || II.crash(Kp.w, `a socket ${JI} did not fit the net-in ring`)
      })), rI
    }

    function hk(II, JI, iI) {
      let pI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const rI = "noContext" === JI ? "noContext" : "blockedAfterLoss" === JI ? "graphicsLost" : II;
      (0, Rp.showUnsupported)(rI, "unsupported", iI, {
        ...pI,
        decline: JI
      })
    }
    const Zk = 1500;

    function Kk(II) {
      return (0, qp.s)(II) && (0, qp.v)(II)
    }
    const yk = "wasmNoContextWaited";

    function ck(II, JI) {
      const iI = (0, qp.v)(II),
        pI = iI ? (0, qp.Cb)() : "",
        rI = JI || (0, qp.mb)(pI) ? "blockedAfterLoss" : iI ? "noContext" : "unsupported",
        mI = `No WebGPU or WebGL2, and WebGL1 lacks ${II.missing.join(", ")}`;
      return {
        decline: rI,
        detail: "" === pI ? mI : `${mI}; ${pI}`,
        details: {
          missing: II.missing.join(",")
        },
        retries: "unsupported" !== rI && Jx
      }
    }
    const nk = "; again after a reload";

    function Ck() {
      try {
        ye()
      } catch (II) {
        console.warn(`${lg} stopping before the reload threw`, II)
      }
    }

    function Fk(II) {
      console.warn(`${lg} ${II}: reloading once more onto the wasm client`), (0, bE.q)(), (0, Rp.flushCrashReports)(hJ.d).then(hJ.l, hJ.l)
    }

    function Nk() {
      return Jx && "address" !== vJ.r.reason
    }

    function Ak(II, JI, iI, pI) {
      return Du(II, JI, iI, pI)
    }

    function Vk() {
      null === Hu || null === yw || yw.isStopped || gx || null !== pM || null === Dw || (pM = Hu(Dw, Gk, jk().follow))
    }

    function bk() {
      var II, JI, iI;
      return null !== (II = null === (JI = Cw) || void 0 === JI || null === (iI = JI.textures) || void 0 === iI ? void 0 : iI.files()) && void 0 !== II ? II : null
    }

    function Wk(II) {
      jk().follow((JI => {
        null !== JI && Promise.all([Promise.all([iI.e(304), iI.e(65)]).then((() => iI(57202))), (0, bE.I)()]).then((II => {
          let [{
            followPagePackFiles: iI
          }, pI] = II;
          const rI = null === pI || (0, qp.s)(pI) ? "webgl" : pI.backend;
          iI(JI, PE.e, rI, (II => {
            PE.e.setPageFiles(II)
          }), Gk)
        }), (JI => {
          console.warn(`${lg} the texture pack's files didn't load: the previews draw the shipped ones until the next opens`, JI), II()
        }))
      }))
    }

    function Gk(II, JI) {
      console.warn(`${lg} ${II}`, JI)
    }

    function jk() {
      return nw ??= new Ig({
        load: II => Promise.all([iI.e(304), iI.e(81)]).then((() => iI(57207))).then((JI => {
          let {
            startPageTexturePackFeed: iI
          } = JI;
          return iI(Gk, II)
        })),
        store: OI.d,
        qx: II => {
          jw.then((() => {
            (0, Rp.reportTexturePackFeedLoadFailure)(II, Aw)
          }))
        }
      }), nw
    }
    const fk = II => jk().follow(II);

    function sk() {
      return jk().loaded()
    }
    const tk = function(II, JI, iI) {
        let pI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => performance.now(),
          rI = 0;
        return async function(mI, EI) {
          let gI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !0;
          const wI = ++rI,
            MI = pI() + JI,
            uI = await
          function(II, JI) {
            let iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {};
            return new Promise((pI => {
              const rI = setTimeout((() => {
                pI(null), II.then((II => {
                  null !== II && (II.joinedWithout(), iI(II))
                }))
              }), JI);
              II.then((II => {
                clearTimeout(rI), pI(II)
              }))
            }))
          }(II(mI), JI, (II => {
            wI === rI && gI() && EI(II, pI() + JI).catch((II => {
              iI("the texture pack step after the join failed", II)
            }))
          }));
          return null === uI ? null : EI(uI, MI)
        }
      }((II => (0, SJ.k)(II) ? jk().request() : jk().forJoin()), BE.e, Gk),
      Sk = function(II, JI) {
        let iI = !1;
        return {
          setGamePackConfirm: II => {
            iI = null !== II, JI(II)
          },
          packStep: (JI, pI, rI) => II(JI, pI, (() => iI && rI()))
        }
      }(tk, (II => {
        jk().setGamePackConfirm(II)
      }));

    function Tk(II) {
      Sk.setGamePackConfirm(II)
    }

    function dk() {
      if (gx || null !== yu || null === qu || null === Ku) return;
      const {
        backend: II,
        canvas: JI,
        fallbackReason: iI,
        adapterVendor: pI
      } = Ku, rI = qu;
      qu = null;
      try {
        yu = rI({
          backend: II,
          canvas: JI,
          fallbackReason: iI,
          adapterVendor: pI,
          joinedGame: () => gx ? null : jM,
          canSend: () => !gx && null !== jM && jM.conn === RM,
          inGame: Ok,
          shaderPackReach: () => {
            var II, JI;
            return null !== (II = null === (JI = wM) || void 0 === JI ? void 0 : JI.reachInJoinedGame()) && void 0 !== II ? II : null
          },
          shaderPackImpl: () => {
            var II, JI;
            return null !== (II = null === (JI = wM) || void 0 === JI ? void 0 : JI.implInJoinedGame()) && void 0 !== II ? II : null
          },
          shaderPackSpotFrames: () => {
            var II, JI;
            return null !== (II = null === (JI = yw) || void 0 === JI ? void 0 : JI.shaderPackSpotFrames()) && void 0 !== II ? II : null
          },
          dF: () => rM,
          msaa: () => Zu > 1,
          writeCmd: (II, JI, iI) => null !== Dw && Dw(II, JI, iI),
          takeFailedMeshJobs: () => {
            var II, JI;
            return null !== (II = null === (JI = Yw) || void 0 === JI ? void 0 : JI.takeFailedMeshJobs()) && void 0 !== II ? II : 0
          },
          readLoadCounts: II => {
            var JI, iI;
            return null !== (JI = null === (iI = yw) || void 0 === iI ? void 0 : iI.readLoadCounts(II)) && void 0 !== JI && JI
          },
          mainStalled: (II, JI, iI, pI) => {
            (0, Rp.reportMainStall)(II, JI, iI, pI, Aw)
          },
          zN: II => {
            var JI, iI, pI;
            return null !== (JI = null === (iI = eu) || void 0 === iI || null === (pI = iI.zN) || void 0 === pI ? void 0 : pI.call(iI, II)) && void 0 !== JI ? JI : -1
          }
        })
      } catch (mI) {
        console.error(`${lg} the frame telemetry didn't start`, mI)
      }
    }

    function ak(II, JI) {
      try {
        var iI, pI, rI;
        const mI = uu && null !== (iI = null === (pI = yw) || void 0 === pI || null === (rI = pI.lastHeader) || void 0 === rI ? void 0 : rI.renderPending) && void 0 !== iI ? iI : 0;
        (0, Pm.i)(JI, II, Ok() && !(null !== tE), mI)
      } catch (mI) {
        (0, Pm.C)(), console.error(`${lg} the quality steps stopped`, mI)
      }
    }

    function Ok() {
      return null !== jM && Yu === jM && !gx
    }

    function Yk(II) {
      const JI = yu;
      yu = null;
      try {
        null === JI || void 0 === JI || JI.stop()
      } catch {}
      console.error(`${lg} the frame telemetry threw: it stops`, II)
    }

    function Rk(II) {
      var JI, iI, pI, rI;
      if ((0, fE.d)().fire(II), "message" === II.type) {
        if (nM++, II.ME === rp.Wc.ERROR && null !== fM) {
          var mI;
          const {
            text: JI,
            dropsCache: iI
          } = (0, wJ.i)((new TextDecoder).decode(II.payload));
          Eu ||= iI, (null === (mI = Ju) || void 0 === mI ? void 0 : mI.conn) === II.conn && (gu = JI)
        } else if (II.ME === mp.lc.ResumeComplete) {
          var EI;
          lM = II.conn, II.conn === UM && (UM = 0, RM = QM.has(II.conn) ? 0 : II.conn), null === (EI = OM) || void 0 === EI || EI.resume.onResumeComplete(II.conn)
        }
        return
      }
      II.phase === rp.E.Left ? CM = II.conn : II.phase === rp.E.Activated && (null === (JI = Ju) || void 0 === JI ? void 0 : JI.conn) === II.conn ? Ju.activated = !0 : II.phase === rp.E.Resumed ? function(II) {
        var JI, iI;
        vM = II;
        const pI = OM;
        if (null === pI || 0 === pI.heldConn || (null === (JI = tw) || void 0 === JI ? void 0 : JI.conn) !== II || !tw.resume || null === aM) return;
        console.info(`${lg} the game resumed on conn ${II}, waiting for its InitialInfo`);
        const rI = pI.heldConn;
        pI.heldConn = 0, tw.resume = !1, aM.conn = II, (null === (iI = TM) || void 0 === iI ? void 0 : iI.conn) === rI && (TM = {
          conn: II,
          info: TM.info
        }), Ii.d.apply({
          shopInfo: null,
          _shopVersion: TJ.e
        })
      }(II.conn) : II.phase === rp.E.Held ? function(II) {
        var JI;
        const iI = OM,
          pI = null !== (JI = null === iI || void 0 === iI ? void 0 : iI.pendingHold) && void 0 !== JI ? JI : null;
        if (null !== iI && null !== pI && pI.conn === II) return iI.pendingHold = null, iI.heldConn = II, vM = 0, console.warn(`${lg} the core holds the game, reconnecting`), void iI.resume.onDropped(pI.token);
        if (II === vM) {
          vM = 0;
          const JI = yw;
          null === JI || JI.isStopped || (console.info(`${lg} the core held again a resumed game the shell ended before its InitialInfo: closing it again`), qk(JI, "close", II))
        }
      }(II.conn) : II.phase === rp.E.Closed && (null === (iI = OM) || void 0 === iI || null === (pI = iI.pendingHold) || void 0 === pI ? void 0 : pI.conn) === II.conn && (OM.heldConn === II.conn ? function(II) {
        const JI = II.heldConn,
          iI = II.dropCode;
        Pk(II, "refused"), console.info(`${lg} the core didn't hold the game through its drop: it hadn't started`), queueMicrotask((() => {
          xk(JI, !1), lx(JI, iI, "", !0)
        }))
      }(OM) : OM.pendingHold = null), II.phase !== rp.E.Held && II.phase !== rp.E.Left && II.phase !== rp.E.Closed || (QM.add(II.conn), II.conn === RM && (RM = 0));
      const gI = Object.keys(rp.E).find((JI => rp.E[JI] === II.phase)),
        wI = 0 === II.code ? "" : ` (code ${II.code})`;
      console.info(`${lg} conn ${II.conn}: ${null!==gI&&void 0!==gI?gI:II.phase}${wI}, ${nM} raw messages so far`), (null === (rI = jM) || void 0 === rI ? void 0 : rI.conn) !== II.conn || II.phase !== rp.E.Left && II.phase !== rp.E.Closed || sx(null), SM !== II.conn || II.phase !== rp.E.Left && II.phase !== rp.E.Closed || (SM = null, null === jM && null === fM && DE.e.setGame(void 0));
      for (const uI of [...Mu]) try {
        uI(II.conn, II.phase, II.code)
      } catch (MI) {
        (0, Ep.r)(MI, `${lg} a connection listener threw`)
      }
    }
    const Qk = 9e4,
      Uk = 1e3;

    function lk() {
      (0, bE.q)(), Ix.forget(), null === jM && null === fM || (0, gr.c)(), queueMicrotask((() => {
        Ck(), (0, Rp.flushCrashReports)(hJ.d).then(hJ.l, hJ.l)
      }))
    }

    function vk() {
      const II = yw;
      null === II || II.isStopped || null === tw || yM || !II.hasPendingCommands() || Bk(II, !1, "budget")
    }

    function zk(II) {
      var JI;
      const iI = jM;
      II.persisted || null === iI || (null === (JI = tw) || void 0 === JI ? void 0 : JI.conn) !== iI.conn || tw.left || iI.leave()
    }

    function Bk(II, JI, pI) {
      let rI = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3],
        mI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "other";
      const EI = yM;
      yM = !0;
      try {
        const gI = II.rings.net.cursor >= rw;
        gI && "all" !== pI && !document.hidden && Ae("backlog", `a shown tab's net-in is ${II.rings.net.cursor} bytes behind: one frame reads it all`);
        return function(II, JI, pI, rI, mI, EI) {
          var gI, wI, MI, uI, xI;
          if (gx) return !1;
          const kI = performance.now();
          if (Te(II, Je), gx || II.isStopped) return !1;
          qe() && eM("modelsIn");
          kk(), LM = performance.now();
          const eI = LM;
          CM = null, FM = !1, (0, zI.M)(), null === (gI = zw) || void 0 === gI || gI.beforeFrame(), Fm(LM, II), (0, zI.E)(LM, ie), KM = !0;
          const PI = JI && He();
          null !== Vw && Fi.b.beforeFrame(Vw, LM);
          let LI;
          try {
            LI = II.frame(LM, PI, pI)
          } finally {
            KM = !1
          }
          if (!LI) return !1;
          const HI = II.lastFrameKind;
          null === (wI = nu) || void 0 === wI || wI.frame(II, HI, {
            enteredMs: kI,
            coreStartMs: eI,
            raf: mI,
            nested: EI,
            skippedAnimationFrames: cM
          }), EI || (cM = 0);
          hu.observe(null !== (MI = null === (uI = II.lastHeader) || void 0 === uI ? void 0 : uI.chunksCancelled) && void 0 !== MI ? MI : 0);
          const qI = (0, Ki.d)(HI);
          (function(II) {
            null !== Zg && Zg.afterFrame(performance.now(), II)
          })(qI), null === (xI = Cu) || void 0 === xI || xI.frame(II, LM), JI && (Uu = qI);
          qI && ((0, Di.b)(LM), Su.frame(LM), vu.end());
          if (null !== yu) try {
            yu.frameRan(II, LM, performance.now(), HI)
          } catch (ZI) {
            Yk(ZI)
          }
          "drawn" === HI && Xe() && function() {
            for (const II of [...NE]) II()
          }();
          II.forEachNetOut(he);
          const hI = tw;
          null !== CM && (null === hI || void 0 === hI ? void 0 : hI.conn) === CM && Ze(hI, uJ.i);
          Le(II), Ru.watching && function(II) {
            const JI = Ru.frame(Yu, II.headerWord(mp.I.LoadSteps));
            if (null === JI) return;
            setTimeout((() => {
              jM === JI && Yu !== JI && (0, DI.w)()
            }), 0)
          }(II);
          (function(II) {
            const JI = 0 !== (II.headerWord(mp.I.LoadSteps) & mp.V.JoinPreload);
            JI !== tM && (tM = JI, (0, Rp.setCrashAdPreload)(JI), (0, Bp.V)())
          })(II), JI && (! function(II) {
            var JI, pI, rI, mI, EI;
            if (null === jM || !He()) return;
            const gI = II.headerWord(mp.I.LoadSteps);
            null === tu || Yu === jM && !tu.frame(LM, 0 !== (gI & mp.Y.TerrainDrawn)) || (tu = null);
            if (0 === (gI & mp.V.PlayerBound)) return;
            const wI = II.lastHeader,
              MI = !uu || 0 === (null === wI || void 0 === wI ? void 0 : wI.renderPending);
            !Wu && MI && (Wu = !0, performance.mark(iw));
            if (Yu === jM) return;
            const uI = null !== (JI = null === wI || void 0 === wI ? void 0 : wI.firstView) && void 0 !== JI ? JI : rp.R.NotYet;
            if (uu && uI === rp.R.NotYet) return void(0, er.o)();
            if (bu && (!0 !== (null === (pI = (0, BI.i)()) || void 0 === pI ? void 0 : pI.isSessionLive) || !MI)) return;
            var xI;
            Yu = jM, vu.shown(), (0, HE.b)().view(), uu && null !== aM && (0, om.f)(aM.game, null !== (xI = II.firstViewTerrainCodes()) && void 0 !== xI ? xI : []);
            const kI = jM;
            if (setTimeout((() => {
                if (jM === kI) {
                  const II = performance.now();
                  (0, er.n)((() => {
                    jM === kI && (0, DI.v)(II)
                  }))
                }
              }), 0), null === (rI = wM) || void 0 === rI || rI.playable(), function() {
                clearTimeout(sw), sw = setTimeout((() => {
                  Ok() && Oe((II => {
                    let {
                      prefetchWorldgenWorker: JI
                    } = II;
                    JI()
                  }))
                }), ew)
              }(), Ti(kI, Ye), bu) return;
            bu = !0, Tu.done(), Su.shown(), performance.mark(TE.e), null === (mI = Cu) || void 0 === mI || mI.view(), Pg((() => JM)), (0, sr.r)("render") && Promise.all([iI.e(110), iI.e(69)]).then((() => iI(7652))).then((II => {
              let {
                renderDebugPlayable: JI
              } = II;
              JI()
            }), (II => {
              console.warn("The render debug topic didn't load", II)
            }));
            const eI = Math.round(performance.now()),
              PI = II.readViewQueuedPrograms();
            null !== PI && (0, DI.K)("wasm_view_links", eI, (0, XI.dc)(PI));
            const LI = null === su || null === ou ? 0 : Math.max(0, ou - su),
              HI = null === su ? null : Math.max(0, eI - su),
              qI = uu ? II.readFirstViewWait(LI, null !== HI && void 0 !== HI ? HI : 0) : null;
            null !== qI && (0, DI.J)(qI);
            let hI = null;
            if (uu && uI !== rp.R.Drawn) {
              const JI = uI === rp.R.HeldBackstop ? "held_draws" : "long",
                {
                  cause: iI
                } = ee(II);
              if (console.warn(`${lg} playable at ${eI} ms on the first view's ${JI} backstop, ${iI}: it wasn't drawn whole in time`), hI = {
                  backstop: JI,
                  cause: iI
                }, (0, DI.K)("wasm_view_backstop", eI, `${JI}:${iI}`), "long" === JI) {
                var ZI, KI;
                const JI = null !== (ZI = null === (KI = aM) || void 0 === KI ? void 0 : KI.game) && void 0 !== ZI ? ZI : "";
                tu = new wr.d((() => {
                  const {
                    cause: iI,
                    census: pI
                  } = ee(II);
                  (0, Rp.reportFirstViewNoTerrain)(JI, iI, pI, Aw), (0, lJ.r)("noTerrain")
                }))
              }
            } else console.info(`${lg} playable at ${eI} ms${uu?"":" (no renderer)"}`);
            null === (EI = nu) || void 0 === EI || EI.playable({
              at: eI,
              sinceBoundMs: HI,
              rendererBound: uu,
              shownBy: hI
            }), setTimeout(Xu, 0), (0, Ei.g)().catch((II => {
              console.error(`${lg} item sprites didn't load, so item particles show the missing texture`, II)
            })), mE.b.warm()
          }(II), qI && null !== jM && 0 !== (II.headerWord(mp.I.LoadSteps) & mp.Y.MeshLanded) && (Qu = jM), (0, EE.j)(null !== jM && Qu === jM && Yu !== jM), (0, EE.n)(null !== jM), (0, EE.r)(null !== jM && Yu === jM));
          (0, Kp.X)(II, {
            worldgen: Tw,
            mesh: Yw
          }),
          function(II) {
            II.forEachEvent(Am);
            for (const JI of Nm) try {
              (0, ym.d)(JI)
            } catch (ZI) {
              if ((0, Ep.k)(ZI)) {
                II.crashOn(Kp.k, ZI);
                break
              }
              console.error(`${nm} an input action listener threw`, ZI)
            }
            Nm.length = 0
          }(II), rI && (0, Zi.c)();
          return !II.isStopped
        }(II, JI, "all" === pI || gI, rI, "animationFrame" === mI && !EI, EI)
      } finally {
        yM = EI, EI || (HM = performance.now(), ox())
      }
    }

    function Ie(II) {
      console.error(`${lg} a frame-start listener threw`, II)
    }

    function Je() {
      var II, JI, iI, pI;
      null === (II = IM) || void 0 === II || II.drain(Dw, Lw), null === (JI = mM) || void 0 === JI || JI.drain(Dw), null === (iI = EM) || void 0 === iI || iI.drain(performance.now()), Lu(Dw), null === (pI = pM) || void 0 === pI || pI.drain()
    }

    function ie(II) {
      console.error(`${lg} a before-frame listener threw`, II)
    }

    function pe(II) {
      var JI, iI;
      const pI = yw;
      if (null === pI) return;
      if (ge()) return void Su.shown();
      const rI = Su.end(II, performance.now());
      if (null === rI) return;
      const {
        cause: mI,
        census: EI,
        loadSteps: gI
      } = ee(pI), wI = {
        cause: mI,
        bound: 0 !== (gI & mp.V.PlayerBound),
        preload: 0 !== (gI & mp.V.JoinPreload),
        startupLoaded: He(),
        renderPending: null !== (JI = null === (iI = pI.lastHeader) || void 0 === iI ? void 0 : iI.renderPending) && void 0 !== JI ? JI : 0,
        wait: pI.readFirstViewWait(0, 0),
        canvasEmpty: null !== Ku && (0, Mr.d)(Ku.element, Ku.canvas)
      };
      wI.bound && null === wI.wait && console.warn(`${lg} the first view's wait couldn't be read as the load ended: its report says lacked none`), (0, Rp.reportFirstViewUnshown)(Ou, rI, wI, EI, Aw), "hidden" !== II && "pagehide" !== II || (0, Rp.flushCrashReports)(hJ.d)
    }

    function re() {
      document.hidden ? (lu = !0, pe(Ee())) : Su.pageShown(performance.now())
    }

    function me() {
      pe(document.hidden ? Ee() : "pagehide")
    }

    function Ee() {
      return (0, np.d)(performance.now()) ? "ad" : "hidden"
    }

    function ge() {
      var II;
      return !0 === (null === (II = yw) || void 0 === II ? void 0 : II.isStopped) || gx || (0, bE.e)()
    }

    function we() {
      var II, JI, iI;
      return null !== (II = null !== (JI = null === (iI = aM) || void 0 === iI ? void 0 : iI.game) && void 0 !== JI ? JI : sM) && void 0 !== II ? II : ""
    }

    function Me() {
      du || (du = !0, Tu.start(performance.now(), document.hidden, bw && null !== yw ? "core_ready" : "boot") && (au = !0, document.addEventListener("visibilitychange", xe), window.addEventListener("pagehide", ke), Jx && (wI.p.subscribe("leftPlayPage", (() => {
        ue("left")
      })), wI.p.subscribe("joinFailed", (() => {
        Tu.done()
      }))), (0, Rp.warmCrashCounts)()))
    }

    function ue(II) {
      var JI, iI;
      if (ge() || "left" !== II && Jx && !(0, cp.d)(window.location.pathname)) return void Tu.done();
      const pI = performance.now(),
        rI = Tu.end(II, pI);
      if (null === rI) return;
      const mI = null !== (JI = null === (iI = (0, kI.b)()) || void 0 === iI ? void 0 : iI.endedAt) && void 0 !== JI ? JI : null,
        EI = (0, kI.d)() ? "showing" : null !== mI && mI >= pI - rI.waitedMs ? "shown" : "none";
      (0, Rp.reportBootUnshown)(we(), rI, {
        matchmaking: (0, ii.e)(),
        pack: (0, LI.e)(),
        videoAd: EI
      }, Aw), "hidden" !== II && "pagehide" !== II || (0, Rp.flushCrashReports)(hJ.d)
    }

    function xe() {
      document.hidden ? ue("hidden") : Tu.pageShown(performance.now())
    }

    function ke() {
      ue(document.hidden ? "hidden" : "pagehide")
    }

    function ee(II) {
      const JI = (0, BI.i)(),
        iI = (0, BI.u)(),
        pI = null === JI || null === iI ? null : iI.readDrawCensus(JI.api),
        rI = II.headerWord(mp.I.LoadSteps);
      return {
        cause: (0, wr.k)(rI, pI),
        census: pI,
        loadSteps: rI
      }
    }
    const Pe = {
      WorldgenQueued: "wasm_worldgen_queued",
      WorldgenGenerated: "wasm_worldgen_generated",
      ChunkRequested: "wasm_chunk_requested",
      ChunkStored: "wasm_chunk_stored",
      MeshLanded: "wasm_mesh_landed",
      PlayerChunk: "wasm_player_chunk",
      TerrainDrawn: "wasm_terrain_drawn"
    };

    function De(II) {
      return Object.entries(Pe).filter((JI => {
        let [iI] = JI;
        return 0 !== (II & mp.Y[iI])
      })).map((II => {
        let [, JI] = II;
        return JI
      }))
    }

    function Le(II) {
      var JI;
      if (bu) return void
      function(II) {
        var JI;
        const iI = !0 === (null === (JI = Ju) || void 0 === JI ? void 0 : JI.activated) ? Ju.join : null,
          pI = ju.take(II.headerWord(mp.I.LoadSteps), {
            activated: iI,
            joining: fM,
            joined: null !== jM
          });
        if (0 === pI) return;
        const rI = performance.now();
        for (const mI of De(pI))(0, DI.C)(mI, rI)
      }(II);
      if (null === ou && He() && (ou = performance.now()), null === jM || 0 === (II.headerWord(mp.I.LoadSteps) & mp.V.PlayerBound) ? su = null : su ??= performance.now(), null === fM && null === jM) return;
      null === ou || fu || (fu = !0, (0, DI.K)("wasm_startup_loaded", ou));
      let iI = 0;
      null !== jM ? iI = -1 : !0 === (null === (JI = Ju) || void 0 === JI ? void 0 : JI.activated) && (iI = ~mp.Y.TerrainDrawn);
      const pI = II.headerWord(mp.I.LoadSteps) & iI & ~Gu;
      if (0 === pI) return;
      Gu |= pI;
      const rI = performance.now();
      0 !== (pI & mp.Y.PlayerChunk) && (Tu.done(), Su.playerChunk(rI, document.hidden), Ou = we(), (0, Rp.warmCrashCounts)());
      for (const mI of De(pI))(0, DI.K)(mI, rI)
    }

    function Xe() {
      return uu && He()
    }

    function He() {
      return gM && qe()
    }

    function qe() {
      return null === IM || IM.startupDone
    }

    function he(II, JI) {
      const iI = tw;
      (null === iI || void 0 === iI ? void 0 : iI.conn) === II ? Ze(iI, JI) : VM++
    }

    function Ze(II, JI) {
      const {
        ws: iI
      } = II;
      return iI.readyState === WebSocket.OPEN ? (iI.send(JI), !0) : iI.readyState === WebSocket.CONNECTING && II.pendingBytes + JI.byteLength <= Mw ? (II.pending.push(JI.slice()), II.pendingBytes += JI.byteLength, !0) : (VM++, !1)
    }

    function Ke() {
      return null !== jM && Xe()
    }

    function ye() {
      var II, JI, iI, pI, rI, mI, EI, gI, wI, MI, uI, xI, kI, eI, PI, DI, LI, XI, HI;
      gx = !0, zu.stop(), vu.end(), (0, Lg.endLookDebugTake)(), Zg = null, ek(), (0, zI.J)().unlockPointer(), (0, zI.G)(null), null === (II = Bw) || void 0 === II || II(), Bw = null, null === (JI = (0, BI.u)()) || void 0 === JI || JI.followCursorAim(null), (0, Zi.I)(), (0, BI.g)(), Nw.stop(), null === (iI = Nu) || void 0 === iI || iI(), Nu = null, null === (pI = Au) || void 0 === pI || pI(), Au = null, null === (rI = Vu) || void 0 === rI || rI(), Vu = null, (0, HE.h)(), xg(null), null === (mI = yu) || void 0 === mI || mI.stop(), yu = null, null === (EI = cu) || void 0 === EI || EI.stop(), cu = null, (0, Pr.o)(null), null === (gI = Sw) || void 0 === gI || gI(), Sw = null, null === (wI = Tw) || void 0 === wI || wI.stop(), Tw = null, null === (MI = Yw) || void 0 === MI || MI.stop(), Yw = null, null !== (uI = Cw) && void 0 !== uI && null !== (xI = uI.textures) && void 0 !== xI && xI.assets && (0, kE.n)(null), null === (kI = Cw) || void 0 === kI || kI.stop(), Cw = null, Fw = null;
      const qI = Rw;
      Rw = null, qI && (qI.stop(), te(qI)), null === (eI = mM) || void 0 === eI || eI.dispose(), mM = null, null === (PI = EM) || void 0 === PI || PI.dispose(), EM = null, IM = null, null === (DI = iM) || void 0 === DI || DI(), iM = null, null === (LI = vw) || void 0 === LI || LI(), vw = null, null !== ZM && (clearTimeout(ZM), ZM = null), null === (XI = zw) || void 0 === XI || XI.stop(), zw = null, Vx(), DE.e.release(), Ek();
      const hI = pM;
      pM = null;
      try {
        null === hI || void 0 === hI || hI.dispose()
      } catch (ZI) {
        console.warn(`${lg} the sky's images didn't release`, ZI)
      }(0, gE.e)(null), null === (HI = Zw) || void 0 === HI || HI.pagePreviews().endSession(null === (0, dJ.q)())
    }

    function ce(II) {
      if (!(0, MI.h)() || null !== kx) return;
      let JI = null,
        iI = null,
        pI = !1,
        rI = !1;
      const mI = {
        cancel: () => {
          var II;
          pI = !0, rI || (0, HE.b)().releaseHeld(), null !== JI && (clearTimeout(JI), JI = null), null === (II = iI) || void 0 === II || II(), iI = null, kx === mI && (kx = null)
        }
      };
      kx = mI;
      let EI = performance.now();
      const gI = () => {
          JI = setTimeout(wI, 500)
        },
        wI = () => {
          var wI, uI;
          if (JI = null, pI) return;
          const xI = (kI = function(II) {
            var JI, iI;
            const pI = yw;
            return {
              on: (0, MI.h)(),
              playPage: Jx,
              sessionLive: bw && null !== pI && !pI.isStopped && !gx && !xx,
              inGame: null !== jM || null !== fM || null !== Ju,
              replay: II,
              leaveShown: null !== ru || null !== OM,
              socketOpen: null !== tw && !tw.left,
              leaveUnwalked: FM || yM || KM,
              previewsOpen: null !== Zw && !Zw.pagePreviews().canDropInstance(),
              previewsStopped: null !== (JI = null === (iI = Zw) || void 0 === iI ? void 0 : iI.pagePreviews().isStopped) && void 0 !== JI && JI,
              loaderCan: (0, aJ.e)()
            }
          }(II())).on ? kI.playPage ? kI.sessionLive ? kI.inGame ? {
            reason: "inGame",
            wait: "never"
          } : kI.replay ? {
            reason: "replay",
            wait: "never"
          } : kI.leaveShown ? {
            reason: "leaveShown",
            wait: "never"
          } : kI.loaderCan ? kI.previewsStopped ? {
            reason: "previewsStopped",
            wait: "never"
          } : kI.socketOpen ? {
            reason: "socketOpen",
            wait: "poll"
          } : kI.leaveUnwalked ? {
            reason: "leaveUnwalked",
            wait: "poll"
          } : kI.previewsOpen ? {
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
          var kI;
          if (null === xI) return rI = !0, mI.cancel(), void
          function() {
            var II, JI, iI, pI, rI, mI, EI, gI;
            const wI = yw;
            if (null === wI) return;
            const MI = performance.now();
            let uI = null;
            try {
              uI = (0, dJ.t)()
            } catch {
              uI = null
            }
            const xI = null === uI ? 0 : uI.buffer.byteLength / 1048576;
            wI.retire(), ye(), null === (II = ux) || void 0 === II || II(), ux = null;
            const kI = null === (JI = null === (iI = Zw) || void 0 === iI ? void 0 : iI.pagePreviews().dropInstance()) || void 0 === JI || JI;
            null === (pI = Mx) || void 0 === pI || null === (rI = pI.__destroy_into_raw) || void 0 === rI || rI.call(pI), Mx = null, yw = null, Vw = null, Dw = null, Lw = null, uu = !1, eu = null, (0, yi.g)(null), xu = null, Ku = null, wM = null, gM = !1, yx.forgetInstance(), null === (mI = Zw) || void 0 === mI || mI.pageBuiltInAnimationPack().forgetInstance(), null === (EI = Oi.wasmNetReady) || void 0 === EI || EI.call(Oi, (() => 0)), delete window[RE], Qw = null;
            const eI = rx;
            if (rx = null, mx = null === eI ? 0 : Ni(eI), null === (gI = px) || void 0 === gI || gI.remove(), px = null, !kI) return void Fk("the previews kept the page's renderer as the core recycled");
            try {
              var PI;
              null === (PI = uI) || void 0 === PI || PI.grow(0)
            } catch (DI) {
              console.warn(`${lg} the old core's memory would not detach its views`, DI)
            }
            if ((0, lE.h)(), !(0, aJ.t)()) return void Fk("the loader kept the core's instance as it recycled");
            uI = null, bw = !1, jw = Gw(), gx = !1, xx = !0, ex++, Nw.resume(), (0, bE.b)(), globalThis.__bloxdCoreRecycles = ex, console.info(`${lg} core recycled: ${xI.toFixed(1)} MiB wasm memory dropped in ${Math.round(performance.now()-MI)} ms`)
          }();
          const eI = null !== (wI = null === (uI = Zw) || void 0 === uI ? void 0 : uI.pagePreviews()) && void 0 !== wI ? wI : null;
          if ("previews" !== xI.wait || null === eI) return "poll" !== xI.wait || performance.now() - EI >= 15e3 ? (mI.cancel(), void console.info(`${lg} core kept: ${xI.reason}`)) : void gI();
          iI = eI.onIdle((() => {
            iI = null, pI || (EI = performance.now(), gI())
          }))
        };
      (0, MI.e)().then((II => {
        if (!pI) {
          if (null !== II) return mI.cancel(), void console.info(`${lg} core kept: ${II}`);
          EI = performance.now(), gI()
        }
      }))
    }

    function ne() {
      Nw.freeSounds()
    }

    function Ce() {
      var II;
      if (null === (II = kx) || void 0 === II || II.cancel(), !xx) return;
      xx = !1;
      const JI = performance.now();
      Zx(wx, (() => {})), jw.then((II => {
        console.info(`${lg} core rebooted after recycle ${ex}: ${null===II?"failed":"running"} in ${Math.round(performance.now()-JI)} ms`)
      }))
    }

    function Fe(II, JI) {
      var iI, pI;
      const rI = null !== (iI = null === (pI = Rw) || void 0 === pI ? void 0 : pI.details()) && void 0 !== iI ? iI : {},
        mI = II.site === zg || II.site === Bg || II.site === Rp.RENDER_RELOAD_SITE || II.site === Iw ? II.error instanceof WebAssembly.RuntimeError || II.error instanceof Dp.c : !(0, qp.z)(II.error) && (0, Kp.P)(II);
      mI && II.error instanceof Error && (0, dJ.V)(II.error);
      const EI = mI || II.site === Kp.A ? (0, Rp.readTrap)(II.error) : null,
        gI = null !== EI && (0, wp.g)(EI.kind, EI.refusedBytes) ? EI.refusedBytes : 0,
        wI = (0, dp.o)(),
        MI = null === Qw ? (0, iE.n)(function() {
          try {
            return (0, dJ.t)().buffer.byteLength
          } catch {
            return 0
          }
        }(), gI, wI) : Qw.ceilingMayRefuse(gI, wI),
        uI = gI > 0 && !MI && Nk() && !(0, bE.e)() ? (0, dp.q)() : void 0;
      var xI;
      if (ye(), (0, bE.e)()) return Ix.releaseNow(), console.warn(`${lg} the session stopped at ${II.site} as the page reloads`, II.error), void((0, qp.z)(II.error) || (null === (xI = II.header) || void 0 === xI ? void 0 : xI.lastError) === rp.G.CoreBusy || (0, Rp.reportStoppedCore)(II, JI, EI, {
        memoryDetails: rI,
        memoryStep: uI
      }));
      (0, Rp.showCrash)(II, JI, EI, {
        memoryDetails: rI,
        memoryStep: uI
      })
    }

    function Ne(II) {
      var JI, iI;
      let {
        text: pI,
        reload: rI,
        stillBlocked: mI
      } = II;
      if (Ex) return;
      Ex = !0, Tu.done(), (0, Bp.gb)(), null === (JI = ru) || void 0 === JI || JI.abort(), ru = null, DE.e.release();
      const EI = Jx ? null !== (iI = pI.cancel) && void 0 !== iI ? iI : "general:back" : null;
      !async function(II, JI, iI) {
        let pI = II;
        for (; await fJ(pI) && JI;) {
          if (null === iI || Vi(!1) || Vi(!0)) return void(0, hJ.l)();
          pI = iI
        }
        Jx && (0, hJ.h)("/")
      }({
        ...pI,
        cancel: EI
      }, rI, null === mI ? null : {
        ...mI,
        cancel: EI
      })
    }

    function Ae(II, JI) {
      const iI = performance.now();
      return !(iI - NM[II] < uw) && (NM[II] = iI, console.warn(`${lg} ${JI}`), !0)
    }

    function Ve(II) {
      const {
        input: JI,
        net: iI,
        worker: pI
      } = II.rings, rI = II.optionsDropped, mI = JI.dropped + rI + iI.dropped + pI.dropped + VM;
      mI !== AM && Ae("dropped", `${mI} records dropped so far (input ${JI.dropped}, options ${rI}, net ${iI.dropped}, worker ${pI.dropped}, net-out ${VM})`) && (AM = mI)
    }

    function be() {
      var II, JI;
      const iI = (0, zp.e)();
      if (null === iI) return null;
      const pI = (0, XE.h)((0, Er.l)(iI), (0, HE.b)().distanceCeiling());
      return {
        ...pI,
        horizontal: Math.min(pI.horizontal, null !== (II = null === (JI = Rw) || void 0 === JI ? void 0 : JI.shedDistanceInUse()) && void 0 !== II ? II : 1 / 0)
      }
    }

    function We(II) {
      var JI;
      return (null === (JI = rx) || void 0 === JI ? void 0 : JI.surface) === II
    }
    const Ge = new WeakSet;

    function je(II) {
      var JI, iI;
      return {
        samples: uu ? Zu : null,
        sunShadows: II,
        renderDistance: null !== (JI = null === (iI = be()) || void 0 === iI ? void 0 : iI.horizontal) && void 0 !== JI ? JI : null
      }
    }

    function oe(II) {
      sM = II, (0, Bp.V)()
    }

    function fe() {
      var II, JI, iI;
      const pI = be();
      return {
        ...null === (II = Rw) || void 0 === II ? void 0 : II.pageKillSnapshot(),
        renderDistance: null !== (JI = null === pI || void 0 === pI ? void 0 : pI.horizontal) && void 0 !== JI ? JI : null,
        renderDistanceVertical: null !== (iI = null === pI || void 0 === pI ? void 0 : pI.vertical) && void 0 !== iI ? iI : null,
        chunkCap: Uw,
        budgetBasis: lw,
        renderBackend: (0, bE.A)(),
        adPreload: tM,
        ...(0, HE.b)().snapshot(),
        ...ex > 0 && {
          coreRecycles: ex
        },
        ...(0, Ir.d)(sM)
      }
    }

    function se() {
      var II, JI, iI, pI;
      if (null === Rw) return xx ? function() {
        const II = new ig.c(null, {
            storedChunks: () => 0,
            gpuBytes: () => mx,
            jsHeapBytes: ig.n,
            jsHeapFloorBytes: (0, ig.j)((0, pr.d)())
          }),
          JI = (0, dJ.R)() ? (0, dJ.t)().buffer.byteLength : 0;
        return II.read(JI), {
          wasmMainMiB: Math.round(JI / 1048576 * 10) / 10,
          wasmWorkersMiB: 0,
          coreRecycles: ex,
          ...II.snapshot(),
          renderBackend: (0, bE.A)(),
          dpr: window.devicePixelRatio
        }
      }() : {};
      const rI = null !== (II = null === (JI = Ku) || void 0 === JI ? void 0 : JI.canvas) && void 0 !== II ? II : null;
      return {
        ...Rw.pageKillSnapshot(),
        renderBackend: (0, bE.A)(),
        canvasW: null !== (iI = null === rI || void 0 === rI ? void 0 : rI.width) && void 0 !== iI ? iI : null,
        canvasH: null !== (pI = null === rI || void 0 === rI ? void 0 : rI.height) && void 0 !== pI ? pI : null,
        canvasMP: null === rI ? null : Math.round(rI.width * rI.height / 1e5) / 10,
        dpr: window.devicePixelRatio,
        msaa: null === rI ? null : Zu,
        ...ex > 0 && {
          coreRecycles: ex
        }
      }
    }

    function te(II) {
      var JI;
      console.info(`${lg} wasm memory at the session's end`, II.details());
      const {
        wasmMainMiB: iI,
        wasmWorkersMiB: pI,
        peakStoredChunks: rI
      } = II.pageKillSnapshot(), mI = navigator.deviceMemory;
      (0, HI.logClientMeasurement)("wasm_memory_end", {
        wasmMainMiB: iI,
        wasmWorkersMiB: pI,
        peakStoredChunks: rI
      }, {
        client: "wasm",
        renderBackend: null !== (JI = (0, bE.A)()) && void 0 !== JI ? JI : "none",
        os: (0, Jr.getOperatingSystem)(),
        deviceMemory: String(null !== mI && void 0 !== mI ? mI : "unreported")
      })
    }

    function Se() {
      null !== Rw && (Rw.refreshStats(), te(Rw))
    }

    function Te(II, JI) {
      if (!II.isStopped) try {
        JI()
      } catch (iI) {
        II.crash(Kp.C, iI)
      }
    }

    function de() {
      return dw ??= iI.e(101).then((() => iI(57214))).catch((II => {
        throw dw = null, II
      })), dw
    }
    async function ae() {
      const {
        createWorldgenWorker: II,
        worldgenWorkerReady: JI
      } = await de();
      return await JI(), II
    }

    function Oe(II) {
      var JI;
      null === (JI = dw) || void 0 === JI || JI.then(II, (() => {}))
    }
    const Ye = {
      joined: () => jM,
      halted: () => gx
    };

    function Re() {
      return performance.now() - Math.max(HM, qM) >= xw
    }

    function Qe(II) {
      const JI = document.hidden || hM ? "all" : "budget";
      hM = !0;
      const iI = Bk(II, !1, JI);
      var pI;
      iI && (Ve(II), null === (pI = Rw) || void 0 === pI || pI.afterFrame());
      return iI
    }

    function Ue(II) {
      II.isStopped || 0 === II.rings.net.cursor || Re() && !Qe(II) || II.rings.net.cursor > 0 && performance.now() - qM >= xw / 2 && function(II) {
        ZM ??= setTimeout((() => {
          ZM = null, Ue(II)
        }), xw)
      }(II)
    }

    function le(II, JI) {
      return async function(II, JI, iI) {
        let {
          stop: pI,
          stillWanted: rI,
          beforeReload: mI
        } = iI;
        const EI = await (0, jm.m)(II, {
          stillWanted: rI,
          beforeReload: async () => {
            pI(), await Promise.all([(0, Rp.flushCrashReports)(hJ.d), null === mI || void 0 === mI ? void 0 : mI()])
          },
          reload: hJ.l
        });
        return EI || JI(), EI
      }(II, JI, {
        ...arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        stop: ye
      })
    }
    let ve = !1;

    function ze() {
      return ve = !0, async function(II, JI, pI) {
        const {
          gamePackSource: rI
        } = await iI.e(162).then((() => iI(44609)));
        await Sk.packStep(II, ((iI, mI) => iI.packForGame(II, rI(JI), mI, pI)), pI)
      }(...arguments)
    }

    function Be(II) {
      ! function(II, JI) {
        II((II => {
          null === II || void 0 === II || II.subscribe((II => {
            let {
              pack: iI,
              gameSource: pI
            } = II;
            JI(null === pI || null === iI ? null : {
              pack: iI,
              source: "" === pI ? null : pI
            })
          }))
        }))
      }(fk, II)
    }
    let IP = !1,
      JP = null,
      iP = !1,
      pP = !1;

    function rP() {
      var II;
      IP || (IP = !0, jJ = (II, JI) => (0, nJ.x)(CJ.i.get().getCurrentLanguageCode(), II, JI), hx("play", HJ), (0, eI.o)(new XP), gI.gameBridge.attach(gJ), uP().catch((() => {})), (0, BI.y)((II => {
        AJ(II.setTextHost)
      })), II = gP, mu.add(II), function(II) {
        for (const JI of xM) II(JI);
        kM.add(II)
      }((II => {
        EP(mP[II])
      })))
    }
    const mP = {
      booted: mI.n.INITIALISE_NOA,
      texturesIn: mI.n.REGISTRATION,
      modelsIn: mI.n.SETUP_LIFEFORMS
    };

    function EP(II) {
      wI.p.Mx("matchmakeAndPlayStepCompleted", {
        step: II,
        totalSubSteps: 1
      })
    }

    function gP(II) {
      if (!iP) return;
      const {
        gameNameWithVariation: JI,
        lobbyName: iI
      } = (0, eI.c)();
      if (II.code === pI.e.serverUpdating.code && !(0, eI.j)()) return (new XP).leaveLive(), void MP(JI, iI);
      RI.e.leftGame(JI, II.code), wI.p.Mx("unwantedLeftGame", {
        reason: wP(II),
        requiresRefresh: II.requiresRefresh,
        canReconnect: null !== II.reconnect,
        automaticallyReconnect: II.reconnecting,
        canPlayAgain: II.canPlayAgain,
        gameNameWithVariation: JI,
        lobbyName: iI,
        leaveCode: II.code
      }), (new XP).leaveLive()
    }

    function wP(II) {
      return null !== II.reasonKey ? {
        translationKey: II.reasonKey
      } : "gameOrPluginKick" === II.name ? (0, sJ.b)(II.reason) : `You have disconnected from the server.\n${II.reason}`
    }

    function MP(II, JI) {
      var pI;
      pI = (0, uI.s)(II, JI), Promise.resolve().then((() => iI(2083))).then((II => {
        let {
          navigatePreserveSearch: JI
        } = II;
        JI(pI)
      })).catch((II => {
        console.warn("[bloxd-wasm-client] the page's router didn't navigate: loading the page instead", II), (0, hJ.h)(pI)
      }))
    }

    function uP() {
      return JP ??= Promise.all([iI.e(103), iI.e(104), iI.e(107), iI.e(106), iI.e(108), iI.e(105), iI.e(125), iI.e(349), iI.e(350), iI.e(114), iI.e(335), iI.e(319), iI.e(329), iI.e(129), iI.e(66)]).then((() => iI(44521))).then((II => {
        try {
          II.attachPlayGameSources()
        } catch (JI) {
          throw console.error("[bloxd-wasm-client] the play sources did not attach", JI),
            function(II) {
              jw.then((JI => {
                null === JI || JI.isStopped || gx ? console.warn(`${lg} the play sources threw as they attached, after the client stopped`, II) : Fe({
                  site: Iw,
                  error: II,
                  header: null
                }, Aw)
              }))
            }(JI), JI
        }
      }), (II => {
        throw JP = null, new BI.c(II)
      })), JP
    }

    function xP() {
      const II = (0, MJ.e)().catch((II => {
        throw new BI.c(II)
      }));
      return Promise.all([uP(), II]).then((() => {}))
    }
    async function kP(II, JI) {
      rP(), ve = !0, iP = !0;
      let iI = {
          place: II.place,
          matchedAt: II.matchedAt
        },
        EI = II.place.gameNameWithVariation;
      const gI = (0, kI.d)();
      let wI = null;
      const MI = await nx({
        matchmake: async () => {
          let JI = iI;
          if (iI = null, null === JI) {
            const iI = await II.rematch();
            if (iI.isError()) throw wI = iI.asError().forward(), new Error(iI.asError().message);
            JI = {
              place: iI.getValue(),
              matchedAt: performance.now()
            }
          }
          EI = JI.place.gameNameWithVariation, await (0, LI.f)();
          return {
            target: await (0, kJ.f)(II.userContext, JI.place, sk(), gI),
            matchedAt: JI.matchedAt,
            freshMs: kJ.e
          }
        },
        pageReady: xP,
        onFailure: (II, JI) => {
          null === wI && function(II, JI) {
            Tu.done(), (0, Rp.reportPageJoinFailure)(II, Aw, JI)
          }(II, {
            sinceJoinStartMs: JI,
            game: EI
          })
        },
        rejoin: () => () => {},
        invalidateTrafficCode: () => II.userContext.invalidateTrafficCode(),
        signal: JI
      });
      switch (MI.kind) {
        case "joined":
          if (gI) {
            setTimeout((() => {
              SI.ready()
            }), 0);
            const {
              game: II
            } = MI;
            (0, kI.q)((() => {
              II.endJoinAd() && ((0, DI.z)(), SI.adEnded())
            }))
          }
          return pP || (pP = !0, OI.g.setItem(dI.ec, OI.g.getItem(dI.ec) + 1), (0, aI.is99NightsCrazyGamesBundle)() && OI.g.setItem(dI.ac, OI.g.getItem(dI.ac) + 1)), iP ? (EP(mI.n.CONNECT_TO_GAME_SERVER), EP(mI.n.SHADER_PACK), function() {
            var II, JI;
            return null !== (II = null === (JI = wM) || void 0 === JI ? void 0 : JI.runsInJoinedGame()) && void 0 !== II && II
          }() && (0, TI.reportShaderPackSession)(II.userContext, EI).catch((II => {
            console.error("Failed to report the shader pack session", II)
          })), function() {
            const II = function() {
              var II, JI;
              return null !== (II = null === (JI = wM) || void 0 === JI ? void 0 : JI.couldntRunInJoinedGame()) && void 0 !== II ? II : null
            }();
            null !== II && (0, TI.reportShaderPackCouldntRun)(II)
          }(), rI.c.value(void 0)) : LP("The server ended the game as it joined");
        case "failed":
          if (!MI.reloading) {
            if (null !== wI) return wI;
            if ((MI.error instanceof uJ.j || MI.error instanceof uJ.b) && MI.error.code === pI.e.serverUpdating.code) {
              if (JI.aborted) return LP("Left the game while it loaded");
              const {
                gameNameWithVariation: II,
                lobbyName: iI
              } = (0, eI.c)();
              return MP(II, iI), LP("The server is updating")
            }
            return MI.error instanceof qJ.e ? rI.c.errorWithCode(MI.error.messageKey, mI.n.SHADER_PACK, {
              severity: "medium"
            }) : rI.c.errorWithCode(function(II) {
              if (II instanceof uJ.v || II instanceof lI.f) return II.message;
              if (eP(II)) return (0, wJ.h)(II.code, II.serverText);
              return wJ.d
            }(MI.error), mI.n.CONNECT_TO_GAME_SERVER, {
              error: PP(MI.error) ? MI.error : void 0,
              severity: DP(MI.error),
              gameServerUnreachable: (0, xJ.d)(MI.error),
              joinFailure: (0, xJ.g)(MI.error),
              rematch: (0, QI.e)(MI.error),
              gameRefused: (0, UI.b)(MI.error)
            })
          }
          return LP("Reloading into the new build");
        case "stopped":
          return LP("The game client stopped, and shows why");
        case "lJ":
          return LP("Left the game while it loaded")
      }
    }

    function eP(II) {
      return II instanceof uJ.j || II instanceof uJ.b && "attach" !== II.stage
    }

    function PP(II) {
      return !(II instanceof uJ.v) && !eP(II) && void 0 === (0, xJ.d)(II)
    }

    function DP(II) {
      return eP(II) ? II instanceof uJ.b && (0, wJ.f)(II.code).requiresRefresh ? "medium" : "low" : PP(II) || II instanceof uJ.v ? "medium" : "low"
    }

    function LP(II) {
      return rI.c.errorWithCode(II, mI.n.CONNECT_TO_GAME_SERVER, {
        severity: "low",
        lJ: !0
      })
    }
    class XP {
      leave(II) {
        if ((0, vI.b)()) {
          var JI, iI;
          if ((0, EI.d)()) return;
          (0, PI.b)(!0 === (null === (JI = (0, vI.k)()) || void 0 === JI || null === (iI = JI.currentViewer) || void 0 === iI ? void 0 : iI.unsavedChanges), II)
        } else this.leaveLive()
      }
      leaveLive() {
        var II;
        ve && (null === (II = sk()) || void 0 === II || II.endGamePack());
        if (!iP) return;
        iP = !1, (0, YI.d)();
        try {
          var JI;
          null === (JI = (0, BI.u)()) || void 0 === JI || JI.clearWasmCameraScreen()
        } catch (pI) {
          console.error("[bloxd-wasm-client] the camera screen didn't clear", pI)
        }
        const {
          gameNameWithVariation: iI
        } = (0, eI.c)();
        try {
          Tx((0, MI.h)())
        } finally {
          (0, eI.s)({
            websocketUrl: null
          }), wI.p.Mx("leaveGame", {
            gameNameWithVariation: iI
          }), (0, xI.V)(), ce(vI.b)
        }
      }
      isReplay() {
        return (0, vI.b)()
      }
    }
  },
  44422: (II, JI, iI) => {
    iI.d(JI, {
      e: () => rI,
      g: () => pI,
      k: () => gI,
      o: () => EI
    });
    const pI = 12e4,
      rI = 3e4,
      mI = {
        hidden: () => "undefined" !== typeof document && document.hidden,
        listen: II => "undefined" === typeof document ? () => {} : (document.addEventListener("visibilitychange", II), () => {
          document.removeEventListener("visibilitychange", II)
        })
      };

    function EI(II) {
      return `it sent no start within ${Math.round(II)} ms`
    }
    class gI {
      constructor(II, JI) {
        let iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => performance.now(),
          pI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : mI;
        this.timeoutMs = II, this.onTimeout = JI, this.now = iI, this.visibility = pI, this.timer = null, this.counted = 0, this.step = null, this.unlisten = void 0, this.unlisten = pI.listen((() => {
          this.onVisibility()
        })), pI.hidden() || this.next()
      }
      cancel() {
        this.pause(), this.unlisten()
      }
      onVisibility() {
        this.visibility.hidden() ? (this.counted += this.credit(), this.pause()) : null === this.timer && this.next()
      }
      credit() {
        const II = this.step;
        return null === II ? 0 : Math.min(this.now() - II.at, II.ms)
      }
      pause() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null), this.step = null
      }
      next() {
        const II = this.timeoutMs - this.counted;
        if (II <= 0) return void this.arm(1e3, (() => {
          this.cancel(), this.onTimeout(this.counted)
        }));
        const JI = Math.min(II, 5e3);
        this.step = {
          at: this.now(),
          ms: JI
        }, this.arm(JI, (() => {
          this.counted += this.credit(), this.step = null, this.next()
        }))
      }
      arm(II, JI) {
        this.timer = setTimeout((() => {
          this.timer = null, JI()
        }), II)
      }
    }
  },
  38592: (II, JI, iI) => {
    iI.d(JI, {
      e: () => rI
    });
    var pI = iI(955);

    function rI(II) {
      return [Math.max(pI.g.maxChunkHorizAddDistance, II[0]), Math.max(pI.g.maxChunkVertAddDistance, II[1])]
    }
  },
  44364: (II, JI, iI) => {
    iI.d(JI, {
      e: () => pI
    });
    const pI = {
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
for (const II in modules) Object.freeze(modules[II]);