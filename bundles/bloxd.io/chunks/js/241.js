export const id = 241;
export const ids = [241];
export const modules = {
  54957: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => Ee
    });
    var Be = Pe(59),
      fe = Pe(4009);

    function Ee(ee, Me, Pe) {
      const Ee = (0, Be.useRef)(null),
        {
          width: Ne,
          height: Qe
        } = (0, fe.b)(ee);
      (0, Be.useEffect)((() => {
        const Pe = Me(ee.current);
        return Ee.current = Pe, () => {
          Pe.close(), Ee.current = null
        }
      }), [ee, Me]), (0, Be.useEffect)((() => {
        Ne <= 0 || Qe <= 0 || Ee.current.resize(Ne, Qe)
      }), [Ne, Qe]), (0, Be.useEffect)((() => {
        Ee.current.show(Pe)
      }), [Pe])
    }
  },
  54953: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => ke,
      h: () => Ke,
      l: () => Fe
    });
    var Be = Pe(39621),
      fe = Pe(41247);

    function Ee(ee, Me) {
      let [Pe, Be, fe] = ee;
      return [0, .5, 1].map((ee => ({
        timeFraction: ee,
        rotation: {
          eN: "catmull-rom-spline",
          point: [Pe, Be, fe + (.5 === ee ? Me : 0)]
        }
      })))
    }

    function Ne(ee, Me, Pe) {
      return {
        cE: 3200,
        loop: !0,
        sE: {
          Root: {
            timeline: [0, .5, 1].map((ee => ({
              timeFraction: ee,
              position: {
                eN: "catmull-rom-spline",
                point: [0, .5 === ee ? .18 : 0, 0]
              }
            })))
          },
          HeadMesh: {
            timeline: [0, .25, .75, 1].map((ee => ({
              timeFraction: ee,
              rotation: {
                eN: "catmull-rom-spline",
                point: [0, .25 === ee ? .12 : .75 === ee ? -.12 : 0, 0]
              }
            })))
          },
          ArmLeftMesh: {
            timeline: Ee(ee, Pe)
          },
          ArmRightMesh: {
            timeline: Ee(Me, -Pe)
          }
        }
      }
    }
    const Qe = Ne([0, 0, 0], [0, 0, 0], .07),
      Fe = (0, fe.c)((0, Be.h)(Qe), "mobIdle"),
      ge = Ne([-.2 * Math.PI, -.15 * Math.PI, 0], [-.1 * Math.PI, .18 * Math.PI, 0], .02),
      Ue = Ne([-.4 * Math.PI, -.15 * Math.PI, 0], [-.3 * Math.PI, .18 * Math.PI, 0], .02),
      Ke = (0, fe.c)((0, Be.h)(ge), "gunReady"),
      ke = (0, fe.c)((0, Be.h)(Ue), "gunAimed")
  },
  41247: (ee, Me, Pe) => {
    Pe.d(Me, {
      c: () => fe,
      d: () => Ee
    });
    const Be = new WeakMap;

    function fe(ee, Me) {
      return Be.set(ee, Me), ee
    }

    function Ee(ee) {
      var Me;
      return null !== (Me = Be.get(ee)) && void 0 !== Me ? Me : null
    }
  },
  36202: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => Qe,
      f: () => fe,
      j: () => Ke
    });
    var Be = Pe(1820);

    function fe(ee) {
      var Me;
      return {
        ...Qe.store,
        yaw: Qe.store.yaw + (null !== (Me = Be.e[ee].previewYaw) && void 0 !== Me ? Me : 0)
      }
    }
    const Ee = {
        yaw: .61 * Math.PI,
        pitch: Math.PI / 2.05,
        radius: 30,
        target: [0, 0, 0]
      },
      Ne = {
        ...Ee,
        radius: 33,
        target: [0, 3.9, 0]
      },
      Qe = {
        player: Ee,
        store: Ne,
        showcase: {
          ...Ne,
          target: [0, 1.9, 0]
        }
      };

    function Fe(ee, Me) {
      ee instanceof Promise ? ee.then(Me).catch((ee => {
        console.error("Couldn't open the preview", ee)
      })) : Me(ee)
    }
    class ge {
      constructor(ee) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, Fe(ee, (ee => {
          this.closed ? ee.close() : (this.opened = ee, null !== this.size && ee.resize(this.size.width, this.size.height), null !== this.view && ee.show(this.view))
        }))
      }
      show(ee) {
        var Me;
        this.view = ee, null === (Me = this.opened) || void 0 === Me || Me.show(ee)
      }
      resize(ee, Me) {
        var Pe;
        this.size = {
          width: ee,
          height: Me
        }, null === (Pe = this.opened) || void 0 === Pe || Pe.resize(ee, Me)
      }
      close() {
        var ee;
        this.closed = !0, null === (ee = this.opened) || void 0 === ee || ee.close(), this.opened = null
      }
    }
    class Ue {
      constructor(ee) {
        this.ready = void 0, this.opened = null, this.size = null, this.closed = !1, this.ready = Promise.resolve(ee).then((ee => ee.ready)), Fe(ee, (ee => {
          this.closed ? ee.close() : (this.opened = ee, null !== this.size && ee.resize(...this.size))
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var ee, Me;
        return null !== (ee = null === (Me = this.opened) || void 0 === Me ? void 0 : Me.isReady()) && void 0 !== ee && ee
      }
      setCosmetic(ee, Me) {
        var Pe;
        null === (Pe = this.opened) || void 0 === Pe || Pe.setCosmetic(ee, Me)
      }
      setNametag(ee) {
        var Me;
        null === (Me = this.opened) || void 0 === Me || Me.setNametag(ee)
      }
      playEmote(ee) {
        var Me;
        null === (Me = this.opened) || void 0 === Me || Me.playEmote(ee)
      }
      setOrbit(ee) {
        var Me;
        null === (Me = this.opened) || void 0 === Me || Me.setOrbit(ee)
      }
      resetCamera() {
        var ee;
        null === (ee = this.opened) || void 0 === ee || ee.resetCamera()
      }
      async untilDrawn(ee) {
        var Me;
        await this.ready, await (null === (Me = this.opened) || void 0 === Me ? void 0 : Me.untilDrawn(ee))
      }
      resize() {
        for (var ee, Me = arguments.length, Pe = new Array(Me), Be = 0; Be < Me; Be++) Pe[Be] = arguments[Be];
        this.size = Pe, null === (ee = this.opened) || void 0 === ee || ee.resize(...Pe)
      }
      close() {
        var ee;
        this.closed = !0, null === (ee = this.opened) || void 0 === ee || ee.close(), this.opened = null
      }
    }
    const Ke = new class {
      constructor() {
        this.host = null, this.makeDefault = null
      }
      setHost(ee) {
        this.host = ee
      }
      setDefaultHost(ee) {
        this.makeDefault = ee
      }
      current() {
        if (null === this.host) {
          if (null === this.makeDefault) throw new Error("no preview host");
          this.host = this.makeDefault()
        }
        return this.host
      }
      openMob(ee) {
        return new ge(this.current().openMob(ee))
      }
      openPet(ee) {
        return new ge(this.current().openPet(ee))
      }
      openMobLineup(ee) {
        return new ge(this.current().openMobLineup(ee))
      }
      sharesCharacter() {
        return !0 === this.current().sharesCharacter
      }
      openCharacter(ee, Me) {
        return new Ue(this.current().openCharacter(ee, Me))
      }
    }
  },
  36198: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => Be.e,
      g: () => Be.f,
      i: () => Be.j
    });
    var Be = Pe(36202);
    class fe {
      constructor(ee) {
        this.load = ee, this.loaded = null, this.loading = null
      }
      run(ee) {
        return null !== this.loaded ? ee(this.loaded) : (this.loading ??= this.load().then((ee => (this.loaded = ee, ee)), (ee => {
          throw this.loading = null, ee
        })), this.loading.then(ee))
      }
    }
    class Ee {
      constructor() {
        this.sharesCharacter = !0, this.mobScene = new fe((() => Promise.all([Pe.e(89), Pe.e(278), Pe.e(277), Pe.e(302), Pe.e(119), Pe.e(303), Pe.e(93), Pe.e(90), Pe.e(300), Pe.e(91), Pe.e(92), Pe.e(310), Pe.e(304), Pe.e(309), Pe.e(307), Pe.e(299), Pe.e(322), Pe.e(274), Pe.e(290), Pe.e(305), Pe.e(308), Pe.e(95), Pe.e(267), Pe.e(118), Pe.e(280), Pe.e(219), Pe.e(271), Pe.e(136), Pe.e(94), Pe.e(186)]).then((() => Pe(43880))))), this.characterScene = new fe((() => Promise.all([Pe.e(89), Pe.e(278), Pe.e(277), Pe.e(302), Pe.e(119), Pe.e(303), Pe.e(93), Pe.e(90), Pe.e(300), Pe.e(91), Pe.e(92), Pe.e(310), Pe.e(304), Pe.e(309), Pe.e(307), Pe.e(299), Pe.e(322), Pe.e(177), Pe.e(274), Pe.e(290), Pe.e(305), Pe.e(308), Pe.e(95), Pe.e(236), Pe.e(267), Pe.e(118), Pe.e(280), Pe.e(219), Pe.e(271), Pe.e(136), Pe.e(94), Pe.e(291), Pe.e(185)]).then((() => Pe(43973)))))
      }
      openMob(ee) {
        return this.mobScene.run((Me => Me.openMobPreview(ee)))
      }
      openPet(ee) {
        return this.mobScene.run((Me => Me.openPetPreview(ee)))
      }
      openMobLineup(ee) {
        return this.mobScene.run((Me => Me.openMobLineupPreview(ee)))
      }
      openCharacter(ee, Me) {
        return this.characterScene.run((Pe => Pe.openCharacterPreview(ee, Me)))
      }
    }
    Be.j.setDefaultHost((() => new Ee))
  },
  55422: (ee, Me, Pe) => {
    Pe.r(Me), Pe.d(Me, {
      FrontlineMvpLineup: () => Ke
    });
    var Be = Pe(59),
      fe = Pe(1251),
      Ee = Pe.n(fe),
      Ne = Pe(36198),
      Qe = Pe(54953),
      Fe = Pe(54957),
      ge = Pe(1456);

    function Ue(ee) {
      return Ne.i.openMobLineup(ee)
    }
    const Ke = (0, Be.memo)((function(ee) {
      let {
        players: Me,
        className: Pe
      } = ee;
      const fe = (0, Be.useRef)(null),
        Ne = (0, Be.useMemo)((() => Me.map((ee => {
          let {
            cosmetics: Me,
            size: Pe,
            heldGun: Be
          } = ee;
          return {
            cosmetics: Me,
            size: Pe,
            eJ: Be.name,
            animation: Be.aimed ? Qe.d : Qe.h
          }
        }))), [Me]),
        Ke = function(ee) {
          const [Me, Pe] = (0, Be.useState)([]);
          return (0, Be.useEffect)((() => {
            Pe(ee.map((() => !1)));
            const Me = ee.map(((ee, Me) => {
              let {
                showAfterMs: Be
              } = ee;
              return window.setTimeout((() => {
                Pe((ee => ee.map(((ee, Pe) => ee || Pe === Me))))
              }), Be)
            }));
            return () => {
              for (const ee of Me) window.clearTimeout(ee)
            }
          }), [ee]), Me
        }(Me),
        ke = (0, Be.useMemo)((() => ({
          figures: Ne,
          shown: Ke
        })), [Ne, Ke]);
      return (0, Fe.d)(fe, Ue, ke), (0, ge.jsx)("div", {
        className: Ee()("MobPreview", Pe),
        ref: fe
      })
    }))
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);