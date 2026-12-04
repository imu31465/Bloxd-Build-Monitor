export const id = 12;
export const ids = [12];
export const modules = {
  39585: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => is,
      g: () => ts,
      i: () => os,
      k: () => Zs,
      m: () => ds,
      n: () => Gs,
      q: () => Ds
    });
    var Ps = qs(36418),
      as = qs(3841),
      Ys = qs(3844),
      bs = qs(10662),
      gs = qs(1777),
      vs = qs(39587),
      Fs = qs(60),
      zs = qs(74),
      Xs = qs(1552);

    function ds() {
      var ss;
      return (0, gs.i)(as.g, (0, as.z)()), (0, Xs.jsx)(Xs.Fragment, {
        children: null === (ss = (0, as.z)()) || void 0 === ss ? void 0 : ss.content
      })
    }

    function os(ss) {
      var Ms;
      let {
        show: qs
      } = ss;
      (0, gs.i)(as.g, (0, as.z)());
      const vs = null === (Ms = (0, as.z)()) || void 0 === Ms ? void 0 : Ms.menu;
      return (0, Fs.useEffect)((() => {
        var ss;
        qs || (null === vs || void 0 === vs || null === (ss = vs.onClose) || void 0 === ss || ss.call(vs), (0, Ys.o)())
      }), [qs, vs]), (0, Fs.useEffect)((() => qs ? (0, bs.e)(Ys.x, Ys.c) : void 0), [qs]), (0, Xs.jsx)(Ps.b, {
        showing: qs,
        globallyUniqueKey: "clientGameMenu",
        children: null === vs || void 0 === vs ? void 0 : vs.content
      })
    }
    const Bs = new Map;

    function Os(ss) {
      let Ms = Bs.get(ss);
      return Ms || (Ms = new vs.c, Bs.set(ss, Ms)), Ms
    }

    function is(ss) {
      let {
        placement: Ms = "bottom"
      } = ss;
      const qs = (0, Fs.useRef)(null);
      return (0, Fs.useLayoutEffect)((() => Os(Ms).claim(qs.current)), [Ms]), (0, Xs.jsx)("div", {
        ref: qs,
        id: `clientGameHud-${Ms}`,
        style: {
          display: "contents"
        }
      })
    }

    function Ds(ss) {
      return (0, vs.e)(Os(ss))
    }

    function ts(ss) {
      let {
        children: Ms,
        placement: qs = "bottom"
      } = ss;
      const Ps = Ds(qs);
      return Ps ? (0, zs.createPortal)(Ms, Ps) : null
    }
    const Gs = new vs.c;

    function Zs() {
      const ss = (0, vs.e)(Gs);
      return (0, Xs.jsx)("div", {
        className: "ClientGameTopCentre",
        style: null === ss ? void 0 : {
          "--top-hud-floor": `${ss}px`
        },
        children: (0, Xs.jsx)(is, {
          placement: "topCentre"
        })
      })
    }
  },
  36418: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => Ys
    });
    var Ps = qs(5879),
      as = qs(5881);

    function Ys(ss) {
      let {
        children: Ms,
        showing: qs,
        globallyUniqueKey: Ys,
        alwaysMountChildren: bs = !1,
        doGameplayStartStopOnShow: gs = !0,
        keepsMovement: vs = !1
      } = ss;
      return (0, as.c)(!0, qs, Ys, vs), (0, Ps.d)(gs, qs), qs || bs ? Ms : null
    }
  },
  10662: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => Ys,
      e: () => as
    });
    let Ps = null;
    const as = function(ss) {
        const Ms = {
          cycle: ss,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return Ps = Ms, () => {
          Ps === Ms && (Ps = null)
        }
      },
      Ys = () => {
        var ss;
        return null !== (ss = Ps) && void 0 !== ss && ss.canCycle() ? Ps.cycle : null
      }
  },
  39765: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => as,
      g: () => Ys
    });
    const Ps = new Map;

    function as(ss) {
      var Ms;
      return null === ss ? null : null !== (Ms = Ps.get(ss)) && void 0 !== Ms ? Ms : null
    }

    function Ys(ss, Ms) {
      return Ps.set(ss, Ms), () => {
        Ps.get(ss) === Ms && Ps.delete(ss)
      }
    }
  },
  41557: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => bs
    });
    var Ps = qs(41565);
    const as = [0, 0, 0];
    class Ys {
      constructor(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : as;
        this.pool = ss, this.origin = Ms, this.count = 0, this.free = []
      }
      take() {
        var ss;
        const Ms = null !== (ss = this.free.pop()) && void 0 !== ss ? ss : this.count++;
        return Ms >= this.pool.capacity && this.pool.grow(Math.max(2 * this.pool.capacity, Ms + 1)), this.hide(Ms), Ms
      }
      release(ss) {
        this.hide(ss), this.free.push(ss)
      }
      write(ss, Ms, qs, as) {
        const {
          records: Ys
        } = this.pool, {
          origin: bs
        } = this, gs = ss * Ps.e;
        Ys[gs] = Ms - bs[0], Ys[gs + 1] = qs - bs[1], Ys[gs + 2] = as - bs[2], Ys[gs + Ps.f] = 0, this.pool.markDirty(ss)
      }
      hide(ss) {
        this.pool.records[ss * Ps.e + Ps.f] = 1, this.pool.markDirty(ss)
      }
      commit() {
        this.pool.commit(this.count)
      }
      dispose() {
        this.pool.dispose()
      }
    }
    class bs {
      constructor(ss, Ms, qs) {
        this.api = ss, this.model = Ms, this.initialCapacity = qs, this.kinds = new Map, this.origin = [0, 0, 0]
      }
      kindOf(ss) {
        let Ms = this.kinds.get(ss);
        if (void 0 === Ms) {
          const qs = this.api.createInstancePool({
            ...this.model,
            item: ss
          }, this.initialCapacity);
          null === qs || void 0 === qs || qs.setOrigin(this.origin[0], this.origin[1], this.origin[2]), Ms = qs && new Ys(qs, this.origin), this.kinds.set(ss, Ms)
        }
        return Ms
      }
      follow(ss) {
        const {
          origin: Ms
        } = this;
        if (Math.abs(ss[0] - Ms[0]) <= 512 && Math.abs(ss[1] - Ms[1]) <= 512 && Math.abs(ss[2] - Ms[2]) <= 512) return !1;
        Ms[0] = Math.floor(ss[0]), Ms[1] = Math.floor(ss[1]), Ms[2] = Math.floor(ss[2]);
        for (const qs of this.kinds.values()) null === qs || void 0 === qs || qs.pool.setOrigin(Ms[0], Ms[1], Ms[2]);
        return !0
      }
      commit() {
        for (const ss of this.kinds.values()) null === ss || void 0 === ss || ss.commit()
      }
      dispose() {
        for (const ss of this.kinds.values()) null === ss || void 0 === ss || ss.dispose();
        this.kinds.clear()
      }
    }
  },
  39587: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => as,
      e: () => Ys
    });
    var Ps = qs(60);
    class as {
      constructor() {
        this.value = null, this.listeners = new Set
      }
      set(ss) {
        if (ss !== this.value) {
          this.value = ss;
          for (const ss of this.listeners) ss()
        }
      }
      claim(ss) {
        return this.set(ss), () => {
          this.value === ss && this.set(null)
        }
      }
      get() {
        return this.value
      }
      subscribe(ss) {
        return this.listeners.add(ss), () => {
          this.listeners.delete(ss)
        }
      }
    }

    function Ys(ss) {
      const [Ms, qs] = (0, Ps.useState)((() => ss.get()));
      return (0, Ps.useEffect)((() => (qs(ss.get()), ss.subscribe((() => {
        qs(ss.get())
      })))), [ss]), Ms
    }
  },
  41520: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => Ys,
      g: () => Bs
    });
    var Ps = qs(902),
      as = qs(40692);
    const Ys = 1.2,
      bs = {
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
        Wb: .5,
        sYs: !1
      },
      gs = {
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
        Wb: .5,
        sYs: !1
      },
      vs = {
        physicsBodyDimensions: {
          width: Ps.f.oi,
          height: Ps.f.Bi
        },
        hitBoxDimensions: {
          width: Ps.f.oi + .4,
          height: Ps.f.Bi + .6
        },
        eyeHeight: Ps.f.Bi * Ps.f.playerEyeToHeightRatio,
        rideHeight: Ps.f.Bi - .3,
        Wb: .5,
        sYs: !1
      },
      Fs = {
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
        Wb: .5,
        sYs: !1
      },
      zs = {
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
        Wb: .5,
        sYs: !1
      },
      Xs = {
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
        Wb: .5,
        sYs: !1
      },
      ds = {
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
        Wb: .5,
        sYs: !1
      },
      os = {
        Player: {
          defaultName: "Player",
          physicsBodyDimensions: {
            width: Ps.f.oi,
            height: Ps.f.Bi
          },
          hitBoxDimensions: {
            width: Ps.f.oi + .4,
            height: Ps.f.Bi + .6
          },
          eyeHeight: Ps.f.Bi * Ps.f.playerEyeToHeightRatio,
          rideHeight: Ps.f.Bi - .1,
          Wb: as.f.Wb,
          sYs: !0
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
          Wb: .5,
          sYs: !1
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
          Wb: .5,
          sYs: !1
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
          Wb: .5,
          sYs: !1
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
          Wb: .5,
          sYs: !1
        },
        Camel: {
          modelScale: Ys,
          physicsBodyDimensions: {
            width: .5 * Ys,
            height: 2.1 * Ys
          },
          hitBoxDimensions: {
            width: 1.6 * Ys,
            height: 2.3 * Ys
          },
          eyeHeight: 2.1 * Ys,
          rideHeight: 1.5 * Ys,
          Wb: .5,
          sYs: !1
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
          Wb: .5,
          sYs: !1
        },
        "Cave Golem": bs,
        "Draugr Zombie": {
          ...vs,
          defaultPose: "zombie"
        },
        "Draugr Skeleton": vs,
        "Frost Golem": bs,
        "Frost Zombie": {
          ...vs,
          defaultPose: "zombie"
        },
        "Frost Skeleton": vs,
        "Draugr Knight": {
          physicsBodyDimensions: {
            width: Ps.f.oi,
            height: Ps.f.Bi
          },
          hitBoxDimensions: {
            width: Ps.f.oi + .4,
            height: 2.8
          },
          eyeHeight: 1.9,
          rideHeight: 1.8,
          Wb: .5,
          sYs: !1
        },
        Wolf: Fs,
        Bear: zs,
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
          Wb: .5,
          sYs: !1
        },
        Stag: Xs,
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
          Wb: .5,
          sYs: !1
        },
        Gorilla: ds,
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
          Wb: .5,
          sYs: !1
        },
        "Draugr Huntress": vs,
        "Magma Golem": bs,
        "Spirit Golem": bs,
        "Spirit Wolf": Fs,
        "Spirit Bear": zs,
        "Spirit Stag": Xs,
        "Spirit Gorilla": ds,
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
          Wb: .5,
          sYs: !1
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
          Wb: .5,
          sYs: !1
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
          Wb: .5,
          sYs: !1
        },
        NPC: {
          physicsBodyDimensions: {
            width: Ps.f.oi,
            height: Ps.f.Bi
          },
          hitBoxDimensions: {
            width: Ps.f.oi + .4,
            height: Ps.f.Bi + .6
          },
          eyeHeight: Ps.f.Bi * Ps.f.playerEyeToHeightRatio,
          rideHeight: Ps.f.Bi - .1,
          Wb: .5,
          sYs: !1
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
          Wb: .5,
          sYs: !1
        },
        "Bobino Musculino": {
          physicsBodyDimensions: {
            width: Ps.f.oi,
            height: Ps.f.Bi
          },
          hitBoxDimensions: {
            width: Ps.f.oi + .4,
            height: Ps.f.Bi + .6
          },
          eyeHeight: Ps.f.Bi * Ps.f.playerEyeToHeightRatio,
          rideHeight: Ps.f.Bi - .1,
          Wb: .5,
          sYs: !1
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
          Wb: .5,
          sYs: !1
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
          Wb: .5,
          sYs: !1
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
          Wb: .5,
          sYs: !1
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
          Wb: .5,
          sYs: !1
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
          Wb: .5,
          sYs: !1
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
          Wb: .5,
          sYs: !1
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
          Wb: .5,
          sYs: !1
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
          Wb: .5,
          sYs: !1
        },
        Zombie: {
          ...vs,
          defaultPose: "zombie"
        },
        Skeleton: vs,
        Mummy: {
          ...vs,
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
          Wb: .5,
          sYs: !1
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
          Wb: .5,
          sYs: !1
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
          Wb: .5,
          sYs: !1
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
          Wb: .5,
          sYs: !1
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
          Wb: .5,
          sYs: !1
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
          Wb: .5,
          sYs: !1
        },
        "Iron Guardian": gs,
        "Gold Guardian": gs,
        "Diamond Guardian": gs,
        "Moonstone Guardian": gs,
        "Iron Goofy Golem": gs,
        "Gold Goofy Golem": gs,
        "Diamond Goofy Golem": gs,
        "Moonstone Goofy Golem": gs,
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
          Wb: .5,
          sYs: !1
        }
      };

    function Bs(ss) {
      return os[ss]
    }
  },
  41480: (ss, Ms, qs) => {
    qs.d(Ms, {
      D: () => os,
      F: () => Qs,
      I: () => Ws,
      L: () => Us,
      O: () => Zs,
      S: () => ds,
      T: () => Os,
      U: () => Ds,
      V: () => as,
      d: () => zs,
      h: () => vs,
      l: () => Gs,
      p: () => Fs,
      r: () => gs,
      v: () => bs,
      z: () => Ys
    });
    var Ps = qs(11363);

    function as(ss) {
      return Math.floor(ss).toLocaleString("en-US")
    }
    const Ys = 2e3,
      bs = .005,
      gs = .001,
      vs = 2,
      Fs = "Fluid Tank",
      zs = "Coolant Mixer",
      Xs = 144;

    function ds(ss) {
      const Ms = ss.split("|")[0];
      return (0, Ps.k)(Ms) ? Ms === Ps.b ? "cryo" : "water" : null
    }
    const os = [
        [1, 0, 0],
        [-1, 0, 0],
        [0, 1, 0],
        [0, -1, 0],
        [0, 0, 1],
        [0, 0, -1]
      ],
      Bs = 63;

    function Os(ss) {
      let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      const qs = Ms ? function(ss, Ms, qs) {
        const Ps = os.findIndex((Ps => {
          let [as, Ys, bs] = Ps;
          return as === ss && Ys === Ms && bs === qs
        }));
        return Ps < 0 ? 0 : 1 << Ps
      }(Ms[0], Ms[1], Ms[2]) : 0;
      return "maker" === ss ? {
        kind: ss,
        faces: qs
      } : "user" === ss ? {
        kind: ss,
        faces: Bs & ~qs
      } : {
        kind: ss,
        faces: Bs
      }
    }

    function is(ss) {
      return "pipe" === ss || "tank" === ss || "maker" === ss
    }

    function Ds(ss, Ms, qs) {
      return 0 !== (ss.faces & 1 << qs) && 0 !== (Ms.faces & 1 << (1 ^ qs)) && (is(ss.kind) || is(Ms.kind))
    }
    const ts = (ss, Ms, qs, Ps) => ({
        input: ss,
        inputAmount: Ps,
        output: Ms,
        outputAmount: qs
      }),
      Gs = {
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
          recipes: [ts("Uranium Grit", "Uranium Pellet", 1, 12), ts("Spent Pellet", "Plutonium Pellet", 1, 4)],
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
          recipes: [ts("Biomass", "", 0, 1)],
          powerPerOp: 720,
          waterPerOp: 144,
          cryoMade: Xs,
          couplable: !0,
          couplerSlot: 1
        }
      };

    function Zs(ss, Ms) {
      return 1e3 * (null !== Ms && void 0 !== Ms ? Ms : 0) / ss.opMs
    }

    function Us(ss) {
      let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      const qs = Zs(Gs["Coolant Mixer"], Xs) * Ms;
      return ss <= 0 ? 0 : Math.ceil(ss / qs - 1e-9)
    }
    const Qs = "baf2Water",
      Ws = "baf2WaterRequest"
  },
  40030: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => Ps
    });
    const Ps = {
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
  41477: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => cs,
      g: () => Zs,
      k: () => Gs
    });
    var Ps = qs(11282),
      as = qs(11308),
      Ys = qs(11363),
      bs = qs(41480),
      gs = qs(11354);
    const vs = (0, bs.T)("pipe"),
      Fs = (0, bs.T)("tank"),
      zs = (0, bs.T)("port"),
      Xs = "Reactor Port";

    function ds(ss, Ms, qs) {
      const Ps = new Set([Ys.e, Ys.b, Xs, ...Ms, ...qs, ...ss ? [bs.p] : []]);
      return {
        makers: new Set(Ms),
        roots: Ps
      }
    }
    const os = {
        water: ds(!0, ["Condenser"], ["Centrifuge", "Synthesizer", bs.d]),
        cryo: ds(!1, [bs.d], [])
      },
      Bs = new Set([...os.water.roots, ...os.cryo.roots]),
      Os = {
        nx: [-1, 0, 0],
        ny: [0, -1, 0],
        nz: [0, 0, -1],
        px: [1, 0, 0],
        py: [0, 1, 0],
        pz: [0, 0, 1]
      },
      is = as.g.map((ss => Os[ss])),
      Ds = is.map((ss => {
        let [Ms, qs, Ps] = ss;
        return bs.D.findIndex((ss => {
          let [as, Ys, bs] = ss;
          return as === Ms && Ys === qs && bs === Ps
        }))
      }));

    function ts(ss) {
      let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "water";
      const qs = Ps.i[ss],
        as = null === qs || void 0 === qs ? void 0 : qs.meta.rootName,
        ds = os[Ms];
      if (!as || !ds.roots.has(as)) return null;
      if ((0, Ys.k)(as)) return (0, bs.S)(qs.name) === Ms ? vs : null;
      if (as === bs.p) return Fs;
      if (as === Xs) return qs.name.endsWith("|Water") ? zs : null;
      const [Bs, Os] = gs.g[(qs.meta.rot || 1) - 1];
      return (0, bs.T)(ds.makers.has(as) ? "maker" : "user", [-Bs, 0, -Os])
    }

    function Gs(ss, Ms, qs, as) {
      let Ys = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "water";
      const {
        makers: gs
      } = os[Ys];
      return is.some(((Fs, zs) => {
        var Xs, ds;
        let [os, Bs, Os] = Fs;
        const is = ss(Ms + os, qs + Bs, as + Os),
          Gs = ts(is, Ys);
        return null !== Gs && gs.has(null !== (Xs = null === (ds = Ps.i[is]) || void 0 === ds ? void 0 : ds.meta.rootName) && void 0 !== Xs ? Xs : "") && !(0, bs.U)(vs, Gs, Ds[zs])
      }))
    }

    function Zs(ss) {
      const Ms = Ps.i[ss];
      return Ms ? (0, bs.S)(Ms.name) : null
    }
    let Us = null;

    function Qs(ss) {
      if (!Us) {
        Us = new Map;
        for (const ss of ["water", "cryo"])
          for (let Ms = 0; Ms < 64; Ms++)
            for (const qs of [!1, !0]) Us.set((0, Ys.n)(ss, Ms, qs), {
              Eo: ss,
              mask: Ms,
              full: qs
            })
      }
      return Us.get(ss)
    }
    const Ws = new Map(Array.from({
      length: Ys.h + 1
    }, ((ss, Ms) => [(0, Ys.p)(Ms), Ms])));

    function Es(ss, Ms, qs, as, Ys, bs) {
      return is.some(((gs, vs) => {
        var Fs, zs, Xs;
        let [ds, os, Bs] = gs;
        if (0 === (bs >> vs & 1)) return !1;
        const Os = null !== (Fs = null === (zs = Ps.i[ss(Ms + ds, qs + os, as + Bs)]) || void 0 === zs ? void 0 : zs.name) && void 0 !== Fs ? Fs : "",
          is = Qs(Os);
        return is ? is.Eo === Ys && is.full : (null !== (Xs = function(ss) {
          var Ms;
          return null !== (Ms = Ws.get(ss)) && void 0 !== Ms ? Ms : null
        }(Os)) && void 0 !== Xs ? Xs : 0) > 0
      }))
    }
    class cs {
      constructor() {
        this.reshapeOffsets = is
      }
      handles(ss) {
        return null !== Zs(ss)
      }
      affects(ss) {
        var Ms, qs;
        return Bs.has(null !== (Ms = null === (qs = Ps.i[ss]) || void 0 === qs ? void 0 : qs.meta.rootName) && void 0 !== Ms ? Ms : "")
      }
      placedBy(ss) {
        var Ms;
        return (null === (Ms = Ps.i[ss]) || void 0 === Ms ? void 0 : Ms.meta.rootName) === Ys.b ? Ys.e : null
      }
      shape(ss, Ms, qs, as, gs, Fs) {
        var zs, Xs, ds;
        const os = null !== (zs = null === (Xs = Ps.i[gs]) || void 0 === Xs ? void 0 : Xs.name) && void 0 !== zs ? zs : "",
          Bs = Fs || os !== Ys.e ? null !== (ds = (0, bs.S)(os)) && void 0 !== ds ? ds : "water" : function(ss, Ms, qs, Ps) {
            return is.some(((as, Ys) => {
              let [gs, Fs, zs] = as;
              const Xs = ts(ss(Ms + gs, qs + Fs, Ps + zs), "cryo");
              return null !== Xs && "port" !== Xs.kind && (0, bs.U)(vs, Xs, Ds[Ys])
            })) ? "cryo" : "water"
          }(ss, Ms, qs, as),
          Os = function(ss, Ms, qs, Ps) {
            let as = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "water",
              Ys = 0;
            return is.forEach(((gs, Fs) => {
              let [zs, Xs, ds] = gs;
              const os = ts(ss(Ms + zs, qs + Xs, Ps + ds), as);
              os && (0, bs.U)(vs, os, Ds[Fs]) && (Ys |= 1 << Fs)
            })), Ys
          }(ss, Ms, qs, as, Bs),
          Gs = Fs ? function(ss) {
            var Ms;
            return !0 === (null === (Ms = Qs(ss)) || void 0 === Ms ? void 0 : Ms.full)
          }(os) : Es(ss, Ms, qs, as, Bs, Os);
        return (0, Ps.m)((0, Ys.n)(Bs, Os, Gs))
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);