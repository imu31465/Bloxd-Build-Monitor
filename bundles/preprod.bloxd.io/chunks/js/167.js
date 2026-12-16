export const id = 167;
export const ids = [167, 274];
export const modules = {
  42489: (II, JI, iI) => {
    iI.d(JI, {
      b: () => LI,
      f: () => cI
    });
    iI(38956);
    var pI = iI(66),
      rI = iI(2002),
      mI = iI(2679),
      EI = iI(2734),
      gI = iI(12),
      wI = iI(4376),
      MI = iI(42491),
      uI = iI(42500),
      xI = iI(38920),
      kI = iI(38948),
      eI = iI(38971),
      PI = iI(38968);
    var DI = iI(1453);
    const LI = (0, pI.memo)((function() {
      var II;
      const {
        isTouchScreen: JI,
        clientEscMenuOptions: iI,
        scriptedCameraFacing: mI,
        crosshairShownOverride: LI,
        crosshairGameView: HI
      } = (0, gI.o)(["isTouchScreen", "clientEscMenuOptions", "scriptedCameraFacing", "crosshairShownOverride", "crosshairGameView"]), qI = (0, wI.m)("gunshotOrigin"), hI = (0, pI.useRef)(null), ZI = (0, pI.useRef)(!1), [KI, yI] = (0, pI.useState)(XI);
      (0, rI.d)("cameraZoomSet", yI), (0, pI.useEffect)((() => {
        yI(XI())
      }), []);
      const nI = (0, EI.n)("heldItemAim"),
        CI = (0, eI.j)(),
        FI = (0, wI.m)("_spectatorHud"),
        AI = null !== (II = null === FI || void 0 === FI ? void 0 : FI.watchingId) && void 0 !== II ? II : null,
        VI = !0 === (null === FI || void 0 === FI ? void 0 : FI.close),
        bI = null === FI || void 0 === FI ? void 0 : FI.viewedCrosshair,
        WI = null === FI || void 0 === FI ? void 0 : FI.holdsGun,
        GI = (0, pI.useMemo)((() => function(II, JI) {
          if (null === II || void 0 === II || null === II.watchingId || !II.close) return null;
          const iI = void 0 === II.viewedCrosshair ? null : (0, PI.g)(II.viewedCrosshair);
          return {
            settings: null !== iI && void 0 !== iI ? iI : JI,
            gun: !0 === II.holdsGun
          }
        }({
          watchingId: AI,
          close: VI,
          viewedCrosshair: bI,
          holdsGun: WI
        }, CI)), [AI, VI, bI, WI, CI]),
        jI = null === GI ? nI.gun : GI.gun,
        oI = null === GI ? CI : GI.settings,
        fI = (0, pI.useRef)(oI);
      fI.current = oI;
      const sI = (0, pI.useRef)(!0);
      sI.current = null === GI;
      const [tI, SI] = (0, pI.useState)(!1);
      (0, pI.useEffect)((() => (0, uI.h)("crosshairAccuracy", cI)), []), (0, rI.d)("mouseState", (II => {
        let {
          isDown: JI
        } = II;
        const iI = JI && sI.current;
        ZI.current = iI, hI.current && (hI.current.style.transform = (0, kI.f)(iI, fI.current.growOnClick)), "shapes" === fI.current.style && SI(iI)
      }));
      const TI = (0, xI.g)(JI, iI.touchActionButtons),
        dI = (0, MI.d)(HI, LI);
      if (null !== GI) {
        if (!1 === dI) return null
      } else {
        if (!(null !== dI && void 0 !== dI ? dI : (0, MI.i)(nI, KI > 1, TI, qI))) return null;
        if ("movement" === mI || "cursor" === mI) return null
      }
      return (0, DI.jsxs)(DI.Fragment, {
        children: [jI && (0, DI.jsx)(NI, {
          custom: oI.forGuns && "shapes" === oI.style ? oI : null,
          touch: JI,
          watched: null !== GI
        }), !jI && (0, DI.jsx)(kI.e, {
          settings: oI,
          touch: JI,
          pressRef: hI,
          pressed: "shapes" === oI.style ? tI : ZI.current
        })]
      })
    }));

    function XI() {
      return mI.gameBridge.lookup("cameraZoom", null)
    }
    const HI = [{
        current: null
      }, {
        current: null
      }, {
        current: null
      }, {
        current: null
      }],
      qI = {
        current: null
      },
      hI = {
        current: null
      };
    let ZI = 0,
      KI = 0,
      yI = !1;

    function cI(II) {
      KI = II, HI[0].current || qI.current || hI.current ? FI(nI()) : ZI = II
    }

    function nI() {
      return yI ? 0 : KI
    }

    function CI(II) {
      return ((0, MI.g)(II) - (0, MI.g)(0)) * window.innerHeight / 100
    }

    function FI(II) {
      var JI;
      if (null === (JI = hI.current) || void 0 === JI || JI.call(hI, CI(II)), HI[0].current) {
        const JI = `${(0,MI.g)(II)}vh`;
        HI[0].current.style.transform = `translateX(calc(0px - ${JI}))`, HI[1].current.style.transform = `translateX(calc(0px + ${JI}))`, HI[2].current.style.transform = `translateY(calc(0px - ${JI}))`, HI[3].current.style.transform = `translateY(calc(0px + ${JI}))`
      }
      qI.current && (qI.current.style.filter = `blur(${Math.round(II/10)}px)`)
    }

    function NI(II) {
      let {
        custom: JI,
        touch: iI,
        watched: mI
      } = II;
      const EI = (0, rI.h)("aimingOverlay", "none"),
        gI = "1.2vh",
        wI = "0.3vh";
      (0, pI.useEffect)((() => {
        ZI && !yI && FI(ZI)
      }), []);
      const MI = (0, pI.useRef)(null !== JI),
        uI = (0, pI.useRef)(!1);
      return (0, pI.useLayoutEffect)((() => {
        var II;
        (yI = mI, JI) ? null === (II = hI.current) || void 0 === II || II.call(hI, CI(nI())): (MI.current || mI || uI.current) && FI(nI());
        MI.current = null !== JI, uI.current = mI
      }), [JI, mI]), (0, pI.useLayoutEffect)((() => () => {
        yI = !1
      }), []), (0, DI.jsxs)(DI.Fragment, {
        children: ["sniper" === EI && (0, DI.jsxs)("div", {
          ref: qI,
          className: "GunCrosshairOverlayWrapper",
          children: [(0, DI.jsx)("div", {
            className: "GunCrosshairOverlay"
          }), (0, DI.jsx)("div", {
            className: "GunCrosshairOverlayLine1"
          }), (0, DI.jsx)("div", {
            className: "GunCrosshairOverlayLine2"
          }), (0, DI.jsx)("div", {
            className: "GunCrosshairOverlayDot"
          })]
        }), (0, DI.jsxs)("div", {
          className: "GunCrosshairWrapper",
          style: {
            opacity: "sniper" === EI ? 0 : 1
          },
          children: [JI && (0, DI.jsx)(kI.e, {
            settings: JI,
            touch: iI,
            spreadRef: hI
          }), !JI && (0, DI.jsxs)(DI.Fragment, {
            children: [(0, DI.jsx)("div", {
              className: "GunCrosshair",
              style: {
                width: gI,
                height: wI,
                top: "49.85vh",
                left: "calc(50vw - 0.6vh)"
              },
              ref: HI[0]
            }), (0, DI.jsx)("div", {
              className: "GunCrosshair",
              style: {
                width: gI,
                height: wI,
                top: "49.85vh",
                left: "calc(50vw - 0.6vh)"
              },
              ref: HI[1]
            }), (0, DI.jsx)("div", {
              className: "GunCrosshair",
              style: {
                width: wI,
                height: gI,
                top: "49.4vh",
                left: "calc(50vw - 0.15vh)"
              },
              ref: HI[2]
            }), (0, DI.jsx)("div", {
              className: "GunCrosshair",
              style: {
                width: wI,
                height: gI,
                top: "49.4vh",
                left: "calc(50vw - 0.15vh)"
              },
              ref: HI[3]
            })]
          })]
        })]
      })
    }
  },
  42491: (II, JI, iI) => {
    function pI(II, JI, iI, pI) {
      return !(iI && !II.aimable) && (!JI || II.gun && "head" !== pI)
    }

    function rI(II) {
      return Math.max(.1 * II, 1)
    }

    function mI(II, JI) {
      return !II && JI
    }
    iI.d(JI, {
      d: () => mI,
      g: () => rI,
      i: () => pI
    })
  },
  42500: (II, JI, iI) => {
    iI.d(JI, {
      e: () => gI,
      h: () => EI
    });
    let pI = null;
    const rI = {
        crosshairAccuracy: [],
        turnDamageIndicators: [],
        turnSoundCues: []
      },
      mI = {
        crosshairAccuracy: II => {
          const JI = rI.crosshairAccuracy.at(-1);
          JI ? JI.hook(II) : pI = II
        },
        turnDamageIndicators: II => {
          var JI;
          null === (JI = rI.turnDamageIndicators.at(-1)) || void 0 === JI || JI.hook(II)
        },
        turnSoundCues: II => {
          var JI;
          null === (JI = rI.turnSoundCues.at(-1)) || void 0 === JI || JI.hook(II)
        }
      };

    function EI(II, JI) {
      const iI = {
          hook: JI
        },
        EI = rI[II];
      if (EI.push(iI), "crosshairAccuracy" === II && null !== pI) {
        const II = pI;
        pI = null, mI.crosshairAccuracy(II)
      }
      return () => {
        const II = EI.indexOf(iI); - 1 !== II && EI.splice(II, 1)
      }
    }

    function gI() {
      return mI
    }
  },
  12418: (II, JI, iI) => {
    function pI(II, JI) {
      return 0 === II.length ? 0 : II[Math.min(II.length - 1, Math.floor(JI * II.length))]
    }

    function rI(II) {
      return II.toFixed(1)
    }
    iI.d(JI, {
      c: () => rI,
      f: () => pI
    })
  },
  38404: (II, JI, iI) => {
    iI.d(JI, {
      c: () => rI
    });
    var pI = iI(3445);

    function rI(II) {
      return II === (0, pI.h)().pG ? (0, pI.h)().rG : II
    }
  },
  38398: (II, JI, iI) => {
    iI.r(JI), iI.d(JI, {
      soundManager: () => FI,
      soundVolumes: () => cI
    });
    var pI = iI(12961),
      rI = iI(955),
      mI = iI(7927),
      EI = iI(12952),
      gI = iI(38402),
      wI = iI(38469),
      MI = iI(38404),
      uI = iI(485),
      xI = iI.n(uI),
      kI = iI(3445),
      eI = iI(38461),
      PI = iI(19),
      DI = iI(12),
      LI = iI(38413),
      XI = iI(38419),
      HI = iI(38428),
      qI = iI(38432),
      hI = iI(38443),
      ZI = iI(38449),
      KI = iI(38453);
    const yI = new Set(["note"]),
      cI = {
        gunHeadshot: .96,
        bulletShellBounce: .18,
        firstPersonReload: .24,
        thirdPersonReload: .08,
        gunShot: .4
      };
    const nI = {
      stop: () => nI,
      fade: () => nI,
      rate: () => nI,
      stopsAtOnce: () => !1,
      isAlive: () => !1,
      getDurationMs: () => 0,
      getVolume: () => 0,
      getRelativeVolume: () => 0,
      setRelativeVolume: () => nI,
      setPannerAttr: () => nI,
      setPosition: () => nI,
      setMuffle: () => nI
    };
    class CI {
      constructor(II, JI) {
        this._howl = void 0, this._volumeMultiplier = void 0, this._loadFailed = !1, this._unloaded = !1, this._volumeMultiplier = new wI.g, this._volumeMultiplier.setMultiplierType("globalVolume", JI), this._howl = (0, gI.countDecodesAs)(new mI.Howl({
          src: [...(0, pI.w)(II).src],
          pool: 15
        }), "sound"), this._howl.once("loaderror", (() => {
          this._loadFailed = !0
        }))
      }
      play() {
        let II = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const JI = this._howl.play(EI.c);
        II && this._howl.loop(!0, JI);
        let iI = 1;
        (0, EI.g)(this._howl, this._volumeMultiplier.getTotalMultipliedVal(), JI);
        const pI = {
          stop: () => {
            var II;
            return null === (II = this.liveHowl()) || void 0 === II || II.stop(JI), pI
          },
          fade: (II, iI, rI) => {
            var mI;
            return null === (mI = this.liveHowl()) || void 0 === mI || mI.fade(II, iI, rI, JI), pI
          },
          rate: II => {
            var iI;
            return null === (iI = this.liveHowl()) || void 0 === iI || iI.rate(II, JI), pI
          },
          stopsAtOnce: () => this._howl.playing(JI) && !this._howl._playLock,
          isAlive: () => {
            const II = this._howl._soundById(JI);
            return !this._loadFailed && !!II && !II._ended
          },
          getDurationMs: () => this._howl._soundById(JI) ? 1e3 * this._howl.duration(JI) / this._howl.rate(JI) : 0,
          getVolume: () => iI * this._volumeMultiplier.getTotalMultipliedVal(),
          getRelativeVolume: () => iI,
          setRelativeVolume: II => {
            if (II > 1) throw new Error("Volume should be <= 1");
            iI = DI.d.get("soundOnFromAd") ? II : 0;
            const rI = this.liveHowl();
            return rI && (0, EI.g)(rI, Math.min(1, iI * this._volumeMultiplier.getTotalMultipliedVal()), JI), pI
          },
          setPannerAttr: II => {
            let {
              coneInnerAngle: iI,
              coneOuterAngle: rI = 360,
              coneOuterGain: mI,
              distanceModel: EI,
              maxDistance: gI,
              panningModel: wI,
              refDistance: MI,
              rolloffFactor: uI
            } = II;
            return this._setPannerAttr({
              id: JI,
              coneInnerAngle: iI,
              coneOuterAngle: rI,
              coneOuterGain: mI,
              distanceModel: EI,
              maxDistance: gI,
              panningModel: wI,
              refDistance: MI,
              rolloffFactor: uI
            }), pI
          },
          setPosition: II => {
            var iI;
            return null === (iI = this.liveHowl()) || void 0 === iI || iI.pos(II[2], II[1], II[0], JI), pI
          },
          setMuffle: II => {
            const iI = this.liveHowl();
            return iI && (0, KI.b)(iI, JI, II), pI
          }
        };
        return pI
      }
      liveHowl() {
        return this._unloaded ? null : this._howl
      }
      loaded() {
        return "loaded" === this._howl.state()
      }
      unloadOnceIdle() {
        (0, EI.h)(this._howl, (() => {
          this._unloaded = !0
        }))
      }
      setGlobalVolume(II) {
        this._volumeMultiplier.setMultiplierType("globalVolume", II), this._howl.volume(II)
      }
      _setPannerAttr(II) {
        let {
          id: JI,
          coneInnerAngle: iI = 360,
          coneOuterAngle: pI = 360,
          coneOuterGain: rI = 0,
          distanceModel: mI = "inverse",
          maxDistance: EI = 1e3,
          panningModel: gI = "HRTF",
          refDistance: wI = eI.h,
          rolloffFactor: MI = 1
        } = II;
        const uI = this.liveHowl();
        if (null === uI) return;
        uI.pannerAttr({
          coneOuterAngle: pI
        }, JI);
        const xI = {
          coneInnerAngle: iI,
          coneOuterAngle: pI,
          coneOuterGain: rI,
          distanceModel: mI,
          maxDistance: EI,
          panningModel: gI,
          refDistance: wI,
          rolloffFactor: MI
        };
        uI.pannerAttr(xI, JI)
      }
    }
    const FI = new class {
      constructor() {
        this.stereoSounds = {}, this.spatialSounds = {}, this.spatialVoices = new LI.e, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, PI.p.subscribe("appManagerUpdated|soundVolume", (II => {
          const JI = Object.values(this.stereoSounds).concat(Object.values(this.spatialSounds));
          for (const iI of JI) iI.setGlobalVolume(II)
        }))
      }
      play(II, JI) {
        var iI;
        let mI, EI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null === (iI = (0, kI.h)()) || void 0 === iI ? void 0 : iI.rG,
          gI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : eI.e,
          wI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : eI.h,
          uI = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        var PI;
        (0, kI.h)() ? mI = !!Array.isArray(EI) || (0, MI.c)(EI) !== (null === (PI = (0, kI.h)()) || void 0 === PI ? void 0 : PI.rG): mI = !1;
        const DI = (0, pI.l)(II),
          XI = this.loadSound(mI ? this.spatialSounds : this.stereoSounds, II);
        if (!mI) {
          const II = XI.play(uI);
          return II.setRelativeVolume(JI), II
        }
        const HI = (0, kI.h)(),
          qI = Array.isArray(EI) ? EI : HI.nC.wZ(EI),
          hI = HI.nC.wZ(HI.rG);
        if (!qI || xI().sqrDist(qI, hI) > gI * gI) return nI;
        let KI;
        if (!uI) {
          if (!this.spatialVoices.admit({
              group: yI.has(DI) ? null : (0, LI.l)(II),
              loudness: (0, LI.h)(JI, xI().Ru(qI, hI), wI),
              startMs: performance.now(),
              getDurationMs: () => {
                var II, JI;
                return null !== (II = null === (JI = KI) || void 0 === JI ? void 0 : JI.getDurationMs()) && void 0 !== II ? II : 0
              },
              isAlive: () => {
                var II, JI;
                return null !== (II = null === (JI = KI) || void 0 === JI ? void 0 : JI.isAlive()) && void 0 !== II && II
              },
              canStop: () => {
                var II, JI;
                return null !== (II = null === (JI = KI) || void 0 === JI ? void 0 : JI.stopsAtOnce()) && void 0 !== II && II
              },
              stop: () => {
                var II;
                null === (II = KI) || void 0 === II || II.stop()
              }
            })) return nI
        }
        return KI = XI.play(uI), KI.setRelativeVolume(JI), KI.setPannerAttr({
          refDistance: wI
        }), KI.setPosition([qI[0], qI[1] + rI.g.ue * rI.g.playerEyeToHeightRatio, qI[2]]), !uI && (0, ZI.g)() && (0, ZI.e)(DI, II, qI[0] - hI[0], qI[2] - hI[2]), KI
      }
      preload(II) {
        const JI = (0, pI.q)(II) ? [II] : (0, pI.z)(II);
        if (0 === JI.length) throw new Error(`Invalid sound name ${II} (no sound has it or starts with it)`);
        for (const iI of JI) this.loadSound(this.stereoSounds, iI)
      }
      preloadAtIdle(II) {
        let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : qI.c;
        const iI = II.filter((II => !this.idlePreloads.has(II)));
        for (const rI of iI) this.idlePreloads.add(rI);
        const pI = this.idlePreloadGeneration;
        (0, HI.e)(iI, {
          ...JI,
          lJ: () => pI !== this.idlePreloadGeneration,
          fetchFile: II => {
            this.idlePreloads.delete(II);
            try {
              return this.preload(II), Promise.resolve()
            } catch (JI) {
              return Promise.reject(JI)
            }
          }
        })
      }
      loadSound(II, JI) {
        const iI = II[JI];
        if (iI) return iI;
        const rI = this.makeSound(II, JI);
        for (const EI of null !== (mI = (0, pI.u)(JI)) && void 0 !== mI ? mI : []) {
          var mI;
          II[EI] || this.makeSound(II, EI)
        }
        return rI
      }
      makeSound(II, JI) {
        (0, qI.f)(JI);
        const iI = new CI(JI, DI.d.get("soundVolume"));
        return II[JI] = iI, iI
      }
      freeSoundsAfterGame() {
        (0, hI.d)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
      }
      freeSounds() {
        for (const II of [this.stereoSounds, this.spatialSounds])
          for (const [JI, iI] of Object.entries(II)) !XI.b.has((0, pI.l)(JI)) && iI.loaded() && (iI.unloadOnceIdle(), delete II[JI])
      }
    }
  },
  39151: (II, JI, iI) => {
    iI.d(JI, {
      c: () => mI
    });
    var pI = iI(139);
    const rI = JSON.parse('{"cherry_ponytail":{"frameMs":142.85714285714286,"frames":11,"glow":false,"rows":16},"infernal_attachables":{"frameMs":50,"frames":12,"glow":true,"rows":16},"infernal_wings":{"frameMs":50,"frames":12,"glow":true,"rows":16},"rin_attachables":{"frameMs":50,"frames":16,"glow":true,"rows":16}}');

    function mI(II) {
      return (0, pI.b)(rI, II)
    }
  },
  42591: (II, JI, iI) => {
    function pI(II, JI) {
      var iI, pI, rI, mI, EI, gI, wI, MI;
      return II.name === JI.name && ((null === (iI = II.attributes) || void 0 === iI || null === (pI = iI.customAttributes) || void 0 === pI ? void 0 : pI.stackKey) === (null === (rI = JI.attributes) || void 0 === rI || null === (mI = rI.customAttributes) || void 0 === mI ? void 0 : mI.stackKey) && (!0 !== (null === (EI = II.attributes) || void 0 === EI || null === (gI = EI.customAttributes) || void 0 === gI ? void 0 : gI.unstackable) && !0 !== (null === (wI = JI.attributes) || void 0 === wI || null === (MI = wI.customAttributes) || void 0 === MI ? void 0 : MI.unstackable)))
    }
    iI.d(JI, {
      e: () => pI
    })
  },
  42755: (II, JI, iI) => {
    function pI(II) {
      return II.includes("Leaf Bed")
    }

    function rI(II) {
      return / Bed(?: Head)?(?:\||$)/.test(II) && !pI(II)
    }

    function mI(II) {
      return II.includes(" Strongbed")
    }

    function EI(II) {
      return pI(II) || rI(II) || mI(II)
    }
    iI.d(JI, {
      e: () => EI,
      g: () => pI,
      i: () => mI,
      k: () => rI
    })
  },
  42747: (II, JI, iI) => {
    iI.d(JI, {
      b: () => gI
    });
    var pI = iI(42755),
      rI = iI(12989);
    let mI = null;

    function EI() {
      if (null !== mI) return mI;
      const II = [],
        JI = [],
        iI = [],
        EI = [];
      for (const mI of Object.keys(rI.i))(0, pI.g)(mI) ? II.push(mI) : (0, pI.k)(mI) && JI.push(mI), (0, pI.i)(mI) && iI.push(mI), (mI.includes(" Bed Head") || mI.includes(" Strongbed Head")) && EI.push(mI);
      return mI = {
        leafBeds: II,
        woolBeds: JI,
        strongBeds: iI,
        beds: [...II, ...JI, ...iI],
        bedHeads: EI
      }, mI
    }
    const gI = {
      get leafBeds() {
        return EI().leafBeds
      },
      get woolBeds() {
        return EI().woolBeds
      },
      get strongBeds() {
        return EI().strongBeds
      },
      get beds() {
        return EI().beds
      },
      get bedHeads() {
        return EI().bedHeads
      },
      blockRemoveActionRoots: ["Chest", "Loot Chest", "Iron Chest", "Mailbox", "Bookshelf", "Empty Bookshelf"]
    }
  },
  9606: (II, JI, iI) => {
    iI.d(JI, {
      b: () => EI,
      e: () => rI,
      f: () => wI,
      i: () => mI,
      k: () => MI,
      o: () => pI,
      s: () => gI
    });
    let pI = function(II) {
        return II[II.DEFAULT = 0] = "DEFAULT", II[II.BOAT = 1] = "BOAT", II[II.GLIDER = 2] = "GLIDER", II[II.BALLOON = 3] = "BALLOON", II[II.SLEEPING = 4] = "SLEEPING", II[II.RIDING_MOB = 5] = "RIDING_MOB", II[II.CAR = 6] = "CAR", II[II.HOVERCRAFT = 7] = "HOVERCRAFT", II
      }({}),
      rI = function(II) {
        return II[II.WOOD = 0] = "WOOD", II[II.OBSIDIAN = 1] = "OBSIDIAN", II[II.SPEED = 2] = "SPEED", II
      }({}),
      mI = function(II) {
        return II[II.WOOD = 0] = "WOOD", II[II.IRON = 1] = "IRON", II[II.GOLD = 2] = "GOLD", II[II.DIAMOND = 3] = "DIAMOND", II
      }({}),
      EI = function(II) {
        return II[II.YELLOW = 0] = "YELLOW", II[II.WHITE = 1] = "WHITE", II[II.RED = 2] = "RED", II[II.PURPLE = 3] = "PURPLE", II[II.PINK = 4] = "PINK", II[II.ORANGE = 5] = "ORANGE", II[II.MAGENTA = 6] = "MAGENTA", II[II.LIME = 7] = "LIME", II[II.LIGHT_GRAY = 8] = "LIGHT_GRAY", II[II.LIGHT_BLUE = 9] = "LIGHT_BLUE", II[II.GREEN = 10] = "GREEN", II[II.GRAY = 11] = "GRAY", II[II.CYAN = 12] = "CYAN", II[II.BROWN = 13] = "BROWN", II[II.BLUE = 14] = "BLUE", II[II.BLACK = 15] = "BLACK", II
      }({}),
      gI = function(II) {
        return II[II.ROTATION_1 = 0] = "ROTATION_1", II[II.ROTATION_2 = 1] = "ROTATION_2", II[II.ROTATION_3 = 2] = "ROTATION_3", II[II.ROTATION_4 = 3] = "ROTATION_4", II
      }({}),
      wI = function(II) {
        return II[II.KART = 0] = "KART", II[II.OFF_ROADER = 1] = "OFF_ROADER", II[II.CAR = 2] = "CAR", II[II.GOLD_MINING_DRILL = 3] = "GOLD_MINING_DRILL", II[II.ARMORED_CAR = 4] = "ARMORED_CAR", II[II.IRON_MINING_DRILL = 5] = "IRON_MINING_DRILL", II[II.DIAMOND_MINING_DRILL = 6] = "DIAMOND_MINING_DRILL", II[II.MOONSTONE_MINING_DRILL = 7] = "MOONSTONE_MINING_DRILL", II
      }({});
    pI.DEFAULT, pI.BOAT, rI.SPEED, pI.GLIDER, mI.DIAMOND, pI.BALLOON, EI.BLACK, pI.SLEEPING, gI.ROTATION_4, pI.RIDING_MOB, pI.CAR, wI.MOONSTONE_MINING_DRILL, pI.HOVERCRAFT;
    let MI = function(II) {
      return II[II.NORMAL = 0] = "NORMAL", II[II.GLIDING = 1] = "GLIDING", II[II.FLOATING = 2] = "FLOATING", II
    }({})
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);