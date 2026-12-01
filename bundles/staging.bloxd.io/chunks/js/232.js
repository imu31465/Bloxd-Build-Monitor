export const id = 232;
export const ids = [232];
export const modules = {
  54679: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      d: () => hx
    });
    var rx = Ox(64),
      Kx = Ox(4104);

    function hx(xx, Hx, Ox) {
      const hx = (0, rx.useRef)(null),
        {
          width: cx,
          height: Jx
        } = (0, Kx.c)(xx);
      (0, rx.useEffect)((() => {
        const Ox = Hx(xx.current);
        return hx.current = Ox, () => {
          Ox.close(), hx.current = null
        }
      }), [xx, Hx]), (0, rx.useEffect)((() => {
        cx <= 0 || Jx <= 0 || hx.current.resize(cx, Jx)
      }), [cx, Jx]), (0, rx.useEffect)((() => {
        hx.current.show(Ox)
      }), [Ox])
    }
  },
  54674: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      d: () => ix,
      g: () => ox,
      i: () => tx
    });
    var rx = Ox(39501),
      Kx = Ox(41021);

    function hx(xx, Hx) {
      let [Ox, rx, Kx] = xx;
      return [0, .5, 1].map((xx => ({
        timeFraction: xx,
        rotation: {
          Yh: "catmull-rom-spline",
          point: [Ox, rx, Kx + (.5 === xx ? Hx : 0)]
        }
      })))
    }

    function cx(xx, Hx, Ox) {
      return {
        Th: 3200,
        loop: !0,
        Ph: {
          Root: {
            timeline: [0, .5, 1].map((xx => ({
              timeFraction: xx,
              position: {
                Yh: "catmull-rom-spline",
                point: [0, .5 === xx ? .18 : 0, 0]
              }
            })))
          },
          HeadMesh: {
            timeline: [0, .25, .75, 1].map((xx => ({
              timeFraction: xx,
              rotation: {
                Yh: "catmull-rom-spline",
                point: [0, .25 === xx ? .12 : .75 === xx ? -.12 : 0, 0]
              }
            })))
          },
          ArmLeftMesh: {
            timeline: hx(xx, Ox)
          },
          ArmRightMesh: {
            timeline: hx(Hx, -Ox)
          }
        }
      }
    }
    const Jx = cx([0, 0, 0], [0, 0, 0], .07),
      tx = (0, Kx.b)((0, rx.e)(Jx), "mobIdle"),
      Sx = cx([-.2 * Math.PI, -.15 * Math.PI, 0], [-.1 * Math.PI, .18 * Math.PI, 0], .02),
      Dx = cx([-.4 * Math.PI, -.15 * Math.PI, 0], [-.3 * Math.PI, .18 * Math.PI, 0], .02),
      ox = (0, Kx.b)((0, rx.e)(Sx), "gunReady"),
      ix = (0, Kx.b)((0, rx.e)(Dx), "gunAimed")
  },
  41021: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      b: () => Kx,
      c: () => hx
    });
    const rx = new WeakMap;

    function Kx(xx, Hx) {
      return rx.set(xx, Hx), xx
    }

    function hx(xx) {
      var Hx;
      return null !== (Hx = rx.get(xx)) && void 0 !== Hx ? Hx : null
    }
  },
  36047: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      e: () => Jx,
      g: () => Kx,
      i: () => ox
    });
    var rx = Ox(1898);

    function Kx(xx) {
      var Hx;
      return {
        ...Jx.store,
        yaw: Jx.store.yaw + (null !== (Hx = rx.d[xx].previewYaw) && void 0 !== Hx ? Hx : 0)
      }
    }
    const hx = {
        yaw: .61 * Math.PI,
        pitch: Math.PI / 2.05,
        radius: 30,
        target: [0, 0, 0]
      },
      cx = {
        ...hx,
        radius: 33,
        target: [0, 3.9, 0]
      },
      Jx = {
        player: hx,
        store: cx,
        showcase: {
          ...cx,
          target: [0, 1.9, 0]
        }
      };

    function tx(xx, Hx) {
      xx instanceof Promise ? xx.then(Hx).catch((xx => {
        console.error("Couldn't open the preview", xx)
      })) : Hx(xx)
    }
    class Sx {
      constructor(xx) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, tx(xx, (xx => {
          this.closed ? xx.close() : (this.opened = xx, null !== this.size && xx.resize(this.size.width, this.size.height), null !== this.view && xx.show(this.view))
        }))
      }
      show(xx) {
        var Hx;
        this.view = xx, null === (Hx = this.opened) || void 0 === Hx || Hx.show(xx)
      }
      resize(xx, Hx) {
        var Ox;
        this.size = {
          width: xx,
          height: Hx
        }, null === (Ox = this.opened) || void 0 === Ox || Ox.resize(xx, Hx)
      }
      close() {
        var xx;
        this.closed = !0, null === (xx = this.opened) || void 0 === xx || xx.close(), this.opened = null
      }
    }
    class Dx {
      constructor(xx) {
        this.ready = void 0, this.opened = null, this.size = null, this.closed = !1, this.ready = Promise.resolve(xx).then((xx => xx.ready)), tx(xx, (xx => {
          this.closed ? xx.close() : (this.opened = xx, null !== this.size && xx.resize(...this.size))
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var xx, Hx;
        return null !== (xx = null === (Hx = this.opened) || void 0 === Hx ? void 0 : Hx.isReady()) && void 0 !== xx && xx
      }
      setCosmetic(xx, Hx) {
        var Ox;
        null === (Ox = this.opened) || void 0 === Ox || Ox.setCosmetic(xx, Hx)
      }
      setNametag(xx) {
        var Hx;
        null === (Hx = this.opened) || void 0 === Hx || Hx.setNametag(xx)
      }
      playEmote(xx) {
        var Hx;
        null === (Hx = this.opened) || void 0 === Hx || Hx.playEmote(xx)
      }
      setOrbit(xx) {
        var Hx;
        null === (Hx = this.opened) || void 0 === Hx || Hx.setOrbit(xx)
      }
      resetCamera() {
        var xx;
        null === (xx = this.opened) || void 0 === xx || xx.resetCamera()
      }
      async untilDrawn(xx) {
        var Hx;
        await this.ready, await (null === (Hx = this.opened) || void 0 === Hx ? void 0 : Hx.untilDrawn(xx))
      }
      resize() {
        for (var xx, Hx = arguments.length, Ox = new Array(Hx), rx = 0; rx < Hx; rx++) Ox[rx] = arguments[rx];
        this.size = Ox, null === (xx = this.opened) || void 0 === xx || xx.resize(...Ox)
      }
      close() {
        var xx;
        this.closed = !0, null === (xx = this.opened) || void 0 === xx || xx.close(), this.opened = null
      }
    }
    const ox = new class {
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
        return new Sx(this.current().openMob(xx))
      }
      openPet(xx) {
        return new Sx(this.current().openPet(xx))
      }
      openMobLineup(xx) {
        return new Sx(this.current().openMobLineup(xx))
      }
      sharesCharacter() {
        return !0 === this.current().sharesCharacter
      }
      openCharacter(xx, Hx) {
        return new Dx(this.current().openCharacter(xx, Hx))
      }
    }
  },
  36041: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      b: () => rx.e,
      d: () => rx.g,
      h: () => rx.i
    });
    var rx = Ox(36047);
    class Kx {
      constructor(xx) {
        this.load = xx, this.loaded = null, this.loading = null
      }
      run(xx) {
        return null !== this.loaded ? xx(this.loaded) : (this.loading ??= this.load().then((xx => (this.loaded = xx, xx)), (xx => {
          throw this.loading = null, xx
        })), this.loading.then(xx))
      }
    }
    class hx {
      constructor() {
        this.sharesCharacter = !0, this.mobScene = new Kx((() => Promise.all([Ox.e(86), Ox.e(272), Ox.e(271), Ox.e(296), Ox.e(114), Ox.e(297), Ox.e(90), Ox.e(87), Ox.e(294), Ox.e(88), Ox.e(89), Ox.e(304), Ox.e(298), Ox.e(303), Ox.e(301), Ox.e(293), Ox.e(316), Ox.e(268), Ox.e(285), Ox.e(299), Ox.e(302), Ox.e(92), Ox.e(261), Ox.e(113), Ox.e(274), Ox.e(213), Ox.e(265), Ox.e(137), Ox.e(91), Ox.e(181)]).then((() => Ox(43679))))), this.characterScene = new Kx((() => Promise.all([Ox.e(86), Ox.e(272), Ox.e(271), Ox.e(296), Ox.e(114), Ox.e(297), Ox.e(90), Ox.e(87), Ox.e(294), Ox.e(88), Ox.e(89), Ox.e(304), Ox.e(298), Ox.e(303), Ox.e(301), Ox.e(293), Ox.e(316), Ox.e(173), Ox.e(268), Ox.e(285), Ox.e(299), Ox.e(302), Ox.e(92), Ox.e(227), Ox.e(261), Ox.e(113), Ox.e(274), Ox.e(213), Ox.e(265), Ox.e(137), Ox.e(91), Ox.e(286), Ox.e(180)]).then((() => Ox(43778)))))
      }
      openMob(xx) {
        return this.mobScene.run((Hx => Hx.openMobPreview(xx)))
      }
      openPet(xx) {
        return this.mobScene.run((Hx => Hx.openPetPreview(xx)))
      }
      openMobLineup(xx) {
        return this.mobScene.run((Hx => Hx.openMobLineupPreview(xx)))
      }
      openCharacter(xx, Hx) {
        return this.characterScene.run((Ox => Ox.openCharacterPreview(xx, Hx)))
      }
    }
    rx.i.setDefaultHost((() => new hx))
  },
  55137: (xx, Hx, Ox) => {
    Ox.r(Hx), Ox.d(Hx, {
      FrontlineMvpLineup: () => ox
    });
    var rx = Ox(64),
      Kx = Ox(1271),
      hx = Ox.n(Kx),
      cx = Ox(36041),
      Jx = Ox(54674),
      tx = Ox(54679),
      Sx = Ox(1484);

    function Dx(xx) {
      return cx.h.openMobLineup(xx)
    }
    const ox = (0, rx.memo)((function(xx) {
      let {
        players: Hx,
        className: Ox
      } = xx;
      const Kx = (0, rx.useRef)(null),
        cx = (0, rx.useMemo)((() => Hx.map((xx => {
          let {
            cosmetics: Hx,
            size: Ox,
            heldGun: rx
          } = xx;
          return {
            cosmetics: Hx,
            size: Ox,
            jF: rx.name,
            animation: rx.aimed ? Jx.d : Jx.g
          }
        }))), [Hx]),
        ox = function(xx) {
          const [Hx, Ox] = (0, rx.useState)([]);
          return (0, rx.useEffect)((() => {
            Ox(xx.map((() => !1)));
            const Hx = xx.map(((xx, Hx) => {
              let {
                showAfterMs: rx
              } = xx;
              return window.setTimeout((() => {
                Ox((xx => xx.map(((xx, Ox) => xx || Ox === Hx))))
              }), rx)
            }));
            return () => {
              for (const xx of Hx) window.clearTimeout(xx)
            }
          }), [xx]), Hx
        }(Hx),
        ix = (0, rx.useMemo)((() => ({
          figures: cx,
          shown: ox
        })), [cx, ox]);
      return (0, tx.d)(Kx, Dx, ix), (0, Sx.jsx)("div", {
        className: hx()("MobPreview", Ox),
        ref: Kx
      })
    }))
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);