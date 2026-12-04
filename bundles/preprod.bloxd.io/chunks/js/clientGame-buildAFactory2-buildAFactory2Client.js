export const id = 12;
export const ids = [12];
export const modules = {
  39810: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => Fs,
      h: () => is,
      j: () => Ks,
      m: () => Ns
    });
    var fs = xs(36659),
      Bs = xs(3872),
      Gs = xs(3875),
      Ys = xs(10785),
      Xs = xs(1765),
      rs = xs(66),
      Es = xs(88),
      qs = xs(1518);

    function Ns() {
      var ss;
      return (0, Xs.f)(Bs.i, (0, Bs.A)()), (0, qs.jsx)(qs.Fragment, {
        children: null === (ss = (0, Bs.A)()) || void 0 === ss ? void 0 : ss.content
      })
    }

    function Ks(ss) {
      var ds;
      let {
        show: xs
      } = ss;
      (0, Xs.f)(Bs.i, (0, Bs.A)());
      const Es = null === (ds = (0, Bs.A)()) || void 0 === ds ? void 0 : ds.menu;
      return (0, rs.useEffect)((() => {
        var ss;
        xs || (null === Es || void 0 === Es || null === (ss = Es.onClose) || void 0 === ss || ss.call(Es), (0, Gs.r)())
      }), [xs, Es]), (0, rs.useEffect)((() => xs ? (0, Ys.i)(Gs.A, Gs.f) : void 0), [xs]), (0, qs.jsx)(fs.e, {
        showing: xs,
        globallyUniqueKey: "clientGameMenu",
        children: null === Es || void 0 === Es ? void 0 : Es.content
      })
    }
    const ws = new Map,
      Ls = new Set;

    function Vs(ss, ds) {
      ds ? ws.set(ss, ds) : ws.delete(ss);
      for (const xs of Ls) xs()
    }

    function Fs(ss) {
      let {
        placement: ds = "bottom"
      } = ss;
      const xs = (0, rs.useRef)(null);
      return (0, rs.useLayoutEffect)((() => {
        const ss = xs.current;
        return Vs(ds, ss), () => {
          ws.get(ds) === ss && Vs(ds, null)
        }
      }), [ds]), (0, qs.jsx)("div", {
        ref: xs,
        id: `clientGameHud-${ds}`,
        style: {
          display: "contents"
        }
      })
    }

    function is(ss) {
      let {
        children: ds,
        placement: xs = "bottom"
      } = ss;
      const [fs, Bs] = (0, rs.useState)((() => {
        var ss;
        return null !== (ss = ws.get(xs)) && void 0 !== ss ? ss : null
      }));
      return (0, rs.useEffect)((() => {
        const ss = () => {
          var ss;
          Bs(null !== (ss = ws.get(xs)) && void 0 !== ss ? ss : null)
        };
        return Ls.add(ss), ss(), () => {
          Ls.delete(ss)
        }
      }), [xs]), fs ? (0, Es.createPortal)(ds, fs) : null
    }
  },
  36659: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => Gs
    });
    var fs = xs(5946),
      Bs = xs(5948);

    function Gs(ss) {
      let {
        children: ds,
        showing: xs,
        globallyUniqueKey: Gs,
        alwaysMountChildren: Ys = !1,
        doGameplayStartStopOnShow: Xs = !0,
        keepsMovement: rs = !1
      } = ss;
      return (0, Bs.c)(!0, xs, Gs, rs), (0, fs.d)(Xs, xs), xs || Ys ? ds : null
    }
  },
  10785: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => Gs,
      i: () => Bs
    });
    let fs = null;
    const Bs = function(ss) {
        const ds = {
          cycle: ss,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return fs = ds, () => {
          fs === ds && (fs = null)
        }
      },
      Gs = () => {
        var ss;
        return null !== (ss = fs) && void 0 !== ss && ss.canCycle() ? fs.cycle : null
      }
  },
  39978: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => Bs,
      h: () => Gs
    });
    const fs = new Map;

    function Bs(ss) {
      var ds;
      return null === ss ? null : null !== (ds = fs.get(ss)) && void 0 !== ds ? ds : null
    }

    function Gs(ss, ds) {
      return fs.set(ss, ds), () => {
        fs.get(ss) === ds && fs.delete(ss)
      }
    }
  },
  41784: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => Ys
    });
    var fs = xs(41790);
    const Bs = [0, 0, 0];
    class Gs {
      constructor(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Bs;
        this.pool = ss, this.origin = ds, this.count = 0, this.free = []
      }
      take() {
        var ss;
        const ds = null !== (ss = this.free.pop()) && void 0 !== ss ? ss : this.count++;
        return ds >= this.pool.capacity && this.pool.grow(Math.max(2 * this.pool.capacity, ds + 1)), this.hide(ds), ds
      }
      release(ss) {
        this.hide(ss), this.free.push(ss)
      }
      write(ss, ds, xs, Bs) {
        const {
          records: Gs
        } = this.pool, {
          origin: Ys
        } = this, Xs = ss * fs.c;
        Gs[Xs] = ds - Ys[0], Gs[Xs + 1] = xs - Ys[1], Gs[Xs + 2] = Bs - Ys[2], Gs[Xs + fs.g] = 0, this.pool.markDirty(ss)
      }
      hide(ss) {
        this.pool.records[ss * fs.c + fs.g] = 1, this.pool.markDirty(ss)
      }
      commit() {
        this.pool.commit(this.count)
      }
      dispose() {
        this.pool.dispose()
      }
    }
    class Ys {
      constructor(ss, ds, xs) {
        this.api = ss, this.model = ds, this.initialCapacity = xs, this.kinds = new Map, this.origin = [0, 0, 0]
      }
      kindOf(ss) {
        let ds = this.kinds.get(ss);
        if (void 0 === ds) {
          const xs = this.api.createInstancePool({
            ...this.model,
            item: ss
          }, this.initialCapacity);
          null === xs || void 0 === xs || xs.setOrigin(this.origin[0], this.origin[1], this.origin[2]), ds = xs && new Gs(xs, this.origin), this.kinds.set(ss, ds)
        }
        return ds
      }
      follow(ss) {
        const {
          origin: ds
        } = this;
        if (Math.abs(ss[0] - ds[0]) <= 512 && Math.abs(ss[1] - ds[1]) <= 512 && Math.abs(ss[2] - ds[2]) <= 512) return !1;
        ds[0] = Math.floor(ss[0]), ds[1] = Math.floor(ss[1]), ds[2] = Math.floor(ss[2]);
        for (const xs of this.kinds.values()) null === xs || void 0 === xs || xs.pool.setOrigin(ds[0], ds[1], ds[2]);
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
  41722: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => Ls
    });
    var fs = xs(856),
      Bs = xs(40871);
    const Gs = 1.2,
      Ys = {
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
        BX: .5,
        ZJs: !1
      },
      Xs = {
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
        BX: .5,
        ZJs: !1
      },
      rs = {
        physicsBodyDimensions: {
          width: fs.e.uV,
          height: fs.e.gV
        },
        hitBoxDimensions: {
          width: fs.e.uV + .4,
          height: fs.e.gV + .6
        },
        eyeHeight: fs.e.gV * fs.e.playerEyeToHeightRatio,
        rideHeight: fs.e.gV - .3,
        BX: .5,
        ZJs: !1
      },
      Es = {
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
        BX: .5,
        ZJs: !1
      },
      qs = {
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
        BX: .5,
        ZJs: !1
      },
      Ns = {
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
        BX: .5,
        ZJs: !1
      },
      Ks = {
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
        BX: .5,
        ZJs: !1
      },
      ws = {
        Player: {
          defaultName: "Player",
          physicsBodyDimensions: {
            width: fs.e.uV,
            height: fs.e.gV
          },
          hitBoxDimensions: {
            width: fs.e.uV + .4,
            height: fs.e.gV + .6
          },
          eyeHeight: fs.e.gV * fs.e.playerEyeToHeightRatio,
          rideHeight: fs.e.gV - .1,
          BX: Bs.g.BX,
          ZJs: !0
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
          BX: .5,
          ZJs: !1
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
          BX: .5,
          ZJs: !1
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
          BX: .5,
          ZJs: !1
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
          BX: .5,
          ZJs: !1
        },
        Camel: {
          modelScale: Gs,
          physicsBodyDimensions: {
            width: .6,
            height: 2.52
          },
          hitBoxDimensions: {
            width: 1.92,
            height: 2.76
          },
          eyeHeight: 2.52,
          rideHeight: 1.7999999999999998,
          BX: .5,
          ZJs: !1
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
          BX: .5,
          ZJs: !1
        },
        "Cave Golem": Ys,
        "Draugr Zombie": {
          ...rs,
          defaultPose: "zombie"
        },
        "Draugr Skeleton": rs,
        "Frost Golem": Ys,
        "Frost Zombie": {
          ...rs,
          defaultPose: "zombie"
        },
        "Frost Skeleton": rs,
        "Draugr Knight": {
          physicsBodyDimensions: {
            width: fs.e.uV,
            height: fs.e.gV
          },
          hitBoxDimensions: {
            width: fs.e.uV + .4,
            height: 2.8
          },
          eyeHeight: 1.9,
          rideHeight: 1.8,
          BX: .5,
          ZJs: !1
        },
        Wolf: Es,
        Bear: qs,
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
          BX: .5,
          ZJs: !1
        },
        Stag: Ns,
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
          BX: .5,
          ZJs: !1
        },
        Gorilla: Ks,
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
          BX: .5,
          ZJs: !1
        },
        "Draugr Huntress": rs,
        "Magma Golem": Ys,
        "Spirit Golem": Ys,
        "Spirit Wolf": Es,
        "Spirit Bear": qs,
        "Spirit Stag": Ns,
        "Spirit Gorilla": Ks,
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
          BX: .5,
          ZJs: !1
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
          BX: .5,
          ZJs: !1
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
          BX: .5,
          ZJs: !1
        },
        NPC: {
          physicsBodyDimensions: {
            width: fs.e.uV,
            height: fs.e.gV
          },
          hitBoxDimensions: {
            width: fs.e.uV + .4,
            height: fs.e.gV + .6
          },
          eyeHeight: fs.e.gV * fs.e.playerEyeToHeightRatio,
          rideHeight: fs.e.gV - .1,
          BX: .5,
          ZJs: !1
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
          BX: .5,
          ZJs: !1
        },
        "Bobino Musculino": {
          physicsBodyDimensions: {
            width: fs.e.uV,
            height: fs.e.gV
          },
          hitBoxDimensions: {
            width: fs.e.uV + .4,
            height: fs.e.gV + .6
          },
          eyeHeight: fs.e.gV * fs.e.playerEyeToHeightRatio,
          rideHeight: fs.e.gV - .1,
          BX: .5,
          ZJs: !1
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
          BX: .5,
          ZJs: !1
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
          BX: .5,
          ZJs: !1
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
          BX: .5,
          ZJs: !1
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
          BX: .5,
          ZJs: !1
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
          BX: .5,
          ZJs: !1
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
          BX: .5,
          ZJs: !1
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
          BX: .5,
          ZJs: !1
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
          BX: .5,
          ZJs: !1
        },
        Zombie: {
          ...rs,
          defaultPose: "zombie"
        },
        Skeleton: rs,
        Mummy: {
          ...rs,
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
          BX: .5,
          ZJs: !1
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
          BX: .5,
          ZJs: !1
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
          BX: .5,
          ZJs: !1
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
          BX: .5,
          ZJs: !1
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
          BX: .5,
          ZJs: !1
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
          BX: .5,
          ZJs: !1
        },
        "Iron Guardian": Xs,
        "Gold Guardian": Xs,
        "Diamond Guardian": Xs,
        "Moonstone Guardian": Xs,
        "Iron Goofy Golem": Xs,
        "Gold Goofy Golem": Xs,
        "Diamond Goofy Golem": Xs,
        "Moonstone Goofy Golem": Xs,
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
          BX: .5,
          ZJs: !1
        }
      };

    function Ls(ss) {
      return ws[ss]
    }
  },
  41677: (ss, ds, xs) => {
    xs.d(ds, {
      C: () => es,
      E: () => Rs,
      F: () => gs,
      J: () => us,
      N: () => Ks,
      R: () => Vs,
      T: () => is,
      V: () => Bs,
      e: () => qs,
      g: () => rs,
      k: () => ps,
      l: () => Es,
      n: () => Xs,
      r: () => Ys,
      u: () => Gs,
      y: () => ws
    });
    var fs = xs(11425);

    function Bs(ss) {
      return Math.floor(ss).toLocaleString("en-US")
    }
    const Gs = 2e3,
      Ys = .005,
      Xs = .001,
      rs = 2,
      Es = "Fluid Tank",
      qs = "Coolant Mixer",
      Ns = 144;

    function Ks(ss) {
      const ds = ss.split("|")[0];
      return (0, fs.n)(ds) ? ds === fs.c ? "cryo" : "water" : null
    }
    const ws = [
        [1, 0, 0],
        [-1, 0, 0],
        [0, 1, 0],
        [0, -1, 0],
        [0, 0, 1],
        [0, 0, -1]
      ],
      Ls = 63;

    function Vs(ss) {
      let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      const xs = ds ? function(ss, ds, xs) {
        const fs = ws.findIndex((fs => {
          let [Bs, Gs, Ys] = fs;
          return Bs === ss && Gs === ds && Ys === xs
        }));
        return fs < 0 ? 0 : 1 << fs
      }(ds[0], ds[1], ds[2]) : 0;
      return "maker" === ss ? {
        kind: ss,
        faces: xs
      } : "user" === ss ? {
        kind: ss,
        faces: Ls & ~xs
      } : {
        kind: ss,
        faces: Ls
      }
    }

    function Fs(ss) {
      return "pipe" === ss || "tank" === ss || "maker" === ss
    }

    function is(ss, ds, xs) {
      return 0 !== (ss.faces & 1 << xs) && 0 !== (ds.faces & 1 << (1 ^ xs)) && (Fs(ss.kind) || Fs(ds.kind))
    }
    const Os = (ss, ds, xs, fs) => ({
        input: ss,
        inputAmount: fs,
        output: ds,
        outputAmount: xs
      }),
      ps = {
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
          recipes: [Os("Uranium Grit", "Uranium Pellet", 1, 12), Os("Spent Pellet", "Plutonium Pellet", 1, 4)],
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
          recipes: [Os("Biomass", "", 0, 1)],
          powerPerOp: 720,
          waterPerOp: 144,
          cryoMade: Ns,
          couplable: !0,
          couplerSlot: 1
        }
      };

    function us(ss, ds) {
      return 1e3 * (null !== ds && void 0 !== ds ? ds : 0) / ss.opMs
    }

    function gs(ss) {
      let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      const xs = us(ps["Coolant Mixer"], Ns) * ds;
      return ss <= 0 ? 0 : Math.ceil(ss / xs - 1e-9)
    }
    const es = "baf2Water",
      Rs = "baf2WaterRequest"
  },
  40224: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => fs
    });
    const fs = {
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
  41669: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => bs,
      g: () => us,
      h: () => ps
    });
    var fs = xs(11351),
      Bs = xs(11372),
      Gs = xs(11425),
      Ys = xs(41677),
      Xs = xs(11423);
    const rs = (0, Ys.R)("pipe"),
      Es = (0, Ys.R)("tank"),
      qs = (0, Ys.R)("port"),
      Ns = "Reactor Port";

    function Ks(ss, ds, xs) {
      const fs = new Set([Gs.f, Gs.c, Ns, ...ds, ...xs, ...ss ? [Ys.l] : []]);
      return {
        makers: new Set(ds),
        roots: fs
      }
    }
    const ws = {
        water: Ks(!0, ["Condenser"], ["Centrifuge", "Synthesizer", Ys.e]),
        cryo: Ks(!1, [Ys.e], [])
      },
      Ls = new Set([...ws.water.roots, ...ws.cryo.roots]),
      Vs = {
        nx: [-1, 0, 0],
        ny: [0, -1, 0],
        nz: [0, 0, -1],
        px: [1, 0, 0],
        py: [0, 1, 0],
        pz: [0, 0, 1]
      },
      Fs = Bs.f.map((ss => Vs[ss])),
      is = Fs.map((ss => {
        let [ds, xs, fs] = ss;
        return Ys.y.findIndex((ss => {
          let [Bs, Gs, Ys] = ss;
          return Bs === ds && Gs === xs && Ys === fs
        }))
      }));

    function Os(ss) {
      let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "water";
      const xs = fs.f[ss],
        Bs = null === xs || void 0 === xs ? void 0 : xs.meta.rootName,
        Ks = ws[ds];
      if (!Bs || !Ks.roots.has(Bs)) return null;
      if ((0, Gs.n)(Bs)) return (0, Ys.N)(xs.name) === ds ? rs : null;
      if (Bs === Ys.l) return Es;
      if (Bs === Ns) return xs.name.endsWith("|Water") ? qs : null;
      const [Ls, Vs] = Xs.e[(xs.meta.rot || 1) - 1];
      return (0, Ys.R)(Ks.makers.has(Bs) ? "maker" : "user", [-Ls, 0, -Vs])
    }

    function ps(ss, ds, xs, Bs) {
      let Gs = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "water";
      const {
        makers: Xs
      } = ws[Gs];
      return Fs.some(((Es, qs) => {
        var Ns, Ks;
        let [ws, Ls, Vs] = Es;
        const Fs = ss(ds + ws, xs + Ls, Bs + Vs),
          ps = Os(Fs, Gs);
        return null !== ps && Xs.has(null !== (Ns = null === (Ks = fs.f[Fs]) || void 0 === Ks ? void 0 : Ks.meta.rootName) && void 0 !== Ns ? Ns : "") && !(0, Ys.T)(rs, ps, is[qs])
      }))
    }

    function us(ss) {
      const ds = fs.f[ss];
      return ds ? (0, Ys.N)(ds.name) : null
    }
    let gs = null;

    function es(ss) {
      if (!gs) {
        gs = new Map;
        for (const ss of ["water", "cryo"])
          for (let ds = 0; ds < 64; ds++)
            for (const xs of [!1, !0]) gs.set((0, Gs.o)(ss, ds, xs), {
              UN: ss,
              mask: ds,
              full: xs
            })
      }
      return gs.get(ss)
    }
    const Rs = new Map(Array.from({
      length: Gs.j + 1
    }, ((ss, ds) => [(0, Gs.r)(ds), ds])));

    function Ss(ss, ds, xs, Bs, Gs, Ys) {
      return Fs.some(((Xs, rs) => {
        var Es, qs, Ns;
        let [Ks, ws, Ls] = Xs;
        if (0 === (Ys >> rs & 1)) return !1;
        const Vs = null !== (Es = null === (qs = fs.f[ss(ds + Ks, xs + ws, Bs + Ls)]) || void 0 === qs ? void 0 : qs.name) && void 0 !== Es ? Es : "",
          Fs = es(Vs);
        return Fs ? Fs.UN === Gs && Fs.full : (null !== (Ns = function(ss) {
          var ds;
          return null !== (ds = Rs.get(ss)) && void 0 !== ds ? ds : null
        }(Vs)) && void 0 !== Ns ? Ns : 0) > 0
      }))
    }
    class bs {
      constructor() {
        this.reshapeOffsets = Fs
      }
      handles(ss) {
        return null !== us(ss)
      }
      affects(ss) {
        var ds, xs;
        return Ls.has(null !== (ds = null === (xs = fs.f[ss]) || void 0 === xs ? void 0 : xs.meta.rootName) && void 0 !== ds ? ds : "")
      }
      placedBy(ss) {
        var ds;
        return (null === (ds = fs.f[ss]) || void 0 === ds ? void 0 : ds.meta.rootName) === Gs.c ? Gs.f : null
      }
      shape(ss, ds, xs, Bs, Xs, Es) {
        var qs, Ns, Ks;
        const ws = null !== (qs = null === (Ns = fs.f[Xs]) || void 0 === Ns ? void 0 : Ns.name) && void 0 !== qs ? qs : "",
          Ls = Es || ws !== Gs.f ? null !== (Ks = (0, Ys.N)(ws)) && void 0 !== Ks ? Ks : "water" : function(ss, ds, xs, fs) {
            return Fs.some(((Bs, Gs) => {
              let [Xs, Es, qs] = Bs;
              const Ns = Os(ss(ds + Xs, xs + Es, fs + qs), "cryo");
              return null !== Ns && "port" !== Ns.kind && (0, Ys.T)(rs, Ns, is[Gs])
            })) ? "cryo" : "water"
          }(ss, ds, xs, Bs),
          Vs = function(ss, ds, xs, fs) {
            let Bs = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "water",
              Gs = 0;
            return Fs.forEach(((Xs, Es) => {
              let [qs, Ns, Ks] = Xs;
              const ws = Os(ss(ds + qs, xs + Ns, fs + Ks), Bs);
              ws && (0, Ys.T)(rs, ws, is[Es]) && (Gs |= 1 << Es)
            })), Gs
          }(ss, ds, xs, Bs, Ls),
          ps = Es ? function(ss) {
            var ds;
            return !0 === (null === (ds = es(ss)) || void 0 === ds ? void 0 : ds.full)
          }(ws) : Ss(ss, ds, xs, Bs, Ls, Vs);
        return (0, fs.j)((0, Gs.o)(Ls, Vs, ps))
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);