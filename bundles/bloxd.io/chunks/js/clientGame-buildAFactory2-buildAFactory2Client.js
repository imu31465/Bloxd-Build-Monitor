export const id = 12;
export const ids = [12];
export const modules = {
  40193: (xx, px, gx) => {
    gx.d(px, {
      c: () => Ix,
      g: () => vx,
      i: () => wx,
      l: () => Yx,
      p: () => ax,
      r: () => dx,
      s: () => cx
    });
    var Zx = gx(36926),
      Px = gx(3903),
      Ux = gx(3911),
      bx = gx(11056),
      Fx = gx(1764),
      fx = gx(39751),
      zx = gx(74),
      kx = gx(92),
      sx = gx(1526);

    function ax() {
      var xx;
      return (0, Fx.h)(Px.i, (0, Px.E)()), (0, sx.jsx)(sx.Fragment, {
        children: null === (xx = (0, Px.E)()) || void 0 === xx ? void 0 : xx.content
      })
    }

    function wx(xx) {
      var px;
      let {
        show: gx
      } = xx;
      (0, Fx.h)(Px.i, (0, Px.E)());
      const fx = null === (px = (0, Px.E)()) || void 0 === px ? void 0 : px.menu;
      return (0, zx.useEffect)((() => {
        var xx;
        gx || (null === fx || void 0 === fx || null === (xx = fx.onClose) || void 0 === xx || xx.call(fx), (0, Ux.o)())
      }), [gx, fx]), (0, zx.useEffect)((() => gx ? (0, bx.f)(Ux.r, Ux.c) : void 0), [gx]), (0, sx.jsx)(Zx.b, {
        showing: gx,
        globallyUniqueKey: "clientGameMenu",
        children: null === fx || void 0 === fx ? void 0 : fx.content
      })
    }
    const Nx = new Map;

    function lx(xx) {
      let px = Nx.get(xx);
      return px || (px = new fx.d, Nx.set(xx, px)), px
    }

    function Ix(xx) {
      let {
        placement: px = "bottom"
      } = xx;
      const gx = (0, zx.useRef)(null);
      return (0, zx.useLayoutEffect)((() => lx(px).claim(gx.current)), [px]), (0, sx.jsx)("div", {
        ref: gx,
        id: `clientGameHud-${px}`,
        style: {
          display: "contents"
        }
      })
    }

    function cx(xx) {
      return (0, fx.g)(lx(xx))
    }

    function vx(xx) {
      let {
        children: px,
        placement: gx = "bottom"
      } = xx;
      const Zx = cx(gx);
      return Zx ? (0, kx.createPortal)(px, Zx) : null
    }
    const dx = new fx.d;

    function Yx() {
      const xx = (0, fx.g)(dx);
      return (0, sx.jsx)("div", {
        className: "ClientGameTopCentre",
        style: null === xx ? void 0 : {
          "--top-hud-floor": `${xx}px`
        },
        children: (0, sx.jsx)(Ix, {
          placement: "topCentre"
        })
      })
    }
  },
  36926: (xx, px, gx) => {
    gx.d(px, {
      b: () => Ux
    });
    var Zx = gx(6098),
      Px = gx(6105);

    function Ux(xx) {
      let {
        children: px,
        showing: gx,
        globallyUniqueKey: Ux,
        alwaysMountChildren: bx = !1,
        doGameplayStartStopOnShow: Fx = !0,
        keepsMovement: fx = !1
      } = xx;
      return (0, Px.b)(!0, gx, Ux, fx), (0, Zx.c)(Fx, gx), gx || bx ? px : null
    }
  },
  11056: (xx, px, gx) => {
    gx.d(px, {
      b: () => Ux,
      f: () => Px
    });
    let Zx = null;
    const Px = function(xx) {
        const px = {
          cycle: xx,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return Zx = px, () => {
          Zx === px && (Zx = null)
        }
      },
      Ux = () => {
        var xx;
        return null !== (xx = Zx) && void 0 !== xx && xx.canCycle() ? Zx.cycle : null
      }
  },
  40344: (xx, px, gx) => {
    gx.d(px, {
      e: () => Px,
      g: () => Ux
    });
    const Zx = new Map;

    function Px(xx) {
      var px;
      return null === xx ? null : null !== (px = Zx.get(xx)) && void 0 !== px ? px : null
    }

    function Ux(xx, px) {
      return Zx.set(xx, px), () => {
        Zx.get(xx) === px && Zx.delete(xx)
      }
    }
  },
  42160: (xx, px, gx) => {
    gx.d(px, {
      c: () => bx
    });
    var Zx = gx(42167);
    const Px = [0, 0, 0];
    class Ux {
      constructor(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Px;
        this.pool = xx, this.origin = px, this.count = 0, this.free = []
      }
      take() {
        var xx;
        const px = null !== (xx = this.free.pop()) && void 0 !== xx ? xx : this.count++;
        return px >= this.pool.capacity && this.pool.grow(Math.max(2 * this.pool.capacity, px + 1)), this.hide(px), px
      }
      release(xx) {
        this.hide(xx), this.free.push(xx)
      }
      write(xx, px, gx, Px) {
        const {
          records: Ux
        } = this.pool, {
          origin: bx
        } = this, Fx = xx * Zx.b;
        Ux[Fx] = px - bx[0], Ux[Fx + 1] = gx - bx[1], Ux[Fx + 2] = Px - bx[2], Ux[Fx + Zx.c] = 0, this.pool.markDirty(xx)
      }
      hide(xx) {
        this.pool.records[xx * Zx.b + Zx.c] = 1, this.pool.markDirty(xx)
      }
      commit() {
        this.pool.commit(this.count)
      }
      dispose() {
        this.pool.dispose()
      }
    }
    class bx {
      constructor(xx, px, gx) {
        this.api = xx, this.model = px, this.initialCapacity = gx, this.kinds = new Map, this.origin = [0, 0, 0]
      }
      kindOf(xx) {
        let px = this.kinds.get(xx);
        if (void 0 === px) {
          const gx = this.api.createInstancePool({
            ...this.model,
            item: xx
          }, this.initialCapacity);
          null === gx || void 0 === gx || gx.setOrigin(this.origin[0], this.origin[1], this.origin[2]), px = gx && new Ux(gx, this.origin), this.kinds.set(xx, px)
        }
        return px
      }
      follow(xx) {
        const {
          origin: px
        } = this;
        if (Math.abs(xx[0] - px[0]) <= 512 && Math.abs(xx[1] - px[1]) <= 512 && Math.abs(xx[2] - px[2]) <= 512) return !1;
        px[0] = Math.floor(xx[0]), px[1] = Math.floor(xx[1]), px[2] = Math.floor(xx[2]);
        for (const gx of this.kinds.values()) null === gx || void 0 === gx || gx.pool.setOrigin(px[0], px[1], px[2]);
        return !0
      }
      commit() {
        for (const xx of this.kinds.values()) null === xx || void 0 === xx || xx.commit()
      }
      dispose() {
        for (const xx of this.kinds.values()) null === xx || void 0 === xx || xx.dispose();
        this.kinds.clear()
      }
    }
  },
  39751: (xx, px, gx) => {
    gx.d(px, {
      d: () => Px,
      g: () => Ux
    });
    var Zx = gx(74);
    class Px {
      constructor() {
        this.value = null, this.listeners = new Set
      }
      set(xx) {
        if (xx !== this.value) {
          this.value = xx;
          for (const xx of this.listeners) xx()
        }
      }
      claim(xx) {
        return this.set(xx), () => {
          this.value === xx && this.set(null)
        }
      }
      get() {
        return this.value
      }
      subscribe(xx) {
        return this.listeners.add(xx), () => {
          this.listeners.delete(xx)
        }
      }
    }

    function Ux(xx) {
      const [px, gx] = (0, Zx.useState)((() => xx.get()));
      return (0, Zx.useEffect)((() => (gx(xx.get()), xx.subscribe((() => {
        gx(xx.get())
      })))), [xx]), px
    }
  },
  42111: (xx, px, gx) => {
    gx.d(px, {
      d: () => Ux,
      g: () => Nx
    });
    var Zx = gx(909),
      Px = gx(41266);
    const Ux = 1.2,
      bx = {
        poseRig: "golem",
        physicsBodyDimensions: {
          width: .5,
          height: 2.5
        },
        hitBoxDimensions: {
          width: 2.2,
          height: 2.8
        },
        eyeHeight: 2.3,
        rideHeight: 2.3,
        Qb: .5,
        oPx: !1
      },
      Fx = {
        physicsBodyDimensions: {
          width: .5,
          height: 2.5
        },
        hitBoxDimensions: {
          width: 1.8,
          height: 2.6
        },
        eyeHeight: 2.3,
        rideHeight: 2.3,
        Qb: .5,
        oPx: !1
      },
      fx = {
        physicsBodyDimensions: {
          width: Zx.f.qc,
          height: Zx.f.hc
        },
        hitBoxDimensions: {
          width: Zx.f.qc + .4,
          height: Zx.f.hc + .6
        },
        eyeHeight: Zx.f.hc * Zx.f.playerEyeToHeightRatio,
        rideHeight: Zx.f.hc - .3,
        Qb: .5,
        oPx: !1
      },
      zx = {
        physicsBodyDimensions: {
          width: .5,
          height: .95
        },
        hitBoxDimensions: {
          width: 1.6,
          height: 1.1
        },
        eyeHeight: .9,
        rideHeight: .5,
        Qb: .5,
        oPx: !1
      },
      kx = {
        physicsBodyDimensions: {
          width: .5,
          height: 1.8
        },
        hitBoxDimensions: {
          width: 1.7,
          height: 1.9
        },
        eyeHeight: 1.3,
        rideHeight: 1.3,
        Qb: .5,
        oPx: !1
      },
      sx = {
        physicsBodyDimensions: {
          width: .5,
          height: 1.9
        },
        hitBoxDimensions: {
          width: 1.5,
          height: 2.1
        },
        eyeHeight: 1.9,
        rideHeight: 1,
        Qb: .5,
        oPx: !1
      },
      ax = {
        physicsBodyDimensions: {
          width: .5,
          height: 1.9
        },
        hitBoxDimensions: {
          width: 1.5,
          height: 2.4
        },
        eyeHeight: 2,
        rideHeight: 1.8,
        Qb: .5,
        oPx: !1
      },
      wx = {
        Player: {
          defaultName: "Player",
          physicsBodyDimensions: {
            width: Zx.f.qc,
            height: Zx.f.hc
          },
          hitBoxDimensions: {
            width: Zx.f.qc + .4,
            height: Zx.f.hc + .6
          },
          eyeHeight: Zx.f.hc * Zx.f.playerEyeToHeightRatio,
          rideHeight: Zx.f.hc - .1,
          Qb: Px.f.Qb,
          oPx: !0
        },
        Pig: {
          poseNameRise: {
            sitting: 1.4
          },
          physicsBodyDimensions: {
            width: .5,
            height: .8
          },
          hitBoxDimensions: {
            width: 1.5,
            height: 1.2
          },
          eyeHeight: .8,
          rideHeight: .5,
          Qb: .5,
          oPx: !1
        },
        Cow: {
          physicsBodyDimensions: {
            width: .5,
            height: 1.1
          },
          hitBoxDimensions: {
            width: 1.6,
            height: 1.4
          },
          eyeHeight: 1.2,
          rideHeight: 1,
          Qb: .5,
          oPx: !1
        },
        Sheep: {
          physicsBodyDimensions: {
            width: .5,
            height: 1.1
          },
          hitBoxDimensions: {
            width: 1.6,
            height: 1.3
          },
          eyeHeight: 1.2,
          rideHeight: .8,
          Qb: .5,
          oPx: !1
        },
        Horse: {
          physicsBodyDimensions: {
            width: .5,
            height: 1.9
          },
          hitBoxDimensions: {
            width: 1.5,
            height: 2.1
          },
          eyeHeight: 1.9,
          rideHeight: .9,
          Qb: .5,
          oPx: !1
        },
        Camel: {
          modelScale: Ux,
          physicsBodyDimensions: {
            width: .5 * Ux,
            height: 2.1 * Ux
          },
          hitBoxDimensions: {
            width: 1.6 * Ux,
            height: 2.3 * Ux
          },
          eyeHeight: 2.1 * Ux,
          rideHeight: 1.5 * Ux,
          Qb: .5,
          oPx: !1
        },
        Slime: {
          physicsBodyDimensions: {
            width: .6,
            height: .8
          },
          hitBoxDimensions: {
            width: 1,
            height: .9
          },
          eyeHeight: .5,
          rideHeight: .5,
          Qb: .5,
          oPx: !1
        },
        "Cave Golem": bx,
        "Draugr Zombie": {
          ...fx,
          defaultPose: "zombie"
        },
        "Draugr Skeleton": fx,
        "Frost Golem": bx,
        "Frost Zombie": {
          ...fx,
          defaultPose: "zombie"
        },
        "Frost Skeleton": fx,
        "Draugr Knight": {
          physicsBodyDimensions: {
            width: Zx.f.qc,
            height: Zx.f.hc
          },
          hitBoxDimensions: {
            width: Zx.f.qc + .4,
            height: 2.8
          },
          eyeHeight: 1.9,
          rideHeight: 1.8,
          Qb: .5,
          oPx: !1
        },
        Wolf: zx,
        Bear: kx,
        Deer: {
          physicsBodyDimensions: {
            width: .5,
            height: 1.9
          },
          hitBoxDimensions: {
            width: 1.5,
            height: 2.1
          },
          eyeHeight: 1.8,
          rideHeight: .8,
          Qb: .5,
          oPx: !1
        },
        Stag: sx,
        "Gold Watermelon Stag": {
          physicsBodyDimensions: {
            width: .5,
            height: 1.9
          },
          hitBoxDimensions: {
            width: 1.5,
            height: 2.1
          },
          eyeHeight: 1.9,
          rideHeight: 1,
          Qb: .5,
          oPx: !1
        },
        Gorilla: ax,
        Wildcat: {
          physicsBodyDimensions: {
            width: .5,
            height: .7
          },
          hitBoxDimensions: {
            width: 1.5,
            height: .7
          },
          eyeHeight: .55,
          rideHeight: .4,
          Qb: .5,
          oPx: !1
        },
        "Draugr Huntress": fx,
        "Magma Golem": bx,
        "Spirit Golem": bx,
        "Spirit Wolf": zx,
        "Spirit Bear": kx,
        "Spirit Stag": sx,
        "Spirit Gorilla": ax,
        "Draugr Warper": {
          physicsBodyDimensions: {
            width: .5,
            height: 2.5
          },
          hitBoxDimensions: {
            width: .6,
            height: 3
          },
          eyeHeight: 2.4,
          rideHeight: 2.8,
          Qb: .5,
          oPx: !1
        },
        "Frost Wraith": {
          poseRig: "wraith",
          physicsBodyDimensions: {
            width: .5,
            height: 2.7
          },
          hitBoxDimensions: {
            width: .6,
            height: 2.8
          },
          eyeHeight: 2.3,
          rideHeight: 2.6,
          Qb: .5,
          oPx: !1
        },
        "Draugr Reaver": {
          physicsBodyDimensions: {
            width: .5,
            height: 2.6
          },
          hitBoxDimensions: {
            width: .6,
            height: 2.7
          },
          eyeHeight: 2.2,
          rideHeight: 2.5,
          Qb: .5,
          oPx: !1
        },
        NPC: {
          physicsBodyDimensions: {
            width: Zx.f.qc,
            height: Zx.f.hc
          },
          hitBoxDimensions: {
            width: Zx.f.qc + .4,
            height: Zx.f.hc + .6
          },
          eyeHeight: Zx.f.hc * Zx.f.playerEyeToHeightRatio,
          rideHeight: Zx.f.hc - .1,
          Qb: .5,
          oPx: !1
        },
        67: {
          physicsBodyDimensions: {
            width: .5,
            height: 2.5
          },
          hitBoxDimensions: {
            width: 3,
            height: 2.5
          },
          eyeHeight: 1.9,
          rideHeight: 2.5,
          Qb: .5,
          oPx: !1
        },
        "Bobino Musculino": {
          physicsBodyDimensions: {
            width: Zx.f.qc,
            height: Zx.f.hc
          },
          hitBoxDimensions: {
            width: Zx.f.qc + .4,
            height: Zx.f.hc + .6
          },
          eyeHeight: Zx.f.hc * Zx.f.playerEyeToHeightRatio,
          rideHeight: Zx.f.hc - .1,
          Qb: .5,
          oPx: !1
        },
        "Capitano Explovissimo": {
          physicsBodyDimensions: {
            width: .5,
            height: 1.8
          },
          hitBoxDimensions: {
            width: .5,
            height: 2.5
          },
          eyeHeight: 1.5,
          rideHeight: 2,
          Qb: .5,
          oPx: !1
        },
        "Desert Fennec": {
          physicsBodyDimensions: {
            width: .4,
            height: .8
          },
          hitBoxDimensions: {
            width: .8,
            height: .8
          },
          eyeHeight: .65,
          rideHeight: .6,
          Qb: .5,
          oPx: !1
        },
        "Armour Collector": {
          physicsBodyDimensions: {
            width: 1,
            height: 3.5
          },
          hitBoxDimensions: {
            width: 2,
            height: 3.7
          },
          eyeHeight: 3.1,
          rideHeight: 3.6,
          Qb: .5,
          oPx: !1
        },
        "Furnace Knight": {
          physicsBodyDimensions: {
            width: .8,
            height: 2.4
          },
          hitBoxDimensions: {
            width: 1.6,
            height: 2.5
          },
          eyeHeight: 2,
          rideHeight: 2.45,
          Qb: .5,
          oPx: !1
        },
        "Lil Knight": {
          physicsBodyDimensions: {
            width: .8,
            height: 2.4
          },
          hitBoxDimensions: {
            width: 1.6,
            height: 2.55
          },
          eyeHeight: 2,
          rideHeight: 2.5,
          Qb: .5,
          oPx: !1
        },
        "Glass Gremlin": {
          physicsBodyDimensions: {
            width: .6,
            height: 2.5
          },
          hitBoxDimensions: {
            width: 1,
            height: 2.6
          },
          eyeHeight: 2.2,
          rideHeight: 2.55,
          Qb: .5,
          oPx: !1
        },
        "Glass Bro": {
          physicsBodyDimensions: {
            width: .8,
            height: 2.1
          },
          hitBoxDimensions: {
            width: 1.3,
            height: 2.2
          },
          eyeHeight: 1.8,
          rideHeight: 2.1,
          Qb: .5,
          oPx: !1
        },
        "Lord Vulcan": {
          physicsBodyDimensions: {
            width: 1.2,
            height: 5.4
          },
          hitBoxDimensions: {
            width: 2.4,
            height: 5.4
          },
          eyeHeight: 4.1,
          rideHeight: 5.4,
          Qb: .5,
          oPx: !1
        },
        Zombie: {
          ...fx,
          defaultPose: "zombie"
        },
        Skeleton: fx,
        Mummy: {
          ...fx,
          defaultPose: "zombie"
        },
        Scorpion: {
          physicsBodyDimensions: {
            width: 1,
            height: .9
          },
          hitBoxDimensions: {
            width: 1.6,
            height: 1.4
          },
          eyeHeight: .6,
          rideHeight: .9,
          Qb: .5,
          oPx: !1
        },
        Vulcanite: {
          physicsBodyDimensions: {
            width: .8,
            height: 2
          },
          hitBoxDimensions: {
            width: 1.3,
            height: 2.1
          },
          eyeHeight: 1.6,
          rideHeight: 2.1,
          Qb: .5,
          oPx: !1
        },
        "Evil Tome": {
          physicsBodyDimensions: {
            width: .6,
            height: .9
          },
          hitBoxDimensions: {
            width: .9,
            height: .95
          },
          eyeHeight: .6,
          rideHeight: .95,
          Qb: .5,
          oPx: !1
        },
        "Magma Toad": {
          physicsBodyDimensions: {
            width: 1,
            height: 1
          },
          hitBoxDimensions: {
            width: 1.5,
            height: 1.15
          },
          eyeHeight: 1,
          rideHeight: 1.1,
          Qb: .5,
          oPx: !1
        },
        Stalker: {
          physicsBodyDimensions: {
            width: .5,
            height: 2.6
          },
          hitBoxDimensions: {
            width: .6,
            height: 2.9
          },
          eyeHeight: 2.4,
          rideHeight: 2.5,
          Qb: .5,
          oPx: !1
        },
        Crone: {
          turnRate: 1.2,
          physicsBodyDimensions: {
            width: .6,
            height: 2.9
          },
          hitBoxDimensions: {
            width: .7,
            height: 3.2
          },
          eyeHeight: 2.7,
          rideHeight: 2.8,
          Qb: .5,
          oPx: !1
        },
        "Iron Guardian": Fx,
        "Gold Guardian": Fx,
        "Diamond Guardian": Fx,
        "Moonstone Guardian": Fx,
        "Iron Goofy Golem": Fx,
        "Gold Goofy Golem": Fx,
        "Diamond Goofy Golem": Fx,
        "Moonstone Goofy Golem": Fx,
        "Tiki Terror": {
          poseRig: "tiki",
          physicsBodyDimensions: {
            width: 1,
            height: 4.3
          },
          hitBoxDimensions: {
            width: 2.4,
            height: 4.5
          },
          eyeHeight: 3.9,
          rideHeight: 4.3,
          Qb: .5,
          oPx: !1
        }
      };

    function Nx(xx) {
      return wx[xx]
    }
  },
  42065: (xx, px, gx) => {
    gx.d(px, {
      A: () => nx,
      B: () => qx,
      C: () => Yx,
      F: () => ax,
      G: () => lx,
      K: () => cx,
      L: () => Px,
      c: () => kx,
      g: () => fx,
      h: () => dx,
      j: () => zx,
      n: () => Fx,
      q: () => bx,
      u: () => Ux,
      v: () => wx,
      x: () => hx
    });
    var Zx = gx(11738);

    function Px(xx) {
      return Math.floor(xx).toLocaleString("en-US")
    }
    const Ux = 2e3,
      bx = .005,
      Fx = .001,
      fx = 2,
      zx = "Fluid Tank",
      kx = "Coolant Mixer",
      sx = 144;

    function ax(xx) {
      const px = xx.split("|")[0];
      return (0, Zx.k)(px) ? px === Zx.d ? "cryo" : "water" : null
    }
    const wx = [
        [1, 0, 0],
        [-1, 0, 0],
        [0, 1, 0],
        [0, -1, 0],
        [0, 0, 1],
        [0, 0, -1]
      ],
      Nx = 63;

    function lx(xx) {
      let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      const gx = px ? function(xx, px, gx) {
        const Zx = wx.findIndex((Zx => {
          let [Px, Ux, bx] = Zx;
          return Px === xx && Ux === px && bx === gx
        }));
        return Zx < 0 ? 0 : 1 << Zx
      }(px[0], px[1], px[2]) : 0;
      return "maker" === xx ? {
        kind: xx,
        faces: gx
      } : "user" === xx ? {
        kind: xx,
        faces: Nx & ~gx
      } : {
        kind: xx,
        faces: Nx
      }
    }

    function Ix(xx) {
      return "pipe" === xx || "tank" === xx || "maker" === xx
    }

    function cx(xx, px, gx) {
      return 0 !== (xx.faces & 1 << gx) && 0 !== (px.faces & 1 << (1 ^ gx)) && (Ix(xx.kind) || Ix(px.kind))
    }
    const vx = (xx, px, gx, Zx) => ({
        input: xx,
        inputAmount: Zx,
        output: px,
        outputAmount: gx
      }),
      dx = {
        Condenser: {
          kind: "Condenser",
          opMs: 2e3,
          inputSlot: null,
          fuelSlot: null,
          outputSlots: [],
          recipes: [],
          powerPerOp: 60,
          fluidMade: 12,
          couplable: !0,
          couplerSlot: 0
        },
        Centrifuge: {
          kind: "Centrifuge",
          opMs: 12e3,
          inputSlot: 0,
          fuelSlot: null,
          outputSlots: [1, 2, 3],
          recipes: [vx("Uranium Grit", "Uranium Pellet", 1, 12), vx("Spent Pellet", "Plutonium Pellet", 1, 4)],
          powerPerOp: 600,
          waterPerOp: 24
        },
        Synthesizer: {
          kind: "Synthesizer",
          opMs: 6e3,
          inputSlot: 0,
          fuelSlot: null,
          outputSlots: [1, 2, 3],
          recipes: [],
          powerPerOp: 120,
          waterPerOp: 12,
          synth: !0
        },
        "Coolant Mixer": {
          kind: "Coolant Mixer",
          opMs: 12e3,
          inputSlot: 0,
          fuelSlot: null,
          outputSlots: [],
          recipes: [vx("Biomass", "", 0, 1)],
          powerPerOp: 720,
          waterPerOp: 144,
          cryoMade: sx,
          couplable: !0,
          couplerSlot: 1
        }
      };

    function Yx(xx, px) {
      return 1e3 * (null !== px && void 0 !== px ? px : 0) / xx.opMs
    }

    function qx(xx) {
      let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      const gx = Yx(dx["Coolant Mixer"], sx) * px;
      return xx <= 0 ? 0 : Math.ceil(xx / gx - 1e-9)
    }
    const hx = "baf2Water",
      nx = "baf2WaterRequest"
  },
  40633: (xx, px, gx) => {
    gx.d(px, {
      b: () => Zx
    });
    const Zx = {
      "skyblock:forged:astral-astral-astral": {
        name: "Heart of the Cosmos",
        lore: "Three shards of the night sky, forged as one. The stars answer whoever holds it.",
        damageMultiplier: 1.8,
        cooldownMultiplier: .8,
        ability: "starfall"
      },
      "skyblock:forged:astral-moonstone-sanguine": {
        name: "Eclipse Edge",
        lore: "Moonlight over starlight over blood: the sky goes dark wherever it is drawn.",
        damageMultiplier: 1.7,
        cooldownMultiplier: .81,
        ability: "eclipseField"
      },
      "skyblock:forged:astral-diamond-moonstone": {
        name: "Starcutter",
        lore: "A blade so sharp the Forge Mother swears it once cut a falling star in two.",
        damageMultiplier: 1.65,
        cooldownMultiplier: .83,
        ability: "starfall"
      },
      "skyblock:forged:astral-sanguine-magmasteel": {
        name: "Triune Flame",
        lore: "Each of Lord Vulcan's three faces, bound into one burning edge.",
        damageMultiplier: 1.65,
        cooldownMultiplier: .83,
        ability: "magmaWave"
      },
      "skyblock:forged:magmasteel-magmasteel-magmasteel": {
        name: "Vulcan's Bane",
        lore: "Forged in the heat of his own rift. It remembers the way down.",
        damageMultiplier: 1.56,
        cooldownMultiplier: .83,
        ability: "magmaWave"
      },
      "skyblock:forged:magmasteel-astral-sanguine": {
        name: "Comet's Wake",
        lore: "It leaves a trail of fire through the air, like something falling from very far up.",
        damageMultiplier: 1.56,
        cooldownMultiplier: .83,
        ability: "starfall"
      },
      "skyblock:forged:magmasteel-sanguine-astral": {
        name: "Vulcan's Ruin",
        lore: "The Forge Mother made only one, then sat down for a long while.",
        damageMultiplier: 1.6,
        cooldownMultiplier: .83,
        ability: "warcry"
      },
      "skyblock:forged:magmasteel-iron-stone": {
        name: "Forgehand",
        lore: "A smith's sword: plain to look at, and it hits like a hammer.",
        damageMultiplier: 1.4,
        cooldownMultiplier: .9,
        ability: "quake"
      },
      "skyblock:forged:sanguine-sanguine-sanguine": {
        name: "Crimson Covenant",
        lore: "It drinks, and so do you.",
        damageMultiplier: 1.53,
        cooldownMultiplier: .83,
        ability: "bloodPact"
      },
      "skyblock:forged:sanguine-astral-moonstone": {
        name: "Nightbloom",
        lore: "A red flower that only opens after dark.",
        damageMultiplier: 1.56,
        cooldownMultiplier: .83,
        ability: "eclipseField"
      },
      "skyblock:forged:sanguine-iron-wood": {
        name: "Butcher's Oath",
        lore: "Heavy, honest and always hungry.",
        damageMultiplier: 1.35,
        cooldownMultiplier: .95,
        ability: "bloodPact"
      },
      "skyblock:forged:moonstone-moonstone-moonstone": {
        name: "Lunar Requiem",
        lore: "Swung, it leaves a pale arc that lingers like a second moon.",
        damageMultiplier: 1.35,
        cooldownMultiplier: .85,
        ability: "moonDash"
      },
      "skyblock:forged:moonstone-astral-moonstone": {
        name: "Silver Tide",
        lore: "Pulled by the same moon that pulls the sea.",
        damageMultiplier: 1.4,
        cooldownMultiplier: .84,
        ability: "moonDash"
      },
      "skyblock:forged:diamond-diamond-diamond": {
        name: "Prism Fang",
        lore: "Every facet catches a different light, and every strike finds a different weakness.",
        damageMultiplier: 1.29,
        cooldownMultiplier: .88,
        ability: "gildedEdge",
        traits: {
          crit: 1.8
        }
      },
      "skyblock:forged:diamond-moonstone-gold": {
        name: "Jeweller's Pride",
        lore: "Too pretty to fight with. Fight with it anyway.",
        damageMultiplier: 1.24,
        cooldownMultiplier: .91,
        ability: "gildedEdge"
      },
      "skyblock:forged:gold-gold-gold": {
        name: "King's Ransom",
        lore: "Worth more than the treasure it guards.",
        damageMultiplier: 1.18,
        cooldownMultiplier: .91,
        ability: "gildedEdge",
        traits: {
          coins: 2.5
        }
      },
      "skyblock:forged:gold-moonstone-gold": {
        name: "Midas Moon",
        lore: "Mobs it fells seem to rattle with coins.",
        damageMultiplier: 1.18,
        cooldownMultiplier: .92,
        ability: "gildedEdge",
        traits: {
          coins: 2,
          bossBane: .6
        }
      },
      "skyblock:forged:iron-iron-iron": {
        name: "Old Faithful",
        lore: "It has never let anyone down. It never will.",
        damageMultiplier: 1.15,
        cooldownMultiplier: .94,
        ability: "warcry"
      },
      "skyblock:forged:iron-wood-wood": {
        name: "Militia Blade",
        lore: "Handed out at the outpost gate when the rift first opened.",
        damageMultiplier: 1.09,
        cooldownMultiplier: .97,
        ability: "warcry"
      },
      "skyblock:forged:stone-stone-stone": {
        name: "Quarryman's Cleaver",
        lore: "Chipped from one block of stone, handle and all.",
        damageMultiplier: 1.09,
        cooldownMultiplier: .97,
        ability: "quake"
      },
      "skyblock:forged:wood-wood-wood": {
        name: "Lorenzo's Lesson",
        lore: "Courage matters more than the blade. This one is mostly courage.",
        damageMultiplier: 1.06,
        cooldownMultiplier: .97,
        ability: "warcry"
      }
    }
  },
  42062: (xx, px, gx) => {
    gx.d(px, {
      e: () => Lx,
      f: () => Yx,
      j: () => dx
    });
    var Zx = gx(11659),
      Px = gx(11684),
      Ux = gx(11738),
      bx = gx(42065),
      Fx = gx(11734);
    const fx = (0, bx.G)("pipe"),
      zx = (0, bx.G)("tank"),
      kx = (0, bx.G)("port"),
      sx = "Reactor Port";

    function ax(xx, px, gx) {
      const Zx = new Set([Ux.e, Ux.d, sx, ...px, ...gx, ...xx ? [bx.j] : []]);
      return {
        makers: new Set(px),
        roots: Zx
      }
    }
    const wx = {
        water: ax(!0, ["Condenser"], ["Centrifuge", "Synthesizer", bx.c]),
        cryo: ax(!1, [bx.c], [])
      },
      Nx = new Set([...wx.water.roots, ...wx.cryo.roots]),
      lx = {
        nx: [-1, 0, 0],
        ny: [0, -1, 0],
        nz: [0, 0, -1],
        px: [1, 0, 0],
        py: [0, 1, 0],
        pz: [0, 0, 1]
      },
      Ix = Px.h.map((xx => lx[xx])),
      cx = Ix.map((xx => {
        let [px, gx, Zx] = xx;
        return bx.v.findIndex((xx => {
          let [Px, Ux, bx] = xx;
          return Px === px && Ux === gx && bx === Zx
        }))
      }));

    function vx(xx) {
      let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "water";
      const gx = Zx.i[xx],
        Px = null === gx || void 0 === gx ? void 0 : gx.meta.rootName,
        ax = wx[px];
      if (!Px || !ax.roots.has(Px)) return null;
      if ((0, Ux.k)(Px)) return (0, bx.F)(gx.name) === px ? fx : null;
      if (Px === bx.j) return zx;
      if (Px === sx) return gx.name.endsWith("|Water") ? kx : null;
      const [Nx, lx] = Fx.h[(gx.meta.rot || 1) - 1];
      return (0, bx.G)(ax.makers.has(Px) ? "maker" : "user", [-Nx, 0, -lx])
    }

    function dx(xx, px, gx, Px) {
      let Ux = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "water";
      const {
        makers: Fx
      } = wx[Ux];
      return Ix.some(((zx, kx) => {
        var sx, ax;
        let [wx, Nx, lx] = zx;
        const Ix = xx(px + wx, gx + Nx, Px + lx),
          dx = vx(Ix, Ux);
        return null !== dx && Fx.has(null !== (sx = null === (ax = Zx.i[Ix]) || void 0 === ax ? void 0 : ax.meta.rootName) && void 0 !== sx ? sx : "") && !(0, bx.K)(fx, dx, cx[kx])
      }))
    }

    function Yx(xx) {
      const px = Zx.i[xx];
      return px ? (0, bx.F)(px.name) : null
    }
    let qx = null;

    function hx(xx) {
      if (!qx) {
        qx = new Map;
        for (const xx of ["water", "cryo"])
          for (let px = 0; px < 64; px++)
            for (const gx of [!1, !0]) qx.set((0, Ux.o)(xx, px, gx), {
              Jw: xx,
              mask: px,
              full: gx
            })
      }
      return qx.get(xx)
    }
    const nx = new Map(Array.from({
      length: Ux.i + 1
    }, ((xx, px) => [(0, Ux.s)(px), px])));

    function ox(xx, px, gx, Px, Ux, bx) {
      return Ix.some(((Fx, fx) => {
        var zx, kx, sx;
        let [ax, wx, Nx] = Fx;
        if (0 === (bx >> fx & 1)) return !1;
        const lx = null !== (zx = null === (kx = Zx.i[xx(px + ax, gx + wx, Px + Nx)]) || void 0 === kx ? void 0 : kx.name) && void 0 !== zx ? zx : "",
          Ix = hx(lx);
        return Ix ? Ix.Jw === Ux && Ix.full : (null !== (sx = function(xx) {
          var px;
          return null !== (px = nx.get(xx)) && void 0 !== px ? px : null
        }(lx)) && void 0 !== sx ? sx : 0) > 0
      }))
    }
    class Lx {
      constructor() {
        this.reshapeOffsets = Ix
      }
      handles(xx) {
        return null !== Yx(xx)
      }
      affects(xx) {
        var px, gx;
        return Nx.has(null !== (px = null === (gx = Zx.i[xx]) || void 0 === gx ? void 0 : gx.meta.rootName) && void 0 !== px ? px : "")
      }
      placedBy(xx) {
        var px;
        return (null === (px = Zx.i[xx]) || void 0 === px ? void 0 : px.meta.rootName) === Ux.d ? Ux.e : null
      }
      shape(xx, px, gx, Px, Fx, zx) {
        var kx, sx, ax;
        const wx = null !== (kx = null === (sx = Zx.i[Fx]) || void 0 === sx ? void 0 : sx.name) && void 0 !== kx ? kx : "",
          Nx = zx || wx !== Ux.e ? null !== (ax = (0, bx.F)(wx)) && void 0 !== ax ? ax : "water" : function(xx, px, gx, Zx) {
            return Ix.some(((Px, Ux) => {
              let [Fx, zx, kx] = Px;
              const sx = vx(xx(px + Fx, gx + zx, Zx + kx), "cryo");
              return null !== sx && "port" !== sx.kind && (0, bx.K)(fx, sx, cx[Ux])
            })) ? "cryo" : "water"
          }(xx, px, gx, Px),
          lx = function(xx, px, gx, Zx) {
            let Px = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "water",
              Ux = 0;
            return Ix.forEach(((Fx, zx) => {
              let [kx, sx, ax] = Fx;
              const wx = vx(xx(px + kx, gx + sx, Zx + ax), Px);
              wx && (0, bx.K)(fx, wx, cx[zx]) && (Ux |= 1 << zx)
            })), Ux
          }(xx, px, gx, Px, Nx),
          dx = zx ? function(xx) {
            var px;
            return !0 === (null === (px = hx(xx)) || void 0 === px ? void 0 : px.full)
          }(wx) : ox(xx, px, gx, Px, Nx, lx);
        return (0, Zx.j)((0, Ux.o)(Nx, lx, dx))
      }
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);