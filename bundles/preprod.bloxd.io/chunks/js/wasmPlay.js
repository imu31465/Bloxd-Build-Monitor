export const id = 88;
export const ids = [87, 88];
export const modules = {
  41906: (TT, wT, NT) => {
    NT.d(wT, {
      e: () => dT,
      g: () => yT
    });
    const dT = "The world isn't loaded, so no blocks can be seen.",
      yT = "The world isn't loaded, so nothing in it can be seen."
  },
  40758: (TT, wT, NT) => {
    NT.d(wT, {
      b: () => hT,
      e: () => xT,
      g: () => mT,
      j: () => VT,
      l: () => oT,
      n: () => GT
    });
    var dT = NT(78),
      yT = NT(904);
    const rT = {
      frame: TT => {
        const wT = requestAnimationFrame((() => {
          TT()
        }));
        return () => {
          cancelAnimationFrame(wT)
        }
      },
      afterFrame: TT => {
        const wT = setTimeout(TT, 0);
        return () => {
          clearTimeout(wT)
        }
      },
      hidden: () => "hidden" === document.visibilityState
    };
    class xT {
      constructor() {
        let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : yT.e,
          wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : rT,
          NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {};
        this.idle = TT, this.page = wT, this.onHiddenMount = NT, this.waiting = [], this.cancelIdle = null, this.cancelFrame = null, this.cancelAfterFrame = null, this.starvedFrames = 0, this.starvedFramesToMount = 4, this.shown = !1, this.allMounted = [], this.finishing = !1
      }
      request(TT) {
        let wT = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this.shown ? (TT(), () => {}) : (wT ? this.waiting.unshift(TT) : this.waiting.push(TT), this.schedule(), () => {
          const wT = this.waiting.indexOf(TT);
          wT >= 0 && (this.waiting.splice(wT, 1), this.settle())
        })
      }
      show() {
        this.shown = !0, this.allMounted.length = 0, this.mountWhile((() => !0))
      }
      finish(TT) {
        this.finishing = !0, this.allMounted.length = 0;
        const wT = () => {
          this.mountWhile((() => this.page.hidden())), this.shown || 0 === this.waiting.length ? TT() : (this.mountForTask((() => !this.shown)), this.page.afterFrame(wT))
        };
        this.shown || 0 === this.waiting.length || this.page.hidden() ? wT() : this.page.afterFrame(wT)
      }
      whenAllMounted(TT) {
        return this.shown || this.finishing ? () => {} : 0 === this.waiting.length ? (TT(), () => {}) : (this.allMounted.push(TT), () => {
          const wT = this.allMounted.indexOf(TT);
          wT >= 0 && this.allMounted.splice(wT, 1)
        })
      }
      hurry() {
        1 !== this.starvedFramesToMount && (this.starvedFramesToMount = 1, this.schedule())
      }
      mountForTask() {
        let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : () => !0;
        const wT = performance.now();
        for (; this.waiting.length > 0 && TT() && (this.mountNext(), !(performance.now() - wT >= 30)););
      }
      mountWhile(TT) {
        for (; this.waiting.length > 0 && TT();) this.mountNext()
      }
      schedule() {
        0 !== this.waiting.length && (this.cancelIdle ??= this.idle((TT => {
          this.cancelIdle = null, this.mountForTask((() => TT.timeRemaining() >= 8)), this.schedule()
        })), this.cancelFrame ??= this.page.frame((() => {
          this.cancelFrame = null, this.starvedFrames++, this.starvedFrames >= this.starvedFramesToMount && (this.cancelAfterFrame ??= this.page.afterFrame((() => {
            this.cancelAfterFrame = null, this.mountForTask(), this.schedule()
          }))), this.schedule()
        })))
      }
      mountNext() {
        this.starvedFrames = 0;
        const TT = this.waiting.shift(),
          wT = !this.shown,
          NT = performance.now();
        try {
          TT()
        } finally {
          wT && this.onHiddenMount(performance.now() - NT), this.settle()
        }
      }
      settle() {
        if (0 === this.waiting.length) {
          this.stop();
          for (const TT of this.allMounted.splice(0)) TT()
        }
      }
      stop() {
        var TT, wT, NT;
        null === (TT = this.cancelIdle) || void 0 === TT || TT.call(this), this.cancelIdle = null, null === (wT = this.cancelFrame) || void 0 === wT || wT.call(this), this.cancelFrame = null, null === (NT = this.cancelAfterFrame) || void 0 === NT || NT.call(this), this.cancelAfterFrame = null
      }
    }
    let YT = null;

    function GT(TT) {
      return YT = TT, () => {
        YT === TT && (YT = null)
      }
    }

    function oT() {
      var TT;
      null === (TT = YT) || void 0 === TT || TT.hurry()
    }

    function VT(TT) {
      null !== YT ? YT.finish(TT) : TT()
    }
    const hT = (0, dT.createContext)(null);

    function mT(TT) {
      let {
        children: wT,
        first: NT = !1
      } = TT;
      const yT = (0, dT.useContext)(hT),
        [rT, xT] = (0, dT.useState)(null === yT);
      return (0, dT.useEffect)((() => {
        if (!rT && null !== yT) return yT.request((() => {
          xT(!0)
        }), NT)
      }), [NT, rT, yT]), rT ? (0, dT.createElement)(dT.Fragment, null, wT) : null
    }
  },
  11539: (TT, wT, NT) => {
    function dT(TT, wT) {
      return 0 === TT.length ? 0 : TT[Math.min(TT.length - 1, Math.floor(wT * TT.length))]
    }

    function yT(TT) {
      return TT.toFixed(1)
    }
    NT.d(wT, {
      d: () => yT,
      e: () => dT
    })
  },
  37431: (TT, wT, NT) => {
    NT.d(wT, {
      c: () => rT
    });
    const dT = {
        yaw: .61 * Math.PI,
        pitch: Math.PI / 2.05,
        radius: 30,
        target: [0, 0, 0]
      },
      yT = {
        ...dT,
        radius: 33,
        target: [0, 3.9, 0]
      },
      rT = {
        player: dT,
        store: yT,
        showcase: {
          ...yT,
          target: [0, 1.9, 0]
        }
      }
  },
  37196: (TT, wT, NT) => {
    NT.d(wT, {
      d: () => dT
    });
    const dT = new Set(["chunkBorders"])
  },
  40582: (TT, wT, NT) => {
    NT.d(wT, {
      b: () => yT,
      e: () => dT
    });
    const dT = 3,
      yT = {
        recording: !1,
        clipping: !1,
        hasClipBuffer: !1,
        seconds: 0
      }
  },
  37422: (TT, wT, NT) => {
    NT.d(wT, {
      c: () => rT,
      g: () => oT
    });
    var dT = NT(1944),
      yT = NT(37431);

    function rT(TT) {
      var wT;
      return {
        ...yT.c.store,
        yaw: yT.c.store.yaw + (null !== (wT = dT.c[TT].previewYaw) && void 0 !== wT ? wT : 0)
      }
    }

    function xT(TT, wT) {
      TT instanceof Promise ? TT.then(wT).catch((TT => {
        console.error("Couldn't open the preview", TT)
      })) : wT(TT)
    }
    class YT {
      constructor(TT) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, xT(TT, (TT => {
          this.closed ? TT.close() : (this.opened = TT, null !== this.size && TT.resize(this.size.width, this.size.height), null !== this.view && TT.show(this.view))
        }))
      }
      show(TT) {
        var wT;
        this.view = TT, null === (wT = this.opened) || void 0 === wT || wT.show(TT)
      }
      resize(TT, wT) {
        var NT;
        this.size = {
          width: TT,
          height: wT
        }, null === (NT = this.opened) || void 0 === NT || NT.resize(TT, wT)
      }
      close() {
        var TT;
        this.closed = !0, null === (TT = this.opened) || void 0 === TT || TT.close(), this.opened = null
      }
    }
    class GT {
      constructor(TT) {
        this.ready = void 0, this.opened = null, this.size = null, this.cosmetics = new Map, this.armour = null, this.parked = !1, this.still = !1, this.closed = !1, this.ready = Promise.resolve(TT).then((TT => TT.ready)), xT(TT, (TT => {
          if (this.closed) TT.close();
          else {
            this.opened = TT, null !== this.size && TT.resize(...this.size);
            for (const [wT, NT] of this.cosmetics) TT.setCosmetic(wT, NT);
            null !== this.armour && TT.setArmour(this.armour), this.still && TT.setStill(!0), this.parked && TT.setParked(!0)
          }
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var TT, wT;
        return null !== (TT = null === (wT = this.opened) || void 0 === wT ? void 0 : wT.isReady()) && void 0 !== TT && TT
      }
      setCosmetic(TT, wT) {
        var NT;
        this.cosmetics.set(TT, wT), null === (NT = this.opened) || void 0 === NT || NT.setCosmetic(TT, wT)
      }
      setNametag(TT) {
        var wT;
        null === (wT = this.opened) || void 0 === wT || wT.setNametag(TT)
      }
      playEmote(TT) {
        var wT;
        null === (wT = this.opened) || void 0 === wT || wT.playEmote(TT)
      }
      setArmour(TT) {
        var wT;
        this.armour = TT, null === (wT = this.opened) || void 0 === wT || wT.setArmour(TT)
      }
      setParked(TT) {
        var wT;
        this.parked = TT, null === (wT = this.opened) || void 0 === wT || wT.setParked(TT)
      }
      setStill(TT) {
        var wT;
        this.still = TT, null === (wT = this.opened) || void 0 === wT || wT.setStill(TT)
      }
      setOrbit(TT) {
        var wT;
        null === (wT = this.opened) || void 0 === wT || wT.setOrbit(TT)
      }
      resetCamera() {
        var TT;
        null === (TT = this.opened) || void 0 === TT || TT.resetCamera()
      }
      async untilDrawn(TT) {
        var wT;
        await this.ready, await (null === (wT = this.opened) || void 0 === wT ? void 0 : wT.untilDrawn(TT))
      }
      resize() {
        for (var TT, wT = arguments.length, NT = new Array(wT), dT = 0; dT < wT; dT++) NT[dT] = arguments[dT];
        this.size = NT, null === (TT = this.opened) || void 0 === TT || TT.resize(...NT)
      }
      close() {
        var TT;
        this.closed = !0, null === (TT = this.opened) || void 0 === TT || TT.close(), this.opened = null
      }
    }
    const oT = new class {
      constructor() {
        this.host = null, this.makeDefault = null
      }
      setHost(TT) {
        this.host = TT
      }
      setDefaultHost(TT) {
        this.makeDefault = TT
      }
      current() {
        if (null === this.host) {
          if (null === this.makeDefault) throw new Error("no preview host");
          this.host = this.makeDefault()
        }
        return this.host
      }
      openMob(TT) {
        return new YT(this.current().openMob(TT))
      }
      openPet(TT) {
        return new YT(this.current().openPet(TT))
      }
      openMobLineup(TT) {
        return new YT(this.current().openMobLineup(TT))
      }
      client() {
        return this.current().client
      }
      sharesCharacter() {
        return !0 === this.current().sharesCharacter
      }
      openCharacter(TT, wT) {
        return new GT(this.current().openCharacter(TT, wT))
      }
    }
  },
  41998: (TT, wT, NT) => {
    NT.r(wT), NT.d(wT, {
      reportShaderPackCouldntRun: () => hT,
      reportShaderPackFailedInGame: () => mT,
      reportShaderPackSession: () => WT
    });
    var dT = NT(714),
      yT = NT(869),
      rT = NT(1865),
      xT = NT(2279),
      YT = NT(1876),
      GT = NT(40218),
      oT = NT(1205),
      VT = NT(5364);

    function hT(TT) {
      (0, xT.reportClientError)("matchmake_failed", TT, dT.r[dT.r.SHADER_PACK])
    }

    function mT() {
      hT("shaderPack:failedToCompile"), VT.shaderPackPage.loadActivePreset().then((async TT => {
        if (null !== TT && void 0 !== TT && TT.presetCopy) {
          const {
            turnOffFailedPreset: wT
          } = await NT.e(174).then((() => NT(9064)));
          await wT(TT.presetCopy)
        }
      })).catch((TT => {
        console.error("Failed to turn off the shader pack preset", TT)
      }))
    }
    async function WT(TT, wT) {
      var NT;
      const dT = null === (NT = await VT.shaderPackPage.preload()) || void 0 === NT ? void 0 : NT.listing,
        xT = (0, GT.d)();
      dT && null !== xT && await YT.e.reportShaderPackSession(TT, {
        packId: dT.packId,
        sourceHash: dT.sourceHash,
        game: (0, rT.e)(wT, yT.D, "other"),
        playSessionId: xT,
        visitSessionId: (0, oT.getVisitSessionId)()
      })
    }
  },
  11738: (TT, wT, NT) => {
    NT.d(wT, {
      b: () => GT,
      c: () => xT,
      f: () => YT,
      i: () => rT
    });
    let dT = Promise.resolve(),
      yT = !1;

    function rT(TT) {
      dT = TT, yT = !1;
      const wT = () => {
        dT === TT && (yT = !1)
      };
      TT.then(wT, wT)
    }

    function xT() {
      return dT
    }

    function YT() {
      yT = !0
    }

    function GT() {
      return yT
    }
  },
  40228: (TT, wT, NT) => {
    NT.d(wT, {
      b: () => YT,
      f: () => xT,
      g: () => GT,
      i: () => oT
    });
    let dT = 0;
    const yT = new Set;

    function rT() {
      for (const TT of [...yT]) TT()
    }

    function xT(TT) {
      let wT = !0;
      dT++, 1 === dT && rT();
      const NT = () => {
        wT && (wT = !1, null === TT || void 0 === TT || TT.removeEventListener("abort", NT), dT--, 0 === dT && rT())
      };
      return null !== TT && void 0 !== TT && TT.aborted ? NT() : null === TT || void 0 === TT || TT.addEventListener("abort", NT, {
        once: !0
      }), NT
    }

    function YT(TT, wT) {
      const NT = xT(wT);
      return TT.then(NT, NT), TT
    }

    function GT() {
      return dT > 0
    }

    function oT(TT) {
      return yT.add(TT), () => {
        yT.delete(TT)
      }
    }
  },
  40224: (TT, wT, NT) => {
    NT.d(wT, {
      c: () => YT,
      f: () => xT,
      j: () => GT
    });
    var dT = NT(40228);
    let yT = 0;
    const rT = new Set;

    function xT(TT) {
      yT++;
      const wT = (0, dT.f)(),
        NT = () => {
          if (wT(), yT--, 0 === yT)
            for (const TT of [...rT]) TT()
        };
      return TT.then(NT, NT), TT
    }

    function YT() {
      return yT > 0
    }

    function GT(TT) {
      return new Promise((wT => {
        let NT = !1;
        const dT = () => {
            NT || (NT = !0, clearTimeout(xT), rT.delete(dT), setTimeout(wT, 0))
          },
          xT = setTimeout(dT, TT);
        0 !== yT ? rT.add(dT) : dT()
      }))
    }
  },
  40204: (TT, wT, NT) => {
    NT.d(wT, {
      d: () => xT,
      e: () => rT
    });
    const dT = 2;

    function yT(TT) {
      var wT;
      return !0 !== (null === TT || void 0 === TT ? void 0 : TT.saveData) && !/2g$/.test(null !== (wT = null === TT || void 0 === TT ? void 0 : TT.effectiveType) && void 0 !== wT ? wT : "")
    }

    function rT() {
      return yT(navigator.connection)
    }

    function xT(TT) {
      return function(TT, wT, NT) {
        return void 0 !== TT && yT(TT) && "cellular" !== TT.type && (NT || void 0 !== wT && wT > 0 && wT <= dT)
      }(navigator.connection, navigator.hardwareConcurrency, TT)
    }
  },
  9197: (TT, wT, NT) => {
    NT.d(wT, {
      e: () => rT,
      h: () => yT
    });
    let dT = null;

    function yT(TT) {
      dT = TT
    }

    function rT(TT) {
      return null !== dT && dT(TT)
    }
  },
  42e3: (TT, wT, NT) => {
    NT.d(wT, {
      b: () => mT,
      f: () => VT
    });
    var dT = NT(884),
      yT = NT(2378),
      rT = NT(1444),
      xT = NT(11687);
    const YT = [250, 500, 1e3, 2e3, 1250],
      GT = 406;

    function oT(TT) {
      if ("object" !== typeof TT || null === TT) return !1;
      const {
        code: wT,
        message: NT
      } = TT, yT = dT.c.duplicateLobbyNameError;
      return (wT === yT.code || wT === GT) && (NT === yT.text || NT === yT.text + dT.l)
    }
    async function VT(TT, wT) {
      let NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : yT.e;
      for (let yT = 0;; yT++) {
        let xT;
        (0, rT.p)(wT);
        try {
          return await TT()
        } catch (dT) {
          if (xT = YT[yT], void 0 === xT || !oT(dT)) throw dT
        }
        await NT(xT, wT)
      }
    }
    const hT = new Set([dT.c.duplicateLobbyNameError.code, dT.c.lobbyCantBeCreated.code, dT.c.roomDisposedEarlyError.code, dT.c.roomDisposedLateError.code, dT.c.serverRoomLimitReached.code]);

    function mT(TT) {
      if (oT(TT)) return !0;
      const wT = (0, xT.i)(TT);
      return "number" === typeof wT && hT.has(wT)
    }
  },
  11678: (TT, wT, NT) => {
    NT.d(wT, {
      b: () => oT,
      f: () => GT
    });
    var dT = NT(433);

    function yT(TT) {
      if (!TT.startsWith("{")) return TT;
      let wT;
      try {
        wT = JSON.parse(TT)
      } catch {
        return TT
      }
      return function(TT) {
        if (null === (0, dT.Pd)(TT)) return !1;
        const {
          params: wT
        } = TT;
        return void 0 === wT || "object" === typeof wT && null !== wT && Object.values(wT).every((TT => "string" === typeof TT))
      }(wT) ? wT : TT
    }
    var rT = NT(1414),
      xT = NT(1475);

    function YT(TT) {
      return (0, rT.A)(xT.f.get().getCurrentLanguageCode(), TT.translationKey, TT.params)
    }

    function GT(TT) {
      const wT = yT(TT);
      return "string" === typeof wT ? wT : YT(wT)
    }

    function oT(TT) {
      const wT = yT(TT);
      return "string" === typeof wT ? wT : YT({
        translationKey: "moderation:kicked",
        params: {
          reason: YT(wT)
        }
      })
    }
  },
  40212: (TT, wT, NT) => {
    NT.d(wT, {
      e: () => XT,
      g: () => UT
    });
    var dT = NT(741),
      yT = NT(147),
      rT = NT(1005),
      xT = NT(732),
      YT = NT(3762),
      GT = NT(433),
      oT = NT(750),
      VT = NT(2341),
      hT = NT(1566),
      mT = NT(6478),
      WT = NT(120),
      BT = NT(792),
      FT = NT(2230),
      RT = NT(768),
      ST = NT(40218),
      AT = NT(46),
      DT = NT(1205),
      MT = NT(2042),
      uT = NT(1011),
      fT = NT(39792),
      kT = NT(1706);

    function XT() {
      var TT, wT;
      return [...null !== (TT = navigator.languages) && void 0 !== TT ? TT : [null !== (wT = navigator.language) && void 0 !== wT ? wT : "none"], "en-gb"]
    }

    function UT(TT, wT, NT, UT, lT) {
      const bT = (0, dT.l)(wT) ? (0, dT.s)(wT) : null,
        gT = TT.isLoggedIn() && void 0 !== (0, yT.b)(rT.m, BT.siteUsed) ? (0, uT.c)() : null,
        {
          review: eT
        } = (0, kT.e)(),
        LT = {
          cookies: (0, FT.getAllCookiesForGameNameWithVariation)(wT),
          isMobile: (0, WT.isMobile)(),
          isUsingCustomGameTexturePack: null !== bT && lT(bT),
          generalCookies: {
            joinDiscord: !!AT.i.getItem("DiscordPressed"),
            newGo: mT.e,
            ...(0, MT.i)(TT.getMetricsCookies()),
            trafficCode: UT,
            compliance: WT.compliance
          },
          browserInfo: {
            ua: window.navigator.userAgent,
            name: (0, WT.getBrowserName)(),
            version: (0, WT.getBrowserVersion)(),
            platform: navigator.platform,
            platformType: (0, WT.getPlatformType)(),
            deviceType: (0, RT.d)()
          },
          isLoggedIn: TT.isLoggedIn(),
          lobbyName: NT,
          languages: XT(),
          version: xT.c,
          siteUsed: BT.siteUsed,
          subsiteUsed: BT.subsiteUsed,
          playSessionId: (0, ST.k)(wT),
          visitSessionId: (0, DT.getVisitSessionId)(),
          clientReason: VT.r.reason,
          budgetBasis: (0, fT.l)(),
          utcOffsetMinutes: (0, YT.d)(),
          ...null !== hT.l && {
            diagClaim: hT.l.claimId
          },
          ...null !== gT && {
            webGpuLoss: gT
          },
          ...null !== eT && {
            review: eT
          }
        };
      return null !== bT && (0, GT.Fc)(bT) ? (LT.lobbyName = (0, dT.j)(bT, (0, dT.r)(wT), NT), {
        roomName: `classic_${oT.f}`,
        joinOptions: LT
      }) : {
        roomName: wT,
        joinOptions: LT
      }
    }
  },
  11534: (TT, wT, NT) => {
    NT.d(wT, {
      e: () => rT,
      g: () => yT
    });
    let dT = null;

    function yT() {
      dT = performance.now()
    }

    function rT() {
      return dT
    }
  },
  37279: (TT, wT, NT) => {
    NT.d(wT, {
      e: () => YT,
      f: () => rT,
      j: () => xT
    });
    var dT = NT(37259);
    let yT = null;

    function rT(TT) {
      yT = null === TT ? null : {
        ...TT
      }
    }

    function xT(TT) {
      return null === yT ? TT : {
        horizontal: Math.min(TT.horizontal, yT.horizontal),
        vertical: Math.min(TT.vertical, yT.vertical)
      }
    }

    function YT(TT) {
      const [wT, NT] = (0, dT.d)(TT);
      return null === yT ? [wT, NT] : [Math.max(TT[0], Math.min(wT, yT.horizontal)), Math.max(TT[1], Math.min(NT, yT.vertical))]
    }
  },
  42018: (TT, wT, NT) => {
    NT.d(wT, {
      A: () => cT,
      E: () => IT,
      F: () => PT,
      G: () => LT,
      H: () => jT,
      J: () => eT,
      L: () => vT,
      N: () => nT,
      P: () => iT,
      c: () => JT,
      g: () => zT,
      j: () => bT,
      n: () => OT,
      o: () => gT,
      s: () => lT,
      v: () => qT,
      x: () => ET,
      z: () => KT
    });
    var dT = NT(1777),
      yT = NT(32),
      rT = NT(1538),
      xT = NT(4046),
      YT = NT(7264),
      GT = NT(7235),
      oT = NT(5967);
    let VT, hT = !1,
      mT = !1,
      WT = !1,
      BT = !1;
    const FT = 1300,
      RT = 3e3;
    let ST = 0,
      AT = !1,
      DT = !1,
      MT = 0;
    const uT = 2;
    let fT = !1,
      kT = !1;
    const XT = new Set,
      UT = new Set;

    function lT() {
      return hT
    }

    function bT() {
      return DT
    }

    function gT() {
      return kT
    }

    function eT() {
      return (0, rT.r)() && !kT
    }

    function LT(TT) {
      let wT = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      if (TT !== kT) {
        kT = TT;
        for (const TT of [...UT]) TT(kT);
        wT && nT()
      }
    }

    function ET(TT) {
      return UT.add(TT), () => {
        UT.delete(TT)
      }
    }

    function iT() {
      (0, YT.i)(xT.t.Menu, (0, rT.r)() ? 0 : xT.t.Menu)
    }

    function cT() {
      DT = !1, MT = 0, iT(), nT()
    }

    function KT(TT) {
      return XT.add(TT), () => {
        XT.delete(TT)
      }
    }

    function jT(TT) {
      mT = !1, TT !== hT && (hT = TT, BT = !1, clearTimeout(VT), WT = !hT && fT, hT ? (AT = !1, DT = !1, MT = 0) : eT() && !fT && (DT = !0), fT = !1, hT && !eT() && ZT(), tT(), WT && nT())
    }

    function PT(TT) {
      TT !== AT && (AT = TT, TT || nT())
    }

    function qT() {
      mT = !1, BT || !0 !== (0, oT.g)() || (BT = !0, clearTimeout(VT), VT = setTimeout(sT, FT))
    }

    function zT() {
      return (!mT || performance.now() - ST > RT) && (mT = (0, GT.K)().lockPointer(), ST = performance.now()), mT
    }

    function sT() {
      aT() && pT() && zT()
    }

    function aT() {
      return eT() && !hT && !AT && !(0, dT.j)()
    }

    function pT() {
      return WT && (!navigator.userAgent.includes("Firefox/") || Boolean(document.fullscreenElement)) || (0, oT.b)()
    }

    function nT() {
      eT() ? aT() && !DT && pT() && zT() : hT && !fT && ZT()
    }

    function vT() {
      DT ? (0, oT.e)() ? CT() : MT = uT : nT()
    }

    function JT() {
      MT > 0 && 0 === --MT && CT()
    }

    function OT() {
      MT = 0
    }

    function CT() {
      aT() && !0 === (0, oT.g)() && zT()
    }

    function ZT() {
      fT = !0, (0, GT.K)().unlockPointer()
    }

    function IT() {
      mT = !1, WT = !1, BT = !1, clearTimeout(VT), AT = !1, DT = !1, MT = 0, fT = !1;
      const TT = hT;
      hT = !1, TT && tT()
    }

    function tT() {
      for (const TT of [...XT]) TT(hT);
      yT.h.Xh("pointerLockUpdate", hT)
    }
  },
  40894: (TT, wT, NT) => {
    NT.d(wT, {
      e: () => mT,
      i: () => YT,
      k: () => hT,
      n: () => oT,
      o: () => xT,
      p: () => VT,
      r: () => GT
    });
    let dT = null,
      yT = null,
      rT = null;

    function xT(TT) {
      dT = TT
    }

    function YT() {
      return dT
    }

    function GT(TT) {
      yT = TT
    }

    function oT() {
      return yT
    }

    function VT(TT) {
      rT = TT
    }

    function hT() {
      return rT
    }

    function mT() {
      var TT, wT;
      return !0 === (null === (TT = yT) || void 0 === TT || null === (wT = TT.currentViewer) || void 0 === wT ? void 0 : wT.inPlayback)
    }
  },
  7235: (TT, wT, NT) => {
    NT.d(wT, {
      A: () => gT,
      D: () => AT,
      G: () => xT,
      K: () => YT,
      M: () => UT,
      b: () => XT,
      e: () => MT,
      g: () => LT,
      j: () => eT,
      k: () => ST,
      l: () => fT,
      n: () => DT,
      r: () => uT,
      v: () => lT,
      w: () => bT
    });
    var dT = NT(7241);
    const yT = {
      lockPointer: () => !1,
      unlockPointer: () => {},
      leaveGame: () => {}
    };
    let rT = yT;

    function xT(TT) {
      rT = null !== TT && void 0 !== TT ? TT : yT
    }

    function YT() {
      return rT
    }
    const GT = new Set,
      oT = new Set;
    let VT = -1;
    const hT = new Set,
      mT = new Set;
    let WT = 0,
      BT = 0;
    const FT = new Set,
      RT = new Set;

    function ST(TT) {
      return GT.add(TT), () => {
        GT.delete(TT)
      }
    }

    function AT(TT, wT) {
      for (const dT of GT) try {
        dT(TT)
      } catch (NT) {
        wT(NT)
      }
    }

    function DT(TT) {
      return oT.add(TT), () => {
        oT.delete(TT)
      }
    }

    function MT(TT, wT) {
      const NT = VT < 0 ? 0 : TT - VT;
      VT = TT;
      for (const yT of oT) try {
        yT(NT)
      } catch (dT) {
        wT(dT)
      }
    }

    function uT(TT) {
      return hT.add(TT), () => {
        hT.delete(TT)
      }
    }

    function fT(TT) {
      return mT.add(TT), () => {
        mT.delete(TT)
      }
    }
    let kT = 0;

    function XT(TT) {
      kT += TT
    }

    function UT() {
      const TT = kT;
      return kT = 0, TT
    }

    function lT(TT) {
      return FT.add(TT), () => {
        FT.delete(TT)
      }
    }

    function bT(TT) {
      return RT.add(TT), () => {
        RT.delete(TT)
      }
    }

    function gT() {
      WT = 0, BT = 0, VT = -1
    }

    function eT(TT, wT) {
      if ("paced" === TT) return BT += wT, null;
      if ("drawn" !== TT && "skipped" !== TT) return null;
      const NT = wT + BT;
      return BT = 0, NT
    }

    function LT(TT, wT, NT, yT) {
      const rT = (0, dT.i)(wT),
        xT = TT > 0 ? performance.now() : 0;
      for (let dT = 0; dT < TT; dT++)
        for (const TT of FT) try {
          TT()
        } catch (YT) {
          yT(YT)
        }
      if (TT > 0 && XT(performance.now() - xT), null !== NT) {
        for (const TT of hT) try {
          TT(NT)
        } catch (YT) {
          yT(YT)
        }
        WT += NT
      }
      if ("drawn" === wT) {
        const TT = WT;
        WT = 0;
        for (const wT of mT) try {
          wT(TT)
        } catch (YT) {
          yT(YT)
        }
      }
      for (const dT of RT) try {
        dT(TT, rT)
      } catch (YT) {
        yT(YT)
      }
    }
  },
  41898: (TT, wT, NT) => {
    NT.d(wT, {
      e: () => GT
    });
    var dT = NT(41906),
      yT = NT(40582);

    function rT(TT) {
      return {
        current: () => TT,
        watch: () => () => {}
      }
    }

    function xT() {}
    const YT = Object.freeze([0, 0, 0]),
      GT = {
        states: {
          health: rT({
            health: null,
            maxHealth: null,
            shield: null,
            maxShield: null
          }),
          inventory: rT({
            player: [],
            chestOrCreative: [],
            chest: null,
            creative: !1,
            selectedSlot: 0,
            freeSlots: 0
          }),
          hotbar: rT({
            items: [],
            ammo: 0,
            selectedSlot: null
          }),
          stationItems: rT({
            enchantable: {},
            salvageable: {}
          }),
          itemInfo: rT({}),
          creativeVisibility: rT({
            publicLobby: !1,
            shownInGame: {}
          }),
          aura: rT(null),
          heldItemAim: rT({
            gun: !1,
            aimable: !1,
            chargeName: null
          }),
          crouching: rT(!1),
          gliderBoostFuel: rT(0),
          flight: rT({
            canFly: !1,
            flying: !1
          }),
          crafting: rT({
            focus: null,
            recipes: [],
            detail: null
          }),
          players: rT({
            ids: [],
            byId: {},
            localId: null
          }),
          lobbyLeaderboardRows: rT({}),
          fullInventory: rT(!1),
          crosshairTarget: rT({
            interactPrompt: null,
            blockText: null,
            neededTool: null
          }),
          localPlayerAlive: rT(!0),
          freeCamera: rT({
            allowed: !1,
            movesFly: !1
          }),
          replay: rT(null),
          replayEdits: rT(null),
          replayRecorder: rT(yT.b),
          replayVideoExporting: rT(!1)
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
          selectHotbarSlot: xT,
          removeInventoryItem: () => !1,
          swapInventorySlots: () => !1,
          moveInventoryItem: () => !1,
          quickMoveInventoryItem: () => null,
          closeChest: xT,
          setInventoryOpen: xT,
          changeIronChestPasskey: xT,
          dragReplayCamera: xT,
          applyTemporaryThirdPerson: xT,
          holdEmoteWheel: xT,
          recordFlyingMiddleText: xT,
          focusCrafting: xT,
          craftRecipe: () => ({
            dG: 0,
            XV: null,
            amountAddedToSlot: 0
          }),
          salvageItem: () => !1,
          enchantItem: xT,
          setShopOpen: xT,
          buyShopItem: xT,
          saveBedwarsQuickBuy: xT,
          lobbyManage: xT,
          sendChatMessage: () => !1,
          ignorePlayer: xT,
          reportPlayer: xT,
          reportWorldCodeChat: xT,
          requestDiscordReportKey: xT,
          reportLobbyOrGame: xT,
          playEmote: xT,
          updateMyCosmetic: xT,
          writeOnBoard: xT,
          writeBook: xT,
          writeNameTag: xT,
          setCustomLobbyBlock: xT,
          openIronChest: xT,
          sendCodeCollab: xT,
          clickCodeBlock: xT,
          bindCustomButtonKeys: xT,
          pressCustomButton: xT,
          moveReplayFreecam: xT,
          holdReplayFreecamVertical: xT,
          respawn: xT,
          wakeUp: xT,
          requestLeaderboard: xT,
          completeTask: xT,
          setServerCookie: xT,
          achievementRequest: xT,
          answerUiRequest: xT,
          chooseRewardedAd: xT,
          setCameraZoom: xT,
          setFreeCameraMovesFly: xT,
          setBlockHighlight: xT,
          setCrosshairInteractPrompt: xT,
          setLookSensitivity: xT,
          replayAction: xT,
          setReplayPlaying: xT,
          seekReplay: xT,
          setReplayCameraMode: xT,
          syncReplayCameraMode: xT,
          setReplayCameraKeyframe: xT,
          moveReplayCameraKeyframe: xT,
          deleteReplayCameraKeyframes: xT,
          setReplayPlaybackMark: xT,
          cropReplay: () => !1,
          holdReplayForShaderPackFailure: xT,
          exportReplayVideo: xT,
          toggleRecording: xT,
          saveClip: xT,
          setRecorderPrefs: xT,
          setReplayViewerOpen: xT
        },
        queries: {
          enchantingOffer: () => ({
            perks: [],
            options: []
          }),
          worldCodeAiChunk: () => dT.e,
          worldCodeAiGameState: () => dT.g
        },
        lookups: {
          localPos: () => YT,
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
  7258: (TT, wT, NT) => {
    NT.d(wT, {
      d: () => yT,
      f: () => rT,
      g: () => xT,
      i: () => dT,
      k: () => YT
    });
    const dT = {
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
      yT = ["forward", "backward", "left", "right", "sprint", "jump", "crouch", "primary-fire", "alt-fire", "SpecialAction1", "SpecialAction2", "ReloadGun", "DropItem", "mid-fire", "Zoom", "SwapCameraZoom", "OpenInventory", "OpenLobbyLeaderboard", "OpenShop", "OpenCharacterCustomization", "OpenSettings", "OpenInviteLink", "OpenTasksAndLeaderboard", "OpenCodeEditor", "OpenEmoteWheel", "HideUi", "ShowDebugOverlay", "HotBarSlot1", "HotBarSlot2", "HotBarSlot3", "HotBarSlot4", "HotBarSlot5", "HotBarSlot6", "HotBarSlot7", "HotBarSlot8", "HotBarSlot9", "HotBarSlot10", "toggleFreeCam", "freeCamForward", "freeCamBackward", "freeCamLeft", "freeCamRight", "freeCamUp", "freeCamDown", "recordGame", "recordClip", "replayViewerOpen", "replayPlayPause", "replaySkipBack", "replaySkipForward", "replayChangeCameraMode", "replayLoad", "replaySave", "replaySaveAs", "replayExit", "replaySpeedUp", "replaySpeedDown", "replayTimelineZoomIn", "replayTimelineZoomOut", "replayRecordKeyframe", "replayExportVideo", "AltHeld", "CtrlCrouch", "KeyYPressed", "KeyXPressed", "ToggleFullCoordinateOverlay", "TouchAction1", "TouchAction2", "TouchAction3", "TouchDig", "TouchHold", "TouchTap", "TouchInteract", "TouchBoost", "Custom0", "Custom1", "Custom2", "Custom3", "Custom4", "Custom5", "Custom6", "Custom7", "Custom8", "Custom9", "Custom10", "Custom11", "Custom12", "Custom13", "Custom14", "Custom15"],
      rT = {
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
      xT = {
        jump: [188],
        crouch: [189],
        SwapCameraZoom: [190],
        Zoom: [191],
        "primary-fire": [195],
        "alt-fire": [196]
      },
      YT = [16]
  },
  41915: (TT, wT, NT) => {
    NT.d(wT, {
      e: () => xT,
      h: () => rT,
      i: () => yT
    });
    let dT = null;

    function yT(TT) {
      dT = TT
    }

    function rT(TT) {
      dT === TT && (dT = null)
    }

    function xT() {
      var TT;
      null === (TT = dT) || void 0 === TT || TT()
    }
  },
  41755: (TT, wT, NT) => {
    NT.d(wT, {
      e: () => xT
    });
    var dT = NT(4046),
      yT = NT(4050);

    function rT() {
      document.pointerLockElement && document.exitPointerLock()
    }

    function xT() {
      let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : rT;
      (0, yT.u)(dT.f.PointerLock, dT.h.Releasing, 0, 0, 0), TT()
    }
  },
  40458: (TT, wT, NT) => {
    NT.d(wT, {
      c: () => WT,
      f: () => mT,
      h: () => FT,
      i: () => MT,
      m: () => hT
    });
    var dT = NT(26),
      yT = NT(4046),
      rT = NT(4050),
      xT = NT(4054),
      YT = NT(4203),
      GT = NT(32);
    let oT = !1;
    const VT = [0, 0];

    function hT(TT, wT) {
      if (oT = 0 !== TT || 0 !== wT, (0, xT.b)() && oT) return !1;
      const NT = (0, rT.u)(yT.f.Joystick, 0, TT, wT, 0);
      return NT && (VT[0] = TT, VT[1] = wT), NT
    }

    function mT() {
      return oT
    }
    const WT = {
      Action1: 1,
      Action2: 2,
      Action3: 3,
      Attack: 4,
      Use: 5,
      Interact: 6,
      Boost: 7
    };

    function BT(TT) {
      return TT.classList.contains("TouchKeyHit") && RT() ? null : TT.firstElementChild
    }

    function FT(TT) {
      return TT.classList.contains("TouchKeyHit") && !TT.classList.contains("CanvasZone") ? {
        whole: !RT(),
        keyBox: null
      } : {
        whole: !1,
        keyBox: ST(BT(TT))
      }
    }

    function RT() {
      return document.documentElement.classList.contains(YT.k)
    }

    function ST(TT) {
      return !(TT instanceof HTMLElement) || TT.offsetWidth <= 0 || TT.offsetHeight <= 0 ? null : {
        width: TT.offsetWidth,
        height: TT.offsetHeight
      }
    }

    function AT(TT, wT) {
      const NT = TT => Math.min(65535, Math.round(4 * TT));
      return (NT(TT) | NT(wT) << 16) >>> 0
    }

    function DT(TT) {
      return {
        x: TT.left + TT.width / 2,
        y: TT.top + TT.height / 2,
        radius: Math.min(TT.width, TT.height) / 2
      }
    }
    const MT = new class {
      constructor(TT) {
        this.write = TT, this.elements = new Map, this.canvasLeft = 0, this.canvasTop = 0
      }
      set(TT, wT) {
        let NT = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        wT ? this.elements.set(TT, {
          element: wT,
          hidden: NT
        }) : this.elements.delete(TT), this.measureOne(TT)
      }
      measure() {
        let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
          left: this.canvasLeft,
          top: this.canvasTop
        };
        this.canvasLeft = TT.left, this.canvasTop = TT.top;
        for (const wT of this.elements.keys()) this.measureOne(wT)
      }
      hitZone(TT, wT) {
        let NT = null,
          dT = 1;
        for (const yT of this.elements.keys()) {
          const rT = this.shown(yT);
          if (!rT) continue;
          const {
            rect: xT,
            element: YT
          } = rT, GT = DT(xT), oT = Math.max(0, xT.width / 2 - GT.radius), VT = Math.max(0, xT.height / 2 - GT.radius), hT = Math.max(0, Math.abs(TT - GT.x) - oT), mT = Math.max(0, Math.abs(wT - GT.y) - VT), WT = YT.firstElementChild;
          let FT = Math.hypot(hT, mT) / GT.radius;
          const RT = ST(BT(YT));
          RT && (FT = Math.min(FT, Math.max(2 * Math.abs(TT - GT.x) / RT.width, 2 * Math.abs(wT - GT.y) / RT.height))), FT < dT && (NT = {
            code: yT,
            element: YT,
            key: WT,
            ...GT
          }, dT = FT)
        }
        return NT
      }
      measureOne(TT) {
        const wT = this.shown(TT);
        if (!wT) return void this.write(yT.f.TouchZone, TT, 0, 0, 0);
        const {
          rect: NT,
          element: dT
        } = wT, rT = DT(NT);
        this.write(yT.f.TouchZone, TT, rT.x - this.canvasLeft, rT.y - this.canvasTop, AT(NT.width, NT.height));
        const xT = ST(BT(dT));
        this.write(yT.f.TouchZone, 256 | TT, 0, 0, xT ? AT(xT.width, xT.height) : 0)
      }
      shown(TT) {
        const wT = this.elements.get(TT),
          NT = dT.b.get("worldPanelHud");
        if (!wT || wT.hidden || "none" === NT) return null;
        const yT = wT.element.getBoundingClientRect();
        return yT.width <= 0 || yT.height <= 0 ? null : {
          rect: yT,
          element: wT.element
        }
      }
    }(rT.u);
    (0, GT.i)(YT.f, (() => {
      MT.measure()
    }))
  },
  7264: (TT, wT, NT) => {
    NT.d(wT, {
      d: () => YT,
      f: () => xT,
      i: () => oT
    });
    var dT = NT(4046),
      yT = NT(4050);
    const rT = new Set(["button", "checkbox", "color", "file", "image", "radio", "range", "reset", "submit"]);

    function xT(TT) {
      return TT instanceof HTMLElement && (!!(TT.isContentEditable || TT instanceof HTMLTextAreaElement || TT instanceof HTMLSelectElement) || TT instanceof HTMLInputElement && !rT.has(TT.type))
    }

    function YT(TT) {
      let wT = null;
      const NT = NT => {
          const yT = xT(NT);
          yT !== wT && (wT = yT, TT(dT.f.UiCapture, dT.t.Keyboard, 0, 0, yT ? dT.t.Keyboard : 0))
        },
        yT = TT => {
          NT(TT.target)
        },
        rT = TT => {
          NT(TT.relatedTarget)
        },
        YT = () => {
          NT(document.activeElement)
        },
        GT = {
          capture: !0,
          passive: !0
        };
      return document.addEventListener("focusin", yT, GT), document.addEventListener("focusout", rT, GT), document.addEventListener("keydown", YT, GT), NT(document.activeElement), () => {
        document.removeEventListener("focusin", yT, GT), document.removeEventListener("focusout", rT, GT), document.removeEventListener("keydown", YT, GT)
      }
    }
    const GT = new Map;

    function oT(TT, wT) {
      var NT;
      let dT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ui";
      GT.set(dT, (null !== (NT = GT.get(dT)) && void 0 !== NT ? NT : 0) & ~TT | wT & TT);
      let rT = 0;
      for (const yT of GT.values()) rT |= yT;
      return (0, yT.z)(TT, rT & TT)
    }
  },
  42007: (TT, wT, NT) => {
    NT.d(wT, {
      b: () => ST,
      c: () => AT
    });
    var dT = NT(42012),
      yT = NT(2203),
      rT = NT(884),
      xT = NT(2164),
      YT = NT(2339),
      GT = NT(1424),
      oT = NT(792),
      VT = NT(1345);
    async function hT(TT, wT) {
      const {
        "3PSIDMCPP": NT
      } = await (0, VT.postJsonWithMetricsCookiesAndJsonResponse)(`${GT.clientSideServerUrls.indexUrl}/index/app-attestation`, wT, {
        retries: 0
      }, TT.getMetricsCookies());
      TT.setAppAttestedAuthJwt(NT)
    }
    async function mT(TT) {
      if ("mobileAndroid" === oT.siteUsed && await async function(TT) {
          try {
            return await hT(TT, {
              trafficCode: await TT.getTrafficCode()
            }), !0
          } catch (wT) {
            return console.log("The traffic code didn't attest the app; asking it for a token:", wT), !1
          }
        }(TT)) return !0;
      try {
        const {
          token: wT
        } = await (0, YT.b)();
        return await hT(TT, {
          appCheckToken: wT
        }), !0
      } catch (wT) {
        return wT instanceof yT.d && "failed" === wT.code ? (console.warn("The app couldn't get an App Check token:", wT), TT.markAppAttestationTried()) : console.error("Failed to attest the app:", wT), !1
      }
    }
    async function WT(TT, wT) {
      return function(TT) {
        return "object" === typeof TT && null !== TT && TT.code === rT.c.VpnIp.code
      }(wT) && function(TT) {
        return xT.appBridge.supports("appCheck") && TT.isLoggedIn() && !TT.hasTriedAppAttestation()
      }(TT) && await mT(TT)
    }
    var BT = NT(40212),
      FT = NT(39740),
      RT = NT(39910);
    const ST = dT.d.timeForPlayerToConnect - 1e4;
    async function AT(TT, wT, NT, dT) {
      let yT;
      try {
        yT = await TT.getTrafficCode()
      } catch (VT) {
        throw console.error("[bloxd-wasm-client] could not get a traffic code", VT), new RT.z(VT)
      }
      const {
        gameNameWithVariation: rT,
        lobbyName: xT
      } = wT, YT = () => {
        const wT = (0, BT.g)(TT, rT, xT, yT, (TT => {
          var wT;
          return null !== (wT = null === NT || void 0 === NT ? void 0 : NT.isUsingCustomGameTexturePack(TT)) && void 0 !== wT && wT
        }));
        wT.joinOptions.wasmClient = !0;
        const YT = (0, FT.J)();
        return null !== YT && (wT.joinOptions.renderBackend = YT), wT.joinOptions.joinAdHold = dT, wT
      }, {
        roomName: GT,
        joinOptions: oT
      } = YT();
      return {
        endpoint: wT.endpoint,
        roomName: GT,
        joinOptions: oT,
        session: {
          gameNameWithVariation: rT,
          lobbyName: xT,
          playerDbId: TT.whamm
        },
        optionsAfterRefusal: async wT => await WT(TT, wT) ? YT().joinOptions : null
      }
    }
  },
  7473: (TT, wT, NT) => {
    function dT(TT, wT) {
      return xT(TT, wT)
    }

    function yT(TT, wT) {
      return xT(rT(TT), rT(wT))
    }

    function rT(TT) {
      var wT, NT, dT, yT, rT;
      return {
        textureOverrides: null !== (wT = TT.textureOverrides) && void 0 !== wT ? wT : {},
        modelOverrides: null !== (NT = TT.modelOverrides) && void 0 !== NT ? NT : {},
        skyBoxes: null !== (dT = TT.skyBoxes) && void 0 !== dT ? dT : {},
        customCss: null !== (yT = TT.customCss) && void 0 !== yT ? yT : {
          fontFaces: [],
          classStyles: {}
        },
        animations: null !== (rT = TT.animations) && void 0 !== rT ? rT : {}
      }
    }

    function xT(TT, wT) {
      if (TT === wT) return !0;
      if ("object" !== typeof TT || "object" !== typeof wT || null === TT || null === wT || Array.isArray(TT) !== Array.isArray(wT)) return !1;
      const NT = TT,
        dT = wT,
        yT = Object.keys(NT);
      return yT.length === Object.keys(dT).length && yT.every((TT => Object.prototype.hasOwnProperty.call(dT, TT) && xT(NT[TT], dT[TT])))
    }
    NT.d(wT, {
      d: () => yT,
      g: () => dT
    })
  },
  42041: (TT, wT, NT) => {
    NT.d(wT, {
      d: () => fT,
      e: () => MT,
      f: () => FT,
      h: () => BT
    });
    var dT = NT(2378),
      yT = NT(1444),
      rT = NT(42e3),
      xT = NT(8851),
      YT = NT(39922),
      GT = NT(39910);
    const oT = {
        "X-Requested-With": "XMLHtttpRequest"
      },
      VT = 3,
      hT = [500, 1500];

    function mT(TT) {
      const wT = new URL(TT);
      return {
        secure: "https:" === wT.protocol || "wss:" === wT.protocol,
        host: wT.host,
        pathname: wT.pathname.replace(/\/+$/, ""),
        search: wT.searchParams.toString()
      }
    }

    function WT(TT, wT, NT) {
      const {
        secure: dT,
        host: yT,
        pathname: rT,
        search: xT
      } = mT(TT);
      return `${dT?"https":"http"}://${yT}${rT}/matchmake/${wT}/${encodeURIComponent(NT)}${xT?`?${xT}`:""}`
    }

    function BT(TT, wT) {
      var NT;
      const dT = null !== (NT = wT.protocol) && void 0 !== NT ? NT : "ws";
      if ("ws" !== dT) throw new Error(`seat reservation asks for the ${dT} transport`);
      const {
        secure: yT,
        host: rT,
        pathname: xT,
        search: YT
      } = mT(TT), GT = new URLSearchParams(YT);
      GT.append("sessionId", wT.sessionId), wT.reconnectionToken && GT.append("reconnectionToken", wT.reconnectionToken);
      return `${yT?"wss":"ws"}://${wT.room.publicAddress||`${rT}${xT}`}/${wT.room.processId}/${wT.room.roomId}?${GT.toString()}`
    }
    async function FT(TT, wT, NT) {
      var YT;
      let oT = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const mT = null !== (YT = oT.sleep) && void 0 !== YT ? YT : dT.e,
        BT = new yT.b(oT.signal),
        FT = new xT.c((() => {
          (0, yT.i)(BT.controller, new xT.f("seat"))
        })),
        {
          signal: DT
        } = BT;
      try {
        const dT = await (0, rT.f)((() => async function(TT, wT, NT, dT) {
          var rT;
          const {
            signal: xT,
            sleep: YT
          } = dT, oT = WT(TT, "joinOrCreate", wT), mT = JSON.stringify(NT);
          let BT = null;
          for (let WT = 0; WT < VT; WT++) {
            var FT;
            if (WT > 0) await YT(null !== (FT = hT[WT - 1]) && void 0 !== FT ? FT : 1500, xT);
            let TT;
            (0, yT.p)(xT);
            try {
              TT = await ST(oT, mT, dT)
            } catch (DT) {
              (0, yT.p)(xT), BT = RT(DT);
              continue
            }
            const {
              response: wT,
              answer: NT,
              refusal: rT,
              lost: VT
            } = TT;
            if (null === VT) {
              if (null !== rT) throw AT(rT, NT);
              if (wT.ok && null !== NT && kT(NT)) return NT;
              BT = new GT.w(`seat request answered HTTP ${wT.status}${null===NT?" without JSON":" without a seat"}`, !1, void 0, wT.status)
            } else BT = RT(VT.error)
          }
          throw null !== (rT = BT) && void 0 !== rT ? rT : new GT.w("seat request made no attempt", !1)
        }(TT, wT, NT, {
          ...oT,
          signal: DT,
          sleep: mT
        })), DT, mT);
        return FT.answered(), dT
      } finally {
        FT.stop(), BT.unfollow()
      }
    }

    function RT(TT) {
      return new GT.w(TT instanceof Error ? TT.message : String(TT), !0, TT)
    }
    async function ST(TT, wT, NT) {
      var dT;
      const {
        signal: rT
      } = NT, xT = null !== (dT = NT.fetch) && void 0 !== dT ? dT : fetch, YT = await xT(TT, {
        method: "POST",
        headers: {
          ...oT,
          Accept: "application/json",
          "Content-Type": "application/json"
        },
        body: wT,
        credentials: "include",
        signal: rT
      }), {
        answer: GT,
        lost: VT
      } = await async function(TT) {
        try {
          const wT = await TT.json();
          return {
            answer: "object" === typeof wT && null !== wT ? wT : null,
            lost: null
          }
        } catch (wT) {
          return {
            answer: null,
            lost: wT instanceof SyntaxError ? null : {
              error: wT
            }
          }
        }
      }(YT), hT = null !== GT && "string" === typeof GT.error ? GT.error : null;
      var mT;
      null !== hT && (null === (mT = NT.onRefusal) || void 0 === mT || mT.call(NT));
      return (0, yT.p)(rT), {
        response: YT,
        answer: GT,
        refusal: hT,
        lost: VT
      }
    }

    function AT(TT, wT) {
      return new GT.n(TT, "number" === typeof(null === wT || void 0 === wT ? void 0 : wT.code) ? wT.code : 0, (0, YT.i)(TT).text)
    }
    class DT extends Error {
      constructor(TT, wT) {
        super(TT), this.code = wT, this.name = "SeatHttpError"
      }
    }
    async function MT(TT, wT, NT) {
      let dT = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const {
        response: yT,
        answer: rT,
        refusal: xT,
        lost: YT
      } = await ST(WT(TT, "reconnect", wT), JSON.stringify({
        reconnectionToken: NT
      }), dT);
      if (null !== YT) throw YT.error;
      if (!yT.ok) {
        const TT = null !== rT && "number" === typeof rT.code && 0 !== rT.code ? rT.code : yT.status;
        throw new DT(`the seat's reconnect was refused: ${null!==xT&&void 0!==xT?xT:`HTTP ${yT.status}`}`, TT)
      }
      if (null !== xT) throw AT(xT, rT);
      if (null === rT || !kT(rT)) throw new Error("the seat's reconnect answered " + (null === rT ? "without JSON" : "without a seat"));
      return {
        ...rT,
        reconnectionToken: NT
      }
    }
    const uT = 10;

    function fT(TT) {
      if (TT.byteLength < 2 || TT[0] !== uT) return null;
      const wT = 2 + TT[1];
      return wT > TT.byteLength ? null : (new TextDecoder).decode(TT.subarray(2, wT))
    }

    function kT(TT) {
      const wT = TT.room;
      return "string" === typeof TT.sessionId && "object" === typeof wT && null !== wT && "string" === typeof wT.roomId && "string" === typeof wT.processId && "string" === typeof wT.name
    }
  },
  41843: (TT, wT, NT) => {
    NT.d(wT, {
      A: () => KT,
      C: () => bT,
      D: () => UT,
      E: () => kT,
      G: () => eT,
      J: () => MT,
      L: () => uT,
      P: () => RT,
      Q: () => lT,
      U: () => ET,
      W: () => BT,
      _: () => jT,
      ab: () => AT,
      bb: () => ST,
      cb: () => DT,
      d: () => yT,
      eb: () => fT,
      h: () => cT,
      k: () => iT,
      o: () => LT,
      r: () => WT,
      t: () => FT,
      u: () => gT,
      y: () => XT
    });
    var dT = NT(3753);
    const yT = {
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

    function rT(TT, wT) {
      return !ArrayBuffer.isView(TT) || TT instanceof DataView ? Array.isArray(TT) ? TT.map((TT => wT(TT))) : TT : Array.from(TT, (TT => wT(TT)))
    }

    function xT(TT) {
      if ("string" !== typeof TT) return TT;
      for (let wT = 0; wT < TT.length; wT++) {
        const NT = TT.charCodeAt(wT);
        if (NT >= 55296 && NT <= 57343) return GT.decode(YT.encode(TT))
      }
      return TT
    }
    const YT = new TextEncoder,
      GT = new TextDecoder;

    function oT(TT) {
      return TT
    }
    let VT;

    function hT(TT) {
      return null === TT || "object" !== typeof TT ? TT : [xT(TT.policy), xT(TT.zx)]
    }

    function mT(TT) {
      return null === TT || "object" !== typeof TT ? TT : [rT(TT.yN, oT), rT(TT.RV, oT)]
    }

    function WT(TT) {
      return null === (wT = TT) || "object" !== typeof wT ? wT : [xT(wT.BV), xT(wT.FV)];
      var wT
    }

    function BT(TT) {
      return null === (wT = TT) || "object" !== typeof wT ? wT : [wT.id, wT.WY];
      var wT
    }

    function FT(TT) {
      return null === (wT = TT) || "object" !== typeof wT ? wT : [wT.CT, xT(wT.ZT), wT.IT, xT(wT.HT), wT.dw, wT.yw, wT.OY, xT(wT.CY), xT(wT.ZY)];
      var wT
    }

    function RT(TT) {
      return null === (wT = TT) || "object" !== typeof wT ? wT : [rT(wT.hV, oT), wT.mV];
      var wT
    }

    function ST(TT) {
      return null === (wT = TT) || "object" !== typeof wT ? wT : [rT(wT.xY, (TT => xT(TT))), xT(wT.YY), wT.GY];
      var wT
    }

    function AT(TT) {
      return null === (wT = TT) || "object" !== typeof wT ? wT : [rT(wT.Th, oT), xT(wT.wh), xT(wT.Nh), wT.dh];
      var wT
    }

    function DT(TT) {
      return null === (wT = TT) || "object" !== typeof wT ? wT : [xT(wT.uN), xT(wT.fN)];
      var wT
    }

    function MT(TT) {
      return null === (wT = TT) || "object" !== typeof wT ? wT : [xT(wT.wY)];
      var wT
    }

    function uT(TT) {
      return xT(TT)
    }

    function fT(TT) {
      return null === (wT = TT) || "object" !== typeof wT ? wT : [xT(wT.Px), xT(wT.qx), xT(wT.policy), xT(wT.zx), rT(wT.nx, (TT => xT(TT)))];
      var wT
    }

    function kT(TT) {
      return hT(TT)
    }

    function XT(TT) {
      return hT(TT)
    }

    function UT(TT) {
      return null === (wT = TT) || "object" !== typeof wT ? wT : [xT(wT.LY)];
      var wT
    }

    function lT(TT) {
      return TT
    }

    function bT(TT) {
      return null === (wT = TT) || "object" !== typeof wT ? wT : [xT(wT.vY), xT(wT.JY)];
      var wT
    }

    function gT(TT) {
      return xT(TT)
    }

    function eT(TT) {
      return mT(TT)
    }

    function LT(TT) {
      return mT(TT)
    }

    function ET(TT) {
      return null === (wT = TT) || "object" !== typeof wT ? wT : [xT(wT.PY)];
      var wT
    }

    function iT(TT) {
      return (VT ??= (0, dT.f)().map((TT => TT.name)), VT).map((wT => {
        return "string" === typeof(NT = TT[wT]) ? xT(NT) : rT(NT, oT);
        var NT
      }))
    }

    function cT(TT) {
      return xT(TT)
    }

    function KT(TT) {
      return null === (wT = TT) || "object" !== typeof wT ? wT : [xT(wT.yY), xT(wT.rY)];
      var wT
    }

    function jT(TT) {
      return null === (wT = TT) || "object" !== typeof wT ? wT : [wT.SV, wT.AV, wT.DV];
      var wT
    }
  },
  7471: (TT, wT, NT) => {
    NT.d(wT, {
      b: () => xT,
      e: () => YT
    });
    var dT = NT(2859),
      yT = NT(7473);
    let rT = null;

    function xT(TT) {
      rT = {
        pack: TT.metaData.id === dT.d ? null : TT
      }
    }

    function YT(TT) {
      return !(null === rT || !(0, yT.g)(rT.pack, TT)) && (rT = null, !0)
    }
  },
  39617: (TT, wT, NT) => {
    NT.d(wT, {
      d: () => dT
    });
    const dT = {
      Nametag: 1,
      MultilineText: 2,
      Board: 3,
      Leaderboard: 4
    }
  },
  37157: (TT, wT, NT) => {
    NT.d(wT, {
      b: () => yT,
      c: () => dT
    });
    const dT = "bloxd-wasm-joined",
      yT = "bloxd-wasm-first-view"
  },
  41991: (TT, wT, NT) => {
    NT.r(wT), NT.d(wT, {
      followPageUiPack: () => iW,
      loadGameAheadOfCode: () => oh,
      packForGame: () => EW,
      playWasmGame: () => OW,
      prefetchWasmPreviews: () => Th,
      setGamePackConfirm: () => Mm,
      startWasmPlay: () => qW,
      startWasmPreviews: () => HV
    });
    var dT = NT(884),
      yT = NT(1466),
      rT = NT(714),
      xT = NT(41996),
      YT = NT(2496),
      GT = NT(32),
      oT = NT(6470),
      VT = NT(6819),
      hT = NT(1693),
      mT = NT(2211),
      WT = NT(1706),
      BT = NT(37567),
      FT = NT(1553),
      RT = NT(11738),
      ST = NT(869),
      AT = NT(1561),
      DT = NT(5492),
      MT = NT(2363),
      uT = NT(5530);
    let fT = null,
      kT = null,
      XT = null,
      UT = !1,
      lT = "previews",
      bT = null,
      gT = !1,
      eT = 0,
      LT = null,
      ET = 0;

    function iT(TT) {
      lT = TT
    }

    function cT(TT) {
      var wT;
      const NT = TT instanceof Error ? TT.name : null;
      return null !== (wT = ST.e.find((TT => TT === NT))) && void 0 !== wT ? wT : "other"
    }

    function KT() {
      fT ??= performance.now()
    }

    function jT() {
      PT(null === bT || "ok" === bT ? "stopped" : bT)
    }

    function PT(TT) {
      var wT;
      const NT = LT;
      if (null === NT) return;
      LT = null;
      const dT = performance.now();
      (0, AT.logClientMeasurement)("wasm_core_reboot", {
        loadMs: Math.round(Math.max(0, (null !== (wT = kT) && void 0 !== wT ? wT : NT) - NT)),
        bootMs: Math.round(dT - NT),
        recycles: eT
      }, {
        outcome: TT,
        deviceMemory: (0, DT.m)()
      })
    }

    function qT(TT) {
      kT ??= performance.now(), bT = TT, ET > 0 && zT()
    }

    function zT() {
      null !== kT && null !== bT && (0, FT.I)("wasm_loaded", kT, `${bT}:${(0,DT.m)()}`)
    }
    const sT = {
      ready: () => {
        MT.c.markAdmissionAwaited()
      },
      adEnded: () => {
        MT.c.markJoinAdEnded()
      },
      admitted: () => {
        MT.c.markAdmitted()
      }
    };
    var aT = NT(41998),
      pT = NT(425),
      nT = NT(792),
      vT = NT(46);
    var JT = NT(40218),
      OT = NT(1876),
      CT = NT(42e3),
      ZT = NT(11687),
      IT = NT(8851),
      tT = NT(40894),
      QT = NT(7235),
      HT = NT(39907),
      Tw = NT(41898),
      ww = NT(41843);
    const Nw = {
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

    function dw(TT) {
      const wT = {
        ...Tw.e[TT]
      };
      for (const NT of Object.keys(Nw[TT])) delete wT[NT];
      return wT
    }

    function yw() {
      var TT, wT;
      return null === (TT = null === (wT = (0, HT.k)()) || void 0 === wT ? void 0 : wT.localPlayerAlive()) || void 0 === TT || TT
    }

    function rw() {
      var TT, wT;
      return null !== (TT = null === (wT = (0, HT.k)()) || void 0 === wT ? void 0 : wT.localDeaths()) && void 0 !== TT ? TT : null
    }
    const xw = {
        current: yw,
        watch: TT => {
          let wT = yw(),
            NT = rw();
          return (0, QT.v)((() => {
            const dT = yw(),
              yT = rw(),
              rT = null !== yT && null !== NT && yT !== NT;
            NT = yT, rT ? (wT || TT(!0), TT(!1), dT && TT(!0), wT = dT) : dT !== wT && (wT = dT, TT(dT))
          }))
        }
      },
      Yw = {
        states: {
          ...dw("states"),
          localPlayerAlive: xw
        },
        events: {
          ...dw("events"),
          localPlayerAliveSet: {
            watch: xw.watch
          }
        },
        commands: {
          ...dw("commands"),
          respawn: () => {
            var TT;
            null === (TT = (0, HT.k)()) || void 0 === TT || TT.respawn()
          },
          playEmote: TT => {
            var wT;
            null === (wT = (0, HT.k)()) || void 0 === wT || wT.send(ww.d.PlayEmote, (0, ww.J)({
              wY: TT
            }))
          },
          applyTemporaryThirdPerson: TT => {
            var wT;
            let {
              durationMs: NT
            } = TT;
            null === (wT = (0, HT.k)()) || void 0 === wT || wT.thirdPersonFor(NT)
          },
          bindCustomButtonKeys: TT => {
            var wT;
            null === (wT = (0, HT.k)()) || void 0 === wT || wT.bindCustomButtonKeys(TT)
          },
          pressCustomButton: TT => {
            var wT;
            let {
              id: NT,
              down: dT
            } = TT;
            null === (wT = (0, HT.k)()) || void 0 === wT || wT.pressCustomButton(NT, dT)
          },
          setLookSensitivity: () => {},
          wakeUp: TT => {
            const wT = (0, ww.U)({
                PY: TT
              }),
              NT = () => {
                const TT = (0, HT.k)();
                return !(null !== TT && void 0 !== TT && TT.isSessionLive) || TT.send(ww.d.StopSleeping, wT)
              };
            if (!NT()) {
              const TT = (0, QT.v)((() => {
                NT() && TT()
              }))
            }
          },
          setCameraZoom: TT => {
            var wT;
            null === (wT = (0, HT.k)()) || void 0 === wT || wT.setCameraZoom(TT)
          }
        },
        queries: dw("queries"),
        lookups: {
          ...dw("lookups"),
          cameraZoom: () => {
            var TT, wT;
            return null !== (TT = null === (wT = (0, HT.k)()) || void 0 === wT ? void 0 : wT.cameraZoom()) && void 0 !== TT ? TT : 0
          }
        }
      };
    var Gw = NT(39922),
      ow = NT(6751),
      Vw = NT(39910),
      hw = NT(39918),
      mw = NT(42007),
      Ww = NT(1481),
      Bw = NT(129),
      Fw = NT(6478),
      Rw = NT(3247),
      Sw = NT(1384);
    const Aw = {
      fh: () => (0, Ww.f)(),
      inbuiltOverwritten: () => Fw.f,
      reflectApplyHit: () => Sw.b,
      definerHit: () => Bw.currentUrl.c,
      emitReplaced: () => (0, GT.c)(),
      confirmMesh: () => (0, Rw.c)(),
      confirmMeshHitStack: () => (0, Rw.g)()
    };
    var Dw = NT(39924),
      Mw = NT(42016);
    var uw = NT(26),
      fw = NT(2499),
      kw = NT(2466),
      Xw = NT(2549),
      Uw = NT(1414),
      lw = NT(1475),
      bw = NT(39708);

    function gw() {
      return lw.f.get().getCurrentLanguageCode()
    }

    function ew(TT) {
      const wT = () => {
        TT({
          translate: (TT, wT) => (0, Uw.x)(gw(), TT, wT),
          keyBindingText: TT => {
            const wT = (0, kw.u)(TT, uw.b.get("isTouchScreen"));
            return null !== wT ? (0, Uw.A)(gw(), wT.translationKey, wT.params) : (0, kw.n)((0, kw.q)(TT))
          },
          socialBadge: Xw.h,
          hiddenNames: fw.c.shown,
          loadsFontRest: (0, bw.c)(gw())
        })
      };
      let NT = !1;
      const dT = () => {
        const TT = gw();
        (0, Uw.m)(TT).then((() => {
          NT || TT !== gw() || wT()
        }))
      };
      let yT = (0, Xw.l)();
      wT(), dT();
      const rT = [(0, lw.h)((() => {
        wT(), dT()
      })), (0, GT.i)("customBindingsChanged", wT), (0, GT.i)("appManagerUpdated|isTouchScreen", wT), (0, Xw.b)((() => {
        const TT = (0, Xw.l)();
        TT !== yT && (yT = TT, wT())
      })), fw.c.subscribe(wT)];
      return () => {
        NT = !0;
        for (const TT of rT) TT()
      }
    }
    var Lw = NT(1420),
      Ew = NT(41755),
      iw = NT(39985);
    const Kw = {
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
      wasmScreens: Lw.wasmScreens
    };
    let jw = null;

    function Pw(TT) {
      let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      return null === jw ? function(TT) {
        var wT, NT;
        let dT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const [yT, rT] = TT.split(":"), xT = null !== (wT = null === (NT = Kw[yT]) || void 0 === NT ? void 0 : NT[rT]) && void 0 !== wT ? wT : TT;
        return xT.replace(/\{\{(\w+)\}\}/g, ((TT, wT) => {
          var NT;
          return null !== (NT = dT[wT]) && void 0 !== NT ? NT : TT
        }))
      }(TT, wT) : jw(TT, wT)
    }

    function qw(TT, wT) {
      (0, Ew.e)();
      const NT = document.createElement("div");
      NT.setAttribute("role", "alertdialog"), NT.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;z-index:100;display:flex;align-items:center;justify-content:center;background:rgba(0,0,0,0.7);font:16px sans-serif;color:#fff";
      const dT = document.createElement("div");
      dT.style.cssText = "max-width:28rem;padding:1.5rem;background:#1c2333;text-align:center";
      const yT = document.createElement("h2");
      yT.textContent = Pw(TT.title);
      const rT = document.createElement("p");
      if (rT.textContent = Pw(TT.help, TT.helpValues), rT.style.whiteSpace = "pre-line", dT.append(yT, rT), TT.discordLink) {
        const TT = document.createElement("a");
        TT.href = iw.d, TT.target = "_blank", TT.rel = "noreferrer", TT.style.color = "#8ab4ff", TT.textContent = Pw("wasmScreens:reportOnDiscord"), dT.append(TT)
      }
      const xT = document.createElement("div");
      return xT.style.cssText = "display:flex;gap:1rem;justify-content:center;margin-top:1.5rem", dT.append(xT), NT.append(dT), document.body.append(NT), new Promise((dT => {
        const yT = TT => {
            null === wT || void 0 === wT || wT.removeEventListener("abort", rT), NT.remove(), dT(TT)
          },
          rT = () => {
            yT(!1)
          };
        null === wT || void 0 === wT || wT.addEventListener("abort", rT, {
          once: !0
        });
        const YT = (TT, wT) => {
          const NT = document.createElement("button");
          NT.textContent = Pw(TT), NT.style.cssText = "padding:0.5rem 1.25rem;font:inherit", NT.addEventListener("click", (() => {
            yT(wT)
          })), xT.append(NT)
        };
        null !== TT.cancel && YT(TT.cancel, !1), YT(TT.confirm, !0)
      }))
    }
    var zw = NT(11678),
      sw = NT(732),
      aw = NT(741),
      pw = NT(2524),
      nw = NT(3207),
      vw = NT(41983),
      Jw = NT(3213);
    const Ow = ["none", "idle", "now"];

    function Cw() {
      const TT = () => (0, nw.B)();
      return {
        memoryBytes: () => (0, nw.u)().buffer.byteLength,
        reserveUpFront: wT => TT().gm(wT),
        reserveAhead: wT => TT().bm(wT),
        setCeiling: wT => {
          TT().Lm(wT)
        },
        lowWater: () => Ow[TT().lm()] ?? "none",
        stats: () => function(TT) {
          const wT = new Uint32Array((0, nw.u)().buffer, TT, 17),
            NT = TT => wT[TT] ?? 0,
            dT = TT => ({
              upFront: NT(TT),
              ahead: NT(TT + 1),
              onDemandInFrame: NT(TT + 2),
              onDemand: NT(TT + 3)
            });
          return {
            memoryBytes: NT(0),
            initialBytes: NT(1),
            liveBytes: NT(2),
            peakLiveBytes: NT(3),
            headroomBytes: NT(4),
            unusedBytes: NT(5),
            ceilingBytes: NT(6),
            reservesRefused: NT(7),
            grows: dT(8),
            grownBytes: dT(12),
            allocationsRefused: NT(16)
          }
        }(TT().Em()),
        takeBallast: () => TT().im(),
        takePressure: () => TT().Km()
      }
    }
    var Zw = NT(7086);
    var Iw = NT(41935),
      tw = NT(1566),
      Qw = NT(2341),
      Hw = NT(1574),
      TN = NT(5550),
      wN = NT(2517),
      NN = NT(3254),
      dN = NT(40224),
      yN = NT(40228),
      rN = NT(926);
    var xN = NT(5819);
    let YN = null;
    var GN = NT(1424),
      oN = NT(1444),
      VN = NT(2378),
      hN = NT(6368),
      mN = NT(6454),
      WN = NT(5976),
      BN = NT(70),
      FN = NT(999),
      RN = NT(2348),
      SN = NT(997),
      AN = NT(11534),
      DN = NT(991),
      MN = NT(42018),
      uN = NT(7241),
      fN = NT(6385);

    function kN(TT) {
      let {
        surface: wT,
        backend: NT
      } = TT;
      const dT = (yT = wT.width, rT = wT.height, Math.max(0, yT) * Math.max(0, rT) * 8);
      var yT, rT;
      if ("webgl" !== NT && "webgl1" !== NT) return dT;
      try {
        var xT;
        const TT = wT,
          dT = "webgl" === NT ? TT.getContext("webgl2") : TT.getContext("webgl");
        null === dT || void 0 === dT || null === (xT = dT.getExtension("WEBGL_lose_context")) || void 0 === xT || xT.loseContext()
      } catch {}
      return dT
    }
    var XN = NT(6398);

    function UN(TT) {
      let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => document.createElement("canvas");
      try {
        var NT;
        const dT = wT(),
          yT = TT ? dT.getContext("webgl") : dT.getContext("webgl2");
        return null !== yT && (null === (NT = yT.getExtension("WEBGL_lose_context")) || void 0 === NT || NT.loseContext(), !0)
      } catch {
        return !1
      }
    }
    var lN = NT(41966),
      bN = NT(40204);
    const gN = (eN = function(TT) {
      const wT = new URLSearchParams(TT).get("wasmFill");
      return "any" === wT || "cores" === wT ? wT : null
    }("undefined" === typeof window ? "" : window.location.search), LN = rN.c.wasm_fill_any_cores_v1, null !== eN ? "any" === eN : "any_cores" === LN);
    var eN, LN;
    const EN = "[bloxd-wasm-client]",
      iN = [6e4, 12e4];
    let cN, KN = null;

    function jN(TT, wT) {
      clearTimeout(cN), KN = TT;
      const NT = (TT, dT, yT) => {
        cN = setTimeout((() => {
          const {
            due: yT,
            filledBefore: rT
          } = (0, lN.e)(), xT = function(TT, wT, NT) {
            if (!(0, bN.d)(gN)) return "gate";
            const dT = TT.joined();
            return null === dT ? "no-game" : dT !== KN ? "other-game" : TT.halted() ? "halted" : wT > 0 ? null : NT > 0 ? "filled-before" : "none-listed"
          }(wT, yT, rT);
          if ((0, AT.logClientMeasurement)("wasm_cache_fill", {
              due: yT,
              filledBefore: rT,
              atS: dT / 1e3
            }, {
              result: null !== xT && void 0 !== xT ? xT : "filling"
            }), null === xT) {
            console.info(`${EN} wasm cache fill: downloading ${yT} module(s) for the HTTP cache, ${dT/1e3} s after playable`);
            const TT = performance.now();
            return void(0, lN.g)().then((wT => {
              let {
                downloaded: NT,
                failed: dT
              } = wT;
              const yT = (0, lN.e)().due,
                rT = Math.round(performance.now() - TT),
                xT = dT > 0 ? "failed" : yT > 0 ? "left" : "filled";
              (0, AT.logClientMeasurement)("wasm_cache_fill_done", {
                downloaded: NT,
                failed: dT,
                left: yT,
                ms: rT
              }, {
                result: xT
              }), console.info(`${EN} wasm cache fill ${xT}: ${NT} downloaded, ${dT} failed, ${yT} still due, ${rT} ms`)
            }))
          }
          const YT = "gate" === xT ? void 0 : iN[TT + 1],
            GT = `${EN} wasm cache fill skipped: ${xT}, ${dT/1e3} s after playable, ${`${yT} module(s) due, ${rT} filled before`}${void 0===YT?"":"; checking again later"}`;
          "none-listed" === xT || "filled-before" === xT ? console.info(GT) : "gate" !== xT && console.warn(GT), void 0 !== YT && NT(TT + 1, YT, YT - dT)
        }), yT)
      };
      NT(0, iN[0], iN[0])
    }
    var PN = NT(39846),
      qN = NT(1118);
    const zN = {
      noaReady: null,
      beforeServerListeners: null,
      wasmNetReady: null,
      wasmSessionReady: null,
      serverSilenceExcused: null
    };
    var sN = NT(42025);
    class aN {
      constructor(TT, wT, NT) {
        this.showView = TT, this.holdForAd = wT, this.render = NT
      }
      pointerUnlockRequestsChanged() {
        (0, MN.A)()
      }
      pointerLockDebugEntries() {
        return [{
          label: "Locked to the canvas",
          value: String((0, MN.s)())
        }]
      }
      setGameViewShown(TT) {
        this.showView(TT)
      }
      setGameView(TT) {
        (0, sN.h)(TT)
      }
      videoAdHold(TT, wT) {
        this.holdForAd(TT, wT)
      }
      gameRender() {
        return this.render()
      }
    }
    class pN {
      leave(TT) {
        ! function(TT) {
          if (null !== (0, WT.e)().websocketUrl) try {
            (0, QT.K)().leaveGame(TT)
          } finally {
            (0, WT.t)({
              websocketUrl: null
            })
          }
        }(TT)
      }
      isReplay() {
        return !1
      }
    }
    class nN {
      constructor(TT) {
        this.workMs = TT
      }
      watchFrameStarts(TT) {
        return (0, QT.n)(TT)
      }
      watchFrames(TT) {
        return (0, QT.l)(TT)
      }
      watchTicks(TT) {
        return (0, QT.v)(TT)
      }
      frameWorkMs() {
        return this.workMs()
      }
    }
    var vN = NT(39995),
      JN = NT(1711),
      ON = NT(42029);

    function CN(TT) {
      return TT >= 0 ? Math.min(1, TT) : 0
    }

    function ZN(TT, wT) {
      const {
        fade: NT
      } = TT;
      return null === NT || wT - NT.at >= NT.ms ? TT.volume : NT.from + (TT.volume - NT.from) * Math.max(0, (wT - NT.at) / NT.ms)
    }

    function IN(TT) {
      const wT = Object.entries(TT),
        NT = new Uint32Array(wT.length);
      let dT = 0;
      for (const [xT, [, YT]] of wT.entries()) NT[xT] = YT.length, dT += YT.length;
      const yT = new Float64Array(3 * dT);
      let rT = 0;
      for (const [, xT] of wT)
        for (const TT of xT) yT.set(TT, rT), rT += 3;
      return {
        blocks: wT.map((TT => {
          let [wT] = TT;
          return wT
        })).join("\0"),
        counts: NT,
        values: yT
      }
    }
    class tN {
      constructor(TT, wT) {
        this.core = TT, this.warn = wT, this.latest = 0
      }
      async feed() {
        let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : QN;
        const wT = ++this.latest;
        let NT;
        try {
          NT = await TT()
        } catch (dT) {
          return void(this.core.isStopped || wT !== this.latest || this.warn("the block colours didn't load, so block particles draw grey", dT))
        }
        wT === this.latest && (this.core.setBlockColours(NT) || this.core.isStopped || this.warn("the core refused the block colours: block particles draw grey"))
      }
    }
    async function QN() {
      return IN((await NT.e(10).then((() => NT(37636)))).averageColors)
    }
    var HN = NT(7249),
      Td = NT(7252),
      wd = NT(39863),
      Nd = NT(5783),
      dd = NT(39989),
      yd = NT(39827),
      rd = NT(718),
      xd = NT(41069),
      Yd = NT(716),
      Gd = NT(433),
      od = NT(39760);
    const Vd = [3e4, 12e4, 3e5];
    class hd extends Error {}
    const md = {
      mobTypes: rd.m,
      vehicleTypes: xd.b,
      mobAiStates: rd.j,
      playerPoses: Yd.j
    };
    var Wd = NT(39746),
      Bd = NT(39769),
      Fd = NT(39788),
      Rd = NT(39858),
      Sd = NT(5490),
      Ad = NT(1251),
      Dd = NT(9197),
      Md = NT(42031),
      ud = NT(42038),
      fd = NT(3284),
      kd = NT(1538);
    const Xd = "Reconnecting";
    class Ud {
      constructor(TT) {
        this.hooks = TT, this.graceMs = 0, this.sessionBased = !1, this.controller = void 0, this.frozen = !1, this.stopped = !1, this.listening = !1, this.ended = !1, this.retryNow = () => {
          "visible" === document.visibilityState && this.controller.retryNow()
        }, this.onPageHide = TT => {
          TT.persisted || this.leave()
        }, this.controller = new fd.h((wT => TT.reconnect(wT)), {
          isSessionLive: () => !this.ended && TT.isLive(),
          onPhaseChanged: TT => {
            this.onPhaseChanged(TT)
          },
          onReconnected: wT => {
            TT.onReconnected(wT)
          },
          onGaveUp: wT => {
            !this.ended && TT.isLive() && TT.onGaveUp(this.sessionBased, wT)
          }
        })
      }
      onInitialInfo(TT, wT) {
        this.graceMs = TT, this.sessionBased = wT
      }
      canHoldSeat() {
        return this.graceMs > 0 && !this.ended
      }
      isResuming() {
        return "connected" !== this.controller.phase
      }
      onConnectionLost(TT) {
        this.ended || this.controller.onConnectionLost(TT, this.graceMs)
      }
      onResuming() {
        this.ended || this.controller.onResuming()
      }
      onResumed() {
        this.controller.stop()
      }
      leave() {
        const TT = this.isResuming() && !this.controller.awaitingResumeOnRoom,
          wT = this.controller.heldToken;
        this.end(), TT && "" !== wT && this.hooks.releaseSeat(wT)
      }
      end() {
        this.ended = !0, this.controller.stop()
      }
      onPhaseChanged(TT) {
        const wT = (0, fd.F)(TT);
        wT !== this.stopped && (this.stopped = wT, this.hooks.freeze(wT));
        const NT = "frozen" === TT || "resuming" === TT && this.frozen;
        NT && !this.frozen ? (0, kd.n)(Xd, {
          overridesPause: !0
        }) : !NT && this.frozen && (0, kd.l)(Xd), this.frozen = NT, this.setListening("connected" !== TT), GT.h.Xh(fd.B, NT ? "frozen" : TT)
      }
      setListening(TT) {
        TT !== this.listening && (this.listening = TT, TT ? (window.addEventListener("online", this.retryNow), document.addEventListener("visibilitychange", this.retryNow), window.addEventListener("pagehide", this.onPageHide)) : (window.removeEventListener("online", this.retryNow), document.removeEventListener("visibilitychange", this.retryNow), window.removeEventListener("pagehide", this.onPageHide)))
      }
    }
    var ld = NT(7264),
      bd = NT(4046);
    const gd = bd.t.KeysDisabled | bd.t.LookFrozen | bd.t.ClicksSuppressed,
      ed = fd.k;
    var Ld = (0, ud.e)("resumingConn");
    class Ed {
      constructor(TT) {
        let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.shell = TT, this.now = wT, this.session = void 0, this.attempt = null, this.landed = null, this.initialInfoConn = 0, this.initialInfoOffer = !1, this.completedEarlyConn = 0, Object.defineProperty(this, Ld, {
          writable: !0,
          value: 0
        }), this.drops = 0, this.session = new Ud({
          reconnect: TT => this.reconnect(TT),
          isLive: () => TT.isLive(),
          onReconnected: wT => {
            this.landed = wT, TT.onReconnected(wT), this.landIfResumed()
          },
          onGaveUp: (wT, NT) => {
            this.abortAttempt(), TT.onGaveUp(wT, NT)
          },
          freeze: wT => {
            TT.gJ(wT), (0, ld.i)(gd, wT ? gd : 0, "reconnectFreeze")
          },
          releaseSeat: TT => {
            this.releaseSeat(TT)
          }
        })
      }
      isResuming() {
        return this.session.isResuming()
      }
      get resumingConn() {
        return (0, Md.c)(this, Ld)[Ld]
      }
      canHoldSeat() {
        return this.session.canHoldSeat()
      }
      onInitialInfo(TT) {
        let {
          conn: wT,
          graceMs: NT,
          sessionBased: dT,
          replayOffer: yT
        } = TT;
        this.session.onInitialInfo(NT, dT), this.isResuming() && (this.initialInfoConn = wT, this.initialInfoOffer = yT, this.landIfResumed())
      }
      onResumeComplete(TT) {
        0 !== TT && (TT === (0, Md.c)(this, Ld)[Ld] ? ((0, Md.c)(this, Ld)[Ld] = 0, this.session.onResumed()) : this.isResuming() && (this.completedEarlyConn = TT))
      }
      onDropped(TT) {
        this.drops++, this.landed = null, this.initialInfoConn = 0, this.initialInfoOffer = !1, this.completedEarlyConn = 0, (0, Md.c)(this, Ld)[Ld] = 0, this.session.onConnectionLost(TT)
      }
      leave() {
        this.session.leave(), this.dispose()
      }
      dispose() {
        this.abortAttempt(), this.landed = null, this.completedEarlyConn = 0, (0, Md.c)(this, Ld)[Ld] = 0, this.session.end()
      }
      reconnect(TT) {
        const wT = this.attempt;
        if (null !== wT && this.awaitingJoinRoom(wT)) return wT.result;
        this.abortAttempt();
        const NT = new AbortController,
          dT = this.drops,
          yT = {
            attachedAt: null
          },
          rT = this.shell.reconnect(TT, NT.signal, (() => {
            yT.attachedAt = this.now()
          })).then((TT => {
            if (this.clearAttempt(xT), this.drops !== dT) throw new Error("the resumed room dropped before its attempt settled");
            return TT
          }), (TT => {
            throw this.clearAttempt(xT), TT
          })),
          xT = {
            abort: NT,
            socket: yT,
            result: rT
          };
        return this.attempt = xT, rT
      }
      clearAttempt(TT) {
        this.attempt === TT && (this.attempt = null)
      }
      abortAttempt() {
        let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : new DOMException("the reconnect attempt was given up", "AbortError");
        const wT = this.attempt;
        this.attempt = null, null === wT || void 0 === wT || wT.abort.abort(TT)
      }
      awaitingJoinRoom(TT) {
        const wT = TT.socket.attachedAt;
        return null !== wT && this.now() - wT < ed
      }
      releaseSeat(TT) {
        const wT = this.attempt,
          NT = null !== wT && this.awaitingJoinRoom(wT);
        this.abortAttempt(new Vw.t), NT || this.shell.releaseSeat(TT)
      }
      landIfResumed() {
        const TT = this.landed;
        if (null !== TT && TT.conn === this.initialInfoConn) {
          const wT = this.initialInfoOffer && this.completedEarlyConn !== TT.conn;
          if (this.landed = null, this.initialInfoConn = 0, this.initialInfoOffer = !1, this.completedEarlyConn = 0, this.abortAttempt(), !wT) return void this.session.onResumed();
          (0, Md.c)(this, Ld)[Ld] = TT.conn, this.session.onResuming()
        }
      }
    }
    class cd {
      constructor(TT) {
        let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.onSilent = TT, this.now = wT, this.lastHeardAt = void 0, this.resumedAt = void 0, this.lastCheckAt = void 0, this.wasVisible = "visible" === document.visibilityState, this.interval = void 0, this.check = () => {
          var TT;
          const wT = this.now(),
            NT = wT - this.lastCheckAt <= 2e3;
          this.lastCheckAt = wT;
          const dT = "visible" === document.visibilityState;
          !dT || NT && this.wasVisible || (this.resumedAt = wT), this.wasVisible = dT, dT && null !== (TT = zN.serverSilenceExcused) && void 0 !== TT && TT.call(zN) ? this.lastHeardAt = wT : dT && wT - this.lastHeardAt > 12e3 && wT - this.resumedAt > 2e3 && this.onSilent()
        }, this.lastHeardAt = wT(), this.resumedAt = this.lastHeardAt, this.lastCheckAt = this.lastHeardAt, this.interval = setInterval(this.check, 1e3), document.addEventListener("visibilitychange", this.check), window.addEventListener("online", this.check)
      }
      heard() {
        this.lastHeardAt = this.now()
      }
      dispose() {
        clearInterval(this.interval), document.removeEventListener("visibilitychange", this.check), window.removeEventListener("online", this.check)
      }
    }
    var Kd = NT(42041),
      jd = NT(39801),
      Pd = NT(39792),
      qd = NT(2859),
      zd = NT(2443),
      sd = NT(6210),
      pd = NT(39829),
      nd = NT(7471);

    function vd(TT) {
      let {
        pack: wT,
        gameSource: NT
      } = TT;
      if (null !== NT && "" !== NT) return `game:${NT}`;
      if (null === wT) return "default";
      const {
        id: dT,
        version: yT
      } = wT.metaData;
      if (dT !== qd.m.CUSTOM) return `${dT}@${yT}`;
      const rT = [];
      for (const xT of [wT.textureOverrides, wT.modelOverrides, wT.animations])
        for (const [TT, wT] of Object.entries(null !== xT && void 0 !== xT ? xT : {})) rT.push(`${TT}:${wT.length}`);
      return `${dT}:${(0,zd.v)(rT.join())}`
    }
    var Jd = NT(6445),
      Od = NT(5802),
      Cd = NT(42043),
      Zd = NT(1198),
      Id = NT(5807),
      td = NT(120),
      Qd = NT(5600),
      Hd = NT(5564),
      Ty = NT(5590),
      wy = NT(5574),
      Ny = NT(37279),
      dy = NT(6217),
      yy = NT(39898),
      ry = NT(39890),
      xy = NT(39900);
    const Yy = Td.ab.ChunkRequested | Td.ab.ChunkStored | Td.ab.MeshLanded | Td.ab.PlayerChunk | Td.ab.WorldgenQueued | Td.ab.WorldgenGenerated;
    var Gy = NT(5965),
      oy = NT(40758),
      Vy = NT(4050),
      hy = NT(2026),
      my = NT(2117),
      Wy = NT(4574),
      By = NT(5037),
      Fy = NT(768),
      Ry = NT(826);
    const Sy = 5,
      Ay = 1e4,
      Dy = 150,
      My = Dy + 10;
    let uy, fy = [],
      ky = 0,
      Xy = !1;

    function Uy(TT, wT) {
      Xy || (Xy = !0, document.addEventListener("pointerlockchange", (() => {
        ky++
      })));
      const NT = ky,
        dT = performance.now();
      clearTimeout(uy), uy = setTimeout((() => {
        const yT = performance.now();
        yT - dT > 2 * Dy || !TT() || ! function(TT) {
          return "visible" === document.visibilityState && !document.hasFocus() && Boolean(document.pointerLockElement) && ky === TT && !(0, mT.f)()
        }(NT) || (fy = fy.filter((TT => yT - TT < Ay)), fy.length >= Sy || (fy.push(yT), window.focus(), wT()))
      }), Dy)
    }
    var ly = NT(2237);

    function by(TT) {
      const wT = TT instanceof Element && TT !== document.body && TT !== document.documentElement && !(0, my.n)(TT) && !TT.closest("#root");
      return {
        editable: (0, ly.d)(TT),
        outsideView: wT
      }
    }
    var gy = NT(4054),
      ey = NT(7258),
      Ly = NT(1608),
      Ey = NT(42051),
      iy = NT(6672);
    const cy = 1e3 / 72;
    class Ky {
      constructor() {
        this.lastMs = null, this.playMs = 0, this.sinceEnteredMs = 0, this.started = !1, this.windowMs = 0, this.intervals = [], this.late = 0, this.undrawn = 0, this.hitches = 0, this.badInRow = 0, this.fell = null
      }
      get fallenBack() {
        return this.fell
      }
      frame(TT, wT, NT) {
        if (null !== this.fell) return null;
        if (!NT) return this.leftPlay(), null;
        const dT = this.lastMs;
        if (this.lastMs = TT, null === dT) return null;
        const yT = TT - dT;
        if (!(yT > 0) || yT > 5e3) return this.leftPlay(), this.lastMs = TT, null;
        this.started = !0, this.playMs += yT, this.sinceEnteredMs += yT, this.windowMs += yT, this.intervals.push(yT);
        const rT = yT > iy.d,
          xT = "drawn" !== wT;
        return this.late += rT ? 1 : 0, this.undrawn += xT ? 1 : 0, this.hitches += rT || xT ? 1 : 0, this.windowMs < 1e4 ? null : this.judge()
      }
      judge() {
        const TT = this.intervals.length,
          wT = jy(this.intervals),
          NT = this.late / TT,
          dT = this.undrawn / TT,
          yT = wT <= 20 && this.hitches / TT >= .2,
          rT = this.sinceEnteredMs - this.windowMs >= 6e4;
        return this.newWindow(), rT ? (this.badInRow = yT ? this.badInRow + 1 : 0, this.badInRow < 3 ? null : (this.fell = {
          playMs: this.playMs,
          medianMs: wT,
          lateShare: NT,
          undrawnShare: dT
        }, this.fell)) : null
      }
      newWindow() {
        this.windowMs = 0, this.intervals.length = 0, this.late = 0, this.undrawn = 0, this.hitches = 0
      }
      leftPlay() {
        this.lastMs = null, this.started && (this.started = !1, this.sinceEnteredMs = 0, this.badInRow = 0, this.newWindow())
      }
    }

    function jy(TT) {
      var wT;
      const NT = [...TT].sort(((TT, wT) => TT - wT));
      return null !== (wT = NT[NT.length >> 1]) && void 0 !== wT ? wT : Number.NaN
    }
    const Py = 1e3,
      qy = {
        look: 1 / 0,
        press: 1 / 0
      };
    let zy = null,
      sy = !1;

    function ay(TT, wT) {
      if (!sy) return;
      null !== zy && zy[wT ? "lookStamps" : "pressStamps"]++;
      const NT = wT ? "look" : "press";
      TT < qy[NT] && (qy[NT] = TT)
    }

    function py(TT, wT, NT, dT) {
      if ("mid_frames" !== wT) return TT;
      const {
        parts: yT,
        overridden: rT
      } = (0, wy.j)();
      if (!yT.has("transfer")) return console.info(`[mid frames] parts ${[...yT].join(",")||"none"}: no transfer`), TT;
      rT && console.info(`[mid frames] parts ${[...yT].join(",")}`);
      const xT = NT ? dT ? function() {
        var TT;
        if ("undefined" === typeof OffscreenCanvas || !("transferControlToOffscreen" in HTMLCanvasElement.prototype)) return !1;
        const wT = new OffscreenCanvas(1, 1).getContext("webgl2");
        return null === wT || void 0 === wT || null === (TT = wT.getExtension("WEBGL_lose_context")) || void 0 === TT || TT.loseContext(), null !== wT
      }() ? null : "OffscreenCanvas has no WebGL2 here" : "the page's renderer is open already" : "the renderer isn't WebGL2";
      return null !== xT ? (console.info(`[mid frames] none this session: ${xT}`), TT) : TT.transferControlToOffscreen()
    }
    class ny {
      constructor() {
        this.element = null
      }
      set(TT) {
        if (TT === (null !== this.element)) return;
        var wT;
        if (!TT) return null === (wT = this.element) || void 0 === wT || wT.remove(), void(this.element = null);
        const NT = document.createElement("div");
        NT.style.cssText = "position:fixed;left:0;bottom:0;width:1px;height:1px;background:rgba(0,0,0,.01);pointer-events:none;z-index:1", document.body.append(NT), NT.animate([{
          transform: "translateX(0)"
        }, {
          transform: "translateX(1px)"
        }], {
          duration: 1e3,
          iterations: 1 / 0
        }), this.element = NT
      }
    }
    class vy {
      constructor() {
        let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        this.samples = TT, this.sumMs = 0, this.count = 0
      }
      add(TT) {
        this.sumMs += TT, this.count++, null !== this.samples && this.samples.length < 5e3 && this.samples.push(Math.round(10 * TT) / 10)
      }
      meanMs() {
        return 0 === this.count ? 0 : Math.round(this.sumMs / this.count * 10) / 10
      }
    }
    class Jy {
      constructor(TT, wT, NT) {
        var dT, yT;
        this.arm = TT, this.offscreen = wT, this.host = NT, this.intervals = [], this.lastRafMs = null, this.midCostMs = 0, this.timer = null, this.hold = new ny, this.since = void 0, this.rafDrawn = 0, this.midDrawn = 0, this.midPaced = 0, this.skips = new Map, this.lagSamples = (0, Ly.o)("midframes") ? {
          raf: [],
          mid: []
        } : null, this.lagRaf = new vy(null === (dT = this.lagSamples) || void 0 === dT ? void 0 : dT.raf), this.lagMid = new vy(null === (yT = this.lagSamples) || void 0 === yT ? void 0 : yT.mid), this.parts = void 0, this.partsOverridden = void 0, this.fallBackWatch = new Ky, this.drewMid = !1;
        const {
          parts: rT,
          overridden: xT
        } = (0, wy.j)();
        this.parts = rT, this.partsOverridden = xT, this.since = performance.now(), sy = !0, qy.look = 1 / 0, qy.press = 1 / 0, null !== this.lagSamples && (zy = {
          raf: 0,
          armed: 0,
          mid: 0,
          midPaced: 0,
          lookStamps: 0,
          pressStamps: 0
        }, function(TT, wT, NT, dT) {
          window.__bloxdMidFrameLag = () => ({
            arm: TT,
            offscreen: wT,
            raf: Oy(NT.raf),
            mid: Oy(NT.mid),
            counts: {
              ...dT
            }
          })
        }(this.arm, this.offscreen, this.lagSamples, zy))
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
      holds(TT, wT) {
        return (this.partsOverridden ? "mid_frames" === this.arm && !this.fellBack : this.drawsMids) && this.parts.has("hold") && TT && !(0, Ey.g)(Py, wT)
      }
      animationFrame(TT) {
        null !== this.timer && (this.clearTimer(), this.skip("late")), null !== this.lastRafMs && (this.intervals.push(TT - this.lastRafMs), this.intervals.length > 15 && this.intervals.shift()), this.lastRafMs = TT
      }
      afterAnimationFrame(TT, wT, NT) {
        const dT = performance.now();
        "drawn" === wT && (this.rafDrawn++, this.count("raf"), this.drew(this.lagRaf, dT, !0));
        const yT = this.host.inGame(),
          rT = this.fallBackWatch.frame(TT, wT, yT && !document.hidden);
        if (null !== rT && this.fallBack(rT), this.hold.set(this.holds(yT, dT)), dT - this.since >= 6e4 && this.Kh(dT), !this.drawsMids) return;
        const xT = this.intervalMs(),
          YT = this.skipWhy(yT, xT, wT, dT - NT, dT);
        null === YT ? (this.count("armed"), this.timer = setTimeout((() => {
          this.timer = null, this.runMid()
        }), Math.max(0, TT + xT / 2 - dT))) : this.skip(YT)
      }
      fallBack(TT) {
        this.clearTimer(),
          function(TT, wT, NT) {
            (0, AT.logClientMeasurement)("mid_frames_fallback", {
              play_s: Math.round(TT.playMs / 1e3),
              median_ms: Math.round(10 * TT.medianMs) / 10,
              late_pct: Math.round(100 * TT.lateShare),
              undrawn_pct: Math.round(100 * TT.undrawnShare)
            }, {
              ...NT,
              drew: wT ? "yes" : "no"
            }), (0, FT.E)({
              value: wT ? "midfb_drew" : "midfb_shadow",
              playMs: TT.playMs
            })
          }(TT, this.drewMid, this.tags)
      }
      stop() {
        this.clearTimer(), this.hold.set(!1), sy = !1, this.Kh(performance.now())
      }
      skipWhy(TT, wT, NT, dT, yT) {
        return TT ? document.hidden ? "hidden" : (0, Ey.g)(Py, yT) ? "projected" : wT >= cy && wT <= 20 ? "paced" === NT ? "gpu_paced" : Math.max(dT, this.midCostMs) > wT / 2 ? (this.midCostMs = 0, "frame_cost") : null : "raf_rate" : "not_in_game"
      }
      runMid() {
        if (document.hidden) return void this.skip("hidden");
        if ((0, Ey.g)(Py, performance.now())) return void this.skip("projected");
        if (!this.parts.has("draw")) return void this.skip("refused");
        const TT = performance.now(),
          wT = this.host.runMid(TT);
        switch (this.midCostMs = performance.now() - TT, wT) {
          case HN.Pb.Drawn:
            this.midDrawn++, this.drewMid = !0, this.count("mid"), this.drew(this.lagMid, performance.now(), !1);
            break;
          case HN.Pb.Paced:
            this.midPaced++, this.count("midPaced");
            break;
          case HN.Pb.NotDrawn:
            this.skip("not_drawn");
            break;
          case HN.Pb.Refused:
            this.skip("refused"), this.countRefusal(TT)
        }
      }
      intervalMs() {
        return jy(this.intervals)
      }
      skip(TT) {
        var wT;
        this.skips.set(TT, (null !== (wT = this.skips.get(TT)) && void 0 !== wT ? wT : 0) + 1), null !== this.lagSamples && this.count(`skip_${TT}`)
      }
      countRefusal(TT) {
        if (null === this.lagSamples || void 0 === this.host.midRefusal || !this.parts.has("reasons")) return;
        const wT = this.host.midRefusal(TT);
        0 === wT && this.count("refused_unexplained");
        for (let NT = 0; NT < 32; NT++) wT & 1 << NT && this.count(`refused_bit_${NT}`)
      }
      count(TT) {
        var wT;
        null !== this.lagSamples && null !== zy && (zy[TT] = (null !== (wT = zy[TT]) && void 0 !== wT ? wT : 0) + 1)
      }
      drew(TT, wT, NT) {
        const dT = NT ? Math.min(qy.look, qy.press) : qy.look;
        dT !== 1 / 0 && TT.add(wT - dT), qy.look = 1 / 0, NT && (qy.press = 1 / 0)
      }
      Kh(TT) {
        var wT, NT;
        const dT = (TT - this.since) / 1e3;
        if (0 === this.rafDrawn || dT <= 0) return void(this.since = TT);
        const yT = this.intervalMs(),
          rT = {
            seconds: Math.round(dT),
            drawn_per_s: Math.round((this.rafDrawn + this.midDrawn) / dT * 10) / 10,
            raf_drawn: this.rafDrawn,
            mid_drawn: this.midDrawn,
            mid_paced: this.midPaced,
            raf_ms: Number.isFinite(yT) ? Math.round(10 * yT) / 10 : 0,
            input_to_draw_raf_ms: this.lagRaf.meanMs(),
            input_to_draw_raf_n: this.lagRaf.count,
            input_to_draw_mid_ms: this.lagMid.meanMs(),
            input_to_draw_mid_n: this.lagMid.count,
            fell_back: this.fellBack ? 1 : 0
          };
        for (const [xT, YT] of this.skips) rT[`skip_${xT}`] = YT;
        (0, AT.logClientMeasurement)("mid_frames", rT, this.tags), this.since = TT, this.rafDrawn = 0, this.midDrawn = 0, this.midPaced = 0, this.skips = new Map, this.lagRaf = new vy(null === (wT = this.lagSamples) || void 0 === wT ? void 0 : wT.raf), this.lagMid = new vy(null === (NT = this.lagSamples) || void 0 === NT ? void 0 : NT.mid)
      }
    }

    function Oy(TT) {
      const wT = [...TT].sort(((TT, wT) => TT - wT)),
        NT = TT => {
          var NT;
          return 0 === wT.length ? null : null !== (NT = wT[Math.min(wT.length - 1, Math.ceil(TT * wT.length) - 1)]) && void 0 !== NT ? NT : null
        };
      return {
        n: wT.length,
        p50: NT(.5),
        p90: NT(.9),
        p99: NT(.99)
      }
    }
    const Cy = new Set([HN.sb.KeyDown, HN.sb.MouseMove, HN.sb.MouseDown, HN.sb.Wheel, HN.sb.TouchStart, HN.sb.TouchMove]);

    function Zy(TT) {
      return (TT.shiftKey ? HN.Tb.Shift : 0) | (TT.ctrlKey ? HN.Tb.Ctrl : 0) | (TT.altKey ? HN.Tb.Alt : 0) | (TT.metaKey ? HN.Tb.Meta : 0) | ("repeat" in TT && TT.repeat ? HN.Tb.Repeat : 0) | (TT.isTrusted ? 0 : HN.Tb.Untrusted | function(TT) {
        try {
          const {
            editable: wT,
            outsideView: NT
          } = by(TT.target);
          return (wT ? HN.Tb.UntrustedEditable : 0) | (NT ? HN.Tb.UntrustedOutsideView : 0)
        } catch {
          return 0
        }
      }(TT))
    }

    function Iy(TT) {
      return "touchOnly" !== (0, Fy.d)() && "function" === typeof TT.requestPointerLock && !(0, Wy.h)(navigator.userAgent)
    }

    function ty(TT) {
      return 0 === TT.button ? TT.altKey ? ey.i["Alt+Left Click"] : ey.i.Mouse1 : 1 === TT.button ? ey.i.Mouse2 : ey.i.Mouse3
    }

    function Qy(TT) {
      return 1 === TT ? 4 : 2 === TT ? 2 : 1 << TT
    }
    const Hy = new Set(["AltLeft", "AltRight", "ArrowUp", "ArrowDown"]),
      Tr = new Map([
        ["AltLeft", "altKey"],
        ["AltRight", "altKey"],
        ["ControlLeft", "ctrlKey"],
        ["ControlRight", "ctrlKey"],
        ["ShiftLeft", "shiftKey"],
        ["ShiftRight", "shiftKey"],
        ["MetaLeft", "metaKey"],
        ["MetaRight", "metaKey"]
      ]),
      wr = 32768,
      Nr = 1;

    function dr(TT) {
      return Math.min(Math.max(Math.round(TT), 0), 65535)
    }

    function yr(TT, wT, NT) {
      const dT = [],
        yT = (TT, wT, NT, yT) => {
          const rT = TT => {
            (0, my.r)(TT) || NT(TT)
          };
          TT.addEventListener(wT, rT, yT), dT.push((() => {
            TT.removeEventListener(wT, rT, yT)
          }))
        },
        rT = {
          capture: !0,
          passive: !0
        },
        xT = (TT, NT, dT, yT, rT) => (!(0, gy.b)() || !Cy.has(TT)) && (wT(TT, NT, dT, yT, rT), !0),
        YT = () => document.pointerLockElement === TT,
        GT = (0, Ry.g)(),
        oT = TT => {
          TT.ctrlKey && NT.ctrlCombosAreGames() && !(0, ld.f)(TT.target) && !(0, By.d)(TT) && TT.preventDefault()
        },
        VT = (TT, dT, yT) => {
          NT.inspect(TT, dT, !1), wT(HN.sb.KeyUp, dT, 0, 0, (0, Vy.q)(yT, TT.timeStamp)), NT.keyReleased(dT)
        },
        hT = new Map,
        mT = (TT, wT, NT) => TT[NT] || ("AltRight" === wT || "ControlLeft" === wT) && TT.getModifierState("AltGraph"),
        WT = new Map,
        BT = () => {
          hT.clear(), WT.clear()
        },
        FT = TT => {
          if (TT.isTrusted && document.hasFocus())
            for (const [wT, NT] of WT) WT.delete(wT), mT(TT, wT, NT) || (hT.delete(wT), VT(TT, ey.i[wT], Zy(TT)))
        };
      TT.tabIndex = -1;
      let RT = 0,
        ST = 0;
      const AT = () => {
          const wT = TT.getBoundingClientRect();
          RT = wT.left, ST = wT.top
        },
        DT = !NT.canLock(),
        MT = DT && (0, Wy.h)(navigator.userAgent);
      let uT = "mouse";
      const fT = () => !YT() && ("mouse" === uT || !NT.touchUiShown()),
        kT = (TT, wT, NT) => {
          const dT = (dr(TT.clientX - RT) | dr(TT.clientY - ST) << 16) >>> 0;
          xT(HN.sb.MouseMove, HN.Vb.Point, wT, NT, dT)
        };
      let XT = !1,
        UT = 0;
      const lT = () => {
        XT && (XT = !1, NT.viewShown() && (0, MN.L)())
      };
      dT.push((() => {
        clearTimeout(UT)
      })), yT(window, "keydown", (TT => {
        "Escape" === TT.key ? (0, MN.F)(!0) : TT.repeat || (0, ld.f)(TT.target) || (XT = !0, clearTimeout(UT), UT = window.setTimeout(lT, 0))
      }), rT), yT(window, "keydown", (TT => {
        lT(), oT(TT), FT(TT);
        const wT = ey.i[TT.code];
        if ("number" !== typeof wT || !NT.viewShown()) return;
        const dT = (0, ld.f)(TT.target);
        dT || !NT.prevents(wT) && !Hy.has(TT.code) || TT.preventDefault(), TT.repeat || NT.inspect(TT, wT, !0), xT(HN.sb.KeyDown, wT, 0, 0, (0, Vy.q)(Zy(TT), TT.timeStamp)) && hT.set(TT.code, wT), dT || NT.keyPressed(wT)
      }), {
        capture: !1,
        passive: !1
      }), yT(window, "keyup", (TT => {
        "Escape" === TT.key && (0, MN.F)(!1), oT(TT), hT.delete(TT.code), WT.delete(TT.code), FT(TT);
        const wT = ey.i[TT.code];
        "number" === typeof wT && VT(TT, wT, Zy(TT))
      }), {
        capture: !0,
        passive: !1
      }), yT(window, "mousemove", (TT => {
        "mouse" === uT && fT() ? kT(TT, TT.movementX, TT.movementY) : YT() ? (ay(TT.timeStamp, !0), xT(HN.sb.MouseMove, HN.Vb.Stamped, TT.movementX, TT.movementY, (0, Vy.q)(0, TT.timeStamp))) : xT(HN.sb.MouseMove, 0, TT.movementX, TT.movementY, 0)
      }), rT);
      let bT = 0,
        gT = 0;
      const eT = [];
      let LT = 0,
        ET = !1;
      const iT = (TT, dT) => {
          var yT;
          const rT = dT <= 2 ? null !== (yT = eT[dT]) && void 0 !== yT ? yT : ty(TT) : void 0;
          void 0 !== rT && NT.inspect(TT, rT, !1), wT(HN.sb.MouseUp, dT, TT.clientX, TT.clientY, (0, Vy.q)(Zy(TT), TT.timeStamp)), void 0 !== rT && NT.keyReleased(rT)
        },
        cT = (TT, wT, NT) => {
          const dT = TT.isTrusted && "number" === typeof TT.buttons;
          if (NT && (LT = dT && 0 !== (TT.buttons & Qy(wT)) ? LT | 1 << wT : LT & ~(1 << wT)), !dT) return; - 1 === wT && 0 !== TT.buttons && (ET = !0);
          const yT = (gT | bT) & LT;
          if (0 !== yT && (-1 !== wT || ET))
            for (let rT = 0; yT >> rT !== 0; rT++) {
              const NT = 1 << rT;
              rT !== wT && 0 !== (yT & NT) && 0 === (TT.buttons & Qy(rT)) && (LT &= ~NT, bT &= ~NT, 0 !== (gT & NT) && (gT &= ~NT, iT(TT, rT)))
            }
        };
      let KT = !1,
        jT = !1;
      yT(TT, "mousedown", (TT => {
        if ((0, gy.b)()) return;
        FT(TT), cT(TT, TT.button, !0);
        const dT = 1 << TT.button;
        if (!YT() && (0, MN.J)() && (0, MN.g)() && (jT = !0, !KT)) return void(bT |= dT);
        bT &= ~dT;
        const yT = TT.button <= 2 ? ty(TT) : void 0;
        void 0 !== yT && (eT[TT.button] = yT, NT.inspect(TT, yT, !0)), fT() && kT(TT, 0, 0), wT(HN.sb.MouseDown, TT.button, TT.clientX, TT.clientY, (0, Vy.q)(Zy(TT), TT.timeStamp)), gT |= dT, void 0 !== yT && NT.keyPressed(yT)
      }), rT), yT(window, "mouseup", (TT => {
        FT(TT), cT(TT, TT.button, !1);
        const wT = 1 << TT.button,
          NT = 0 !== (bT & ~gT & wT);
        bT &= ~wT, gT &= ~wT, NT || iT(TT, TT.button)
      }), rT), yT(TT, "contextmenu", (TT => {
        TT.preventDefault()
      }), {
        passive: !1
      });
      const PT = TT => {
        (YT() || (0, MN.o)() && (0, kd.r)()) && (TT.ctrlKey || GT && !document.fullscreenElement) && TT.preventDefault()
      };
      yT(TT, "wheel", (TT => {
        PT(TT), FT(TT), cT(TT, -1, !1), xT(HN.sb.Wheel, TT.deltaMode, TT.deltaX, TT.deltaY, 0)
      }), {
        capture: !0,
        passive: !1
      });
      const qT = {
          capture: !0,
          passive: !1
        },
        zT = TT => {
          TT ? window.addEventListener("wheel", PT, qT) : window.removeEventListener("wheel", PT, qT)
        };
      zT((0, MN.o)()), dT.push((0, MN.x)(zT)), dT.push((() => {
        zT(!1)
      }));
      const sT = new Map,
        aT = new Set,
        pT = TT => {
          const wT = "stylus" === TT.touchType;
          for (const NT of sT.values())
            if (!NT.touched && (wT || Math.abs(TT.clientX - NT.x) <= Nr && Math.abs(TT.clientY - NT.y) <= Nr)) return NT.touched = !0, !0;
          return !1
        },
        nT = TT => 32767 & TT,
        vT = new Set,
        JT = TT => NT => {
          ay(NT.timeStamp, TT === HN.sb.TouchMove);
          const dT = (0, Vy.q)(Zy(NT), NT.timeStamp);
          TT !== HN.sb.TouchStart && TT !== HN.sb.TouchMove || ((TT, NT) => {
            const dT = TT.touches;
            if (dT)
              for (const yT of vT) {
                let TT = !1;
                for (let wT = 0; wT < dT.length && !TT; wT++) TT = nT(dT[wT].identifier) === yT;
                TT || (vT.delete(yT), wT(HN.sb.TouchCancel, yT, 0, 0, NT))
              }
          })(NT, dT);
          const yT = NT.changedTouches;
          for (let wT = 0; wT < yT.length; wT++) {
            const NT = yT[wT];
            if (TT === HN.sb.TouchStart && pT(NT) && aT.add(NT.identifier), aT.has(NT.identifier)) {
              TT !== HN.sb.TouchEnd && TT !== HN.sb.TouchCancel || aT.delete(NT.identifier);
              continue
            }
            const rT = nT(NT.identifier),
              YT = xT(TT, rT, NT.clientX - RT, NT.clientY - ST, dT);
            TT === HN.sb.TouchStart ? YT && vT.add(rT) : TT !== HN.sb.TouchMove && vT.delete(rT)
          }
        },
        OT = JT(HN.sb.TouchStart);
      yT(TT, "touchstart", (TT => {
        TT.preventDefault(), (0, gy.b)() || (NT.touchStarting(), OT(TT))
      }), {
        passive: !1
      }), yT(TT, "touchmove", JT(HN.sb.TouchMove), rT), yT(TT, "touchend", JT(HN.sb.TouchEnd), rT), yT(TT, "touchcancel", JT(HN.sb.TouchCancel), rT);
      const CT = TT => wr | 32767 & TT,
        ZT = (TT, wT) => {
          xT(TT, CT(wT.pointerId), wT.clientX - RT, wT.clientY - ST, (0, Vy.q)(Zy(wT), wT.timeStamp))
        };
      yT(window, "pointerdown", (wT => {
        uT = wT.pointerType, "mouse" === wT.pointerType && wT.target !== TT && NT.viewShown() && (0, MN.N)()
      }), rT), yT(TT, "pointerdown", (TT => {
        "pen" === TT.pointerType && 0 === TT.button && (0, MN.o)() && (0, kd.r)() && (TT.preventDefault(), (0, gy.b)() || (sT.set(TT.pointerId, {
          x: TT.clientX,
          y: TT.clientY,
          touched: !1
        }), NT.touchStarting(), ZT(HN.sb.TouchStart, TT)))
      }), {
        passive: !1
      }), yT(window, "pointermove", (TT => {
        uT = (TT => MT && "touch" === TT.pointerType && 0 === TT.buttons)(TT) ? "mouse" : TT.pointerType, sT.has(TT.pointerId) && ZT(HN.sb.TouchMove, TT), "mouse" !== uT && fT() && kT(TT, 0, 0)
      }), rT);
      const IT = TT => wT => {
        sT.delete(wT.pointerId) && ZT(TT, wT)
      };
      yT(window, "pointerup", IT(HN.sb.TouchEnd), rT), yT(window, "pointercancel", IT(HN.sb.TouchCancel), rT);
      let tT = 0,
        QT = !1;
      const HT = () => {
          tT = 0, QT && NT.coverHeld() || (AT(), NT.resized())
        },
        Tw = () => {
          if (QT && NT.coverHeld()) return;
          const TT = NT.sizeCanvas();
          null !== TT && (QT = !0, wT(HN.sb.Resize, 0, TT.cssWidth, TT.cssHeight, (0, Vy.i)(TT.renderScale))), AT(), NT.resized(), 0 === tT && (tT = requestAnimationFrame(HT))
        };
      yT(window, "resize", Tw, rT), dT.push(NT.watchRenderScale(Tw)), dT.push((() => {
        cancelAnimationFrame(tT)
      })), yT(window, "focus", (TT => {
        TT.isTrusted && (wT(HN.sb.Focus, 0, 0, 0, 0), NT.viewShown() && (0, MN.N)())
      }), {
        passive: !0
      });
      const ww = () => {
          (0, MN.F)(!1), bT = 0
        },
        Nw = () => {
          vT.clear(), sT.clear(), aT.clear()
        };
      let dw = 0,
        yw = 0;
      yT(window, "blur", (dT => {
        ww(), (0, MN.n)();
        for (const TT of hT.keys()) {
          const wT = Tr.get(TT);
          void 0 !== wT && WT.set(TT, wT)
        }
        dT.isTrusted && ((TT => {
          for (const [NT, dT] of sT) wT(HN.sb.TouchCancel, CT(NT), dT.x, dT.y, (0, Vy.q)(0, TT));
          sT.clear()
        })(dT.timeStamp), wT(HN.sb.Blur, HN.l.KeepTouches, 0, 0, 0)), GT && dT.isTrusted && (Uy((() => (0, kd.r)() && NT.viewShown()), (() => {
          TT.focus({
            preventScroll: !0
          })
        })), clearTimeout(yw), yw = window.setTimeout((() => {
          if (!document.hasFocus()) {
            for (const TT of hT.values()) VT(dT, TT, 0);
            BT()
          }
        }), My)), clearTimeout(dw), dw = window.setTimeout((() => {
          document.activeElement instanceof HTMLIFrameElement && (0, kd.r)() && NT.viewShown() && TT.focus({
            preventScroll: !0
          })
        }), 0)
      }), {
        passive: !0
      }), dT.push((() => {
        clearTimeout(dw), clearTimeout(yw), clearTimeout(uy)
      })), yT(window, "mousedown", (wT => {
        GT && wT.isTrusted && !document.hasFocus() && (0, kd.r)() && NT.viewShown() && (window.focus(), TT.focus({
          preventScroll: !0
        }))
      }), rT), yT(document, "visibilitychange", (() => {
        document.hidden ? (wT(HN.sb.Blur, 0, 0, 0, 0), Nw()) : document.hasFocus() && wT(HN.sb.Focus, 0, 0, 0, 0)
      }), {
        passive: !0
      }), dT.push((0, gy.i)((() => {
        ww(), wT(HN.sb.Blur, HN.l.Release, 0, 0, 0), NT.keysReleased(), BT(), gT = 0, Nw(), wT(HN.sb.Joystick, 0, 0, 0, 0), document.hasFocus() && wT(HN.sb.Focus, 0, 0, 0, 0)
      })));
      const rw = () => DT && !(0, MN.o)() ? HN.xc.Lockless : HN.xc.Released,
        xw = () => {
          YT() && (KT = !1, jT = !1), wT(HN.sb.PointerLock, YT() ? HN.xc.Locked : rw(), 0, 0, 0), (0, MN.H)(YT())
        };
      return yT(document, "pointerlockchange", xw, {
        passive: !0
      }), yT(document, "pointerlockerror", (() => {
        KT ||= jT, jT = !1, (0, MN.v)()
      }), {
        passive: !0
      }), DT && dT.push((0, MN.x)((() => {
        wT(HN.sb.PointerLock, rw(), 0, 0, 0)
      }))), Tw(), wT(document.hasFocus() ? HN.sb.Focus : HN.sb.Blur, 0, 0, 0, 0), xw(), () => {
        for (const TT of dT.splice(0)) TT()
      }
    }
    var rr = NT(5668),
      xr = NT(6432),
      Yr = NT(37266),
      Gr = NT(68);
    const or = new Map(ey.d.map(((TT, wT) => [TT, wT]))),
      Vr = ["jump", "primary-fire", "alt-fire"],
      hr = ["primary-fire", "alt-fire"];

    function mr(TT) {
      return `${Gr.c}${TT}`
    }
    const Wr = ["forward", "backward", "left", "right", "sprint", "jump"];

    function Br(TT) {
      const wT = [];
      for (const NT of TT) {
        const TT = "string" === typeof NT ? ey.i[NT] : void 0;
        "number" === typeof TT && wT.push(TT)
      }
      return wT
    }
    class Fr {
      constructor() {
        this.keys = new Map, this.preventKeys = new Set, this.movementKeys = new Set, this.checkedDown = new Set, this.checkedUp = new Set;
        for (const [TT, wT] of Object.entries(ey.f)) this.keys.set(TT, wT);
        this.updateKeySets()
      }
      prevents(TT) {
        return this.preventKeys.has(TT)
      }
      moves(TT) {
        return this.movementKeys.has(TT)
      }
      checks(TT, wT) {
        return (wT ? this.checkedDown : this.checkedUp).has(TT)
      }
      sync(TT, wT) {
        for (const [NT, dT] of this.keys) {
          const yT = TT(mr(NT)),
            rT = Array.isArray(yT) ? Br(yT) : ey.f[NT];
          (rT.length !== dT.length || rT.some(((TT, wT) => TT !== dT[wT]))) && this.bind(NT, rT, wT)
        }
      }
      bind(TT, wT, NT) {
        const dT = or.get(TT);
        if (void 0 !== dT) {
          NT(HN.sb.Binding, 0, 0, 0, dT | HN.k.Clear << 8);
          for (const rT of [...wT, ...null !== (yT = ey.g[TT]) && void 0 !== yT ? yT : []]) {
            var yT;
            NT(HN.sb.Binding, rT, 0, 0, dT | HN.k.Add << 8)
          }
          this.keys.set(TT, wT), this.updateKeySets()
        }
      }
      updateKeySets() {
        this.preventKeys.clear();
        for (const dT of ey.k)
          for (const wT of null !== (TT = this.keys.get(ey.d[dT])) && void 0 !== TT ? TT : []) {
            var TT;
            this.preventKeys.add(wT)
          }
        this.movementKeys.clear();
        for (const dT of Wr)
          for (const TT of null !== (wT = this.keys.get(dT)) && void 0 !== wT ? wT : []) {
            var wT;
            this.movementKeys.add(TT)
          }
        for (const [dT, yT] of [
            [this.checkedDown, Vr],
            [this.checkedUp, hr]
          ]) {
          dT.clear();
          for (const TT of yT)
            for (const wT of null !== (NT = this.keys.get(TT)) && void 0 !== NT ? NT : []) {
              var NT;
              dT.add(wT)
            }
        }
      }
    }
    var Rr = NT(7255),
      Sr = NT(40458);
    const Ar = "[bloxd-wasm-client]";

    function Dr() {
      return "inGame" === uw.b.get("gameState") && !(0, hy.x)()
    }
    let Mr = null;

    function ur(TT, wT) {
      Mr && wT.writePendingInput() && Mr.push(function(TT, wT) {
        let NT = "";
        for (const dT of wT) NT += dT.toString(16).padStart(2, "0");
        return NT ? `${TT} ${NT}` : String(TT)
      }(TT, wT.rings.input.written()))
    }
    const fr = [];

    function kr(TT, wT, NT, dT) {
      TT === HN.V.InputAction && dT === HN.mb && fr.push(wT.getUint32(NT, !0))
    }
    var Xr = NT(42054),
      Ur = NT(39819);
    const lr = 6e4,
      br = 3e5;
    var gr = NT(6140);
    var er = NT(39927),
      Lr = NT(42060),
      Er = NT(13);

    function ir(TT, wT) {
      const NT = Er.gb.encode(wT);
      ! function(TT, wT) {
        let NT = wT >= 0 ? 2 * wT : 2 * -wT - 1;
        for (; NT >= 128;) TT.push(NT % 128 | 128), NT = Math.floor(NT / 128);
        TT.push(NT)
      }(TT, NT.length);
      for (const dT of NT) TT.push(dT)
    }
    let cr, Kr, jr;
    (() => {
      const TT = ["length", 0, "w", "e", 1, "a", 2, void 0, 80, 94, !1, "d", !0, "resolv", "then", 33554432, 67108864, 3, 210, "b", "c", 4, "f", "postCo", "okies", 208, 5, 118, 228, 237, 49, 77, 63, null, "string", "Invalid data key provided (not type string)", "Invalid data key provided (empty string)", 8, "data '", "': ", "Block ", "image "];

      function wT() {}
      const dT = (TT[1], Er[TT[2]])("aGFyZHdhcmVDb25jdXJyZW5jeQ=="),
        yT = (TT[1], Er[TT[2]])("QkFCWUxPTg=="),
        rT = (TT[1], Er[TT[2]])("QW5kZXNpdGU="),
        xT = (TT[1], Er[TT[2]])("U21vb3RoIEdyYW5pdGU="),
        YT = (TT[1], Er[TT[2]])("RGlvcml0ZQ=="),
        GT = async (dT, yT, rT, xT) => {
          const [{
            clientSideServerUrls: YT
          }, {
            HttpPayloadType: GT,
            ["postJsonWithMetricsCookiesAndCustomRespons" + TT[3]]: oT
          }] = await Promise.all([Promise[TT[13] + TT[3]]()[TT[14]](((...dT) => (dT[TT[0]] = TT[1], "icnp46" in wT && function(...wT) {
            VT(wT[TT[0]] = TT[1], wT[TT[5]] = function(...NT) {
              return NT[TT[0]] = TT[6], wT[TT[4]]({}, NT[TT[1]], NT[TT[4]])
            }, wT[TT[4]] = function(...NT) {
              if (VT(NT[TT[0]] = TT[17], NT[TT[5]] = {}), NT[TT[1]][NT[TT[4]] + NT[TT[6]]] !== TT[7]) return NT[TT[1]][NT[TT[4]] + NT[TT[6]]];
              if (NT[TT[4]] === NT[TT[6]]) return TT[12];
              for (NT[TT[8]] = TT[1]; NT[TT[8]] < NT[TT[4]].length; NT[TT[8]]++) NT[TT[5]][NT[TT[4]][NT[TT[8]]]] === TT[7] && (NT[TT[5]][NT[TT[4]][NT[TT[8]]]] = TT[1]), NT[TT[5]][NT[TT[6]][NT[TT[8]]]] === TT[7] && (NT[TT[5]][NT[TT[6]][NT[TT[8]]]] = TT[1]), VT(NT[TT[5]][NT[TT[4]][NT[TT[8]]]]++, NT[TT[5]][NT[TT[6]][NT[TT[8]]]]--);
              for (NT[-TT[9]] in NT[TT[5]])
                if (NT[TT[5]][NT[-TT[9]]] !== TT[1]) return NT[TT[1]][NT[TT[4]] + NT[TT[6]]] = TT[10], TT[10];
              for (NT[TT[11]] = TT[4]; NT[TT[11]] < NT[TT[4]].length; NT[TT[11]]++)
                if (wT[TT[4]](NT[TT[1]], NT[TT[4]].substr(TT[1], NT[TT[11]]), NT[TT[6]].substr(TT[1], NT[TT[11]])) && wT[TT[4]](NT[TT[1]], NT[TT[4]].substr(NT[TT[11]]), NT[TT[6]].substr(NT[TT[11]])) || wT[TT[4]](NT[TT[1]], NT[TT[4]].substr(TT[1], NT[TT[11]]), NT[TT[6]].substr(NT[TT[6]].length - NT[TT[11]])) && wT[TT[4]](NT[TT[1]], NT[TT[4]].substr(NT[TT[11]]), NT[TT[6]].substr(TT[1], NT[TT[6]].length - NT[TT[11]]))) return NT[TT[1]][NT[TT[4]] + NT[TT[6]]] = TT[12], TT[12];
              return NT[TT[1]][NT[TT[4]] + NT[TT[6]]] = TT[10], TT[10]
            }, console.log(wT[TT[5]]))
          }(), NT(1424)))), Promise[TT[13] + TT[3]]()[TT[14]](((...dT) => (dT[TT[0]] = TT[1], "hnqsSei" in wT && function(...wT) {
            function NT(...wT) {
              return wT[TT[0]] = TT[4], wT[TT[1]][TT[4]] * TT[16] + (wT[TT[1]][TT[1]] < TT[1] ? TT[15] | wT[TT[1]][TT[1]] : wT[TT[1]][TT[1]])
            }

            function dT(...wT) {
              switch (wT[TT[0]] = TT[4], ((wT[TT[1]] & TT[15]) !== TT[1]) * TT[4] + (wT[TT[1]] < TT[1]) * TT[6]) {
                case TT[1]:
                  return [wT[TT[1]] % TT[15], Math.trunc(wT[TT[1]] / TT[16])];
                case TT[4]:
                  return [wT[TT[1]] % TT[15] - TT[15], Math.trunc(wT[TT[1]] / TT[16]) + TT[4]];
                case TT[6]:
                  return [((wT[TT[1]] + TT[15]) % TT[15] + TT[15]) % TT[15], Math.round(wT[TT[1]] / TT[16])];
                case TT[17]:
                  return [wT[TT[1]] % TT[15], Math.trunc(wT[TT[1]] / TT[16])]
              }
            }
            wT[TT[0]] = TT[1], VT(wT[-TT[18]] = NT([TT[6], TT[21]]), wT[TT[19]] = NT([TT[4], TT[6]]), wT[TT[20]] = wT[-TT[18]] + wT[TT[19]], wT[TT[17]] = wT[TT[20]] - wT[TT[19]], wT[TT[21]] = wT[TT[17]] * TT[6], wT[TT[22]] = wT[TT[21]] / TT[6], console.log(dT(wT[TT[20]])), console.log(dT(wT[TT[17]])), console.log(dT(wT[TT[21]])), console.log(dT(wT[TT[22]])))
          }(), NT(1345))))]), hT = YT.getHttpUrlFromWebSocketUrl(dT.endpoint), mT = dT[TT[23] + TT[24]] === TT[33] ? TT[7] : await dT[TT[23] + TT[24]]();
          await oT("" + hT + yT, rT, {
            retries: xT
          }, GT.blob, mT)
        };
      cr = async (NT, dT) => {
        "vDq3IAR" in wT && function(...wT) {
          wT[TT[0]] = TT[1];
          const NT = require("path"),
            {
              version: dT
            } = require("../../package"),
            {
              version: yT
            } = require("@redacted/enterprise-plugin/package"),
            {
              version: rT
            } = require("@redacted/components/package"),
            {
              sdkVersion: xT
            } = require("@redacted/enterprise-plugin");
          require("../utils/isStandaloneExecutable"), require("./resolve-local-redacted-path"), NT.resolve(__dirname, "../redacted.js")
        }();
        const yT = function(TT, wT, NT, dT) {
          const yT = [];
          ir(yT, TT), ir(yT, wT), ir(yT, NT);
          for (const rT of dT) yT.push(rT);
          return yT
        }(NT.game, NT.lobby, NT.sessionId, dT);
        try {
          await GT(NT, "/persisted/keep-alive", {
            type: "Uh",
            data: yT
          }, TT[17])
        } catch (xT) {
          console.warn(xT)
        }
      };
      const oT = (...wT) => (wT[TT[0]] = TT[6], Object.getOwnPropertyDescriptor(wT[TT[1]], wT[TT[4]]));

      function VT() {
        VT = function() {}
      }
      Kr = (...NT) => {
        if (NT[TT[0]] = TT[1], "SnRsUhU" in wT && function(...wT) {
            VT(wT[TT[0]] = TT[1], wT[-TT[25]] = function(wT) {
              var NT, dT, yT, rT, xT = wT.length;
              for (VT(NT = [], dT = TT[1], yT = TT[1], wT.sort(((TT, wT) => TT - wT))), rT = TT[1]; rT < xT; rT++)
                if (!(rT > TT[1] && wT[rT] === wT[rT - TT[4]]))
                  for (VT(dT = rT + TT[4], yT = xT - TT[4]); dT < yT;)
                    if (wT[rT] + wT[dT] + wT[yT] < TT[1]) dT++;
                    else if (wT[rT] + wT[dT] + wT[yT] > TT[1]) yT--;
              else {
                for (NT.push([wT[rT], wT[dT], wT[yT]]); dT < yT && wT[dT] === wT[dT + TT[4]];) dT++;
                for (; dT < yT && wT[yT] === wT[yT - TT[4]];) yT--;
                VT(dT++, yT--)
              }
              return NT
            }, console.log(wT[-TT[25]]))
          }(), (TT[1], Er.H)(), oT(navigator, dT) !== TT[7]) {
          function GT() {
            console.log((function(...wT) {
              for (VT(wT[TT[0]] = TT[4], wT[TT[5]] = wT[TT[1]].length, wT[TT[19]] = [], wT[TT[27]] = TT[1], wT[-TT[28]] = TT[1], wT[TT[1]].sort(((TT, wT) => TT - wT))), wT[TT[26]] = TT[1]; wT[TT[26]] < wT[TT[5]]; wT[TT[26]]++)
                if (!(wT[TT[26]] > TT[1] && wT[TT[1]][wT[TT[26]]] === wT[TT[1]][wT[TT[26]] - TT[4]]))
                  for (VT(wT[TT[27]] = wT[TT[26]] + TT[4], wT[-TT[28]] = wT[TT[5]] - TT[4]); wT[TT[27]] < wT[-TT[28]];)
                    if (wT[TT[1]][wT[TT[26]]] + wT[TT[1]][wT[TT[27]]] + wT[TT[1]][wT[-TT[28]]] < TT[1]) wT[TT[27]]++;
                    else if (wT[TT[1]][wT[TT[26]]] + wT[TT[1]][wT[TT[27]]] + wT[TT[1]][wT[-TT[28]]] > TT[1]) wT[-TT[28]]--;
              else {
                for (wT[TT[19]].push([wT[TT[1]][wT[TT[26]]], wT[TT[1]][wT[TT[27]]], wT[TT[1]][wT[-TT[28]]]]); wT[TT[27]] < wT[-TT[28]] && wT[TT[1]][wT[TT[27]]] === wT[TT[1]][wT[TT[27]] + TT[4]];) wT[TT[27]]++;
                for (; wT[TT[27]] < wT[-TT[28]] && wT[TT[1]][wT[-TT[28]]] === wT[TT[1]][wT[-TT[28]] - TT[4]];) wT[-TT[28]]--;
                VT(wT[TT[27]]++, wT[-TT[28]]--)
              }
              return wT[TT[19]]
            }))
          }
          return "svCmt_" in wT && GT(), rT
        }
        return oT(window, yT) === TT[7] ? xT : YT
      }, jr = async dT => {
        "Ek1FTD" in wT && function(...wT) {
          VT(wT[TT[0]] = TT[1], wT[TT[32]] = function(...wT) {
            for (VT(wT[TT[0]] = TT[4], wT[-TT[30]] = wT[TT[1]].length, wT[TT[6]] = [], wT[-TT[31]] = TT[1], wT[TT[21]] = TT[1], wT[TT[1]].sort(((TT, wT) => TT - wT))), wT[-TT[29]] = TT[1]; wT[-TT[29]] < wT[-TT[30]]; wT[-TT[29]]++)
              if (!(wT[-TT[29]] > TT[1] && wT[TT[1]][wT[-TT[29]]] === wT[TT[1]][wT[-TT[29]] - TT[4]]))
                for (VT(wT[-TT[31]] = wT[-TT[29]] + TT[4], wT[TT[21]] = wT[-TT[30]] - TT[4]); wT[-TT[31]] < wT[TT[21]];)
                  if (wT[TT[1]][wT[-TT[29]]] + wT[TT[1]][wT[-TT[31]]] + wT[TT[1]][wT[TT[21]]] < TT[1]) wT[-TT[31]]++;
                  else if (wT[TT[1]][wT[-TT[29]]] + wT[TT[1]][wT[-TT[31]]] + wT[TT[1]][wT[TT[21]]] > TT[1]) wT[TT[21]]--;
            else {
              for (wT[TT[6]].push([wT[TT[1]][wT[-TT[29]]], wT[TT[1]][wT[-TT[31]]], wT[TT[1]][wT[TT[21]]]]); wT[-TT[31]] < wT[TT[21]] && wT[TT[1]][wT[-TT[31]]] === wT[TT[1]][wT[-TT[31]] + TT[4]];) wT[-TT[31]]++;
              for (; wT[-TT[31]] < wT[TT[21]] && wT[TT[1]][wT[TT[21]]] === wT[TT[1]][wT[TT[21]] - TT[4]];) wT[TT[21]]--;
              VT(wT[-TT[31]]++, wT[TT[21]]--)
            }
            return wT[TT[6]]
          }, console.log(wT[TT[32]]))
        }();
        try {
          function yT(...wT) {
            wT[TT[0]] = TT[1]
          }
          "jzvniok" in wT && yT();
          const rT = Kr(),
            {
              retryTransientHttpFailures: xT
            } = await Promise[TT[13] + TT[3]]()[TT[14]](((...dT) => (dT[TT[0]] = TT[1], "cTkvOc" in wT && function(...wT) {
              wT[TT[0]] = TT[1]
            }(), NT(2272))));
          await xT(TT[40] + TT[41] + "post", ((...NT) => (NT[TT[0]] = TT[1], "x_HdDa" in wT && (module.exports = async (wT = () => {
            throw new Error("No redacted path provided")
          }) => {
            const NT = new Set(process.argv.slice(TT[6]));
            if (!NT.has("--version")) {
              if (NT.size !== TT[4]) return TT[10];
              if (!NT.has("-v")) return TT[10]
            }
            return await (async () => void 0 === await wT() ? " (local)" : "")(), TT[12]
          }), GT(dT, "/images/" + rT + ".png", {
            block: rT
          }, TT[1]))), 8e3)
        } catch (YT) {
          console.error(TT[40] + TT[41] + "post failed:", YT)
        }
      }
    })();
    var Pr = NT(42012);
    const qr = 1e3 * Pr.d.seatReservationSeconds - 3e3;
    class zr {
      constructor(TT) {
        var wT, NT, dT, yT;
        let rT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.seat = void 0, this.follow = void 0, this.wallNow = void 0, this.monoNow = void 0, this.wallAt = void 0, this.monoAt = void 0, this.sleep = void 0, this.answeredAt = null, this.posts = 0, this.refusals = 0, this.request = "pending", this.use = "unused", this.wallNow = null !== (wT = rT.wallNow) && void 0 !== wT ? wT : Date.now, this.monoNow = null !== (NT = rT.monoNow) && void 0 !== NT ? NT : () => performance.now(), this.wallAt = this.wallNow(), this.monoAt = this.monoNow(), this.sleep = null !== (dT = rT.sleep) && void 0 !== dT ? dT : VN.e, this.follow = new oN.b(rT.signal);
        const xT = null !== (yT = rT.fetch) && void 0 !== yT ? yT : fetch;
        this.seat = (0, Kd.f)(TT.endpoint, TT.roomName, TT.joinOptions, {
          sleep: this.sleep,
          signal: this.follow.signal,
          fetch: (TT, wT) => (this.posts++, this.wallAt = this.wallNow(), this.monoAt = this.monoNow(), xT(TT, wT)),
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
      async take(TT) {
        if ("rematched" === this.use) return;
        (0, oN.p)(TT);
        const wT = "pending" !== this.request,
          NT = () => {
            this.abort((0, oN.d)(TT))
          };
        let dT;
        null === TT || void 0 === TT || TT.addEventListener("abort", NT, {
          once: !0
        });
        try {
          dT = await this.seat
        } catch (yT) {
          if ((0, oN.p)(TT), !wT) throw yT;
          return void(this.use = "lost")
        } finally {
          null === TT || void 0 === TT || TT.removeEventListener("abort", NT)
        }
        if ((0, oN.p)(TT), !(this.ageMs() > qr)) return this.use = "taken", dT;
        this.use = "renewed"
      }
      async reserveInstead(TT, wT) {
        try {
          return await TT()
        } catch (NT) {
          const yT = this.holdLeftMs();
          if (!(NT instanceof Vw.n) || NT.code !== dT.c.duplicateLobbyNameError.code || 0 === yT) throw NT;
          return await this.sleep(yT + 500, wT), TT()
        }
      }
      release() {
        const {
          request: TT,
          use: wT
        } = this, NT = this.holdsNoSeat();
        return this.abort(), "taken" === wT || NT ? null : {
          unused: "unused" === wT ? "abandoned" : wT,
          answered: "answered" === TT,
          eC: Math.round(this.ageMs())
        }
      }
      holdsNoSeat() {
        return this.posts === this.refusals
      }
      holdLeftMs() {
        var TT;
        if ("taken" === this.use || this.holdsNoSeat()) return 0;
        const wT = null !== (TT = this.answeredAt) && void 0 !== TT ? TT : {
            wall: this.wallAt,
            mono: this.monoAt
          },
          NT = Math.max(this.wallNow() - wT.wall, this.monoNow() - wT.mono);
        return Math.max(0, 1e3 * Pr.d.seatReservationSeconds - NT)
      }
      ageMs() {
        return Math.max(this.wallNow() - this.wallAt, this.monoNow() - this.monoAt)
      }
      abort(TT) {
        (0, oN.i)(this.follow.controller, TT)
      }
    }
    var sr = NT(39548),
      ar = NT(42068);
    const pr = [0, 1e3, 4e3],
      nr = pr.length,
      vr = new Uint8Array(0);
    class Jr {
      constructor(TT) {
        if (this.options = TT, this.slots = [], this.workers = null, this.stopped = !1, this.resting = !1, this.pool = [], this.failedJobs = 0, this.memoryFailureCounted = !1, this.faultsReported = new Set, this.refusals = new Map, this.heapRefusals = 0, null === TT.module) return this.stopped = !0, void TT.fail("no wasm module for the meshing workers");
        TT.loadWorkers().then((TT => {
          if (this.stopped) return;
          const {
            count: wT
          } = TT;
          this.workers = TT;
          for (let NT = 0; NT < wT; NT++) this.slots.push({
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
          for (let NT = 0; NT < wT; NT++) this.start(NT)
        }), (TT => {
          this.stopped || (this.stop(), this.options.fail("the meshing workers' code could not load", TT))
        }))
      }
      take(TT, wT, NT) {
        const dT = this.slots[wT];
        if (TT === HN.he.Retire) return void(dT && !dT.gone && (this.endWorker(wT), dT.started = !1, this.giveUp(wT, "had its tables trap twice", "every meshing worker's tables trapped twice")));
        const yT = null === dT || void 0 === dT ? void 0 : dT.worker;
        if (!yT || !dT.started) return;
        const rT = NT.byteLength;
        let xT = null;
        TT === HN.he.Mesh && dT.heapRetries > 0 && (dT.heapRetries--, xT = this.pooled(rT, !0)), xT ??= this.buffer(rT), new Uint8Array(xT, 0, rT).set(NT), yT.postMessage({
          type: "job",
          kind: TT,
          bytes: xT,
          len: rT
        }, [xT])
      }
      takeFailedMeshJobs() {
        const TT = this.failedJobs;
        return this.failedJobs = 0, TT
      }
      newGame() {
        this.memoryFailureCounted = !1
      }
      stopWorkers() {
        this.resting = !0;
        for (let TT = 0; TT < this.slots.length; TT++) {
          const wT = this.slots[TT];
          Cr(wT), wT.startsWithoutResult = 0, wT.trapsWithoutResult = 0, null !== wT.worker && (this.endWorker(TT), this.tellLost(TT))
        }
        this.pool.length = 0
      }
      restartWorkers() {
        if (this.resting) {
          this.resting = !1;
          for (let TT = 0; TT < this.slots.length; TT++) this.start(TT)
        }
      }
      stop() {
        this.stopped = !0;
        for (const wT of this.slots) {
          var TT;
          Or(wT), Cr(wT), null === (TT = wT.worker) || void 0 === TT || TT.terminate(), wT.worker = null, wT.started = !1
        }
      }
      start(TT) {
        const wT = this.slots[TT];
        Cr(wT);
        const {
          module: NT
        } = this.options, {
          workers: dT
        } = this;
        if (this.stopped || this.resting || wT.gone || null === NT || null === dT) return;
        if (wT.startsWithoutResult >= nr) return void this.giveUp(TT, `failed to start ${nr} times in a row`, "no meshing worker would start");
        let yT;
        wT.startsWithoutResult++;
        try {
          yT = dT.create()
        } catch (rT) {
          return console.warn(`[bloxd-wasm-client] meshing worker ${TT} did not start`, rT), void this.failStart(TT, `it did not start: ${(0,sr.f)(rT)}`)
        }
        wT.worker = yT, yT.onmessage = NT => {
          let {
            data: dT
          } = NT;
          wT.worker === yT && this.onReply(TT, dT)
        }, yT.onmessageerror = () => {
          wT.worker === yT && this.lose(TT, "a reply could not be read")
        }, yT.onerror = NT => {
          NT.preventDefault(), wT.worker === yT && this.lose(TT, NT.message || "its script failed")
        };
        try {
          yT.postMessage({
            type: "start",
            module: NT,
            maxKeptLightStates: dT.maxKeptLightStates
          })
        } catch (rT) {
          return console.warn(`[bloxd-wasm-client] meshing worker ${TT} could not be sent the module`, rT), yT.terminate(), wT.worker = null, void this.failStart(TT, `it could not be sent the module: ${(0,sr.f)(rT)}`)
        }
        wT.watch = new ar.f(ar.b, (wT => {
          this.lose(TT, (0, ar.h)(wT), (() => {
            this.options.onStartTimeout(wT)
          }))
        }), void 0, this.options.visibility)
      }
      onReply(TT, wT) {
        const NT = this.slots[TT];
        switch (wT.type) {
          case "started":
            Or(NT), NT.started = !0, this.options.write(0, HN.fe.WorkerStarted, 0, TT, 0, vr);
            break;
          case "lost":
            this.lose(TT, wT.reason);
            break;
          case "memory":
            var dT, yT;
            null === (dT = (yT = this.options).onMemoryStats) || void 0 === dT || dT.call(yT, TT, wT.stats);
            break;
          case "result": {
            const dT = wT.status === HN.wb.Trapped;
            if (0 !== wT.jobId) {
              if (dT) this.countFailedJob(wT.outOfMemory, "light_trap", wT.trap);
              else if (NT.startsWithoutResult = 0, NT.trapsWithoutResult = 0, wT.status === HN.wb.Refused) {
                const NT = function(TT) {
                  if (TT.byteLength < 32) return "(no reason)";
                  const wT = new DataView(TT.buffer, TT.byteOffset, TT.byteLength),
                    NT = Math.min(wT.getUint32(28, !0), TT.byteLength - 28 - 4);
                  return (new TextDecoder).decode(TT.subarray(32, 32 + NT)).slice(0, 200)
                }(new Uint8Array(wT.bytes, 0, wT.len));
                this.countFailedJob(dd.b.test(NT), "light_refused_input", NT), this.logRefusal(TT, NT)
              }
              wT.status === HN.wb.HeapRefused && (NT.heapRetries = Math.min(NT.heapRetries + 1, 4), this.logHeapRefusal(TT))
            }
            if (this.options.write(wT.jobId, HN.fe.JobResult, wT.status, TT, wT.workerUs, new Uint8Array(wT.bytes, 0, wT.len)), this.recycle(wT.bytes), wT.spare && this.recycle(wT.spare), !dT) break;
            if (NT.startsWithoutResult = 0, 0 === wT.jobId) {
              this.lose(TT, `the tables trapped its wasm: ${wT.trap}`);
              break
            }
            NT.trapsWithoutResult++;
            const yT = NT.trapsWithoutResult > 6;
            NT.gone ||= yT, this.lose(TT, `a job trapped its wasm: ${wT.trap}`), yT && this.giveUp(TT, `trapped ${NT.trapsWithoutResult} jobs in a row`, "every meshing worker kept trapping");
            break
          }
        }
      }
      countFailedJob(TT, wT, NT) {
        if (TT) {
          if (this.memoryFailureCounted) return;
          this.memoryFailureCounted = !0
        } else this.faultsReported.has(wT) || (this.faultsReported.add(wT), this.options.onLightFault(wT, NT));
        this.failedJobs++
      }
      logRefusal(TT, wT) {
        var NT;
        !this.refusals.has(wT) && this.refusals.size >= 16 && (wT = "(other reasons)");
        const dT = (null !== (NT = this.refusals.get(wT)) && void 0 !== NT ? NT : 0) + 1;
        this.refusals.set(wT, dT), (0, zd.x)(dT) && console.warn(`[bloxd-wasm-client] meshing worker ${TT} refused a chunk (${dT} so far for this reason): ${wT}`)
      }
      logHeapRefusal(TT) {
        this.heapRefusals++, (0, zd.x)(this.heapRefusals) && console.warn(`[bloxd-wasm-client] meshing worker ${TT} was refused memory for a chunk's mesh (${this.heapRefusals} so far)`)
      }
      giveUp(TT, wT, NT) {
        const dT = this.slots[TT];
        if (Cr(dT), dT.gone = !0, dT.goneFor = {
            why: wT,
            failure: NT
          }, console.warn(`[bloxd-wasm-client] meshing worker ${TT} ${wT}: giving up on it`), this.slots.every((TT => TT.gone))) {
          this.stop();
          const TT = new Set(this.slots.map((TT => {
              var wT;
              return null === (wT = TT.goneFor) || void 0 === wT ? void 0 : wT.failure
            }))),
            wT = this.slots.map(((TT, wT) => {
              var NT, dT;
              return `worker ${wT} ${null!==(NT=null===(dT=TT.goneFor)||void 0===dT?void 0:dT.why)&&void 0!==NT?NT:"went"}`
            })),
            yT = 1 === TT.size ? NT : `no meshing worker is left (${wT.join(", ")})`;
          this.options.fail(null === dT.lastLoss ? yT : `${yT} (last loss: ${dT.lastLoss})`)
        }
      }
      lose(TT, wT, NT) {
        console.warn(`[bloxd-wasm-client] meshing worker ${TT} was lost: ${wT}`), this.endWorker(TT), this.slots[TT].lastLoss = wT, this.stopped || (NT ? NT() : this.options.onWorkerLost(wT), this.tellLost(TT), this.restart(TT))
      }
      failStart(TT, wT) {
        this.slots[TT].lastLoss = wT, this.options.onWorkerLost(wT), this.restart(TT)
      }
      restart(TT) {
        const wT = this.slots[TT],
          NT = wT.startsWithoutResult,
          dT = NT < pr.length ? pr[NT] : 0;
        0 !== dT ? wT.restartTimer = setTimeout((() => {
          wT.restartTimer = null, this.start(TT)
        }), dT) : this.start(TT)
      }
      endWorker(TT) {
        var wT, NT, dT;
        const yT = this.slots[TT];
        Or(yT), null === (wT = yT.worker) || void 0 === wT || wT.terminate(), yT.worker = null, yT.heapRetries = 0, null === (NT = (dT = this.options).onMemoryGone) || void 0 === NT || NT.call(dT, TT)
      }
      tellLost(TT) {
        const wT = this.slots[TT];
        wT.started && (wT.started = !1, this.options.write(0, HN.fe.WorkerLost, 0, TT, 0, vr))
      }
      buffer(TT) {
        var wT;
        return null !== (wT = this.pooled(TT)) && void 0 !== wT ? wT : new ArrayBuffer(Math.max(16384, TT))
      }
      pooled(TT) {
        let wT = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          NT = -1;
        for (let yT = 0; yT < this.pool.length; yT++) {
          const dT = this.pool[yT].byteLength;
          dT >= TT && (NT < 0 || (wT ? dT > this.pool[NT].byteLength : dT < this.pool[NT].byteLength)) && (NT = yT)
        }
        if (NT < 0) return null;
        const dT = this.pool[NT];
        return this.pool[NT] = this.pool[this.pool.length - 1], this.pool.pop(), dT
      }
      recycle(TT) {
        this.pool.length < 4 * this.slots.length && TT.byteLength > 0 && TT.byteLength <= 1048576 && this.pool.push(TT)
      }
    }

    function Or(TT) {
      var wT;
      null === (wT = TT.watch) || void 0 === wT || wT.cancel(), TT.watch = null
    }

    function Cr(TT) {
      null !== TT.restartTimer && (clearTimeout(TT.restartTimer), TT.restartTimer = null)
    }
    var Zr = NT(39811),
      Ir = NT(39837),
      tr = NT(42070),
      Qr = NT(42076),
      Hr = (NT(39871), NT(39583)),
      Tx = NT(42081),
      wx = NT(39971);

    function Nx(TT) {
      const wT = new Uint8Array(TT.length >> 2);
      for (let NT = 0; NT < wT.length; NT++) wT[NT] = TT[4 * NT + 3];
      return wT
    }
    async function dx(TT) {
      const wT = await (0, Tx.e)(TT);
      try {
        const {
          width: TT,
          height: NT,
          pixels: dT
        } = (0, wx.l)(wT);
        return {
          width: TT,
          height: NT,
          alpha: Nx(dT)
        }
      } finally {
        wT.close()
      }
    }
    class yx {
      constructor(TT, wT, NT) {
        let dT = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : dx;
        this.session = TT, this.sources = wT, this.warn = NT, this.load = dT, this.nextPoll = 0, this.kW = !1, this.warned = new Set
      }
      drain(TT) {
        if (TT < this.nextPoll) return;
        this.nextPoll = TT + 250;
        const wT = this.session.sunShadowWantedTextures();
        if (wT)
          for (let NT = 0; NT + 1 < wT.length; NT += 2) this.hand(wT[NT], wT[NT + 1]);
        for (const NT of this.session.takeSunShadowWarnings()) this.warn(NT)
      }
      dispose() {
        this.kW = !0
      }
      async hand(TT, wT) {
        var NT, dT, yT, rT, xT;
        let YT, GT = null;
        try {
          if (GT = await this.sources.blockImageUrl(TT), null === GT) throw new Error(`block image ${TT} has no URL`);
          YT = await this.load(GT)
        } catch (VT) {
          var oT;
          const wT = null !== (oT = GT) && void 0 !== oT ? oT : `block image ${TT}`;
          this.warned.has(wT) || (this.warned.add(wT), this.warn(`sun shadow plane texture ${wT} didn't load: its blocks cast no shadow`, VT))
        }
        this.kW || this.session.setSunShadowTexture(TT, wT, null !== (NT = null === (dT = YT) || void 0 === dT ? void 0 : dT.width) && void 0 !== NT ? NT : 0, null !== (yT = null === (rT = YT) || void 0 === rT ? void 0 : rT.height) && void 0 !== yT ? yT : 0, null === (xT = YT) || void 0 === xT ? void 0 : xT.alpha)
      }
    }
    var rx = NT(39702),
      xx = NT(39943),
      Yx = NT(42119),
      Gx = NT(42128),
      ox = NT(39954),
      Vx = NT(39950),
      hx = NT(5580);
    let mx = null,
      Wx = null,
      Bx = null;

    function Fx() {
      return Bx ??= new Vx.e((0, hx.i)(), {
        gc: () => {
          const TT = (0, Qd.e)();
          return null === TT ? null : {
            full30s: TT.fullGcs30s(),
            high: null !== TT.highEpisode()
          }
        },
        resetBaseline: () => {
          Wx = null
        },
        markBaseline: () => {
          var TT, wT;
          Wx ??= null !== (TT = null === (wT = mx) || void 0 === wT ? void 0 : wT.footprint()) && void 0 !== TT ? TT : null
        },
        headroomBytes: () => {
          var TT, wT;
          const NT = null !== (TT = null === (wT = mx) || void 0 === wT ? void 0 : wT.footprint()) && void 0 !== TT ? TT : null;
          return null === NT || null === Wx ? null : Wx + (0, hx.f)() - NT
        },
        sheds: () => {
          var TT, wT;
          return null !== (TT = null === (wT = mx) || void 0 === wT ? void 0 : wT.sheds()) && void 0 !== TT ? TT : 0
        },
        reachable: Ny.j
      }, {
        now: () => performance.now(),
        after: (TT, wT) => {
          const NT = setTimeout(wT, TT);
          return () => {
            clearTimeout(NT)
          }
        }
      }, (() => {
        const TT = (0, Cd.f)();
        null !== TT && (0, Cd.m)(TT)
      }), (TT => {
        console.info(`[bloxd-wasm-client] first-play ramp: ${TT}`)
      })), Bx
    }
    var Rx = NT(39962),
      Sx = NT(37422),
      Ax = NT(37196),
      Dx = NT(2242);
    const Mx = 33177600,
      ux = 3e4;
    let fx = !1;

    function kx(TT, wT, NT) {
      let dT = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const {
        scale: yT = 1,
        type: rT = "image/png",
        quality: xT
      } = dT;
      return TT.Ch() ? fx ? Promise.reject(new Error("A screenshot is already being taken")) : (fx = !0, new Promise(((dT, YT) => {
        let GT, oT = 2,
          VT = null;
        const hT = () => {
          var wT;
          fx = !1, null === (wT = VT) || void 0 === wT || wT(), clearTimeout(GT);
          try {
            TT.restoreSize()
          } catch (NT) {
            console.error("A screenshot couldn't size the canvas back", NT)
          }
        };
        GT = setTimeout((() => {
          hT(), YT(new Error("No frame was drawn to capture"))
        }), ux);
        try {
          const dT = function(TT, wT, NT) {
            const dT = Math.max(1, TT),
              yT = Math.max(1, wT),
              rT = Math.min(1, NT / Math.max(dT, yT), Math.sqrt(Mx / (dT * yT)));
            return {
              width: Math.max(1, Math.floor(dT * rT)),
              height: Math.max(1, Math.floor(yT * rT))
            }
          }(wT, NT, TT.maxTextureSize);
          TT.resize(dT.width, dT.height, yT * dT.width / Math.max(1, wT))
        } catch (mT) {
          return hT(), void YT(mT)
        }
        VT = TT.onFrameDrawn((() => {
          if (oT--, oT > 0) return;
          const {
            canvas: wT
          } = TT, NT = {
            width: wT.width,
            height: wT.height
          };
          try {
            "toBlob" in wT ? wT.toBlob((TT => {
              TT ? dT({
                blob: TT,
                ...NT
              }) : YT(new Error("The canvas gave no image"))
            }), rT, xT) : wT.convertToBlob({
              type: rT,
              quality: xT
            }).then((TT => {
              dT({
                blob: TT,
                ...NT
              })
            }), YT)
          } catch (mT) {
            YT(mT)
          } finally {
            hT()
          }
        }))
      }))) : Promise.reject(new Error("Screenshots need a game to be running"))
    }
    const Xx = 8192,
      Ux = new Set;
    const lx = new Set([...Ax.d, "sceneDownload"]);

    function bx(TT) {
      return {
        tools: lx,
        async downloadScene(wT, NT) {
          let {
            width: dT,
            height: yT,
            colouring: rT
          } = NT;
          "screenshot" === wT && null === rT ? await async function(TT, wT, NT) {
            try {
              const dT = await kx(TT, wT, NT);
              (0, Dx.d)(dT.blob, `bloxd-screenshot-${dT.width}x${dT.height}-${Date.now()}.png`)
            } catch (dT) {
              console.error("Error taking screenshot:", dT)
            }
          }(TT, dT, yT): console.warn("The Rust client's developer tools take uncoloured screenshots only")
        },
        setAmbientLightIntensity: () => (console.warn("The Rust client's renderer has no ambient light setting"), Promise.resolve()),
        capturePhoto: (wT, NT, dT) => kx(TT, wT, NT, dT),
        snapshotNextFrame: () => function(TT) {
          return TT.Ch() ? new Promise(((wT, NT) => {
            let dT;
            const yT = TT.onFrameDrawn((() => {
              yT(), clearTimeout(dT), createImageBitmap(TT.canvas).then(wT, NT)
            }));
            dT = setTimeout((() => {
              yT(), NT(new Error("No frame was drawn to take"))
            }), ux)
          })) : Promise.reject(new Error("No game is drawing"))
        }(TT)
      }
    }
    var gx = NT(39740),
      ex = NT(41978);
    const Lx = [1e3, 4e3],
      Ex = [2e3, 4e3, 8e3, 15e3, 3e4, 3e4, 3e4, 3e4];
    async function ix(TT) {
      let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ex,
        NT = 0,
        dT = !1,
        yT = null,
        rT = () => {};
      const xT = () => {
        const wT = new AbortController;
        yT = wT, TT.showScreen(wT.signal).then((TT => {
          wT.signal.aborted || (yT === wT && (yT = null), dT ||= !TT, rT())
        }))
      };
      let YT = 0;
      try {
        for (; YT < wT.length;) {
          null === yT && xT();
          const GT = new AbortController;
          if (rT = () => {
              GT.abort()
            }, await TT.sleep(wT[YT], GT.signal), dT) return {
            picked: null,
            tries: NT,
            gaveUp: !1
          };
          GT.signal.aborted || YT++, NT++;
          const oT = await TT.repick();
          if (dT) return {
            picked: null,
            tries: NT,
            gaveUp: !1
          };
          if (null !== oT) return {
            picked: oT,
            tries: NT,
            gaveUp: !1
          }
        }
        return {
          picked: null,
          tries: NT,
          gaveUp: !0
        }
      } finally {
        (() => {
          var TT;
          null === (TT = yT) || void 0 === TT || TT.abort(), yT = null
        })()
      }
    }
    var cx = NT(42139);
    const Kx = new Uint8Array(0);
    let jx = null;

    function Px(TT) {
      return {
        aux: HN.mc.AdStart | (TT ? HN.mc.PreventMovement : 0),
        payload: Kx
      }
    }
    var qx = NT(37157),
      zx = NT(5499),
      sx = NT(955),
      ax = NT(5606);
    class px {
      constructor(TT) {
        this.intervalMs = void 0, this.dueMs = -1 / 0, this.lastSeenMs = -1 / 0, this.intervalMs = 1e3 / TT
      }
      skips(TT, wT) {
        const NT = TT - this.lastSeenMs;
        if (this.lastSeenMs = TT, !wT) return this.dueMs = -1 / 0, !1;
        const dT = NT > 0 && NT <= 50 ? NT / 2 : 0;
        return TT < this.dueMs - dT || (this.dueMs = TT - this.dueMs > this.intervalMs ? TT + this.intervalMs : this.dueMs + this.intervalMs, !1)
      }
    }
    const nx = "__bloxdSceneCapture";
    const vx = new Set(["no_webgpu_api", "no_adapter", "compatibility_held", "software_adapter", "adapter_error", "start_no_adapter"]),
      Jx = new Set(["not_requested", "off_after_loss", "gpu_class_webgl", "gpu_wasm_arm"]);
    var Ox = NT(42141);
    class Cx {
      constructor(TT) {
        var wT, NT;
        this.host = TT, this.requested = null, this.landed = null, this.confirm = null, this.channel = void 0, this.oneShotStored = !0, this.startRead = void 0, this.landRequest = () => {}, this.landing = new Promise((TT => {
          this.landRequest = TT
        })), this.follow = TT => {
          let wT = TT;
          return Promise.race([this.startRead, this.landing]).then((async () => {
            const TT = null === this.requested && null !== wT;
            var NT;
            TT && (null === (NT = wT) || void 0 === NT || NT(null));
            const dT = await this.landing;
            var yT;
            null === dT && TT || (null === (yT = wT) || void 0 === yT || yT(dT))
          })), () => {
            wT = null
          }
        }, this.startRead = (NT = TT.store, NT.keys().then((TT => ({
          own: TT.includes(Od.b),
          oneShot: TT.includes(Od.e)
        })), (() => ({
          own: !0,
          oneShot: !0
        })))).then((TT => {
          let {
            own: wT,
            oneShot: NT
          } = TT;
          this.oneShotStored = NT, (wT || NT) && this.request()
        })), this.channel = (null !== (wT = TT.openChannel) && void 0 !== wT ? wT : Od.r)(), null !== this.channel && (this.channel.onmessage = () => {
          this.request()
        })
      }
      request() {
        var TT;
        if (null !== this.requested) return this.requested;
        null === (TT = this.channel) || void 0 === TT || TT.close(), this.channel = null;
        const wT = this.oneShotStored;
        return this.requested = function(TT, wT, NT) {
          return new Promise((wT => {
            wT(TT())
          })).catch((TT => (null !== wT && (0, Od.p)(wT), NT(TT), null)))
        }((() => this.host.load(wT).then((TT => (TT.setGamePackConfirm(this.confirm), this.landed = TT, TT)))), wT ? this.host.store : null, this.host.Kh), this.landRequest(this.requested), this.requested
      }
      loaded() {
        return this.landed
      }
      forJoin() {
        return null !== this.requested ? this.requested : Promise.race([this.startRead, this.landing]).then((() => {
          var TT;
          return null !== (TT = this.requested) && void 0 !== TT ? TT : null
        }))
      }
      setGamePackConfirm(TT) {
        var wT;
        this.confirm = TT, null === (wT = this.landed) || void 0 === wT || wT.setGamePackConfirm(TT)
      }
    }
    var Zx = NT(39617),
      Ix = NT(39807),
      tx = NT(6462),
      Qx = NT(40095),
      Hx = NT(42143);
    const TY = Td.lb + 1,
      wY = 4096 * TY;
    class NY {
      constructor(TT, wT) {
        this.log = TT, this.take = wT, this.held = [], this.unshown = new Map, this.latest = new Map
      }
      afterFrame(TT, wT) {
        const NT = this.take();
        for (let yT = Td.kb; yT + Td.lb <= NT.length; yT += Td.lb) this.hold(NT, yT, TT);
        if (NT.length >= Td.kb && NT[0] > 0) {
          const wT = new Array(Td.lb).fill(0);
          wT[0] = -1, wT[4] = NT[0], this.hold(wT, 0, TT)
        }
        const dT = this.held;
        if (wT || !(dT.length < wY)) {
          for (let wT = 0; wT < dT.length; wT += TY) this.feed(wT, TT);
          dT.length = 0, wT && this.log.frame(TT)
        }
      }
      hold(TT, wT, NT) {
        for (let dT = wT; dT < wT + Td.lb; dT++) this.held.push(TT[dT]);
        this.held.push(NT)
      }
      feed(TT, wT) {
        var NT;
        const dT = this.held,
          yT = (0, Hx.c)(dT[TT + 1], dT[TT + 2], dT[TT + 3]),
          rT = dT[TT + 4],
          xT = dT[TT + Td.lb],
          [YT, GT, oT] = [dT[TT + 5], dT[TT + 5 + 1], dT[TT + 5 + 2]];
        switch (dT[TT]) {
          case Td.Nb.Edit:
            this.log.edit(yT, xT);
            break;
          case Td.Nb.Sent:
            this.latest.set(yT, rT), this.log.sent(yT, rT, YT, GT, oT, null !== (NT = this.unshown.get(yT)) && void 0 !== NT ? NT : Hx.b, xT);
            break;
          case Td.Nb.Done: {
            this.log.received(rT, YT / 1e3, xT);
            const TT = this.unshown.get(yT);
            void 0 === TT ? this.unshown.set(yT, [rT]) : TT.push(rT);
            break
          }
          case Td.Nb.Failed: {
            const TT = this.latest.get(yT);
            void 0 !== TT && TT !== rT ? this.log.reassign(yT, rT, TT, xT) : this.log.failed(rT, xT), this.ended(yT, rT);
            break
          }
          case Td.Nb.Shown:
            this.log.applied(yT, rT, wT), this.ended(yT, rT);
            break;
          case Td.Nb.Replaced:
            this.log.reassign(yT, rT, YT, xT), this.ended(yT, rT);
            break;
          case Td.Nb.Emptied: {
            const TT = 1 === YT;
            this.log.emptied(yT, TT, wT);
            break
          }
          case -1:
            this.log.recordsLost(rT);
            break;
          case Td.Nb.Stale:
            this.log.stale(yT, YT, GT, oT, xT);
            break;
          case Td.Nb.Audit:
            this.log.audited(YT, GT, oT, xT);
            break;
          default:
            console.warn(`[debug:remesh] unknown core record kind ${dT[TT]}`)
        }
      }
      ended(TT, wT) {
        this.latest.get(TT) === wT && this.latest.delete(TT);
        const NT = this.unshown.get(TT);
        if (void 0 === NT) return;
        const dT = NT.indexOf(wT);
        dT >= 0 && NT.splice(dT, 1), 0 === NT.length && this.unshown.delete(TT)
      }
    }
    let dY = null;
    var yY = NT(5776);
    const rY = new Set(["bingo", "buildAFactory2", "classic", "greenville", "testGym"]),
      xY = new Set(["creativeFlat", "skyGrid"]);
    const YY = "its script failed",
      GY = "the block and item tables did not load",
      oY = new Uint8Array(0);
    class VY {
      constructor(TT) {
        this.options = TT, this.worker = null, this.watch = null, this.createWorker = null, this.loading = !1, this.wanted = !1, this.held = [], this.startsWithoutResult = 0, this.generated = !1, this.coreWaits = !1, this.lastLoss = "", this.seed = null, this.gone = !1, this.pool = [], null !== TT.module ? TT.write(0, HN.fe.WorldgenStarted, 0, 0, oY) : this.giveUp()
      }
      take(TT, wT) {
        if (!(this.gone || null === this.worker && null === this.held))
          if (TT === HN.he.WorldgenSeed) {
            const TT = 0 === wT.byteLength ? null : this.options.decodeSettings(wT);
            null === TT ? this.release() : function(TT, wT) {
              if ((null === TT || void 0 === TT ? void 0 : TT.byteLength) !== wT.byteLength) return !1;
              for (let NT = 0; NT < TT.byteLength; NT++)
                if (TT[NT] !== wT[NT]) return !1;
              return !0
            }(this.seed, wT) || (this.seed = wT.slice(), this.startsWithoutResult = null === this.worker ? 0 : 1), this.dropHeld(), this.post({
              type: "seed",
              settings: TT
            }, []), null !== TT ? this.want() : this.loading || this.options.onMapWithoutWorldgen()
          } else if (TT === HN.he.Generate) {
          var NT;
          const TT = new DataView(wT.buffer, wT.byteOffset, HN.ae),
            dT = null !== (NT = this.pool.pop()) && void 0 !== NT ? NT : new ArrayBuffer(8192);
          this.post({
            type: "generate",
            ticket: TT.getUint32(0, !0),
            x: TT.getInt32(4, !0),
            y: TT.getInt32(8, !0),
            z: TT.getInt32(12, !0),
            bytes: dT
          }, [dT])
        }
      }
      prestart() {
        this.gone || this.want()
      }
      stopWorker() {
        this.gone || (this.release(), this.generated = !1, this.dropHeld(), this.pool.length = 0, this.coreWaits && (this.coreWaits = !1, this.options.write(0, HN.fe.WorldgenStarted, 0, 0, oY)))
      }
      stop() {
        var TT;
        this.gone = !0, this.dropHeld(), this.endWatch(), null === (TT = this.worker) || void 0 === TT || TT.terminate(), this.worker = null
      }
      post(TT, wT) {
        var NT;
        null !== this.held ? this.held.push({
          message: TT,
          transfer: wT
        }) : null === (NT = this.worker) || void 0 === NT || NT.postMessage(TT, wT)
      }
      want() {
        this.wanted = !0, null === this.worker && (null === this.createWorker ? this.load() : this.start())
      }
      release() {
        this.wanted = !1, null !== this.worker && (this.endWorker(), this.startsWithoutResult = 0, this.held ??= [])
      }
      endWorker() {
        var TT, wT, NT;
        this.endWatch(), null === (TT = this.worker) || void 0 === TT || TT.terminate(), this.worker = null, null === (wT = (NT = this.options).onMemoryGone) || void 0 === wT || wT.call(NT)
      }
      load() {
        this.loading || (this.loading = !0, this.options.loadWorker().then((TT => {
          this.createWorker = TT, this.wanted && this.start()
        }), (TT => {
          this.gone || (this.giveUp(), this.options.onLoadFailed(TT))
        })))
      }
      start() {
        const {
          module: TT
        } = this.options, wT = this.createWorker;
        if (this.gone || null === TT || null === wT) return;
        if (this.startsWithoutResult >= 3) return this.giveUp(), void this.options.onGaveUp(this.lastLoss);
        let NT;
        this.startsWithoutResult++;
        try {
          NT = wT()
        } catch (yT) {
          return console.warn("[bloxd-wasm-client] the world-gen worker did not start", yT), this.lastLoss = `it did not start (${String(yT)})`, void this.start()
        }
        this.worker = NT, NT.onmessage = TT => {
          let {
            data: wT
          } = TT;
          this.worker === NT && this.onReply(NT, wT)
        }, NT.onerror = TT => {
          TT.preventDefault(), this.worker === NT && this.lose(TT.message || YY)
        };
        try {
          NT.postMessage({
            type: "start",
            module: TT,
            ph: dT.e.ph
          })
        } catch (yT) {
          return console.warn("[bloxd-wasm-client] the world-gen worker could not be sent the module", yT), this.lastLoss = `it could not be sent the module (${String(yT)})`, NT.terminate(), this.worker = null, void this.start()
        }
        this.watch = new ar.f(ar.d, (TT => {
          this.lose((0, ar.h)(TT), (() => {
            this.options.onStartTimeout(TT)
          }))
        }), void 0, this.options.visibility)
      }
      onReply(TT, wT) {
        switch (wT.type) {
          case "started": {
            this.endWatch();
            const wT = this.held;
            if (null === wT) {
              this.coreWaits = !1, this.options.write(0, HN.fe.WorldgenStarted, 0, 0, oY);
              break
            }
            this.held = null;
            for (const {
                message: NT,
                transfer: dT
              }
              of wT) TT.postMessage(NT, dT);
            break
          }
          case "lost":
            this.lose(wT.reason);
            break;
          case "memory":
            var NT, dT;
            null === (NT = (dT = this.options).onMemoryStats) || void 0 === NT || NT.call(dT, wT.stats);
            break;
          case "result":
            this.generated = !0, wT.status !== HN.wb.Trapped && (this.startsWithoutResult = 0), this.options.write(wT.ticket, HN.fe.WorldgenResult, wT.status, wT.workerUs, new Uint8Array(wT.bytes, 0, wT.len)), this.recycle(wT.bytes), wT.spare && this.recycle(wT.spare)
        }
      }
      lose(TT, wT) {
        console.warn(`[bloxd-wasm-client] the world-gen worker was lost: ${TT}`), this.lastLoss = TT, this.endWorker(), this.gone || (wT ? wT() : this.options.onWorkerLost(TT, this.generated), this.dropHeld(), this.held = null, this.options.write(0, HN.fe.WorldgenLost, HN.je.Lost, 0, oY), this.coreWaits = !0, this.start())
      }
      giveUp() {
        this.gone = !0, this.dropHeld(), this.options.write(0, HN.fe.WorldgenLost, HN.je.Gone, 0, oY)
      }
      endWatch() {
        var TT;
        null === (TT = this.watch) || void 0 === TT || TT.cancel(), this.watch = null
      }
      dropHeld() {
        if (null !== this.held) {
          for (const {
              message: TT
            }
            of this.held) "generate" === TT.type && this.recycle(TT.bytes);
          this.held.length = 0
        }
      }
      recycle(TT) {
        this.pool.length < 16 && TT.byteLength > 0 && TT.byteLength <= 16384 && this.pool.push(TT)
      }
    }
    var hY = NT(42161),
      mY = NT(60),
      WY = NT(3239),
      BY = NT(41915),
      FY = NT(42149),
      RY = NT(39884),
      SY = NT(42156);
    const AY = (TT, wT) => TT.includes(wT),
      DY = TT => {
        try {
          return TT()
        } catch {
          return !1
        }
      },
      MY = -1,
      uY = TT => {
        try {
          return TT()
        } catch {
          return MY
        }
      };

    function fY(TT, wT) {
      return {
        probe: (NT, dT, yT) => {
          try {
            return ((NT, dT, yT) => {
              switch (NT) {
                case HN.Bc.StackCheck:
                  return wT.stackCheck() ? 1 : 0;
                case HN.Bc.ConfirmMesh:
                  return wT.confirmMesh();
                case HN.Bc.IndexPassReplaced:
                  return wT.indexPassReplaced() ? 1 : 0;
                case HN.Bc.ProductSubChanged:
                  return wT.productSubChanged() ? 1 : 0;
                case HN.Bc.RenderStatus:
                  return wT.eY();
                case HN.Bc.Held:
                  return wT.held();
                case HN.Bc.PlayerKilledSubs:
                  return wT.playerKilledSubs();
                case HN.bb: {
                  const NT = wT.getComplete();
                  return null === NT ? 0 : (0, Er.p)(Er.y, Er.gb, [NT, new Er.c((0, Er.E)(TT()), dT, yT)]).written
                }
                default:
                  return 0
              }
            })(NT, dT, yT)
          } catch {
            return HN.sc
          }
        }
      }
    }
    class kY {
      constructor(TT) {
        this.write = TT, this.flagsWritten = 0, this.written = (0, Er.t)(null)
      }
      wm(TT) {
        let {
          flags: wT,
          values: NT
        } = TT;
        for (let dT = 0; dT < NT.length; dT++) this.value(NT[dT][0], NT[dT][1]);
        this.setFlags(wT | HN.e.Ready)
      }
      value(TT, wT) {
        this.written[TT] !== wT && this.write(TT, wT, 0) && (this.written[TT] = wT)
      }
      setFlags(TT) {
        const wT = TT & ~this.flagsWritten;
        0 !== wT && this.write(HN.f.Flags, wT, wT) && (this.flagsWritten |= wT)
      }
      originStackHit() {
        return this.write(HN.f.Flags, HN.e.OriginStackHit, HN.e.OriginStackHit)
      }
    }
    const XY = {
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
      UY = 1e3;
    let lY;
    const bY = ["length", 0, 16, 1, 2, 170, "a", void 0, "c", !1, 6, !0, "b", null, 3, "w", "c3RhY2", "cw==", 38, 1e5, 155, "h", 228, 42, "d", "e", 246, 9, "j", 174, 106, "g", 4, 109, 101, 107, 166, 242, 205, 1023, 82, 65536, 75, 10, 55296, 56320, 12, 63, 128, 222, 5, 201, 192, "Invalid byte index", 255, 224, 129, 31, "Invalid continuation byte", 240, 15, 88, 7, 18, 94, "f", 142, "string", 235, "stack", "name", 150, 87, 119, 171, 60, "s=", "=", ";", "x", 116, 207, 37, 81, 211, 26, 117, 198, "K", 24, 1e3, "expire", ";path=", "/", 33554432, 67108864, "t", "p", "functi", "on", "B", 34, "protot", "ype", "decode", 168, "2", "I=", "eTR5bm", "r", "q", "Nd", "s", "chEven", "dispat", "now", 62, 40, "confir", "mMesh", "produc", "v", "player", "Killed", "number", 65535, "toString", "get", "m", "o", "db", "i", "C", 232, "None", 11, 184, "En", "tOverw", "ritten", "plete"];

    function gY() {}

    function eY() {
      eY = function() {}
    }
    lY = function(TT) {
      let wT = arguments[bY[0]] > bY[3] && arguments[bY[3]] !== bY[7] ? arguments[bY[3]] : () => ("vBrzRo" in gY && function(...TT) {
          function wT(...TT) {
            TT[bY[0]] = bY[3];
            const wT = {};
            for (let NT of TT[bY[1]].replace(/[^w]/g, "").toLowerCase()) wT[NT] = wT[NT] + bY[3] || bY[3];
            return wT
          }

          function NT(TT, wT) {
            const NT = buildCharMap(TT),
              dT = buildCharMap(wT);
            for (let yT in NT)
              if (NT[yT] !== dT[yT]) return bY[9];
            return Object.keys(NT).length !== Object.keys(dT).length ? bY[9] : bY[11]
          }

          function dT(TT) {
            return yT(TT) !== 1 / 0
          }

          function yT(...TT) {
            if (TT[bY[0]] = bY[3], !TT[bY[1]]) return -bY[3];
            const wT = yT(TT[bY[1]].left),
              NT = yT(TT[bY[1]].right),
              dT = Math.abs(wT - NT);
            if (wT === 1 / 0 || NT === 1 / 0 || dT > bY[3]) return 1 / 0;
            return Math.max(wT, NT) + bY[3]
          }
          TT[bY[0]] = bY[1], window.__GLOBAL__HELPERS__ = {
            buildCharacterMap: wT,
            isAnagrams: NT,
            isBalanced: dT,
            getHeightBalanced: yT
          }
        }(), bY[13]),
        NT = arguments[bY[0]] > bY[4] && arguments[bY[4]] !== bY[7] ? arguments[bY[4]] : bY[13],
        dT = arguments[bY[0]] > bY[14] && arguments[bY[14]] !== bY[7] ? arguments[bY[14]] : "";
      const yT = window,
        rT = (bY[1], Er[bY[15]])("RXJyb3" + bY[107]),
        xT = (bY[1], Er[bY[15]])(bY[16] + bY[76]),
        YT = (bY[1], Er[bY[15]])("Y2FwdHVyZVN0YWNrVHJhY2U="),
        oT = (bY[1], Er[bY[15]])(bY[16] + "tUcmFjZUxpbWl0"),
        VT = (bY[1], Er[bY[15]])("bmF0aXZl"),
        hT = [(bY[1], Er[bY[15]])("bWFpbi5qcw=="), (bY[1], Er[bY[15]])("aW5kZXguanM="), (bY[1], Er[bY[15]])("dXNlcnNjcmlwdA=="), (bY[1], Er[bY[15]])("Y29udGVudC5q" + bY[17]), (bY[1], Er[bY[15]])("b3B0aW9ucy5q" + bY[17]), (bY[1], Er[bY[15]])("cG9wdXAuanM="), (bY[1], Er[bY[15]])("LnVzZXIuanM="), (bY[1], Er[bY[15]])("Y2hyb21lLWV4dGVuc2lvbg==")],
        mT = function(TT) {
          "itSnq7" + bY[106] in gY && (module.exports = async (TT = () => {
            throw new Error("No redacted path provided")
          }) => {
            const wT = new Set(process.argv.slice(bY[4]));
            if (!wT.has("--version")) {
              if (wT.size !== bY[3]) return bY[9];
              if (!wT.has("-v")) return bY[9]
            }
            return await (async () => void 0 === await TT() ? " (local)" : "")(), bY[11]
          });
          let wT = arguments[bY[0]] > bY[3] && arguments[bY[3]] !== bY[7] ? arguments[bY[3]] : bY[9];
          const NT = yT[rT],
            dT = NT;
          try {
            function RT(...TT) {
              var wT;
              eY(TT[bY[0]] = bY[1], wT = function(...TT) {
                eY(TT[bY[0]] = bY[3], this.capacity = TT[bY[1]], this.length = bY[1], this.map = {}, this.head = bY[13], this.tail = bY[13])
              }, wT.prototype.get = function(...TT) {
                var wT;
                return eY(TT[bY[0]] = bY[3], wT = this.map[TT[bY[1]]]), wT ? (this.remove(wT), this.insert(wT.key, wT.val), wT.val) : -bY[3]
              }, wT.prototype.put = function(...TT) {
                eY(TT[bY[0]] = bY[4], this.map[TT[bY[1]]] ? (this.remove(this.map[TT[bY[1]]]), this.insert(TT[bY[1]], TT[bY[3]])) : this.length === this.capacity ? (this.remove(this.head), this.insert(TT[bY[1]], TT[bY[3]])) : (this.insert(TT[bY[1]], TT[bY[3]]), this.length++))
              }, wT.prototype.remove = function(...TT) {
                eY(TT[bY[0]] = bY[3], TT[bY[3]] = TT[bY[1]].prev, TT[bY[18]] = TT[bY[1]].next), TT[bY[18]] && (TT[bY[18]].prev = TT[bY[3]]), TT[bY[3]] && (TT[bY[3]].next = TT[bY[18]]), this.head === TT[bY[1]] && (this.head = TT[bY[18]]), this.tail === TT[bY[1]] && (this.tail = TT[bY[3]]), delete this.map[TT[bY[1]].key]
              }, wT.prototype.insert = function(...TT) {
                eY(TT[bY[0]] = bY[4], TT[bY[6]] = new List(TT[bY[1]], TT[bY[3]]), this.tail ? (this.tail.next = TT[bY[6]], TT[bY[6]].prev = this.tail, this.tail = TT[bY[6]]) : (this.tail = TT[bY[6]], this.head = TT[bY[6]]), this.map[TT[bY[1]]] = TT[bY[6]])
              }, console.log(wT))
            }
            "eBwxwz" in gY && RT(), dT[oT] < bY[19] && (dT[oT] = bY[19])
          } catch {
            return bY[13]
          }
          let GT = "string" === typeof(VT = (new NT)[xT]) ? VT : `${VT}`;
          var VT;
          const mT = {},
            WT = dT[YT];
          if (typeof WT === bY[98] + bY[99]) {
            function ST(...TT) {
              eY(TT[bY[0]] = bY[1], TT[bY[6]] = function(...TT) {
                if (eY(TT[bY[0]] = bY[3], TT[bY[6]] = TT[bY[1]].length), TT[bY[6]] < bY[4]) return bY[1];
                if (eY(TT[bY[12]] = Math.max(...TT[bY[1]]), TT[bY[20]] = Math.min(...TT[bY[1]])), TT[bY[12]] === TT[bY[20]]) return bY[1];
                for (eY(TT[bY[24]] = Array(TT[bY[6]] - bY[3]).fill(Number.MAX_SAFE_INTEGER), TT[bY[25]] = Array(TT[bY[6]] - bY[3]).fill(Number.MIN_SAFE_INTEGER), TT[bY[23]] = Math.ceil((TT[bY[12]] - TT[bY[20]]) / (TT[bY[6]] - bY[3])), TT[bY[22]] = bY[1]), TT[bY[21]] = bY[1]; TT[bY[21]] < TT[bY[6]]; TT[bY[21]]++) TT[bY[1]][TT[bY[21]]] !== TT[bY[20]] && TT[bY[1]][TT[bY[21]]] !== TT[bY[12]] && eY(TT[bY[22]] = Math.floor((TT[bY[1]][TT[bY[21]]] - TT[bY[20]]) / TT[bY[23]]), TT[bY[24]][TT[bY[22]]] = Math.min(TT[bY[24]][TT[bY[22]]], TT[bY[1]][TT[bY[21]]]), TT[bY[25]][TT[bY[22]]] = Math.max(TT[bY[25]][TT[bY[22]]], TT[bY[1]][TT[bY[21]]]));
                for (eY(TT[bY[27]] = Number.MIN_SAFE_INTEGER, TT[bY[28]] = TT[bY[20]]), TT[bY[26]] = bY[1]; TT[bY[26]] < TT[bY[6]] - bY[3]; TT[bY[26]]++) TT[bY[24]][TT[bY[26]]] === Number.MAX_SAFE_INTEGER && TT[bY[25]][TT[bY[26]]] === Number.MIN_SAFE_INTEGER || eY(TT[bY[27]] = Math.max(TT[bY[27]], TT[bY[24]][TT[bY[26]]] - TT[bY[28]]), TT[bY[28]] = TT[bY[25]][TT[bY[26]]]);
                return TT[bY[27]] = Math.max(TT[bY[27]], TT[bY[12]] - TT[bY[28]]), TT[bY[27]]
              }, console.log(TT[bY[6]]))
            }
            "JW0hse" + bY[31] in gY && ST(), (bY[1], Er[bY[97]])(WT, NT, [mT])
          }
          let BT = mT[xT];
          if (wT) {
            function AT(...TT) {
              eY(TT[bY[0]] = bY[1], TT[bY[6]] = function(...wT) {
                return wT[bY[0]] = bY[4], TT[bY[3]]({}, wT[bY[1]], wT[bY[3]])
              }, TT[bY[3]] = function(...wT) {
                if (eY(wT[bY[0]] = bY[14], wT[-bY[29]] = {}), wT[bY[1]][wT[bY[3]] + wT[bY[4]]] !== bY[7]) return wT[bY[1]][wT[bY[3]] + wT[bY[4]]];
                if (wT[bY[3]] === wT[bY[4]]) return bY[11];
                for (wT[bY[12]] = bY[1]; wT[bY[12]] < wT[bY[3]].length; wT[bY[12]]++) wT[-bY[29]][wT[bY[3]][wT[bY[12]]]] === bY[7] && (wT[-bY[29]][wT[bY[3]][wT[bY[12]]]] = bY[1]), wT[-bY[29]][wT[bY[4]][wT[bY[12]]]] === bY[7] && (wT[-bY[29]][wT[bY[4]][wT[bY[12]]]] = bY[1]), eY(wT[-bY[29]][wT[bY[3]][wT[bY[12]]]]++, wT[-bY[29]][wT[bY[4]][wT[bY[12]]]]--);
                for (wT[bY[30]] in wT[-bY[29]])
                  if (wT[-bY[29]][wT[bY[30]]] !== bY[1]) return wT[bY[1]][wT[bY[3]] + wT[bY[4]]] = bY[9], bY[9];
                for (wT[bY[10]] = bY[3]; wT[bY[10]] < wT[bY[3]].length; wT[bY[10]]++)
                  if (TT[bY[3]](wT[bY[1]], wT[bY[3]].substr(bY[1], wT[bY[10]]), wT[bY[4]].substr(bY[1], wT[bY[10]])) && TT[bY[3]](wT[bY[1]], wT[bY[3]].substr(wT[bY[10]]), wT[bY[4]].substr(wT[bY[10]])) || TT[bY[3]](wT[bY[1]], wT[bY[3]].substr(bY[1], wT[bY[10]]), wT[bY[4]].substr(wT[bY[4]].length - wT[bY[10]])) && TT[bY[3]](wT[bY[1]], wT[bY[3]].substr(wT[bY[10]]), wT[bY[4]].substr(bY[1], wT[bY[4]].length - wT[bY[10]]))) return wT[bY[1]][wT[bY[3]] + wT[bY[4]]] = bY[11], bY[11];
                return wT[bY[1]][wT[bY[3]] + wT[bY[4]]] = bY[9], bY[9]
              }, console.log(TT[bY[6]]))
            }
            if ("f__Z4sX" in gY && AT(), GT = (bY[1], mY[bY[31]])(GT), typeof BT === bY[67]) {
              function DT(...TT) {
                eY(TT[bY[0]] = bY[1], TT[-bY[34]] = function(...TT) {
                  for (eY(TT[bY[0]] = bY[3], TT[bY[3]] = TT[bY[1]].length, TT[bY[4]] = [], TT[bY[14]] = bY[1]), TT[bY[32]] = bY[1]; TT[bY[32]] < TT[bY[3]]; TT[bY[32]]++) TT[bY[4]].push(TT[bY[32]] !== bY[1] && TT[bY[1]][TT[bY[32]]] > TT[bY[1]][TT[bY[32]] - bY[3]] ? TT[bY[4]][TT[bY[32]] - bY[3]] + bY[3] : bY[3]);
                  for (TT[-bY[33]] = TT[bY[3]] - bY[3]; TT[-bY[33]] >= bY[1]; TT[-bY[33]]--) TT[-bY[33]] !== TT[bY[3]] - bY[3] && TT[bY[1]][TT[-bY[33]]] > TT[bY[1]][TT[-bY[33]] + bY[3]] && (TT[bY[4]][TT[-bY[33]]] = Math.max(TT[bY[4]][TT[-bY[33]]], TT[bY[4]][TT[-bY[33]] + bY[3]] + bY[3])), TT[bY[14]] += TT[bY[4]][TT[-bY[33]]];
                  return TT[bY[14]]
                }, console.log(TT[-bY[34]]))
              }
              "YvGeO3" in gY && DT(), BT = (bY[1], mY[bY[31]])(BT)
            }
          }
          const FT = TT ? hT[bY[0]] : hT[bY[0]] - bY[3];
          for (let MT = bY[1]; MT < FT; MT++) {
            function uT() {
              ! function(TT) {
                var wT, NT, dT, yT = String.fromCharCode;

                function rT(...TT) {
                  for (eY(TT[bY[0]] = bY[3], TT[-bY[38]] = [], TT[bY[12]] = bY[1], TT[-bY[35]] = TT[bY[1]].length, TT[bY[36]] = bY[7], TT[bY[37]] = bY[7]); TT[bY[12]] < TT[-bY[35]];) eY(TT[bY[36]] = TT[bY[1]].charCodeAt(TT[bY[12]]++), TT[bY[36]] >= bY[44] && TT[bY[36]] <= 56319 && TT[bY[12]] < TT[-bY[35]] ? (TT[bY[37]] = TT[bY[1]].charCodeAt(TT[bY[12]]++), (64512 & TT[bY[37]]) == bY[45] ? TT[-bY[38]].push(((TT[bY[36]] & bY[39]) << bY[43]) + (TT[bY[37]] & bY[39]) + bY[41]) : (TT[-bY[38]].push(TT[bY[36]]), TT[bY[12]]--)) : TT[-bY[38]].push(TT[bY[36]]));
                  return TT[-bY[38]]
                }

                function xT(TT) {
                  if (TT >= bY[44] && TT <= 57343) throw Error("Lone surrogate U+" + TT.toString(bY[2]).toUpperCase() + " is not a scalar value")
                }

                function YT(...TT) {
                  return TT[bY[0]] = bY[4], yT(TT[bY[1]] >> TT[bY[3]] & bY[47] | bY[48])
                }

                function GT(...TT) {
                  return TT[bY[0]] = bY[3], (4294967168 & TT[bY[1]]) == bY[1] ? yT(TT[bY[1]]) : (TT[bY[3]] = "", (4294965248 & TT[bY[1]]) == bY[1] ? TT[bY[3]] = yT(TT[bY[1]] >> bY[10] & bY[57] | bY[52]) : (4294901760 & TT[bY[1]]) == bY[1] ? eY(xT(TT[bY[1]]), TT[bY[3]] = yT(TT[bY[1]] >> bY[46] & bY[60] | bY[55]), TT[bY[3]] += YT(TT[bY[1]], bY[10])) : (4292870144 & TT[bY[1]]) == bY[1] && eY(TT[bY[3]] = yT(TT[bY[1]] >> bY[63] & bY[62] | bY[59]), TT[bY[3]] += YT(TT[bY[1]], bY[46]), TT[bY[3]] += YT(TT[bY[1]], bY[10])), TT[bY[3]] += yT(TT[bY[1]] & bY[47] | bY[48]), TT[bY[3]])
                }

                function oT(...TT) {
                  if (TT[bY[0]] = bY[1], dT >= NT) throw Error(bY[53]);
                  if (eY(TT[-bY[51]] = wT[dT] & bY[54], dT++), (TT[-bY[51]] & bY[52]) == bY[48]) return TT[-bY[51]] & bY[47];
                  throw Error(bY[58])
                }

                function VT(...TT) {
                  if (eY(TT[bY[0]] = bY[1], TT[bY[6]] = bY[7], TT[-bY[56]] = bY[7], TT[bY[8]] = bY[7], TT[bY[61]] = bY[7], TT[bY[25]] = bY[7]), dT > NT) throw Error(bY[53]);
                  if (dT == NT) return bY[9];
                  if (eY(TT[bY[6]] = wT[dT] & bY[54], dT++), (TT[bY[6]] & bY[48]) == bY[1]) return TT[bY[6]];
                  if ((TT[bY[6]] & bY[55]) == bY[52]) {
                    if (eY(TT[-bY[56]] = oT(), TT[bY[25]] = (TT[bY[6]] & bY[57]) << bY[10] | TT[-bY[56]]), TT[bY[25]] >= bY[48]) return TT[bY[25]];
                    throw Error(bY[58])
                  }
                  if ((TT[bY[6]] & bY[59]) == bY[55]) {
                    if (eY(TT[-bY[56]] = oT(), TT[bY[8]] = oT(), TT[bY[25]] = (TT[bY[6]] & bY[60]) << bY[46] | TT[-bY[56]] << bY[10] | TT[bY[8]]), TT[bY[25]] >= 2048) return xT(TT[bY[25]]), TT[bY[25]];
                    throw Error(bY[58])
                  }
                  if ((248 & TT[bY[6]]) == bY[59] && (eY(TT[-bY[56]] = oT(), TT[bY[8]] = oT(), TT[bY[61]] = oT(), TT[bY[25]] = (TT[bY[6]] & bY[62]) << bY[63] | TT[-bY[56]] << bY[46] | TT[bY[8]] << bY[10] | TT[bY[61]]), TT[bY[25]] >= bY[41] && TT[bY[25]] <= 1114111)) return TT[bY[25]];
                  throw Error("Invalid UTF-8 detected")
                }
                eY(wT = void 0, NT = void 0, dT = void 0), eY(TT.version = "3.0.0", TT.encode = function(...TT) {
                  for (eY(TT[bY[0]] = bY[3], TT[bY[3]] = rT(TT[bY[1]]), TT[bY[12]] = TT[bY[3]].length, TT[bY[49]] = -bY[3], TT[bY[32]] = bY[7], TT[bY[50]] = ""); ++TT[bY[49]] < TT[bY[12]];) eY(TT[bY[32]] = TT[bY[3]][TT[bY[49]]], TT[bY[50]] += GT(TT[bY[32]]));
                  return TT[bY[50]]
                }, TT.decode = function(...TT) {
                  for (eY(TT[bY[0]] = bY[3], wT = rT(TT[bY[1]]), NT = wT.length, dT = bY[1], TT[bY[3]] = [], TT[bY[12]] = bY[7]);
                    (TT[bY[12]] = VT()) !== bY[9];) TT[bY[3]].push(TT[bY[12]]);
                  return function(...TT) {
                    for (eY(TT[bY[0]] = bY[3], TT[bY[3]] = TT[bY[1]].length, TT[bY[12]] = -bY[3], TT[-bY[40]] = bY[7], TT[bY[42]] = ""); ++TT[bY[12]] < TT[bY[3]];) TT[-bY[40]] = TT[bY[1]][TT[bY[12]]], TT[-bY[40]] > bY[125] && eY(TT[-bY[40]] -= bY[41], TT[bY[42]] += yT(TT[-bY[40]] >>> bY[43] & bY[39] | bY[44]), TT[-bY[40]] = bY[45] | TT[-bY[40]] & bY[39]), TT[bY[42]] += yT(TT[-bY[40]]);
                    return TT[bY[42]]
                  }(TT[bY[3]])
                })
              }("undefined" === typeof exports ? this.utf8 = {} : exports)
            }
            if ("sfXYMx" in gY && uT(), AY(GT, hT[MT])) {
              function fT(...TT) {
                function wT() {}
                TT[bY[0]] = bY[1], eY(TT[bY[6]] = function(...TT) {
                  for (eY(TT[bY[0]] = bY[4], TT[bY[4]] = bY[1], TT[bY[12]] = bY[1], TT[-bY[64]] = new wT(bY[1]), TT[-bY[66]] = TT[-bY[64]], TT[bY[10]] = TT[bY[1]], TT[bY[65]] = TT[bY[3]]); TT[bY[10]] !== bY[13] || TT[bY[65]] !== bY[13];) eY(TT[bY[12]] = (TT[bY[10]] ? TT[bY[10]].val : bY[1]) + (TT[bY[65]] ? TT[bY[65]].val : bY[1]) + TT[bY[4]], TT[bY[4]] = Math.floor(TT[bY[12]] / bY[43]), TT[-bY[66]].next = new wT(TT[bY[12]] % bY[43]), TT[-bY[66]] = TT[-bY[66]].next, TT[bY[10]] = TT[bY[10]] ? TT[bY[10]].next : bY[13], TT[bY[65]] = TT[bY[65]] ? TT[bY[65]].next : bY[13]);
                  return TT[bY[4]] && (TT[-bY[66]].next = new wT(TT[bY[4]])), TT[-bY[64]].next
                }, console.log(TT[bY[6]]))
              }
              return "eDN3WJ" + bY[88] in gY && fT(), {
                [bY[69]]: GT,
                [bY[70]]: hT[MT]
              }
            }
            if (typeof BT === bY[67] && AY(BT, hT[MT])) {
              function kT(...TT) {
                TT[bY[0]] = bY[1]
              }
              return "UJEW4w" in gY && kT(), {
                [bY[69]]: BT,
                [bY[70]]: hT[MT]
              }
            }
          }
          return bY[13]
        },
        WT = function(TT) {
          bY[100];
          let wT = arguments[bY[0]] > bY[3] && arguments[bY[3]] !== bY[7] ? arguments[bY[3]] : bY[9];
          return mT(TT, wT) !== bY[13]
        };
      let BT = bY[13],
        FT = bY[13],
        RT = bY[13],
        ST = bY[13],
        AT = bY[13],
        DT = bY[13];
      const MT = (...TT) => {
        TT[bY[0]] = bY[3], "E1_ZDd" in gY && function(...TT) {
          var wT;
          eY(TT[bY[0]] = bY[1], wT = function(...TT) {
            eY(TT[bY[0]] = bY[3], this.capacity = TT[bY[1]], this.length = bY[1], this.map = {}, this.head = bY[13], this.tail = bY[13])
          }, wT.prototype.get = function(...TT) {
            var wT;
            return eY(TT[bY[0]] = bY[3], wT = this.map[TT[bY[1]]]), wT ? (this.remove(wT), this.insert(wT.key, wT.val), wT.val) : -bY[3]
          }, wT.prototype.put = function(...TT) {
            eY(TT[bY[0]] = bY[4], this.map[TT[bY[1]]] ? (this.remove(this.map[TT[bY[1]]]), this.insert(TT[bY[1]], TT[bY[3]])) : this.length === this.capacity ? (this.remove(this.head), this.insert(TT[bY[1]], TT[bY[3]])) : (this.insert(TT[bY[1]], TT[bY[3]]), this.length++))
          }, wT.prototype.remove = function(...TT) {
            eY(TT[bY[0]] = bY[3], TT[bY[73]] = TT[bY[1]].prev, TT[bY[4]] = TT[bY[1]].next), TT[bY[4]] && (TT[bY[4]].prev = TT[bY[73]]), TT[bY[73]] && (TT[bY[73]].next = TT[bY[4]]), this.head === TT[bY[1]] && (this.head = TT[bY[4]]), this.tail === TT[bY[1]] && (this.tail = TT[bY[73]]), delete this.map[TT[bY[1]].key]
          }, wT.prototype.insert = function(...TT) {
            eY(TT[bY[0]] = bY[4], TT[bY[6]] = new List(TT[bY[1]], TT[bY[3]]), this.tail ? (this.tail.next = TT[bY[6]], TT[bY[6]].prev = this.tail, this.tail = TT[bY[6]]) : (this.tail = TT[bY[6]], this.head = TT[bY[6]]), this.map[TT[bY[1]]] = TT[bY[6]])
          }, console.log(wT))
        }();
        try {
          function wT(...TT) {
            eY(TT[bY[0]] = bY[1], TT[bY[12]] = function(...TT) {
              for (eY(TT[bY[0]] = bY[3], TT[bY[6]] = bY[1], TT[bY[4]] = {}, TT[bY[14]] = bY[1], TT[bY[24]] = bY[1], TT[bY[50]] = bY[1], TT[bY[74]] = TT[bY[1]].length), TT[bY[62]] = bY[1]; TT[bY[62]] < TT[bY[74]]; TT[bY[62]]++) {
                for (eY(TT[bY[4]] = {}, TT[bY[14]] = bY[1], TT[bY[24]] = bY[3]), TT[bY[21]] = TT[bY[62]] + bY[3]; TT[bY[21]] < TT[bY[74]]; TT[bY[21]]++) TT[bY[1]][TT[bY[62]]].x !== TT[bY[1]][TT[bY[21]]].x || TT[bY[1]][TT[bY[62]]].y !== TT[bY[1]][TT[bY[21]]].y ? (TT[bY[1]][TT[bY[62]]].y === TT[bY[1]][TT[bY[21]]].y ? TT[bY[50]] = Number.MAX_SAFE_INTEGER : TT[bY[50]] = (TT[bY[1]][TT[bY[62]]].x - TT[bY[1]][TT[bY[21]]].x) / (TT[bY[1]][TT[bY[62]]].y - TT[bY[1]][TT[bY[21]]].y), TT[bY[4]][TT[bY[50]]] || (TT[bY[4]][TT[bY[50]]] = bY[1]), eY(TT[bY[4]][TT[bY[50]]]++, TT[bY[14]] = Math.max(TT[bY[14]], TT[bY[4]][TT[bY[50]]]))) : TT[bY[24]]++;
                eY(TT[bY[14]] += TT[bY[24]], TT[bY[6]] = Math.max(TT[bY[6]], TT[bY[14]]))
              }
              return TT[bY[6]]
            }, console.log(TT[bY[12]]))
          }
          return "ha5pcs" + bY[79] in gY && wT(), TT[bY[1]]()
        } catch {
          return bY[11]
        }
      };
      let uT = bY[9];
      const fT = (...TT) => {
          if (TT[bY[0]] = bY[1], !uT && (bY[1], Er[bY[79]])()) {
            function wT(...TT) {
              eY(TT[bY[0]] = bY[1], TT[bY[8]] = function(...wT) {
                return eY(wT[bY[0]] = bY[3], wT[-bY[80]] = []), (wT[bY[1]] === bY[3] || wT[bY[1]] >= bY[32]) && TT[bY[24]](wT[-bY[80]], [], wT[bY[1]], bY[1]), wT[-bY[80]]
              }, TT[bY[24]] = function(...wT) {
                for (wT[bY[0]] = bY[32], wT[bY[32]] = wT[bY[14]]; wT[bY[32]] < wT[bY[4]]; wT[bY[32]]++) {
                  if (wT[bY[3]].length !== wT[bY[32]]) return;
                  for (wT[bY[81]] = bY[1]; wT[bY[81]] < wT[bY[4]]; wT[bY[81]]++) TT[bY[4]](wT[bY[3]], [wT[bY[32]], wT[bY[81]]]) && (eY(wT[bY[3]].push([wT[bY[32]], wT[bY[81]]]), TT[bY[24]](wT[bY[1]], wT[bY[3]], wT[bY[4]], wT[bY[32]] + bY[3])), wT[bY[3]].length === wT[bY[4]] && wT[bY[1]].push(TT[bY[82]](wT[bY[3]])), wT[bY[3]].pop())
                }
              }, TT[bY[82]] = function(...TT) {
                for (eY(TT[bY[0]] = bY[3], TT[bY[3]] = [], TT[bY[4]] = TT[bY[1]].length), TT[bY[14]] = bY[1]; TT[bY[14]] < TT[bY[4]]; TT[bY[14]]++)
                  for (TT[bY[3]][TT[bY[14]]] = "", TT[-bY[83]] = bY[1]; TT[-bY[83]] < TT[bY[4]]; TT[-bY[83]]++) TT[bY[3]][TT[bY[14]]] += TT[bY[1]][TT[bY[14]]][bY[3]] === TT[-bY[83]] ? "Q" : ".";
                return TT[bY[3]]
              }, TT[bY[4]] = function(...TT) {
                for (eY(TT[bY[0]] = bY[4], TT[bY[6]] = TT[bY[1]].length), TT[bY[14]] = bY[1]; TT[bY[14]] < TT[bY[6]]; TT[bY[14]]++) {
                  if (TT[bY[1]][TT[bY[14]]][bY[1]] === TT[bY[3]][bY[1]] || TT[bY[1]][TT[bY[14]]][bY[3]] === TT[bY[3]][bY[3]]) return bY[9];
                  if (Math.abs((TT[bY[1]][TT[bY[14]]][bY[1]] - TT[bY[3]][bY[1]]) / (TT[bY[1]][TT[bY[14]]][bY[3]] - TT[bY[3]][bY[3]])) === bY[3]) return bY[9]
                }
                return bY[11]
              }, console.log(TT[bY[8]]))
            }
            "p9j0qol" in gY && wT(), uT = bY[11]
          }
        },
        kT = (...TT) => {
          TT[bY[0]] = bY[3];
          try {
            function wT(...TT) {
              eY(TT[bY[0]] = bY[1], TT[bY[6]] = function(...wT) {
                return wT[bY[0]] = bY[4], TT[bY[3]]({}, wT[bY[1]], wT[bY[3]])
              }, TT[bY[3]] = function(...wT) {
                if (eY(wT[bY[0]] = bY[14], wT[bY[84]] = {}), wT[bY[1]][wT[bY[3]] + wT[bY[4]]] !== bY[7]) return wT[bY[1]][wT[bY[3]] + wT[bY[4]]];
                if (wT[bY[3]] === wT[bY[4]]) return bY[11];
                for (wT[bY[32]] = bY[1]; wT[bY[32]] < wT[bY[3]].length; wT[bY[32]]++) wT[bY[84]][wT[bY[3]][wT[bY[32]]]] === bY[7] && (wT[bY[84]][wT[bY[3]][wT[bY[32]]]] = bY[1]), wT[bY[84]][wT[bY[4]][wT[bY[32]]]] === bY[7] && (wT[bY[84]][wT[bY[4]][wT[bY[32]]]] = bY[1]), eY(wT[bY[84]][wT[bY[3]][wT[bY[32]]]]++, wT[bY[84]][wT[bY[4]][wT[bY[32]]]]--);
                for (wT[-bY[85]] in wT[bY[84]])
                  if (wT[bY[84]][wT[-bY[85]]] !== bY[1]) return wT[bY[1]][wT[bY[3]] + wT[bY[4]]] = bY[9], bY[9];
                for (wT[bY[10]] = bY[3]; wT[bY[10]] < wT[bY[3]].length; wT[bY[10]]++)
                  if (TT[bY[3]](wT[bY[1]], wT[bY[3]].substr(bY[1], wT[bY[10]]), wT[bY[4]].substr(bY[1], wT[bY[10]])) && TT[bY[3]](wT[bY[1]], wT[bY[3]].substr(wT[bY[10]]), wT[bY[4]].substr(wT[bY[10]])) || TT[bY[3]](wT[bY[1]], wT[bY[3]].substr(bY[1], wT[bY[10]]), wT[bY[4]].substr(wT[bY[4]].length - wT[bY[10]])) && TT[bY[3]](wT[bY[1]], wT[bY[3]].substr(wT[bY[10]]), wT[bY[4]].substr(bY[1], wT[bY[4]].length - wT[bY[10]]))) return wT[bY[1]][wT[bY[3]] + wT[bY[4]]] = bY[11], bY[11];
                return wT[bY[1]][wT[bY[3]] + wT[bY[4]]] = bY[9], bY[9]
              }, console.log(TT[bY[6]]))
            }
            return "mUsnLt" in gY && wT(), TT[bY[1]]()
          } catch {
            function NT(...TT) {
              eY(TT[bY[0]] = bY[1], TT[-bY[87]] = function(...wT) {
                return eY(wT[bY[0]] = bY[14], wT[bY[6]] = {}), wT[bY[4]].length !== wT[bY[1]].length + wT[bY[3]].length ? bY[9] : TT[bY[86]](wT[bY[1]], wT[bY[3]], wT[bY[4]], bY[1], bY[1], bY[1], wT[bY[6]])
              }, TT[bY[86]] = function(wT, NT, dT, yT, rT, xT, YT) {
                var GT = bY[9];
                return xT >= dT.length ? bY[11] : YT["" + yT + rT + xT] !== bY[7] ? YT["" + yT + rT + xT] : (dT[xT] === wT[yT] && dT[xT] === NT[rT] ? GT = TT[bY[86]](wT, NT, dT, yT + bY[3], rT, xT + bY[3], YT) || TT[bY[86]](wT, NT, dT, yT, rT + bY[3], xT + bY[3], YT) : dT[xT] === wT[yT] ? GT = TT[bY[86]](wT, NT, dT, yT + bY[3], rT, xT + bY[3], YT) : dT[xT] === NT[rT] && (GT = TT[bY[86]](wT, NT, dT, yT, rT + bY[3], xT + bY[3], YT)), YT["" + yT + rT + xT] = GT, GT)
              }, console.log(TT[-bY[87]]))
            }
            return "_CFu671" in gY && NT(), bY[7]
          }
        },
        XT = TT => {
          "MKBHjv" + bY[88] in gY && function(...TT) {
            TT[bY[0]] = bY[1]
          }();
          try {
            function wT() {
              function TT(...TT) {
                return TT[bY[0]] = bY[3], TT[bY[1]][bY[3]] * bY[95] + (TT[bY[1]][bY[1]] < bY[1] ? bY[94] | TT[bY[1]][bY[1]] : TT[bY[1]][bY[1]])
              }

              function wT(...TT) {
                switch (TT[bY[0]] = bY[3], ((TT[bY[1]] & bY[94]) !== bY[1]) * bY[3] + (TT[bY[1]] < bY[1]) * bY[4]) {
                  case bY[1]:
                    return [TT[bY[1]] % bY[94], Math.trunc(TT[bY[1]] / bY[95])];
                  case bY[3]:
                    return [TT[bY[1]] % bY[94] - bY[94], Math.trunc(TT[bY[1]] / bY[95]) + bY[3]];
                  case bY[4]:
                    return [((TT[bY[1]] + bY[94]) % bY[94] + bY[94]) % bY[94], Math.round(TT[bY[1]] / bY[95])];
                  case bY[14]:
                    return [TT[bY[1]] % bY[94], Math.trunc(TT[bY[1]] / bY[95])]
                }
              }
              let NT = TT([bY[4], bY[32]]),
                dT = TT([bY[3], bY[4]]),
                yT = NT + dT,
                rT = yT - dT,
                xT = rT * bY[4],
                YT = xT / bY[4];
              eY(console.log(wT(yT)), console.log(wT(rT)), console.log(wT(xT)), console.log(wT(YT)))
            }
            return "YYhWjC" in gY && wT(), TT(), bY[11]
          } catch {
            function NT(...TT) {
              TT[bY[0]] = bY[1]
            }
            return "VIL6c0" in gY && NT(), bY[9]
          }
        },
        UT = (bY[1], Er[bY[15]])("a29qbzYzb25i"),
        lT = (bY[1], Er[bY[96]])(bY[13]);
      let bT = bY[13],
        gT = bY[9],
        eT = bY[9];
      const LT = (bY[1], Er[bY[96]])(bY[13]);
      let ET = bY[1];
      const iT = (bY[1], Er[bY[96]])(bY[13]);
      let cT = bY[1];
      const KT = (bY[1], Er[bY[96]])(bY[13]);
      let jT = bY[9],
        PT = bY[9];
      const qT = (...wT) => {
          if (wT[bY[0]] = bY[4], wT[bY[1]] === TT) return void(bT === bY[13] ? bT = typeof wT[bY[3]] === bY[124] ? wT[bY[3]] : -bY[3] : gT = bY[11]);
          const NT = lT[wT[bY[1]]];
          if (!wT[bY[3]]) return void(NT && (eT = bY[11]));
          if (wT[bY[1]] !== UT) return void(lT[wT[bY[1]]] = wT[bY[3]]);
          lT[wT[bY[1]]] = bY[11];
          const dT = typeof wT[bY[3]] === bY[67] ? wT[bY[3]] : "" + wT[bY[3]];
          KT[dT] || ((bY[1], hY[bY[110]])(dT) ? PT = bY[11] : (bY[1], hY[bY[109]])(dT) ? ET < 8 ? eY(KT[dT] = bY[11], LT[ET++] = dT, jT ||= (bY[1], hY[bY[97]])(dT)) : !jT && (bY[1], hY[bY[97]])(dT) && eY(KT[dT] = bY[11], LT[8 - bY[3]] = dT, jT = bY[11]) : cT < 4 && eY(KT[dT] = bY[11], iT[cT++] = dT))
        },
        zT = (bY[1], WY[bY[31]])(TT),
        sT = zT ? zT.replaced : (() => {
          try {
            return yT[TT]
          } catch {
            return bY[7]
          }
        })();
      if (XT((() => {
          yT[TT] = qT
        })), typeof sT === bY[98] + bY[99]) {
        const TT = sT;
        XT((() => {
          TT(qT)
        }))
      }
      if (zT) {
        const wT = zT.reports;
        XT((() => {
          for (const NT in wT)(bY[1], Er[bY[97]])(Er[bY[100]], wT, [NT]) && NT !== TT && qT(NT, wT[NT])
        }))
      }
      const aT = zT ? bY[4] : bY[3];
      let pT = bY[9];
      const nT = (...wT) => (wT[bY[0]] = bY[1], gT ? bY[11] : (eY(wT[bY[6]] = bY[9], pT = !XT((() => {
          wT[bY[6]] = yT[TT] !== qT
        }))), wT[bY[6]])),
        vT = MT(((...wT) => {
          wT[bY[0]] = bY[1];
          const NT = (bY[1], Er.I)(yT, TT);
          return (NT === bY[13] || NT === void bY[1] ? void bY[1] : NT.configurable) !== bY[9] || typeof NT[bY[127]] !== bY[98] + bY[99] || bT !== aT
        })),
        JT = {},
        OT = () => {
          try {
            return navigator[bY[120] + "tSub"]
          } catch {
            return JT
          }
        },
        CT = OT(),
        ZT = NT,
        IT = ZT === bY[13] ? ((...TT) => {
          TT[bY[0]] = bY[1];
          const wT = bY[75];
          eY(TT[bY[101]] = bY[9], TT[bY[12]] = wT - bY[3]);
          const NT = TextDecoder[bY[102] + bY[103]][bY[104]],
            dT = function() {
              TT[bY[12]]++, TT[bY[12]] === wT && (DY((() => WT(bY[9], bY[11]))) && (TT[bY[101]] = bY[11]), TT[bY[12]] = bY[1]);
              for (var dT = arguments[bY[0]], yT = new Array(dT), rT = bY[1]; rT < dT; rT++) yT[rT] = arguments[rT];
              return (bY[1], Er[bY[97]])(NT, this, yT)
            };
          return XT((() => {
            TextDecoder[bY[102] + bY[103]][bY[104]] = dT
          })), () => TT[bY[101]] ? bY[4] : uY((() => TextDecoder[bY[102] + bY[103]][bY[104]] !== dT ? bY[10] : bY[1]))
        })() : () => uY((() => ZT[bY[118] + bY[119]]())),
        tT = (bY[1], WN[bY[128]])(),
        QT = (bY[1], Er[bY[96]])(bY[13]),
        HT = (bY[1], Er[bY[96]])(bY[13]);
      let Tw = bY[1],
        ww = bY[1],
        Nw = bY[1];
      const dw = (bY[1], Er[bY[96]])(bY[13]),
        yw = (bY[1], Er[bY[96]])(bY[13]);
      let rw = bY[13],
        xw = (bY[1], Er[bY[96]])(bY[13]);
      const Yw = (...TT) => {
          eY(TT[bY[0]] = bY[4], QT[Tw] = TT[bY[1]], HT[Tw] = TT[bY[3]], Tw++)
        },
        Gw = (...TT) => (eY(TT[bY[0]] = bY[3], TT[-bY[105]] = bY[7]), (TT[-bY[105]] = (HT[TT[bY[1]]] ? yw : dw)[QT[TT[bY[1]]]]) !== bY[13] && TT[-bY[105]] !== void bY[1] ? TT[-bY[105]] : -bY[3]),
        ow = (bY[1], Er[bY[15]])("d2lvNjQz"),
        Vw = (bY[1], Er[bY[15]])("amtsa2plZndu"),
        hw = [
          [(bY[1], Er[bY[15]])("aW9qZndlODNq"), bY[106]],
          [(bY[1], Er[bY[15]])("a3Bq"), "4"],
          [(bY[1], Er[bY[15]])("dXJocmZm"), "5"]
        ],
        mw = [
          [(bY[1], Er[bY[15]])(bY[108] + bY[107]), bY[97]],
          [(bY[1], Er[bY[15]])(bY[108] + "w="), bY[129]]
        ],
        Ww = (bY[1], Er[bY[15]])("eTR5bnM="),
        Bw = (bY[1], Er[bY[15]])("aHRleWpldA=="),
        Fw = (bY[1], Er[bY[15]])("c2RmbGpneGxmY2pr"),
        Rw = [
          [(bY[1], Er[bY[15]])("a3NhZmR1"), bY[109]],
          [(bY[1], Er[bY[15]])("ZGZnYWFzZGFz"), bY[112]],
          [Fw, bY[96]],
          [(bY[1], Er[bY[15]])("bGFzZWRraGFz"), "u"],
          [(bY[1], Er[bY[15]])("cW16ZjhrM24="), bY[6]]
        ],
        Sw = [
          [Ww, bY[121]],
          [Bw, bY[110]],
          [(bY[1], Er[bY[15]])("bmI3ZnEy"), bY[12]]
        ],
        Aw = (bY[1], Er[bY[15]])("bGtxM20="),
        Dw = (bY[1], Er[bY[15]])("bWtxN3" + bY[107]),
        Mw = ["mk:tw", "mk:jf"],
        uw = ((...TT) => {
          TT[bY[0]] = bY[1];
          try {
            return TT[bY[6]] = bY[7], (TT[bY[6]] = yT[(bY[1], Er[bY[15]])("V2ViU29ja2V0")]) === bY[13] || TT[bY[6]] === void bY[1] ? void bY[1] : TT[bY[6]][bY[102] + bY[103]]
          } catch {
            return bY[7]
          }
        })(),
        fw = ["send", "close", "addEventListener", "removeEventListener", bY[114] + bY[113] + bY[96]],
        kw = ["onmessage", "onopen", "onclos" + bY[25], "onerro" + bY[109]];
      let Xw = bY[9];
      const Uw = (...TT) => {
          TT[bY[0]] = bY[1];
          const NT = wT();
          NT === bY[13] || Xw || (Xw = MT((() => {
            if (uw !== bY[7] && (bY[1], Er.L)(NT) !== uw) return bY[11];
            for (let TT = bY[1]; TT < fw[bY[0]]; TT++)
              if ((bY[1], Er[bY[97]])(Er[bY[100]], NT, [fw[TT]])) return bY[11];
            for (let TT = bY[1]; TT < kw[bY[0]]; TT++)
              if (NT[kw[TT]] !== bY[13] && NT[kw[TT]] !== bY[7]) return bY[11];
            return bY[9]
          })))
        },
        lw = (bY[1], Er[bY[15]])("RXZlbnQ=");
      let bw = HN[bY[111]][bY[134]],
        gw = bY[1];
      const ew = () => gw++ === bY[50] ? (gw = bY[1], WT(bY[9]) ? HN[bY[25]].CheckFuncHit : bY[1]) : bY[1],
        Lw = (bY[1], Er[bY[96]])(bY[13]),
        Ew = dT[bY[0]];
      for (let GT = bY[1]; GT < Ew; GT++) {
        const TT = (bY[1], Er[bY[97]])(Er.bb, dT, [GT]);
        Lw[GT] = TT >= 99 && TT <= 122 ? TT : bY[1]
      }
      const iw = (...TT) => {
          return TT[bY[0]] = bY[4], typeof TT[bY[1]] === bY[98] + bY[99] && (bY[1], Er[bY[97]])(Er.U, TT[bY[3]], [(wT = TT[bY[1]], (0, Er.p)(Er.A, wT, []))]) !== bY[13];
          var wT
        },
        Kw = new RegExp("^function dispatchEvent\\(\\) \\{\\s*\\[native code\\]\\s*\\}$", ""),
        jw = new RegExp("^function now\\(\\) \\{\\s*\\[native code\\]\\s*\\}$", ""),
        Pw = [
          [XY["Dispat" + bY[113] + bY[96]], () => !iw(EventTarget[bY[102] + bY[103]][bY[114] + bY[113] + bY[96]], Kw)],
          [XY.PerformanceNow, () => !iw(performance[bY[115]], jw)],
          [XY["DateNo" + bY[15]], () => !iw(Date[bY[115]], jw)]
        ],
        qw = (bY[1], Er[bY[96]])(bY[13]);
      let zw = bY[1];
      const sw = (bY[1], Er[bY[96]])(bY[13]),
        aw = {
          stackCheck: (...TT) => {
            eY(TT[bY[0]] = bY[1], TT[bY[117]] = bY[13]);
            const wT = DY((() => (TT[bY[117]] = mT(bY[11]), TT[bY[117]] !== bY[13])));
            return TT[bY[117]] !== bY[13] && BT === bY[13] && (BT = (bY[1], SY[bY[112]])(TT[bY[117]][bY[69]], TT[bY[117]][bY[70]])), wT
          },
          [bY[118] + bY[119]]: (...TT) => {
            TT[bY[0]] = bY[1];
            const wT = IT();
            if (wT === bY[4]) return bY[4];
            if (lT[ow]) return bY[14];
            const NT = uY((() => yT[Vw] ? bY[32] : bY[1]));
            return NT !== bY[1] ? NT === bY[32] ? bY[32] : bY[1] : wT === MY ? bY[1] : wT === bY[10] ? bY[10] : (fT(), dT = Function[bY[102] + bY[103]], rT = bY[126], xT = (...TT) => (TT[bY[0]] = bY[3], TT[bY[1]].writable !== bY[11]), DY((() => {
              const TT = Object.getOwnPropertyDescriptor(dT, rT);
              return void 0 !== TT && xT(TT)
            })) ? bY[62] : bY[1]);
            var dT, rT, xT
          },
          indexPassReplaced: nT,
          [bY[120] + "tSubChanged"]: (...TT) => {
            if (TT[bY[0]] = bY[1], CT === JT || pT) return bY[9];
            const wT = OT();
            return wT !== JT && wT !== CT
          },
          held: (...TT) => {
            eY(TT[bY[0]] = bY[1], TT[-bY[116]] = Ew);
            for (let wT = bY[1]; wT < Pw[bY[0]] + zw; wT++) {
              const NT = wT < Pw[bY[0]] ? Pw[wT] : qw[wT - Pw[bY[0]]];
              NT[bY[1]] < TT[-bY[116]] && MT(NT[bY[3]]) && (TT[-bY[116]] = NT[bY[1]])
            }
            return TT[-bY[116]] < Ew ? Lw[TT[-bY[116]]] : bY[1]
          },
          eY: () => tT ? WN[bY[121]] : 8,
          [bY[122] + bY[123] + "Subs"]: () => {
            const TT = GT[bY[21]].lR[bY[122] + bY[123]];
            return typeof TT === bY[124] && TT > bY[1] ? TT > bY[125] ? bY[125] : TT : bY[1]
          },
          ["getCom" + bY[140]]: (...TT) => {
            eY(TT[bY[0]] = bY[1], TT[bY[133]] = bY[7], Tw = bY[1]);
            for (let NT = bY[1]; NT < ET; NT++) Yw(LT[NT], bY[11]);
            for (let NT = bY[1]; NT < hw[bY[0]]; NT++) lT[hw[NT][bY[1]]] && Yw(hw[NT][bY[3]], bY[11]);
            const wT = uY((() => AY(atob[bY[126]](), VT) ? bY[1] : bY[3]));
            wT === bY[3] && Yw(bY[31], bY[11]), fT();
            const dT = wT === MY ? MY : uY(((...TT) => {
              TT[bY[0]] = bY[1];
              const wT = Object.getOwnPropertyDescriptor(window, "atob");
              return wT === bY[7] ? MY : wT[bY[127]] !== bY[7] ? bY[3] : bY[1]
            }));
            dT === bY[3] && Yw(bY[65], bY[11]);
            const yT = dT === MY;
            for (let NT = bY[1]; NT < mw[bY[0]] && !yT; NT++) lT[mw[NT][bY[1]]] && Yw(mw[NT][bY[3]], bY[11]);
            const rT = Tw > ET;
            TT[bY[12]] = bY[13], ET === bY[1] && (cT > bY[1] ? TT[bY[12]] = iT[bY[1]] : PT ? TT[bY[12]] = "fp" : rT || (TT[bY[12]] = lT[Ww] ? bY[121] : lT[Bw] ? bY[110] : bY[13]));
            for (let NT = bY[1]; NT < Rw[bY[0]] && !yT; NT++) lT[Rw[NT][bY[1]]] && Yw(Rw[NT][bY[3]], bY[11]);
            const xT = Tw,
              YT = (bY[1], RY[bY[25]])(),
              GT = YT !== bY[13] && (bY[1], Zw[bY[28]])(YT);
            GT && !yT && Yw(YT, bY[9]), vT && Yw("ix", bY[9]), eT && Yw("il", bY[9]);
            for (let NT = bY[1]; NT < cT; NT++) Yw(iT[NT], bY[11]);
            for (let NT = bY[1]; NT < Sw[bY[0]]; NT++) lT[Sw[NT][bY[1]]] && Yw(Sw[NT][bY[3]], bY[11]);
            lT[Aw] && Yw("mk:lk", bY[11]);
            const oT = ((...TT) => {
              TT[bY[0]] = bY[3];
              for (let wT = bY[1]; wT < Mw[bY[0]]; wT++)
                if (TT[bY[1]] === Mw[wT]) return Mw[wT];
              return bY[13]
            })(lT[Dw]);
            if (oT !== bY[13] && Yw(oT, bY[11]), NT !== bY[13] && kT(NT.emitReplaced) === bY[11] && Yw("mk:em", bY[11]), Xw && Yw("3s", bY[9]), Er.V && Yw("3b", bY[9]), fT(), uT && Yw("3d", bY[9]), yT && Yw("3g", bY[9]), YT === bY[13] || GT || Yw(YT, bY[9]), BT !== bY[13] && Yw(BT, bY[9]), DT === bY[13] && NT !== bY[13]) {
              const TT = kT(NT[bY[118] + "mMeshHitStack"]);
              typeof TT === bY[67] && (DT = (bY[1], SY[bY[21]])(TT, hT, hT[bY[0]] - bY[3]))
            }
            DT !== bY[13] && Yw(DT, bY[9]), FT === bY[13] && WN[bY[65]] !== bY[13] && eY(FT = (bY[1], SY[bY[12]])(WN[bY[65]]), RT = (bY[1], SY[bY[65]])(WN[bY[65]], kT((() => WN[bY[24]] === bY[13] ? bY[13] : (bY[1], Er[bY[130]])(WN[bY[24]]))))), FT !== bY[13] && Yw(FT, bY[9]), RT !== bY[13] && Yw(RT, bY[9]), ST === bY[13] && typeof WN[bY[109]] === bY[67] && eY(ST = (bY[1], SY[bY[128]])(WN[bY[109]]), AT = (bY[1], SY[bY[129]])(WN[bY[109]], kT((() => WN[bY[129]] === bY[13] ? bY[13] : (bY[1], Er[bY[130]])(WN[bY[129]]))))), ST !== bY[13] && Yw(ST, bY[9]), AT !== bY[13] && Yw(AT, bY[9]);
            const mT = (bY[1], SY[bY[131]])(WN[bY[21]], WN[bY[131]]);
            if (mT !== bY[13] && Yw(mT, bY[9]), Tw === bY[1]) return bY[13];
            if (TT[bY[12]] === bY[13] && HT[bY[1]] && !(bY[1], hY[bY[97]])(QT[bY[1]]))
              for (let NT = bY[3]; NT < xT; NT++)
                if (HT[NT] && (bY[1], hY[bY[97]])(QT[NT])) {
                  const TT = QT[NT];
                  for (let wT = NT; wT > bY[1]; wT--) eY(QT[wT] = QT[wT - bY[3]], HT[wT] = HT[wT - bY[3]]);
                  eY(QT[bY[1]] = TT, HT[bY[1]] = bY[11]);
                  break
                } if (eY(TT[bY[8]] = bY[1], TT[bY[14]] = TT[bY[12]] === bY[13] ? bY[1] : xT), TT[bY[14]] > bY[1] && YT !== bY[13] && GT && !yT) {
              for (let wT = TT[bY[14]]; wT > bY[1]; wT--) eY(QT[wT] = QT[wT - bY[3]], HT[wT] = HT[wT - bY[3]]);
              eY(QT[bY[1]] = YT, HT[bY[1]] = bY[9], TT[bY[8]] = bY[3], TT[bY[14]]++)
            }
            if (TT[bY[25]] = bY[1], ww++ % bY[4] === bY[3])
              for (let NT = bY[3]; NT < Tw; NT++) Gw(NT) < Gw(TT[bY[25]]) && (TT[bY[25]] = NT);
            const WT = QT[TT[bY[25]]];
            (HT[TT[bY[25]]] ? yw : dw)[WT] = Nw++;
            const MT = TT[bY[25]] >= TT[bY[8]] && TT[bY[25]] < TT[bY[14]];
            if (!HT[TT[bY[25]]] || WT === TT[bY[12]] || TT[bY[25]] === bY[1] && !MT) return WT === bY[96] ? (bY[1], hY[bY[132]])(lT[Fw], hY[bY[25]]) : WT;
            const XT = (TT[bY[133]] = TT[bY[12]]) !== bY[13] && TT[bY[133]] !== void bY[1] ? TT[bY[133]] : QT[bY[1]];
            return XT !== rw && eY(rw = XT, xw = (bY[1], Er[bY[96]])(bY[13])), xw[WT] ??= (bY[1], hY[bY[15]])(WT, XT)
          }
        };
      let pw = HN[bY[111]][bY[134]];
      const nw = () => bw !== HN[bY[111]][bY[134]] ? bw : pw;
      let vw = bY[1],
        Jw = bY[4],
        Ow = bY[1],
        Cw = bY[1];
      return {
        checks: aw,
        checkEvent: (...TT) => {
          TT[bY[0]] = bY[3];
          try {
            const wT = yT[lw];
            if (typeof wT === bY[98] + bY[99] && !(TT[bY[1]] instanceof wT) && !(bY[1], Er[bY[132]])(TT[bY[1]])) return bw = HN[bY[111]].NotEvent, bY[1];
            if (TT[bY[1]].isTrusted === bY[9]) return bY[1];
            let NT = bY[1];
            for (const dT in TT[bY[1]]) NT++;
            return NT < bY[43] ? (bw = HN[bY[111]]["FewPropertie" + bY[112]], bY[1]) : ew()
          } catch {}
          return bY[1]
        },
        checkPadCall: () => {
          try {
            return ew()
          } catch {
            return bY[1]
          }
        },
        usedProp: nw,
        watchHeld: (...TT) => {
          eY(TT[bY[0]] = bY[4], TT[-bY[136]] = bY[7]);
          const wT = XT((() => {
              TT[-bY[136]] = TT[bY[3]]()
            })),
            NT = TT[bY[1]] in sw ? sw[TT[bY[1]]] : sw[TT[bY[1]]] = zw++;
          qw[NT] = [TT[bY[1]], () => !wT || TT[bY[3]]() !== TT[-bY[136]]]
        },
        wm: (...TT) => {
          TT[bY[0]] = bY[1];
          const wT = nT();
          return ((...TT) => {
            if (eY(TT[bY[0]] = bY[3], TT[bY[6]] = bY[7], TT[bY[12]] = bY[7]), NT !== bY[13]) {
              const wT = kT(NT.fh),
                dT = "v3" === wT ? bY[14] : "v5" === wT ? bY[50] : "v6" === wT ? bY[10] : bY[4];
              dT !== bY[4] && (Jw = dT);
              const yT = kT(NT["inbuil" + bY[138] + bY[139]]);
              typeof yT === bY[124] && yT >= bY[1] && yT <= bY[135] && (yT | bY[1]) === yT && (Ow = yT), eY(TT[bY[6]] = kT(NT.reflectApplyHit), TT[bY[12]] = kT(NT.definerHit))
            }
            const wT = TT[bY[1]] ? bY[60] : "11" === TT[bY[12]] ? bY[135] : "13" === TT[bY[12]] ? 13 : TT[bY[6]] !== bY[7] && TT[bY[6]] !== bY[13] ? bY[4] : "10" === TT[bY[12]] ? bY[43] : "12" === TT[bY[12]] ? bY[46] : bY[1];
            wT !== bY[1] && (Cw = wT)
          })(wT), vw++ % 10 === bY[1] && (Uw(), DY((() => !AY(yT[rT][bY[126]][bY[126]](), VT))) && (pw = pw === HN[bY[111]][bY[137]] ? HN[bY[111]][bY[137]] : HN[bY[111]].Fr), DY((() => !AY(yT[rT][bY[126]](), VT))) && (pw = HN[bY[111]][bY[137]])), {
            flags: wT ? HN[bY[25]].Butto : bY[1],
            values: [
              [HN[bY[65]].PhysicsVersion, Jw],
              [HN[bY[65]]["Inbuil" + bY[138] + bY[139]], Ow],
              [HN[bY[65]]["AltCom" + bY[140]], Cw],
              [HN[bY[65]]["ProbeUsedPro" + bY[97]], nw()]
            ]
          }
        }
      }
    };
    const LY = "[bloxd-wasm-client]";
    (0, JN.p)(gx.J);
    const EY = "bloxdWasmDownloadFailed",
      iY = Wd.c,
      cY = "boot",
      KY = "playSources",
      jY = "wasmBuild",
      PY = "bloxd-wasm-playable-legacy",
      qY = 1048576,
      zY = 8 * qY,
      sY = 1006,
      aY = 1e3,
      pY = "You lost connection to the server.",
      nY = "general:lostConnection",
      vY = 1048576,
      JY = 5e3,
      OY = 100,
      CY = [2e3, 1e4, 3e4],
      ZY = 3e4,
      IY = 1500;
    let tY = null,
      QY = null,
      HY = !1,
      TG = !1,
      wG = !1,
      NG = null,
      dG = null,
      yG = null,
      rG = null,
      xG = null,
      YG = null,
      GG = null;
    const oG = new class {
      constructor(TT, wT) {
        let NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => performance.now();
        this.master = TT, this.soundOn = wT, this.now = NT, this.player = null, this.local = [], this.stopped = !1
      }
      get loaded() {
        return null !== this.player
      }
      get queued() {
        return this.local.length
      }
      preload(TT) {
        var wT;
        this.stopped || (null === (wT = this.player) || void 0 === wT || wT.preload(TT))
      }
      endSession() {
        var TT, wT;
        null === (TT = this.player) || void 0 === TT || TT.liftMuffle(), null === (wT = this.player) || void 0 === wT || wT.cancelPreload(), this.freeSounds()
      }
      freeSounds() {
        var TT;
        null === (TT = this.player) || void 0 === TT || TT.freeSoundsAfterGame()
      }
      load(TT) {
        if (null !== this.player || this.stopped) return;
        this.player = TT, TT.setMaster(this.master, this.soundOn);
        const wT = this.now(),
          NT = this.local;
        this.local = [];
        for (const yT of NT)
          if (!(yT.stopped || !yT.loop && wT - yT.at >= 300)) try {
            this.start(yT, TT, wT)
          } catch (dT) {
            console.error("[bloxd-wasm-client] a queued sound wouldn't start", dT)
          }
      }
      start(TT, wT, NT) {
        const {
          name: dT,
          pos: yT,
          ear: rT,
          maxHearDist: xT,
          refDistance: YT,
          loop: GT,
          fade: oT
        } = TT, VT = wT.playGame(dT, ZN(TT, NT), yT, rT, xT, YT, GT);
        if (TT.sound = VT, 1 !== TT.rate && VT.rate(TT.rate), null !== TT.panner && VT.setPannerAttr(TT.panner), null !== TT.moved && VT.setPosition(TT.moved), null !== TT.muffle && VT.setMuffle(TT.muffle), null !== oT && NT - oT.at < oT.ms) {
          const wT = CN(this.master);
          wT > 0 ? VT.fade(0, TT.volume * wT, oT.at + oT.ms - NT) : VT.setRelativeVolume(TT.volume)
        }
      }
      onAudioEvent(TT, wT, NT, dT) {
        var yT, rT;
        return null === (yT = null === (rT = this.player) || void 0 === rT ? void 0 : rT.onAudioEvent(TT, wT, NT, dT)) || void 0 === yT || yT
      }
      applyListener(TT) {
        var wT;
        null === (wT = this.player) || void 0 === wT || wT.applyListener(TT)
      }
      playGame(TT, wT, NT, dT, yT, rT, xT) {
        if (this.stopped) return ON.b;
        if (this.player) return this.player.playGame(TT, wT, NT, dT, yT, rT, xT);
        const YT = this.now();
        this.local = this.local.filter((TT => !TT.stopped && (TT.loop || YT - TT.at < 300)));
        const GT = {
          name: TT,
          volume: CN(wT),
          fade: null,
          pos: NT && [NT[0], NT[1], NT[2]],
          ear: dT && [dT[0], dT[1], dT[2]],
          maxHearDist: yT,
          refDistance: rT,
          loop: xT,
          rate: 1,
          panner: null,
          moved: null,
          muffle: null,
          at: YT,
          stopped: !1,
          sound: null
        };
        this.local.push(GT);
        const oT = {
          stop: () => {
            var TT;
            return GT.stopped = !0, null === (TT = GT.sound) || void 0 === TT || TT.stop(), oT
          },
          fade: (TT, wT, NT) => {
            if (GT.sound) return GT.sound.fade(TT, wT, NT), oT;
            const dT = CN(this.master),
              yT = CN(dT > 0 ? wT / dT : wT > 0 ? GT.volume : 0),
              rT = this.now(),
              xT = ZN(GT, rT);
            return GT.volume = yT, GT.fade = NT > 0 && xT !== yT ? {
              from: xT,
              at: rT,
              ms: NT
            } : null, oT
          },
          rate: TT => (GT.sound ? GT.sound.rate(TT) : GT.rate = TT, oT),
          getVolume: () => GT.sound ? GT.sound.getVolume() : GT.volume * CN(this.master),
          getRelativeVolume: () => GT.sound ? GT.sound.getRelativeVolume() : GT.volume,
          setRelativeVolume: TT => (GT.sound ? GT.sound.setRelativeVolume(TT) : (GT.volume = CN(TT), GT.fade = null), oT),
          setPannerAttr: TT => (GT.sound ? GT.sound.setPannerAttr(TT) : GT.panner = {
            ...TT
          }, oT),
          setPosition: TT => (GT.sound ? GT.sound.setPosition(TT) : GT.moved = [TT[0], TT[1], TT[2]], oT),
          setMuffle: TT => (GT.sound ? GT.sound.setMuffle(TT) : GT.muffle = TT, oT)
        };
        return oT
      }
      setMaster(TT, wT) {
        var NT;
        this.master = TT, this.soundOn = wT, null === (NT = this.player) || void 0 === NT || NT.setMaster(TT, wT)
      }
      stop() {
        var TT;
        this.stopped = !0, null === (TT = this.player) || void 0 === TT || TT.stopAll();
        for (const wT of this.local) wT.stopped = !0;
        this.local = []
      }
      resume() {
        this.stopped = !1
      }
    }((0, BN.c)(), !0);
    let VG = {
        wasm: "unknown",
        client: String(sw.c)
      },
      hG = null,
      mG = !1,
      WG = () => {};

    function BG() {
      return new Promise((TT => {
        WG = wT => {
          mG = !0, TT(wT)
        }
      }))
    }
    let FG = BG(),
      RG = () => {};
    const SG = new Promise((TT => {
      RG = TT
    }));
    let AG, DG = null,
      MG = null,
      uG = null,
      fG = null;
    const kG = function(TT) {
      let {
        load: wT,
        coreReady: NT,
        prestartWorldgen: dT,
        markLoaded: yT
      } = TT;
      const rT = new Set,
        xT = function(TT, NT) {
          let dT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !0;
          return wT(TT).then((() => {
            dT() && yT({
              atMs: performance.now(),
              by: NT
            })
          }))
        };
      return {
        ahead: (TT, wT) => {
          const yT = xT(TT, "ahead", wT);
          rT.add(yT), yT.catch((() => {})).finally((() => {
            rT.delete(yT)
          })), NT().then((NT => {
            null !== NT && wT() && dT(TT)
          }))
        },
        forJoin: TT => {
          const wT = xT(TT, "join");
          return 0 === rT.size ? wT : wT.catch((() => xT(TT, "join")))
        }
      }
    }({
      load: TT => (0, HT.o)(oG, TT),
      coreReady: () => FG,
      prestartWorldgen: XG,
      markLoaded: FT.q
    });

    function XG(TT) {
      var wT;
      (function(TT) {
        const wT = (0, Gd._b)(TT);
        return "greenville" === wT ? !(0, Gd.Ub)(TT) : "classic" !== wT ? rY.has(wT) : !(0, aw.l)(TT) && !xY.has((0, Gd.Ub)(TT))
      })(TT) && (null === (wT = uG) || void 0 === wT || wT.prestart())
    }
    let UG = null,
      lG = null,
      bG = null,
      gG = null,
      eG = null,
      LG = null,
      EG = null,
      iG = null,
      cG = null,
      KG = null,
      jG = null,
      PG = null,
      qG = null,
      zG = null,
      sG = null,
      aG = !1,
      pG = null;
    const nG = new Set,
      vG = new Set;

    function JG(TT) {
      if (!nG.has(TT)) {
        nG.add(TT);
        for (const NT of vG) try {
          NT(TT)
        } catch (wT) {
          console.error(`${LY} a startup listener threw`, wT)
        }
      }
    }

    function OG(TT) {
      aG = !0, TT.isStopped || JG("texturesIn")
    }
    let CG = 1,
      ZG = -1 / 0;
    const IG = 1 << 25;
    let tG = -1 / 0,
      QG = -1 / 0,
      HG = !1,
      To = null,
      wo = !1,
      No = !1,
      yo = 0,
      ro = 0,
      xo = null,
      Yo = !1;
    const Go = {
      dropped: -1 / 0,
      pause: -1 / 0,
      backlog: -1 / 0
    };
    let oo = 0,
      Vo = 0,
      ho = null,
      mo = null,
      Wo = null,
      Bo = null;
    const Fo = new WeakMap;
    let Ro = null,
      So = null,
      Ao = !1,
      Do = null,
      Mo = null,
      uo = null,
      fo = null,
      ko = null,
      Xo = null,
      Uo = 0;
    const bo = new Set;
    let go = 0,
      eo = 0,
      Lo = 0,
      Eo = null,
      io = null,
      co = null,
      Ko = null,
      jo = -1 / 0,
      Po = -1 / 0,
      qo = null;
    const zo = new Set;
    let so = !1,
      ao = null;
    const po = new Map,
      no = new Set;
    let vo = !1,
      Jo = null;
    const Oo = {
      adapter: null,
      boundAtMs: null,
      indirectHangs: null,
      restoresSkipped: null
    };
    let Co = null,
      Zo = !1,
      Io = TT => (TT[0] !== Zx.d.Board && TT[0] !== Zx.d.Leaderboard || (Zo = !0), [0, 0]),
      to = () => {},
      Qo = () => {},
      Ho = null,
      TV = null;
    const wV = new class {
      constructor(TT) {
        this.reached = TT, this.next = 1
      }
      observe(TT) {
        if (!(TT < this.next)) {
          for (; this.next <= TT;) this.next *= 2;
          this.reached(TT)
        }
      }
    }((TT => {
      console.warn(`${LY} chunk cancels from the server this session: ${TT}`)
    }));
    let NV = 1,
      dV = null,
      yV = null,
      rV = null,
      xV = null,
      YV = null,
      GV = null,
      oV = null,
      VV = null,
      hV = null,
      mV = !1,
      WV = !1,
      BV = 0;
    const FV = new class {
      constructor() {
        this.join = null, this.marked = 0
      }
      take(TT, wT) {
        let {
          activated: NT,
          joining: dT,
          joined: yT
        } = wT;
        if (null !== NT && NT !== this.join && (this.join = NT, this.marked = 0), null === this.join || (null === dT ? !yT : dT !== this.join)) return 0;
        const rT = TT & Yy & ~this.marked;
        return this.marked |= rT, rT
      }
    };
    let RV = null,
      SV = !1,
      AV = null,
      DV = null;
    const MV = new ry.d(new Sd.b),
      uV = new xy.e(new Sd.b, {
        request: TT => requestAnimationFrame(TT),
        cancel: TT => {
          cancelAnimationFrame(TT)
        }
      }, (() => {
        kV && (document.removeEventListener("visibilitychange", Jm), window.removeEventListener("pagehide", Om))
      }));
    let fV = !1,
      kV = !1,
      XV = "",
      UV = null;
    const lV = new class {
      constructor(TT) {
        this.game = null, this.firstSeen = void 0, this.firstSeen = !TT
      }
      get watching() {
        return null !== this.game
      }
      joined(TT) {
        this.firstSeen ? TT !== this.game && (this.game = null) : null !== TT && (this.firstSeen = !0, this.game = TT)
      }
      frame(TT, wT) {
        const NT = this.game;
        return null === NT ? null : TT === NT ? (this.game = null, null) : function(TT) {
          const wT = Td.$.PlayerBound | Td.ab.PlayerChunk;
          return (TT & wT) === wT
        }(wT) ? (this.game = null, NT) : null
      }
    }(Gy.i);
    let bV = null,
      gV = !1,
      eV = !1;
    const LV = new class {
        constructor(TT) {
          let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : qN.i;
          this.Xh = TT, this.hidden = wT, this.countdown = null, this.stuckJoins = 0, this.stuck = null, this.restoringShown = !1, this.published = null
        }
        join(TT) {
          this.end(), this.countdown = new qN.e(15e3, (() => {
            this.countdown = null, this.stuckJoins++, this.show(this.stuckJoins > 2 ? "reload" : "retry")
          }), (() => this.hidden() || !TT()))
        }
        shown() {
          this.stuckJoins = 0, this.end()
        }
        end() {
          var TT;
          null === (TT = this.countdown) || void 0 === TT || TT.stop(), this.countdown = null, this.show(null)
        }
        restoring(TT) {
          this.restoringShown = TT, this.show(this.stuck)
        }
        show(TT) {
          this.stuck = TT;
          const wT = this.restoringShown ? null : TT;
          wT !== this.published && (this.published = wT, this.Xh(wT))
        }
      }((TT => {
        GT.h.Xh(FT.f, TT)
      })),
      EV = new class {
        constructor(TT) {
          this.Xh = TT, this.lossPending = !1, this.undrawnSinceMs = null, this.lastFrameMs = 0, this.shown = !1, this.held = !1, this.watched = new WeakSet
        }
        isShown() {
          return this.shown
        }
        deviceLost() {
          this.lossPending = !0
        }
        watch(TT, wT) {
          this.watched.has(TT) || (this.watched.add(TT), TT.addEventListener("webglcontextlost", (() => {
            wT() && this.deviceLost()
          })), TT.addEventListener("webglcontextrestored", (() => {
            wT() && (this.lossPending = !1)
          })))
        }
        frame(TT, wT, NT) {
          (0, uN.c)(TT) && (this.lossPending = !1);
          const dT = NT - this.lastFrameMs;
          this.lastFrameMs = NT, this.lossPending && wT && (0, uN.i)(TT) ? (null === this.undrawnSinceMs || dT > 1e3) && (this.undrawnSinceMs = NT) : this.undrawnSinceMs = null, this.show(this.held || null !== this.undrawnSinceMs && NT - this.undrawnSinceMs >= 2e3)
        }
        hold(TT) {
          this.held = TT, this.show(TT || this.shown)
        }
        stop() {
          this.held = !1, this.lossPending = !1, this.undrawnSinceMs = null, this.show(!1)
        }
        show(TT) {
          TT !== this.shown && (this.shown = TT, this.Xh(TT))
        }
      }((TT => {
        GT.h.Xh(FT.m, TT), LV.restoring(TT)
      })),
      iV = new class {
        constructor(TT) {
          let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => performance.now();
          this.Kh = TT, this.now = wT, this.lostAtMs = null, this.asked = !1, this.lastRestore = null, this.watched = new WeakSet
        }
        watch(TT, wT) {
          this.watched.has(TT) || (this.watched.add(TT), TT.addEventListener("webglcontextlost", (() => {
            wT() && this.contextLost()
          })), TT.addEventListener("webglcontextrestored", (() => {
            wT() ? this.contextRestored() : (this.take(), this.lastRestore = null)
          })))
        }
        frame(TT, wT) {
          (0, uN.i)(TT) && wT && null !== this.lostAtMs && this.now() - this.lostAtMs >= 1e3 && (this.asked = !0)
        }
        contextLost() {
          null === this.lostAtMs && (this.lostAtMs = this.now(), this.asked = !1)
        }
        unheldRestore(TT) {
          const wT = this.lastRestore;
          return null !== wT && TT - wT.atMs < 3e4 ? wT : null
        }
        contextRestored() {
          const TT = this.take();
          if (null === TT) this.lastRestore = null;
          else {
            var wT, NT;
            const dT = this.unheldRestore(TT.lostAtMs);
            this.lastRestore = {
              atMs: this.now(),
              firstLostAtMs: null !== (wT = null === dT || void 0 === dT ? void 0 : dT.firstLostAtMs) && void 0 !== wT ? wT : TT.lostAtMs,
              asked: null !== (NT = null === dT || void 0 === dT ? void 0 : dT.asked) && void 0 !== NT && NT || TT.asked
            };
            const yT = TT.asked ? "restore_context" : "natural";
            this.Kh(`webgl_restored_${yT}_${TT.delay}`, `WebGL2 context restored (${yT}, wasm)`)
          }
        }
        gaveUp() {
          const TT = this.take();
          if (null !== TT) {
            var wT;
            const NT = this.unheldRestore(TT.lostAtMs),
              dT = null === NT ? TT.delay : (0, fN.k)(this.now() - NT.firstLostAtMs),
              yT = TT.asked || null !== (wT = null === NT || void 0 === NT ? void 0 : NT.asked) && void 0 !== wT && wT ? "restore_tried" : "restore_untried";
            this.Kh(`webgl_rejoin_${yT}_${dT}`, "WebGL2 context not restored: rejoining (wasm)")
          }
          this.lastRestore = null
        }
        take() {
          const TT = this.lostAtMs;
          return null === TT ? null : (this.lostAtMs = null, {
            lostAtMs: TT,
            delay: (0, fN.k)(this.now() - TT),
            asked: this.asked
          })
        }
      }(pd.reportRenderRecovery),
      cV = new class {
        constructor(TT) {
          var wT, NT, dT, yT;
          this.deps = TT, this.firstLostAtMs = null, this.lastLostAtMs = 0, this.heldReload = null, this.generation = 0, this.watched = new WeakSet, this.pageHideWatched = !1, this.storage = void 0, this.now = void 0, this.wallNow = void 0, this.setTimer = void 0, this.storage = null !== (wT = TT.storage) && void 0 !== wT ? wT : vT.k, this.now = null !== (NT = TT.now) && void 0 !== NT ? NT : performance.now.bind(performance), this.wallNow = null !== (dT = TT.wallNow) && void 0 !== dT ? dT : Date.now, this.setTimer = null !== (yT = TT.setTimer) && void 0 !== yT ? yT : (TT, wT) => {
            setTimeout(TT, wT)
          }
        }
        watch(TT, wT) {
          this.watched.has(TT) || (this.watched.add(TT), TT.addEventListener("webglcontextlost", (() => {
            wT() && this.lost()
          })), TT.addEventListener("webglcontextrestored", (() => {
            this.restored()
          })), this.pageHideWatched || (this.pageHideWatched = !0, window.addEventListener("pagehide", (() => {
            this.pageHide()
          })), document.addEventListener("visibilitychange", (() => {
            this.pageHide(!document.hidden)
          }))))
        }
        lost() {
          const TT = this.now();
          null === this.firstLostAtMs && (this.firstLostAtMs = TT, this.writeMarker({
            lostAt: this.wallNow()
          })), this.lastLostAtMs = TT, null === this.heldReload && this.generation++
        }
        restored() {
          if (null === this.firstLostAtMs || null !== this.heldReload) return;
          const TT = this.now(),
            wT = ++this.generation;
          this.setTimer((() => {
            wT === this.generation && this.end("restored", TT)
          }), 3e4)
        }
        reload(TT) {
          let wT = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          if (null !== this.heldReload) return;
          if (null === this.firstLostAtMs && (wT ? this.lastLostAtMs = this.now() : this.lost()), this.deps.probe()) return this.end("cleared_reload"), void TT();
          this.heldReload = TT, this.deps.hold(!0);
          const NT = ++this.generation,
            dT = () => this.lastLostAtMs + SN.d + 5e3,
            yT = () => {
              this.setTimer(rT, Math.max(0, Math.min(5e3, dT() - this.now())))
            },
            rT = () => {
              NT === this.generation && (this.deps.probe() ? this.release("cleared_reload", TT) : this.now() >= dT() ? this.release("gave_up", TT) : yT())
            };
          yT()
        }
        releaseNow() {
          null !== this.heldReload && this.release("gave_up", this.heldReload)
        }
        forget() {
          null !== this.firstLostAtMs && this.clear()
        }
        pageHide() {
          let TT = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          if (null === this.firstLostAtMs) return;
          const wT = (0, XN.g)(this.storage);
          null !== wT && this.writeMarker(TT ? {
            lostAt: wT.lostAt
          } : {
            ...wT,
            leftAt: this.wallNow()
          })
        }
        release(TT, wT) {
          this.end(TT), wT()
        }
        end(TT) {
          let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.now();
          const NT = this.firstLostAtMs;
          if (this.clear(), null !== NT) {
            const {
              code: dT,
              message: yT
            } = (0, XN.j)(TT, wT - NT);
            this.deps.Kh(dT, yT)
          }
        }
        clear() {
          this.firstLostAtMs = null, this.generation++, null !== this.heldReload && (this.heldReload = null, this.deps.hold(!1)), this.storage.removeItem(XN.e)
        }
        writeMarker(TT) {
          this.storage.setItem(XN.e, TT)
        }
      }({
        Kh: pd.reportRenderRecovery,
        probe: () => UN("rust_webgl1" === (0, gx.J)()),
        hold: TT => {
          EV.hold(TT)
        }
      });
    let KV = !1,
      jV = !0,
      PV = null,
      qV = null,
      zV = 0,
      sV = !1,
      aV = !1,
      pV = null,
      nV = null,
      vV = null,
      JV = !1,
      OV = null,
      CV = 0;

    function ZV() {
      if (null === dV) return null;
      const {
        canvas: TT,
        element: wT,
        backend: NT
      } = dV, dT = {
        canvas: wT,
        renderer: vN.b[NT]
      };
      return TT === wT ? dT : {
        ...dT,
        contextEvents: TT,
        noVideo: "the game canvas was transferred to an OffscreenCanvas (iOS mid frames)",
        backing: TT
      }
    }

    function IV() {
      return yG ??= Promise.all([NT.e(196), NT.e(104), NT.e(119), NT.e(266), NT.e(285), NT.e(178), NT.e(125), NT.e(264), NT.e(263), NT.e(107), NT.e(56), NT.e(177), NT.e(288), NT.e(82)]).then((() => NT(53329))).then((TT => (dG = TT, Object.assign(globalThis, {
        bloxdPreviewPage: TT.pagePreviews()
      }), TT)), (TT => {
        throw yG = null, TT
      })), yG
    }

    function tV() {
      return NG ??= NT.e(80).then((() => NT(54346))).catch((TT => {
        throw NG = null, new HT.e(TT)
      })), NG
    }
    class QV {
      constructor() {
        this.client = "wasm", this.host = null
      }
      open(TT) {
        return null !== this.host ? TT(this.host) : IV().then((wT => (this.host ??= new wT.WasmPreviewHost(wT.pagePreviews()), TT(this.host))))
      }
      openMob(TT) {
        return this.open((wT => wT.openMob(TT)))
      }
      openPet(TT) {
        return this.open((wT => wT.openPet(TT)))
      }
      openMobLineup(TT) {
        return this.open((wT => wT.openMobLineup(TT)))
      }
      openCharacter(TT, wT) {
        return this.open((NT => NT.openCharacter(TT, wT)))
      }
    }

    function HV() {
      wG || (wG = !0, Sx.g.setHost(new QV), (0, Od.o)(), Yx.f.setFollower(Wm), Object.assign(globalThis, {
        bloxdPreviews: Sx.g
      }))
    }

    function Th() {
      IV().then((TT => {
        TT.pagePreviews().prefetch()
      }), (() => {}))
    }

    function wh() {
      let TT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      if (TG) return;
      TG = !0, KV = "play" === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "shell"), jV = !KV, console.info(`${LY} starting`), KV && !(0, Ad.d)(window.location.pathname) || pm(), HY || (HY = !0, (0, FT.jb)(new aN(Uh, ch, ZV)), (0, WT.s)(new pN), (0, FT.fb)(new nN((() => performance.now() - ZG))), (0, FT.Y)()), KV && GT.h.subscribe("appManagerUpdated|gameState", Xh), HV(), (0, pd.setCrashScreen)(oW), (0, Ir.k)(), (0, WN.m)();
      let wT = null;
      try {
        wT = lY("jd9kjdibacs", (() => {
          var TT, wT;
          return null !== (TT = null === (wT = DG) || void 0 === wT ? void 0 : wT.ws) && void 0 !== TT ? TT : null
        }), TT, "hpukxjsitd")
      } catch (dT) {
        console.error(`${LY} probes`, dT)
      }
      const NT = function() {
        const TT = (0, gr.j)(),
          wT = (0, gr.h)();
        let NT = !1;
        return dT => {
          TT && !NT && (NT = !0, (0, pd.reportStaleBuildReload)(TT, wT, dT))
        }
      }();
      Fm(), KV || function() {
        const TT = function(TT) {
          var wT;
          const NT = new URLSearchParams(TT),
            dT = NT.get("game");
          return dT ? {
            game: dT,
            lobby: null !== (wT = NT.get("lobby")) && void 0 !== wT ? wT : null
          } : null
        }(window.location.search);
        if (TT) return (0, aw.l)(TT.game) && Fm().request(), void rh(TT.game, TT.lobby);
        const wT = new URLSearchParams(window.location.search).get("ws");
        if (!wT) return;
        FG.then((TT => {
          TT && async function(TT, wT) {
            try {
              await (0, HT.m)(TT), Do = zh(new WebSocket(wT)), null !== Do && Gx.e.setGame(null), dh()
            } catch (dT) {
              console.error(`${LY} ?ws=${wT} did not attach`, dT)
            }
          }(TT, wT)
        }))
      }(), pV = wT, Nh(wT, NT)
    }

    function Nh(TT, wT) {
      (async function(TT) {
        var wT, dT, yT, rT, xT, YT;
        CV > 0 && (eT = CV, LT = performance.now(), kT = null, XT = null, lT = "previews", bT = null, gT = !1, (0, pd.setCrashCoreRecycles)(CV));
        if ("undefined" === typeof WebAssembly) return wm("noWebAssembly", "unsupported", "This browser has no WebAssembly"), null;
        const oT = (0, gx.X)();
        let VT = await (0, gx.S)();
        if (dm(VT) && function() {
            const TT = Date.now();
            return !(0, Hw.s)((0, Hw.t)(), ym, TT, Hw.c) && (0, Hw.q)(ym, TT, Hw.c)
          }()) {
          const TT = rm(VT, oT),
            wT = await async function(TT) {
              let {
                decline: wT,
                detail: NT,
                details: dT
              } = TT;
              console.warn(`${LY} ${NT}: waiting for a WebGL context`);
              const yT = performance.now(),
                rT = await ix({
                  sleep: (TT, wT) => (0, VN.e)(TT, wT).catch((() => {})),
                  repick: async () => {
                    const TT = await (0, gx.Z)();
                    return dm(TT) ? null : {
                      XW: TT
                    }
                  },
                  showScreen: TT => {
                    const NT = (0, iw.m)("blockedAfterLoss" === wT ? "graphicsLost" : "noContext");
                    return qw({
                      ...NT,
                      cancel: KV ? NT.cancel : null
                    }, TT)
                  }
                }),
                xT = String(Math.round(performance.now() - yT));
              if (null === rT.picked) {
                const TT = rT.gaveUp ? "waited" : "left";
                return (0, pd.reportLoadRecovery)({
                  step: "noContext",
                  outcome: "gaveUp",
                  tries: rT.tries,
                  detail: `${NT}; ${TT}`,
                  details: {
                    ...dT,
                    waitedMs: xT
                  }
                }), rT.gaveUp ? {
                  gaveUp: !0
                } : ((0, Mw.e)("/"), null)
              }
              const {
                XW: YT
              } = rT.picked;
              if (!(0, Wd.x)(YT)) {
                var GT;
                const TT = null !== (GT = null === YT || void 0 === YT ? void 0 : YT.backend) && void 0 !== GT ? GT : "none";
                (0, pd.reportLoadRecovery)({
                  step: "noContext",
                  outcome: "recovered",
                  tries: rT.tries,
                  detail: NT,
                  details: {
                    ...dT,
                    backend: TT,
                    waitedMs: xT
                  }
                }), null !== YT && (0, gx.V)(YT.backend)
              }
              return rT.picked
            }(TT);
          if (null === wT) return null;
          if ("gaveUp" in wT) return (0, pd.setCrashBackend)("unsupported"), wm("browser", TT.decline, TT.detail, {
            ...TT.details,
            afterWait: "true"
          }), null;
          VT = wT.XW
        }
        const hT = await async function(TT, wT) {
          const NT = (0, Wd.x)(TT) ? rm(TT, wT) : null;
          if (null === NT || void 0 === NT || !NT.retries) return TT;
          console.warn(`${LY} ${NT.detail}: picking again in ${Nm} ms`), await new Promise((TT => {
            setTimeout(TT, Nm)
          }));
          const dT = await (0, gx.Z)();
          if (!(0, Wd.x)(dT)) {
            var yT;
            (0, pd.reportNoBackendRetry)("reprobed", NT.decline, NT.detail, {
              ...NT.details,
              backend: null !== (yT = null === dT || void 0 === dT ? void 0 : dT.backend) && void 0 !== yT ? yT : "none"
            }), null !== dT && (0, gx.V)(dT.backend)
          }
          return dT
        }(VT, oT);
        if ((0, pd.setCrashBackend)((0, Wd.x)(hT) ? "unsupported" : null !== (wT = null === hT || void 0 === hT ? void 0 : hT.backend) && void 0 !== wT ? wT : "none"), (0, Wd.x)(hT)) return function(TT) {
          let {
            decline: wT,
            detail: NT,
            details: dT,
            retries: yT
          } = TT;
          if (yT && (0, Qw.n)()) return (0, pd.reportNoBackendRetry)("reload", wT, NT, dT), void Gm(`${NT}, again after ${Nm} ms`);
          wm("browser", wT, NT, yT ? {
            ...dT,
            afterReload: String(Qw.z)
          } : dT)
        }(rm(hT, oT)), null;
        if ((0, Ly.o)("render")) try {
          const {
            startRenderDebug: TT
          } = await Promise.all([NT.e(104), NT.e(64)]).then((() => NT(7060)));
          TT(hT)
        } catch (sw) {
          console.warn("The render debug topic didn't load", sw)
        }
        if ((0, Ly.o)("renderlite")) try {
          const {
            startRenderLite: TT
          } = await Promise.all([NT.e(322), NT.e(65)]).then((() => NT(54363)));
          xV = TT(hT)
        } catch (sw) {
          console.warn("The renderlite debug topic didn't load", sw)
        }
        if ((0, Ly.o)("stall")) try {
          const {
            startStallDebug: TT
          } = await NT.e(74).then((() => NT(54368)));
          YV = TT()
        } catch (sw) {
          console.warn("The stall debug topic didn't load", sw)
        }
        if ((0, Ly.o)("spawn")) try {
          const {
            SpawnDebug: TT
          } = await NT.e(73).then((() => NT(54371)));
          GV = new TT({
            position: TT => {
              const wT = (0, HT.k)();
              return !(null === wT || void 0 === wT || !wT.isCoreRunning) && wT.api.readPosition(wT.api.localId, TT)
            },
            chunkLoaded: (TT, wT, NT) => {
              var dT, yT;
              return null !== (dT = null === (yT = (0, HT.k)()) || void 0 === yT ? void 0 : yT.chunks.isLoaded(TT, wT, NT)) && void 0 !== dT && dT
            }
          })
        } catch (sw) {
          console.warn("The spawn debug topic didn't load", sw)
        }
        if ((0, Ly.o)("playercount")) try {
          const {
            startPlayerCountDebug: TT
          } = await Promise.all([NT.e(323), NT.e(62)]).then((() => NT(54376)));
          TT()
        } catch (sw) {
          console.warn("The playercount debug topic didn't load", sw)
        }
        if ((0, Ly.o)("renderprobe")) try {
          const {
            startRenderProbe: TT
          } = await NT.e(66).then((() => NT(54382)));
          TT(hT)
        } catch (sw) {
          console.warn("The renderprobe debug topic didn't load", sw)
        }
        if ("webgl" === (null === hT || void 0 === hT ? void 0 : hT.backend) && KV && "address" !== Qw.r.reason) {
          const TT = (0, Ur.b)(hT);
          null !== TT && (0, TN.f)(TT)
        }
        const WT = null !== (dT = null === hT || void 0 === hT ? void 0 : hT.backend) && void 0 !== dT ? dT : null;
        Oo.adapter = null !== (yT = null === hT || void 0 === hT ? void 0 : hT.adapter) && void 0 !== yT ? yT : null, Oo.boundAtMs = null, Oo.indirectHangs = null, Oo.restoresSkipped = null;
        const BT = !(0, Wd.Db)();
        null === hT || (0, Wd.J)(hT.reason) || console.info(`${LY} drawing with ${hT.backend}: ${hT.reason}`);
        const RT = (0, gx.I)();
        iT("previews"), RG(!0), (0, HT.t)((TT => {
          try {
            null !== WT && (Ho = TT.startSkyFeed, hm(), function(TT) {
              var wT, NT;
              Io = TT.rasterText, uo = TT.setTextLocalPlayer, TT.setTextLocalPlayer(null !== (wT = null === (NT = Mo) || void 0 === NT ? void 0 : NT.info.playerDbId) && void 0 !== wT ? wT : null), to = TT.drainTextRerasters, Qo = TT.loadTextIcons, TT.warmText((() => mV)), TT.textChanged(Zo), mV && setTimeout(Qo, 0)
            }(TT), TV = TT.startShellAnalytics, um())
          } finally {
            aV || (oV = TT.followMenuPrefs({
              setSoundPrefs: jh,
              setEnvPrefs: Ph,
              setUiPrefs: Kh,
              setLookPrefs: qh
            }), VV = TT.watchTouchWalkKeys(HT.k))
          }
        })), (0, HT.n)(oG).catch((TT => {
          console.warn(`${LY} the game code did not load: a join asks again`, TT)
        }));
        const ST = (0, gx.n)(hT);
        let AT, DT;
        ST.catch((() => {}));
        const MT = (0, wy.d)();
        "loading" === (0, nw.x)() && (KT(), iT("load"));
        try {
          const TT = null === WT ? null : await (await IV()).pagePreviews().beginSession();
          AT = function(TT) {
              const wT = null !== TT && void 0 !== TT ? TT : document.createElement("canvas");
              wT.id = "wasm-game-canvas", (0, sx.p)();
              const NT = (0, sN.d)(),
                dT = (0, sN.f)(NT);
              wT.style.cssText = "position:absolute;top:0;left:0;display:block;touch-action:none;outline:none;background:#000", (0, zx.h)(wT, dT), (0, sN.b)(wT, NT), wT.width = dT.bufferWidth, wT.height = dT.bufferHeight;
              const yT = document.createElement("div");
              return yT.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;overflow:hidden", yT.append(wT), lh(yT, jV), PV = yT, document.body.append(yT), wT
            }(TT), DT = py(AT, MT, "webgl" === WT, null === TT && null === (0, gx.M)()), qV = {
              surface: DT,
              backend: WT
            }, iV.watch(DT, dW), cV.watch(DT, dW),
            function(TT) {
              if (BW.has(TT)) return;
              BW.add(TT), TT.addEventListener("webglcontextlost", (() => {
                var wT;
                if (!WW(TT)) return;
                const NT = null !== Bo && Qm(),
                  dT = null === (wT = window.bloxdRenderDebug) || void 0 === wT ? void 0 : wT.vaos;
                setTimeout((() => {
                  var TT, wT, yT, rT, xT;
                  null === (TT = xV) || void 0 === TT || TT.glContextLost(NT, dT, null !== (wT = null !== (yT = !1 === (null === (rT = rG) || void 0 === rT ? void 0 : rT.isStopped) ? rG.addDistanceInUse() : null) && void 0 !== yT ? yT : null === (xT = mW()) || void 0 === xT ? void 0 : xT.horizontal) && void 0 !== wT ? wT : null)
                }), 0)
              }))
            }(DT);
          const wT = DT;
          EV.watch(DT, (() => WW(wT)))
        } catch (aw) {
          return qT("fetch"), await eW({
            site: jY,
            error: aw
          }, (() => {
            (0, pd.showUnsupported)((0, iw.u)("fetch"), yY.g.fetch, `the previews did not load: ${String(aw)}`)
          })), null
        }
        let uT;
        KT(), iT("loading" === (0, nw.x)() ? "load" : "build");
        try {
          uT = await ST
        } catch (aw) {
          return qT("fetch"), await eW({
            site: jY,
            error: aw
          }, (() => {
            (0, pd.showUnsupported)((0, iw.u)("fetch"), yY.g.fetch, `the ${null!==WT&&void 0!==WT?WT:"client"} build did not load: ${String(aw)}`)
          })), null
        }
        const fT = (0, gx.f)(),
          UT = !fT && !0 !== vT.k.getItem(EY),
          ET = !fT && "loading" === (0, nw.x)();
        iT("load"), await (0, ex.d)(uT, {
          reloadFailedDownload: UT
        }), ET && !(0, nw.R)() && await (0, ex.d)(uT, {
          reloadFailedDownload: UT
        });
        let jT = !1,
          PT = !1;
        const zT = (0, nw.s)();
        if (!(0, nw.R)() && ("compile" === zT || "instantiate" === zT) && (0, nw.N)()) {
          const TT = (0, nw.h)();
          console.warn(`${LY} the wasm client did not ${zT} here (${TT}): loading it again`);
          const wT = await async function(TT) {
            let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Lx,
              NT = !1,
              dT = 0;
            for (const yT of wT) {
              if (!TT.retryable()) break;
              if (TT.outOfMemory() && (NT = !0, "spent" === TT.stepDownMemory())) return {
                recovered: !1,
                tries: dT,
                outOfMemory: NT,
                spent: !0
              };
              if (await TT.sleep(yT), dT++, await TT.retry()) return {
                recovered: !0,
                tries: dT,
                outOfMemory: NT,
                spent: !1
              }
            }
            return NT ||= TT.outOfMemory(), {
              recovered: !1,
              tries: dT,
              outOfMemory: NT,
              spent: !1
            }
          }({
            sleep: TT => (0, VN.e)(TT),
            outOfMemory: () => (0, Nd.b)((0, nw.o)()),
            retryable: nw.N,
            stepDownMemory: () => "instantiate" !== (0, nw.s)() || !om() || (0, Pd.w)() ? "none" : "halve" === (0, Pd.s)() ? "halved" : "spent",
            retry: ex.h
          });
          jT = wT.outOfMemory, PT = wT.spent;
          const {
            tries: NT,
            recovered: dT
          } = wT, yT = dT ? TT : (0, nw.h)();
          (0, pd.reportLoadRecovery)({
            step: "load",
            stage: zT,
            oom: jT,
            outcome: dT ? "recovered" : "gaveUp",
            tries: NT,
            detail: yT
          })
        }
        kT ??= performance.now();
        const sT = VG;
        if (!(0, nw.R)()) {
          (0, nw.O)() && "compile" !== zT && "instantiate" !== zT && vT.k.setItem(EY, !0);
          const TT = (0, nw.s)();
          if (qT("instantiate" === TT || null === TT ? `instantiate_${cT((0,nw.o)())}` : TT), "call" === TT) GW({
            site: Rd.v,
            error: (0, nw.o)(),
            header: null
          }, sT);
          else {
            const wT = null !== TT && void 0 !== TT ? TT : "instantiate",
              NT = () => {
                (0, pd.showUnsupported)((0, iw.u)(wT), yY.g[wT], (0, nw.h)())
              },
              dT = "compile" === zT || "instantiate" === zT ? zT : TT;
            if ("compile" === dT || "instantiate" === dT) {
              const TT = jT || (0, Nd.b)((0, nw.o)());
              if (KV && (TT && om() ? !PT && "spent" !== (0, Pd.s)(Date.now(), !0) : (0, Qw.n)())) {
                const wT = (0, nw.h)();
                return (0, pd.reportLoadReload)((0, iw.u)(dT), yY.g[dT], wT), Gm(`the wasm client ${TT?"ran out of memory to":"did not"} ${dT} here (${wT})`), null
              }(0, pd.showUnsupported)(TT ? "memory" : (0, iw.u)(dT), yY.g[dT], (0, nw.h)())
            } else if ("fetch" === wT) {
              const TT = [uT.url().href, Iw.e.url().href];
              await eW({
                site: jY,
                error: (0, nw.h)(),
                urls: TT
              }, (() => {
                NT()
              }))
            } else NT()
          }
          return null
        }
        0 === CV && (0, Jw.R)(uT.url()) && (0, pd.reportUnstreamedCoreLoad)();
        const aT = (0, nw.B)();
        let nT, JT = sT;
        iT("core");
        try {
          JT = {
            ...sT,
            wasm: aT.Pm()
          };
          const {
            Qm: TT
          } = uT.bindings, wT = TT.R_();
          if (wT !== HN.v) return qT("core_other"), GW({
            site: Rd.e,
            error: `core ABI ${wT}, page ABI ${HN.v}`,
            header: null
          }, JT), null;
          const [NT, dT] = (0, HN.De)();
          nT = new TT(NT, dT), nV = nT
        } catch (aw) {
          return qT(`core_${cT(aw)}`), GW({
            site: Rd.e,
            error: aw,
            header: null
          }, JT), null
        }
        qT("ok"), VG = JT, hG = uT.bindings;
        const OT = new Rd.h(nT, nw.u, {
          onCrash: TT => {
            var wT;
            null === (wT = xV) || void 0 === wT || wT.crashed(TT),
              function(TT, wT, NT, dT) {
                if ("webgpu" !== wT || (0, gx.d)()) return !1;
                const yT = function(TT) {
                  if (TT.site === Rd.f && (0, Wd.C)(TT.error)) return "frames_refused";
                  return TT.site === iY && (0, Wd.E)(TT.error) ? "start_failed" : null
                }(TT);
                if (null === yT) return !1;
                if (null !== (0, Wd.wb)(yT, dT, (0, Fd.b)(TT.error))) return (0, pd.countRenderLost)(yT, TT.error, Oo), !1;
                return SN.I.reloaded(null, !1), (0, pd.reportRenderReload)("webgpu", "start_failed" === yT ? 0 : 1, NT, {
                  cause: yT,
                  error: TT.error,
                  context: Oo,
                  session: FW(null)
                }), gm(), !0
              }(TT, WT, JT, BT) || GW(TT, JT)
          },
          onNetEvent: Um,
          onReconnectGrace: Qh,
          onJoinPreloadEnded: th,
          onCoreErrors: (TT, wT) => {
            var NT, dT;
            TT.some((TT => {
              let {
                code: wT
              } = TT;
              return wT === HN.F.RenderDeviceLost
            })) && ((0, gx.B)(), (0, AN.g)(), EV.deviceLost(), "webgpu" === WT && ((0, Fd.e)(Co), SN.I.lost())), null === (NT = xV) || void 0 === NT || NT.coreErrors(TT);
            const yT = () => {
              (0, pd.reportCoreErrors)(TT, wT, JT, ((TT, wT) => {
                var NT, dT, yT;
                return TT === HN.F.EnvUnknownSky ? (0, pd.unknownSkyWords)(wN.b.get("skyBox")) : TT === HN.F.RenderDeviceLost ? (0, pd.deviceLossWords)(wT, Oo.boundAtMs) : (0, PN.s)(null === (NT = Co) || void 0 === NT ? void 0 : NT.S_(TT, wT), null !== (dT = null === (yT = pG) || void 0 === yT ? void 0 : yT.implInJoinedGame()) && void 0 !== dT ? dT : null)
              }))
            };
            TT.some((TT => {
              let {
                code: wT
              } = TT;
              return wT === HN.F.EnvUnknownSky
            })) ? queueMicrotask(yT) : yT(), null === (dT = pG) || void 0 === dT || dT.coreErrors(TT)
          },
          onRenderReload: (TT, wT, NT) => {
            ! function(TT, wT, NT, dT, yT, rT) {
              var xT;
              if ((0, gx.d)()) return;
              const YT = wT === HN.fd.WEBGPU,
                GT = dT === HN.fd.PIPELINE_FAILED ? "pipeline_failed" : "lost",
                oT = dT === HN.fd.RESTORE_LOST,
                VT = YT && (0, SN.s)(Oo.adapter, NT, "lost" === GT, oT),
                hT = (0, Fd.g)(Co);
              null === (xT = xV) || void 0 === xT || xT.reload(YT, NT, GT, null === hT || void 0 === hT ? void 0 : hT.message);
              const WT = YT ? (0, Wd.wb)(GT, yT, hT) : null;
              if (null !== WT) {
                (0, pd.countRenderLost)(GT, hT, Oo);
                const wT = void 0 === hT ? "" : ` (${hT.message})`;
                return void TT.crash(pd.RENDER_RELOAD_SITE, new Error(`${(0,pd.renderReloadMessage)("webgpu",GT,NT)} and ${WT}${wT}`))
              }
              const BT = YT ? "webgpu" : "webgl1" === rT ? "webgl1" : "webgl";
              "lost" === GT && (0, gx.B)();
              if (!YT) {
                if (iV.gaveUp(), !(0, Qw.n)()) {
                  (0, pd.countRenderLost)(GT, hT, Oo);
                  const wT = void 0 === hT ? "" : ` (${hT.message})`;
                  return void TT.crash(pd.RENDER_RELOAD_SITE, new pd.GraphicsLostError(`${(0,pd.renderReloadMessage)(BT,GT,NT)} and ${Qw.g}${wT}`))
                }
                console.warn(`${LY} the GL render device's recovery gave up: the tab reloads once more onto the wasm client`)
              }(0, pd.reportRenderReload)(BT, NT, VG, {
                from: "game",
                cause: GT,
                restoreLost: oT,
                adapterRemembered: VT,
                error: hT,
                context: Oo,
                session: FW(TT.sunShadowsHeld())
              }), (0, gx.r)();
              const FT = (0, mT.f)();
              let RT = !1;
              const ST = () => {
                RT || (RT = !0, YT && "lost" !== GT ? gm() : cV.reload(gm, YT))
              };
              let AT = null;
              const DT = (0, mT.r)((() => {
                null !== AT && clearTimeout(AT), FT ? setTimeout(ST, bm) : ST()
              }));
              !RT && FT && (AT = setTimeout((() => {
                DT(), ST()
              }), lm))
            }(OT, TT, wT, NT, BT, WT)
          },
          onEnvEvent: TT => {
            var wT;
            TT.kind === HN.V.SkyImages ? null === (wT = PG) || void 0 === wT || wT.onEvent(TT.payload) : TT.kind === HN.V.EnvLighting && (qG = 1 === TT.payload[0])
          },
          onImages: TT => {
            var wT;
            null === (wT = zG) || void 0 === wT || wT.onEvent(TT)
          },
          onModelRequest: TT => {
            var wT;
            null === (wT = cG) || void 0 === wT || wT.request(TT)
          },
          onModelTaken: (TT, wT) => {
            var NT;
            null === (NT = cG) || void 0 === NT || NT.taken(TT, wT)
          },
          onTerrainTexturesWanted: () => {
            queueMicrotask((() => {
              ! function(TT, wT) {
                const NT = GG;
                if (null === NT || TT.isStopped) return;
                NT.restore((TT => {
                  (0, pd.reportTerrainTextureFailure)(TT, wT)
                })).then((wT => {
                  !1 !== wT || TT.isStopped ? !0 === wT && console.info(`${LY} terrain textures handed over again after the renderer lost them`) : console.warn(`${LY} the terrain textures couldn't be handed over again: the terrain draws blank`)
                }))
              }(OT, JT)
            }))
          },
          onKeepAlive: TT => {
            const wT = null === Bo ? void 0 : Fo.get(Bo);
            void 0 !== wT && cr(wT, TT)
          },
          onSends: () => {
            ! function(TT) {
              const wT = performance.now();
              if (TT.forEachNetOut(wW), tm(TT), (0, Rd.N)(TT, {
                  worldgen: uG,
                  mesh: UG
                }), null !== yV) try {
                yV.sendsWent(TT, wT, performance.now())
              } catch (aw) {
                Xm(aw)
              }
            }(OT)
          }
        }, "webgpu" === WT);
        if (rG = OT, null === (rT = zN.wasmNetReady) || void 0 === rT || rT.call(zN, (() => OT.isStopped ? 0 : OT.netKeptFrames)), null !== TT) {
          OT.setAntiCheatProbes(fY(nw.u, TT.checks)), TT.watchHeld(XY.CoreFrame, (() => OT.frame)), TT.watchHeld(XY.GlueFrame, (() => nT.frame));
          const wT = function(TT, wT) {
            const NT = new kY(wT);
            let dT = !1;
            NT.wm(TT.wm());
            const yT = (0, Er.X)((() => {
              NT.wm(TT.wm())
            }), UY);
            let rT = 6 * (0, Er.O)() | 0;
            const xT = () => {
              ++rT < 6 || (rT = 0, TT.checks.stackCheck() && (dT = !0))
            };
            (0, FY.e)(xT);
            const YT = () => {
              const wT = TT.checkPadCall();
              0 !== wT && NT.setFlags(wT)
            };
            return (0, BY.i)(YT), {
              onSend: xT,
              beforeFrame: () => {
                dT && NT.originStackHit() && (dT = !1)
              },
              onEvent: wT => {
                const dT = TT.checkEvent(wT);
                NT.value(HN.f.ProbeUsedProp, TT.usedProp()), 0 !== dT && NT.setFlags(dT)
              },
              stop: () => {
                (0, Er.Z)(yT), (0, FY.d)(xT), (0, BY.h)(YT)
              }
            }
          }(TT, ((TT, wT, NT) => {
            let dT = !1;
            return uW(OT, (() => {
              dT = OT.rings.input.writeRecord(HN.sb.AntiCheat, TT, wT, NT, 0)
            })), dT
          }));
          OT.isStopped ? wT.stop() : EG = wT
        }
        tY = (TT, wT, NT) => OT.rings.cmd.writeCmd(TT, wT, NT), QY = TT => OT.rings.cmd.growForCmd(TT), Yo = !1, hm(), (0, HT.u)(OT, {
          core: nT,
          memory: nw.u,
          staleOr: (TT, wT, NT, dT) => eW({
            site: TT,
            error: wT
          }, NT, dT),
          reportReplayFault: (TT, wT) => {
            (0, pd.reportReplayFault)(TT, wT, VG)
          },
          reportCameraFault: TT => {
            (0, pd.reportCameraDirectorFault)(TT, VG)
          },
          audio: oG,
          options: wN.b,
          onNetEvent: Um,
          sessionInfo: TT => {
            var wT;
            return (null === (wT = Mo) || void 0 === wT ? void 0 : wT.conn) === TT ? Mo.info : null
          },
          onEventOverflow: fh,
          replayShaderPack: TT => {
            var wT;
            null === (wT = pG) || void 0 === wT || wT.replay(TT)
          },
          hasPackModel: TT => {
            var wT, NT;
            return null !== (null !== (wT = null === (NT = mm()) || void 0 === NT ? void 0 : NT.modelUrl(TT)) && void 0 !== wT ? wT : null)
          },
          connectionSuspended: () => {
            var TT, wT;
            return null !== (TT = null === (wT = ko) || void 0 === wT ? void 0 : wT.resume.isResuming()) && void 0 !== TT && TT
          },
          beforeWrite: () => (!wo && OT.rings.net.cursor > 0 && Em(OT, !1, "all"), !OT.isStopped),
          beforeOp: () => (!wo && OT.netWrittenSinceFrame > 0 && Em(OT, !1, "budget"), !OT.isStopped)
        }), (0, QT.G)({
          lockPointer: () => {
            if (!Iy(AT)) return !1;
            try {
              Promise.resolve(AT.requestPointerLock()).catch((() => {}))
            } catch {
              return !1
            }
            return !0
          },
          unlockPointer: () => {
            (0, Ew.e)()
          },
          leaveGame: () => {
            uh()
          },
          canvas: () => AT
        }), iG = (0, QT.v)((() => {
          var TT;
          const wT = (0, HT.k)();
          null === (TT = (0, HT.q)()) || void 0 === TT || TT.followCursorAim(!0 === (null === wT || void 0 === wT ? void 0 : wT.isSessionLive) ? wT : null)
        })), ho && OT.setUiPrefs(ho);
        mo && OT.setEnvPrefs(mo);
        Wo && OT.setLookPrefs(Wo);
        const CT = jx ? Px(jx.preventMovement) : null;
        CT && ih(CT);
        const ZT = (0, Pd.o)(),
          IT = (0, Pd.i)(OT, ZT);
        eG = ZT.basis, (0, Ny.f)((0, Cd.d)(null === IT ? null : (0, jd.p)(IT), (0, Cd.i)())), gG = IT;
        const tT = Cw();
        let Tw = 1 / 0,
          ww = !0,
          Nw = ZT.shedFootprintBytes;
        const dw = new Zr.d(tT, (() => nT.UW()), (TT => {
          OT.crash(Rd.p, TT)
        }));
        lG = dw, bG = dw, (0, Id.o)(AW), null !== IT && dw.setCeiling(Math.min((0, Zr.n)(IT), Tw, (0, Pd.q)()));
        if (ww) {
          dw.setShed((TT => {
            const wT = OT.shedMemory("joinReserve" !== TT && "gcPressure" !== TT);
            return null !== wT && (null === gG || wT < gG) && (gG = wT, (0, Ny.f)((0, Cd.d)((0, jd.p)(wT), (0, Cd.i)()))), wT
          }), ((TT, wT, NT) => {
            1 === wT ? (0, pd.reportMemoryShed)(TT, NT, VG) : console.warn(`${LY} wasm memory: shed again (${TT}): shed ${wT}`, NT.wasmMemoryShed)
          }), (() => OT.addDistanceInUse()));
          const TT = (0, Wd.eb)(aT),
            wT = new Ix.d(Nw, {
              storedChunks: () => nT.A_(),
              gpuBytes: () => {
                var wT;
                return null !== (wT = null === TT || void 0 === TT ? void 0 : TT.M_()) && void 0 !== wT ? wT : 0
              },
              jsHeapBytes: Ix.m,
              jsHeapFloorBytes: (0, Ix.i)((0, Hd.b)())
            });
          dw.setFootprint(wT),
            function(TT) {
              mx = TT, Wx = null
            }({
              footprint: () => {
                var TT, NT;
                return null !== (TT = null === (NT = wT.last()) || void 0 === NT ? void 0 : NT.totalBytes) && void 0 !== TT ? TT : null
              },
              sheds: () => dw.shedCount
            }), (0, Ty.e)("wasm", dw, xW)
        }
        window.addEventListener("pagehide", MW), document.addEventListener("visibilitychange", Pm), window.addEventListener("pagehide", qm), window.addEventListener("pagehide", em), window.addEventListener("pagehide", Lm), !1;
        const [yw, rw] = (0, Jd.f)(), xw = Fx();
        hV = (0, Cd.l)((TT => {
          const wT = (0, Cd.o)(TT, (0, Cd.i)());
          xw.setTarget(wT);
          const NT = (0, Vx.i)(wT, xw.distanceCeiling());
          return OT.setChunkAddDistance(NT.horizontal, NT.vertical)
        }), {
          horizontal: yw,
          vertical: rw
        }), OT.setAmbientOcclusion(!0 !== vT.i.getItem("disableAmbientOcclusion")), OT.setPoseLod(!0 !== vT.i.getItem(pT.L)), OT.setReleaseHiddenDayNight(function(TT, wT) {
          return "ios" === TT || "rust_webgl1" === wT
        }((0, td.pageOperatingSystem)(), (0, gx.J)())), OT.setDebugLog(HN.K.Look, !0), OT.setDebugLog(HN.K.CameraSet, !0), (0, Qx.startLookDebug)("wasm", {
          look: () => OT.takeDebugLog(HN.K.Look),
          cameraSets: () => OT.takeDebugLog(HN.K.CameraSet)
        }), (0, Ly.o)("remesh") && (OT.setDebugLog(HN.K.Remesh, !0), Yw = () => OT.takeDebugLog(HN.K.Remesh), dY = new NY((0, Hx.j)(), Yw));
        var Yw;
        const Gw = function(TT, wT, NT, dT) {
          const yT = new Fr,
            rT = TT => vT.i.getItem(TT);
          yT.sync(rT, wT), (0, MN.P)();
          const xT = (0, GT.i)("customBindingsChanged", (() => {
            yT.sync(rT, wT)
          }));
          (0, Vy.m)(wT);
          const YT = new Set,
            oT = (0, QT.v)((() => {
              var TT;
              YT.size > 0 && Dr() && !0 === (null === (TT = (0, HT.k)()) || void 0 === TT ? void 0 : TT.localPlayerAlive()) && GT.h.Xh("usedKeyboard")
            })),
            VT = xr.e.heldSizer((() => (0, sN.l)(TT))),
            hT = yr(TT, wT, {
              prevents: TT => yT.prevents(TT) && !(0, hy.L)(),
              keyPressed: TT => {
                yT.moves(TT) && (YT.add(TT), Dr() ? GT.h.Xh("usedKeyboard") : Gy.i && (0, uw.e)(uw.b.get("gameState")) && !(0, hy.x)() && GT.h.Xh(FT.M))
              },
              keyReleased: TT => {
                YT.delete(TT)
              },
              keysReleased: () => {
                YT.clear()
              },
              resized: () => {
                Sr.i.measure(TT.getBoundingClientRect()), (0, Yr.m)()
              },
              sizeCanvas: VT,
              watchRenderScale: wT => {
                const NT = (0, sN.n)(TT, wT),
                  dT = xr.e.onRelease(wT),
                  yT = rr.b.onRelease(wT);
                return () => {
                  NT(), dT(), yT()
                }
              },
              coverHeld: () => rr.b.isHeld(),
              touchStarting: () => {
                Sr.i.measure(TT.getBoundingClientRect())
              },
              viewShown: NT,
              touchUiShown: () => uw.b.get("isTouchScreen"),
              ctrlCombosAreGames: Dr,
              inspect: (TT, wT, NT) => {
                yT.checks(wT, NT) && dT(TT)
              },
              canLock: () => Iy(TT)
            }),
            mT = (0, ld.d)(wT);
          return () => {
            xT(), oT(), (0, Vy.m)(null), mT(), hT()
          }
        }(AT, ((TT, wT, NT, dT, yT) => {
          uW(OT, (() => {
            OT.rings.input.writeRecord(TT, wT, NT, dT, yT)
          })), !No && (0, Xr.h)(TT, yT) && (0, Xr.d)((() => {
            rG !== OT || aV || OT.isStopped || !Hm() || Em(OT, !1, "budget", !1)
          }))
        }), (() => jV), (TT => {
          var wT;
          null === (wT = EG) || void 0 === wT || wT.onEvent(TT)
        }));
        if (OT.isStopped) return Gw(), null;
        MG = Gw;
        const ow = () => !OT.isStopped && !sV;
        if (OT.isStopped) return null;
        vV = (0, nw.W)((() => {
          "call" === (0, nw.s)() && OT.crash(Rd.v, (0, nw.o)())
        }));
        const Vw = (0, Rd.Q)(OT.rings.worker, (() => {
          Em(OT, !1, document.hidden ? "all" : "budget")
        }));
        uG = function(TT, wT, NT) {
          return fW().then((TT => {
            let {
              prefetchWorldgenWorker: wT
            } = TT;
            wT()
          }), (() => {})), new VY({
            module: (0, nw.v)(),
            decodeSettings: TT => {
              const wT = (0, HT.q)();
              if (null === wT) throw new Error("no game code to decode the world-gen seed with");
              return wT.decodeMapSettings(TT)
            },
            loadWorker: kW,
            onMapWithoutWorldgen: () => {
              XW((TT => {
                let {
                  stopWorldgenWorkerPrefetch: wT
                } = TT;
                wT()
              }))
            },
            onLoadFailed: TT => {
              (0, pd.reportWorldgenLoadFailure)(TT, VG)
            },
            onWorkerLost: (TT, wT) => {
              !async function(TT, wT, NT) {
                const dT = TT === YY || TT.startsWith(GY);
                if (!dT || wT) return void NT.Kh(dT);
                const yT = () => {
                  NT.Kh(!0)
                };
                let rT;
                try {
                  rT = await NT.scriptUrl()
                } catch {
                  return void yT()
                }
                await NT.staleOr({
                  site: Rd.H,
                  error: new Error(`a world-gen worker's load failed (${TT}): ${rT}`),
                  urls: [rT]
                }, yT)
              }(TT, wT, {
                scriptUrl: async () => {
                  const {
                    worldgenWorkerScriptUrl: TT
                  } = await fW();
                  return TT()
                },
                staleOr: (TT, wT) => eW(TT, wT, {
                  stillWanted: NT
                }),
                Kh: wT => {
                  (0, pd.reportWorldgenWorkerLost)(TT, wT, VG, {
                    build: (0, gr.h)(),
                    ageMs: (0, Zd.x)()
                  })
                }
              })
            },
            onStartTimeout: TT => {
              (0, pd.reportWorkerStartTimeout)(Rd.H, TT, VG)
            },
            onGaveUp: TT => {
              (0, pd.reportWorldgenGaveUp)(TT, VG)
            },
            onMemoryStats: TT => {
              var wT;
              null === (wT = lG) || void 0 === wT || wT.noteWorldgen(TT)
            },
            onMemoryGone: () => {
              var TT;
              null === (TT = lG) || void 0 === TT || TT.worldgenGone()
            },
            write: (NT, dT, yT, rT, xT) => {
              uW(TT, (() => {
                TT.rings.worker.writeWorkerRecord(NT, dT, yT, 0, rT, xT) || TT.crash(Rd.H, `a world-gen record of kind ${dT} did not fit the worker-in ring`)
              })), wT()
            }
          })
        }(OT, Vw, ow), UG = function(TT, wT) {
          return new Jr({
            module: (0, nw.v)(),
            loadWorkers: async () => {
              const [{
                createMeshWorker: TT
              }, wT] = await Promise.all([NT.e(55).then((() => NT(54430))), Promise.resolve().then((() => NT(120))).then((TT => {
                let {
                  isMobile: wT
                } = TT;
                return wT()
              }), (() => !1))]);
              return {
                create: TT,
                count: (0, mN.b)(wT),
                maxKeptLightStates: wT || (0, hN.l)() ? 1 : void 0
              }
            },
            write: (NT, dT, yT, rT, xT, YT) => {
              (0, Yr.l)(), uW(TT, (() => {
                TT.rings.worker.writeWorkerRecord(NT, dT, yT, rT, xT, YT) || TT.crash(Rd.s, `a meshing record of kind ${dT} did not fit the worker-in ring`)
              })), wT()
            },
            onWorkerLost: TT => {
              (0, pd.reportWorkerLost)(Rd.s, TT, VG)
            },
            onLightFault: (TT, wT) => {
              (0, pd.reportLightFault)(TT, wT, VG)
            },
            onStartTimeout: TT => {
              (0, pd.reportWorkerStartTimeout)(Rd.s, TT, VG)
            },
            onMemoryStats: (TT, wT) => {
              var NT;
              null === (NT = lG) || void 0 === NT || NT.noteMeshWorker(TT, wT)
            },
            onMemoryGone: TT => {
              var wT;
              null === (wT = lG) || void 0 === wT || wT.meshWorkerGone(TT)
            },
            fail: (wT, NT) => {
              const dT = () => {
                TT.crash(Rd.s, void 0 === NT ? wT : new Error(wT, {
                  cause: NT
                }))
              };
              void 0 !== NT ? eW({
                site: Rd.s,
                error: NT
              }, dT) : dT()
            }
          })
        }(OT, Vw), Xh();
        const hw = (0, ox.r)(GN.clientSideServerUrls.staticUrl, {
            onTableFailed: TT => {
              eW({
                site: pd.MODEL_FEED_SITE,
                error: TT
              }, (() => {}), {
                stillWanted: ow
              })
            },
            packUrl: TT => {
              var wT, NT;
              return null !== (wT = null === (NT = mm()) || void 0 === NT ? void 0 : NT.modelUrl(TT)) && void 0 !== wT ? wT : null
            }
          }),
          mw = function(TT, wT, NT) {
            const dT = NT => {
              var dT, yT;
              return null !== (dT = null === (yT = wT()) || void 0 === yT ? void 0 : yT.drawnUrl(NT)) && void 0 !== dT ? dT : TT.url(NT)
            };
            return (0, Yx.i)((0, tr.m)(dT), NT)
          }(hw, (() => cG), mm),
          Ww = xw.sessionPace(),
          Bw = new tr.e(mw, (TT => {
            console.warn(`${LY} image ${TT.key.kind}:${TT.key.index}:${TT.key.word} failed`, TT.error)
          }), {
            pace: Ww
          });
        zG = Bw, sG = new yx(OT, mw, ((TT, wT) => {
          void 0 === wT ? console.warn(`${LY} ${TT}`) : Bm(TT, wT)
        }));
        const Fw = new xx.h(hw, function(TT, wT) {
          let dT = !1,
            yT = null,
            rT = null;
          const xT = {
              onUnavailable: (NT, dT) => {
                rT ??= eW({
                  site: pd.MODEL_POOL_SITE,
                  error: NT,
                  urls: dT
                }, (() => {
                  (0, pd.reportModelPoolFailure)(NT, TT)
                }), {
                  stillWanted: wT
                })
              },
              onWorkerLost: wT => {
                (0, pd.reportWorkerLost)(pd.MODEL_POOL_SITE, wT, TT)
              },
              onModuleRetry: (wT, NT) => {
                (0, pd.reportModelsModuleRetry)(wT, NT, TT)
              }
            },
            YT = NT.e(57).then((() => NT(54438))).then((TT => {
              let {
                pageModelPool: wT
              } = TT;
              if (dT) return null;
              const NT = wT(xT);
              return yT = NT.unlisten, KG = NT.pool, Xh(), NT.pool
            }), (TT => (dT || xT.onUnavailable(TT, void 0), null)));
          return jG = () => {
            var TT;
            dT = !0, null === (TT = yT) || void 0 === TT || TT(), KG = null
          }, (TT, wT) => YT.then((NT => {
            var dT;
            return null !== (dT = null === NT || void 0 === NT ? void 0 : NT.build(TT, wT)) && void 0 !== dT ? dT : (0, Rx.o)(TT, "the model workers did not load")
          })).then((TT => null !== rT && (0, Rx.h)(TT) ? rT.then((() => TT)) : TT))
        }(JT, ow), (TT => {
          TT.startup ? (yW(), eW({
            site: pd.MODEL_FEED_SITE,
            error: TT.error,
            urls: "" === TT.url ? void 0 : [TT.url]
          }, (() => {
            (0, pd.reportModelFailure)(TT, JT)
          }))) : (0, pd.reportModelFailure)(TT, JT)
        }), {
          pace: Ww,
          onWritten: (TT, wT) => {
            Bw.glbWritten(TT, wT)
          },
          onTaken: (TT, wT) => {
            Bw.glbTaken(TT, wT)
          },
          onPackFileFailed: (TT, wT) => {
            console.warn(`${LY} the texture pack's model file ${TT} failed: the shipped one loads`, wT)
          }
        });
        cG = Fw;
        const Rw = new wx.d(OT);
        GG = Rw, Rw.swap((TT => {
          const wT = () => {
            (0, pd.reportTerrainTextureFailure)(TT, JT)
          };
          if (mV) return void wT();
          const NT = () => !mV,
            dT = null === TT.url ? void 0 : [TT.url];
          eW({
            site: Rd.D,
            error: TT.error,
            urls: dT
          }, wT, {
            stillWanted: NT
          })
        })).then((TT => {
          null !== TT && (TT || OT.isStopped || console.warn(`${LY} the core refused the terrain textures: terrain draws untextured`), OG(OT))
        }));
        const Sw = new tN(OT, ((TT, wT) => {
          console.warn(`${LY} ${TT}`, ...void 0 === wT ? [] : [wT])
        }));
        Sw.feed(), null !== WT && function(TT, wT, dT, yT, rT, xT) {
          let YT = null,
            oT = null,
            VT = !1;
          const hT = {
            textures: null,
            stop: () => {
              var TT, wT;
              VT = !0, null === (TT = oT) || void 0 === TT || TT(), null === (wT = YT) || void 0 === wT || wT(), Gx.e.setSettled(null), null !== hG && yh.clear(hG)
            }
          };
          YG = hT, oT = Fm().follow((oT => {
            null !== oT && Promise.all([NT.e(278), NT.e(60)]).then((() => NT(54395))).then((NT => {
              let {
                PackTextures: mT
              } = NT;
              if (VT || TT.isStopped) return;
              const WT = new mT({
                feed: oT,
                terrain: wT,
                backend: dT,
                stopped: () => TT.isStopped,
                landed: () => {
                  OG(TT)
                },
                packSwapped: () => {
                  (0, Yx.g)(yT), xT.feed((() => async function(TT) {
                    const wT = null === TT ? null : await TT.averageColours;
                    return null === wT ? QN() : IN(wT)
                  }(WT.assets))), (0, rx.n)(WT.files()), rT.refresh().then((TT => {
                    null !== TT && console.info(`${LY} texture pack models: ${TT.resent} of ${TT.delivered} files written again, ${TT.refetched} refetched`)
                  }))
                },
                settled: (TT, wT, NT) => {
                  var dT;
                  (Gx.e.setSettled({
                    state: TT,
                    files: wT
                  }), function(TT, wT, NT) {
                    const dT = null === TT.gameSource && (0, nd.e)(TT.pack);
                    if (null === wT) return;
                    const yT = (0, sd.h)(wT.error),
                      rT = dT ? "settings" : wT.source;
                    GT.h.Xh(sd.c, {
                      failure: yT,
                      source: rT,
                      pack: vd(TT)
                    }), (0, pd.reportTexturePackKeptOut)(rT, yT, wT.error, NT)
                  }(TT, NT, VG), null === NT) && function(TT) {
                    const wT = hG;
                    null !== wT && yh.apply(wT, TT).then((wT => {
                      wT && TT && console.info(`${LY} the texture pack's animations are in (${Object.keys(TT).length} files)`)
                    }))
                  }(null === (dT = TT.pack) || void 0 === dT ? void 0 : dT.animations)
                },
                settling: () => {
                  Gx.e.setSettled(null)
                },
                warn: Bm,
                maxTextureSize: () => Promise.resolve((0, Wd.Mb)(document.createElement("canvas")))
              });
              hT.textures = WT, YT = WT.start()
            }), (TT => {
              console.warn(`${LY} the texture pack's terrain didn't load: the built atlas stays`, TT)
            }))
          }))
        }(OT, Rw, WT, Bw, Fw, Sw);
        const Aw = () => {
            OT.setTextureLayers("")
          },
          fw = TT => {
            (YN ??= NT.e(75).then((() => NT(54444))).then((TT => {
              let {
                TEXTURE_NAMES: wT
              } = TT;
              return wT
            }), (TT => {
              throw YN = null, TT
            })), YN).then((TT => {
              OT.setTextureLayers(TT) || OT.isStopped || (console.warn(`${LY} the core refused the texture names: textured Boxes draw textureNotFound`), Aw())
            }), (wT => {
              if (OT.isStopped) return;
              const [NT, ...dT] = TT;
              void 0 === NT ? eW({
                site: pd.TEXTURE_NAMES_SITE,
                error: wT
              }, (() => {
                console.warn(`${LY} the texture names didn't load, so textured Boxes draw textureNotFound`, wT), Aw()
              }), {
                stillWanted: ow
              }) : setTimeout((() => {
                fw(dT)
              }), NT)
            }))
          };
        if (fw(CY), null !== WT && !await async function(TT, wT, NT, dT, yT, rT) {
            var xT;
            const YT = (0, Wd.eb)(NT);
            if (null === YT) return TT.crash(iY, new Error(`this ${dT} build has no openRenderer`)), !1;
            let GT;
            Co = YT;
            try {
              var oT, VT, hT, mT;
              const xT = null !== (oT = null === (VT = dG) || void 0 === VT ? void 0 : VT.pagePreviews()) && void 0 !== oT ? oT : null,
                WT = null !== (hT = null === (mT = dG) || void 0 === mT ? void 0 : mT.previewModule(NT)) && void 0 !== hT ? hT : null;
              if (null === xT || null === WT) {
                null === xT || void 0 === xT || xT.endSession(!1), GT = (0, sN.d)().sampleCount, await (0, Wd.d)(wT, YT, rT, Vm, GT, await yT), RN.b.noteOpened();
                const TT = (0, Wd.t)(NT);
                null === TT && console.warn(`${LY} this ${dT} build has no image registry: sky and model images won't show`), (0, Tx.d)(TT)
              } else {
                (0, gx.d)() && await (0, Mw.i)();
                const NT = (0, gx.K)();
                if (null !== NT) {
                  const wT = (0, Fd.g)(YT),
                    dT = `${NT.why}${void 0===wT?"":` (${wT.message})`}`;
                  return TT.crash(pd.RENDER_RELOAD_SITE, NT.webgpu ? new Error(dT) : new pd.GraphicsLostError(dT)), !1
                }
                GT = await xT.bindSession(WT, wT, (async TT => (0, Wd.F)(YT, iY, rT, TT, Vm, await yT)))
              }
            } catch (aw) {
              return function(TT) {
                if (!KV || !(0, Bd.j)(TT) || (0, gx.d)()) return !1;
                if (!(0, Qw.n)()) return Qw.w && (TT.message += xm), !1;
                return (0, Qw.C)(), (0, pd.reportGlOpenReload)(TT.message), Ym(), Gm(`the renderer couldn't open (${TT.message})`), !0
              }(aw) || TT.crash(iY, aw), !1
            }(function(TT, wT) {
              const NT = TT,
                {
                  requestCapture: dT,
                  takeCapture: yT
                } = NT;
              if ("function" !== typeof dT || "function" !== typeof yT) return;
              const rT = {
                request() {
                  dT.call(NT, wT)
                },
                take() {
                  var TT;
                  return null !== (TT = yT.call(NT)) && void 0 !== TT ? TT : null
                }
              };
              window[nx] = rT
            })(wT, GT), NV = GT, vo = !0;
            const WT = performance.now();
            return Oo.boundAtMs = null !== (xT = (0, gx.M)()) && void 0 !== xT ? xT : WT, Oo.indirectHangs = (0, gx.F)(), Oo.restoresSkipped = (0, gx.O)(), console.info(`${LY} ${dT} renderer bound at ${Math.round(WT)} ms`), !TT.isStopped
          }(OT, nT, aT, WT, RT, DT)) return null;
        null !== WT && null !== MT && (rV = new Jy(MT, DT !== AT, {
          runMid: TT => aV || No ? HN.Pb.Refused : OT.renderMid(TT),
          midRefusal: TT => aV || No ? IG : OT.midRefusal(TT),
          inGame: () => jV && Qm() && km()
        }));
        if (null !== WT) {
          var kw, Xw, Uw;
          (0, Zw.v)(WT);
          const TT = function(TT, wT, NT) {
            return {
              canvas: wT,
              maxTextureSize: Xx,
              Ch: NT,
              resize: (TT, wT, NT) => {
                (0, Vy.u)(HN.sb.Resize, 0, TT / NT, wT / NT, (0, Vy.i)(NT))
              },
              restoreSize: () => {
                const wT = (0, sN.l)(TT);
                null !== wT && (0, Vy.u)(HN.sb.Resize, 0, wT.cssWidth, wT.cssHeight, (0, Vy.i)(wT.renderScale))
              },
              onFrameDrawn: TT => (Ux.add(TT), () => {
                Ux.delete(TT)
              })
            }
          }(AT, DT, (() => !OT.isStopped && Qm()));
          Jo = TT, NT.e(260).then((() => NT(37190))).then((wT => {
            let {
              devTools: NT
            } = wT;
            OT.isStopped || NT.setHost(bx(TT))
          }), (TT => {
            console.warn(`${LY} the developer tools didn't load: no captures this session`, TT)
          }));
          const wT = "webgpu" === WT && null !== (kw = null === hT || void 0 === hT || null === (Xw = hT.adapter) || void 0 === Xw ? void 0 : Xw.vendor) && void 0 !== kw ? kw : null;
          dV = {
            backend: WT,
            canvas: DT,
            element: AT,
            fallbackReason: null !== (Uw = null === hT || void 0 === hT ? void 0 : hT.reason) && void 0 !== Uw ? Uw : null,
            adapterVendor: wT
          }, um();
          try {
            (0, Yr.w)(WT, DT, wT)
          } catch (aw) {
            (0, Yr.y)(), console.error(`${LY} the quality steps didn't start`, aw)
          }
        }
        const {
          storagePullBreaks: lw,
          splitPassBreaks: bw
        } = await RT;
        bw && console.warn(`${LY} split_pass_breaks on: Windows Adreno 7xx (N-103) or ?sceneDepth=off`);
        const gw = function(TT, wT, NT) {
          var dT;
          const yT = null !== (dT = null === TT || void 0 === TT ? void 0 : TT.reason) && void 0 !== dT ? dT : "none";
          return vx.has(yT) ? {
            messageKey: wT ? "shaderPack:failedWebGpuDisabledUntilRestart" : "shaderPack:failedNoWebGpu",
            noAdapter: !0
          } : "not_requested" === yT && "override" === (null === TT || void 0 === TT ? void 0 : TT.source) ? {
            messageKey: "shaderPack:failedRendererOverride",
            noAdapter: !1
          } : {
            messageKey: Jx.has(yT) && !NT ? "shaderPack:failedWebGpuOff" : "shaderPack:failedNoWebGpu",
            noAdapter: !1
          }
        }(hT, (0, SN.n)(), (0, DN.b)());
        if ((0, Ly.o)("webgpuloss")) {
          var ew, Lw;
          const TT = {
            backend: WT,
            reason: null !== (ew = null === hT || void 0 === hT ? void 0 : hT.reason) && void 0 !== ew ? ew : null,
            source: null !== (Lw = null === hT || void 0 === hT ? void 0 : hT.source) && void 0 !== Lw ? Lw : null,
            storagePullBreaks: lw,
            noWebGpu: gw.messageKey
          };
          (0, tx.d)((wT => {
            wT.noteWasmPick(TT)
          }))
        }
        const Kw = "webgpu" === WT;
        if (pG = (0, Dw.e)(Kw ? OT : null, Kw && null !== (xT = null === (YT = dG) || void 0 === YT ? void 0 : YT.pagePreviews().zm) && void 0 !== xT ? xT : null, gw, Bm), aV) return null;
        if (dw.reserveAtJoin((0, Zr.k)(null !== IT && void 0 !== IT ? IT : jd.i)), OT.isStopped) return null;
        const jw = function() {
            const TT = (0, ax.h)();
            return null === TT ? null : new px(TT)
          }(),
          Pw = TT => {
            var wT, NT;
            if (rG === OT) {
              if (QG = performance.now(), HG = !1, null !== jw && void 0 !== jw && jw.skips(TT, km())) return yo++, void requestAnimationFrame(Pw);
              if (null === (wT = rV) || void 0 === wT || wT.animationFrame(TT), null !== yV) try {
                yV.animationFrame(TT)
              } catch (aw) {
                Xm(aw)
              }
              if (function(TT, wT) {
                  return wT && !aV && !No && Hm() && Qm() && TT.framePaces(performance.now())
                }(OT, jV)) {
                var dT;
                if (yo++, MV.animationFrame(QG, "paced", jV), OT.writePendingInput(), (0, QT.e)(TT, im), fm(!1, TT), null !== yV) try {
                  yV.framePaced()
                } catch (aw) {
                  Xm(aw)
                }
                return null === (dT = rV) || void 0 === dT || dT.afterAnimationFrame(TT, "paced", QG), void requestAnimationFrame(Pw)
              }
              Em(OT, jV, "budget", !0, "animationFrame") && (MV.animationFrame(QG, OT.lastFrameKind, jV), (0, uN.i)(OT.lastFrameKind) && Qm() && (0, QT.e)(TT, im), fm(jV && gV, TT), EV.frame(OT.lastFrameKind, jV && Qm(), TT), iV.frame(OT.lastFrameKind, jV && Qm()), (0, uN.c)(OT.lastFrameKind) && SN.I.drew(), hW(OT), dw.afterFrame(), null === (NT = rV) || void 0 === NT || NT.afterAnimationFrame(TT, OT.lastFrameKind, QG), requestAnimationFrame(Pw))
            }
          },
          zw = () => {
            requestAnimationFrame(Pw), OT.warmBeforeJoin((0, er.c)(null), Rd.n.Home)
          };
        ! function(TT, wT) {
          return function(TT, wT, NT) {
            return "after_answer" === NT && TT && "webgpu" !== wT
          }(TT, wT, rN.c.wasm_boot_after_matchmake_v1)
        }(KV, WT) ? zw(): (0, dN.j)(IY).then((() => {
          aV || OT.isStopped || zw()
        }));
        0 === CV && function(TT) {
          if (TT.has("inputLog") && (0, Rr.g)((TT => {
              let {
                action: wT,
                down: NT,
                press: dT
              } = TT;
              console.info(`${Ar} input ${wT} ${NT?"down":"up"} press ${dT} at ${performance.now().toFixed(1)}`)
            })), TT.has("inputDump")) {
            const TT = [];
            Mr = TT, Object.assign(window, {
              bloxdInputDump: () => TT.join("\n")
            })
          }
        }(new URLSearchParams(window.location.search));
        return LG = function(TT) {
          let wT = null;
          const NT = () => {
              null !== wT && (clearInterval(wT), wT = null)
            },
            dT = () => {
              document.hidden ? wT ??= setInterval((() => {
                bW(TT) || NT()
              }), OY) : NT()
            };
          return document.addEventListener("visibilitychange", dT), dT(), () => {
            NT(), document.removeEventListener("visibilitychange", dT)
          }
        }(OT), OT
      })(TT).then((TT => {
        var NT;
        (wT(VG), RG(null !== TT), null !== TT ? (XT = performance.now(), PT("ok"), uV.reach("core_ready", performance.now())) : (jT(), uV.done()), WG(TT), null === TT) ? null === (NT = dG) || void 0 === NT || NT.pagePreviews().endSession(null === (0, nw.s)()): JG("booted")
      }), (TT => {
        wT(VG), RG(!1), jT(), uV.done(), WG(null), GW({
          site: cY,
          error: TT,
          header: null
        }, VG)
      }))
    }

    function dh() {
      const TT = hG;
      null !== TT && IV().then((wT => {
        let {
          pageBuiltInAnimationPack: NT
        } = wT;
        NT().provide(TT)
      }), (TT => {
        console.warn(`${LY} the built-in animation pack's chunk did not load: lifeforms stay in their rest pose`, TT)
      }))
    }
    const yh = new class {
      constructor(TT) {
        this.deps = TT, this.latest = 0, this.held = null
      }
      forgetInstance() {
        this.latest++, this.held = null
      }
      apply(TT, wT) {
        return this.load(TT, wT, 0)
      }
      async load(TT, wT, NT) {
        var dT;
        const yT = ++this.latest,
          rT = this.deps.compiler;
        if (void 0 === wT || null === wT || "object" !== typeof wT || 0 === Object.keys(wT).length || null === rT) return this.drop(TT), !1;
        if ((null === (dT = this.held) || void 0 === dT ? void 0 : dT.module) === TT && (0, Gd.sd)(this.held.files, wT)) return !1;
        try {
          const [NT, dT] = await Promise.all([rT(), this.deps.builtIns()]);
          if (yT !== this.latest) return !1;
          const xT = await NT(wT, md, {
            builtIns: dT
          });
          if (yT !== this.latest) return !1;
          const YT = this.call(TT, xT);
          if (void 0 === YT) throw new hd("the compiled animations didn't read against the built-in pack");
          return this.held = {
              module: TT,
              files: wT
            },
            function(TT) {
              for (let wT = 0; wT + 2 < TT.length; wT += 3) {
                ("error" === TT[wT] ? console.error : console.warn)(`Animation for the texture pack: ${TT[wT+1]}: ${TT[wT+2]}`)
              }
            }(YT), !0
        } catch (YT) {
          var xT;
          if (yT !== this.latest) return !1;
          this.drop(TT), 0 === NT && this.deps.warn("the texture pack's animations didn't load: lifeforms play the built-in ones", YT);
          const dT = (null !== (xT = this.deps.retryAfterMs) && void 0 !== xT ? xT : Vd)[NT];
          return void 0 === dT || YT instanceof hd || (0, od.g)(TT) || setTimeout((() => {
            yT === this.latest && this.load(TT, wT, NT + 1)
          }), dT), !1
        }
      }
      call(TT, wT) {
        try {
          return TT.m_(wT)
        } catch (NT) {
          throw (0, od.j)(TT, NT), NT
        }
      }
      clear(TT) {
        this.latest++, this.drop(TT)
      }
      drop(TT) {
        const wT = this.held;
        if (this.held = null, (null === wT || void 0 === wT ? void 0 : wT.module) === TT && !(0, od.g)(TT)) try {
          this.call(TT, null)
        } catch {}
      }
    }({
      compiler: yd.b,
      builtIns: async () => {
        const {
          pageBuiltInAnimationPack: TT
        } = await IV();
        return TT().whenSet()
      },
      warn: Bm
    });
    async function rh(TT, wT) {
      let dT = !1;
      await xh({
        matchmake: async () => {
          const {
            guestJoinTarget: yT,
            guestJoinWithPack: rT
          } = await NT.e(149).then((() => NT(54355)));
          return dT ? yT(TT, wT, Sm()) : (dT = !0, rT(TT, wT, (wT => Am(TT, wT)), Sm))
        },
        onFailure: TT => {
          (0, pd.showJoinFailure)(TT, VG)
        },
        rejoin: bh,
        invalidateTrafficCode: gh
      })
    }
    async function xh(TT) {
      var wT;
      let {
        matchmake: NT,
        onFailure: yT,
        rejoin: rT,
        invalidateTrafficCode: xT,
        pageReady: YT,
        signal: GT
      } = TT;
      const oT = () => !0 === (null === GT || void 0 === GT ? void 0 : GT.aborted);
      let VT;
      null === (wT = OV) || void 0 === wT || wT.cancel();
      const hT = Gx.e.rejoinHold();
      So = null, pm(), (0, Qd.g)();
      const mT = (0, Zd.ab)("wasm", SW);
      let WT = !1,
        BT = performance.now();
      try {
        if (!await SG) return {
          kind: "stopped"
        };
        if (oT()) return {
          kind: "Vd"
        };
        tV().catch((() => {}));
        let TT = await NT();
        var RT, ST;
        if (BT = performance.now(), !oT()) RW(null !== (RT = null === (ST = TT.target.session) || void 0 === ST ? void 0 : ST.gameNameWithVariation) && void 0 !== RT ? RT : null);
        const wT = () => performance.now() - TT.matchedAt <= TT.freshMs,
          dT = Gh(TT.target).catch((() => {}));
        if (wT() && !oT() && (VT = new zr(TT.target, {
            signal: GT
          })), oT()) {
          if (JV) return {
            kind: "Vd"
          }
        } else YW();
        const yT = performance.now();
        let xT = () => {};
        oT() || (xT = function(TT, wT) {
          zT(), TT || gT || null !== bT && "ok" !== bT || (gT = !0, (0, FT.I)("wasm_boot_wait", performance.now(), `${lT}:${wT()}:${(0,DT.m)()}`)), ET++;
          let NT = !1;
          return () => {
            NT || (NT = !0, ET--)
          }
        }(mG, vw.m), null === GT || void 0 === GT || GT.addEventListener("abort", xT, {
          once: !0
        }));
        const hT = await FG;
        if (xT(), null === GT || void 0 === GT || GT.removeEventListener("abort", xT), null === hT) return {
          kind: "stopped"
        };
        var AT;
        if (function(TT) {
            var wT, NT;
            if (MT.c.markGameEngineConstructed(), UT) return;
            UT = !0;
            const dT = Math.max(TT, null !== (wT = fT) && void 0 !== wT ? wT : TT);
            (0, uT.f)("ready", Math.max(0, (null !== (NT = kT) && void 0 !== NT ? NT : dT) - dT) / 1e3)
          }(yT), oT() || (null !== kT && null !== XT ? (0, FT.I)("wasm_core_ready", XT) : console.warn("[bloxd-wasm-client] a join found the core before boot marked its steps"), TT.target.session && XG(TT.target.session.gameNameWithVariation)), await dT, !wT() && !oT()) null === (AT = VT) || void 0 === AT || AT.rematched(), TT = await NT(), BT = performance.now();
        if (oT()) return {
          kind: "Vd"
        };
        const mT = await async function(TT) {
          var wT, NT, dT;
          let {
            signal: yT,
            rejoin: rT = null,
            early: xT,
            pageReady: YT
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (null !== yT && void 0 !== yT && yT.aborted) throw new DOMException("the join was left", "AbortError");
          const GT = (oT = io, VT = performance.now(), null !== oT && VT - oT < lr);
          var oT, VT;
          io = null;
          const hT = new AbortController,
            mT = null !== (wT = null === (NT = TT.session) || void 0 === NT ? void 0 : NT.gameNameWithVariation) && void 0 !== wT ? wT : null;
          RW(mT), mh({
            controller: hT,
            game: mT
          }), co = null, null === (dT = qo) || void 0 === dT || dT.abort(), qo = null, so = !1, ao = null, po.clear();
          const WT = () => {
            (0, oN.i)(hT, (0, oN.d)(yT))
          };
          null === yT || void 0 === yT || yT.addEventListener("abort", WT, {
            once: !0
          }), YW();
          try {
            var BT, RT, ST, AT, DT, MT, uT;
            const wT = await FG;
            if (null === wT || wT.isStopped || aV) throw new Error("no core is running to join a game with");
            if (wT.warmBeforeJoin((0, er.c)(null !== (BT = null === (RT = TT.session) || void 0 === RT ? void 0 : RT.gameNameWithVariation) && void 0 !== BT ? BT : null), Rd.n.Play), TT.session && null !== pG) {
              const wT = await Vh(pG.join(TT.session.gameNameWithVariation), hT.signal);
              if ((0, Ly.o)("webgpuloss")) {
                const NT = TT.session.gameNameWithVariation,
                  dT = pG.couldntRunInJoinedGame();
                (0, tx.d)((TT => TT.noteWasmJoin(NT, wT, dT)))
              }
              if (null !== wT) throw new Dw.b(wT)
            } else null !== pG && await Vh(pG.joinWithoutGame(), hT.signal);
            const [, , , {
              joinRoom: NT
            }] = await Vh((0, yN.b)(Promise.all([(0, HT.m)(wT), Gh(TT), null === YT || void 0 === YT ? void 0 : YT(), tV()]), hT.signal), hT.signal), dT = TT.session, yT = dT ? {
              ...Eh,
              attachSocket: wT => {
                const NT = zh(wT, TT.endpoint);
                var yT;
                null !== NT && (Mo = {
                  conn: NT,
                  info: dT
                }, null === (yT = uo) || void 0 === yT || yT(dT.playerDbId));
                return NT
              }
            } : Eh, oT = (0, yN.f)(hT.signal), VT = {
              ...yT,
              attachSocket: TT => (oT(), yT.attachSocket(TT))
            }, mT = await NT(VT, TT, {
              signal: hT.signal,
              early: xT
            }).finally(oT).catch((TT => {
              throw function(TT) {
                if (!(TT instanceof Vw.d)) return TT;
                if ("roomError" === TT.stage && null !== ao) return Yh(new Vw.d(TT.message, TT.stage, TT.code, ao), TT);
                const wT = "closed" === TT.stage && null !== Ko ? po.get(Ko.conn) : void 0;
                return void 0 === wT ? TT : Yh(new Vw.d(TT.message, TT.stage, wT.code, null, TT.socketOpened), TT)
              }(TT)
            }));
            if (Ro !== hT) throw mT.leave(), new DOMException("the join was left", "AbortError");
            Ah(mT), Fx().join(), null === (ST = UG) || void 0 === ST || ST.newGame();
            const WT = function(TT, wT) {
              var NT, dT;
              const {
                session: yT
              } = TT, rT = void 0 === yT ? TT.joinOptions.lobbyName : yT.lobbyName;
              return {
                endpoint: TT.endpoint,
                game: null !== (NT = null === yT || void 0 === yT ? void 0 : yT.gameNameWithVariation) && void 0 !== NT ? NT : TT.roomName,
                lobby: String(null !== rT && void 0 !== rT ? rT : null),
                sessionId: wT,
                postCookies: null !== (dT = TT.postCookies) && void 0 !== dT ? dT : null
              }
            }(TT, mT.seat.sessionId);
            Fo.set(mT, WT), jr(WT);
            const fT = performance.now(),
              kT = {
                conn: mT.conn,
                rejoin: rT,
                game: null !== (AT = null === (DT = TT.session) || void 0 === DT ? void 0 : DT.gameNameWithVariation) && void 0 !== AT ? AT : "",
                joinedAt: fT,
                rejoinedAt: GT ? fT : null,
                overflow: null
              };
            fo = kT,
              function(TT, wT) {
                Ch();
                const NT = {
                  endpoint: wT,
                  roomId: TT.seat.room.roomId,
                  heldConn: 0,
                  dropCode: 0,
                  pendingHold: null,
                  resume: new Ed({
                    reconnect: (TT, wT, dT) => async function(TT, wT, NT, dT) {
                      const {
                        roomId: yT,
                        roomToken: rT
                      } = Ih(TT, wT), xT = rG;
                      if (null === xT || xT.isStopped || aV) throw new Error("no core is running to resume the game on");
                      const {
                        resumeRoom: YT
                      } = await Vh(tV(), NT), GT = {
                        ...Eh,
                        attachSocket: wT => ko !== TT || 0 === TT.heldConn ? (wT.close(), null) : zh(wT, TT.endpoint, !0)
                      };
                      return YT(GT, TT.endpoint, yT, rT, {
                        signal: NT,
                        onAttached: dT
                      })
                    }(NT, TT, wT, dT),
                    releaseSeat: TT => {
                      !async function(TT, wT) {
                        const {
                          roomId: NT,
                          roomToken: dT
                        } = Ih(TT, wT);
                        try {
                          const {
                            leaveHeldSeat: wT
                          } = await tV();
                          await wT(TT.endpoint, NT, dT)
                        } catch (yT) {
                          console.warn(`${LY} the held seat of a game left while it reconnected couldn't be released`, yT)
                        }
                      }(NT, TT)
                    },
                    isLive: () => ko === NT && null !== fo && !aV,
                    gJ: TT => {
                      Eo = TT, Oh()
                    },
                    onReconnected: TT => {
                      ! function(TT) {
                        const wT = Bo;
                        if (null !== wT && wT !== TT) {
                          const NT = Fo.get(wT);
                          void 0 !== NT && Fo.set(TT, NT), UV === wT && (UV = TT),
                            function(TT, wT) {
                              KN === TT && (KN = wT)
                            }(wT, TT), wT.detach()
                        }
                        Ah(TT)
                      }(TT)
                    },
                    onGaveUp: (TT, wT) => {
                      ! function(TT, wT, NT) {
                        var dT, yT;
                        console.warn(`${LY} gave up reconnecting (${NT.reason}, ${NT.attempts} attempts)`, NT.lastError), (0, pd.reportReconnectGaveUp)(NT, VG);
                        const rT = null !== (dT = null === (yT = fo) || void 0 === yT ? void 0 : yT.rejoin) && void 0 !== dT ? dT : null;
                        Zh(TT, "gaveUp"), Mh();
                        const xT = {
                          code: TT.dropCode,
                          name: null,
                          reason: pY,
                          canReconnect: !wT,
                          automaticallyReconnect: !1,
                          requiresRefresh: !1
                        };
                        Lh(xT, wT ? null : rT, !1, {
                          reasonKey: nY,
                          canPlayAgain: wT
                        })
                      }(NT, TT, wT)
                    }
                  })
                };
                ko = NT, null !== Xo && Xo.conn === TT.conn && NT.resume.onInitialInfo(Xo)
              }(mT, TT.endpoint), performance.mark(qx.c), null === (MT = YV) || void 0 === MT || MT.joined(), null === (uT = GV) || void 0 === uT || uT.joined(), (0, FT.I)("wasm_joined", fT), uV.reach("joined", fT), wT.warmBeforeJoin(new Uint32Array, Rd.n.Joined), setTimeout((() => {
                Bo === mT && (0, FT.u)()
              }), 0), dh(), console.info(`${LY} joined ${TT.roomName} as ${mT.seat.sessionId} at ${Math.round(performance.now())} ms`);
            const XT = co;
            co = null, null !== XT && kh(kT, XT.mask, XT.frames);
            const UT = po.get(mT.conn);
            return po.clear(), void 0 !== UT && (Ah(null), eh(mT.conn, UT.code, UT.reason)), mT
          } finally {
            var fT;
            null === yT || void 0 === yT || yT.removeEventListener("abort", WT), Ro === hT && Sh(Bo, null), (null === (fT = Ko) || void 0 === fT ? void 0 : fT.join) === hT && (Ko = null)
          }
        }(TT.target, {
          signal: GT,
          rejoin: rT(TT.target),
          early: VT,
          pageReady: YT
        });
        return WT = !0, {
          kind: "joined",
          game: mT
        }
      } catch (LT) {
        if (LT instanceof DOMException && "AbortError" === LT.name || oT()) return {
          kind: "Vd"
        };
        if (aV) return {
          kind: "stopped"
        };
        if (so && (so = !1, await xT().catch((TT => {
            console.warn(`${LY} the cached traffic code could not be dropped`, TT)
          }))), !JV && null === await FG) return {
          kind: "stopped"
        };
        if (LT instanceof Dw.b) return yT(LT, performance.now() - BT), {
          kind: "failed",
          error: LT,
          reloading: !1
        };
        const TT = LT instanceof Vw.d && LT.code === dT.c.outdatedVersion.code,
          wT = () => null === Bo,
          NT = await eW({
            site: pd.JOIN_SITE,
            error: LT,
            outdated: TT
          }, (() => {
            yT(LT, performance.now() - BT)
          }), {
            stillWanted: wT
          });
        return {
          kind: "failed",
          error: LT,
          reloading: NT
        }
      } finally {
        var eT;
        WT || mT.end(), Gx.e.releaseHold(hT);
        const TT = null === (eT = VT) || void 0 === eT ? void 0 : eT.release();
        TT && (0, pd.reportUnusedSeat)(TT, VG)
      }
    }

    function Yh(TT, wT) {
      return TT.stack = wT.stack, TT
    }

    function Gh(TT) {
      return TT.session ? kG.forJoin(TT.session.gameNameWithVariation) : Promise.resolve()
    }

    function oh(TT, wT) {
      kG.ahead(TT, wT)
    }

    function Vh(TT, wT) {
      return (0, oN.p)(wT), new Promise(((NT, dT) => {
        const yT = () => {
          dT((0, oN.d)(wT))
        };
        wT.addEventListener("abort", yT, {
          once: !0
        }), TT.then((TT => {
          wT.removeEventListener("abort", yT), NT(TT)
        }), (TT => {
          wT.removeEventListener("abort", yT), dT(TT)
        }))
      }))
    }

    function hh() {
      mh(null, arguments.length > 0 && void 0 !== arguments[0] && arguments[0])
    }

    function mh(TT) {
      var wT, NT, dT;
      let yT = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      var rT;
      (jm(null === TT ? "left" : "replaced"), null === TT && uV.done(), null === (wT = GV) || void 0 === wT || wT.left(), function() {
        const TT = ko;
        null !== TT && Zh(TT, "left")
      }(), null === DG || DG.left) || (DG.left = !0, null === (rT = (0, HT.k)()) || void 0 === rT || rT.socketLeft(), (0, WT.t)({
        websocketUrl: null
      }));
      Ro && (0, oN.i)(Ro, new DOMException("the join was left", "AbortError")), Mh(null !== TT), null === (NT = pG) || void 0 === NT || NT.leave();
      const xT = Bo;
      null !== TT && Gx.e.setGame(TT.game), Sh(null, null !== (dT = null === TT || void 0 === TT ? void 0 : TT.controller) && void 0 !== dT ? dT : null), Fx().leave(yT), null === xT || void 0 === xT || xT.leave(), null === TT && (Fh = !0, Rh()), Dh(0), (0, NN.d)()
    }

    function Wh() {
      return null !== rG && 0 !== (rG.headerWord(Td.O.LoadSteps) & Td.$.PlayerBound) && Hm() && !EV.isShown()
    }

    function Bh() {
      let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
      const wT = performance.now();
      return (0, fd.n)(TT, wT - jo, wT - Po)
    }
    let Fh = !1;

    function Rh() {
      const TT = rG;
      !Fh || No || jV || (Fh = !1, aV || null === TT || TT.isStopped || TT.releaseLeftGame())
    }

    function Sh(TT, wT) {
      null !== wT && wT !== Ro && (eV = document.hidden), null === TT ? LV.end() : null === Bo && LV.join(Wh), Bo = TT, Ro = wT, lV.joined(TT), null === Bo && null === Ro || (Fh = !1), null === Bo && null === Ro && Gx.e.setGame(void 0)
    }

    function Ah(TT) {
      Sh(TT, Ro)
    }

    function Dh(TT) {
      const wT = rG;
      return null !== tY && !aV && null !== wT && !wT.isStopped && (!!tY(Vw.i, 0, (0, Vw.C)(TT)) && (Yo = !0, 0 === TT || No || Em(wT, !1, "all"), !0))
    }

    function Mh() {
      var TT, wT;
      arguments.length > 0 && void 0 !== arguments[0] && arguments[0] || (0, Zd.g)();
      const NT = null !== (TT = null === (wT = fo) || void 0 === wT ? void 0 : wT.overflow) && void 0 !== TT ? TT : null;
      fo = null, null !== NT && (0, pd.reportEventOverflow)(NT, VG)
    }

    function uh() {
      null !== Bo || null !== Ro ? hh(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) : sh()
    }

    function fh(TT, wT) {
      console.warn(`${LY} the event buffer refused records in ${wT} frames (categories ${TT})`), aV || (null !== fo ? kh(fo, TT, wT) : null !== Ro && function(TT, wT, NT) {
        var dT;
        const yT = function(TT, wT) {
          return null === TT ? "drop" : TT.activated ? "keep" : 0 !== (wT & Td.C.NetSession) ? "fail" : "drop"
        }((null === (dT = Ko) || void 0 === dT ? void 0 : dT.join) === TT ? Ko : null, wT);
        "keep" === yT ? co = {
          mask: wT,
          frames: NT
        } : "fail" === yT && (0, oN.i)(TT, new Error("the join's net session was lost to an event overflow"))
      }(Ro, TT, wT))
    }

    function kh(TT, wT, NT) {
      const dT = TT.overflow ??= {
        frames: 0,
        acks: 0,
        mask: 0,
        outcome: null
      };
      dT.frames += NT, dT.acks++, dT.mask |= wT;
      const yT = function(TT, wT, NT) {
        if (0 === (TT & Td.C.NetSession)) return "none";
        const dT = null !== wT.rejoinedAt && NT - wT.rejoinedAt < br;
        return null === wT.rejoin || dT ? "fail" : "rejoin"
      }(wT, TT, performance.now());
      "none" !== yT && queueMicrotask((() => {
        if (fo !== TT) return;
        const wT = "rejoin" === yT && Bh();
        dT.outcome = wT ? "rejoined" : "failed", Lh(function(TT, wT) {
          return {
            code: 0,
            name: "eventOverflow",
            reason: "Your game fell behind the server.",
            canReconnect: TT,
            automaticallyReconnect: wT,
            requiresRefresh: !1
          }
        }(null !== TT.rejoin, wT), TT.rejoin, wT), hh(), wT && (io = performance.now())
      }))
    }

    function Xh() {
      KV && function(TT, wT) {
        let {
          mesh: NT,
          worldgen: dT,
          modelPool: yT
        } = TT;
        "landingPage" === wT ? (null === NT || void 0 === NT || NT.stopWorkers(), null === dT || void 0 === dT || dT.stopWorker(), null === yT || void 0 === yT || yT.stopWorkers()) : ((0, uw.e)(wT) || "inGame" === wT) && (null === NT || void 0 === NT || NT.restartWorkers(), null === yT || void 0 === yT || yT.startWorkers())
      }({
        mesh: UG,
        worldgen: uG,
        modelPool: KG
      }, uw.b.get("gameState"))
    }

    function Uh(TT) {
      jV = TT, PV && lh(PV, TT), Rh()
    }

    function lh(TT, wT) {
      TT.style.visibility = wT ? "visible" : "hidden"
    }

    function bh(TT) {
      var wT;
      const NT = TT.roomName,
        dT = null !== (wT = TT.joinOptions.lobbyName) && void 0 !== wT ? wT : null;
      return () => {
        rh(NT, dT)
      }
    }

    function gh() {
      return NT.e(149).then((() => NT(54355))).then((TT => {
        let {
          invalidateGuestTrafficCode: wT
        } = TT;
        return wT()
      })).catch((TT => {
        console.warn(`${LY} the cached traffic code could not be dropped`, TT)
      }))
    }

    function eh(TT, wT, NT) {
      var yT, rT, xT;
      let YT = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      if (aV) return;
      if ((null === (yT = fo) || void 0 === yT ? void 0 : yT.conn) !== TT) return void(null !== Ro && po.set(TT, {
        code: wT,
        reason: NT
      }));
      jm("lost");
      const GT = (null === (rT = UV) || void 0 === rT ? void 0 : rT.conn) !== TT,
        {
          rejoin: oT,
          game: VT,
          joinedAt: hT
        } = fo;
      Mh(), Ch();
      const mT = (0, Gw.c)(wT, (0, Lr.i)(TT));
      if (console.info(`${LY} the game's connection closed with code ${wT} (${null!==(xT=mT.name)&&void 0!==xT?xT:"unrecognised"})`), wT === dT.c.gameOrPluginKick.code || YT || (0, pd.reportDisconnect)(mT, VG, {
          closeReason: NT,
          sinceJoinedMs: performance.now() - hT,
          game: VT
        }), mT.requiresRefresh) {
        const TT = "outdatedVersion" === mT.name,
          NT = new Error(`the game's connection closed with code ${wT}`),
          dT = () => null === fo && null === Ro;
        return void eW({
          site: pd.JOIN_SITE,
          error: NT,
          outdated: TT
        }, (() => {
          dT() && Lh(mT, null, !1)
        }), {
          stillWanted: dT
        })
      }
      const WT = mT.canReconnect ? oT : null,
        BT = null !== WT && (mT.automaticallyReconnect || GT && eV && "inactivity" === mT.name) && Bh(wT);
      Lh(mT, WT, BT)
    }

    function Lh(TT, wT, NT) {
      var yT;
      let rT = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {
        reasonKey: null,
        canPlayAgain: !1
      };
      if (sV) return;
      Gx.e.unwantedLeave(NT && null !== wT && 0 === zo.size), null === (yT = qo) || void 0 === yT || yT.abort();
      const xT = new AbortController;
      qo = xT;
      const YT = null === wT ? null : () => {
        xT.signal.aborted || (xT.abort(), wT())
      };
      if (NT && null !== YT) {
        const wT = TT.code === dT.c.roomOutOfMemory.code;
        jo = performance.now(), wT && (Po = jo);
        const NT = new qN.e(fd.d, (() => {
          jo = performance.now(), wT && (Po = jo), YT()
        }));
        xT.signal.addEventListener("abort", (() => {
          NT.stop()
        }))
      }
      const GT = {
        code: TT.code,
        name: TT.name,
        reason: TT.reason,
        reasonKey: rT.reasonKey,
        reconnect: YT,
        reconnecting: NT,
        requiresRefresh: TT.requiresRefresh,
        canPlayAgain: rT.canPlayAgain
      };
      if (zo.size > 0)
        for (const dT of [...zo]) try {
          dT(GT)
        } catch (oT) {
          console.error(`${LY} an unwanted-leave listener threw`, oT)
        } else qw((0, iw.i)(TT, null !== YT, NT), xT.signal).then((wT => {
          wT && (null !== YT ? YT() : TT.requiresRefresh && (0, Mw.h)())
        }))
    }
    const Eh = {
      attachSocket: TT => zh(TT),
      onConnection: TT => (no.add(TT), () => {
        no.delete(TT)
      }),
      sendRaw: (TT, wT) => {
        const NT = DG;
        return null !== NT && NT.conn === TT && NW(NT, wT)
      },
      leaveRoom: Dh,
      closeSocket: TT => {
        var wT;
        (null === (wT = DG) || void 0 === wT ? void 0 : wT.conn) === TT && sh()
      },
      flushNet: ah
    };

    function ih(TT) {
      var wT;
      let {
        aux: NT,
        payload: dT
      } = TT;
      null === (wT = rG) || void 0 === wT || wT.queueOptions(NT, dT)
    }

    function ch(TT, wT) {
      ih(function(TT, wT) {
        return jx = TT ? {
          preventMovement: wT
        } : null, TT ? Px(wT) : {
          aux: HN.mc.AdEnd,
          payload: Kx
        }
      }(TT, wT))
    }

    function Kh(TT) {
      var wT;
      ho = TT, null === (wT = rG) || void 0 === wT || wT.setUiPrefs(TT)
    }

    function jh(TT, wT) {
      oG.setMaster(TT, wT)
    }

    function Ph(TT) {
      var wT;
      mo = TT, null === (wT = rG) || void 0 === wT || wT.setEnvPrefs(TT)
    }

    function qh(TT) {
      var wT;
      Wo = TT, null === (wT = rG) || void 0 === wT || wT.setLookPrefs(TT)
    }

    function zh(TT) {
      var wT;
      let NT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new URL(TT.url).origin,
        dT = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      if (TT.readyState === WebSocket.CLOSING || TT.readyState === WebSocket.CLOSED) return console.warn(`${LY} a closing or closed socket can't be attached`), null;
      const yT = rG;
      if (!yT || yT.isStopped) return console.warn(`${LY} no core is running to attach a socket to`), TT.close(), null;
      if (null === (0, HT.k)()) return console.warn(`${LY} the game has not started to attach a socket to`), TT.close(), null;
      if (CG > HN.r) return console.warn(`${LY} this core has attached all the sockets it can; reload to play on`), TT.close(), null;
      if (Yo && !No && (Em(yT, !1, "all"), yT.isStopped || aV)) return TT.close(), null;
      sh();
      const rT = CG++;
      if (!Tm(yT, "open", rT, dT ? HN.ic.Resume : 0)) return TT.close(), null;
      dT || wN.b.reset(), Ko = null === Ro ? null : {
        join: Ro,
        conn: rT,
        activated: !1
      }, TT.binaryType = "arraybuffer";
      const xT = new cd((() => {
          ! function(TT, wT) {
            if (DG !== wT || TT.isStopped || null === vh(wT, sY)) return;
            wT.detach(), DG = null, nh(TT, wT, sY, "", !0), wT.ws.close()
          }(yT, YT)
        })),
        YT = {
          ws: TT,
          conn: rT,
          pending: [],
          pendingBytes: 0,
          left: !1,
          resume: dT,
          token: null,
          detach: () => {
            xT.dispose(), TT.removeEventListener("message", GT), TT.removeEventListener("open", oT), TT.removeEventListener("close", VT)
          }
        },
        GT = TT => {
          if (TT.data instanceof ArrayBuffer) {
            var wT;
            const NT = new Uint8Array(TT.data);
            xT.heard(), YT.token = null !== (wT = (0, Kd.d)(NT)) && void 0 !== wT ? wT : YT.token,
              function(TT, wT, NT) {
                uW(TT, (() => {
                  TT.rings.net.writeFrame(wT, NT) || TT.crash(Rd.t, `a socket frame of ${NT.byteLength} bytes did not fit the net-in ring`)
                }));
                const dT = TT.rings.net.cursor >= zY;
                !lW() && (dT || TT.netWrittenSinceFrame >= qY) && Em(TT, !1, document.hidden ? "all" : "budget");
                gW(TT)
              }(yT, rT, NT)
          }
        },
        oT = () => {
          dT || (0, FT.I)("wasm_socket_open", performance.now());
          for (const wT of YT.pending.splice(0)) TT.send(wT);
          YT.pendingBytes = 0
        },
        VT = TT => {
          if (DG === YT && yT.rings.net.cursor > 0 && Em(yT, !1, "all"), DG === YT) {
            if (YT.detach(), DG = null, nh(yT, YT, TT.code, TT.reason) || ph(yT, YT)) return;
            Tm(yT, "close", rT), Jh(rT, YT.left), eh(rT, TT.code, TT.reason)
          }
        };
      return TT.addEventListener("message", GT), TT.addEventListener("open", oT), TT.addEventListener("close", VT), DG = YT, null === (wT = (0, HT.k)()) || void 0 === wT || wT.socketAttached(rT), (0, WT.t)({
        websocketUrl: NT
      }), rT
    }

    function sh() {
      const TT = DG;
      if (!TT) return;
      const wT = rG,
        NT = TT.resume;
      NT && (ah(), DG !== TT) || (DG = null, TT.detach(), TT.ws.close(), null !== wT && (ph(wT, TT) || NT && nh(wT, TT, aY)) || (null !== wT && Tm(wT, "close", TT.conn), Jh(TT.conn, TT.left)))
    }

    function ah() {
      const TT = rG;
      null !== TT && !TT.isStopped && !aV && !No && TT.rings.net.cursor > 0 && Em(TT, !1, "all")
    }

    function ph(TT, wT) {
      var NT;
      if (!wT.resume) return !1;
      const dT = ko;
      return null !== dT && null !== wT.token && "" !== wT.token && (dT.pendingHold = {
        conn: wT.conn,
        token: `${dT.roomId}:${wT.token}`
      }), Tm(TT, "close", wT.conn), null === (NT = (0, HT.k)()) || void 0 === NT || NT.socketDetached(wT.conn), !0
    }

    function nh(TT, wT, NT) {
      let dT = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "",
        yT = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
      const rT = vh(wT, NT);
      if (null === rT) return !1;
      const {
        held: xT,
        token: YT,
        game: GT,
        joinedAt: oT
      } = rT;
      if (!Tm(TT, "close", wT.conn, HN.y.Held)) return !0;
      console.warn(`${LY} the game's connection ${yT?"went silent":`dropped with code ${NT}`}, holding it`);
      const VT = {
        closeReason: dT,
        sinceJoinedMs: performance.now() - oT,
        game: GT
      };
      return (0, pd.reportDisconnect)((0, Gw.c)(NT), VG, VT, yT ? "silent" : void 0), xT.heldConn = wT.conn, xT.dropCode = NT, xT.pendingHold = {
        conn: wT.conn,
        token: `${xT.roomId}:${YT}`
      }, No || Em(TT, !1, "all"), !0
    }

    function vh(TT, wT) {
      const NT = ko,
        yT = fo,
        rT = TT.token;
      return null === NT || null === yT || aV || TT.left || yT.conn !== TT.conn || null === rT || "" === rT ? null : (0, dT.h)(wT) && NT.resume.canHoldSeat() ? {
        held: NT,
        token: rT,
        game: yT.game,
        joinedAt: yT.joinedAt
      } : null
    }

    function Jh(TT, wT) {
      var NT;
      null === (NT = (0, HT.k)()) || void 0 === NT || NT.closeGame(TT), (0, cx.b)().close(TT), wT || (0, WT.t)({
        websocketUrl: null
      })
    }

    function Oh() {
      const TT = Eo;
      if (null === TT) return;
      const wT = (0, HT.k)();
      aV || null === wT || wT.gJ(TT) ? Eo = null : performance.now() - Go.pause >= JY && (Go.pause = performance.now(), console.warn(`${LY} the cmd ring had no room for SetPaused(${TT}): written before the next frame`))
    }

    function Ch() {
      const TT = ko;
      ko = null, null === TT || void 0 === TT || TT.resume.dispose()
    }

    function Zh(TT, wT) {
      var NT, dT;
      const {
        heldConn: yT
      } = TT, rT = TT.resume.resumingConn;
      TT.heldConn = 0, TT.pendingHold = null, ko === TT && (ko = null), "left" === wT ? TT.resume.leave() : TT.resume.dispose(), 0 === Lo || (null === (NT = DG) || void 0 === NT ? void 0 : NT.conn) !== Lo || "left" === wT && (null === (dT = Bo) || void 0 === dT ? void 0 : dT.conn) === Lo || Hh(Lo), "gaveUp" === wT && 0 !== rT && Hh(rT), 0 !== yT && "refused" !== wT && (console.info(`${LY} the game held through its drop ${"left"===wT?"was left":"is given up"}`), null === rG || rG.isStopped || Tm(rG, "close", yT), Jh(yT, !1))
    }

    function Ih(TT, wT) {
      const NT = wT.indexOf(":");
      return {
        roomId: NT < 0 ? TT.roomId : wT.slice(0, NT),
        roomToken: wT.slice(NT + 1)
      }
    }

    function th(TT) {
      (0, AT.logClientMeasurement)("join_preload", TT, {
        client: "wasm"
      })
    }

    function Qh(TT) {
      var wT;
      Xo = TT;
      const NT = TT.replayOffer && eo !== TT.conn;
      go = NT ? TT.conn : 0, Uo = NT || bo.has(TT.conn) ? 0 : TT.conn, sT.admitted(), TT.conn === Lo && (Lo = 0);
      const dT = ko;
      null !== dT && (null === (wT = fo) || void 0 === wT ? void 0 : wT.conn) === TT.conn && dT.resume.onInitialInfo(TT)
    }

    function Hh(TT) {
      var wT;
      const NT = DG;
      (null === NT || void 0 === NT ? void 0 : NT.conn) === TT && (NT.left = !0, null === (wT = (0, HT.k)()) || void 0 === wT || wT.socketLeft(), (0, WT.t)({
        websocketUrl: null
      }), Dh(TT) ? setTimeout((() => {
        DG === NT && sh()
      }), Vw.f) : sh())
    }

    function Tm(TT, wT, NT) {
      let dT = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        yT = !1;
      return uW(TT, (() => {
        const {
          net: rT
        } = TT.rings;
        yT = "open" === wT ? rT.writeOpen(NT, dT) : rT.writeClose(NT, dT), yT || TT.crash(Rd.t, `a socket ${wT} did not fit the net-in ring`)
      })), yT
    }

    function wm(TT, wT, NT) {
      let dT = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const yT = "noContext" === wT ? "noContext" : "blockedAfterLoss" === wT ? "graphicsLost" : TT;
      (0, pd.showUnsupported)(yT, "unsupported", NT, {
        ...dT,
        decline: wT
      })
    }
    const Nm = 1500;

    function dm(TT) {
      return (0, Wd.x)(TT) && (0, Wd.z)(TT)
    }
    const ym = "wasmNoContextWaited";

    function rm(TT, wT) {
      const NT = (0, Wd.z)(TT),
        dT = NT ? (0, Wd.Jb)() : "",
        yT = wT || (0, Wd.ub)(dT) ? "blockedAfterLoss" : NT ? "noContext" : "unsupported",
        rT = `No WebGPU or WebGL2, and WebGL1 lacks ${TT.missing.join(", ")}`;
      return {
        decline: yT,
        detail: "" === dT ? rT : `${rT}; ${dT}`,
        details: {
          missing: TT.missing.join(",")
        },
        retries: "unsupported" !== yT && KV
      }
    }
    const xm = "; again after a reload";

    function Ym() {
      try {
        yW()
      } catch (TT) {
        console.warn(`${LY} stopping before the reload threw`, TT)
      }
    }

    function Gm(TT) {
      console.warn(`${LY} ${TT}: reloading once more onto the wasm client`), (0, gx.r)(), (0, pd.flushCrashReports)(Mw.c).then(Mw.h, Mw.h)
    }

    function om() {
      return KV && "address" !== Qw.r.reason
    }

    function Vm(TT, wT, NT, dT) {
      return Io(TT, wT, NT, dT)
    }

    function hm() {
      null === Ho || null === rG || rG.isStopped || aV || null !== PG || null === tY || (PG = Ho(tY, Bm, Fm().follow))
    }

    function mm() {
      var TT, wT, NT;
      return null !== (TT = null === (wT = YG) || void 0 === wT || null === (NT = wT.textures) || void 0 === NT ? void 0 : NT.files()) && void 0 !== TT ? TT : null
    }

    function Wm(TT) {
      Fm().follow((wT => {
        null !== wT && Promise.all([Promise.all([NT.e(278), NT.e(60)]).then((() => NT(54416))), (0, gx.S)()]).then((TT => {
          let [{
            followPagePackFiles: NT
          }, dT] = TT;
          const yT = null === dT || (0, Wd.x)(dT) ? "webgl" : dT.backend;
          NT(wT, Yx.f, yT, (TT => {
            Yx.f.setPageFiles(TT)
          }), Bm)
        }), (wT => {
          console.warn(`${LY} the texture pack's files didn't load: the previews draw the shipped ones until the next opens`, wT), TT()
        }))
      }))
    }

    function Bm(TT, wT) {
      console.warn(`${LY} ${TT}`, wT)
    }

    function Fm() {
      return xG ??= new Cx({
        load: TT => Promise.all([NT.e(278), NT.e(76)]).then((() => NT(54418))).then((wT => {
          let {
            startPageTexturePackFeed: NT
          } = wT;
          return NT(Bm, TT)
        })),
        store: vT.e,
        Kh: TT => {
          FG.then((() => {
            (0, pd.reportTexturePackFeedLoadFailure)(TT, VG)
          }))
        }
      }), xG
    }
    const Rm = TT => Fm().follow(TT);

    function Sm() {
      return Fm().loaded()
    }
    const Am = function(TT, wT, NT) {
        let dT = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => performance.now(),
          yT = 0;
        return async function(rT, xT) {
          let YT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !0;
          const GT = ++yT,
            oT = dT() + wT,
            VT = await
          function(TT, wT) {
            let NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {};
            return new Promise((dT => {
              const yT = setTimeout((() => {
                dT(null), TT.then((TT => {
                  null !== TT && (TT.joinedWithout(), NT(TT))
                }))
              }), wT);
              TT.then((TT => {
                clearTimeout(yT), dT(TT)
              }))
            }))
          }(TT(rT), wT, (TT => {
            GT === yT && YT() && xT(TT, dT() + wT).catch((TT => {
              NT("the texture pack step after the join failed", TT)
            }))
          }));
          return null === VT ? null : xT(VT, oT)
        }
      }((TT => (0, aw.l)(TT) ? Fm().request() : Fm().forJoin()), Ox.d, Bm),
      Dm = function(TT, wT) {
        let NT = !1;
        return {
          setGamePackConfirm: TT => {
            NT = null !== TT, wT(TT)
          },
          packStep: (wT, dT, yT) => TT(wT, dT, (() => NT && yT()))
        }
      }(Am, (TT => {
        Fm().setGamePackConfirm(TT)
      }));

    function Mm(TT) {
      Dm.setGamePackConfirm(TT)
    }

    function um() {
      if (aV || null !== yV || null === TV || null === dV) return;
      const {
        backend: TT,
        canvas: wT,
        fallbackReason: NT,
        adapterVendor: dT
      } = dV, yT = TV;
      TV = null;
      try {
        yV = yT({
          backend: TT,
          canvas: wT,
          fallbackReason: NT,
          adapterVendor: dT,
          joinedGame: () => aV ? null : Bo,
          canSend: () => !aV && null !== Bo && Bo.conn === Uo,
          inGame: km,
          shaderPackReach: () => {
            var TT, wT;
            return null !== (TT = null === (wT = pG) || void 0 === wT ? void 0 : wT.reachInJoinedGame()) && void 0 !== TT ? TT : null
          },
          shaderPackImpl: () => {
            var TT, wT;
            return null !== (TT = null === (wT = pG) || void 0 === wT ? void 0 : wT.implInJoinedGame()) && void 0 !== TT ? TT : null
          },
          shaderPackSpotFrames: () => {
            var TT, wT;
            return null !== (TT = null === (wT = rG) || void 0 === wT ? void 0 : wT.shaderPackSpotFrames()) && void 0 !== TT ? TT : null
          },
          Yq: () => qG,
          msaa: () => NV > 1,
          writeCmd: (TT, wT, NT) => null !== tY && tY(TT, wT, NT),
          takeFailedMeshJobs: () => {
            var TT, wT;
            return null !== (TT = null === (wT = UG) || void 0 === wT ? void 0 : wT.takeFailedMeshJobs()) && void 0 !== TT ? TT : 0
          },
          readLoadCounts: TT => {
            var wT, NT;
            return null !== (wT = null === (NT = rG) || void 0 === NT ? void 0 : NT.readLoadCounts(TT)) && void 0 !== wT && wT
          },
          mainStalled: (TT, wT, NT, dT) => {
            (0, pd.reportMainStall)(TT, wT, NT, dT, VG)
          },
          fn: TT => {
            var wT, NT, dT;
            return null !== (wT = null === (NT = Co) || void 0 === NT || null === (dT = NT.fn) || void 0 === dT ? void 0 : dT.call(NT, TT)) && void 0 !== wT ? wT : -1
          }
        })
      } catch (rT) {
        console.error(`${LY} the frame telemetry didn't start`, rT)
      }
    }

    function fm(TT, wT) {
      try {
        var NT, dT, yT;
        const rT = vo && null !== (NT = null === (dT = rG) || void 0 === dT || null === (yT = dT.lastHeader) || void 0 === yT ? void 0 : yT.renderPending) && void 0 !== NT ? NT : 0;
        (0, Yr.h)(wT, TT, km() && !(null !== jx), rT)
      } catch (rT) {
        (0, Yr.y)(), console.error(`${LY} the quality steps stopped`, rT)
      }
    }

    function km() {
      return null !== Bo && UV === Bo && !aV
    }

    function Xm(TT) {
      const wT = yV;
      yV = null;
      try {
        null === wT || void 0 === wT || wT.stop()
      } catch {}
      console.error(`${LY} the frame telemetry threw: it stops`, TT)
    }

    function Um(TT) {
      var wT, NT, dT, yT;
      if ((0, cx.b)().fire(TT), "message" === TT.type) {
        if (ro++, TT.BV === HN.Vc.ERROR && null !== Ro) {
          var rT;
          const {
            text: wT,
            dropsCache: NT
          } = (0, Gw.i)((new TextDecoder).decode(TT.payload));
          so ||= NT, (null === (rT = Ko) || void 0 === rT ? void 0 : rT.conn) === TT.conn && (ao = wT)
        } else if (TT.BV === Td.rc.ResumeComplete) {
          var xT;
          eo = TT.conn, TT.conn === go && (go = 0, Uo = bo.has(TT.conn) ? 0 : TT.conn), null === (xT = ko) || void 0 === xT || xT.resume.onResumeComplete(TT.conn)
        }
        return
      }
      TT.phase === HN.z.Left ? xo = TT.conn : TT.phase === HN.z.Activated && (null === (wT = Ko) || void 0 === wT ? void 0 : wT.conn) === TT.conn ? Ko.activated = !0 : TT.phase === HN.z.Resumed ? function(TT) {
        var wT, NT;
        Lo = TT;
        const dT = ko;
        if (null === dT || 0 === dT.heldConn || (null === (wT = DG) || void 0 === wT ? void 0 : wT.conn) !== TT || !DG.resume || null === fo) return;
        console.info(`${LY} the game resumed on conn ${TT}, waiting for its InitialInfo`);
        const yT = dT.heldConn;
        dT.heldConn = 0, DG.resume = !1, fo.conn = TT, (null === (NT = Mo) || void 0 === NT ? void 0 : NT.conn) === yT && (Mo = {
          conn: TT,
          info: Mo.info
        }), wN.b.apply({
          shopInfo: null,
          _shopVersion: pw.e
        })
      }(TT.conn) : TT.phase === HN.z.Held ? function(TT) {
        var wT;
        const NT = ko,
          dT = null !== (wT = null === NT || void 0 === NT ? void 0 : NT.pendingHold) && void 0 !== wT ? wT : null;
        if (null !== NT && null !== dT && dT.conn === TT) return NT.pendingHold = null, NT.heldConn = TT, Lo = 0, console.warn(`${LY} the core holds the game, reconnecting`), void NT.resume.onDropped(dT.token);
        if (TT === Lo) {
          Lo = 0;
          const wT = rG;
          null === wT || wT.isStopped || (console.info(`${LY} the core held again a resumed game the shell ended before its InitialInfo: closing it again`), Tm(wT, "close", TT))
        }
      }(TT.conn) : TT.phase === HN.z.Closed && (null === (NT = ko) || void 0 === NT || null === (dT = NT.pendingHold) || void 0 === dT ? void 0 : dT.conn) === TT.conn && (ko.heldConn === TT.conn ? function(TT) {
        const wT = TT.heldConn,
          NT = TT.dropCode;
        Zh(TT, "refused"), console.info(`${LY} the core didn't hold the game through its drop: it hadn't started`), queueMicrotask((() => {
          Jh(wT, !1), eh(wT, NT, "", !0)
        }))
      }(ko) : ko.pendingHold = null), TT.phase !== HN.z.Held && TT.phase !== HN.z.Left && TT.phase !== HN.z.Closed || (bo.add(TT.conn), TT.conn === Uo && (Uo = 0));
      const YT = Object.keys(HN.z).find((wT => HN.z[wT] === TT.phase)),
        GT = 0 === TT.code ? "" : ` (code ${TT.code})`;
      console.info(`${LY} conn ${TT.conn}: ${null!==YT&&void 0!==YT?YT:TT.phase}${GT}, ${ro} raw messages so far`), (null === (yT = Bo) || void 0 === yT ? void 0 : yT.conn) !== TT.conn || TT.phase !== HN.z.Left && TT.phase !== HN.z.Closed || Ah(null), Do !== TT.conn || TT.phase !== HN.z.Left && TT.phase !== HN.z.Closed || (Do = null, null === Bo && null === Ro && Gx.e.setGame(void 0));
      for (const VT of [...no]) try {
        VT(TT.conn, TT.phase, TT.code)
      } catch (oT) {
        (0, wd.m)(oT, `${LY} a connection listener threw`)
      }
    }
    const lm = 9e4,
      bm = 1e3;

    function gm() {
      (0, gx.r)(), cV.forget(), null === Bo && null === Ro || (0, dy.d)(), queueMicrotask((() => {
        Ym(), (0, pd.flushCrashReports)(Mw.c).then(Mw.h, Mw.h)
      }))
    }

    function em() {
      const TT = rG;
      null === TT || TT.isStopped || null === DG || No || !TT.hasPendingCommands() || Em(TT, !1, "budget")
    }

    function Lm(TT) {
      var wT;
      const NT = Bo;
      TT.persisted || null === NT || (null === (wT = DG) || void 0 === wT ? void 0 : wT.conn) !== NT.conn || DG.left || NT.leave()
    }

    function Em(TT, wT, dT) {
      let yT = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3],
        rT = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "other";
      const xT = No;
      No = !0;
      try {
        const YT = TT.rings.net.cursor >= zY;
        YT && "all" !== dT && !document.hidden && VW("backlog", `a shown tab's net-in is ${TT.rings.net.cursor} bytes behind: one frame reads it all`);
        return function(TT, wT, dT, yT, rT, xT) {
          var YT, GT, oT, VT, hT;
          if (aV) return !1;
          const mT = performance.now();
          if (uW(TT, cm), aV || TT.isStopped) return !1;
          TW() && JG("modelsIn");
          Oh(), ZG = performance.now();
          const WT = ZG;
          xo = null, Yo = !1, (0, QT.M)(), null === (YT = EG) || void 0 === YT || YT.beforeFrame(), ur(ZG, TT), (0, QT.D)(ZG, Km), wo = !0;
          const BT = wT && Hm();
          let RT;
          try {
            RT = TT.frame(ZG, BT, dT)
          } finally {
            wo = !1
          }
          if (!RT) return !1;
          const AT = TT.lastFrameKind;
          null === (GT = xV) || void 0 === GT || GT.frame(TT, AT, {
            enteredMs: mT,
            coreStartMs: WT,
            raf: rT,
            nested: xT,
            skippedAnimationFrames: yo
          }), xT || (yo = 0);
          wV.observe(null !== (oT = null === (VT = TT.lastHeader) || void 0 === VT ? void 0 : VT.chunksCancelled) && void 0 !== oT ? oT : 0);
          const DT = (0, uN.c)(AT);
          (function(TT) {
            null !== dY && dY.afterFrame(performance.now(), TT)
          })(DT), null === (hT = YV) || void 0 === hT || hT.frame(TT, ZG), wT && (gV = DT);
          DT && ((0, FN.d)(ZG), MV.frame(ZG), LV.end());
          if (null !== yV) try {
            yV.frameRan(TT, ZG, performance.now(), AT)
          } catch (uT) {
            Xm(uT)
          }
          "drawn" === AT && Qm() && function() {
            for (const TT of [...Ux]) TT()
          }();
          TT.forEachNetOut(wW);
          const MT = DG;
          null !== xo && (null === MT || void 0 === MT ? void 0 : MT.conn) === xo && NW(MT, Vw.m);
          tm(TT), lV.watching && function(TT) {
            const wT = lV.frame(UV, TT.headerWord(Td.O.LoadSteps));
            if (null === wT) return;
            setTimeout((() => {
              Bo === wT && UV !== wT && (0, FT.y)()
            }), 0)
          }(TT);
          (function(TT) {
            const wT = 0 !== (TT.headerWord(Td.O.LoadSteps) & Td.$.JoinPreload);
            wT !== Ao && (Ao = wT, (0, pd.setCrashAdPreload)(wT), (0, Zd.O)())
          })(TT), wT && (! function(TT) {
            var wT, dT, yT, rT, xT;
            if (null === Bo || !Hm()) return;
            const YT = TT.headerWord(Td.O.LoadSteps);
            null === DV || UV === Bo && !DV.frame(ZG, 0 !== (YT & Td.ab.TerrainDrawn)) || (DV = null);
            if (0 === (YT & Td.$.PlayerBound)) return;
            const GT = TT.lastHeader,
              oT = !vo || 0 === (null === GT || void 0 === GT ? void 0 : GT.renderPending);
            !WV && oT && (WV = !0, performance.mark(PY));
            if (UV === Bo) return;
            const VT = null !== (wT = null === GT || void 0 === GT ? void 0 : GT.firstView) && void 0 !== wT ? wT : HN.W.NotYet;
            if (vo && VT === HN.W.NotYet) return void(0, oy.l)();
            if (mV && (!0 !== (null === (dT = (0, HT.k)()) || void 0 === dT ? void 0 : dT.isSessionLive) || !oT)) return;
            var hT;
            UV = Bo, LV.shown(), Fx().view(), vo && null !== fo && (0, er.g)(fo.game, null !== (hT = TT.firstViewTerrainCodes()) && void 0 !== hT ? hT : []);
            const mT = Bo;
            if (setTimeout((() => {
                if (Bo === mT) {
                  const TT = performance.now();
                  (0, oy.j)((() => {
                    Bo === mT && (0, FT.w)(TT)
                  }))
                }
              }), 0), null === (yT = pG) || void 0 === yT || yT.playable(), function() {
                clearTimeout(AG), AG = setTimeout((() => {
                  km() && XW((TT => {
                    let {
                      prefetchWorldgenWorker: wT
                    } = TT;
                    wT()
                  }))
                }), ZY)
              }(), jN(mT, UW), mV) return;
            mV = !0, uV.done(), MV.shown(), performance.mark(qx.b), null === (rT = YV) || void 0 === rT || rT.view(), (0, Ly.o)("render") && Promise.all([NT.e(104), NT.e(64)]).then((() => NT(7060))).then((TT => {
              let {
                renderDebugPlayable: wT
              } = TT;
              wT()
            }), (TT => {
              console.warn("The render debug topic didn't load", TT)
            }));
            const WT = Math.round(performance.now()),
              BT = TT.readViewQueuedPrograms();
            null !== BT && (0, FT.I)("wasm_view_links", WT, (0, ST.Sb)(BT));
            const RT = null === AV || null === RV ? 0 : Math.max(0, RV - AV),
              AT = null === AV ? null : Math.max(0, WT - AV),
              DT = vo ? TT.readFirstViewWait(RT, null !== AT && void 0 !== AT ? AT : 0) : null;
            null !== DT && (0, FT.G)(DT);
            let MT = null;
            if (vo && VT !== HN.W.Drawn) {
              const wT = VT === HN.W.HeldBackstop ? "held_draws" : "long",
                {
                  cause: NT
                } = Cm(TT);
              if (console.warn(`${LY} playable at ${WT} ms on the first view's ${wT} backstop, ${NT}: it wasn't drawn whole in time`), MT = {
                  backstop: wT,
                  cause: NT
                }, (0, FT.I)("wasm_view_backstop", WT, `${wT}:${NT}`), "long" === wT) {
                var uT, fT;
                const wT = null !== (uT = null === (fT = fo) || void 0 === fT ? void 0 : fT.game) && void 0 !== uT ? uT : "";
                DV = new yy.c((() => {
                  const {
                    cause: NT,
                    census: dT
                  } = Cm(TT);
                  (0, pd.reportFirstViewNoTerrain)(wT, NT, dT, VG), (0, tw.s)("noTerrain")
                }))
              }
            } else console.info(`${LY} playable at ${WT} ms${vo?"":" (no renderer)"}`);
            null === (xT = xV) || void 0 === xT || xT.playable({
              at: WT,
              sinceBoundMs: AT,
              rendererBound: vo,
              shownBy: MT
            }), setTimeout(Qo, 0), (0, xN.f)().catch((TT => {
              console.error(`${LY} item sprites didn't load, so item particles show the missing texture`, TT)
            })), Qr.e.warm()
          }(TT), DT && null !== Bo && 0 !== (TT.headerWord(Td.O.LoadSteps) & Td.ab.MeshLanded) && (bV = Bo), (0, Hr.g)(null !== Bo && bV === Bo && UV !== Bo), (0, Hr.j)(null !== Bo));
          (0, Rd.N)(TT, {
            worldgen: uG,
            mesh: UG
          }),
          function(TT) {
            TT.forEachEvent(kr);
            for (const wT of fr) try {
              (0, Rr.e)(wT)
            } catch (uT) {
              if ((0, wd.h)(uT)) {
                TT.crashOn(Rd.l, uT);
                break
              }
              console.error(`${Ar} an input action listener threw`, uT)
            }
            fr.length = 0
          }(TT), yT && (0, MN.c)();
          return !TT.isStopped
        }(TT, wT, "all" === dT || YT, yT, "animationFrame" === rT && !xT, xT)
      } finally {
        No = xT, xT || (tG = performance.now(), Rh())
      }
    }

    function im(TT) {
      console.error(`${LY} a frame-start listener threw`, TT)
    }

    function cm() {
      var TT, wT, NT, dT;
      null === (TT = cG) || void 0 === TT || TT.drain(tY, QY), null === (wT = zG) || void 0 === wT || wT.drain(tY), null === (NT = sG) || void 0 === NT || NT.drain(performance.now()), to(tY), null === (dT = PG) || void 0 === dT || dT.drain()
    }

    function Km(TT) {
      console.error(`${LY} a before-frame listener threw`, TT)
    }

    function jm(TT) {
      var wT, NT;
      const dT = rG;
      if (null === dT) return;
      if (sm()) return void MV.shown();
      const yT = MV.end(TT, performance.now());
      if (null === yT) return;
      const {
        cause: rT,
        census: xT,
        loadSteps: YT
      } = Cm(dT), GT = {
        cause: rT,
        bound: 0 !== (YT & Td.$.PlayerBound),
        preload: 0 !== (YT & Td.$.JoinPreload),
        startupLoaded: Hm(),
        renderPending: null !== (wT = null === (NT = dT.lastHeader) || void 0 === NT ? void 0 : NT.renderPending) && void 0 !== wT ? wT : 0,
        wait: dT.readFirstViewWait(0, 0),
        canvasEmpty: null !== dV && (0, ry.f)(dV.element, dV.canvas)
      };
      GT.bound && null === GT.wait && console.warn(`${LY} the first view's wait couldn't be read as the load ended: its report says lacked none`), (0, pd.reportFirstViewUnshown)(XV, yT, GT, xT, VG), "hidden" !== TT && "pagehide" !== TT || (0, pd.flushCrashReports)(Mw.c)
    }

    function Pm() {
      document.hidden ? (eV = !0, jm(zm())) : MV.pageShown(performance.now())
    }

    function qm() {
      jm(document.hidden ? zm() : "pagehide")
    }

    function zm() {
      return (0, Dd.e)(performance.now()) ? "ad" : "hidden"
    }

    function sm() {
      var TT;
      return !0 === (null === (TT = rG) || void 0 === TT ? void 0 : TT.isStopped) || aV || (0, gx.d)()
    }

    function am() {
      var TT, wT, NT;
      return null !== (TT = null !== (wT = null === (NT = fo) || void 0 === NT ? void 0 : NT.game) && void 0 !== wT ? wT : So) && void 0 !== TT ? TT : ""
    }

    function pm() {
      fV || (fV = !0, uV.start(performance.now(), document.hidden, mG && null !== rG ? "core_ready" : "boot") && (kV = !0, document.addEventListener("visibilitychange", Jm), window.addEventListener("pagehide", Om), KV && (GT.h.subscribe("leftPlayPage", (() => {
        nm("left")
      })), GT.h.subscribe("joinFailed", (() => {
        uV.done()
      }))), (0, pd.warmCrashCounts)()))
    }

    function nm(TT) {
      var wT, NT;
      if (sm() || "left" !== TT && KV && !(0, Ad.d)(window.location.pathname)) return void uV.done();
      const dT = performance.now(),
        yT = uV.end(TT, dT);
      if (null === yT) return;
      const rT = null !== (wT = null === (NT = (0, mT.d)()) || void 0 === NT ? void 0 : NT.endedAt) && void 0 !== wT ? wT : null,
        xT = (0, mT.f)() ? "showing" : null !== rT && rT >= dT - yT.waitedMs ? "shown" : "none";
      (0, pd.reportBootUnshown)(am(), yT, {
        matchmaking: (0, dN.c)(),
        pack: (0, RT.b)(),
        videoAd: xT
      }, VG), "hidden" !== TT && "pagehide" !== TT || (0, pd.flushCrashReports)(Mw.c)
    }

    function Jm() {
      document.hidden ? nm("hidden") : uV.pageShown(performance.now())
    }

    function Om() {
      nm(document.hidden ? "hidden" : "pagehide")
    }

    function Cm(TT) {
      const wT = (0, HT.k)(),
        NT = (0, HT.q)(),
        dT = null === wT || null === NT ? null : NT.readDrawCensus(wT.api),
        yT = TT.headerWord(Td.O.LoadSteps);
      return {
        cause: (0, yy.k)(yT, dT),
        census: dT,
        loadSteps: yT
      }
    }
    const Zm = {
      WorldgenQueued: "wasm_worldgen_queued",
      WorldgenGenerated: "wasm_worldgen_generated",
      ChunkRequested: "wasm_chunk_requested",
      ChunkStored: "wasm_chunk_stored",
      MeshLanded: "wasm_mesh_landed",
      PlayerChunk: "wasm_player_chunk",
      TerrainDrawn: "wasm_terrain_drawn"
    };

    function Im(TT) {
      return Object.entries(Zm).filter((wT => {
        let [NT] = wT;
        return 0 !== (TT & Td.ab[NT])
      })).map((TT => {
        let [, wT] = TT;
        return wT
      }))
    }

    function tm(TT) {
      var wT;
      if (mV) return void
      function(TT) {
        var wT;
        const NT = !0 === (null === (wT = Ko) || void 0 === wT ? void 0 : wT.activated) ? Ko.join : null,
          dT = FV.take(TT.headerWord(Td.O.LoadSteps), {
            activated: NT,
            joining: Ro,
            joined: null !== Bo
          });
        if (0 === dT) return;
        const yT = performance.now();
        for (const rT of Im(dT))(0, FT.D)(rT, yT)
      }(TT);
      if (null === RV && Hm() && (RV = performance.now()), null === Bo || 0 === (TT.headerWord(Td.O.LoadSteps) & Td.$.PlayerBound) ? AV = null : AV ??= performance.now(), null === Ro && null === Bo) return;
      null === RV || SV || (SV = !0, (0, FT.I)("wasm_startup_loaded", RV));
      let NT = 0;
      null !== Bo ? NT = -1 : !0 === (null === (wT = Ko) || void 0 === wT ? void 0 : wT.activated) && (NT = ~Td.ab.TerrainDrawn);
      const dT = TT.headerWord(Td.O.LoadSteps) & NT & ~BV;
      if (0 === dT) return;
      BV |= dT;
      const yT = performance.now();
      0 !== (dT & Td.ab.PlayerChunk) && (uV.done(), MV.playerChunk(yT, document.hidden), XV = am(), (0, pd.warmCrashCounts)());
      for (const rT of Im(dT))(0, FT.I)(rT, yT)
    }

    function Qm() {
      return vo && Hm()
    }

    function Hm() {
      return aG && TW()
    }

    function TW() {
      return null === cG || cG.startupDone
    }

    function wW(TT, wT) {
      const NT = DG;
      (null === NT || void 0 === NT ? void 0 : NT.conn) === TT ? NW(NT, wT) : Vo++
    }

    function NW(TT, wT) {
      const {
        ws: NT
      } = TT;
      return NT.readyState === WebSocket.OPEN ? (NT.send(wT), !0) : NT.readyState === WebSocket.CONNECTING && TT.pendingBytes + wT.byteLength <= vY ? (TT.pending.push(wT.slice()), TT.pendingBytes += wT.byteLength, !0) : (Vo++, !1)
    }

    function dW() {
      return null !== Bo && Qm()
    }

    function yW() {
      var TT, wT, NT, dT, yT, rT, xT, YT, GT, oT, VT, hT, mT, WT, BT, FT, RT, ST, AT;
      aV = !0, EV.stop(), LV.end(), (0, Qx.endLookDebugTake)(), dY = null, Ch(), (0, QT.K)().unlockPointer(), (0, QT.G)(null), null === (TT = iG) || void 0 === TT || TT(), iG = null, null === (wT = (0, HT.q)()) || void 0 === wT || wT.followCursorAim(null), (0, MN.E)(), (0, HT.i)(), oG.stop(), null === (NT = oV) || void 0 === NT || NT(), oV = null, null === (dT = VV) || void 0 === dT || dT(), VV = null, null === (yT = hV) || void 0 === yT || yT(), hV = null,
        function() {
          var TT;
          mx = null, Wx = null, null === (TT = Bx) || void 0 === TT || TT.sessionStopped()
        }(), null === (rT = yV) || void 0 === rT || rT.stop(), yV = null, null === (xT = rV) || void 0 === xT || xT.stop(), rV = null, (0, Vy.m)(null), null === (YT = MG) || void 0 === YT || YT(), MG = null, null === (GT = uG) || void 0 === GT || GT.stop(), uG = null, null === (oT = UG) || void 0 === oT || oT.stop(), UG = null, null !== (VT = YG) && void 0 !== VT && null !== (hT = VT.textures) && void 0 !== hT && hT.assets && (0, rx.n)(null), null === (mT = YG) || void 0 === mT || mT.stop(), YG = null, GG = null;
      const DT = lG;
      lG = null, DT && (DT.stop(), DW(DT)), null === (WT = zG) || void 0 === WT || WT.dispose(), zG = null, null === (BT = sG) || void 0 === BT || BT.dispose(), sG = null, cG = null, null === (FT = jG) || void 0 === FT || FT(), jG = null, null === (RT = LG) || void 0 === RT || RT(), LG = null, null !== To && (clearTimeout(To), To = null), null === (ST = EG) || void 0 === ST || ST.stop(), EG = null, hh(), Gx.e.release(), sh();
      const MT = PG;
      PG = null;
      try {
        null === MT || void 0 === MT || MT.dispose()
      } catch (uT) {
        console.warn(`${LY} the sky's images didn't release`, uT)
      }(0, Tx.d)(null), null === (AT = dG) || void 0 === AT || AT.pagePreviews().endSession(null === (0, nw.s)())
    }

    function rW(TT) {
      if (!(0, oT.f)() || null !== OV) return;
      let wT = null,
        NT = null,
        dT = !1,
        yT = !1;
      const rT = {
        cancel: () => {
          var TT;
          dT = !0, yT || Fx().releaseHeld(), null !== wT && (clearTimeout(wT), wT = null), null === (TT = NT) || void 0 === TT || TT(), NT = null, OV === rT && (OV = null)
        }
      };
      OV = rT;
      let xT = performance.now();
      const YT = () => {
          wT = setTimeout(GT, 500)
        },
        GT = () => {
          var GT, VT;
          if (wT = null, dT) return;
          const hT = (mT = function(TT) {
            var wT, NT;
            const dT = rG;
            return {
              on: (0, oT.f)(),
              playPage: KV,
              sessionLive: mG && null !== dT && !dT.isStopped && !aV && !JV,
              inGame: null !== Bo || null !== Ro || null !== Ko,
              replay: TT,
              leaveShown: null !== qo || null !== ko,
              socketOpen: null !== DG && !DG.left,
              leaveUnwalked: Yo || No || wo,
              previewsOpen: null !== dG && !dG.pagePreviews().canDropInstance(),
              previewsStopped: null !== (wT = null === (NT = dG) || void 0 === NT ? void 0 : NT.pagePreviews().isStopped) && void 0 !== wT && wT,
              loaderCan: (0, vw.e)()
            }
          }(TT())).on ? mT.playPage ? mT.sessionLive ? mT.inGame ? {
            reason: "inGame",
            wait: "never"
          } : mT.replay ? {
            reason: "replay",
            wait: "never"
          } : mT.leaveShown ? {
            reason: "leaveShown",
            wait: "never"
          } : mT.loaderCan ? mT.previewsStopped ? {
            reason: "previewsStopped",
            wait: "never"
          } : mT.socketOpen ? {
            reason: "socketOpen",
            wait: "poll"
          } : mT.leaveUnwalked ? {
            reason: "leaveUnwalked",
            wait: "poll"
          } : mT.previewsOpen ? {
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
          var mT;
          if (null === hT) return yT = !0, rT.cancel(), void
          function() {
            var TT, wT, NT, dT, yT, rT, xT, YT;
            const GT = rG;
            if (null === GT) return;
            const oT = performance.now();
            let VT = null;
            try {
              VT = (0, nw.u)()
            } catch {
              VT = null
            }
            const hT = null === VT ? 0 : VT.buffer.byteLength / 1048576;
            GT.retire(), yW(), null === (TT = vV) || void 0 === TT || TT(), vV = null;
            const mT = null === (wT = null === (NT = dG) || void 0 === NT ? void 0 : NT.pagePreviews().dropInstance()) || void 0 === wT || wT;
            null === (dT = nV) || void 0 === dT || null === (yT = dT.__destroy_into_raw) || void 0 === yT || yT.call(dT), nV = null, rG = null, hG = null, tY = null, QY = null, vo = !1, Co = null, Jo = null, dV = null, pG = null, aG = !1, yh.forgetInstance(), null === (rT = dG) || void 0 === rT || rT.pageBuiltInAnimationPack().forgetInstance(), null === (xT = zN.wasmNetReady) || void 0 === xT || xT.call(zN, (() => 0)), delete window[nx], bG = null;
            const WT = qV;
            if (qV = null, zV = null === WT ? 0 : kN(WT), null === (YT = PV) || void 0 === YT || YT.remove(), PV = null, !mT) return void Gm("the previews kept the page's renderer as the core recycled");
            try {
              var BT;
              null === (BT = VT) || void 0 === BT || BT.grow(0)
            } catch (FT) {
              console.warn(`${LY} the old core's memory would not detach its views`, FT)
            }
            if (!(0, vw.v)()) return void Gm("the loader kept the core's instance as it recycled");
            VT = null, mG = !1, FG = BG(), aV = !1, JV = !0, CV++, oG.resume(), (0, gx.b)(), globalThis.__bloxdCoreRecycles = CV, console.info(`${LY} core recycled: ${hT.toFixed(1)} MiB wasm memory dropped in ${Math.round(performance.now()-oT)} ms`)
          }();
          const WT = null !== (GT = null === (VT = dG) || void 0 === VT ? void 0 : VT.pagePreviews()) && void 0 !== GT ? GT : null;
          if ("previews" !== hT.wait || null === WT) return "poll" !== hT.wait || performance.now() - xT >= 15e3 ? (rT.cancel(), void console.info(`${LY} core kept: ${hT.reason}`)) : void YT();
          NT = WT.onIdle((() => {
            NT = null, dT || (xT = performance.now(), YT())
          }))
        };
      (0, oT.e)().then((TT => {
        if (!dT) {
          if (null !== TT) return rT.cancel(), void console.info(`${LY} core kept: ${TT}`);
          xT = performance.now(), YT()
        }
      }))
    }

    function xW() {
      oG.freeSounds()
    }

    function YW() {
      var TT;
      if (null === (TT = OV) || void 0 === TT || TT.cancel(), !JV) return;
      JV = !1;
      const wT = performance.now();
      Nh(pV, (() => {})), FG.then((TT => {
        console.info(`${LY} core rebooted after recycle ${CV}: ${null===TT?"failed":"running"} in ${Math.round(performance.now()-wT)} ms`)
      }))
    }

    function GW(TT, wT) {
      var NT, dT;
      const yT = null !== (NT = null === (dT = lG) || void 0 === dT ? void 0 : dT.details()) && void 0 !== NT ? NT : {},
        rT = TT.site === iY || TT.site === cY || TT.site === pd.RENDER_RELOAD_SITE || TT.site === KY ? TT.error instanceof WebAssembly.RuntimeError || TT.error instanceof od.c : !(0, Wd.C)(TT.error) && (0, Rd.I)(TT);
      rT && TT.error instanceof Error && (0, nw.V)(TT.error);
      const xT = rT || TT.site === Rd.v ? (0, pd.readTrap)(TT.error) : null,
        YT = null !== xT && (0, dd.c)(xT.kind, xT.refusedBytes) ? xT.refusedBytes : 0,
        GT = (0, Pd.q)(),
        oT = null === bG ? (0, Zr.q)(function() {
          try {
            return (0, nw.u)().buffer.byteLength
          } catch {
            return 0
          }
        }(), YT, GT) : bG.ceilingMayRefuse(YT, GT),
        VT = YT > 0 && !oT && om() && !(0, gx.d)() ? (0, Pd.s)() : void 0;
      var hT;
      if (yW(), (0, gx.d)()) return cV.releaseNow(), console.warn(`${LY} the session stopped at ${TT.site} as the page reloads`, TT.error), void((0, Wd.C)(TT.error) || (null === (hT = TT.header) || void 0 === hT ? void 0 : hT.lastError) === HN.F.CoreBusy || (0, pd.reportStoppedCore)(TT, wT, xT, {
        memoryDetails: yT,
        memoryStep: VT
      }));
      (0, pd.showCrash)(TT, wT, xT, {
        memoryDetails: yT,
        memoryStep: VT
      })
    }

    function oW(TT) {
      var wT, NT;
      let {
        text: dT,
        reload: yT,
        stillBlocked: rT
      } = TT;
      if (sV) return;
      sV = !0, uV.done(), (0, Zd.db)(), null === (wT = qo) || void 0 === wT || wT.abort(), qo = null, Gx.e.release();
      const xT = KV ? null !== (NT = dT.cancel) && void 0 !== NT ? NT : "general:back" : null;
      !async function(TT, wT, NT) {
        let dT = TT;
        for (; await qw(dT) && wT;) {
          if (null === NT || UN(!1) || UN(!0)) return void(0, Mw.h)();
          dT = NT
        }
        KV && (0, Mw.e)("/")
      }({
        ...dT,
        cancel: xT
      }, yT, null === rT ? null : {
        ...rT,
        cancel: xT
      })
    }

    function VW(TT, wT) {
      const NT = performance.now();
      return !(NT - Go[TT] < JY) && (Go[TT] = NT, console.warn(`${LY} ${wT}`), !0)
    }

    function hW(TT) {
      const {
        input: wT,
        net: NT,
        worker: dT
      } = TT.rings, yT = TT.optionsDropped, rT = wT.dropped + yT + NT.dropped + dT.dropped + Vo;
      rT !== oo && VW("dropped", `${rT} records dropped so far (input ${wT.dropped}, options ${yT}, net ${NT.dropped}, worker ${dT.dropped}, net-out ${Vo})`) && (oo = rT)
    }

    function mW() {
      var TT, wT;
      const NT = (0, Cd.f)();
      if (null === NT) return null;
      const dT = (0, Vx.i)((0, Ny.j)(NT), Fx().distanceCeiling());
      return {
        ...dT,
        horizontal: Math.min(dT.horizontal, null !== (TT = null === (wT = lG) || void 0 === wT ? void 0 : wT.shedDistanceInUse()) && void 0 !== TT ? TT : 1 / 0)
      }
    }

    function WW(TT) {
      var wT;
      return (null === (wT = qV) || void 0 === wT ? void 0 : wT.surface) === TT
    }
    const BW = new WeakSet;

    function FW(TT) {
      var wT, NT;
      return {
        samples: vo ? NV : null,
        sunShadows: TT,
        renderDistance: null !== (wT = null === (NT = mW()) || void 0 === NT ? void 0 : NT.horizontal) && void 0 !== wT ? wT : null
      }
    }

    function RW(TT) {
      So = TT, (0, Zd.O)()
    }

    function SW() {
      var TT, wT, NT;
      const dT = mW();
      return {
        ...null === (TT = lG) || void 0 === TT ? void 0 : TT.pageKillSnapshot(),
        renderDistance: null !== (wT = null === dT || void 0 === dT ? void 0 : dT.horizontal) && void 0 !== wT ? wT : null,
        renderDistanceVertical: null !== (NT = null === dT || void 0 === dT ? void 0 : dT.vertical) && void 0 !== NT ? NT : null,
        chunkCap: gG,
        budgetBasis: eG,
        renderBackend: (0, gx.J)(),
        adPreload: Ao,
        ...Fx().snapshot(),
        ...CV > 0 && {
          coreRecycles: CV
        },
        ...(0, Id.d)(So)
      }
    }

    function AW() {
      var TT, wT, NT, dT;
      if (null === lG) return JV ? function() {
        const TT = new Ix.d(null, {
            storedChunks: () => 0,
            gpuBytes: () => zV,
            jsHeapBytes: Ix.m,
            jsHeapFloorBytes: (0, Ix.i)((0, Hd.b)())
          }),
          wT = (0, nw.R)() ? (0, nw.u)().buffer.byteLength : 0;
        return TT.read(wT), {
          wasmMainMiB: Math.round(wT / 1048576 * 10) / 10,
          wasmWorkersMiB: 0,
          coreRecycles: CV,
          ...TT.snapshot(),
          renderBackend: (0, gx.J)(),
          dpr: window.devicePixelRatio
        }
      }() : {};
      const yT = null !== (TT = null === (wT = dV) || void 0 === wT ? void 0 : wT.canvas) && void 0 !== TT ? TT : null;
      return {
        ...lG.pageKillSnapshot(),
        renderBackend: (0, gx.J)(),
        canvasW: null !== (NT = null === yT || void 0 === yT ? void 0 : yT.width) && void 0 !== NT ? NT : null,
        canvasH: null !== (dT = null === yT || void 0 === yT ? void 0 : yT.height) && void 0 !== dT ? dT : null,
        canvasMP: null === yT ? null : Math.round(yT.width * yT.height / 1e5) / 10,
        dpr: window.devicePixelRatio,
        msaa: null === yT ? null : NV,
        ...CV > 0 && {
          coreRecycles: CV
        }
      }
    }

    function DW(TT) {
      var wT;
      console.info(`${LY} wasm memory at the session's end`, TT.details());
      const {
        wasmMainMiB: NT,
        wasmWorkersMiB: dT,
        peakStoredChunks: yT
      } = TT.pageKillSnapshot(), rT = navigator.deviceMemory;
      (0, AT.logClientMeasurement)("wasm_memory_end", {
        wasmMainMiB: NT,
        wasmWorkersMiB: dT,
        peakStoredChunks: yT
      }, {
        client: "wasm",
        renderBackend: null !== (wT = (0, gx.J)()) && void 0 !== wT ? wT : "none",
        os: (0, td.getOperatingSystem)(),
        deviceMemory: String(null !== rT && void 0 !== rT ? rT : "unreported")
      })
    }

    function MW() {
      null !== lG && (lG.refreshStats(), DW(lG))
    }

    function uW(TT, wT) {
      if (!TT.isStopped) try {
        wT()
      } catch (NT) {
        TT.crash(Rd.w, NT)
      }
    }

    function fW() {
      return fG ??= NT.e(96).then((() => NT(54422))).catch((TT => {
        throw fG = null, TT
      })), fG
    }
    async function kW() {
      const {
        createWorldgenWorker: TT,
        worldgenWorkerReady: wT
      } = await fW();
      return await wT(), TT
    }

    function XW(TT) {
      var wT;
      null === (wT = fG) || void 0 === wT || wT.then(TT, (() => {}))
    }
    const UW = {
      joined: () => Bo,
      halted: () => aV
    };

    function lW() {
      return performance.now() - Math.max(tG, QG) >= OY
    }

    function bW(TT) {
      const wT = document.hidden || HG ? "all" : "budget";
      HG = !0;
      const NT = Em(TT, !1, wT);
      var dT;
      NT && (hW(TT), null === (dT = lG) || void 0 === dT || dT.afterFrame());
      return NT
    }

    function gW(TT) {
      TT.isStopped || 0 === TT.rings.net.cursor || lW() && !bW(TT) || TT.rings.net.cursor > 0 && performance.now() - QG >= OY / 2 && function(TT) {
        To ??= setTimeout((() => {
          To = null, gW(TT)
        }), OY)
      }(TT)
    }

    function eW(TT, wT) {
      return async function(TT, wT, NT) {
        let {
          stop: dT,
          stillWanted: yT,
          beforeReload: rT
        } = NT;
        const xT = await (0, gr.i)(TT, {
          stillWanted: yT,
          beforeReload: async () => {
            dT(), await Promise.all([(0, pd.flushCrashReports)(Mw.c), null === rT || void 0 === rT ? void 0 : rT()])
          },
          reload: Mw.h
        });
        return xT || wT(), xT
      }(TT, wT, {
        ...arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        stop: yW
      })
    }
    let LW = !1;

    function EW() {
      return LW = !0, async function(TT, wT, dT) {
        const {
          gamePackSource: yT
        } = await NT.e(150).then((() => NT(42238)));
        await Dm.packStep(TT, ((NT, rT) => NT.packForGame(TT, yT(wT), rT, dT)), dT)
      }(...arguments)
    }

    function iW(TT) {
      ! function(TT, wT) {
        TT((TT => {
          null === TT || void 0 === TT || TT.subscribe((TT => {
            let {
              pack: NT,
              gameSource: dT
            } = TT;
            wT(null === dT || null === NT ? null : {
              pack: NT,
              source: "" === dT ? null : dT
            })
          }))
        }))
      }(Rm, TT)
    }
    let cW = !1,
      KW = null,
      jW = !1,
      PW = !1;

    function qW() {
      var TT;
      cW || (cW = !0, jw = (TT, wT) => (0, Uw.A)(lw.f.get().getCurrentLanguageCode(), TT, wT), wh("play", Aw), (0, WT.s)(new QW), YT.gameBridge.attach(Yw), vW().catch((() => {})), (0, HT.t)((TT => {
        ew(TT.setTextHost)
      })), TT = aW, zo.add(TT), function(TT) {
        for (const wT of nG) TT(wT);
        vG.add(TT)
      }((TT => {
        sW(zW[TT])
      })))
    }
    const zW = {
      booted: rT.r.INITIALISE_NOA,
      texturesIn: rT.r.REGISTRATION,
      modelsIn: rT.r.SETUP_LIFEFORMS
    };

    function sW(TT) {
      GT.h.Xh("matchmakeAndPlayStepCompleted", {
        step: TT,
        totalSubSteps: 1
      })
    }

    function aW(TT) {
      if (!jW) return;
      const {
        gameNameWithVariation: wT,
        lobbyName: NT
      } = (0, WT.e)();
      if (TT.code === dT.c.serverUpdating.code && !(0, WT.n)()) return (new QW).leaveLive(), void nW(wT, NT);
      OT.e.leftGame(wT, TT.code), GT.h.Xh("unwantedLeftGame", {
        reason: pW(TT),
        requiresRefresh: TT.requiresRefresh,
        canReconnect: null !== TT.reconnect,
        automaticallyReconnect: TT.reconnecting,
        canPlayAgain: TT.canPlayAgain,
        gameNameWithVariation: wT,
        lobbyName: NT,
        leaveCode: TT.code
      }), (new QW).leaveLive()
    }

    function pW(TT) {
      return null !== TT.reasonKey ? {
        translationKey: TT.reasonKey
      } : "gameOrPluginKick" === TT.name ? (0, zw.b)(TT.reason) : `You have disconnected from the server.\n${TT.reason}`
    }

    function nW(TT, wT) {
      var dT;
      dT = (0, VT.w)(TT, wT), Promise.resolve().then((() => NT(1891))).then((TT => {
        let {
          navigatePreserveSearch: wT
        } = TT;
        wT(dT)
      })).catch((TT => {
        console.warn("[bloxd-wasm-client] the page's router didn't navigate: loading the page instead", TT), (0, Mw.e)(dT)
      }))
    }

    function vW() {
      return KW ??= Promise.all([NT.e(97), NT.e(101), NT.e(98), NT.e(100), NT.e(102), NT.e(99), NT.e(119), NT.e(322), NT.e(323), NT.e(118), NT.e(304), NT.e(293), NT.e(123), NT.e(61)]).then((() => NT(42170))).then((TT => {
        try {
          TT.attachPlayGameSources()
        } catch (wT) {
          throw console.error("[bloxd-wasm-client] the play sources did not attach", wT),
            function(TT) {
              FG.then((wT => {
                null === wT || wT.isStopped || aV ? console.warn(`${LY} the play sources threw as they attached, after the client stopped`, TT) : GW({
                  site: KY,
                  error: TT,
                  header: null
                }, VG)
              }))
            }(wT), wT
        }
      }), (TT => {
        throw KW = null, new HT.e(TT)
      })), KW
    }

    function JW() {
      const TT = (0, ow.f)().catch((TT => {
        throw new HT.e(TT)
      }));
      return Promise.all([vW(), TT]).then((() => {}))
    }
    async function OW(TT, wT) {
      qW(), LW = !0, jW = !0;
      let NT = {
          place: TT.place,
          matchedAt: TT.matchedAt
        },
        xT = TT.place.gameNameWithVariation;
      const YT = (0, mT.f)();
      let GT = null;
      const oT = await xh({
        matchmake: async () => {
          let wT = NT;
          if (NT = null, null === wT) {
            const NT = await TT.rematch();
            if (NT.isError()) throw GT = NT.asError().forward(), new Error(NT.asError().message);
            wT = {
              place: NT.getValue(),
              matchedAt: performance.now()
            }
          }
          xT = wT.place.gameNameWithVariation, await (0, RT.c)();
          return {
            target: await (0, mw.c)(TT.userContext, wT.place, Sm(), YT),
            matchedAt: wT.matchedAt,
            freshMs: mw.b
          }
        },
        pageReady: JW,
        onFailure: (TT, wT) => {
          null === GT && function(TT, wT) {
            uV.done(), (0, pd.reportPageJoinFailure)(TT, VG, wT)
          }(TT, {
            sinceJoinStartMs: wT,
            game: xT
          })
        },
        rejoin: () => () => {},
        invalidateTrafficCode: () => TT.userContext.invalidateTrafficCode(),
        signal: wT
      });
      switch (oT.kind) {
        case "joined":
          if (YT) {
            setTimeout((() => {
              sT.ready()
            }), 0);
            const {
              game: TT
            } = oT;
            (0, mT.r)((() => {
              TT.endJoinAd() && ((0, FT.C)(), sT.adEnded())
            }))
          }
          return PW || (PW = !0, vT.i.setItem(pT.zb, vT.i.getItem(pT.zb) + 1), (0, nT.is99NightsCrazyGamesBundle)() && vT.i.setItem(pT.yb, vT.i.getItem(pT.yb) + 1)), jW ? (sW(rT.r.CONNECT_TO_GAME_SERVER), sW(rT.r.SHADER_PACK), function() {
            var TT, wT;
            return null !== (TT = null === (wT = pG) || void 0 === wT ? void 0 : wT.runsInJoinedGame()) && void 0 !== TT && TT
          }() && (0, aT.reportShaderPackSession)(TT.userContext, xT).catch((TT => {
            console.error("Failed to report the shader pack session", TT)
          })), function() {
            const TT = function() {
              var TT, wT;
              return null !== (TT = null === (wT = pG) || void 0 === wT ? void 0 : wT.couldntRunInJoinedGame()) && void 0 !== TT ? TT : null
            }();
            null !== TT && (0, aT.reportShaderPackCouldntRun)(TT)
          }(), yT.c.value(void 0)) : tW("The server ended the game as it joined");
        case "failed":
          if (!oT.reloading) {
            if (null !== GT) return GT;
            if ((oT.error instanceof Vw.n || oT.error instanceof Vw.d) && oT.error.code === dT.c.serverUpdating.code) {
              if (wT.aborted) return tW("Left the game while it loaded");
              const {
                gameNameWithVariation: TT,
                lobbyName: NT
              } = (0, WT.e)();
              return nW(TT, NT), tW("The server is updating")
            }
            return oT.error instanceof Dw.b ? yT.c.errorWithCode(oT.error.messageKey, rT.r.SHADER_PACK, {
              severity: "medium"
            }) : yT.c.errorWithCode(function(TT) {
              if (TT instanceof Vw.z || TT instanceof IT.f) return TT.message;
              if (CW(TT)) return (0, Gw.g)(TT.code, TT.serverText);
              return Gw.b
            }(oT.error), rT.r.CONNECT_TO_GAME_SERVER, {
              error: ZW(oT.error) ? oT.error : void 0,
              severity: IW(oT.error),
              gameServerUnreachable: (0, hw.b)(oT.error),
              joinFailure: (0, hw.i)(oT.error),
              rematch: (0, CT.b)(oT.error),
              gameRefused: (0, ZT.e)(oT.error)
            })
          }
          return tW("Reloading into the new build");
        case "stopped":
          return tW("The game client stopped, and shows why");
        case "Vd":
          return tW("Left the game while it loaded")
      }
    }

    function CW(TT) {
      return TT instanceof Vw.n || TT instanceof Vw.d && "attach" !== TT.stage
    }

    function ZW(TT) {
      return !(TT instanceof Vw.z) && !CW(TT) && void 0 === (0, hw.b)(TT)
    }

    function IW(TT) {
      return CW(TT) ? TT instanceof Vw.d && (0, Gw.c)(TT.code).requiresRefresh ? "medium" : "low" : ZW(TT) || TT instanceof Vw.z ? "medium" : "low"
    }

    function tW(TT) {
      return yT.c.errorWithCode(TT, rT.r.CONNECT_TO_GAME_SERVER, {
        severity: "low",
        Vd: !0
      })
    }
    class QW {
      leave(TT) {
        if ((0, tT.e)()) {
          var wT, NT;
          if ((0, xT.b)()) return;
          (0, BT.e)(!0 === (null === (wT = (0, tT.n)()) || void 0 === wT || null === (NT = wT.currentViewer) || void 0 === NT ? void 0 : NT.unsavedChanges), TT)
        } else this.leaveLive()
      }
      leaveLive() {
        var TT;
        LW && (null === (TT = Sm()) || void 0 === TT || TT.endGamePack());
        if (!jW) return;
        jW = !1, (0, JT.g)();
        try {
          var wT;
          null === (wT = (0, HT.q)()) || void 0 === wT || wT.clearWasmCameraScreen()
        } catch (dT) {
          console.error("[bloxd-wasm-client] the camera screen didn't clear", dT)
        }
        const {
          gameNameWithVariation: NT
        } = (0, WT.e)();
        try {
          uh((0, oT.f)())
        } finally {
          (0, WT.t)({
            websocketUrl: null
          }), GT.h.Xh("leaveGame", {
            gameNameWithVariation: NT
          }), (0, hT.Y)(), rW(tT.e)
        }
      }
      isReplay() {
        return (0, tT.e)()
      }
    }
  },
  42068: (TT, wT, NT) => {
    NT.d(wT, {
      b: () => yT,
      d: () => dT,
      f: () => YT,
      h: () => xT
    });
    const dT = 12e4,
      yT = 3e4,
      rT = {
        hidden: () => "undefined" !== typeof document && document.hidden,
        listen: TT => "undefined" === typeof document ? () => {} : (document.addEventListener("visibilitychange", TT), () => {
          document.removeEventListener("visibilitychange", TT)
        })
      };

    function xT(TT) {
      return `it sent no start within ${Math.round(TT)} ms`
    }
    class YT {
      constructor(TT, wT) {
        let NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => performance.now(),
          dT = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : rT;
        this.timeoutMs = TT, this.onTimeout = wT, this.now = NT, this.visibility = dT, this.timer = null, this.counted = 0, this.step = null, this.unlisten = void 0, this.unlisten = dT.listen((() => {
          this.onVisibility()
        })), dT.hidden() || this.next()
      }
      cancel() {
        this.pause(), this.unlisten()
      }
      onVisibility() {
        this.visibility.hidden() ? (this.counted += this.credit(), this.pause()) : null === this.timer && this.next()
      }
      credit() {
        const TT = this.step;
        return null === TT ? 0 : Math.min(this.now() - TT.at, TT.ms)
      }
      pause() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null), this.step = null
      }
      next() {
        const TT = this.timeoutMs - this.counted;
        if (TT <= 0) return void this.arm(1e3, (() => {
          this.cancel(), this.onTimeout(this.counted)
        }));
        const wT = Math.min(TT, 5e3);
        this.step = {
          at: this.now(),
          ms: wT
        }, this.arm(wT, (() => {
          this.counted += this.credit(), this.step = null, this.next()
        }))
      }
      arm(TT, wT) {
        this.timer = setTimeout((() => {
          this.timer = null, wT()
        }), TT)
      }
    }
  },
  37259: (TT, wT, NT) => {
    NT.d(wT, {
      d: () => yT
    });
    var dT = NT(884);

    function yT(TT) {
      return [Math.max(dT.e.maxChunkHorizAddDistance, TT[0]), Math.max(dT.e.maxChunkVertAddDistance, TT[1])]
    }
  },
  42012: (TT, wT, NT) => {
    NT.d(wT, {
      d: () => dT
    });
    const dT = {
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
for (const TT in modules) Object.freeze(modules[TT]);