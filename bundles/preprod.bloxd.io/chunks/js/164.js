export const id = 164;
export const ids = [164, 268];
export const modules = {
  42150: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => rD,
      h: () => ID
    });
    FD(38623);
    var kD = FD(66),
      sD = FD(1855),
      UD = FD(2711),
      xD = FD(2772),
      dD = FD(18),
      uD = FD(4150),
      pD = FD(42157),
      zD = FD(42159),
      jD = FD(38585),
      tD = FD(38617),
      eD = FD(38652),
      yD = FD(38644);
    var hD = FD(1349);
    const rD = (0, kD.memo)((function() {
      var DD;
      const {
        isTouchScreen: JD,
        clientEscMenuOptions: FD,
        scriptedCameraFacing: UD,
        crosshairShownOverride: rD,
        crosshairGameView: BD
      } = (0, dD.p)(["isTouchScreen", "clientEscMenuOptions", "scriptedCameraFacing", "crosshairShownOverride", "crosshairGameView"]), LD = (0, uD.n)("gunshotOrigin"), SD = (0, kD.useRef)(null), fD = (0, kD.useRef)(!1), [nD, qD] = (0, kD.useState)(GD);
      (0, sD.f)("cameraZoomSet", qD), (0, kD.useEffect)((() => {
        qD(GD())
      }), []);
      const cD = (0, xD.l)("heldItemAim"),
        CD = (0, eD.k)(),
        ZD = (0, uD.n)("_spectatorHud"),
        bD = null !== (DD = null === ZD || void 0 === ZD ? void 0 : ZD.watchingId) && void 0 !== DD ? DD : null,
        TD = !0 === (null === ZD || void 0 === ZD ? void 0 : ZD.close),
        iD = null === ZD || void 0 === ZD ? void 0 : ZD.viewedCrosshair,
        mD = null === ZD || void 0 === ZD ? void 0 : ZD.holdsGun,
        KD = (0, kD.useMemo)((() => function(DD, JD) {
          if (null === DD || void 0 === DD || null === DD.watchingId || !DD.close) return null;
          const FD = void 0 === DD.viewedCrosshair ? null : (0, yD.f)(DD.viewedCrosshair);
          return {
            settings: null !== FD && void 0 !== FD ? FD : JD,
            gun: !0 === DD.holdsGun
          }
        }({
          watchingId: bD,
          close: TD,
          viewedCrosshair: iD,
          holdsGun: mD
        }, CD)), [bD, TD, iD, mD, CD]),
        ED = null === KD ? cD.gun : KD.gun,
        YD = null === KD ? CD : KD.settings,
        MD = (0, kD.useRef)(YD);
      MD.current = YD;
      const ND = (0, kD.useRef)(!0);
      ND.current = null === KD;
      const [aD, RD] = (0, kD.useState)(!1);
      (0, kD.useEffect)((() => (0, zD.d)("crosshairAccuracy", ID)), []), (0, sD.f)("mouseState", (DD => {
        let {
          isDown: JD
        } = DD;
        const FD = JD && ND.current;
        fD.current = FD, SD.current && (SD.current.style.transform = (0, tD.g)(FD, MD.current.growOnClick)), "shapes" === MD.current.style && RD(FD)
      }));
      const HD = (0, jD.d)(JD, FD.touchActionButtons),
        oD = (0, pD.d)(BD, rD);
      if (null !== KD) {
        if (!1 === oD) return null
      } else {
        if (!(null !== oD && void 0 !== oD ? oD : (0, pD.j)(cD, nD > 1, HD, LD))) return null;
        if ("movement" === UD || "cursor" === UD) return null
      }
      return (0, hD.jsxs)(hD.Fragment, {
        children: [ED && (0, hD.jsx)(VD, {
          custom: YD.forGuns && "shapes" === YD.style ? YD : null,
          touch: JD,
          watched: null !== KD
        }), !ED && (0, hD.jsx)(tD.e, {
          settings: YD,
          touch: JD,
          pressRef: SD,
          pressed: "shapes" === YD.style ? aD : fD.current
        })]
      })
    }));

    function GD() {
      return UD.gameBridge.lookup("cameraZoom", null)
    }
    const BD = [{
        current: null
      }, {
        current: null
      }, {
        current: null
      }, {
        current: null
      }],
      LD = {
        current: null
      },
      SD = {
        current: null
      };
    let fD = 0,
      nD = 0,
      qD = !1;

    function ID(DD) {
      nD = DD, BD[0].current || LD.current || SD.current ? ZD(cD()) : fD = DD
    }

    function cD() {
      return qD ? 0 : nD
    }

    function CD(DD) {
      return ((0, pD.f)(DD) - (0, pD.f)(0)) * window.innerHeight / 100
    }

    function ZD(DD) {
      var JD;
      if (null === (JD = SD.current) || void 0 === JD || JD.call(SD, CD(DD)), BD[0].current) {
        const JD = `${(0,pD.f)(DD)}vh`;
        BD[0].current.style.transform = `translateX(calc(0px - ${JD}))`, BD[1].current.style.transform = `translateX(calc(0px + ${JD}))`, BD[2].current.style.transform = `translateY(calc(0px - ${JD}))`, BD[3].current.style.transform = `translateY(calc(0px + ${JD}))`
      }
      LD.current && (LD.current.style.filter = `blur(${Math.round(DD/10)}px)`)
    }

    function VD(DD) {
      let {
        custom: JD,
        touch: FD,
        watched: UD
      } = DD;
      const xD = (0, sD.i)("aimingOverlay", "none"),
        dD = "1.2vh",
        uD = "0.3vh";
      (0, kD.useEffect)((() => {
        fD && !qD && ZD(fD)
      }), []);
      const pD = (0, kD.useRef)(null !== JD),
        zD = (0, kD.useRef)(!1);
      return (0, kD.useLayoutEffect)((() => {
        var DD;
        (qD = UD, JD) ? null === (DD = SD.current) || void 0 === DD || DD.call(SD, CD(cD())): (pD.current || UD || zD.current) && ZD(cD());
        pD.current = null !== JD, zD.current = UD
      }), [JD, UD]), (0, kD.useLayoutEffect)((() => () => {
        qD = !1
      }), []), (0, hD.jsxs)(hD.Fragment, {
        children: ["sniper" === xD && (0, hD.jsxs)("div", {
          ref: LD,
          className: "GunCrosshairOverlayWrapper",
          children: [(0, hD.jsx)("div", {
            className: "GunCrosshairOverlay"
          }), (0, hD.jsx)("div", {
            className: "GunCrosshairOverlayLine1"
          }), (0, hD.jsx)("div", {
            className: "GunCrosshairOverlayLine2"
          }), (0, hD.jsx)("div", {
            className: "GunCrosshairOverlayDot"
          })]
        }), (0, hD.jsxs)("div", {
          className: "GunCrosshairWrapper",
          style: {
            opacity: "sniper" === xD ? 0 : 1
          },
          children: [JD && (0, hD.jsx)(tD.e, {
            settings: JD,
            touch: FD,
            spreadRef: SD
          }), !JD && (0, hD.jsxs)(hD.Fragment, {
            children: [(0, hD.jsx)("div", {
              className: "GunCrosshair",
              style: {
                width: dD,
                height: uD,
                top: "49.85vh",
                left: "calc(50vw - 0.6vh)"
              },
              ref: BD[0]
            }), (0, hD.jsx)("div", {
              className: "GunCrosshair",
              style: {
                width: dD,
                height: uD,
                top: "49.85vh",
                left: "calc(50vw - 0.6vh)"
              },
              ref: BD[1]
            }), (0, hD.jsx)("div", {
              className: "GunCrosshair",
              style: {
                width: uD,
                height: dD,
                top: "49.4vh",
                left: "calc(50vw - 0.15vh)"
              },
              ref: BD[2]
            }), (0, hD.jsx)("div", {
              className: "GunCrosshair",
              style: {
                width: uD,
                height: dD,
                top: "49.4vh",
                left: "calc(50vw - 0.15vh)"
              },
              ref: BD[3]
            })]
          })]
        })]
      })
    }
  },
  42157: (DD, JD, FD) => {
    function kD(DD, JD, FD, kD) {
      return !(FD && !DD.aimable) && (!JD || DD.gun && "head" !== kD)
    }

    function sD(DD) {
      return Math.max(.1 * DD, 1)
    }

    function UD(DD, JD) {
      return !DD && JD
    }
    FD.d(JD, {
      d: () => UD,
      f: () => sD,
      j: () => kD
    })
  },
  42159: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => dD,
      d: () => xD
    });
    let kD = null;
    const sD = {
        crosshairAccuracy: [],
        turnDamageIndicators: [],
        turnSoundCues: []
      },
      UD = {
        crosshairAccuracy: DD => {
          const JD = sD.crosshairAccuracy.at(-1);
          JD ? JD.hook(DD) : kD = DD
        },
        turnDamageIndicators: DD => {
          var JD;
          null === (JD = sD.turnDamageIndicators.at(-1)) || void 0 === JD || JD.hook(DD)
        },
        turnSoundCues: DD => {
          var JD;
          null === (JD = sD.turnSoundCues.at(-1)) || void 0 === JD || JD.hook(DD)
        }
      };

    function xD(DD, JD) {
      const FD = {
          hook: JD
        },
        xD = sD[DD];
      if (xD.push(FD), "crosshairAccuracy" === DD && null !== kD) {
        const DD = kD;
        kD = null, UD.crosshairAccuracy(DD)
      }
      return () => {
        const DD = xD.indexOf(FD); - 1 !== DD && xD.splice(DD, 1)
      }
    }

    function dD() {
      return UD
    }
  },
  12071: (DD, JD, FD) => {
    function kD(DD, JD) {
      return 0 === DD.length ? 0 : DD[Math.min(DD.length - 1, Math.floor(JD * DD.length))]
    }

    function sD(DD) {
      return DD.toFixed(1)
    }
    FD.d(JD, {
      d: () => sD,
      h: () => kD
    })
  },
  38043: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => sD
    });
    var kD = FD(3278);

    function sD(DD) {
      return DD === (0, kD.e)().XE ? (0, kD.e)().pY : DD
    }
  },
  38034: (DD, JD, FD) => {
    FD.r(JD), FD.d(JD, {
      soundManager: () => ZD,
      soundVolumes: () => ID
    });
    var kD = FD(12619),
      sD = FD(870),
      UD = FD(7616),
      xD = FD(12612),
      dD = FD(38040),
      uD = FD(38095),
      pD = FD(38043),
      zD = FD(439),
      jD = FD.n(zD),
      tD = FD(3278),
      eD = FD(38087),
      yD = FD(22),
      hD = FD(18),
      rD = FD(38047),
      GD = FD(38054),
      BD = FD(38059),
      LD = FD(38062),
      SD = FD(38075),
      fD = FD(38077),
      nD = FD(38084);
    const qD = new Set(["note"]),
      ID = {
        gunHeadshot: .96,
        bulletShellBounce: .18,
        firstPersonReload: .24,
        thirdPersonReload: .08,
        gunShot: .4
      };
    const cD = {
      stop: () => cD,
      fade: () => cD,
      rate: () => cD,
      stopsAtOnce: () => !1,
      isAlive: () => !1,
      getDurationMs: () => 0,
      getVolume: () => 0,
      getRelativeVolume: () => 0,
      setRelativeVolume: () => cD,
      setPannerAttr: () => cD,
      setPosition: () => cD,
      setMuffle: () => cD
    };
    class CD {
      constructor(DD, JD) {
        this._howl = void 0, this._volumeMultiplier = void 0, this._loadFailed = !1, this._unloaded = !1, this._volumeMultiplier = new uD.f, this._volumeMultiplier.setMultiplierType("globalVolume", JD), this._howl = (0, dD.countDecodesAs)(new UD.Howl({
          src: [...(0, kD.z)(DD).src],
          pool: 15
        }), "sound"), this._howl.once("loaderror", (() => {
          this._loadFailed = !0
        }))
      }
      play() {
        let DD = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const JD = this._howl.play(xD.c);
        DD && this._howl.loop(!0, JD);
        let FD = 1;
        (0, xD.e)(this._howl, this._volumeMultiplier.getTotalMultipliedVal(), JD);
        const kD = {
          stop: () => {
            var DD;
            return null === (DD = this.liveHowl()) || void 0 === DD || DD.stop(JD), kD
          },
          fade: (DD, FD, sD) => {
            var UD;
            return null === (UD = this.liveHowl()) || void 0 === UD || UD.fade(DD, FD, sD, JD), kD
          },
          rate: DD => {
            var FD;
            return null === (FD = this.liveHowl()) || void 0 === FD || FD.rate(DD, JD), kD
          },
          stopsAtOnce: () => this._howl.playing(JD) && !this._howl._playLock,
          isAlive: () => {
            const DD = this._howl._soundById(JD);
            return !this._loadFailed && !!DD && !DD._ended
          },
          getDurationMs: () => this._howl._soundById(JD) ? 1e3 * this._howl.duration(JD) / this._howl.rate(JD) : 0,
          getVolume: () => FD * this._volumeMultiplier.getTotalMultipliedVal(),
          getRelativeVolume: () => FD,
          setRelativeVolume: DD => {
            if (DD > 1) throw new Error("Volume should be <= 1");
            FD = hD.e.get("soundOnFromAd") ? DD : 0;
            const sD = this.liveHowl();
            return sD && (0, xD.e)(sD, Math.min(1, FD * this._volumeMultiplier.getTotalMultipliedVal()), JD), kD
          },
          setPannerAttr: DD => {
            let {
              coneInnerAngle: FD,
              coneOuterAngle: sD = 360,
              coneOuterGain: UD,
              distanceModel: xD,
              maxDistance: dD,
              panningModel: uD,
              refDistance: pD,
              rolloffFactor: zD
            } = DD;
            return this._setPannerAttr({
              id: JD,
              coneInnerAngle: FD,
              coneOuterAngle: sD,
              coneOuterGain: UD,
              distanceModel: xD,
              maxDistance: dD,
              panningModel: uD,
              refDistance: pD,
              rolloffFactor: zD
            }), kD
          },
          setPosition: DD => {
            var FD;
            return null === (FD = this.liveHowl()) || void 0 === FD || FD.pos(DD[2], DD[1], DD[0], JD), kD
          },
          setMuffle: DD => {
            const FD = this.liveHowl();
            return FD && (0, nD.d)(FD, JD, DD), kD
          }
        };
        return kD
      }
      liveHowl() {
        return this._unloaded ? null : this._howl
      }
      loaded() {
        return "loaded" === this._howl.state()
      }
      unloadOnceIdle() {
        (0, xD.i)(this._howl, (() => {
          this._unloaded = !0
        }))
      }
      setGlobalVolume(DD) {
        this._volumeMultiplier.setMultiplierType("globalVolume", DD), this._howl.volume(DD)
      }
      _setPannerAttr(DD) {
        let {
          id: JD,
          coneInnerAngle: FD = 360,
          coneOuterAngle: kD = 360,
          coneOuterGain: sD = 0,
          distanceModel: UD = "inverse",
          maxDistance: xD = 1e3,
          panningModel: dD = "HRTF",
          refDistance: uD = eD.e,
          rolloffFactor: pD = 1
        } = DD;
        const zD = this.liveHowl();
        if (null === zD) return;
        zD.pannerAttr({
          coneOuterAngle: kD
        }, JD);
        const jD = {
          coneInnerAngle: FD,
          coneOuterAngle: kD,
          coneOuterGain: sD,
          distanceModel: UD,
          maxDistance: xD,
          panningModel: dD,
          refDistance: uD,
          rolloffFactor: pD
        };
        zD.pannerAttr(jD, JD)
      }
    }
    const ZD = new class {
      constructor() {
        this.stereoSounds = {}, this.spatialSounds = {}, this.spatialVoices = new rD.e, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, yD.h.subscribe("appManagerUpdated|soundVolume", (DD => {
          const JD = Object.values(this.stereoSounds).concat(Object.values(this.spatialSounds));
          for (const FD of JD) FD.setGlobalVolume(DD)
        }))
      }
      play(DD, JD) {
        var FD;
        let UD, xD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null === (FD = (0, tD.e)()) || void 0 === FD ? void 0 : FD.pY,
          dD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : eD.c,
          uD = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : eD.e,
          zD = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        var yD;
        (0, tD.e)() ? UD = !!Array.isArray(xD) || (0, pD.b)(xD) !== (null === (yD = (0, tD.e)()) || void 0 === yD ? void 0 : yD.pY): UD = !1;
        const hD = (0, kD.o)(DD),
          GD = this.loadSound(UD ? this.spatialSounds : this.stereoSounds, DD);
        if (!UD) {
          const DD = GD.play(zD);
          return DD.setRelativeVolume(JD), DD
        }
        const BD = (0, tD.e)(),
          LD = Array.isArray(xD) ? xD : BD.wZ.PB(xD),
          SD = BD.wZ.PB(BD.pY);
        if (!LD || jD().sqrDist(LD, SD) > dD * dD) return cD;
        let nD;
        if (!zD) {
          if (!this.spatialVoices.admit({
              group: qD.has(hD) ? null : (0, rD.j)(DD),
              loudness: (0, rD.g)(JD, jD().Dp(LD, SD), uD),
              startMs: performance.now(),
              getDurationMs: () => {
                var DD, JD;
                return null !== (DD = null === (JD = nD) || void 0 === JD ? void 0 : JD.getDurationMs()) && void 0 !== DD ? DD : 0
              },
              isAlive: () => {
                var DD, JD;
                return null !== (DD = null === (JD = nD) || void 0 === JD ? void 0 : JD.isAlive()) && void 0 !== DD && DD
              },
              canStop: () => {
                var DD, JD;
                return null !== (DD = null === (JD = nD) || void 0 === JD ? void 0 : JD.stopsAtOnce()) && void 0 !== DD && DD
              },
              stop: () => {
                var DD;
                null === (DD = nD) || void 0 === DD || DD.stop()
              }
            })) return cD
        }
        return nD = GD.play(zD), nD.setRelativeVolume(JD), nD.setPannerAttr({
          refDistance: uD
        }), nD.setPosition([LD[0], LD[1] + sD.g.ke * sD.g.playerEyeToHeightRatio, LD[2]]), !zD && (0, fD.k)() && (0, fD.h)(hD, DD, LD[0] - SD[0], LD[2] - SD[2]), nD
      }
      preload(DD) {
        const JD = (0, kD.v)(DD) ? [DD] : (0, kD.A)(DD);
        if (0 === JD.length) throw new Error(`Invalid sound name ${DD} (no sound has it or starts with it)`);
        for (const FD of JD) this.loadSound(this.stereoSounds, FD)
      }
      preloadAtIdle(DD) {
        let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : LD.d;
        const FD = DD.filter((DD => !this.idlePreloads.has(DD)));
        for (const sD of FD) this.idlePreloads.add(sD);
        const kD = this.idlePreloadGeneration;
        (0, BD.b)(FD, {
          ...JD,
          yD: () => kD !== this.idlePreloadGeneration,
          fetchFile: DD => {
            this.idlePreloads.delete(DD);
            try {
              return this.preload(DD), Promise.resolve()
            } catch (JD) {
              return Promise.reject(JD)
            }
          }
        })
      }
      loadSound(DD, JD) {
        const FD = DD[JD];
        if (FD) return FD;
        const sD = this.makeSound(DD, JD);
        for (const xD of null !== (UD = (0, kD.y)(JD)) && void 0 !== UD ? UD : []) {
          var UD;
          DD[xD] || this.makeSound(DD, xD)
        }
        return sD
      }
      makeSound(DD, JD) {
        (0, LD.g)(JD);
        const FD = new CD(JD, hD.e.get("soundVolume"));
        return DD[JD] = FD, FD
      }
      freeSoundsAfterGame() {
        (0, SD.c)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
      }
      freeSounds() {
        for (const DD of [this.stereoSounds, this.spatialSounds])
          for (const [JD, FD] of Object.entries(DD)) !GD.c.has((0, kD.o)(JD)) && FD.loaded() && (FD.unloadOnceIdle(), delete DD[JD])
      }
    }
  },
  38807: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => UD
    });
    var kD = FD(132);
    const sD = JSON.parse('{"cherry_ponytail":{"frameMs":142.85714285714286,"frames":11,"glow":false,"rows":16},"infernal_attachables":{"frameMs":50,"frames":12,"glow":true,"rows":16},"infernal_wings":{"frameMs":50,"frames":12,"glow":true,"rows":16},"rin_attachables":{"frameMs":50,"frames":16,"glow":true,"rows":16}}');

    function UD(DD) {
      return (0, kD.b)(sD, DD)
    }
  },
  42235: (DD, JD, FD) => {
    function kD(DD, JD) {
      var FD, kD, sD, UD, xD, dD, uD, pD;
      return DD.name === JD.name && ((null === (FD = DD.attributes) || void 0 === FD || null === (kD = FD.customAttributes) || void 0 === kD ? void 0 : kD.stackKey) === (null === (sD = JD.attributes) || void 0 === sD || null === (UD = sD.customAttributes) || void 0 === UD ? void 0 : UD.stackKey) && (!0 !== (null === (xD = DD.attributes) || void 0 === xD || null === (dD = xD.customAttributes) || void 0 === dD ? void 0 : dD.unstackable) && !0 !== (null === (uD = JD.attributes) || void 0 === uD || null === (pD = uD.customAttributes) || void 0 === pD ? void 0 : pD.unstackable)))
    }
    FD.d(JD, {
      e: () => kD
    })
  },
  42404: (DD, JD, FD) => {
    function kD(DD) {
      return DD.includes("Leaf Bed")
    }

    function sD(DD) {
      return / Bed(?: Head)?(?:\||$)/.test(DD) && !kD(DD)
    }

    function UD(DD) {
      return DD.includes(" Strongbed")
    }

    function xD(DD) {
      return kD(DD) || sD(DD) || UD(DD)
    }
    FD.d(JD, {
      c: () => xD,
      g: () => kD,
      i: () => UD,
      j: () => sD
    })
  },
  42398: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => dD
    });
    var kD = FD(42404),
      sD = FD(12684);
    let UD = null;

    function xD() {
      if (null !== UD) return UD;
      const DD = [],
        JD = [],
        FD = [],
        xD = [];
      for (const UD of Object.keys(sD.k))(0, kD.g)(UD) ? DD.push(UD) : (0, kD.j)(UD) && JD.push(UD), (0, kD.i)(UD) && FD.push(UD), (UD.includes(" Bed Head") || UD.includes(" Strongbed Head")) && xD.push(UD);
      return UD = {
        leafBeds: DD,
        woolBeds: JD,
        strongBeds: FD,
        beds: [...DD, ...JD, ...FD],
        bedHeads: xD
      }, UD
    }
    const dD = {
      get leafBeds() {
        return xD().leafBeds
      },
      get woolBeds() {
        return xD().woolBeds
      },
      get strongBeds() {
        return xD().strongBeds
      },
      get beds() {
        return xD().beds
      },
      get bedHeads() {
        return xD().bedHeads
      },
      blockRemoveActionRoots: ["Chest", "Loot Chest", "Iron Chest", "Mailbox", "Bookshelf", "Empty Bookshelf"]
    }
  },
  9259: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => xD,
      i: () => sD,
      k: () => uD,
      o: () => UD,
      r: () => pD,
      s: () => kD,
      u: () => dD
    });
    let kD = function(DD) {
        return DD[DD.DEFAULT = 0] = "DEFAULT", DD[DD.BOAT = 1] = "BOAT", DD[DD.GLIDER = 2] = "GLIDER", DD[DD.BALLOON = 3] = "BALLOON", DD[DD.SLEEPING = 4] = "SLEEPING", DD[DD.RIDING_MOB = 5] = "RIDING_MOB", DD[DD.CAR = 6] = "CAR", DD[DD.HOVERCRAFT = 7] = "HOVERCRAFT", DD
      }({}),
      sD = function(DD) {
        return DD[DD.WOOD = 0] = "WOOD", DD[DD.OBSIDIAN = 1] = "OBSIDIAN", DD[DD.SPEED = 2] = "SPEED", DD
      }({}),
      UD = function(DD) {
        return DD[DD.WOOD = 0] = "WOOD", DD[DD.IRON = 1] = "IRON", DD[DD.GOLD = 2] = "GOLD", DD[DD.DIAMOND = 3] = "DIAMOND", DD
      }({}),
      xD = function(DD) {
        return DD[DD.YELLOW = 0] = "YELLOW", DD[DD.WHITE = 1] = "WHITE", DD[DD.RED = 2] = "RED", DD[DD.PURPLE = 3] = "PURPLE", DD[DD.PINK = 4] = "PINK", DD[DD.ORANGE = 5] = "ORANGE", DD[DD.MAGENTA = 6] = "MAGENTA", DD[DD.LIME = 7] = "LIME", DD[DD.LIGHT_GRAY = 8] = "LIGHT_GRAY", DD[DD.LIGHT_BLUE = 9] = "LIGHT_BLUE", DD[DD.GREEN = 10] = "GREEN", DD[DD.GRAY = 11] = "GRAY", DD[DD.CYAN = 12] = "CYAN", DD[DD.BROWN = 13] = "BROWN", DD[DD.BLUE = 14] = "BLUE", DD[DD.BLACK = 15] = "BLACK", DD
      }({}),
      dD = function(DD) {
        return DD[DD.ROTATION_1 = 0] = "ROTATION_1", DD[DD.ROTATION_2 = 1] = "ROTATION_2", DD[DD.ROTATION_3 = 2] = "ROTATION_3", DD[DD.ROTATION_4 = 3] = "ROTATION_4", DD
      }({}),
      uD = function(DD) {
        return DD[DD.KART = 0] = "KART", DD[DD.OFF_ROADER = 1] = "OFF_ROADER", DD[DD.CAR = 2] = "CAR", DD[DD.GOLD_MINING_DRILL = 3] = "GOLD_MINING_DRILL", DD[DD.ARMORED_CAR = 4] = "ARMORED_CAR", DD[DD.IRON_MINING_DRILL = 5] = "IRON_MINING_DRILL", DD[DD.DIAMOND_MINING_DRILL = 6] = "DIAMOND_MINING_DRILL", DD[DD.MOONSTONE_MINING_DRILL = 7] = "MOONSTONE_MINING_DRILL", DD
      }({});
    kD.DEFAULT, kD.BOAT, sD.SPEED, kD.GLIDER, UD.DIAMOND, kD.BALLOON, xD.BLACK, kD.SLEEPING, dD.ROTATION_4, kD.RIDING_MOB, kD.CAR, uD.MOONSTONE_MINING_DRILL, kD.HOVERCRAFT;
    let pD = function(DD) {
      return DD[DD.NORMAL = 0] = "NORMAL", DD[DD.GLIDING = 1] = "GLIDING", DD[DD.FLOATING = 2] = "FLOATING", DD
    }({})
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);