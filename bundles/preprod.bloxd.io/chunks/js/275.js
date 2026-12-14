export const id = 275;
export const ids = [275];
export const modules = {
  41209: (pp, op, gp) => {
    gp.d(op, {
      e: () => zp
    });
    var Zp = gp(64),
      Tp = gp(5545);

    function zp(pp, op, gp) {
      const zp = (0, Zp.useRef)(null),
        {
          width: Op,
          height: Dp
        } = (0, Tp.c)(pp);
      (0, Zp.useEffect)((() => {
        const gp = op(pp.current);
        return zp.current = gp, () => {
          gp.close(), zp.current = null
        }
      }), [pp, op]), (0, Zp.useEffect)((() => {
        Op <= 0 || Dp <= 0 || zp.current.resize(Op, Dp)
      }), [Op, Dp]), (0, Zp.useEffect)((() => {
        zp.current.show(gp)
      }), [gp])
    }
  },
  41184: (pp, op, gp) => {
    gp.d(op, {
      c: () => bp,
      e: () => lp,
      i: () => ap
    });
    var Zp = gp(41198),
      Tp = gp(41189);

    function zp(pp, op) {
      let [gp, Zp, Tp] = pp;
      return [0, .5, 1].map((pp => ({
        timeFraction: pp,
        rotation: {
          oO: "catmull-rom-spline",
          point: [gp, Zp, Tp + (.5 === pp ? op : 0)]
        }
      })))
    }

    function Op(pp, op, gp) {
      return {
        ez: 3200,
        loop: !0,
        Kz: {
          Root: {
            timeline: [0, .5, 1].map((pp => ({
              timeFraction: pp,
              position: {
                oO: "catmull-rom-spline",
                point: [0, .5 === pp ? .18 : 0, 0]
              }
            })))
          },
          HeadMesh: {
            timeline: [0, .25, .75, 1].map((pp => ({
              timeFraction: pp,
              rotation: {
                oO: "catmull-rom-spline",
                point: [0, .25 === pp ? .12 : .75 === pp ? -.12 : 0, 0]
              }
            })))
          },
          ArmLeftMesh: {
            timeline: zp(pp, gp)
          },
          ArmRightMesh: {
            timeline: zp(op, -gp)
          }
        }
      }
    }
    const Dp = Op([0, 0, 0], [0, 0, 0], .07),
      ap = (0, Tp.d)((0, Zp.h)(Dp), "mobIdle"),
      Bp = Op([-.2 * Math.PI, -.15 * Math.PI, 0], [-.1 * Math.PI, .18 * Math.PI, 0], .02),
      Ip = Op([-.4 * Math.PI, -.15 * Math.PI, 0], [-.3 * Math.PI, .18 * Math.PI, 0], .02),
      lp = (0, Tp.d)((0, Zp.h)(Bp), "gunReady"),
      bp = (0, Tp.d)((0, Zp.h)(Ip), "gunAimed")
  },
  38399: (pp, op, gp) => {
    gp.d(op, {
      c: () => zp
    });
    const Zp = {
        yaw: .61 * Math.PI,
        pitch: Math.PI / 2.05,
        radius: 30,
        target: [0, 0, 0]
      },
      Tp = {
        ...Zp,
        radius: 33,
        target: [0, 3.9, 0]
      },
      zp = {
        player: Zp,
        store: Tp,
        showcase: {
          ...Tp,
          target: [0, 1.9, 0]
        }
      }
  },
  41189: (pp, op, gp) => {
    gp.d(op, {
      d: () => Tp,
      h: () => zp
    });
    const Zp = new WeakMap;

    function Tp(pp, op) {
      return Zp.set(pp, op), pp
    }

    function zp(pp) {
      var op;
      return null !== (op = Zp.get(pp)) && void 0 !== op ? op : null
    }
  },
  38390: (pp, op, gp) => {
    gp.d(op, {
      d: () => zp,
      f: () => Bp
    });
    var Zp = gp(2073),
      Tp = gp(38399);

    function zp(pp) {
      var op;
      return {
        ...Tp.c.store,
        yaw: Tp.c.store.yaw + (null !== (op = Zp.d[pp].previewYaw) && void 0 !== op ? op : 0)
      }
    }

    function Op(pp, op) {
      pp instanceof Promise ? pp.then(op).catch((pp => {
        console.error("Couldn't open the preview", pp)
      })) : op(pp)
    }
    class Dp {
      constructor(pp) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, Op(pp, (pp => {
          this.closed ? pp.close() : (this.opened = pp, null !== this.size && pp.resize(this.size.width, this.size.height), null !== this.view && pp.show(this.view))
        }))
      }
      show(pp) {
        var op;
        this.view = pp, null === (op = this.opened) || void 0 === op || op.show(pp)
      }
      resize(pp, op) {
        var gp;
        this.size = {
          width: pp,
          height: op
        }, null === (gp = this.opened) || void 0 === gp || gp.resize(pp, op)
      }
      close() {
        var pp;
        this.closed = !0, null === (pp = this.opened) || void 0 === pp || pp.close(), this.opened = null
      }
    }
    class ap {
      constructor(pp) {
        this.ready = void 0, this.opened = null, this.size = null, this.cosmetics = new Map, this.armour = null, this.parked = !1, this.still = !1, this.closed = !1, this.ready = Promise.resolve(pp).then((pp => pp.ready)), Op(pp, (pp => {
          if (this.closed) pp.close();
          else {
            this.opened = pp, null !== this.size && pp.resize(...this.size);
            for (const [op, gp] of this.cosmetics) pp.setCosmetic(op, gp);
            null !== this.armour && pp.setArmour(this.armour), this.still && pp.setStill(!0), this.parked && pp.setParked(!0)
          }
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var pp, op;
        return null !== (pp = null === (op = this.opened) || void 0 === op ? void 0 : op.isReady()) && void 0 !== pp && pp
      }
      setCosmetic(pp, op) {
        var gp;
        this.cosmetics.set(pp, op), null === (gp = this.opened) || void 0 === gp || gp.setCosmetic(pp, op)
      }
      setNametag(pp) {
        var op;
        null === (op = this.opened) || void 0 === op || op.setNametag(pp)
      }
      playEmote(pp) {
        var op;
        null === (op = this.opened) || void 0 === op || op.playEmote(pp)
      }
      setArmour(pp) {
        var op;
        this.armour = pp, null === (op = this.opened) || void 0 === op || op.setArmour(pp)
      }
      setParked(pp) {
        var op;
        this.parked = pp, null === (op = this.opened) || void 0 === op || op.setParked(pp)
      }
      setStill(pp) {
        var op;
        this.still = pp, null === (op = this.opened) || void 0 === op || op.setStill(pp)
      }
      setOrbit(pp) {
        var op;
        null === (op = this.opened) || void 0 === op || op.setOrbit(pp)
      }
      resetCamera() {
        var pp;
        null === (pp = this.opened) || void 0 === pp || pp.resetCamera()
      }
      setZoom(pp) {
        var op;
        null === (op = this.opened) || void 0 === op || op.setZoom(pp)
      }
      async untilDrawn(pp) {
        var op;
        await this.ready, await (null === (op = this.opened) || void 0 === op ? void 0 : op.untilDrawn(pp))
      }
      resize() {
        for (var pp, op = arguments.length, gp = new Array(op), Zp = 0; Zp < op; Zp++) gp[Zp] = arguments[Zp];
        this.size = gp, null === (pp = this.opened) || void 0 === pp || pp.resize(...gp)
      }
      close() {
        var pp;
        this.closed = !0, null === (pp = this.opened) || void 0 === pp || pp.close(), this.opened = null
      }
    }
    const Bp = new class {
      constructor() {
        this.host = null, this.makeDefault = null
      }
      setHost(pp) {
        this.host = pp
      }
      setDefaultHost(pp) {
        this.makeDefault = pp
      }
      current() {
        if (null === this.host) {
          if (null === this.makeDefault) throw new Error("no preview host");
          this.host = this.makeDefault()
        }
        return this.host
      }
      openMob(pp) {
        return new Dp(this.current().openMob(pp))
      }
      openPet(pp) {
        return new Dp(this.current().openPet(pp))
      }
      openMobLineup(pp) {
        return new Dp(this.current().openMobLineup(pp))
      }
      client() {
        return this.current().client
      }
      sharesCharacter() {
        return !0 === this.current().sharesCharacter
      }
      openCharacter(pp, op) {
        return new ap(this.current().openCharacter(pp, op))
      }
    }
  },
  38382: (pp, op, gp) => {
    gp.d(op, {
      c: () => Zp.d,
      f: () => Op,
      j: () => Zp.f
    });
    var Zp = gp(38390);
    class Tp {
      constructor(pp) {
        this.load = pp, this.loaded = null, this.loading = null
      }
      run(pp) {
        return null !== this.loaded ? pp(this.loaded) : (this.loading ??= this.load().then((pp => (this.loaded = pp, pp)), (pp => {
          throw this.loading = null, pp
        })), this.loading.then(pp))
      }
    }
    class zp {
      constructor() {
        this.client = "js", this.sharesCharacter = !0, this.mobScene = new Tp((() => Promise.all([gp.e(132), gp.e(97), gp.e(98), gp.e(101), gp.e(100), gp.e(102), gp.e(99), gp.e(344), gp.e(320), gp.e(319), gp.e(104), gp.e(241), gp.e(130), gp.e(308), gp.e(247), gp.e(155), gp.e(208), gp.e(103), gp.e(343), gp.e(121), gp.e(298)]).then((() => gp(43549))))), this.characterScene = new Tp((() => Promise.all([gp.e(132), gp.e(97), gp.e(98), gp.e(101), gp.e(100), gp.e(102), gp.e(99), gp.e(199), gp.e(344), gp.e(320), gp.e(319), gp.e(104), gp.e(241), gp.e(273), gp.e(130), gp.e(308), gp.e(125), gp.e(247), gp.e(155), gp.e(208), gp.e(103), gp.e(343), gp.e(121), gp.e(206)]).then((() => gp(44543)))))
      }
      openMob(pp) {
        return this.mobScene.run((op => op.openMobPreview(pp)))
      }
      openPet(pp) {
        return this.mobScene.run((op => op.openPetPreview(pp)))
      }
      openMobLineup(pp) {
        return this.mobScene.run((op => op.openMobLineupPreview(pp)))
      }
      openCharacter(pp, op) {
        return this.characterScene.run((gp => gp.openCharacterPreview(pp, op)))
      }
    }

    function Op(pp) {
      return Zp.f.openMobLineup(pp)
    }
    Zp.f.setDefaultHost((() => new zp))
  },
  67830: (pp, op, gp) => {
    gp.r(op), gp.d(op, {
      FrontlineMvpLineup: () => Ip
    });
    var Zp = gp(64),
      Tp = gp(1396),
      zp = gp.n(Tp),
      Op = gp(38382),
      Dp = gp(41184),
      ap = gp(41209),
      Bp = gp(1620);
    const Ip = (0, Zp.memo)((function(pp) {
      let {
        players: op,
        className: gp
      } = pp;
      const Tp = (0, Zp.useRef)(null),
        Ip = (0, Zp.useMemo)((() => op.map((pp => {
          let {
            cosmetics: op,
            size: gp,
            heldGun: Zp
          } = pp;
          return {
            cosmetics: op,
            size: gp,
            Fy: Zp.name,
            animation: Zp.aimed ? Dp.c : Dp.e
          }
        }))), [op]),
        lp = function(pp) {
          const [op, gp] = (0, Zp.useState)([]);
          return (0, Zp.useEffect)((() => {
            gp(pp.map((() => !1)));
            const op = pp.map(((pp, op) => {
              let {
                showAfterMs: Zp
              } = pp;
              return window.setTimeout((() => {
                gp((pp => pp.map(((pp, gp) => pp || gp === op))))
              }), Zp)
            }));
            return () => {
              for (const pp of op) window.clearTimeout(pp)
            }
          }), [pp]), op
        }(op),
        bp = (0, Zp.useMemo)((() => ({
          figures: Ip,
          shown: lp
        })), [Ip, lp]);
      return (0, ap.e)(Tp, Op.f, bp), (0, Bp.jsx)("div", {
        className: zp()("MobPreview", gp),
        ref: Tp
      })
    }))
  }
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);