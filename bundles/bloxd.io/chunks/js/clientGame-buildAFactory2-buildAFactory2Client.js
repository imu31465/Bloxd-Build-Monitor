export const id = 12;
export const ids = [12];
export const modules = {
  40774: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => Kt,
      i: () => qt,
      j: () => Ot,
      k: () => It,
      l: () => Tt,
      m: () => ot,
      q: () => it
    });
    var Lt = ht(37430),
      Rt = ht(3981),
      At = ht(3986),
      bt = ht(11320),
      Ut = ht(1760),
      Gt = ht(40267),
      et = ht(64),
      kt = ht(77),
      mt = ht(1504);

    function Tt() {
      var tt;
      return (0, Ut.i)(Rt.e, (0, Rt.v)()), (0, mt.jsx)(mt.Fragment, {
        children: null === (tt = (0, Rt.v)()) || void 0 === tt ? void 0 : tt.content
      })
    }

    function Ot(tt) {
      var pt;
      let {
        show: ht
      } = tt;
      (0, Ut.i)(Rt.e, (0, Rt.v)());
      const Gt = null === (pt = (0, Rt.v)()) || void 0 === pt ? void 0 : pt.menu;
      return (0, et.useEffect)((() => {
        var tt;
        ht || (null === Gt || void 0 === Gt || null === (tt = Gt.onClose) || void 0 === tt || tt.call(Gt), (0, At.r)())
      }), [ht, Gt]), (0, et.useEffect)((() => ht ? (0, bt.d)(At.B, At.g) : void 0), [ht]), (0, mt.jsx)(Lt.c, {
        showing: ht,
        globallyUniqueKey: "clientGameMenu",
        children: null === Gt || void 0 === Gt ? void 0 : Gt.content
      })
    }
    const rt = new Map;

    function ft(tt) {
      let pt = rt.get(tt);
      return pt || (pt = new Gt.d, rt.set(tt, pt)), pt
    }

    function Kt(tt) {
      let {
        placement: pt = "bottom"
      } = tt;
      const ht = (0, et.useRef)(null);
      return (0, et.useLayoutEffect)((() => ft(pt).claim(ht.current)), [pt]), (0, mt.jsx)("div", {
        ref: ht,
        id: `clientGameHud-${pt}`,
        style: {
          display: "contents"
        }
      })
    }

    function it(tt) {
      return (0, Gt.h)(ft(tt))
    }

    function qt(tt) {
      let {
        children: pt,
        placement: ht = "bottom"
      } = tt;
      const Lt = it(ht);
      return Lt ? (0, kt.createPortal)(pt, Lt) : null
    }
    const ot = new Gt.d;

    function It() {
      const tt = (0, Gt.h)(ot);
      return (0, mt.jsx)("div", {
        className: "ClientGameTopCentre",
        style: null === tt ? void 0 : {
          "--top-hud-floor": `${tt}px`
        },
        children: (0, mt.jsx)(Kt, {
          placement: "topCentre"
        })
      })
    }
  },
  37430: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => At
    });
    var Lt = ht(6443),
      Rt = ht(6450);

    function At(tt) {
      let {
        children: pt,
        showing: ht,
        globallyUniqueKey: At,
        alwaysMountChildren: bt = !1,
        doGameplayStartStopOnShow: Ut = !0,
        keepsMovement: Gt = !1
      } = tt;
      return (0, Rt.b)(!0, ht, At, Gt), (0, Lt.d)(Ut, ht), ht || bt ? pt : null
    }
  },
  11320: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => At,
      d: () => Rt
    });
    let Lt = null;
    const Rt = function(tt) {
        const pt = {
          cycle: tt,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return Lt = pt, () => {
          Lt === pt && (Lt = null)
        }
      },
      At = () => {
        var tt;
        return null !== (tt = Lt) && void 0 !== tt && tt.canCycle() ? Lt.cycle : null
      }
  },
  40933: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => Rt,
      f: () => At
    });
    const Lt = new Map;

    function Rt(tt) {
      var pt;
      return null === tt ? null : null !== (pt = Lt.get(tt)) && void 0 !== pt ? pt : null
    }

    function At(tt, pt) {
      return Lt.set(tt, pt), () => {
        Lt.get(tt) === pt && Lt.delete(tt)
      }
    }
  },
  42725: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => bt
    });
    var Lt = ht(42727);
    const Rt = [0, 0, 0];
    class At {
      constructor(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Rt;
        this.pool = tt, this.origin = pt, this.count = 0, this.free = []
      }
      take() {
        var tt;
        const pt = null !== (tt = this.free.pop()) && void 0 !== tt ? tt : this.count++;
        return pt >= this.pool.capacity && this.pool.grow(Math.max(2 * this.pool.capacity, pt + 1)), this.hide(pt), pt
      }
      release(tt) {
        this.hide(tt), this.free.push(tt)
      }
      write(tt, pt, ht, Rt) {
        const {
          records: At
        } = this.pool, {
          origin: bt
        } = this, Ut = tt * Lt.e;
        At[Ut] = pt - bt[0], At[Ut + 1] = ht - bt[1], At[Ut + 2] = Rt - bt[2], At[Ut + Lt.g] = 0, this.pool.markDirty(tt)
      }
      hide(tt) {
        this.pool.records[tt * Lt.e + Lt.g] = 1, this.pool.markDirty(tt)
      }
      commit() {
        this.pool.commit(this.count)
      }
      dispose() {
        this.pool.dispose()
      }
    }
    class bt {
      constructor(tt, pt, ht) {
        this.api = tt, this.model = pt, this.initialCapacity = ht, this.kinds = new Map, this.origin = [0, 0, 0]
      }
      kindOf(tt) {
        let pt = this.kinds.get(tt);
        if (void 0 === pt) {
          const ht = this.api.createInstancePool({
            ...this.model,
            item: tt
          }, this.initialCapacity);
          null === ht || void 0 === ht || ht.setOrigin(this.origin[0], this.origin[1], this.origin[2]), pt = ht && new At(ht, this.origin), this.kinds.set(tt, pt)
        }
        return pt
      }
      follow(tt) {
        const {
          origin: pt
        } = this;
        if (Math.abs(tt[0] - pt[0]) <= 512 && Math.abs(tt[1] - pt[1]) <= 512 && Math.abs(tt[2] - pt[2]) <= 512) return !1;
        pt[0] = Math.floor(tt[0]), pt[1] = Math.floor(tt[1]), pt[2] = Math.floor(tt[2]);
        for (const ht of this.kinds.values()) null === ht || void 0 === ht || ht.pool.setOrigin(pt[0], pt[1], pt[2]);
        return !0
      }
      commit() {
        for (const tt of this.kinds.values()) null === tt || void 0 === tt || tt.commit()
      }
      dispose() {
        for (const tt of this.kinds.values()) null === tt || void 0 === tt || tt.dispose();
        this.kinds.clear()
      }
    }
  },
  40267: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => Rt,
      h: () => At
    });
    var Lt = ht(64);
    class Rt {
      constructor() {
        this.value = null, this.listeners = new Set
      }
      set(tt) {
        if (tt !== this.value) {
          this.value = tt;
          for (const tt of this.listeners) tt()
        }
      }
      claim(tt) {
        return this.set(tt), () => {
          this.value === tt && this.set(null)
        }
      }
      get() {
        return this.value
      }
      subscribe(tt) {
        return this.listeners.add(tt), () => {
          this.listeners.delete(tt)
        }
      }
    }

    function At(tt) {
      const [pt, ht] = (0, Lt.useState)((() => tt.get()));
      return (0, Lt.useEffect)((() => (ht(tt.get()), tt.subscribe((() => {
        ht(tt.get())
      })))), [tt]), pt
    }
  },
  42676: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => At,
      h: () => rt
    });
    var Lt = ht(864),
      Rt = ht(41846);
    const At = 1.2,
      bt = {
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
        He: .5,
        JRt: !1
      },
      Ut = {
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
        He: .5,
        JRt: !1
      },
      Gt = {
        physicsBodyDimensions: {
          width: Lt.e.Bi,
          height: Lt.e.Di
        },
        hitBoxDimensions: {
          width: Lt.e.Bi + .4,
          height: Lt.e.Di + .6
        },
        eyeHeight: Lt.e.Di * Lt.e.playerEyeToHeightRatio,
        rideHeight: Lt.e.Di - .3,
        He: .5,
        JRt: !1
      },
      et = {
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
        He: .5,
        JRt: !1
      },
      kt = {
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
        He: .5,
        JRt: !1
      },
      mt = {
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
        He: .5,
        JRt: !1
      },
      Tt = {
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
        He: .5,
        JRt: !1
      },
      Ot = {
        Player: {
          defaultName: "Player",
          physicsBodyDimensions: {
            width: Lt.e.Bi,
            height: Lt.e.Di
          },
          hitBoxDimensions: {
            width: Lt.e.Bi + .4,
            height: Lt.e.Di + .6
          },
          eyeHeight: Lt.e.Di * Lt.e.playerEyeToHeightRatio,
          rideHeight: Lt.e.Di - .1,
          He: Rt.f.He,
          JRt: !0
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
          He: .5,
          JRt: !1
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
          He: .5,
          JRt: !1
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
          He: .5,
          JRt: !1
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
          He: .5,
          JRt: !1
        },
        Camel: {
          modelScale: At,
          physicsBodyDimensions: {
            width: .5 * At,
            height: 2.1 * At
          },
          hitBoxDimensions: {
            width: 1.6 * At,
            height: 2.3 * At
          },
          eyeHeight: 2.1 * At,
          rideHeight: 1.5 * At,
          He: .5,
          JRt: !1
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
          He: .5,
          JRt: !1
        },
        "Cave Golem": bt,
        "Draugr Zombie": {
          ...Gt,
          defaultPose: "zombie"
        },
        "Draugr Skeleton": Gt,
        "Frost Golem": bt,
        "Frost Zombie": {
          ...Gt,
          defaultPose: "zombie"
        },
        "Frost Skeleton": Gt,
        "Draugr Knight": {
          physicsBodyDimensions: {
            width: Lt.e.Bi,
            height: Lt.e.Di
          },
          hitBoxDimensions: {
            width: Lt.e.Bi + .4,
            height: 2.8
          },
          eyeHeight: 1.9,
          rideHeight: 1.8,
          He: .5,
          JRt: !1
        },
        Wolf: et,
        Bear: kt,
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
          He: .5,
          JRt: !1
        },
        Stag: mt,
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
          He: .5,
          JRt: !1
        },
        Gorilla: Tt,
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
          He: .5,
          JRt: !1
        },
        "Draugr Huntress": Gt,
        "Magma Golem": bt,
        "Spirit Golem": bt,
        "Spirit Wolf": et,
        "Spirit Bear": kt,
        "Spirit Stag": mt,
        "Spirit Gorilla": Tt,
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
          He: .5,
          JRt: !1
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
          He: .5,
          JRt: !1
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
          He: .5,
          JRt: !1
        },
        NPC: {
          physicsBodyDimensions: {
            width: Lt.e.Bi,
            height: Lt.e.Di
          },
          hitBoxDimensions: {
            width: Lt.e.Bi + .4,
            height: Lt.e.Di + .6
          },
          eyeHeight: Lt.e.Di * Lt.e.playerEyeToHeightRatio,
          rideHeight: Lt.e.Di - .1,
          He: .5,
          JRt: !1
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
          He: .5,
          JRt: !1
        },
        "Bobino Musculino": {
          physicsBodyDimensions: {
            width: Lt.e.Bi,
            height: Lt.e.Di
          },
          hitBoxDimensions: {
            width: Lt.e.Bi + .4,
            height: Lt.e.Di + .6
          },
          eyeHeight: Lt.e.Di * Lt.e.playerEyeToHeightRatio,
          rideHeight: Lt.e.Di - .1,
          He: .5,
          JRt: !1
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
          He: .5,
          JRt: !1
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
          He: .5,
          JRt: !1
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
          He: .5,
          JRt: !1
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
          He: .5,
          JRt: !1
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
          He: .5,
          JRt: !1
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
          He: .5,
          JRt: !1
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
          He: .5,
          JRt: !1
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
          He: .5,
          JRt: !1
        },
        Zombie: {
          ...Gt,
          defaultPose: "zombie"
        },
        Skeleton: Gt,
        Mummy: {
          ...Gt,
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
          He: .5,
          JRt: !1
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
          He: .5,
          JRt: !1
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
          He: .5,
          JRt: !1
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
          He: .5,
          JRt: !1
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
          He: .5,
          JRt: !1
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
          He: .5,
          JRt: !1
        },
        "Iron Guardian": Ut,
        "Gold Guardian": Ut,
        "Diamond Guardian": Ut,
        "Moonstone Guardian": Ut,
        "Iron Goofy Golem": Ut,
        "Gold Goofy Golem": Ut,
        "Diamond Goofy Golem": Ut,
        "Moonstone Goofy Golem": Ut,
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
          He: .5,
          JRt: !1
        }
      };

    function rt(tt) {
      return Ot[tt]
    }
  },
  42627: (tt, pt, ht) => {
    ht.d(pt, {
      C: () => Bt,
      E: () => Qt,
      G: () => It,
      K: () => Tt,
      L: () => ft,
      M: () => it,
      O: () => Rt,
      b: () => kt,
      c: () => Gt,
      g: () => ot,
      j: () => et,
      n: () => Ut,
      r: () => bt,
      v: () => At,
      y: () => Ot,
      z: () => Yt
    });
    var Lt = ht(12013);

    function Rt(tt) {
      return Math.floor(tt).toLocaleString("en-US")
    }
    const At = 2e3,
      bt = .005,
      Ut = .001,
      Gt = 2,
      et = "Fluid Tank",
      kt = "Coolant Mixer",
      mt = 144;

    function Tt(tt) {
      const pt = tt.split("|")[0];
      return (0, Lt.n)(pt) ? pt === Lt.d ? "cryo" : "water" : null
    }
    const Ot = [
        [1, 0, 0],
        [-1, 0, 0],
        [0, 1, 0],
        [0, -1, 0],
        [0, 0, 1],
        [0, 0, -1]
      ],
      rt = 63;

    function ft(tt) {
      let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      const ht = pt ? function(tt, pt, ht) {
        const Lt = Ot.findIndex((Lt => {
          let [Rt, At, bt] = Lt;
          return Rt === tt && At === pt && bt === ht
        }));
        return Lt < 0 ? 0 : 1 << Lt
      }(pt[0], pt[1], pt[2]) : 0;
      return "maker" === tt ? {
        kind: tt,
        faces: ht
      } : "user" === tt ? {
        kind: tt,
        faces: rt & ~ht
      } : {
        kind: tt,
        faces: rt
      }
    }

    function Kt(tt) {
      return "pipe" === tt || "tank" === tt || "maker" === tt
    }

    function it(tt, pt, ht) {
      return 0 !== (tt.faces & 1 << ht) && 0 !== (pt.faces & 1 << (1 ^ ht)) && (Kt(tt.kind) || Kt(pt.kind))
    }
    const qt = (tt, pt, ht, Lt) => ({
        input: tt,
        inputAmount: Lt,
        output: pt,
        outputAmount: ht
      }),
      ot = {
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
          recipes: [qt("Uranium Grit", "Uranium Pellet", 1, 12), qt("Spent Pellet", "Plutonium Pellet", 1, 4)],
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
          recipes: [qt("Biomass", "", 0, 1)],
          powerPerOp: 720,
          waterPerOp: 144,
          cryoMade: mt,
          couplable: !0,
          couplerSlot: 1
        }
      };

    function It(tt, pt) {
      return 1e3 * (null !== pt && void 0 !== pt ? pt : 0) / tt.opMs
    }

    function Qt(tt) {
      let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      const ht = It(ot["Coolant Mixer"], mt) * pt;
      return tt <= 0 ? 0 : Math.ceil(tt / ht - 1e-9)
    }
    const Yt = "baf2Water",
      Bt = "baf2WaterRequest"
  },
  41186: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => Lt
    });
    const Lt = {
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
  42624: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => Mt,
      f: () => It,
      h: () => ot
    });
    var Lt = ht(11932),
      Rt = ht(11959),
      At = ht(12013),
      bt = ht(42627),
      Ut = ht(12010);
    const Gt = (0, bt.L)("pipe"),
      et = (0, bt.L)("tank"),
      kt = (0, bt.L)("port"),
      mt = "Reactor Port";

    function Tt(tt, pt, ht) {
      const Lt = new Set([At.h, At.d, mt, ...pt, ...ht, ...tt ? [bt.j] : []]);
      return {
        makers: new Set(pt),
        roots: Lt
      }
    }
    const Ot = {
        water: Tt(!0, ["Condenser"], ["Centrifuge", "Synthesizer", bt.b]),
        cryo: Tt(!1, [bt.b], [])
      },
      rt = new Set([...Ot.water.roots, ...Ot.cryo.roots]),
      ft = {
        nx: [-1, 0, 0],
        ny: [0, -1, 0],
        nz: [0, 0, -1],
        px: [1, 0, 0],
        py: [0, 1, 0],
        pz: [0, 0, 1]
      },
      Kt = Rt.h.map((tt => ft[tt])),
      it = Kt.map((tt => {
        let [pt, ht, Lt] = tt;
        return bt.y.findIndex((tt => {
          let [Rt, At, bt] = tt;
          return Rt === pt && At === ht && bt === Lt
        }))
      }));

    function qt(tt) {
      let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "water";
      const ht = Lt.g[tt],
        Rt = null === ht || void 0 === ht ? void 0 : ht.meta.rootName,
        Tt = Ot[pt];
      if (!Rt || !Tt.roots.has(Rt)) return null;
      if ((0, At.n)(Rt)) return (0, bt.K)(ht.name) === pt ? Gt : null;
      if (Rt === bt.j) return et;
      if (Rt === mt) return ht.name.endsWith("|Water") ? kt : null;
      const [rt, ft] = Ut.d[(ht.meta.rot || 1) - 1];
      return (0, bt.L)(Tt.makers.has(Rt) ? "maker" : "user", [-rt, 0, -ft])
    }

    function ot(tt, pt, ht, Rt) {
      let At = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "water";
      const {
        makers: Ut
      } = Ot[At];
      return Kt.some(((et, kt) => {
        var mt, Tt;
        let [Ot, rt, ft] = et;
        const Kt = tt(pt + Ot, ht + rt, Rt + ft),
          ot = qt(Kt, At);
        return null !== ot && Ut.has(null !== (mt = null === (Tt = Lt.g[Kt]) || void 0 === Tt ? void 0 : Tt.meta.rootName) && void 0 !== mt ? mt : "") && !(0, bt.M)(Gt, ot, it[kt])
      }))
    }

    function It(tt) {
      const pt = Lt.g[tt];
      return pt ? (0, bt.K)(pt.name) : null
    }
    let Qt = null;

    function Yt(tt) {
      if (!Qt) {
        Qt = new Map;
        for (const tt of ["water", "cryo"])
          for (let pt = 0; pt < 64; pt++)
            for (const ht of [!1, !0]) Qt.set((0, At.o)(tt, pt, ht), {
              sO: tt,
              mask: pt,
              full: ht
            })
      }
      return Qt.get(tt)
    }
    const Bt = new Map(Array.from({
      length: At.l + 1
    }, ((tt, pt) => [(0, At.s)(pt), pt])));

    function Dt(tt, pt, ht, Rt, At, bt) {
      return Kt.some(((Ut, Gt) => {
        var et, kt, mt;
        let [Tt, Ot, rt] = Ut;
        if (0 === (bt >> Gt & 1)) return !1;
        const ft = null !== (et = null === (kt = Lt.g[tt(pt + Tt, ht + Ot, Rt + rt)]) || void 0 === kt ? void 0 : kt.name) && void 0 !== et ? et : "",
          Kt = Yt(ft);
        return Kt ? Kt.sO === At && Kt.full : (null !== (mt = function(tt) {
          var pt;
          return null !== (pt = Bt.get(tt)) && void 0 !== pt ? pt : null
        }(ft)) && void 0 !== mt ? mt : 0) > 0
      }))
    }
    class Mt {
      constructor() {
        this.reshapeOffsets = Kt
      }
      handles(tt) {
        return null !== It(tt)
      }
      affects(tt) {
        var pt, ht;
        return rt.has(null !== (pt = null === (ht = Lt.g[tt]) || void 0 === ht ? void 0 : ht.meta.rootName) && void 0 !== pt ? pt : "")
      }
      placedBy(tt) {
        var pt;
        return (null === (pt = Lt.g[tt]) || void 0 === pt ? void 0 : pt.meta.rootName) === At.d ? At.h : null
      }
      shape(tt, pt, ht, Rt, Ut, et) {
        var kt, mt, Tt;
        const Ot = null !== (kt = null === (mt = Lt.g[Ut]) || void 0 === mt ? void 0 : mt.name) && void 0 !== kt ? kt : "",
          rt = et || Ot !== At.h ? null !== (Tt = (0, bt.K)(Ot)) && void 0 !== Tt ? Tt : "water" : function(tt, pt, ht, Lt) {
            return Kt.some(((Rt, At) => {
              let [Ut, et, kt] = Rt;
              const mt = qt(tt(pt + Ut, ht + et, Lt + kt), "cryo");
              return null !== mt && "port" !== mt.kind && (0, bt.M)(Gt, mt, it[At])
            })) ? "cryo" : "water"
          }(tt, pt, ht, Rt),
          ft = function(tt, pt, ht, Lt) {
            let Rt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "water",
              At = 0;
            return Kt.forEach(((Ut, et) => {
              let [kt, mt, Tt] = Ut;
              const Ot = qt(tt(pt + kt, ht + mt, Lt + Tt), Rt);
              Ot && (0, bt.M)(Gt, Ot, it[et]) && (At |= 1 << et)
            })), At
          }(tt, pt, ht, Rt, rt),
          ot = et ? function(tt) {
            var pt;
            return !0 === (null === (pt = Yt(tt)) || void 0 === pt ? void 0 : pt.full)
          }(Ot) : Dt(tt, pt, ht, Rt, rt, ft);
        return (0, Lt.h)((0, At.o)(rt, ft, ot))
      }
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);