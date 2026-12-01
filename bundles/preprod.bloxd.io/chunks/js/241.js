export const id = 241;
export const ids = [241];
export const modules = {
  54690: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => vF
    });
    var HF = pF(51),
      oF = pF(4049);

    function vF(FF, jF, pF) {
      const vF = (0, HF.useRef)(null),
        {
          width: WF,
          height: tF
        } = (0, oF.d)(FF);
      (0, HF.useEffect)((() => {
        const pF = jF(FF.current);
        return vF.current = pF, () => {
          pF.close(), vF.current = null
        }
      }), [FF, jF]), (0, HF.useEffect)((() => {
        WF <= 0 || tF <= 0 || vF.current.resize(WF, tF)
      }), [WF, tF]), (0, HF.useEffect)((() => {
        vF.current.show(pF)
      }), [pF])
    }
  },
  54685: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => gF,
      g: () => qF,
      h: () => KF
    });
    var HF = pF(39464),
      oF = pF(41045);

    function vF(FF, jF) {
      let [pF, HF, oF] = FF;
      return [0, .5, 1].map((FF => ({
        timeFraction: FF,
        rotation: {
          jW: "catmull-rom-spline",
          point: [pF, HF, oF + (.5 === FF ? jF : 0)]
        }
      })))
    }

    function WF(FF, jF, pF) {
      return {
        rv: 3200,
        loop: !0,
        Pv: {
          Root: {
            timeline: [0, .5, 1].map((FF => ({
              timeFraction: FF,
              position: {
                jW: "catmull-rom-spline",
                point: [0, .5 === FF ? .18 : 0, 0]
              }
            })))
          },
          HeadMesh: {
            timeline: [0, .25, .75, 1].map((FF => ({
              timeFraction: FF,
              rotation: {
                jW: "catmull-rom-spline",
                point: [0, .25 === FF ? .12 : .75 === FF ? -.12 : 0, 0]
              }
            })))
          },
          ArmLeftMesh: {
            timeline: vF(FF, pF)
          },
          ArmRightMesh: {
            timeline: vF(jF, -pF)
          }
        }
      }
    }
    const tF = WF([0, 0, 0], [0, 0, 0], .07),
      KF = (0, oF.e)((0, HF.e)(tF), "mobIdle"),
      zF = WF([-.2 * Math.PI, -.15 * Math.PI, 0], [-.1 * Math.PI, .18 * Math.PI, 0], .02),
      CF = WF([-.4 * Math.PI, -.15 * Math.PI, 0], [-.3 * Math.PI, .18 * Math.PI, 0], .02),
      qF = (0, oF.e)((0, HF.e)(zF), "gunReady"),
      gF = (0, oF.e)((0, HF.e)(CF), "gunAimed")
  },
  41045: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => oF,
      i: () => vF
    });
    const HF = new WeakMap;

    function oF(FF, jF) {
      return HF.set(FF, jF), FF
    }

    function vF(FF) {
      var jF;
      return null !== (jF = HF.get(FF)) && void 0 !== jF ? jF : null
    }
  },
  36108: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => tF,
      f: () => oF,
      i: () => qF
    });
    var HF = pF(1777);

    function oF(FF) {
      var jF;
      return {
        ...tF.store,
        yaw: tF.store.yaw + (null !== (jF = HF.c[FF].previewYaw) && void 0 !== jF ? jF : 0)
      }
    }
    const vF = {
        yaw: .61 * Math.PI,
        pitch: Math.PI / 2.05,
        radius: 30,
        target: [0, 0, 0]
      },
      WF = {
        ...vF,
        radius: 33,
        target: [0, 3.9, 0]
      },
      tF = {
        player: vF,
        store: WF,
        showcase: {
          ...WF,
          target: [0, 1.9, 0]
        }
      };

    function KF(FF, jF) {
      FF instanceof Promise ? FF.then(jF).catch((FF => {
        console.error("Couldn't open the preview", FF)
      })) : jF(FF)
    }
    class zF {
      constructor(FF) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, KF(FF, (FF => {
          this.closed ? FF.close() : (this.opened = FF, null !== this.size && FF.resize(this.size.width, this.size.height), null !== this.view && FF.show(this.view))
        }))
      }
      show(FF) {
        var jF;
        this.view = FF, null === (jF = this.opened) || void 0 === jF || jF.show(FF)
      }
      resize(FF, jF) {
        var pF;
        this.size = {
          width: FF,
          height: jF
        }, null === (pF = this.opened) || void 0 === pF || pF.resize(FF, jF)
      }
      close() {
        var FF;
        this.closed = !0, null === (FF = this.opened) || void 0 === FF || FF.close(), this.opened = null
      }
    }
    class CF {
      constructor(FF) {
        this.ready = void 0, this.opened = null, this.size = null, this.closed = !1, this.ready = Promise.resolve(FF).then((FF => FF.ready)), KF(FF, (FF => {
          this.closed ? FF.close() : (this.opened = FF, null !== this.size && FF.resize(...this.size))
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var FF, jF;
        return null !== (FF = null === (jF = this.opened) || void 0 === jF ? void 0 : jF.isReady()) && void 0 !== FF && FF
      }
      setCosmetic(FF, jF) {
        var pF;
        null === (pF = this.opened) || void 0 === pF || pF.setCosmetic(FF, jF)
      }
      setNametag(FF) {
        var jF;
        null === (jF = this.opened) || void 0 === jF || jF.setNametag(FF)
      }
      playEmote(FF) {
        var jF;
        null === (jF = this.opened) || void 0 === jF || jF.playEmote(FF)
      }
      setOrbit(FF) {
        var jF;
        null === (jF = this.opened) || void 0 === jF || jF.setOrbit(FF)
      }
      resetCamera() {
        var FF;
        null === (FF = this.opened) || void 0 === FF || FF.resetCamera()
      }
      async untilDrawn(FF) {
        var jF;
        await this.ready, await (null === (jF = this.opened) || void 0 === jF ? void 0 : jF.untilDrawn(FF))
      }
      resize() {
        for (var FF, jF = arguments.length, pF = new Array(jF), HF = 0; HF < jF; HF++) pF[HF] = arguments[HF];
        this.size = pF, null === (FF = this.opened) || void 0 === FF || FF.resize(...pF)
      }
      close() {
        var FF;
        this.closed = !0, null === (FF = this.opened) || void 0 === FF || FF.close(), this.opened = null
      }
    }
    const qF = new class {
      constructor() {
        this.host = null, this.makeDefault = null
      }
      setHost(FF) {
        this.host = FF
      }
      setDefaultHost(FF) {
        this.makeDefault = FF
      }
      current() {
        if (null === this.host) {
          if (null === this.makeDefault) throw new Error("no preview host");
          this.host = this.makeDefault()
        }
        return this.host
      }
      openMob(FF) {
        return new zF(this.current().openMob(FF))
      }
      openPet(FF) {
        return new zF(this.current().openPet(FF))
      }
      openMobLineup(FF) {
        return new zF(this.current().openMobLineup(FF))
      }
      sharesCharacter() {
        return !0 === this.current().sharesCharacter
      }
      openCharacter(FF, jF) {
        return new CF(this.current().openCharacter(FF, jF))
      }
    }
  },
  36104: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => HF.c,
      e: () => HF.f,
      f: () => HF.i
    });
    var HF = pF(36108);
    class oF {
      constructor(FF) {
        this.load = FF, this.loaded = null, this.loading = null
      }
      run(FF) {
        return null !== this.loaded ? FF(this.loaded) : (this.loading ??= this.load().then((FF => (this.loaded = FF, FF)), (FF => {
          throw this.loading = null, FF
        })), this.loading.then(FF))
      }
    }
    class vF {
      constructor() {
        this.sharesCharacter = !0, this.mobScene = new oF((() => Promise.all([pF.e(89), pF.e(278), pF.e(277), pF.e(302), pF.e(119), pF.e(303), pF.e(93), pF.e(90), pF.e(300), pF.e(91), pF.e(92), pF.e(310), pF.e(304), pF.e(309), pF.e(307), pF.e(299), pF.e(322), pF.e(274), pF.e(290), pF.e(305), pF.e(308), pF.e(95), pF.e(267), pF.e(118), pF.e(280), pF.e(219), pF.e(271), pF.e(136), pF.e(94), pF.e(186)]).then((() => pF(43693))))), this.characterScene = new oF((() => Promise.all([pF.e(89), pF.e(278), pF.e(277), pF.e(302), pF.e(119), pF.e(303), pF.e(93), pF.e(90), pF.e(300), pF.e(91), pF.e(92), pF.e(310), pF.e(304), pF.e(309), pF.e(307), pF.e(299), pF.e(322), pF.e(177), pF.e(274), pF.e(290), pF.e(305), pF.e(308), pF.e(95), pF.e(236), pF.e(267), pF.e(118), pF.e(280), pF.e(219), pF.e(271), pF.e(136), pF.e(94), pF.e(291), pF.e(185)]).then((() => pF(43790)))))
      }
      openMob(FF) {
        return this.mobScene.run((jF => jF.openMobPreview(FF)))
      }
      openPet(FF) {
        return this.mobScene.run((jF => jF.openPetPreview(FF)))
      }
      openMobLineup(FF) {
        return this.mobScene.run((jF => jF.openMobLineupPreview(FF)))
      }
      openCharacter(FF, jF) {
        return this.characterScene.run((pF => pF.openCharacterPreview(FF, jF)))
      }
    }
    HF.i.setDefaultHost((() => new vF))
  },
  55162: (FF, jF, pF) => {
    pF.r(jF), pF.d(jF, {
      FrontlineMvpLineup: () => qF
    });
    var HF = pF(51),
      oF = pF(1233),
      vF = pF.n(oF),
      WF = pF(36104),
      tF = pF(54685),
      KF = pF(54690),
      zF = pF(1429);

    function CF(FF) {
      return WF.f.openMobLineup(FF)
    }
    const qF = (0, HF.memo)((function(FF) {
      let {
        players: jF,
        className: pF
      } = FF;
      const oF = (0, HF.useRef)(null),
        WF = (0, HF.useMemo)((() => jF.map((FF => {
          let {
            cosmetics: jF,
            size: pF,
            heldGun: HF
          } = FF;
          return {
            cosmetics: jF,
            size: pF,
            nD: HF.name,
            animation: HF.aimed ? tF.d : tF.g
          }
        }))), [jF]),
        qF = function(FF) {
          const [jF, pF] = (0, HF.useState)([]);
          return (0, HF.useEffect)((() => {
            pF(FF.map((() => !1)));
            const jF = FF.map(((FF, jF) => {
              let {
                showAfterMs: HF
              } = FF;
              return window.setTimeout((() => {
                pF((FF => FF.map(((FF, pF) => FF || pF === jF))))
              }), HF)
            }));
            return () => {
              for (const FF of jF) window.clearTimeout(FF)
            }
          }), [FF]), jF
        }(jF),
        gF = (0, HF.useMemo)((() => ({
          figures: WF,
          shown: qF
        })), [WF, qF]);
      return (0, KF.d)(oF, CF, gF), (0, zF.jsx)("div", {
        className: vF()("MobPreview", pF),
        ref: oF
      })
    }))
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);