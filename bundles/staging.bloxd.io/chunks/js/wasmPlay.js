export const id = 88;
export const ids = [88];
export const modules = {
  41982: (rr, Wr, or) => {
    or.d(Wr, {
      d: () => mr,
      h: () => xr
    });
    const mr = "The world isn't loaded, so no blocks can be seen.",
      xr = "The world isn't loaded, so nothing in it can be seen."
  },
  40789: (rr, Wr, or) => {
    or.d(Wr, {
      c: () => nr,
      e: () => Zr,
      f: () => Sr,
      i: () => Xr,
      m: () => gr,
      q: () => Rr
    });
    var mr = or(68),
      xr = or(881);
    const Vr = {
      frame: rr => {
        const Wr = requestAnimationFrame((() => {
          rr()
        }));
        return () => {
          cancelAnimationFrame(Wr)
        }
      },
      afterFrame: rr => {
        const Wr = setTimeout(rr, 0);
        return () => {
          clearTimeout(Wr)
        }
      },
      hidden: () => "hidden" === document.visibilityState
    };
    class Zr {
      constructor() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : xr.e,
          Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Vr,
          or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {};
        this.idle = rr, this.page = Wr, this.onHiddenMount = or, this.waiting = [], this.cancelIdle = null, this.cancelFrame = null, this.cancelAfterFrame = null, this.starvedFrames = 0, this.starvedFramesToMount = 4, this.shown = !1
      }
      request(rr) {
        let Wr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this.shown ? (rr(), () => {}) : (Wr ? this.waiting.unshift(rr) : this.waiting.push(rr), this.schedule(), () => {
          const Wr = this.waiting.indexOf(rr);
          Wr >= 0 && (this.waiting.splice(Wr, 1), this.settle())
        })
      }
      show() {
        this.shown = !0, this.mountWhile((() => !0))
      }
      finish(rr) {
        const Wr = () => {
          this.mountWhile((() => this.page.hidden())), this.shown || 0 === this.waiting.length ? rr() : (this.mountForTask((() => !this.shown)), this.page.afterFrame(Wr))
        };
        this.shown || 0 === this.waiting.length || this.page.hidden() ? Wr() : this.page.afterFrame(Wr)
      }
      hurry() {
        1 !== this.starvedFramesToMount && (this.starvedFramesToMount = 1, this.schedule())
      }
      mountForTask() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : () => !0;
        const Wr = performance.now();
        for (; this.waiting.length > 0 && rr() && (this.mountNext(), !(performance.now() - Wr >= 30)););
      }
      mountWhile(rr) {
        for (; this.waiting.length > 0 && rr();) this.mountNext()
      }
      schedule() {
        0 !== this.waiting.length && (this.cancelIdle ??= this.idle((rr => {
          this.cancelIdle = null, this.mountForTask((() => rr.timeRemaining() >= 8)), this.schedule()
        })), this.cancelFrame ??= this.page.frame((() => {
          this.cancelFrame = null, this.starvedFrames++, this.starvedFrames >= this.starvedFramesToMount && (this.cancelAfterFrame ??= this.page.afterFrame((() => {
            this.cancelAfterFrame = null, this.mountForTask(), this.schedule()
          }))), this.schedule()
        })))
      }
      mountNext() {
        this.starvedFrames = 0;
        const rr = this.waiting.shift(),
          Wr = !this.shown,
          or = performance.now();
        try {
          rr()
        } finally {
          Wr && this.onHiddenMount(performance.now() - or), this.settle()
        }
      }
      settle() {
        0 === this.waiting.length && this.stop()
      }
      stop() {
        var rr, Wr, or;
        null === (rr = this.cancelIdle) || void 0 === rr || rr.call(this), this.cancelIdle = null, null === (Wr = this.cancelFrame) || void 0 === Wr || Wr.call(this), this.cancelFrame = null, null === (or = this.cancelAfterFrame) || void 0 === or || or.call(this), this.cancelAfterFrame = null
      }
    }
    let dr = null;

    function Rr(rr) {
      return dr = rr, () => {
        dr === rr && (dr = null)
      }
    }

    function gr() {
      var rr;
      null === (rr = dr) || void 0 === rr || rr.hurry()
    }

    function Xr(rr) {
      null !== dr ? dr.finish(rr) : rr()
    }
    const nr = (0, mr.createContext)(null);

    function Sr(rr) {
      let {
        children: Wr,
        first: or = !1
      } = rr;
      const xr = (0, mr.useContext)(nr),
        [Vr, Zr] = (0, mr.useState)(null === xr);
      return (0, mr.useEffect)((() => {
        if (!Vr && null !== xr) return xr.request((() => {
          Zr(!0)
        }), or)
      }), [or, Vr, xr]), Vr ? (0, mr.createElement)(mr.Fragment, null, Wr) : null
    }
  },
  11352: (rr, Wr, or) => {
    function mr(rr, Wr) {
      return 0 === rr.length ? 0 : rr[Math.min(rr.length - 1, Math.floor(Wr * rr.length))]
    }

    function xr(rr) {
      return rr.toFixed(1)
    }
    or.d(Wr, {
      d: () => xr,
      f: () => mr
    })
  },
  37486: (rr, Wr, or) => {
    or.d(Wr, {
      c: () => Vr
    });
    const mr = {
        yaw: .61 * Math.PI,
        pitch: Math.PI / 2.05,
        radius: 30,
        target: [0, 0, 0]
      },
      xr = {
        ...mr,
        radius: 33,
        target: [0, 3.9, 0]
      },
      Vr = {
        player: mr,
        store: xr,
        showcase: {
          ...xr,
          target: [0, 1.9, 0]
        }
      }
  },
  37222: (rr, Wr, or) => {
    or.d(Wr, {
      e: () => mr
    });
    const mr = new Set(["chunkBorders"])
  },
  40599: (rr, Wr, or) => {
    or.d(Wr, {
      c: () => xr,
      f: () => mr
    });
    const mr = 3,
      xr = {
        recording: !1,
        clipping: !1,
        hasClipBuffer: !1,
        seconds: 0
      }
  },
  37478: (rr, Wr, or) => {
    or.d(Wr, {
      c: () => Vr,
      d: () => gr
    });
    var mr = or(1856),
      xr = or(37486);

    function Vr(rr) {
      var Wr;
      return {
        ...xr.c.store,
        yaw: xr.c.store.yaw + (null !== (Wr = mr.b[rr].previewYaw) && void 0 !== Wr ? Wr : 0)
      }
    }

    function Zr(rr, Wr) {
      rr instanceof Promise ? rr.then(Wr).catch((rr => {
        console.error("Couldn't open the preview", rr)
      })) : Wr(rr)
    }
    class dr {
      constructor(rr) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, Zr(rr, (rr => {
          this.closed ? rr.close() : (this.opened = rr, null !== this.size && rr.resize(this.size.width, this.size.height), null !== this.view && rr.show(this.view))
        }))
      }
      show(rr) {
        var Wr;
        this.view = rr, null === (Wr = this.opened) || void 0 === Wr || Wr.show(rr)
      }
      resize(rr, Wr) {
        var or;
        this.size = {
          width: rr,
          height: Wr
        }, null === (or = this.opened) || void 0 === or || or.resize(rr, Wr)
      }
      close() {
        var rr;
        this.closed = !0, null === (rr = this.opened) || void 0 === rr || rr.close(), this.opened = null
      }
    }
    class Rr {
      constructor(rr) {
        this.ready = void 0, this.opened = null, this.size = null, this.cosmetics = new Map, this.armour = null, this.parked = !1, this.still = !1, this.closed = !1, this.ready = Promise.resolve(rr).then((rr => rr.ready)), Zr(rr, (rr => {
          if (this.closed) rr.close();
          else {
            this.opened = rr, null !== this.size && rr.resize(...this.size);
            for (const [Wr, or] of this.cosmetics) rr.setCosmetic(Wr, or);
            null !== this.armour && rr.setArmour(this.armour), this.still && rr.setStill(!0), this.parked && rr.setParked(!0)
          }
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var rr, Wr;
        return null !== (rr = null === (Wr = this.opened) || void 0 === Wr ? void 0 : Wr.isReady()) && void 0 !== rr && rr
      }
      setCosmetic(rr, Wr) {
        var or;
        this.cosmetics.set(rr, Wr), null === (or = this.opened) || void 0 === or || or.setCosmetic(rr, Wr)
      }
      setNametag(rr) {
        var Wr;
        null === (Wr = this.opened) || void 0 === Wr || Wr.setNametag(rr)
      }
      playEmote(rr) {
        var Wr;
        null === (Wr = this.opened) || void 0 === Wr || Wr.playEmote(rr)
      }
      setArmour(rr) {
        var Wr;
        this.armour = rr, null === (Wr = this.opened) || void 0 === Wr || Wr.setArmour(rr)
      }
      setParked(rr) {
        var Wr;
        this.parked = rr, null === (Wr = this.opened) || void 0 === Wr || Wr.setParked(rr)
      }
      setStill(rr) {
        var Wr;
        this.still = rr, null === (Wr = this.opened) || void 0 === Wr || Wr.setStill(rr)
      }
      setOrbit(rr) {
        var Wr;
        null === (Wr = this.opened) || void 0 === Wr || Wr.setOrbit(rr)
      }
      resetCamera() {
        var rr;
        null === (rr = this.opened) || void 0 === rr || rr.resetCamera()
      }
      async untilDrawn(rr) {
        var Wr;
        await this.ready, await (null === (Wr = this.opened) || void 0 === Wr ? void 0 : Wr.untilDrawn(rr))
      }
      resize() {
        for (var rr, Wr = arguments.length, or = new Array(Wr), mr = 0; mr < Wr; mr++) or[mr] = arguments[mr];
        this.size = or, null === (rr = this.opened) || void 0 === rr || rr.resize(...or)
      }
      close() {
        var rr;
        this.closed = !0, null === (rr = this.opened) || void 0 === rr || rr.close(), this.opened = null
      }
    }
    const gr = new class {
      constructor() {
        this.host = null, this.makeDefault = null
      }
      setHost(rr) {
        this.host = rr
      }
      setDefaultHost(rr) {
        this.makeDefault = rr
      }
      current() {
        if (null === this.host) {
          if (null === this.makeDefault) throw new Error("no preview host");
          this.host = this.makeDefault()
        }
        return this.host
      }
      openMob(rr) {
        return new dr(this.current().openMob(rr))
      }
      openPet(rr) {
        return new dr(this.current().openPet(rr))
      }
      openMobLineup(rr) {
        return new dr(this.current().openMobLineup(rr))
      }
      client() {
        return this.current().client
      }
      sharesCharacter() {
        return !0 === this.current().sharesCharacter
      }
      openCharacter(rr, Wr) {
        return new Rr(this.current().openCharacter(rr, Wr))
      }
    }
  },
  42062: (rr, Wr, or) => {
    or.r(Wr), or.d(Wr, {
      reportShaderPackCouldntRun: () => nr,
      reportShaderPackFailedInGame: () => Sr,
      reportShaderPackSession: () => Er
    });
    var mr = or(684),
      xr = or(852),
      Vr = or(1780),
      Zr = or(2136),
      dr = or(1793),
      Rr = or(40251),
      gr = or(1135),
      Xr = or(5189);

    function nr(rr) {
      (0, Zr.reportClientError)("matchmake_failed", rr, mr.m[mr.m.SHADER_PACK])
    }

    function Sr() {
      nr("shaderPack:failedToCompile"), Xr.shaderPackPage.loadActive().then((async rr => {
        if (null !== rr && void 0 !== rr && rr.presetCopy) {
          const {
            turnOffFailedPreset: Wr
          } = await or.e(170).then((() => or(8864)));
          await Wr(rr.presetCopy)
        }
      })).catch((rr => {
        console.error("Failed to turn off the shader pack preset", rr)
      }))
    }
    async function Er(rr, Wr) {
      var or;
      const mr = null === (or = await Xr.shaderPackPage.preload()) || void 0 === or ? void 0 : or.listing,
        Zr = (0, Rr.e)();
      mr && null !== Zr && await dr.e.reportShaderPackSession(rr, {
        packId: mr.packId,
        sourceHash: mr.sourceHash,
        game: (0, Vr.c)(Wr, xr.v, "other"),
        playSessionId: Zr,
        visitSessionId: (0, gr.getVisitSessionId)()
      })
    }
  },
  11572: (rr, Wr, or) => {
    or.d(Wr, {
      e: () => Rr,
      f: () => Zr,
      h: () => dr,
      j: () => Vr
    });
    let mr = Promise.resolve(),
      xr = !1;

    function Vr(rr) {
      mr = rr, xr = !1;
      const Wr = () => {
        mr === rr && (xr = !1)
      };
      rr.then(Wr, Wr)
    }

    function Zr() {
      return mr
    }

    function dr() {
      xr = !0
    }

    function Rr() {
      return xr
    }
  },
  40260: (rr, Wr, or) => {
    or.d(Wr, {
      d: () => Zr,
      h: () => Vr,
      j: () => dr
    });
    let mr = 0;
    const xr = new Set;

    function Vr(rr) {
      mr++;
      const Wr = () => {
        if (mr--, 0 === mr)
          for (const rr of [...xr]) rr()
      };
      return rr.then(Wr, Wr), rr
    }

    function Zr() {
      return mr > 0
    }

    function dr(rr) {
      return new Promise((Wr => {
        let or = !1;
        const Vr = () => {
            or || (or = !0, clearTimeout(Zr), xr.delete(Vr), setTimeout(Wr, 0))
          },
          Zr = setTimeout(Vr, rr);
        0 !== mr ? xr.add(Vr) : Vr()
      }))
    }
  },
  40241: (rr, Wr, or) => {
    or.d(Wr, {
      d: () => Zr,
      f: () => Vr
    });
    const mr = 2;

    function xr(rr) {
      var Wr;
      return !0 !== (null === rr || void 0 === rr ? void 0 : rr.saveData) && !/2g$/.test(null !== (Wr = null === rr || void 0 === rr ? void 0 : rr.effectiveType) && void 0 !== Wr ? Wr : "")
    }

    function Vr() {
      return xr(navigator.connection)
    }

    function Zr() {
      return rr = navigator.connection, Wr = navigator.hardwareConcurrency, void 0 !== rr && xr(rr) && "cellular" !== rr.type && void 0 !== Wr && Wr > 0 && Wr <= mr;
      var rr, Wr
    }
  },
  42070: (rr, Wr, or) => {
    or.d(Wr, {
      d: () => Sr,
      f: () => Xr
    });
    var mr = or(860),
      xr = or(2208),
      Vr = or(1354),
      Zr = or(11519);
    const dr = [250, 500, 1e3, 2e3, 1250],
      Rr = 406;

    function gr(rr) {
      if ("object" !== typeof rr || null === rr) return !1;
      const {
        code: Wr,
        message: or
      } = rr, xr = mr.b.duplicateLobbyNameError;
      return (Wr === xr.code || Wr === Rr) && (or === xr.text || or === xr.text + mr.j)
    }
    async function Xr(rr, Wr) {
      let or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : xr.e;
      for (let xr = 0;; xr++) {
        let Zr;
        (0, Vr.t)(Wr);
        try {
          return await rr()
        } catch (mr) {
          if (Zr = dr[xr], void 0 === Zr || !gr(mr)) throw mr
        }
        await or(Zr, Wr)
      }
    }
    const nr = new Set([mr.b.duplicateLobbyNameError.code, mr.b.lobbyCantBeCreated.code, mr.b.roomDisposedEarlyError.code, mr.b.roomDisposedLateError.code, mr.b.serverRoomLimitReached.code]);

    function Sr(rr) {
      if (gr(rr)) return !0;
      const Wr = (0, Zr.j)(rr);
      return "number" === typeof Wr && nr.has(Wr)
    }
  },
  11511: (rr, Wr, or) => {
    or.d(Wr, {
      b: () => gr,
      c: () => Rr
    });
    var mr = or(423);

    function xr(rr) {
      if (!rr.startsWith("{")) return rr;
      let Wr;
      try {
        Wr = JSON.parse(rr)
      } catch {
        return rr
      }
      return function(rr) {
        if (null === (0, mr.$d)(rr)) return !1;
        const {
          params: Wr
        } = rr;
        return void 0 === Wr || "object" === typeof Wr && null !== Wr && Object.values(Wr).every((rr => "string" === typeof rr))
      }(Wr) ? Wr : rr
    }
    var Vr = or(1329),
      Zr = or(1383);

    function dr(rr) {
      return (0, Vr.s)(Zr.h.get().getCurrentLanguageCode(), rr.translationKey, rr.params)
    }

    function Rr(rr) {
      const Wr = xr(rr);
      return "string" === typeof Wr ? Wr : dr(Wr)
    }

    function gr(rr) {
      const Wr = xr(rr);
      return "string" === typeof Wr ? Wr : dr({
        translationKey: "moderation:kicked",
        params: {
          reason: dr(Wr)
        }
      })
    }
  },
  40244: (rr, Wr, or) => {
    or.d(Wr, {
      d: () => Qr,
      h: () => Fr
    });
    var mr = or(707),
      xr = or(128),
      Vr = or(971),
      Zr = or(705),
      dr = or(3656),
      Rr = or(423),
      gr = or(715),
      Xr = or(2181),
      nr = or(1459),
      Sr = or(6264),
      Er = or(103),
      Br = or(773),
      Nr = or(2083),
      Ur = or(742),
      zr = or(40251),
      Dr = or(37),
      pr = or(1135),
      Kr = or(978),
      Lr = or(39781),
      lr = or(1587);

    function Qr() {
      var rr, Wr;
      return [...null !== (rr = navigator.languages) && void 0 !== rr ? rr : [null !== (Wr = navigator.language) && void 0 !== Wr ? Wr : "none"], "en-Gb"]
    }

    function Fr(rr, Wr, or, Fr, ar) {
      const Cr = (0, mr.l)(Wr) ? (0, mr.n)(Wr) : null,
        Ar = rr.isLoggedIn() && void 0 !== (0, xr.d)(Vr.m, Br.siteUsed) ? (0, Kr.g)() : null,
        {
          review: fr
        } = (0, lr.c)(),
        wr = {
          cookies: (0, Nr.getAllCookiesForGameNameWithVariation)(Wr),
          isMobile: (0, Er.isMobile)(),
          isUsingCustomGameTexturePack: null !== Cr && ar(Cr),
          generalCookies: {
            joinDiscord: !!Dr.g.getItem("DiscordPressed"),
            newGo: Sr.d,
            ...rr.getMetricsCookies(),
            trafficCode: Fr,
            compliance: Er.compliance
          },
          browserInfo: {
            ua: window.navigator.userAgent,
            name: (0, Er.getBrowserName)(),
            version: (0, Er.getBrowserVersion)(),
            platform: navigator.platform,
            platformType: (0, Er.getPlatformType)(),
            deviceType: (0, Ur.e)()
          },
          isLoggedIn: rr.isLoggedIn(),
          lobbyName: or,
          languages: Qr(),
          version: Zr.b,
          siteUsed: Br.siteUsed,
          subsiteUsed: Br.subsiteUsed,
          playSessionId: (0, zr.j)(Wr),
          visitSessionId: (0, pr.getVisitSessionId)(),
          clientReason: Xr.o.reason,
          budgetBasis: (0, Lr.i)(),
          utcOffsetMinutes: (0, dr.j)(),
          ...null !== nr.l && {
            diagClaim: nr.l.claimId
          },
          ...null !== Ar && {
            webGpuLoss: Ar
          },
          ...null !== fr && {
            review: fr
          }
        };
      return null !== Cr && (0, Rr.Nc)(Cr) ? (wr.lobbyName = (0, mr.j)(Cr, (0, mr.m)(Wr), or), {
        roomName: `classic_${gr.e}`,
        joinOptions: wr
      }) : {
        roomName: Wr,
        joinOptions: wr
      }
    }
  },
  37262: (rr, Wr, or) => {
    or.d(Wr, {
      b: () => Vr,
      c: () => xr
    });
    let mr = null;

    function xr() {
      mr = performance.now()
    }

    function Vr() {
      return mr
    }
  },
  37307: (rr, Wr, or) => {
    or.d(Wr, {
      b: () => dr,
      d: () => Vr,
      e: () => Zr
    });
    var mr = or(37284);
    let xr = null;

    function Vr(rr) {
      xr = null === rr ? null : {
        ...rr
      }
    }

    function Zr(rr) {
      return null === xr ? rr : {
        horizontal: Math.min(rr.horizontal, xr.horizontal),
        vertical: Math.min(rr.vertical, xr.vertical)
      }
    }

    function dr(rr) {
      const [Wr, or] = (0, mr.c)(rr);
      return null === xr ? [Wr, or] : [Math.max(rr[0], Math.min(Wr, xr.horizontal)), Math.max(rr[1], Math.min(or, xr.vertical))]
    }
  },
  42086: (rr, Wr, or) => {
    or.d(Wr, {
      A: () => tr,
      D: () => Or,
      H: () => Gr,
      I: () => wr,
      M: () => Hr,
      N: () => qr,
      P: () => hr,
      e: () => ur,
      f: () => Ir,
      g: () => Ar,
      k: () => Tr,
      m: () => fr,
      n: () => Cr,
      p: () => er,
      t: () => kr,
      u: () => br,
      w: () => cr,
      y: () => yr
    });
    var mr = or(1667),
      xr = or(25),
      Vr = or(1432),
      Zr = or(3903),
      dr = or(7020),
      Rr = or(6985),
      gr = or(5767);
    let Xr, nr = !1,
      Sr = !1,
      Er = !1,
      Br = !1;
    const Nr = 1300,
      Ur = 3e3;
    let zr = 0,
      Dr = !1,
      pr = !1,
      Kr = 0;
    const Lr = 2;
    let lr = !1,
      Qr = !1;
    const Fr = new Set,
      ar = new Set;

    function Cr() {
      return nr
    }

    function Ar() {
      return pr
    }

    function fr() {
      return Qr
    }

    function wr() {
      return (0, Vr.x)() && !Qr
    }

    function Or(rr) {
      let Wr = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      if (rr !== Qr) {
        Qr = rr;
        for (const rr of [...ar]) rr(Qr);
        Wr && qr()
      }
    }

    function kr(rr) {
      return ar.add(rr), () => {
        ar.delete(rr)
      }
    }

    function hr() {
      (0, dr.h)(Zr.y.Menu, (0, Vr.x)() ? 0 : Zr.y.Menu)
    }

    function cr() {
      pr = !1, Kr = 0, hr(), qr()
    }

    function br(rr) {
      return Fr.add(rr), () => {
        Fr.delete(rr)
      }
    }

    function Gr(rr) {
      Sr = !1, rr !== nr && (nr = rr, Br = !1, clearTimeout(Xr), Er = !nr && lr, nr ? (Dr = !1, pr = !1, Kr = 0) : wr() && !lr && (pr = !0), lr = !1, nr && !wr() && sr(), ir(), Er && qr())
    }

    function tr(rr) {
      rr !== Dr && (Dr = rr, rr || qr())
    }

    function er() {
      Sr = !1, Br || !0 !== (0, gr.k)() || (Br = !0, clearTimeout(Xr), Xr = setTimeout(vr, Nr))
    }

    function Ir() {
      return (!Sr || performance.now() - zr > Ur) && (Sr = (0, Rr.N)().lockPointer(), zr = performance.now()), Sr
    }

    function vr() {
      Mr() && Jr() && Ir()
    }

    function Mr() {
      return wr() && !nr && !Dr && !(0, mr.k)()
    }

    function Jr() {
      return Er && (!navigator.userAgent.includes("Firefox/") || Boolean(document.fullscreenElement)) || (0, gr.c)()
    }

    function qr() {
      wr() ? Mr() && !pr && Jr() && Ir() : nr && !lr && sr()
    }

    function Hr() {
      pr ? (0, gr.g)() ? Yr() : Kr = Lr : qr()
    }

    function ur() {
      Kr > 0 && 0 === --Kr && Yr()
    }

    function Tr() {
      Kr = 0
    }

    function Yr() {
      Mr() && !0 === (0, gr.k)() && Ir()
    }

    function sr() {
      lr = !0, (0, Rr.N)().unlockPointer()
    }

    function yr() {
      Sr = !1, Er = !1, Br = !1, clearTimeout(Xr), Dr = !1, pr = !1, Kr = 0, lr = !1;
      const rr = nr;
      nr = !1, rr && ir()
    }

    function ir() {
      for (const rr of [...Fr]) rr(nr);
      xr.l.Un("pointerLockUpdate", nr)
    }
  },
  40936: (rr, Wr, or) => {
    or.d(Wr, {
      c: () => Sr,
      e: () => dr,
      h: () => nr,
      i: () => gr,
      k: () => Zr,
      o: () => Xr,
      p: () => Rr
    });
    let mr = null,
      xr = null,
      Vr = null;

    function Zr(rr) {
      mr = rr
    }

    function dr() {
      return mr
    }

    function Rr(rr) {
      xr = rr
    }

    function gr() {
      return xr
    }

    function Xr(rr) {
      Vr = rr
    }

    function nr() {
      return Vr
    }

    function Sr() {
      var rr, Wr;
      return !0 === (null === (rr = xr) || void 0 === rr || null === (Wr = rr.currentViewer) || void 0 === Wr ? void 0 : Wr.inPlayback)
    }
  },
  6985: (rr, Wr, or) => {
    or.d(Wr, {
      D: () => Lr,
      E: () => Cr,
      G: () => Ar,
      H: () => fr,
      J: () => Dr,
      K: () => Zr,
      N: () => dr,
      Q: () => ar,
      e: () => Fr,
      i: () => Kr,
      l: () => Or,
      n: () => wr,
      r: () => zr,
      v: () => lr,
      z: () => pr
    });
    var mr = or(6992);
    const xr = {
      lockPointer: () => !1,
      unlockPointer: () => {},
      leaveGame: () => {}
    };
    let Vr = xr;

    function Zr(rr) {
      Vr = null !== rr && void 0 !== rr ? rr : xr
    }

    function dr() {
      return Vr
    }
    const Rr = new Set,
      gr = new Set;
    let Xr = -1;
    const nr = new Set,
      Sr = new Set;
    let Er = 0,
      Br = 0;
    const Nr = new Set,
      Ur = new Set;

    function zr(rr) {
      return Rr.add(rr), () => {
        Rr.delete(rr)
      }
    }

    function Dr(rr, Wr) {
      for (const mr of Rr) try {
        mr(rr)
      } catch (or) {
        Wr(or)
      }
    }

    function pr(rr) {
      return gr.add(rr), () => {
        gr.delete(rr)
      }
    }

    function Kr(rr, Wr) {
      const or = Xr < 0 ? 0 : rr - Xr;
      Xr = rr;
      for (const xr of gr) try {
        xr(or)
      } catch (mr) {
        Wr(mr)
      }
    }

    function Lr(rr) {
      return nr.add(rr), () => {
        nr.delete(rr)
      }
    }

    function lr(rr) {
      return Sr.add(rr), () => {
        Sr.delete(rr)
      }
    }
    let Qr = 0;

    function Fr(rr) {
      Qr += rr
    }

    function ar() {
      const rr = Qr;
      return Qr = 0, rr
    }

    function Cr(rr) {
      return Nr.add(rr), () => {
        Nr.delete(rr)
      }
    }

    function Ar(rr) {
      return Ur.add(rr), () => {
        Ur.delete(rr)
      }
    }

    function fr() {
      Er = 0, Br = 0, Xr = -1
    }

    function wr(rr, Wr) {
      if ("paced" === rr) return Br += Wr, null;
      if ("drawn" !== rr && "skipped" !== rr) return null;
      const or = Wr + Br;
      return Br = 0, or
    }

    function Or(rr, Wr, or, xr) {
      const Vr = (0, mr.i)(Wr),
        Zr = rr > 0 ? performance.now() : 0;
      for (let mr = 0; mr < rr; mr++)
        for (const rr of Nr) try {
          rr()
        } catch (dr) {
          xr(dr)
        }
      if (rr > 0 && Fr(performance.now() - Zr), null !== or) {
        for (const rr of nr) try {
          rr(or)
        } catch (dr) {
          xr(dr)
        }
        Er += or
      }
      if ("drawn" === Wr) {
        const rr = Er;
        Er = 0;
        for (const Wr of Sr) try {
          Wr(rr)
        } catch (dr) {
          xr(dr)
        }
      }
      for (const mr of Ur) try {
        mr(rr, Vr)
      } catch (dr) {
        xr(dr)
      }
    }
  },
  41977: (rr, Wr, or) => {
    or.d(Wr, {
      e: () => Rr
    });
    var mr = or(41982),
      xr = or(40599);

    function Vr(rr) {
      return {
        current: () => rr,
        watch: () => () => {}
      }
    }

    function Zr() {}
    const dr = Object.freeze([0, 0, 0]),
      Rr = {
        states: {
          health: Vr({
            health: null,
            maxHealth: null,
            shield: null,
            maxShield: null
          }),
          inventory: Vr({
            player: [],
            chestOrCreative: [],
            chest: null,
            creative: !1,
            selectedSlot: 0,
            freeSlots: 0
          }),
          hotbar: Vr({
            items: [],
            ammo: 0,
            selectedSlot: null
          }),
          stationItems: Vr({
            enchantable: {},
            salvageable: {}
          }),
          itemInfo: Vr({}),
          creativeVisibility: Vr({
            publicLobby: !1,
            shownInGame: {}
          }),
          aura: Vr(null),
          heldItemAim: Vr({
            gun: !1,
            aimable: !1,
            chargeName: null
          }),
          crouching: Vr(!1),
          gliderBoostFuel: Vr(0),
          flight: Vr({
            canFly: !1,
            flying: !1
          }),
          crafting: Vr({
            focus: null,
            recipes: [],
            detail: null
          }),
          players: Vr({
            ids: [],
            byId: {},
            localId: null
          }),
          lobbyLeaderboardRows: Vr({}),
          fullInventory: Vr(!1),
          crosshairTarget: Vr({
            interactPrompt: null,
            blockText: null,
            neededTool: null
          }),
          localPlayerAlive: Vr(!0),
          freeCamera: Vr({
            allowed: !1,
            movesFly: !1
          }),
          replay: Vr(null),
          replayEdits: Vr(null),
          replayRecorder: Vr(xr.c),
          replayVideoExporting: Vr(!1)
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
          selectHotbarSlot: Zr,
          removeInventoryItem: () => !1,
          swapInventorySlots: () => !1,
          moveInventoryItem: () => !1,
          quickMoveInventoryItem: () => null,
          closeChest: Zr,
          setInventoryOpen: Zr,
          changeIronChestPasskey: Zr,
          dragReplayCamera: Zr,
          applyTemporaryThirdPerson: Zr,
          holdEmoteWheel: Zr,
          recordFlyingMiddleText: Zr,
          focusCrafting: Zr,
          craftRecipe: () => ({
            Eg: 0,
            EX: null,
            amountAddedToSlot: 0
          }),
          salvageItem: () => !1,
          enchantItem: Zr,
          setShopOpen: Zr,
          buyShopItem: Zr,
          saveBedwarsQuickBuy: Zr,
          lobbyManage: Zr,
          sendChatMessage: () => !1,
          ignorePlayer: Zr,
          reportPlayer: Zr,
          reportWorldCodeChat: Zr,
          requestDiscordReportKey: Zr,
          reportLobbyOrGame: Zr,
          playEmote: Zr,
          updateMyCosmetic: Zr,
          writeOnBoard: Zr,
          writeBook: Zr,
          writeNameTag: Zr,
          setCustomLobbyBlock: Zr,
          openIronChest: Zr,
          sendCodeCollab: Zr,
          clickCodeBlock: Zr,
          bindCustomButtonKeys: Zr,
          pressCustomButton: Zr,
          moveReplayFreecam: Zr,
          holdReplayFreecamVertical: Zr,
          respawn: Zr,
          wakeUp: Zr,
          requestLeaderboard: Zr,
          completeTask: Zr,
          setServerCookie: Zr,
          achievementRequest: Zr,
          answerUiRequest: Zr,
          chooseRewardedAd: Zr,
          setCameraZoom: Zr,
          setFreeCameraMovesFly: Zr,
          setBlockHighlight: Zr,
          setCrosshairInteractPrompt: Zr,
          setLookSensitivity: Zr,
          replayAction: Zr,
          setReplayPlaying: Zr,
          seekReplay: Zr,
          setReplayCameraMode: Zr,
          syncReplayCameraMode: Zr,
          setReplayCameraKeyframe: Zr,
          moveReplayCameraKeyframe: Zr,
          deleteReplayCameraKeyframes: Zr,
          setReplayPlaybackMark: Zr,
          cropReplay: () => !1,
          holdReplayForShaderPackFailure: Zr,
          exportReplayVideo: Zr,
          toggleRecording: Zr,
          saveClip: Zr,
          setRecorderPrefs: Zr,
          setReplayViewerOpen: Zr
        },
        queries: {
          enchantingOffer: () => ({
            perks: [],
            options: []
          }),
          worldCodeAiChunk: () => mr.d,
          worldCodeAiGameState: () => mr.h
        },
        lookups: {
          localPos: () => dr,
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
  7016: (rr, Wr, or) => {
    or.d(Wr, {
      d: () => xr,
      e: () => Vr,
      g: () => Zr,
      k: () => mr,
      o: () => dr
    });
    const mr = {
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
      xr = ["forward", "backward", "left", "right", "sprint", "jump", "crouch", "primary-fire", "alt-fire", "SpecialAction1", "SpecialAction2", "ReloadGun", "DropItem", "mid-fire", "Zoom", "SwapCameraZoom", "OpenInventory", "OpenLobbyLeaderboard", "OpenShop", "OpenCharacterCustomization", "OpenSettings", "OpenInviteLink", "OpenTasksAndLeaderboard", "OpenCodeEditor", "OpenEmoteWheel", "HideUi", "ShowDebugOverlay", "HotBarSlot1", "HotBarSlot2", "HotBarSlot3", "HotBarSlot4", "HotBarSlot5", "HotBarSlot6", "HotBarSlot7", "HotBarSlot8", "HotBarSlot9", "HotBarSlot10", "toggleFreeCam", "freeCamForward", "freeCamBackward", "freeCamLeft", "freeCamRight", "freeCamUp", "freeCamDown", "recordGame", "recordClip", "replayViewerOpen", "replayPlayPause", "replaySkipBack", "replaySkipForward", "replayChangeCameraMode", "replayLoad", "replaySave", "replaySaveAs", "replayExit", "replaySpeedUp", "replaySpeedDown", "replayTimelineZoomIn", "replayTimelineZoomOut", "replayRecordKeyframe", "replayExportVideo", "AltHeld", "CtrlCrouch", "KeyYPressed", "KeyXPressed", "ToggleFullCoordinateOverlay", "TouchAction1", "TouchAction2", "TouchAction3", "TouchDig", "TouchHold", "TouchTap", "TouchInteract", "TouchBoost", "Custom0", "Custom1", "Custom2", "Custom3", "Custom4", "Custom5", "Custom6", "Custom7", "Custom8", "Custom9", "Custom10", "Custom11", "Custom12", "Custom13", "Custom14", "Custom15"],
      Vr = {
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
      Zr = {
        jump: [188],
        crouch: [189],
        SwapCameraZoom: [190],
        Zoom: [191],
        "primary-fire": [195],
        "alt-fire": [196]
      },
      dr = [16]
  },
  41999: (rr, Wr, or) => {
    or.d(Wr, {
      c: () => Zr,
      f: () => Vr,
      i: () => xr
    });
    let mr = null;

    function xr(rr) {
      mr = rr
    }

    function Vr(rr) {
      mr === rr && (mr = null)
    }

    function Zr() {
      var rr;
      null === (rr = mr) || void 0 === rr || rr()
    }
  },
  41851: (rr, Wr, or) => {
    or.d(Wr, {
      c: () => Zr
    });
    var mr = or(3903),
      xr = or(3911);

    function Vr() {
      document.pointerLockElement && document.exitPointerLock()
    }

    function Zr() {
      let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Vr;
      (0, xr.v)(mr.h.PointerLock, mr.l.Releasing, 0, 0, 0), rr()
    }
  },
  40463: (rr, Wr, or) => {
    or.d(Wr, {
      e: () => Er,
      i: () => Sr,
      j: () => Nr,
      l: () => Kr,
      m: () => nr
    });
    var mr = or(20),
      xr = or(3903),
      Vr = or(3911),
      Zr = or(3919),
      dr = or(4074),
      Rr = or(25);
    let gr = !1;
    const Xr = [0, 0];

    function nr(rr, Wr) {
      if (gr = 0 !== rr || 0 !== Wr, (0, Zr.b)() && gr) return !1;
      const or = (0, Vr.v)(xr.h.Joystick, 0, rr, Wr, 0);
      return or && (Xr[0] = rr, Xr[1] = Wr), or
    }

    function Sr() {
      return gr
    }
    const Er = {
      Action1: 1,
      Action2: 2,
      Action3: 3,
      Attack: 4,
      Use: 5,
      Interact: 6,
      Boost: 7
    };

    function Br(rr) {
      return rr.classList.contains("TouchKeyHit") && Ur() ? null : rr.firstElementChild
    }

    function Nr(rr) {
      return rr.classList.contains("TouchKeyHit") && !rr.classList.contains("CanvasZone") ? {
        whole: !Ur(),
        keyBox: null
      } : {
        whole: !1,
        keyBox: zr(Br(rr))
      }
    }

    function Ur() {
      return document.documentElement.classList.contains(dr.i)
    }

    function zr(rr) {
      return !(rr instanceof HTMLElement) || rr.offsetWidth <= 0 || rr.offsetHeight <= 0 ? null : {
        width: rr.offsetWidth,
        height: rr.offsetHeight
      }
    }

    function Dr(rr, Wr) {
      const or = rr => Math.min(65535, Math.round(4 * rr));
      return (or(rr) | or(Wr) << 16) >>> 0
    }

    function pr(rr) {
      return {
        x: rr.left + rr.width / 2,
        y: rr.top + rr.height / 2,
        radius: Math.min(rr.width, rr.height) / 2
      }
    }
    const Kr = new class {
      constructor(rr) {
        this.write = rr, this.elements = new Map, this.canvasLeft = 0, this.canvasTop = 0
      }
      set(rr, Wr) {
        let or = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        Wr ? this.elements.set(rr, {
          element: Wr,
          hidden: or
        }) : this.elements.delete(rr), this.measureOne(rr)
      }
      measure() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
          left: this.canvasLeft,
          top: this.canvasTop
        };
        this.canvasLeft = rr.left, this.canvasTop = rr.top;
        for (const Wr of this.elements.keys()) this.measureOne(Wr)
      }
      hitZone(rr, Wr) {
        let or = null,
          mr = 1;
        for (const xr of this.elements.keys()) {
          const Vr = this.shown(xr);
          if (!Vr) continue;
          const {
            rect: Zr,
            element: dr
          } = Vr, Rr = pr(Zr), gr = Math.max(0, Zr.width / 2 - Rr.radius), Xr = Math.max(0, Zr.height / 2 - Rr.radius), nr = Math.max(0, Math.abs(rr - Rr.x) - gr), Sr = Math.max(0, Math.abs(Wr - Rr.y) - Xr), Er = dr.firstElementChild;
          let Nr = Math.hypot(nr, Sr) / Rr.radius;
          const Ur = zr(Br(dr));
          Ur && (Nr = Math.min(Nr, Math.max(2 * Math.abs(rr - Rr.x) / Ur.width, 2 * Math.abs(Wr - Rr.y) / Ur.height))), Nr < mr && (or = {
            code: xr,
            element: dr,
            key: Er,
            ...Rr
          }, mr = Nr)
        }
        return or
      }
      measureOne(rr) {
        const Wr = this.shown(rr);
        if (!Wr) return void this.write(xr.h.TouchZone, rr, 0, 0, 0);
        const {
          rect: or,
          element: mr
        } = Wr, Vr = pr(or);
        this.write(xr.h.TouchZone, rr, Vr.x - this.canvasLeft, Vr.y - this.canvasTop, Dr(or.width, or.height));
        const Zr = zr(Br(mr));
        this.write(xr.h.TouchZone, 256 | rr, 0, 0, Zr ? Dr(Zr.width, Zr.height) : 0)
      }
      shown(rr) {
        const Wr = this.elements.get(rr),
          or = mr.d.get("worldPanelHud");
        if (!Wr || Wr.hidden || "none" === or) return null;
        const xr = Wr.element.getBoundingClientRect();
        return xr.width <= 0 || xr.height <= 0 ? null : {
          rect: xr,
          element: Wr.element
        }
      }
    }(Vr.v);
    (0, Rr.m)(dr.c, (() => {
      Kr.measure()
    }))
  },
  7020: (rr, Wr, or) => {
    or.d(Wr, {
      d: () => dr,
      g: () => Zr,
      h: () => gr
    });
    var mr = or(3903),
      xr = or(3911);
    const Vr = new Set(["button", "checkbox", "color", "file", "image", "radio", "range", "reset", "submit"]);

    function Zr(rr) {
      return rr instanceof HTMLElement && (!!(rr.isContentEditable || rr instanceof HTMLTextAreaElement || rr instanceof HTMLSelectElement) || rr instanceof HTMLInputElement && !Vr.has(rr.type))
    }

    function dr(rr) {
      let Wr = null;
      const or = or => {
          const xr = Zr(or);
          xr !== Wr && (Wr = xr, rr(mr.h.UiCapture, mr.y.Keyboard, 0, 0, xr ? mr.y.Keyboard : 0))
        },
        xr = rr => {
          or(rr.target)
        },
        Vr = rr => {
          or(rr.relatedTarget)
        },
        dr = () => {
          or(document.activeElement)
        },
        Rr = {
          capture: !0,
          passive: !0
        };
      return document.addEventListener("focusin", xr, Rr), document.addEventListener("focusout", Vr, Rr), document.addEventListener("keydown", dr, Rr), or(document.activeElement), () => {
        document.removeEventListener("focusin", xr, Rr), document.removeEventListener("focusout", Vr, Rr), document.removeEventListener("keydown", dr, Rr)
      }
    }
    const Rr = new Map;

    function gr(rr, Wr) {
      var or;
      let mr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ui";
      Rr.set(mr, (null !== (or = Rr.get(mr)) && void 0 !== or ? or : 0) & ~rr | Wr & rr);
      let Vr = 0;
      for (const xr of Rr.values()) Vr |= xr;
      return (0, xr.B)(rr, Vr & rr)
    }
  },
  42075: (rr, Wr, or) => {
    or.d(Wr, {
      e: () => zr,
      g: () => Dr
    });
    var mr = or(42078),
      xr = or(2058),
      Vr = or(860),
      Zr = or(2031),
      dr = or(2174),
      Rr = or(1343),
      gr = or(773),
      Xr = or(1270);
    async function nr(rr, Wr) {
      const {
        "3PSIDMCPP": or
      } = await (0, Xr.postJsonWithMetricsCookiesAndJsonResponse)(`${Rr.clientSideServerUrls.indexUrl}/index/app-attestation`, Wr, {
        retries: 0
      }, rr.getMetricsCookies());
      rr.setAppAttestedAuthJwt(or)
    }
    async function Sr(rr) {
      if ("mobileAndroid" === gr.siteUsed && await async function(rr) {
          try {
            return await nr(rr, {
              trafficCode: await rr.getTrafficCode()
            }), !0
          } catch (Wr) {
            return console.log("The traffic code didn't attest the app; asking it for a token:", Wr), !1
          }
        }(rr)) return !0;
      try {
        const {
          token: Wr
        } = await (0, dr.c)();
        return await nr(rr, {
          appCheckToken: Wr
        }), !0
      } catch (Wr) {
        return Wr instanceof xr.e && "failed" === Wr.code ? (console.warn("The app couldn't get an App Check token:", Wr), rr.markAppAttestationTried()) : console.error("Failed to attest the app:", Wr), !1
      }
    }
    async function Er(rr, Wr) {
      return function(rr) {
        return "object" === typeof rr && null !== rr && rr.code === Vr.b.VpnIp.code
      }(Wr) && function(rr) {
        return Zr.appBridge.supports("appCheck") && rr.isLoggedIn() && !rr.hasTriedAppAttestation()
      }(rr) && await Sr(rr)
    }
    var Br = or(40244),
      Nr = or(39726),
      Ur = or(39887);
    const zr = mr.e.timeForPlayerToConnect - 1e4;
    async function Dr(rr, Wr, or, mr) {
      let xr;
      try {
        xr = await rr.getTrafficCode()
      } catch (Xr) {
        throw console.error("[bloxd-wasm-client] could not get a traffic code", Xr), new Ur.z(Xr)
      }
      const {
        gameNameWithVariation: Vr,
        lobbyName: Zr
      } = Wr, dr = () => {
        const Wr = (0, Br.h)(rr, Vr, Zr, xr, (rr => {
          var Wr;
          return null !== (Wr = null === or || void 0 === or ? void 0 : or.isUsingCustomGameTexturePack(rr)) && void 0 !== Wr && Wr
        }));
        Wr.joinOptions.wasmClient = !0;
        const dr = (0, Nr.L)();
        return null !== dr && (Wr.joinOptions.renderBackend = dr), Wr.joinOptions.joinAdHold = mr, Wr
      }, {
        roomName: Rr,
        joinOptions: gr
      } = dr();
      return {
        endpoint: Wr.endpoint,
        roomName: Rr,
        joinOptions: gr,
        session: {
          gameNameWithVariation: Vr,
          lobbyName: Zr,
          playerDbId: rr.whamm
        },
        optionsAfterRefusal: async Wr => await Er(rr, Wr) ? dr().joinOptions : null
      }
    }
  },
  7232: (rr, Wr, or) => {
    function mr(rr, Wr) {
      return Zr(rr, Wr)
    }

    function xr(rr, Wr) {
      return Zr(Vr(rr), Vr(Wr))
    }

    function Vr(rr) {
      var Wr, or, mr, xr, Vr;
      return {
        textureOverrides: null !== (Wr = rr.textureOverrides) && void 0 !== Wr ? Wr : {},
        modelOverrides: null !== (or = rr.modelOverrides) && void 0 !== or ? or : {},
        skyBoxes: null !== (mr = rr.skyBoxes) && void 0 !== mr ? mr : {},
        customCss: null !== (xr = rr.customCss) && void 0 !== xr ? xr : {
          fontFaces: [],
          classStyles: {}
        },
        animations: null !== (Vr = rr.animations) && void 0 !== Vr ? Vr : {}
      }
    }

    function Zr(rr, Wr) {
      if (rr === Wr) return !0;
      if ("object" !== typeof rr || "object" !== typeof Wr || null === rr || null === Wr || Array.isArray(rr) !== Array.isArray(Wr)) return !1;
      const or = rr,
        mr = Wr,
        xr = Object.keys(or);
      return xr.length === Object.keys(mr).length && xr.every((rr => Object.prototype.hasOwnProperty.call(mr, rr) && Zr(or[rr], mr[rr])))
    }
    or.d(Wr, {
      b: () => xr,
      c: () => mr
    })
  },
  42116: (rr, Wr, or) => {
    or.d(Wr, {
      b: () => lr,
      f: () => Kr,
      i: () => Nr,
      k: () => Br
    });
    var mr = or(2208),
      xr = or(1354),
      Vr = or(42070),
      Zr = or(8699),
      dr = or(39903),
      Rr = or(39887);
    const gr = {
        "X-Requested-With": "XMLHtttpRequest"
      },
      Xr = 3,
      nr = [500, 1500];

    function Sr(rr) {
      const Wr = new URL(rr);
      return {
        secure: "https:" === Wr.protocol || "wss:" === Wr.protocol,
        host: Wr.host,
        pathname: Wr.pathname.replace(/\/+$/, ""),
        search: Wr.searchParams.toString()
      }
    }

    function Er(rr, Wr, or) {
      const {
        secure: mr,
        host: xr,
        pathname: Vr,
        search: Zr
      } = Sr(rr);
      return `${mr?"https":"http"}://${xr}${Vr}/matchmake/${Wr}/${encodeURIComponent(or)}${Zr?`?${Zr}`:""}`
    }

    function Br(rr, Wr) {
      var or;
      const mr = null !== (or = Wr.protocol) && void 0 !== or ? or : "ws";
      if ("ws" !== mr) throw new Error(`seat reservation asks for the ${mr} transport`);
      const {
        secure: xr,
        host: Vr,
        pathname: Zr,
        search: dr
      } = Sr(rr), Rr = new URLSearchParams(dr);
      Rr.append("sessionId", Wr.sessionId), Wr.reconnectionToken && Rr.append("reconnectionToken", Wr.reconnectionToken);
      return `${xr?"wss":"ws"}://${Wr.room.publicAddress||`${Vr}${Zr}`}/${Wr.room.processId}/${Wr.room.roomId}?${Rr.toString()}`
    }
    async function Nr(rr, Wr, or) {
      var dr;
      let gr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const Sr = null !== (dr = gr.sleep) && void 0 !== dr ? dr : mr.e,
        Br = new xr.b(gr.signal),
        Nr = new Zr.d((() => {
          (0, xr.h)(Br.controller, new Zr.e("seat"))
        })),
        {
          signal: pr
        } = Br;
      try {
        const mr = await (0, Vr.f)((() => async function(rr, Wr, or, mr) {
          var Vr;
          const {
            signal: Zr,
            sleep: dr
          } = mr, gr = Er(rr, "joinOrCreate", Wr), Sr = JSON.stringify(or);
          let Br = null;
          for (let Er = 0; Er < Xr; Er++) {
            var Nr;
            if (Er > 0) await dr(null !== (Nr = nr[Er - 1]) && void 0 !== Nr ? Nr : 1500, Zr);
            let rr;
            (0, xr.t)(Zr);
            try {
              rr = await zr(gr, Sr, mr)
            } catch (pr) {
              (0, xr.t)(Zr), Br = Ur(pr);
              continue
            }
            const {
              response: Wr,
              answer: or,
              refusal: Vr,
              lost: Xr
            } = rr;
            if (null === Xr) {
              if (null !== Vr) throw Dr(Vr, or);
              if (Wr.ok && null !== or && Qr(or)) return or;
              Br = new Rr.x(`seat request answered HTTP ${Wr.status}${null===or?" without JSON":" without a seat"}`, !1, void 0, Wr.status)
            } else Br = Ur(Xr.error)
          }
          throw null !== (Vr = Br) && void 0 !== Vr ? Vr : new Rr.x("seat request made no attempt", !1)
        }(rr, Wr, or, {
          ...gr,
          signal: pr,
          sleep: Sr
        })), pr, Sr);
        return Nr.answered(), mr
      } finally {
        Nr.stop(), Br.unfollow()
      }
    }

    function Ur(rr) {
      return new Rr.x(rr instanceof Error ? rr.message : String(rr), !0, rr)
    }
    async function zr(rr, Wr, or) {
      var mr;
      const {
        signal: Vr
      } = or, Zr = null !== (mr = or.fetch) && void 0 !== mr ? mr : fetch, dr = await Zr(rr, {
        method: "POST",
        headers: {
          ...gr,
          Accept: "application/json",
          "Content-Type": "application/json"
        },
        body: Wr,
        credentials: "include",
        signal: Vr
      }), {
        answer: Rr,
        lost: Xr
      } = await async function(rr) {
        try {
          const Wr = await rr.json();
          return {
            answer: "object" === typeof Wr && null !== Wr ? Wr : null,
            lost: null
          }
        } catch (Wr) {
          return {
            answer: null,
            lost: Wr instanceof SyntaxError ? null : {
              error: Wr
            }
          }
        }
      }(dr), nr = null !== Rr && "string" === typeof Rr.error ? Rr.error : null;
      var Sr;
      null !== nr && (null === (Sr = or.onRefusal) || void 0 === Sr || Sr.call(or));
      return (0, xr.t)(Vr), {
        response: dr,
        answer: Rr,
        refusal: nr,
        lost: Xr
      }
    }

    function Dr(rr, Wr) {
      return new Rr.q(rr, "number" === typeof(null === Wr || void 0 === Wr ? void 0 : Wr.code) ? Wr.code : 0, (0, dr.j)(rr).text)
    }
    class pr extends Error {
      constructor(rr, Wr) {
        super(rr), this.code = Wr, this.name = "SeatHttpError"
      }
    }
    async function Kr(rr, Wr, or) {
      let mr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const {
        response: xr,
        answer: Vr,
        refusal: Zr,
        lost: dr
      } = await zr(Er(rr, "reconnect", Wr), JSON.stringify({
        reconnectionToken: or
      }), mr);
      if (null !== dr) throw dr.error;
      if (!xr.ok) {
        const rr = null !== Vr && "number" === typeof Vr.code && 0 !== Vr.code ? Vr.code : xr.status;
        throw new pr(`the seat's reconnect was refused: ${null!==Zr&&void 0!==Zr?Zr:`HTTP ${xr.status}`}`, rr)
      }
      if (null !== Zr) throw Dr(Zr, Vr);
      if (null === Vr || !Qr(Vr)) throw new Error("the seat's reconnect answered " + (null === Vr ? "without JSON" : "without a seat"));
      return {
        ...Vr,
        reconnectionToken: or
      }
    }
    const Lr = 10;

    function lr(rr) {
      if (rr.byteLength < 2 || rr[0] !== Lr) return null;
      const Wr = 2 + rr[1];
      return Wr > rr.byteLength ? null : (new TextDecoder).decode(rr.subarray(2, Wr))
    }

    function Qr(rr) {
      const Wr = rr.room;
      return "string" === typeof rr.sessionId && "object" === typeof Wr && null !== Wr && "string" === typeof Wr.roomId && "string" === typeof Wr.processId && "string" === typeof Wr.name
    }
  },
  41926: (rr, Wr, or) => {
    or.d(Wr, {
      B: () => Qr,
      C: () => wr,
      D: () => Kr,
      F: () => Lr,
      I: () => Ur,
      L: () => Cr,
      M: () => kr,
      O: () => Br,
      Q: () => Gr,
      R: () => Dr,
      V: () => zr,
      W: () => pr,
      _: () => lr,
      d: () => xr,
      e: () => cr,
      g: () => hr,
      h: () => Or,
      k: () => Er,
      n: () => Nr,
      q: () => fr,
      r: () => Fr,
      v: () => br,
      w: () => Ar,
      y: () => ar
    });
    var mr = or(3647);
    const xr = {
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

    function Vr(rr, Wr) {
      return !ArrayBuffer.isView(rr) || rr instanceof DataView ? Array.isArray(rr) ? rr.map((rr => Wr(rr))) : rr : Array.from(rr, (rr => Wr(rr)))
    }

    function Zr(rr) {
      if ("string" !== typeof rr) return rr;
      for (let Wr = 0; Wr < rr.length; Wr++) {
        const or = rr.charCodeAt(Wr);
        if (or >= 55296 && or <= 57343) return Rr.decode(dr.encode(rr))
      }
      return rr
    }
    const dr = new TextEncoder,
      Rr = new TextDecoder;

    function gr(rr) {
      return rr
    }
    let Xr;

    function nr(rr) {
      return null === rr || "object" !== typeof rr ? rr : [Zr(rr.policy), Zr(rr.eR)]
    }

    function Sr(rr) {
      return null === rr || "object" !== typeof rr ? rr : [Vr(rr.OW, gr), Vr(rr.tR, gr)]
    }

    function Er(rr) {
      return null === (Wr = rr) || "object" !== typeof Wr ? Wr : [Zr(Wr.LZ), Zr(Wr.lZ)];
      var Wr
    }

    function Br(rr) {
      return null === (Wr = rr) || "object" !== typeof Wr ? Wr : [Wr.id, Wr.En];
      var Wr
    }

    function Nr(rr) {
      return null === (Wr = rr) || "object" !== typeof Wr ? Wr : [Wr.po, Zr(Wr.Ko), Wr.Qo, Zr(Wr.Co), Wr.Oo, Wr.ko, Wr.CX, Zr(Wr.AX), Zr(Wr.fX)];
      var Wr
    }

    function Ur(rr) {
      return null === (Wr = rr) || "object" !== typeof Wr ? Wr : [Vr(Wr.cX, gr), Wr.bX];
      var Wr
    }

    function zr(rr) {
      return null === (Wr = rr) || "object" !== typeof Wr ? Wr : [Vr(Wr.PX, (rr => Zr(rr))), Zr(Wr.jX), Wr.rn];
      var Wr
    }

    function Dr(rr) {
      return null === (Wr = rr) || "object" !== typeof Wr ? Wr : [Vr(Wr.Ug, gr), Zr(Wr.zg), Zr(Wr.Dg), Wr.pg];
      var Wr
    }

    function pr(rr) {
      return null === (Wr = rr) || "object" !== typeof Wr ? Wr : [Zr(Wr.OV), Zr(Wr.kV)];
      var Wr
    }

    function Kr(rr) {
      return null === (Wr = rr) || "object" !== typeof Wr ? Wr : [Zr(Wr.BX)];
      var Wr
    }

    function Lr(rr) {
      return Zr(rr)
    }

    function lr(rr) {
      return null === (Wr = rr) || "object" !== typeof Wr ? Wr : [Zr(Wr.NX), Zr(Wr.UX), Zr(Wr.policy), Zr(Wr.eR), Vr(Wr.zX, (rr => Zr(rr)))];
      var Wr
    }

    function Qr(rr) {
      return nr(rr)
    }

    function Fr(rr) {
      return nr(rr)
    }

    function ar(rr) {
      return null === (Wr = rr) || "object" !== typeof Wr ? Wr : [Zr(Wr.aX)];
      var Wr
    }

    function Cr(rr) {
      return rr
    }

    function Ar(rr) {
      return null === (Wr = rr) || "object" !== typeof Wr ? Wr : [Zr(Wr.Bn), Zr(Wr.Nn)];
      var Wr
    }

    function fr(rr) {
      return Zr(rr)
    }

    function wr(rr) {
      return Sr(rr)
    }

    function Or(rr) {
      return Sr(rr)
    }

    function kr(rr) {
      return null === (Wr = rr) || "object" !== typeof Wr ? Wr : [Zr(Wr.iX)];
      var Wr
    }

    function hr(rr) {
      return (Xr ??= (0, mr.i)().map((rr => rr.name)), Xr).map((Wr => {
        return "string" === typeof(or = rr[Wr]) ? Zr(or) : Vr(or, gr);
        var or
      }))
    }

    function cr(rr) {
      return Zr(rr)
    }

    function br(rr) {
      return null === (Wr = rr) || "object" !== typeof Wr ? Wr : [Zr(Wr.QX), Zr(Wr.FX)];
      var Wr
    }

    function Gr(rr) {
      return null === (Wr = rr) || "object" !== typeof Wr ? Wr : [Wr.DX, Wr.pX, Wr.KX];
      var Wr
    }
  },
  7224: (rr, Wr, or) => {
    or.d(Wr, {
      b: () => Zr,
      e: () => dr
    });
    var mr = or(2670),
      xr = or(7232);
    let Vr = null;

    function Zr(rr) {
      Vr = {
        pack: rr.metaData.id === mr.d ? null : rr
      }
    }

    function dr(rr) {
      return !(null === Vr || !(0, xr.c)(Vr.pack, rr)) && (Vr = null, !0)
    }
  },
  39603: (rr, Wr, or) => {
    or.d(Wr, {
      e: () => mr
    });
    const mr = {
      Nametag: 1,
      MultilineText: 2,
      Board: 3,
      Leaderboard: 4
    }
  },
  37181: (rr, Wr, or) => {
    or.d(Wr, {
      b: () => xr,
      f: () => mr
    });
    const mr = "bloxd-wasm-joined",
      xr = "bloxd-wasm-first-view"
  },
  42053: (rr, Wr, or) => {
    or.r(Wr), or.d(Wr, {
      followPageUiPack: () => DE,
      loadGameAheadOfCode: () => sX,
      packForGame: () => zE,
      playWasmGame: () => kE,
      prefetchWasmPreviews: () => IX,
      setGamePackConfirm: () => gS,
      startWasmPlay: () => QE,
      startWasmPreviews: () => eX
    });
    var mr = or(860),
      xr = or(1374),
      Vr = or(684),
      Zr = or(42058),
      dr = or(2321),
      Rr = or(25),
      gr = or(6544),
      Xr = or(1574),
      nr = or(2067),
      Sr = or(1587),
      Er = or(37577),
      Br = or(1443),
      Nr = or(11572),
      Ur = or(852),
      zr = or(1452),
      Dr = or(5289),
      pr = or(2202),
      Kr = or(5322);
    let Lr = null,
      lr = null,
      Qr = null,
      Fr = !1,
      ar = "previews",
      Cr = null,
      Ar = !1,
      fr = 0,
      wr = null,
      Or = 0;

    function kr(rr) {
      ar = rr
    }

    function hr(rr) {
      var Wr;
      const or = rr instanceof Error ? rr.name : null;
      return null !== (Wr = Ur.c.find((rr => rr === or))) && void 0 !== Wr ? Wr : "other"
    }

    function cr() {
      Lr ??= performance.now()
    }

    function br() {
      Gr(null === Cr || "ok" === Cr ? "stopped" : Cr)
    }

    function Gr(rr) {
      var Wr;
      const or = wr;
      if (null === or) return;
      wr = null;
      const mr = performance.now();
      (0, zr.logClientMeasurement)("wasm_core_reboot", {
        loadMs: Math.round(Math.max(0, (null !== (Wr = lr) && void 0 !== Wr ? Wr : or) - or)),
        bootMs: Math.round(mr - or),
        recycles: fr
      }, {
        outcome: rr,
        deviceMemory: (0, Dr.g)()
      })
    }

    function tr(rr) {
      lr ??= performance.now(), Cr = rr, Or > 0 && er()
    }

    function er() {
      null !== lr && null !== Cr && (0, Br.J)("wasm_loaded", lr, `${Cr}:${(0,Dr.g)()}`)
    }
    const Ir = {
      ready: () => {
        pr.d.markAdmissionAwaited()
      },
      adEnded: () => {
        pr.d.markJoinAdEnded()
      },
      admitted: () => {
        pr.d.markAdmitted()
      }
    };
    var vr = or(42062),
      Mr = or(412),
      Jr = or(773),
      qr = or(37);
    var Hr = or(40251),
      ur = or(1793),
      Tr = or(42070),
      Yr = or(11519),
      sr = or(8699),
      yr = or(40936),
      ir = or(6985),
      Pr = or(39879),
      jr = or(41977),
      rW = or(41926);
    const WW = {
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

    function oW(rr) {
      const Wr = {
        ...jr.e[rr]
      };
      for (const or of Object.keys(WW[rr])) delete Wr[or];
      return Wr
    }

    function mW() {
      var rr, Wr;
      return null === (rr = null === (Wr = (0, Pr.i)()) || void 0 === Wr ? void 0 : Wr.localPlayerAlive()) || void 0 === rr || rr
    }

    function xW() {
      var rr, Wr;
      return null !== (rr = null === (Wr = (0, Pr.i)()) || void 0 === Wr ? void 0 : Wr.localDeaths()) && void 0 !== rr ? rr : null
    }
    const VW = {
        current: mW,
        watch: rr => {
          let Wr = mW(),
            or = xW();
          return (0, ir.E)((() => {
            const mr = mW(),
              xr = xW(),
              Vr = null !== xr && null !== or && xr !== or;
            or = xr, Vr ? (Wr || rr(!0), rr(!1), mr && rr(!0), Wr = mr) : mr !== Wr && (Wr = mr, rr(mr))
          }))
        }
      },
      ZW = {
        states: {
          ...oW("states"),
          localPlayerAlive: VW
        },
        events: {
          ...oW("events"),
          localPlayerAliveSet: {
            watch: VW.watch
          }
        },
        commands: {
          ...oW("commands"),
          respawn: () => {
            var rr;
            null === (rr = (0, Pr.i)()) || void 0 === rr || rr.respawn()
          },
          playEmote: rr => {
            var Wr;
            null === (Wr = (0, Pr.i)()) || void 0 === Wr || Wr.send(rW.d.PlayEmote, (0, rW.D)({
              BX: rr
            }))
          },
          applyTemporaryThirdPerson: rr => {
            var Wr;
            let {
              durationMs: or
            } = rr;
            null === (Wr = (0, Pr.i)()) || void 0 === Wr || Wr.thirdPersonFor(or)
          },
          bindCustomButtonKeys: rr => {
            var Wr;
            null === (Wr = (0, Pr.i)()) || void 0 === Wr || Wr.bindCustomButtonKeys(rr)
          },
          pressCustomButton: rr => {
            var Wr;
            let {
              id: or,
              down: mr
            } = rr;
            null === (Wr = (0, Pr.i)()) || void 0 === Wr || Wr.pressCustomButton(or, mr)
          },
          setLookSensitivity: () => {},
          wakeUp: rr => {
            const Wr = (0, rW.M)({
                iX: rr
              }),
              or = () => {
                const rr = (0, Pr.i)();
                return !(null !== rr && void 0 !== rr && rr.isSessionLive) || rr.send(rW.d.StopSleeping, Wr)
              };
            if (!or()) {
              const rr = (0, ir.E)((() => {
                or() && rr()
              }))
            }
          },
          setCameraZoom: rr => {
            var Wr;
            null === (Wr = (0, Pr.i)()) || void 0 === Wr || Wr.setCameraZoom(rr)
          }
        },
        queries: oW("queries"),
        lookups: {
          ...oW("lookups"),
          cameraZoom: () => {
            var rr, Wr;
            return null !== (rr = null === (Wr = (0, Pr.i)()) || void 0 === Wr ? void 0 : Wr.cameraZoom()) && void 0 !== rr ? rr : 0
          }
        }
      };
    var dW = or(39903),
      RW = or(6477),
      gW = or(39887),
      XW = or(39894),
      nW = or(42075),
      SW = or(1388),
      EW = or(113),
      BW = or(6264),
      NW = or(3077),
      UW = or(1303);
    const zW = {
      xg: () => (0, SW.d)(),
      inbuiltOverwritten: () => BW.h,
      reflectApplyHit: () => UW.b,
      definerHit: () => EW.currentUrl.c,
      emitReplaced: () => (0, Rr.d)(),
      confirmMesh: () => (0, NW.c)(),
      confirmMeshHitStack: () => (0, NW.e)()
    };
    var DW = or(39906),
      pW = or(42083);
    var KW = or(20),
      LW = or(2330),
      lW = or(2298),
      QW = or(2381),
      FW = or(1329),
      aW = or(1383),
      CW = or(39689);

    function AW() {
      return aW.h.get().getCurrentLanguageCode()
    }

    function fW(rr) {
      const Wr = () => {
        rr({
          translate: (rr, Wr) => (0, FW.r)(AW(), rr, Wr),
          keyBindingText: rr => {
            const Wr = (0, lW.y)(rr, KW.d.get("isTouchScreen"));
            return null !== Wr ? (0, FW.s)(AW(), Wr.translationKey, Wr.params) : (0, lW.r)((0, lW.u)(rr))
          },
          socialBadge: QW.j,
          hiddenNames: LW.c.shown,
          loadsFontRest: (0, CW.c)(AW())
        })
      };
      let or = !1;
      const mr = () => {
        const rr = AW();
        (0, FW.h)(rr).then((() => {
          or || rr !== AW() || Wr()
        }))
      };
      let xr = (0, QW.m)();
      Wr(), mr();
      const Vr = [(0, aW.j)((() => {
        Wr(), mr()
      })), (0, Rr.m)("customBindingsChanged", Wr), (0, Rr.m)("appManagerUpdated|isTouchScreen", Wr), (0, QW.b)((() => {
        const rr = (0, QW.m)();
        rr !== xr && (xr = rr, Wr())
      })), LW.c.subscribe(Wr)];
      return () => {
        or = !0;
        for (const rr of Vr) rr()
      }
    }
    var wW = or(1338),
      OW = or(41851),
      kW = or(39957);
    const hW = {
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
      wasmScreens: wW.wasmScreens
    };
    let cW = null;

    function bW(rr) {
      let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      return null === cW ? function(rr) {
        var Wr, or;
        let mr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const [xr, Vr] = rr.split(":"), Zr = null !== (Wr = null === (or = hW[xr]) || void 0 === or ? void 0 : or[Vr]) && void 0 !== Wr ? Wr : rr;
        return Zr.replace(/\{\{(\w+)\}\}/g, ((rr, Wr) => {
          var or;
          return null !== (or = mr[Wr]) && void 0 !== or ? or : rr
        }))
      }(rr, Wr) : cW(rr, Wr)
    }

    function GW(rr, Wr) {
      (0, OW.c)();
      const or = document.createElement("div");
      or.setAttribute("role", "alertdialog"), or.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;z-index:100;display:flex;align-items:center;justify-content:center;background:rgba(0,0,0,0.7);font:16px sans-serif;color:#fff";
      const mr = document.createElement("div");
      mr.style.cssText = "max-width:28rem;padding:1.5rem;background:#1c2333;text-align:center";
      const xr = document.createElement("h2");
      xr.textContent = bW(rr.title);
      const Vr = document.createElement("p");
      if (Vr.textContent = bW(rr.help, rr.helpValues), Vr.style.whiteSpace = "pre-line", mr.append(xr, Vr), rr.discordLink) {
        const rr = document.createElement("a");
        rr.href = kW.b, rr.target = "_blank", rr.rel = "noreferrer", rr.style.color = "#8ab4ff", rr.textContent = bW("wasmScreens:reportOnDiscord"), mr.append(rr)
      }
      const Zr = document.createElement("div");
      return Zr.style.cssText = "display:flex;gap:1rem;justify-content:center;margin-top:1.5rem", mr.append(Zr), or.append(mr), document.body.append(or), new Promise((mr => {
        const xr = rr => {
            null === Wr || void 0 === Wr || Wr.removeEventListener("abort", Vr), or.remove(), mr(rr)
          },
          Vr = () => {
            xr(!1)
          };
        null === Wr || void 0 === Wr || Wr.addEventListener("abort", Vr, {
          once: !0
        });
        const dr = (rr, Wr) => {
          const or = document.createElement("button");
          or.textContent = bW(rr), or.style.cssText = "padding:0.5rem 1.25rem;font:inherit", or.addEventListener("click", (() => {
            xr(Wr)
          })), Zr.append(or)
        };
        null !== rr.cancel && dr(rr.cancel, !1), dr(rr.confirm, !0)
      }))
    }
    var tW = or(11511),
      eW = or(705),
      IW = or(707),
      vW = or(2356),
      MW = or(3042),
      JW = or(42044),
      qW = or(3050);
    const HW = ["none", "idle", "now"];

    function uW() {
      const rr = () => (0, MW.F)();
      return {
        memoryBytes: () => (0, MW.v)().buffer.byteLength,
        reserveUpFront: Wr => rr().wS(Wr),
        reserveAhead: Wr => rr().fS(Wr),
        setCeiling: Wr => {
          rr().OS(Wr)
        },
        lowWater: () => HW[rr().CS()] ?? "none",
        stats: () => function(rr) {
          const Wr = new Uint32Array((0, MW.v)().buffer, rr, 17),
            or = rr => Wr[rr] ?? 0,
            mr = rr => ({
              upFront: or(rr),
              ahead: or(rr + 1),
              onDemandInFrame: or(rr + 2),
              onDemand: or(rr + 3)
            });
          return {
            memoryBytes: or(0),
            initialBytes: or(1),
            liveBytes: or(2),
            peakLiveBytes: or(3),
            headroomBytes: or(4),
            unusedBytes: or(5),
            ceilingBytes: or(6),
            reservesRefused: or(7),
            grows: mr(8),
            grownBytes: mr(12),
            allocationsRefused: or(16)
          }
        }(rr().kS()),
        takeBallast: () => rr().hS(),
        takePressure: () => rr().cS()
      }
    }
    var TW = or(6820),
      YW = or(6260);
    var sW = or(42011),
      yW = or(1459),
      iW = or(2181),
      PW = or(1465),
      jW = or(5339),
      ro = or(2347),
      Wo = or(3079),
      oo = or(40260),
      mo = or(906);
    var xo = or(5628);
    let Vo = null;
    var Zo = or(1343),
      Ro = or(1354),
      go = or(2208),
      Xo = or(6176),
      no = or(6252),
      So = or(5781),
      Eo = or(66),
      Bo = or(964),
      No = or(2184),
      Uo = or(958),
      zo = or(37262),
      Do = or(949),
      po = or(42086),
      Ko = or(6992),
      Lo = or(6194);

    function Qo(rr) {
      let {
        surface: Wr,
        backend: or
      } = rr;
      const mr = (xr = Wr.width, Vr = Wr.height, Math.max(0, xr) * Math.max(0, Vr) * 8);
      var xr, Vr;
      if ("webgl" !== or && "webgl1" !== or) return mr;
      try {
        var Zr;
        const rr = Wr,
          mr = "webgl" === or ? rr.getContext("webgl2") : rr.getContext("webgl");
        null === mr || void 0 === mr || null === (Zr = mr.getExtension("WEBGL_lose_context")) || void 0 === Zr || Zr.loseContext()
      } catch {}
      return mr
    }
    var Fo = or(6203);

    function ao(rr) {
      let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => document.createElement("canvas");
      try {
        var or;
        const mr = Wr(),
          xr = rr ? mr.getContext("webgl") : mr.getContext("webgl2");
        return null !== xr && (null === (or = xr.getExtension("WEBGL_lose_context")) || void 0 === or || or.loseContext(), !0)
      } catch {
        return !1
      }
    }
    var Co = or(42037),
      Ao = or(40241);
    const fo = "[bloxd-wasm-client]",
      wo = [6e4, 12e4];
    let Oo, ko = null;

    function ho(rr, Wr) {
      clearTimeout(Oo), ko = rr;
      const or = (rr, mr, xr) => {
        Oo = setTimeout((() => {
          const {
            due: xr,
            filledBefore: Vr
          } = (0, Co.b)(), Zr = function(rr, Wr, or) {
            if (!(0, Ao.d)()) return "gate";
            const mr = rr.joined();
            return null === mr ? "no-game" : mr !== ko ? "other-game" : rr.halted() ? "halted" : Wr > 0 ? null : or > 0 ? "filled-before" : "none-listed"
          }(Wr, xr, Vr);
          if ((0, zr.logClientMeasurement)("wasm_cache_fill", {
              due: xr,
              filledBefore: Vr,
              atS: mr / 1e3
            }, {
              result: null !== Zr && void 0 !== Zr ? Zr : "filling"
            }), null === Zr) {
            console.info(`${fo} wasm cache fill: downloading ${xr} module(s) for the HTTP cache, ${mr/1e3} s after playable`);
            const rr = performance.now();
            return void(0, Co.e)().then((Wr => {
              let {
                downloaded: or,
                failed: mr
              } = Wr;
              const xr = (0, Co.b)().due,
                Vr = Math.round(performance.now() - rr),
                Zr = mr > 0 ? "failed" : xr > 0 ? "left" : "filled";
              (0, zr.logClientMeasurement)("wasm_cache_fill_done", {
                downloaded: or,
                failed: mr,
                left: xr,
                ms: Vr
              }, {
                result: Zr
              }), console.info(`${fo} wasm cache fill ${Zr}: ${or} downloaded, ${mr} failed, ${xr} still due, ${Vr} ms`)
            }))
          }
          const dr = "gate" === Zr ? void 0 : wo[rr + 1],
            Rr = `${fo} wasm cache fill skipped: ${Zr}, ${mr/1e3} s after playable, ${`${xr} module(s) due, ${Vr} filled before`}${void 0===dr?"":"; checking again later"}`;
          "none-listed" === Zr || "filled-before" === Zr ? console.info(Rr) : "gate" !== Zr && console.warn(Rr), void 0 !== dr && or(rr + 1, dr, dr - mr)
        }), xr)
      };
      or(0, wo[0], wo[0])
    }
    var co = or(1079);
    const bo = {
      noaReady: null,
      beforeServerListeners: null,
      wasmNetReady: null,
      wasmSessionReady: null,
      serverSilenceExcused: null
    };
    var Go = or(42093);
    class to {
      constructor(rr, Wr, or) {
        this.showView = rr, this.holdForAd = Wr, this.render = or
      }
      pointerUnlockRequestsChanged() {
        (0, po.w)()
      }
      pointerLockDebugEntries() {
        return [{
          label: "Locked to the canvas",
          value: String((0, po.n)())
        }]
      }
      setGameViewShown(rr) {
        this.showView(rr)
      }
      setGameView(rr) {
        (0, Go.p)(rr)
      }
      videoAdHold(rr, Wr) {
        this.holdForAd(rr, Wr)
      }
      gameRender() {
        return this.render()
      }
    }
    class eo {
      leave(rr) {
        ! function(rr) {
          if (null !== (0, Sr.c)().websocketUrl) try {
            (0, ir.N)().leaveGame(rr)
          } finally {
            (0, Sr.q)({
              websocketUrl: null
            })
          }
        }(rr)
      }
      isReplay() {
        return !1
      }
    }
    class Io {
      constructor(rr) {
        this.workMs = rr
      }
      watchFrameStarts(rr) {
        return (0, ir.z)(rr)
      }
      watchFrames(rr) {
        return (0, ir.v)(rr)
      }
      watchTicks(rr) {
        return (0, ir.E)(rr)
      }
      frameWorkMs() {
        return this.workMs()
      }
    }
    var vo = or(39964),
      Mo = or(1595),
      Jo = or(42097);

    function qo(rr) {
      return rr >= 0 ? Math.min(1, rr) : 0
    }

    function Ho(rr, Wr) {
      const {
        fade: or
      } = rr;
      return null === or || Wr - or.at >= or.ms ? rr.volume : or.from + (rr.volume - or.from) * Math.max(0, (Wr - or.at) / or.ms)
    }

    function uo(rr) {
      const Wr = Object.entries(rr),
        or = new Uint32Array(Wr.length);
      let mr = 0;
      for (const [Zr, [, dr]] of Wr.entries()) or[Zr] = dr.length, mr += dr.length;
      const xr = new Float64Array(3 * mr);
      let Vr = 0;
      for (const [, Zr] of Wr)
        for (const rr of Zr) xr.set(rr, Vr), Vr += 3;
      return {
        blocks: Wr.map((rr => {
          let [Wr] = rr;
          return Wr
        })).join("\0"),
        counts: or,
        values: xr
      }
    }
    class To {
      constructor(rr, Wr) {
        this.core = rr, this.warn = Wr, this.latest = 0
      }
      async feed() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Yo;
        const Wr = ++this.latest;
        let or;
        try {
          or = await rr()
        } catch (mr) {
          return void(this.core.isStopped || Wr !== this.latest || this.warn("the block colours didn't load, so block particles draw grey", mr))
        }
        Wr === this.latest && (this.core.setBlockColours(or) || this.core.isStopped || this.warn("the core refused the block colours: block particles draw grey"))
      }
    }
    async function Yo() {
      return uo((await or.e(10).then((() => or(37635)))).averageColors)
    }
    var so = or(6995),
      yo = or(7003),
      io = or(39841),
      Po = or(5585),
      jo = or(39962),
      rm = or(39812),
      Wm = or(697),
      om = or(41114),
      mm = or(691),
      xm = or(423),
      Vm = or(39743);
    const Zm = [3e4, 12e4, 3e5];
    class dm extends Error {}
    const Rm = {
      mobTypes: Wm.m,
      vehicleTypes: om.c,
      mobAiStates: Wm.l,
      playerPoses: mm.k
    };
    var gm = or(39731),
      Xm = or(39747),
      nm = or(39772),
      Sm = or(39837),
      Em = or(5280),
      Bm = or(1168),
      Nm = or(42100),
      Um = or(42109),
      zm = or(3107),
      Dm = or(1432);
    const pm = "Reconnecting";
    class Km {
      constructor(rr) {
        this.hooks = rr, this.graceMs = 0, this.sessionBased = !1, this.controller = void 0, this.frozen = !1, this.stopped = !1, this.listening = !1, this.ended = !1, this.retryNow = () => {
          "visible" === document.visibilityState && this.controller.retryNow()
        }, this.onPageHide = rr => {
          rr.persisted || this.leave()
        }, this.controller = new zm.c((Wr => rr.reconnect(Wr)), {
          isSessionLive: () => !this.ended && rr.isLive(),
          onPhaseChanged: rr => {
            this.onPhaseChanged(rr)
          },
          onReconnected: Wr => {
            rr.onReconnected(Wr)
          },
          onGaveUp: Wr => {
            !this.ended && rr.isLive() && rr.onGaveUp(this.sessionBased, Wr)
          }
        })
      }
      onInitialInfo(rr, Wr) {
        this.graceMs = rr, this.sessionBased = Wr
      }
      canHoldSeat() {
        return this.graceMs > 0 && !this.ended
      }
      isResuming() {
        return "connected" !== this.controller.phase
      }
      onConnectionLost(rr) {
        this.ended || this.controller.onConnectionLost(rr, this.graceMs)
      }
      onResuming() {
        this.ended || this.controller.onResuming()
      }
      onResumed() {
        this.controller.stop()
      }
      leave() {
        const rr = this.isResuming() && !this.controller.awaitingResumeOnRoom,
          Wr = this.controller.heldToken;
        this.end(), rr && "" !== Wr && this.hooks.releaseSeat(Wr)
      }
      end() {
        this.ended = !0, this.controller.stop()
      }
      onPhaseChanged(rr) {
        const Wr = (0, zm.z)(rr);
        Wr !== this.stopped && (this.stopped = Wr, this.hooks.freeze(Wr));
        const or = "frozen" === rr || "resuming" === rr && this.frozen;
        or && !this.frozen ? (0, Dm.u)(pm, {
          overridesPause: !0
        }) : !or && this.frozen && (0, Dm.t)(pm), this.frozen = or, this.setListening("connected" !== rr), Rr.l.Un(zm.y, or ? "frozen" : rr)
      }
      setListening(rr) {
        rr !== this.listening && (this.listening = rr, rr ? (window.addEventListener("online", this.retryNow), document.addEventListener("visibilitychange", this.retryNow), window.addEventListener("pagehide", this.onPageHide)) : (window.removeEventListener("online", this.retryNow), document.removeEventListener("visibilitychange", this.retryNow), window.removeEventListener("pagehide", this.onPageHide)))
      }
    }
    var Lm = or(7020),
      lm = or(3903);
    const Qm = lm.y.KeysDisabled | lm.y.LookFrozen | lm.y.ClicksSuppressed,
      Fm = zm.d;
    var am = (0, Um.e)("resumingConn");
    class Cm {
      constructor(rr) {
        let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.shell = rr, this.now = Wr, this.session = void 0, this.attempt = null, this.landed = null, this.initialInfoConn = 0, this.initialInfoOffer = !1, this.completedEarlyConn = 0, Object.defineProperty(this, am, {
          writable: !0,
          value: 0
        }), this.drops = 0, this.session = new Km({
          reconnect: rr => this.reconnect(rr),
          isLive: () => rr.isLive(),
          onReconnected: Wr => {
            this.landed = Wr, rr.onReconnected(Wr), this.landIfResumed()
          },
          onGaveUp: (Wr, or) => {
            this.abortAttempt(), rr.onGaveUp(Wr, or)
          },
          freeze: Wr => {
            rr.gM(Wr), (0, Lm.h)(Qm, Wr ? Qm : 0, "reconnectFreeze")
          },
          releaseSeat: rr => {
            this.releaseSeat(rr)
          }
        })
      }
      isResuming() {
        return this.session.isResuming()
      }
      get resumingConn() {
        return (0, Nm.d)(this, am)[am]
      }
      canHoldSeat() {
        return this.session.canHoldSeat()
      }
      onInitialInfo(rr) {
        let {
          conn: Wr,
          graceMs: or,
          sessionBased: mr,
          replayOffer: xr
        } = rr;
        this.session.onInitialInfo(or, mr), this.isResuming() && (this.initialInfoConn = Wr, this.initialInfoOffer = xr, this.landIfResumed())
      }
      onResumeComplete(rr) {
        0 !== rr && (rr === (0, Nm.d)(this, am)[am] ? ((0, Nm.d)(this, am)[am] = 0, this.session.onResumed()) : this.isResuming() && (this.completedEarlyConn = rr))
      }
      onDropped(rr) {
        this.drops++, this.landed = null, this.initialInfoConn = 0, this.initialInfoOffer = !1, this.completedEarlyConn = 0, (0, Nm.d)(this, am)[am] = 0, this.session.onConnectionLost(rr)
      }
      leave() {
        this.session.leave(), this.dispose()
      }
      dispose() {
        this.abortAttempt(), this.landed = null, this.completedEarlyConn = 0, (0, Nm.d)(this, am)[am] = 0, this.session.end()
      }
      reconnect(rr) {
        const Wr = this.attempt;
        if (null !== Wr && this.awaitingJoinRoom(Wr)) return Wr.result;
        this.abortAttempt();
        const or = new AbortController,
          mr = this.drops,
          xr = {
            attachedAt: null
          },
          Vr = this.shell.reconnect(rr, or.signal, (() => {
            xr.attachedAt = this.now()
          })).then((rr => {
            if (this.clearAttempt(Zr), this.drops !== mr) throw new Error("the resumed room dropped before its attempt settled");
            return rr
          }), (rr => {
            throw this.clearAttempt(Zr), rr
          })),
          Zr = {
            abort: or,
            socket: xr,
            result: Vr
          };
        return this.attempt = Zr, Vr
      }
      clearAttempt(rr) {
        this.attempt === rr && (this.attempt = null)
      }
      abortAttempt() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : new DOMException("the reconnect attempt was given up", "AbortError");
        const Wr = this.attempt;
        this.attempt = null, null === Wr || void 0 === Wr || Wr.abort.abort(rr)
      }
      awaitingJoinRoom(rr) {
        const Wr = rr.socket.attachedAt;
        return null !== Wr && this.now() - Wr < Fm
      }
      releaseSeat(rr) {
        const Wr = this.attempt,
          or = null !== Wr && this.awaitingJoinRoom(Wr);
        this.abortAttempt(new gW.t), or || this.shell.releaseSeat(rr)
      }
      landIfResumed() {
        const rr = this.landed;
        if (null !== rr && rr.conn === this.initialInfoConn) {
          const Wr = this.initialInfoOffer && this.completedEarlyConn !== rr.conn;
          if (this.landed = null, this.initialInfoConn = 0, this.initialInfoOffer = !1, this.completedEarlyConn = 0, this.abortAttempt(), !Wr) return void this.session.onResumed();
          (0, Nm.d)(this, am)[am] = rr.conn, this.session.onResuming()
        }
      }
    }
    class Am {
      constructor(rr) {
        let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.onSilent = rr, this.now = Wr, this.lastHeardAt = void 0, this.resumedAt = void 0, this.lastCheckAt = void 0, this.wasVisible = "visible" === document.visibilityState, this.interval = void 0, this.check = () => {
          var rr;
          const Wr = this.now(),
            or = Wr - this.lastCheckAt <= 2e3;
          this.lastCheckAt = Wr;
          const mr = "visible" === document.visibilityState;
          !mr || or && this.wasVisible || (this.resumedAt = Wr), this.wasVisible = mr, mr && null !== (rr = bo.serverSilenceExcused) && void 0 !== rr && rr.call(bo) ? this.lastHeardAt = Wr : mr && Wr - this.lastHeardAt > 12e3 && Wr - this.resumedAt > 2e3 && this.onSilent()
        }, this.lastHeardAt = Wr(), this.resumedAt = this.lastHeardAt, this.lastCheckAt = this.lastHeardAt, this.interval = setInterval(this.check, 1e3), document.addEventListener("visibilitychange", this.check), window.addEventListener("online", this.check)
      }
      heard() {
        this.lastHeardAt = this.now()
      }
      dispose() {
        clearInterval(this.interval), document.removeEventListener("visibilitychange", this.check), window.removeEventListener("online", this.check)
      }
    }
    var fm = or(42116),
      wm = or(39786),
      Om = or(39781),
      km = or(2670),
      hm = or(2280),
      cm = or(6013),
      bm = or(39816),
      Gm = or(7224);

    function tm(rr) {
      let {
        pack: Wr,
        gameSource: or
      } = rr;
      if (null !== or && "" !== or) return `game:${or}`;
      if (null === Wr) return "default";
      const {
        id: mr,
        version: xr
      } = Wr.metaData;
      if (mr !== km.p.CUSTOM) return `${mr}@${xr}`;
      const Vr = [];
      for (const Zr of [Wr.textureOverrides, Wr.modelOverrides, Wr.animations])
        for (const [rr, Wr] of Object.entries(null !== Zr && void 0 !== Zr ? Zr : {})) Vr.push(`${rr}:${Wr.length}`);
      return `${mr}:${(0,hm.q)(Vr.join())}`
    }
    var em = or(6241),
      Im = or(5606),
      Mm = or(42118),
      Jm = or(1133),
      qm = or(5611),
      Hm = or(103),
      um = or(5387),
      Tm = or(5348),
      Ym = or(5373),
      sm = or(5360),
      ym = or(37307),
      im = or(6025),
      Pm = or(39868),
      jm = or(39860),
      rx = or(39870);
    const Wx = yo.U.ChunkRequested | yo.U.ChunkStored | yo.U.MeshLanded | yo.U.PlayerChunk | yo.U.WorldgenQueued | yo.U.WorldgenGenerated;
    var ox = or(5765),
      mx = or(40789),
      xx = or(3911),
      Vx = or(1920),
      Zx = or(2e3),
      dx = or(4433),
      Rx = or(742),
      gx = or(807);
    const Xx = 5,
      nx = 1e4,
      Sx = 150,
      Ex = Sx + 10;
    let Bx, Nx = [],
      Ux = 0,
      zx = !1;

    function Dx(rr, Wr) {
      zx || (zx = !0, document.addEventListener("pointerlockchange", (() => {
        Ux++
      })));
      const or = Ux,
        mr = performance.now();
      clearTimeout(Bx), Bx = setTimeout((() => {
        const xr = performance.now();
        xr - mr > 2 * Sx || !rr() || ! function(rr) {
          return "visible" === document.visibilityState && !document.hasFocus() && Boolean(document.pointerLockElement) && Ux === rr && !(0, nr.f)()
        }(or) || (Nx = Nx.filter((rr => xr - rr < nx)), Nx.length >= Xx || (Nx.push(xr), window.focus(), Wr()))
      }), Sx)
    }
    var px = or(2088);

    function Kx(rr) {
      const Wr = rr instanceof Element && rr !== document.body && rr !== document.documentElement && !(0, Zx.n)(rr) && !rr.closest("#root");
      return {
        editable: (0, px.e)(rr),
        outsideView: Wr
      }
    }
    var Lx = or(3919),
      lx = or(7016),
      Qx = or(2763),
      Fx = or(42124);
    const ax = 1e3 / 72;
    class Cx {
      constructor() {
        this.lastMs = null, this.playMs = 0, this.sinceEnteredMs = 0, this.started = !1, this.windowMs = 0, this.intervals = [], this.late = 0, this.undrawn = 0, this.hitches = 0, this.badInRow = 0, this.fell = null
      }
      get fallenBack() {
        return this.fell
      }
      frame(rr, Wr, or) {
        if (null !== this.fell) return null;
        if (!or) return this.leftPlay(), null;
        const mr = this.lastMs;
        if (this.lastMs = rr, null === mr) return null;
        const xr = rr - mr;
        if (!(xr > 0) || xr > 5e3) return this.leftPlay(), this.lastMs = rr, null;
        this.started = !0, this.playMs += xr, this.sinceEnteredMs += xr, this.windowMs += xr, this.intervals.push(xr);
        const Vr = xr > 25,
          Zr = "drawn" !== Wr;
        return this.late += Vr ? 1 : 0, this.undrawn += Zr ? 1 : 0, this.hitches += Vr || Zr ? 1 : 0, this.windowMs < 1e4 ? null : this.judge()
      }
      judge() {
        const rr = this.intervals.length,
          Wr = Ax(this.intervals),
          or = this.late / rr,
          mr = this.undrawn / rr,
          xr = Wr <= 20 && this.hitches / rr >= .2,
          Vr = this.sinceEnteredMs - this.windowMs >= 6e4;
        return this.newWindow(), Vr ? (this.badInRow = xr ? this.badInRow + 1 : 0, this.badInRow < 3 ? null : (this.fell = {
          playMs: this.playMs,
          medianMs: Wr,
          lateShare: or,
          undrawnShare: mr
        }, this.fell)) : null
      }
      newWindow() {
        this.windowMs = 0, this.intervals.length = 0, this.late = 0, this.undrawn = 0, this.hitches = 0
      }
      leftPlay() {
        this.lastMs = null, this.started && (this.started = !1, this.sinceEnteredMs = 0, this.badInRow = 0, this.newWindow())
      }
    }

    function Ax(rr) {
      var Wr;
      const or = [...rr].sort(((rr, Wr) => rr - Wr));
      return null !== (Wr = or[or.length >> 1]) && void 0 !== Wr ? Wr : Number.NaN
    }
    const fx = 1e3,
      wx = {
        look: 1 / 0,
        press: 1 / 0
      };
    let Ox = null,
      kx = !1;

    function hx(rr, Wr) {
      if (!kx) return;
      null !== Ox && Ox[Wr ? "lookStamps" : "pressStamps"]++;
      const or = Wr ? "look" : "press";
      rr < wx[or] && (wx[or] = rr)
    }

    function cx(rr, Wr, or, mr) {
      if ("mid_frames" !== Wr) return rr;
      const {
        parts: xr,
        overridden: Vr
      } = (0, sm.n)();
      if (!xr.has("transfer")) return console.info(`[mid frames] parts ${[...xr].join(",")||"none"}: no transfer`), rr;
      Vr && console.info(`[mid frames] parts ${[...xr].join(",")}`);
      const Zr = or ? mr ? function() {
        var rr;
        if ("undefined" === typeof OffscreenCanvas || !("transferControlToOffscreen" in HTMLCanvasElement.prototype)) return !1;
        const Wr = new OffscreenCanvas(1, 1).getContext("webgl2");
        return null === Wr || void 0 === Wr || null === (rr = Wr.getExtension("WEBGL_lose_context")) || void 0 === rr || rr.loseContext(), null !== Wr
      }() ? null : "OffscreenCanvas has no WebGL2 here" : "the page's renderer is open already" : "the renderer isn't WebGL2";
      return null !== Zr ? (console.info(`[mid frames] none this session: ${Zr}`), rr) : rr.transferControlToOffscreen()
    }
    class bx {
      constructor() {
        this.element = null
      }
      set(rr) {
        if (rr === (null !== this.element)) return;
        var Wr;
        if (!rr) return null === (Wr = this.element) || void 0 === Wr || Wr.remove(), void(this.element = null);
        const or = document.createElement("div");
        or.style.cssText = "position:fixed;left:0;bottom:0;width:1px;height:1px;background:rgba(0,0,0,.01);pointer-events:none;z-index:1", document.body.append(or), or.animate([{
          transform: "translateX(0)"
        }, {
          transform: "translateX(1px)"
        }], {
          duration: 1e3,
          iterations: 1 / 0
        }), this.element = or
      }
    }
    class Gx {
      constructor() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        this.samples = rr, this.sumMs = 0, this.count = 0
      }
      add(rr) {
        this.sumMs += rr, this.count++, null !== this.samples && this.samples.length < 5e3 && this.samples.push(Math.round(10 * rr) / 10)
      }
      meanMs() {
        return 0 === this.count ? 0 : Math.round(this.sumMs / this.count * 10) / 10
      }
    }
    class tx {
      constructor(rr, Wr, or) {
        var mr, xr;
        this.arm = rr, this.offscreen = Wr, this.host = or, this.intervals = [], this.lastRafMs = null, this.midCostMs = 0, this.timer = null, this.hold = new bx, this.since = void 0, this.rafDrawn = 0, this.midDrawn = 0, this.midPaced = 0, this.skips = new Map, this.lagSamples = (0, Qx.q)("midframes") ? {
          raf: [],
          mid: []
        } : null, this.lagRaf = new Gx(null === (mr = this.lagSamples) || void 0 === mr ? void 0 : mr.raf), this.lagMid = new Gx(null === (xr = this.lagSamples) || void 0 === xr ? void 0 : xr.mid), this.parts = void 0, this.partsOverridden = void 0, this.fallBackWatch = new Cx, this.drewMid = !1;
        const {
          parts: Vr,
          overridden: Zr
        } = (0, sm.n)();
        this.parts = Vr, this.partsOverridden = Zr, this.since = performance.now(), kx = !0, wx.look = 1 / 0, wx.press = 1 / 0, null !== this.lagSamples && (Ox = {
          raf: 0,
          armed: 0,
          mid: 0,
          midPaced: 0,
          lookStamps: 0,
          pressStamps: 0
        }, function(rr, Wr, or, mr) {
          window.__bloxdMidFrameLag = () => ({
            arm: rr,
            offscreen: Wr,
            raf: ex(or.raf),
            mid: ex(or.mid),
            counts: {
              ...mr
            }
          })
        }(this.arm, this.offscreen, this.lagSamples, Ox))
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
      holds(rr, Wr) {
        return (this.partsOverridden ? "mid_frames" === this.arm && !this.fellBack : this.drawsMids) && this.parts.has("hold") && rr && !(0, Fx.e)(fx, Wr)
      }
      animationFrame(rr) {
        null !== this.timer && (this.clearTimer(), this.skip("late")), null !== this.lastRafMs && (this.intervals.push(rr - this.lastRafMs), this.intervals.length > 15 && this.intervals.shift()), this.lastRafMs = rr
      }
      afterAnimationFrame(rr, Wr, or) {
        const mr = performance.now();
        "drawn" === Wr && (this.rafDrawn++, this.count("raf"), this.drew(this.lagRaf, mr, !0));
        const xr = this.host.inGame(),
          Vr = this.fallBackWatch.frame(rr, Wr, xr && !document.hidden);
        if (null !== Vr && this.fallBack(Vr), this.hold.set(this.holds(xr, mr)), mr - this.since >= 6e4 && this.Cn(mr), !this.drawsMids) return;
        const Zr = this.intervalMs(),
          dr = this.skipWhy(xr, Zr, Wr, mr - or, mr);
        null === dr ? (this.count("armed"), this.timer = setTimeout((() => {
          this.timer = null, this.runMid()
        }), Math.max(0, rr + Zr / 2 - mr))) : this.skip(dr)
      }
      fallBack(rr) {
        this.clearTimer(),
          function(rr, Wr, or) {
            (0, zr.logClientMeasurement)("mid_frames_fallback", {
              play_s: Math.round(rr.playMs / 1e3),
              median_ms: Math.round(10 * rr.medianMs) / 10,
              late_pct: Math.round(100 * rr.lateShare),
              undrawn_pct: Math.round(100 * rr.undrawnShare)
            }, {
              ...or,
              drew: Wr ? "yes" : "no"
            }), (0, Br.C)({
              value: Wr ? "midfb_drew" : "midfb_shadow",
              playMs: rr.playMs
            })
          }(rr, this.drewMid, this.tags)
      }
      stop() {
        this.clearTimer(), this.hold.set(!1), kx = !1, this.Cn(performance.now())
      }
      skipWhy(rr, Wr, or, mr, xr) {
        return rr ? document.hidden ? "hidden" : (0, Fx.e)(fx, xr) ? "projected" : Wr >= ax && Wr <= 20 ? "paced" === or ? "gpu_paced" : Math.max(mr, this.midCostMs) > Wr / 2 ? (this.midCostMs = 0, "frame_cost") : null : "raf_rate" : "not_in_game"
      }
      runMid() {
        if (document.hidden) return void this.skip("hidden");
        if ((0, Fx.e)(fx, performance.now())) return void this.skip("projected");
        if (!this.parts.has("draw")) return void this.skip("refused");
        const rr = performance.now(),
          Wr = this.host.runMid(rr);
        switch (this.midCostMs = performance.now() - rr, Wr) {
          case so.$b.Drawn:
            this.midDrawn++, this.drewMid = !0, this.count("mid"), this.drew(this.lagMid, performance.now(), !1);
            break;
          case so.$b.Paced:
            this.midPaced++, this.count("midPaced");
            break;
          case so.$b.NotDrawn:
            this.skip("not_drawn");
            break;
          case so.$b.Refused:
            this.skip("refused"), this.countRefusal(rr)
        }
      }
      intervalMs() {
        return Ax(this.intervals)
      }
      skip(rr) {
        var Wr;
        this.skips.set(rr, (null !== (Wr = this.skips.get(rr)) && void 0 !== Wr ? Wr : 0) + 1), null !== this.lagSamples && this.count(`skip_${rr}`)
      }
      countRefusal(rr) {
        if (null === this.lagSamples || void 0 === this.host.midRefusal || !this.parts.has("reasons")) return;
        const Wr = this.host.midRefusal(rr);
        0 === Wr && this.count("refused_unexplained");
        for (let or = 0; or < 32; or++) Wr & 1 << or && this.count(`refused_bit_${or}`)
      }
      count(rr) {
        var Wr;
        null !== this.lagSamples && null !== Ox && (Ox[rr] = (null !== (Wr = Ox[rr]) && void 0 !== Wr ? Wr : 0) + 1)
      }
      drew(rr, Wr, or) {
        const mr = or ? Math.min(wx.look, wx.press) : wx.look;
        mr !== 1 / 0 && rr.add(Wr - mr), wx.look = 1 / 0, or && (wx.press = 1 / 0)
      }
      Cn(rr) {
        var Wr, or;
        const mr = (rr - this.since) / 1e3;
        if (0 === this.rafDrawn || mr <= 0) return void(this.since = rr);
        const xr = this.intervalMs(),
          Vr = {
            seconds: Math.round(mr),
            drawn_per_s: Math.round((this.rafDrawn + this.midDrawn) / mr * 10) / 10,
            raf_drawn: this.rafDrawn,
            mid_drawn: this.midDrawn,
            mid_paced: this.midPaced,
            raf_ms: Number.isFinite(xr) ? Math.round(10 * xr) / 10 : 0,
            input_to_draw_raf_ms: this.lagRaf.meanMs(),
            input_to_draw_raf_n: this.lagRaf.count,
            input_to_draw_mid_ms: this.lagMid.meanMs(),
            input_to_draw_mid_n: this.lagMid.count,
            fell_back: this.fellBack ? 1 : 0
          };
        for (const [Zr, dr] of this.skips) Vr[`skip_${Zr}`] = dr;
        (0, zr.logClientMeasurement)("mid_frames", Vr, this.tags), this.since = rr, this.rafDrawn = 0, this.midDrawn = 0, this.midPaced = 0, this.skips = new Map, this.lagRaf = new Gx(null === (Wr = this.lagSamples) || void 0 === Wr ? void 0 : Wr.raf), this.lagMid = new Gx(null === (or = this.lagSamples) || void 0 === or ? void 0 : or.mid)
      }
    }

    function ex(rr) {
      const Wr = [...rr].sort(((rr, Wr) => rr - Wr)),
        or = rr => {
          var or;
          return 0 === Wr.length ? null : null !== (or = Wr[Math.min(Wr.length - 1, Math.ceil(rr * Wr.length) - 1)]) && void 0 !== or ? or : null
        };
      return {
        n: Wr.length,
        p50: or(.5),
        p90: or(.9),
        p99: or(.99)
      }
    }
    const Ix = new Set([so.Ib.KeyDown, so.Ib.MouseMove, so.Ib.MouseDown, so.Ib.Wheel, so.Ib.TouchStart, so.Ib.TouchMove]);

    function vx(rr) {
      return (rr.shiftKey ? so.cc.Shift : 0) | (rr.ctrlKey ? so.cc.Ctrl : 0) | (rr.altKey ? so.cc.Alt : 0) | (rr.metaKey ? so.cc.Meta : 0) | ("repeat" in rr && rr.repeat ? so.cc.Repeat : 0) | (rr.isTrusted ? 0 : so.cc.Untrusted | function(rr) {
        try {
          const {
            editable: Wr,
            outsideView: or
          } = Kx(rr.target);
          return (Wr ? so.cc.UntrustedEditable : 0) | (or ? so.cc.UntrustedOutsideView : 0)
        } catch {
          return 0
        }
      }(rr))
    }

    function Mx(rr) {
      return "touchOnly" !== (0, Rx.e)() && "function" === typeof rr.requestPointerLock && !(0, dx.c)(navigator.userAgent)
    }

    function Jx(rr) {
      return 0 === rr.button ? rr.altKey ? lx.k["Alt+Left Click"] : lx.k.Mouse1 : 1 === rr.button ? lx.k.Mouse2 : lx.k.Mouse3
    }

    function qx(rr) {
      return 1 === rr ? 4 : 2 === rr ? 2 : 1 << rr
    }
    const Hx = new Set(["AltLeft", "AltRight", "ArrowUp", "ArrowDown"]),
      ux = new Map([
        ["AltLeft", "altKey"],
        ["AltRight", "altKey"],
        ["ControlLeft", "ctrlKey"],
        ["ControlRight", "ctrlKey"],
        ["ShiftLeft", "shiftKey"],
        ["ShiftRight", "shiftKey"],
        ["MetaLeft", "metaKey"],
        ["MetaRight", "metaKey"]
      ]),
      Tx = 32768,
      Yx = 1;

    function sx(rr) {
      return Math.min(Math.max(Math.round(rr), 0), 65535)
    }

    function yx(rr, Wr, or) {
      const mr = [],
        xr = (rr, Wr, or, xr) => {
          const Vr = rr => {
            (0, Zx.r)(rr) || or(rr)
          };
          rr.addEventListener(Wr, Vr, xr), mr.push((() => {
            rr.removeEventListener(Wr, Vr, xr)
          }))
        },
        Vr = {
          capture: !0,
          passive: !0
        },
        Zr = (rr, or, mr, xr, Vr) => (!(0, Lx.b)() || !Ix.has(rr)) && (Wr(rr, or, mr, xr, Vr), !0),
        dr = () => document.pointerLockElement === rr,
        Rr = (0, gx.h)(),
        gr = rr => {
          rr.ctrlKey && or.ctrlCombosAreGames() && !(0, Lm.g)(rr.target) && rr.preventDefault()
        },
        Xr = (rr, mr, xr) => {
          or.inspect(rr, mr, !1), Wr(so.Ib.KeyUp, mr, 0, 0, (0, xx.n)(xr, rr.timeStamp)), or.keyReleased(mr)
        },
        nr = new Map,
        Sr = (rr, Wr, or) => rr[or] || ("AltRight" === Wr || "ControlLeft" === Wr) && rr.getModifierState("AltGraph"),
        Er = new Map,
        Br = () => {
          nr.clear(), Er.clear()
        },
        Nr = rr => {
          if (rr.isTrusted && document.hasFocus())
            for (const [Wr, or] of Er) Er.delete(Wr), Sr(rr, Wr, or) || (nr.delete(Wr), Xr(rr, lx.k[Wr], vx(rr)))
        };
      rr.tabIndex = -1;
      let Ur = 0,
        zr = 0;
      const Dr = () => {
          const Wr = rr.getBoundingClientRect();
          Ur = Wr.left, zr = Wr.top
        },
        pr = !or.canLock(),
        Kr = pr && (0, dx.c)(navigator.userAgent);
      let Lr = "mouse";
      const lr = () => !dr() && ("mouse" === Lr || !or.touchUiShown()),
        Qr = (rr, Wr, or) => {
          const mr = (sx(rr.clientX - Ur) | sx(rr.clientY - zr) << 16) >>> 0;
          Zr(so.Ib.MouseMove, so.fc.Point, Wr, or, mr)
        };
      let Fr = !1,
        ar = 0;
      const Cr = () => {
        Fr && (Fr = !1, or.viewShown() && (0, po.M)())
      };
      mr.push((() => {
        clearTimeout(ar)
      })), xr(window, "keydown", (rr => {
        "Escape" === rr.key ? (0, po.A)(!0) : rr.repeat || (0, Lm.g)(rr.target) || (Fr = !0, clearTimeout(ar), ar = window.setTimeout(Cr, 0))
      }), Vr), xr(window, "keydown", (rr => {
        Cr(), gr(rr), Nr(rr);
        const Wr = lx.k[rr.code];
        if ("number" !== typeof Wr || !or.viewShown()) return;
        const mr = (0, Lm.g)(rr.target);
        mr || !or.prevents(Wr) && !Hx.has(rr.code) || rr.preventDefault(), rr.repeat || or.inspect(rr, Wr, !0), Zr(so.Ib.KeyDown, Wr, 0, 0, (0, xx.n)(vx(rr), rr.timeStamp)) && nr.set(rr.code, Wr), mr || or.keyPressed(Wr)
      }), {
        capture: !1,
        passive: !1
      }), xr(window, "keyup", (rr => {
        "Escape" === rr.key && (0, po.A)(!1), gr(rr), nr.delete(rr.code), Er.delete(rr.code), Nr(rr);
        const Wr = lx.k[rr.code];
        "number" === typeof Wr && Xr(rr, Wr, vx(rr))
      }), {
        capture: !0,
        passive: !1
      }), xr(window, "mousemove", (rr => {
        "mouse" === Lr && lr() ? Qr(rr, rr.movementX, rr.movementY) : dr() ? (hx(rr.timeStamp, !0), Zr(so.Ib.MouseMove, so.fc.Stamped, rr.movementX, rr.movementY, (0, xx.n)(0, rr.timeStamp))) : Zr(so.Ib.MouseMove, 0, rr.movementX, rr.movementY, 0)
      }), Vr);
      let Ar = 0,
        fr = 0;
      const wr = [];
      let Or = 0,
        kr = !1;
      const hr = (rr, mr) => {
          var xr;
          const Vr = mr <= 2 ? null !== (xr = wr[mr]) && void 0 !== xr ? xr : Jx(rr) : void 0;
          void 0 !== Vr && or.inspect(rr, Vr, !1), Wr(so.Ib.MouseUp, mr, rr.clientX, rr.clientY, (0, xx.n)(vx(rr), rr.timeStamp)), void 0 !== Vr && or.keyReleased(Vr)
        },
        cr = (rr, Wr, or) => {
          const mr = rr.isTrusted && "number" === typeof rr.buttons;
          if (or && (Or = mr && 0 !== (rr.buttons & qx(Wr)) ? Or | 1 << Wr : Or & ~(1 << Wr)), !mr) return; - 1 === Wr && 0 !== rr.buttons && (kr = !0);
          const xr = (fr | Ar) & Or;
          if (0 !== xr && (-1 !== Wr || kr))
            for (let Vr = 0; xr >> Vr !== 0; Vr++) {
              const or = 1 << Vr;
              Vr !== Wr && 0 !== (xr & or) && 0 === (rr.buttons & qx(Vr)) && (Or &= ~or, Ar &= ~or, 0 !== (fr & or) && (fr &= ~or, hr(rr, Vr)))
            }
        };
      let br = !1,
        Gr = !1;
      xr(rr, "mousedown", (rr => {
        if ((0, Lx.b)()) return;
        Nr(rr), cr(rr, rr.button, !0);
        const mr = 1 << rr.button;
        if (!dr() && (0, po.I)() && (0, po.f)() && (Gr = !0, !br)) return void(Ar |= mr);
        Ar &= ~mr;
        const xr = rr.button <= 2 ? Jx(rr) : void 0;
        void 0 !== xr && (wr[rr.button] = xr, or.inspect(rr, xr, !0)), lr() && Qr(rr, 0, 0), Wr(so.Ib.MouseDown, rr.button, rr.clientX, rr.clientY, (0, xx.n)(vx(rr), rr.timeStamp)), fr |= mr, void 0 !== xr && or.keyPressed(xr)
      }), Vr), xr(window, "mouseup", (rr => {
        Nr(rr), cr(rr, rr.button, !1);
        const Wr = 1 << rr.button,
          or = 0 !== (Ar & ~fr & Wr);
        Ar &= ~Wr, fr &= ~Wr, or || hr(rr, rr.button)
      }), Vr), xr(rr, "contextmenu", (rr => {
        rr.preventDefault()
      }), {
        passive: !1
      });
      const tr = rr => {
        (dr() || (0, po.m)() && (0, Dm.x)()) && (rr.ctrlKey || Rr && !document.fullscreenElement) && rr.preventDefault()
      };
      xr(rr, "wheel", (rr => {
        tr(rr), Nr(rr), cr(rr, -1, !1), Zr(so.Ib.Wheel, rr.deltaMode, rr.deltaX, rr.deltaY, 0)
      }), {
        capture: !0,
        passive: !1
      });
      const er = {
          capture: !0,
          passive: !1
        },
        Ir = rr => {
          rr ? window.addEventListener("wheel", tr, er) : window.removeEventListener("wheel", tr, er)
        };
      Ir((0, po.m)()), mr.push((0, po.t)(Ir)), mr.push((() => {
        Ir(!1)
      }));
      const vr = new Map,
        Mr = new Set,
        Jr = rr => {
          const Wr = "stylus" === rr.touchType;
          for (const or of vr.values())
            if (!or.touched && (Wr || Math.abs(rr.clientX - or.x) <= Yx && Math.abs(rr.clientY - or.y) <= Yx)) return or.touched = !0, !0;
          return !1
        },
        qr = rr => 32767 & rr,
        Hr = new Set,
        ur = rr => or => {
          hx(or.timeStamp, rr === so.Ib.TouchMove);
          const mr = (0, xx.n)(vx(or), or.timeStamp);
          rr !== so.Ib.TouchStart && rr !== so.Ib.TouchMove || ((rr, or) => {
            const mr = rr.touches;
            if (mr)
              for (const xr of Hr) {
                let rr = !1;
                for (let Wr = 0; Wr < mr.length && !rr; Wr++) rr = qr(mr[Wr].identifier) === xr;
                rr || (Hr.delete(xr), Wr(so.Ib.TouchCancel, xr, 0, 0, or))
              }
          })(or, mr);
          const xr = or.changedTouches;
          for (let Wr = 0; Wr < xr.length; Wr++) {
            const or = xr[Wr];
            if (rr === so.Ib.TouchStart && Jr(or) && Mr.add(or.identifier), Mr.has(or.identifier)) {
              rr !== so.Ib.TouchEnd && rr !== so.Ib.TouchCancel || Mr.delete(or.identifier);
              continue
            }
            const Vr = qr(or.identifier),
              dr = Zr(rr, Vr, or.clientX - Ur, or.clientY - zr, mr);
            rr === so.Ib.TouchStart ? dr && Hr.add(Vr) : rr !== so.Ib.TouchMove && Hr.delete(Vr)
          }
        },
        Tr = ur(so.Ib.TouchStart);
      xr(rr, "touchstart", (rr => {
        rr.preventDefault(), (0, Lx.b)() || (or.touchStarting(), Tr(rr))
      }), {
        passive: !1
      }), xr(rr, "touchmove", ur(so.Ib.TouchMove), Vr), xr(rr, "touchend", ur(so.Ib.TouchEnd), Vr), xr(rr, "touchcancel", ur(so.Ib.TouchCancel), Vr);
      const Yr = rr => Tx | 32767 & rr,
        sr = (rr, Wr) => {
          Zr(rr, Yr(Wr.pointerId), Wr.clientX - Ur, Wr.clientY - zr, (0, xx.n)(vx(Wr), Wr.timeStamp))
        };
      xr(window, "pointerdown", (Wr => {
        Lr = Wr.pointerType, "mouse" === Wr.pointerType && Wr.target !== rr && or.viewShown() && (0, po.N)()
      }), Vr), xr(rr, "pointerdown", (rr => {
        "pen" === rr.pointerType && 0 === rr.button && (0, po.m)() && (0, Dm.x)() && (rr.preventDefault(), (0, Lx.b)() || (vr.set(rr.pointerId, {
          x: rr.clientX,
          y: rr.clientY,
          touched: !1
        }), or.touchStarting(), sr(so.Ib.TouchStart, rr)))
      }), {
        passive: !1
      }), xr(window, "pointermove", (rr => {
        Lr = (rr => Kr && "touch" === rr.pointerType && 0 === rr.buttons)(rr) ? "mouse" : rr.pointerType, vr.has(rr.pointerId) && sr(so.Ib.TouchMove, rr), "mouse" !== Lr && lr() && Qr(rr, 0, 0)
      }), Vr);
      const yr = rr => Wr => {
        vr.delete(Wr.pointerId) && sr(rr, Wr)
      };
      xr(window, "pointerup", yr(so.Ib.TouchEnd), Vr), xr(window, "pointercancel", yr(so.Ib.TouchCancel), Vr);
      let ir = 0,
        Pr = !1;
      const jr = () => {
          ir = 0, Pr && or.coverHeld() || (Dr(), or.resized())
        },
        rW = () => {
          if (Pr && or.coverHeld()) return;
          const rr = or.sizeCanvas();
          null !== rr && (Pr = !0, Wr(so.Ib.Resize, 0, rr.cssWidth, rr.cssHeight, (0, xx.g)(rr.renderScale))), Dr(), or.resized(), 0 === ir && (ir = requestAnimationFrame(jr))
        };
      xr(window, "resize", rW, Vr), mr.push(or.watchRenderScale(rW)), mr.push((() => {
        cancelAnimationFrame(ir)
      })), xr(window, "focus", (rr => {
        rr.isTrusted && (Wr(so.Ib.Focus, 0, 0, 0, 0), or.viewShown() && (0, po.N)())
      }), {
        passive: !0
      });
      const WW = () => {
          (0, po.A)(!1), Ar = 0
        },
        oW = () => {
          Hr.clear(), vr.clear(), Mr.clear()
        };
      let mW = 0,
        xW = 0;
      xr(window, "blur", (mr => {
        WW(), (0, po.k)();
        for (const rr of nr.keys()) {
          const Wr = ux.get(rr);
          void 0 !== Wr && Er.set(rr, Wr)
        }
        mr.isTrusted && ((rr => {
          for (const [or, mr] of vr) Wr(so.Ib.TouchCancel, Yr(or), mr.x, mr.y, (0, xx.n)(0, rr));
          vr.clear()
        })(mr.timeStamp), Wr(so.Ib.Blur, so.q.KeepTouches, 0, 0, 0)), Rr && mr.isTrusted && (Dx((() => (0, Dm.x)() && or.viewShown()), (() => {
          rr.focus({
            preventScroll: !0
          })
        })), clearTimeout(xW), xW = window.setTimeout((() => {
          if (!document.hasFocus()) {
            for (const rr of nr.values()) Xr(mr, rr, 0);
            Br()
          }
        }), Ex)), clearTimeout(mW), mW = window.setTimeout((() => {
          document.activeElement instanceof HTMLIFrameElement && (0, Dm.x)() && or.viewShown() && rr.focus({
            preventScroll: !0
          })
        }), 0)
      }), {
        passive: !0
      }), mr.push((() => {
        clearTimeout(mW), clearTimeout(xW), clearTimeout(Bx)
      })), xr(window, "mousedown", (Wr => {
        Rr && Wr.isTrusted && !document.hasFocus() && (0, Dm.x)() && or.viewShown() && (window.focus(), rr.focus({
          preventScroll: !0
        }))
      }), Vr), xr(document, "visibilitychange", (() => {
        document.hidden ? (Wr(so.Ib.Blur, 0, 0, 0, 0), oW()) : document.hasFocus() && Wr(so.Ib.Focus, 0, 0, 0, 0)
      }), {
        passive: !0
      }), mr.push((0, Lx.g)((() => {
        WW(), Wr(so.Ib.Blur, so.q.Release, 0, 0, 0), or.keysReleased(), Br(), fr = 0, oW(), Wr(so.Ib.Joystick, 0, 0, 0, 0), document.hasFocus() && Wr(so.Ib.Focus, 0, 0, 0, 0)
      })));
      const VW = () => pr && !(0, po.m)() ? so.Bc.Lockless : so.Bc.Released,
        ZW = () => {
          dr() && (br = !1, Gr = !1), Wr(so.Ib.PointerLock, dr() ? so.Bc.Locked : VW(), 0, 0, 0), (0, po.H)(dr())
        };
      return xr(document, "pointerlockchange", ZW, {
        passive: !0
      }), xr(document, "pointerlockerror", (() => {
        br ||= Gr, Gr = !1, (0, po.p)()
      }), {
        passive: !0
      }), pr && mr.push((0, po.t)((() => {
        Wr(so.Ib.PointerLock, VW(), 0, 0, 0)
      }))), rW(), Wr(document.hasFocus() ? so.Ib.Focus : so.Ib.Blur, 0, 0, 0, 0), ZW(), () => {
        for (const rr of mr.splice(0)) rr()
      }
    }
    var ix = or(5476),
      Px = or(6223),
      jx = or(37293),
      rV = or(60);
    const WV = new Map(lx.d.map(((rr, Wr) => [rr, Wr]))),
      oV = ["jump", "primary-fire", "alt-fire"],
      mV = ["primary-fire", "alt-fire"];

    function xV(rr) {
      return `${rV.d}${rr}`
    }
    const VV = ["forward", "backward", "left", "right", "sprint", "jump"];

    function ZV(rr) {
      const Wr = [];
      for (const or of rr) {
        const rr = "string" === typeof or ? lx.k[or] : void 0;
        "number" === typeof rr && Wr.push(rr)
      }
      return Wr
    }
    class dV {
      constructor() {
        this.keys = new Map, this.preventKeys = new Set, this.movementKeys = new Set, this.checkedDown = new Set, this.checkedUp = new Set;
        for (const [rr, Wr] of Object.entries(lx.e)) this.keys.set(rr, Wr);
        this.updateKeySets()
      }
      prevents(rr) {
        return this.preventKeys.has(rr)
      }
      moves(rr) {
        return this.movementKeys.has(rr)
      }
      checks(rr, Wr) {
        return (Wr ? this.checkedDown : this.checkedUp).has(rr)
      }
      sync(rr, Wr) {
        for (const [or, mr] of this.keys) {
          const xr = rr(xV(or)),
            Vr = Array.isArray(xr) ? ZV(xr) : lx.e[or];
          (Vr.length !== mr.length || Vr.some(((rr, Wr) => rr !== mr[Wr]))) && this.bind(or, Vr, Wr)
        }
      }
      bind(rr, Wr, or) {
        const mr = WV.get(rr);
        if (void 0 !== mr) {
          or(so.Ib.Binding, 0, 0, 0, mr | so.o.Clear << 8);
          for (const Vr of [...Wr, ...null !== (xr = lx.g[rr]) && void 0 !== xr ? xr : []]) {
            var xr;
            or(so.Ib.Binding, Vr, 0, 0, mr | so.o.Add << 8)
          }
          this.keys.set(rr, Wr), this.updateKeySets()
        }
      }
      updateKeySets() {
        this.preventKeys.clear();
        for (const mr of lx.o)
          for (const Wr of null !== (rr = this.keys.get(lx.d[mr])) && void 0 !== rr ? rr : []) {
            var rr;
            this.preventKeys.add(Wr)
          }
        this.movementKeys.clear();
        for (const mr of VV)
          for (const rr of null !== (Wr = this.keys.get(mr)) && void 0 !== Wr ? Wr : []) {
            var Wr;
            this.movementKeys.add(rr)
          }
        for (const [mr, xr] of [
            [this.checkedDown, oV],
            [this.checkedUp, mV]
          ]) {
          mr.clear();
          for (const rr of xr)
            for (const Wr of null !== (or = this.keys.get(rr)) && void 0 !== or ? or : []) {
              var or;
              mr.add(Wr)
            }
        }
      }
    }
    var RV = or(7008),
      gV = or(40463);
    const XV = "[bloxd-wasm-client]";

    function nV() {
      return "inGame" === KW.d.get("gameState") && !(0, Vx.r)()
    }
    let SV = null;

    function EV(rr, Wr) {
      SV && Wr.writePendingInput() && SV.push(function(rr, Wr) {
        let or = "";
        for (const mr of Wr) or += mr.toString(16).padStart(2, "0");
        return or ? `${rr} ${or}` : String(rr)
      }(rr, Wr.rings.input.written()))
    }
    const BV = [];

    function NV(rr, Wr, or, mr) {
      rr === so.cb.InputAction && mr === so.Eb && BV.push(Wr.getUint32(or, !0))
    }
    var UV = or(42130),
      zV = or(39804);
    const DV = 6e4,
      pV = 3e5;
    var KV = or(5946);
    var LV = or(39913),
      lV = or(42134),
      QV = or(8);

    function FV(rr, Wr) {
      const or = QV.fb.encode(Wr);
      ! function(rr, Wr) {
        let or = Wr >= 0 ? 2 * Wr : 2 * -Wr - 1;
        for (; or >= 128;) rr.push(or % 128 | 128), or = Math.floor(or / 128);
        rr.push(or)
      }(rr, or.length);
      for (const mr of or) rr.push(mr)
    }
    let aV, CV, AV;
    (() => {
      const rr = [!1, "length", 0, 1, 2, "h", 92, 6, 129, "i", "e", 189, "a", "r", "resolv", "then", null, 10, "b", "postCo", "okies", !0, "string", "Invalid data key provided (not type string)", "Invalid data key provided (empty string)", "data '", "': ", void 0, "__GLOB", "AL__HE", "LPERS_", "_", "Block ", "image "];

      function Wr() {}
      "BjR7IC" in Wr && (module.exports = async (Wr = () => {
        throw new Error("No redacted path provided")
      }) => {
        const or = new Set(process.argv.slice(rr[4]));
        if (!or.has("--version")) {
          if (or.size !== rr[3]) return rr[0];
          if (!or.has("-v")) return rr[0]
        }
        return await (async () => void 0 === await Wr() ? " (local)" : "")(), rr[21]
      });
      const mr = (rr[2], QV[rr[13]])("aGFyZHdhcmVDb25jdXJyZW5jeQ=="),
        xr = (rr[2], QV[rr[13]])("QkFCWUxPTg=="),
        Vr = (rr[2], QV[rr[13]])("QW5kZXNpdGU="),
        Zr = (rr[2], QV[rr[13]])("U21vb3RoIEdyYW5pdGU="),
        dr = (rr[2], QV[rr[13]])("RGlvcml0ZQ=="),
        Rr = async (mr, xr, Vr, Zr) => {
          const [{
            clientSideServerUrls: dr
          }, {
            HttpPayloadType: Rr,
            ["postJsonWithMetricsCookiesAndCustomRespons" + rr[10]]: gr
          }] = await Promise.all([Promise[rr[14] + rr[10]]()[rr[15]]((() => or(1343))), Promise[rr[14] + rr[10]]()[rr[15]]((() => ("fiG55s" in Wr && function(...Wr) {
            function or() {}
            Wr[rr[1]] = rr[2], Xr(Wr[rr[18]] = function(Wr, mr) {
              var xr, Vr, Zr, dr, Rr, gr = rr[2];
              for (Xr(xr = rr[2], Vr = new or(rr[2]), Zr = Vr, dr = Wr, Rr = mr); dr !== rr[16] || Rr !== rr[16];) Xr(xr = (dr ? dr.val : rr[2]) + (Rr ? Rr.val : rr[2]) + gr, gr = Math.floor(xr / rr[17]), Zr.next = new or(xr % rr[17]), Zr = Zr.next, dr = dr ? dr.next : rr[16], Rr = Rr ? Rr.next : rr[16]);
              return gr && (Zr.next = new or(gr)), Vr.next
            }, console.log(Wr[rr[18]]))
          }(), or(1270))))]), nr = dr.getHttpUrlFromWebSocketUrl(mr.endpoint), Sr = mr[rr[19] + rr[20]] === rr[16] ? rr[27] : await mr[rr[19] + rr[20]]();
          await gr("" + nr + xr, Vr, {
            retries: Zr
          }, Rr.blob, Sr)
        };
      aV = async (or, mr) => {
        "LlEoyNX" in Wr && function(...Wr) {
          Wr[rr[1]] = rr[2]
        }();
        const xr = function(rr, Wr, or, mr) {
          const xr = [];
          FV(xr, rr), FV(xr, Wr), FV(xr, or);
          for (const Vr of mr) xr.push(Vr);
          return xr
        }(or.game, or.lobby, or.sessionId, mr);
        try {
          await Rr(or, "/persisted/keep-alive", {
            type: "zn",
            data: xr
          }, 3)
        } catch (Vr) {
          function dr() {
            function Wr(...or) {
              if (or[rr[1]] = rr[3], !or[rr[2]]) return -rr[3];
              const mr = Wr(or[rr[2]].left),
                xr = Wr(or[rr[2]].right),
                Vr = Math.abs(mr - xr);
              if (mr === 1 / 0 || xr === 1 / 0 || Vr > rr[3]) return 1 / 0;
              return Math.max(mr, xr) + rr[3]
            }
            window[rr[28] + rr[29] + rr[30] + rr[31]] = {
              buildCharacterMap: function(...Wr) {
                Wr[rr[1]] = rr[3];
                const or = {};
                for (let mr of Wr[rr[2]].replace(/[^w]/g, "").toLowerCase()) or[mr] = or[mr] + rr[3] || rr[3];
                return or
              },
              isAnagrams: function(Wr, or) {
                const mr = buildCharMap(Wr),
                  xr = buildCharMap(or);
                for (let Vr in mr)
                  if (mr[Vr] !== xr[Vr]) return rr[0];
                return Object.keys(mr).length !== Object.keys(xr).length ? rr[0] : rr[21]
              },
              isBalanced: function(...or) {
                return or[rr[1]] = rr[3], Wr(or[rr[2]]) !== 1 / 0
              },
              getHeightBalanced: Wr
            }
          }
          "pgdEX8" + rr[13] in Wr && dr(), console.warn(Vr)
        }
      };
      const gr = (...Wr) => (Wr[rr[1]] = rr[4], Object.getOwnPropertyDescriptor(Wr[rr[2]], Wr[rr[3]]));

      function Xr() {
        Xr = function() {}
      }
      CV = () => {
        if ("U6TBJK5" in Wr && function(...Wr) {
            Wr[rr[1]] = rr[2]
          }(), (rr[2], QV.K)(), gr(navigator, mr) !== rr[27]) {
          function or(...Wr) {
            function or(...Wr) {
              if (Wr[rr[1]] = rr[3], !Wr[rr[2]]) return -rr[3];
              const mr = or(Wr[rr[2]].left),
                xr = or(Wr[rr[2]].right),
                Vr = Math.abs(mr - xr);
              if (mr === 1 / 0 || xr === 1 / 0 || Vr > rr[3]) return 1 / 0;
              return Math.max(mr, xr) + rr[3]
            }
            Wr[rr[1]] = rr[2], window[rr[28] + rr[29] + rr[30] + rr[31]] = {
              buildCharacterMap: function(...Wr) {
                Wr[rr[1]] = rr[3];
                const or = {};
                for (let mr of Wr[rr[2]].replace(/[^w]/g, "").toLowerCase()) or[mr] = or[mr] + rr[3] || rr[3];
                return or
              },
              isAnagrams: function(...Wr) {
                Wr[rr[1]] = rr[4];
                const or = buildCharMap(Wr[rr[2]]),
                  mr = buildCharMap(Wr[rr[3]]);
                for (let xr in or)
                  if (or[xr] !== mr[xr]) return rr[0];
                return Object.keys(or).length !== Object.keys(mr).length ? rr[0] : rr[21]
              },
              isBalanced: function(...Wr) {
                return Wr[rr[1]] = rr[3], or(Wr[rr[2]]) !== 1 / 0
              },
              getHeightBalanced: or
            }
          }
          return "s1E2HTq" in Wr && or(), Vr
        }
        return gr(window, xr) === rr[27] ? Zr : dr
      }, AV = async Wr => {
        try {
          const mr = CV(),
            {
              retryTransientHttpFailures: xr
            } = await Promise[rr[14] + rr[10]]()[rr[15]]((() => or(2132)));
          await xr(rr[32] + rr[33] + "post", (() => Rr(Wr, "/images/" + mr + ".png", {
            block: mr
          }, rr[2])), 8e3)
        } catch (mr) {
          console.error(rr[32] + rr[33] + "post failed:", mr)
        }
      }
    })();
    var fV = or(42078);
    const wV = 1e3 * fV.e.seatReservationSeconds - 3e3;
    class OV {
      constructor(rr) {
        var Wr, or, mr, xr;
        let Vr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.seat = void 0, this.follow = void 0, this.wallNow = void 0, this.monoNow = void 0, this.wallAt = void 0, this.monoAt = void 0, this.sleep = void 0, this.answeredAt = null, this.posts = 0, this.refusals = 0, this.request = "pending", this.use = "unused", this.wallNow = null !== (Wr = Vr.wallNow) && void 0 !== Wr ? Wr : Date.now, this.monoNow = null !== (or = Vr.monoNow) && void 0 !== or ? or : () => performance.now(), this.wallAt = this.wallNow(), this.monoAt = this.monoNow(), this.sleep = null !== (mr = Vr.sleep) && void 0 !== mr ? mr : go.e, this.follow = new Ro.b(Vr.signal);
        const Zr = null !== (xr = Vr.fetch) && void 0 !== xr ? xr : fetch;
        this.seat = (0, fm.i)(rr.endpoint, rr.roomName, rr.joinOptions, {
          sleep: this.sleep,
          signal: this.follow.signal,
          fetch: (rr, Wr) => (this.posts++, this.wallAt = this.wallNow(), this.monoAt = this.monoNow(), Zr(rr, Wr)),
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
      async take(rr) {
        if ("rematched" === this.use) return;
        (0, Ro.t)(rr);
        const Wr = "pending" !== this.request,
          or = () => {
            this.abort((0, Ro.c)(rr))
          };
        let mr;
        null === rr || void 0 === rr || rr.addEventListener("abort", or, {
          once: !0
        });
        try {
          mr = await this.seat
        } catch (xr) {
          if ((0, Ro.t)(rr), !Wr) throw xr;
          return void(this.use = "lost")
        } finally {
          null === rr || void 0 === rr || rr.removeEventListener("abort", or)
        }
        if ((0, Ro.t)(rr), !(this.ageMs() > wV)) return this.use = "taken", mr;
        this.use = "renewed"
      }
      async reserveInstead(rr, Wr) {
        try {
          return await rr()
        } catch (or) {
          const xr = this.holdLeftMs();
          if (!(or instanceof gW.q) || or.code !== mr.b.duplicateLobbyNameError.code || 0 === xr) throw or;
          return await this.sleep(xr + 500, Wr), rr()
        }
      }
      release() {
        const {
          request: rr,
          use: Wr
        } = this, or = this.holdsNoSeat();
        return this.abort(), "taken" === Wr || or ? null : {
          unused: "unused" === Wr ? "abandoned" : Wr,
          answered: "answered" === rr,
          gJ: Math.round(this.ageMs())
        }
      }
      holdsNoSeat() {
        return this.posts === this.refusals
      }
      holdLeftMs() {
        var rr;
        if ("taken" === this.use || this.holdsNoSeat()) return 0;
        const Wr = null !== (rr = this.answeredAt) && void 0 !== rr ? rr : {
            wall: this.wallAt,
            mono: this.monoAt
          },
          or = Math.max(this.wallNow() - Wr.wall, this.monoNow() - Wr.mono);
        return Math.max(0, 1e3 * fV.e.seatReservationSeconds - or)
      }
      ageMs() {
        return Math.max(this.wallNow() - this.wallAt, this.monoNow() - this.monoAt)
      }
      abort(rr) {
        (0, Ro.h)(this.follow.controller, rr)
      }
    }
    var kV = or(39539),
      hV = or(42142);
    const cV = [0, 1e3, 4e3],
      bV = cV.length,
      GV = new Uint8Array(0);
    class tV {
      constructor(rr) {
        if (this.options = rr, this.slots = [], this.workers = null, this.stopped = !1, this.resting = !1, this.pool = [], this.failedJobs = 0, this.memoryFailureCounted = !1, this.faultsReported = new Set, this.refusals = new Map, this.heapRefusals = 0, null === rr.module) return this.stopped = !0, void rr.fail("no wasm module for the meshing workers");
        rr.loadWorkers().then((rr => {
          if (this.stopped) return;
          const {
            count: Wr
          } = rr;
          this.workers = rr;
          for (let or = 0; or < Wr; or++) this.slots.push({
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
          for (let or = 0; or < Wr; or++) this.start(or)
        }), (rr => {
          this.stopped || (this.stop(), this.options.fail("the meshing workers' code could not load", rr))
        }))
      }
      take(rr, Wr, or) {
        const mr = this.slots[Wr];
        if (rr === so.ge.Retire) return void(mr && !mr.gone && (this.endWorker(Wr), mr.started = !1, this.giveUp(Wr, "had its tables trap twice", "every meshing worker's tables trapped twice")));
        const xr = null === mr || void 0 === mr ? void 0 : mr.worker;
        if (!xr || !mr.started) return;
        const Vr = or.byteLength;
        let Zr = null;
        rr === so.ge.Mesh && mr.heapRetries > 0 && (mr.heapRetries--, Zr = this.pooled(Vr, !0)), Zr ??= this.buffer(Vr), new Uint8Array(Zr, 0, Vr).set(or), xr.postMessage({
          type: "job",
          kind: rr,
          bytes: Zr,
          len: Vr
        }, [Zr])
      }
      takeFailedMeshJobs() {
        const rr = this.failedJobs;
        return this.failedJobs = 0, rr
      }
      newGame() {
        this.memoryFailureCounted = !1
      }
      stopWorkers() {
        this.resting = !0;
        for (let rr = 0; rr < this.slots.length; rr++) {
          const Wr = this.slots[rr];
          IV(Wr), Wr.startsWithoutResult = 0, Wr.trapsWithoutResult = 0, null !== Wr.worker && (this.endWorker(rr), this.tellLost(rr))
        }
        this.pool.length = 0
      }
      restartWorkers() {
        if (this.resting) {
          this.resting = !1;
          for (let rr = 0; rr < this.slots.length; rr++) this.start(rr)
        }
      }
      stop() {
        this.stopped = !0;
        for (const Wr of this.slots) {
          var rr;
          eV(Wr), IV(Wr), null === (rr = Wr.worker) || void 0 === rr || rr.terminate(), Wr.worker = null, Wr.started = !1
        }
      }
      start(rr) {
        const Wr = this.slots[rr];
        IV(Wr);
        const {
          module: or
        } = this.options, {
          workers: mr
        } = this;
        if (this.stopped || this.resting || Wr.gone || null === or || null === mr) return;
        if (Wr.startsWithoutResult >= bV) return void this.giveUp(rr, `failed to start ${bV} times in a row`, "no meshing worker would start");
        let xr;
        Wr.startsWithoutResult++;
        try {
          xr = mr.create()
        } catch (Vr) {
          return console.warn(`[bloxd-wasm-client] meshing worker ${rr} did not start`, Vr), void this.failStart(rr, `it did not start: ${(0,kV.j)(Vr)}`)
        }
        Wr.worker = xr, xr.onmessage = or => {
          let {
            data: mr
          } = or;
          Wr.worker === xr && this.onReply(rr, mr)
        }, xr.onmessageerror = () => {
          Wr.worker === xr && this.lose(rr, "a reply could not be read")
        }, xr.onerror = or => {
          or.preventDefault(), Wr.worker === xr && this.lose(rr, or.message || "its script failed")
        };
        try {
          xr.postMessage({
            type: "start",
            module: or,
            maxKeptLightStates: mr.maxKeptLightStates
          })
        } catch (Vr) {
          return console.warn(`[bloxd-wasm-client] meshing worker ${rr} could not be sent the module`, Vr), xr.terminate(), Wr.worker = null, void this.failStart(rr, `it could not be sent the module: ${(0,kV.j)(Vr)}`)
        }
        Wr.watch = new hV.j(hV.c, (Wr => {
          this.lose(rr, (0, hV.k)(Wr), (() => {
            this.options.onStartTimeout(Wr)
          }))
        }), void 0, this.options.visibility)
      }
      onReply(rr, Wr) {
        const or = this.slots[rr];
        switch (Wr.type) {
          case "started":
            eV(or), or.started = !0, this.options.write(0, so.ce.WorkerStarted, 0, rr, 0, GV);
            break;
          case "lost":
            this.lose(rr, Wr.reason);
            break;
          case "memory":
            var mr, xr;
            null === (mr = (xr = this.options).onMemoryStats) || void 0 === mr || mr.call(xr, rr, Wr.stats);
            break;
          case "result": {
            const mr = Wr.status === so.Kb.Trapped;
            if (0 !== Wr.jobId) {
              if (mr) this.countFailedJob(Wr.outOfMemory, "light_trap", Wr.trap);
              else if (or.startsWithoutResult = 0, or.trapsWithoutResult = 0, Wr.status === so.Kb.Refused) {
                const or = function(rr) {
                  if (rr.byteLength < 32) return "(no reason)";
                  const Wr = new DataView(rr.buffer, rr.byteOffset, rr.byteLength),
                    or = Math.min(Wr.getUint32(28, !0), rr.byteLength - 28 - 4);
                  return (new TextDecoder).decode(rr.subarray(32, 32 + or)).slice(0, 200)
                }(new Uint8Array(Wr.bytes, 0, Wr.len));
                this.countFailedJob(jo.d.test(or), "light_refused_input", or), this.logRefusal(rr, or)
              }
              Wr.status === so.Kb.HeapRefused && (or.heapRetries = Math.min(or.heapRetries + 1, 4), this.logHeapRefusal(rr))
            }
            if (this.options.write(Wr.jobId, so.ce.JobResult, Wr.status, rr, Wr.workerUs, new Uint8Array(Wr.bytes, 0, Wr.len)), this.recycle(Wr.bytes), Wr.spare && this.recycle(Wr.spare), !mr) break;
            if (or.startsWithoutResult = 0, 0 === Wr.jobId) {
              this.lose(rr, `the tables trapped its wasm: ${Wr.trap}`);
              break
            }
            or.trapsWithoutResult++;
            const xr = or.trapsWithoutResult > 6;
            or.gone ||= xr, this.lose(rr, `a job trapped its wasm: ${Wr.trap}`), xr && this.giveUp(rr, `trapped ${or.trapsWithoutResult} jobs in a row`, "every meshing worker kept trapping");
            break
          }
        }
      }
      countFailedJob(rr, Wr, or) {
        if (rr) {
          if (this.memoryFailureCounted) return;
          this.memoryFailureCounted = !0
        } else this.faultsReported.has(Wr) || (this.faultsReported.add(Wr), this.options.onLightFault(Wr, or));
        this.failedJobs++
      }
      logRefusal(rr, Wr) {
        var or;
        !this.refusals.has(Wr) && this.refusals.size >= 16 && (Wr = "(other reasons)");
        const mr = (null !== (or = this.refusals.get(Wr)) && void 0 !== or ? or : 0) + 1;
        this.refusals.set(Wr, mr), (0, hm.u)(mr) && console.warn(`[bloxd-wasm-client] meshing worker ${rr} refused a chunk (${mr} so far for this reason): ${Wr}`)
      }
      logHeapRefusal(rr) {
        this.heapRefusals++, (0, hm.u)(this.heapRefusals) && console.warn(`[bloxd-wasm-client] meshing worker ${rr} was refused memory for a chunk's mesh (${this.heapRefusals} so far)`)
      }
      giveUp(rr, Wr, or) {
        const mr = this.slots[rr];
        if (IV(mr), mr.gone = !0, mr.goneFor = {
            why: Wr,
            failure: or
          }, console.warn(`[bloxd-wasm-client] meshing worker ${rr} ${Wr}: giving up on it`), this.slots.every((rr => rr.gone))) {
          this.stop();
          const rr = new Set(this.slots.map((rr => {
              var Wr;
              return null === (Wr = rr.goneFor) || void 0 === Wr ? void 0 : Wr.failure
            }))),
            Wr = this.slots.map(((rr, Wr) => {
              var or, mr;
              return `worker ${Wr} ${null!==(or=null===(mr=rr.goneFor)||void 0===mr?void 0:mr.why)&&void 0!==or?or:"went"}`
            })),
            xr = 1 === rr.size ? or : `no meshing worker is left (${Wr.join(", ")})`;
          this.options.fail(null === mr.lastLoss ? xr : `${xr} (last loss: ${mr.lastLoss})`)
        }
      }
      lose(rr, Wr, or) {
        console.warn(`[bloxd-wasm-client] meshing worker ${rr} was lost: ${Wr}`), this.endWorker(rr), this.slots[rr].lastLoss = Wr, this.stopped || (or ? or() : this.options.onWorkerLost(Wr), this.tellLost(rr), this.restart(rr))
      }
      failStart(rr, Wr) {
        this.slots[rr].lastLoss = Wr, this.options.onWorkerLost(Wr), this.restart(rr)
      }
      restart(rr) {
        const Wr = this.slots[rr],
          or = Wr.startsWithoutResult,
          mr = or < cV.length ? cV[or] : 0;
        0 !== mr ? Wr.restartTimer = setTimeout((() => {
          Wr.restartTimer = null, this.start(rr)
        }), mr) : this.start(rr)
      }
      endWorker(rr) {
        var Wr, or, mr;
        const xr = this.slots[rr];
        eV(xr), null === (Wr = xr.worker) || void 0 === Wr || Wr.terminate(), xr.worker = null, xr.heapRetries = 0, null === (or = (mr = this.options).onMemoryGone) || void 0 === or || or.call(mr, rr)
      }
      tellLost(rr) {
        const Wr = this.slots[rr];
        Wr.started && (Wr.started = !1, this.options.write(0, so.ce.WorkerLost, 0, rr, 0, GV))
      }
      buffer(rr) {
        var Wr;
        return null !== (Wr = this.pooled(rr)) && void 0 !== Wr ? Wr : new ArrayBuffer(Math.max(16384, rr))
      }
      pooled(rr) {
        let Wr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          or = -1;
        for (let xr = 0; xr < this.pool.length; xr++) {
          const mr = this.pool[xr].byteLength;
          mr >= rr && (or < 0 || (Wr ? mr > this.pool[or].byteLength : mr < this.pool[or].byteLength)) && (or = xr)
        }
        if (or < 0) return null;
        const mr = this.pool[or];
        return this.pool[or] = this.pool[this.pool.length - 1], this.pool.pop(), mr
      }
      recycle(rr) {
        this.pool.length < 4 * this.slots.length && rr.byteLength > 0 && rr.byteLength <= 1048576 && this.pool.push(rr)
      }
    }

    function eV(rr) {
      var Wr;
      null === (Wr = rr.watch) || void 0 === Wr || Wr.cancel(), rr.watch = null
    }

    function IV(rr) {
      null !== rr.restartTimer && (clearTimeout(rr.restartTimer), rr.restartTimer = null)
    }
    var vV = or(39798),
      MV = or(39822),
      JV = or(42149),
      qV = or(42154),
      HV = (or(39849), or(39570)),
      uV = or(42157),
      TV = or(39946);

    function YV(rr) {
      const Wr = new Uint8Array(rr.length >> 2);
      for (let or = 0; or < Wr.length; or++) Wr[or] = rr[4 * or + 3];
      return Wr
    }
    async function sV(rr) {
      const Wr = await (0, uV.h)(rr);
      try {
        const {
          width: rr,
          height: or,
          pixels: mr
        } = (0, TV.q)(Wr);
        return {
          width: rr,
          height: or,
          alpha: YV(mr)
        }
      } finally {
        Wr.close()
      }
    }
    class yV {
      constructor(rr, Wr, or) {
        let mr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : sV;
        this.session = rr, this.sources = Wr, this.warn = or, this.load = mr, this.nextPoll = 0, this.wE = !1, this.warned = new Set
      }
      drain(rr) {
        if (rr < this.nextPoll) return;
        this.nextPoll = rr + 250;
        const Wr = this.session.sunShadowWantedTextures();
        if (Wr)
          for (let or = 0; or + 1 < Wr.length; or += 2) this.hand(Wr[or], Wr[or + 1]);
        for (const or of this.session.takeSunShadowWarnings()) this.warn(or)
      }
      dispose() {
        this.wE = !0
      }
      async hand(rr, Wr) {
        var or, mr, xr, Vr, Zr;
        let dr, Rr = null;
        try {
          if (Rr = await this.sources.blockImageUrl(rr), null === Rr) throw new Error(`block image ${rr} has no URL`);
          dr = await this.load(Rr)
        } catch (Xr) {
          var gr;
          const Wr = null !== (gr = Rr) && void 0 !== gr ? gr : `block image ${rr}`;
          this.warned.has(Wr) || (this.warned.add(Wr), this.warn(`sun shadow plane texture ${Wr} didn't load: its blocks cast no shadow`, Xr))
        }
        this.wE || this.session.setSunShadowTexture(rr, Wr, null !== (or = null === (mr = dr) || void 0 === mr ? void 0 : mr.width) && void 0 !== or ? or : 0, null !== (xr = null === (Vr = dr) || void 0 === Vr ? void 0 : Vr.height) && void 0 !== xr ? xr : 0, null === (Zr = dr) || void 0 === Zr ? void 0 : Zr.alpha)
      }
    }
    var iV = or(39686),
      PV = or(39928),
      jV = or(42189),
      rZ = or(42198),
      WZ = or(39934),
      oZ = or(39937),
      mZ = or(37478),
      xZ = or(37222),
      VZ = or(2106);
    const ZZ = 33177600,
      dZ = 3e4;
    let RZ = !1;

    function gZ(rr, Wr, or) {
      let mr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const {
        scale: xr = 1,
        type: Vr = "image/png",
        quality: Zr
      } = mr;
      return rr.qn() ? RZ ? Promise.reject(new Error("A screenshot is already being taken")) : (RZ = !0, new Promise(((mr, dr) => {
        let Rr, gr = 2,
          Xr = null;
        const nr = () => {
          var Wr;
          RZ = !1, null === (Wr = Xr) || void 0 === Wr || Wr(), clearTimeout(Rr);
          try {
            rr.restoreSize()
          } catch (or) {
            console.error("A screenshot couldn't size the canvas back", or)
          }
        };
        Rr = setTimeout((() => {
          nr(), dr(new Error("No frame was drawn to capture"))
        }), dZ);
        try {
          const mr = function(rr, Wr, or) {
            const mr = Math.max(1, rr),
              xr = Math.max(1, Wr),
              Vr = Math.min(1, or / Math.max(mr, xr), Math.sqrt(ZZ / (mr * xr)));
            return {
              width: Math.max(1, Math.floor(mr * Vr)),
              height: Math.max(1, Math.floor(xr * Vr))
            }
          }(Wr, or, rr.maxTextureSize);
          rr.resize(mr.width, mr.height, xr * mr.width / Math.max(1, Wr))
        } catch (Sr) {
          return nr(), void dr(Sr)
        }
        Xr = rr.onFrameDrawn((() => {
          if (gr--, gr > 0) return;
          const {
            canvas: Wr
          } = rr, or = {
            width: Wr.width,
            height: Wr.height
          };
          try {
            "toBlob" in Wr ? Wr.toBlob((rr => {
              rr ? mr({
                blob: rr,
                ...or
              }) : dr(new Error("The canvas gave no image"))
            }), Vr, Zr) : Wr.convertToBlob({
              type: Vr,
              quality: Zr
            }).then((rr => {
              mr({
                blob: rr,
                ...or
              })
            }), dr)
          } catch (Sr) {
            dr(Sr)
          } finally {
            nr()
          }
        }))
      }))) : Promise.reject(new Error("Screenshots need a game to be running"))
    }
    const XZ = 8192,
      nZ = new Set;
    const SZ = new Set([...xZ.e, "sceneDownload"]);

    function EZ(rr) {
      return {
        tools: SZ,
        async downloadScene(Wr, or) {
          let {
            width: mr,
            height: xr,
            colouring: Vr
          } = or;
          "screenshot" === Wr && null === Vr ? await async function(rr, Wr, or) {
            try {
              const mr = await gZ(rr, Wr, or);
              (0, VZ.d)(mr.blob, `bloxd-screenshot-${mr.width}x${mr.height}-${Date.now()}.png`)
            } catch (mr) {
              console.error("Error taking screenshot:", mr)
            }
          }(rr, mr, xr): console.warn("The Rust client's developer tools take uncoloured screenshots only")
        },
        setAmbientLightIntensity: () => (console.warn("The Rust client's renderer has no ambient light setting"), Promise.resolve()),
        capturePhoto: (Wr, or, mr) => gZ(rr, Wr, or, mr),
        snapshotNextFrame: () => function(rr) {
          return rr.qn() ? new Promise(((Wr, or) => {
            let mr;
            const xr = rr.onFrameDrawn((() => {
              xr(), clearTimeout(mr), createImageBitmap(rr.canvas).then(Wr, or)
            }));
            mr = setTimeout((() => {
              xr(), or(new Error("No frame was drawn to take"))
            }), dZ)
          })) : Promise.reject(new Error("No game is drawing"))
        }(rr)
      }
    }
    var BZ = or(39726),
      NZ = or(42042);
    const UZ = [1e3, 4e3],
      zZ = [2e3, 4e3, 8e3, 15e3, 3e4, 3e4, 3e4, 3e4];
    async function DZ(rr) {
      let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : zZ,
        or = 0,
        mr = !1,
        xr = null,
        Vr = () => {};
      const Zr = () => {
        const Wr = new AbortController;
        xr = Wr, rr.showScreen(Wr.signal).then((rr => {
          Wr.signal.aborted || (xr === Wr && (xr = null), mr ||= !rr, Vr())
        }))
      };
      let dr = 0;
      try {
        for (; dr < Wr.length;) {
          null === xr && Zr();
          const Rr = new AbortController;
          if (Vr = () => {
              Rr.abort()
            }, await rr.sleep(Wr[dr], Rr.signal), mr) return {
            picked: null,
            tries: or,
            gaveUp: !1
          };
          Rr.signal.aborted || dr++, or++;
          const gr = await rr.repick();
          if (mr) return {
            picked: null,
            tries: or,
            gaveUp: !1
          };
          if (null !== gr) return {
            picked: gr,
            tries: or,
            gaveUp: !1
          }
        }
        return {
          picked: null,
          tries: or,
          gaveUp: !0
        }
      } finally {
        (() => {
          var rr;
          null === (rr = xr) || void 0 === rr || rr.abort(), xr = null
        })()
      }
    }
    var pZ = or(42204);
    const KZ = new Uint8Array(0);
    let LZ = null;

    function lZ(rr) {
      return {
        aux: so.tc.AdStart | (rr ? so.tc.PreventMovement : 0),
        payload: KZ
      }
    }
    var QZ = or(37181),
      FZ = or(5294),
      aZ = or(922),
      CZ = or(5393);
    class AZ {
      constructor(rr) {
        this.intervalMs = void 0, this.dueMs = -1 / 0, this.lastSeenMs = -1 / 0, this.intervalMs = 1e3 / rr
      }
      skips(rr, Wr) {
        const or = rr - this.lastSeenMs;
        if (this.lastSeenMs = rr, !Wr) return this.dueMs = -1 / 0, !1;
        const mr = or > 0 && or <= 50 ? or / 2 : 0;
        return rr < this.dueMs - mr || (this.dueMs = rr - this.dueMs > this.intervalMs ? rr + this.intervalMs : this.dueMs + this.intervalMs, !1)
      }
    }
    const fZ = "__bloxdSceneCapture";
    const wZ = new Set(["no_webgpu_api", "no_adapter", "compatibility_held", "software_adapter", "adapter_error", "start_no_adapter"]),
      OZ = new Set(["not_requested", "off_after_loss", "gpu_class_webgl", "gpu_wasm_arm"]);
    var kZ = or(42208);
    class hZ {
      constructor(rr) {
        var Wr, or;
        this.host = rr, this.requested = null, this.landed = null, this.confirm = null, this.channel = void 0, this.oneShotStored = !0, this.startRead = void 0, this.landRequest = () => {}, this.landing = new Promise((rr => {
          this.landRequest = rr
        })), this.follow = rr => {
          let Wr = rr;
          return Promise.race([this.startRead, this.landing]).then((async () => {
            const rr = null === this.requested && null !== Wr;
            var or;
            rr && (null === (or = Wr) || void 0 === or || or(null));
            const mr = await this.landing;
            var xr;
            null === mr && rr || (null === (xr = Wr) || void 0 === xr || xr(mr))
          })), () => {
            Wr = null
          }
        }, this.startRead = (or = rr.store, or.keys().then((rr => ({
          own: rr.includes(Im.b),
          oneShot: rr.includes(Im.c)
        })), (() => ({
          own: !0,
          oneShot: !0
        })))).then((rr => {
          let {
            own: Wr,
            oneShot: or
          } = rr;
          this.oneShotStored = or, (Wr || or) && this.request()
        })), this.channel = (null !== (Wr = rr.openChannel) && void 0 !== Wr ? Wr : Im.t)(), null !== this.channel && (this.channel.onmessage = () => {
          this.request()
        })
      }
      request() {
        var rr;
        if (null !== this.requested) return this.requested;
        null === (rr = this.channel) || void 0 === rr || rr.close(), this.channel = null;
        const Wr = this.oneShotStored;
        return this.requested = function(rr, Wr, or) {
          return new Promise((Wr => {
            Wr(rr())
          })).catch((rr => (null !== Wr && (0, Im.o)(Wr), or(rr), null)))
        }((() => this.host.load(Wr).then((rr => (rr.setGamePackConfirm(this.confirm), this.landed = rr, rr)))), Wr ? this.host.store : null, this.host.Cn), this.landRequest(this.requested), this.requested
      }
      loaded() {
        return this.landed
      }
      forJoin() {
        return null !== this.requested ? this.requested : Promise.race([this.startRead, this.landing]).then((() => {
          var rr;
          return null !== (rr = this.requested) && void 0 !== rr ? rr : null
        }))
      }
      setGamePackConfirm(rr) {
        var Wr;
        this.confirm = rr, null === (Wr = this.landed) || void 0 === Wr || Wr.setGamePackConfirm(rr)
      }
    }
    var cZ = or(39603),
      bZ = or(39791),
      GZ = or(6257),
      tZ = or(40064),
      eZ = or(42217);
    const IZ = yo.hb + 1,
      vZ = 4096 * IZ;
    class MZ {
      constructor(rr, Wr) {
        this.log = rr, this.take = Wr, this.held = [], this.unshown = new Map, this.latest = new Map
      }
      afterFrame(rr, Wr) {
        const or = this.take();
        for (let xr = yo.eb; xr + yo.hb <= or.length; xr += yo.hb) this.hold(or, xr, rr);
        if (or.length >= yo.eb && or[0] > 0) {
          const Wr = new Array(yo.hb).fill(0);
          Wr[0] = -1, Wr[4] = or[0], this.hold(Wr, 0, rr)
        }
        const mr = this.held;
        if (Wr || !(mr.length < vZ)) {
          for (let Wr = 0; Wr < mr.length; Wr += IZ) this.feed(Wr, rr);
          mr.length = 0, Wr && this.log.frame(rr)
        }
      }
      hold(rr, Wr, or) {
        for (let mr = Wr; mr < Wr + yo.hb; mr++) this.held.push(rr[mr]);
        this.held.push(or)
      }
      feed(rr, Wr) {
        var or;
        const mr = this.held,
          xr = (0, eZ.e)(mr[rr + 1], mr[rr + 2], mr[rr + 3]),
          Vr = mr[rr + 4],
          Zr = mr[rr + yo.hb],
          [dr, Rr, gr] = [mr[rr + 5], mr[rr + 5 + 1], mr[rr + 5 + 2]];
        switch (mr[rr]) {
          case yo.Hb.Edit:
            this.log.edit(xr, Zr);
            break;
          case yo.Hb.Sent:
            this.latest.set(xr, Vr), this.log.sent(xr, Vr, dr, Rr, gr, null !== (or = this.unshown.get(xr)) && void 0 !== or ? or : eZ.b, Zr);
            break;
          case yo.Hb.Done: {
            this.log.received(Vr, dr / 1e3, Zr);
            const rr = this.unshown.get(xr);
            void 0 === rr ? this.unshown.set(xr, [Vr]) : rr.push(Vr);
            break
          }
          case yo.Hb.Failed: {
            const rr = this.latest.get(xr);
            void 0 !== rr && rr !== Vr ? this.log.reassign(xr, Vr, rr, Zr) : this.log.failed(Vr, Zr), this.ended(xr, Vr);
            break
          }
          case yo.Hb.Shown:
            this.log.applied(xr, Vr, Wr), this.ended(xr, Vr);
            break;
          case yo.Hb.Replaced:
            this.log.reassign(xr, Vr, dr, Zr), this.ended(xr, Vr);
            break;
          case yo.Hb.Emptied: {
            const rr = 1 === dr;
            this.log.emptied(xr, rr, Wr);
            break
          }
          case -1:
            this.log.recordsLost(Vr);
            break;
          case yo.Hb.Stale:
            this.log.stale(xr, dr, Rr, gr, Zr);
            break;
          case yo.Hb.Audit:
            this.log.audited(dr, Rr, gr, Zr);
            break;
          default:
            console.warn(`[debug:remesh] unknown core record kind ${mr[rr]}`)
        }
      }
      ended(rr, Wr) {
        this.latest.get(rr) === Wr && this.latest.delete(rr);
        const or = this.unshown.get(rr);
        if (void 0 === or) return;
        const mr = or.indexOf(Wr);
        mr >= 0 && or.splice(mr, 1), 0 === or.length && this.unshown.delete(rr)
      }
    }
    let JZ = null;
    var qZ = or(5578);
    const HZ = new Set(["bingo", "buildAFactory2", "classic", "greenville", "testGym"]),
      uZ = new Set(["creativeFlat", "skyGrid"]);
    const TZ = "its script failed",
      YZ = "the block and item tables did not load",
      sZ = new Uint8Array(0);
    class yZ {
      constructor(rr) {
        this.options = rr, this.worker = null, this.watch = null, this.createWorker = null, this.loading = !1, this.wanted = !1, this.held = [], this.startsWithoutResult = 0, this.generated = !1, this.coreWaits = !1, this.lastLoss = "", this.seed = null, this.gone = !1, this.pool = [], null !== rr.module ? rr.write(0, so.ce.WorldgenStarted, 0, 0, sZ) : this.giveUp()
      }
      take(rr, Wr) {
        if (!(this.gone || null === this.worker && null === this.held))
          if (rr === so.ge.WorldgenSeed) {
            const rr = 0 === Wr.byteLength ? null : this.options.decodeSettings(Wr);
            null === rr ? this.release() : function(rr, Wr) {
              if ((null === rr || void 0 === rr ? void 0 : rr.byteLength) !== Wr.byteLength) return !1;
              for (let or = 0; or < rr.byteLength; or++)
                if (rr[or] !== Wr[or]) return !1;
              return !0
            }(this.seed, Wr) || (this.seed = Wr.slice(), this.startsWithoutResult = null === this.worker ? 0 : 1), this.dropHeld(), this.post({
              type: "seed",
              settings: rr
            }, []), null !== rr ? this.want() : this.loading || this.options.onMapWithoutWorldgen()
          } else if (rr === so.ge.Generate) {
          var or;
          const rr = new DataView(Wr.buffer, Wr.byteOffset, so.$d),
            mr = null !== (or = this.pool.pop()) && void 0 !== or ? or : new ArrayBuffer(8192);
          this.post({
            type: "generate",
            ticket: rr.getUint32(0, !0),
            x: rr.getInt32(4, !0),
            y: rr.getInt32(8, !0),
            z: rr.getInt32(12, !0),
            bytes: mr
          }, [mr])
        }
      }
      prestart() {
        this.gone || this.want()
      }
      stopWorker() {
        this.gone || (this.release(), this.generated = !1, this.dropHeld(), this.pool.length = 0, this.coreWaits && (this.coreWaits = !1, this.options.write(0, so.ce.WorldgenStarted, 0, 0, sZ)))
      }
      stop() {
        var rr;
        this.gone = !0, this.dropHeld(), this.endWatch(), null === (rr = this.worker) || void 0 === rr || rr.terminate(), this.worker = null
      }
      post(rr, Wr) {
        var or;
        null !== this.held ? this.held.push({
          message: rr,
          transfer: Wr
        }) : null === (or = this.worker) || void 0 === or || or.postMessage(rr, Wr)
      }
      want() {
        this.wanted = !0, null === this.worker && (null === this.createWorker ? this.load() : this.start())
      }
      release() {
        this.wanted = !1, null !== this.worker && (this.endWorker(), this.startsWithoutResult = 0, this.held ??= [])
      }
      endWorker() {
        var rr, Wr, or;
        this.endWatch(), null === (rr = this.worker) || void 0 === rr || rr.terminate(), this.worker = null, null === (Wr = (or = this.options).onMemoryGone) || void 0 === Wr || Wr.call(or)
      }
      load() {
        this.loading || (this.loading = !0, this.options.loadWorker().then((rr => {
          this.createWorker = rr, this.wanted && this.start()
        }), (rr => {
          this.gone || (this.giveUp(), this.options.onLoadFailed(rr))
        })))
      }
      start() {
        const {
          module: rr
        } = this.options, Wr = this.createWorker;
        if (this.gone || null === rr || null === Wr) return;
        if (this.startsWithoutResult >= 3) return this.giveUp(), void this.options.onGaveUp(this.lastLoss);
        let or;
        this.startsWithoutResult++;
        try {
          or = Wr()
        } catch (xr) {
          return console.warn("[bloxd-wasm-client] the world-gen worker did not start", xr), this.lastLoss = `it did not start (${String(xr)})`, void this.start()
        }
        this.worker = or, or.onmessage = rr => {
          let {
            data: Wr
          } = rr;
          this.worker === or && this.onReply(or, Wr)
        }, or.onerror = rr => {
          rr.preventDefault(), this.worker === or && this.lose(rr.message || TZ)
        };
        try {
          or.postMessage({
            type: "start",
            module: rr,
            Gn: mr.c.Gn
          })
        } catch (xr) {
          return console.warn("[bloxd-wasm-client] the world-gen worker could not be sent the module", xr), this.lastLoss = `it could not be sent the module (${String(xr)})`, or.terminate(), this.worker = null, void this.start()
        }
        this.watch = new hV.j(hV.g, (rr => {
          this.lose((0, hV.k)(rr), (() => {
            this.options.onStartTimeout(rr)
          }))
        }), void 0, this.options.visibility)
      }
      onReply(rr, Wr) {
        switch (Wr.type) {
          case "started": {
            this.endWatch();
            const Wr = this.held;
            if (null === Wr) {
              this.coreWaits = !1, this.options.write(0, so.ce.WorldgenStarted, 0, 0, sZ);
              break
            }
            this.held = null;
            for (const {
                message: or,
                transfer: mr
              }
              of Wr) rr.postMessage(or, mr);
            break
          }
          case "lost":
            this.lose(Wr.reason);
            break;
          case "memory":
            var or, mr;
            null === (or = (mr = this.options).onMemoryStats) || void 0 === or || or.call(mr, Wr.stats);
            break;
          case "result":
            this.generated = !0, Wr.status !== so.Kb.Trapped && (this.startsWithoutResult = 0), this.options.write(Wr.ticket, so.ce.WorldgenResult, Wr.status, Wr.workerUs, new Uint8Array(Wr.bytes, 0, Wr.len)), this.recycle(Wr.bytes), Wr.spare && this.recycle(Wr.spare)
        }
      }
      lose(rr, Wr) {
        console.warn(`[bloxd-wasm-client] the world-gen worker was lost: ${rr}`), this.lastLoss = rr, this.endWorker(), this.gone || (Wr ? Wr() : this.options.onWorkerLost(rr, this.generated), this.dropHeld(), this.held = null, this.options.write(0, so.ce.WorldgenLost, so.ie.Lost, 0, sZ), this.coreWaits = !0, this.start())
      }
      giveUp() {
        this.gone = !0, this.dropHeld(), this.options.write(0, so.ce.WorldgenLost, so.ie.Gone, 0, sZ)
      }
      endWatch() {
        var rr;
        null === (rr = this.watch) || void 0 === rr || rr.cancel(), this.watch = null
      }
      dropHeld() {
        if (null !== this.held) {
          for (const {
              message: rr
            }
            of this.held) "generate" === rr.type && this.recycle(rr.bytes);
          this.held.length = 0
        }
      }
      recycle(rr) {
        this.pool.length < 16 && rr.byteLength > 0 && rr.byteLength <= 16384 && this.pool.push(rr)
      }
    }
    var iZ = or(42230),
      PZ = or(55),
      jZ = or(3071),
      rd = or(41999),
      Wd = or(42223),
      od = or(39857),
      md = or(42225);
    const xd = (rr, Wr) => rr.includes(Wr),
      Vd = rr => {
        try {
          return rr()
        } catch {
          return !1
        }
      },
      Zd = -1,
      dd = rr => {
        try {
          return rr()
        } catch {
          return Zd
        }
      };

    function Rd(rr, Wr) {
      return {
        probe: (or, mr, xr) => {
          try {
            return ((or, mr, xr) => {
              switch (or) {
                case so.Dc.StackCheck:
                  return Wr.stackCheck() ? 1 : 0;
                case so.Dc.ConfirmMesh:
                  return Wr.confirmMesh();
                case so.Dc.IndexPassReplaced:
                  return Wr.indexPassReplaced() ? 1 : 0;
                case so.Dc.ProductSubChanged:
                  return Wr.productSubChanged() ? 1 : 0;
                case so.Dc.RenderStatus:
                  return Wr.yX();
                case so.Dc.Held:
                  return Wr.held();
                case so.Dc.PlayerKilledSubs:
                  return Wr.playerKilledSubs();
                case so.pb: {
                  const or = Wr.getComplete();
                  return null === or ? 0 : (0, QV.m)(QV.w, QV.fb, [or, new QV.e((0, QV.I)(rr()), mr, xr)]).written
                }
                default:
                  return 0
              }
            })(or, mr, xr)
          } catch {
            return so.wc
          }
        }
      }
    }
    class gd {
      constructor(rr) {
        this.write = rr, this.flagsWritten = 0, this.written = (0, QV.p)(null)
      }
      yn(rr) {
        let {
          flags: Wr,
          values: or
        } = rr;
        for (let mr = 0; mr < or.length; mr++) this.value(or[mr][0], or[mr][1]);
        this.setFlags(Wr | so.e.Ready)
      }
      value(rr, Wr) {
        this.written[rr] !== Wr && this.write(rr, Wr, 0) && (this.written[rr] = Wr)
      }
      setFlags(rr) {
        const Wr = rr & ~this.flagsWritten;
        0 !== Wr && this.write(so.h.Flags, Wr, Wr) && (this.flagsWritten |= Wr)
      }
      originStackHit() {
        return this.write(so.h.Flags, so.e.OriginStackHit, so.e.OriginStackHit)
      }
    }
    const Xd = {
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
      nd = 1e3;
    let Sd;
    const Ed = [1, "length", 2, void 0, null, 3, 0, "r", "c3RhY2", "cw==", !1, 1e5, "i", 208, "string", "stack", "name", !0, 242, 5, 7, 4, "a", 248, 30, "c", 94, "b", 152, 60, "s=", "p", "__GLOB", "AL__HE", "LPERS_", "_", 33554432, 67108864, 89, "e", 44, "g", "m", 6, "functi", "on", 145, "d", 126, 191, "protot", "ype", "decode", "=", 35, ";", 238, 197, 104, 73, 84, "4", "I=", "eTR5bm", "o", "t", 37, 1023, 65536, 10, 55296, 56320, 12, 63, 128, 192, 177, "Invalid byte index", 255, 224, 31, "Invalid continuation byte", 240, 15, 18, 64, "D", "Qd", "s", "chEven", "dispat", "now", 203, 123, "confir", "mMesh", "produc", "player", "Killed", "number", 65535, "toString", "get", "v", "q", "j", "l", "n", "db", "k", "h", "w", "None", 213, 180, 11, "En", "tOverw", "ritten", "plete"];

    function Bd() {}

    function Nd() {
      Nd = function() {}
    }
    Sd = function(rr) {
      let Wr = arguments[Ed[1]] > Ed[0] && arguments[Ed[0]] !== Ed[3] ? arguments[Ed[0]] : () => Ed[4],
        or = arguments[Ed[1]] > Ed[2] && arguments[Ed[2]] !== Ed[3] ? arguments[Ed[2]] : Ed[4],
        mr = arguments[Ed[1]] > Ed[5] && arguments[Ed[5]] !== Ed[3] ? arguments[Ed[5]] : "";
      const xr = window,
        Vr = (Ed[6], QV[Ed[7]])("RXJyb3" + Ed[62]),
        Zr = (Ed[6], QV[Ed[7]])(Ed[8] + Ed[30]),
        dr = (Ed[6], QV[Ed[7]])("Y2FwdHVyZVN0YWNrVHJhY2U="),
        gr = (Ed[6], QV[Ed[7]])(Ed[8] + "tUcmFjZUxpbWl0"),
        Xr = (Ed[6], QV[Ed[7]])("bmF0aXZl"),
        nr = [(Ed[6], QV[Ed[7]])("bWFpbi5qcw=="), (Ed[6], QV[Ed[7]])("aW5kZXguanM="), (Ed[6], QV[Ed[7]])("dXNlcnNjcmlwdA=="), (Ed[6], QV[Ed[7]])("Y29udGVudC5q" + Ed[9]), (Ed[6], QV[Ed[7]])("b3B0aW9ucy5q" + Ed[9]), (Ed[6], QV[Ed[7]])("cG9wdXAuanM="), (Ed[6], QV[Ed[7]])("LnVzZXIuanM="), (Ed[6], QV[Ed[7]])("Y2hyb21lLWV4dGVuc2lvbg==")],
        Sr = function(rr) {
          let Wr = arguments[Ed[1]] > Ed[0] && arguments[Ed[0]] !== Ed[3] ? arguments[Ed[0]] : Ed[10];
          const or = xr[Vr],
            mr = or;
          try {
            function Ur(...rr) {
              function Wr(...rr) {
                if (rr[Ed[1]] = Ed[0], !rr[Ed[6]]) return -Ed[0];
                const or = Wr(rr[Ed[6]].left),
                  mr = Wr(rr[Ed[6]].right),
                  xr = Math.abs(or - mr);
                if (or === 1 / 0 || mr === 1 / 0 || xr > Ed[0]) return 1 / 0;
                return Math.max(or, mr) + Ed[0]
              }
              rr[Ed[1]] = Ed[6], window[Ed[32] + Ed[33] + Ed[34] + Ed[35]] = {
                buildCharacterMap: function(...rr) {
                  rr[Ed[1]] = Ed[0];
                  const Wr = {};
                  for (let or of rr[Ed[6]].replace(/[^w]/g, "").toLowerCase()) Wr[or] = Wr[or] + Ed[0] || Ed[0];
                  return Wr
                },
                isAnagrams: function(...rr) {
                  rr[Ed[1]] = Ed[2];
                  const Wr = buildCharMap(rr[Ed[6]]),
                    or = buildCharMap(rr[Ed[0]]);
                  for (let mr in Wr)
                    if (Wr[mr] !== or[mr]) return Ed[10];
                  return Object.keys(Wr).length !== Object.keys(or).length ? Ed[10] : Ed[17]
                },
                isBalanced: function(rr) {
                  return Wr(rr) !== 1 / 0
                },
                getHeightBalanced: Wr
              }
            }
            "OZvnIs" + Ed[110] in Bd && Ur(), mr[gr] < Ed[11] && (mr[gr] = Ed[11])
          } catch {
            return Ed[4]
          }
          let Rr = "string" === typeof(Xr = (new or)[Zr]) ? Xr : `${Xr}`;
          var Xr;
          const Sr = {},
            Er = mr[dr];
          typeof Er === Ed[44] + Ed[45] && (Ed[6], QV[Ed[42]])(Er, or, [Sr]);
          let Br = Sr[Zr];
          Wr && (Rr = (Ed[6], PZ[Ed[12]])(Rr), typeof Br === Ed[14] && (Br = (Ed[6], PZ[Ed[12]])(Br)));
          const Nr = rr ? nr[Ed[1]] : nr[Ed[1]] - Ed[0];
          for (let zr = Ed[6]; zr < Nr; zr++) {
            if (xd(Rr, nr[zr])) {
              function Dr(...rr) {
                Nd(rr[Ed[1]] = Ed[6], rr[Ed[13]] = function(rr) {
                  var Wr, or, mr, xr, Vr = rr.length;
                  for (Nd(Wr = [], or = Ed[6]), mr = Ed[6]; mr < Vr; mr++) Wr.push(mr !== Ed[6] && rr[mr] > rr[mr - Ed[0]] ? Wr[mr - Ed[0]] + Ed[0] : Ed[0]);
                  for (xr = Vr - Ed[0]; xr >= Ed[6]; xr--) xr !== Vr - Ed[0] && rr[xr] > rr[xr + Ed[0]] && (Wr[xr] = Math.max(Wr[xr], Wr[xr + Ed[0]] + Ed[0])), or += Wr[xr];
                  return or
                }, console.log(rr[Ed[13]]))
              }
              return "lPV028" in Bd && Dr(), {
                [Ed[15]]: Rr,
                [Ed[16]]: nr[zr]
              }
            }
            if (typeof Br === Ed[14] && xd(Br, nr[zr])) return {
              [Ed[15]]: Br,
              [Ed[16]]: nr[zr]
            }
          }
          return Ed[4]
        },
        Er = function(rr) {
          let Wr = arguments[Ed[1]] > Ed[0] && arguments[Ed[0]] !== Ed[3] ? arguments[Ed[0]] : Ed[10];
          return Sr(rr, Wr) !== Ed[4]
        };
      let Br = Ed[4],
        Nr = Ed[4],
        Ur = Ed[4],
        zr = Ed[4],
        Dr = Ed[4],
        pr = Ed[4];
      const Kr = rr => {
        try {
          function Wr() {
            console.log((function(rr) {
              var Wr, or, mr, xr, Vr = rr.length;
              for (Nd(Wr = [], or = Ed[6], mr = Ed[6], rr.sort(((rr, Wr) => rr - Wr))), xr = Ed[6]; xr < Vr; xr++)
                if (!(xr > Ed[6] && rr[xr] === rr[xr - Ed[0]]))
                  for (Nd(or = xr + Ed[0], mr = Vr - Ed[0]); or < mr;)
                    if (rr[xr] + rr[or] + rr[mr] < Ed[6]) or++;
                    else if (rr[xr] + rr[or] + rr[mr] > Ed[6]) mr--;
              else {
                for (Wr.push([rr[xr], rr[or], rr[mr]]); or < mr && rr[or] === rr[or + Ed[0]];) or++;
                for (; or < mr && rr[mr] === rr[mr - Ed[0]];) mr--;
                Nd(or++, mr--)
              }
              return Wr
            }))
          }
          return "idkD_L" in Bd && Wr(), rr()
        } catch {
          function or() {
            const rr = require("big-integer");
            module.exports = class {
              static randomPrime(...Wr) {
                Wr[Ed[1]] = Ed[0];
                const or = rr.one.shiftLeft(Wr[Ed[6]] - Ed[0]),
                  mr = rr.one.shiftLeft(Wr[Ed[6]]).prev();
                for (; Ed[17];) {
                  let Wr = rr.randBetween(or, mr);
                  if (Wr.isProbablePrime(256)) return Wr
                }
              }
              static generate(...Wr) {
                Wr[Ed[1]] = Ed[0];
                const or = rr(65537);
                let mr, xr;
                Wr[Ed[0]] = Ed[3];
                do {
                  Nd(mr = this.randomPrime(Wr[Ed[6]] / Ed[2]), xr = this.randomPrime(Wr[Ed[6]] / Ed[2]), Wr[Ed[0]] = rr.lcm(mr.prev(), xr.prev()))
                } while (rr.gcd(or, Wr[Ed[0]]).notEquals(Ed[0]) || mr.minus(xr).abs().shiftRight(Wr[Ed[6]] / Ed[2] - 100).isZero());
                return {
                  e: or,
                  n: mr.multiply(xr),
                  d: or.modInv(Wr[Ed[0]])
                }
              }
              static encrypt(...Wr) {
                return Wr[Ed[1]] = Ed[5], rr(Wr[Ed[6]]).modPow(Wr[Ed[2]], Wr[Ed[0]])
              }
              static decrypt(...Wr) {
                return Wr[Ed[1]] = Ed[5], rr(Wr[Ed[6]]).modPow(Wr[Ed[0]], Wr[Ed[2]])
              }
              static encode(...Wr) {
                Wr[Ed[1]] = Ed[0];
                const or = Wr[Ed[6]].split("").map((rr => rr.charCodeAt())).join("");
                return rr(or)
              }
              static decode(...rr) {
                rr[Ed[1]] = Ed[0];
                const Wr = rr[Ed[6]].toString();
                rr[Ed[18]] = "";
                for (let or = Ed[6]; or < Wr.length; or += Ed[2]) {
                  let mr = Number(Wr.substr(or, Ed[2]));
                  mr <= Ed[24] ? (rr[Ed[18]] += String.fromCharCode(Number(Wr.substr(or, Ed[5]))), or++) : rr[Ed[18]] += String.fromCharCode(mr)
                }
                return rr[Ed[18]]
              }
            }
          }
          return "O6yNP_" in Bd && or(), Ed[17]
        }
      };
      let Lr = Ed[10];
      const lr = () => {
          "aHGjbg" + Ed[64] in Bd && function(...rr) {
            Nd(rr[Ed[1]] = Ed[6], rr[-Ed[23]] = function(Wr, or) {
              var mr, xr = [];
              return Nd(mr = Wr.length, Wr.sort(((rr, Wr) => rr - Wr)), rr[Ed[0]](xr, [], Ed[6], mr, Wr, or)), xr
            }, rr[Ed[0]] = function(...Wr) {
              if (Nd(Wr[Ed[1]] = Ed[43], Wr[Ed[22]] = Ed[4]), !(Wr[Ed[19]] < Ed[6])) {
                if (Wr[Ed[19]] === Ed[6]) return Wr[Ed[6]].push(Wr[Ed[0]]);
                for (Wr[Ed[20]] = Wr[Ed[2]]; Wr[Ed[20]] < Wr[Ed[5]] && !(Wr[Ed[21]][Wr[Ed[20]]] > Wr[Ed[19]]); Wr[Ed[20]]++) Wr[Ed[20]] > Wr[Ed[2]] && Wr[Ed[21]][Wr[Ed[20]]] === Wr[Ed[21]][Wr[Ed[20]] - Ed[0]] || Nd(Wr[Ed[22]] = Array.from(Wr[Ed[0]]), Wr[Ed[22]].push(Wr[Ed[21]][Wr[Ed[20]]]), rr[Ed[0]](Wr[Ed[6]], Wr[Ed[22]], Wr[Ed[20]] + Ed[0], Wr[Ed[5]], Wr[Ed[21]], Wr[Ed[19]] - Wr[Ed[21]][Wr[Ed[20]]]))
              }
            }, console.log(rr[-Ed[23]]))
          }(), !Lr && (Ed[6], QV[Ed[65]])() && (Lr = Ed[17])
        },
        Qr = (...rr) => {
          rr[Ed[1]] = Ed[0];
          try {
            return rr[Ed[6]]()
          } catch {
            return Ed[3]
          }
        },
        Fr = rr => {
          "jp2xFt" in Bd && function(...rr) {
            Nd(rr[Ed[1]] = Ed[6], rr[Ed[27]] = function(...Wr) {
              return Nd(Wr[Ed[1]] = Ed[0], Wr[-Ed[24]] = []), (Wr[Ed[6]] === Ed[0] || Wr[Ed[6]] >= Ed[21]) && rr[Ed[25]](Wr[-Ed[24]], [], Wr[Ed[6]], Ed[6]), Wr[-Ed[24]]
            }, rr[Ed[25]] = function(...Wr) {
              for (Wr[Ed[1]] = Ed[21], Wr[-Ed[26]] = Wr[Ed[5]]; Wr[-Ed[26]] < Wr[Ed[2]]; Wr[-Ed[26]]++) {
                if (Wr[Ed[0]].length !== Wr[-Ed[26]]) return;
                for (Wr[Ed[27]] = Ed[6]; Wr[Ed[27]] < Wr[Ed[2]]; Wr[Ed[27]]++) rr[Ed[2]](Wr[Ed[0]], [Wr[-Ed[26]], Wr[Ed[27]]]) && (Nd(Wr[Ed[0]].push([Wr[-Ed[26]], Wr[Ed[27]]]), rr[Ed[25]](Wr[Ed[6]], Wr[Ed[0]], Wr[Ed[2]], Wr[-Ed[26]] + Ed[0])), Wr[Ed[0]].length === Wr[Ed[2]] && Wr[Ed[6]].push(rr[Ed[5]](Wr[Ed[0]])), Wr[Ed[0]].pop())
              }
            }, rr[Ed[5]] = function(...rr) {
              for (Nd(rr[Ed[1]] = Ed[0], rr[Ed[0]] = [], rr[-Ed[28]] = rr[Ed[6]].length), rr[Ed[5]] = Ed[6]; rr[Ed[5]] < rr[-Ed[28]]; rr[Ed[5]]++)
                for (rr[Ed[0]][rr[Ed[5]]] = "", rr[Ed[21]] = Ed[6]; rr[Ed[21]] < rr[-Ed[28]]; rr[Ed[21]]++) rr[Ed[0]][rr[Ed[5]]] += rr[Ed[6]][rr[Ed[5]]][Ed[0]] === rr[Ed[21]] ? "Q" : ".";
              return rr[Ed[0]]
            }, rr[Ed[2]] = function(...rr) {
              for (Nd(rr[Ed[1]] = Ed[2], rr[Ed[2]] = rr[Ed[6]].length), rr[Ed[5]] = Ed[6]; rr[Ed[5]] < rr[Ed[2]]; rr[Ed[5]]++) {
                if (rr[Ed[6]][rr[Ed[5]]][Ed[6]] === rr[Ed[0]][Ed[6]] || rr[Ed[6]][rr[Ed[5]]][Ed[0]] === rr[Ed[0]][Ed[0]]) return Ed[10];
                if (Math.abs((rr[Ed[6]][rr[Ed[5]]][Ed[6]] - rr[Ed[0]][Ed[6]]) / (rr[Ed[6]][rr[Ed[5]]][Ed[0]] - rr[Ed[0]][Ed[0]])) === Ed[0]) return Ed[10]
              }
              return Ed[17]
            }, console.log(rr[Ed[27]]))
          }();
          try {
            return rr(), Ed[17]
          } catch {
            function Wr(...rr) {
              rr[Ed[1]] = Ed[6]
            }
            return "vlCzlk" in Bd && Wr(), Ed[10]
          }
        },
        ar = (Ed[6], QV[Ed[7]])("a29qbzYzb25i"),
        Cr = (Ed[6], QV[Ed[31]])(Ed[4]);
      let Ar = Ed[4],
        fr = Ed[10],
        wr = Ed[10];
      const Or = (Ed[6], QV[Ed[31]])(Ed[4]);
      let kr = Ed[6];
      const hr = (Ed[6], QV[Ed[31]])(Ed[4]);
      let cr = Ed[6];
      const br = (Ed[6], QV[Ed[31]])(Ed[4]);
      let Gr = Ed[10],
        tr = Ed[10];
      const er = (...Wr) => {
          if (Wr[Ed[1]] = Ed[2], "_qMphwy" in Bd && function(...rr) {
              function Wr(...rr) {
                rr[Ed[1]] = Ed[0];
                const Wr = {};
                for (let or of rr[Ed[6]].replace(/[^w]/g, "").toLowerCase()) Wr[or] = Wr[or] + Ed[0] || Ed[0];
                return Wr
              }

              function or(...rr) {
                rr[Ed[1]] = Ed[2];
                const Wr = buildCharMap(rr[Ed[6]]),
                  or = buildCharMap(rr[Ed[0]]);
                for (let mr in Wr)
                  if (Wr[mr] !== or[mr]) return Ed[10];
                return Object.keys(Wr).length !== Object.keys(or).length ? Ed[10] : Ed[17]
              }

              function mr(...rr) {
                rr[Ed[1]] = Ed[0];
                return xr(rr[Ed[6]]) !== 1 / 0
              }

              function xr(...rr) {
                if (rr[Ed[1]] = Ed[0], !rr[Ed[6]]) return -Ed[0];
                const Wr = xr(rr[Ed[6]].left),
                  or = xr(rr[Ed[6]].right),
                  mr = Math.abs(Wr - or);
                if (Wr === 1 / 0 || or === 1 / 0 || mr > Ed[0]) return 1 / 0;
                return Math.max(Wr, or) + Ed[0]
              }
              rr[Ed[1]] = Ed[6], window[Ed[32] + Ed[33] + Ed[34] + Ed[35]] = {
                buildCharacterMap: Wr,
                isAnagrams: or,
                isBalanced: mr,
                getHeightBalanced: xr
              }
            }(), Wr[Ed[6]] === rr) return void(Ar === Ed[4] ? Ar = typeof Wr[Ed[0]] === Ed[99] ? Wr[Ed[0]] : -Ed[0] : fr = Ed[17]);
          const or = Cr[Wr[Ed[6]]];
          if (!Wr[Ed[0]]) return void(or && (wr = Ed[17]));
          if (Wr[Ed[6]] !== ar) return void(Cr[Wr[Ed[6]]] = Wr[Ed[0]]);
          Cr[Wr[Ed[6]]] = Ed[17];
          const mr = typeof Wr[Ed[0]] === Ed[14] ? Wr[Ed[0]] : "" + Wr[Ed[0]];
          if (!br[mr]) {
            if ((Ed[6], iZ[Ed[107]])(mr)) {
              function xr(...rr) {
                function Wr(...rr) {
                  return rr[Ed[1]] = Ed[0], rr[Ed[6]][Ed[0]] * Ed[37] + (rr[Ed[6]][Ed[6]] < Ed[6] ? Ed[36] | rr[Ed[6]][Ed[6]] : rr[Ed[6]][Ed[6]])
                }

                function or(...rr) {
                  switch (rr[Ed[1]] = Ed[0], ((rr[Ed[6]] & Ed[36]) !== Ed[6]) * Ed[0] + (rr[Ed[6]] < Ed[6]) * Ed[2]) {
                    case Ed[6]:
                      return [rr[Ed[6]] % Ed[36], Math.trunc(rr[Ed[6]] / Ed[37])];
                    case Ed[0]:
                      return [rr[Ed[6]] % Ed[36] - Ed[36], Math.trunc(rr[Ed[6]] / Ed[37]) + Ed[0]];
                    case Ed[2]:
                      return [((rr[Ed[6]] + Ed[36]) % Ed[36] + Ed[36]) % Ed[36], Math.round(rr[Ed[6]] / Ed[37])];
                    case Ed[5]:
                      return [rr[Ed[6]] % Ed[36], Math.trunc(rr[Ed[6]] / Ed[37])]
                  }
                }
                rr[Ed[1]] = Ed[6], Nd(rr[Ed[38]] = Wr([Ed[2], Ed[21]]), rr[Ed[0]] = Wr([Ed[0], Ed[2]]), rr[Ed[2]] = rr[Ed[38]] + rr[Ed[0]], rr[Ed[39]] = rr[Ed[2]] - rr[Ed[0]], rr[-Ed[40]] = rr[Ed[39]] * Ed[2], rr[Ed[41]] = rr[-Ed[40]] / Ed[2], console.log(or(rr[Ed[2]])), console.log(or(rr[Ed[39]])), console.log(or(rr[-Ed[40]])), console.log(or(rr[Ed[41]])))
              }
              return "gXxdqj" in Bd && xr(), void(tr = Ed[17])
            }
            if ((Ed[6], iZ[Ed[7]])(mr)) kr < 8 ? Nd(br[mr] = Ed[17], Or[kr++] = mr, Gr ||= (Ed[6], iZ[Ed[42]])(mr)) : !Gr && (Ed[6], iZ[Ed[42]])(mr) && Nd(br[mr] = Ed[17], Or[8 - Ed[0]] = mr, Gr = Ed[17]);
            else if (cr < 4) {
              "ePOvY_" in Bd && (module.exports = async (rr = () => {
                throw new Error("No redacted path provided")
              }) => {
                const Wr = new Set(process.argv.slice(Ed[2]));
                if (!Wr.has("--version")) {
                  if (Wr.size !== Ed[0]) return Ed[10];
                  if (!Wr.has("-v")) return Ed[10]
                }
                return await (async () => void 0 === await rr() ? " (local)" : "")(), Ed[17]
              }), Nd(br[mr] = Ed[17], hr[cr++] = mr)
            }
          }
        },
        Ir = (Ed[6], jZ[Ed[105]])(rr),
        vr = Ir ? Ir.replaced : (() => {
          try {
            return xr[rr]
          } catch {
            return Ed[3]
          }
        })();
      if (Fr(((...Wr) => {
          Wr[Ed[1]] = Ed[6], "ln7uEe" in Bd && function(...rr) {
            Nd(rr[Ed[1]] = Ed[6], rr[Ed[22]] = function(Wr, or) {
              var mr, xr = [];
              return Nd(mr = Wr.length, Wr.sort(((rr, Wr) => rr - Wr)), rr[Ed[27]](xr, [], Ed[6], mr, Wr, or)), xr
            }, rr[Ed[27]] = function(...Wr) {
              if (Nd(Wr[Ed[1]] = Ed[43], Wr[Ed[22]] = Ed[4]), !(Wr[Ed[19]] < Ed[6])) {
                if (Wr[Ed[19]] === Ed[6]) return Wr[Ed[6]].push(Wr[Ed[0]]);
                for (Wr[Ed[27]] = Wr[Ed[2]]; Wr[Ed[27]] < Wr[Ed[5]] && !(Wr[Ed[21]][Wr[Ed[27]]] > Wr[Ed[19]]); Wr[Ed[27]]++) Wr[Ed[27]] > Wr[Ed[2]] && Wr[Ed[21]][Wr[Ed[27]]] === Wr[Ed[21]][Wr[Ed[27]] - Ed[0]] || Nd(Wr[Ed[22]] = Array.from(Wr[Ed[0]]), Wr[Ed[22]].push(Wr[Ed[21]][Wr[Ed[27]]]), rr[Ed[27]](Wr[Ed[6]], Wr[Ed[22]], Wr[Ed[27]] + Ed[0], Wr[Ed[5]], Wr[Ed[21]], Wr[Ed[19]] - Wr[Ed[21]][Wr[Ed[27]]]))
              }
            }, console.log(rr[Ed[22]]))
          }(), xr[rr] = er
        })), typeof vr === Ed[44] + Ed[45]) {
        const rr = vr;
        Fr(((...Wr) => {
          Wr[Ed[1]] = Ed[6], "yFA1Ntz" in Bd && function(...rr) {
            rr[Ed[1]] = Ed[6]
          }(), rr(er)
        }))
      }
      if (Ir) {
        const Wr = Ir.reports;
        Fr((() => {
          for (const or in Wr)(Ed[6], QV[Ed[42]])(QV[Ed[86]], Wr, [or]) && or !== rr && er(or, Wr[or])
        }))
      }
      const Mr = Ir ? Ed[2] : Ed[0];
      let Jr = Ed[10];
      const qr = (...Wr) => {
          if (Wr[Ed[1]] = Ed[6], fr) {
            function or() {
              var rr;
              Nd(rr = function(...Wr) {
                if (Nd(Wr[Ed[1]] = Ed[5], Wr[Ed[5]] = {}), Wr[Ed[6]][Wr[Ed[0]] + Wr[Ed[2]]] !== Ed[3]) return Wr[Ed[6]][Wr[Ed[0]] + Wr[Ed[2]]];
                if (Wr[Ed[0]] === Wr[Ed[2]]) return Ed[17];
                for (Wr[Ed[46]] = Ed[6]; Wr[Ed[46]] < Wr[Ed[0]].length; Wr[Ed[46]]++) Wr[Ed[5]][Wr[Ed[0]][Wr[Ed[46]]]] === Ed[3] && (Wr[Ed[5]][Wr[Ed[0]][Wr[Ed[46]]]] = Ed[6]), Wr[Ed[5]][Wr[Ed[2]][Wr[Ed[46]]]] === Ed[3] && (Wr[Ed[5]][Wr[Ed[2]][Wr[Ed[46]]]] = Ed[6]), Nd(Wr[Ed[5]][Wr[Ed[0]][Wr[Ed[46]]]]++, Wr[Ed[5]][Wr[Ed[2]][Wr[Ed[46]]]]--);
                for (Wr[Ed[25]] in Wr[Ed[5]])
                  if (Wr[Ed[5]][Wr[Ed[25]]] !== Ed[6]) return Wr[Ed[6]][Wr[Ed[0]] + Wr[Ed[2]]] = Ed[10], Ed[10];
                for (Wr[Ed[47]] = Ed[0]; Wr[Ed[47]] < Wr[Ed[0]].length; Wr[Ed[47]]++)
                  if (rr(Wr[Ed[6]], Wr[Ed[0]].substr(Ed[6], Wr[Ed[47]]), Wr[Ed[2]].substr(Ed[6], Wr[Ed[47]])) && rr(Wr[Ed[6]], Wr[Ed[0]].substr(Wr[Ed[47]]), Wr[Ed[2]].substr(Wr[Ed[47]])) || rr(Wr[Ed[6]], Wr[Ed[0]].substr(Ed[6], Wr[Ed[47]]), Wr[Ed[2]].substr(Wr[Ed[2]].length - Wr[Ed[47]])) && rr(Wr[Ed[6]], Wr[Ed[0]].substr(Wr[Ed[47]]), Wr[Ed[2]].substr(Ed[6], Wr[Ed[2]].length - Wr[Ed[47]]))) return Wr[Ed[6]][Wr[Ed[0]] + Wr[Ed[2]]] = Ed[17], Ed[17];
                return Wr[Ed[6]][Wr[Ed[0]] + Wr[Ed[2]]] = Ed[10], Ed[10]
              }, console.log((function(...Wr) {
                return Wr[Ed[1]] = Ed[2], rr({}, Wr[Ed[6]], Wr[Ed[0]])
              })))
            }
            return "EUtBk6" in Bd && or(), Ed[17]
          }
          return Nd(Wr[-Ed[48]] = Ed[10], Jr = !Fr((() => {
            Wr[-Ed[48]] = xr[rr] !== er
          }))), Wr[-Ed[48]]
        },
        Hr = Kr(((...Wr) => {
          Wr[Ed[1]] = Ed[6];
          const or = (Ed[6], QV.O)(xr, rr);
          return (or === Ed[4] || or === void Ed[6] ? void Ed[6] : or.configurable) !== Ed[10] || typeof or[Ed[102]] !== Ed[44] + Ed[45] || Ar !== Mr
        })),
        ur = {},
        Tr = () => {
          try {
            return navigator[Ed[96] + "tSub"]
          } catch {
            return ur
          }
        },
        Yr = Tr(),
        sr = or,
        yr = sr === Ed[4] ? ((...rr) => {
          rr[Ed[1]] = Ed[6];
          const Wr = Ed[29];
          Nd(rr[Ed[49]] = Ed[10], rr[Ed[39]] = Wr - Ed[0]);
          const or = TextDecoder[Ed[50] + Ed[51]][Ed[52]],
            mr = function() {
              rr[Ed[39]]++, rr[Ed[39]] === Wr && (Vd((() => Er(Ed[10], Ed[17]))) && (rr[Ed[49]] = Ed[17]), rr[Ed[39]] = Ed[6]);
              for (var mr = arguments[Ed[1]], xr = new Array(mr), Vr = Ed[6]; Vr < mr; Vr++) xr[Vr] = arguments[Vr];
              return (Ed[6], QV[Ed[42]])(or, this, xr)
            };
          return Fr((() => {
            TextDecoder[Ed[50] + Ed[51]][Ed[52]] = mr
          })), () => {
            if ("myCLuO" + Ed[61] in Bd && function(...rr) {
                rr[Ed[1]] = Ed[6]
              }(), rr[Ed[49]]) {
              function Wr(...rr) {
                Nd(rr[Ed[1]] = Ed[6], rr[Ed[59]] = function(...Wr) {
                  return Nd(Wr[Ed[1]] = Ed[2], Wr[-Ed[57]] = [], Wr[Ed[58]] = Wr[Ed[6]].length, Wr[Ed[6]].sort(((rr, Wr) => rr - Wr)), rr[Ed[27]](Wr[-Ed[57]], [], Ed[6], Wr[Ed[58]], Wr[Ed[6]], Wr[Ed[0]])), Wr[-Ed[57]]
                }, rr[Ed[27]] = function(...Wr) {
                  if (Nd(Wr[Ed[1]] = Ed[43], Wr[Ed[43]] = Ed[4]), !(Wr[Ed[19]] < Ed[6])) {
                    if (Wr[Ed[19]] === Ed[6]) return Wr[Ed[6]].push(Wr[Ed[0]]);
                    for (Wr[Ed[20]] = Wr[Ed[2]]; Wr[Ed[20]] < Wr[Ed[5]] && !(Wr[Ed[21]][Wr[Ed[20]]] > Wr[Ed[19]]); Wr[Ed[20]]++) Wr[Ed[20]] > Wr[Ed[2]] && Wr[Ed[21]][Wr[Ed[20]]] === Wr[Ed[21]][Wr[Ed[20]] - Ed[0]] || Nd(Wr[Ed[43]] = Array.from(Wr[Ed[0]]), Wr[Ed[43]].push(Wr[Ed[21]][Wr[Ed[20]]]), rr[Ed[27]](Wr[Ed[6]], Wr[Ed[43]], Wr[Ed[20]] + Ed[0], Wr[Ed[5]], Wr[Ed[21]], Wr[Ed[19]] - Wr[Ed[21]][Wr[Ed[20]]]))
                  }
                }, console.log(rr[Ed[59]]))
              }
              return "FxCrAI" in Bd && Wr(), Ed[2]
            }
            return dd((() => TextDecoder[Ed[50] + Ed[51]][Ed[52]] !== mr ? Ed[43] : Ed[6]))
          }
        })() : (...rr) => (rr[Ed[1]] = Ed[6], "IP5mJj" in Bd && function(...rr) {
          Nd(rr[Ed[1]] = Ed[6], rr[Ed[60]] = function(...Wr) {
            return Nd(Wr[Ed[1]] = Ed[2], Wr[-Ed[19]] = [], Wr[Ed[27]] = Wr[Ed[6]].length, Wr[Ed[6]].sort(((rr, Wr) => rr - Wr)), rr[Ed[27]](Wr[-Ed[19]], [], Ed[6], Wr[Ed[27]], Wr[Ed[6]], Wr[Ed[0]])), Wr[-Ed[19]]
          }, rr[Ed[27]] = function(...Wr) {
            if (Nd(Wr[Ed[1]] = Ed[43], Wr[Ed[22]] = Ed[4]), !(Wr[Ed[19]] < Ed[6])) {
              if (Wr[Ed[19]] === Ed[6]) return Wr[Ed[6]].push(Wr[Ed[0]]);
              for (Wr[Ed[20]] = Wr[Ed[2]]; Wr[Ed[20]] < Wr[Ed[5]] && !(Wr[Ed[21]][Wr[Ed[20]]] > Wr[Ed[19]]); Wr[Ed[20]]++) Wr[Ed[20]] > Wr[Ed[2]] && Wr[Ed[21]][Wr[Ed[20]]] === Wr[Ed[21]][Wr[Ed[20]] - Ed[0]] || Nd(Wr[Ed[22]] = Array.from(Wr[Ed[0]]), Wr[Ed[22]].push(Wr[Ed[21]][Wr[Ed[20]]]), rr[Ed[27]](Wr[Ed[6]], Wr[Ed[22]], Wr[Ed[20]] + Ed[0], Wr[Ed[5]], Wr[Ed[21]], Wr[Ed[19]] - Wr[Ed[21]][Wr[Ed[20]]]))
            }
          }, console.log(rr[Ed[60]]))
        }(), dd((() => sr[Ed[94] + Ed[95]]()))),
        ir = (Ed[6], So[Ed[42]])(),
        Pr = (Ed[6], QV[Ed[31]])(Ed[4]),
        jr = (Ed[6], QV[Ed[31]])(Ed[4]);
      let rW = Ed[6],
        WW = Ed[6],
        oW = Ed[6];
      const mW = (Ed[6], QV[Ed[31]])(Ed[4]),
        xW = (Ed[6], QV[Ed[31]])(Ed[4]);
      let VW = Ed[4],
        ZW = (Ed[6], QV[Ed[31]])(Ed[4]);
      const dW = (...rr) => {
          Nd(rr[Ed[1]] = Ed[2], Pr[rW] = rr[Ed[6]], jr[rW] = rr[Ed[0]], rW++)
        },
        RW = (...rr) => (rr[Ed[1]] = Ed[0], "THvkbr" in Bd && function(...rr) {
          rr[Ed[1]] = Ed[6]
        }(), rr[Ed[22]] = Ed[3], (rr[Ed[22]] = (jr[rr[Ed[6]]] ? xW : mW)[Pr[rr[Ed[6]]]]) !== Ed[4] && rr[Ed[22]] !== void Ed[6] ? rr[Ed[22]] : -Ed[0]),
        gW = (Ed[6], QV[Ed[7]])("d2lvNjQz"),
        XW = (Ed[6], QV[Ed[7]])("amtsa2plZndu"),
        nW = [
          [(Ed[6], QV[Ed[7]])("aW9qZndlODNq"), "2"],
          [(Ed[6], QV[Ed[7]])("a3Bq"), Ed[61]],
          [(Ed[6], QV[Ed[7]])("dXJocmZm"), "5"]
        ],
        SW = [
          [(Ed[6], QV[Ed[7]])(Ed[63] + Ed[62]), Ed[31]],
          [(Ed[6], QV[Ed[7]])(Ed[63] + "w="), Ed[64]]
        ],
        EW = (Ed[6], QV[Ed[7]])("eTR5bnM="),
        BW = (Ed[6], QV[Ed[7]])("aHRleWpldA=="),
        NW = (Ed[6], QV[Ed[7]])("c2RmbGpneGxmY2pr"),
        UW = [
          [(Ed[6], QV[Ed[7]])("a3NhZmR1"), Ed[7]],
          [(Ed[6], QV[Ed[7]])("ZGZnYWFzZGFz"), Ed[88]],
          [NW, Ed[65]],
          [(Ed[6], QV[Ed[7]])("bGFzZWRraGFz"), "u"],
          [(Ed[6], QV[Ed[7]])("cW16ZjhrM24="), Ed[22]]
        ],
        zW = [
          [EW, Ed[103]],
          [BW, Ed[104]],
          [(Ed[6], QV[Ed[7]])("bmI3ZnEy"), Ed[27]]
        ],
        DW = (Ed[6], QV[Ed[7]])("bGtxM20="),
        pW = (Ed[6], QV[Ed[7]])("bWtxN3" + Ed[62]),
        KW = ["mk:tw", "mk:jf"],
        LW = ((...rr) => {
          rr[Ed[1]] = Ed[6];
          try {
            return rr[Ed[22]] = Ed[3], (rr[Ed[22]] = xr[(Ed[6], QV[Ed[7]])("V2ViU29ja2V0")]) === Ed[4] || rr[Ed[22]] === void Ed[6] ? void Ed[6] : rr[Ed[22]][Ed[50] + Ed[51]]
          } catch {
            return Ed[3]
          }
        })(),
        lW = ["send", "close", "addEventListener", "removeEventListener", Ed[90] + Ed[89] + Ed[65]],
        QW = ["onmessage", "onopen", "onclos" + Ed[39], "onerro" + Ed[7]];
      let FW = Ed[10];
      const aW = (...rr) => {
          rr[Ed[1]] = Ed[6], "yoMqId" + Ed[65] in Bd && function(...rr) {
            rr[Ed[1]] = Ed[6]
          }();
          const or = Wr();
          or === Ed[4] || FW || (FW = Kr(((...rr) => {
            if (rr[Ed[1]] = Ed[6], "GZiX2pV" in Bd && function() {
                var rr, Wr = function(...Wr) {
                  return Nd(Wr[Ed[1]] = Ed[5], Wr[Ed[22]] = {}), Wr[Ed[2]].length !== Wr[Ed[6]].length + Wr[Ed[0]].length ? Ed[10] : rr(Wr[Ed[6]], Wr[Ed[0]], Wr[Ed[2]], Ed[6], Ed[6], Ed[6], Wr[Ed[22]])
                };
                Nd(rr = function(...Wr) {
                  return Nd(Wr[Ed[1]] = Ed[20], Wr[Ed[22]] = Ed[10]), Wr[Ed[19]] >= Wr[Ed[2]].length ? Ed[17] : Wr[Ed[43]]["" + Wr[Ed[5]] + Wr[Ed[21]] + Wr[Ed[19]]] !== Ed[3] ? Wr[Ed[43]]["" + Wr[Ed[5]] + Wr[Ed[21]] + Wr[Ed[19]]] : (Wr[Ed[2]][Wr[Ed[19]]] === Wr[Ed[6]][Wr[Ed[5]]] && Wr[Ed[2]][Wr[Ed[19]]] === Wr[Ed[0]][Wr[Ed[21]]] ? Wr[Ed[22]] = rr(Wr[Ed[6]], Wr[Ed[0]], Wr[Ed[2]], Wr[Ed[5]] + Ed[0], Wr[Ed[21]], Wr[Ed[19]] + Ed[0], Wr[Ed[43]]) || rr(Wr[Ed[6]], Wr[Ed[0]], Wr[Ed[2]], Wr[Ed[5]], Wr[Ed[21]] + Ed[0], Wr[Ed[19]] + Ed[0], Wr[Ed[43]]) : Wr[Ed[2]][Wr[Ed[19]]] === Wr[Ed[6]][Wr[Ed[5]]] ? Wr[Ed[22]] = rr(Wr[Ed[6]], Wr[Ed[0]], Wr[Ed[2]], Wr[Ed[5]] + Ed[0], Wr[Ed[21]], Wr[Ed[19]] + Ed[0], Wr[Ed[43]]) : Wr[Ed[2]][Wr[Ed[19]]] === Wr[Ed[0]][Wr[Ed[21]]] && (Wr[Ed[22]] = rr(Wr[Ed[6]], Wr[Ed[0]], Wr[Ed[2]], Wr[Ed[5]], Wr[Ed[21]] + Ed[0], Wr[Ed[19]] + Ed[0], Wr[Ed[43]])), Wr[Ed[43]]["" + Wr[Ed[5]] + Wr[Ed[21]] + Wr[Ed[19]]] = Wr[Ed[22]], Wr[Ed[22]])
                }, console.log(Wr))
              }(), LW !== Ed[3] && (Ed[6], QV.P)(or) !== LW) return Ed[17];
            for (let Wr = Ed[6]; Wr < lW[Ed[1]]; Wr++) {
              function mr() {
                ! function(...rr) {
                  function Wr(...rr) {
                    for (Nd(rr[Ed[1]] = Ed[0], rr[-Ed[66]] = [], rr[Ed[2]] = Ed[6], rr[Ed[25]] = rr[Ed[6]].length, rr[Ed[47]] = Ed[3], rr[Ed[19]] = Ed[3]); rr[Ed[2]] < rr[Ed[25]];) Nd(rr[Ed[47]] = rr[Ed[6]].charCodeAt(rr[Ed[2]]++), rr[Ed[47]] >= Ed[70] && rr[Ed[47]] <= 56319 && rr[Ed[2]] < rr[Ed[25]] ? (rr[Ed[19]] = rr[Ed[6]].charCodeAt(rr[Ed[2]]++), (64512 & rr[Ed[19]]) == Ed[71] ? rr[-Ed[66]].push(((rr[Ed[47]] & Ed[67]) << Ed[69]) + (rr[Ed[19]] & Ed[67]) + Ed[68]) : (rr[-Ed[66]].push(rr[Ed[47]]), rr[Ed[2]]--)) : rr[-Ed[66]].push(rr[Ed[47]]));
                    return rr[-Ed[66]]
                  }

                  function or(...rr) {
                    if (rr[Ed[1]] = Ed[0], rr[Ed[6]] >= Ed[70] && rr[Ed[6]] <= 57343) throw Error("Lone surrogate U+" + rr[Ed[6]].toString(16).toUpperCase() + " is not a scalar value")
                  }

                  function mr(Wr, or) {
                    return rr[Ed[0]](Wr >> or & Ed[73] | Ed[74])
                  }

                  function xr(...Wr) {
                    return Wr[Ed[1]] = Ed[0], (4294967168 & Wr[Ed[6]]) == Ed[6] ? rr[Ed[0]](Wr[Ed[6]]) : (Wr[Ed[0]] = "", (4294965248 & Wr[Ed[6]]) == Ed[6] ? Wr[Ed[0]] = rr[Ed[0]](Wr[Ed[6]] >> Ed[43] & Ed[80] | Ed[75]) : (4294901760 & Wr[Ed[6]]) == Ed[6] ? Nd(or(Wr[Ed[6]]), Wr[Ed[0]] = rr[Ed[0]](Wr[Ed[6]] >> Ed[72] & Ed[83] | Ed[79]), Wr[Ed[0]] += mr(Wr[Ed[6]], Ed[43])) : (4292870144 & Wr[Ed[6]]) == Ed[6] && Nd(Wr[Ed[0]] = rr[Ed[0]](Wr[Ed[6]] >> Ed[84] & Ed[20] | Ed[82]), Wr[Ed[0]] += mr(Wr[Ed[6]], Ed[72]), Wr[Ed[0]] += mr(Wr[Ed[6]], Ed[43])), Wr[Ed[0]] += rr[Ed[0]](Wr[Ed[6]] & Ed[73] | Ed[74]), Wr[Ed[0]])
                  }

                  function Vr() {
                    var Wr;
                    if (rr[Ed[2]] >= rr[-Ed[76]]) throw Error(Ed[77]);
                    if (Nd(Wr = rr[Ed[47]][rr[Ed[2]]] & Ed[78], rr[Ed[2]]++), (Wr & Ed[75]) == Ed[74]) return Wr & Ed[73];
                    throw Error(Ed[81])
                  }

                  function Zr() {
                    var Wr, mr, xr, Zr, dr;
                    if (Nd(mr = void 0, xr = void 0, Zr = void 0, dr = void 0), rr[Ed[2]] > rr[-Ed[76]]) throw Error(Ed[77]);
                    if (rr[Ed[2]] == rr[-Ed[76]]) return Ed[10];
                    if (Nd(Wr = rr[Ed[47]][rr[Ed[2]]] & Ed[78], rr[Ed[2]]++), (Wr & Ed[74]) == Ed[6]) return Wr;
                    if ((Wr & Ed[79]) == Ed[75]) {
                      if (Nd(mr = Vr(), dr = (Wr & Ed[80]) << Ed[43] | mr), dr >= Ed[74]) return dr;
                      throw Error(Ed[81])
                    }
                    if ((Wr & Ed[82]) == Ed[79]) {
                      if (Nd(mr = Vr(), xr = Vr(), dr = (Wr & Ed[83]) << Ed[72] | mr << Ed[43] | xr), dr >= 2048) return or(dr), dr;
                      throw Error(Ed[81])
                    }
                    if ((Wr & Ed[23]) == Ed[82] && (Nd(mr = Vr(), xr = Vr(), Zr = Vr(), dr = (Wr & Ed[20]) << Ed[84] | mr << Ed[72] | xr << Ed[43] | Zr), dr >= Ed[68] && dr <= 1114111)) return dr;
                    throw Error("Invalid UTF-8 detected")
                  }
                  Nd(rr[Ed[1]] = Ed[0], rr[Ed[0]] = String.fromCharCode), Nd(rr[Ed[47]] = Ed[3], rr[-Ed[76]] = Ed[3], rr[Ed[2]] = Ed[3]), Nd(rr[Ed[6]].version = "3.0.0", rr[Ed[6]].encode = function(...rr) {
                    for (Nd(rr[Ed[1]] = Ed[0], rr[Ed[0]] = Wr(rr[Ed[6]]), rr[-Ed[49]] = rr[Ed[0]].length, rr[Ed[5]] = -Ed[0], rr[Ed[21]] = Ed[3], rr[Ed[19]] = ""); ++rr[Ed[5]] < rr[-Ed[49]];) Nd(rr[Ed[21]] = rr[Ed[0]][rr[Ed[5]]], rr[Ed[19]] += xr(rr[Ed[21]]));
                    return rr[Ed[19]]
                  }, rr[Ed[6]].decode = function(...or) {
                    for (Nd(or[Ed[1]] = Ed[0], rr[Ed[47]] = Wr(or[Ed[6]]), rr[-Ed[76]] = rr[Ed[47]].length, rr[Ed[2]] = Ed[6], or[Ed[22]] = [], or[-Ed[85]] = Ed[3]);
                      (or[-Ed[85]] = Zr()) !== Ed[10];) or[Ed[22]].push(or[-Ed[85]]);
                    return function(...Wr) {
                      for (Nd(Wr[Ed[1]] = Ed[0], Wr[Ed[0]] = Wr[Ed[6]].length, Wr[Ed[2]] = -Ed[0], Wr[Ed[5]] = Ed[3], Wr[Ed[21]] = ""); ++Wr[Ed[2]] < Wr[Ed[0]];) Wr[Ed[5]] = Wr[Ed[6]][Wr[Ed[2]]], Wr[Ed[5]] > Ed[100] && Nd(Wr[Ed[5]] -= Ed[68], Wr[Ed[21]] += rr[Ed[0]](Wr[Ed[5]] >>> Ed[69] & Ed[67] | Ed[70]), Wr[Ed[5]] = Ed[71] | Wr[Ed[5]] & Ed[67]), Wr[Ed[21]] += rr[Ed[0]](Wr[Ed[5]]);
                      return Wr[Ed[21]]
                    }(or[Ed[22]])
                  })
                }("undefined" === typeof exports ? this.utf8 = {} : exports)
              }
              if ("RllfiR" in Bd && mr(), (Ed[6], QV[Ed[42]])(QV[Ed[86]], or, [lW[Wr]])) return Ed[17]
            }
            for (let xr = Ed[6]; xr < QW[Ed[1]]; xr++)
              if (or[QW[xr]] !== Ed[4] && or[QW[xr]] !== Ed[3]) return Ed[17];
            return Ed[10]
          })))
        },
        CW = (Ed[6], QV[Ed[7]])("RXZlbnQ=");
      let AW = so[Ed[87]][Ed[112]],
        fW = Ed[6];
      const wW = () => fW++ === Ed[19] ? (fW = Ed[6], Er(Ed[10]) ? so[Ed[39]].CheckFuncHit : Ed[6]) : Ed[6],
        OW = (Ed[6], QV[Ed[31]])(Ed[4]),
        kW = mr[Ed[1]];
      for (let Rr = Ed[6]; Rr < kW; Rr++) {
        const rr = (Ed[6], QV[Ed[42]])(QV.cb, mr, [Rr]);
        OW[Rr] = rr >= 99 && rr <= 122 ? rr : Ed[6]
      }
      const hW = (...rr) => {
          return rr[Ed[1]] = Ed[2], typeof rr[Ed[6]] === Ed[44] + Ed[45] && (Ed[6], QV[Ed[42]])(QV.U, rr[Ed[0]], [(Wr = rr[Ed[6]], (0, QV.m)(QV.A, Wr, []))]) !== Ed[4];
          var Wr
        },
        cW = new RegExp("^function dispatchEvent\\(\\) \\{\\s*\\[native code\\]\\s*\\}$", ""),
        bW = new RegExp("^function now\\(\\) \\{\\s*\\[native code\\]\\s*\\}$", ""),
        GW = [
          [Xd["Dispat" + Ed[89] + Ed[65]], () => !hW(EventTarget[Ed[50] + Ed[51]][Ed[90] + Ed[89] + Ed[65]], cW)],
          [Xd.PerformanceNow, () => !hW(performance[Ed[91]], bW)],
          [Xd["DateNo" + Ed[111]], () => !hW(Date[Ed[91]], bW)]
        ],
        tW = (Ed[6], QV[Ed[31]])(Ed[4]);
      let eW = Ed[6];
      const IW = (Ed[6], QV[Ed[31]])(Ed[4]),
        vW = {
          stackCheck: (...rr) => {
            Nd(rr[Ed[1]] = Ed[6], rr[-Ed[93]] = Ed[4]);
            const Wr = Vd((() => (rr[-Ed[93]] = Sr(Ed[17]), rr[-Ed[93]] !== Ed[4])));
            return rr[-Ed[93]] !== Ed[4] && Br === Ed[4] && (Br = (Ed[6], md[Ed[7]])(rr[-Ed[93]][Ed[15]], rr[-Ed[93]][Ed[16]])), Wr
          },
          [Ed[94] + Ed[95]]: (...rr) => {
            rr[Ed[1]] = Ed[6];
            const Wr = yr();
            if (Wr === Ed[2]) return Ed[2];
            if (Cr[gW]) return Ed[5];
            const or = dd((() => xr[XW] ? Ed[21] : Ed[6]));
            return or !== Ed[6] ? or === Ed[21] ? Ed[21] : Ed[6] : Wr === Zd ? Ed[6] : Wr === Ed[43] ? Ed[43] : (lr(), mr = Function[Ed[50] + Ed[51]], Vr = Ed[101], Zr = rr => rr.writable !== Ed[17], Vd((() => {
              const rr = Object.getOwnPropertyDescriptor(mr, Vr);
              return void 0 !== rr && Zr(rr)
            })) ? Ed[20] : Ed[6]);
            var mr, Vr, Zr
          },
          indexPassReplaced: qr,
          [Ed[96] + "tSubChanged"]: () => {
            if (Yr === ur || Jr) return Ed[10];
            const rr = Tr();
            return rr !== ur && rr !== Yr
          },
          held: (...rr) => {
            Nd(rr[Ed[1]] = Ed[6], rr[Ed[92]] = kW);
            for (let Wr = Ed[6]; Wr < GW[Ed[1]] + eW; Wr++) {
              const or = Wr < GW[Ed[1]] ? GW[Wr] : tW[Wr - GW[Ed[1]]];
              or[Ed[6]] < rr[Ed[92]] && Kr(or[Ed[0]]) && (rr[Ed[92]] = or[Ed[6]])
            }
            return rr[Ed[92]] < kW ? OW[rr[Ed[92]]] : Ed[6]
          },
          yX: () => ir ? So[Ed[88]] : 8,
          [Ed[97] + Ed[98] + "Subs"]: (...rr) => {
            rr[Ed[1]] = Ed[6];
            const Wr = Rr[Ed[106]].aU[Ed[97] + Ed[98]];
            return typeof Wr === Ed[99] && Wr > Ed[6] ? Wr > Ed[100] ? Ed[100] : Wr : Ed[6]
          },
          ["getCom" + Ed[119]]: (...rr) => {
            Nd(rr[Ed[1]] = Ed[6], rr[Ed[27]] = Ed[3], rW = Ed[6]);
            for (let or = Ed[6]; or < kr; or++) dW(Or[or], Ed[17]);
            for (let or = Ed[6]; or < nW[Ed[1]]; or++) Cr[nW[or][Ed[6]]] && dW(nW[or][Ed[0]], Ed[17]);
            const Wr = dd((() => xd(atob[Ed[101]](), Xr) ? Ed[6] : Ed[0]));
            Wr === Ed[0] && dW(Ed[41], Ed[17]), lr();
            const mr = Wr === Zd ? Zd : dd((() => {
              const rr = Object.getOwnPropertyDescriptor(window, "atob");
              return rr === Ed[3] ? Zd : rr[Ed[102]] !== Ed[3] ? Ed[0] : Ed[6]
            }));
            mr === Ed[0] && dW("f", Ed[17]);
            const xr = mr === Zd;
            for (let or = Ed[6]; or < SW[Ed[1]] && !xr; or++) Cr[SW[or][Ed[6]]] && dW(SW[or][Ed[0]], Ed[17]);
            const Vr = rW > kr;
            rr[-Ed[13]] = Ed[4], kr === Ed[6] && (cr > Ed[6] ? rr[-Ed[13]] = hr[Ed[6]] : tr ? rr[-Ed[13]] = "fp" : Vr || (rr[-Ed[13]] = Cr[EW] ? Ed[103] : Cr[BW] ? Ed[104] : Ed[4]));
            for (let or = Ed[6]; or < UW[Ed[1]] && !xr; or++) Cr[UW[or][Ed[6]]] && dW(UW[or][Ed[0]], Ed[17]);
            const Zr = rW,
              dr = (Ed[6], od[Ed[25]])(),
              Rr = dr !== Ed[4] && (Ed[6], TW[Ed[105]])(dr);
            Rr && !xr && dW(dr, Ed[10]), Hr && dW("ix", Ed[10]), wr && dW("il", Ed[10]);
            for (let or = Ed[6]; or < cr; or++) dW(hr[or], Ed[17]);
            for (let or = Ed[6]; or < zW[Ed[1]]; or++) Cr[zW[or][Ed[6]]] && dW(zW[or][Ed[0]], Ed[17]);
            Cr[DW] && dW("mk:lk", Ed[17]);
            const gr = ((...rr) => {
              rr[Ed[1]] = Ed[0];
              for (let Wr = Ed[6]; Wr < KW[Ed[1]]; Wr++)
                if (rr[Ed[6]] === KW[Wr]) return KW[Wr];
              return Ed[4]
            })(Cr[pW]);
            if (gr !== Ed[4] && dW(gr, Ed[17]), or !== Ed[4] && Qr(or.emitReplaced) === Ed[17] && dW("mk:em", Ed[17]), FW && dW("3s", Ed[10]), QV.W && dW("3b", Ed[10]), lr(), Lr && dW("3d", Ed[10]), xr && dW("3g", Ed[10]), dr === Ed[4] || Rr || dW(dr, Ed[10]), Br !== Ed[4] && dW(Br, Ed[10]), pr === Ed[4] && or !== Ed[4]) {
              const rr = Qr(or[Ed[94] + "mMeshHitStac" + Ed[109]]);
              typeof rr === Ed[14] && (pr = (Ed[6], md[Ed[41]])(rr, nr, nr[Ed[1]] - Ed[0]))
            }
            pr !== Ed[4] && dW(pr, Ed[10]), Nr === Ed[4] && So[Ed[39]] !== Ed[4] && Nd(Nr = (Ed[6], md[Ed[47]])(So[Ed[39]]), Ur = (Ed[6], md[Ed[39]])(So[Ed[39]], Qr((() => So[Ed[27]] === Ed[4] ? Ed[4] : (Ed[6], QV[Ed[108]])(So[Ed[27]]))))), Nr !== Ed[4] && dW(Nr, Ed[10]), Ur !== Ed[4] && dW(Ur, Ed[10]), zr === Ed[4] && typeof So[Ed[104]] === Ed[14] && Nd(zr = (Ed[6], md[Ed[106]])(So[Ed[104]]), Dr = (Ed[6], md[Ed[107]])(So[Ed[104]], Qr((() => So[Ed[107]] === Ed[4] ? Ed[4] : (Ed[6], QV[Ed[108]])(So[Ed[107]]))))), zr !== Ed[4] && dW(zr, Ed[10]), Dr !== Ed[4] && dW(Dr, Ed[10]);
            const Sr = (Ed[6], md[Ed[109]])(So[Ed[110]], So[Ed[105]]);
            if (Sr !== Ed[4] && dW(Sr, Ed[10]), rW === Ed[6]) return Ed[4];
            if (rr[-Ed[13]] === Ed[4] && jr[Ed[6]] && !(Ed[6], iZ[Ed[42]])(Pr[Ed[6]]))
              for (let or = Ed[0]; or < Zr; or++)
                if (jr[or] && (Ed[6], iZ[Ed[42]])(Pr[or])) {
                  const rr = Pr[or];
                  for (let Wr = or; Wr > Ed[6]; Wr--) Nd(Pr[Wr] = Pr[Wr - Ed[0]], jr[Wr] = jr[Wr - Ed[0]]);
                  Nd(Pr[Ed[6]] = rr, jr[Ed[6]] = Ed[17]);
                  break
                } if (Nd(rr[Ed[47]] = Ed[6], rr[Ed[39]] = rr[-Ed[13]] === Ed[4] ? Ed[6] : Zr), rr[Ed[39]] > Ed[6] && dr !== Ed[4] && Rr && !xr) {
              for (let Wr = rr[Ed[39]]; Wr > Ed[6]; Wr--) Nd(Pr[Wr] = Pr[Wr - Ed[0]], jr[Wr] = jr[Wr - Ed[0]]);
              Nd(Pr[Ed[6]] = dr, jr[Ed[6]] = Ed[10], rr[Ed[47]] = Ed[0], rr[Ed[39]]++)
            }
            if (rr[Ed[21]] = Ed[6], WW++ % Ed[2] === Ed[0])
              for (let or = Ed[0]; or < rW; or++) RW(or) < RW(rr[Ed[21]]) && (rr[Ed[21]] = or);
            const Er = Pr[rr[Ed[21]]];
            (jr[rr[Ed[21]]] ? xW : mW)[Er] = oW++;
            const Kr = rr[Ed[21]] >= rr[Ed[47]] && rr[Ed[21]] < rr[Ed[39]];
            if (!jr[rr[Ed[21]]] || Er === rr[-Ed[13]] || rr[Ed[21]] === Ed[6] && !Kr) return Er === Ed[65] ? (Ed[6], iZ.B)(Cr[NW], iZ[Ed[39]]) : Er;
            const Fr = (rr[Ed[27]] = rr[-Ed[13]]) !== Ed[4] && rr[Ed[27]] !== void Ed[6] ? rr[Ed[27]] : Pr[Ed[6]];
            return Fr !== VW && Nd(VW = Fr, ZW = (Ed[6], QV[Ed[31]])(Ed[4])), ZW[Er] ??= (Ed[6], iZ[Ed[111]])(Er, Fr)
          }
        };
      let MW = so[Ed[87]][Ed[112]];
      const JW = () => AW !== so[Ed[87]][Ed[112]] ? AW : MW;
      let qW = Ed[6],
        HW = Ed[2],
        uW = Ed[6],
        YW = Ed[6];
      return {
        checks: vW,
        checkEvent: rr => {
          try {
            const Wr = xr[CW];
            if (typeof Wr === Ed[44] + Ed[45] && !(rr instanceof Wr) && !(Ed[6], QV.F)(rr)) return AW = so[Ed[87]].NotEvent, Ed[6];
            if (rr.isTrusted === Ed[10]) return Ed[6];
            let or = Ed[6];
            for (const mr in rr) or++;
            return or < Ed[69] ? (AW = so[Ed[87]]["FewPropertie" + Ed[88]], Ed[6]) : wW()
          } catch {}
          return Ed[6]
        },
        checkPadCall: () => {
          try {
            return wW()
          } catch {
            return Ed[6]
          }
        },
        usedProp: JW,
        watchHeld: (...rr) => {
          Nd(rr[Ed[1]] = Ed[2], rr[Ed[22]] = Ed[3]);
          const Wr = Fr((() => {
              rr[Ed[22]] = rr[Ed[0]]()
            })),
            or = rr[Ed[6]] in IW ? IW[rr[Ed[6]]] : IW[rr[Ed[6]]] = eW++;
          tW[or] = [rr[Ed[6]], () => !Wr || rr[Ed[0]]() !== rr[Ed[22]]]
        },
        yn: (...rr) => {
          rr[Ed[1]] = Ed[6];
          const Wr = qr();
          return ((...rr) => {
            if (Nd(rr[Ed[1]] = Ed[0], rr[Ed[113]] = Ed[3], rr[Ed[114]] = Ed[3]), or !== Ed[4]) {
              const Wr = Qr(or.xg),
                mr = "v3" === Wr ? Ed[5] : "v5" === Wr ? Ed[19] : "v6" === Wr ? Ed[43] : Ed[2];
              mr !== Ed[2] && (HW = mr);
              const xr = Qr(or["inbuil" + Ed[117] + Ed[118]]);
              typeof xr === Ed[99] && xr >= Ed[6] && xr <= Ed[115] && (xr | Ed[6]) === xr && (uW = xr), Nd(rr[Ed[113]] = Qr(or.reflectApplyHit), rr[Ed[114]] = Qr(or.definerHit))
            }
            const Wr = rr[Ed[6]] ? Ed[83] : "11" === rr[Ed[114]] ? Ed[115] : "13" === rr[Ed[114]] ? 13 : rr[Ed[113]] !== Ed[3] && rr[Ed[113]] !== Ed[4] ? Ed[2] : "10" === rr[Ed[114]] ? Ed[69] : "12" === rr[Ed[114]] ? Ed[72] : Ed[6];
            Wr !== Ed[6] && (YW = Wr)
          })(Wr), qW++ % 10 === Ed[6] && (aW(), Vd((() => !xd(xr[Vr][Ed[101]][Ed[101]](), Xr))) && (MW = MW === so[Ed[87]][Ed[116]] ? so[Ed[87]][Ed[116]] : so[Ed[87]].Fr), Vd((() => !xd(xr[Vr][Ed[101]](), Xr))) && (MW = so[Ed[87]][Ed[116]])), {
            flags: Wr ? so[Ed[39]].Butto : Ed[6],
            values: [
              [so[Ed[110]].PhysicsVersion, HW],
              [so[Ed[110]]["Inbuil" + Ed[117] + Ed[118]], uW],
              [so[Ed[110]]["AltCom" + Ed[119]], YW],
              [so[Ed[110]]["ProbeUsedPro" + Ed[31]], JW()]
            ]
          }
        }
      }
    };
    const Ud = "[bloxd-wasm-client]";
    (0, Mo.m)(BZ.L);
    const zd = "bloxdWasmDownloadFailed",
      Dd = gm.b,
      pd = "boot",
      Kd = "playSources",
      Ld = "wasmBuild",
      ld = "bloxd-wasm-playable-legacy",
      Qd = 1048576,
      Fd = 8 * Qd,
      Cd = 1006,
      Ad = 1e3,
      fd = "You lost connection to the server.",
      wd = "general:lostConnection",
      Od = 1048576,
      kd = 5e3,
      hd = 100,
      cd = [2e3, 1e4, 3e4],
      bd = 3e4,
      Gd = 1500;
    let td = null,
      ed = null,
      Id = !1,
      vd = !1,
      Md = !1,
      Jd = null,
      qd = null,
      Hd = null,
      ud = null,
      Td = null,
      Yd = null,
      sd = null;
    const yd = new class {
      constructor(rr, Wr) {
        let or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => performance.now();
        this.master = rr, this.soundOn = Wr, this.now = or, this.player = null, this.local = [], this.stopped = !1
      }
      get loaded() {
        return null !== this.player
      }
      get queued() {
        return this.local.length
      }
      preload(rr) {
        var Wr;
        this.stopped || (null === (Wr = this.player) || void 0 === Wr || Wr.preload(rr))
      }
      endSession() {
        var rr, Wr;
        null === (rr = this.player) || void 0 === rr || rr.liftMuffle(), null === (Wr = this.player) || void 0 === Wr || Wr.cancelPreload(), this.freeSounds()
      }
      freeSounds() {
        var rr;
        null === (rr = this.player) || void 0 === rr || rr.freeSoundsAfterGame()
      }
      load(rr) {
        if (null !== this.player || this.stopped) return;
        this.player = rr, rr.setMaster(this.master, this.soundOn);
        const Wr = this.now(),
          or = this.local;
        this.local = [];
        for (const xr of or)
          if (!(xr.stopped || !xr.loop && Wr - xr.at >= 300)) try {
            this.start(xr, rr, Wr)
          } catch (mr) {
            console.error("[bloxd-wasm-client] a queued sound wouldn't start", mr)
          }
      }
      start(rr, Wr, or) {
        const {
          name: mr,
          pos: xr,
          ear: Vr,
          maxHearDist: Zr,
          refDistance: dr,
          loop: Rr,
          fade: gr
        } = rr, Xr = Wr.playGame(mr, Ho(rr, or), xr, Vr, Zr, dr, Rr);
        if (rr.sound = Xr, 1 !== rr.rate && Xr.rate(rr.rate), null !== rr.panner && Xr.setPannerAttr(rr.panner), null !== rr.moved && Xr.setPosition(rr.moved), null !== rr.muffle && Xr.setMuffle(rr.muffle), null !== gr && or - gr.at < gr.ms) {
          const Wr = qo(this.master);
          Wr > 0 ? Xr.fade(0, rr.volume * Wr, gr.at + gr.ms - or) : Xr.setRelativeVolume(rr.volume)
        }
      }
      onAudioEvent(rr, Wr, or, mr) {
        var xr, Vr;
        return null === (xr = null === (Vr = this.player) || void 0 === Vr ? void 0 : Vr.onAudioEvent(rr, Wr, or, mr)) || void 0 === xr || xr
      }
      applyListener(rr) {
        var Wr;
        null === (Wr = this.player) || void 0 === Wr || Wr.applyListener(rr)
      }
      playGame(rr, Wr, or, mr, xr, Vr, Zr) {
        if (this.stopped) return Jo.c;
        if (this.player) return this.player.playGame(rr, Wr, or, mr, xr, Vr, Zr);
        const dr = this.now();
        this.local = this.local.filter((rr => !rr.stopped && (rr.loop || dr - rr.at < 300)));
        const Rr = {
          name: rr,
          volume: qo(Wr),
          fade: null,
          pos: or && [or[0], or[1], or[2]],
          ear: mr && [mr[0], mr[1], mr[2]],
          maxHearDist: xr,
          refDistance: Vr,
          loop: Zr,
          rate: 1,
          panner: null,
          moved: null,
          muffle: null,
          at: dr,
          stopped: !1,
          sound: null
        };
        this.local.push(Rr);
        const gr = {
          stop: () => {
            var rr;
            return Rr.stopped = !0, null === (rr = Rr.sound) || void 0 === rr || rr.stop(), gr
          },
          fade: (rr, Wr, or) => {
            if (Rr.sound) return Rr.sound.fade(rr, Wr, or), gr;
            const mr = qo(this.master),
              xr = qo(mr > 0 ? Wr / mr : Wr > 0 ? Rr.volume : 0),
              Vr = this.now(),
              Zr = Ho(Rr, Vr);
            return Rr.volume = xr, Rr.fade = or > 0 && Zr !== xr ? {
              from: Zr,
              at: Vr,
              ms: or
            } : null, gr
          },
          rate: rr => (Rr.sound ? Rr.sound.rate(rr) : Rr.rate = rr, gr),
          getVolume: () => Rr.sound ? Rr.sound.getVolume() : Rr.volume * qo(this.master),
          getRelativeVolume: () => Rr.sound ? Rr.sound.getRelativeVolume() : Rr.volume,
          setRelativeVolume: rr => (Rr.sound ? Rr.sound.setRelativeVolume(rr) : (Rr.volume = qo(rr), Rr.fade = null), gr),
          setPannerAttr: rr => (Rr.sound ? Rr.sound.setPannerAttr(rr) : Rr.panner = {
            ...rr
          }, gr),
          setPosition: rr => (Rr.sound ? Rr.sound.setPosition(rr) : Rr.moved = [rr[0], rr[1], rr[2]], gr),
          setMuffle: rr => (Rr.sound ? Rr.sound.setMuffle(rr) : Rr.muffle = rr, gr)
        };
        return gr
      }
      setMaster(rr, Wr) {
        var or;
        this.master = rr, this.soundOn = Wr, null === (or = this.player) || void 0 === or || or.setMaster(rr, Wr)
      }
      stop() {
        var rr;
        this.stopped = !0, null === (rr = this.player) || void 0 === rr || rr.stopAll();
        for (const Wr of this.local) Wr.stopped = !0;
        this.local = []
      }
      resume() {
        this.stopped = !1
      }
    }((0, Eo.c)(), !0);
    let Pd = {
        wasm: "unknown",
        client: String(eW.b)
      },
      jd = null,
      rR = !1,
      WR = () => {};

    function oR() {
      return new Promise((rr => {
        WR = Wr => {
          rR = !0, rr(Wr)
        }
      }))
    }
    let mR = oR(),
      xR = () => {};
    const VR = new Promise((rr => {
      xR = rr
    }));
    let ZR, dR = null,
      RR = null,
      gR = null,
      XR = null;
    const nR = function(rr) {
      let {
        load: Wr,
        coreReady: or,
        prestartWorldgen: mr,
        markLoaded: xr
      } = rr;
      const Vr = new Set,
        Zr = function(rr, or) {
          let mr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !0;
          return Wr(rr).then((() => {
            mr() && xr({
              atMs: performance.now(),
              by: or
            })
          }))
        };
      return {
        ahead: (rr, Wr) => {
          const xr = Zr(rr, "ahead", Wr);
          Vr.add(xr), xr.catch((() => {})).finally((() => {
            Vr.delete(xr)
          })), or().then((or => {
            null !== or && Wr() && mr(rr)
          }))
        },
        forJoin: rr => {
          const Wr = Zr(rr, "join");
          return 0 === Vr.size ? Wr : Wr.catch((() => Zr(rr, "join")))
        }
      }
    }({
      load: rr => (0, Pr.o)(yd, rr),
      coreReady: () => mR,
      prestartWorldgen: SR,
      markLoaded: Br.p
    });

    function SR(rr) {
      var Wr;
      (function(rr) {
        const Wr = (0, xm.Zb)(rr);
        return "greenville" === Wr ? !(0, xm.Ub)(rr) : "classic" !== Wr ? HZ.has(Wr) : !(0, IW.l)(rr) && !uZ.has((0, xm.Ub)(rr))
      })(rr) && (null === (Wr = gR) || void 0 === Wr || Wr.prestart())
    }
    let ER = null,
      BR = null,
      NR = null,
      UR = null,
      zR = null,
      DR = null,
      pR = null,
      KR = null,
      LR = null,
      lR = null,
      QR = null,
      FR = null,
      aR = null,
      CR = null,
      AR = null,
      fR = !1,
      wR = null;
    const OR = new Set,
      kR = new Set;

    function hR(rr) {
      if (!OR.has(rr)) {
        OR.add(rr);
        for (const or of kR) try {
          or(rr)
        } catch (Wr) {
          console.error(`${Ud} a startup listener threw`, Wr)
        }
      }
    }

    function cR(rr) {
      fR = !0, rr.isStopped || hR("texturesIn")
    }
    let bR = 1,
      GR = -1 / 0;
    const tR = 1 << 25;
    let eR = -1 / 0,
      IR = -1 / 0,
      vR = !1,
      MR = null,
      JR = !1,
      qR = !1,
      HR = 0,
      uR = 0,
      TR = null,
      YR = !1;
    const sR = {
      dropped: -1 / 0,
      pause: -1 / 0,
      backlog: -1 / 0
    };
    let yR = 0,
      iR = 0,
      PR = null,
      jR = null,
      rg = null,
      Wg = null;
    const og = new WeakMap;
    let mg = null,
      xg = null,
      Vg = !1,
      Zg = null,
      dg = null,
      Rg = null,
      gg = null,
      Xg = null,
      ng = null,
      Sg = 0;
    const Eg = new Set;
    let Bg = 0,
      Ng = 0,
      Ug = 0,
      zg = null,
      Dg = null,
      pg = null,
      Kg = null,
      Lg = -1 / 0,
      lg = -1 / 0,
      Qg = null;
    const Fg = new Set;
    let ag = !1,
      Cg = null;
    const Ag = new Map,
      fg = new Set;
    let wg = !1,
      Og = null;
    const kg = {
      adapter: null,
      boundAtMs: null,
      indirectHangs: null,
      restoresSkipped: null
    };
    let hg = null,
      cg = !1,
      bg = rr => (rr[0] !== cZ.e.Board && rr[0] !== cZ.e.Leaderboard || (cg = !0), [0, 0]),
      Gg = () => {},
      tg = () => {},
      eg = null,
      Ig = null;
    const vg = new class {
      constructor(rr) {
        this.reached = rr, this.next = 1
      }
      observe(rr) {
        if (!(rr < this.next)) {
          for (; this.next <= rr;) this.next *= 2;
          this.reached(rr)
        }
      }
    }((rr => {
      console.warn(`${Ud} chunk cancels from the server this session: ${rr}`)
    }));
    let Mg = 1,
      Jg = null,
      qg = null,
      Hg = null,
      ug = null,
      Tg = null,
      Yg = null,
      sg = null,
      yg = null,
      ig = null,
      Pg = !1,
      jg = !1,
      rX = 0;
    const WX = new class {
      constructor() {
        this.join = null, this.marked = 0
      }
      take(rr, Wr) {
        let {
          activated: or,
          joining: mr,
          joined: xr
        } = Wr;
        if (null !== or && or !== this.join && (this.join = or, this.marked = 0), null === this.join || (null === mr ? !xr : mr !== this.join)) return 0;
        const Vr = rr & Wx & ~this.marked;
        return this.marked |= Vr, Vr
      }
    };
    let oX = null,
      mX = !1,
      xX = null,
      VX = null;
    const ZX = new jm.c(new Em.d),
      dX = new rx.e(new Em.d, {
        request: rr => requestAnimationFrame(rr),
        cancel: rr => {
          cancelAnimationFrame(rr)
        }
      }, (() => {
        gX && (document.removeEventListener("visibilitychange", kS), window.removeEventListener("pagehide", hS))
      }));
    let RX = !1,
      gX = !1,
      XX = "",
      nX = null;
    const SX = new class {
      constructor(rr) {
        this.game = null, this.firstSeen = void 0, this.firstSeen = !rr
      }
      get watching() {
        return null !== this.game
      }
      joined(rr) {
        this.firstSeen ? rr !== this.game && (this.game = null) : null !== rr && (this.firstSeen = !0, this.game = rr)
      }
      frame(rr, Wr) {
        const or = this.game;
        return null === or ? null : rr === or ? (this.game = null, null) : function(rr) {
          const Wr = yo.Q.PlayerBound | yo.U.PlayerChunk;
          return (rr & Wr) === Wr
        }(Wr) ? (this.game = null, or) : null
      }
    }(ox.h);
    let EX = null,
      BX = !1;
    const NX = new class {
      constructor(rr) {
        this.Un = rr, this.lossPending = !1, this.undrawnSinceMs = null, this.lastFrameMs = 0, this.shown = !1, this.held = !1
      }
      isShown() {
        return this.shown
      }
      deviceLost() {
        this.lossPending = !0
      }
      frame(rr, Wr, or) {
        (0, Ko.e)(rr) && (this.lossPending = !1);
        const mr = or - this.lastFrameMs;
        this.lastFrameMs = or, this.lossPending && Wr && (0, Ko.i)(rr) ? (null === this.undrawnSinceMs || mr > 1e3) && (this.undrawnSinceMs = or) : this.undrawnSinceMs = null, this.show(this.held || null !== this.undrawnSinceMs && or - this.undrawnSinceMs >= 2e3)
      }
      hold(rr) {
        this.held = rr, this.show(rr || this.shown)
      }
      stop() {
        this.held = !1, this.lossPending = !1, this.undrawnSinceMs = null, this.show(!1)
      }
      show(rr) {
        rr !== this.shown && (this.shown = rr, this.Un(rr))
      }
    }((rr => {
      Rr.l.Un(Br.m, rr)
    }));
    let UX = !1;
    const zX = new class {
        constructor(rr) {
          let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : co.i;
          this.Un = rr, this.hidden = Wr, this.countdown = null, this.stuckJoins = 0, this.stuck = null
        }
        join(rr) {
          this.end(), this.countdown = new co.e(15e3, (() => {
            this.countdown = null, this.stuckJoins++, this.show(this.stuckJoins > 2 ? "reload" : "retry")
          }), (() => this.hidden() || !rr()))
        }
        shown() {
          this.stuckJoins = 0, this.end()
        }
        end() {
          var rr;
          null === (rr = this.countdown) || void 0 === rr || rr.stop(), this.countdown = null, this.show(null)
        }
        show(rr) {
          rr !== this.stuck && (this.stuck = rr, this.Un(rr))
        }
      }((rr => {
        Rr.l.Un(Br.f, rr)
      })),
      DX = new class {
        constructor(rr) {
          let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => performance.now();
          this.Cn = rr, this.now = Wr, this.lostAtMs = null, this.asked = !1, this.lastRestore = null, this.watched = new WeakSet
        }
        watch(rr, Wr) {
          this.watched.has(rr) || (this.watched.add(rr), rr.addEventListener("webglcontextlost", (() => {
            Wr() && this.contextLost()
          })), rr.addEventListener("webglcontextrestored", (() => {
            Wr() ? this.contextRestored() : (this.take(), this.lastRestore = null)
          })))
        }
        frame(rr, Wr) {
          (0, Ko.i)(rr) && Wr && null !== this.lostAtMs && this.now() - this.lostAtMs >= 1e3 && (this.asked = !0)
        }
        contextLost() {
          null === this.lostAtMs && (this.lostAtMs = this.now(), this.asked = !1)
        }
        unheldRestore(rr) {
          const Wr = this.lastRestore;
          return null !== Wr && rr - Wr.atMs < 3e4 ? Wr : null
        }
        contextRestored() {
          const rr = this.take();
          if (null === rr) this.lastRestore = null;
          else {
            var Wr, or;
            const mr = this.unheldRestore(rr.lostAtMs);
            this.lastRestore = {
              atMs: this.now(),
              firstLostAtMs: null !== (Wr = null === mr || void 0 === mr ? void 0 : mr.firstLostAtMs) && void 0 !== Wr ? Wr : rr.lostAtMs,
              asked: null !== (or = null === mr || void 0 === mr ? void 0 : mr.asked) && void 0 !== or && or || rr.asked
            };
            const xr = rr.asked ? "restore_context" : "natural";
            this.Cn(`webgl_restored_${xr}_${rr.delay}`, `WebGL2 context restored (${xr}, wasm)`)
          }
        }
        gaveUp() {
          const rr = this.take();
          if (null !== rr) {
            var Wr;
            const or = this.unheldRestore(rr.lostAtMs),
              mr = null === or ? rr.delay : (0, Lo.i)(this.now() - or.firstLostAtMs),
              xr = rr.asked || null !== (Wr = null === or || void 0 === or ? void 0 : or.asked) && void 0 !== Wr && Wr ? "restore_tried" : "restore_untried";
            this.Cn(`webgl_rejoin_${xr}_${mr}`, "WebGL2 context not restored: rejoining (wasm)")
          }
          this.lastRestore = null
        }
        take() {
          const rr = this.lostAtMs;
          return null === rr ? null : (this.lostAtMs = null, {
            lostAtMs: rr,
            delay: (0, Lo.i)(this.now() - rr),
            asked: this.asked
          })
        }
      }(bm.reportRenderRecovery),
      pX = new class {
        constructor(rr) {
          var Wr, or, mr, xr;
          this.deps = rr, this.firstLostAtMs = null, this.lastLostAtMs = 0, this.heldReload = null, this.generation = 0, this.watched = new WeakSet, this.pageHideWatched = !1, this.storage = void 0, this.now = void 0, this.wallNow = void 0, this.setTimer = void 0, this.storage = null !== (Wr = rr.storage) && void 0 !== Wr ? Wr : qr.j, this.now = null !== (or = rr.now) && void 0 !== or ? or : performance.now.bind(performance), this.wallNow = null !== (mr = rr.wallNow) && void 0 !== mr ? mr : Date.now, this.setTimer = null !== (xr = rr.setTimer) && void 0 !== xr ? xr : (rr, Wr) => {
            setTimeout(rr, Wr)
          }
        }
        watch(rr, Wr) {
          this.watched.has(rr) || (this.watched.add(rr), rr.addEventListener("webglcontextlost", (() => {
            Wr() && this.lost()
          })), rr.addEventListener("webglcontextrestored", (() => {
            this.restored()
          })), this.pageHideWatched || (this.pageHideWatched = !0, window.addEventListener("pagehide", (() => {
            this.pageHide()
          })), document.addEventListener("visibilitychange", (() => {
            this.pageHide(!document.hidden)
          }))))
        }
        lost() {
          const rr = this.now();
          null === this.firstLostAtMs && (this.firstLostAtMs = rr, this.writeMarker({
            lostAt: this.wallNow()
          })), this.lastLostAtMs = rr, null === this.heldReload && this.generation++
        }
        restored() {
          if (null === this.firstLostAtMs || null !== this.heldReload) return;
          const rr = this.now(),
            Wr = ++this.generation;
          this.setTimer((() => {
            Wr === this.generation && this.end("restored", rr)
          }), 3e4)
        }
        reload(rr) {
          let Wr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          if (null !== this.heldReload) return;
          if (null === this.firstLostAtMs && (Wr ? this.lastLostAtMs = this.now() : this.lost()), this.deps.probe()) return this.end("cleared_reload"), void rr();
          this.heldReload = rr, this.deps.hold(!0);
          const or = ++this.generation,
            mr = () => this.lastLostAtMs + Uo.b + 5e3,
            xr = () => {
              this.setTimer(Vr, Math.max(0, Math.min(5e3, mr() - this.now())))
            },
            Vr = () => {
              or === this.generation && (this.deps.probe() ? this.release("cleared_reload", rr) : this.now() >= mr() ? this.release("gave_up", rr) : xr())
            };
          xr()
        }
        releaseNow() {
          null !== this.heldReload && this.release("gave_up", this.heldReload)
        }
        forget() {
          null !== this.firstLostAtMs && this.clear()
        }
        pageHide() {
          let rr = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          if (null === this.firstLostAtMs) return;
          const Wr = (0, Fo.d)(this.storage);
          null !== Wr && this.writeMarker(rr ? {
            lostAt: Wr.lostAt
          } : {
            ...Wr,
            leftAt: this.wallNow()
          })
        }
        release(rr, Wr) {
          this.end(rr), Wr()
        }
        end(rr) {
          let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.now();
          const or = this.firstLostAtMs;
          if (this.clear(), null !== or) {
            const {
              code: mr,
              message: xr
            } = (0, Fo.h)(rr, Wr - or);
            this.deps.Cn(mr, xr)
          }
        }
        clear() {
          this.firstLostAtMs = null, this.generation++, null !== this.heldReload && (this.heldReload = null, this.deps.hold(!1)), this.storage.removeItem(Fo.c)
        }
        writeMarker(rr) {
          this.storage.setItem(Fo.c, rr)
        }
      }({
        Cn: bm.reportRenderRecovery,
        probe: () => ao("rust_webgl1" === (0, BZ.L)()),
        hold: rr => {
          NX.hold(rr)
        }
      });
    let KX = !1,
      LX = !0,
      lX = null,
      QX = null,
      FX = 0,
      aX = !1,
      CX = !1,
      AX = null,
      fX = null,
      wX = null,
      OX = !1,
      kX = null,
      hX = 0;

    function cX() {
      if (null === Jg) return null;
      const {
        canvas: rr,
        element: Wr,
        backend: or
      } = Jg, mr = {
        canvas: Wr,
        renderer: vo.e[or]
      };
      return rr === Wr ? mr : {
        ...mr,
        contextEvents: rr,
        noVideo: "the game canvas was transferred to an OffscreenCanvas (iOS mid frames)",
        backing: rr
      }
    }

    function bX() {
      return Hd ??= Promise.all([or.e(190), or.e(104), or.e(119), or.e(253), or.e(272), or.e(125), or.e(174), or.e(251), or.e(107), or.e(56), or.e(173), or.e(275), or.e(82)]).then((() => or(53199))).then((rr => (qd = rr, Object.assign(globalThis, {
        bloxdPreviewPage: rr.pagePreviews()
      }), rr)), (rr => {
        throw Hd = null, rr
      })), Hd
    }

    function GX() {
      return Jd ??= or.e(80).then((() => or(54209))).catch((rr => {
        throw Jd = null, new Pr.e(rr)
      })), Jd
    }
    class tX {
      constructor() {
        this.client = "wasm", this.host = null
      }
      open(rr) {
        return null !== this.host ? rr(this.host) : bX().then((Wr => (this.host ??= new Wr.WasmPreviewHost(Wr.pagePreviews()), rr(this.host))))
      }
      openMob(rr) {
        return this.open((Wr => Wr.openMob(rr)))
      }
      openPet(rr) {
        return this.open((Wr => Wr.openPet(rr)))
      }
      openMobLineup(rr) {
        return this.open((Wr => Wr.openMobLineup(rr)))
      }
      openCharacter(rr, Wr) {
        return this.open((or => or.openCharacter(rr, Wr)))
      }
    }

    function eX() {
      Md || (Md = !0, mZ.d.setHost(new tX), (0, Im.n)(), jV.f.setFollower(oS), Object.assign(globalThis, {
        bloxdPreviews: mZ.d
      }))
    }

    function IX() {
      bX().then((rr => {
        rr.pagePreviews().prefetch()
      }), (() => {}))
    }

    function vX() {
      let rr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      if (vd) return;
      vd = !0, KX = "play" === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "shell"), LX = !KX, console.info(`${Ud} starting`), KX && !(0, Bm.d)(window.location.pathname) || wS(), Id || (Id = !0, (0, Br.hb)(new to(Sn, Kn, cX)), (0, Sr.p)(new eo), (0, Br.db)(new Io((() => performance.now() - GR))), (0, Br.X)()), KX && Rr.l.subscribe("appManagerUpdated|gameState", nn), eX(), (0, bm.setCrashScreen)(yS), (0, MV.i)(), (0, So.m)();
      let Wr = null;
      try {
        Wr = Sd("q5k2x30uc1", (() => {
          var rr, Wr;
          return null !== (rr = null === (Wr = dR) || void 0 === Wr ? void 0 : Wr.ws) && void 0 !== rr ? rr : null
        }), rr, "idtofkhqrp")
      } catch (mr) {
        console.error(`${Ud} probes`, mr)
      }
      const or = function() {
        const rr = (0, KV.o)(),
          Wr = (0, KV.k)();
        let or = !1;
        return mr => {
          rr && !or && (or = !0, (0, bm.reportStaleBuildReload)(rr, Wr, mr))
        }
      }();
      xS(), KX || function() {
        const rr = function(rr) {
          var Wr;
          const or = new URLSearchParams(rr),
            mr = or.get("game");
          return mr ? {
            game: mr,
            lobby: null !== (Wr = or.get("lobby")) && void 0 !== Wr ? Wr : null
          } : null
        }(window.location.search);
        if (rr) return (0, IW.l)(rr.game) && xS().request(), void HX(rr.game, rr.lobby);
        const Wr = new URLSearchParams(window.location.search).get("ws");
        if (!Wr) return;
        mR.then((rr => {
          rr && async function(rr, Wr) {
            try {
              await (0, Pr.k)(rr), Zg = Cn(new WebSocket(Wr)), null !== Zg && rZ.e.setGame(null), JX()
            } catch (mr) {
              console.error(`${Ud} ?ws=${Wr} did not attach`, mr)
            }
          }(rr, Wr)
        }))
      }(), AX = Wr, MX(Wr, or)
    }

    function MX(rr, Wr) {
      (async function(rr) {
        var Wr, mr, xr, Vr, Zr, dr;
        hX > 0 && (fr = hX, wr = performance.now(), lr = null, Qr = null, ar = "previews", Cr = null, Ar = !1, (0, bm.setCrashCoreRecycles)(hX));
        if ("undefined" === typeof WebAssembly) return Jn("noWebAssembly", "unsupported", "This browser has no WebAssembly"), null;
        const gr = (0, BZ.cb)();
        let Xr = await (0, BZ.S)();
        if (Hn(Xr) && function() {
            const rr = Date.now();
            return !(0, PW.m)((0, PW.p)(), un, rr, PW.b) && (0, PW.l)(un, rr, PW.b)
          }()) {
          const rr = Tn(Xr, gr),
            Wr = await async function(rr) {
              let {
                decline: Wr,
                detail: or,
                details: mr
              } = rr;
              console.warn(`${Ud} ${or}: waiting for a WebGL context`);
              const xr = performance.now(),
                Vr = await DZ({
                  sleep: (rr, Wr) => (0, go.e)(rr, Wr).catch((() => {})),
                  repick: async () => {
                    const rr = await (0, BZ.db)();
                    return Hn(rr) ? null : {
                      OE: rr
                    }
                  },
                  showScreen: rr => {
                    const or = (0, kW.h)("blockedAfterLoss" === Wr ? "graphicsLost" : "noContext");
                    return GW({
                      ...or,
                      cancel: KX ? or.cancel : null
                    }, rr)
                  }
                }),
                Zr = String(Math.round(performance.now() - xr));
              if (null === Vr.picked) {
                const rr = Vr.gaveUp ? "waited" : "left";
                return (0, bm.reportLoadRecovery)({
                  step: "noContext",
                  outcome: "gaveUp",
                  tries: Vr.tries,
                  detail: `${or}; ${rr}`,
                  details: {
                    ...mr,
                    waitedMs: Zr
                  }
                }), Vr.gaveUp ? {
                  gaveUp: !0
                } : ((0, pW.c)("/"), null)
              }
              const {
                OE: dr
              } = Vr.picked;
              if (!(0, gm.u)(dr)) {
                var Rr;
                const rr = null !== (Rr = null === dr || void 0 === dr ? void 0 : dr.backend) && void 0 !== Rr ? Rr : "none";
                (0, bm.reportLoadRecovery)({
                  step: "noContext",
                  outcome: "recovered",
                  tries: Vr.tries,
                  detail: or,
                  details: {
                    ...mr,
                    backend: rr,
                    waitedMs: Zr
                  }
                }), null !== dr && (0, BZ._)(dr.backend)
              }
              return Vr.picked
            }(rr);
          if (null === Wr) return null;
          if ("gaveUp" in Wr) return (0, bm.setCrashBackend)("unsupported"), Jn("browser", rr.decline, rr.detail, {
            ...rr.details,
            afterWait: "true"
          }), null;
          Xr = Wr.OE
        }
        const Sr = await async function(rr, Wr) {
          const or = (0, gm.u)(rr) ? Tn(rr, Wr) : null;
          if (null === or || void 0 === or || !or.retries) return rr;
          console.warn(`${Ud} ${or.detail}: picking again in ${qn} ms`), await new Promise((rr => {
            setTimeout(rr, qn)
          }));
          const mr = await (0, BZ.db)();
          if (!(0, gm.u)(mr)) {
            var xr;
            (0, bm.reportNoBackendRetry)("reprobed", or.decline, or.detail, {
              ...or.details,
              backend: null !== (xr = null === mr || void 0 === mr ? void 0 : mr.backend) && void 0 !== xr ? xr : "none"
            }), null !== mr && (0, BZ._)(mr.backend)
          }
          return mr
        }(Xr, gr);
        if ((0, bm.setCrashBackend)((0, gm.u)(Sr) ? "unsupported" : null !== (Wr = null === Sr || void 0 === Sr ? void 0 : Sr.backend) && void 0 !== Wr ? Wr : "none"), (0, gm.u)(Sr)) return function(rr) {
          let {
            decline: Wr,
            detail: or,
            details: mr,
            retries: xr
          } = rr;
          if (xr && (0, iW.m)()) return (0, bm.reportNoBackendRetry)("reload", Wr, or, mr), void yn(`${or}, again after ${qn} ms`);
          Jn("browser", Wr, or, xr ? {
            ...mr,
            afterReload: String(iW.w)
          } : mr)
        }(Tn(Sr, gr)), null;
        if ((0, Qx.q)("render")) try {
          const {
            startRenderDebug: rr
          } = await Promise.all([or.e(104), or.e(64)]).then((() => or(6794)));
          rr(Sr)
        } catch (tW) {
          console.warn("The render debug topic didn't load", tW)
        }
        if ((0, Qx.q)("renderlite")) try {
          const {
            startRenderLite: rr
          } = await Promise.all([or.e(308), or.e(65)]).then((() => or(54217)));
          ug = rr(Sr)
        } catch (tW) {
          console.warn("The renderlite debug topic didn't load", tW)
        }
        if ((0, Qx.q)("stall")) try {
          const {
            startStallDebug: rr
          } = await or.e(74).then((() => or(54222)));
          Tg = rr()
        } catch (tW) {
          console.warn("The stall debug topic didn't load", tW)
        }
        if ((0, Qx.q)("spawn")) try {
          const {
            SpawnDebug: rr
          } = await or.e(73).then((() => or(54230)));
          Yg = new rr({
            position: rr => {
              const Wr = (0, Pr.i)();
              return !(null === Wr || void 0 === Wr || !Wr.isCoreRunning) && Wr.api.readPosition(Wr.api.localId, rr)
            },
            chunkLoaded: (rr, Wr, or) => {
              var mr, xr;
              return null !== (mr = null === (xr = (0, Pr.i)()) || void 0 === xr ? void 0 : xr.chunks.isLoaded(rr, Wr, or)) && void 0 !== mr && mr
            }
          })
        } catch (tW) {
          console.warn("The spawn debug topic didn't load", tW)
        }
        if ((0, Qx.q)("playercount")) try {
          const {
            startPlayerCountDebug: rr
          } = await Promise.all([or.e(309), or.e(62)]).then((() => or(54238)));
          rr()
        } catch (tW) {
          console.warn("The playercount debug topic didn't load", tW)
        }
        if ((0, Qx.q)("renderprobe")) try {
          const {
            startRenderProbe: rr
          } = await or.e(66).then((() => or(54241)));
          rr(Sr)
        } catch (tW) {
          console.warn("The renderprobe debug topic didn't load", tW)
        }
        if ("webgl" === (null === Sr || void 0 === Sr ? void 0 : Sr.backend) && KX && "address" !== iW.o.reason) {
          const rr = (0, zV.b)(Sr);
          null !== rr && (0, jW.h)(rr)
        }
        const Er = null !== (mr = null === Sr || void 0 === Sr ? void 0 : Sr.backend) && void 0 !== mr ? mr : null;
        kg.adapter = null !== (xr = null === Sr || void 0 === Sr ? void 0 : Sr.adapter) && void 0 !== xr ? xr : null, kg.boundAtMs = null, kg.indirectHangs = null, kg.restoresSkipped = null;
        const Nr = !(0, gm.xb)();
        null === Sr || (0, gm.G)(Sr.reason) || console.info(`${Ud} drawing with ${Sr.backend}: ${Sr.reason}`);
        const Ur = (0, BZ.I)();
        kr("previews"), xR(!0), (0, Pr.s)((rr => {
          try {
            null !== Er && (eg = rr.startSkyFeed, rS(), function(rr) {
              var Wr, or;
              bg = rr.rasterText, Rg = rr.setTextLocalPlayer, rr.setTextLocalPlayer(null !== (Wr = null === (or = dg) || void 0 === or ? void 0 : or.info.playerDbId) && void 0 !== Wr ? Wr : null), Gg = rr.drainTextRerasters, tg = rr.loadTextIcons, rr.warmText((() => Pg)), rr.textChanged(cg), Pg && setTimeout(tg, 0)
            }(rr), Ig = rr.startShellAnalytics, XS())
          } finally {
            CX || (sg = rr.followMenuPrefs({
              setSoundPrefs: Qn,
              setEnvPrefs: Fn,
              setUiPrefs: Ln,
              setLookPrefs: an
            }), yg = rr.watchTouchWalkKeys(Pr.i))
          }
        })), (0, Pr.m)(yd).catch((rr => {
          console.warn(`${Ud} the game code did not load: a join asks again`, rr)
        }));
        const zr = (0, BZ.q)(Sr);
        let Dr, pr;
        zr.catch((() => {}));
        const Kr = (0, sm.b)();
        "loading" === (0, MW.B)() && (cr(), kr("load"));
        try {
          const rr = null === Er ? null : await (await bX()).pagePreviews().beginSession();
          Dr = function(rr) {
              const Wr = null !== rr && void 0 !== rr ? rr : document.createElement("canvas");
              Wr.id = "wasm-game-canvas", (0, aZ.p)();
              const or = (0, Go.i)(),
                mr = (0, Go.m)(or);
              Wr.style.cssText = "position:absolute;top:0;left:0;display:block;touch-action:none;outline:none;background:#000", (0, FZ.g)(Wr, mr), (0, Go.e)(Wr, or), Wr.width = mr.bufferWidth, Wr.height = mr.bufferHeight;
              const xr = document.createElement("div");
              return xr.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;overflow:hidden", xr.append(Wr), En(xr, LX), lX = xr, document.body.append(xr), Wr
            }(rr), pr = cx(Dr, Kr, "webgl" === Er, null === rr && null === (0, BZ.N)()), QX = {
              surface: pr,
              backend: Er
            }, DX.watch(pr, qS), pX.watch(pr, qS),
            function(rr) {
              if (rE.has(rr)) return;
              rE.add(rr), rr.addEventListener("webglcontextlost", (() => {
                var Wr, or;
                if ((null === (Wr = QX) || void 0 === Wr ? void 0 : Wr.surface) !== rr) return;
                const mr = null !== Wg && eS(),
                  xr = null === (or = window.bloxdRenderDebug) || void 0 === or ? void 0 : or.vaos;
                setTimeout((() => {
                  var rr, Wr, or, Vr, Zr;
                  null === (rr = ug) || void 0 === rr || rr.glContextLost(mr, xr, null !== (Wr = null !== (or = !1 === (null === (Vr = ud) || void 0 === Vr ? void 0 : Vr.isStopped) ? ud.addDistanceInUse() : null) && void 0 !== or ? or : null === (Zr = jS()) || void 0 === Zr ? void 0 : Zr.horizontal) && void 0 !== Wr ? Wr : null)
                }), 0)
              }))
            }(pr)
        } catch (eW) {
          return tr("fetch"), await NE({
            site: Ld,
            error: eW
          }, (() => {
            (0, bm.showUnsupported)((0, kW.n)("fetch"), qZ.f.fetch, `the previews did not load: ${String(eW)}`)
          })), null
        }
        let Lr;
        cr(), kr("loading" === (0, MW.B)() ? "load" : "build");
        try {
          Lr = await zr
        } catch (eW) {
          return tr("fetch"), await NE({
            site: Ld,
            error: eW
          }, (() => {
            (0, bm.showUnsupported)((0, kW.n)("fetch"), qZ.f.fetch, `the ${null!==Er&&void 0!==Er?Er:"client"} build did not load: ${String(eW)}`)
          })), null
        }
        const Fr = (0, BZ.i)(),
          Or = !Fr && !0 !== qr.j.getItem(zd),
          br = !Fr && "loading" === (0, MW.B)();
        kr("load"), await (0, NZ.e)(Lr, {
          reloadFailedDownload: Or
        }), br && !(0, MW.U)() && await (0, NZ.e)(Lr, {
          reloadFailedDownload: Or
        });
        let Gr = !1,
          er = !1;
        const Ir = (0, MW.r)();
        if (!(0, MW.U)() && ("compile" === Ir || "instantiate" === Ir) && (0, MW.R)()) {
          const rr = (0, MW.k)();
          console.warn(`${Ud} the wasm client did not ${Ir} here (${rr}): loading it again`);
          const Wr = await async function(rr) {
            let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : UZ,
              or = !1,
              mr = 0;
            for (const xr of Wr) {
              if (!rr.retryable()) break;
              if (rr.outOfMemory() && (or = !0, "spent" === rr.stepDownMemory())) return {
                recovered: !1,
                tries: mr,
                outOfMemory: or,
                spent: !0
              };
              if (await rr.sleep(xr), mr++, await rr.retry()) return {
                recovered: !0,
                tries: mr,
                outOfMemory: or,
                spent: !1
              }
            }
            return or ||= rr.outOfMemory(), {
              recovered: !1,
              tries: mr,
              outOfMemory: or,
              spent: !1
            }
          }({
            sleep: rr => (0, go.e)(rr),
            outOfMemory: () => (0, Po.c)((0, MW.p)()),
            retryable: MW.R,
            stepDownMemory: () => "instantiate" !== (0, MW.r)() || !Pn() || (0, Om.s)() ? "none" : "halve" === (0, Om.o)() ? "halved" : "spent",
            retry: NZ.f
          });
          Gr = Wr.outOfMemory, er = Wr.spent;
          const {
            tries: or,
            recovered: mr
          } = Wr, xr = mr ? rr : (0, MW.k)();
          (0, bm.reportLoadRecovery)({
            step: "load",
            stage: Ir,
            oom: Gr,
            outcome: mr ? "recovered" : "gaveUp",
            tries: or,
            detail: xr
          })
        }
        lr ??= performance.now();
        const vr = Pd;
        if (!(0, MW.U)()) {
          (0, MW.T)() && "compile" !== Ir && "instantiate" !== Ir && qr.j.setItem(zd, !0);
          const rr = (0, MW.r)();
          if (tr("instantiate" === rr || null === rr ? `instantiate_${hr((0,MW.p)())}` : rr), "call" === rr) sS({
            site: Sm.u,
            error: (0, MW.p)(),
            header: null
          }, vr);
          else {
            const Wr = null !== rr && void 0 !== rr ? rr : "instantiate",
              or = () => {
                (0, bm.showUnsupported)((0, kW.n)(Wr), qZ.f[Wr], (0, MW.k)())
              },
              mr = "compile" === Ir || "instantiate" === Ir ? Ir : rr;
            if ("compile" === mr || "instantiate" === mr) {
              const rr = Gr || (0, Po.c)((0, MW.p)());
              if (KX && (rr && Pn() ? !er && "spent" !== (0, Om.o)(Date.now(), !0) : (0, iW.m)())) {
                const Wr = (0, MW.k)();
                return (0, bm.reportLoadReload)((0, kW.n)(mr), qZ.f[mr], Wr), yn(`the wasm client ${rr?"ran out of memory to":"did not"} ${mr} here (${Wr})`), null
              }(0, bm.showUnsupported)(rr ? "memory" : (0, kW.n)(mr), qZ.f[mr], (0, MW.k)())
            } else if ("fetch" === Wr) {
              const rr = [Lr.url().href, sW.d.url().href];
              await NE({
                site: Ld,
                error: (0, MW.k)(),
                urls: rr
              }, (() => {
                or()
              }))
            } else or()
          }
          return null
        }
        0 === hX && (0, qW.S)(Lr.url()) && (0, bm.reportUnstreamedCoreLoad)();
        const Jr = (0, MW.F)();
        let Hr, ur = vr;
        kr("core");
        try {
          ur = {
            ...vr,
            wasm: Jr.tS()
          };
          const {
            WE: rr
          } = Lr.bindings, Wr = rr.Sy();
          if (Wr !== so.D) return tr("core_other"), sS({
            site: Sm.e,
            error: `core ABI ${Wr}, page ABI ${so.D}`,
            header: null
          }, ur), null;
          const [or, mr] = (0, so.Ie)();
          Hr = new rr(or, mr), fX = Hr
        } catch (eW) {
          return tr(`core_${hr(eW)}`), sS({
            site: Sm.e,
            error: eW,
            header: null
          }, ur), null
        }
        tr("ok"), Pd = ur, jd = Lr.bindings;
        const Tr = new Sm.i(Hr, MW.v, {
          onCrash: rr => {
            var Wr;
            null === (Wr = ug) || void 0 === Wr || Wr.crashed(rr),
              function(rr, Wr, or, mr) {
                if ("webgpu" !== Wr || (0, BZ.d)()) return !1;
                const xr = function(rr) {
                  if (rr.site === Sm.f && (0, gm.A)(rr.error)) return "frames_refused";
                  return rr.site === Dd && (0, gm.C)(rr.error) ? "start_failed" : null
                }(rr);
                if (null === xr) return !1;
                if (null !== (0, gm.ob)(xr, mr, (0, nm.e)(rr.error))) return (0, bm.countRenderLost)(xr, rr.error, kg), !1;
                return Uo.I.reloaded(null, !1), (0, bm.reportRenderReload)("webgpu", "start_failed" === xr ? 0 : 1, or, {
                  cause: xr,
                  error: rr.error,
                  context: kg,
                  session: WE(null)
                }), zS(), !0
              }(rr, Er, ur, Nr) || sS(rr, ur)
          },
          onNetEvent: BS,
          onReconnectGrace: In,
          onJoinPreloadEnded: en,
          onCoreErrors: (rr, Wr) => {
            var or, mr;
            rr.some((rr => {
              let {
                code: Wr
              } = rr;
              return Wr === so.N.RenderDeviceLost
            })) && ((0, BZ.D)(), (0, zo.c)(), NX.deviceLost(), "webgpu" === Er && ((0, nm.f)(hg), Uo.I.lost())), null === (or = ug) || void 0 === or || or.coreErrors(rr);
            const xr = () => {
              (0, bm.reportCoreErrors)(rr, Wr, ur, ((rr, Wr) => {
                var or;
                return rr === so.N.EnvUnknownSky ? (0, bm.unknownSkyWords)(ro.c.get("skyBox")) : rr === so.N.RenderDeviceLost ? (0, bm.deviceLossWords)(Wr, kg.boundAtMs) : null === (or = hg) || void 0 === or ? void 0 : or.Ey(rr, Wr)
              }))
            };
            rr.some((rr => {
              let {
                code: Wr
              } = rr;
              return Wr === so.N.EnvUnknownSky
            })) ? queueMicrotask(xr) : xr(), null === (mr = wR) || void 0 === mr || mr.coreErrors(rr)
          },
          onRenderReload: (rr, Wr, or) => {
            ! function(rr, Wr, or, mr, xr, Vr) {
              var Zr;
              if ((0, BZ.d)()) return;
              const dr = Wr === so.ld.WEBGPU,
                Rr = mr === so.ld.PIPELINE_FAILED ? "pipeline_failed" : "lost",
                gr = mr === so.ld.RESTORE_LOST,
                Xr = dr && (0, Uo.q)(kg.adapter, or, "lost" === Rr, gr),
                Sr = (0, nm.k)(hg);
              null === (Zr = ug) || void 0 === Zr || Zr.reload(dr, or, Rr, null === Sr || void 0 === Sr ? void 0 : Sr.message);
              const Er = dr ? (0, gm.ob)(Rr, xr, Sr) : null;
              if (null !== Er) {
                (0, bm.countRenderLost)(Rr, Sr, kg);
                const Wr = void 0 === Sr ? "" : ` (${Sr.message})`;
                return void rr.crash(bm.RENDER_RELOAD_SITE, new Error(`${(0,bm.renderReloadMessage)("webgpu",Rr,or)} and ${Er}${Wr}`))
              }
              const Br = dr ? "webgpu" : "webgl1" === Vr ? "webgl1" : "webgl";
              "lost" === Rr && (0, BZ.D)();
              if (!dr) {
                if (DX.gaveUp(), !(0, iW.m)()) {
                  (0, bm.countRenderLost)(Rr, Sr, kg);
                  const Wr = void 0 === Sr ? "" : ` (${Sr.message})`;
                  return void rr.crash(bm.RENDER_RELOAD_SITE, new bm.GraphicsLostError(`${(0,bm.renderReloadMessage)(Br,Rr,or)} and ${iW.h}${Wr}`))
                }
                console.warn(`${Ud} the GL render device's recovery gave up: the tab reloads once more onto the wasm client`)
              }(0, bm.reportRenderReload)(Br, or, Pd, {
                from: "game",
                cause: Rr,
                restoreLost: gr,
                adapterRemembered: Xr,
                error: Sr,
                context: kg,
                session: WE(rr.sunShadowsHeld())
              }), (0, BZ.u)();
              const Nr = (0, nr.f)();
              let Ur = !1;
              const zr = () => {
                Ur || (Ur = !0, dr && "lost" !== Rr ? zS() : pX.reload(zS, dr))
              };
              let Dr = null;
              const pr = (0, nr.s)((() => {
                null !== Dr && clearTimeout(Dr), Nr ? setTimeout(zr, US) : zr()
              }));
              !Ur && Nr && (Dr = setTimeout((() => {
                pr(), zr()
              }), NS))
            }(Tr, rr, Wr, or, Nr, Er)
          },
          onEnvEvent: rr => {
            var Wr;
            rr.kind === so.cb.SkyImages ? null === (Wr = FR) || void 0 === Wr || Wr.onEvent(rr.payload) : rr.kind === so.cb.EnvLighting && (aR = 1 === rr.payload[0])
          },
          onImages: rr => {
            var Wr;
            null === (Wr = CR) || void 0 === Wr || Wr.onEvent(rr)
          },
          onModelRequest: rr => {
            var Wr;
            null === (Wr = LR) || void 0 === Wr || Wr.request(rr)
          },
          onModelTaken: (rr, Wr) => {
            var or;
            null === (or = LR) || void 0 === or || or.taken(rr, Wr)
          },
          onTerrainTexturesWanted: () => {
            queueMicrotask((() => {
              ! function(rr, Wr) {
                const or = sd;
                if (null === or || rr.isStopped) return;
                or.restore((rr => {
                  (0, bm.reportTerrainTextureFailure)(rr, Wr)
                })).then((Wr => {
                  !1 !== Wr || rr.isStopped ? !0 === Wr && console.info(`${Ud} terrain textures handed over again after the renderer lost them`) : console.warn(`${Ud} the terrain textures couldn't be handed over again: the terrain draws blank`)
                }))
              }(Tr, ur)
            }))
          },
          onKeepAlive: rr => {
            const Wr = null === Wg ? void 0 : og.get(Wg);
            void 0 !== Wr && aV(Wr, rr)
          },
          onSends: () => {
            ! function(rr) {
              const Wr = performance.now();
              if (rr.forEachNetOut(MS), tS(rr), (0, Sm.Q)(rr, {
                  worldgen: gR,
                  mesh: ER
                }), null !== qg) try {
                qg.sendsWent(rr, Wr, performance.now())
              } catch (eW) {
                ES(eW)
              }
            }(Tr)
          }
        }, "webgpu" === Er);
        if (ud = Tr, null === (Vr = bo.wasmNetReady) || void 0 === Vr || Vr.call(bo, (() => Tr.isStopped ? 0 : Tr.netKeptFrames)), null !== rr) {
          Tr.setAntiCheatProbes(Rd(MW.v, rr.checks)), rr.watchHeld(Xd.CoreFrame, (() => Tr.frame)), rr.watchHeld(Xd.GlueFrame, (() => Hr.frame));
          const Wr = function(rr, Wr) {
            const or = new gd(Wr);
            let mr = !1;
            or.yn(rr.yn());
            const xr = (0, QV.Z)((() => {
              or.yn(rr.yn())
            }), nd);
            let Vr = 6 * (0, QV.R)() | 0;
            const Zr = () => {
              ++Vr < 6 || (Vr = 0, rr.checks.stackCheck() && (mr = !0))
            };
            (0, Wd.i)(Zr);
            const dr = () => {
              const Wr = rr.checkPadCall();
              0 !== Wr && or.setFlags(Wr)
            };
            return (0, rd.i)(dr), {
              onSend: Zr,
              beforeFrame: () => {
                mr && or.originStackHit() && (mr = !1)
              },
              onEvent: Wr => {
                const mr = rr.checkEvent(Wr);
                or.value(so.h.ProbeUsedProp, rr.usedProp()), 0 !== mr && or.setFlags(mr)
              },
              stop: () => {
                (0, QV.ab)(xr), (0, Wd.f)(Zr), (0, rd.f)(dr)
              }
            }
          }(rr, ((rr, Wr, or) => {
            let mr = !1;
            return dE(Tr, (() => {
              mr = Tr.rings.input.writeRecord(so.Ib.AntiCheat, rr, Wr, or, 0)
            })), mr
          }));
          Tr.isStopped ? Wr.stop() : pR = Wr
        }
        td = (rr, Wr, or) => Tr.rings.cmd.writeCmd(rr, Wr, or), ed = rr => Tr.rings.cmd.growForCmd(rr), YR = !1, rS(), (0, Pr.t)(Tr, {
          core: Hr,
          memory: MW.v,
          staleOr: (rr, Wr, or, mr) => NE({
            site: rr,
            error: Wr
          }, or, mr),
          reportReplayFault: (rr, Wr) => {
            (0, bm.reportReplayFault)(rr, Wr, Pd)
          },
          reportCameraFault: rr => {
            (0, bm.reportCameraDirectorFault)(rr, Pd)
          },
          audio: yd,
          options: ro.c,
          onNetEvent: BS,
          sessionInfo: rr => {
            var Wr;
            return (null === (Wr = dg) || void 0 === Wr ? void 0 : Wr.conn) === rr ? dg.info : null
          },
          onEventOverflow: gn,
          replayShaderPack: rr => {
            var Wr;
            null === (Wr = wR) || void 0 === Wr || Wr.replay(rr)
          },
          hasPackModel: rr => {
            var Wr, or;
            return null !== (null !== (Wr = null === (or = WS()) || void 0 === or ? void 0 : or.modelUrl(rr)) && void 0 !== Wr ? Wr : null)
          },
          connectionSuspended: () => {
            var rr, Wr;
            return null !== (rr = null === (Wr = Xg) || void 0 === Wr ? void 0 : Wr.resume.isResuming()) && void 0 !== rr && rr
          },
          beforeWrite: () => (!JR && Tr.rings.net.cursor > 0 && KS(Tr, !1, "all"), !Tr.isStopped),
          beforeOp: () => (!JR && Tr.netWrittenSinceFrame > 0 && KS(Tr, !1, "budget"), !Tr.isStopped)
        }), (0, ir.K)({
          lockPointer: () => {
            if (!Mx(Dr)) return !1;
            try {
              Promise.resolve(Dr.requestPointerLock()).catch((() => {}))
            } catch {
              return !1
            }
            return !0
          },
          unlockPointer: () => {
            (0, OW.c)()
          },
          leaveGame: () => {
            Rn()
          },
          canvas: () => Dr
        }), KR = (0, ir.E)((() => {
          var rr;
          const Wr = (0, Pr.i)();
          null === (rr = (0, Pr.q)()) || void 0 === rr || rr.followCursorAim(!0 === (null === Wr || void 0 === Wr ? void 0 : Wr.isSessionLive) ? Wr : null)
        })), PR && Tr.setUiPrefs(PR);
        jR && Tr.setEnvPrefs(jR);
        rg && Tr.setLookPrefs(rg);
        const Yr = LZ ? lZ(LZ.preventMovement) : null;
        Yr && pn(Yr);
        const sr = (0, Om.j)(),
          yr = (0, Om.h)(Tr, sr);
        zR = sr.basis, (0, ym.d)((0, Mm.b)(null === yr ? null : (0, wm.q)(yr), (0, Mm.f)())), UR = yr;
        const jr = uW();
        let rW = 1 / 0,
          WW = !0,
          oW = sr.shedFootprintBytes;
        const mW = new vV.d(jr, (() => Hr.kE()), (rr => {
          Tr.crash(Sm.n, rr)
        }));
        BR = mW, NR = mW, (0, qm.n)(xE), null !== yr && mW.setCeiling(Math.min((0, vV.j)(yr), rW, (0, Om.m)()));
        if (WW) {
          mW.setShed((rr => {
            const Wr = Tr.shedMemory("joinReserve" !== rr && "gcPressure" !== rr);
            return null !== Wr && (null === UR || Wr < UR) && (UR = Wr, (0, ym.d)((0, Mm.b)((0, wm.q)(Wr), (0, Mm.f)()))), Wr
          }), ((rr, Wr, or) => {
            1 === Wr ? (0, bm.reportMemoryShed)(rr, or, Pd) : console.warn(`${Ud} wasm memory: shed again (${rr}): shed ${Wr}`, or.wasmMemoryShed)
          }), (() => Tr.addDistanceInUse()));
          const rr = (0, gm.Z)(Jr);
          mW.setFootprint(new bZ.c(oW, {
            storedChunks: () => Hr.Uy(),
            gpuBytes: () => {
              var Wr;
              return null !== (Wr = null === rr || void 0 === rr ? void 0 : rr.Qy()) && void 0 !== Wr ? Wr : 0
            },
            jsHeapBytes: bZ.k,
            jsHeapFloorBytes: (0, bZ.i)((0, Tm.b)())
          })), (0, Ym.g)("wasm", mW, TS)
        }
        window.addEventListener("pagehide", ZE), document.addEventListener("visibilitychange", aS), window.addEventListener("pagehide", CS), window.addEventListener("pagehide", DS), window.addEventListener("pagehide", pS), !1;
        const [xW, VW] = (0, em.f)();
        ig = (0, Mm.i)((rr => {
          const Wr = (0, Mm.m)(rr, (0, Mm.f)());
          return Tr.setChunkAddDistance(Wr.horizontal, Wr.vertical)
        }), {
          horizontal: xW,
          vertical: VW
        }), Tr.setAmbientOcclusion(!0 !== qr.g.getItem("disableAmbientOcclusion")), Tr.setPoseLod(!0 !== qr.g.getItem(Mr.K)), Tr.setReleaseHiddenDayNight(function(rr, Wr) {
          return "ios" === rr || "rust_webgl1" === Wr
        }((0, Hm.pageOperatingSystem)(), (0, BZ.L)())), Tr.setDebugLog(so.U.Look, !0), Tr.setDebugLog(so.U.CameraSet, !0), (0, tZ.startLookDebug)("wasm", {
          look: () => Tr.takeDebugLog(so.U.Look),
          cameraSets: () => Tr.takeDebugLog(so.U.CameraSet)
        }), (0, Qx.q)("remesh") && (Tr.setDebugLog(so.U.Remesh, !0), ZW = () => Tr.takeDebugLog(so.U.Remesh), JZ = new MZ((0, eZ.j)(), ZW));
        var ZW;
        const dW = function(rr, Wr, or, mr) {
          const xr = new dV,
            Vr = rr => qr.g.getItem(rr);
          xr.sync(Vr, Wr), (0, po.P)();
          const Zr = (0, Rr.m)("customBindingsChanged", (() => {
            xr.sync(Vr, Wr)
          }));
          (0, xx.k)(Wr);
          const dr = new Set,
            gr = (0, ir.E)((() => {
              var rr;
              dr.size > 0 && nV() && !0 === (null === (rr = (0, Pr.i)()) || void 0 === rr ? void 0 : rr.localPlayerAlive()) && Rr.l.Un("usedKeyboard")
            })),
            Xr = Px.b.heldSizer((() => (0, Go.s)(rr))),
            nr = yx(rr, Wr, {
              prevents: rr => xr.prevents(rr) && !(0, Vx.E)(),
              keyPressed: rr => {
                xr.moves(rr) && (dr.add(rr), nV() ? Rr.l.Un("usedKeyboard") : ox.h && (0, KW.l)(KW.d.get("gameState")) && !(0, Vx.r)() && Rr.l.Un(Br.M))
              },
              keyReleased: rr => {
                dr.delete(rr)
              },
              keysReleased: () => {
                dr.clear()
              },
              resized: () => {
                gV.l.measure(rr.getBoundingClientRect()), (0, jx.m)()
              },
              sizeCanvas: Xr,
              watchRenderScale: Wr => {
                const or = (0, Go.u)(rr, Wr),
                  mr = Px.b.onRelease(Wr),
                  xr = ix.c.onRelease(Wr);
                return () => {
                  or(), mr(), xr()
                }
              },
              coverHeld: () => ix.c.isHeld(),
              touchStarting: () => {
                gV.l.measure(rr.getBoundingClientRect())
              },
              viewShown: or,
              touchUiShown: () => KW.d.get("isTouchScreen"),
              ctrlCombosAreGames: nV,
              inspect: (rr, Wr, or) => {
                xr.checks(Wr, or) && mr(rr)
              },
              canLock: () => Mx(rr)
            }),
            Sr = (0, Lm.d)(Wr);
          return () => {
            Zr(), gr(), (0, xx.k)(null), Sr(), nr()
          }
        }(Dr, ((rr, Wr, or, mr, xr) => {
          dE(Tr, (() => {
            Tr.rings.input.writeRecord(rr, Wr, or, mr, xr)
          })), !qR && (0, UV.g)(rr, xr) && (0, UV.d)((() => {
            ud !== Tr || CX || Tr.isStopped || !IS() || KS(Tr, !1, "budget", !1)
          }))
        }), (() => LX), (rr => {
          var Wr;
          null === (Wr = pR) || void 0 === Wr || Wr.onEvent(rr)
        }));
        if (Tr.isStopped) return dW(), null;
        RR = dW;
        const RW = () => !Tr.isStopped && !aX;
        if (Tr.isStopped) return null;
        wX = (0, MW.Z)((() => {
          "call" === (0, MW.r)() && Tr.crash(Sm.u, (0, MW.p)())
        }));
        const gW = (0, Sm.U)(Tr.rings.worker, (() => {
          KS(Tr, !1, document.hidden ? "all" : "budget")
        }));
        gR = function(rr, Wr, or) {
          return RE().then((rr => {
            let {
              prefetchWorldgenWorker: Wr
            } = rr;
            Wr()
          }), (() => {})), new yZ({
            module: (0, MW.y)(),
            decodeSettings: rr => {
              const Wr = (0, Pr.q)();
              if (null === Wr) throw new Error("no game code to decode the world-gen seed with");
              return Wr.decodeMapSettings(rr)
            },
            loadWorker: gE,
            onMapWithoutWorldgen: () => {
              XE((rr => {
                let {
                  stopWorldgenWorkerPrefetch: Wr
                } = rr;
                Wr()
              }))
            },
            onLoadFailed: rr => {
              (0, bm.reportWorldgenLoadFailure)(rr, Pd)
            },
            onWorkerLost: (rr, Wr) => {
              !async function(rr, Wr, or) {
                const mr = rr === TZ || rr.startsWith(YZ);
                if (!mr || Wr) return void or.Cn(mr);
                const xr = () => {
                  or.Cn(!0)
                };
                let Vr;
                try {
                  Vr = await or.scriptUrl()
                } catch {
                  return void xr()
                }
                await or.staleOr({
                  site: Sm.G,
                  error: new Error(`a world-gen worker's load failed (${rr}): ${Vr}`),
                  urls: [Vr]
                }, xr)
              }(rr, Wr, {
                scriptUrl: async () => {
                  const {
                    worldgenWorkerScriptUrl: rr
                  } = await RE();
                  return rr()
                },
                staleOr: (rr, Wr) => NE(rr, Wr, {
                  stillWanted: or
                }),
                Cn: Wr => {
                  (0, bm.reportWorldgenWorkerLost)(rr, Wr, Pd, {
                    build: (0, KV.k)(),
                    ageMs: (0, Jm.E)()
                  })
                }
              })
            },
            onStartTimeout: rr => {
              (0, bm.reportWorkerStartTimeout)(Sm.G, rr, Pd)
            },
            onGaveUp: rr => {
              (0, bm.reportWorldgenGaveUp)(rr, Pd)
            },
            onMemoryStats: rr => {
              var Wr;
              null === (Wr = BR) || void 0 === Wr || Wr.noteWorldgen(rr)
            },
            onMemoryGone: () => {
              var rr;
              null === (rr = BR) || void 0 === rr || rr.worldgenGone()
            },
            write: (or, mr, xr, Vr, Zr) => {
              dE(rr, (() => {
                rr.rings.worker.writeWorkerRecord(or, mr, xr, 0, Vr, Zr) || rr.crash(Sm.G, `a world-gen record of kind ${mr} did not fit the worker-in ring`)
              })), Wr()
            }
          })
        }(Tr, gW, RW), ER = function(rr, Wr) {
          return new tV({
            module: (0, MW.y)(),
            loadWorkers: async () => {
              const [{
                createMeshWorker: rr
              }, Wr] = await Promise.all([or.e(55).then((() => or(54281))), Promise.resolve().then((() => or(103))).then((rr => {
                let {
                  isMobile: Wr
                } = rr;
                return Wr()
              }), (() => !1))]);
              return {
                create: rr,
                count: (0, no.c)(Wr),
                maxKeptLightStates: Wr || (0, Xo.j)() ? 1 : void 0
              }
            },
            write: (or, mr, xr, Vr, Zr, dr) => {
              (0, jx.i)(), dE(rr, (() => {
                rr.rings.worker.writeWorkerRecord(or, mr, xr, Vr, Zr, dr) || rr.crash(Sm.p, `a meshing record of kind ${mr} did not fit the worker-in ring`)
              })), Wr()
            },
            onWorkerLost: rr => {
              (0, bm.reportWorkerLost)(Sm.p, rr, Pd)
            },
            onLightFault: (rr, Wr) => {
              (0, bm.reportLightFault)(rr, Wr, Pd)
            },
            onStartTimeout: rr => {
              (0, bm.reportWorkerStartTimeout)(Sm.p, rr, Pd)
            },
            onMemoryStats: (rr, Wr) => {
              var or;
              null === (or = BR) || void 0 === or || or.noteMeshWorker(rr, Wr)
            },
            onMemoryGone: rr => {
              var Wr;
              null === (Wr = BR) || void 0 === Wr || Wr.meshWorkerGone(rr)
            },
            fail: (Wr, or) => {
              const mr = () => {
                rr.crash(Sm.p, void 0 === or ? Wr : new Error(Wr, {
                  cause: or
                }))
              };
              void 0 !== or ? NE({
                site: Sm.p,
                error: or
              }, mr) : mr()
            }
          })
        }(Tr, gW), nn();
        const XW = (0, WZ.r)(Zo.clientSideServerUrls.staticUrl, {
            onTableFailed: rr => {
              NE({
                site: bm.MODEL_FEED_SITE,
                error: rr
              }, (() => {}), {
                stillWanted: RW
              })
            },
            packUrl: rr => {
              var Wr, or;
              return null !== (Wr = null === (or = WS()) || void 0 === or ? void 0 : or.modelUrl(rr)) && void 0 !== Wr ? Wr : null
            }
          }),
          nW = function(rr, Wr, or) {
            const mr = or => {
              var mr, xr;
              return null !== (mr = null === (xr = Wr()) || void 0 === xr ? void 0 : xr.drawnUrl(or)) && void 0 !== mr ? mr : rr.url(or)
            };
            return (0, jV.k)((0, JV.m)(mr), or)
          }(XW, (() => LR), WS),
          SW = new JV.d(nW, (rr => {
            console.warn(`${Ud} image ${rr.key.kind}:${rr.key.index}:${rr.key.word} failed`, rr.error)
          }));
        CR = SW, AR = new yV(Tr, nW, ((rr, Wr) => {
          void 0 === Wr ? console.warn(`${Ud} ${rr}`) : mS(rr, Wr)
        }));
        const EW = new PV.l(XW, function(rr, Wr) {
          let mr = !1,
            xr = null,
            Vr = null;
          const Zr = {
              onUnavailable: (or, mr) => {
                Vr ??= NE({
                  site: bm.MODEL_POOL_SITE,
                  error: or,
                  urls: mr
                }, (() => {
                  (0, bm.reportModelPoolFailure)(or, rr)
                }), {
                  stillWanted: Wr
                })
              },
              onWorkerLost: Wr => {
                (0, bm.reportWorkerLost)(bm.MODEL_POOL_SITE, Wr, rr)
              },
              onModuleRetry: (Wr, or) => {
                (0, bm.reportModelsModuleRetry)(Wr, or, rr)
              }
            },
            dr = or.e(57).then((() => or(54290))).then((rr => {
              let {
                pageModelPool: Wr
              } = rr;
              if (mr) return null;
              const or = Wr(Zr);
              return xr = or.unlisten, lR = or.pool, nn(), or.pool
            }), (rr => (mr || Zr.onUnavailable(rr, void 0), null)));
          return QR = () => {
            var rr;
            mr = !0, null === (rr = xr) || void 0 === rr || rr(), lR = null
          }, (rr, Wr) => dr.then((or => {
            var mr;
            return null !== (mr = null === or || void 0 === or ? void 0 : or.build(rr, Wr)) && void 0 !== mr ? mr : (0, oZ.q)(rr, "the model workers did not load")
          })).then((rr => null !== Vr && (0, oZ.k)(rr) ? Vr.then((() => rr)) : rr))
        }(ur, RW), (rr => {
          rr.startup ? (HS(), NE({
            site: bm.MODEL_FEED_SITE,
            error: rr.error,
            urls: "" === rr.url ? void 0 : [rr.url]
          }, (() => {
            (0, bm.reportModelFailure)(rr, ur)
          }))) : (0, bm.reportModelFailure)(rr, ur)
        }), {
          onWritten: (rr, Wr) => {
            SW.glbWritten(rr, Wr)
          },
          onTaken: (rr, Wr) => {
            SW.glbTaken(rr, Wr)
          },
          onPackFileFailed: (rr, Wr) => {
            console.warn(`${Ud} the texture pack's model file ${rr} failed: the shipped one loads`, Wr)
          }
        });
        LR = EW;
        const BW = new TV.d(Tr);
        sd = BW, BW.swap((rr => {
          const Wr = () => {
            (0, bm.reportTerrainTextureFailure)(rr, ur)
          };
          if (Pg) return void Wr();
          const or = () => !Pg,
            mr = null === rr.url ? void 0 : [rr.url];
          NE({
            site: Sm.C,
            error: rr.error,
            urls: mr
          }, Wr, {
            stillWanted: or
          })
        })).then((rr => {
          null !== rr && (rr || Tr.isStopped || console.warn(`${Ud} the core refused the terrain textures: terrain draws untextured`), cR(Tr))
        }));
        const NW = new To(Tr, ((rr, Wr) => {
          console.warn(`${Ud} ${rr}`, ...void 0 === Wr ? [] : [Wr])
        }));
        NW.feed(), null !== Er && function(rr, Wr, mr, xr, Vr, Zr) {
          let dr = null,
            gr = null,
            Xr = !1;
          const nr = {
            textures: null,
            stop: () => {
              var rr, Wr;
              Xr = !0, null === (rr = gr) || void 0 === rr || rr(), null === (Wr = dr) || void 0 === Wr || Wr(), rZ.e.setSettled(null), null !== jd && qX.clear(jd)
            }
          };
          Yd = nr, gr = xS().follow((gr => {
            null !== gr && Promise.all([or.e(265), or.e(60)]).then((() => or(54246))).then((or => {
              let {
                PackTextures: Sr
              } = or;
              if (Xr || rr.isStopped) return;
              const Er = new Sr({
                feed: gr,
                terrain: Wr,
                backend: mr,
                stopped: () => rr.isStopped,
                landed: () => {
                  cR(rr)
                },
                packSwapped: () => {
                  (0, jV.h)(xr), Zr.feed((() => async function(rr) {
                    const Wr = null === rr ? null : await rr.averageColours;
                    return null === Wr ? Yo() : uo(Wr)
                  }(Er.assets))), (0, iV.j)(Er.files()), Vr.refresh().then((rr => {
                    null !== rr && console.info(`${Ud} texture pack models: ${rr.resent} of ${rr.delivered} files written again, ${rr.refetched} refetched`)
                  }))
                },
                settled: (rr, Wr, or) => {
                  var mr;
                  (rZ.e.setSettled({
                    state: rr,
                    files: Wr
                  }), function(rr, Wr, or) {
                    const mr = null === rr.gameSource && (0, Gm.e)(rr.pack);
                    if (null === Wr) return;
                    const xr = (0, cm.j)(Wr.error),
                      Vr = mr ? "settings" : Wr.source;
                    Rr.l.Un(cm.c, {
                      failure: xr,
                      source: Vr,
                      pack: tm(rr)
                    }), (0, bm.reportTexturePackKeptOut)(Vr, xr, Wr.error, or)
                  }(rr, or, Pd), null === or) && function(rr) {
                    const Wr = jd;
                    null !== Wr && qX.apply(Wr, rr).then((Wr => {
                      Wr && rr && console.info(`${Ud} the texture pack's animations are in (${Object.keys(rr).length} files)`)
                    }))
                  }(null === (mr = rr.pack) || void 0 === mr ? void 0 : mr.animations)
                },
                settling: () => {
                  rZ.e.setSettled(null)
                },
                warn: mS,
                maxTextureSize: () => Promise.resolve((0, gm.Cb)(document.createElement("canvas")))
              });
              nr.textures = Er, dr = Er.start()
            }), (rr => {
              console.warn(`${Ud} the texture pack's terrain didn't load: the built atlas stays`, rr)
            }))
          }))
        }(Tr, BW, Er, SW, EW, NW);
        const UW = () => {
            Tr.setTextureLayers("")
          },
          zW = rr => {
            (Vo ??= or.e(75).then((() => or(54297))).then((rr => {
              let {
                TEXTURE_NAMES: Wr
              } = rr;
              return Wr
            }), (rr => {
              throw Vo = null, rr
            })), Vo).then((rr => {
              Tr.setTextureLayers(rr) || Tr.isStopped || (console.warn(`${Ud} the core refused the texture names: textured Boxes draw textureNotFound`), UW())
            }), (Wr => {
              if (Tr.isStopped) return;
              const [or, ...mr] = rr;
              void 0 === or ? NE({
                site: bm.TEXTURE_NAMES_SITE,
                error: Wr
              }, (() => {
                console.warn(`${Ud} the texture names didn't load, so textured Boxes draw textureNotFound`, Wr), UW()
              }), {
                stillWanted: RW
              }) : setTimeout((() => {
                zW(mr)
              }), or)
            }))
          };
        if (zW(cd), null !== Er && !await async function(rr, Wr, or, mr, xr, Vr) {
            var Zr;
            const dr = (0, gm.Z)(or);
            if (null === dr) return rr.crash(Dd, new Error(`this ${mr} build has no openRenderer`)), !1;
            let Rr;
            hg = dr;
            try {
              var gr, Xr, nr, Sr;
              const Zr = null !== (gr = null === (Xr = qd) || void 0 === Xr ? void 0 : Xr.pagePreviews()) && void 0 !== gr ? gr : null,
                Er = null !== (nr = null === (Sr = qd) || void 0 === Sr ? void 0 : Sr.previewModule(or)) && void 0 !== nr ? nr : null;
              if (null === Zr || null === Er) {
                null === Zr || void 0 === Zr || Zr.endSession(!1), Rr = (0, Go.i)().sampleCount, await (0, gm.f)(Wr, dr, Vr, jn, Rr, await xr), No.d.noteOpened();
                const rr = (0, gm.s)(or);
                null === rr && console.warn(`${Ud} this ${mr} build has no image registry: sky and model images won't show`), (0, uV.d)(rr)
              } else {
                (0, BZ.d)() && await (0, pW.g)();
                const or = (0, BZ.M)();
                if (null !== or) {
                  const Wr = (0, nm.k)(dr),
                    mr = `${or.why}${void 0===Wr?"":` (${Wr.message})`}`;
                  return rr.crash(bm.RENDER_RELOAD_SITE, or.webgpu ? new Error(mr) : new bm.GraphicsLostError(mr)), !1
                }
                Rr = await Zr.bindSession(Er, Wr, (async rr => (0, gm.D)(dr, Dd, Vr, rr, jn, await xr)))
              }
            } catch (eW) {
              return function(rr) {
                if (!KX || !(0, Xm.j)(rr) || (0, BZ.d)()) return !1;
                if (!(0, iW.m)()) return iW.v && (rr.message += Yn), !1;
                return (0, iW.y)(), (0, bm.reportGlOpenReload)(rr.message), sn(), yn(`the renderer couldn't open (${rr.message})`), !0
              }(eW) || rr.crash(Dd, eW), !1
            }(function(rr, Wr) {
              const or = rr,
                {
                  requestCapture: mr,
                  takeCapture: xr
                } = or;
              if ("function" !== typeof mr || "function" !== typeof xr) return;
              const Vr = {
                request() {
                  mr.call(or, Wr)
                },
                take() {
                  var rr;
                  return null !== (rr = xr.call(or)) && void 0 !== rr ? rr : null
                }
              };
              window[fZ] = Vr
            })(Wr, Rr), Mg = Rr, wg = !0;
            const Er = performance.now();
            return kg.boundAtMs = null !== (Zr = (0, BZ.N)()) && void 0 !== Zr ? Zr : Er, kg.indirectHangs = (0, BZ.F)(), kg.restoresSkipped = (0, BZ.P)(), console.info(`${Ud} ${mr} renderer bound at ${Math.round(Er)} ms`), !rr.isStopped
          }(Tr, Hr, Jr, Er, Ur, pr)) return null;
        null !== Er && null !== Kr && (Hg = new tx(Kr, pr !== Dr, {
          runMid: rr => CX || qR ? so.$b.Refused : Tr.renderMid(rr),
          midRefusal: rr => CX || qR ? tR : Tr.midRefusal(rr),
          inGame: () => LX && eS() && SS()
        }));
        if (null !== Er) {
          var LW, lW, QW;
          (0, TW.t)(Er);
          const rr = function(rr, Wr, or) {
            return {
              canvas: Wr,
              maxTextureSize: XZ,
              qn: or,
              resize: (rr, Wr, or) => {
                (0, xx.v)(so.Ib.Resize, 0, rr / or, Wr / or, (0, xx.g)(or))
              },
              restoreSize: () => {
                const Wr = (0, Go.s)(rr);
                null !== Wr && (0, xx.v)(so.Ib.Resize, 0, Wr.cssWidth, Wr.cssHeight, (0, xx.g)(Wr.renderScale))
              },
              onFrameDrawn: rr => (nZ.add(rr), () => {
                nZ.delete(rr)
              })
            }
          }(Dr, pr, (() => !Tr.isStopped && eS()));
          Og = rr, or.e(248).then((() => or(37214))).then((Wr => {
            let {
              devTools: or
            } = Wr;
            Tr.isStopped || or.setHost(EZ(rr))
          }), (rr => {
            console.warn(`${Ud} the developer tools didn't load: no captures this session`, rr)
          }));
          const Wr = "webgpu" === Er && null !== (LW = null === Sr || void 0 === Sr || null === (lW = Sr.adapter) || void 0 === lW ? void 0 : lW.vendor) && void 0 !== LW ? LW : null;
          Jg = {
            backend: Er,
            canvas: pr,
            element: Dr,
            fallbackReason: null !== (QW = null === Sr || void 0 === Sr ? void 0 : Sr.reason) && void 0 !== QW ? QW : null,
            adapterVendor: Wr
          }, XS();
          try {
            (0, jx.u)(Er, pr, Wr)
          } catch (eW) {
            (0, jx.y)(), console.error(`${Ud} the quality steps didn't start`, eW)
          }
        }
        const {
          storagePullBreaks: FW,
          splitPassBreaks: aW
        } = await Ur;
        aW && console.warn(`${Ud} split_pass_breaks on: Windows Adreno 7xx (N-103) or ?sceneDepth=off`);
        const CW = function(rr, Wr, or) {
          var mr;
          const xr = null !== (mr = null === rr || void 0 === rr ? void 0 : rr.reason) && void 0 !== mr ? mr : "none";
          return wZ.has(xr) ? {
            messageKey: Wr ? "shaderPack:failedWebGpuDisabledUntilRestart" : "shaderPack:failedNoWebGpu",
            noAdapter: !0
          } : "not_requested" === xr && "override" === (null === rr || void 0 === rr ? void 0 : rr.source) ? {
            messageKey: "shaderPack:failedRendererOverride",
            noAdapter: !1
          } : {
            messageKey: OZ.has(xr) && !or ? "shaderPack:failedWebGpuOff" : "shaderPack:failedNoWebGpu",
            noAdapter: !1
          }
        }(Sr, (0, Uo.k)(), (0, Do.c)());
        if ((0, Qx.q)("webgpuloss")) {
          var AW, fW;
          const rr = {
            backend: Er,
            reason: null !== (AW = null === Sr || void 0 === Sr ? void 0 : Sr.reason) && void 0 !== AW ? AW : null,
            source: null !== (fW = null === Sr || void 0 === Sr ? void 0 : Sr.source) && void 0 !== fW ? fW : null,
            storagePullBreaks: FW,
            noWebGpu: CW.messageKey
          };
          (0, GZ.e)((Wr => {
            Wr.noteWasmPick(rr)
          }))
        }
        const wW = "webgpu" === Er;
        if (wR = (0, DW.e)(wW ? Tr : null, wW && null !== (Zr = null === (dr = qd) || void 0 === dr ? void 0 : dr.pagePreviews().vS) && void 0 !== Zr ? Zr : null, CW, mS), CX) return null;
        if (mW.reserveAtJoin((0, vV.i)(null !== yr && void 0 !== yr ? yr : wm.j)), Tr.isStopped) return null;
        const hW = function() {
            const rr = (0, CZ.k)();
            return null === rr ? null : new AZ(rr)
          }(),
          cW = rr => {
            var Wr, or;
            if (ud === Tr) {
              if (IR = performance.now(), vR = !1, null !== hW && void 0 !== hW && hW.skips(rr, SS())) return HR++, void requestAnimationFrame(cW);
              if (null === (Wr = Hg) || void 0 === Wr || Wr.animationFrame(rr), null !== qg) try {
                qg.animationFrame(rr)
              } catch (eW) {
                ES(eW)
              }
              if (function(rr, Wr) {
                  return Wr && !CX && !qR && IS() && eS() && rr.framePaces(performance.now())
                }(Tr, LX)) {
                var mr;
                if (HR++, ZX.animationFrame(IR, "paced", LX), Tr.writePendingInput(), (0, ir.i)(rr, LS), nS(!1, rr), null !== qg) try {
                  qg.framePaced()
                } catch (eW) {
                  ES(eW)
                }
                return null === (mr = Hg) || void 0 === mr || mr.afterAnimationFrame(rr, "paced", IR), void requestAnimationFrame(cW)
              }
              KS(Tr, LX, "budget", !0, "animationFrame") && (ZX.animationFrame(IR, Tr.lastFrameKind, LX), (0, Ko.i)(Tr.lastFrameKind) && eS() && (0, ir.i)(rr, LS), nS(LX && BX, rr), NX.frame(Tr.lastFrameKind, LX && eS(), rr), DX.frame(Tr.lastFrameKind, LX && eS()), (0, Ko.e)(Tr.lastFrameKind) && Uo.I.drew(), PS(Tr), mW.afterFrame(), null === (or = Hg) || void 0 === or || or.afterAnimationFrame(rr, Tr.lastFrameKind, IR), requestAnimationFrame(cW))
            }
          },
          bW = () => {
            requestAnimationFrame(cW), Tr.warmBeforeJoin((0, LV.d)(null), Sm.m.Home)
          };
        ! function(rr, Wr) {
          return function(rr, Wr, or) {
            return "after_answer" === or && rr && "webgpu" !== Wr
          }(rr, Wr, mo.b.wasm_boot_after_matchmake_v1)
        }(KX, Er) ? bW(): (0, oo.j)(Gd).then((() => {
          CX || Tr.isStopped || bW()
        }));
        0 === hX && function(rr) {
          if (rr.has("inputLog") && (0, RV.j)((rr => {
              let {
                action: Wr,
                down: or,
                press: mr
              } = rr;
              console.info(`${XV} input ${Wr} ${or?"down":"up"} press ${mr} at ${performance.now().toFixed(1)}`)
            })), rr.has("inputDump")) {
            const rr = [];
            SV = rr, Object.assign(window, {
              bloxdInputDump: () => rr.join("\n")
            })
          }
        }(new URLSearchParams(window.location.search));
        return DR = function(rr) {
          let Wr = null;
          const or = () => {
              null !== Wr && (clearInterval(Wr), Wr = null)
            },
            mr = () => {
              document.hidden ? Wr ??= setInterval((() => {
                EE(rr) || or()
              }), hd) : or()
            };
          return document.addEventListener("visibilitychange", mr), mr(), () => {
            or(), document.removeEventListener("visibilitychange", mr)
          }
        }(Tr), Tr
      })(rr).then((rr => {
        var or;
        (Wr(Pd), xR(null !== rr), null !== rr ? (Qr = performance.now(), Gr("ok"), dX.reach("core_ready", performance.now())) : (br(), dX.done()), WR(rr), null === rr) ? null === (or = qd) || void 0 === or || or.pagePreviews().endSession(null === (0, MW.r)()): hR("booted")
      }), (rr => {
        Wr(Pd), xR(!1), br(), dX.done(), WR(null), sS({
          site: pd,
          error: rr,
          header: null
        }, Pd)
      }))
    }

    function JX() {
      const rr = jd;
      null !== rr && bX().then((Wr => {
        let {
          pageBuiltInAnimationPack: or
        } = Wr;
        or().provide(rr)
      }), (rr => {
        console.warn(`${Ud} the built-in animation pack's chunk did not load: lifeforms stay in their rest pose`, rr)
      }))
    }
    const qX = new class {
      constructor(rr) {
        this.deps = rr, this.latest = 0, this.held = null
      }
      forgetInstance() {
        this.latest++, this.held = null
      }
      apply(rr, Wr) {
        return this.load(rr, Wr, 0)
      }
      async load(rr, Wr, or) {
        var mr;
        const xr = ++this.latest,
          Vr = this.deps.compiler;
        if (void 0 === Wr || null === Wr || "object" !== typeof Wr || 0 === Object.keys(Wr).length || null === Vr) return this.drop(rr), !1;
        if ((null === (mr = this.held) || void 0 === mr ? void 0 : mr.module) === rr && (0, xm.Ad)(this.held.files, Wr)) return !1;
        try {
          const [or, mr] = await Promise.all([Vr(), this.deps.builtIns()]);
          if (xr !== this.latest) return !1;
          const Zr = await or(Wr, Rm, {
            builtIns: mr
          });
          if (xr !== this.latest) return !1;
          const dr = this.call(rr, Zr);
          if (void 0 === dr) throw new dm("the compiled animations didn't read against the built-in pack");
          return this.held = {
              module: rr,
              files: Wr
            },
            function(rr) {
              for (let Wr = 0; Wr + 2 < rr.length; Wr += 3) {
                ("error" === rr[Wr] ? console.error : console.warn)(`Animation for the texture pack: ${rr[Wr+1]}: ${rr[Wr+2]}`)
              }
            }(dr), !0
        } catch (dr) {
          var Zr;
          if (xr !== this.latest) return !1;
          this.drop(rr), 0 === or && this.deps.warn("the texture pack's animations didn't load: lifeforms play the built-in ones", dr);
          const mr = (null !== (Zr = this.deps.retryAfterMs) && void 0 !== Zr ? Zr : Zm)[or];
          return void 0 === mr || dr instanceof dm || (0, Vm.m)(rr) || setTimeout((() => {
            xr === this.latest && this.load(rr, Wr, or + 1)
          }), mr), !1
        }
      }
      call(rr, Wr) {
        try {
          return rr.vY(Wr)
        } catch (or) {
          throw (0, Vm.q)(rr, or), or
        }
      }
      clear(rr) {
        this.latest++, this.drop(rr)
      }
      drop(rr) {
        const Wr = this.held;
        if (this.held = null, (null === Wr || void 0 === Wr ? void 0 : Wr.module) === rr && !(0, Vm.m)(rr)) try {
          this.call(rr, null)
        } catch {}
      }
    }({
      compiler: rm.d,
      builtIns: async () => {
        const {
          pageBuiltInAnimationPack: rr
        } = await bX();
        return rr().whenSet()
      },
      warn: mS
    });
    async function HX(rr, Wr) {
      let mr = !1;
      await uX({
        matchmake: async () => {
          const {
            guestJoinTarget: xr,
            guestJoinWithPack: Vr
          } = await or.e(148).then((() => or(54212)));
          return mr ? xr(rr, Wr, ZS()) : (mr = !0, Vr(rr, Wr, (Wr => dS(rr, Wr)), ZS))
        },
        onFailure: rr => {
          (0, bm.showJoinFailure)(rr, Pd)
        },
        rejoin: Bn,
        invalidateTrafficCode: Nn
      })
    }
    async function uX(rr) {
      var Wr;
      let {
        matchmake: or,
        onFailure: xr,
        rejoin: Vr,
        invalidateTrafficCode: Zr,
        pageReady: dr,
        signal: Rr
      } = rr;
      const gr = () => !0 === (null === Rr || void 0 === Rr ? void 0 : Rr.aborted);
      let Xr;
      null === (Wr = kX) || void 0 === Wr || Wr.cancel();
      const nr = rZ.e.rejoinHold();
      xg = null, wS(), (0, um.e)();
      const Sr = (0, Jm.bb)("wasm", mE);
      let Er = !1,
        Nr = performance.now();
      try {
        if (!await VR) return {
          kind: "stopped"
        };
        if (gr()) return {
          kind: "uW"
        };
        GX().catch((() => {}));
        let rr = await or();
        var Ur, zr;
        if (Nr = performance.now(), !gr()) oE(null !== (Ur = null === (zr = rr.target.session) || void 0 === zr ? void 0 : zr.gameNameWithVariation) && void 0 !== Ur ? Ur : null);
        const Wr = () => performance.now() - rr.matchedAt <= rr.freshMs,
          mr = YX(rr.target).catch((() => {}));
        if (Wr() && !gr() && (Xr = new OV(rr.target, {
            signal: Rr
          })), gr()) {
          if (OX) return {
            kind: "uW"
          }
        } else YS();
        const xr = performance.now();
        let Zr = () => {};
        gr() || (Zr = function(rr, Wr) {
          er(), rr || Ar || null !== Cr && "ok" !== Cr || (Ar = !0, (0, Br.J)("wasm_boot_wait", performance.now(), `${ar}:${Wr()}:${(0,Dr.g)()}`)), Or++;
          let or = !1;
          return () => {
            or || (or = !0, Or--)
          }
        }(rR, JW.l), null === Rr || void 0 === Rr || Rr.addEventListener("abort", Zr, {
          once: !0
        }));
        const nr = await mR;
        if (Zr(), null === Rr || void 0 === Rr || Rr.removeEventListener("abort", Zr), null === nr) return {
          kind: "stopped"
        };
        var fr;
        if (function(rr) {
            var Wr, or;
            if (pr.d.markGameEngineConstructed(), Fr) return;
            Fr = !0;
            const mr = Math.max(rr, null !== (Wr = Lr) && void 0 !== Wr ? Wr : rr);
            (0, Kr.j)("ready", Math.max(0, (null !== (or = lr) && void 0 !== or ? or : mr) - mr) / 1e3)
          }(xr), gr() || (null !== lr && null !== Qr ? (0, Br.J)("wasm_core_ready", Qr) : console.warn("[bloxd-wasm-client] a join found the core before boot marked its steps"), rr.target.session && SR(rr.target.session.gameNameWithVariation)), await mr, !Wr() && !gr()) null === (fr = Xr) || void 0 === fr || fr.rematched(), rr = await or(), Nr = performance.now();
        if (gr()) return {
          kind: "uW"
        };
        const Sr = await async function(rr) {
          var Wr, or, mr;
          let {
            signal: xr,
            rejoin: Vr = null,
            early: Zr,
            pageReady: dr
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (null !== xr && void 0 !== xr && xr.aborted) throw new DOMException("the join was left", "AbortError");
          const Rr = (gr = Dg, Xr = performance.now(), null !== gr && Xr - gr < DV);
          var gr, Xr;
          Dg = null;
          const nr = new AbortController,
            Sr = null !== (Wr = null === (or = rr.session) || void 0 === or ? void 0 : or.gameNameWithVariation) && void 0 !== Wr ? Wr : null;
          oE(Sr), PX({
            controller: nr,
            game: Sr
          }), pg = null, null === (mr = Qg) || void 0 === mr || mr.abort(), Qg = null, ag = !1, Cg = null, Ag.clear();
          const Er = () => {
            (0, Ro.h)(nr, (0, Ro.c)(xr))
          };
          null === xr || void 0 === xr || xr.addEventListener("abort", Er, {
            once: !0
          }), YS();
          try {
            var Nr, Ur, zr, Dr, pr, Kr, Lr;
            const Wr = await mR;
            if (null === Wr || Wr.isStopped || CX) throw new Error("no core is running to join a game with");
            if (Wr.warmBeforeJoin((0, LV.d)(null !== (Nr = null === (Ur = rr.session) || void 0 === Ur ? void 0 : Ur.gameNameWithVariation) && void 0 !== Nr ? Nr : null), Sm.m.Play), rr.session && null !== wR) {
              const Wr = await yX(wR.join(rr.session.gameNameWithVariation), nr.signal);
              if ((0, Qx.q)("webgpuloss")) {
                const or = rr.session.gameNameWithVariation,
                  mr = wR.couldntRunInJoinedGame();
                (0, GZ.e)((rr => rr.noteWasmJoin(or, Wr, mr)))
              }
              if (null !== Wr) throw new DW.b(Wr)
            } else null !== wR && await yX(wR.joinWithoutGame(), nr.signal);
            const [, , , {
              joinRoom: or
            }] = await yX(Promise.all([(0, Pr.k)(Wr), YX(rr), null === dr || void 0 === dr ? void 0 : dr(), GX()]), nr.signal), mr = rr.session, xr = mr ? {
              ...Dn,
              attachSocket: Wr => {
                const or = Cn(Wr, rr.endpoint);
                var xr;
                null !== or && (dg = {
                  conn: or,
                  info: mr
                }, null === (xr = Rg) || void 0 === xr || xr(mr.playerDbId));
                return or
              }
            } : Dn, gr = await or(xr, rr, {
              signal: nr.signal,
              early: Zr
            }).catch((rr => {
              throw function(rr) {
                if (!(rr instanceof gW.e)) return rr;
                if ("roomError" === rr.stage && null !== Cg) return TX(new gW.e(rr.message, rr.stage, rr.code, Cg), rr);
                const Wr = "closed" === rr.stage && null !== Kg ? Ag.get(Kg.conn) : void 0;
                return void 0 === Wr ? rr : TX(new gW.e(rr.message, rr.stage, Wr.code, null, rr.socketOpened), rr)
              }(rr)
            }));
            if (mg !== nr) throw gr.leave(), new DOMException("the join was left", "AbortError");
            Vn(gr), null === (zr = ER) || void 0 === zr || zr.newGame();
            const Xr = function(rr, Wr) {
              var or, mr;
              const {
                session: xr
              } = rr, Vr = void 0 === xr ? rr.joinOptions.lobbyName : xr.lobbyName;
              return {
                endpoint: rr.endpoint,
                game: null !== (or = null === xr || void 0 === xr ? void 0 : xr.gameNameWithVariation) && void 0 !== or ? or : rr.roomName,
                lobby: String(null !== Vr && void 0 !== Vr ? Vr : null),
                sessionId: Wr,
                postCookies: null !== (mr = rr.postCookies) && void 0 !== mr ? mr : null
              }
            }(rr, gr.seat.sessionId);
            og.set(gr, Xr), AV(Xr);
            const Sr = performance.now(),
              Er = {
                conn: gr.conn,
                rejoin: Vr,
                game: null !== (Dr = null === (pr = rr.session) || void 0 === pr ? void 0 : pr.gameNameWithVariation) && void 0 !== Dr ? Dr : "",
                joinedAt: Sr,
                rejoinedAt: Rr ? Sr : null,
                overflow: null
              };
            gg = Er,
              function(rr, Wr) {
                bn();
                const or = {
                  endpoint: Wr,
                  roomId: rr.seat.room.roomId,
                  heldConn: 0,
                  dropCode: 0,
                  pendingHold: null,
                  resume: new Cm({
                    reconnect: (rr, Wr, mr) => async function(rr, Wr, or, mr) {
                      const {
                        roomId: xr,
                        roomToken: Vr
                      } = tn(rr, Wr), Zr = ud;
                      if (null === Zr || Zr.isStopped || CX) throw new Error("no core is running to resume the game on");
                      const {
                        resumeRoom: dr
                      } = await yX(GX(), or), Rr = {
                        ...Dn,
                        attachSocket: Wr => Xg !== rr || 0 === rr.heldConn ? (Wr.close(), null) : Cn(Wr, rr.endpoint, !0)
                      };
                      return dr(Rr, rr.endpoint, xr, Vr, {
                        signal: or,
                        onAttached: mr
                      })
                    }(or, rr, Wr, mr),
                    releaseSeat: rr => {
                      !async function(rr, Wr) {
                        const {
                          roomId: or,
                          roomToken: mr
                        } = tn(rr, Wr);
                        try {
                          const {
                            leaveHeldSeat: Wr
                          } = await GX();
                          await Wr(rr.endpoint, or, mr)
                        } catch (xr) {
                          console.warn(`${Ud} the held seat of a game left while it reconnected couldn't be released`, xr)
                        }
                      }(or, rr)
                    },
                    isLive: () => Xg === or && null !== gg && !CX,
                    gM: rr => {
                      zg = rr, cn()
                    },
                    onReconnected: rr => {
                      ! function(rr) {
                        const Wr = Wg;
                        if (null !== Wr && Wr !== rr) {
                          const or = og.get(Wr);
                          void 0 !== or && og.set(rr, or), nX === Wr && (nX = rr),
                            function(rr, Wr) {
                              ko === rr && (ko = Wr)
                            }(Wr, rr), Wr.detach()
                        }
                        Vn(rr)
                      }(rr)
                    },
                    onGaveUp: (rr, Wr) => {
                      ! function(rr, Wr, or) {
                        var mr, xr;
                        console.warn(`${Ud} gave up reconnecting (${or.reason}, ${or.attempts} attempts)`, or.lastError), (0, bm.reportReconnectGaveUp)(or, Pd);
                        const Vr = null !== (mr = null === (xr = gg) || void 0 === xr ? void 0 : xr.rejoin) && void 0 !== mr ? mr : null;
                        Gn(rr, "gaveUp"), dn();
                        const Zr = {
                          code: rr.dropCode,
                          name: null,
                          reason: fd,
                          canReconnect: !Wr,
                          automaticallyReconnect: !1,
                          requiresRefresh: !1
                        };
                        zn(Zr, Wr ? null : Vr, !1, {
                          reasonKey: wd,
                          canPlayAgain: Wr
                        })
                      }(or, rr, Wr)
                    }
                  })
                };
                Xg = or, null !== ng && ng.conn === rr.conn && or.resume.onInitialInfo(ng)
              }(gr, rr.endpoint), performance.mark(QZ.f), null === (Kr = Tg) || void 0 === Kr || Kr.joined(), null === (Lr = Yg) || void 0 === Lr || Lr.joined(), (0, Br.J)("wasm_joined", Sr), dX.reach("joined", Sr), Wr.warmBeforeJoin(new Uint32Array, Sm.m.Joined), setTimeout((() => {
                Wg === gr && (0, Br.s)()
              }), 0), JX(), console.info(`${Ud} joined ${rr.roomName} as ${gr.seat.sessionId} at ${Math.round(performance.now())} ms`);
            const lr = pg;
            pg = null, null !== lr && Xn(Er, lr.mask, lr.frames);
            const Qr = Ag.get(gr.conn);
            return Ag.clear(), void 0 !== Qr && (Vn(null), Un(gr.conn, Qr.code, Qr.reason)), gr
          } finally {
            var lr;
            null === xr || void 0 === xr || xr.removeEventListener("abort", Er), mg === nr && xn(Wg, null), (null === (lr = Kg) || void 0 === lr ? void 0 : lr.join) === nr && (Kg = null)
          }
        }(rr.target, {
          signal: Rr,
          rejoin: Vr(rr.target),
          early: Xr,
          pageReady: dr
        });
        return Er = !0, {
          kind: "joined",
          game: Sr
        }
      } catch (kr) {
        if (kr instanceof DOMException && "AbortError" === kr.name || gr()) return {
          kind: "uW"
        };
        if (CX) return {
          kind: "stopped"
        };
        if (ag && (ag = !1, await Zr().catch((rr => {
            console.warn(`${Ud} the cached traffic code could not be dropped`, rr)
          }))), !OX && null === await mR) return {
          kind: "stopped"
        };
        if (kr instanceof DW.b) return xr(kr, performance.now() - Nr), {
          kind: "failed",
          error: kr,
          reloading: !1
        };
        const rr = kr instanceof gW.e && kr.code === mr.b.outdatedVersion.code,
          Wr = () => null === Wg,
          or = await NE({
            site: bm.JOIN_SITE,
            error: kr,
            outdated: rr
          }, (() => {
            xr(kr, performance.now() - Nr)
          }), {
            stillWanted: Wr
          });
        return {
          kind: "failed",
          error: kr,
          reloading: or
        }
      } finally {
        var wr;
        Er || Sr.end(), rZ.e.releaseHold(nr);
        const rr = null === (wr = Xr) || void 0 === wr ? void 0 : wr.release();
        rr && (0, bm.reportUnusedSeat)(rr, Pd)
      }
    }

    function TX(rr, Wr) {
      return rr.stack = Wr.stack, rr
    }

    function YX(rr) {
      return rr.session ? nR.forJoin(rr.session.gameNameWithVariation) : Promise.resolve()
    }

    function sX(rr, Wr) {
      nR.ahead(rr, Wr)
    }

    function yX(rr, Wr) {
      return (0, Ro.t)(Wr), new Promise(((or, mr) => {
        const xr = () => {
          mr((0, Ro.c)(Wr))
        };
        Wr.addEventListener("abort", xr, {
          once: !0
        }), rr.then((rr => {
          Wr.removeEventListener("abort", xr), or(rr)
        }), (rr => {
          Wr.removeEventListener("abort", xr), mr(rr)
        }))
      }))
    }

    function iX() {
      PX(null)
    }

    function PX(rr) {
      var Wr, or, mr, xr;
      (FS(null === rr ? "left" : "replaced"), null === rr && dX.done(), null === (Wr = Yg) || void 0 === Wr || Wr.left(), function() {
        const rr = Xg;
        null !== rr && Gn(rr, "left")
      }(), null === dR || dR.left) || (dR.left = !0, null === (xr = (0, Pr.i)()) || void 0 === xr || xr.socketLeft(), (0, Sr.q)({
        websocketUrl: null
      }));
      mg && (0, Ro.h)(mg, new DOMException("the join was left", "AbortError")), dn(null !== rr), null === (or = wR) || void 0 === or || or.leave();
      const Vr = Wg;
      null !== rr && rZ.e.setGame(rr.game), xn(null, null !== (mr = null === rr || void 0 === rr ? void 0 : rr.controller) && void 0 !== mr ? mr : null), null === Vr || void 0 === Vr || Vr.leave(), null === rr && (Wn = !0, mn()), Zn(0), (0, Wo.c)()
    }

    function jX() {
      return null !== ud && 0 !== (ud.headerWord(yo.H.LoadSteps) & yo.Q.PlayerBound) && IS() && !NX.isShown()
    }

    function rn() {
      let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
      const Wr = performance.now();
      return (0, zm.e)(rr, Wr - Lg, Wr - lg)
    }
    let Wn = !1;

    function mn() {
      const rr = ud;
      !Wn || qR || LX || (Wn = !1, CX || null === rr || rr.isStopped || rr.releaseLeftGame())
    }

    function xn(rr, Wr) {
      null !== Wr && Wr !== mg && (UX = document.hidden), null === rr ? zX.end() : null === Wg && zX.join(jX), Wg = rr, mg = Wr, SX.joined(rr), null === Wg && null === mg || (Wn = !1), null === Wg && null === mg && rZ.e.setGame(void 0)
    }

    function Vn(rr) {
      xn(rr, mg)
    }

    function Zn(rr) {
      const Wr = ud;
      return null !== td && !CX && null !== Wr && !Wr.isStopped && (!!td(gW.l, 0, (0, gW.C)(rr)) && (YR = !0, 0 === rr || qR || KS(Wr, !1, "all"), !0))
    }

    function dn() {
      var rr, Wr;
      arguments.length > 0 && void 0 !== arguments[0] && arguments[0] || (0, Jm.f)();
      const or = null !== (rr = null === (Wr = gg) || void 0 === Wr ? void 0 : Wr.overflow) && void 0 !== rr ? rr : null;
      gg = null, null !== or && (0, bm.reportEventOverflow)(or, Pd)
    }

    function Rn() {
      null !== Wg || null !== mg ? iX() : An()
    }

    function gn(rr, Wr) {
      console.warn(`${Ud} the event buffer refused records in ${Wr} frames (categories ${rr})`), CX || (null !== gg ? Xn(gg, rr, Wr) : null !== mg && function(rr, Wr, or) {
        var mr;
        const xr = function(rr, Wr) {
          return null === rr ? "drop" : rr.activated ? "keep" : 0 !== (Wr & yo.u.NetSession) ? "fail" : "drop"
        }((null === (mr = Kg) || void 0 === mr ? void 0 : mr.join) === rr ? Kg : null, Wr);
        "keep" === xr ? pg = {
          mask: Wr,
          frames: or
        } : "fail" === xr && (0, Ro.h)(rr, new Error("the join's net session was lost to an event overflow"))
      }(mg, rr, Wr))
    }

    function Xn(rr, Wr, or) {
      const mr = rr.overflow ??= {
        frames: 0,
        acks: 0,
        mask: 0,
        outcome: null
      };
      mr.frames += or, mr.acks++, mr.mask |= Wr;
      const xr = function(rr, Wr, or) {
        if (0 === (rr & yo.u.NetSession)) return "none";
        const mr = null !== Wr.rejoinedAt && or - Wr.rejoinedAt < pV;
        return null === Wr.rejoin || mr ? "fail" : "rejoin"
      }(Wr, rr, performance.now());
      "none" !== xr && queueMicrotask((() => {
        if (gg !== rr) return;
        const Wr = "rejoin" === xr && rn();
        mr.outcome = Wr ? "rejoined" : "failed", zn(function(rr, Wr) {
          return {
            code: 0,
            name: "eventOverflow",
            reason: "Your game fell behind the server.",
            canReconnect: rr,
            automaticallyReconnect: Wr,
            requiresRefresh: !1
          }
        }(null !== rr.rejoin, Wr), rr.rejoin, Wr), iX(), Wr && (Dg = performance.now())
      }))
    }

    function nn() {
      KX && function(rr, Wr) {
        let {
          mesh: or,
          worldgen: mr,
          modelPool: xr
        } = rr;
        "landingPage" === Wr ? (null === or || void 0 === or || or.stopWorkers(), null === mr || void 0 === mr || mr.stopWorker(), null === xr || void 0 === xr || xr.stopWorkers()) : ((0, KW.l)(Wr) || "inGame" === Wr) && (null === or || void 0 === or || or.restartWorkers(), null === xr || void 0 === xr || xr.startWorkers())
      }({
        mesh: ER,
        worldgen: gR,
        modelPool: lR
      }, KW.d.get("gameState"))
    }

    function Sn(rr) {
      LX = rr, lX && En(lX, rr), mn()
    }

    function En(rr, Wr) {
      rr.style.visibility = Wr ? "visible" : "hidden"
    }

    function Bn(rr) {
      var Wr;
      const or = rr.roomName,
        mr = null !== (Wr = rr.joinOptions.lobbyName) && void 0 !== Wr ? Wr : null;
      return () => {
        HX(or, mr)
      }
    }

    function Nn() {
      return or.e(148).then((() => or(54212))).then((rr => {
        let {
          invalidateGuestTrafficCode: Wr
        } = rr;
        return Wr()
      })).catch((rr => {
        console.warn(`${Ud} the cached traffic code could not be dropped`, rr)
      }))
    }

    function Un(rr, Wr, or) {
      var xr, Vr, Zr;
      let dr = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      if (CX) return;
      if ((null === (xr = gg) || void 0 === xr ? void 0 : xr.conn) !== rr) return void(null !== mg && Ag.set(rr, {
        code: Wr,
        reason: or
      }));
      FS("lost");
      const Rr = (null === (Vr = nX) || void 0 === Vr ? void 0 : Vr.conn) !== rr,
        {
          rejoin: gr,
          game: Xr,
          joinedAt: nr
        } = gg;
      dn(), bn();
      const Sr = (0, dW.g)(Wr, (0, lV.e)(rr));
      if (console.info(`${Ud} the game's connection closed with code ${Wr} (${null!==(Zr=Sr.name)&&void 0!==Zr?Zr:"unrecognised"})`), Wr === mr.b.gameOrPluginKick.code || dr || (0, bm.reportDisconnect)(Sr, Pd, {
          closeReason: or,
          sinceJoinedMs: performance.now() - nr,
          game: Xr
        }), Sr.requiresRefresh) {
        const rr = "outdatedVersion" === Sr.name,
          or = new Error(`the game's connection closed with code ${Wr}`),
          mr = () => null === gg && null === mg;
        return void NE({
          site: bm.JOIN_SITE,
          error: or,
          outdated: rr
        }, (() => {
          mr() && zn(Sr, null, !1)
        }), {
          stillWanted: mr
        })
      }
      const Er = Sr.canReconnect ? gr : null,
        Br = null !== Er && (Sr.automaticallyReconnect || Rr && UX && "inactivity" === Sr.name) && rn(Wr);
      zn(Sr, Er, Br)
    }

    function zn(rr, Wr, or) {
      var xr;
      let Vr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {
        reasonKey: null,
        canPlayAgain: !1
      };
      if (aX) return;
      rZ.e.unwantedLeave(or && null !== Wr && 0 === Fg.size), null === (xr = Qg) || void 0 === xr || xr.abort();
      const Zr = new AbortController;
      Qg = Zr;
      const dr = null === Wr ? null : () => {
        Zr.signal.aborted || (Zr.abort(), Wr())
      };
      if (or && null !== dr) {
        const Wr = rr.code === mr.b.roomOutOfMemory.code;
        Lg = performance.now(), Wr && (lg = Lg);
        const or = new co.e(zm.b, (() => {
          Lg = performance.now(), Wr && (lg = Lg), dr()
        }));
        Zr.signal.addEventListener("abort", (() => {
          or.stop()
        }))
      }
      const Rr = {
        code: rr.code,
        name: rr.name,
        reason: rr.reason,
        reasonKey: Vr.reasonKey,
        reconnect: dr,
        reconnecting: or,
        requiresRefresh: rr.requiresRefresh,
        canPlayAgain: Vr.canPlayAgain
      };
      if (Fg.size > 0)
        for (const mr of [...Fg]) try {
          mr(Rr)
        } catch (gr) {
          console.error(`${Ud} an unwanted-leave listener threw`, gr)
        } else GW((0, kW.g)(rr, null !== dr, or), Zr.signal).then((Wr => {
          Wr && (null !== dr ? dr() : rr.requiresRefresh && (0, pW.f)())
        }))
    }
    const Dn = {
      attachSocket: rr => Cn(rr),
      onConnection: rr => (fg.add(rr), () => {
        fg.delete(rr)
      }),
      sendRaw: (rr, Wr) => {
        const or = dR;
        return null !== or && or.conn === rr && JS(or, Wr)
      },
      leaveRoom: Zn,
      closeSocket: rr => {
        var Wr;
        (null === (Wr = dR) || void 0 === Wr ? void 0 : Wr.conn) === rr && An()
      },
      flushNet: fn
    };

    function pn(rr) {
      var Wr;
      let {
        aux: or,
        payload: mr
      } = rr;
      null === (Wr = ud) || void 0 === Wr || Wr.queueOptions(or, mr)
    }

    function Kn(rr, Wr) {
      pn(function(rr, Wr) {
        return LZ = rr ? {
          preventMovement: Wr
        } : null, rr ? lZ(Wr) : {
          aux: so.tc.AdEnd,
          payload: KZ
        }
      }(rr, Wr))
    }

    function Ln(rr) {
      var Wr;
      PR = rr, null === (Wr = ud) || void 0 === Wr || Wr.setUiPrefs(rr)
    }

    function Qn(rr, Wr) {
      yd.setMaster(rr, Wr)
    }

    function Fn(rr) {
      var Wr;
      jR = rr, null === (Wr = ud) || void 0 === Wr || Wr.setEnvPrefs(rr)
    }

    function an(rr) {
      var Wr;
      rg = rr, null === (Wr = ud) || void 0 === Wr || Wr.setLookPrefs(rr)
    }

    function Cn(rr) {
      var Wr;
      let or = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new URL(rr.url).origin,
        mr = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      if (rr.readyState === WebSocket.CLOSING || rr.readyState === WebSocket.CLOSED) return console.warn(`${Ud} a closing or closed socket can't be attached`), null;
      const xr = ud;
      if (!xr || xr.isStopped) return console.warn(`${Ud} no core is running to attach a socket to`), rr.close(), null;
      if (null === (0, Pr.i)()) return console.warn(`${Ud} the game has not started to attach a socket to`), rr.close(), null;
      if (bR > so.z) return console.warn(`${Ud} this core has attached all the sockets it can; reload to play on`), rr.close(), null;
      if (YR && !qR && (KS(xr, !1, "all"), xr.isStopped || CX)) return rr.close(), null;
      An();
      const Vr = bR++;
      if (!Mn(xr, "open", Vr, mr ? so.sc.Resume : 0)) return rr.close(), null;
      mr || ro.c.reset(), Kg = null === mg ? null : {
        join: mg,
        conn: Vr,
        activated: !1
      }, rr.binaryType = "arraybuffer";
      const Zr = new Am((() => {
          ! function(rr, Wr) {
            if (dR !== Wr || rr.isStopped || null === kn(Wr, Cd)) return;
            Wr.detach(), dR = null, On(rr, Wr, Cd, "", !0), Wr.ws.close()
          }(xr, dr)
        })),
        dr = {
          ws: rr,
          conn: Vr,
          pending: [],
          pendingBytes: 0,
          left: !1,
          resume: mr,
          token: null,
          detach: () => {
            Zr.dispose(), rr.removeEventListener("message", Rr), rr.removeEventListener("open", gr), rr.removeEventListener("close", Xr)
          }
        },
        Rr = rr => {
          if (rr.data instanceof ArrayBuffer) {
            var Wr;
            const or = new Uint8Array(rr.data);
            Zr.heard(), dr.token = null !== (Wr = (0, fm.b)(or)) && void 0 !== Wr ? Wr : dr.token,
              function(rr, Wr, or) {
                dE(rr, (() => {
                  rr.rings.net.writeFrame(Wr, or) || rr.crash(Sm.t, `a socket frame of ${or.byteLength} bytes did not fit the net-in ring`)
                }));
                const mr = rr.rings.net.cursor >= Fd;
                !SE() && (mr || rr.netWrittenSinceFrame >= Qd) && KS(rr, !1, document.hidden ? "all" : "budget");
                BE(rr)
              }(xr, Vr, or)
          }
        },
        gr = () => {
          mr || (0, Br.J)("wasm_socket_open", performance.now());
          for (const Wr of dr.pending.splice(0)) rr.send(Wr);
          dr.pendingBytes = 0
        },
        Xr = rr => {
          if (dR === dr && xr.rings.net.cursor > 0 && KS(xr, !1, "all"), dR === dr) {
            if (dr.detach(), dR = null, On(xr, dr, rr.code, rr.reason) || wn(xr, dr)) return;
            Mn(xr, "close", Vr), hn(Vr, dr.left), Un(Vr, rr.code, rr.reason)
          }
        };
      return rr.addEventListener("message", Rr), rr.addEventListener("open", gr), rr.addEventListener("close", Xr), dR = dr, null === (Wr = (0, Pr.i)()) || void 0 === Wr || Wr.socketAttached(Vr), (0, Sr.q)({
        websocketUrl: or
      }), Vr
    }

    function An() {
      const rr = dR;
      if (!rr) return;
      const Wr = ud,
        or = rr.resume;
      or && (fn(), dR !== rr) || (dR = null, rr.detach(), rr.ws.close(), null !== Wr && (wn(Wr, rr) || or && On(Wr, rr, Ad)) || (null !== Wr && Mn(Wr, "close", rr.conn), hn(rr.conn, rr.left)))
    }

    function fn() {
      const rr = ud;
      null !== rr && !rr.isStopped && !CX && !qR && rr.rings.net.cursor > 0 && KS(rr, !1, "all")
    }

    function wn(rr, Wr) {
      var or;
      if (!Wr.resume) return !1;
      const mr = Xg;
      return null !== mr && null !== Wr.token && "" !== Wr.token && (mr.pendingHold = {
        conn: Wr.conn,
        token: `${mr.roomId}:${Wr.token}`
      }), Mn(rr, "close", Wr.conn), null === (or = (0, Pr.i)()) || void 0 === or || or.socketDetached(Wr.conn), !0
    }

    function On(rr, Wr, or) {
      let mr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "",
        xr = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
      const Vr = kn(Wr, or);
      if (null === Vr) return !1;
      const {
        held: Zr,
        token: dr,
        game: Rr,
        joinedAt: gr
      } = Vr;
      if (!Mn(rr, "close", Wr.conn, so.F.Held)) return !0;
      console.warn(`${Ud} the game's connection ${xr?"went silent":`dropped with code ${or}`}, holding it`);
      const Xr = {
        closeReason: mr,
        sinceJoinedMs: performance.now() - gr,
        game: Rr
      };
      return (0, bm.reportDisconnect)((0, dW.g)(or), Pd, Xr, xr ? "silent" : void 0), Zr.heldConn = Wr.conn, Zr.dropCode = or, Zr.pendingHold = {
        conn: Wr.conn,
        token: `${Zr.roomId}:${dr}`
      }, qR || KS(rr, !1, "all"), !0
    }

    function kn(rr, Wr) {
      const or = Xg,
        xr = gg,
        Vr = rr.token;
      return null === or || null === xr || CX || rr.left || xr.conn !== rr.conn || null === Vr || "" === Vr ? null : (0, mr.g)(Wr) && or.resume.canHoldSeat() ? {
        held: or,
        token: Vr,
        game: xr.game,
        joinedAt: xr.joinedAt
      } : null
    }

    function hn(rr, Wr) {
      var or;
      null === (or = (0, Pr.i)()) || void 0 === or || or.closeGame(rr), (0, pZ.b)().close(rr), Wr || (0, Sr.q)({
        websocketUrl: null
      })
    }

    function cn() {
      const rr = zg;
      if (null === rr) return;
      const Wr = (0, Pr.i)();
      CX || null === Wr || Wr.gM(rr) ? zg = null : performance.now() - sR.pause >= kd && (sR.pause = performance.now(), console.warn(`${Ud} the cmd ring had no room for SetPaused(${rr}): written before the next frame`))
    }

    function bn() {
      const rr = Xg;
      Xg = null, null === rr || void 0 === rr || rr.resume.dispose()
    }

    function Gn(rr, Wr) {
      var or, mr;
      const {
        heldConn: xr
      } = rr, Vr = rr.resume.resumingConn;
      rr.heldConn = 0, rr.pendingHold = null, Xg === rr && (Xg = null), "left" === Wr ? rr.resume.leave() : rr.resume.dispose(), 0 === Ug || (null === (or = dR) || void 0 === or ? void 0 : or.conn) !== Ug || "left" === Wr && (null === (mr = Wg) || void 0 === mr ? void 0 : mr.conn) === Ug || vn(Ug), "gaveUp" === Wr && 0 !== Vr && vn(Vr), 0 !== xr && "refused" !== Wr && (console.info(`${Ud} the game held through its drop ${"left"===Wr?"was left":"is given up"}`), null === ud || ud.isStopped || Mn(ud, "close", xr), hn(xr, !1))
    }

    function tn(rr, Wr) {
      const or = Wr.indexOf(":");
      return {
        roomId: or < 0 ? rr.roomId : Wr.slice(0, or),
        roomToken: Wr.slice(or + 1)
      }
    }

    function en(rr) {
      (0, zr.logClientMeasurement)("join_preload", rr, {
        client: "wasm"
      })
    }

    function In(rr) {
      var Wr;
      ng = rr;
      const or = rr.replayOffer && Ng !== rr.conn;
      Bg = or ? rr.conn : 0, Sg = or || Eg.has(rr.conn) ? 0 : rr.conn, Ir.admitted(), rr.conn === Ug && (Ug = 0);
      const mr = Xg;
      null !== mr && (null === (Wr = gg) || void 0 === Wr ? void 0 : Wr.conn) === rr.conn && mr.resume.onInitialInfo(rr)
    }

    function vn(rr) {
      var Wr;
      const or = dR;
      (null === or || void 0 === or ? void 0 : or.conn) === rr && (or.left = !0, null === (Wr = (0, Pr.i)()) || void 0 === Wr || Wr.socketLeft(), (0, Sr.q)({
        websocketUrl: null
      }), Zn(rr) ? setTimeout((() => {
        dR === or && An()
      }), gW.h) : An())
    }

    function Mn(rr, Wr, or) {
      let mr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        xr = !1;
      return dE(rr, (() => {
        const {
          net: Vr
        } = rr.rings;
        xr = "open" === Wr ? Vr.writeOpen(or, mr) : Vr.writeClose(or, mr), xr || rr.crash(Sm.t, `a socket ${Wr} did not fit the net-in ring`)
      })), xr
    }

    function Jn(rr, Wr, or) {
      let mr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const xr = "noContext" === Wr ? "noContext" : "blockedAfterLoss" === Wr ? "graphicsLost" : rr;
      (0, bm.showUnsupported)(xr, "unsupported", or, {
        ...mr,
        decline: Wr
      })
    }
    const qn = 1500;

    function Hn(rr) {
      return (0, gm.u)(rr) && (0, gm.x)(rr)
    }
    const un = "wasmNoContextWaited";

    function Tn(rr, Wr) {
      const or = (0, gm.x)(rr),
        mr = or ? (0, gm.Bb)() : "",
        xr = Wr || (0, gm.kb)(mr) ? "blockedAfterLoss" : or ? "noContext" : "unsupported",
        Vr = `No WebGPU or WebGL2, and WebGL1 lacks ${rr.missing.join(", ")}`;
      return {
        decline: xr,
        detail: "" === mr ? Vr : `${Vr}; ${mr}`,
        details: {
          missing: rr.missing.join(",")
        },
        retries: "unsupported" !== xr && KX
      }
    }
    const Yn = "; again after a reload";

    function sn() {
      try {
        HS()
      } catch (rr) {
        console.warn(`${Ud} stopping before the reload threw`, rr)
      }
    }

    function yn(rr) {
      console.warn(`${Ud} ${rr}: reloading once more onto the wasm client`), (0, BZ.u)(), (0, bm.flushCrashReports)(pW.b).then(pW.f, pW.f)
    }

    function Pn() {
      return KX && "address" !== iW.o.reason
    }

    function jn(rr, Wr, or, mr) {
      return bg(rr, Wr, or, mr)
    }

    function rS() {
      null === eg || null === ud || ud.isStopped || CX || null !== FR || null === td || (FR = eg(td, mS, xS().follow))
    }

    function WS() {
      var rr, Wr, or;
      return null !== (rr = null === (Wr = Yd) || void 0 === Wr || null === (or = Wr.textures) || void 0 === or ? void 0 : or.files()) && void 0 !== rr ? rr : null
    }

    function oS(rr) {
      xS().follow((Wr => {
        null !== Wr && Promise.all([Promise.all([or.e(265), or.e(60)]).then((() => or(54259))), (0, BZ.S)()]).then((rr => {
          let [{
            followPagePackFiles: or
          }, mr] = rr;
          const xr = null === mr || (0, gm.u)(mr) ? "webgl" : mr.backend;
          or(Wr, jV.f, xr, (rr => {
            jV.f.setPageFiles(rr)
          }), mS)
        }), (Wr => {
          console.warn(`${Ud} the texture pack's files didn't load: the previews draw the shipped ones until the next opens`, Wr), rr()
        }))
      }))
    }

    function mS(rr, Wr) {
      console.warn(`${Ud} ${rr}`, Wr)
    }

    function xS() {
      return Td ??= new hZ({
        load: rr => Promise.all([or.e(265), or.e(76)]).then((() => or(54268))).then((Wr => {
          let {
            startPageTexturePackFeed: or
          } = Wr;
          return or(mS, rr)
        })),
        store: qr.f,
        Cn: rr => {
          mR.then((() => {
            (0, bm.reportTexturePackFeedLoadFailure)(rr, Pd)
          }))
        }
      }), Td
    }
    const VS = rr => xS().follow(rr);

    function ZS() {
      return xS().loaded()
    }
    const dS = function(rr, Wr, or) {
        let mr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => performance.now(),
          xr = 0;
        return async function(Vr, Zr) {
          let dr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !0;
          const Rr = ++xr,
            gr = mr() + Wr,
            Xr = await
          function(rr, Wr) {
            let or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {};
            return new Promise((mr => {
              const xr = setTimeout((() => {
                mr(null), rr.then((rr => {
                  null !== rr && (rr.joinedWithout(), or(rr))
                }))
              }), Wr);
              rr.then((rr => {
                clearTimeout(xr), mr(rr)
              }))
            }))
          }(rr(Vr), Wr, (rr => {
            Rr === xr && dr() && Zr(rr, mr() + Wr).catch((rr => {
              or("the texture pack step after the join failed", rr)
            }))
          }));
          return null === Xr ? null : Zr(Xr, gr)
        }
      }((rr => (0, IW.l)(rr) ? xS().request() : xS().forJoin()), kZ.b, mS),
      RS = function(rr, Wr) {
        let or = !1;
        return {
          setGamePackConfirm: rr => {
            or = null !== rr, Wr(rr)
          },
          packStep: (Wr, mr, xr) => rr(Wr, mr, (() => or && xr()))
        }
      }(dS, (rr => {
        xS().setGamePackConfirm(rr)
      }));

    function gS(rr) {
      RS.setGamePackConfirm(rr)
    }

    function XS() {
      if (CX || null !== qg || null === Ig || null === Jg) return;
      const {
        backend: rr,
        canvas: Wr,
        fallbackReason: or,
        adapterVendor: mr
      } = Jg, xr = Ig;
      Ig = null;
      try {
        qg = xr({
          backend: rr,
          canvas: Wr,
          fallbackReason: or,
          adapterVendor: mr,
          joinedGame: () => CX ? null : Wg,
          canSend: () => !CX && null !== Wg && Wg.conn === Sg,
          inGame: SS,
          shaderPackReach: () => {
            var rr, Wr;
            return null !== (rr = null === (Wr = wR) || void 0 === Wr ? void 0 : Wr.reachInJoinedGame()) && void 0 !== rr ? rr : null
          },
          rG: () => aR,
          msaa: () => Mg > 1,
          writeCmd: (rr, Wr, or) => null !== td && td(rr, Wr, or),
          takeFailedMeshJobs: () => {
            var rr, Wr;
            return null !== (rr = null === (Wr = ER) || void 0 === Wr ? void 0 : Wr.takeFailedMeshJobs()) && void 0 !== rr ? rr : 0
          },
          readLoadCounts: rr => {
            var Wr, or;
            return null !== (Wr = null === (or = ud) || void 0 === or ? void 0 : or.readLoadCounts(rr)) && void 0 !== Wr && Wr
          },
          mainStalled: (rr, Wr, or, mr) => {
            (0, bm.reportMainStall)(rr, Wr, or, mr, Pd)
          },
          JG: rr => {
            var Wr, or, mr;
            return null !== (Wr = null === (or = hg) || void 0 === or || null === (mr = or.JG) || void 0 === mr ? void 0 : mr.call(or, rr)) && void 0 !== Wr ? Wr : -1
          }
        })
      } catch (Vr) {
        console.error(`${Ud} the frame telemetry didn't start`, Vr)
      }
    }

    function nS(rr, Wr) {
      try {
        var or, mr, xr;
        const Vr = wg && null !== (or = null === (mr = ud) || void 0 === mr || null === (xr = mr.lastHeader) || void 0 === xr ? void 0 : xr.renderPending) && void 0 !== or ? or : 0;
        (0, jx.g)(Wr, rr, SS() && !(null !== LZ), Vr)
      } catch (Vr) {
        (0, jx.y)(), console.error(`${Ud} the quality steps stopped`, Vr)
      }
    }

    function SS() {
      return null !== Wg && nX === Wg && !CX
    }

    function ES(rr) {
      const Wr = qg;
      qg = null;
      try {
        null === Wr || void 0 === Wr || Wr.stop()
      } catch {}
      console.error(`${Ud} the frame telemetry threw: it stops`, rr)
    }

    function BS(rr) {
      var Wr, or, mr, xr;
      if ((0, pZ.b)().fire(rr), "message" === rr.type) {
        if (uR++, rr.LZ === so.Zc.ERROR && null !== mg) {
          var Vr;
          const {
            text: Wr,
            dropsCache: or
          } = (0, dW.j)((new TextDecoder).decode(rr.payload));
          ag ||= or, (null === (Vr = Kg) || void 0 === Vr ? void 0 : Vr.conn) === rr.conn && (Cg = Wr)
        } else if (rr.LZ === yo.tc.ResumeComplete) {
          var Zr;
          Ng = rr.conn, rr.conn === Bg && (Bg = 0, Sg = Eg.has(rr.conn) ? 0 : rr.conn), null === (Zr = Xg) || void 0 === Zr || Zr.resume.onResumeComplete(rr.conn)
        }
        return
      }
      rr.phase === so.H.Left ? TR = rr.conn : rr.phase === so.H.Activated && (null === (Wr = Kg) || void 0 === Wr ? void 0 : Wr.conn) === rr.conn ? Kg.activated = !0 : rr.phase === so.H.Resumed ? function(rr) {
        var Wr, or;
        Ug = rr;
        const mr = Xg;
        if (null === mr || 0 === mr.heldConn || (null === (Wr = dR) || void 0 === Wr ? void 0 : Wr.conn) !== rr || !dR.resume || null === gg) return;
        console.info(`${Ud} the game resumed on conn ${rr}, waiting for its InitialInfo`);
        const xr = mr.heldConn;
        mr.heldConn = 0, dR.resume = !1, gg.conn = rr, (null === (or = dg) || void 0 === or ? void 0 : or.conn) === xr && (dg = {
          conn: rr,
          info: dg.info
        }), ro.c.apply({
          shopInfo: null,
          _shopVersion: vW.b
        })
      }(rr.conn) : rr.phase === so.H.Held ? function(rr) {
        var Wr;
        const or = Xg,
          mr = null !== (Wr = null === or || void 0 === or ? void 0 : or.pendingHold) && void 0 !== Wr ? Wr : null;
        if (null !== or && null !== mr && mr.conn === rr) return or.pendingHold = null, or.heldConn = rr, Ug = 0, console.warn(`${Ud} the core holds the game, reconnecting`), void or.resume.onDropped(mr.token);
        if (rr === Ug) {
          Ug = 0;
          const Wr = ud;
          null === Wr || Wr.isStopped || (console.info(`${Ud} the core held again a resumed game the shell ended before its InitialInfo: closing it again`), Mn(Wr, "close", rr))
        }
      }(rr.conn) : rr.phase === so.H.Closed && (null === (or = Xg) || void 0 === or || null === (mr = or.pendingHold) || void 0 === mr ? void 0 : mr.conn) === rr.conn && (Xg.heldConn === rr.conn ? function(rr) {
        const Wr = rr.heldConn,
          or = rr.dropCode;
        Gn(rr, "refused"), console.info(`${Ud} the core didn't hold the game through its drop: it hadn't started`), queueMicrotask((() => {
          hn(Wr, !1), Un(Wr, or, "", !0)
        }))
      }(Xg) : Xg.pendingHold = null), rr.phase !== so.H.Held && rr.phase !== so.H.Left && rr.phase !== so.H.Closed || (Eg.add(rr.conn), rr.conn === Sg && (Sg = 0));
      const dr = Object.keys(so.H).find((Wr => so.H[Wr] === rr.phase)),
        Rr = 0 === rr.code ? "" : ` (code ${rr.code})`;
      console.info(`${Ud} conn ${rr.conn}: ${null!==dr&&void 0!==dr?dr:rr.phase}${Rr}, ${uR} raw messages so far`), (null === (xr = Wg) || void 0 === xr ? void 0 : xr.conn) !== rr.conn || rr.phase !== so.H.Left && rr.phase !== so.H.Closed || Vn(null), Zg !== rr.conn || rr.phase !== so.H.Left && rr.phase !== so.H.Closed || (Zg = null, null === Wg && null === mg && rZ.e.setGame(void 0));
      for (const Xr of [...fg]) try {
        Xr(rr.conn, rr.phase, rr.code)
      } catch (gr) {
        (0, io.n)(gr, `${Ud} a connection listener threw`)
      }
    }
    const NS = 9e4,
      US = 1e3;

    function zS() {
      (0, BZ.u)(), pX.forget(), null === Wg && null === mg || (0, im.e)(), queueMicrotask((() => {
        sn(), (0, bm.flushCrashReports)(pW.b).then(pW.f, pW.f)
      }))
    }

    function DS() {
      const rr = ud;
      null === rr || rr.isStopped || null === dR || qR || !rr.hasPendingCommands() || KS(rr, !1, "budget")
    }

    function pS(rr) {
      var Wr;
      const or = Wg;
      rr.persisted || null === or || (null === (Wr = dR) || void 0 === Wr ? void 0 : Wr.conn) !== or.conn || dR.left || or.leave()
    }

    function KS(rr, Wr, mr) {
      let xr = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3],
        Vr = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "other";
      const Zr = qR;
      qR = !0;
      try {
        const dr = rr.rings.net.cursor >= Fd;
        dr && "all" !== mr && !document.hidden && iS("backlog", `a shown tab's net-in is ${rr.rings.net.cursor} bytes behind: one frame reads it all`);
        return function(rr, Wr, mr, xr, Vr, Zr) {
          var dr, Rr, gr, Xr, nr;
          if (CX) return !1;
          const Sr = performance.now();
          if (dE(rr, lS), CX || rr.isStopped) return !1;
          vS() && hR("modelsIn");
          cn(), GR = performance.now();
          const Er = GR;
          TR = null, YR = !1, (0, ir.Q)(), null === (dr = pR) || void 0 === dr || dr.beforeFrame(), EV(GR, rr), (0, ir.J)(GR, QS), JR = !0;
          const Nr = Wr && IS();
          let zr;
          try {
            zr = rr.frame(GR, Nr, mr)
          } finally {
            JR = !1
          }
          if (!zr) return !1;
          const Dr = rr.lastFrameKind;
          null === (Rr = ug) || void 0 === Rr || Rr.frame(rr, Dr, {
            enteredMs: Sr,
            coreStartMs: Er,
            raf: Vr,
            nested: Zr,
            skippedAnimationFrames: HR
          }), Zr || (HR = 0);
          vg.observe(null !== (gr = null === (Xr = rr.lastHeader) || void 0 === Xr ? void 0 : Xr.chunksCancelled) && void 0 !== gr ? gr : 0);
          const pr = (0, Ko.e)(Dr);
          (function(rr) {
            null !== JZ && JZ.afterFrame(performance.now(), rr)
          })(pr), null === (nr = Tg) || void 0 === nr || nr.frame(rr, GR), Wr && (BX = pr);
          pr && ((0, Bo.b)(GR), ZX.frame(GR), zX.end());
          if (null !== qg) try {
            qg.frameRan(rr, GR, performance.now(), Dr)
          } catch (Lr) {
            ES(Lr)
          }
          "drawn" === Dr && eS() && function() {
            for (const rr of [...nZ]) rr()
          }();
          rr.forEachNetOut(MS);
          const Kr = dR;
          null !== TR && (null === Kr || void 0 === Kr ? void 0 : Kr.conn) === TR && JS(Kr, gW.n);
          tS(rr), SX.watching && function(rr) {
            const Wr = SX.frame(nX, rr.headerWord(yo.H.LoadSteps));
            if (null === Wr) return;
            setTimeout((() => {
              Wg === Wr && nX !== Wr && (0, Br.x)()
            }), 0)
          }(rr);
          (function(rr) {
            const Wr = 0 !== (rr.headerWord(yo.H.LoadSteps) & yo.Q.JoinPreload);
            Wr !== Vg && (Vg = Wr, (0, bm.setCrashAdPreload)(Wr), (0, Jm.W)())
          })(rr), Wr && (! function(rr) {
            var Wr, mr, xr, Vr, Zr;
            if (null === Wg || !IS()) return;
            const dr = rr.headerWord(yo.H.LoadSteps);
            null === VX || nX === Wg && !VX.frame(GR, 0 !== (dr & yo.U.TerrainDrawn)) || (VX = null);
            if (0 === (dr & yo.Q.PlayerBound)) return;
            const Rr = rr.lastHeader,
              gr = !wg || 0 === (null === Rr || void 0 === Rr ? void 0 : Rr.renderPending);
            !jg && gr && (jg = !0, performance.mark(ld));
            if (nX === Wg) return;
            const Xr = null !== (Wr = null === Rr || void 0 === Rr ? void 0 : Rr.firstView) && void 0 !== Wr ? Wr : so.gb.NotYet;
            if (wg && Xr === so.gb.NotYet) return void(0, mx.m)();
            if (Pg && (!0 !== (null === (mr = (0, Pr.i)()) || void 0 === mr ? void 0 : mr.isSessionLive) || !gr)) return;
            var nr;
            nX = Wg, zX.shown(), wg && null !== gg && (0, LV.e)(gg.game, null !== (nr = rr.firstViewTerrainCodes()) && void 0 !== nr ? nr : []);
            const Sr = Wg;
            if (setTimeout((() => {
                if (Wg === Sr) {
                  const rr = performance.now();
                  (0, mx.i)((() => {
                    Wg === Sr && (0, Br.v)(rr)
                  }))
                }
              }), 0), null === (xr = wR) || void 0 === xr || xr.playable(), function() {
                clearTimeout(ZR), ZR = setTimeout((() => {
                  SS() && XE((rr => {
                    let {
                      prefetchWorldgenWorker: Wr
                    } = rr;
                    Wr()
                  }))
                }), bd)
              }(), ho(Sr, nE), Pg) return;
            Pg = !0, dX.done(), ZX.shown(), performance.mark(QZ.b), null === (Vr = Tg) || void 0 === Vr || Vr.view(), (0, Qx.q)("render") && Promise.all([or.e(104), or.e(64)]).then((() => or(6794))).then((rr => {
              let {
                renderDebugPlayable: Wr
              } = rr;
              Wr()
            }), (rr => {
              console.warn("The render debug topic didn't load", rr)
            }));
            const Er = Math.round(performance.now()),
              Nr = rr.readViewQueuedPrograms();
            null !== Nr && (0, Br.J)("wasm_view_links", Er, (0, Ur.Db)(Nr));
            const zr = null === xX || null === oX ? 0 : Math.max(0, oX - xX),
              Dr = null === xX ? null : Math.max(0, Er - xX),
              pr = wg ? rr.readFirstViewWait(zr, null !== Dr && void 0 !== Dr ? Dr : 0) : null;
            null !== pr && (0, Br.F)(pr);
            let Kr = null;
            if (wg && Xr !== so.gb.Drawn) {
              const Wr = Xr === so.gb.HeldBackstop ? "held_draws" : "long",
                {
                  cause: or
                } = cS(rr);
              if (console.warn(`${Ud} playable at ${Er} ms on the first view's ${Wr} backstop, ${or}: it wasn't drawn whole in time`), Kr = {
                  backstop: Wr,
                  cause: or
                }, (0, Br.J)("wasm_view_backstop", Er, `${Wr}:${or}`), "long" === Wr) {
                var Lr, lr;
                const Wr = null !== (Lr = null === (lr = gg) || void 0 === lr ? void 0 : lr.game) && void 0 !== Lr ? Lr : "";
                VX = new Pm.e((() => {
                  const {
                    cause: or,
                    census: mr
                  } = cS(rr);
                  (0, bm.reportFirstViewNoTerrain)(Wr, or, mr, Pd), (0, yW.o)("noTerrain")
                }))
              }
            } else console.info(`${Ud} playable at ${Er} ms${wg?"":" (no renderer)"}`);
            null === (Zr = ug) || void 0 === Zr || Zr.playable({
              at: Er,
              sinceBoundMs: Dr,
              rendererBound: wg,
              shownBy: Kr
            }), setTimeout(tg, 0), (0, xo.g)().catch((rr => {
              console.error(`${Ud} item sprites didn't load, so item particles show the missing texture`, rr)
            })), qV.c.warm()
          }(rr), pr && null !== Wg && 0 !== (rr.headerWord(yo.H.LoadSteps) & yo.U.MeshLanded) && (EX = Wg), (0, HV.f)(null !== Wg && EX === Wg && nX !== Wg), (0, HV.g)(null !== Wg));
          (0, Sm.Q)(rr, {
            worldgen: gR,
            mesh: ER
          }),
          function(rr) {
            rr.forEachEvent(NV);
            for (const Wr of BV) try {
              (0, RV.d)(Wr)
            } catch (Lr) {
              if ((0, io.h)(Lr)) {
                rr.crashOn(Sm.j, Lr);
                break
              }
              console.error(`${XV} an input action listener threw`, Lr)
            }
            BV.length = 0
          }(rr), xr && (0, po.e)();
          return !rr.isStopped
        }(rr, Wr, "all" === mr || dr, xr, "animationFrame" === Vr && !Zr, Zr)
      } finally {
        qR = Zr, Zr || (eR = performance.now(), mn())
      }
    }

    function LS(rr) {
      console.error(`${Ud} a frame-start listener threw`, rr)
    }

    function lS() {
      var rr, Wr, or, mr;
      null === (rr = LR) || void 0 === rr || rr.drain(td, ed), null === (Wr = CR) || void 0 === Wr || Wr.drain(td), null === (or = AR) || void 0 === or || or.drain(performance.now()), Gg(td), null === (mr = FR) || void 0 === mr || mr.drain()
    }

    function QS(rr) {
      console.error(`${Ud} a before-frame listener threw`, rr)
    }

    function FS(rr) {
      var Wr, or;
      const mr = ud;
      if (null === mr) return;
      if (AS()) return void ZX.shown();
      const xr = ZX.end(rr, performance.now());
      if (null === xr) return;
      const {
        cause: Vr,
        census: Zr,
        loadSteps: dr
      } = cS(mr), Rr = {
        cause: Vr,
        bound: 0 !== (dr & yo.Q.PlayerBound),
        preload: 0 !== (dr & yo.Q.JoinPreload),
        startupLoaded: IS(),
        renderPending: null !== (Wr = null === (or = mr.lastHeader) || void 0 === or ? void 0 : or.renderPending) && void 0 !== Wr ? Wr : 0,
        wait: mr.readFirstViewWait(0, 0),
        canvasEmpty: null !== Jg && (0, jm.d)(Jg.element, Jg.canvas)
      };
      Rr.bound && null === Rr.wait && console.warn(`${Ud} the first view's wait couldn't be read as the load ended: its report says lacked none`), (0, bm.reportFirstViewUnshown)(XX, xr, Rr, Zr, Pd), "hidden" !== rr && "pagehide" !== rr || (0, bm.flushCrashReports)(pW.b)
    }

    function aS() {
      document.hidden ? (UX = !0, FS("hidden")) : ZX.pageShown(performance.now())
    }

    function CS() {
      FS(document.hidden ? "hidden" : "pagehide")
    }

    function AS() {
      var rr;
      return !0 === (null === (rr = ud) || void 0 === rr ? void 0 : rr.isStopped) || CX || (0, BZ.d)()
    }

    function fS() {
      var rr, Wr, or;
      return null !== (rr = null !== (Wr = null === (or = gg) || void 0 === or ? void 0 : or.game) && void 0 !== Wr ? Wr : xg) && void 0 !== rr ? rr : ""
    }

    function wS() {
      RX || (RX = !0, dX.start(performance.now(), document.hidden, rR && null !== ud ? "core_ready" : "boot") && (gX = !0, document.addEventListener("visibilitychange", kS), window.addEventListener("pagehide", hS), KX && (Rr.l.subscribe("leftPlayPage", (() => {
        OS("left")
      })), Rr.l.subscribe("joinFailed", (() => {
        dX.done()
      }))), (0, bm.warmCrashCounts)()))
    }

    function OS(rr) {
      var Wr, or;
      if (AS() || "left" !== rr && KX && !(0, Bm.d)(window.location.pathname)) return void dX.done();
      const mr = performance.now(),
        xr = dX.end(rr, mr);
      if (null === xr) return;
      const Vr = null !== (Wr = null === (or = (0, nr.d)()) || void 0 === or ? void 0 : or.endedAt) && void 0 !== Wr ? Wr : null,
        Zr = (0, nr.f)() ? "showing" : null !== Vr && Vr >= mr - xr.waitedMs ? "shown" : "none";
      (0, bm.reportBootUnshown)(fS(), xr, {
        matchmaking: (0, oo.d)(),
        pack: (0, Nr.e)(),
        videoAd: Zr
      }, Pd), "hidden" !== rr && "pagehide" !== rr || (0, bm.flushCrashReports)(pW.b)
    }

    function kS() {
      document.hidden ? OS("hidden") : dX.pageShown(performance.now())
    }

    function hS() {
      OS(document.hidden ? "hidden" : "pagehide")
    }

    function cS(rr) {
      const Wr = (0, Pr.i)(),
        or = (0, Pr.q)(),
        mr = null === Wr || null === or ? null : or.readDrawCensus(Wr.api),
        xr = rr.headerWord(yo.H.LoadSteps);
      return {
        cause: (0, Pm.k)(xr, mr),
        census: mr,
        loadSteps: xr
      }
    }
    const bS = {
      WorldgenQueued: "wasm_worldgen_queued",
      WorldgenGenerated: "wasm_worldgen_generated",
      ChunkRequested: "wasm_chunk_requested",
      ChunkStored: "wasm_chunk_stored",
      MeshLanded: "wasm_mesh_landed",
      PlayerChunk: "wasm_player_chunk",
      TerrainDrawn: "wasm_terrain_drawn"
    };

    function GS(rr) {
      return Object.entries(bS).filter((Wr => {
        let [or] = Wr;
        return 0 !== (rr & yo.U[or])
      })).map((rr => {
        let [, Wr] = rr;
        return Wr
      }))
    }

    function tS(rr) {
      var Wr;
      if (Pg) return void
      function(rr) {
        var Wr;
        const or = !0 === (null === (Wr = Kg) || void 0 === Wr ? void 0 : Wr.activated) ? Kg.join : null,
          mr = WX.take(rr.headerWord(yo.H.LoadSteps), {
            activated: or,
            joining: mg,
            joined: null !== Wg
          });
        if (0 === mr) return;
        const xr = performance.now();
        for (const Vr of GS(mr))(0, Br.A)(Vr, xr)
      }(rr);
      if (null === oX && IS() && (oX = performance.now()), null === Wg || 0 === (rr.headerWord(yo.H.LoadSteps) & yo.Q.PlayerBound) ? xX = null : xX ??= performance.now(), null === mg && null === Wg) return;
      null === oX || mX || (mX = !0, (0, Br.J)("wasm_startup_loaded", oX));
      let or = 0;
      null !== Wg ? or = -1 : !0 === (null === (Wr = Kg) || void 0 === Wr ? void 0 : Wr.activated) && (or = ~yo.U.TerrainDrawn);
      const mr = rr.headerWord(yo.H.LoadSteps) & or & ~rX;
      if (0 === mr) return;
      rX |= mr;
      const xr = performance.now();
      0 !== (mr & yo.U.PlayerChunk) && (dX.done(), ZX.playerChunk(xr, document.hidden), XX = fS(), (0, bm.warmCrashCounts)());
      for (const Vr of GS(mr))(0, Br.J)(Vr, xr)
    }

    function eS() {
      return wg && IS()
    }

    function IS() {
      return fR && vS()
    }

    function vS() {
      return null === LR || LR.startupDone
    }

    function MS(rr, Wr) {
      const or = dR;
      (null === or || void 0 === or ? void 0 : or.conn) === rr ? JS(or, Wr) : iR++
    }

    function JS(rr, Wr) {
      const {
        ws: or
      } = rr;
      return or.readyState === WebSocket.OPEN ? (or.send(Wr), !0) : or.readyState === WebSocket.CONNECTING && rr.pendingBytes + Wr.byteLength <= Od ? (rr.pending.push(Wr.slice()), rr.pendingBytes += Wr.byteLength, !0) : (iR++, !1)
    }

    function qS() {
      return null !== Wg && eS()
    }

    function HS() {
      var rr, Wr, or, mr, xr, Vr, Zr, dr, Rr, gr, Xr, nr, Sr, Er, Br, Nr, Ur, zr, Dr;
      CX = !0, NX.stop(), zX.end(), (0, tZ.endLookDebugTake)(), JZ = null, bn(), (0, ir.N)().unlockPointer(), (0, ir.K)(null), null === (rr = KR) || void 0 === rr || rr(), KR = null, null === (Wr = (0, Pr.q)()) || void 0 === Wr || Wr.followCursorAim(null), (0, po.y)(), (0, Pr.h)(), yd.stop(), null === (or = sg) || void 0 === or || or(), sg = null, null === (mr = yg) || void 0 === mr || mr(), yg = null, null === (xr = ig) || void 0 === xr || xr(), ig = null, null === (Vr = qg) || void 0 === Vr || Vr.stop(), qg = null, null === (Zr = Hg) || void 0 === Zr || Zr.stop(), Hg = null, (0, xx.k)(null), null === (dr = RR) || void 0 === dr || dr(), RR = null, null === (Rr = gR) || void 0 === Rr || Rr.stop(), gR = null, null === (gr = ER) || void 0 === gr || gr.stop(), ER = null, null !== (Xr = Yd) && void 0 !== Xr && null !== (nr = Xr.textures) && void 0 !== nr && nr.assets && (0, iV.j)(null), null === (Sr = Yd) || void 0 === Sr || Sr.stop(), Yd = null, sd = null;
      const pr = BR;
      BR = null, pr && (pr.stop(), VE(pr)), null === (Er = CR) || void 0 === Er || Er.dispose(), CR = null, null === (Br = AR) || void 0 === Br || Br.dispose(), AR = null, LR = null, null === (Nr = QR) || void 0 === Nr || Nr(), QR = null, null === (Ur = DR) || void 0 === Ur || Ur(), DR = null, null !== MR && (clearTimeout(MR), MR = null), null === (zr = pR) || void 0 === zr || zr.stop(), pR = null, iX(), rZ.e.release(), An();
      const Kr = FR;
      FR = null;
      try {
        null === Kr || void 0 === Kr || Kr.dispose()
      } catch (Lr) {
        console.warn(`${Ud} the sky's images didn't release`, Lr)
      }(0, uV.d)(null), null === (Dr = qd) || void 0 === Dr || Dr.pagePreviews().endSession(null === (0, MW.r)())
    }

    function uS(rr) {
      if (!(0, YW.h)() || null !== kX) return;
      let Wr = null,
        or = null,
        mr = !1;
      const xr = {
        cancel: () => {
          var rr;
          mr = !0, null !== Wr && (clearTimeout(Wr), Wr = null), null === (rr = or) || void 0 === rr || rr(), or = null, kX === xr && (kX = null)
        }
      };
      kX = xr;
      let Vr = performance.now();
      const Zr = () => {
          Wr = setTimeout(dr, 500)
        },
        dr = () => {
          var dr, Rr;
          if (Wr = null, mr) return;
          const gr = (Xr = function(rr) {
            var Wr, or;
            const mr = ud;
            return {
              on: (0, YW.h)(),
              playPage: KX,
              sessionLive: rR && null !== mr && !mr.isStopped && !CX && !OX,
              inGame: null !== Wg || null !== mg || null !== Kg,
              replay: rr,
              leaveShown: null !== Qg || null !== Xg,
              socketOpen: null !== dR && !dR.left,
              leaveUnwalked: YR || qR || JR,
              previewsOpen: null !== qd && !qd.pagePreviews().canDropInstance(),
              previewsStopped: null !== (Wr = null === (or = qd) || void 0 === or ? void 0 : or.pagePreviews().isStopped) && void 0 !== Wr && Wr,
              loaderCan: (0, JW.d)()
            }
          }(rr())).on ? Xr.playPage ? Xr.sessionLive ? Xr.inGame ? {
            reason: "inGame",
            wait: "never"
          } : Xr.replay ? {
            reason: "replay",
            wait: "never"
          } : Xr.leaveShown ? {
            reason: "leaveShown",
            wait: "never"
          } : Xr.loaderCan ? Xr.previewsStopped ? {
            reason: "previewsStopped",
            wait: "never"
          } : Xr.socketOpen ? {
            reason: "socketOpen",
            wait: "poll"
          } : Xr.leaveUnwalked ? {
            reason: "leaveUnwalked",
            wait: "poll"
          } : Xr.previewsOpen ? {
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
          var Xr;
          if (null === gr) return xr.cancel(), void
          function() {
            var rr, Wr, or, mr, xr, Vr, Zr, dr;
            const Rr = ud;
            if (null === Rr) return;
            const gr = performance.now();
            let Xr = null;
            try {
              Xr = (0, MW.v)()
            } catch {
              Xr = null
            }
            const nr = null === Xr ? 0 : Xr.buffer.byteLength / 1048576;
            Rr.retire(), HS(), null === (rr = wX) || void 0 === rr || rr(), wX = null;
            const Sr = null === (Wr = null === (or = qd) || void 0 === or ? void 0 : or.pagePreviews().dropInstance()) || void 0 === Wr || Wr;
            null === (mr = fX) || void 0 === mr || null === (xr = mr.__destroy_into_raw) || void 0 === xr || xr.call(mr), fX = null, ud = null, jd = null, td = null, ed = null, wg = !1, hg = null, Og = null, Jg = null, wR = null, fR = !1, qX.forgetInstance(), null === (Vr = qd) || void 0 === Vr || Vr.pageBuiltInAnimationPack().forgetInstance(), null === (Zr = bo.wasmNetReady) || void 0 === Zr || Zr.call(bo, (() => 0)), delete window[fZ], NR = null;
            const Er = QX;
            if (QX = null, FX = null === Er ? 0 : Qo(Er), null === (dr = lX) || void 0 === dr || dr.remove(), lX = null, !Sr) return void yn("the previews kept the page's renderer as the core recycled");
            try {
              var Br;
              null === (Br = Xr) || void 0 === Br || Br.grow(0)
            } catch (Nr) {
              console.warn(`${Ud} the old core's memory would not detach its views`, Nr)
            }
            if (!(0, JW.t)()) return void yn("the loader kept the core's instance as it recycled");
            Xr = null, rR = !1, mR = oR(), CX = !1, OX = !0, hX++, yd.resume(), (0, BZ.b)(), globalThis.__bloxdCoreRecycles = hX, console.info(`${Ud} core recycled: ${nr.toFixed(1)} MiB wasm memory dropped in ${Math.round(performance.now()-gr)} ms`)
          }();
          const nr = null !== (dr = null === (Rr = qd) || void 0 === Rr ? void 0 : Rr.pagePreviews()) && void 0 !== dr ? dr : null;
          if ("previews" !== gr.wait || null === nr) return "poll" !== gr.wait || performance.now() - Vr >= 15e3 ? (xr.cancel(), void console.info(`${Ud} core kept: ${gr.reason}`)) : void Zr();
          or = nr.onIdle((() => {
            or = null, mr || (Vr = performance.now(), Zr())
          }))
        };
      (0, YW.d)().then((rr => {
        if (!mr) {
          if (null !== rr) return xr.cancel(), void console.info(`${Ud} core kept: ${rr}`);
          Vr = performance.now(), Zr()
        }
      }))
    }

    function TS() {
      yd.freeSounds()
    }

    function YS() {
      var rr;
      if (null === (rr = kX) || void 0 === rr || rr.cancel(), !OX) return;
      OX = !1;
      const Wr = performance.now();
      MX(AX, (() => {})), mR.then((rr => {
        console.info(`${Ud} core rebooted after recycle ${hX}: ${null===rr?"failed":"running"} in ${Math.round(performance.now()-Wr)} ms`)
      }))
    }

    function sS(rr, Wr) {
      var or, mr;
      const xr = null !== (or = null === (mr = BR) || void 0 === mr ? void 0 : mr.details()) && void 0 !== or ? or : {},
        Vr = rr.site === Dd || rr.site === pd || rr.site === bm.RENDER_RELOAD_SITE || rr.site === Kd ? rr.error instanceof WebAssembly.RuntimeError || rr.error instanceof Vm.e : !(0, gm.A)(rr.error) && (0, Sm.J)(rr);
      Vr && rr.error instanceof Error && (0, MW.V)(rr.error);
      const Zr = Vr || rr.site === Sm.u ? (0, bm.readTrap)(rr.error) : null,
        dr = null !== Zr && (0, jo.e)(Zr.kind, Zr.refusedBytes) ? Zr.refusedBytes : 0,
        Rr = (0, Om.m)(),
        gr = null === NR ? (0, vV.m)(function() {
          try {
            return (0, MW.v)().buffer.byteLength
          } catch {
            return 0
          }
        }(), dr, Rr) : NR.ceilingMayRefuse(dr, Rr),
        Xr = dr > 0 && !gr && Pn() && !(0, BZ.d)() ? (0, Om.o)() : void 0;
      var nr;
      if (HS(), (0, BZ.d)()) return pX.releaseNow(), console.warn(`${Ud} the session stopped at ${rr.site} as the page reloads`, rr.error), void((0, gm.A)(rr.error) || (null === (nr = rr.header) || void 0 === nr ? void 0 : nr.lastError) === so.N.CoreBusy || (0, bm.reportStoppedCore)(rr, Wr, Zr, {
        memoryDetails: xr,
        memoryStep: Xr
      }));
      (0, bm.showCrash)(rr, Wr, Zr, {
        memoryDetails: xr,
        memoryStep: Xr
      })
    }

    function yS(rr) {
      var Wr, or;
      let {
        text: mr,
        reload: xr,
        stillBlocked: Vr
      } = rr;
      if (aX) return;
      aX = !0, dX.done(), (0, Jm.cb)(), null === (Wr = Qg) || void 0 === Wr || Wr.abort(), Qg = null, rZ.e.release();
      const Zr = KX ? null !== (or = mr.cancel) && void 0 !== or ? or : "general:back" : null;
      !async function(rr, Wr, or) {
        let mr = rr;
        for (; await GW(mr) && Wr;) {
          if (null === or || ao(!1) || ao(!0)) return void(0, pW.f)();
          mr = or
        }
        KX && (0, pW.c)("/")
      }({
        ...mr,
        cancel: Zr
      }, xr, null === Vr ? null : {
        ...Vr,
        cancel: Zr
      })
    }

    function iS(rr, Wr) {
      const or = performance.now();
      return !(or - sR[rr] < kd) && (sR[rr] = or, console.warn(`${Ud} ${Wr}`), !0)
    }

    function PS(rr) {
      const {
        input: Wr,
        net: or,
        worker: mr
      } = rr.rings, xr = rr.optionsDropped, Vr = Wr.dropped + xr + or.dropped + mr.dropped + iR;
      Vr !== yR && iS("dropped", `${Vr} records dropped so far (input ${Wr.dropped}, options ${xr}, net ${or.dropped}, worker ${mr.dropped}, net-out ${iR})`) && (yR = Vr)
    }

    function jS() {
      var rr, Wr;
      const or = (0, Mm.c)();
      if (null === or) return null;
      const mr = (0, ym.e)(or);
      return {
        ...mr,
        horizontal: Math.min(mr.horizontal, null !== (rr = null === (Wr = BR) || void 0 === Wr ? void 0 : Wr.shedDistanceInUse()) && void 0 !== rr ? rr : 1 / 0)
      }
    }
    const rE = new WeakSet;

    function WE(rr) {
      var Wr, or;
      return {
        samples: wg ? Mg : null,
        sunShadows: rr,
        renderDistance: null !== (Wr = null === (or = jS()) || void 0 === or ? void 0 : or.horizontal) && void 0 !== Wr ? Wr : null
      }
    }

    function oE(rr) {
      xg = rr, (0, Jm.W)()
    }

    function mE() {
      var rr, Wr, or;
      const mr = jS();
      return {
        ...null === (rr = BR) || void 0 === rr ? void 0 : rr.pageKillSnapshot(),
        renderDistance: null !== (Wr = null === mr || void 0 === mr ? void 0 : mr.horizontal) && void 0 !== Wr ? Wr : null,
        renderDistanceVertical: null !== (or = null === mr || void 0 === mr ? void 0 : mr.vertical) && void 0 !== or ? or : null,
        chunkCap: UR,
        budgetBasis: zR,
        renderBackend: (0, BZ.L)(),
        adPreload: Vg,
        ...hX > 0 && {
          coreRecycles: hX
        },
        ...(0, qm.e)(xg)
      }
    }

    function xE() {
      var rr, Wr, or, mr;
      if (null === BR) return OX ? function() {
        const rr = new bZ.c(null, {
            storedChunks: () => 0,
            gpuBytes: () => FX,
            jsHeapBytes: bZ.k,
            jsHeapFloorBytes: (0, bZ.i)((0, Tm.b)())
          }),
          Wr = (0, MW.U)() ? (0, MW.v)().buffer.byteLength : 0;
        return rr.read(Wr), {
          wasmMainMiB: Math.round(Wr / 1048576 * 10) / 10,
          wasmWorkersMiB: 0,
          coreRecycles: hX,
          ...rr.snapshot(),
          renderBackend: (0, BZ.L)(),
          dpr: window.devicePixelRatio
        }
      }() : {};
      const xr = null !== (rr = null === (Wr = Jg) || void 0 === Wr ? void 0 : Wr.canvas) && void 0 !== rr ? rr : null;
      return {
        ...BR.pageKillSnapshot(),
        renderBackend: (0, BZ.L)(),
        canvasW: null !== (or = null === xr || void 0 === xr ? void 0 : xr.width) && void 0 !== or ? or : null,
        canvasH: null !== (mr = null === xr || void 0 === xr ? void 0 : xr.height) && void 0 !== mr ? mr : null,
        canvasMP: null === xr ? null : Math.round(xr.width * xr.height / 1e5) / 10,
        dpr: window.devicePixelRatio,
        msaa: null === xr ? null : Mg,
        ...hX > 0 && {
          coreRecycles: hX
        }
      }
    }

    function VE(rr) {
      var Wr;
      console.info(`${Ud} wasm memory at the session's end`, rr.details());
      const {
        wasmMainMiB: or,
        wasmWorkersMiB: mr,
        peakStoredChunks: xr
      } = rr.pageKillSnapshot(), Vr = navigator.deviceMemory;
      (0, zr.logClientMeasurement)("wasm_memory_end", {
        wasmMainMiB: or,
        wasmWorkersMiB: mr,
        peakStoredChunks: xr
      }, {
        client: "wasm",
        renderBackend: null !== (Wr = (0, BZ.L)()) && void 0 !== Wr ? Wr : "none",
        os: (0, Hm.getOperatingSystem)(),
        deviceMemory: String(null !== Vr && void 0 !== Vr ? Vr : "unreported")
      })
    }

    function ZE() {
      null !== BR && (BR.refreshStats(), VE(BR))
    }

    function dE(rr, Wr) {
      if (!rr.isStopped) try {
        Wr()
      } catch (or) {
        rr.crash(Sm.x, or)
      }
    }

    function RE() {
      return XR ??= or.e(96).then((() => or(54275))).catch((rr => {
        throw XR = null, rr
      })), XR
    }
    async function gE() {
      const {
        createWorldgenWorker: rr,
        worldgenWorkerReady: Wr
      } = await RE();
      return await Wr(), rr
    }

    function XE(rr) {
      var Wr;
      null === (Wr = XR) || void 0 === Wr || Wr.then(rr, (() => {}))
    }
    const nE = {
      joined: () => Wg,
      halted: () => CX
    };

    function SE() {
      return performance.now() - Math.max(eR, IR) >= hd
    }

    function EE(rr) {
      const Wr = document.hidden || vR ? "all" : "budget";
      vR = !0;
      const or = KS(rr, !1, Wr);
      var mr;
      or && (PS(rr), null === (mr = BR) || void 0 === mr || mr.afterFrame());
      return or
    }

    function BE(rr) {
      rr.isStopped || 0 === rr.rings.net.cursor || SE() && !EE(rr) || rr.rings.net.cursor > 0 && performance.now() - IR >= hd / 2 && function(rr) {
        MR ??= setTimeout((() => {
          MR = null, BE(rr)
        }), hd)
      }(rr)
    }

    function NE(rr, Wr) {
      return async function(rr, Wr, or) {
        let {
          stop: mr,
          stillWanted: xr,
          beforeReload: Vr
        } = or;
        const Zr = await (0, KV.n)(rr, {
          stillWanted: xr,
          beforeReload: async () => {
            mr(), await Promise.all([(0, bm.flushCrashReports)(pW.b), null === Vr || void 0 === Vr ? void 0 : Vr()])
          },
          reload: pW.f
        });
        return Zr || Wr(), Zr
      }(rr, Wr, {
        ...arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        stop: HS
      })
    }
    let UE = !1;

    function zE() {
      return UE = !0, async function(rr, Wr, mr) {
        const {
          gamePackSource: xr
        } = await or.e(149).then((() => or(42300)));
        await RS.packStep(rr, ((or, Vr) => or.packForGame(rr, xr(Wr), Vr, mr)), mr)
      }(...arguments)
    }

    function DE(rr) {
      ! function(rr, Wr) {
        rr((rr => {
          null === rr || void 0 === rr || rr.subscribe((rr => {
            let {
              pack: or,
              gameSource: mr
            } = rr;
            Wr(null === mr || null === or ? null : {
              pack: or,
              source: "" === mr ? null : mr
            })
          }))
        }))
      }(VS, rr)
    }
    let pE = !1,
      KE = null,
      LE = !1,
      lE = !1;

    function QE() {
      var rr;
      pE || (pE = !0, cW = (rr, Wr) => (0, FW.s)(aW.h.get().getCurrentLanguageCode(), rr, Wr), vX("play", zW), (0, Sr.p)(new tE), dr.gameBridge.attach(ZW), wE().catch((() => {})), (0, Pr.s)((rr => {
        fW(rr.setTextHost)
      })), rr = CE, Fg.add(rr), function(rr) {
        for (const Wr of OR) rr(Wr);
        kR.add(rr)
      }((rr => {
        aE(FE[rr])
      })))
    }
    const FE = {
      booted: Vr.m.INITIALISE_NOA,
      texturesIn: Vr.m.REGISTRATION,
      modelsIn: Vr.m.SETUP_LIFEFORMS
    };

    function aE(rr) {
      Rr.l.Un("matchmakeAndPlayStepCompleted", {
        step: rr,
        totalSubSteps: 1
      })
    }

    function CE(rr) {
      if (!LE) return;
      const {
        gameNameWithVariation: Wr,
        lobbyName: or
      } = (0, Sr.c)();
      if (rr.code === mr.b.serverUpdating.code && !(0, Sr.k)()) return (new tE).leaveLive(), void fE(Wr, or);
      ur.e.leftGame(Wr, rr.code), Rr.l.Un("unwantedLeftGame", {
        reason: AE(rr),
        requiresRefresh: rr.requiresRefresh,
        canReconnect: null !== rr.reconnect,
        automaticallyReconnect: rr.reconnecting,
        canPlayAgain: rr.canPlayAgain,
        gameNameWithVariation: Wr,
        lobbyName: or,
        leaveCode: rr.code
      }), (new tE).leaveLive()
    }

    function AE(rr) {
      return null !== rr.reasonKey ? {
        translationKey: rr.reasonKey
      } : "gameOrPluginKick" === rr.name ? (0, tW.b)(rr.reason) : `You have disconnected from the server.\n${rr.reason}`
    }

    function fE(rr, Wr) {
      var mr;
      mr = (0, gr.t)(rr, Wr), Promise.resolve().then((() => or(1806))).then((rr => {
        let {
          navigatePreserveSearch: Wr
        } = rr;
        Wr(mr)
      })).catch((rr => {
        console.warn("[bloxd-wasm-client] the page's router didn't navigate: loading the page instead", rr), (0, pW.c)(mr)
      }))
    }

    function wE() {
      return KE ??= Promise.all([or.e(97), or.e(101), or.e(98), or.e(100), or.e(102), or.e(99), or.e(119), or.e(308), or.e(309), or.e(118), or.e(290), or.e(278), or.e(123), or.e(61)]).then((() => or(42239))).then((rr => {
        try {
          rr.attachPlayGameSources()
        } catch (Wr) {
          throw console.error("[bloxd-wasm-client] the play sources did not attach", Wr),
            function(rr) {
              mR.then((Wr => {
                null === Wr || Wr.isStopped || CX ? console.warn(`${Ud} the play sources threw as they attached, after the client stopped`, rr) : sS({
                  site: Kd,
                  error: rr,
                  header: null
                }, Pd)
              }))
            }(Wr), Wr
        }
      }), (rr => {
        throw KE = null, new Pr.e(rr)
      })), KE
    }

    function OE() {
      const rr = (0, RW.d)().catch((rr => {
        throw new Pr.e(rr)
      }));
      return Promise.all([wE(), rr]).then((() => {}))
    }
    async function kE(rr, Wr) {
      QE(), UE = !0, LE = !0;
      let or = {
          place: rr.place,
          matchedAt: rr.matchedAt
        },
        Zr = rr.place.gameNameWithVariation;
      const dr = (0, nr.f)();
      let Rr = null;
      const gr = await uX({
        matchmake: async () => {
          let Wr = or;
          if (or = null, null === Wr) {
            const or = await rr.rematch();
            if (or.isError()) throw Rr = or.asError().forward(), new Error(or.asError().message);
            Wr = {
              place: or.getValue(),
              matchedAt: performance.now()
            }
          }
          Zr = Wr.place.gameNameWithVariation, await (0, Nr.f)();
          return {
            target: await (0, nW.g)(rr.userContext, Wr.place, ZS(), dr),
            matchedAt: Wr.matchedAt,
            freshMs: nW.e
          }
        },
        pageReady: OE,
        onFailure: (rr, Wr) => {
          null === Rr && function(rr, Wr) {
            dX.done(), (0, bm.reportPageJoinFailure)(rr, Pd, Wr)
          }(rr, {
            sinceJoinStartMs: Wr,
            game: Zr
          })
        },
        rejoin: () => () => {},
        invalidateTrafficCode: () => rr.userContext.invalidateTrafficCode(),
        signal: Wr
      });
      switch (gr.kind) {
        case "joined":
          if (dr) {
            setTimeout((() => {
              Ir.ready()
            }), 0);
            const {
              game: rr
            } = gr;
            (0, nr.s)((() => {
              rr.endJoinAd() && ((0, Br.z)(), Ir.adEnded())
            }))
          }
          return lE || (lE = !0, qr.g.setItem(Mr.xb, qr.g.getItem(Mr.xb) + 1), (0, Jr.is99NightsCrazyGamesBundle)() && qr.g.setItem(Mr.ub, qr.g.getItem(Mr.ub) + 1)), LE ? (aE(Vr.m.CONNECT_TO_GAME_SERVER), aE(Vr.m.SHADER_PACK), function() {
            var rr, Wr;
            return null !== (rr = null === (Wr = wR) || void 0 === Wr ? void 0 : Wr.runsInJoinedGame()) && void 0 !== rr && rr
          }() && (0, vr.reportShaderPackSession)(rr.userContext, Zr).catch((rr => {
            console.error("Failed to report the shader pack session", rr)
          })), function() {
            const rr = function() {
              var rr, Wr;
              return null !== (rr = null === (Wr = wR) || void 0 === Wr ? void 0 : Wr.couldntRunInJoinedGame()) && void 0 !== rr ? rr : null
            }();
            null !== rr && (0, vr.reportShaderPackCouldntRun)(rr)
          }(), xr.b.value(void 0)) : GE("The server ended the game as it joined");
        case "failed":
          if (!gr.reloading) {
            if (null !== Rr) return Rr;
            if ((gr.error instanceof gW.q || gr.error instanceof gW.e) && gr.error.code === mr.b.serverUpdating.code) {
              if (Wr.aborted) return GE("Left the game while it loaded");
              const {
                gameNameWithVariation: rr,
                lobbyName: or
              } = (0, Sr.c)();
              return fE(rr, or), GE("The server is updating")
            }
            return gr.error instanceof DW.b ? xr.b.errorWithCode(gr.error.messageKey, Vr.m.SHADER_PACK, {
              severity: "medium"
            }) : xr.b.errorWithCode(function(rr) {
              if (rr instanceof gW.z || rr instanceof sr.e) return rr.message;
              if (hE(rr)) return (0, dW.i)(rr.code, rr.serverText);
              return dW.e
            }(gr.error), Vr.m.CONNECT_TO_GAME_SERVER, {
              error: cE(gr.error) ? gr.error : void 0,
              severity: bE(gr.error),
              gameServerUnreachable: (0, XW.b)(gr.error),
              joinFailure: (0, XW.h)(gr.error),
              rematch: (0, Tr.d)(gr.error),
              gameRefused: (0, Yr.d)(gr.error)
            })
          }
          return GE("Reloading into the new build");
        case "stopped":
          return GE("The game client stopped, and shows why");
        case "uW":
          return GE("Left the game while it loaded")
      }
    }

    function hE(rr) {
      return rr instanceof gW.q || rr instanceof gW.e && "attach" !== rr.stage
    }

    function cE(rr) {
      return !(rr instanceof gW.z) && !hE(rr) && void 0 === (0, XW.b)(rr)
    }

    function bE(rr) {
      return hE(rr) ? rr instanceof gW.e && (0, dW.g)(rr.code).requiresRefresh ? "medium" : "low" : cE(rr) || rr instanceof gW.z ? "medium" : "low"
    }

    function GE(rr) {
      return xr.b.errorWithCode(rr, Vr.m.CONNECT_TO_GAME_SERVER, {
        severity: "low",
        uW: !0
      })
    }
    class tE {
      leave(rr) {
        if ((0, yr.c)()) {
          var Wr, or;
          if ((0, Zr.c)()) return;
          (0, Er.e)(!0 === (null === (Wr = (0, yr.i)()) || void 0 === Wr || null === (or = Wr.currentViewer) || void 0 === or ? void 0 : or.unsavedChanges), rr)
        } else this.leaveLive()
      }
      leaveLive() {
        var rr;
        UE && (null === (rr = ZS()) || void 0 === rr || rr.endGamePack());
        if (!LE) return;
        LE = !1, (0, Hr.h)();
        try {
          var Wr;
          null === (Wr = (0, Pr.q)()) || void 0 === Wr || Wr.clearWasmCameraScreen()
        } catch (mr) {
          console.error("[bloxd-wasm-client] the camera screen didn't clear", mr)
        }
        const {
          gameNameWithVariation: or
        } = (0, Sr.c)();
        try {
          Rn()
        } finally {
          (0, Sr.q)({
            websocketUrl: null
          }), Rr.l.Un("leaveGame", {
            gameNameWithVariation: or
          }), (0, Xr.P)(), uS(yr.c)
        }
      }
      isReplay() {
        return (0, yr.c)()
      }
    }
  },
  42142: (rr, Wr, or) => {
    or.d(Wr, {
      c: () => xr,
      g: () => mr,
      j: () => dr,
      k: () => Zr
    });
    const mr = 12e4,
      xr = 3e4,
      Vr = {
        hidden: () => "undefined" !== typeof document && document.hidden,
        listen: rr => "undefined" === typeof document ? () => {} : (document.addEventListener("visibilitychange", rr), () => {
          document.removeEventListener("visibilitychange", rr)
        })
      };

    function Zr(rr) {
      return `it sent no start within ${Math.round(rr)} ms`
    }
    class dr {
      constructor(rr, Wr) {
        let or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => performance.now(),
          mr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Vr;
        this.timeoutMs = rr, this.onTimeout = Wr, this.now = or, this.visibility = mr, this.timer = null, this.counted = 0, this.step = null, this.unlisten = void 0, this.unlisten = mr.listen((() => {
          this.onVisibility()
        })), mr.hidden() || this.next()
      }
      cancel() {
        this.pause(), this.unlisten()
      }
      onVisibility() {
        this.visibility.hidden() ? (this.counted += this.credit(), this.pause()) : null === this.timer && this.next()
      }
      credit() {
        const rr = this.step;
        return null === rr ? 0 : Math.min(this.now() - rr.at, rr.ms)
      }
      pause() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null), this.step = null
      }
      next() {
        const rr = this.timeoutMs - this.counted;
        if (rr <= 0) return void this.arm(1e3, (() => {
          this.cancel(), this.onTimeout(this.counted)
        }));
        const Wr = Math.min(rr, 5e3);
        this.step = {
          at: this.now(),
          ms: Wr
        }, this.arm(Wr, (() => {
          this.counted += this.credit(), this.step = null, this.next()
        }))
      }
      arm(rr, Wr) {
        this.timer = setTimeout((() => {
          this.timer = null, Wr()
        }), rr)
      }
    }
  },
  37284: (rr, Wr, or) => {
    or.d(Wr, {
      c: () => xr
    });
    var mr = or(860);

    function xr(rr) {
      return [Math.max(mr.c.maxChunkHorizAddDistance, rr[0]), Math.max(mr.c.maxChunkVertAddDistance, rr[1])]
    }
  },
  42078: (rr, Wr, or) => {
    or.d(Wr, {
      e: () => mr
    });
    const mr = {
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
for (const rr in modules) Object.freeze(modules[rr]);