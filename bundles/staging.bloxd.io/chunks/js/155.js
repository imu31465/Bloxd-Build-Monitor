export const id = 155;
export const ids = [155, 255];
export const modules = {
  41732: (YY, QY, bY) => {
    bY.d(QY, {
      b: () => xY,
      d: () => PY
    });
    bY(38275);
    var lY = bY(64),
      HY = bY(1897),
      vY = bY(2547),
      qY = bY(2596),
      BY = bY(16),
      VY = bY(4158),
      yY = bY(41737),
      pY = bY(41744),
      ZY = bY(38244),
      fY = bY(38267),
      CY = bY(38296),
      oY = bY(38294);
    var FY = bY(1418);
    const xY = (0, lY.memo)((function() {
      var YY;
      const {
        isTouchScreen: QY,
        clientEscMenuOptions: bY,
        scriptedCameraFacing: vY,
        crosshairShownOverride: xY,
        crosshairGameView: eY
      } = (0, BY.o)(["isTouchScreen", "clientEscMenuOptions", "scriptedCameraFacing", "crosshairShownOverride", "crosshairGameView"]), DY = (0, VY.k)("gunshotOrigin"), GY = (0, lY.useRef)(null), AY = (0, lY.useRef)(!1), [LY, mY] = (0, lY.useState)(KY);
      (0, HY.e)("cameraZoomSet", mY), (0, lY.useEffect)((() => {
        mY(KY())
      }), []);
      const rY = (0, qY.k)("heldItemAim"),
        jY = (0, CY.l)(),
        cY = (0, VY.k)("_spectatorHud"),
        wY = null !== (YY = null === cY || void 0 === cY ? void 0 : cY.watchingId) && void 0 !== YY ? YY : null,
        dY = !0 === (null === cY || void 0 === cY ? void 0 : cY.close),
        gY = null === cY || void 0 === cY ? void 0 : cY.viewedCrosshair,
        zY = null === cY || void 0 === cY ? void 0 : cY.holdsGun,
        iY = (0, lY.useMemo)((() => function(YY, QY) {
          if (null === YY || void 0 === YY || null === YY.watchingId || !YY.close) return null;
          const bY = void 0 === YY.viewedCrosshair ? null : (0, oY.d)(YY.viewedCrosshair);
          return {
            settings: null !== bY && void 0 !== bY ? bY : QY,
            gun: !0 === YY.holdsGun
          }
        }({
          watchingId: wY,
          close: dY,
          viewedCrosshair: gY,
          holdsGun: zY
        }, jY)), [wY, dY, gY, zY, jY]),
        uY = null === iY ? rY.gun : iY.gun,
        OY = null === iY ? jY : iY.settings,
        WY = (0, lY.useRef)(OY);
      WY.current = OY;
      const tY = (0, lY.useRef)(!0);
      tY.current = null === iY;
      const [EY, UY] = (0, lY.useState)(!1);
      (0, lY.useEffect)((() => (0, pY.c)("crosshairAccuracy", PY)), []), (0, HY.e)("mouseState", (YY => {
        let {
          isDown: QY
        } = YY;
        const bY = QY && tY.current;
        AY.current = bY, GY.current && (GY.current.style.transform = (0, fY.g)(bY, WY.current.growOnClick)), "shapes" === WY.current.style && UY(bY)
      }));
      const NY = (0, ZY.e)(QY, bY.touchActionButtons),
        IY = (0, yY.c)(eY, xY);
      if (null !== iY) {
        if (!1 === IY) return null
      } else {
        if (!(null !== IY && void 0 !== IY ? IY : (0, yY.h)(rY, LY > 1, NY, DY))) return null;
        if ("movement" === vY || "cursor" === vY) return null
      }
      return (0, FY.jsxs)(FY.Fragment, {
        children: [uY && (0, FY.jsx)(hY, {
          custom: OY.forGuns && "shapes" === OY.style ? OY : null,
          touch: QY,
          watched: null !== iY
        }), !uY && (0, FY.jsx)(fY.d, {
          settings: OY,
          touch: QY,
          pressRef: GY,
          pressed: "shapes" === OY.style ? EY : AY.current
        })]
      })
    }));

    function KY() {
      return vY.gameBridge.lookup("cameraZoom", null)
    }
    const eY = [{
        current: null
      }, {
        current: null
      }, {
        current: null
      }, {
        current: null
      }],
      DY = {
        current: null
      },
      GY = {
        current: null
      };
    let AY = 0,
      LY = 0,
      mY = !1;

    function PY(YY) {
      LY = YY, eY[0].current || DY.current || GY.current ? cY(rY()) : AY = YY
    }

    function rY() {
      return mY ? 0 : LY
    }

    function jY(YY) {
      return ((0, yY.f)(YY) - (0, yY.f)(0)) * window.innerHeight / 100
    }

    function cY(YY) {
      var QY;
      if (null === (QY = GY.current) || void 0 === QY || QY.call(GY, jY(YY)), eY[0].current) {
        const QY = `${(0,yY.f)(YY)}vh`;
        eY[0].current.style.transform = `translateX(calc(0px - ${QY}))`, eY[1].current.style.transform = `translateX(calc(0px + ${QY}))`, eY[2].current.style.transform = `translateY(calc(0px - ${QY}))`, eY[3].current.style.transform = `translateY(calc(0px + ${QY}))`
      }
      DY.current && (DY.current.style.filter = `blur(${Math.round(YY/10)}px)`)
    }

    function hY(YY) {
      let {
        custom: QY,
        touch: bY,
        watched: vY
      } = YY;
      const qY = (0, HY.f)("aimingOverlay", "none"),
        BY = "1.2vh",
        VY = "0.3vh";
      (0, lY.useEffect)((() => {
        AY && !mY && cY(AY)
      }), []);
      const yY = (0, lY.useRef)(null !== QY),
        pY = (0, lY.useRef)(!1);
      return (0, lY.useLayoutEffect)((() => {
        var YY;
        (mY = vY, QY) ? null === (YY = GY.current) || void 0 === YY || YY.call(GY, jY(rY())): (yY.current || vY || pY.current) && cY(rY());
        yY.current = null !== QY, pY.current = vY
      }), [QY, vY]), (0, lY.useLayoutEffect)((() => () => {
        mY = !1
      }), []), (0, FY.jsxs)(FY.Fragment, {
        children: ["sniper" === qY && (0, FY.jsxs)("div", {
          ref: DY,
          className: "GunCrosshairOverlayWrapper",
          children: [(0, FY.jsx)("div", {
            className: "GunCrosshairOverlay"
          }), (0, FY.jsx)("div", {
            className: "GunCrosshairOverlayLine1"
          }), (0, FY.jsx)("div", {
            className: "GunCrosshairOverlayLine2"
          }), (0, FY.jsx)("div", {
            className: "GunCrosshairOverlayDot"
          })]
        }), (0, FY.jsxs)("div", {
          className: "GunCrosshairWrapper",
          style: {
            opacity: "sniper" === qY ? 0 : 1
          },
          children: [QY && (0, FY.jsx)(fY.d, {
            settings: QY,
            touch: bY,
            spreadRef: GY
          }), !QY && (0, FY.jsxs)(FY.Fragment, {
            children: [(0, FY.jsx)("div", {
              className: "GunCrosshair",
              style: {
                width: BY,
                height: VY,
                top: "49.85vh",
                left: "calc(50vw - 0.6vh)"
              },
              ref: eY[0]
            }), (0, FY.jsx)("div", {
              className: "GunCrosshair",
              style: {
                width: BY,
                height: VY,
                top: "49.85vh",
                left: "calc(50vw - 0.6vh)"
              },
              ref: eY[1]
            }), (0, FY.jsx)("div", {
              className: "GunCrosshair",
              style: {
                width: VY,
                height: BY,
                top: "49.4vh",
                left: "calc(50vw - 0.15vh)"
              },
              ref: eY[2]
            }), (0, FY.jsx)("div", {
              className: "GunCrosshair",
              style: {
                width: VY,
                height: BY,
                top: "49.4vh",
                left: "calc(50vw - 0.15vh)"
              },
              ref: eY[3]
            })]
          })]
        })]
      })
    }
  },
  41737: (YY, QY, bY) => {
    function lY(YY, QY, bY, lY) {
      return !(bY && !YY.aimable) && (!QY || YY.gun && "head" !== lY)
    }

    function HY(YY) {
      return Math.max(.1 * YY, 1)
    }

    function vY(YY, QY) {
      return !YY && QY
    }
    bY.d(QY, {
      c: () => vY,
      f: () => HY,
      h: () => lY
    })
  },
  41744: (YY, QY, bY) => {
    bY.d(QY, {
      b: () => BY,
      c: () => qY
    });
    let lY = null;
    const HY = {
        crosshairAccuracy: [],
        turnDamageIndicators: [],
        turnSoundCues: []
      },
      vY = {
        crosshairAccuracy: YY => {
          const QY = HY.crosshairAccuracy.at(-1);
          QY ? QY.hook(YY) : lY = YY
        },
        turnDamageIndicators: YY => {
          var QY;
          null === (QY = HY.turnDamageIndicators.at(-1)) || void 0 === QY || QY.hook(YY)
        },
        turnSoundCues: YY => {
          var QY;
          null === (QY = HY.turnSoundCues.at(-1)) || void 0 === QY || QY.hook(YY)
        }
      };

    function qY(YY, QY) {
      const bY = {
          hook: QY
        },
        qY = HY[YY];
      if (qY.push(bY), "crosshairAccuracy" === YY && null !== lY) {
        const YY = lY;
        lY = null, vY.crosshairAccuracy(YY)
      }
      return () => {
        const YY = qY.indexOf(bY); - 1 !== YY && qY.splice(YY, 1)
      }
    }

    function BY() {
      return vY
    }
  },
  11968: (YY, QY, bY) => {
    function lY(YY, QY) {
      return 0 === YY.length ? 0 : YY[Math.min(YY.length - 1, Math.floor(QY * YY.length))]
    }

    function HY(YY) {
      return YY.toFixed(1)
    }
    bY.d(QY, {
      d: () => HY,
      e: () => lY
    })
  },
  37830: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => HY
    });
    var lY = bY(3213);

    function HY(YY) {
      return YY === (0, lY.d)().YM ? (0, lY.d)().pM : YY
    }
  },
  37820: (YY, QY, bY) => {
    bY.r(QY), bY.d(QY, {
      soundManager: () => cY,
      soundVolumes: () => PY
    });
    var lY = bY(12515),
      HY = bY(912),
      vY = bY(7544),
      qY = bY(12510),
      BY = bY(37822),
      VY = bY(37895),
      yY = bY(37830),
      pY = bY(457),
      ZY = bY.n(pY),
      fY = bY(3213),
      CY = bY(37887),
      oY = bY(18),
      FY = bY(16),
      xY = bY(37837),
      KY = bY(37839),
      eY = bY(37846),
      DY = bY(37855),
      GY = bY(37868),
      AY = bY(37873),
      LY = bY(37882);
    const mY = new Set(["note"]),
      PY = {
        gunHeadshot: .96,
        bulletShellBounce: .18,
        firstPersonReload: .24,
        thirdPersonReload: .08,
        gunShot: .4
      };
    const rY = {
      stop: () => rY,
      fade: () => rY,
      rate: () => rY,
      stopsAtOnce: () => !1,
      isAlive: () => !1,
      getDurationMs: () => 0,
      getVolume: () => 0,
      getRelativeVolume: () => 0,
      setRelativeVolume: () => rY,
      setPannerAttr: () => rY,
      setPosition: () => rY,
      setMuffle: () => rY
    };
    class jY {
      constructor(YY, QY) {
        this._howl = void 0, this._volumeMultiplier = void 0, this._loadFailed = !1, this._unloaded = !1, this._volumeMultiplier = new VY.f, this._volumeMultiplier.setMultiplierType("globalVolume", QY), this._howl = (0, BY.countDecodesAs)(new vY.Howl({
          src: [...(0, lY.s)(YY).src],
          pool: 15
        }), "sound"), this._howl.once("loaderror", (() => {
          this._loadFailed = !0
        }))
      }
      play() {
        let YY = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const QY = this._howl.play(qY.c);
        YY && this._howl.loop(!0, QY);
        let bY = 1;
        (0, qY.d)(this._howl, this._volumeMultiplier.getTotalMultipliedVal(), QY);
        const lY = {
          stop: () => {
            var YY;
            return null === (YY = this.liveHowl()) || void 0 === YY || YY.stop(QY), lY
          },
          fade: (YY, bY, HY) => {
            var vY;
            return null === (vY = this.liveHowl()) || void 0 === vY || vY.fade(YY, bY, HY, QY), lY
          },
          rate: YY => {
            var bY;
            return null === (bY = this.liveHowl()) || void 0 === bY || bY.rate(YY, QY), lY
          },
          stopsAtOnce: () => this._howl.playing(QY) && !this._howl._playLock,
          isAlive: () => {
            const YY = this._howl._soundById(QY);
            return !this._loadFailed && !!YY && !YY._ended
          },
          getDurationMs: () => this._howl._soundById(QY) ? 1e3 * this._howl.duration(QY) / this._howl.rate(QY) : 0,
          getVolume: () => bY * this._volumeMultiplier.getTotalMultipliedVal(),
          getRelativeVolume: () => bY,
          setRelativeVolume: YY => {
            if (YY > 1) throw new Error("Volume should be <= 1");
            bY = FY.d.get("soundOnFromAd") ? YY : 0;
            const HY = this.liveHowl();
            return HY && (0, qY.d)(HY, Math.min(1, bY * this._volumeMultiplier.getTotalMultipliedVal()), QY), lY
          },
          setPannerAttr: YY => {
            let {
              coneInnerAngle: bY,
              coneOuterAngle: HY = 360,
              coneOuterGain: vY,
              distanceModel: qY,
              maxDistance: BY,
              panningModel: VY,
              refDistance: yY,
              rolloffFactor: pY
            } = YY;
            return this._setPannerAttr({
              id: QY,
              coneInnerAngle: bY,
              coneOuterAngle: HY,
              coneOuterGain: vY,
              distanceModel: qY,
              maxDistance: BY,
              panningModel: VY,
              refDistance: yY,
              rolloffFactor: pY
            }), lY
          },
          setPosition: YY => {
            var bY;
            return null === (bY = this.liveHowl()) || void 0 === bY || bY.pos(YY[2], YY[1], YY[0], QY), lY
          },
          setMuffle: YY => {
            const bY = this.liveHowl();
            return bY && (0, LY.c)(bY, QY, YY), lY
          }
        };
        return lY
      }
      liveHowl() {
        return this._unloaded ? null : this._howl
      }
      loaded() {
        return "loaded" === this._howl.state()
      }
      unloadOnceIdle() {
        (0, qY.e)(this._howl, (() => {
          this._unloaded = !0
        }))
      }
      setGlobalVolume(YY) {
        this._volumeMultiplier.setMultiplierType("globalVolume", YY), this._howl.volume(YY)
      }
      _setPannerAttr(YY) {
        let {
          id: QY,
          coneInnerAngle: bY = 360,
          coneOuterAngle: lY = 360,
          coneOuterGain: HY = 0,
          distanceModel: vY = "inverse",
          maxDistance: qY = 1e3,
          panningModel: BY = "HRTF",
          refDistance: VY = CY.f,
          rolloffFactor: yY = 1
        } = YY;
        const pY = this.liveHowl();
        if (null === pY) return;
        pY.pannerAttr({
          coneOuterAngle: lY
        }, QY);
        const ZY = {
          coneInnerAngle: bY,
          coneOuterAngle: lY,
          coneOuterGain: HY,
          distanceModel: vY,
          maxDistance: qY,
          panningModel: BY,
          refDistance: VY,
          rolloffFactor: yY
        };
        pY.pannerAttr(ZY, QY)
      }
    }
    const cY = new class {
      constructor() {
        this.stereoSounds = {}, this.spatialSounds = {}, this.spatialVoices = new xY.c, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, oY.n.subscribe("appManagerUpdated|soundVolume", (YY => {
          const QY = Object.values(this.stereoSounds).concat(Object.values(this.spatialSounds));
          for (const bY of QY) bY.setGlobalVolume(YY)
        }))
      }
      play(YY, QY) {
        var bY;
        let vY, qY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null === (bY = (0, fY.d)()) || void 0 === bY ? void 0 : bY.pM,
          BY = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : CY.c,
          VY = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : CY.f,
          pY = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        var oY;
        (0, fY.d)() ? vY = !!Array.isArray(qY) || (0, yY.d)(qY) !== (null === (oY = (0, fY.d)()) || void 0 === oY ? void 0 : oY.pM): vY = !1;
        const FY = (0, lY.k)(YY),
          KY = this.loadSound(vY ? this.spatialSounds : this.stereoSounds, YY);
        if (!vY) {
          const YY = KY.play(pY);
          return YY.setRelativeVolume(QY), YY
        }
        const eY = (0, fY.d)(),
          DY = Array.isArray(qY) ? qY : eY.Xw.PD(qY),
          GY = eY.Xw.PD(eY.pM);
        if (!DY || ZY().sqrDist(DY, GY) > BY * BY) return rY;
        let LY;
        if (!pY) {
          if (!this.spatialVoices.admit({
              group: mY.has(FY) ? null : (0, xY.j)(YY),
              loudness: (0, xY.g)(QY, ZY().GV(DY, GY), VY),
              startMs: performance.now(),
              getDurationMs: () => {
                var YY, QY;
                return null !== (YY = null === (QY = LY) || void 0 === QY ? void 0 : QY.getDurationMs()) && void 0 !== YY ? YY : 0
              },
              isAlive: () => {
                var YY, QY;
                return null !== (YY = null === (QY = LY) || void 0 === QY ? void 0 : QY.isAlive()) && void 0 !== YY && YY
              },
              canStop: () => {
                var YY, QY;
                return null !== (YY = null === (QY = LY) || void 0 === QY ? void 0 : QY.stopsAtOnce()) && void 0 !== YY && YY
              },
              stop: () => {
                var YY;
                null === (YY = LY) || void 0 === YY || YY.stop()
              }
            })) return rY
        }
        return LY = KY.play(pY), LY.setRelativeVolume(QY), LY.setPannerAttr({
          refDistance: VY
        }), LY.setPosition([DY[0], DY[1] + HY.f.Mf * HY.f.playerEyeToHeightRatio, DY[2]]), !pY && (0, AY.j)() && (0, AY.g)(FY, YY, DY[0] - GY[0], DY[2] - GY[2]), LY
      }
      preload(YY) {
        const QY = (0, lY.q)(YY) ? [YY] : (0, lY.w)(YY);
        if (0 === QY.length) throw new Error(`Invalid sound name ${YY} (no sound has it or starts with it)`);
        for (const bY of QY) this.loadSound(this.stereoSounds, bY)
      }
      preloadAtIdle(YY) {
        let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : DY.d;
        const bY = YY.filter((YY => !this.idlePreloads.has(YY)));
        for (const HY of bY) this.idlePreloads.add(HY);
        const lY = this.idlePreloadGeneration;
        (0, eY.e)(bY, {
          ...QY,
          iQ: () => lY !== this.idlePreloadGeneration,
          fetchFile: YY => {
            this.idlePreloads.delete(YY);
            try {
              return this.preload(YY), Promise.resolve()
            } catch (QY) {
              return Promise.reject(QY)
            }
          }
        })
      }
      loadSound(YY, QY) {
        const bY = YY[QY];
        if (bY) return bY;
        const HY = this.makeSound(YY, QY);
        for (const qY of null !== (vY = (0, lY.r)(QY)) && void 0 !== vY ? vY : []) {
          var vY;
          YY[qY] || this.makeSound(YY, qY)
        }
        return HY
      }
      makeSound(YY, QY) {
        (0, DY.e)(QY);
        const bY = new jY(QY, FY.d.get("soundVolume"));
        return YY[QY] = bY, bY
      }
      freeSoundsAfterGame() {
        (0, GY.e)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
      }
      freeSounds() {
        for (const YY of [this.stereoSounds, this.spatialSounds])
          for (const [QY, bY] of Object.entries(YY)) !KY.e.has((0, lY.k)(QY)) && bY.loaded() && (bY.unloadOnceIdle(), delete YY[QY])
      }
    }
  },
  38465: (YY, QY, bY) => {
    bY.d(QY, {
      b: () => vY
    });
    var lY = bY(139);
    const HY = JSON.parse('{"cherry_ponytail":{"frameMs":142.85714285714286,"frames":11,"glow":false,"rows":16},"infernal_attachables":{"frameMs":50,"frames":12,"glow":true,"rows":16},"infernal_wings":{"frameMs":50,"frames":12,"glow":true,"rows":16},"rin_attachables":{"frameMs":50,"frames":16,"glow":true,"rows":16}}');

    function vY(YY) {
      return (0, lY.e)(HY, YY)
    }
  },
  41859: (YY, QY, bY) => {
    function lY(YY, QY) {
      var bY, lY, HY, vY, qY, BY, VY, yY;
      return YY.name === QY.name && ((null === (bY = YY.attributes) || void 0 === bY || null === (lY = bY.customAttributes) || void 0 === lY ? void 0 : lY.stackKey) === (null === (HY = QY.attributes) || void 0 === HY || null === (vY = HY.customAttributes) || void 0 === vY ? void 0 : vY.stackKey) && (!0 !== (null === (qY = YY.attributes) || void 0 === qY || null === (BY = qY.customAttributes) || void 0 === BY ? void 0 : BY.unstackable) && !0 !== (null === (VY = QY.attributes) || void 0 === VY || null === (yY = VY.customAttributes) || void 0 === yY ? void 0 : yY.unstackable)))
    }
    bY.d(QY, {
      e: () => lY
    })
  },
  41980: (YY, QY, bY) => {
    function lY(YY) {
      return YY.includes("Leaf Bed")
    }

    function HY(YY) {
      return / Bed(?: Head)?(?:\||$)/.test(YY) && !lY(YY)
    }

    function vY(YY) {
      return YY.includes(" Strongbed")
    }

    function qY(YY) {
      return lY(YY) || HY(YY) || vY(YY)
    }
    bY.d(QY, {
      c: () => qY,
      g: () => lY,
      j: () => vY,
      m: () => HY
    })
  },
  41974: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => BY
    });
    var lY = bY(41980),
      HY = bY(12541);
    let vY = null;

    function qY() {
      if (null !== vY) return vY;
      const YY = [],
        QY = [],
        bY = [],
        qY = [];
      for (const vY of Object.keys(HY.k))(0, lY.g)(vY) ? YY.push(vY) : (0, lY.m)(vY) && QY.push(vY), (0, lY.j)(vY) && bY.push(vY), (vY.includes(" Bed Head") || vY.includes(" Strongbed Head")) && qY.push(vY);
      return vY = {
        leafBeds: YY,
        woolBeds: QY,
        strongBeds: bY,
        beds: [...YY, ...QY, ...bY],
        bedHeads: qY
      }, vY
    }
    const BY = {
      get leafBeds() {
        return qY().leafBeds
      },
      get woolBeds() {
        return qY().woolBeds
      },
      get strongBeds() {
        return qY().strongBeds
      },
      get beds() {
        return qY().beds
      },
      get bedHeads() {
        return qY().bedHeads
      },
      blockRemoveActionRoots: ["Chest", "Loot Chest", "Iron Chest", "Mailbox", "Bookshelf", "Empty Bookshelf"]
    }
  },
  9232: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => qY,
      i: () => HY,
      k: () => VY,
      n: () => vY,
      q: () => yY,
      r: () => lY,
      v: () => BY
    });
    let lY = function(YY) {
        return YY[YY.DEFAULT = 0] = "DEFAULT", YY[YY.BOAT = 1] = "BOAT", YY[YY.GLIDER = 2] = "GLIDER", YY[YY.BALLOON = 3] = "BALLOON", YY[YY.SLEEPING = 4] = "SLEEPING", YY[YY.RIDING_MOB = 5] = "RIDING_MOB", YY[YY.CAR = 6] = "CAR", YY[YY.HOVERCRAFT = 7] = "HOVERCRAFT", YY
      }({}),
      HY = function(YY) {
        return YY[YY.WOOD = 0] = "WOOD", YY[YY.OBSIDIAN = 1] = "OBSIDIAN", YY[YY.SPEED = 2] = "SPEED", YY
      }({}),
      vY = function(YY) {
        return YY[YY.WOOD = 0] = "WOOD", YY[YY.IRON = 1] = "IRON", YY[YY.GOLD = 2] = "GOLD", YY[YY.DIAMOND = 3] = "DIAMOND", YY
      }({}),
      qY = function(YY) {
        return YY[YY.YELLOW = 0] = "YELLOW", YY[YY.WHITE = 1] = "WHITE", YY[YY.RED = 2] = "RED", YY[YY.PURPLE = 3] = "PURPLE", YY[YY.PINK = 4] = "PINK", YY[YY.ORANGE = 5] = "ORANGE", YY[YY.MAGENTA = 6] = "MAGENTA", YY[YY.LIME = 7] = "LIME", YY[YY.LIGHT_GRAY = 8] = "LIGHT_GRAY", YY[YY.LIGHT_BLUE = 9] = "LIGHT_BLUE", YY[YY.GREEN = 10] = "GREEN", YY[YY.GRAY = 11] = "GRAY", YY[YY.CYAN = 12] = "CYAN", YY[YY.BROWN = 13] = "BROWN", YY[YY.BLUE = 14] = "BLUE", YY[YY.BLACK = 15] = "BLACK", YY
      }({}),
      BY = function(YY) {
        return YY[YY.ROTATION_1 = 0] = "ROTATION_1", YY[YY.ROTATION_2 = 1] = "ROTATION_2", YY[YY.ROTATION_3 = 2] = "ROTATION_3", YY[YY.ROTATION_4 = 3] = "ROTATION_4", YY
      }({}),
      VY = function(YY) {
        return YY[YY.KART = 0] = "KART", YY[YY.OFF_ROADER = 1] = "OFF_ROADER", YY[YY.CAR = 2] = "CAR", YY[YY.GOLD_MINING_DRILL = 3] = "GOLD_MINING_DRILL", YY[YY.ARMORED_CAR = 4] = "ARMORED_CAR", YY[YY.IRON_MINING_DRILL = 5] = "IRON_MINING_DRILL", YY[YY.DIAMOND_MINING_DRILL = 6] = "DIAMOND_MINING_DRILL", YY[YY.MOONSTONE_MINING_DRILL = 7] = "MOONSTONE_MINING_DRILL", YY
      }({});
    lY.DEFAULT, lY.BOAT, HY.SPEED, lY.GLIDER, vY.DIAMOND, lY.BALLOON, qY.BLACK, lY.SLEEPING, BY.ROTATION_4, lY.RIDING_MOB, lY.CAR, VY.MOONSTONE_MINING_DRILL, lY.HOVERCRAFT;
    let yY = function(YY) {
      return YY[YY.NORMAL = 0] = "NORMAL", YY[YY.GLIDING = 1] = "GLIDING", YY[YY.FLOATING = 2] = "FLOATING", YY
    }({})
  }
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);