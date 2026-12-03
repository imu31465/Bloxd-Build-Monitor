export const id = 12;
export const ids = [12];
export const modules = {
  39947: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => eU,
      g: () => bU,
      j: () => WU,
      m: () => oU
    });
    var tU = FU(36733),
      aU = FU(3919),
      gU = FU(3925),
      pU = FU(10709),
      nU = FU(1789),
      NU = FU(55),
      dU = FU(76),
      AU = FU(1548);

    function oU() {
      var UU;
      return (0, nU.h)(aU.h, (0, aU.B)()), (0, AU.jsx)(AU.Fragment, {
        children: null === (UU = (0, aU.B)()) || void 0 === UU ? void 0 : UU.content
      })
    }

    function WU(UU) {
      var uU;
      let {
        show: FU
      } = UU;
      (0, nU.h)(aU.h, (0, aU.B)());
      const dU = null === (uU = (0, aU.B)()) || void 0 === uU ? void 0 : uU.menu;
      return (0, NU.useEffect)((() => {
        var UU;
        FU || (null === dU || void 0 === dU || null === (UU = dU.onClose) || void 0 === UU || UU.call(dU), (0, gU.n)())
      }), [FU, dU]), (0, NU.useEffect)((() => FU ? (0, pU.h)(gU.t, gU.f) : void 0), [FU]), (0, AU.jsx)(tU.e, {
        showing: FU,
        globallyUniqueKey: "clientGameMenu",
        children: null === dU || void 0 === dU ? void 0 : dU.content
      })
    }
    const KU = new Map,
      xU = new Set;

    function LU(UU, uU) {
      uU ? KU.set(UU, uU) : KU.delete(UU);
      for (const FU of xU) FU()
    }

    function eU(UU) {
      let {
        placement: uU = "bottom"
      } = UU;
      const FU = (0, NU.useRef)(null);
      return (0, NU.useLayoutEffect)((() => {
        const UU = FU.current;
        return LU(uU, UU), () => {
          KU.get(uU) === UU && LU(uU, null)
        }
      }), [uU]), (0, AU.jsx)("div", {
        ref: FU,
        id: `clientGameHud-${uU}`,
        style: {
          display: "contents"
        }
      })
    }

    function bU(UU) {
      let {
        children: uU,
        placement: FU = "bottom"
      } = UU;
      const [tU, aU] = (0, NU.useState)((() => {
        var UU;
        return null !== (UU = KU.get(FU)) && void 0 !== UU ? UU : null
      }));
      return (0, NU.useEffect)((() => {
        const UU = () => {
          var UU;
          aU(null !== (UU = KU.get(FU)) && void 0 !== UU ? UU : null)
        };
        return xU.add(UU), UU(), () => {
          xU.delete(UU)
        }
      }), [FU]), tU ? (0, dU.createPortal)(uU, tU) : null
    }
  },
  36733: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => gU
    });
    var tU = FU(6046),
      aU = FU(6053);

    function gU(UU) {
      let {
        children: uU,
        showing: FU,
        globallyUniqueKey: gU,
        alwaysMountChildren: pU = !1,
        doGameplayStartStopOnShow: nU = !0,
        keepsMovement: NU = !1
      } = UU;
      return (0, aU.d)(!0, FU, gU, NU), (0, tU.b)(nU, FU), FU || pU ? uU : null
    }
  },
  10709: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => gU,
      h: () => aU
    });
    let tU = null;
    const aU = function(UU) {
        const uU = {
          cycle: UU,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return tU = uU, () => {
          tU === uU && (tU = null)
        }
      },
      gU = () => {
        var UU;
        return null !== (UU = tU) && void 0 !== UU && UU.canCycle() ? tU.cycle : null
      }
  },
  40116: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => aU,
      f: () => gU
    });
    const tU = new Map;

    function aU(UU) {
      var uU;
      return null === UU ? null : null !== (uU = tU.get(UU)) && void 0 !== uU ? uU : null
    }

    function gU(UU, uU) {
      return tU.set(UU, uU), () => {
        tU.get(UU) === uU && tU.delete(UU)
      }
    }
  },
  41837: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => pU
    });
    var tU = FU(41845);
    const aU = [0, 0, 0];
    class gU {
      constructor(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : aU;
        this.pool = UU, this.origin = uU, this.count = 0, this.free = []
      }
      take() {
        var UU;
        const uU = null !== (UU = this.free.pop()) && void 0 !== UU ? UU : this.count++;
        return uU >= this.pool.capacity && this.pool.grow(Math.max(2 * this.pool.capacity, uU + 1)), this.hide(uU), uU
      }
      release(UU) {
        this.hide(UU), this.free.push(UU)
      }
      write(UU, uU, FU, aU) {
        const {
          records: gU
        } = this.pool, {
          origin: pU
        } = this, nU = UU * tU.b;
        gU[nU] = uU - pU[0], gU[nU + 1] = FU - pU[1], gU[nU + 2] = aU - pU[2], gU[nU + tU.c] = 0, this.pool.markDirty(UU)
      }
      hide(UU) {
        this.pool.records[UU * tU.b + tU.c] = 1, this.pool.markDirty(UU)
      }
      commit() {
        this.pool.commit(this.count)
      }
      dispose() {
        this.pool.dispose()
      }
    }
    class pU {
      constructor(UU, uU, FU) {
        this.api = UU, this.model = uU, this.initialCapacity = FU, this.kinds = new Map, this.origin = [0, 0, 0]
      }
      kindOf(UU) {
        let uU = this.kinds.get(UU);
        if (void 0 === uU) {
          const FU = this.api.createInstancePool({
            ...this.model,
            item: UU
          }, this.initialCapacity);
          null === FU || void 0 === FU || FU.setOrigin(this.origin[0], this.origin[1], this.origin[2]), uU = FU && new gU(FU, this.origin), this.kinds.set(UU, uU)
        }
        return uU
      }
      follow(UU) {
        const {
          origin: uU
        } = this;
        if (Math.abs(UU[0] - uU[0]) <= 512 && Math.abs(UU[1] - uU[1]) <= 512 && Math.abs(UU[2] - uU[2]) <= 512) return !1;
        uU[0] = Math.floor(UU[0]), uU[1] = Math.floor(UU[1]), uU[2] = Math.floor(UU[2]);
        for (const FU of this.kinds.values()) null === FU || void 0 === FU || FU.pool.setOrigin(uU[0], uU[1], uU[2]);
        return !0
      }
      commit() {
        for (const UU of this.kinds.values()) null === UU || void 0 === UU || UU.commit()
      }
      dispose() {
        for (const UU of this.kinds.values()) null === UU || void 0 === UU || UU.dispose();
        this.kinds.clear()
      }
    }
  },
  41784: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => xU
    });
    var tU = FU(221),
      aU = FU(40967);
    const gU = 1.2,
      pU = {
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
        YA: .5,
        CaU: !1
      },
      nU = {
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
        YA: .5,
        CaU: !1
      },
      NU = {
        physicsBodyDimensions: {
          width: tU.e.hb,
          height: tU.e.Eb
        },
        hitBoxDimensions: {
          width: tU.e.hb + .4,
          height: tU.e.Eb + .6
        },
        eyeHeight: tU.e.Eb * tU.e.playerEyeToHeightRatio,
        rideHeight: tU.e.Eb - .3,
        YA: .5,
        CaU: !1
      },
      dU = {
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
        YA: .5,
        CaU: !1
      },
      AU = {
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
        YA: .5,
        CaU: !1
      },
      oU = {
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
        YA: .5,
        CaU: !1
      },
      WU = {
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
        YA: .5,
        CaU: !1
      },
      KU = {
        Player: {
          defaultName: "Player",
          physicsBodyDimensions: {
            width: tU.e.hb,
            height: tU.e.Eb
          },
          hitBoxDimensions: {
            width: tU.e.hb + .4,
            height: tU.e.Eb + .6
          },
          eyeHeight: tU.e.Eb * tU.e.playerEyeToHeightRatio,
          rideHeight: tU.e.Eb - .1,
          YA: aU.g.YA,
          CaU: !0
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
          YA: .5,
          CaU: !1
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
          YA: .5,
          CaU: !1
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
          YA: .5,
          CaU: !1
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
          YA: .5,
          CaU: !1
        },
        Camel: {
          modelScale: gU,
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
          YA: .5,
          CaU: !1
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
          YA: .5,
          CaU: !1
        },
        "Cave Golem": pU,
        "Draugr Zombie": {
          ...NU,
          defaultPose: "zombie"
        },
        "Draugr Skeleton": NU,
        "Frost Golem": pU,
        "Frost Zombie": {
          ...NU,
          defaultPose: "zombie"
        },
        "Frost Skeleton": NU,
        "Draugr Knight": {
          physicsBodyDimensions: {
            width: tU.e.hb,
            height: tU.e.Eb
          },
          hitBoxDimensions: {
            width: tU.e.hb + .4,
            height: 2.8
          },
          eyeHeight: 1.9,
          rideHeight: 1.8,
          YA: .5,
          CaU: !1
        },
        Wolf: dU,
        Bear: AU,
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
          YA: .5,
          CaU: !1
        },
        Stag: oU,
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
          YA: .5,
          CaU: !1
        },
        Gorilla: WU,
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
          YA: .5,
          CaU: !1
        },
        "Draugr Huntress": NU,
        "Magma Golem": pU,
        "Spirit Golem": pU,
        "Spirit Wolf": dU,
        "Spirit Bear": AU,
        "Spirit Stag": oU,
        "Spirit Gorilla": WU,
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
          YA: .5,
          CaU: !1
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
          YA: .5,
          CaU: !1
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
          YA: .5,
          CaU: !1
        },
        NPC: {
          physicsBodyDimensions: {
            width: tU.e.hb,
            height: tU.e.Eb
          },
          hitBoxDimensions: {
            width: tU.e.hb + .4,
            height: tU.e.Eb + .6
          },
          eyeHeight: tU.e.Eb * tU.e.playerEyeToHeightRatio,
          rideHeight: tU.e.Eb - .1,
          YA: .5,
          CaU: !1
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
          YA: .5,
          CaU: !1
        },
        "Bobino Musculino": {
          physicsBodyDimensions: {
            width: tU.e.hb,
            height: tU.e.Eb
          },
          hitBoxDimensions: {
            width: tU.e.hb + .4,
            height: tU.e.Eb + .6
          },
          eyeHeight: tU.e.Eb * tU.e.playerEyeToHeightRatio,
          rideHeight: tU.e.Eb - .1,
          YA: .5,
          CaU: !1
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
          YA: .5,
          CaU: !1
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
          YA: .5,
          CaU: !1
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
          YA: .5,
          CaU: !1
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
          YA: .5,
          CaU: !1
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
          YA: .5,
          CaU: !1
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
          YA: .5,
          CaU: !1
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
          YA: .5,
          CaU: !1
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
          YA: .5,
          CaU: !1
        },
        Zombie: {
          ...NU,
          defaultPose: "zombie"
        },
        Skeleton: NU,
        Mummy: {
          ...NU,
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
          YA: .5,
          CaU: !1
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
          YA: .5,
          CaU: !1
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
          YA: .5,
          CaU: !1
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
          YA: .5,
          CaU: !1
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
          YA: .5,
          CaU: !1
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
          YA: .5,
          CaU: !1
        },
        "Iron Guardian": nU,
        "Gold Guardian": nU,
        "Diamond Guardian": nU,
        "Moonstone Guardian": nU,
        "Iron Goofy Golem": nU,
        "Gold Goofy Golem": nU,
        "Diamond Goofy Golem": nU,
        "Moonstone Goofy Golem": nU,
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
          YA: .5,
          CaU: !1
        }
      };

    function xU(UU) {
      return KU[UU]
    }
  },
  41744: (UU, uU, FU) => {
    FU.d(uU, {
      B: () => GU,
      F: () => iU,
      H: () => vU,
      I: () => WU,
      L: () => LU,
      M: () => bU,
      N: () => aU,
      c: () => AU,
      d: () => NU,
      g: () => CU,
      j: () => dU,
      l: () => nU,
      m: () => pU,
      q: () => gU,
      u: () => KU,
      x: () => sU
    });
    var tU = FU(11404);

    function aU(UU) {
      return Math.floor(UU).toLocaleString("en-US")
    }
    const gU = 2e3,
      pU = .005,
      nU = .001,
      NU = 2,
      dU = "Fluid Tank",
      AU = "Coolant Mixer",
      oU = 144;

    function WU(UU) {
      const uU = UU.split("|")[0];
      return (0, tU.j)(uU) ? uU === tU.c ? "cryo" : "water" : null
    }
    const KU = [
        [1, 0, 0],
        [-1, 0, 0],
        [0, 1, 0],
        [0, -1, 0],
        [0, 0, 1],
        [0, 0, -1]
      ],
      xU = 63;

    function LU(UU) {
      let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      const FU = uU ? function(UU, uU, FU) {
        const tU = KU.findIndex((tU => {
          let [aU, gU, pU] = tU;
          return aU === UU && gU === uU && pU === FU
        }));
        return tU < 0 ? 0 : 1 << tU
      }(uU[0], uU[1], uU[2]) : 0;
      return "maker" === UU ? {
        kind: UU,
        faces: FU
      } : "user" === UU ? {
        kind: UU,
        faces: xU & ~FU
      } : {
        kind: UU,
        faces: xU
      }
    }

    function eU(UU) {
      return "pipe" === UU || "tank" === UU || "maker" === UU
    }

    function bU(UU, uU, FU) {
      return 0 !== (UU.faces & 1 << FU) && 0 !== (uU.faces & 1 << (1 ^ FU)) && (eU(UU.kind) || eU(uU.kind))
    }
    const qU = (UU, uU, FU, tU) => ({
        input: UU,
        inputAmount: tU,
        output: uU,
        outputAmount: FU
      }),
      CU = {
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
          recipes: [qU("Uranium Grit", "Uranium Pellet", 1, 12), qU("Spent Pellet", "Plutonium Pellet", 1, 4)],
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
          recipes: [qU("Biomass", "", 0, 1)],
          powerPerOp: 720,
          waterPerOp: 144,
          cryoMade: oU,
          couplable: !0,
          couplerSlot: 1
        }
      };

    function vU(UU, uU) {
      return 1e3 * (null !== uU && void 0 !== uU ? uU : 0) / UU.opMs
    }

    function iU(UU) {
      let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      const FU = vU(CU["Coolant Mixer"], oU) * uU;
      return UU <= 0 ? 0 : Math.ceil(UU / FU - 1e-9)
    }
    const sU = "baf2Water",
      GU = "baf2WaterRequest"
  },
  40361: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => tU
    });
    const tU = {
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
  41736: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => hU,
      d: () => vU,
      h: () => CU
    });
    var tU = FU(11314),
      aU = FU(11335),
      gU = FU(11404),
      pU = FU(41744),
      nU = FU(11397);
    const NU = (0, pU.L)("pipe"),
      dU = (0, pU.L)("tank"),
      AU = (0, pU.L)("port"),
      oU = "Reactor Port";

    function WU(UU, uU, FU) {
      const tU = new Set([gU.f, gU.c, oU, ...uU, ...FU, ...UU ? [pU.j] : []]);
      return {
        makers: new Set(uU),
        roots: tU
      }
    }
    const KU = {
        water: WU(!0, ["Condenser"], ["Centrifuge", "Synthesizer", pU.c]),
        cryo: WU(!1, [pU.c], [])
      },
      xU = new Set([...KU.water.roots, ...KU.cryo.roots]),
      LU = {
        nx: [-1, 0, 0],
        ny: [0, -1, 0],
        nz: [0, 0, -1],
        px: [1, 0, 0],
        py: [0, 1, 0],
        pz: [0, 0, 1]
      },
      eU = aU.e.map((UU => LU[UU])),
      bU = eU.map((UU => {
        let [uU, FU, tU] = UU;
        return pU.u.findIndex((UU => {
          let [aU, gU, pU] = UU;
          return aU === uU && gU === FU && pU === tU
        }))
      }));

    function qU(UU) {
      let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "water";
      const FU = tU.j[UU],
        aU = null === FU || void 0 === FU ? void 0 : FU.meta.rootName,
        WU = KU[uU];
      if (!aU || !WU.roots.has(aU)) return null;
      if ((0, gU.j)(aU)) return (0, pU.I)(FU.name) === uU ? NU : null;
      if (aU === pU.j) return dU;
      if (aU === oU) return FU.name.endsWith("|Water") ? AU : null;
      const [xU, LU] = nU.g[(FU.meta.rot || 1) - 1];
      return (0, pU.L)(WU.makers.has(aU) ? "maker" : "user", [-xU, 0, -LU])
    }

    function CU(UU, uU, FU, aU) {
      let gU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "water";
      const {
        makers: nU
      } = KU[gU];
      return eU.some(((dU, AU) => {
        var oU, WU;
        let [KU, xU, LU] = dU;
        const eU = UU(uU + KU, FU + xU, aU + LU),
          CU = qU(eU, gU);
        return null !== CU && nU.has(null !== (oU = null === (WU = tU.j[eU]) || void 0 === WU ? void 0 : WU.meta.rootName) && void 0 !== oU ? oU : "") && !(0, pU.M)(NU, CU, bU[AU])
      }))
    }

    function vU(UU) {
      const uU = tU.j[UU];
      return uU ? (0, pU.I)(uU.name) : null
    }
    let iU = null;

    function sU(UU) {
      if (!iU) {
        iU = new Map;
        for (const UU of ["water", "cryo"])
          for (let uU = 0; uU < 64; uU++)
            for (const FU of [!1, !0]) iU.set((0, gU.l)(UU, uU, FU), {
              ZK: UU,
              mask: uU,
              full: FU
            })
      }
      return iU.get(UU)
    }
    const GU = new Map(Array.from({
      length: gU.g + 1
    }, ((UU, uU) => [(0, gU.m)(uU), uU])));

    function PU(UU, uU, FU, aU, gU, pU) {
      return eU.some(((nU, NU) => {
        var dU, AU, oU;
        let [WU, KU, xU] = nU;
        if (0 === (pU >> NU & 1)) return !1;
        const LU = null !== (dU = null === (AU = tU.j[UU(uU + WU, FU + KU, aU + xU)]) || void 0 === AU ? void 0 : AU.name) && void 0 !== dU ? dU : "",
          eU = sU(LU);
        return eU ? eU.ZK === gU && eU.full : (null !== (oU = function(UU) {
          var uU;
          return null !== (uU = GU.get(UU)) && void 0 !== uU ? uU : null
        }(LU)) && void 0 !== oU ? oU : 0) > 0
      }))
    }
    class hU {
      constructor() {
        this.reshapeOffsets = eU
      }
      handles(UU) {
        return null !== vU(UU)
      }
      affects(UU) {
        var uU, FU;
        return xU.has(null !== (uU = null === (FU = tU.j[UU]) || void 0 === FU ? void 0 : FU.meta.rootName) && void 0 !== uU ? uU : "")
      }
      placedBy(UU) {
        var uU;
        return (null === (uU = tU.j[UU]) || void 0 === uU ? void 0 : uU.meta.rootName) === gU.c ? gU.f : null
      }
      shape(UU, uU, FU, aU, nU, dU) {
        var AU, oU, WU;
        const KU = null !== (AU = null === (oU = tU.j[nU]) || void 0 === oU ? void 0 : oU.name) && void 0 !== AU ? AU : "",
          xU = dU || KU !== gU.f ? null !== (WU = (0, pU.I)(KU)) && void 0 !== WU ? WU : "water" : function(UU, uU, FU, tU) {
            return eU.some(((aU, gU) => {
              let [nU, dU, AU] = aU;
              const oU = qU(UU(uU + nU, FU + dU, tU + AU), "cryo");
              return null !== oU && "port" !== oU.kind && (0, pU.M)(NU, oU, bU[gU])
            })) ? "cryo" : "water"
          }(UU, uU, FU, aU),
          LU = function(UU, uU, FU, tU) {
            let aU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "water",
              gU = 0;
            return eU.forEach(((nU, dU) => {
              let [AU, oU, WU] = nU;
              const KU = qU(UU(uU + AU, FU + oU, tU + WU), aU);
              KU && (0, pU.M)(NU, KU, bU[dU]) && (gU |= 1 << dU)
            })), gU
          }(UU, uU, FU, aU, xU),
          CU = dU ? function(UU) {
            var uU;
            return !0 === (null === (uU = sU(UU)) || void 0 === uU ? void 0 : uU.full)
          }(KU) : PU(UU, uU, FU, aU, xU, LU);
        return (0, tU.l)((0, gU.l)(xU, LU, CU))
      }
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);