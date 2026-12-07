export const id = 12;
export const ids = [12];
export const modules = {
  40172: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => kb,
      e: () => ab,
      g: () => Xb,
      k: () => Nb,
      n: () => wb,
      r: () => lb,
      u: () => ib
    });
    var Yb = Qb(36801),
      Vb = Qb(3852),
      Hb = Qb(3861),
      Sb = Qb(10909),
      rb = Qb(1804),
      fb = Qb(39712),
      mb = Qb(73),
      Ab = Qb(90),
      Fb = Qb(1569);

    function wb() {
      var bb;
      return (0, rb.h)(Vb.h, (0, Vb.x)()), (0, Fb.jsx)(Fb.Fragment, {
        children: null === (bb = (0, Vb.x)()) || void 0 === bb ? void 0 : bb.content
      })
    }

    function Xb(bb) {
      var Lb;
      let {
        show: Qb
      } = bb;
      (0, rb.h)(Vb.h, (0, Vb.x)());
      const fb = null === (Lb = (0, Vb.x)()) || void 0 === Lb ? void 0 : Lb.menu;
      return (0, mb.useEffect)((() => {
        var bb;
        Qb || (null === fb || void 0 === fb || null === (bb = fb.onClose) || void 0 === bb || bb.call(fb), (0, Hb.p)())
      }), [Qb, fb]), (0, mb.useEffect)((() => Qb ? (0, Sb.g)(Hb.y, Hb.h) : void 0), [Qb]), (0, Fb.jsx)(Yb.d, {
        showing: Qb,
        globallyUniqueKey: "clientGameMenu",
        children: null === fb || void 0 === fb ? void 0 : fb.content
      })
    }
    const Gb = new Map;

    function Tb(bb) {
      let Lb = Gb.get(bb);
      return Lb || (Lb = new fb.d, Gb.set(bb, Lb)), Lb
    }

    function kb(bb) {
      let {
        placement: Lb = "bottom"
      } = bb;
      const Qb = (0, mb.useRef)(null);
      return (0, mb.useLayoutEffect)((() => Tb(Lb).claim(Qb.current)), [Lb]), (0, Fb.jsx)("div", {
        ref: Qb,
        id: `clientGameHud-${Lb}`,
        style: {
          display: "contents"
        }
      })
    }

    function ib(bb) {
      return (0, fb.f)(Tb(bb))
    }

    function ab(bb) {
      let {
        children: Lb,
        placement: Qb = "bottom"
      } = bb;
      const Yb = ib(Qb);
      return Yb ? (0, Ab.createPortal)(Lb, Yb) : null
    }
    const lb = new fb.d;

    function Nb() {
      const bb = (0, fb.f)(lb);
      return (0, Fb.jsx)("div", {
        className: "ClientGameTopCentre",
        style: null === bb ? void 0 : {
          "--top-hud-floor": `${bb}px`
        },
        children: (0, Fb.jsx)(kb, {
          placement: "topCentre"
        })
      })
    }
  },
  36801: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => Hb
    });
    var Yb = Qb(6108),
      Vb = Qb(6116);

    function Hb(bb) {
      let {
        children: Lb,
        showing: Qb,
        globallyUniqueKey: Hb,
        alwaysMountChildren: Sb = !1,
        doGameplayStartStopOnShow: rb = !0,
        keepsMovement: fb = !1
      } = bb;
      return (0, Vb.c)(!0, Qb, Hb, fb), (0, Yb.b)(rb, Qb), Qb || Sb ? Lb : null
    }
  },
  10909: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => Hb,
      g: () => Vb
    });
    let Yb = null;
    const Vb = function(bb) {
        const Lb = {
          cycle: bb,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return Yb = Lb, () => {
          Yb === Lb && (Yb = null)
        }
      },
      Hb = () => {
        var bb;
        return null !== (bb = Yb) && void 0 !== bb && bb.canCycle() ? Yb.cycle : null
      }
  },
  40327: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => Vb,
      f: () => Hb
    });
    const Yb = new Map;

    function Vb(bb) {
      var Lb;
      return null === bb ? null : null !== (Lb = Yb.get(bb)) && void 0 !== Lb ? Lb : null
    }

    function Hb(bb, Lb) {
      return Yb.set(bb, Lb), () => {
        Yb.get(bb) === Lb && Yb.delete(bb)
      }
    }
  },
  42114: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => Sb
    });
    var Yb = Qb(42123);
    const Vb = [0, 0, 0];
    class Hb {
      constructor(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Vb;
        this.pool = bb, this.origin = Lb, this.count = 0, this.free = []
      }
      take() {
        var bb;
        const Lb = null !== (bb = this.free.pop()) && void 0 !== bb ? bb : this.count++;
        return Lb >= this.pool.capacity && this.pool.grow(Math.max(2 * this.pool.capacity, Lb + 1)), this.hide(Lb), Lb
      }
      release(bb) {
        this.hide(bb), this.free.push(bb)
      }
      write(bb, Lb, Qb, Vb) {
        const {
          records: Hb
        } = this.pool, {
          origin: Sb
        } = this, rb = bb * Yb.e;
        Hb[rb] = Lb - Sb[0], Hb[rb + 1] = Qb - Sb[1], Hb[rb + 2] = Vb - Sb[2], Hb[rb + Yb.i] = 0, this.pool.markDirty(bb)
      }
      hide(bb) {
        this.pool.records[bb * Yb.e + Yb.i] = 1, this.pool.markDirty(bb)
      }
      commit() {
        this.pool.commit(this.count)
      }
      dispose() {
        this.pool.dispose()
      }
    }
    class Sb {
      constructor(bb, Lb, Qb) {
        this.api = bb, this.model = Lb, this.initialCapacity = Qb, this.kinds = new Map, this.origin = [0, 0, 0]
      }
      kindOf(bb) {
        let Lb = this.kinds.get(bb);
        if (void 0 === Lb) {
          const Qb = this.api.createInstancePool({
            ...this.model,
            item: bb
          }, this.initialCapacity);
          null === Qb || void 0 === Qb || Qb.setOrigin(this.origin[0], this.origin[1], this.origin[2]), Lb = Qb && new Hb(Qb, this.origin), this.kinds.set(bb, Lb)
        }
        return Lb
      }
      follow(bb) {
        const {
          origin: Lb
        } = this;
        if (Math.abs(bb[0] - Lb[0]) <= 512 && Math.abs(bb[1] - Lb[1]) <= 512 && Math.abs(bb[2] - Lb[2]) <= 512) return !1;
        Lb[0] = Math.floor(bb[0]), Lb[1] = Math.floor(bb[1]), Lb[2] = Math.floor(bb[2]);
        for (const Qb of this.kinds.values()) null === Qb || void 0 === Qb || Qb.pool.setOrigin(Lb[0], Lb[1], Lb[2]);
        return !0
      }
      commit() {
        for (const bb of this.kinds.values()) null === bb || void 0 === bb || bb.commit()
      }
      dispose() {
        for (const bb of this.kinds.values()) null === bb || void 0 === bb || bb.dispose();
        this.kinds.clear()
      }
    }
  },
  39712: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => Vb,
      f: () => Hb
    });
    var Yb = Qb(73);
    class Vb {
      constructor() {
        this.value = null, this.listeners = new Set
      }
      set(bb) {
        if (bb !== this.value) {
          this.value = bb;
          for (const bb of this.listeners) bb()
        }
      }
      claim(bb) {
        return this.set(bb), () => {
          this.value === bb && this.set(null)
        }
      }
      get() {
        return this.value
      }
      subscribe(bb) {
        return this.listeners.add(bb), () => {
          this.listeners.delete(bb)
        }
      }
    }

    function Hb(bb) {
      const [Lb, Qb] = (0, Yb.useState)((() => bb.get()));
      return (0, Yb.useEffect)((() => (Qb(bb.get()), bb.subscribe((() => {
        Qb(bb.get())
      })))), [bb]), Lb
    }
  },
  42060: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => Hb,
      e: () => Gb
    });
    var Yb = Qb(901),
      Vb = Qb(41237);
    const Hb = 1.2,
      Sb = {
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
        MS: .5,
        eHb: !1
      },
      rb = {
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
        MS: .5,
        eHb: !1
      },
      fb = {
        physicsBodyDimensions: {
          width: Yb.f.wi,
          height: Yb.f.Xi
        },
        hitBoxDimensions: {
          width: Yb.f.wi + .4,
          height: Yb.f.Xi + .6
        },
        eyeHeight: Yb.f.Xi * Yb.f.playerEyeToHeightRatio,
        rideHeight: Yb.f.Xi - .3,
        MS: .5,
        eHb: !1
      },
      mb = {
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
        MS: .5,
        eHb: !1
      },
      Ab = {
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
        MS: .5,
        eHb: !1
      },
      Fb = {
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
        MS: .5,
        eHb: !1
      },
      wb = {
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
        MS: .5,
        eHb: !1
      },
      Xb = {
        Player: {
          defaultName: "Player",
          physicsBodyDimensions: {
            width: Yb.f.wi,
            height: Yb.f.Xi
          },
          hitBoxDimensions: {
            width: Yb.f.wi + .4,
            height: Yb.f.Xi + .6
          },
          eyeHeight: Yb.f.Xi * Yb.f.playerEyeToHeightRatio,
          rideHeight: Yb.f.Xi - .1,
          MS: Vb.c.MS,
          eHb: !0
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
          MS: .5,
          eHb: !1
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
          MS: .5,
          eHb: !1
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
          MS: .5,
          eHb: !1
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
          MS: .5,
          eHb: !1
        },
        Camel: {
          modelScale: Hb,
          physicsBodyDimensions: {
            width: .5 * Hb,
            height: 2.1 * Hb
          },
          hitBoxDimensions: {
            width: 1.6 * Hb,
            height: 2.3 * Hb
          },
          eyeHeight: 2.1 * Hb,
          rideHeight: 1.5 * Hb,
          MS: .5,
          eHb: !1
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
          MS: .5,
          eHb: !1
        },
        "Cave Golem": Sb,
        "Draugr Zombie": {
          ...fb,
          defaultPose: "zombie"
        },
        "Draugr Skeleton": fb,
        "Frost Golem": Sb,
        "Frost Zombie": {
          ...fb,
          defaultPose: "zombie"
        },
        "Frost Skeleton": fb,
        "Draugr Knight": {
          physicsBodyDimensions: {
            width: Yb.f.wi,
            height: Yb.f.Xi
          },
          hitBoxDimensions: {
            width: Yb.f.wi + .4,
            height: 2.8
          },
          eyeHeight: 1.9,
          rideHeight: 1.8,
          MS: .5,
          eHb: !1
        },
        Wolf: mb,
        Bear: Ab,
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
          MS: .5,
          eHb: !1
        },
        Stag: Fb,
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
          MS: .5,
          eHb: !1
        },
        Gorilla: wb,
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
          MS: .5,
          eHb: !1
        },
        "Draugr Huntress": fb,
        "Magma Golem": Sb,
        "Spirit Golem": Sb,
        "Spirit Wolf": mb,
        "Spirit Bear": Ab,
        "Spirit Stag": Fb,
        "Spirit Gorilla": wb,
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
          MS: .5,
          eHb: !1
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
          MS: .5,
          eHb: !1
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
          MS: .5,
          eHb: !1
        },
        NPC: {
          physicsBodyDimensions: {
            width: Yb.f.wi,
            height: Yb.f.Xi
          },
          hitBoxDimensions: {
            width: Yb.f.wi + .4,
            height: Yb.f.Xi + .6
          },
          eyeHeight: Yb.f.Xi * Yb.f.playerEyeToHeightRatio,
          rideHeight: Yb.f.Xi - .1,
          MS: .5,
          eHb: !1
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
          MS: .5,
          eHb: !1
        },
        "Bobino Musculino": {
          physicsBodyDimensions: {
            width: Yb.f.wi,
            height: Yb.f.Xi
          },
          hitBoxDimensions: {
            width: Yb.f.wi + .4,
            height: Yb.f.Xi + .6
          },
          eyeHeight: Yb.f.Xi * Yb.f.playerEyeToHeightRatio,
          rideHeight: Yb.f.Xi - .1,
          MS: .5,
          eHb: !1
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
          MS: .5,
          eHb: !1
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
          MS: .5,
          eHb: !1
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
          MS: .5,
          eHb: !1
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
          MS: .5,
          eHb: !1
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
          MS: .5,
          eHb: !1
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
          MS: .5,
          eHb: !1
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
          MS: .5,
          eHb: !1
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
          MS: .5,
          eHb: !1
        },
        Zombie: {
          ...fb,
          defaultPose: "zombie"
        },
        Skeleton: fb,
        Mummy: {
          ...fb,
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
          MS: .5,
          eHb: !1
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
          MS: .5,
          eHb: !1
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
          MS: .5,
          eHb: !1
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
          MS: .5,
          eHb: !1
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
          MS: .5,
          eHb: !1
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
          MS: .5,
          eHb: !1
        },
        "Iron Guardian": rb,
        "Gold Guardian": rb,
        "Diamond Guardian": rb,
        "Moonstone Guardian": rb,
        "Iron Goofy Golem": rb,
        "Gold Goofy Golem": rb,
        "Diamond Goofy Golem": rb,
        "Moonstone Goofy Golem": rb,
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
          MS: .5,
          eHb: !1
        }
      };

    function Gb(bb) {
      return Xb[bb]
    }
  },
  42004: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      B: () => xb,
      C: () => zb,
      F: () => sb,
      H: () => Nb,
      L: () => wb,
      M: () => Tb,
      O: () => ib,
      Q: () => Vb,
      c: () => Ab,
      g: () => fb,
      h: () => lb,
      l: () => mb,
      p: () => rb,
      s: () => Sb,
      t: () => Hb,
      x: () => Xb
    });
    var Yb = Qb(11571);

    function Vb(bb) {
      return Math.floor(bb).toLocaleString("en-US")
    }
    const Hb = 2e3,
      Sb = .005,
      rb = .001,
      fb = 2,
      mb = "Fluid Tank",
      Ab = "Coolant Mixer",
      Fb = 144;

    function wb(bb) {
      const Lb = bb.split("|")[0];
      return (0, Yb.k)(Lb) ? Lb === Yb.e ? "cryo" : "water" : null
    }
    const Xb = [
        [1, 0, 0],
        [-1, 0, 0],
        [0, 1, 0],
        [0, -1, 0],
        [0, 0, 1],
        [0, 0, -1]
      ],
      Gb = 63;

    function Tb(bb) {
      let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      const Qb = Lb ? function(bb, Lb, Qb) {
        const Yb = Xb.findIndex((Yb => {
          let [Vb, Hb, Sb] = Yb;
          return Vb === bb && Hb === Lb && Sb === Qb
        }));
        return Yb < 0 ? 0 : 1 << Yb
      }(Lb[0], Lb[1], Lb[2]) : 0;
      return "maker" === bb ? {
        kind: bb,
        faces: Qb
      } : "user" === bb ? {
        kind: bb,
        faces: Gb & ~Qb
      } : {
        kind: bb,
        faces: Gb
      }
    }

    function kb(bb) {
      return "pipe" === bb || "tank" === bb || "maker" === bb
    }

    function ib(bb, Lb, Qb) {
      return 0 !== (bb.faces & 1 << Qb) && 0 !== (Lb.faces & 1 << (1 ^ Qb)) && (kb(bb.kind) || kb(Lb.kind))
    }
    const ab = (bb, Lb, Qb, Yb) => ({
        input: bb,
        inputAmount: Yb,
        output: Lb,
        outputAmount: Qb
      }),
      lb = {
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
          recipes: [ab("Uranium Grit", "Uranium Pellet", 1, 12), ab("Spent Pellet", "Plutonium Pellet", 1, 4)],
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
          recipes: [ab("Biomass", "", 0, 1)],
          powerPerOp: 720,
          waterPerOp: 144,
          cryoMade: Fb,
          couplable: !0,
          couplerSlot: 1
        }
      };

    function Nb(bb, Lb) {
      return 1e3 * (null !== Lb && void 0 !== Lb ? Lb : 0) / bb.opMs
    }

    function sb(bb) {
      let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      const Qb = Nb(lb["Coolant Mixer"], Fb) * Lb;
      return bb <= 0 ? 0 : Math.ceil(bb / Qb - 1e-9)
    }
    const xb = "baf2Water",
      zb = "baf2WaterRequest"
  },
  40584: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => Yb
    });
    const Yb = {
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
  41995: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => gb,
      h: () => Nb,
      k: () => lb
    });
    var Yb = Qb(11506),
      Vb = Qb(11521),
      Hb = Qb(11571),
      Sb = Qb(42004),
      rb = Qb(11568);
    const fb = (0, Sb.M)("pipe"),
      mb = (0, Sb.M)("tank"),
      Ab = (0, Sb.M)("port"),
      Fb = "Reactor Port";

    function wb(bb, Lb, Qb) {
      const Yb = new Set([Hb.h, Hb.e, Fb, ...Lb, ...Qb, ...bb ? [Sb.l] : []]);
      return {
        makers: new Set(Lb),
        roots: Yb
      }
    }
    const Xb = {
        water: wb(!0, ["Condenser"], ["Centrifuge", "Synthesizer", Sb.c]),
        cryo: wb(!1, [Sb.c], [])
      },
      Gb = new Set([...Xb.water.roots, ...Xb.cryo.roots]),
      Tb = {
        nx: [-1, 0, 0],
        ny: [0, -1, 0],
        nz: [0, 0, -1],
        px: [1, 0, 0],
        py: [0, 1, 0],
        pz: [0, 0, 1]
      },
      kb = Vb.f.map((bb => Tb[bb])),
      ib = kb.map((bb => {
        let [Lb, Qb, Yb] = bb;
        return Sb.x.findIndex((bb => {
          let [Vb, Hb, Sb] = bb;
          return Vb === Lb && Hb === Qb && Sb === Yb
        }))
      }));

    function ab(bb) {
      let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "water";
      const Qb = Yb.f[bb],
        Vb = null === Qb || void 0 === Qb ? void 0 : Qb.meta.rootName,
        wb = Xb[Lb];
      if (!Vb || !wb.roots.has(Vb)) return null;
      if ((0, Hb.k)(Vb)) return (0, Sb.L)(Qb.name) === Lb ? fb : null;
      if (Vb === Sb.l) return mb;
      if (Vb === Fb) return Qb.name.endsWith("|Water") ? Ab : null;
      const [Gb, Tb] = rb.f[(Qb.meta.rot || 1) - 1];
      return (0, Sb.M)(wb.makers.has(Vb) ? "maker" : "user", [-Gb, 0, -Tb])
    }

    function lb(bb, Lb, Qb, Vb) {
      let Hb = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "water";
      const {
        makers: rb
      } = Xb[Hb];
      return kb.some(((mb, Ab) => {
        var Fb, wb;
        let [Xb, Gb, Tb] = mb;
        const kb = bb(Lb + Xb, Qb + Gb, Vb + Tb),
          lb = ab(kb, Hb);
        return null !== lb && rb.has(null !== (Fb = null === (wb = Yb.f[kb]) || void 0 === wb ? void 0 : wb.meta.rootName) && void 0 !== Fb ? Fb : "") && !(0, Sb.O)(fb, lb, ib[Ab])
      }))
    }

    function Nb(bb) {
      const Lb = Yb.f[bb];
      return Lb ? (0, Sb.L)(Lb.name) : null
    }
    let sb = null;

    function xb(bb) {
      if (!sb) {
        sb = new Map;
        for (const bb of ["water", "cryo"])
          for (let Lb = 0; Lb < 64; Lb++)
            for (const Qb of [!1, !0]) sb.set((0, Hb.n)(bb, Lb, Qb), {
              lX: bb,
              mask: Lb,
              full: Qb
            })
      }
      return sb.get(bb)
    }
    const zb = new Map(Array.from({
      length: Hb.i + 1
    }, ((bb, Lb) => [(0, Hb.p)(Lb), Lb])));

    function Pb(bb, Lb, Qb, Vb, Hb, Sb) {
      return kb.some(((rb, fb) => {
        var mb, Ab, Fb;
        let [wb, Xb, Gb] = rb;
        if (0 === (Sb >> fb & 1)) return !1;
        const Tb = null !== (mb = null === (Ab = Yb.f[bb(Lb + wb, Qb + Xb, Vb + Gb)]) || void 0 === Ab ? void 0 : Ab.name) && void 0 !== mb ? mb : "",
          kb = xb(Tb);
        return kb ? kb.lX === Hb && kb.full : (null !== (Fb = function(bb) {
          var Lb;
          return null !== (Lb = zb.get(bb)) && void 0 !== Lb ? Lb : null
        }(Tb)) && void 0 !== Fb ? Fb : 0) > 0
      }))
    }
    class gb {
      constructor() {
        this.reshapeOffsets = kb
      }
      handles(bb) {
        return null !== Nb(bb)
      }
      affects(bb) {
        var Lb, Qb;
        return Gb.has(null !== (Lb = null === (Qb = Yb.f[bb]) || void 0 === Qb ? void 0 : Qb.meta.rootName) && void 0 !== Lb ? Lb : "")
      }
      placedBy(bb) {
        var Lb;
        return (null === (Lb = Yb.f[bb]) || void 0 === Lb ? void 0 : Lb.meta.rootName) === Hb.e ? Hb.h : null
      }
      shape(bb, Lb, Qb, Vb, rb, mb) {
        var Ab, Fb, wb;
        const Xb = null !== (Ab = null === (Fb = Yb.f[rb]) || void 0 === Fb ? void 0 : Fb.name) && void 0 !== Ab ? Ab : "",
          Gb = mb || Xb !== Hb.h ? null !== (wb = (0, Sb.L)(Xb)) && void 0 !== wb ? wb : "water" : function(bb, Lb, Qb, Yb) {
            return kb.some(((Vb, Hb) => {
              let [rb, mb, Ab] = Vb;
              const Fb = ab(bb(Lb + rb, Qb + mb, Yb + Ab), "cryo");
              return null !== Fb && "port" !== Fb.kind && (0, Sb.O)(fb, Fb, ib[Hb])
            })) ? "cryo" : "water"
          }(bb, Lb, Qb, Vb),
          Tb = function(bb, Lb, Qb, Yb) {
            let Vb = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "water",
              Hb = 0;
            return kb.forEach(((rb, mb) => {
              let [Ab, Fb, wb] = rb;
              const Xb = ab(bb(Lb + Ab, Qb + Fb, Yb + wb), Vb);
              Xb && (0, Sb.O)(fb, Xb, ib[mb]) && (Hb |= 1 << mb)
            })), Hb
          }(bb, Lb, Qb, Vb, Gb),
          lb = mb ? function(bb) {
            var Lb;
            return !0 === (null === (Lb = xb(bb)) || void 0 === Lb ? void 0 : Lb.full)
          }(Xb) : Pb(bb, Lb, Qb, Vb, Gb, Tb);
        return (0, Yb.j)((0, Hb.n)(Gb, Tb, lb))
      }
    }
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);