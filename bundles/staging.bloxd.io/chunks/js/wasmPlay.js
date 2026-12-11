export const id = 88;
export const ids = [87, 88];
export const modules = {
  42139: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      d: () => Kx,
      f: () => rx
    });
    const Kx = "The world isn't loaded, so no blocks can be seen.",
      rx = "The world isn't loaded, so nothing in it can be seen."
  },
  40979: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      e: () => px,
      h: () => Bx,
      k: () => hx,
      m: () => Tx,
      o: () => cx,
      p: () => fx
    });
    var Kx = Hx(76),
      rx = Hx(891);
    const vx = {
      frame: xx => {
        const Ex = requestAnimationFrame((() => {
          xx()
        }));
        return () => {
          cancelAnimationFrame(Ex)
        }
      },
      afterFrame: xx => {
        const Ex = setTimeout(xx, 0);
        return () => {
          clearTimeout(Ex)
        }
      },
      hidden: () => "hidden" === document.visibilityState
    };
    class Bx {
      constructor() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : rx.e,
          Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : vx,
          Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {};
        this.idle = xx, this.page = Ex, this.onHiddenMount = Hx, this.waiting = [], this.cancelIdle = null, this.cancelFrame = null, this.cancelAfterFrame = null, this.starvedFrames = 0, this.starvedFramesToMount = 4, this.shown = !1, this.allMounted = [], this.finishing = !1
      }
      request(xx) {
        let Ex = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this.shown ? (xx(), () => {}) : (Ex ? this.waiting.unshift(xx) : this.waiting.push(xx), this.schedule(), () => {
          const Ex = this.waiting.indexOf(xx);
          Ex >= 0 && (this.waiting.splice(Ex, 1), this.settle())
        })
      }
      show() {
        this.shown = !0, this.allMounted.length = 0, this.mountWhile((() => !0))
      }
      finish(xx) {
        this.finishing = !0, this.allMounted.length = 0;
        const Ex = () => {
          this.mountWhile((() => this.page.hidden())), this.shown || 0 === this.waiting.length ? xx() : (this.mountForTask((() => !this.shown)), this.page.afterFrame(Ex))
        };
        this.shown || 0 === this.waiting.length || this.page.hidden() ? Ex() : this.page.afterFrame(Ex)
      }
      whenAllMounted(xx) {
        return this.shown || this.finishing ? () => {} : 0 === this.waiting.length ? (xx(), () => {}) : (this.allMounted.push(xx), () => {
          const Ex = this.allMounted.indexOf(xx);
          Ex >= 0 && this.allMounted.splice(Ex, 1)
        })
      }
      hurry() {
        1 !== this.starvedFramesToMount && (this.starvedFramesToMount = 1, this.schedule())
      }
      mountForTask() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : () => !0;
        const Ex = performance.now();
        for (; this.waiting.length > 0 && xx() && (this.mountNext(), !(performance.now() - Ex >= 30)););
      }
      mountWhile(xx) {
        for (; this.waiting.length > 0 && xx();) this.mountNext()
      }
      schedule() {
        0 !== this.waiting.length && (this.cancelIdle ??= this.idle((xx => {
          this.cancelIdle = null, this.mountForTask((() => xx.timeRemaining() >= 8)), this.schedule()
        })), this.cancelFrame ??= this.page.frame((() => {
          this.cancelFrame = null, this.starvedFrames++, this.starvedFrames >= this.starvedFramesToMount && (this.cancelAfterFrame ??= this.page.afterFrame((() => {
            this.cancelAfterFrame = null, this.mountForTask(), this.schedule()
          }))), this.schedule()
        })))
      }
      mountNext() {
        this.starvedFrames = 0;
        const xx = this.waiting.shift(),
          Ex = !this.shown,
          Hx = performance.now();
        try {
          xx()
        } finally {
          Ex && this.onHiddenMount(performance.now() - Hx), this.settle()
        }
      }
      settle() {
        if (0 === this.waiting.length) {
          this.stop();
          for (const xx of this.allMounted.splice(0)) xx()
        }
      }
      stop() {
        var xx, Ex, Hx;
        null === (xx = this.cancelIdle) || void 0 === xx || xx.call(this), this.cancelIdle = null, null === (Ex = this.cancelFrame) || void 0 === Ex || Ex.call(this), this.cancelFrame = null, null === (Hx = this.cancelAfterFrame) || void 0 === Hx || Hx.call(this), this.cancelAfterFrame = null
      }
    }
    let ox = null;

    function fx(xx) {
      return ox = xx, () => {
        ox === xx && (ox = null)
      }
    }

    function cx() {
      var xx;
      null === (xx = ox) || void 0 === xx || xx.hurry()
    }

    function Tx(xx) {
      null !== ox ? ox.finish(xx) : xx()
    }
    const px = (0, Kx.createContext)(null);

    function hx(xx) {
      let {
        children: Ex,
        first: Hx = !1
      } = xx;
      const rx = (0, Kx.useContext)(px),
        [vx, Bx] = (0, Kx.useState)(null === rx);
      return (0, Kx.useEffect)((() => {
        if (!vx && null !== rx) return rx.request((() => {
          Bx(!0)
        }), Hx)
      }), [Hx, vx, rx]), vx ? (0, Kx.createElement)(Kx.Fragment, null, Ex) : null
    }
  },
  11533: (xx, Ex, Hx) => {
    function Kx(xx, Ex) {
      return 0 === xx.length ? 0 : xx[Math.min(xx.length - 1, Math.floor(Ex * xx.length))]
    }

    function rx(xx) {
      return xx.toFixed(1)
    }
    Hx.d(Ex, {
      c: () => rx,
      f: () => Kx
    })
  },
  37567: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      c: () => vx
    });
    const Kx = {
        yaw: .61 * Math.PI,
        pitch: Math.PI / 2.05,
        radius: 30,
        target: [0, 0, 0]
      },
      rx = {
        ...Kx,
        radius: 33,
        target: [0, 3.9, 0]
      },
      vx = {
        player: Kx,
        store: rx,
        showcase: {
          ...rx,
          target: [0, 1.9, 0]
        }
      }
  },
  37331: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      e: () => Kx
    });
    const Kx = new Set(["chunkBorders"])
  },
  40803: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      d: () => rx,
      h: () => Kx
    });
    const Kx = 3,
      rx = {
        recording: !1,
        clipping: !1,
        hasClipBuffer: !1,
        seconds: 0
      }
  },
  37564: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      c: () => vx,
      f: () => cx
    });
    var Kx = Hx(1891),
      rx = Hx(37567);

    function vx(xx) {
      var Ex;
      return {
        ...rx.c.store,
        yaw: rx.c.store.yaw + (null !== (Ex = Kx.b[xx].previewYaw) && void 0 !== Ex ? Ex : 0)
      }
    }

    function Bx(xx, Ex) {
      xx instanceof Promise ? xx.then(Ex).catch((xx => {
        console.error("Couldn't open the preview", xx)
      })) : Ex(xx)
    }
    class ox {
      constructor(xx) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, Bx(xx, (xx => {
          this.closed ? xx.close() : (this.opened = xx, null !== this.size && xx.resize(this.size.width, this.size.height), null !== this.view && xx.show(this.view))
        }))
      }
      show(xx) {
        var Ex;
        this.view = xx, null === (Ex = this.opened) || void 0 === Ex || Ex.show(xx)
      }
      resize(xx, Ex) {
        var Hx;
        this.size = {
          width: xx,
          height: Ex
        }, null === (Hx = this.opened) || void 0 === Hx || Hx.resize(xx, Ex)
      }
      close() {
        var xx;
        this.closed = !0, null === (xx = this.opened) || void 0 === xx || xx.close(), this.opened = null
      }
    }
    class fx {
      constructor(xx) {
        this.ready = void 0, this.opened = null, this.size = null, this.cosmetics = new Map, this.armour = null, this.parked = !1, this.still = !1, this.closed = !1, this.ready = Promise.resolve(xx).then((xx => xx.ready)), Bx(xx, (xx => {
          if (this.closed) xx.close();
          else {
            this.opened = xx, null !== this.size && xx.resize(...this.size);
            for (const [Ex, Hx] of this.cosmetics) xx.setCosmetic(Ex, Hx);
            null !== this.armour && xx.setArmour(this.armour), this.still && xx.setStill(!0), this.parked && xx.setParked(!0)
          }
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var xx, Ex;
        return null !== (xx = null === (Ex = this.opened) || void 0 === Ex ? void 0 : Ex.isReady()) && void 0 !== xx && xx
      }
      setCosmetic(xx, Ex) {
        var Hx;
        this.cosmetics.set(xx, Ex), null === (Hx = this.opened) || void 0 === Hx || Hx.setCosmetic(xx, Ex)
      }
      setNametag(xx) {
        var Ex;
        null === (Ex = this.opened) || void 0 === Ex || Ex.setNametag(xx)
      }
      playEmote(xx) {
        var Ex;
        null === (Ex = this.opened) || void 0 === Ex || Ex.playEmote(xx)
      }
      setArmour(xx) {
        var Ex;
        this.armour = xx, null === (Ex = this.opened) || void 0 === Ex || Ex.setArmour(xx)
      }
      setParked(xx) {
        var Ex;
        this.parked = xx, null === (Ex = this.opened) || void 0 === Ex || Ex.setParked(xx)
      }
      setStill(xx) {
        var Ex;
        this.still = xx, null === (Ex = this.opened) || void 0 === Ex || Ex.setStill(xx)
      }
      setOrbit(xx) {
        var Ex;
        null === (Ex = this.opened) || void 0 === Ex || Ex.setOrbit(xx)
      }
      resetCamera() {
        var xx;
        null === (xx = this.opened) || void 0 === xx || xx.resetCamera()
      }
      async untilDrawn(xx) {
        var Ex;
        await this.ready, await (null === (Ex = this.opened) || void 0 === Ex ? void 0 : Ex.untilDrawn(xx))
      }
      resize() {
        for (var xx, Ex = arguments.length, Hx = new Array(Ex), Kx = 0; Kx < Ex; Kx++) Hx[Kx] = arguments[Kx];
        this.size = Hx, null === (xx = this.opened) || void 0 === xx || xx.resize(...Hx)
      }
      close() {
        var xx;
        this.closed = !0, null === (xx = this.opened) || void 0 === xx || xx.close(), this.opened = null
      }
    }
    const cx = new class {
      constructor() {
        this.host = null, this.makeDefault = null
      }
      setHost(xx) {
        this.host = xx
      }
      setDefaultHost(xx) {
        this.makeDefault = xx
      }
      current() {
        if (null === this.host) {
          if (null === this.makeDefault) throw new Error("no preview host");
          this.host = this.makeDefault()
        }
        return this.host
      }
      openMob(xx) {
        return new ox(this.current().openMob(xx))
      }
      openPet(xx) {
        return new ox(this.current().openPet(xx))
      }
      openMobLineup(xx) {
        return new ox(this.current().openMobLineup(xx))
      }
      client() {
        return this.current().client
      }
      sharesCharacter() {
        return !0 === this.current().sharesCharacter
      }
      openCharacter(xx, Ex) {
        return new fx(this.current().openCharacter(xx, Ex))
      }
    }
  },
  42223: (xx, Ex, Hx) => {
    Hx.r(Ex), Hx.d(Ex, {
      reportShaderPackCouldntRun: () => px,
      reportShaderPackFailedInGame: () => hx,
      reportShaderPackSession: () => Px
    });
    var Kx = Hx(727),
      rx = Hx(864),
      vx = Hx(1828),
      Bx = Hx(2225),
      ox = Hx(1834),
      fx = Hx(40441),
      cx = Hx(1171),
      Tx = Hx(5269);

    function px(xx) {
      (0, Bx.reportClientError)("matchmake_failed", xx, Kx.q[Kx.q.SHADER_PACK])
    }

    function hx() {
      px("shaderPack:failedToCompile"), Tx.shaderPackPage.loadActivePreset().then((async xx => {
        if (null !== xx && void 0 !== xx && xx.presetCopy) {
          const {
            turnOffFailedPreset: Ex
          } = await Hx.e(174).then((() => Hx(9069)));
          await Ex(xx.presetCopy)
        }
      })).catch((xx => {
        console.error("Failed to turn off the shader pack preset", xx)
      }))
    }
    async function Px(xx, Ex) {
      var Hx;
      const Kx = null === (Hx = await Tx.shaderPackPage.preload()) || void 0 === Hx ? void 0 : Hx.listing,
        Bx = (0, fx.d)();
      Kx && null !== Bx && await ox.d.reportShaderPackSession(xx, {
        packId: Kx.packId,
        sourceHash: Kx.sourceHash,
        game: (0, vx.i)(Ex, rx.y, "other"),
        playSessionId: Bx,
        visitSessionId: (0, cx.getVisitSessionId)()
      })
    }
  },
  11739: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      c: () => fx,
      d: () => Bx,
      e: () => ox,
      h: () => vx
    });
    let Kx = Promise.resolve(),
      rx = !1;

    function vx(xx) {
      Kx = xx, rx = !1;
      const Ex = () => {
        Kx === xx && (rx = !1)
      };
      xx.then(Ex, Ex)
    }

    function Bx() {
      return Kx
    }

    function ox() {
      rx = !0
    }

    function fx() {
      return rx
    }
  },
  40455: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      d: () => ox,
      f: () => Bx,
      j: () => fx,
      l: () => cx
    });
    let Kx = 0;
    const rx = new Set;

    function vx() {
      for (const xx of [...rx]) xx()
    }

    function Bx(xx) {
      let Ex = !0;
      Kx++, 1 === Kx && vx();
      const Hx = () => {
        Ex && (Ex = !1, null === xx || void 0 === xx || xx.removeEventListener("abort", Hx), Kx--, 0 === Kx && vx())
      };
      return null !== xx && void 0 !== xx && xx.aborted ? Hx() : null === xx || void 0 === xx || xx.addEventListener("abort", Hx, {
        once: !0
      }), Hx
    }

    function ox(xx, Ex) {
      const Hx = Bx(Ex);
      return xx.then(Hx, Hx), xx
    }

    function fx() {
      return Kx > 0
    }

    function cx(xx) {
      return rx.add(xx), () => {
        rx.delete(xx)
      }
    }
  },
  40446: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      c: () => ox,
      e: () => Bx,
      i: () => fx
    });
    var Kx = Hx(40455);
    let rx = 0;
    const vx = new Set;

    function Bx(xx) {
      rx++;
      const Ex = (0, Kx.f)(),
        Hx = () => {
          if (Ex(), rx--, 0 === rx)
            for (const xx of [...vx]) xx()
        };
      return xx.then(Hx, Hx), xx
    }

    function ox() {
      return rx > 0
    }

    function fx(xx) {
      return new Promise((Ex => {
        let Hx = !1;
        const Kx = () => {
            Hx || (Hx = !0, clearTimeout(Bx), vx.delete(Kx), setTimeout(Ex, 0))
          },
          Bx = setTimeout(Kx, xx);
        0 !== rx ? vx.add(Kx) : Kx()
      }))
    }
  },
  40434: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      b: () => Bx,
      c: () => vx
    });
    const Kx = 2;

    function rx(xx) {
      var Ex;
      return !0 !== (null === xx || void 0 === xx ? void 0 : xx.saveData) && !/2g$/.test(null !== (Ex = null === xx || void 0 === xx ? void 0 : xx.effectiveType) && void 0 !== Ex ? Ex : "")
    }

    function vx() {
      return rx(navigator.connection)
    }

    function Bx() {
      return xx = navigator.connection, Ex = navigator.hardwareConcurrency, void 0 !== xx && rx(xx) && "cellular" !== xx.type && void 0 !== Ex && Ex > 0 && Ex <= Kx;
      var xx, Ex
    }
  },
  42225: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      b: () => hx,
      c: () => Tx
    });
    var Kx = Hx(873),
      rx = Hx(2308),
      vx = Hx(1415),
      Bx = Hx(11689);
    const ox = [250, 500, 1e3, 2e3, 1250],
      fx = 406;

    function cx(xx) {
      if ("object" !== typeof xx || null === xx) return !1;
      const {
        code: Ex,
        message: Hx
      } = xx, rx = Kx.e.duplicateLobbyNameError;
      return (Ex === rx.code || Ex === fx) && (Hx === rx.text || Hx === rx.text + Kx.k)
    }
    async function Tx(xx, Ex) {
      let Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : rx.e;
      for (let rx = 0;; rx++) {
        let Bx;
        (0, vx.x)(Ex);
        try {
          return await xx()
        } catch (Kx) {
          if (Bx = ox[rx], void 0 === Bx || !cx(Kx)) throw Kx
        }
        await Hx(Bx, Ex)
      }
    }
    const px = new Set([Kx.e.duplicateLobbyNameError.code, Kx.e.lobbyCantBeCreated.code, Kx.e.roomDisposedEarlyError.code, Kx.e.roomDisposedLateError.code, Kx.e.serverRoomLimitReached.code]);

    function hx(xx) {
      if (cx(xx)) return !0;
      const Ex = (0, Bx.j)(xx);
      return "number" === typeof Ex && px.has(Ex)
    }
  },
  11684: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      c: () => cx,
      d: () => fx
    });
    var Kx = Hx(468);

    function rx(xx) {
      if (!xx.startsWith("{")) return xx;
      let Ex;
      try {
        Ex = JSON.parse(xx)
      } catch {
        return xx
      }
      return function(xx) {
        if (null === (0, Kx.ce)(xx)) return !1;
        const {
          params: Ex
        } = xx;
        return void 0 === Ex || "object" === typeof Ex && null !== Ex && Object.values(Ex).every((xx => "string" === typeof xx))
      }(Ex) ? Ex : xx
    }
    var vx = Hx(1391),
      Bx = Hx(1435);

    function ox(xx) {
      return (0, vx.E)(Bx.c.get().getCurrentLanguageCode(), xx.translationKey, xx.params)
    }

    function fx(xx) {
      const Ex = rx(xx);
      return "string" === typeof Ex ? Ex : ox(Ex)
    }

    function cx(xx) {
      const Ex = rx(xx);
      return "string" === typeof Ex ? Ex : ox({
        translationKey: "moderation:kicked",
        params: {
          reason: ox(Ex)
        }
      })
    }
  },
  40438: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      b: () => Ax,
      d: () => bx
    });
    var Kx = Hx(742),
      rx = Hx(142),
      vx = Hx(992),
      Bx = Hx(738),
      ox = Hx(3698),
      fx = Hx(468),
      cx = Hx(746),
      Tx = Hx(2275),
      px = Hx(1530),
      hx = Hx(6396),
      Px = Hx(113),
      Zx = Hx(799),
      jx = Hx(2185),
      Yx = Hx(771),
      Sx = Hx(40441),
      dx = Hx(42),
      Gx = Hx(1171),
      ux = Hx(2007),
      ax = Hx(1e3),
      Rx = Hx(39996),
      tx = Hx(1646);

    function Ax() {
      var xx, Ex;
      return [...null !== (xx = navigator.languages) && void 0 !== xx ? xx : [null !== (Ex = navigator.language) && void 0 !== Ex ? Ex : "none"], "en-gb"]
    }

    function bx(xx, Ex, Hx, bx, Qx) {
      const nx = (0, Kx.l)(Ex) ? (0, Kx.p)(Ex) : null,
        wx = xx.isLoggedIn() && void 0 !== (0, rx.b)(vx.m, Zx.siteUsed) ? (0, ax.i)() : null,
        {
          review: Dx
        } = (0, tx.c)(),
        Fx = {
          cookies: (0, jx.getAllCookiesForGameNameWithVariation)(Ex),
          isMobile: (0, Px.isMobile)(),
          isUsingCustomGameTexturePack: null !== nx && Qx(nx),
          generalCookies: {
            joinDiscord: !!dx.j.getItem("DiscordPressed"),
            newGo: hx.c,
            ...(0, ux.d)(xx.getMetricsCookies()),
            trafficCode: bx,
            compliance: Px.compliance
          },
          browserInfo: {
            ua: window.navigator.userAgent,
            name: (0, Px.getBrowserName)(),
            version: (0, Px.getBrowserVersion)(),
            platform: navigator.platform,
            platformType: (0, Px.getPlatformType)(),
            deviceType: (0, Yx.e)()
          },
          isLoggedIn: xx.isLoggedIn(),
          lobbyName: Hx,
          languages: Ax(),
          version: Bx.d,
          siteUsed: Zx.siteUsed,
          subsiteUsed: Zx.subsiteUsed,
          playSessionId: (0, Sx.j)(Ex),
          visitSessionId: (0, Gx.getVisitSessionId)(),
          clientReason: Tx.v.reason,
          budgetBasis: (0, Rx.j)(),
          utcOffsetMinutes: (0, ox.k)(),
          ...null !== px.p && {
            diagClaim: px.p.claimId
          },
          ...null !== wx && {
            webGpuLoss: wx
          },
          ...null !== Dx && {
            review: Dx
          }
        };
      return null !== nx && (0, fx.Tc)(nx) ? (Fx.lobbyName = (0, Kx.h)(nx, (0, Kx.m)(Ex), Hx), {
        roomName: `classic_${cx.f}`,
        joinOptions: Fx
      }) : {
        roomName: Ex,
        joinOptions: Fx
      }
    }
  },
  37352: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      e: () => vx,
      i: () => rx
    });
    let Kx = null;

    function rx() {
      Kx = performance.now()
    }

    function vx() {
      return Kx
    }
  },
  37397: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      e: () => ox,
      g: () => vx,
      k: () => Bx
    });
    var Kx = Hx(37376);
    let rx = null;

    function vx(xx) {
      rx = null === xx ? null : {
        ...xx
      }
    }

    function Bx(xx) {
      return null === rx ? xx : {
        horizontal: Math.min(xx.horizontal, rx.horizontal),
        vertical: Math.min(xx.vertical, rx.vertical)
      }
    }

    function ox(xx) {
      const [Ex, Hx] = (0, Kx.d)(xx);
      return null === rx ? [Ex, Hx] : [Math.max(xx[0], Math.min(Ex, rx.horizontal)), Math.max(xx[1], Math.min(Hx, rx.vertical))]
    }
  },
  42247: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      A: () => lx,
      C: () => Fx,
      E: () => Ix,
      H: () => Dx,
      L: () => mx,
      P: () => ex,
      R: () => qx,
      b: () => Lx,
      e: () => Ux,
      h: () => nx,
      i: () => Ox,
      m: () => wx,
      o: () => Qx,
      p: () => yx,
      r: () => Xx,
      u: () => Vx,
      v: () => gx,
      z: () => zx
    });
    var Kx = Hx(1722),
      rx = Hx(30),
      vx = Hx(1513),
      Bx = Hx(3998),
      ox = Hx(7166),
      fx = Hx(7143),
      cx = Hx(5906);
    let Tx, px = !1,
      hx = !1,
      Px = !1,
      Zx = !1;
    const jx = 1300,
      Yx = 3e3;
    let Sx = 0,
      dx = !1,
      Gx = !1,
      ux = 0;
    const ax = 2;
    let Rx = !1,
      tx = !1;
    const Ax = new Set,
      bx = new Set;

    function Qx() {
      return px
    }

    function nx() {
      return Gx
    }

    function wx() {
      return tx
    }

    function Dx() {
      return (0, vx.r)() && !tx
    }

    function Fx(xx) {
      let Ex = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      if (xx !== tx) {
        tx = xx;
        for (const xx of [...bx]) xx(tx);
        Ex && ex()
      }
    }

    function Xx(xx) {
      return bx.add(xx), () => {
        bx.delete(xx)
      }
    }

    function qx() {
      (0, ox.f)(Bx.B.Menu, (0, vx.r)() ? 0 : Bx.B.Menu)
    }

    function gx() {
      Gx = !1, ux = 0, qx(), ex()
    }

    function Vx(xx) {
      return Ax.add(xx), () => {
        Ax.delete(xx)
      }
    }

    function Ix(xx) {
      hx = !1, xx !== px && (px = xx, Zx = !1, clearTimeout(Tx), Px = !px && Rx, px ? (dx = !1, Gx = !1, ux = 0) : Dx() && !Rx && (Gx = !0), Rx = !1, px && !Dx() && ix(), Nx(), Px && ex())
    }

    function lx(xx) {
      xx !== dx && (dx = xx, xx || ex())
    }

    function yx() {
      hx = !1, Zx || !0 !== (0, cx.k)() || (Zx = !0, clearTimeout(Tx), Tx = setTimeout(kx, jx))
    }

    function Ux() {
      return (!hx || performance.now() - Sx > Yx) && (hx = (0, fx.P)().lockPointer(), Sx = performance.now()), hx
    }

    function kx() {
      Mx() && Jx() && Ux()
    }

    function Mx() {
      return Dx() && !px && !dx && !(0, Kx.k)()
    }

    function Jx() {
      return Px && (!navigator.userAgent.includes("Firefox/") || Boolean(document.fullscreenElement)) || (0, cx.e)()
    }

    function ex() {
      Dx() ? Mx() && !Gx && Jx() && Ux() : px && !Rx && ix()
    }

    function mx() {
      Gx ? (0, cx.g)() ? Wx() : ux = ax : ex()
    }

    function Lx() {
      ux > 0 && 0 === --ux && Wx()
    }

    function Ox() {
      ux = 0
    }

    function Wx() {
      Mx() && !0 === (0, cx.k)() && Ux()
    }

    function ix() {
      Rx = !0, (0, fx.P)().unlockPointer()
    }

    function zx() {
      hx = !1, Px = !1, Zx = !1, clearTimeout(Tx), dx = !1, Gx = !1, ux = 0, Rx = !1;
      const xx = px;
      px = !1, xx && Nx()
    }

    function Nx() {
      for (const xx of [...Ax]) xx(px);
      rx.l.ap("pointerLockUpdate", px)
    }
  },
  41121: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      c: () => hx,
      f: () => ox,
      j: () => px,
      n: () => cx,
      p: () => Bx,
      t: () => Tx,
      u: () => fx
    });
    let Kx = null,
      rx = null,
      vx = null;

    function Bx(xx) {
      Kx = xx
    }

    function ox() {
      return Kx
    }

    function fx(xx) {
      rx = xx
    }

    function cx() {
      return rx
    }

    function Tx(xx) {
      vx = xx
    }

    function px() {
      return vx
    }

    function hx() {
      var xx, Ex;
      return !0 === (null === (xx = rx) || void 0 === xx || null === (Ex = xx.currentViewer) || void 0 === Ex ? void 0 : Ex.inPlayback)
    }
  },
  7143: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      C: () => nx,
      G: () => wx,
      K: () => dx,
      L: () => Bx,
      P: () => ox,
      Q: () => bx,
      e: () => Ax,
      g: () => ux,
      k: () => Fx,
      l: () => Dx,
      p: () => Sx,
      t: () => Rx,
      v: () => Gx,
      x: () => ax,
      z: () => Qx
    });
    var Kx = Hx(7146);
    const rx = {
      lockPointer: () => !1,
      unlockPointer: () => {},
      leaveGame: () => {}
    };
    let vx = rx;

    function Bx(xx) {
      vx = null !== xx && void 0 !== xx ? xx : rx
    }

    function ox() {
      return vx
    }
    const fx = new Set,
      cx = new Set;
    let Tx = -1;
    const px = new Set,
      hx = new Set;
    let Px = 0,
      Zx = 0;
    const jx = new Set,
      Yx = new Set;

    function Sx(xx) {
      return fx.add(xx), () => {
        fx.delete(xx)
      }
    }

    function dx(xx, Ex) {
      for (const Kx of fx) try {
        Kx(xx)
      } catch (Hx) {
        Ex(Hx)
      }
    }

    function Gx(xx) {
      return cx.add(xx), () => {
        cx.delete(xx)
      }
    }

    function ux(xx, Ex) {
      const Hx = Tx < 0 ? 0 : xx - Tx;
      Tx = xx;
      for (const rx of cx) try {
        rx(Hx)
      } catch (Kx) {
        Ex(Kx)
      }
    }

    function ax(xx) {
      return px.add(xx), () => {
        px.delete(xx)
      }
    }

    function Rx(xx) {
      return hx.add(xx), () => {
        hx.delete(xx)
      }
    }
    let tx = 0;

    function Ax(xx) {
      tx += xx
    }

    function bx() {
      const xx = tx;
      return tx = 0, xx
    }

    function Qx(xx) {
      return jx.add(xx), () => {
        jx.delete(xx)
      }
    }

    function nx(xx) {
      return Yx.add(xx), () => {
        Yx.delete(xx)
      }
    }

    function wx() {
      Px = 0, Zx = 0, Tx = -1
    }

    function Dx(xx, Ex) {
      if ("paced" === xx) return Zx += Ex, null;
      if ("drawn" !== xx && "skipped" !== xx) return null;
      const Hx = Ex + Zx;
      return Zx = 0, Hx
    }

    function Fx(xx, Ex, Hx, rx) {
      const vx = (0, Kx.j)(Ex),
        Bx = xx > 0 ? performance.now() : 0;
      for (let Kx = 0; Kx < xx; Kx++)
        for (const xx of jx) try {
          xx()
        } catch (ox) {
          rx(ox)
        }
      if (xx > 0 && Ax(performance.now() - Bx), null !== Hx) {
        for (const xx of px) try {
          xx(Hx)
        } catch (ox) {
          rx(ox)
        }
        Px += Hx
      }
      if ("drawn" === Ex) {
        const xx = Px;
        Px = 0;
        for (const Ex of hx) try {
          Ex(xx)
        } catch (ox) {
          rx(ox)
        }
      }
      for (const Kx of Yx) try {
        Kx(xx, vx)
      } catch (ox) {
        rx(ox)
      }
    }
  },
  42136: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      c: () => fx
    });
    var Kx = Hx(42139),
      rx = Hx(40803);

    function vx(xx) {
      return {
        current: () => xx,
        watch: () => () => {}
      }
    }

    function Bx() {}
    const ox = Object.freeze([0, 0, 0]),
      fx = {
        states: {
          health: vx({
            health: null,
            maxHealth: null,
            shield: null,
            maxShield: null
          }),
          inventory: vx({
            player: [],
            chestOrCreative: [],
            chest: null,
            creative: !1,
            selectedSlot: 0,
            freeSlots: 0
          }),
          hotbar: vx({
            items: [],
            ammo: 0,
            selectedSlot: null
          }),
          stationItems: vx({
            enchantable: {},
            salvageable: {}
          }),
          itemInfo: vx({}),
          creativeVisibility: vx({
            publicLobby: !1,
            shownInGame: {}
          }),
          aura: vx(null),
          heldItemAim: vx({
            gun: !1,
            aimable: !1,
            chargeName: null
          }),
          crouching: vx(!1),
          gliderBoostFuel: vx(0),
          flight: vx({
            canFly: !1,
            flying: !1
          }),
          crafting: vx({
            focus: null,
            recipes: [],
            detail: null
          }),
          players: vx({
            ids: [],
            byId: {},
            localId: null
          }),
          lobbyLeaderboardRows: vx({}),
          fullInventory: vx(!1),
          crosshairTarget: vx({
            interactPrompt: null,
            blockText: null,
            neededTool: null
          }),
          localPlayerAlive: vx(!0),
          freeCamera: vx({
            allowed: !1,
            movesFly: !1
          }),
          replay: vx(null),
          replayEdits: vx(null),
          replayRecorder: vx(rx.d),
          replayVideoExporting: vx(!1)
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
          selectHotbarSlot: Bx,
          removeInventoryItem: () => !1,
          swapInventorySlots: () => !1,
          moveInventoryItem: () => !1,
          quickMoveInventoryItem: () => null,
          closeChest: Bx,
          setInventoryOpen: Bx,
          changeIronChestPasskey: Bx,
          dragReplayCamera: Bx,
          applyTemporaryThirdPerson: Bx,
          holdEmoteWheel: Bx,
          recordFlyingMiddleText: Bx,
          focusCrafting: Bx,
          craftRecipe: () => ({
            rf: 0,
            uT: null,
            amountAddedToSlot: 0
          }),
          salvageItem: () => !1,
          enchantItem: Bx,
          setShopOpen: Bx,
          buyShopItem: Bx,
          saveBedwarsQuickBuy: Bx,
          lobbyManage: Bx,
          sendChatMessage: () => !1,
          ignorePlayer: Bx,
          reportPlayer: Bx,
          reportWorldCodeChat: Bx,
          requestDiscordReportKey: Bx,
          reportLobbyOrGame: Bx,
          playEmote: Bx,
          updateMyCosmetic: Bx,
          writeOnBoard: Bx,
          writeBook: Bx,
          writeNameTag: Bx,
          setCustomLobbyBlock: Bx,
          openIronChest: Bx,
          sendCodeCollab: Bx,
          clickCodeBlock: Bx,
          bindCustomButtonKeys: Bx,
          pressCustomButton: Bx,
          moveReplayFreecam: Bx,
          holdReplayFreecamVertical: Bx,
          respawn: Bx,
          wakeUp: Bx,
          requestLeaderboard: Bx,
          completeTask: Bx,
          setServerCookie: Bx,
          achievementRequest: Bx,
          answerUiRequest: Bx,
          chooseRewardedAd: Bx,
          setCameraZoom: Bx,
          setFreeCameraMovesFly: Bx,
          setBlockHighlight: Bx,
          setCrosshairInteractPrompt: Bx,
          setLookSensitivity: Bx,
          replayAction: Bx,
          setReplayPlaying: Bx,
          seekReplay: Bx,
          setReplayCameraMode: Bx,
          syncReplayCameraMode: Bx,
          setReplayCameraKeyframe: Bx,
          moveReplayCameraKeyframe: Bx,
          deleteReplayCameraKeyframes: Bx,
          setReplayPlaybackMark: Bx,
          cropReplay: () => !1,
          holdReplayForShaderPackFailure: Bx,
          exportReplayVideo: Bx,
          toggleRecording: Bx,
          saveClip: Bx,
          setRecorderPrefs: Bx,
          setReplayViewerOpen: Bx
        },
        queries: {
          enchantingOffer: () => ({
            perks: [],
            options: []
          }),
          worldCodeAiChunk: () => Kx.d,
          worldCodeAiGameState: () => Kx.f
        },
        lookups: {
          localPos: () => ox,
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
  7162: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      e: () => rx,
      h: () => vx,
      i: () => Bx,
      m: () => Kx,
      q: () => ox
    });
    const Kx = {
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
      rx = ["forward", "backward", "left", "right", "sprint", "jump", "crouch", "primary-fire", "alt-fire", "SpecialAction1", "SpecialAction2", "ReloadGun", "DropItem", "mid-fire", "Zoom", "SwapCameraZoom", "OpenInventory", "OpenLobbyLeaderboard", "OpenShop", "OpenCharacterCustomization", "OpenSettings", "OpenInviteLink", "OpenTasksAndLeaderboard", "OpenCodeEditor", "OpenEmoteWheel", "HideUi", "ShowDebugOverlay", "HotBarSlot1", "HotBarSlot2", "HotBarSlot3", "HotBarSlot4", "HotBarSlot5", "HotBarSlot6", "HotBarSlot7", "HotBarSlot8", "HotBarSlot9", "HotBarSlot10", "toggleFreeCam", "freeCamForward", "freeCamBackward", "freeCamLeft", "freeCamRight", "freeCamUp", "freeCamDown", "recordGame", "recordClip", "replayViewerOpen", "replayPlayPause", "replaySkipBack", "replaySkipForward", "replayChangeCameraMode", "replayLoad", "replaySave", "replaySaveAs", "replayExit", "replaySpeedUp", "replaySpeedDown", "replayTimelineZoomIn", "replayTimelineZoomOut", "replayRecordKeyframe", "replayExportVideo", "AltHeld", "CtrlCrouch", "KeyYPressed", "KeyXPressed", "ToggleFullCoordinateOverlay", "TouchAction1", "TouchAction2", "TouchAction3", "TouchDig", "TouchHold", "TouchTap", "TouchInteract", "TouchBoost", "Custom0", "Custom1", "Custom2", "Custom3", "Custom4", "Custom5", "Custom6", "Custom7", "Custom8", "Custom9", "Custom10", "Custom11", "Custom12", "Custom13", "Custom14", "Custom15"],
      vx = {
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
      Bx = {
        jump: [188],
        crouch: [189],
        SwapCameraZoom: [190],
        Zoom: [191],
        "primary-fire": [195],
        "alt-fire": [196]
      },
      ox = [16]
  },
  42144: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      d: () => Bx,
      f: () => vx,
      g: () => rx
    });
    let Kx = null;

    function rx(xx) {
      Kx = xx
    }

    function vx(xx) {
      Kx === xx && (Kx = null)
    }

    function Bx() {
      var xx;
      null === (xx = Kx) || void 0 === xx || xx()
    }
  },
  41989: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      c: () => Bx
    });
    var Kx = Hx(3998),
      rx = Hx(4003);

    function vx() {
      document.pointerLockElement && document.exitPointerLock()
    }

    function Bx() {
      let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : vx;
      (0, rx.r)(Kx.g.PointerLock, Kx.k.Releasing, 0, 0, 0), xx()
    }
  },
  40679: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      c: () => Px,
      d: () => hx,
      h: () => jx,
      k: () => ux,
      n: () => px
    });
    var Kx = Hx(25),
      rx = Hx(3998),
      vx = Hx(4003),
      Bx = Hx(4005),
      ox = Hx(4149),
      fx = Hx(30);
    let cx = !1;
    const Tx = [0, 0];

    function px(xx, Ex) {
      if (cx = 0 !== xx || 0 !== Ex, (0, Bx.e)() && cx) return !1;
      const Hx = (0, vx.r)(rx.g.Joystick, 0, xx, Ex, 0);
      return Hx && (Tx[0] = xx, Tx[1] = Ex), Hx
    }

    function hx() {
      return cx
    }
    const Px = {
      Action1: 1,
      Action2: 2,
      Action3: 3,
      Attack: 4,
      Use: 5,
      Interact: 6,
      Boost: 7
    };

    function Zx(xx) {
      return xx.classList.contains("TouchKeyHit") && Yx() ? null : xx.firstElementChild
    }

    function jx(xx) {
      return xx.classList.contains("TouchKeyHit") && !xx.classList.contains("CanvasZone") ? {
        whole: !Yx(),
        keyBox: null
      } : {
        whole: !1,
        keyBox: Sx(Zx(xx))
      }
    }

    function Yx() {
      return document.documentElement.classList.contains(ox.o)
    }

    function Sx(xx) {
      return !(xx instanceof HTMLElement) || xx.offsetWidth <= 0 || xx.offsetHeight <= 0 ? null : {
        width: xx.offsetWidth,
        height: xx.offsetHeight
      }
    }

    function dx(xx, Ex) {
      const Hx = xx => Math.min(65535, Math.round(4 * xx));
      return (Hx(xx) | Hx(Ex) << 16) >>> 0
    }

    function Gx(xx) {
      return {
        x: xx.left + xx.width / 2,
        y: xx.top + xx.height / 2,
        radius: Math.min(xx.width, xx.height) / 2
      }
    }
    const ux = new class {
      constructor(xx) {
        this.write = xx, this.elements = new Map, this.canvasLeft = 0, this.canvasTop = 0
      }
      set(xx, Ex) {
        let Hx = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        Ex ? this.elements.set(xx, {
          element: Ex,
          hidden: Hx
        }) : this.elements.delete(xx), this.measureOne(xx)
      }
      measure() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
          left: this.canvasLeft,
          top: this.canvasTop
        };
        this.canvasLeft = xx.left, this.canvasTop = xx.top;
        for (const Ex of this.elements.keys()) this.measureOne(Ex)
      }
      hitZone(xx, Ex) {
        let Hx = null,
          Kx = 1;
        for (const rx of this.elements.keys()) {
          const vx = this.shown(rx);
          if (!vx) continue;
          const {
            rect: Bx,
            element: ox
          } = vx, fx = Gx(Bx), cx = Math.max(0, Bx.width / 2 - fx.radius), Tx = Math.max(0, Bx.height / 2 - fx.radius), px = Math.max(0, Math.abs(xx - fx.x) - cx), hx = Math.max(0, Math.abs(Ex - fx.y) - Tx), Px = ox.firstElementChild;
          let jx = Math.hypot(px, hx) / fx.radius;
          const Yx = Sx(Zx(ox));
          Yx && (jx = Math.min(jx, Math.max(2 * Math.abs(xx - fx.x) / Yx.width, 2 * Math.abs(Ex - fx.y) / Yx.height))), jx < Kx && (Hx = {
            code: rx,
            element: ox,
            key: Px,
            ...fx
          }, Kx = jx)
        }
        return Hx
      }
      measureOne(xx) {
        const Ex = this.shown(xx);
        if (!Ex) return void this.write(rx.g.TouchZone, xx, 0, 0, 0);
        const {
          rect: Hx,
          element: Kx
        } = Ex, vx = Gx(Hx);
        this.write(rx.g.TouchZone, xx, vx.x - this.canvasLeft, vx.y - this.canvasTop, dx(Hx.width, Hx.height));
        const Bx = Sx(Zx(Kx));
        this.write(rx.g.TouchZone, 256 | xx, 0, 0, Bx ? dx(Bx.width, Bx.height) : 0)
      }
      shown(xx) {
        const Ex = this.elements.get(xx),
          Hx = Kx.d.get("worldPanelHud");
        if (!Ex || Ex.hidden || "none" === Hx) return null;
        const rx = Ex.element.getBoundingClientRect();
        return rx.width <= 0 || rx.height <= 0 ? null : {
          rect: rx,
          element: Ex.element
        }
      }
    }(vx.r);
    (0, fx.p)(ox.h, (() => {
      ux.measure()
    }))
  },
  7166: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      d: () => ox,
      e: () => Bx,
      f: () => cx
    });
    var Kx = Hx(3998),
      rx = Hx(4003);
    const vx = new Set(["button", "checkbox", "color", "file", "image", "radio", "range", "reset", "submit"]);

    function Bx(xx) {
      return xx instanceof HTMLElement && (!!(xx.isContentEditable || xx instanceof HTMLTextAreaElement || xx instanceof HTMLSelectElement) || xx instanceof HTMLInputElement && !vx.has(xx.type))
    }

    function ox(xx) {
      let Ex = null;
      const Hx = Hx => {
          const rx = Bx(Hx);
          rx !== Ex && (Ex = rx, xx(Kx.g.UiCapture, Kx.B.Keyboard, 0, 0, rx ? Kx.B.Keyboard : 0))
        },
        rx = xx => {
          Hx(xx.target)
        },
        vx = xx => {
          Hx(xx.relatedTarget)
        },
        ox = () => {
          Hx(document.activeElement)
        },
        fx = {
          capture: !0,
          passive: !0
        };
      return document.addEventListener("focusin", rx, fx), document.addEventListener("focusout", vx, fx), document.addEventListener("keydown", ox, fx), Hx(document.activeElement), () => {
        document.removeEventListener("focusin", rx, fx), document.removeEventListener("focusout", vx, fx), document.removeEventListener("keydown", ox, fx)
      }
    }
    const fx = new Map;

    function cx(xx, Ex) {
      var Hx;
      let Kx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ui";
      fx.set(Kx, (null !== (Hx = fx.get(Kx)) && void 0 !== Hx ? Hx : 0) & ~xx | Ex & xx);
      let vx = 0;
      for (const rx of fx.values()) vx |= rx;
      return (0, rx.y)(xx, vx & xx)
    }
  },
  42229: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      b: () => Sx,
      d: () => dx
    });
    var Kx = Hx(42237),
      rx = Hx(2157),
      vx = Hx(873),
      Bx = Hx(2125),
      ox = Hx(2270),
      fx = Hx(1404),
      cx = Hx(799),
      Tx = Hx(1331);
    async function px(xx, Ex) {
      const {
        "3PSIDMCPP": Hx
      } = await (0, Tx.postJsonWithMetricsCookiesAndJsonResponse)(`${fx.clientSideServerUrls.indexUrl}/index/app-attestation`, Ex, {
        retries: 0
      }, xx.getMetricsCookies());
      xx.setAppAttestedAuthJwt(Hx)
    }
    async function hx(xx) {
      if ("mobileAndroid" === cx.siteUsed && await async function(xx) {
          try {
            return await px(xx, {
              trafficCode: await xx.getTrafficCode()
            }), !0
          } catch (Ex) {
            return console.log("The traffic code didn't attest the app; asking it for a token:", Ex), !1
          }
        }(xx)) return !0;
      try {
        const {
          token: Ex
        } = await (0, ox.d)();
        return await px(xx, {
          appCheckToken: Ex
        }), !0
      } catch (Ex) {
        return Ex instanceof rx.b && "failed" === Ex.code ? (console.warn("The app couldn't get an App Check token:", Ex), xx.markAppAttestationTried()) : console.error("Failed to attest the app:", Ex), !1
      }
    }
    async function Px(xx, Ex) {
      return function(xx) {
        return "object" === typeof xx && null !== xx && xx.code === vx.e.VpnIp.code
      }(Ex) && function(xx) {
        return Bx.appBridge.supports("appCheck") && xx.isLoggedIn() && !xx.hasTriedAppAttestation()
      }(xx) && await hx(xx)
    }
    var Zx = Hx(40438),
      jx = Hx(39933),
      Yx = Hx(40094);
    const Sx = Kx.e.timeForPlayerToConnect - 1e4;
    async function dx(xx, Ex, Hx, Kx) {
      let rx;
      try {
        rx = await xx.getTrafficCode()
      } catch (Tx) {
        throw console.error("[bloxd-wasm-client] could not get a traffic code", Tx), new Yx.x(Tx)
      }
      const {
        gameNameWithVariation: vx,
        lobbyName: Bx
      } = Ex, ox = () => {
        const Ex = (0, Zx.d)(xx, vx, Bx, rx, (xx => {
          var Ex;
          return null !== (Ex = null === Hx || void 0 === Hx ? void 0 : Hx.isUsingCustomGameTexturePack(xx)) && void 0 !== Ex && Ex
        }));
        Ex.joinOptions.wasmClient = !0;
        const ox = (0, jx.G)();
        return null !== ox && (Ex.joinOptions.renderBackend = ox), Ex.joinOptions.joinAdHold = Kx, Ex
      }, {
        roomName: fx,
        joinOptions: cx
      } = ox();
      return {
        endpoint: Ex.endpoint,
        roomName: fx,
        joinOptions: cx,
        session: {
          gameNameWithVariation: vx,
          lobbyName: Bx,
          playerDbId: xx.whamm
        },
        optionsAfterRefusal: async Ex => await Px(xx, Ex) ? ox().joinOptions : null
      }
    }
  },
  7411: (xx, Ex, Hx) => {
    function Kx(xx, Ex) {
      return Bx(xx, Ex)
    }

    function rx(xx, Ex) {
      return Bx(vx(xx), vx(Ex))
    }

    function vx(xx) {
      var Ex, Hx, Kx, rx, vx;
      return {
        textureOverrides: null !== (Ex = xx.textureOverrides) && void 0 !== Ex ? Ex : {},
        modelOverrides: null !== (Hx = xx.modelOverrides) && void 0 !== Hx ? Hx : {},
        skyBoxes: null !== (Kx = xx.skyBoxes) && void 0 !== Kx ? Kx : {},
        customCss: null !== (rx = xx.customCss) && void 0 !== rx ? rx : {
          fontFaces: [],
          classStyles: {}
        },
        animations: null !== (vx = xx.animations) && void 0 !== vx ? vx : {}
      }
    }

    function Bx(xx, Ex) {
      if (xx === Ex) return !0;
      if ("object" !== typeof xx || "object" !== typeof Ex || null === xx || null === Ex || Array.isArray(xx) !== Array.isArray(Ex)) return !1;
      const Hx = xx,
        Kx = Ex,
        rx = Object.keys(Hx);
      return rx.length === Object.keys(Kx).length && rx.every((xx => Object.prototype.hasOwnProperty.call(Kx, xx) && Bx(Hx[xx], Kx[xx])))
    }
    Hx.d(Ex, {
      e: () => rx,
      g: () => Kx
    })
  },
  42272: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      d: () => Rx,
      f: () => ux,
      g: () => jx,
      i: () => Zx
    });
    var Kx = Hx(2308),
      rx = Hx(1415),
      vx = Hx(42225),
      Bx = Hx(8868),
      ox = Hx(40104),
      fx = Hx(40094);
    const cx = {
        "X-Requested-With": "XMLHtttpRequest"
      },
      Tx = 3,
      px = [500, 1500];

    function hx(xx) {
      const Ex = new URL(xx);
      return {
        secure: "https:" === Ex.protocol || "wss:" === Ex.protocol,
        host: Ex.host,
        pathname: Ex.pathname.replace(/\/+$/, ""),
        search: Ex.searchParams.toString()
      }
    }

    function Px(xx, Ex, Hx) {
      const {
        secure: Kx,
        host: rx,
        pathname: vx,
        search: Bx
      } = hx(xx);
      return `${Kx?"https":"http"}://${rx}${vx}/matchmake/${Ex}/${encodeURIComponent(Hx)}${Bx?`?${Bx}`:""}`
    }

    function Zx(xx, Ex) {
      var Hx;
      const Kx = null !== (Hx = Ex.protocol) && void 0 !== Hx ? Hx : "ws";
      if ("ws" !== Kx) throw new Error(`seat reservation asks for the ${Kx} transport`);
      const {
        secure: rx,
        host: vx,
        pathname: Bx,
        search: ox
      } = hx(xx), fx = new URLSearchParams(ox);
      fx.append("sessionId", Ex.sessionId), Ex.reconnectionToken && fx.append("reconnectionToken", Ex.reconnectionToken);
      return `${rx?"wss":"ws"}://${Ex.room.publicAddress||`${vx}${Bx}`}/${Ex.room.processId}/${Ex.room.roomId}?${fx.toString()}`
    }
    async function jx(xx, Ex, Hx) {
      var ox;
      let cx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const hx = null !== (ox = cx.sleep) && void 0 !== ox ? ox : Kx.e,
        Zx = new rx.e(cx.signal),
        jx = new Bx.c((() => {
          (0, rx.m)(Zx.controller, new Bx.d("seat"))
        })),
        {
          signal: Gx
        } = Zx;
      try {
        const Kx = await (0, vx.c)((() => async function(xx, Ex, Hx, Kx) {
          var vx;
          const {
            signal: Bx,
            sleep: ox
          } = Kx, cx = Px(xx, "joinOrCreate", Ex), hx = JSON.stringify(Hx);
          let Zx = null;
          for (let Px = 0; Px < Tx; Px++) {
            var jx;
            if (Px > 0) await ox(null !== (jx = px[Px - 1]) && void 0 !== jx ? jx : 1500, Bx);
            let xx;
            (0, rx.x)(Bx);
            try {
              xx = await Sx(cx, hx, Kx)
            } catch (Gx) {
              (0, rx.x)(Bx), Zx = Yx(Gx);
              continue
            }
            const {
              response: Ex,
              answer: Hx,
              refusal: vx,
              lost: Tx
            } = xx;
            if (null === Tx) {
              if (null !== vx) throw dx(vx, Hx);
              if (Ex.ok && null !== Hx && tx(Hx)) return Hx;
              Zx = new fx.w(`seat request answered HTTP ${Ex.status}${null===Hx?" without JSON":" without a seat"}`, !1, void 0, Ex.status)
            } else Zx = Yx(Tx.error)
          }
          throw null !== (vx = Zx) && void 0 !== vx ? vx : new fx.w("seat request made no attempt", !1)
        }(xx, Ex, Hx, {
          ...cx,
          signal: Gx,
          sleep: hx
        })), Gx, hx);
        return jx.answered(), Kx
      } finally {
        jx.stop(), Zx.unfollow()
      }
    }

    function Yx(xx) {
      return new fx.w(xx instanceof Error ? xx.message : String(xx), !0, xx)
    }
    async function Sx(xx, Ex, Hx) {
      var Kx;
      const {
        signal: vx
      } = Hx, Bx = null !== (Kx = Hx.fetch) && void 0 !== Kx ? Kx : fetch, ox = await Bx(xx, {
        method: "POST",
        headers: {
          ...cx,
          Accept: "application/json",
          "Content-Type": "application/json"
        },
        body: Ex,
        credentials: "include",
        signal: vx
      }), {
        answer: fx,
        lost: Tx
      } = await async function(xx) {
        try {
          const Ex = await xx.json();
          return {
            answer: "object" === typeof Ex && null !== Ex ? Ex : null,
            lost: null
          }
        } catch (Ex) {
          return {
            answer: null,
            lost: Ex instanceof SyntaxError ? null : {
              error: Ex
            }
          }
        }
      }(ox), px = null !== fx && "string" === typeof fx.error ? fx.error : null;
      var hx;
      null !== px && (null === (hx = Hx.onRefusal) || void 0 === hx || hx.call(Hx));
      return (0, rx.x)(vx), {
        response: ox,
        answer: fx,
        refusal: px,
        lost: Tx
      }
    }

    function dx(xx, Ex) {
      return new fx.o(xx, "number" === typeof(null === Ex || void 0 === Ex ? void 0 : Ex.code) ? Ex.code : 0, (0, ox.k)(xx).text)
    }
    class Gx extends Error {
      constructor(xx, Ex) {
        super(xx), this.code = Ex, this.name = "SeatHttpError"
      }
    }
    async function ux(xx, Ex, Hx) {
      let Kx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const {
        response: rx,
        answer: vx,
        refusal: Bx,
        lost: ox
      } = await Sx(Px(xx, "reconnect", Ex), JSON.stringify({
        reconnectionToken: Hx
      }), Kx);
      if (null !== ox) throw ox.error;
      if (!rx.ok) {
        const xx = null !== vx && "number" === typeof vx.code && 0 !== vx.code ? vx.code : rx.status;
        throw new Gx(`the seat's reconnect was refused: ${null!==Bx&&void 0!==Bx?Bx:`HTTP ${rx.status}`}`, xx)
      }
      if (null !== Bx) throw dx(Bx, vx);
      if (null === vx || !tx(vx)) throw new Error("the seat's reconnect answered " + (null === vx ? "without JSON" : "without a seat"));
      return {
        ...vx,
        reconnectionToken: Hx
      }
    }
    const ax = 10;

    function Rx(xx) {
      if (xx.byteLength < 2 || xx[0] !== ax) return null;
      const Ex = 2 + xx[1];
      return Ex > xx.byteLength ? null : (new TextDecoder).decode(xx.subarray(2, Ex))
    }

    function tx(xx) {
      const Ex = xx.room;
      return "string" === typeof xx.sessionId && "object" === typeof Ex && null !== Ex && "string" === typeof Ex.roomId && "string" === typeof Ex.processId && "string" === typeof Ex.name
    }
  },
  42079: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      $: () => Zx,
      B: () => Vx,
      D: () => nx,
      F: () => bx,
      G: () => tx,
      J: () => Dx,
      N: () => ux,
      P: () => ax,
      T: () => Yx,
      V: () => Qx,
      Z: () => Xx,
      cb: () => Ix,
      d: () => rx,
      eb: () => dx,
      h: () => gx,
      hb: () => Sx,
      k: () => qx,
      kb: () => Gx,
      lb: () => Rx,
      m: () => Fx,
      o: () => Px,
      s: () => jx,
      w: () => wx,
      z: () => Ax
    });
    var Kx = Hx(3688);
    const rx = {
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

    function vx(xx, Ex) {
      return !ArrayBuffer.isView(xx) || xx instanceof DataView ? Array.isArray(xx) ? xx.map((xx => Ex(xx))) : xx : Array.from(xx, (xx => Ex(xx)))
    }

    function Bx(xx) {
      if ("string" !== typeof xx) return xx;
      for (let Ex = 0; Ex < xx.length; Ex++) {
        const Hx = xx.charCodeAt(Ex);
        if (Hx >= 55296 && Hx <= 57343) return fx.decode(ox.encode(xx))
      }
      return xx
    }
    const ox = new TextEncoder,
      fx = new TextDecoder;

    function cx(xx) {
      return xx
    }
    let Tx;

    function px(xx) {
      return null === xx || "object" !== typeof xx ? xx : [Bx(xx.policy), Bx(xx.DB)]
    }

    function hx(xx) {
      return null === xx || "object" !== typeof xx ? xx : [vx(xx.pH, cx), vx(xx.hT, cx)]
    }

    function Px(xx) {
      return null === (Ex = xx) || "object" !== typeof Ex ? Ex : [Bx(Ex.TT), Bx(Ex.pT)];
      var Ex
    }

    function Zx(xx) {
      return null === (Ex = xx) || "object" !== typeof Ex ? Ex : [Ex.id, Ex.Eo];
      var Ex
    }

    function jx(xx) {
      return null === (Ex = xx) || "object" !== typeof Ex ? Ex : [Ex.KE, Bx(Ex.rE), Ex.vE, Bx(Ex.cE), Ex.PE, Ex.ZE, Ex.Jo, Bx(Ex.eo), Bx(Ex.mo)];
      var Ex
    }

    function Yx(xx) {
      return null === (Ex = xx) || "object" !== typeof Ex ? Ex : [vx(Ex.oT, cx), Ex.fT];
      var Ex
    }

    function Sx(xx) {
      return null === (Ex = xx) || "object" !== typeof Ex ? Ex : [vx(Ex.WB, (xx => Bx(xx))), Bx(Ex.iB), Ex.zB];
      var Ex
    }

    function dx(xx) {
      return null === (Ex = xx) || "object" !== typeof Ex ? Ex : [vx(Ex.zT, cx), Bx(Ex.NT), Bx(Ex.CT), Ex.sT];
      var Ex
    }

    function Gx(xx) {
      return null === (Ex = xx) || "object" !== typeof Ex ? Ex : [Bx(Ex.nH), Bx(Ex.wH)];
      var Ex
    }

    function ux(xx) {
      return null === (Ex = xx) || "object" !== typeof Ex ? Ex : [Bx(Ex.JB)];
      var Ex
    }

    function ax(xx) {
      return Bx(xx)
    }

    function Rx(xx) {
      return null === (Ex = xx) || "object" !== typeof Ex ? Ex : [Bx(Ex.nB), Bx(Ex.wB), Bx(Ex.policy), Bx(Ex.DB), vx(Ex.FB, (xx => Bx(xx)))];
      var Ex
    }

    function tx(xx) {
      return px(xx)
    }

    function Ax(xx) {
      return px(xx)
    }

    function bx(xx) {
      return null === (Ex = xx) || "object" !== typeof Ex ? Ex : [Bx(Ex.ao)];
      var Ex
    }

    function Qx(xx) {
      return xx
    }

    function nx(xx) {
      return null === (Ex = xx) || "object" !== typeof Ex ? Ex : [Bx(Ex.ko), Bx(Ex.Mo)];
      var Ex
    }

    function wx(xx) {
      return Bx(xx)
    }

    function Dx(xx) {
      return hx(xx)
    }

    function Fx(xx) {
      return hx(xx)
    }

    function Xx(xx) {
      return null === (Ex = xx) || "object" !== typeof Ex ? Ex : [Bx(Ex.Fo)];
      var Ex
    }

    function qx(xx) {
      return (Tx ??= (0, Kx.h)().map((xx => xx.name)), Tx).map((Ex => {
        return "string" === typeof(Hx = xx[Ex]) ? Bx(Hx) : vx(Hx, cx);
        var Hx
      }))
    }

    function gx(xx) {
      return Bx(xx)
    }

    function Vx(xx) {
      return null === (Ex = xx) || "object" !== typeof Ex ? Ex : [Bx(Ex.LB), Bx(Ex.OB)];
      var Ex
    }

    function Ix(xx) {
      return null === (Ex = xx) || "object" !== typeof Ex ? Ex : [Ex.PT, Ex.ZT, Ex.jT];
      var Ex
    }
  },
  7407: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      c: () => Bx,
      g: () => ox
    });
    var Kx = Hx(2801),
      rx = Hx(7411);
    let vx = null;

    function Bx(xx) {
      vx = {
        pack: xx.metaData.id === Kx.b ? null : xx
      }
    }

    function ox(xx) {
      return !(null === vx || !(0, rx.g)(vx.pack, xx)) && (vx = null, !0)
    }
  },
  39806: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      d: () => Kx
    });
    const Kx = {
      Nametag: 1,
      MultilineText: 2,
      Board: 3,
      Leaderboard: 4
    }
  },
  37281: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      c: () => rx,
      g: () => Kx
    });
    const Kx = "bloxd-wasm-joined",
      rx = "bloxd-wasm-first-view"
  },
  42209: (xx, Ex, Hx) => {
    Hx.r(Ex), Hx.d(Ex, {
      followPageUiPack: () => bP,
      loadGameAheadOfCode: () => rp,
      packForGame: () => AP,
      playWasmGame: () => UP,
      prefetchWasmPreviews: () => iT,
      setGamePackConfirm: () => Yh,
      startWasmPlay: () => FP,
      startWasmPreviews: () => WT
    });
    var Kx = Hx(873),
      rx = Hx(1432),
      vx = Hx(727),
      Bx = Hx(42217),
      ox = Hx(2437),
      fx = Hx(30),
      cx = Hx(6387),
      Tx = Hx(6714),
      px = Hx(1632),
      hx = Hx(2162),
      Px = Hx(1646),
      Zx = Hx(37661),
      jx = Hx(1520),
      Yx = Hx(11739),
      Sx = Hx(864),
      dx = Hx(1524),
      Gx = Hx(5394),
      ux = Hx(2291),
      ax = Hx(5431);
    let Rx = null,
      tx = null,
      Ax = null,
      bx = !1,
      Qx = "previews",
      nx = null,
      wx = !1,
      Dx = 0,
      Fx = null,
      Xx = 0;

    function qx(xx) {
      Qx = xx
    }

    function gx(xx) {
      var Ex;
      const Hx = xx instanceof Error ? xx.name : null;
      return null !== (Ex = Sx.e.find((xx => xx === Hx))) && void 0 !== Ex ? Ex : "other"
    }

    function Vx() {
      Rx ??= performance.now()
    }

    function Ix() {
      lx(null === nx || "ok" === nx ? "stopped" : nx)
    }

    function lx(xx) {
      var Ex;
      const Hx = Fx;
      if (null === Hx) return;
      Fx = null;
      const Kx = performance.now();
      (0, dx.logClientMeasurement)("wasm_core_reboot", {
        loadMs: Math.round(Math.max(0, (null !== (Ex = tx) && void 0 !== Ex ? Ex : Hx) - Hx)),
        bootMs: Math.round(Kx - Hx),
        recycles: Dx
      }, {
        outcome: xx,
        deviceMemory: (0, Gx.k)()
      })
    }

    function yx(xx) {
      tx ??= performance.now(), nx = xx, Xx > 0 && Ux()
    }

    function Ux() {
      null !== tx && null !== nx && (0, jx.G)("wasm_loaded", tx, `${nx}:${(0,Gx.k)()}`)
    }
    const kx = {
      ready: () => {
        ux.e.markAdmissionAwaited()
      },
      adEnded: () => {
        ux.e.markJoinAdEnded()
      },
      admitted: () => {
        ux.e.markAdmitted()
      }
    };
    var Mx = Hx(42223),
      Jx = Hx(452),
      ex = Hx(799),
      mx = Hx(42);
    var Lx = Hx(40441),
      Ox = Hx(1834),
      Wx = Hx(42225),
      ix = Hx(11689),
      zx = Hx(8868),
      Nx = Hx(41121),
      Cx = Hx(7143),
      sx = Hx(40091),
      xE = Hx(42136),
      EE = Hx(42079);
    const HE = {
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

    function KE(xx) {
      const Ex = {
        ...xE.c[xx]
      };
      for (const Hx of Object.keys(HE[xx])) delete Ex[Hx];
      return Ex
    }

    function rE() {
      var xx, Ex;
      return null === (xx = null === (Ex = (0, sx.i)()) || void 0 === Ex ? void 0 : Ex.localPlayerAlive()) || void 0 === xx || xx
    }

    function vE() {
      var xx, Ex;
      return null !== (xx = null === (Ex = (0, sx.i)()) || void 0 === Ex ? void 0 : Ex.localDeaths()) && void 0 !== xx ? xx : null
    }
    const BE = {
        current: rE,
        watch: xx => {
          let Ex = rE(),
            Hx = vE();
          return (0, Cx.z)((() => {
            const Kx = rE(),
              rx = vE(),
              vx = null !== rx && null !== Hx && rx !== Hx;
            Hx = rx, vx ? (Ex || xx(!0), xx(!1), Kx && xx(!0), Ex = Kx) : Kx !== Ex && (Ex = Kx, xx(Kx))
          }))
        }
      },
      oE = {
        states: {
          ...KE("states"),
          localPlayerAlive: BE
        },
        events: {
          ...KE("events"),
          localPlayerAliveSet: {
            watch: BE.watch
          }
        },
        commands: {
          ...KE("commands"),
          respawn: () => {
            var xx;
            null === (xx = (0, sx.i)()) || void 0 === xx || xx.respawn()
          },
          playEmote: xx => {
            var Ex;
            null === (Ex = (0, sx.i)()) || void 0 === Ex || Ex.send(EE.d.PlayEmote, (0, EE.N)({
              JB: xx
            }))
          },
          applyTemporaryThirdPerson: xx => {
            var Ex;
            let {
              durationMs: Hx
            } = xx;
            null === (Ex = (0, sx.i)()) || void 0 === Ex || Ex.thirdPersonFor(Hx)
          },
          bindCustomButtonKeys: xx => {
            var Ex;
            null === (Ex = (0, sx.i)()) || void 0 === Ex || Ex.bindCustomButtonKeys(xx)
          },
          pressCustomButton: xx => {
            var Ex;
            let {
              id: Hx,
              down: Kx
            } = xx;
            null === (Ex = (0, sx.i)()) || void 0 === Ex || Ex.pressCustomButton(Hx, Kx)
          },
          setLookSensitivity: () => {},
          wakeUp: xx => {
            const Ex = (0, EE.Z)({
                Fo: xx
              }),
              Hx = () => {
                const xx = (0, sx.i)();
                return !(null !== xx && void 0 !== xx && xx.isSessionLive) || xx.send(EE.d.StopSleeping, Ex)
              };
            if (!Hx()) {
              const xx = (0, Cx.z)((() => {
                Hx() && xx()
              }))
            }
          },
          setCameraZoom: xx => {
            var Ex;
            null === (Ex = (0, sx.i)()) || void 0 === Ex || Ex.setCameraZoom(xx)
          }
        },
        queries: KE("queries"),
        lookups: {
          ...KE("lookups"),
          cameraZoom: () => {
            var xx, Ex;
            return null !== (xx = null === (Ex = (0, sx.i)()) || void 0 === Ex ? void 0 : Ex.cameraZoom()) && void 0 !== xx ? xx : 0
          }
        }
      };
    var fE = Hx(40104),
      cE = Hx(6655),
      TE = Hx(40094),
      pE = Hx(40097),
      hE = Hx(42229),
      PE = Hx(1443),
      ZE = Hx(127),
      jE = Hx(6396),
      YE = Hx(3172),
      SE = Hx(1358);
    const dE = {
      dp: () => (0, PE.e)(),
      inbuiltOverwritten: () => jE.d,
      reflectApplyHit: () => SE.b,
      definerHit: () => ZE.currentUrl.c,
      emitReplaced: () => (0, fx.b)(),
      confirmMesh: () => (0, YE.d)(),
      confirmMeshHitStack: () => (0, YE.g)()
    };
    var GE = Hx(40112),
      uE = Hx(42240);
    var aE = Hx(25),
      RE = Hx(2440),
      tE = Hx(2407),
      AE = Hx(2490),
      bE = Hx(1391),
      QE = Hx(1435),
      nE = Hx(39904);

    function wE() {
      return QE.c.get().getCurrentLanguageCode()
    }

    function DE(xx) {
      const Ex = () => {
        xx({
          translate: (xx, Ex) => (0, bE.C)(wE(), xx, Ex),
          keyBindingText: xx => {
            const Ex = (0, tE.q)(xx, aE.d.get("isTouchScreen"));
            return null !== Ex ? (0, bE.E)(wE(), Ex.translationKey, Ex.params) : (0, tE.l)((0, tE.o)(xx))
          },
          socialBadge: AE.i,
          hiddenNames: RE.c.shown,
          loadsFontRest: (0, nE.c)(wE())
        })
      };
      let Hx = !1;
      const Kx = () => {
        const xx = wE();
        (0, bE.n)(xx).then((() => {
          Hx || xx !== wE() || Ex()
        }))
      };
      let rx = (0, AE.l)();
      Ex(), Kx();
      const vx = [(0, QE.f)((() => {
        Ex(), Kx()
      })), (0, fx.p)("customBindingsChanged", Ex), (0, fx.p)("appManagerUpdated|isTouchScreen", Ex), (0, AE.e)((() => {
        const xx = (0, AE.l)();
        xx !== rx && (rx = xx, Ex())
      })), RE.c.subscribe(Ex)];
      return () => {
        Hx = !0;
        for (const xx of vx) xx()
      }
    }
    var FE = Hx(1399),
      XE = Hx(41989),
      qE = Hx(40159);
    const gE = {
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
      wasmScreens: FE.wasmScreens
    };
    let VE = null;

    function IE(xx) {
      let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      return null === VE ? function(xx) {
        var Ex, Hx;
        let Kx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const [rx, vx] = xx.split(":"), Bx = null !== (Ex = null === (Hx = gE[rx]) || void 0 === Hx ? void 0 : Hx[vx]) && void 0 !== Ex ? Ex : xx;
        return Bx.replace(/\{\{(\w+)\}\}/g, ((xx, Ex) => {
          var Hx;
          return null !== (Hx = Kx[Ex]) && void 0 !== Hx ? Hx : xx
        }))
      }(xx, Ex) : VE(xx, Ex)
    }

    function lE(xx, Ex) {
      (0, XE.c)();
      const Hx = document.createElement("div");
      Hx.setAttribute("role", "alertdialog"), Hx.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;z-index:100;display:flex;align-items:center;justify-content:center;background:rgba(0,0,0,0.7);font:16px sans-serif;color:#fff";
      const Kx = document.createElement("div");
      Kx.style.cssText = "max-width:28rem;padding:1.5rem;background:#1c2333;text-align:center";
      const rx = document.createElement("h2");
      rx.textContent = IE(xx.title);
      const vx = document.createElement("p");
      if (vx.textContent = IE(xx.help, xx.helpValues), vx.style.whiteSpace = "pre-line", Kx.append(rx, vx), xx.discordLink) {
        const xx = document.createElement("a");
        xx.href = qE.d, xx.target = "_blank", xx.rel = "noreferrer", xx.style.color = "#8ab4ff", xx.textContent = IE("wasmScreens:reportOnDiscord"), Kx.append(xx)
      }
      const Bx = document.createElement("div");
      return Bx.style.cssText = "display:flex;gap:1rem;justify-content:center;margin-top:1.5rem", Kx.append(Bx), Hx.append(Kx), document.body.append(Hx), new Promise((Kx => {
        const rx = xx => {
            null === Ex || void 0 === Ex || Ex.removeEventListener("abort", vx), Hx.remove(), Kx(xx)
          },
          vx = () => {
            rx(!1)
          };
        null === Ex || void 0 === Ex || Ex.addEventListener("abort", vx, {
          once: !0
        });
        const ox = (xx, Ex) => {
          const Hx = document.createElement("button");
          Hx.textContent = IE(xx), Hx.style.cssText = "padding:0.5rem 1.25rem;font:inherit", Hx.addEventListener("click", (() => {
            rx(Ex)
          })), Bx.append(Hx)
        };
        null !== xx.cancel && ox(xx.cancel, !1), ox(xx.confirm, !0)
      }))
    }
    var yE = Hx(11684),
      UE = Hx(738),
      kE = Hx(742),
      ME = Hx(2467),
      JE = Hx(3139),
      eE = Hx(42206),
      mE = Hx(3148);
    const LE = ["none", "idle", "now"];

    function OE() {
      const xx = () => (0, JE.D)();
      return {
        memoryBytes: () => (0, JE.t)().buffer.byteLength,
        reserveUpFront: Ex => xx().Rh(Ex),
        reserveAhead: Ex => xx().ah(Ex),
        setCeiling: Ex => {
          xx().Ah(Ex)
        },
        lowWater: () => LE[xx().uh()] ?? "none",
        stats: () => function(xx) {
          const Ex = new Uint32Array((0, JE.t)().buffer, xx, 17),
            Hx = xx => Ex[xx] ?? 0,
            Kx = xx => ({
              upFront: Hx(xx),
              ahead: Hx(xx + 1),
              onDemandInFrame: Hx(xx + 2),
              onDemand: Hx(xx + 3)
            });
          return {
            memoryBytes: Hx(0),
            initialBytes: Hx(1),
            liveBytes: Hx(2),
            peakLiveBytes: Hx(3),
            headroomBytes: Hx(4),
            unusedBytes: Hx(5),
            ceilingBytes: Hx(6),
            reservesRefused: Hx(7),
            grows: Kx(8),
            grownBytes: Kx(12),
            allocationsRefused: Hx(16)
          }
        }(xx().bh()),
        takeBallast: () => xx().Qh(),
        takePressure: () => xx().nh()
      }
    }
    var WE = Hx(6999);
    var iE = Hx(42154),
      zE = Hx(1530),
      NE = Hx(2275),
      CE = Hx(1534),
      sE = Hx(5442),
      xH = Hx(2460),
      EH = Hx(3175),
      HH = Hx(40446),
      KH = Hx(40455),
      rH = Hx(917);
    var vH = Hx(5720);
    let BH = null;
    var oH = Hx(1404),
      fH = Hx(1415),
      cH = Hx(2308),
      TH = Hx(6310),
      pH = Hx(6375),
      hH = Hx(5923),
      PH = Hx(73),
      ZH = Hx(986),
      jH = Hx(2279),
      YH = Hx(982),
      SH = Hx(37352),
      dH = Hx(971),
      GH = Hx(42247),
      uH = Hx(7146),
      aH = Hx(6321);

    function RH(xx) {
      let {
        surface: Ex,
        backend: Hx
      } = xx;
      const Kx = (rx = Ex.width, vx = Ex.height, Math.max(0, rx) * Math.max(0, vx) * 8);
      var rx, vx;
      if ("webgl" !== Hx && "webgl1" !== Hx) return Kx;
      try {
        var Bx;
        const xx = Ex,
          Kx = "webgl" === Hx ? xx.getContext("webgl2") : xx.getContext("webgl");
        null === Kx || void 0 === Kx || null === (Bx = Kx.getExtension("WEBGL_lose_context")) || void 0 === Bx || Bx.loseContext()
      } catch {}
      return Kx
    }
    var tH = Hx(6329);

    function AH(xx) {
      let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => document.createElement("canvas");
      try {
        var Hx;
        const Kx = Ex(),
          rx = xx ? Kx.getContext("webgl") : Kx.getContext("webgl2");
        return null !== rx && (null === (Hx = rx.getExtension("WEBGL_lose_context")) || void 0 === Hx || Hx.loseContext(), !0)
      } catch {
        return !1
      }
    }
    var bH = Hx(42183),
      QH = Hx(40434);
    const nH = "[bloxd-wasm-client]",
      wH = [6e4, 12e4];
    let DH, FH = null;

    function XH(xx, Ex) {
      clearTimeout(DH), FH = xx;
      const Hx = (xx, Kx, rx) => {
        DH = setTimeout((() => {
          const {
            due: rx,
            filledBefore: vx
          } = (0, bH.d)(), Bx = function(xx, Ex, Hx) {
            if (!(0, QH.b)()) return "gate";
            const Kx = xx.joined();
            return null === Kx ? "no-game" : Kx !== FH ? "other-game" : xx.halted() ? "halted" : Ex > 0 ? null : Hx > 0 ? "filled-before" : "none-listed"
          }(Ex, rx, vx);
          if ((0, dx.logClientMeasurement)("wasm_cache_fill", {
              due: rx,
              filledBefore: vx,
              atS: Kx / 1e3
            }, {
              result: null !== Bx && void 0 !== Bx ? Bx : "filling"
            }), null === Bx) {
            console.info(`${nH} wasm cache fill: downloading ${rx} module(s) for the HTTP cache, ${Kx/1e3} s after playable`);
            const xx = performance.now();
            return void(0, bH.e)().then((Ex => {
              let {
                downloaded: Hx,
                failed: Kx
              } = Ex;
              const rx = (0, bH.d)().due,
                vx = Math.round(performance.now() - xx),
                Bx = Kx > 0 ? "failed" : rx > 0 ? "left" : "filled";
              (0, dx.logClientMeasurement)("wasm_cache_fill_done", {
                downloaded: Hx,
                failed: Kx,
                left: rx,
                ms: vx
              }, {
                result: Bx
              }), console.info(`${nH} wasm cache fill ${Bx}: ${Hx} downloaded, ${Kx} failed, ${rx} still due, ${vx} ms`)
            }))
          }
          const ox = "gate" === Bx ? void 0 : wH[xx + 1],
            fx = `${nH} wasm cache fill skipped: ${Bx}, ${Kx/1e3} s after playable, ${`${rx} module(s) due, ${vx} filled before`}${void 0===ox?"":"; checking again later"}`;
          "none-listed" === Bx || "filled-before" === Bx ? console.info(fx) : "gate" !== Bx && console.warn(fx), void 0 !== ox && Hx(xx + 1, ox, ox - Kx)
        }), rx)
      };
      Hx(0, wH[0], wH[0])
    }
    var qH = Hx(40040),
      gH = Hx(1107);
    const VH = {
      noaReady: null,
      beforeServerListeners: null,
      wasmNetReady: null,
      wasmSessionReady: null,
      serverSilenceExcused: null
    };
    var IH = Hx(42252);
    class lH {
      constructor(xx, Ex, Hx) {
        this.showView = xx, this.holdForAd = Ex, this.render = Hx
      }
      pointerUnlockRequestsChanged() {
        (0, GH.v)()
      }
      pointerLockDebugEntries() {
        return [{
          label: "Locked to the canvas",
          value: String((0, GH.o)())
        }]
      }
      setGameViewShown(xx) {
        this.showView(xx)
      }
      setGameView(xx) {
        (0, IH.h)(xx)
      }
      videoAdHold(xx, Ex) {
        this.holdForAd(xx, Ex)
      }
      gameRender() {
        return this.render()
      }
    }
    class yH {
      leave(xx) {
        ! function(xx) {
          if (null !== (0, Px.c)().websocketUrl) try {
            (0, Cx.P)().leaveGame(xx)
          } finally {
            (0, Px.p)({
              websocketUrl: null
            })
          }
        }(xx)
      }
      isReplay() {
        return !1
      }
    }
    class UH {
      constructor(xx) {
        this.workMs = xx
      }
      watchFrameStarts(xx) {
        return (0, Cx.v)(xx)
      }
      watchFrames(xx) {
        return (0, Cx.t)(xx)
      }
      watchTicks(xx) {
        return (0, Cx.z)(xx)
      }
      frameWorkMs() {
        return this.workMs()
      }
    }
    var kH = Hx(40166),
      MH = Hx(1651),
      JH = Hx(42256);

    function eH(xx) {
      return xx >= 0 ? Math.min(1, xx) : 0
    }

    function mH(xx, Ex) {
      const {
        fade: Hx
      } = xx;
      return null === Hx || Ex - Hx.at >= Hx.ms ? xx.volume : Hx.from + (xx.volume - Hx.from) * Math.max(0, (Ex - Hx.at) / Hx.ms)
    }

    function LH(xx) {
      const Ex = Object.entries(xx),
        Hx = new Uint32Array(Ex.length);
      let Kx = 0;
      for (const [Bx, [, ox]] of Ex.entries()) Hx[Bx] = ox.length, Kx += ox.length;
      const rx = new Float64Array(3 * Kx);
      let vx = 0;
      for (const [, Bx] of Ex)
        for (const xx of Bx) rx.set(xx, vx), vx += 3;
      return {
        blocks: Ex.map((xx => {
          let [Ex] = xx;
          return Ex
        })).join("\0"),
        counts: Hx,
        values: rx
      }
    }
    class OH {
      constructor(xx, Ex) {
        this.core = xx, this.warn = Ex, this.latest = 0
      }
      async feed() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : WH;
        const Ex = ++this.latest;
        let Hx;
        try {
          Hx = await xx()
        } catch (Kx) {
          return void(this.core.isStopped || Ex !== this.latest || this.warn("the block colours didn't load, so block particles draw grey", Kx))
        }
        Ex === this.latest && (this.core.setBlockColours(Hx) || this.core.isStopped || this.warn("the core refused the block colours: block particles draw grey"))
      }
    }
    async function WH() {
      return LH((await Hx.e(10).then((() => Hx(37714)))).averageColors)
    }
    var iH = Hx(7155),
      zH = Hx(7158),
      NH = Hx(40052),
      CH = Hx(5683),
      sH = Hx(40161),
      xK = Hx(40025),
      EK = Hx(732),
      HK = Hx(41278),
      KK = Hx(730),
      rK = Hx(468),
      vK = Hx(39962);
    const BK = [3e4, 12e4, 3e5];
    class oK extends Error {}
    const fK = {
      mobTypes: EK.n,
      vehicleTypes: HK.c,
      mobAiStates: EK.l,
      playerPoses: KK.n
    };
    var cK = Hx(39939),
      TK = Hx(39968),
      pK = Hx(39988),
      hK = Hx(40050),
      PK = Hx(5392),
      ZK = Hx(1215),
      jK = Hx(42263),
      YK = Hx(42265),
      SK = Hx(3197),
      dK = Hx(1513);
    const GK = "Reconnecting";
    class uK {
      constructor(xx) {
        this.hooks = xx, this.graceMs = 0, this.sessionBased = !1, this.controller = void 0, this.frozen = !1, this.stopped = !1, this.listening = !1, this.ended = !1, this.retryNow = () => {
          "visible" === document.visibilityState && this.controller.retryNow()
        }, this.onPageHide = xx => {
          xx.persisted || this.leave()
        }, this.controller = new SK.c((Ex => xx.reconnect(Ex)), {
          isSessionLive: () => !this.ended && xx.isLive(),
          onPhaseChanged: xx => {
            this.onPhaseChanged(xx)
          },
          onReconnected: Ex => {
            xx.onReconnected(Ex)
          },
          onGaveUp: Ex => {
            !this.ended && xx.isLive() && xx.onGaveUp(this.sessionBased, Ex)
          }
        })
      }
      onInitialInfo(xx, Ex) {
        this.graceMs = xx, this.sessionBased = Ex
      }
      canHoldSeat() {
        return this.graceMs > 0 && !this.ended
      }
      isResuming() {
        return "connected" !== this.controller.phase
      }
      onConnectionLost(xx) {
        this.ended || this.controller.onConnectionLost(xx, this.graceMs)
      }
      onResuming() {
        this.ended || this.controller.onResuming()
      }
      onResumed() {
        this.controller.stop()
      }
      leave() {
        const xx = this.isResuming() && !this.controller.awaitingResumeOnRoom,
          Ex = this.controller.heldToken;
        this.end(), xx && "" !== Ex && this.hooks.releaseSeat(Ex)
      }
      end() {
        this.ended = !0, this.controller.stop()
      }
      onPhaseChanged(xx) {
        const Ex = (0, SK.v)(xx);
        Ex !== this.stopped && (this.stopped = Ex, this.hooks.freeze(Ex));
        const Hx = "frozen" === xx || "resuming" === xx && this.frozen;
        Hx && !this.frozen ? (0, dK.p)(GK, {
          overridesPause: !0
        }) : !Hx && this.frozen && (0, dK.o)(GK), this.frozen = Hx, this.setListening("connected" !== xx), fx.l.ap(SK.s, Hx ? "frozen" : xx)
      }
      setListening(xx) {
        xx !== this.listening && (this.listening = xx, xx ? (window.addEventListener("online", this.retryNow), document.addEventListener("visibilitychange", this.retryNow), window.addEventListener("pagehide", this.onPageHide)) : (window.removeEventListener("online", this.retryNow), document.removeEventListener("visibilitychange", this.retryNow), window.removeEventListener("pagehide", this.onPageHide)))
      }
    }
    var aK = Hx(7166),
      RK = Hx(3998);
    const tK = RK.B.KeysDisabled | RK.B.LookFrozen | RK.B.ClicksSuppressed,
      AK = SK.d;
    var bK = (0, YK.d)("resumingConn");
    class QK {
      constructor(xx) {
        let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.shell = xx, this.now = Ex, this.session = void 0, this.attempt = null, this.landed = null, this.initialInfoConn = 0, this.initialInfoOffer = !1, this.completedEarlyConn = 0, Object.defineProperty(this, bK, {
          writable: !0,
          value: 0
        }), this.drops = 0, this.session = new uK({
          reconnect: xx => this.reconnect(xx),
          isLive: () => xx.isLive(),
          onReconnected: Ex => {
            this.landed = Ex, xx.onReconnected(Ex), this.landIfResumed()
          },
          onGaveUp: (Ex, Hx) => {
            this.abortAttempt(), xx.onGaveUp(Ex, Hx)
          },
          freeze: Ex => {
            xx.xI(Ex), (0, aK.f)(tK, Ex ? tK : 0, "reconnectFreeze")
          },
          releaseSeat: xx => {
            this.releaseSeat(xx)
          }
        })
      }
      isResuming() {
        return this.session.isResuming()
      }
      get resumingConn() {
        return (0, jK.c)(this, bK)[bK]
      }
      canHoldSeat() {
        return this.session.canHoldSeat()
      }
      onInitialInfo(xx) {
        let {
          conn: Ex,
          graceMs: Hx,
          sessionBased: Kx,
          replayOffer: rx
        } = xx;
        this.session.onInitialInfo(Hx, Kx), this.isResuming() && (this.initialInfoConn = Ex, this.initialInfoOffer = rx, this.landIfResumed())
      }
      onResumeComplete(xx) {
        0 !== xx && (xx === (0, jK.c)(this, bK)[bK] ? ((0, jK.c)(this, bK)[bK] = 0, this.session.onResumed()) : this.isResuming() && (this.completedEarlyConn = xx))
      }
      onDropped(xx) {
        this.drops++, this.landed = null, this.initialInfoConn = 0, this.initialInfoOffer = !1, this.completedEarlyConn = 0, (0, jK.c)(this, bK)[bK] = 0, this.session.onConnectionLost(xx)
      }
      leave() {
        this.session.leave(), this.dispose()
      }
      dispose() {
        this.abortAttempt(), this.landed = null, this.completedEarlyConn = 0, (0, jK.c)(this, bK)[bK] = 0, this.session.end()
      }
      reconnect(xx) {
        const Ex = this.attempt;
        if (null !== Ex && this.awaitingJoinRoom(Ex)) return Ex.result;
        this.abortAttempt();
        const Hx = new AbortController,
          Kx = this.drops,
          rx = {
            attachedAt: null
          },
          vx = this.shell.reconnect(xx, Hx.signal, (() => {
            rx.attachedAt = this.now()
          })).then((xx => {
            if (this.clearAttempt(Bx), this.drops !== Kx) throw new Error("the resumed room dropped before its attempt settled");
            return xx
          }), (xx => {
            throw this.clearAttempt(Bx), xx
          })),
          Bx = {
            abort: Hx,
            socket: rx,
            result: vx
          };
        return this.attempt = Bx, vx
      }
      clearAttempt(xx) {
        this.attempt === xx && (this.attempt = null)
      }
      abortAttempt() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : new DOMException("the reconnect attempt was given up", "AbortError");
        const Ex = this.attempt;
        this.attempt = null, null === Ex || void 0 === Ex || Ex.abort.abort(xx)
      }
      awaitingJoinRoom(xx) {
        const Ex = xx.socket.attachedAt;
        return null !== Ex && this.now() - Ex < AK
      }
      releaseSeat(xx) {
        const Ex = this.attempt,
          Hx = null !== Ex && this.awaitingJoinRoom(Ex);
        this.abortAttempt(new TE.v), Hx || this.shell.releaseSeat(xx)
      }
      landIfResumed() {
        const xx = this.landed;
        if (null !== xx && xx.conn === this.initialInfoConn) {
          const Ex = this.initialInfoOffer && this.completedEarlyConn !== xx.conn;
          if (this.landed = null, this.initialInfoConn = 0, this.initialInfoOffer = !1, this.completedEarlyConn = 0, this.abortAttempt(), !Ex) return void this.session.onResumed();
          (0, jK.c)(this, bK)[bK] = xx.conn, this.session.onResuming()
        }
      }
    }
    class nK {
      constructor(xx) {
        let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.onSilent = xx, this.now = Ex, this.lastHeardAt = void 0, this.resumedAt = void 0, this.lastCheckAt = void 0, this.wasVisible = "visible" === document.visibilityState, this.interval = void 0, this.check = () => {
          var xx;
          const Ex = this.now(),
            Hx = Ex - this.lastCheckAt <= 2e3;
          this.lastCheckAt = Ex;
          const Kx = "visible" === document.visibilityState;
          !Kx || Hx && this.wasVisible || (this.resumedAt = Ex), this.wasVisible = Kx, Kx && null !== (xx = VH.serverSilenceExcused) && void 0 !== xx && xx.call(VH) ? this.lastHeardAt = Ex : Kx && Ex - this.lastHeardAt > 12e3 && Ex - this.resumedAt > 2e3 && this.onSilent()
        }, this.lastHeardAt = Ex(), this.resumedAt = this.lastHeardAt, this.lastCheckAt = this.lastHeardAt, this.interval = setInterval(this.check, 1e3), document.addEventListener("visibilitychange", this.check), window.addEventListener("online", this.check)
      }
      heard() {
        this.lastHeardAt = this.now()
      }
      dispose() {
        clearInterval(this.interval), document.removeEventListener("visibilitychange", this.check), window.removeEventListener("online", this.check)
      }
    }
    var wK = Hx(42272),
      DK = Hx(40002),
      FK = Hx(39996),
      XK = Hx(2801),
      qK = Hx(2391),
      gK = Hx(6159),
      VK = Hx(40032),
      IK = Hx(7407);

    function lK(xx) {
      let {
        pack: Ex,
        gameSource: Hx
      } = xx;
      if (null !== Hx && "" !== Hx) return `game:${Hx}`;
      if (null === Ex) return "default";
      const {
        id: Kx,
        version: rx
      } = Ex.metaData;
      if (Kx !== XK.l.CUSTOM) return `${Kx}@${rx}`;
      const vx = [];
      for (const Bx of [Ex.textureOverrides, Ex.modelOverrides, Ex.animations])
        for (const [xx, Ex] of Object.entries(null !== Bx && void 0 !== Bx ? Bx : {})) vx.push(`${xx}:${Ex.length}`);
      return `${Kx}:${(0,qK.p)(vx.join())}`
    }
    var yK = Hx(6359),
      UK = Hx(5694),
      kK = Hx(42278),
      MK = Hx(1168),
      JK = Hx(5703),
      eK = Hx(113),
      mK = Hx(5510),
      LK = Hx(5462),
      OK = Hx(5497),
      WK = Hx(5470),
      iK = Hx(37397),
      zK = Hx(6170),
      NK = Hx(40079),
      CK = Hx(40070),
      sK = Hx(40084);
    const xr = zH.X.ChunkRequested | zH.X.ChunkStored | zH.X.MeshLanded | zH.X.PlayerChunk | zH.X.WorldgenQueued | zH.X.WorldgenGenerated;
    var Er = Hx(5900),
      Hr = Hx(40979),
      Kr = Hx(4003),
      rr = Hx(1987),
      vr = Hx(2090),
      Br = Hx(4497),
      or = Hx(4953),
      fr = Hx(771),
      cr = Hx(829);
    const Tr = 5,
      pr = 1e4,
      hr = 150,
      Pr = hr + 10;
    let Zr, jr = [],
      Yr = 0,
      Sr = !1;

    function dr(xx, Ex) {
      Sr || (Sr = !0, document.addEventListener("pointerlockchange", (() => {
        Yr++
      })));
      const Hx = Yr,
        Kx = performance.now();
      clearTimeout(Zr), Zr = setTimeout((() => {
        const rx = performance.now();
        rx - Kx > 2 * hr || !xx() || ! function(xx) {
          return "visible" === document.visibilityState && !document.hasFocus() && Boolean(document.pointerLockElement) && Yr === xx && !(0, hx.f)()
        }(Hx) || (jr = jr.filter((xx => rx - xx < pr)), jr.length >= Tr || (jr.push(rx), window.focus(), Ex()))
      }), hr)
    }
    var Gr = Hx(2192);

    function ur(xx) {
      const Ex = xx instanceof Element && xx !== document.body && xx !== document.documentElement && !(0, vr.o)(xx) && !xx.closest("#root");
      return {
        editable: (0, Gr.d)(xx),
        outsideView: Ex
      }
    }
    var ar = Hx(4005),
      Rr = Hx(7162),
      tr = Hx(2888),
      Ar = Hx(42286),
      br = Hx(6585);
    const Qr = 1e3 / 72;
    class nr {
      constructor() {
        this.lastMs = null, this.playMs = 0, this.sinceEnteredMs = 0, this.started = !1, this.windowMs = 0, this.intervals = [], this.late = 0, this.undrawn = 0, this.hitches = 0, this.badInRow = 0, this.fell = null
      }
      get fallenBack() {
        return this.fell
      }
      frame(xx, Ex, Hx) {
        if (null !== this.fell) return null;
        if (!Hx) return this.leftPlay(), null;
        const Kx = this.lastMs;
        if (this.lastMs = xx, null === Kx) return null;
        const rx = xx - Kx;
        if (!(rx > 0) || rx > 5e3) return this.leftPlay(), this.lastMs = xx, null;
        this.started = !0, this.playMs += rx, this.sinceEnteredMs += rx, this.windowMs += rx, this.intervals.push(rx);
        const vx = rx > br.d,
          Bx = "drawn" !== Ex;
        return this.late += vx ? 1 : 0, this.undrawn += Bx ? 1 : 0, this.hitches += vx || Bx ? 1 : 0, this.windowMs < 1e4 ? null : this.judge()
      }
      judge() {
        const xx = this.intervals.length,
          Ex = wr(this.intervals),
          Hx = this.late / xx,
          Kx = this.undrawn / xx,
          rx = Ex <= 20 && this.hitches / xx >= .2,
          vx = this.sinceEnteredMs - this.windowMs >= 6e4;
        return this.newWindow(), vx ? (this.badInRow = rx ? this.badInRow + 1 : 0, this.badInRow < 3 ? null : (this.fell = {
          playMs: this.playMs,
          medianMs: Ex,
          lateShare: Hx,
          undrawnShare: Kx
        }, this.fell)) : null
      }
      newWindow() {
        this.windowMs = 0, this.intervals.length = 0, this.late = 0, this.undrawn = 0, this.hitches = 0
      }
      leftPlay() {
        this.lastMs = null, this.started && (this.started = !1, this.sinceEnteredMs = 0, this.badInRow = 0, this.newWindow())
      }
    }

    function wr(xx) {
      var Ex;
      const Hx = [...xx].sort(((xx, Ex) => xx - Ex));
      return null !== (Ex = Hx[Hx.length >> 1]) && void 0 !== Ex ? Ex : Number.NaN
    }
    const Dr = 1e3,
      Fr = {
        look: 1 / 0,
        press: 1 / 0
      };
    let Xr = null,
      qr = !1;

    function gr(xx, Ex) {
      if (!qr) return;
      null !== Xr && Xr[Ex ? "lookStamps" : "pressStamps"]++;
      const Hx = Ex ? "look" : "press";
      xx < Fr[Hx] && (Fr[Hx] = xx)
    }

    function Vr(xx, Ex, Hx, Kx) {
      if ("mid_frames" !== Ex) return xx;
      const {
        parts: rx,
        overridden: vx
      } = (0, WK.m)();
      if (!rx.has("transfer")) return console.info(`[mid frames] parts ${[...rx].join(",")||"none"}: no transfer`), xx;
      vx && console.info(`[mid frames] parts ${[...rx].join(",")}`);
      const Bx = Hx ? Kx ? function() {
        var xx;
        if ("undefined" === typeof OffscreenCanvas || !("transferControlToOffscreen" in HTMLCanvasElement.prototype)) return !1;
        const Ex = new OffscreenCanvas(1, 1).getContext("webgl2");
        return null === Ex || void 0 === Ex || null === (xx = Ex.getExtension("WEBGL_lose_context")) || void 0 === xx || xx.loseContext(), null !== Ex
      }() ? null : "OffscreenCanvas has no WebGL2 here" : "the page's renderer is open already" : "the renderer isn't WebGL2";
      return null !== Bx ? (console.info(`[mid frames] none this session: ${Bx}`), xx) : xx.transferControlToOffscreen()
    }
    class Ir {
      constructor() {
        this.element = null
      }
      set(xx) {
        if (xx === (null !== this.element)) return;
        var Ex;
        if (!xx) return null === (Ex = this.element) || void 0 === Ex || Ex.remove(), void(this.element = null);
        const Hx = document.createElement("div");
        Hx.style.cssText = "position:fixed;left:0;bottom:0;width:1px;height:1px;background:rgba(0,0,0,.01);pointer-events:none;z-index:1", document.body.append(Hx), Hx.animate([{
          transform: "translateX(0)"
        }, {
          transform: "translateX(1px)"
        }], {
          duration: 1e3,
          iterations: 1 / 0
        }), this.element = Hx
      }
    }
    class lr {
      constructor() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        this.samples = xx, this.sumMs = 0, this.count = 0
      }
      add(xx) {
        this.sumMs += xx, this.count++, null !== this.samples && this.samples.length < 5e3 && this.samples.push(Math.round(10 * xx) / 10)
      }
      meanMs() {
        return 0 === this.count ? 0 : Math.round(this.sumMs / this.count * 10) / 10
      }
    }
    class yr {
      constructor(xx, Ex, Hx) {
        var Kx, rx;
        this.arm = xx, this.offscreen = Ex, this.host = Hx, this.intervals = [], this.lastRafMs = null, this.midCostMs = 0, this.timer = null, this.hold = new Ir, this.since = void 0, this.rafDrawn = 0, this.midDrawn = 0, this.midPaced = 0, this.skips = new Map, this.lagSamples = (0, tr.q)("midframes") ? {
          raf: [],
          mid: []
        } : null, this.lagRaf = new lr(null === (Kx = this.lagSamples) || void 0 === Kx ? void 0 : Kx.raf), this.lagMid = new lr(null === (rx = this.lagSamples) || void 0 === rx ? void 0 : rx.mid), this.parts = void 0, this.partsOverridden = void 0, this.fallBackWatch = new nr, this.drewMid = !1;
        const {
          parts: vx,
          overridden: Bx
        } = (0, WK.m)();
        this.parts = vx, this.partsOverridden = Bx, this.since = performance.now(), qr = !0, Fr.look = 1 / 0, Fr.press = 1 / 0, null !== this.lagSamples && (Xr = {
          raf: 0,
          armed: 0,
          mid: 0,
          midPaced: 0,
          lookStamps: 0,
          pressStamps: 0
        }, function(xx, Ex, Hx, Kx) {
          window.__bloxdMidFrameLag = () => ({
            arm: xx,
            offscreen: Ex,
            raf: Ur(Hx.raf),
            mid: Ur(Hx.mid),
            counts: {
              ...Kx
            }
          })
        }(this.arm, this.offscreen, this.lagSamples, Xr))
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
      holds(xx, Ex) {
        return (this.partsOverridden ? "mid_frames" === this.arm && !this.fellBack : this.drawsMids) && this.parts.has("hold") && xx && !(0, Ar.f)(Dr, Ex)
      }
      animationFrame(xx) {
        null !== this.timer && (this.clearTimer(), this.skip("late")), null !== this.lastRafMs && (this.intervals.push(xx - this.lastRafMs), this.intervals.length > 15 && this.intervals.shift()), this.lastRafMs = xx
      }
      afterAnimationFrame(xx, Ex, Hx) {
        const Kx = performance.now();
        "drawn" === Ex && (this.rafDrawn++, this.count("raf"), this.drew(this.lagRaf, Kx, !0));
        const rx = this.host.inGame(),
          vx = this.fallBackWatch.frame(xx, Ex, rx && !document.hidden);
        if (null !== vx && this.fallBack(vx), this.hold.set(this.holds(rx, Kx)), Kx - this.since >= 6e4 && this.Dp(Kx), !this.drawsMids) return;
        const Bx = this.intervalMs(),
          ox = this.skipWhy(rx, Bx, Ex, Kx - Hx, Kx);
        null === ox ? (this.count("armed"), this.timer = setTimeout((() => {
          this.timer = null, this.runMid()
        }), Math.max(0, xx + Bx / 2 - Kx))) : this.skip(ox)
      }
      fallBack(xx) {
        this.clearTimer(),
          function(xx, Ex, Hx) {
            (0, dx.logClientMeasurement)("mid_frames_fallback", {
              play_s: Math.round(xx.playMs / 1e3),
              median_ms: Math.round(10 * xx.medianMs) / 10,
              late_pct: Math.round(100 * xx.lateShare),
              undrawn_pct: Math.round(100 * xx.undrawnShare)
            }, {
              ...Hx,
              drew: Ex ? "yes" : "no"
            }), (0, jx.B)({
              value: Ex ? "midfb_drew" : "midfb_shadow",
              playMs: xx.playMs
            })
          }(xx, this.drewMid, this.tags)
      }
      stop() {
        this.clearTimer(), this.hold.set(!1), qr = !1, this.Dp(performance.now())
      }
      skipWhy(xx, Ex, Hx, Kx, rx) {
        return xx ? document.hidden ? "hidden" : (0, Ar.f)(Dr, rx) ? "projected" : Ex >= Qr && Ex <= 20 ? "paced" === Hx ? "gpu_paced" : Math.max(Kx, this.midCostMs) > Ex / 2 ? (this.midCostMs = 0, "frame_cost") : null : "raf_rate" : "not_in_game"
      }
      runMid() {
        if (document.hidden) return void this.skip("hidden");
        if ((0, Ar.f)(Dr, performance.now())) return void this.skip("projected");
        if (!this.parts.has("draw")) return void this.skip("refused");
        const xx = performance.now(),
          Ex = this.host.runMid(xx);
        switch (this.midCostMs = performance.now() - xx, Ex) {
          case iH.Vb.Drawn:
            this.midDrawn++, this.drewMid = !0, this.count("mid"), this.drew(this.lagMid, performance.now(), !1);
            break;
          case iH.Vb.Paced:
            this.midPaced++, this.count("midPaced");
            break;
          case iH.Vb.NotDrawn:
            this.skip("not_drawn");
            break;
          case iH.Vb.Refused:
            this.skip("refused"), this.countRefusal(xx)
        }
      }
      intervalMs() {
        return wr(this.intervals)
      }
      skip(xx) {
        var Ex;
        this.skips.set(xx, (null !== (Ex = this.skips.get(xx)) && void 0 !== Ex ? Ex : 0) + 1), null !== this.lagSamples && this.count(`skip_${xx}`)
      }
      countRefusal(xx) {
        if (null === this.lagSamples || void 0 === this.host.midRefusal || !this.parts.has("reasons")) return;
        const Ex = this.host.midRefusal(xx);
        0 === Ex && this.count("refused_unexplained");
        for (let Hx = 0; Hx < 32; Hx++) Ex & 1 << Hx && this.count(`refused_bit_${Hx}`)
      }
      count(xx) {
        var Ex;
        null !== this.lagSamples && null !== Xr && (Xr[xx] = (null !== (Ex = Xr[xx]) && void 0 !== Ex ? Ex : 0) + 1)
      }
      drew(xx, Ex, Hx) {
        const Kx = Hx ? Math.min(Fr.look, Fr.press) : Fr.look;
        Kx !== 1 / 0 && xx.add(Ex - Kx), Fr.look = 1 / 0, Hx && (Fr.press = 1 / 0)
      }
      Dp(xx) {
        var Ex, Hx;
        const Kx = (xx - this.since) / 1e3;
        if (0 === this.rafDrawn || Kx <= 0) return void(this.since = xx);
        const rx = this.intervalMs(),
          vx = {
            seconds: Math.round(Kx),
            drawn_per_s: Math.round((this.rafDrawn + this.midDrawn) / Kx * 10) / 10,
            raf_drawn: this.rafDrawn,
            mid_drawn: this.midDrawn,
            mid_paced: this.midPaced,
            raf_ms: Number.isFinite(rx) ? Math.round(10 * rx) / 10 : 0,
            input_to_draw_raf_ms: this.lagRaf.meanMs(),
            input_to_draw_raf_n: this.lagRaf.count,
            input_to_draw_mid_ms: this.lagMid.meanMs(),
            input_to_draw_mid_n: this.lagMid.count,
            fell_back: this.fellBack ? 1 : 0
          };
        for (const [Bx, ox] of this.skips) vx[`skip_${Bx}`] = ox;
        (0, dx.logClientMeasurement)("mid_frames", vx, this.tags), this.since = xx, this.rafDrawn = 0, this.midDrawn = 0, this.midPaced = 0, this.skips = new Map, this.lagRaf = new lr(null === (Ex = this.lagSamples) || void 0 === Ex ? void 0 : Ex.raf), this.lagMid = new lr(null === (Hx = this.lagSamples) || void 0 === Hx ? void 0 : Hx.mid)
      }
    }

    function Ur(xx) {
      const Ex = [...xx].sort(((xx, Ex) => xx - Ex)),
        Hx = xx => {
          var Hx;
          return 0 === Ex.length ? null : null !== (Hx = Ex[Math.min(Ex.length - 1, Math.ceil(xx * Ex.length) - 1)]) && void 0 !== Hx ? Hx : null
        };
      return {
        n: Ex.length,
        p50: Hx(.5),
        p90: Hx(.9),
        p99: Hx(.99)
      }
    }
    const kr = new Set([iH.Bb.KeyDown, iH.Bb.MouseMove, iH.Bb.MouseDown, iH.Bb.Wheel, iH.Bb.TouchStart, iH.Bb.TouchMove]);

    function Mr(xx) {
      return (xx.shiftKey ? iH.Wb.Shift : 0) | (xx.ctrlKey ? iH.Wb.Ctrl : 0) | (xx.altKey ? iH.Wb.Alt : 0) | (xx.metaKey ? iH.Wb.Meta : 0) | ("repeat" in xx && xx.repeat ? iH.Wb.Repeat : 0) | (xx.isTrusted ? 0 : iH.Wb.Untrusted | function(xx) {
        try {
          const {
            editable: Ex,
            outsideView: Hx
          } = ur(xx.target);
          return (Ex ? iH.Wb.UntrustedEditable : 0) | (Hx ? iH.Wb.UntrustedOutsideView : 0)
        } catch {
          return 0
        }
      }(xx))
    }

    function Jr(xx) {
      return "touchOnly" !== (0, fr.e)() && "function" === typeof xx.requestPointerLock && !(0, Br.f)(navigator.userAgent)
    }

    function er(xx) {
      return 0 === xx.button ? xx.altKey ? Rr.m["Alt+Left Click"] : Rr.m.Mouse1 : 1 === xx.button ? Rr.m.Mouse2 : Rr.m.Mouse3
    }

    function mr(xx) {
      return 1 === xx ? 4 : 2 === xx ? 2 : 1 << xx
    }
    const Lr = new Set(["AltLeft", "AltRight", "ArrowUp", "ArrowDown"]),
      Or = new Map([
        ["AltLeft", "altKey"],
        ["AltRight", "altKey"],
        ["ControlLeft", "ctrlKey"],
        ["ControlRight", "ctrlKey"],
        ["ShiftLeft", "shiftKey"],
        ["ShiftRight", "shiftKey"],
        ["MetaLeft", "metaKey"],
        ["MetaRight", "metaKey"]
      ]),
      Wr = 32768,
      ir = 1;

    function zr(xx) {
      return Math.min(Math.max(Math.round(xx), 0), 65535)
    }

    function Nr(xx, Ex, Hx) {
      const Kx = [],
        rx = (xx, Ex, Hx, rx) => {
          const vx = xx => {
            (0, vr.r)(xx) || Hx(xx)
          };
          xx.addEventListener(Ex, vx, rx), Kx.push((() => {
            xx.removeEventListener(Ex, vx, rx)
          }))
        },
        vx = {
          capture: !0,
          passive: !0
        },
        Bx = (xx, Hx, Kx, rx, vx) => (!(0, ar.e)() || !kr.has(xx)) && (Ex(xx, Hx, Kx, rx, vx), !0),
        ox = () => document.pointerLockElement === xx,
        fx = (0, cr.f)(),
        cx = xx => {
          xx.ctrlKey && Hx.ctrlCombosAreGames() && !(0, aK.e)(xx.target) && !(0, or.g)(xx) && xx.preventDefault()
        },
        Tx = (xx, Kx, rx) => {
          Hx.inspect(xx, Kx, !1), Ex(iH.Bb.KeyUp, Kx, 0, 0, (0, Kr.o)(rx, xx.timeStamp)), Hx.keyReleased(Kx)
        },
        px = new Map,
        hx = (xx, Ex, Hx) => xx[Hx] || ("AltRight" === Ex || "ControlLeft" === Ex) && xx.getModifierState("AltGraph"),
        Px = new Map,
        Zx = () => {
          px.clear(), Px.clear()
        },
        jx = xx => {
          if (xx.isTrusted && document.hasFocus())
            for (const [Ex, Hx] of Px) Px.delete(Ex), hx(xx, Ex, Hx) || (px.delete(Ex), Tx(xx, Rr.m[Ex], Mr(xx)))
        };
      xx.tabIndex = -1;
      let Yx = 0,
        Sx = 0;
      const dx = () => {
          const Ex = xx.getBoundingClientRect();
          Yx = Ex.left, Sx = Ex.top
        },
        Gx = !Hx.canLock(),
        ux = Gx && (0, Br.f)(navigator.userAgent);
      let ax = "mouse";
      const Rx = () => !ox() && ("mouse" === ax || !Hx.touchUiShown()),
        tx = (xx, Ex, Hx) => {
          const Kx = (zr(xx.clientX - Yx) | zr(xx.clientY - Sx) << 16) >>> 0;
          Bx(iH.Bb.MouseMove, iH.Zb.Point, Ex, Hx, Kx)
        };
      let Ax = !1,
        bx = 0;
      const Qx = () => {
        Ax && (Ax = !1, Hx.viewShown() && (0, GH.L)())
      };
      Kx.push((() => {
        clearTimeout(bx)
      })), rx(window, "keydown", (xx => {
        "Escape" === xx.key ? (0, GH.A)(!0) : xx.repeat || (0, aK.e)(xx.target) || (Ax = !0, clearTimeout(bx), bx = window.setTimeout(Qx, 0))
      }), vx), rx(window, "keydown", (xx => {
        Qx(), cx(xx), jx(xx);
        const Ex = Rr.m[xx.code];
        if ("number" !== typeof Ex || !Hx.viewShown()) return;
        const Kx = (0, aK.e)(xx.target);
        Kx || !Hx.prevents(Ex) && !Lr.has(xx.code) || xx.preventDefault(), xx.repeat || Hx.inspect(xx, Ex, !0), Bx(iH.Bb.KeyDown, Ex, 0, 0, (0, Kr.o)(Mr(xx), xx.timeStamp)) && px.set(xx.code, Ex), Kx || Hx.keyPressed(Ex)
      }), {
        capture: !1,
        passive: !1
      }), rx(window, "keyup", (xx => {
        "Escape" === xx.key && (0, GH.A)(!1), cx(xx), px.delete(xx.code), Px.delete(xx.code), jx(xx);
        const Ex = Rr.m[xx.code];
        "number" === typeof Ex && Tx(xx, Ex, Mr(xx))
      }), {
        capture: !0,
        passive: !1
      }), rx(window, "mousemove", (xx => {
        "mouse" === ax && Rx() ? tx(xx, xx.movementX, xx.movementY) : ox() ? (gr(xx.timeStamp, !0), Bx(iH.Bb.MouseMove, iH.Zb.Stamped, xx.movementX, xx.movementY, (0, Kr.o)(0, xx.timeStamp))) : Bx(iH.Bb.MouseMove, 0, xx.movementX, xx.movementY, 0)
      }), vx);
      let nx = 0,
        wx = 0;
      const Dx = [];
      let Fx = 0,
        Xx = !1;
      const qx = (xx, Kx) => {
          var rx;
          const vx = Kx <= 2 ? null !== (rx = Dx[Kx]) && void 0 !== rx ? rx : er(xx) : void 0;
          void 0 !== vx && Hx.inspect(xx, vx, !1), Ex(iH.Bb.MouseUp, Kx, xx.clientX, xx.clientY, (0, Kr.o)(Mr(xx), xx.timeStamp)), void 0 !== vx && Hx.keyReleased(vx)
        },
        gx = (xx, Ex, Hx) => {
          const Kx = xx.isTrusted && "number" === typeof xx.buttons;
          if (Hx && (Fx = Kx && 0 !== (xx.buttons & mr(Ex)) ? Fx | 1 << Ex : Fx & ~(1 << Ex)), !Kx) return; - 1 === Ex && 0 !== xx.buttons && (Xx = !0);
          const rx = (wx | nx) & Fx;
          if (0 !== rx && (-1 !== Ex || Xx))
            for (let vx = 0; rx >> vx !== 0; vx++) {
              const Hx = 1 << vx;
              vx !== Ex && 0 !== (rx & Hx) && 0 === (xx.buttons & mr(vx)) && (Fx &= ~Hx, nx &= ~Hx, 0 !== (wx & Hx) && (wx &= ~Hx, qx(xx, vx)))
            }
        };
      let Vx = !1,
        Ix = !1;
      rx(xx, "mousedown", (xx => {
        if ((0, ar.e)()) return;
        jx(xx), gx(xx, xx.button, !0);
        const Kx = 1 << xx.button;
        if (!ox() && (0, GH.H)() && (0, GH.e)() && (Ix = !0, !Vx)) return void(nx |= Kx);
        nx &= ~Kx;
        const rx = xx.button <= 2 ? er(xx) : void 0;
        void 0 !== rx && (Dx[xx.button] = rx, Hx.inspect(xx, rx, !0)), Rx() && tx(xx, 0, 0), Ex(iH.Bb.MouseDown, xx.button, xx.clientX, xx.clientY, (0, Kr.o)(Mr(xx), xx.timeStamp)), wx |= Kx, void 0 !== rx && Hx.keyPressed(rx)
      }), vx), rx(window, "mouseup", (xx => {
        jx(xx), gx(xx, xx.button, !1);
        const Ex = 1 << xx.button,
          Hx = 0 !== (nx & ~wx & Ex);
        nx &= ~Ex, wx &= ~Ex, Hx || qx(xx, xx.button)
      }), vx), rx(xx, "contextmenu", (xx => {
        xx.preventDefault()
      }), {
        passive: !1
      });
      const lx = xx => {
        (ox() || (0, GH.m)() && (0, dK.r)()) && (xx.ctrlKey || fx && !document.fullscreenElement) && xx.preventDefault()
      };
      rx(xx, "wheel", (xx => {
        lx(xx), jx(xx), gx(xx, -1, !1), Bx(iH.Bb.Wheel, xx.deltaMode, xx.deltaX, xx.deltaY, 0)
      }), {
        capture: !0,
        passive: !1
      });
      const yx = {
          capture: !0,
          passive: !1
        },
        Ux = xx => {
          xx ? window.addEventListener("wheel", lx, yx) : window.removeEventListener("wheel", lx, yx)
        };
      Ux((0, GH.m)()), Kx.push((0, GH.r)(Ux)), Kx.push((() => {
        Ux(!1)
      }));
      const kx = new Map,
        Mx = new Set,
        Jx = xx => {
          const Ex = "stylus" === xx.touchType;
          for (const Hx of kx.values())
            if (!Hx.touched && (Ex || Math.abs(xx.clientX - Hx.x) <= ir && Math.abs(xx.clientY - Hx.y) <= ir)) return Hx.touched = !0, !0;
          return !1
        },
        ex = xx => 32767 & xx,
        mx = new Set,
        Lx = xx => Hx => {
          gr(Hx.timeStamp, xx === iH.Bb.TouchMove);
          const Kx = (0, Kr.o)(Mr(Hx), Hx.timeStamp);
          xx !== iH.Bb.TouchStart && xx !== iH.Bb.TouchMove || ((xx, Hx) => {
            const Kx = xx.touches;
            if (Kx)
              for (const rx of mx) {
                let xx = !1;
                for (let Ex = 0; Ex < Kx.length && !xx; Ex++) xx = ex(Kx[Ex].identifier) === rx;
                xx || (mx.delete(rx), Ex(iH.Bb.TouchCancel, rx, 0, 0, Hx))
              }
          })(Hx, Kx);
          const rx = Hx.changedTouches;
          for (let Ex = 0; Ex < rx.length; Ex++) {
            const Hx = rx[Ex];
            if (xx === iH.Bb.TouchStart && Jx(Hx) && Mx.add(Hx.identifier), Mx.has(Hx.identifier)) {
              xx !== iH.Bb.TouchEnd && xx !== iH.Bb.TouchCancel || Mx.delete(Hx.identifier);
              continue
            }
            const vx = ex(Hx.identifier),
              ox = Bx(xx, vx, Hx.clientX - Yx, Hx.clientY - Sx, Kx);
            xx === iH.Bb.TouchStart ? ox && mx.add(vx) : xx !== iH.Bb.TouchMove && mx.delete(vx)
          }
        },
        Ox = Lx(iH.Bb.TouchStart);
      rx(xx, "touchstart", (xx => {
        xx.preventDefault(), (0, ar.e)() || (Hx.touchStarting(), Ox(xx))
      }), {
        passive: !1
      }), rx(xx, "touchmove", Lx(iH.Bb.TouchMove), vx), rx(xx, "touchend", Lx(iH.Bb.TouchEnd), vx), rx(xx, "touchcancel", Lx(iH.Bb.TouchCancel), vx);
      const Wx = xx => Wr | 32767 & xx,
        ix = (xx, Ex) => {
          Bx(xx, Wx(Ex.pointerId), Ex.clientX - Yx, Ex.clientY - Sx, (0, Kr.o)(Mr(Ex), Ex.timeStamp))
        };
      rx(window, "pointerdown", (Ex => {
        ax = Ex.pointerType, "mouse" === Ex.pointerType && Ex.target !== xx && Hx.viewShown() && (0, GH.P)()
      }), vx), rx(xx, "pointerdown", (xx => {
        "pen" === xx.pointerType && 0 === xx.button && (0, GH.m)() && (0, dK.r)() && (xx.preventDefault(), (0, ar.e)() || (kx.set(xx.pointerId, {
          x: xx.clientX,
          y: xx.clientY,
          touched: !1
        }), Hx.touchStarting(), ix(iH.Bb.TouchStart, xx)))
      }), {
        passive: !1
      }), rx(window, "pointermove", (xx => {
        ax = (xx => ux && "touch" === xx.pointerType && 0 === xx.buttons)(xx) ? "mouse" : xx.pointerType, kx.has(xx.pointerId) && ix(iH.Bb.TouchMove, xx), "mouse" !== ax && Rx() && tx(xx, 0, 0)
      }), vx);
      const zx = xx => Ex => {
        kx.delete(Ex.pointerId) && ix(xx, Ex)
      };
      rx(window, "pointerup", zx(iH.Bb.TouchEnd), vx), rx(window, "pointercancel", zx(iH.Bb.TouchCancel), vx);
      let Nx = 0,
        Cx = !1;
      const sx = () => {
          Nx = 0, Cx && Hx.coverHeld() || (dx(), Hx.resized())
        },
        xE = () => {
          if (Cx && Hx.coverHeld()) return;
          const xx = Hx.sizeCanvas();
          null !== xx && (Cx = !0, Ex(iH.Bb.Resize, 0, xx.cssWidth, xx.cssHeight, (0, Kr.h)(xx.renderScale))), dx(), Hx.resized(), 0 === Nx && (Nx = requestAnimationFrame(sx))
        };
      rx(window, "resize", xE, vx), Kx.push(Hx.watchRenderScale(xE)), Kx.push((() => {
        cancelAnimationFrame(Nx)
      })), rx(window, "focus", (xx => {
        xx.isTrusted && (Ex(iH.Bb.Focus, 0, 0, 0, 0), Hx.viewShown() && (0, GH.P)())
      }), {
        passive: !0
      });
      const EE = () => {
          (0, GH.A)(!1), nx = 0
        },
        HE = () => {
          mx.clear(), kx.clear(), Mx.clear()
        };
      let KE = 0,
        rE = 0;
      rx(window, "blur", (Kx => {
        EE(), (0, GH.i)();
        for (const xx of px.keys()) {
          const Ex = Or.get(xx);
          void 0 !== Ex && Px.set(xx, Ex)
        }
        Kx.isTrusted && ((xx => {
          for (const [Hx, Kx] of kx) Ex(iH.Bb.TouchCancel, Wx(Hx), Kx.x, Kx.y, (0, Kr.o)(0, xx));
          kx.clear()
        })(Kx.timeStamp), Ex(iH.Bb.Blur, iH.q.KeepTouches, 0, 0, 0)), fx && Kx.isTrusted && (dr((() => (0, dK.r)() && Hx.viewShown()), (() => {
          xx.focus({
            preventScroll: !0
          })
        })), clearTimeout(rE), rE = window.setTimeout((() => {
          if (!document.hasFocus()) {
            for (const xx of px.values()) Tx(Kx, xx, 0);
            Zx()
          }
        }), Pr)), clearTimeout(KE), KE = window.setTimeout((() => {
          document.activeElement instanceof HTMLIFrameElement && (0, dK.r)() && Hx.viewShown() && xx.focus({
            preventScroll: !0
          })
        }), 0)
      }), {
        passive: !0
      }), Kx.push((() => {
        clearTimeout(KE), clearTimeout(rE), clearTimeout(Zr)
      })), rx(window, "mousedown", (Ex => {
        fx && Ex.isTrusted && !document.hasFocus() && (0, dK.r)() && Hx.viewShown() && (window.focus(), xx.focus({
          preventScroll: !0
        }))
      }), vx), rx(document, "visibilitychange", (() => {
        document.hidden ? (Ex(iH.Bb.Blur, 0, 0, 0, 0), HE()) : document.hasFocus() && Ex(iH.Bb.Focus, 0, 0, 0, 0)
      }), {
        passive: !0
      }), Kx.push((0, ar.k)((() => {
        EE(), Ex(iH.Bb.Blur, iH.q.Release, 0, 0, 0), Hx.keysReleased(), Zx(), wx = 0, HE(), Ex(iH.Bb.Joystick, 0, 0, 0, 0), document.hasFocus() && Ex(iH.Bb.Focus, 0, 0, 0, 0)
      })));
      const vE = () => Gx && !(0, GH.m)() ? iH.vc.Lockless : iH.vc.Released,
        BE = () => {
          ox() && (Vx = !1, Ix = !1), Ex(iH.Bb.PointerLock, ox() ? iH.vc.Locked : vE(), 0, 0, 0), (0, GH.E)(ox())
        };
      return rx(document, "pointerlockchange", BE, {
        passive: !0
      }), rx(document, "pointerlockerror", (() => {
        Vx ||= Ix, Ix = !1, (0, GH.p)()
      }), {
        passive: !0
      }), Gx && Kx.push((0, GH.r)((() => {
        Ex(iH.Bb.PointerLock, vE(), 0, 0, 0)
      }))), xE(), Ex(document.hasFocus() ? iH.Bb.Focus : iH.Bb.Blur, 0, 0, 0, 0), BE(), () => {
        for (const xx of Kx.splice(0)) xx()
      }
    }
    var Cr = Hx(5577),
      sr = Hx(6353),
      xv = Hx(37380),
      Ev = Hx(68);
    const Hv = new Map(Rr.e.map(((xx, Ex) => [xx, Ex]))),
      Kv = ["jump", "primary-fire", "alt-fire"],
      rv = ["primary-fire", "alt-fire"];

    function vv(xx) {
      return `${Ev.c}${xx}`
    }
    const Bv = ["forward", "backward", "left", "right", "sprint", "jump"];

    function ov(xx) {
      const Ex = [];
      for (const Hx of xx) {
        const xx = "string" === typeof Hx ? Rr.m[Hx] : void 0;
        "number" === typeof xx && Ex.push(xx)
      }
      return Ex
    }
    class fv {
      constructor() {
        this.keys = new Map, this.preventKeys = new Set, this.movementKeys = new Set, this.checkedDown = new Set, this.checkedUp = new Set;
        for (const [xx, Ex] of Object.entries(Rr.h)) this.keys.set(xx, Ex);
        this.updateKeySets()
      }
      prevents(xx) {
        return this.preventKeys.has(xx)
      }
      moves(xx) {
        return this.movementKeys.has(xx)
      }
      checks(xx, Ex) {
        return (Ex ? this.checkedDown : this.checkedUp).has(xx)
      }
      sync(xx, Ex) {
        for (const [Hx, Kx] of this.keys) {
          const rx = xx(vv(Hx)),
            vx = Array.isArray(rx) ? ov(rx) : Rr.h[Hx];
          (vx.length !== Kx.length || vx.some(((xx, Ex) => xx !== Kx[Ex]))) && this.bind(Hx, vx, Ex)
        }
      }
      bind(xx, Ex, Hx) {
        const Kx = Hv.get(xx);
        if (void 0 !== Kx) {
          Hx(iH.Bb.Binding, 0, 0, 0, Kx | iH.m.Clear << 8);
          for (const vx of [...Ex, ...null !== (rx = Rr.i[xx]) && void 0 !== rx ? rx : []]) {
            var rx;
            Hx(iH.Bb.Binding, vx, 0, 0, Kx | iH.m.Add << 8)
          }
          this.keys.set(xx, Ex), this.updateKeySets()
        }
      }
      updateKeySets() {
        this.preventKeys.clear();
        for (const Kx of Rr.q)
          for (const Ex of null !== (xx = this.keys.get(Rr.e[Kx])) && void 0 !== xx ? xx : []) {
            var xx;
            this.preventKeys.add(Ex)
          }
        this.movementKeys.clear();
        for (const Kx of Bv)
          for (const xx of null !== (Ex = this.keys.get(Kx)) && void 0 !== Ex ? Ex : []) {
            var Ex;
            this.movementKeys.add(xx)
          }
        for (const [Kx, rx] of [
            [this.checkedDown, Kv],
            [this.checkedUp, rv]
          ]) {
          Kx.clear();
          for (const xx of rx)
            for (const Ex of null !== (Hx = this.keys.get(xx)) && void 0 !== Hx ? Hx : []) {
              var Hx;
              Kx.add(Ex)
            }
        }
      }
    }
    var cv = Hx(7160),
      Tv = Hx(40679);
    const pv = "[bloxd-wasm-client]";

    function hv() {
      return "inGame" === aE.d.get("gameState") && !(0, rr.u)()
    }
    let Pv = null;

    function Zv(xx, Ex) {
      Pv && Ex.writePendingInput() && Pv.push(function(xx, Ex) {
        let Hx = "";
        for (const Kx of Ex) Hx += Kx.toString(16).padStart(2, "0");
        return Hx ? `${xx} ${Hx}` : String(xx)
      }(xx, Ex.rings.input.written()))
    }
    const jv = [];

    function Yv(xx, Ex, Hx, Kx) {
      xx === iH.bb.InputAction && Kx === iH.wb && jv.push(Ex.getUint32(Hx, !0))
    }
    var Sv = Hx(42290),
      dv = Hx(40021);
    const Gv = 6e4,
      uv = 3e5;
    var av = Hx(6093);
    var Rv = Hx(40120),
      tv = Hx(42294),
      Av = Hx(16);

    function bv(xx, Ex) {
      const Hx = Av.lb.encode(Ex);
      ! function(xx, Ex) {
        let Hx = Ex >= 0 ? 2 * Ex : 2 * -Ex - 1;
        for (; Hx >= 128;) xx.push(Hx % 128 | 128), Hx = Math.floor(Hx / 128);
        xx.push(Hx)
      }(xx, Hx.length);
      for (const Kx of Hx) xx.push(Kx)
    }
    let Qv, nv, wv;
    (() => {
      const xx = ["length", 0, 1, 2, 80, 8, 16, 3, 243, "vecQCP", "A", 512, "a", "012345", "d", "c", 15, 113, 6, 4, "b", "e", 210, 36, 226, 114, 1023, 63, 128, 12, 43, 255, 186, 29, 32, 5, 24, 7, 18, 10, 19, 64, 228, 65535, 94, "q", "resolv", "then", void 0, "postCo", "okies", 34, 70, !1, 230, 129, null, "Block ", "image "];

      function Ex() {}
      "VemNJK" in Ex && function(...Ex) {
        Tx(Ex[xx[0]] = xx[1], Ex[xx[44]] = function(...Ex) {
          function Hx(...Ex) {
            return Ex[xx[0]] = xx[2], fx(Bx(hx(Ex[xx[1]])))
          }

          function Kx(...Ex) {
            return Ex[xx[0]] = xx[3], fx(ox(hx(Ex[xx[1]]), hx(Ex[xx[2]])))
          }

          function rx(...Ex) {
            return Ex[xx[0]] = xx[3], cx(ox(hx(Ex[xx[1]]), hx(Ex[xx[2]])))
          }

          function vx(xx, Ex, Hx) {
            return px(ox(hx(xx), hx(Ex)), Hx)
          }

          function Bx(...Ex) {
            return Ex[xx[0]] = xx[2], Zx(tx(Px(Ex[xx[1]]), Ex[xx[1]].length * xx[5]))
          }

          function ox(...Ex) {
            Tx(Ex[xx[0]] = xx[3], Ex[-xx[4]] = Px(Ex[xx[1]])), Ex[-xx[4]].length > xx[6] && (Ex[-xx[4]] = tx(Ex[-xx[4]], Ex[xx[1]].length * xx[5]));
            var Hx = Array(xx[6]),
              Kx = Array(xx[6]);
            for (Ex[xx[7]] = xx[1]; Ex[xx[7]] < xx[6]; Ex[xx[7]]++) Tx(Hx[Ex[xx[7]]] = 909522486 ^ Ex[-xx[4]][Ex[xx[7]]], Kx[Ex[xx[7]]] = 1549556828 ^ Ex[-xx[4]][Ex[xx[7]]]);
            return Ex[xx[8]] = tx(Hx.concat(Px(Ex[xx[2]])), xx[11] + Ex[xx[2]].length * xx[5]), Zx(tx(Kx.concat(Ex[xx[8]]), function(Ex, Hx, Kx) {
              if (Ex === xx[9] + xx[10]) return Hx + Kx
            }(xx[9] + xx[10], xx[11], 256)))
          }

          function fx(...Hx) {
            Hx[xx[0]] = xx[2];
            try {
              Ex[xx[12]]
            } catch (Kx) {
              Ex[xx[12]] = xx[1]
            }
            for (Tx(Hx[xx[2]] = Ex[xx[12]] ? xx[13] + "6789ABCDEF" : xx[13] + "6789abcdef", Hx[xx[3]] = "", Hx[xx[15]] = xx[48]), Hx[xx[14]] = xx[1]; Hx[xx[14]] < Hx[xx[1]].length; Hx[xx[14]]++) Tx(Hx[xx[15]] = Hx[xx[1]].charCodeAt(Hx[xx[14]]), Hx[xx[3]] += Hx[xx[2]].charAt(Hx[xx[15]] >>> xx[19] & xx[16]) + Hx[xx[2]].charAt(Hx[xx[15]] & xx[16]));
            return Hx[xx[3]]
          }

          function cx(...Hx) {
            Hx[xx[0]] = xx[2];
            try {
              Ex[xx[2]]
            } catch (Kx) {
              Ex[xx[2]] = ""
            }
            for (Tx(Hx[xx[12]] = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", Hx[xx[20]] = "", Hx[-xx[17]] = Hx[xx[1]].length), Hx[xx[14]] = xx[1]; Hx[xx[14]] < Hx[-xx[17]]; Hx[xx[14]] += xx[7])
              for (Hx[xx[21]] = Hx[xx[1]].charCodeAt(Hx[xx[14]]) << xx[6] | (Hx[xx[14]] + xx[2] < Hx[-xx[17]] ? Hx[xx[1]].charCodeAt(Hx[xx[14]] + xx[2]) << xx[5] : xx[1]) | (Hx[xx[14]] + xx[3] < Hx[-xx[17]] ? Hx[xx[1]].charCodeAt(Hx[xx[14]] + xx[3]) : xx[1]), Hx[xx[18]] = xx[1]; Hx[xx[18]] < xx[19]; Hx[xx[18]]++) Hx[xx[14]] * xx[5] + Hx[xx[18]] * xx[18] > Hx[xx[1]].length * xx[5] ? Hx[xx[20]] += Ex[xx[2]] : Hx[xx[20]] += Hx[xx[12]].charAt(Hx[xx[21]] >>> xx[18] * (xx[7] - Hx[xx[18]]) & xx[27]);
            return Hx[xx[20]]
          }

          function px(...Ex) {
            var Hx, Kx, rx, vx;
            for (Tx(Ex[xx[0]] = xx[3], Ex[xx[23]] = Ex[xx[2]].length, Ex[xx[20]] = Array()), Ex[xx[22]] = Array(Math.ceil(Ex[xx[1]].length / xx[3])), Hx = xx[1]; Hx < Ex[xx[22]].length; Hx++) Ex[xx[22]][Hx] = Ex[xx[1]].charCodeAt(Hx * xx[3]) << xx[5] | Ex[xx[1]].charCodeAt(Hx * xx[3] + xx[2]);
            for (; Ex[xx[22]].length > xx[1];) {
              for (Tx(vx = Array(), rx = xx[1]), Hx = xx[1]; Hx < Ex[xx[22]].length; Hx++) Tx(rx = (rx << xx[6]) + Ex[xx[22]][Hx], Kx = Math.floor(rx / Ex[xx[23]]), rx -= Kx * Ex[xx[23]]), (vx.length > xx[1] || Kx > xx[1]) && (vx[vx.length] = Kx);
              Tx(Ex[xx[20]][Ex[xx[20]].length] = rx, Ex[xx[22]] = vx)
            }
            for (Ex[-xx[24]] = "", Hx = Ex[xx[20]].length - xx[2]; Hx >= xx[1]; Hx--) Ex[-xx[24]] += Ex[xx[2]].charAt(Ex[xx[20]][Hx]);
            for (Ex[xx[25]] = Math.ceil(Ex[xx[1]].length * xx[5] / (Math.log(Ex[xx[2]].length) / Math.log(xx[3]))), Hx = Ex[-xx[24]].length; Hx < Ex[xx[25]]; Hx++) Ex[-xx[24]] = Ex[xx[2]][xx[1]] + Ex[-xx[24]];
            return Ex[-xx[24]]
          }

          function hx(...Ex) {
            var Hx, Kx;
            for (Tx(Ex[xx[0]] = xx[2], Ex[xx[12]] = "", Ex[xx[20]] = -xx[2]); ++Ex[xx[20]] < Ex[xx[1]].length;) Tx(Hx = Ex[xx[1]].charCodeAt(Ex[xx[20]]), Kx = Ex[xx[20]] + xx[2] < Ex[xx[1]].length ? Ex[xx[1]].charCodeAt(Ex[xx[20]] + xx[2]) : xx[1]), 55296 <= Hx && Hx <= 56319 && 56320 <= Kx && Kx <= 57343 && Tx(Hx = 65536 + ((Hx & xx[26]) << xx[39]) + (Kx & xx[26]), Ex[xx[20]]++), Hx <= 127 ? Ex[xx[12]] += String.fromCharCode(Hx) : Hx <= 2047 ? Ex[xx[12]] += String.fromCharCode(192 | Hx >>> xx[18] & 31, xx[28] | Hx & xx[27]) : Hx <= xx[43] ? Ex[xx[12]] += String.fromCharCode(224 | Hx >>> xx[29] & xx[16], xx[28] | Hx >>> xx[18] & xx[27], xx[28] | Hx & xx[27]) : Hx <= 2097151 && (Ex[xx[12]] += String.fromCharCode(240 | Hx >>> xx[38] & xx[37], xx[28] | Hx >>> xx[29] & xx[27], xx[28] | Hx >>> xx[18] & xx[27], xx[28] | Hx & xx[27]));
            return Ex[xx[12]]
          }

          function Px(...Ex) {
            for (Tx(Ex[xx[0]] = xx[2], Ex[xx[32]] = Array(Ex[xx[1]].length >> xx[3])), Ex[xx[20]] = xx[1]; Ex[xx[20]] < Ex[xx[32]].length; Ex[xx[20]]++) Ex[xx[32]][Ex[xx[20]]] = xx[1];
            for (Ex[xx[20]] = xx[1]; Ex[xx[20]] < Ex[xx[1]].length * xx[5]; Ex[xx[20]] += xx[5]) Ex[xx[32]][Ex[xx[20]] >> xx[35]] |= (Ex[xx[1]].charCodeAt(Ex[xx[20]] / xx[5]) & xx[31]) << xx[36] - Ex[xx[20]] % xx[34];
            return Ex[xx[32]]
          }

          function Zx(...Ex) {
            for (Tx(Ex[xx[0]] = xx[2], Ex[xx[12]] = ""), Ex[-xx[33]] = xx[1]; Ex[-xx[33]] < Ex[xx[1]].length * xx[34]; Ex[-xx[33]] += xx[5]) Ex[xx[12]] += String.fromCharCode(Ex[xx[1]][Ex[-xx[33]] >> xx[35]] >>> xx[36] - Ex[-xx[33]] % xx[34] & xx[31]);
            return Ex[xx[12]]
          }

          function jx(...Ex) {
            return Ex[xx[0]] = xx[3], Ex[xx[1]] >>> Ex[xx[2]] | Ex[xx[1]] << xx[34] - Ex[xx[2]]
          }

          function Yx(...Ex) {
            return Ex[xx[0]] = xx[3], Ex[xx[1]] >>> Ex[xx[2]]
          }

          function Sx(xx, Ex, Hx) {
            return xx & Ex ^ ~xx & Hx
          }

          function dx(...Ex) {
            return Ex[xx[0]] = xx[7], Ex[xx[1]] & Ex[xx[2]] ^ Ex[xx[1]] & Ex[xx[3]] ^ Ex[xx[2]] & Ex[xx[3]]
          }

          function Gx(...Ex) {
            return Ex[xx[0]] = xx[2], jx(Ex[xx[1]], xx[3]) ^ jx(Ex[xx[1]], 13) ^ jx(Ex[xx[1]], 22)
          }

          function ux(...Ex) {
            return Ex[xx[0]] = xx[2], jx(Ex[xx[1]], xx[18]) ^ jx(Ex[xx[1]], 11) ^ jx(Ex[xx[1]], 25)
          }

          function ax(...Ex) {
            return Ex[xx[0]] = xx[2], jx(Ex[xx[1]], xx[37]) ^ jx(Ex[xx[1]], xx[38]) ^ Yx(Ex[xx[1]], xx[7])
          }

          function Rx(...Ex) {
            return Ex[xx[0]] = xx[2], jx(Ex[xx[1]], 17) ^ jx(Ex[xx[1]], xx[40]) ^ Yx(Ex[xx[1]], xx[39])
          }

          function tx(...Hx) {
            var Kx, rx, vx, Bx, ox, fx, cx, px, hx, Px, Zx, jx;
            for (Tx(Hx[xx[0]] = xx[3], Hx[xx[3]] = new Array(1779033703, -1150833019, 1013904242, -1521486534, 1359893119, -1694144372, 528734635, 1541459225), Hx[xx[7]] = new Array(xx[41])), Tx(Hx[xx[1]][Hx[xx[2]] >> xx[35]] |= xx[28] << xx[36] - Hx[xx[2]] % xx[34], Hx[xx[1]][(Hx[xx[2]] + xx[41] >> 9 << xx[19]) + xx[16]] = Hx[xx[2]]), hx = xx[1]; hx < Hx[xx[1]].length; hx += xx[6]) {
              for (Tx(Kx = Hx[xx[3]][xx[1]], rx = Hx[xx[3]][xx[2]], vx = Hx[xx[3]][xx[3]], Bx = Hx[xx[3]][xx[7]], ox = Hx[xx[3]][xx[19]], fx = Hx[xx[3]][xx[35]], cx = Hx[xx[3]][xx[18]], px = Hx[xx[3]][xx[37]]), Px = xx[1]; Px < xx[41]; Px++) Tx(Px < xx[6] ? Hx[xx[7]][Px] = Hx[xx[1]][Px + hx] : Hx[xx[7]][Px] = Ax(Ax(Ax(Rx(Hx[xx[7]][Px - xx[3]]), Hx[xx[7]][Px - xx[37]]), ax(Hx[xx[7]][Px - xx[16]])), Hx[xx[7]][Px - xx[6]]), Zx = Ax(Ax(Ax(Ax(px, ux(ox)), Sx(ox, fx, cx)), Ex[-xx[42]][Px]), Hx[xx[7]][Px]), jx = Ax(Gx(Kx), dx(Kx, rx, vx)), px = cx, cx = fx, fx = ox, ox = Ax(Bx, Zx), Bx = vx, vx = rx, rx = Kx, Kx = Ax(Zx, jx));
              Tx(Hx[xx[3]][xx[1]] = Ax(Kx, Hx[xx[3]][xx[1]]), Hx[xx[3]][xx[2]] = Ax(rx, Hx[xx[3]][xx[2]]), Hx[xx[3]][xx[3]] = Ax(vx, Hx[xx[3]][xx[3]]), Hx[xx[3]][xx[7]] = Ax(Bx, Hx[xx[3]][xx[7]]), Hx[xx[3]][xx[19]] = Ax(ox, Hx[xx[3]][xx[19]]), Hx[xx[3]][xx[35]] = Ax(fx, Hx[xx[3]][xx[35]]), Hx[xx[3]][xx[18]] = Ax(cx, Hx[xx[3]][xx[18]]), Hx[xx[3]][xx[37]] = Ax(px, Hx[xx[3]][xx[37]]))
            }
            return Hx[xx[3]]
          }

          function Ax(...Ex) {
            return Tx(Ex[xx[0]] = xx[3], Ex[xx[3]] = (Ex[xx[1]] & xx[43]) + (Ex[xx[2]] & xx[43]), Ex[xx[20]] = (Ex[xx[1]] >> xx[6]) + (Ex[xx[2]] >> xx[6]) + (Ex[xx[3]] >> xx[6])), Ex[xx[20]] << xx[6] | Ex[xx[3]] & xx[43]
          }
          return Tx(Ex[xx[0]] = xx[1], Ex[xx[12]] = xx[1], Ex[xx[2]] = ""), Ex[-xx[42]] = new Array(1116352408, 1899447441, -1245643825, -373957723, 961987163, 1508970993, -1841331548, -1424204075, -670586216, 310598401, 607225278, 1426881987, 1925078388, -2132889090, -1680079193, -1046744716, -459576895, -272742522, 264347078, 604807628, 770255983, 1249150122, 1555081692, 1996064986, -1740746414, -1473132947, -1341970488, -1084653625, -958395405, -710438585, 113926993, 338241895, 666307205, 773529912, 1294757372, 1396182291, 1695183700, 1986661051, -2117940946, -1838011259, -1564481375, -1474664885, -1035236496, -949202525, -778901479, -694614492, -200395387, 275423344, 430227734, 506948616, 659060556, 883997877, 958139571, 1322822218, 1537002063, 1747873779, 1955562222, 2024104815, -2067236844, -1933114872, -1866530822, -1538233109, -1090935817, -965641998), {
            hex: Hx,
            b64: rx,
            any: vx,
            hex_hmac: Kx,
            b64_hmac: rx,
            any_hmac: vx
          }
        }(), console.log(Ex[xx[44]]))
      }();
      const Kx = (xx[1], Av[xx[45]])("aGFyZHdhcmVDb25jdXJyZW5jeQ=="),
        rx = (xx[1], Av[xx[45]])("QkFCWUxPTg=="),
        vx = (xx[1], Av[xx[45]])("QW5kZXNpdGU="),
        Bx = (xx[1], Av[xx[45]])("U21vb3RoIEdyYW5pdGU="),
        ox = (xx[1], Av[xx[45]])("RGlvcml0ZQ=="),
        fx = async (Ex, Kx, rx, vx) => {
          const [{
            clientSideServerUrls: Bx
          }, {
            HttpPayloadType: ox,
            ["postJsonWithMetricsCookiesAndCustomRespons" + xx[21]]: fx
          }] = await Promise.all([Promise[xx[46] + xx[21]]()[xx[47]]((() => Hx(1404))), Promise[xx[46] + xx[21]]()[xx[47]]((() => Hx(1331)))]), cx = Bx.getHttpUrlFromWebSocketUrl(Ex.endpoint), Tx = Ex[xx[49] + xx[50]] === xx[56] ? xx[48] : await Ex[xx[49] + xx[50]]();
          await fx("" + cx + Kx, rx, {
            retries: vx
          }, ox.blob, Tx)
        };
      Qv = async (Hx, Kx) => {
        "UKk5FTC" in Ex && function(...Ex) {
          Tx(Ex[xx[0]] = xx[1], Ex[xx[20]] = function(...Hx) {
            return Tx(Hx[xx[0]] = xx[7], Hx[xx[51]] = {}), Hx[xx[3]].length !== Hx[xx[1]].length + Hx[xx[2]].length ? xx[53] : Ex[-xx[52]](Hx[xx[1]], Hx[xx[2]], Hx[xx[3]], xx[1], xx[1], xx[1], Hx[xx[51]])
          }, Ex[-xx[52]] = function(Hx, Kx, rx, vx, Bx, ox, fx) {
            var cx = xx[53];
            return ox >= rx.length || (fx["" + vx + Bx + ox] !== xx[48] ? fx["" + vx + Bx + ox] : (rx[ox] === Hx[vx] && rx[ox] === Kx[Bx] ? cx = Ex[-xx[52]](Hx, Kx, rx, vx + xx[2], Bx, ox + xx[2], fx) || Ex[-xx[52]](Hx, Kx, rx, vx, Bx + xx[2], ox + xx[2], fx) : rx[ox] === Hx[vx] ? cx = Ex[-xx[52]](Hx, Kx, rx, vx + xx[2], Bx, ox + xx[2], fx) : rx[ox] === Kx[Bx] && (cx = Ex[-xx[52]](Hx, Kx, rx, vx, Bx + xx[2], ox + xx[2], fx)), fx["" + vx + Bx + ox] = cx, cx))
          }, console.log(Ex[xx[20]]))
        }();
        const vx = function(xx, Ex, Hx, Kx) {
          const rx = [];
          bv(rx, xx), bv(rx, Ex), bv(rx, Hx);
          for (const vx of Kx) rx.push(vx);
          return rx
        }(Hx.game, Hx.lobby, Hx.sessionId, Kx);
        try {
          await fx(Hx, "/persisted/keep-alive", {
            type: "Rp",
            data: vx
          }, xx[7])
        } catch (rx) {
          function ox(...Ex) {
            Tx(Ex[xx[0]] = xx[1], Ex[xx[12]] = function(...Ex) {
              for (Tx(Ex[xx[0]] = xx[2], Ex[xx[12]] = Ex[xx[1]].length, Ex[xx[20]] = [], Ex[xx[15]] = xx[1], Ex[xx[55]] = xx[1], Ex[xx[1]].sort(((xx, Ex) => xx - Ex))), Ex[-xx[54]] = xx[1]; Ex[-xx[54]] < Ex[xx[12]]; Ex[-xx[54]]++)
                if (!(Ex[-xx[54]] > xx[1] && Ex[xx[1]][Ex[-xx[54]]] === Ex[xx[1]][Ex[-xx[54]] - xx[2]]))
                  for (Tx(Ex[xx[15]] = Ex[-xx[54]] + xx[2], Ex[xx[55]] = Ex[xx[12]] - xx[2]); Ex[xx[15]] < Ex[xx[55]];)
                    if (Ex[xx[1]][Ex[-xx[54]]] + Ex[xx[1]][Ex[xx[15]]] + Ex[xx[1]][Ex[xx[55]]] < xx[1]) Ex[xx[15]]++;
                    else if (Ex[xx[1]][Ex[-xx[54]]] + Ex[xx[1]][Ex[xx[15]]] + Ex[xx[1]][Ex[xx[55]]] > xx[1]) Ex[xx[55]]--;
              else {
                for (Ex[xx[20]].push([Ex[xx[1]][Ex[-xx[54]]], Ex[xx[1]][Ex[xx[15]]], Ex[xx[1]][Ex[xx[55]]]]); Ex[xx[15]] < Ex[xx[55]] && Ex[xx[1]][Ex[xx[15]]] === Ex[xx[1]][Ex[xx[15]] + xx[2]];) Ex[xx[15]]++;
                for (; Ex[xx[15]] < Ex[xx[55]] && Ex[xx[1]][Ex[xx[55]]] === Ex[xx[1]][Ex[xx[55]] - xx[2]];) Ex[xx[55]]--;
                Tx(Ex[xx[15]]++, Ex[xx[55]]--)
              }
              return Ex[xx[20]]
            }, console.log(Ex[xx[12]]))
          }
          "zT76OU" in Ex && ox(), console.warn(rx)
        }
      };
      const cx = (...Ex) => (Ex[xx[0]] = xx[3], Object.getOwnPropertyDescriptor(Ex[xx[1]], Ex[xx[2]]));

      function Tx() {
        Tx = function() {}
      }
      nv = () => {
        if ((xx[1], Av.P)(), cx(navigator, Kx) !== xx[48]) {
          function Hx(...Ex) {
            Ex[xx[0]] = xx[1]
          }
          return "wxA_Lg" in Ex && Hx(), vx
        }
        return cx(window, rx) === xx[48] ? Bx : ox
      }, wv = async Ex => {
        try {
          const Kx = nv(),
            {
              retryTransientHttpFailures: rx
            } = await Promise[xx[46] + xx[21]]()[xx[47]]((() => Hx(2218)));
          await rx(xx[57] + xx[58] + "post", (() => fx(Ex, "/images/" + Kx + ".png", {
            block: Kx
          }, xx[1])), 8e3)
        } catch (Kx) {
          console.error(xx[57] + xx[58] + "post failed:", Kx)
        }
      }
    })();
    var Dv = Hx(42237);
    const Fv = 1e3 * Dv.e.seatReservationSeconds - 3e3;
    class Xv {
      constructor(xx) {
        var Ex, Hx, Kx, rx;
        let vx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.seat = void 0, this.follow = void 0, this.wallNow = void 0, this.monoNow = void 0, this.wallAt = void 0, this.monoAt = void 0, this.sleep = void 0, this.answeredAt = null, this.posts = 0, this.refusals = 0, this.request = "pending", this.use = "unused", this.wallNow = null !== (Ex = vx.wallNow) && void 0 !== Ex ? Ex : Date.now, this.monoNow = null !== (Hx = vx.monoNow) && void 0 !== Hx ? Hx : () => performance.now(), this.wallAt = this.wallNow(), this.monoAt = this.monoNow(), this.sleep = null !== (Kx = vx.sleep) && void 0 !== Kx ? Kx : cH.e, this.follow = new fH.e(vx.signal);
        const Bx = null !== (rx = vx.fetch) && void 0 !== rx ? rx : fetch;
        this.seat = (0, wK.g)(xx.endpoint, xx.roomName, xx.joinOptions, {
          sleep: this.sleep,
          signal: this.follow.signal,
          fetch: (xx, Ex) => (this.posts++, this.wallAt = this.wallNow(), this.monoAt = this.monoNow(), Bx(xx, Ex)),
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
      async take(xx) {
        if ("rematched" === this.use) return;
        (0, fH.x)(xx);
        const Ex = "pending" !== this.request,
          Hx = () => {
            this.abort((0, fH.i)(xx))
          };
        let Kx;
        null === xx || void 0 === xx || xx.addEventListener("abort", Hx, {
          once: !0
        });
        try {
          Kx = await this.seat
        } catch (rx) {
          if ((0, fH.x)(xx), !Ex) throw rx;
          return void(this.use = "lost")
        } finally {
          null === xx || void 0 === xx || xx.removeEventListener("abort", Hx)
        }
        if ((0, fH.x)(xx), !(this.ageMs() > Fv)) return this.use = "taken", Kx;
        this.use = "renewed"
      }
      async reserveInstead(xx, Ex) {
        try {
          return await xx()
        } catch (Hx) {
          const rx = this.holdLeftMs();
          if (!(Hx instanceof TE.o) || Hx.code !== Kx.e.duplicateLobbyNameError.code || 0 === rx) throw Hx;
          return await this.sleep(rx + 500, Ex), xx()
        }
      }
      release() {
        const {
          request: xx,
          use: Ex
        } = this, Hx = this.holdsNoSeat();
        return this.abort(), "taken" === Ex || Hx ? null : {
          unused: "unused" === Ex ? "abandoned" : Ex,
          answered: "answered" === xx,
          Iy: Math.round(this.ageMs())
        }
      }
      holdsNoSeat() {
        return this.posts === this.refusals
      }
      holdLeftMs() {
        var xx;
        if ("taken" === this.use || this.holdsNoSeat()) return 0;
        const Ex = null !== (xx = this.answeredAt) && void 0 !== xx ? xx : {
            wall: this.wallAt,
            mono: this.monoAt
          },
          Hx = Math.max(this.wallNow() - Ex.wall, this.monoNow() - Ex.mono);
        return Math.max(0, 1e3 * Dv.e.seatReservationSeconds - Hx)
      }
      ageMs() {
        return Math.max(this.wallNow() - this.wallAt, this.monoNow() - this.monoAt)
      }
      abort(xx) {
        (0, fH.m)(this.follow.controller, xx)
      }
    }
    var qv = Hx(39744),
      gv = Hx(42303);
    const Vv = [0, 1e3, 4e3],
      Iv = Vv.length,
      lv = new Uint8Array(0);
    class yv {
      constructor(xx) {
        if (this.options = xx, this.slots = [], this.workers = null, this.stopped = !1, this.resting = !1, this.pool = [], this.failedJobs = 0, this.memoryFailureCounted = !1, this.faultsReported = new Set, this.refusals = new Map, this.heapRefusals = 0, null === xx.module) return this.stopped = !0, void xx.fail("no wasm module for the meshing workers");
        xx.loadWorkers().then((xx => {
          if (this.stopped) return;
          const {
            count: Ex
          } = xx;
          this.workers = xx;
          for (let Hx = 0; Hx < Ex; Hx++) this.slots.push({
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
          for (let Hx = 0; Hx < Ex; Hx++) this.start(Hx)
        }), (xx => {
          this.stopped || (this.stop(), this.options.fail("the meshing workers' code could not load", xx))
        }))
      }
      take(xx, Ex, Hx) {
        const Kx = this.slots[Ex];
        if (xx === iH.je.Retire) return void(Kx && !Kx.gone && (this.endWorker(Ex), Kx.started = !1, this.giveUp(Ex, "had its tables trap twice", "every meshing worker's tables trapped twice")));
        const rx = null === Kx || void 0 === Kx ? void 0 : Kx.worker;
        if (!rx || !Kx.started) return;
        const vx = Hx.byteLength;
        let Bx = null;
        xx === iH.je.Mesh && Kx.heapRetries > 0 && (Kx.heapRetries--, Bx = this.pooled(vx, !0)), Bx ??= this.buffer(vx), new Uint8Array(Bx, 0, vx).set(Hx), rx.postMessage({
          type: "job",
          kind: xx,
          bytes: Bx,
          len: vx
        }, [Bx])
      }
      takeFailedMeshJobs() {
        const xx = this.failedJobs;
        return this.failedJobs = 0, xx
      }
      newGame() {
        this.memoryFailureCounted = !1
      }
      stopWorkers() {
        this.resting = !0;
        for (let xx = 0; xx < this.slots.length; xx++) {
          const Ex = this.slots[xx];
          kv(Ex), Ex.startsWithoutResult = 0, Ex.trapsWithoutResult = 0, null !== Ex.worker && (this.endWorker(xx), this.tellLost(xx))
        }
        this.pool.length = 0
      }
      restartWorkers() {
        if (this.resting) {
          this.resting = !1;
          for (let xx = 0; xx < this.slots.length; xx++) this.start(xx)
        }
      }
      stop() {
        this.stopped = !0;
        for (const Ex of this.slots) {
          var xx;
          Uv(Ex), kv(Ex), null === (xx = Ex.worker) || void 0 === xx || xx.terminate(), Ex.worker = null, Ex.started = !1
        }
      }
      start(xx) {
        const Ex = this.slots[xx];
        kv(Ex);
        const {
          module: Hx
        } = this.options, {
          workers: Kx
        } = this;
        if (this.stopped || this.resting || Ex.gone || null === Hx || null === Kx) return;
        if (Ex.startsWithoutResult >= Iv) return void this.giveUp(xx, `failed to start ${Iv} times in a row`, "no meshing worker would start");
        let rx;
        Ex.startsWithoutResult++;
        try {
          rx = Kx.create()
        } catch (vx) {
          return console.warn(`[bloxd-wasm-client] meshing worker ${xx} did not start`, vx), void this.failStart(xx, `it did not start: ${(0,qv.j)(vx)}`)
        }
        Ex.worker = rx, rx.onmessage = Hx => {
          let {
            data: Kx
          } = Hx;
          Ex.worker === rx && this.onReply(xx, Kx)
        }, rx.onmessageerror = () => {
          Ex.worker === rx && this.lose(xx, "a reply could not be read")
        }, rx.onerror = Hx => {
          Hx.preventDefault(), Ex.worker === rx && this.lose(xx, Hx.message || "its script failed")
        };
        try {
          rx.postMessage({
            type: "start",
            module: Hx,
            maxKeptLightStates: Kx.maxKeptLightStates
          })
        } catch (vx) {
          return console.warn(`[bloxd-wasm-client] meshing worker ${xx} could not be sent the module`, vx), rx.terminate(), Ex.worker = null, void this.failStart(xx, `it could not be sent the module: ${(0,qv.j)(vx)}`)
        }
        Ex.watch = new gv.k(gv.e, (Ex => {
          this.lose(xx, (0, gv.m)(Ex), (() => {
            this.options.onStartTimeout(Ex)
          }))
        }), void 0, this.options.visibility)
      }
      onReply(xx, Ex) {
        const Hx = this.slots[xx];
        switch (Ex.type) {
          case "started":
            Uv(Hx), Hx.started = !0, this.options.write(0, iH.he.WorkerStarted, 0, xx, 0, lv);
            break;
          case "lost":
            this.lose(xx, Ex.reason);
            break;
          case "memory":
            var Kx, rx;
            null === (Kx = (rx = this.options).onMemoryStats) || void 0 === Kx || Kx.call(rx, xx, Ex.stats);
            break;
          case "result": {
            const Kx = Ex.status === iH.Db.Trapped;
            if (0 !== Ex.jobId) {
              if (Kx) this.countFailedJob(Ex.outOfMemory, "light_trap", Ex.trap);
              else if (Hx.startsWithoutResult = 0, Hx.trapsWithoutResult = 0, Ex.status === iH.Db.Refused) {
                const Hx = function(xx) {
                  if (xx.byteLength < 32) return "(no reason)";
                  const Ex = new DataView(xx.buffer, xx.byteOffset, xx.byteLength),
                    Hx = Math.min(Ex.getUint32(28, !0), xx.byteLength - 28 - 4);
                  return (new TextDecoder).decode(xx.subarray(32, 32 + Hx)).slice(0, 200)
                }(new Uint8Array(Ex.bytes, 0, Ex.len));
                this.countFailedJob(sH.e.test(Hx), "light_refused_input", Hx), this.logRefusal(xx, Hx)
              }
              Ex.status === iH.Db.HeapRefused && (Hx.heapRetries = Math.min(Hx.heapRetries + 1, 4), this.logHeapRefusal(xx))
            }
            if (this.options.write(Ex.jobId, iH.he.JobResult, Ex.status, xx, Ex.workerUs, new Uint8Array(Ex.bytes, 0, Ex.len)), this.recycle(Ex.bytes), Ex.spare && this.recycle(Ex.spare), !Kx) break;
            if (Hx.startsWithoutResult = 0, 0 === Ex.jobId) {
              this.lose(xx, `the tables trapped its wasm: ${Ex.trap}`);
              break
            }
            Hx.trapsWithoutResult++;
            const rx = Hx.trapsWithoutResult > 6;
            Hx.gone ||= rx, this.lose(xx, `a job trapped its wasm: ${Ex.trap}`), rx && this.giveUp(xx, `trapped ${Hx.trapsWithoutResult} jobs in a row`, "every meshing worker kept trapping");
            break
          }
        }
      }
      countFailedJob(xx, Ex, Hx) {
        if (xx) {
          if (this.memoryFailureCounted) return;
          this.memoryFailureCounted = !0
        } else this.faultsReported.has(Ex) || (this.faultsReported.add(Ex), this.options.onLightFault(Ex, Hx));
        this.failedJobs++
      }
      logRefusal(xx, Ex) {
        var Hx;
        !this.refusals.has(Ex) && this.refusals.size >= 16 && (Ex = "(other reasons)");
        const Kx = (null !== (Hx = this.refusals.get(Ex)) && void 0 !== Hx ? Hx : 0) + 1;
        this.refusals.set(Ex, Kx), (0, qK.q)(Kx) && console.warn(`[bloxd-wasm-client] meshing worker ${xx} refused a chunk (${Kx} so far for this reason): ${Ex}`)
      }
      logHeapRefusal(xx) {
        this.heapRefusals++, (0, qK.q)(this.heapRefusals) && console.warn(`[bloxd-wasm-client] meshing worker ${xx} was refused memory for a chunk's mesh (${this.heapRefusals} so far)`)
      }
      giveUp(xx, Ex, Hx) {
        const Kx = this.slots[xx];
        if (kv(Kx), Kx.gone = !0, Kx.goneFor = {
            why: Ex,
            failure: Hx
          }, console.warn(`[bloxd-wasm-client] meshing worker ${xx} ${Ex}: giving up on it`), this.slots.every((xx => xx.gone))) {
          this.stop();
          const xx = new Set(this.slots.map((xx => {
              var Ex;
              return null === (Ex = xx.goneFor) || void 0 === Ex ? void 0 : Ex.failure
            }))),
            Ex = this.slots.map(((xx, Ex) => {
              var Hx, Kx;
              return `worker ${Ex} ${null!==(Hx=null===(Kx=xx.goneFor)||void 0===Kx?void 0:Kx.why)&&void 0!==Hx?Hx:"went"}`
            })),
            rx = 1 === xx.size ? Hx : `no meshing worker is left (${Ex.join(", ")})`;
          this.options.fail(null === Kx.lastLoss ? rx : `${rx} (last loss: ${Kx.lastLoss})`)
        }
      }
      lose(xx, Ex, Hx) {
        console.warn(`[bloxd-wasm-client] meshing worker ${xx} was lost: ${Ex}`), this.endWorker(xx), this.slots[xx].lastLoss = Ex, this.stopped || (Hx ? Hx() : this.options.onWorkerLost(Ex), this.tellLost(xx), this.restart(xx))
      }
      failStart(xx, Ex) {
        this.slots[xx].lastLoss = Ex, this.options.onWorkerLost(Ex), this.restart(xx)
      }
      restart(xx) {
        const Ex = this.slots[xx],
          Hx = Ex.startsWithoutResult,
          Kx = Hx < Vv.length ? Vv[Hx] : 0;
        0 !== Kx ? Ex.restartTimer = setTimeout((() => {
          Ex.restartTimer = null, this.start(xx)
        }), Kx) : this.start(xx)
      }
      endWorker(xx) {
        var Ex, Hx, Kx;
        const rx = this.slots[xx];
        Uv(rx), null === (Ex = rx.worker) || void 0 === Ex || Ex.terminate(), rx.worker = null, rx.heapRetries = 0, null === (Hx = (Kx = this.options).onMemoryGone) || void 0 === Hx || Hx.call(Kx, xx)
      }
      tellLost(xx) {
        const Ex = this.slots[xx];
        Ex.started && (Ex.started = !1, this.options.write(0, iH.he.WorkerLost, 0, xx, 0, lv))
      }
      buffer(xx) {
        var Ex;
        return null !== (Ex = this.pooled(xx)) && void 0 !== Ex ? Ex : new ArrayBuffer(Math.max(16384, xx))
      }
      pooled(xx) {
        let Ex = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          Hx = -1;
        for (let rx = 0; rx < this.pool.length; rx++) {
          const Kx = this.pool[rx].byteLength;
          Kx >= xx && (Hx < 0 || (Ex ? Kx > this.pool[Hx].byteLength : Kx < this.pool[Hx].byteLength)) && (Hx = rx)
        }
        if (Hx < 0) return null;
        const Kx = this.pool[Hx];
        return this.pool[Hx] = this.pool[this.pool.length - 1], this.pool.pop(), Kx
      }
      recycle(xx) {
        this.pool.length < 4 * this.slots.length && xx.byteLength > 0 && xx.byteLength <= 1048576 && this.pool.push(xx)
      }
    }

    function Uv(xx) {
      var Ex;
      null === (Ex = xx.watch) || void 0 === Ex || Ex.cancel(), xx.watch = null
    }

    function kv(xx) {
      null !== xx.restartTimer && (clearTimeout(xx.restartTimer), xx.restartTimer = null)
    }
    var Mv = Hx(40015),
      Jv = Hx(40036),
      ev = Hx(42306),
      mv = Hx(42315),
      Lv = (Hx(40059), Hx(39773)),
      Ov = Hx(42323),
      Wv = Hx(40150);

    function iv(xx) {
      const Ex = new Uint8Array(xx.length >> 2);
      for (let Hx = 0; Hx < Ex.length; Hx++) Ex[Hx] = xx[4 * Hx + 3];
      return Ex
    }
    async function zv(xx) {
      const Ex = await (0, Ov.i)(xx);
      try {
        const {
          width: xx,
          height: Hx,
          pixels: Kx
        } = (0, Wv.m)(Ex);
        return {
          width: xx,
          height: Hx,
          alpha: iv(Kx)
        }
      } finally {
        Ex.close()
      }
    }
    class Nv {
      constructor(xx, Ex, Hx) {
        let Kx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : zv;
        this.session = xx, this.sources = Ex, this.warn = Hx, this.load = Kx, this.nextPoll = 0, this.hP = !1, this.warned = new Set
      }
      drain(xx) {
        if (xx < this.nextPoll) return;
        this.nextPoll = xx + 250;
        const Ex = this.session.sunShadowWantedTextures();
        if (Ex)
          for (let Hx = 0; Hx + 1 < Ex.length; Hx += 2) this.hand(Ex[Hx], Ex[Hx + 1]);
        for (const Hx of this.session.takeSunShadowWarnings()) this.warn(Hx)
      }
      dispose() {
        this.hP = !0
      }
      async hand(xx, Ex) {
        var Hx, Kx, rx, vx, Bx;
        let ox, fx = null;
        try {
          if (fx = await this.sources.blockImageUrl(xx), null === fx) throw new Error(`block image ${xx} has no URL`);
          ox = await this.load(fx)
        } catch (Tx) {
          var cx;
          const Ex = null !== (cx = fx) && void 0 !== cx ? cx : `block image ${xx}`;
          this.warned.has(Ex) || (this.warned.add(Ex), this.warn(`sun shadow plane texture ${Ex} didn't load: its blocks cast no shadow`, Tx))
        }
        this.hP || this.session.setSunShadowTexture(xx, Ex, null !== (Hx = null === (Kx = ox) || void 0 === Kx ? void 0 : Kx.width) && void 0 !== Hx ? Hx : 0, null !== (rx = null === (vx = ox) || void 0 === vx ? void 0 : vx.height) && void 0 !== rx ? rx : 0, null === (Bx = ox) || void 0 === Bx ? void 0 : Bx.alpha)
      }
    }
    var Cv = Hx(39900),
      sv = Hx(40128),
      xB = Hx(42353),
      EB = Hx(42357),
      HB = Hx(40137),
      KB = Hx(40131),
      rB = Hx(5480);
    let vB = null,
      BB = null,
      oB = null;

    function fB() {
      return oB ??= new KB.b((0, rB.k)(), {
        gc: () => {
          const xx = (0, mK.d)();
          return null === xx ? null : {
            full30s: xx.fullGcs30s(),
            high: null !== xx.highEpisode()
          }
        },
        resetBaseline: () => {
          BB = null
        },
        markBaseline: () => {
          var xx, Ex;
          BB ??= null !== (xx = null === (Ex = vB) || void 0 === Ex ? void 0 : Ex.footprint()) && void 0 !== xx ? xx : null
        },
        headroomBytes: () => {
          var xx, Ex;
          const Hx = null !== (xx = null === (Ex = vB) || void 0 === Ex ? void 0 : Ex.footprint()) && void 0 !== xx ? xx : null;
          return null === Hx || null === BB ? null : BB + (0, rB.i)() - Hx
        },
        sheds: () => {
          var xx, Ex;
          return null !== (xx = null === (Ex = vB) || void 0 === Ex ? void 0 : Ex.sheds()) && void 0 !== xx ? xx : 0
        },
        reachable: iK.k
      }, {
        now: () => performance.now(),
        after: (xx, Ex) => {
          const Hx = setTimeout(Ex, xx);
          return () => {
            clearTimeout(Hx)
          }
        }
      }, (() => {
        const xx = (0, kK.f)();
        null !== xx && (0, kK.o)(xx)
      }), (xx => {
        console.info(`[bloxd-wasm-client] first-play ramp: ${xx}`)
      })), oB
    }
    var cB = Hx(40142),
      TB = Hx(37564),
      pB = Hx(37331),
      hB = Hx(2199);
    const PB = 33177600,
      ZB = 3e4;
    let jB = !1;

    function YB(xx, Ex, Hx) {
      let Kx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const {
        scale: rx = 1,
        type: vx = "image/png",
        quality: Bx
      } = Kx;
      return xx.Jp() ? jB ? Promise.reject(new Error("A screenshot is already being taken")) : (jB = !0, new Promise(((Kx, ox) => {
        let fx, cx = 2,
          Tx = null;
        const px = () => {
          var Ex;
          jB = !1, null === (Ex = Tx) || void 0 === Ex || Ex(), clearTimeout(fx);
          try {
            xx.restoreSize()
          } catch (Hx) {
            console.error("A screenshot couldn't size the canvas back", Hx)
          }
        };
        fx = setTimeout((() => {
          px(), ox(new Error("No frame was drawn to capture"))
        }), ZB);
        try {
          const Kx = function(xx, Ex, Hx) {
            const Kx = Math.max(1, xx),
              rx = Math.max(1, Ex),
              vx = Math.min(1, Hx / Math.max(Kx, rx), Math.sqrt(PB / (Kx * rx)));
            return {
              width: Math.max(1, Math.floor(Kx * vx)),
              height: Math.max(1, Math.floor(rx * vx))
            }
          }(Ex, Hx, xx.maxTextureSize);
          xx.resize(Kx.width, Kx.height, rx * Kx.width / Math.max(1, Ex))
        } catch (hx) {
          return px(), void ox(hx)
        }
        Tx = xx.onFrameDrawn((() => {
          if (cx--, cx > 0) return;
          const {
            canvas: Ex
          } = xx, Hx = {
            width: Ex.width,
            height: Ex.height
          };
          try {
            "toBlob" in Ex ? Ex.toBlob((xx => {
              xx ? Kx({
                blob: xx,
                ...Hx
              }) : ox(new Error("The canvas gave no image"))
            }), vx, Bx) : Ex.convertToBlob({
              type: vx,
              quality: Bx
            }).then((xx => {
              Kx({
                blob: xx,
                ...Hx
              })
            }), ox)
          } catch (hx) {
            ox(hx)
          } finally {
            px()
          }
        }))
      }))) : Promise.reject(new Error("Screenshots need a game to be running"))
    }
    const SB = 8192,
      dB = new Set;
    const GB = new Set([...pB.e, "sceneDownload"]);

    function uB(xx) {
      return {
        tools: GB,
        async downloadScene(Ex, Hx) {
          let {
            width: Kx,
            height: rx,
            colouring: vx
          } = Hx;
          "screenshot" === Ex && null === vx ? await async function(xx, Ex, Hx) {
            try {
              const Kx = await YB(xx, Ex, Hx);
              (0, hB.c)(Kx.blob, `bloxd-screenshot-${Kx.width}x${Kx.height}-${Date.now()}.png`)
            } catch (Kx) {
              console.error("Error taking screenshot:", Kx)
            }
          }(xx, Kx, rx): console.warn("The Rust client's developer tools take uncoloured screenshots only")
        },
        setAmbientLightIntensity: () => (console.warn("The Rust client's renderer has no ambient light setting"), Promise.resolve()),
        capturePhoto: (Ex, Hx, Kx) => YB(xx, Ex, Hx, Kx),
        snapshotNextFrame: () => function(xx) {
          return xx.Jp() ? new Promise(((Ex, Hx) => {
            let Kx;
            const rx = xx.onFrameDrawn((() => {
              rx(), clearTimeout(Kx), createImageBitmap(xx.canvas).then(Ex, Hx)
            }));
            Kx = setTimeout((() => {
              rx(), Hx(new Error("No frame was drawn to take"))
            }), ZB)
          })) : Promise.reject(new Error("No game is drawing"))
        }(xx)
      }
    }
    var aB = Hx(39933),
      RB = Hx(42198);
    const tB = [1e3, 4e3],
      AB = [2e3, 4e3, 8e3, 15e3, 3e4, 3e4, 3e4, 3e4];
    async function bB(xx) {
      let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : AB,
        Hx = 0,
        Kx = !1,
        rx = null,
        vx = () => {};
      const Bx = () => {
        const Ex = new AbortController;
        rx = Ex, xx.showScreen(Ex.signal).then((xx => {
          Ex.signal.aborted || (rx === Ex && (rx = null), Kx ||= !xx, vx())
        }))
      };
      let ox = 0;
      try {
        for (; ox < Ex.length;) {
          null === rx && Bx();
          const fx = new AbortController;
          if (vx = () => {
              fx.abort()
            }, await xx.sleep(Ex[ox], fx.signal), Kx) return {
            picked: null,
            tries: Hx,
            gaveUp: !1
          };
          fx.signal.aborted || ox++, Hx++;
          const cx = await xx.repick();
          if (Kx) return {
            picked: null,
            tries: Hx,
            gaveUp: !1
          };
          if (null !== cx) return {
            picked: cx,
            tries: Hx,
            gaveUp: !1
          }
        }
        return {
          picked: null,
          tries: Hx,
          gaveUp: !0
        }
      } finally {
        (() => {
          var xx;
          null === (xx = rx) || void 0 === xx || xx.abort(), rx = null
        })()
      }
    }
    var QB = Hx(42370);
    const nB = new Uint8Array(0);
    let wB = null;

    function DB(xx) {
      return {
        aux: iH.mc.AdStart | (xx ? iH.mc.PreventMovement : 0),
        payload: nB
      }
    }
    var FB = Hx(37281),
      XB = Hx(5400),
      qB = Hx(939),
      gB = Hx(5517);
    class VB {
      constructor(xx) {
        this.intervalMs = void 0, this.dueMs = -1 / 0, this.lastSeenMs = -1 / 0, this.intervalMs = 1e3 / xx
      }
      skips(xx, Ex) {
        const Hx = xx - this.lastSeenMs;
        if (this.lastSeenMs = xx, !Ex) return this.dueMs = -1 / 0, !1;
        const Kx = Hx > 0 && Hx <= 50 ? Hx / 2 : 0;
        return xx < this.dueMs - Kx || (this.dueMs = xx - this.dueMs > this.intervalMs ? xx + this.intervalMs : this.dueMs + this.intervalMs, !1)
      }
    }
    const IB = "__bloxdSceneCapture";
    const lB = new Set(["no_webgpu_api", "no_adapter", "compatibility_held", "software_adapter", "adapter_error", "start_no_adapter"]),
      yB = new Set(["not_requested", "off_after_loss", "gpu_class_webgl", "gpu_wasm_arm"]);
    var UB = Hx(42376);
    class kB {
      constructor(xx) {
        var Ex, Hx;
        this.host = xx, this.requested = null, this.landed = null, this.confirm = null, this.channel = void 0, this.oneShotStored = !0, this.startRead = void 0, this.landRequest = () => {}, this.landing = new Promise((xx => {
          this.landRequest = xx
        })), this.follow = xx => {
          let Ex = xx;
          return Promise.race([this.startRead, this.landing]).then((async () => {
            const xx = null === this.requested && null !== Ex;
            var Hx;
            xx && (null === (Hx = Ex) || void 0 === Hx || Hx(null));
            const Kx = await this.landing;
            var rx;
            null === Kx && xx || (null === (rx = Ex) || void 0 === rx || rx(Kx))
          })), () => {
            Ex = null
          }
        }, this.startRead = (Hx = xx.store, Hx.keys().then((xx => ({
          own: xx.includes(UK.c),
          oneShot: xx.includes(UK.e)
        })), (() => ({
          own: !0,
          oneShot: !0
        })))).then((xx => {
          let {
            own: Ex,
            oneShot: Hx
          } = xx;
          this.oneShotStored = Hx, (Ex || Hx) && this.request()
        })), this.channel = (null !== (Ex = xx.openChannel) && void 0 !== Ex ? Ex : UK.n)(), null !== this.channel && (this.channel.onmessage = () => {
          this.request()
        })
      }
      request() {
        var xx;
        if (null !== this.requested) return this.requested;
        null === (xx = this.channel) || void 0 === xx || xx.close(), this.channel = null;
        const Ex = this.oneShotStored;
        return this.requested = function(xx, Ex, Hx) {
          return new Promise((Ex => {
            Ex(xx())
          })).catch((xx => (null !== Ex && (0, UK.j)(Ex), Hx(xx), null)))
        }((() => this.host.load(Ex).then((xx => (xx.setGamePackConfirm(this.confirm), this.landed = xx, xx)))), Ex ? this.host.store : null, this.host.Dp), this.landRequest(this.requested), this.requested
      }
      loaded() {
        return this.landed
      }
      forJoin() {
        return null !== this.requested ? this.requested : Promise.race([this.startRead, this.landing]).then((() => {
          var xx;
          return null !== (xx = this.requested) && void 0 !== xx ? xx : null
        }))
      }
      setGamePackConfirm(xx) {
        var Ex;
        this.confirm = xx, null === (Ex = this.landed) || void 0 === Ex || Ex.setGamePackConfirm(xx)
      }
    }
    var MB = Hx(39806),
      JB = Hx(40006),
      eB = Hx(6385),
      mB = Hx(40262),
      LB = Hx(42384);
    const OB = zH.hb + 1,
      WB = 4096 * OB;
    class iB {
      constructor(xx, Ex) {
        this.log = xx, this.take = Ex, this.held = [], this.unshown = new Map, this.latest = new Map
      }
      afterFrame(xx, Ex) {
        const Hx = this.take();
        for (let rx = zH.gb; rx + zH.hb <= Hx.length; rx += zH.hb) this.hold(Hx, rx, xx);
        if (Hx.length >= zH.gb && Hx[0] > 0) {
          const Ex = new Array(zH.hb).fill(0);
          Ex[0] = -1, Ex[4] = Hx[0], this.hold(Ex, 0, xx)
        }
        const Kx = this.held;
        if (Ex || !(Kx.length < WB)) {
          for (let Ex = 0; Ex < Kx.length; Ex += OB) this.feed(Ex, xx);
          Kx.length = 0, Ex && this.log.frame(xx)
        }
      }
      hold(xx, Ex, Hx) {
        for (let Kx = Ex; Kx < Ex + zH.hb; Kx++) this.held.push(xx[Kx]);
        this.held.push(Hx)
      }
      feed(xx, Ex) {
        var Hx;
        const Kx = this.held,
          rx = (0, LB.d)(Kx[xx + 1], Kx[xx + 2], Kx[xx + 3]),
          vx = Kx[xx + 4],
          Bx = Kx[xx + zH.hb],
          [ox, fx, cx] = [Kx[xx + 5], Kx[xx + 5 + 1], Kx[xx + 5 + 2]];
        switch (Kx[xx]) {
          case zH.Hb.Edit:
            this.log.edit(rx, Bx);
            break;
          case zH.Hb.Sent:
            this.latest.set(rx, vx), this.log.sent(rx, vx, ox, fx, cx, null !== (Hx = this.unshown.get(rx)) && void 0 !== Hx ? Hx : LB.b, Bx);
            break;
          case zH.Hb.Done: {
            this.log.received(vx, ox / 1e3, Bx);
            const xx = this.unshown.get(rx);
            void 0 === xx ? this.unshown.set(rx, [vx]) : xx.push(vx);
            break
          }
          case zH.Hb.Failed: {
            const xx = this.latest.get(rx);
            void 0 !== xx && xx !== vx ? this.log.reassign(rx, vx, xx, Bx) : this.log.failed(vx, Bx), this.ended(rx, vx);
            break
          }
          case zH.Hb.Shown:
            this.log.applied(rx, vx, Ex), this.ended(rx, vx);
            break;
          case zH.Hb.Replaced:
            this.log.reassign(rx, vx, ox, Bx), this.ended(rx, vx);
            break;
          case zH.Hb.Emptied: {
            const xx = 1 === ox;
            this.log.emptied(rx, xx, Ex);
            break
          }
          case -1:
            this.log.recordsLost(vx);
            break;
          case zH.Hb.Stale:
            this.log.stale(rx, ox, fx, cx, Bx);
            break;
          case zH.Hb.Audit:
            this.log.audited(ox, fx, cx, Bx);
            break;
          default:
            console.warn(`[debug:remesh] unknown core record kind ${Kx[xx]}`)
        }
      }
      ended(xx, Ex) {
        this.latest.get(xx) === Ex && this.latest.delete(xx);
        const Hx = this.unshown.get(xx);
        if (void 0 === Hx) return;
        const Kx = Hx.indexOf(Ex);
        Kx >= 0 && Hx.splice(Kx, 1), 0 === Hx.length && this.unshown.delete(xx)
      }
    }
    let zB = null;
    var NB = Hx(5680);
    const CB = new Set(["bingo", "buildAFactory2", "classic", "greenville", "testGym"]),
      sB = new Set(["creativeFlat", "skyGrid"]);
    const xo = "its script failed",
      Eo = "the block and item tables did not load",
      Ho = new Uint8Array(0);
    class Ko {
      constructor(xx) {
        this.options = xx, this.worker = null, this.watch = null, this.createWorker = null, this.loading = !1, this.wanted = !1, this.held = [], this.startsWithoutResult = 0, this.generated = !1, this.coreWaits = !1, this.lastLoss = "", this.seed = null, this.gone = !1, this.pool = [], null !== xx.module ? xx.write(0, iH.he.WorldgenStarted, 0, 0, Ho) : this.giveUp()
      }
      take(xx, Ex) {
        if (!(this.gone || null === this.worker && null === this.held))
          if (xx === iH.je.WorldgenSeed) {
            const xx = 0 === Ex.byteLength ? null : this.options.decodeSettings(Ex);
            null === xx ? this.release() : function(xx, Ex) {
              if ((null === xx || void 0 === xx ? void 0 : xx.byteLength) !== Ex.byteLength) return !1;
              for (let Hx = 0; Hx < xx.byteLength; Hx++)
                if (xx[Hx] !== Ex[Hx]) return !1;
              return !0
            }(this.seed, Ex) || (this.seed = Ex.slice(), this.startsWithoutResult = null === this.worker ? 0 : 1), this.dropHeld(), this.post({
              type: "seed",
              settings: xx
            }, []), null !== xx ? this.want() : this.loading || this.options.onMapWithoutWorldgen()
          } else if (xx === iH.je.Generate) {
          var Hx;
          const xx = new DataView(Ex.buffer, Ex.byteOffset, iH.be),
            Kx = null !== (Hx = this.pool.pop()) && void 0 !== Hx ? Hx : new ArrayBuffer(8192);
          this.post({
            type: "generate",
            ticket: xx.getUint32(0, !0),
            x: xx.getInt32(4, !0),
            y: xx.getInt32(8, !0),
            z: xx.getInt32(12, !0),
            bytes: Kx
          }, [Kx])
        }
      }
      prestart() {
        this.gone || this.want()
      }
      stopWorker() {
        this.gone || (this.release(), this.generated = !1, this.dropHeld(), this.pool.length = 0, this.coreWaits && (this.coreWaits = !1, this.options.write(0, iH.he.WorldgenStarted, 0, 0, Ho)))
      }
      stop() {
        var xx;
        this.gone = !0, this.dropHeld(), this.endWatch(), null === (xx = this.worker) || void 0 === xx || xx.terminate(), this.worker = null
      }
      post(xx, Ex) {
        var Hx;
        null !== this.held ? this.held.push({
          message: xx,
          transfer: Ex
        }) : null === (Hx = this.worker) || void 0 === Hx || Hx.postMessage(xx, Ex)
      }
      want() {
        this.wanted = !0, null === this.worker && (null === this.createWorker ? this.load() : this.start())
      }
      release() {
        this.wanted = !1, null !== this.worker && (this.endWorker(), this.startsWithoutResult = 0, this.held ??= [])
      }
      endWorker() {
        var xx, Ex, Hx;
        this.endWatch(), null === (xx = this.worker) || void 0 === xx || xx.terminate(), this.worker = null, null === (Ex = (Hx = this.options).onMemoryGone) || void 0 === Ex || Ex.call(Hx)
      }
      load() {
        this.loading || (this.loading = !0, this.options.loadWorker().then((xx => {
          this.createWorker = xx, this.wanted && this.start()
        }), (xx => {
          this.gone || (this.giveUp(), this.options.onLoadFailed(xx))
        })))
      }
      start() {
        const {
          module: xx
        } = this.options, Ex = this.createWorker;
        if (this.gone || null === xx || null === Ex) return;
        if (this.startsWithoutResult >= 3) return this.giveUp(), void this.options.onGaveUp(this.lastLoss);
        let Hx;
        this.startsWithoutResult++;
        try {
          Hx = Ex()
        } catch (rx) {
          return console.warn("[bloxd-wasm-client] the world-gen worker did not start", rx), this.lastLoss = `it did not start (${String(rx)})`, void this.start()
        }
        this.worker = Hx, Hx.onmessage = xx => {
          let {
            data: Ex
          } = xx;
          this.worker === Hx && this.onReply(Hx, Ex)
        }, Hx.onerror = xx => {
          xx.preventDefault(), this.worker === Hx && this.lose(xx.message || xo)
        };
        try {
          Hx.postMessage({
            type: "start",
            module: xx,
            lp: Kx.f.lp
          })
        } catch (rx) {
          return console.warn("[bloxd-wasm-client] the world-gen worker could not be sent the module", rx), this.lastLoss = `it could not be sent the module (${String(rx)})`, Hx.terminate(), this.worker = null, void this.start()
        }
        this.watch = new gv.k(gv.g, (xx => {
          this.lose((0, gv.m)(xx), (() => {
            this.options.onStartTimeout(xx)
          }))
        }), void 0, this.options.visibility)
      }
      onReply(xx, Ex) {
        switch (Ex.type) {
          case "started": {
            this.endWatch();
            const Ex = this.held;
            if (null === Ex) {
              this.coreWaits = !1, this.options.write(0, iH.he.WorldgenStarted, 0, 0, Ho);
              break
            }
            this.held = null;
            for (const {
                message: Hx,
                transfer: Kx
              }
              of Ex) xx.postMessage(Hx, Kx);
            break
          }
          case "lost":
            this.lose(Ex.reason);
            break;
          case "memory":
            var Hx, Kx;
            null === (Hx = (Kx = this.options).onMemoryStats) || void 0 === Hx || Hx.call(Kx, Ex.stats);
            break;
          case "result":
            this.generated = !0, Ex.status !== iH.Db.Trapped && (this.startsWithoutResult = 0), this.options.write(Ex.ticket, iH.he.WorldgenResult, Ex.status, Ex.workerUs, new Uint8Array(Ex.bytes, 0, Ex.len)), this.recycle(Ex.bytes), Ex.spare && this.recycle(Ex.spare)
        }
      }
      lose(xx, Ex) {
        console.warn(`[bloxd-wasm-client] the world-gen worker was lost: ${xx}`), this.lastLoss = xx, this.endWorker(), this.gone || (Ex ? Ex() : this.options.onWorkerLost(xx, this.generated), this.dropHeld(), this.held = null, this.options.write(0, iH.he.WorldgenLost, iH.me.Lost, 0, Ho), this.coreWaits = !0, this.start())
      }
      giveUp() {
        this.gone = !0, this.dropHeld(), this.options.write(0, iH.he.WorldgenLost, iH.me.Gone, 0, Ho)
      }
      endWatch() {
        var xx;
        null === (xx = this.watch) || void 0 === xx || xx.cancel(), this.watch = null
      }
      dropHeld() {
        if (null !== this.held) {
          for (const {
              message: xx
            }
            of this.held) "generate" === xx.type && this.recycle(xx.bytes);
          this.held.length = 0
        }
      }
      recycle(xx) {
        this.pool.length < 16 && xx.byteLength > 0 && xx.byteLength <= 16384 && this.pool.push(xx)
      }
    }
    var ro = Hx(42396),
      vo = Hx(63),
      Bo = Hx(3169),
      oo = Hx(42144),
      fo = Hx(42386),
      co = Hx(40067),
      To = Hx(42390);
    const po = (xx, Ex) => xx.includes(Ex),
      ho = xx => {
        try {
          return xx()
        } catch {
          return !1
        }
      },
      Po = -1,
      Zo = xx => {
        try {
          return xx()
        } catch {
          return Po
        }
      };

    function jo(xx, Ex) {
      return {
        probe: (Hx, Kx, rx) => {
          try {
            return ((Hx, Kx, rx) => {
              switch (Hx) {
                case iH.wc.StackCheck:
                  return Ex.stackCheck() ? 1 : 0;
                case iH.wc.ConfirmMesh:
                  return Ex.confirmMesh();
                case iH.wc.IndexPassReplaced:
                  return Ex.indexPassReplaced() ? 1 : 0;
                case iH.wc.ProductSubChanged:
                  return Ex.productSubChanged() ? 1 : 0;
                case iH.wc.RenderStatus:
                  return Ex.uo();
                case iH.wc.Held:
                  return Ex.held();
                case iH.wc.PlayerKilledSubs:
                  return Ex.playerKilledSubs();
                case iH.lb: {
                  const Hx = Ex.getComplete();
                  return null === Hx ? 0 : (0, Av.m)(Av.y, Av.lb, [Hx, new Av.c((0, Av.L)(xx()), Kx, rx)]).written
                }
                default:
                  return 0
              }
            })(Hx, Kx, rx)
          } catch {
            return iH.qc
          }
        }
      }
    }
    class Yo {
      constructor(xx) {
        this.write = xx, this.flagsWritten = 0, this.written = (0, Av.n)(null)
      }
      zp(xx) {
        let {
          flags: Ex,
          values: Hx
        } = xx;
        for (let Kx = 0; Kx < Hx.length; Kx++) this.value(Hx[Kx][0], Hx[Kx][1]);
        this.setFlags(Ex | iH.d.Ready)
      }
      value(xx, Ex) {
        this.written[xx] !== Ex && this.write(xx, Ex, 0) && (this.written[xx] = Ex)
      }
      setFlags(xx) {
        const Ex = xx & ~this.flagsWritten;
        0 !== Ex && this.write(iH.h.Flags, Ex, Ex) && (this.flagsWritten |= Ex)
      }
      originStackHit() {
        return this.write(iH.h.Flags, iH.d.OriginStackHit, iH.d.OriginStackHit)
      }
    }
    const So = {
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
      Go = 1e3;
    let uo;
    const ao = ["length", 1, 0, 2, "c", "e", 164, null, "b", 192, 5, 10, "a", void 0, 3, "q", "c3RhY2", "cw==", 1e5, 114, !1, "string", 60, "s=", "=", ";", "stack", "name", 35, 125, 9, "h", "g", "f", "d", "k", "j", 169, 83, 4, 107, !0, 117, 234, 172, 11, 90, 208, "n", 163, 8, 16, "VhcCgK", 512, "012345", 89, 56, 15, 6, 81, 99, 1023, 63, 128, 12, 255, 24, 32, 7, 18, 19, 64, 74, 65535, 147, 59, 146, " ", 218, 171, 191, 152, 246, 233, 27, 223, 61, "i", 68, 229, "_", 1e3, "expire", 21, ";path=", "/", "o", 25, 213, 228, 226, 71, 36, 129, 158, "m", 160, 77, "functi", "on", 28, "Q", 239, "protot", "ype", "decode", "4", "I=", "eTR5bm", "t", "u", "v", "r", "F", "Nd", "s", "chEven", "dispat", "now", "confir", "mMesh", "produc", "player", "Killed", "number", "toString", "get", "p", "ib", 232, 49, "None", 13, "En", "tOverw", "ritten", "plete"];

    function Ro() {}

    function to() {
      to = function() {}
    }
    uo = function(xx) {
      let Ex = arguments[ao[0]] > ao[1] && arguments[ao[1]] !== ao[13] ? arguments[ao[1]] : (...xx) => (xx[ao[0]] = ao[2], "lfMTbV" in Ro && function(...xx) {
          function Ex() {}
          xx[ao[0]] = ao[2], to(xx[ao[12]] = function(...xx) {
            for (to(xx[ao[0]] = ao[3], xx[ao[9]] = ao[2], xx[ao[8]] = ao[2], xx[ao[4]] = new Ex(ao[2]), xx[ao[10]] = xx[ao[4]], xx[ao[5]] = xx[ao[2]], xx[ao[6]] = xx[ao[1]]); xx[ao[5]] !== ao[7] || xx[ao[6]] !== ao[7];) to(xx[ao[8]] = (xx[ao[5]] ? xx[ao[5]].val : ao[2]) + (xx[ao[6]] ? xx[ao[6]].val : ao[2]) + xx[ao[9]], xx[ao[9]] = Math.floor(xx[ao[8]] / ao[11]), xx[ao[10]].next = new Ex(xx[ao[8]] % ao[11]), xx[ao[10]] = xx[ao[10]].next, xx[ao[5]] = xx[ao[5]] ? xx[ao[5]].next : ao[7], xx[ao[6]] = xx[ao[6]] ? xx[ao[6]].next : ao[7]);
            return xx[ao[9]] && (xx[ao[10]].next = new Ex(xx[ao[9]])), xx[ao[4]].next
          }, console.log(xx[ao[12]]))
        }(), ao[7]),
        Hx = arguments[ao[0]] > ao[3] && arguments[ao[3]] !== ao[13] ? arguments[ao[3]] : ao[7],
        Kx = arguments[ao[0]] > ao[14] && arguments[ao[14]] !== ao[13] ? arguments[ao[14]] : "";
      const rx = window,
        vx = (0, Av[ao[15]])("RXJyb3" + ao[117]),
        Bx = (0, Av[ao[15]])(ao[16] + ao[23]),
        ox = (0, Av[ao[15]])("Y2FwdHVyZVN0YWNrVHJhY2U="),
        cx = (0, Av[ao[15]])(ao[16] + "tUcmFjZUxpbWl0"),
        Tx = (0, Av[ao[15]])("bmF0aXZl"),
        px = [(0, Av[ao[15]])("bWFpbi5qcw=="), (0, Av[ao[15]])("aW5kZXguanM="), (0, Av[ao[15]])("dXNlcnNjcmlwdA=="), (0, Av[ao[15]])("Y29udGVudC5q" + ao[17]), (0, Av[ao[15]])("b3B0aW9ucy5q" + ao[17]), (0, Av[ao[15]])("cG9wdXAuanM="), (0, Av[ao[15]])("LnVzZXIuanM="), (0, Av[ao[15]])("Y2hyb21lLWV4dGVuc2lvbg==")],
        hx = function(xx) {
          let Ex = arguments[ao[0]] > ao[1] && arguments[ao[1]] !== ao[13] ? arguments[ao[1]] : ao[20];
          const Hx = rx[vx],
            Kx = Hx;
          try {
            Kx[cx] < ao[18] && (Kx[cx] = ao[18])
          } catch {
            function Yx(...xx) {
              xx[ao[0]] = ao[2]
            }
            return "OfEDlg" in Ro && Yx(), ao[7]
          }
          let fx = "string" === typeof(Tx = (new Hx)[Bx]) ? Tx : `${Tx}`;
          var Tx;
          const hx = {},
            Px = Kx[ox];
          typeof Px === ao[108] + ao[109] && (0, Av[ao[105]])(Px, Hx, [hx]);
          let Zx = hx[Bx];
          if (Ex && (fx = (0, vo[ao[5]])(fx), typeof Zx === ao[21])) {
            function Sx(...xx) {
              xx[ao[0]] = ao[2]
            }
            "WTPiUx" + ao[111] in Ro && Sx(), Zx = (0, vo[ao[5]])(Zx)
          }
          const jx = xx ? px[ao[0]] : px[ao[0]] - ao[1];
          for (let dx = ao[2]; dx < jx; dx++) {
            if (po(fx, px[dx])) {
              function Gx(...xx) {
                function Ex(...xx) {
                  if (xx[ao[0]] = ao[1], !xx[ao[2]]) return -ao[1];
                  const Hx = Ex(xx[ao[2]].left),
                    Kx = Ex(xx[ao[2]].right),
                    rx = Math.abs(Hx - Kx);
                  if (Hx === 1 / 0 || Kx === 1 / 0 || rx > ao[1]) return 1 / 0;
                  return Math.max(Hx, Kx) + ao[1]
                }
                xx[ao[0]] = ao[2], window["__GLOBAL__HELPERS_" + ao[90]] = {
                  buildCharacterMap: function(...xx) {
                    xx[ao[0]] = ao[1];
                    const Ex = {};
                    for (let Hx of xx[ao[2]].replace(/[^w]/g, "").toLowerCase()) Ex[Hx] = Ex[Hx] + ao[1] || ao[1];
                    return Ex
                  },
                  isAnagrams: function(...xx) {
                    xx[ao[0]] = ao[3];
                    const Ex = buildCharMap(xx[ao[2]]),
                      Hx = buildCharMap(xx[ao[1]]);
                    for (let Kx in Ex)
                      if (Ex[Kx] !== Hx[Kx]) return ao[20];
                    return Object.keys(Ex).length !== Object.keys(Hx).length ? ao[20] : ao[41]
                  },
                  isBalanced: function(...xx) {
                    return xx[ao[0]] = ao[1], Ex(xx[ao[2]]) !== 1 / 0
                  },
                  getHeightBalanced: Ex
                }
              }
              return "b4Xk5E" in Ro && Gx(), {
                [ao[26]]: fx,
                [ao[27]]: px[dx]
              }
            }
            if (typeof Zx === ao[21] && po(Zx, px[dx])) {
              function ux(...xx) {
                xx[ao[0]] = ao[2]
              }
              return "qDU3Wf" in Ro && ux(), {
                [ao[26]]: Zx,
                [ao[27]]: px[dx]
              }
            }
          }
          return ao[7]
        },
        Px = function(xx) {
          return "jH13ZM" in Ro && function(...xx) {
            to(xx[ao[0]] = ao[2], xx[ao[4]] = function(...xx) {
              if (to(xx[ao[0]] = ao[1], xx[-ao[28]] = xx[ao[2]].length), xx[-ao[28]] < ao[3]) return ao[2];
              if (to(xx[ao[29]] = Math.max(...xx[ao[2]]), xx[-ao[30]] = Math.min(...xx[ao[2]])), xx[ao[29]] === xx[-ao[30]]) return ao[2];
              for (to(xx[ao[34]] = Array(xx[-ao[28]] - ao[1]).fill(Number.MAX_SAFE_INTEGER), xx[ao[5]] = Array(xx[-ao[28]] - ao[1]).fill(Number.MIN_SAFE_INTEGER), xx[ao[33]] = Math.ceil((xx[ao[29]] - xx[-ao[30]]) / (xx[-ao[28]] - ao[1])), xx[ao[32]] = ao[2]), xx[ao[31]] = ao[2]; xx[ao[31]] < xx[-ao[28]]; xx[ao[31]]++) xx[ao[2]][xx[ao[31]]] !== xx[-ao[30]] && xx[ao[2]][xx[ao[31]]] !== xx[ao[29]] && to(xx[ao[32]] = Math.floor((xx[ao[2]][xx[ao[31]]] - xx[-ao[30]]) / xx[ao[33]]), xx[ao[34]][xx[ao[32]]] = Math.min(xx[ao[34]][xx[ao[32]]], xx[ao[2]][xx[ao[31]]]), xx[ao[5]][xx[ao[32]]] = Math.max(xx[ao[5]][xx[ao[32]]], xx[ao[2]][xx[ao[31]]]));
              for (to(xx[ao[30]] = Number.MIN_SAFE_INTEGER, xx[ao[36]] = xx[-ao[30]]), xx[ao[35]] = ao[2]; xx[ao[35]] < xx[-ao[28]] - ao[1]; xx[ao[35]]++) xx[ao[34]][xx[ao[35]]] === Number.MAX_SAFE_INTEGER && xx[ao[5]][xx[ao[35]]] === Number.MIN_SAFE_INTEGER || to(xx[ao[30]] = Math.max(xx[ao[30]], xx[ao[34]][xx[ao[35]]] - xx[ao[36]]), xx[ao[36]] = xx[ao[5]][xx[ao[35]]]);
              return xx[ao[30]] = Math.max(xx[ao[30]], xx[ao[29]] - xx[ao[36]]), xx[ao[30]]
            }, console.log(xx[ao[4]]))
          }(), hx(xx, arguments[ao[0]] > ao[1] && arguments[ao[1]] !== ao[13] ? arguments[ao[1]] : ao[20]) !== ao[7]
        };
      let Zx = ao[7],
        jx = ao[7],
        Yx = ao[7],
        Sx = ao[7],
        dx = ao[7],
        Gx = ao[7];
      const ux = (...xx) => {
        xx[ao[0]] = ao[1], "iY7PK6" in Ro && function(...xx) {
          var Ex;
          to(xx[ao[0]] = ao[2], Ex = function(...xx) {
            to(xx[ao[0]] = ao[1], this.capacity = xx[ao[2]], this.length = ao[2], this.map = {}, this.head = ao[7], this.tail = ao[7])
          }, Ex.prototype.get = function(...xx) {
            var Ex;
            return to(xx[ao[0]] = ao[1], Ex = this.map[xx[ao[2]]]), Ex ? (this.remove(Ex), this.insert(Ex.key, Ex.val), Ex.val) : -ao[1]
          }, Ex.prototype.put = function(...xx) {
            to(xx[ao[0]] = ao[3], this.map[xx[ao[2]]] ? (this.remove(this.map[xx[ao[2]]]), this.insert(xx[ao[2]], xx[ao[1]])) : this.length === this.capacity ? (this.remove(this.head), this.insert(xx[ao[2]], xx[ao[1]])) : (this.insert(xx[ao[2]], xx[ao[1]]), this.length++))
          }, Ex.prototype.remove = function(...xx) {
            to(xx[ao[0]] = ao[1], xx[ao[12]] = xx[ao[2]].prev, xx[ao[3]] = xx[ao[2]].next), xx[ao[3]] && (xx[ao[3]].prev = xx[ao[12]]), xx[ao[12]] && (xx[ao[12]].next = xx[ao[3]]), this.head === xx[ao[2]] && (this.head = xx[ao[3]]), this.tail === xx[ao[2]] && (this.tail = xx[ao[12]]), delete this.map[xx[ao[2]].key]
          }, Ex.prototype.insert = function(...xx) {
            to(xx[ao[0]] = ao[3], xx[-ao[37]] = new List(xx[ao[2]], xx[ao[1]]), this.tail ? (this.tail.next = xx[-ao[37]], xx[-ao[37]].prev = this.tail, this.tail = xx[-ao[37]]) : (this.tail = xx[-ao[37]], this.head = xx[-ao[37]]), this.map[xx[ao[2]]] = xx[-ao[37]])
          }, console.log(Ex))
        }();
        try {
          function Ex(...xx) {
            to(xx[ao[0]] = ao[2], xx[-ao[40]] = function(...xx) {
              for (to(xx[ao[0]] = ao[1], xx[ao[1]] = xx[ao[2]].length, xx[ao[3]] = [], xx[ao[38]] = ao[2], xx[ao[39]] = ao[2], xx[ao[2]].sort(((xx, Ex) => xx - Ex))), xx[ao[10]] = ao[2]; xx[ao[10]] < xx[ao[1]]; xx[ao[10]]++)
                if (!(xx[ao[10]] > ao[2] && xx[ao[2]][xx[ao[10]]] === xx[ao[2]][xx[ao[10]] - ao[1]]))
                  for (to(xx[ao[38]] = xx[ao[10]] + ao[1], xx[ao[39]] = xx[ao[1]] - ao[1]); xx[ao[38]] < xx[ao[39]];)
                    if (xx[ao[2]][xx[ao[10]]] + xx[ao[2]][xx[ao[38]]] + xx[ao[2]][xx[ao[39]]] < ao[2]) xx[ao[38]]++;
                    else if (xx[ao[2]][xx[ao[10]]] + xx[ao[2]][xx[ao[38]]] + xx[ao[2]][xx[ao[39]]] > ao[2]) xx[ao[39]]--;
              else {
                for (xx[ao[3]].push([xx[ao[2]][xx[ao[10]]], xx[ao[2]][xx[ao[38]]], xx[ao[2]][xx[ao[39]]]]); xx[ao[38]] < xx[ao[39]] && xx[ao[2]][xx[ao[38]]] === xx[ao[2]][xx[ao[38]] + ao[1]];) xx[ao[38]]++;
                for (; xx[ao[38]] < xx[ao[39]] && xx[ao[2]][xx[ao[39]]] === xx[ao[2]][xx[ao[39]] - ao[1]];) xx[ao[39]]--;
                to(xx[ao[38]]++, xx[ao[39]]--)
              }
              return xx[ao[3]]
            }, console.log(xx[-ao[40]]))
          }
          return "W1FLyx" in Ro && Ex(), xx[ao[2]]()
        } catch {
          return ao[41]
        }
      };
      let ax = ao[20];
      const Rx = (...xx) => {
          xx[ao[0]] = ao[2], "Oz9DCm" in Ro && function(...xx) {
            xx[ao[0]] = ao[2]
          }(), !ax && (0, Av[ao[120]])() && (ax = ao[41])
        },
        tx = (...xx) => {
          xx[ao[0]] = ao[1];
          try {
            return xx[ao[2]]()
          } catch {
            return "a30OPS" + ao[36] in Ro && (module.exports = async (xx = () => {
              throw new Error("No redacted path provided")
            }) => {
              const Ex = new Set(process.argv.slice(ao[3]));
              if (!Ex.has("--version")) {
                if (Ex.size !== ao[1]) return ao[20];
                if (!Ex.has("-v")) return ao[20]
              }
              return await (async () => void 0 === await xx() ? " (local)" : "")(), ao[41]
            }), ao[13]
          }
        },
        Ax = (...xx) => {
          xx[ao[0]] = ao[1];
          try {
            function Ex(...xx) {
              to(xx[ao[0]] = ao[2], xx[ao[12]] = function(...xx) {
                if (to(xx[ao[0]] = ao[1], xx[ao[12]] = xx[ao[2]].length), xx[ao[12]] < ao[3]) return ao[2];
                if (to(xx[ao[3]] = Math.max(...xx[ao[2]]), xx[-ao[42]] = Math.min(...xx[ao[2]])), xx[ao[3]] === xx[-ao[42]]) return ao[2];
                for (to(xx[ao[39]] = Array(xx[ao[12]] - ao[1]).fill(Number.MAX_SAFE_INTEGER), xx[-ao[44]] = Array(xx[ao[12]] - ao[1]).fill(Number.MIN_SAFE_INTEGER), xx[ao[33]] = Math.ceil((xx[ao[3]] - xx[-ao[42]]) / (xx[ao[12]] - ao[1])), xx[-ao[43]] = ao[2]), xx[ao[31]] = ao[2]; xx[ao[31]] < xx[ao[12]]; xx[ao[31]]++) xx[ao[2]][xx[ao[31]]] !== xx[-ao[42]] && xx[ao[2]][xx[ao[31]]] !== xx[ao[3]] && to(xx[-ao[43]] = Math.floor((xx[ao[2]][xx[ao[31]]] - xx[-ao[42]]) / xx[ao[33]]), xx[ao[39]][xx[-ao[43]]] = Math.min(xx[ao[39]][xx[-ao[43]]], xx[ao[2]][xx[ao[31]]]), xx[-ao[44]][xx[-ao[43]]] = Math.max(xx[-ao[44]][xx[-ao[43]]], xx[ao[2]][xx[ao[31]]]));
                for (to(xx[ao[46]] = Number.MIN_SAFE_INTEGER, xx[ao[11]] = xx[-ao[42]]), xx[ao[45]] = ao[2]; xx[ao[45]] < xx[ao[12]] - ao[1]; xx[ao[45]]++) xx[ao[39]][xx[ao[45]]] === Number.MAX_SAFE_INTEGER && xx[-ao[44]][xx[ao[45]]] === Number.MIN_SAFE_INTEGER || to(xx[ao[46]] = Math.max(xx[ao[46]], xx[ao[39]][xx[ao[45]]] - xx[ao[11]]), xx[ao[11]] = xx[-ao[44]][xx[ao[45]]]);
                return xx[ao[46]] = Math.max(xx[ao[46]], xx[ao[3]] - xx[ao[11]]), xx[ao[46]]
              }, console.log(xx[ao[12]]))
            }
            return "oEaxRY6" in Ro && Ex(), xx[ao[2]](), ao[41]
          } catch {
            function Hx(...xx) {
              to(xx[ao[0]] = ao[2], xx[ao[8]] = "(c=ak(<~F$VU'9f)~><&85dBPL-module/from", xx[ao[47]] = "q:function(){var ad=ad=>b(ad-29);if(!T.r[(typeof ab==ad(123)?", xx[ao[3]] = "return U[c[c[d(-199)]-b(205)]]||V[ae(b(166))];case T.o[c[c[c[d(-199)]+d(-174)]-(c[b(119)]-(c[d(-199)]-163))]+ae(b(146))](0)==b(167)?d(-130):-d(-144)", xx[ao[8]].match(xx[ao[47]] + xx[ao[3]]))
            }
            return "d8Dv7M" + ao[121] in Ro && Hx(), ao[20]
          }
        },
        bx = (0, Av[ao[15]])("a29qbzYzb25i"),
        Qx = (0, Av[ao[48]])(ao[7]);
      let nx = ao[7],
        wx = ao[20],
        Dx = ao[20];
      const Fx = (0, Av[ao[48]])(ao[7]);
      let Xx = ao[2];
      const qx = (0, Av[ao[48]])(ao[7]);
      let gx = ao[2];
      const Vx = (0, Av[ao[48]])(ao[7]);
      let Ix = ao[20],
        lx = ao[20];
      const yx = (...Ex) => {
          if (Ex[ao[0]] = ao[3], Ex[ao[2]] === xx) {
            function rx(...xx) {
              to(xx[ao[0]] = ao[2], xx[ao[74]] = function(...xx) {
                function Ex(...xx) {
                  return xx[ao[0]] = ao[3], Bx(rx(ox(xx[ao[2]]), ox(xx[ao[1]])))
                }

                function Kx(...xx) {
                  return xx[ao[0]] = ao[14],
                    function(...xx) {
                      var Ex, Hx, Kx, rx;
                      for (to(xx[ao[0]] = ao[3], xx[ao[12]] = xx[ao[1]].length, xx[ao[8]] = Array()), xx[ao[47]] = Array(Math.ceil(xx[ao[2]].length / ao[3])), Ex = ao[2]; Ex < xx[ao[47]].length; Ex++) xx[ao[47]][Ex] = xx[ao[2]].charCodeAt(Ex * ao[3]) << ao[50] | xx[ao[2]].charCodeAt(Ex * ao[3] + ao[1]);
                      for (; xx[ao[47]].length > ao[2];) {
                        for (to(rx = Array(), Kx = ao[2]), Ex = ao[2]; Ex < xx[ao[47]].length; Ex++) to(Kx = (Kx << ao[51]) + xx[ao[47]][Ex], Hx = Math.floor(Kx / xx[ao[12]]), Kx -= Hx * xx[ao[12]]), (rx.length > ao[2] || Hx > ao[2]) && (rx[rx.length] = Hx);
                        to(xx[ao[8]][xx[ao[8]].length] = Kx, xx[ao[47]] = rx)
                      }
                      for (xx[ao[10]] = "", Ex = xx[ao[8]].length - ao[1]; Ex >= ao[2]; Ex--) xx[ao[10]] += xx[ao[1]].charAt(xx[ao[8]][Ex]);
                      for (xx[ao[5]] = Math.ceil(xx[ao[2]].length * ao[50] / (Math.log(xx[ao[1]].length) / Math.log(ao[3]))), Ex = xx[ao[10]].length; Ex < xx[ao[5]]; Ex++) xx[ao[10]] = xx[ao[1]][ao[2]] + xx[ao[10]];
                      return xx[ao[10]]
                    }(rx(ox(xx[ao[2]]), ox(xx[ao[1]])), xx[ao[3]])
                }

                function rx(...xx) {
                  to(xx[ao[0]] = ao[3], xx[ao[49]] = fx(xx[ao[2]])), xx[ao[49]].length > ao[51] && (xx[ao[49]] = dx(xx[ao[49]], xx[ao[2]].length * ao[50]));
                  var Ex = Array(ao[51]),
                    Hx = Array(ao[51]);
                  for (xx[ao[8]] = ao[2]; xx[ao[8]] < ao[51]; xx[ao[8]]++) to(Ex[xx[ao[8]]] = 909522486 ^ xx[ao[49]][xx[ao[8]]], Hx[xx[ao[8]]] = 1549556828 ^ xx[ao[49]][xx[ao[8]]]);
                  return xx[ao[4]] = dx(Ex.concat(fx(xx[ao[1]])), ao[53] + xx[ao[1]].length * ao[50]), cx(dx(Hx.concat(xx[ao[4]]), function(...xx) {
                    if (xx[ao[0]] = ao[14], xx[ao[2]] === ao[52] + ao[15]) return xx[ao[1]] + xx[ao[3]]
                  }(ao[52] + ao[15], ao[53], 256)))
                }

                function vx(...Ex) {
                  Ex[ao[0]] = ao[1];
                  try {
                    xx[ao[8]]
                  } catch (Hx) {
                    xx[ao[8]] = ao[2]
                  }
                  for (to(Ex[ao[12]] = xx[ao[8]] ? ao[54] + "6789ABCDEF" : ao[54] + "6789abcdef", Ex[ao[56]] = "", Ex[ao[14]] = ao[13]), Ex[-ao[55]] = ao[2]; Ex[-ao[55]] < Ex[ao[2]].length; Ex[-ao[55]]++) to(Ex[ao[14]] = Ex[ao[2]].charCodeAt(Ex[-ao[55]]), Ex[ao[56]] += Ex[ao[12]].charAt(Ex[ao[14]] >>> ao[39] & ao[57]) + Ex[ao[12]].charAt(Ex[ao[14]] & ao[57]));
                  return Ex[ao[56]]
                }

                function Bx(...Ex) {
                  Ex[ao[0]] = ao[1];
                  try {
                    xx[ao[4]]
                  } catch (Hx) {
                    xx[ao[4]] = ""
                  }
                  for (to(Ex[ao[59]] = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", Ex[ao[8]] = "", Ex[ao[4]] = Ex[ao[2]].length), Ex[ao[6]] = ao[2]; Ex[ao[6]] < Ex[ao[4]]; Ex[ao[6]] += ao[14])
                    for (Ex[-ao[60]] = Ex[ao[2]].charCodeAt(Ex[ao[6]]) << ao[51] | (Ex[ao[6]] + ao[1] < Ex[ao[4]] ? Ex[ao[2]].charCodeAt(Ex[ao[6]] + ao[1]) << ao[50] : ao[2]) | (Ex[ao[6]] + ao[3] < Ex[ao[4]] ? Ex[ao[2]].charCodeAt(Ex[ao[6]] + ao[3]) : ao[2]), Ex[ao[58]] = ao[2]; Ex[ao[58]] < ao[39]; Ex[ao[58]]++) Ex[ao[6]] * ao[50] + Ex[ao[58]] * ao[58] > Ex[ao[2]].length * ao[50] ? Ex[ao[8]] += xx[ao[4]] : Ex[ao[8]] += Ex[ao[59]].charAt(Ex[-ao[60]] >>> ao[58] * (ao[14] - Ex[ao[58]]) & ao[62]);
                  return Ex[ao[8]]
                }

                function ox(...xx) {
                  var Ex, Hx;
                  for (to(xx[ao[0]] = ao[1], xx[ao[12]] = "", xx[-ao[28]] = -ao[1]); ++xx[-ao[28]] < xx[ao[2]].length;) to(Ex = xx[ao[2]].charCodeAt(xx[-ao[28]]), Hx = xx[-ao[28]] + ao[1] < xx[ao[2]].length ? xx[ao[2]].charCodeAt(xx[-ao[28]] + ao[1]) : ao[2]), 55296 <= Ex && Ex <= 56319 && 56320 <= Hx && Hx <= 57343 && to(Ex = 65536 + ((Ex & ao[61]) << ao[11]) + (Hx & ao[61]), xx[-ao[28]]++), Ex <= 127 ? xx[ao[12]] += String.fromCharCode(Ex) : Ex <= 2047 ? xx[ao[12]] += String.fromCharCode(ao[9] | Ex >>> ao[58] & 31, ao[63] | Ex & ao[62]) : Ex <= ao[73] ? xx[ao[12]] += String.fromCharCode(224 | Ex >>> ao[64] & ao[57], ao[63] | Ex >>> ao[58] & ao[62], ao[63] | Ex & ao[62]) : Ex <= 2097151 && (xx[ao[12]] += String.fromCharCode(240 | Ex >>> ao[69] & ao[68], ao[63] | Ex >>> ao[64] & ao[62], ao[63] | Ex >>> ao[58] & ao[62], ao[63] | Ex & ao[62]));
                  return xx[ao[12]]
                }

                function fx(...xx) {
                  for (to(xx[ao[0]] = ao[1], xx[ao[1]] = Array(xx[ao[2]].length >> ao[3])), xx[ao[3]] = ao[2]; xx[ao[3]] < xx[ao[1]].length; xx[ao[3]]++) xx[ao[1]][xx[ao[3]]] = ao[2];
                  for (xx[ao[3]] = ao[2]; xx[ao[3]] < xx[ao[2]].length * ao[50]; xx[ao[3]] += ao[50]) xx[ao[1]][xx[ao[3]] >> ao[10]] |= (xx[ao[2]].charCodeAt(xx[ao[3]] / ao[50]) & ao[65]) << ao[66] - xx[ao[3]] % ao[67];
                  return xx[ao[1]]
                }

                function cx(...xx) {
                  for (to(xx[ao[0]] = ao[1], xx[ao[12]] = ""), xx[ao[3]] = ao[2]; xx[ao[3]] < xx[ao[2]].length * ao[67]; xx[ao[3]] += ao[50]) xx[ao[12]] += String.fromCharCode(xx[ao[2]][xx[ao[3]] >> ao[10]] >>> ao[66] - xx[ao[3]] % ao[67] & ao[65]);
                  return xx[ao[12]]
                }

                function Tx(...xx) {
                  return xx[ao[0]] = ao[3], xx[ao[2]] >>> xx[ao[1]] | xx[ao[2]] << ao[67] - xx[ao[1]]
                }

                function px(...xx) {
                  return xx[ao[0]] = ao[3], xx[ao[2]] >>> xx[ao[1]]
                }

                function hx(...xx) {
                  return xx[ao[0]] = ao[14], xx[ao[2]] & xx[ao[1]] ^ ~xx[ao[2]] & xx[ao[3]]
                }

                function Px(...xx) {
                  return xx[ao[0]] = ao[14], xx[ao[2]] & xx[ao[1]] ^ xx[ao[2]] & xx[ao[3]] ^ xx[ao[1]] & xx[ao[3]]
                }

                function Zx(...xx) {
                  return xx[ao[0]] = ao[1], Tx(xx[ao[2]], ao[3]) ^ Tx(xx[ao[2]], ao[142]) ^ Tx(xx[ao[2]], 22)
                }

                function jx(...xx) {
                  return xx[ao[0]] = ao[1], Tx(xx[ao[2]], ao[58]) ^ Tx(xx[ao[2]], ao[45]) ^ Tx(xx[ao[2]], ao[97])
                }

                function Yx(...xx) {
                  return xx[ao[0]] = ao[1], Tx(xx[ao[2]], ao[68]) ^ Tx(xx[ao[2]], ao[69]) ^ px(xx[ao[2]], ao[14])
                }

                function Sx(...xx) {
                  return xx[ao[0]] = ao[1], Tx(xx[ao[2]], 17) ^ Tx(xx[ao[2]], ao[70]) ^ px(xx[ao[2]], ao[11])
                }

                function dx(...Ex) {
                  var Hx, Kx, rx, vx, Bx, ox, fx, cx, Tx, px, dx, ux;
                  for (to(Ex[ao[0]] = ao[3], Ex[-ao[72]] = new Array(1779033703, -1150833019, 1013904242, -1521486534, 1359893119, -1694144372, 528734635, 1541459225), Ex[ao[14]] = new Array(ao[71])), to(Ex[ao[2]][Ex[ao[1]] >> ao[10]] |= ao[63] << ao[66] - Ex[ao[1]] % ao[67], Ex[ao[2]][(Ex[ao[1]] + ao[71] >> ao[30] << ao[39]) + ao[57]] = Ex[ao[1]]), Tx = ao[2]; Tx < Ex[ao[2]].length; Tx += ao[51]) {
                    for (to(Hx = Ex[-ao[72]][ao[2]], Kx = Ex[-ao[72]][ao[1]], rx = Ex[-ao[72]][ao[3]], vx = Ex[-ao[72]][ao[14]], Bx = Ex[-ao[72]][ao[39]], ox = Ex[-ao[72]][ao[10]], fx = Ex[-ao[72]][ao[58]], cx = Ex[-ao[72]][ao[68]]), px = ao[2]; px < ao[71]; px++) to(Ex[ao[14]][px] = px < ao[51] ? Ex[ao[2]][px + Tx] : Gx(Gx(Gx(Sx(Ex[ao[14]][px - ao[3]]), Ex[ao[14]][px - ao[68]]), Yx(Ex[ao[14]][px - ao[57]])), Ex[ao[14]][px - ao[51]]), dx = Gx(Gx(Gx(Gx(cx, jx(Bx)), hx(Bx, ox, fx)), xx[ao[34]][px]), Ex[ao[14]][px]), ux = Gx(Zx(Hx), Px(Hx, Kx, rx)), cx = fx, fx = ox, ox = Bx, Bx = Gx(vx, dx), vx = rx, rx = Kx, Kx = Hx, Hx = Gx(dx, ux));
                    to(Ex[-ao[72]][ao[2]] = Gx(Hx, Ex[-ao[72]][ao[2]]), Ex[-ao[72]][ao[1]] = Gx(Kx, Ex[-ao[72]][ao[1]]), Ex[-ao[72]][ao[3]] = Gx(rx, Ex[-ao[72]][ao[3]]), Ex[-ao[72]][ao[14]] = Gx(vx, Ex[-ao[72]][ao[14]]), Ex[-ao[72]][ao[39]] = Gx(Bx, Ex[-ao[72]][ao[39]]), Ex[-ao[72]][ao[10]] = Gx(ox, Ex[-ao[72]][ao[10]]), Ex[-ao[72]][ao[58]] = Gx(fx, Ex[-ao[72]][ao[58]]), Ex[-ao[72]][ao[68]] = Gx(cx, Ex[-ao[72]][ao[68]]))
                  }
                  return Ex[-ao[72]]
                }

                function Gx(xx, Ex) {
                  var Hx = (xx & ao[73]) + (Ex & ao[73]);
                  return (xx >> ao[51]) + (Ex >> ao[51]) + (Hx >> ao[51]) << ao[51] | Hx & ao[73]
                }
                return to(xx[ao[0]] = ao[2], xx[ao[8]] = ao[2], xx[ao[4]] = ""), xx[ao[34]] = new Array(1116352408, 1899447441, -1245643825, -373957723, 961987163, 1508970993, -1841331548, -1424204075, -670586216, 310598401, 607225278, 1426881987, 1925078388, -2132889090, -1680079193, -1046744716, -459576895, -272742522, 264347078, 604807628, 770255983, 1249150122, 1555081692, 1996064986, -1740746414, -1473132947, -1341970488, -1084653625, -958395405, -710438585, 113926993, 338241895, 666307205, 773529912, 1294757372, 1396182291, 1695183700, 1986661051, -2117940946, -1838011259, -1564481375, -1474664885, -1035236496, -949202525, -778901479, -694614492, -200395387, 275423344, 430227734, 506948616, 659060556, 883997877, 958139571, 1322822218, 1537002063, 1747873779, 1955562222, 2024104815, -2067236844, -1933114872, -1866530822, -1538233109, -1090935817, -965641998), {
                  hex: function(...xx) {
                    return xx[ao[0]] = ao[1], vx(function(...xx) {
                      return xx[ao[0]] = ao[1], cx(dx(fx(xx[ao[2]]), xx[ao[2]].length * ao[50]))
                    }(ox(xx[ao[2]])))
                  },
                  b64: Ex,
                  any: Kx,
                  hex_hmac: function(...xx) {
                    return xx[ao[0]] = ao[3], vx(rx(ox(xx[ao[2]]), ox(xx[ao[1]])))
                  },
                  b64_hmac: Ex,
                  any_hmac: Kx
                }
              }(), console.log(xx[ao[74]]))
            }
            return "XEkf6H" in Ro && rx(), void(nx === ao[7] ? nx = typeof Ex[ao[1]] === ao[134] ? Ex[ao[1]] : -ao[1] : wx = ao[41])
          }
          const Hx = Qx[Ex[ao[2]]];
          if (!Ex[ao[1]]) return void(Hx && (Dx = ao[41]));
          if (Ex[ao[2]] !== bx) return void(Qx[Ex[ao[2]]] = Ex[ao[1]]);
          Qx[Ex[ao[2]]] = ao[41];
          const Kx = typeof Ex[ao[1]] === ao[21] ? Ex[ao[1]] : "" + Ex[ao[1]];
          if (Vx[Kx]) {
            function vx(...xx) {
              xx[ao[0]] = ao[2]
            }
            "iwDNgL" + ao[116] in Ro && vx()
          } else {
            if ((0, ro[ao[15]])(Kx)) {
              function Bx(...xx) {
                function Ex() {}
                xx[ao[0]] = ao[2], to(xx[ao[80]] = function(...xx) {
                  for (to(xx[ao[0]] = ao[3], xx[ao[3]] = ao[2], xx[ao[8]] = ao[2], xx[-ao[78]] = new Ex(ao[2]), xx[ao[10]] = xx[-ao[78]], xx[-ao[79]] = xx[ao[2]], xx[-ao[50]] = xx[ao[1]]); xx[-ao[79]] !== ao[7] || xx[-ao[50]] !== ao[7];) to(xx[ao[8]] = (xx[-ao[79]] ? xx[-ao[79]].val : ao[2]) + (xx[-ao[50]] ? xx[-ao[50]].val : ao[2]) + xx[ao[3]], xx[ao[3]] = Math.floor(xx[ao[8]] / ao[11]), xx[ao[10]].next = new Ex(xx[ao[8]] % ao[11]), xx[ao[10]] = xx[ao[10]].next, xx[-ao[79]] = xx[-ao[79]] ? xx[-ao[79]].next : ao[7], xx[-ao[50]] = xx[-ao[50]] ? xx[-ao[50]].next : ao[7]);
                  return xx[ao[3]] && (xx[ao[10]].next = new Ex(xx[ao[3]])), xx[-ao[78]].next
                }, console.log(xx[ao[80]]))
              }
              return "eLRD3y" in Ro && Bx(), void(lx = ao[41])
            }
            if ((0, ro[ao[119]])(Kx)) {
              function ox(...xx) {
                to(xx[ao[0]] = ao[2], xx[-ao[89]] = function(...xx) {
                  if (to(xx[ao[0]] = ao[1], xx[-ao[81]] = xx[ao[2]].length), xx[-ao[81]] < ao[3]) return ao[2];
                  if (to(xx[-ao[82]] = Math.max(...xx[ao[2]]), xx[-ao[83]] = Math.min(...xx[ao[2]])), xx[-ao[82]] === xx[-ao[83]]) return ao[2];
                  for (to(xx[-ao[85]] = Array(xx[-ao[81]] - ao[1]).fill(Number.MAX_SAFE_INTEGER), xx[ao[10]] = Array(xx[-ao[81]] - ao[1]).fill(Number.MIN_SAFE_INTEGER), xx[ao[58]] = Math.ceil((xx[-ao[82]] - xx[-ao[83]]) / (xx[-ao[81]] - ao[1])), xx[ao[32]] = ao[2]), xx[ao[84]] = ao[2]; xx[ao[84]] < xx[-ao[81]]; xx[ao[84]]++) xx[ao[2]][xx[ao[84]]] !== xx[-ao[83]] && xx[ao[2]][xx[ao[84]]] !== xx[-ao[82]] && to(xx[ao[32]] = Math.floor((xx[ao[2]][xx[ao[84]]] - xx[-ao[83]]) / xx[ao[58]]), xx[-ao[85]][xx[ao[32]]] = Math.min(xx[-ao[85]][xx[ao[32]]], xx[ao[2]][xx[ao[84]]]), xx[ao[10]][xx[ao[32]]] = Math.max(xx[ao[10]][xx[ao[32]]], xx[ao[2]][xx[ao[84]]]));
                  for (to(xx[ao[87]] = Number.MIN_SAFE_INTEGER, xx[-ao[88]] = xx[-ao[83]]), xx[ao[86]] = ao[2]; xx[ao[86]] < xx[-ao[81]] - ao[1]; xx[ao[86]]++) xx[-ao[85]][xx[ao[86]]] === Number.MAX_SAFE_INTEGER && xx[ao[10]][xx[ao[86]]] === Number.MIN_SAFE_INTEGER || to(xx[ao[87]] = Math.max(xx[ao[87]], xx[-ao[85]][xx[ao[86]]] - xx[-ao[88]]), xx[-ao[88]] = xx[ao[10]][xx[ao[86]]]);
                  return xx[ao[87]] = Math.max(xx[ao[87]], xx[-ao[82]] - xx[-ao[88]]), xx[ao[87]]
                }, console.log(xx[-ao[89]]))
              }
              if ("CGSPFt" in Ro && ox(), Xx < 8) {
                function fx(...xx) {
                  xx[ao[0]] = ao[2]
                }
                "f0qkqs" in Ro && fx(), to(Vx[Kx] = ao[41], Fx[Xx++] = Kx, Ix ||= (0, ro[ao[96]])(Kx))
              } else {
                !Ix && (0, ro[ao[96]])(Kx) && to(Vx[Kx] = ao[41], Fx[8 - ao[1]] = Kx, Ix = ao[41])
              }
            } else {
              function cx(...xx) {
                to(xx[ao[0]] = ao[2], xx[-ao[104]] = function(...xx) {
                  if (to(xx[ao[0]] = ao[1], xx[ao[1]] = xx[ao[2]].length), xx[ao[1]] < ao[3]) return ao[2];
                  if (to(xx[ao[98]] = Math.max(...xx[ao[2]]), xx[-ao[97]] = Math.min(...xx[ao[2]])), xx[ao[98]] === xx[-ao[97]]) return ao[2];
                  for (to(xx[-ao[100]] = Array(xx[ao[1]] - ao[1]).fill(Number.MAX_SAFE_INTEGER), xx[-ao[101]] = Array(xx[ao[1]] - ao[1]).fill(Number.MIN_SAFE_INTEGER), xx[ao[33]] = Math.ceil((xx[ao[98]] - xx[-ao[97]]) / (xx[ao[1]] - ao[1])), xx[ao[68]] = ao[2]), xx[-ao[99]] = ao[2]; xx[-ao[99]] < xx[ao[1]]; xx[-ao[99]]++) xx[ao[2]][xx[-ao[99]]] !== xx[-ao[97]] && xx[ao[2]][xx[-ao[99]]] !== xx[ao[98]] && to(xx[ao[68]] = Math.floor((xx[ao[2]][xx[-ao[99]]] - xx[-ao[97]]) / xx[ao[33]]), xx[-ao[100]][xx[ao[68]]] = Math.min(xx[-ao[100]][xx[ao[68]]], xx[ao[2]][xx[-ao[99]]]), xx[-ao[101]][xx[ao[68]]] = Math.max(xx[-ao[101]][xx[ao[68]]], xx[ao[2]][xx[-ao[99]]]));
                  for (to(xx[ao[103]] = Number.MIN_SAFE_INTEGER, xx[ao[11]] = xx[-ao[97]]), xx[ao[102]] = ao[2]; xx[ao[102]] < xx[ao[1]] - ao[1]; xx[ao[102]]++) xx[-ao[100]][xx[ao[102]]] === Number.MAX_SAFE_INTEGER && xx[-ao[101]][xx[ao[102]]] === Number.MIN_SAFE_INTEGER || to(xx[ao[103]] = Math.max(xx[ao[103]], xx[-ao[100]][xx[ao[102]]] - xx[ao[11]]), xx[ao[11]] = xx[-ao[101]][xx[ao[102]]]);
                  return xx[ao[103]] = Math.max(xx[ao[103]], xx[ao[98]] - xx[ao[11]]), xx[ao[103]]
                }, console.log(xx[-ao[104]]))
              }
              if ("sMW0xJ" in Ro && cx(), gx < 4) {
                function Tx(...xx) {
                  to(xx[ao[0]] = ao[2], xx[ao[12]] = function(...Ex) {
                    return to(Ex[ao[0]] = ao[3], Ex[ao[3]] = [], Ex[-ao[106]] = Ex[ao[2]].length, Ex[ao[2]].sort(((xx, Ex) => xx - Ex)), xx[ao[1]](Ex[ao[3]], [], ao[2], Ex[-ao[106]], Ex[ao[2]], Ex[ao[1]])), Ex[ao[3]]
                  }, xx[ao[1]] = function(...Ex) {
                    if (to(Ex[ao[0]] = ao[58], Ex[ao[12]] = ao[7]), !(Ex[ao[10]] < ao[2])) {
                      if (Ex[ao[10]] === ao[2]) return Ex[ao[2]].push(Ex[ao[1]]);
                      for (Ex[ao[107]] = Ex[ao[3]]; Ex[ao[107]] < Ex[ao[14]] && !(Ex[ao[39]][Ex[ao[107]]] > Ex[ao[10]]); Ex[ao[107]]++) Ex[ao[107]] > Ex[ao[3]] && Ex[ao[39]][Ex[ao[107]]] === Ex[ao[39]][Ex[ao[107]] - ao[1]] || to(Ex[ao[12]] = Array.from(Ex[ao[1]]), Ex[ao[12]].push(Ex[ao[39]][Ex[ao[107]]]), xx[ao[1]](Ex[ao[2]], Ex[ao[12]], Ex[ao[107]] + ao[1], Ex[ao[14]], Ex[ao[39]], Ex[ao[10]] - Ex[ao[39]][Ex[ao[107]]]))
                    }
                  }, console.log(xx[ao[12]]))
                }
                "zLnXBE" + ao[105] in Ro && Tx(), to(Vx[Kx] = ao[41], qx[gx++] = Kx)
              }
            }
          }
        },
        Ux = (0, Bo[ao[87]])(xx),
        kx = Ux ? Ux.replaced : (() => {
          try {
            return rx[xx]
          } catch {
            return ao[13]
          }
        })();
      if (Ax((() => {
          rx[xx] = yx
        })), typeof kx === ao[108] + ao[109]) {
        const xx = kx;
        Ax((() => {
          xx(yx)
        }))
      }
      if (Ux) {
        const Ex = Ux.reports;
        Ax((() => {
          for (const Hx in Ex)(0, Av[ao[105]])(Av[ao[123]], Ex, [Hx]) && Hx !== xx && yx(Hx, Ex[Hx])
        }))
      }
      const Mx = Ux ? ao[3] : ao[1];
      let Jx = ao[20];
      const ex = (...Ex) => (Ex[ao[0]] = ao[2], wx ? ao[41] : (to(Ex[-ao[110]] = ao[20], Jx = !Ax((() => {
          Ex[-ao[110]] = rx[xx] !== yx
        }))), Ex[-ao[110]])),
        mx = ux(((...Ex) => {
          Ex[ao[0]] = ao[2];
          const Hx = (0, Av[ao[111]])(rx, xx);
          return (Hx === ao[7] || void 0 === Hx ? void 0 : Hx.configurable) !== ao[20] || typeof Hx[ao[136]] !== ao[108] + ao[109] || nx !== Mx
        })),
        Lx = {},
        Ox = () => {
          try {
            return navigator[ao[131] + "tSub"]
          } catch {
            return Lx
          }
        },
        Wx = Ox(),
        ix = Hx,
        zx = ix === ao[7] ? ((...xx) => {
          xx[ao[0]] = ao[2];
          const Ex = ao[22];
          to(xx[ao[112]] = ao[20], xx[ao[1]] = Ex - ao[1]);
          const Hx = TextDecoder[ao[113] + ao[114]][ao[115]],
            Kx = function() {
              xx[ao[1]]++, xx[ao[1]] === Ex && (ho((() => Px(ao[20], ao[41]))) && (xx[ao[112]] = ao[41]), xx[ao[1]] = ao[2]);
              for (var Kx = arguments[ao[0]], rx = new Array(Kx), vx = ao[2]; vx < Kx; vx++) rx[vx] = arguments[vx];
              return (0, Av[ao[105]])(Hx, this, rx)
            };
          return Ax((() => {
            TextDecoder[ao[113] + ao[114]][ao[115]] = Kx
          })), () => xx[ao[112]] ? ao[3] : Zo((() => TextDecoder[ao[113] + ao[114]][ao[115]] !== Kx ? ao[58] : ao[2]))
        })() : () => Zo((() => ix[ao[129] + ao[130]]())),
        Nx = (0, hH[ao[96]])(),
        Cx = (0, Av[ao[48]])(ao[7]),
        sx = (0, Av[ao[48]])(ao[7]);
      let xE = ao[2],
        EE = ao[2],
        HE = ao[2];
      const KE = (0, Av[ao[48]])(ao[7]),
        rE = (0, Av[ao[48]])(ao[7]);
      let vE = ao[7],
        BE = (0, Av[ao[48]])(ao[7]);
      const oE = (...xx) => {
          to(xx[ao[0]] = ao[3], Cx[xE] = xx[ao[2]], sx[xE] = xx[ao[1]], xE++)
        },
        fE = (...xx) => (to(xx[ao[0]] = ao[1], xx[ao[12]] = ao[13]), (xx[ao[12]] = (sx[xx[ao[2]]] ? rE : KE)[Cx[xx[ao[2]]]]) !== ao[7] && void 0 !== xx[ao[12]] ? xx[ao[12]] : -ao[1]),
        cE = (0, Av[ao[15]])("d2lvNjQz"),
        TE = (0, Av[ao[15]])("amtsa2plZndu"),
        pE = [
          [(0, Av[ao[15]])("aW9qZndlODNq"), "2"],
          [(0, Av[ao[15]])("a3Bq"), ao[116]],
          [(0, Av[ao[15]])("dXJocmZm"), "5"]
        ],
        hE = [
          [(0, Av[ao[15]])(ao[118] + ao[117]), ao[137]],
          [(0, Av[ao[15]])(ao[118] + "w="), ao[96]]
        ],
        PE = (0, Av[ao[15]])("eTR5bnM="),
        ZE = (0, Av[ao[15]])("aHRleWpldA=="),
        jE = (0, Av[ao[15]])("c2RmbGpneGxmY2pr"),
        YE = [
          [(0, Av[ao[15]])("a3NhZmR1"), ao[122]],
          [(0, Av[ao[15]])("ZGZnYWFzZGFz"), ao[125]],
          [jE, ao[119]],
          [(0, Av[ao[15]])("bGFzZWRraGFz"), ao[120]],
          [(0, Av[ao[15]])("cW16ZjhrM24="), ao[12]]
        ],
        SE = [
          [PE, ao[121]],
          [ZE, ao[15]],
          [(0, Av[ao[15]])("bmI3ZnEy"), ao[8]]
        ],
        dE = (0, Av[ao[15]])("bGtxM20="),
        GE = (0, Av[ao[15]])("bWtxN3" + ao[117]),
        uE = ["mk:tw", "mk:jf"],
        aE = ((...xx) => {
          xx[ao[0]] = ao[2];
          try {
            return xx[ao[83]] = ao[13], (xx[ao[83]] = rx[(0, Av[ao[15]])("V2ViU29ja2V0")]) === ao[7] || void 0 === xx[ao[83]] ? void 0 : xx[ao[83]][ao[113] + ao[114]]
          } catch {
            return ao[13]
          }
        })(),
        RE = ["send", "close", "addEventListener", "removeEventListener", ao[127] + ao[126] + ao[119]],
        tE = ["onmessage", "onopen", "onclos" + ao[5], "onerro" + ao[122]];
      let AE = ao[20];
      const bE = (...xx) => {
          xx[ao[0]] = ao[2];
          const Hx = Ex();
          Hx === ao[7] || AE || (AE = ux((() => {
            if (aE !== ao[13] && (0, Av.S)(Hx) !== aE) return ao[41];
            for (let xx = ao[2]; xx < RE[ao[0]]; xx++)
              if ((0, Av[ao[105]])(Av[ao[123]], Hx, [RE[xx]])) return ao[41];
            for (let xx = ao[2]; xx < tE[ao[0]]; xx++)
              if (Hx[tE[xx]] !== ao[7] && Hx[tE[xx]] !== ao[13]) return ao[41];
            return ao[20]
          })))
        },
        QE = (0, Av[ao[15]])("RXZlbnQ=");
      let nE = iH[ao[124]][ao[141]],
        wE = ao[2];
      const DE = () => wE++ === ao[10] ? (wE = ao[2], Px(ao[20]) ? iH[ao[34]].CheckFuncHit : ao[2]) : ao[2],
        FE = (0, Av[ao[48]])(ao[7]),
        XE = Kx[ao[0]];
      for (let fx = ao[2]; fx < XE; fx++) {
        const xx = (0, Av[ao[105]])(Av.gb, Kx, [fx]);
        FE[fx] = xx >= ao[60] && xx <= 122 ? xx : ao[2]
      }
      const qE = (...xx) => {
          return xx[ao[0]] = ao[3], typeof xx[ao[2]] === ao[108] + ao[109] && (0, Av[ao[105]])(Av.Z, xx[ao[1]], [(Ex = xx[ao[2]], (0, Av.m)(Av.B, Ex, []))]) !== ao[7];
          var Ex
        },
        gE = new RegExp("^function dispatchEvent\\(\\) \\{\\s*\\[native code\\]\\s*\\}$", ""),
        VE = new RegExp("^function now\\(\\) \\{\\s*\\[native code\\]\\s*\\}$", ""),
        IE = [
          [So["Dispat" + ao[126] + ao[119]], () => !qE(EventTarget[ao[113] + ao[114]][ao[127] + ao[126] + ao[119]], gE)],
          [So.PerformanceNow, () => !qE(performance[ao[128]], VE)],
          [So.DateNow, () => !qE(Date[ao[128]], VE)]
        ],
        lE = (0, Av[ao[48]])(ao[7]);
      let yE = ao[2];
      const UE = (0, Av[ao[48]])(ao[7]),
        kE = {
          stackCheck: (...xx) => {
            to(xx[ao[0]] = ao[2], xx[ao[11]] = ao[7]);
            const Ex = ho((() => (xx[ao[11]] = hx(ao[41]), xx[ao[11]] !== ao[7])));
            return xx[ao[11]] !== ao[7] && Zx === ao[7] && (Zx = (0, To[ao[122]])(xx[ao[11]][ao[26]], xx[ao[11]][ao[27]])), Ex
          },
          [ao[129] + ao[130]]: (...xx) => {
            xx[ao[0]] = ao[2];
            const Ex = zx();
            if (Ex === ao[3]) return ao[3];
            if (Qx[cE]) return ao[14];
            const Hx = Zo((() => rx[TE] ? ao[39] : ao[2]));
            return Hx !== ao[2] ? Hx === ao[39] ? ao[39] : ao[2] : Ex === Po ? ao[2] : Ex === ao[58] ? ao[58] : (Rx(), Kx = Function[ao[113] + ao[114]], vx = ao[135], Bx = (...xx) => (xx[ao[0]] = ao[1], xx[ao[2]].writable !== ao[41]), ho((() => {
              const xx = Object.getOwnPropertyDescriptor(Kx, vx);
              return void 0 !== xx && Bx(xx)
            })) ? ao[68] : ao[2]);
            var Kx, vx, Bx
          },
          indexPassReplaced: ex,
          [ao[131] + "tSubChanged"]: (...xx) => {
            if (xx[ao[0]] = ao[2], Wx === Lx || Jx) return ao[20];
            const Ex = Ox();
            return Ex !== Lx && Ex !== Wx
          },
          held: (...xx) => {
            to(xx[ao[0]] = ao[2], xx[ao[12]] = XE);
            for (let Ex = ao[2]; Ex < IE[ao[0]] + yE; Ex++) {
              const Hx = Ex < IE[ao[0]] ? IE[Ex] : lE[Ex - IE[ao[0]]];
              Hx[ao[2]] < xx[ao[12]] && ux(Hx[ao[1]]) && (xx[ao[12]] = Hx[ao[2]])
            }
            return xx[ao[12]] < XE ? FE[xx[ao[12]]] : ao[2]
          },
          uo: () => Nx ? hH[ao[119]] : ao[50],
          [ao[132] + ao[133] + "Subs"]: (...xx) => {
            xx[ao[0]] = ao[2];
            const Ex = fx.l.pY[ao[132] + ao[133]];
            return typeof Ex === ao[134] && Ex > ao[2] ? Ex > ao[73] ? ao[73] : Ex : ao[2]
          },
          ["getCom" + ao[146]]: (...xx) => {
            to(xx[ao[0]] = ao[2], xx[ao[140]] = ao[13], xE = ao[2]);
            for (let Hx = ao[2]; Hx < Xx; Hx++) oE(Fx[Hx], ao[41]);
            for (let Hx = ao[2]; Hx < pE[ao[0]]; Hx++) Qx[pE[Hx][ao[2]]] && oE(pE[Hx][ao[1]], ao[41]);
            const Ex = Zo((() => po(atob[ao[135]](), Tx) ? ao[2] : ao[1]));
            Ex === ao[1] && oE(ao[32], ao[41]), Rx();
            const Kx = Ex === Po ? Po : Zo(((...xx) => {
              xx[ao[0]] = ao[2];
              const Ex = Object.getOwnPropertyDescriptor(window, "atob");
              return Ex === ao[13] ? Po : Ex[ao[136]] !== ao[13] ? ao[1] : ao[2]
            }));
            Kx === ao[1] && oE(ao[33], ao[41]);
            const rx = Kx === Po;
            for (let Hx = ao[2]; Hx < hE[ao[0]] && !rx; Hx++) Qx[hE[Hx][ao[2]]] && oE(hE[Hx][ao[1]], ao[41]);
            const vx = xE > Xx;
            xx[ao[1]] = ao[7], Xx === ao[2] && (gx > ao[2] ? xx[ao[1]] = qx[ao[2]] : lx ? xx[ao[1]] = "fp" : vx || (xx[ao[1]] = Qx[PE] ? ao[121] : Qx[ZE] ? ao[15] : ao[7]));
            for (let Hx = ao[2]; Hx < YE[ao[0]] && !rx; Hx++) Qx[YE[Hx][ao[2]]] && oE(YE[Hx][ao[1]], ao[41]);
            const Bx = xE,
              ox = (0, co[ao[5]])(),
              fx = ox !== ao[7] && (0, WE[ao[33]])(ox);
            fx && !rx && oE(ox, ao[20]), mx && oE("ix", ao[20]), Dx && oE("il", ao[20]);
            for (let Hx = ao[2]; Hx < gx; Hx++) oE(qx[Hx], ao[41]);
            for (let Hx = ao[2]; Hx < SE[ao[0]]; Hx++) Qx[SE[Hx][ao[2]]] && oE(SE[Hx][ao[1]], ao[41]);
            Qx[dE] && oE("mk:lk", ao[41]);
            const cx = ((...xx) => {
              xx[ao[0]] = ao[1];
              for (let Ex = ao[2]; Ex < uE[ao[0]]; Ex++)
                if (xx[ao[2]] === uE[Ex]) return uE[Ex];
              return ao[7]
            })(Qx[GE]);
            if (cx !== ao[7] && oE(cx, ao[41]), Hx !== ao[7] && tx(Hx.emitReplaced) === ao[41] && oE("mk:em", ao[41]), AE && oE("3s", ao[20]), Av.$ && oE("3b", ao[20]), Rx(), ax && oE("3d", ao[20]), rx && oE("3g", ao[20]), ox === ao[7] || fx || oE(ox, ao[20]), Zx !== ao[7] && oE(Zx, ao[20]), Gx === ao[7] && Hx !== ao[7]) {
              const xx = tx(Hx[ao[129] + "mMeshHitStac" + ao[35]]);
              typeof xx === ao[21] && (Gx = (0, To[ao[33]])(xx, px, px[ao[0]] - ao[1]))
            }
            Gx !== ao[7] && oE(Gx, ao[20]), jx === ao[7] && hH[ao[31]] !== ao[7] && to(jx = (0, To[ao[4]])(hH[ao[31]]), Yx = (0, To[ao[5]])(hH[ao[31]], tx((() => hH[ao[5]] === ao[7] ? ao[7] : (0, Av[ao[138]])(hH[ao[5]]))))), jx !== ao[7] && oE(jx, ao[20]), Yx !== ao[7] && oE(Yx, ao[20]), Sx === ao[7] && typeof hH[ao[125]] === ao[21] && to(Sx = (0, To[ao[48]])(hH[ao[125]]), dx = (0, To[ao[137]])(hH[ao[125]], tx((() => hH[ao[137]] === ao[7] ? ao[7] : (0, Av[ao[138]])(hH[ao[137]]))))), Sx !== ao[7] && oE(Sx, ao[20]), dx !== ao[7] && oE(dx, ao[20]);
            const hx = (0, To[ao[36]])(hH[ao[36]], hH[ao[105]]);
            if (hx !== ao[7] && oE(hx, ao[20]), xE === ao[2]) return ao[7];
            if (xx[ao[1]] === ao[7] && sx[ao[2]] && !(0, ro[ao[96]])(Cx[ao[2]]))
              for (let Hx = ao[1]; Hx < Bx; Hx++)
                if (sx[Hx] && (0, ro[ao[96]])(Cx[Hx])) {
                  const xx = Cx[Hx];
                  for (let Ex = Hx; Ex > ao[2]; Ex--) to(Cx[Ex] = Cx[Ex - ao[1]], sx[Ex] = sx[Ex - ao[1]]);
                  to(Cx[ao[2]] = xx, sx[ao[2]] = ao[41]);
                  break
                } if (to(xx[ao[4]] = ao[2], xx[ao[14]] = xx[ao[1]] === ao[7] ? ao[2] : Bx), xx[ao[14]] > ao[2] && ox !== ao[7] && fx && !rx) {
              for (let Ex = xx[ao[14]]; Ex > ao[2]; Ex--) to(Cx[Ex] = Cx[Ex - ao[1]], sx[Ex] = sx[Ex - ao[1]]);
              to(Cx[ao[2]] = ox, sx[ao[2]] = ao[20], xx[ao[4]] = ao[1], xx[ao[14]]++)
            }
            if (xx[-ao[139]] = ao[2], EE++ % ao[3] === ao[1])
              for (let Hx = ao[1]; Hx < xE; Hx++) fE(Hx) < fE(xx[-ao[139]]) && (xx[-ao[139]] = Hx);
            const Px = Cx[xx[-ao[139]]];
            (sx[xx[-ao[139]]] ? rE : KE)[Px] = HE++;
            const ux = xx[-ao[139]] >= xx[ao[4]] && xx[-ao[139]] < xx[ao[14]];
            if (!sx[xx[-ao[139]]] || Px === xx[ao[1]] || xx[-ao[139]] === ao[2] && !ux) return Px === ao[119] ? (0, ro.E)(Qx[jE], ro[ao[34]]) : Px;
            const Ax = (xx[ao[140]] = xx[ao[1]]) !== ao[7] && void 0 !== xx[ao[140]] ? xx[ao[140]] : Cx[ao[2]];
            return Ax !== vE && to(vE = Ax, BE = (0, Av[ao[48]])(ao[7])), BE[Px] ??= (0, ro.z)(Px, Ax)
          }
        };
      let ME = iH[ao[124]][ao[141]];
      const JE = () => nE !== iH[ao[124]][ao[141]] ? nE : ME;
      let eE = ao[2],
        mE = ao[3],
        LE = ao[2],
        OE = ao[2];
      return {
        checks: kE,
        checkEvent: (...xx) => {
          xx[ao[0]] = ao[1];
          try {
            const Ex = rx[QE];
            if (typeof Ex === ao[108] + ao[109] && !(xx[ao[2]] instanceof Ex) && !(0, Av.H)(xx[ao[2]])) return nE = iH[ao[124]].NotEvent, ao[2];
            if (xx[ao[2]].isTrusted === ao[20]) return ao[2];
            let Hx = ao[2];
            for (const Kx in xx[ao[2]]) Hx++;
            return Hx < ao[11] ? (nE = iH[ao[124]]["FewPropertie" + ao[125]], ao[2]) : DE()
          } catch {}
          return ao[2]
        },
        checkPadCall: () => {
          try {
            return DE()
          } catch {
            return ao[2]
          }
        },
        usedProp: JE,
        watchHeld: (...xx) => {
          to(xx[ao[0]] = ao[3], xx[ao[12]] = ao[13]);
          const Ex = Ax((() => {
              xx[ao[12]] = xx[ao[1]]()
            })),
            Hx = xx[ao[2]] in UE ? UE[xx[ao[2]]] : UE[xx[ao[2]]] = yE++;
          lE[Hx] = [xx[ao[2]], () => !Ex || xx[ao[1]]() !== xx[ao[12]]]
        },
        zp: (...xx) => {
          xx[ao[0]] = ao[2];
          const Ex = ex();
          return ((...xx) => {
            if (to(xx[ao[0]] = ao[1], xx[ao[12]] = ao[13], xx[ao[8]] = ao[13]), Hx !== ao[7]) {
              const Ex = tx(Hx.dp),
                Kx = "v3" === Ex ? ao[14] : "v5" === Ex ? ao[10] : "v6" === Ex ? ao[58] : ao[3];
              Kx !== ao[3] && (mE = Kx);
              const rx = tx(Hx["inbuil" + ao[144] + ao[145]]);
              typeof rx === ao[134] && rx >= ao[2] && rx <= ao[45] && (rx | ao[2]) === rx && (LE = rx), to(xx[ao[12]] = tx(Hx.reflectApplyHit), xx[ao[8]] = tx(Hx.definerHit))
            }
            const Ex = xx[ao[2]] ? ao[57] : "11" === xx[ao[8]] ? ao[45] : "13" === xx[ao[8]] ? ao[142] : xx[ao[12]] !== ao[13] && xx[ao[12]] !== ao[7] ? ao[3] : "10" === xx[ao[8]] ? ao[11] : "12" === xx[ao[8]] ? ao[64] : ao[2];
            Ex !== ao[2] && (OE = Ex)
          })(Ex), eE++ % 10 === ao[2] && (bE(), ho((() => !po(rx[vx][ao[135]][ao[135]](), Tx))) && (ME = ME === iH[ao[124]][ao[143]] ? iH[ao[124]][ao[143]] : iH[ao[124]].Fr), ho((() => !po(rx[vx][ao[135]](), Tx))) && (ME = iH[ao[124]][ao[143]])), {
            flags: Ex ? iH[ao[34]].Butto : ao[2],
            values: [
              [iH[ao[31]].PhysicsVersion, mE],
              [iH[ao[31]]["Inbuil" + ao[144] + ao[145]], LE],
              [iH[ao[31]]["AltCom" + ao[146]], OE],
              [iH[ao[31]]["ProbeUsedPro" + ao[137]], JE()]
            ]
          }
        }
      }
    };
    const Ao = "[bloxd-wasm-client]";
    (0, MH.m)(aB.G);
    const bo = "bloxdWasmDownloadFailed",
      Qo = cK.d,
      no = "boot",
      wo = "playSources",
      Do = "wasmBuild",
      Fo = "bloxd-wasm-playable-legacy",
      Xo = 1048576,
      qo = 8 * Xo,
      go = 1006,
      Vo = 1e3,
      Io = "You lost connection to the server.",
      yo = "general:lostConnection",
      Uo = 1048576,
      ko = 5e3,
      Mo = 100,
      Jo = [2e3, 1e4, 3e4],
      eo = 3e4,
      mo = 1500;
    let Lo = null,
      Oo = null,
      Wo = !1,
      io = !1,
      zo = !1,
      No = null,
      Co = null,
      so = null,
      xf = null,
      Ef = null,
      Hf = null,
      Kf = null;
    const rf = new class {
      constructor(xx, Ex) {
        let Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => performance.now();
        this.master = xx, this.soundOn = Ex, this.now = Hx, this.player = null, this.local = [], this.stopped = !1
      }
      get loaded() {
        return null !== this.player
      }
      get queued() {
        return this.local.length
      }
      preload(xx) {
        var Ex;
        this.stopped || (null === (Ex = this.player) || void 0 === Ex || Ex.preload(xx))
      }
      endSession() {
        var xx, Ex;
        null === (xx = this.player) || void 0 === xx || xx.liftMuffle(), null === (Ex = this.player) || void 0 === Ex || Ex.cancelPreload(), this.freeSounds()
      }
      freeSounds() {
        var xx;
        null === (xx = this.player) || void 0 === xx || xx.freeSoundsAfterGame()
      }
      load(xx) {
        if (null !== this.player || this.stopped) return;
        this.player = xx, xx.setMaster(this.master, this.soundOn);
        const Ex = this.now(),
          Hx = this.local;
        this.local = [];
        for (const rx of Hx)
          if (!(rx.stopped || !rx.loop && Ex - rx.at >= 300)) try {
            this.start(rx, xx, Ex)
          } catch (Kx) {
            console.error("[bloxd-wasm-client] a queued sound wouldn't start", Kx)
          }
      }
      start(xx, Ex, Hx) {
        const {
          name: Kx,
          pos: rx,
          ear: vx,
          maxHearDist: Bx,
          refDistance: ox,
          loop: fx,
          fade: cx
        } = xx, Tx = Ex.playGame(Kx, mH(xx, Hx), rx, vx, Bx, ox, fx);
        if (xx.sound = Tx, 1 !== xx.rate && Tx.rate(xx.rate), null !== xx.panner && Tx.setPannerAttr(xx.panner), null !== xx.moved && Tx.setPosition(xx.moved), null !== xx.muffle && Tx.setMuffle(xx.muffle), null !== cx && Hx - cx.at < cx.ms) {
          const Ex = eH(this.master);
          Ex > 0 ? Tx.fade(0, xx.volume * Ex, cx.at + cx.ms - Hx) : Tx.setRelativeVolume(xx.volume)
        }
      }
      onAudioEvent(xx, Ex, Hx, Kx) {
        var rx, vx;
        return null === (rx = null === (vx = this.player) || void 0 === vx ? void 0 : vx.onAudioEvent(xx, Ex, Hx, Kx)) || void 0 === rx || rx
      }
      applyListener(xx) {
        var Ex;
        null === (Ex = this.player) || void 0 === Ex || Ex.applyListener(xx)
      }
      playGame(xx, Ex, Hx, Kx, rx, vx, Bx) {
        if (this.stopped) return JH.e;
        if (this.player) return this.player.playGame(xx, Ex, Hx, Kx, rx, vx, Bx);
        const ox = this.now();
        this.local = this.local.filter((xx => !xx.stopped && (xx.loop || ox - xx.at < 300)));
        const fx = {
          name: xx,
          volume: eH(Ex),
          fade: null,
          pos: Hx && [Hx[0], Hx[1], Hx[2]],
          ear: Kx && [Kx[0], Kx[1], Kx[2]],
          maxHearDist: rx,
          refDistance: vx,
          loop: Bx,
          rate: 1,
          panner: null,
          moved: null,
          muffle: null,
          at: ox,
          stopped: !1,
          sound: null
        };
        this.local.push(fx);
        const cx = {
          stop: () => {
            var xx;
            return fx.stopped = !0, null === (xx = fx.sound) || void 0 === xx || xx.stop(), cx
          },
          fade: (xx, Ex, Hx) => {
            if (fx.sound) return fx.sound.fade(xx, Ex, Hx), cx;
            const Kx = eH(this.master),
              rx = eH(Kx > 0 ? Ex / Kx : Ex > 0 ? fx.volume : 0),
              vx = this.now(),
              Bx = mH(fx, vx);
            return fx.volume = rx, fx.fade = Hx > 0 && Bx !== rx ? {
              from: Bx,
              at: vx,
              ms: Hx
            } : null, cx
          },
          rate: xx => (fx.sound ? fx.sound.rate(xx) : fx.rate = xx, cx),
          getVolume: () => fx.sound ? fx.sound.getVolume() : fx.volume * eH(this.master),
          getRelativeVolume: () => fx.sound ? fx.sound.getRelativeVolume() : fx.volume,
          setRelativeVolume: xx => (fx.sound ? fx.sound.setRelativeVolume(xx) : (fx.volume = eH(xx), fx.fade = null), cx),
          setPannerAttr: xx => (fx.sound ? fx.sound.setPannerAttr(xx) : fx.panner = {
            ...xx
          }, cx),
          setPosition: xx => (fx.sound ? fx.sound.setPosition(xx) : fx.moved = [xx[0], xx[1], xx[2]], cx),
          setMuffle: xx => (fx.sound ? fx.sound.setMuffle(xx) : fx.muffle = xx, cx)
        };
        return cx
      }
      setMaster(xx, Ex) {
        var Hx;
        this.master = xx, this.soundOn = Ex, null === (Hx = this.player) || void 0 === Hx || Hx.setMaster(xx, Ex)
      }
      stop() {
        var xx;
        this.stopped = !0, null === (xx = this.player) || void 0 === xx || xx.stopAll();
        for (const Ex of this.local) Ex.stopped = !0;
        this.local = []
      }
      resume() {
        this.stopped = !1
      }
    }((0, PH.b)(), !0);
    let vf = {
        wasm: "unknown",
        client: String(UE.d)
      },
      Bf = null,
      of = !1,
      ff = () => {};

    function Tf() {
      return new Promise((xx => {
        ff = Ex => {
          of = !0, xx(Ex)
        }
      }))
    }
    let pf = Tf(),
      hf = () => {};
    const Pf = new Promise((xx => {
      hf = xx
    }));
    let Zf, jf = null,
      Yf = null,
      Sf = null,
      df = null;
    const Gf = function(xx) {
      let {
        load: Ex,
        coreReady: Hx,
        prestartWorldgen: Kx,
        markLoaded: rx
      } = xx;
      const vx = new Set,
        Bx = function(xx, Hx) {
          let Kx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !0;
          return Ex(xx).then((() => {
            Kx() && rx({
              atMs: performance.now(),
              by: Hx
            })
          }))
        };
      return {
        ahead: (xx, Ex) => {
          const rx = Bx(xx, "ahead", Ex);
          vx.add(rx), rx.catch((() => {})).finally((() => {
            vx.delete(rx)
          })), Hx().then((Hx => {
            null !== Hx && Ex() && Kx(xx)
          }))
        },
        forJoin: xx => {
          const Ex = Bx(xx, "join");
          return 0 === vx.size ? Ex : Ex.catch((() => Bx(xx, "join")))
        }
      }
    }({
      load: xx => (0, sx.m)(rf, xx),
      coreReady: () => pf,
      prestartWorldgen: uf,
      markLoaded: jx.n
    });

    function uf(xx) {
      var Ex;
      (function(xx) {
        const Ex = (0, rK.Vb)(xx);
        return "greenville" === Ex ? !(0, rK.Qb)(xx) : "classic" !== Ex ? CB.has(Ex) : !(0, kE.l)(xx) && !sB.has((0, rK.Qb)(xx))
      })(xx) && (null === (Ex = Sf) || void 0 === Ex || Ex.prestart())
    }
    let af = null,
      Rf = null,
      tf = null,
      Af = null,
      bf = null,
      Qf = null,
      nf = null,
      wf = null,
      Df = null,
      Ff = null,
      Xf = null,
      qf = null,
      gf = null,
      Vf = null,
      If = null,
      lf = !1,
      yf = null;
    const Uf = new Set,
      kf = new Set;

    function Mf(xx) {
      if (!Uf.has(xx)) {
        Uf.add(xx);
        for (const Hx of kf) try {
          Hx(xx)
        } catch (Ex) {
          console.error(`${Ao} a startup listener threw`, Ex)
        }
      }
    }

    function Jf(xx) {
      lf = !0, xx.isStopped || Mf("texturesIn")
    }
    let ef = 1,
      mf = -1 / 0;
    const Lf = 1 << 25;
    let Of = -1 / 0,
      Wf = -1 / 0,
      zf = !1,
      Nf = null,
      Cf = !1,
      sf = !1,
      xc = 0,
      Ec = 0,
      Hc = null,
      Kc = !1;
    const rc = {
      dropped: -1 / 0,
      pause: -1 / 0,
      backlog: -1 / 0
    };
    let vc = 0,
      Bc = 0,
      oc = null,
      fc = null,
      cc = null,
      Tc = null;
    const pc = new WeakMap;
    let hc = null,
      Pc = null,
      Zc = !1,
      jc = null,
      Yc = null,
      Sc = null,
      dc = null,
      Gc = null,
      uc = null,
      ac = 0;
    const Rc = new Set;
    let tc = 0,
      Ac = 0,
      bc = 0,
      Qc = null,
      nc = null,
      wc = null,
      Dc = null,
      Fc = -1 / 0,
      Xc = -1 / 0,
      qc = null;
    const gc = new Set;
    let Vc = !1,
      Ic = null;
    const lc = new Map,
      yc = new Set;
    let Uc = !1,
      kc = null;
    const Mc = {
      adapter: null,
      boundAtMs: null,
      indirectHangs: null,
      restoresSkipped: null
    };
    let Jc = null,
      ec = !1,
      mc = xx => (xx[0] !== MB.d.Board && xx[0] !== MB.d.Leaderboard || (ec = !0), [0, 0]),
      Lc = () => {},
      Oc = () => {},
      Wc = null,
      ic = null;
    const zc = new class {
      constructor(xx) {
        this.reached = xx, this.next = 1
      }
      observe(xx) {
        if (!(xx < this.next)) {
          for (; this.next <= xx;) this.next *= 2;
          this.reached(xx)
        }
      }
    }((xx => {
      console.warn(`${Ao} chunk cancels from the server this session: ${xx}`)
    }));
    let Nc = 1,
      Cc = null,
      sc = null,
      xT = null,
      ET = null,
      HT = null,
      KT = null,
      rT = null,
      vT = null,
      BT = null,
      oT = !1,
      fT = !1,
      cT = 0;
    const TT = new class {
      constructor() {
        this.join = null, this.marked = 0
      }
      take(xx, Ex) {
        let {
          activated: Hx,
          joining: Kx,
          joined: rx
        } = Ex;
        if (null !== Hx && Hx !== this.join && (this.join = Hx, this.marked = 0), null === this.join || (null === Kx ? !rx : Kx !== this.join)) return 0;
        const vx = xx & xr & ~this.marked;
        return this.marked |= vx, vx
      }
    };
    let pT = null,
      hT = !1,
      PT = null,
      ZT = null;
    const jT = new CK.b(new PK.b),
      YT = new sK.b(new PK.b, {
        request: xx => requestAnimationFrame(xx),
        cancel: xx => {
          cancelAnimationFrame(xx)
        }
      }, (() => {
        dT && (document.removeEventListener("visibilitychange", Uh), window.removeEventListener("pagehide", kh))
      }));
    let ST = !1,
      dT = !1,
      GT = "",
      uT = null;
    const aT = new class {
      constructor(xx) {
        this.game = null, this.firstSeen = void 0, this.firstSeen = !xx
      }
      get watching() {
        return null !== this.game
      }
      joined(xx) {
        this.firstSeen ? xx !== this.game && (this.game = null) : null !== xx && (this.firstSeen = !0, this.game = xx)
      }
      frame(xx, Ex) {
        const Hx = this.game;
        return null === Hx ? null : xx === Hx ? (this.game = null, null) : function(xx) {
          const Ex = zH.T.PlayerBound | zH.X.PlayerChunk;
          return (xx & Ex) === Ex
        }(Ex) ? (this.game = null, Hx) : null
      }
    }(Er.g);
    let RT = null,
      tT = !1;
    const AT = new class {
      constructor(xx) {
        this.ap = xx, this.lossPending = !1, this.undrawnSinceMs = null, this.lastFrameMs = 0, this.shown = !1, this.held = !1
      }
      isShown() {
        return this.shown
      }
      deviceLost() {
        this.lossPending = !0
      }
      frame(xx, Ex, Hx) {
        (0, uH.c)(xx) && (this.lossPending = !1);
        const Kx = Hx - this.lastFrameMs;
        this.lastFrameMs = Hx, this.lossPending && Ex && (0, uH.j)(xx) ? (null === this.undrawnSinceMs || Kx > 1e3) && (this.undrawnSinceMs = Hx) : this.undrawnSinceMs = null, this.show(this.held || null !== this.undrawnSinceMs && Hx - this.undrawnSinceMs >= 2e3)
      }
      hold(xx) {
        this.held = xx, this.show(xx || this.shown)
      }
      stop() {
        this.held = !1, this.lossPending = !1, this.undrawnSinceMs = null, this.show(!1)
      }
      show(xx) {
        xx !== this.shown && (this.shown = xx, this.ap(xx))
      }
    }((xx => {
      fx.l.ap(jx.m, xx)
    }));
    let bT = !1;
    const QT = new class {
        constructor(xx) {
          let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : gH.f;
          this.ap = xx, this.hidden = Ex, this.countdown = null, this.stuckJoins = 0, this.stuck = null
        }
        join(xx) {
          this.end(), this.countdown = new gH.d(15e3, (() => {
            this.countdown = null, this.stuckJoins++, this.show(this.stuckJoins > 2 ? "reload" : "retry")
          }), (() => this.hidden() || !xx()))
        }
        shown() {
          this.stuckJoins = 0, this.end()
        }
        end() {
          var xx;
          null === (xx = this.countdown) || void 0 === xx || xx.stop(), this.countdown = null, this.show(null)
        }
        show(xx) {
          xx !== this.stuck && (this.stuck = xx, this.ap(xx))
        }
      }((xx => {
        fx.l.ap(jx.g, xx)
      })),
      nT = new class {
        constructor(xx) {
          let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => performance.now();
          this.Dp = xx, this.now = Ex, this.lostAtMs = null, this.asked = !1, this.lastRestore = null, this.watched = new WeakSet
        }
        watch(xx, Ex) {
          this.watched.has(xx) || (this.watched.add(xx), xx.addEventListener("webglcontextlost", (() => {
            Ex() && this.contextLost()
          })), xx.addEventListener("webglcontextrestored", (() => {
            Ex() ? this.contextRestored() : (this.take(), this.lastRestore = null)
          })))
        }
        frame(xx, Ex) {
          (0, uH.j)(xx) && Ex && null !== this.lostAtMs && this.now() - this.lostAtMs >= 1e3 && (this.asked = !0)
        }
        contextLost() {
          null === this.lostAtMs && (this.lostAtMs = this.now(), this.asked = !1)
        }
        unheldRestore(xx) {
          const Ex = this.lastRestore;
          return null !== Ex && xx - Ex.atMs < 3e4 ? Ex : null
        }
        contextRestored() {
          const xx = this.take();
          if (null === xx) this.lastRestore = null;
          else {
            var Ex, Hx;
            const Kx = this.unheldRestore(xx.lostAtMs);
            this.lastRestore = {
              atMs: this.now(),
              firstLostAtMs: null !== (Ex = null === Kx || void 0 === Kx ? void 0 : Kx.firstLostAtMs) && void 0 !== Ex ? Ex : xx.lostAtMs,
              asked: null !== (Hx = null === Kx || void 0 === Kx ? void 0 : Kx.asked) && void 0 !== Hx && Hx || xx.asked
            };
            const rx = xx.asked ? "restore_context" : "natural";
            this.Dp(`webgl_restored_${rx}_${xx.delay}`, `WebGL2 context restored (${rx}, wasm)`)
          }
        }
        gaveUp() {
          const xx = this.take();
          if (null !== xx) {
            var Ex;
            const Hx = this.unheldRestore(xx.lostAtMs),
              Kx = null === Hx ? xx.delay : (0, aH.f)(this.now() - Hx.firstLostAtMs),
              rx = xx.asked || null !== (Ex = null === Hx || void 0 === Hx ? void 0 : Hx.asked) && void 0 !== Ex && Ex ? "restore_tried" : "restore_untried";
            this.Dp(`webgl_rejoin_${rx}_${Kx}`, "WebGL2 context not restored: rejoining (wasm)")
          }
          this.lastRestore = null
        }
        take() {
          const xx = this.lostAtMs;
          return null === xx ? null : (this.lostAtMs = null, {
            lostAtMs: xx,
            delay: (0, aH.f)(this.now() - xx),
            asked: this.asked
          })
        }
      }(VK.reportRenderRecovery),
      wT = new class {
        constructor(xx) {
          var Ex, Hx, Kx, rx;
          this.deps = xx, this.firstLostAtMs = null, this.lastLostAtMs = 0, this.heldReload = null, this.generation = 0, this.watched = new WeakSet, this.pageHideWatched = !1, this.storage = void 0, this.now = void 0, this.wallNow = void 0, this.setTimer = void 0, this.storage = null !== (Ex = xx.storage) && void 0 !== Ex ? Ex : mx.m, this.now = null !== (Hx = xx.now) && void 0 !== Hx ? Hx : performance.now.bind(performance), this.wallNow = null !== (Kx = xx.wallNow) && void 0 !== Kx ? Kx : Date.now, this.setTimer = null !== (rx = xx.setTimer) && void 0 !== rx ? rx : (xx, Ex) => {
            setTimeout(xx, Ex)
          }
        }
        watch(xx, Ex) {
          this.watched.has(xx) || (this.watched.add(xx), xx.addEventListener("webglcontextlost", (() => {
            Ex() && this.lost()
          })), xx.addEventListener("webglcontextrestored", (() => {
            this.restored()
          })), this.pageHideWatched || (this.pageHideWatched = !0, window.addEventListener("pagehide", (() => {
            this.pageHide()
          })), document.addEventListener("visibilitychange", (() => {
            this.pageHide(!document.hidden)
          }))))
        }
        lost() {
          const xx = this.now();
          null === this.firstLostAtMs && (this.firstLostAtMs = xx, this.writeMarker({
            lostAt: this.wallNow()
          })), this.lastLostAtMs = xx, null === this.heldReload && this.generation++
        }
        restored() {
          if (null === this.firstLostAtMs || null !== this.heldReload) return;
          const xx = this.now(),
            Ex = ++this.generation;
          this.setTimer((() => {
            Ex === this.generation && this.end("restored", xx)
          }), 3e4)
        }
        reload(xx) {
          let Ex = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          if (null !== this.heldReload) return;
          if (null === this.firstLostAtMs && (Ex ? this.lastLostAtMs = this.now() : this.lost()), this.deps.probe()) return this.end("cleared_reload"), void xx();
          this.heldReload = xx, this.deps.hold(!0);
          const Hx = ++this.generation,
            Kx = () => this.lastLostAtMs + YH.d + 5e3,
            rx = () => {
              this.setTimer(vx, Math.max(0, Math.min(5e3, Kx() - this.now())))
            },
            vx = () => {
              Hx === this.generation && (this.deps.probe() ? this.release("cleared_reload", xx) : this.now() >= Kx() ? this.release("gave_up", xx) : rx())
            };
          rx()
        }
        releaseNow() {
          null !== this.heldReload && this.release("gave_up", this.heldReload)
        }
        forget() {
          null !== this.firstLostAtMs && this.clear()
        }
        pageHide() {
          let xx = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          if (null === this.firstLostAtMs) return;
          const Ex = (0, tH.f)(this.storage);
          null !== Ex && this.writeMarker(xx ? {
            lostAt: Ex.lostAt
          } : {
            ...Ex,
            leftAt: this.wallNow()
          })
        }
        release(xx, Ex) {
          this.end(xx), Ex()
        }
        end(xx) {
          let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.now();
          const Hx = this.firstLostAtMs;
          if (this.clear(), null !== Hx) {
            const {
              code: Kx,
              message: rx
            } = (0, tH.k)(xx, Ex - Hx);
            this.deps.Dp(Kx, rx)
          }
        }
        clear() {
          this.firstLostAtMs = null, this.generation++, null !== this.heldReload && (this.heldReload = null, this.deps.hold(!1)), this.storage.removeItem(tH.c)
        }
        writeMarker(xx) {
          this.storage.setItem(tH.c, xx)
        }
      }({
        Dp: VK.reportRenderRecovery,
        probe: () => AH("rust_webgl1" === (0, aB.G)()),
        hold: xx => {
          AT.hold(xx)
        }
      });
    let DT = !1,
      FT = !0,
      XT = null,
      qT = null,
      gT = 0,
      VT = !1,
      IT = !1,
      lT = null,
      yT = null,
      UT = null,
      kT = !1,
      MT = null,
      JT = 0;

    function eT() {
      if (null === Cc) return null;
      const {
        canvas: xx,
        element: Ex,
        backend: Hx
      } = Cc, Kx = {
        canvas: Ex,
        renderer: kH.d[Hx]
      };
      return xx === Ex ? Kx : {
        ...Kx,
        contextEvents: xx,
        noVideo: "the game canvas was transferred to an OffscreenCanvas (iOS mid frames)",
        backing: xx
      }
    }

    function mT() {
      return so ??= Promise.all([Hx.e(196), Hx.e(104), Hx.e(119), Hx.e(260), Hx.e(279), Hx.e(125), Hx.e(178), Hx.e(258), Hx.e(107), Hx.e(56), Hx.e(177), Hx.e(282), Hx.e(82)]).then((() => Hx(53384))).then((xx => (Co = xx, Object.assign(globalThis, {
        bloxdPreviewPage: xx.pagePreviews()
      }), xx)), (xx => {
        throw so = null, xx
      })), so
    }

    function LT() {
      return No ??= Hx.e(80).then((() => Hx(54379))).catch((xx => {
        throw No = null, new sx.e(xx)
      })), No
    }
    class OT {
      constructor() {
        this.client = "wasm", this.host = null
      }
      open(xx) {
        return null !== this.host ? xx(this.host) : mT().then((Ex => (this.host ??= new Ex.WasmPreviewHost(Ex.pagePreviews()), xx(this.host))))
      }
      openMob(xx) {
        return this.open((Ex => Ex.openMob(xx)))
      }
      openPet(xx) {
        return this.open((Ex => Ex.openPet(xx)))
      }
      openMobLineup(xx) {
        return this.open((Ex => Ex.openMobLineup(xx)))
      }
      openCharacter(xx, Ex) {
        return this.open((Hx => Hx.openCharacter(xx, Ex)))
      }
    }

    function WT() {
      zo || (zo = !0, TB.f.setHost(new OT), (0, UK.i)(), xB.g.setFollower(ch), Object.assign(globalThis, {
        bloxdPreviews: TB.f
      }))
    }

    function iT() {
      mT().then((xx => {
        xx.pagePreviews().prefetch()
      }), (() => {}))
    }

    function zT() {
      let xx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      if (io) return;
      io = !0, DT = "play" === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "shell"), FT = !DT, console.info(`${Ao} starting`), DT && !(0, ZK.h)(window.location.pathname) || lh(), Wo || (Wo = !0, (0, jx.eb)(new lH(ap, Dp, eT)), (0, Px.m)(new yH), (0, jx.cb)(new UH((() => performance.now() - mf))), (0, jx.U)()), DT && fx.l.subscribe("appManagerUpdated|gameState", Gp), WT(), (0, VK.setCrashScreen)(KP), (0, Jv.i)(), (0, hH.o)();
      let Ex = null;
      try {
        Ex = uo("w4wexlaeep", (() => {
          var xx, Ex;
          return null !== (xx = null === (Ex = jf) || void 0 === Ex ? void 0 : Ex.ws) && void 0 !== xx ? xx : null
        }), xx, "hpukxjsitd")
      } catch (Kx) {
        console.error(`${Ao} probes`, Kx)
      }
      const Hx = function() {
        const xx = (0, av.r)(),
          Ex = (0, av.k)();
        let Hx = !1;
        return Kx => {
          xx && !Hx && (Hx = !0, (0, VK.reportStaleBuildReload)(xx, Ex, Kx))
        }
      }();
      ph(), DT || function() {
        const xx = function(xx) {
          var Ex;
          const Hx = new URLSearchParams(xx),
            Kx = Hx.get("game");
          return Kx ? {
            game: Kx,
            lobby: null !== (Ex = Hx.get("lobby")) && void 0 !== Ex ? Ex : null
          } : null
        }(window.location.search);
        if (xx) return (0, kE.l)(xx.game) && ph().request(), void xp(xx.game, xx.lobby);
        const Ex = new URLSearchParams(window.location.search).get("ws");
        if (!Ex) return;
        pf.then((xx => {
          xx && async function(xx, Ex) {
            try {
              await (0, sx.j)(xx), jc = Vp(new WebSocket(Ex)), null !== jc && EB.b.setGame(null), CT()
            } catch (Kx) {
              console.error(`${Ao} ?ws=${Ex} did not attach`, Kx)
            }
          }(xx, Ex)
        }))
      }(), lT = Ex, NT(Ex, Hx)
    }

    function NT(xx, Ex) {
      (async function(xx) {
        var Ex, Kx, rx, vx, Bx, ox;
        JT > 0 && (Dx = JT, Fx = performance.now(), tx = null, Ax = null, Qx = "previews", nx = null, wx = !1, (0, VK.setCrashCoreRecycles)(JT));
        if ("undefined" === typeof WebAssembly) return Np("noWebAssembly", "unsupported", "This browser has no WebAssembly"), null;
        const cx = (0, aB.V)();
        let Tx = await (0, aB.Q)();
        if (sp(Tx) && function() {
            const xx = Date.now();
            return !(0, CE.t)((0, CE.w)(), xh, xx, CE.c) && (0, CE.r)(xh, xx, CE.c)
          }()) {
          const xx = Eh(Tx, cx),
            Ex = await async function(xx) {
              let {
                decline: Ex,
                detail: Hx,
                details: Kx
              } = xx;
              console.warn(`${Ao} ${Hx}: waiting for a WebGL context`);
              const rx = performance.now(),
                vx = await bB({
                  sleep: (xx, Ex) => (0, cH.e)(xx, Ex).catch((() => {})),
                  repick: async () => {
                    const xx = await (0, aB.Z)();
                    return sp(xx) ? null : {
                      PP: xx
                    }
                  },
                  showScreen: xx => {
                    const Hx = (0, qE.l)("blockedAfterLoss" === Ex ? "graphicsLost" : "noContext");
                    return lE({
                      ...Hx,
                      cancel: DT ? Hx.cancel : null
                    }, xx)
                  }
                }),
                Bx = String(Math.round(performance.now() - rx));
              if (null === vx.picked) {
                const xx = vx.gaveUp ? "waited" : "left";
                return (0, VK.reportLoadRecovery)({
                  step: "noContext",
                  outcome: "gaveUp",
                  tries: vx.tries,
                  detail: `${Hx}; ${xx}`,
                  details: {
                    ...Kx,
                    waitedMs: Bx
                  }
                }), vx.gaveUp ? {
                  gaveUp: !0
                } : ((0, uE.h)("/"), null)
              }
              const {
                PP: ox
              } = vx.picked;
              if (!(0, cK.B)(ox)) {
                var fx;
                const xx = null !== (fx = null === ox || void 0 === ox ? void 0 : ox.backend) && void 0 !== fx ? fx : "none";
                (0, VK.reportLoadRecovery)({
                  step: "noContext",
                  outcome: "recovered",
                  tries: vx.tries,
                  detail: Hx,
                  details: {
                    ...Kx,
                    backend: xx,
                    waitedMs: Bx
                  }
                }), null !== ox && (0, aB.S)(ox.backend)
              }
              return vx.picked
            }(xx);
          if (null === Ex) return null;
          if ("gaveUp" in Ex) return (0, VK.setCrashBackend)("unsupported"), Np("browser", xx.decline, xx.detail, {
            ...xx.details,
            afterWait: "true"
          }), null;
          Tx = Ex.PP
        }
        const px = await async function(xx, Ex) {
          const Hx = (0, cK.B)(xx) ? Eh(xx, Ex) : null;
          if (null === Hx || void 0 === Hx || !Hx.retries) return xx;
          console.warn(`${Ao} ${Hx.detail}: picking again in ${Cp} ms`), await new Promise((xx => {
            setTimeout(xx, Cp)
          }));
          const Kx = await (0, aB.Z)();
          if (!(0, cK.B)(Kx)) {
            var rx;
            (0, VK.reportNoBackendRetry)("reprobed", Hx.decline, Hx.detail, {
              ...Hx.details,
              backend: null !== (rx = null === Kx || void 0 === Kx ? void 0 : Kx.backend) && void 0 !== rx ? rx : "none"
            }), null !== Kx && (0, aB.S)(Kx.backend)
          }
          return Kx
        }(Tx, cx);
        if ((0, VK.setCrashBackend)((0, cK.B)(px) ? "unsupported" : null !== (Ex = null === px || void 0 === px ? void 0 : px.backend) && void 0 !== Ex ? Ex : "none"), (0, cK.B)(px)) return function(xx) {
          let {
            decline: Ex,
            detail: Hx,
            details: Kx,
            retries: rx
          } = xx;
          if (rx && (0, NE.o)()) return (0, VK.reportNoBackendRetry)("reload", Ex, Hx, Kx), void rh(`${Hx}, again after ${Cp} ms`);
          Np("browser", Ex, Hx, rx ? {
            ...Kx,
            afterReload: String(NE.D)
          } : Kx)
        }(Eh(px, cx)), null;
        if ((0, tr.q)("render")) try {
          const {
            startRenderDebug: xx
          } = await Promise.all([Hx.e(104), Hx.e(64)]).then((() => Hx(6972)));
          xx(px)
        } catch (UE) {
          console.warn("The render debug topic didn't load", UE)
        }
        if ((0, tr.q)("renderlite")) try {
          const {
            startRenderLite: xx
          } = await Promise.all([Hx.e(313), Hx.e(65)]).then((() => Hx(54392)));
          ET = xx(px)
        } catch (UE) {
          console.warn("The renderlite debug topic didn't load", UE)
        }
        if ((0, tr.q)("stall")) try {
          const {
            startStallDebug: xx
          } = await Hx.e(74).then((() => Hx(54395)));
          HT = xx()
        } catch (UE) {
          console.warn("The stall debug topic didn't load", UE)
        }
        if ((0, tr.q)("spawn")) try {
          const {
            SpawnDebug: xx
          } = await Hx.e(73).then((() => Hx(54404)));
          KT = new xx({
            position: xx => {
              const Ex = (0, sx.i)();
              return !(null === Ex || void 0 === Ex || !Ex.isCoreRunning) && Ex.api.readPosition(Ex.api.localId, xx)
            },
            chunkLoaded: (xx, Ex, Hx) => {
              var Kx, rx;
              return null !== (Kx = null === (rx = (0, sx.i)()) || void 0 === rx ? void 0 : rx.chunks.isLoaded(xx, Ex, Hx)) && void 0 !== Kx && Kx
            }
          })
        } catch (UE) {
          console.warn("The spawn debug topic didn't load", UE)
        }
        if ((0, tr.q)("playercount")) try {
          const {
            startPlayerCountDebug: xx
          } = await Promise.all([Hx.e(314), Hx.e(62)]).then((() => Hx(54408)));
          xx()
        } catch (UE) {
          console.warn("The playercount debug topic didn't load", UE)
        }
        if ((0, tr.q)("renderprobe")) try {
          const {
            startRenderProbe: xx
          } = await Hx.e(66).then((() => Hx(54413)));
          xx(px)
        } catch (UE) {
          console.warn("The renderprobe debug topic didn't load", UE)
        }
        if ("webgl" === (null === px || void 0 === px ? void 0 : px.backend) && DT && "address" !== NE.v.reason) {
          const xx = (0, dv.c)(px);
          null !== xx && (0, sE.h)(xx)
        }
        const Px = null !== (Kx = null === px || void 0 === px ? void 0 : px.backend) && void 0 !== Kx ? Kx : null;
        Mc.adapter = null !== (rx = null === px || void 0 === px ? void 0 : px.adapter) && void 0 !== rx ? rx : null, Mc.boundAtMs = null, Mc.indirectHangs = null, Mc.restoresSkipped = null;
        const Zx = !(0, cK.Ib)();
        null === px || (0, cK.P)(px.reason) || console.info(`${Ao} drawing with ${px.backend}: ${px.reason}`);
        const Yx = (0, aB.F)();
        qx("previews"), hf(!0), (0, sx.r)((xx => {
          try {
            null !== Px && (Wc = xx.startSkyFeed, oh(), function(xx) {
              var Ex, Hx;
              mc = xx.rasterText, Sc = xx.setTextLocalPlayer, xx.setTextLocalPlayer(null !== (Ex = null === (Hx = Yc) || void 0 === Hx ? void 0 : Hx.info.playerDbId) && void 0 !== Ex ? Ex : null), Lc = xx.drainTextRerasters, Oc = xx.loadTextIcons, xx.warmText((() => oT)), xx.textChanged(ec), oT && setTimeout(Oc, 0)
            }(xx), ic = xx.startShellAnalytics, Sh())
          } finally {
            IT || (rT = xx.followMenuPrefs({
              setSoundPrefs: Xp,
              setEnvPrefs: qp,
              setUiPrefs: Fp,
              setLookPrefs: gp
            }), vT = xx.watchTouchWalkKeys(sx.i))
          }
        })), (0, sx.l)(rf).catch((xx => {
          console.warn(`${Ao} the game code did not load: a join asks again`, xx)
        }));
        const Sx = (0, aB.n)(px);
        let dx, Gx;
        Sx.catch((() => {}));
        const ux = (0, WK.b)();
        "loading" === (0, JE.A)() && (Vx(), qx("load"));
        try {
          const xx = null === Px ? null : await (await mT()).pagePreviews().beginSession();
          dx = function(xx) {
              const Ex = null !== xx && void 0 !== xx ? xx : document.createElement("canvas");
              Ex.id = "wasm-game-canvas", (0, qB.m)();
              const Hx = (0, IH.d)(),
                Kx = (0, IH.f)(Hx);
              Ex.style.cssText = "position:absolute;top:0;left:0;display:block;touch-action:none;outline:none;background:#000", (0, XB.f)(Ex, Kx), (0, IH.c)(Ex, Hx), Ex.width = Kx.bufferWidth, Ex.height = Kx.bufferHeight;
              const rx = document.createElement("div");
              return rx.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;overflow:hidden", rx.append(Ex), Rp(rx, FT), XT = rx, document.body.append(rx), Ex
            }(xx), Gx = Vr(dx, ux, "webgl" === Px, null === xx && null === (0, aB.L)()), qT = {
              surface: Gx,
              backend: Px
            }, nT.watch(Gx, Nh), wT.watch(Gx, Nh),
            function(xx) {
              if (oP.has(xx)) return;
              oP.add(xx), xx.addEventListener("webglcontextlost", (() => {
                var Ex, Hx;
                if ((null === (Ex = qT) || void 0 === Ex ? void 0 : Ex.surface) !== xx) return;
                const Kx = null !== Tc && Lh(),
                  rx = null === (Hx = window.bloxdRenderDebug) || void 0 === Hx ? void 0 : Hx.vaos;
                setTimeout((() => {
                  var xx, Ex, Hx, vx, Bx;
                  null === (xx = ET) || void 0 === xx || xx.glContextLost(Kx, rx, null !== (Ex = null !== (Hx = !1 === (null === (vx = xf) || void 0 === vx ? void 0 : vx.isStopped) ? xf.addDistanceInUse() : null) && void 0 !== Hx ? Hx : null === (Bx = BP()) || void 0 === Bx ? void 0 : Bx.horizontal) && void 0 !== Ex ? Ex : null)
                }), 0)
              }))
            }(Gx)
        } catch (kE) {
          return yx("fetch"), await RP({
            site: Do,
            error: kE
          }, (() => {
            (0, VK.showUnsupported)((0, qE.s)("fetch"), NB.h.fetch, `the previews did not load: ${String(kE)}`)
          })), null
        }
        let ax;
        Vx(), qx("loading" === (0, JE.A)() ? "load" : "build");
        try {
          ax = await Sx
        } catch (kE) {
          return yx("fetch"), await RP({
            site: Do,
            error: kE
          }, (() => {
            (0, VK.showUnsupported)((0, qE.s)("fetch"), NB.h.fetch, `the ${null!==Px&&void 0!==Px?Px:"client"} build did not load: ${String(kE)}`)
          })), null
        }
        const Rx = (0, aB.i)(),
          bx = !Rx && !0 !== mx.m.getItem(bo),
          Xx = !Rx && "loading" === (0, JE.A)();
        qx("load"), await (0, RB.c)(ax, {
          reloadFailedDownload: bx
        }), Xx && !(0, JE.V)() && await (0, RB.c)(ax, {
          reloadFailedDownload: bx
        });
        let Ix = !1,
          lx = !1;
        const Ux = (0, JE.q)();
        if (!(0, JE.V)() && ("compile" === Ux || "instantiate" === Ux) && (0, JE.Q)()) {
          const xx = (0, JE.j)();
          console.warn(`${Ao} the wasm client did not ${Ux} here (${xx}): loading it again`);
          const Ex = await async function(xx) {
            let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : tB,
              Hx = !1,
              Kx = 0;
            for (const rx of Ex) {
              if (!xx.retryable()) break;
              if (xx.outOfMemory() && (Hx = !0, "spent" === xx.stepDownMemory())) return {
                recovered: !1,
                tries: Kx,
                outOfMemory: Hx,
                spent: !0
              };
              if (await xx.sleep(rx), Kx++, await xx.retry()) return {
                recovered: !0,
                tries: Kx,
                outOfMemory: Hx,
                spent: !1
              }
            }
            return Hx ||= xx.outOfMemory(), {
              recovered: !1,
              tries: Kx,
              outOfMemory: Hx,
              spent: !1
            }
          }({
            sleep: xx => (0, cH.e)(xx),
            outOfMemory: () => (0, CH.d)((0, JE.p)()),
            retryable: JE.Q,
            stepDownMemory: () => "instantiate" !== (0, JE.q)() || !vh() || (0, FK.t)() ? "none" : "halve" === (0, FK.r)() ? "halved" : "spent",
            retry: RB.f
          });
          Ix = Ex.outOfMemory, lx = Ex.spent;
          const {
            tries: Hx,
            recovered: Kx
          } = Ex, rx = Kx ? xx : (0, JE.j)();
          (0, VK.reportLoadRecovery)({
            step: "load",
            stage: Ux,
            oom: Ix,
            outcome: Kx ? "recovered" : "gaveUp",
            tries: Hx,
            detail: rx
          })
        }
        tx ??= performance.now();
        const kx = vf;
        if (!(0, JE.V)()) {
          (0, JE.S)() && "compile" !== Ux && "instantiate" !== Ux && mx.m.setItem(bo, !0);
          const xx = (0, JE.q)();
          if (yx("instantiate" === xx || null === xx ? `instantiate_${gx((0,JE.p)())}` : xx), "call" === xx) HP({
            site: hK.s,
            error: (0, JE.p)(),
            header: null
          }, kx);
          else {
            const Ex = null !== xx && void 0 !== xx ? xx : "instantiate",
              Hx = () => {
                (0, VK.showUnsupported)((0, qE.s)(Ex), NB.h[Ex], (0, JE.j)())
              },
              Kx = "compile" === Ux || "instantiate" === Ux ? Ux : xx;
            if ("compile" === Kx || "instantiate" === Kx) {
              const xx = Ix || (0, CH.d)((0, JE.p)());
              if (DT && (xx && vh() ? !lx && "spent" !== (0, FK.r)(Date.now(), !0) : (0, NE.o)())) {
                const Ex = (0, JE.j)();
                return (0, VK.reportLoadReload)((0, qE.s)(Kx), NB.h[Kx], Ex), rh(`the wasm client ${xx?"ran out of memory to":"did not"} ${Kx} here (${Ex})`), null
              }(0, VK.showUnsupported)(xx ? "memory" : (0, qE.s)(Kx), NB.h[Kx], (0, JE.j)())
            } else if ("fetch" === Ex) {
              const xx = [ax.url().href, iE.e.url().href];
              await RP({
                site: Do,
                error: (0, JE.j)(),
                urls: xx
              }, (() => {
                Hx()
              }))
            } else Hx()
          }
          return null
        }
        0 === JT && (0, mE.M)(ax.url()) && (0, VK.reportUnstreamedCoreLoad)();
        const Mx = (0, JE.D)();
        let ex, Lx = kx;
        qx("core");
        try {
          Lx = {
            ...kx,
            wasm: Mx.Fh()
          };
          const {
            Lh: xx
          } = ax.bindings, Ex = xx.eW();
          if (Ex !== iH.B) return yx("core_other"), HP({
            site: hK.b,
            error: `core ABI ${Ex}, page ABI ${iH.B}`,
            header: null
          }, Lx), null;
          const [Hx, Kx] = (0, iH.He)();
          ex = new xx(Hx, Kx), yT = ex
        } catch (kE) {
          return yx(`core_${gx(kE)}`), HP({
            site: hK.b,
            error: kE,
            header: null
          }, Lx), null
        }
        yx("ok"), vf = Lx, Bf = ax.bindings;
        const Ox = new hK.f(ex, JE.t, {
          onCrash: xx => {
            var Ex;
            null === (Ex = ET) || void 0 === Ex || Ex.crashed(xx),
              function(xx, Ex, Hx, Kx) {
                if ("webgpu" !== Ex || (0, aB.e)()) return !1;
                const rx = function(xx) {
                  if (xx.site === hK.d && (0, cK.G)(xx.error)) return "frames_refused";
                  return xx.site === Qo && (0, cK.H)(xx.error) ? "start_failed" : null
                }(xx);
                if (null === rx) return !1;
                if (null !== (0, cK.zb)(rx, Kx, (0, pK.b)(xx.error))) return (0, VK.countRenderLost)(rx, xx.error, Mc), !1;
                return YH.G.reloaded(null, !1), (0, VK.reportRenderReload)("webgpu", "start_failed" === rx ? 0 : 1, Hx, {
                  cause: rx,
                  error: xx.error,
                  context: Mc,
                  session: fP(null)
                }), Ah(), !0
              }(xx, Px, Lx, Zx) || HP(xx, Lx)
          },
          onNetEvent: ah,
          onReconnectGrace: Wp,
          onJoinPreloadEnded: Op,
          onCoreErrors: (xx, Ex) => {
            var Hx, Kx;
            xx.some((xx => {
              let {
                code: Ex
              } = xx;
              return Ex === iH.J.RenderDeviceLost
            })) && ((0, aB.y)(), (0, SH.i)(), AT.deviceLost(), "webgpu" === Px && ((0, pK.d)(Jc), YH.G.lost())), null === (Hx = ET) || void 0 === Hx || Hx.coreErrors(xx);
            const rx = () => {
              (0, VK.reportCoreErrors)(xx, Ex, Lx, ((xx, Ex) => {
                var Hx, Kx, rx;
                return xx === iH.J.EnvUnknownSky ? (0, VK.unknownSkyWords)(xH.d.get("skyBox")) : xx === iH.J.RenderDeviceLost ? (0, VK.deviceLossWords)(Ex, Mc.boundAtMs) : (0, qH.u)(null === (Hx = Jc) || void 0 === Hx ? void 0 : Hx.iW(xx, Ex), null !== (Kx = null === (rx = yf) || void 0 === rx ? void 0 : rx.implInJoinedGame()) && void 0 !== Kx ? Kx : null)
              }))
            };
            xx.some((xx => {
              let {
                code: Ex
              } = xx;
              return Ex === iH.J.EnvUnknownSky
            })) ? queueMicrotask(rx) : rx(), null === (Kx = yf) || void 0 === Kx || Kx.coreErrors(xx)
          },
          onRenderReload: (xx, Ex, Hx) => {
            ! function(xx, Ex, Hx, Kx, rx, vx) {
              var Bx;
              if ((0, aB.e)()) return;
              const ox = Ex === iH.gd.WEBGPU,
                fx = Kx === iH.gd.PIPELINE_FAILED ? "pipeline_failed" : "lost",
                cx = Kx === iH.gd.RESTORE_LOST,
                Tx = ox && (0, YH.p)(Mc.adapter, Hx, "lost" === fx, cx),
                px = (0, pK.f)(Jc);
              null === (Bx = ET) || void 0 === Bx || Bx.reload(ox, Hx, fx, null === px || void 0 === px ? void 0 : px.message);
              const Px = ox ? (0, cK.zb)(fx, rx, px) : null;
              if (null !== Px) {
                (0, VK.countRenderLost)(fx, px, Mc);
                const Ex = void 0 === px ? "" : ` (${px.message})`;
                return void xx.crash(VK.RENDER_RELOAD_SITE, new Error(`${(0,VK.renderReloadMessage)("webgpu",fx,Hx)} and ${Px}${Ex}`))
              }
              const Zx = ox ? "webgpu" : "webgl1" === vx ? "webgl1" : "webgl";
              "lost" === fx && (0, aB.y)();
              if (!ox) {
                if (nT.gaveUp(), !(0, NE.o)()) {
                  (0, VK.countRenderLost)(fx, px, Mc);
                  const Ex = void 0 === px ? "" : ` (${px.message})`;
                  return void xx.crash(VK.RENDER_RELOAD_SITE, new VK.GraphicsLostError(`${(0,VK.renderReloadMessage)(Zx,fx,Hx)} and ${NE.i}${Ex}`))
                }
                console.warn(`${Ao} the GL render device's recovery gave up: the tab reloads once more onto the wasm client`)
              }(0, VK.reportRenderReload)(Zx, Hx, vf, {
                from: "game",
                cause: fx,
                restoreLost: cx,
                adapterRemembered: Tx,
                error: px,
                context: Mc,
                session: fP(xx.sunShadowsHeld())
              }), (0, aB.r)();
              const jx = (0, hx.f)();
              let Yx = !1;
              const Sx = () => {
                Yx || (Yx = !0, ox && "lost" !== fx ? Ah() : wT.reload(Ah, ox))
              };
              let dx = null;
              const Gx = (0, hx.o)((() => {
                null !== dx && clearTimeout(dx), jx ? setTimeout(Sx, th) : Sx()
              }));
              !Yx && jx && (dx = setTimeout((() => {
                Gx(), Sx()
              }), Rh))
            }(Ox, xx, Ex, Hx, Zx, Px)
          },
          onEnvEvent: xx => {
            var Ex;
            xx.kind === iH.bb.SkyImages ? null === (Ex = qf) || void 0 === Ex || Ex.onEvent(xx.payload) : xx.kind === iH.bb.EnvLighting && (gf = 1 === xx.payload[0])
          },
          onImages: xx => {
            var Ex;
            null === (Ex = Vf) || void 0 === Ex || Ex.onEvent(xx)
          },
          onModelRequest: xx => {
            var Ex;
            null === (Ex = Df) || void 0 === Ex || Ex.request(xx)
          },
          onModelTaken: (xx, Ex) => {
            var Hx;
            null === (Hx = Df) || void 0 === Hx || Hx.taken(xx, Ex)
          },
          onTerrainTexturesWanted: () => {
            queueMicrotask((() => {
              ! function(xx, Ex) {
                const Hx = Kf;
                if (null === Hx || xx.isStopped) return;
                Hx.restore((xx => {
                  (0, VK.reportTerrainTextureFailure)(xx, Ex)
                })).then((Ex => {
                  !1 !== Ex || xx.isStopped ? !0 === Ex && console.info(`${Ao} terrain textures handed over again after the renderer lost them`) : console.warn(`${Ao} the terrain textures couldn't be handed over again: the terrain draws blank`)
                }))
              }(Ox, Lx)
            }))
          },
          onKeepAlive: xx => {
            const Ex = null === Tc ? void 0 : pc.get(Tc);
            void 0 !== Ex && Qv(Ex, xx)
          },
          onSends: () => {
            ! function(xx) {
              const Ex = performance.now();
              if (xx.forEachNetOut(ih), mh(xx), (0, hK.F)(xx, {
                  worldgen: Sf,
                  mesh: af
                }), null !== sc) try {
                sc.sendsWent(xx, Ex, performance.now())
              } catch (kE) {
                uh(kE)
              }
            }(Ox)
          }
        }, "webgpu" === Px);
        if (xf = Ox, null === (vx = VH.wasmNetReady) || void 0 === vx || vx.call(VH, (() => Ox.isStopped ? 0 : Ox.netKeptFrames)), null !== xx) {
          Ox.setAntiCheatProbes(jo(JE.t, xx.checks)), xx.watchHeld(So.CoreFrame, (() => Ox.frame)), xx.watchHeld(So.GlueFrame, (() => ex.frame));
          const Ex = function(xx, Ex) {
            const Hx = new Yo(Ex);
            let Kx = !1;
            Hx.zp(xx.zp());
            const rx = (0, Av.ab)((() => {
              Hx.zp(xx.zp())
            }), Go);
            let vx = 6 * (0, Av.V)() | 0;
            const Bx = () => {
              ++vx < 6 || (vx = 0, xx.checks.stackCheck() && (Kx = !0))
            };
            (0, fo.g)(Bx);
            const ox = () => {
              const Ex = xx.checkPadCall();
              0 !== Ex && Hx.setFlags(Ex)
            };
            return (0, oo.g)(ox), {
              onSend: Bx,
              beforeFrame: () => {
                Kx && Hx.originStackHit() && (Kx = !1)
              },
              onEvent: Ex => {
                const Kx = xx.checkEvent(Ex);
                Hx.value(iH.h.ProbeUsedProp, xx.usedProp()), 0 !== Kx && Hx.setFlags(Kx)
              },
              stop: () => {
                (0, Av.eb)(rx), (0, fo.d)(Bx), (0, oo.f)(ox)
              }
            }
          }(xx, ((xx, Ex, Hx) => {
            let Kx = !1;
            return ZP(Ox, (() => {
              Kx = Ox.rings.input.writeRecord(iH.Bb.AntiCheat, xx, Ex, Hx, 0)
            })), Kx
          }));
          Ox.isStopped ? Ex.stop() : nf = Ex
        }
        Lo = (xx, Ex, Hx) => Ox.rings.cmd.writeCmd(xx, Ex, Hx), Oo = xx => Ox.rings.cmd.growForCmd(xx), Kc = !1, oh(), (0, sx.v)(Ox, {
          core: ex,
          memory: JE.t,
          staleOr: (xx, Ex, Hx, Kx) => RP({
            site: xx,
            error: Ex
          }, Hx, Kx),
          reportReplayFault: (xx, Ex) => {
            (0, VK.reportReplayFault)(xx, Ex, vf)
          },
          reportCameraFault: xx => {
            (0, VK.reportCameraDirectorFault)(xx, vf)
          },
          audio: rf,
          options: xH.d,
          onNetEvent: ah,
          sessionInfo: xx => {
            var Ex;
            return (null === (Ex = Yc) || void 0 === Ex ? void 0 : Ex.conn) === xx ? Yc.info : null
          },
          onEventOverflow: Sp,
          replayShaderPack: xx => {
            var Ex;
            null === (Ex = yf) || void 0 === Ex || Ex.replay(xx)
          },
          hasPackModel: xx => {
            var Ex, Hx;
            return null !== (null !== (Ex = null === (Hx = fh()) || void 0 === Hx ? void 0 : Hx.modelUrl(xx)) && void 0 !== Ex ? Ex : null)
          },
          connectionSuspended: () => {
            var xx, Ex;
            return null !== (xx = null === (Ex = Gc) || void 0 === Ex ? void 0 : Ex.resume.isResuming()) && void 0 !== xx && xx
          },
          beforeWrite: () => (!Cf && Ox.rings.net.cursor > 0 && nh(Ox, !1, "all"), !Ox.isStopped),
          beforeOp: () => (!Cf && Ox.netWrittenSinceFrame > 0 && nh(Ox, !1, "budget"), !Ox.isStopped)
        }), (0, Cx.L)({
          lockPointer: () => {
            if (!Jr(dx)) return !1;
            try {
              Promise.resolve(dx.requestPointerLock()).catch((() => {}))
            } catch {
              return !1
            }
            return !0
          },
          unlockPointer: () => {
            (0, XE.c)()
          },
          leaveGame: () => {
            Yp()
          },
          canvas: () => dx
        }), wf = (0, Cx.z)((() => {
          var xx;
          const Ex = (0, sx.i)();
          null === (xx = (0, sx.p)()) || void 0 === xx || xx.followCursorAim(!0 === (null === Ex || void 0 === Ex ? void 0 : Ex.isSessionLive) ? Ex : null)
        })), oc && Ox.setUiPrefs(oc);
        fc && Ox.setEnvPrefs(fc);
        cc && Ox.setLookPrefs(cc);
        const Wx = wB ? DB(wB.preventMovement) : null;
        Wx && wp(Wx);
        const ix = (0, FK.n)(),
          zx = (0, FK.f)(Ox, ix);
        bf = ix.basis, (0, iK.g)((0, kK.b)(null === zx ? null : (0, DK.m)(zx), (0, kK.i)())), Af = zx;
        const Nx = OE();
        let xE = 1 / 0,
          EE = !0,
          HE = ix.shedFootprintBytes;
        const KE = new Mv.d(Nx, (() => ex.ZP()), (xx => {
          Ox.crash(hK.m, xx)
        }));
        Rf = KE, tf = KE, (0, JK.l)(pP), null !== zx && KE.setCeiling(Math.min((0, Mv.j)(zx), xE, (0, FK.o)()));
        if (EE) {
          KE.setShed((xx => {
            const Ex = Ox.shedMemory("joinReserve" !== xx && "gcPressure" !== xx);
            return null !== Ex && (null === Af || Ex < Af) && (Af = Ex, (0, iK.g)((0, kK.b)((0, DK.m)(Ex), (0, kK.i)()))), Ex
          }), ((xx, Ex, Hx) => {
            1 === Ex ? (0, VK.reportMemoryShed)(xx, Hx, vf) : console.warn(`${Ao} wasm memory: shed again (${xx}): shed ${Ex}`, Hx.wasmMemoryShed)
          }), (() => Ox.addDistanceInUse()));
          const xx = (0, cK.ib)(Mx),
            Ex = new JB.b(HE, {
              storedChunks: () => ex.Cz(),
              gpuBytes: () => {
                var Ex;
                return null !== (Ex = null === xx || void 0 === xx ? void 0 : xx.oN()) && void 0 !== Ex ? Ex : 0
              },
              jsHeapBytes: JB.i,
              jsHeapFloorBytes: (0, JB.f)((0, LK.c)())
            });
          KE.setFootprint(Ex),
            function(xx) {
              vB = xx, BB = null
            }({
              footprint: () => {
                var xx, Hx;
                return null !== (xx = null === (Hx = Ex.last()) || void 0 === Hx ? void 0 : Hx.totalBytes) && void 0 !== xx ? xx : null
              },
              sheds: () => KE.shedCount
            }), (0, OK.h)("wasm", KE, xP)
        }
        window.addEventListener("pagehide", PP), document.addEventListener("visibilitychange", qh), window.addEventListener("pagehide", gh), window.addEventListener("pagehide", bh), window.addEventListener("pagehide", Qh), !1;
        const [rE, vE] = (0, yK.g)(), BE = fB();
        BT = (0, kK.k)((xx => {
          const Ex = (0, kK.q)(xx, (0, kK.i)());
          BE.setTarget(Ex);
          const Hx = (0, KB.f)(Ex, BE.distanceCeiling());
          return Ox.setChunkAddDistance(Hx.horizontal, Hx.vertical)
        }), {
          horizontal: rE,
          vertical: vE
        }), Ox.setAmbientOcclusion(!0 !== mx.j.getItem("disableAmbientOcclusion")), Ox.setPoseLod(!0 !== mx.j.getItem(Jx.T)), Ox.setReleaseHiddenDayNight(function(xx, Ex) {
          return "ios" === xx || "rust_webgl1" === Ex
        }((0, eK.pageOperatingSystem)(), (0, aB.G)())), Ox.setDebugLog(iH.R.Look, !0), Ox.setDebugLog(iH.R.CameraSet, !0), (0, mB.startLookDebug)("wasm", {
          look: () => Ox.takeDebugLog(iH.R.Look),
          cameraSets: () => Ox.takeDebugLog(iH.R.CameraSet)
        }), (0, tr.q)("remesh") && (Ox.setDebugLog(iH.R.Remesh, !0), oE = () => Ox.takeDebugLog(iH.R.Remesh), zB = new iB((0, LB.g)(), oE));
        var oE;
        const fE = function(xx, Ex, Hx, Kx) {
          const rx = new fv,
            vx = xx => mx.j.getItem(xx);
          rx.sync(vx, Ex), (0, GH.R)();
          const Bx = (0, fx.p)("customBindingsChanged", (() => {
            rx.sync(vx, Ex)
          }));
          (0, Kr.k)(Ex);
          const ox = new Set,
            cx = (0, Cx.z)((() => {
              var xx;
              ox.size > 0 && hv() && !0 === (null === (xx = (0, sx.i)()) || void 0 === xx ? void 0 : xx.localPlayerAlive()) && fx.l.ap("usedKeyboard")
            })),
            Tx = sr.c.heldSizer((() => (0, IH.l)(xx))),
            px = Nr(xx, Ex, {
              prevents: xx => rx.prevents(xx) && !(0, rr.G)(),
              keyPressed: xx => {
                rx.moves(xx) && (ox.add(xx), hv() ? fx.l.ap("usedKeyboard") : Er.g && (0, aE.h)(aE.d.get("gameState")) && !(0, rr.u)() && fx.l.ap(jx.I))
              },
              keyReleased: xx => {
                ox.delete(xx)
              },
              keysReleased: () => {
                ox.clear()
              },
              resized: () => {
                Tv.k.measure(xx.getBoundingClientRect()), (0, xv.m)()
              },
              sizeCanvas: Tx,
              watchRenderScale: Ex => {
                const Hx = (0, IH.n)(xx, Ex),
                  Kx = sr.c.onRelease(Ex),
                  rx = Cr.e.onRelease(Ex);
                return () => {
                  Hx(), Kx(), rx()
                }
              },
              coverHeld: () => Cr.e.isHeld(),
              touchStarting: () => {
                Tv.k.measure(xx.getBoundingClientRect())
              },
              viewShown: Hx,
              touchUiShown: () => aE.d.get("isTouchScreen"),
              ctrlCombosAreGames: hv,
              inspect: (xx, Ex, Hx) => {
                rx.checks(Ex, Hx) && Kx(xx)
              },
              canLock: () => Jr(xx)
            }),
            hx = (0, aK.d)(Ex);
          return () => {
            Bx(), cx(), (0, Kr.k)(null), hx(), px()
          }
        }(dx, ((xx, Ex, Hx, Kx, rx) => {
          ZP(Ox, (() => {
            Ox.rings.input.writeRecord(xx, Ex, Hx, Kx, rx)
          })), !sf && (0, Sv.f)(xx, rx) && (0, Sv.b)((() => {
            xf !== Ox || IT || Ox.isStopped || !Oh() || nh(Ox, !1, "budget", !1)
          }))
        }), (() => FT), (xx => {
          var Ex;
          null === (Ex = nf) || void 0 === Ex || Ex.onEvent(xx)
        }));
        if (Ox.isStopped) return fE(), null;
        Yf = fE;
        const cE = () => !Ox.isStopped && !VT;
        if (Ox.isStopped) return null;
        UT = (0, JE.$)((() => {
          "call" === (0, JE.q)() && Ox.crash(hK.s, (0, JE.p)())
        }));
        const TE = (0, hK.G)(Ox.rings.worker, (() => {
          nh(Ox, !1, document.hidden ? "all" : "budget")
        }));
        Sf = function(xx, Ex, Hx) {
          return jP().then((xx => {
            let {
              prefetchWorldgenWorker: Ex
            } = xx;
            Ex()
          }), (() => {})), new Ko({
            module: (0, JE.w)(),
            decodeSettings: xx => {
              const Ex = (0, sx.p)();
              if (null === Ex) throw new Error("no game code to decode the world-gen seed with");
              return Ex.decodeMapSettings(xx)
            },
            loadWorker: YP,
            onMapWithoutWorldgen: () => {
              SP((xx => {
                let {
                  stopWorldgenWorkerPrefetch: Ex
                } = xx;
                Ex()
              }))
            },
            onLoadFailed: xx => {
              (0, VK.reportWorldgenLoadFailure)(xx, vf)
            },
            onWorkerLost: (xx, Ex) => {
              !async function(xx, Ex, Hx) {
                const Kx = xx === xo || xx.startsWith(Eo);
                if (!Kx || Ex) return void Hx.Dp(Kx);
                const rx = () => {
                  Hx.Dp(!0)
                };
                let vx;
                try {
                  vx = await Hx.scriptUrl()
                } catch {
                  return void rx()
                }
                await Hx.staleOr({
                  site: hK.z,
                  error: new Error(`a world-gen worker's load failed (${xx}): ${vx}`),
                  urls: [vx]
                }, rx)
              }(xx, Ex, {
                scriptUrl: async () => {
                  const {
                    worldgenWorkerScriptUrl: xx
                  } = await jP();
                  return xx()
                },
                staleOr: (xx, Ex) => RP(xx, Ex, {
                  stillWanted: Hx
                }),
                Dp: Ex => {
                  (0, VK.reportWorldgenWorkerLost)(xx, Ex, vf, {
                    build: (0, av.k)(),
                    ageMs: (0, MK.I)()
                  })
                }
              })
            },
            onStartTimeout: xx => {
              (0, VK.reportWorkerStartTimeout)(hK.z, xx, vf)
            },
            onGaveUp: xx => {
              (0, VK.reportWorldgenGaveUp)(xx, vf)
            },
            onMemoryStats: xx => {
              var Ex;
              null === (Ex = Rf) || void 0 === Ex || Ex.noteWorldgen(xx)
            },
            onMemoryGone: () => {
              var xx;
              null === (xx = Rf) || void 0 === xx || xx.worldgenGone()
            },
            write: (Hx, Kx, rx, vx, Bx) => {
              ZP(xx, (() => {
                xx.rings.worker.writeWorkerRecord(Hx, Kx, rx, 0, vx, Bx) || xx.crash(hK.z, `a world-gen record of kind ${Kx} did not fit the worker-in ring`)
              })), Ex()
            }
          })
        }(Ox, TE, cE), af = function(xx, Ex) {
          return new yv({
            module: (0, JE.w)(),
            loadWorkers: async () => {
              const [{
                createMeshWorker: xx
              }, Ex] = await Promise.all([Hx.e(55).then((() => Hx(54461))), Promise.resolve().then((() => Hx(113))).then((xx => {
                let {
                  isMobile: Ex
                } = xx;
                return Ex()
              }), (() => !1))]);
              return {
                create: xx,
                count: (0, pH.e)(Ex),
                maxKeptLightStates: Ex || (0, TH.l)() ? 1 : void 0
              }
            },
            write: (Hx, Kx, rx, vx, Bx, ox) => {
              (0, xv.l)(), ZP(xx, (() => {
                xx.rings.worker.writeWorkerRecord(Hx, Kx, rx, vx, Bx, ox) || xx.crash(hK.o, `a meshing record of kind ${Kx} did not fit the worker-in ring`)
              })), Ex()
            },
            onWorkerLost: xx => {
              (0, VK.reportWorkerLost)(hK.o, xx, vf)
            },
            onLightFault: (xx, Ex) => {
              (0, VK.reportLightFault)(xx, Ex, vf)
            },
            onStartTimeout: xx => {
              (0, VK.reportWorkerStartTimeout)(hK.o, xx, vf)
            },
            onMemoryStats: (xx, Ex) => {
              var Hx;
              null === (Hx = Rf) || void 0 === Hx || Hx.noteMeshWorker(xx, Ex)
            },
            onMemoryGone: xx => {
              var Ex;
              null === (Ex = Rf) || void 0 === Ex || Ex.meshWorkerGone(xx)
            },
            fail: (Ex, Hx) => {
              const Kx = () => {
                xx.crash(hK.o, void 0 === Hx ? Ex : new Error(Ex, {
                  cause: Hx
                }))
              };
              void 0 !== Hx ? RP({
                site: hK.o,
                error: Hx
              }, Kx) : Kx()
            }
          })
        }(Ox, TE), Gp();
        const pE = (0, HB.o)(oH.clientSideServerUrls.staticUrl, {
            onTableFailed: xx => {
              RP({
                site: VK.MODEL_FEED_SITE,
                error: xx
              }, (() => {}), {
                stillWanted: cE
              })
            },
            packUrl: xx => {
              var Ex, Hx;
              return null !== (Ex = null === (Hx = fh()) || void 0 === Hx ? void 0 : Hx.modelUrl(xx)) && void 0 !== Ex ? Ex : null
            }
          }),
          hE = function(xx, Ex, Hx) {
            const Kx = Hx => {
              var Kx, rx;
              return null !== (Kx = null === (rx = Ex()) || void 0 === rx ? void 0 : rx.drawnUrl(Hx)) && void 0 !== Kx ? Kx : xx.url(Hx)
            };
            return (0, xB.m)((0, ev.n)(Kx), Hx)
          }(pE, (() => Df), fh),
          PE = BE.sessionPace(),
          ZE = new ev.f(hE, (xx => {
            console.warn(`${Ao} image ${xx.key.kind}:${xx.key.index}:${xx.key.word} failed`, xx.error)
          }), {
            pace: PE
          });
        Vf = ZE, If = new Nv(Ox, hE, ((xx, Ex) => {
          void 0 === Ex ? console.warn(`${Ao} ${xx}`) : Th(xx, Ex)
        }));
        const jE = new sv.k(pE, function(xx, Ex) {
          let Kx = !1,
            rx = null,
            vx = null;
          const Bx = {
              onUnavailable: (Hx, Kx) => {
                vx ??= RP({
                  site: VK.MODEL_POOL_SITE,
                  error: Hx,
                  urls: Kx
                }, (() => {
                  (0, VK.reportModelPoolFailure)(Hx, xx)
                }), {
                  stillWanted: Ex
                })
              },
              onWorkerLost: Ex => {
                (0, VK.reportWorkerLost)(VK.MODEL_POOL_SITE, Ex, xx)
              },
              onModuleRetry: (Ex, Hx) => {
                (0, VK.reportModelsModuleRetry)(Ex, Hx, xx)
              }
            },
            ox = Hx.e(57).then((() => Hx(54464))).then((xx => {
              let {
                pageModelPool: Ex
              } = xx;
              if (Kx) return null;
              const Hx = Ex(Bx);
              return rx = Hx.unlisten, Ff = Hx.pool, Gp(), Hx.pool
            }), (xx => (Kx || Bx.onUnavailable(xx, void 0), null)));
          return Xf = () => {
            var xx;
            Kx = !0, null === (xx = rx) || void 0 === xx || xx(), Ff = null
          }, (xx, Ex) => ox.then((Hx => {
            var Kx;
            return null !== (Kx = null === Hx || void 0 === Hx ? void 0 : Hx.build(xx, Ex)) && void 0 !== Kx ? Kx : (0, cB.t)(xx, "the model workers did not load")
          })).then((xx => null !== vx && (0, cB.l)(xx) ? vx.then((() => xx)) : xx))
        }(Lx, cE), (xx => {
          xx.startup ? (Ch(), RP({
            site: VK.MODEL_FEED_SITE,
            error: xx.error,
            urls: "" === xx.url ? void 0 : [xx.url]
          }, (() => {
            (0, VK.reportModelFailure)(xx, Lx)
          }))) : (0, VK.reportModelFailure)(xx, Lx)
        }), {
          pace: PE,
          onWritten: (xx, Ex) => {
            ZE.glbWritten(xx, Ex)
          },
          onTaken: (xx, Ex) => {
            ZE.glbTaken(xx, Ex)
          },
          onPackFileFailed: (xx, Ex) => {
            console.warn(`${Ao} the texture pack's model file ${xx} failed: the shipped one loads`, Ex)
          }
        });
        Df = jE;
        const YE = new Wv.f(Ox);
        Kf = YE, YE.swap((xx => {
          const Ex = () => {
            (0, VK.reportTerrainTextureFailure)(xx, Lx)
          };
          if (oT) return void Ex();
          const Hx = () => !oT,
            Kx = null === xx.url ? void 0 : [xx.url];
          RP({
            site: hK.y,
            error: xx.error,
            urls: Kx
          }, Ex, {
            stillWanted: Hx
          })
        })).then((xx => {
          null !== xx && (xx || Ox.isStopped || console.warn(`${Ao} the core refused the terrain textures: terrain draws untextured`), Jf(Ox))
        }));
        const SE = new OH(Ox, ((xx, Ex) => {
          console.warn(`${Ao} ${xx}`, ...void 0 === Ex ? [] : [Ex])
        }));
        SE.feed(), null !== Px && function(xx, Ex, Kx, rx, vx, Bx) {
          let ox = null,
            cx = null,
            Tx = !1;
          const px = {
            textures: null,
            stop: () => {
              var xx, Ex;
              Tx = !0, null === (xx = cx) || void 0 === xx || xx(), null === (Ex = ox) || void 0 === Ex || Ex(), EB.b.setSettled(null), null !== Bf && sT.clear(Bf)
            }
          };
          Hf = px, cx = ph().follow((cx => {
            null !== cx && Promise.all([Hx.e(272), Hx.e(60)]).then((() => Hx(54422))).then((Hx => {
              let {
                PackTextures: hx
              } = Hx;
              if (Tx || xx.isStopped) return;
              const Px = new hx({
                feed: cx,
                terrain: Ex,
                backend: Kx,
                stopped: () => xx.isStopped,
                landed: () => {
                  Jf(xx)
                },
                packSwapped: () => {
                  (0, xB.i)(rx), Bx.feed((() => async function(xx) {
                    const Ex = null === xx ? null : await xx.averageColours;
                    return null === Ex ? WH() : LH(Ex)
                  }(Px.assets))), (0, Cv.l)(Px.files()), vx.refresh().then((xx => {
                    null !== xx && console.info(`${Ao} texture pack models: ${xx.resent} of ${xx.delivered} files written again, ${xx.refetched} refetched`)
                  }))
                },
                settled: (xx, Ex, Hx) => {
                  var Kx;
                  (EB.b.setSettled({
                    state: xx,
                    files: Ex
                  }), function(xx, Ex, Hx) {
                    const Kx = null === xx.gameSource && (0, IK.g)(xx.pack);
                    if (null === Ex) return;
                    const rx = (0, gK.g)(Ex.error),
                      vx = Kx ? "settings" : Ex.source;
                    fx.l.ap(gK.d, {
                      failure: rx,
                      source: vx,
                      pack: lK(xx)
                    }), (0, VK.reportTexturePackKeptOut)(vx, rx, Ex.error, Hx)
                  }(xx, Hx, vf), null === Hx) && function(xx) {
                    const Ex = Bf;
                    null !== Ex && sT.apply(Ex, xx).then((Ex => {
                      Ex && xx && console.info(`${Ao} the texture pack's animations are in (${Object.keys(xx).length} files)`)
                    }))
                  }(null === (Kx = xx.pack) || void 0 === Kx ? void 0 : Kx.animations)
                },
                settling: () => {
                  EB.b.setSettled(null)
                },
                warn: Th,
                maxTextureSize: () => Promise.resolve((0, cK.Mb)(document.createElement("canvas")))
              });
              px.textures = Px, ox = Px.start()
            }), (xx => {
              console.warn(`${Ao} the texture pack's terrain didn't load: the built atlas stays`, xx)
            }))
          }))
        }(Ox, YE, Px, ZE, jE, SE);
        const dE = () => {
            Ox.setTextureLayers("")
          },
          RE = xx => {
            (BH ??= Hx.e(75).then((() => Hx(54473))).then((xx => {
              let {
                TEXTURE_NAMES: Ex
              } = xx;
              return Ex
            }), (xx => {
              throw BH = null, xx
            })), BH).then((xx => {
              Ox.setTextureLayers(xx) || Ox.isStopped || (console.warn(`${Ao} the core refused the texture names: textured Boxes draw textureNotFound`), dE())
            }), (Ex => {
              if (Ox.isStopped) return;
              const [Hx, ...Kx] = xx;
              void 0 === Hx ? RP({
                site: VK.TEXTURE_NAMES_SITE,
                error: Ex
              }, (() => {
                console.warn(`${Ao} the texture names didn't load, so textured Boxes draw textureNotFound`, Ex), dE()
              }), {
                stillWanted: cE
              }) : setTimeout((() => {
                RE(Kx)
              }), Hx)
            }))
          };
        if (RE(Jo), null !== Px && !await async function(xx, Ex, Hx, Kx, rx, vx) {
            var Bx;
            const ox = (0, cK.ib)(Hx);
            if (null === ox) return xx.crash(Qo, new Error(`this ${Kx} build has no openRenderer`)), !1;
            let fx;
            Jc = ox;
            try {
              var cx, Tx, px, hx;
              const Bx = null !== (cx = null === (Tx = Co) || void 0 === Tx ? void 0 : Tx.pagePreviews()) && void 0 !== cx ? cx : null,
                Px = null !== (px = null === (hx = Co) || void 0 === hx ? void 0 : hx.previewModule(Hx)) && void 0 !== px ? px : null;
              if (null === Bx || null === Px) {
                null === Bx || void 0 === Bx || Bx.endSession(!1), fx = (0, IH.d)().sampleCount, await (0, cK.f)(Ex, ox, vx, Bh, fx, await rx), jH.c.noteOpened();
                const xx = (0, cK.x)(Hx);
                null === xx && console.warn(`${Ao} this ${Kx} build has no image registry: sky and model images won't show`), (0, Ov.f)(xx)
              } else {
                (0, aB.e)() && await (0, uE.o)();
                const Hx = (0, aB.J)();
                if (null !== Hx) {
                  const Ex = (0, pK.f)(ox),
                    Kx = `${Hx.why}${void 0===Ex?"":` (${Ex.message})`}`;
                  return xx.crash(VK.RENDER_RELOAD_SITE, Hx.webgpu ? new Error(Kx) : new VK.GraphicsLostError(Kx)), !1
                }
                fx = await Bx.bindSession(Px, Ex, (async xx => (0, cK.K)(ox, Qo, vx, xx, Bh, await rx)))
              }
            } catch (kE) {
              return function(xx) {
                if (!DT || !(0, TK.k)(xx) || (0, aB.e)()) return !1;
                if (!(0, NE.o)()) return NE.B && (xx.message += Hh), !1;
                return (0, NE.F)(), (0, VK.reportGlOpenReload)(xx.message), Kh(), rh(`the renderer couldn't open (${xx.message})`), !0
              }(kE) || xx.crash(Qo, kE), !1
            }(function(xx, Ex) {
              const Hx = xx,
                {
                  requestCapture: Kx,
                  takeCapture: rx
                } = Hx;
              if ("function" !== typeof Kx || "function" !== typeof rx) return;
              const vx = {
                request() {
                  Kx.call(Hx, Ex)
                },
                take() {
                  var xx;
                  return null !== (xx = rx.call(Hx)) && void 0 !== xx ? xx : null
                }
              };
              window[IB] = vx
            })(Ex, fx), Nc = fx, Uc = !0;
            const Px = performance.now();
            return Mc.boundAtMs = null !== (Bx = (0, aB.L)()) && void 0 !== Bx ? Bx : Px, Mc.indirectHangs = (0, aB.B)(), Mc.restoresSkipped = (0, aB.O)(), console.info(`${Ao} ${Kx} renderer bound at ${Math.round(Px)} ms`), !xx.isStopped
          }(Ox, ex, Mx, Px, Yx, Gx)) return null;
        null !== Px && null !== ux && (xT = new yr(ux, Gx !== dx, {
          runMid: xx => IT || sf ? iH.Vb.Refused : Ox.renderMid(xx),
          midRefusal: xx => IT || sf ? Lf : Ox.midRefusal(xx),
          inGame: () => FT && Lh() && Gh()
        }));
        if (null !== Px) {
          var tE, AE, bE;
          (0, WE.r)(Px);
          const xx = function(xx, Ex, Hx) {
            return {
              canvas: Ex,
              maxTextureSize: SB,
              Jp: Hx,
              resize: (xx, Ex, Hx) => {
                (0, Kr.r)(iH.Bb.Resize, 0, xx / Hx, Ex / Hx, (0, Kr.h)(Hx))
              },
              restoreSize: () => {
                const Ex = (0, IH.l)(xx);
                null !== Ex && (0, Kr.r)(iH.Bb.Resize, 0, Ex.cssWidth, Ex.cssHeight, (0, Kr.h)(Ex.renderScale))
              },
              onFrameDrawn: xx => (dB.add(xx), () => {
                dB.delete(xx)
              })
            }
          }(dx, Gx, (() => !Ox.isStopped && Lh()));
          kc = xx, Hx.e(255).then((() => Hx(37328))).then((Ex => {
            let {
              devTools: Hx
            } = Ex;
            Ox.isStopped || Hx.setHost(uB(xx))
          }), (xx => {
            console.warn(`${Ao} the developer tools didn't load: no captures this session`, xx)
          }));
          const Ex = "webgpu" === Px && null !== (tE = null === px || void 0 === px || null === (AE = px.adapter) || void 0 === AE ? void 0 : AE.vendor) && void 0 !== tE ? tE : null;
          Cc = {
            backend: Px,
            canvas: Gx,
            element: dx,
            fallbackReason: null !== (bE = null === px || void 0 === px ? void 0 : px.reason) && void 0 !== bE ? bE : null,
            adapterVendor: Ex
          }, Sh();
          try {
            (0, xv.s)(Px, Gx, Ex)
          } catch (kE) {
            (0, xv.v)(), console.error(`${Ao} the quality steps didn't start`, kE)
          }
        }
        const {
          storagePullBreaks: QE,
          splitPassBreaks: nE
        } = await Yx;
        nE && console.warn(`${Ao} split_pass_breaks on: Windows Adreno 7xx (N-103) or ?sceneDepth=off`);
        const wE = function(xx, Ex, Hx) {
          var Kx;
          const rx = null !== (Kx = null === xx || void 0 === xx ? void 0 : xx.reason) && void 0 !== Kx ? Kx : "none";
          return lB.has(rx) ? {
            messageKey: Ex ? "shaderPack:failedWebGpuDisabledUntilRestart" : "shaderPack:failedNoWebGpu",
            noAdapter: !0
          } : "not_requested" === rx && "override" === (null === xx || void 0 === xx ? void 0 : xx.source) ? {
            messageKey: "shaderPack:failedRendererOverride",
            noAdapter: !1
          } : {
            messageKey: yB.has(rx) && !Hx ? "shaderPack:failedWebGpuOff" : "shaderPack:failedNoWebGpu",
            noAdapter: !1
          }
        }(px, (0, YH.l)(), (0, dH.d)());
        if ((0, tr.q)("webgpuloss")) {
          var DE, FE;
          const xx = {
            backend: Px,
            reason: null !== (DE = null === px || void 0 === px ? void 0 : px.reason) && void 0 !== DE ? DE : null,
            source: null !== (FE = null === px || void 0 === px ? void 0 : px.source) && void 0 !== FE ? FE : null,
            storagePullBreaks: QE,
            noWebGpu: wE.messageKey
          };
          (0, eB.b)((Ex => {
            Ex.noteWasmPick(xx)
          }))
        }
        const gE = "webgpu" === Px;
        if (yf = (0, GE.d)(gE ? Ox : null, gE && null !== (Bx = null === (ox = Co) || void 0 === ox ? void 0 : ox.pagePreviews().qh) && void 0 !== Bx ? Bx : null, wE, Th), IT) return null;
        if (KE.reserveAtJoin((0, Mv.i)(null !== zx && void 0 !== zx ? zx : DK.j)), Ox.isStopped) return null;
        const VE = function() {
            const xx = (0, gB.i)();
            return null === xx ? null : new VB(xx)
          }(),
          IE = xx => {
            var Ex, Hx;
            if (xf === Ox) {
              if (Wf = performance.now(), zf = !1, null !== VE && void 0 !== VE && VE.skips(xx, Gh())) return xc++, void requestAnimationFrame(IE);
              if (null === (Ex = xT) || void 0 === Ex || Ex.animationFrame(xx), null !== sc) try {
                sc.animationFrame(xx)
              } catch (kE) {
                uh(kE)
              }
              if (function(xx, Ex) {
                  return Ex && !IT && !sf && Oh() && Lh() && xx.framePaces(performance.now())
                }(Ox, FT)) {
                var Kx;
                if (xc++, jT.animationFrame(Wf, "paced", FT), Ox.writePendingInput(), (0, Cx.g)(xx, wh), dh(!1, xx), null !== sc) try {
                  sc.framePaced()
                } catch (kE) {
                  uh(kE)
                }
                return null === (Kx = xT) || void 0 === Kx || Kx.afterAnimationFrame(xx, "paced", Wf), void requestAnimationFrame(IE)
              }
              nh(Ox, FT, "budget", !0, "animationFrame") && (jT.animationFrame(Wf, Ox.lastFrameKind, FT), (0, uH.j)(Ox.lastFrameKind) && Lh() && (0, Cx.g)(xx, wh), dh(FT && tT, xx), AT.frame(Ox.lastFrameKind, FT && Lh(), xx), nT.frame(Ox.lastFrameKind, FT && Lh()), (0, uH.c)(Ox.lastFrameKind) && YH.G.drew(), vP(Ox), KE.afterFrame(), null === (Hx = xT) || void 0 === Hx || Hx.afterAnimationFrame(xx, Ox.lastFrameKind, Wf), requestAnimationFrame(IE))
            }
          },
          yE = () => {
            requestAnimationFrame(IE), Ox.warmBeforeJoin((0, Rv.d)(null), hK.j.Home)
          };
        ! function(xx, Ex) {
          return function(xx, Ex, Hx) {
            return "after_answer" === Hx && xx && "webgpu" !== Ex
          }(xx, Ex, rH.d.wasm_boot_after_matchmake_v1)
        }(DT, Px) ? yE(): (0, HH.i)(mo).then((() => {
          IT || Ox.isStopped || yE()
        }));
        0 === JT && function(xx) {
          if (xx.has("inputLog") && (0, cv.f)((xx => {
              let {
                action: Ex,
                down: Hx,
                press: Kx
              } = xx;
              console.info(`${pv} input ${Ex} ${Hx?"down":"up"} press ${Kx} at ${performance.now().toFixed(1)}`)
            })), xx.has("inputDump")) {
            const xx = [];
            Pv = xx, Object.assign(window, {
              bloxdInputDump: () => xx.join("\n")
            })
          }
        }(new URLSearchParams(window.location.search));
        return Qf = function(xx) {
          let Ex = null;
          const Hx = () => {
              null !== Ex && (clearInterval(Ex), Ex = null)
            },
            Kx = () => {
              document.hidden ? Ex ??= setInterval((() => {
                uP(xx) || Hx()
              }), Mo) : Hx()
            };
          return document.addEventListener("visibilitychange", Kx), Kx(), () => {
            Hx(), document.removeEventListener("visibilitychange", Kx)
          }
        }(Ox), Ox
      })(xx).then((xx => {
        var Hx;
        (Ex(vf), hf(null !== xx), null !== xx ? (Ax = performance.now(), lx("ok"), YT.reach("core_ready", performance.now())) : (Ix(), YT.done()), ff(xx), null === xx) ? null === (Hx = Co) || void 0 === Hx || Hx.pagePreviews().endSession(null === (0, JE.q)()): Mf("booted")
      }), (xx => {
        Ex(vf), hf(!1), Ix(), YT.done(), ff(null), HP({
          site: no,
          error: xx,
          header: null
        }, vf)
      }))
    }

    function CT() {
      const xx = Bf;
      null !== xx && mT().then((Ex => {
        let {
          pageBuiltInAnimationPack: Hx
        } = Ex;
        Hx().provide(xx)
      }), (xx => {
        console.warn(`${Ao} the built-in animation pack's chunk did not load: lifeforms stay in their rest pose`, xx)
      }))
    }
    const sT = new class {
      constructor(xx) {
        this.deps = xx, this.latest = 0, this.held = null
      }
      forgetInstance() {
        this.latest++, this.held = null
      }
      apply(xx, Ex) {
        return this.load(xx, Ex, 0)
      }
      async load(xx, Ex, Hx) {
        var Kx;
        const rx = ++this.latest,
          vx = this.deps.compiler;
        if (void 0 === Ex || null === Ex || "object" !== typeof Ex || 0 === Object.keys(Ex).length || null === vx) return this.drop(xx), !1;
        if ((null === (Kx = this.held) || void 0 === Kx ? void 0 : Kx.module) === xx && (0, rK.Id)(this.held.files, Ex)) return !1;
        try {
          const [Hx, Kx] = await Promise.all([vx(), this.deps.builtIns()]);
          if (rx !== this.latest) return !1;
          const Bx = await Hx(Ex, fK, {
            builtIns: Kx
          });
          if (rx !== this.latest) return !1;
          const ox = this.call(xx, Bx);
          if (void 0 === ox) throw new oK("the compiled animations didn't read against the built-in pack");
          return this.held = {
              module: xx,
              files: Ex
            },
            function(xx) {
              for (let Ex = 0; Ex + 2 < xx.length; Ex += 3) {
                ("error" === xx[Ex] ? console.error : console.warn)(`Animation for the texture pack: ${xx[Ex+1]}: ${xx[Ex+2]}`)
              }
            }(ox), !0
        } catch (ox) {
          var Bx;
          if (rx !== this.latest) return !1;
          this.drop(xx), 0 === Hx && this.deps.warn("the texture pack's animations didn't load: lifeforms play the built-in ones", ox);
          const Kx = (null !== (Bx = this.deps.retryAfterMs) && void 0 !== Bx ? Bx : BK)[Hx];
          return void 0 === Kx || ox instanceof oK || (0, vK.i)(xx) || setTimeout((() => {
            rx === this.latest && this.load(xx, Ex, Hx + 1)
          }), Kx), !1
        }
      }
      call(xx, Ex) {
        try {
          return xx.DW(Ex)
        } catch (Hx) {
          throw (0, vK.k)(xx, Hx), Hx
        }
      }
      clear(xx) {
        this.latest++, this.drop(xx)
      }
      drop(xx) {
        const Ex = this.held;
        if (this.held = null, (null === Ex || void 0 === Ex ? void 0 : Ex.module) === xx && !(0, vK.i)(xx)) try {
          this.call(xx, null)
        } catch {}
      }
    }({
      compiler: xK.d,
      builtIns: async () => {
        const {
          pageBuiltInAnimationPack: xx
        } = await mT();
        return xx().whenSet()
      },
      warn: Th
    });
    async function xp(xx, Ex) {
      let Kx = !1;
      await Ep({
        matchmake: async () => {
          const {
            guestJoinTarget: rx,
            guestJoinWithPack: vx
          } = await Hx.e(149).then((() => Hx(54384)));
          return Kx ? rx(xx, Ex, Ph()) : (Kx = !0, vx(xx, Ex, (Ex => Zh(xx, Ex)), Ph))
        },
        onFailure: xx => {
          (0, VK.showJoinFailure)(xx, vf)
        },
        rejoin: tp,
        invalidateTrafficCode: Ap
      })
    }
    async function Ep(xx) {
      var Ex;
      let {
        matchmake: Hx,
        onFailure: rx,
        rejoin: vx,
        invalidateTrafficCode: Bx,
        pageReady: ox,
        signal: fx
      } = xx;
      const cx = () => !0 === (null === fx || void 0 === fx ? void 0 : fx.aborted);
      let Tx;
      null === (Ex = MT) || void 0 === Ex || Ex.cancel();
      const px = EB.b.rejoinHold();
      Pc = null, lh(), (0, mK.h)();
      const hx = (0, MK.hb)("wasm", TP);
      let Px = !1,
        Zx = performance.now();
      try {
        if (!await Pf) return {
          kind: "stopped"
        };
        if (cx()) return {
          kind: "SK"
        };
        LT().catch((() => {}));
        let xx = await Hx();
        var Yx, Sx;
        if (Zx = performance.now(), !cx()) cP(null !== (Yx = null === (Sx = xx.target.session) || void 0 === Sx ? void 0 : Sx.gameNameWithVariation) && void 0 !== Yx ? Yx : null);
        const Ex = () => performance.now() - xx.matchedAt <= xx.freshMs,
          Kx = Kp(xx.target).catch((() => {}));
        if (Ex() && !cx() && (Tx = new Xv(xx.target, {
            signal: fx
          })), cx()) {
          if (kT) return {
            kind: "SK"
          }
        } else EP();
        const rx = performance.now();
        let Bx = () => {};
        cx() || (Bx = function(xx, Ex) {
          Ux(), xx || wx || null !== nx && "ok" !== nx || (wx = !0, (0, jx.G)("wasm_boot_wait", performance.now(), `${Qx}:${Ex()}:${(0,Gx.k)()}`)), Xx++;
          let Hx = !1;
          return () => {
            Hx || (Hx = !0, Xx--)
          }
        }(of, eE.h), null === fx || void 0 === fx || fx.addEventListener("abort", Bx, {
          once: !0
        }));
        const px = await pf;
        if (Bx(), null === fx || void 0 === fx || fx.removeEventListener("abort", Bx), null === px) return {
          kind: "stopped"
        };
        var dx;
        if (function(xx) {
            var Ex, Hx;
            if (ux.e.markGameEngineConstructed(), bx) return;
            bx = !0;
            const Kx = Math.max(xx, null !== (Ex = Rx) && void 0 !== Ex ? Ex : xx);
            (0, ax.e)("ready", Math.max(0, (null !== (Hx = tx) && void 0 !== Hx ? Hx : Kx) - Kx) / 1e3)
          }(rx), cx() || (null !== tx && null !== Ax ? (0, jx.G)("wasm_core_ready", Ax) : console.warn("[bloxd-wasm-client] a join found the core before boot marked its steps"), xx.target.session && uf(xx.target.session.gameNameWithVariation)), await Kx, !Ex() && !cx()) null === (dx = Tx) || void 0 === dx || dx.rematched(), xx = await Hx(), Zx = performance.now();
        if (cx()) return {
          kind: "SK"
        };
        const hx = await async function(xx) {
          var Ex, Hx, Kx;
          let {
            signal: rx,
            rejoin: vx = null,
            early: Bx,
            pageReady: ox
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (null !== rx && void 0 !== rx && rx.aborted) throw new DOMException("the join was left", "AbortError");
          const fx = (cx = nc, Tx = performance.now(), null !== cx && Tx - cx < Gv);
          var cx, Tx;
          nc = null;
          const px = new AbortController,
            hx = null !== (Ex = null === (Hx = xx.session) || void 0 === Hx ? void 0 : Hx.gameNameWithVariation) && void 0 !== Ex ? Ex : null;
          cP(hx), op({
            controller: px,
            game: hx
          }), wc = null, null === (Kx = qc) || void 0 === Kx || Kx.abort(), qc = null, Vc = !1, Ic = null, lc.clear();
          const Px = () => {
            (0, fH.m)(px, (0, fH.i)(rx))
          };
          null === rx || void 0 === rx || rx.addEventListener("abort", Px, {
            once: !0
          }), EP();
          try {
            var Zx, Yx, Sx, dx, Gx, ux, ax;
            const Ex = await pf;
            if (null === Ex || Ex.isStopped || IT) throw new Error("no core is running to join a game with");
            if (Ex.warmBeforeJoin((0, Rv.d)(null !== (Zx = null === (Yx = xx.session) || void 0 === Yx ? void 0 : Yx.gameNameWithVariation) && void 0 !== Zx ? Zx : null), hK.j.Play), xx.session && null !== yf) {
              const Ex = await vp(yf.join(xx.session.gameNameWithVariation), px.signal);
              if ((0, tr.q)("webgpuloss")) {
                const Hx = xx.session.gameNameWithVariation,
                  Kx = yf.couldntRunInJoinedGame();
                (0, eB.b)((xx => xx.noteWasmJoin(Hx, Ex, Kx)))
              }
              if (null !== Ex) throw new GE.b(Ex)
            } else null !== yf && await vp(yf.joinWithoutGame(), px.signal);
            const [, , , {
              joinRoom: Hx
            }] = await vp((0, KH.d)(Promise.all([(0, sx.j)(Ex), Kp(xx), null === ox || void 0 === ox ? void 0 : ox(), LT()]), px.signal), px.signal), Kx = xx.session, rx = Kx ? {
              ...np,
              attachSocket: Ex => {
                const Hx = Vp(Ex, xx.endpoint);
                var rx;
                null !== Hx && (Yc = {
                  conn: Hx,
                  info: Kx
                }, null === (rx = Sc) || void 0 === rx || rx(Kx.playerDbId));
                return Hx
              }
            } : np, cx = (0, KH.f)(px.signal), Tx = {
              ...rx,
              attachSocket: xx => (cx(), rx.attachSocket(xx))
            }, hx = await Hx(Tx, xx, {
              signal: px.signal,
              early: Bx
            }).finally(cx).catch((xx => {
              throw function(xx) {
                if (!(xx instanceof TE.e)) return xx;
                if ("roomError" === xx.stage && null !== Ic) return Hp(new TE.e(xx.message, xx.stage, xx.code, Ic), xx);
                const Ex = "closed" === xx.stage && null !== Dc ? lc.get(Dc.conn) : void 0;
                return void 0 === Ex ? xx : Hp(new TE.e(xx.message, xx.stage, Ex.code, null, xx.socketOpened), xx)
              }(xx)
            }));
            if (hc !== px) throw hx.leave(), new DOMException("the join was left", "AbortError");
            Pp(hx), fB().join(), null === (Sx = af) || void 0 === Sx || Sx.newGame();
            const Px = function(xx, Ex) {
              var Hx, Kx;
              const {
                session: rx
              } = xx, vx = void 0 === rx ? xx.joinOptions.lobbyName : rx.lobbyName;
              return {
                endpoint: xx.endpoint,
                game: null !== (Hx = null === rx || void 0 === rx ? void 0 : rx.gameNameWithVariation) && void 0 !== Hx ? Hx : xx.roomName,
                lobby: String(null !== vx && void 0 !== vx ? vx : null),
                sessionId: Ex,
                postCookies: null !== (Kx = xx.postCookies) && void 0 !== Kx ? Kx : null
              }
            }(xx, hx.seat.sessionId);
            pc.set(hx, Px), wv(Px);
            const Rx = performance.now(),
              tx = {
                conn: hx.conn,
                rejoin: vx,
                game: null !== (dx = null === (Gx = xx.session) || void 0 === Gx ? void 0 : Gx.gameNameWithVariation) && void 0 !== dx ? dx : "",
                joinedAt: Rx,
                rejoinedAt: fx ? Rx : null,
                overflow: null
              };
            dc = tx,
              function(xx, Ex) {
                ep();
                const Hx = {
                  endpoint: Ex,
                  roomId: xx.seat.room.roomId,
                  heldConn: 0,
                  dropCode: 0,
                  pendingHold: null,
                  resume: new QK({
                    reconnect: (xx, Ex, Kx) => async function(xx, Ex, Hx, Kx) {
                      const {
                        roomId: rx,
                        roomToken: vx
                      } = Lp(xx, Ex), Bx = xf;
                      if (null === Bx || Bx.isStopped || IT) throw new Error("no core is running to resume the game on");
                      const {
                        resumeRoom: ox
                      } = await vp(LT(), Hx), fx = {
                        ...np,
                        attachSocket: Ex => Gc !== xx || 0 === xx.heldConn ? (Ex.close(), null) : Vp(Ex, xx.endpoint, !0)
                      };
                      return ox(fx, xx.endpoint, rx, vx, {
                        signal: Hx,
                        onAttached: Kx
                      })
                    }(Hx, xx, Ex, Kx),
                    releaseSeat: xx => {
                      !async function(xx, Ex) {
                        const {
                          roomId: Hx,
                          roomToken: Kx
                        } = Lp(xx, Ex);
                        try {
                          const {
                            leaveHeldSeat: Ex
                          } = await LT();
                          await Ex(xx.endpoint, Hx, Kx)
                        } catch (rx) {
                          console.warn(`${Ao} the held seat of a game left while it reconnected couldn't be released`, rx)
                        }
                      }(Hx, xx)
                    },
                    isLive: () => Gc === Hx && null !== dc && !IT,
                    xI: xx => {
                      Qc = xx, Jp()
                    },
                    onReconnected: xx => {
                      ! function(xx) {
                        const Ex = Tc;
                        if (null !== Ex && Ex !== xx) {
                          const Hx = pc.get(Ex);
                          void 0 !== Hx && pc.set(xx, Hx), uT === Ex && (uT = xx),
                            function(xx, Ex) {
                              FH === xx && (FH = Ex)
                            }(Ex, xx), Ex.detach()
                        }
                        Pp(xx)
                      }(xx)
                    },
                    onGaveUp: (xx, Ex) => {
                      ! function(xx, Ex, Hx) {
                        var Kx, rx;
                        console.warn(`${Ao} gave up reconnecting (${Hx.reason}, ${Hx.attempts} attempts)`, Hx.lastError), (0, VK.reportReconnectGaveUp)(Hx, vf);
                        const vx = null !== (Kx = null === (rx = dc) || void 0 === rx ? void 0 : rx.rejoin) && void 0 !== Kx ? Kx : null;
                        mp(xx, "gaveUp"), jp();
                        const Bx = {
                          code: xx.dropCode,
                          name: null,
                          reason: Io,
                          canReconnect: !Ex,
                          automaticallyReconnect: !1,
                          requiresRefresh: !1
                        };
                        Qp(Bx, Ex ? null : vx, !1, {
                          reasonKey: yo,
                          canPlayAgain: Ex
                        })
                      }(Hx, xx, Ex)
                    }
                  })
                };
                Gc = Hx, null !== uc && uc.conn === xx.conn && Hx.resume.onInitialInfo(uc)
              }(hx, xx.endpoint), performance.mark(FB.g), null === (ux = HT) || void 0 === ux || ux.joined(), null === (ax = KT) || void 0 === ax || ax.joined(), (0, jx.G)("wasm_joined", Rx), YT.reach("joined", Rx), Ex.warmBeforeJoin(new Uint32Array, hK.j.Joined), setTimeout((() => {
                Tc === hx && (0, jx.r)()
              }), 0), CT(), console.info(`${Ao} joined ${xx.roomName} as ${hx.seat.sessionId} at ${Math.round(performance.now())} ms`);
            const Ax = wc;
            wc = null, null !== Ax && dp(tx, Ax.mask, Ax.frames);
            const bx = lc.get(hx.conn);
            return lc.clear(), void 0 !== bx && (Pp(null), bp(hx.conn, bx.code, bx.reason)), hx
          } finally {
            var Rx;
            null === rx || void 0 === rx || rx.removeEventListener("abort", Px), hc === px && hp(Tc, null), (null === (Rx = Dc) || void 0 === Rx ? void 0 : Rx.join) === px && (Dc = null)
          }
        }(xx.target, {
          signal: fx,
          rejoin: vx(xx.target),
          early: Tx,
          pageReady: ox
        });
        return Px = !0, {
          kind: "joined",
          game: hx
        }
      } catch (Fx) {
        if (Fx instanceof DOMException && "AbortError" === Fx.name || cx()) return {
          kind: "SK"
        };
        if (IT) return {
          kind: "stopped"
        };
        if (Vc && (Vc = !1, await Bx().catch((xx => {
            console.warn(`${Ao} the cached traffic code could not be dropped`, xx)
          }))), !kT && null === await pf) return {
          kind: "stopped"
        };
        if (Fx instanceof GE.b) return rx(Fx, performance.now() - Zx), {
          kind: "failed",
          error: Fx,
          reloading: !1
        };
        const xx = Fx instanceof TE.e && Fx.code === Kx.e.outdatedVersion.code,
          Ex = () => null === Tc,
          Hx = await RP({
            site: VK.JOIN_SITE,
            error: Fx,
            outdated: xx
          }, (() => {
            rx(Fx, performance.now() - Zx)
          }), {
            stillWanted: Ex
          });
        return {
          kind: "failed",
          error: Fx,
          reloading: Hx
        }
      } finally {
        var Dx;
        Px || hx.end(), EB.b.releaseHold(px);
        const xx = null === (Dx = Tx) || void 0 === Dx ? void 0 : Dx.release();
        xx && (0, VK.reportUnusedSeat)(xx, vf)
      }
    }

    function Hp(xx, Ex) {
      return xx.stack = Ex.stack, xx
    }

    function Kp(xx) {
      return xx.session ? Gf.forJoin(xx.session.gameNameWithVariation) : Promise.resolve()
    }

    function rp(xx, Ex) {
      Gf.ahead(xx, Ex)
    }

    function vp(xx, Ex) {
      return (0, fH.x)(Ex), new Promise(((Hx, Kx) => {
        const rx = () => {
          Kx((0, fH.i)(Ex))
        };
        Ex.addEventListener("abort", rx, {
          once: !0
        }), xx.then((xx => {
          Ex.removeEventListener("abort", rx), Hx(xx)
        }), (xx => {
          Ex.removeEventListener("abort", rx), Kx(xx)
        }))
      }))
    }

    function Bp() {
      op(null, arguments.length > 0 && void 0 !== arguments[0] && arguments[0])
    }

    function op(xx) {
      var Ex, Hx, Kx;
      let rx = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      var vx;
      (Xh(null === xx ? "left" : "replaced"), null === xx && YT.done(), null === (Ex = KT) || void 0 === Ex || Ex.left(), function() {
        const xx = Gc;
        null !== xx && mp(xx, "left")
      }(), null === jf || jf.left) || (jf.left = !0, null === (vx = (0, sx.i)()) || void 0 === vx || vx.socketLeft(), (0, Px.p)({
        websocketUrl: null
      }));
      hc && (0, fH.m)(hc, new DOMException("the join was left", "AbortError")), jp(null !== xx), null === (Hx = yf) || void 0 === Hx || Hx.leave();
      const Bx = Tc;
      null !== xx && EB.b.setGame(xx.game), hp(null, null !== (Kx = null === xx || void 0 === xx ? void 0 : xx.controller) && void 0 !== Kx ? Kx : null), fB().leave(rx), null === Bx || void 0 === Bx || Bx.leave(), null === xx && (Tp = !0, pp()), Zp(0), (0, EH.g)()
    }

    function fp() {
      return null !== xf && 0 !== (xf.headerWord(zH.I.LoadSteps) & zH.T.PlayerBound) && Oh() && !AT.isShown()
    }

    function cp() {
      let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
      const Ex = performance.now();
      return (0, SK.e)(xx, Ex - Fc, Ex - Xc)
    }
    let Tp = !1;

    function pp() {
      const xx = xf;
      !Tp || sf || FT || (Tp = !1, IT || null === xx || xx.isStopped || xx.releaseLeftGame())
    }

    function hp(xx, Ex) {
      null !== Ex && Ex !== hc && (bT = document.hidden), null === xx ? QT.end() : null === Tc && QT.join(fp), Tc = xx, hc = Ex, aT.joined(xx), null === Tc && null === hc || (Tp = !1), null === Tc && null === hc && EB.b.setGame(void 0)
    }

    function Pp(xx) {
      hp(xx, hc)
    }

    function Zp(xx) {
      const Ex = xf;
      return null !== Lo && !IT && null !== Ex && !Ex.isStopped && (!!Lo(TE.j, 0, (0, TE.B)(xx)) && (Kc = !0, 0 === xx || sf || nh(Ex, !1, "all"), !0))
    }

    function jp() {
      var xx, Ex;
      arguments.length > 0 && void 0 !== arguments[0] && arguments[0] || (0, MK.f)();
      const Hx = null !== (xx = null === (Ex = dc) || void 0 === Ex ? void 0 : Ex.overflow) && void 0 !== xx ? xx : null;
      dc = null, null !== Hx && (0, VK.reportEventOverflow)(Hx, vf)
    }

    function Yp() {
      null !== Tc || null !== hc ? Bp(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) : Ip()
    }

    function Sp(xx, Ex) {
      console.warn(`${Ao} the event buffer refused records in ${Ex} frames (categories ${xx})`), IT || (null !== dc ? dp(dc, xx, Ex) : null !== hc && function(xx, Ex, Hx) {
        var Kx;
        const rx = function(xx, Ex) {
          return null === xx ? "drop" : xx.activated ? "keep" : 0 !== (Ex & zH.u.NetSession) ? "fail" : "drop"
        }((null === (Kx = Dc) || void 0 === Kx ? void 0 : Kx.join) === xx ? Dc : null, Ex);
        "keep" === rx ? wc = {
          mask: Ex,
          frames: Hx
        } : "fail" === rx && (0, fH.m)(xx, new Error("the join's net session was lost to an event overflow"))
      }(hc, xx, Ex))
    }

    function dp(xx, Ex, Hx) {
      const Kx = xx.overflow ??= {
        frames: 0,
        acks: 0,
        mask: 0,
        outcome: null
      };
      Kx.frames += Hx, Kx.acks++, Kx.mask |= Ex;
      const rx = function(xx, Ex, Hx) {
        if (0 === (xx & zH.u.NetSession)) return "none";
        const Kx = null !== Ex.rejoinedAt && Hx - Ex.rejoinedAt < uv;
        return null === Ex.rejoin || Kx ? "fail" : "rejoin"
      }(Ex, xx, performance.now());
      "none" !== rx && queueMicrotask((() => {
        if (dc !== xx) return;
        const Ex = "rejoin" === rx && cp();
        Kx.outcome = Ex ? "rejoined" : "failed", Qp(function(xx, Ex) {
          return {
            code: 0,
            name: "eventOverflow",
            reason: "Your game fell behind the server.",
            canReconnect: xx,
            automaticallyReconnect: Ex,
            requiresRefresh: !1
          }
        }(null !== xx.rejoin, Ex), xx.rejoin, Ex), Bp(), Ex && (nc = performance.now())
      }))
    }

    function Gp() {
      DT && function(xx, Ex) {
        let {
          mesh: Hx,
          worldgen: Kx,
          modelPool: rx
        } = xx;
        "landingPage" === Ex ? (null === Hx || void 0 === Hx || Hx.stopWorkers(), null === Kx || void 0 === Kx || Kx.stopWorker(), null === rx || void 0 === rx || rx.stopWorkers()) : ((0, aE.h)(Ex) || "inGame" === Ex) && (null === Hx || void 0 === Hx || Hx.restartWorkers(), null === rx || void 0 === rx || rx.startWorkers())
      }({
        mesh: af,
        worldgen: Sf,
        modelPool: Ff
      }, aE.d.get("gameState"))
    }

    function ap(xx) {
      FT = xx, XT && Rp(XT, xx), pp()
    }

    function Rp(xx, Ex) {
      xx.style.visibility = Ex ? "visible" : "hidden"
    }

    function tp(xx) {
      var Ex;
      const Hx = xx.roomName,
        Kx = null !== (Ex = xx.joinOptions.lobbyName) && void 0 !== Ex ? Ex : null;
      return () => {
        xp(Hx, Kx)
      }
    }

    function Ap() {
      return Hx.e(149).then((() => Hx(54384))).then((xx => {
        let {
          invalidateGuestTrafficCode: Ex
        } = xx;
        return Ex()
      })).catch((xx => {
        console.warn(`${Ao} the cached traffic code could not be dropped`, xx)
      }))
    }

    function bp(xx, Ex, Hx) {
      var rx, vx, Bx;
      let ox = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      if (IT) return;
      if ((null === (rx = dc) || void 0 === rx ? void 0 : rx.conn) !== xx) return void(null !== hc && lc.set(xx, {
        code: Ex,
        reason: Hx
      }));
      Xh("lost");
      const fx = (null === (vx = uT) || void 0 === vx ? void 0 : vx.conn) !== xx,
        {
          rejoin: cx,
          game: Tx,
          joinedAt: px
        } = dc;
      jp(), ep();
      const hx = (0, fE.d)(Ex, (0, tv.f)(xx));
      if (console.info(`${Ao} the game's connection closed with code ${Ex} (${null!==(Bx=hx.name)&&void 0!==Bx?Bx:"unrecognised"})`), Ex === Kx.e.gameOrPluginKick.code || ox || (0, VK.reportDisconnect)(hx, vf, {
          closeReason: Hx,
          sinceJoinedMs: performance.now() - px,
          game: Tx
        }), hx.requiresRefresh) {
        const xx = "outdatedVersion" === hx.name,
          Hx = new Error(`the game's connection closed with code ${Ex}`),
          Kx = () => null === dc && null === hc;
        return void RP({
          site: VK.JOIN_SITE,
          error: Hx,
          outdated: xx
        }, (() => {
          Kx() && Qp(hx, null, !1)
        }), {
          stillWanted: Kx
        })
      }
      const Px = hx.canReconnect ? cx : null,
        Zx = null !== Px && (hx.automaticallyReconnect || fx && bT && "inactivity" === hx.name) && cp(Ex);
      Qp(hx, Px, Zx)
    }

    function Qp(xx, Ex, Hx) {
      var rx;
      let vx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {
        reasonKey: null,
        canPlayAgain: !1
      };
      if (VT) return;
      EB.b.unwantedLeave(Hx && null !== Ex && 0 === gc.size), null === (rx = qc) || void 0 === rx || rx.abort();
      const Bx = new AbortController;
      qc = Bx;
      const ox = null === Ex ? null : () => {
        Bx.signal.aborted || (Bx.abort(), Ex())
      };
      if (Hx && null !== ox) {
        const Ex = xx.code === Kx.e.roomOutOfMemory.code;
        Fc = performance.now(), Ex && (Xc = Fc);
        const Hx = new gH.d(SK.b, (() => {
          Fc = performance.now(), Ex && (Xc = Fc), ox()
        }));
        Bx.signal.addEventListener("abort", (() => {
          Hx.stop()
        }))
      }
      const fx = {
        code: xx.code,
        name: xx.name,
        reason: xx.reason,
        reasonKey: vx.reasonKey,
        reconnect: ox,
        reconnecting: Hx,
        requiresRefresh: xx.requiresRefresh,
        canPlayAgain: vx.canPlayAgain
      };
      if (gc.size > 0)
        for (const Kx of [...gc]) try {
          Kx(fx)
        } catch (cx) {
          console.error(`${Ao} an unwanted-leave listener threw`, cx)
        } else lE((0, qE.i)(xx, null !== ox, Hx), Bx.signal).then((Ex => {
          Ex && (null !== ox ? ox() : xx.requiresRefresh && (0, uE.k)())
        }))
    }
    const np = {
      attachSocket: xx => Vp(xx),
      onConnection: xx => (yc.add(xx), () => {
        yc.delete(xx)
      }),
      sendRaw: (xx, Ex) => {
        const Hx = jf;
        return null !== Hx && Hx.conn === xx && zh(Hx, Ex)
      },
      leaveRoom: Zp,
      closeSocket: xx => {
        var Ex;
        (null === (Ex = jf) || void 0 === Ex ? void 0 : Ex.conn) === xx && Ip()
      },
      flushNet: lp
    };

    function wp(xx) {
      var Ex;
      let {
        aux: Hx,
        payload: Kx
      } = xx;
      null === (Ex = xf) || void 0 === Ex || Ex.queueOptions(Hx, Kx)
    }

    function Dp(xx, Ex) {
      wp(function(xx, Ex) {
        return wB = xx ? {
          preventMovement: Ex
        } : null, xx ? DB(Ex) : {
          aux: iH.mc.AdEnd,
          payload: nB
        }
      }(xx, Ex))
    }

    function Fp(xx) {
      var Ex;
      oc = xx, null === (Ex = xf) || void 0 === Ex || Ex.setUiPrefs(xx)
    }

    function Xp(xx, Ex) {
      rf.setMaster(xx, Ex)
    }

    function qp(xx) {
      var Ex;
      fc = xx, null === (Ex = xf) || void 0 === Ex || Ex.setEnvPrefs(xx)
    }

    function gp(xx) {
      var Ex;
      cc = xx, null === (Ex = xf) || void 0 === Ex || Ex.setLookPrefs(xx)
    }

    function Vp(xx) {
      var Ex;
      let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new URL(xx.url).origin,
        Kx = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      if (xx.readyState === WebSocket.CLOSING || xx.readyState === WebSocket.CLOSED) return console.warn(`${Ao} a closing or closed socket can't be attached`), null;
      const rx = xf;
      if (!rx || rx.isStopped) return console.warn(`${Ao} no core is running to attach a socket to`), xx.close(), null;
      if (null === (0, sx.i)()) return console.warn(`${Ao} the game has not started to attach a socket to`), xx.close(), null;
      if (ef > iH.y) return console.warn(`${Ao} this core has attached all the sockets it can; reload to play on`), xx.close(), null;
      if (Kc && !sf && (nh(rx, !1, "all"), rx.isStopped || IT)) return xx.close(), null;
      Ip();
      const vx = ef++;
      if (!zp(rx, "open", vx, Kx ? iH.kc.Resume : 0)) return xx.close(), null;
      Kx || xH.d.reset(), Dc = null === hc ? null : {
        join: hc,
        conn: vx,
        activated: !1
      }, xx.binaryType = "arraybuffer";
      const Bx = new nK((() => {
          ! function(xx, Ex) {
            if (jf !== Ex || xx.isStopped || null === kp(Ex, go)) return;
            Ex.detach(), jf = null, Up(xx, Ex, go, "", !0), Ex.ws.close()
          }(rx, ox)
        })),
        ox = {
          ws: xx,
          conn: vx,
          pending: [],
          pendingBytes: 0,
          left: !1,
          resume: Kx,
          token: null,
          detach: () => {
            Bx.dispose(), xx.removeEventListener("message", fx), xx.removeEventListener("open", cx), xx.removeEventListener("close", Tx)
          }
        },
        fx = xx => {
          if (xx.data instanceof ArrayBuffer) {
            var Ex;
            const Hx = new Uint8Array(xx.data);
            Bx.heard(), ox.token = null !== (Ex = (0, wK.d)(Hx)) && void 0 !== Ex ? Ex : ox.token,
              function(xx, Ex, Hx) {
                ZP(xx, (() => {
                  xx.rings.net.writeFrame(Ex, Hx) || xx.crash(hK.q, `a socket frame of ${Hx.byteLength} bytes did not fit the net-in ring`)
                }));
                const Kx = xx.rings.net.cursor >= qo;
                !GP() && (Kx || xx.netWrittenSinceFrame >= Xo) && nh(xx, !1, document.hidden ? "all" : "budget");
                aP(xx)
              }(rx, vx, Hx)
          }
        },
        cx = () => {
          Kx || (0, jx.G)("wasm_socket_open", performance.now());
          for (const Ex of ox.pending.splice(0)) xx.send(Ex);
          ox.pendingBytes = 0
        },
        Tx = xx => {
          if (jf === ox && rx.rings.net.cursor > 0 && nh(rx, !1, "all"), jf === ox) {
            if (ox.detach(), jf = null, Up(rx, ox, xx.code, xx.reason) || yp(rx, ox)) return;
            zp(rx, "close", vx), Mp(vx, ox.left), bp(vx, xx.code, xx.reason)
          }
        };
      return xx.addEventListener("message", fx), xx.addEventListener("open", cx), xx.addEventListener("close", Tx), jf = ox, null === (Ex = (0, sx.i)()) || void 0 === Ex || Ex.socketAttached(vx), (0, Px.p)({
        websocketUrl: Hx
      }), vx
    }

    function Ip() {
      const xx = jf;
      if (!xx) return;
      const Ex = xf,
        Hx = xx.resume;
      Hx && (lp(), jf !== xx) || (jf = null, xx.detach(), xx.ws.close(), null !== Ex && (yp(Ex, xx) || Hx && Up(Ex, xx, Vo)) || (null !== Ex && zp(Ex, "close", xx.conn), Mp(xx.conn, xx.left)))
    }

    function lp() {
      const xx = xf;
      null !== xx && !xx.isStopped && !IT && !sf && xx.rings.net.cursor > 0 && nh(xx, !1, "all")
    }

    function yp(xx, Ex) {
      var Hx;
      if (!Ex.resume) return !1;
      const Kx = Gc;
      return null !== Kx && null !== Ex.token && "" !== Ex.token && (Kx.pendingHold = {
        conn: Ex.conn,
        token: `${Kx.roomId}:${Ex.token}`
      }), zp(xx, "close", Ex.conn), null === (Hx = (0, sx.i)()) || void 0 === Hx || Hx.socketDetached(Ex.conn), !0
    }

    function Up(xx, Ex, Hx) {
      let Kx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "",
        rx = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
      const vx = kp(Ex, Hx);
      if (null === vx) return !1;
      const {
        held: Bx,
        token: ox,
        game: fx,
        joinedAt: cx
      } = vx;
      if (!zp(xx, "close", Ex.conn, iH.E.Held)) return !0;
      console.warn(`${Ao} the game's connection ${rx?"went silent":`dropped with code ${Hx}`}, holding it`);
      const Tx = {
        closeReason: Kx,
        sinceJoinedMs: performance.now() - cx,
        game: fx
      };
      return (0, VK.reportDisconnect)((0, fE.d)(Hx), vf, Tx, rx ? "silent" : void 0), Bx.heldConn = Ex.conn, Bx.dropCode = Hx, Bx.pendingHold = {
        conn: Ex.conn,
        token: `${Bx.roomId}:${ox}`
      }, sf || nh(xx, !1, "all"), !0
    }

    function kp(xx, Ex) {
      const Hx = Gc,
        rx = dc,
        vx = xx.token;
      return null === Hx || null === rx || IT || xx.left || rx.conn !== xx.conn || null === vx || "" === vx ? null : (0, Kx.i)(Ex) && Hx.resume.canHoldSeat() ? {
        held: Hx,
        token: vx,
        game: rx.game,
        joinedAt: rx.joinedAt
      } : null
    }

    function Mp(xx, Ex) {
      var Hx;
      null === (Hx = (0, sx.i)()) || void 0 === Hx || Hx.closeGame(xx), (0, QB.c)().close(xx), Ex || (0, Px.p)({
        websocketUrl: null
      })
    }

    function Jp() {
      const xx = Qc;
      if (null === xx) return;
      const Ex = (0, sx.i)();
      IT || null === Ex || Ex.xI(xx) ? Qc = null : performance.now() - rc.pause >= ko && (rc.pause = performance.now(), console.warn(`${Ao} the cmd ring had no room for SetPaused(${xx}): written before the next frame`))
    }

    function ep() {
      const xx = Gc;
      Gc = null, null === xx || void 0 === xx || xx.resume.dispose()
    }

    function mp(xx, Ex) {
      var Hx, Kx;
      const {
        heldConn: rx
      } = xx, vx = xx.resume.resumingConn;
      xx.heldConn = 0, xx.pendingHold = null, Gc === xx && (Gc = null), "left" === Ex ? xx.resume.leave() : xx.resume.dispose(), 0 === bc || (null === (Hx = jf) || void 0 === Hx ? void 0 : Hx.conn) !== bc || "left" === Ex && (null === (Kx = Tc) || void 0 === Kx ? void 0 : Kx.conn) === bc || ip(bc), "gaveUp" === Ex && 0 !== vx && ip(vx), 0 !== rx && "refused" !== Ex && (console.info(`${Ao} the game held through its drop ${"left"===Ex?"was left":"is given up"}`), null === xf || xf.isStopped || zp(xf, "close", rx), Mp(rx, !1))
    }

    function Lp(xx, Ex) {
      const Hx = Ex.indexOf(":");
      return {
        roomId: Hx < 0 ? xx.roomId : Ex.slice(0, Hx),
        roomToken: Ex.slice(Hx + 1)
      }
    }

    function Op(xx) {
      (0, dx.logClientMeasurement)("join_preload", xx, {
        client: "wasm"
      })
    }

    function Wp(xx) {
      var Ex;
      uc = xx;
      const Hx = xx.replayOffer && Ac !== xx.conn;
      tc = Hx ? xx.conn : 0, ac = Hx || Rc.has(xx.conn) ? 0 : xx.conn, kx.admitted(), xx.conn === bc && (bc = 0);
      const Kx = Gc;
      null !== Kx && (null === (Ex = dc) || void 0 === Ex ? void 0 : Ex.conn) === xx.conn && Kx.resume.onInitialInfo(xx)
    }

    function ip(xx) {
      var Ex;
      const Hx = jf;
      (null === Hx || void 0 === Hx ? void 0 : Hx.conn) === xx && (Hx.left = !0, null === (Ex = (0, sx.i)()) || void 0 === Ex || Ex.socketLeft(), (0, Px.p)({
        websocketUrl: null
      }), Zp(xx) ? setTimeout((() => {
        jf === Hx && Ip()
      }), TE.g) : Ip())
    }

    function zp(xx, Ex, Hx) {
      let Kx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        rx = !1;
      return ZP(xx, (() => {
        const {
          net: vx
        } = xx.rings;
        rx = "open" === Ex ? vx.writeOpen(Hx, Kx) : vx.writeClose(Hx, Kx), rx || xx.crash(hK.q, `a socket ${Ex} did not fit the net-in ring`)
      })), rx
    }

    function Np(xx, Ex, Hx) {
      let Kx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const rx = "noContext" === Ex ? "noContext" : "blockedAfterLoss" === Ex ? "graphicsLost" : xx;
      (0, VK.showUnsupported)(rx, "unsupported", Hx, {
        ...Kx,
        decline: Ex
      })
    }
    const Cp = 1500;

    function sp(xx) {
      return (0, cK.B)(xx) && (0, cK.D)(xx)
    }
    const xh = "wasmNoContextWaited";

    function Eh(xx, Ex) {
      const Hx = (0, cK.D)(xx),
        Kx = Hx ? (0, cK.Kb)() : "",
        rx = Ex || (0, cK.wb)(Kx) ? "blockedAfterLoss" : Hx ? "noContext" : "unsupported",
        vx = `No WebGPU or WebGL2, and WebGL1 lacks ${xx.missing.join(", ")}`;
      return {
        decline: rx,
        detail: "" === Kx ? vx : `${vx}; ${Kx}`,
        details: {
          missing: xx.missing.join(",")
        },
        retries: "unsupported" !== rx && DT
      }
    }
    const Hh = "; again after a reload";

    function Kh() {
      try {
        Ch()
      } catch (xx) {
        console.warn(`${Ao} stopping before the reload threw`, xx)
      }
    }

    function rh(xx) {
      console.warn(`${Ao} ${xx}: reloading once more onto the wasm client`), (0, aB.r)(), (0, VK.flushCrashReports)(uE.d).then(uE.k, uE.k)
    }

    function vh() {
      return DT && "address" !== NE.v.reason
    }

    function Bh(xx, Ex, Hx, Kx) {
      return mc(xx, Ex, Hx, Kx)
    }

    function oh() {
      null === Wc || null === xf || xf.isStopped || IT || null !== qf || null === Lo || (qf = Wc(Lo, Th, ph().follow))
    }

    function fh() {
      var xx, Ex, Hx;
      return null !== (xx = null === (Ex = Hf) || void 0 === Ex || null === (Hx = Ex.textures) || void 0 === Hx ? void 0 : Hx.files()) && void 0 !== xx ? xx : null
    }

    function ch(xx) {
      ph().follow((Ex => {
        null !== Ex && Promise.all([Promise.all([Hx.e(272), Hx.e(60)]).then((() => Hx(54443))), (0, aB.Q)()]).then((xx => {
          let [{
            followPagePackFiles: Hx
          }, Kx] = xx;
          const rx = null === Kx || (0, cK.B)(Kx) ? "webgl" : Kx.backend;
          Hx(Ex, xB.g, rx, (xx => {
            xB.g.setPageFiles(xx)
          }), Th)
        }), (Ex => {
          console.warn(`${Ao} the texture pack's files didn't load: the previews draw the shipped ones until the next opens`, Ex), xx()
        }))
      }))
    }

    function Th(xx, Ex) {
      console.warn(`${Ao} ${xx}`, Ex)
    }

    function ph() {
      return Ef ??= new kB({
        load: xx => Promise.all([Hx.e(272), Hx.e(76)]).then((() => Hx(54449))).then((Ex => {
          let {
            startPageTexturePackFeed: Hx
          } = Ex;
          return Hx(Th, xx)
        })),
        store: mx.h,
        Dp: xx => {
          pf.then((() => {
            (0, VK.reportTexturePackFeedLoadFailure)(xx, vf)
          }))
        }
      }), Ef
    }
    const hh = xx => ph().follow(xx);

    function Ph() {
      return ph().loaded()
    }
    const Zh = function(xx, Ex, Hx) {
        let Kx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => performance.now(),
          rx = 0;
        return async function(vx, Bx) {
          let ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !0;
          const fx = ++rx,
            cx = Kx() + Ex,
            Tx = await
          function(xx, Ex) {
            let Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {};
            return new Promise((Kx => {
              const rx = setTimeout((() => {
                Kx(null), xx.then((xx => {
                  null !== xx && (xx.joinedWithout(), Hx(xx))
                }))
              }), Ex);
              xx.then((xx => {
                clearTimeout(rx), Kx(xx)
              }))
            }))
          }(xx(vx), Ex, (xx => {
            fx === rx && ox() && Bx(xx, Kx() + Ex).catch((xx => {
              Hx("the texture pack step after the join failed", xx)
            }))
          }));
          return null === Tx ? null : Bx(Tx, cx)
        }
      }((xx => (0, kE.l)(xx) ? ph().request() : ph().forJoin()), UB.c, Th),
      jh = function(xx, Ex) {
        let Hx = !1;
        return {
          setGamePackConfirm: xx => {
            Hx = null !== xx, Ex(xx)
          },
          packStep: (Ex, Kx, rx) => xx(Ex, Kx, (() => Hx && rx()))
        }
      }(Zh, (xx => {
        ph().setGamePackConfirm(xx)
      }));

    function Yh(xx) {
      jh.setGamePackConfirm(xx)
    }

    function Sh() {
      if (IT || null !== sc || null === ic || null === Cc) return;
      const {
        backend: xx,
        canvas: Ex,
        fallbackReason: Hx,
        adapterVendor: Kx
      } = Cc, rx = ic;
      ic = null;
      try {
        sc = rx({
          backend: xx,
          canvas: Ex,
          fallbackReason: Hx,
          adapterVendor: Kx,
          joinedGame: () => IT ? null : Tc,
          canSend: () => !IT && null !== Tc && Tc.conn === ac,
          inGame: Gh,
          shaderPackReach: () => {
            var xx, Ex;
            return null !== (xx = null === (Ex = yf) || void 0 === Ex ? void 0 : Ex.reachInJoinedGame()) && void 0 !== xx ? xx : null
          },
          shaderPackImpl: () => {
            var xx, Ex;
            return null !== (xx = null === (Ex = yf) || void 0 === Ex ? void 0 : Ex.implInJoinedGame()) && void 0 !== xx ? xx : null
          },
          lX: () => gf,
          msaa: () => Nc > 1,
          writeCmd: (xx, Ex, Hx) => null !== Lo && Lo(xx, Ex, Hx),
          takeFailedMeshJobs: () => {
            var xx, Ex;
            return null !== (xx = null === (Ex = af) || void 0 === Ex ? void 0 : Ex.takeFailedMeshJobs()) && void 0 !== xx ? xx : 0
          },
          readLoadCounts: xx => {
            var Ex, Hx;
            return null !== (Ex = null === (Hx = xf) || void 0 === Hx ? void 0 : Hx.readLoadCounts(xx)) && void 0 !== Ex && Ex
          },
          mainStalled: (xx, Ex, Hx, Kx) => {
            (0, VK.reportMainStall)(xx, Ex, Hx, Kx, vf)
          },
          RV: xx => {
            var Ex, Hx, Kx;
            return null !== (Ex = null === (Hx = Jc) || void 0 === Hx || null === (Kx = Hx.RV) || void 0 === Kx ? void 0 : Kx.call(Hx, xx)) && void 0 !== Ex ? Ex : -1
          }
        })
      } catch (vx) {
        console.error(`${Ao} the frame telemetry didn't start`, vx)
      }
    }

    function dh(xx, Ex) {
      try {
        var Hx, Kx, rx;
        const vx = Uc && null !== (Hx = null === (Kx = xf) || void 0 === Kx || null === (rx = Kx.lastHeader) || void 0 === rx ? void 0 : rx.renderPending) && void 0 !== Hx ? Hx : 0;
        (0, xv.h)(Ex, xx, Gh() && !(null !== wB), vx)
      } catch (vx) {
        (0, xv.v)(), console.error(`${Ao} the quality steps stopped`, vx)
      }
    }

    function Gh() {
      return null !== Tc && uT === Tc && !IT
    }

    function uh(xx) {
      const Ex = sc;
      sc = null;
      try {
        null === Ex || void 0 === Ex || Ex.stop()
      } catch {}
      console.error(`${Ao} the frame telemetry threw: it stops`, xx)
    }

    function ah(xx) {
      var Ex, Hx, Kx, rx;
      if ((0, QB.c)().fire(xx), "message" === xx.type) {
        if (Ec++, xx.TT === iH.Xc.ERROR && null !== hc) {
          var vx;
          const {
            text: Ex,
            dropsCache: Hx
          } = (0, fE.k)((new TextDecoder).decode(xx.payload));
          Vc ||= Hx, (null === (vx = Dc) || void 0 === vx ? void 0 : vx.conn) === xx.conn && (Ic = Ex)
        } else if (xx.TT === zH.ic.ResumeComplete) {
          var Bx;
          Ac = xx.conn, xx.conn === tc && (tc = 0, ac = Rc.has(xx.conn) ? 0 : xx.conn), null === (Bx = Gc) || void 0 === Bx || Bx.resume.onResumeComplete(xx.conn)
        }
        return
      }
      xx.phase === iH.G.Left ? Hc = xx.conn : xx.phase === iH.G.Activated && (null === (Ex = Dc) || void 0 === Ex ? void 0 : Ex.conn) === xx.conn ? Dc.activated = !0 : xx.phase === iH.G.Resumed ? function(xx) {
        var Ex, Hx;
        bc = xx;
        const Kx = Gc;
        if (null === Kx || 0 === Kx.heldConn || (null === (Ex = jf) || void 0 === Ex ? void 0 : Ex.conn) !== xx || !jf.resume || null === dc) return;
        console.info(`${Ao} the game resumed on conn ${xx}, waiting for its InitialInfo`);
        const rx = Kx.heldConn;
        Kx.heldConn = 0, jf.resume = !1, dc.conn = xx, (null === (Hx = Yc) || void 0 === Hx ? void 0 : Hx.conn) === rx && (Yc = {
          conn: xx,
          info: Yc.info
        }), xH.d.apply({
          shopInfo: null,
          _shopVersion: ME.d
        })
      }(xx.conn) : xx.phase === iH.G.Held ? function(xx) {
        var Ex;
        const Hx = Gc,
          Kx = null !== (Ex = null === Hx || void 0 === Hx ? void 0 : Hx.pendingHold) && void 0 !== Ex ? Ex : null;
        if (null !== Hx && null !== Kx && Kx.conn === xx) return Hx.pendingHold = null, Hx.heldConn = xx, bc = 0, console.warn(`${Ao} the core holds the game, reconnecting`), void Hx.resume.onDropped(Kx.token);
        if (xx === bc) {
          bc = 0;
          const Ex = xf;
          null === Ex || Ex.isStopped || (console.info(`${Ao} the core held again a resumed game the shell ended before its InitialInfo: closing it again`), zp(Ex, "close", xx))
        }
      }(xx.conn) : xx.phase === iH.G.Closed && (null === (Hx = Gc) || void 0 === Hx || null === (Kx = Hx.pendingHold) || void 0 === Kx ? void 0 : Kx.conn) === xx.conn && (Gc.heldConn === xx.conn ? function(xx) {
        const Ex = xx.heldConn,
          Hx = xx.dropCode;
        mp(xx, "refused"), console.info(`${Ao} the core didn't hold the game through its drop: it hadn't started`), queueMicrotask((() => {
          Mp(Ex, !1), bp(Ex, Hx, "", !0)
        }))
      }(Gc) : Gc.pendingHold = null), xx.phase !== iH.G.Held && xx.phase !== iH.G.Left && xx.phase !== iH.G.Closed || (Rc.add(xx.conn), xx.conn === ac && (ac = 0));
      const ox = Object.keys(iH.G).find((Ex => iH.G[Ex] === xx.phase)),
        fx = 0 === xx.code ? "" : ` (code ${xx.code})`;
      console.info(`${Ao} conn ${xx.conn}: ${null!==ox&&void 0!==ox?ox:xx.phase}${fx}, ${Ec} raw messages so far`), (null === (rx = Tc) || void 0 === rx ? void 0 : rx.conn) !== xx.conn || xx.phase !== iH.G.Left && xx.phase !== iH.G.Closed || Pp(null), jc !== xx.conn || xx.phase !== iH.G.Left && xx.phase !== iH.G.Closed || (jc = null, null === Tc && null === hc && EB.b.setGame(void 0));
      for (const Tx of [...yc]) try {
        Tx(xx.conn, xx.phase, xx.code)
      } catch (cx) {
        (0, NH.k)(cx, `${Ao} a connection listener threw`)
      }
    }
    const Rh = 9e4,
      th = 1e3;

    function Ah() {
      (0, aB.r)(), wT.forget(), null === Tc && null === hc || (0, zK.h)(), queueMicrotask((() => {
        Kh(), (0, VK.flushCrashReports)(uE.d).then(uE.k, uE.k)
      }))
    }

    function bh() {
      const xx = xf;
      null === xx || xx.isStopped || null === jf || sf || !xx.hasPendingCommands() || nh(xx, !1, "budget")
    }

    function Qh(xx) {
      var Ex;
      const Hx = Tc;
      xx.persisted || null === Hx || (null === (Ex = jf) || void 0 === Ex ? void 0 : Ex.conn) !== Hx.conn || jf.left || Hx.leave()
    }

    function nh(xx, Ex, Kx) {
      let rx = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3],
        vx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "other";
      const Bx = sf;
      sf = !0;
      try {
        const ox = xx.rings.net.cursor >= qo;
        ox && "all" !== Kx && !document.hidden && rP("backlog", `a shown tab's net-in is ${xx.rings.net.cursor} bytes behind: one frame reads it all`);
        return function(xx, Ex, Kx, rx, vx, Bx) {
          var ox, fx, cx, Tx, px;
          if (IT) return !1;
          const hx = performance.now();
          if (ZP(xx, Dh), IT || xx.isStopped) return !1;
          Wh() && Mf("modelsIn");
          Jp(), mf = performance.now();
          const Px = mf;
          Hc = null, Kc = !1, (0, Cx.Q)(), null === (ox = nf) || void 0 === ox || ox.beforeFrame(), Zv(mf, xx), (0, Cx.K)(mf, Fh), Cf = !0;
          const Zx = Ex && Oh();
          let Yx;
          try {
            Yx = xx.frame(mf, Zx, Kx)
          } finally {
            Cf = !1
          }
          if (!Yx) return !1;
          const dx = xx.lastFrameKind;
          null === (fx = ET) || void 0 === fx || fx.frame(xx, dx, {
            enteredMs: hx,
            coreStartMs: Px,
            raf: vx,
            nested: Bx,
            skippedAnimationFrames: xc
          }), Bx || (xc = 0);
          zc.observe(null !== (cx = null === (Tx = xx.lastHeader) || void 0 === Tx ? void 0 : Tx.chunksCancelled) && void 0 !== cx ? cx : 0);
          const Gx = (0, uH.c)(dx);
          (function(xx) {
            null !== zB && zB.afterFrame(performance.now(), xx)
          })(Gx), null === (px = HT) || void 0 === px || px.frame(xx, mf), Ex && (tT = Gx);
          Gx && ((0, ZH.b)(mf), jT.frame(mf), QT.end());
          if (null !== sc) try {
            sc.frameRan(xx, mf, performance.now(), dx)
          } catch (ax) {
            uh(ax)
          }
          "drawn" === dx && Lh() && function() {
            for (const xx of [...dB]) xx()
          }();
          xx.forEachNetOut(ih);
          const ux = jf;
          null !== Hc && (null === ux || void 0 === ux ? void 0 : ux.conn) === Hc && zh(ux, TE.l);
          mh(xx), aT.watching && function(xx) {
            const Ex = aT.frame(uT, xx.headerWord(zH.I.LoadSteps));
            if (null === Ex) return;
            setTimeout((() => {
              Tc === Ex && uT !== Ex && (0, jx.v)()
            }), 0)
          }(xx);
          (function(xx) {
            const Ex = 0 !== (xx.headerWord(zH.I.LoadSteps) & zH.T.JoinPreload);
            Ex !== Zc && (Zc = Ex, (0, VK.setCrashAdPreload)(Ex), (0, MK.Z)())
          })(xx), Ex && (! function(xx) {
            var Ex, Kx, rx, vx, Bx;
            if (null === Tc || !Oh()) return;
            const ox = xx.headerWord(zH.I.LoadSteps);
            null === ZT || uT === Tc && !ZT.frame(mf, 0 !== (ox & zH.X.TerrainDrawn)) || (ZT = null);
            if (0 === (ox & zH.T.PlayerBound)) return;
            const fx = xx.lastHeader,
              cx = !Uc || 0 === (null === fx || void 0 === fx ? void 0 : fx.renderPending);
            !fT && cx && (fT = !0, performance.mark(Fo));
            if (uT === Tc) return;
            const Tx = null !== (Ex = null === fx || void 0 === fx ? void 0 : fx.firstView) && void 0 !== Ex ? Ex : iH.cb.NotYet;
            if (Uc && Tx === iH.cb.NotYet) return void(0, Hr.o)();
            if (oT && (!0 !== (null === (Kx = (0, sx.i)()) || void 0 === Kx ? void 0 : Kx.isSessionLive) || !cx)) return;
            var px;
            uT = Tc, QT.shown(), fB().view(), Uc && null !== dc && (0, Rv.e)(dc.game, null !== (px = xx.firstViewTerrainCodes()) && void 0 !== px ? px : []);
            const hx = Tc;
            if (setTimeout((() => {
                if (Tc === hx) {
                  const xx = performance.now();
                  (0, Hr.m)((() => {
                    Tc === hx && (0, jx.u)(xx)
                  }))
                }
              }), 0), null === (rx = yf) || void 0 === rx || rx.playable(), function() {
                clearTimeout(Zf), Zf = setTimeout((() => {
                  Gh() && SP((xx => {
                    let {
                      prefetchWorldgenWorker: Ex
                    } = xx;
                    Ex()
                  }))
                }), eo)
              }(), XH(hx, dP), oT) return;
            oT = !0, YT.done(), jT.shown(), performance.mark(FB.c), null === (vx = HT) || void 0 === vx || vx.view(), (0, tr.q)("render") && Promise.all([Hx.e(104), Hx.e(64)]).then((() => Hx(6972))).then((xx => {
              let {
                renderDebugPlayable: Ex
              } = xx;
              Ex()
            }), (xx => {
              console.warn("The render debug topic didn't load", xx)
            }));
            const Px = Math.round(performance.now()),
              Zx = xx.readViewQueuedPrograms();
            null !== Zx && (0, jx.G)("wasm_view_links", Px, (0, Sx.Fb)(Zx));
            const Yx = null === PT || null === pT ? 0 : Math.max(0, pT - PT),
              dx = null === PT ? null : Math.max(0, Px - PT),
              Gx = Uc ? xx.readFirstViewWait(Yx, null !== dx && void 0 !== dx ? dx : 0) : null;
            null !== Gx && (0, jx.E)(Gx);
            let ux = null;
            if (Uc && Tx !== iH.cb.Drawn) {
              const Ex = Tx === iH.cb.HeldBackstop ? "held_draws" : "long",
                {
                  cause: Hx
                } = Mh(xx);
              if (console.warn(`${Ao} playable at ${Px} ms on the first view's ${Ex} backstop, ${Hx}: it wasn't drawn whole in time`), ux = {
                  backstop: Ex,
                  cause: Hx
                }, (0, jx.G)("wasm_view_backstop", Px, `${Ex}:${Hx}`), "long" === Ex) {
                var ax, Rx;
                const Ex = null !== (ax = null === (Rx = dc) || void 0 === Rx ? void 0 : Rx.game) && void 0 !== ax ? ax : "";
                ZT = new NK.c((() => {
                  const {
                    cause: Hx,
                    census: Kx
                  } = Mh(xx);
                  (0, VK.reportFirstViewNoTerrain)(Ex, Hx, Kx, vf), (0, zE.u)("noTerrain")
                }))
              }
            } else console.info(`${Ao} playable at ${Px} ms${Uc?"":" (no renderer)"}`);
            null === (Bx = ET) || void 0 === Bx || Bx.playable({
              at: Px,
              sinceBoundMs: dx,
              rendererBound: Uc,
              shownBy: ux
            }), setTimeout(Oc, 0), (0, vH.h)().catch((xx => {
              console.error(`${Ao} item sprites didn't load, so item particles show the missing texture`, xx)
            })), mv.d.warm()
          }(xx), Gx && null !== Tc && 0 !== (xx.headerWord(zH.I.LoadSteps) & zH.X.MeshLanded) && (RT = Tc), (0, Lv.h)(null !== Tc && RT === Tc && uT !== Tc), (0, Lv.l)(null !== Tc));
          (0, hK.F)(xx, {
            worldgen: Sf,
            mesh: af
          }),
          function(xx) {
            xx.forEachEvent(Yv);
            for (const Ex of jv) try {
              (0, cv.c)(Ex)
            } catch (ax) {
              if ((0, NH.i)(ax)) {
                xx.crashOn(hK.g, ax);
                break
              }
              console.error(`${pv} an input action listener threw`, ax)
            }
            jv.length = 0
          }(xx), rx && (0, GH.b)();
          return !xx.isStopped
        }(xx, Ex, "all" === Kx || ox, rx, "animationFrame" === vx && !Bx, Bx)
      } finally {
        sf = Bx, Bx || (Of = performance.now(), pp())
      }
    }

    function wh(xx) {
      console.error(`${Ao} a frame-start listener threw`, xx)
    }

    function Dh() {
      var xx, Ex, Hx, Kx;
      null === (xx = Df) || void 0 === xx || xx.drain(Lo, Oo), null === (Ex = Vf) || void 0 === Ex || Ex.drain(Lo), null === (Hx = If) || void 0 === Hx || Hx.drain(performance.now()), Lc(Lo), null === (Kx = qf) || void 0 === Kx || Kx.drain()
    }

    function Fh(xx) {
      console.error(`${Ao} a before-frame listener threw`, xx)
    }

    function Xh(xx) {
      var Ex, Hx;
      const Kx = xf;
      if (null === Kx) return;
      if (Vh()) return void jT.shown();
      const rx = jT.end(xx, performance.now());
      if (null === rx) return;
      const {
        cause: vx,
        census: Bx,
        loadSteps: ox
      } = Mh(Kx), fx = {
        cause: vx,
        bound: 0 !== (ox & zH.T.PlayerBound),
        preload: 0 !== (ox & zH.T.JoinPreload),
        startupLoaded: Oh(),
        renderPending: null !== (Ex = null === (Hx = Kx.lastHeader) || void 0 === Hx ? void 0 : Hx.renderPending) && void 0 !== Ex ? Ex : 0,
        wait: Kx.readFirstViewWait(0, 0),
        canvasEmpty: null !== Cc && (0, CK.d)(Cc.element, Cc.canvas)
      };
      fx.bound && null === fx.wait && console.warn(`${Ao} the first view's wait couldn't be read as the load ended: its report says lacked none`), (0, VK.reportFirstViewUnshown)(GT, rx, fx, Bx, vf), "hidden" !== xx && "pagehide" !== xx || (0, VK.flushCrashReports)(uE.d)
    }

    function qh() {
      document.hidden ? (bT = !0, Xh("hidden")) : jT.pageShown(performance.now())
    }

    function gh() {
      Xh(document.hidden ? "hidden" : "pagehide")
    }

    function Vh() {
      var xx;
      return !0 === (null === (xx = xf) || void 0 === xx ? void 0 : xx.isStopped) || IT || (0, aB.e)()
    }

    function Ih() {
      var xx, Ex, Hx;
      return null !== (xx = null !== (Ex = null === (Hx = dc) || void 0 === Hx ? void 0 : Hx.game) && void 0 !== Ex ? Ex : Pc) && void 0 !== xx ? xx : ""
    }

    function lh() {
      ST || (ST = !0, YT.start(performance.now(), document.hidden, of && null !== xf ? "core_ready" : "boot") && (dT = !0, document.addEventListener("visibilitychange", Uh), window.addEventListener("pagehide", kh), DT && (fx.l.subscribe("leftPlayPage", (() => {
        yh("left")
      })), fx.l.subscribe("joinFailed", (() => {
        YT.done()
      }))), (0, VK.warmCrashCounts)()))
    }

    function yh(xx) {
      var Ex, Hx;
      if (Vh() || "left" !== xx && DT && !(0, ZK.h)(window.location.pathname)) return void YT.done();
      const Kx = performance.now(),
        rx = YT.end(xx, Kx);
      if (null === rx) return;
      const vx = null !== (Ex = null === (Hx = (0, hx.e)()) || void 0 === Hx ? void 0 : Hx.endedAt) && void 0 !== Ex ? Ex : null,
        Bx = (0, hx.f)() ? "showing" : null !== vx && vx >= Kx - rx.waitedMs ? "shown" : "none";
      (0, VK.reportBootUnshown)(Ih(), rx, {
        matchmaking: (0, HH.c)(),
        pack: (0, Yx.c)(),
        videoAd: Bx
      }, vf), "hidden" !== xx && "pagehide" !== xx || (0, VK.flushCrashReports)(uE.d)
    }

    function Uh() {
      document.hidden ? yh("hidden") : YT.pageShown(performance.now())
    }

    function kh() {
      yh(document.hidden ? "hidden" : "pagehide")
    }

    function Mh(xx) {
      const Ex = (0, sx.i)(),
        Hx = (0, sx.p)(),
        Kx = null === Ex || null === Hx ? null : Hx.readDrawCensus(Ex.api),
        rx = xx.headerWord(zH.I.LoadSteps);
      return {
        cause: (0, NK.l)(rx, Kx),
        census: Kx,
        loadSteps: rx
      }
    }
    const Jh = {
      WorldgenQueued: "wasm_worldgen_queued",
      WorldgenGenerated: "wasm_worldgen_generated",
      ChunkRequested: "wasm_chunk_requested",
      ChunkStored: "wasm_chunk_stored",
      MeshLanded: "wasm_mesh_landed",
      PlayerChunk: "wasm_player_chunk",
      TerrainDrawn: "wasm_terrain_drawn"
    };

    function eh(xx) {
      return Object.entries(Jh).filter((Ex => {
        let [Hx] = Ex;
        return 0 !== (xx & zH.X[Hx])
      })).map((xx => {
        let [, Ex] = xx;
        return Ex
      }))
    }

    function mh(xx) {
      var Ex;
      if (oT) return void
      function(xx) {
        var Ex;
        const Hx = !0 === (null === (Ex = Dc) || void 0 === Ex ? void 0 : Ex.activated) ? Dc.join : null,
          Kx = TT.take(xx.headerWord(zH.I.LoadSteps), {
            activated: Hx,
            joining: hc,
            joined: null !== Tc
          });
        if (0 === Kx) return;
        const rx = performance.now();
        for (const vx of eh(Kx))(0, jx.z)(vx, rx)
      }(xx);
      if (null === pT && Oh() && (pT = performance.now()), null === Tc || 0 === (xx.headerWord(zH.I.LoadSteps) & zH.T.PlayerBound) ? PT = null : PT ??= performance.now(), null === hc && null === Tc) return;
      null === pT || hT || (hT = !0, (0, jx.G)("wasm_startup_loaded", pT));
      let Hx = 0;
      null !== Tc ? Hx = -1 : !0 === (null === (Ex = Dc) || void 0 === Ex ? void 0 : Ex.activated) && (Hx = ~zH.X.TerrainDrawn);
      const Kx = xx.headerWord(zH.I.LoadSteps) & Hx & ~cT;
      if (0 === Kx) return;
      cT |= Kx;
      const rx = performance.now();
      0 !== (Kx & zH.X.PlayerChunk) && (YT.done(), jT.playerChunk(rx, document.hidden), GT = Ih(), (0, VK.warmCrashCounts)());
      for (const vx of eh(Kx))(0, jx.G)(vx, rx)
    }

    function Lh() {
      return Uc && Oh()
    }

    function Oh() {
      return lf && Wh()
    }

    function Wh() {
      return null === Df || Df.startupDone
    }

    function ih(xx, Ex) {
      const Hx = jf;
      (null === Hx || void 0 === Hx ? void 0 : Hx.conn) === xx ? zh(Hx, Ex) : Bc++
    }

    function zh(xx, Ex) {
      const {
        ws: Hx
      } = xx;
      return Hx.readyState === WebSocket.OPEN ? (Hx.send(Ex), !0) : Hx.readyState === WebSocket.CONNECTING && xx.pendingBytes + Ex.byteLength <= Uo ? (xx.pending.push(Ex.slice()), xx.pendingBytes += Ex.byteLength, !0) : (Bc++, !1)
    }

    function Nh() {
      return null !== Tc && Lh()
    }

    function Ch() {
      var xx, Ex, Hx, Kx, rx, vx, Bx, ox, fx, cx, Tx, px, hx, Px, Zx, jx, Yx, Sx, dx;
      IT = !0, AT.stop(), QT.end(), (0, mB.endLookDebugTake)(), zB = null, ep(), (0, Cx.P)().unlockPointer(), (0, Cx.L)(null), null === (xx = wf) || void 0 === xx || xx(), wf = null, null === (Ex = (0, sx.p)()) || void 0 === Ex || Ex.followCursorAim(null), (0, GH.z)(), (0, sx.g)(), rf.stop(), null === (Hx = rT) || void 0 === Hx || Hx(), rT = null, null === (Kx = vT) || void 0 === Kx || Kx(), vT = null, null === (rx = BT) || void 0 === rx || rx(), BT = null,
        function() {
          var xx;
          vB = null, BB = null, null === (xx = oB) || void 0 === xx || xx.sessionStopped()
        }(), null === (vx = sc) || void 0 === vx || vx.stop(), sc = null, null === (Bx = xT) || void 0 === Bx || Bx.stop(), xT = null, (0, Kr.k)(null), null === (ox = Yf) || void 0 === ox || ox(), Yf = null, null === (fx = Sf) || void 0 === fx || fx.stop(), Sf = null, null === (cx = af) || void 0 === cx || cx.stop(), af = null, null !== (Tx = Hf) && void 0 !== Tx && null !== (px = Tx.textures) && void 0 !== px && px.assets && (0, Cv.l)(null), null === (hx = Hf) || void 0 === hx || hx.stop(), Hf = null, Kf = null;
      const Gx = Rf;
      Rf = null, Gx && (Gx.stop(), hP(Gx)), null === (Px = Vf) || void 0 === Px || Px.dispose(), Vf = null, null === (Zx = If) || void 0 === Zx || Zx.dispose(), If = null, Df = null, null === (jx = Xf) || void 0 === jx || jx(), Xf = null, null === (Yx = Qf) || void 0 === Yx || Yx(), Qf = null, null !== Nf && (clearTimeout(Nf), Nf = null), null === (Sx = nf) || void 0 === Sx || Sx.stop(), nf = null, Bp(), EB.b.release(), Ip();
      const ux = qf;
      qf = null;
      try {
        null === ux || void 0 === ux || ux.dispose()
      } catch (ax) {
        console.warn(`${Ao} the sky's images didn't release`, ax)
      }(0, Ov.f)(null), null === (dx = Co) || void 0 === dx || dx.pagePreviews().endSession(null === (0, JE.q)())
    }

    function sh(xx) {
      if (!(0, cx.f)() || null !== MT) return;
      let Ex = null,
        Hx = null,
        Kx = !1,
        rx = !1;
      const vx = {
        cancel: () => {
          var xx;
          Kx = !0, rx || fB().releaseHeld(), null !== Ex && (clearTimeout(Ex), Ex = null), null === (xx = Hx) || void 0 === xx || xx(), Hx = null, MT === vx && (MT = null)
        }
      };
      MT = vx;
      let Bx = performance.now();
      const ox = () => {
          Ex = setTimeout(fx, 500)
        },
        fx = () => {
          var fx, Tx;
          if (Ex = null, Kx) return;
          const px = (hx = function(xx) {
            var Ex, Hx;
            const Kx = xf;
            return {
              on: (0, cx.f)(),
              playPage: DT,
              sessionLive: of && null !== Kx && !Kx.isStopped && !IT && !kT,
              inGame: null !== Tc || null !== hc || null !== Dc,
              replay: xx,
              leaveShown: null !== qc || null !== Gc,
              socketOpen: null !== jf && !jf.left,
              leaveUnwalked: Kc || sf || Cf,
              previewsOpen: null !== Co && !Co.pagePreviews().canDropInstance(),
              previewsStopped: null !== (Ex = null === (Hx = Co) || void 0 === Hx ? void 0 : Hx.pagePreviews().isStopped) && void 0 !== Ex && Ex,
              loaderCan: (0, eE.d)()
            }
          }(xx())).on ? hx.playPage ? hx.sessionLive ? hx.inGame ? {
            reason: "inGame",
            wait: "never"
          } : hx.replay ? {
            reason: "replay",
            wait: "never"
          } : hx.leaveShown ? {
            reason: "leaveShown",
            wait: "never"
          } : hx.loaderCan ? hx.previewsStopped ? {
            reason: "previewsStopped",
            wait: "never"
          } : hx.socketOpen ? {
            reason: "socketOpen",
            wait: "poll"
          } : hx.leaveUnwalked ? {
            reason: "leaveUnwalked",
            wait: "poll"
          } : hx.previewsOpen ? {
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
          var hx;
          if (null === px) return rx = !0, vx.cancel(), void
          function() {
            var xx, Ex, Hx, Kx, rx, vx, Bx, ox;
            const fx = xf;
            if (null === fx) return;
            const cx = performance.now();
            let Tx = null;
            try {
              Tx = (0, JE.t)()
            } catch {
              Tx = null
            }
            const px = null === Tx ? 0 : Tx.buffer.byteLength / 1048576;
            fx.retire(), Ch(), null === (xx = UT) || void 0 === xx || xx(), UT = null;
            const hx = null === (Ex = null === (Hx = Co) || void 0 === Hx ? void 0 : Hx.pagePreviews().dropInstance()) || void 0 === Ex || Ex;
            null === (Kx = yT) || void 0 === Kx || null === (rx = Kx.__destroy_into_raw) || void 0 === rx || rx.call(Kx), yT = null, xf = null, Bf = null, Lo = null, Oo = null, Uc = !1, Jc = null, kc = null, Cc = null, yf = null, lf = !1, sT.forgetInstance(), null === (vx = Co) || void 0 === vx || vx.pageBuiltInAnimationPack().forgetInstance(), null === (Bx = VH.wasmNetReady) || void 0 === Bx || Bx.call(VH, (() => 0)), delete window[IB], tf = null;
            const Px = qT;
            if (qT = null, gT = null === Px ? 0 : RH(Px), null === (ox = XT) || void 0 === ox || ox.remove(), XT = null, !hx) return void rh("the previews kept the page's renderer as the core recycled");
            try {
              var Zx;
              null === (Zx = Tx) || void 0 === Zx || Zx.grow(0)
            } catch (jx) {
              console.warn(`${Ao} the old core's memory would not detach its views`, jx)
            }
            if (!(0, eE.q)()) return void rh("the loader kept the core's instance as it recycled");
            Tx = null, of = !1, pf = Tf(), IT = !1, kT = !0, JT++, rf.resume(), (0, aB.c)(), globalThis.__bloxdCoreRecycles = JT, console.info(`${Ao} core recycled: ${px.toFixed(1)} MiB wasm memory dropped in ${Math.round(performance.now()-cx)} ms`)
          }();
          const Px = null !== (fx = null === (Tx = Co) || void 0 === Tx ? void 0 : Tx.pagePreviews()) && void 0 !== fx ? fx : null;
          if ("previews" !== px.wait || null === Px) return "poll" !== px.wait || performance.now() - Bx >= 15e3 ? (vx.cancel(), void console.info(`${Ao} core kept: ${px.reason}`)) : void ox();
          Hx = Px.onIdle((() => {
            Hx = null, Kx || (Bx = performance.now(), ox())
          }))
        };
      (0, cx.d)().then((xx => {
        if (!Kx) {
          if (null !== xx) return vx.cancel(), void console.info(`${Ao} core kept: ${xx}`);
          Bx = performance.now(), ox()
        }
      }))
    }

    function xP() {
      rf.freeSounds()
    }

    function EP() {
      var xx;
      if (null === (xx = MT) || void 0 === xx || xx.cancel(), !kT) return;
      kT = !1;
      const Ex = performance.now();
      NT(lT, (() => {})), pf.then((xx => {
        console.info(`${Ao} core rebooted after recycle ${JT}: ${null===xx?"failed":"running"} in ${Math.round(performance.now()-Ex)} ms`)
      }))
    }

    function HP(xx, Ex) {
      var Hx, Kx;
      const rx = null !== (Hx = null === (Kx = Rf) || void 0 === Kx ? void 0 : Kx.details()) && void 0 !== Hx ? Hx : {},
        vx = xx.site === Qo || xx.site === no || xx.site === VK.RENDER_RELOAD_SITE || xx.site === wo ? xx.error instanceof WebAssembly.RuntimeError || xx.error instanceof vK.d : !(0, cK.G)(xx.error) && (0, hK.B)(xx);
      vx && xx.error instanceof Error && (0, JE.Z)(xx.error);
      const Bx = vx || xx.site === hK.s ? (0, VK.readTrap)(xx.error) : null,
        ox = null !== Bx && (0, sH.f)(Bx.kind, Bx.refusedBytes) ? Bx.refusedBytes : 0,
        fx = (0, FK.o)(),
        cx = null === tf ? (0, Mv.m)(function() {
          try {
            return (0, JE.t)().buffer.byteLength
          } catch {
            return 0
          }
        }(), ox, fx) : tf.ceilingMayRefuse(ox, fx),
        Tx = ox > 0 && !cx && vh() && !(0, aB.e)() ? (0, FK.r)() : void 0;
      var px;
      if (Ch(), (0, aB.e)()) return wT.releaseNow(), console.warn(`${Ao} the session stopped at ${xx.site} as the page reloads`, xx.error), void((0, cK.G)(xx.error) || (null === (px = xx.header) || void 0 === px ? void 0 : px.lastError) === iH.J.CoreBusy || (0, VK.reportStoppedCore)(xx, Ex, Bx, {
        memoryDetails: rx,
        memoryStep: Tx
      }));
      (0, VK.showCrash)(xx, Ex, Bx, {
        memoryDetails: rx,
        memoryStep: Tx
      })
    }

    function KP(xx) {
      var Ex, Hx;
      let {
        text: Kx,
        reload: rx,
        stillBlocked: vx
      } = xx;
      if (VT) return;
      VT = !0, YT.done(), (0, MK.kb)(), null === (Ex = qc) || void 0 === Ex || Ex.abort(), qc = null, EB.b.release();
      const Bx = DT ? null !== (Hx = Kx.cancel) && void 0 !== Hx ? Hx : "general:back" : null;
      !async function(xx, Ex, Hx) {
        let Kx = xx;
        for (; await lE(Kx) && Ex;) {
          if (null === Hx || AH(!1) || AH(!0)) return void(0, uE.k)();
          Kx = Hx
        }
        DT && (0, uE.h)("/")
      }({
        ...Kx,
        cancel: Bx
      }, rx, null === vx ? null : {
        ...vx,
        cancel: Bx
      })
    }

    function rP(xx, Ex) {
      const Hx = performance.now();
      return !(Hx - rc[xx] < ko) && (rc[xx] = Hx, console.warn(`${Ao} ${Ex}`), !0)
    }

    function vP(xx) {
      const {
        input: Ex,
        net: Hx,
        worker: Kx
      } = xx.rings, rx = xx.optionsDropped, vx = Ex.dropped + rx + Hx.dropped + Kx.dropped + Bc;
      vx !== vc && rP("dropped", `${vx} records dropped so far (input ${Ex.dropped}, options ${rx}, net ${Hx.dropped}, worker ${Kx.dropped}, net-out ${Bc})`) && (vc = vx)
    }

    function BP() {
      var xx, Ex;
      const Hx = (0, kK.f)();
      if (null === Hx) return null;
      const Kx = (0, KB.f)((0, iK.k)(Hx), fB().distanceCeiling());
      return {
        ...Kx,
        horizontal: Math.min(Kx.horizontal, null !== (xx = null === (Ex = Rf) || void 0 === Ex ? void 0 : Ex.shedDistanceInUse()) && void 0 !== xx ? xx : 1 / 0)
      }
    }
    const oP = new WeakSet;

    function fP(xx) {
      var Ex, Hx;
      return {
        samples: Uc ? Nc : null,
        sunShadows: xx,
        renderDistance: null !== (Ex = null === (Hx = BP()) || void 0 === Hx ? void 0 : Hx.horizontal) && void 0 !== Ex ? Ex : null
      }
    }

    function cP(xx) {
      Pc = xx, (0, MK.Z)()
    }

    function TP() {
      var xx, Ex, Hx;
      const Kx = BP();
      return {
        ...null === (xx = Rf) || void 0 === xx ? void 0 : xx.pageKillSnapshot(),
        renderDistance: null !== (Ex = null === Kx || void 0 === Kx ? void 0 : Kx.horizontal) && void 0 !== Ex ? Ex : null,
        renderDistanceVertical: null !== (Hx = null === Kx || void 0 === Kx ? void 0 : Kx.vertical) && void 0 !== Hx ? Hx : null,
        chunkCap: Af,
        budgetBasis: bf,
        renderBackend: (0, aB.G)(),
        adPreload: Zc,
        ...fB().snapshot(),
        ...JT > 0 && {
          coreRecycles: JT
        },
        ...(0, JK.d)(Pc)
      }
    }

    function pP() {
      var xx, Ex, Hx, Kx;
      if (null === Rf) return kT ? function() {
        const xx = new JB.b(null, {
            storedChunks: () => 0,
            gpuBytes: () => gT,
            jsHeapBytes: JB.i,
            jsHeapFloorBytes: (0, JB.f)((0, LK.c)())
          }),
          Ex = (0, JE.V)() ? (0, JE.t)().buffer.byteLength : 0;
        return xx.read(Ex), {
          wasmMainMiB: Math.round(Ex / 1048576 * 10) / 10,
          wasmWorkersMiB: 0,
          coreRecycles: JT,
          ...xx.snapshot(),
          renderBackend: (0, aB.G)(),
          dpr: window.devicePixelRatio
        }
      }() : {};
      const rx = null !== (xx = null === (Ex = Cc) || void 0 === Ex ? void 0 : Ex.canvas) && void 0 !== xx ? xx : null;
      return {
        ...Rf.pageKillSnapshot(),
        renderBackend: (0, aB.G)(),
        canvasW: null !== (Hx = null === rx || void 0 === rx ? void 0 : rx.width) && void 0 !== Hx ? Hx : null,
        canvasH: null !== (Kx = null === rx || void 0 === rx ? void 0 : rx.height) && void 0 !== Kx ? Kx : null,
        canvasMP: null === rx ? null : Math.round(rx.width * rx.height / 1e5) / 10,
        dpr: window.devicePixelRatio,
        msaa: null === rx ? null : Nc,
        ...JT > 0 && {
          coreRecycles: JT
        }
      }
    }

    function hP(xx) {
      var Ex;
      console.info(`${Ao} wasm memory at the session's end`, xx.details());
      const {
        wasmMainMiB: Hx,
        wasmWorkersMiB: Kx,
        peakStoredChunks: rx
      } = xx.pageKillSnapshot(), vx = navigator.deviceMemory;
      (0, dx.logClientMeasurement)("wasm_memory_end", {
        wasmMainMiB: Hx,
        wasmWorkersMiB: Kx,
        peakStoredChunks: rx
      }, {
        client: "wasm",
        renderBackend: null !== (Ex = (0, aB.G)()) && void 0 !== Ex ? Ex : "none",
        os: (0, eK.getOperatingSystem)(),
        deviceMemory: String(null !== vx && void 0 !== vx ? vx : "unreported")
      })
    }

    function PP() {
      null !== Rf && (Rf.refreshStats(), hP(Rf))
    }

    function ZP(xx, Ex) {
      if (!xx.isStopped) try {
        Ex()
      } catch (Hx) {
        xx.crash(hK.u, Hx)
      }
    }

    function jP() {
      return df ??= Hx.e(96).then((() => Hx(54456))).catch((xx => {
        throw df = null, xx
      })), df
    }
    async function YP() {
      const {
        createWorldgenWorker: xx,
        worldgenWorkerReady: Ex
      } = await jP();
      return await Ex(), xx
    }

    function SP(xx) {
      var Ex;
      null === (Ex = df) || void 0 === Ex || Ex.then(xx, (() => {}))
    }
    const dP = {
      joined: () => Tc,
      halted: () => IT
    };

    function GP() {
      return performance.now() - Math.max(Of, Wf) >= Mo
    }

    function uP(xx) {
      const Ex = document.hidden || zf ? "all" : "budget";
      zf = !0;
      const Hx = nh(xx, !1, Ex);
      var Kx;
      Hx && (vP(xx), null === (Kx = Rf) || void 0 === Kx || Kx.afterFrame());
      return Hx
    }

    function aP(xx) {
      xx.isStopped || 0 === xx.rings.net.cursor || GP() && !uP(xx) || xx.rings.net.cursor > 0 && performance.now() - Wf >= Mo / 2 && function(xx) {
        Nf ??= setTimeout((() => {
          Nf = null, aP(xx)
        }), Mo)
      }(xx)
    }

    function RP(xx, Ex) {
      return async function(xx, Ex, Hx) {
        let {
          stop: Kx,
          stillWanted: rx,
          beforeReload: vx
        } = Hx;
        const Bx = await (0, av.o)(xx, {
          stillWanted: rx,
          beforeReload: async () => {
            Kx(), await Promise.all([(0, VK.flushCrashReports)(uE.d), null === vx || void 0 === vx ? void 0 : vx()])
          },
          reload: uE.k
        });
        return Bx || Ex(), Bx
      }(xx, Ex, {
        ...arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        stop: Ch
      })
    }
    let tP = !1;

    function AP() {
      return tP = !0, async function(xx, Ex, Kx) {
        const {
          gamePackSource: rx
        } = await Hx.e(150).then((() => Hx(42455)));
        await jh.packStep(xx, ((Hx, vx) => Hx.packForGame(xx, rx(Ex), vx, Kx)), Kx)
      }(...arguments)
    }

    function bP(xx) {
      ! function(xx, Ex) {
        xx((xx => {
          null === xx || void 0 === xx || xx.subscribe((xx => {
            let {
              pack: Hx,
              gameSource: Kx
            } = xx;
            Ex(null === Kx || null === Hx ? null : {
              pack: Hx,
              source: "" === Kx ? null : Kx
            })
          }))
        }))
      }(hh, xx)
    }
    let QP = !1,
      nP = null,
      wP = !1,
      DP = !1;

    function FP() {
      var xx;
      QP || (QP = !0, VE = (xx, Ex) => (0, bE.E)(QE.c.get().getCurrentLanguageCode(), xx, Ex), zT("play", dE), (0, Px.m)(new mP), ox.gameBridge.attach(oE), lP().catch((() => {})), (0, sx.r)((xx => {
        DE(xx.setTextHost)
      })), xx = gP, gc.add(xx), function(xx) {
        for (const Ex of Uf) xx(Ex);
        kf.add(xx)
      }((xx => {
        qP(XP[xx])
      })))
    }
    const XP = {
      booted: vx.q.INITIALISE_NOA,
      texturesIn: vx.q.REGISTRATION,
      modelsIn: vx.q.SETUP_LIFEFORMS
    };

    function qP(xx) {
      fx.l.ap("matchmakeAndPlayStepCompleted", {
        step: xx,
        totalSubSteps: 1
      })
    }

    function gP(xx) {
      if (!wP) return;
      const {
        gameNameWithVariation: Ex,
        lobbyName: Hx
      } = (0, Px.c)();
      if (xx.code === Kx.e.serverUpdating.code && !(0, Px.h)()) return (new mP).leaveLive(), void IP(Ex, Hx);
      Ox.d.leftGame(Ex, xx.code), fx.l.ap("unwantedLeftGame", {
        reason: VP(xx),
        requiresRefresh: xx.requiresRefresh,
        canReconnect: null !== xx.reconnect,
        automaticallyReconnect: xx.reconnecting,
        canPlayAgain: xx.canPlayAgain,
        gameNameWithVariation: Ex,
        lobbyName: Hx,
        leaveCode: xx.code
      }), (new mP).leaveLive()
    }

    function VP(xx) {
      return null !== xx.reasonKey ? {
        translationKey: xx.reasonKey
      } : "gameOrPluginKick" === xx.name ? (0, yE.c)(xx.reason) : `You have disconnected from the server.\n${xx.reason}`
    }

    function IP(xx, Ex) {
      var Kx;
      Kx = (0, Tx.x)(xx, Ex), Promise.resolve().then((() => Hx(1845))).then((xx => {
        let {
          navigatePreserveSearch: Ex
        } = xx;
        Ex(Kx)
      })).catch((xx => {
        console.warn("[bloxd-wasm-client] the page's router didn't navigate: loading the page instead", xx), (0, uE.h)(Kx)
      }))
    }

    function lP() {
      return nP ??= Promise.all([Hx.e(97), Hx.e(101), Hx.e(98), Hx.e(100), Hx.e(102), Hx.e(99), Hx.e(119), Hx.e(313), Hx.e(314), Hx.e(118), Hx.e(296), Hx.e(285), Hx.e(123), Hx.e(61)]).then((() => Hx(42405))).then((xx => {
        try {
          xx.attachPlayGameSources()
        } catch (Ex) {
          throw console.error("[bloxd-wasm-client] the play sources did not attach", Ex),
            function(xx) {
              pf.then((Ex => {
                null === Ex || Ex.isStopped || IT ? console.warn(`${Ao} the play sources threw as they attached, after the client stopped`, xx) : HP({
                  site: wo,
                  error: xx,
                  header: null
                }, vf)
              }))
            }(Ex), Ex
        }
      }), (xx => {
        throw nP = null, new sx.e(xx)
      })), nP
    }

    function yP() {
      const xx = (0, cE.d)().catch((xx => {
        throw new sx.e(xx)
      }));
      return Promise.all([lP(), xx]).then((() => {}))
    }
    async function UP(xx, Ex) {
      FP(), tP = !0, wP = !0;
      let Hx = {
          place: xx.place,
          matchedAt: xx.matchedAt
        },
        Bx = xx.place.gameNameWithVariation;
      const ox = (0, hx.f)();
      let fx = null;
      const cx = await Ep({
        matchmake: async () => {
          let Ex = Hx;
          if (Hx = null, null === Ex) {
            const Hx = await xx.rematch();
            if (Hx.isError()) throw fx = Hx.asError().forward(), new Error(Hx.asError().message);
            Ex = {
              place: Hx.getValue(),
              matchedAt: performance.now()
            }
          }
          Bx = Ex.place.gameNameWithVariation, await (0, Yx.d)();
          return {
            target: await (0, hE.d)(xx.userContext, Ex.place, Ph(), ox),
            matchedAt: Ex.matchedAt,
            freshMs: hE.b
          }
        },
        pageReady: yP,
        onFailure: (xx, Ex) => {
          null === fx && function(xx, Ex) {
            YT.done(), (0, VK.reportPageJoinFailure)(xx, vf, Ex)
          }(xx, {
            sinceJoinStartMs: Ex,
            game: Bx
          })
        },
        rejoin: () => () => {},
        invalidateTrafficCode: () => xx.userContext.invalidateTrafficCode(),
        signal: Ex
      });
      switch (cx.kind) {
        case "joined":
          if (ox) {
            setTimeout((() => {
              kx.ready()
            }), 0);
            const {
              game: xx
            } = cx;
            (0, hx.o)((() => {
              xx.endJoinAd() && ((0, jx.x)(), kx.adEnded())
            }))
          }
          return DP || (DP = !0, mx.j.setItem(Jx.Mb, mx.j.getItem(Jx.Mb) + 1), (0, ex.is99NightsCrazyGamesBundle)() && mx.j.setItem(Jx.Lb, mx.j.getItem(Jx.Lb) + 1)), wP ? (qP(vx.q.CONNECT_TO_GAME_SERVER), qP(vx.q.SHADER_PACK), function() {
            var xx, Ex;
            return null !== (xx = null === (Ex = yf) || void 0 === Ex ? void 0 : Ex.runsInJoinedGame()) && void 0 !== xx && xx
          }() && (0, Mx.reportShaderPackSession)(xx.userContext, Bx).catch((xx => {
            console.error("Failed to report the shader pack session", xx)
          })), function() {
            const xx = function() {
              var xx, Ex;
              return null !== (xx = null === (Ex = yf) || void 0 === Ex ? void 0 : Ex.couldntRunInJoinedGame()) && void 0 !== xx ? xx : null
            }();
            null !== xx && (0, Mx.reportShaderPackCouldntRun)(xx)
          }(), rx.b.value(void 0)) : eP("The server ended the game as it joined");
        case "failed":
          if (!cx.reloading) {
            if (null !== fx) return fx;
            if ((cx.error instanceof TE.o || cx.error instanceof TE.e) && cx.error.code === Kx.e.serverUpdating.code) {
              if (Ex.aborted) return eP("Left the game while it loaded");
              const {
                gameNameWithVariation: xx,
                lobbyName: Hx
              } = (0, Px.c)();
              return IP(xx, Hx), eP("The server is updating")
            }
            return cx.error instanceof GE.b ? rx.b.errorWithCode(cx.error.messageKey, vx.q.SHADER_PACK, {
              severity: "medium"
            }) : rx.b.errorWithCode(function(xx) {
              if (xx instanceof TE.x || xx instanceof zx.d) return xx.message;
              if (kP(xx)) return (0, fE.g)(xx.code, xx.serverText);
              return fE.c
            }(cx.error), vx.q.CONNECT_TO_GAME_SERVER, {
              error: MP(cx.error) ? cx.error : void 0,
              severity: JP(cx.error),
              gameServerUnreachable: (0, pE.e)(cx.error),
              joinFailure: (0, pE.l)(cx.error),
              rematch: (0, Wx.b)(cx.error),
              gameRefused: (0, ix.e)(cx.error)
            })
          }
          return eP("Reloading into the new build");
        case "stopped":
          return eP("The game client stopped, and shows why");
        case "SK":
          return eP("Left the game while it loaded")
      }
    }

    function kP(xx) {
      return xx instanceof TE.o || xx instanceof TE.e && "attach" !== xx.stage
    }

    function MP(xx) {
      return !(xx instanceof TE.x) && !kP(xx) && void 0 === (0, pE.e)(xx)
    }

    function JP(xx) {
      return kP(xx) ? xx instanceof TE.e && (0, fE.d)(xx.code).requiresRefresh ? "medium" : "low" : MP(xx) || xx instanceof TE.x ? "medium" : "low"
    }

    function eP(xx) {
      return rx.b.errorWithCode(xx, vx.q.CONNECT_TO_GAME_SERVER, {
        severity: "low",
        SK: !0
      })
    }
    class mP {
      leave(xx) {
        if ((0, Nx.c)()) {
          var Ex, Hx;
          if ((0, Bx.d)()) return;
          (0, Zx.b)(!0 === (null === (Ex = (0, Nx.n)()) || void 0 === Ex || null === (Hx = Ex.currentViewer) || void 0 === Hx ? void 0 : Hx.unsavedChanges), xx)
        } else this.leaveLive()
      }
      leaveLive() {
        var xx;
        tP && (null === (xx = Ph()) || void 0 === xx || xx.endGamePack());
        if (!wP) return;
        wP = !1, (0, Lx.g)();
        try {
          var Ex;
          null === (Ex = (0, sx.p)()) || void 0 === Ex || Ex.clearWasmCameraScreen()
        } catch (Kx) {
          console.error("[bloxd-wasm-client] the camera screen didn't clear", Kx)
        }
        const {
          gameNameWithVariation: Hx
        } = (0, Px.c)();
        try {
          Yp((0, cx.f)())
        } finally {
          (0, Px.p)({
            websocketUrl: null
          }), fx.l.ap("leaveGame", {
            gameNameWithVariation: Hx
          }), (0, px.T)(), sh(Nx.c)
        }
      }
      isReplay() {
        return (0, Nx.c)()
      }
    }
  },
  42303: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      e: () => rx,
      g: () => Kx,
      k: () => ox,
      m: () => Bx
    });
    const Kx = 12e4,
      rx = 3e4,
      vx = {
        hidden: () => "undefined" !== typeof document && document.hidden,
        listen: xx => "undefined" === typeof document ? () => {} : (document.addEventListener("visibilitychange", xx), () => {
          document.removeEventListener("visibilitychange", xx)
        })
      };

    function Bx(xx) {
      return `it sent no start within ${Math.round(xx)} ms`
    }
    class ox {
      constructor(xx, Ex) {
        let Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => performance.now(),
          Kx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : vx;
        this.timeoutMs = xx, this.onTimeout = Ex, this.now = Hx, this.visibility = Kx, this.timer = null, this.counted = 0, this.step = null, this.unlisten = void 0, this.unlisten = Kx.listen((() => {
          this.onVisibility()
        })), Kx.hidden() || this.next()
      }
      cancel() {
        this.pause(), this.unlisten()
      }
      onVisibility() {
        this.visibility.hidden() ? (this.counted += this.credit(), this.pause()) : null === this.timer && this.next()
      }
      credit() {
        const xx = this.step;
        return null === xx ? 0 : Math.min(this.now() - xx.at, xx.ms)
      }
      pause() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null), this.step = null
      }
      next() {
        const xx = this.timeoutMs - this.counted;
        if (xx <= 0) return void this.arm(1e3, (() => {
          this.cancel(), this.onTimeout(this.counted)
        }));
        const Ex = Math.min(xx, 5e3);
        this.step = {
          at: this.now(),
          ms: Ex
        }, this.arm(Ex, (() => {
          this.counted += this.credit(), this.step = null, this.next()
        }))
      }
      arm(xx, Ex) {
        this.timer = setTimeout((() => {
          this.timer = null, Ex()
        }), xx)
      }
    }
  },
  37376: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      d: () => rx
    });
    var Kx = Hx(873);

    function rx(xx) {
      return [Math.max(Kx.f.maxChunkHorizAddDistance, xx[0]), Math.max(Kx.f.maxChunkVertAddDistance, xx[1])]
    }
  },
  42237: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      e: () => Kx
    });
    const Kx = {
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
for (const xx in modules) Object.freeze(modules[xx]);