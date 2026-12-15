export const id = 155;
export const ids = [155, 255];
export const modules = {
  41405: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => bO,
      f: () => GO
    });
    EO(37986);
    var kO = EO(58),
      LO = EO(1759),
      zO = EO(2436),
      nO = EO(2498),
      dO = EO(21),
      BO = EO(4082),
      HO = EO(41413),
      QO = EO(41421),
      hO = EO(37946),
      VO = EO(37983),
      tO = EO(38003),
      gO = EO(38001);
    var wO = EO(1265);
    const bO = (0, kO.memo)((function() {
      var OO;
      const {
        isTouchScreen: yO,
        clientEscMenuOptions: EO,
        scriptedCameraFacing: zO,
        crosshairShownOverride: bO,
        crosshairGameView: UO
      } = (0, dO.r)(["isTouchScreen", "clientEscMenuOptions", "scriptedCameraFacing", "crosshairShownOverride", "crosshairGameView"]), RO = (0, BO.k)("gunshotOrigin"), KO = (0, kO.useRef)(null), cO = (0, kO.useRef)(!1), [FO, fO] = (0, kO.useState)(DO);
      (0, LO.g)("cameraZoomSet", fO), (0, kO.useEffect)((() => {
        fO(DO())
      }), []);
      const ZO = (0, nO.k)("heldItemAim"),
        vO = (0, tO.i)(),
        JO = (0, BO.k)("_spectatorHud"),
        mO = null !== (OO = null === JO || void 0 === JO ? void 0 : JO.watchingId) && void 0 !== OO ? OO : null,
        jO = !0 === (null === JO || void 0 === JO ? void 0 : JO.close),
        sO = null === JO || void 0 === JO ? void 0 : JO.viewedCrosshair,
        oO = null === JO || void 0 === JO ? void 0 : JO.holdsGun,
        iO = (0, kO.useMemo)((() => function(OO, yO) {
          if (null === OO || void 0 === OO || null === OO.watchingId || !OO.close) return null;
          const EO = void 0 === OO.viewedCrosshair ? null : (0, gO.g)(OO.viewedCrosshair);
          return {
            settings: null !== EO && void 0 !== EO ? EO : yO,
            gun: !0 === OO.holdsGun
          }
        }({
          watchingId: mO,
          close: jO,
          viewedCrosshair: sO,
          holdsGun: oO
        }, vO)), [mO, jO, sO, oO, vO]),
        lO = null === iO ? ZO.gun : iO.gun,
        TO = null === iO ? vO : iO.settings,
        uO = (0, kO.useRef)(TO);
      uO.current = TO;
      const qO = (0, kO.useRef)(!0);
      qO.current = null === iO;
      const [xO, NO] = (0, kO.useState)(!1);
      (0, kO.useEffect)((() => (0, QO.f)("crosshairAccuracy", GO)), []), (0, LO.g)("mouseState", (OO => {
        let {
          isDown: yO
        } = OO;
        const EO = yO && qO.current;
        cO.current = EO, KO.current && (KO.current.style.transform = (0, VO.h)(EO, uO.current.growOnClick)), "shapes" === uO.current.style && NO(EO)
      }));
      const IO = (0, hO.g)(yO, EO.touchActionButtons),
        YO = (0, HO.d)(UO, bO);
      if (null !== iO) {
        if (!1 === YO) return null
      } else {
        if (!(null !== YO && void 0 !== YO ? YO : (0, HO.l)(ZO, FO > 1, IO, RO))) return null;
        if ("movement" === zO || "cursor" === zO) return null
      }
      return (0, wO.jsxs)(wO.Fragment, {
        children: [lO && (0, wO.jsx)(pO, {
          custom: TO.forGuns && "shapes" === TO.style ? TO : null,
          touch: yO,
          watched: null !== iO
        }), !lO && (0, wO.jsx)(VO.e, {
          settings: TO,
          touch: yO,
          pressRef: KO,
          pressed: "shapes" === TO.style ? xO : cO.current
        })]
      })
    }));

    function DO() {
      return zO.gameBridge.lookup("cameraZoom", null)
    }
    const UO = [{
        current: null
      }, {
        current: null
      }, {
        current: null
      }, {
        current: null
      }],
      RO = {
        current: null
      },
      KO = {
        current: null
      };
    let cO = 0,
      FO = 0,
      fO = !1;

    function GO(OO) {
      FO = OO, UO[0].current || RO.current || KO.current ? JO(ZO()) : cO = OO
    }

    function ZO() {
      return fO ? 0 : FO
    }

    function vO(OO) {
      return ((0, HO.h)(OO) - (0, HO.h)(0)) * window.innerHeight / 100
    }

    function JO(OO) {
      var yO;
      if (null === (yO = KO.current) || void 0 === yO || yO.call(KO, vO(OO)), UO[0].current) {
        const yO = `${(0,HO.h)(OO)}vh`;
        UO[0].current.style.transform = `translateX(calc(0px - ${yO}))`, UO[1].current.style.transform = `translateX(calc(0px + ${yO}))`, UO[2].current.style.transform = `translateY(calc(0px - ${yO}))`, UO[3].current.style.transform = `translateY(calc(0px + ${yO}))`
      }
      RO.current && (RO.current.style.filter = `blur(${Math.round(OO/10)}px)`)
    }

    function pO(OO) {
      let {
        custom: yO,
        touch: EO,
        watched: zO
      } = OO;
      const nO = (0, LO.k)("aimingOverlay", "none"),
        dO = "1.2vh",
        BO = "0.3vh";
      (0, kO.useEffect)((() => {
        cO && !fO && JO(cO)
      }), []);
      const HO = (0, kO.useRef)(null !== yO),
        QO = (0, kO.useRef)(!1);
      return (0, kO.useLayoutEffect)((() => {
        var OO;
        (fO = zO, yO) ? null === (OO = KO.current) || void 0 === OO || OO.call(KO, vO(ZO())): (HO.current || zO || QO.current) && JO(ZO());
        HO.current = null !== yO, QO.current = zO
      }), [yO, zO]), (0, kO.useLayoutEffect)((() => () => {
        fO = !1
      }), []), (0, wO.jsxs)(wO.Fragment, {
        children: ["sniper" === nO && (0, wO.jsxs)("div", {
          ref: RO,
          className: "GunCrosshairOverlayWrapper",
          children: [(0, wO.jsx)("div", {
            className: "GunCrosshairOverlay"
          }), (0, wO.jsx)("div", {
            className: "GunCrosshairOverlayLine1"
          }), (0, wO.jsx)("div", {
            className: "GunCrosshairOverlayLine2"
          }), (0, wO.jsx)("div", {
            className: "GunCrosshairOverlayDot"
          })]
        }), (0, wO.jsxs)("div", {
          className: "GunCrosshairWrapper",
          style: {
            opacity: "sniper" === nO ? 0 : 1
          },
          children: [yO && (0, wO.jsx)(VO.e, {
            settings: yO,
            touch: EO,
            spreadRef: KO
          }), !yO && (0, wO.jsxs)(wO.Fragment, {
            children: [(0, wO.jsx)("div", {
              className: "GunCrosshair",
              style: {
                width: dO,
                height: BO,
                top: "49.85vh",
                left: "calc(50vw - 0.6vh)"
              },
              ref: UO[0]
            }), (0, wO.jsx)("div", {
              className: "GunCrosshair",
              style: {
                width: dO,
                height: BO,
                top: "49.85vh",
                left: "calc(50vw - 0.6vh)"
              },
              ref: UO[1]
            }), (0, wO.jsx)("div", {
              className: "GunCrosshair",
              style: {
                width: BO,
                height: dO,
                top: "49.4vh",
                left: "calc(50vw - 0.15vh)"
              },
              ref: UO[2]
            }), (0, wO.jsx)("div", {
              className: "GunCrosshair",
              style: {
                width: BO,
                height: dO,
                top: "49.4vh",
                left: "calc(50vw - 0.15vh)"
              },
              ref: UO[3]
            })]
          })]
        })]
      })
    }
  },
  41413: (OO, yO, EO) => {
    function kO(OO, yO, EO, kO) {
      return !(EO && !OO.aimable) && (!yO || OO.gun && "head" !== kO)
    }

    function LO(OO) {
      return Math.max(.1 * OO, 1)
    }

    function zO(OO, yO) {
      return !OO && yO
    }
    EO.d(yO, {
      d: () => zO,
      h: () => LO,
      l: () => kO
    })
  },
  41421: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => dO,
      f: () => nO
    });
    let kO = null;
    const LO = {
        crosshairAccuracy: [],
        turnDamageIndicators: [],
        turnSoundCues: []
      },
      zO = {
        crosshairAccuracy: OO => {
          const yO = LO.crosshairAccuracy.at(-1);
          yO ? yO.hook(OO) : kO = OO
        },
        turnDamageIndicators: OO => {
          var yO;
          null === (yO = LO.turnDamageIndicators.at(-1)) || void 0 === yO || yO.hook(OO)
        },
        turnSoundCues: OO => {
          var yO;
          null === (yO = LO.turnSoundCues.at(-1)) || void 0 === yO || yO.hook(OO)
        }
      };

    function nO(OO, yO) {
      const EO = {
          hook: yO
        },
        nO = LO[OO];
      if (nO.push(EO), "crosshairAccuracy" === OO && null !== kO) {
        const OO = kO;
        kO = null, zO.crosshairAccuracy(OO)
      }
      return () => {
        const OO = nO.indexOf(EO); - 1 !== OO && nO.splice(OO, 1)
      }
    }

    function dO() {
      return zO
    }
  },
  11727: (OO, yO, EO) => {
    function kO(OO, yO) {
      return 0 === OO.length ? 0 : OO[Math.min(OO.length - 1, Math.floor(yO * OO.length))]
    }

    function LO(OO) {
      return OO.toFixed(1)
    }
    EO.d(yO, {
      d: () => LO,
      f: () => kO
    })
  },
  37513: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => LO
    });
    var kO = EO(3154);

    function LO(OO) {
      return OO === (0, kO.h)().vx ? (0, kO.h)().Nx : OO
    }
  },
  37505: (OO, yO, EO) => {
    EO.r(yO), EO.d(yO, {
      soundManager: () => JO,
      soundVolumes: () => GO
    });
    var kO = EO(12277),
      LO = EO(809),
      zO = EO(7338),
      nO = EO(12273),
      dO = EO(37510),
      BO = EO(37571),
      HO = EO(37513),
      QO = EO(412),
      hO = EO.n(QO),
      VO = EO(3154),
      tO = EO(37566),
      gO = EO(24),
      wO = EO(21),
      bO = EO(37517),
      DO = EO(37520),
      UO = EO(37528),
      RO = EO(37535),
      KO = EO(37546),
      cO = EO(37552),
      FO = EO(37559);
    const fO = new Set(["note"]),
      GO = {
        gunHeadshot: .96,
        bulletShellBounce: .18,
        firstPersonReload: .24,
        thirdPersonReload: .08,
        gunShot: .4
      };
    const ZO = {
      stop: () => ZO,
      fade: () => ZO,
      rate: () => ZO,
      stopsAtOnce: () => !1,
      isAlive: () => !1,
      getDurationMs: () => 0,
      getVolume: () => 0,
      getRelativeVolume: () => 0,
      setRelativeVolume: () => ZO,
      setPannerAttr: () => ZO,
      setPosition: () => ZO,
      setMuffle: () => ZO
    };
    class vO {
      constructor(OO, yO) {
        this._howl = void 0, this._volumeMultiplier = void 0, this._loadFailed = !1, this._unloaded = !1, this._volumeMultiplier = new BO.i, this._volumeMultiplier.setMultiplierType("globalVolume", yO), this._howl = (0, dO.countDecodesAs)(new zO.Howl({
          src: [...(0, kO.x)(OO).src],
          pool: 15
        }), "sound"), this._howl.once("loaderror", (() => {
          this._loadFailed = !0
        }))
      }
      play() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const yO = this._howl.play(nO.e);
        OO && this._howl.loop(!0, yO);
        let EO = 1;
        (0, nO.g)(this._howl, this._volumeMultiplier.getTotalMultipliedVal(), yO);
        const kO = {
          stop: () => {
            var OO;
            return null === (OO = this.liveHowl()) || void 0 === OO || OO.stop(yO), kO
          },
          fade: (OO, EO, LO) => {
            var zO;
            return null === (zO = this.liveHowl()) || void 0 === zO || zO.fade(OO, EO, LO, yO), kO
          },
          rate: OO => {
            var EO;
            return null === (EO = this.liveHowl()) || void 0 === EO || EO.rate(OO, yO), kO
          },
          stopsAtOnce: () => this._howl.playing(yO) && !this._howl._playLock,
          isAlive: () => {
            const OO = this._howl._soundById(yO);
            return !this._loadFailed && !!OO && !OO._ended
          },
          getDurationMs: () => this._howl._soundById(yO) ? 1e3 * this._howl.duration(yO) / this._howl.rate(yO) : 0,
          getVolume: () => EO * this._volumeMultiplier.getTotalMultipliedVal(),
          getRelativeVolume: () => EO,
          setRelativeVolume: OO => {
            if (OO > 1) throw new Error("Volume should be <= 1");
            EO = wO.e.get("soundOnFromAd") ? OO : 0;
            const LO = this.liveHowl();
            return LO && (0, nO.g)(LO, Math.min(1, EO * this._volumeMultiplier.getTotalMultipliedVal()), yO), kO
          },
          setPannerAttr: OO => {
            let {
              coneInnerAngle: EO,
              coneOuterAngle: LO = 360,
              coneOuterGain: zO,
              distanceModel: nO,
              maxDistance: dO,
              panningModel: BO,
              refDistance: HO,
              rolloffFactor: QO
            } = OO;
            return this._setPannerAttr({
              id: yO,
              coneInnerAngle: EO,
              coneOuterAngle: LO,
              coneOuterGain: zO,
              distanceModel: nO,
              maxDistance: dO,
              panningModel: BO,
              refDistance: HO,
              rolloffFactor: QO
            }), kO
          },
          setPosition: OO => {
            var EO;
            return null === (EO = this.liveHowl()) || void 0 === EO || EO.pos(OO[2], OO[1], OO[0], yO), kO
          },
          setMuffle: OO => {
            const EO = this.liveHowl();
            return EO && (0, FO.b)(EO, yO, OO), kO
          }
        };
        return kO
      }
      liveHowl() {
        return this._unloaded ? null : this._howl
      }
      loaded() {
        return "loaded" === this._howl.state()
      }
      unloadOnceIdle() {
        (0, nO.i)(this._howl, (() => {
          this._unloaded = !0
        }))
      }
      setGlobalVolume(OO) {
        this._volumeMultiplier.setMultiplierType("globalVolume", OO), this._howl.volume(OO)
      }
      _setPannerAttr(OO) {
        let {
          id: yO,
          coneInnerAngle: EO = 360,
          coneOuterAngle: kO = 360,
          coneOuterGain: LO = 0,
          distanceModel: zO = "inverse",
          maxDistance: nO = 1e3,
          panningModel: dO = "HRTF",
          refDistance: BO = tO.e,
          rolloffFactor: HO = 1
        } = OO;
        const QO = this.liveHowl();
        if (null === QO) return;
        QO.pannerAttr({
          coneOuterAngle: kO
        }, yO);
        const hO = {
          coneInnerAngle: EO,
          coneOuterAngle: kO,
          coneOuterGain: LO,
          distanceModel: zO,
          maxDistance: nO,
          panningModel: dO,
          refDistance: BO,
          rolloffFactor: HO
        };
        QO.pannerAttr(hO, yO)
      }
    }
    const JO = new class {
      constructor() {
        this.stereoSounds = {}, this.spatialSounds = {}, this.spatialVoices = new bO.e, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, gO.l.subscribe("appManagerUpdated|soundVolume", (OO => {
          const yO = Object.values(this.stereoSounds).concat(Object.values(this.spatialSounds));
          for (const EO of yO) EO.setGlobalVolume(OO)
        }))
      }
      play(OO, yO) {
        var EO;
        let zO, nO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null === (EO = (0, VO.h)()) || void 0 === EO ? void 0 : EO.Nx,
          dO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : tO.b,
          BO = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : tO.e,
          QO = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        var gO;
        (0, VO.h)() ? zO = !!Array.isArray(nO) || (0, HO.d)(nO) !== (null === (gO = (0, VO.h)()) || void 0 === gO ? void 0 : gO.Nx): zO = !1;
        const wO = (0, kO.n)(OO),
          DO = this.loadSound(zO ? this.spatialSounds : this.stereoSounds, OO);
        if (!zO) {
          const OO = DO.play(QO);
          return OO.setRelativeVolume(yO), OO
        }
        const UO = (0, VO.h)(),
          RO = Array.isArray(nO) ? nO : UO.WG.oR(nO),
          KO = UO.WG.oR(UO.Nx);
        if (!RO || hO().sqrDist(RO, KO) > dO * dO) return ZO;
        let FO;
        if (!QO) {
          if (!this.spatialVoices.admit({
              group: fO.has(wO) ? null : (0, bO.i)(OO),
              loudness: (0, bO.f)(yO, hO().qB(RO, KO), BO),
              startMs: performance.now(),
              getDurationMs: () => {
                var OO, yO;
                return null !== (OO = null === (yO = FO) || void 0 === yO ? void 0 : yO.getDurationMs()) && void 0 !== OO ? OO : 0
              },
              isAlive: () => {
                var OO, yO;
                return null !== (OO = null === (yO = FO) || void 0 === yO ? void 0 : yO.isAlive()) && void 0 !== OO && OO
              },
              canStop: () => {
                var OO, yO;
                return null !== (OO = null === (yO = FO) || void 0 === yO ? void 0 : yO.stopsAtOnce()) && void 0 !== OO && OO
              },
              stop: () => {
                var OO;
                null === (OO = FO) || void 0 === OO || OO.stop()
              }
            })) return ZO
        }
        return FO = DO.play(QO), FO.setRelativeVolume(yO), FO.setPannerAttr({
          refDistance: BO
        }), FO.setPosition([RO[0], RO[1] + LO.i.Ot * LO.i.playerEyeToHeightRatio, RO[2]]), !QO && (0, cO.g)() && (0, cO.e)(wO, OO, RO[0] - KO[0], RO[2] - KO[2]), FO
      }
      preload(OO) {
        const yO = (0, kO.r)(OO) ? [OO] : (0, kO.y)(OO);
        if (0 === yO.length) throw new Error(`Invalid sound name ${OO} (no sound has it or starts with it)`);
        for (const EO of yO) this.loadSound(this.stereoSounds, EO)
      }
      preloadAtIdle(OO) {
        let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : RO.c;
        const EO = OO.filter((OO => !this.idlePreloads.has(OO)));
        for (const LO of EO) this.idlePreloads.add(LO);
        const kO = this.idlePreloadGeneration;
        (0, UO.d)(EO, {
          ...yO,
          xy: () => kO !== this.idlePreloadGeneration,
          fetchFile: OO => {
            this.idlePreloads.delete(OO);
            try {
              return this.preload(OO), Promise.resolve()
            } catch (yO) {
              return Promise.reject(yO)
            }
          }
        })
      }
      loadSound(OO, yO) {
        const EO = OO[yO];
        if (EO) return EO;
        const LO = this.makeSound(OO, yO);
        for (const nO of null !== (zO = (0, kO.t)(yO)) && void 0 !== zO ? zO : []) {
          var zO;
          OO[nO] || this.makeSound(OO, nO)
        }
        return LO
      }
      makeSound(OO, yO) {
        (0, RO.g)(yO);
        const EO = new vO(yO, wO.e.get("soundVolume"));
        return OO[yO] = EO, EO
      }
      freeSoundsAfterGame() {
        (0, KO.c)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
      }
      freeSounds() {
        for (const OO of [this.stereoSounds, this.spatialSounds])
          for (const [yO, EO] of Object.entries(OO)) !DO.b.has((0, kO.n)(yO)) && EO.loaded() && (EO.unloadOnceIdle(), delete OO[yO])
      }
    }
  },
  38167: (OO, yO, EO) => {
    EO.d(yO, {
      b: () => zO
    });
    var kO = EO(118);
    const LO = JSON.parse('{"cherry_ponytail":{"frameMs":142.85714285714286,"frames":11,"glow":false,"rows":16},"infernal_attachables":{"frameMs":50,"frames":12,"glow":true,"rows":16},"infernal_wings":{"frameMs":50,"frames":12,"glow":true,"rows":16},"rin_attachables":{"frameMs":50,"frames":16,"glow":true,"rows":16}}');

    function zO(OO) {
      return (0, kO.e)(LO, OO)
    }
  },
  41505: (OO, yO, EO) => {
    function kO(OO, yO) {
      var EO, kO, LO, zO, nO, dO, BO, HO;
      return OO.name === yO.name && ((null === (EO = OO.attributes) || void 0 === EO || null === (kO = EO.customAttributes) || void 0 === kO ? void 0 : kO.stackKey) === (null === (LO = yO.attributes) || void 0 === LO || null === (zO = LO.customAttributes) || void 0 === zO ? void 0 : zO.stackKey) && (!0 !== (null === (nO = OO.attributes) || void 0 === nO || null === (dO = nO.customAttributes) || void 0 === dO ? void 0 : dO.unstackable) && !0 !== (null === (BO = yO.attributes) || void 0 === BO || null === (HO = BO.customAttributes) || void 0 === HO ? void 0 : HO.unstackable)))
    }
    EO.d(yO, {
      c: () => kO
    })
  },
  41634: (OO, yO, EO) => {
    function kO(OO) {
      return OO.includes("Leaf Bed")
    }

    function LO(OO) {
      return / Bed(?: Head)?(?:\||$)/.test(OO) && !kO(OO)
    }

    function zO(OO) {
      return OO.includes(" Strongbed")
    }

    function nO(OO) {
      return kO(OO) || LO(OO) || zO(OO)
    }
    EO.d(yO, {
      d: () => nO,
      e: () => kO,
      f: () => zO,
      g: () => LO
    })
  },
  41631: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => dO
    });
    var kO = EO(41634),
      LO = EO(12305);
    let zO = null;

    function nO() {
      if (null !== zO) return zO;
      const OO = [],
        yO = [],
        EO = [],
        nO = [];
      for (const zO of Object.keys(LO.n))(0, kO.e)(zO) ? OO.push(zO) : (0, kO.g)(zO) && yO.push(zO), (0, kO.f)(zO) && EO.push(zO), (zO.includes(" Bed Head") || zO.includes(" Strongbed Head")) && nO.push(zO);
      return zO = {
        leafBeds: OO,
        woolBeds: yO,
        strongBeds: EO,
        beds: [...OO, ...yO, ...EO],
        bedHeads: nO
      }, zO
    }
    const dO = {
      get leafBeds() {
        return nO().leafBeds
      },
      get woolBeds() {
        return nO().woolBeds
      },
      get strongBeds() {
        return nO().strongBeds
      },
      get beds() {
        return nO().beds
      },
      get bedHeads() {
        return nO().bedHeads
      },
      blockRemoveActionRoots: ["Chest", "Loot Chest", "Iron Chest", "Mailbox", "Bookshelf", "Empty Bookshelf"]
    }
  },
  8955: (OO, yO, EO) => {
    EO.d(yO, {
      e: () => nO,
      f: () => LO,
      h: () => BO,
      l: () => zO,
      o: () => HO,
      s: () => kO,
      u: () => dO
    });
    let kO = function(OO) {
        return OO[OO.DEFAULT = 0] = "DEFAULT", OO[OO.BOAT = 1] = "BOAT", OO[OO.GLIDER = 2] = "GLIDER", OO[OO.BALLOON = 3] = "BALLOON", OO[OO.SLEEPING = 4] = "SLEEPING", OO[OO.RIDING_MOB = 5] = "RIDING_MOB", OO[OO.CAR = 6] = "CAR", OO[OO.HOVERCRAFT = 7] = "HOVERCRAFT", OO
      }({}),
      LO = function(OO) {
        return OO[OO.WOOD = 0] = "WOOD", OO[OO.OBSIDIAN = 1] = "OBSIDIAN", OO[OO.SPEED = 2] = "SPEED", OO
      }({}),
      zO = function(OO) {
        return OO[OO.WOOD = 0] = "WOOD", OO[OO.IRON = 1] = "IRON", OO[OO.GOLD = 2] = "GOLD", OO[OO.DIAMOND = 3] = "DIAMOND", OO
      }({}),
      nO = function(OO) {
        return OO[OO.YELLOW = 0] = "YELLOW", OO[OO.WHITE = 1] = "WHITE", OO[OO.RED = 2] = "RED", OO[OO.PURPLE = 3] = "PURPLE", OO[OO.PINK = 4] = "PINK", OO[OO.ORANGE = 5] = "ORANGE", OO[OO.MAGENTA = 6] = "MAGENTA", OO[OO.LIME = 7] = "LIME", OO[OO.LIGHT_GRAY = 8] = "LIGHT_GRAY", OO[OO.LIGHT_BLUE = 9] = "LIGHT_BLUE", OO[OO.GREEN = 10] = "GREEN", OO[OO.GRAY = 11] = "GRAY", OO[OO.CYAN = 12] = "CYAN", OO[OO.BROWN = 13] = "BROWN", OO[OO.BLUE = 14] = "BLUE", OO[OO.BLACK = 15] = "BLACK", OO
      }({}),
      dO = function(OO) {
        return OO[OO.ROTATION_1 = 0] = "ROTATION_1", OO[OO.ROTATION_2 = 1] = "ROTATION_2", OO[OO.ROTATION_3 = 2] = "ROTATION_3", OO[OO.ROTATION_4 = 3] = "ROTATION_4", OO
      }({}),
      BO = function(OO) {
        return OO[OO.KART = 0] = "KART", OO[OO.OFF_ROADER = 1] = "OFF_ROADER", OO[OO.CAR = 2] = "CAR", OO[OO.GOLD_MINING_DRILL = 3] = "GOLD_MINING_DRILL", OO[OO.ARMORED_CAR = 4] = "ARMORED_CAR", OO[OO.IRON_MINING_DRILL = 5] = "IRON_MINING_DRILL", OO[OO.DIAMOND_MINING_DRILL = 6] = "DIAMOND_MINING_DRILL", OO[OO.MOONSTONE_MINING_DRILL = 7] = "MOONSTONE_MINING_DRILL", OO
      }({});
    kO.DEFAULT, kO.BOAT, LO.SPEED, kO.GLIDER, zO.DIAMOND, kO.BALLOON, nO.BLACK, kO.SLEEPING, dO.ROTATION_4, kO.RIDING_MOB, kO.CAR, BO.MOONSTONE_MINING_DRILL, kO.HOVERCRAFT;
    let HO = function(OO) {
      return OO[OO.NORMAL = 0] = "NORMAL", OO[OO.GLIDING = 1] = "GLIDING", OO[OO.FLOATING = 2] = "FLOATING", OO
    }({})
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);