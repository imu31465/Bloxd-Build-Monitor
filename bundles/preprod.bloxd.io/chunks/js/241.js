export const id = 241;
export const ids = [241];
export const modules = {
  55097: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => fV
    });
    var tV = PV(70),
      pV = PV(4359);

    function fV(VV, XV, PV) {
      const fV = (0, tV.useRef)(null),
        {
          width: IV,
          height: SV
        } = (0, pV.c)(VV);
      (0, tV.useEffect)((() => {
        const PV = XV(VV.current);
        return fV.current = PV, () => {
          PV.close(), fV.current = null
        }
      }), [VV, XV]), (0, tV.useEffect)((() => {
        IV <= 0 || SV <= 0 || fV.current.resize(IV, SV)
      }), [IV, SV]), (0, tV.useEffect)((() => {
        fV.current.show(PV)
      }), [PV])
    }
  },
  55094: (VV, XV, PV) => {
    PV.d(XV, {
      e: () => bV,
      f: () => cV,
      g: () => gV
    });
    var tV = PV(40026),
      pV = PV(41637);

    function fV(VV, XV) {
      let [PV, tV, pV] = VV;
      return [0, .5, 1].map((VV => ({
        timeFraction: VV,
        rotation: {
          VI: "catmull-rom-spline",
          point: [PV, tV, pV + (.5 === VV ? XV : 0)]
        }
      })))
    }

    function IV(VV, XV, PV) {
      return {
        Mf: 3200,
        loop: !0,
        yf: {
          Root: {
            timeline: [0, .5, 1].map((VV => ({
              timeFraction: VV,
              position: {
                VI: "catmull-rom-spline",
                point: [0, .5 === VV ? .18 : 0, 0]
              }
            })))
          },
          HeadMesh: {
            timeline: [0, .25, .75, 1].map((VV => ({
              timeFraction: VV,
              rotation: {
                VI: "catmull-rom-spline",
                point: [0, .25 === VV ? .12 : .75 === VV ? -.12 : 0, 0]
              }
            })))
          },
          ArmLeftMesh: {
            timeline: fV(VV, PV)
          },
          ArmRightMesh: {
            timeline: fV(XV, -PV)
          }
        }
      }
    }
    const SV = IV([0, 0, 0], [0, 0, 0], .07),
      gV = (0, pV.e)((0, tV.h)(SV), "mobIdle"),
      jV = IV([-.2 * Math.PI, -.15 * Math.PI, 0], [-.1 * Math.PI, .18 * Math.PI, 0], .02),
      ZV = IV([-.4 * Math.PI, -.15 * Math.PI, 0], [-.3 * Math.PI, .18 * Math.PI, 0], .02),
      cV = (0, pV.e)((0, tV.h)(jV), "gunReady"),
      bV = (0, pV.e)((0, tV.h)(ZV), "gunAimed")
  },
  41637: (VV, XV, PV) => {
    PV.d(XV, {
      e: () => pV,
      h: () => fV
    });
    const tV = new WeakMap;

    function pV(VV, XV) {
      return tV.set(VV, XV), VV
    }

    function fV(VV) {
      var XV;
      return null !== (XV = tV.get(VV)) && void 0 !== XV ? XV : null
    }
  },
  36499: (VV, XV, PV) => {
    PV.d(XV, {
      e: () => SV,
      g: () => pV,
      j: () => cV
    });
    var tV = PV(1850);

    function pV(VV) {
      var XV;
      return {
        ...SV.store,
        yaw: SV.store.yaw + (null !== (XV = tV.c[VV].previewYaw) && void 0 !== XV ? XV : 0)
      }
    }
    const fV = {
        yaw: .61 * Math.PI,
        pitch: Math.PI / 2.05,
        radius: 30,
        target: [0, 0, 0]
      },
      IV = {
        ...fV,
        radius: 33,
        target: [0, 3.9, 0]
      },
      SV = {
        player: fV,
        store: IV,
        showcase: {
          ...IV,
          target: [0, 1.9, 0]
        }
      };

    function gV(VV, XV) {
      VV instanceof Promise ? VV.then(XV).catch((VV => {
        console.error("Couldn't open the preview", VV)
      })) : XV(VV)
    }
    class jV {
      constructor(VV) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, gV(VV, (VV => {
          this.closed ? VV.close() : (this.opened = VV, null !== this.size && VV.resize(this.size.width, this.size.height), null !== this.view && VV.show(this.view))
        }))
      }
      show(VV) {
        var XV;
        this.view = VV, null === (XV = this.opened) || void 0 === XV || XV.show(VV)
      }
      resize(VV, XV) {
        var PV;
        this.size = {
          width: VV,
          height: XV
        }, null === (PV = this.opened) || void 0 === PV || PV.resize(VV, XV)
      }
      close() {
        var VV;
        this.closed = !0, null === (VV = this.opened) || void 0 === VV || VV.close(), this.opened = null
      }
    }
    class ZV {
      constructor(VV) {
        this.ready = void 0, this.opened = null, this.size = null, this.closed = !1, this.ready = Promise.resolve(VV).then((VV => VV.ready)), gV(VV, (VV => {
          this.closed ? VV.close() : (this.opened = VV, null !== this.size && VV.resize(...this.size))
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var VV, XV;
        return null !== (VV = null === (XV = this.opened) || void 0 === XV ? void 0 : XV.isReady()) && void 0 !== VV && VV
      }
      setCosmetic(VV, XV) {
        var PV;
        null === (PV = this.opened) || void 0 === PV || PV.setCosmetic(VV, XV)
      }
      setNametag(VV) {
        var XV;
        null === (XV = this.opened) || void 0 === XV || XV.setNametag(VV)
      }
      playEmote(VV) {
        var XV;
        null === (XV = this.opened) || void 0 === XV || XV.playEmote(VV)
      }
      setOrbit(VV) {
        var XV;
        null === (XV = this.opened) || void 0 === XV || XV.setOrbit(VV)
      }
      resetCamera() {
        var VV;
        null === (VV = this.opened) || void 0 === VV || VV.resetCamera()
      }
      async untilDrawn(VV) {
        var XV;
        await this.ready, await (null === (XV = this.opened) || void 0 === XV ? void 0 : XV.untilDrawn(VV))
      }
      resize() {
        for (var VV, XV = arguments.length, PV = new Array(XV), tV = 0; tV < XV; tV++) PV[tV] = arguments[tV];
        this.size = PV, null === (VV = this.opened) || void 0 === VV || VV.resize(...PV)
      }
      close() {
        var VV;
        this.closed = !0, null === (VV = this.opened) || void 0 === VV || VV.close(), this.opened = null
      }
    }
    const cV = new class {
      constructor() {
        this.host = null, this.makeDefault = null
      }
      setHost(VV) {
        this.host = VV
      }
      setDefaultHost(VV) {
        this.makeDefault = VV
      }
      current() {
        if (null === this.host) {
          if (null === this.makeDefault) throw new Error("no preview host");
          this.host = this.makeDefault()
        }
        return this.host
      }
      openMob(VV) {
        return new jV(this.current().openMob(VV))
      }
      openPet(VV) {
        return new jV(this.current().openPet(VV))
      }
      openMobLineup(VV) {
        return new jV(this.current().openMobLineup(VV))
      }
      sharesCharacter() {
        return !0 === this.current().sharesCharacter
      }
      openCharacter(VV, XV) {
        return new ZV(this.current().openCharacter(VV, XV))
      }
    }
  },
  36497: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => tV.e,
      f: () => tV.g,
      h: () => tV.j
    });
    var tV = PV(36499);
    class pV {
      constructor(VV) {
        this.load = VV, this.loaded = null, this.loading = null
      }
      run(VV) {
        return null !== this.loaded ? VV(this.loaded) : (this.loading ??= this.load().then((VV => (this.loaded = VV, VV)), (VV => {
          throw this.loading = null, VV
        })), this.loading.then(VV))
      }
    }
    class fV {
      constructor() {
        this.sharesCharacter = !0, this.mobScene = new pV((() => Promise.all([PV.e(89), PV.e(279), PV.e(278), PV.e(305), PV.e(119), PV.e(306), PV.e(93), PV.e(90), PV.e(303), PV.e(91), PV.e(92), PV.e(313), PV.e(307), PV.e(312), PV.e(310), PV.e(302), PV.e(325), PV.e(275), PV.e(292), PV.e(308), PV.e(311), PV.e(95), PV.e(268), PV.e(118), PV.e(281), PV.e(219), PV.e(272), PV.e(136), PV.e(94), PV.e(182)]).then((() => PV(44177))))), this.characterScene = new pV((() => Promise.all([PV.e(89), PV.e(279), PV.e(278), PV.e(305), PV.e(119), PV.e(306), PV.e(93), PV.e(90), PV.e(303), PV.e(91), PV.e(92), PV.e(313), PV.e(307), PV.e(312), PV.e(310), PV.e(302), PV.e(325), PV.e(174), PV.e(275), PV.e(292), PV.e(308), PV.e(311), PV.e(95), PV.e(236), PV.e(268), PV.e(118), PV.e(281), PV.e(219), PV.e(272), PV.e(136), PV.e(259), PV.e(94), PV.e(293), PV.e(181)]).then((() => PV(44277)))))
      }
      openMob(VV) {
        return this.mobScene.run((XV => XV.openMobPreview(VV)))
      }
      openPet(VV) {
        return this.mobScene.run((XV => XV.openPetPreview(VV)))
      }
      openMobLineup(VV) {
        return this.mobScene.run((XV => XV.openMobLineupPreview(VV)))
      }
      openCharacter(VV, XV) {
        return this.characterScene.run((PV => PV.openCharacterPreview(VV, XV)))
      }
    }
    tV.j.setDefaultHost((() => new fV))
  },
  55510: (VV, XV, PV) => {
    PV.r(XV), PV.d(XV, {
      FrontlineMvpLineup: () => cV
    });
    var tV = PV(70),
      pV = PV(1250),
      fV = PV.n(pV),
      IV = PV(36497),
      SV = PV(55094),
      gV = PV(55097),
      jV = PV(1452);

    function ZV(VV) {
      return IV.h.openMobLineup(VV)
    }
    const cV = (0, tV.memo)((function(VV) {
      let {
        players: XV,
        className: PV
      } = VV;
      const pV = (0, tV.useRef)(null),
        IV = (0, tV.useMemo)((() => XV.map((VV => {
          let {
            cosmetics: XV,
            size: PV,
            heldGun: tV
          } = VV;
          return {
            cosmetics: XV,
            size: PV,
            OE: tV.name,
            animation: tV.aimed ? SV.e : SV.f
          }
        }))), [XV]),
        cV = function(VV) {
          const [XV, PV] = (0, tV.useState)([]);
          return (0, tV.useEffect)((() => {
            PV(VV.map((() => !1)));
            const XV = VV.map(((VV, XV) => {
              let {
                showAfterMs: tV
              } = VV;
              return window.setTimeout((() => {
                PV((VV => VV.map(((VV, PV) => VV || PV === XV))))
              }), tV)
            }));
            return () => {
              for (const VV of XV) window.clearTimeout(VV)
            }
          }), [VV]), XV
        }(XV),
        bV = (0, tV.useMemo)((() => ({
          figures: IV,
          shown: cV
        })), [IV, cV]);
      return (0, gV.b)(pV, ZV, bV), (0, jV.jsx)("div", {
        className: fV()("MobPreview", PV),
        ref: pV
      })
    }))
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);