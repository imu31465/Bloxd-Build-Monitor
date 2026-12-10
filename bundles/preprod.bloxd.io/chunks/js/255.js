export const id = 255;
export const ids = [255];
export const modules = {
  40216: (rr, Wr, or) => {
    or.d(Wr, {
      d: () => Vr
    });
    var mr = or(68),
      xr = or(5164);

    function Vr(rr, Wr, or) {
      const Vr = (0, mr.useRef)(null),
        {
          width: Zr,
          height: dr
        } = (0, xr.d)(rr);
      (0, mr.useEffect)((() => {
        const or = Wr(rr.current);
        return Vr.current = or, () => {
          or.close(), Vr.current = null
        }
      }), [rr, Wr]), (0, mr.useEffect)((() => {
        Zr <= 0 || dr <= 0 || Vr.current.resize(Zr, dr)
      }), [Zr, dr]), (0, mr.useEffect)((() => {
        Vr.current.show(or)
      }), [or])
    }
  },
  40189: (rr, Wr, or) => {
    or.d(Wr, {
      e: () => Sr,
      g: () => nr,
      h: () => Rr
    });
    var mr = or(40200),
      xr = or(40192);

    function Vr(rr, Wr) {
      let [or, mr, xr] = rr;
      return [0, .5, 1].map((rr => ({
        timeFraction: rr,
        rotation: {
          EZ: "catmull-rom-spline",
          point: [or, mr, xr + (.5 === rr ? Wr : 0)]
        }
      })))
    }

    function Zr(rr, Wr, or) {
      return {
        RZ: 3200,
        loop: !0,
        XZ: {
          Root: {
            timeline: [0, .5, 1].map((rr => ({
              timeFraction: rr,
              position: {
                EZ: "catmull-rom-spline",
                point: [0, .5 === rr ? .18 : 0, 0]
              }
            })))
          },
          HeadMesh: {
            timeline: [0, .25, .75, 1].map((rr => ({
              timeFraction: rr,
              rotation: {
                EZ: "catmull-rom-spline",
                point: [0, .25 === rr ? .12 : .75 === rr ? -.12 : 0, 0]
              }
            })))
          },
          ArmLeftMesh: {
            timeline: Vr(rr, or)
          },
          ArmRightMesh: {
            timeline: Vr(Wr, -or)
          }
        }
      }
    }
    const dr = Zr([0, 0, 0], [0, 0, 0], .07),
      Rr = (0, xr.e)((0, mr.e)(dr), "mobIdle"),
      gr = Zr([-.2 * Math.PI, -.15 * Math.PI, 0], [-.1 * Math.PI, .18 * Math.PI, 0], .02),
      Xr = Zr([-.4 * Math.PI, -.15 * Math.PI, 0], [-.3 * Math.PI, .18 * Math.PI, 0], .02),
      nr = (0, xr.e)((0, mr.e)(gr), "gunReady"),
      Sr = (0, xr.e)((0, mr.e)(Xr), "gunAimed")
  },
  37486: (rr, Wr, or) => {
    or.d(Wr, {
      c: () => Vr
    });
    const mr = {
        yaw: .61 * Math.PI,
        pitch: Math.PI / 2.05,
        radius: 30,
        target: [0, 0, 0]
      },
      xr = {
        ...mr,
        radius: 33,
        target: [0, 3.9, 0]
      },
      Vr = {
        player: mr,
        store: xr,
        showcase: {
          ...xr,
          target: [0, 1.9, 0]
        }
      }
  },
  40192: (rr, Wr, or) => {
    or.d(Wr, {
      e: () => xr,
      f: () => Vr
    });
    const mr = new WeakMap;

    function xr(rr, Wr) {
      return mr.set(rr, Wr), rr
    }

    function Vr(rr) {
      var Wr;
      return null !== (Wr = mr.get(rr)) && void 0 !== Wr ? Wr : null
    }
  },
  37478: (rr, Wr, or) => {
    or.d(Wr, {
      c: () => Vr,
      d: () => gr
    });
    var mr = or(1856),
      xr = or(37486);

    function Vr(rr) {
      var Wr;
      return {
        ...xr.c.store,
        yaw: xr.c.store.yaw + (null !== (Wr = mr.b[rr].previewYaw) && void 0 !== Wr ? Wr : 0)
      }
    }

    function Zr(rr, Wr) {
      rr instanceof Promise ? rr.then(Wr).catch((rr => {
        console.error("Couldn't open the preview", rr)
      })) : Wr(rr)
    }
    class dr {
      constructor(rr) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, Zr(rr, (rr => {
          this.closed ? rr.close() : (this.opened = rr, null !== this.size && rr.resize(this.size.width, this.size.height), null !== this.view && rr.show(this.view))
        }))
      }
      show(rr) {
        var Wr;
        this.view = rr, null === (Wr = this.opened) || void 0 === Wr || Wr.show(rr)
      }
      resize(rr, Wr) {
        var or;
        this.size = {
          width: rr,
          height: Wr
        }, null === (or = this.opened) || void 0 === or || or.resize(rr, Wr)
      }
      close() {
        var rr;
        this.closed = !0, null === (rr = this.opened) || void 0 === rr || rr.close(), this.opened = null
      }
    }
    class Rr {
      constructor(rr) {
        this.ready = void 0, this.opened = null, this.size = null, this.cosmetics = new Map, this.armour = null, this.parked = !1, this.still = !1, this.closed = !1, this.ready = Promise.resolve(rr).then((rr => rr.ready)), Zr(rr, (rr => {
          if (this.closed) rr.close();
          else {
            this.opened = rr, null !== this.size && rr.resize(...this.size);
            for (const [Wr, or] of this.cosmetics) rr.setCosmetic(Wr, or);
            null !== this.armour && rr.setArmour(this.armour), this.still && rr.setStill(!0), this.parked && rr.setParked(!0)
          }
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var rr, Wr;
        return null !== (rr = null === (Wr = this.opened) || void 0 === Wr ? void 0 : Wr.isReady()) && void 0 !== rr && rr
      }
      setCosmetic(rr, Wr) {
        var or;
        this.cosmetics.set(rr, Wr), null === (or = this.opened) || void 0 === or || or.setCosmetic(rr, Wr)
      }
      setNametag(rr) {
        var Wr;
        null === (Wr = this.opened) || void 0 === Wr || Wr.setNametag(rr)
      }
      playEmote(rr) {
        var Wr;
        null === (Wr = this.opened) || void 0 === Wr || Wr.playEmote(rr)
      }
      setArmour(rr) {
        var Wr;
        this.armour = rr, null === (Wr = this.opened) || void 0 === Wr || Wr.setArmour(rr)
      }
      setParked(rr) {
        var Wr;
        this.parked = rr, null === (Wr = this.opened) || void 0 === Wr || Wr.setParked(rr)
      }
      setStill(rr) {
        var Wr;
        this.still = rr, null === (Wr = this.opened) || void 0 === Wr || Wr.setStill(rr)
      }
      setOrbit(rr) {
        var Wr;
        null === (Wr = this.opened) || void 0 === Wr || Wr.setOrbit(rr)
      }
      resetCamera() {
        var rr;
        null === (rr = this.opened) || void 0 === rr || rr.resetCamera()
      }
      async untilDrawn(rr) {
        var Wr;
        await this.ready, await (null === (Wr = this.opened) || void 0 === Wr ? void 0 : Wr.untilDrawn(rr))
      }
      resize() {
        for (var rr, Wr = arguments.length, or = new Array(Wr), mr = 0; mr < Wr; mr++) or[mr] = arguments[mr];
        this.size = or, null === (rr = this.opened) || void 0 === rr || rr.resize(...or)
      }
      close() {
        var rr;
        this.closed = !0, null === (rr = this.opened) || void 0 === rr || rr.close(), this.opened = null
      }
    }
    const gr = new class {
      constructor() {
        this.host = null, this.makeDefault = null
      }
      setHost(rr) {
        this.host = rr
      }
      setDefaultHost(rr) {
        this.makeDefault = rr
      }
      current() {
        if (null === this.host) {
          if (null === this.makeDefault) throw new Error("no preview host");
          this.host = this.makeDefault()
        }
        return this.host
      }
      openMob(rr) {
        return new dr(this.current().openMob(rr))
      }
      openPet(rr) {
        return new dr(this.current().openPet(rr))
      }
      openMobLineup(rr) {
        return new dr(this.current().openMobLineup(rr))
      }
      client() {
        return this.current().client
      }
      sharesCharacter() {
        return !0 === this.current().sharesCharacter
      }
      openCharacter(rr, Wr) {
        return new Rr(this.current().openCharacter(rr, Wr))
      }
    }
  },
  37476: (rr, Wr, or) => {
    or.d(Wr, {
      b: () => mr.c,
      f: () => Zr,
      j: () => mr.d
    });
    var mr = or(37478);
    class xr {
      constructor(rr) {
        this.load = rr, this.loaded = null, this.loading = null
      }
      run(rr) {
        return null !== this.loaded ? rr(this.loaded) : (this.loading ??= this.load().then((rr => (this.loaded = rr, rr)), (rr => {
          throw this.loading = null, rr
        })), this.loading.then(rr))
      }
    }
    class Vr {
      constructor() {
        this.client = "js", this.sharesCharacter = !0, this.mobScene = new xr((() => Promise.all([or.e(97), or.e(131), or.e(101), or.e(98), or.e(100), or.e(102), or.e(99), or.e(319), or.e(299), or.e(298), or.e(104), or.e(284), or.e(129), or.e(287), or.e(233), or.e(153), or.e(198), or.e(103), or.e(318), or.e(121), or.e(277)]).then((() => or(42472))))), this.characterScene = new xr((() => Promise.all([or.e(97), or.e(131), or.e(101), or.e(98), or.e(100), or.e(102), or.e(99), or.e(190), or.e(319), or.e(299), or.e(298), or.e(104), or.e(253), or.e(284), or.e(129), or.e(287), or.e(125), or.e(233), or.e(153), or.e(198), or.e(103), or.e(318), or.e(121), or.e(197)]).then((() => or(43432)))))
      }
      openMob(rr) {
        return this.mobScene.run((Wr => Wr.openMobPreview(rr)))
      }
      openPet(rr) {
        return this.mobScene.run((Wr => Wr.openPetPreview(rr)))
      }
      openMobLineup(rr) {
        return this.mobScene.run((Wr => Wr.openMobLineupPreview(rr)))
      }
      openCharacter(rr, Wr) {
        return this.characterScene.run((or => or.openCharacterPreview(rr, Wr)))
      }
    }

    function Zr(rr) {
      return mr.d.openMobLineup(rr)
    }
    mr.d.setDefaultHost((() => new Vr))
  },
  66476: (rr, Wr, or) => {
    or.r(Wr), or.d(Wr, {
      FrontlineMvpLineup: () => Xr
    });
    var mr = or(68),
      xr = or(1247),
      Vr = or.n(xr),
      Zr = or(37476),
      dr = or(40189),
      Rr = or(40216),
      gr = or(1425);
    const Xr = (0, mr.memo)((function(rr) {
      let {
        players: Wr,
        className: or
      } = rr;
      const xr = (0, mr.useRef)(null),
        Xr = (0, mr.useMemo)((() => Wr.map((rr => {
          let {
            cosmetics: Wr,
            size: or,
            heldGun: mr
          } = rr;
          return {
            cosmetics: Wr,
            size: or,
            eC: mr.name,
            animation: mr.aimed ? dr.e : dr.g
          }
        }))), [Wr]),
        nr = function(rr) {
          const [Wr, or] = (0, mr.useState)([]);
          return (0, mr.useEffect)((() => {
            or(rr.map((() => !1)));
            const Wr = rr.map(((rr, Wr) => {
              let {
                showAfterMs: mr
              } = rr;
              return window.setTimeout((() => {
                or((rr => rr.map(((rr, or) => rr || or === Wr))))
              }), mr)
            }));
            return () => {
              for (const rr of Wr) window.clearTimeout(rr)
            }
          }), [rr]), Wr
        }(Wr),
        Sr = (0, mr.useMemo)((() => ({
          figures: Xr,
          shown: nr
        })), [Xr, nr]);
      return (0, Rr.d)(xr, Zr.f, Sr), (0, gr.jsx)("div", {
        className: Vr()("MobPreview", or),
        ref: xr
      })
    }))
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);