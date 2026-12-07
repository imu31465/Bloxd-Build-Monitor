export const id = 249;
export const ids = [249];
export const modules = {
  56578: (xx, px, gx) => {
    gx.d(px, {
      e: () => Ux
    });
    var Zx = gx(74),
      Px = gx(4833);

    function Ux(xx, px, gx) {
      const Ux = (0, Zx.useRef)(null),
        {
          width: bx,
          height: Fx
        } = (0, Px.c)(xx);
      (0, Zx.useEffect)((() => {
        const gx = px(xx.current);
        return Ux.current = gx, () => {
          gx.close(), Ux.current = null
        }
      }), [xx, px]), (0, Zx.useEffect)((() => {
        bx <= 0 || Fx <= 0 || Ux.current.resize(bx, Fx)
      }), [bx, Fx]), (0, Zx.useEffect)((() => {
        Ux.current.show(gx)
      }), [gx])
    }
  },
  56575: (xx, px, gx) => {
    gx.d(px, {
      e: () => ax,
      g: () => sx,
      h: () => fx
    });
    var Zx = gx(40735),
      Px = gx(42354);

    function Ux(xx, px) {
      let [gx, Zx, Px] = xx;
      return [0, .5, 1].map((xx => ({
        timeFraction: xx,
        rotation: {
          dP: "catmull-rom-spline",
          point: [gx, Zx, Px + (.5 === xx ? px : 0)]
        }
      })))
    }

    function bx(xx, px, gx) {
      return {
        NP: 3200,
        loop: !0,
        IP: {
          Root: {
            timeline: [0, .5, 1].map((xx => ({
              timeFraction: xx,
              position: {
                dP: "catmull-rom-spline",
                point: [0, .5 === xx ? .18 : 0, 0]
              }
            })))
          },
          HeadMesh: {
            timeline: [0, .25, .75, 1].map((xx => ({
              timeFraction: xx,
              rotation: {
                dP: "catmull-rom-spline",
                point: [0, .25 === xx ? .12 : .75 === xx ? -.12 : 0, 0]
              }
            })))
          },
          ArmLeftMesh: {
            timeline: Ux(xx, gx)
          },
          ArmRightMesh: {
            timeline: Ux(px, -gx)
          }
        }
      }
    }
    const Fx = bx([0, 0, 0], [0, 0, 0], .07),
      fx = (0, Px.d)((0, Zx.g)(Fx), "mobIdle"),
      zx = bx([-.2 * Math.PI, -.15 * Math.PI, 0], [-.1 * Math.PI, .18 * Math.PI, 0], .02),
      kx = bx([-.4 * Math.PI, -.15 * Math.PI, 0], [-.3 * Math.PI, .18 * Math.PI, 0], .02),
      sx = (0, Px.d)((0, Zx.g)(zx), "gunReady"),
      ax = (0, Px.d)((0, Zx.g)(kx), "gunAimed")
  },
  37019: (xx, px, gx) => {
    gx.d(px, {
      d: () => Ux
    });
    const Zx = {
        yaw: .61 * Math.PI,
        pitch: Math.PI / 2.05,
        radius: 30,
        target: [0, 0, 0]
      },
      Px = {
        ...Zx,
        radius: 33,
        target: [0, 3.9, 0]
      },
      Ux = {
        player: Zx,
        store: Px,
        showcase: {
          ...Px,
          target: [0, 1.9, 0]
        }
      }
  },
  42354: (xx, px, gx) => {
    gx.d(px, {
      d: () => Px,
      g: () => Ux
    });
    const Zx = new WeakMap;

    function Px(xx, px) {
      return Zx.set(xx, px), xx
    }

    function Ux(xx) {
      var px;
      return null !== (px = Zx.get(xx)) && void 0 !== px ? px : null
    }
  },
  37012: (xx, px, gx) => {
    gx.d(px, {
      b: () => Ux,
      e: () => zx
    });
    var Zx = gx(1887),
      Px = gx(37019);

    function Ux(xx) {
      var px;
      return {
        ...Px.d.store,
        yaw: Px.d.store.yaw + (null !== (px = Zx.d[xx].previewYaw) && void 0 !== px ? px : 0)
      }
    }

    function bx(xx, px) {
      xx instanceof Promise ? xx.then(px).catch((xx => {
        console.error("Couldn't open the preview", xx)
      })) : px(xx)
    }
    class Fx {
      constructor(xx) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, bx(xx, (xx => {
          this.closed ? xx.close() : (this.opened = xx, null !== this.size && xx.resize(this.size.width, this.size.height), null !== this.view && xx.show(this.view))
        }))
      }
      show(xx) {
        var px;
        this.view = xx, null === (px = this.opened) || void 0 === px || px.show(xx)
      }
      resize(xx, px) {
        var gx;
        this.size = {
          width: xx,
          height: px
        }, null === (gx = this.opened) || void 0 === gx || gx.resize(xx, px)
      }
      close() {
        var xx;
        this.closed = !0, null === (xx = this.opened) || void 0 === xx || xx.close(), this.opened = null
      }
    }
    class fx {
      constructor(xx) {
        this.ready = void 0, this.opened = null, this.size = null, this.cosmetics = new Map, this.armour = null, this.parked = !1, this.still = !1, this.closed = !1, this.ready = Promise.resolve(xx).then((xx => xx.ready)), bx(xx, (xx => {
          if (this.closed) xx.close();
          else {
            this.opened = xx, null !== this.size && xx.resize(...this.size);
            for (const [px, gx] of this.cosmetics) xx.setCosmetic(px, gx);
            null !== this.armour && xx.setArmour(this.armour), this.still && xx.setStill(!0), this.parked && xx.setParked(!0)
          }
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var xx, px;
        return null !== (xx = null === (px = this.opened) || void 0 === px ? void 0 : px.isReady()) && void 0 !== xx && xx
      }
      setCosmetic(xx, px) {
        var gx;
        this.cosmetics.set(xx, px), null === (gx = this.opened) || void 0 === gx || gx.setCosmetic(xx, px)
      }
      setNametag(xx) {
        var px;
        null === (px = this.opened) || void 0 === px || px.setNametag(xx)
      }
      playEmote(xx) {
        var px;
        null === (px = this.opened) || void 0 === px || px.playEmote(xx)
      }
      setArmour(xx) {
        var px;
        this.armour = xx, null === (px = this.opened) || void 0 === px || px.setArmour(xx)
      }
      setParked(xx) {
        var px;
        this.parked = xx, null === (px = this.opened) || void 0 === px || px.setParked(xx)
      }
      setStill(xx) {
        var px;
        this.still = xx, null === (px = this.opened) || void 0 === px || px.setStill(xx)
      }
      setOrbit(xx) {
        var px;
        null === (px = this.opened) || void 0 === px || px.setOrbit(xx)
      }
      resetCamera() {
        var xx;
        null === (xx = this.opened) || void 0 === xx || xx.resetCamera()
      }
      async untilDrawn(xx) {
        var px;
        await this.ready, await (null === (px = this.opened) || void 0 === px ? void 0 : px.untilDrawn(xx))
      }
      resize() {
        for (var xx, px = arguments.length, gx = new Array(px), Zx = 0; Zx < px; Zx++) gx[Zx] = arguments[Zx];
        this.size = gx, null === (xx = this.opened) || void 0 === xx || xx.resize(...gx)
      }
      close() {
        var xx;
        this.closed = !0, null === (xx = this.opened) || void 0 === xx || xx.close(), this.opened = null
      }
    }
    const zx = new class {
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
        return new Fx(this.current().openMob(xx))
      }
      openPet(xx) {
        return new Fx(this.current().openPet(xx))
      }
      openMobLineup(xx) {
        return new Fx(this.current().openMobLineup(xx))
      }
      client() {
        return this.current().client
      }
      sharesCharacter() {
        return !0 === this.current().sharesCharacter
      }
      openCharacter(xx, px) {
        return new fx(this.current().openCharacter(xx, px))
      }
    }
  },
  37004: (xx, px, gx) => {
    gx.d(px, {
      d: () => Zx.b,
      g: () => Zx.e
    });
    var Zx = gx(37012);
    class Px {
      constructor(xx) {
        this.load = xx, this.loaded = null, this.loading = null
      }
      run(xx) {
        return null !== this.loaded ? xx(this.loaded) : (this.loading ??= this.load().then((xx => (this.loaded = xx, xx)), (xx => {
          throw this.loading = null, xx
        })), this.loading.then(xx))
      }
    }
    class Ux {
      constructor() {
        this.client = "js", this.sharesCharacter = !0, this.mobScene = new Px((() => Promise.all([gx.e(93), gx.e(126), gx.e(298), gx.e(297), gx.e(322), gx.e(323), gx.e(97), gx.e(94), gx.e(98), gx.e(320), gx.e(95), gx.e(96), gx.e(330), gx.e(324), gx.e(329), gx.e(327), gx.e(319), gx.e(348), gx.e(294), gx.e(311), gx.e(325), gx.e(328), gx.e(100), gx.e(285), gx.e(124), gx.e(300), gx.e(227), gx.e(145), gx.e(99), gx.e(191)]).then((() => gx(45152))))), this.characterScene = new Px((() => Promise.all([gx.e(93), gx.e(126), gx.e(298), gx.e(297), gx.e(322), gx.e(323), gx.e(97), gx.e(94), gx.e(98), gx.e(320), gx.e(95), gx.e(96), gx.e(330), gx.e(324), gx.e(329), gx.e(327), gx.e(319), gx.e(180), gx.e(348), gx.e(294), gx.e(311), gx.e(325), gx.e(328), gx.e(100), gx.e(285), gx.e(124), gx.e(300), gx.e(227), gx.e(273), gx.e(145), gx.e(99), gx.e(312), gx.e(189)]).then((() => gx(45266)))))
      }
      openMob(xx) {
        return this.mobScene.run((px => px.openMobPreview(xx)))
      }
      openPet(xx) {
        return this.mobScene.run((px => px.openPetPreview(xx)))
      }
      openMobLineup(xx) {
        return this.mobScene.run((px => px.openMobLineupPreview(xx)))
      }
      openCharacter(xx, px) {
        return this.characterScene.run((gx => gx.openCharacterPreview(xx, px)))
      }
    }
    Zx.e.setDefaultHost((() => new Ux))
  },
  57179: (xx, px, gx) => {
    gx.r(px), gx.d(px, {
      FrontlineMvpLineup: () => sx
    });
    var Zx = gx(74),
      Px = gx(1352),
      Ux = gx.n(Px),
      bx = gx(37004),
      Fx = gx(56575),
      fx = gx(56578),
      zx = gx(1526);

    function kx(xx) {
      return bx.g.openMobLineup(xx)
    }
    const sx = (0, Zx.memo)((function(xx) {
      let {
        players: px,
        className: gx
      } = xx;
      const Px = (0, Zx.useRef)(null),
        bx = (0, Zx.useMemo)((() => px.map((xx => {
          let {
            cosmetics: px,
            size: gx,
            heldGun: Zx
          } = xx;
          return {
            cosmetics: px,
            size: gx,
            WC: Zx.name,
            animation: Zx.aimed ? Fx.e : Fx.g
          }
        }))), [px]),
        sx = function(xx) {
          const [px, gx] = (0, Zx.useState)([]);
          return (0, Zx.useEffect)((() => {
            gx(xx.map((() => !1)));
            const px = xx.map(((xx, px) => {
              let {
                showAfterMs: Zx
              } = xx;
              return window.setTimeout((() => {
                gx((xx => xx.map(((xx, gx) => xx || gx === px))))
              }), Zx)
            }));
            return () => {
              for (const xx of px) window.clearTimeout(xx)
            }
          }), [xx]), px
        }(px),
        ax = (0, Zx.useMemo)((() => ({
          figures: bx,
          shown: sx
        })), [bx, sx]);
      return (0, fx.e)(Px, kx, ax), (0, zx.jsx)("div", {
        className: Ux()("MobPreview", gx),
        ref: Px
      })
    }))
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);