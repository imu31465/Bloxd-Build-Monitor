export const id = 169;
export const ids = [169, 278];
export const modules = {
  42468: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => aU,
      c: () => SU
    });
    eU(39341);
    var nU = eU(70),
      FU = eU(1970),
      OU = eU(2690),
      pU = eU(2742),
      KU = eU(15),
      TU = eU(4340),
      wU = eU(42474),
      qU = eU(42482),
      uU = eU(39323),
      AU = eU(39336),
      lU = eU(39350),
      JU = eU(39345);
    var WU = eU(1435);
    const aU = (0, nU.memo)((function() {
      var UU;
      const {
        isTouchScreen: jU,
        clientEscMenuOptions: eU,
        scriptedCameraFacing: OU,
        crosshairShownOverride: aU,
        crosshairGameView: fU
      } = (0, KU.p)(["isTouchScreen", "clientEscMenuOptions", "scriptedCameraFacing", "crosshairShownOverride", "crosshairGameView"]), tU = (0, TU.h)("gunshotOrigin"), HU = (0, nU.useRef)(null), DU = (0, nU.useRef)(!1), [RU, LU] = (0, nU.useState)(zU);
      (0, FU.f)("cameraZoomSet", LU), (0, nU.useEffect)((() => {
        LU(zU())
      }), []);
      const cU = (0, pU.j)("heldItemAim"),
        NU = (0, lU.l)(),
        XU = (0, TU.h)("_spectatorHud"),
        EU = null !== (UU = null === XU || void 0 === XU ? void 0 : XU.watchingId) && void 0 !== UU ? UU : null,
        BU = !0 === (null === XU || void 0 === XU ? void 0 : XU.close),
        ZU = null === XU || void 0 === XU ? void 0 : XU.viewedCrosshair,
        rU = null === XU || void 0 === XU ? void 0 : XU.holdsGun,
        YU = (0, nU.useMemo)((() => function(UU, jU) {
          if (null === UU || void 0 === UU || null === UU.watchingId || !UU.close) return null;
          const eU = void 0 === UU.viewedCrosshair ? null : (0, JU.g)(UU.viewedCrosshair);
          return {
            settings: null !== eU && void 0 !== eU ? eU : jU,
            gun: !0 === UU.holdsGun
          }
        }({
          watchingId: EU,
          close: BU,
          viewedCrosshair: ZU,
          holdsGun: rU
        }, NU)), [EU, BU, ZU, rU, NU]),
        IU = null === YU ? cU.gun : YU.gun,
        GU = null === YU ? NU : YU.settings,
        hU = (0, nU.useRef)(GU);
      hU.current = GU;
      const VU = (0, nU.useRef)(!0);
      VU.current = null === YU;
      const [yU, iU] = (0, nU.useState)(!1);
      (0, nU.useEffect)((() => (0, qU.f)("crosshairAccuracy", SU)), []), (0, FU.f)("mouseState", (UU => {
        var jU;
        let {
          isDown: eU
        } = UU;
        const nU = eU && VU.current;
        DU.current = nU, null === (jU = HU.current) || void 0 === jU || jU.call(HU, nU), "shapes" === hU.current.style && iU(nU)
      }));
      const gU = (0, uU.e)(jU, eU.touchActionButtons),
        QU = (0, wU.c)(fU, aU);
      if (null !== YU) {
        if (!1 === QU) return null
      } else {
        if (!(null !== QU && void 0 !== QU ? QU : (0, wU.j)(cU, RU > 1, gU, tU))) return null;
        if ("movement" === OU || "cursor" === OU) return null
      }
      return (0, WU.jsxs)(WU.Fragment, {
        children: [IU && (0, WU.jsx)(oU, {
          custom: GU.forGuns && "shapes" === GU.style ? GU : null,
          touch: jU,
          watched: null !== YU
        }), !IU && (0, WU.jsx)(AU.e, {
          settings: GU,
          touch: jU,
          pressRef: HU,
          pressed: "shapes" === GU.style ? yU : DU.current
        })]
      })
    }));

    function zU() {
      return OU.gameBridge.lookup("cameraZoom", null)
    }
    const fU = [{
        current: null
      }, {
        current: null
      }, {
        current: null
      }, {
        current: null
      }],
      tU = {
        current: null
      },
      HU = {
        current: null
      };
    let DU = 0,
      RU = 0,
      LU = !1;

    function SU(UU) {
      RU = UU, fU[0].current || tU.current || HU.current ? XU(cU()) : DU = UU
    }

    function cU() {
      return LU ? 0 : RU
    }

    function NU(UU) {
      return ((0, wU.f)(UU) - (0, wU.f)(0)) * window.innerHeight / 100
    }

    function XU(UU) {
      var jU;
      if (null === (jU = HU.current) || void 0 === jU || jU.call(HU, NU(UU)), fU[0].current) {
        const jU = `${(0,wU.f)(UU)}vh`;
        fU[0].current.style.transform = `translateX(calc(0px - ${jU}))`, fU[1].current.style.transform = `translateX(calc(0px + ${jU}))`, fU[2].current.style.transform = `translateY(calc(0px - ${jU}))`, fU[3].current.style.transform = `translateY(calc(0px + ${jU}))`
      }
      tU.current && (tU.current.style.filter = `blur(${Math.round(UU/10)}px)`)
    }

    function oU(UU) {
      let {
        custom: jU,
        touch: eU,
        watched: OU
      } = UU;
      const pU = (0, FU.i)("aimingOverlay", "none"),
        KU = "1.2vh",
        TU = "0.3vh";
      (0, nU.useEffect)((() => {
        DU && !LU && XU(DU)
      }), []);
      const wU = (0, nU.useRef)(null !== jU),
        qU = (0, nU.useRef)(!1);
      return (0, nU.useLayoutEffect)((() => {
        var UU;
        (LU = OU, jU) ? null === (UU = HU.current) || void 0 === UU || UU.call(HU, NU(cU())): (wU.current || OU || qU.current) && XU(cU());
        wU.current = null !== jU, qU.current = OU
      }), [jU, OU]), (0, nU.useLayoutEffect)((() => () => {
        LU = !1
      }), []), (0, WU.jsxs)(WU.Fragment, {
        children: ["sniper" === pU && (0, WU.jsxs)("div", {
          ref: tU,
          className: "GunCrosshairOverlayWrapper",
          children: [(0, WU.jsx)("div", {
            className: "GunCrosshairOverlay"
          }), (0, WU.jsx)("div", {
            className: "GunCrosshairOverlayLine1"
          }), (0, WU.jsx)("div", {
            className: "GunCrosshairOverlayLine2"
          }), (0, WU.jsx)("div", {
            className: "GunCrosshairOverlayDot"
          })]
        }), (0, WU.jsxs)("div", {
          className: "GunCrosshairWrapper",
          style: {
            opacity: "sniper" === pU ? 0 : 1
          },
          children: [jU && (0, WU.jsx)(AU.e, {
            settings: jU,
            touch: eU,
            spreadRef: HU
          }), !jU && (0, WU.jsxs)(WU.Fragment, {
            children: [(0, WU.jsx)("div", {
              className: "GunCrosshair",
              style: {
                width: KU,
                height: TU,
                top: "49.85vh",
                left: "calc(50vw - 0.6vh)"
              },
              ref: fU[0]
            }), (0, WU.jsx)("div", {
              className: "GunCrosshair",
              style: {
                width: KU,
                height: TU,
                top: "49.85vh",
                left: "calc(50vw - 0.6vh)"
              },
              ref: fU[1]
            }), (0, WU.jsx)("div", {
              className: "GunCrosshair",
              style: {
                width: TU,
                height: KU,
                top: "49.4vh",
                left: "calc(50vw - 0.15vh)"
              },
              ref: fU[2]
            }), (0, WU.jsx)("div", {
              className: "GunCrosshair",
              style: {
                width: TU,
                height: KU,
                top: "49.4vh",
                left: "calc(50vw - 0.15vh)"
              },
              ref: fU[3]
            })]
          })]
        })]
      })
    }
  },
  42474: (UU, jU, eU) => {
    function nU(UU, jU, eU, nU) {
      return !(eU && !UU.aimable) && (!jU || UU.gun && "head" !== nU)
    }

    function FU(UU) {
      return Math.max(.1 * UU, 1)
    }

    function OU(UU, jU) {
      return !UU && jU
    }
    eU.d(jU, {
      c: () => OU,
      f: () => FU,
      j: () => nU
    })
  },
  42482: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => KU,
      f: () => pU
    });
    let nU = null;
    const FU = {
        crosshairAccuracy: [],
        turnDamageIndicators: [],
        turnSoundCues: []
      },
      OU = {
        crosshairAccuracy: UU => {
          const jU = FU.crosshairAccuracy.at(-1);
          jU ? jU.hook(UU) : nU = UU
        },
        turnDamageIndicators: UU => {
          var jU;
          null === (jU = FU.turnDamageIndicators.at(-1)) || void 0 === jU || jU.hook(UU)
        },
        turnSoundCues: UU => {
          var jU;
          null === (jU = FU.turnSoundCues.at(-1)) || void 0 === jU || jU.hook(UU)
        }
      };

    function pU(UU, jU) {
      const eU = {
          hook: jU
        },
        pU = FU[UU];
      if (pU.push(eU), "crosshairAccuracy" === UU && null !== nU) {
        const UU = nU;
        nU = null, OU.crosshairAccuracy(UU)
      }
      return () => {
        const UU = pU.indexOf(eU); - 1 !== UU && pU.splice(UU, 1)
      }
    }

    function KU() {
      return OU
    }
  },
  13028: (UU, jU, eU) => {
    function nU(UU, jU) {
      return 0 === UU.length ? 0 : UU[Math.min(UU.length - 1, Math.floor(jU * UU.length))]
    }

    function FU(UU) {
      return UU.toFixed(1)
    }
    eU.d(jU, {
      c: () => FU,
      d: () => nU
    })
  },
  38943: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => FU
    });
    var nU = eU(3454);

    function FU(UU) {
      return UU === (0, nU.h)().WG ? (0, nU.h)().rG : UU
    }
  },
  38931: (UU, jU, eU) => {
    eU.r(jU), eU.d(jU, {
      soundManager: () => XU,
      soundVolumes: () => SU
    });
    var nU = eU(13544),
      FU = eU(938),
      OU = eU(8051),
      pU = eU(13538),
      KU = eU(38939),
      TU = eU(38993),
      wU = eU(38943),
      qU = eU(486),
      uU = eU.n(qU),
      AU = eU(3454),
      lU = eU(38984),
      JU = eU(22),
      WU = eU(15),
      aU = eU(38947),
      zU = eU(38949),
      fU = eU(38957),
      tU = eU(38959),
      HU = eU(38969),
      DU = eU(38974),
      RU = eU(38980);
    const LU = new Set(["note"]),
      SU = {
        gunHeadshot: .96,
        bulletShellBounce: .18,
        firstPersonReload: .24,
        thirdPersonReload: .08,
        gunShot: .4
      };
    const cU = {
      stop: () => cU,
      fade: () => cU,
      rate: () => cU,
      stopsAtOnce: () => !1,
      isAlive: () => !1,
      getDurationMs: () => 0,
      getVolume: () => 0,
      getRelativeVolume: () => 0,
      setRelativeVolume: () => cU,
      setPannerAttr: () => cU,
      setPosition: () => cU,
      setMuffle: () => cU
    };
    class NU {
      constructor(UU, jU) {
        this._howl = void 0, this._volumeMultiplier = void 0, this._loadFailed = !1, this._unloaded = !1, this._volumeMultiplier = new TU.e, this._volumeMultiplier.setMultiplierType("globalVolume", jU), this._howl = (0, KU.countDecodesAs)(new OU.Howl({
          src: [...(0, nU.r)(UU).src],
          pool: 15
        }), "sound"), this._howl.once("loaderror", (() => {
          this._loadFailed = !0
        }))
      }
      play() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const jU = this._howl.play(pU.b);
        UU && this._howl.loop(!0, jU);
        let eU = 1;
        (0, pU.c)(this._howl, this._volumeMultiplier.getTotalMultipliedVal(), jU);
        const nU = {
          stop: () => {
            var UU;
            return null === (UU = this.liveHowl()) || void 0 === UU || UU.stop(jU), nU
          },
          fade: (UU, eU, FU) => {
            var OU;
            return null === (OU = this.liveHowl()) || void 0 === OU || OU.fade(UU, eU, FU, jU), nU
          },
          rate: UU => {
            var eU;
            return null === (eU = this.liveHowl()) || void 0 === eU || eU.rate(UU, jU), nU
          },
          stopsAtOnce: () => this._howl.playing(jU) && !this._howl._playLock,
          isAlive: () => {
            const UU = this._howl._soundById(jU);
            return !this._loadFailed && !!UU && !UU._ended
          },
          getDurationMs: () => this._howl._soundById(jU) ? 1e3 * this._howl.duration(jU) / this._howl.rate(jU) : 0,
          getVolume: () => eU * this._volumeMultiplier.getTotalMultipliedVal(),
          getRelativeVolume: () => eU,
          setRelativeVolume: UU => {
            if (UU > 1) throw new Error("Volume should be <= 1");
            eU = WU.e.get("soundOnFromAd") ? UU : 0;
            const FU = this.liveHowl();
            return FU && (0, pU.c)(FU, Math.min(1, eU * this._volumeMultiplier.getTotalMultipliedVal()), jU), nU
          },
          setPannerAttr: UU => {
            let {
              coneInnerAngle: eU,
              coneOuterAngle: FU = 360,
              coneOuterGain: OU,
              distanceModel: pU,
              maxDistance: KU,
              panningModel: TU,
              refDistance: wU,
              rolloffFactor: qU
            } = UU;
            return this._setPannerAttr({
              id: jU,
              coneInnerAngle: eU,
              coneOuterAngle: FU,
              coneOuterGain: OU,
              distanceModel: pU,
              maxDistance: KU,
              panningModel: TU,
              refDistance: wU,
              rolloffFactor: qU
            }), nU
          },
          setPosition: UU => {
            var eU;
            return null === (eU = this.liveHowl()) || void 0 === eU || eU.pos(UU[2], UU[1], UU[0], jU), nU
          },
          setMuffle: UU => {
            const eU = this.liveHowl();
            return eU && (0, RU.c)(eU, jU, UU), nU
          }
        };
        return nU
      }
      liveHowl() {
        return this._unloaded ? null : this._howl
      }
      loaded() {
        return "loaded" === this._howl.state()
      }
      unloadOnceIdle() {
        (0, pU.f)(this._howl, (() => {
          this._unloaded = !0
        }))
      }
      setGlobalVolume(UU) {
        this._volumeMultiplier.setMultiplierType("globalVolume", UU), this._howl.volume(UU)
      }
      _setPannerAttr(UU) {
        let {
          id: jU,
          coneInnerAngle: eU = 360,
          coneOuterAngle: nU = 360,
          coneOuterGain: FU = 0,
          distanceModel: OU = "inverse",
          maxDistance: pU = 1e3,
          panningModel: KU = "HRTF",
          refDistance: TU = lU.e,
          rolloffFactor: wU = 1
        } = UU;
        const qU = this.liveHowl();
        if (null === qU) return;
        qU.pannerAttr({
          coneOuterAngle: nU
        }, jU);
        const uU = {
          coneInnerAngle: eU,
          coneOuterAngle: nU,
          coneOuterGain: FU,
          distanceModel: OU,
          maxDistance: pU,
          panningModel: KU,
          refDistance: TU,
          rolloffFactor: wU
        };
        qU.pannerAttr(uU, jU)
      }
    }
    const XU = new class {
      constructor() {
        this.stereoSounds = {}, this.spatialSounds = {}, this.spatialVoices = new aU.d, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, JU.m.subscribe("appManagerUpdated|soundVolume", (UU => {
          const jU = Object.values(this.stereoSounds).concat(Object.values(this.spatialSounds));
          for (const eU of jU) eU.setGlobalVolume(UU)
        }))
      }
      play(UU, jU) {
        var eU;
        let OU, pU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null === (eU = (0, AU.h)()) || void 0 === eU ? void 0 : eU.rG,
          KU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : lU.d,
          TU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : lU.e,
          qU = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        var JU;
        (0, AU.h)() ? OU = !!Array.isArray(pU) || (0, wU.b)(pU) !== (null === (JU = (0, AU.h)()) || void 0 === JU ? void 0 : JU.rG): OU = !1;
        const WU = (0, nU.j)(UU),
          zU = this.loadSound(OU ? this.spatialSounds : this.stereoSounds, UU);
        if (!OU) {
          const UU = zU.play(qU);
          return UU.setRelativeVolume(jU), UU
        }
        const fU = (0, AU.h)(),
          tU = Array.isArray(pU) ? pU : fU.OE.jR(pU),
          HU = fU.OE.jR(fU.rG);
        if (!tU || uU().sqrDist(tU, HU) > KU * KU) return cU;
        let RU;
        if (!qU) {
          if (!this.spatialVoices.admit({
              group: LU.has(WU) ? null : (0, aU.h)(UU),
              loudness: (0, aU.f)(jU, uU().Xq(tU, HU), TU),
              startMs: performance.now(),
              getDurationMs: () => {
                var UU, jU;
                return null !== (UU = null === (jU = RU) || void 0 === jU ? void 0 : jU.getDurationMs()) && void 0 !== UU ? UU : 0
              },
              isAlive: () => {
                var UU, jU;
                return null !== (UU = null === (jU = RU) || void 0 === jU ? void 0 : jU.isAlive()) && void 0 !== UU && UU
              },
              canStop: () => {
                var UU, jU;
                return null !== (UU = null === (jU = RU) || void 0 === jU ? void 0 : jU.stopsAtOnce()) && void 0 !== UU && UU
              },
              stop: () => {
                var UU;
                null === (UU = RU) || void 0 === UU || UU.stop()
              }
            })) return cU
        }
        return RU = zU.play(qU), RU.setRelativeVolume(jU), RU.setPannerAttr({
          refDistance: TU
        }), RU.setPosition([tU[0], tU[1] + FU.g.Tl * FU.g.playerEyeToHeightRatio, tU[2]]), !qU && (0, DU.m)() && (0, DU.i)(WU, UU, tU[0] - HU[0], tU[2] - HU[2]), RU
      }
      preload(UU) {
        const jU = (0, nU.m)(UU) ? [UU] : (0, nU.t)(UU);
        if (0 === jU.length) throw new Error(`Invalid sound name ${UU} (no sound has it or starts with it)`);
        for (const eU of jU) this.loadSound(this.stereoSounds, eU)
      }
      preloadAtIdle(UU) {
        let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : tU.e;
        const eU = UU.filter((UU => !this.idlePreloads.has(UU)));
        for (const FU of eU) this.idlePreloads.add(FU);
        const nU = this.idlePreloadGeneration;
        (0, fU.b)(eU, {
          ...jU,
          ZU: () => nU !== this.idlePreloadGeneration,
          fetchFile: UU => {
            this.idlePreloads.delete(UU);
            try {
              return this.preload(UU), Promise.resolve()
            } catch (jU) {
              return Promise.reject(jU)
            }
          }
        })
      }
      loadSound(UU, jU) {
        const eU = UU[jU];
        if (eU) return eU;
        const FU = this.makeSound(UU, jU);
        for (const pU of null !== (OU = (0, nU.q)(jU)) && void 0 !== OU ? OU : []) {
          var OU;
          UU[pU] || this.makeSound(UU, pU)
        }
        return FU
      }
      makeSound(UU, jU) {
        (0, tU.i)(jU);
        const eU = new NU(jU, WU.e.get("soundVolume"));
        return UU[jU] = eU, eU
      }
      freeSoundsAfterGame() {
        (0, HU.d)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
      }
      freeSounds() {
        for (const UU of [this.stereoSounds, this.spatialSounds])
          for (const [jU, eU] of Object.entries(UU)) !zU.d.has((0, nU.j)(jU)) && eU.loaded() && (eU.unloadOnceIdle(), delete UU[jU])
      }
    }
  },
  42571: (UU, jU, eU) => {
    function nU(UU, jU) {
      var eU, nU, FU, OU, pU, KU, TU, wU;
      return UU.name === jU.name && ((null === (eU = UU.attributes) || void 0 === eU || null === (nU = eU.customAttributes) || void 0 === nU ? void 0 : nU.stackKey) === (null === (FU = jU.attributes) || void 0 === FU || null === (OU = FU.customAttributes) || void 0 === OU ? void 0 : OU.stackKey) && (!0 !== (null === (pU = UU.attributes) || void 0 === pU || null === (KU = pU.customAttributes) || void 0 === KU ? void 0 : KU.unstackable) && !0 !== (null === (TU = jU.attributes) || void 0 === TU || null === (wU = TU.customAttributes) || void 0 === wU ? void 0 : wU.unstackable)))
    }
    eU.d(jU, {
      d: () => nU
    })
  },
  42736: (UU, jU, eU) => {
    function nU(UU) {
      return UU.includes("Leaf Bed")
    }

    function FU(UU) {
      return / Bed(?: Head)?(?:\||$)/.test(UU) && !nU(UU)
    }

    function OU(UU) {
      return UU.includes(" Strongbed")
    }

    function pU(UU) {
      return nU(UU) || FU(UU) || OU(UU)
    }
    eU.d(jU, {
      c: () => pU,
      g: () => nU,
      i: () => OU,
      l: () => FU
    })
  },
  42733: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => KU
    });
    var nU = eU(42736),
      FU = eU(9945);
    let OU = null;

    function pU() {
      if (null !== OU) return OU;
      const UU = [],
        jU = [],
        eU = [],
        pU = [];
      for (const OU of Object.keys(FU.p))(0, nU.g)(OU) ? UU.push(OU) : (0, nU.l)(OU) && jU.push(OU), (0, nU.i)(OU) && eU.push(OU), (OU.includes(" Bed Head") || OU.includes(" Strongbed Head")) && pU.push(OU);
      return OU = {
        leafBeds: UU,
        woolBeds: jU,
        strongBeds: eU,
        beds: [...UU, ...jU, ...eU],
        bedHeads: pU
      }, OU
    }
    const KU = {
      get leafBeds() {
        return pU().leafBeds
      },
      get woolBeds() {
        return pU().woolBeds
      },
      get strongBeds() {
        return pU().strongBeds
      },
      get beds() {
        return pU().beds
      },
      get bedHeads() {
        return pU().bedHeads
      },
      blockRemoveActionRoots: ["Chest", "Loot Chest", "Iron Chest", "Mailbox", "Bookshelf", "Empty Bookshelf"]
    }
  },
  9768: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => pU,
      f: () => FU,
      h: () => TU,
      i: () => OU,
      m: () => wU,
      q: () => nU,
      u: () => KU
    });
    let nU = function(UU) {
        return UU[UU.DEFAULT = 0] = "DEFAULT", UU[UU.BOAT = 1] = "BOAT", UU[UU.GLIDER = 2] = "GLIDER", UU[UU.BALLOON = 3] = "BALLOON", UU[UU.SLEEPING = 4] = "SLEEPING", UU[UU.RIDING_MOB = 5] = "RIDING_MOB", UU[UU.CAR = 6] = "CAR", UU[UU.HOVERCRAFT = 7] = "HOVERCRAFT", UU
      }({}),
      FU = function(UU) {
        return UU[UU.WOOD = 0] = "WOOD", UU[UU.OBSIDIAN = 1] = "OBSIDIAN", UU[UU.SPEED = 2] = "SPEED", UU
      }({}),
      OU = function(UU) {
        return UU[UU.WOOD = 0] = "WOOD", UU[UU.IRON = 1] = "IRON", UU[UU.GOLD = 2] = "GOLD", UU[UU.DIAMOND = 3] = "DIAMOND", UU
      }({}),
      pU = function(UU) {
        return UU[UU.YELLOW = 0] = "YELLOW", UU[UU.WHITE = 1] = "WHITE", UU[UU.RED = 2] = "RED", UU[UU.PURPLE = 3] = "PURPLE", UU[UU.PINK = 4] = "PINK", UU[UU.ORANGE = 5] = "ORANGE", UU[UU.MAGENTA = 6] = "MAGENTA", UU[UU.LIME = 7] = "LIME", UU[UU.LIGHT_GRAY = 8] = "LIGHT_GRAY", UU[UU.LIGHT_BLUE = 9] = "LIGHT_BLUE", UU[UU.GREEN = 10] = "GREEN", UU[UU.GRAY = 11] = "GRAY", UU[UU.CYAN = 12] = "CYAN", UU[UU.BROWN = 13] = "BROWN", UU[UU.BLUE = 14] = "BLUE", UU[UU.BLACK = 15] = "BLACK", UU
      }({}),
      KU = function(UU) {
        return UU[UU.ROTATION_1 = 0] = "ROTATION_1", UU[UU.ROTATION_2 = 1] = "ROTATION_2", UU[UU.ROTATION_3 = 2] = "ROTATION_3", UU[UU.ROTATION_4 = 3] = "ROTATION_4", UU
      }({}),
      TU = function(UU) {
        return UU[UU.KART = 0] = "KART", UU[UU.OFF_ROADER = 1] = "OFF_ROADER", UU[UU.CAR = 2] = "CAR", UU[UU.GOLD_MINING_DRILL = 3] = "GOLD_MINING_DRILL", UU[UU.ARMORED_CAR = 4] = "ARMORED_CAR", UU[UU.IRON_MINING_DRILL = 5] = "IRON_MINING_DRILL", UU[UU.DIAMOND_MINING_DRILL = 6] = "DIAMOND_MINING_DRILL", UU[UU.MOONSTONE_MINING_DRILL = 7] = "MOONSTONE_MINING_DRILL", UU
      }({});
    nU.DEFAULT, nU.BOAT, FU.SPEED, nU.GLIDER, OU.DIAMOND, nU.BALLOON, pU.BLACK, nU.SLEEPING, KU.ROTATION_4, nU.RIDING_MOB, nU.CAR, TU.MOONSTONE_MINING_DRILL, nU.HOVERCRAFT;
    let wU = function(UU) {
      return UU[UU.NORMAL = 0] = "NORMAL", UU[UU.GLIDING = 1] = "GLIDING", UU[UU.FLOATING = 2] = "FLOATING", UU
    }({})
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);