export const id = 91;
export const ids = [90, 91];
export const modules = {
  43890: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => kD,
      f: () => sD
    });
    const kD = "The world isn't loaded, so no blocks can be seen.",
      sD = "The world isn't loaded, so nothing in it can be seen."
  },
  42438: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => jD,
      d: () => xD,
      f: () => tD,
      i: () => zD,
      j: () => pD,
      m: () => uD
    });
    var kD = FD(66),
      sD = FD(892);
    const UD = {
      frame: DD => {
        const JD = requestAnimationFrame((() => {
          DD()
        }));
        return () => {
          cancelAnimationFrame(JD)
        }
      },
      afterFrame: DD => {
        const JD = setTimeout(DD, 0);
        return () => {
          clearTimeout(JD)
        }
      },
      hidden: () => "hidden" === document.visibilityState
    };
    class xD {
      constructor() {
        let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : sD.d,
          JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : UD,
          FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {};
        this.idle = DD, this.page = JD, this.onHiddenMount = FD, this.waiting = [], this.cancelIdle = null, this.cancelFrame = null, this.cancelAfterFrame = null, this.starvedFrames = 0, this.starvedFramesToMount = 4, this.shown = !1, this.allMounted = [], this.finishing = !1
      }
      request(DD) {
        let JD = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this.shown ? (DD(), () => {}) : (JD ? this.waiting.unshift(DD) : this.waiting.push(DD), this.schedule(), () => {
          const JD = this.waiting.indexOf(DD);
          JD >= 0 && (this.waiting.splice(JD, 1), this.settle())
        })
      }
      show() {
        this.shown = !0, this.allMounted.length = 0, this.mountWhile((() => !0))
      }
      finish(DD) {
        this.finishing = !0, this.allMounted.length = 0;
        const JD = () => {
          this.mountWhile((() => this.page.hidden())), this.shown || 0 === this.waiting.length ? DD() : (this.mountForTask((() => !this.shown)), this.page.afterFrame(JD))
        };
        this.shown || 0 === this.waiting.length || this.page.hidden() ? JD() : this.page.afterFrame(JD)
      }
      whenAllMounted(DD) {
        return this.shown || this.finishing ? () => {} : 0 === this.waiting.length ? (DD(), () => {}) : (this.allMounted.push(DD), () => {
          const JD = this.allMounted.indexOf(DD);
          JD >= 0 && this.allMounted.splice(JD, 1)
        })
      }
      hurry() {
        1 !== this.starvedFramesToMount && (this.starvedFramesToMount = 1, this.schedule())
      }
      mountForTask() {
        let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : () => !0;
        const JD = performance.now();
        for (; this.waiting.length > 0 && DD() && (this.mountNext(), !(performance.now() - JD >= 30)););
      }
      mountWhile(DD) {
        for (; this.waiting.length > 0 && DD();) this.mountNext()
      }
      schedule() {
        0 !== this.waiting.length && (this.cancelIdle ??= this.idle((DD => {
          this.cancelIdle = null, this.mountForTask((() => DD.timeRemaining() >= 8)), this.schedule()
        })), this.cancelFrame ??= this.page.frame((() => {
          this.cancelFrame = null, this.starvedFrames++, this.starvedFrames >= this.starvedFramesToMount && (this.cancelAfterFrame ??= this.page.afterFrame((() => {
            this.cancelAfterFrame = null, this.mountForTask(), this.schedule()
          }))), this.schedule()
        })))
      }
      mountNext() {
        this.starvedFrames = 0;
        const DD = this.waiting.shift(),
          JD = !this.shown,
          FD = performance.now();
        try {
          DD()
        } finally {
          JD && this.onHiddenMount(performance.now() - FD), this.settle()
        }
      }
      settle() {
        if (0 === this.waiting.length) {
          this.stop();
          for (const DD of this.allMounted.splice(0)) DD()
        }
      }
      stop() {
        var DD, JD, FD;
        null === (DD = this.cancelIdle) || void 0 === DD || DD.call(this), this.cancelIdle = null, null === (JD = this.cancelFrame) || void 0 === JD || JD.call(this), this.cancelFrame = null, null === (FD = this.cancelAfterFrame) || void 0 === FD || FD.call(this), this.cancelAfterFrame = null
      }
    }
    let dD = null;

    function uD(DD) {
      return dD = DD, () => {
        dD === DD && (dD = null)
      }
    }

    function pD() {
      var DD;
      null === (DD = dD) || void 0 === DD || DD.hurry()
    }

    function zD(DD) {
      null !== dD ? dD.finish(DD) : DD()
    }
    const jD = (0, kD.createContext)(null);

    function tD(DD) {
      let {
        children: JD,
        first: FD = !1
      } = DD;
      const sD = (0, kD.useContext)(jD),
        [UD, xD] = (0, kD.useState)(null === sD);
      return (0, kD.useEffect)((() => {
        if (!UD && null !== sD) return sD.request((() => {
          xD(!0)
        }), FD)
      }), [FD, UD, sD]), UD ? (0, kD.createElement)(kD.Fragment, null, JD) : null
    }
  },
  12071: (DD, JD, FD) => {
    function kD(DD, JD) {
      return 0 === DD.length ? 0 : DD[Math.min(DD.length - 1, Math.floor(JD * DD.length))]
    }

    function sD(DD) {
      return DD.toFixed(1)
    }
    FD.d(JD, {
      d: () => sD,
      h: () => kD
    })
  },
  38322: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => kD
    });
    const kD = new Set(["chunkBorders"])
  },
  42215: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => sD,
      g: () => kD
    });
    const kD = 3,
      sD = {
        recording: !1,
        clipping: !1,
        hasClipBuffer: !1,
        seconds: 0
      }
  },
  38869: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => UD,
      i: () => pD
    });
    var kD = FD(1984),
      sD = FD(4706);

    function UD(DD) {
      var JD;
      return {
        ...sD.c.store,
        yaw: sD.c.store.yaw + (null !== (JD = kD.d[DD].previewYaw) && void 0 !== JD ? JD : 0)
      }
    }

    function xD(DD, JD) {
      DD instanceof Promise ? DD.then(JD).catch((DD => {
        console.error("Couldn't open the preview", DD)
      })) : JD(DD)
    }
    class dD {
      constructor(DD) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, xD(DD, (DD => {
          this.closed ? DD.close() : (this.opened = DD, null !== this.size && DD.resize(this.size.width, this.size.height), null !== this.view && DD.show(this.view))
        }))
      }
      show(DD) {
        var JD;
        this.view = DD, null === (JD = this.opened) || void 0 === JD || JD.show(DD)
      }
      resize(DD, JD) {
        var FD;
        this.size = {
          width: DD,
          height: JD
        }, null === (FD = this.opened) || void 0 === FD || FD.resize(DD, JD)
      }
      close() {
        var DD;
        this.closed = !0, null === (DD = this.opened) || void 0 === DD || DD.close(), this.opened = null
      }
    }
    class uD {
      constructor(DD) {
        this.ready = void 0, this.opened = null, this.size = null, this.cosmetics = new Map, this.armour = null, this.parked = !1, this.still = !1, this.closed = !1, this.ready = Promise.resolve(DD).then((DD => DD.ready)), xD(DD, (DD => {
          if (this.closed) DD.close();
          else {
            this.opened = DD, null !== this.size && DD.resize(...this.size);
            for (const [JD, FD] of this.cosmetics) DD.setCosmetic(JD, FD);
            null !== this.armour && DD.setArmour(this.armour), this.still && DD.setStill(!0), this.parked && DD.setParked(!0)
          }
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var DD, JD;
        return null !== (DD = null === (JD = this.opened) || void 0 === JD ? void 0 : JD.isReady()) && void 0 !== DD && DD
      }
      setCosmetic(DD, JD) {
        var FD;
        this.cosmetics.set(DD, JD), null === (FD = this.opened) || void 0 === FD || FD.setCosmetic(DD, JD)
      }
      setNametag(DD) {
        var JD;
        null === (JD = this.opened) || void 0 === JD || JD.setNametag(DD)
      }
      playEmote(DD) {
        var JD;
        null === (JD = this.opened) || void 0 === JD || JD.playEmote(DD)
      }
      setArmour(DD) {
        var JD;
        this.armour = DD, null === (JD = this.opened) || void 0 === JD || JD.setArmour(DD)
      }
      setParked(DD) {
        var JD;
        this.parked = DD, null === (JD = this.opened) || void 0 === JD || JD.setParked(DD)
      }
      setStill(DD) {
        var JD;
        this.still = DD, null === (JD = this.opened) || void 0 === JD || JD.setStill(DD)
      }
      setOrbit(DD) {
        var JD;
        null === (JD = this.opened) || void 0 === JD || JD.setOrbit(DD)
      }
      resetCamera() {
        var DD;
        null === (DD = this.opened) || void 0 === DD || DD.resetCamera()
      }
      setZoom(DD) {
        var JD;
        null === (JD = this.opened) || void 0 === JD || JD.setZoom(DD)
      }
      async untilDrawn(DD) {
        var JD;
        await this.ready, await (null === (JD = this.opened) || void 0 === JD ? void 0 : JD.untilDrawn(DD))
      }
      drawWaitState() {
        var DD, JD, FD;
        return null === this.opened ? {
          opened: "false"
        } : null !== (DD = null === (JD = (FD = this.opened).drawWaitState) || void 0 === JD ? void 0 : JD.call(FD)) && void 0 !== DD ? DD : {}
      }
      cantDraw() {
        var DD, JD, FD;
        return null !== (DD = null === (JD = this.opened) || void 0 === JD || null === (FD = JD.cantDraw) || void 0 === FD ? void 0 : FD.call(JD)) && void 0 !== DD && DD
      }
      resize() {
        for (var DD, JD = arguments.length, FD = new Array(JD), kD = 0; kD < JD; kD++) FD[kD] = arguments[kD];
        this.size = FD, null === (DD = this.opened) || void 0 === DD || DD.resize(...FD)
      }
      close() {
        var DD;
        this.closed = !0, null === (DD = this.opened) || void 0 === DD || DD.close(), this.opened = null
      }
    }
    const pD = new class {
      constructor() {
        this.host = null, this.makeDefault = null
      }
      setHost(DD) {
        this.host = DD
      }
      setDefaultHost(DD) {
        this.makeDefault = DD
      }
      current() {
        if (null === this.host) {
          if (null === this.makeDefault) throw new Error("no preview host");
          this.host = this.makeDefault()
        }
        return this.host
      }
      openMob(DD) {
        return new dD(this.current().openMob(DD))
      }
      openPet(DD) {
        return new dD(this.current().openPet(DD))
      }
      openMobLineup(DD) {
        return new dD(this.current().openMobLineup(DD))
      }
      client() {
        return this.current().client
      }
      sharesCharacter() {
        return !0 === this.current().sharesCharacter
      }
      openCharacter(DD, JD) {
        return new uD(this.current().openCharacter(DD, JD))
      }
    }
  },
  43968: (DD, JD, FD) => {
    FD.r(JD), FD.d(JD, {
      reportShaderPackCouldntRun: () => jD,
      reportShaderPackFailedInGame: () => tD,
      reportShaderPackSession: () => eD
    });
    var kD = FD(708),
      sD = FD(861),
      UD = FD(1915),
      xD = FD(2522),
      dD = FD(1927),
      uD = FD(41849),
      pD = FD(1186),
      zD = FD(5551);

    function jD(DD) {
      (0, xD.reportClientError)("matchmake_failed", DD, kD.g[kD.g.SHADER_PACK])
    }

    function tD() {
      jD("shaderPack:failedToCompile"), zD.shaderPackPage.loadActivePreset().then((async DD => {
        if (null !== DD && void 0 !== DD && DD.presetCopy) {
          const {
            turnOffFailedPreset: JD
          } = await FD.e(181).then((() => FD(9509)));
          await JD(DD.presetCopy)
        }
      })).catch((DD => {
        console.error("Failed to turn off the shader pack preset", DD)
      }))
    }
    async function eD(DD, JD) {
      var FD;
      const kD = null === (FD = await zD.shaderPackPage.preload()) || void 0 === FD ? void 0 : FD.listing,
        xD = (0, uD.e)();
      kD && null !== xD && await dD.b.reportShaderPackSession(DD, {
        packId: kD.packId,
        sourceHash: kD.sourceHash,
        game: (0, UD.e)(JD, sD.D, "other"),
        playSessionId: xD,
        visitSessionId: (0, pD.getVisitSessionId)()
      })
    }
  },
  12321: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => uD,
      e: () => xD,
      i: () => dD,
      k: () => UD
    });
    let kD = Promise.resolve(),
      sD = !1;

    function UD(DD) {
      kD = DD, sD = !1;
      const JD = () => {
        kD === DD && (sD = !1)
      };
      DD.then(JD, JD)
    }

    function xD() {
      return kD
    }

    function dD() {
      sD = !0
    }

    function uD() {
      return sD
    }
  },
  41857: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => dD,
      g: () => xD,
      i: () => uD,
      j: () => pD
    });
    let kD = 0;
    const sD = new Set;

    function UD() {
      for (const DD of [...sD]) DD()
    }

    function xD(DD) {
      let JD = !0;
      kD++, 1 === kD && UD();
      const FD = () => {
        JD && (JD = !1, null === DD || void 0 === DD || DD.removeEventListener("abort", FD), kD--, 0 === kD && UD())
      };
      return null !== DD && void 0 !== DD && DD.aborted ? FD() : null === DD || void 0 === DD || DD.addEventListener("abort", FD, {
        once: !0
      }), FD
    }

    function dD(DD, JD) {
      const FD = xD(JD);
      return DD.then(FD, FD), DD
    }

    function uD() {
      return kD > 0
    }

    function pD(DD) {
      return sD.add(DD), () => {
        sD.delete(DD)
      }
    }
  },
  41851: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => dD,
      g: () => xD,
      j: () => uD
    });
    var kD = FD(41857);
    let sD = 0;
    const UD = new Set;

    function xD(DD) {
      sD++;
      const JD = (0, kD.g)(),
        FD = () => {
          if (JD(), sD--, 0 === sD)
            for (const DD of [...UD]) DD()
        };
      return DD.then(FD, FD), DD
    }

    function dD() {
      return sD > 0
    }

    function uD(DD) {
      return new Promise((JD => {
        let FD = !1;
        const kD = () => {
            FD || (FD = !0, clearTimeout(xD), UD.delete(kD), setTimeout(JD, 0))
          },
          xD = setTimeout(kD, DD);
        0 !== sD ? UD.add(kD) : kD()
      }))
    }
  },
  41834: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => xD,
      f: () => UD
    });
    const kD = 2;

    function sD(DD) {
      var JD;
      return !0 !== (null === DD || void 0 === DD ? void 0 : DD.saveData) && !/2g$/.test(null !== (JD = null === DD || void 0 === DD ? void 0 : DD.effectiveType) && void 0 !== JD ? JD : "")
    }

    function UD() {
      return sD(navigator.connection)
    }

    function xD(DD) {
      return function(DD, JD, FD) {
        return void 0 !== DD && sD(DD) && "cellular" !== DD.type && (FD || void 0 !== JD && JD > 0 && JD <= kD)
      }(navigator.connection, navigator.hardwareConcurrency, DD)
    }
  },
  9666: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => UD,
      d: () => sD
    });
    let kD = null;

    function sD(DD) {
      kD = DD
    }

    function UD(DD) {
      return null !== kD && kD(DD)
    }
  },
  43972: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => tD,
      f: () => zD
    });
    var kD = FD(870),
      sD = FD(2278),
      UD = FD(1473),
      xD = FD(12274);
    const dD = [250, 500, 1e3, 2e3, 1250],
      uD = 406;

    function pD(DD) {
      if ("object" !== typeof DD || null === DD) return !1;
      const {
        code: JD,
        message: FD
      } = DD, sD = kD.d.duplicateLobbyNameError;
      return (JD === sD.code || JD === uD) && (FD === sD.text || FD === sD.text + kD.n)
    }
    async function zD(DD, JD) {
      let FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : sD.c;
      for (let sD = 0;; sD++) {
        let xD;
        (0, UD.q)(JD);
        try {
          return await DD()
        } catch (kD) {
          if (xD = dD[sD], void 0 === xD || !pD(kD)) throw kD
        }
        await FD(xD, JD)
      }
    }
    const jD = new Set([kD.d.duplicateLobbyNameError.code, kD.d.lobbyCantBeCreated.code, kD.d.roomDisposedEarlyError.code, kD.d.roomDisposedLateError.code, kD.d.serverRoomLimitReached.code]);

    function tD(DD) {
      if (pD(DD)) return !0;
      const JD = (0, xD.h)(DD);
      return "number" === typeof JD && jD.has(JD)
    }
  },
  12268: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => pD,
      f: () => uD
    });
    var kD = FD(424);

    function sD(DD) {
      if (!DD.startsWith("{")) return DD;
      let JD;
      try {
        JD = JSON.parse(DD)
      } catch {
        return DD
      }
      return function(DD) {
        if (null === (0, kD.Yd)(DD)) return !1;
        const {
          params: JD
        } = DD;
        return void 0 === JD || "object" === typeof JD && null !== JD && Object.values(JD).every((DD => "string" === typeof DD))
      }(JD) ? JD : DD
    }
    var UD = FD(1447),
      xD = FD(1495);

    function dD(DD) {
      return (0, UD.B)(xD.g.get().getCurrentLanguageCode(), DD.translationKey, DD.params)
    }

    function uD(DD) {
      const JD = sD(DD);
      return "string" === typeof JD ? JD : dD(JD)
    }

    function pD(DD) {
      const JD = sD(DD);
      return "string" === typeof JD ? JD : dD({
        translationKey: "moderation:kicked",
        params: {
          reason: dD(JD)
        }
      })
    }
  },
  41842: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => ID,
      d: () => cD
    });
    var kD = FD(734),
      sD = FD(132),
      UD = FD(1001),
      xD = FD(730),
      dD = FD(3824),
      uD = FD(424),
      pD = FD(743),
      zD = FD(2578),
      jD = FD(1594),
      tD = FD(6727),
      eD = FD(105),
      yD = FD(791),
      hD = FD(2481),
      rD = FD(770),
      GD = FD(41849),
      BD = FD(27),
      LD = FD(1186),
      SD = FD(2108),
      fD = FD(1009),
      nD = FD(41450),
      qD = FD(1725);

    function ID() {
      var DD, JD;
      return [...null !== (DD = navigator.languages) && void 0 !== DD ? DD : [null !== (JD = navigator.language) && void 0 !== JD ? JD : "none"], "En-Gb"]
    }

    function cD(DD, JD, FD, cD, CD) {
      const ZD = (0, kD.n)(JD) ? (0, kD.y)(JD) : null,
        VD = DD.isLoggedIn() && void 0 !== (0, sD.b)(UD.o, yD.siteUsed) ? (0, fD.e)() : null,
        {
          review: bD
        } = (0, qD.d)(),
        TD = {
          cookies: (0, hD.getAllCookiesForGameNameWithVariation)(JD),
          isMobile: (0, eD.isMobile)(),
          isUsingCustomGameTexturePack: null !== ZD && CD(ZD),
          generalCookies: {
            joinDiscord: !!BD.h.getItem("DiscordPressed"),
            newGo: tD.c,
            ...(0, SD.g)(DD.getMetricsCookies()),
            trafficCode: cD,
            compliance: eD.compliance
          },
          browserInfo: {
            ua: window.navigator.userAgent,
            name: (0, eD.getBrowserName)(),
            version: (0, eD.getBrowserVersion)(),
            platform: navigator.platform,
            platformType: (0, eD.getPlatformType)(),
            deviceType: (0, rD.b)()
          },
          isLoggedIn: DD.isLoggedIn(),
          lobbyName: FD,
          languages: ID(),
          version: xD.e,
          siteUsed: yD.siteUsed,
          subsiteUsed: yD.subsiteUsed,
          playSessionId: (0, GD.j)(JD),
          visitSessionId: (0, LD.getVisitSessionId)(),
          clientReason: zD.r.reason,
          budgetBasis: (0, nD.k)(),
          utcOffsetMinutes: (0, dD.i)(),
          ...null !== jD.j && {
            diagClaim: jD.j.claimId
          },
          ...null !== VD && {
            webGpuLoss: VD
          },
          ...null !== bD && {
            review: bD
          }
        };
      return null !== ZD && (0, uD.Uc)(ZD) ? (TD.lobbyName = (0, kD.j)(ZD, (0, kD.w)(JD), FD), {
        roomName: `classic_${pD.f}`,
        joinOptions: TD
      }) : {
        roomName: JD,
        joinOptions: TD
      }
    }
  },
  12067: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => UD,
      e: () => sD
    });
    let kD = null;

    function sD() {
      kD = performance.now()
    }

    function UD() {
      return kD
    }
  },
  38573: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => dD,
      g: () => UD,
      h: () => xD
    });
    var kD = FD(38239);
    let sD = null;

    function UD(DD) {
      sD = null === DD ? null : {
        ...DD
      }
    }

    function xD(DD) {
      return null === sD ? DD : {
        horizontal: Math.min(DD.horizontal, sD.horizontal),
        vertical: Math.min(DD.vertical, sD.vertical)
      }
    }

    function dD(DD) {
      const [JD, FD] = (0, kD.b)(DD);
      return null === sD ? [JD, FD] : [Math.max(DD[0], Math.min(JD, sD.horizontal)), Math.max(DD[1], Math.min(FD, sD.vertical))]
    }
  },
  7532: (DD, JD, FD) => {
    FD.d(JD, {
      C: () => VD,
      E: () => BD,
      F: () => xD,
      I: () => dD,
      M: () => cD,
      e: () => ID,
      h: () => SD,
      j: () => TD,
      k: () => bD,
      n: () => GD,
      o: () => nD,
      p: () => LD,
      t: () => fD,
      x: () => CD,
      y: () => ZD
    });
    var kD = FD(7537);
    const sD = {
      lockPointer: () => !1,
      unlockPointer: () => {},
      leaveGame: () => {}
    };
    let UD = sD;

    function xD(DD) {
      UD = null !== DD && void 0 !== DD ? DD : sD
    }

    function dD() {
      return UD
    }
    const uD = new Set,
      pD = new Set;
    let zD = -1;
    const jD = new Set,
      tD = new Set;
    let eD = 0,
      yD = 0;
    const hD = new Set,
      rD = new Set;

    function GD(DD) {
      return uD.add(DD), () => {
        uD.delete(DD)
      }
    }

    function BD(DD, JD) {
      for (const kD of uD) try {
        kD(DD)
      } catch (FD) {
        JD(FD)
      }
    }

    function LD(DD) {
      return pD.add(DD), () => {
        pD.delete(DD)
      }
    }

    function SD(DD, JD) {
      const FD = zD < 0 ? 0 : DD - zD;
      zD = DD;
      for (const sD of pD) try {
        sD(FD)
      } catch (kD) {
        JD(kD)
      }
    }

    function fD(DD) {
      return jD.add(DD), () => {
        jD.delete(DD)
      }
    }

    function nD(DD) {
      return tD.add(DD), () => {
        tD.delete(DD)
      }
    }
    let qD = 0;

    function ID(DD) {
      qD += DD
    }

    function cD() {
      const DD = qD;
      return qD = 0, DD
    }

    function CD(DD) {
      return hD.add(DD), () => {
        hD.delete(DD)
      }
    }

    function ZD(DD) {
      return rD.add(DD), () => {
        rD.delete(DD)
      }
    }

    function VD() {
      eD = 0, yD = 0, zD = -1
    }

    function bD(DD, JD) {
      if ("paced" === DD) return yD += JD, null;
      if ("drawn" !== DD && "skipped" !== DD) return null;
      const FD = JD + yD;
      return yD = 0, FD
    }

    function TD(DD, JD, FD, sD) {
      const UD = (0, kD.h)(JD),
        xD = DD > 0 ? performance.now() : 0;
      for (let kD = 0; kD < DD; kD++)
        for (const DD of hD) try {
          DD()
        } catch (dD) {
          sD(dD)
        }
      if (DD > 0 && ID(performance.now() - xD), null !== FD) {
        for (const DD of jD) try {
          DD(FD)
        } catch (dD) {
          sD(dD)
        }
        eD += FD
      }
      if ("drawn" === JD) {
        const DD = eD;
        eD = 0;
        for (const JD of tD) try {
          JD(DD)
        } catch (dD) {
          sD(dD)
        }
      }
      for (const kD of rD) try {
        kD(DD, UD)
      } catch (dD) {
        sD(dD)
      }
    }
  },
  43887: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => uD
    });
    var kD = FD(43890),
      sD = FD(42215);

    function UD(DD) {
      return {
        current: () => DD,
        watch: () => () => {}
      }
    }

    function xD() {}
    const dD = Object.freeze([0, 0, 0]),
      uD = {
        states: {
          health: UD({
            health: null,
            maxHealth: null,
            shield: null,
            maxShield: null
          }),
          inventory: UD({
            player: [],
            chestOrCreative: [],
            chest: null,
            creative: !1,
            selectedSlot: 0,
            freeSlots: 0
          }),
          hotbar: UD({
            items: [],
            ammo: 0,
            selectedSlot: null
          }),
          stationItems: UD({
            enchantable: {},
            salvageable: {}
          }),
          itemInfo: UD({}),
          creativeVisibility: UD({
            publicLobby: !1,
            shownInGame: {}
          }),
          aura: UD(null),
          heldItemAim: UD({
            gun: !1,
            aimable: !1,
            chargeName: null,
            dashName: null
          }),
          crouching: UD(!1),
          gliderBoostFuel: UD(0),
          flight: UD({
            canFly: !1,
            flying: !1
          }),
          crafting: UD({
            focus: null,
            recipes: [],
            detail: null
          }),
          players: UD({
            ids: [],
            byId: {},
            localId: null
          }),
          lobbyLeaderboardRows: UD({}),
          fullInventory: UD(!1),
          crosshairTarget: UD({
            interactPrompt: null,
            blockText: null,
            neededTool: null
          }),
          localPlayerAlive: UD(!0),
          freeCamera: UD({
            allowed: !1,
            movesFly: !1
          }),
          replay: UD(null),
          replayEdits: UD(null),
          replayRecorder: UD(sD.e),
          replayVideoExporting: UD(!1)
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
          selectHotbarSlot: xD,
          removeInventoryItem: () => !1,
          swapInventorySlots: () => !1,
          moveInventoryItem: () => !1,
          quickMoveInventoryItem: () => null,
          closeChest: xD,
          setInventoryOpen: xD,
          changeIronChestPasskey: xD,
          dragReplayCamera: xD,
          applyTemporaryThirdPerson: xD,
          holdEmoteWheel: xD,
          recordFlyingMiddleText: xD,
          focusCrafting: xD,
          craftRecipe: () => ({
            xp: 0,
            Bz: null,
            amountAddedToSlot: 0
          }),
          salvageItem: () => !1,
          enchantItem: xD,
          setShopOpen: xD,
          buyShopItem: xD,
          saveBedwarsQuickBuy: xD,
          lobbyManage: xD,
          sendChatMessage: () => !1,
          ignorePlayer: xD,
          reportPlayer: xD,
          reportWorldCodeChat: xD,
          requestDiscordReportKey: xD,
          reportLobbyOrGame: xD,
          playEmote: xD,
          updateMyCosmetic: xD,
          writeOnBoard: xD,
          writeBook: xD,
          writeNameTag: xD,
          setCustomLobbyBlock: xD,
          openIronChest: xD,
          sendCodeCollab: xD,
          clickCodeBlock: xD,
          bindCustomButtonKeys: xD,
          pressCustomButton: xD,
          moveReplayFreecam: xD,
          holdReplayFreecamVertical: xD,
          respawn: xD,
          wakeUp: xD,
          requestLeaderboard: xD,
          completeTask: xD,
          setServerCookie: xD,
          achievementRequest: xD,
          answerUiRequest: xD,
          chooseRewardedAd: xD,
          setCameraZoom: xD,
          setFreeCameraMovesFly: xD,
          setBlockHighlight: xD,
          setCrosshairInteractPrompt: xD,
          setLookSensitivity: xD,
          replayAction: xD,
          setReplayPlaying: xD,
          seekReplay: xD,
          setReplayCameraMode: xD,
          syncReplayCameraMode: xD,
          setReplayCameraKeyframe: xD,
          moveReplayCameraKeyframe: xD,
          deleteReplayCameraKeyframes: xD,
          setReplayPlaybackMark: xD,
          cropReplay: () => !1,
          holdReplayForShaderPackFailure: xD,
          exportReplayVideo: xD,
          toggleRecording: xD,
          saveClip: xD,
          setRecorderPrefs: xD,
          setReplayViewerOpen: xD
        },
        queries: {
          enchantingOffer: () => ({
            perks: [],
            options: []
          }),
          worldCodeAiChunk: () => kD.b,
          worldCodeAiGameState: () => kD.f
        },
        lookups: {
          localPos: () => dD,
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
  42244: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => xD,
      h: () => UD
    });
    var kD = FD(41410);
    let sD = null;

    function UD(DD) {
      sD = DD
    }

    function xD() {
      const DD = sD;
      if (void 0 === (null === DD || void 0 === DD ? void 0 : DD.yR)) return null;
      if ((0, kD.j)(DD)) return !1;
      try {
        return DD.yR()
      } catch (JD) {
        return (0, kD.k)(DD, JD), !1
      }
    }
  },
  7559: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => sD,
      f: () => UD,
      g: () => xD,
      j: () => kD,
      k: () => dD
    });
    const kD = {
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
      sD = ["forward", "backward", "left", "right", "sprint", "jump", "crouch", "primary-fire", "alt-fire", "SpecialAction1", "SpecialAction2", "ReloadGun", "DropItem", "mid-fire", "Zoom", "SwapCameraZoom", "OpenInventory", "OpenLobbyLeaderboard", "OpenShop", "OpenCharacterCustomization", "OpenSettings", "OpenInviteLink", "OpenTasksAndLeaderboard", "OpenCodeEditor", "OpenEmoteWheel", "HideUi", "ShowDebugOverlay", "HotBarSlot1", "HotBarSlot2", "HotBarSlot3", "HotBarSlot4", "HotBarSlot5", "HotBarSlot6", "HotBarSlot7", "HotBarSlot8", "HotBarSlot9", "HotBarSlot10", "toggleFreeCam", "freeCamForward", "freeCamBackward", "freeCamLeft", "freeCamRight", "freeCamUp", "freeCamDown", "recordGame", "recordClip", "replayViewerOpen", "replayPlayPause", "replaySkipBack", "replaySkipForward", "replayChangeCameraMode", "replayLoad", "replaySave", "replaySaveAs", "replayExit", "replaySpeedUp", "replaySpeedDown", "replayTimelineZoomIn", "replayTimelineZoomOut", "replayRecordKeyframe", "replayExportVideo", "AltHeld", "CtrlCrouch", "KeyYPressed", "KeyXPressed", "ToggleFullCoordinateOverlay", "TouchAction1", "TouchAction2", "TouchAction3", "TouchDig", "TouchHold", "TouchTap", "TouchInteract", "TouchBoost", "Custom0", "Custom1", "Custom2", "Custom3", "Custom4", "Custom5", "Custom6", "Custom7", "Custom8", "Custom9", "Custom10", "Custom11", "Custom12", "Custom13", "Custom14", "Custom15"],
      UD = {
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
      xD = {
        jump: [188],
        crouch: [189],
        SwapCameraZoom: [190],
        Zoom: [191],
        "primary-fire": [195],
        "alt-fire": [196]
      },
      dD = [16]
  },
  43900: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => xD,
      e: () => UD,
      g: () => sD
    });
    let kD = null;

    function sD(DD) {
      kD = DD
    }

    function UD(DD) {
      kD === DD && (kD = null)
    }

    function xD() {
      var DD;
      null === (DD = kD) || void 0 === DD || DD()
    }
  },
  43754: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => xD
    });
    var kD = FD(4121),
      sD = FD(4129);

    function UD() {
      document.pointerLockElement && document.exitPointerLock()
    }

    function xD() {
      let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : UD;
      (0, sD.s)(kD.j.PointerLock, kD.l.Releasing, 0, 0, 0), DD()
    }
  },
  42108: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => eD,
      h: () => tD,
      j: () => hD,
      m: () => SD,
      o: () => jD
    });
    var kD = FD(18),
      sD = FD(4121),
      UD = FD(4129),
      xD = FD(4132),
      dD = FD(4261),
      uD = FD(22);
    let pD = !1;
    const zD = [0, 0];

    function jD(DD, JD) {
      if (pD = 0 !== DD || 0 !== JD, (0, xD.e)() && pD) return !1;
      const FD = (0, UD.s)(sD.j.Joystick, 0, DD, JD, 0);
      return FD && (zD[0] = DD, zD[1] = JD), FD
    }

    function tD() {
      return pD
    }
    const eD = {
      Action1: 1,
      Action2: 2,
      Action3: 3,
      Attack: 4,
      Use: 5,
      Interact: 6,
      Boost: 7
    };

    function yD(DD) {
      return DD.classList.contains("TouchKeyHit") && rD() ? null : DD.firstElementChild
    }

    function hD(DD) {
      return DD.classList.contains("TouchKeyHit") && !DD.classList.contains("CanvasZone") ? {
        whole: !rD(),
        keyBox: null
      } : {
        whole: !1,
        keyBox: GD(yD(DD))
      }
    }

    function rD() {
      return document.documentElement.classList.contains(dD.m)
    }

    function GD(DD) {
      return !(DD instanceof HTMLElement) || DD.offsetWidth <= 0 || DD.offsetHeight <= 0 ? null : {
        width: DD.offsetWidth,
        height: DD.offsetHeight
      }
    }

    function BD(DD, JD) {
      const FD = DD => Math.min(65535, Math.round(4 * DD));
      return (FD(DD) | FD(JD) << 16) >>> 0
    }

    function LD(DD) {
      return {
        x: DD.left + DD.width / 2,
        y: DD.top + DD.height / 2,
        radius: Math.min(DD.width, DD.height) / 2
      }
    }
    const SD = new class {
      constructor(DD) {
        this.write = DD, this.elements = new Map, this.canvasLeft = 0, this.canvasTop = 0
      }
      set(DD, JD) {
        let FD = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        JD ? this.elements.set(DD, {
          element: JD,
          hidden: FD
        }) : this.elements.delete(DD), this.measureOne(DD)
      }
      measure() {
        let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
          left: this.canvasLeft,
          top: this.canvasTop
        };
        this.canvasLeft = DD.left, this.canvasTop = DD.top;
        for (const JD of this.elements.keys()) this.measureOne(JD)
      }
      hitZone(DD, JD) {
        let FD = null,
          kD = 1;
        for (const sD of this.elements.keys()) {
          const UD = this.shown(sD);
          if (!UD) continue;
          const {
            rect: xD,
            element: dD
          } = UD, uD = LD(xD), pD = Math.max(0, xD.width / 2 - uD.radius), zD = Math.max(0, xD.height / 2 - uD.radius), jD = Math.max(0, Math.abs(DD - uD.x) - pD), tD = Math.max(0, Math.abs(JD - uD.y) - zD), eD = dD.firstElementChild;
          let hD = Math.hypot(jD, tD) / uD.radius;
          const rD = GD(yD(dD));
          rD && (hD = Math.min(hD, Math.max(2 * Math.abs(DD - uD.x) / rD.width, 2 * Math.abs(JD - uD.y) / rD.height))), hD < kD && (FD = {
            code: sD,
            element: dD,
            key: eD,
            ...uD
          }, kD = hD)
        }
        return FD
      }
      measureOne(DD) {
        const JD = this.shown(DD);
        if (!JD) return void this.write(sD.j.TouchZone, DD, 0, 0, 0);
        const {
          rect: FD,
          element: kD
        } = JD, UD = LD(FD);
        this.write(sD.j.TouchZone, DD, UD.x - this.canvasLeft, UD.y - this.canvasTop, BD(FD.width, FD.height));
        const xD = GD(yD(kD));
        this.write(sD.j.TouchZone, 256 | DD, 0, 0, xD ? BD(xD.width, xD.height) : 0)
      }
      shown(DD) {
        const JD = this.elements.get(DD),
          FD = kD.e.get("worldPanelHud");
        if (!JD || JD.hidden || "none" === FD) return null;
        const sD = JD.element.getBoundingClientRect();
        return sD.width <= 0 || sD.height <= 0 ? null : {
          rect: sD,
          element: JD.element
        }
      }
    }(UD.s);
    (0, uD.j)(dD.e, (() => {
      SD.measure()
    }))
  },
  7563: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => dD,
      d: () => xD,
      h: () => pD
    });
    var kD = FD(4121),
      sD = FD(4129);
    const UD = new Set(["button", "checkbox", "color", "file", "image", "radio", "range", "reset", "submit"]);

    function xD(DD) {
      return DD instanceof HTMLElement && (!!(DD.isContentEditable || DD instanceof HTMLTextAreaElement || DD instanceof HTMLSelectElement) || DD instanceof HTMLInputElement && !UD.has(DD.type))
    }

    function dD(DD) {
      let JD = null;
      const FD = FD => {
          const sD = xD(FD);
          sD !== JD && (JD = sD, DD(kD.j.UiCapture, kD.w.Keyboard, 0, 0, sD ? kD.w.Keyboard : 0))
        },
        sD = DD => {
          FD(DD.target)
        },
        UD = DD => {
          FD(DD.relatedTarget)
        },
        dD = () => {
          FD(document.activeElement)
        },
        uD = {
          capture: !0,
          passive: !0
        };
      return document.addEventListener("focusin", sD, uD), document.addEventListener("focusout", UD, uD), document.addEventListener("keydown", dD, uD), FD(document.activeElement), () => {
        document.removeEventListener("focusin", sD, uD), document.removeEventListener("focusout", UD, uD), document.removeEventListener("keydown", dD, uD)
      }
    }
    const uD = new Map;

    function pD(DD, JD) {
      var FD;
      let kD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ui";
      uD.set(kD, (null !== (FD = uD.get(kD)) && void 0 !== FD ? FD : 0) & ~DD | JD & DD);
      let UD = 0;
      for (const sD of uD.values()) UD |= sD;
      return (0, sD.v)(DD, UD & DD)
    }
  },
  43975: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => GD,
      g: () => BD
    });
    var kD = FD(43982),
      sD = FD(2268),
      UD = FD(870),
      xD = FD(2235),
      dD = FD(2570),
      uD = FD(1455),
      pD = FD(791),
      zD = FD(1393);
    async function jD(DD, JD) {
      const {
        "3PSIDMCPP": FD
      } = await (0, zD.postJsonWithMetricsCookiesAndJsonResponse)(`${uD.clientSideServerUrls.indexUrl}/index/app-attestation`, JD, {
        retries: 0
      }, DD.getMetricsCookies());
      DD.setAppAttestedAuthJwt(FD)
    }
    async function tD(DD) {
      if ("mobileAndroid" === pD.siteUsed && await async function(DD) {
          try {
            return await jD(DD, {
              trafficCode: await DD.getTrafficCode()
            }), !0
          } catch (JD) {
            return console.log("The traffic code didn't attest the app; asking it for a token:", JD), !1
          }
        }(DD)) return !0;
      try {
        const {
          token: JD
        } = await (0, dD.e)();
        return await jD(DD, {
          appCheckToken: JD
        }), !0
      } catch (JD) {
        return JD instanceof sD.e && "failed" === JD.code ? (console.warn("The app couldn't get an App Check token:", JD), DD.markAppAttestationTried()) : console.error("Failed to attest the app:", JD), !1
      }
    }
    async function eD(DD, JD) {
      return function(DD) {
        return "object" === typeof DD && null !== DD && DD.code === UD.d.VpnIp.code
      }(JD) && function(DD) {
        return xD.appBridge.supports("appCheck") && DD.isLoggedIn() && !DD.hasTriedAppAttestation()
      }(DD) && await tD(DD)
    }
    var yD = FD(41842),
      hD = FD(41394),
      rD = FD(41555);
    const GD = kD.e.timeForPlayerToConnect - 1e4;
    async function BD(DD, JD, FD, kD) {
      let sD;
      try {
        sD = await DD.getTrafficCode()
      } catch (zD) {
        throw console.error("[bloxd-wasm-client] could not get a traffic code", zD), new rD.y(zD)
      }
      const {
        gameNameWithVariation: UD,
        lobbyName: xD
      } = JD, dD = () => {
        const JD = (0, yD.d)(DD, UD, xD, sD, (DD => {
          var JD;
          return null !== (JD = null === FD || void 0 === FD ? void 0 : FD.isUsingCustomGameTexturePack(DD)) && void 0 !== JD && JD
        }));
        JD.joinOptions.wasmClient = !0;
        const dD = (0, hD.G)();
        return null !== dD && (JD.joinOptions.renderBackend = dD), JD.joinOptions.joinAdHold = kD, JD
      }, {
        roomName: uD,
        joinOptions: pD
      } = dD();
      return {
        endpoint: JD.endpoint,
        roomName: uD,
        joinOptions: pD,
        session: {
          gameNameWithVariation: UD,
          lobbyName: xD,
          playerDbId: DD.whamm
        },
        optionsAfterRefusal: async JD => await eD(DD, JD) ? dD().joinOptions : null
      }
    }
  },
  44106: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => yD,
      f: () => tD,
      i: () => jD,
      j: () => eD
    });
    var kD = FD(5815),
      sD = FD(38573),
      UD = FD(5789),
      xD = FD(44028),
      dD = FD(41587);
    let uD = null,
      pD = null,
      zD = null;

    function jD(DD) {
      uD = DD, pD = null
    }

    function tD() {
      var DD, JD;
      return null !== (DD = null === (JD = uD) || void 0 === JD ? void 0 : JD.footprint()) && void 0 !== DD ? DD : null
    }

    function eD() {
      var DD;
      uD = null, pD = null, null === (DD = zD) || void 0 === DD || DD.sessionStopped()
    }

    function yD() {
      return zD ??= new dD.d((0, UD.k)(), {
        gc: () => {
          const DD = (0, kD.c)();
          return null === DD ? null : {
            full30s: DD.fullGcs30s(),
            high: null !== DD.highEpisode()
          }
        },
        resetBaseline: () => {
          pD = null
        },
        markBaseline: () => {
          pD ??= tD()
        },
        headroomBytes: () => {
          const DD = tD();
          return null === DD || null === pD ? null : pD + (0, UD.g)() - DD
        },
        sheds: () => {
          var DD, JD;
          return null !== (DD = null === (JD = uD) || void 0 === JD ? void 0 : JD.sheds()) && void 0 !== DD ? DD : 0
        },
        reachable: sD.h
      }, {
        now: () => performance.now(),
        after: (DD, JD) => {
          const FD = setTimeout(JD, DD);
          return () => {
            clearTimeout(FD)
          }
        }
      }, (() => {
        const DD = (0, xD.h)();
        null !== DD && (0, xD.p)(DD)
      }), (DD => {
        console.info(`[bloxd-wasm-client] first-play ramp: ${DD}`)
      })), zD
    }
  },
  7788: (DD, JD, FD) => {
    function kD(DD, JD) {
      return xD(DD, JD)
    }

    function sD(DD, JD) {
      return xD(UD(DD), UD(JD))
    }

    function UD(DD) {
      var JD, FD, kD, sD, UD;
      return {
        textureOverrides: null !== (JD = DD.textureOverrides) && void 0 !== JD ? JD : {},
        modelOverrides: null !== (FD = DD.modelOverrides) && void 0 !== FD ? FD : {},
        skyBoxes: null !== (kD = DD.skyBoxes) && void 0 !== kD ? kD : {},
        customCss: null !== (sD = DD.customCss) && void 0 !== sD ? sD : {
          fontFaces: [],
          classStyles: {}
        },
        animations: null !== (UD = DD.animations) && void 0 !== UD ? UD : {}
      }
    }

    function xD(DD, JD) {
      if (DD === JD) return !0;
      if ("object" !== typeof DD || "object" !== typeof JD || null === DD || null === JD || Array.isArray(DD) !== Array.isArray(JD)) return !1;
      const FD = DD,
        kD = JD,
        sD = Object.keys(FD);
      return sD.length === Object.keys(kD).length && sD.every((DD => Object.prototype.hasOwnProperty.call(kD, DD) && xD(FD[DD], kD[DD])))
    }
    FD.d(JD, {
      e: () => sD,
      g: () => kD
    })
  },
  44026: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => nD,
      e: () => SD,
      h: () => hD,
      i: () => yD
    });
    var kD = FD(2278),
      sD = FD(1473),
      UD = FD(43972),
      xD = FD(9311),
      dD = FD(41562),
      uD = FD(41555);
    const pD = {
        "X-Requested-With": "XMLHtttpRequest"
      },
      zD = 3,
      jD = [500, 1500];

    function tD(DD) {
      const JD = new URL(DD);
      return {
        secure: "https:" === JD.protocol || "wss:" === JD.protocol,
        host: JD.host,
        pathname: JD.pathname.replace(/\/+$/, ""),
        search: JD.searchParams.toString()
      }
    }

    function eD(DD, JD, FD) {
      const {
        secure: kD,
        host: sD,
        pathname: UD,
        search: xD
      } = tD(DD);
      return `${kD?"https":"http"}://${sD}${UD}/matchmake/${JD}/${encodeURIComponent(FD)}${xD?`?${xD}`:""}`
    }

    function yD(DD, JD) {
      var FD;
      const kD = null !== (FD = JD.protocol) && void 0 !== FD ? FD : "ws";
      if ("ws" !== kD) throw new Error(`seat reservation asks for the ${kD} transport`);
      const {
        secure: sD,
        host: UD,
        pathname: xD,
        search: dD
      } = tD(DD), uD = new URLSearchParams(dD);
      uD.append("sessionId", JD.sessionId), JD.reconnectionToken && uD.append("reconnectionToken", JD.reconnectionToken);
      return `${sD?"wss":"ws"}://${JD.room.publicAddress||`${UD}${xD}`}/${JD.room.processId}/${JD.room.roomId}?${uD.toString()}`
    }
    async function hD(DD, JD, FD) {
      var dD;
      let pD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const tD = null !== (dD = pD.sleep) && void 0 !== dD ? dD : kD.c,
        yD = new sD.c(pD.signal),
        hD = new xD.d((() => {
          (0, sD.i)(yD.controller, new xD.g("seat"))
        })),
        {
          signal: LD
        } = yD;
      try {
        const kD = await (0, UD.f)((() => async function(DD, JD, FD, kD) {
          var UD;
          const {
            signal: xD,
            sleep: dD
          } = kD, pD = eD(DD, "joinOrCreate", JD), tD = JSON.stringify(FD);
          let yD = null;
          for (let eD = 0; eD < zD; eD++) {
            var hD;
            if (eD > 0) await dD(null !== (hD = jD[eD - 1]) && void 0 !== hD ? hD : 1500, xD);
            let DD;
            (0, sD.q)(xD);
            try {
              DD = await GD(pD, tD, kD)
            } catch (LD) {
              (0, sD.q)(xD), yD = rD(LD);
              continue
            }
            const {
              response: JD,
              answer: FD,
              refusal: UD,
              lost: zD
            } = DD;
            if (null === zD) {
              if (null !== UD) throw BD(UD, FD);
              if (JD.ok && null !== FD && qD(FD)) return FD;
              yD = new uD.w(`seat request answered HTTP ${JD.status}${null===FD?" without JSON":" without a seat"}`, !1, void 0, JD.status)
            } else yD = rD(zD.error)
          }
          throw null !== (UD = yD) && void 0 !== UD ? UD : new uD.w("seat request made no attempt", !1)
        }(DD, JD, FD, {
          ...pD,
          signal: LD,
          sleep: tD
        })), LD, tD);
        return hD.answered(), kD
      } finally {
        hD.stop(), yD.unfollow()
      }
    }

    function rD(DD) {
      return new uD.w(DD instanceof Error ? DD.message : String(DD), !0, DD)
    }
    async function GD(DD, JD, FD) {
      var kD;
      const {
        signal: UD
      } = FD, xD = null !== (kD = FD.fetch) && void 0 !== kD ? kD : fetch, dD = await xD(DD, {
        method: "POST",
        headers: {
          ...pD,
          Accept: "application/json",
          "Content-Type": "application/json"
        },
        body: JD,
        credentials: "include",
        signal: UD
      }), {
        answer: uD,
        lost: zD
      } = await async function(DD) {
        try {
          const JD = await DD.json();
          return {
            answer: "object" === typeof JD && null !== JD ? JD : null,
            lost: null
          }
        } catch (JD) {
          return {
            answer: null,
            lost: JD instanceof SyntaxError ? null : {
              error: JD
            }
          }
        }
      }(dD), jD = null !== uD && "string" === typeof uD.error ? uD.error : null;
      var tD;
      null !== jD && (null === (tD = FD.onRefusal) || void 0 === tD || tD.call(FD));
      return (0, sD.q)(UD), {
        response: dD,
        answer: uD,
        refusal: jD,
        lost: zD
      }
    }

    function BD(DD, JD) {
      return new uD.m(DD, "number" === typeof(null === JD || void 0 === JD ? void 0 : JD.code) ? JD.code : 0, (0, dD.m)(DD).text)
    }
    class LD extends Error {
      constructor(DD, JD) {
        super(DD), this.code = JD, this.name = "SeatHttpError"
      }
    }
    async function SD(DD, JD, FD) {
      let kD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const {
        response: sD,
        answer: UD,
        refusal: xD,
        lost: dD
      } = await GD(eD(DD, "reconnect", JD), JSON.stringify({
        reconnectionToken: FD
      }), kD);
      if (null !== dD) throw dD.error;
      if (!sD.ok) {
        const DD = null !== UD && "number" === typeof UD.code && 0 !== UD.code ? UD.code : sD.status;
        throw new LD(`the seat's reconnect was refused: ${null!==xD&&void 0!==xD?xD:`HTTP ${sD.status}`}`, DD)
      }
      if (null !== xD) throw BD(xD, UD);
      if (null === UD || !qD(UD)) throw new Error("the seat's reconnect answered " + (null === UD ? "without JSON" : "without a seat"));
      return {
        ...UD,
        reconnectionToken: FD
      }
    }
    const fD = 10;

    function nD(DD) {
      if (DD.byteLength < 2 || DD[0] !== fD) return null;
      const JD = 2 + DD[1];
      return JD > DD.byteLength ? null : (new TextDecoder).decode(DD.subarray(2, JD))
    }

    function qD(DD) {
      const JD = DD.room;
      return "string" === typeof DD.sessionId && "object" === typeof JD && null !== JD && "string" === typeof JD.roomId && "string" === typeof JD.processId && "string" === typeof JD.name
    }
  },
  7784: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => xD,
      h: () => dD
    });
    var kD = FD(3047),
      sD = FD(7788);
    let UD = null;

    function xD(DD) {
      UD = {
        pack: DD.metaData.id === kD.c ? null : DD
      }
    }

    function dD(DD) {
      return !(null === UD || !(0, sD.g)(UD.pack, DD)) && (UD = null, !0)
    }
  },
  41229: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => kD
    });
    const kD = {
      Nametag: 1,
      MultilineText: 2,
      Board: 3,
      Leaderboard: 4
    }
  },
  38179: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => sD,
      h: () => kD
    });
    const kD = "bloxd-wasm-joined",
      sD = "bloxd-wasm-first-view"
  },
  43956: (DD, JD, FD) => {
    FD.r(JD), FD.d(JD, {
      followPageUiPack: () => le,
      loadGameAheadOfCode: () => nj,
      packForGame: () => Pe,
      playWasmGame: () => xy,
      prefetchWasmPreviews: () => ej,
      setGamePackConfirm: () => Kt,
      startWasmPlay: () => We,
      startWasmPreviews: () => tj
    });
    var kD = FD(870),
      sD = FD(1490),
      UD = FD(708),
      xD = FD(43960),
      dD = FD(2711),
      uD = FD(22),
      pD = FD(6715),
      zD = FD(7044),
      jD = FD(1710),
      tD = FD(2466),
      eD = FD(1725),
      yD = FD(39050),
      hD = FD(1578),
      rD = FD(12321),
      GD = FD(861),
      BD = FD(1585),
      LD = FD(5680),
      SD = FD(2599),
      fD = FD(5718);
    let nD = null,
      qD = null,
      ID = null,
      cD = !1,
      CD = "previews",
      ZD = null,
      VD = !1,
      bD = 0,
      TD = null,
      iD = 0;

    function mD(DD) {
      CD = DD
    }

    function KD(DD) {
      var JD;
      const FD = DD instanceof Error ? DD.name : null;
      return null !== (JD = GD.e.find((DD => DD === FD))) && void 0 !== JD ? JD : "other"
    }

    function ED() {
      nD ??= performance.now()
    }

    function YD() {
      MD(null === ZD || "ok" === ZD ? "stopped" : ZD)
    }

    function MD(DD) {
      var JD;
      const FD = TD;
      if (null === FD) return;
      TD = null;
      const kD = performance.now();
      (0, BD.logClientMeasurement)("wasm_core_reboot", {
        loadMs: Math.round(Math.max(0, (null !== (JD = qD) && void 0 !== JD ? JD : FD) - FD)),
        bootMs: Math.round(kD - FD),
        recycles: bD
      }, {
        outcome: DD,
        deviceMemory: (0, LD.g)()
      })
    }

    function ND(DD) {
      qD ??= performance.now(), ZD = DD, iD > 0 && aD()
    }

    function aD() {
      null !== qD && null !== ZD && (0, hD.L)("wasm_loaded", qD, `${ZD}:${(0,LD.g)()}`)
    }
    const RD = {
      ready: () => {
        SD.b.markAdmissionAwaited()
      },
      adEnded: () => {
        SD.b.markJoinAdEnded()
      },
      admitted: () => {
        SD.b.markAdmitted()
      }
    };
    var HD = FD(43968),
      oD = FD(414),
      gD = FD(791),
      vD = FD(27);
    var PD = FD(41849),
      lD = FD(1927),
      OD = FD(43972),
      QD = FD(12274),
      XD = FD(9311),
      wD = FD(42593),
      WD = FD(7532),
      AD = FD(41551),
      DJ = FD(43887),
      JJ = FD(43835);
    const FJ = {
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

    function kJ(DD) {
      const JD = {
        ...DJ.e[DD]
      };
      for (const FD of Object.keys(FJ[DD])) delete JD[FD];
      return JD
    }

    function sJ() {
      var DD, JD;
      return null === (DD = null === (JD = (0, AD.h)()) || void 0 === JD ? void 0 : JD.localPlayerAlive()) || void 0 === DD || DD
    }

    function UJ() {
      var DD, JD;
      return null !== (DD = null === (JD = (0, AD.h)()) || void 0 === JD ? void 0 : JD.localDeaths()) && void 0 !== DD ? DD : null
    }
    const xJ = {
        current: sJ,
        watch: DD => {
          let JD = sJ(),
            FD = UJ();
          return (0, WD.x)((() => {
            const kD = sJ(),
              sD = UJ(),
              UD = null !== sD && null !== FD && sD !== FD;
            FD = sD, UD ? (JD || DD(!0), DD(!1), kD && DD(!0), JD = kD) : kD !== JD && (JD = kD, DD(kD))
          }))
        }
      },
      dJ = {
        states: {
          ...kJ("states"),
          localPlayerAlive: xJ
        },
        events: {
          ...kJ("events"),
          localPlayerAliveSet: {
            watch: xJ.watch
          }
        },
        commands: {
          ...kJ("commands"),
          respawn: () => {
            var DD;
            null === (DD = (0, AD.h)()) || void 0 === DD || DD.respawn()
          },
          playEmote: DD => {
            var JD;
            null === (JD = (0, AD.h)()) || void 0 === JD || JD.send(JJ.d.PlayEmote, (0, JJ.J)({
              Qp: DD
            }))
          },
          applyTemporaryThirdPerson: DD => {
            var JD;
            let {
              durationMs: FD
            } = DD;
            null === (JD = (0, AD.h)()) || void 0 === JD || JD.thirdPersonFor(FD)
          },
          bindCustomButtonKeys: DD => {
            var JD;
            null === (JD = (0, AD.h)()) || void 0 === JD || JD.bindCustomButtonKeys(DD)
          },
          pressCustomButton: DD => {
            var JD;
            let {
              id: FD,
              down: kD
            } = DD;
            null === (JD = (0, AD.h)()) || void 0 === JD || JD.pressCustomButton(FD, kD)
          },
          setLookSensitivity: () => {},
          wakeUp: DD => {
            const JD = (0, JJ.R)({
                bz: DD
              }),
              FD = () => {
                const DD = (0, AD.h)();
                return !(null !== DD && void 0 !== DD && DD.isSessionLive) || DD.send(JJ.d.StopSleeping, JD)
              };
            if (!FD()) {
              const DD = (0, WD.x)((() => {
                FD() && DD()
              }))
            }
          },
          setCameraZoom: DD => {
            var JD;
            null === (JD = (0, AD.h)()) || void 0 === JD || JD.setCameraZoom(DD)
          }
        },
        queries: kJ("queries"),
        lookups: {
          ...kJ("lookups"),
          cameraZoom: () => {
            var DD, JD;
            return null !== (DD = null === (JD = (0, AD.h)()) || void 0 === JD ? void 0 : JD.cameraZoom()) && void 0 !== DD ? DD : 0
          }
        }
      };
    var uJ = FD(41562),
      pJ = FD(6982),
      zJ = FD(41555),
      jJ = FD(41557),
      tJ = FD(43975),
      eJ = FD(1501),
      yJ = FD(121),
      hJ = FD(6727),
      rJ = FD(3327),
      GJ = FD(1425);
    const BJ = {
      bp: () => (0, eJ.f)(),
      inbuiltOverwritten: () => hJ.d,
      reflectApplyHit: () => GJ.b,
      definerHit: () => yJ.currentUrl.c,
      emitReplaced: () => (0, uD.b)(),
      confirmMesh: () => (0, rJ.c)(),
      confirmMeshHitStack: () => (0, rJ.f)()
    };
    var LJ = FD(41565),
      SJ = FD(43989);
    var fJ = FD(18),
      nJ = FD(2719),
      qJ = FD(2686),
      IJ = FD(2779),
      cJ = FD(1447),
      CJ = FD(1495),
      ZJ = FD(41351);

    function VJ() {
      return CJ.g.get().getCurrentLanguageCode()
    }

    function bJ(DD) {
      const JD = () => {
        DD({
          translate: (DD, JD) => (0, cJ.A)(VJ(), DD, JD),
          keyBindingText: DD => {
            const JD = (0, qJ.p)(DD, fJ.e.get("isTouchScreen"));
            return null !== JD ? (0, cJ.B)(VJ(), JD.translationKey, JD.params) : (0, qJ.k)((0, qJ.l)(DD))
          },
          socialBadge: IJ.i,
          hiddenNames: nJ.b.shown,
          loadsFontRest: (0, ZJ.e)(VJ())
        })
      };
      let FD = !1;
      const kD = () => {
        const DD = VJ();
        (0, cJ.q)(DD).then((() => {
          FD || DD !== VJ() || JD()
        }))
      };
      let sD = (0, IJ.j)();
      JD(), kD();
      const UD = [(0, CJ.h)((() => {
        JD(), kD()
      })), (0, uD.j)("customBindingsChanged", JD), (0, uD.j)("appManagerUpdated|isTouchScreen", JD), (0, IJ.c)((() => {
        const DD = (0, IJ.j)();
        DD !== sD && (sD = DD, JD())
      })), nJ.b.subscribe(JD)];
      return () => {
        FD = !0;
        for (const DD of UD) DD()
      }
    }
    var TJ = FD(1449),
      iJ = FD(43754),
      mJ = FD(41618);
    const KJ = {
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
      wasmScreens: TJ.wasmScreens
    };
    let EJ = null;

    function YJ(DD) {
      let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      return null === EJ ? function(DD) {
        var JD, FD;
        let kD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const [sD, UD] = DD.split(":"), xD = null !== (JD = null === (FD = KJ[sD]) || void 0 === FD ? void 0 : FD[UD]) && void 0 !== JD ? JD : DD;
        return xD.replace(/\{\{(\w+)\}\}/g, ((DD, JD) => {
          var FD;
          return null !== (FD = kD[JD]) && void 0 !== FD ? FD : DD
        }))
      }(DD, JD) : EJ(DD, JD)
    }

    function MJ(DD, JD) {
      (0, iJ.c)();
      const FD = document.createElement("div");
      FD.setAttribute("role", "alertdialog"), FD.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;z-index:100;display:flex;align-items:center;justify-content:center;background:rgba(0,0,0,0.7);font:16px sans-serif;color:#fff";
      const kD = document.createElement("div");
      kD.style.cssText = "max-width:28rem;padding:1.5rem;background:#1c2333;text-align:center";
      const sD = document.createElement("h2");
      sD.textContent = YJ(DD.title);
      const UD = document.createElement("p");
      if (UD.textContent = YJ(DD.help, DD.helpValues), UD.style.whiteSpace = "pre-line", kD.append(sD, UD), DD.discordLink) {
        const DD = document.createElement("a");
        DD.href = mJ.e, DD.target = "_blank", DD.rel = "noreferrer", DD.style.color = "#8ab4ff", DD.textContent = YJ("wasmScreens:reportOnDiscord"), kD.append(DD)
      }
      const xD = document.createElement("div");
      return xD.style.cssText = "display:flex;gap:1rem;justify-content:center;margin-top:1.5rem", kD.append(xD), FD.append(kD), document.body.append(FD), new Promise((kD => {
        const sD = DD => {
            null === JD || void 0 === JD || JD.removeEventListener("abort", UD), FD.remove(), kD(DD)
          },
          UD = () => {
            sD(!1)
          };
        null === JD || void 0 === JD || JD.addEventListener("abort", UD, {
          once: !0
        });
        const dD = (DD, JD) => {
          const FD = document.createElement("button");
          FD.textContent = YJ(DD), FD.style.cssText = "padding:0.5rem 1.25rem;font:inherit", FD.addEventListener("click", (() => {
            sD(JD)
          })), xD.append(FD)
        };
        null !== DD.cancel && dD(DD.cancel, !1), dD(DD.confirm, !0)
      }))
    }
    var NJ = FD(12268),
      aJ = FD(730),
      RJ = FD(734),
      HJ = FD(2751),
      oJ = FD(3289),
      gJ = FD(43951),
      vJ = FD(3297);
    const PJ = ["none", "idle", "now"];

    function lJ() {
      const DD = () => (0, oJ.z)();
      return {
        memoryBytes: () => (0, oJ.r)().buffer.byteLength,
        reserveUpFront: JD => DD().Gt(JD),
        reserveAhead: JD => DD().rt(JD),
        setCeiling: JD => {
          DD().Bt(JD)
        },
        lowWater: () => PJ[DD().ht()] ?? "none",
        stats: () => function(DD) {
          const JD = new Uint32Array((0, oJ.r)().buffer, DD, 17),
            FD = DD => JD[DD] ?? 0,
            kD = DD => ({
              upFront: FD(DD),
              ahead: FD(DD + 1),
              onDemandInFrame: FD(DD + 2),
              onDemand: FD(DD + 3)
            });
          return {
            memoryBytes: FD(0),
            initialBytes: FD(1),
            liveBytes: FD(2),
            peakLiveBytes: FD(3),
            headroomBytes: FD(4),
            unusedBytes: FD(5),
            ceilingBytes: FD(6),
            reservesRefused: FD(7),
            grows: kD(8),
            grownBytes: kD(12),
            allocationsRefused: FD(16)
          }
        }(DD().Lt()),
        takeBallast: () => DD().St(),
        takePressure: () => DD().ft()
      }
    }
    var OJ = FD(7353);
    var QJ = FD(43912),
      XJ = FD(1594),
      wJ = FD(2578),
      WJ = FD(1600),
      AJ = FD(5736),
      DF = FD(2742),
      JF = FD(3331),
      FF = FD(41851),
      kF = FD(41857),
      sF = FD(916);
    var UF = FD(6025);
    let xF = null;
    var dF = FD(1455),
      uF = FD(1473),
      pF = FD(2278),
      zF = FD(6615),
      jF = FD(6697),
      tF = FD(6211),
      eF = FD(57),
      yF = FD(992),
      hF = FD(2587),
      rF = FD(987),
      GF = FD(12067),
      BF = FD(977),
      LF = FD(43995),
      SF = FD(7537),
      fF = FD(42244),
      nF = FD(6632);
    var qF = FD(44003);

    function IF(DD) {
      let {
        surface: JD,
        backend: FD
      } = DD;
      const kD = (sD = JD.width, UD = JD.height, Math.max(0, sD) * Math.max(0, UD) * 8);
      var sD, UD;
      if ("webgl" !== FD && "webgl1" !== FD) return kD;
      try {
        var xD;
        const DD = JD,
          kD = "webgl" === FD ? DD.getContext("webgl2") : DD.getContext("webgl");
        null === kD || void 0 === kD || null === (xD = kD.getExtension("WEBGL_lose_context")) || void 0 === xD || xD.loseContext()
      } catch {}
      return kD
    }
    var cF = FD(6646);

    function CF(DD) {
      let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => document.createElement("canvas");
      try {
        var FD;
        const kD = JD(),
          sD = DD ? kD.getContext("webgl") : kD.getContext("webgl2");
        return null !== sD && (null === (FD = sD.getExtension("WEBGL_lose_context")) || void 0 === FD || FD.loseContext(), !0)
      } catch {
        return !1
      }
    }
    var ZF = FD(43938),
      VF = FD(41834);
    const bF = (TF = function(DD) {
      const JD = new URLSearchParams(DD).get("wasmFill");
      return "any" === JD || "cores" === JD ? JD : null
    }("undefined" === typeof window ? "" : window.location.search), iF = sF.e.wasm_fill_any_cores_v1, null !== TF ? "any" === TF : "any_cores" === iF);
    var TF, iF;
    const mF = "[bloxd-wasm-client]",
      KF = [6e4, 12e4];
    let EF, YF = null;

    function MF(DD, JD) {
      clearTimeout(EF), YF = DD;
      const FD = (DD, kD, sD) => {
        EF = setTimeout((() => {
          const {
            due: sD,
            filledBefore: UD
          } = (0, ZF.d)(), xD = function(DD, JD, FD) {
            if (!(0, VF.c)(bF)) return "gate";
            const kD = DD.joined();
            return null === kD ? "no-game" : kD !== YF ? "other-game" : DD.halted() ? "halted" : JD > 0 ? null : FD > 0 ? "filled-before" : "none-listed"
          }(JD, sD, UD);
          if ((0, BD.logClientMeasurement)("wasm_cache_fill", {
              due: sD,
              filledBefore: UD,
              atS: kD / 1e3
            }, {
              result: null !== xD && void 0 !== xD ? xD : "filling"
            }), null === xD) {
            console.info(`${mF} wasm cache fill: downloading ${sD} module(s) for the HTTP cache, ${kD/1e3} s after playable`);
            const DD = performance.now();
            return void(0, ZF.g)().then((JD => {
              let {
                downloaded: FD,
                failed: kD
              } = JD;
              const sD = (0, ZF.d)().due,
                UD = Math.round(performance.now() - DD),
                xD = kD > 0 ? "failed" : sD > 0 ? "left" : "filled";
              (0, BD.logClientMeasurement)("wasm_cache_fill_done", {
                downloaded: FD,
                failed: kD,
                left: sD,
                ms: UD
              }, {
                result: xD
              }), console.info(`${mF} wasm cache fill ${xD}: ${FD} downloaded, ${kD} failed, ${sD} still due, ${UD} ms`)
            }))
          }
          const dD = "gate" === xD ? void 0 : KF[DD + 1],
            uD = `${mF} wasm cache fill skipped: ${xD}, ${kD/1e3} s after playable, ${`${sD} module(s) due, ${UD} filled before`}${void 0===dD?"":"; checking again later"}`;
          "none-listed" === xD || "filled-before" === xD ? console.info(uD) : "gate" !== xD && console.warn(uD), void 0 !== dD && FD(DD + 1, dD, dD - kD)
        }), sD)
      };
      FD(0, KF[0], KF[0])
    }
    var NF = FD(41492),
      aF = FD(1104);
    const RF = {
      noaReady: null,
      beforeServerListeners: null,
      wasmNetReady: null,
      wasmSessionReady: null,
      serverSilenceExcused: null
    };
    var HF = FD(44005);
    class oF {
      constructor(DD, JD, FD) {
        this.showView = DD, this.holdForAd = JD, this.render = FD
      }
      pointerUnlockRequestsChanged() {
        (0, LF.F)()
      }
      pointerLockDebugEntries() {
        return [{
          label: "Locked to the canvas",
          value: String((0, LF.v)())
        }]
      }
      setGameViewShown(DD) {
        this.showView(DD)
      }
      setGameView(DD) {
        (0, HF.l)(DD)
      }
      videoAdHold(DD, JD) {
        this.holdForAd(DD, JD)
      }
      gameRender() {
        return this.render()
      }
    }
    class gF {
      leave(DD) {
        ! function(DD) {
          if (null !== (0, eD.d)().websocketUrl) try {
            (0, WD.I)().leaveGame(DD)
          } finally {
            (0, eD.r)({
              websocketUrl: null
            })
          }
        }(DD)
      }
      isReplay() {
        return !1
      }
    }
    class vF {
      constructor(DD) {
        this.workMs = DD
      }
      watchFrameStarts(DD) {
        return (0, WD.p)(DD)
      }
      watchFrames(DD) {
        return (0, WD.o)(DD)
      }
      watchTicks(DD) {
        return (0, WD.x)(DD)
      }
      frameWorkMs() {
        return this.workMs()
      }
    }
    var PF = FD(41630),
      lF = FD(1730),
      OF = FD(44009);

    function QF(DD) {
      return DD >= 0 ? Math.min(1, DD) : 0
    }

    function XF(DD, JD) {
      const {
        fade: FD
      } = DD;
      return null === FD || JD - FD.at >= FD.ms ? DD.volume : FD.from + (DD.volume - FD.from) * Math.max(0, (JD - FD.at) / FD.ms)
    }

    function wF(DD) {
      const JD = Object.entries(DD),
        FD = new Uint32Array(JD.length);
      let kD = 0;
      for (const [xD, [, dD]] of JD.entries()) FD[xD] = dD.length, kD += dD.length;
      const sD = new Float64Array(3 * kD);
      let UD = 0;
      for (const [, xD] of JD)
        for (const DD of xD) sD.set(DD, UD), UD += 3;
      return {
        blocks: JD.map((DD => {
          let [JD] = DD;
          return JD
        })).join("\0"),
        counts: FD,
        values: sD
      }
    }
    class WF {
      constructor(DD, JD) {
        this.core = DD, this.warn = JD, this.latest = 0
      }
      async feed() {
        let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : AF;
        const JD = ++this.latest;
        let FD;
        try {
          FD = await DD()
        } catch (kD) {
          return void(this.core.isStopped || JD !== this.latest || this.warn("the block colours didn't load, so block particles draw grey", kD))
        }
        JD === this.latest && (this.core.setBlockColours(FD) || this.core.isStopped || this.warn("the core refused the block colours: block particles draw grey"))
      }
    }
    async function AF() {
      return wF((await FD.e(10).then((() => FD(39111)))).averageColors)
    }
    var Dk = FD(7543),
      Jk = FD(7546),
      Fk = FD(41507),
      kk = FD(5989),
      sk = FD(41625),
      Uk = FD(41476),
      xk = FD(719),
      dk = FD(42754),
      uk = FD(715),
      pk = FD(424),
      zk = FD(41410);
    const jk = [3e4, 12e4, 3e5];
    class tk extends Error {}
    const ek = {
      mobTypes: xk.h,
      vehicleTypes: dk.e,
      mobAiStates: xk.f,
      playerPoses: uk.k
    };
    var yk = FD(41397),
      hk = FD(41415),
      rk = FD(41441),
      Gk = FD(41505),
      Bk = FD(5673),
      Lk = FD(1232),
      Sk = FD(9666),
      fk = FD(44015),
      nk = FD(44018),
      qk = FD(3352),
      Ik = FD(1564);
    const ck = "Reconnecting";
    class Ck {
      constructor(DD) {
        this.hooks = DD, this.graceMs = 0, this.sessionBased = !1, this.controller = void 0, this.frozen = !1, this.stopped = !1, this.listening = !1, this.ended = !1, this.retryNow = () => {
          "visible" === document.visibilityState && this.controller.retryNow()
        }, this.onPageHide = DD => {
          DD.persisted || this.leave()
        }, this.controller = new qk.d((JD => DD.reconnect(JD)), {
          isSessionLive: () => !this.ended && DD.isLive(),
          onPhaseChanged: DD => {
            this.onPhaseChanged(DD)
          },
          onReconnected: JD => {
            DD.onReconnected(JD)
          },
          onGaveUp: JD => {
            !this.ended && DD.isLive() && DD.onGaveUp(this.sessionBased, JD)
          }
        })
      }
      onInitialInfo(DD, JD) {
        this.graceMs = DD, this.sessionBased = JD
      }
      canHoldSeat() {
        return this.graceMs > 0 && !this.ended
      }
      isResuming() {
        return "connected" !== this.controller.phase
      }
      onConnectionLost(DD) {
        this.ended || this.controller.onConnectionLost(DD, this.graceMs)
      }
      onResuming() {
        this.ended || this.controller.onResuming()
      }
      onResumed() {
        this.controller.stop()
      }
      leave() {
        const DD = this.isResuming() && !this.controller.awaitingResumeOnRoom,
          JD = this.controller.heldToken;
        this.end(), DD && "" !== JD && this.hooks.releaseSeat(JD)
      }
      end() {
        this.ended = !0, this.controller.stop()
      }
      onPhaseChanged(DD) {
        const JD = (0, qk.E)(DD);
        JD !== this.stopped && (this.stopped = JD, this.hooks.freeze(JD));
        const FD = "frozen" === DD || "resuming" === DD && this.frozen;
        FD && !this.frozen ? (0, Ik.A)(ck, {
          overridesPause: !0
        }) : !FD && this.frozen && (0, Ik.z)(ck), this.frozen = FD, this.setListening("connected" !== DD), uD.h.zj(qk.B, FD ? "frozen" : DD)
      }
      setListening(DD) {
        DD !== this.listening && (this.listening = DD, DD ? (window.addEventListener("online", this.retryNow), document.addEventListener("visibilitychange", this.retryNow), window.addEventListener("pagehide", this.onPageHide)) : (window.removeEventListener("online", this.retryNow), document.removeEventListener("visibilitychange", this.retryNow), window.removeEventListener("pagehide", this.onPageHide)))
      }
    }
    var Zk = FD(7563),
      Vk = FD(4121);
    const bk = Vk.w.KeysDisabled | Vk.w.LookFrozen | Vk.w.ClicksSuppressed,
      Tk = qk.g;
    var ik = (0, nk.d)("resumingConn");
    class mk {
      constructor(DD) {
        let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.shell = DD, this.now = JD, this.session = void 0, this.attempt = null, this.landed = null, this.initialInfoConn = 0, this.initialInfoOffer = !1, this.completedEarlyConn = 0, Object.defineProperty(this, ik, {
          writable: !0,
          value: 0
        }), this.drops = 0, this.session = new Ck({
          reconnect: DD => this.reconnect(DD),
          isLive: () => DD.isLive(),
          onReconnected: JD => {
            this.landed = JD, DD.onReconnected(JD), this.landIfResumed()
          },
          onGaveUp: (JD, FD) => {
            this.abortAttempt(), DD.onGaveUp(JD, FD)
          },
          freeze: JD => {
            DD.iK(JD), (0, Zk.h)(bk, JD ? bk : 0, "reconnectFreeze")
          },
          releaseSeat: DD => {
            this.releaseSeat(DD)
          }
        })
      }
      isResuming() {
        return this.session.isResuming()
      }
      get resumingConn() {
        return (0, fk.e)(this, ik)[ik]
      }
      canHoldSeat() {
        return this.session.canHoldSeat()
      }
      onInitialInfo(DD) {
        let {
          conn: JD,
          graceMs: FD,
          sessionBased: kD,
          replayOffer: sD
        } = DD;
        this.session.onInitialInfo(FD, kD), this.isResuming() && (this.initialInfoConn = JD, this.initialInfoOffer = sD, this.landIfResumed())
      }
      onResumeComplete(DD) {
        0 !== DD && (DD === (0, fk.e)(this, ik)[ik] ? ((0, fk.e)(this, ik)[ik] = 0, this.session.onResumed()) : this.isResuming() && (this.completedEarlyConn = DD))
      }
      onDropped(DD) {
        this.drops++, this.landed = null, this.initialInfoConn = 0, this.initialInfoOffer = !1, this.completedEarlyConn = 0, (0, fk.e)(this, ik)[ik] = 0, this.session.onConnectionLost(DD)
      }
      leave() {
        this.session.leave(), this.dispose()
      }
      dispose() {
        this.abortAttempt(), this.landed = null, this.completedEarlyConn = 0, (0, fk.e)(this, ik)[ik] = 0, this.session.end()
      }
      reconnect(DD) {
        const JD = this.attempt;
        if (null !== JD && this.awaitingJoinRoom(JD)) return JD.result;
        this.abortAttempt();
        const FD = new AbortController,
          kD = this.drops,
          sD = {
            attachedAt: null
          },
          UD = this.shell.reconnect(DD, FD.signal, (() => {
            sD.attachedAt = this.now()
          })).then((DD => {
            if (this.clearAttempt(xD), this.drops !== kD) throw new Error("the resumed room dropped before its attempt settled");
            return DD
          }), (DD => {
            throw this.clearAttempt(xD), DD
          })),
          xD = {
            abort: FD,
            socket: sD,
            result: UD
          };
        return this.attempt = xD, UD
      }
      clearAttempt(DD) {
        this.attempt === DD && (this.attempt = null)
      }
      abortAttempt() {
        let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : new DOMException("the reconnect attempt was given up", "AbortError");
        const JD = this.attempt;
        this.attempt = null, null === JD || void 0 === JD || JD.abort.abort(DD)
      }
      awaitingJoinRoom(DD) {
        const JD = DD.socket.attachedAt;
        return null !== JD && this.now() - JD < Tk
      }
      releaseSeat(DD) {
        const JD = this.attempt,
          FD = null !== JD && this.awaitingJoinRoom(JD);
        this.abortAttempt(new zJ.t), FD || this.shell.releaseSeat(DD)
      }
      landIfResumed() {
        const DD = this.landed;
        if (null !== DD && DD.conn === this.initialInfoConn) {
          const JD = this.initialInfoOffer && this.completedEarlyConn !== DD.conn;
          if (this.landed = null, this.initialInfoConn = 0, this.initialInfoOffer = !1, this.completedEarlyConn = 0, this.abortAttempt(), !JD) return void this.session.onResumed();
          (0, fk.e)(this, ik)[ik] = DD.conn, this.session.onResuming()
        }
      }
    }
    class Kk {
      constructor(DD) {
        let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.onSilent = DD, this.now = JD, this.lastHeardAt = void 0, this.resumedAt = void 0, this.lastCheckAt = void 0, this.wasVisible = "visible" === document.visibilityState, this.interval = void 0, this.check = () => {
          var DD;
          const JD = this.now(),
            FD = JD - this.lastCheckAt <= 2e3;
          this.lastCheckAt = JD;
          const kD = "visible" === document.visibilityState;
          !kD || FD && this.wasVisible || (this.resumedAt = JD), this.wasVisible = kD, kD && null !== (DD = RF.serverSilenceExcused) && void 0 !== DD && DD.call(RF) ? this.lastHeardAt = JD : kD && JD - this.lastHeardAt > 12e3 && JD - this.resumedAt > 2e3 && this.onSilent()
        }, this.lastHeardAt = JD(), this.resumedAt = this.lastHeardAt, this.lastCheckAt = this.lastHeardAt, this.interval = setInterval(this.check, 1e3), document.addEventListener("visibilitychange", this.check), window.addEventListener("online", this.check)
      }
      heard() {
        this.lastHeardAt = this.now()
      }
      dispose() {
        clearInterval(this.interval), document.removeEventListener("visibilitychange", this.check), window.removeEventListener("online", this.check)
      }
    }
    var Ek = FD(44026),
      Yk = FD(41453),
      Mk = FD(41450),
      Nk = FD(3047),
      ak = FD(2673),
      Rk = FD(6474),
      Hk = FD(41482),
      gk = FD(7784);

    function vk(DD) {
      let {
        pack: JD,
        gameSource: FD
      } = DD;
      if (null !== FD && "" !== FD) return `game:${FD}`;
      if (null === JD) return "default";
      const {
        id: kD,
        version: sD
      } = JD.metaData;
      if (kD !== Nk.p.CUSTOM) return `${kD}@${sD}`;
      const UD = [];
      for (const xD of [JD.textureOverrides, JD.modelOverrides, JD.animations])
        for (const [DD, JD] of Object.entries(null !== xD && void 0 !== xD ? xD : {})) UD.push(`${DD}:${JD.length}`);
      return `${kD}:${(0,ak.r)(UD.join())}`
    }
    var Pk = FD(6690),
      lk = FD(6005),
      Ok = FD(44028),
      Qk = FD(1183),
      Xk = FD(6008),
      wk = FD(105),
      Wk = FD(5815),
      Ak = FD(5759),
      Ds = FD(5804),
      Fs = FD(5775),
      ks = FD(38573),
      ss = FD(6484),
      Us = FD(41537),
      xs = FD(41529),
      ds = FD(41544);
    const us = Jk.bb.ChunkRequested | Jk.bb.ChunkStored | Jk.bb.MeshLanded | Jk.bb.PlayerChunk | Jk.bb.WorldgenQueued | Jk.bb.WorldgenGenerated;
    var ps = FD(6190),
      zs = FD(42438),
      ts = FD(4129),
      es = FD(2088),
      ys = FD(2192),
      hs = FD(4614),
      rs = FD(5199),
      Gs = FD(770),
      Bs = FD(828);
    const Ls = 5,
      Ss = 1e4,
      fs = 150,
      ns = fs + 10;
    let qs, Is = [],
      cs = 0,
      Cs = !1;

    function Zs(DD, JD) {
      Cs || (Cs = !0, document.addEventListener("pointerlockchange", (() => {
        cs++
      })));
      const FD = cs,
        kD = performance.now();
      clearTimeout(qs), qs = setTimeout((() => {
        const sD = performance.now();
        sD - kD > 2 * fs || !DD() || ! function(DD) {
          return "visible" === document.visibilityState && !document.hasFocus() && Boolean(document.pointerLockElement) && cs === DD && !(0, tD.h)()
        }(FD) || (Is = Is.filter((DD => sD - DD < Ss)), Is.length >= Ls || (Is.push(sD), window.focus(), JD()))
      }), fs)
    }
    var Vs = FD(2484);

    function bs(DD) {
      const JD = DD instanceof Element && DD !== document.body && DD !== document.documentElement && !(0, ys.k)(DD) && !DD.closest("#root");
      return {
        editable: (0, Vs.g)(DD),
        outsideView: JD
      }
    }
    var Ts = FD(4132),
      is = FD(7559),
      ms = FD(6197);
    const Ks = ["button:not(:disabled)", "a[href]", "input:not(:disabled)", "select:not(:disabled)", "textarea:not(:disabled)", "label", "summary", "[contenteditable='']", "[contenteditable='true']", ...["button", "link", "checkbox", "radio", "switch", "tab", "menuitem", "option", "slider"].map((DD => `[role='${DD}']:not([aria-disabled='true'])`))].join(", ");
    class Es {
      constructor(DD) {
        this.ask = DD, this.askTimer = void 0, this.askFrame = 0, this.onPointer = DD => {
          (0, LF.r)() && "mouse" === DD.pointerType && ("pointercancel" === DD.type ? this.end(!1) : "pointerup" !== DD.type && 0 !== DD.buttons || this.end(!0))
        }
      }
      press(DD) {
        this.end(!1);
        const JD = function(DD) {
          return DD instanceof Element && (null !== DD.closest(Ks) || "pointer" === getComputedStyle(DD).cursor)
        }(DD);
        return JD && (0, LF.P)(!0), JD
      }
      end(DD) {
        clearTimeout(this.askTimer), cancelAnimationFrame(this.askFrame), this.askFrame = 0, (0, LF.r)() && ((0, LF.P)(!1), DD && ((0, ms.h)() ? this.askTimer = setTimeout(this.ask, 0) : this.askFrame = requestAnimationFrame((() => {
          this.askFrame = requestAnimationFrame((() => {
            this.askFrame = 0, this.ask()
          }))
        }))))
      }
    }
    var Ys = FD(1633),
      Ms = FD(44033),
      Ns = FD(6911);
    const as = 1e3 / 72;
    class Rs {
      constructor() {
        this.lastMs = null, this.playMs = 0, this.sinceEnteredMs = 0, this.started = !1, this.windowMs = 0, this.intervals = [], this.late = 0, this.undrawn = 0, this.hitches = 0, this.badInRow = 0, this.fell = null
      }
      get fallenBack() {
        return this.fell
      }
      frame(DD, JD, FD) {
        if (null !== this.fell) return null;
        if (!FD) return this.leftPlay(), null;
        const kD = this.lastMs;
        if (this.lastMs = DD, null === kD) return null;
        const sD = DD - kD;
        if (!(sD > 0) || sD > 5e3) return this.leftPlay(), this.lastMs = DD, null;
        this.started = !0, this.playMs += sD, this.sinceEnteredMs += sD, this.windowMs += sD, this.intervals.push(sD);
        const UD = sD > Ns.b,
          xD = "drawn" !== JD;
        return this.late += UD ? 1 : 0, this.undrawn += xD ? 1 : 0, this.hitches += UD || xD ? 1 : 0, this.windowMs < 1e4 ? null : this.judge()
      }
      judge() {
        const DD = this.intervals.length,
          JD = Hs(this.intervals),
          FD = this.late / DD,
          kD = this.undrawn / DD,
          sD = JD <= 20 && this.hitches / DD >= .2,
          UD = this.sinceEnteredMs - this.windowMs >= 6e4;
        return this.newWindow(), UD ? (this.badInRow = sD ? this.badInRow + 1 : 0, this.badInRow < 3 ? null : (this.fell = {
          playMs: this.playMs,
          medianMs: JD,
          lateShare: FD,
          undrawnShare: kD
        }, this.fell)) : null
      }
      newWindow() {
        this.windowMs = 0, this.intervals.length = 0, this.late = 0, this.undrawn = 0, this.hitches = 0
      }
      leftPlay() {
        this.lastMs = null, this.started && (this.started = !1, this.sinceEnteredMs = 0, this.badInRow = 0, this.newWindow())
      }
    }

    function Hs(DD) {
      var JD;
      const FD = [...DD].sort(((DD, JD) => DD - JD));
      return null !== (JD = FD[FD.length >> 1]) && void 0 !== JD ? JD : Number.NaN
    }
    const os = 1e3,
      gs = {
        look: 1 / 0,
        press: 1 / 0
      };
    let vs = null,
      Ps = !1;

    function ls(DD, JD) {
      if (!Ps) return;
      null !== vs && vs[JD ? "lookStamps" : "pressStamps"]++;
      const FD = JD ? "look" : "press";
      DD < gs[FD] && (gs[FD] = DD)
    }

    function Os(DD, JD, FD, kD) {
      if ("mid_frames" !== JD) return DD;
      const {
        parts: sD,
        overridden: UD
      } = (0, Fs.i)();
      if (!sD.has("transfer")) return console.info(`[mid frames] parts ${[...sD].join(",")||"none"}: no transfer`), DD;
      UD && console.info(`[mid frames] parts ${[...sD].join(",")}`);
      const xD = FD ? kD ? function() {
        var DD;
        if ("undefined" === typeof OffscreenCanvas || !("transferControlToOffscreen" in HTMLCanvasElement.prototype)) return !1;
        const JD = new OffscreenCanvas(1, 1).getContext("webgl2");
        return null === JD || void 0 === JD || null === (DD = JD.getExtension("WEBGL_lose_context")) || void 0 === DD || DD.loseContext(), null !== JD
      }() ? null : "OffscreenCanvas has no WebGL2 here" : "the page's renderer is open already" : "the renderer isn't WebGL2";
      return null !== xD ? (console.info(`[mid frames] none this session: ${xD}`), DD) : DD.transferControlToOffscreen()
    }
    class Qs {
      constructor() {
        this.element = null
      }
      set(DD) {
        if (DD === (null !== this.element)) return;
        var JD;
        if (!DD) return null === (JD = this.element) || void 0 === JD || JD.remove(), void(this.element = null);
        const FD = document.createElement("div");
        FD.style.cssText = "position:fixed;left:0;bottom:0;width:1px;height:1px;background:rgba(0,0,0,.01);pointer-events:none;z-index:1", document.body.append(FD), FD.animate([{
          transform: "translateX(0)"
        }, {
          transform: "translateX(1px)"
        }], {
          duration: 1e3,
          iterations: 1 / 0
        }), this.element = FD
      }
    }
    class Xs {
      constructor() {
        let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        this.samples = DD, this.sumMs = 0, this.count = 0
      }
      add(DD) {
        this.sumMs += DD, this.count++, null !== this.samples && this.samples.length < 5e3 && this.samples.push(Math.round(10 * DD) / 10)
      }
      meanMs() {
        return 0 === this.count ? 0 : Math.round(this.sumMs / this.count * 10) / 10
      }
    }
    class ws {
      constructor(DD, JD, FD) {
        var kD, sD;
        this.arm = DD, this.offscreen = JD, this.host = FD, this.intervals = [], this.lastRafMs = null, this.midCostMs = 0, this.timer = null, this.hold = new Qs, this.since = void 0, this.rafDrawn = 0, this.midDrawn = 0, this.midPaced = 0, this.skips = new Map, this.lagSamples = (0, Ys.n)("midframes") ? {
          raf: [],
          mid: []
        } : null, this.lagRaf = new Xs(null === (kD = this.lagSamples) || void 0 === kD ? void 0 : kD.raf), this.lagMid = new Xs(null === (sD = this.lagSamples) || void 0 === sD ? void 0 : sD.mid), this.parts = void 0, this.partsOverridden = void 0, this.fallBackWatch = new Rs, this.drewMid = !1;
        const {
          parts: UD,
          overridden: xD
        } = (0, Fs.i)();
        this.parts = UD, this.partsOverridden = xD, this.since = performance.now(), Ps = !0, gs.look = 1 / 0, gs.press = 1 / 0, null !== this.lagSamples && (vs = {
          raf: 0,
          armed: 0,
          mid: 0,
          midPaced: 0,
          lookStamps: 0,
          pressStamps: 0
        }, function(DD, JD, FD, kD) {
          window.__bloxdMidFrameLag = () => ({
            arm: DD,
            offscreen: JD,
            raf: Ws(FD.raf),
            mid: Ws(FD.mid),
            counts: {
              ...kD
            }
          })
        }(this.arm, this.offscreen, this.lagSamples, vs))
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
      holds(DD, JD) {
        return (this.partsOverridden ? "mid_frames" === this.arm && !this.fellBack : this.drawsMids) && this.parts.has("hold") && DD && !(0, Ms.d)(os, JD)
      }
      animationFrame(DD) {
        null !== this.timer && (this.clearTimer(), this.skip("late")), null !== this.lastRafMs && (this.intervals.push(DD - this.lastRafMs), this.intervals.length > 15 && this.intervals.shift()), this.lastRafMs = DD
      }
      afterAnimationFrame(DD, JD, FD) {
        const kD = performance.now();
        "drawn" === JD && (this.rafDrawn++, this.count("raf"), this.drew(this.lagRaf, kD, !0));
        const sD = this.host.inGame(),
          UD = this.fallBackWatch.frame(DD, JD, sD && !document.hidden);
        if (null !== UD && this.fallBack(UD), this.hold.set(this.holds(sD, kD)), kD - this.since >= 6e4 && this.Bj(kD), !this.drawsMids) return;
        const xD = this.intervalMs(),
          dD = this.skipWhy(sD, xD, JD, kD - FD, kD);
        null === dD ? (this.count("armed"), this.timer = setTimeout((() => {
          this.timer = null, this.runMid()
        }), Math.max(0, DD + xD / 2 - kD))) : this.skip(dD)
      }
      fallBack(DD) {
        this.clearTimer(),
          function(DD, JD, FD) {
            (0, BD.logClientMeasurement)("mid_frames_fallback", {
              play_s: Math.round(DD.playMs / 1e3),
              median_ms: Math.round(10 * DD.medianMs) / 10,
              late_pct: Math.round(100 * DD.lateShare),
              undrawn_pct: Math.round(100 * DD.undrawnShare)
            }, {
              ...FD,
              drew: JD ? "yes" : "no"
            }), (0, hD.G)({
              value: JD ? "midfb_drew" : "midfb_shadow",
              playMs: DD.playMs
            })
          }(DD, this.drewMid, this.tags)
      }
      stop() {
        this.clearTimer(), this.hold.set(!1), Ps = !1, this.Bj(performance.now())
      }
      skipWhy(DD, JD, FD, kD, sD) {
        return DD ? document.hidden ? "hidden" : (0, Ms.d)(os, sD) ? "projected" : JD >= as && JD <= 20 ? "paced" === FD ? "gpu_paced" : Math.max(kD, this.midCostMs) > JD / 2 ? (this.midCostMs = 0, "frame_cost") : null : "raf_rate" : "not_in_game"
      }
      runMid() {
        if (document.hidden) return void this.skip("hidden");
        if ((0, Ms.d)(os, performance.now())) return void this.skip("projected");
        if (!this.parts.has("draw")) return void this.skip("refused");
        const DD = performance.now(),
          JD = this.host.runMid(DD);
        switch (this.midCostMs = performance.now() - DD, JD) {
          case Dk._b.Drawn:
            this.midDrawn++, this.drewMid = !0, this.count("mid"), this.drew(this.lagMid, performance.now(), !1);
            break;
          case Dk._b.Paced:
            this.midPaced++, this.count("midPaced");
            break;
          case Dk._b.NotDrawn:
            this.skip("not_drawn");
            break;
          case Dk._b.Refused:
            this.skip("refused"), this.countRefusal(DD)
        }
      }
      intervalMs() {
        return Hs(this.intervals)
      }
      skip(DD) {
        var JD;
        this.skips.set(DD, (null !== (JD = this.skips.get(DD)) && void 0 !== JD ? JD : 0) + 1), null !== this.lagSamples && this.count(`skip_${DD}`)
      }
      countRefusal(DD) {
        if (null === this.lagSamples || void 0 === this.host.midRefusal || !this.parts.has("reasons")) return;
        const JD = this.host.midRefusal(DD);
        0 === JD && this.count("refused_unexplained");
        for (let FD = 0; FD < 32; FD++) JD & 1 << FD && this.count(`refused_bit_${FD}`)
      }
      count(DD) {
        var JD;
        null !== this.lagSamples && null !== vs && (vs[DD] = (null !== (JD = vs[DD]) && void 0 !== JD ? JD : 0) + 1)
      }
      drew(DD, JD, FD) {
        const kD = FD ? Math.min(gs.look, gs.press) : gs.look;
        kD !== 1 / 0 && DD.add(JD - kD), gs.look = 1 / 0, FD && (gs.press = 1 / 0)
      }
      Bj(DD) {
        var JD, FD;
        const kD = (DD - this.since) / 1e3;
        if (0 === this.rafDrawn || kD <= 0) return void(this.since = DD);
        const sD = this.intervalMs(),
          UD = {
            seconds: Math.round(kD),
            drawn_per_s: Math.round((this.rafDrawn + this.midDrawn) / kD * 10) / 10,
            raf_drawn: this.rafDrawn,
            mid_drawn: this.midDrawn,
            mid_paced: this.midPaced,
            raf_ms: Number.isFinite(sD) ? Math.round(10 * sD) / 10 : 0,
            input_to_draw_raf_ms: this.lagRaf.meanMs(),
            input_to_draw_raf_n: this.lagRaf.count,
            input_to_draw_mid_ms: this.lagMid.meanMs(),
            input_to_draw_mid_n: this.lagMid.count,
            fell_back: this.fellBack ? 1 : 0
          };
        for (const [xD, dD] of this.skips) UD[`skip_${xD}`] = dD;
        (0, BD.logClientMeasurement)("mid_frames", UD, this.tags), this.since = DD, this.rafDrawn = 0, this.midDrawn = 0, this.midPaced = 0, this.skips = new Map, this.lagRaf = new Xs(null === (JD = this.lagSamples) || void 0 === JD ? void 0 : JD.raf), this.lagMid = new Xs(null === (FD = this.lagSamples) || void 0 === FD ? void 0 : FD.mid)
      }
    }

    function Ws(DD) {
      const JD = [...DD].sort(((DD, JD) => DD - JD)),
        FD = DD => {
          var FD;
          return 0 === JD.length ? null : null !== (FD = JD[Math.min(JD.length - 1, Math.ceil(DD * JD.length) - 1)]) && void 0 !== FD ? FD : null
        };
      return {
        n: JD.length,
        p50: FD(.5),
        p90: FD(.9),
        p99: FD(.99)
      }
    }
    const As = new Set([Dk.zb.KeyDown, Dk.zb.MouseMove, Dk.zb.MouseDown, Dk.zb.Wheel, Dk.zb.TouchStart, Dk.zb.TouchMove]);

    function DU(DD) {
      return (DD.shiftKey ? Dk.$b.Shift : 0) | (DD.ctrlKey ? Dk.$b.Ctrl : 0) | (DD.altKey ? Dk.$b.Alt : 0) | (DD.metaKey ? Dk.$b.Meta : 0) | ("repeat" in DD && DD.repeat ? Dk.$b.Repeat : 0) | (DD.isTrusted ? 0 : Dk.$b.Untrusted | function(DD) {
        try {
          const {
            editable: JD,
            outsideView: FD
          } = bs(DD.target);
          return (JD ? Dk.$b.UntrustedEditable : 0) | (FD ? Dk.$b.UntrustedOutsideView : 0)
        } catch {
          return 0
        }
      }(DD))
    }

    function JU(DD) {
      return "touchOnly" !== (0, Gs.b)() && "function" === typeof DD.requestPointerLock && !(0, hs.e)(navigator.userAgent)
    }

    function FU(DD) {
      return 0 === DD.button ? DD.altKey ? is.j["Alt+Left Click"] : is.j.Mouse1 : 1 === DD.button ? is.j.Mouse2 : is.j.Mouse3
    }

    function kU(DD) {
      return 1 === DD ? 4 : 2 === DD ? 2 : 1 << DD
    }
    const sU = new Set(["AltLeft", "AltRight", "ArrowUp", "ArrowDown"]),
      UU = new Map([
        ["AltLeft", "altKey"],
        ["AltRight", "altKey"],
        ["ControlLeft", "ctrlKey"],
        ["ControlRight", "ctrlKey"],
        ["ShiftLeft", "shiftKey"],
        ["ShiftRight", "shiftKey"],
        ["MetaLeft", "metaKey"],
        ["MetaRight", "metaKey"]
      ]),
      xU = 32768,
      dU = 1;

    function uU(DD) {
      return Math.min(Math.max(Math.round(DD), 0), 65535)
    }

    function pU(DD, JD, FD) {
      const kD = [],
        sD = (DD, JD, FD, sD) => {
          const UD = DD => {
            (0, ys.q)(DD) || FD(DD)
          };
          DD.addEventListener(JD, UD, sD), kD.push((() => {
            DD.removeEventListener(JD, UD, sD)
          }))
        },
        UD = {
          capture: !0,
          passive: !0
        },
        xD = (DD, FD, kD, sD, UD) => (!(0, Ts.e)() || !As.has(DD)) && (JD(DD, FD, kD, sD, UD), !0),
        dD = () => document.pointerLockElement === DD,
        uD = (0, Bs.e)(),
        pD = DD => {
          DD.ctrlKey && FD.ctrlCombosAreGames() && !(0, Zk.d)(DD.target) && !(0, rs.h)(DD) && DD.preventDefault()
        },
        zD = (DD, kD, sD) => {
          FD.inspect(DD, kD, !1), JD(Dk.zb.KeyUp, kD, 0, 0, (0, ts.l)(sD, DD.timeStamp)), FD.keyReleased(kD)
        },
        jD = new Map,
        tD = (DD, JD, FD) => DD[FD] || ("AltRight" === JD || "ControlLeft" === JD) && DD.getModifierState("AltGraph"),
        eD = new Map,
        yD = () => {
          jD.clear(), eD.clear()
        },
        hD = DD => {
          if (DD.isTrusted && document.hasFocus())
            for (const [JD, FD] of eD) eD.delete(JD), tD(DD, JD, FD) || (jD.delete(JD), zD(DD, is.j[JD], DU(DD)))
        };
      DD.tabIndex = -1;
      let rD = 0,
        GD = 0;
      const BD = () => {
          const JD = DD.getBoundingClientRect();
          rD = JD.left, GD = JD.top
        },
        LD = !FD.canLock(),
        SD = LD && (0, hs.e)(navigator.userAgent);
      let fD = "mouse";
      const nD = () => !dD() && ("mouse" === fD || !FD.touchUiShown()),
        qD = (DD, JD, FD) => {
          const kD = (uU(DD.clientX - rD) | uU(DD.clientY - GD) << 16) >>> 0;
          xD(Dk.zb.MouseMove, Dk.bc.Point, JD, FD, kD)
        },
        ID = () => {
          FD.viewShown() && (0, LF._)()
        };
      let cD = !1,
        CD = 0;
      const ZD = () => {
        cD && (cD = !1, FD.viewShown() && (0, LF.X)())
      };
      kD.push((() => {
        clearTimeout(CD)
      })), sD(window, "keydown", (DD => {
        "Escape" === DD.key ? (0, LF.M)(!0) : DD.repeat || (0, Zk.d)(DD.target) || (cD = !0, clearTimeout(CD), CD = window.setTimeout(ZD, 0))
      }), UD), sD(window, "keydown", (DD => {
        ZD(), pD(DD), hD(DD);
        const JD = is.j[DD.code];
        if ("number" !== typeof JD || !FD.viewShown()) return;
        const kD = (0, Zk.d)(DD.target);
        kD || !FD.prevents(JD) && !sU.has(DD.code) || DD.preventDefault(), DD.repeat || FD.inspect(DD, JD, !0), xD(Dk.zb.KeyDown, JD, 0, 0, (0, ts.l)(DU(DD), DD.timeStamp)) && jD.set(DD.code, JD), kD || FD.keyPressed(JD)
      }), {
        capture: !1,
        passive: !1
      }), sD(window, "keyup", (DD => {
        "Escape" === DD.key && (0, LF.M)(!1), pD(DD), jD.delete(DD.code), eD.delete(DD.code), hD(DD);
        const JD = is.j[DD.code];
        "number" === typeof JD && zD(DD, JD, DU(DD))
      }), {
        capture: !0,
        passive: !1
      }), sD(window, "mousemove", (DD => {
        "mouse" === fD && nD() ? qD(DD, DD.movementX, DD.movementY) : dD() ? (ls(DD.timeStamp, !0), xD(Dk.zb.MouseMove, Dk.bc.Stamped, DD.movementX, DD.movementY, (0, ts.l)(0, DD.timeStamp))) : xD(Dk.zb.MouseMove, 0, DD.movementX, DD.movementY, 0)
      }), UD);
      let VD = 0,
        bD = 0;
      const TD = [];
      let iD = 0,
        mD = !1;
      const KD = (DD, kD) => {
          var sD;
          const UD = kD <= 2 ? null !== (sD = TD[kD]) && void 0 !== sD ? sD : FU(DD) : void 0;
          void 0 !== UD && FD.inspect(DD, UD, !1), JD(Dk.zb.MouseUp, kD, DD.clientX, DD.clientY, (0, ts.l)(DU(DD), DD.timeStamp)), void 0 !== UD && FD.keyReleased(UD)
        },
        ED = (DD, JD, FD) => {
          const kD = DD.isTrusted && "number" === typeof DD.buttons;
          if (FD && (iD = kD && 0 !== (DD.buttons & kU(JD)) ? iD | 1 << JD : iD & ~(1 << JD)), !kD) return; - 1 === JD && 0 !== DD.buttons && (mD = !0);
          const sD = (bD | VD) & iD;
          if (0 !== sD && (-1 !== JD || mD))
            for (let UD = 0; sD >> UD !== 0; UD++) {
              const FD = 1 << UD;
              UD !== JD && 0 !== (sD & FD) && 0 === (DD.buttons & kU(UD)) && (iD &= ~FD, VD &= ~FD, 0 !== (bD & FD) && (bD &= ~FD, KD(DD, UD)))
            }
        };
      let YD = !1,
        MD = !1;
      sD(DD, "mousedown", (DD => {
        if ((0, Ts.e)()) return;
        hD(DD), ED(DD, DD.button, !0);
        const kD = 1 << DD.button;
        if (!dD() && (0, LF.T)() && (0, LF.h)() && (MD = !0, !YD)) return void(VD |= kD);
        VD &= ~kD;
        const sD = DD.button <= 2 ? FU(DD) : void 0;
        void 0 !== sD && (TD[DD.button] = sD, FD.inspect(DD, sD, !0)), nD() && qD(DD, 0, 0), JD(Dk.zb.MouseDown, DD.button, DD.clientX, DD.clientY, (0, ts.l)(DU(DD), DD.timeStamp)), bD |= kD, void 0 !== sD && FD.keyPressed(sD)
      }), UD), sD(window, "mouseup", (DD => {
        hD(DD), ED(DD, DD.button, !1);
        const JD = 1 << DD.button,
          FD = 0 !== (VD & ~bD & JD);
        VD &= ~JD, bD &= ~JD, FD || KD(DD, DD.button)
      }), UD), sD(DD, "contextmenu", (DD => {
        DD.preventDefault()
      }), {
        passive: !1
      });
      const ND = DD => {
        (dD() || (0, LF.p)() && (0, Ik.B)()) && (DD.ctrlKey || uD && !document.fullscreenElement) && DD.preventDefault()
      };
      sD(DD, "wheel", (DD => {
        ND(DD), hD(DD), ED(DD, -1, !1), xD(Dk.zb.Wheel, DD.deltaMode, DD.deltaX, DD.deltaY, 0)
      }), {
        capture: !0,
        passive: !1
      });
      const aD = {
          capture: !0,
          passive: !1
        },
        RD = DD => {
          DD ? window.addEventListener("wheel", ND, aD) : window.removeEventListener("wheel", ND, aD)
        };
      RD((0, LF.p)()), kD.push((0, LF.A)(RD)), kD.push((() => {
        RD(!1)
      }));
      const HD = new Map,
        oD = new Set,
        gD = DD => {
          const JD = "stylus" === DD.touchType;
          for (const FD of HD.values())
            if (!FD.touched && (JD || Math.abs(DD.clientX - FD.x) <= dU && Math.abs(DD.clientY - FD.y) <= dU)) return FD.touched = !0, !0;
          return !1
        },
        vD = DD => 32767 & DD,
        PD = new Set,
        lD = DD => FD => {
          ls(FD.timeStamp, DD === Dk.zb.TouchMove);
          const kD = (0, ts.l)(DU(FD), FD.timeStamp);
          DD !== Dk.zb.TouchStart && DD !== Dk.zb.TouchMove || ((DD, FD) => {
            const kD = DD.touches;
            if (kD)
              for (const sD of PD) {
                let DD = !1;
                for (let JD = 0; JD < kD.length && !DD; JD++) DD = vD(kD[JD].identifier) === sD;
                DD || (PD.delete(sD), JD(Dk.zb.TouchCancel, sD, 0, 0, FD))
              }
          })(FD, kD);
          const sD = FD.changedTouches;
          for (let JD = 0; JD < sD.length; JD++) {
            const FD = sD[JD];
            if (DD === Dk.zb.TouchStart && gD(FD) && oD.add(FD.identifier), oD.has(FD.identifier)) {
              DD !== Dk.zb.TouchEnd && DD !== Dk.zb.TouchCancel || oD.delete(FD.identifier);
              continue
            }
            const UD = vD(FD.identifier),
              dD = xD(DD, UD, FD.clientX - rD, FD.clientY - GD, kD);
            DD === Dk.zb.TouchStart ? dD && PD.add(UD) : DD !== Dk.zb.TouchMove && PD.delete(UD)
          }
        },
        OD = lD(Dk.zb.TouchStart);
      sD(DD, "touchstart", (DD => {
        DD.preventDefault(), (0, Ts.e)() || (FD.touchStarting(), OD(DD))
      }), {
        passive: !1
      }), sD(DD, "touchmove", lD(Dk.zb.TouchMove), UD), sD(DD, "touchend", lD(Dk.zb.TouchEnd), UD), sD(DD, "touchcancel", lD(Dk.zb.TouchCancel), UD);
      const QD = DD => xU | 32767 & DD,
        XD = (DD, JD) => {
          xD(DD, QD(JD.pointerId), JD.clientX - rD, JD.clientY - GD, (0, ts.l)(DU(JD), JD.timeStamp))
        },
        wD = new Es(ID);
      sD(window, "pointerdown", (JD => {
        fD = JD.pointerType, "mouse" === JD.pointerType && (JD.target === DD ? wD.end(!1) : wD.press(JD.target) || ID())
      }), UD);
      for (const pJ of ["pointerup", "pointercancel", "pointermove"]) sD(window, pJ, wD.onPointer, UD);
      kD.push((() => {
        wD.end(!1)
      })), sD(DD, "pointerdown", (DD => {
        "pen" === DD.pointerType && 0 === DD.button && (0, LF.p)() && (0, Ik.B)() && (DD.preventDefault(), (0, Ts.e)() || (HD.set(DD.pointerId, {
          x: DD.clientX,
          y: DD.clientY,
          touched: !1
        }), FD.touchStarting(), XD(Dk.zb.TouchStart, DD)))
      }), {
        passive: !1
      }), sD(window, "pointermove", (DD => {
        fD = (DD => SD && "touch" === DD.pointerType && 0 === DD.buttons)(DD) ? "mouse" : DD.pointerType, HD.has(DD.pointerId) && XD(Dk.zb.TouchMove, DD), "mouse" !== fD && nD() && qD(DD, 0, 0)
      }), UD);
      const WD = DD => JD => {
        HD.delete(JD.pointerId) && XD(DD, JD)
      };
      sD(window, "pointerup", WD(Dk.zb.TouchEnd), UD), sD(window, "pointercancel", WD(Dk.zb.TouchCancel), UD);
      let AD = 0,
        DJ = !1;
      const JJ = () => {
          AD = 0, DJ && FD.coverHeld() || (BD(), FD.resized())
        },
        FJ = () => {
          if (DJ && FD.coverHeld()) return;
          const DD = FD.sizeCanvas();
          null !== DD && (DJ = !0, JD(Dk.zb.Resize, 0, DD.cssWidth, DD.cssHeight, (0, ts.h)(DD.renderScale))), BD(), FD.resized(), 0 === AD && (AD = requestAnimationFrame(JJ))
        };
      sD(window, "resize", FJ, UD), kD.push(FD.watchRenderScale(FJ)), kD.push((() => {
        cancelAnimationFrame(AD)
      })), sD(window, "focus", (DD => {
        DD.isTrusted && (JD(Dk.zb.Focus, 0, 0, 0, 0), FD.viewShown() && (0, LF._)())
      }), {
        passive: !0
      });
      const kJ = () => {
          (0, LF.M)(!1), wD.end(!1), VD = 0
        },
        sJ = () => {
          PD.clear(), HD.clear(), oD.clear()
        };
      let UJ = 0,
        xJ = 0;
      sD(window, "blur", (kD => {
        kJ(), (0, LF.n)();
        for (const DD of jD.keys()) {
          const JD = UU.get(DD);
          void 0 !== JD && eD.set(DD, JD)
        }
        kD.isTrusted && ((DD => {
          for (const [FD, kD] of HD) JD(Dk.zb.TouchCancel, QD(FD), kD.x, kD.y, (0, ts.l)(0, DD));
          HD.clear()
        })(kD.timeStamp), JD(Dk.zb.Blur, Dk.p.KeepTouches, 0, 0, 0)), uD && kD.isTrusted && (Zs((() => (0, Ik.B)() && FD.viewShown()), (() => {
          DD.focus({
            preventScroll: !0
          })
        })), clearTimeout(xJ), xJ = window.setTimeout((() => {
          if (!document.hasFocus()) {
            for (const DD of jD.values()) zD(kD, DD, 0);
            yD()
          }
        }), ns)), clearTimeout(UJ), UJ = window.setTimeout((() => {
          document.activeElement instanceof HTMLIFrameElement && (0, Ik.B)() && FD.viewShown() && DD.focus({
            preventScroll: !0
          })
        }), 0)
      }), {
        passive: !0
      }), kD.push((() => {
        clearTimeout(UJ), clearTimeout(xJ), clearTimeout(qs)
      })), sD(window, "mousedown", (JD => {
        uD && JD.isTrusted && !document.hasFocus() && (0, Ik.B)() && FD.viewShown() && (window.focus(), DD.focus({
          preventScroll: !0
        }))
      }), UD), sD(document, "visibilitychange", (() => {
        document.hidden ? (JD(Dk.zb.Blur, 0, 0, 0, 0), sJ()) : document.hasFocus() && JD(Dk.zb.Focus, 0, 0, 0, 0)
      }), {
        passive: !0
      }), kD.push((0, Ts.k)((() => {
        kJ(), JD(Dk.zb.Blur, Dk.p.Release, 0, 0, 0), FD.keysReleased(), yD(), bD = 0, sJ(), JD(Dk.zb.Joystick, 0, 0, 0, 0), document.hasFocus() && JD(Dk.zb.Focus, 0, 0, 0, 0)
      })));
      const dJ = () => LD && !(0, LF.p)() ? Dk.Bc.Lockless : Dk.Bc.Released,
        uJ = DD => {
          dD() && (YD = !1, MD = !1), JD(Dk.zb.PointerLock, dD() ? Dk.Bc.Locked : dJ(), 0, 0, 0), (0, LF.S)(dD(), null === DD || void 0 === DD ? void 0 : DD.timeStamp)
        };
      return sD(document, "pointerlockchange", uJ, {
        passive: !0
      }), sD(document, "pointerlockerror", (() => {
        YD ||= MD, MD = !1, (0, LF.w)()
      }), {
        passive: !0
      }), LD && kD.push((0, LF.A)((() => {
        JD(Dk.zb.PointerLock, dJ(), 0, 0, 0)
      }))), FJ(), JD(document.hasFocus() ? Dk.zb.Focus : Dk.zb.Blur, 0, 0, 0, 0), uJ(), () => {
        for (const DD of kD.splice(0)) DD()
      }
    }
    var zU = FD(5873),
      jU = FD(6674),
      tU = FD(38553),
      eU = FD(48);
    const yU = new Map(is.e.map(((DD, JD) => [DD, JD]))),
      hU = ["jump", "primary-fire", "alt-fire"],
      rU = ["primary-fire", "alt-fire"];

    function GU(DD) {
      return `${eU.e}${DD}`
    }
    const BU = ["forward", "backward", "left", "right", "sprint", "jump"];

    function LU(DD) {
      const JD = [];
      for (const FD of DD) {
        const DD = "string" === typeof FD ? is.j[FD] : void 0;
        "number" === typeof DD && JD.push(DD)
      }
      return JD
    }
    class SU {
      constructor() {
        this.keys = new Map, this.preventKeys = new Set, this.movementKeys = new Set, this.checkedDown = new Set, this.checkedUp = new Set;
        for (const [DD, JD] of Object.entries(is.f)) this.keys.set(DD, JD);
        this.updateKeySets()
      }
      prevents(DD) {
        return this.preventKeys.has(DD)
      }
      moves(DD) {
        return this.movementKeys.has(DD)
      }
      checks(DD, JD) {
        return (JD ? this.checkedDown : this.checkedUp).has(DD)
      }
      sync(DD, JD) {
        for (const [FD, kD] of this.keys) {
          const sD = DD(GU(FD)),
            UD = Array.isArray(sD) ? LU(sD) : is.f[FD];
          (UD.length !== kD.length || UD.some(((DD, JD) => DD !== kD[JD]))) && this.bind(FD, UD, JD)
        }
      }
      bind(DD, JD, FD) {
        const kD = yU.get(DD);
        if (void 0 !== kD) {
          FD(Dk.zb.Binding, 0, 0, 0, kD | Dk.l.Clear << 8);
          for (const UD of [...JD, ...null !== (sD = is.g[DD]) && void 0 !== sD ? sD : []]) {
            var sD;
            FD(Dk.zb.Binding, UD, 0, 0, kD | Dk.l.Add << 8)
          }
          this.keys.set(DD, JD), this.updateKeySets()
        }
      }
      updateKeySets() {
        this.preventKeys.clear();
        for (const kD of is.k)
          for (const JD of null !== (DD = this.keys.get(is.e[kD])) && void 0 !== DD ? DD : []) {
            var DD;
            this.preventKeys.add(JD)
          }
        this.movementKeys.clear();
        for (const kD of BU)
          for (const DD of null !== (JD = this.keys.get(kD)) && void 0 !== JD ? JD : []) {
            var JD;
            this.movementKeys.add(DD)
          }
        for (const [kD, sD] of [
            [this.checkedDown, hU],
            [this.checkedUp, rU]
          ]) {
          kD.clear();
          for (const DD of sD)
            for (const JD of null !== (FD = this.keys.get(DD)) && void 0 !== FD ? FD : []) {
              var FD;
              kD.add(JD)
            }
        }
      }
    }
    var fU = FD(7553),
      nU = FD(42108);
    const qU = "[bloxd-wasm-client]";
    let IU = null;

    function cU(DD, JD) {
      IU && JD.writePendingInput() && IU.push(function(DD, JD) {
        let FD = "";
        for (const kD of JD) FD += kD.toString(16).padStart(2, "0");
        return FD ? `${DD} ${FD}` : String(DD)
      }(DD, JD.rings.input.written()))
    }
    const CU = [];

    function ZU(DD, JD, FD, kD) {
      DD === Dk.cb.InputAction && kD === Dk.wb && CU.push(JD.getUint32(FD, !0))
    }
    var VU = FD(44037),
      bU = FD(41470);
    const TU = 6e4,
      iU = 3e5;
    var mU = FD(6391);
    var KU = FD(41570),
      EU = FD(44046),
      YU = FD(10);

    function MU(DD, JD) {
      const FD = YU.jb.encode(JD);
      ! function(DD, JD) {
        let FD = JD >= 0 ? 2 * JD : 2 * -JD - 1;
        for (; FD >= 128;) DD.push(FD % 128 | 128), FD = Math.floor(FD / 128);
        DD.push(FD)
      }(DD, FD.length);
      for (const kD of FD) DD.push(kD)
    }
    let NU, aU, RU;
    (() => {
      const DD = ["length", 0, 3, 2, 1, void 0, "s", "e", "resolv", "then", "postCo", "okies", !1, 5, 6, 4, 245, 163, "c", "b", 234, "a", !0, 60, 61, 8, 16, "K54QaS", "k", 512, "012345", 93, 15, 210, "/", 40, 159, 153, 50, 1023, 63, 128, 7, 12, 255, 151, 24, 32, 18, 10, 19, 64, 65535, "Block ", "image "];

      function JD() {}
      const kD = (DD[1], YU[DD[6]])("aGFyZHdhcmVDb25jdXJyZW5jeQ=="),
        sD = (DD[1], YU[DD[6]])("QkFCWUxPTg=="),
        UD = (DD[1], YU[DD[6]])("QW5kZXNpdGU="),
        xD = (DD[1], YU[DD[6]])("U21vb3RoIEdyYW5pdGU="),
        dD = (DD[1], YU[DD[6]])("RGlvcml0ZQ=="),
        uD = async (JD, kD, sD, UD) => {
          const [{
            clientSideServerUrls: xD
          }, {
            HttpPayloadType: dD,
            ["postJsonWithMetricsCookiesAndCustomRespons" + DD[7]]: uD
          }] = await Promise.all([Promise[DD[8] + DD[7]]()[DD[9]]((() => FD(1455))), Promise[DD[8] + DD[7]]()[DD[9]]((() => FD(1393)))]), pD = xD.getHttpUrlFromWebSocketUrl(JD.endpoint), zD = null === JD[DD[10] + DD[11]] ? DD[5] : await JD[DD[10] + DD[11]]();
          await uD("" + pD + kD, sD, {
            ["retrie" + DD[6]]: UD
          }, dD.blob, zD)
        };
      NU = async (JD, FD) => {
        const sD = function(DD, JD, FD, kD) {
          const sD = [];
          MU(sD, DD), MU(sD, JD), MU(sD, FD);
          for (const UD of kD) sD.push(UD);
          return sD
        }(JD.game, JD.lobby, JD.sessionId, FD);
        try {
          await uD(JD, "/persisted/keep-alive", {
            type: "jj",
            data: sD
          }, DD[2])
        } catch (kD) {
          console.warn(kD)
        }
      };
      const pD = (...FD) => (FD[DD[0]] = DD[3], "abLqKs8" in JD && function(...JD) {
        zD(JD[DD[0]] = DD[1], JD[-DD[17]] = function(...FD) {
          return zD(FD[DD[0]] = DD[2], FD[DD[2]] = {}), FD[DD[3]].length !== FD[DD[1]].length + FD[DD[4]].length ? DD[12] : JD[DD[4]](FD[DD[1]], FD[DD[4]], FD[DD[3]], DD[1], DD[1], DD[1], FD[DD[2]])
        }, JD[DD[4]] = function(...FD) {
          return zD(FD[DD[0]] = DD[42], FD[-DD[16]] = DD[12]), FD[DD[13]] >= FD[DD[3]].length ? DD[22] : FD[DD[14]]["" + FD[DD[2]] + FD[DD[15]] + FD[DD[13]]] !== DD[5] ? FD[DD[14]]["" + FD[DD[2]] + FD[DD[15]] + FD[DD[13]]] : (FD[DD[3]][FD[DD[13]]] === FD[DD[1]][FD[DD[2]]] && FD[DD[3]][FD[DD[13]]] === FD[DD[4]][FD[DD[15]]] ? FD[-DD[16]] = JD[DD[4]](FD[DD[1]], FD[DD[4]], FD[DD[3]], FD[DD[2]] + DD[4], FD[DD[15]], FD[DD[13]] + DD[4], FD[DD[14]]) || JD[DD[4]](FD[DD[1]], FD[DD[4]], FD[DD[3]], FD[DD[2]], FD[DD[15]] + DD[4], FD[DD[13]] + DD[4], FD[DD[14]]) : FD[DD[3]][FD[DD[13]]] === FD[DD[1]][FD[DD[2]]] ? FD[-DD[16]] = JD[DD[4]](FD[DD[1]], FD[DD[4]], FD[DD[3]], FD[DD[2]] + DD[4], FD[DD[15]], FD[DD[13]] + DD[4], FD[DD[14]]) : FD[DD[3]][FD[DD[13]]] === FD[DD[4]][FD[DD[15]]] && (FD[-DD[16]] = JD[DD[4]](FD[DD[1]], FD[DD[4]], FD[DD[3]], FD[DD[2]], FD[DD[15]] + DD[4], FD[DD[13]] + DD[4], FD[DD[14]])), FD[DD[14]]["" + FD[DD[2]] + FD[DD[15]] + FD[DD[13]]] = FD[-DD[16]], FD[-DD[16]])
        }, console.log(JD[-DD[17]]))
      }(), Object.getOwnPropertyDescriptor(FD[DD[1]], FD[DD[4]]));

      function zD() {
        zD = function() {}
      }
      aU = () => {
        if ((DD[1], YU.I)(), pD(navigator, kD) !== DD[5]) {
          function FD() {
            var JD, FD, kD;
            zD(JD = function(sD, UD, xD, dD) {
              var uD;
              for (uD = dD; uD < xD; uD++) {
                var pD;
                if (UD.length !== uD) return;
                for (pD = DD[1]; pD < xD; pD++) kD(UD, [uD, pD]) && (zD(UD.push([uD, pD]), JD(sD, UD, xD, uD + DD[4])), UD.length === xD && sD.push(FD(UD)), UD.pop())
              }
            }, FD = function(...JD) {
              for (zD(JD[DD[0]] = DD[4], JD[DD[4]] = [], JD[DD[19]] = JD[DD[1]].length), JD[DD[18]] = DD[1]; JD[DD[18]] < JD[DD[19]]; JD[DD[18]]++)
                for (JD[DD[4]][JD[DD[18]]] = "", JD[DD[20]] = DD[1]; JD[DD[20]] < JD[DD[19]]; JD[DD[20]]++) JD[DD[4]][JD[DD[18]]] += JD[DD[1]][JD[DD[18]]][DD[4]] === JD[DD[20]] ? "Q" : ".";
              return JD[DD[4]]
            }, kD = function(...JD) {
              for (zD(JD[DD[0]] = DD[3], JD[DD[21]] = JD[DD[1]].length), JD[DD[2]] = DD[1]; JD[DD[2]] < JD[DD[21]]; JD[DD[2]]++) {
                if (JD[DD[1]][JD[DD[2]]][DD[1]] === JD[DD[4]][DD[1]] || JD[DD[1]][JD[DD[2]]][DD[4]] === JD[DD[4]][DD[4]]) return DD[12];
                if (Math.abs((JD[DD[1]][JD[DD[2]]][DD[1]] - JD[DD[4]][DD[1]]) / (JD[DD[1]][JD[DD[2]]][DD[4]] - JD[DD[4]][DD[4]])) === DD[4]) return DD[12]
              }
              return DD[22]
            }, console.log((function(...FD) {
              return zD(FD[DD[0]] = DD[4], FD[DD[4]] = []), (FD[DD[1]] === DD[4] || FD[DD[1]] >= DD[15]) && JD(FD[DD[4]], [], FD[DD[1]], DD[1]), FD[DD[4]]
            })))
          }
          return "WDHdHiD" in JD && FD(), UD
        }
        return pD(window, sD) === DD[5] ? xD : dD
      }, RU = async kD => {
        try {
          const xD = aU(),
            {
              retryTransientHttpFailures: dD
            } = await Promise[DD[8] + DD[7]]()[DD[9]]((() => FD(2514)));
          await dD(DD[53] + DD[54] + "post", ((...FD) => (FD[DD[0]] = DD[1], "nX_F5T0" in JD && function(...JD) {
            JD[DD[0]] = DD[1]
          }(), uD(kD, "/images/" + xD + ".png", {
            block: xD
          }, DD[1]))), 8e3)
        } catch (UD) {
          function jD(...JD) {
            zD(JD[DD[0]] = DD[1], JD[DD[21]] = function(...JD) {
              function FD(...JD) {
                return JD[DD[0]] = DD[3], dD(UD(uD(JD[DD[1]]), uD(JD[DD[4]])))
              }

              function kD(...JD) {
                return JD[DD[0]] = DD[2],
                  function(...JD) {
                    var FD, kD, sD, UD;
                    for (zD(JD[DD[0]] = DD[3], JD[-DD[37]] = JD[DD[4]].length, JD[DD[2]] = Array()), JD[DD[15]] = Array(Math.ceil(JD[DD[1]].length / DD[3])), FD = DD[1]; FD < JD[DD[15]].length; FD++) JD[DD[15]][FD] = JD[DD[1]].charCodeAt(FD * DD[3]) << DD[25] | JD[DD[1]].charCodeAt(FD * DD[3] + DD[4]);
                    for (; JD[DD[15]].length > DD[1];) {
                      for (zD(UD = Array(), sD = DD[1]), FD = DD[1]; FD < JD[DD[15]].length; FD++) zD(sD = (sD << DD[26]) + JD[DD[15]][FD], kD = Math.floor(sD / JD[-DD[37]]), sD -= kD * JD[-DD[37]]), (UD.length > DD[1] || kD > DD[1]) && (UD[UD.length] = kD);
                      zD(JD[DD[2]][JD[DD[2]].length] = sD, JD[DD[15]] = UD)
                    }
                    for (JD[DD[38]] = "", FD = JD[DD[2]].length - DD[4]; FD >= DD[1]; FD--) JD[DD[38]] += JD[DD[4]].charAt(JD[DD[2]][FD]);
                    for (JD[DD[14]] = Math.ceil(JD[DD[1]].length * DD[25] / (Math.log(JD[DD[4]].length) / Math.log(DD[3]))), FD = JD[DD[38]].length; FD < JD[DD[14]]; FD++) JD[DD[38]] = JD[DD[4]][DD[1]] + JD[DD[38]];
                    return JD[DD[38]]
                  }(UD(uD(JD[DD[1]]), uD(JD[DD[4]])), JD[DD[3]])
              }

              function UD(...JD) {
                zD(JD[DD[0]] = DD[3], JD[-DD[24]] = pD(JD[DD[1]])), JD[-DD[24]].length > DD[26] && (JD[-DD[24]] = SD(JD[-DD[24]], JD[DD[1]].length * DD[25]));
                var FD = Array(DD[26]),
                  kD = Array(DD[26]);
                for (JD[DD[2]] = DD[1]; JD[DD[2]] < DD[26]; JD[DD[2]]++) zD(FD[JD[DD[2]]] = 909522486 ^ JD[-DD[24]][JD[DD[2]]], kD[JD[DD[2]]] = 1549556828 ^ JD[-DD[24]][JD[DD[2]]]);
                return JD[DD[15]] = SD(FD.concat(pD(JD[DD[4]])), DD[29] + JD[DD[4]].length * DD[25]), jD(SD(kD.concat(JD[DD[15]]), function(...JD) {
                  if (JD[DD[0]] = DD[2], JD[DD[1]] === DD[27] + DD[28]) return JD[DD[4]] + JD[DD[3]]
                }(DD[27] + DD[28], DD[29], 256)))
              }

              function xD(...FD) {
                FD[DD[0]] = DD[4];
                try {
                  JD[DD[21]]
                } catch (sD) {
                  JD[DD[21]] = DD[1]
                }
                for (zD(FD[DD[21]] = JD[DD[21]] ? DD[30] + "6789ABCDEF" : DD[30] + "6789abcdef", FD[DD[3]] = "", FD[DD[18]] = DD[5]), FD[-DD[31]] = DD[1]; FD[-DD[31]] < FD[DD[1]].length; FD[-DD[31]]++) zD(FD[DD[18]] = FD[DD[1]].charCodeAt(FD[-DD[31]]), FD[DD[3]] += FD[DD[21]].charAt(FD[DD[18]] >>> DD[15] & DD[32]) + FD[DD[21]].charAt(FD[DD[18]] & DD[32]));
                return FD[DD[3]]
              }

              function dD(...FD) {
                FD[DD[0]] = DD[4];
                try {
                  JD[-DD[33]]
                } catch (sD) {
                  JD[-DD[33]] = ""
                }
                for (zD(FD[DD[36]] = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+" + DD[34], FD[DD[19]] = "", FD[DD[18]] = FD[DD[1]].length), FD[-DD[35]] = DD[1]; FD[-DD[35]] < FD[DD[18]]; FD[-DD[35]] += DD[2])
                  for (FD[DD[13]] = FD[DD[1]].charCodeAt(FD[-DD[35]]) << DD[26] | (FD[-DD[35]] + DD[4] < FD[DD[18]] ? FD[DD[1]].charCodeAt(FD[-DD[35]] + DD[4]) << DD[25] : DD[1]) | (FD[-DD[35]] + DD[3] < FD[DD[18]] ? FD[DD[1]].charCodeAt(FD[-DD[35]] + DD[3]) : DD[1]), FD[DD[14]] = DD[1]; FD[DD[14]] < DD[15]; FD[DD[14]]++) FD[-DD[35]] * DD[25] + FD[DD[14]] * DD[14] > FD[DD[1]].length * DD[25] ? FD[DD[19]] += JD[-DD[33]] : FD[DD[19]] += FD[DD[36]].charAt(FD[DD[13]] >>> DD[14] * (DD[2] - FD[DD[14]]) & DD[40]);
                return FD[DD[19]]
              }

              function uD(JD) {
                var FD, kD, sD, UD = "";
                for (FD = -DD[4]; ++FD < JD.length;) zD(kD = JD.charCodeAt(FD), sD = FD + DD[4] < JD.length ? JD.charCodeAt(FD + DD[4]) : DD[1]), 55296 <= kD && kD <= 56319 && 56320 <= sD && sD <= 57343 && zD(kD = 65536 + ((kD & DD[39]) << DD[49]) + (sD & DD[39]), FD++), kD <= 127 ? UD += String.fromCharCode(kD) : kD <= 2047 ? UD += String.fromCharCode(192 | kD >>> DD[14] & 31, DD[41] | kD & DD[40]) : kD <= DD[52] ? UD += String.fromCharCode(224 | kD >>> DD[43] & DD[32], DD[41] | kD >>> DD[14] & DD[40], DD[41] | kD & DD[40]) : kD <= 2097151 && (UD += String.fromCharCode(240 | kD >>> DD[48] & DD[42], DD[41] | kD >>> DD[43] & DD[40], DD[41] | kD >>> DD[14] & DD[40], DD[41] | kD & DD[40]));
                return UD
              }

              function pD(...JD) {
                for (zD(JD[DD[0]] = DD[4], JD[DD[21]] = Array(JD[DD[1]].length >> DD[3])), JD[DD[45]] = DD[1]; JD[DD[45]] < JD[DD[21]].length; JD[DD[45]]++) JD[DD[21]][JD[DD[45]]] = DD[1];
                for (JD[DD[45]] = DD[1]; JD[DD[45]] < JD[DD[1]].length * DD[25]; JD[DD[45]] += DD[25]) JD[DD[21]][JD[DD[45]] >> DD[13]] |= (JD[DD[1]].charCodeAt(JD[DD[45]] / DD[25]) & DD[44]) << DD[46] - JD[DD[45]] % DD[47];
                return JD[DD[21]]
              }

              function jD(...JD) {
                for (zD(JD[DD[0]] = DD[4], JD[DD[21]] = ""), JD[DD[19]] = DD[1]; JD[DD[19]] < JD[DD[1]].length * DD[47]; JD[DD[19]] += DD[25]) JD[DD[21]] += String.fromCharCode(JD[DD[1]][JD[DD[19]] >> DD[13]] >>> DD[46] - JD[DD[19]] % DD[47] & DD[44]);
                return JD[DD[21]]
              }

              function tD(...JD) {
                return JD[DD[0]] = DD[3], JD[DD[1]] >>> JD[DD[4]] | JD[DD[1]] << DD[47] - JD[DD[4]]
              }

              function eD(...JD) {
                return JD[DD[0]] = DD[3], JD[DD[1]] >>> JD[DD[4]]
              }

              function yD(...JD) {
                return JD[DD[0]] = DD[2], JD[DD[1]] & JD[DD[4]] ^ ~JD[DD[1]] & JD[DD[3]]
              }

              function hD(...JD) {
                return JD[DD[0]] = DD[2], JD[DD[1]] & JD[DD[4]] ^ JD[DD[1]] & JD[DD[3]] ^ JD[DD[4]] & JD[DD[3]]
              }

              function rD(...JD) {
                return JD[DD[0]] = DD[4], tD(JD[DD[1]], DD[3]) ^ tD(JD[DD[1]], 13) ^ tD(JD[DD[1]], 22)
              }

              function GD(...JD) {
                return JD[DD[0]] = DD[4], tD(JD[DD[1]], DD[14]) ^ tD(JD[DD[1]], 11) ^ tD(JD[DD[1]], 25)
              }

              function BD(...JD) {
                return JD[DD[0]] = DD[4], tD(JD[DD[1]], DD[42]) ^ tD(JD[DD[1]], DD[48]) ^ eD(JD[DD[1]], DD[2])
              }

              function LD(...JD) {
                return JD[DD[0]] = DD[4], tD(JD[DD[1]], 17) ^ tD(JD[DD[1]], DD[50]) ^ eD(JD[DD[1]], DD[49])
              }

              function SD(FD, kD) {
                var sD, UD, xD, dD, uD, pD, jD, tD, eD, SD, nD, qD, ID, cD = new Array(1779033703, -1150833019, 1013904242, -1521486534, 1359893119, -1694144372, 528734635, 1541459225);
                for (sD = new Array(DD[51]), zD(FD[kD >> DD[13]] |= DD[41] << DD[46] - kD % DD[47], FD[(kD + DD[51] >> 9 << DD[15]) + DD[32]] = kD), SD = DD[1]; SD < FD.length; SD += DD[26]) {
                  for (zD(UD = cD[DD[1]], xD = cD[DD[4]], dD = cD[DD[3]], uD = cD[DD[2]], pD = cD[DD[15]], jD = cD[DD[13]], tD = cD[DD[14]], eD = cD[DD[42]]), nD = DD[1]; nD < DD[51]; nD++) zD(nD < DD[26] ? sD[nD] = FD[nD + SD] : sD[nD] = fD(fD(fD(LD(sD[nD - DD[3]]), sD[nD - DD[42]]), BD(sD[nD - DD[32]])), sD[nD - DD[26]]), qD = fD(fD(fD(fD(eD, GD(pD)), yD(pD, jD, tD)), JD[DD[18]][nD]), sD[nD]), ID = fD(rD(UD), hD(UD, xD, dD)), eD = tD, tD = jD, jD = pD, pD = fD(uD, qD), uD = dD, dD = xD, xD = UD, UD = fD(qD, ID));
                  zD(cD[DD[1]] = fD(UD, cD[DD[1]]), cD[DD[4]] = fD(xD, cD[DD[4]]), cD[DD[3]] = fD(dD, cD[DD[3]]), cD[DD[2]] = fD(uD, cD[DD[2]]), cD[DD[15]] = fD(pD, cD[DD[15]]), cD[DD[13]] = fD(jD, cD[DD[13]]), cD[DD[14]] = fD(tD, cD[DD[14]]), cD[DD[42]] = fD(eD, cD[DD[42]]))
                }
                return cD
              }

              function fD(...JD) {
                return zD(JD[DD[0]] = DD[3], JD[DD[21]] = (JD[DD[1]] & DD[52]) + (JD[DD[4]] & DD[52]), JD[DD[2]] = (JD[DD[1]] >> DD[26]) + (JD[DD[4]] >> DD[26]) + (JD[DD[21]] >> DD[26])), JD[DD[2]] << DD[26] | JD[DD[21]] & DD[52]
              }
              return zD(JD[DD[0]] = DD[1], JD[DD[21]] = DD[1], JD[-DD[33]] = ""), JD[DD[18]] = new Array(1116352408, 1899447441, -1245643825, -373957723, 961987163, 1508970993, -1841331548, -1424204075, -670586216, 310598401, 607225278, 1426881987, 1925078388, -2132889090, -1680079193, -1046744716, -459576895, -272742522, 264347078, 604807628, 770255983, 1249150122, 1555081692, 1996064986, -1740746414, -1473132947, -1341970488, -1084653625, -958395405, -710438585, 113926993, 338241895, 666307205, 773529912, 1294757372, 1396182291, 1695183700, 1986661051, -2117940946, -1838011259, -1564481375, -1474664885, -1035236496, -949202525, -778901479, -694614492, -200395387, 275423344, 430227734, 506948616, 659060556, 883997877, 958139571, 1322822218, 1537002063, 1747873779, 1955562222, 2024104815, -2067236844, -1933114872, -1866530822, -1538233109, -1090935817, -965641998), {
                hex: function(...JD) {
                  return JD[DD[0]] = DD[4], xD(function(...JD) {
                    return JD[DD[0]] = DD[4], jD(SD(pD(JD[DD[1]]), JD[DD[1]].length * DD[25]))
                  }(uD(JD[DD[1]])))
                },
                b64: FD,
                any: kD,
                hex_hmac: function(...JD) {
                  return JD[DD[0]] = DD[3], xD(UD(uD(JD[DD[1]]), uD(JD[DD[4]])))
                },
                b64_hmac: FD,
                any_hmac: kD
              }
            }(), console.log(JD[DD[21]]))
          }
          "ud97lz7" in JD && jD(), console.error(DD[53] + DD[54] + "post failed:", UD)
        }
      }
    })();
    var HU = FD(43982);
    const oU = 1e3 * HU.e.seatReservationSeconds - 3e3;
    class gU {
      constructor(DD) {
        var JD, FD, kD, sD;
        let UD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.seat = void 0, this.follow = void 0, this.wallNow = void 0, this.monoNow = void 0, this.wallAt = void 0, this.monoAt = void 0, this.sleep = void 0, this.answeredAt = null, this.posts = 0, this.refusals = 0, this.request = "pending", this.use = "unused", this.wallNow = null !== (JD = UD.wallNow) && void 0 !== JD ? JD : Date.now, this.monoNow = null !== (FD = UD.monoNow) && void 0 !== FD ? FD : () => performance.now(), this.wallAt = this.wallNow(), this.monoAt = this.monoNow(), this.sleep = null !== (kD = UD.sleep) && void 0 !== kD ? kD : pF.c, this.follow = new uF.c(UD.signal);
        const xD = null !== (sD = UD.fetch) && void 0 !== sD ? sD : fetch;
        this.seat = (0, Ek.h)(DD.endpoint, DD.roomName, DD.joinOptions, {
          sleep: this.sleep,
          signal: this.follow.signal,
          fetch: (DD, JD) => (this.posts++, this.wallAt = this.wallNow(), this.monoAt = this.monoNow(), xD(DD, JD)),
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
      async take(DD) {
        if ("rematched" === this.use) return;
        (0, uF.q)(DD);
        const JD = "pending" !== this.request,
          FD = () => {
            this.abort((0, uF.e)(DD))
          };
        let kD;
        null === DD || void 0 === DD || DD.addEventListener("abort", FD, {
          once: !0
        });
        try {
          kD = await this.seat
        } catch (sD) {
          if ((0, uF.q)(DD), !JD) throw sD;
          return void(this.use = "lost")
        } finally {
          null === DD || void 0 === DD || DD.removeEventListener("abort", FD)
        }
        if ((0, uF.q)(DD), !(this.ageMs() > oU)) return this.use = "taken", kD;
        this.use = "renewed"
      }
      async reserveInstead(DD, JD) {
        try {
          return await DD()
        } catch (FD) {
          const sD = this.holdLeftMs();
          if (!(FD instanceof zJ.m) || FD.code !== kD.d.duplicateLobbyNameError.code || 0 === sD) throw FD;
          return await this.sleep(sD + 500, JD), DD()
        }
      }
      release() {
        const {
          request: DD,
          use: JD
        } = this, FD = this.holdsNoSeat();
        return this.abort(), "taken" === JD || FD ? null : {
          unused: "unused" === JD ? "abandoned" : JD,
          answered: "answered" === DD,
          pE: Math.round(this.ageMs())
        }
      }
      holdsNoSeat() {
        return this.posts === this.refusals
      }
      holdLeftMs() {
        var DD;
        if ("taken" === this.use || this.holdsNoSeat()) return 0;
        const JD = null !== (DD = this.answeredAt) && void 0 !== DD ? DD : {
            wall: this.wallAt,
            mono: this.monoAt
          },
          FD = Math.max(this.wallNow() - JD.wall, this.monoNow() - JD.mono);
        return Math.max(0, 1e3 * HU.e.seatReservationSeconds - FD)
      }
      ageMs() {
        return Math.max(this.wallNow() - this.wallAt, this.monoNow() - this.monoAt)
      }
      abort(DD) {
        (0, uF.i)(this.follow.controller, DD)
      }
    }
    var vU = FD(41158),
      PU = FD(44050);
    const lU = [0, 1e3, 4e3],
      OU = lU.length,
      QU = new Uint8Array(0);
    class XU {
      constructor(DD) {
        if (this.options = DD, this.slots = [], this.workers = null, this.stopped = !1, this.resting = !1, this.pool = [], this.failedJobs = 0, this.memoryFailureCounted = !1, this.faultsReported = new Set, this.refusals = new Map, this.heapRefusals = 0, null === DD.module) return this.stopped = !0, void DD.fail("no wasm module for the meshing workers");
        DD.loadWorkers().then((DD => {
          if (this.stopped) return;
          const {
            count: JD
          } = DD;
          this.workers = DD;
          for (let FD = 0; FD < JD; FD++) this.slots.push({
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
          for (let FD = 0; FD < JD; FD++) this.start(FD)
        }), (DD => {
          this.stopped || (this.stop(), this.options.fail("the meshing workers' code could not load", DD))
        }))
      }
      take(DD, JD, FD) {
        const kD = this.slots[JD];
        if (DD === Dk.Vd.Retire) return void(kD && !kD.gone && (this.endWorker(JD), kD.started = !1, this.giveUp(JD, "had its tables trap twice", "every meshing worker's tables trapped twice")));
        const sD = null === kD || void 0 === kD ? void 0 : kD.worker;
        if (!sD || !kD.started) return;
        const UD = FD.byteLength;
        let xD = null;
        DD === Dk.Vd.Mesh && kD.heapRetries > 0 && (kD.heapRetries--, xD = this.pooled(UD, !0)), xD ??= this.buffer(UD), new Uint8Array(xD, 0, UD).set(FD), sD.postMessage({
          type: "job",
          kind: DD,
          bytes: xD,
          len: UD
        }, [xD])
      }
      takeFailedMeshJobs() {
        const DD = this.failedJobs;
        return this.failedJobs = 0, DD
      }
      newGame() {
        this.memoryFailureCounted = !1
      }
      stopWorkers() {
        this.resting = !0;
        for (let DD = 0; DD < this.slots.length; DD++) {
          const JD = this.slots[DD];
          WU(JD), JD.startsWithoutResult = 0, JD.trapsWithoutResult = 0, null !== JD.worker && (this.endWorker(DD), this.tellLost(DD))
        }
        this.pool.length = 0
      }
      restartWorkers() {
        if (this.resting) {
          this.resting = !1;
          for (let DD = 0; DD < this.slots.length; DD++) this.start(DD)
        }
      }
      stop() {
        this.stopped = !0;
        for (const JD of this.slots) {
          var DD;
          wU(JD), WU(JD), null === (DD = JD.worker) || void 0 === DD || DD.terminate(), JD.worker = null, JD.started = !1
        }
      }
      start(DD) {
        const JD = this.slots[DD];
        WU(JD);
        const {
          module: FD
        } = this.options, {
          workers: kD
        } = this;
        if (this.stopped || this.resting || JD.gone || null === FD || null === kD) return;
        if (JD.startsWithoutResult >= OU) return void this.giveUp(DD, `failed to start ${OU} times in a row`, "no meshing worker would start");
        let sD;
        JD.startsWithoutResult++;
        try {
          sD = kD.create()
        } catch (UD) {
          return console.warn(`[bloxd-wasm-client] meshing worker ${DD} did not start`, UD), void this.failStart(DD, `it did not start: ${(0,vU.i)(UD)}`)
        }
        JD.worker = sD, sD.onmessage = FD => {
          let {
            data: kD
          } = FD;
          JD.worker === sD && this.onReply(DD, kD)
        }, sD.onmessageerror = () => {
          JD.worker === sD && this.lose(DD, "a reply could not be read")
        }, sD.onerror = FD => {
          FD.preventDefault(), JD.worker === sD && this.lose(DD, FD.message || "its script failed")
        };
        try {
          sD.postMessage({
            type: "start",
            module: FD,
            maxKeptLightStates: kD.maxKeptLightStates
          })
        } catch (UD) {
          return console.warn(`[bloxd-wasm-client] meshing worker ${DD} could not be sent the module`, UD), sD.terminate(), JD.worker = null, void this.failStart(DD, `it could not be sent the module: ${(0,vU.i)(UD)}`)
        }
        JD.watch = new PU.h(PU.d, (JD => {
          this.lose(DD, (0, PU.i)(JD), (() => {
            this.options.onStartTimeout(JD)
          }))
        }), void 0, this.options.visibility)
      }
      onReply(DD, JD) {
        const FD = this.slots[DD];
        switch (JD.type) {
          case "started":
            wU(FD), FD.started = !0, this.options.write(0, Dk.Sd.WorkerStarted, 0, DD, 0, QU);
            break;
          case "lost":
            this.lose(DD, JD.reason);
            break;
          case "memory":
            var kD, sD;
            null === (kD = (sD = this.options).onMemoryStats) || void 0 === kD || kD.call(sD, DD, JD.stats);
            break;
          case "result": {
            const kD = JD.status === Dk.Cb.Trapped;
            if (0 !== JD.jobId) {
              if (kD) this.countFailedJob(JD.outOfMemory, "light_trap", JD.trap);
              else if (FD.startsWithoutResult = 0, FD.trapsWithoutResult = 0, JD.status === Dk.Cb.Refused) {
                const FD = function(DD) {
                  if (DD.byteLength < 32) return "(no reason)";
                  const JD = new DataView(DD.buffer, DD.byteOffset, DD.byteLength),
                    FD = Math.min(JD.getUint32(28, !0), DD.byteLength - 28 - 4);
                  return (new TextDecoder).decode(DD.subarray(32, 32 + FD)).slice(0, 200)
                }(new Uint8Array(JD.bytes, 0, JD.len));
                this.countFailedJob(sk.b.test(FD), "light_refused_input", FD), this.logRefusal(DD, FD)
              }
              JD.status === Dk.Cb.HeapRefused && (FD.heapRetries = Math.min(FD.heapRetries + 1, 4), this.logHeapRefusal(DD))
            }
            if (this.options.write(JD.jobId, Dk.Sd.JobResult, JD.status, DD, JD.workerUs, new Uint8Array(JD.bytes, 0, JD.len)), this.recycle(JD.bytes), JD.spare && this.recycle(JD.spare), !kD) break;
            if (FD.startsWithoutResult = 0, 0 === JD.jobId) {
              this.lose(DD, `the tables trapped its wasm: ${JD.trap}`);
              break
            }
            FD.trapsWithoutResult++;
            const sD = FD.trapsWithoutResult > 6;
            FD.gone ||= sD, this.lose(DD, `a job trapped its wasm: ${JD.trap}`), sD && this.giveUp(DD, `trapped ${FD.trapsWithoutResult} jobs in a row`, "every meshing worker kept trapping");
            break
          }
        }
      }
      countFailedJob(DD, JD, FD) {
        if (DD) {
          if (this.memoryFailureCounted) return;
          this.memoryFailureCounted = !0
        } else this.faultsReported.has(JD) || (this.faultsReported.add(JD), this.options.onLightFault(JD, FD));
        this.failedJobs++
      }
      logRefusal(DD, JD) {
        var FD;
        !this.refusals.has(JD) && this.refusals.size >= 16 && (JD = "(other reasons)");
        const kD = (null !== (FD = this.refusals.get(JD)) && void 0 !== FD ? FD : 0) + 1;
        this.refusals.set(JD, kD), (0, ak.v)(kD) && console.warn(`[bloxd-wasm-client] meshing worker ${DD} refused a chunk (${kD} so far for this reason): ${JD}`)
      }
      logHeapRefusal(DD) {
        this.heapRefusals++, (0, ak.v)(this.heapRefusals) && console.warn(`[bloxd-wasm-client] meshing worker ${DD} was refused memory for a chunk's mesh (${this.heapRefusals} so far)`)
      }
      giveUp(DD, JD, FD) {
        const kD = this.slots[DD];
        if (WU(kD), kD.gone = !0, kD.goneFor = {
            why: JD,
            failure: FD
          }, console.warn(`[bloxd-wasm-client] meshing worker ${DD} ${JD}: giving up on it`), this.slots.every((DD => DD.gone))) {
          this.stop();
          const DD = new Set(this.slots.map((DD => {
              var JD;
              return null === (JD = DD.goneFor) || void 0 === JD ? void 0 : JD.failure
            }))),
            JD = this.slots.map(((DD, JD) => {
              var FD, kD;
              return `worker ${JD} ${null!==(FD=null===(kD=DD.goneFor)||void 0===kD?void 0:kD.why)&&void 0!==FD?FD:"went"}`
            })),
            sD = 1 === DD.size ? FD : `no meshing worker is left (${JD.join(", ")})`;
          this.options.fail(null === kD.lastLoss ? sD : `${sD} (last loss: ${kD.lastLoss})`)
        }
      }
      lose(DD, JD, FD) {
        console.warn(`[bloxd-wasm-client] meshing worker ${DD} was lost: ${JD}`), this.endWorker(DD), this.slots[DD].lastLoss = JD, this.stopped || (FD ? FD() : this.options.onWorkerLost(JD), this.tellLost(DD), this.restart(DD))
      }
      failStart(DD, JD) {
        this.slots[DD].lastLoss = JD, this.options.onWorkerLost(JD), this.restart(DD)
      }
      restart(DD) {
        const JD = this.slots[DD],
          FD = JD.startsWithoutResult,
          kD = FD < lU.length ? lU[FD] : 0;
        0 !== kD ? JD.restartTimer = setTimeout((() => {
          JD.restartTimer = null, this.start(DD)
        }), kD) : this.start(DD)
      }
      endWorker(DD) {
        var JD, FD, kD;
        const sD = this.slots[DD];
        wU(sD), null === (JD = sD.worker) || void 0 === JD || JD.terminate(), sD.worker = null, sD.heapRetries = 0, null === (FD = (kD = this.options).onMemoryGone) || void 0 === FD || FD.call(kD, DD)
      }
      tellLost(DD) {
        const JD = this.slots[DD];
        JD.started && (JD.started = !1, this.options.write(0, Dk.Sd.WorkerLost, 0, DD, 0, QU))
      }
      buffer(DD) {
        var JD;
        return null !== (JD = this.pooled(DD)) && void 0 !== JD ? JD : new ArrayBuffer(Math.max(16384, DD))
      }
      pooled(DD) {
        let JD = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          FD = -1;
        for (let sD = 0; sD < this.pool.length; sD++) {
          const kD = this.pool[sD].byteLength;
          kD >= DD && (FD < 0 || (JD ? kD > this.pool[FD].byteLength : kD < this.pool[FD].byteLength)) && (FD = sD)
        }
        if (FD < 0) return null;
        const kD = this.pool[FD];
        return this.pool[FD] = this.pool[this.pool.length - 1], this.pool.pop(), kD
      }
      recycle(DD) {
        this.pool.length < 4 * this.slots.length && DD.byteLength > 0 && DD.byteLength <= 1048576 && this.pool.push(DD)
      }
    }

    function wU(DD) {
      var JD;
      null === (JD = DD.watch) || void 0 === JD || JD.cancel(), DD.watch = null
    }

    function WU(DD) {
      null !== DD.restartTimer && (clearTimeout(DD.restartTimer), DD.restartTimer = null)
    }
    var AU = FD(41463),
      Dx = FD(41490),
      Jx = FD(44054),
      Fx = FD(44063),
      kx = (FD(41510), FD(41196)),
      sx = FD(44068),
      Ux = FD(41602);

    function xx(DD) {
      const JD = new Uint8Array(DD.length >> 2);
      for (let FD = 0; FD < JD.length; FD++) JD[FD] = DD[4 * FD + 3];
      return JD
    }
    async function dx(DD) {
      const JD = await (0, sx.g)(DD);
      try {
        const {
          width: DD,
          height: FD,
          pixels: kD
        } = (0, Ux.p)(JD);
        return {
          width: DD,
          height: FD,
          alpha: xx(kD)
        }
      } finally {
        JD.close()
      }
    }
    class ux {
      constructor(DD, JD, FD) {
        let kD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : dx;
        this.session = DD, this.sources = JD, this.warn = FD, this.load = kD, this.nextPoll = 0, this.ue = !1, this.warned = new Set
      }
      drain(DD) {
        if (DD < this.nextPoll) return;
        this.nextPoll = DD + 250;
        const JD = this.session.sunShadowWantedTextures();
        if (JD)
          for (let FD = 0; FD + 1 < JD.length; FD += 2) this.hand(JD[FD], JD[FD + 1]);
        for (const FD of this.session.takeSunShadowWarnings()) this.warn(FD)
      }
      dispose() {
        this.ue = !0
      }
      async hand(DD, JD) {
        var FD, kD, sD, UD, xD;
        let dD, uD = null;
        try {
          if (uD = await this.sources.blockImageUrl(DD), null === uD) throw new Error(`block image ${DD} has no URL`);
          dD = await this.load(uD)
        } catch (zD) {
          var pD;
          const JD = null !== (pD = uD) && void 0 !== pD ? pD : `block image ${DD}`;
          this.warned.has(JD) || (this.warned.add(JD), this.warn(`sun shadow plane texture ${JD} didn't load: its blocks cast no shadow`, zD))
        }
        this.ue || this.session.setSunShadowTexture(DD, JD, null !== (FD = null === (kD = dD) || void 0 === kD ? void 0 : kD.width) && void 0 !== FD ? FD : 0, null !== (sD = null === (UD = dD) || void 0 === UD ? void 0 : UD.height) && void 0 !== sD ? sD : 0, null === (xD = dD) || void 0 === xD ? void 0 : xD.alpha)
      }
    }
    var px = FD(41343),
      zx = FD(41581),
      jx = FD(44091),
      tx = FD(44095),
      ex = FD(41592),
      yx = FD(41587),
      hx = FD(44106),
      rx = FD(41599),
      Gx = FD(38869),
      Bx = FD(38322),
      Lx = FD(2493);
    const Sx = 33177600,
      fx = 3e4;
    let nx = !1;

    function qx(DD, JD, FD) {
      let kD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const {
        scale: sD = 1,
        type: UD = "image/png",
        quality: xD
      } = kD;
      return DD.bj() ? nx ? Promise.reject(new Error("A screenshot is already being taken")) : (nx = !0, new Promise(((kD, dD) => {
        let uD, pD = 2,
          zD = null;
        const jD = () => {
          var JD;
          nx = !1, null === (JD = zD) || void 0 === JD || JD(), clearTimeout(uD);
          try {
            DD.restoreSize()
          } catch (FD) {
            console.error("A screenshot couldn't size the canvas back", FD)
          }
        };
        uD = setTimeout((() => {
          jD(), dD(new Error("No frame was drawn to capture"))
        }), fx);
        try {
          const kD = function(DD, JD, FD) {
            const kD = Math.max(1, DD),
              sD = Math.max(1, JD),
              UD = Math.min(1, FD / Math.max(kD, sD), Math.sqrt(Sx / (kD * sD)));
            return {
              width: Math.max(1, Math.floor(kD * UD)),
              height: Math.max(1, Math.floor(sD * UD))
            }
          }(JD, FD, DD.maxTextureSize);
          DD.resize(kD.width, kD.height, sD * kD.width / Math.max(1, JD))
        } catch (tD) {
          return jD(), void dD(tD)
        }
        zD = DD.onFrameDrawn((() => {
          if (pD--, pD > 0) return;
          const {
            canvas: JD
          } = DD, FD = {
            width: JD.width,
            height: JD.height
          };
          try {
            "toBlob" in JD ? JD.toBlob((DD => {
              DD ? kD({
                blob: DD,
                ...FD
              }) : dD(new Error("The canvas gave no image"))
            }), UD, xD) : JD.convertToBlob({
              type: UD,
              quality: xD
            }).then((DD => {
              kD({
                blob: DD,
                ...FD
              })
            }), dD)
          } catch (tD) {
            dD(tD)
          } finally {
            jD()
          }
        }))
      }))) : Promise.reject(new Error("Screenshots need a game to be running"))
    }
    const Ix = 8192,
      cx = new Set;
    const Cx = new Set([...Bx.b, "sceneDownload"]);

    function Zx(DD) {
      return {
        tools: Cx,
        async downloadScene(JD, FD) {
          let {
            width: kD,
            height: sD,
            colouring: UD
          } = FD;
          "screenshot" === JD && null === UD ? await async function(DD, JD, FD) {
            try {
              const kD = await qx(DD, JD, FD);
              (0, Lx.c)(kD.blob, `bloxd-screenshot-${kD.width}x${kD.height}-${Date.now()}.png`)
            } catch (kD) {
              console.error("Error taking screenshot:", kD)
            }
          }(DD, kD, sD): console.warn("The Rust client's developer tools take uncoloured screenshots only")
        },
        setAmbientLightIntensity: () => (console.warn("The Rust client's renderer has no ambient light setting"), Promise.resolve()),
        capturePhoto: (JD, FD, kD) => qx(DD, JD, FD, kD),
        snapshotNextFrame: () => function(DD) {
          return DD.bj() ? new Promise(((JD, FD) => {
            let kD;
            const sD = DD.onFrameDrawn((() => {
              sD(), clearTimeout(kD), createImageBitmap(DD.canvas).then(JD, FD)
            }));
            kD = setTimeout((() => {
              sD(), FD(new Error("No frame was drawn to take"))
            }), fx)
          })) : Promise.reject(new Error("No game is drawing"))
        }(DD)
      }
    }
    var Vx = FD(41394),
      bx = FD(43946);
    const Tx = [1e3, 4e3],
      ix = [2e3, 4e3, 8e3, 15e3, 3e4, 3e4, 3e4, 3e4];
    async function mx(DD) {
      let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ix,
        FD = 0,
        kD = !1,
        sD = null,
        UD = () => {};
      const xD = () => {
        const JD = new AbortController;
        sD = JD, DD.showScreen(JD.signal).then((DD => {
          JD.signal.aborted || (sD === JD && (sD = null), kD ||= !DD, UD())
        }))
      };
      let dD = 0;
      try {
        for (; dD < JD.length;) {
          null === sD && xD();
          const uD = new AbortController;
          if (UD = () => {
              uD.abort()
            }, await DD.sleep(JD[dD], uD.signal), kD) return {
            picked: null,
            tries: FD,
            gaveUp: !1
          };
          uD.signal.aborted || dD++, FD++;
          const pD = await DD.repick();
          if (kD) return {
            picked: null,
            tries: FD,
            gaveUp: !1
          };
          if (null !== pD) return {
            picked: pD,
            tries: FD,
            gaveUp: !1
          }
        }
        return {
          picked: null,
          tries: FD,
          gaveUp: !0
        }
      } finally {
        (() => {
          var DD;
          null === (DD = sD) || void 0 === DD || DD.abort(), sD = null
        })()
      }
    }
    var Kx = FD(44111);
    const Ex = new Uint8Array(0);
    let Yx = null;

    function Mx(DD) {
      return {
        aux: Dk.pc.AdStart | (DD ? Dk.pc.PreventMovement : 0),
        payload: Ex
      }
    }
    var Nx = FD(38179),
      ax = FD(5689),
      Rx = FD(944),
      Hx = FD(5819);
    class ox {
      constructor(DD) {
        this.intervalMs = void 0, this.dueMs = -1 / 0, this.lastSeenMs = -1 / 0, this.intervalMs = 1e3 / DD
      }
      skips(DD, JD) {
        const FD = DD - this.lastSeenMs;
        if (this.lastSeenMs = DD, !JD) return this.dueMs = -1 / 0, !1;
        const kD = FD > 0 && FD <= 50 ? FD / 2 : 0;
        return DD < this.dueMs - kD || (this.dueMs = DD - this.dueMs > this.intervalMs ? DD + this.intervalMs : this.dueMs + this.intervalMs, !1)
      }
    }
    const gx = "__bloxdSceneCapture";
    const vx = new Set(["no_webgpu_api", "no_adapter", "compatibility_held", "software_adapter", "adapter_error", "start_no_adapter"]),
      Px = new Set(["not_requested", "off_after_loss", "gpu_class_webgl", "gpu_wasm_arm"]);
    var lx = FD(44120);
    class Ox {
      constructor(DD) {
        var JD, FD;
        this.host = DD, this.requested = null, this.landed = null, this.confirm = null, this.channel = void 0, this.oneShotStored = !0, this.startRead = void 0, this.landRequest = () => {}, this.landing = new Promise((DD => {
          this.landRequest = DD
        })), this.follow = DD => {
          let JD = DD;
          return Promise.race([this.startRead, this.landing]).then((async () => {
            const DD = null === this.requested && null !== JD;
            var FD;
            DD && (null === (FD = JD) || void 0 === FD || FD(null));
            const kD = await this.landing;
            var sD;
            null === kD && DD || (null === (sD = JD) || void 0 === sD || sD(kD))
          })), () => {
            JD = null
          }
        }, this.startRead = (FD = DD.store, FD.keys().then((DD => ({
          own: DD.includes(lk.b),
          oneShot: DD.includes(lk.c)
        })), (() => ({
          own: !0,
          oneShot: !0
        })))).then((DD => {
          let {
            own: JD,
            oneShot: FD
          } = DD;
          this.oneShotStored = FD, (JD || FD) && this.request()
        })), this.channel = (null !== (JD = DD.openChannel) && void 0 !== JD ? JD : lk.o)(), null !== this.channel && (this.channel.onmessage = () => {
          this.request()
        })
      }
      request() {
        var DD;
        if (null !== this.requested) return this.requested;
        null === (DD = this.channel) || void 0 === DD || DD.close(), this.channel = null;
        const JD = this.oneShotStored;
        return this.requested = function(DD, JD, FD) {
          return new Promise((JD => {
            JD(DD())
          })).catch((DD => (null !== JD && (0, lk.l)(JD), FD(DD), null)))
        }((() => this.host.load(JD).then((DD => (DD.setGamePackConfirm(this.confirm), this.landed = DD, DD)))), JD ? this.host.store : null, this.host.Bj), this.landRequest(this.requested), this.requested
      }
      loaded() {
        return this.landed
      }
      forJoin() {
        return null !== this.requested ? this.requested : Promise.race([this.startRead, this.landing]).then((() => {
          var DD;
          return null !== (DD = this.requested) && void 0 !== DD ? DD : null
        }))
      }
      setGamePackConfirm(DD) {
        var JD;
        this.confirm = DD, null === (JD = this.landed) || void 0 === JD || JD.setGamePackConfirm(DD)
      }
    }
    var Qx = FD(41229),
      Xx = FD(41458),
      wx = FD(1037),
      Wx = FD(5781),
      Ax = FD(41153);
    const Dd = 6e4;
    let Jd = !1,
      Fd = null,
      kd = null,
      sd = {};

    function Ud(DD) {
      Jd ? null === DD && null !== kd && (sd = xd(kd), kd = null) : Fd = DD
    }

    function xd(DD) {
      const JD = DD.peakBytes();
      return {
        ...null !== JD && {
          footprintPeakMiB: Number((0, Ax.i)(JD))
        },
        footprintBudgetMiB: DD.snapshot().footprintBudgetMiB
      }
    }

    function dd(DD, JD, FD) {
      const {
        stats: kD
      } = DD;
      return {
        slot: DD.slot,
        workers: JD,
        live: DD.live ? 1 : 0,
        launches: DD.launches,
        builds: DD.builds,
        buildMs: Math.round(DD.buildMs),
        wasmMemoriesBefore: DD.wasmMemoriesBefore,
        memoryMiB: Number((0, Ax.i)(kD.memoryBytes)),
        initialMiB: Number((0, Ax.i)(kD.initialBytes)),
        upFrontMiB: Number((0, Ax.i)(kD.grownBytes.upFront)),
        onDemandGrows: kD.grows.onDemand + kD.grows.onDemandInFrame,
        onDemandMiB: Number((0, Ax.i)(kD.grownBytes.onDemand + kD.grownBytes.onDemandInFrame)),
        reservesRefused: kD.reservesRefused,
        allocationsRefused: kD.allocationsRefused,
        ...FD
      }
    }

    function ud(DD) {
      const JD = (0, Wx.b)();
      if (Jd || null === JD) return;
      Jd = !0, kd = Fd, Fd = null;
      const FD = DD();
      setTimeout((() => {
        const kD = null !== kd ? xd(kd) : sd;
        kd = null;
        const sD = null !== FD && void 0 !== FD ? FD : DD();
        if (null === sD) return;
        const UD = function(DD) {
          var JD, FD, kD, sD;
          const UD = (0, wx.f)(DD);
          if (null !== UD) return String(parseInt(UD, 10));
          const xD = Math.max(parseInt(null !== (JD = null === (FD = /\bVersion\/(\d+)/.exec(DD)) || void 0 === FD ? void 0 : FD[1]) && void 0 !== JD ? JD : "0", 10), parseInt(null !== (kD = null === (sD = /\bOS (\d+)_/.exec(DD)) || void 0 === sD ? void 0 : sD[1]) && void 0 !== kD ? kD : "0", 10));
          return xD > 0 ? String(xD) : "unknown"
        }(navigator.userAgent);
        for (const DD of sD.memoryReport()) {
          const FD = dd(DD, sD.size, kD);
          console.info(`[bloxd-wasm-client] model worker memory (${JD}) ${JSON.stringify(FD)}`), (0, BD.logClientMeasurement)("model_worker_memory", FD, {
            client: "wasm",
            arm: JD,
            iosVersion: UD
          })
        }
      }), Dd)
    }
    var pd = FD(6711),
      zd = FD(41715),
      jd = FD(44127);
    const td = Jk.kb + 1,
      ed = 4096 * td;
    class yd {
      constructor(DD, JD) {
        this.log = DD, this.take = JD, this.held = [], this.unshown = new Map, this.latest = new Map
      }
      afterFrame(DD, JD) {
        const FD = this.take();
        for (let sD = Jk.ib; sD + Jk.kb <= FD.length; sD += Jk.kb) this.hold(FD, sD, DD);
        if (FD.length >= Jk.ib && FD[0] > 0) {
          const JD = new Array(Jk.kb).fill(0);
          JD[0] = -1, JD[4] = FD[0], this.hold(JD, 0, DD)
        }
        const kD = this.held;
        if (JD || !(kD.length < ed)) {
          for (let JD = 0; JD < kD.length; JD += td) this.feed(JD, DD);
          kD.length = 0, JD && this.log.frame(DD)
        }
      }
      hold(DD, JD, FD) {
        for (let kD = JD; kD < JD + Jk.kb; kD++) this.held.push(DD[kD]);
        this.held.push(FD)
      }
      feed(DD, JD) {
        var FD;
        const kD = this.held,
          sD = (0, jd.g)(kD[DD + 1], kD[DD + 2], kD[DD + 3]),
          UD = kD[DD + 4],
          xD = kD[DD + Jk.kb],
          [dD, uD, pD] = [kD[DD + 5], kD[DD + 5 + 1], kD[DD + 5 + 2]];
        switch (kD[DD]) {
          case Jk.Sb.Edit:
            this.log.edit(sD, xD);
            break;
          case Jk.Sb.Sent:
            this.latest.set(sD, UD), this.log.sent(sD, UD, dD, uD, pD, null !== (FD = this.unshown.get(sD)) && void 0 !== FD ? FD : jd.d, xD);
            break;
          case Jk.Sb.Done: {
            this.log.received(UD, dD / 1e3, xD);
            const DD = this.unshown.get(sD);
            void 0 === DD ? this.unshown.set(sD, [UD]) : DD.push(UD);
            break
          }
          case Jk.Sb.Failed: {
            const DD = this.latest.get(sD);
            void 0 !== DD && DD !== UD ? this.log.reassign(sD, UD, DD, xD) : this.log.failed(UD, xD), this.ended(sD, UD);
            break
          }
          case Jk.Sb.Shown:
            this.log.applied(sD, UD, JD), this.ended(sD, UD);
            break;
          case Jk.Sb.Replaced:
            this.log.reassign(sD, UD, dD, xD), this.ended(sD, UD);
            break;
          case Jk.Sb.Emptied: {
            const DD = 1 === dD;
            this.log.emptied(sD, DD, JD);
            break
          }
          case -1:
            this.log.recordsLost(UD);
            break;
          case Jk.Sb.Stale:
            this.log.stale(sD, dD, uD, pD, xD);
            break;
          case Jk.Sb.Audit:
            this.log.audited(dD, uD, pD, xD);
            break;
          default:
            console.warn(`[debug:remesh] unknown core record kind ${kD[DD]}`)
        }
      }
      ended(DD, JD) {
        this.latest.get(DD) === JD && this.latest.delete(DD);
        const FD = this.unshown.get(DD);
        if (void 0 === FD) return;
        const kD = FD.indexOf(JD);
        kD >= 0 && FD.splice(kD, 1), 0 === FD.length && this.unshown.delete(DD)
      }
    }
    let hd = null;
    var rd = FD(5986);
    const Gd = new Set(["bingo", "buildAFactory2", "classic", "greenville", "testGym"]),
      Bd = new Set(["creativeFlat", "skyGrid"]);
    const Ld = "its script failed",
      Sd = "the block and item tables did not load",
      fd = new Uint8Array(0);
    class nd {
      constructor(DD) {
        this.options = DD, this.worker = null, this.watch = null, this.createWorker = null, this.loading = !1, this.wanted = !1, this.held = [], this.startsWithoutResult = 0, this.generated = !1, this.coreWaits = !1, this.lastLoss = "", this.seed = null, this.gone = !1, this.pool = [], null !== DD.module ? DD.write(0, Dk.Sd.WorldgenStarted, 0, 0, fd) : this.giveUp()
      }
      take(DD, JD) {
        if (!(this.gone || null === this.worker && null === this.held))
          if (DD === Dk.Vd.WorldgenSeed) {
            const DD = 0 === JD.byteLength ? null : this.options.decodeSettings(JD);
            null === DD ? this.release() : function(DD, JD) {
              if ((null === DD || void 0 === DD ? void 0 : DD.byteLength) !== JD.byteLength) return !1;
              for (let FD = 0; FD < DD.byteLength; FD++)
                if (DD[FD] !== JD[FD]) return !1;
              return !0
            }(this.seed, JD) || (this.seed = JD.slice(), this.startsWithoutResult = null === this.worker ? 0 : 1), this.dropHeld(), this.post({
              type: "seed",
              settings: DD
            }, []), null !== DD ? this.want() : this.loading || this.options.onMapWithoutWorldgen()
          } else if (DD === Dk.Vd.Generate) {
          var FD;
          const DD = new DataView(JD.buffer, JD.byteOffset, Dk.Ld),
            kD = null !== (FD = this.pool.pop()) && void 0 !== FD ? FD : new ArrayBuffer(8192);
          this.post({
            type: "generate",
            ticket: DD.getUint32(0, !0),
            x: DD.getInt32(4, !0),
            y: DD.getInt32(8, !0),
            z: DD.getInt32(12, !0),
            bytes: kD
          }, [kD])
        }
      }
      prestart() {
        this.gone || this.want()
      }
      stopWorker() {
        this.gone || (this.release(), this.generated = !1, this.dropHeld(), this.pool.length = 0, this.coreWaits && (this.coreWaits = !1, this.options.write(0, Dk.Sd.WorldgenStarted, 0, 0, fd)))
      }
      stop() {
        var DD;
        this.gone = !0, this.dropHeld(), this.endWatch(), null === (DD = this.worker) || void 0 === DD || DD.terminate(), this.worker = null
      }
      post(DD, JD) {
        var FD;
        null !== this.held ? this.held.push({
          message: DD,
          transfer: JD
        }) : null === (FD = this.worker) || void 0 === FD || FD.postMessage(DD, JD)
      }
      want() {
        this.wanted = !0, null === this.worker && (null === this.createWorker ? this.load() : this.start())
      }
      release() {
        this.wanted = !1, null !== this.worker && (this.endWorker(), this.startsWithoutResult = 0, this.held ??= [])
      }
      endWorker() {
        var DD, JD, FD;
        this.endWatch(), null === (DD = this.worker) || void 0 === DD || DD.terminate(), this.worker = null, null === (JD = (FD = this.options).onMemoryGone) || void 0 === JD || JD.call(FD)
      }
      load() {
        this.loading || (this.loading = !0, this.options.loadWorker().then((DD => {
          this.createWorker = DD, this.wanted && this.start()
        }), (DD => {
          this.gone || (this.giveUp(), this.options.onLoadFailed(DD))
        })))
      }
      start() {
        const {
          module: DD
        } = this.options, JD = this.createWorker;
        if (this.gone || null === DD || null === JD) return;
        if (this.startsWithoutResult >= 3) return this.giveUp(), void this.options.onGaveUp(this.lastLoss);
        let FD;
        this.startsWithoutResult++;
        try {
          FD = JD()
        } catch (sD) {
          return console.warn("[bloxd-wasm-client] the world-gen worker did not start", sD), this.lastLoss = `it did not start (${String(sD)})`, void this.start()
        }
        this.worker = FD, FD.onmessage = DD => {
          let {
            data: JD
          } = DD;
          this.worker === FD && this.onReply(FD, JD)
        }, FD.onerror = DD => {
          DD.preventDefault(), this.worker === FD && this.lose(DD.message || Ld)
        };
        try {
          FD.postMessage({
            type: "start",
            module: DD,
            cj: kD.g.cj
          })
        } catch (sD) {
          return console.warn("[bloxd-wasm-client] the world-gen worker could not be sent the module", sD), this.lastLoss = `it could not be sent the module (${String(sD)})`, FD.terminate(), this.worker = null, void this.start()
        }
        this.watch = new PU.h(PU.f, (DD => {
          this.lose((0, PU.i)(DD), (() => {
            this.options.onStartTimeout(DD)
          }))
        }), void 0, this.options.visibility)
      }
      onReply(DD, JD) {
        switch (JD.type) {
          case "started": {
            this.endWatch();
            const JD = this.held;
            if (null === JD) {
              this.coreWaits = !1, this.options.write(0, Dk.Sd.WorldgenStarted, 0, 0, fd);
              break
            }
            this.held = null;
            for (const {
                message: FD,
                transfer: kD
              }
              of JD) DD.postMessage(FD, kD);
            break
          }
          case "lost":
            this.lose(JD.reason);
            break;
          case "memory":
            var FD, kD;
            null === (FD = (kD = this.options).onMemoryStats) || void 0 === FD || FD.call(kD, JD.stats);
            break;
          case "result":
            this.generated = !0, JD.status !== Dk.Cb.Trapped && (this.startsWithoutResult = 0), this.options.write(JD.ticket, Dk.Sd.WorldgenResult, JD.status, JD.workerUs, new Uint8Array(JD.bytes, 0, JD.len)), this.recycle(JD.bytes), JD.spare && this.recycle(JD.spare)
        }
      }
      lose(DD, JD) {
        console.warn(`[bloxd-wasm-client] the world-gen worker was lost: ${DD}`), this.lastLoss = DD, this.endWorker(), this.gone || (JD ? JD() : this.options.onWorkerLost(DD, this.generated), this.dropHeld(), this.held = null, this.options.write(0, Dk.Sd.WorldgenLost, Dk.Zd.Lost, 0, fd), this.coreWaits = !0, this.start())
      }
      giveUp() {
        this.gone = !0, this.dropHeld(), this.options.write(0, Dk.Sd.WorldgenLost, Dk.Zd.Gone, 0, fd)
      }
      endWatch() {
        var DD;
        null === (DD = this.watch) || void 0 === DD || DD.cancel(), this.watch = null
      }
      dropHeld() {
        if (null !== this.held) {
          for (const {
              message: DD
            }
            of this.held) "generate" === DD.type && this.recycle(DD.bytes);
          this.held.length = 0
        }
      }
      recycle(DD) {
        this.pool.length < 16 && DD.byteLength > 0 && DD.byteLength <= 16384 && this.pool.push(DD)
      }
    }
    var qd = FD(44145),
      Id = FD(39),
      cd = FD(3320),
      Cd = FD(43900),
      Zd = FD(44131),
      Vd = FD(41522),
      bd = FD(44137);
    const Td = (DD, JD) => DD.includes(JD),
      md = DD => {
        try {
          return DD()
        } catch {
          return !1
        }
      },
      Kd = -1,
      Ed = DD => {
        try {
          return DD()
        } catch {
          return Kd
        }
      };

    function Yd(DD, JD) {
      return {
        probe: (FD, kD, sD) => {
          try {
            return ((FD, kD, sD) => {
              switch (FD) {
                case Dk.Dc.StackCheck:
                  return JD.stackCheck() ? 1 : 0;
                case Dk.Dc.ConfirmMesh:
                  return JD.confirmMesh();
                case Dk.Dc.IndexPassReplaced:
                  return JD.indexPassReplaced() ? 1 : 0;
                case Dk.Dc.ProductSubChanged:
                  return JD.productSubChanged() ? 1 : 0;
                case Dk.Dc.RenderStatus:
                  return JD.xj();
                case Dk.Dc.Held:
                  return JD.held();
                case Dk.Dc.PlayerKilledSubs:
                  return JD.playerKilledSubs();
                case Dk.pb: {
                  const FD = JD.getComplete();
                  return null === FD ? 0 : (0, YU.l)(YU.w, YU.jb, [FD, new YU.b((0, YU.H)(DD()), kD, sD)]).written
                }
                default:
                  return 0
              }
            })(FD, kD, sD)
          } catch {
            return Dk.wc
          }
        }
      }
    }
    class Md {
      constructor(DD) {
        this.write = DD, this.flagsWritten = 0, this.written = (0, YU.o)(null)
      }
      Yj(DD) {
        let {
          flags: JD,
          values: FD
        } = DD;
        for (let kD = 0; kD < FD.length; kD++) this.value(FD[kD][0], FD[kD][1]);
        this.setFlags(JD | Dk.d.Ready)
      }
      value(DD, JD) {
        this.written[DD] !== JD && this.write(DD, JD, 0) && (this.written[DD] = JD)
      }
      setFlags(DD) {
        const JD = DD & ~this.flagsWritten;
        0 !== JD && this.write(Dk.h.Flags, JD, JD) && (this.flagsWritten |= JD)
      }
      originStackHit() {
        return this.write(Dk.h.Flags, Dk.d.OriginStackHit, Dk.d.OriginStackHit)
      }
    }
    const Nd = {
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
      Rd = 1e3;
    let Hd;
    const od = ["length", 0, 1, 109, 2, 3, "b", "h", "g", 6, 165, "e", 11, 232, "j", 54, "J", null, 138, 26, void 0, "s", "c3RhY2", "cw==", "a", 211, 4, 64, 190, 69, !1, !0, "d", 1e5, 184, 7, 5, 33554432, 67108864, 125, 203, "i", "S", 10, 205, 79, "c", "string", 256, 65537, 100, 30, 235, 244, "stack", "name", 60, 8, 16, "FFrAZ0", 512, "012345", 166, 39, 15, 222, 214, 1023, 63, 128, 12, 170, 248, 255, 91, 134, 32, 24, 18, 19, 96, 65535, 58, 57, 55296, 56319, 56320, 172, 65536, 57343, 31, 192, 224, 240, 198, 176, 208, "Invalid byte index", "Invalid continuation byte", 173, "Q", ".", 62, 87, "f", "o", 46, 53, "s=", "t", "p", "functi", "on", "l", "C", 246, 88, "protot", "ype", "decode", "2", "I=", "eTR5bm", "r", "u", "q", "Ad", "chEven", "dispat", "now", "confir", "mMesh", "produc", "player", "Killed", "number", "toString", "get", 230, "v", "m", "ib", "k", "None", 151, 13, "En", "tOverw", "ritten", "plete"];

    function gd() {}

    function vd() {
      vd = function() {}
    }
    Hd = function(DD) {
      let JD = arguments[od[0]] > od[2] && arguments[od[2]] !== od[20] ? arguments[od[2]] : (...DD) => (DD[od[0]] = od[1], "QPjN1W" + od[16] in gd && function() {
          var DD = function(...DD) {
            vd(DD[od[0]] = od[2], this.capacity = DD[od[1]], this.length = od[1], this.map = {}, this.head = od[17], this.tail = od[17])
          };
          vd(DD.prototype.get = function(...DD) {
            var JD;
            return vd(DD[od[0]] = od[2], JD = this.map[DD[od[1]]]), JD ? (this.remove(JD), this.insert(JD.key, JD.val), JD.val) : -od[2]
          }, DD.prototype.put = function(DD, JD) {
            this.map[DD] ? (this.remove(this.map[DD]), this.insert(DD, JD)) : this.length === this.capacity ? (this.remove(this.head), this.insert(DD, JD)) : (this.insert(DD, JD), this.length++)
          }, DD.prototype.remove = function(...DD) {
            vd(DD[od[0]] = od[2], DD[od[18]] = DD[od[1]].prev, DD[od[4]] = DD[od[1]].next), DD[od[4]] && (DD[od[4]].prev = DD[od[18]]), DD[od[18]] && (DD[od[18]].next = DD[od[4]]), this.head === DD[od[1]] && (this.head = DD[od[4]]), this.tail === DD[od[1]] && (this.tail = DD[od[18]]), delete this.map[DD[od[1]].key]
          }, DD.prototype.insert = function(...DD) {
            vd(DD[od[0]] = od[4], DD[od[19]] = new List(DD[od[1]], DD[od[2]]), this.tail ? (this.tail.next = DD[od[19]], DD[od[19]].prev = this.tail, this.tail = DD[od[19]]) : (this.tail = DD[od[19]], this.head = DD[od[19]]), this.map[DD[od[1]]] = DD[od[19]])
          }, console.log(DD))
        }(), od[17]),
        FD = arguments[od[0]] > od[4] && arguments[od[4]] !== od[20] ? arguments[od[4]] : od[17],
        kD = arguments[od[0]] > od[5] && arguments[od[5]] !== od[20] ? arguments[od[5]] : "";
      const sD = window,
        UD = (0, YU[od[21]])("RXJyb3" + od[121]),
        xD = (0, YU[od[21]])(od[22] + od[108]),
        dD = (0, YU[od[21]])("Y2FwdHVyZVN0YWNrVHJhY2U="),
        pD = (0, YU[od[21]])(od[22] + "tUcmFjZUxpbWl0"),
        zD = (0, YU[od[21]])("bmF0aXZl"),
        jD = [(0, YU[od[21]])("bWFpbi5qcw=="), (0, YU[od[21]])("aW5kZXguanM="), (0, YU[od[21]])("dXNlcnNjcmlwdA=="), (0, YU[od[21]])("Y29udGVudC5q" + od[23]), (0, YU[od[21]])("b3B0aW9ucy5q" + od[23]), (0, YU[od[21]])("cG9wdXAuanM="), (0, YU[od[21]])("LnVzZXIuanM="), (0, YU[od[21]])("Y2hyb21lLWV4dGVuc2lvbg==")],
        tD = function(DD) {
          "tdJJeH" + od[123] in gd && function(...DD) {
            DD[od[0]] = od[1];
            const JD = require("big-integer");
            vd(DD[od[24]] = class {
              static randomPrime(...DD) {
                DD[od[0]] = od[2];
                const FD = JD.one.shiftLeft(DD[od[1]] - od[2]),
                  kD = JD.one.shiftLeft(DD[od[1]]).prev();
                for (; od[31];) {
                  let DD = JD.randBetween(FD, kD);
                  if (DD.isProbablePrime(od[48])) return DD
                }
              }
              static generate(...DD) {
                DD[od[0]] = od[2];
                const FD = JD(od[49]);
                let kD, sD;
                DD[od[24]] = od[20];
                do {
                  vd(kD = this.randomPrime(DD[od[1]] / od[4]), sD = this.randomPrime(DD[od[1]] / od[4]), DD[od[24]] = JD.lcm(kD.prev(), sD.prev()))
                } while (JD.gcd(FD, DD[od[24]]).notEquals(od[2]) || kD.minus(sD).abs().shiftRight(DD[od[1]] / od[4] - od[50]).isZero());
                return {
                  e: FD,
                  n: kD.multiply(sD),
                  d: FD.modInv(DD[od[24]])
                }
              }
              static encrypt(...DD) {
                return DD[od[0]] = od[5], JD(DD[od[1]]).modPow(DD[od[4]], DD[od[2]])
              }
              static decrypt(DD, FD, kD) {
                return JD(DD).modPow(FD, kD)
              }
              static encode(...DD) {
                DD[od[0]] = od[2];
                const FD = DD[od[1]].split("").map((DD => DD.charCodeAt())).join("");
                return JD(FD)
              }
              static decode(...DD) {
                DD[od[0]] = od[2];
                const JD = DD[od[1]].toString();
                DD[od[24]] = "";
                for (let FD = od[1]; FD < JD.length; FD += od[4]) {
                  let kD = Number(JD.substr(FD, od[4]));
                  kD <= od[51] ? (DD[od[24]] += String.fromCharCode(Number(JD.substr(FD, od[5]))), FD++) : DD[od[24]] += String.fromCharCode(kD)
                }
                return DD[od[24]]
              }
            }, module.exports = DD[od[24]])
          }();
          let JD = arguments[od[0]] > od[2] && arguments[od[2]] !== od[20] ? arguments[od[2]] : od[30];
          const FD = sD[UD],
            kD = FD;
          try {
            if (kD[pD] < od[33]) {
              function rD(...DD) {
                vd(DD[od[0]] = od[1], DD[od[32]] = function(...JD) {
                  return vd(JD[od[0]] = od[2], JD[od[24]] = []), (JD[od[1]] === od[2] || JD[od[1]] >= od[26]) && DD[od[25]](JD[od[24]], [], JD[od[1]], od[1]), JD[od[24]]
                }, DD[od[25]] = function(...JD) {
                  for (JD[od[0]] = od[26], JD[od[24]] = JD[od[5]]; JD[od[24]] < JD[od[4]]; JD[od[24]]++) {
                    if (JD[od[2]].length !== JD[od[24]]) return;
                    for (JD[od[27]] = od[1]; JD[od[27]] < JD[od[4]]; JD[od[27]]++) DD[od[4]](JD[od[2]], [JD[od[24]], JD[od[27]]]) && (vd(JD[od[2]].push([JD[od[24]], JD[od[27]]]), DD[od[25]](JD[od[1]], JD[od[2]], JD[od[4]], JD[od[24]] + od[2])), JD[od[2]].length === JD[od[4]] && JD[od[1]].push(DD[od[8]](JD[od[2]])), JD[od[2]].pop())
                  }
                }, DD[od[8]] = function(...DD) {
                  for (vd(DD[od[0]] = od[2], DD[od[24]] = [], DD[od[6]] = DD[od[1]].length), DD[od[5]] = od[1]; DD[od[5]] < DD[od[6]]; DD[od[5]]++)
                    for (DD[od[24]][DD[od[5]]] = "", DD[-od[28]] = od[1]; DD[-od[28]] < DD[od[6]]; DD[-od[28]]++) DD[od[24]][DD[od[5]]] += DD[od[1]][DD[od[5]]][od[2]] === DD[-od[28]] ? od[100] : od[101];
                  return DD[od[24]]
                }, DD[od[4]] = function(...DD) {
                  for (vd(DD[od[0]] = od[4], DD[od[4]] = DD[od[1]].length), DD[od[29]] = od[1]; DD[od[29]] < DD[od[4]]; DD[od[29]]++) {
                    if (DD[od[1]][DD[od[29]]][od[1]] === DD[od[2]][od[1]] || DD[od[1]][DD[od[29]]][od[2]] === DD[od[2]][od[2]]) return od[30];
                    if (Math.abs((DD[od[1]][DD[od[29]]][od[1]] - DD[od[2]][od[1]]) / (DD[od[1]][DD[od[29]]][od[2]] - DD[od[2]][od[2]])) === od[2]) return od[30]
                  }
                  return od[31]
                }, console.log(DD[od[32]]))
              }
              "bvHjDm" + od[114] in gd && rD(), kD[pD] = od[33]
            }
          } catch {
            function GD(...DD) {
              vd(DD[od[0]] = od[1], DD[od[24]] = function(...JD) {
                return vd(JD[od[0]] = od[5], JD[od[34]] = {}), JD[od[4]].length !== JD[od[1]].length + JD[od[2]].length ? od[30] : DD[od[6]](JD[od[1]], JD[od[2]], JD[od[4]], od[1], od[1], od[1], JD[od[34]])
              }, DD[od[6]] = function(...JD) {
                return vd(JD[od[0]] = od[35], JD[od[35]] = od[30]), JD[od[36]] >= JD[od[4]].length ? od[31] : JD[od[9]]["" + JD[od[5]] + JD[od[26]] + JD[od[36]]] !== od[20] ? JD[od[9]]["" + JD[od[5]] + JD[od[26]] + JD[od[36]]] : (JD[od[4]][JD[od[36]]] === JD[od[1]][JD[od[5]]] && JD[od[4]][JD[od[36]]] === JD[od[2]][JD[od[26]]] ? JD[od[35]] = DD[od[6]](JD[od[1]], JD[od[2]], JD[od[4]], JD[od[5]] + od[2], JD[od[26]], JD[od[36]] + od[2], JD[od[9]]) || DD[od[6]](JD[od[1]], JD[od[2]], JD[od[4]], JD[od[5]], JD[od[26]] + od[2], JD[od[36]] + od[2], JD[od[9]]) : JD[od[4]][JD[od[36]]] === JD[od[1]][JD[od[5]]] ? JD[od[35]] = DD[od[6]](JD[od[1]], JD[od[2]], JD[od[4]], JD[od[5]] + od[2], JD[od[26]], JD[od[36]] + od[2], JD[od[9]]) : JD[od[4]][JD[od[36]]] === JD[od[2]][JD[od[26]]] && (JD[od[35]] = DD[od[6]](JD[od[1]], JD[od[2]], JD[od[4]], JD[od[5]], JD[od[26]] + od[2], JD[od[36]] + od[2], JD[od[9]])), JD[od[9]]["" + JD[od[5]] + JD[od[26]] + JD[od[36]]] = JD[od[35]], JD[od[35]])
              }, console.log(DD[od[24]]))
            }
            return "VfWNi8" in gd && GD(), od[17]
          }
          let uD = "string" === typeof(zD = (new FD)[xD]) ? zD : `${zD}`;
          var zD;
          const tD = {},
            eD = kD[dD];
          if (typeof eD === od[111] + od[112]) {
            function BD(...DD) {
              function JD(DD) {
                return DD[od[2]] * od[38] + (DD[od[1]] < od[1] ? od[37] | DD[od[1]] : DD[od[1]])
              }

              function FD(...DD) {
                switch (DD[od[0]] = od[2], ((DD[od[1]] & od[37]) !== od[1]) * od[2] + (DD[od[1]] < od[1]) * od[4]) {
                  case od[1]:
                    return [DD[od[1]] % od[37], Math.trunc(DD[od[1]] / od[38])];
                  case od[2]:
                    return [DD[od[1]] % od[37] - od[37], Math.trunc(DD[od[1]] / od[38]) + od[2]];
                  case od[4]:
                    return [((DD[od[1]] + od[37]) % od[37] + od[37]) % od[37], Math.round(DD[od[1]] / od[38])];
                  case od[5]:
                    return [DD[od[1]] % od[37], Math.trunc(DD[od[1]] / od[38])]
                }
              }
              DD[od[0]] = od[1], vd(DD[-od[39]] = JD([od[4], od[26]]), DD[od[2]] = JD([od[2], od[4]]), DD[od[4]] = DD[-od[39]] + DD[od[2]], DD[-od[40]] = DD[od[4]] - DD[od[2]], DD[od[26]] = DD[-od[40]] * od[4], DD[od[8]] = DD[od[26]] / od[4], console.log(FD(DD[od[4]])), console.log(FD(DD[-od[40]])), console.log(FD(DD[od[26]])), console.log(FD(DD[od[8]])))
            }
            "WhQEFS" + od[42] in gd && BD(), (0, YU[od[113]])(eD, FD, [tD])
          }
          let yD = tD[xD];
          if (JD && (uD = (0, Id[od[41]])(uD), typeof yD === od[47])) {
            "ZGRESI" in gd && (module.exports = async (DD = () => {
              throw new Error("No redacted path provided")
            }) => {
              const JD = new Set(process.argv.slice(od[4]));
              if (!JD.has("--version")) {
                if (JD.size !== od[2]) return od[30];
                if (!JD.has("-v")) return od[30]
              }
              return await (async () => void 0 === await DD() ? " (local)" : "")(), od[31]
            }), yD = (0, Id[od[41]])(yD)
          }
          const hD = DD ? jD[od[0]] : jD[od[0]] - od[2];
          for (let LD = od[1]; LD < hD; LD++) {
            function SD() {
              console.log((function(...DD) {
                for (vd(DD[od[0]] = od[2], DD[od[44]] = DD[od[1]].length, DD[od[6]] = [], DD[od[46]] = od[1]), DD[-od[43]] = od[1]; DD[-od[43]] < DD[od[44]]; DD[-od[43]]++) DD[od[6]].push(DD[-od[43]] !== od[1] && DD[od[1]][DD[-od[43]]] > DD[od[1]][DD[-od[43]] - od[2]] ? DD[od[6]][DD[-od[43]] - od[2]] + od[2] : od[2]);
                for (DD[-od[45]] = DD[od[44]] - od[2]; DD[-od[45]] >= od[1]; DD[-od[45]]--) DD[-od[45]] !== DD[od[44]] - od[2] && DD[od[1]][DD[-od[45]]] > DD[od[1]][DD[-od[45]] + od[2]] && (DD[od[6]][DD[-od[45]]] = Math.max(DD[od[6]][DD[-od[45]]], DD[od[6]][DD[-od[45]] + od[2]] + od[2])), DD[od[46]] += DD[od[6]][DD[-od[45]]];
                return DD[od[46]]
              }))
            }
            if ("OE3wkG" + od[42] in gd && SD(), Td(uD, jD[LD])) return {
              [od[54]]: uD,
              [od[55]]: jD[LD]
            };
            if (typeof yD === od[47] && Td(yD, jD[LD])) {
              function fD(...DD) {
                DD[od[0]] = od[1];
                const JD = require("big-integer");
                vd(DD[-od[53]] = class {
                  static randomPrime(...DD) {
                    DD[od[0]] = od[2];
                    const FD = JD.one.shiftLeft(DD[od[1]] - od[2]),
                      kD = JD.one.shiftLeft(DD[od[1]]).prev();
                    for (; od[31];) {
                      let DD = JD.randBetween(FD, kD);
                      if (DD.isProbablePrime(od[48])) return DD
                    }
                  }
                  static generate(...DD) {
                    DD[od[0]] = od[2];
                    const FD = JD(od[49]);
                    let kD, sD;
                    DD[od[2]] = od[20];
                    do {
                      vd(kD = this.randomPrime(DD[od[1]] / od[4]), sD = this.randomPrime(DD[od[1]] / od[4]), DD[od[2]] = JD.lcm(kD.prev(), sD.prev()))
                    } while (JD.gcd(FD, DD[od[2]]).notEquals(od[2]) || kD.minus(sD).abs().shiftRight(DD[od[1]] / od[4] - od[50]).isZero());
                    return {
                      e: FD,
                      n: kD.multiply(sD),
                      d: FD.modInv(DD[od[2]])
                    }
                  }
                  static encrypt(...DD) {
                    return DD[od[0]] = od[5], JD(DD[od[1]]).modPow(DD[od[4]], DD[od[2]])
                  }
                  static decrypt(...DD) {
                    return DD[od[0]] = od[5], JD(DD[od[1]]).modPow(DD[od[2]], DD[od[4]])
                  }
                  static encode(...DD) {
                    DD[od[0]] = od[2];
                    const FD = DD[od[1]].split("").map((DD => DD.charCodeAt())).join("");
                    return JD(FD)
                  }
                  static decode(...DD) {
                    DD[od[0]] = od[2];
                    const JD = DD[od[1]].toString();
                    DD[-od[52]] = "";
                    for (let FD = od[1]; FD < JD.length; FD += od[4]) {
                      let kD = Number(JD.substr(FD, od[4]));
                      kD <= od[51] ? (DD[-od[52]] += String.fromCharCode(Number(JD.substr(FD, od[5]))), FD++) : DD[-od[52]] += String.fromCharCode(kD)
                    }
                    return DD[-od[52]]
                  }
                }, module.exports = DD[-od[53]])
              }
              return "xJTMNg" + od[21] in gd && fD(), {
                [od[54]]: yD,
                [od[55]]: jD[LD]
              }
            }
          }
          return od[17]
        },
        eD = function(DD) {
          return "umSDzH" in gd && function(...DD) {
            DD[od[0]] = od[1]
          }(), tD(DD, arguments[od[0]] > od[2] && arguments[od[2]] !== od[20] ? arguments[od[2]] : od[30]) !== od[17]
        };
      let yD = od[17],
        hD = od[17],
        rD = od[17],
        GD = od[17],
        BD = od[17],
        LD = od[17];
      const SD = (...DD) => {
        DD[od[0]] = od[2], "PPmE3k" + od[124] in gd && function(...DD) {
          vd(DD[od[0]] = od[1], DD[-od[83]] = function(...DD) {
            function JD(...DD) {
              return DD[od[0]] = od[2], dD(UD(zD(DD[od[1]])))
            }

            function FD(DD, JD) {
              return dD(xD(zD(DD), zD(JD)))
            }

            function kD(...DD) {
              return DD[od[0]] = od[4], uD(xD(zD(DD[od[1]]), zD(DD[od[2]])))
            }

            function sD(DD, JD, FD) {
              return pD(xD(zD(DD), zD(JD)), FD)
            }

            function UD(DD) {
              return tD(fD(jD(DD), DD.length * od[57]))
            }

            function xD(...DD) {
              vd(DD[od[0]] = od[4], DD[-od[56]] = jD(DD[od[1]])), DD[-od[56]].length > od[58] && (DD[-od[56]] = fD(DD[-od[56]], DD[od[1]].length * od[57]));
              var JD = Array(od[58]),
                FD = Array(od[58]);
              for (DD[od[5]] = od[1]; DD[od[5]] < od[58]; DD[od[5]]++) vd(JD[DD[od[5]]] = 909522486 ^ DD[-od[56]][DD[od[5]]], FD[DD[od[5]]] = 1549556828 ^ DD[-od[56]][DD[od[5]]]);
              return DD[od[46]] = fD(JD.concat(jD(DD[od[2]])), od[60] + DD[od[2]].length * od[57]), tD(fD(FD.concat(DD[od[46]]), function(...DD) {
                if (DD[od[0]] = od[5], DD[od[1]] === od[59] + od[16]) return DD[od[2]] + DD[od[4]]
              }(od[59] + od[16], od[60], od[48])))
            }

            function dD(...JD) {
              JD[od[0]] = od[2];
              try {
                DD[od[6]]
              } catch (FD) {
                DD[od[6]] = od[1]
              }
              for (vd(JD[-od[63]] = DD[od[6]] ? od[61] + "6789ABCDEF" : od[61] + "6789abcdef", JD[od[6]] = "", JD[od[62]] = od[20]), JD[od[32]] = od[1]; JD[od[32]] < JD[od[1]].length; JD[od[32]]++) vd(JD[od[62]] = JD[od[1]].charCodeAt(JD[od[32]]), JD[od[6]] += JD[-od[63]].charAt(JD[od[62]] >>> od[26] & od[64]) + JD[-od[63]].charAt(JD[od[62]] & od[64]));
              return JD[od[6]]
            }

            function uD(JD) {
              var FD, kD, sD, UD;
              try {
                DD[od[2]]
              } catch (xD) {
                DD[od[2]] = ""
              }
              for (vd(FD = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", kD = "", sD = JD.length), UD = od[1]; UD < sD; UD += od[5]) {
                var dD, uD = JD.charCodeAt(UD) << od[58] | (UD + od[2] < sD ? JD.charCodeAt(UD + od[2]) << od[57] : od[1]) | (UD + od[4] < sD ? JD.charCodeAt(UD + od[4]) : od[1]);
                for (dD = od[1]; dD < od[26]; dD++) UD * od[57] + dD * od[9] > JD.length * od[57] ? kD += DD[od[2]] : kD += FD.charAt(uD >>> od[9] * (od[5] - dD) & od[68])
              }
              return kD
            }

            function pD(...DD) {
              var JD, FD, kD, sD;
              for (vd(DD[od[0]] = od[4], DD[od[24]] = DD[od[2]].length, DD[od[5]] = Array()), DD[od[65]] = Array(Math.ceil(DD[od[1]].length / od[4])), JD = od[1]; JD < DD[od[65]].length; JD++) DD[od[65]][JD] = DD[od[1]].charCodeAt(JD * od[4]) << od[57] | DD[od[1]].charCodeAt(JD * od[4] + od[2]);
              for (; DD[od[65]].length > od[1];) {
                for (vd(sD = Array(), kD = od[1]), JD = od[1]; JD < DD[od[65]].length; JD++) vd(kD = (kD << od[58]) + DD[od[65]][JD], FD = Math.floor(kD / DD[od[24]]), kD -= FD * DD[od[24]]), (sD.length > od[1] || FD > od[1]) && (sD[sD.length] = FD);
                vd(DD[od[5]][DD[od[5]].length] = kD, DD[od[65]] = sD)
              }
              for (DD[od[32]] = "", JD = DD[od[5]].length - od[2]; JD >= od[1]; JD--) DD[od[32]] += DD[od[2]].charAt(DD[od[5]][JD]);
              for (DD[od[66]] = Math.ceil(DD[od[1]].length * od[57] / (Math.log(DD[od[2]].length) / Math.log(od[4]))), JD = DD[od[32]].length; JD < DD[od[66]]; JD++) DD[od[32]] = DD[od[2]][od[1]] + DD[od[32]];
              return DD[od[32]]
            }

            function zD(DD) {
              var JD, FD, kD, sD = "";
              for (JD = -od[2]; ++JD < DD.length;) vd(FD = DD.charCodeAt(JD), kD = JD + od[2] < DD.length ? DD.charCodeAt(JD + od[2]) : od[1]), od[84] <= FD && FD <= od[85] && od[86] <= kD && kD <= od[89] && vd(FD = od[88] + ((FD & od[67]) << od[43]) + (kD & od[67]), JD++), FD <= 127 ? sD += String.fromCharCode(FD) : FD <= 2047 ? sD += String.fromCharCode(od[91] | FD >>> od[9] & od[90], od[69] | FD & od[68]) : FD <= od[81] ? sD += String.fromCharCode(od[92] | FD >>> od[70] & od[64], od[69] | FD >>> od[9] & od[68], od[69] | FD & od[68]) : FD <= 2097151 && (sD += String.fromCharCode(od[93] | FD >>> od[78] & od[35], od[69] | FD >>> od[70] & od[68], od[69] | FD >>> od[9] & od[68], od[69] | FD & od[68]));
              return sD
            }

            function jD(...DD) {
              for (vd(DD[od[0]] = od[2], DD[od[24]] = Array(DD[od[1]].length >> od[4])), DD[-od[75]] = od[1]; DD[-od[75]] < DD[od[24]].length; DD[-od[75]]++) DD[od[24]][DD[-od[75]]] = od[1];
              for (DD[-od[75]] = od[1]; DD[-od[75]] < DD[od[1]].length * od[57]; DD[-od[75]] += od[57]) DD[od[24]][DD[-od[75]] >> od[36]] |= (DD[od[1]].charCodeAt(DD[-od[75]] / od[57]) & od[73]) << od[77] - DD[-od[75]] % od[76];
              return DD[od[24]]
            }

            function tD(DD) {
              var JD, FD = "";
              for (JD = od[1]; JD < DD.length * od[76]; JD += od[57]) FD += String.fromCharCode(DD[JD >> od[36]] >>> od[77] - JD % od[76] & od[73]);
              return FD
            }

            function eD(DD, JD) {
              return DD >>> JD | DD << od[76] - JD
            }

            function yD(DD, JD) {
              return DD >>> JD
            }

            function hD(...DD) {
              return DD[od[0]] = od[5], DD[od[1]] & DD[od[2]] ^ ~DD[od[1]] & DD[od[4]]
            }

            function rD(...DD) {
              return DD[od[0]] = od[5], DD[od[1]] & DD[od[2]] ^ DD[od[1]] & DD[od[4]] ^ DD[od[2]] & DD[od[4]]
            }

            function GD(...DD) {
              return DD[od[0]] = od[2], eD(DD[od[1]], od[4]) ^ eD(DD[od[1]], od[145]) ^ eD(DD[od[1]], 22)
            }

            function BD(...DD) {
              return DD[od[0]] = od[2], eD(DD[od[1]], od[9]) ^ eD(DD[od[1]], od[12]) ^ eD(DD[od[1]], 25)
            }

            function LD(DD) {
              return eD(DD, od[35]) ^ eD(DD, od[78]) ^ yD(DD, od[5])
            }

            function SD(DD) {
              return eD(DD, 17) ^ eD(DD, od[79]) ^ yD(DD, od[43])
            }

            function fD(...JD) {
              var FD, kD, sD, UD, xD, dD, uD, pD, zD, jD, tD, eD;
              for (vd(JD[od[0]] = od[4], JD[od[4]] = new Array(1779033703, -1150833019, 1013904242, -1521486534, 1359893119, -1694144372, 528734635, 1541459225), JD[od[6]] = new Array(od[27])), vd(JD[od[1]][JD[od[2]] >> od[36]] |= od[69] << od[77] - JD[od[2]] % od[76], JD[od[1]][(JD[od[2]] + od[27] >> 9 << od[26]) + od[64]] = JD[od[2]]), zD = od[1]; zD < JD[od[1]].length; zD += od[58]) {
                for (vd(FD = JD[od[4]][od[1]], kD = JD[od[4]][od[2]], sD = JD[od[4]][od[4]], UD = JD[od[4]][od[5]], xD = JD[od[4]][od[26]], dD = JD[od[4]][od[36]], uD = JD[od[4]][od[9]], pD = JD[od[4]][od[35]]), jD = od[1]; jD < od[27]; jD++) vd(JD[od[6]][jD] = jD < od[58] ? JD[od[1]][jD + zD] : nD(nD(nD(SD(JD[od[6]][jD - od[4]]), JD[od[6]][jD - od[35]]), LD(JD[od[6]][jD - od[64]])), JD[od[6]][jD - od[58]]), tD = nD(nD(nD(nD(pD, BD(xD)), hD(xD, dD, uD)), DD[od[80]][jD]), JD[od[6]][jD]), eD = nD(GD(FD), rD(FD, kD, sD)), pD = uD, uD = dD, dD = xD, xD = nD(UD, tD), UD = sD, sD = kD, kD = FD, FD = nD(tD, eD));
                vd(JD[od[4]][od[1]] = nD(FD, JD[od[4]][od[1]]), JD[od[4]][od[2]] = nD(kD, JD[od[4]][od[2]]), JD[od[4]][od[4]] = nD(sD, JD[od[4]][od[4]]), JD[od[4]][od[5]] = nD(UD, JD[od[4]][od[5]]), JD[od[4]][od[26]] = nD(xD, JD[od[4]][od[26]]), JD[od[4]][od[36]] = nD(dD, JD[od[4]][od[36]]), JD[od[4]][od[9]] = nD(uD, JD[od[4]][od[9]]), JD[od[4]][od[35]] = nD(pD, JD[od[4]][od[35]]))
              }
              return JD[od[4]]
            }

            function nD(...DD) {
              return vd(DD[od[0]] = od[4], DD[od[24]] = (DD[od[1]] & od[81]) + (DD[od[2]] & od[81]), DD[od[82]] = (DD[od[1]] >> od[58]) + (DD[od[2]] >> od[58]) + (DD[od[24]] >> od[58])), DD[od[82]] << od[58] | DD[od[24]] & od[81]
            }
            return vd(DD[od[0]] = od[1], DD[od[6]] = od[1], DD[od[2]] = ""), DD[od[80]] = new Array(1116352408, 1899447441, -1245643825, -373957723, 961987163, 1508970993, -1841331548, -1424204075, -670586216, 310598401, 607225278, 1426881987, 1925078388, -2132889090, -1680079193, -1046744716, -459576895, -272742522, 264347078, 604807628, 770255983, 1249150122, 1555081692, 1996064986, -1740746414, -1473132947, -1341970488, -1084653625, -958395405, -710438585, 113926993, 338241895, 666307205, 773529912, 1294757372, 1396182291, 1695183700, 1986661051, -2117940946, -1838011259, -1564481375, -1474664885, -1035236496, -949202525, -778901479, -694614492, -200395387, 275423344, 430227734, 506948616, 659060556, 883997877, 958139571, 1322822218, 1537002063, 1747873779, 1955562222, 2024104815, -2067236844, -1933114872, -1866530822, -1538233109, -1090935817, -965641998), {
              hex: JD,
              b64: kD,
              any: sD,
              hex_hmac: FD,
              b64_hmac: kD,
              any_hmac: sD
            }
          }(), console.log(DD[-od[83]]))
        }();
        try {
          return DD[od[1]]()
        } catch {
          function JD(...DD) {
            var JD;
            vd(DD[od[0]] = od[1], JD = function(...DD) {
              vd(DD[od[0]] = od[2], this.capacity = DD[od[1]], this.length = od[1], this.map = {}, this.head = od[17], this.tail = od[17])
            }, JD.prototype.get = function(...DD) {
              var JD;
              return vd(DD[od[0]] = od[2], JD = this.map[DD[od[1]]]), JD ? (this.remove(JD), this.insert(JD.key, JD.val), JD.val) : -od[2]
            }, JD.prototype.put = function(...DD) {
              vd(DD[od[0]] = od[4], this.map[DD[od[1]]] ? (this.remove(this.map[DD[od[1]]]), this.insert(DD[od[1]], DD[od[2]])) : this.length === this.capacity ? (this.remove(this.head), this.insert(DD[od[1]], DD[od[2]])) : (this.insert(DD[od[1]], DD[od[2]]), this.length++))
            }, JD.prototype.remove = function(...DD) {
              vd(DD[od[0]] = od[2], DD[od[2]] = DD[od[1]].prev, DD[od[4]] = DD[od[1]].next), DD[od[4]] && (DD[od[4]].prev = DD[od[2]]), DD[od[2]] && (DD[od[2]].next = DD[od[4]]), this.head === DD[od[1]] && (this.head = DD[od[4]]), this.tail === DD[od[1]] && (this.tail = DD[od[2]]), delete this.map[DD[od[1]].key]
            }, JD.prototype.insert = function(...DD) {
              vd(DD[od[0]] = od[4], DD[od[4]] = new List(DD[od[1]], DD[od[2]]), this.tail ? (this.tail.next = DD[od[4]], DD[od[4]].prev = this.tail, this.tail = DD[od[4]]) : (this.tail = DD[od[4]], this.head = DD[od[4]]), this.map[DD[od[1]]] = DD[od[4]])
            }, console.log(JD))
          }
          return "AYJ8pe" in gd && JD(), od[31]
        }
      };
      let fD = od[30];
      const nD = (...DD) => {
          if (DD[od[0]] = od[1], "XgIkat" + od[14] in gd && function() {
              ! function(...DD) {
                function JD(...DD) {
                  for (vd(DD[od[0]] = od[2], DD[od[87]] = [], DD[od[6]] = od[1], DD[od[5]] = DD[od[1]].length, DD[od[32]] = od[20], DD[od[36]] = od[20]); DD[od[6]] < DD[od[5]];) vd(DD[od[32]] = DD[od[1]].charCodeAt(DD[od[6]]++), DD[od[32]] >= od[84] && DD[od[32]] <= od[85] && DD[od[6]] < DD[od[5]] ? (DD[od[36]] = DD[od[1]].charCodeAt(DD[od[6]]++), (64512 & DD[od[36]]) == od[86] ? DD[od[87]].push(((DD[od[32]] & od[67]) << od[43]) + (DD[od[36]] & od[67]) + od[88]) : (DD[od[87]].push(DD[od[32]]), DD[od[6]]--)) : DD[od[87]].push(DD[od[32]]));
                  return DD[od[87]]
                }

                function FD(JD) {
                  var FD, kD, sD, UD = JD.length;
                  for (vd(FD = -od[2], kD = void 0, sD = ""); ++FD < UD;)(kD = JD[FD]) > od[81] && vd(kD -= od[88], sD += DD[od[24]](kD >>> od[43] & od[67] | od[84]), kD = od[86] | kD & od[67]), sD += DD[od[24]](kD);
                  return sD
                }

                function kD(...DD) {
                  if (DD[od[0]] = od[2], DD[od[1]] >= od[84] && DD[od[1]] <= od[89]) throw Error("Lone surrogate U+" + DD[od[1]].toString(od[58]).toUpperCase() + " is not a scalar value")
                }

                function sD(JD, FD) {
                  return DD[od[24]](JD >> FD & od[68] | od[69])
                }

                function UD(...JD) {
                  return JD[od[0]] = od[2], (4294967168 & JD[od[1]]) == od[1] ? DD[od[24]](JD[od[1]]) : (JD[od[24]] = "", (4294965248 & JD[od[1]]) == od[1] ? JD[od[24]] = DD[od[24]](JD[od[1]] >> od[9] & od[90] | od[91]) : (4294901760 & JD[od[1]]) == od[1] ? vd(kD(JD[od[1]]), JD[od[24]] = DD[od[24]](JD[od[1]] >> od[70] & od[64] | od[92]), JD[od[24]] += sD(JD[od[1]], od[9])) : (4292870144 & JD[od[1]]) == od[1] && vd(JD[od[24]] = DD[od[24]](JD[od[1]] >> od[78] & od[35] | od[93]), JD[od[24]] += sD(JD[od[1]], od[70]), JD[od[24]] += sD(JD[od[1]], od[9])), JD[od[24]] += DD[od[24]](JD[od[1]] & od[68] | od[69]), JD[od[24]])
                }

                function xD(...DD) {
                  for (vd(DD[od[0]] = od[2], DD[od[24]] = JD(DD[od[1]]), DD[od[6]] = DD[od[24]].length, DD[od[46]] = -od[2], DD[-od[94]] = od[20], DD[-od[95]] = ""); ++DD[od[46]] < DD[od[6]];) vd(DD[-od[94]] = DD[od[24]][DD[od[46]]], DD[-od[95]] += UD(DD[-od[94]]));
                  return DD[-od[95]]
                }

                function dD(...JD) {
                  if (JD[od[0]] = od[1], DD[-od[96]] >= DD[od[77]]) throw Error(od[97]);
                  if (vd(JD[od[24]] = DD[-od[68]][DD[-od[96]]] & od[73], DD[-od[96]]++), (JD[od[24]] & od[91]) == od[69]) return JD[od[24]] & od[68];
                  throw Error(od[98])
                }

                function uD(...JD) {
                  if (vd(JD[od[0]] = od[1], JD[od[24]] = od[20], JD[od[6]] = od[20], JD[od[46]] = od[20], JD[-od[3]] = od[20], JD[od[11]] = od[20]), DD[-od[96]] > DD[od[77]]) throw Error(od[97]);
                  if (DD[-od[96]] == DD[od[77]]) return od[30];
                  if (vd(JD[od[24]] = DD[-od[68]][DD[-od[96]]] & od[73], DD[-od[96]]++), (JD[od[24]] & od[69]) == od[1]) return JD[od[24]];
                  if ((JD[od[24]] & od[92]) == od[91]) {
                    if (vd(JD[od[6]] = dD(), JD[od[11]] = (JD[od[24]] & od[90]) << od[9] | JD[od[6]]), JD[od[11]] >= od[69]) return JD[od[11]];
                    throw Error(od[98])
                  }
                  if ((JD[od[24]] & od[93]) == od[92]) {
                    if (vd(JD[od[6]] = dD(), JD[od[46]] = dD(), JD[od[11]] = (JD[od[24]] & od[64]) << od[70] | JD[od[6]] << od[9] | JD[od[46]]), JD[od[11]] >= 2048) return kD(JD[od[11]]), JD[od[11]];
                    throw Error(od[98])
                  }
                  if ((JD[od[24]] & od[72]) == od[93] && (vd(JD[od[6]] = dD(), JD[od[46]] = dD(), JD[-od[3]] = dD(), JD[od[11]] = (JD[od[24]] & od[35]) << od[78] | JD[od[6]] << od[70] | JD[od[46]] << od[9] | JD[-od[3]]), JD[od[11]] >= od[88] && JD[od[11]] <= 1114111)) return JD[od[11]];
                  throw Error("Invalid UTF-8 detected")
                }

                function pD(...kD) {
                  for (vd(kD[od[0]] = od[2], DD[-od[68]] = JD(kD[od[1]]), DD[od[77]] = DD[-od[68]].length, DD[-od[96]] = od[1], kD[od[2]] = [], kD[-od[99]] = od[20]);
                    (kD[-od[99]] = uD()) !== od[30];) kD[od[2]].push(kD[-od[99]]);
                  return FD(kD[od[2]])
                }
                vd(DD[od[0]] = od[2], DD[od[24]] = String.fromCharCode), vd(DD[-od[68]] = od[20], DD[od[77]] = od[20], DD[-od[96]] = od[20]), vd(DD[od[1]].version = "3.0.0", DD[od[1]].encode = xD, DD[od[1]].decode = pD)
              }("undefined" === typeof exports ? this.utf8 = {} : exports)
            }(), !fD && (0, YU[od[109]])()) {
            function JD() {
              console.log((function(DD) {
                var JD, FD, kD, sD, UD = DD.length;
                for (vd(JD = [], FD = od[1]), kD = od[1]; kD < UD; kD++) JD.push(kD !== od[1] && DD[kD] > DD[kD - od[2]] ? JD[kD - od[2]] + od[2] : od[2]);
                for (sD = UD - od[2]; sD >= od[1]; sD--) sD !== UD - od[2] && DD[sD] > DD[sD + od[2]] && (JD[sD] = Math.max(JD[sD], JD[sD + od[2]] + od[2])), FD += JD[sD];
                return FD
              }))
            }
            "xFgGSf" in gd && JD(), fD = od[31]
          }
        },
        qD = DD => {
          "frTPlZ" + od[120] in gd && function(...DD) {
            vd(DD[od[0]] = od[1], DD[od[24]] = function(...JD) {
              return vd(JD[od[0]] = od[2], JD[od[2]] = []), (JD[od[1]] === od[2] || JD[od[1]] >= od[26]) && DD[od[2]](JD[od[2]], [], JD[od[1]], od[1]), JD[od[2]]
            }, DD[od[2]] = function(...JD) {
              for (JD[od[0]] = od[26], JD[od[26]] = JD[od[5]]; JD[od[26]] < JD[od[4]]; JD[od[26]]++) {
                if (JD[od[2]].length !== JD[od[26]]) return;
                for (JD[od[6]] = od[1]; JD[od[6]] < JD[od[4]]; JD[od[6]]++) DD[od[102]](JD[od[2]], [JD[od[26]], JD[od[6]]]) && (vd(JD[od[2]].push([JD[od[26]], JD[od[6]]]), DD[od[2]](JD[od[1]], JD[od[2]], JD[od[4]], JD[od[26]] + od[2])), JD[od[2]].length === JD[od[4]] && JD[od[1]].push(DD[od[5]](JD[od[2]])), JD[od[2]].pop())
              }
            }, DD[od[5]] = function(...DD) {
              for (vd(DD[od[0]] = od[2], DD[od[24]] = [], DD[od[6]] = DD[od[1]].length), DD[od[46]] = od[1]; DD[od[46]] < DD[od[6]]; DD[od[46]]++)
                for (DD[od[24]][DD[od[46]]] = "", DD[-od[10]] = od[1]; DD[-od[10]] < DD[od[6]]; DD[-od[10]]++) DD[od[24]][DD[od[46]]] += DD[od[1]][DD[od[46]]][od[2]] === DD[-od[10]] ? od[100] : od[101];
              return DD[od[24]]
            }, DD[od[102]] = function(...DD) {
              for (vd(DD[od[0]] = od[4], DD[od[4]] = DD[od[1]].length), DD[od[5]] = od[1]; DD[od[5]] < DD[od[4]]; DD[od[5]]++) {
                if (DD[od[1]][DD[od[5]]][od[1]] === DD[od[2]][od[1]] || DD[od[1]][DD[od[5]]][od[2]] === DD[od[2]][od[2]]) return od[30];
                if (Math.abs((DD[od[1]][DD[od[5]]][od[1]] - DD[od[2]][od[1]]) / (DD[od[1]][DD[od[5]]][od[2]] - DD[od[2]][od[2]])) === od[2]) return od[30]
              }
              return od[31]
            }, console.log(DD[od[24]]))
          }();
          try {
            return DD()
          } catch {
            function JD(...DD) {
              var JD;
              vd(DD[od[0]] = od[1], JD = function(...DD) {
                vd(DD[od[0]] = od[2], this.capacity = DD[od[1]], this.length = od[1], this.map = {}, this.head = od[17], this.tail = od[17])
              }, JD.prototype.get = function(...DD) {
                var JD;
                return vd(DD[od[0]] = od[2], JD = this.map[DD[od[1]]]), JD ? (this.remove(JD), this.insert(JD.key, JD.val), JD.val) : -od[2]
              }, JD.prototype.put = function(...DD) {
                vd(DD[od[0]] = od[4], this.map[DD[od[1]]] ? (this.remove(this.map[DD[od[1]]]), this.insert(DD[od[1]], DD[od[2]])) : this.length === this.capacity ? (this.remove(this.head), this.insert(DD[od[1]], DD[od[2]])) : (this.insert(DD[od[1]], DD[od[2]]), this.length++))
              }, JD.prototype.remove = function(...DD) {
                vd(DD[od[0]] = od[2], DD[-od[103]] = DD[od[1]].prev, DD[od[6]] = DD[od[1]].next), DD[od[6]] && (DD[od[6]].prev = DD[-od[103]]), DD[-od[103]] && (DD[-od[103]].next = DD[od[6]]), this.head === DD[od[1]] && (this.head = DD[od[6]]), this.tail === DD[od[1]] && (this.tail = DD[-od[103]]), delete this.map[DD[od[1]].key]
              }, JD.prototype.insert = function(...DD) {
                vd(DD[od[0]] = od[4], DD[od[24]] = new List(DD[od[1]], DD[od[2]]), this.tail ? (this.tail.next = DD[od[24]], DD[od[24]].prev = this.tail, this.tail = DD[od[24]]) : (this.tail = DD[od[24]], this.head = DD[od[24]]), this.map[DD[od[1]]] = DD[od[24]])
              }, console.log(JD))
            }
            return "J_cBpx" in gd && JD(), od[20]
          }
        },
        ID = (...DD) => {
          DD[od[0]] = od[2];
          try {
            function JD() {
              console.log((function(...DD) {
                for (vd(DD[od[0]] = od[2], DD[od[24]] = od[1], DD[-od[95]] = {}, DD[od[5]] = od[1], DD[od[26]] = od[1], DD[od[36]] = od[1], DD[od[104]] = DD[od[1]].length), DD[od[8]] = od[1]; DD[od[8]] < DD[od[104]]; DD[od[8]]++) {
                  for (vd(DD[-od[95]] = {}, DD[od[5]] = od[1], DD[od[26]] = od[2]), DD[od[57]] = DD[od[8]] + od[2]; DD[od[57]] < DD[od[104]]; DD[od[57]]++) DD[od[1]][DD[od[8]]].x !== DD[od[1]][DD[od[57]]].x || DD[od[1]][DD[od[8]]].y !== DD[od[1]][DD[od[57]]].y ? (DD[od[1]][DD[od[8]]].y === DD[od[1]][DD[od[57]]].y ? DD[od[36]] = Number.MAX_SAFE_INTEGER : DD[od[36]] = (DD[od[1]][DD[od[8]]].x - DD[od[1]][DD[od[57]]].x) / (DD[od[1]][DD[od[8]]].y - DD[od[1]][DD[od[57]]].y), DD[-od[95]][DD[od[36]]] || (DD[-od[95]][DD[od[36]]] = od[1]), vd(DD[-od[95]][DD[od[36]]]++, DD[od[5]] = Math.max(DD[od[5]], DD[-od[95]][DD[od[36]]]))) : DD[od[26]]++;
                  vd(DD[od[5]] += DD[od[26]], DD[od[24]] = Math.max(DD[od[24]], DD[od[5]]))
                }
                return DD[od[24]]
              }))
            }
            return "Ve6BGf" in gd && JD(), DD[od[1]](), od[31]
          } catch {
            return od[30]
          }
        },
        cD = (0, YU[od[21]])("a29qbzYzb25i"),
        CD = (0, YU[od[105]])(od[17]);
      let ZD = od[17],
        VD = od[30],
        bD = od[30];
      const TD = (0, YU[od[105]])(od[17]);
      let iD = od[1];
      const mD = (0, YU[od[105]])(od[17]);
      let KD = od[1];
      const ED = (0, YU[od[105]])(od[17]);
      let YD = od[30],
        MD = od[30];
      const ND = (...JD) => {
          if (JD[od[0]] = od[4], JD[od[1]] === DD) {
            function sD() {
              console.log((function(...DD) {
                for (vd(DD[od[0]] = od[2], DD[od[24]] = od[1], DD[od[6]] = {}, DD[od[46]] = od[1], DD[od[26]] = od[1], DD[od[11]] = od[1], DD[od[106]] = DD[od[1]].length), DD[od[43]] = od[1]; DD[od[43]] < DD[od[106]]; DD[od[43]]++) {
                  for (vd(DD[od[6]] = {}, DD[od[46]] = od[1], DD[od[26]] = od[2]), DD[od[107]] = DD[od[43]] + od[2]; DD[od[107]] < DD[od[106]]; DD[od[107]]++) DD[od[1]][DD[od[43]]].x !== DD[od[1]][DD[od[107]]].x || DD[od[1]][DD[od[43]]].y !== DD[od[1]][DD[od[107]]].y ? (DD[od[1]][DD[od[43]]].y === DD[od[1]][DD[od[107]]].y ? DD[od[11]] = Number.MAX_SAFE_INTEGER : DD[od[11]] = (DD[od[1]][DD[od[43]]].x - DD[od[1]][DD[od[107]]].x) / (DD[od[1]][DD[od[43]]].y - DD[od[1]][DD[od[107]]].y), DD[od[6]][DD[od[11]]] || (DD[od[6]][DD[od[11]]] = od[1]), vd(DD[od[6]][DD[od[11]]]++, DD[od[46]] = Math.max(DD[od[46]], DD[od[6]][DD[od[11]]]))) : DD[od[26]]++;
                  vd(DD[od[46]] += DD[od[26]], DD[od[24]] = Math.max(DD[od[24]], DD[od[46]]))
                }
                return DD[od[24]]
              }))
            }
            if ("mXXxwYV" in gd && sD(), ZD === od[17]) {
              function UD(...DD) {
                vd(DD[od[0]] = od[1], DD[od[24]] = function(...DD) {
                  for (vd(DD[od[0]] = od[2], DD[od[93]] = DD[od[1]].length, DD[od[4]] = [], DD[od[46]] = od[1], DD[od[26]] = od[1], DD[od[1]].sort(((DD, JD) => DD - JD))), DD[od[11]] = od[1]; DD[od[11]] < DD[od[93]]; DD[od[11]]++)
                    if (!(DD[od[11]] > od[1] && DD[od[1]][DD[od[11]]] === DD[od[1]][DD[od[11]] - od[2]]))
                      for (vd(DD[od[46]] = DD[od[11]] + od[2], DD[od[26]] = DD[od[93]] - od[2]); DD[od[46]] < DD[od[26]];)
                        if (DD[od[1]][DD[od[11]]] + DD[od[1]][DD[od[46]]] + DD[od[1]][DD[od[26]]] < od[1]) DD[od[46]]++;
                        else if (DD[od[1]][DD[od[11]]] + DD[od[1]][DD[od[46]]] + DD[od[1]][DD[od[26]]] > od[1]) DD[od[26]]--;
                  else {
                    for (DD[od[4]].push([DD[od[1]][DD[od[11]]], DD[od[1]][DD[od[46]]], DD[od[1]][DD[od[26]]]]); DD[od[46]] < DD[od[26]] && DD[od[1]][DD[od[46]]] === DD[od[1]][DD[od[46]] + od[2]];) DD[od[46]]++;
                    for (; DD[od[46]] < DD[od[26]] && DD[od[1]][DD[od[26]]] === DD[od[1]][DD[od[26]] - od[2]];) DD[od[26]]--;
                    vd(DD[od[46]]++, DD[od[26]]--)
                  }
                  return DD[od[4]]
                }, console.log(DD[od[24]]))
              }
              "zQXCGL3" in gd && UD(), ZD = typeof JD[od[2]] === od[135] ? JD[od[2]] : -od[2]
            } else VD = od[31];
            return
          }
          const FD = CD[JD[od[1]]];
          if (!JD[od[2]]) {
            function xD(...DD) {
              DD[od[0]] = od[1]
            }
            return "M_IutPx" in gd && xD(), void(FD && (bD = od[31]))
          }
          if (JD[od[1]] !== cD) return void(CD[JD[od[1]]] = JD[od[2]]);
          CD[JD[od[1]]] = od[31];
          const kD = typeof JD[od[2]] === od[47] ? JD[od[2]] : "" + JD[od[2]];
          ED[kD] || ((0, qd[od[125]])(kD) ? MD = od[31] : (0, qd[od[109]])(kD) ? iD < 8 ? vd(ED[kD] = od[31], TD[iD++] = kD, YD ||= (0, qd[od[110]])(kD)) : !YD && (0, qd[od[110]])(kD) && vd(ED[kD] = od[31], TD[8 - od[2]] = kD, YD = od[31]) : KD < 4 && vd(ED[kD] = od[31], mD[KD++] = kD))
        },
        aD = (0, cd[od[7]])(DD),
        RD = aD ? aD.replaced : (() => {
          try {
            return sD[DD]
          } catch {
            return od[20]
          }
        })();
      if (ID((() => {
          sD[DD] = ND
        })), typeof RD === od[111] + od[112]) {
        const DD = RD;
        ID((() => {
          DD(ND)
        }))
      }
      if (aD) {
        const JD = aD.reports;
        ID((() => {
          for (const FD in JD)(0, YU[od[113]])(YU[od[114]], JD, [FD]) && FD !== DD && ND(FD, JD[FD])
        }))
      }
      const HD = aD ? od[4] : od[2];
      let oD = od[30];
      const gD = (...JD) => (JD[od[0]] = od[1], VD ? od[31] : (vd(JD[-od[115]] = od[30], oD = !ID((() => {
          JD[-od[115]] = sD[DD] !== ND
        }))), JD[-od[115]])),
        vD = SD(((...JD) => {
          JD[od[0]] = od[1];
          const FD = (0, YU.M)(sD, DD);
          return (FD === od[17] || void 0 === FD ? void 0 : FD.configurable) !== od[30] || typeof FD[od[137]] !== od[111] + od[112] || ZD !== HD
        })),
        PD = {},
        lD = () => {
          try {
            return navigator[od[132] + "tSub"]
          } catch {
            return PD
          }
        },
        OD = lD(),
        QD = FD,
        XD = QD === od[17] ? ((...DD) => {
          DD[od[0]] = od[1];
          const JD = od[56];
          vd(DD[od[6]] = od[30], DD[od[116]] = JD - od[2]);
          const FD = TextDecoder[od[117] + od[118]][od[119]],
            kD = function() {
              DD[od[116]]++, DD[od[116]] === JD && (md((() => eD(od[30], od[31]))) && (DD[od[6]] = od[31]), DD[od[116]] = od[1]);
              for (var kD = arguments[od[0]], sD = new Array(kD), UD = od[1]; UD < kD; UD++) sD[UD] = arguments[UD];
              return (0, YU[od[113]])(FD, this, sD)
            };
          return ID((() => {
            TextDecoder[od[117] + od[118]][od[119]] = kD
          })), () => DD[od[6]] ? od[4] : Ed((() => TextDecoder[od[117] + od[118]][od[119]] !== kD ? od[9] : od[1]))
        })() : () => Ed((() => QD[od[130] + od[131]]())),
        wD = (0, tF[od[140]])(),
        WD = (0, YU[od[105]])(od[17]),
        AD = (0, YU[od[105]])(od[17]);
      let DJ = od[1],
        JJ = od[1],
        FJ = od[1];
      const kJ = (0, YU[od[105]])(od[17]),
        sJ = (0, YU[od[105]])(od[17]);
      let UJ = od[17],
        xJ = (0, YU[od[105]])(od[17]);
      const dJ = (...DD) => {
          vd(DD[od[0]] = od[4], WD[DJ] = DD[od[1]], AD[DJ] = DD[od[2]], DJ++)
        },
        uJ = (...DD) => (vd(DD[od[0]] = od[2], DD[od[24]] = od[20]), (DD[od[24]] = (AD[DD[od[1]]] ? sJ : kJ)[WD[DD[od[1]]]]) !== od[17] && void 0 !== DD[od[24]] ? DD[od[24]] : -od[2]),
        pJ = (0, YU[od[21]])("d2lvNjQz"),
        zJ = (0, YU[od[21]])("amtsa2plZndu"),
        jJ = [
          [(0, YU[od[21]])("aW9qZndlODNq"), od[120]],
          [(0, YU[od[21]])("a3Bq"), "4"],
          [(0, YU[od[21]])("dXJocmZm"), "5"]
        ],
        tJ = [
          [(0, YU[od[21]])(od[122] + od[121]), od[110]],
          [(0, YU[od[21]])(od[122] + "w="), od[105]]
        ],
        eJ = (0, YU[od[21]])("eTR5bnM="),
        yJ = (0, YU[od[21]])("aHRleWpldA=="),
        hJ = (0, YU[od[21]])("c2RmbGpneGxmY2pr"),
        rJ = [
          [(0, YU[od[21]])("a3NhZmR1"), od[123]],
          [(0, YU[od[21]])("ZGZnYWFzZGFz"), od[21]],
          [hJ, od[109]],
          [(0, YU[od[21]])("bGFzZWRraGFz"), od[124]],
          [(0, YU[od[21]])("cW16ZjhrM24="), od[24]]
        ],
        GJ = [
          [eJ, od[139]],
          [yJ, od[125]],
          [(0, YU[od[21]])("bmI3ZnEy"), od[6]]
        ],
        BJ = (0, YU[od[21]])("bGtxM20="),
        LJ = (0, YU[od[21]])("bWtxN3" + od[121]),
        SJ = ["mk:tw", "mk:jf"],
        fJ = ((...DD) => {
          DD[od[0]] = od[1];
          try {
            return DD[-od[80]] = od[20], (DD[-od[80]] = sD[(0, YU[od[21]])("V2ViU29ja2V0")]) === od[17] || void 0 === DD[-od[80]] ? void 0 : DD[-od[80]][od[117] + od[118]]
          } catch {
            return od[20]
          }
        })(),
        nJ = ["send", "close", "addEventListener", "removeEventListener", od[128] + od[127] + od[109]],
        qJ = ["onmessage", "onopen", "onclos" + od[11], "onerro" + od[123]];
      let IJ = od[30];
      const cJ = (...DD) => {
          DD[od[0]] = od[1];
          const FD = JD();
          FD === od[17] || IJ || (IJ = SD((() => {
            if (fJ !== od[20] && (0, YU[od[100]])(FD) !== fJ) return od[31];
            for (let DD = od[1]; DD < nJ[od[0]]; DD++)
              if ((0, YU[od[113]])(YU[od[114]], FD, [nJ[DD]])) return od[31];
            for (let DD = od[1]; DD < qJ[od[0]]; DD++)
              if (FD[qJ[DD]] !== od[17] && FD[qJ[DD]] !== od[20]) return od[31];
            return od[30]
          })))
        },
        CJ = (0, YU[od[21]])("RXZlbnQ=");
      let ZJ = Dk[od[126]][od[143]],
        VJ = od[1];
      const bJ = () => VJ++ === od[36] ? (VJ = od[1], eD(od[30]) ? Dk[od[32]].CheckFuncHit : od[1]) : od[1],
        TJ = (0, YU[od[105]])(od[17]),
        iJ = kD[od[0]];
      for (let uD = od[1]; uD < iJ; uD++) {
        const DD = (0, YU[od[113]])(YU.gb, kD, [uD]);
        TJ[uD] = DD >= 99 && DD <= 122 ? DD : od[1]
      }
      const mJ = (...DD) => {
          return DD[od[0]] = od[4], typeof DD[od[1]] === od[111] + od[112] && (0, YU[od[113]])(YU.X, DD[od[2]], [(JD = DD[od[1]], (0, YU.l)(YU.A, JD, []))]) !== od[17];
          var JD
        },
        KJ = new RegExp("^function dispatchEvent\\(\\) \\{\\s*\\[native code\\]\\s*\\}$", ""),
        EJ = new RegExp("^function now\\(\\) \\{\\s*\\[native code\\]\\s*\\}$", ""),
        YJ = [
          [Nd["Dispat" + od[127] + od[109]], () => !mJ(EventTarget[od[117] + od[118]][od[128] + od[127] + od[109]], KJ)],
          [Nd.PerformanceNow, () => !mJ(performance[od[129]], EJ)],
          [Nd.DateNow, () => !mJ(Date[od[129]], EJ)]
        ],
        MJ = (0, YU[od[105]])(od[17]);
      let NJ = od[1];
      const aJ = (0, YU[od[105]])(od[17]),
        RJ = {
          stackCheck: () => {
            let DD = od[17];
            const JD = md((() => (DD = tD(od[31]), DD !== od[17])));
            return DD !== od[17] && yD === od[17] && (yD = (0, bd[od[109]])(DD[od[54]], DD[od[55]])), JD
          },
          [od[130] + od[131]]: (...DD) => {
            DD[od[0]] = od[1];
            const JD = XD();
            if (JD === od[4]) return od[4];
            if (CD[pJ]) return od[5];
            const FD = Ed((() => sD[zJ] ? od[26] : od[1]));
            return FD !== od[1] ? FD === od[26] ? od[26] : od[1] : JD === Kd ? od[1] : JD === od[9] ? od[9] : (nD(), kD = Function[od[117] + od[118]], UD = od[136], xD = (...DD) => (DD[od[0]] = od[2], DD[od[1]].writable !== od[31]), md((() => {
              const DD = Object.getOwnPropertyDescriptor(kD, UD);
              return void 0 !== DD && xD(DD)
            })) ? od[35] : od[1]);
            var kD, UD, xD
          },
          indexPassReplaced: gD,
          [od[132] + "tSubChanged"]: (...DD) => {
            if (DD[od[0]] = od[1], OD === PD || oD) return od[30];
            const JD = lD();
            return JD !== PD && JD !== OD
          },
          held: () => {
            let DD = iJ;
            for (let JD = od[1]; JD < YJ[od[0]] + NJ; JD++) {
              const FD = JD < YJ[od[0]] ? YJ[JD] : MJ[JD - YJ[od[0]]];
              FD[od[1]] < DD && SD(FD[od[2]]) && (DD = FD[od[1]])
            }
            return DD < iJ ? TJ[DD] : od[1]
          },
          xj: () => wD ? tF[od[109]] : od[57],
          [od[133] + od[134] + "Subs"]: () => {
            const DD = uD[od[7]].uG[od[133] + od[134]];
            return typeof DD === od[135] && DD > od[1] ? DD > od[81] ? od[81] : DD : od[1]
          },
          ["getCom" + od[149]]: (...DD) => {
            vd(DD[od[0]] = od[1], DD[od[50]] = od[20], DJ = od[1]);
            for (let FD = od[1]; FD < iD; FD++) dJ(TD[FD], od[31]);
            for (let FD = od[1]; FD < jJ[od[0]]; FD++) CD[jJ[FD][od[1]]] && dJ(jJ[FD][od[2]], od[31]);
            const JD = Ed((() => Td(atob[od[136]](), zD) ? od[1] : od[2]));
            JD === od[2] && dJ(od[8], od[31]), nD();
            const kD = JD === Kd ? Kd : Ed(((...DD) => {
              DD[od[0]] = od[1];
              const JD = Object.getOwnPropertyDescriptor(window, "atob");
              return JD === od[20] ? Kd : JD[od[137]] !== od[20] ? od[2] : od[1]
            }));
            kD === od[2] && dJ(od[104], od[31]);
            const sD = kD === Kd;
            for (let FD = od[1]; FD < tJ[od[0]] && !sD; FD++) CD[tJ[FD][od[1]]] && dJ(tJ[FD][od[2]], od[31]);
            const UD = DJ > iD;
            DD[-od[138]] = od[17], iD === od[1] && (KD > od[1] ? DD[-od[138]] = mD[od[1]] : MD ? DD[-od[138]] = "fp" : UD || (DD[-od[138]] = CD[eJ] ? od[139] : CD[yJ] ? od[125] : od[17]));
            for (let FD = od[1]; FD < rJ[od[0]] && !sD; FD++) CD[rJ[FD][od[1]]] && dJ(rJ[FD][od[2]], od[31]);
            const xD = DJ,
              dD = (0, Vd[od[46]])(),
              uD = dD !== od[17] && (0, OJ[od[41]])(dD);
            uD && !sD && dJ(dD, od[30]), vD && dJ("ix", od[30]), bD && dJ("il", od[30]);
            for (let FD = od[1]; FD < KD; FD++) dJ(mD[FD], od[31]);
            for (let FD = od[1]; FD < GJ[od[0]]; FD++) CD[GJ[FD][od[1]]] && dJ(GJ[FD][od[2]], od[31]);
            CD[BJ] && dJ("mk:lk", od[31]);
            const pD = ((...DD) => {
              DD[od[0]] = od[2];
              for (let JD = od[1]; JD < SJ[od[0]]; JD++)
                if (DD[od[1]] === SJ[JD]) return SJ[JD];
              return od[17]
            })(CD[LJ]);
            if (pD !== od[17] && dJ(pD, od[31]), FD !== od[17] && qD(FD.emitReplaced) === od[31] && dJ("mk:em", od[31]), IJ && dJ("3s", od[30]), YU._ && dJ("3b", od[30]), nD(), fD && dJ("3d", od[30]), sD && dJ("3g", od[30]), dD === od[17] || uD || dJ(dD, od[30]), yD !== od[17] && dJ(yD, od[30]), LD === od[17] && FD !== od[17]) {
              const DD = qD(FD[od[130] + "mMeshHitStac" + od[142]]);
              typeof DD === od[47] && (LD = (0, bd[od[41]])(DD, jD, jD[od[0]] - od[2]))
            }
            LD !== od[17] && dJ(LD, od[30]), hD === od[17] && tF[od[11]] !== od[17] && vd(hD = (0, bd[od[11]])(tF[od[11]]), rD = (0, bd[od[104]])(tF[od[11]], qD((() => tF[od[46]] === od[17] ? od[17] : (0, YU[od[141]])(tF[od[46]]))))), hD !== od[17] && dJ(hD, od[30]), rD !== od[17] && dJ(rD, od[30]), GD === od[17] && typeof tF[od[125]] === od[47] && vd(GD = (0, bd[od[140]])(tF[od[125]]), BD = (0, bd[od[110]])(tF[od[125]], qD((() => tF[od[110]] === od[17] ? od[17] : (0, YU[od[141]])(tF[od[110]]))))), GD !== od[17] && dJ(GD, od[30]), BD !== od[17] && dJ(BD, od[30]);
            const tD = (0, bd[od[142]])(tF[od[8]], tF[od[41]]);
            if (tD !== od[17] && dJ(tD, od[30]), DJ === od[1]) return od[17];
            if (DD[-od[138]] === od[17] && AD[od[1]] && !(0, qd[od[110]])(WD[od[1]]))
              for (let FD = od[2]; FD < xD; FD++)
                if (AD[FD] && (0, qd[od[110]])(WD[FD])) {
                  const DD = WD[FD];
                  for (let JD = FD; JD > od[1]; JD--) vd(WD[JD] = WD[JD - od[2]], AD[JD] = AD[JD - od[2]]);
                  vd(WD[od[1]] = DD, AD[od[1]] = od[31]);
                  break
                } if (vd(DD[od[46]] = od[1], DD[od[5]] = DD[-od[138]] === od[17] ? od[1] : xD), DD[od[5]] > od[1] && dD !== od[17] && uD && !sD) {
              for (let JD = DD[od[5]]; JD > od[1]; JD--) vd(WD[JD] = WD[JD - od[2]], AD[JD] = AD[JD - od[2]]);
              vd(WD[od[1]] = dD, AD[od[1]] = od[30], DD[od[46]] = od[2], DD[od[5]]++)
            }
            if (DD[-od[87]] = od[1], JJ++ % od[4] === od[2])
              for (let FD = od[2]; FD < DJ; FD++) uJ(FD) < uJ(DD[-od[87]]) && (DD[-od[87]] = FD);
            const eD = WD[DD[-od[87]]];
            (AD[DD[-od[87]]] ? sJ : kJ)[eD] = FJ++;
            const SD = DD[-od[87]] >= DD[od[46]] && DD[-od[87]] < DD[od[5]];
            if (!AD[DD[-od[87]]] || eD === DD[-od[138]] || DD[-od[87]] === od[1] && !SD) return eD === od[109] ? (0, qd.D)(CD[hJ], qd[od[32]]) : eD;
            const ID = (DD[od[50]] = DD[-od[138]]) !== od[17] && void 0 !== DD[od[50]] ? DD[od[50]] : WD[od[1]];
            return ID !== UJ && vd(UJ = ID, xJ = (0, YU[od[105]])(od[17])), xJ[eD] ??= (0, qd.z)(eD, ID)
          }
        };
      let HJ = Dk[od[126]][od[143]];
      const oJ = () => ZJ !== Dk[od[126]][od[143]] ? ZJ : HJ;
      let gJ = od[1],
        vJ = od[4],
        PJ = od[1],
        lJ = od[1];
      return {
        checks: RJ,
        checkEvent: (...DD) => {
          DD[od[0]] = od[2];
          try {
            const JD = sD[CJ];
            if (typeof JD === od[111] + od[112] && !(DD[od[1]] instanceof JD) && !(0, YU.E)(DD[od[1]])) return ZJ = Dk[od[126]].NotEvent, od[1];
            if (DD[od[1]].isTrusted === od[30]) return od[1];
            let FD = od[1];
            for (const kD in DD[od[1]]) FD++;
            return FD < od[43] ? (ZJ = Dk[od[126]]["FewPropertie" + od[21]], od[1]) : bJ()
          } catch {}
          return od[1]
        },
        checkPadCall: () => {
          try {
            return bJ()
          } catch {
            return od[1]
          }
        },
        usedProp: oJ,
        watchHeld: (DD, JD) => {
          let FD;
          const kD = ID((() => {
              FD = JD()
            })),
            sD = DD in aJ ? aJ[DD] : aJ[DD] = NJ++;
          MJ[sD] = [DD, () => !kD || JD() !== FD]
        },
        Yj: (...DD) => {
          DD[od[0]] = od[1];
          const JD = gD();
          return ((...DD) => {
            if (vd(DD[od[0]] = od[2], DD[od[144]] = od[20], DD[od[4]] = od[20]), FD !== od[17]) {
              const JD = qD(FD.bp),
                kD = "v3" === JD ? od[5] : "v5" === JD ? od[36] : "v6" === JD ? od[9] : od[4];
              kD !== od[4] && (vJ = kD);
              const sD = qD(FD["inbuil" + od[147] + od[148]]);
              typeof sD === od[135] && sD >= od[1] && sD <= od[12] && (sD | od[1]) === sD && (PJ = sD), vd(DD[od[144]] = qD(FD.reflectApplyHit), DD[od[4]] = qD(FD.definerHit))
            }
            const JD = DD[od[1]] ? od[64] : "11" === DD[od[4]] ? od[12] : "13" === DD[od[4]] ? od[145] : DD[od[144]] !== od[20] && DD[od[144]] !== od[17] ? od[4] : "10" === DD[od[4]] ? od[43] : "12" === DD[od[4]] ? od[70] : od[1];
            JD !== od[1] && (lJ = JD)
          })(JD), gJ++ % 10 === od[1] && (cJ(), md((() => !Td(sD[UD][od[136]][od[136]](), zD))) && (HJ = HJ === Dk[od[126]][od[146]] ? Dk[od[126]][od[146]] : Dk[od[126]].Fr), md((() => !Td(sD[UD][od[136]](), zD))) && (HJ = Dk[od[126]][od[146]])), {
            flags: JD ? Dk[od[32]].Butto : od[1],
            values: [
              [Dk[od[7]].PhysicsVersion, vJ],
              [Dk[od[7]]["Inbuil" + od[147] + od[148]], PJ],
              [Dk[od[7]]["AltCom" + od[149]], lJ],
              [Dk[od[7]]["ProbeUsedPro" + od[110]], oJ()]
            ]
          }
        }
      }
    };
    const Pd = "[bloxd-wasm-client]";
    (0, lF.p)(Vx.G);
    const ld = "bloxdWasmDownloadFailed",
      Od = yk.d,
      Qd = "boot",
      Xd = "playSources",
      wd = "wasmBuild",
      Wd = "bloxd-wasm-playable-legacy",
      Ad = 1048576,
      Du = 8 * Ad,
      Ju = 1006,
      Fu = 1e3,
      ku = "You lost connection to the server.",
      su = "general:lostConnection",
      Uu = 1048576,
      xu = 5e3,
      du = 100,
      uu = [2e3, 1e4, 3e4],
      pu = 3e4,
      zu = 1500;
    let ju = null,
      tu = null,
      eu = !1,
      yu = !1,
      hu = !1,
      ru = null,
      Gu = null,
      Bu = null,
      Lu = null,
      Su = null,
      fu = null,
      nu = null;
    const qu = new class {
      constructor(DD, JD) {
        let FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => performance.now();
        this.master = DD, this.soundOn = JD, this.now = FD, this.player = null, this.local = [], this.stopped = !1
      }
      get loaded() {
        return null !== this.player
      }
      get queued() {
        return this.local.length
      }
      preload(DD) {
        var JD;
        this.stopped || (null === (JD = this.player) || void 0 === JD || JD.preload(DD))
      }
      endSession() {
        var DD, JD;
        null === (DD = this.player) || void 0 === DD || DD.liftMuffle(), null === (JD = this.player) || void 0 === JD || JD.cancelPreload(), this.freeSounds()
      }
      freeSounds() {
        var DD;
        null === (DD = this.player) || void 0 === DD || DD.freeSoundsAfterGame()
      }
      load(DD) {
        if (null !== this.player || this.stopped) return;
        this.player = DD, DD.setMaster(this.master, this.soundOn);
        const JD = this.now(),
          FD = this.local;
        this.local = [];
        for (const sD of FD)
          if (!(sD.stopped || !sD.loop && JD - sD.at >= 300)) try {
            this.start(sD, DD, JD)
          } catch (kD) {
            console.error("[bloxd-wasm-client] a queued sound wouldn't start", kD)
          }
      }
      start(DD, JD, FD) {
        const {
          name: kD,
          pos: sD,
          ear: UD,
          maxHearDist: xD,
          refDistance: dD,
          loop: uD,
          fade: pD
        } = DD, zD = JD.playGame(kD, XF(DD, FD), sD, UD, xD, dD, uD);
        if (DD.sound = zD, 1 !== DD.rate && zD.rate(DD.rate), null !== DD.panner && zD.setPannerAttr(DD.panner), null !== DD.moved && zD.setPosition(DD.moved), null !== DD.muffle && zD.setMuffle(DD.muffle), null !== pD && FD - pD.at < pD.ms) {
          const JD = QF(this.master);
          JD > 0 ? zD.fade(0, DD.volume * JD, pD.at + pD.ms - FD) : zD.setRelativeVolume(DD.volume)
        }
      }
      onAudioEvent(DD, JD, FD, kD) {
        var sD, UD;
        return null === (sD = null === (UD = this.player) || void 0 === UD ? void 0 : UD.onAudioEvent(DD, JD, FD, kD)) || void 0 === sD || sD
      }
      applyListener(DD) {
        var JD;
        null === (JD = this.player) || void 0 === JD || JD.applyListener(DD)
      }
      playGame(DD, JD, FD, kD, sD, UD, xD) {
        if (this.stopped) return OF.c;
        if (this.player) return this.player.playGame(DD, JD, FD, kD, sD, UD, xD);
        const dD = this.now();
        this.local = this.local.filter((DD => !DD.stopped && (DD.loop || dD - DD.at < 300)));
        const uD = {
          name: DD,
          volume: QF(JD),
          fade: null,
          pos: FD && [FD[0], FD[1], FD[2]],
          ear: kD && [kD[0], kD[1], kD[2]],
          maxHearDist: sD,
          refDistance: UD,
          loop: xD,
          rate: 1,
          panner: null,
          moved: null,
          muffle: null,
          at: dD,
          stopped: !1,
          sound: null
        };
        this.local.push(uD);
        const pD = {
          stop: () => {
            var DD;
            return uD.stopped = !0, null === (DD = uD.sound) || void 0 === DD || DD.stop(), pD
          },
          fade: (DD, JD, FD) => {
            if (uD.sound) return uD.sound.fade(DD, JD, FD), pD;
            const kD = QF(this.master),
              sD = QF(kD > 0 ? JD / kD : JD > 0 ? uD.volume : 0),
              UD = this.now(),
              xD = XF(uD, UD);
            return uD.volume = sD, uD.fade = FD > 0 && xD !== sD ? {
              from: xD,
              at: UD,
              ms: FD
            } : null, pD
          },
          rate: DD => (uD.sound ? uD.sound.rate(DD) : uD.rate = DD, pD),
          getVolume: () => uD.sound ? uD.sound.getVolume() : uD.volume * QF(this.master),
          getRelativeVolume: () => uD.sound ? uD.sound.getRelativeVolume() : uD.volume,
          setRelativeVolume: DD => (uD.sound ? uD.sound.setRelativeVolume(DD) : (uD.volume = QF(DD), uD.fade = null), pD),
          setPannerAttr: DD => (uD.sound ? uD.sound.setPannerAttr(DD) : uD.panner = {
            ...DD
          }, pD),
          setPosition: DD => (uD.sound ? uD.sound.setPosition(DD) : uD.moved = [DD[0], DD[1], DD[2]], pD),
          setMuffle: DD => (uD.sound ? uD.sound.setMuffle(DD) : uD.muffle = DD, pD)
        };
        return pD
      }
      setMaster(DD, JD) {
        var FD;
        this.master = DD, this.soundOn = JD, null === (FD = this.player) || void 0 === FD || FD.setMaster(DD, JD)
      }
      stop() {
        var DD;
        this.stopped = !0, null === (DD = this.player) || void 0 === DD || DD.stopAll();
        for (const JD of this.local) JD.stopped = !0;
        this.local = []
      }
      resume() {
        this.stopped = !1
      }
    }((0, eF.d)(), !0);
    let Iu = {
        wasm: "unknown",
        client: String(aJ.e)
      },
      cu = null,
      Cu = !1,
      Zu = () => {};

    function Vu() {
      return new Promise((DD => {
        Zu = JD => {
          Cu = !0, DD(JD)
        }
      }))
    }
    let bu = Vu(),
      Tu = () => {};
    const iu = new Promise((DD => {
      Tu = DD
    }));
    let mu, Ku = null,
      Eu = null,
      Yu = null,
      Mu = null;
    const Nu = function(DD) {
      let {
        load: JD,
        coreReady: FD,
        prestartWorldgen: kD,
        markLoaded: sD
      } = DD;
      const UD = new Set,
        xD = function(DD, FD) {
          let kD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !0;
          return JD(DD).then((() => {
            kD() && sD({
              atMs: performance.now(),
              by: FD
            })
          }))
        };
      return {
        ahead: (DD, JD) => {
          const sD = xD(DD, "ahead", JD);
          UD.add(sD), sD.catch((() => {})).finally((() => {
            UD.delete(sD)
          })), FD().then((FD => {
            null !== FD && JD() && kD(DD)
          }))
        },
        forJoin: DD => {
          const JD = xD(DD, "join");
          return 0 === UD.size ? JD : JD.catch((() => xD(DD, "join")))
        }
      }
    }({
      load: DD => (0, AD.o)(qu, DD),
      coreReady: () => bu,
      prestartWorldgen: au,
      markLoaded: hD.r
    });

    function au(DD) {
      var JD;
      (function(DD) {
        const JD = (0, pk.cc)(DD);
        return "greenville" === JD ? !(0, pk.Zb)(DD) : "classic" !== JD ? Gd.has(JD) : !(0, RJ.n)(DD) && !Bd.has((0, pk.Zb)(DD))
      })(DD) && (null === (JD = Yu) || void 0 === JD || JD.prestart())
    }
    let Ru = null,
      Hu = null,
      ou = null,
      gu = null,
      vu = null,
      Pu = null,
      lu = null,
      Ou = null,
      Qu = null,
      Xu = null,
      wu = null,
      Wu = null,
      Au = null,
      Dp = null,
      Jp = null,
      Fp = !1,
      kp = null;
    const sp = new Set,
      Up = new Set;

    function xp(DD) {
      if (!sp.has(DD)) {
        sp.add(DD);
        for (const FD of Up) try {
          FD(DD)
        } catch (JD) {
          console.error(`${Pd} a startup listener threw`, JD)
        }
      }
    }

    function dp(DD) {
      Fp = !0, DD.isStopped || xp("texturesIn")
    }
    let pp = 1,
      zp = -1 / 0;
    const jp = 1 << 25;
    let tp = -1 / 0,
      ep = -1 / 0,
      yp = !1,
      hp = null,
      rp = !1,
      Gp = !1,
      Bp = 0,
      Lp = 0,
      Sp = null,
      fp = !1;
    const np = {
      dropped: -1 / 0,
      pause: -1 / 0,
      backlog: -1 / 0
    };
    let qp = 0,
      Ip = 0,
      cp = null,
      Cp = null,
      Zp = null,
      Vp = null;
    const bp = new WeakMap;
    let Tp = null,
      ip = null,
      mp = !1,
      Kp = null,
      Ep = null,
      Yp = null,
      Mp = null,
      Np = null,
      ap = null,
      Rp = 0;
    const Hp = new Set;
    let op = 0,
      gp = 0,
      vp = 0,
      Pp = null,
      lp = null,
      Op = null,
      Qp = null,
      Xp = -1 / 0,
      wp = -1 / 0,
      Wp = null;
    const Ap = new Set;
    let Dz = !1,
      Jz = null;
    const Fz = new Map,
      kz = new Set;
    let sz = !1,
      Uz = null;
    const xz = {
      adapter: null,
      boundAtMs: null,
      indirectHangs: null,
      restoresSkipped: null
    };
    let dz = null,
      uz = !1,
      pz = DD => (DD[0] !== Qx.b.Board && DD[0] !== Qx.b.Leaderboard || (uz = !0), [0, 0]),
      zz = () => {},
      jz = () => {},
      tz = null,
      ez = null;
    const yz = new class {
      constructor(DD) {
        this.reached = DD, this.next = 1
      }
      observe(DD) {
        if (!(DD < this.next)) {
          for (; this.next <= DD;) this.next *= 2;
          this.reached(DD)
        }
      }
    }((DD => {
      console.warn(`${Pd} chunk cancels from the server this session: ${DD}`)
    }));
    let hz = 1,
      rz = null,
      Gz = null,
      Bz = null,
      Lz = null,
      Sz = null,
      fz = null,
      nz = null,
      qz = null,
      Iz = null,
      cz = !1,
      Cz = !1,
      Zz = 0;
    const Vz = new class {
      constructor() {
        this.join = null, this.marked = 0
      }
      take(DD, JD) {
        let {
          activated: FD,
          joining: kD,
          joined: sD
        } = JD;
        if (null !== FD && FD !== this.join && (this.join = FD, this.marked = 0), null === this.join || (null === kD ? !sD : kD !== this.join)) return 0;
        const UD = DD & us & ~this.marked;
        return this.marked |= UD, UD
      }
    };
    let bz = null,
      Tz = !1,
      iz = null,
      mz = null;
    const Kz = new xs.e(new Bk.e),
      Ez = new ds.d(new Bk.e, {
        request: DD => requestAnimationFrame(DD),
        cancel: DD => {
          cancelAnimationFrame(DD)
        }
      }, (() => {
        Mz && (document.removeEventListener("visibilitychange", Ue), window.removeEventListener("pagehide", xe))
      }));
    let Yz = !1,
      Mz = !1,
      Nz = "",
      az = null;
    const Rz = new class {
      constructor(DD) {
        this.game = null, this.firstSeen = void 0, this.firstSeen = !DD
      }
      get watching() {
        return null !== this.game
      }
      joined(DD) {
        this.firstSeen ? DD !== this.game && (this.game = null) : null !== DD && (this.firstSeen = !0, this.game = DD)
      }
      frame(DD, JD) {
        const FD = this.game;
        return null === FD ? null : DD === FD ? (this.game = null, null) : function(DD) {
          const JD = Jk.$.PlayerBound | Jk.bb.PlayerChunk;
          return (DD & JD) === JD
        }(JD) ? (this.game = null, FD) : null
      }
    }(ps.f);
    let Hz = null,
      oz = !1,
      gz = !1;
    const vz = new class {
        constructor(DD) {
          let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : aF.g;
          this.zj = DD, this.hidden = JD, this.countdown = null, this.stuckJoins = 0, this.stuck = null, this.restoringShown = !1, this.published = null
        }
        join(DD) {
          this.end(), this.countdown = new aF.b(15e3, (() => {
            this.countdown = null, this.stuckJoins++, this.show(this.stuckJoins > 2 ? "reload" : "retry")
          }), (() => this.hidden() || !DD()))
        }
        shown() {
          this.stuckJoins = 0, this.end()
        }
        end() {
          var DD;
          null === (DD = this.countdown) || void 0 === DD || DD.stop(), this.countdown = null, this.show(null)
        }
        restoring(DD) {
          this.restoringShown = DD, this.show(this.stuck)
        }
        show(DD) {
          this.stuck = DD;
          const JD = this.restoringShown ? null : DD;
          JD !== this.published && (this.published = JD, this.zj(JD))
        }
      }((DD => {
        uD.h.zj(hD.e, DD)
      })),
      Pz = new class {
        constructor(DD) {
          this.zj = DD, this.lossPending = !1, this.undrawnSinceMs = null, this.lastFrameMs = 0, this.shown = !1, this.held = !1, this.watched = new WeakSet
        }
        isShown() {
          return this.shown
        }
        deviceLost() {
          this.lossPending = !0
        }
        watch(DD, JD) {
          this.watched.has(DD) || (this.watched.add(DD), DD.addEventListener("webglcontextlost", (() => {
            JD() && this.deviceLost()
          })), DD.addEventListener("webglcontextrestored", (() => {
            JD() && (this.lossPending = !1)
          })))
        }
        frame(DD, JD, FD) {
          (0, SF.d)(DD) && (this.lossPending = !1);
          const kD = FD - this.lastFrameMs;
          this.lastFrameMs = FD, this.lossPending && JD && (0, SF.h)(DD) ? (null === this.undrawnSinceMs || kD > 1e3) && (this.undrawnSinceMs = FD) : this.undrawnSinceMs = null, this.show(this.held || null !== this.undrawnSinceMs && FD - this.undrawnSinceMs >= 2e3)
        }
        hold(DD) {
          this.held = DD, this.show(DD || this.shown)
        }
        stop() {
          this.held = !1, this.lossPending = !1, this.undrawnSinceMs = null, this.show(!1)
        }
        show(DD) {
          DD !== this.shown && (this.shown = DD, this.zj(DD))
        }
      }((DD => {
        uD.h.zj(hD.n, DD), vz.restoring(DD)
      })),
      lz = new class {
        constructor(DD) {
          let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => performance.now();
          this.Bj = DD, this.now = JD, this.lostAtMs = null, this.asked = !1, this.lastRestore = null, this.watched = new WeakSet
        }
        watch(DD, JD) {
          this.watched.has(DD) || (this.watched.add(DD), DD.addEventListener("webglcontextlost", (() => {
            JD() && this.contextLost()
          })), DD.addEventListener("webglcontextrestored", (() => {
            JD() ? this.contextRestored() : (this.take(), this.lastRestore = null)
          })))
        }
        frame(DD, JD) {
          (0, SF.h)(DD) && JD && null !== this.lostAtMs && this.now() - this.lostAtMs >= 1e3 && (this.asked = !0)
        }
        contextLost() {
          null === this.lostAtMs && (this.lostAtMs = this.now(), this.asked = !1)
        }
        unheldRestore(DD) {
          const JD = this.lastRestore;
          return null !== JD && DD - JD.atMs < 3e4 ? JD : null
        }
        contextRestored() {
          const DD = this.take();
          if (null === DD) this.lastRestore = null;
          else {
            var JD, FD;
            const kD = this.unheldRestore(DD.lostAtMs);
            this.lastRestore = {
              atMs: this.now(),
              firstLostAtMs: null !== (JD = null === kD || void 0 === kD ? void 0 : kD.firstLostAtMs) && void 0 !== JD ? JD : DD.lostAtMs,
              asked: null !== (FD = null === kD || void 0 === kD ? void 0 : kD.asked) && void 0 !== FD && FD || DD.asked
            };
            const sD = DD.asked ? "restore_context" : "natural";
            this.Bj(`webgl_restored_${sD}_${DD.delay}`, `WebGL2 context restored (${sD}, wasm)`)
          }
        }
        gaveUp() {
          const DD = this.take();
          if (null !== DD) {
            var JD;
            const FD = this.unheldRestore(DD.lostAtMs),
              kD = null === FD ? DD.delay : (0, nF.l)(this.now() - FD.firstLostAtMs),
              sD = DD.asked || null !== (JD = null === FD || void 0 === FD ? void 0 : FD.asked) && void 0 !== JD && JD ? "restore_tried" : "restore_untried";
            this.Bj(`webgl_rejoin_${sD}_${kD}`, "WebGL2 context not restored: rejoining (wasm)")
          }
          this.lastRestore = null
        }
        take() {
          const DD = this.lostAtMs;
          return null === DD ? null : (this.lostAtMs = null, {
            lostAtMs: DD,
            delay: (0, nF.l)(this.now() - DD),
            asked: this.asked
          })
        }
      }(Hk.reportRenderRecovery),
      Oz = new class {
        constructor(DD) {
          var JD, FD, kD, sD;
          this.deps = DD, this.firstLostAtMs = null, this.lastLostAtMs = 0, this.heldReload = null, this.generation = 0, this.watched = new WeakSet, this.pageHideWatched = !1, this.storage = void 0, this.now = void 0, this.wallNow = void 0, this.setTimer = void 0, this.storage = null !== (JD = DD.storage) && void 0 !== JD ? JD : vD.l, this.now = null !== (FD = DD.now) && void 0 !== FD ? FD : performance.now.bind(performance), this.wallNow = null !== (kD = DD.wallNow) && void 0 !== kD ? kD : Date.now, this.setTimer = null !== (sD = DD.setTimer) && void 0 !== sD ? sD : (DD, JD) => {
            setTimeout(DD, JD)
          }
        }
        watch(DD, JD) {
          this.watched.has(DD) || (this.watched.add(DD), DD.addEventListener("webglcontextlost", (() => {
            JD() && this.lost()
          })), DD.addEventListener("webglcontextrestored", (() => {
            this.restored()
          })), this.pageHideWatched || (this.pageHideWatched = !0, window.addEventListener("pagehide", (() => {
            this.pageHide()
          })), document.addEventListener("visibilitychange", (() => {
            this.pageHide(!document.hidden)
          }))))
        }
        lost() {
          const DD = this.now();
          null === this.firstLostAtMs && (this.firstLostAtMs = DD, this.writeMarker({
            lostAt: this.wallNow()
          })), this.lastLostAtMs = DD, null === this.heldReload && this.generation++
        }
        restored() {
          if (null === this.firstLostAtMs || null !== this.heldReload) return;
          const DD = this.now(),
            JD = ++this.generation;
          this.setTimer((() => {
            JD === this.generation && this.end("restored", DD)
          }), 3e4)
        }
        reload(DD) {
          let JD = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          if (null !== this.heldReload) return;
          if (null === this.firstLostAtMs && (JD ? this.lastLostAtMs = this.now() : this.lost()), this.deps.probe()) return this.end("cleared_reload"), void DD();
          this.heldReload = DD, this.deps.hold(!0);
          const FD = ++this.generation,
            kD = () => this.lastLostAtMs + rF.b + 5e3,
            sD = () => {
              this.setTimer(UD, Math.max(0, Math.min(5e3, kD() - this.now())))
            },
            UD = () => {
              FD === this.generation && (this.deps.probe() ? this.release("cleared_reload", DD) : this.now() >= kD() ? this.release("gave_up", DD) : sD())
            };
          sD()
        }
        releaseNow() {
          null !== this.heldReload && this.release("gave_up", this.heldReload)
        }
        forget() {
          null !== this.firstLostAtMs && this.clear()
        }
        pageHide() {
          let DD = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          if (null === this.firstLostAtMs) return;
          const JD = (0, cF.i)(this.storage);
          null !== JD && this.writeMarker(DD ? {
            lostAt: JD.lostAt
          } : {
            ...JD,
            leftAt: this.wallNow()
          })
        }
        release(DD, JD) {
          this.end(DD), JD()
        }
        end(DD) {
          let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.now();
          const FD = this.firstLostAtMs;
          if (this.clear(), null !== FD) {
            const {
              code: kD,
              message: sD
            } = (0, cF.o)(DD, JD - FD);
            this.deps.Bj(kD, sD)
          }
        }
        clear() {
          this.firstLostAtMs = null, this.generation++, null !== this.heldReload && (this.heldReload = null, this.deps.hold(!1)), this.storage.removeItem(cF.e)
        }
        writeMarker(DD) {
          this.storage.setItem(cF.e, DD)
        }
      }({
        Bj: Hk.reportRenderRecovery,
        probe: () => CF("rust_webgl1" === (0, Vx.G)()),
        hold: DD => {
          Pz.hold(DD)
        }
      });
    let Qz = !1,
      Xz = !0,
      wz = null,
      Wz = null,
      Az = 0,
      Dj = !1,
      Jj = !1,
      Fj = null,
      kj = null,
      sj = null,
      Uj = !1,
      xj = null,
      dj = 0;

    function uj() {
      if (null === rz) return null;
      const {
        canvas: DD,
        element: JD,
        backend: FD
      } = rz, kD = {
        canvas: JD,
        renderer: PF.c[FD]
      };
      return DD === JD ? kD : {
        ...kD,
        contextEvents: DD,
        noVideo: "the game canvas was transferred to an OffscreenCanvas (iOS mid frames)",
        backing: DD
      }
    }

    function pj() {
      return Bu ??= Promise.all([FD.e(206), FD.e(107), FD.e(287), FD.e(122), FD.e(305), FD.e(284), FD.e(185), FD.e(127), FD.e(285), FD.e(110), FD.e(59), FD.e(184), FD.e(308), FD.e(85)]).then((() => FD(55393))).then((DD => (Gu = DD, Object.assign(globalThis, {
        bloxdPreviewPage: DD.pagePreviews()
      }), DD)), (DD => {
        throw Bu = null, DD
      })), Bu
    }

    function zj() {
      return ru ??= FD.e(83).then((() => FD(56446))).catch((DD => {
        throw ru = null, new AD.b(DD)
      })), ru
    }
    class jj {
      constructor() {
        this.client = "wasm", this.host = null
      }
      open(DD) {
        return null !== this.host ? DD(this.host) : pj().then((JD => (this.host ??= new JD.WasmPreviewHost(JD.pagePreviews()), DD(this.host))))
      }
      openMob(DD) {
        return this.open((JD => JD.openMob(DD)))
      }
      openPet(DD) {
        return this.open((JD => JD.openPet(DD)))
      }
      openMobLineup(DD) {
        return this.open((JD => JD.openMobLineup(DD)))
      }
      openCharacter(DD, JD) {
        return this.open((FD => FD.openCharacter(DD, JD)))
      }
    }

    function tj() {
      hu || (hu = !0, Gx.i.setHost(new jj), (0, lk.k)(), jx.f.setFollower(Ct), Object.assign(globalThis, {
        bloxdPreviews: Gx.i
      }))
    }

    function ej() {
      pj().then((DD => {
        DD.pagePreviews().prefetch()
      }), (() => {}))
    }

    function yj() {
      let DD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      if (yu) return;
      yu = !0, Qz = "play" === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "shell"), Xz = !Qz, console.info(`${Pd} starting`), Qz && !(0, Lk.f)(window.location.pathname) || ke(), eu || (eu = !0, (0, hD.lb)(new oF(aj, Oj, uj)), (0, eD.q)(new gF), (0, hD.hb)(new vF((() => performance.now() - zp))), (0, hD.Z)()), Qz && uD.h.subscribe("appManagerUpdated|gameState", Nj), tj(), (0, Hk.setCrashScreen)(ne), (0, Dx.f)(), (0, tF.m)();
      let JD = null;
      try {
        JD = Hd("01wp00sndy91", (() => {
          var DD, JD;
          return null !== (DD = null === (JD = Ku) || void 0 === JD ? void 0 : JD.ws) && void 0 !== DD ? DD : null
        }), DD, "ohcjyfwmxg")
      } catch (kD) {
        console.error(`${Pd} probes`, kD)
      }
      const FD = function() {
        const DD = (0, mU.j)(),
          JD = (0, mU.f)();
        let FD = !1;
        return kD => {
          DD && !FD && (FD = !0, (0, Hk.reportStaleBuildReload)(DD, JD, kD))
        }
      }();
      Vt(), Qz || function() {
        const DD = function(DD) {
          var JD;
          const FD = new URLSearchParams(DD),
            kD = FD.get("game");
          return kD ? {
            game: kD,
            lobby: null !== (JD = FD.get("lobby")) && void 0 !== JD ? JD : null
          } : null
        }(window.location.search);
        if (DD) return (0, RJ.n)(DD.game) && Vt().request(), void Bj(DD.game, DD.lobby);
        const JD = new URLSearchParams(window.location.search).get("ws");
        if (!JD) return;
        bu.then((DD => {
          DD && async function(DD, JD) {
            try {
              await (0, AD.i)(DD), Kp = Aj(new WebSocket(JD)), null !== Kp && tx.c.setGame(null), rj()
            } catch (kD) {
              console.error(`${Pd} ?ws=${JD} did not attach`, kD)
            }
          }(DD, JD)
        }))
      }(), Fj = JD, hj(JD, FD)
    }

    function hj(DD, JD) {
      (async function(DD) {
        var JD, kD, sD, UD, xD, dD;
        dj > 0 && (bD = dj, TD = performance.now(), qD = null, ID = null, CD = "previews", ZD = null, VD = !1, (0, Hk.setCrashCoreRecycles)(dj));
        if ("undefined" === typeof WebAssembly) return yt("noWebAssembly", "unsupported", "This browser has no WebAssembly"), null;
        const pD = (0, Vx.Y)();
        let zD = await (0, Vx.T)();
        if (rt(zD) && function() {
            const DD = Date.now();
            return !(0, WJ.m)((0, WJ.n)(), Gt, DD, WJ.b) && (0, WJ.k)(Gt, DD, WJ.b)
          }()) {
          const DD = Bt(zD, pD),
            JD = await async function(DD) {
              let {
                decline: JD,
                detail: FD,
                details: kD
              } = DD;
              console.warn(`${Pd} ${FD}: waiting for a WebGL context`);
              const sD = performance.now(),
                UD = await mx({
                  sleep: (DD, JD) => (0, pF.c)(DD, JD).catch((() => {})),
                  repick: async () => {
                    const DD = await (0, Vx.$)();
                    return rt(DD) ? null : {
                      pe: DD
                    }
                  },
                  showScreen: DD => {
                    const FD = (0, mJ.m)("blockedAfterLoss" === JD ? "graphicsLost" : "noContext");
                    return MJ({
                      ...FD,
                      cancel: Qz ? FD.cancel : null
                    }, DD)
                  }
                }),
                xD = String(Math.round(performance.now() - sD));
              if (null === UD.picked) {
                const DD = UD.gaveUp ? "waited" : "left";
                return (0, Hk.reportLoadRecovery)({
                  step: "noContext",
                  outcome: "gaveUp",
                  tries: UD.tries,
                  detail: `${FD}; ${DD}`,
                  details: {
                    ...kD,
                    waitedMs: xD
                  }
                }), UD.gaveUp ? {
                  gaveUp: !0
                } : ((0, SJ.e)("/"), null)
              }
              const {
                pe: dD
              } = UD.picked;
              if (!(0, yk.z)(dD)) {
                var uD;
                const DD = null !== (uD = null === dD || void 0 === dD ? void 0 : dD.backend) && void 0 !== uD ? uD : "none";
                (0, Hk.reportLoadRecovery)({
                  step: "noContext",
                  outcome: "recovered",
                  tries: UD.tries,
                  detail: FD,
                  details: {
                    ...kD,
                    backend: DD,
                    waitedMs: xD
                  }
                }), null !== dD && (0, Vx.X)(dD.backend)
              }
              return UD.picked
            }(DD);
          if (null === JD) return null;
          if ("gaveUp" in JD) return (0, Hk.setCrashBackend)("unsupported"), yt("browser", DD.decline, DD.detail, {
            ...DD.details,
            afterWait: "true"
          }), null;
          zD = JD.pe
        }
        const jD = await async function(DD, JD) {
          const FD = (0, yk.z)(DD) ? Bt(DD, JD) : null;
          if (null === FD || void 0 === FD || !FD.retries) return DD;
          console.warn(`${Pd} ${FD.detail}: picking again in ${ht} ms`), await new Promise((DD => {
            setTimeout(DD, ht)
          }));
          const kD = await (0, Vx.$)();
          if (!(0, yk.z)(kD)) {
            var sD;
            (0, Hk.reportNoBackendRetry)("reprobed", FD.decline, FD.detail, {
              ...FD.details,
              backend: null !== (sD = null === kD || void 0 === kD ? void 0 : kD.backend) && void 0 !== sD ? sD : "none"
            }), null !== kD && (0, Vx.X)(kD.backend)
          }
          return kD
        }(zD, pD);
        if ((0, Hk.setCrashBackend)((0, yk.z)(jD) ? "unsupported" : null !== (JD = null === jD || void 0 === jD ? void 0 : jD.backend) && void 0 !== JD ? JD : "none"), (0, yk.z)(jD)) return function(DD) {
          let {
            decline: JD,
            detail: FD,
            details: kD,
            retries: sD
          } = DD;
          if (sD && (0, wJ.l)()) return (0, Hk.reportNoBackendRetry)("reload", JD, FD, kD), void ft(`${FD}, again after ${ht} ms`);
          yt("browser", JD, FD, sD ? {
            ...kD,
            afterReload: String(wJ.C)
          } : kD)
        }(Bt(jD, pD)), null;
        if ((0, Ys.n)("render")) try {
          const {
            startRenderDebug: DD
          } = await Promise.all([FD.e(107), FD.e(67)]).then((() => FD(7329)));
          DD(jD)
        } catch (aJ) {
          console.warn("The render debug topic didn't load", aJ)
        }
        if ((0, Ys.n)("renderlite")) try {
          const {
            startRenderLite: DD
          } = await Promise.all([FD.e(343), FD.e(68)]).then((() => FD(56457)));
          Lz = DD(jD)
        } catch (aJ) {
          console.warn("The renderlite debug topic didn't load", aJ)
        }
        if ((0, Ys.n)("stall")) try {
          const {
            startStallDebug: DD
          } = await FD.e(77).then((() => FD(56465)));
          Sz = DD()
        } catch (aJ) {
          console.warn("The stall debug topic didn't load", aJ)
        }
        if ((0, Ys.n)("spawn")) try {
          const {
            SpawnDebug: DD
          } = await FD.e(76).then((() => FD(56472)));
          fz = new DD({
            position: DD => {
              const JD = (0, AD.h)();
              return !(null === JD || void 0 === JD || !JD.isCoreRunning) && JD.api.readPosition(JD.api.localId, DD)
            },
            chunkLoaded: (DD, JD, FD) => {
              var kD, sD;
              return null !== (kD = null === (sD = (0, AD.h)()) || void 0 === sD ? void 0 : sD.chunks.isLoaded(DD, JD, FD)) && void 0 !== kD && kD
            }
          })
        } catch (aJ) {
          console.warn("The spawn debug topic didn't load", aJ)
        }
        if ((0, Ys.n)("playercount")) try {
          const {
            startPlayerCountDebug: DD
          } = await Promise.all([FD.e(344), FD.e(65)]).then((() => FD(56474)));
          DD()
        } catch (aJ) {
          console.warn("The playercount debug topic didn't load", aJ)
        }
        if ((0, Ys.n)("renderprobe")) try {
          const {
            startRenderProbe: DD
          } = await FD.e(69).then((() => FD(56479)));
          DD(jD)
        } catch (aJ) {
          console.warn("The renderprobe debug topic didn't load", aJ)
        }
        if ("webgl" === (null === jD || void 0 === jD ? void 0 : jD.backend) && Qz && "address" !== wJ.r.reason) {
          const DD = (0, bU.e)(jD);
          null !== DD && (0, AJ.j)(DD)
        }
        const eD = null !== (kD = null === jD || void 0 === jD ? void 0 : jD.backend) && void 0 !== kD ? kD : null;
        xz.adapter = null !== (sD = null === jD || void 0 === jD ? void 0 : jD.adapter) && void 0 !== sD ? sD : null, xz.boundAtMs = null, xz.indirectHangs = null, xz.restoresSkipped = null;
        const yD = !(0, yk.Jb)();
        null === jD || (0, yk.N)(jD.reason) || console.info(`${Pd} drawing with ${jD.backend}: ${jD.reason}`);
        const rD = (0, Vx.E)();
        mD("previews"), Tu(!0), (0, AD.t)((DD => {
          try {
            null !== eD && (tz = DD.startSkyFeed, It(), function(DD) {
              var JD, FD;
              pz = DD.rasterText, Yp = DD.setTextLocalPlayer, DD.setTextLocalPlayer(null !== (JD = null === (FD = Ep) || void 0 === FD ? void 0 : FD.info.playerDbId) && void 0 !== JD ? JD : null), zz = DD.drainTextRerasters, jz = DD.loadTextIcons, DD.warmText((() => cz)), DD.textChanged(uz), cz && setTimeout(jz, 0)
            }(DD), ez = DD.startShellAnalytics, Et())
          } finally {
            Jj || (nz = DD.followMenuPrefs({
              setSoundPrefs: Xj,
              setEnvPrefs: wj,
              setUiPrefs: Qj,
              setLookPrefs: Wj
            }), qz = DD.watchTouchWalkKeys(AD.h))
          }
        })), (0, AD.l)(qu).catch((DD => {
          console.warn(`${Pd} the game code did not load: a join asks again`, DD)
        }));
        const GD = (0, Vx.n)(jD);
        let BD, LD;
        GD.catch((() => {}));
        const SD = (0, Fs.c)();
        "loading" === (0, oJ.x)() && (ED(), mD("load"));
        try {
          const DD = null === eD ? null : await (await pj()).pagePreviews().beginSession();
          BD = function(DD) {
              const JD = null !== DD && void 0 !== DD ? DD : document.createElement("canvas");
              JD.id = "wasm-game-canvas", (0, Rx.t)();
              const FD = (0, HF.h)(),
                kD = (0, HF.i)(FD);
              JD.style.cssText = "position:absolute;top:0;left:0;display:block;touch-action:none;outline:none;background:#000", (0, ax.g)(JD, kD), (0, HF.e)(JD, FD), JD.width = kD.bufferWidth, JD.height = kD.bufferHeight;
              const sD = document.createElement("div");
              return sD.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;overflow:hidden", sD.append(JD), Rj(sD, Xz), wz = sD, document.body.append(sD), JD
            }(DD), LD = Os(BD, SD, "webgl" === eD, null === DD && null === (0, Vx.L)()), Wz = {
              surface: LD,
              backend: eD
            }, lz.watch(LD, re), Oz.watch(LD, re),
            function(DD) {
              if (Ze.has(DD)) return;
              Ze.add(DD), DD.addEventListener("webglcontextlost", (() => {
                var JD;
                if (!Ce(DD)) return;
                const FD = null !== Vp && je(),
                  kD = null === (JD = window.bloxdRenderDebug) || void 0 === JD ? void 0 : JD.vaos;
                setTimeout((() => {
                  var DD, JD, sD, UD, xD;
                  null === (DD = Lz) || void 0 === DD || DD.glContextLost(FD, kD, null !== (JD = null !== (sD = !1 === (null === (UD = Lu) || void 0 === UD ? void 0 : UD.isStopped) ? Lu.addDistanceInUse() : null) && void 0 !== sD ? sD : null === (xD = ce()) || void 0 === xD ? void 0 : xD.horizontal) && void 0 !== JD ? JD : null)
                }), 0)
              }))
            }(LD);
          const JD = LD;
          Pz.watch(LD, (() => Ce(JD)))
        } catch (RJ) {
          return ND("fetch"), await ge({
            site: wd,
            error: RJ
          }, (() => {
            (0, Hk.showUnsupported)((0, mJ.r)("fetch"), rd.c.fetch, `the previews did not load: ${String(RJ)}`)
          })), null
        }
        let fD;
        ED(), mD("loading" === (0, oJ.x)() ? "load" : "build");
        try {
          fD = await GD
        } catch (RJ) {
          return ND("fetch"), await ge({
            site: wd,
            error: RJ
          }, (() => {
            (0, Hk.showUnsupported)((0, mJ.r)("fetch"), rd.c.fetch, `the ${null!==eD&&void 0!==eD?eD:"client"} build did not load: ${String(RJ)}`)
          })), null
        }
        const nD = (0, Vx.l)(),
          cD = !nD && !0 !== vD.l.getItem(ld),
          iD = !nD && "loading" === (0, oJ.x)();
        mD("load"), await (0, bx.d)(fD, {
          reloadFailedDownload: cD
        }), iD && !(0, oJ.L)() && await (0, bx.d)(fD, {
          reloadFailedDownload: cD
        });
        let YD = !1,
          MD = !1;
        const aD = (0, oJ.q)();
        if (!(0, oJ.L)() && ("compile" === aD || "instantiate" === aD) && (0, oJ.I)()) {
          const DD = (0, oJ.i)();
          console.warn(`${Pd} the wasm client did not ${aD} here (${DD}): loading it again`);
          const JD = await async function(DD) {
            let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Tx,
              FD = !1,
              kD = 0;
            for (const sD of JD) {
              if (!DD.retryable()) break;
              if (DD.outOfMemory() && (FD = !0, "spent" === DD.stepDownMemory())) return {
                recovered: !1,
                tries: kD,
                outOfMemory: FD,
                spent: !0
              };
              if (await DD.sleep(sD), kD++, await DD.retry()) return {
                recovered: !0,
                tries: kD,
                outOfMemory: FD,
                spent: !1
              }
            }
            return FD ||= DD.outOfMemory(), {
              recovered: !1,
              tries: kD,
              outOfMemory: FD,
              spent: !1
            }
          }({
            sleep: DD => (0, pF.c)(DD),
            outOfMemory: () => (0, kk.b)((0, oJ.n)()),
            retryable: oJ.I,
            stepDownMemory: () => "instantiate" !== (0, oJ.q)() || !nt() || (0, Mk.r)() ? "none" : "halve" === (0, Mk.p)() ? "halved" : "spent",
            retry: bx.h
          });
          YD = JD.outOfMemory, MD = JD.spent;
          const {
            tries: FD,
            recovered: kD
          } = JD, sD = kD ? DD : (0, oJ.i)();
          (0, Hk.reportLoadRecovery)({
            step: "load",
            stage: aD,
            oom: YD,
            outcome: kD ? "recovered" : "gaveUp",
            tries: FD,
            detail: sD
          })
        }
        qD ??= performance.now();
        const RD = Iu;
        if (!(0, oJ.L)()) {
          (0, oJ.K)() && "compile" !== aD && "instantiate" !== aD && vD.l.setItem(ld, !0);
          const DD = (0, oJ.q)();
          if (ND("instantiate" === DD || null === DD ? `instantiate_${KD((0,oJ.n)())}` : DD), "call" === DD) fe({
            site: Gk.C,
            error: (0, oJ.n)(),
            header: null
          }, RD);
          else {
            const JD = null !== DD && void 0 !== DD ? DD : "instantiate",
              FD = () => {
                (0, Hk.showUnsupported)((0, mJ.r)(JD), rd.c[JD], (0, oJ.i)())
              },
              kD = "compile" === aD || "instantiate" === aD ? aD : DD;
            if ("compile" === kD || "instantiate" === kD) {
              const DD = YD || (0, kk.b)((0, oJ.n)());
              if (Qz && (DD && nt() ? !MD && "spent" !== (0, Mk.p)(Date.now(), !0) : (0, wJ.l)())) {
                const JD = (0, oJ.i)();
                return (0, Hk.reportLoadReload)((0, mJ.r)(kD), rd.c[kD], JD), ft(`the wasm client ${DD?"ran out of memory to":"did not"} ${kD} here (${JD})`), null
              }(0, Hk.showUnsupported)(DD ? "memory" : (0, mJ.r)(kD), rd.c[kD], (0, oJ.i)())
            } else if ("fetch" === JD) {
              const DD = [fD.url().href, QJ.g.url().href];
              await ge({
                site: wd,
                error: (0, oJ.i)(),
                urls: DD
              }, (() => {
                FD()
              }))
            } else FD()
          }
          return null
        }
        0 === dj && (0, vJ.I)(fD.url()) && (0, Hk.reportUnstreamedCoreLoad)();
        const HD = (0, oJ.z)();
        let gD, PD = RD;
        mD("core");
        try {
          PD = {
            ...RD,
            wasm: HD.qt()
          };
          const {
            Ht: DD
          } = fD.bindings, JD = DD.oR();
          if (JD !== Dk.B) return ND("core_other"), fe({
            site: Gk.d,
            error: `core ABI ${JD}, page ABI ${Dk.B}`,
            header: null
          }, PD), null;
          const [FD, kD] = (0, Dk.te)();
          gD = new DD(FD, kD), kj = gD
        } catch (RJ) {
          return ND(`core_${KD(RJ)}`), fe({
            site: Gk.d,
            error: RJ,
            header: null
          }, PD), null
        }
        ND("ok"), Iu = PD, cu = fD.bindings;
        const lD = new Gk.j(gD, oJ.r, {
          onCrash: DD => {
            var JD;
            null === (JD = Lz) || void 0 === JD || JD.crashed(DD),
              function(DD, JD, FD, kD) {
                if ("webgpu" !== JD || (0, Vx.h)()) return !1;
                const sD = function(DD) {
                  if (DD.site === Gk.g && (0, yk.E)(DD.error)) return "frames_refused";
                  return DD.site === Od && (0, yk.H)(DD.error) ? "start_failed" : null
                }(DD);
                if (null === sD) return !1;
                if (null !== (0, yk.Bb)(sD, kD, (0, rk.b)(DD.error))) return (0, Hk.countRenderLost)(sD, DD.error, xz), !1;
                return rF.L.reloaded(null, !1), (0, Hk.reportRenderReload)("webgpu", "start_failed" === sD ? 0 : 1, FD, {
                  cause: sD,
                  error: DD.error,
                  context: xz,
                  session: Ve(null),
                  hiddenRestores: qF.e.restored
                }), gt(), !0
              }(DD, eD, PD, yD) || fe(DD, PD)
          },
          onNetEvent: Rt,
          onReconnectGrace: jt,
          onJoinPreloadEnded: zt,
          onCoreErrors: (DD, JD) => {
            var FD, kD;
            let sD, UD = 0;
            DD.some((DD => {
              let {
                code: JD
              } = DD;
              return JD === Dk.N.RenderDeviceLost
            })) && ((0, Vx.x)(), (0, GF.e)(), Pz.deviceLost(), "webgpu" === eD && ((0, rk.d)(dz), rF.L.lost(), UD = qF.e.lost(cu) ? qF.e.restored : 0, sD = UD > 0 ? `hiddenRestore${UD}` : void 0)), null === (FD = Lz) || void 0 === FD || FD.coreErrors(DD);
            const xD = () => {
              (0, Hk.reportCoreErrors)(DD, JD, PD, ((DD, JD) => {
                var FD, kD, sD;
                return DD === Dk.N.EnvUnknownSky ? (0, Hk.unknownSkyWords)(DF.e.get("skyBox")) : DD === Dk.N.RenderDeviceLost ? (0, Hk.deviceLossWords)(JD, xz.boundAtMs, performance.now(), UD) : (0, NF.F)(null === (FD = dz) || void 0 === FD ? void 0 : FD.gR(DD, JD), null !== (kD = null === (sD = kp) || void 0 === sD ? void 0 : sD.implInJoinedGame()) && void 0 !== kD ? kD : null)
              }), sD)
            };
            DD.some((DD => {
              let {
                code: JD
              } = DD;
              return JD === Dk.N.EnvUnknownSky
            })) ? queueMicrotask(xD) : xD(), null === (kD = kp) || void 0 === kD || kD.coreErrors(DD)
          },
          onRenderReload: (DD, JD, FD) => {
            ! function(DD, JD, FD, kD, sD, UD) {
              var xD;
              if ((0, Vx.h)()) return;
              const dD = JD === Dk.dd.WEBGPU,
                uD = kD === Dk.dd.PIPELINE_FAILED ? "pipeline_failed" : "lost",
                pD = kD === Dk.dd.RESTORE_LOST,
                zD = dD && (0, rF.t)(xz.adapter, FD, "lost" === uD, pD),
                jD = (0, rk.h)(dz);
              null === (xD = Lz) || void 0 === xD || xD.reload(dD, FD, uD, null === jD || void 0 === jD ? void 0 : jD.message);
              const eD = dD ? (0, yk.Bb)(uD, sD, jD) : null;
              if (null !== eD) {
                (0, Hk.countRenderLost)(uD, jD, xz);
                const JD = void 0 === jD ? "" : ` (${jD.message})`;
                return void DD.crash(Hk.RENDER_RELOAD_SITE, new Error(`${(0,Hk.renderReloadMessage)("webgpu",uD,FD)} and ${eD}${JD}`))
              }
              const yD = dD ? "webgpu" : "webgl1" === UD ? "webgl1" : "webgl";
              "lost" === uD && (0, Vx.x)();
              if (!dD) {
                if (lz.gaveUp(), !(0, wJ.l)()) {
                  (0, Hk.countRenderLost)(uD, jD, xz);
                  const JD = void 0 === jD ? "" : ` (${jD.message})`;
                  return void DD.crash(Hk.RENDER_RELOAD_SITE, new Hk.GraphicsLostError(`${(0,Hk.renderReloadMessage)(yD,uD,FD)} and ${wJ.e}${JD}`))
                }
                console.warn(`${Pd} the GL render device's recovery gave up: the tab reloads once more onto the wasm client`)
              }(0, Hk.reportRenderReload)(yD, FD, Iu, {
                from: "game",
                cause: uD,
                restoreLost: pD,
                adapterRemembered: zD,
                error: jD,
                context: xz,
                session: Ve(DD.sunShadowsHeld()),
                hiddenRestores: qF.e.restored
              }), (0, Vx.r)();
              const hD = (0, tD.h)();
              let rD = !1;
              const GD = () => {
                rD || (rD = !0, dD && "lost" !== uD ? gt() : Oz.reload(gt, dD))
              };
              let BD = null;
              const LD = (0, tD.r)((() => {
                null !== BD && clearTimeout(BD), hD ? setTimeout(GD, ot) : GD()
              }));
              !rD && hD && (BD = setTimeout((() => {
                LD(), GD()
              }), Ht))
            }(lD, DD, JD, FD, yD, eD)
          },
          onEnvEvent: DD => {
            var JD;
            DD.kind === Dk.cb.SkyImages ? null === (JD = Wu) || void 0 === JD || JD.onEvent(DD.payload) : DD.kind === Dk.cb.EnvLighting && (Au = 1 === DD.payload[0])
          },
          onImages: DD => {
            var JD;
            null === (JD = Dp) || void 0 === JD || JD.onEvent(DD)
          },
          onModelRequest: DD => {
            var JD;
            null === (JD = Qu) || void 0 === JD || JD.request(DD)
          },
          onModelTaken: (DD, JD) => {
            var FD;
            null === (FD = Qu) || void 0 === FD || FD.taken(DD, JD)
          },
          onTerrainTexturesWanted: () => {
            queueMicrotask((() => {
              ! function(DD, JD) {
                const FD = nu;
                if (null === FD || DD.isStopped) return;
                FD.restore((DD => {
                  (0, Hk.reportTerrainTextureFailure)(DD, JD)
                })).then((JD => {
                  !1 !== JD || DD.isStopped ? !0 === JD && console.info(`${Pd} terrain textures handed over again after the renderer lost them`) : console.warn(`${Pd} the terrain textures couldn't be handed over again: the terrain draws blank`)
                }))
              }(lD, PD)
            }))
          },
          onKeepAlive: DD => {
            const JD = null === Vp ? void 0 : bp.get(Vp);
            void 0 !== JD && NU(JD, DD)
          },
          onSends: () => {
            ! function(DD) {
              const JD = performance.now();
              if (DD.forEachNetOut(ye), ze(DD), (0, Gk.R)(DD, {
                  worldgen: Yu,
                  mesh: Ru
                }), null !== Gz) try {
                Gz.sendsWent(DD, JD, performance.now())
              } catch (RJ) {
                Nt(RJ)
              }
            }(lD)
          }
        }, "webgpu" === eD);
        if (Lu = lD, null === (UD = RF.wasmNetReady) || void 0 === UD || UD.call(RF, (() => lD.isStopped ? 0 : lD.netKeptFrames)), null !== DD) {
          lD.setAntiCheatProbes(Yd(oJ.r, DD.checks)), DD.watchHeld(Nd.CoreFrame, (() => lD.frame)), DD.watchHeld(Nd.GlueFrame, (() => gD.frame));
          const JD = function(DD, JD) {
            const FD = new Md(JD);
            let kD = !1;
            FD.Yj(DD.Yj());
            const sD = (0, YU.bb)((() => {
              FD.Yj(DD.Yj())
            }), Rd);
            let UD = 6 * (0, YU.R)() | 0;
            const xD = () => {
              ++UD < 6 || (UD = 0, DD.checks.stackCheck() && (kD = !0))
            };
            (0, Zd.g)(xD);
            const dD = () => {
              const JD = DD.checkPadCall();
              0 !== JD && FD.setFlags(JD)
            };
            return (0, Cd.g)(dD), {
              onSend: xD,
              beforeFrame: () => {
                kD && FD.originStackHit() && (kD = !1)
              },
              onEvent: JD => {
                const kD = DD.checkEvent(JD);
                FD.value(Dk.h.ProbeUsedProp, DD.usedProp()), 0 !== kD && FD.setFlags(kD)
              },
              stop: () => {
                (0, YU.fb)(sD), (0, Zd.d)(xD), (0, Cd.e)(dD)
              }
            }
          }(DD, ((DD, JD, FD) => {
            let kD = !1;
            return Ee(lD, (() => {
              kD = lD.rings.input.writeRecord(Dk.zb.AntiCheat, DD, JD, FD, 0)
            })), kD
          }));
          lD.isStopped ? JD.stop() : lu = JD
        }
        ju = (DD, JD, FD) => lD.rings.cmd.writeCmd(DD, JD, FD), tu = DD => lD.rings.cmd.growForCmd(DD), fp = !1, It(), (0, AD.x)(lD, {
          core: gD,
          memory: oJ.r,
          staleOr: (DD, JD, FD, kD) => ge({
            site: DD,
            error: JD
          }, FD, kD),
          reportReplayFault: (DD, JD) => {
            (0, Hk.reportReplayFault)(DD, JD, Iu)
          },
          reportCameraFault: DD => {
            (0, Hk.reportCameraDirectorFault)(DD, Iu)
          },
          audio: qu,
          options: DF.e,
          onNetEvent: Rt,
          sessionInfo: DD => {
            var JD;
            return (null === (JD = Ep) || void 0 === JD ? void 0 : JD.conn) === DD ? Ep.info : null
          },
          onEventOverflow: Yj,
          replayShaderPack: DD => {
            var JD;
            null === (JD = kp) || void 0 === JD || JD.replay(DD)
          },
          hasPackModel: DD => {
            var JD, FD;
            return null !== (null !== (JD = null === (FD = ct()) || void 0 === FD ? void 0 : FD.modelUrl(DD)) && void 0 !== JD ? JD : null)
          },
          connectionSuspended: () => {
            var DD, JD;
            return null !== (DD = null === (JD = Np) || void 0 === JD ? void 0 : JD.resume.isResuming()) && void 0 !== DD && DD
          },
          beforeWrite: () => (!rp && lD.rings.net.cursor > 0 && lt(lD, !1, "all"), !lD.isStopped),
          beforeOp: () => (!rp && lD.netWrittenSinceFrame > 0 && lt(lD, !1, "budget"), !lD.isStopped)
        }), (0, WD.F)({
          lockPointer: () => {
            if (!JU(BD)) return !1;
            try {
              Promise.resolve(BD.requestPointerLock()).catch((() => {}))
            } catch {
              return !1
            }
            return !0
          },
          unlockPointer: () => {
            (0, iJ.c)()
          },
          leaveGame: () => {
            Ej()
          },
          canvas: () => BD
        }), Ou = (0, WD.x)((() => {
          var DD;
          const JD = (0, AD.h)();
          null === (DD = (0, AD.s)()) || void 0 === DD || DD.followCursorAim(!0 === (null === JD || void 0 === JD ? void 0 : JD.isSessionLive) ? JD : null)
        })), cp && lD.setUiPrefs(cp);
        Cp && lD.setEnvPrefs(Cp);
        Zp && lD.setLookPrefs(Zp);
        const OD = Yx ? Mx(Yx.preventMovement) : null;
        OD && lj(OD);
        const QD = (0, Mk.m)(),
          XD = (0, Mk.h)(lD, QD);
        vu = QD.basis, (0, ks.g)((0, Ok.e)(null === XD ? null : (0, Yk.r)(XD), (0, Ok.j)())), gu = XD;
        const wD = lJ();
        let DJ = 1 / 0,
          JJ = !0,
          FJ = QD.shedFootprintBytes;
        const kJ = new AU.e(wD, (() => gD.ze()), (DD => {
          lD.crash(Gk.t, DD)
        }));
        Hu = kJ, ou = kJ, (0, Xk.i)(ie), null !== XD && kJ.setCeiling(Math.min((0, AU.m)(XD), DJ, (0, Mk.o)()));
        if (JJ) {
          kJ.setShed((DD => {
            const JD = lD.shedMemory("joinReserve" !== DD && "gcPressure" !== DD);
            return null !== JD && (null === gu || JD < gu) && (gu = JD, (0, ks.g)((0, Ok.e)((0, Yk.r)(JD), (0, Ok.j)()))), JD
          }), ((DD, JD, FD) => {
            1 === JD ? (0, Hk.reportMemoryShed)(DD, FD, Iu) : console.warn(`${Pd} wasm memory: shed again (${DD}): shed ${JD}`, FD.wasmMemoryShed)
          }), (() => lD.addDistanceInUse()));
          const DD = (0, yk.gb)(HD),
            JD = new Xx.d(FJ, {
              storedChunks: () => gD.lR(),
              gpuBytes: () => {
                var JD;
                return null !== (JD = null === DD || void 0 === DD ? void 0 : DD.wR()) && void 0 !== JD ? JD : 0
              },
              jsHeapBytes: Xx.j,
              jsHeapFloorBytes: (0, Xx.i)((0, Ak.d)())
            });
          kJ.setFootprint(JD), Ud(JD), (0, hx.i)({
            footprint: () => {
              var DD, FD;
              return null !== (DD = null === (FD = JD.last()) || void 0 === FD ? void 0 : FD.totalBytes) && void 0 !== DD ? DD : null
            },
            sheds: () => kJ.shedCount
          }), (0, Ds.h)("wasm", kJ, Le)
        }
        window.addEventListener("pagehide", Ke), document.addEventListener("visibilitychange", Wt), window.addEventListener("pagehide", At), window.addEventListener("pagehide", vt), window.addEventListener("pagehide", Pt), !1;
        const [sJ, UJ] = (0, Pk.e)(), xJ = (0, hx.e)();
        Iz = (0, Ok.l)((DD => {
          const JD = (0, Ok.r)(DD, (0, Ok.j)());
          xJ.setTarget(JD);
          const FD = (0, yx.i)(JD, xJ.distanceCeiling());
          return lD.setChunkAddDistance(FD.horizontal, FD.vertical)
        }), {
          horizontal: sJ,
          vertical: UJ
        }), lD.setAmbientOcclusion(!0 !== vD.h.getItem("disableAmbientOcclusion")), lD.setPoseLod(!0 !== vD.h.getItem(oD.R)), lD.setReleaseHiddenDayNight(function(DD, JD) {
          return "ios" === DD || "rust_webgl1" === JD
        }((0, wk.pageOperatingSystem)(), (0, Vx.G)())), lD.setDebugLog(Dk.Q.Look, !0), lD.setDebugLog(Dk.Q.CameraSet, !0), (0, zd.startLookDebug)("wasm", {
          look: () => lD.takeDebugLog(Dk.Q.Look),
          cameraSets: () => lD.takeDebugLog(Dk.Q.CameraSet)
        }), (0, Ys.n)("remesh") && (lD.setDebugLog(Dk.Q.Remesh, !0), dJ = () => lD.takeDebugLog(Dk.Q.Remesh), hd = new yd((0, jd.n)(), dJ));
        var dJ;
        const uJ = function(DD, JD, FD, kD) {
          const sD = new SU,
            UD = DD => vD.h.getItem(DD);
          sD.sync(UD, JD), (0, LF.ab)();
          const xD = (0, uD.j)("customBindingsChanged", (() => {
            sD.sync(UD, JD)
          }));
          (0, ts.i)(JD);
          const dD = new Set,
            pD = (0, WD.x)((() => {
              var DD;
              dD.size > 0 && (0, es.p)() && !0 === (null === (DD = (0, AD.h)()) || void 0 === DD ? void 0 : DD.localPlayerAlive()) && uD.h.zj("usedKeyboard")
            })),
            zD = jU.e.heldSizer((() => (0, HF.n)(DD))),
            jD = pU(DD, JD, {
              prevents: DD => sD.prevents(DD) && !(0, es.I)(),
              keyPressed: DD => {
                sD.moves(DD) && (dD.add(DD), (0, es.p)() ? uD.h.zj("usedKeyboard") : ps.f && (0, fJ.l)(fJ.e.get("gameState")) && !(0, es.x)() && uD.h.zj(hD.M))
              },
              keyReleased: DD => {
                dD.delete(DD)
              },
              keysReleased: () => {
                dD.clear()
              },
              resized: () => {
                nU.m.measure(DD.getBoundingClientRect()), (0, tU.l)()
              },
              sizeCanvas: zD,
              watchRenderScale: JD => {
                const FD = (0, HF.q)(DD, JD),
                  kD = jU.e.onRelease(JD),
                  sD = zU.c.onRelease(JD);
                return () => {
                  FD(), kD(), sD()
                }
              },
              coverHeld: () => zU.c.isHeld(),
              touchStarting: () => {
                nU.m.measure(DD.getBoundingClientRect())
              },
              viewShown: FD,
              touchUiShown: () => fJ.e.get("isTouchScreen"),
              ctrlCombosAreGames: es.p,
              inspect: (DD, JD, FD) => {
                sD.checks(JD, FD) && kD(DD)
              },
              canLock: () => JU(DD)
            }),
            tD = (0, Zk.b)(JD);
          return () => {
            xD(), pD(), (0, ts.i)(null), tD(), jD()
          }
        }(BD, ((DD, JD, FD, kD, sD) => {
          Ee(lD, (() => {
            lD.rings.input.writeRecord(DD, JD, FD, kD, sD)
          })), !Gp && (0, VU.e)(DD, sD) && (0, VU.d)((() => {
            Lu !== lD || Jj || lD.isStopped || !te() || lt(lD, !1, "budget", !1)
          }))
        }), (() => Xz), (DD => {
          var JD;
          null === (JD = lu) || void 0 === JD || JD.onEvent(DD)
        }));
        if (lD.isStopped) return uJ(), null;
        Eu = uJ;
        const pJ = () => !lD.isStopped && !Dj;
        if (lD.isStopped) return null;
        sj = (0, oJ.P)((() => {
          "call" === (0, oJ.q)() && lD.crash(Gk.C, (0, oJ.n)())
        }));
        const zJ = (0, Gk.S)(lD.rings.worker, (() => {
          lt(lD, !1, document.hidden ? "all" : "budget")
        }));
        Yu = function(DD, JD, FD) {
          return Ye().then((DD => {
            let {
              prefetchWorldgenWorker: JD
            } = DD;
            JD()
          }), (() => {})), new nd({
            module: (0, oJ.u)(),
            decodeSettings: DD => {
              const JD = (0, AD.s)();
              if (null === JD) throw new Error("no game code to decode the world-gen seed with");
              return JD.decodeMapSettings(DD)
            },
            loadWorker: Me,
            onMapWithoutWorldgen: () => {
              Ne((DD => {
                let {
                  stopWorldgenWorkerPrefetch: JD
                } = DD;
                JD()
              }))
            },
            onLoadFailed: DD => {
              (0, Hk.reportWorldgenLoadFailure)(DD, Iu)
            },
            onWorkerLost: (DD, JD) => {
              !async function(DD, JD, FD) {
                const kD = DD === Ld || DD.startsWith(Sd);
                if (!kD || JD) return void FD.Bj(kD);
                const sD = () => {
                  FD.Bj(!0)
                };
                let UD;
                try {
                  UD = await FD.scriptUrl()
                } catch {
                  return void sD()
                }
                await FD.staleOr({
                  site: Gk.N,
                  error: new Error(`a world-gen worker's load failed (${DD}): ${UD}`),
                  urls: [UD]
                }, sD)
              }(DD, JD, {
                scriptUrl: async () => {
                  const {
                    worldgenWorkerScriptUrl: DD
                  } = await Ye();
                  return DD()
                },
                staleOr: (DD, JD) => ge(DD, JD, {
                  stillWanted: FD
                }),
                Bj: JD => {
                  (0, Hk.reportWorldgenWorkerLost)(DD, JD, Iu, {
                    build: (0, mU.f)(),
                    ageMs: (0, Qk.E)()
                  })
                }
              })
            },
            onStartTimeout: DD => {
              (0, Hk.reportWorkerStartTimeout)(Gk.N, DD, Iu)
            },
            onGaveUp: DD => {
              (0, Hk.reportWorldgenGaveUp)(DD, Iu)
            },
            onMemoryStats: DD => {
              var JD;
              null === (JD = Hu) || void 0 === JD || JD.noteWorldgen(DD)
            },
            onMemoryGone: () => {
              var DD;
              null === (DD = Hu) || void 0 === DD || DD.worldgenGone()
            },
            write: (FD, kD, sD, UD, xD) => {
              Ee(DD, (() => {
                DD.rings.worker.writeWorkerRecord(FD, kD, sD, 0, UD, xD) || DD.crash(Gk.N, `a world-gen record of kind ${kD} did not fit the worker-in ring`)
              })), JD()
            }
          })
        }(lD, zJ, pJ), Ru = function(DD, JD) {
          return new XU({
            module: (0, oJ.u)(),
            loadWorkers: async () => {
              const [{
                createMeshWorker: DD
              }, JD] = await Promise.all([FD.e(58).then((() => FD(56536))), Promise.resolve().then((() => FD(105))).then((DD => {
                let {
                  isMobile: JD
                } = DD;
                return JD()
              }), (() => !1))]);
              return {
                create: DD,
                count: (0, jF.c)(JD),
                maxKeptLightStates: JD || (0, zF.h)() ? 1 : void 0
              }
            },
            write: (FD, kD, sD, UD, xD, dD) => {
              (0, tU.k)(), Ee(DD, (() => {
                DD.rings.worker.writeWorkerRecord(FD, kD, sD, UD, xD, dD) || DD.crash(Gk.w, `a meshing record of kind ${kD} did not fit the worker-in ring`)
              })), JD()
            },
            onWorkerLost: DD => {
              (0, Hk.reportWorkerLost)(Gk.w, DD, Iu)
            },
            onLightFault: (DD, JD) => {
              (0, Hk.reportLightFault)(DD, JD, Iu)
            },
            onStartTimeout: DD => {
              (0, Hk.reportWorkerStartTimeout)(Gk.w, DD, Iu)
            },
            onMemoryStats: (DD, JD) => {
              var FD;
              null === (FD = Hu) || void 0 === FD || FD.noteMeshWorker(DD, JD)
            },
            onMemoryGone: DD => {
              var JD;
              null === (JD = Hu) || void 0 === JD || JD.meshWorkerGone(DD)
            },
            fail: (JD, FD) => {
              const kD = () => {
                DD.crash(Gk.w, void 0 === FD ? JD : new Error(JD, {
                  cause: FD
                }))
              };
              void 0 !== FD ? ge({
                site: Gk.w,
                error: FD
              }, kD) : kD()
            }
          })
        }(lD, zJ), Nj();
        const jJ = (0, ex.p)(dF.clientSideServerUrls.staticUrl, {
            onTableFailed: DD => {
              ge({
                site: Hk.MODEL_FEED_SITE,
                error: DD
              }, (() => {}), {
                stillWanted: pJ
              })
            },
            packUrl: DD => {
              var JD, FD;
              return null !== (JD = null === (FD = ct()) || void 0 === FD ? void 0 : FD.modelUrl(DD)) && void 0 !== JD ? JD : null
            }
          }),
          tJ = function(DD, JD, FD) {
            const kD = FD => {
              var kD, sD;
              return null !== (kD = null === (sD = JD()) || void 0 === sD ? void 0 : sD.drawnUrl(FD)) && void 0 !== kD ? kD : DD.url(FD)
            };
            return (0, jx.j)((0, Jx.m)(kD), FD)
          }(jJ, (() => Qu), ct),
          eJ = xJ.sessionPace(),
          yJ = new Jx.d(tJ, (DD => {
            console.warn(`${Pd} image ${DD.key.kind}:${DD.key.index}:${DD.key.word} failed`, DD.error)
          }), {
            pace: eJ
          });
        Dp = yJ, Jp = new ux(lD, tJ, ((DD, JD) => {
          void 0 === JD ? console.warn(`${Pd} ${DD}`) : Zt(DD, JD)
        }));
        const hJ = new zx.g(jJ, function(DD, JD) {
          let kD = !1,
            sD = null,
            UD = null;
          const xD = {
              onUnavailable: (FD, kD) => {
                UD ??= ge({
                  site: Hk.MODEL_POOL_SITE,
                  error: FD,
                  urls: kD
                }, (() => {
                  (0, Hk.reportModelPoolFailure)(FD, DD)
                }), {
                  stillWanted: JD
                })
              },
              onWorkerLost: JD => {
                (0, Hk.reportWorkerLost)(Hk.MODEL_POOL_SITE, JD, DD)
              },
              onModuleRetry: (JD, FD) => {
                (0, Hk.reportModelsModuleRetry)(JD, FD, DD)
              }
            },
            dD = FD.e(60).then((() => FD(56544))).then((DD => {
              let {
                pageModelPool: JD
              } = DD;
              if (kD) return null;
              const FD = JD(xD);
              return sD = FD.unlisten, Xu = FD.pool, Nj(), FD.pool
            }), (DD => (kD || xD.onUnavailable(DD, void 0), null)));
          return wu = () => {
            var DD;
            kD = !0, null === (DD = sD) || void 0 === DD || DD(), Xu = null
          }, (DD, JD) => dD.then((FD => {
            var kD;
            return null !== (kD = null === FD || void 0 === FD ? void 0 : FD.build(DD, JD)) && void 0 !== kD ? kD : (0, rx.w)(DD, "the model workers did not load")
          })).then((DD => null !== UD && (0, rx.l)(DD) ? UD.then((() => DD)) : DD))
        }(PD, pJ), (DD => {
          DD.startup ? (Ge(), ge({
            site: Hk.MODEL_FEED_SITE,
            error: DD.error,
            urls: "" === DD.url ? void 0 : [DD.url]
          }, (() => {
            (0, Hk.reportModelFailure)(DD, PD)
          }))) : (0, Hk.reportModelFailure)(DD, PD)
        }), {
          pace: eJ,
          onWritten: (DD, JD) => {
            yJ.glbWritten(DD, JD)
          },
          onTaken: (DD, JD) => {
            yJ.glbTaken(DD, JD)
          },
          onPackFileFailed: (DD, JD) => {
            console.warn(`${Pd} the texture pack's model file ${DD} failed: the shipped one loads`, JD)
          }
        });
        Qu = hJ;
        const rJ = new Ux.f(lD);
        nu = rJ, rJ.swap((DD => {
          const JD = () => {
            (0, Hk.reportTerrainTextureFailure)(DD, PD)
          };
          if (cz) return void JD();
          const FD = () => !cz,
            kD = null === DD.url ? void 0 : [DD.url];
          ge({
            site: Gk.L,
            error: DD.error,
            urls: kD
          }, JD, {
            stillWanted: FD
          })
        })).then((DD => {
          null !== DD && (DD || lD.isStopped || console.warn(`${Pd} the core refused the terrain textures: terrain draws untextured`), dp(lD))
        }));
        const GJ = new WF(lD, ((DD, JD) => {
          console.warn(`${Pd} ${DD}`, ...void 0 === JD ? [] : [JD])
        }));
        GJ.feed(), null !== eD && function(DD, JD, kD, sD, UD, xD) {
          let dD = null,
            pD = null,
            zD = !1;
          const jD = {
            textures: null,
            stop: () => {
              var DD, JD;
              zD = !0, null === (DD = pD) || void 0 === DD || DD(), null === (JD = dD) || void 0 === JD || JD(), tx.c.setSettled(null), null !== cu && Gj.clear(cu)
            }
          };
          fu = jD, pD = Vt().follow((pD => {
            null !== pD && Promise.all([FD.e(298), FD.e(63)]).then((() => FD(56494))).then((FD => {
              let {
                PackTextures: tD
              } = FD;
              if (zD || DD.isStopped) return;
              const eD = new tD({
                feed: pD,
                terrain: JD,
                backend: kD,
                stopped: () => DD.isStopped,
                landed: () => {
                  dp(DD)
                },
                packSwapped: () => {
                  (0, jx.h)(sD), xD.feed((() => async function(DD) {
                    const JD = null === DD ? null : await DD.averageColours;
                    return null === JD ? AF() : wF(JD)
                  }(eD.assets))), (0, px.n)(eD.files()), UD.refresh().then((DD => {
                    null !== DD && console.info(`${Pd} texture pack models: ${DD.resent} of ${DD.delivered} files written again, ${DD.refetched} refetched`)
                  }))
                },
                settled: (DD, JD, FD) => {
                  var kD;
                  (tx.c.setSettled({
                    state: DD,
                    files: JD
                  }), function(DD, JD, FD) {
                    const kD = null === DD.gameSource && (0, gk.h)(DD.pack);
                    if (null === JD) return;
                    const sD = (0, Rk.i)(JD.error),
                      UD = kD ? "settings" : JD.source;
                    uD.h.zj(Rk.b, {
                      failure: sD,
                      source: UD,
                      pack: vk(DD)
                    }), (0, Hk.reportTexturePackKeptOut)(UD, sD, JD.error, FD)
                  }(DD, FD, Iu), null === FD) && function(DD) {
                    const JD = cu;
                    null !== JD && Gj.apply(JD, DD).then((JD => {
                      JD && DD && console.info(`${Pd} the texture pack's animations are in (${Object.keys(DD).length} files)`)
                    }))
                  }(null === (kD = DD.pack) || void 0 === kD ? void 0 : kD.animations)
                },
                settling: () => {
                  tx.c.setSettled(null)
                },
                warn: Zt,
                maxTextureSize: () => Promise.resolve((0, yk.Rb)(document.createElement("canvas")))
              });
              jD.textures = eD, dD = eD.start()
            }), (DD => {
              console.warn(`${Pd} the texture pack's terrain didn't load: the built atlas stays`, DD)
            }))
          }))
        }(lD, rJ, eD, yJ, hJ, GJ);
        const BJ = () => {
            lD.setTextureLayers("")
          },
          nJ = DD => {
            (xF ??= FD.e(78).then((() => FD(56553))).then((DD => {
              let {
                TEXTURE_NAMES: JD
              } = DD;
              return JD
            }), (DD => {
              throw xF = null, DD
            })), xF).then((DD => {
              lD.setTextureLayers(DD) || lD.isStopped || (console.warn(`${Pd} the core refused the texture names: textured Boxes draw textureNotFound`), BJ())
            }), (JD => {
              if (lD.isStopped) return;
              const [FD, ...kD] = DD;
              void 0 === FD ? ge({
                site: Hk.TEXTURE_NAMES_SITE,
                error: JD
              }, (() => {
                console.warn(`${Pd} the texture names didn't load, so textured Boxes draw textureNotFound`, JD), BJ()
              }), {
                stillWanted: pJ
              }) : setTimeout((() => {
                nJ(kD)
              }), FD)
            }))
          };
        if (nJ(uu), null !== eD && !await async function(DD, JD, FD, kD, sD, UD) {
            var xD;
            const dD = (0, yk.gb)(FD);
            if (null === dD) return DD.crash(Od, new Error(`this ${kD} build has no openRenderer`)), !1;
            let uD;
            dz = dD, (0, fF.h)(dD);
            try {
              var pD, zD, jD, tD;
              const xD = null !== (pD = null === (zD = Gu) || void 0 === zD ? void 0 : zD.pagePreviews()) && void 0 !== pD ? pD : null,
                eD = null !== (jD = null === (tD = Gu) || void 0 === tD ? void 0 : tD.previewModule(FD)) && void 0 !== jD ? jD : null;
              if (null === xD || null === eD) {
                null === xD || void 0 === xD || xD.endSession(!1), uD = (0, HF.h)().sampleCount, await (0, yk.h)(JD, dD, UD, qt, uD, await sD), hF.d.noteOpened();
                const DD = (0, yk.v)(FD);
                null === DD && console.warn(`${Pd} this ${kD} build has no image registry: sky and model images won't show`), (0, sx.f)(DD)
              } else {
                (0, Vx.h)() && await (0, SJ.h)();
                const FD = (0, Vx.H)();
                if (null !== FD) {
                  const JD = (0, rk.h)(dD),
                    kD = `${FD.why}${void 0===JD?"":` (${JD.message})`}`;
                  return DD.crash(Hk.RENDER_RELOAD_SITE, FD.webgpu ? new Error(kD) : new Hk.GraphicsLostError(kD)), !1
                }
                uD = await xD.bindSession(eD, JD, (async DD => (0, yk.L)(dD, Od, UD, DD, qt, await sD)))
              }
            } catch (RJ) {
              return function(DD) {
                if (!Qz || !(0, hk.l)(DD) || (0, Vx.h)()) return !1;
                if (!(0, wJ.l)()) return wJ.y && (DD.message += Lt), !1;
                return (0, wJ.D)(), (0, Hk.reportGlOpenReload)(DD.message), St(), ft(`the renderer couldn't open (${DD.message})`), !0
              }(RJ) || DD.crash(Od, RJ), !1
            }(function(DD, JD) {
              const FD = DD,
                {
                  requestCapture: kD,
                  takeCapture: sD
                } = FD;
              if ("function" !== typeof kD || "function" !== typeof sD) return;
              const UD = {
                request() {
                  kD.call(FD, JD)
                },
                take() {
                  var DD;
                  return null !== (DD = sD.call(FD)) && void 0 !== DD ? DD : null
                }
              };
              window[gx] = UD
            })(JD, uD), hz = uD, sz = !0;
            const eD = performance.now();
            return xz.boundAtMs = null !== (xD = (0, Vx.L)()) && void 0 !== xD ? xD : eD, xz.indirectHangs = (0, Vx.A)(), xz.restoresSkipped = (0, Vx.P)(), console.info(`${Pd} ${kD} renderer bound at ${Math.round(eD)} ms`), !DD.isStopped
          }(lD, gD, HD, eD, rD, LD)) return null;
        null !== eD && null !== SD && (Bz = new ws(SD, LD !== BD, {
          runMid: DD => Jj || Gp ? Dk._b.Refused : lD.renderMid(DD),
          midRefusal: DD => Jj || Gp ? jp : lD.midRefusal(DD),
          inGame: () => Xz && je() && Mt()
        }));
        if (null !== eD) {
          var qJ, IJ, cJ;
          (0, OJ.t)(eD);
          const DD = function(DD, JD, FD) {
            return {
              canvas: JD,
              maxTextureSize: Ix,
              bj: FD,
              resize: (DD, JD, FD) => {
                (0, ts.s)(Dk.zb.Resize, 0, DD / FD, JD / FD, (0, ts.h)(FD))
              },
              restoreSize: () => {
                const JD = (0, HF.n)(DD);
                null !== JD && (0, ts.s)(Dk.zb.Resize, 0, JD.cssWidth, JD.cssHeight, (0, ts.h)(JD.renderScale))
              },
              onFrameDrawn: DD => (cx.add(DD), () => {
                cx.delete(DD)
              })
            }
          }(BD, LD, (() => !lD.isStopped && je()));
          Uz = DD, FD.e(280).then((() => FD(38320))).then((JD => {
            let {
              devTools: FD
            } = JD;
            lD.isStopped || FD.setHost(Zx(DD))
          }), (DD => {
            console.warn(`${Pd} the developer tools didn't load: no captures this session`, DD)
          }));
          const JD = "webgpu" === eD && null !== (qJ = null === jD || void 0 === jD || null === (IJ = jD.adapter) || void 0 === IJ ? void 0 : IJ.vendor) && void 0 !== qJ ? qJ : null;
          rz = {
            backend: eD,
            canvas: LD,
            element: BD,
            fallbackReason: null !== (cJ = null === jD || void 0 === jD ? void 0 : jD.reason) && void 0 !== cJ ? cJ : null,
            adapterVendor: JD
          }, Et();
          try {
            (0, tU.t)(eD, LD, JD)
          } catch (RJ) {
            (0, tU.x)(), console.error(`${Pd} the quality steps didn't start`, RJ)
          }
        }
        const {
          storagePullBreaks: CJ,
          splitPassBreaks: ZJ
        } = await rD;
        ZJ && console.warn(`${Pd} split_pass_breaks on: Windows Adreno 7xx (N-103) or ?sceneDepth=off`);
        const VJ = function(DD, JD, FD) {
          var kD;
          const sD = null !== (kD = null === DD || void 0 === DD ? void 0 : DD.reason) && void 0 !== kD ? kD : "none";
          return vx.has(sD) ? {
            messageKey: JD ? "shaderPack:failedWebGpuDisabledUntilRestart" : "shaderPack:failedNoWebGpu",
            noAdapter: !0
          } : "not_requested" === sD && "override" === (null === DD || void 0 === DD ? void 0 : DD.source) ? {
            messageKey: "shaderPack:failedRendererOverride",
            noAdapter: !1
          } : {
            messageKey: Px.has(sD) && !FD ? "shaderPack:failedWebGpuOff" : "shaderPack:failedNoWebGpu",
            noAdapter: !1
          }
        }(jD, (0, rF.l)(), (0, BF.b)());
        if ((0, Ys.n)("webgpuloss")) {
          var bJ, TJ;
          const DD = {
            backend: eD,
            reason: null !== (bJ = null === jD || void 0 === jD ? void 0 : jD.reason) && void 0 !== bJ ? bJ : null,
            source: null !== (TJ = null === jD || void 0 === jD ? void 0 : jD.source) && void 0 !== TJ ? TJ : null,
            storagePullBreaks: CJ,
            noWebGpu: VJ.messageKey
          };
          (0, pd.d)((JD => {
            JD.noteWasmPick(DD)
          }))
        }
        const KJ = "webgpu" === eD;
        if (kp = (0, LJ.f)(KJ ? lD : null, KJ && null !== (xD = null === (dD = Gu) || void 0 === dD ? void 0 : dD.pagePreviews().Ct) && void 0 !== xD ? xD : null, VJ, Zt), Jj) return null;
        if (kJ.reserveAtJoin((0, AU.k)(null !== XD && void 0 !== XD ? XD : Yk.i)), lD.isStopped) return null;
        const EJ = function() {
            const DD = (0, Hx.g)();
            return null === DD ? null : new ox(DD)
          }(),
          YJ = DD => {
            var JD, FD;
            if (Lu === lD) {
              if (ep = performance.now(), yp = !1, null !== EJ && void 0 !== EJ && EJ.skips(DD, Mt())) return Bp++, void requestAnimationFrame(YJ);
              if (null === (JD = Bz) || void 0 === JD || JD.animationFrame(DD), null !== Gz) try {
                Gz.animationFrame(DD)
              } catch (RJ) {
                Nt(RJ)
              }
              if (function(DD, JD) {
                  return JD && !Jj && !Gp && te() && je() && DD.framePaces(performance.now())
                }(lD, Xz)) {
                var kD;
                if (Bp++, Kz.animationFrame(ep, "paced", Xz), lD.writePendingInput(), (0, WD.h)(DD, Ot), Yt(!1, DD), null !== Gz) try {
                  Gz.framePaced()
                } catch (RJ) {
                  Nt(RJ)
                }
                return null === (kD = Bz) || void 0 === kD || kD.afterAnimationFrame(DD, "paced", ep), void requestAnimationFrame(YJ)
              }
              lt(lD, Xz, "budget", !0, "animationFrame") && (Kz.animationFrame(ep, lD.lastFrameKind, Xz), (0, SF.h)(lD.lastFrameKind) && je() && (0, WD.h)(DD, Ot), Yt(Xz && oz, DD), Pz.frame(lD.lastFrameKind, Xz && je(), DD), lz.frame(lD.lastFrameKind, Xz && je()), (0, SF.d)(lD.lastFrameKind) && rF.L.drew(), Ie(lD), kJ.afterFrame(), null === (FD = Bz) || void 0 === FD || FD.afterAnimationFrame(DD, lD.lastFrameKind, ep), requestAnimationFrame(YJ))
            }
          },
          NJ = () => {
            requestAnimationFrame(YJ), lD.warmBeforeJoin((0, KU.b)(null), Gk.p.Home)
          };
        ! function(DD, JD) {
          return function(DD, JD, FD) {
            return "after_answer" === FD && DD && "webgpu" !== JD
          }(DD, JD, sF.e.wasm_boot_after_matchmake_v1)
        }(Qz, eD) ? NJ(): (0, FF.j)(zu).then((() => {
          Jj || lD.isStopped || NJ()
        }));
        0 === dj && function(DD) {
          if (DD.has("inputLog") && (0, fU.k)((DD => {
              let {
                action: JD,
                down: FD,
                press: kD
              } = DD;
              console.info(`${qU} input ${JD} ${FD?"down":"up"} press ${kD} at ${performance.now().toFixed(1)}`)
            })), DD.has("inputDump")) {
            const DD = [];
            IU = DD, Object.assign(window, {
              bloxdInputDump: () => DD.join("\n")
            })
          }
        }(new URLSearchParams(window.location.search));
        return Pu = function(DD) {
          let JD = null;
          const FD = () => {
              null !== JD && (clearInterval(JD), JD = null)
            },
            kD = () => {
              document.hidden ? JD ??= setInterval((() => {
                He(DD) || FD()
              }), du) : FD()
            };
          return document.addEventListener("visibilitychange", kD), kD(), () => {
            FD(), document.removeEventListener("visibilitychange", kD)
          }
        }(lD), lD
      })(DD).then((DD => {
        var FD;
        (JD(Iu), Tu(null !== DD), null !== DD ? (ID = performance.now(), MD("ok"), Ez.reach("core_ready", performance.now())) : (YD(), Ez.done()), Zu(DD), null === DD) ? null === (FD = Gu) || void 0 === FD || FD.pagePreviews().endSession(null === (0, oJ.q)()): xp("booted")
      }), (DD => {
        JD(Iu), Tu(!1), YD(), Ez.done(), Zu(null), fe({
          site: Qd,
          error: DD,
          header: null
        }, Iu)
      }))
    }

    function rj() {
      const DD = cu;
      null !== DD && pj().then((JD => {
        let {
          pageBuiltInAnimationPack: FD
        } = JD;
        FD().provide(DD)
      }), (DD => {
        console.warn(`${Pd} the built-in animation pack's chunk did not load: lifeforms stay in their rest pose`, DD)
      }))
    }
    const Gj = new class {
      constructor(DD) {
        this.deps = DD, this.latest = 0, this.held = null
      }
      forgetInstance() {
        this.latest++, this.held = null
      }
      apply(DD, JD) {
        return this.load(DD, JD, 0)
      }
      async load(DD, JD, FD) {
        var kD;
        const sD = ++this.latest,
          UD = this.deps.compiler;
        if (void 0 === JD || null === JD || "object" !== typeof JD || 0 === Object.keys(JD).length || null === UD) return this.drop(DD), !1;
        if ((null === (kD = this.held) || void 0 === kD ? void 0 : kD.module) === DD && (0, pk.Ed)(this.held.files, JD)) return !1;
        try {
          const [FD, kD] = await Promise.all([UD(), this.deps.builtIns()]);
          if (sD !== this.latest) return !1;
          const xD = await FD(JD, ek, {
            builtIns: kD
          });
          if (sD !== this.latest) return !1;
          const dD = this.call(DD, xD);
          if (void 0 === dD) throw new tk("the compiled animations didn't read against the built-in pack");
          return this.held = {
              module: DD,
              files: JD
            },
            function(DD) {
              for (let JD = 0; JD + 2 < DD.length; JD += 3) {
                ("error" === DD[JD] ? console.error : console.warn)(`Animation for the texture pack: ${DD[JD+1]}: ${DD[JD+2]}`)
              }
            }(dD), !0
        } catch (dD) {
          var xD;
          if (sD !== this.latest) return !1;
          this.drop(DD), 0 === FD && this.deps.warn("the texture pack's animations didn't load: lifeforms play the built-in ones", dD);
          const kD = (null !== (xD = this.deps.retryAfterMs) && void 0 !== xD ? xD : jk)[FD];
          return void 0 === kD || dD instanceof tk || (0, zk.j)(DD) || setTimeout((() => {
            sD === this.latest && this.load(DD, JD, FD + 1)
          }), kD), !1
        }
      }
      call(DD, JD) {
        try {
          return DD.fR(JD)
        } catch (FD) {
          throw (0, zk.k)(DD, FD), FD
        }
      }
      clear(DD) {
        this.latest++, this.drop(DD)
      }
      drop(DD) {
        const JD = this.held;
        if (this.held = null, (null === JD || void 0 === JD ? void 0 : JD.module) === DD && !(0, zk.j)(DD)) try {
          this.call(DD, null)
        } catch {}
      }
    }({
      compiler: Uk.c,
      builtIns: async () => {
        const {
          pageBuiltInAnimationPack: DD
        } = await pj();
        return DD().whenSet()
      },
      warn: Zt
    });
    async function Bj(DD, JD) {
      let kD = !1;
      await Lj({
        matchmake: async () => {
          const {
            guestJoinTarget: sD,
            guestJoinWithPack: UD
          } = await FD.e(158).then((() => FD(56451)));
          return kD ? sD(DD, JD, Tt()) : (kD = !0, UD(DD, JD, (JD => it(DD, JD)), Tt))
        },
        onFailure: DD => {
          (0, Hk.showJoinFailure)(DD, Iu)
        },
        rejoin: Hj,
        invalidateTrafficCode: oj
      })
    }
    async function Lj(DD) {
      var JD;
      let {
        matchmake: FD,
        onFailure: sD,
        rejoin: UD,
        invalidateTrafficCode: xD,
        pageReady: dD,
        signal: uD
      } = DD;
      const pD = () => !0 === (null === uD || void 0 === uD ? void 0 : uD.aborted);
      let zD;
      null === (JD = xj) || void 0 === JD || JD.cancel();
      const jD = tx.c.rejoinHold();
      ip = null, ke(), (0, Wk.d)();
      const tD = (0, Qk.bb)("wasm", Te);
      let eD = !1,
        yD = performance.now();
      try {
        if (!await iu) return {
          kind: "stopped"
        };
        if (pD()) return {
          kind: "yD"
        };
        zj().catch((() => {}));
        let DD = await FD();
        var rD, GD;
        if (yD = performance.now(), !pD()) be(null !== (rD = null === (GD = DD.target.session) || void 0 === GD ? void 0 : GD.gameNameWithVariation) && void 0 !== rD ? rD : null);
        const JD = () => performance.now() - DD.matchedAt <= DD.freshMs,
          kD = fj(DD.target).catch((() => {}));
        if (JD() && !pD() && (zD = new gU(DD.target, {
            signal: uD
          })), pD()) {
          if (Uj) return {
            kind: "yD"
          }
        } else Se();
        const sD = performance.now();
        let xD = () => {};
        pD() || (xD = function(DD, JD) {
          aD(), DD || VD || null !== ZD && "ok" !== ZD || (VD = !0, (0, hD.L)("wasm_boot_wait", performance.now(), `${CD}:${JD()}:${(0,LD.g)()}`)), iD++;
          let FD = !1;
          return () => {
            FD || (FD = !0, iD--)
          }
        }(Cu, gJ.k), null === uD || void 0 === uD || uD.addEventListener("abort", xD, {
          once: !0
        }));
        const jD = await bu;
        if (xD(), null === uD || void 0 === uD || uD.removeEventListener("abort", xD), null === jD) return {
          kind: "stopped"
        };
        var BD;
        if (function(DD) {
            var JD, FD;
            if (SD.b.markGameEngineConstructed(), cD) return;
            cD = !0;
            const kD = Math.max(DD, null !== (JD = nD) && void 0 !== JD ? JD : DD);
            (0, fD.f)("ready", Math.max(0, (null !== (FD = qD) && void 0 !== FD ? FD : kD) - kD) / 1e3)
          }(sD), pD() || (null !== qD && null !== ID ? (0, hD.L)("wasm_core_ready", ID) : console.warn("[bloxd-wasm-client] a join found the core before boot marked its steps"), DD.target.session && au(DD.target.session.gameNameWithVariation)), await kD, !JD() && !pD()) null === (BD = zD) || void 0 === BD || BD.rematched(), DD = await FD(), yD = performance.now();
        if (pD()) return {
          kind: "yD"
        };
        const tD = await async function(DD) {
          var JD, FD, kD;
          let {
            signal: sD,
            rejoin: UD = null,
            early: xD,
            pageReady: dD
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (null !== sD && void 0 !== sD && sD.aborted) throw new DOMException("the join was left", "AbortError");
          const uD = (pD = lp, zD = performance.now(), null !== pD && zD - pD < TU);
          var pD, zD;
          lp = null;
          const jD = new AbortController,
            tD = null !== (JD = null === (FD = DD.session) || void 0 === FD ? void 0 : FD.gameNameWithVariation) && void 0 !== JD ? JD : null;
          be(tD), cj({
            controller: jD,
            game: tD
          }), Op = null, null === (kD = Wp) || void 0 === kD || kD.abort(), Wp = null, Dz = !1, Jz = null, Fz.clear();
          const eD = () => {
            (0, uF.i)(jD, (0, uF.e)(sD))
          };
          null === sD || void 0 === sD || sD.addEventListener("abort", eD, {
            once: !0
          }), Se();
          try {
            var yD, rD, GD, BD, LD, SD, fD;
            const JD = await bu;
            if (null === JD || JD.isStopped || Jj) throw new Error("no core is running to join a game with");
            if (JD.warmBeforeJoin((0, KU.b)(null !== (yD = null === (rD = DD.session) || void 0 === rD ? void 0 : rD.gameNameWithVariation) && void 0 !== yD ? yD : null), Gk.p.Play), DD.session && null !== kp) {
              const JD = await qj(kp.join(DD.session.gameNameWithVariation), jD.signal);
              if ((0, Ys.n)("webgpuloss")) {
                const FD = DD.session.gameNameWithVariation,
                  kD = kp.couldntRunInJoinedGame();
                (0, pd.d)((DD => DD.noteWasmJoin(FD, JD, kD)))
              }
              if (null !== JD) throw new LJ.c(JD)
            } else null !== kp && await qj(kp.joinWithoutGame(), jD.signal);
            const [, , , {
              joinRoom: FD
            }] = await qj((0, kF.e)(Promise.all([(0, AD.i)(JD), fj(DD), null === dD || void 0 === dD ? void 0 : dD(), zj()]), jD.signal), jD.signal), kD = DD.session, sD = kD ? {
              ...Pj,
              attachSocket: JD => {
                const FD = Aj(JD, DD.endpoint);
                var sD;
                null !== FD && (Ep = {
                  conn: FD,
                  info: kD
                }, null === (sD = Yp) || void 0 === sD || sD(kD.playerDbId));
                return FD
              }
            } : Pj, pD = (0, kF.g)(jD.signal), zD = {
              ...sD,
              attachSocket: DD => (pD(), sD.attachSocket(DD))
            }, tD = await FD(zD, DD, {
              signal: jD.signal,
              early: xD
            }).finally(pD).catch((DD => {
              throw function(DD) {
                if (!(DD instanceof zJ.b)) return DD;
                if ("roomError" === DD.stage && null !== Jz) return Sj(new zJ.b(DD.message, DD.stage, DD.code, Jz), DD);
                const JD = "closed" === DD.stage && null !== Qp ? Fz.get(Qp.conn) : void 0;
                return void 0 === JD ? DD : Sj(new zJ.b(DD.message, DD.stage, JD.code, null, DD.socketOpened), DD)
              }(DD)
            }));
            if (Tp !== jD) throw tD.leave(), new DOMException("the join was left", "AbortError");
            ij(tD), (0, hx.e)().join(), null === (GD = Ru) || void 0 === GD || GD.newGame();
            const eD = function(DD, JD) {
              var FD, kD;
              const {
                session: sD
              } = DD, UD = void 0 === sD ? DD.joinOptions.lobbyName : sD.lobbyName;
              return {
                endpoint: DD.endpoint,
                game: null !== (FD = null === sD || void 0 === sD ? void 0 : sD.gameNameWithVariation) && void 0 !== FD ? FD : DD.roomName,
                lobby: String(null !== UD && void 0 !== UD ? UD : null),
                sessionId: JD,
                postCookies: null !== (kD = DD.postCookies) && void 0 !== kD ? kD : null
              }
            }(DD, tD.seat.sessionId);
            bp.set(tD, eD), RU(eD);
            const nD = performance.now(),
              qD = {
                conn: tD.conn,
                rejoin: UD,
                game: null !== (BD = null === (LD = DD.session) || void 0 === LD ? void 0 : LD.gameNameWithVariation) && void 0 !== BD ? BD : "",
                joinedAt: nD,
                rejoinedAt: uD ? nD : null,
                overflow: null
              };
            Mp = qD,
              function(DD, JD) {
                dt();
                const FD = {
                  endpoint: JD,
                  roomId: DD.seat.room.roomId,
                  heldConn: 0,
                  dropCode: 0,
                  pendingHold: null,
                  resume: new mk({
                    reconnect: (DD, JD, kD) => async function(DD, JD, FD, kD) {
                      const {
                        roomId: sD,
                        roomToken: UD
                      } = pt(DD, JD), xD = Lu;
                      if (null === xD || xD.isStopped || Jj) throw new Error("no core is running to resume the game on");
                      const {
                        resumeRoom: dD
                      } = await qj(zj(), FD), uD = {
                        ...Pj,
                        attachSocket: JD => Np !== DD || 0 === DD.heldConn ? (JD.close(), null) : Aj(JD, DD.endpoint, !0)
                      };
                      return dD(uD, DD.endpoint, sD, UD, {
                        signal: FD,
                        onAttached: kD
                      })
                    }(FD, DD, JD, kD),
                    releaseSeat: DD => {
                      !async function(DD, JD) {
                        const {
                          roomId: FD,
                          roomToken: kD
                        } = pt(DD, JD);
                        try {
                          const {
                            leaveHeldSeat: JD
                          } = await zj();
                          await JD(DD.endpoint, FD, kD)
                        } catch (sD) {
                          console.warn(`${Pd} the held seat of a game left while it reconnected couldn't be released`, sD)
                        }
                      }(FD, DD)
                    },
                    isLive: () => Np === FD && null !== Mp && !Jj,
                    iK: DD => {
                      Pp = DD, xt()
                    },
                    onReconnected: DD => {
                      ! function(DD) {
                        const JD = Vp;
                        if (null !== JD && JD !== DD) {
                          const FD = bp.get(JD);
                          void 0 !== FD && bp.set(DD, FD), az === JD && (az = DD),
                            function(DD, JD) {
                              YF === DD && (YF = JD)
                            }(JD, DD), JD.detach()
                        }
                        ij(DD)
                      }(DD)
                    },
                    onGaveUp: (DD, JD) => {
                      ! function(DD, JD, FD) {
                        var kD, sD;
                        console.warn(`${Pd} gave up reconnecting (${FD.reason}, ${FD.attempts} attempts)`, FD.lastError), (0, Hk.reportReconnectGaveUp)(FD, Iu);
                        const UD = null !== (kD = null === (sD = Mp) || void 0 === sD ? void 0 : sD.rejoin) && void 0 !== kD ? kD : null;
                        ut(DD, "gaveUp"), Kj();
                        const xD = {
                          code: DD.dropCode,
                          name: null,
                          reason: ku,
                          canReconnect: !JD,
                          automaticallyReconnect: !1,
                          requiresRefresh: !1
                        };
                        vj(xD, JD ? null : UD, !1, {
                          reasonKey: su,
                          canPlayAgain: JD
                        })
                      }(FD, DD, JD)
                    }
                  })
                };
                Np = FD, null !== ap && ap.conn === DD.conn && FD.resume.onInitialInfo(ap)
              }(tD, DD.endpoint), performance.mark(Nx.h), null === (SD = Sz) || void 0 === SD || SD.joined(), null === (fD = fz) || void 0 === fD || fD.joined(), (0, hD.L)("wasm_joined", nD), Ez.reach("joined", nD), JD.warmBeforeJoin(new Uint32Array, Gk.p.Joined), setTimeout((() => {
                Vp === tD && (0, hD.s)()
              }), 0), rj(), console.info(`${Pd} joined ${DD.roomName} as ${tD.seat.sessionId} at ${Math.round(performance.now())} ms`);
            const ID = Op;
            Op = null, null !== ID && Mj(qD, ID.mask, ID.frames);
            const cD = Fz.get(tD.conn);
            return Fz.clear(), void 0 !== cD && (ij(null), gj(tD.conn, cD.code, cD.reason)), tD
          } finally {
            var nD;
            null === sD || void 0 === sD || sD.removeEventListener("abort", eD), Tp === jD && Tj(Vp, null), (null === (nD = Qp) || void 0 === nD ? void 0 : nD.join) === jD && (Qp = null)
          }
        }(DD.target, {
          signal: uD,
          rejoin: UD(DD.target),
          early: zD,
          pageReady: dD
        });
        return eD = !0, {
          kind: "joined",
          game: tD
        }
      } catch (TD) {
        if (TD instanceof DOMException && "AbortError" === TD.name || pD()) return {
          kind: "yD"
        };
        if (Jj) return {
          kind: "stopped"
        };
        if (Dz && (Dz = !1, await xD().catch((DD => {
            console.warn(`${Pd} the cached traffic code could not be dropped`, DD)
          }))), !Uj && null === await bu) return {
          kind: "stopped"
        };
        if (TD instanceof LJ.c) return sD(TD, performance.now() - yD), {
          kind: "failed",
          error: TD,
          reloading: !1
        };
        const DD = TD instanceof zJ.b && TD.code === kD.d.outdatedVersion.code,
          JD = () => null === Vp,
          FD = await ge({
            site: Hk.JOIN_SITE,
            error: TD,
            outdated: DD
          }, (() => {
            sD(TD, performance.now() - yD)
          }), {
            stillWanted: JD
          });
        return {
          kind: "failed",
          error: TD,
          reloading: FD
        }
      } finally {
        var bD;
        eD || tD.end(), tx.c.releaseHold(jD);
        const DD = null === (bD = zD) || void 0 === bD ? void 0 : bD.release();
        DD && (0, Hk.reportUnusedSeat)(DD, Iu)
      }
    }

    function Sj(DD, JD) {
      return DD.stack = JD.stack, DD
    }

    function fj(DD) {
      return DD.session ? Nu.forJoin(DD.session.gameNameWithVariation) : Promise.resolve()
    }

    function nj(DD, JD) {
      Nu.ahead(DD, JD)
    }

    function qj(DD, JD) {
      return (0, uF.q)(JD), new Promise(((FD, kD) => {
        const sD = () => {
          kD((0, uF.e)(JD))
        };
        JD.addEventListener("abort", sD, {
          once: !0
        }), DD.then((DD => {
          JD.removeEventListener("abort", sD), FD(DD)
        }), (DD => {
          JD.removeEventListener("abort", sD), kD(DD)
        }))
      }))
    }

    function Ij() {
      cj(null, arguments.length > 0 && void 0 !== arguments[0] && arguments[0])
    }

    function cj(DD) {
      var JD, FD, kD;
      let sD = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      var UD;
      (wt(null === DD ? "left" : "replaced"), null === DD && Ez.done(), null === (JD = fz) || void 0 === JD || JD.left(), function() {
        const DD = Np;
        null !== DD && ut(DD, "left")
      }(), null === Ku || Ku.left) || (Ku.left = !0, null === (UD = (0, AD.h)()) || void 0 === UD || UD.socketLeft(), (0, eD.r)({
        websocketUrl: null
      }));
      Tp && (0, uF.i)(Tp, new DOMException("the join was left", "AbortError")), Kj(null !== DD), null === (FD = kp) || void 0 === FD || FD.leave();
      const xD = Vp;
      null !== DD && tx.c.setGame(DD.game), Tj(null, null !== (kD = null === DD || void 0 === DD ? void 0 : DD.controller) && void 0 !== kD ? kD : null), (0, hx.e)().leave(sD), null === xD || void 0 === xD || xD.leave(), null === DD && (Vj = !0, bj()), mj(0), (0, JF.h)()
    }

    function Cj() {
      return null !== Lu && 0 !== (Lu.headerWord(Jk.M.LoadSteps) & Jk.$.PlayerBound) && te() && !Pz.isShown()
    }

    function Zj() {
      let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
      const JD = performance.now();
      return (0, qk.i)(DD, JD - Xp, JD - wp)
    }
    let Vj = !1;

    function bj() {
      const DD = Lu;
      !Vj || Gp || Xz || (Vj = !1, Jj || null === DD || DD.isStopped || DD.releaseLeftGame())
    }

    function Tj(DD, JD) {
      null !== JD && JD !== Tp && (gz = document.hidden), null === DD ? vz.end() : null === Vp && vz.join(Cj), Vp = DD, Tp = JD, Rz.joined(DD), null === Vp && null === Tp || (Vj = !1), null === Vp && null === Tp && tx.c.setGame(void 0)
    }

    function ij(DD) {
      Tj(DD, Tp)
    }

    function mj(DD) {
      const JD = Lu;
      return null !== ju && !Jj && null !== JD && !JD.isStopped && (!!ju(zJ.h, 0, (0, zJ.C)(DD)) && (fp = !0, 0 === DD || Gp || lt(JD, !1, "all"), !0))
    }

    function Kj() {
      var DD, JD;
      arguments.length > 0 && void 0 !== arguments[0] && arguments[0] || (0, Qk.g)();
      const FD = null !== (DD = null === (JD = Mp) || void 0 === JD ? void 0 : JD.overflow) && void 0 !== DD ? DD : null;
      Mp = null, null !== FD && (0, Hk.reportEventOverflow)(FD, Iu)
    }

    function Ej() {
      null !== Vp || null !== Tp ? Ij(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) : Dt()
    }

    function Yj(DD, JD) {
      console.warn(`${Pd} the event buffer refused records in ${JD} frames (categories ${DD})`), Jj || (null !== Mp ? Mj(Mp, DD, JD) : null !== Tp && function(DD, JD, FD) {
        var kD;
        const sD = function(DD, JD) {
          return null === DD ? "drop" : DD.activated ? "keep" : 0 !== (JD & Jk.A.NetSession) ? "fail" : "drop"
        }((null === (kD = Qp) || void 0 === kD ? void 0 : kD.join) === DD ? Qp : null, JD);
        "keep" === sD ? Op = {
          mask: JD,
          frames: FD
        } : "fail" === sD && (0, uF.i)(DD, new Error("the join's net session was lost to an event overflow"))
      }(Tp, DD, JD))
    }

    function Mj(DD, JD, FD) {
      const kD = DD.overflow ??= {
        frames: 0,
        acks: 0,
        mask: 0,
        outcome: null
      };
      kD.frames += FD, kD.acks++, kD.mask |= JD;
      const sD = function(DD, JD, FD) {
        if (0 === (DD & Jk.A.NetSession)) return "none";
        const kD = null !== JD.rejoinedAt && FD - JD.rejoinedAt < iU;
        return null === JD.rejoin || kD ? "fail" : "rejoin"
      }(JD, DD, performance.now());
      "none" !== sD && queueMicrotask((() => {
        if (Mp !== DD) return;
        const JD = "rejoin" === sD && Zj();
        kD.outcome = JD ? "rejoined" : "failed", vj(function(DD, JD) {
          return {
            code: 0,
            name: "eventOverflow",
            reason: "Your game fell behind the server.",
            canReconnect: DD,
            automaticallyReconnect: JD,
            requiresRefresh: !1
          }
        }(null !== DD.rejoin, JD), DD.rejoin, JD), Ij(), JD && (lp = performance.now())
      }))
    }

    function Nj() {
      Qz && function(DD, JD) {
        let {
          mesh: FD,
          worldgen: kD,
          modelPool: sD
        } = DD;
        "landingPage" === JD ? (null === FD || void 0 === FD || FD.stopWorkers(), null === kD || void 0 === kD || kD.stopWorker(), null === sD || void 0 === sD || sD.stopWorkers()) : ((0, fJ.l)(JD) || "inGame" === JD) && (null === FD || void 0 === FD || FD.restartWorkers(), null === sD || void 0 === sD || sD.startWorkers())
      }({
        mesh: Ru,
        worldgen: Yu,
        modelPool: Xu
      }, fJ.e.get("gameState"))
    }

    function aj(DD) {
      Xz = DD, wz && Rj(wz, DD), bj()
    }

    function Rj(DD, JD) {
      DD.style.visibility = JD ? "visible" : "hidden"
    }

    function Hj(DD) {
      var JD;
      const FD = DD.roomName,
        kD = null !== (JD = DD.joinOptions.lobbyName) && void 0 !== JD ? JD : null;
      return () => {
        Bj(FD, kD)
      }
    }

    function oj() {
      return FD.e(158).then((() => FD(56451))).then((DD => {
        let {
          invalidateGuestTrafficCode: JD
        } = DD;
        return JD()
      })).catch((DD => {
        console.warn(`${Pd} the cached traffic code could not be dropped`, DD)
      }))
    }

    function gj(DD, JD, FD) {
      var sD, UD, xD;
      let dD = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      if (Jj) return;
      if ((null === (sD = Mp) || void 0 === sD ? void 0 : sD.conn) !== DD) return void(null !== Tp && Fz.set(DD, {
        code: JD,
        reason: FD
      }));
      wt("lost");
      const uD = (null === (UD = az) || void 0 === UD ? void 0 : UD.conn) !== DD,
        {
          rejoin: pD,
          game: zD,
          joinedAt: jD
        } = Mp;
      Kj(), dt();
      const tD = (0, uJ.h)(JD, (0, EU.i)(DD));
      if (console.info(`${Pd} the game's connection closed with code ${JD} (${null!==(xD=tD.name)&&void 0!==xD?xD:"unrecognised"})`), JD === kD.d.gameOrPluginKick.code || dD || (0, Hk.reportDisconnect)(tD, Iu, {
          closeReason: FD,
          sinceJoinedMs: performance.now() - jD,
          game: zD
        }), tD.requiresRefresh) {
        const DD = "outdatedVersion" === tD.name,
          FD = new Error(`the game's connection closed with code ${JD}`),
          kD = () => null === Mp && null === Tp;
        return void ge({
          site: Hk.JOIN_SITE,
          error: FD,
          outdated: DD
        }, (() => {
          kD() && vj(tD, null, !1)
        }), {
          stillWanted: kD
        })
      }
      const eD = tD.canReconnect ? pD : null,
        yD = null !== eD && (tD.automaticallyReconnect || uD && gz && "inactivity" === tD.name) && Zj(JD);
      vj(tD, eD, yD)
    }

    function vj(DD, JD, FD) {
      var sD;
      let UD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {
        reasonKey: null,
        canPlayAgain: !1
      };
      if (Dj) return;
      tx.c.unwantedLeave(FD && null !== JD && 0 === Ap.size), null === (sD = Wp) || void 0 === sD || sD.abort();
      const xD = new AbortController;
      Wp = xD;
      const dD = null === JD ? null : () => {
        xD.signal.aborted || (xD.abort(), JD())
      };
      if (FD && null !== dD) {
        const JD = DD.code === kD.d.roomOutOfMemory.code;
        Xp = performance.now(), JD && (wp = Xp);
        const FD = new aF.b(qk.b, (() => {
          Xp = performance.now(), JD && (wp = Xp), dD()
        }));
        xD.signal.addEventListener("abort", (() => {
          FD.stop()
        }))
      }
      const uD = {
        code: DD.code,
        name: DD.name,
        reason: DD.reason,
        reasonKey: UD.reasonKey,
        reconnect: dD,
        reconnecting: FD,
        requiresRefresh: DD.requiresRefresh,
        canPlayAgain: UD.canPlayAgain
      };
      if (Ap.size > 0)
        for (const kD of [...Ap]) try {
          kD(uD)
        } catch (pD) {
          console.error(`${Pd} an unwanted-leave listener threw`, pD)
        } else MJ((0, mJ.i)(DD, null !== dD, FD), xD.signal).then((JD => {
          JD && (null !== dD ? dD() : DD.requiresRefresh && (0, SJ.f)())
        }))
    }
    const Pj = {
      attachSocket: DD => Aj(DD),
      onConnection: DD => (kz.add(DD), () => {
        kz.delete(DD)
      }),
      sendRaw: (DD, JD) => {
        const FD = Ku;
        return null !== FD && FD.conn === DD && he(FD, JD)
      },
      leaveRoom: mj,
      closeSocket: DD => {
        var JD;
        (null === (JD = Ku) || void 0 === JD ? void 0 : JD.conn) === DD && Dt()
      },
      flushNet: Jt
    };

    function lj(DD) {
      var JD;
      let {
        aux: FD,
        payload: kD
      } = DD;
      null === (JD = Lu) || void 0 === JD || JD.queueOptions(FD, kD)
    }

    function Oj(DD, JD) {
      lj(function(DD, JD) {
        return Yx = DD ? {
          preventMovement: JD
        } : null, DD ? Mx(JD) : {
          aux: Dk.pc.AdEnd,
          payload: Ex
        }
      }(DD, JD))
    }

    function Qj(DD) {
      var JD;
      cp = DD, null === (JD = Lu) || void 0 === JD || JD.setUiPrefs(DD)
    }

    function Xj(DD, JD) {
      qu.setMaster(DD, JD)
    }

    function wj(DD) {
      var JD;
      Cp = DD, null === (JD = Lu) || void 0 === JD || JD.setEnvPrefs(DD)
    }

    function Wj(DD) {
      var JD;
      Zp = DD, null === (JD = Lu) || void 0 === JD || JD.setLookPrefs(DD)
    }

    function Aj(DD) {
      var JD;
      let FD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new URL(DD.url).origin,
        kD = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      if (DD.readyState === WebSocket.CLOSING || DD.readyState === WebSocket.CLOSED) return console.warn(`${Pd} a closing or closed socket can't be attached`), null;
      const sD = Lu;
      if (!sD || sD.isStopped) return console.warn(`${Pd} no core is running to attach a socket to`), DD.close(), null;
      if (null === (0, AD.h)()) return console.warn(`${Pd} the game has not started to attach a socket to`), DD.close(), null;
      if (pp > Dk.z) return console.warn(`${Pd} this core has attached all the sockets it can; reload to play on`), DD.close(), null;
      if (fp && !Gp && (lt(sD, !1, "all"), sD.isStopped || Jj)) return DD.close(), null;
      Dt();
      const UD = pp++;
      if (!et(sD, "open", UD, kD ? Dk.nc.Resume : 0)) return DD.close(), null;
      kD || DF.e.reset(), Qp = null === Tp ? null : {
        join: Tp,
        conn: UD,
        activated: !1
      }, DD.binaryType = "arraybuffer";
      const xD = new Kk((() => {
          ! function(DD, JD) {
            if (Ku !== JD || DD.isStopped || null === st(JD, Ju)) return;
            JD.detach(), Ku = null, kt(DD, JD, Ju, "", !0), JD.ws.close()
          }(sD, dD)
        })),
        dD = {
          ws: DD,
          conn: UD,
          pending: [],
          pendingBytes: 0,
          left: !1,
          resume: kD,
          token: null,
          detach: () => {
            xD.dispose(), DD.removeEventListener("message", uD), DD.removeEventListener("open", pD), DD.removeEventListener("close", zD)
          }
        },
        uD = DD => {
          if (DD.data instanceof ArrayBuffer) {
            var JD;
            const FD = new Uint8Array(DD.data);
            xD.heard(), dD.token = null !== (JD = (0, Ek.c)(FD)) && void 0 !== JD ? JD : dD.token,
              function(DD, JD, FD) {
                Ee(DD, (() => {
                  DD.rings.net.writeFrame(JD, FD) || DD.crash(Gk.z, `a socket frame of ${FD.byteLength} bytes did not fit the net-in ring`)
                }));
                const kD = DD.rings.net.cursor >= Du;
                !Re() && (kD || DD.netWrittenSinceFrame >= Ad) && lt(DD, !1, document.hidden ? "all" : "budget");
                oe(DD)
              }(sD, UD, FD)
          }
        },
        pD = () => {
          kD || (0, hD.L)("wasm_socket_open", performance.now());
          for (const JD of dD.pending.splice(0)) DD.send(JD);
          dD.pendingBytes = 0
        },
        zD = DD => {
          if (Ku === dD && sD.rings.net.cursor > 0 && lt(sD, !1, "all"), Ku === dD) {
            if (dD.detach(), Ku = null, kt(sD, dD, DD.code, DD.reason) || Ft(sD, dD)) return;
            et(sD, "close", UD), Ut(UD, dD.left), gj(UD, DD.code, DD.reason)
          }
        };
      return DD.addEventListener("message", uD), DD.addEventListener("open", pD), DD.addEventListener("close", zD), Ku = dD, null === (JD = (0, AD.h)()) || void 0 === JD || JD.socketAttached(UD), (0, eD.r)({
        websocketUrl: FD
      }), UD
    }

    function Dt() {
      const DD = Ku;
      if (!DD) return;
      const JD = Lu,
        FD = DD.resume;
      FD && (Jt(), Ku !== DD) || (Ku = null, DD.detach(), DD.ws.close(), null !== JD && (Ft(JD, DD) || FD && kt(JD, DD, Fu)) || (null !== JD && et(JD, "close", DD.conn), Ut(DD.conn, DD.left)))
    }

    function Jt() {
      const DD = Lu;
      null !== DD && !DD.isStopped && !Jj && !Gp && DD.rings.net.cursor > 0 && lt(DD, !1, "all")
    }

    function Ft(DD, JD) {
      var FD;
      if (!JD.resume) return !1;
      const kD = Np;
      return null !== kD && null !== JD.token && "" !== JD.token && (kD.pendingHold = {
        conn: JD.conn,
        token: `${kD.roomId}:${JD.token}`
      }), et(DD, "close", JD.conn), null === (FD = (0, AD.h)()) || void 0 === FD || FD.socketDetached(JD.conn), !0
    }

    function kt(DD, JD, FD) {
      let kD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "",
        sD = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
      const UD = st(JD, FD);
      if (null === UD) return !1;
      const {
        held: xD,
        token: dD,
        game: uD,
        joinedAt: pD
      } = UD;
      if (!et(DD, "close", JD.conn, Dk.D.Held)) return !0;
      console.warn(`${Pd} the game's connection ${sD?"went silent":`dropped with code ${FD}`}, holding it`);
      const zD = {
        closeReason: kD,
        sinceJoinedMs: performance.now() - pD,
        game: uD
      };
      return (0, Hk.reportDisconnect)((0, uJ.h)(FD), Iu, zD, sD ? "silent" : void 0), xD.heldConn = JD.conn, xD.dropCode = FD, xD.pendingHold = {
        conn: JD.conn,
        token: `${xD.roomId}:${dD}`
      }, Gp || lt(DD, !1, "all"), !0
    }

    function st(DD, JD) {
      const FD = Np,
        sD = Mp,
        UD = DD.token;
      return null === FD || null === sD || Jj || DD.left || sD.conn !== DD.conn || null === UD || "" === UD ? null : (0, kD.j)(JD) && FD.resume.canHoldSeat() ? {
        held: FD,
        token: UD,
        game: sD.game,
        joinedAt: sD.joinedAt
      } : null
    }

    function Ut(DD, JD) {
      var FD;
      null === (FD = (0, AD.h)()) || void 0 === FD || FD.closeGame(DD), (0, Kx.d)().close(DD), JD || (0, eD.r)({
        websocketUrl: null
      })
    }

    function xt() {
      const DD = Pp;
      if (null === DD) return;
      const JD = (0, AD.h)();
      Jj || null === JD || JD.iK(DD) ? Pp = null : performance.now() - np.pause >= xu && (np.pause = performance.now(), console.warn(`${Pd} the cmd ring had no room for SetPaused(${DD}): written before the next frame`))
    }

    function dt() {
      const DD = Np;
      Np = null, null === DD || void 0 === DD || DD.resume.dispose()
    }

    function ut(DD, JD) {
      var FD, kD;
      const {
        heldConn: sD
      } = DD, UD = DD.resume.resumingConn;
      DD.heldConn = 0, DD.pendingHold = null, Np === DD && (Np = null), "left" === JD ? DD.resume.leave() : DD.resume.dispose(), 0 === vp || (null === (FD = Ku) || void 0 === FD ? void 0 : FD.conn) !== vp || "left" === JD && (null === (kD = Vp) || void 0 === kD ? void 0 : kD.conn) === vp || tt(vp), "gaveUp" === JD && 0 !== UD && tt(UD), 0 !== sD && "refused" !== JD && (console.info(`${Pd} the game held through its drop ${"left"===JD?"was left":"is given up"}`), null === Lu || Lu.isStopped || et(Lu, "close", sD), Ut(sD, !1))
    }

    function pt(DD, JD) {
      const FD = JD.indexOf(":");
      return {
        roomId: FD < 0 ? DD.roomId : JD.slice(0, FD),
        roomToken: JD.slice(FD + 1)
      }
    }

    function zt(DD) {
      (0, BD.logClientMeasurement)("join_preload", DD, {
        client: "wasm"
      })
    }

    function jt(DD) {
      var JD;
      ap = DD;
      const FD = DD.replayOffer && gp !== DD.conn;
      op = FD ? DD.conn : 0, Rp = FD || Hp.has(DD.conn) ? 0 : DD.conn, RD.admitted(), DD.conn === vp && (vp = 0);
      const kD = Np;
      null !== kD && (null === (JD = Mp) || void 0 === JD ? void 0 : JD.conn) === DD.conn && kD.resume.onInitialInfo(DD)
    }

    function tt(DD) {
      var JD;
      const FD = Ku;
      (null === FD || void 0 === FD ? void 0 : FD.conn) === DD && (FD.left = !0, null === (JD = (0, AD.h)()) || void 0 === JD || JD.socketLeft(), (0, eD.r)({
        websocketUrl: null
      }), mj(DD) ? setTimeout((() => {
        Ku === FD && Dt()
      }), zJ.f) : Dt())
    }

    function et(DD, JD, FD) {
      let kD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        sD = !1;
      return Ee(DD, (() => {
        const {
          net: UD
        } = DD.rings;
        sD = "open" === JD ? UD.writeOpen(FD, kD) : UD.writeClose(FD, kD), sD || DD.crash(Gk.z, `a socket ${JD} did not fit the net-in ring`)
      })), sD
    }

    function yt(DD, JD, FD) {
      let kD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const sD = "noContext" === JD ? "noContext" : "blockedAfterLoss" === JD ? "graphicsLost" : DD;
      (0, Hk.showUnsupported)(sD, "unsupported", FD, {
        ...kD,
        decline: JD
      })
    }
    const ht = 1500;

    function rt(DD) {
      return (0, yk.z)(DD) && (0, yk.C)(DD)
    }
    const Gt = "wasmNoContextWaited";

    function Bt(DD, JD) {
      const FD = (0, yk.C)(DD),
        kD = FD ? (0, yk.Qb)() : "",
        sD = JD || (0, yk.xb)(kD) ? "blockedAfterLoss" : FD ? "noContext" : "unsupported",
        UD = `No WebGPU or WebGL2, and WebGL1 lacks ${DD.missing.join(", ")}`;
      return {
        decline: sD,
        detail: "" === kD ? UD : `${UD}; ${kD}`,
        details: {
          missing: DD.missing.join(",")
        },
        retries: "unsupported" !== sD && Qz
      }
    }
    const Lt = "; again after a reload";

    function St() {
      try {
        Ge()
      } catch (DD) {
        console.warn(`${Pd} stopping before the reload threw`, DD)
      }
    }

    function ft(DD) {
      console.warn(`${Pd} ${DD}: reloading once more onto the wasm client`), (0, Vx.r)(), (0, Hk.flushCrashReports)(SJ.c).then(SJ.f, SJ.f)
    }

    function nt() {
      return Qz && "address" !== wJ.r.reason
    }

    function qt(DD, JD, FD, kD) {
      return pz(DD, JD, FD, kD)
    }

    function It() {
      null === tz || null === Lu || Lu.isStopped || Jj || null !== Wu || null === ju || (Wu = tz(ju, Zt, Vt().follow))
    }

    function ct() {
      var DD, JD, FD;
      return null !== (DD = null === (JD = fu) || void 0 === JD || null === (FD = JD.textures) || void 0 === FD ? void 0 : FD.files()) && void 0 !== DD ? DD : null
    }

    function Ct(DD) {
      Vt().follow((JD => {
        null !== JD && Promise.all([Promise.all([FD.e(298), FD.e(63)]).then((() => FD(56511))), (0, Vx.T)()]).then((DD => {
          let [{
            followPagePackFiles: FD
          }, kD] = DD;
          const sD = null === kD || (0, yk.z)(kD) ? "webgl" : kD.backend;
          FD(JD, jx.f, sD, (DD => {
            jx.f.setPageFiles(DD)
          }), Zt)
        }), (JD => {
          console.warn(`${Pd} the texture pack's files didn't load: the previews draw the shipped ones until the next opens`, JD), DD()
        }))
      }))
    }

    function Zt(DD, JD) {
      console.warn(`${Pd} ${DD}`, JD)
    }

    function Vt() {
      return Su ??= new Ox({
        load: DD => Promise.all([FD.e(298), FD.e(79)]).then((() => FD(56516))).then((JD => {
          let {
            startPageTexturePackFeed: FD
          } = JD;
          return FD(Zt, DD)
        })),
        store: vD.d,
        Bj: DD => {
          bu.then((() => {
            (0, Hk.reportTexturePackFeedLoadFailure)(DD, Iu)
          }))
        }
      }), Su
    }
    const bt = DD => Vt().follow(DD);

    function Tt() {
      return Vt().loaded()
    }
    const it = function(DD, JD, FD) {
        let kD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => performance.now(),
          sD = 0;
        return async function(UD, xD) {
          let dD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !0;
          const uD = ++sD,
            pD = kD() + JD,
            zD = await
          function(DD, JD) {
            let FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {};
            return new Promise((kD => {
              const sD = setTimeout((() => {
                kD(null), DD.then((DD => {
                  null !== DD && (DD.joinedWithout(), FD(DD))
                }))
              }), JD);
              DD.then((DD => {
                clearTimeout(sD), kD(DD)
              }))
            }))
          }(DD(UD), JD, (DD => {
            uD === sD && dD() && xD(DD, kD() + JD).catch((DD => {
              FD("the texture pack step after the join failed", DD)
            }))
          }));
          return null === zD ? null : xD(zD, pD)
        }
      }((DD => (0, RJ.n)(DD) ? Vt().request() : Vt().forJoin()), lx.b, Zt),
      mt = function(DD, JD) {
        let FD = !1;
        return {
          setGamePackConfirm: DD => {
            FD = null !== DD, JD(DD)
          },
          packStep: (JD, kD, sD) => DD(JD, kD, (() => FD && sD()))
        }
      }(it, (DD => {
        Vt().setGamePackConfirm(DD)
      }));

    function Kt(DD) {
      mt.setGamePackConfirm(DD)
    }

    function Et() {
      if (Jj || null !== Gz || null === ez || null === rz) return;
      const {
        backend: DD,
        canvas: JD,
        fallbackReason: FD,
        adapterVendor: kD
      } = rz, sD = ez;
      ez = null;
      try {
        Gz = sD({
          backend: DD,
          canvas: JD,
          fallbackReason: FD,
          adapterVendor: kD,
          joinedGame: () => Jj ? null : Vp,
          canSend: () => !Jj && null !== Vp && Vp.conn === Rp,
          inGame: Mt,
          shaderPackReach: () => {
            var DD, JD;
            return null !== (DD = null === (JD = kp) || void 0 === JD ? void 0 : JD.reachInJoinedGame()) && void 0 !== DD ? DD : null
          },
          shaderPackImpl: () => {
            var DD, JD;
            return null !== (DD = null === (JD = kp) || void 0 === JD ? void 0 : JD.implInJoinedGame()) && void 0 !== DD ? DD : null
          },
          shaderPackSpotFrames: () => {
            var DD, JD;
            return null !== (DD = null === (JD = Lu) || void 0 === JD ? void 0 : JD.shaderPackSpotFrames()) && void 0 !== DD ? DD : null
          },
          RV: () => Au,
          msaa: () => hz > 1,
          writeCmd: (DD, JD, FD) => null !== ju && ju(DD, JD, FD),
          takeFailedMeshJobs: () => {
            var DD, JD;
            return null !== (DD = null === (JD = Ru) || void 0 === JD ? void 0 : JD.takeFailedMeshJobs()) && void 0 !== DD ? DD : 0
          },
          readLoadCounts: DD => {
            var JD, FD;
            return null !== (JD = null === (FD = Lu) || void 0 === FD ? void 0 : FD.readLoadCounts(DD)) && void 0 !== JD && JD
          },
          mainStalled: (DD, JD, FD, kD) => {
            (0, Hk.reportMainStall)(DD, JD, FD, kD, Iu)
          },
          zK: DD => {
            var JD, FD, kD;
            return null !== (JD = null === (FD = dz) || void 0 === FD || null === (kD = FD.zK) || void 0 === kD ? void 0 : kD.call(FD, DD)) && void 0 !== JD ? JD : -1
          }
        })
      } catch (UD) {
        console.error(`${Pd} the frame telemetry didn't start`, UD)
      }
    }

    function Yt(DD, JD) {
      try {
        var FD, kD, sD;
        const UD = sz && null !== (FD = null === (kD = Lu) || void 0 === kD || null === (sD = kD.lastHeader) || void 0 === sD ? void 0 : sD.renderPending) && void 0 !== FD ? FD : 0;
        (0, tU.g)(JD, DD, Mt() && !(null !== Yx), UD)
      } catch (UD) {
        (0, tU.x)(), console.error(`${Pd} the quality steps stopped`, UD)
      }
    }

    function Mt() {
      return null !== Vp && az === Vp && !Jj
    }

    function Nt(DD) {
      const JD = Gz;
      Gz = null;
      try {
        null === JD || void 0 === JD || JD.stop()
      } catch {}
      console.error(`${Pd} the frame telemetry threw: it stops`, DD)
    }

    function Rt(DD) {
      var JD, FD, kD, sD;
      if ((0, Kx.d)().fire(DD), "message" === DD.type) {
        if (Lp++, DD.au === Dk.Tc.ERROR && null !== Tp) {
          var UD;
          const {
            text: JD,
            dropsCache: FD
          } = (0, uJ.m)((new TextDecoder).decode(DD.payload));
          Dz ||= FD, (null === (UD = Qp) || void 0 === UD ? void 0 : UD.conn) === DD.conn && (Jz = JD)
        } else if (DD.au === Jk.tc.ResumeComplete) {
          var xD;
          gp = DD.conn, DD.conn === op && (op = 0, Rp = Hp.has(DD.conn) ? 0 : DD.conn), null === (xD = Np) || void 0 === xD || xD.resume.onResumeComplete(DD.conn)
        }
        return
      }
      DD.phase === Dk.F.Left ? Sp = DD.conn : DD.phase === Dk.F.Activated && (null === (JD = Qp) || void 0 === JD ? void 0 : JD.conn) === DD.conn ? Qp.activated = !0 : DD.phase === Dk.F.Resumed ? function(DD) {
        var JD, FD;
        vp = DD;
        const kD = Np;
        if (null === kD || 0 === kD.heldConn || (null === (JD = Ku) || void 0 === JD ? void 0 : JD.conn) !== DD || !Ku.resume || null === Mp) return;
        console.info(`${Pd} the game resumed on conn ${DD}, waiting for its InitialInfo`);
        const sD = kD.heldConn;
        kD.heldConn = 0, Ku.resume = !1, Mp.conn = DD, (null === (FD = Ep) || void 0 === FD ? void 0 : FD.conn) === sD && (Ep = {
          conn: DD,
          info: Ep.info
        }), DF.e.apply({
          shopInfo: null,
          _shopVersion: HJ.b
        })
      }(DD.conn) : DD.phase === Dk.F.Held ? function(DD) {
        var JD;
        const FD = Np,
          kD = null !== (JD = null === FD || void 0 === FD ? void 0 : FD.pendingHold) && void 0 !== JD ? JD : null;
        if (null !== FD && null !== kD && kD.conn === DD) return FD.pendingHold = null, FD.heldConn = DD, vp = 0, console.warn(`${Pd} the core holds the game, reconnecting`), void FD.resume.onDropped(kD.token);
        if (DD === vp) {
          vp = 0;
          const JD = Lu;
          null === JD || JD.isStopped || (console.info(`${Pd} the core held again a resumed game the shell ended before its InitialInfo: closing it again`), et(JD, "close", DD))
        }
      }(DD.conn) : DD.phase === Dk.F.Closed && (null === (FD = Np) || void 0 === FD || null === (kD = FD.pendingHold) || void 0 === kD ? void 0 : kD.conn) === DD.conn && (Np.heldConn === DD.conn ? function(DD) {
        const JD = DD.heldConn,
          FD = DD.dropCode;
        ut(DD, "refused"), console.info(`${Pd} the core didn't hold the game through its drop: it hadn't started`), queueMicrotask((() => {
          Ut(JD, !1), gj(JD, FD, "", !0)
        }))
      }(Np) : Np.pendingHold = null), DD.phase !== Dk.F.Held && DD.phase !== Dk.F.Left && DD.phase !== Dk.F.Closed || (Hp.add(DD.conn), DD.conn === Rp && (Rp = 0));
      const dD = Object.keys(Dk.F).find((JD => Dk.F[JD] === DD.phase)),
        uD = 0 === DD.code ? "" : ` (code ${DD.code})`;
      console.info(`${Pd} conn ${DD.conn}: ${null!==dD&&void 0!==dD?dD:DD.phase}${uD}, ${Lp} raw messages so far`), (null === (sD = Vp) || void 0 === sD ? void 0 : sD.conn) !== DD.conn || DD.phase !== Dk.F.Left && DD.phase !== Dk.F.Closed || ij(null), Kp !== DD.conn || DD.phase !== Dk.F.Left && DD.phase !== Dk.F.Closed || (Kp = null, null === Vp && null === Tp && tx.c.setGame(void 0));
      for (const zD of [...kz]) try {
        zD(DD.conn, DD.phase, DD.code)
      } catch (pD) {
        (0, Fk.n)(pD, `${Pd} a connection listener threw`)
      }
    }
    const Ht = 9e4,
      ot = 1e3;

    function gt() {
      (0, Vx.r)(), Oz.forget(), null === Vp && null === Tp || (0, ss.e)(), queueMicrotask((() => {
        St(), (0, Hk.flushCrashReports)(SJ.c).then(SJ.f, SJ.f)
      }))
    }

    function vt() {
      const DD = Lu;
      null === DD || DD.isStopped || null === Ku || Gp || !DD.hasPendingCommands() || lt(DD, !1, "budget")
    }

    function Pt(DD) {
      var JD;
      const FD = Vp;
      DD.persisted || null === FD || (null === (JD = Ku) || void 0 === JD ? void 0 : JD.conn) !== FD.conn || Ku.left || FD.leave()
    }

    function lt(DD, JD, kD) {
      let sD = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3],
        UD = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "other";
      const xD = Gp;
      Gp = !0;
      try {
        const dD = DD.rings.net.cursor >= Du;
        dD && "all" !== kD && !document.hidden && qe("backlog", `a shown tab's net-in is ${DD.rings.net.cursor} bytes behind: one frame reads it all`);
        return function(DD, JD, kD, sD, UD, xD) {
          var dD, uD, pD, zD, jD;
          if (Jj) return !1;
          const tD = performance.now();
          if (Ee(DD, Qt), Jj || DD.isStopped) return !1;
          ee() && xp("modelsIn");
          xt(), zp = performance.now();
          const eD = zp;
          Sp = null, fp = !1, (0, WD.M)(), null === (dD = lu) || void 0 === dD || dD.beforeFrame(), cU(zp, DD), (0, WD.E)(zp, Xt), rp = !0;
          const yD = JD && te();
          null !== cu && qF.e.beforeFrame(cu, zp);
          let rD;
          try {
            rD = DD.frame(zp, yD, kD)
          } finally {
            rp = !1
          }
          if (!rD) return !1;
          const BD = DD.lastFrameKind;
          null === (uD = Lz) || void 0 === uD || uD.frame(DD, BD, {
            enteredMs: tD,
            coreStartMs: eD,
            raf: UD,
            nested: xD,
            skippedAnimationFrames: Bp
          }), xD || (Bp = 0);
          yz.observe(null !== (pD = null === (zD = DD.lastHeader) || void 0 === zD ? void 0 : zD.chunksCancelled) && void 0 !== pD ? pD : 0);
          const LD = (0, SF.d)(BD);
          (function(DD) {
            null !== hd && hd.afterFrame(performance.now(), DD)
          })(LD), null === (jD = Sz) || void 0 === jD || jD.frame(DD, zp), JD && (oz = LD);
          LD && ((0, yF.e)(zp), Kz.frame(zp), vz.end());
          if (null !== Gz) try {
            Gz.frameRan(DD, zp, performance.now(), BD)
          } catch (fD) {
            Nt(fD)
          }
          "drawn" === BD && je() && function() {
            for (const DD of [...cx]) DD()
          }();
          DD.forEachNetOut(ye);
          const SD = Ku;
          null !== Sp && (null === SD || void 0 === SD ? void 0 : SD.conn) === Sp && he(SD, zJ.l);
          ze(DD), Rz.watching && function(DD) {
            const JD = Rz.frame(az, DD.headerWord(Jk.M.LoadSteps));
            if (null === JD) return;
            setTimeout((() => {
              Vp === JD && az !== JD && (0, hD.y)()
            }), 0)
          }(DD);
          (function(DD) {
            const JD = 0 !== (DD.headerWord(Jk.M.LoadSteps) & Jk.$.JoinPreload);
            JD !== mp && (mp = JD, (0, Hk.setCrashAdPreload)(JD), (0, Qk.S)())
          })(DD), JD && (! function(DD) {
            var JD, kD, sD, UD, xD;
            if (null === Vp || !te()) return;
            const dD = DD.headerWord(Jk.M.LoadSteps);
            null === mz || az === Vp && !mz.frame(zp, 0 !== (dD & Jk.bb.TerrainDrawn)) || (mz = null);
            if (0 === (dD & Jk.$.PlayerBound)) return;
            const uD = DD.lastHeader,
              pD = !sz || 0 === (null === uD || void 0 === uD ? void 0 : uD.renderPending);
            !Cz && pD && (Cz = !0, performance.mark(Wd));
            if (az === Vp) return;
            const zD = null !== (JD = null === uD || void 0 === uD ? void 0 : uD.firstView) && void 0 !== JD ? JD : Dk.fb.NotYet;
            if (sz && zD === Dk.fb.NotYet) return void(0, zs.j)();
            if (cz && (!0 !== (null === (kD = (0, AD.h)()) || void 0 === kD ? void 0 : kD.isSessionLive) || !pD)) return;
            var jD;
            az = Vp, vz.shown(), (0, hx.e)().view(), sz && null !== Mp && (0, KU.f)(Mp.game, null !== (jD = DD.firstViewTerrainCodes()) && void 0 !== jD ? jD : []);
            const tD = Vp;
            if (setTimeout((() => {
                if (Vp === tD) {
                  const DD = performance.now();
                  (0, zs.i)((() => {
                    Vp === tD && (0, hD.v)(DD)
                  }))
                }
              }), 0), null === (sD = kp) || void 0 === sD || sD.playable(), function() {
                clearTimeout(mu), mu = setTimeout((() => {
                  Mt() && Ne((DD => {
                    let {
                      prefetchWorldgenWorker: JD
                    } = DD;
                    JD()
                  }))
                }), pu)
              }(), MF(tD, ae), cz) return;
            cz = !0, Ez.done(), Kz.shown(), performance.mark(Nx.d), null === (UD = Sz) || void 0 === UD || UD.view(), ud((() => Xu)), (0, Ys.n)("render") && Promise.all([FD.e(107), FD.e(67)]).then((() => FD(7329))).then((DD => {
              let {
                renderDebugPlayable: JD
              } = DD;
              JD()
            }), (DD => {
              console.warn("The render debug topic didn't load", DD)
            }));
            const eD = Math.round(performance.now()),
              yD = DD.readViewQueuedPrograms();
            null !== yD && (0, hD.L)("wasm_view_links", eD, (0, GD.Ub)(yD));
            const rD = null === iz || null === bz ? 0 : Math.max(0, bz - iz),
              BD = null === iz ? null : Math.max(0, eD - iz),
              LD = sz ? DD.readFirstViewWait(rD, null !== BD && void 0 !== BD ? BD : 0) : null;
            null !== LD && (0, hD.K)(LD);
            let SD = null;
            if (sz && zD !== Dk.fb.Drawn) {
              const JD = zD === Dk.fb.HeldBackstop ? "held_draws" : "long",
                {
                  cause: FD
                } = de(DD);
              if (console.warn(`${Pd} playable at ${eD} ms on the first view's ${JD} backstop, ${FD}: it wasn't drawn whole in time`), SD = {
                  backstop: JD,
                  cause: FD
                }, (0, hD.L)("wasm_view_backstop", eD, `${JD}:${FD}`), "long" === JD) {
                var fD, nD;
                const JD = null !== (fD = null === (nD = Mp) || void 0 === nD ? void 0 : nD.game) && void 0 !== fD ? fD : "";
                mz = new Us.b((() => {
                  const {
                    cause: FD,
                    census: kD
                  } = de(DD);
                  (0, Hk.reportFirstViewNoTerrain)(JD, FD, kD, Iu), (0, XJ.q)("noTerrain")
                }))
              }
            } else console.info(`${Pd} playable at ${eD} ms${sz?"":" (no renderer)"}`);
            null === (xD = Lz) || void 0 === xD || xD.playable({
              at: eD,
              sinceBoundMs: BD,
              rendererBound: sz,
              shownBy: SD
            }), setTimeout(jz, 0), (0, UF.d)().catch((DD => {
              console.error(`${Pd} item sprites didn't load, so item particles show the missing texture`, DD)
            })), Fx.e.warm()
          }(DD), LD && null !== Vp && 0 !== (DD.headerWord(Jk.M.LoadSteps) & Jk.bb.MeshLanded) && (Hz = Vp), (0, kx.j)(null !== Vp && Hz === Vp && az !== Vp), (0, kx.n)(null !== Vp));
          (0, Gk.R)(DD, {
            worldgen: Yu,
            mesh: Ru
          }),
          function(DD) {
            DD.forEachEvent(ZU);
            for (const JD of CU) try {
              (0, fU.e)(JD)
            } catch (fD) {
              if ((0, Fk.g)(fD)) {
                DD.crashOn(Gk.m, fD);
                break
              }
              console.error(`${qU} an input action listener threw`, fD)
            }
            CU.length = 0
          }(DD), sD && (0, LF.e)();
          return !DD.isStopped
        }(DD, JD, "all" === kD || dD, sD, "animationFrame" === UD && !xD, xD)
      } finally {
        Gp = xD, xD || (tp = performance.now(), bj())
      }
    }

    function Ot(DD) {
      console.error(`${Pd} a frame-start listener threw`, DD)
    }

    function Qt() {
      var DD, JD, FD, kD;
      null === (DD = Qu) || void 0 === DD || DD.drain(ju, tu), null === (JD = Dp) || void 0 === JD || JD.drain(ju), null === (FD = Jp) || void 0 === FD || FD.drain(performance.now()), zz(ju), null === (kD = Wu) || void 0 === kD || kD.drain()
    }

    function Xt(DD) {
      console.error(`${Pd} a before-frame listener threw`, DD)
    }

    function wt(DD) {
      var JD, FD;
      const kD = Lu;
      if (null === kD) return;
      if (Je()) return void Kz.shown();
      const sD = Kz.end(DD, performance.now());
      if (null === sD) return;
      const {
        cause: UD,
        census: xD,
        loadSteps: dD
      } = de(kD), uD = {
        cause: UD,
        bound: 0 !== (dD & Jk.$.PlayerBound),
        preload: 0 !== (dD & Jk.$.JoinPreload),
        startupLoaded: te(),
        renderPending: null !== (JD = null === (FD = kD.lastHeader) || void 0 === FD ? void 0 : FD.renderPending) && void 0 !== JD ? JD : 0,
        wait: kD.readFirstViewWait(0, 0),
        canvasEmpty: null !== rz && (0, xs.h)(rz.element, rz.canvas)
      };
      uD.bound && null === uD.wait && console.warn(`${Pd} the first view's wait couldn't be read as the load ended: its report says lacked none`), (0, Hk.reportFirstViewUnshown)(Nz, sD, uD, xD, Iu), "hidden" !== DD && "pagehide" !== DD || (0, Hk.flushCrashReports)(SJ.c)
    }

    function Wt() {
      document.hidden ? (gz = !0, wt(De())) : Kz.pageShown(performance.now())
    }

    function At() {
      wt(document.hidden ? De() : "pagehide")
    }

    function De() {
      return (0, Sk.b)(performance.now()) ? "ad" : "hidden"
    }

    function Je() {
      var DD;
      return !0 === (null === (DD = Lu) || void 0 === DD ? void 0 : DD.isStopped) || Jj || (0, Vx.h)()
    }

    function Fe() {
      var DD, JD, FD;
      return null !== (DD = null !== (JD = null === (FD = Mp) || void 0 === FD ? void 0 : FD.game) && void 0 !== JD ? JD : ip) && void 0 !== DD ? DD : ""
    }

    function ke() {
      Yz || (Yz = !0, Ez.start(performance.now(), document.hidden, Cu && null !== Lu ? "core_ready" : "boot") && (Mz = !0, document.addEventListener("visibilitychange", Ue), window.addEventListener("pagehide", xe), Qz && (uD.h.subscribe("leftPlayPage", (() => {
        se("left")
      })), uD.h.subscribe("joinFailed", (() => {
        Ez.done()
      }))), (0, Hk.warmCrashCounts)()))
    }

    function se(DD) {
      var JD, FD;
      if (Je() || "left" !== DD && Qz && !(0, Lk.f)(window.location.pathname)) return void Ez.done();
      const kD = performance.now(),
        sD = Ez.end(DD, kD);
      if (null === sD) return;
      const UD = null !== (JD = null === (FD = (0, tD.e)()) || void 0 === FD ? void 0 : FD.endedAt) && void 0 !== JD ? JD : null,
        xD = (0, tD.h)() ? "showing" : null !== UD && UD >= kD - sD.waitedMs ? "shown" : "none";
      (0, Hk.reportBootUnshown)(Fe(), sD, {
        matchmaking: (0, FF.c)(),
        pack: (0, rD.d)(),
        videoAd: xD
      }, Iu), "hidden" !== DD && "pagehide" !== DD || (0, Hk.flushCrashReports)(SJ.c)
    }

    function Ue() {
      document.hidden ? se("hidden") : Ez.pageShown(performance.now())
    }

    function xe() {
      se(document.hidden ? "hidden" : "pagehide")
    }

    function de(DD) {
      const JD = (0, AD.h)(),
        FD = (0, AD.s)(),
        kD = null === JD || null === FD ? null : FD.readDrawCensus(JD.api),
        sD = DD.headerWord(Jk.M.LoadSteps);
      return {
        cause: (0, Us.j)(sD, kD),
        census: kD,
        loadSteps: sD
      }
    }
    const ue = {
      WorldgenQueued: "wasm_worldgen_queued",
      WorldgenGenerated: "wasm_worldgen_generated",
      ChunkRequested: "wasm_chunk_requested",
      ChunkStored: "wasm_chunk_stored",
      MeshLanded: "wasm_mesh_landed",
      PlayerChunk: "wasm_player_chunk",
      TerrainDrawn: "wasm_terrain_drawn"
    };

    function pe(DD) {
      return Object.entries(ue).filter((JD => {
        let [FD] = JD;
        return 0 !== (DD & Jk.bb[FD])
      })).map((DD => {
        let [, JD] = DD;
        return JD
      }))
    }

    function ze(DD) {
      var JD;
      if (cz) return void
      function(DD) {
        var JD;
        const FD = !0 === (null === (JD = Qp) || void 0 === JD ? void 0 : JD.activated) ? Qp.join : null,
          kD = Vz.take(DD.headerWord(Jk.M.LoadSteps), {
            activated: FD,
            joining: Tp,
            joined: null !== Vp
          });
        if (0 === kD) return;
        const sD = performance.now();
        for (const UD of pe(kD))(0, hD.C)(UD, sD)
      }(DD);
      if (null === bz && te() && (bz = performance.now()), null === Vp || 0 === (DD.headerWord(Jk.M.LoadSteps) & Jk.$.PlayerBound) ? iz = null : iz ??= performance.now(), null === Tp && null === Vp) return;
      null === bz || Tz || (Tz = !0, (0, hD.L)("wasm_startup_loaded", bz));
      let FD = 0;
      null !== Vp ? FD = -1 : !0 === (null === (JD = Qp) || void 0 === JD ? void 0 : JD.activated) && (FD = ~Jk.bb.TerrainDrawn);
      const kD = DD.headerWord(Jk.M.LoadSteps) & FD & ~Zz;
      if (0 === kD) return;
      Zz |= kD;
      const sD = performance.now();
      0 !== (kD & Jk.bb.PlayerChunk) && (Ez.done(), Kz.playerChunk(sD, document.hidden), Nz = Fe(), (0, Hk.warmCrashCounts)());
      for (const UD of pe(kD))(0, hD.L)(UD, sD)
    }

    function je() {
      return sz && te()
    }

    function te() {
      return Fp && ee()
    }

    function ee() {
      return null === Qu || Qu.startupDone
    }

    function ye(DD, JD) {
      const FD = Ku;
      (null === FD || void 0 === FD ? void 0 : FD.conn) === DD ? he(FD, JD) : Ip++
    }

    function he(DD, JD) {
      const {
        ws: FD
      } = DD;
      return FD.readyState === WebSocket.OPEN ? (FD.send(JD), !0) : FD.readyState === WebSocket.CONNECTING && DD.pendingBytes + JD.byteLength <= Uu ? (DD.pending.push(JD.slice()), DD.pendingBytes += JD.byteLength, !0) : (Ip++, !1)
    }

    function re() {
      return null !== Vp && je()
    }

    function Ge() {
      var DD, JD, FD, kD, sD, UD, xD, dD, uD, pD, zD, jD, tD, eD, yD, hD, rD, GD, BD;
      Jj = !0, Pz.stop(), vz.end(), (0, zd.endLookDebugTake)(), hd = null, dt(), (0, WD.I)().unlockPointer(), (0, WD.F)(null), null === (DD = Ou) || void 0 === DD || DD(), Ou = null, null === (JD = (0, AD.s)()) || void 0 === JD || JD.followCursorAim(null), (0, LF.I)(), (0, AD.d)(), qu.stop(), null === (FD = nz) || void 0 === FD || FD(), nz = null, null === (kD = qz) || void 0 === kD || kD(), qz = null, null === (sD = Iz) || void 0 === sD || sD(), Iz = null, (0, hx.j)(), Ud(null), null === (UD = Gz) || void 0 === UD || UD.stop(), Gz = null, null === (xD = Bz) || void 0 === xD || xD.stop(), Bz = null, (0, ts.i)(null), null === (dD = Eu) || void 0 === dD || dD(), Eu = null, null === (uD = Yu) || void 0 === uD || uD.stop(), Yu = null, null === (pD = Ru) || void 0 === pD || pD.stop(), Ru = null, null !== (zD = fu) && void 0 !== zD && null !== (jD = zD.textures) && void 0 !== jD && jD.assets && (0, px.n)(null), null === (tD = fu) || void 0 === tD || tD.stop(), fu = null, nu = null;
      const LD = Hu;
      Hu = null, LD && (LD.stop(), me(LD)), null === (eD = Dp) || void 0 === eD || eD.dispose(), Dp = null, null === (yD = Jp) || void 0 === yD || yD.dispose(), Jp = null, Qu = null, null === (hD = wu) || void 0 === hD || hD(), wu = null, null === (rD = Pu) || void 0 === rD || rD(), Pu = null, null !== hp && (clearTimeout(hp), hp = null), null === (GD = lu) || void 0 === GD || GD.stop(), lu = null, Ij(), tx.c.release(), Dt();
      const SD = Wu;
      Wu = null;
      try {
        null === SD || void 0 === SD || SD.dispose()
      } catch (fD) {
        console.warn(`${Pd} the sky's images didn't release`, fD)
      }(0, sx.f)(null), null === (BD = Gu) || void 0 === BD || BD.pagePreviews().endSession(null === (0, oJ.q)())
    }

    function Be(DD) {
      if (!(0, pD.h)() || null !== xj) return;
      let JD = null,
        FD = null,
        kD = !1,
        sD = !1;
      const UD = {
        cancel: () => {
          var DD;
          kD = !0, sD || (0, hx.e)().releaseHeld(), null !== JD && (clearTimeout(JD), JD = null), null === (DD = FD) || void 0 === DD || DD(), FD = null, xj === UD && (xj = null)
        }
      };
      xj = UD;
      let xD = performance.now();
      const dD = () => {
          JD = setTimeout(uD, 500)
        },
        uD = () => {
          var uD, zD;
          if (JD = null, kD) return;
          const jD = (tD = function(DD) {
            var JD, FD;
            const kD = Lu;
            return {
              on: (0, pD.h)(),
              playPage: Qz,
              sessionLive: Cu && null !== kD && !kD.isStopped && !Jj && !Uj,
              inGame: null !== Vp || null !== Tp || null !== Qp,
              replay: DD,
              leaveShown: null !== Wp || null !== Np,
              socketOpen: null !== Ku && !Ku.left,
              leaveUnwalked: fp || Gp || rp,
              previewsOpen: null !== Gu && !Gu.pagePreviews().canDropInstance(),
              previewsStopped: null !== (JD = null === (FD = Gu) || void 0 === FD ? void 0 : FD.pagePreviews().isStopped) && void 0 !== JD && JD,
              loaderCan: (0, gJ.c)()
            }
          }(DD())).on ? tD.playPage ? tD.sessionLive ? tD.inGame ? {
            reason: "inGame",
            wait: "never"
          } : tD.replay ? {
            reason: "replay",
            wait: "never"
          } : tD.leaveShown ? {
            reason: "leaveShown",
            wait: "never"
          } : tD.loaderCan ? tD.previewsStopped ? {
            reason: "previewsStopped",
            wait: "never"
          } : tD.socketOpen ? {
            reason: "socketOpen",
            wait: "poll"
          } : tD.leaveUnwalked ? {
            reason: "leaveUnwalked",
            wait: "poll"
          } : tD.previewsOpen ? {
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
          var tD;
          if (null === jD) return sD = !0, UD.cancel(), void
          function() {
            var DD, JD, FD, kD, sD, UD, xD, dD;
            const uD = Lu;
            if (null === uD) return;
            const pD = performance.now();
            let zD = null;
            try {
              zD = (0, oJ.r)()
            } catch {
              zD = null
            }
            const jD = null === zD ? 0 : zD.buffer.byteLength / 1048576;
            uD.retire(), Ge(), null === (DD = sj) || void 0 === DD || DD(), sj = null;
            const tD = null === (JD = null === (FD = Gu) || void 0 === FD ? void 0 : FD.pagePreviews().dropInstance()) || void 0 === JD || JD;
            null === (kD = kj) || void 0 === kD || null === (sD = kD.__destroy_into_raw) || void 0 === sD || sD.call(kD), kj = null, Lu = null, cu = null, ju = null, tu = null, sz = !1, dz = null, (0, fF.h)(null), Uz = null, rz = null, kp = null, Fp = !1, Gj.forgetInstance(), null === (UD = Gu) || void 0 === UD || UD.pageBuiltInAnimationPack().forgetInstance(), null === (xD = RF.wasmNetReady) || void 0 === xD || xD.call(RF, (() => 0)), delete window[gx], ou = null;
            const eD = Wz;
            if (Wz = null, Az = null === eD ? 0 : IF(eD), null === (dD = wz) || void 0 === dD || dD.remove(), wz = null, !tD) return void ft("the previews kept the page's renderer as the core recycled");
            try {
              var yD;
              null === (yD = zD) || void 0 === yD || yD.grow(0)
            } catch (hD) {
              console.warn(`${Pd} the old core's memory would not detach its views`, hD)
            }
            if (!(0, gJ.q)()) return void ft("the loader kept the core's instance as it recycled");
            zD = null, Cu = !1, bu = Vu(), Jj = !1, Uj = !0, dj++, qu.resume(), (0, Vx.e)(), globalThis.__bloxdCoreRecycles = dj, console.info(`${Pd} core recycled: ${jD.toFixed(1)} MiB wasm memory dropped in ${Math.round(performance.now()-pD)} ms`)
          }();
          const eD = null !== (uD = null === (zD = Gu) || void 0 === zD ? void 0 : zD.pagePreviews()) && void 0 !== uD ? uD : null;
          if ("previews" !== jD.wait || null === eD) return "poll" !== jD.wait || performance.now() - xD >= 15e3 ? (UD.cancel(), void console.info(`${Pd} core kept: ${jD.reason}`)) : void dD();
          FD = eD.onIdle((() => {
            FD = null, kD || (xD = performance.now(), dD())
          }))
        };
      (0, pD.e)().then((DD => {
        if (!kD) {
          if (null !== DD) return UD.cancel(), void console.info(`${Pd} core kept: ${DD}`);
          xD = performance.now(), dD()
        }
      }))
    }

    function Le() {
      qu.freeSounds()
    }

    function Se() {
      var DD;
      if (null === (DD = xj) || void 0 === DD || DD.cancel(), !Uj) return;
      Uj = !1;
      const JD = performance.now();
      hj(Fj, (() => {})), bu.then((DD => {
        console.info(`${Pd} core rebooted after recycle ${dj}: ${null===DD?"failed":"running"} in ${Math.round(performance.now()-JD)} ms`)
      }))
    }

    function fe(DD, JD) {
      var FD, kD;
      const sD = null !== (FD = null === (kD = Hu) || void 0 === kD ? void 0 : kD.details()) && void 0 !== FD ? FD : {},
        UD = DD.site === Od || DD.site === Qd || DD.site === Hk.RENDER_RELOAD_SITE || DD.site === Xd ? DD.error instanceof WebAssembly.RuntimeError || DD.error instanceof zk.c : !(0, yk.E)(DD.error) && (0, Gk.P)(DD);
      UD && DD.error instanceof Error && (0, oJ.M)(DD.error);
      const xD = UD || DD.site === Gk.C ? (0, Hk.readTrap)(DD.error) : null,
        dD = null !== xD && (0, sk.e)(xD.kind, xD.refusedBytes) ? xD.refusedBytes : 0,
        uD = (0, Mk.o)(),
        pD = null === ou ? (0, AU.q)(function() {
          try {
            return (0, oJ.r)().buffer.byteLength
          } catch {
            return 0
          }
        }(), dD, uD) : ou.ceilingMayRefuse(dD, uD),
        zD = dD > 0 && !pD && nt() && !(0, Vx.h)() ? (0, Mk.p)() : void 0;
      var jD;
      if (Ge(), (0, Vx.h)()) return Oz.releaseNow(), console.warn(`${Pd} the session stopped at ${DD.site} as the page reloads`, DD.error), void((0, yk.E)(DD.error) || (null === (jD = DD.header) || void 0 === jD ? void 0 : jD.lastError) === Dk.N.CoreBusy || (0, Hk.reportStoppedCore)(DD, JD, xD, {
        memoryDetails: sD,
        memoryStep: zD
      }));
      (0, Hk.showCrash)(DD, JD, xD, {
        memoryDetails: sD,
        memoryStep: zD
      })
    }

    function ne(DD) {
      var JD, FD;
      let {
        text: kD,
        reload: sD,
        stillBlocked: UD
      } = DD;
      if (Dj) return;
      Dj = !0, Ez.done(), (0, Qk.eb)(), null === (JD = Wp) || void 0 === JD || JD.abort(), Wp = null, tx.c.release();
      const xD = Qz ? null !== (FD = kD.cancel) && void 0 !== FD ? FD : "general:back" : null;
      !async function(DD, JD, FD) {
        let kD = DD;
        for (; await MJ(kD) && JD;) {
          if (null === FD || CF(!1) || CF(!0)) return void(0, SJ.f)();
          kD = FD
        }
        Qz && (0, SJ.e)("/")
      }({
        ...kD,
        cancel: xD
      }, sD, null === UD ? null : {
        ...UD,
        cancel: xD
      })
    }

    function qe(DD, JD) {
      const FD = performance.now();
      return !(FD - np[DD] < xu) && (np[DD] = FD, console.warn(`${Pd} ${JD}`), !0)
    }

    function Ie(DD) {
      const {
        input: JD,
        net: FD,
        worker: kD
      } = DD.rings, sD = DD.optionsDropped, UD = JD.dropped + sD + FD.dropped + kD.dropped + Ip;
      UD !== qp && qe("dropped", `${UD} records dropped so far (input ${JD.dropped}, options ${sD}, net ${FD.dropped}, worker ${kD.dropped}, net-out ${Ip})`) && (qp = UD)
    }

    function ce() {
      var DD, JD;
      const FD = (0, Ok.h)();
      if (null === FD) return null;
      const kD = (0, yx.i)((0, ks.h)(FD), (0, hx.e)().distanceCeiling());
      return {
        ...kD,
        horizontal: Math.min(kD.horizontal, null !== (DD = null === (JD = Hu) || void 0 === JD ? void 0 : JD.shedDistanceInUse()) && void 0 !== DD ? DD : 1 / 0)
      }
    }

    function Ce(DD) {
      var JD;
      return (null === (JD = Wz) || void 0 === JD ? void 0 : JD.surface) === DD
    }
    const Ze = new WeakSet;

    function Ve(DD) {
      var JD, FD;
      return {
        samples: sz ? hz : null,
        sunShadows: DD,
        renderDistance: null !== (JD = null === (FD = ce()) || void 0 === FD ? void 0 : FD.horizontal) && void 0 !== JD ? JD : null
      }
    }

    function be(DD) {
      ip = DD, (0, Qk.S)()
    }

    function Te() {
      var DD, JD, FD;
      const kD = ce();
      return {
        ...null === (DD = Hu) || void 0 === DD ? void 0 : DD.pageKillSnapshot(),
        renderDistance: null !== (JD = null === kD || void 0 === kD ? void 0 : kD.horizontal) && void 0 !== JD ? JD : null,
        renderDistanceVertical: null !== (FD = null === kD || void 0 === kD ? void 0 : kD.vertical) && void 0 !== FD ? FD : null,
        chunkCap: gu,
        budgetBasis: vu,
        renderBackend: (0, Vx.G)(),
        adPreload: mp,
        ...(0, hx.e)().snapshot(),
        ...dj > 0 && {
          coreRecycles: dj
        },
        ...(0, Xk.b)(ip)
      }
    }

    function ie() {
      var DD, JD, FD, kD;
      if (null === Hu) return Uj ? function() {
        const DD = new Xx.d(null, {
            storedChunks: () => 0,
            gpuBytes: () => Az,
            jsHeapBytes: Xx.j,
            jsHeapFloorBytes: (0, Xx.i)((0, Ak.d)())
          }),
          JD = (0, oJ.L)() ? (0, oJ.r)().buffer.byteLength : 0;
        return DD.read(JD), {
          wasmMainMiB: Math.round(JD / 1048576 * 10) / 10,
          wasmWorkersMiB: 0,
          coreRecycles: dj,
          ...DD.snapshot(),
          renderBackend: (0, Vx.G)(),
          dpr: window.devicePixelRatio
        }
      }() : {};
      const sD = null !== (DD = null === (JD = rz) || void 0 === JD ? void 0 : JD.canvas) && void 0 !== DD ? DD : null;
      return {
        ...Hu.pageKillSnapshot(),
        renderBackend: (0, Vx.G)(),
        canvasW: null !== (FD = null === sD || void 0 === sD ? void 0 : sD.width) && void 0 !== FD ? FD : null,
        canvasH: null !== (kD = null === sD || void 0 === sD ? void 0 : sD.height) && void 0 !== kD ? kD : null,
        canvasMP: null === sD ? null : Math.round(sD.width * sD.height / 1e5) / 10,
        dpr: window.devicePixelRatio,
        msaa: null === sD ? null : hz,
        ...dj > 0 && {
          coreRecycles: dj
        }
      }
    }

    function me(DD) {
      var JD;
      console.info(`${Pd} wasm memory at the session's end`, DD.details());
      const {
        wasmMainMiB: FD,
        wasmWorkersMiB: kD,
        peakStoredChunks: sD
      } = DD.pageKillSnapshot(), UD = navigator.deviceMemory;
      (0, BD.logClientMeasurement)("wasm_memory_end", {
        wasmMainMiB: FD,
        wasmWorkersMiB: kD,
        peakStoredChunks: sD
      }, {
        client: "wasm",
        renderBackend: null !== (JD = (0, Vx.G)()) && void 0 !== JD ? JD : "none",
        os: (0, wk.getOperatingSystem)(),
        deviceMemory: String(null !== UD && void 0 !== UD ? UD : "unreported")
      })
    }

    function Ke() {
      null !== Hu && (Hu.refreshStats(), me(Hu))
    }

    function Ee(DD, JD) {
      if (!DD.isStopped) try {
        JD()
      } catch (FD) {
        DD.crash(Gk.E, FD)
      }
    }

    function Ye() {
      return Mu ??= FD.e(99).then((() => FD(56525))).catch((DD => {
        throw Mu = null, DD
      })), Mu
    }
    async function Me() {
      const {
        createWorldgenWorker: DD,
        worldgenWorkerReady: JD
      } = await Ye();
      return await JD(), DD
    }

    function Ne(DD) {
      var JD;
      null === (JD = Mu) || void 0 === JD || JD.then(DD, (() => {}))
    }
    const ae = {
      joined: () => Vp,
      halted: () => Jj
    };

    function Re() {
      return performance.now() - Math.max(tp, ep) >= du
    }

    function He(DD) {
      const JD = document.hidden || yp ? "all" : "budget";
      yp = !0;
      const FD = lt(DD, !1, JD);
      var kD;
      FD && (Ie(DD), null === (kD = Hu) || void 0 === kD || kD.afterFrame());
      return FD
    }

    function oe(DD) {
      DD.isStopped || 0 === DD.rings.net.cursor || Re() && !He(DD) || DD.rings.net.cursor > 0 && performance.now() - ep >= du / 2 && function(DD) {
        hp ??= setTimeout((() => {
          hp = null, oe(DD)
        }), du)
      }(DD)
    }

    function ge(DD, JD) {
      return async function(DD, JD, FD) {
        let {
          stop: kD,
          stillWanted: sD,
          beforeReload: UD
        } = FD;
        const xD = await (0, mU.g)(DD, {
          stillWanted: sD,
          beforeReload: async () => {
            kD(), await Promise.all([(0, Hk.flushCrashReports)(SJ.c), null === UD || void 0 === UD ? void 0 : UD()])
          },
          reload: SJ.f
        });
        return xD || JD(), xD
      }(DD, JD, {
        ...arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        stop: Ge
      })
    }
    let ve = !1;

    function Pe() {
      return ve = !0, async function(DD, JD, kD) {
        const {
          gamePackSource: sD
        } = await FD.e(159).then((() => FD(44226)));
        await mt.packStep(DD, ((FD, UD) => FD.packForGame(DD, sD(JD), UD, kD)), kD)
      }(...arguments)
    }

    function le(DD) {
      ! function(DD, JD) {
        DD((DD => {
          null === DD || void 0 === DD || DD.subscribe((DD => {
            let {
              pack: FD,
              gameSource: kD
            } = DD;
            JD(null === kD || null === FD ? null : {
              pack: FD,
              source: "" === kD ? null : kD
            })
          }))
        }))
      }(bt, DD)
    }
    let Oe = !1,
      Qe = null,
      Xe = !1,
      we = !1;

    function We() {
      var DD;
      Oe || (Oe = !0, EJ = (DD, JD) => (0, cJ.B)(CJ.g.get().getCurrentLanguageCode(), DD, JD), yj("play", BJ), (0, eD.q)(new jy), dD.gameBridge.attach(dJ), sy().catch((() => {})), (0, AD.t)((DD => {
        bJ(DD.setTextHost)
      })), DD = Jy, Ap.add(DD), function(DD) {
        for (const JD of sp) DD(JD);
        Up.add(DD)
      }((DD => {
        Dy(Ae[DD])
      })))
    }
    const Ae = {
      booted: UD.g.INITIALISE_NOA,
      texturesIn: UD.g.REGISTRATION,
      modelsIn: UD.g.SETUP_LIFEFORMS
    };

    function Dy(DD) {
      uD.h.zj("matchmakeAndPlayStepCompleted", {
        step: DD,
        totalSubSteps: 1
      })
    }

    function Jy(DD) {
      if (!Xe) return;
      const {
        gameNameWithVariation: JD,
        lobbyName: FD
      } = (0, eD.d)();
      if (DD.code === kD.d.serverUpdating.code && !(0, eD.l)()) return (new jy).leaveLive(), void ky(JD, FD);
      lD.b.leftGame(JD, DD.code), uD.h.zj("unwantedLeftGame", {
        reason: Fy(DD),
        requiresRefresh: DD.requiresRefresh,
        canReconnect: null !== DD.reconnect,
        automaticallyReconnect: DD.reconnecting,
        canPlayAgain: DD.canPlayAgain,
        gameNameWithVariation: JD,
        lobbyName: FD,
        leaveCode: DD.code
      }), (new jy).leaveLive()
    }

    function Fy(DD) {
      return null !== DD.reasonKey ? {
        translationKey: DD.reasonKey
      } : "gameOrPluginKick" === DD.name ? (0, NJ.c)(DD.reason) : `You have disconnected from the server.\n${DD.reason}`
    }

    function ky(DD, JD) {
      var kD;
      kD = (0, zD.C)(DD, JD), Promise.resolve().then((() => FD(1942))).then((DD => {
        let {
          navigatePreserveSearch: JD
        } = DD;
        JD(kD)
      })).catch((DD => {
        console.warn("[bloxd-wasm-client] the page's router didn't navigate: loading the page instead", DD), (0, SJ.e)(kD)
      }))
    }

    function sy() {
      return Qe ??= Promise.all([FD.e(100), FD.e(101), FD.e(104), FD.e(103), FD.e(105), FD.e(102), FD.e(122), FD.e(343), FD.e(344), FD.e(121), FD.e(329), FD.e(313), FD.e(323), FD.e(126), FD.e(64)]).then((() => FD(44150))).then((DD => {
        try {
          DD.attachPlayGameSources()
        } catch (JD) {
          throw console.error("[bloxd-wasm-client] the play sources did not attach", JD),
            function(DD) {
              bu.then((JD => {
                null === JD || JD.isStopped || Jj ? console.warn(`${Pd} the play sources threw as they attached, after the client stopped`, DD) : fe({
                  site: Xd,
                  error: DD,
                  header: null
                }, Iu)
              }))
            }(JD), JD
        }
      }), (DD => {
        throw Qe = null, new AD.b(DD)
      })), Qe
    }

    function Uy() {
      const DD = (0, pJ.e)().catch((DD => {
        throw new AD.b(DD)
      }));
      return Promise.all([sy(), DD]).then((() => {}))
    }
    async function xy(DD, JD) {
      We(), ve = !0, Xe = !0;
      let FD = {
          place: DD.place,
          matchedAt: DD.matchedAt
        },
        xD = DD.place.gameNameWithVariation;
      const dD = (0, tD.h)();
      let uD = null;
      const pD = await Lj({
        matchmake: async () => {
          let JD = FD;
          if (FD = null, null === JD) {
            const FD = await DD.rematch();
            if (FD.isError()) throw uD = FD.asError().forward(), new Error(FD.asError().message);
            JD = {
              place: FD.getValue(),
              matchedAt: performance.now()
            }
          }
          xD = JD.place.gameNameWithVariation, await (0, rD.e)();
          return {
            target: await (0, tJ.g)(DD.userContext, JD.place, Tt(), dD),
            matchedAt: JD.matchedAt,
            freshMs: tJ.d
          }
        },
        pageReady: Uy,
        onFailure: (DD, JD) => {
          null === uD && function(DD, JD) {
            Ez.done(), (0, Hk.reportPageJoinFailure)(DD, Iu, JD)
          }(DD, {
            sinceJoinStartMs: JD,
            game: xD
          })
        },
        rejoin: () => () => {},
        invalidateTrafficCode: () => DD.userContext.invalidateTrafficCode(),
        signal: JD
      });
      switch (pD.kind) {
        case "joined":
          if (dD) {
            setTimeout((() => {
              RD.ready()
            }), 0);
            const {
              game: DD
            } = pD;
            (0, tD.r)((() => {
              DD.endJoinAd() && ((0, hD.B)(), RD.adEnded())
            }))
          }
          return we || (we = !0, vD.h.setItem(oD.Nb, vD.h.getItem(oD.Nb) + 1), (0, gD.is99NightsCrazyGamesBundle)() && vD.h.setItem(oD.Lb, vD.h.getItem(oD.Lb) + 1)), Xe ? (Dy(UD.g.CONNECT_TO_GAME_SERVER), Dy(UD.g.SHADER_PACK), function() {
            var DD, JD;
            return null !== (DD = null === (JD = kp) || void 0 === JD ? void 0 : JD.runsInJoinedGame()) && void 0 !== DD && DD
          }() && (0, HD.reportShaderPackSession)(DD.userContext, xD).catch((DD => {
            console.error("Failed to report the shader pack session", DD)
          })), function() {
            const DD = function() {
              var DD, JD;
              return null !== (DD = null === (JD = kp) || void 0 === JD ? void 0 : JD.couldntRunInJoinedGame()) && void 0 !== DD ? DD : null
            }();
            null !== DD && (0, HD.reportShaderPackCouldntRun)(DD)
          }(), sD.d.value(void 0)) : zy("The server ended the game as it joined");
        case "failed":
          if (!pD.reloading) {
            if (null !== uD) return uD;
            if ((pD.error instanceof zJ.m || pD.error instanceof zJ.b) && pD.error.code === kD.d.serverUpdating.code) {
              if (JD.aborted) return zy("Left the game while it loaded");
              const {
                gameNameWithVariation: DD,
                lobbyName: FD
              } = (0, eD.d)();
              return ky(DD, FD), zy("The server is updating")
            }
            return pD.error instanceof LJ.c ? sD.d.errorWithCode(pD.error.messageKey, UD.g.SHADER_PACK, {
              severity: "medium"
            }) : sD.d.errorWithCode(function(DD) {
              if (DD instanceof zJ.y || DD instanceof XD.g) return DD.message;
              if (dy(DD)) return (0, uJ.i)(DD.code, DD.serverText);
              return uJ.e
            }(pD.error), UD.g.CONNECT_TO_GAME_SERVER, {
              error: uy(pD.error) ? pD.error : void 0,
              severity: py(pD.error),
              gameServerUnreachable: (0, jJ.b)(pD.error),
              joinFailure: (0, jJ.d)(pD.error),
              rematch: (0, OD.e)(pD.error),
              gameRefused: (0, QD.c)(pD.error)
            })
          }
          return zy("Reloading into the new build");
        case "stopped":
          return zy("The game client stopped, and shows why");
        case "yD":
          return zy("Left the game while it loaded")
      }
    }

    function dy(DD) {
      return DD instanceof zJ.m || DD instanceof zJ.b && "attach" !== DD.stage
    }

    function uy(DD) {
      return !(DD instanceof zJ.y) && !dy(DD) && void 0 === (0, jJ.b)(DD)
    }

    function py(DD) {
      return dy(DD) ? DD instanceof zJ.b && (0, uJ.h)(DD.code).requiresRefresh ? "medium" : "low" : uy(DD) || DD instanceof zJ.y ? "medium" : "low"
    }

    function zy(DD) {
      return sD.d.errorWithCode(DD, UD.g.CONNECT_TO_GAME_SERVER, {
        severity: "low",
        yD: !0
      })
    }
    class jy {
      leave(DD) {
        if ((0, wD.c)()) {
          var JD, FD;
          if ((0, xD.d)()) return;
          (0, yD.b)(!0 === (null === (JD = (0, wD.k)()) || void 0 === JD || null === (FD = JD.currentViewer) || void 0 === FD ? void 0 : FD.unsavedChanges), DD)
        } else this.leaveLive()
      }
      leaveLive() {
        var DD;
        ve && (null === (DD = Tt()) || void 0 === DD || DD.endGamePack());
        if (!Xe) return;
        Xe = !1, (0, PD.i)();
        try {
          var JD;
          null === (JD = (0, AD.s)()) || void 0 === JD || JD.clearWasmCameraScreen()
        } catch (kD) {
          console.error("[bloxd-wasm-client] the camera screen didn't clear", kD)
        }
        const {
          gameNameWithVariation: FD
        } = (0, eD.d)();
        try {
          Ej((0, pD.h)())
        } finally {
          (0, eD.r)({
            websocketUrl: null
          }), uD.h.zj("leaveGame", {
            gameNameWithVariation: FD
          }), (0, jD.N)(), Be(wD.c)
        }
      }
      isReplay() {
        return (0, wD.c)()
      }
    }
  },
  44050: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => sD,
      f: () => kD,
      h: () => dD,
      i: () => xD
    });
    const kD = 12e4,
      sD = 3e4,
      UD = {
        hidden: () => "undefined" !== typeof document && document.hidden,
        listen: DD => "undefined" === typeof document ? () => {} : (document.addEventListener("visibilitychange", DD), () => {
          document.removeEventListener("visibilitychange", DD)
        })
      };

    function xD(DD) {
      return `it sent no start within ${Math.round(DD)} ms`
    }
    class dD {
      constructor(DD, JD) {
        let FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => performance.now(),
          kD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : UD;
        this.timeoutMs = DD, this.onTimeout = JD, this.now = FD, this.visibility = kD, this.timer = null, this.counted = 0, this.step = null, this.unlisten = void 0, this.unlisten = kD.listen((() => {
          this.onVisibility()
        })), kD.hidden() || this.next()
      }
      cancel() {
        this.pause(), this.unlisten()
      }
      onVisibility() {
        this.visibility.hidden() ? (this.counted += this.credit(), this.pause()) : null === this.timer && this.next()
      }
      credit() {
        const DD = this.step;
        return null === DD ? 0 : Math.min(this.now() - DD.at, DD.ms)
      }
      pause() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null), this.step = null
      }
      next() {
        const DD = this.timeoutMs - this.counted;
        if (DD <= 0) return void this.arm(1e3, (() => {
          this.cancel(), this.onTimeout(this.counted)
        }));
        const JD = Math.min(DD, 5e3);
        this.step = {
          at: this.now(),
          ms: JD
        }, this.arm(JD, (() => {
          this.counted += this.credit(), this.step = null, this.next()
        }))
      }
      arm(DD, JD) {
        this.timer = setTimeout((() => {
          this.timer = null, JD()
        }), DD)
      }
    }
  },
  38239: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => sD
    });
    var kD = FD(870);

    function sD(DD) {
      return [Math.max(kD.g.maxChunkHorizAddDistance, DD[0]), Math.max(kD.g.maxChunkVertAddDistance, DD[1])]
    }
  },
  43982: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => kD
    });
    const kD = {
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
for (const DD in modules) Object.freeze(modules[DD]);