export const id = 268;
export const ids = [268];
export const modules = {
  40182: (TT, wT, NT) => {
    NT.d(wT, {
      b: () => rT
    });
    var dT = NT(78),
      yT = NT(5331);

    function rT(TT, wT, NT) {
      const rT = (0, dT.useRef)(null),
        {
          width: xT,
          height: YT
        } = (0, yT.d)(TT);
      (0, dT.useEffect)((() => {
        const NT = wT(TT.current);
        return rT.current = NT, () => {
          NT.close(), rT.current = null
        }
      }), [TT, wT]), (0, dT.useEffect)((() => {
        xT <= 0 || YT <= 0 || rT.current.resize(xT, YT)
      }), [xT, YT]), (0, dT.useEffect)((() => {
        rT.current.show(NT)
      }), [NT])
    }
  },
  40153: (TT, wT, NT) => {
    NT.d(wT, {
      c: () => mT,
      e: () => hT,
      h: () => GT
    });
    var dT = NT(40161),
      yT = NT(40156);

    function rT(TT, wT) {
      let [NT, dT, yT] = TT;
      return [0, .5, 1].map((TT => ({
        timeFraction: TT,
        rotation: {
          zy: "catmull-rom-spline",
          point: [NT, dT, yT + (.5 === TT ? wT : 0)]
        }
      })))
    }

    function xT(TT, wT, NT) {
      return {
        iy: 3200,
        loop: !0,
        jy: {
          Root: {
            timeline: [0, .5, 1].map((TT => ({
              timeFraction: TT,
              position: {
                zy: "catmull-rom-spline",
                point: [0, .5 === TT ? .18 : 0, 0]
              }
            })))
          },
          HeadMesh: {
            timeline: [0, .25, .75, 1].map((TT => ({
              timeFraction: TT,
              rotation: {
                zy: "catmull-rom-spline",
                point: [0, .25 === TT ? .12 : .75 === TT ? -.12 : 0, 0]
              }
            })))
          },
          ArmLeftMesh: {
            timeline: rT(TT, NT)
          },
          ArmRightMesh: {
            timeline: rT(wT, -NT)
          }
        }
      }
    }
    const YT = xT([0, 0, 0], [0, 0, 0], .07),
      GT = (0, yT.d)((0, dT.e)(YT), "mobIdle"),
      oT = xT([-.2 * Math.PI, -.15 * Math.PI, 0], [-.1 * Math.PI, .18 * Math.PI, 0], .02),
      VT = xT([-.4 * Math.PI, -.15 * Math.PI, 0], [-.3 * Math.PI, .18 * Math.PI, 0], .02),
      hT = (0, yT.d)((0, dT.e)(oT), "gunReady"),
      mT = (0, yT.d)((0, dT.e)(VT), "gunAimed")
  },
  37431: (TT, wT, NT) => {
    NT.d(wT, {
      c: () => rT
    });
    const dT = {
        yaw: .61 * Math.PI,
        pitch: Math.PI / 2.05,
        radius: 30,
        target: [0, 0, 0]
      },
      yT = {
        ...dT,
        radius: 33,
        target: [0, 3.9, 0]
      },
      rT = {
        player: dT,
        store: yT,
        showcase: {
          ...yT,
          target: [0, 1.9, 0]
        }
      }
  },
  40156: (TT, wT, NT) => {
    NT.d(wT, {
      d: () => yT,
      e: () => rT
    });
    const dT = new WeakMap;

    function yT(TT, wT) {
      return dT.set(TT, wT), TT
    }

    function rT(TT) {
      var wT;
      return null !== (wT = dT.get(TT)) && void 0 !== wT ? wT : null
    }
  },
  37422: (TT, wT, NT) => {
    NT.d(wT, {
      c: () => rT,
      g: () => oT
    });
    var dT = NT(1944),
      yT = NT(37431);

    function rT(TT) {
      var wT;
      return {
        ...yT.c.store,
        yaw: yT.c.store.yaw + (null !== (wT = dT.c[TT].previewYaw) && void 0 !== wT ? wT : 0)
      }
    }

    function xT(TT, wT) {
      TT instanceof Promise ? TT.then(wT).catch((TT => {
        console.error("Couldn't open the preview", TT)
      })) : wT(TT)
    }
    class YT {
      constructor(TT) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, xT(TT, (TT => {
          this.closed ? TT.close() : (this.opened = TT, null !== this.size && TT.resize(this.size.width, this.size.height), null !== this.view && TT.show(this.view))
        }))
      }
      show(TT) {
        var wT;
        this.view = TT, null === (wT = this.opened) || void 0 === wT || wT.show(TT)
      }
      resize(TT, wT) {
        var NT;
        this.size = {
          width: TT,
          height: wT
        }, null === (NT = this.opened) || void 0 === NT || NT.resize(TT, wT)
      }
      close() {
        var TT;
        this.closed = !0, null === (TT = this.opened) || void 0 === TT || TT.close(), this.opened = null
      }
    }
    class GT {
      constructor(TT) {
        this.ready = void 0, this.opened = null, this.size = null, this.cosmetics = new Map, this.armour = null, this.parked = !1, this.still = !1, this.closed = !1, this.ready = Promise.resolve(TT).then((TT => TT.ready)), xT(TT, (TT => {
          if (this.closed) TT.close();
          else {
            this.opened = TT, null !== this.size && TT.resize(...this.size);
            for (const [wT, NT] of this.cosmetics) TT.setCosmetic(wT, NT);
            null !== this.armour && TT.setArmour(this.armour), this.still && TT.setStill(!0), this.parked && TT.setParked(!0)
          }
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var TT, wT;
        return null !== (TT = null === (wT = this.opened) || void 0 === wT ? void 0 : wT.isReady()) && void 0 !== TT && TT
      }
      setCosmetic(TT, wT) {
        var NT;
        this.cosmetics.set(TT, wT), null === (NT = this.opened) || void 0 === NT || NT.setCosmetic(TT, wT)
      }
      setNametag(TT) {
        var wT;
        null === (wT = this.opened) || void 0 === wT || wT.setNametag(TT)
      }
      playEmote(TT) {
        var wT;
        null === (wT = this.opened) || void 0 === wT || wT.playEmote(TT)
      }
      setArmour(TT) {
        var wT;
        this.armour = TT, null === (wT = this.opened) || void 0 === wT || wT.setArmour(TT)
      }
      setParked(TT) {
        var wT;
        this.parked = TT, null === (wT = this.opened) || void 0 === wT || wT.setParked(TT)
      }
      setStill(TT) {
        var wT;
        this.still = TT, null === (wT = this.opened) || void 0 === wT || wT.setStill(TT)
      }
      setOrbit(TT) {
        var wT;
        null === (wT = this.opened) || void 0 === wT || wT.setOrbit(TT)
      }
      resetCamera() {
        var TT;
        null === (TT = this.opened) || void 0 === TT || TT.resetCamera()
      }
      async untilDrawn(TT) {
        var wT;
        await this.ready, await (null === (wT = this.opened) || void 0 === wT ? void 0 : wT.untilDrawn(TT))
      }
      resize() {
        for (var TT, wT = arguments.length, NT = new Array(wT), dT = 0; dT < wT; dT++) NT[dT] = arguments[dT];
        this.size = NT, null === (TT = this.opened) || void 0 === TT || TT.resize(...NT)
      }
      close() {
        var TT;
        this.closed = !0, null === (TT = this.opened) || void 0 === TT || TT.close(), this.opened = null
      }
    }
    const oT = new class {
      constructor() {
        this.host = null, this.makeDefault = null
      }
      setHost(TT) {
        this.host = TT
      }
      setDefaultHost(TT) {
        this.makeDefault = TT
      }
      current() {
        if (null === this.host) {
          if (null === this.makeDefault) throw new Error("no preview host");
          this.host = this.makeDefault()
        }
        return this.host
      }
      openMob(TT) {
        return new YT(this.current().openMob(TT))
      }
      openPet(TT) {
        return new YT(this.current().openPet(TT))
      }
      openMobLineup(TT) {
        return new YT(this.current().openMobLineup(TT))
      }
      client() {
        return this.current().client
      }
      sharesCharacter() {
        return !0 === this.current().sharesCharacter
      }
      openCharacter(TT, wT) {
        return new GT(this.current().openCharacter(TT, wT))
      }
    }
  },
  37413: (TT, wT, NT) => {
    NT.d(wT, {
      c: () => dT.c,
      f: () => xT,
      j: () => dT.g
    });
    var dT = NT(37422);
    class yT {
      constructor(TT) {
        this.load = TT, this.loaded = null, this.loading = null
      }
      run(TT) {
        return null !== this.loaded ? TT(this.loaded) : (this.loading ??= this.load().then((TT => (this.loaded = TT, TT)), (TT => {
          throw this.loading = null, TT
        })), this.loading.then(TT))
      }
    }
    class rT {
      constructor() {
        this.client = "js", this.sharesCharacter = !0, this.mobScene = new yT((() => Promise.all([NT.e(132), NT.e(97), NT.e(101), NT.e(98), NT.e(100), NT.e(102), NT.e(99), NT.e(333), NT.e(313), NT.e(312), NT.e(104), NT.e(239), NT.e(130), NT.e(301), NT.e(242), NT.e(154), NT.e(205), NT.e(103), NT.e(332), NT.e(121), NT.e(291)]).then((() => NT(42392))))), this.characterScene = new yT((() => Promise.all([NT.e(132), NT.e(97), NT.e(101), NT.e(98), NT.e(100), NT.e(102), NT.e(99), NT.e(196), NT.e(333), NT.e(313), NT.e(312), NT.e(104), NT.e(239), NT.e(266), NT.e(130), NT.e(301), NT.e(125), NT.e(242), NT.e(154), NT.e(205), NT.e(103), NT.e(332), NT.e(121), NT.e(203)]).then((() => NT(43332)))))
      }
      openMob(TT) {
        return this.mobScene.run((wT => wT.openMobPreview(TT)))
      }
      openPet(TT) {
        return this.mobScene.run((wT => wT.openPetPreview(TT)))
      }
      openMobLineup(TT) {
        return this.mobScene.run((wT => wT.openMobLineupPreview(TT)))
      }
      openCharacter(TT, wT) {
        return this.characterScene.run((NT => NT.openCharacterPreview(TT, wT)))
      }
    }

    function xT(TT) {
      return dT.g.openMobLineup(TT)
    }
    dT.g.setDefaultHost((() => new rT))
  },
  66670: (TT, wT, NT) => {
    NT.r(wT), NT.d(wT, {
      FrontlineMvpLineup: () => VT
    });
    var dT = NT(78),
      yT = NT(1318),
      rT = NT.n(yT),
      xT = NT(37413),
      YT = NT(40153),
      GT = NT(40182),
      oT = NT(1513);
    const VT = (0, dT.memo)((function(TT) {
      let {
        players: wT,
        className: NT
      } = TT;
      const yT = (0, dT.useRef)(null),
        VT = (0, dT.useMemo)((() => wT.map((TT => {
          let {
            cosmetics: wT,
            size: NT,
            heldGun: dT
          } = TT;
          return {
            cosmetics: wT,
            size: NT,
            uE: dT.name,
            animation: dT.aimed ? YT.c : YT.e
          }
        }))), [wT]),
        hT = function(TT) {
          const [wT, NT] = (0, dT.useState)([]);
          return (0, dT.useEffect)((() => {
            NT(TT.map((() => !1)));
            const wT = TT.map(((TT, wT) => {
              let {
                showAfterMs: dT
              } = TT;
              return window.setTimeout((() => {
                NT((TT => TT.map(((TT, NT) => TT || NT === wT))))
              }), dT)
            }));
            return () => {
              for (const TT of wT) window.clearTimeout(TT)
            }
          }), [TT]), wT
        }(wT),
        mT = (0, dT.useMemo)((() => ({
          figures: VT,
          shown: hT
        })), [VT, hT]);
      return (0, GT.b)(yT, xT.f, mT), (0, oT.jsx)("div", {
        className: rT()("MobPreview", NT),
        ref: yT
      })
    }))
  }
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);