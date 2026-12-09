export const id = 12;
export const ids = [12];
export const modules = {
  40440: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => Ne,
      e: () => me,
      f: () => Ae,
      h: () => ce,
      i: () => ie,
      j: () => pe,
      l: () => Pe
    });
    var le = je(37090),
      Me = je(3916),
      ae = je(3923),
      Re = je(11034),
      ne = je(1765),
      Ye = je(39934),
      re = je(69),
      oe = je(89),
      Ke = je(1515);

    function ie() {
      var ee;
      return (0, ne.f)(Me.g, (0, Me.D)()), (0, Ke.jsx)(Ke.Fragment, {
        children: null === (ee = (0, Me.D)()) || void 0 === ee ? void 0 : ee.content
      })
    }

    function Ae(ee) {
      var Qe;
      let {
        show: je
      } = ee;
      (0, ne.f)(Me.g, (0, Me.D)());
      const Ye = null === (Qe = (0, Me.D)()) || void 0 === Qe ? void 0 : Qe.menu;
      return (0, re.useEffect)((() => {
        var ee;
        je || (null === Ye || void 0 === Ye || null === (ee = Ye.onClose) || void 0 === ee || ee.call(Ye), (0, ae.p)())
      }), [je, Ye]), (0, re.useEffect)((() => je ? (0, Re.f)(ae.y, ae.f) : void 0), [je]), (0, Ke.jsx)(le.e, {
        showing: je,
        globallyUniqueKey: "clientGameMenu",
        children: null === Ye || void 0 === Ye ? void 0 : Ye.content
      })
    }
    const we = new Map;

    function fe(ee) {
      let Qe = we.get(ee);
      return Qe || (Qe = new Ye.d, we.set(ee, Qe)), Qe
    }

    function Ne(ee) {
      let {
        placement: Qe = "bottom"
      } = ee;
      const je = (0, re.useRef)(null);
      return (0, re.useLayoutEffect)((() => fe(Qe).claim(je.current)), [Qe]), (0, Ke.jsx)("div", {
        ref: je,
        id: `clientGameHud-${Qe}`,
        style: {
          display: "contents"
        }
      })
    }

    function Pe(ee) {
      return (0, Ye.h)(fe(ee))
    }

    function me(ee) {
      let {
        children: Qe,
        placement: je = "bottom"
      } = ee;
      const le = Pe(je);
      return le ? (0, oe.createPortal)(Qe, le) : null
    }
    const pe = new Ye.d;

    function ce() {
      const ee = (0, Ye.h)(pe);
      return (0, Ke.jsx)("div", {
        className: "ClientGameTopCentre",
        style: null === ee ? void 0 : {
          "--top-hud-floor": `${ee}px`
        },
        children: (0, Ke.jsx)(Ne, {
          placement: "topCentre"
        })
      })
    }
  },
  37090: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => ae
    });
    var le = je(6156),
      Me = je(6160);

    function ae(ee) {
      let {
        children: Qe,
        showing: je,
        globallyUniqueKey: ae,
        alwaysMountChildren: Re = !1,
        doGameplayStartStopOnShow: ne = !0,
        keepsMovement: Ye = !1
      } = ee;
      return (0, Me.b)(!0, je, ae, Ye), (0, le.d)(ne, je), je || Re ? Qe : null
    }
  },
  11034: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => ae,
      f: () => Me
    });
    let le = null;
    const Me = function(ee) {
        const Qe = {
          cycle: ee,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return le = Qe, () => {
          le === Qe && (le = null)
        }
      },
      ae = () => {
        var ee;
        return null !== (ee = le) && void 0 !== ee && ee.canCycle() ? le.cycle : null
      }
  },
  40597: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => Me,
      f: () => ae
    });
    const le = new Map;

    function Me(ee) {
      var Qe;
      return null === ee ? null : null !== (Qe = le.get(ee)) && void 0 !== Qe ? Qe : null
    }

    function ae(ee, Qe) {
      return le.set(ee, Qe), () => {
        le.get(ee) === Qe && le.delete(ee)
      }
    }
  },
  42399: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => Re
    });
    var le = je(42406);
    const Me = [0, 0, 0];
    class ae {
      constructor(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Me;
        this.pool = ee, this.origin = Qe, this.count = 0, this.free = []
      }
      take() {
        var ee;
        const Qe = null !== (ee = this.free.pop()) && void 0 !== ee ? ee : this.count++;
        return Qe >= this.pool.capacity && this.pool.grow(Math.max(2 * this.pool.capacity, Qe + 1)), this.hide(Qe), Qe
      }
      release(ee) {
        this.hide(ee), this.free.push(ee)
      }
      write(ee, Qe, je, Me) {
        const {
          records: ae
        } = this.pool, {
          origin: Re
        } = this, ne = ee * le.b;
        ae[ne] = Qe - Re[0], ae[ne + 1] = je - Re[1], ae[ne + 2] = Me - Re[2], ae[ne + le.e] = 0, this.pool.markDirty(ee)
      }
      hide(ee) {
        this.pool.records[ee * le.b + le.e] = 1, this.pool.markDirty(ee)
      }
      commit() {
        this.pool.commit(this.count)
      }
      dispose() {
        this.pool.dispose()
      }
    }
    class Re {
      constructor(ee, Qe, je) {
        this.api = ee, this.model = Qe, this.initialCapacity = je, this.kinds = new Map, this.origin = [0, 0, 0]
      }
      kindOf(ee) {
        let Qe = this.kinds.get(ee);
        if (void 0 === Qe) {
          const je = this.api.createInstancePool({
            ...this.model,
            item: ee
          }, this.initialCapacity);
          null === je || void 0 === je || je.setOrigin(this.origin[0], this.origin[1], this.origin[2]), Qe = je && new ae(je, this.origin), this.kinds.set(ee, Qe)
        }
        return Qe
      }
      follow(ee) {
        const {
          origin: Qe
        } = this;
        if (Math.abs(ee[0] - Qe[0]) <= 512 && Math.abs(ee[1] - Qe[1]) <= 512 && Math.abs(ee[2] - Qe[2]) <= 512) return !1;
        Qe[0] = Math.floor(ee[0]), Qe[1] = Math.floor(ee[1]), Qe[2] = Math.floor(ee[2]);
        for (const je of this.kinds.values()) null === je || void 0 === je || je.pool.setOrigin(Qe[0], Qe[1], Qe[2]);
        return !0
      }
      commit() {
        for (const ee of this.kinds.values()) null === ee || void 0 === ee || ee.commit()
      }
      dispose() {
        for (const ee of this.kinds.values()) null === ee || void 0 === ee || ee.dispose();
        this.kinds.clear()
      }
    }
  },
  39934: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => Me,
      h: () => ae
    });
    var le = je(69);
    class Me {
      constructor() {
        this.value = null, this.listeners = new Set
      }
      set(ee) {
        if (ee !== this.value) {
          this.value = ee;
          for (const ee of this.listeners) ee()
        }
      }
      claim(ee) {
        return this.set(ee), () => {
          this.value === ee && this.set(null)
        }
      }
      get() {
        return this.value
      }
      subscribe(ee) {
        return this.listeners.add(ee), () => {
          this.listeners.delete(ee)
        }
      }
    }

    function ae(ee) {
      const [Qe, je] = (0, le.useState)((() => ee.get()));
      return (0, le.useEffect)((() => (je(ee.get()), ee.subscribe((() => {
        je(ee.get())
      })))), [ee]), Qe
    }
  },
  42347: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => ae,
      h: () => we
    });
    var le = je(862),
      Me = je(41491);
    const ae = 1.2,
      Re = {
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
        RK: .5,
        xMe: !1
      },
      ne = {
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
        RK: .5,
        xMe: !1
      },
      Ye = {
        physicsBodyDimensions: {
          width: le.h.SP,
          height: le.h.hP
        },
        hitBoxDimensions: {
          width: le.h.SP + .4,
          height: le.h.hP + .6
        },
        eyeHeight: le.h.hP * le.h.playerEyeToHeightRatio,
        rideHeight: le.h.hP - .3,
        RK: .5,
        xMe: !1
      },
      re = {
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
        RK: .5,
        xMe: !1
      },
      oe = {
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
        RK: .5,
        xMe: !1
      },
      Ke = {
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
        RK: .5,
        xMe: !1
      },
      ie = {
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
        RK: .5,
        xMe: !1
      },
      Ae = {
        Player: {
          defaultName: "Player",
          physicsBodyDimensions: {
            width: le.h.SP,
            height: le.h.hP
          },
          hitBoxDimensions: {
            width: le.h.SP + .4,
            height: le.h.hP + .6
          },
          eyeHeight: le.h.hP * le.h.playerEyeToHeightRatio,
          rideHeight: le.h.hP - .1,
          RK: Me.e.RK,
          xMe: !0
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
          RK: .5,
          xMe: !1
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
          RK: .5,
          xMe: !1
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
          RK: .5,
          xMe: !1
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
          RK: .5,
          xMe: !1
        },
        Camel: {
          modelScale: ae,
          physicsBodyDimensions: {
            width: .5 * ae,
            height: 2.1 * ae
          },
          hitBoxDimensions: {
            width: 1.6 * ae,
            height: 2.3 * ae
          },
          eyeHeight: 2.1 * ae,
          rideHeight: 1.5 * ae,
          RK: .5,
          xMe: !1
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
          RK: .5,
          xMe: !1
        },
        "Cave Golem": Re,
        "Draugr Zombie": {
          ...Ye,
          defaultPose: "zombie"
        },
        "Draugr Skeleton": Ye,
        "Frost Golem": Re,
        "Frost Zombie": {
          ...Ye,
          defaultPose: "zombie"
        },
        "Frost Skeleton": Ye,
        "Draugr Knight": {
          physicsBodyDimensions: {
            width: le.h.SP,
            height: le.h.hP
          },
          hitBoxDimensions: {
            width: le.h.SP + .4,
            height: 2.8
          },
          eyeHeight: 1.9,
          rideHeight: 1.8,
          RK: .5,
          xMe: !1
        },
        Wolf: re,
        Bear: oe,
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
          RK: .5,
          xMe: !1
        },
        Stag: Ke,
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
          RK: .5,
          xMe: !1
        },
        Gorilla: ie,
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
          RK: .5,
          xMe: !1
        },
        "Draugr Huntress": Ye,
        "Magma Golem": Re,
        "Spirit Golem": Re,
        "Spirit Wolf": re,
        "Spirit Bear": oe,
        "Spirit Stag": Ke,
        "Spirit Gorilla": ie,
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
          RK: .5,
          xMe: !1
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
          RK: .5,
          xMe: !1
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
          RK: .5,
          xMe: !1
        },
        NPC: {
          physicsBodyDimensions: {
            width: le.h.SP,
            height: le.h.hP
          },
          hitBoxDimensions: {
            width: le.h.SP + .4,
            height: le.h.hP + .6
          },
          eyeHeight: le.h.hP * le.h.playerEyeToHeightRatio,
          rideHeight: le.h.hP - .1,
          RK: .5,
          xMe: !1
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
          RK: .5,
          xMe: !1
        },
        "Bobino Musculino": {
          physicsBodyDimensions: {
            width: le.h.SP,
            height: le.h.hP
          },
          hitBoxDimensions: {
            width: le.h.SP + .4,
            height: le.h.hP + .6
          },
          eyeHeight: le.h.hP * le.h.playerEyeToHeightRatio,
          rideHeight: le.h.hP - .1,
          RK: .5,
          xMe: !1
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
          RK: .5,
          xMe: !1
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
          RK: .5,
          xMe: !1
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
          RK: .5,
          xMe: !1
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
          RK: .5,
          xMe: !1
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
          RK: .5,
          xMe: !1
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
          RK: .5,
          xMe: !1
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
          RK: .5,
          xMe: !1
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
          RK: .5,
          xMe: !1
        },
        Zombie: {
          ...Ye,
          defaultPose: "zombie"
        },
        Skeleton: Ye,
        Mummy: {
          ...Ye,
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
          RK: .5,
          xMe: !1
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
          RK: .5,
          xMe: !1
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
          RK: .5,
          xMe: !1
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
          RK: .5,
          xMe: !1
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
          RK: .5,
          xMe: !1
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
          RK: .5,
          xMe: !1
        },
        "Iron Guardian": ne,
        "Gold Guardian": ne,
        "Diamond Guardian": ne,
        "Moonstone Guardian": ne,
        "Iron Goofy Golem": ne,
        "Gold Goofy Golem": ne,
        "Diamond Goofy Golem": ne,
        "Moonstone Goofy Golem": ne,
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
          RK: .5,
          xMe: !1
        }
      };

    function we(ee) {
      return Ae[ee]
    }
  },
  42315: (ee, Qe, je) => {
    je.d(Qe, {
      D: () => Se,
      G: () => he,
      K: () => ve,
      N: () => ce,
      P: () => ie,
      Q: () => fe,
      U: () => Pe,
      Y: () => Me,
      e: () => oe,
      h: () => Ye,
      l: () => pe,
      p: () => re,
      s: () => ne,
      w: () => Re,
      x: () => ae,
      z: () => Ae
    });
    var le = je(11724);

    function Me(ee) {
      return Math.floor(ee).toLocaleString("en-US")
    }
    const ae = 2e3,
      Re = .005,
      ne = .001,
      Ye = 2,
      re = "Fluid Tank",
      oe = "Coolant Mixer",
      Ke = 144;

    function ie(ee) {
      const Qe = ee.split("|")[0];
      return (0, le.k)(Qe) ? Qe === le.e ? "cryo" : "water" : null
    }
    const Ae = [
        [1, 0, 0],
        [-1, 0, 0],
        [0, 1, 0],
        [0, -1, 0],
        [0, 0, 1],
        [0, 0, -1]
      ],
      we = 63;

    function fe(ee) {
      let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      const je = Qe ? function(ee, Qe, je) {
        const le = Ae.findIndex((le => {
          let [Me, ae, Re] = le;
          return Me === ee && ae === Qe && Re === je
        }));
        return le < 0 ? 0 : 1 << le
      }(Qe[0], Qe[1], Qe[2]) : 0;
      return "maker" === ee ? {
        kind: ee,
        faces: je
      } : "user" === ee ? {
        kind: ee,
        faces: we & ~je
      } : {
        kind: ee,
        faces: we
      }
    }

    function Ne(ee) {
      return "pipe" === ee || "tank" === ee || "maker" === ee
    }

    function Pe(ee, Qe, je) {
      return 0 !== (ee.faces & 1 << je) && 0 !== (Qe.faces & 1 << (1 ^ je)) && (Ne(ee.kind) || Ne(Qe.kind))
    }
    const me = (ee, Qe, je, le) => ({
        input: ee,
        inputAmount: le,
        output: Qe,
        outputAmount: je
      }),
      pe = {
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
          recipes: [me("Uranium Grit", "Uranium Pellet", 1, 12), me("Spent Pellet", "Plutonium Pellet", 1, 4)],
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
          recipes: [me("Biomass", "", 0, 1)],
          powerPerOp: 720,
          waterPerOp: 144,
          cryoMade: Ke,
          couplable: !0,
          couplerSlot: 1
        }
      };

    function ce(ee, Qe) {
      return 1e3 * (null !== Qe && void 0 !== Qe ? Qe : 0) / ee.opMs
    }

    function ve(ee) {
      let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      const je = ce(pe["Coolant Mixer"], Ke) * Qe;
      return ee <= 0 ? 0 : Math.ceil(ee / je - 1e-9)
    }
    const Se = "baf2Water",
      he = "baf2WaterRequest"
  },
  40862: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => le
    });
    const le = {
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
  42307: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => Fe,
      f: () => ce,
      j: () => pe
    });
    var le = je(11649),
      Me = je(11662),
      ae = je(11724),
      Re = je(42315),
      ne = je(11718);
    const Ye = (0, Re.Q)("pipe"),
      re = (0, Re.Q)("tank"),
      oe = (0, Re.Q)("port"),
      Ke = "Reactor Port";

    function ie(ee, Qe, je) {
      const le = new Set([ae.i, ae.e, Ke, ...Qe, ...je, ...ee ? [Re.p] : []]);
      return {
        makers: new Set(Qe),
        roots: le
      }
    }
    const Ae = {
        water: ie(!0, ["Condenser"], ["Centrifuge", "Synthesizer", Re.e]),
        cryo: ie(!1, [Re.e], [])
      },
      we = new Set([...Ae.water.roots, ...Ae.cryo.roots]),
      fe = {
        nx: [-1, 0, 0],
        ny: [0, -1, 0],
        nz: [0, 0, -1],
        px: [1, 0, 0],
        py: [0, 1, 0],
        pz: [0, 0, 1]
      },
      Ne = Me.i.map((ee => fe[ee])),
      Pe = Ne.map((ee => {
        let [Qe, je, le] = ee;
        return Re.z.findIndex((ee => {
          let [Me, ae, Re] = ee;
          return Me === Qe && ae === je && Re === le
        }))
      }));

    function me(ee) {
      let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "water";
      const je = le.l[ee],
        Me = null === je || void 0 === je ? void 0 : je.meta.rootName,
        ie = Ae[Qe];
      if (!Me || !ie.roots.has(Me)) return null;
      if ((0, ae.k)(Me)) return (0, Re.P)(je.name) === Qe ? Ye : null;
      if (Me === Re.p) return re;
      if (Me === Ke) return je.name.endsWith("|Water") ? oe : null;
      const [we, fe] = ne.c[(je.meta.rot || 1) - 1];
      return (0, Re.Q)(ie.makers.has(Me) ? "maker" : "user", [-we, 0, -fe])
    }

    function pe(ee, Qe, je, Me) {
      let ae = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "water";
      const {
        makers: ne
      } = Ae[ae];
      return Ne.some(((re, oe) => {
        var Ke, ie;
        let [Ae, we, fe] = re;
        const Ne = ee(Qe + Ae, je + we, Me + fe),
          pe = me(Ne, ae);
        return null !== pe && ne.has(null !== (Ke = null === (ie = le.l[Ne]) || void 0 === ie ? void 0 : ie.meta.rootName) && void 0 !== Ke ? Ke : "") && !(0, Re.U)(Ye, pe, Pe[oe])
      }))
    }

    function ce(ee) {
      const Qe = le.l[ee];
      return Qe ? (0, Re.P)(Qe.name) : null
    }
    let ve = null;

    function Se(ee) {
      if (!ve) {
        ve = new Map;
        for (const ee of ["water", "cryo"])
          for (let Qe = 0; Qe < 64; Qe++)
            for (const je of [!1, !0]) ve.set((0, ae.l)(ee, Qe, je), {
              HA: ee,
              mask: Qe,
              full: je
            })
      }
      return ve.get(ee)
    }
    const he = new Map(Array.from({
      length: ae.j + 1
    }, ((ee, Qe) => [(0, ae.o)(Qe), Qe])));

    function Ge(ee, Qe, je, Me, ae, Re) {
      return Ne.some(((ne, Ye) => {
        var re, oe, Ke;
        let [ie, Ae, we] = ne;
        if (0 === (Re >> Ye & 1)) return !1;
        const fe = null !== (re = null === (oe = le.l[ee(Qe + ie, je + Ae, Me + we)]) || void 0 === oe ? void 0 : oe.name) && void 0 !== re ? re : "",
          Ne = Se(fe);
        return Ne ? Ne.HA === ae && Ne.full : (null !== (Ke = function(ee) {
          var Qe;
          return null !== (Qe = he.get(ee)) && void 0 !== Qe ? Qe : null
        }(fe)) && void 0 !== Ke ? Ke : 0) > 0
      }))
    }
    class Fe {
      constructor() {
        this.reshapeOffsets = Ne
      }
      handles(ee) {
        return null !== ce(ee)
      }
      affects(ee) {
        var Qe, je;
        return we.has(null !== (Qe = null === (je = le.l[ee]) || void 0 === je ? void 0 : je.meta.rootName) && void 0 !== Qe ? Qe : "")
      }
      placedBy(ee) {
        var Qe;
        return (null === (Qe = le.l[ee]) || void 0 === Qe ? void 0 : Qe.meta.rootName) === ae.e ? ae.i : null
      }
      shape(ee, Qe, je, Me, ne, re) {
        var oe, Ke, ie;
        const Ae = null !== (oe = null === (Ke = le.l[ne]) || void 0 === Ke ? void 0 : Ke.name) && void 0 !== oe ? oe : "",
          we = re || Ae !== ae.i ? null !== (ie = (0, Re.P)(Ae)) && void 0 !== ie ? ie : "water" : function(ee, Qe, je, le) {
            return Ne.some(((Me, ae) => {
              let [ne, re, oe] = Me;
              const Ke = me(ee(Qe + ne, je + re, le + oe), "cryo");
              return null !== Ke && "port" !== Ke.kind && (0, Re.U)(Ye, Ke, Pe[ae])
            })) ? "cryo" : "water"
          }(ee, Qe, je, Me),
          fe = function(ee, Qe, je, le) {
            let Me = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "water",
              ae = 0;
            return Ne.forEach(((ne, re) => {
              let [oe, Ke, ie] = ne;
              const Ae = me(ee(Qe + oe, je + Ke, le + ie), Me);
              Ae && (0, Re.U)(Ye, Ae, Pe[re]) && (ae |= 1 << re)
            })), ae
          }(ee, Qe, je, Me, we),
          pe = re ? function(ee) {
            var Qe;
            return !0 === (null === (Qe = Se(ee)) || void 0 === Qe ? void 0 : Qe.full)
          }(Ae) : Ge(ee, Qe, je, Me, we, fe);
        return (0, le.p)((0, ae.l)(we, fe, pe))
      }
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);