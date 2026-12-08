export const id = 12;
export const ids = [12];
export const modules = {
  40473: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => pP,
      f: () => LP,
      g: () => vP,
      j: () => ZP,
      l: () => jP,
      m: () => HP,
      n: () => xP
    });
    var AP = RP(37095),
      fP = RP(3902),
      sP = RP(3904),
      SP = RP(11053),
      GP = RP(1781),
      lP = RP(39959),
      wP = RP(71),
      IP = RP(93),
      gP = RP(1536);

    function jP() {
      var PP;
      return (0, GP.l)(fP.h, (0, fP.D)()), (0, gP.jsx)(gP.Fragment, {
        children: null === (PP = (0, fP.D)()) || void 0 === PP ? void 0 : PP.content
      })
    }

    function vP(PP) {
      var JP;
      let {
        show: RP
      } = PP;
      (0, GP.l)(fP.h, (0, fP.D)());
      const lP = null === (JP = (0, fP.D)()) || void 0 === JP ? void 0 : JP.menu;
      return (0, wP.useEffect)((() => {
        var PP;
        RP || (null === lP || void 0 === lP || null === (PP = lP.onClose) || void 0 === PP || PP.call(lP), (0, sP.v)())
      }), [RP, lP]), (0, wP.useEffect)((() => RP ? (0, SP.e)(sP.C, sP.g) : void 0), [RP]), (0, gP.jsx)(AP.e, {
        showing: RP,
        globallyUniqueKey: "clientGameMenu",
        children: null === lP || void 0 === lP ? void 0 : lP.content
      })
    }
    const yP = new Map;

    function zP(PP) {
      let JP = yP.get(PP);
      return JP || (JP = new lP.b, yP.set(PP, JP)), JP
    }

    function pP(PP) {
      let {
        placement: JP = "bottom"
      } = PP;
      const RP = (0, wP.useRef)(null);
      return (0, wP.useLayoutEffect)((() => zP(JP).claim(RP.current)), [JP]), (0, gP.jsx)("div", {
        ref: RP,
        id: `clientGameHud-${JP}`,
        style: {
          display: "contents"
        }
      })
    }

    function xP(PP) {
      return (0, lP.c)(zP(PP))
    }

    function LP(PP) {
      let {
        children: JP,
        placement: RP = "bottom"
      } = PP;
      const AP = xP(RP);
      return AP ? (0, IP.createPortal)(JP, AP) : null
    }
    const HP = new lP.b;

    function ZP() {
      const PP = (0, lP.c)(HP);
      return (0, gP.jsx)("div", {
        className: "ClientGameTopCentre",
        style: null === PP ? void 0 : {
          "--top-hud-floor": `${PP}px`
        },
        children: (0, gP.jsx)(pP, {
          placement: "topCentre"
        })
      })
    }
  },
  37095: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => sP
    });
    var AP = RP(6171),
      fP = RP(6177);

    function sP(PP) {
      let {
        children: JP,
        showing: RP,
        globallyUniqueKey: sP,
        alwaysMountChildren: SP = !1,
        doGameplayStartStopOnShow: GP = !0,
        keepsMovement: lP = !1
      } = PP;
      return (0, fP.e)(!0, RP, sP, lP), (0, AP.c)(GP, RP), RP || SP ? JP : null
    }
  },
  11053: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => sP,
      e: () => fP
    });
    let AP = null;
    const fP = function(PP) {
        const JP = {
          cycle: PP,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return AP = JP, () => {
          AP === JP && (AP = null)
        }
      },
      sP = () => {
        var PP;
        return null !== (PP = AP) && void 0 !== PP && PP.canCycle() ? AP.cycle : null
      }
  },
  40660: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => fP,
      c: () => sP
    });
    const AP = new Map;

    function fP(PP) {
      var JP;
      return null === PP ? null : null !== (JP = AP.get(PP)) && void 0 !== JP ? JP : null
    }

    function sP(PP, JP) {
      return AP.set(PP, JP), () => {
        AP.get(PP) === JP && AP.delete(PP)
      }
    }
  },
  42443: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => SP
    });
    var AP = RP(42446);
    const fP = [0, 0, 0];
    class sP {
      constructor(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : fP;
        this.pool = PP, this.origin = JP, this.count = 0, this.free = []
      }
      take() {
        var PP;
        const JP = null !== (PP = this.free.pop()) && void 0 !== PP ? PP : this.count++;
        return JP >= this.pool.capacity && this.pool.grow(Math.max(2 * this.pool.capacity, JP + 1)), this.hide(JP), JP
      }
      release(PP) {
        this.hide(PP), this.free.push(PP)
      }
      write(PP, JP, RP, fP) {
        const {
          records: sP
        } = this.pool, {
          origin: SP
        } = this, GP = PP * AP.c;
        sP[GP] = JP - SP[0], sP[GP + 1] = RP - SP[1], sP[GP + 2] = fP - SP[2], sP[GP + AP.f] = 0, this.pool.markDirty(PP)
      }
      hide(PP) {
        this.pool.records[PP * AP.c + AP.f] = 1, this.pool.markDirty(PP)
      }
      commit() {
        this.pool.commit(this.count)
      }
      dispose() {
        this.pool.dispose()
      }
    }
    class SP {
      constructor(PP, JP, RP) {
        this.api = PP, this.model = JP, this.initialCapacity = RP, this.kinds = new Map, this.origin = [0, 0, 0]
      }
      kindOf(PP) {
        let JP = this.kinds.get(PP);
        if (void 0 === JP) {
          const RP = this.api.createInstancePool({
            ...this.model,
            item: PP
          }, this.initialCapacity);
          null === RP || void 0 === RP || RP.setOrigin(this.origin[0], this.origin[1], this.origin[2]), JP = RP && new sP(RP, this.origin), this.kinds.set(PP, JP)
        }
        return JP
      }
      follow(PP) {
        const {
          origin: JP
        } = this;
        if (Math.abs(PP[0] - JP[0]) <= 512 && Math.abs(PP[1] - JP[1]) <= 512 && Math.abs(PP[2] - JP[2]) <= 512) return !1;
        JP[0] = Math.floor(PP[0]), JP[1] = Math.floor(PP[1]), JP[2] = Math.floor(PP[2]);
        for (const RP of this.kinds.values()) null === RP || void 0 === RP || RP.pool.setOrigin(JP[0], JP[1], JP[2]);
        return !0
      }
      commit() {
        for (const PP of this.kinds.values()) null === PP || void 0 === PP || PP.commit()
      }
      dispose() {
        for (const PP of this.kinds.values()) null === PP || void 0 === PP || PP.dispose();
        this.kinds.clear()
      }
    }
  },
  39959: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => fP,
      c: () => sP
    });
    var AP = RP(71);
    class fP {
      constructor() {
        this.value = null, this.listeners = new Set
      }
      set(PP) {
        if (PP !== this.value) {
          this.value = PP;
          for (const PP of this.listeners) PP()
        }
      }
      claim(PP) {
        return this.set(PP), () => {
          this.value === PP && this.set(null)
        }
      }
      get() {
        return this.value
      }
      subscribe(PP) {
        return this.listeners.add(PP), () => {
          this.listeners.delete(PP)
        }
      }
    }

    function sP(PP) {
      const [JP, RP] = (0, AP.useState)((() => PP.get()));
      return (0, AP.useEffect)((() => (RP(PP.get()), PP.subscribe((() => {
        RP(PP.get())
      })))), [PP]), JP
    }
  },
  42399: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => sP,
      g: () => yP
    });
    var AP = RP(898),
      fP = RP(41567);
    const sP = 1.2,
      SP = {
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
        Rg: .5,
        SsP: !1
      },
      GP = {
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
        Rg: .5,
        SsP: !1
      },
      lP = {
        physicsBodyDimensions: {
          width: AP.d.Zx,
          height: AP.d.nx
        },
        hitBoxDimensions: {
          width: AP.d.Zx + .4,
          height: AP.d.nx + .6
        },
        eyeHeight: AP.d.nx * AP.d.playerEyeToHeightRatio,
        rideHeight: AP.d.nx - .3,
        Rg: .5,
        SsP: !1
      },
      wP = {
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
        Rg: .5,
        SsP: !1
      },
      IP = {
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
        Rg: .5,
        SsP: !1
      },
      gP = {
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
        Rg: .5,
        SsP: !1
      },
      jP = {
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
        Rg: .5,
        SsP: !1
      },
      vP = {
        Player: {
          defaultName: "Player",
          physicsBodyDimensions: {
            width: AP.d.Zx,
            height: AP.d.nx
          },
          hitBoxDimensions: {
            width: AP.d.Zx + .4,
            height: AP.d.nx + .6
          },
          eyeHeight: AP.d.nx * AP.d.playerEyeToHeightRatio,
          rideHeight: AP.d.nx - .1,
          Rg: fP.h.Rg,
          SsP: !0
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
          Rg: .5,
          SsP: !1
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
          Rg: .5,
          SsP: !1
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
          Rg: .5,
          SsP: !1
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
          Rg: .5,
          SsP: !1
        },
        Camel: {
          modelScale: sP,
          physicsBodyDimensions: {
            width: .5 * sP,
            height: 2.1 * sP
          },
          hitBoxDimensions: {
            width: 1.6 * sP,
            height: 2.3 * sP
          },
          eyeHeight: 2.1 * sP,
          rideHeight: 1.5 * sP,
          Rg: .5,
          SsP: !1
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
          Rg: .5,
          SsP: !1
        },
        "Cave Golem": SP,
        "Draugr Zombie": {
          ...lP,
          defaultPose: "zombie"
        },
        "Draugr Skeleton": lP,
        "Frost Golem": SP,
        "Frost Zombie": {
          ...lP,
          defaultPose: "zombie"
        },
        "Frost Skeleton": lP,
        "Draugr Knight": {
          physicsBodyDimensions: {
            width: AP.d.Zx,
            height: AP.d.nx
          },
          hitBoxDimensions: {
            width: AP.d.Zx + .4,
            height: 2.8
          },
          eyeHeight: 1.9,
          rideHeight: 1.8,
          Rg: .5,
          SsP: !1
        },
        Wolf: wP,
        Bear: IP,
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
          Rg: .5,
          SsP: !1
        },
        Stag: gP,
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
          Rg: .5,
          SsP: !1
        },
        Gorilla: jP,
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
          Rg: .5,
          SsP: !1
        },
        "Draugr Huntress": lP,
        "Magma Golem": SP,
        "Spirit Golem": SP,
        "Spirit Wolf": wP,
        "Spirit Bear": IP,
        "Spirit Stag": gP,
        "Spirit Gorilla": jP,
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
          Rg: .5,
          SsP: !1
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
          Rg: .5,
          SsP: !1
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
          Rg: .5,
          SsP: !1
        },
        NPC: {
          physicsBodyDimensions: {
            width: AP.d.Zx,
            height: AP.d.nx
          },
          hitBoxDimensions: {
            width: AP.d.Zx + .4,
            height: AP.d.nx + .6
          },
          eyeHeight: AP.d.nx * AP.d.playerEyeToHeightRatio,
          rideHeight: AP.d.nx - .1,
          Rg: .5,
          SsP: !1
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
          Rg: .5,
          SsP: !1
        },
        "Bobino Musculino": {
          physicsBodyDimensions: {
            width: AP.d.Zx,
            height: AP.d.nx
          },
          hitBoxDimensions: {
            width: AP.d.Zx + .4,
            height: AP.d.nx + .6
          },
          eyeHeight: AP.d.nx * AP.d.playerEyeToHeightRatio,
          rideHeight: AP.d.nx - .1,
          Rg: .5,
          SsP: !1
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
          Rg: .5,
          SsP: !1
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
          Rg: .5,
          SsP: !1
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
          Rg: .5,
          SsP: !1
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
          Rg: .5,
          SsP: !1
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
          Rg: .5,
          SsP: !1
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
          Rg: .5,
          SsP: !1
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
          Rg: .5,
          SsP: !1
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
          Rg: .5,
          SsP: !1
        },
        Zombie: {
          ...lP,
          defaultPose: "zombie"
        },
        Skeleton: lP,
        Mummy: {
          ...lP,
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
          Rg: .5,
          SsP: !1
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
          Rg: .5,
          SsP: !1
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
          Rg: .5,
          SsP: !1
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
          Rg: .5,
          SsP: !1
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
          Rg: .5,
          SsP: !1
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
          Rg: .5,
          SsP: !1
        },
        "Iron Guardian": GP,
        "Gold Guardian": GP,
        "Diamond Guardian": GP,
        "Moonstone Guardian": GP,
        "Iron Goofy Golem": GP,
        "Gold Goofy Golem": GP,
        "Diamond Goofy Golem": GP,
        "Moonstone Goofy Golem": GP,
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
          Rg: .5,
          SsP: !1
        }
      };

    function yP(PP) {
      return vP[PP]
    }
  },
  42355: (PP, JP, RP) => {
    RP.d(JP, {
      B: () => DP,
      D: () => TP,
      G: () => nP,
      I: () => ZP,
      M: () => jP,
      N: () => zP,
      Q: () => xP,
      T: () => fP,
      c: () => IP,
      e: () => lP,
      i: () => HP,
      l: () => wP,
      p: () => GP,
      t: () => SP,
      x: () => sP,
      y: () => vP
    });
    var AP = RP(11728);

    function fP(PP) {
      return Math.floor(PP).toLocaleString("en-US")
    }
    const sP = 2e3,
      SP = .005,
      GP = .001,
      lP = 2,
      wP = "Fluid Tank",
      IP = "Coolant Mixer",
      gP = 144;

    function jP(PP) {
      const JP = PP.split("|")[0];
      return (0, AP.o)(JP) ? JP === AP.e ? "cryo" : "water" : null
    }
    const vP = [
        [1, 0, 0],
        [-1, 0, 0],
        [0, 1, 0],
        [0, -1, 0],
        [0, 0, 1],
        [0, 0, -1]
      ],
      yP = 63;

    function zP(PP) {
      let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      const RP = JP ? function(PP, JP, RP) {
        const AP = vP.findIndex((AP => {
          let [fP, sP, SP] = AP;
          return fP === PP && sP === JP && SP === RP
        }));
        return AP < 0 ? 0 : 1 << AP
      }(JP[0], JP[1], JP[2]) : 0;
      return "maker" === PP ? {
        kind: PP,
        faces: RP
      } : "user" === PP ? {
        kind: PP,
        faces: yP & ~RP
      } : {
        kind: PP,
        faces: yP
      }
    }

    function pP(PP) {
      return "pipe" === PP || "tank" === PP || "maker" === PP
    }

    function xP(PP, JP, RP) {
      return 0 !== (PP.faces & 1 << RP) && 0 !== (JP.faces & 1 << (1 ^ RP)) && (pP(PP.kind) || pP(JP.kind))
    }
    const LP = (PP, JP, RP, AP) => ({
        input: PP,
        inputAmount: AP,
        output: JP,
        outputAmount: RP
      }),
      HP = {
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
          recipes: [LP("Uranium Grit", "Uranium Pellet", 1, 12), LP("Spent Pellet", "Plutonium Pellet", 1, 4)],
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
          recipes: [LP("Biomass", "", 0, 1)],
          powerPerOp: 720,
          waterPerOp: 144,
          cryoMade: gP,
          couplable: !0,
          couplerSlot: 1
        }
      };

    function ZP(PP, JP) {
      return 1e3 * (null !== JP && void 0 !== JP ? JP : 0) / PP.opMs
    }

    function nP(PP) {
      let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      const RP = ZP(HP["Coolant Mixer"], gP) * JP;
      return PP <= 0 ? 0 : Math.ceil(PP / RP - 1e-9)
    }
    const DP = "baf2Water",
      TP = "baf2WaterRequest"
  },
  40934: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => AP
    });
    const AP = {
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
  42349: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => aP,
      g: () => ZP,
      h: () => HP
    });
    var AP = RP(11649),
      fP = RP(11667),
      sP = RP(11728),
      SP = RP(42355),
      GP = RP(11724);
    const lP = (0, SP.N)("pipe"),
      wP = (0, SP.N)("tank"),
      IP = (0, SP.N)("port"),
      gP = "Reactor Port";

    function jP(PP, JP, RP) {
      const AP = new Set([sP.g, sP.e, gP, ...JP, ...RP, ...PP ? [SP.l] : []]);
      return {
        makers: new Set(JP),
        roots: AP
      }
    }
    const vP = {
        water: jP(!0, ["Condenser"], ["Centrifuge", "Synthesizer", SP.c]),
        cryo: jP(!1, [SP.c], [])
      },
      yP = new Set([...vP.water.roots, ...vP.cryo.roots]),
      zP = {
        nx: [-1, 0, 0],
        ny: [0, -1, 0],
        nz: [0, 0, -1],
        px: [1, 0, 0],
        py: [0, 1, 0],
        pz: [0, 0, 1]
      },
      pP = fP.f.map((PP => zP[PP])),
      xP = pP.map((PP => {
        let [JP, RP, AP] = PP;
        return SP.y.findIndex((PP => {
          let [fP, sP, SP] = PP;
          return fP === JP && sP === RP && SP === AP
        }))
      }));

    function LP(PP) {
      let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "water";
      const RP = AP.f[PP],
        fP = null === RP || void 0 === RP ? void 0 : RP.meta.rootName,
        jP = vP[JP];
      if (!fP || !jP.roots.has(fP)) return null;
      if ((0, sP.o)(fP)) return (0, SP.M)(RP.name) === JP ? lP : null;
      if (fP === SP.l) return wP;
      if (fP === gP) return RP.name.endsWith("|Water") ? IP : null;
      const [yP, zP] = GP.i[(RP.meta.rot || 1) - 1];
      return (0, SP.N)(jP.makers.has(fP) ? "maker" : "user", [-yP, 0, -zP])
    }

    function HP(PP, JP, RP, fP) {
      let sP = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "water";
      const {
        makers: GP
      } = vP[sP];
      return pP.some(((wP, IP) => {
        var gP, jP;
        let [vP, yP, zP] = wP;
        const pP = PP(JP + vP, RP + yP, fP + zP),
          HP = LP(pP, sP);
        return null !== HP && GP.has(null !== (gP = null === (jP = AP.f[pP]) || void 0 === jP ? void 0 : jP.meta.rootName) && void 0 !== gP ? gP : "") && !(0, SP.Q)(lP, HP, xP[IP])
      }))
    }

    function ZP(PP) {
      const JP = AP.f[PP];
      return JP ? (0, SP.M)(JP.name) : null
    }
    let nP = null;

    function DP(PP) {
      if (!nP) {
        nP = new Map;
        for (const PP of ["water", "cryo"])
          for (let JP = 0; JP < 64; JP++)
            for (const RP of [!1, !0]) nP.set((0, sP.q)(PP, JP, RP), {
              Tv: PP,
              mask: JP,
              full: RP
            })
      }
      return nP.get(PP)
    }
    const TP = new Map(Array.from({
      length: sP.k + 1
    }, ((PP, JP) => [(0, sP.u)(JP), JP])));

    function hP(PP, JP, RP, fP, sP, SP) {
      return pP.some(((GP, lP) => {
        var wP, IP, gP;
        let [jP, vP, yP] = GP;
        if (0 === (SP >> lP & 1)) return !1;
        const zP = null !== (wP = null === (IP = AP.f[PP(JP + jP, RP + vP, fP + yP)]) || void 0 === IP ? void 0 : IP.name) && void 0 !== wP ? wP : "",
          pP = DP(zP);
        return pP ? pP.Tv === sP && pP.full : (null !== (gP = function(PP) {
          var JP;
          return null !== (JP = TP.get(PP)) && void 0 !== JP ? JP : null
        }(zP)) && void 0 !== gP ? gP : 0) > 0
      }))
    }
    class aP {
      constructor() {
        this.reshapeOffsets = pP
      }
      handles(PP) {
        return null !== ZP(PP)
      }
      affects(PP) {
        var JP, RP;
        return yP.has(null !== (JP = null === (RP = AP.f[PP]) || void 0 === RP ? void 0 : RP.meta.rootName) && void 0 !== JP ? JP : "")
      }
      placedBy(PP) {
        var JP;
        return (null === (JP = AP.f[PP]) || void 0 === JP ? void 0 : JP.meta.rootName) === sP.e ? sP.g : null
      }
      shape(PP, JP, RP, fP, GP, wP) {
        var IP, gP, jP;
        const vP = null !== (IP = null === (gP = AP.f[GP]) || void 0 === gP ? void 0 : gP.name) && void 0 !== IP ? IP : "",
          yP = wP || vP !== sP.g ? null !== (jP = (0, SP.M)(vP)) && void 0 !== jP ? jP : "water" : function(PP, JP, RP, AP) {
            return pP.some(((fP, sP) => {
              let [GP, wP, IP] = fP;
              const gP = LP(PP(JP + GP, RP + wP, AP + IP), "cryo");
              return null !== gP && "port" !== gP.kind && (0, SP.Q)(lP, gP, xP[sP])
            })) ? "cryo" : "water"
          }(PP, JP, RP, fP),
          zP = function(PP, JP, RP, AP) {
            let fP = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "water",
              sP = 0;
            return pP.forEach(((GP, wP) => {
              let [IP, gP, jP] = GP;
              const vP = LP(PP(JP + IP, RP + gP, AP + jP), fP);
              vP && (0, SP.Q)(lP, vP, xP[wP]) && (sP |= 1 << wP)
            })), sP
          }(PP, JP, RP, fP, yP),
          HP = wP ? function(PP) {
            var JP;
            return !0 === (null === (JP = DP(PP)) || void 0 === JP ? void 0 : JP.full)
          }(vP) : hP(PP, JP, RP, fP, yP, zP);
        return (0, AP.h)((0, sP.q)(yP, zP, HP))
      }
    }
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);