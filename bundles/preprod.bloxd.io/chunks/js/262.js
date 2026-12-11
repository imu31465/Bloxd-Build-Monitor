export const id = 262;
export const ids = [262];
export const modules = {
  40418: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      c: () => vx
    });
    var Kx = Hx(76),
      rx = Hx(5231);

    function vx(xx, Ex, Hx) {
      const vx = (0, Kx.useRef)(null),
        {
          width: Bx,
          height: ox
        } = (0, rx.d)(xx);
      (0, Kx.useEffect)((() => {
        const Hx = Ex(xx.current);
        return vx.current = Hx, () => {
          Hx.close(), vx.current = null
        }
      }), [xx, Ex]), (0, Kx.useEffect)((() => {
        Bx <= 0 || ox <= 0 || vx.current.resize(Bx, ox)
      }), [Bx, ox]), (0, Kx.useEffect)((() => {
        vx.current.show(Hx)
      }), [Hx])
    }
  },
  40395: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      b: () => hx,
      c: () => px,
      g: () => fx
    });
    var Kx = Hx(40402),
      rx = Hx(40397);

    function vx(xx, Ex) {
      let [Hx, Kx, rx] = xx;
      return [0, .5, 1].map((xx => ({
        timeFraction: xx,
        rotation: {
          kr: "catmull-rom-spline",
          point: [Hx, Kx, rx + (.5 === xx ? Ex : 0)]
        }
      })))
    }

    function Bx(xx, Ex, Hx) {
      return {
        Vr: 3200,
        loop: !0,
        lr: {
          Root: {
            timeline: [0, .5, 1].map((xx => ({
              timeFraction: xx,
              position: {
                kr: "catmull-rom-spline",
                point: [0, .5 === xx ? .18 : 0, 0]
              }
            })))
          },
          HeadMesh: {
            timeline: [0, .25, .75, 1].map((xx => ({
              timeFraction: xx,
              rotation: {
                kr: "catmull-rom-spline",
                point: [0, .25 === xx ? .12 : .75 === xx ? -.12 : 0, 0]
              }
            })))
          },
          ArmLeftMesh: {
            timeline: vx(xx, Hx)
          },
          ArmRightMesh: {
            timeline: vx(Ex, -Hx)
          }
        }
      }
    }
    const ox = Bx([0, 0, 0], [0, 0, 0], .07),
      fx = (0, rx.d)((0, Kx.f)(ox), "mobIdle"),
      cx = Bx([-.2 * Math.PI, -.15 * Math.PI, 0], [-.1 * Math.PI, .18 * Math.PI, 0], .02),
      Tx = Bx([-.4 * Math.PI, -.15 * Math.PI, 0], [-.3 * Math.PI, .18 * Math.PI, 0], .02),
      px = (0, rx.d)((0, Kx.f)(cx), "gunReady"),
      hx = (0, rx.d)((0, Kx.f)(Tx), "gunAimed")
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
  40397: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      d: () => rx,
      f: () => vx
    });
    const Kx = new WeakMap;

    function rx(xx, Ex) {
      return Kx.set(xx, Ex), xx
    }

    function vx(xx) {
      var Ex;
      return null !== (Ex = Kx.get(xx)) && void 0 !== Ex ? Ex : null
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
  37555: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      c: () => Kx.c,
      g: () => Bx,
      k: () => Kx.f
    });
    var Kx = Hx(37564);
    class rx {
      constructor(xx) {
        this.load = xx, this.loaded = null, this.loading = null
      }
      run(xx) {
        return null !== this.loaded ? xx(this.loaded) : (this.loading ??= this.load().then((xx => (this.loaded = xx, xx)), (xx => {
          throw this.loading = null, xx
        })), this.loading.then(xx))
      }
    }
    class vx {
      constructor() {
        this.client = "js", this.sharesCharacter = !0, this.mobScene = new rx((() => Promise.all([Hx.e(97), Hx.e(132), Hx.e(101), Hx.e(98), Hx.e(100), Hx.e(102), Hx.e(99), Hx.e(324), Hx.e(305), Hx.e(304), Hx.e(104), Hx.e(238), Hx.e(130), Hx.e(293), Hx.e(241), Hx.e(154), Hx.e(204), Hx.e(103), Hx.e(323), Hx.e(121), Hx.e(284)]).then((() => Hx(42630))))), this.characterScene = new rx((() => Promise.all([Hx.e(97), Hx.e(132), Hx.e(101), Hx.e(98), Hx.e(100), Hx.e(102), Hx.e(99), Hx.e(196), Hx.e(324), Hx.e(305), Hx.e(304), Hx.e(104), Hx.e(238), Hx.e(260), Hx.e(130), Hx.e(293), Hx.e(125), Hx.e(241), Hx.e(154), Hx.e(204), Hx.e(103), Hx.e(323), Hx.e(121), Hx.e(203)]).then((() => Hx(43617)))))
      }
      openMob(xx) {
        return this.mobScene.run((Ex => Ex.openMobPreview(xx)))
      }
      openPet(xx) {
        return this.mobScene.run((Ex => Ex.openPetPreview(xx)))
      }
      openMobLineup(xx) {
        return this.mobScene.run((Ex => Ex.openMobLineupPreview(xx)))
      }
      openCharacter(xx, Ex) {
        return this.characterScene.run((Hx => Hx.openCharacterPreview(xx, Ex)))
      }
    }

    function Bx(xx) {
      return Kx.f.openMobLineup(xx)
    }
    Kx.f.setDefaultHost((() => new vx))
  },
  66736: (xx, Ex, Hx) => {
    Hx.r(Ex), Hx.d(Ex, {
      FrontlineMvpLineup: () => Tx
    });
    var Kx = Hx(76),
      rx = Hx(1311),
      vx = Hx.n(rx),
      Bx = Hx(37555),
      ox = Hx(40395),
      fx = Hx(40418),
      cx = Hx(1482);
    const Tx = (0, Kx.memo)((function(xx) {
      let {
        players: Ex,
        className: Hx
      } = xx;
      const rx = (0, Kx.useRef)(null),
        Tx = (0, Kx.useMemo)((() => Ex.map((xx => {
          let {
            cosmetics: Ex,
            size: Hx,
            heldGun: Kx
          } = xx;
          return {
            cosmetics: Ex,
            size: Hx,
            dD: Kx.name,
            animation: Kx.aimed ? ox.b : ox.c
          }
        }))), [Ex]),
        px = function(xx) {
          const [Ex, Hx] = (0, Kx.useState)([]);
          return (0, Kx.useEffect)((() => {
            Hx(xx.map((() => !1)));
            const Ex = xx.map(((xx, Ex) => {
              let {
                showAfterMs: Kx
              } = xx;
              return window.setTimeout((() => {
                Hx((xx => xx.map(((xx, Hx) => xx || Hx === Ex))))
              }), Kx)
            }));
            return () => {
              for (const xx of Ex) window.clearTimeout(xx)
            }
          }), [xx]), Ex
        }(Ex),
        hx = (0, Kx.useMemo)((() => ({
          figures: Tx,
          shown: px
        })), [Tx, px]);
      return (0, fx.c)(rx, Bx.g, hx), (0, cx.jsx)("div", {
        className: vx()("MobPreview", Hx),
        ref: rx
      })
    }))
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);