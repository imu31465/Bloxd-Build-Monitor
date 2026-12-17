export const id = 169;
export const ids = [169, 278];
export const modules = {
  42084: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => xO,
      f: () => sO
    });
    MO(38915);
    var TO = MO(63),
      SO = MO(1926),
      HO = MO(2601),
      IO = MO(2654),
      uO = MO(13),
      kO = MO(4238),
      aO = MO(42088),
      QO = MO(42095),
      LO = MO(38897),
      gO = MO(38906),
      zO = MO(38926),
      EO = MO(38917);
    var PO = MO(1386);
    const xO = (0, TO.memo)((function() {
      var OO;
      const {
        isTouchScreen: DO,
        clientEscMenuOptions: MO,
        scriptedCameraFacing: HO,
        crosshairShownOverride: xO,
        crosshairGameView: pO
      } = (0, uO.n)(["isTouchScreen", "clientEscMenuOptions", "scriptedCameraFacing", "crosshairShownOverride", "crosshairGameView"]), wO = (0, kO.i)("gunshotOrigin"), CO = (0, TO.useRef)(null), ZO = (0, TO.useRef)(!1), [KO, UO] = (0, TO.useState)(XO);
      (0, SO.f)("cameraZoomSet", UO), (0, TO.useEffect)((() => {
        UO(XO())
      }), []);
      const AO = (0, IO.i)("heldItemAim"),
        RO = (0, zO.i)(),
        jO = (0, kO.i)("_spectatorHud"),
        yO = null !== (OO = null === jO || void 0 === jO ? void 0 : jO.watchingId) && void 0 !== OO ? OO : null,
        iO = !0 === (null === jO || void 0 === jO ? void 0 : jO.close),
        YO = null === jO || void 0 === jO ? void 0 : jO.viewedCrosshair,
        WO = null === jO || void 0 === jO ? void 0 : jO.holdsGun,
        fO = (0, TO.useMemo)((() => function(OO, DO) {
          if (null === OO || void 0 === OO || null === OO.watchingId || !OO.close) return null;
          const MO = void 0 === OO.viewedCrosshair ? null : (0, EO.i)(OO.viewedCrosshair);
          return {
            settings: null !== MO && void 0 !== MO ? MO : DO,
            gun: !0 === OO.holdsGun
          }
        }({
          watchingId: yO,
          close: iO,
          viewedCrosshair: YO,
          holdsGun: WO
        }, RO)), [yO, iO, YO, WO, RO]),
        NO = null === fO ? AO.gun : fO.gun,
        lO = null === fO ? RO : fO.settings,
        dO = (0, TO.useRef)(lO);
      dO.current = lO;
      const qO = (0, TO.useRef)(!0);
      qO.current = null === fO;
      const [hO, rO] = (0, TO.useState)(!1);
      (0, TO.useEffect)((() => (0, QO.f)("crosshairAccuracy", sO)), []), (0, SO.f)("mouseState", (OO => {
        var DO;
        let {
          isDown: MO
        } = OO;
        const TO = MO && qO.current;
        ZO.current = TO, null === (DO = CO.current) || void 0 === DO || DO.call(CO, TO), "shapes" === dO.current.style && rO(TO)
      }));
      const cO = (0, LO.g)(DO, MO.touchActionButtons),
        JO = (0, aO.b)(pO, xO);
      if (null !== fO) {
        if (!1 === JO) return null
      } else {
        if (!(null !== JO && void 0 !== JO ? JO : (0, aO.g)(AO, KO > 1, cO, wO))) return null;
        if ("movement" === HO || "cursor" === HO) return null
      }
      return (0, PO.jsxs)(PO.Fragment, {
        children: [NO && (0, PO.jsx)(eO, {
          custom: lO.forGuns && "shapes" === lO.style ? lO : null,
          touch: DO,
          watched: null !== fO
        }), !NO && (0, PO.jsx)(gO.e, {
          settings: lO,
          touch: DO,
          pressRef: CO,
          pressed: "shapes" === lO.style ? hO : ZO.current
        })]
      })
    }));

    function XO() {
      return HO.gameBridge.lookup("cameraZoom", null)
    }
    const pO = [{
        current: null
      }, {
        current: null
      }, {
        current: null
      }, {
        current: null
      }],
      wO = {
        current: null
      },
      CO = {
        current: null
      };
    let ZO = 0,
      KO = 0,
      UO = !1;

    function sO(OO) {
      KO = OO, pO[0].current || wO.current || CO.current ? jO(AO()) : ZO = OO
    }

    function AO() {
      return UO ? 0 : KO
    }

    function RO(OO) {
      return ((0, aO.f)(OO) - (0, aO.f)(0)) * window.innerHeight / 100
    }

    function jO(OO) {
      var DO;
      if (null === (DO = CO.current) || void 0 === DO || DO.call(CO, RO(OO)), pO[0].current) {
        const DO = `${(0,aO.f)(OO)}vh`;
        pO[0].current.style.transform = `translateX(calc(0px - ${DO}))`, pO[1].current.style.transform = `translateX(calc(0px + ${DO}))`, pO[2].current.style.transform = `translateY(calc(0px - ${DO}))`, pO[3].current.style.transform = `translateY(calc(0px + ${DO}))`
      }
      wO.current && (wO.current.style.filter = `blur(${Math.round(OO/10)}px)`)
    }

    function eO(OO) {
      let {
        custom: DO,
        touch: MO,
        watched: HO
      } = OO;
      const IO = (0, SO.g)("aimingOverlay", "none"),
        uO = "1.2vh",
        kO = "0.3vh";
      (0, TO.useEffect)((() => {
        ZO && !UO && jO(ZO)
      }), []);
      const aO = (0, TO.useRef)(null !== DO),
        QO = (0, TO.useRef)(!1);
      return (0, TO.useLayoutEffect)((() => {
        var OO;
        (UO = HO, DO) ? null === (OO = CO.current) || void 0 === OO || OO.call(CO, RO(AO())): (aO.current || HO || QO.current) && jO(AO());
        aO.current = null !== DO, QO.current = HO
      }), [DO, HO]), (0, TO.useLayoutEffect)((() => () => {
        UO = !1
      }), []), (0, PO.jsxs)(PO.Fragment, {
        children: ["sniper" === IO && (0, PO.jsxs)("div", {
          ref: wO,
          className: "GunCrosshairOverlayWrapper",
          children: [(0, PO.jsx)("div", {
            className: "GunCrosshairOverlay"
          }), (0, PO.jsx)("div", {
            className: "GunCrosshairOverlayLine1"
          }), (0, PO.jsx)("div", {
            className: "GunCrosshairOverlayLine2"
          }), (0, PO.jsx)("div", {
            className: "GunCrosshairOverlayDot"
          })]
        }), (0, PO.jsxs)("div", {
          className: "GunCrosshairWrapper",
          style: {
            opacity: "sniper" === IO ? 0 : 1
          },
          children: [DO && (0, PO.jsx)(gO.e, {
            settings: DO,
            touch: MO,
            spreadRef: CO
          }), !DO && (0, PO.jsxs)(PO.Fragment, {
            children: [(0, PO.jsx)("div", {
              className: "GunCrosshair",
              style: {
                width: uO,
                height: kO,
                top: "49.85vh",
                left: "calc(50vw - 0.6vh)"
              },
              ref: pO[0]
            }), (0, PO.jsx)("div", {
              className: "GunCrosshair",
              style: {
                width: uO,
                height: kO,
                top: "49.85vh",
                left: "calc(50vw - 0.6vh)"
              },
              ref: pO[1]
            }), (0, PO.jsx)("div", {
              className: "GunCrosshair",
              style: {
                width: kO,
                height: uO,
                top: "49.4vh",
                left: "calc(50vw - 0.15vh)"
              },
              ref: pO[2]
            }), (0, PO.jsx)("div", {
              className: "GunCrosshair",
              style: {
                width: kO,
                height: uO,
                top: "49.4vh",
                left: "calc(50vw - 0.15vh)"
              },
              ref: pO[3]
            })]
          })]
        })]
      })
    }
  },
  42088: (OO, DO, MO) => {
    function TO(OO, DO, MO, TO) {
      return !(MO && !OO.aimable) && (!DO || OO.gun && "head" !== TO)
    }

    function SO(OO) {
      return Math.max(.1 * OO, 1)
    }

    function HO(OO, DO) {
      return !OO && DO
    }
    MO.d(DO, {
      b: () => HO,
      f: () => SO,
      g: () => TO
    })
  },
  42095: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => uO,
      f: () => IO
    });
    let TO = null;
    const SO = {
        crosshairAccuracy: [],
        turnDamageIndicators: [],
        turnSoundCues: []
      },
      HO = {
        crosshairAccuracy: OO => {
          const DO = SO.crosshairAccuracy.at(-1);
          DO ? DO.hook(OO) : TO = OO
        },
        turnDamageIndicators: OO => {
          var DO;
          null === (DO = SO.turnDamageIndicators.at(-1)) || void 0 === DO || DO.hook(OO)
        },
        turnSoundCues: OO => {
          var DO;
          null === (DO = SO.turnSoundCues.at(-1)) || void 0 === DO || DO.hook(OO)
        }
      };

    function IO(OO, DO) {
      const MO = {
          hook: DO
        },
        IO = SO[OO];
      if (IO.push(MO), "crosshairAccuracy" === OO && null !== TO) {
        const OO = TO;
        TO = null, HO.crosshairAccuracy(OO)
      }
      return () => {
        const OO = IO.indexOf(MO); - 1 !== OO && IO.splice(OO, 1)
      }
    }

    function uO() {
      return HO
    }
  },
  12702: (OO, DO, MO) => {
    function TO(OO, DO) {
      return 0 === OO.length ? 0 : OO[Math.min(OO.length - 1, Math.floor(DO * OO.length))]
    }

    function SO(OO) {
      return OO.toFixed(1)
    }
    MO.d(DO, {
      d: () => SO,
      f: () => TO
    })
  },
  38531: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => SO
    });
    var TO = MO(3320);

    function SO(OO) {
      return OO === (0, TO.f)().pW ? (0, TO.f)().wW : OO
    }
  },
  38521: (OO, DO, MO) => {
    MO.r(DO), MO.d(DO, {
      soundManager: () => jO,
      soundVolumes: () => sO
    });
    var TO = MO(13260),
      SO = MO(861),
      HO = MO(7799),
      IO = MO(13258),
      uO = MO(38528),
      kO = MO(38587),
      aO = MO(38531),
      QO = MO(398),
      LO = MO.n(QO),
      gO = MO(3320),
      zO = MO(38582),
      EO = MO(18),
      PO = MO(13),
      xO = MO(38538),
      XO = MO(38543),
      pO = MO(38551),
      wO = MO(38559),
      CO = MO(38565),
      ZO = MO(38572),
      KO = MO(38579);
    const UO = new Set(["note"]),
      sO = {
        gunHeadshot: .96,
        bulletShellBounce: .18,
        firstPersonReload: .24,
        thirdPersonReload: .08,
        gunShot: .4
      };
    const AO = {
      stop: () => AO,
      fade: () => AO,
      rate: () => AO,
      stopsAtOnce: () => !1,
      isAlive: () => !1,
      getDurationMs: () => 0,
      getVolume: () => 0,
      getRelativeVolume: () => 0,
      setRelativeVolume: () => AO,
      setPannerAttr: () => AO,
      setPosition: () => AO,
      setMuffle: () => AO
    };
    class RO {
      constructor(OO, DO) {
        this._howl = void 0, this._volumeMultiplier = void 0, this._loadFailed = !1, this._unloaded = !1, this._volumeMultiplier = new kO.f, this._volumeMultiplier.setMultiplierType("globalVolume", DO), this._howl = (0, uO.countDecodesAs)(new HO.Howl({
          src: [...(0, TO.x)(OO).src],
          pool: 15
        }), "sound"), this._howl.once("loaderror", (() => {
          this._loadFailed = !0
        }))
      }
      play() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const DO = this._howl.play(IO.e);
        OO && this._howl.loop(!0, DO);
        let MO = 1;
        (0, IO.h)(this._howl, this._volumeMultiplier.getTotalMultipliedVal(), DO);
        const TO = {
          stop: () => {
            var OO;
            return null === (OO = this.liveHowl()) || void 0 === OO || OO.stop(DO), TO
          },
          fade: (OO, MO, SO) => {
            var HO;
            return null === (HO = this.liveHowl()) || void 0 === HO || HO.fade(OO, MO, SO, DO), TO
          },
          rate: OO => {
            var MO;
            return null === (MO = this.liveHowl()) || void 0 === MO || MO.rate(OO, DO), TO
          },
          stopsAtOnce: () => this._howl.playing(DO) && !this._howl._playLock,
          isAlive: () => {
            const OO = this._howl._soundById(DO);
            return !this._loadFailed && !!OO && !OO._ended
          },
          getDurationMs: () => this._howl._soundById(DO) ? 1e3 * this._howl.duration(DO) / this._howl.rate(DO) : 0,
          getVolume: () => MO * this._volumeMultiplier.getTotalMultipliedVal(),
          getRelativeVolume: () => MO,
          setRelativeVolume: OO => {
            if (OO > 1) throw new Error("Volume should be <= 1");
            MO = PO.e.get("soundOnFromAd") ? OO : 0;
            const SO = this.liveHowl();
            return SO && (0, IO.h)(SO, Math.min(1, MO * this._volumeMultiplier.getTotalMultipliedVal()), DO), TO
          },
          setPannerAttr: OO => {
            let {
              coneInnerAngle: MO,
              coneOuterAngle: SO = 360,
              coneOuterGain: HO,
              distanceModel: IO,
              maxDistance: uO,
              panningModel: kO,
              refDistance: aO,
              rolloffFactor: QO
            } = OO;
            return this._setPannerAttr({
              id: DO,
              coneInnerAngle: MO,
              coneOuterAngle: SO,
              coneOuterGain: HO,
              distanceModel: IO,
              maxDistance: uO,
              panningModel: kO,
              refDistance: aO,
              rolloffFactor: QO
            }), TO
          },
          setPosition: OO => {
            var MO;
            return null === (MO = this.liveHowl()) || void 0 === MO || MO.pos(OO[2], OO[1], OO[0], DO), TO
          },
          setMuffle: OO => {
            const MO = this.liveHowl();
            return MO && (0, KO.e)(MO, DO, OO), TO
          }
        };
        return TO
      }
      liveHowl() {
        return this._unloaded ? null : this._howl
      }
      loaded() {
        return "loaded" === this._howl.state()
      }
      unloadOnceIdle() {
        (0, IO.k)(this._howl, (() => {
          this._unloaded = !0
        }))
      }
      setGlobalVolume(OO) {
        this._volumeMultiplier.setMultiplierType("globalVolume", OO), this._howl.volume(OO)
      }
      _setPannerAttr(OO) {
        let {
          id: DO,
          coneInnerAngle: MO = 360,
          coneOuterAngle: TO = 360,
          coneOuterGain: SO = 0,
          distanceModel: HO = "inverse",
          maxDistance: IO = 1e3,
          panningModel: uO = "HRTF",
          refDistance: kO = zO.h,
          rolloffFactor: aO = 1
        } = OO;
        const QO = this.liveHowl();
        if (null === QO) return;
        QO.pannerAttr({
          coneOuterAngle: TO
        }, DO);
        const LO = {
          coneInnerAngle: MO,
          coneOuterAngle: TO,
          coneOuterGain: SO,
          distanceModel: HO,
          maxDistance: IO,
          panningModel: uO,
          refDistance: kO,
          rolloffFactor: aO
        };
        QO.pannerAttr(LO, DO)
      }
    }
    const jO = new class {
      constructor() {
        this.stereoSounds = {}, this.spatialSounds = {}, this.spatialVoices = new xO.d, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, EO.k.subscribe("appManagerUpdated|soundVolume", (OO => {
          const DO = Object.values(this.stereoSounds).concat(Object.values(this.spatialSounds));
          for (const MO of DO) MO.setGlobalVolume(OO)
        }))
      }
      play(OO, DO) {
        var MO;
        let HO, IO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null === (MO = (0, gO.f)()) || void 0 === MO ? void 0 : MO.wW,
          uO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : zO.e,
          kO = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : zO.h,
          QO = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        var EO;
        (0, gO.f)() ? HO = !!Array.isArray(IO) || (0, aO.e)(IO) !== (null === (EO = (0, gO.f)()) || void 0 === EO ? void 0 : EO.wW): HO = !1;
        const PO = (0, TO.o)(OO),
          XO = this.loadSound(HO ? this.spatialSounds : this.stereoSounds, OO);
        if (!HO) {
          const OO = XO.play(QO);
          return OO.setRelativeVolume(DO), OO
        }
        const pO = (0, gO.f)(),
          wO = Array.isArray(IO) ? IO : pO.pU.gC(IO),
          CO = pO.pU.gC(pO.wW);
        if (!wO || LO().sqrDist(wO, CO) > uO * uO) return AO;
        let KO;
        if (!QO) {
          if (!this.spatialVoices.admit({
              group: UO.has(PO) ? null : (0, xO.j)(OO),
              loudness: (0, xO.g)(DO, LO().KQ(wO, CO), kO),
              startMs: performance.now(),
              getDurationMs: () => {
                var OO, DO;
                return null !== (OO = null === (DO = KO) || void 0 === DO ? void 0 : DO.getDurationMs()) && void 0 !== OO ? OO : 0
              },
              isAlive: () => {
                var OO, DO;
                return null !== (OO = null === (DO = KO) || void 0 === DO ? void 0 : DO.isAlive()) && void 0 !== OO && OO
              },
              canStop: () => {
                var OO, DO;
                return null !== (OO = null === (DO = KO) || void 0 === DO ? void 0 : DO.stopsAtOnce()) && void 0 !== OO && OO
              },
              stop: () => {
                var OO;
                null === (OO = KO) || void 0 === OO || OO.stop()
              }
            })) return AO
        }
        return KO = XO.play(QO), KO.setRelativeVolume(DO), KO.setPannerAttr({
          refDistance: kO
        }), KO.setPosition([wO[0], wO[1] + SO.g.mg * SO.g.playerEyeToHeightRatio, wO[2]]), !QO && (0, ZO.j)() && (0, ZO.f)(PO, OO, wO[0] - CO[0], wO[2] - CO[2]), KO
      }
      preload(OO) {
        const DO = (0, TO.u)(OO) ? [OO] : (0, TO.B)(OO);
        if (0 === DO.length) throw new Error(`Invalid sound name ${OO} (no sound has it or starts with it)`);
        for (const MO of DO) this.loadSound(this.stereoSounds, MO)
      }
      preloadAtIdle(OO) {
        let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : wO.b;
        const MO = OO.filter((OO => !this.idlePreloads.has(OO)));
        for (const SO of MO) this.idlePreloads.add(SO);
        const TO = this.idlePreloadGeneration;
        (0, pO.e)(MO, {
          ...DO,
          WO: () => TO !== this.idlePreloadGeneration,
          fetchFile: OO => {
            this.idlePreloads.delete(OO);
            try {
              return this.preload(OO), Promise.resolve()
            } catch (DO) {
              return Promise.reject(DO)
            }
          }
        })
      }
      loadSound(OO, DO) {
        const MO = OO[DO];
        if (MO) return MO;
        const SO = this.makeSound(OO, DO);
        for (const IO of null !== (HO = (0, TO.v)(DO)) && void 0 !== HO ? HO : []) {
          var HO;
          OO[IO] || this.makeSound(OO, IO)
        }
        return SO
      }
      makeSound(OO, DO) {
        (0, wO.e)(DO);
        const MO = new RO(DO, PO.e.get("soundVolume"));
        return OO[DO] = MO, MO
      }
      freeSoundsAfterGame() {
        (0, CO.b)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
      }
      freeSounds() {
        for (const OO of [this.stereoSounds, this.spatialSounds])
          for (const [DO, MO] of Object.entries(OO)) !XO.c.has((0, TO.o)(DO)) && MO.loaded() && (MO.unloadOnceIdle(), delete OO[DO])
      }
    }
  },
  42206: (OO, DO, MO) => {
    function TO(OO, DO) {
      var MO, TO, SO, HO, IO, uO, kO, aO;
      return OO.name === DO.name && ((null === (MO = OO.attributes) || void 0 === MO || null === (TO = MO.customAttributes) || void 0 === TO ? void 0 : TO.stackKey) === (null === (SO = DO.attributes) || void 0 === SO || null === (HO = SO.customAttributes) || void 0 === HO ? void 0 : HO.stackKey) && (!0 !== (null === (IO = OO.attributes) || void 0 === IO || null === (uO = IO.customAttributes) || void 0 === uO ? void 0 : uO.unstackable) && !0 !== (null === (kO = DO.attributes) || void 0 === kO || null === (aO = kO.customAttributes) || void 0 === aO ? void 0 : aO.unstackable)))
    }
    MO.d(DO, {
      b: () => TO
    })
  },
  42369: (OO, DO, MO) => {
    function TO(OO) {
      return OO.includes("Leaf Bed")
    }

    function SO(OO) {
      return / Bed(?: Head)?(?:\||$)/.test(OO) && !TO(OO)
    }

    function HO(OO) {
      return OO.includes(" Strongbed")
    }

    function IO(OO) {
      return TO(OO) || SO(OO) || HO(OO)
    }
    MO.d(DO, {
      b: () => IO,
      d: () => TO,
      e: () => HO,
      i: () => SO
    })
  },
  42365: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => uO
    });
    var TO = MO(42369),
      SO = MO(9579);
    let HO = null;

    function IO() {
      if (null !== HO) return HO;
      const OO = [],
        DO = [],
        MO = [],
        IO = [];
      for (const HO of Object.keys(SO.m))(0, TO.d)(HO) ? OO.push(HO) : (0, TO.i)(HO) && DO.push(HO), (0, TO.e)(HO) && MO.push(HO), (HO.includes(" Bed Head") || HO.includes(" Strongbed Head")) && IO.push(HO);
      return HO = {
        leafBeds: OO,
        woolBeds: DO,
        strongBeds: MO,
        beds: [...OO, ...DO, ...MO],
        bedHeads: IO
      }, HO
    }
    const uO = {
      get leafBeds() {
        return IO().leafBeds
      },
      get woolBeds() {
        return IO().woolBeds
      },
      get strongBeds() {
        return IO().strongBeds
      },
      get beds() {
        return IO().beds
      },
      get bedHeads() {
        return IO().bedHeads
      },
      blockRemoveActionRoots: ["Chest", "Loot Chest", "Iron Chest", "Mailbox", "Bookshelf", "Empty Bookshelf"]
    }
  },
  9426: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => IO,
      h: () => SO,
      i: () => kO,
      j: () => HO,
      m: () => aO,
      q: () => TO,
      s: () => uO
    });
    let TO = function(OO) {
        return OO[OO.DEFAULT = 0] = "DEFAULT", OO[OO.BOAT = 1] = "BOAT", OO[OO.GLIDER = 2] = "GLIDER", OO[OO.BALLOON = 3] = "BALLOON", OO[OO.SLEEPING = 4] = "SLEEPING", OO[OO.RIDING_MOB = 5] = "RIDING_MOB", OO[OO.CAR = 6] = "CAR", OO[OO.HOVERCRAFT = 7] = "HOVERCRAFT", OO
      }({}),
      SO = function(OO) {
        return OO[OO.WOOD = 0] = "WOOD", OO[OO.OBSIDIAN = 1] = "OBSIDIAN", OO[OO.SPEED = 2] = "SPEED", OO
      }({}),
      HO = function(OO) {
        return OO[OO.WOOD = 0] = "WOOD", OO[OO.IRON = 1] = "IRON", OO[OO.GOLD = 2] = "GOLD", OO[OO.DIAMOND = 3] = "DIAMOND", OO
      }({}),
      IO = function(OO) {
        return OO[OO.YELLOW = 0] = "YELLOW", OO[OO.WHITE = 1] = "WHITE", OO[OO.RED = 2] = "RED", OO[OO.PURPLE = 3] = "PURPLE", OO[OO.PINK = 4] = "PINK", OO[OO.ORANGE = 5] = "ORANGE", OO[OO.MAGENTA = 6] = "MAGENTA", OO[OO.LIME = 7] = "LIME", OO[OO.LIGHT_GRAY = 8] = "LIGHT_GRAY", OO[OO.LIGHT_BLUE = 9] = "LIGHT_BLUE", OO[OO.GREEN = 10] = "GREEN", OO[OO.GRAY = 11] = "GRAY", OO[OO.CYAN = 12] = "CYAN", OO[OO.BROWN = 13] = "BROWN", OO[OO.BLUE = 14] = "BLUE", OO[OO.BLACK = 15] = "BLACK", OO
      }({}),
      uO = function(OO) {
        return OO[OO.ROTATION_1 = 0] = "ROTATION_1", OO[OO.ROTATION_2 = 1] = "ROTATION_2", OO[OO.ROTATION_3 = 2] = "ROTATION_3", OO[OO.ROTATION_4 = 3] = "ROTATION_4", OO
      }({}),
      kO = function(OO) {
        return OO[OO.KART = 0] = "KART", OO[OO.OFF_ROADER = 1] = "OFF_ROADER", OO[OO.CAR = 2] = "CAR", OO[OO.GOLD_MINING_DRILL = 3] = "GOLD_MINING_DRILL", OO[OO.ARMORED_CAR = 4] = "ARMORED_CAR", OO[OO.IRON_MINING_DRILL = 5] = "IRON_MINING_DRILL", OO[OO.DIAMOND_MINING_DRILL = 6] = "DIAMOND_MINING_DRILL", OO[OO.MOONSTONE_MINING_DRILL = 7] = "MOONSTONE_MINING_DRILL", OO
      }({});
    TO.DEFAULT, TO.BOAT, SO.SPEED, TO.GLIDER, HO.DIAMOND, TO.BALLOON, IO.BLACK, TO.SLEEPING, uO.ROTATION_4, TO.RIDING_MOB, TO.CAR, kO.MOONSTONE_MINING_DRILL, TO.HOVERCRAFT;
    let aO = function(OO) {
      return OO[OO.NORMAL = 0] = "NORMAL", OO[OO.GLIDING = 1] = "GLIDING", OO[OO.FLOATING = 2] = "FLOATING", OO
    }({})
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);