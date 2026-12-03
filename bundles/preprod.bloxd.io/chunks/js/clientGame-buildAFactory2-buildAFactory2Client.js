export const id = 12;
export const ids = [12];
export const modules = {
  39761: (II, RI, sI) => {
    sI.d(RI, {
      b: () => XI,
      d: () => wI,
      h: () => cI,
      j: () => AI
    });
    var WI = sI(36594),
      QI = sI(3878),
      TI = sI(3880),
      eI = sI(10712),
      gI = sI(1825),
      MI = sI(73),
      OI = sI(95),
      lI = sI(1575);

    function AI() {
      var II;
      return (0, gI.i)(QI.f, (0, QI.z)()), (0, lI.jsx)(lI.Fragment, {
        children: null === (II = (0, QI.z)()) || void 0 === II ? void 0 : II.content
      })
    }

    function cI(II) {
      var RI;
      let {
        show: sI
      } = II;
      (0, gI.i)(QI.f, (0, QI.z)());
      const OI = null === (RI = (0, QI.z)()) || void 0 === RI ? void 0 : RI.menu;
      return (0, MI.useEffect)((() => {
        var II;
        sI || (null === OI || void 0 === OI || null === (II = OI.onClose) || void 0 === II || II.call(OI), (0, TI.p)())
      }), [sI, OI]), (0, MI.useEffect)((() => sI ? (0, eI.f)(TI.y, TI.h) : void 0), [sI]), (0, lI.jsx)(WI.b, {
        showing: sI,
        globallyUniqueKey: "clientGameMenu",
        children: null === OI || void 0 === OI ? void 0 : OI.content
      })
    }
    const zI = new Map,
      JI = new Set;

    function qI(II, RI) {
      RI ? zI.set(II, RI) : zI.delete(II);
      for (const sI of JI) sI()
    }

    function XI(II) {
      let {
        placement: RI = "bottom"
      } = II;
      const sI = (0, MI.useRef)(null);
      return (0, MI.useLayoutEffect)((() => {
        const II = sI.current;
        return qI(RI, II), () => {
          zI.get(RI) === II && qI(RI, null)
        }
      }), [RI]), (0, lI.jsx)("div", {
        ref: sI,
        id: `clientGameHud-${RI}`,
        style: {
          display: "contents"
        }
      })
    }

    function wI(II) {
      let {
        children: RI,
        placement: sI = "bottom"
      } = II;
      const [WI, QI] = (0, MI.useState)((() => {
        var II;
        return null !== (II = zI.get(sI)) && void 0 !== II ? II : null
      }));
      return (0, MI.useEffect)((() => {
        const II = () => {
          var II;
          QI(null !== (II = zI.get(sI)) && void 0 !== II ? II : null)
        };
        return JI.add(II), II(), () => {
          JI.delete(II)
        }
      }), [sI]), WI ? (0, OI.createPortal)(RI, WI) : null
    }
  },
  36594: (II, RI, sI) => {
    sI.d(RI, {
      b: () => TI
    });
    var WI = sI(6034),
      QI = sI(6036);

    function TI(II) {
      let {
        children: RI,
        showing: sI,
        globallyUniqueKey: TI,
        alwaysMountChildren: eI = !1,
        doGameplayStartStopOnShow: gI = !0,
        keepsMovement: MI = !1
      } = II;
      return (0, QI.d)(!0, sI, TI, MI), (0, WI.c)(gI, sI), sI || eI ? RI : null
    }
  },
  10712: (II, RI, sI) => {
    sI.d(RI, {
      b: () => TI,
      f: () => QI
    });
    let WI = null;
    const QI = function(II) {
        const RI = {
          cycle: II,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return WI = RI, () => {
          WI === RI && (WI = null)
        }
      },
      TI = () => {
        var II;
        return null !== (II = WI) && void 0 !== II && II.canCycle() ? WI.cycle : null
      }
  },
  39943: (II, RI, sI) => {
    sI.d(RI, {
      b: () => QI,
      d: () => TI
    });
    const WI = new Map;

    function QI(II) {
      var RI;
      return null === II ? null : null !== (RI = WI.get(II)) && void 0 !== RI ? RI : null
    }

    function TI(II, RI) {
      return WI.set(II, RI), () => {
        WI.get(II) === RI && WI.delete(II)
      }
    }
  },
  41702: (II, RI, sI) => {
    sI.d(RI, {
      b: () => eI
    });
    var WI = sI(41709);
    const QI = [0, 0, 0];
    class TI {
      constructor(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : QI;
        this.pool = II, this.origin = RI, this.count = 0, this.free = []
      }
      take() {
        var II;
        const RI = null !== (II = this.free.pop()) && void 0 !== II ? II : this.count++;
        return RI >= this.pool.capacity && this.pool.grow(Math.max(2 * this.pool.capacity, RI + 1)), this.hide(RI), RI
      }
      release(II) {
        this.hide(II), this.free.push(II)
      }
      write(II, RI, sI, QI) {
        const {
          records: TI
        } = this.pool, {
          origin: eI
        } = this, gI = II * WI.e;
        TI[gI] = RI - eI[0], TI[gI + 1] = sI - eI[1], TI[gI + 2] = QI - eI[2], TI[gI + WI.i] = 0, this.pool.markDirty(II)
      }
      hide(II) {
        this.pool.records[II * WI.e + WI.i] = 1, this.pool.markDirty(II)
      }
      commit() {
        this.pool.commit(this.count)
      }
      dispose() {
        this.pool.dispose()
      }
    }
    class eI {
      constructor(II, RI, sI) {
        this.api = II, this.model = RI, this.initialCapacity = sI, this.kinds = new Map, this.origin = [0, 0, 0]
      }
      kindOf(II) {
        let RI = this.kinds.get(II);
        if (void 0 === RI) {
          const sI = this.api.createInstancePool({
            ...this.model,
            item: II
          }, this.initialCapacity);
          null === sI || void 0 === sI || sI.setOrigin(this.origin[0], this.origin[1], this.origin[2]), RI = sI && new TI(sI, this.origin), this.kinds.set(II, RI)
        }
        return RI
      }
      follow(II) {
        const {
          origin: RI
        } = this;
        if (Math.abs(II[0] - RI[0]) <= 512 && Math.abs(II[1] - RI[1]) <= 512 && Math.abs(II[2] - RI[2]) <= 512) return !1;
        RI[0] = Math.floor(II[0]), RI[1] = Math.floor(II[1]), RI[2] = Math.floor(II[2]);
        for (const sI of this.kinds.values()) null === sI || void 0 === sI || sI.pool.setOrigin(RI[0], RI[1], RI[2]);
        return !0
      }
      commit() {
        for (const II of this.kinds.values()) null === II || void 0 === II || II.commit()
      }
      dispose() {
        for (const II of this.kinds.values()) null === II || void 0 === II || II.dispose();
        this.kinds.clear()
      }
    }
  },
  41656: (II, RI, sI) => {
    sI.d(RI, {
      c: () => JI
    });
    var WI = sI(237),
      QI = sI(40815);
    const TI = 1.2,
      eI = {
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
        yl: .5,
        EQI: !1
      },
      gI = {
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
        yl: .5,
        EQI: !1
      },
      MI = {
        physicsBodyDimensions: {
          width: WI.i.ew,
          height: WI.i.gw
        },
        hitBoxDimensions: {
          width: WI.i.ew + .4,
          height: WI.i.gw + .6
        },
        eyeHeight: WI.i.gw * WI.i.playerEyeToHeightRatio,
        rideHeight: WI.i.gw - .3,
        yl: .5,
        EQI: !1
      },
      OI = {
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
        yl: .5,
        EQI: !1
      },
      lI = {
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
        yl: .5,
        EQI: !1
      },
      AI = {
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
        yl: .5,
        EQI: !1
      },
      cI = {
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
        yl: .5,
        EQI: !1
      },
      zI = {
        Player: {
          defaultName: "Player",
          physicsBodyDimensions: {
            width: WI.i.ew,
            height: WI.i.gw
          },
          hitBoxDimensions: {
            width: WI.i.ew + .4,
            height: WI.i.gw + .6
          },
          eyeHeight: WI.i.gw * WI.i.playerEyeToHeightRatio,
          rideHeight: WI.i.gw - .1,
          yl: QI.d.yl,
          EQI: !0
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
          yl: .5,
          EQI: !1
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
          yl: .5,
          EQI: !1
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
          yl: .5,
          EQI: !1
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
          yl: .5,
          EQI: !1
        },
        Camel: {
          modelScale: TI,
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
          yl: .5,
          EQI: !1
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
          yl: .5,
          EQI: !1
        },
        "Cave Golem": eI,
        "Draugr Zombie": {
          ...MI,
          defaultPose: "zombie"
        },
        "Draugr Skeleton": MI,
        "Frost Golem": eI,
        "Frost Zombie": {
          ...MI,
          defaultPose: "zombie"
        },
        "Frost Skeleton": MI,
        "Draugr Knight": {
          physicsBodyDimensions: {
            width: WI.i.ew,
            height: WI.i.gw
          },
          hitBoxDimensions: {
            width: WI.i.ew + .4,
            height: 2.8
          },
          eyeHeight: 1.9,
          rideHeight: 1.8,
          yl: .5,
          EQI: !1
        },
        Wolf: OI,
        Bear: lI,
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
          yl: .5,
          EQI: !1
        },
        Stag: AI,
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
          yl: .5,
          EQI: !1
        },
        Gorilla: cI,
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
          yl: .5,
          EQI: !1
        },
        "Draugr Huntress": MI,
        "Magma Golem": eI,
        "Spirit Golem": eI,
        "Spirit Wolf": OI,
        "Spirit Bear": lI,
        "Spirit Stag": AI,
        "Spirit Gorilla": cI,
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
          yl: .5,
          EQI: !1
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
          yl: .5,
          EQI: !1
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
          yl: .5,
          EQI: !1
        },
        NPC: {
          physicsBodyDimensions: {
            width: WI.i.ew,
            height: WI.i.gw
          },
          hitBoxDimensions: {
            width: WI.i.ew + .4,
            height: WI.i.gw + .6
          },
          eyeHeight: WI.i.gw * WI.i.playerEyeToHeightRatio,
          rideHeight: WI.i.gw - .1,
          yl: .5,
          EQI: !1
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
          yl: .5,
          EQI: !1
        },
        "Bobino Musculino": {
          physicsBodyDimensions: {
            width: WI.i.ew,
            height: WI.i.gw
          },
          hitBoxDimensions: {
            width: WI.i.ew + .4,
            height: WI.i.gw + .6
          },
          eyeHeight: WI.i.gw * WI.i.playerEyeToHeightRatio,
          rideHeight: WI.i.gw - .1,
          yl: .5,
          EQI: !1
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
          yl: .5,
          EQI: !1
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
          yl: .5,
          EQI: !1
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
          yl: .5,
          EQI: !1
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
          yl: .5,
          EQI: !1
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
          yl: .5,
          EQI: !1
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
          yl: .5,
          EQI: !1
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
          yl: .5,
          EQI: !1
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
          yl: .5,
          EQI: !1
        },
        Zombie: {
          ...MI,
          defaultPose: "zombie"
        },
        Skeleton: MI,
        Mummy: {
          ...MI,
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
          yl: .5,
          EQI: !1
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
          yl: .5,
          EQI: !1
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
          yl: .5,
          EQI: !1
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
          yl: .5,
          EQI: !1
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
          yl: .5,
          EQI: !1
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
          yl: .5,
          EQI: !1
        },
        "Iron Guardian": gI,
        "Gold Guardian": gI,
        "Diamond Guardian": gI,
        "Moonstone Guardian": gI,
        "Iron Goofy Golem": gI,
        "Gold Goofy Golem": gI,
        "Diamond Goofy Golem": gI,
        "Moonstone Goofy Golem": gI,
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
          yl: .5,
          EQI: !1
        }
      };

    function JI(II) {
      return zI[II]
    }
  },
  41612: (II, RI, sI) => {
    sI.d(RI, {
      A: () => SI,
      D: () => HI,
      G: () => xI,
      K: () => bI,
      O: () => cI,
      R: () => qI,
      T: () => wI,
      X: () => QI,
      e: () => lI,
      f: () => MI,
      j: () => kI,
      m: () => OI,
      q: () => gI,
      r: () => eI,
      u: () => TI,
      w: () => zI
    });
    var WI = sI(11381);

    function QI(II) {
      return Math.floor(II).toLocaleString("en-US")
    }
    const TI = 2e3,
      eI = .005,
      gI = .001,
      MI = 2,
      OI = "Fluid Tank",
      lI = "Coolant Mixer",
      AI = 144;

    function cI(II) {
      const RI = II.split("|")[0];
      return (0, WI.j)(RI) ? RI === WI.c ? "cryo" : "water" : null
    }
    const zI = [
        [1, 0, 0],
        [-1, 0, 0],
        [0, 1, 0],
        [0, -1, 0],
        [0, 0, 1],
        [0, 0, -1]
      ],
      JI = 63;

    function qI(II) {
      let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      const sI = RI ? function(II, RI, sI) {
        const WI = zI.findIndex((WI => {
          let [QI, TI, eI] = WI;
          return QI === II && TI === RI && eI === sI
        }));
        return WI < 0 ? 0 : 1 << WI
      }(RI[0], RI[1], RI[2]) : 0;
      return "maker" === II ? {
        kind: II,
        faces: sI
      } : "user" === II ? {
        kind: II,
        faces: JI & ~sI
      } : {
        kind: II,
        faces: JI
      }
    }

    function XI(II) {
      return "pipe" === II || "tank" === II || "maker" === II
    }

    function wI(II, RI, sI) {
      return 0 !== (II.faces & 1 << sI) && 0 !== (RI.faces & 1 << (1 ^ sI)) && (XI(II.kind) || XI(RI.kind))
    }
    const EI = (II, RI, sI, WI) => ({
        input: II,
        inputAmount: WI,
        output: RI,
        outputAmount: sI
      }),
      kI = {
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
          recipes: [EI("Uranium Grit", "Uranium Pellet", 1, 12), EI("Spent Pellet", "Plutonium Pellet", 1, 4)],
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
          recipes: [EI("Biomass", "", 0, 1)],
          powerPerOp: 720,
          waterPerOp: 144,
          cryoMade: AI,
          couplable: !0,
          couplerSlot: 1
        }
      };

    function bI(II, RI) {
      return 1e3 * (null !== RI && void 0 !== RI ? RI : 0) / II.opMs
    }

    function xI(II) {
      let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      const sI = bI(kI["Coolant Mixer"], AI) * RI;
      return II <= 0 ? 0 : Math.ceil(II / sI - 1e-9)
    }
    const SI = "baf2Water",
      HI = "baf2WaterRequest"
  },
  40211: (II, RI, sI) => {
    sI.d(RI, {
      c: () => WI
    });
    const WI = {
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
  41606: (II, RI, sI) => {
    sI.d(RI, {
      b: () => vI,
      f: () => bI,
      h: () => kI
    });
    var WI = sI(11309),
      QI = sI(11334),
      TI = sI(11381),
      eI = sI(41612),
      gI = sI(11374);
    const MI = (0, eI.R)("pipe"),
      OI = (0, eI.R)("tank"),
      lI = (0, eI.R)("port"),
      AI = "Reactor Port";

    function cI(II, RI, sI) {
      const WI = new Set([TI.g, TI.c, AI, ...RI, ...sI, ...II ? [eI.m] : []]);
      return {
        makers: new Set(RI),
        roots: WI
      }
    }
    const zI = {
        water: cI(!0, ["Condenser"], ["Centrifuge", "Synthesizer", eI.e]),
        cryo: cI(!1, [eI.e], [])
      },
      JI = new Set([...zI.water.roots, ...zI.cryo.roots]),
      qI = {
        nx: [-1, 0, 0],
        ny: [0, -1, 0],
        nz: [0, 0, -1],
        px: [1, 0, 0],
        py: [0, 1, 0],
        pz: [0, 0, 1]
      },
      XI = QI.d.map((II => qI[II])),
      wI = XI.map((II => {
        let [RI, sI, WI] = II;
        return eI.w.findIndex((II => {
          let [QI, TI, eI] = II;
          return QI === RI && TI === sI && eI === WI
        }))
      }));

    function EI(II) {
      let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "water";
      const sI = WI.l[II],
        QI = null === sI || void 0 === sI ? void 0 : sI.meta.rootName,
        cI = zI[RI];
      if (!QI || !cI.roots.has(QI)) return null;
      if ((0, TI.j)(QI)) return (0, eI.O)(sI.name) === RI ? MI : null;
      if (QI === eI.m) return OI;
      if (QI === AI) return sI.name.endsWith("|Water") ? lI : null;
      const [JI, qI] = gI.f[(sI.meta.rot || 1) - 1];
      return (0, eI.R)(cI.makers.has(QI) ? "maker" : "user", [-JI, 0, -qI])
    }

    function kI(II, RI, sI, QI) {
      let TI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "water";
      const {
        makers: gI
      } = zI[TI];
      return XI.some(((OI, lI) => {
        var AI, cI;
        let [zI, JI, qI] = OI;
        const XI = II(RI + zI, sI + JI, QI + qI),
          kI = EI(XI, TI);
        return null !== kI && gI.has(null !== (AI = null === (cI = WI.l[XI]) || void 0 === cI ? void 0 : cI.meta.rootName) && void 0 !== AI ? AI : "") && !(0, eI.T)(MI, kI, wI[lI])
      }))
    }

    function bI(II) {
      const RI = WI.l[II];
      return RI ? (0, eI.O)(RI.name) : null
    }
    let xI = null;

    function SI(II) {
      if (!xI) {
        xI = new Map;
        for (const II of ["water", "cryo"])
          for (let RI = 0; RI < 64; RI++)
            for (const sI of [!1, !0]) xI.set((0, TI.n)(II, RI, sI), {
              Sz: II,
              mask: RI,
              full: sI
            })
      }
      return xI.get(II)
    }
    const HI = new Map(Array.from({
      length: TI.i + 1
    }, ((II, RI) => [(0, TI.q)(RI), RI])));

    function pI(II, RI, sI, QI, TI, eI) {
      return XI.some(((gI, MI) => {
        var OI, lI, AI;
        let [cI, zI, JI] = gI;
        if (0 === (eI >> MI & 1)) return !1;
        const qI = null !== (OI = null === (lI = WI.l[II(RI + cI, sI + zI, QI + JI)]) || void 0 === lI ? void 0 : lI.name) && void 0 !== OI ? OI : "",
          XI = SI(qI);
        return XI ? XI.Sz === TI && XI.full : (null !== (AI = function(II) {
          var RI;
          return null !== (RI = HI.get(II)) && void 0 !== RI ? RI : null
        }(qI)) && void 0 !== AI ? AI : 0) > 0
      }))
    }
    class vI {
      constructor() {
        this.reshapeOffsets = XI
      }
      handles(II) {
        return null !== bI(II)
      }
      affects(II) {
        var RI, sI;
        return JI.has(null !== (RI = null === (sI = WI.l[II]) || void 0 === sI ? void 0 : sI.meta.rootName) && void 0 !== RI ? RI : "")
      }
      placedBy(II) {
        var RI;
        return (null === (RI = WI.l[II]) || void 0 === RI ? void 0 : RI.meta.rootName) === TI.c ? TI.g : null
      }
      shape(II, RI, sI, QI, gI, OI) {
        var lI, AI, cI;
        const zI = null !== (lI = null === (AI = WI.l[gI]) || void 0 === AI ? void 0 : AI.name) && void 0 !== lI ? lI : "",
          JI = OI || zI !== TI.g ? null !== (cI = (0, eI.O)(zI)) && void 0 !== cI ? cI : "water" : function(II, RI, sI, WI) {
            return XI.some(((QI, TI) => {
              let [gI, OI, lI] = QI;
              const AI = EI(II(RI + gI, sI + OI, WI + lI), "cryo");
              return null !== AI && "port" !== AI.kind && (0, eI.T)(MI, AI, wI[TI])
            })) ? "cryo" : "water"
          }(II, RI, sI, QI),
          qI = function(II, RI, sI, WI) {
            let QI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "water",
              TI = 0;
            return XI.forEach(((gI, OI) => {
              let [lI, AI, cI] = gI;
              const zI = EI(II(RI + lI, sI + AI, WI + cI), QI);
              zI && (0, eI.T)(MI, zI, wI[OI]) && (TI |= 1 << OI)
            })), TI
          }(II, RI, sI, QI, JI),
          kI = OI ? function(II) {
            var RI;
            return !0 === (null === (RI = SI(II)) || void 0 === RI ? void 0 : RI.full)
          }(zI) : pI(II, RI, sI, QI, JI, qI);
        return (0, WI.p)((0, TI.n)(JI, qI, kI))
      }
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);