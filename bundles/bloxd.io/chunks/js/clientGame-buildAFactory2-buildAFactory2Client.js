export const id = 12;
export const ids = [12];
export const modules = {
  40798: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => TN,
      g: () => RN,
      h: () => LN,
      k: () => YN,
      m: () => dN,
      q: () => XN,
      u: () => hN
    });
    var tN = eN(37406),
      ON = eN(4036),
      VN = eN(4044),
      uN = eN(11504),
      KN = eN(1791),
      HN = eN(40279),
      FN = eN(77),
      fN = eN(99),
      rN = eN(1521);

    function dN() {
      var NN;
      return (0, KN.f)(ON.d, (0, ON.z)()), (0, rN.jsx)(rN.Fragment, {
        children: null === (NN = (0, ON.z)()) || void 0 === NN ? void 0 : NN.content
      })
    }

    function LN(NN) {
      var nN;
      let {
        show: eN
      } = NN;
      (0, KN.f)(ON.d, (0, ON.z)());
      const HN = null === (nN = (0, ON.z)()) || void 0 === nN ? void 0 : nN.menu;
      return (0, FN.useEffect)((() => {
        var NN;
        eN || (null === HN || void 0 === HN || null === (NN = HN.onClose) || void 0 === NN || NN.call(HN), (0, VN.u)())
      }), [eN, HN]), (0, FN.useEffect)((() => eN ? (0, uN.e)(VN.F, VN.i) : void 0), [eN]), (0, rN.jsx)(tN.e, {
        showing: eN,
        globallyUniqueKey: "clientGameMenu",
        children: null === HN || void 0 === HN ? void 0 : HN.content
      })
    }
    const BN = new Map;

    function jN(NN) {
      let nN = BN.get(NN);
      return nN || (nN = new HN.e, BN.set(NN, nN)), nN
    }

    function TN(NN) {
      let {
        placement: nN = "bottom"
      } = NN;
      const eN = (0, FN.useRef)(null);
      return (0, FN.useLayoutEffect)((() => jN(nN).claim(eN.current)), [nN]), (0, rN.jsx)("div", {
        ref: eN,
        id: `clientGameHud-${nN}`,
        style: {
          display: "contents"
        }
      })
    }

    function hN(NN) {
      return (0, HN.g)(jN(NN))
    }

    function RN(NN) {
      let {
        children: nN,
        placement: eN = "bottom"
      } = NN;
      const tN = hN(eN);
      return tN ? (0, fN.createPortal)(nN, tN) : null
    }
    const XN = new HN.e;

    function YN() {
      const NN = (0, HN.g)(XN);
      return (0, rN.jsx)("div", {
        className: "ClientGameTopCentre",
        style: null === NN ? void 0 : {
          "--top-hud-floor": `${NN}px`
        },
        children: (0, rN.jsx)(TN, {
          placement: "topCentre"
        })
      })
    }
  },
  37406: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => VN
    });
    var tN = eN(6491),
      ON = eN(6499);

    function VN(NN) {
      let {
        children: nN,
        showing: eN,
        globallyUniqueKey: VN,
        alwaysMountChildren: uN = !1,
        doGameplayStartStopOnShow: KN = !0,
        keepsMovement: HN = !1
      } = NN;
      return (0, ON.e)(!0, eN, VN, HN), (0, tN.e)(KN, eN), eN || uN ? nN : null
    }
  },
  11504: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => VN,
      e: () => ON
    });
    let tN = null;
    const ON = function(NN) {
        const nN = {
          cycle: NN,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return tN = nN, () => {
          tN === nN && (tN = null)
        }
      },
      VN = () => {
        var NN;
        return null !== (NN = tN) && void 0 !== NN && NN.canCycle() ? tN.cycle : null
      }
  },
  40962: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => ON,
      e: () => VN
    });
    const tN = new Map;

    function ON(NN) {
      var nN;
      return null === NN ? null : null !== (nN = tN.get(NN)) && void 0 !== nN ? nN : null
    }

    function VN(NN, nN) {
      return tN.set(NN, nN), () => {
        tN.get(NN) === nN && tN.delete(NN)
      }
    }
  },
  42733: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => uN
    });
    var tN = eN(42738);
    const ON = [0, 0, 0];
    class VN {
      constructor(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ON;
        this.pool = NN, this.origin = nN, this.count = 0, this.free = []
      }
      take() {
        var NN;
        const nN = null !== (NN = this.free.pop()) && void 0 !== NN ? NN : this.count++;
        return nN >= this.pool.capacity && this.pool.grow(Math.max(2 * this.pool.capacity, nN + 1)), this.hide(nN), nN
      }
      release(NN) {
        this.hide(NN), this.free.push(NN)
      }
      write(NN, nN, eN, ON) {
        const {
          records: VN
        } = this.pool, {
          origin: uN
        } = this, KN = NN * tN.d;
        VN[KN] = nN - uN[0], VN[KN + 1] = eN - uN[1], VN[KN + 2] = ON - uN[2], VN[KN + tN.g] = 0, this.pool.markDirty(NN)
      }
      hide(NN) {
        this.pool.records[NN * tN.d + tN.g] = 1, this.pool.markDirty(NN)
      }
      commit() {
        this.pool.commit(this.count)
      }
      dispose() {
        this.pool.dispose()
      }
    }
    class uN {
      constructor(NN, nN, eN) {
        this.api = NN, this.model = nN, this.initialCapacity = eN, this.kinds = new Map, this.origin = [0, 0, 0]
      }
      kindOf(NN) {
        let nN = this.kinds.get(NN);
        if (void 0 === nN) {
          const eN = this.api.createInstancePool({
            ...this.model,
            item: NN
          }, this.initialCapacity);
          null === eN || void 0 === eN || eN.setOrigin(this.origin[0], this.origin[1], this.origin[2]), nN = eN && new VN(eN, this.origin), this.kinds.set(NN, nN)
        }
        return nN
      }
      follow(NN) {
        const {
          origin: nN
        } = this;
        if (Math.abs(NN[0] - nN[0]) <= 512 && Math.abs(NN[1] - nN[1]) <= 512 && Math.abs(NN[2] - nN[2]) <= 512) return !1;
        nN[0] = Math.floor(NN[0]), nN[1] = Math.floor(NN[1]), nN[2] = Math.floor(NN[2]);
        for (const eN of this.kinds.values()) null === eN || void 0 === eN || eN.pool.setOrigin(nN[0], nN[1], nN[2]);
        return !0
      }
      commit() {
        for (const NN of this.kinds.values()) null === NN || void 0 === NN || NN.commit()
      }
      dispose() {
        for (const NN of this.kinds.values()) null === NN || void 0 === NN || NN.dispose();
        this.kinds.clear()
      }
    }
  },
  40279: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => ON,
      g: () => VN
    });
    var tN = eN(77);
    class ON {
      constructor() {
        this.value = null, this.listeners = new Set
      }
      set(NN) {
        if (NN !== this.value) {
          this.value = NN;
          for (const NN of this.listeners) NN()
        }
      }
      claim(NN) {
        return this.set(NN), () => {
          this.value === NN && this.set(null)
        }
      }
      get() {
        return this.value
      }
      subscribe(NN) {
        return this.listeners.add(NN), () => {
          this.listeners.delete(NN)
        }
      }
    }

    function VN(NN) {
      const [nN, eN] = (0, tN.useState)((() => NN.get()));
      return (0, tN.useEffect)((() => (eN(NN.get()), NN.subscribe((() => {
        eN(NN.get())
      })))), [NN]), nN
    }
  },
  42688: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => VN,
      f: () => BN
    });
    var tN = eN(888),
      ON = eN(41842);
    const VN = 1.2,
      uN = {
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
        aF: .5,
        zON: !1
      },
      KN = {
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
        aF: .5,
        zON: !1
      },
      HN = {
        physicsBodyDimensions: {
          width: tN.d.Rh,
          height: tN.d.Xh
        },
        hitBoxDimensions: {
          width: tN.d.Rh + .4,
          height: tN.d.Xh + .6
        },
        eyeHeight: tN.d.Xh * tN.d.playerEyeToHeightRatio,
        rideHeight: tN.d.Xh - .3,
        aF: .5,
        zON: !1
      },
      FN = {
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
        aF: .5,
        zON: !1
      },
      fN = {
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
        aF: .5,
        zON: !1
      },
      rN = {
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
        aF: .5,
        zON: !1
      },
      dN = {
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
        aF: .5,
        zON: !1
      },
      LN = {
        Player: {
          defaultName: "Player",
          physicsBodyDimensions: {
            width: tN.d.Rh,
            height: tN.d.Xh
          },
          hitBoxDimensions: {
            width: tN.d.Rh + .4,
            height: tN.d.Xh + .6
          },
          eyeHeight: tN.d.Xh * tN.d.playerEyeToHeightRatio,
          rideHeight: tN.d.Xh - .1,
          aF: ON.g.aF,
          zON: !0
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
          aF: .5,
          zON: !1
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
          aF: .5,
          zON: !1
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
          aF: .5,
          zON: !1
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
          aF: .5,
          zON: !1
        },
        Camel: {
          modelScale: VN,
          physicsBodyDimensions: {
            width: .5 * VN,
            height: 2.1 * VN
          },
          hitBoxDimensions: {
            width: 1.6 * VN,
            height: 2.3 * VN
          },
          eyeHeight: 2.1 * VN,
          rideHeight: 1.5 * VN,
          aF: .5,
          zON: !1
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
          aF: .5,
          zON: !1
        },
        "Cave Golem": uN,
        "Draugr Zombie": {
          ...HN,
          defaultPose: "zombie"
        },
        "Draugr Skeleton": HN,
        "Frost Golem": uN,
        "Frost Zombie": {
          ...HN,
          defaultPose: "zombie"
        },
        "Frost Skeleton": HN,
        "Draugr Knight": {
          physicsBodyDimensions: {
            width: tN.d.Rh,
            height: tN.d.Xh
          },
          hitBoxDimensions: {
            width: tN.d.Rh + .4,
            height: 2.8
          },
          eyeHeight: 1.9,
          rideHeight: 1.8,
          aF: .5,
          zON: !1
        },
        Wolf: FN,
        Bear: fN,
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
          aF: .5,
          zON: !1
        },
        Stag: rN,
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
          aF: .5,
          zON: !1
        },
        Gorilla: dN,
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
          aF: .5,
          zON: !1
        },
        "Draugr Huntress": HN,
        "Magma Golem": uN,
        "Spirit Golem": uN,
        "Spirit Wolf": FN,
        "Spirit Bear": fN,
        "Spirit Stag": rN,
        "Spirit Gorilla": dN,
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
          aF: .5,
          zON: !1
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
          aF: .5,
          zON: !1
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
          aF: .5,
          zON: !1
        },
        NPC: {
          physicsBodyDimensions: {
            width: tN.d.Rh,
            height: tN.d.Xh
          },
          hitBoxDimensions: {
            width: tN.d.Rh + .4,
            height: tN.d.Xh + .6
          },
          eyeHeight: tN.d.Xh * tN.d.playerEyeToHeightRatio,
          rideHeight: tN.d.Xh - .1,
          aF: .5,
          zON: !1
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
          aF: .5,
          zON: !1
        },
        "Bobino Musculino": {
          physicsBodyDimensions: {
            width: tN.d.Rh,
            height: tN.d.Xh
          },
          hitBoxDimensions: {
            width: tN.d.Rh + .4,
            height: tN.d.Xh + .6
          },
          eyeHeight: tN.d.Xh * tN.d.playerEyeToHeightRatio,
          rideHeight: tN.d.Xh - .1,
          aF: .5,
          zON: !1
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
          aF: .5,
          zON: !1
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
          aF: .5,
          zON: !1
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
          aF: .5,
          zON: !1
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
          aF: .5,
          zON: !1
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
          aF: .5,
          zON: !1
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
          aF: .5,
          zON: !1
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
          aF: .5,
          zON: !1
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
          aF: .5,
          zON: !1
        },
        Zombie: {
          ...HN,
          defaultPose: "zombie"
        },
        Skeleton: HN,
        Mummy: {
          ...HN,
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
          aF: .5,
          zON: !1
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
          aF: .5,
          zON: !1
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
          aF: .5,
          zON: !1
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
          aF: .5,
          zON: !1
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
          aF: .5,
          zON: !1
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
          aF: .5,
          zON: !1
        },
        "Iron Guardian": KN,
        "Gold Guardian": KN,
        "Diamond Guardian": KN,
        "Moonstone Guardian": KN,
        "Iron Goofy Golem": KN,
        "Gold Goofy Golem": KN,
        "Diamond Goofy Golem": KN,
        "Moonstone Goofy Golem": KN,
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
          aF: .5,
          zON: !1
        }
      };

    function BN(NN) {
      return LN[NN]
    }
  },
  42648: (NN, nN, eN) => {
    eN.d(nN, {
      A: () => gN,
      E: () => YN,
      G: () => dN,
      I: () => jN,
      K: () => hN,
      M: () => ON,
      b: () => fN,
      d: () => HN,
      e: () => XN,
      f: () => FN,
      j: () => KN,
      m: () => uN,
      q: () => VN,
      r: () => LN,
      v: () => JN,
      z: () => iN
    });
    var tN = eN(12228);

    function ON(NN) {
      return Math.floor(NN).toLocaleString("en-US")
    }
    const VN = 2e3,
      uN = .005,
      KN = .001,
      HN = 2,
      FN = "Fluid Tank",
      fN = "Coolant Mixer",
      rN = 144;

    function dN(NN) {
      const nN = NN.split("|")[0];
      return (0, tN.k)(nN) ? nN === tN.b ? "cryo" : "water" : null
    }
    const LN = [
        [1, 0, 0],
        [-1, 0, 0],
        [0, 1, 0],
        [0, -1, 0],
        [0, 0, 1],
        [0, 0, -1]
      ],
      BN = 63;

    function jN(NN) {
      let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      const eN = nN ? function(NN, nN, eN) {
        const tN = LN.findIndex((tN => {
          let [ON, VN, uN] = tN;
          return ON === NN && VN === nN && uN === eN
        }));
        return tN < 0 ? 0 : 1 << tN
      }(nN[0], nN[1], nN[2]) : 0;
      return "maker" === NN ? {
        kind: NN,
        faces: eN
      } : "user" === NN ? {
        kind: NN,
        faces: BN & ~eN
      } : {
        kind: NN,
        faces: BN
      }
    }

    function TN(NN) {
      return "pipe" === NN || "tank" === NN || "maker" === NN
    }

    function hN(NN, nN, eN) {
      return 0 !== (NN.faces & 1 << eN) && 0 !== (nN.faces & 1 << (1 ^ eN)) && (TN(NN.kind) || TN(nN.kind))
    }
    const RN = (NN, nN, eN, tN) => ({
        input: NN,
        inputAmount: tN,
        output: nN,
        outputAmount: eN
      }),
      XN = {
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
          recipes: [RN("Uranium Grit", "Uranium Pellet", 1, 12), RN("Spent Pellet", "Plutonium Pellet", 1, 4)],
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
          recipes: [RN("Biomass", "", 0, 1)],
          powerPerOp: 720,
          waterPerOp: 144,
          cryoMade: rN,
          couplable: !0,
          couplerSlot: 1
        }
      };

    function YN(NN, nN) {
      return 1e3 * (null !== nN && void 0 !== nN ? nN : 0) / NN.opMs
    }

    function gN(NN) {
      let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      const eN = YN(XN["Coolant Mixer"], rN) * nN;
      return NN <= 0 ? 0 : Math.ceil(NN / eN - 1e-9)
    }
    const JN = "baf2Water",
      iN = "baf2WaterRequest"
  },
  41224: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => tN
    });
    const tN = {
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
  42639: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => ZN,
      h: () => YN,
      l: () => XN
    });
    var tN = eN(12141),
      ON = eN(12167),
      VN = eN(12228),
      uN = eN(42648),
      KN = eN(12222);
    const HN = (0, uN.I)("pipe"),
      FN = (0, uN.I)("tank"),
      fN = (0, uN.I)("port"),
      rN = "Reactor Port";

    function dN(NN, nN, eN) {
      const tN = new Set([VN.f, VN.b, rN, ...nN, ...eN, ...NN ? [uN.f] : []]);
      return {
        makers: new Set(nN),
        roots: tN
      }
    }
    const LN = {
        water: dN(!0, ["Condenser"], ["Centrifuge", "Synthesizer", uN.b]),
        cryo: dN(!1, [uN.b], [])
      },
      BN = new Set([...LN.water.roots, ...LN.cryo.roots]),
      jN = {
        nx: [-1, 0, 0],
        ny: [0, -1, 0],
        nz: [0, 0, -1],
        px: [1, 0, 0],
        py: [0, 1, 0],
        pz: [0, 0, 1]
      },
      TN = ON.d.map((NN => jN[NN])),
      hN = TN.map((NN => {
        let [nN, eN, tN] = NN;
        return uN.r.findIndex((NN => {
          let [ON, VN, uN] = NN;
          return ON === nN && VN === eN && uN === tN
        }))
      }));

    function RN(NN) {
      let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "water";
      const eN = tN.j[NN],
        ON = null === eN || void 0 === eN ? void 0 : eN.meta.rootName,
        dN = LN[nN];
      if (!ON || !dN.roots.has(ON)) return null;
      if ((0, VN.k)(ON)) return (0, uN.G)(eN.name) === nN ? HN : null;
      if (ON === uN.f) return FN;
      if (ON === rN) return eN.name.endsWith("|Water") ? fN : null;
      const [BN, jN] = KN.i[(eN.meta.rot || 1) - 1];
      return (0, uN.I)(dN.makers.has(ON) ? "maker" : "user", [-BN, 0, -jN])
    }

    function XN(NN, nN, eN, ON) {
      let VN = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "water";
      const {
        makers: KN
      } = LN[VN];
      return TN.some(((FN, fN) => {
        var rN, dN;
        let [LN, BN, jN] = FN;
        const TN = NN(nN + LN, eN + BN, ON + jN),
          XN = RN(TN, VN);
        return null !== XN && KN.has(null !== (rN = null === (dN = tN.j[TN]) || void 0 === dN ? void 0 : dN.meta.rootName) && void 0 !== rN ? rN : "") && !(0, uN.K)(HN, XN, hN[fN])
      }))
    }

    function YN(NN) {
      const nN = tN.j[NN];
      return nN ? (0, uN.G)(nN.name) : null
    }
    let gN = null;

    function JN(NN) {
      if (!gN) {
        gN = new Map;
        for (const NN of ["water", "cryo"])
          for (let nN = 0; nN < 64; nN++)
            for (const eN of [!1, !0]) gN.set((0, VN.n)(NN, nN, eN), {
              IL: NN,
              mask: nN,
              full: eN
            })
      }
      return gN.get(NN)
    }
    const iN = new Map(Array.from({
      length: VN.i + 1
    }, ((NN, nN) => [(0, VN.q)(nN), nN])));

    function wN(NN, nN, eN, ON, VN, uN) {
      return TN.some(((KN, HN) => {
        var FN, fN, rN;
        let [dN, LN, BN] = KN;
        if (0 === (uN >> HN & 1)) return !1;
        const jN = null !== (FN = null === (fN = tN.j[NN(nN + dN, eN + LN, ON + BN)]) || void 0 === fN ? void 0 : fN.name) && void 0 !== FN ? FN : "",
          TN = JN(jN);
        return TN ? TN.IL === VN && TN.full : (null !== (rN = function(NN) {
          var nN;
          return null !== (nN = iN.get(NN)) && void 0 !== nN ? nN : null
        }(jN)) && void 0 !== rN ? rN : 0) > 0
      }))
    }
    class ZN {
      constructor() {
        this.reshapeOffsets = TN
      }
      handles(NN) {
        return null !== YN(NN)
      }
      affects(NN) {
        var nN, eN;
        return BN.has(null !== (nN = null === (eN = tN.j[NN]) || void 0 === eN ? void 0 : eN.meta.rootName) && void 0 !== nN ? nN : "")
      }
      placedBy(NN) {
        var nN;
        return (null === (nN = tN.j[NN]) || void 0 === nN ? void 0 : nN.meta.rootName) === VN.b ? VN.f : null
      }
      shape(NN, nN, eN, ON, KN, FN) {
        var fN, rN, dN;
        const LN = null !== (fN = null === (rN = tN.j[KN]) || void 0 === rN ? void 0 : rN.name) && void 0 !== fN ? fN : "",
          BN = FN || LN !== VN.f ? null !== (dN = (0, uN.G)(LN)) && void 0 !== dN ? dN : "water" : function(NN, nN, eN, tN) {
            return TN.some(((ON, VN) => {
              let [KN, FN, fN] = ON;
              const rN = RN(NN(nN + KN, eN + FN, tN + fN), "cryo");
              return null !== rN && "port" !== rN.kind && (0, uN.K)(HN, rN, hN[VN])
            })) ? "cryo" : "water"
          }(NN, nN, eN, ON),
          jN = function(NN, nN, eN, tN) {
            let ON = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "water",
              VN = 0;
            return TN.forEach(((KN, FN) => {
              let [fN, rN, dN] = KN;
              const LN = RN(NN(nN + fN, eN + rN, tN + dN), ON);
              LN && (0, uN.K)(HN, LN, hN[FN]) && (VN |= 1 << FN)
            })), VN
          }(NN, nN, eN, ON, BN),
          XN = FN ? function(NN) {
            var nN;
            return !0 === (null === (nN = JN(NN)) || void 0 === nN ? void 0 : nN.full)
          }(LN) : wN(NN, nN, eN, ON, BN, jN);
        return (0, tN.m)((0, VN.n)(BN, jN, XN))
      }
    }
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);