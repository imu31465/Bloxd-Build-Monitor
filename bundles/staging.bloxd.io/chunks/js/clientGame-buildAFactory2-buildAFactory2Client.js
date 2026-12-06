export const id = 12;
export const ids = [12];
export const modules = {
  39694: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => Ts,
      d: () => ws,
      g: () => qs,
      k: () => As,
      o: () => Ds,
      s: () => Xs,
      u: () => Ms
    });
    var ks = ts(36505),
      os = ts(3865),
      Es = ts(3873),
      Ps = ts(10901),
      Os = ts(1762),
      zs = ts(39702),
      hs = ts(49),
      ps = ts(66),
      xs = ts(1516);

    function Ds() {
      var ss;
      return (0, Os.g)(os.i, (0, os.E)()), (0, xs.jsx)(xs.Fragment, {
        children: null === (ss = (0, os.E)()) || void 0 === ss ? void 0 : ss.content
      })
    }

    function qs(ss) {
      var Cs;
      let {
        show: ts
      } = ss;
      (0, Os.g)(os.i, (0, os.E)());
      const zs = null === (Cs = (0, os.E)()) || void 0 === Cs ? void 0 : Cs.menu;
      return (0, hs.useEffect)((() => {
        var ss;
        ts || (null === zs || void 0 === zs || null === (ss = zs.onClose) || void 0 === ss || ss.call(zs), (0, Es.p)())
      }), [ts, zs]), (0, hs.useEffect)((() => ts ? (0, Ps.g)(Es.B, Es.f) : void 0), [ts]), (0, xs.jsx)(ks.b, {
        showing: ts,
        globallyUniqueKey: "clientGameMenu",
        children: null === zs || void 0 === zs ? void 0 : zs.content
      })
    }
    const fs = new Map;

    function Hs(ss) {
      let Cs = fs.get(ss);
      return Cs || (Cs = new zs.c, fs.set(ss, Cs)), Cs
    }

    function Ts(ss) {
      let {
        placement: Cs = "bottom"
      } = ss;
      const ts = (0, hs.useRef)(null);
      return (0, hs.useLayoutEffect)((() => Hs(Cs).claim(ts.current)), [Cs]), (0, xs.jsx)("div", {
        ref: ts,
        id: `clientGameHud-${Cs}`,
        style: {
          display: "contents"
        }
      })
    }

    function Ms(ss) {
      return (0, zs.d)(Hs(ss))
    }

    function ws(ss) {
      let {
        children: Cs,
        placement: ts = "bottom"
      } = ss;
      const ks = Ms(ts);
      return ks ? (0, ps.createPortal)(Cs, ks) : null
    }
    const Xs = new zs.c;

    function As() {
      const ss = (0, zs.d)(Xs);
      return (0, xs.jsx)("div", {
        className: "ClientGameTopCentre",
        style: null === ss ? void 0 : {
          "--top-hud-floor": `${ss}px`
        },
        children: (0, xs.jsx)(Ts, {
          placement: "topCentre"
        })
      })
    }
  },
  36505: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => Es
    });
    var ks = ts(5974),
      os = ts(5982);

    function Es(ss) {
      let {
        children: Cs,
        showing: ts,
        globallyUniqueKey: Es,
        alwaysMountChildren: Ps = !1,
        doGameplayStartStopOnShow: Os = !0,
        keepsMovement: zs = !1
      } = ss;
      return (0, os.e)(!0, ts, Es, zs), (0, ks.b)(Os, ts), ts || Ps ? Cs : null
    }
  },
  10901: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => Es,
      g: () => os
    });
    let ks = null;
    const os = function(ss) {
        const Cs = {
          cycle: ss,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return ks = Cs, () => {
          ks === Cs && (ks = null)
        }
      },
      Es = () => {
        var ss;
        return null !== (ss = ks) && void 0 !== ss && ss.canCycle() ? ks.cycle : null
      }
  },
  39887: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => os,
      e: () => Es
    });
    const ks = new Map;

    function os(ss) {
      var Cs;
      return null === ss ? null : null !== (Cs = ks.get(ss)) && void 0 !== Cs ? Cs : null
    }

    function Es(ss, Cs) {
      return ks.set(ss, Cs), () => {
        ks.get(ss) === Cs && ks.delete(ss)
      }
    }
  },
  41638: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => Ps
    });
    var ks = ts(41647);
    const os = [0, 0, 0];
    class Es {
      constructor(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : os;
        this.pool = ss, this.origin = Cs, this.count = 0, this.free = []
      }
      take() {
        var ss;
        const Cs = null !== (ss = this.free.pop()) && void 0 !== ss ? ss : this.count++;
        return Cs >= this.pool.capacity && this.pool.grow(Math.max(2 * this.pool.capacity, Cs + 1)), this.hide(Cs), Cs
      }
      release(ss) {
        this.hide(ss), this.free.push(ss)
      }
      write(ss, Cs, ts, os) {
        const {
          records: Es
        } = this.pool, {
          origin: Ps
        } = this, Os = ss * ks.b;
        Es[Os] = Cs - Ps[0], Es[Os + 1] = ts - Ps[1], Es[Os + 2] = os - Ps[2], Es[Os + ks.d] = 0, this.pool.markDirty(ss)
      }
      hide(ss) {
        this.pool.records[ss * ks.b + ks.d] = 1, this.pool.markDirty(ss)
      }
      commit() {
        this.pool.commit(this.count)
      }
      dispose() {
        this.pool.dispose()
      }
    }
    class Ps {
      constructor(ss, Cs, ts) {
        this.api = ss, this.model = Cs, this.initialCapacity = ts, this.kinds = new Map, this.origin = [0, 0, 0]
      }
      kindOf(ss) {
        let Cs = this.kinds.get(ss);
        if (void 0 === Cs) {
          const ts = this.api.createInstancePool({
            ...this.model,
            item: ss
          }, this.initialCapacity);
          null === ts || void 0 === ts || ts.setOrigin(this.origin[0], this.origin[1], this.origin[2]), Cs = ts && new Es(ts, this.origin), this.kinds.set(ss, Cs)
        }
        return Cs
      }
      follow(ss) {
        const {
          origin: Cs
        } = this;
        if (Math.abs(ss[0] - Cs[0]) <= 512 && Math.abs(ss[1] - Cs[1]) <= 512 && Math.abs(ss[2] - Cs[2]) <= 512) return !1;
        Cs[0] = Math.floor(ss[0]), Cs[1] = Math.floor(ss[1]), Cs[2] = Math.floor(ss[2]);
        for (const ts of this.kinds.values()) null === ts || void 0 === ts || ts.pool.setOrigin(Cs[0], Cs[1], Cs[2]);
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
  39702: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => os,
      d: () => Es
    });
    var ks = ts(49);
    class os {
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

    function Es(ss) {
      const [Cs, ts] = (0, ks.useState)((() => ss.get()));
      return (0, ks.useEffect)((() => (ts(ss.get()), ss.subscribe((() => {
        ts(ss.get())
      })))), [ss]), Cs
    }
  },
  41576: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => Es,
      f: () => fs
    });
    var ks = ts(831),
      os = ts(40721);
    const Es = 1.2,
      Ps = {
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
        YP: .5,
        MEs: !1
      },
      Os = {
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
        YP: .5,
        MEs: !1
      },
      zs = {
        physicsBodyDimensions: {
          width: ks.f.gM,
          height: ks.f.yM
        },
        hitBoxDimensions: {
          width: ks.f.gM + .4,
          height: ks.f.yM + .6
        },
        eyeHeight: ks.f.yM * ks.f.playerEyeToHeightRatio,
        rideHeight: ks.f.yM - .3,
        YP: .5,
        MEs: !1
      },
      hs = {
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
        YP: .5,
        MEs: !1
      },
      ps = {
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
        YP: .5,
        MEs: !1
      },
      xs = {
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
        YP: .5,
        MEs: !1
      },
      Ds = {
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
        YP: .5,
        MEs: !1
      },
      qs = {
        Player: {
          defaultName: "Player",
          physicsBodyDimensions: {
            width: ks.f.gM,
            height: ks.f.yM
          },
          hitBoxDimensions: {
            width: ks.f.gM + .4,
            height: ks.f.yM + .6
          },
          eyeHeight: ks.f.yM * ks.f.playerEyeToHeightRatio,
          rideHeight: ks.f.yM - .1,
          YP: os.d.YP,
          MEs: !0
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
          YP: .5,
          MEs: !1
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
          YP: .5,
          MEs: !1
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
          YP: .5,
          MEs: !1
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
          YP: .5,
          MEs: !1
        },
        Camel: {
          modelScale: Es,
          physicsBodyDimensions: {
            width: .5 * Es,
            height: 2.1 * Es
          },
          hitBoxDimensions: {
            width: 1.6 * Es,
            height: 2.3 * Es
          },
          eyeHeight: 2.1 * Es,
          rideHeight: 1.5 * Es,
          YP: .5,
          MEs: !1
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
          YP: .5,
          MEs: !1
        },
        "Cave Golem": Ps,
        "Draugr Zombie": {
          ...zs,
          defaultPose: "zombie"
        },
        "Draugr Skeleton": zs,
        "Frost Golem": Ps,
        "Frost Zombie": {
          ...zs,
          defaultPose: "zombie"
        },
        "Frost Skeleton": zs,
        "Draugr Knight": {
          physicsBodyDimensions: {
            width: ks.f.gM,
            height: ks.f.yM
          },
          hitBoxDimensions: {
            width: ks.f.gM + .4,
            height: 2.8
          },
          eyeHeight: 1.9,
          rideHeight: 1.8,
          YP: .5,
          MEs: !1
        },
        Wolf: hs,
        Bear: ps,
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
          YP: .5,
          MEs: !1
        },
        Stag: xs,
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
          YP: .5,
          MEs: !1
        },
        Gorilla: Ds,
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
          YP: .5,
          MEs: !1
        },
        "Draugr Huntress": zs,
        "Magma Golem": Ps,
        "Spirit Golem": Ps,
        "Spirit Wolf": hs,
        "Spirit Bear": ps,
        "Spirit Stag": xs,
        "Spirit Gorilla": Ds,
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
          YP: .5,
          MEs: !1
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
          YP: .5,
          MEs: !1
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
          YP: .5,
          MEs: !1
        },
        NPC: {
          physicsBodyDimensions: {
            width: ks.f.gM,
            height: ks.f.yM
          },
          hitBoxDimensions: {
            width: ks.f.gM + .4,
            height: ks.f.yM + .6
          },
          eyeHeight: ks.f.yM * ks.f.playerEyeToHeightRatio,
          rideHeight: ks.f.yM - .1,
          YP: .5,
          MEs: !1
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
          YP: .5,
          MEs: !1
        },
        "Bobino Musculino": {
          physicsBodyDimensions: {
            width: ks.f.gM,
            height: ks.f.yM
          },
          hitBoxDimensions: {
            width: ks.f.gM + .4,
            height: ks.f.yM + .6
          },
          eyeHeight: ks.f.yM * ks.f.playerEyeToHeightRatio,
          rideHeight: ks.f.yM - .1,
          YP: .5,
          MEs: !1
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
          YP: .5,
          MEs: !1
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
          YP: .5,
          MEs: !1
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
          YP: .5,
          MEs: !1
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
          YP: .5,
          MEs: !1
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
          YP: .5,
          MEs: !1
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
          YP: .5,
          MEs: !1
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
          YP: .5,
          MEs: !1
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
          YP: .5,
          MEs: !1
        },
        Zombie: {
          ...zs,
          defaultPose: "zombie"
        },
        Skeleton: zs,
        Mummy: {
          ...zs,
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
          YP: .5,
          MEs: !1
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
          YP: .5,
          MEs: !1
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
          YP: .5,
          MEs: !1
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
          YP: .5,
          MEs: !1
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
          YP: .5,
          MEs: !1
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
          YP: .5,
          MEs: !1
        },
        "Iron Guardian": Os,
        "Gold Guardian": Os,
        "Diamond Guardian": Os,
        "Moonstone Guardian": Os,
        "Iron Goofy Golem": Os,
        "Gold Goofy Golem": Os,
        "Diamond Goofy Golem": Os,
        "Moonstone Goofy Golem": Os,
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
          YP: .5,
          MEs: !1
        }
      };

    function fs(ss) {
      return qs[ss]
    }
  },
  41533: (ss, Cs, ts) => {
    ts.d(Cs, {
      B: () => As,
      F: () => Ds,
      I: () => Hs,
      K: () => Ms,
      O: () => os,
      c: () => ps,
      g: () => zs,
      h: () => Xs,
      i: () => hs,
      l: () => Os,
      m: () => Ps,
      o: () => Es,
      r: () => qs,
      s: () => us,
      v: () => ns,
      x: () => Ss
    });
    var ks = ts(11640);

    function os(ss) {
      return Math.floor(ss).toLocaleString("en-US")
    }
    const Es = 2e3,
      Ps = .005,
      Os = .001,
      zs = 2,
      hs = "Fluid Tank",
      ps = "Coolant Mixer",
      xs = 144;

    function Ds(ss) {
      const Cs = ss.split("|")[0];
      return (0, ks.i)(Cs) ? Cs === ks.e ? "cryo" : "water" : null
    }
    const qs = [
        [1, 0, 0],
        [-1, 0, 0],
        [0, 1, 0],
        [0, -1, 0],
        [0, 0, 1],
        [0, 0, -1]
      ],
      fs = 63;

    function Hs(ss) {
      let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      const ts = Cs ? function(ss, Cs, ts) {
        const ks = qs.findIndex((ks => {
          let [os, Es, Ps] = ks;
          return os === ss && Es === Cs && Ps === ts
        }));
        return ks < 0 ? 0 : 1 << ks
      }(Cs[0], Cs[1], Cs[2]) : 0;
      return "maker" === ss ? {
        kind: ss,
        faces: ts
      } : "user" === ss ? {
        kind: ss,
        faces: fs & ~ts
      } : {
        kind: ss,
        faces: fs
      }
    }

    function Ts(ss) {
      return "pipe" === ss || "tank" === ss || "maker" === ss
    }

    function Ms(ss, Cs, ts) {
      return 0 !== (ss.faces & 1 << ts) && 0 !== (Cs.faces & 1 << (1 ^ ts)) && (Ts(ss.kind) || Ts(Cs.kind))
    }
    const ws = (ss, Cs, ts, ks) => ({
        input: ss,
        inputAmount: ks,
        output: Cs,
        outputAmount: ts
      }),
      Xs = {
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
          recipes: [ws("Uranium Grit", "Uranium Pellet", 1, 12), ws("Spent Pellet", "Plutonium Pellet", 1, 4)],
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
          recipes: [ws("Biomass", "", 0, 1)],
          powerPerOp: 720,
          waterPerOp: 144,
          cryoMade: xs,
          couplable: !0,
          couplerSlot: 1
        }
      };

    function As(ss, Cs) {
      return 1e3 * (null !== Cs && void 0 !== Cs ? Cs : 0) / ss.opMs
    }

    function Ss(ss) {
      let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      const ts = As(Xs["Coolant Mixer"], xs) * Cs;
      return ss <= 0 ? 0 : Math.ceil(ss / ts - 1e-9)
    }
    const us = "baf2Water",
      ns = "baf2WaterRequest"
  },
  40139: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => ks
    });
    const ks = {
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
  41526: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => ls,
      f: () => As,
      h: () => Xs
    });
    var ks = ts(11557),
      os = ts(11573),
      Es = ts(11640),
      Ps = ts(41533),
      Os = ts(11631);
    const zs = (0, Ps.I)("pipe"),
      hs = (0, Ps.I)("tank"),
      ps = (0, Ps.I)("port"),
      xs = "Reactor Port";

    function Ds(ss, Cs, ts) {
      const ks = new Set([Es.f, Es.e, xs, ...Cs, ...ts, ...ss ? [Ps.i] : []]);
      return {
        makers: new Set(Cs),
        roots: ks
      }
    }
    const qs = {
        water: Ds(!0, ["Condenser"], ["Centrifuge", "Synthesizer", Ps.c]),
        cryo: Ds(!1, [Ps.c], [])
      },
      fs = new Set([...qs.water.roots, ...qs.cryo.roots]),
      Hs = {
        nx: [-1, 0, 0],
        ny: [0, -1, 0],
        nz: [0, 0, -1],
        px: [1, 0, 0],
        py: [0, 1, 0],
        pz: [0, 0, 1]
      },
      Ts = os.f.map((ss => Hs[ss])),
      Ms = Ts.map((ss => {
        let [Cs, ts, ks] = ss;
        return Ps.r.findIndex((ss => {
          let [os, Es, Ps] = ss;
          return os === Cs && Es === ts && Ps === ks
        }))
      }));

    function ws(ss) {
      let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "water";
      const ts = ks.g[ss],
        os = null === ts || void 0 === ts ? void 0 : ts.meta.rootName,
        Ds = qs[Cs];
      if (!os || !Ds.roots.has(os)) return null;
      if ((0, Es.i)(os)) return (0, Ps.F)(ts.name) === Cs ? zs : null;
      if (os === Ps.i) return hs;
      if (os === xs) return ts.name.endsWith("|Water") ? ps : null;
      const [fs, Hs] = Os.f[(ts.meta.rot || 1) - 1];
      return (0, Ps.I)(Ds.makers.has(os) ? "maker" : "user", [-fs, 0, -Hs])
    }

    function Xs(ss, Cs, ts, os) {
      let Es = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "water";
      const {
        makers: Os
      } = qs[Es];
      return Ts.some(((hs, ps) => {
        var xs, Ds;
        let [qs, fs, Hs] = hs;
        const Ts = ss(Cs + qs, ts + fs, os + Hs),
          Xs = ws(Ts, Es);
        return null !== Xs && Os.has(null !== (xs = null === (Ds = ks.g[Ts]) || void 0 === Ds ? void 0 : Ds.meta.rootName) && void 0 !== xs ? xs : "") && !(0, Ps.K)(zs, Xs, Ms[ps])
      }))
    }

    function As(ss) {
      const Cs = ks.g[ss];
      return Cs ? (0, Ps.F)(Cs.name) : null
    }
    let Ss = null;

    function us(ss) {
      if (!Ss) {
        Ss = new Map;
        for (const ss of ["water", "cryo"])
          for (let Cs = 0; Cs < 64; Cs++)
            for (const ts of [!1, !0]) Ss.set((0, Es.k)(ss, Cs, ts), {
              Jq: ss,
              mask: Cs,
              full: ts
            })
      }
      return Ss.get(ss)
    }
    const ns = new Map(Array.from({
      length: Es.h + 1
    }, ((ss, Cs) => [(0, Es.n)(Cs), Cs])));

    function vs(ss, Cs, ts, os, Es, Ps) {
      return Ts.some(((Os, zs) => {
        var hs, ps, xs;
        let [Ds, qs, fs] = Os;
        if (0 === (Ps >> zs & 1)) return !1;
        const Hs = null !== (hs = null === (ps = ks.g[ss(Cs + Ds, ts + qs, os + fs)]) || void 0 === ps ? void 0 : ps.name) && void 0 !== hs ? hs : "",
          Ts = us(Hs);
        return Ts ? Ts.Jq === Es && Ts.full : (null !== (xs = function(ss) {
          var Cs;
          return null !== (Cs = ns.get(ss)) && void 0 !== Cs ? Cs : null
        }(Hs)) && void 0 !== xs ? xs : 0) > 0
      }))
    }
    class ls {
      constructor() {
        this.reshapeOffsets = Ts
      }
      handles(ss) {
        return null !== As(ss)
      }
      affects(ss) {
        var Cs, ts;
        return fs.has(null !== (Cs = null === (ts = ks.g[ss]) || void 0 === ts ? void 0 : ts.meta.rootName) && void 0 !== Cs ? Cs : "")
      }
      placedBy(ss) {
        var Cs;
        return (null === (Cs = ks.g[ss]) || void 0 === Cs ? void 0 : Cs.meta.rootName) === Es.e ? Es.f : null
      }
      shape(ss, Cs, ts, os, Os, hs) {
        var ps, xs, Ds;
        const qs = null !== (ps = null === (xs = ks.g[Os]) || void 0 === xs ? void 0 : xs.name) && void 0 !== ps ? ps : "",
          fs = hs || qs !== Es.f ? null !== (Ds = (0, Ps.F)(qs)) && void 0 !== Ds ? Ds : "water" : function(ss, Cs, ts, ks) {
            return Ts.some(((os, Es) => {
              let [Os, hs, ps] = os;
              const xs = ws(ss(Cs + Os, ts + hs, ks + ps), "cryo");
              return null !== xs && "port" !== xs.kind && (0, Ps.K)(zs, xs, Ms[Es])
            })) ? "cryo" : "water"
          }(ss, Cs, ts, os),
          Hs = function(ss, Cs, ts, ks) {
            let os = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "water",
              Es = 0;
            return Ts.forEach(((Os, hs) => {
              let [ps, xs, Ds] = Os;
              const qs = ws(ss(Cs + ps, ts + xs, ks + Ds), os);
              qs && (0, Ps.K)(zs, qs, Ms[hs]) && (Es |= 1 << hs)
            })), Es
          }(ss, Cs, ts, os, fs),
          Xs = hs ? function(ss) {
            var Cs;
            return !0 === (null === (Cs = us(ss)) || void 0 === Cs ? void 0 : Cs.full)
          }(qs) : vs(ss, Cs, ts, os, fs, Hs);
        return (0, ks.k)((0, Es.k)(fs, Hs, Xs))
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);