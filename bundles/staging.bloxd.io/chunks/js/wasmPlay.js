export const id = 88;
export const ids = [87, 88];
export const modules = {
  42956: (pp, op, gp) => {
    gp.d(op, {
      b: () => Zp,
      d: () => Tp
    });
    const Zp = "The world isn't loaded, so no blocks can be seen.",
      Tp = "The world isn't loaded, so nothing in it can be seen."
  },
  41773: (pp, op, gp) => {
    gp.d(op, {
      c: () => lp,
      f: () => Op,
      g: () => bp,
      i: () => Ip,
      m: () => Bp,
      n: () => ap
    });
    var Zp = gp(64),
      Tp = gp(961);
    const zp = {
      frame: pp => {
        const op = requestAnimationFrame((() => {
          pp()
        }));
        return () => {
          cancelAnimationFrame(op)
        }
      },
      afterFrame: pp => {
        const op = setTimeout(pp, 0);
        return () => {
          clearTimeout(op)
        }
      },
      hidden: () => "hidden" === document.visibilityState
    };
    class Op {
      constructor() {
        let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Tp.d,
          op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : zp,
          gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {};
        this.idle = pp, this.page = op, this.onHiddenMount = gp, this.waiting = [], this.cancelIdle = null, this.cancelFrame = null, this.cancelAfterFrame = null, this.starvedFrames = 0, this.starvedFramesToMount = 4, this.shown = !1, this.allMounted = [], this.finishing = !1
      }
      request(pp) {
        let op = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this.shown ? (pp(), () => {}) : (op ? this.waiting.unshift(pp) : this.waiting.push(pp), this.schedule(), () => {
          const op = this.waiting.indexOf(pp);
          op >= 0 && (this.waiting.splice(op, 1), this.settle())
        })
      }
      show() {
        this.shown = !0, this.allMounted.length = 0, this.mountWhile((() => !0))
      }
      finish(pp) {
        this.finishing = !0, this.allMounted.length = 0;
        const op = () => {
          this.mountWhile((() => this.page.hidden())), this.shown || 0 === this.waiting.length ? pp() : (this.mountForTask((() => !this.shown)), this.page.afterFrame(op))
        };
        this.shown || 0 === this.waiting.length || this.page.hidden() ? op() : this.page.afterFrame(op)
      }
      whenAllMounted(pp) {
        return this.shown || this.finishing ? () => {} : 0 === this.waiting.length ? (pp(), () => {}) : (this.allMounted.push(pp), () => {
          const op = this.allMounted.indexOf(pp);
          op >= 0 && this.allMounted.splice(op, 1)
        })
      }
      hurry() {
        1 !== this.starvedFramesToMount && (this.starvedFramesToMount = 1, this.schedule())
      }
      mountForTask() {
        let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : () => !0;
        const op = performance.now();
        for (; this.waiting.length > 0 && pp() && (this.mountNext(), !(performance.now() - op >= 30)););
      }
      mountWhile(pp) {
        for (; this.waiting.length > 0 && pp();) this.mountNext()
      }
      schedule() {
        0 !== this.waiting.length && (this.cancelIdle ??= this.idle((pp => {
          this.cancelIdle = null, this.mountForTask((() => pp.timeRemaining() >= 8)), this.schedule()
        })), this.cancelFrame ??= this.page.frame((() => {
          this.cancelFrame = null, this.starvedFrames++, this.starvedFrames >= this.starvedFramesToMount && (this.cancelAfterFrame ??= this.page.afterFrame((() => {
            this.cancelAfterFrame = null, this.mountForTask(), this.schedule()
          }))), this.schedule()
        })))
      }
      mountNext() {
        this.starvedFrames = 0;
        const pp = this.waiting.shift(),
          op = !this.shown,
          gp = performance.now();
        try {
          pp()
        } finally {
          op && this.onHiddenMount(performance.now() - gp), this.settle()
        }
      }
      settle() {
        if (0 === this.waiting.length) {
          this.stop();
          for (const pp of this.allMounted.splice(0)) pp()
        }
      }
      stop() {
        var pp, op, gp;
        null === (pp = this.cancelIdle) || void 0 === pp || pp.call(this), this.cancelIdle = null, null === (op = this.cancelFrame) || void 0 === op || op.call(this), this.cancelFrame = null, null === (gp = this.cancelAfterFrame) || void 0 === gp || gp.call(this), this.cancelAfterFrame = null
      }
    }
    let Dp = null;

    function ap(pp) {
      return Dp = pp, () => {
        Dp === pp && (Dp = null)
      }
    }

    function Bp() {
      var pp;
      null === (pp = Dp) || void 0 === pp || pp.hurry()
    }

    function Ip(pp) {
      null !== Dp ? Dp.finish(pp) : pp()
    }
    const lp = (0, Zp.createContext)(null);

    function bp(pp) {
      let {
        children: op,
        first: gp = !1
      } = pp;
      const Tp = (0, Zp.useContext)(lp),
        [zp, Op] = (0, Zp.useState)(null === Tp);
      return (0, Zp.useEffect)((() => {
        if (!zp && null !== Tp) return Tp.request((() => {
          Op(!0)
        }), gp)
      }), [gp, zp, Tp]), zp ? (0, Zp.createElement)(Zp.Fragment, null, op) : null
    }
  },
  11797: (pp, op, gp) => {
    function Zp(pp, op) {
      return 0 === pp.length ? 0 : pp[Math.min(pp.length - 1, Math.floor(op * pp.length))]
    }

    function Tp(pp) {
      return pp.toFixed(1)
    }
    gp.d(op, {
      d: () => Tp,
      e: () => Zp
    })
  },
  38399: (pp, op, gp) => {
    gp.d(op, {
      c: () => zp
    });
    const Zp = {
        yaw: .61 * Math.PI,
        pitch: Math.PI / 2.05,
        radius: 30,
        target: [0, 0, 0]
      },
      Tp = {
        ...Zp,
        radius: 33,
        target: [0, 3.9, 0]
      },
      zp = {
        player: Zp,
        store: Tp,
        showcase: {
          ...Tp,
          target: [0, 1.9, 0]
        }
      }
  },
  37892: (pp, op, gp) => {
    gp.d(op, {
      d: () => Zp
    });
    const Zp = new Set(["chunkBorders"])
  },
  41605: (pp, op, gp) => {
    gp.d(op, {
      c: () => Tp,
      e: () => Zp
    });
    const Zp = 3,
      Tp = {
        recording: !1,
        clipping: !1,
        hasClipBuffer: !1,
        seconds: 0
      }
  },
  38390: (pp, op, gp) => {
    gp.d(op, {
      d: () => zp,
      f: () => Bp
    });
    var Zp = gp(2073),
      Tp = gp(38399);

    function zp(pp) {
      var op;
      return {
        ...Tp.c.store,
        yaw: Tp.c.store.yaw + (null !== (op = Zp.d[pp].previewYaw) && void 0 !== op ? op : 0)
      }
    }

    function Op(pp, op) {
      pp instanceof Promise ? pp.then(op).catch((pp => {
        console.error("Couldn't open the preview", pp)
      })) : op(pp)
    }
    class Dp {
      constructor(pp) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, Op(pp, (pp => {
          this.closed ? pp.close() : (this.opened = pp, null !== this.size && pp.resize(this.size.width, this.size.height), null !== this.view && pp.show(this.view))
        }))
      }
      show(pp) {
        var op;
        this.view = pp, null === (op = this.opened) || void 0 === op || op.show(pp)
      }
      resize(pp, op) {
        var gp;
        this.size = {
          width: pp,
          height: op
        }, null === (gp = this.opened) || void 0 === gp || gp.resize(pp, op)
      }
      close() {
        var pp;
        this.closed = !0, null === (pp = this.opened) || void 0 === pp || pp.close(), this.opened = null
      }
    }
    class ap {
      constructor(pp) {
        this.ready = void 0, this.opened = null, this.size = null, this.cosmetics = new Map, this.armour = null, this.parked = !1, this.still = !1, this.closed = !1, this.ready = Promise.resolve(pp).then((pp => pp.ready)), Op(pp, (pp => {
          if (this.closed) pp.close();
          else {
            this.opened = pp, null !== this.size && pp.resize(...this.size);
            for (const [op, gp] of this.cosmetics) pp.setCosmetic(op, gp);
            null !== this.armour && pp.setArmour(this.armour), this.still && pp.setStill(!0), this.parked && pp.setParked(!0)
          }
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var pp, op;
        return null !== (pp = null === (op = this.opened) || void 0 === op ? void 0 : op.isReady()) && void 0 !== pp && pp
      }
      setCosmetic(pp, op) {
        var gp;
        this.cosmetics.set(pp, op), null === (gp = this.opened) || void 0 === gp || gp.setCosmetic(pp, op)
      }
      setNametag(pp) {
        var op;
        null === (op = this.opened) || void 0 === op || op.setNametag(pp)
      }
      playEmote(pp) {
        var op;
        null === (op = this.opened) || void 0 === op || op.playEmote(pp)
      }
      setArmour(pp) {
        var op;
        this.armour = pp, null === (op = this.opened) || void 0 === op || op.setArmour(pp)
      }
      setParked(pp) {
        var op;
        this.parked = pp, null === (op = this.opened) || void 0 === op || op.setParked(pp)
      }
      setStill(pp) {
        var op;
        this.still = pp, null === (op = this.opened) || void 0 === op || op.setStill(pp)
      }
      setOrbit(pp) {
        var op;
        null === (op = this.opened) || void 0 === op || op.setOrbit(pp)
      }
      resetCamera() {
        var pp;
        null === (pp = this.opened) || void 0 === pp || pp.resetCamera()
      }
      setZoom(pp) {
        var op;
        null === (op = this.opened) || void 0 === op || op.setZoom(pp)
      }
      async untilDrawn(pp) {
        var op;
        await this.ready, await (null === (op = this.opened) || void 0 === op ? void 0 : op.untilDrawn(pp))
      }
      resize() {
        for (var pp, op = arguments.length, gp = new Array(op), Zp = 0; Zp < op; Zp++) gp[Zp] = arguments[Zp];
        this.size = gp, null === (pp = this.opened) || void 0 === pp || pp.resize(...gp)
      }
      close() {
        var pp;
        this.closed = !0, null === (pp = this.opened) || void 0 === pp || pp.close(), this.opened = null
      }
    }
    const Bp = new class {
      constructor() {
        this.host = null, this.makeDefault = null
      }
      setHost(pp) {
        this.host = pp
      }
      setDefaultHost(pp) {
        this.makeDefault = pp
      }
      current() {
        if (null === this.host) {
          if (null === this.makeDefault) throw new Error("no preview host");
          this.host = this.makeDefault()
        }
        return this.host
      }
      openMob(pp) {
        return new Dp(this.current().openMob(pp))
      }
      openPet(pp) {
        return new Dp(this.current().openPet(pp))
      }
      openMobLineup(pp) {
        return new Dp(this.current().openMobLineup(pp))
      }
      client() {
        return this.current().client
      }
      sharesCharacter() {
        return !0 === this.current().sharesCharacter
      }
      openCharacter(pp, op) {
        return new ap(this.current().openCharacter(pp, op))
      }
    }
  },
  43042: (pp, op, gp) => {
    gp.r(op), gp.d(op, {
      reportShaderPackCouldntRun: () => lp,
      reportShaderPackFailedInGame: () => bp,
      reportShaderPackSession: () => jp
    });
    var Zp = gp(762),
      Tp = gp(923),
      zp = gp(1998),
      Op = gp(2397),
      Dp = gp(2011),
      ap = gp(41241),
      Bp = gp(1265),
      Ip = gp(5574);

    function lp(pp) {
      (0, Op.reportClientError)("matchmake_failed", pp, Zp.o[Zp.o.SHADER_PACK])
    }

    function bp() {
      lp("shaderPack:failedToCompile"), Ip.shaderPackPage.loadActivePreset().then((async pp => {
        if (null !== pp && void 0 !== pp && pp.presetCopy) {
          const {
            turnOffFailedPreset: op
          } = await gp.e(175).then((() => gp(9309)));
          await op(pp.presetCopy)
        }
      })).catch((pp => {
        console.error("Failed to turn off the shader pack preset", pp)
      }))
    }
    async function jp(pp, op) {
      var gp;
      const Zp = null === (gp = await Ip.shaderPackPage.preload()) || void 0 === gp ? void 0 : gp.listing,
        Op = (0, ap.b)();
      Zp && null !== Op && await Dp.d.reportShaderPackSession(pp, {
        packId: Zp.packId,
        sourceHash: Zp.sourceHash,
        game: (0, zp.f)(op, Tp.F, "other"),
        playSessionId: Op,
        visitSessionId: (0, Bp.getVisitSessionId)()
      })
    }
  },
  12028: (pp, op, gp) => {
    gp.d(op, {
      c: () => ap,
      g: () => Op,
      k: () => Dp,
      n: () => zp
    });
    let Zp = Promise.resolve(),
      Tp = !1;

    function zp(pp) {
      Zp = pp, Tp = !1;
      const op = () => {
        Zp === pp && (Tp = !1)
      };
      pp.then(op, op)
    }

    function Op() {
      return Zp
    }

    function Dp() {
      Tp = !0
    }

    function ap() {
      return Tp
    }
  },
  41246: (pp, op, gp) => {
    gp.d(op, {
      e: () => Dp,
      f: () => Op,
      h: () => ap,
      k: () => Bp
    });
    let Zp = 0;
    const Tp = new Set;

    function zp() {
      for (const pp of [...Tp]) pp()
    }

    function Op(pp) {
      let op = !0;
      Zp++, 1 === Zp && zp();
      const gp = () => {
        op && (op = !1, null === pp || void 0 === pp || pp.removeEventListener("abort", gp), Zp--, 0 === Zp && zp())
      };
      return null !== pp && void 0 !== pp && pp.aborted ? gp() : null === pp || void 0 === pp || pp.addEventListener("abort", gp, {
        once: !0
      }), gp
    }

    function Dp(pp, op) {
      const gp = Op(op);
      return pp.then(gp, gp), pp
    }

    function ap() {
      return Zp > 0
    }

    function Bp(pp) {
      return Tp.add(pp), () => {
        Tp.delete(pp)
      }
    }
  },
  41244: (pp, op, gp) => {
    gp.d(op, {
      d: () => Dp,
      h: () => Op,
      i: () => ap
    });
    var Zp = gp(41246);
    let Tp = 0;
    const zp = new Set;

    function Op(pp) {
      Tp++;
      const op = (0, Zp.f)(),
        gp = () => {
          if (op(), Tp--, 0 === Tp)
            for (const pp of [...zp]) pp()
        };
      return pp.then(gp, gp), pp
    }

    function Dp() {
      return Tp > 0
    }

    function ap(pp) {
      return new Promise((op => {
        let gp = !1;
        const Zp = () => {
            gp || (gp = !0, clearTimeout(Op), zp.delete(Zp), setTimeout(op, 0))
          },
          Op = setTimeout(Zp, pp);
        0 !== Tp ? zp.add(Zp) : Zp()
      }))
    }
  },
  41227: (pp, op, gp) => {
    gp.d(op, {
      e: () => Op,
      i: () => zp
    });
    const Zp = 2;

    function Tp(pp) {
      var op;
      return !0 !== (null === pp || void 0 === pp ? void 0 : pp.saveData) && !/2g$/.test(null !== (op = null === pp || void 0 === pp ? void 0 : pp.effectiveType) && void 0 !== op ? op : "")
    }

    function zp() {
      return Tp(navigator.connection)
    }

    function Op(pp) {
      return function(pp, op, gp) {
        return void 0 !== pp && Tp(pp) && "cellular" !== pp.type && (gp || void 0 !== op && op > 0 && op <= Zp)
      }(navigator.connection, navigator.hardwareConcurrency, pp)
    }
  },
  9446: (pp, op, gp) => {
    gp.d(op, {
      c: () => zp,
      g: () => Tp
    });
    let Zp = null;

    function Tp(pp) {
      Zp = pp
    }

    function zp(pp) {
      return null !== Zp && Zp(pp)
    }
  },
  43050: (pp, op, gp) => {
    gp.d(op, {
      e: () => bp,
      h: () => Ip
    });
    var Zp = gp(937),
      Tp = gp(2478),
      zp = gp(1549),
      Op = gp(11970);
    const Dp = [250, 500, 1e3, 2e3, 1250],
      ap = 406;

    function Bp(pp) {
      if ("object" !== typeof pp || null === pp) return !1;
      const {
        code: op,
        message: gp
      } = pp, Tp = Zp.d.duplicateLobbyNameError;
      return (op === Tp.code || op === ap) && (gp === Tp.text || gp === Tp.text + Zp.k)
    }
    async function Ip(pp, op) {
      let gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Tp.d;
      for (let Tp = 0;; Tp++) {
        let Op;
        (0, zp.s)(op);
        try {
          return await pp()
        } catch (Zp) {
          if (Op = Dp[Tp], void 0 === Op || !Bp(Zp)) throw Zp
        }
        await gp(Op, op)
      }
    }
    const lp = new Set([Zp.d.duplicateLobbyNameError.code, Zp.d.lobbyCantBeCreated.code, Zp.d.roomDisposedEarlyError.code, Zp.d.roomDisposedLateError.code, Zp.d.serverRoomLimitReached.code]);

    function bp(pp) {
      if (Bp(pp)) return !0;
      const op = (0, Op.k)(pp);
      return "number" === typeof op && lp.has(op)
    }
  },
  11966: (pp, op, gp) => {
    gp.d(op, {
      b: () => Bp,
      d: () => ap
    });
    var Zp = gp(441);

    function Tp(pp) {
      if (!pp.startsWith("{")) return pp;
      let op;
      try {
        op = JSON.parse(pp)
      } catch {
        return pp
      }
      return function(pp) {
        if (null === (0, Zp.Od)(pp)) return !1;
        const {
          params: op
        } = pp;
        return void 0 === op || "object" === typeof op && null !== op && Object.values(op).every((pp => "string" === typeof pp))
      }(op) ? op : pp
    }
    var zp = gp(1521),
      Op = gp(1574);

    function Dp(pp) {
      return (0, zp.y)(Op.f.get().getCurrentLanguageCode(), pp.translationKey, pp.params)
    }

    function ap(pp) {
      const op = Tp(pp);
      return "string" === typeof op ? op : Dp(op)
    }

    function Bp(pp) {
      const op = Tp(pp);
      return "string" === typeof op ? op : Dp({
        translationKey: "moderation:kicked",
        params: {
          reason: Dp(op)
        }
      })
    }
  },
  41232: (pp, op, gp) => {
    gp.d(op, {
      b: () => Fp,
      f: () => Ap
    });
    var Zp = gp(792),
      Tp = gp(133),
      zp = gp(1077),
      Op = gp(784),
      Dp = gp(3917),
      ap = gp(441),
      Bp = gp(798),
      Ip = gp(2453),
      lp = gp(1689),
      bp = gp(6639),
      jp = gp(106),
      qp = gp(848),
      Cp = gp(2348),
      ip = gp(828),
      Up = gp(41241),
      rp = gp(33),
      dp = gp(1265),
      Vp = gp(2160),
      vp = gp(1086),
      Sp = gp(40831),
      Rp = gp(1817);

    function Fp() {
      var pp, op;
      return [...null !== (pp = navigator.languages) && void 0 !== pp ? pp : [null !== (op = navigator.language) && void 0 !== op ? op : "none"], "En-GB"]
    }

    function Ap(pp, op, gp, Ap, yp) {
      const sp = (0, Zp.l)(op) ? (0, Zp.t)(op) : null,
        Jp = pp.isLoggedIn() && void 0 !== (0, Tp.b)(zp.n, qp.siteUsed) ? (0, vp.h)() : null,
        {
          review: Lp
        } = (0, Rp.b)(),
        kp = {
          cookies: (0, Cp.getAllCookiesForGameNameWithVariation)(op),
          isMobile: (0, jp.isMobile)(),
          isUsingCustomGameTexturePack: null !== sp && yp(sp),
          generalCookies: {
            joinDiscord: !!rp.j.getItem("DiscordPressed"),
            newGo: bp.d,
            ...(0, Vp.f)(pp.getMetricsCookies()),
            trafficCode: Ap,
            compliance: jp.compliance
          },
          browserInfo: {
            ua: window.navigator.userAgent,
            name: (0, jp.getBrowserName)(),
            version: (0, jp.getBrowserVersion)(),
            platform: navigator.platform,
            platformType: (0, jp.getPlatformType)(),
            deviceType: (0, ip.e)()
          },
          isLoggedIn: pp.isLoggedIn(),
          lobbyName: gp,
          languages: Fp(),
          version: Op.e,
          siteUsed: qp.siteUsed,
          subsiteUsed: qp.subsiteUsed,
          playSessionId: (0, Up.f)(op),
          visitSessionId: (0, dp.getVisitSessionId)(),
          clientReason: Ip.l.reason,
          budgetBasis: (0, Sp.j)(),
          utcOffsetMinutes: (0, Dp.h)(),
          ...null !== lp.m && {
            diagClaim: lp.m.claimId
          },
          ...null !== Jp && {
            webGpuLoss: Jp
          },
          ...null !== Lp && {
            review: Lp
          }
        };
      return null !== sp && (0, ap.Kc)(sp) ? (kp.lobbyName = (0, Zp.h)(sp, (0, Zp.s)(op), gp), {
        roomName: `classic_${Bp.c}`,
        joinOptions: kp
      }) : {
        roomName: op,
        joinOptions: kp
      }
    }
  },
  11791: (pp, op, gp) => {
    gp.d(op, {
      b: () => zp,
      d: () => Tp
    });
    let Zp = null;

    function Tp() {
      Zp = performance.now()
    }

    function zp() {
      return Zp
    }
  },
  38066: (pp, op, gp) => {
    gp.d(op, {
      d: () => Dp,
      g: () => zp,
      k: () => Op
    });
    var Zp = gp(37808);
    let Tp = null;

    function zp(pp) {
      Tp = null === pp ? null : {
        ...pp
      }
    }

    function Op(pp) {
      return null === Tp ? pp : {
        horizontal: Math.min(pp.horizontal, Tp.horizontal),
        vertical: Math.min(pp.vertical, Tp.vertical)
      }
    }

    function Dp(pp) {
      const [op, gp] = (0, Zp.b)(pp);
      return null === Tp ? [op, gp] : [Math.max(pp[0], Math.min(op, Tp.horizontal)), Math.max(pp[1], Math.min(gp, Tp.vertical))]
    }
  },
  43068: (pp, op, gp) => {
    gp.d(op, {
      A: () => cp,
      C: () => kp,
      D: () => Wp,
      G: () => Lp,
      H: () => Qp,
      K: () => xp,
      L: () => np,
      c: () => Ep,
      f: () => wp,
      i: () => sp,
      m: () => hp,
      p: () => Jp,
      q: () => yp,
      s: () => Gp,
      t: () => Mp,
      u: () => mp,
      v: () => Xp,
      w: () => fp
    });
    var Zp = gp(1894),
      Tp = gp(20),
      zp = gp(1662),
      Op = gp(4213),
      Dp = gp(7443),
      ap = gp(7407),
      Bp = gp(6202);
    let Ip, lp = !1,
      bp = !1,
      jp = !1,
      qp = !1;
    const Cp = 1300,
      ip = 3e3;
    let Up = 0,
      rp = !1,
      dp = !1,
      Vp = 0;
    const vp = 2;
    let Sp = !1,
      Rp = !1;
    const Fp = new Set,
      Ap = new Set;

    function yp() {
      return lp
    }

    function sp() {
      return dp
    }

    function Jp() {
      return Rp
    }

    function Lp() {
      return (0, zp.B)() && !Rp
    }

    function kp(pp) {
      let op = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      if (pp !== Rp) {
        Rp = pp;
        for (const pp of [...Ap]) pp(Rp);
        op && xp()
      }
    }

    function Mp(pp) {
      return Ap.add(pp), () => {
        Ap.delete(pp)
      }
    }

    function np() {
      (0, Dp.k)(Op.q.Menu, (0, zp.B)() ? 0 : Op.q.Menu)
    }

    function Xp() {
      dp = !1, Vp = 0, np(), xp()
    }

    function mp(pp) {
      return Fp.add(pp), () => {
        Fp.delete(pp)
      }
    }

    function Wp(pp) {
      bp = !1, pp !== lp && (lp = pp, qp = !1, clearTimeout(Ip), jp = !lp && Sp, lp ? (rp = !1, dp = !1, Vp = 0) : Lp() && !Sp && (dp = !0), Sp = !1, lp && !Lp() && ep(), Kp(), jp && xp())
    }

    function cp(pp) {
      pp !== rp && (rp = pp, pp || xp())
    }

    function Gp() {
      bp = !1, qp || !0 !== (0, Bp.k)() || (qp = !0, clearTimeout(Ip), Ip = setTimeout(Pp, Cp))
    }

    function wp() {
      return (!bp || performance.now() - Up > ip) && (bp = (0, ap.L)().lockPointer(), Up = performance.now()), bp
    }

    function Pp() {
      Hp() && Yp() && wp()
    }

    function Hp() {
      return Lp() && !lp && !rp && !(0, Zp.j)()
    }

    function Yp() {
      return jp && (!navigator.userAgent.includes("Firefox/") || Boolean(document.fullscreenElement)) || (0, Bp.d)()
    }

    function xp() {
      Lp() ? Hp() && !dp && Yp() && wp() : lp && !Sp && ep()
    }

    function Qp() {
      dp ? (0, Bp.h)() ? tp() : Vp = vp : xp()
    }

    function Ep() {
      Vp > 0 && 0 === --Vp && tp()
    }

    function hp() {
      Vp = 0
    }

    function tp() {
      Hp() && !0 === (0, Bp.k)() && wp()
    }

    function ep() {
      Sp = !0, (0, ap.L)().unlockPointer()
    }

    function fp() {
      bp = !1, jp = !1, qp = !1, clearTimeout(Ip), rp = !1, dp = !1, Vp = 0, Sp = !1;
      const pp = lp;
      lp = !1, pp && Kp()
    }

    function Kp() {
      for (const pp of [...Fp]) pp(lp);
      Tp.e.Zl("pointerLockUpdate", lp)
    }
  },
  41886: (pp, op, gp) => {
    gp.d(op, {
      c: () => bp,
      d: () => Dp,
      e: () => lp,
      h: () => Bp,
      j: () => Op,
      k: () => Ip,
      o: () => ap
    });
    let Zp = null,
      Tp = null,
      zp = null;

    function Op(pp) {
      Zp = pp
    }

    function Dp() {
      return Zp
    }

    function ap(pp) {
      Tp = pp
    }

    function Bp() {
      return Tp
    }

    function Ip(pp) {
      zp = pp
    }

    function lp() {
      return zp
    }

    function bp() {
      var pp, op;
      return !0 === (null === (pp = Tp) || void 0 === pp || null === (op = pp.currentViewer) || void 0 === op ? void 0 : op.inPlayback)
    }
  },
  7407: (pp, op, gp) => {
    gp.d(op, {
      D: () => sp,
      H: () => Jp,
      I: () => rp,
      K: () => Op,
      L: () => Dp,
      M: () => Ap,
      c: () => Fp,
      e: () => Vp,
      g: () => kp,
      k: () => Lp,
      m: () => Up,
      q: () => Sp,
      r: () => dp,
      v: () => vp,
      z: () => yp
    });
    var Zp = gp(7411);
    const Tp = {
      lockPointer: () => !1,
      unlockPointer: () => {},
      leaveGame: () => {}
    };
    let zp = Tp;

    function Op(pp) {
      zp = null !== pp && void 0 !== pp ? pp : Tp
    }

    function Dp() {
      return zp
    }
    const ap = new Set,
      Bp = new Set;
    let Ip = -1;
    const lp = new Set,
      bp = new Set;
    let jp = 0,
      qp = 0;
    const Cp = new Set,
      ip = new Set;

    function Up(pp) {
      return ap.add(pp), () => {
        ap.delete(pp)
      }
    }

    function rp(pp, op) {
      for (const Zp of ap) try {
        Zp(pp)
      } catch (gp) {
        op(gp)
      }
    }

    function dp(pp) {
      return Bp.add(pp), () => {
        Bp.delete(pp)
      }
    }

    function Vp(pp, op) {
      const gp = Ip < 0 ? 0 : pp - Ip;
      Ip = pp;
      for (const Tp of Bp) try {
        Tp(gp)
      } catch (Zp) {
        op(Zp)
      }
    }

    function vp(pp) {
      return lp.add(pp), () => {
        lp.delete(pp)
      }
    }

    function Sp(pp) {
      return bp.add(pp), () => {
        bp.delete(pp)
      }
    }
    let Rp = 0;

    function Fp(pp) {
      Rp += pp
    }

    function Ap() {
      const pp = Rp;
      return Rp = 0, pp
    }

    function yp(pp) {
      return Cp.add(pp), () => {
        Cp.delete(pp)
      }
    }

    function sp(pp) {
      return ip.add(pp), () => {
        ip.delete(pp)
      }
    }

    function Jp() {
      jp = 0, qp = 0, Ip = -1
    }

    function Lp(pp, op) {
      if ("paced" === pp) return qp += op, null;
      if ("drawn" !== pp && "skipped" !== pp) return null;
      const gp = op + qp;
      return qp = 0, gp
    }

    function kp(pp, op, gp, Tp) {
      const zp = (0, Zp.d)(op),
        Op = pp > 0 ? performance.now() : 0;
      for (let Zp = 0; Zp < pp; Zp++)
        for (const pp of Cp) try {
          pp()
        } catch (Dp) {
          Tp(Dp)
        }
      if (pp > 0 && Fp(performance.now() - Op), null !== gp) {
        for (const pp of lp) try {
          pp(gp)
        } catch (Dp) {
          Tp(Dp)
        }
        jp += gp
      }
      if ("drawn" === op) {
        const pp = jp;
        jp = 0;
        for (const op of bp) try {
          op(pp)
        } catch (Dp) {
          Tp(Dp)
        }
      }
      for (const Zp of ip) try {
        Zp(pp, zp)
      } catch (Dp) {
        Tp(Dp)
      }
    }
  },
  42950: (pp, op, gp) => {
    gp.d(op, {
      e: () => ap
    });
    var Zp = gp(42956),
      Tp = gp(41605);

    function zp(pp) {
      return {
        current: () => pp,
        watch: () => () => {}
      }
    }

    function Op() {}
    const Dp = Object.freeze([0, 0, 0]),
      ap = {
        states: {
          health: zp({
            health: null,
            maxHealth: null,
            shield: null,
            maxShield: null
          }),
          inventory: zp({
            player: [],
            chestOrCreative: [],
            chest: null,
            creative: !1,
            selectedSlot: 0,
            freeSlots: 0
          }),
          hotbar: zp({
            items: [],
            ammo: 0,
            selectedSlot: null
          }),
          stationItems: zp({
            enchantable: {},
            salvageable: {}
          }),
          itemInfo: zp({}),
          creativeVisibility: zp({
            publicLobby: !1,
            shownInGame: {}
          }),
          aura: zp(null),
          heldItemAim: zp({
            gun: !1,
            aimable: !1,
            chargeName: null,
            dashName: null
          }),
          crouching: zp(!1),
          gliderBoostFuel: zp(0),
          flight: zp({
            canFly: !1,
            flying: !1
          }),
          crafting: zp({
            focus: null,
            recipes: [],
            detail: null
          }),
          players: zp({
            ids: [],
            byId: {},
            localId: null
          }),
          lobbyLeaderboardRows: zp({}),
          fullInventory: zp(!1),
          crosshairTarget: zp({
            interactPrompt: null,
            blockText: null,
            neededTool: null
          }),
          localPlayerAlive: zp(!0),
          freeCamera: zp({
            allowed: !1,
            movesFly: !1
          }),
          replay: zp(null),
          replayEdits: zp(null),
          replayRecorder: zp(Tp.c),
          replayVideoExporting: zp(!1)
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
          selectHotbarSlot: Op,
          removeInventoryItem: () => !1,
          swapInventorySlots: () => !1,
          moveInventoryItem: () => !1,
          quickMoveInventoryItem: () => null,
          closeChest: Op,
          setInventoryOpen: Op,
          changeIronChestPasskey: Op,
          dragReplayCamera: Op,
          applyTemporaryThirdPerson: Op,
          holdEmoteWheel: Op,
          recordFlyingMiddleText: Op,
          focusCrafting: Op,
          craftRecipe: () => ({
            xD: 0,
            kO: null,
            amountAddedToSlot: 0
          }),
          salvageItem: () => !1,
          enchantItem: Op,
          setShopOpen: Op,
          buyShopItem: Op,
          saveBedwarsQuickBuy: Op,
          lobbyManage: Op,
          sendChatMessage: () => !1,
          ignorePlayer: Op,
          reportPlayer: Op,
          reportWorldCodeChat: Op,
          requestDiscordReportKey: Op,
          reportLobbyOrGame: Op,
          playEmote: Op,
          updateMyCosmetic: Op,
          writeOnBoard: Op,
          writeBook: Op,
          writeNameTag: Op,
          setCustomLobbyBlock: Op,
          openIronChest: Op,
          sendCodeCollab: Op,
          clickCodeBlock: Op,
          bindCustomButtonKeys: Op,
          pressCustomButton: Op,
          moveReplayFreecam: Op,
          holdReplayFreecamVertical: Op,
          respawn: Op,
          wakeUp: Op,
          requestLeaderboard: Op,
          completeTask: Op,
          setServerCookie: Op,
          achievementRequest: Op,
          answerUiRequest: Op,
          chooseRewardedAd: Op,
          setCameraZoom: Op,
          setFreeCameraMovesFly: Op,
          setBlockHighlight: Op,
          setCrosshairInteractPrompt: Op,
          setLookSensitivity: Op,
          replayAction: Op,
          setReplayPlaying: Op,
          seekReplay: Op,
          setReplayCameraMode: Op,
          syncReplayCameraMode: Op,
          setReplayCameraKeyframe: Op,
          moveReplayCameraKeyframe: Op,
          deleteReplayCameraKeyframes: Op,
          setReplayPlaybackMark: Op,
          cropReplay: () => !1,
          holdReplayForShaderPackFailure: Op,
          exportReplayVideo: Op,
          toggleRecording: Op,
          saveClip: Op,
          setRecorderPrefs: Op,
          setReplayViewerOpen: Op
        },
        queries: {
          enchantingOffer: () => ({
            perks: [],
            options: []
          }),
          worldCodeAiChunk: () => Zp.b,
          worldCodeAiGameState: () => Zp.d
        },
        lookups: {
          localPos: () => Dp,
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
  7435: (pp, op, gp) => {
    gp.d(op, {
      c: () => Tp,
      f: () => zp,
      h: () => Op,
      i: () => Zp,
      k: () => Dp
    });
    const Zp = {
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
      Tp = ["forward", "backward", "left", "right", "sprint", "jump", "crouch", "primary-fire", "alt-fire", "SpecialAction1", "SpecialAction2", "ReloadGun", "DropItem", "mid-fire", "Zoom", "SwapCameraZoom", "OpenInventory", "OpenLobbyLeaderboard", "OpenShop", "OpenCharacterCustomization", "OpenSettings", "OpenInviteLink", "OpenTasksAndLeaderboard", "OpenCodeEditor", "OpenEmoteWheel", "HideUi", "ShowDebugOverlay", "HotBarSlot1", "HotBarSlot2", "HotBarSlot3", "HotBarSlot4", "HotBarSlot5", "HotBarSlot6", "HotBarSlot7", "HotBarSlot8", "HotBarSlot9", "HotBarSlot10", "toggleFreeCam", "freeCamForward", "freeCamBackward", "freeCamLeft", "freeCamRight", "freeCamUp", "freeCamDown", "recordGame", "recordClip", "replayViewerOpen", "replayPlayPause", "replaySkipBack", "replaySkipForward", "replayChangeCameraMode", "replayLoad", "replaySave", "replaySaveAs", "replayExit", "replaySpeedUp", "replaySpeedDown", "replayTimelineZoomIn", "replayTimelineZoomOut", "replayRecordKeyframe", "replayExportVideo", "AltHeld", "CtrlCrouch", "KeyYPressed", "KeyXPressed", "ToggleFullCoordinateOverlay", "TouchAction1", "TouchAction2", "TouchAction3", "TouchDig", "TouchHold", "TouchTap", "TouchInteract", "TouchBoost", "Custom0", "Custom1", "Custom2", "Custom3", "Custom4", "Custom5", "Custom6", "Custom7", "Custom8", "Custom9", "Custom10", "Custom11", "Custom12", "Custom13", "Custom14", "Custom15"],
      zp = {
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
      Op = {
        jump: [188],
        crouch: [189],
        SwapCameraZoom: [190],
        Zoom: [191],
        "primary-fire": [195],
        "alt-fire": [196]
      },
      Dp = [16]
  },
  42972: (pp, op, gp) => {
    gp.d(op, {
      d: () => Op,
      e: () => zp,
      i: () => Tp
    });
    let Zp = null;

    function Tp(pp) {
      Zp = pp
    }

    function zp(pp) {
      Zp === pp && (Zp = null)
    }

    function Op() {
      var pp;
      null === (pp = Zp) || void 0 === pp || pp()
    }
  },
  42819: (pp, op, gp) => {
    gp.d(op, {
      b: () => Op
    });
    var Zp = gp(4213),
      Tp = gp(4220);

    function zp() {
      document.pointerLockElement && document.exitPointerLock()
    }

    function Op() {
      let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : zp;
      (0, Tp.u)(Zp.f.PointerLock, Zp.h.Releasing, 0, 0, 0), pp()
    }
  },
  41474: (pp, op, gp) => {
    gp.d(op, {
      c: () => jp,
      g: () => bp,
      i: () => Cp,
      k: () => Vp,
      o: () => lp
    });
    var Zp = gp(18),
      Tp = gp(4213),
      zp = gp(4220),
      Op = gp(4225),
      Dp = gp(4344),
      ap = gp(20);
    let Bp = !1;
    const Ip = [0, 0];

    function lp(pp, op) {
      if (Bp = 0 !== pp || 0 !== op, (0, Op.e)() && Bp) return !1;
      const gp = (0, zp.u)(Tp.f.Joystick, 0, pp, op, 0);
      return gp && (Ip[0] = pp, Ip[1] = op), gp
    }

    function bp() {
      return Bp
    }
    const jp = {
      Action1: 1,
      Action2: 2,
      Action3: 3,
      Attack: 4,
      Use: 5,
      Interact: 6,
      Boost: 7
    };

    function qp(pp) {
      return pp.classList.contains("TouchKeyHit") && ip() ? null : pp.firstElementChild
    }

    function Cp(pp) {
      return pp.classList.contains("TouchKeyHit") && !pp.classList.contains("CanvasZone") ? {
        whole: !ip(),
        keyBox: null
      } : {
        whole: !1,
        keyBox: Up(qp(pp))
      }
    }

    function ip() {
      return document.documentElement.classList.contains(Dp.k)
    }

    function Up(pp) {
      return !(pp instanceof HTMLElement) || pp.offsetWidth <= 0 || pp.offsetHeight <= 0 ? null : {
        width: pp.offsetWidth,
        height: pp.offsetHeight
      }
    }

    function rp(pp, op) {
      const gp = pp => Math.min(65535, Math.round(4 * pp));
      return (gp(pp) | gp(op) << 16) >>> 0
    }

    function dp(pp) {
      return {
        x: pp.left + pp.width / 2,
        y: pp.top + pp.height / 2,
        radius: Math.min(pp.width, pp.height) / 2
      }
    }
    const Vp = new class {
      constructor(pp) {
        this.write = pp, this.elements = new Map, this.canvasLeft = 0, this.canvasTop = 0
      }
      set(pp, op) {
        let gp = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        op ? this.elements.set(pp, {
          element: op,
          hidden: gp
        }) : this.elements.delete(pp), this.measureOne(pp)
      }
      measure() {
        let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
          left: this.canvasLeft,
          top: this.canvasTop
        };
        this.canvasLeft = pp.left, this.canvasTop = pp.top;
        for (const op of this.elements.keys()) this.measureOne(op)
      }
      hitZone(pp, op) {
        let gp = null,
          Zp = 1;
        for (const Tp of this.elements.keys()) {
          const zp = this.shown(Tp);
          if (!zp) continue;
          const {
            rect: Op,
            element: Dp
          } = zp, ap = dp(Op), Bp = Math.max(0, Op.width / 2 - ap.radius), Ip = Math.max(0, Op.height / 2 - ap.radius), lp = Math.max(0, Math.abs(pp - ap.x) - Bp), bp = Math.max(0, Math.abs(op - ap.y) - Ip), jp = Dp.firstElementChild;
          let Cp = Math.hypot(lp, bp) / ap.radius;
          const ip = Up(qp(Dp));
          ip && (Cp = Math.min(Cp, Math.max(2 * Math.abs(pp - ap.x) / ip.width, 2 * Math.abs(op - ap.y) / ip.height))), Cp < Zp && (gp = {
            code: Tp,
            element: Dp,
            key: jp,
            ...ap
          }, Zp = Cp)
        }
        return gp
      }
      measureOne(pp) {
        const op = this.shown(pp);
        if (!op) return void this.write(Tp.f.TouchZone, pp, 0, 0, 0);
        const {
          rect: gp,
          element: Zp
        } = op, zp = dp(gp);
        this.write(Tp.f.TouchZone, pp, zp.x - this.canvasLeft, zp.y - this.canvasTop, rp(gp.width, gp.height));
        const Op = Up(qp(Zp));
        this.write(Tp.f.TouchZone, 256 | pp, 0, 0, Op ? rp(Op.width, Op.height) : 0)
      }
      shown(pp) {
        const op = this.elements.get(pp),
          gp = Zp.b.get("worldPanelHud");
        if (!op || op.hidden || "none" === gp) return null;
        const Tp = op.element.getBoundingClientRect();
        return Tp.width <= 0 || Tp.height <= 0 ? null : {
          rect: Tp,
          element: op.element
        }
      }
    }(zp.u);
    (0, ap.f)(Dp.f, (() => {
      Vp.measure()
    }))
  },
  7443: (pp, op, gp) => {
    gp.d(op, {
      d: () => Dp,
      g: () => Op,
      k: () => Bp
    });
    var Zp = gp(4213),
      Tp = gp(4220);
    const zp = new Set(["button", "checkbox", "color", "file", "image", "radio", "range", "reset", "submit"]);

    function Op(pp) {
      return pp instanceof HTMLElement && (!!(pp.isContentEditable || pp instanceof HTMLTextAreaElement || pp instanceof HTMLSelectElement) || pp instanceof HTMLInputElement && !zp.has(pp.type))
    }

    function Dp(pp) {
      let op = null;
      const gp = gp => {
          const Tp = Op(gp);
          Tp !== op && (op = Tp, pp(Zp.f.UiCapture, Zp.q.Keyboard, 0, 0, Tp ? Zp.q.Keyboard : 0))
        },
        Tp = pp => {
          gp(pp.target)
        },
        zp = pp => {
          gp(pp.relatedTarget)
        },
        Dp = () => {
          gp(document.activeElement)
        },
        ap = {
          capture: !0,
          passive: !0
        };
      return document.addEventListener("focusin", Tp, ap), document.addEventListener("focusout", zp, ap), document.addEventListener("keydown", Dp, ap), gp(document.activeElement), () => {
        document.removeEventListener("focusin", Tp, ap), document.removeEventListener("focusout", zp, ap), document.removeEventListener("keydown", Dp, ap)
      }
    }
    const ap = new Map;

    function Bp(pp, op) {
      var gp;
      let Zp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ui";
      ap.set(Zp, (null !== (gp = ap.get(Zp)) && void 0 !== gp ? gp : 0) & ~pp | op & pp);
      let zp = 0;
      for (const Tp of ap.values()) zp |= Tp;
      return (0, Tp.B)(pp, zp & pp)
    }
  },
  43055: (pp, op, gp) => {
    gp.d(op, {
      e: () => Up,
      i: () => rp
    });
    var Zp = gp(43063),
      Tp = gp(2310),
      zp = gp(937),
      Op = gp(2287),
      Dp = gp(2449),
      ap = gp(1531),
      Bp = gp(848),
      Ip = gp(1446);
    async function lp(pp, op) {
      const {
        "3PSIDMCPP": gp
      } = await (0, Ip.postJsonWithMetricsCookiesAndJsonResponse)(`${ap.clientSideServerUrls.indexUrl}/index/app-attestation`, op, {
        retries: 0
      }, pp.getMetricsCookies());
      pp.setAppAttestedAuthJwt(gp)
    }
    async function bp(pp) {
      if ("mobileAndroid" === Bp.siteUsed && await async function(pp) {
          try {
            return await lp(pp, {
              trafficCode: await pp.getTrafficCode()
            }), !0
          } catch (op) {
            return console.log("The traffic code didn't attest the app; asking it for a token:", op), !1
          }
        }(pp)) return !0;
      try {
        const {
          token: op
        } = await (0, Dp.e)();
        return await lp(pp, {
          appCheckToken: op
        }), !0
      } catch (op) {
        return op instanceof Tp.d && "failed" === op.code ? (console.warn("The app couldn't get an App Check token:", op), pp.markAppAttestationTried()) : console.error("Failed to attest the app:", op), !1
      }
    }
    async function jp(pp, op) {
      return function(pp) {
        return "object" === typeof pp && null !== pp && pp.code === zp.d.VpnIp.code
      }(op) && function(pp) {
        return Op.appBridge.supports("appCheck") && pp.isLoggedIn() && !pp.hasTriedAppAttestation()
      }(pp) && await bp(pp)
    }
    var qp = gp(41232),
      Cp = gp(40776),
      ip = gp(40931);
    const Up = Zp.d.timeForPlayerToConnect - 1e4;
    async function rp(pp, op, gp, Zp) {
      let Tp;
      try {
        Tp = await pp.getTrafficCode()
      } catch (Ip) {
        throw console.error("[bloxd-wasm-client] could not get a traffic code", Ip), new ip.u(Ip)
      }
      const {
        gameNameWithVariation: zp,
        lobbyName: Op
      } = op, Dp = () => {
        const op = (0, qp.f)(pp, zp, Op, Tp, (pp => {
          var op;
          return null !== (op = null === gp || void 0 === gp ? void 0 : gp.isUsingCustomGameTexturePack(pp)) && void 0 !== op && op
        }));
        op.joinOptions.wasmClient = !0;
        const Dp = (0, Cp.R)();
        return null !== Dp && (op.joinOptions.renderBackend = Dp), op.joinOptions.joinAdHold = Zp, op
      }, {
        roomName: ap,
        joinOptions: Bp
      } = Dp();
      return {
        endpoint: op.endpoint,
        roomName: ap,
        joinOptions: Bp,
        session: {
          gameNameWithVariation: zp,
          lobbyName: Op,
          playerDbId: pp.whamm
        },
        optionsAfterRefusal: async op => await jp(pp, op) ? Dp().joinOptions : null
      }
    }
  },
  7649: (pp, op, gp) => {
    function Zp(pp, op) {
      return Op(pp, op)
    }

    function Tp(pp, op) {
      return Op(zp(pp), zp(op))
    }

    function zp(pp) {
      var op, gp, Zp, Tp, zp;
      return {
        textureOverrides: null !== (op = pp.textureOverrides) && void 0 !== op ? op : {},
        modelOverrides: null !== (gp = pp.modelOverrides) && void 0 !== gp ? gp : {},
        skyBoxes: null !== (Zp = pp.skyBoxes) && void 0 !== Zp ? Zp : {},
        customCss: null !== (Tp = pp.customCss) && void 0 !== Tp ? Tp : {
          fontFaces: [],
          classStyles: {}
        },
        animations: null !== (zp = pp.animations) && void 0 !== zp ? zp : {}
      }
    }

    function Op(pp, op) {
      if (pp === op) return !0;
      if ("object" !== typeof pp || "object" !== typeof op || null === pp || null === op || Array.isArray(pp) !== Array.isArray(op)) return !1;
      const gp = pp,
        Zp = op,
        Tp = Object.keys(gp);
      return Tp.length === Object.keys(Zp).length && Tp.every((pp => Object.prototype.hasOwnProperty.call(Zp, pp) && Op(gp[pp], Zp[pp])))
    }
    gp.d(op, {
      b: () => Tp,
      c: () => Zp
    })
  },
  43087: (pp, op, gp) => {
    gp.d(op, {
      c: () => Sp,
      d: () => Vp,
      e: () => Cp,
      i: () => qp
    });
    var Zp = gp(2478),
      Tp = gp(1549),
      zp = gp(43050),
      Op = gp(9091),
      Dp = gp(40945),
      ap = gp(40931);
    const Bp = {
        "X-Requested-With": "XMLHtttpRequest"
      },
      Ip = 3,
      lp = [500, 1500];

    function bp(pp) {
      const op = new URL(pp);
      return {
        secure: "https:" === op.protocol || "wss:" === op.protocol,
        host: op.host,
        pathname: op.pathname.replace(/\/+$/, ""),
        search: op.searchParams.toString()
      }
    }

    function jp(pp, op, gp) {
      const {
        secure: Zp,
        host: Tp,
        pathname: zp,
        search: Op
      } = bp(pp);
      return `${Zp?"https":"http"}://${Tp}${zp}/matchmake/${op}/${encodeURIComponent(gp)}${Op?`?${Op}`:""}`
    }

    function qp(pp, op) {
      var gp;
      const Zp = null !== (gp = op.protocol) && void 0 !== gp ? gp : "ws";
      if ("ws" !== Zp) throw new Error(`seat reservation asks for the ${Zp} transport`);
      const {
        secure: Tp,
        host: zp,
        pathname: Op,
        search: Dp
      } = bp(pp), ap = new URLSearchParams(Dp);
      ap.append("sessionId", op.sessionId), op.reconnectionToken && ap.append("reconnectionToken", op.reconnectionToken);
      return `${Tp?"wss":"ws"}://${op.room.publicAddress||`${zp}${Op}`}/${op.room.processId}/${op.room.roomId}?${ap.toString()}`
    }
    async function Cp(pp, op, gp) {
      var Dp;
      let Bp = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const bp = null !== (Dp = Bp.sleep) && void 0 !== Dp ? Dp : Zp.d,
        qp = new Tp.b(Bp.signal),
        Cp = new Op.d((() => {
          (0, Tp.k)(qp.controller, new Op.g("seat"))
        })),
        {
          signal: dp
        } = qp;
      try {
        const Zp = await (0, zp.h)((() => async function(pp, op, gp, Zp) {
          var zp;
          const {
            signal: Op,
            sleep: Dp
          } = Zp, Bp = jp(pp, "joinOrCreate", op), bp = JSON.stringify(gp);
          let qp = null;
          for (let jp = 0; jp < Ip; jp++) {
            var Cp;
            if (jp > 0) await Dp(null !== (Cp = lp[jp - 1]) && void 0 !== Cp ? Cp : 1500, Op);
            let pp;
            (0, Tp.s)(Op);
            try {
              pp = await Up(Bp, bp, Zp)
            } catch (dp) {
              (0, Tp.s)(Op), qp = ip(dp);
              continue
            }
            const {
              response: op,
              answer: gp,
              refusal: zp,
              lost: Ip
            } = pp;
            if (null === Ip) {
              if (null !== zp) throw rp(zp, gp);
              if (op.ok && null !== gp && Rp(gp)) return gp;
              qp = new ap.t(`seat request answered HTTP ${op.status}${null===gp?" without JSON":" without a seat"}`, !1, void 0, op.status)
            } else qp = ip(Ip.error)
          }
          throw null !== (zp = qp) && void 0 !== zp ? zp : new ap.t("seat request made no attempt", !1)
        }(pp, op, gp, {
          ...Bp,
          signal: dp,
          sleep: bp
        })), dp, bp);
        return Cp.answered(), Zp
      } finally {
        Cp.stop(), qp.unfollow()
      }
    }

    function ip(pp) {
      return new ap.t(pp instanceof Error ? pp.message : String(pp), !0, pp)
    }
    async function Up(pp, op, gp) {
      var Zp;
      const {
        signal: zp
      } = gp, Op = null !== (Zp = gp.fetch) && void 0 !== Zp ? Zp : fetch, Dp = await Op(pp, {
        method: "POST",
        headers: {
          ...Bp,
          Accept: "application/json",
          "Content-Type": "application/json"
        },
        body: op,
        credentials: "include",
        signal: zp
      }), {
        answer: ap,
        lost: Ip
      } = await async function(pp) {
        try {
          const op = await pp.json();
          return {
            answer: "object" === typeof op && null !== op ? op : null,
            lost: null
          }
        } catch (op) {
          return {
            answer: null,
            lost: op instanceof SyntaxError ? null : {
              error: op
            }
          }
        }
      }(Dp), lp = null !== ap && "string" === typeof ap.error ? ap.error : null;
      var bp;
      null !== lp && (null === (bp = gp.onRefusal) || void 0 === bp || bp.call(gp));
      return (0, Tp.s)(zp), {
        response: Dp,
        answer: ap,
        refusal: lp,
        lost: Ip
      }
    }

    function rp(pp, op) {
      return new ap.n(pp, "number" === typeof(null === op || void 0 === op ? void 0 : op.code) ? op.code : 0, (0, Dp.m)(pp).text)
    }
    class dp extends Error {
      constructor(pp, op) {
        super(pp), this.code = op, this.name = "SeatHttpError"
      }
    }
    async function Vp(pp, op, gp) {
      let Zp = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const {
        response: Tp,
        answer: zp,
        refusal: Op,
        lost: Dp
      } = await Up(jp(pp, "reconnect", op), JSON.stringify({
        reconnectionToken: gp
      }), Zp);
      if (null !== Dp) throw Dp.error;
      if (!Tp.ok) {
        const pp = null !== zp && "number" === typeof zp.code && 0 !== zp.code ? zp.code : Tp.status;
        throw new dp(`the seat's reconnect was refused: ${null!==Op&&void 0!==Op?Op:`HTTP ${Tp.status}`}`, pp)
      }
      if (null !== Op) throw rp(Op, zp);
      if (null === zp || !Rp(zp)) throw new Error("the seat's reconnect answered " + (null === zp ? "without JSON" : "without a seat"));
      return {
        ...zp,
        reconnectionToken: gp
      }
    }
    const vp = 10;

    function Sp(pp) {
      if (pp.byteLength < 2 || pp[0] !== vp) return null;
      const op = 2 + pp[1];
      return op > pp.byteLength ? null : (new TextDecoder).decode(pp.subarray(2, op))
    }

    function Rp(pp) {
      const op = pp.room;
      return "string" === typeof pp.sessionId && "object" === typeof op && null !== op && "string" === typeof op.roomId && "string" === typeof op.processId && "string" === typeof op.name
    }
  },
  42892: (pp, op, gp) => {
    gp.d(op, {
      $: () => rp,
      B: () => Rp,
      E: () => Lp,
      G: () => Vp,
      K: () => vp,
      M: () => ip,
      O: () => yp,
      R: () => Mp,
      U: () => qp,
      X: () => Wp,
      ab: () => Up,
      c: () => Tp,
      db: () => dp,
      e: () => Xp,
      f: () => np,
      hb: () => Sp,
      i: () => kp,
      l: () => jp,
      n: () => Cp,
      p: () => Jp,
      r: () => Fp,
      s: () => mp,
      w: () => sp,
      y: () => Ap
    });
    var Zp = gp(3905);
    const Tp = {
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

    function zp(pp, op) {
      return !ArrayBuffer.isView(pp) || pp instanceof DataView ? Array.isArray(pp) ? pp.map((pp => op(pp))) : pp : Array.from(pp, (pp => op(pp)))
    }

    function Op(pp) {
      if ("string" !== typeof pp) return pp;
      for (let op = 0; op < pp.length; op++) {
        const gp = pp.charCodeAt(op);
        if (gp >= 55296 && gp <= 57343) return ap.decode(Dp.encode(pp))
      }
      return pp
    }
    const Dp = new TextEncoder,
      ap = new TextDecoder;

    function Bp(pp) {
      return pp
    }
    let Ip;

    function lp(pp) {
      return null === pp || "object" !== typeof pp ? pp : [Op(pp.policy), Op(pp.fD)]
    }

    function bp(pp) {
      return null === pp || "object" !== typeof pp ? pp : [zp(pp.Fg, Bp), zp(pp.Ga, Bp)]
    }

    function jp(pp) {
      return null === (op = pp) || "object" !== typeof op ? op : [Op(op.dD), Op(op.VD)];
      var op
    }

    function qp(pp) {
      return null === (op = pp) || "object" !== typeof op ? op : [op.id, op.ta];
      var op
    }

    function Cp(pp) {
      return null === (op = pp) || "object" !== typeof op ? op : [op.dz, Op(op.Vz), op.vz, Op(op.Fz), op.Jz, op.Lz, op.IO, Op(op.lO), Op(op.bO)];
      var op
    }

    function ip(pp) {
      return null === (op = pp) || "object" !== typeof op ? op : [zp(op.vO, Bp), op.SO];
      var op
    }

    function Up(pp) {
      return null === (op = pp) || "object" !== typeof op ? op : [zp(op.oB, (pp => Op(pp))), Op(op.gB), op.ZB];
      var op
    }

    function rp(pp) {
      return null === (op = pp) || "object" !== typeof op ? op : [zp(op.kD, Bp), Op(op.MD), Op(op.nD), op.XD];
      var op
    }

    function dp(pp) {
      return null === (op = pp) || "object" !== typeof op ? op : [Op(op.bZ), Op(op.jZ)];
      var op
    }

    function Vp(pp) {
      return null === (op = pp) || "object" !== typeof op ? op : [Op(op.vD)];
      var op
    }

    function vp(pp) {
      return Op(pp)
    }

    function Sp(pp) {
      return null === (op = pp) || "object" !== typeof op ? op : [Op(op.tD), Op(op.eD), Op(op.policy), Op(op.fD), zp(op.KD, (pp => Op(pp)))];
      var op
    }

    function Rp(pp) {
      return lp(pp)
    }

    function Fp(pp) {
      return lp(pp)
    }

    function Ap(pp) {
      return null === (op = pp) || "object" !== typeof op ? op : [Op(op.zD)];
      var op
    }

    function yp(pp) {
      return pp
    }

    function sp(pp) {
      return null === (op = pp) || "object" !== typeof op ? op : [Op(op.RO), Op(op.FO)];
      var op
    }

    function Jp(pp) {
      return Op(pp)
    }

    function Lp(pp) {
      return bp(pp)
    }

    function kp(pp) {
      return bp(pp)
    }

    function Mp(pp) {
      return null === (op = pp) || "object" !== typeof op ? op : [Op(op.OD)];
      var op
    }

    function np(pp) {
      return (Ip ??= (0, Zp.d)().map((pp => pp.name)), Ip).map((op => {
        return "string" === typeof(gp = pp[op]) ? Op(gp) : zp(gp, Bp);
        var gp
      }))
    }

    function Xp(pp) {
      return Op(pp)
    }

    function mp(pp) {
      return null === (op = pp) || "object" !== typeof op ? op : [Op(op.Ea), Op(op.ha)];
      var op
    }

    function Wp(pp) {
      return null === (op = pp) || "object" !== typeof op ? op : [op.oa, op.ga, op.Ta];
      var op
    }
  },
  7646: (pp, op, gp) => {
    gp.d(op, {
      b: () => Op,
      e: () => Dp
    });
    var Zp = gp(2994),
      Tp = gp(7649);
    let zp = null;

    function Op(pp) {
      zp = {
        pack: pp.metaData.id === Zp.e ? null : pp
      }
    }

    function Dp(pp) {
      return !(null === zp || !(0, Tp.c)(zp.pack, pp)) && (zp = null, !0)
    }
  },
  40636: (pp, op, gp) => {
    gp.d(op, {
      c: () => Zp
    });
    const Zp = {
      Nametag: 1,
      MultilineText: 2,
      Board: 3,
      Leaderboard: 4
    }
  },
  37769: (pp, op, gp) => {
    gp.d(op, {
      b: () => Tp,
      d: () => Zp
    });
    const Zp = "bloxd-wasm-joined",
      Tp = "bloxd-wasm-first-view"
  },
  43034: (pp, op, gp) => {
    gp.r(op), gp.d(op, {
      followPageUiPack: () => Jj,
      loadGameAheadOfCode: () => Ol,
      packForGame: () => sj,
      playWasmGame: () => uj,
      prefetchWasmPreviews: () => fI,
      setGamePackConfirm: () => Ub,
      startWasmPlay: () => Xj,
      startWasmPreviews: () => eI
    });
    var Zp = gp(937),
      Tp = gp(1571),
      zp = gp(762),
      Op = gp(43039),
      Dp = gp(2611),
      ap = gp(20),
      Bp = gp(6627),
      Ip = gp(6960),
      lp = gp(1803),
      bp = gp(2318),
      jp = gp(1817),
      qp = gp(38568),
      Cp = gp(1678),
      ip = gp(12028),
      Up = gp(923),
      rp = gp(1682),
      dp = gp(5704),
      Vp = gp(2470),
      vp = gp(5740);
    let Sp = null,
      Rp = null,
      Fp = null,
      Ap = !1,
      yp = "previews",
      sp = null,
      Jp = !1,
      Lp = 0,
      kp = null,
      Mp = 0;

    function np(pp) {
      yp = pp
    }

    function Xp(pp) {
      var op;
      const gp = pp instanceof Error ? pp.name : null;
      return null !== (op = Up.g.find((pp => pp === gp))) && void 0 !== op ? op : "other"
    }

    function mp() {
      Sp ??= performance.now()
    }

    function Wp() {
      cp(null === sp || "ok" === sp ? "stopped" : sp)
    }

    function cp(pp) {
      var op;
      const gp = kp;
      if (null === gp) return;
      kp = null;
      const Zp = performance.now();
      (0, rp.logClientMeasurement)("wasm_core_reboot", {
        loadMs: Math.round(Math.max(0, (null !== (op = Rp) && void 0 !== op ? op : gp) - gp)),
        bootMs: Math.round(Zp - gp),
        recycles: Lp
      }, {
        outcome: pp,
        deviceMemory: (0, dp.l)()
      })
    }

    function Gp(pp) {
      Rp ??= performance.now(), sp = pp, Mp > 0 && wp()
    }

    function wp() {
      null !== Rp && null !== sp && (0, Cp.z)("wasm_loaded", Rp, `${sp}:${(0,dp.l)()}`)
    }
    const Pp = {
      ready: () => {
        Vp.d.markAdmissionAwaited()
      },
      adEnded: () => {
        Vp.d.markJoinAdEnded()
      },
      admitted: () => {
        Vp.d.markAdmitted()
      }
    };
    var Hp = gp(43042),
      Yp = gp(432),
      xp = gp(848),
      Qp = gp(33);
    var Ep = gp(41241),
      hp = gp(2011),
      tp = gp(43050),
      ep = gp(11970),
      fp = gp(9091),
      Kp = gp(41886),
      Np = gp(7407),
      po = gp(40925),
      oo = gp(42950),
      go = gp(42892);
    const Zo = {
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

    function To(pp) {
      const op = {
        ...oo.e[pp]
      };
      for (const gp of Object.keys(Zo[pp])) delete op[gp];
      return op
    }

    function zo() {
      var pp, op;
      return null === (pp = null === (op = (0, po.h)()) || void 0 === op ? void 0 : op.localPlayerAlive()) || void 0 === pp || pp
    }

    function Oo() {
      var pp, op;
      return null !== (pp = null === (op = (0, po.h)()) || void 0 === op ? void 0 : op.localDeaths()) && void 0 !== pp ? pp : null
    }
    const Do = {
        current: zo,
        watch: pp => {
          let op = zo(),
            gp = Oo();
          return (0, Np.z)((() => {
            const Zp = zo(),
              Tp = Oo(),
              zp = null !== Tp && null !== gp && Tp !== gp;
            gp = Tp, zp ? (op || pp(!0), pp(!1), Zp && pp(!0), op = Zp) : Zp !== op && (op = Zp, pp(Zp))
          }))
        }
      },
      ao = {
        states: {
          ...To("states"),
          localPlayerAlive: Do
        },
        events: {
          ...To("events"),
          localPlayerAliveSet: {
            watch: Do.watch
          }
        },
        commands: {
          ...To("commands"),
          respawn: () => {
            var pp;
            null === (pp = (0, po.h)()) || void 0 === pp || pp.respawn()
          },
          playEmote: pp => {
            var op;
            null === (op = (0, po.h)()) || void 0 === op || op.send(go.c.PlayEmote, (0, go.G)({
              vD: pp
            }))
          },
          applyTemporaryThirdPerson: pp => {
            var op;
            let {
              durationMs: gp
            } = pp;
            null === (op = (0, po.h)()) || void 0 === op || op.thirdPersonFor(gp)
          },
          bindCustomButtonKeys: pp => {
            var op;
            null === (op = (0, po.h)()) || void 0 === op || op.bindCustomButtonKeys(pp)
          },
          pressCustomButton: pp => {
            var op;
            let {
              id: gp,
              down: Zp
            } = pp;
            null === (op = (0, po.h)()) || void 0 === op || op.pressCustomButton(gp, Zp)
          },
          setLookSensitivity: () => {},
          wakeUp: pp => {
            const op = (0, go.R)({
                OD: pp
              }),
              gp = () => {
                const pp = (0, po.h)();
                return !(null !== pp && void 0 !== pp && pp.isSessionLive) || pp.send(go.c.StopSleeping, op)
              };
            if (!gp()) {
              const pp = (0, Np.z)((() => {
                gp() && pp()
              }))
            }
          },
          setCameraZoom: pp => {
            var op;
            null === (op = (0, po.h)()) || void 0 === op || op.setCameraZoom(pp)
          }
        },
        queries: To("queries"),
        lookups: {
          ...To("lookups"),
          cameraZoom: () => {
            var pp, op;
            return null !== (pp = null === (op = (0, po.h)()) || void 0 === op ? void 0 : op.cameraZoom()) && void 0 !== pp ? pp : 0
          }
        }
      };
    var Bo = gp(40945),
      Io = gp(6909),
      bo = gp(40931),
      jo = gp(40940),
      qo = gp(43055),
      Co = gp(1582),
      io = gp(120),
      Uo = gp(6639),
      ro = gp(3368),
      Vo = gp(1495);
    const vo = {
      TD: () => (0, Co.f)(),
      inbuiltOverwritten: () => Uo.g,
      reflectApplyHit: () => Vo.b,
      definerHit: () => io.currentUrl.c,
      emitReplaced: () => (0, ap.b)(),
      confirmMesh: () => (0, ro.c)(),
      confirmMeshHitStack: () => (0, ro.f)()
    };
    var So = gp(40947),
      Ro = gp(43065);
    var Fo = gp(18),
      Ao = gp(2616),
      yo = gp(2573),
      so = gp(2675),
      Jo = gp(1521),
      Lo = gp(1574),
      ko = gp(40735);

    function Mo() {
      return Lo.f.get().getCurrentLanguageCode()
    }

    function no(pp) {
      const op = () => {
        pp({
          translate: (pp, op) => (0, Jo.v)(Mo(), pp, op),
          keyBindingText: pp => {
            const op = (0, yo.p)(pp, Fo.b.get("isTouchScreen"));
            return null !== op ? (0, Jo.y)(Mo(), op.translationKey, op.params) : (0, yo.k)((0, yo.o)(pp))
          },
          socialBadge: so.e,
          hiddenNames: Ao.b.shown,
          loadsFontRest: (0, ko.c)(Mo())
        })
      };
      let gp = !1;
      const Zp = () => {
        const pp = Mo();
        (0, Jo.n)(pp).then((() => {
          gp || pp !== Mo() || op()
        }))
      };
      let Tp = (0, so.i)();
      op(), Zp();
      const zp = [(0, Lo.h)((() => {
        op(), Zp()
      })), (0, ap.f)("customBindingsChanged", op), (0, ap.f)("appManagerUpdated|isTouchScreen", op), (0, so.c)((() => {
        const pp = (0, so.i)();
        pp !== Tp && (Tp = pp, op())
      })), Ao.b.subscribe(op)];
      return () => {
        gp = !0;
        for (const pp of zp) pp()
      }
    }
    var Xo = gp(1527),
      mo = gp(42819),
      Wo = gp(41006);
    const co = {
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
      wasmScreens: Xo.wasmScreens
    };
    let Go = null;

    function wo(pp) {
      let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      return null === Go ? function(pp) {
        var op, gp;
        let Zp = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const [Tp, zp] = pp.split(":"), Op = null !== (op = null === (gp = co[Tp]) || void 0 === gp ? void 0 : gp[zp]) && void 0 !== op ? op : pp;
        return Op.replace(/\{\{(\w+)\}\}/g, ((pp, op) => {
          var gp;
          return null !== (gp = Zp[op]) && void 0 !== gp ? gp : pp
        }))
      }(pp, op) : Go(pp, op)
    }

    function Po(pp, op) {
      (0, mo.b)();
      const gp = document.createElement("div");
      gp.setAttribute("role", "alertdialog"), gp.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;z-index:100;display:flex;align-items:center;justify-content:center;background:rgba(0,0,0,0.7);font:16px sans-serif;color:#fff";
      const Zp = document.createElement("div");
      Zp.style.cssText = "max-width:28rem;padding:1.5rem;background:#1c2333;text-align:center";
      const Tp = document.createElement("h2");
      Tp.textContent = wo(pp.title);
      const zp = document.createElement("p");
      if (zp.textContent = wo(pp.help, pp.helpValues), zp.style.whiteSpace = "pre-line", Zp.append(Tp, zp), pp.discordLink) {
        const pp = document.createElement("a");
        pp.href = Wo.d, pp.target = "_blank", pp.rel = "noreferrer", pp.style.color = "#8ab4ff", pp.textContent = wo("wasmScreens:reportOnDiscord"), Zp.append(pp)
      }
      const Op = document.createElement("div");
      return Op.style.cssText = "display:flex;gap:1rem;justify-content:center;margin-top:1.5rem", Zp.append(Op), gp.append(Zp), document.body.append(gp), new Promise((Zp => {
        const Tp = pp => {
            null === op || void 0 === op || op.removeEventListener("abort", zp), gp.remove(), Zp(pp)
          },
          zp = () => {
            Tp(!1)
          };
        null === op || void 0 === op || op.addEventListener("abort", zp, {
          once: !0
        });
        const Dp = (pp, op) => {
          const gp = document.createElement("button");
          gp.textContent = wo(pp), gp.style.cssText = "padding:0.5rem 1.25rem;font:inherit", gp.addEventListener("click", (() => {
            Tp(op)
          })), Op.append(gp)
        };
        null !== pp.cancel && Dp(pp.cancel, !1), Dp(pp.confirm, !0)
      }))
    }
    var Ho = gp(11966),
      uo = gp(784),
      Yo = gp(792),
      xo = gp(2643),
      Qo = gp(3339),
      Eo = gp(43031),
      ho = gp(3341);
    const to = ["none", "idle", "now"];

    function eo() {
      const pp = () => (0, Qo.y)();
      return {
        memoryBytes: () => (0, Qo.o)().buffer.byteLength,
        reserveUpFront: op => pp().zb(op),
        reserveAhead: op => pp().Tb(op),
        setCeiling: op => {
          pp().Ob(op)
        },
        lowWater: () => to[pp().Zb()] ?? "none",
        stats: () => function(pp) {
          const op = new Uint32Array((0, Qo.o)().buffer, pp, 17),
            gp = pp => op[pp] ?? 0,
            Zp = pp => ({
              upFront: gp(pp),
              ahead: gp(pp + 1),
              onDemandInFrame: gp(pp + 2),
              onDemand: gp(pp + 3)
            });
          return {
            memoryBytes: gp(0),
            initialBytes: gp(1),
            liveBytes: gp(2),
            peakLiveBytes: gp(3),
            headroomBytes: gp(4),
            unusedBytes: gp(5),
            ceilingBytes: gp(6),
            reservesRefused: gp(7),
            grows: Zp(8),
            grownBytes: Zp(12),
            allocationsRefused: gp(16)
          }
        }(pp().Db()),
        takeBallast: () => pp().ab(),
        takePressure: () => pp().Bb()
      }
    }
    var fo = gp(7247);
    var Ko = gp(42983),
      No = gp(1689),
      pg = gp(2453),
      og = gp(1697),
      gg = gp(5761),
      Zg = gp(2637),
      Tg = gp(3377),
      zg = gp(41244),
      Og = gp(41246),
      Dg = gp(988);
    var ag = gp(6041);
    let Bg = null;
    var Ig = gp(1531),
      lg = gp(1549),
      bg = gp(2478),
      jg = gp(6546),
      qg = gp(6616),
      Cg = gp(6210),
      ig = gp(58),
      Ug = gp(1068),
      rg = gp(2456),
      dg = gp(1064),
      Vg = gp(11791),
      vg = gp(1050),
      Sg = gp(43068),
      Rg = gp(7411),
      Fg = gp(6564);

    function Ag(pp) {
      let {
        surface: op,
        backend: gp
      } = pp;
      const Zp = (Tp = op.width, zp = op.height, Math.max(0, Tp) * Math.max(0, zp) * 8);
      var Tp, zp;
      if ("webgl" !== gp && "webgl1" !== gp) return Zp;
      try {
        var Op;
        const pp = op,
          Zp = "webgl" === gp ? pp.getContext("webgl2") : pp.getContext("webgl");
        null === Zp || void 0 === Zp || null === (Op = Zp.getExtension("WEBGL_lose_context")) || void 0 === Op || Op.loseContext()
      } catch {}
      return Zp
    }
    var yg = gp(6574);

    function sg(pp) {
      let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => document.createElement("canvas");
      try {
        var gp;
        const Zp = op(),
          Tp = pp ? Zp.getContext("webgl") : Zp.getContext("webgl2");
        return null !== Tp && (null === (gp = Tp.getExtension("WEBGL_lose_context")) || void 0 === gp || gp.loseContext(), !0)
      } catch {
        return !1
      }
    }
    var Jg = gp(43010),
      Lg = gp(41227);
    const kg = (Mg = function(pp) {
      const op = new URLSearchParams(pp).get("wasmFill");
      return "any" === op || "cores" === op ? op : null
    }("undefined" === typeof window ? "" : window.location.search), ng = Dg.c.wasm_fill_any_cores_v1, null !== Mg ? "any" === Mg : "any_cores" === ng);
    var Mg, ng;
    const Xg = "[bloxd-wasm-client]",
      mg = [6e4, 12e4];
    let Wg, cg = null;

    function Gg(pp, op) {
      clearTimeout(Wg), cg = pp;
      const gp = (pp, Zp, Tp) => {
        Wg = setTimeout((() => {
          const {
            due: Tp,
            filledBefore: zp
          } = (0, Jg.b)(), Op = function(pp, op, gp) {
            if (!(0, Lg.e)(kg)) return "gate";
            const Zp = pp.joined();
            return null === Zp ? "no-game" : Zp !== cg ? "other-game" : pp.halted() ? "halted" : op > 0 ? null : gp > 0 ? "filled-before" : "none-listed"
          }(op, Tp, zp);
          if ((0, rp.logClientMeasurement)("wasm_cache_fill", {
              due: Tp,
              filledBefore: zp,
              atS: Zp / 1e3
            }, {
              result: null !== Op && void 0 !== Op ? Op : "filling"
            }), null === Op) {
            console.info(`${Xg} wasm cache fill: downloading ${Tp} module(s) for the HTTP cache, ${Zp/1e3} s after playable`);
            const pp = performance.now();
            return void(0, Jg.e)().then((op => {
              let {
                downloaded: gp,
                failed: Zp
              } = op;
              const Tp = (0, Jg.b)().due,
                zp = Math.round(performance.now() - pp),
                Op = Zp > 0 ? "failed" : Tp > 0 ? "left" : "filled";
              (0, rp.logClientMeasurement)("wasm_cache_fill_done", {
                downloaded: gp,
                failed: Zp,
                left: Tp,
                ms: zp
              }, {
                result: Op
              }), console.info(`${Xg} wasm cache fill ${Op}: ${gp} downloaded, ${Zp} failed, ${Tp} still due, ${zp} ms`)
            }))
          }
          const Dp = "gate" === Op ? void 0 : mg[pp + 1],
            ap = `${Xg} wasm cache fill skipped: ${Op}, ${Zp/1e3} s after playable, ${`${Tp} module(s) due, ${zp} filled before`}${void 0===Dp?"":"; checking again later"}`;
          "none-listed" === Op || "filled-before" === Op ? console.info(ap) : "gate" !== Op && console.warn(ap), void 0 !== Dp && gp(pp + 1, Dp, Dp - Zp)
        }), Tp)
      };
      gp(0, mg[0], mg[0])
    }
    var wg = gp(40876),
      Pg = gp(1190);
    const Hg = {
      noaReady: null,
      beforeServerListeners: null,
      wasmNetReady: null,
      wasmSessionReady: null,
      serverSilenceExcused: null
    };
    var ug = gp(43072);
    class Yg {
      constructor(pp, op, gp) {
        this.showView = pp, this.holdForAd = op, this.render = gp
      }
      pointerUnlockRequestsChanged() {
        (0, Sg.v)()
      }
      pointerLockDebugEntries() {
        return [{
          label: "Locked to the canvas",
          value: String((0, Sg.q)())
        }]
      }
      setGameViewShown(pp) {
        this.showView(pp)
      }
      setGameView(pp) {
        (0, ug.h)(pp)
      }
      videoAdHold(pp, op) {
        this.holdForAd(pp, op)
      }
      gameRender() {
        return this.render()
      }
    }
    class xg {
      leave(pp) {
        ! function(pp) {
          if (null !== (0, jp.b)().websocketUrl) try {
            (0, Np.L)().leaveGame(pp)
          } finally {
            (0, jp.o)({
              websocketUrl: null
            })
          }
        }(pp)
      }
      isReplay() {
        return !1
      }
    }
    class Qg {
      constructor(pp) {
        this.workMs = pp
      }
      watchFrameStarts(pp) {
        return (0, Np.r)(pp)
      }
      watchFrames(pp) {
        return (0, Np.q)(pp)
      }
      watchTicks(pp) {
        return (0, Np.z)(pp)
      }
      frameWorkMs() {
        return this.workMs()
      }
    }
    var Eg = gp(41012),
      hg = gp(1826),
      tg = gp(43077);

    function eg(pp) {
      return pp >= 0 ? Math.min(1, pp) : 0
    }

    function fg(pp, op) {
      const {
        fade: gp
      } = pp;
      return null === gp || op - gp.at >= gp.ms ? pp.volume : gp.from + (pp.volume - gp.from) * Math.max(0, (op - gp.at) / gp.ms)
    }

    function Kg(pp) {
      const op = Object.entries(pp),
        gp = new Uint32Array(op.length);
      let Zp = 0;
      for (const [Op, [, Dp]] of op.entries()) gp[Op] = Dp.length, Zp += Dp.length;
      const Tp = new Float64Array(3 * Zp);
      let zp = 0;
      for (const [, Op] of op)
        for (const pp of Op) Tp.set(pp, zp), zp += 3;
      return {
        blocks: op.map((pp => {
          let [op] = pp;
          return op
        })).join("\0"),
        counts: gp,
        values: Tp
      }
    }
    class Ng {
      constructor(pp, op) {
        this.core = pp, this.warn = op, this.latest = 0
      }
      async feed() {
        let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : pZ;
        const op = ++this.latest;
        let gp;
        try {
          gp = await pp()
        } catch (Zp) {
          return void(this.core.isStopped || op !== this.latest || this.warn("the block colours didn't load, so block particles draw grey", Zp))
        }
        op === this.latest && (this.core.setBlockColours(gp) || this.core.isStopped || this.warn("the core refused the block colours: block particles draw grey"))
      }
    }
    async function pZ() {
      return Kg((await gp.e(10).then((() => gp(38640)))).averageColors)
    }
    var oZ = gp(7417),
      gZ = gp(7419),
      ZZ = gp(40894),
      TZ = gp(6004),
      zZ = gp(41009),
      OZ = gp(40859),
      DZ = gp(773),
      aZ = gp(42077),
      BZ = gp(767),
      IZ = gp(441),
      lZ = gp(40797);
    const bZ = [3e4, 12e4, 3e5];
    class jZ extends Error {}
    const qZ = {
      mobTypes: DZ.r,
      vehicleTypes: aZ.d,
      mobAiStates: DZ.p,
      playerPoses: BZ.p
    };
    var CZ = gp(40781),
      iZ = gp(40802),
      UZ = gp(40828),
      rZ = gp(40889),
      dZ = gp(5697),
      VZ = gp(1314),
      vZ = gp(9446),
      SZ = gp(43080),
      RZ = gp(43084),
      FZ = gp(3399),
      AZ = gp(1662);
    const yZ = "Reconnecting";
    class sZ {
      constructor(pp) {
        this.hooks = pp, this.graceMs = 0, this.sessionBased = !1, this.controller = void 0, this.frozen = !1, this.stopped = !1, this.listening = !1, this.ended = !1, this.retryNow = () => {
          "visible" === document.visibilityState && this.controller.retryNow()
        }, this.onPageHide = pp => {
          pp.persisted || this.leave()
        }, this.controller = new FZ.e((op => pp.reconnect(op)), {
          isSessionLive: () => !this.ended && pp.isLive(),
          onPhaseChanged: pp => {
            this.onPhaseChanged(pp)
          },
          onReconnected: op => {
            pp.onReconnected(op)
          },
          onGaveUp: op => {
            !this.ended && pp.isLive() && pp.onGaveUp(this.sessionBased, op)
          }
        })
      }
      onInitialInfo(pp, op) {
        this.graceMs = pp, this.sessionBased = op
      }
      canHoldSeat() {
        return this.graceMs > 0 && !this.ended
      }
      isResuming() {
        return "connected" !== this.controller.phase
      }
      onConnectionLost(pp) {
        this.ended || this.controller.onConnectionLost(pp, this.graceMs)
      }
      onResuming() {
        this.ended || this.controller.onResuming()
      }
      onResumed() {
        this.controller.stop()
      }
      leave() {
        const pp = this.isResuming() && !this.controller.awaitingResumeOnRoom,
          op = this.controller.heldToken;
        this.end(), pp && "" !== op && this.hooks.releaseSeat(op)
      }
      end() {
        this.ended = !0, this.controller.stop()
      }
      onPhaseChanged(pp) {
        const op = (0, FZ.H)(pp);
        op !== this.stopped && (this.stopped = op, this.hooks.freeze(op));
        const gp = "frozen" === pp || "resuming" === pp && this.frozen;
        gp && !this.frozen ? (0, AZ.A)(yZ, {
          overridesPause: !0
        }) : !gp && this.frozen && (0, AZ.x)(yZ), this.frozen = gp, this.setListening("connected" !== pp), ap.e.Zl(FZ.B, gp ? "frozen" : pp)
      }
      setListening(pp) {
        pp !== this.listening && (this.listening = pp, pp ? (window.addEventListener("online", this.retryNow), document.addEventListener("visibilitychange", this.retryNow), window.addEventListener("pagehide", this.onPageHide)) : (window.removeEventListener("online", this.retryNow), document.removeEventListener("visibilitychange", this.retryNow), window.removeEventListener("pagehide", this.onPageHide)))
      }
    }
    var JZ = gp(7443),
      LZ = gp(4213);
    const kZ = LZ.q.KeysDisabled | LZ.q.LookFrozen | LZ.q.ClicksSuppressed,
      MZ = FZ.i;
    var nZ = (0, RZ.d)("resumingConn");
    class XZ {
      constructor(pp) {
        let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.shell = pp, this.now = op, this.session = void 0, this.attempt = null, this.landed = null, this.initialInfoConn = 0, this.initialInfoOffer = !1, this.completedEarlyConn = 0, Object.defineProperty(this, nZ, {
          writable: !0,
          value: 0
        }), this.drops = 0, this.session = new sZ({
          reconnect: pp => this.reconnect(pp),
          isLive: () => pp.isLive(),
          onReconnected: op => {
            this.landed = op, pp.onReconnected(op), this.landIfResumed()
          },
          onGaveUp: (op, gp) => {
            this.abortAttempt(), pp.onGaveUp(op, gp)
          },
          freeze: op => {
            pp.fn(op), (0, JZ.k)(kZ, op ? kZ : 0, "reconnectFreeze")
          },
          releaseSeat: pp => {
            this.releaseSeat(pp)
          }
        })
      }
      isResuming() {
        return this.session.isResuming()
      }
      get resumingConn() {
        return (0, SZ.e)(this, nZ)[nZ]
      }
      canHoldSeat() {
        return this.session.canHoldSeat()
      }
      onInitialInfo(pp) {
        let {
          conn: op,
          graceMs: gp,
          sessionBased: Zp,
          replayOffer: Tp
        } = pp;
        this.session.onInitialInfo(gp, Zp), this.isResuming() && (this.initialInfoConn = op, this.initialInfoOffer = Tp, this.landIfResumed())
      }
      onResumeComplete(pp) {
        0 !== pp && (pp === (0, SZ.e)(this, nZ)[nZ] ? ((0, SZ.e)(this, nZ)[nZ] = 0, this.session.onResumed()) : this.isResuming() && (this.completedEarlyConn = pp))
      }
      onDropped(pp) {
        this.drops++, this.landed = null, this.initialInfoConn = 0, this.initialInfoOffer = !1, this.completedEarlyConn = 0, (0, SZ.e)(this, nZ)[nZ] = 0, this.session.onConnectionLost(pp)
      }
      leave() {
        this.session.leave(), this.dispose()
      }
      dispose() {
        this.abortAttempt(), this.landed = null, this.completedEarlyConn = 0, (0, SZ.e)(this, nZ)[nZ] = 0, this.session.end()
      }
      reconnect(pp) {
        const op = this.attempt;
        if (null !== op && this.awaitingJoinRoom(op)) return op.result;
        this.abortAttempt();
        const gp = new AbortController,
          Zp = this.drops,
          Tp = {
            attachedAt: null
          },
          zp = this.shell.reconnect(pp, gp.signal, (() => {
            Tp.attachedAt = this.now()
          })).then((pp => {
            if (this.clearAttempt(Op), this.drops !== Zp) throw new Error("the resumed room dropped before its attempt settled");
            return pp
          }), (pp => {
            throw this.clearAttempt(Op), pp
          })),
          Op = {
            abort: gp,
            socket: Tp,
            result: zp
          };
        return this.attempt = Op, zp
      }
      clearAttempt(pp) {
        this.attempt === pp && (this.attempt = null)
      }
      abortAttempt() {
        let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : new DOMException("the reconnect attempt was given up", "AbortError");
        const op = this.attempt;
        this.attempt = null, null === op || void 0 === op || op.abort.abort(pp)
      }
      awaitingJoinRoom(pp) {
        const op = pp.socket.attachedAt;
        return null !== op && this.now() - op < MZ
      }
      releaseSeat(pp) {
        const op = this.attempt,
          gp = null !== op && this.awaitingJoinRoom(op);
        this.abortAttempt(new bo.p), gp || this.shell.releaseSeat(pp)
      }
      landIfResumed() {
        const pp = this.landed;
        if (null !== pp && pp.conn === this.initialInfoConn) {
          const op = this.initialInfoOffer && this.completedEarlyConn !== pp.conn;
          if (this.landed = null, this.initialInfoConn = 0, this.initialInfoOffer = !1, this.completedEarlyConn = 0, this.abortAttempt(), !op) return void this.session.onResumed();
          (0, SZ.e)(this, nZ)[nZ] = pp.conn, this.session.onResuming()
        }
      }
    }
    class mZ {
      constructor(pp) {
        let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.onSilent = pp, this.now = op, this.lastHeardAt = void 0, this.resumedAt = void 0, this.lastCheckAt = void 0, this.wasVisible = "visible" === document.visibilityState, this.interval = void 0, this.check = () => {
          var pp;
          const op = this.now(),
            gp = op - this.lastCheckAt <= 2e3;
          this.lastCheckAt = op;
          const Zp = "visible" === document.visibilityState;
          !Zp || gp && this.wasVisible || (this.resumedAt = op), this.wasVisible = Zp, Zp && null !== (pp = Hg.serverSilenceExcused) && void 0 !== pp && pp.call(Hg) ? this.lastHeardAt = op : Zp && op - this.lastHeardAt > 12e3 && op - this.resumedAt > 2e3 && this.onSilent()
        }, this.lastHeardAt = op(), this.resumedAt = this.lastHeardAt, this.lastCheckAt = this.lastHeardAt, this.interval = setInterval(this.check, 1e3), document.addEventListener("visibilitychange", this.check), window.addEventListener("online", this.check)
      }
      heard() {
        this.lastHeardAt = this.now()
      }
      dispose() {
        clearInterval(this.interval), document.removeEventListener("visibilitychange", this.check), window.removeEventListener("online", this.check)
      }
    }
    var WZ = gp(43087),
      cZ = gp(40835),
      GZ = gp(40831),
      wZ = gp(2994),
      PZ = gp(2550),
      HZ = gp(6421),
      uZ = gp(40864),
      YZ = gp(7646);

    function xZ(pp) {
      let {
        pack: op,
        gameSource: gp
      } = pp;
      if (null !== gp && "" !== gp) return `game:${gp}`;
      if (null === op) return "default";
      const {
        id: Zp,
        version: Tp
      } = op.metaData;
      if (Zp !== wZ.o.CUSTOM) return `${Zp}@${Tp}`;
      const zp = [];
      for (const Op of [op.textureOverrides, op.modelOverrides, op.animations])
        for (const [pp, op] of Object.entries(null !== Op && void 0 !== Op ? Op : {})) zp.push(`${pp}:${op.length}`);
      return `${Zp}:${(0,PZ.j)(zp.join())}`
    }
    var QZ = gp(6611),
      EZ = gp(6018),
      hZ = gp(43089),
      tZ = gp(1259),
      eZ = gp(6027),
      fZ = gp(106),
      KZ = gp(5828),
      NZ = gp(5778),
      pT = gp(5820),
      oT = gp(5788),
      gT = gp(38066),
      ZT = gp(6425),
      TT = gp(40912),
      zT = gp(40908),
      OT = gp(40916);
    const DT = gZ.Y.ChunkRequested | gZ.Y.ChunkStored | gZ.Y.MeshLanded | gZ.Y.PlayerChunk | gZ.Y.WorldgenQueued | gZ.Y.WorldgenGenerated;
    var aT = gp(6200),
      BT = gp(41773),
      IT = gp(4220),
      lT = gp(2147),
      bT = gp(2255),
      jT = gp(4709),
      qT = gp(5225),
      CT = gp(828),
      iT = gp(878);
    const UT = 5,
      rT = 1e4,
      dT = 150,
      VT = dT + 10;
    let vT, ST = [],
      RT = 0,
      FT = !1;

    function AT(pp, op) {
      FT || (FT = !0, document.addEventListener("pointerlockchange", (() => {
        RT++
      })));
      const gp = RT,
        Zp = performance.now();
      clearTimeout(vT), vT = setTimeout((() => {
        const Tp = performance.now();
        Tp - Zp > 2 * dT || !pp() || ! function(pp) {
          return "visible" === document.visibilityState && !document.hasFocus() && Boolean(document.pointerLockElement) && RT === pp && !(0, bp.f)()
        }(gp) || (ST = ST.filter((pp => Tp - pp < rT)), ST.length >= UT || (ST.push(Tp), window.focus(), op()))
      }), dT)
    }
    var yT = gp(2353);

    function sT(pp) {
      const op = pp instanceof Element && pp !== document.body && pp !== document.documentElement && !(0, bT.n)(pp) && !pp.closest("#root");
      return {
        editable: (0, yT.d)(pp),
        outsideView: op
      }
    }
    var JT = gp(4225),
      LT = gp(7435),
      kT = gp(1735),
      MT = gp(43097),
      nT = gp(6832);
    const XT = 1e3 / 72;
    class mT {
      constructor() {
        this.lastMs = null, this.playMs = 0, this.sinceEnteredMs = 0, this.started = !1, this.windowMs = 0, this.intervals = [], this.late = 0, this.undrawn = 0, this.hitches = 0, this.badInRow = 0, this.fell = null
      }
      get fallenBack() {
        return this.fell
      }
      frame(pp, op, gp) {
        if (null !== this.fell) return null;
        if (!gp) return this.leftPlay(), null;
        const Zp = this.lastMs;
        if (this.lastMs = pp, null === Zp) return null;
        const Tp = pp - Zp;
        if (!(Tp > 0) || Tp > 5e3) return this.leftPlay(), this.lastMs = pp, null;
        this.started = !0, this.playMs += Tp, this.sinceEnteredMs += Tp, this.windowMs += Tp, this.intervals.push(Tp);
        const zp = Tp > nT.e,
          Op = "drawn" !== op;
        return this.late += zp ? 1 : 0, this.undrawn += Op ? 1 : 0, this.hitches += zp || Op ? 1 : 0, this.windowMs < 1e4 ? null : this.judge()
      }
      judge() {
        const pp = this.intervals.length,
          op = WT(this.intervals),
          gp = this.late / pp,
          Zp = this.undrawn / pp,
          Tp = op <= 20 && this.hitches / pp >= .2,
          zp = this.sinceEnteredMs - this.windowMs >= 6e4;
        return this.newWindow(), zp ? (this.badInRow = Tp ? this.badInRow + 1 : 0, this.badInRow < 3 ? null : (this.fell = {
          playMs: this.playMs,
          medianMs: op,
          lateShare: gp,
          undrawnShare: Zp
        }, this.fell)) : null
      }
      newWindow() {
        this.windowMs = 0, this.intervals.length = 0, this.late = 0, this.undrawn = 0, this.hitches = 0
      }
      leftPlay() {
        this.lastMs = null, this.started && (this.started = !1, this.sinceEnteredMs = 0, this.badInRow = 0, this.newWindow())
      }
    }

    function WT(pp) {
      var op;
      const gp = [...pp].sort(((pp, op) => pp - op));
      return null !== (op = gp[gp.length >> 1]) && void 0 !== op ? op : Number.NaN
    }
    const cT = 1e3,
      GT = {
        look: 1 / 0,
        press: 1 / 0
      };
    let wT = null,
      PT = !1;

    function HT(pp, op) {
      if (!PT) return;
      null !== wT && wT[op ? "lookStamps" : "pressStamps"]++;
      const gp = op ? "look" : "press";
      pp < GT[gp] && (GT[gp] = pp)
    }

    function uT(pp, op, gp, Zp) {
      if ("mid_frames" !== op) return pp;
      const {
        parts: Tp,
        overridden: zp
      } = (0, oT.j)();
      if (!Tp.has("transfer")) return console.info(`[mid frames] parts ${[...Tp].join(",")||"none"}: no transfer`), pp;
      zp && console.info(`[mid frames] parts ${[...Tp].join(",")}`);
      const Op = gp ? Zp ? function() {
        var pp;
        if ("undefined" === typeof OffscreenCanvas || !("transferControlToOffscreen" in HTMLCanvasElement.prototype)) return !1;
        const op = new OffscreenCanvas(1, 1).getContext("webgl2");
        return null === op || void 0 === op || null === (pp = op.getExtension("WEBGL_lose_context")) || void 0 === pp || pp.loseContext(), null !== op
      }() ? null : "OffscreenCanvas has no WebGL2 here" : "the page's renderer is open already" : "the renderer isn't WebGL2";
      return null !== Op ? (console.info(`[mid frames] none this session: ${Op}`), pp) : pp.transferControlToOffscreen()
    }
    class YT {
      constructor() {
        this.element = null
      }
      set(pp) {
        if (pp === (null !== this.element)) return;
        var op;
        if (!pp) return null === (op = this.element) || void 0 === op || op.remove(), void(this.element = null);
        const gp = document.createElement("div");
        gp.style.cssText = "position:fixed;left:0;bottom:0;width:1px;height:1px;background:rgba(0,0,0,.01);pointer-events:none;z-index:1", document.body.append(gp), gp.animate([{
          transform: "translateX(0)"
        }, {
          transform: "translateX(1px)"
        }], {
          duration: 1e3,
          iterations: 1 / 0
        }), this.element = gp
      }
    }
    class xT {
      constructor() {
        let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        this.samples = pp, this.sumMs = 0, this.count = 0
      }
      add(pp) {
        this.sumMs += pp, this.count++, null !== this.samples && this.samples.length < 5e3 && this.samples.push(Math.round(10 * pp) / 10)
      }
      meanMs() {
        return 0 === this.count ? 0 : Math.round(this.sumMs / this.count * 10) / 10
      }
    }
    class QT {
      constructor(pp, op, gp) {
        var Zp, Tp;
        this.arm = pp, this.offscreen = op, this.host = gp, this.intervals = [], this.lastRafMs = null, this.midCostMs = 0, this.timer = null, this.hold = new YT, this.since = void 0, this.rafDrawn = 0, this.midDrawn = 0, this.midPaced = 0, this.skips = new Map, this.lagSamples = (0, kT.o)("midframes") ? {
          raf: [],
          mid: []
        } : null, this.lagRaf = new xT(null === (Zp = this.lagSamples) || void 0 === Zp ? void 0 : Zp.raf), this.lagMid = new xT(null === (Tp = this.lagSamples) || void 0 === Tp ? void 0 : Tp.mid), this.parts = void 0, this.partsOverridden = void 0, this.fallBackWatch = new mT, this.drewMid = !1;
        const {
          parts: zp,
          overridden: Op
        } = (0, oT.j)();
        this.parts = zp, this.partsOverridden = Op, this.since = performance.now(), PT = !0, GT.look = 1 / 0, GT.press = 1 / 0, null !== this.lagSamples && (wT = {
          raf: 0,
          armed: 0,
          mid: 0,
          midPaced: 0,
          lookStamps: 0,
          pressStamps: 0
        }, function(pp, op, gp, Zp) {
          window.__bloxdMidFrameLag = () => ({
            arm: pp,
            offscreen: op,
            raf: ET(gp.raf),
            mid: ET(gp.mid),
            counts: {
              ...Zp
            }
          })
        }(this.arm, this.offscreen, this.lagSamples, wT))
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
      holds(pp, op) {
        return (this.partsOverridden ? "mid_frames" === this.arm && !this.fellBack : this.drawsMids) && this.parts.has("hold") && pp && !(0, MT.f)(cT, op)
      }
      animationFrame(pp) {
        null !== this.timer && (this.clearTimer(), this.skip("late")), null !== this.lastRafMs && (this.intervals.push(pp - this.lastRafMs), this.intervals.length > 15 && this.intervals.shift()), this.lastRafMs = pp
      }
      afterAnimationFrame(pp, op, gp) {
        const Zp = performance.now();
        "drawn" === op && (this.rafDrawn++, this.count("raf"), this.drew(this.lagRaf, Zp, !0));
        const Tp = this.host.inGame(),
          zp = this.fallBackWatch.frame(pp, op, Tp && !document.hidden);
        if (null !== zp && this.fallBack(zp), this.hold.set(this.holds(Tp, Zp)), Zp - this.since >= 6e4 && this.bl(Zp), !this.drawsMids) return;
        const Op = this.intervalMs(),
          Dp = this.skipWhy(Tp, Op, op, Zp - gp, Zp);
        null === Dp ? (this.count("armed"), this.timer = setTimeout((() => {
          this.timer = null, this.runMid()
        }), Math.max(0, pp + Op / 2 - Zp))) : this.skip(Dp)
      }
      fallBack(pp) {
        this.clearTimer(),
          function(pp, op, gp) {
            (0, rp.logClientMeasurement)("mid_frames_fallback", {
              play_s: Math.round(pp.playMs / 1e3),
              median_ms: Math.round(10 * pp.medianMs) / 10,
              late_pct: Math.round(100 * pp.lateShare),
              undrawn_pct: Math.round(100 * pp.undrawnShare)
            }, {
              ...gp,
              drew: op ? "yes" : "no"
            }), (0, Cp.v)({
              value: op ? "midfb_drew" : "midfb_shadow",
              playMs: pp.playMs
            })
          }(pp, this.drewMid, this.tags)
      }
      stop() {
        this.clearTimer(), this.hold.set(!1), PT = !1, this.bl(performance.now())
      }
      skipWhy(pp, op, gp, Zp, Tp) {
        return pp ? document.hidden ? "hidden" : (0, MT.f)(cT, Tp) ? "projected" : op >= XT && op <= 20 ? "paced" === gp ? "gpu_paced" : Math.max(Zp, this.midCostMs) > op / 2 ? (this.midCostMs = 0, "frame_cost") : null : "raf_rate" : "not_in_game"
      }
      runMid() {
        if (document.hidden) return void this.skip("hidden");
        if ((0, MT.f)(cT, performance.now())) return void this.skip("projected");
        if (!this.parts.has("draw")) return void this.skip("refused");
        const pp = performance.now(),
          op = this.host.runMid(pp);
        switch (this.midCostMs = performance.now() - pp, op) {
          case oZ.Zb.Drawn:
            this.midDrawn++, this.drewMid = !0, this.count("mid"), this.drew(this.lagMid, performance.now(), !1);
            break;
          case oZ.Zb.Paced:
            this.midPaced++, this.count("midPaced");
            break;
          case oZ.Zb.NotDrawn:
            this.skip("not_drawn");
            break;
          case oZ.Zb.Refused:
            this.skip("refused"), this.countRefusal(pp)
        }
      }
      intervalMs() {
        return WT(this.intervals)
      }
      skip(pp) {
        var op;
        this.skips.set(pp, (null !== (op = this.skips.get(pp)) && void 0 !== op ? op : 0) + 1), null !== this.lagSamples && this.count(`skip_${pp}`)
      }
      countRefusal(pp) {
        if (null === this.lagSamples || void 0 === this.host.midRefusal || !this.parts.has("reasons")) return;
        const op = this.host.midRefusal(pp);
        0 === op && this.count("refused_unexplained");
        for (let gp = 0; gp < 32; gp++) op & 1 << gp && this.count(`refused_bit_${gp}`)
      }
      count(pp) {
        var op;
        null !== this.lagSamples && null !== wT && (wT[pp] = (null !== (op = wT[pp]) && void 0 !== op ? op : 0) + 1)
      }
      drew(pp, op, gp) {
        const Zp = gp ? Math.min(GT.look, GT.press) : GT.look;
        Zp !== 1 / 0 && pp.add(op - Zp), GT.look = 1 / 0, gp && (GT.press = 1 / 0)
      }
      bl(pp) {
        var op, gp;
        const Zp = (pp - this.since) / 1e3;
        if (0 === this.rafDrawn || Zp <= 0) return void(this.since = pp);
        const Tp = this.intervalMs(),
          zp = {
            seconds: Math.round(Zp),
            drawn_per_s: Math.round((this.rafDrawn + this.midDrawn) / Zp * 10) / 10,
            raf_drawn: this.rafDrawn,
            mid_drawn: this.midDrawn,
            mid_paced: this.midPaced,
            raf_ms: Number.isFinite(Tp) ? Math.round(10 * Tp) / 10 : 0,
            input_to_draw_raf_ms: this.lagRaf.meanMs(),
            input_to_draw_raf_n: this.lagRaf.count,
            input_to_draw_mid_ms: this.lagMid.meanMs(),
            input_to_draw_mid_n: this.lagMid.count,
            fell_back: this.fellBack ? 1 : 0
          };
        for (const [Op, Dp] of this.skips) zp[`skip_${Op}`] = Dp;
        (0, rp.logClientMeasurement)("mid_frames", zp, this.tags), this.since = pp, this.rafDrawn = 0, this.midDrawn = 0, this.midPaced = 0, this.skips = new Map, this.lagRaf = new xT(null === (op = this.lagSamples) || void 0 === op ? void 0 : op.raf), this.lagMid = new xT(null === (gp = this.lagSamples) || void 0 === gp ? void 0 : gp.mid)
      }
    }

    function ET(pp) {
      const op = [...pp].sort(((pp, op) => pp - op)),
        gp = pp => {
          var gp;
          return 0 === op.length ? null : null !== (gp = op[Math.min(op.length - 1, Math.ceil(pp * op.length) - 1)]) && void 0 !== gp ? gp : null
        };
      return {
        n: op.length,
        p50: gp(.5),
        p90: gp(.9),
        p99: gp(.99)
      }
    }
    const hT = new Set([oZ.Cb.KeyDown, oZ.Cb.MouseMove, oZ.Cb.MouseDown, oZ.Cb.Wheel, oZ.Cb.TouchStart, oZ.Cb.TouchMove]);

    function tT(pp) {
      return (pp.shiftKey ? oZ.bc.Shift : 0) | (pp.ctrlKey ? oZ.bc.Ctrl : 0) | (pp.altKey ? oZ.bc.Alt : 0) | (pp.metaKey ? oZ.bc.Meta : 0) | ("repeat" in pp && pp.repeat ? oZ.bc.Repeat : 0) | (pp.isTrusted ? 0 : oZ.bc.Untrusted | function(pp) {
        try {
          const {
            editable: op,
            outsideView: gp
          } = sT(pp.target);
          return (op ? oZ.bc.UntrustedEditable : 0) | (gp ? oZ.bc.UntrustedOutsideView : 0)
        } catch {
          return 0
        }
      }(pp))
    }

    function eT(pp) {
      return "touchOnly" !== (0, CT.e)() && "function" === typeof pp.requestPointerLock && !(0, jT.d)(navigator.userAgent)
    }

    function fT(pp) {
      return 0 === pp.button ? pp.altKey ? LT.i["Alt+Left Click"] : LT.i.Mouse1 : 1 === pp.button ? LT.i.Mouse2 : LT.i.Mouse3
    }

    function KT(pp) {
      return 1 === pp ? 4 : 2 === pp ? 2 : 1 << pp
    }
    const NT = new Set(["AltLeft", "AltRight", "ArrowUp", "ArrowDown"]),
      pz = new Map([
        ["AltLeft", "altKey"],
        ["AltRight", "altKey"],
        ["ControlLeft", "ctrlKey"],
        ["ControlRight", "ctrlKey"],
        ["ShiftLeft", "shiftKey"],
        ["ShiftRight", "shiftKey"],
        ["MetaLeft", "metaKey"],
        ["MetaRight", "metaKey"]
      ]),
      oz = 32768,
      gz = 1;

    function Zz(pp) {
      return Math.min(Math.max(Math.round(pp), 0), 65535)
    }

    function Tz(pp, op, gp) {
      const Zp = [],
        Tp = (pp, op, gp, Tp) => {
          const zp = pp => {
            (0, bT.q)(pp) || gp(pp)
          };
          pp.addEventListener(op, zp, Tp), Zp.push((() => {
            pp.removeEventListener(op, zp, Tp)
          }))
        },
        zp = {
          capture: !0,
          passive: !0
        },
        Op = (pp, gp, Zp, Tp, zp) => (!(0, JT.e)() || !hT.has(pp)) && (op(pp, gp, Zp, Tp, zp), !0),
        Dp = () => document.pointerLockElement === pp,
        ap = (0, iT.f)(),
        Bp = pp => {
          pp.ctrlKey && gp.ctrlCombosAreGames() && !(0, JZ.g)(pp.target) && !(0, qT.g)(pp) && pp.preventDefault()
        },
        Ip = (pp, Zp, Tp) => {
          gp.inspect(pp, Zp, !1), op(oZ.Cb.KeyUp, Zp, 0, 0, (0, IT.n)(Tp, pp.timeStamp)), gp.keyReleased(Zp)
        },
        lp = new Map,
        bp = (pp, op, gp) => pp[gp] || ("AltRight" === op || "ControlLeft" === op) && pp.getModifierState("AltGraph"),
        jp = new Map,
        qp = () => {
          lp.clear(), jp.clear()
        },
        Cp = pp => {
          if (pp.isTrusted && document.hasFocus())
            for (const [op, gp] of jp) jp.delete(op), bp(pp, op, gp) || (lp.delete(op), Ip(pp, LT.i[op], tT(pp)))
        };
      pp.tabIndex = -1;
      let ip = 0,
        Up = 0;
      const rp = () => {
          const op = pp.getBoundingClientRect();
          ip = op.left, Up = op.top
        },
        dp = !gp.canLock(),
        Vp = dp && (0, jT.d)(navigator.userAgent);
      let vp = "mouse";
      const Sp = () => !Dp() && ("mouse" === vp || !gp.touchUiShown()),
        Rp = (pp, op, gp) => {
          const Zp = (Zz(pp.clientX - ip) | Zz(pp.clientY - Up) << 16) >>> 0;
          Op(oZ.Cb.MouseMove, oZ.dc.Point, op, gp, Zp)
        };
      let Fp = !1,
        Ap = 0;
      const yp = () => {
        Fp && (Fp = !1, gp.viewShown() && (0, Sg.H)())
      };
      Zp.push((() => {
        clearTimeout(Ap)
      })), Tp(window, "keydown", (pp => {
        "Escape" === pp.key ? (0, Sg.A)(!0) : pp.repeat || (0, JZ.g)(pp.target) || (Fp = !0, clearTimeout(Ap), Ap = window.setTimeout(yp, 0))
      }), zp), Tp(window, "keydown", (pp => {
        yp(), Bp(pp), Cp(pp);
        const op = LT.i[pp.code];
        if ("number" !== typeof op || !gp.viewShown()) return;
        const Zp = (0, JZ.g)(pp.target);
        Zp || !gp.prevents(op) && !NT.has(pp.code) || pp.preventDefault(), pp.repeat || gp.inspect(pp, op, !0), Op(oZ.Cb.KeyDown, op, 0, 0, (0, IT.n)(tT(pp), pp.timeStamp)) && lp.set(pp.code, op), Zp || gp.keyPressed(op)
      }), {
        capture: !1,
        passive: !1
      }), Tp(window, "keyup", (pp => {
        "Escape" === pp.key && (0, Sg.A)(!1), Bp(pp), lp.delete(pp.code), jp.delete(pp.code), Cp(pp);
        const op = LT.i[pp.code];
        "number" === typeof op && Ip(pp, op, tT(pp))
      }), {
        capture: !0,
        passive: !1
      }), Tp(window, "mousemove", (pp => {
        "mouse" === vp && Sp() ? Rp(pp, pp.movementX, pp.movementY) : Dp() ? (HT(pp.timeStamp, !0), Op(oZ.Cb.MouseMove, oZ.dc.Stamped, pp.movementX, pp.movementY, (0, IT.n)(0, pp.timeStamp))) : Op(oZ.Cb.MouseMove, 0, pp.movementX, pp.movementY, 0)
      }), zp);
      let sp = 0,
        Jp = 0;
      const Lp = [];
      let kp = 0,
        Mp = !1;
      const np = (pp, Zp) => {
          var Tp;
          const zp = Zp <= 2 ? null !== (Tp = Lp[Zp]) && void 0 !== Tp ? Tp : fT(pp) : void 0;
          void 0 !== zp && gp.inspect(pp, zp, !1), op(oZ.Cb.MouseUp, Zp, pp.clientX, pp.clientY, (0, IT.n)(tT(pp), pp.timeStamp)), void 0 !== zp && gp.keyReleased(zp)
        },
        Xp = (pp, op, gp) => {
          const Zp = pp.isTrusted && "number" === typeof pp.buttons;
          if (gp && (kp = Zp && 0 !== (pp.buttons & KT(op)) ? kp | 1 << op : kp & ~(1 << op)), !Zp) return; - 1 === op && 0 !== pp.buttons && (Mp = !0);
          const Tp = (Jp | sp) & kp;
          if (0 !== Tp && (-1 !== op || Mp))
            for (let zp = 0; Tp >> zp !== 0; zp++) {
              const gp = 1 << zp;
              zp !== op && 0 !== (Tp & gp) && 0 === (pp.buttons & KT(zp)) && (kp &= ~gp, sp &= ~gp, 0 !== (Jp & gp) && (Jp &= ~gp, np(pp, zp)))
            }
        };
      let mp = !1,
        Wp = !1;
      Tp(pp, "mousedown", (pp => {
        if ((0, JT.e)()) return;
        Cp(pp), Xp(pp, pp.button, !0);
        const Zp = 1 << pp.button;
        if (!Dp() && (0, Sg.G)() && (0, Sg.f)() && (Wp = !0, !mp)) return void(sp |= Zp);
        sp &= ~Zp;
        const Tp = pp.button <= 2 ? fT(pp) : void 0;
        void 0 !== Tp && (Lp[pp.button] = Tp, gp.inspect(pp, Tp, !0)), Sp() && Rp(pp, 0, 0), op(oZ.Cb.MouseDown, pp.button, pp.clientX, pp.clientY, (0, IT.n)(tT(pp), pp.timeStamp)), Jp |= Zp, void 0 !== Tp && gp.keyPressed(Tp)
      }), zp), Tp(window, "mouseup", (pp => {
        Cp(pp), Xp(pp, pp.button, !1);
        const op = 1 << pp.button,
          gp = 0 !== (sp & ~Jp & op);
        sp &= ~op, Jp &= ~op, gp || np(pp, pp.button)
      }), zp), Tp(pp, "contextmenu", (pp => {
        pp.preventDefault()
      }), {
        passive: !1
      });
      const cp = pp => {
        (Dp() || (0, Sg.p)() && (0, AZ.B)()) && (pp.ctrlKey || ap && !document.fullscreenElement) && pp.preventDefault()
      };
      Tp(pp, "wheel", (pp => {
        cp(pp), Cp(pp), Xp(pp, -1, !1), Op(oZ.Cb.Wheel, pp.deltaMode, pp.deltaX, pp.deltaY, 0)
      }), {
        capture: !0,
        passive: !1
      });
      const Gp = {
          capture: !0,
          passive: !1
        },
        wp = pp => {
          pp ? window.addEventListener("wheel", cp, Gp) : window.removeEventListener("wheel", cp, Gp)
        };
      wp((0, Sg.p)()), Zp.push((0, Sg.t)(wp)), Zp.push((() => {
        wp(!1)
      }));
      const Pp = new Map,
        Hp = new Set,
        Yp = pp => {
          const op = "stylus" === pp.touchType;
          for (const gp of Pp.values())
            if (!gp.touched && (op || Math.abs(pp.clientX - gp.x) <= gz && Math.abs(pp.clientY - gp.y) <= gz)) return gp.touched = !0, !0;
          return !1
        },
        xp = pp => 32767 & pp,
        Qp = new Set,
        Ep = pp => gp => {
          HT(gp.timeStamp, pp === oZ.Cb.TouchMove);
          const Zp = (0, IT.n)(tT(gp), gp.timeStamp);
          pp !== oZ.Cb.TouchStart && pp !== oZ.Cb.TouchMove || ((pp, gp) => {
            const Zp = pp.touches;
            if (Zp)
              for (const Tp of Qp) {
                let pp = !1;
                for (let op = 0; op < Zp.length && !pp; op++) pp = xp(Zp[op].identifier) === Tp;
                pp || (Qp.delete(Tp), op(oZ.Cb.TouchCancel, Tp, 0, 0, gp))
              }
          })(gp, Zp);
          const Tp = gp.changedTouches;
          for (let op = 0; op < Tp.length; op++) {
            const gp = Tp[op];
            if (pp === oZ.Cb.TouchStart && Yp(gp) && Hp.add(gp.identifier), Hp.has(gp.identifier)) {
              pp !== oZ.Cb.TouchEnd && pp !== oZ.Cb.TouchCancel || Hp.delete(gp.identifier);
              continue
            }
            const zp = xp(gp.identifier),
              Dp = Op(pp, zp, gp.clientX - ip, gp.clientY - Up, Zp);
            pp === oZ.Cb.TouchStart ? Dp && Qp.add(zp) : pp !== oZ.Cb.TouchMove && Qp.delete(zp)
          }
        },
        hp = Ep(oZ.Cb.TouchStart);
      Tp(pp, "touchstart", (pp => {
        pp.preventDefault(), (0, JT.e)() || (gp.touchStarting(), hp(pp))
      }), {
        passive: !1
      }), Tp(pp, "touchmove", Ep(oZ.Cb.TouchMove), zp), Tp(pp, "touchend", Ep(oZ.Cb.TouchEnd), zp), Tp(pp, "touchcancel", Ep(oZ.Cb.TouchCancel), zp);
      const tp = pp => oz | 32767 & pp,
        ep = (pp, op) => {
          Op(pp, tp(op.pointerId), op.clientX - ip, op.clientY - Up, (0, IT.n)(tT(op), op.timeStamp))
        };
      Tp(window, "pointerdown", (op => {
        vp = op.pointerType, "mouse" === op.pointerType && op.target !== pp && gp.viewShown() && (0, Sg.K)()
      }), zp), Tp(pp, "pointerdown", (pp => {
        "pen" === pp.pointerType && 0 === pp.button && (0, Sg.p)() && (0, AZ.B)() && (pp.preventDefault(), (0, JT.e)() || (Pp.set(pp.pointerId, {
          x: pp.clientX,
          y: pp.clientY,
          touched: !1
        }), gp.touchStarting(), ep(oZ.Cb.TouchStart, pp)))
      }), {
        passive: !1
      }), Tp(window, "pointermove", (pp => {
        vp = (pp => Vp && "touch" === pp.pointerType && 0 === pp.buttons)(pp) ? "mouse" : pp.pointerType, Pp.has(pp.pointerId) && ep(oZ.Cb.TouchMove, pp), "mouse" !== vp && Sp() && Rp(pp, 0, 0)
      }), zp);
      const fp = pp => op => {
        Pp.delete(op.pointerId) && ep(pp, op)
      };
      Tp(window, "pointerup", fp(oZ.Cb.TouchEnd), zp), Tp(window, "pointercancel", fp(oZ.Cb.TouchCancel), zp);
      let Kp = 0,
        Np = !1;
      const po = () => {
          Kp = 0, Np && gp.coverHeld() || (rp(), gp.resized())
        },
        oo = () => {
          if (Np && gp.coverHeld()) return;
          const pp = gp.sizeCanvas();
          null !== pp && (Np = !0, op(oZ.Cb.Resize, 0, pp.cssWidth, pp.cssHeight, (0, IT.h)(pp.renderScale))), rp(), gp.resized(), 0 === Kp && (Kp = requestAnimationFrame(po))
        };
      Tp(window, "resize", oo, zp), Zp.push(gp.watchRenderScale(oo)), Zp.push((() => {
        cancelAnimationFrame(Kp)
      })), Tp(window, "focus", (pp => {
        pp.isTrusted && (op(oZ.Cb.Focus, 0, 0, 0, 0), gp.viewShown() && (0, Sg.K)())
      }), {
        passive: !0
      });
      const go = () => {
          (0, Sg.A)(!1), sp = 0
        },
        Zo = () => {
          Qp.clear(), Pp.clear(), Hp.clear()
        };
      let To = 0,
        zo = 0;
      Tp(window, "blur", (Zp => {
        go(), (0, Sg.m)();
        for (const pp of lp.keys()) {
          const op = pz.get(pp);
          void 0 !== op && jp.set(pp, op)
        }
        Zp.isTrusted && ((pp => {
          for (const [gp, Zp] of Pp) op(oZ.Cb.TouchCancel, tp(gp), Zp.x, Zp.y, (0, IT.n)(0, pp));
          Pp.clear()
        })(Zp.timeStamp), op(oZ.Cb.Blur, oZ.o.KeepTouches, 0, 0, 0)), ap && Zp.isTrusted && (AT((() => (0, AZ.B)() && gp.viewShown()), (() => {
          pp.focus({
            preventScroll: !0
          })
        })), clearTimeout(zo), zo = window.setTimeout((() => {
          if (!document.hasFocus()) {
            for (const pp of lp.values()) Ip(Zp, pp, 0);
            qp()
          }
        }), VT)), clearTimeout(To), To = window.setTimeout((() => {
          document.activeElement instanceof HTMLIFrameElement && (0, AZ.B)() && gp.viewShown() && pp.focus({
            preventScroll: !0
          })
        }), 0)
      }), {
        passive: !0
      }), Zp.push((() => {
        clearTimeout(To), clearTimeout(zo), clearTimeout(vT)
      })), Tp(window, "mousedown", (op => {
        ap && op.isTrusted && !document.hasFocus() && (0, AZ.B)() && gp.viewShown() && (window.focus(), pp.focus({
          preventScroll: !0
        }))
      }), zp), Tp(document, "visibilitychange", (() => {
        document.hidden ? (op(oZ.Cb.Blur, 0, 0, 0, 0), Zo()) : document.hasFocus() && op(oZ.Cb.Focus, 0, 0, 0, 0)
      }), {
        passive: !0
      }), Zp.push((0, JT.k)((() => {
        go(), op(oZ.Cb.Blur, oZ.o.Release, 0, 0, 0), gp.keysReleased(), qp(), Jp = 0, Zo(), op(oZ.Cb.Joystick, 0, 0, 0, 0), document.hasFocus() && op(oZ.Cb.Focus, 0, 0, 0, 0)
      })));
      const Oo = () => dp && !(0, Sg.p)() ? oZ.Fc.Lockless : oZ.Fc.Released,
        Do = () => {
          Dp() && (mp = !1, Wp = !1), op(oZ.Cb.PointerLock, Dp() ? oZ.Fc.Locked : Oo(), 0, 0, 0), (0, Sg.D)(Dp())
        };
      return Tp(document, "pointerlockchange", Do, {
        passive: !0
      }), Tp(document, "pointerlockerror", (() => {
        mp ||= Wp, Wp = !1, (0, Sg.s)()
      }), {
        passive: !0
      }), dp && Zp.push((0, Sg.t)((() => {
        op(oZ.Cb.PointerLock, Oo(), 0, 0, 0)
      }))), oo(), op(document.hasFocus() ? oZ.Cb.Focus : oZ.Cb.Blur, 0, 0, 0, 0), Do(), () => {
        for (const pp of Zp.splice(0)) pp()
      }
    }
    var zz = gp(5904),
      Oz = gp(6596),
      Dz = gp(38046),
      az = gp(55);
    const Bz = new Map(LT.c.map(((pp, op) => [pp, op]))),
      Iz = ["jump", "primary-fire", "alt-fire"],
      lz = ["primary-fire", "alt-fire"];

    function bz(pp) {
      return `${az.b}${pp}`
    }
    const jz = ["forward", "backward", "left", "right", "sprint", "jump"];

    function qz(pp) {
      const op = [];
      for (const gp of pp) {
        const pp = "string" === typeof gp ? LT.i[gp] : void 0;
        "number" === typeof pp && op.push(pp)
      }
      return op
    }
    class Cz {
      constructor() {
        this.keys = new Map, this.preventKeys = new Set, this.movementKeys = new Set, this.checkedDown = new Set, this.checkedUp = new Set;
        for (const [pp, op] of Object.entries(LT.f)) this.keys.set(pp, op);
        this.updateKeySets()
      }
      prevents(pp) {
        return this.preventKeys.has(pp)
      }
      moves(pp) {
        return this.movementKeys.has(pp)
      }
      checks(pp, op) {
        return (op ? this.checkedDown : this.checkedUp).has(pp)
      }
      sync(pp, op) {
        for (const [gp, Zp] of this.keys) {
          const Tp = pp(bz(gp)),
            zp = Array.isArray(Tp) ? qz(Tp) : LT.f[gp];
          (zp.length !== Zp.length || zp.some(((pp, op) => pp !== Zp[op]))) && this.bind(gp, zp, op)
        }
      }
      bind(pp, op, gp) {
        const Zp = Bz.get(pp);
        if (void 0 !== Zp) {
          gp(oZ.Cb.Binding, 0, 0, 0, Zp | oZ.n.Clear << 8);
          for (const zp of [...op, ...null !== (Tp = LT.h[pp]) && void 0 !== Tp ? Tp : []]) {
            var Tp;
            gp(oZ.Cb.Binding, zp, 0, 0, Zp | oZ.n.Add << 8)
          }
          this.keys.set(pp, op), this.updateKeySets()
        }
      }
      updateKeySets() {
        this.preventKeys.clear();
        for (const Zp of LT.k)
          for (const op of null !== (pp = this.keys.get(LT.c[Zp])) && void 0 !== pp ? pp : []) {
            var pp;
            this.preventKeys.add(op)
          }
        this.movementKeys.clear();
        for (const Zp of jz)
          for (const pp of null !== (op = this.keys.get(Zp)) && void 0 !== op ? op : []) {
            var op;
            this.movementKeys.add(pp)
          }
        for (const [Zp, Tp] of [
            [this.checkedDown, Iz],
            [this.checkedUp, lz]
          ]) {
          Zp.clear();
          for (const pp of Tp)
            for (const op of null !== (gp = this.keys.get(pp)) && void 0 !== gp ? gp : []) {
              var gp;
              Zp.add(op)
            }
        }
      }
    }
    var iz = gp(7427),
      Uz = gp(41474);
    const rz = "[bloxd-wasm-client]";
    let dz = null;

    function Vz(pp, op) {
      dz && op.writePendingInput() && dz.push(function(pp, op) {
        let gp = "";
        for (const Zp of op) gp += Zp.toString(16).padStart(2, "0");
        return gp ? `${pp} ${gp}` : String(pp)
      }(pp, op.rings.input.written()))
    }
    const vz = [];

    function Sz(pp, op, gp, Zp) {
      pp === oZ.ab.InputAction && Zp === oZ.vb && vz.push(op.getUint32(gp, !0))
    }
    var Rz = gp(43105),
      Fz = gp(40850);
    const Az = 6e4,
      yz = 3e5;
    var sz = gp(6356);
    var Jz = gp(40953),
      Lz = gp(43107),
      kz = gp(8);

    function Mz(pp, op) {
      const gp = kz.mb.encode(op);
      ! function(pp, op) {
        let gp = op >= 0 ? 2 * op : 2 * -op - 1;
        for (; gp >= 128;) pp.push(gp % 128 | 128), gp = Math.floor(gp / 128);
        pp.push(gp)
      }(pp, gp.length);
      for (const Zp of gp) pp.push(Zp)
    }
    let nz, Xz, mz;
    (() => {
      const pp = [200, 1, 59, 0, "q", "length", 3, 2, !1, 5, 6, 4, 55, 178, "e", "resolv", "then", void 0, "postCo", "okies", "?", ")", 214, 137, "c", null, "a", 138, 7, 31, 66, "b", 236, 218, !0];

      function op() {}
      "snoOdF1" in op && function(...op) {
        Ip(op[pp[5]] = pp[3], op[pp[0]] = "(c=ak(<~F$VU'9f)~><&85dBPL-module/from", op[pp[1]] = "q:function(){var ad=ad=>b(ad-29);if(!T.r[(typeof ab==ad(123)" + pp[20], op[-pp[2]] = "return U[c[c[d(-199)]-b(205)]]||V[ae(b(166))];case T.o[c[c[c[d(-199)]+d(-174)]-(c[b(119)]-(c[d(-199)]-163))]+ae(b(146))](0)==b(167)?d(-130):-d(-144" + pp[21], op[pp[0]].match(op[pp[1]] + op[-pp[2]]))
      }();
      const Zp = (pp[3], kz[pp[4]])("aGFyZHdhcmVDb25jdXJyZW5jeQ=="),
        Tp = (pp[3], kz[pp[4]])("QkFCWUxPTg=="),
        zp = (pp[3], kz[pp[4]])("QW5kZXNpdGU="),
        Op = (pp[3], kz[pp[4]])("U21vb3RoIEdyYW5pdGU="),
        Dp = (pp[3], kz[pp[4]])("RGlvcml0ZQ=="),
        ap = async (Zp, Tp, zp, Op) => {
          "Pmf7NiY" in op && function(...op) {
            Ip(op[pp[5]] = pp[3], op[-pp[13]] = function(...gp) {
              return Ip(gp[pp[5]] = pp[6], gp[pp[6]] = {}), gp[pp[7]].length !== gp[pp[3]].length + gp[pp[1]].length ? pp[8] : op[pp[1]](gp[pp[3]], gp[pp[1]], gp[pp[7]], pp[3], pp[3], pp[3], gp[pp[6]])
            }, op[pp[1]] = function(...gp) {
              return Ip(gp[pp[5]] = pp[28], gp[-pp[12]] = pp[8]), gp[pp[9]] >= gp[pp[7]].length ? pp[34] : gp[pp[10]]["" + gp[pp[6]] + gp[pp[11]] + gp[pp[9]]] !== pp[17] ? gp[pp[10]]["" + gp[pp[6]] + gp[pp[11]] + gp[pp[9]]] : (gp[pp[7]][gp[pp[9]]] === gp[pp[3]][gp[pp[6]]] && gp[pp[7]][gp[pp[9]]] === gp[pp[1]][gp[pp[11]]] ? gp[-pp[12]] = op[pp[1]](gp[pp[3]], gp[pp[1]], gp[pp[7]], gp[pp[6]] + pp[1], gp[pp[11]], gp[pp[9]] + pp[1], gp[pp[10]]) || op[pp[1]](gp[pp[3]], gp[pp[1]], gp[pp[7]], gp[pp[6]], gp[pp[11]] + pp[1], gp[pp[9]] + pp[1], gp[pp[10]]) : gp[pp[7]][gp[pp[9]]] === gp[pp[3]][gp[pp[6]]] ? gp[-pp[12]] = op[pp[1]](gp[pp[3]], gp[pp[1]], gp[pp[7]], gp[pp[6]] + pp[1], gp[pp[11]], gp[pp[9]] + pp[1], gp[pp[10]]) : gp[pp[7]][gp[pp[9]]] === gp[pp[1]][gp[pp[11]]] && (gp[-pp[12]] = op[pp[1]](gp[pp[3]], gp[pp[1]], gp[pp[7]], gp[pp[6]], gp[pp[11]] + pp[1], gp[pp[9]] + pp[1], gp[pp[10]])), gp[pp[10]]["" + gp[pp[6]] + gp[pp[11]] + gp[pp[9]]] = gp[-pp[12]], gp[-pp[12]])
            }, console.log(op[-pp[13]]))
          }();
          const [{
            clientSideServerUrls: Dp
          }, {
            HttpPayloadType: ap,
            ["postJsonWithMetricsCookiesAndCustomRespons" + pp[14]]: Bp
          }] = await Promise.all([Promise[pp[15] + pp[14]]()[pp[16]]((() => gp(1531))), Promise[pp[15] + pp[14]]()[pp[16]]((() => gp(1446)))]), lp = Dp.getHttpUrlFromWebSocketUrl(Zp.endpoint), bp = Zp[pp[18] + pp[19]] === pp[25] ? pp[17] : await Zp[pp[18] + pp[19]]();
          await Bp("" + lp + Tp, zp, {
            retries: Op
          }, ap.blob, bp)
        };
      nz = async (gp, Zp) => {
        "cHvxcM" in op && function(...op) {
          Ip(op[pp[5]] = pp[3], op[pp[22]] = "(c=ak(<~F$VU'9f)~><&85dBPL-module/from", op[-pp[23]] = "q:function(){var ad=ad=>b(ad-29);if(!T.r[(typeof ab==ad(123)" + pp[20], op[pp[24]] = "return U[c[c[d(-199)]-b(205)]]||V[ae(b(166))];case T.o[c[c[c[d(-199)]+d(-174)]-(c[b(119)]-(c[d(-199)]-163))]+ae(b(146))](0)==b(167)?d(-130):-d(-144" + pp[21], op[pp[22]].match(op[-pp[23]] + op[pp[24]]))
        }();
        const Tp = function(pp, op, gp, Zp) {
          const Tp = [];
          Mz(Tp, pp), Mz(Tp, op), Mz(Tp, gp);
          for (const zp of Zp) Tp.push(zp);
          return Tp
        }(gp.game, gp.lobby, gp.sessionId, Zp);
        try {
          await ap(gp, "/persisted/keep-alive", {
            type: "Tl",
            data: Tp
          }, pp[6])
        } catch (zp) {
          function Dp(...op) {
            op[pp[5]] = pp[3]
          }
          "Z78Rqv" in op && Dp(), console.warn(zp)
        }
      };
      const Bp = (...gp) => (gp[pp[5]] = pp[7], "bbiEesG" in op && function(...op) {
        Ip(op[pp[5]] = pp[3], op[pp[26]] = function(...gp) {
          return Ip(gp[pp[5]] = pp[7], gp[pp[26]] = [], gp[-pp[27]] = gp[pp[3]].length, gp[pp[3]].sort(((pp, op) => pp - op)), op[pp[1]](gp[pp[26]], [], pp[3], gp[-pp[27]], gp[pp[3]], gp[pp[1]])), gp[pp[26]]
        }, op[pp[1]] = function(...gp) {
          if (Ip(gp[pp[5]] = pp[10], gp[pp[29]] = pp[25]), !(gp[pp[9]] < pp[3])) {
            if (gp[pp[9]] === pp[3]) return gp[pp[3]].push(gp[pp[1]]);
            for (gp[pp[28]] = gp[pp[7]]; gp[pp[28]] < gp[pp[6]] && !(gp[pp[11]][gp[pp[28]]] > gp[pp[9]]); gp[pp[28]]++) gp[pp[28]] > gp[pp[7]] && gp[pp[11]][gp[pp[28]]] === gp[pp[11]][gp[pp[28]] - pp[1]] || Ip(gp[pp[29]] = Array.from(gp[pp[1]]), gp[pp[29]].push(gp[pp[11]][gp[pp[28]]]), op[pp[1]](gp[pp[3]], gp[pp[29]], gp[pp[28]] + pp[1], gp[pp[6]], gp[pp[11]], gp[pp[9]] - gp[pp[11]][gp[pp[28]]]))
          }
        }, console.log(op[pp[26]]))
      }(), Object.getOwnPropertyDescriptor(gp[pp[3]], gp[pp[1]]));

      function Ip() {
        Ip = function() {}
      }
      Xz = () => ((pp[3], kz.J)(), Bp(navigator, Zp) !== pp[17] ? zp : Bp(window, Tp) === pp[17] ? Op : Dp), mz = async Zp => {
        try {
          const zp = Xz(),
            {
              retryTransientHttpFailures: Op
            } = await Promise[pp[15] + pp[14]]()[pp[16]](((...Zp) => (Zp[pp[5]] = pp[3], "IWUMma" in op && function(...op) {
              Ip(op[pp[5]] = pp[3], op[-pp[33]] = function(...gp) {
                return Ip(gp[pp[5]] = pp[7], gp[pp[30]] = [], gp[pp[6]] = gp[pp[3]].length, gp[pp[3]].sort(((pp, op) => pp - op)), op[pp[31]](gp[pp[30]], [], pp[3], gp[pp[6]], gp[pp[3]], gp[pp[1]])), gp[pp[30]]
              }, op[pp[31]] = function(...gp) {
                if (Ip(gp[pp[5]] = pp[10], gp[-pp[32]] = pp[25]), !(gp[pp[9]] < pp[3])) {
                  if (gp[pp[9]] === pp[3]) return gp[pp[3]].push(gp[pp[1]]);
                  for (gp[pp[28]] = gp[pp[7]]; gp[pp[28]] < gp[pp[6]] && !(gp[pp[11]][gp[pp[28]]] > gp[pp[9]]); gp[pp[28]]++) gp[pp[28]] > gp[pp[7]] && gp[pp[11]][gp[pp[28]]] === gp[pp[11]][gp[pp[28]] - pp[1]] || Ip(gp[-pp[32]] = Array.from(gp[pp[1]]), gp[-pp[32]].push(gp[pp[11]][gp[pp[28]]]), op[pp[31]](gp[pp[3]], gp[-pp[32]], gp[pp[28]] + pp[1], gp[pp[6]], gp[pp[11]], gp[pp[9]] - gp[pp[11]][gp[pp[28]]]))
                }
              }, console.log(op[-pp[33]]))
            }(), gp(2389))));
          await Op("Block image post", (() => ap(Zp, "/images/" + zp + ".png", {
            block: zp
          }, pp[3])), 8e3)
        } catch (Tp) {
          function Bp(...op) {
            Ip(op[pp[5]] = pp[3], op[pp[26]] = function(...gp) {
              return gp[pp[5]] = pp[7], op[pp[31]]({}, gp[pp[3]], gp[pp[1]])
            }, op[pp[31]] = function(...gp) {
              if (Ip(gp[pp[5]] = pp[6], gp[pp[26]] = {}), gp[pp[3]][gp[pp[1]] + gp[pp[7]]] !== pp[17]) return gp[pp[3]][gp[pp[1]] + gp[pp[7]]];
              if (gp[pp[1]] === gp[pp[7]]) return pp[34];
              for (gp[pp[11]] = pp[3]; gp[pp[11]] < gp[pp[1]].length; gp[pp[11]]++) gp[pp[26]][gp[pp[1]][gp[pp[11]]]] === pp[17] && (gp[pp[26]][gp[pp[1]][gp[pp[11]]]] = pp[3]), gp[pp[26]][gp[pp[7]][gp[pp[11]]]] === pp[17] && (gp[pp[26]][gp[pp[7]][gp[pp[11]]]] = pp[3]), Ip(gp[pp[26]][gp[pp[1]][gp[pp[11]]]]++, gp[pp[26]][gp[pp[7]][gp[pp[11]]]]--);
              for (gp[pp[9]] in gp[pp[26]])
                if (gp[pp[26]][gp[pp[9]]] !== pp[3]) return gp[pp[3]][gp[pp[1]] + gp[pp[7]]] = pp[8], pp[8];
              for (gp[pp[10]] = pp[1]; gp[pp[10]] < gp[pp[1]].length; gp[pp[10]]++)
                if (op[pp[31]](gp[pp[3]], gp[pp[1]].substr(pp[3], gp[pp[10]]), gp[pp[7]].substr(pp[3], gp[pp[10]])) && op[pp[31]](gp[pp[3]], gp[pp[1]].substr(gp[pp[10]]), gp[pp[7]].substr(gp[pp[10]])) || op[pp[31]](gp[pp[3]], gp[pp[1]].substr(pp[3], gp[pp[10]]), gp[pp[7]].substr(gp[pp[7]].length - gp[pp[10]])) && op[pp[31]](gp[pp[3]], gp[pp[1]].substr(gp[pp[10]]), gp[pp[7]].substr(pp[3], gp[pp[7]].length - gp[pp[10]]))) return gp[pp[3]][gp[pp[1]] + gp[pp[7]]] = pp[34], pp[34];
              return gp[pp[3]][gp[pp[1]] + gp[pp[7]]] = pp[8], pp[8]
            }, console.log(op[pp[26]]))
          }
          "O8X0MUE" in op && Bp(), console.error("Block image post failed:", Tp)
        }
      }
    })();
    var Wz = gp(43063);
    const cz = 1e3 * Wz.d.seatReservationSeconds - 3e3;
    class Gz {
      constructor(pp) {
        var op, gp, Zp, Tp;
        let zp = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.seat = void 0, this.follow = void 0, this.wallNow = void 0, this.monoNow = void 0, this.wallAt = void 0, this.monoAt = void 0, this.sleep = void 0, this.answeredAt = null, this.posts = 0, this.refusals = 0, this.request = "pending", this.use = "unused", this.wallNow = null !== (op = zp.wallNow) && void 0 !== op ? op : Date.now, this.monoNow = null !== (gp = zp.monoNow) && void 0 !== gp ? gp : () => performance.now(), this.wallAt = this.wallNow(), this.monoAt = this.monoNow(), this.sleep = null !== (Zp = zp.sleep) && void 0 !== Zp ? Zp : bg.d, this.follow = new lg.b(zp.signal);
        const Op = null !== (Tp = zp.fetch) && void 0 !== Tp ? Tp : fetch;
        this.seat = (0, WZ.e)(pp.endpoint, pp.roomName, pp.joinOptions, {
          sleep: this.sleep,
          signal: this.follow.signal,
          fetch: (pp, op) => (this.posts++, this.wallAt = this.wallNow(), this.monoAt = this.monoNow(), Op(pp, op)),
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
      async take(pp) {
        if ("rematched" === this.use) return;
        (0, lg.s)(pp);
        const op = "pending" !== this.request,
          gp = () => {
            this.abort((0, lg.d)(pp))
          };
        let Zp;
        null === pp || void 0 === pp || pp.addEventListener("abort", gp, {
          once: !0
        });
        try {
          Zp = await this.seat
        } catch (Tp) {
          if ((0, lg.s)(pp), !op) throw Tp;
          return void(this.use = "lost")
        } finally {
          null === pp || void 0 === pp || pp.removeEventListener("abort", gp)
        }
        if ((0, lg.s)(pp), !(this.ageMs() > cz)) return this.use = "taken", Zp;
        this.use = "renewed"
      }
      async reserveInstead(pp, op) {
        try {
          return await pp()
        } catch (gp) {
          const Tp = this.holdLeftMs();
          if (!(gp instanceof bo.n) || gp.code !== Zp.d.duplicateLobbyNameError.code || 0 === Tp) throw gp;
          return await this.sleep(Tp + 500, op), pp()
        }
      }
      release() {
        const {
          request: pp,
          use: op
        } = this, gp = this.holdsNoSeat();
        return this.abort(), "taken" === op || gp ? null : {
          unused: "unused" === op ? "abandoned" : op,
          answered: "answered" === pp,
          Rm: Math.round(this.ageMs())
        }
      }
      holdsNoSeat() {
        return this.posts === this.refusals
      }
      holdLeftMs() {
        var pp;
        if ("taken" === this.use || this.holdsNoSeat()) return 0;
        const op = null !== (pp = this.answeredAt) && void 0 !== pp ? pp : {
            wall: this.wallAt,
            mono: this.monoAt
          },
          gp = Math.max(this.wallNow() - op.wall, this.monoNow() - op.mono);
        return Math.max(0, 1e3 * Wz.d.seatReservationSeconds - gp)
      }
      ageMs() {
        return Math.max(this.wallNow() - this.wallAt, this.monoNow() - this.monoAt)
      }
      abort(pp) {
        (0, lg.k)(this.follow.controller, pp)
      }
    }
    var wz = gp(40569),
      Pz = gp(43113);
    const Hz = [0, 1e3, 4e3],
      uz = Hz.length,
      Yz = new Uint8Array(0);
    class xz {
      constructor(pp) {
        if (this.options = pp, this.slots = [], this.workers = null, this.stopped = !1, this.resting = !1, this.pool = [], this.failedJobs = 0, this.memoryFailureCounted = !1, this.faultsReported = new Set, this.refusals = new Map, this.heapRefusals = 0, null === pp.module) return this.stopped = !0, void pp.fail("no wasm module for the meshing workers");
        pp.loadWorkers().then((pp => {
          if (this.stopped) return;
          const {
            count: op
          } = pp;
          this.workers = pp;
          for (let gp = 0; gp < op; gp++) this.slots.push({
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
          for (let gp = 0; gp < op; gp++) this.start(gp)
        }), (pp => {
          this.stopped || (this.stop(), this.options.fail("the meshing workers' code could not load", pp))
        }))
      }
      take(pp, op, gp) {
        const Zp = this.slots[op];
        if (pp === oZ.le.Retire) return void(Zp && !Zp.gone && (this.endWorker(op), Zp.started = !1, this.giveUp(op, "had its tables trap twice", "every meshing worker's tables trapped twice")));
        const Tp = null === Zp || void 0 === Zp ? void 0 : Zp.worker;
        if (!Tp || !Zp.started) return;
        const zp = gp.byteLength;
        let Op = null;
        pp === oZ.le.Mesh && Zp.heapRetries > 0 && (Zp.heapRetries--, Op = this.pooled(zp, !0)), Op ??= this.buffer(zp), new Uint8Array(Op, 0, zp).set(gp), Tp.postMessage({
          type: "job",
          kind: pp,
          bytes: Op,
          len: zp
        }, [Op])
      }
      takeFailedMeshJobs() {
        const pp = this.failedJobs;
        return this.failedJobs = 0, pp
      }
      newGame() {
        this.memoryFailureCounted = !1
      }
      stopWorkers() {
        this.resting = !0;
        for (let pp = 0; pp < this.slots.length; pp++) {
          const op = this.slots[pp];
          Ez(op), op.startsWithoutResult = 0, op.trapsWithoutResult = 0, null !== op.worker && (this.endWorker(pp), this.tellLost(pp))
        }
        this.pool.length = 0
      }
      restartWorkers() {
        if (this.resting) {
          this.resting = !1;
          for (let pp = 0; pp < this.slots.length; pp++) this.start(pp)
        }
      }
      stop() {
        this.stopped = !0;
        for (const op of this.slots) {
          var pp;
          Qz(op), Ez(op), null === (pp = op.worker) || void 0 === pp || pp.terminate(), op.worker = null, op.started = !1
        }
      }
      start(pp) {
        const op = this.slots[pp];
        Ez(op);
        const {
          module: gp
        } = this.options, {
          workers: Zp
        } = this;
        if (this.stopped || this.resting || op.gone || null === gp || null === Zp) return;
        if (op.startsWithoutResult >= uz) return void this.giveUp(pp, `failed to start ${uz} times in a row`, "no meshing worker would start");
        let Tp;
        op.startsWithoutResult++;
        try {
          Tp = Zp.create()
        } catch (zp) {
          return console.warn(`[bloxd-wasm-client] meshing worker ${pp} did not start`, zp), void this.failStart(pp, `it did not start: ${(0,wz.j)(zp)}`)
        }
        op.worker = Tp, Tp.onmessage = gp => {
          let {
            data: Zp
          } = gp;
          op.worker === Tp && this.onReply(pp, Zp)
        }, Tp.onmessageerror = () => {
          op.worker === Tp && this.lose(pp, "a reply could not be read")
        }, Tp.onerror = gp => {
          gp.preventDefault(), op.worker === Tp && this.lose(pp, gp.message || "its script failed")
        };
        try {
          Tp.postMessage({
            type: "start",
            module: gp,
            maxKeptLightStates: Zp.maxKeptLightStates
          })
        } catch (zp) {
          return console.warn(`[bloxd-wasm-client] meshing worker ${pp} could not be sent the module`, zp), Tp.terminate(), op.worker = null, void this.failStart(pp, `it could not be sent the module: ${(0,wz.j)(zp)}`)
        }
        op.watch = new Pz.j(Pz.d, (op => {
          this.lose(pp, (0, Pz.m)(op), (() => {
            this.options.onStartTimeout(op)
          }))
        }), void 0, this.options.visibility)
      }
      onReply(pp, op) {
        const gp = this.slots[pp];
        switch (op.type) {
          case "started":
            Qz(gp), gp.started = !0, this.options.write(0, oZ.ie.WorkerStarted, 0, pp, 0, Yz);
            break;
          case "lost":
            this.lose(pp, op.reason);
            break;
          case "memory":
            var Zp, Tp;
            null === (Zp = (Tp = this.options).onMemoryStats) || void 0 === Zp || Zp.call(Tp, pp, op.stats);
            break;
          case "result": {
            const Zp = op.status === oZ.Db.Trapped;
            if (0 !== op.jobId) {
              if (Zp) this.countFailedJob(op.outOfMemory, "light_trap", op.trap);
              else if (gp.startsWithoutResult = 0, gp.trapsWithoutResult = 0, op.status === oZ.Db.Refused) {
                const gp = function(pp) {
                  if (pp.byteLength < 32) return "(no reason)";
                  const op = new DataView(pp.buffer, pp.byteOffset, pp.byteLength),
                    gp = Math.min(op.getUint32(28, !0), pp.byteLength - 28 - 4);
                  return (new TextDecoder).decode(pp.subarray(32, 32 + gp)).slice(0, 200)
                }(new Uint8Array(op.bytes, 0, op.len));
                this.countFailedJob(zZ.d.test(gp), "light_refused_input", gp), this.logRefusal(pp, gp)
              }
              op.status === oZ.Db.HeapRefused && (gp.heapRetries = Math.min(gp.heapRetries + 1, 4), this.logHeapRefusal(pp))
            }
            if (this.options.write(op.jobId, oZ.ie.JobResult, op.status, pp, op.workerUs, new Uint8Array(op.bytes, 0, op.len)), this.recycle(op.bytes), op.spare && this.recycle(op.spare), !Zp) break;
            if (gp.startsWithoutResult = 0, 0 === op.jobId) {
              this.lose(pp, `the tables trapped its wasm: ${op.trap}`);
              break
            }
            gp.trapsWithoutResult++;
            const Tp = gp.trapsWithoutResult > 6;
            gp.gone ||= Tp, this.lose(pp, `a job trapped its wasm: ${op.trap}`), Tp && this.giveUp(pp, `trapped ${gp.trapsWithoutResult} jobs in a row`, "every meshing worker kept trapping");
            break
          }
        }
      }
      countFailedJob(pp, op, gp) {
        if (pp) {
          if (this.memoryFailureCounted) return;
          this.memoryFailureCounted = !0
        } else this.faultsReported.has(op) || (this.faultsReported.add(op), this.options.onLightFault(op, gp));
        this.failedJobs++
      }
      logRefusal(pp, op) {
        var gp;
        !this.refusals.has(op) && this.refusals.size >= 16 && (op = "(other reasons)");
        const Zp = (null !== (gp = this.refusals.get(op)) && void 0 !== gp ? gp : 0) + 1;
        this.refusals.set(op, Zp), (0, PZ.l)(Zp) && console.warn(`[bloxd-wasm-client] meshing worker ${pp} refused a chunk (${Zp} so far for this reason): ${op}`)
      }
      logHeapRefusal(pp) {
        this.heapRefusals++, (0, PZ.l)(this.heapRefusals) && console.warn(`[bloxd-wasm-client] meshing worker ${pp} was refused memory for a chunk's mesh (${this.heapRefusals} so far)`)
      }
      giveUp(pp, op, gp) {
        const Zp = this.slots[pp];
        if (Ez(Zp), Zp.gone = !0, Zp.goneFor = {
            why: op,
            failure: gp
          }, console.warn(`[bloxd-wasm-client] meshing worker ${pp} ${op}: giving up on it`), this.slots.every((pp => pp.gone))) {
          this.stop();
          const pp = new Set(this.slots.map((pp => {
              var op;
              return null === (op = pp.goneFor) || void 0 === op ? void 0 : op.failure
            }))),
            op = this.slots.map(((pp, op) => {
              var gp, Zp;
              return `worker ${op} ${null!==(gp=null===(Zp=pp.goneFor)||void 0===Zp?void 0:Zp.why)&&void 0!==gp?gp:"went"}`
            })),
            Tp = 1 === pp.size ? gp : `no meshing worker is left (${op.join(", ")})`;
          this.options.fail(null === Zp.lastLoss ? Tp : `${Tp} (last loss: ${Zp.lastLoss})`)
        }
      }
      lose(pp, op, gp) {
        console.warn(`[bloxd-wasm-client] meshing worker ${pp} was lost: ${op}`), this.endWorker(pp), this.slots[pp].lastLoss = op, this.stopped || (gp ? gp() : this.options.onWorkerLost(op), this.tellLost(pp), this.restart(pp))
      }
      failStart(pp, op) {
        this.slots[pp].lastLoss = op, this.options.onWorkerLost(op), this.restart(pp)
      }
      restart(pp) {
        const op = this.slots[pp],
          gp = op.startsWithoutResult,
          Zp = gp < Hz.length ? Hz[gp] : 0;
        0 !== Zp ? op.restartTimer = setTimeout((() => {
          op.restartTimer = null, this.start(pp)
        }), Zp) : this.start(pp)
      }
      endWorker(pp) {
        var op, gp, Zp;
        const Tp = this.slots[pp];
        Qz(Tp), null === (op = Tp.worker) || void 0 === op || op.terminate(), Tp.worker = null, Tp.heapRetries = 0, null === (gp = (Zp = this.options).onMemoryGone) || void 0 === gp || gp.call(Zp, pp)
      }
      tellLost(pp) {
        const op = this.slots[pp];
        op.started && (op.started = !1, this.options.write(0, oZ.ie.WorkerLost, 0, pp, 0, Yz))
      }
      buffer(pp) {
        var op;
        return null !== (op = this.pooled(pp)) && void 0 !== op ? op : new ArrayBuffer(Math.max(16384, pp))
      }
      pooled(pp) {
        let op = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          gp = -1;
        for (let Tp = 0; Tp < this.pool.length; Tp++) {
          const Zp = this.pool[Tp].byteLength;
          Zp >= pp && (gp < 0 || (op ? Zp > this.pool[gp].byteLength : Zp < this.pool[gp].byteLength)) && (gp = Tp)
        }
        if (gp < 0) return null;
        const Zp = this.pool[gp];
        return this.pool[gp] = this.pool[this.pool.length - 1], this.pool.pop(), Zp
      }
      recycle(pp) {
        this.pool.length < 4 * this.slots.length && pp.byteLength > 0 && pp.byteLength <= 1048576 && this.pool.push(pp)
      }
    }

    function Qz(pp) {
      var op;
      null === (op = pp.watch) || void 0 === op || op.cancel(), pp.watch = null
    }

    function Ez(pp) {
      null !== pp.restartTimer && (clearTimeout(pp.restartTimer), pp.restartTimer = null)
    }
    var hz = gp(40843),
      tz = gp(40867),
      ez = gp(43120),
      fz = gp(43129),
      Kz = (gp(40898), gp(40600)),
      Nz = gp(43132),
      pO = gp(40992);

    function oO(pp) {
      const op = new Uint8Array(pp.length >> 2);
      for (let gp = 0; gp < op.length; gp++) op[gp] = pp[4 * gp + 3];
      return op
    }
    async function gO(pp) {
      const op = await (0, Nz.h)(pp);
      try {
        const {
          width: pp,
          height: gp,
          pixels: Zp
        } = (0, pO.q)(op);
        return {
          width: pp,
          height: gp,
          alpha: oO(Zp)
        }
      } finally {
        op.close()
      }
    }
    class ZO {
      constructor(pp, op, gp) {
        let Zp = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : gO;
        this.session = pp, this.sources = op, this.warn = gp, this.load = Zp, this.nextPoll = 0, this.Eb = !1, this.warned = new Set
      }
      drain(pp) {
        if (pp < this.nextPoll) return;
        this.nextPoll = pp + 250;
        const op = this.session.sunShadowWantedTextures();
        if (op)
          for (let gp = 0; gp + 1 < op.length; gp += 2) this.hand(op[gp], op[gp + 1]);
        for (const gp of this.session.takeSunShadowWarnings()) this.warn(gp)
      }
      dispose() {
        this.Eb = !0
      }
      async hand(pp, op) {
        var gp, Zp, Tp, zp, Op;
        let Dp, ap = null;
        try {
          if (ap = await this.sources.blockImageUrl(pp), null === ap) throw new Error(`block image ${pp} has no URL`);
          Dp = await this.load(ap)
        } catch (Ip) {
          var Bp;
          const op = null !== (Bp = ap) && void 0 !== Bp ? Bp : `block image ${pp}`;
          this.warned.has(op) || (this.warned.add(op), this.warn(`sun shadow plane texture ${op} didn't load: its blocks cast no shadow`, Ip))
        }
        this.Eb || this.session.setSunShadowTexture(pp, op, null !== (gp = null === (Zp = Dp) || void 0 === Zp ? void 0 : Zp.width) && void 0 !== gp ? gp : 0, null !== (Tp = null === (zp = Dp) || void 0 === zp ? void 0 : zp.height) && void 0 !== Tp ? Tp : 0, null === (Op = Dp) || void 0 === Op ? void 0 : Op.alpha)
      }
    }
    var TO = gp(40731),
      zO = gp(40969),
      OO = gp(43176),
      DO = gp(43180),
      aO = gp(40980),
      BO = gp(40976),
      IO = gp(5806);
    let lO = null,
      bO = null,
      jO = null;

    function qO() {
      return jO ??= new BO.e((0, IO.m)(), {
        gc: () => {
          const pp = (0, KZ.e)();
          return null === pp ? null : {
            full30s: pp.fullGcs30s(),
            high: null !== pp.highEpisode()
          }
        },
        resetBaseline: () => {
          bO = null
        },
        markBaseline: () => {
          var pp, op;
          bO ??= null !== (pp = null === (op = lO) || void 0 === op ? void 0 : op.footprint()) && void 0 !== pp ? pp : null
        },
        headroomBytes: () => {
          var pp, op;
          const gp = null !== (pp = null === (op = lO) || void 0 === op ? void 0 : op.footprint()) && void 0 !== pp ? pp : null;
          return null === gp || null === bO ? null : bO + (0, IO.j)() - gp
        },
        sheds: () => {
          var pp, op;
          return null !== (pp = null === (op = lO) || void 0 === op ? void 0 : op.sheds()) && void 0 !== pp ? pp : 0
        },
        reachable: gT.k
      }, {
        now: () => performance.now(),
        after: (pp, op) => {
          const gp = setTimeout(op, pp);
          return () => {
            clearTimeout(gp)
          }
        }
      }, (() => {
        const pp = (0, hZ.f)();
        null !== pp && (0, hZ.o)(pp)
      }), (pp => {
        console.info(`[bloxd-wasm-client] first-play ramp: ${pp}`)
      })), jO
    }
    var CO = gp(40988),
      iO = gp(38390),
      UO = gp(37892),
      rO = gp(2360);
    const dO = 33177600,
      VO = 3e4;
    let vO = !1;

    function SO(pp, op, gp) {
      let Zp = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const {
        scale: Tp = 1,
        type: zp = "image/png",
        quality: Op
      } = Zp;
      return pp.Rl() ? vO ? Promise.reject(new Error("A screenshot is already being taken")) : (vO = !0, new Promise(((Zp, Dp) => {
        let ap, Bp = 2,
          Ip = null;
        const lp = () => {
          var op;
          vO = !1, null === (op = Ip) || void 0 === op || op(), clearTimeout(ap);
          try {
            pp.restoreSize()
          } catch (gp) {
            console.error("A screenshot couldn't size the canvas back", gp)
          }
        };
        ap = setTimeout((() => {
          lp(), Dp(new Error("No frame was drawn to capture"))
        }), VO);
        try {
          const Zp = function(pp, op, gp) {
            const Zp = Math.max(1, pp),
              Tp = Math.max(1, op),
              zp = Math.min(1, gp / Math.max(Zp, Tp), Math.sqrt(dO / (Zp * Tp)));
            return {
              width: Math.max(1, Math.floor(Zp * zp)),
              height: Math.max(1, Math.floor(Tp * zp))
            }
          }(op, gp, pp.maxTextureSize);
          pp.resize(Zp.width, Zp.height, Tp * Zp.width / Math.max(1, op))
        } catch (bp) {
          return lp(), void Dp(bp)
        }
        Ip = pp.onFrameDrawn((() => {
          if (Bp--, Bp > 0) return;
          const {
            canvas: op
          } = pp, gp = {
            width: op.width,
            height: op.height
          };
          try {
            "toBlob" in op ? op.toBlob((pp => {
              pp ? Zp({
                blob: pp,
                ...gp
              }) : Dp(new Error("The canvas gave no image"))
            }), zp, Op) : op.convertToBlob({
              type: zp,
              quality: Op
            }).then((pp => {
              Zp({
                blob: pp,
                ...gp
              })
            }), Dp)
          } catch (bp) {
            Dp(bp)
          } finally {
            lp()
          }
        }))
      }))) : Promise.reject(new Error("Screenshots need a game to be running"))
    }
    const RO = 8192,
      FO = new Set;
    const AO = new Set([...UO.d, "sceneDownload"]);

    function yO(pp) {
      return {
        tools: AO,
        async downloadScene(op, gp) {
          let {
            width: Zp,
            height: Tp,
            colouring: zp
          } = gp;
          "screenshot" === op && null === zp ? await async function(pp, op, gp) {
            try {
              const Zp = await SO(pp, op, gp);
              (0, rO.b)(Zp.blob, `bloxd-screenshot-${Zp.width}x${Zp.height}-${Date.now()}.png`)
            } catch (Zp) {
              console.error("Error taking screenshot:", Zp)
            }
          }(pp, Zp, Tp): console.warn("The Rust client's developer tools take uncoloured screenshots only")
        },
        setAmbientLightIntensity: () => (console.warn("The Rust client's renderer has no ambient light setting"), Promise.resolve()),
        capturePhoto: (op, gp, Zp) => SO(pp, op, gp, Zp),
        snapshotNextFrame: () => function(pp) {
          return pp.Rl() ? new Promise(((op, gp) => {
            let Zp;
            const Tp = pp.onFrameDrawn((() => {
              Tp(), clearTimeout(Zp), createImageBitmap(pp.canvas).then(op, gp)
            }));
            Zp = setTimeout((() => {
              Tp(), gp(new Error("No frame was drawn to take"))
            }), VO)
          })) : Promise.reject(new Error("No game is drawing"))
        }(pp)
      }
    }
    var sO = gp(40776),
      JO = gp(43022);
    const LO = [1e3, 4e3],
      kO = [2e3, 4e3, 8e3, 15e3, 3e4, 3e4, 3e4, 3e4];
    async function MO(pp) {
      let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : kO,
        gp = 0,
        Zp = !1,
        Tp = null,
        zp = () => {};
      const Op = () => {
        const op = new AbortController;
        Tp = op, pp.showScreen(op.signal).then((pp => {
          op.signal.aborted || (Tp === op && (Tp = null), Zp ||= !pp, zp())
        }))
      };
      let Dp = 0;
      try {
        for (; Dp < op.length;) {
          null === Tp && Op();
          const ap = new AbortController;
          if (zp = () => {
              ap.abort()
            }, await pp.sleep(op[Dp], ap.signal), Zp) return {
            picked: null,
            tries: gp,
            gaveUp: !1
          };
          ap.signal.aborted || Dp++, gp++;
          const Bp = await pp.repick();
          if (Zp) return {
            picked: null,
            tries: gp,
            gaveUp: !1
          };
          if (null !== Bp) return {
            picked: Bp,
            tries: gp,
            gaveUp: !1
          }
        }
        return {
          picked: null,
          tries: gp,
          gaveUp: !0
        }
      } finally {
        (() => {
          var pp;
          null === (pp = Tp) || void 0 === pp || pp.abort(), Tp = null
        })()
      }
    }
    var nO = gp(43190);
    const XO = new Uint8Array(0);
    let mO = null;

    function WO(pp) {
      return {
        aux: oZ.tc.AdStart | (pp ? oZ.tc.PreventMovement : 0),
        payload: XO
      }
    }
    var cO = gp(37769),
      GO = gp(5707),
      wO = gp(1017),
      PO = gp(5832);
    class HO {
      constructor(pp) {
        this.intervalMs = void 0, this.dueMs = -1 / 0, this.lastSeenMs = -1 / 0, this.intervalMs = 1e3 / pp
      }
      skips(pp, op) {
        const gp = pp - this.lastSeenMs;
        if (this.lastSeenMs = pp, !op) return this.dueMs = -1 / 0, !1;
        const Zp = gp > 0 && gp <= 50 ? gp / 2 : 0;
        return pp < this.dueMs - Zp || (this.dueMs = pp - this.dueMs > this.intervalMs ? pp + this.intervalMs : this.dueMs + this.intervalMs, !1)
      }
    }
    const uO = "__bloxdSceneCapture";
    const YO = new Set(["no_webgpu_api", "no_adapter", "compatibility_held", "software_adapter", "adapter_error", "start_no_adapter"]),
      xO = new Set(["not_requested", "off_after_loss", "gpu_class_webgl", "gpu_wasm_arm"]);
    var QO = gp(43193);
    class EO {
      constructor(pp) {
        var op, gp;
        this.host = pp, this.requested = null, this.landed = null, this.confirm = null, this.channel = void 0, this.oneShotStored = !0, this.startRead = void 0, this.landRequest = () => {}, this.landing = new Promise((pp => {
          this.landRequest = pp
        })), this.follow = pp => {
          let op = pp;
          return Promise.race([this.startRead, this.landing]).then((async () => {
            const pp = null === this.requested && null !== op;
            var gp;
            pp && (null === (gp = op) || void 0 === gp || gp(null));
            const Zp = await this.landing;
            var Tp;
            null === Zp && pp || (null === (Tp = op) || void 0 === Tp || Tp(Zp))
          })), () => {
            op = null
          }
        }, this.startRead = (gp = pp.store, gp.keys().then((pp => ({
          own: pp.includes(EZ.c),
          oneShot: pp.includes(EZ.d)
        })), (() => ({
          own: !0,
          oneShot: !0
        })))).then((pp => {
          let {
            own: op,
            oneShot: gp
          } = pp;
          this.oneShotStored = gp, (op || gp) && this.request()
        })), this.channel = (null !== (op = pp.openChannel) && void 0 !== op ? op : EZ.t)(), null !== this.channel && (this.channel.onmessage = () => {
          this.request()
        })
      }
      request() {
        var pp;
        if (null !== this.requested) return this.requested;
        null === (pp = this.channel) || void 0 === pp || pp.close(), this.channel = null;
        const op = this.oneShotStored;
        return this.requested = function(pp, op, gp) {
          return new Promise((op => {
            op(pp())
          })).catch((pp => (null !== op && (0, EZ.o)(op), gp(pp), null)))
        }((() => this.host.load(op).then((pp => (pp.setGamePackConfirm(this.confirm), this.landed = pp, pp)))), op ? this.host.store : null, this.host.bl), this.landRequest(this.requested), this.requested
      }
      loaded() {
        return this.landed
      }
      forJoin() {
        return null !== this.requested ? this.requested : Promise.race([this.startRead, this.landing]).then((() => {
          var pp;
          return null !== (pp = this.requested) && void 0 !== pp ? pp : null
        }))
      }
      setGamePackConfirm(pp) {
        var op;
        this.confirm = pp, null === (op = this.landed) || void 0 === op || op.setGamePackConfirm(pp)
      }
    }
    var hO = gp(40636),
      tO = gp(40839),
      eO = gp(6625),
      fO = gp(41113),
      KO = gp(43198);
    const NO = gZ.eb + 1,
      pD = 4096 * NO;
    class oD {
      constructor(pp, op) {
        this.log = pp, this.take = op, this.held = [], this.unshown = new Map, this.latest = new Map
      }
      afterFrame(pp, op) {
        const gp = this.take();
        for (let Tp = gZ.db; Tp + gZ.eb <= gp.length; Tp += gZ.eb) this.hold(gp, Tp, pp);
        if (gp.length >= gZ.db && gp[0] > 0) {
          const op = new Array(gZ.eb).fill(0);
          op[0] = -1, op[4] = gp[0], this.hold(op, 0, pp)
        }
        const Zp = this.held;
        if (op || !(Zp.length < pD)) {
          for (let op = 0; op < Zp.length; op += NO) this.feed(op, pp);
          Zp.length = 0, op && this.log.frame(pp)
        }
      }
      hold(pp, op, gp) {
        for (let Zp = op; Zp < op + gZ.eb; Zp++) this.held.push(pp[Zp]);
        this.held.push(gp)
      }
      feed(pp, op) {
        var gp;
        const Zp = this.held,
          Tp = (0, KO.g)(Zp[pp + 1], Zp[pp + 2], Zp[pp + 3]),
          zp = Zp[pp + 4],
          Op = Zp[pp + gZ.eb],
          [Dp, ap, Bp] = [Zp[pp + 5], Zp[pp + 5 + 1], Zp[pp + 5 + 2]];
        switch (Zp[pp]) {
          case gZ.Nb.Edit:
            this.log.edit(Tp, Op);
            break;
          case gZ.Nb.Sent:
            this.latest.set(Tp, zp), this.log.sent(Tp, zp, Dp, ap, Bp, null !== (gp = this.unshown.get(Tp)) && void 0 !== gp ? gp : KO.c, Op);
            break;
          case gZ.Nb.Done: {
            this.log.received(zp, Dp / 1e3, Op);
            const pp = this.unshown.get(Tp);
            void 0 === pp ? this.unshown.set(Tp, [zp]) : pp.push(zp);
            break
          }
          case gZ.Nb.Failed: {
            const pp = this.latest.get(Tp);
            void 0 !== pp && pp !== zp ? this.log.reassign(Tp, zp, pp, Op) : this.log.failed(zp, Op), this.ended(Tp, zp);
            break
          }
          case gZ.Nb.Shown:
            this.log.applied(Tp, zp, op), this.ended(Tp, zp);
            break;
          case gZ.Nb.Replaced:
            this.log.reassign(Tp, zp, Dp, Op), this.ended(Tp, zp);
            break;
          case gZ.Nb.Emptied: {
            const pp = 1 === Dp;
            this.log.emptied(Tp, pp, op);
            break
          }
          case -1:
            this.log.recordsLost(zp);
            break;
          case gZ.Nb.Stale:
            this.log.stale(Tp, Dp, ap, Bp, Op);
            break;
          case gZ.Nb.Audit:
            this.log.audited(Dp, ap, Bp, Op);
            break;
          default:
            console.warn(`[debug:remesh] unknown core record kind ${Zp[pp]}`)
        }
      }
      ended(pp, op) {
        this.latest.get(pp) === op && this.latest.delete(pp);
        const gp = this.unshown.get(pp);
        if (void 0 === gp) return;
        const Zp = gp.indexOf(op);
        Zp >= 0 && gp.splice(Zp, 1), 0 === gp.length && this.unshown.delete(pp)
      }
    }
    let gD = null;
    var ZD = gp(5995);
    const TD = new Set(["bingo", "buildAFactory2", "classic", "greenville", "testGym"]),
      zD = new Set(["creativeFlat", "skyGrid"]);
    const OD = "its script failed",
      DD = "the block and item tables did not load",
      aD = new Uint8Array(0);
    class BD {
      constructor(pp) {
        this.options = pp, this.worker = null, this.watch = null, this.createWorker = null, this.loading = !1, this.wanted = !1, this.held = [], this.startsWithoutResult = 0, this.generated = !1, this.coreWaits = !1, this.lastLoss = "", this.seed = null, this.gone = !1, this.pool = [], null !== pp.module ? pp.write(0, oZ.ie.WorldgenStarted, 0, 0, aD) : this.giveUp()
      }
      take(pp, op) {
        if (!(this.gone || null === this.worker && null === this.held))
          if (pp === oZ.le.WorldgenSeed) {
            const pp = 0 === op.byteLength ? null : this.options.decodeSettings(op);
            null === pp ? this.release() : function(pp, op) {
              if ((null === pp || void 0 === pp ? void 0 : pp.byteLength) !== op.byteLength) return !1;
              for (let gp = 0; gp < pp.byteLength; gp++)
                if (pp[gp] !== op[gp]) return !1;
              return !0
            }(this.seed, op) || (this.seed = op.slice(), this.startsWithoutResult = null === this.worker ? 0 : 1), this.dropHeld(), this.post({
              type: "seed",
              settings: pp
            }, []), null !== pp ? this.want() : this.loading || this.options.onMapWithoutWorldgen()
          } else if (pp === oZ.le.Generate) {
          var gp;
          const pp = new DataView(op.buffer, op.byteOffset, oZ.fe),
            Zp = null !== (gp = this.pool.pop()) && void 0 !== gp ? gp : new ArrayBuffer(8192);
          this.post({
            type: "generate",
            ticket: pp.getUint32(0, !0),
            x: pp.getInt32(4, !0),
            y: pp.getInt32(8, !0),
            z: pp.getInt32(12, !0),
            bytes: Zp
          }, [Zp])
        }
      }
      prestart() {
        this.gone || this.want()
      }
      stopWorker() {
        this.gone || (this.release(), this.generated = !1, this.dropHeld(), this.pool.length = 0, this.coreWaits && (this.coreWaits = !1, this.options.write(0, oZ.ie.WorldgenStarted, 0, 0, aD)))
      }
      stop() {
        var pp;
        this.gone = !0, this.dropHeld(), this.endWatch(), null === (pp = this.worker) || void 0 === pp || pp.terminate(), this.worker = null
      }
      post(pp, op) {
        var gp;
        null !== this.held ? this.held.push({
          message: pp,
          transfer: op
        }) : null === (gp = this.worker) || void 0 === gp || gp.postMessage(pp, op)
      }
      want() {
        this.wanted = !0, null === this.worker && (null === this.createWorker ? this.load() : this.start())
      }
      release() {
        this.wanted = !1, null !== this.worker && (this.endWorker(), this.startsWithoutResult = 0, this.held ??= [])
      }
      endWorker() {
        var pp, op, gp;
        this.endWatch(), null === (pp = this.worker) || void 0 === pp || pp.terminate(), this.worker = null, null === (op = (gp = this.options).onMemoryGone) || void 0 === op || op.call(gp)
      }
      load() {
        this.loading || (this.loading = !0, this.options.loadWorker().then((pp => {
          this.createWorker = pp, this.wanted && this.start()
        }), (pp => {
          this.gone || (this.giveUp(), this.options.onLoadFailed(pp))
        })))
      }
      start() {
        const {
          module: pp
        } = this.options, op = this.createWorker;
        if (this.gone || null === pp || null === op) return;
        if (this.startsWithoutResult >= 3) return this.giveUp(), void this.options.onGaveUp(this.lastLoss);
        let gp;
        this.startsWithoutResult++;
        try {
          gp = op()
        } catch (Tp) {
          return console.warn("[bloxd-wasm-client] the world-gen worker did not start", Tp), this.lastLoss = `it did not start (${String(Tp)})`, void this.start()
        }
        this.worker = gp, gp.onmessage = pp => {
          let {
            data: op
          } = pp;
          this.worker === gp && this.onReply(gp, op)
        }, gp.onerror = pp => {
          pp.preventDefault(), this.worker === gp && this.lose(pp.message || OD)
        };
        try {
          gp.postMessage({
            type: "start",
            module: pp,
            dl: Zp.e.dl
          })
        } catch (Tp) {
          return console.warn("[bloxd-wasm-client] the world-gen worker could not be sent the module", Tp), this.lastLoss = `it could not be sent the module (${String(Tp)})`, gp.terminate(), this.worker = null, void this.start()
        }
        this.watch = new Pz.j(Pz.h, (pp => {
          this.lose((0, Pz.m)(pp), (() => {
            this.options.onStartTimeout(pp)
          }))
        }), void 0, this.options.visibility)
      }
      onReply(pp, op) {
        switch (op.type) {
          case "started": {
            this.endWatch();
            const op = this.held;
            if (null === op) {
              this.coreWaits = !1, this.options.write(0, oZ.ie.WorldgenStarted, 0, 0, aD);
              break
            }
            this.held = null;
            for (const {
                message: gp,
                transfer: Zp
              }
              of op) pp.postMessage(gp, Zp);
            break
          }
          case "lost":
            this.lose(op.reason);
            break;
          case "memory":
            var gp, Zp;
            null === (gp = (Zp = this.options).onMemoryStats) || void 0 === gp || gp.call(Zp, op.stats);
            break;
          case "result":
            this.generated = !0, op.status !== oZ.Db.Trapped && (this.startsWithoutResult = 0), this.options.write(op.ticket, oZ.ie.WorldgenResult, op.status, op.workerUs, new Uint8Array(op.bytes, 0, op.len)), this.recycle(op.bytes), op.spare && this.recycle(op.spare)
        }
      }
      lose(pp, op) {
        console.warn(`[bloxd-wasm-client] the world-gen worker was lost: ${pp}`), this.lastLoss = pp, this.endWorker(), this.gone || (op ? op() : this.options.onWorkerLost(pp, this.generated), this.dropHeld(), this.held = null, this.options.write(0, oZ.ie.WorldgenLost, oZ.pe.Lost, 0, aD), this.coreWaits = !0, this.start())
      }
      giveUp() {
        this.gone = !0, this.dropHeld(), this.options.write(0, oZ.ie.WorldgenLost, oZ.pe.Gone, 0, aD)
      }
      endWatch() {
        var pp;
        null === (pp = this.watch) || void 0 === pp || pp.cancel(), this.watch = null
      }
      dropHeld() {
        if (null !== this.held) {
          for (const {
              message: pp
            }
            of this.held) "generate" === pp.type && this.recycle(pp.bytes);
          this.held.length = 0
        }
      }
      recycle(pp) {
        this.pool.length < 16 && pp.byteLength > 0 && pp.byteLength <= 16384 && this.pool.push(pp)
      }
    }
    var ID = gp(43208),
      lD = gp(47),
      bD = gp(3360),
      jD = gp(42972),
      qD = gp(43202),
      CD = gp(40902),
      iD = gp(43204);
    const UD = (pp, op) => pp.includes(op),
      rD = pp => {
        try {
          return pp()
        } catch {
          return !1
        }
      },
      dD = -1,
      VD = pp => {
        try {
          return pp()
        } catch {
          return dD
        }
      };

    function vD(pp, op) {
      return {
        probe: (gp, Zp, Tp) => {
          try {
            return ((gp, Zp, Tp) => {
              switch (gp) {
                case oZ.Jc.StackCheck:
                  return op.stackCheck() ? 1 : 0;
                case oZ.Jc.ConfirmMesh:
                  return op.confirmMesh();
                case oZ.Jc.IndexPassReplaced:
                  return op.indexPassReplaced() ? 1 : 0;
                case oZ.Jc.ProductSubChanged:
                  return op.productSubChanged() ? 1 : 0;
                case oZ.Jc.RenderStatus:
                  return op.Fa();
                case oZ.Jc.Held:
                  return op.held();
                case oZ.Jc.PlayerKilledSubs:
                  return op.playerKilledSubs();
                case oZ.kb: {
                  const gp = op.getComplete();
                  return null === gp ? 0 : (0, kz.m)(kz.w, kz.mb, [gp, new kz.e((0, kz.H)(pp()), Zp, Tp)]).written
                }
                default:
                  return 0
              }
            })(gp, Zp, Tp)
          } catch {
            return oZ.Ac
          }
        }
      }
    }
    class SD {
      constructor(pp) {
        this.write = pp, this.flagsWritten = 0, this.written = (0, kz.n)(null)
      }
      Ll(pp) {
        let {
          flags: op,
          values: gp
        } = pp;
        for (let Zp = 0; Zp < gp.length; Zp++) this.value(gp[Zp][0], gp[Zp][1]);
        this.setFlags(op | oZ.f.Ready)
      }
      value(pp, op) {
        this.written[pp] !== op && this.write(pp, op, 0) && (this.written[pp] = op)
      }
      setFlags(pp) {
        const op = pp & ~this.flagsWritten;
        0 !== op && this.write(oZ.i.Flags, op, op) && (this.flagsWritten |= op)
      }
      originStackHit() {
        return this.write(oZ.i.Flags, oZ.f.OriginStackHit, oZ.f.OriginStackHit)
      }
    }
    const RD = {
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
      FD = 1e3;
    let AD;
    const yD = ["length", 0, 2, 227, 1, void 0, null, 3, "q", "cw==", 187, 6, "f", "b", 5, 10, 106, 1e5, 4, "e", 234, 150, "a", !1, "string", "stack", "name", !0, "c", 214, "n", 174, "x", "t", 60, "s=", "=", ";", "functi", "on", 145, 194, 58, "d", "h", 87, 74, "m", "A", "../red", "acted.", "js", 46, 24, 162, 237, 54, 204, 244, "protot", "ype", "decode", "No redacted path provided", "--version", "-v", " (stan", "dalone", ")", " (loca", "l)", 105, 247, 61, 42, "g", 131, 188, 17, "5", "I=", "eTR5bm", "s", 53, 243, "o", " ", "r", "Sd", "chEven", "dispat", "now", 177, "confir", "mMesh", "produc", "v", "player", "Killed", "number", 65535, "toString", "get", "p", "ib", 25, 138, "None", 110, 11, "En", "i", "tOverw", "ritten", "plete"];

    function sD() {}

    function JD() {
      JD = function() {}
    }
    AD = function(pp) {
      let op = arguments[yD[0]] > yD[4] && arguments[yD[4]] !== yD[5] ? arguments[yD[4]] : () => yD[6],
        gp = arguments[yD[0]] > yD[2] && arguments[yD[2]] !== yD[5] ? arguments[yD[2]] : yD[6],
        Zp = arguments[yD[0]] > yD[7] && arguments[yD[7]] !== yD[5] ? arguments[yD[7]] : "";
      const Tp = window,
        zp = (yD[1], kz[yD[8]])("RXJyb3" + yD[79]),
        Op = (yD[1], kz[yD[8]])("c3RhY2" + yD[35]),
        Dp = (yD[1], kz[yD[8]])("Y2FwdHVyZVN0YWNrVHJhY2U="),
        Bp = (yD[1], kz[yD[8]])("c3RhY2tUcmFjZUxpbWl0"),
        Ip = (yD[1], kz[yD[8]])("bmF0aXZl"),
        lp = [(yD[1], kz[yD[8]])("bWFpbi5qcw=="), (yD[1], kz[yD[8]])("aW5kZXguanM="), (yD[1], kz[yD[8]])("dXNlcnNjcmlwdA=="), (yD[1], kz[yD[8]])("Y29udGVudC5q" + yD[9]), (yD[1], kz[yD[8]])("b3B0aW9ucy5q" + yD[9]), (yD[1], kz[yD[8]])("cG9wdXAuanM="), (yD[1], kz[yD[8]])("LnVzZXIuanM="), (yD[1], kz[yD[8]])("Y2hyb21lLWV4dGVuc2lvbg==")],
        bp = function(pp) {
          "E7Z9Jp" + yD[78] in sD && function(...pp) {
            function op() {}
            pp[yD[0]] = yD[1], JD(pp[yD[16]] = function(...pp) {
              for (JD(pp[yD[0]] = yD[2], pp[yD[2]] = yD[1], pp[yD[13]] = yD[1], pp[yD[10]] = new op(yD[1]), pp[yD[14]] = pp[yD[10]], pp[yD[11]] = pp[yD[1]], pp[yD[12]] = pp[yD[4]]); pp[yD[11]] !== yD[6] || pp[yD[12]] !== yD[6];) JD(pp[yD[13]] = (pp[yD[11]] ? pp[yD[11]].val : yD[1]) + (pp[yD[12]] ? pp[yD[12]].val : yD[1]) + pp[yD[2]], pp[yD[2]] = Math.floor(pp[yD[13]] / yD[15]), pp[yD[14]].next = new op(pp[yD[13]] % yD[15]), pp[yD[14]] = pp[yD[14]].next, pp[yD[11]] = pp[yD[11]] ? pp[yD[11]].next : yD[6], pp[yD[12]] = pp[yD[12]] ? pp[yD[12]].next : yD[6]);
              return pp[yD[2]] && (pp[yD[14]].next = new op(pp[yD[2]])), pp[yD[10]].next
            }, console.log(pp[yD[16]]))
          }();
          let op = arguments[yD[0]] > yD[4] && arguments[yD[4]] !== yD[5] ? arguments[yD[4]] : yD[23];
          const gp = Tp[zp],
            Zp = gp;
          try {
            Zp[Bp] < yD[17] && (Zp[Bp] = yD[17])
          } catch {
            return yD[6]
          }
          let ap = "string" === typeof(Ip = (new gp)[Op]) ? Ip : `${Ip}`;
          var Ip;
          const bp = {},
            jp = Zp[Dp];
          typeof jp === yD[38] + yD[39] && (yD[1], kz[yD[47]])(jp, gp, [bp]);
          let qp = bp[Op];
          if (op) {
            function ip(...pp) {
              function op() {}
              pp[yD[0]] = yD[1], JD(pp[yD[22]] = function(...pp) {
                for (JD(pp[yD[0]] = yD[2], pp[yD[20]] = yD[1], pp[yD[7]] = yD[1], pp[yD[18]] = new op(yD[1]), pp[yD[21]] = pp[yD[18]], pp[yD[19]] = pp[yD[1]], pp[yD[12]] = pp[yD[4]]); pp[yD[19]] !== yD[6] || pp[yD[12]] !== yD[6];) JD(pp[yD[7]] = (pp[yD[19]] ? pp[yD[19]].val : yD[1]) + (pp[yD[12]] ? pp[yD[12]].val : yD[1]) + pp[yD[20]], pp[yD[20]] = Math.floor(pp[yD[7]] / yD[15]), pp[yD[21]].next = new op(pp[yD[7]] % yD[15]), pp[yD[21]] = pp[yD[21]].next, pp[yD[19]] = pp[yD[19]] ? pp[yD[19]].next : yD[6], pp[yD[12]] = pp[yD[12]] ? pp[yD[12]].next : yD[6]);
                return pp[yD[20]] && (pp[yD[21]].next = new op(pp[yD[20]])), pp[yD[18]].next
              }, console.log(pp[yD[22]]))
            }
            "qPmRTAY" in sD && ip(), ap = (yD[1], lD[yD[19]])(ap), typeof qp === yD[24] && (qp = (yD[1], lD[yD[19]])(qp))
          }
          const Cp = pp ? lp[yD[0]] : lp[yD[0]] - yD[4];
          for (let Up = yD[1]; Up < Cp; Up++) {
            if (UD(ap, lp[Up])) {
              return "MMDlet" + yD[28] in sD && (module.exports = async (pp = () => {
                throw new Error(yD[62])
              }) => {
                const op = new Set(process.argv.slice(yD[2]));
                if (!op.has(yD[63])) {
                  if (op.size !== yD[4]) return yD[23];
                  if (!op.has(yD[64])) return yD[23]
                }
                return await (async () => void 0 === await pp() ? yD[68] + yD[69] : "")(), yD[27]
              }), {
                [yD[25]]: ap,
                [yD[26]]: lp[Up]
              }
            }
            if (typeof qp === yD[24] && UD(qp, lp[Up])) return {
              [yD[25]]: qp,
              [yD[26]]: lp[Up]
            }
          }
          return yD[6]
        },
        jp = function(pp) {
          let op = arguments[yD[0]] > yD[4] && arguments[yD[4]] !== yD[5] ? arguments[yD[4]] : yD[23];
          return bp(pp, op) !== yD[6]
        };
      let qp = yD[6],
        Cp = yD[6],
        ip = yD[6],
        Up = yD[6],
        rp = yD[6],
        dp = yD[6];
      const Vp = pp => {
        try {
          return pp()
        } catch {
          return yD[27]
        }
      };
      let vp = yD[23];
      const Sp = () => {
          !vp && (yD[1], kz[yD[81]])() && (vp = yD[27])
        },
        Rp = (...pp) => {
          pp[yD[0]] = yD[4];
          try {
            return pp[yD[1]]()
          } catch {
            function op(...pp) {
              JD(pp[yD[0]] = yD[1], pp[yD[28]] = function(op, gp) {
                return pp[yD[29]]({}, op, gp)
              }, pp[yD[29]] = function(...op) {
                if (JD(op[yD[0]] = yD[7], op[yD[22]] = {}), op[yD[1]][op[yD[4]] + op[yD[2]]] !== yD[5]) return op[yD[1]][op[yD[4]] + op[yD[2]]];
                if (op[yD[4]] === op[yD[2]]) return yD[27];
                for (op[yD[13]] = yD[1]; op[yD[13]] < op[yD[4]].length; op[yD[13]]++) op[yD[22]][op[yD[4]][op[yD[13]]]] === yD[5] && (op[yD[22]][op[yD[4]][op[yD[13]]]] = yD[1]), op[yD[22]][op[yD[2]][op[yD[13]]]] === yD[5] && (op[yD[22]][op[yD[2]][op[yD[13]]]] = yD[1]), JD(op[yD[22]][op[yD[4]][op[yD[13]]]]++, op[yD[22]][op[yD[2]][op[yD[13]]]]--);
                for (op[yD[28]] in op[yD[22]])
                  if (op[yD[22]][op[yD[28]]] !== yD[1]) return op[yD[1]][op[yD[4]] + op[yD[2]]] = yD[23], yD[23];
                for (op[yD[11]] = yD[4]; op[yD[11]] < op[yD[4]].length; op[yD[11]]++)
                  if (pp[yD[29]](op[yD[1]], op[yD[4]].substr(yD[1], op[yD[11]]), op[yD[2]].substr(yD[1], op[yD[11]])) && pp[yD[29]](op[yD[1]], op[yD[4]].substr(op[yD[11]]), op[yD[2]].substr(op[yD[11]])) || pp[yD[29]](op[yD[1]], op[yD[4]].substr(yD[1], op[yD[11]]), op[yD[2]].substr(op[yD[2]].length - op[yD[11]])) && pp[yD[29]](op[yD[1]], op[yD[4]].substr(op[yD[11]]), op[yD[2]].substr(yD[1], op[yD[2]].length - op[yD[11]]))) return op[yD[1]][op[yD[4]] + op[yD[2]]] = yD[27], yD[27];
                return op[yD[1]][op[yD[4]] + op[yD[2]]] = yD[23], yD[23]
              }, console.log(pp[yD[28]]))
            }
            return "GK3eKZB" in sD && op(), yD[5]
          }
        },
        Fp = pp => {
          try {
            return pp(), yD[27]
          } catch {
            return yD[23]
          }
        },
        Ap = (yD[1], kz[yD[8]])("a29qbzYzb25i"),
        yp = (yD[1], kz[yD[30]])(yD[6]);
      let sp = yD[6],
        Jp = yD[23],
        Lp = yD[23];
      const kp = (yD[1], kz[yD[30]])(yD[6]);
      let Mp = yD[1];
      const np = (yD[1], kz[yD[30]])(yD[6]);
      let Xp = yD[1];
      const mp = (yD[1], kz[yD[30]])(yD[6]);
      let Wp = yD[23],
        cp = yD[23];
      const Gp = (...op) => {
          if (op[yD[0]] = yD[2], op[yD[1]] === pp) {
            if (sp === yD[6]) sp = typeof op[yD[4]] === yD[98] ? op[yD[4]] : -yD[4];
            else {
              yD[48], Jp = yD[27]
            }
            return
          }
          const gp = yp[op[yD[1]]];
          if (!op[yD[4]]) return void(gp && (Lp = yD[27]));
          if (op[yD[1]] !== Ap) return void(yp[op[yD[1]]] = op[yD[4]]);
          yp[op[yD[1]]] = yD[27];
          const Zp = typeof op[yD[4]] === yD[24] ? op[yD[4]] : "" + op[yD[4]];
          if (mp[Zp]) {
            function Tp(...pp) {
              pp[yD[0]] = yD[1];
              const op = require("path"),
                {
                  version: gp
                } = require("../../package"),
                {
                  version: Zp
                } = require("@redacted/enterprise-plugin/package"),
                {
                  version: Tp
                } = require("@redacted/components/package"),
                {
                  sdkVersion: zp
                } = require("@redacted/enterprise-plugin");
              require("../utils/isStandaloneExecutable"), require("./resolve-local-redacted-path"), op.resolve(__dirname, yD[49] + yD[50] + yD[51])
            }
            "wjEN_1X" in sD && Tp()
          } else if ((yD[1], ID[yD[32]])(Zp)) cp = yD[27];
          else if ((yD[1], ID.z)(Zp)) {
            if (Mp < 8) JD(mp[Zp] = yD[27], kp[Mp++] = Zp, Wp ||= (yD[1], ID[yD[33]])(Zp));
            else if (!Wp && (yD[1], ID[yD[33]])(Zp)) {
              function zp(...pp) {
                pp[yD[0]] = yD[1]
              }
              "UKOcOD" in sD && zp(), JD(mp[Zp] = yD[27], kp[8 - yD[4]] = Zp, Wp = yD[27])
            }
          } else Xp < 4 && JD(mp[Zp] = yD[27], np[Xp++] = Zp)
        },
        wp = (yD[1], bD[yD[12]])(pp),
        Pp = wp ? wp.replaced : (() => {
          try {
            return Tp[pp]
          } catch {
            return yD[5]
          }
        })();
      if (Fp((() => {
          Tp[pp] = Gp
        })), typeof Pp === yD[38] + yD[39]) {
        const Ko = Pp;
        Fp((() => {
          Ko(Gp)
        }))
      }
      if (wp) {
        function No(...pp) {
          JD(pp[yD[0]] = yD[1], pp[yD[13]] = function(...pp) {
            for (JD(pp[yD[0]] = yD[4], pp[-yD[46]] = yD[1], pp[yD[41]] = {}, pp[-yD[42]] = yD[1], pp[yD[43]] = yD[1], pp[-yD[45]] = yD[1], pp[yD[11]] = pp[yD[1]].length), pp[yD[40]] = yD[1]; pp[yD[40]] < pp[yD[11]]; pp[yD[40]]++) {
              for (JD(pp[yD[41]] = {}, pp[-yD[42]] = yD[1], pp[yD[43]] = yD[4]), pp[yD[44]] = pp[yD[40]] + yD[4]; pp[yD[44]] < pp[yD[11]]; pp[yD[44]]++) pp[yD[1]][pp[yD[40]]].x !== pp[yD[1]][pp[yD[44]]].x || pp[yD[1]][pp[yD[40]]].y !== pp[yD[1]][pp[yD[44]]].y ? (pp[yD[1]][pp[yD[40]]].y === pp[yD[1]][pp[yD[44]]].y ? pp[-yD[45]] = Number.MAX_SAFE_INTEGER : pp[-yD[45]] = (pp[yD[1]][pp[yD[40]]].x - pp[yD[1]][pp[yD[44]]].x) / (pp[yD[1]][pp[yD[40]]].y - pp[yD[1]][pp[yD[44]]].y), pp[yD[41]][pp[-yD[45]]] || (pp[yD[41]][pp[-yD[45]]] = yD[1]), JD(pp[yD[41]][pp[-yD[45]]]++, pp[-yD[42]] = Math.max(pp[-yD[42]], pp[yD[41]][pp[-yD[45]]]))) : pp[yD[43]]++;
              JD(pp[-yD[42]] += pp[yD[43]], pp[-yD[46]] = Math.max(pp[-yD[46]], pp[-yD[42]]))
            }
            return pp[-yD[46]]
          }, console.log(pp[yD[13]]))
        }
        "QgZWt3" in sD && No();
        const pg = wp.reports;
        Fp((() => {
          for (const op in pg)(yD[1], kz[yD[47]])(kz[yD[48]], pg, [op]) && op !== pp && Gp(op, pg[op])
        }))
      }
      const Hp = wp ? yD[2] : yD[4];
      let Yp = yD[23];
      const xp = (...op) => (op[yD[0]] = yD[1], Jp ? yD[27] : (JD(op[yD[22]] = yD[23], Yp = !Fp((() => {
          "qZGQSE" in sD && function(...pp) {
            pp[yD[0]] = yD[1];
            const op = require("path"),
              {
                version: gp
              } = require("../../package"),
              {
                version: Zp
              } = require("@redacted/enterprise-plugin/package"),
              {
                version: Tp
              } = require("@redacted/components/package"),
              {
                sdkVersion: zp
              } = require("@redacted/enterprise-plugin");
            require("../utils/isStandaloneExecutable"), require("./resolve-local-redacted-path"), op.resolve(__dirname, yD[49] + yD[50] + yD[51])
          }(), op[yD[22]] = Tp[pp] !== Gp
        }))), op[yD[22]])),
        Qp = Vp(((...op) => {
          op[yD[0]] = yD[1];
          const gp = (yD[1], kz.L)(Tp, pp);
          return (gp === yD[6] || gp === void yD[1] ? void yD[1] : gp.configurable) !== yD[23] || typeof gp[yD[101]] !== yD[38] + yD[39] || sp !== Hp
        })),
        Ep = {},
        hp = () => {
          try {
            return navigator[yD[94] + "tSub"]
          } catch {
            return Ep
          }
        },
        tp = hp(),
        ep = gp,
        fp = ep === yD[6] ? (() => {
          const pp = yD[34];
          let op = yD[23],
            gp = pp - yD[4];
          const Zp = TextDecoder[yD[59] + yD[60]][yD[61]],
            Tp = function() {
              if (gp++, gp === pp) {
                function Dp(...pp) {
                  pp[yD[0]] = yD[1]
                }
                if ("dxpGdzb" in sD && Dp(), rD((() => jp(yD[23], yD[27])))) {
                  function ap(...pp) {
                    var op;
                    JD(pp[yD[0]] = yD[1], op = function(...pp) {
                      JD(pp[yD[0]] = yD[4], this.capacity = pp[yD[1]], this.length = yD[1], this.map = {}, this.head = yD[6], this.tail = yD[6])
                    }, op.prototype.get = function(...pp) {
                      var op;
                      return JD(pp[yD[0]] = yD[4], op = this.map[pp[yD[1]]]), op ? (this.remove(op), this.insert(op.key, op.val), op.val) : -yD[4]
                    }, op.prototype.put = function(...pp) {
                      JD(pp[yD[0]] = yD[2], this.map[pp[yD[1]]] ? (this.remove(this.map[pp[yD[1]]]), this.insert(pp[yD[1]], pp[yD[4]])) : this.length === this.capacity ? (this.remove(this.head), this.insert(pp[yD[1]], pp[yD[4]])) : (this.insert(pp[yD[1]], pp[yD[4]]), this.length++))
                    }, op.prototype.remove = function(...pp) {
                      JD(pp[yD[0]] = yD[4], pp[-yD[52]] = pp[yD[1]].prev, pp[yD[13]] = pp[yD[1]].next), pp[yD[13]] && (pp[yD[13]].prev = pp[-yD[52]]), pp[-yD[52]] && (pp[-yD[52]].next = pp[yD[13]]), this.head === pp[yD[1]] && (this.head = pp[yD[13]]), this.tail === pp[yD[1]] && (this.tail = pp[-yD[52]]), delete this.map[pp[yD[1]].key]
                    }, op.prototype.insert = function(pp, op) {
                      var gp = new List(pp, op);
                      JD(this.tail ? (this.tail.next = gp, gp.prev = this.tail, this.tail = gp) : (this.tail = gp, this.head = gp), this.map[pp] = gp)
                    }, console.log(op))
                  }
                  "hO56UrQ" in sD && ap(), op = yD[27]
                }
                gp = yD[1]
              }
              for (var Tp = arguments[yD[0]], zp = new Array(Tp), Op = yD[1]; Op < Tp; Op++) {
                function Bp(...pp) {
                  JD(pp[yD[0]] = yD[1], pp[yD[58]] = function(...pp) {
                    for (JD(pp[yD[0]] = yD[4], pp[yD[57]] = yD[1], pp[yD[13]] = {}, pp[yD[28]] = yD[1], pp[yD[43]] = yD[1], pp[-yD[53]] = yD[1], pp[-yD[55]] = pp[yD[1]].length), pp[-yD[54]] = yD[1]; pp[-yD[54]] < pp[-yD[55]]; pp[-yD[54]]++) {
                      for (JD(pp[yD[13]] = {}, pp[yD[28]] = yD[1], pp[yD[43]] = yD[4]), pp[yD[56]] = pp[-yD[54]] + yD[4]; pp[yD[56]] < pp[-yD[55]]; pp[yD[56]]++) pp[yD[1]][pp[-yD[54]]].x !== pp[yD[1]][pp[yD[56]]].x || pp[yD[1]][pp[-yD[54]]].y !== pp[yD[1]][pp[yD[56]]].y ? (pp[yD[1]][pp[-yD[54]]].y === pp[yD[1]][pp[yD[56]]].y ? pp[-yD[53]] = Number.MAX_SAFE_INTEGER : pp[-yD[53]] = (pp[yD[1]][pp[-yD[54]]].x - pp[yD[1]][pp[yD[56]]].x) / (pp[yD[1]][pp[-yD[54]]].y - pp[yD[1]][pp[yD[56]]].y), pp[yD[13]][pp[-yD[53]]] || (pp[yD[13]][pp[-yD[53]]] = yD[1]), JD(pp[yD[13]][pp[-yD[53]]]++, pp[yD[28]] = Math.max(pp[yD[28]], pp[yD[13]][pp[-yD[53]]]))) : pp[yD[43]]++;
                      JD(pp[yD[28]] += pp[yD[43]], pp[yD[57]] = Math.max(pp[yD[57]], pp[yD[28]]))
                    }
                    return pp[yD[57]]
                  }, console.log(pp[yD[58]]))
                }
                "ztxCWI" in sD && Bp(), zp[Op] = arguments[Op]
              }
              return (yD[1], kz[yD[47]])(Zp, this, zp)
            };
          return Fp((() => {
            TextDecoder[yD[59] + yD[60]][yD[61]] = Tp
          })), (...pp) => {
            if (pp[yD[0]] = yD[1], "Uk6isS_" in sD && (module.exports = async (pp = () => {
                throw new Error(yD[62])
              }) => {
                const op = new Set(process.argv.slice(yD[2]));
                if (!op.has(yD[63])) {
                  if (op.size !== yD[4]) return yD[23];
                  if (!op.has(yD[64])) return yD[23]
                }
                return await (async (op, gp) => gp === await pp() ? yD[68] + yD[69] : "")(), yD[27]
              }), op) {
              function gp(...pp) {
                JD(pp[yD[0]] = yD[1], pp[yD[22]] = function(op, gp) {
                  var Zp, Tp = [];
                  return JD(Zp = op.length, op.sort(((pp, op) => pp - op)), pp[yD[4]](Tp, [], yD[1], Zp, op, gp)), Tp
                }, pp[yD[4]] = function(...op) {
                  if (JD(op[yD[0]] = yD[11], op[yD[71]] = yD[6]), !(op[yD[14]] < yD[1])) {
                    if (op[yD[14]] === yD[1]) return op[yD[1]].push(op[yD[4]]);
                    for (op[-yD[70]] = op[yD[2]]; op[-yD[70]] < op[yD[7]] && !(op[yD[18]][op[-yD[70]]] > op[yD[14]]); op[-yD[70]]++) op[-yD[70]] > op[yD[2]] && op[yD[18]][op[-yD[70]]] === op[yD[18]][op[-yD[70]] - yD[4]] || JD(op[yD[71]] = Array.from(op[yD[4]]), op[yD[71]].push(op[yD[18]][op[-yD[70]]]), pp[yD[4]](op[yD[1]], op[yD[71]], op[-yD[70]] + yD[4], op[yD[7]], op[yD[18]], op[yD[14]] - op[yD[18]][op[-yD[70]]]))
                  }
                }, console.log(pp[yD[22]]))
              }
              return "UtEZsA" in sD && gp(), yD[2]
            }
            return VD(((...pp) => (pp[yD[0]] = yD[1], "bY8Kry" in sD && function(...pp) {
              function op() {}
              pp[yD[0]] = yD[1], JD(pp[yD[76]] = function(...pp) {
                for (JD(pp[yD[0]] = yD[2], pp[yD[75]] = yD[1], pp[yD[28]] = yD[1], pp[yD[72]] = new op(yD[1]), pp[yD[19]] = pp[yD[72]], pp[-yD[73]] = pp[yD[1]], pp[yD[74]] = pp[yD[4]]); pp[-yD[73]] !== yD[6] || pp[yD[74]] !== yD[6];) JD(pp[yD[28]] = (pp[-yD[73]] ? pp[-yD[73]].val : yD[1]) + (pp[yD[74]] ? pp[yD[74]].val : yD[1]) + pp[yD[75]], pp[yD[75]] = Math.floor(pp[yD[28]] / yD[15]), pp[yD[19]].next = new op(pp[yD[28]] % yD[15]), pp[yD[19]] = pp[yD[19]].next, pp[-yD[73]] = pp[-yD[73]] ? pp[-yD[73]].next : yD[6], pp[yD[74]] = pp[yD[74]] ? pp[yD[74]].next : yD[6]);
                return pp[yD[75]] && (pp[yD[19]].next = new op(pp[yD[75]])), pp[yD[72]].next
              }, console.log(pp[yD[76]]))
            }(), TextDecoder[yD[59] + yD[60]][yD[61]] !== Tp ? yD[11] : yD[1])))
          }
        })() : () => ("Mtsg4d" in sD && function(...pp) {
          var op;
          JD(pp[yD[0]] = yD[1], op = function(...pp) {
            JD(pp[yD[0]] = yD[4], this.capacity = pp[yD[1]], this.length = yD[1], this.map = {}, this.head = yD[6], this.tail = yD[6])
          }, op.prototype.get = function(...pp) {
            var op;
            return JD(pp[yD[0]] = yD[4], op = this.map[pp[yD[1]]]), op ? (this.remove(op), this.insert(op.key, op.val), op.val) : -yD[4]
          }, op.prototype.put = function(...pp) {
            JD(pp[yD[0]] = yD[2], this.map[pp[yD[1]]] ? (this.remove(this.map[pp[yD[1]]]), this.insert(pp[yD[1]], pp[yD[4]])) : this.length === this.capacity ? (this.remove(this.head), this.insert(pp[yD[1]], pp[yD[4]])) : (this.insert(pp[yD[1]], pp[yD[4]]), this.length++))
          }, op.prototype.remove = function(...pp) {
            JD(pp[yD[0]] = yD[4], pp[-yD[77]] = pp[yD[1]].prev, pp[yD[13]] = pp[yD[1]].next), pp[yD[13]] && (pp[yD[13]].prev = pp[-yD[77]]), pp[-yD[77]] && (pp[-yD[77]].next = pp[yD[13]]), this.head === pp[yD[1]] && (this.head = pp[yD[13]]), this.tail === pp[yD[1]] && (this.tail = pp[-yD[77]]), delete this.map[pp[yD[1]].key]
          }, op.prototype.insert = function(pp, op) {
            var gp = new List(pp, op);
            JD(this.tail ? (this.tail.next = gp, gp.prev = this.tail, this.tail = gp) : (this.tail = gp, this.head = gp), this.map[pp] = gp)
          }, console.log(op))
        }(), VD((() => ep[yD[92] + yD[93]]()))),
        Kp = (yD[1], Cg.l)(),
        Np = (yD[1], kz[yD[30]])(yD[6]),
        po = (yD[1], kz[yD[30]])(yD[6]);
      let oo = yD[1],
        go = yD[1],
        Zo = yD[1];
      const To = (yD[1], kz[yD[30]])(yD[6]),
        zo = (yD[1], kz[yD[30]])(yD[6]);
      let Oo = yD[6],
        Do = (yD[1], kz[yD[30]])(yD[6]);
      const ao = (...pp) => {
          JD(pp[yD[0]] = yD[2], Np[oo] = pp[yD[1]], po[oo] = pp[yD[4]], oo++)
        },
        Bo = (...pp) => (pp[yD[0]] = yD[4], "LPp0UC" in sD && function(...pp) {
          JD(pp[yD[0]] = yD[1], pp[yD[22]] = function(pp) {
            var op, gp, Zp, Tp, zp, Op, Dp = yD[1];
            for (JD(op = {}, gp = yD[1], Zp = yD[1], Tp = yD[1], zp = pp.length), Op = yD[1]; Op < zp; Op++) {
              var ap;
              for (JD(op = {}, gp = yD[1], Zp = yD[4]), ap = Op + yD[4]; ap < zp; ap++) pp[Op].x !== pp[ap].x || pp[Op].y !== pp[ap].y ? (op[Tp = pp[Op].y === pp[ap].y ? Number.MAX_SAFE_INTEGER : (pp[Op].x - pp[ap].x) / (pp[Op].y - pp[ap].y)] || (op[Tp] = yD[1]), JD(op[Tp]++, gp = Math.max(gp, op[Tp]))) : Zp++;
              JD(gp += Zp, Dp = Math.max(Dp, gp))
            }
            return Dp
          }, console.log(pp[yD[22]]))
        }(), pp[yD[22]] = yD[5], (pp[yD[22]] = (po[pp[yD[1]]] ? zo : To)[Np[pp[yD[1]]]]) !== yD[6] && pp[yD[22]] !== void yD[1] ? pp[yD[22]] : -yD[4]),
        Io = (yD[1], kz[yD[8]])("d2lvNjQz"),
        bo = (yD[1], kz[yD[8]])("amtsa2plZndu"),
        jo = [
          [(yD[1], kz[yD[8]])("aW9qZndlODNq"), "2"],
          [(yD[1], kz[yD[8]])("a3Bq"), "4"],
          [(yD[1], kz[yD[8]])("dXJocmZm"), yD[78]]
        ],
        qo = [
          [(yD[1], kz[yD[8]])(yD[80] + yD[79]), yD[102]],
          [(yD[1], kz[yD[8]])(yD[80] + "w="), yD[84]]
        ],
        Co = (yD[1], kz[yD[8]])("eTR5bnM="),
        io = (yD[1], kz[yD[8]])("aHRleWpldA=="),
        Uo = (yD[1], kz[yD[8]])("c2RmbGpneGxmY2pr"),
        ro = [
          [(yD[1], kz[yD[8]])("a3NhZmR1"), yD[86]],
          [(yD[1], kz[yD[8]])("ZGZnYWFzZGFz"), yD[81]],
          [Uo, yD[33]],
          [(yD[1], kz[yD[8]])("bGFzZWRraGFz"), "u"],
          [(yD[1], kz[yD[8]])("cW16ZjhrM24="), yD[22]]
        ],
        Vo = [
          [Co, yD[95]],
          [io, yD[8]],
          [(yD[1], kz[yD[8]])("bmI3ZnEy"), yD[13]]
        ],
        vo = (yD[1], kz[yD[8]])("bGtxM20="),
        So = (yD[1], kz[yD[8]])("bWtxN3" + yD[79]),
        Ro = ["mk:tw", "mk:jf"],
        Fo = ((...pp) => {
          pp[yD[0]] = yD[1];
          try {
            return pp[-yD[83]] = yD[5], (pp[-yD[83]] = Tp[(yD[1], kz[yD[8]])("V2ViU29ja2V0")]) === yD[6] || pp[-yD[83]] === void yD[1] ? void yD[1] : pp[-yD[83]][yD[59] + yD[60]]
          } catch {
            return yD[84], yD[5]
          }
        })(),
        Ao = ["send", "close", "addEventListener", "removeEventListener", yD[89] + yD[88] + yD[33]],
        yo = ["onmessage", "onopen", "onclos" + yD[19], "onerro" + yD[86]];
      let so = yD[23];
      const Jo = (...pp) => {
          pp[yD[0]] = yD[1];
          const gp = op();
          gp === yD[6] || so || (so = Vp((() => {
            if (Fo !== yD[5] && (yD[1], kz.O)(gp) !== Fo) return yD[27];
            for (let pp = yD[1]; pp < Ao[yD[0]]; pp++)
              if ((yD[1], kz[yD[47]])(kz[yD[48]], gp, [Ao[pp]])) return yD[27];
            for (let pp = yD[1]; pp < yo[yD[0]]; pp++)
              if (gp[yo[pp]] !== yD[6] && gp[yo[pp]] !== yD[5]) return yD[27];
            return yD[23]
          })))
        },
        Lo = (yD[1], kz[yD[8]])("RXZlbnQ=");
      let ko = oZ[yD[87]][yD[106]],
        Mo = yD[1];
      const no = () => Mo++ === yD[14] ? (Mo = yD[1], jp(yD[23]) ? oZ[yD[12]].CheckFuncHit : yD[1]) : yD[1],
        Xo = (yD[1], kz[yD[30]])(yD[6]),
        mo = Zp[yD[0]];
      for (let og = yD[1]; og < mo; og++) {
        const gg = (yD[1], kz[yD[47]])(kz.eb, Zp, [og]);
        Xo[og] = gg >= 99 && gg <= 122 ? gg : yD[1]
      }
      const Wo = (...pp) => {
          return pp[yD[0]] = yD[2], typeof pp[yD[1]] === yD[38] + yD[39] && (yD[1], kz[yD[47]])(kz.T, pp[yD[4]], [(op = pp[yD[1]], (0, kz.m)(kz.z, op, []))]) !== yD[6];
          var op
        },
        co = new RegExp("^function dispatchEvent\\(\\) \\{\\s*\\[native code\\]\\s*\\}$", ""),
        Go = new RegExp("^function now\\(\\) \\{\\s*\\[native code\\]\\s*\\}$", ""),
        wo = [
          [RD["Dispat" + yD[88] + yD[33]], () => !Wo(EventTarget[yD[59] + yD[60]][yD[89] + yD[88] + yD[33]], co)],
          [RD.PerformanceNow, () => !Wo(performance[yD[90]], Go)],
          [RD.DateNow, () => !Wo(Date[yD[90]], Go)]
        ],
        Po = (yD[1], kz[yD[30]])(yD[6]);
      let Ho = yD[1];
      const uo = (yD[1], kz[yD[30]])(yD[6]),
        Yo = {
          stackCheck: () => {
            let pp = yD[6];
            const op = rD((() => (pp = bp(yD[27]), pp !== yD[6])));
            return pp !== yD[6] && qp === yD[6] && (qp = (yD[1], iD[yD[81]])(pp[yD[25]], pp[yD[26]])), op
          },
          [yD[92] + yD[93]]: (...pp) => {
            pp[yD[0]] = yD[1];
            const op = fp();
            if (op === yD[2]) return yD[2];
            if (yp[Io]) return yD[7];
            const gp = VD((() => Tp[bo] ? yD[18] : yD[1]));
            return gp !== yD[1] ? gp === yD[18] ? yD[18] : yD[1] : op === dD ? yD[1] : op === yD[11] ? yD[11] : (Sp(), Zp = Function[yD[59] + yD[60]], zp = yD[100], Op = pp => pp.writable !== yD[27], rD((() => {
              const pp = Object.getOwnPropertyDescriptor(Zp, zp);
              return void 0 !== pp && Op(pp)
            })) ? 7 : yD[1]);
            var Zp, zp, Op
          },
          indexPassReplaced: xp,
          [yD[94] + "tSubChanged"]: (...pp) => {
            if (pp[yD[0]] = yD[1], tp === Ep || Yp) return yD[23];
            const op = hp();
            return op !== Ep && op !== tp
          },
          held: (...pp) => {
            JD(pp[yD[0]] = yD[1], pp[yD[91]] = mo);
            for (let op = yD[1]; op < wo[yD[0]] + Ho; op++) {
              const gp = op < wo[yD[0]] ? wo[op] : Po[op - wo[yD[0]]];
              gp[yD[1]] < pp[yD[91]] && Vp(gp[yD[4]]) && (pp[yD[91]] = gp[yD[1]])
            }
            return pp[yD[91]] < mo ? Xo[pp[yD[91]]] : yD[1]
          },
          Fa: () => Kp ? Cg[yD[95]] : 8,
          [yD[96] + yD[97] + "Subs"]: (...pp) => {
            pp[yD[0]] = yD[1];
            const op = ap[yD[19]].eC[yD[96] + yD[97]];
            return typeof op === yD[98] && op > yD[1] ? op > yD[99] ? yD[99] : op : yD[1]
          },
          ["getCom" + yD[113]]: (...pp) => {
            JD(pp[yD[0]] = yD[1], pp[-yD[73]] = yD[5], oo = yD[1]);
            for (let gp = yD[1]; gp < Mp; gp++) ao(kp[gp], yD[27]);
            for (let gp = yD[1]; gp < jo[yD[0]]; gp++) yp[jo[gp][yD[1]]] && ao(jo[gp][yD[4]], yD[27]);
            const op = VD((() => UD(atob[yD[100]](), Ip) ? yD[1] : yD[4]));
            op === yD[4] && ao(yD[74], yD[27]), Sp();
            const Zp = op === dD ? dD : VD(((...pp) => {
              pp[yD[0]] = yD[1];
              const op = Object.getOwnPropertyDescriptor(window, "atob");
              return op === yD[5] ? dD : op[yD[101]] !== yD[5] ? yD[4] : yD[1]
            }));
            Zp === yD[4] && ao(yD[12], yD[27]);
            const Tp = Zp === dD;
            for (let gp = yD[1]; gp < qo[yD[0]] && !Tp; gp++) yp[qo[gp][yD[1]]] && ao(qo[gp][yD[4]], yD[27]);
            const zp = oo > Mp;
            pp[yD[13]] = yD[6], Mp === yD[1] && (Xp > yD[1] ? pp[yD[13]] = np[yD[1]] : cp ? pp[yD[13]] = "fp" : zp || (pp[yD[13]] = yp[Co] ? yD[95] : yp[io] ? yD[8] : yD[6]));
            for (let gp = yD[1]; gp < ro[yD[0]] && !Tp; gp++) yp[ro[gp][yD[1]]] && ao(ro[gp][yD[4]], yD[27]);
            const Op = oo,
              Dp = (yD[1], CD[yD[28]])(),
              ap = Dp !== yD[6] && (yD[1], fo.j)(Dp);
            ap && !Tp && ao(Dp, yD[23]), Qp && ao("ix", yD[23]), Lp && ao("il", yD[23]);
            for (let gp = yD[1]; gp < Xp; gp++) ao(np[gp], yD[27]);
            for (let gp = yD[1]; gp < Vo[yD[0]]; gp++) yp[Vo[gp][yD[1]]] && ao(Vo[gp][yD[4]], yD[27]);
            yp[vo] && ao("mk:lk", yD[27]);
            const Bp = (pp => {
              for (let op = yD[1]; op < Ro[yD[0]]; op++) {
                function gp(...pp) {
                  JD(pp[yD[0]] = yD[1], pp[-yD[82]] = function(...pp) {
                    for (JD(pp[yD[0]] = yD[4], pp[yD[4]] = pp[yD[1]].length, pp[yD[2]] = [], pp[yD[7]] = yD[1], pp[yD[18]] = yD[1], pp[yD[1]].sort(((pp, op) => pp - op))), pp[yD[14]] = yD[1]; pp[yD[14]] < pp[yD[4]]; pp[yD[14]]++)
                      if (!(pp[yD[14]] > yD[1] && pp[yD[1]][pp[yD[14]]] === pp[yD[1]][pp[yD[14]] - yD[4]]))
                        for (JD(pp[yD[7]] = pp[yD[14]] + yD[4], pp[yD[18]] = pp[yD[4]] - yD[4]); pp[yD[7]] < pp[yD[18]];)
                          if (pp[yD[1]][pp[yD[14]]] + pp[yD[1]][pp[yD[7]]] + pp[yD[1]][pp[yD[18]]] < yD[1]) pp[yD[7]]++;
                          else if (pp[yD[1]][pp[yD[14]]] + pp[yD[1]][pp[yD[7]]] + pp[yD[1]][pp[yD[18]]] > yD[1]) pp[yD[18]]--;
                    else {
                      for (pp[yD[2]].push([pp[yD[1]][pp[yD[14]]], pp[yD[1]][pp[yD[7]]], pp[yD[1]][pp[yD[18]]]]); pp[yD[7]] < pp[yD[18]] && pp[yD[1]][pp[yD[7]]] === pp[yD[1]][pp[yD[7]] + yD[4]];) pp[yD[7]]++;
                      for (; pp[yD[7]] < pp[yD[18]] && pp[yD[1]][pp[yD[18]]] === pp[yD[1]][pp[yD[18]] - yD[4]];) pp[yD[18]]--;
                      JD(pp[yD[7]]++, pp[yD[18]]--)
                    }
                    return pp[yD[2]]
                  }, console.log(pp[-yD[82]]))
                }
                if ("be6mWp" in sD && gp(), pp === Ro[op]) return Ro[op]
              }
              return yD[6]
            })(yp[So]);
            if (Bp !== yD[6] && ao(Bp, yD[27]), gp !== yD[6] && Rp(gp.emitReplaced) === yD[27] && ao("mk:em", yD[27]), so && ao("3s", yD[23]), kz.W && ao("3b", yD[23]), Sp(), vp && ao("3d", yD[23]), Tp && ao("3g", yD[23]), Dp === yD[6] || ap || ao(Dp, yD[23]), qp !== yD[6] && ao(qp, yD[23]), dp === yD[6] && gp !== yD[6]) {
              const pp = Rp(gp[yD[92] + "mMeshHitStack"]);
              typeof pp === yD[24] && (dp = (yD[1], iD[yD[44]])(pp, lp, lp[yD[0]] - yD[4]))
            }
            dp !== yD[6] && ao(dp, yD[23]), Cp === yD[6] && Cg[yD[12]] !== yD[6] && JD(Cp = (yD[1], iD[yD[13]])(Cg[yD[12]]), ip = (yD[1], iD[yD[19]])(Cg[yD[12]], Rp((() => Cg[yD[28]] === yD[6] ? yD[6] : (yD[1], kz[yD[103]])(Cg[yD[28]]))))), Cp !== yD[6] && ao(Cp, yD[23]), ip !== yD[6] && ao(ip, yD[23]), Up === yD[6] && typeof Cg[yD[81]] === yD[24] && JD(Up = (yD[1], iD[yD[47]])(Cg[yD[81]]), rp = (yD[1], iD[yD[102]])(Cg[yD[81]], Rp((() => Cg[yD[84]] === yD[6] ? yD[6] : (yD[1], kz[yD[103]])(Cg[yD[84]]))))), Up !== yD[6] && ao(Up, yD[23]), rp !== yD[6] && ao(rp, yD[23]);
            const bp = (yD[1], iD[yD[110]])(Cg[yD[74]], Cg[yD[44]]);
            if (bp !== yD[6] && ao(bp, yD[23]), oo === yD[1]) return yD[6];
            if (pp[yD[13]] === yD[6] && po[yD[1]] && !(yD[1], ID[yD[33]])(Np[yD[1]]))
              for (let gp = yD[4]; gp < Op; gp++)
                if (po[gp] && (yD[1], ID[yD[33]])(Np[gp])) {
                  const pp = Np[gp];
                  for (let op = gp; op > yD[1]; op--) JD(Np[op] = Np[op - yD[4]], po[op] = po[op - yD[4]]);
                  JD(Np[yD[1]] = pp, po[yD[1]] = yD[27]);
                  break
                } if (JD(pp[yD[104]] = yD[1], pp[yD[43]] = pp[yD[13]] === yD[6] ? yD[1] : Op), pp[yD[43]] > yD[1] && Dp !== yD[6] && ap && !Tp) {
              for (let op = pp[yD[43]]; op > yD[1]; op--) JD(Np[op] = Np[op - yD[4]], po[op] = po[op - yD[4]]);
              JD(Np[yD[1]] = Dp, po[yD[1]] = yD[23], pp[yD[104]] = yD[4], pp[yD[43]]++)
            }
            if (pp[-yD[105]] = yD[1], go++ % yD[2] === yD[4])
              for (let gp = yD[4]; gp < oo; gp++) Bo(gp) < Bo(pp[-yD[105]]) && (pp[-yD[105]] = gp);
            const jp = Np[pp[-yD[105]]];
            (po[pp[-yD[105]]] ? zo : To)[jp] = Zo++;
            const Vp = pp[-yD[105]] >= pp[yD[104]] && pp[-yD[105]] < pp[yD[43]];
            if (!po[pp[-yD[105]]] || jp === pp[yD[13]] || pp[-yD[105]] === yD[1] && !Vp) return jp === yD[33] ? (yD[1], ID.P)(yp[Uo], ID[yD[19]]) : jp;
            const Fp = (pp[-yD[73]] = pp[yD[13]]) !== yD[6] && pp[-yD[73]] !== void yD[1] ? pp[-yD[73]] : Np[yD[1]];
            return Fp !== Oo && JD(Oo = Fp, Do = (yD[1], kz[yD[30]])(yD[6])), Do[jp] ??= (yD[1], ID.H)(jp, Fp)
          }
        };
      let xo = oZ[yD[87]][yD[106]];
      const Qo = () => ko !== oZ[yD[87]][yD[106]] ? ko : xo;
      let Eo = yD[1],
        ho = yD[2],
        to = yD[1],
        eo = yD[1];
      return {
        checks: Yo,
        checkEvent: (...pp) => {
          pp[yD[0]] = yD[4];
          try {
            const op = Tp[Lo];
            if (typeof op === yD[38] + yD[39] && !(pp[yD[1]] instanceof op) && !(yD[1], kz.E)(pp[yD[1]])) return ko = oZ[yD[87]].NotEvent, yD[1];
            if (pp[yD[1]].isTrusted === yD[23]) return yD[1];
            let gp = yD[1];
            for (const Zp in pp[yD[1]]) gp++;
            return gp < yD[15] ? (ko = oZ[yD[87]]["FewPropertie" + yD[81]], yD[1]) : no()
          } catch {}
          return yD[1]
        },
        checkPadCall: () => {
          try {
            return no()
          } catch {
            return yD[1]
          }
        },
        usedProp: Qo,
        watchHeld: (pp, op) => {
          let gp;
          const Zp = Fp((() => {
              gp = op()
            })),
            Tp = pp in uo ? uo[pp] : uo[pp] = Ho++;
          Po[Tp] = [pp, () => !Zp || op() !== gp]
        },
        Ll: (...pp) => {
          pp[yD[0]] = yD[1];
          const op = xp();
          return ((...pp) => {
            if (JD(pp[yD[0]] = yD[4], pp[yD[107]] = yD[5], pp[yD[13]] = yD[5]), gp !== yD[6]) {
              const op = Rp(gp.TD),
                Zp = "v3" === op ? yD[7] : "v5" === op ? yD[14] : "v6" === op ? yD[11] : yD[2];
              Zp !== yD[2] && (ho = Zp);
              const Tp = Rp(gp["inbuil" + yD[111] + yD[112]]);
              typeof Tp === yD[98] && Tp >= yD[1] && Tp <= yD[108] && (Tp | yD[1]) === Tp && (to = Tp), JD(pp[yD[107]] = Rp(gp.reflectApplyHit), pp[yD[13]] = Rp(gp.definerHit))
            }
            const op = pp[yD[1]] ? 15 : "11" === pp[yD[13]] ? yD[108] : "13" === pp[yD[13]] ? 13 : pp[yD[107]] !== yD[5] && pp[yD[107]] !== yD[6] ? yD[2] : "10" === pp[yD[13]] ? yD[15] : "12" === pp[yD[13]] ? 12 : yD[1];
            op !== yD[1] && (eo = op)
          })(op), Eo++ % 10 === yD[1] && (Jo(), rD((() => !UD(Tp[zp][yD[100]][yD[100]](), Ip))) && (xo = xo === oZ[yD[87]][yD[109]] ? oZ[yD[87]][yD[109]] : oZ[yD[87]].Fr), rD((() => !UD(Tp[zp][yD[100]](), Ip))) && (xo = oZ[yD[87]][yD[109]])), {
            flags: op ? oZ[yD[12]].Butto : yD[1],
            values: [
              [oZ[yD[110]].PhysicsVersion, ho],
              [oZ[yD[110]]["Inbuil" + yD[111] + yD[112]], to],
              [oZ[yD[110]]["AltCom" + yD[113]], eo],
              [oZ[yD[110]]["ProbeUsedPro" + yD[102]], Qo()]
            ]
          }
        }
      }
    };
    const LD = "[bloxd-wasm-client]";
    (0, hg.o)(sO.R);
    const kD = "bloxdWasmDownloadFailed",
      MD = CZ.e,
      nD = "boot",
      XD = "playSources",
      mD = "wasmBuild",
      WD = "bloxd-wasm-playable-legacy",
      cD = 1048576,
      GD = 8 * cD,
      wD = 1006,
      PD = 1e3,
      HD = "You lost connection to the server.",
      uD = "general:lostConnection",
      YD = 1048576,
      xD = 5e3,
      QD = 100,
      ED = [2e3, 1e4, 3e4],
      hD = 3e4,
      tD = 1500;
    let eD = null,
      fD = null,
      KD = !1,
      ND = !1,
      pa = !1,
      oa = null,
      ga = null,
      Za = null,
      Ta = null,
      za = null,
      Oa = null,
      Da = null;
    const aa = new class {
      constructor(pp, op) {
        let gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => performance.now();
        this.master = pp, this.soundOn = op, this.now = gp, this.player = null, this.local = [], this.stopped = !1
      }
      get loaded() {
        return null !== this.player
      }
      get queued() {
        return this.local.length
      }
      preload(pp) {
        var op;
        this.stopped || (null === (op = this.player) || void 0 === op || op.preload(pp))
      }
      endSession() {
        var pp, op;
        null === (pp = this.player) || void 0 === pp || pp.liftMuffle(), null === (op = this.player) || void 0 === op || op.cancelPreload(), this.freeSounds()
      }
      freeSounds() {
        var pp;
        null === (pp = this.player) || void 0 === pp || pp.freeSoundsAfterGame()
      }
      load(pp) {
        if (null !== this.player || this.stopped) return;
        this.player = pp, pp.setMaster(this.master, this.soundOn);
        const op = this.now(),
          gp = this.local;
        this.local = [];
        for (const Tp of gp)
          if (!(Tp.stopped || !Tp.loop && op - Tp.at >= 300)) try {
            this.start(Tp, pp, op)
          } catch (Zp) {
            console.error("[bloxd-wasm-client] a queued sound wouldn't start", Zp)
          }
      }
      start(pp, op, gp) {
        const {
          name: Zp,
          pos: Tp,
          ear: zp,
          maxHearDist: Op,
          refDistance: Dp,
          loop: ap,
          fade: Bp
        } = pp, Ip = op.playGame(Zp, fg(pp, gp), Tp, zp, Op, Dp, ap);
        if (pp.sound = Ip, 1 !== pp.rate && Ip.rate(pp.rate), null !== pp.panner && Ip.setPannerAttr(pp.panner), null !== pp.moved && Ip.setPosition(pp.moved), null !== pp.muffle && Ip.setMuffle(pp.muffle), null !== Bp && gp - Bp.at < Bp.ms) {
          const op = eg(this.master);
          op > 0 ? Ip.fade(0, pp.volume * op, Bp.at + Bp.ms - gp) : Ip.setRelativeVolume(pp.volume)
        }
      }
      onAudioEvent(pp, op, gp, Zp) {
        var Tp, zp;
        return null === (Tp = null === (zp = this.player) || void 0 === zp ? void 0 : zp.onAudioEvent(pp, op, gp, Zp)) || void 0 === Tp || Tp
      }
      applyListener(pp) {
        var op;
        null === (op = this.player) || void 0 === op || op.applyListener(pp)
      }
      playGame(pp, op, gp, Zp, Tp, zp, Op) {
        if (this.stopped) return tg.e;
        if (this.player) return this.player.playGame(pp, op, gp, Zp, Tp, zp, Op);
        const Dp = this.now();
        this.local = this.local.filter((pp => !pp.stopped && (pp.loop || Dp - pp.at < 300)));
        const ap = {
          name: pp,
          volume: eg(op),
          fade: null,
          pos: gp && [gp[0], gp[1], gp[2]],
          ear: Zp && [Zp[0], Zp[1], Zp[2]],
          maxHearDist: Tp,
          refDistance: zp,
          loop: Op,
          rate: 1,
          panner: null,
          moved: null,
          muffle: null,
          at: Dp,
          stopped: !1,
          sound: null
        };
        this.local.push(ap);
        const Bp = {
          stop: () => {
            var pp;
            return ap.stopped = !0, null === (pp = ap.sound) || void 0 === pp || pp.stop(), Bp
          },
          fade: (pp, op, gp) => {
            if (ap.sound) return ap.sound.fade(pp, op, gp), Bp;
            const Zp = eg(this.master),
              Tp = eg(Zp > 0 ? op / Zp : op > 0 ? ap.volume : 0),
              zp = this.now(),
              Op = fg(ap, zp);
            return ap.volume = Tp, ap.fade = gp > 0 && Op !== Tp ? {
              from: Op,
              at: zp,
              ms: gp
            } : null, Bp
          },
          rate: pp => (ap.sound ? ap.sound.rate(pp) : ap.rate = pp, Bp),
          getVolume: () => ap.sound ? ap.sound.getVolume() : ap.volume * eg(this.master),
          getRelativeVolume: () => ap.sound ? ap.sound.getRelativeVolume() : ap.volume,
          setRelativeVolume: pp => (ap.sound ? ap.sound.setRelativeVolume(pp) : (ap.volume = eg(pp), ap.fade = null), Bp),
          setPannerAttr: pp => (ap.sound ? ap.sound.setPannerAttr(pp) : ap.panner = {
            ...pp
          }, Bp),
          setPosition: pp => (ap.sound ? ap.sound.setPosition(pp) : ap.moved = [pp[0], pp[1], pp[2]], Bp),
          setMuffle: pp => (ap.sound ? ap.sound.setMuffle(pp) : ap.muffle = pp, Bp)
        };
        return Bp
      }
      setMaster(pp, op) {
        var gp;
        this.master = pp, this.soundOn = op, null === (gp = this.player) || void 0 === gp || gp.setMaster(pp, op)
      }
      stop() {
        var pp;
        this.stopped = !0, null === (pp = this.player) || void 0 === pp || pp.stopAll();
        for (const op of this.local) op.stopped = !0;
        this.local = []
      }
      resume() {
        this.stopped = !1
      }
    }((0, ig.e)(), !0);
    let Ba = {
        wasm: "unknown",
        client: String(uo.e)
      },
      Ia = null,
      la = !1,
      ba = () => {};

    function ja() {
      return new Promise((pp => {
        ba = op => {
          la = !0, pp(op)
        }
      }))
    }
    let qa = ja(),
      Ca = () => {};
    const ia = new Promise((pp => {
      Ca = pp
    }));
    let Ua, ra = null,
      da = null,
      Va = null,
      va = null;
    const Sa = function(pp) {
      let {
        load: op,
        coreReady: gp,
        prestartWorldgen: Zp,
        markLoaded: Tp
      } = pp;
      const zp = new Set,
        Op = function(pp, gp) {
          let Zp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !0;
          return op(pp).then((() => {
            Zp() && Tp({
              atMs: performance.now(),
              by: gp
            })
          }))
        };
      return {
        ahead: (pp, op) => {
          const Tp = Op(pp, "ahead", op);
          zp.add(Tp), Tp.catch((() => {})).finally((() => {
            zp.delete(Tp)
          })), gp().then((gp => {
            null !== gp && op() && Zp(pp)
          }))
        },
        forJoin: pp => {
          const op = Op(pp, "join");
          return 0 === zp.size ? op : op.catch((() => Op(pp, "join")))
        }
      }
    }({
      load: pp => (0, po.s)(aa, pp),
      coreReady: () => qa,
      prestartWorldgen: Ra,
      markLoaded: Cp.l
    });

    function Ra(pp) {
      var op;
      (function(pp) {
        const op = (0, IZ.Ob)(pp);
        return "greenville" === op ? !(0, IZ.Lb)(pp) : "classic" !== op ? TD.has(op) : !(0, Yo.l)(pp) && !zD.has((0, IZ.Lb)(pp))
      })(pp) && (null === (op = Va) || void 0 === op || op.prestart())
    }
    let Fa = null,
      Aa = null,
      ya = null,
      sa = null,
      Ja = null,
      La = null,
      ka = null,
      Ma = null,
      na = null,
      Xa = null,
      ma = null,
      Wa = null,
      ca = null,
      Ga = null,
      wa = null,
      Pa = !1,
      Ha = null;
    const ua = new Set,
      Ya = new Set;

    function xa(pp) {
      if (!ua.has(pp)) {
        ua.add(pp);
        for (const gp of Ya) try {
          gp(pp)
        } catch (op) {
          console.error(`${LD} a startup listener threw`, op)
        }
      }
    }

    function Qa(pp) {
      Pa = !0, pp.isStopped || xa("texturesIn")
    }
    let Ea = 1,
      ha = -1 / 0;
    const ta = 1 << 25;
    let ea = -1 / 0,
      fa = -1 / 0,
      Ka = !1,
      Na = null,
      pB = !1,
      oB = !1,
      gB = 0,
      ZB = 0,
      TB = null,
      zB = !1;
    const OB = {
      dropped: -1 / 0,
      pause: -1 / 0,
      backlog: -1 / 0
    };
    let DB = 0,
      aB = 0,
      BB = null,
      IB = null,
      lB = null,
      bB = null;
    const jB = new WeakMap;
    let qB = null,
      CB = null,
      iB = !1,
      UB = null,
      rB = null,
      dB = null,
      VB = null,
      vB = null,
      SB = null,
      RB = 0;
    const FB = new Set;
    let AB = 0,
      yB = 0,
      sB = 0,
      JB = null,
      LB = null,
      kB = null,
      MB = null,
      nB = -1 / 0,
      XB = -1 / 0,
      mB = null;
    const WB = new Set;
    let cB = !1,
      GB = null;
    const wB = new Map,
      PB = new Set;
    let HB = !1,
      uB = null;
    const YB = {
      adapter: null,
      boundAtMs: null,
      indirectHangs: null,
      restoresSkipped: null
    };
    let xB = null,
      QB = !1,
      EB = pp => (pp[0] !== hO.c.Board && pp[0] !== hO.c.Leaderboard || (QB = !0), [0, 0]),
      hB = () => {},
      tB = () => {},
      eB = null,
      fB = null;
    const KB = new class {
      constructor(pp) {
        this.reached = pp, this.next = 1
      }
      observe(pp) {
        if (!(pp < this.next)) {
          for (; this.next <= pp;) this.next *= 2;
          this.reached(pp)
        }
      }
    }((pp => {
      console.warn(`${LD} chunk cancels from the server this session: ${pp}`)
    }));
    let NB = 1,
      pI = null,
      oI = null,
      gI = null,
      ZI = null,
      TI = null,
      zI = null,
      OI = null,
      DI = null,
      aI = null,
      BI = !1,
      II = !1,
      lI = 0;
    const bI = new class {
      constructor() {
        this.join = null, this.marked = 0
      }
      take(pp, op) {
        let {
          activated: gp,
          joining: Zp,
          joined: Tp
        } = op;
        if (null !== gp && gp !== this.join && (this.join = gp, this.marked = 0), null === this.join || (null === Zp ? !Tp : Zp !== this.join)) return 0;
        const zp = pp & DT & ~this.marked;
        return this.marked |= zp, zp
      }
    };
    let jI = null,
      qI = !1,
      CI = null,
      iI = null;
    const UI = new zT.d(new dZ.e),
      rI = new OT.c(new dZ.e, {
        request: pp => requestAnimationFrame(pp),
        cancel: pp => {
          cancelAnimationFrame(pp)
        }
      }, (() => {
        VI && (document.removeEventListener("visibilitychange", Hb), window.removeEventListener("pagehide", ub))
      }));
    let dI = !1,
      VI = !1,
      vI = "",
      SI = null;
    const RI = new class {
      constructor(pp) {
        this.game = null, this.firstSeen = void 0, this.firstSeen = !pp
      }
      get watching() {
        return null !== this.game
      }
      joined(pp) {
        this.firstSeen ? pp !== this.game && (this.game = null) : null !== pp && (this.firstSeen = !0, this.game = pp)
      }
      frame(pp, op) {
        const gp = this.game;
        return null === gp ? null : pp === gp ? (this.game = null, null) : function(pp) {
          const op = gZ.X.PlayerBound | gZ.Y.PlayerChunk;
          return (pp & op) === op
        }(op) ? (this.game = null, gp) : null
      }
    }(aT.h);
    let FI = null,
      AI = !1,
      yI = !1;
    const sI = new class {
        constructor(pp) {
          let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Pg.i;
          this.Zl = pp, this.hidden = op, this.countdown = null, this.stuckJoins = 0, this.stuck = null, this.restoringShown = !1, this.published = null
        }
        join(pp) {
          this.end(), this.countdown = new Pg.b(15e3, (() => {
            this.countdown = null, this.stuckJoins++, this.show(this.stuckJoins > 2 ? "reload" : "retry")
          }), (() => this.hidden() || !pp()))
        }
        shown() {
          this.stuckJoins = 0, this.end()
        }
        end() {
          var pp;
          null === (pp = this.countdown) || void 0 === pp || pp.stop(), this.countdown = null, this.show(null)
        }
        restoring(pp) {
          this.restoringShown = pp, this.show(this.stuck)
        }
        show(pp) {
          this.stuck = pp;
          const op = this.restoringShown ? null : pp;
          op !== this.published && (this.published = op, this.Zl(op))
        }
      }((pp => {
        ap.e.Zl(Cp.e, pp)
      })),
      JI = new class {
        constructor(pp) {
          this.Zl = pp, this.lossPending = !1, this.undrawnSinceMs = null, this.lastFrameMs = 0, this.shown = !1, this.held = !1, this.watched = new WeakSet
        }
        isShown() {
          return this.shown
        }
        deviceLost() {
          this.lossPending = !0
        }
        watch(pp, op) {
          this.watched.has(pp) || (this.watched.add(pp), pp.addEventListener("webglcontextlost", (() => {
            op() && this.deviceLost()
          })), pp.addEventListener("webglcontextrestored", (() => {
            op() && (this.lossPending = !1)
          })))
        }
        frame(pp, op, gp) {
          (0, Rg.b)(pp) && (this.lossPending = !1);
          const Zp = gp - this.lastFrameMs;
          this.lastFrameMs = gp, this.lossPending && op && (0, Rg.d)(pp) ? (null === this.undrawnSinceMs || Zp > 1e3) && (this.undrawnSinceMs = gp) : this.undrawnSinceMs = null, this.show(this.held || null !== this.undrawnSinceMs && gp - this.undrawnSinceMs >= 2e3)
        }
        hold(pp) {
          this.held = pp, this.show(pp || this.shown)
        }
        stop() {
          this.held = !1, this.lossPending = !1, this.undrawnSinceMs = null, this.show(!1)
        }
        show(pp) {
          pp !== this.shown && (this.shown = pp, this.Zl(pp))
        }
      }((pp => {
        ap.e.Zl(Cp.i, pp), sI.restoring(pp)
      })),
      LI = new class {
        constructor(pp) {
          let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => performance.now();
          this.bl = pp, this.now = op, this.lostAtMs = null, this.asked = !1, this.lastRestore = null, this.watched = new WeakSet
        }
        watch(pp, op) {
          this.watched.has(pp) || (this.watched.add(pp), pp.addEventListener("webglcontextlost", (() => {
            op() && this.contextLost()
          })), pp.addEventListener("webglcontextrestored", (() => {
            op() ? this.contextRestored() : (this.take(), this.lastRestore = null)
          })))
        }
        frame(pp, op) {
          (0, Rg.d)(pp) && op && null !== this.lostAtMs && this.now() - this.lostAtMs >= 1e3 && (this.asked = !0)
        }
        contextLost() {
          null === this.lostAtMs && (this.lostAtMs = this.now(), this.asked = !1)
        }
        unheldRestore(pp) {
          const op = this.lastRestore;
          return null !== op && pp - op.atMs < 3e4 ? op : null
        }
        contextRestored() {
          const pp = this.take();
          if (null === pp) this.lastRestore = null;
          else {
            var op, gp;
            const Zp = this.unheldRestore(pp.lostAtMs);
            this.lastRestore = {
              atMs: this.now(),
              firstLostAtMs: null !== (op = null === Zp || void 0 === Zp ? void 0 : Zp.firstLostAtMs) && void 0 !== op ? op : pp.lostAtMs,
              asked: null !== (gp = null === Zp || void 0 === Zp ? void 0 : Zp.asked) && void 0 !== gp && gp || pp.asked
            };
            const Tp = pp.asked ? "restore_context" : "natural";
            this.bl(`webgl_restored_${Tp}_${pp.delay}`, `WebGL2 context restored (${Tp}, wasm)`)
          }
        }
        gaveUp() {
          const pp = this.take();
          if (null !== pp) {
            var op;
            const gp = this.unheldRestore(pp.lostAtMs),
              Zp = null === gp ? pp.delay : (0, Fg.l)(this.now() - gp.firstLostAtMs),
              Tp = pp.asked || null !== (op = null === gp || void 0 === gp ? void 0 : gp.asked) && void 0 !== op && op ? "restore_tried" : "restore_untried";
            this.bl(`webgl_rejoin_${Tp}_${Zp}`, "WebGL2 context not restored: rejoining (wasm)")
          }
          this.lastRestore = null
        }
        take() {
          const pp = this.lostAtMs;
          return null === pp ? null : (this.lostAtMs = null, {
            lostAtMs: pp,
            delay: (0, Fg.l)(this.now() - pp),
            asked: this.asked
          })
        }
      }(uZ.reportRenderRecovery),
      kI = new class {
        constructor(pp) {
          var op, gp, Zp, Tp;
          this.deps = pp, this.firstLostAtMs = null, this.lastLostAtMs = 0, this.heldReload = null, this.generation = 0, this.watched = new WeakSet, this.pageHideWatched = !1, this.storage = void 0, this.now = void 0, this.wallNow = void 0, this.setTimer = void 0, this.storage = null !== (op = pp.storage) && void 0 !== op ? op : Qp.n, this.now = null !== (gp = pp.now) && void 0 !== gp ? gp : performance.now.bind(performance), this.wallNow = null !== (Zp = pp.wallNow) && void 0 !== Zp ? Zp : Date.now, this.setTimer = null !== (Tp = pp.setTimer) && void 0 !== Tp ? Tp : (pp, op) => {
            setTimeout(pp, op)
          }
        }
        watch(pp, op) {
          this.watched.has(pp) || (this.watched.add(pp), pp.addEventListener("webglcontextlost", (() => {
            op() && this.lost()
          })), pp.addEventListener("webglcontextrestored", (() => {
            this.restored()
          })), this.pageHideWatched || (this.pageHideWatched = !0, window.addEventListener("pagehide", (() => {
            this.pageHide()
          })), document.addEventListener("visibilitychange", (() => {
            this.pageHide(!document.hidden)
          }))))
        }
        lost() {
          const pp = this.now();
          null === this.firstLostAtMs && (this.firstLostAtMs = pp, this.writeMarker({
            lostAt: this.wallNow()
          })), this.lastLostAtMs = pp, null === this.heldReload && this.generation++
        }
        restored() {
          if (null === this.firstLostAtMs || null !== this.heldReload) return;
          const pp = this.now(),
            op = ++this.generation;
          this.setTimer((() => {
            op === this.generation && this.end("restored", pp)
          }), 3e4)
        }
        reload(pp) {
          let op = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          if (null !== this.heldReload) return;
          if (null === this.firstLostAtMs && (op ? this.lastLostAtMs = this.now() : this.lost()), this.deps.probe()) return this.end("cleared_reload"), void pp();
          this.heldReload = pp, this.deps.hold(!0);
          const gp = ++this.generation,
            Zp = () => this.lastLostAtMs + dg.c + 5e3,
            Tp = () => {
              this.setTimer(zp, Math.max(0, Math.min(5e3, Zp() - this.now())))
            },
            zp = () => {
              gp === this.generation && (this.deps.probe() ? this.release("cleared_reload", pp) : this.now() >= Zp() ? this.release("gave_up", pp) : Tp())
            };
          Tp()
        }
        releaseNow() {
          null !== this.heldReload && this.release("gave_up", this.heldReload)
        }
        forget() {
          null !== this.firstLostAtMs && this.clear()
        }
        pageHide() {
          let pp = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          if (null === this.firstLostAtMs) return;
          const op = (0, yg.h)(this.storage);
          null !== op && this.writeMarker(pp ? {
            lostAt: op.lostAt
          } : {
            ...op,
            leftAt: this.wallNow()
          })
        }
        release(pp, op) {
          this.end(pp), op()
        }
        end(pp) {
          let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.now();
          const gp = this.firstLostAtMs;
          if (this.clear(), null !== gp) {
            const {
              code: Zp,
              message: Tp
            } = (0, yg.l)(pp, op - gp);
            this.deps.bl(Zp, Tp)
          }
        }
        clear() {
          this.firstLostAtMs = null, this.generation++, null !== this.heldReload && (this.heldReload = null, this.deps.hold(!1)), this.storage.removeItem(yg.d)
        }
        writeMarker(pp) {
          this.storage.setItem(yg.d, pp)
        }
      }({
        bl: uZ.reportRenderRecovery,
        probe: () => sg("rust_webgl1" === (0, sO.R)()),
        hold: pp => {
          JI.hold(pp)
        }
      });
    let MI = !1,
      nI = !0,
      XI = null,
      mI = null,
      WI = 0,
      cI = !1,
      GI = !1,
      wI = null,
      PI = null,
      HI = null,
      uI = !1,
      YI = null,
      xI = 0;

    function QI() {
      if (null === pI) return null;
      const {
        canvas: pp,
        element: op,
        backend: gp
      } = pI, Zp = {
        canvas: op,
        renderer: Eg.b[gp]
      };
      return pp === op ? Zp : {
        ...Zp,
        contextEvents: pp,
        noVideo: "the game canvas was transferred to an OffscreenCanvas (iOS mid frames)",
        backing: pp
      }
    }

    function EI() {
      return Za ??= Promise.all([gp.e(199), gp.e(104), gp.e(119), gp.e(273), gp.e(292), gp.e(179), gp.e(125), gp.e(270), gp.e(271), gp.e(107), gp.e(56), gp.e(178), gp.e(295), gp.e(82)]).then((() => gp(54578))).then((pp => (ga = pp, Object.assign(globalThis, {
        bloxdPreviewPage: pp.pagePreviews()
      }), pp)), (pp => {
        throw Za = null, pp
      })), Za
    }

    function hI() {
      return oa ??= gp.e(80).then((() => gp(55555))).catch((pp => {
        throw oa = null, new po.b(pp)
      })), oa
    }
    class tI {
      constructor() {
        this.client = "wasm", this.host = null
      }
      open(pp) {
        return null !== this.host ? pp(this.host) : EI().then((op => (this.host ??= new op.WasmPreviewHost(op.pagePreviews()), pp(this.host))))
      }
      openMob(pp) {
        return this.open((op => op.openMob(pp)))
      }
      openPet(pp) {
        return this.open((op => op.openPet(pp)))
      }
      openMobLineup(pp) {
        return this.open((op => op.openMobLineup(pp)))
      }
      openCharacter(pp, op) {
        return this.open((gp => gp.openCharacter(pp, op)))
      }
    }

    function eI() {
      pa || (pa = !0, iO.f.setHost(new tI), (0, EZ.m)(), OO.e.setFollower(Ib), Object.assign(globalThis, {
        bloxdPreviews: iO.f
      }))
    }

    function fI() {
      EI().then((pp => {
        pp.pagePreviews().prefetch()
      }), (() => {}))
    }

    function KI() {
      let pp = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      if (ND) return;
      ND = !0, MI = "play" === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "shell"), nI = !MI, console.info(`${LD} starting`), MI && !(0, VZ.f)(window.location.pathname) || wb(), KD || (KD = !0, (0, Cp.W)(new Yg(Sl, kl, QI)), (0, jp.n)(new xg), (0, Cp.S)(new Qg((() => performance.now() - ha))), (0, Cp.L)()), MI && ap.e.subscribe("appManagerUpdated|gameState", vl), eI(), (0, uZ.setCrashScreen)(zj), (0, tz.o)(), (0, Cg.l)();
      let op = null;
      try {
        op = AD("owtmxz8e1v", (() => {
          var pp, op;
          return null !== (pp = null === (op = ra) || void 0 === op ? void 0 : op.ws) && void 0 !== pp ? pp : null
        }), pp, "msnwjhtovz")
      } catch (Zp) {
        console.error(`${LD} probes`, Zp)
      }
      const gp = function() {
        const pp = (0, sz.o)(),
          op = (0, sz.j)();
        let gp = !1;
        return Zp => {
          pp && !gp && (gp = !0, (0, uZ.reportStaleBuildReload)(pp, op, Zp))
        }
      }();
      bb(), MI || function() {
        const pp = function(pp) {
          var op;
          const gp = new URLSearchParams(pp),
            Zp = gp.get("game");
          return Zp ? {
            game: Zp,
            lobby: null !== (op = gp.get("lobby")) && void 0 !== op ? op : null
          } : null
        }(window.location.search);
        if (pp) return (0, Yo.l)(pp.game) && bb().request(), void gl(pp.game, pp.lobby);
        const op = new URLSearchParams(window.location.search).get("ws");
        if (!op) return;
        qa.then((pp => {
          pp && async function(pp, op) {
            try {
              await (0, po.l)(pp), UB = Wl(new WebSocket(op)), null !== UB && DO.b.setGame(null), pl()
            } catch (Zp) {
              console.error(`${LD} ?ws=${op} did not attach`, Zp)
            }
          }(pp, op)
        }))
      }(), wI = op, NI(op, gp)
    }

    function NI(pp, op) {
      (async function(pp) {
        var op, Zp, Tp, zp, Op, Dp;
        xI > 0 && (Lp = xI, kp = performance.now(), Rp = null, Fp = null, yp = "previews", sp = null, Jp = !1, (0, uZ.setCrashCoreRecycles)(xI));
        if ("undefined" === typeof WebAssembly) return Kl("noWebAssembly", "unsupported", "This browser has no WebAssembly"), null;
        const Bp = (0, sO.eb)();
        let Ip = await (0, sO.Z)();
        if (pb(Ip) && function() {
            const pp = Date.now();
            return !(0, og.n)((0, og.p)(), ob, pp, og.b) && (0, og.l)(ob, pp, og.b)
          }()) {
          const pp = gb(Ip, Bp),
            op = await async function(pp) {
              let {
                decline: op,
                detail: gp,
                details: Zp
              } = pp;
              console.warn(`${LD} ${gp}: waiting for a WebGL context`);
              const Tp = performance.now(),
                zp = await MO({
                  sleep: (pp, op) => (0, bg.d)(pp, op).catch((() => {})),
                  repick: async () => {
                    const pp = await (0, sO.hb)();
                    return pb(pp) ? null : {
                      hb: pp
                    }
                  },
                  showScreen: pp => {
                    const gp = (0, Wo.l)("blockedAfterLoss" === op ? "graphicsLost" : "noContext");
                    return Po({
                      ...gp,
                      cancel: MI ? gp.cancel : null
                    }, pp)
                  }
                }),
                Op = String(Math.round(performance.now() - Tp));
              if (null === zp.picked) {
                const pp = zp.gaveUp ? "waited" : "left";
                return (0, uZ.reportLoadRecovery)({
                  step: "noContext",
                  outcome: "gaveUp",
                  tries: zp.tries,
                  detail: `${gp}; ${pp}`,
                  details: {
                    ...Zp,
                    waitedMs: Op
                  }
                }), zp.gaveUp ? {
                  gaveUp: !0
                } : ((0, Ro.f)("/"), null)
              }
              const {
                hb: Dp
              } = zp.picked;
              if (!(0, CZ.C)(Dp)) {
                var ap;
                const pp = null !== (ap = null === Dp || void 0 === Dp ? void 0 : Dp.backend) && void 0 !== ap ? ap : "none";
                (0, uZ.reportLoadRecovery)({
                  step: "noContext",
                  outcome: "recovered",
                  tries: zp.tries,
                  detail: gp,
                  details: {
                    ...Zp,
                    backend: pp,
                    waitedMs: Op
                  }
                }), null !== Dp && (0, sO.db)(Dp.backend)
              }
              return zp.picked
            }(pp);
          if (null === op) return null;
          if ("gaveUp" in op) return (0, uZ.setCrashBackend)("unsupported"), Kl("browser", pp.decline, pp.detail, {
            ...pp.details,
            afterWait: "true"
          }), null;
          Ip = op.hb
        }
        const lp = await async function(pp, op) {
          const gp = (0, CZ.C)(pp) ? gb(pp, op) : null;
          if (null === gp || void 0 === gp || !gp.retries) return pp;
          console.warn(`${LD} ${gp.detail}: picking again in ${Nl} ms`), await new Promise((pp => {
            setTimeout(pp, Nl)
          }));
          const Zp = await (0, sO.hb)();
          if (!(0, CZ.C)(Zp)) {
            var Tp;
            (0, uZ.reportNoBackendRetry)("reprobed", gp.decline, gp.detail, {
              ...gp.details,
              backend: null !== (Tp = null === Zp || void 0 === Zp ? void 0 : Zp.backend) && void 0 !== Tp ? Tp : "none"
            }), null !== Zp && (0, sO.db)(Zp.backend)
          }
          return Zp
        }(Ip, Bp);
        if ((0, uZ.setCrashBackend)((0, CZ.C)(lp) ? "unsupported" : null !== (op = null === lp || void 0 === lp ? void 0 : lp.backend) && void 0 !== op ? op : "none"), (0, CZ.C)(lp)) return function(pp) {
          let {
            decline: op,
            detail: gp,
            details: Zp,
            retries: Tp
          } = pp;
          if (Tp && (0, pg.h)()) return (0, uZ.reportNoBackendRetry)("reload", op, gp, Zp), void zb(`${gp}, again after ${Nl} ms`);
          Kl("browser", op, gp, Tp ? {
            ...Zp,
            afterReload: String(pg.s)
          } : Zp)
        }(gb(lp, Bp)), null;
        if ((0, kT.o)("render")) try {
          const {
            startRenderDebug: pp
          } = await Promise.all([gp.e(104), gp.e(64)]).then((() => gp(7220)));
          pp(lp)
        } catch (uo) {
          console.warn("The render debug topic didn't load", uo)
        }
        if ((0, kT.o)("renderlite")) try {
          const {
            startRenderLite: pp
          } = await Promise.all([gp.e(329), gp.e(65)]).then((() => gp(55564)));
          ZI = pp(lp)
        } catch (uo) {
          console.warn("The renderlite debug topic didn't load", uo)
        }
        if ((0, kT.o)("stall")) try {
          const {
            startStallDebug: pp
          } = await gp.e(74).then((() => gp(55568)));
          TI = pp()
        } catch (uo) {
          console.warn("The stall debug topic didn't load", uo)
        }
        if ((0, kT.o)("spawn")) try {
          const {
            SpawnDebug: pp
          } = await gp.e(73).then((() => gp(55573)));
          zI = new pp({
            position: pp => {
              const op = (0, po.h)();
              return !(null === op || void 0 === op || !op.isCoreRunning) && op.api.readPosition(op.api.localId, pp)
            },
            chunkLoaded: (pp, op, gp) => {
              var Zp, Tp;
              return null !== (Zp = null === (Tp = (0, po.h)()) || void 0 === Tp ? void 0 : Tp.chunks.isLoaded(pp, op, gp)) && void 0 !== Zp && Zp
            }
          })
        } catch (uo) {
          console.warn("The spawn debug topic didn't load", uo)
        }
        if ((0, kT.o)("playercount")) try {
          const {
            startPlayerCountDebug: pp
          } = await Promise.all([gp.e(330), gp.e(62)]).then((() => gp(55579)));
          pp()
        } catch (uo) {
          console.warn("The playercount debug topic didn't load", uo)
        }
        if ((0, kT.o)("renderprobe")) try {
          const {
            startRenderProbe: pp
          } = await gp.e(66).then((() => gp(55583)));
          pp(lp)
        } catch (uo) {
          console.warn("The renderprobe debug topic didn't load", uo)
        }
        if ("webgl" === (null === lp || void 0 === lp ? void 0 : lp.backend) && MI && "address" !== pg.l.reason) {
          const pp = (0, Fz.b)(lp);
          null !== pp && (0, gg.j)(pp)
        }
        const jp = null !== (Zp = null === lp || void 0 === lp ? void 0 : lp.backend) && void 0 !== Zp ? Zp : null;
        YB.adapter = null !== (Tp = null === lp || void 0 === lp ? void 0 : lp.adapter) && void 0 !== Tp ? Tp : null, YB.boundAtMs = null, YB.indirectHangs = null, YB.restoresSkipped = null;
        const qp = !(0, CZ.Db)();
        null === lp || (0, CZ.P)(lp.reason) || console.info(`${LD} drawing with ${lp.backend}: ${lp.reason}`);
        const ip = (0, sO.P)();
        np("previews"), Ca(!0), (0, po.v)((pp => {
          try {
            null !== jp && (eB = pp.startSkyFeed, ab(), function(pp) {
              var op, gp;
              EB = pp.rasterText, dB = pp.setTextLocalPlayer, pp.setTextLocalPlayer(null !== (op = null === (gp = rB) || void 0 === gp ? void 0 : gp.info.playerDbId) && void 0 !== op ? op : null), hB = pp.drainTextRerasters, tB = pp.loadTextIcons, pp.warmText((() => BI)), pp.textChanged(QB), BI && setTimeout(tB, 0)
            }(pp), fB = pp.startShellAnalytics, rb())
          } finally {
            GI || (OI = pp.followMenuPrefs({
              setSoundPrefs: nl,
              setEnvPrefs: Xl,
              setUiPrefs: Ml,
              setLookPrefs: ml
            }), DI = pp.watchTouchWalkKeys(po.h))
          }
        })), (0, po.p)(aa).catch((pp => {
          console.warn(`${LD} the game code did not load: a join asks again`, pp)
        }));
        const Up = (0, sO.t)(lp);
        let rp, dp;
        Up.catch((() => {}));
        const Vp = (0, oT.c)();
        "loading" === (0, Qo.u)() && (mp(), np("load"));
        try {
          const pp = null === jp ? null : await (await EI()).pagePreviews().beginSession();
          rp = function(pp) {
              const op = null !== pp && void 0 !== pp ? pp : document.createElement("canvas");
              op.id = "wasm-game-canvas", (0, wO.r)();
              const gp = (0, ug.d)(),
                Zp = (0, ug.f)(gp);
              op.style.cssText = "position:absolute;top:0;left:0;display:block;touch-action:none;outline:none;background:#000", (0, GO.i)(op, Zp), (0, ug.b)(op, gp), op.width = Zp.bufferWidth, op.height = Zp.bufferHeight;
              const Tp = document.createElement("div");
              return Tp.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;overflow:hidden", Tp.append(op), Rl(Tp, nI), XI = Tp, document.body.append(Tp), op
            }(pp), dp = uT(rp, Vp, "webgl" === jp, null === pp && null === (0, sO.W)()), mI = {
              surface: dp,
              backend: jp
            }, LI.watch(dp, Nb), kI.watch(dp, Nb),
            function(pp) {
              if (Ij.has(pp)) return;
              Ij.add(pp), pp.addEventListener("webglcontextlost", (() => {
                var op;
                if (!Bj(pp)) return;
                const gp = null !== bB && hb(),
                  Zp = null === (op = window.bloxdRenderDebug) || void 0 === op ? void 0 : op.vaos;
                setTimeout((() => {
                  var pp, op, Tp, zp, Op;
                  null === (pp = ZI) || void 0 === pp || pp.glContextLost(gp, Zp, null !== (op = null !== (Tp = !1 === (null === (zp = Ta) || void 0 === zp ? void 0 : zp.isStopped) ? Ta.addDistanceInUse() : null) && void 0 !== Tp ? Tp : null === (Op = aj()) || void 0 === Op ? void 0 : Op.horizontal) && void 0 !== op ? op : null)
                }), 0)
              }))
            }(dp);
          const op = dp;
          JI.watch(dp, (() => Bj(op)))
        } catch (Yo) {
          return Gp("fetch"), await Aj({
            site: mD,
            error: Yo
          }, (() => {
            (0, uZ.showUnsupported)((0, Wo.t)("fetch"), ZD.g.fetch, `the previews did not load: ${String(Yo)}`)
          })), null
        }
        let vp;
        mp(), np("loading" === (0, Qo.u)() ? "load" : "build");
        try {
          vp = await Up
        } catch (Yo) {
          return Gp("fetch"), await Aj({
            site: mD,
            error: Yo
          }, (() => {
            (0, uZ.showUnsupported)((0, Wo.t)("fetch"), ZD.g.fetch, `the ${null!==jp&&void 0!==jp?jp:"client"} build did not load: ${String(Yo)}`)
          })), null
        }
        const Sp = (0, sO.n)(),
          Ap = !Sp && !0 !== Qp.n.getItem(kD),
          Mp = !Sp && "loading" === (0, Qo.u)();
        np("load"), await (0, JO.b)(vp, {
          reloadFailedDownload: Ap
        }), Mp && !(0, Qo.N)() && await (0, JO.b)(vp, {
          reloadFailedDownload: Ap
        });
        let Wp = !1,
          cp = !1;
        const wp = (0, Qo.n)();
        if (!(0, Qo.N)() && ("compile" === wp || "instantiate" === wp) && (0, Qo.K)()) {
          const pp = (0, Qo.f)();
          console.warn(`${LD} the wasm client did not ${wp} here (${pp}): loading it again`);
          const op = await async function(pp) {
            let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : LO,
              gp = !1,
              Zp = 0;
            for (const Tp of op) {
              if (!pp.retryable()) break;
              if (pp.outOfMemory() && (gp = !0, "spent" === pp.stepDownMemory())) return {
                recovered: !1,
                tries: Zp,
                outOfMemory: gp,
                spent: !0
              };
              if (await pp.sleep(Tp), Zp++, await pp.retry()) return {
                recovered: !0,
                tries: Zp,
                outOfMemory: gp,
                spent: !1
              }
            }
            return gp ||= pp.outOfMemory(), {
              recovered: !1,
              tries: Zp,
              outOfMemory: gp,
              spent: !1
            }
          }({
            sleep: pp => (0, bg.d)(pp),
            outOfMemory: () => (0, TZ.c)((0, Qo.j)()),
            retryable: Qo.K,
            stepDownMemory: () => "instantiate" !== (0, Qo.n)() || !Ob() || (0, GZ.v)() ? "none" : "halve" === (0, GZ.t)() ? "halved" : "spent",
            retry: JO.e
          });
          Wp = op.outOfMemory, cp = op.spent;
          const {
            tries: gp,
            recovered: Zp
          } = op, Tp = Zp ? pp : (0, Qo.f)();
          (0, uZ.reportLoadRecovery)({
            step: "load",
            stage: wp,
            oom: Wp,
            outcome: Zp ? "recovered" : "gaveUp",
            tries: gp,
            detail: Tp
          })
        }
        Rp ??= performance.now();
        const Pp = Ba;
        if (!(0, Qo.N)()) {
          (0, Qo.M)() && "compile" !== wp && "instantiate" !== wp && Qp.n.setItem(kD, !0);
          const pp = (0, Qo.n)();
          if (Gp("instantiate" === pp || null === pp ? `instantiate_${Xp((0,Qo.j)())}` : pp), "call" === pp) Tj({
            site: rZ.B,
            error: (0, Qo.j)(),
            header: null
          }, Pp);
          else {
            const op = null !== pp && void 0 !== pp ? pp : "instantiate",
              gp = () => {
                (0, uZ.showUnsupported)((0, Wo.t)(op), ZD.g[op], (0, Qo.f)())
              },
              Zp = "compile" === wp || "instantiate" === wp ? wp : pp;
            if ("compile" === Zp || "instantiate" === Zp) {
              const pp = Wp || (0, TZ.c)((0, Qo.j)());
              if (MI && (pp && Ob() ? !cp && "spent" !== (0, GZ.t)(Date.now(), !0) : (0, pg.h)())) {
                const op = (0, Qo.f)();
                return (0, uZ.reportLoadReload)((0, Wo.t)(Zp), ZD.g[Zp], op), zb(`the wasm client ${pp?"ran out of memory to":"did not"} ${Zp} here (${op})`), null
              }(0, uZ.showUnsupported)(pp ? "memory" : (0, Wo.t)(Zp), ZD.g[Zp], (0, Qo.f)())
            } else if ("fetch" === op) {
              const pp = [vp.url().href, Ko.g.url().href];
              await Aj({
                site: mD,
                error: (0, Qo.f)(),
                urls: pp
              }, (() => {
                gp()
              }))
            } else gp()
          }
          return null
        }
        0 === xI && (0, ho.N)(vp.url()) && (0, uZ.reportUnstreamedCoreLoad)();
        const Hp = (0, Qo.y)();
        let xp, Ep = Pp;
        np("core");
        try {
          Ep = {
            ...Pp,
            wasm: Hp.lb()
          };
          const {
            yb: pp
          } = vp.bindings, op = pp.ZY();
          if (op !== oZ.A) return Gp("core_other"), Tj({
            site: rZ.c,
            error: `core ABI ${op}, page ABI ${oZ.A}`,
            header: null
          }, Ep), null;
          const [gp, Zp] = (0, oZ.Ce)();
          xp = new pp(gp, Zp), PI = xp
        } catch (Yo) {
          return Gp(`core_${Xp(Yo)}`), Tj({
            site: rZ.c,
            error: Yo,
            header: null
          }, Ep), null
        }
        Gp("ok"), Ba = Ep, Ia = vp.bindings;
        const hp = new rZ.j(xp, Qo.o, {
          onCrash: pp => {
            var op;
            null === (op = ZI) || void 0 === op || op.crashed(pp),
              function(pp, op, gp, Zp) {
                if ("webgpu" !== op || (0, sO.g)()) return !1;
                const Tp = function(pp) {
                  if (pp.site === rZ.g && (0, CZ.H)(pp.error)) return "frames_refused";
                  return pp.site === MD && (0, CZ.L)(pp.error) ? "start_failed" : null
                }(pp);
                if (null === Tp) return !1;
                if (null !== (0, CZ.sb)(Tp, Zp, (0, UZ.c)(pp.error))) return (0, uZ.countRenderLost)(Tp, pp.error, YB), !1;
                return dg.O.reloaded(null, !1), (0, uZ.reportRenderReload)("webgpu", "start_failed" === Tp ? 0 : 1, gp, {
                  cause: Tp,
                  error: pp.error,
                  context: YB,
                  session: lj(null)
                }), Ab(), !0
              }(pp, jp, Ep, qp) || Tj(pp, Ep)
          },
          onNetEvent: Sb,
          onReconnectGrace: tl,
          onJoinPreloadEnded: hl,
          onCoreErrors: (pp, op) => {
            var gp, Zp;
            pp.some((pp => {
              let {
                code: op
              } = pp;
              return op === oZ.L.RenderDeviceLost
            })) && ((0, sO.I)(), (0, Vg.d)(), JI.deviceLost(), "webgpu" === jp && ((0, UZ.g)(xB), dg.O.lost())), null === (gp = ZI) || void 0 === gp || gp.coreErrors(pp);
            const Tp = () => {
              (0, uZ.reportCoreErrors)(pp, op, Ep, ((pp, op) => {
                var gp, Zp, Tp;
                return pp === oZ.L.EnvUnknownSky ? (0, uZ.unknownSkyWords)(Zg.d.get("skyBox")) : pp === oZ.L.RenderDeviceLost ? (0, uZ.deviceLossWords)(op, YB.boundAtMs) : (0, wg.p)(null === (gp = xB) || void 0 === gp ? void 0 : gp.TY(pp, op), null !== (Zp = null === (Tp = Ha) || void 0 === Tp ? void 0 : Tp.implInJoinedGame()) && void 0 !== Zp ? Zp : null)
              }))
            };
            pp.some((pp => {
              let {
                code: op
              } = pp;
              return op === oZ.L.EnvUnknownSky
            })) ? queueMicrotask(Tp) : Tp(), null === (Zp = Ha) || void 0 === Zp || Zp.coreErrors(pp)
          },
          onRenderReload: (pp, op, gp) => {
            ! function(pp, op, gp, Zp, Tp, zp) {
              var Op;
              if ((0, sO.g)()) return;
              const Dp = op === oZ.nd.WEBGPU,
                ap = Zp === oZ.nd.PIPELINE_FAILED ? "pipeline_failed" : "lost",
                Bp = Zp === oZ.nd.RESTORE_LOST,
                Ip = Dp && (0, dg.s)(YB.adapter, gp, "lost" === ap, Bp),
                lp = (0, UZ.l)(xB);
              null === (Op = ZI) || void 0 === Op || Op.reload(Dp, gp, ap, null === lp || void 0 === lp ? void 0 : lp.message);
              const jp = Dp ? (0, CZ.sb)(ap, Tp, lp) : null;
              if (null !== jp) {
                (0, uZ.countRenderLost)(ap, lp, YB);
                const op = void 0 === lp ? "" : ` (${lp.message})`;
                return void pp.crash(uZ.RENDER_RELOAD_SITE, new Error(`${(0,uZ.renderReloadMessage)("webgpu",ap,gp)} and ${jp}${op}`))
              }
              const qp = Dp ? "webgpu" : "webgl1" === zp ? "webgl1" : "webgl";
              "lost" === ap && (0, sO.I)();
              if (!Dp) {
                if (LI.gaveUp(), !(0, pg.h)()) {
                  (0, uZ.countRenderLost)(ap, lp, YB);
                  const op = void 0 === lp ? "" : ` (${lp.message})`;
                  return void pp.crash(uZ.RENDER_RELOAD_SITE, new uZ.GraphicsLostError(`${(0,uZ.renderReloadMessage)(qp,ap,gp)} and ${pg.e}${op}`))
                }
                console.warn(`${LD} the GL render device's recovery gave up: the tab reloads once more onto the wasm client`)
              }(0, uZ.reportRenderReload)(qp, gp, Ba, {
                from: "game",
                cause: ap,
                restoreLost: Bp,
                adapterRemembered: Ip,
                error: lp,
                context: YB,
                session: lj(pp.sunShadowsHeld())
              }), (0, sO.y)();
              const Cp = (0, bp.f)();
              let ip = !1;
              const Up = () => {
                ip || (ip = !0, Dp && "lost" !== ap ? Ab() : kI.reload(Ab, Dp))
              };
              let rp = null;
              const dp = (0, bp.s)((() => {
                null !== rp && clearTimeout(rp), Cp ? setTimeout(Up, Fb) : Up()
              }));
              !ip && Cp && (rp = setTimeout((() => {
                dp(), Up()
              }), Rb))
            }(hp, pp, op, gp, qp, jp)
          },
          onEnvEvent: pp => {
            var op;
            pp.kind === oZ.ab.SkyImages ? null === (op = Wa) || void 0 === op || op.onEvent(pp.payload) : pp.kind === oZ.ab.EnvLighting && (ca = 1 === pp.payload[0])
          },
          onImages: pp => {
            var op;
            null === (op = Ga) || void 0 === op || op.onEvent(pp)
          },
          onModelRequest: pp => {
            var op;
            null === (op = na) || void 0 === op || op.request(pp)
          },
          onModelTaken: (pp, op) => {
            var gp;
            null === (gp = na) || void 0 === gp || gp.taken(pp, op)
          },
          onTerrainTexturesWanted: () => {
            queueMicrotask((() => {
              ! function(pp, op) {
                const gp = Da;
                if (null === gp || pp.isStopped) return;
                gp.restore((pp => {
                  (0, uZ.reportTerrainTextureFailure)(pp, op)
                })).then((op => {
                  !1 !== op || pp.isStopped ? !0 === op && console.info(`${LD} terrain textures handed over again after the renderer lost them`) : console.warn(`${LD} the terrain textures couldn't be handed over again: the terrain draws blank`)
                }))
              }(hp, Ep)
            }))
          },
          onKeepAlive: pp => {
            const op = null === bB ? void 0 : jB.get(bB);
            void 0 !== op && nz(op, pp)
          },
          onSends: () => {
            ! function(pp) {
              const op = performance.now();
              if (pp.forEachNetOut(fb), Eb(pp), (0, rZ.T)(pp, {
                  worldgen: Va,
                  mesh: Fa
                }), null !== oI) try {
                oI.sendsWent(pp, op, performance.now())
              } catch (Yo) {
                vb(Yo)
              }
            }(hp)
          }
        }, "webgpu" === jp);
        if (Ta = hp, null === (zp = Hg.wasmNetReady) || void 0 === zp || zp.call(Hg, (() => hp.isStopped ? 0 : hp.netKeptFrames)), null !== pp) {
          hp.setAntiCheatProbes(vD(Qo.o, pp.checks)), pp.watchHeld(RD.CoreFrame, (() => hp.frame)), pp.watchHeld(RD.GlueFrame, (() => xp.frame));
          const op = function(pp, op) {
            const gp = new SD(op);
            let Zp = !1;
            gp.Ll(pp.Ll());
            const Tp = (0, kz._)((() => {
              gp.Ll(pp.Ll())
            }), FD);
            let zp = 6 * (0, kz.Q)() | 0;
            const Op = () => {
              ++zp < 6 || (zp = 0, pp.checks.stackCheck() && (Zp = !0))
            };
            (0, qD.i)(Op);
            const Dp = () => {
              const op = pp.checkPadCall();
              0 !== op && gp.setFlags(op)
            };
            return (0, jD.i)(Dp), {
              onSend: Op,
              beforeFrame: () => {
                Zp && gp.originStackHit() && (Zp = !1)
              },
              onEvent: op => {
                const Zp = pp.checkEvent(op);
                gp.value(oZ.i.ProbeUsedProp, pp.usedProp()), 0 !== Zp && gp.setFlags(Zp)
              },
              stop: () => {
                (0, kz.cb)(Tp), (0, qD.f)(Op), (0, jD.e)(Dp)
              }
            }
          }(pp, ((pp, op, gp) => {
            let Zp = !1;
            return Uj(hp, (() => {
              Zp = hp.rings.input.writeRecord(oZ.Cb.AntiCheat, pp, op, gp, 0)
            })), Zp
          }));
          hp.isStopped ? op.stop() : ka = op
        }
        eD = (pp, op, gp) => hp.rings.cmd.writeCmd(pp, op, gp), fD = pp => hp.rings.cmd.growForCmd(pp), zB = !1, ab(), (0, po.z)(hp, {
          core: xp,
          memory: Qo.o,
          staleOr: (pp, op, gp, Zp) => Aj({
            site: pp,
            error: op
          }, gp, Zp),
          reportReplayFault: (pp, op) => {
            (0, uZ.reportReplayFault)(pp, op, Ba)
          },
          reportCameraFault: pp => {
            (0, uZ.reportCameraDirectorFault)(pp, Ba)
          },
          audio: aa,
          options: Zg.d,
          onNetEvent: Sb,
          sessionInfo: pp => {
            var op;
            return (null === (op = rB) || void 0 === op ? void 0 : op.conn) === pp ? rB.info : null
          },
          onEventOverflow: dl,
          replayShaderPack: pp => {
            var op;
            null === (op = Ha) || void 0 === op || op.replay(pp)
          },
          hasPackModel: pp => {
            var op, gp;
            return null !== (null !== (op = null === (gp = Bb()) || void 0 === gp ? void 0 : gp.modelUrl(pp)) && void 0 !== op ? op : null)
          },
          connectionSuspended: () => {
            var pp, op;
            return null !== (pp = null === (op = vB) || void 0 === op ? void 0 : op.resume.isResuming()) && void 0 !== pp && pp
          },
          beforeWrite: () => (!pB && hp.rings.net.cursor > 0 && Jb(hp, !1, "all"), !hp.isStopped),
          beforeOp: () => (!pB && hp.netWrittenSinceFrame > 0 && Jb(hp, !1, "budget"), !hp.isStopped)
        }), (0, Np.K)({
          lockPointer: () => {
            if (!eT(rp)) return !1;
            try {
              Promise.resolve(rp.requestPointerLock()).catch((() => {}))
            } catch {
              return !1
            }
            return !0
          },
          unlockPointer: () => {
            (0, mo.b)()
          },
          leaveGame: () => {
            rl()
          },
          canvas: () => rp
        }), Ma = (0, Np.z)((() => {
          var pp;
          const op = (0, po.h)();
          null === (pp = (0, po.t)()) || void 0 === pp || pp.followCursorAim(!0 === (null === op || void 0 === op ? void 0 : op.isSessionLive) ? op : null)
        })), BB && hp.setUiPrefs(BB);
        IB && hp.setEnvPrefs(IB);
        lB && hp.setLookPrefs(lB);
        const tp = mO ? WO(mO.preventMovement) : null;
        tp && Ll(tp);
        const ep = (0, GZ.m)(),
          fp = (0, GZ.g)(hp, ep);
        Ja = ep.basis, (0, gT.g)((0, hZ.e)(null === fp ? null : (0, cZ.m)(fp), (0, hZ.j)())), sa = fp;
        const Kp = eo();
        let oo = 1 / 0,
          go = !0,
          Zo = ep.shedFootprintBytes;
        const To = new hz.e(Kp, (() => xp.tb()), (pp => {
          hp.crash(rZ.u, pp)
        }));
        Aa = To, ya = To, (0, eZ.j)(qj), null !== fp && To.setCeiling(Math.min((0, hz.n)(fp), oo, (0, GZ.p)()));
        if (go) {
          To.setShed((pp => {
            const op = hp.shedMemory("joinReserve" !== pp && "gcPressure" !== pp);
            return null !== op && (null === sa || op < sa) && (sa = op, (0, gT.g)((0, hZ.e)((0, cZ.m)(op), (0, hZ.j)()))), op
          }), ((pp, op, gp) => {
            1 === op ? (0, uZ.reportMemoryShed)(pp, gp, Ba) : console.warn(`${LD} wasm memory: shed again (${pp}): shed ${op}`, gp.wasmMemoryShed)
          }), (() => hp.addDistanceInUse()));
          const pp = (0, CZ.cb)(Hp),
            op = new tO.b(Zo, {
              storedChunks: () => xp.aY(),
              gpuBytes: () => {
                var op;
                return null !== (op = null === pp || void 0 === pp ? void 0 : pp.bY()) && void 0 !== op ? op : 0
              },
              jsHeapBytes: tO.j,
              jsHeapFloorBytes: (0, tO.h)((0, NZ.c)())
            });
          To.setFootprint(op),
            function(pp) {
              lO = pp, bO = null
            }({
              footprint: () => {
                var pp, gp;
                return null !== (pp = null === (gp = op.last()) || void 0 === gp ? void 0 : gp.totalBytes) && void 0 !== pp ? pp : null
              },
              sheds: () => To.shedCount
            }), (0, pT.e)("wasm", To, gj)
        }
        window.addEventListener("pagehide", ij), document.addEventListener("visibilitychange", Xb), window.addEventListener("pagehide", mb), window.addEventListener("pagehide", yb), window.addEventListener("pagehide", sb), !1;
        const [zo, Oo] = (0, QZ.f)(), Do = qO();
        aI = (0, hZ.n)((pp => {
          const op = (0, hZ.s)(pp, (0, hZ.j)());
          Do.setTarget(op);
          const gp = (0, BO.i)(op, Do.distanceCeiling());
          return hp.setChunkAddDistance(gp.horizontal, gp.vertical)
        }), {
          horizontal: zo,
          vertical: Oo
        }), hp.setAmbientOcclusion(!0 !== Qp.j.getItem("disableAmbientOcclusion")), hp.setPoseLod(!0 !== Qp.j.getItem(Yp.R)), hp.setReleaseHiddenDayNight(function(pp, op) {
          return "ios" === pp || "rust_webgl1" === op
        }((0, fZ.pageOperatingSystem)(), (0, sO.R)())), hp.setDebugLog(oZ.S.Look, !0), hp.setDebugLog(oZ.S.CameraSet, !0), (0, fO.startLookDebug)("wasm", {
          look: () => hp.takeDebugLog(oZ.S.Look),
          cameraSets: () => hp.takeDebugLog(oZ.S.CameraSet)
        }), (0, kT.o)("remesh") && (hp.setDebugLog(oZ.S.Remesh, !0), ao = () => hp.takeDebugLog(oZ.S.Remesh), gD = new oD((0, KO.m)(), ao));
        var ao;
        const Bo = function(pp, op, gp, Zp) {
          const Tp = new Cz,
            zp = pp => Qp.j.getItem(pp);
          Tp.sync(zp, op), (0, Sg.L)();
          const Op = (0, ap.f)("customBindingsChanged", (() => {
            Tp.sync(zp, op)
          }));
          (0, IT.l)(op);
          const Dp = new Set,
            Bp = (0, Np.z)((() => {
              var pp;
              Dp.size > 0 && (0, lT.n)() && !0 === (null === (pp = (0, po.h)()) || void 0 === pp ? void 0 : pp.localPlayerAlive()) && ap.e.Zl("usedKeyboard")
            })),
            Ip = Oz.c.heldSizer((() => (0, ug.j)(pp))),
            lp = Tz(pp, op, {
              prevents: pp => Tp.prevents(pp) && !(0, lT.H)(),
              keyPressed: pp => {
                Tp.moves(pp) && (Dp.add(pp), (0, lT.n)() ? ap.e.Zl("usedKeyboard") : aT.h && (0, Fo.h)(Fo.b.get("gameState")) && !(0, lT.v)() && ap.e.Zl(Cp.C))
              },
              keyReleased: pp => {
                Dp.delete(pp)
              },
              keysReleased: () => {
                Dp.clear()
              },
              resized: () => {
                Uz.k.measure(pp.getBoundingClientRect()), (0, Dz.n)()
              },
              sizeCanvas: Ip,
              watchRenderScale: op => {
                const gp = (0, ug.n)(pp, op),
                  Zp = Oz.c.onRelease(op),
                  Tp = zz.b.onRelease(op);
                return () => {
                  gp(), Zp(), Tp()
                }
              },
              coverHeld: () => zz.b.isHeld(),
              touchStarting: () => {
                Uz.k.measure(pp.getBoundingClientRect())
              },
              viewShown: gp,
              touchUiShown: () => Fo.b.get("isTouchScreen"),
              ctrlCombosAreGames: lT.n,
              inspect: (pp, op, gp) => {
                Tp.checks(op, gp) && Zp(pp)
              },
              canLock: () => eT(pp)
            }),
            bp = (0, JZ.d)(op);
          return () => {
            Op(), Bp(), (0, IT.l)(null), bp(), lp()
          }
        }(rp, ((pp, op, gp, Zp, Tp) => {
          Uj(hp, (() => {
            hp.rings.input.writeRecord(pp, op, gp, Zp, Tp)
          })), !oB && (0, Rz.h)(pp, Tp) && (0, Rz.e)((() => {
            Ta !== hp || GI || hp.isStopped || !tb() || Jb(hp, !1, "budget", !1)
          }))
        }), (() => nI), (pp => {
          var op;
          null === (op = ka) || void 0 === op || op.onEvent(pp)
        }));
        if (hp.isStopped) return Bo(), null;
        da = Bo;
        const Io = () => !hp.isStopped && !cI;
        if (hp.isStopped) return null;
        HI = (0, Qo.T)((() => {
          "call" === (0, Qo.n)() && hp.crash(rZ.B, (0, Qo.j)())
        }));
        const bo = (0, rZ.X)(hp.rings.worker, (() => {
          Jb(hp, !1, document.hidden ? "all" : "budget")
        }));
        Va = function(pp, op, gp) {
          return rj().then((pp => {
            let {
              prefetchWorldgenWorker: op
            } = pp;
            op()
          }), (() => {})), new BD({
            module: (0, Qo.q)(),
            decodeSettings: pp => {
              const op = (0, po.t)();
              if (null === op) throw new Error("no game code to decode the world-gen seed with");
              return op.decodeMapSettings(pp)
            },
            loadWorker: dj,
            onMapWithoutWorldgen: () => {
              Vj((pp => {
                let {
                  stopWorldgenWorkerPrefetch: op
                } = pp;
                op()
              }))
            },
            onLoadFailed: pp => {
              (0, uZ.reportWorldgenLoadFailure)(pp, Ba)
            },
            onWorkerLost: (pp, op) => {
              !async function(pp, op, gp) {
                const Zp = pp === OD || pp.startsWith(DD);
                if (!Zp || op) return void gp.bl(Zp);
                const Tp = () => {
                  gp.bl(!0)
                };
                let zp;
                try {
                  zp = await gp.scriptUrl()
                } catch {
                  return void Tp()
                }
                await gp.staleOr({
                  site: rZ.L,
                  error: new Error(`a world-gen worker's load failed (${pp}): ${zp}`),
                  urls: [zp]
                }, Tp)
              }(pp, op, {
                scriptUrl: async () => {
                  const {
                    worldgenWorkerScriptUrl: pp
                  } = await rj();
                  return pp()
                },
                staleOr: (pp, op) => Aj(pp, op, {
                  stillWanted: gp
                }),
                bl: op => {
                  (0, uZ.reportWorldgenWorkerLost)(pp, op, Ba, {
                    build: (0, sz.j)(),
                    ageMs: (0, tZ.E)()
                  })
                }
              })
            },
            onStartTimeout: pp => {
              (0, uZ.reportWorkerStartTimeout)(rZ.L, pp, Ba)
            },
            onGaveUp: pp => {
              (0, uZ.reportWorldgenGaveUp)(pp, Ba)
            },
            onMemoryStats: pp => {
              var op;
              null === (op = Aa) || void 0 === op || op.noteWorldgen(pp)
            },
            onMemoryGone: () => {
              var pp;
              null === (pp = Aa) || void 0 === pp || pp.worldgenGone()
            },
            write: (gp, Zp, Tp, zp, Op) => {
              Uj(pp, (() => {
                pp.rings.worker.writeWorkerRecord(gp, Zp, Tp, 0, zp, Op) || pp.crash(rZ.L, `a world-gen record of kind ${Zp} did not fit the worker-in ring`)
              })), op()
            }
          })
        }(hp, bo, Io), Fa = function(pp, op) {
          return new xz({
            module: (0, Qo.q)(),
            loadWorkers: async () => {
              const [{
                createMeshWorker: pp
              }, op] = await Promise.all([gp.e(55).then((() => gp(55618))), Promise.resolve().then((() => gp(106))).then((pp => {
                let {
                  isMobile: op
                } = pp;
                return op()
              }), (() => !1))]);
              return {
                create: pp,
                count: (0, qg.d)(op),
                maxKeptLightStates: op || (0, jg.p)() ? 1 : void 0
              }
            },
            write: (gp, Zp, Tp, zp, Op, Dp) => {
              (0, Dz.l)(), Uj(pp, (() => {
                pp.rings.worker.writeWorkerRecord(gp, Zp, Tp, zp, Op, Dp) || pp.crash(rZ.w, `a meshing record of kind ${Zp} did not fit the worker-in ring`)
              })), op()
            },
            onWorkerLost: pp => {
              (0, uZ.reportWorkerLost)(rZ.w, pp, Ba)
            },
            onLightFault: (pp, op) => {
              (0, uZ.reportLightFault)(pp, op, Ba)
            },
            onStartTimeout: pp => {
              (0, uZ.reportWorkerStartTimeout)(rZ.w, pp, Ba)
            },
            onMemoryStats: (pp, op) => {
              var gp;
              null === (gp = Aa) || void 0 === gp || gp.noteMeshWorker(pp, op)
            },
            onMemoryGone: pp => {
              var op;
              null === (op = Aa) || void 0 === op || op.meshWorkerGone(pp)
            },
            fail: (op, gp) => {
              const Zp = () => {
                pp.crash(rZ.w, void 0 === gp ? op : new Error(op, {
                  cause: gp
                }))
              };
              void 0 !== gp ? Aj({
                site: rZ.w,
                error: gp
              }, Zp) : Zp()
            }
          })
        }(hp, bo), vl();
        const jo = (0, aO.s)(Ig.clientSideServerUrls.staticUrl, {
            onTableFailed: pp => {
              Aj({
                site: uZ.MODEL_FEED_SITE,
                error: pp
              }, (() => {}), {
                stillWanted: Io
              })
            },
            packUrl: pp => {
              var op, gp;
              return null !== (op = null === (gp = Bb()) || void 0 === gp ? void 0 : gp.modelUrl(pp)) && void 0 !== op ? op : null
            }
          }),
          qo = function(pp, op, gp) {
            const Zp = gp => {
              var Zp, Tp;
              return null !== (Zp = null === (Tp = op()) || void 0 === Tp ? void 0 : Tp.drawnUrl(gp)) && void 0 !== Zp ? Zp : pp.url(gp)
            };
            return (0, OO.j)((0, ez.n)(Zp), gp)
          }(jo, (() => na), Bb),
          Co = Do.sessionPace(),
          io = new ez.g(qo, (pp => {
            console.warn(`${LD} image ${pp.key.kind}:${pp.key.index}:${pp.key.word} failed`, pp.error)
          }), {
            pace: Co
          });
        Ga = io, wa = new ZO(hp, qo, ((pp, op) => {
          void 0 === op ? console.warn(`${LD} ${pp}`) : lb(pp, op)
        }));
        const Uo = new zO.h(jo, function(pp, op) {
          let Zp = !1,
            Tp = null,
            zp = null;
          const Op = {
              onUnavailable: (gp, Zp) => {
                zp ??= Aj({
                  site: uZ.MODEL_POOL_SITE,
                  error: gp,
                  urls: Zp
                }, (() => {
                  (0, uZ.reportModelPoolFailure)(gp, pp)
                }), {
                  stillWanted: op
                })
              },
              onWorkerLost: op => {
                (0, uZ.reportWorkerLost)(uZ.MODEL_POOL_SITE, op, pp)
              },
              onModuleRetry: (op, gp) => {
                (0, uZ.reportModelsModuleRetry)(op, gp, pp)
              }
            },
            Dp = gp.e(57).then((() => gp(55620))).then((pp => {
              let {
                pageModelPool: op
              } = pp;
              if (Zp) return null;
              const gp = op(Op);
              return Tp = gp.unlisten, Xa = gp.pool, vl(), gp.pool
            }), (pp => (Zp || Op.onUnavailable(pp, void 0), null)));
          return ma = () => {
            var pp;
            Zp = !0, null === (pp = Tp) || void 0 === pp || pp(), Xa = null
          }, (pp, op) => Dp.then((gp => {
            var Zp;
            return null !== (Zp = null === gp || void 0 === gp ? void 0 : gp.build(pp, op)) && void 0 !== Zp ? Zp : (0, CO.k)(pp, "the model workers did not load")
          })).then((pp => null !== zp && (0, CO.f)(pp) ? zp.then((() => pp)) : pp))
        }(Ep, Io), (pp => {
          pp.startup ? (pj(), Aj({
            site: uZ.MODEL_FEED_SITE,
            error: pp.error,
            urls: "" === pp.url ? void 0 : [pp.url]
          }, (() => {
            (0, uZ.reportModelFailure)(pp, Ep)
          }))) : (0, uZ.reportModelFailure)(pp, Ep)
        }), {
          pace: Co,
          onWritten: (pp, op) => {
            io.glbWritten(pp, op)
          },
          onTaken: (pp, op) => {
            io.glbTaken(pp, op)
          },
          onPackFileFailed: (pp, op) => {
            console.warn(`${LD} the texture pack's model file ${pp} failed: the shipped one loads`, op)
          }
        });
        na = Uo;
        const ro = new pO.h(hp);
        Da = ro, ro.swap((pp => {
          const op = () => {
            (0, uZ.reportTerrainTextureFailure)(pp, Ep)
          };
          if (BI) return void op();
          const gp = () => !BI,
            Zp = null === pp.url ? void 0 : [pp.url];
          Aj({
            site: rZ.H,
            error: pp.error,
            urls: Zp
          }, op, {
            stillWanted: gp
          })
        })).then((pp => {
          null !== pp && (pp || hp.isStopped || console.warn(`${LD} the core refused the terrain textures: terrain draws untextured`), Qa(hp))
        }));
        const Vo = new Ng(hp, ((pp, op) => {
          console.warn(`${LD} ${pp}`, ...void 0 === op ? [] : [op])
        }));
        Vo.feed(), null !== jp && function(pp, op, Zp, Tp, zp, Op) {
          let Dp = null,
            Bp = null,
            Ip = !1;
          const lp = {
            textures: null,
            stop: () => {
              var pp, op;
              Ip = !0, null === (pp = Bp) || void 0 === pp || pp(), null === (op = Dp) || void 0 === op || op(), DO.b.setSettled(null), null !== Ia && ol.clear(Ia)
            }
          };
          Oa = lp, Bp = bb().follow((Bp => {
            null !== Bp && Promise.all([gp.e(285), gp.e(60)]).then((() => gp(55592))).then((gp => {
              let {
                PackTextures: bp
              } = gp;
              if (Ip || pp.isStopped) return;
              const jp = new bp({
                feed: Bp,
                terrain: op,
                backend: Zp,
                stopped: () => pp.isStopped,
                landed: () => {
                  Qa(pp)
                },
                packSwapped: () => {
                  (0, OO.f)(Tp), Op.feed((() => async function(pp) {
                    const op = null === pp ? null : await pp.averageColours;
                    return null === op ? pZ() : Kg(op)
                  }(jp.assets))), (0, TO.h)(jp.files()), zp.refresh().then((pp => {
                    null !== pp && console.info(`${LD} texture pack models: ${pp.resent} of ${pp.delivered} files written again, ${pp.refetched} refetched`)
                  }))
                },
                settled: (pp, op, gp) => {
                  var Zp;
                  (DO.b.setSettled({
                    state: pp,
                    files: op
                  }), function(pp, op, gp) {
                    const Zp = null === pp.gameSource && (0, YZ.e)(pp.pack);
                    if (null === op) return;
                    const Tp = (0, HZ.j)(op.error),
                      zp = Zp ? "settings" : op.source;
                    ap.e.Zl(HZ.c, {
                      failure: Tp,
                      source: zp,
                      pack: xZ(pp)
                    }), (0, uZ.reportTexturePackKeptOut)(zp, Tp, op.error, gp)
                  }(pp, gp, Ba), null === gp) && function(pp) {
                    const op = Ia;
                    null !== op && ol.apply(op, pp).then((op => {
                      op && pp && console.info(`${LD} the texture pack's animations are in (${Object.keys(pp).length} files)`)
                    }))
                  }(null === (Zp = pp.pack) || void 0 === Zp ? void 0 : Zp.animations)
                },
                settling: () => {
                  DO.b.setSettled(null)
                },
                warn: lb,
                maxTextureSize: () => Promise.resolve((0, CZ.Kb)(document.createElement("canvas")))
              });
              lp.textures = jp, Dp = jp.start()
            }), (pp => {
              console.warn(`${LD} the texture pack's terrain didn't load: the built atlas stays`, pp)
            }))
          }))
        }(hp, ro, jp, io, Uo, Vo);
        const vo = () => {
            hp.setTextureLayers("")
          },
          Ao = pp => {
            (Bg ??= gp.e(75).then((() => gp(55622))).then((pp => {
              let {
                TEXTURE_NAMES: op
              } = pp;
              return op
            }), (pp => {
              throw Bg = null, pp
            })), Bg).then((pp => {
              hp.setTextureLayers(pp) || hp.isStopped || (console.warn(`${LD} the core refused the texture names: textured Boxes draw textureNotFound`), vo())
            }), (op => {
              if (hp.isStopped) return;
              const [gp, ...Zp] = pp;
              void 0 === gp ? Aj({
                site: uZ.TEXTURE_NAMES_SITE,
                error: op
              }, (() => {
                console.warn(`${LD} the texture names didn't load, so textured Boxes draw textureNotFound`, op), vo()
              }), {
                stillWanted: Io
              }) : setTimeout((() => {
                Ao(Zp)
              }), gp)
            }))
          };
        if (Ao(ED), null !== jp && !await async function(pp, op, gp, Zp, Tp, zp) {
            var Op;
            const Dp = (0, CZ.cb)(gp);
            if (null === Dp) return pp.crash(MD, new Error(`this ${Zp} build has no openRenderer`)), !1;
            let ap;
            xB = Dp;
            try {
              var Bp, Ip, lp, bp;
              const Op = null !== (Bp = null === (Ip = ga) || void 0 === Ip ? void 0 : Ip.pagePreviews()) && void 0 !== Bp ? Bp : null,
                jp = null !== (lp = null === (bp = ga) || void 0 === bp ? void 0 : bp.previewModule(gp)) && void 0 !== lp ? lp : null;
              if (null === Op || null === jp) {
                null === Op || void 0 === Op || Op.endSession(!1), ap = (0, ug.d)().sampleCount, await (0, CZ.i)(op, Dp, zp, Db, ap, await Tp), rg.b.noteOpened();
                const pp = (0, CZ.A)(gp);
                null === pp && console.warn(`${LD} this ${Zp} build has no image registry: sky and model images won't show`), (0, Nz.e)(pp)
              } else {
                (0, sO.g)() && await (0, Ro.m)();
                const gp = (0, sO.U)();
                if (null !== gp) {
                  const op = (0, UZ.l)(Dp),
                    Zp = `${gp.why}${void 0===op?"":` (${op.message})`}`;
                  return pp.crash(uZ.RENDER_RELOAD_SITE, gp.webgpu ? new Error(Zp) : new uZ.GraphicsLostError(Zp)), !1
                }
                ap = await Op.bindSession(jp, op, (async pp => (0, CZ.M)(Dp, MD, zp, pp, Db, await Tp)))
              }
            } catch (Yo) {
              return function(pp) {
                if (!MI || !(0, iZ.n)(pp) || (0, sO.g)()) return !1;
                if (!(0, pg.h)()) return pg.o && (pp.message += Zb), !1;
                return (0, pg.w)(), (0, uZ.reportGlOpenReload)(pp.message), Tb(), zb(`the renderer couldn't open (${pp.message})`), !0
              }(Yo) || pp.crash(MD, Yo), !1
            }(function(pp, op) {
              const gp = pp,
                {
                  requestCapture: Zp,
                  takeCapture: Tp
                } = gp;
              if ("function" !== typeof Zp || "function" !== typeof Tp) return;
              const zp = {
                request() {
                  Zp.call(gp, op)
                },
                take() {
                  var pp;
                  return null !== (pp = Tp.call(gp)) && void 0 !== pp ? pp : null
                }
              };
              window[uO] = zp
            })(op, ap), NB = ap, HB = !0;
            const jp = performance.now();
            return YB.boundAtMs = null !== (Op = (0, sO.W)()) && void 0 !== Op ? Op : jp, YB.indirectHangs = (0, sO.L)(), YB.restoresSkipped = (0, sO.Y)(), console.info(`${LD} ${Zp} renderer bound at ${Math.round(jp)} ms`), !pp.isStopped
          }(hp, xp, Hp, jp, ip, dp)) return null;
        null !== jp && null !== Vp && (gI = new QT(Vp, dp !== rp, {
          runMid: pp => GI || oB ? oZ.Zb.Refused : hp.renderMid(pp),
          midRefusal: pp => GI || oB ? ta : hp.midRefusal(pp),
          inGame: () => nI && hb() && Vb()
        }));
        if (null !== jp) {
          var yo, so, Jo;
          (0, fo.u)(jp);
          const pp = function(pp, op, gp) {
            return {
              canvas: op,
              maxTextureSize: RO,
              Rl: gp,
              resize: (pp, op, gp) => {
                (0, IT.u)(oZ.Cb.Resize, 0, pp / gp, op / gp, (0, IT.h)(gp))
              },
              restoreSize: () => {
                const op = (0, ug.j)(pp);
                null !== op && (0, IT.u)(oZ.Cb.Resize, 0, op.cssWidth, op.cssHeight, (0, IT.h)(op.renderScale))
              },
              onFrameDrawn: pp => (FO.add(pp), () => {
                FO.delete(pp)
              })
            }
          }(rp, dp, (() => !hp.isStopped && hb()));
          uB = pp, gp.e(267).then((() => gp(37887))).then((op => {
            let {
              devTools: gp
            } = op;
            hp.isStopped || gp.setHost(yO(pp))
          }), (pp => {
            console.warn(`${LD} the developer tools didn't load: no captures this session`, pp)
          }));
          const op = "webgpu" === jp && null !== (yo = null === lp || void 0 === lp || null === (so = lp.adapter) || void 0 === so ? void 0 : so.vendor) && void 0 !== yo ? yo : null;
          pI = {
            backend: jp,
            canvas: dp,
            element: rp,
            fallbackReason: null !== (Jo = null === lp || void 0 === lp ? void 0 : lp.reason) && void 0 !== Jo ? Jo : null,
            adapterVendor: op
          }, rb();
          try {
            (0, Dz.v)(jp, dp, op)
          } catch (Yo) {
            (0, Dz.z)(), console.error(`${LD} the quality steps didn't start`, Yo)
          }
        }
        const {
          storagePullBreaks: Lo,
          splitPassBreaks: ko
        } = await ip;
        ko && console.warn(`${LD} split_pass_breaks on: Windows Adreno 7xx (N-103) or ?sceneDepth=off`);
        const Mo = function(pp, op, gp) {
          var Zp;
          const Tp = null !== (Zp = null === pp || void 0 === pp ? void 0 : pp.reason) && void 0 !== Zp ? Zp : "none";
          return YO.has(Tp) ? {
            messageKey: op ? "shaderPack:failedWebGpuDisabledUntilRestart" : "shaderPack:failedNoWebGpu",
            noAdapter: !0
          } : "not_requested" === Tp && "override" === (null === pp || void 0 === pp ? void 0 : pp.source) ? {
            messageKey: "shaderPack:failedRendererOverride",
            noAdapter: !1
          } : {
            messageKey: xO.has(Tp) && !gp ? "shaderPack:failedWebGpuOff" : "shaderPack:failedNoWebGpu",
            noAdapter: !1
          }
        }(lp, (0, dg.m)(), (0, vg.e)());
        if ((0, kT.o)("webgpuloss")) {
          var no, Xo;
          const pp = {
            backend: jp,
            reason: null !== (no = null === lp || void 0 === lp ? void 0 : lp.reason) && void 0 !== no ? no : null,
            source: null !== (Xo = null === lp || void 0 === lp ? void 0 : lp.source) && void 0 !== Xo ? Xo : null,
            storagePullBreaks: Lo,
            noWebGpu: Mo.messageKey
          };
          (0, eO.d)((op => {
            op.noteWasmPick(pp)
          }))
        }
        const co = "webgpu" === jp;
        if (Ha = (0, So.f)(co ? hp : null, co && null !== (Op = null === (Dp = ga) || void 0 === Dp ? void 0 : Dp.pagePreviews().jb) && void 0 !== Op ? Op : null, Mo, lb), GI) return null;
        if (To.reserveAtJoin((0, hz.k)(null !== fp && void 0 !== fp ? fp : cZ.g)), hp.isStopped) return null;
        const Go = function() {
            const pp = (0, PO.f)();
            return null === pp ? null : new HO(pp)
          }(),
          wo = pp => {
            var op, gp;
            if (Ta === hp) {
              if (fa = performance.now(), Ka = !1, null !== Go && void 0 !== Go && Go.skips(pp, Vb())) return gB++, void requestAnimationFrame(wo);
              if (null === (op = gI) || void 0 === op || op.animationFrame(pp), null !== oI) try {
                oI.animationFrame(pp)
              } catch (Yo) {
                vb(Yo)
              }
              if (function(pp, op) {
                  return op && !GI && !oB && tb() && hb() && pp.framePaces(performance.now())
                }(hp, nI)) {
                var Zp;
                if (gB++, UI.animationFrame(fa, "paced", nI), hp.writePendingInput(), (0, Np.e)(pp, Lb), db(!1, pp), null !== oI) try {
                  oI.framePaced()
                } catch (Yo) {
                  vb(Yo)
                }
                return null === (Zp = gI) || void 0 === Zp || Zp.afterAnimationFrame(pp, "paced", fa), void requestAnimationFrame(wo)
              }
              Jb(hp, nI, "budget", !0, "animationFrame") && (UI.animationFrame(fa, hp.lastFrameKind, nI), (0, Rg.d)(hp.lastFrameKind) && hb() && (0, Np.e)(pp, Lb), db(nI && AI, pp), JI.frame(hp.lastFrameKind, nI && hb(), pp), LI.frame(hp.lastFrameKind, nI && hb()), (0, Rg.b)(hp.lastFrameKind) && dg.O.drew(), Dj(hp), To.afterFrame(), null === (gp = gI) || void 0 === gp || gp.afterAnimationFrame(pp, hp.lastFrameKind, fa), requestAnimationFrame(wo))
            }
          },
          Ho = () => {
            requestAnimationFrame(wo), hp.warmBeforeJoin((0, Jz.e)(null), rZ.q.Home)
          };
        ! function(pp, op) {
          return function(pp, op, gp) {
            return "after_answer" === gp && pp && "webgpu" !== op
          }(pp, op, Dg.c.wasm_boot_after_matchmake_v1)
        }(MI, jp) ? Ho(): (0, zg.i)(tD).then((() => {
          GI || hp.isStopped || Ho()
        }));
        0 === xI && function(pp) {
          if (pp.has("inputLog") && (0, iz.f)((pp => {
              let {
                action: op,
                down: gp,
                press: Zp
              } = pp;
              console.info(`${rz} input ${op} ${gp?"down":"up"} press ${Zp} at ${performance.now().toFixed(1)}`)
            })), pp.has("inputDump")) {
            const pp = [];
            dz = pp, Object.assign(window, {
              bloxdInputDump: () => pp.join("\n")
            })
          }
        }(new URLSearchParams(window.location.search));
        return La = function(pp) {
          let op = null;
          const gp = () => {
              null !== op && (clearInterval(op), op = null)
            },
            Zp = () => {
              document.hidden ? op ??= setInterval((() => {
                Rj(pp) || gp()
              }), QD) : gp()
            };
          return document.addEventListener("visibilitychange", Zp), Zp(), () => {
            gp(), document.removeEventListener("visibilitychange", Zp)
          }
        }(hp), hp
      })(pp).then((pp => {
        var gp;
        (op(Ba), Ca(null !== pp), null !== pp ? (Fp = performance.now(), cp("ok"), rI.reach("core_ready", performance.now())) : (Wp(), rI.done()), ba(pp), null === pp) ? null === (gp = ga) || void 0 === gp || gp.pagePreviews().endSession(null === (0, Qo.n)()): xa("booted")
      }), (pp => {
        op(Ba), Ca(!1), Wp(), rI.done(), ba(null), Tj({
          site: nD,
          error: pp,
          header: null
        }, Ba)
      }))
    }

    function pl() {
      const pp = Ia;
      null !== pp && EI().then((op => {
        let {
          pageBuiltInAnimationPack: gp
        } = op;
        gp().provide(pp)
      }), (pp => {
        console.warn(`${LD} the built-in animation pack's chunk did not load: lifeforms stay in their rest pose`, pp)
      }))
    }
    const ol = new class {
      constructor(pp) {
        this.deps = pp, this.latest = 0, this.held = null
      }
      forgetInstance() {
        this.latest++, this.held = null
      }
      apply(pp, op) {
        return this.load(pp, op, 0)
      }
      async load(pp, op, gp) {
        var Zp;
        const Tp = ++this.latest,
          zp = this.deps.compiler;
        if (void 0 === op || null === op || "object" !== typeof op || 0 === Object.keys(op).length || null === zp) return this.drop(pp), !1;
        if ((null === (Zp = this.held) || void 0 === Zp ? void 0 : Zp.module) === pp && (0, IZ.wd)(this.held.files, op)) return !1;
        try {
          const [gp, Zp] = await Promise.all([zp(), this.deps.builtIns()]);
          if (Tp !== this.latest) return !1;
          const Op = await gp(op, qZ, {
            builtIns: Zp
          });
          if (Tp !== this.latest) return !1;
          const Dp = this.call(pp, Op);
          if (void 0 === Dp) throw new jZ("the compiled animations didn't read against the built-in pack");
          return this.held = {
              module: pp,
              files: op
            },
            function(pp) {
              for (let op = 0; op + 2 < pp.length; op += 3) {
                ("error" === pp[op] ? console.error : console.warn)(`Animation for the texture pack: ${pp[op+1]}: ${pp[op+2]}`)
              }
            }(Dp), !0
        } catch (Dp) {
          var Op;
          if (Tp !== this.latest) return !1;
          this.drop(pp), 0 === gp && this.deps.warn("the texture pack's animations didn't load: lifeforms play the built-in ones", Dp);
          const Zp = (null !== (Op = this.deps.retryAfterMs) && void 0 !== Op ? Op : bZ)[gp];
          return void 0 === Zp || Dp instanceof jZ || (0, lZ.g)(pp) || setTimeout((() => {
            Tp === this.latest && this.load(pp, op, gp + 1)
          }), Zp), !1
        }
      }
      call(pp, op) {
        try {
          return pp.uH(op)
        } catch (gp) {
          throw (0, lZ.j)(pp, gp), gp
        }
      }
      clear(pp) {
        this.latest++, this.drop(pp)
      }
      drop(pp) {
        const op = this.held;
        if (this.held = null, (null === op || void 0 === op ? void 0 : op.module) === pp && !(0, lZ.g)(pp)) try {
          this.call(pp, null)
        } catch {}
      }
    }({
      compiler: OZ.b,
      builtIns: async () => {
        const {
          pageBuiltInAnimationPack: pp
        } = await EI();
        return pp().whenSet()
      },
      warn: lb
    });
    async function gl(pp, op) {
      let Zp = !1;
      await Zl({
        matchmake: async () => {
          const {
            guestJoinTarget: Tp,
            guestJoinWithPack: zp
          } = await gp.e(150).then((() => gp(55559)));
          return Zp ? Tp(pp, op, qb()) : (Zp = !0, zp(pp, op, (op => Cb(pp, op)), qb))
        },
        onFailure: pp => {
          (0, uZ.showJoinFailure)(pp, Ba)
        },
        rejoin: Fl,
        invalidateTrafficCode: Al
      })
    }
    async function Zl(pp) {
      var op;
      let {
        matchmake: gp,
        onFailure: Tp,
        rejoin: zp,
        invalidateTrafficCode: Op,
        pageReady: Dp,
        signal: ap
      } = pp;
      const Bp = () => !0 === (null === ap || void 0 === ap ? void 0 : ap.aborted);
      let Ip;
      null === (op = YI) || void 0 === op || op.cancel();
      const lp = DO.b.rejoinHold();
      CB = null, wb(), (0, KZ.h)();
      const bp = (0, tZ.gb)("wasm", jj);
      let jp = !1,
        qp = performance.now();
      try {
        if (!await ia) return {
          kind: "stopped"
        };
        if (Bp()) return {
          kind: "Qo"
        };
        hI().catch((() => {}));
        let pp = await gp();
        var ip, Up;
        if (qp = performance.now(), !Bp()) bj(null !== (ip = null === (Up = pp.target.session) || void 0 === Up ? void 0 : Up.gameNameWithVariation) && void 0 !== ip ? ip : null);
        const op = () => performance.now() - pp.matchedAt <= pp.freshMs,
          Zp = zl(pp.target).catch((() => {}));
        if (op() && !Bp() && (Ip = new Gz(pp.target, {
            signal: ap
          })), Bp()) {
          if (uI) return {
            kind: "Qo"
          }
        } else Zj();
        const Tp = performance.now();
        let Op = () => {};
        Bp() || (Op = function(pp, op) {
          wp(), pp || Jp || null !== sp && "ok" !== sp || (Jp = !0, (0, Cp.z)("wasm_boot_wait", performance.now(), `${yp}:${op()}:${(0,dp.l)()}`)), Mp++;
          let gp = !1;
          return () => {
            gp || (gp = !0, Mp--)
          }
        }(la, Eo.k), null === ap || void 0 === ap || ap.addEventListener("abort", Op, {
          once: !0
        }));
        const lp = await qa;
        if (Op(), null === ap || void 0 === ap || ap.removeEventListener("abort", Op), null === lp) return {
          kind: "stopped"
        };
        var rp;
        if (function(pp) {
            var op, gp;
            if (Vp.d.markGameEngineConstructed(), Ap) return;
            Ap = !0;
            const Zp = Math.max(pp, null !== (op = Sp) && void 0 !== op ? op : pp);
            (0, vp.h)("ready", Math.max(0, (null !== (gp = Rp) && void 0 !== gp ? gp : Zp) - Zp) / 1e3)
          }(Tp), Bp() || (null !== Rp && null !== Fp ? (0, Cp.z)("wasm_core_ready", Fp) : console.warn("[bloxd-wasm-client] a join found the core before boot marked its steps"), pp.target.session && Ra(pp.target.session.gameNameWithVariation)), await Zp, !op() && !Bp()) null === (rp = Ip) || void 0 === rp || rp.rematched(), pp = await gp(), qp = performance.now();
        if (Bp()) return {
          kind: "Qo"
        };
        const bp = await async function(pp) {
          var op, gp, Zp;
          let {
            signal: Tp,
            rejoin: zp = null,
            early: Op,
            pageReady: Dp
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (null !== Tp && void 0 !== Tp && Tp.aborted) throw new DOMException("the join was left", "AbortError");
          const ap = (Bp = LB, Ip = performance.now(), null !== Bp && Ip - Bp < Az);
          var Bp, Ip;
          LB = null;
          const lp = new AbortController,
            bp = null !== (op = null === (gp = pp.session) || void 0 === gp ? void 0 : gp.gameNameWithVariation) && void 0 !== op ? op : null;
          bj(bp), Bl({
            controller: lp,
            game: bp
          }), kB = null, null === (Zp = mB) || void 0 === Zp || Zp.abort(), mB = null, cB = !1, GB = null, wB.clear();
          const jp = () => {
            (0, lg.k)(lp, (0, lg.d)(Tp))
          };
          null === Tp || void 0 === Tp || Tp.addEventListener("abort", jp, {
            once: !0
          }), Zj();
          try {
            var qp, ip, Up, rp, dp, Vp, vp;
            const op = await qa;
            if (null === op || op.isStopped || GI) throw new Error("no core is running to join a game with");
            if (op.warmBeforeJoin((0, Jz.e)(null !== (qp = null === (ip = pp.session) || void 0 === ip ? void 0 : ip.gameNameWithVariation) && void 0 !== qp ? qp : null), rZ.q.Play), pp.session && null !== Ha) {
              const op = await Dl(Ha.join(pp.session.gameNameWithVariation), lp.signal);
              if ((0, kT.o)("webgpuloss")) {
                const gp = pp.session.gameNameWithVariation,
                  Zp = Ha.couldntRunInJoinedGame();
                (0, eO.d)((pp => pp.noteWasmJoin(gp, op, Zp)))
              }
              if (null !== op) throw new So.e(op)
            } else null !== Ha && await Dl(Ha.joinWithoutGame(), lp.signal);
            const [, , , {
              joinRoom: gp
            }] = await Dl((0, Og.e)(Promise.all([(0, po.l)(op), zl(pp), null === Dp || void 0 === Dp ? void 0 : Dp(), hI()]), lp.signal), lp.signal), Zp = pp.session, Tp = Zp ? {
              ...Jl,
              attachSocket: op => {
                const gp = Wl(op, pp.endpoint);
                var Tp;
                null !== gp && (rB = {
                  conn: gp,
                  info: Zp
                }, null === (Tp = dB) || void 0 === Tp || Tp(Zp.playerDbId));
                return gp
              }
            } : Jl, Bp = (0, Og.f)(lp.signal), Ip = {
              ...Tp,
              attachSocket: pp => (Bp(), Tp.attachSocket(pp))
            }, bp = await gp(Ip, pp, {
              signal: lp.signal,
              early: Op
            }).finally(Bp).catch((pp => {
              throw function(pp) {
                if (!(pp instanceof bo.b)) return pp;
                if ("roomError" === pp.stage && null !== GB) return Tl(new bo.b(pp.message, pp.stage, pp.code, GB), pp);
                const op = "closed" === pp.stage && null !== MB ? wB.get(MB.conn) : void 0;
                return void 0 === op ? pp : Tl(new bo.b(pp.message, pp.stage, op.code, null, pp.socketOpened), pp)
              }(pp)
            }));
            if (qB !== lp) throw bp.leave(), new DOMException("the join was left", "AbortError");
            Cl(bp), qO().join(), null === (Up = Fa) || void 0 === Up || Up.newGame();
            const jp = function(pp, op) {
              var gp, Zp;
              const {
                session: Tp
              } = pp, zp = void 0 === Tp ? pp.joinOptions.lobbyName : Tp.lobbyName;
              return {
                endpoint: pp.endpoint,
                game: null !== (gp = null === Tp || void 0 === Tp ? void 0 : Tp.gameNameWithVariation) && void 0 !== gp ? gp : pp.roomName,
                lobby: String(null !== zp && void 0 !== zp ? zp : null),
                sessionId: op,
                postCookies: null !== (Zp = pp.postCookies) && void 0 !== Zp ? Zp : null
              }
            }(pp, bp.seat.sessionId);
            jB.set(bp, jp), mz(jp);
            const Sp = performance.now(),
              Rp = {
                conn: bp.conn,
                rejoin: zp,
                game: null !== (rp = null === (dp = pp.session) || void 0 === dp ? void 0 : dp.gameNameWithVariation) && void 0 !== rp ? rp : "",
                joinedAt: Sp,
                rejoinedAt: ap ? Sp : null,
                overflow: null
              };
            VB = Rp,
              function(pp, op) {
                xl();
                const gp = {
                  endpoint: op,
                  roomId: pp.seat.room.roomId,
                  heldConn: 0,
                  dropCode: 0,
                  pendingHold: null,
                  resume: new XZ({
                    reconnect: (pp, op, Zp) => async function(pp, op, gp, Zp) {
                      const {
                        roomId: Tp,
                        roomToken: zp
                      } = El(pp, op), Op = Ta;
                      if (null === Op || Op.isStopped || GI) throw new Error("no core is running to resume the game on");
                      const {
                        resumeRoom: Dp
                      } = await Dl(hI(), gp), ap = {
                        ...Jl,
                        attachSocket: op => vB !== pp || 0 === pp.heldConn ? (op.close(), null) : Wl(op, pp.endpoint, !0)
                      };
                      return Dp(ap, pp.endpoint, Tp, zp, {
                        signal: gp,
                        onAttached: Zp
                      })
                    }(gp, pp, op, Zp),
                    releaseSeat: pp => {
                      !async function(pp, op) {
                        const {
                          roomId: gp,
                          roomToken: Zp
                        } = El(pp, op);
                        try {
                          const {
                            leaveHeldSeat: op
                          } = await hI();
                          await op(pp.endpoint, gp, Zp)
                        } catch (Tp) {
                          console.warn(`${LD} the held seat of a game left while it reconnected couldn't be released`, Tp)
                        }
                      }(gp, pp)
                    },
                    isLive: () => vB === gp && null !== VB && !GI,
                    fn: pp => {
                      JB = pp, Yl()
                    },
                    onReconnected: pp => {
                      ! function(pp) {
                        const op = bB;
                        if (null !== op && op !== pp) {
                          const gp = jB.get(op);
                          void 0 !== gp && jB.set(pp, gp), SI === op && (SI = pp),
                            function(pp, op) {
                              cg === pp && (cg = op)
                            }(op, pp), op.detach()
                        }
                        Cl(pp)
                      }(pp)
                    },
                    onGaveUp: (pp, op) => {
                      ! function(pp, op, gp) {
                        var Zp, Tp;
                        console.warn(`${LD} gave up reconnecting (${gp.reason}, ${gp.attempts} attempts)`, gp.lastError), (0, uZ.reportReconnectGaveUp)(gp, Ba);
                        const zp = null !== (Zp = null === (Tp = VB) || void 0 === Tp ? void 0 : Tp.rejoin) && void 0 !== Zp ? Zp : null;
                        Ql(pp, "gaveUp"), Ul();
                        const Op = {
                          code: pp.dropCode,
                          name: null,
                          reason: HD,
                          canReconnect: !op,
                          automaticallyReconnect: !1,
                          requiresRefresh: !1
                        };
                        sl(Op, op ? null : zp, !1, {
                          reasonKey: uD,
                          canPlayAgain: op
                        })
                      }(gp, pp, op)
                    }
                  })
                };
                vB = gp, null !== SB && SB.conn === pp.conn && gp.resume.onInitialInfo(SB)
              }(bp, pp.endpoint), performance.mark(cO.d), null === (Vp = TI) || void 0 === Vp || Vp.joined(), null === (vp = zI) || void 0 === vp || vp.joined(), (0, Cp.z)("wasm_joined", Sp), rI.reach("joined", Sp), op.warmBeforeJoin(new Uint32Array, rZ.q.Joined), setTimeout((() => {
                bB === bp && (0, Cp.m)()
              }), 0), pl(), console.info(`${LD} joined ${pp.roomName} as ${bp.seat.sessionId} at ${Math.round(performance.now())} ms`);
            const Fp = kB;
            kB = null, null !== Fp && Vl(Rp, Fp.mask, Fp.frames);
            const Ap = wB.get(bp.conn);
            return wB.clear(), void 0 !== Ap && (Cl(null), yl(bp.conn, Ap.code, Ap.reason)), bp
          } finally {
            var Sp;
            null === Tp || void 0 === Tp || Tp.removeEventListener("abort", jp), qB === lp && ql(bB, null), (null === (Sp = MB) || void 0 === Sp ? void 0 : Sp.join) === lp && (MB = null)
          }
        }(pp.target, {
          signal: ap,
          rejoin: zp(pp.target),
          early: Ip,
          pageReady: Dp
        });
        return jp = !0, {
          kind: "joined",
          game: bp
        }
      } catch (kp) {
        if (kp instanceof DOMException && "AbortError" === kp.name || Bp()) return {
          kind: "Qo"
        };
        if (GI) return {
          kind: "stopped"
        };
        if (cB && (cB = !1, await Op().catch((pp => {
            console.warn(`${LD} the cached traffic code could not be dropped`, pp)
          }))), !uI && null === await qa) return {
          kind: "stopped"
        };
        if (kp instanceof So.e) return Tp(kp, performance.now() - qp), {
          kind: "failed",
          error: kp,
          reloading: !1
        };
        const pp = kp instanceof bo.b && kp.code === Zp.d.outdatedVersion.code,
          op = () => null === bB,
          gp = await Aj({
            site: uZ.JOIN_SITE,
            error: kp,
            outdated: pp
          }, (() => {
            Tp(kp, performance.now() - qp)
          }), {
            stillWanted: op
          });
        return {
          kind: "failed",
          error: kp,
          reloading: gp
        }
      } finally {
        var Lp;
        jp || bp.end(), DO.b.releaseHold(lp);
        const pp = null === (Lp = Ip) || void 0 === Lp ? void 0 : Lp.release();
        pp && (0, uZ.reportUnusedSeat)(pp, Ba)
      }
    }

    function Tl(pp, op) {
      return pp.stack = op.stack, pp
    }

    function zl(pp) {
      return pp.session ? Sa.forJoin(pp.session.gameNameWithVariation) : Promise.resolve()
    }

    function Ol(pp, op) {
      Sa.ahead(pp, op)
    }

    function Dl(pp, op) {
      return (0, lg.s)(op), new Promise(((gp, Zp) => {
        const Tp = () => {
          Zp((0, lg.d)(op))
        };
        op.addEventListener("abort", Tp, {
          once: !0
        }), pp.then((pp => {
          op.removeEventListener("abort", Tp), gp(pp)
        }), (pp => {
          op.removeEventListener("abort", Tp), Zp(pp)
        }))
      }))
    }

    function al() {
      Bl(null, arguments.length > 0 && void 0 !== arguments[0] && arguments[0])
    }

    function Bl(pp) {
      var op, gp, Zp;
      let Tp = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      var zp;
      (nb(null === pp ? "left" : "replaced"), null === pp && rI.done(), null === (op = zI) || void 0 === op || op.left(), function() {
        const pp = vB;
        null !== pp && Ql(pp, "left")
      }(), null === ra || ra.left) || (ra.left = !0, null === (zp = (0, po.h)()) || void 0 === zp || zp.socketLeft(), (0, jp.o)({
        websocketUrl: null
      }));
      qB && (0, lg.k)(qB, new DOMException("the join was left", "AbortError")), Ul(null !== pp), null === (gp = Ha) || void 0 === gp || gp.leave();
      const Op = bB;
      null !== pp && DO.b.setGame(pp.game), ql(null, null !== (Zp = null === pp || void 0 === pp ? void 0 : pp.controller) && void 0 !== Zp ? Zp : null), qO().leave(Tp), null === Op || void 0 === Op || Op.leave(), null === pp && (bl = !0, jl()), il(0), (0, Tg.f)()
    }

    function Il() {
      return null !== Ta && 0 !== (Ta.headerWord(gZ.J.LoadSteps) & gZ.X.PlayerBound) && tb() && !JI.isShown()
    }

    function ll() {
      let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
      const op = performance.now();
      return (0, FZ.j)(pp, op - nB, op - XB)
    }
    let bl = !1;

    function jl() {
      const pp = Ta;
      !bl || oB || nI || (bl = !1, GI || null === pp || pp.isStopped || pp.releaseLeftGame())
    }

    function ql(pp, op) {
      null !== op && op !== qB && (yI = document.hidden), null === pp ? sI.end() : null === bB && sI.join(Il), bB = pp, qB = op, RI.joined(pp), null === bB && null === qB || (bl = !1), null === bB && null === qB && DO.b.setGame(void 0)
    }

    function Cl(pp) {
      ql(pp, qB)
    }

    function il(pp) {
      const op = Ta;
      return null !== eD && !GI && null !== op && !op.isStopped && (!!eD(bo.h, 0, (0, bo.y)(pp)) && (zB = !0, 0 === pp || oB || Jb(op, !1, "all"), !0))
    }

    function Ul() {
      var pp, op;
      arguments.length > 0 && void 0 !== arguments[0] && arguments[0] || (0, tZ.f)();
      const gp = null !== (pp = null === (op = VB) || void 0 === op ? void 0 : op.overflow) && void 0 !== pp ? pp : null;
      VB = null, null !== gp && (0, uZ.reportEventOverflow)(gp, Ba)
    }

    function rl() {
      null !== bB || null !== qB ? al(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) : cl()
    }

    function dl(pp, op) {
      console.warn(`${LD} the event buffer refused records in ${op} frames (categories ${pp})`), GI || (null !== VB ? Vl(VB, pp, op) : null !== qB && function(pp, op, gp) {
        var Zp;
        const Tp = function(pp, op) {
          return null === pp ? "drop" : pp.activated ? "keep" : 0 !== (op & gZ.w.NetSession) ? "fail" : "drop"
        }((null === (Zp = MB) || void 0 === Zp ? void 0 : Zp.join) === pp ? MB : null, op);
        "keep" === Tp ? kB = {
          mask: op,
          frames: gp
        } : "fail" === Tp && (0, lg.k)(pp, new Error("the join's net session was lost to an event overflow"))
      }(qB, pp, op))
    }

    function Vl(pp, op, gp) {
      const Zp = pp.overflow ??= {
        frames: 0,
        acks: 0,
        mask: 0,
        outcome: null
      };
      Zp.frames += gp, Zp.acks++, Zp.mask |= op;
      const Tp = function(pp, op, gp) {
        if (0 === (pp & gZ.w.NetSession)) return "none";
        const Zp = null !== op.rejoinedAt && gp - op.rejoinedAt < yz;
        return null === op.rejoin || Zp ? "fail" : "rejoin"
      }(op, pp, performance.now());
      "none" !== Tp && queueMicrotask((() => {
        if (VB !== pp) return;
        const op = "rejoin" === Tp && ll();
        Zp.outcome = op ? "rejoined" : "failed", sl(function(pp, op) {
          return {
            code: 0,
            name: "eventOverflow",
            reason: "Your game fell behind the server.",
            canReconnect: pp,
            automaticallyReconnect: op,
            requiresRefresh: !1
          }
        }(null !== pp.rejoin, op), pp.rejoin, op), al(), op && (LB = performance.now())
      }))
    }

    function vl() {
      MI && function(pp, op) {
        let {
          mesh: gp,
          worldgen: Zp,
          modelPool: Tp
        } = pp;
        "landingPage" === op ? (null === gp || void 0 === gp || gp.stopWorkers(), null === Zp || void 0 === Zp || Zp.stopWorker(), null === Tp || void 0 === Tp || Tp.stopWorkers()) : ((0, Fo.h)(op) || "inGame" === op) && (null === gp || void 0 === gp || gp.restartWorkers(), null === Tp || void 0 === Tp || Tp.startWorkers())
      }({
        mesh: Fa,
        worldgen: Va,
        modelPool: Xa
      }, Fo.b.get("gameState"))
    }

    function Sl(pp) {
      nI = pp, XI && Rl(XI, pp), jl()
    }

    function Rl(pp, op) {
      pp.style.visibility = op ? "visible" : "hidden"
    }

    function Fl(pp) {
      var op;
      const gp = pp.roomName,
        Zp = null !== (op = pp.joinOptions.lobbyName) && void 0 !== op ? op : null;
      return () => {
        gl(gp, Zp)
      }
    }

    function Al() {
      return gp.e(150).then((() => gp(55559))).then((pp => {
        let {
          invalidateGuestTrafficCode: op
        } = pp;
        return op()
      })).catch((pp => {
        console.warn(`${LD} the cached traffic code could not be dropped`, pp)
      }))
    }

    function yl(pp, op, gp) {
      var Tp, zp, Op;
      let Dp = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      if (GI) return;
      if ((null === (Tp = VB) || void 0 === Tp ? void 0 : Tp.conn) !== pp) return void(null !== qB && wB.set(pp, {
        code: op,
        reason: gp
      }));
      nb("lost");
      const ap = (null === (zp = SI) || void 0 === zp ? void 0 : zp.conn) !== pp,
        {
          rejoin: Bp,
          game: Ip,
          joinedAt: lp
        } = VB;
      Ul(), xl();
      const bp = (0, Bo.g)(op, (0, Lz.f)(pp));
      if (console.info(`${LD} the game's connection closed with code ${op} (${null!==(Op=bp.name)&&void 0!==Op?Op:"unrecognised"})`), op === Zp.d.gameOrPluginKick.code || Dp || (0, uZ.reportDisconnect)(bp, Ba, {
          closeReason: gp,
          sinceJoinedMs: performance.now() - lp,
          game: Ip
        }), bp.requiresRefresh) {
        const pp = "outdatedVersion" === bp.name,
          gp = new Error(`the game's connection closed with code ${op}`),
          Zp = () => null === VB && null === qB;
        return void Aj({
          site: uZ.JOIN_SITE,
          error: gp,
          outdated: pp
        }, (() => {
          Zp() && sl(bp, null, !1)
        }), {
          stillWanted: Zp
        })
      }
      const jp = bp.canReconnect ? Bp : null,
        qp = null !== jp && (bp.automaticallyReconnect || ap && yI && "inactivity" === bp.name) && ll(op);
      sl(bp, jp, qp)
    }

    function sl(pp, op, gp) {
      var Tp;
      let zp = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {
        reasonKey: null,
        canPlayAgain: !1
      };
      if (cI) return;
      DO.b.unwantedLeave(gp && null !== op && 0 === WB.size), null === (Tp = mB) || void 0 === Tp || Tp.abort();
      const Op = new AbortController;
      mB = Op;
      const Dp = null === op ? null : () => {
        Op.signal.aborted || (Op.abort(), op())
      };
      if (gp && null !== Dp) {
        const op = pp.code === Zp.d.roomOutOfMemory.code;
        nB = performance.now(), op && (XB = nB);
        const gp = new Pg.b(FZ.c, (() => {
          nB = performance.now(), op && (XB = nB), Dp()
        }));
        Op.signal.addEventListener("abort", (() => {
          gp.stop()
        }))
      }
      const ap = {
        code: pp.code,
        name: pp.name,
        reason: pp.reason,
        reasonKey: zp.reasonKey,
        reconnect: Dp,
        reconnecting: gp,
        requiresRefresh: pp.requiresRefresh,
        canPlayAgain: zp.canPlayAgain
      };
      if (WB.size > 0)
        for (const Zp of [...WB]) try {
          Zp(ap)
        } catch (Bp) {
          console.error(`${LD} an unwanted-leave listener threw`, Bp)
        } else Po((0, Wo.h)(pp, null !== Dp, gp), Op.signal).then((op => {
          op && (null !== Dp ? Dp() : pp.requiresRefresh && (0, Ro.j)())
        }))
    }
    const Jl = {
      attachSocket: pp => Wl(pp),
      onConnection: pp => (PB.add(pp), () => {
        PB.delete(pp)
      }),
      sendRaw: (pp, op) => {
        const gp = ra;
        return null !== gp && gp.conn === pp && Kb(gp, op)
      },
      leaveRoom: il,
      closeSocket: pp => {
        var op;
        (null === (op = ra) || void 0 === op ? void 0 : op.conn) === pp && cl()
      },
      flushNet: Gl
    };

    function Ll(pp) {
      var op;
      let {
        aux: gp,
        payload: Zp
      } = pp;
      null === (op = Ta) || void 0 === op || op.queueOptions(gp, Zp)
    }

    function kl(pp, op) {
      Ll(function(pp, op) {
        return mO = pp ? {
          preventMovement: op
        } : null, pp ? WO(op) : {
          aux: oZ.tc.AdEnd,
          payload: XO
        }
      }(pp, op))
    }

    function Ml(pp) {
      var op;
      BB = pp, null === (op = Ta) || void 0 === op || op.setUiPrefs(pp)
    }

    function nl(pp, op) {
      aa.setMaster(pp, op)
    }

    function Xl(pp) {
      var op;
      IB = pp, null === (op = Ta) || void 0 === op || op.setEnvPrefs(pp)
    }

    function ml(pp) {
      var op;
      lB = pp, null === (op = Ta) || void 0 === op || op.setLookPrefs(pp)
    }

    function Wl(pp) {
      var op;
      let gp = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new URL(pp.url).origin,
        Zp = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      if (pp.readyState === WebSocket.CLOSING || pp.readyState === WebSocket.CLOSED) return console.warn(`${LD} a closing or closed socket can't be attached`), null;
      const Tp = Ta;
      if (!Tp || Tp.isStopped) return console.warn(`${LD} no core is running to attach a socket to`), pp.close(), null;
      if (null === (0, po.h)()) return console.warn(`${LD} the game has not started to attach a socket to`), pp.close(), null;
      if (Ea > oZ.x) return console.warn(`${LD} this core has attached all the sockets it can; reload to play on`), pp.close(), null;
      if (zB && !oB && (Jb(Tp, !1, "all"), Tp.isStopped || GI)) return pp.close(), null;
      cl();
      const zp = Ea++;
      if (!fl(Tp, "open", zp, Zp ? oZ.rc.Resume : 0)) return pp.close(), null;
      Zp || Zg.d.reset(), MB = null === qB ? null : {
        join: qB,
        conn: zp,
        activated: !1
      }, pp.binaryType = "arraybuffer";
      const Op = new mZ((() => {
          ! function(pp, op) {
            if (ra !== op || pp.isStopped || null === Hl(op, wD)) return;
            op.detach(), ra = null, Pl(pp, op, wD, "", !0), op.ws.close()
          }(Tp, Dp)
        })),
        Dp = {
          ws: pp,
          conn: zp,
          pending: [],
          pendingBytes: 0,
          left: !1,
          resume: Zp,
          token: null,
          detach: () => {
            Op.dispose(), pp.removeEventListener("message", ap), pp.removeEventListener("open", Bp), pp.removeEventListener("close", Ip)
          }
        },
        ap = pp => {
          if (pp.data instanceof ArrayBuffer) {
            var op;
            const gp = new Uint8Array(pp.data);
            Op.heard(), Dp.token = null !== (op = (0, WZ.c)(gp)) && void 0 !== op ? op : Dp.token,
              function(pp, op, gp) {
                Uj(pp, (() => {
                  pp.rings.net.writeFrame(op, gp) || pp.crash(rZ.A, `a socket frame of ${gp.byteLength} bytes did not fit the net-in ring`)
                }));
                const Zp = pp.rings.net.cursor >= GD;
                !Sj() && (Zp || pp.netWrittenSinceFrame >= cD) && Jb(pp, !1, document.hidden ? "all" : "budget");
                Fj(pp)
              }(Tp, zp, gp)
          }
        },
        Bp = () => {
          Zp || (0, Cp.z)("wasm_socket_open", performance.now());
          for (const op of Dp.pending.splice(0)) pp.send(op);
          Dp.pendingBytes = 0
        },
        Ip = pp => {
          if (ra === Dp && Tp.rings.net.cursor > 0 && Jb(Tp, !1, "all"), ra === Dp) {
            if (Dp.detach(), ra = null, Pl(Tp, Dp, pp.code, pp.reason) || wl(Tp, Dp)) return;
            fl(Tp, "close", zp), ul(zp, Dp.left), yl(zp, pp.code, pp.reason)
          }
        };
      return pp.addEventListener("message", ap), pp.addEventListener("open", Bp), pp.addEventListener("close", Ip), ra = Dp, null === (op = (0, po.h)()) || void 0 === op || op.socketAttached(zp), (0, jp.o)({
        websocketUrl: gp
      }), zp
    }

    function cl() {
      const pp = ra;
      if (!pp) return;
      const op = Ta,
        gp = pp.resume;
      gp && (Gl(), ra !== pp) || (ra = null, pp.detach(), pp.ws.close(), null !== op && (wl(op, pp) || gp && Pl(op, pp, PD)) || (null !== op && fl(op, "close", pp.conn), ul(pp.conn, pp.left)))
    }

    function Gl() {
      const pp = Ta;
      null !== pp && !pp.isStopped && !GI && !oB && pp.rings.net.cursor > 0 && Jb(pp, !1, "all")
    }

    function wl(pp, op) {
      var gp;
      if (!op.resume) return !1;
      const Zp = vB;
      return null !== Zp && null !== op.token && "" !== op.token && (Zp.pendingHold = {
        conn: op.conn,
        token: `${Zp.roomId}:${op.token}`
      }), fl(pp, "close", op.conn), null === (gp = (0, po.h)()) || void 0 === gp || gp.socketDetached(op.conn), !0
    }

    function Pl(pp, op, gp) {
      let Zp = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "",
        Tp = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
      const zp = Hl(op, gp);
      if (null === zp) return !1;
      const {
        held: Op,
        token: Dp,
        game: ap,
        joinedAt: Bp
      } = zp;
      if (!fl(pp, "close", op.conn, oZ.D.Held)) return !0;
      console.warn(`${LD} the game's connection ${Tp?"went silent":`dropped with code ${gp}`}, holding it`);
      const Ip = {
        closeReason: Zp,
        sinceJoinedMs: performance.now() - Bp,
        game: ap
      };
      return (0, uZ.reportDisconnect)((0, Bo.g)(gp), Ba, Ip, Tp ? "silent" : void 0), Op.heldConn = op.conn, Op.dropCode = gp, Op.pendingHold = {
        conn: op.conn,
        token: `${Op.roomId}:${Dp}`
      }, oB || Jb(pp, !1, "all"), !0
    }

    function Hl(pp, op) {
      const gp = vB,
        Tp = VB,
        zp = pp.token;
      return null === gp || null === Tp || GI || pp.left || Tp.conn !== pp.conn || null === zp || "" === zp ? null : (0, Zp.h)(op) && gp.resume.canHoldSeat() ? {
        held: gp,
        token: zp,
        game: Tp.game,
        joinedAt: Tp.joinedAt
      } : null
    }

    function ul(pp, op) {
      var gp;
      null === (gp = (0, po.h)()) || void 0 === gp || gp.closeGame(pp), (0, nO.d)().close(pp), op || (0, jp.o)({
        websocketUrl: null
      })
    }

    function Yl() {
      const pp = JB;
      if (null === pp) return;
      const op = (0, po.h)();
      GI || null === op || op.fn(pp) ? JB = null : performance.now() - OB.pause >= xD && (OB.pause = performance.now(), console.warn(`${LD} the cmd ring had no room for SetPaused(${pp}): written before the next frame`))
    }

    function xl() {
      const pp = vB;
      vB = null, null === pp || void 0 === pp || pp.resume.dispose()
    }

    function Ql(pp, op) {
      var gp, Zp;
      const {
        heldConn: Tp
      } = pp, zp = pp.resume.resumingConn;
      pp.heldConn = 0, pp.pendingHold = null, vB === pp && (vB = null), "left" === op ? pp.resume.leave() : pp.resume.dispose(), 0 === sB || (null === (gp = ra) || void 0 === gp ? void 0 : gp.conn) !== sB || "left" === op && (null === (Zp = bB) || void 0 === Zp ? void 0 : Zp.conn) === sB || el(sB), "gaveUp" === op && 0 !== zp && el(zp), 0 !== Tp && "refused" !== op && (console.info(`${LD} the game held through its drop ${"left"===op?"was left":"is given up"}`), null === Ta || Ta.isStopped || fl(Ta, "close", Tp), ul(Tp, !1))
    }

    function El(pp, op) {
      const gp = op.indexOf(":");
      return {
        roomId: gp < 0 ? pp.roomId : op.slice(0, gp),
        roomToken: op.slice(gp + 1)
      }
    }

    function hl(pp) {
      (0, rp.logClientMeasurement)("join_preload", pp, {
        client: "wasm"
      })
    }

    function tl(pp) {
      var op;
      SB = pp;
      const gp = pp.replayOffer && yB !== pp.conn;
      AB = gp ? pp.conn : 0, RB = gp || FB.has(pp.conn) ? 0 : pp.conn, Pp.admitted(), pp.conn === sB && (sB = 0);
      const Zp = vB;
      null !== Zp && (null === (op = VB) || void 0 === op ? void 0 : op.conn) === pp.conn && Zp.resume.onInitialInfo(pp)
    }

    function el(pp) {
      var op;
      const gp = ra;
      (null === gp || void 0 === gp ? void 0 : gp.conn) === pp && (gp.left = !0, null === (op = (0, po.h)()) || void 0 === op || op.socketLeft(), (0, jp.o)({
        websocketUrl: null
      }), il(pp) ? setTimeout((() => {
        ra === gp && cl()
      }), bo.f) : cl())
    }

    function fl(pp, op, gp) {
      let Zp = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        Tp = !1;
      return Uj(pp, (() => {
        const {
          net: zp
        } = pp.rings;
        Tp = "open" === op ? zp.writeOpen(gp, Zp) : zp.writeClose(gp, Zp), Tp || pp.crash(rZ.A, `a socket ${op} did not fit the net-in ring`)
      })), Tp
    }

    function Kl(pp, op, gp) {
      let Zp = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const Tp = "noContext" === op ? "noContext" : "blockedAfterLoss" === op ? "graphicsLost" : pp;
      (0, uZ.showUnsupported)(Tp, "unsupported", gp, {
        ...Zp,
        decline: op
      })
    }
    const Nl = 1500;

    function pb(pp) {
      return (0, CZ.C)(pp) && (0, CZ.E)(pp)
    }
    const ob = "wasmNoContextWaited";

    function gb(pp, op) {
      const gp = (0, CZ.E)(pp),
        Zp = gp ? (0, CZ.Ib)() : "",
        Tp = op || (0, CZ.ob)(Zp) ? "blockedAfterLoss" : gp ? "noContext" : "unsupported",
        zp = `No WebGPU or WebGL2, and WebGL1 lacks ${pp.missing.join(", ")}`;
      return {
        decline: Tp,
        detail: "" === Zp ? zp : `${zp}; ${Zp}`,
        details: {
          missing: pp.missing.join(",")
        },
        retries: "unsupported" !== Tp && MI
      }
    }
    const Zb = "; again after a reload";

    function Tb() {
      try {
        pj()
      } catch (pp) {
        console.warn(`${LD} stopping before the reload threw`, pp)
      }
    }

    function zb(pp) {
      console.warn(`${LD} ${pp}: reloading once more onto the wasm client`), (0, sO.y)(), (0, uZ.flushCrashReports)(Ro.e).then(Ro.j, Ro.j)
    }

    function Ob() {
      return MI && "address" !== pg.l.reason
    }

    function Db(pp, op, gp, Zp) {
      return EB(pp, op, gp, Zp)
    }

    function ab() {
      null === eB || null === Ta || Ta.isStopped || GI || null !== Wa || null === eD || (Wa = eB(eD, lb, bb().follow))
    }

    function Bb() {
      var pp, op, gp;
      return null !== (pp = null === (op = Oa) || void 0 === op || null === (gp = op.textures) || void 0 === gp ? void 0 : gp.files()) && void 0 !== pp ? pp : null
    }

    function Ib(pp) {
      bb().follow((op => {
        null !== op && Promise.all([Promise.all([gp.e(285), gp.e(60)]).then((() => gp(55605))), (0, sO.Z)()]).then((pp => {
          let [{
            followPagePackFiles: gp
          }, Zp] = pp;
          const Tp = null === Zp || (0, CZ.C)(Zp) ? "webgl" : Zp.backend;
          gp(op, OO.e, Tp, (pp => {
            OO.e.setPageFiles(pp)
          }), lb)
        }), (op => {
          console.warn(`${LD} the texture pack's files didn't load: the previews draw the shipped ones until the next opens`, op), pp()
        }))
      }))
    }

    function lb(pp, op) {
      console.warn(`${LD} ${pp}`, op)
    }

    function bb() {
      return za ??= new EO({
        load: pp => Promise.all([gp.e(285), gp.e(76)]).then((() => gp(55614))).then((op => {
          let {
            startPageTexturePackFeed: gp
          } = op;
          return gp(lb, pp)
        })),
        store: Qp.h,
        bl: pp => {
          qa.then((() => {
            (0, uZ.reportTexturePackFeedLoadFailure)(pp, Ba)
          }))
        }
      }), za
    }
    const jb = pp => bb().follow(pp);

    function qb() {
      return bb().loaded()
    }
    const Cb = function(pp, op, gp) {
        let Zp = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => performance.now(),
          Tp = 0;
        return async function(zp, Op) {
          let Dp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !0;
          const ap = ++Tp,
            Bp = Zp() + op,
            Ip = await
          function(pp, op) {
            let gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {};
            return new Promise((Zp => {
              const Tp = setTimeout((() => {
                Zp(null), pp.then((pp => {
                  null !== pp && (pp.joinedWithout(), gp(pp))
                }))
              }), op);
              pp.then((pp => {
                clearTimeout(Tp), Zp(pp)
              }))
            }))
          }(pp(zp), op, (pp => {
            ap === Tp && Dp() && Op(pp, Zp() + op).catch((pp => {
              gp("the texture pack step after the join failed", pp)
            }))
          }));
          return null === Ip ? null : Op(Ip, Bp)
        }
      }((pp => (0, Yo.l)(pp) ? bb().request() : bb().forJoin()), QO.b, lb),
      ib = function(pp, op) {
        let gp = !1;
        return {
          setGamePackConfirm: pp => {
            gp = null !== pp, op(pp)
          },
          packStep: (op, Zp, Tp) => pp(op, Zp, (() => gp && Tp()))
        }
      }(Cb, (pp => {
        bb().setGamePackConfirm(pp)
      }));

    function Ub(pp) {
      ib.setGamePackConfirm(pp)
    }

    function rb() {
      if (GI || null !== oI || null === fB || null === pI) return;
      const {
        backend: pp,
        canvas: op,
        fallbackReason: gp,
        adapterVendor: Zp
      } = pI, Tp = fB;
      fB = null;
      try {
        oI = Tp({
          backend: pp,
          canvas: op,
          fallbackReason: gp,
          adapterVendor: Zp,
          joinedGame: () => GI ? null : bB,
          canSend: () => !GI && null !== bB && bB.conn === RB,
          inGame: Vb,
          shaderPackReach: () => {
            var pp, op;
            return null !== (pp = null === (op = Ha) || void 0 === op ? void 0 : op.reachInJoinedGame()) && void 0 !== pp ? pp : null
          },
          shaderPackImpl: () => {
            var pp, op;
            return null !== (pp = null === (op = Ha) || void 0 === op ? void 0 : op.implInJoinedGame()) && void 0 !== pp ? pp : null
          },
          shaderPackSpotFrames: () => {
            var pp, op;
            return null !== (pp = null === (op = Ta) || void 0 === op ? void 0 : op.shaderPackSpotFrames()) && void 0 !== pp ? pp : null
          },
          KJ: () => ca,
          msaa: () => NB > 1,
          writeCmd: (pp, op, gp) => null !== eD && eD(pp, op, gp),
          takeFailedMeshJobs: () => {
            var pp, op;
            return null !== (pp = null === (op = Fa) || void 0 === op ? void 0 : op.takeFailedMeshJobs()) && void 0 !== pp ? pp : 0
          },
          readLoadCounts: pp => {
            var op, gp;
            return null !== (op = null === (gp = Ta) || void 0 === gp ? void 0 : gp.readLoadCounts(pp)) && void 0 !== op && op
          },
          mainStalled: (pp, op, gp, Zp) => {
            (0, uZ.reportMainStall)(pp, op, gp, Zp, Ba)
          },
          Gk: pp => {
            var op, gp, Zp;
            return null !== (op = null === (gp = xB) || void 0 === gp || null === (Zp = gp.Gk) || void 0 === Zp ? void 0 : Zp.call(gp, pp)) && void 0 !== op ? op : -1
          }
        })
      } catch (zp) {
        console.error(`${LD} the frame telemetry didn't start`, zp)
      }
    }

    function db(pp, op) {
      try {
        var gp, Zp, Tp;
        const zp = HB && null !== (gp = null === (Zp = Ta) || void 0 === Zp || null === (Tp = Zp.lastHeader) || void 0 === Tp ? void 0 : Tp.renderPending) && void 0 !== gp ? gp : 0;
        (0, Dz.i)(op, pp, Vb() && !(null !== mO), zp)
      } catch (zp) {
        (0, Dz.z)(), console.error(`${LD} the quality steps stopped`, zp)
      }
    }

    function Vb() {
      return null !== bB && SI === bB && !GI
    }

    function vb(pp) {
      const op = oI;
      oI = null;
      try {
        null === op || void 0 === op || op.stop()
      } catch {}
      console.error(`${LD} the frame telemetry threw: it stops`, pp)
    }

    function Sb(pp) {
      var op, gp, Zp, Tp;
      if ((0, nO.d)().fire(pp), "message" === pp.type) {
        if (ZB++, pp.dD === oZ.cd.ERROR && null !== qB) {
          var zp;
          const {
            text: op,
            dropsCache: gp
          } = (0, Bo.m)((new TextDecoder).decode(pp.payload));
          cB ||= gp, (null === (zp = MB) || void 0 === zp ? void 0 : zp.conn) === pp.conn && (GB = op)
        } else if (pp.dD === gZ.yc.ResumeComplete) {
          var Op;
          yB = pp.conn, pp.conn === AB && (AB = 0, RB = FB.has(pp.conn) ? 0 : pp.conn), null === (Op = vB) || void 0 === Op || Op.resume.onResumeComplete(pp.conn)
        }
        return
      }
      pp.phase === oZ.G.Left ? TB = pp.conn : pp.phase === oZ.G.Activated && (null === (op = MB) || void 0 === op ? void 0 : op.conn) === pp.conn ? MB.activated = !0 : pp.phase === oZ.G.Resumed ? function(pp) {
        var op, gp;
        sB = pp;
        const Zp = vB;
        if (null === Zp || 0 === Zp.heldConn || (null === (op = ra) || void 0 === op ? void 0 : op.conn) !== pp || !ra.resume || null === VB) return;
        console.info(`${LD} the game resumed on conn ${pp}, waiting for its InitialInfo`);
        const Tp = Zp.heldConn;
        Zp.heldConn = 0, ra.resume = !1, VB.conn = pp, (null === (gp = rB) || void 0 === gp ? void 0 : gp.conn) === Tp && (rB = {
          conn: pp,
          info: rB.info
        }), Zg.d.apply({
          shopInfo: null,
          _shopVersion: xo.e
        })
      }(pp.conn) : pp.phase === oZ.G.Held ? function(pp) {
        var op;
        const gp = vB,
          Zp = null !== (op = null === gp || void 0 === gp ? void 0 : gp.pendingHold) && void 0 !== op ? op : null;
        if (null !== gp && null !== Zp && Zp.conn === pp) return gp.pendingHold = null, gp.heldConn = pp, sB = 0, console.warn(`${LD} the core holds the game, reconnecting`), void gp.resume.onDropped(Zp.token);
        if (pp === sB) {
          sB = 0;
          const op = Ta;
          null === op || op.isStopped || (console.info(`${LD} the core held again a resumed game the shell ended before its InitialInfo: closing it again`), fl(op, "close", pp))
        }
      }(pp.conn) : pp.phase === oZ.G.Closed && (null === (gp = vB) || void 0 === gp || null === (Zp = gp.pendingHold) || void 0 === Zp ? void 0 : Zp.conn) === pp.conn && (vB.heldConn === pp.conn ? function(pp) {
        const op = pp.heldConn,
          gp = pp.dropCode;
        Ql(pp, "refused"), console.info(`${LD} the core didn't hold the game through its drop: it hadn't started`), queueMicrotask((() => {
          ul(op, !1), yl(op, gp, "", !0)
        }))
      }(vB) : vB.pendingHold = null), pp.phase !== oZ.G.Held && pp.phase !== oZ.G.Left && pp.phase !== oZ.G.Closed || (FB.add(pp.conn), pp.conn === RB && (RB = 0));
      const Dp = Object.keys(oZ.G).find((op => oZ.G[op] === pp.phase)),
        ap = 0 === pp.code ? "" : ` (code ${pp.code})`;
      console.info(`${LD} conn ${pp.conn}: ${null!==Dp&&void 0!==Dp?Dp:pp.phase}${ap}, ${ZB} raw messages so far`), (null === (Tp = bB) || void 0 === Tp ? void 0 : Tp.conn) !== pp.conn || pp.phase !== oZ.G.Left && pp.phase !== oZ.G.Closed || Cl(null), UB !== pp.conn || pp.phase !== oZ.G.Left && pp.phase !== oZ.G.Closed || (UB = null, null === bB && null === qB && DO.b.setGame(void 0));
      for (const Ip of [...PB]) try {
        Ip(pp.conn, pp.phase, pp.code)
      } catch (Bp) {
        (0, ZZ.n)(Bp, `${LD} a connection listener threw`)
      }
    }
    const Rb = 9e4,
      Fb = 1e3;

    function Ab() {
      (0, sO.y)(), kI.forget(), null === bB && null === qB || (0, ZT.c)(), queueMicrotask((() => {
        Tb(), (0, uZ.flushCrashReports)(Ro.e).then(Ro.j, Ro.j)
      }))
    }

    function yb() {
      const pp = Ta;
      null === pp || pp.isStopped || null === ra || oB || !pp.hasPendingCommands() || Jb(pp, !1, "budget")
    }

    function sb(pp) {
      var op;
      const gp = bB;
      pp.persisted || null === gp || (null === (op = ra) || void 0 === op ? void 0 : op.conn) !== gp.conn || ra.left || gp.leave()
    }

    function Jb(pp, op, Zp) {
      let Tp = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3],
        zp = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "other";
      const Op = oB;
      oB = !0;
      try {
        const Dp = pp.rings.net.cursor >= GD;
        Dp && "all" !== Zp && !document.hidden && Oj("backlog", `a shown tab's net-in is ${pp.rings.net.cursor} bytes behind: one frame reads it all`);
        return function(pp, op, Zp, Tp, zp, Op) {
          var Dp, ap, Bp, Ip, lp;
          if (GI) return !1;
          const bp = performance.now();
          if (Uj(pp, kb), GI || pp.isStopped) return !1;
          eb() && xa("modelsIn");
          Yl(), ha = performance.now();
          const jp = ha;
          TB = null, zB = !1, (0, Np.M)(), null === (Dp = ka) || void 0 === Dp || Dp.beforeFrame(), Vz(ha, pp), (0, Np.I)(ha, Mb), pB = !0;
          const qp = op && tb();
          let ip;
          try {
            ip = pp.frame(ha, qp, Zp)
          } finally {
            pB = !1
          }
          if (!ip) return !1;
          const rp = pp.lastFrameKind;
          null === (ap = ZI) || void 0 === ap || ap.frame(pp, rp, {
            enteredMs: bp,
            coreStartMs: jp,
            raf: zp,
            nested: Op,
            skippedAnimationFrames: gB
          }), Op || (gB = 0);
          KB.observe(null !== (Bp = null === (Ip = pp.lastHeader) || void 0 === Ip ? void 0 : Ip.chunksCancelled) && void 0 !== Bp ? Bp : 0);
          const dp = (0, Rg.b)(rp);
          (function(pp) {
            null !== gD && gD.afterFrame(performance.now(), pp)
          })(dp), null === (lp = TI) || void 0 === lp || lp.frame(pp, ha), op && (AI = dp);
          dp && ((0, Ug.d)(ha), UI.frame(ha), sI.end());
          if (null !== oI) try {
            oI.frameRan(pp, ha, performance.now(), rp)
          } catch (vp) {
            vb(vp)
          }
          "drawn" === rp && hb() && function() {
            for (const pp of [...FO]) pp()
          }();
          pp.forEachNetOut(fb);
          const Vp = ra;
          null !== TB && (null === Vp || void 0 === Vp ? void 0 : Vp.conn) === TB && Kb(Vp, bo.j);
          Eb(pp), RI.watching && function(pp) {
            const op = RI.frame(SI, pp.headerWord(gZ.J.LoadSteps));
            if (null === op) return;
            setTimeout((() => {
              bB === op && SI !== op && (0, Cp.p)()
            }), 0)
          }(pp);
          (function(pp) {
            const op = 0 !== (pp.headerWord(gZ.J.LoadSteps) & gZ.X.JoinPreload);
            op !== iB && (iB = op, (0, uZ.setCrashAdPreload)(op), (0, tZ.X)())
          })(pp), op && (! function(pp) {
            var op, Zp, Tp, zp, Op;
            if (null === bB || !tb()) return;
            const Dp = pp.headerWord(gZ.J.LoadSteps);
            null === iI || SI === bB && !iI.frame(ha, 0 !== (Dp & gZ.Y.TerrainDrawn)) || (iI = null);
            if (0 === (Dp & gZ.X.PlayerBound)) return;
            const ap = pp.lastHeader,
              Bp = !HB || 0 === (null === ap || void 0 === ap ? void 0 : ap.renderPending);
            !II && Bp && (II = !0, performance.mark(WD));
            if (SI === bB) return;
            const Ip = null !== (op = null === ap || void 0 === ap ? void 0 : ap.firstView) && void 0 !== op ? op : oZ.eb.NotYet;
            if (HB && Ip === oZ.eb.NotYet) return void(0, BT.m)();
            if (BI && (!0 !== (null === (Zp = (0, po.h)()) || void 0 === Zp ? void 0 : Zp.isSessionLive) || !Bp)) return;
            var lp;
            SI = bB, sI.shown(), qO().view(), HB && null !== VB && (0, Jz.i)(VB.game, null !== (lp = pp.firstViewTerrainCodes()) && void 0 !== lp ? lp : []);
            const bp = bB;
            if (setTimeout((() => {
                if (bB === bp) {
                  const pp = performance.now();
                  (0, BT.i)((() => {
                    bB === bp && (0, Cp.n)(pp)
                  }))
                }
              }), 0), null === (Tp = Ha) || void 0 === Tp || Tp.playable(), function() {
                clearTimeout(Ua), Ua = setTimeout((() => {
                  Vb() && Vj((pp => {
                    let {
                      prefetchWorldgenWorker: op
                    } = pp;
                    op()
                  }))
                }), hD)
              }(), Gg(bp, vj), BI) return;
            BI = !0, rI.done(), UI.shown(), performance.mark(cO.b), null === (zp = TI) || void 0 === zp || zp.view(), (0, kT.o)("render") && Promise.all([gp.e(104), gp.e(64)]).then((() => gp(7220))).then((pp => {
              let {
                renderDebugPlayable: op
              } = pp;
              op()
            }), (pp => {
              console.warn("The render debug topic didn't load", pp)
            }));
            const jp = Math.round(performance.now()),
              qp = pp.readViewQueuedPrograms();
            null !== qp && (0, Cp.z)("wasm_view_links", jp, (0, Up.ec)(qp));
            const ip = null === CI || null === jI ? 0 : Math.max(0, jI - CI),
              rp = null === CI ? null : Math.max(0, jp - CI),
              dp = HB ? pp.readFirstViewWait(ip, null !== rp && void 0 !== rp ? rp : 0) : null;
            null !== dp && (0, Cp.x)(dp);
            let Vp = null;
            if (HB && Ip !== oZ.eb.Drawn) {
              const op = Ip === oZ.eb.HeldBackstop ? "held_draws" : "long",
                {
                  cause: gp
                } = Yb(pp);
              if (console.warn(`${LD} playable at ${jp} ms on the first view's ${op} backstop, ${gp}: it wasn't drawn whole in time`), Vp = {
                  backstop: op,
                  cause: gp
                }, (0, Cp.z)("wasm_view_backstop", jp, `${op}:${gp}`), "long" === op) {
                var vp, Sp;
                const op = null !== (vp = null === (Sp = VB) || void 0 === Sp ? void 0 : Sp.game) && void 0 !== vp ? vp : "";
                iI = new TT.c((() => {
                  const {
                    cause: gp,
                    census: Zp
                  } = Yb(pp);
                  (0, uZ.reportFirstViewNoTerrain)(op, gp, Zp, Ba), (0, No.s)("noTerrain")
                }))
              }
            } else console.info(`${LD} playable at ${jp} ms${HB?"":" (no renderer)"}`);
            null === (Op = ZI) || void 0 === Op || Op.playable({
              at: jp,
              sinceBoundMs: rp,
              rendererBound: HB,
              shownBy: Vp
            }), setTimeout(tB, 0), (0, ag.g)().catch((pp => {
              console.error(`${LD} item sprites didn't load, so item particles show the missing texture`, pp)
            })), fz.d.warm()
          }(pp), dp && null !== bB && 0 !== (pp.headerWord(gZ.J.LoadSteps) & gZ.Y.MeshLanded) && (FI = bB), (0, Kz.i)(null !== bB && FI === bB && SI !== bB), (0, Kz.l)(null !== bB));
          (0, rZ.T)(pp, {
            worldgen: Va,
            mesh: Fa
          }),
          function(pp) {
            pp.forEachEvent(Sz);
            for (const op of vz) try {
              (0, iz.b)(op)
            } catch (vp) {
              if ((0, ZZ.i)(vp)) {
                pp.crashOn(rZ.m, vp);
                break
              }
              console.error(`${rz} an input action listener threw`, vp)
            }
            vz.length = 0
          }(pp), Tp && (0, Sg.c)();
          return !pp.isStopped
        }(pp, op, "all" === Zp || Dp, Tp, "animationFrame" === zp && !Op, Op)
      } finally {
        oB = Op, Op || (ea = performance.now(), jl())
      }
    }

    function Lb(pp) {
      console.error(`${LD} a frame-start listener threw`, pp)
    }

    function kb() {
      var pp, op, gp, Zp;
      null === (pp = na) || void 0 === pp || pp.drain(eD, fD), null === (op = Ga) || void 0 === op || op.drain(eD), null === (gp = wa) || void 0 === gp || gp.drain(performance.now()), hB(eD), null === (Zp = Wa) || void 0 === Zp || Zp.drain()
    }

    function Mb(pp) {
      console.error(`${LD} a before-frame listener threw`, pp)
    }

    function nb(pp) {
      var op, gp;
      const Zp = Ta;
      if (null === Zp) return;
      if (cb()) return void UI.shown();
      const Tp = UI.end(pp, performance.now());
      if (null === Tp) return;
      const {
        cause: zp,
        census: Op,
        loadSteps: Dp
      } = Yb(Zp), ap = {
        cause: zp,
        bound: 0 !== (Dp & gZ.X.PlayerBound),
        preload: 0 !== (Dp & gZ.X.JoinPreload),
        startupLoaded: tb(),
        renderPending: null !== (op = null === (gp = Zp.lastHeader) || void 0 === gp ? void 0 : gp.renderPending) && void 0 !== op ? op : 0,
        wait: Zp.readFirstViewWait(0, 0),
        canvasEmpty: null !== pI && (0, zT.e)(pI.element, pI.canvas)
      };
      ap.bound && null === ap.wait && console.warn(`${LD} the first view's wait couldn't be read as the load ended: its report says lacked none`), (0, uZ.reportFirstViewUnshown)(vI, Tp, ap, Op, Ba), "hidden" !== pp && "pagehide" !== pp || (0, uZ.flushCrashReports)(Ro.e)
    }

    function Xb() {
      document.hidden ? (yI = !0, nb(Wb())) : UI.pageShown(performance.now())
    }

    function mb() {
      nb(document.hidden ? Wb() : "pagehide")
    }

    function Wb() {
      return (0, vZ.c)(performance.now()) ? "ad" : "hidden"
    }

    function cb() {
      var pp;
      return !0 === (null === (pp = Ta) || void 0 === pp ? void 0 : pp.isStopped) || GI || (0, sO.g)()
    }

    function Gb() {
      var pp, op, gp;
      return null !== (pp = null !== (op = null === (gp = VB) || void 0 === gp ? void 0 : gp.game) && void 0 !== op ? op : CB) && void 0 !== pp ? pp : ""
    }

    function wb() {
      dI || (dI = !0, rI.start(performance.now(), document.hidden, la && null !== Ta ? "core_ready" : "boot") && (VI = !0, document.addEventListener("visibilitychange", Hb), window.addEventListener("pagehide", ub), MI && (ap.e.subscribe("leftPlayPage", (() => {
        Pb("left")
      })), ap.e.subscribe("joinFailed", (() => {
        rI.done()
      }))), (0, uZ.warmCrashCounts)()))
    }

    function Pb(pp) {
      var op, gp;
      if (cb() || "left" !== pp && MI && !(0, VZ.f)(window.location.pathname)) return void rI.done();
      const Zp = performance.now(),
        Tp = rI.end(pp, Zp);
      if (null === Tp) return;
      const zp = null !== (op = null === (gp = (0, bp.d)()) || void 0 === gp ? void 0 : gp.endedAt) && void 0 !== op ? op : null,
        Op = (0, bp.f)() ? "showing" : null !== zp && zp >= Zp - Tp.waitedMs ? "shown" : "none";
      (0, uZ.reportBootUnshown)(Gb(), Tp, {
        matchmaking: (0, zg.d)(),
        pack: (0, ip.c)(),
        videoAd: Op
      }, Ba), "hidden" !== pp && "pagehide" !== pp || (0, uZ.flushCrashReports)(Ro.e)
    }

    function Hb() {
      document.hidden ? Pb("hidden") : rI.pageShown(performance.now())
    }

    function ub() {
      Pb(document.hidden ? "hidden" : "pagehide")
    }

    function Yb(pp) {
      const op = (0, po.h)(),
        gp = (0, po.t)(),
        Zp = null === op || null === gp ? null : gp.readDrawCensus(op.api),
        Tp = pp.headerWord(gZ.J.LoadSteps);
      return {
        cause: (0, TT.n)(Tp, Zp),
        census: Zp,
        loadSteps: Tp
      }
    }
    const xb = {
      WorldgenQueued: "wasm_worldgen_queued",
      WorldgenGenerated: "wasm_worldgen_generated",
      ChunkRequested: "wasm_chunk_requested",
      ChunkStored: "wasm_chunk_stored",
      MeshLanded: "wasm_mesh_landed",
      PlayerChunk: "wasm_player_chunk",
      TerrainDrawn: "wasm_terrain_drawn"
    };

    function Qb(pp) {
      return Object.entries(xb).filter((op => {
        let [gp] = op;
        return 0 !== (pp & gZ.Y[gp])
      })).map((pp => {
        let [, op] = pp;
        return op
      }))
    }

    function Eb(pp) {
      var op;
      if (BI) return void
      function(pp) {
        var op;
        const gp = !0 === (null === (op = MB) || void 0 === op ? void 0 : op.activated) ? MB.join : null,
          Zp = bI.take(pp.headerWord(gZ.J.LoadSteps), {
            activated: gp,
            joining: qB,
            joined: null !== bB
          });
        if (0 === Zp) return;
        const Tp = performance.now();
        for (const zp of Qb(Zp))(0, Cp.r)(zp, Tp)
      }(pp);
      if (null === jI && tb() && (jI = performance.now()), null === bB || 0 === (pp.headerWord(gZ.J.LoadSteps) & gZ.X.PlayerBound) ? CI = null : CI ??= performance.now(), null === qB && null === bB) return;
      null === jI || qI || (qI = !0, (0, Cp.z)("wasm_startup_loaded", jI));
      let gp = 0;
      null !== bB ? gp = -1 : !0 === (null === (op = MB) || void 0 === op ? void 0 : op.activated) && (gp = ~gZ.Y.TerrainDrawn);
      const Zp = pp.headerWord(gZ.J.LoadSteps) & gp & ~lI;
      if (0 === Zp) return;
      lI |= Zp;
      const Tp = performance.now();
      0 !== (Zp & gZ.Y.PlayerChunk) && (rI.done(), UI.playerChunk(Tp, document.hidden), vI = Gb(), (0, uZ.warmCrashCounts)());
      for (const zp of Qb(Zp))(0, Cp.z)(zp, Tp)
    }

    function hb() {
      return HB && tb()
    }

    function tb() {
      return Pa && eb()
    }

    function eb() {
      return null === na || na.startupDone
    }

    function fb(pp, op) {
      const gp = ra;
      (null === gp || void 0 === gp ? void 0 : gp.conn) === pp ? Kb(gp, op) : aB++
    }

    function Kb(pp, op) {
      const {
        ws: gp
      } = pp;
      return gp.readyState === WebSocket.OPEN ? (gp.send(op), !0) : gp.readyState === WebSocket.CONNECTING && pp.pendingBytes + op.byteLength <= YD ? (pp.pending.push(op.slice()), pp.pendingBytes += op.byteLength, !0) : (aB++, !1)
    }

    function Nb() {
      return null !== bB && hb()
    }

    function pj() {
      var pp, op, gp, Zp, Tp, zp, Op, Dp, ap, Bp, Ip, lp, bp, jp, qp, Cp, ip, Up, rp;
      GI = !0, JI.stop(), sI.end(), (0, fO.endLookDebugTake)(), gD = null, xl(), (0, Np.L)().unlockPointer(), (0, Np.K)(null), null === (pp = Ma) || void 0 === pp || pp(), Ma = null, null === (op = (0, po.t)()) || void 0 === op || op.followCursorAim(null), (0, Sg.w)(), (0, po.d)(), aa.stop(), null === (gp = OI) || void 0 === gp || gp(), OI = null, null === (Zp = DI) || void 0 === Zp || Zp(), DI = null, null === (Tp = aI) || void 0 === Tp || Tp(), aI = null,
        function() {
          var pp;
          lO = null, bO = null, null === (pp = jO) || void 0 === pp || pp.sessionStopped()
        }(), null === (zp = oI) || void 0 === zp || zp.stop(), oI = null, null === (Op = gI) || void 0 === Op || Op.stop(), gI = null, (0, IT.l)(null), null === (Dp = da) || void 0 === Dp || Dp(), da = null, null === (ap = Va) || void 0 === ap || ap.stop(), Va = null, null === (Bp = Fa) || void 0 === Bp || Bp.stop(), Fa = null, null !== (Ip = Oa) && void 0 !== Ip && null !== (lp = Ip.textures) && void 0 !== lp && lp.assets && (0, TO.h)(null), null === (bp = Oa) || void 0 === bp || bp.stop(), Oa = null, Da = null;
      const dp = Aa;
      Aa = null, dp && (dp.stop(), Cj(dp)), null === (jp = Ga) || void 0 === jp || jp.dispose(), Ga = null, null === (qp = wa) || void 0 === qp || qp.dispose(), wa = null, na = null, null === (Cp = ma) || void 0 === Cp || Cp(), ma = null, null === (ip = La) || void 0 === ip || ip(), La = null, null !== Na && (clearTimeout(Na), Na = null), null === (Up = ka) || void 0 === Up || Up.stop(), ka = null, al(), DO.b.release(), cl();
      const Vp = Wa;
      Wa = null;
      try {
        null === Vp || void 0 === Vp || Vp.dispose()
      } catch (vp) {
        console.warn(`${LD} the sky's images didn't release`, vp)
      }(0, Nz.e)(null), null === (rp = ga) || void 0 === rp || rp.pagePreviews().endSession(null === (0, Qo.n)())
    }

    function oj(pp) {
      if (!(0, Bp.e)() || null !== YI) return;
      let op = null,
        gp = null,
        Zp = !1,
        Tp = !1;
      const zp = {
        cancel: () => {
          var pp;
          Zp = !0, Tp || qO().releaseHeld(), null !== op && (clearTimeout(op), op = null), null === (pp = gp) || void 0 === pp || pp(), gp = null, YI === zp && (YI = null)
        }
      };
      YI = zp;
      let Op = performance.now();
      const Dp = () => {
          op = setTimeout(ap, 500)
        },
        ap = () => {
          var ap, Ip;
          if (op = null, Zp) return;
          const lp = (bp = function(pp) {
            var op, gp;
            const Zp = Ta;
            return {
              on: (0, Bp.e)(),
              playPage: MI,
              sessionLive: la && null !== Zp && !Zp.isStopped && !GI && !uI,
              inGame: null !== bB || null !== qB || null !== MB,
              replay: pp,
              leaveShown: null !== mB || null !== vB,
              socketOpen: null !== ra && !ra.left,
              leaveUnwalked: zB || oB || pB,
              previewsOpen: null !== ga && !ga.pagePreviews().canDropInstance(),
              previewsStopped: null !== (op = null === (gp = ga) || void 0 === gp ? void 0 : gp.pagePreviews().isStopped) && void 0 !== op && op,
              loaderCan: (0, Eo.c)()
            }
          }(pp())).on ? bp.playPage ? bp.sessionLive ? bp.inGame ? {
            reason: "inGame",
            wait: "never"
          } : bp.replay ? {
            reason: "replay",
            wait: "never"
          } : bp.leaveShown ? {
            reason: "leaveShown",
            wait: "never"
          } : bp.loaderCan ? bp.previewsStopped ? {
            reason: "previewsStopped",
            wait: "never"
          } : bp.socketOpen ? {
            reason: "socketOpen",
            wait: "poll"
          } : bp.leaveUnwalked ? {
            reason: "leaveUnwalked",
            wait: "poll"
          } : bp.previewsOpen ? {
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
          var bp;
          if (null === lp) return Tp = !0, zp.cancel(), void
          function() {
            var pp, op, gp, Zp, Tp, zp, Op, Dp;
            const ap = Ta;
            if (null === ap) return;
            const Bp = performance.now();
            let Ip = null;
            try {
              Ip = (0, Qo.o)()
            } catch {
              Ip = null
            }
            const lp = null === Ip ? 0 : Ip.buffer.byteLength / 1048576;
            ap.retire(), pj(), null === (pp = HI) || void 0 === pp || pp(), HI = null;
            const bp = null === (op = null === (gp = ga) || void 0 === gp ? void 0 : gp.pagePreviews().dropInstance()) || void 0 === op || op;
            null === (Zp = PI) || void 0 === Zp || null === (Tp = Zp.__destroy_into_raw) || void 0 === Tp || Tp.call(Zp), PI = null, Ta = null, Ia = null, eD = null, fD = null, HB = !1, xB = null, uB = null, pI = null, Ha = null, Pa = !1, ol.forgetInstance(), null === (zp = ga) || void 0 === zp || zp.pageBuiltInAnimationPack().forgetInstance(), null === (Op = Hg.wasmNetReady) || void 0 === Op || Op.call(Hg, (() => 0)), delete window[uO], ya = null;
            const jp = mI;
            if (mI = null, WI = null === jp ? 0 : Ag(jp), null === (Dp = XI) || void 0 === Dp || Dp.remove(), XI = null, !bp) return void zb("the previews kept the page's renderer as the core recycled");
            try {
              var qp;
              null === (qp = Ip) || void 0 === qp || qp.grow(0)
            } catch (Cp) {
              console.warn(`${LD} the old core's memory would not detach its views`, Cp)
            }
            if (!(0, Eo.r)()) return void zb("the loader kept the core's instance as it recycled");
            Ip = null, la = !1, qa = ja(), GI = !1, uI = !0, xI++, aa.resume(), (0, sO.e)(), globalThis.__bloxdCoreRecycles = xI, console.info(`${LD} core recycled: ${lp.toFixed(1)} MiB wasm memory dropped in ${Math.round(performance.now()-Bp)} ms`)
          }();
          const jp = null !== (ap = null === (Ip = ga) || void 0 === Ip ? void 0 : Ip.pagePreviews()) && void 0 !== ap ? ap : null;
          if ("previews" !== lp.wait || null === jp) return "poll" !== lp.wait || performance.now() - Op >= 15e3 ? (zp.cancel(), void console.info(`${LD} core kept: ${lp.reason}`)) : void Dp();
          gp = jp.onIdle((() => {
            gp = null, Zp || (Op = performance.now(), Dp())
          }))
        };
      (0, Bp.d)().then((pp => {
        if (!Zp) {
          if (null !== pp) return zp.cancel(), void console.info(`${LD} core kept: ${pp}`);
          Op = performance.now(), Dp()
        }
      }))
    }

    function gj() {
      aa.freeSounds()
    }

    function Zj() {
      var pp;
      if (null === (pp = YI) || void 0 === pp || pp.cancel(), !uI) return;
      uI = !1;
      const op = performance.now();
      NI(wI, (() => {})), qa.then((pp => {
        console.info(`${LD} core rebooted after recycle ${xI}: ${null===pp?"failed":"running"} in ${Math.round(performance.now()-op)} ms`)
      }))
    }

    function Tj(pp, op) {
      var gp, Zp;
      const Tp = null !== (gp = null === (Zp = Aa) || void 0 === Zp ? void 0 : Zp.details()) && void 0 !== gp ? gp : {},
        zp = pp.site === MD || pp.site === nD || pp.site === uZ.RENDER_RELOAD_SITE || pp.site === XD ? pp.error instanceof WebAssembly.RuntimeError || pp.error instanceof lZ.d : !(0, CZ.H)(pp.error) && (0, rZ.O)(pp);
      zp && pp.error instanceof Error && (0, Qo.Q)(pp.error);
      const Op = zp || pp.site === rZ.B ? (0, uZ.readTrap)(pp.error) : null,
        Dp = null !== Op && (0, zZ.e)(Op.kind, Op.refusedBytes) ? Op.refusedBytes : 0,
        ap = (0, GZ.p)(),
        Bp = null === ya ? (0, hz.r)(function() {
          try {
            return (0, Qo.o)().buffer.byteLength
          } catch {
            return 0
          }
        }(), Dp, ap) : ya.ceilingMayRefuse(Dp, ap),
        Ip = Dp > 0 && !Bp && Ob() && !(0, sO.g)() ? (0, GZ.t)() : void 0;
      var lp;
      if (pj(), (0, sO.g)()) return kI.releaseNow(), console.warn(`${LD} the session stopped at ${pp.site} as the page reloads`, pp.error), void((0, CZ.H)(pp.error) || (null === (lp = pp.header) || void 0 === lp ? void 0 : lp.lastError) === oZ.L.CoreBusy || (0, uZ.reportStoppedCore)(pp, op, Op, {
        memoryDetails: Tp,
        memoryStep: Ip
      }));
      (0, uZ.showCrash)(pp, op, Op, {
        memoryDetails: Tp,
        memoryStep: Ip
      })
    }

    function zj(pp) {
      var op, gp;
      let {
        text: Zp,
        reload: Tp,
        stillBlocked: zp
      } = pp;
      if (cI) return;
      cI = !0, rI.done(), (0, tZ.ib)(), null === (op = mB) || void 0 === op || op.abort(), mB = null, DO.b.release();
      const Op = MI ? null !== (gp = Zp.cancel) && void 0 !== gp ? gp : "general:back" : null;
      !async function(pp, op, gp) {
        let Zp = pp;
        for (; await Po(Zp) && op;) {
          if (null === gp || sg(!1) || sg(!0)) return void(0, Ro.j)();
          Zp = gp
        }
        MI && (0, Ro.f)("/")
      }({
        ...Zp,
        cancel: Op
      }, Tp, null === zp ? null : {
        ...zp,
        cancel: Op
      })
    }

    function Oj(pp, op) {
      const gp = performance.now();
      return !(gp - OB[pp] < xD) && (OB[pp] = gp, console.warn(`${LD} ${op}`), !0)
    }

    function Dj(pp) {
      const {
        input: op,
        net: gp,
        worker: Zp
      } = pp.rings, Tp = pp.optionsDropped, zp = op.dropped + Tp + gp.dropped + Zp.dropped + aB;
      zp !== DB && Oj("dropped", `${zp} records dropped so far (input ${op.dropped}, options ${Tp}, net ${gp.dropped}, worker ${Zp.dropped}, net-out ${aB})`) && (DB = zp)
    }

    function aj() {
      var pp, op;
      const gp = (0, hZ.f)();
      if (null === gp) return null;
      const Zp = (0, BO.i)((0, gT.k)(gp), qO().distanceCeiling());
      return {
        ...Zp,
        horizontal: Math.min(Zp.horizontal, null !== (pp = null === (op = Aa) || void 0 === op ? void 0 : op.shedDistanceInUse()) && void 0 !== pp ? pp : 1 / 0)
      }
    }

    function Bj(pp) {
      var op;
      return (null === (op = mI) || void 0 === op ? void 0 : op.surface) === pp
    }
    const Ij = new WeakSet;

    function lj(pp) {
      var op, gp;
      return {
        samples: HB ? NB : null,
        sunShadows: pp,
        renderDistance: null !== (op = null === (gp = aj()) || void 0 === gp ? void 0 : gp.horizontal) && void 0 !== op ? op : null
      }
    }

    function bj(pp) {
      CB = pp, (0, tZ.X)()
    }

    function jj() {
      var pp, op, gp;
      const Zp = aj();
      return {
        ...null === (pp = Aa) || void 0 === pp ? void 0 : pp.pageKillSnapshot(),
        renderDistance: null !== (op = null === Zp || void 0 === Zp ? void 0 : Zp.horizontal) && void 0 !== op ? op : null,
        renderDistanceVertical: null !== (gp = null === Zp || void 0 === Zp ? void 0 : Zp.vertical) && void 0 !== gp ? gp : null,
        chunkCap: sa,
        budgetBasis: Ja,
        renderBackend: (0, sO.R)(),
        adPreload: iB,
        ...qO().snapshot(),
        ...xI > 0 && {
          coreRecycles: xI
        },
        ...(0, eZ.c)(CB)
      }
    }

    function qj() {
      var pp, op, gp, Zp;
      if (null === Aa) return uI ? function() {
        const pp = new tO.b(null, {
            storedChunks: () => 0,
            gpuBytes: () => WI,
            jsHeapBytes: tO.j,
            jsHeapFloorBytes: (0, tO.h)((0, NZ.c)())
          }),
          op = (0, Qo.N)() ? (0, Qo.o)().buffer.byteLength : 0;
        return pp.read(op), {
          wasmMainMiB: Math.round(op / 1048576 * 10) / 10,
          wasmWorkersMiB: 0,
          coreRecycles: xI,
          ...pp.snapshot(),
          renderBackend: (0, sO.R)(),
          dpr: window.devicePixelRatio
        }
      }() : {};
      const Tp = null !== (pp = null === (op = pI) || void 0 === op ? void 0 : op.canvas) && void 0 !== pp ? pp : null;
      return {
        ...Aa.pageKillSnapshot(),
        renderBackend: (0, sO.R)(),
        canvasW: null !== (gp = null === Tp || void 0 === Tp ? void 0 : Tp.width) && void 0 !== gp ? gp : null,
        canvasH: null !== (Zp = null === Tp || void 0 === Tp ? void 0 : Tp.height) && void 0 !== Zp ? Zp : null,
        canvasMP: null === Tp ? null : Math.round(Tp.width * Tp.height / 1e5) / 10,
        dpr: window.devicePixelRatio,
        msaa: null === Tp ? null : NB,
        ...xI > 0 && {
          coreRecycles: xI
        }
      }
    }

    function Cj(pp) {
      var op;
      console.info(`${LD} wasm memory at the session's end`, pp.details());
      const {
        wasmMainMiB: gp,
        wasmWorkersMiB: Zp,
        peakStoredChunks: Tp
      } = pp.pageKillSnapshot(), zp = navigator.deviceMemory;
      (0, rp.logClientMeasurement)("wasm_memory_end", {
        wasmMainMiB: gp,
        wasmWorkersMiB: Zp,
        peakStoredChunks: Tp
      }, {
        client: "wasm",
        renderBackend: null !== (op = (0, sO.R)()) && void 0 !== op ? op : "none",
        os: (0, fZ.getOperatingSystem)(),
        deviceMemory: String(null !== zp && void 0 !== zp ? zp : "unreported")
      })
    }

    function ij() {
      null !== Aa && (Aa.refreshStats(), Cj(Aa))
    }

    function Uj(pp, op) {
      if (!pp.isStopped) try {
        op()
      } catch (gp) {
        pp.crash(rZ.C, gp)
      }
    }

    function rj() {
      return va ??= gp.e(96).then((() => gp(55616))).catch((pp => {
        throw va = null, pp
      })), va
    }
    async function dj() {
      const {
        createWorldgenWorker: pp,
        worldgenWorkerReady: op
      } = await rj();
      return await op(), pp
    }

    function Vj(pp) {
      var op;
      null === (op = va) || void 0 === op || op.then(pp, (() => {}))
    }
    const vj = {
      joined: () => bB,
      halted: () => GI
    };

    function Sj() {
      return performance.now() - Math.max(ea, fa) >= QD
    }

    function Rj(pp) {
      const op = document.hidden || Ka ? "all" : "budget";
      Ka = !0;
      const gp = Jb(pp, !1, op);
      var Zp;
      gp && (Dj(pp), null === (Zp = Aa) || void 0 === Zp || Zp.afterFrame());
      return gp
    }

    function Fj(pp) {
      pp.isStopped || 0 === pp.rings.net.cursor || Sj() && !Rj(pp) || pp.rings.net.cursor > 0 && performance.now() - fa >= QD / 2 && function(pp) {
        Na ??= setTimeout((() => {
          Na = null, Fj(pp)
        }), QD)
      }(pp)
    }

    function Aj(pp, op) {
      return async function(pp, op, gp) {
        let {
          stop: Zp,
          stillWanted: Tp,
          beforeReload: zp
        } = gp;
        const Op = await (0, sz.l)(pp, {
          stillWanted: Tp,
          beforeReload: async () => {
            Zp(), await Promise.all([(0, uZ.flushCrashReports)(Ro.e), null === zp || void 0 === zp ? void 0 : zp()])
          },
          reload: Ro.j
        });
        return Op || op(), Op
      }(pp, op, {
        ...arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        stop: pj
      })
    }
    let yj = !1;

    function sj() {
      return yj = !0, async function(pp, op, Zp) {
        const {
          gamePackSource: Tp
        } = await gp.e(151).then((() => gp(43279)));
        await ib.packStep(pp, ((gp, zp) => gp.packForGame(pp, Tp(op), zp, Zp)), Zp)
      }(...arguments)
    }

    function Jj(pp) {
      ! function(pp, op) {
        pp((pp => {
          null === pp || void 0 === pp || pp.subscribe((pp => {
            let {
              pack: gp,
              gameSource: Zp
            } = pp;
            op(null === Zp || null === gp ? null : {
              pack: gp,
              source: "" === Zp ? null : Zp
            })
          }))
        }))
      }(jb, pp)
    }
    let Lj = !1,
      kj = null,
      Mj = !1,
      nj = !1;

    function Xj() {
      var pp;
      Lj || (Lj = !0, Go = (pp, op) => (0, Jo.y)(Lo.f.get().getCurrentLanguageCode(), pp, op), KI("play", vo), (0, jp.n)(new hj), Dp.gameBridge.attach(ao), Pj().catch((() => {})), (0, po.v)((pp => {
        no(pp.setTextHost)
      })), pp = cj, WB.add(pp), function(pp) {
        for (const op of ua) pp(op);
        Ya.add(pp)
      }((pp => {
        Wj(mj[pp])
      })))
    }
    const mj = {
      booted: zp.o.INITIALISE_NOA,
      texturesIn: zp.o.REGISTRATION,
      modelsIn: zp.o.SETUP_LIFEFORMS
    };

    function Wj(pp) {
      ap.e.Zl("matchmakeAndPlayStepCompleted", {
        step: pp,
        totalSubSteps: 1
      })
    }

    function cj(pp) {
      if (!Mj) return;
      const {
        gameNameWithVariation: op,
        lobbyName: gp
      } = (0, jp.b)();
      if (pp.code === Zp.d.serverUpdating.code && !(0, jp.j)()) return (new hj).leaveLive(), void wj(op, gp);
      hp.d.leftGame(op, pp.code), ap.e.Zl("unwantedLeftGame", {
        reason: Gj(pp),
        requiresRefresh: pp.requiresRefresh,
        canReconnect: null !== pp.reconnect,
        automaticallyReconnect: pp.reconnecting,
        canPlayAgain: pp.canPlayAgain,
        gameNameWithVariation: op,
        lobbyName: gp,
        leaveCode: pp.code
      }), (new hj).leaveLive()
    }

    function Gj(pp) {
      return null !== pp.reasonKey ? {
        translationKey: pp.reasonKey
      } : "gameOrPluginKick" === pp.name ? (0, Ho.b)(pp.reason) : `You have disconnected from the server.\n${pp.reason}`
    }

    function wj(pp, op) {
      var Zp;
      Zp = (0, Ip.t)(pp, op), Promise.resolve().then((() => gp(2023))).then((pp => {
        let {
          navigatePreserveSearch: op
        } = pp;
        op(Zp)
      })).catch((pp => {
        console.warn("[bloxd-wasm-client] the page's router didn't navigate: loading the page instead", pp), (0, Ro.f)(Zp)
      }))
    }

    function Pj() {
      return kj ??= Promise.all([gp.e(97), gp.e(98), gp.e(101), gp.e(100), gp.e(102), gp.e(99), gp.e(119), gp.e(329), gp.e(330), gp.e(118), gp.e(311), gp.e(300), gp.e(123), gp.e(61)]).then((() => gp(43213))).then((pp => {
        try {
          pp.attachPlayGameSources()
        } catch (op) {
          throw console.error("[bloxd-wasm-client] the play sources did not attach", op),
            function(pp) {
              qa.then((op => {
                null === op || op.isStopped || GI ? console.warn(`${LD} the play sources threw as they attached, after the client stopped`, pp) : Tj({
                  site: XD,
                  error: pp,
                  header: null
                }, Ba)
              }))
            }(op), op
        }
      }), (pp => {
        throw kj = null, new po.b(pp)
      })), kj
    }

    function Hj() {
      const pp = (0, Io.e)().catch((pp => {
        throw new po.b(pp)
      }));
      return Promise.all([Pj(), pp]).then((() => {}))
    }
    async function uj(pp, op) {
      Xj(), yj = !0, Mj = !0;
      let gp = {
          place: pp.place,
          matchedAt: pp.matchedAt
        },
        Op = pp.place.gameNameWithVariation;
      const Dp = (0, bp.f)();
      let ap = null;
      const Bp = await Zl({
        matchmake: async () => {
          let op = gp;
          if (gp = null, null === op) {
            const gp = await pp.rematch();
            if (gp.isError()) throw ap = gp.asError().forward(), new Error(gp.asError().message);
            op = {
              place: gp.getValue(),
              matchedAt: performance.now()
            }
          }
          Op = op.place.gameNameWithVariation, await (0, ip.g)();
          return {
            target: await (0, qo.i)(pp.userContext, op.place, qb(), Dp),
            matchedAt: op.matchedAt,
            freshMs: qo.e
          }
        },
        pageReady: Hj,
        onFailure: (pp, op) => {
          null === ap && function(pp, op) {
            rI.done(), (0, uZ.reportPageJoinFailure)(pp, Ba, op)
          }(pp, {
            sinceJoinStartMs: op,
            game: Op
          })
        },
        rejoin: () => () => {},
        invalidateTrafficCode: () => pp.userContext.invalidateTrafficCode(),
        signal: op
      });
      switch (Bp.kind) {
        case "joined":
          if (Dp) {
            setTimeout((() => {
              Pp.ready()
            }), 0);
            const {
              game: pp
            } = Bp;
            (0, bp.s)((() => {
              pp.endJoinAd() && ((0, Cp.q)(), Pp.adEnded())
            }))
          }
          return nj || (nj = !0, Qp.j.setItem(Yp.Hb, Qp.j.getItem(Yp.Hb) + 1), (0, xp.is99NightsCrazyGamesBundle)() && Qp.j.setItem(Yp.Eb, Qp.j.getItem(Yp.Eb) + 1)), Mj ? (Wj(zp.o.CONNECT_TO_GAME_SERVER), Wj(zp.o.SHADER_PACK), function() {
            var pp, op;
            return null !== (pp = null === (op = Ha) || void 0 === op ? void 0 : op.runsInJoinedGame()) && void 0 !== pp && pp
          }() && (0, Hp.reportShaderPackSession)(pp.userContext, Op).catch((pp => {
            console.error("Failed to report the shader pack session", pp)
          })), function() {
            const pp = function() {
              var pp, op;
              return null !== (pp = null === (op = Ha) || void 0 === op ? void 0 : op.couldntRunInJoinedGame()) && void 0 !== pp ? pp : null
            }();
            null !== pp && (0, Hp.reportShaderPackCouldntRun)(pp)
          }(), Tp.b.value(void 0)) : Ej("The server ended the game as it joined");
        case "failed":
          if (!Bp.reloading) {
            if (null !== ap) return ap;
            if ((Bp.error instanceof bo.n || Bp.error instanceof bo.b) && Bp.error.code === Zp.d.serverUpdating.code) {
              if (op.aborted) return Ej("Left the game while it loaded");
              const {
                gameNameWithVariation: pp,
                lobbyName: gp
              } = (0, jp.b)();
              return wj(pp, gp), Ej("The server is updating")
            }
            return Bp.error instanceof So.e ? Tp.b.errorWithCode(Bp.error.messageKey, zp.o.SHADER_PACK, {
              severity: "medium"
            }) : Tp.b.errorWithCode(function(pp) {
              if (pp instanceof bo.u || pp instanceof fp.g) return pp.message;
              if (Yj(pp)) return (0, Bo.i)(pp.code, pp.serverText);
              return Bo.e
            }(Bp.error), zp.o.CONNECT_TO_GAME_SERVER, {
              error: xj(Bp.error) ? Bp.error : void 0,
              severity: Qj(Bp.error),
              gameServerUnreachable: (0, jo.e)(Bp.error),
              joinFailure: (0, jo.l)(Bp.error),
              rematch: (0, tp.e)(Bp.error),
              gameRefused: (0, ep.e)(Bp.error)
            })
          }
          return Ej("Reloading into the new build");
        case "stopped":
          return Ej("The game client stopped, and shows why");
        case "Qo":
          return Ej("Left the game while it loaded")
      }
    }

    function Yj(pp) {
      return pp instanceof bo.n || pp instanceof bo.b && "attach" !== pp.stage
    }

    function xj(pp) {
      return !(pp instanceof bo.u) && !Yj(pp) && void 0 === (0, jo.e)(pp)
    }

    function Qj(pp) {
      return Yj(pp) ? pp instanceof bo.b && (0, Bo.g)(pp.code).requiresRefresh ? "medium" : "low" : xj(pp) || pp instanceof bo.u ? "medium" : "low"
    }

    function Ej(pp) {
      return Tp.b.errorWithCode(pp, zp.o.CONNECT_TO_GAME_SERVER, {
        severity: "low",
        Qo: !0
      })
    }
    class hj {
      leave(pp) {
        if ((0, Kp.c)()) {
          var op, gp;
          if ((0, Op.d)()) return;
          (0, qp.c)(!0 === (null === (op = (0, Kp.h)()) || void 0 === op || null === (gp = op.currentViewer) || void 0 === gp ? void 0 : gp.unsavedChanges), pp)
        } else this.leaveLive()
      }
      leaveLive() {
        var pp;
        yj && (null === (pp = qb()) || void 0 === pp || pp.endGamePack());
        if (!Mj) return;
        Mj = !1, (0, Ep.e)();
        try {
          var op;
          null === (op = (0, po.t)()) || void 0 === op || op.clearWasmCameraScreen()
        } catch (Zp) {
          console.error("[bloxd-wasm-client] the camera screen didn't clear", Zp)
        }
        const {
          gameNameWithVariation: gp
        } = (0, jp.b)();
        try {
          rl((0, Bp.e)())
        } finally {
          (0, jp.o)({
            websocketUrl: null
          }), ap.e.Zl("leaveGame", {
            gameNameWithVariation: gp
          }), (0, lp.X)(), oj(Kp.c)
        }
      }
      isReplay() {
        return (0, Kp.c)()
      }
    }
  },
  43113: (pp, op, gp) => {
    gp.d(op, {
      d: () => Tp,
      h: () => Zp,
      j: () => Dp,
      m: () => Op
    });
    const Zp = 12e4,
      Tp = 3e4,
      zp = {
        hidden: () => "undefined" !== typeof document && document.hidden,
        listen: pp => "undefined" === typeof document ? () => {} : (document.addEventListener("visibilitychange", pp), () => {
          document.removeEventListener("visibilitychange", pp)
        })
      };

    function Op(pp) {
      return `it sent no start within ${Math.round(pp)} ms`
    }
    class Dp {
      constructor(pp, op) {
        let gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => performance.now(),
          Zp = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : zp;
        this.timeoutMs = pp, this.onTimeout = op, this.now = gp, this.visibility = Zp, this.timer = null, this.counted = 0, this.step = null, this.unlisten = void 0, this.unlisten = Zp.listen((() => {
          this.onVisibility()
        })), Zp.hidden() || this.next()
      }
      cancel() {
        this.pause(), this.unlisten()
      }
      onVisibility() {
        this.visibility.hidden() ? (this.counted += this.credit(), this.pause()) : null === this.timer && this.next()
      }
      credit() {
        const pp = this.step;
        return null === pp ? 0 : Math.min(this.now() - pp.at, pp.ms)
      }
      pause() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null), this.step = null
      }
      next() {
        const pp = this.timeoutMs - this.counted;
        if (pp <= 0) return void this.arm(1e3, (() => {
          this.cancel(), this.onTimeout(this.counted)
        }));
        const op = Math.min(pp, 5e3);
        this.step = {
          at: this.now(),
          ms: op
        }, this.arm(op, (() => {
          this.counted += this.credit(), this.step = null, this.next()
        }))
      }
      arm(pp, op) {
        this.timer = setTimeout((() => {
          this.timer = null, op()
        }), pp)
      }
    }
  },
  37808: (pp, op, gp) => {
    gp.d(op, {
      b: () => Tp
    });
    var Zp = gp(937);

    function Tp(pp) {
      return [Math.max(Zp.e.maxChunkHorizAddDistance, pp[0]), Math.max(Zp.e.maxChunkVertAddDistance, pp[1])]
    }
  },
  43063: (pp, op, gp) => {
    gp.d(op, {
      d: () => Zp
    });
    const Zp = {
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
for (const pp in modules) Object.freeze(modules[pp]);