export const id = 300;
export const ids = [300];
export const modules = {
  41735: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => ye
    });
    var Me = Ne(64),
      qe = Ne(5714);

    function ye(ee, Pe, Ne) {
      const ye = (0, Me.useRef)(null),
        {
          width: Ye,
          height: te
        } = (0, qe.b)(ee);
      (0, Me.useEffect)((() => {
        const Ne = Pe(ee.current);
        return ye.current = Ne, () => {
          Ne.close(), ye.current = null
        }
      }), [ee, Pe]), (0, Me.useEffect)((() => {
        Ye <= 0 || te <= 0 || ye.current.resize(Ye, te)
      }), [Ye, te]), (0, Me.useEffect)((() => {
        ye.current.show(Ne)
      }), [Ne])
    }
  },
  41703: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => Re,
      f: () => xe,
      i: () => le
    });
    var Me = Ne(41715),
      qe = Ne(41709);

    function ye(ee, Pe) {
      let [Ne, Me, qe] = ee;
      return [0, .5, 1].map((ee => ({
        timeFraction: ee,
        rotation: {
          iy: "catmull-rom-spline",
          point: [Ne, Me, qe + (.5 === ee ? Pe : 0)]
        }
      })))
    }

    function Ye(ee, Pe, Ne) {
      return {
        gy: 3200,
        loop: !0,
        By: {
          Root: {
            timeline: [0, .5, 1].map((ee => ({
              timeFraction: ee,
              position: {
                iy: "catmull-rom-spline",
                point: [0, .5 === ee ? .18 : 0, 0]
              }
            })))
          },
          HeadMesh: {
            timeline: [0, .25, .75, 1].map((ee => ({
              timeFraction: ee,
              rotation: {
                iy: "catmull-rom-spline",
                point: [0, .25 === ee ? .12 : .75 === ee ? -.12 : 0, 0]
              }
            })))
          },
          ArmLeftMesh: {
            timeline: ye(ee, Ne)
          },
          ArmRightMesh: {
            timeline: ye(Pe, -Ne)
          }
        }
      }
    }
    const te = Ye([0, 0, 0], [0, 0, 0], .07),
      le = (0, qe.e)((0, Me.d)(te), "mobIdle"),
      se = Ye([-.2 * Math.PI, -.15 * Math.PI, 0], [-.1 * Math.PI, .18 * Math.PI, 0], .02),
      Qe = Ye([-.4 * Math.PI, -.15 * Math.PI, 0], [-.3 * Math.PI, .18 * Math.PI, 0], .02),
      xe = (0, qe.e)((0, Me.d)(se), "gunReady"),
      Re = (0, qe.e)((0, Me.d)(Qe), "gunAimed")
  },
  41709: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => qe,
      i: () => ye
    });
    const Me = new WeakMap;

    function qe(ee, Pe) {
      return Me.set(ee, Pe), ee
    }

    function ye(ee) {
      var Pe;
      return null !== (Pe = Me.get(ee)) && void 0 !== Pe ? Pe : null
    }
  },
  39e3: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => Ye,
      f: () => Qe
    });
    var Me = Ne(2080),
      qe = Ne(4885),
      ye = Ne(4900);

    function Ye(ee) {
      var Pe;
      return {
        ...qe.d.store,
        yaw: qe.d.store.yaw + (null !== (Pe = Me.e[ee].previewYaw) && void 0 !== Pe ? Pe : 0)
      }
    }

    function te(ee, Pe) {
      ee instanceof Promise ? ee.then(Pe).catch((ee => {
        console.error("Couldn't open the preview", ee)
      })) : Pe(ee)
    }
    class le {
      constructor(ee) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, te(ee, (ee => {
          this.closed ? ee.close() : (this.opened = ee, null !== this.size && ee.resize(this.size.width, this.size.height), null !== this.view && ee.show(this.view))
        }))
      }
      show(ee) {
        var Pe;
        this.view = ee, null === (Pe = this.opened) || void 0 === Pe || Pe.show(ee)
      }
      resize(ee, Pe) {
        var Ne;
        this.size = {
          width: ee,
          height: Pe
        }, null === (Ne = this.opened) || void 0 === Ne || Ne.resize(ee, Pe)
      }
      close() {
        var ee;
        this.closed = !0, null === (ee = this.opened) || void 0 === ee || ee.close(), this.opened = null
      }
    }
    class se {
      constructor(ee) {
        this.ready = void 0, this.opened = null, this.size = null, this.cosmetics = new Map, this.armour = null, this.parked = !1, this.still = !1, this.sceneShown = !1, this.closed = !1, this.ready = Promise.resolve(ee).then((ee => ee.ready)), te(ee, (ee => {
          if (this.closed) ee.close();
          else {
            this.opened = ee, null !== this.size && ee.resize(...this.size);
            for (const [Pe, Ne] of this.cosmetics) ee.setCosmetic(Pe, Ne);
            null !== this.armour && ee.setArmour(this.armour), this.still && ee.setStill(!0), this.sceneShown && ee.showScene(!0), this.parked && ee.setParked(!0)
          }
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var ee, Pe;
        return null !== (ee = null === (Pe = this.opened) || void 0 === Pe ? void 0 : Pe.isReady()) && void 0 !== ee && ee
      }
      setCosmetic(ee, Pe) {
        var Ne;
        this.cosmetics.set(ee, Pe), null === (Ne = this.opened) || void 0 === Ne || Ne.setCosmetic(ee, Pe)
      }
      setNametag(ee) {
        var Pe;
        null === (Pe = this.opened) || void 0 === Pe || Pe.setNametag(ee)
      }
      playEmote(ee) {
        var Pe;
        null === (Pe = this.opened) || void 0 === Pe || Pe.playEmote(ee)
      }
      setArmour(ee) {
        var Pe;
        this.armour = ee, null === (Pe = this.opened) || void 0 === Pe || Pe.setArmour(ee)
      }
      showScene(ee) {
        var Pe;
        this.sceneShown = ee, null === (Pe = this.opened) || void 0 === Pe || Pe.showScene(ee)
      }
      setParked(ee) {
        var Pe;
        this.parked = ee, null === (Pe = this.opened) || void 0 === Pe || Pe.setParked(ee)
      }
      setStill(ee) {
        var Pe;
        this.still = ee, null === (Pe = this.opened) || void 0 === Pe || Pe.setStill(ee)
      }
      setOrbit(ee) {
        var Pe;
        null === (Pe = this.opened) || void 0 === Pe || Pe.setOrbit(ee)
      }
      resetCamera() {
        var ee;
        null === (ee = this.opened) || void 0 === ee || ee.resetCamera()
      }
      setZoom(ee) {
        var Pe;
        null === (Pe = this.opened) || void 0 === Pe || Pe.setZoom(ee)
      }
      async untilDrawn(ee) {
        var Pe;
        await this.ready, await (null === (Pe = this.opened) || void 0 === Pe ? void 0 : Pe.untilDrawn(ee))
      }
      drawWaitState() {
        var ee, Pe, Ne;
        return null === this.opened ? {
          opened: "false"
        } : null !== (ee = null === (Pe = (Ne = this.opened).drawWaitState) || void 0 === Pe ? void 0 : Pe.call(Ne)) && void 0 !== ee ? ee : {}
      }
      cantDraw() {
        var ee, Pe, Ne;
        return null !== (ee = null === (Pe = this.opened) || void 0 === Pe || null === (Ne = Pe.cantDraw) || void 0 === Ne ? void 0 : Ne.call(Pe)) && void 0 !== ee && ee
      }
      resize() {
        for (var ee, Pe = arguments.length, Ne = new Array(Pe), Me = 0; Me < Pe; Me++) Ne[Me] = arguments[Me];
        this.size = Ne, null === (ee = this.opened) || void 0 === ee || ee.resize(...Ne)
      }
      close() {
        var ee;
        this.closed = !0, null === (ee = this.opened) || void 0 === ee || ee.close(), this.opened = null
      }
    }
    const Qe = new class {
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
        return new le(this.current().openMob(ee))
      }
      openPet(ee) {
        return new le(this.current().openPet(ee))
      }
      openMobLineup(ee) {
        return new le(this.current().openMobLineup(ee))
      }
      client() {
        return this.current().client
      }
      sharesCharacter() {
        return !0 === this.current().sharesCharacter
      }
      openCharacter(ee, Pe) {
        return new se(this.current().openCharacter(ee, Pe))
      }
    };
    (0, ye.f)((() => Qe.client()))
  },
  38992: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => Me.d,
      e: () => Ye,
      f: () => Me.f
    });
    var Me = Ne(39e3);
    class qe {
      constructor(ee) {
        this.load = ee, this.loaded = null, this.loading = null
      }
      run(ee) {
        return null !== this.loaded ? ee(this.loaded) : (this.loading ??= this.load().then((ee => (this.loaded = ee, ee)), (ee => {
          throw this.loading = null, ee
        })), this.loading.then(ee))
      }
    }
    class ye {
      constructor() {
        this.client = "js", this.sharesCharacter = !0, this.mobScene = new qe((() => Promise.all([Ne.e(104), Ne.e(139), Ne.e(105), Ne.e(107), Ne.e(106), Ne.e(108), Ne.e(103), Ne.e(366), Ne.e(341), Ne.e(340), Ne.e(110), Ne.e(260), Ne.e(137), Ne.e(227), Ne.e(328), Ne.e(178), Ne.e(169), Ne.e(365), Ne.e(363), Ne.e(109), Ne.e(364), Ne.e(127), Ne.e(177)]).then((() => Ne(44603))))), this.characterScene = new qe((() => Promise.all([Ne.e(104), Ne.e(139), Ne.e(105), Ne.e(107), Ne.e(106), Ne.e(108), Ne.e(103), Ne.e(219), Ne.e(366), Ne.e(341), Ne.e(340), Ne.e(110), Ne.e(260), Ne.e(296), Ne.e(137), Ne.e(227), Ne.e(328), Ne.e(132), Ne.e(178), Ne.e(169), Ne.e(365), Ne.e(363), Ne.e(109), Ne.e(364), Ne.e(127), Ne.e(226)]).then((() => Ne(45513)))))
      }
      openMob(ee) {
        return this.mobScene.run((Pe => Pe.openMobPreview(ee)))
      }
      openPet(ee) {
        return this.mobScene.run((Pe => Pe.openPetPreview(ee)))
      }
      openMobLineup(ee) {
        return this.mobScene.run((Pe => Pe.openMobLineupPreview(ee)))
      }
      openCharacter(ee, Pe) {
        return this.characterScene.run((Ne => Ne.openCharacterPreview(ee, Pe)))
      }
    }

    function Ye(ee) {
      return Me.f.openMobLineup(ee)
    }
    Me.f.setDefaultHost((() => new ye))
  },
  68517: (ee, Pe, Ne) => {
    Ne.r(Pe), Ne.d(Pe, {
      FrontlineMvpLineup: () => Qe
    });
    var Me = Ne(64),
      qe = Ne(1373),
      ye = Ne.n(qe),
      Ye = Ne(38992),
      te = Ne(41703),
      le = Ne(41735),
      se = Ne(1411);
    const Qe = (0, Me.memo)((function(ee) {
      let {
        players: Pe,
        className: Ne
      } = ee;
      const qe = (0, Me.useRef)(null),
        Qe = (0, Me.useMemo)((() => Pe.map((ee => {
          let {
            cosmetics: Pe,
            size: Ne,
            heldGun: Me
          } = ee;
          return {
            cosmetics: Pe,
            size: Ne,
            aK: Me.name,
            animation: Me.aimed ? te.e : te.f
          }
        }))), [Pe]),
        xe = function(ee) {
          const [Pe, Ne] = (0, Me.useState)([]);
          return (0, Me.useEffect)((() => {
            Ne(ee.map((() => !1)));
            const Pe = ee.map(((ee, Pe) => {
              let {
                showAfterMs: Me
              } = ee;
              return window.setTimeout((() => {
                Ne((ee => ee.map(((ee, Ne) => ee || Ne === Pe))))
              }), Me)
            }));
            return () => {
              for (const ee of Pe) window.clearTimeout(ee)
            }
          }), [ee]), Pe
        }(Pe),
        Re = (0, Me.useMemo)((() => ({
          figures: Qe,
          shown: xe
        })), [Qe, xe]);
      return (0, le.d)(qe, Ye.e, Re), (0, se.jsx)("div", {
        className: ye()("MobPreview", Ne),
        ref: qe
      })
    }))
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);