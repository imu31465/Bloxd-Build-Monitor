export const id = 229;
export const ids = [229];
export const modules = {
  53711: (XX, RX, CX) => {
    CX.d(RX, {
      e: () => nX
    });
    var fX = CX(58),
      aX = CX(3886);

    function nX(XX, RX, CX) {
      const nX = (0, fX.useRef)(null),
        {
          width: AX,
          height: oX
        } = (0, aX.c)(XX);
      (0, fX.useEffect)((() => {
        const CX = RX(XX.current);
        return nX.current = CX, () => {
          CX.close(), nX.current = null
        }
      }), [XX, RX]), (0, fX.useEffect)((() => {
        AX <= 0 || oX <= 0 || nX.current.resize(AX, oX)
      }), [AX, oX]), (0, fX.useEffect)((() => {
        nX.current.show(CX)
      }), [CX])
    }
  },
  53709: (XX, RX, CX) => {
    CX.d(RX, {
      e: () => hX,
      g: () => dX,
      h: () => iX
    });
    var fX = CX(38622),
      aX = CX(40226);

    function nX(XX, RX) {
      let [CX, fX, aX] = XX;
      return [0, .5, 1].map((XX => ({
        timeFraction: XX,
        rotation: {
          zC: "catmull-rom-spline",
          point: [CX, fX, aX + (.5 === XX ? RX : 0)]
        }
      })))
    }

    function AX(XX, RX, CX) {
      return {
        QC: 3200,
        loop: !0,
        uC: {
          Root: {
            timeline: [0, .5, 1].map((XX => ({
              timeFraction: XX,
              position: {
                zC: "catmull-rom-spline",
                point: [0, .5 === XX ? .18 : 0, 0]
              }
            })))
          },
          HeadMesh: {
            timeline: [0, .25, .75, 1].map((XX => ({
              timeFraction: XX,
              rotation: {
                zC: "catmull-rom-spline",
                point: [0, .25 === XX ? .12 : .75 === XX ? -.12 : 0, 0]
              }
            })))
          },
          ArmLeftMesh: {
            timeline: nX(XX, CX)
          },
          ArmRightMesh: {
            timeline: nX(RX, -CX)
          }
        }
      }
    }
    const oX = AX([0, 0, 0], [0, 0, 0], .07),
      iX = (0, aX.c)((0, fX.f)(oX), "mobIdle"),
      LX = AX([-.2 * Math.PI, -.15 * Math.PI, 0], [-.1 * Math.PI, .18 * Math.PI, 0], .02),
      cX = AX([-.4 * Math.PI, -.15 * Math.PI, 0], [-.3 * Math.PI, .18 * Math.PI, 0], .02),
      dX = (0, aX.c)((0, fX.f)(LX), "gunReady"),
      hX = (0, aX.c)((0, fX.f)(cX), "gunAimed")
  },
  40226: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => aX,
      e: () => nX
    });
    const fX = new WeakMap;

    function aX(XX, RX) {
      return fX.set(XX, RX), XX
    }

    function nX(XX) {
      var RX;
      return null !== (RX = fX.get(XX)) && void 0 !== RX ? RX : null
    }
  },
  35543: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => oX,
      c: () => aX,
      f: () => dX
    });
    var fX = CX(1717);

    function aX(XX) {
      var RX;
      return {
        ...oX.store,
        yaw: oX.store.yaw + (null !== (RX = fX.b[XX].previewYaw) && void 0 !== RX ? RX : 0)
      }
    }
    const nX = {
        yaw: .61 * Math.PI,
        pitch: Math.PI / 2.05,
        radius: 30,
        target: [0, 0, 0]
      },
      AX = {
        ...nX,
        radius: 33,
        target: [0, 3.9, 0]
      },
      oX = {
        player: nX,
        store: AX,
        showcase: {
          ...AX,
          target: [0, 1.9, 0]
        }
      };

    function iX(XX, RX) {
      XX instanceof Promise ? XX.then(RX).catch((XX => {
        console.error("Couldn't open the preview", XX)
      })) : RX(XX)
    }
    class LX {
      constructor(XX) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, iX(XX, (XX => {
          this.closed ? XX.close() : (this.opened = XX, null !== this.size && XX.resize(this.size.width, this.size.height), null !== this.view && XX.show(this.view))
        }))
      }
      show(XX) {
        var RX;
        this.view = XX, null === (RX = this.opened) || void 0 === RX || RX.show(XX)
      }
      resize(XX, RX) {
        var CX;
        this.size = {
          width: XX,
          height: RX
        }, null === (CX = this.opened) || void 0 === CX || CX.resize(XX, RX)
      }
      close() {
        var XX;
        this.closed = !0, null === (XX = this.opened) || void 0 === XX || XX.close(), this.opened = null
      }
    }
    class cX {
      constructor(XX) {
        this.ready = void 0, this.opened = null, this.size = null, this.closed = !1, this.ready = Promise.resolve(XX).then((XX => XX.ready)), iX(XX, (XX => {
          this.closed ? XX.close() : (this.opened = XX, null !== this.size && XX.resize(this.size.width, this.size.height))
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var XX, RX;
        return null !== (XX = null === (RX = this.opened) || void 0 === RX ? void 0 : RX.isReady()) && void 0 !== XX && XX
      }
      setCosmetic(XX, RX) {
        var CX;
        null === (CX = this.opened) || void 0 === CX || CX.setCosmetic(XX, RX)
      }
      setNametag(XX) {
        var RX;
        null === (RX = this.opened) || void 0 === RX || RX.setNametag(XX)
      }
      playEmote(XX) {
        var RX;
        null === (RX = this.opened) || void 0 === RX || RX.playEmote(XX)
      }
      setOrbit(XX) {
        var RX;
        null === (RX = this.opened) || void 0 === RX || RX.setOrbit(XX)
      }
      resetCamera() {
        var XX;
        null === (XX = this.opened) || void 0 === XX || XX.resetCamera()
      }
      async untilDrawn(XX) {
        var RX;
        await this.ready, await (null === (RX = this.opened) || void 0 === RX ? void 0 : RX.untilDrawn(XX))
      }
      resize(XX, RX) {
        var CX;
        this.size = {
          width: XX,
          height: RX
        }, null === (CX = this.opened) || void 0 === CX || CX.resize(XX, RX)
      }
      close() {
        var XX;
        this.closed = !0, null === (XX = this.opened) || void 0 === XX || XX.close(), this.opened = null
      }
    }
    const dX = new class {
      constructor() {
        this.host = null, this.makeDefault = null
      }
      setHost(XX) {
        this.host = XX
      }
      setDefaultHost(XX) {
        this.makeDefault = XX
      }
      current() {
        if (null === this.host) {
          if (null === this.makeDefault) throw new Error("no preview host");
          this.host = this.makeDefault()
        }
        return this.host
      }
      openMob(XX) {
        return new LX(this.current().openMob(XX))
      }
      openPet(XX) {
        return new LX(this.current().openPet(XX))
      }
      openMobLineup(XX) {
        return new LX(this.current().openMobLineup(XX))
      }
      sharesCharacter() {
        return !0 === this.current().sharesCharacter
      }
      openCharacter(XX, RX) {
        return new cX(this.current().openCharacter(XX, RX))
      }
    }
  },
  35535: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => fX.b,
      e: () => fX.c,
      g: () => fX.f
    });
    var fX = CX(35543);
    class aX {
      constructor(XX) {
        this.load = XX, this.loaded = null, this.loading = null
      }
      run(XX) {
        return null !== this.loaded ? XX(this.loaded) : (this.loading ??= this.load().then((XX => (this.loaded = XX, XX)), (XX => {
          throw this.loading = null, XX
        })), this.loading.then(XX))
      }
    }
    class nX {
      constructor() {
        this.sharesCharacter = !0, this.mobScene = new aX((() => Promise.all([CX.e(85), CX.e(265), CX.e(264), CX.e(290), CX.e(113), CX.e(291), CX.e(89), CX.e(86), CX.e(288), CX.e(87), CX.e(88), CX.e(298), CX.e(292), CX.e(297), CX.e(295), CX.e(287), CX.e(312), CX.e(261), CX.e(279), CX.e(293), CX.e(296), CX.e(91), CX.e(253), CX.e(267), CX.e(112), CX.e(124), CX.e(258), CX.e(142), CX.e(90), CX.e(122), CX.e(311)]).then((() => CX(43093))))), this.characterScene = new aX((() => Promise.all([CX.e(85), CX.e(265), CX.e(264), CX.e(290), CX.e(113), CX.e(291), CX.e(89), CX.e(86), CX.e(288), CX.e(87), CX.e(88), CX.e(298), CX.e(292), CX.e(297), CX.e(295), CX.e(287), CX.e(312), CX.e(177), CX.e(261), CX.e(279), CX.e(293), CX.e(296), CX.e(91), CX.e(225), CX.e(253), CX.e(267), CX.e(112), CX.e(124), CX.e(258), CX.e(142), CX.e(90), CX.e(122), CX.e(280), CX.e(184)]).then((() => CX(43201)))))
      }
      openMob(XX) {
        return this.mobScene.run((RX => RX.openMobPreview(XX)))
      }
      openPet(XX) {
        return this.mobScene.run((RX => RX.openPetPreview(XX)))
      }
      openMobLineup(XX) {
        return this.mobScene.run((RX => RX.openMobLineupPreview(XX)))
      }
      openCharacter(XX, RX) {
        return this.characterScene.run((CX => CX.openCharacterPreview(XX, RX)))
      }
    }
    fX.f.setDefaultHost((() => new nX))
  },
  54151: (XX, RX, CX) => {
    CX.r(RX), CX.d(RX, {
      FrontlineMvpLineup: () => dX
    });
    var fX = CX(58),
      aX = CX(1189),
      nX = CX.n(aX),
      AX = CX(35535),
      oX = CX(53709),
      iX = CX(53711),
      LX = CX(1373);

    function cX(XX) {
      return AX.g.openMobLineup(XX)
    }
    const dX = (0, fX.memo)((function(XX) {
      let {
        players: RX,
        className: CX
      } = XX;
      const aX = (0, fX.useRef)(null),
        AX = (0, fX.useMemo)((() => RX.map((XX => {
          let {
            cosmetics: RX,
            size: CX,
            heldGun: fX
          } = XX;
          return {
            cosmetics: RX,
            size: CX,
            iJ: fX.name,
            animation: fX.aimed ? oX.e : oX.g
          }
        }))), [RX]),
        dX = function(XX) {
          const [RX, CX] = (0, fX.useState)([]);
          return (0, fX.useEffect)((() => {
            CX(XX.map((() => !1)));
            const RX = XX.map(((XX, RX) => {
              let {
                showAfterMs: fX
              } = XX;
              return window.setTimeout((() => {
                CX((XX => XX.map(((XX, CX) => XX || CX === RX))))
              }), fX)
            }));
            return () => {
              for (const XX of RX) window.clearTimeout(XX)
            }
          }), [XX]), RX
        }(RX),
        hX = (0, fX.useMemo)((() => ({
          figures: AX,
          shown: dX
        })), [AX, dX]);
      return (0, iX.e)(aX, cX, hX), (0, LX.jsx)("div", {
        className: nX()("MobPreview", CX),
        ref: aX
      })
    }))
  }
};
Object.freeze(modules);
for (const XX in modules) Object.freeze(modules[XX]);