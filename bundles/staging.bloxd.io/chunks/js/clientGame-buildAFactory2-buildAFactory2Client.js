export const id = 12;
export const ids = [12];
export const modules = {
  40631: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => Qs,
      h: () => ls,
      k: () => xs,
      m: () => ms,
      o: () => Ps,
      p: () => Cs,
      r: () => Ms
    });
    var us = Gs(37308),
      ns = Gs(3925),
      cs = Gs(3932),
      Es = Gs(11239),
      Ks = Gs(1730),
      bs = Gs(40146),
      os = Gs(67),
      Zs = Gs(81),
      Us = Gs(1481);

    function Ps() {
      var ss;
      return (0, Ks.k)(ns.h, (0, ns.F)()), (0, Us.jsx)(Us.Fragment, {
        children: null === (ss = (0, ns.F)()) || void 0 === ss ? void 0 : ss.content
      })
    }

    function xs(ss) {
      var ws;
      let {
        show: Gs
      } = ss;
      (0, Ks.k)(ns.h, (0, ns.F)());
      const bs = null === (ws = (0, ns.F)()) || void 0 === ws ? void 0 : ws.menu;
      return (0, os.useEffect)((() => {
        var ss;
        Gs || (null === bs || void 0 === bs || null === (ss = bs.onClose) || void 0 === ss || ss.call(bs), (0, cs.m)())
      }), [Gs, bs]), (0, os.useEffect)((() => Gs ? (0, Es.c)(cs.v, cs.f) : void 0), [Gs]), (0, Us.jsx)(us.e, {
        showing: Gs,
        globallyUniqueKey: "clientGameMenu",
        children: null === bs || void 0 === bs ? void 0 : bs.content
      })
    }
    const qs = new Map;

    function ks(ss) {
      let ws = qs.get(ss);
      return ws || (ws = new bs.e, qs.set(ss, ws)), ws
    }

    function Qs(ss) {
      let {
        placement: ws = "bottom"
      } = ss;
      const Gs = (0, os.useRef)(null);
      return (0, os.useLayoutEffect)((() => ks(ws).claim(Gs.current)), [ws]), (0, Us.jsx)("div", {
        ref: Gs,
        id: `clientGameHud-${ws}`,
        style: {
          display: "contents"
        }
      })
    }

    function Ms(ss) {
      return (0, bs.i)(ks(ss))
    }

    function ls(ss) {
      let {
        children: ws,
        placement: Gs = "bottom"
      } = ss;
      const us = Ms(Gs);
      return us ? (0, Zs.createPortal)(ws, us) : null
    }
    const Cs = new bs.e;

    function ms() {
      const ss = (0, bs.i)(Cs);
      return (0, Us.jsx)("div", {
        className: "ClientGameTopCentre",
        style: null === ss ? void 0 : {
          "--top-hud-floor": `${ss}px`
        },
        children: (0, Us.jsx)(Qs, {
          placement: "topCentre"
        })
      })
    }
  },
  37308: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => cs
    });
    var us = Gs(6339),
      ns = Gs(6342);

    function cs(ss) {
      let {
        children: ws,
        showing: Gs,
        globallyUniqueKey: cs,
        alwaysMountChildren: Es = !1,
        doGameplayStartStopOnShow: Ks = !0,
        keepsMovement: bs = !1
      } = ss;
      return (0, ns.d)(!0, Gs, cs, bs), (0, us.d)(Ks, Gs), Gs || Es ? ws : null
    }
  },
  11239: (ss, ws, Gs) => {
    Gs.d(ws, {
      b: () => cs,
      c: () => ns
    });
    let us = null;
    const ns = function(ss) {
        const ws = {
          cycle: ss,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return us = ws, () => {
          us === ws && (us = null)
        }
      },
      cs = () => {
        var ss;
        return null !== (ss = us) && void 0 !== ss && ss.canCycle() ? us.cycle : null
      }
  },
  40799: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => ns,
      h: () => cs
    });
    const us = new Map;

    function ns(ss) {
      var ws;
      return null === ss ? null : null !== (ws = us.get(ss)) && void 0 !== ws ? ws : null
    }

    function cs(ss, ws) {
      return us.set(ss, ws), () => {
        us.get(ss) === ws && us.delete(ss)
      }
    }
  },
  42490: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => Es
    });
    var us = Gs(42493);
    const ns = [0, 0, 0];
    class cs {
      constructor(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ns;
        this.pool = ss, this.origin = ws, this.count = 0, this.free = []
      }
      take() {
        var ss;
        const ws = null !== (ss = this.free.pop()) && void 0 !== ss ? ss : this.count++;
        return ws >= this.pool.capacity && this.pool.grow(Math.max(2 * this.pool.capacity, ws + 1)), this.hide(ws), ws
      }
      release(ss) {
        this.hide(ss), this.free.push(ss)
      }
      write(ss, ws, Gs, ns) {
        const {
          records: cs
        } = this.pool, {
          origin: Es
        } = this, Ks = ss * us.e;
        cs[Ks] = ws - Es[0], cs[Ks + 1] = Gs - Es[1], cs[Ks + 2] = ns - Es[2], cs[Ks + us.g] = 0, this.pool.markDirty(ss)
      }
      hide(ss) {
        this.pool.records[ss * us.e + us.g] = 1, this.pool.markDirty(ss)
      }
      commit() {
        this.pool.commit(this.count)
      }
      dispose() {
        this.pool.dispose()
      }
    }
    class Es {
      constructor(ss, ws, Gs) {
        this.api = ss, this.model = ws, this.initialCapacity = Gs, this.kinds = new Map, this.origin = [0, 0, 0]
      }
      kindOf(ss) {
        let ws = this.kinds.get(ss);
        if (void 0 === ws) {
          const Gs = this.api.createInstancePool({
            ...this.model,
            item: ss
          }, this.initialCapacity);
          null === Gs || void 0 === Gs || Gs.setOrigin(this.origin[0], this.origin[1], this.origin[2]), ws = Gs && new cs(Gs, this.origin), this.kinds.set(ss, ws)
        }
        return ws
      }
      follow(ss) {
        const {
          origin: ws
        } = this;
        if (Math.abs(ss[0] - ws[0]) <= 512 && Math.abs(ss[1] - ws[1]) <= 512 && Math.abs(ss[2] - ws[2]) <= 512) return !1;
        ws[0] = Math.floor(ss[0]), ws[1] = Math.floor(ss[1]), ws[2] = Math.floor(ss[2]);
        for (const Gs of this.kinds.values()) null === Gs || void 0 === Gs || Gs.pool.setOrigin(ws[0], ws[1], ws[2]);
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
  40146: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => ns,
      i: () => cs
    });
    var us = Gs(67);
    class ns {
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

    function cs(ss) {
      const [ws, Gs] = (0, us.useState)((() => ss.get()));
      return (0, us.useEffect)((() => (Gs(ss.get()), ss.subscribe((() => {
        Gs(ss.get())
      })))), [ss]), ws
    }
  },
  42434: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => cs,
      h: () => qs
    });
    var us = Gs(838),
      ns = Gs(41624);
    const cs = 1.2,
      Es = {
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
        aj: .5,
        Qcs: !1
      },
      Ks = {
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
        aj: .5,
        Qcs: !1
      },
      bs = {
        physicsBodyDimensions: {
          width: us.i.Ik,
          height: us.i.ek
        },
        hitBoxDimensions: {
          width: us.i.Ik + .4,
          height: us.i.ek + .6
        },
        eyeHeight: us.i.ek * us.i.playerEyeToHeightRatio,
        rideHeight: us.i.ek - .3,
        aj: .5,
        Qcs: !1
      },
      os = {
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
        aj: .5,
        Qcs: !1
      },
      Zs = {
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
        aj: .5,
        Qcs: !1
      },
      Us = {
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
        aj: .5,
        Qcs: !1
      },
      Ps = {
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
        aj: .5,
        Qcs: !1
      },
      xs = {
        Player: {
          defaultName: "Player",
          physicsBodyDimensions: {
            width: us.i.Ik,
            height: us.i.ek
          },
          hitBoxDimensions: {
            width: us.i.Ik + .4,
            height: us.i.ek + .6
          },
          eyeHeight: us.i.ek * us.i.playerEyeToHeightRatio,
          rideHeight: us.i.ek - .1,
          aj: ns.f.aj,
          Qcs: !0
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
          aj: .5,
          Qcs: !1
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
          aj: .5,
          Qcs: !1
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
          aj: .5,
          Qcs: !1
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
          aj: .5,
          Qcs: !1
        },
        Camel: {
          modelScale: cs,
          physicsBodyDimensions: {
            width: .5 * cs,
            height: 2.1 * cs
          },
          hitBoxDimensions: {
            width: 1.6 * cs,
            height: 2.3 * cs
          },
          eyeHeight: 2.1 * cs,
          rideHeight: 1.5 * cs,
          aj: .5,
          Qcs: !1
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
          aj: .5,
          Qcs: !1
        },
        "Cave Golem": Es,
        "Draugr Zombie": {
          ...bs,
          defaultPose: "zombie"
        },
        "Draugr Skeleton": bs,
        "Frost Golem": Es,
        "Frost Zombie": {
          ...bs,
          defaultPose: "zombie"
        },
        "Frost Skeleton": bs,
        "Draugr Knight": {
          physicsBodyDimensions: {
            width: us.i.Ik,
            height: us.i.ek
          },
          hitBoxDimensions: {
            width: us.i.Ik + .4,
            height: 2.8
          },
          eyeHeight: 1.9,
          rideHeight: 1.8,
          aj: .5,
          Qcs: !1
        },
        Wolf: os,
        Bear: Zs,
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
          aj: .5,
          Qcs: !1
        },
        Stag: Us,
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
          aj: .5,
          Qcs: !1
        },
        Gorilla: Ps,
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
          aj: .5,
          Qcs: !1
        },
        "Draugr Huntress": bs,
        "Magma Golem": Es,
        "Spirit Golem": Es,
        "Spirit Wolf": os,
        "Spirit Bear": Zs,
        "Spirit Stag": Us,
        "Spirit Gorilla": Ps,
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
          aj: .5,
          Qcs: !1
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
          aj: .5,
          Qcs: !1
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
          aj: .5,
          Qcs: !1
        },
        NPC: {
          physicsBodyDimensions: {
            width: us.i.Ik,
            height: us.i.ek
          },
          hitBoxDimensions: {
            width: us.i.Ik + .4,
            height: us.i.ek + .6
          },
          eyeHeight: us.i.ek * us.i.playerEyeToHeightRatio,
          rideHeight: us.i.ek - .1,
          aj: .5,
          Qcs: !1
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
          aj: .5,
          Qcs: !1
        },
        "Bobino Musculino": {
          physicsBodyDimensions: {
            width: us.i.Ik,
            height: us.i.ek
          },
          hitBoxDimensions: {
            width: us.i.Ik + .4,
            height: us.i.ek + .6
          },
          eyeHeight: us.i.ek * us.i.playerEyeToHeightRatio,
          rideHeight: us.i.ek - .1,
          aj: .5,
          Qcs: !1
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
          aj: .5,
          Qcs: !1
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
          aj: .5,
          Qcs: !1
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
          aj: .5,
          Qcs: !1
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
          aj: .5,
          Qcs: !1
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
          aj: .5,
          Qcs: !1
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
          aj: .5,
          Qcs: !1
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
          aj: .5,
          Qcs: !1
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
          aj: .5,
          Qcs: !1
        },
        Zombie: {
          ...bs,
          defaultPose: "zombie"
        },
        Skeleton: bs,
        Mummy: {
          ...bs,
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
          aj: .5,
          Qcs: !1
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
          aj: .5,
          Qcs: !1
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
          aj: .5,
          Qcs: !1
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
          aj: .5,
          Qcs: !1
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
          aj: .5,
          Qcs: !1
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
          aj: .5,
          Qcs: !1
        },
        "Iron Guardian": Ks,
        "Gold Guardian": Ks,
        "Diamond Guardian": Ks,
        "Moonstone Guardian": Ks,
        "Iron Goofy Golem": Ks,
        "Gold Goofy Golem": Ks,
        "Diamond Goofy Golem": Ks,
        "Moonstone Goofy Golem": Ks,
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
          aj: .5,
          Qcs: !1
        }
      };

    function qs(ss) {
      return xs[ss]
    }
  },
  42391: (ss, ws, Gs) => {
    Gs.d(ws, {
      B: () => ms,
      F: () => Ps,
      H: () => ks,
      L: () => Ms,
      P: () => ns,
      b: () => Zs,
      f: () => bs,
      g: () => Cs,
      j: () => os,
      m: () => Ks,
      n: () => Es,
      p: () => cs,
      r: () => xs,
      u: () => rs,
      y: () => Ds,
      z: () => gs
    });
    var us = Gs(11953);

    function ns(ss) {
      return Math.floor(ss).toLocaleString("en-US")
    }
    const cs = 2e3,
      Es = .005,
      Ks = .001,
      bs = 2,
      os = "Fluid Tank",
      Zs = "Coolant Mixer",
      Us = 144;

    function Ps(ss) {
      const ws = ss.split("|")[0];
      return (0, us.o)(ws) ? ws === us.c ? "cryo" : "water" : null
    }
    const xs = [
        [1, 0, 0],
        [-1, 0, 0],
        [0, 1, 0],
        [0, -1, 0],
        [0, 0, 1],
        [0, 0, -1]
      ],
      qs = 63;

    function ks(ss) {
      let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      const Gs = ws ? function(ss, ws, Gs) {
        const us = xs.findIndex((us => {
          let [ns, cs, Es] = us;
          return ns === ss && cs === ws && Es === Gs
        }));
        return us < 0 ? 0 : 1 << us
      }(ws[0], ws[1], ws[2]) : 0;
      return "maker" === ss ? {
        kind: ss,
        faces: Gs
      } : "user" === ss ? {
        kind: ss,
        faces: qs & ~Gs
      } : {
        kind: ss,
        faces: qs
      }
    }

    function Qs(ss) {
      return "pipe" === ss || "tank" === ss || "maker" === ss
    }

    function Ms(ss, ws, Gs) {
      return 0 !== (ss.faces & 1 << Gs) && 0 !== (ws.faces & 1 << (1 ^ Gs)) && (Qs(ss.kind) || Qs(ws.kind))
    }
    const ls = (ss, ws, Gs, us) => ({
        input: ss,
        inputAmount: us,
        output: ws,
        outputAmount: Gs
      }),
      Cs = {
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
          recipes: [ls("Uranium Grit", "Uranium Pellet", 1, 12), ls("Spent Pellet", "Plutonium Pellet", 1, 4)],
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
          recipes: [ls("Biomass", "", 0, 1)],
          powerPerOp: 720,
          waterPerOp: 144,
          cryoMade: Us,
          couplable: !0,
          couplerSlot: 1
        }
      };

    function ms(ss, ws) {
      return 1e3 * (null !== ws && void 0 !== ws ? ws : 0) / ss.opMs
    }

    function gs(ss) {
      let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      const Gs = ms(Cs["Coolant Mixer"], Us) * ws;
      return ss <= 0 ? 0 : Math.ceil(ss / Gs - 1e-9)
    }
    const rs = "baf2Water",
      Ds = "baf2WaterRequest"
  },
  41055: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => us
    });
    const us = {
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
  42388: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => Fs,
      f: () => ms,
      i: () => Cs
    });
    var us = Gs(11861),
      ns = Gs(11881),
      cs = Gs(11953),
      Es = Gs(42391),
      Ks = Gs(11944);
    const bs = (0, Es.H)("pipe"),
      os = (0, Es.H)("tank"),
      Zs = (0, Es.H)("port"),
      Us = "Reactor Port";

    function Ps(ss, ws, Gs) {
      const us = new Set([cs.g, cs.c, Us, ...ws, ...Gs, ...ss ? [Es.j] : []]);
      return {
        makers: new Set(ws),
        roots: us
      }
    }
    const xs = {
        water: Ps(!0, ["Condenser"], ["Centrifuge", "Synthesizer", Es.b]),
        cryo: Ps(!1, [Es.b], [])
      },
      qs = new Set([...xs.water.roots, ...xs.cryo.roots]),
      ks = {
        nx: [-1, 0, 0],
        ny: [0, -1, 0],
        nz: [0, 0, -1],
        px: [1, 0, 0],
        py: [0, 1, 0],
        pz: [0, 0, 1]
      },
      Qs = ns.c.map((ss => ks[ss])),
      Ms = Qs.map((ss => {
        let [ws, Gs, us] = ss;
        return Es.r.findIndex((ss => {
          let [ns, cs, Es] = ss;
          return ns === ws && cs === Gs && Es === us
        }))
      }));

    function ls(ss) {
      let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "water";
      const Gs = us.i[ss],
        ns = null === Gs || void 0 === Gs ? void 0 : Gs.meta.rootName,
        Ps = xs[ws];
      if (!ns || !Ps.roots.has(ns)) return null;
      if ((0, cs.o)(ns)) return (0, Es.F)(Gs.name) === ws ? bs : null;
      if (ns === Es.j) return os;
      if (ns === Us) return Gs.name.endsWith("|Water") ? Zs : null;
      const [qs, ks] = Ks.h[(Gs.meta.rot || 1) - 1];
      return (0, Es.H)(Ps.makers.has(ns) ? "maker" : "user", [-qs, 0, -ks])
    }

    function Cs(ss, ws, Gs, ns) {
      let cs = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "water";
      const {
        makers: Ks
      } = xs[cs];
      return Qs.some(((os, Zs) => {
        var Us, Ps;
        let [xs, qs, ks] = os;
        const Qs = ss(ws + xs, Gs + qs, ns + ks),
          Cs = ls(Qs, cs);
        return null !== Cs && Ks.has(null !== (Us = null === (Ps = us.i[Qs]) || void 0 === Ps ? void 0 : Ps.meta.rootName) && void 0 !== Us ? Us : "") && !(0, Es.L)(bs, Cs, Ms[Zs])
      }))
    }

    function ms(ss) {
      const ws = us.i[ss];
      return ws ? (0, Es.F)(ws.name) : null
    }
    let gs = null;

    function rs(ss) {
      if (!gs) {
        gs = new Map;
        for (const ss of ["water", "cryo"])
          for (let ws = 0; ws < 64; ws++)
            for (const Gs of [!1, !0]) gs.set((0, cs.q)(ss, ws, Gs), {
              tU: ss,
              mask: ws,
              full: Gs
            })
      }
      return gs.get(ss)
    }
    const Ds = new Map(Array.from({
      length: cs.k + 1
    }, ((ss, ws) => [(0, cs.t)(ws), ws])));

    function ys(ss, ws, Gs, ns, cs, Es) {
      return Qs.some(((Ks, bs) => {
        var os, Zs, Us;
        let [Ps, xs, qs] = Ks;
        if (0 === (Es >> bs & 1)) return !1;
        const ks = null !== (os = null === (Zs = us.i[ss(ws + Ps, Gs + xs, ns + qs)]) || void 0 === Zs ? void 0 : Zs.name) && void 0 !== os ? os : "",
          Qs = rs(ks);
        return Qs ? Qs.tU === cs && Qs.full : (null !== (Us = function(ss) {
          var ws;
          return null !== (ws = Ds.get(ss)) && void 0 !== ws ? ws : null
        }(ks)) && void 0 !== Us ? Us : 0) > 0
      }))
    }
    class Fs {
      constructor() {
        this.reshapeOffsets = Qs
      }
      handles(ss) {
        return null !== ms(ss)
      }
      affects(ss) {
        var ws, Gs;
        return qs.has(null !== (ws = null === (Gs = us.i[ss]) || void 0 === Gs ? void 0 : Gs.meta.rootName) && void 0 !== ws ? ws : "")
      }
      placedBy(ss) {
        var ws;
        return (null === (ws = us.i[ss]) || void 0 === ws ? void 0 : ws.meta.rootName) === cs.c ? cs.g : null
      }
      shape(ss, ws, Gs, ns, Ks, os) {
        var Zs, Us, Ps;
        const xs = null !== (Zs = null === (Us = us.i[Ks]) || void 0 === Us ? void 0 : Us.name) && void 0 !== Zs ? Zs : "",
          qs = os || xs !== cs.g ? null !== (Ps = (0, Es.F)(xs)) && void 0 !== Ps ? Ps : "water" : function(ss, ws, Gs, us) {
            return Qs.some(((ns, cs) => {
              let [Ks, os, Zs] = ns;
              const Us = ls(ss(ws + Ks, Gs + os, us + Zs), "cryo");
              return null !== Us && "port" !== Us.kind && (0, Es.L)(bs, Us, Ms[cs])
            })) ? "cryo" : "water"
          }(ss, ws, Gs, ns),
          ks = function(ss, ws, Gs, us) {
            let ns = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "water",
              cs = 0;
            return Qs.forEach(((Ks, os) => {
              let [Zs, Us, Ps] = Ks;
              const xs = ls(ss(ws + Zs, Gs + Us, us + Ps), ns);
              xs && (0, Es.L)(bs, xs, Ms[os]) && (cs |= 1 << os)
            })), cs
          }(ss, ws, Gs, ns, qs),
          Cs = os ? function(ss) {
            var ws;
            return !0 === (null === (ws = rs(ss)) || void 0 === ws ? void 0 : ws.full)
          }(xs) : ys(ss, ws, Gs, ns, qs, ks);
        return (0, us.j)((0, cs.q)(qs, ks, Cs))
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);