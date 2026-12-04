export const id = 12;
export const ids = [12];
export const modules = {
  39651: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => BF,
      i: () => SF,
      m: () => QF,
      p: () => tF,
      q: () => kF,
      s: () => VF,
      t: () => JF
    });
    var KF = IF(36439),
      sF = IF(3793),
      AF = IF(3798),
      uF = IF(10705),
      iF = IF(1710),
      bF = IF(39656),
      oF = IF(83),
      rF = IF(103),
      GF = IF(1490);

    function kF() {
      var FF;
      return (0, iF.g)(sF.f, (0, sF.J)()), (0, GF.jsx)(GF.Fragment, {
        children: null === (FF = (0, sF.J)()) || void 0 === FF ? void 0 : FF.content
      })
    }

    function QF(FF) {
      var cF;
      let {
        show: IF
      } = FF;
      (0, iF.g)(sF.f, (0, sF.J)());
      const bF = null === (cF = (0, sF.J)()) || void 0 === cF ? void 0 : cF.menu;
      return (0, oF.useEffect)((() => {
        var FF;
        IF || (null === bF || void 0 === bF || null === (FF = bF.onClose) || void 0 === FF || FF.call(bF), (0, AF.p)())
      }), [IF, bF]), (0, oF.useEffect)((() => IF ? (0, uF.g)(AF.x, AF.f) : void 0), [IF]), (0, GF.jsx)(KF.e, {
        showing: IF,
        globallyUniqueKey: "clientGameMenu",
        children: null === bF || void 0 === bF ? void 0 : bF.content
      })
    }
    const YF = new Map;

    function zF(FF) {
      let cF = YF.get(FF);
      return cF || (cF = new bF.b, YF.set(FF, cF)), cF
    }

    function BF(FF) {
      let {
        placement: cF = "bottom"
      } = FF;
      const IF = (0, oF.useRef)(null);
      return (0, oF.useLayoutEffect)((() => zF(cF).claim(IF.current)), [cF]), (0, GF.jsx)("div", {
        ref: IF,
        id: `clientGameHud-${cF}`,
        style: {
          display: "contents"
        }
      })
    }

    function JF(FF) {
      return (0, bF.f)(zF(FF))
    }

    function SF(FF) {
      let {
        children: cF,
        placement: IF = "bottom"
      } = FF;
      const KF = JF(IF);
      return KF ? (0, rF.createPortal)(cF, KF) : null
    }
    const VF = new bF.b;

    function tF() {
      const FF = (0, bF.f)(VF);
      return (0, GF.jsx)("div", {
        className: "ClientGameTopCentre",
        style: null === FF ? void 0 : {
          "--top-hud-floor": `${FF}px`
        },
        children: (0, GF.jsx)(BF, {
          placement: "topCentre"
        })
      })
    }
  },
  36439: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => AF
    });
    var KF = IF(5867),
      sF = IF(5869);

    function AF(FF) {
      let {
        children: cF,
        showing: IF,
        globallyUniqueKey: AF,
        alwaysMountChildren: uF = !1,
        doGameplayStartStopOnShow: iF = !0,
        keepsMovement: bF = !1
      } = FF;
      return (0, sF.e)(!0, IF, AF, bF), (0, KF.d)(iF, IF), IF || uF ? cF : null
    }
  },
  10705: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => AF,
      g: () => sF
    });
    let KF = null;
    const sF = function(FF) {
        const cF = {
          cycle: FF,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return KF = cF, () => {
          KF === cF && (KF = null)
        }
      },
      AF = () => {
        var FF;
        return null !== (FF = KF) && void 0 !== FF && FF.canCycle() ? KF.cycle : null
      }
  },
  39817: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => sF,
      f: () => AF
    });
    const KF = new Map;

    function sF(FF) {
      var cF;
      return null === FF ? null : null !== (cF = KF.get(FF)) && void 0 !== cF ? cF : null
    }

    function AF(FF, cF) {
      return KF.set(FF, cF), () => {
        KF.get(FF) === cF && KF.delete(FF)
      }
    }
  },
  41523: (FF, cF, IF) => {
    IF.d(cF, {
      c: () => uF
    });
    var KF = IF(41528);
    const sF = [0, 0, 0];
    class AF {
      constructor(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : sF;
        this.pool = FF, this.origin = cF, this.count = 0, this.free = []
      }
      take() {
        var FF;
        const cF = null !== (FF = this.free.pop()) && void 0 !== FF ? FF : this.count++;
        return cF >= this.pool.capacity && this.pool.grow(Math.max(2 * this.pool.capacity, cF + 1)), this.hide(cF), cF
      }
      release(FF) {
        this.hide(FF), this.free.push(FF)
      }
      write(FF, cF, IF, sF) {
        const {
          records: AF
        } = this.pool, {
          origin: uF
        } = this, iF = FF * KF.c;
        AF[iF] = cF - uF[0], AF[iF + 1] = IF - uF[1], AF[iF + 2] = sF - uF[2], AF[iF + KF.g] = 0, this.pool.markDirty(FF)
      }
      hide(FF) {
        this.pool.records[FF * KF.c + KF.g] = 1, this.pool.markDirty(FF)
      }
      commit() {
        this.pool.commit(this.count)
      }
      dispose() {
        this.pool.dispose()
      }
    }
    class uF {
      constructor(FF, cF, IF) {
        this.api = FF, this.model = cF, this.initialCapacity = IF, this.kinds = new Map, this.origin = [0, 0, 0]
      }
      kindOf(FF) {
        let cF = this.kinds.get(FF);
        if (void 0 === cF) {
          const IF = this.api.createInstancePool({
            ...this.model,
            item: FF
          }, this.initialCapacity);
          null === IF || void 0 === IF || IF.setOrigin(this.origin[0], this.origin[1], this.origin[2]), cF = IF && new AF(IF, this.origin), this.kinds.set(FF, cF)
        }
        return cF
      }
      follow(FF) {
        const {
          origin: cF
        } = this;
        if (Math.abs(FF[0] - cF[0]) <= 512 && Math.abs(FF[1] - cF[1]) <= 512 && Math.abs(FF[2] - cF[2]) <= 512) return !1;
        cF[0] = Math.floor(FF[0]), cF[1] = Math.floor(FF[1]), cF[2] = Math.floor(FF[2]);
        for (const IF of this.kinds.values()) null === IF || void 0 === IF || IF.pool.setOrigin(cF[0], cF[1], cF[2]);
        return !0
      }
      commit() {
        for (const FF of this.kinds.values()) null === FF || void 0 === FF || FF.commit()
      }
      dispose() {
        for (const FF of this.kinds.values()) null === FF || void 0 === FF || FF.dispose();
        this.kinds.clear()
      }
    }
  },
  39656: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => sF,
      f: () => AF
    });
    var KF = IF(83);
    class sF {
      constructor() {
        this.value = null, this.listeners = new Set
      }
      set(FF) {
        if (FF !== this.value) {
          this.value = FF;
          for (const FF of this.listeners) FF()
        }
      }
      claim(FF) {
        return this.set(FF), () => {
          this.value === FF && this.set(null)
        }
      }
      get() {
        return this.value
      }
      subscribe(FF) {
        return this.listeners.add(FF), () => {
          this.listeners.delete(FF)
        }
      }
    }

    function AF(FF) {
      const [cF, IF] = (0, KF.useState)((() => FF.get()));
      return (0, KF.useEffect)((() => (IF(FF.get()), FF.subscribe((() => {
        IF(FF.get())
      })))), [FF]), cF
    }
  },
  41471: (FF, cF, IF) => {
    IF.d(cF, {
      c: () => AF,
      g: () => YF
    });
    var KF = IF(879),
      sF = IF(40643);
    const AF = 1.2,
      uF = {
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
        Cu: .5,
        MsF: !1
      },
      iF = {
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
        Cu: .5,
        MsF: !1
      },
      bF = {
        physicsBodyDimensions: {
          width: KF.g.fJ,
          height: KF.g.MJ
        },
        hitBoxDimensions: {
          width: KF.g.fJ + .4,
          height: KF.g.MJ + .6
        },
        eyeHeight: KF.g.MJ * KF.g.playerEyeToHeightRatio,
        rideHeight: KF.g.MJ - .3,
        Cu: .5,
        MsF: !1
      },
      oF = {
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
        Cu: .5,
        MsF: !1
      },
      rF = {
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
        Cu: .5,
        MsF: !1
      },
      GF = {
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
        Cu: .5,
        MsF: !1
      },
      kF = {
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
        Cu: .5,
        MsF: !1
      },
      QF = {
        Player: {
          defaultName: "Player",
          physicsBodyDimensions: {
            width: KF.g.fJ,
            height: KF.g.MJ
          },
          hitBoxDimensions: {
            width: KF.g.fJ + .4,
            height: KF.g.MJ + .6
          },
          eyeHeight: KF.g.MJ * KF.g.playerEyeToHeightRatio,
          rideHeight: KF.g.MJ - .1,
          Cu: sF.i.Cu,
          MsF: !0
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
          Cu: .5,
          MsF: !1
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
          Cu: .5,
          MsF: !1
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
          Cu: .5,
          MsF: !1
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
          Cu: .5,
          MsF: !1
        },
        Camel: {
          modelScale: AF,
          physicsBodyDimensions: {
            width: .5 * AF,
            height: 2.1 * AF
          },
          hitBoxDimensions: {
            width: 1.6 * AF,
            height: 2.3 * AF
          },
          eyeHeight: 2.1 * AF,
          rideHeight: 1.5 * AF,
          Cu: .5,
          MsF: !1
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
          Cu: .5,
          MsF: !1
        },
        "Cave Golem": uF,
        "Draugr Zombie": {
          ...bF,
          defaultPose: "zombie"
        },
        "Draugr Skeleton": bF,
        "Frost Golem": uF,
        "Frost Zombie": {
          ...bF,
          defaultPose: "zombie"
        },
        "Frost Skeleton": bF,
        "Draugr Knight": {
          physicsBodyDimensions: {
            width: KF.g.fJ,
            height: KF.g.MJ
          },
          hitBoxDimensions: {
            width: KF.g.fJ + .4,
            height: 2.8
          },
          eyeHeight: 1.9,
          rideHeight: 1.8,
          Cu: .5,
          MsF: !1
        },
        Wolf: oF,
        Bear: rF,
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
          Cu: .5,
          MsF: !1
        },
        Stag: GF,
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
          Cu: .5,
          MsF: !1
        },
        Gorilla: kF,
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
          Cu: .5,
          MsF: !1
        },
        "Draugr Huntress": bF,
        "Magma Golem": uF,
        "Spirit Golem": uF,
        "Spirit Wolf": oF,
        "Spirit Bear": rF,
        "Spirit Stag": GF,
        "Spirit Gorilla": kF,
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
          Cu: .5,
          MsF: !1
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
          Cu: .5,
          MsF: !1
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
          Cu: .5,
          MsF: !1
        },
        NPC: {
          physicsBodyDimensions: {
            width: KF.g.fJ,
            height: KF.g.MJ
          },
          hitBoxDimensions: {
            width: KF.g.fJ + .4,
            height: KF.g.MJ + .6
          },
          eyeHeight: KF.g.MJ * KF.g.playerEyeToHeightRatio,
          rideHeight: KF.g.MJ - .1,
          Cu: .5,
          MsF: !1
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
          Cu: .5,
          MsF: !1
        },
        "Bobino Musculino": {
          physicsBodyDimensions: {
            width: KF.g.fJ,
            height: KF.g.MJ
          },
          hitBoxDimensions: {
            width: KF.g.fJ + .4,
            height: KF.g.MJ + .6
          },
          eyeHeight: KF.g.MJ * KF.g.playerEyeToHeightRatio,
          rideHeight: KF.g.MJ - .1,
          Cu: .5,
          MsF: !1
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
          Cu: .5,
          MsF: !1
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
          Cu: .5,
          MsF: !1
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
          Cu: .5,
          MsF: !1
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
          Cu: .5,
          MsF: !1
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
          Cu: .5,
          MsF: !1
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
          Cu: .5,
          MsF: !1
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
          Cu: .5,
          MsF: !1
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
          Cu: .5,
          MsF: !1
        },
        Zombie: {
          ...bF,
          defaultPose: "zombie"
        },
        Skeleton: bF,
        Mummy: {
          ...bF,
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
          Cu: .5,
          MsF: !1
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
          Cu: .5,
          MsF: !1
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
          Cu: .5,
          MsF: !1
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
          Cu: .5,
          MsF: !1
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
          Cu: .5,
          MsF: !1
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
          Cu: .5,
          MsF: !1
        },
        "Iron Guardian": iF,
        "Gold Guardian": iF,
        "Diamond Guardian": iF,
        "Moonstone Guardian": iF,
        "Iron Goofy Golem": iF,
        "Gold Goofy Golem": iF,
        "Diamond Goofy Golem": iF,
        "Moonstone Goofy Golem": iF,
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
          Cu: .5,
          MsF: !1
        }
      };

    function YF(FF) {
      return QF[FF]
    }
  },
  41425: (FF, cF, IF) => {
    IF.d(cF, {
      B: () => tF,
      C: () => kF,
      G: () => zF,
      I: () => JF,
      K: () => sF,
      b: () => rF,
      d: () => bF,
      f: () => VF,
      i: () => oF,
      j: () => iF,
      n: () => uF,
      p: () => AF,
      r: () => QF,
      u: () => pF,
      v: () => fF,
      y: () => RF
    });
    var KF = IF(11373);

    function sF(FF) {
      return Math.floor(FF).toLocaleString("en-US")
    }
    const AF = 2e3,
      uF = .005,
      iF = .001,
      bF = 2,
      oF = "Fluid Tank",
      rF = "Coolant Mixer",
      GF = 144;

    function kF(FF) {
      const cF = FF.split("|")[0];
      return (0, KF.h)(cF) ? cF === KF.c ? "cryo" : "water" : null
    }
    const QF = [
        [1, 0, 0],
        [-1, 0, 0],
        [0, 1, 0],
        [0, -1, 0],
        [0, 0, 1],
        [0, 0, -1]
      ],
      YF = 63;

    function zF(FF) {
      let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      const IF = cF ? function(FF, cF, IF) {
        const KF = QF.findIndex((KF => {
          let [sF, AF, uF] = KF;
          return sF === FF && AF === cF && uF === IF
        }));
        return KF < 0 ? 0 : 1 << KF
      }(cF[0], cF[1], cF[2]) : 0;
      return "maker" === FF ? {
        kind: FF,
        faces: IF
      } : "user" === FF ? {
        kind: FF,
        faces: YF & ~IF
      } : {
        kind: FF,
        faces: YF
      }
    }

    function BF(FF) {
      return "pipe" === FF || "tank" === FF || "maker" === FF
    }

    function JF(FF, cF, IF) {
      return 0 !== (FF.faces & 1 << IF) && 0 !== (cF.faces & 1 << (1 ^ IF)) && (BF(FF.kind) || BF(cF.kind))
    }
    const SF = (FF, cF, IF, KF) => ({
        input: FF,
        inputAmount: KF,
        output: cF,
        outputAmount: IF
      }),
      VF = {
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
          recipes: [SF("Uranium Grit", "Uranium Pellet", 1, 12), SF("Spent Pellet", "Plutonium Pellet", 1, 4)],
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
          recipes: [SF("Biomass", "", 0, 1)],
          powerPerOp: 720,
          waterPerOp: 144,
          cryoMade: GF,
          couplable: !0,
          couplerSlot: 1
        }
      };

    function tF(FF, cF) {
      return 1e3 * (null !== cF && void 0 !== cF ? cF : 0) / FF.opMs
    }

    function RF(FF) {
      let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      const IF = tF(VF["Coolant Mixer"], GF) * cF;
      return FF <= 0 ? 0 : Math.ceil(FF / IF - 1e-9)
    }
    const pF = "baf2Water",
      fF = "baf2WaterRequest"
  },
  40040: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => KF
    });
    const KF = {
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
  41416: (FF, cF, IF) => {
    IF.d(cF, {
      c: () => eF,
      d: () => tF,
      h: () => VF
    });
    var KF = IF(11284),
      sF = IF(11308),
      AF = IF(11373),
      uF = IF(41425),
      iF = IF(11370);
    const bF = (0, uF.G)("pipe"),
      oF = (0, uF.G)("tank"),
      rF = (0, uF.G)("port"),
      GF = "Reactor Port";

    function kF(FF, cF, IF) {
      const KF = new Set([AF.e, AF.c, GF, ...cF, ...IF, ...FF ? [uF.i] : []]);
      return {
        makers: new Set(cF),
        roots: KF
      }
    }
    const QF = {
        water: kF(!0, ["Condenser"], ["Centrifuge", "Synthesizer", uF.b]),
        cryo: kF(!1, [uF.b], [])
      },
      YF = new Set([...QF.water.roots, ...QF.cryo.roots]),
      zF = {
        nx: [-1, 0, 0],
        ny: [0, -1, 0],
        nz: [0, 0, -1],
        px: [1, 0, 0],
        py: [0, 1, 0],
        pz: [0, 0, 1]
      },
      BF = sF.e.map((FF => zF[FF])),
      JF = BF.map((FF => {
        let [cF, IF, KF] = FF;
        return uF.r.findIndex((FF => {
          let [sF, AF, uF] = FF;
          return sF === cF && AF === IF && uF === KF
        }))
      }));

    function SF(FF) {
      let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "water";
      const IF = KF.g[FF],
        sF = null === IF || void 0 === IF ? void 0 : IF.meta.rootName,
        kF = QF[cF];
      if (!sF || !kF.roots.has(sF)) return null;
      if ((0, AF.h)(sF)) return (0, uF.C)(IF.name) === cF ? bF : null;
      if (sF === uF.i) return oF;
      if (sF === GF) return IF.name.endsWith("|Water") ? rF : null;
      const [YF, zF] = iF.f[(IF.meta.rot || 1) - 1];
      return (0, uF.G)(kF.makers.has(sF) ? "maker" : "user", [-YF, 0, -zF])
    }

    function VF(FF, cF, IF, sF) {
      let AF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "water";
      const {
        makers: iF
      } = QF[AF];
      return BF.some(((oF, rF) => {
        var GF, kF;
        let [QF, YF, zF] = oF;
        const BF = FF(cF + QF, IF + YF, sF + zF),
          VF = SF(BF, AF);
        return null !== VF && iF.has(null !== (GF = null === (kF = KF.g[BF]) || void 0 === kF ? void 0 : kF.meta.rootName) && void 0 !== GF ? GF : "") && !(0, uF.I)(bF, VF, JF[rF])
      }))
    }

    function tF(FF) {
      const cF = KF.g[FF];
      return cF ? (0, uF.C)(cF.name) : null
    }
    let RF = null;

    function pF(FF) {
      if (!RF) {
        RF = new Map;
        for (const FF of ["water", "cryo"])
          for (let cF = 0; cF < 64; cF++)
            for (const IF of [!1, !0]) RF.set((0, AF.j)(FF, cF, IF), {
              HQ: FF,
              mask: cF,
              full: IF
            })
      }
      return RF.get(FF)
    }
    const fF = new Map(Array.from({
      length: AF.f + 1
    }, ((FF, cF) => [(0, AF.n)(cF), cF])));

    function MF(FF, cF, IF, sF, AF, uF) {
      return BF.some(((iF, bF) => {
        var oF, rF, GF;
        let [kF, QF, YF] = iF;
        if (0 === (uF >> bF & 1)) return !1;
        const zF = null !== (oF = null === (rF = KF.g[FF(cF + kF, IF + QF, sF + YF)]) || void 0 === rF ? void 0 : rF.name) && void 0 !== oF ? oF : "",
          BF = pF(zF);
        return BF ? BF.HQ === AF && BF.full : (null !== (GF = function(FF) {
          var cF;
          return null !== (cF = fF.get(FF)) && void 0 !== cF ? cF : null
        }(zF)) && void 0 !== GF ? GF : 0) > 0
      }))
    }
    class eF {
      constructor() {
        this.reshapeOffsets = BF
      }
      handles(FF) {
        return null !== tF(FF)
      }
      affects(FF) {
        var cF, IF;
        return YF.has(null !== (cF = null === (IF = KF.g[FF]) || void 0 === IF ? void 0 : IF.meta.rootName) && void 0 !== cF ? cF : "")
      }
      placedBy(FF) {
        var cF;
        return (null === (cF = KF.g[FF]) || void 0 === cF ? void 0 : cF.meta.rootName) === AF.c ? AF.e : null
      }
      shape(FF, cF, IF, sF, iF, oF) {
        var rF, GF, kF;
        const QF = null !== (rF = null === (GF = KF.g[iF]) || void 0 === GF ? void 0 : GF.name) && void 0 !== rF ? rF : "",
          YF = oF || QF !== AF.e ? null !== (kF = (0, uF.C)(QF)) && void 0 !== kF ? kF : "water" : function(FF, cF, IF, KF) {
            return BF.some(((sF, AF) => {
              let [iF, oF, rF] = sF;
              const GF = SF(FF(cF + iF, IF + oF, KF + rF), "cryo");
              return null !== GF && "port" !== GF.kind && (0, uF.I)(bF, GF, JF[AF])
            })) ? "cryo" : "water"
          }(FF, cF, IF, sF),
          zF = function(FF, cF, IF, KF) {
            let sF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "water",
              AF = 0;
            return BF.forEach(((iF, oF) => {
              let [rF, GF, kF] = iF;
              const QF = SF(FF(cF + rF, IF + GF, KF + kF), sF);
              QF && (0, uF.I)(bF, QF, JF[oF]) && (AF |= 1 << oF)
            })), AF
          }(FF, cF, IF, sF, YF),
          VF = oF ? function(FF) {
            var cF;
            return !0 === (null === (cF = pF(FF)) || void 0 === cF ? void 0 : cF.full)
          }(QF) : MF(FF, cF, IF, sF, YF, zF);
        return (0, KF.k)((0, AF.j)(YF, zF, VF))
      }
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);