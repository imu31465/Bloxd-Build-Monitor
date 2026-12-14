export const id = 155;
export const ids = [155, 255];
export const modules = {
  41524: (pp, op, gp) => {
    gp.d(op, {
      e: () => ip,
      i: () => Fp
    });
    gp(38115);
    var Zp = gp(64),
      Tp = gp(1946),
      zp = gp(2611),
      Op = gp(2670),
      Dp = gp(18),
      ap = gp(4239),
      Bp = gp(41531),
      Ip = gp(41537),
      lp = gp(38078),
      bp = gp(38111),
      jp = gp(38140),
      qp = gp(38132);
    var Cp = gp(1620);
    const ip = (0, Zp.memo)((function() {
      var pp;
      const {
        isTouchScreen: op,
        clientEscMenuOptions: gp,
        scriptedCameraFacing: zp,
        crosshairShownOverride: ip,
        crosshairGameView: rp
      } = (0, Dp.m)(["isTouchScreen", "clientEscMenuOptions", "scriptedCameraFacing", "crosshairShownOverride", "crosshairGameView"]), dp = (0, ap.h)("gunshotOrigin"), Vp = (0, Zp.useRef)(null), vp = (0, Zp.useRef)(!1), [Sp, Rp] = (0, Zp.useState)(Up);
      (0, Tp.f)("cameraZoomSet", Rp), (0, Zp.useEffect)((() => {
        Rp(Up())
      }), []);
      const Ap = (0, Op.i)("heldItemAim"),
        yp = (0, jp.h)(),
        sp = (0, ap.h)("_spectatorHud"),
        Lp = null !== (pp = null === sp || void 0 === sp ? void 0 : sp.watchingId) && void 0 !== pp ? pp : null,
        kp = !0 === (null === sp || void 0 === sp ? void 0 : sp.close),
        Mp = null === sp || void 0 === sp ? void 0 : sp.viewedCrosshair,
        np = null === sp || void 0 === sp ? void 0 : sp.holdsGun,
        Xp = (0, Zp.useMemo)((() => function(pp, op) {
          if (null === pp || void 0 === pp || null === pp.watchingId || !pp.close) return null;
          const gp = void 0 === pp.viewedCrosshair ? null : (0, qp.g)(pp.viewedCrosshair);
          return {
            settings: null !== gp && void 0 !== gp ? gp : op,
            gun: !0 === pp.holdsGun
          }
        }({
          watchingId: Lp,
          close: kp,
          viewedCrosshair: Mp,
          holdsGun: np
        }, yp)), [Lp, kp, Mp, np, yp]),
        mp = null === Xp ? Ap.gun : Xp.gun,
        Wp = null === Xp ? yp : Xp.settings,
        cp = (0, Zp.useRef)(Wp);
      cp.current = Wp;
      const Gp = (0, Zp.useRef)(!0);
      Gp.current = null === Xp;
      const [wp, Pp] = (0, Zp.useState)(!1);
      (0, Zp.useEffect)((() => (0, Ip.e)("crosshairAccuracy", Fp)), []), (0, Tp.f)("mouseState", (pp => {
        let {
          isDown: op
        } = pp;
        const gp = op && Gp.current;
        vp.current = gp, Vp.current && (Vp.current.style.transform = (0, bp.g)(gp, cp.current.growOnClick)), "shapes" === cp.current.style && Pp(gp)
      }));
      const Hp = (0, lp.g)(op, gp.touchActionButtons),
        Yp = (0, Bp.d)(rp, ip);
      if (null !== Xp) {
        if (!1 === Yp) return null
      } else {
        if (!(null !== Yp && void 0 !== Yp ? Yp : (0, Bp.i)(Ap, Sp > 1, Hp, dp))) return null;
        if ("movement" === zp || "cursor" === zp) return null
      }
      return (0, Cp.jsxs)(Cp.Fragment, {
        children: [mp && (0, Cp.jsx)(Jp, {
          custom: Wp.forGuns && "shapes" === Wp.style ? Wp : null,
          touch: op,
          watched: null !== Xp
        }), !mp && (0, Cp.jsx)(bp.d, {
          settings: Wp,
          touch: op,
          pressRef: Vp,
          pressed: "shapes" === Wp.style ? wp : vp.current
        })]
      })
    }));

    function Up() {
      return zp.gameBridge.lookup("cameraZoom", null)
    }
    const rp = [{
        current: null
      }, {
        current: null
      }, {
        current: null
      }, {
        current: null
      }],
      dp = {
        current: null
      },
      Vp = {
        current: null
      };
    let vp = 0,
      Sp = 0,
      Rp = !1;

    function Fp(pp) {
      Sp = pp, rp[0].current || dp.current || Vp.current ? sp(Ap()) : vp = pp
    }

    function Ap() {
      return Rp ? 0 : Sp
    }

    function yp(pp) {
      return ((0, Bp.h)(pp) - (0, Bp.h)(0)) * window.innerHeight / 100
    }

    function sp(pp) {
      var op;
      if (null === (op = Vp.current) || void 0 === op || op.call(Vp, yp(pp)), rp[0].current) {
        const op = `${(0,Bp.h)(pp)}vh`;
        rp[0].current.style.transform = `translateX(calc(0px - ${op}))`, rp[1].current.style.transform = `translateX(calc(0px + ${op}))`, rp[2].current.style.transform = `translateY(calc(0px - ${op}))`, rp[3].current.style.transform = `translateY(calc(0px + ${op}))`
      }
      dp.current && (dp.current.style.filter = `blur(${Math.round(pp/10)}px)`)
    }

    function Jp(pp) {
      let {
        custom: op,
        touch: gp,
        watched: zp
      } = pp;
      const Op = (0, Tp.h)("aimingOverlay", "none"),
        Dp = "1.2vh",
        ap = "0.3vh";
      (0, Zp.useEffect)((() => {
        vp && !Rp && sp(vp)
      }), []);
      const Bp = (0, Zp.useRef)(null !== op),
        Ip = (0, Zp.useRef)(!1);
      return (0, Zp.useLayoutEffect)((() => {
        var pp;
        (Rp = zp, op) ? null === (pp = Vp.current) || void 0 === pp || pp.call(Vp, yp(Ap())): (Bp.current || zp || Ip.current) && sp(Ap());
        Bp.current = null !== op, Ip.current = zp
      }), [op, zp]), (0, Zp.useLayoutEffect)((() => () => {
        Rp = !1
      }), []), (0, Cp.jsxs)(Cp.Fragment, {
        children: ["sniper" === Op && (0, Cp.jsxs)("div", {
          ref: dp,
          className: "GunCrosshairOverlayWrapper",
          children: [(0, Cp.jsx)("div", {
            className: "GunCrosshairOverlay"
          }), (0, Cp.jsx)("div", {
            className: "GunCrosshairOverlayLine1"
          }), (0, Cp.jsx)("div", {
            className: "GunCrosshairOverlayLine2"
          }), (0, Cp.jsx)("div", {
            className: "GunCrosshairOverlayDot"
          })]
        }), (0, Cp.jsxs)("div", {
          className: "GunCrosshairWrapper",
          style: {
            opacity: "sniper" === Op ? 0 : 1
          },
          children: [op && (0, Cp.jsx)(bp.d, {
            settings: op,
            touch: gp,
            spreadRef: Vp
          }), !op && (0, Cp.jsxs)(Cp.Fragment, {
            children: [(0, Cp.jsx)("div", {
              className: "GunCrosshair",
              style: {
                width: Dp,
                height: ap,
                top: "49.85vh",
                left: "calc(50vw - 0.6vh)"
              },
              ref: rp[0]
            }), (0, Cp.jsx)("div", {
              className: "GunCrosshair",
              style: {
                width: Dp,
                height: ap,
                top: "49.85vh",
                left: "calc(50vw - 0.6vh)"
              },
              ref: rp[1]
            }), (0, Cp.jsx)("div", {
              className: "GunCrosshair",
              style: {
                width: ap,
                height: Dp,
                top: "49.4vh",
                left: "calc(50vw - 0.15vh)"
              },
              ref: rp[2]
            }), (0, Cp.jsx)("div", {
              className: "GunCrosshair",
              style: {
                width: ap,
                height: Dp,
                top: "49.4vh",
                left: "calc(50vw - 0.15vh)"
              },
              ref: rp[3]
            })]
          })]
        })]
      })
    }
  },
  41531: (pp, op, gp) => {
    function Zp(pp, op, gp, Zp) {
      return !(gp && !pp.aimable) && (!op || pp.gun && "head" !== Zp)
    }

    function Tp(pp) {
      return Math.max(.1 * pp, 1)
    }

    function zp(pp, op) {
      return !pp && op
    }
    gp.d(op, {
      d: () => zp,
      h: () => Tp,
      i: () => Zp
    })
  },
  41537: (pp, op, gp) => {
    gp.d(op, {
      b: () => Dp,
      e: () => Op
    });
    let Zp = null;
    const Tp = {
        crosshairAccuracy: [],
        turnDamageIndicators: [],
        turnSoundCues: []
      },
      zp = {
        crosshairAccuracy: pp => {
          const op = Tp.crosshairAccuracy.at(-1);
          op ? op.hook(pp) : Zp = pp
        },
        turnDamageIndicators: pp => {
          var op;
          null === (op = Tp.turnDamageIndicators.at(-1)) || void 0 === op || op.hook(pp)
        },
        turnSoundCues: pp => {
          var op;
          null === (op = Tp.turnSoundCues.at(-1)) || void 0 === op || op.hook(pp)
        }
      };

    function Op(pp, op) {
      const gp = {
          hook: op
        },
        Op = Tp[pp];
      if (Op.push(gp), "crosshairAccuracy" === pp && null !== Zp) {
        const pp = Zp;
        Zp = null, zp.crosshairAccuracy(pp)
      }
      return () => {
        const pp = Op.indexOf(gp); - 1 !== pp && Op.splice(pp, 1)
      }
    }

    function Dp() {
      return zp
    }
  },
  11797: (pp, op, gp) => {
    function Zp(pp, op) {
      return 0 === pp.length ? 0 : pp[Math.min(pp.length - 1, Math.floor(op * pp.length))]
    }

    function Tp(pp) {
      return pp.toFixed(1)
    }
    gp.d(op, {
      d: () => Tp,
      e: () => Zp
    })
  },
  37643: (pp, op, gp) => {
    gp.d(op, {
      e: () => Tp
    });
    var Zp = gp(3329);

    function Tp(pp) {
      return pp === (0, Zp.g)().iW ? (0, Zp.g)().dW : pp
    }
  },
  37630: (pp, op, gp) => {
    gp.r(op), gp.d(op, {
      soundManager: () => sp,
      soundVolumes: () => Fp
    });
    var Zp = gp(12324),
      Tp = gp(937),
      zp = gp(7501),
      Op = gp(12316),
      Dp = gp(37639),
      ap = gp(37691),
      Bp = gp(37643),
      Ip = gp(455),
      lp = gp.n(Ip),
      bp = gp(3329),
      jp = gp(37686),
      qp = gp(20),
      Cp = gp(18),
      ip = gp(37648),
      Up = gp(37651),
      rp = gp(37653),
      dp = gp(37658),
      Vp = gp(37664),
      vp = gp(37671),
      Sp = gp(37680);
    const Rp = new Set(["note"]),
      Fp = {
        gunHeadshot: .96,
        bulletShellBounce: .18,
        firstPersonReload: .24,
        thirdPersonReload: .08,
        gunShot: .4
      };
    const Ap = {
      stop: () => Ap,
      fade: () => Ap,
      rate: () => Ap,
      stopsAtOnce: () => !1,
      isAlive: () => !1,
      getDurationMs: () => 0,
      getVolume: () => 0,
      getRelativeVolume: () => 0,
      setRelativeVolume: () => Ap,
      setPannerAttr: () => Ap,
      setPosition: () => Ap,
      setMuffle: () => Ap
    };
    class yp {
      constructor(pp, op) {
        this._howl = void 0, this._volumeMultiplier = void 0, this._loadFailed = !1, this._unloaded = !1, this._volumeMultiplier = new ap.f, this._volumeMultiplier.setMultiplierType("globalVolume", op), this._howl = (0, Dp.countDecodesAs)(new zp.Howl({
          src: [...(0, Zp.u)(pp).src],
          pool: 15
        }), "sound"), this._howl.once("loaderror", (() => {
          this._loadFailed = !0
        }))
      }
      play() {
        let pp = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const op = this._howl.play(Op.e);
        pp && this._howl.loop(!0, op);
        let gp = 1;
        (0, Op.h)(this._howl, this._volumeMultiplier.getTotalMultipliedVal(), op);
        const Zp = {
          stop: () => {
            var pp;
            return null === (pp = this.liveHowl()) || void 0 === pp || pp.stop(op), Zp
          },
          fade: (pp, gp, Tp) => {
            var zp;
            return null === (zp = this.liveHowl()) || void 0 === zp || zp.fade(pp, gp, Tp, op), Zp
          },
          rate: pp => {
            var gp;
            return null === (gp = this.liveHowl()) || void 0 === gp || gp.rate(pp, op), Zp
          },
          stopsAtOnce: () => this._howl.playing(op) && !this._howl._playLock,
          isAlive: () => {
            const pp = this._howl._soundById(op);
            return !this._loadFailed && !!pp && !pp._ended
          },
          getDurationMs: () => this._howl._soundById(op) ? 1e3 * this._howl.duration(op) / this._howl.rate(op) : 0,
          getVolume: () => gp * this._volumeMultiplier.getTotalMultipliedVal(),
          getRelativeVolume: () => gp,
          setRelativeVolume: pp => {
            if (pp > 1) throw new Error("Volume should be <= 1");
            gp = Cp.b.get("soundOnFromAd") ? pp : 0;
            const Tp = this.liveHowl();
            return Tp && (0, Op.h)(Tp, Math.min(1, gp * this._volumeMultiplier.getTotalMultipliedVal()), op), Zp
          },
          setPannerAttr: pp => {
            let {
              coneInnerAngle: gp,
              coneOuterAngle: Tp = 360,
              coneOuterGain: zp,
              distanceModel: Op,
              maxDistance: Dp,
              panningModel: ap,
              refDistance: Bp,
              rolloffFactor: Ip
            } = pp;
            return this._setPannerAttr({
              id: op,
              coneInnerAngle: gp,
              coneOuterAngle: Tp,
              coneOuterGain: zp,
              distanceModel: Op,
              maxDistance: Dp,
              panningModel: ap,
              refDistance: Bp,
              rolloffFactor: Ip
            }), Zp
          },
          setPosition: pp => {
            var gp;
            return null === (gp = this.liveHowl()) || void 0 === gp || gp.pos(pp[2], pp[1], pp[0], op), Zp
          },
          setMuffle: pp => {
            const gp = this.liveHowl();
            return gp && (0, Sp.e)(gp, op, pp), Zp
          }
        };
        return Zp
      }
      liveHowl() {
        return this._unloaded ? null : this._howl
      }
      loaded() {
        return "loaded" === this._howl.state()
      }
      unloadOnceIdle() {
        (0, Op.l)(this._howl, (() => {
          this._unloaded = !0
        }))
      }
      setGlobalVolume(pp) {
        this._volumeMultiplier.setMultiplierType("globalVolume", pp), this._howl.volume(pp)
      }
      _setPannerAttr(pp) {
        let {
          id: op,
          coneInnerAngle: gp = 360,
          coneOuterAngle: Zp = 360,
          coneOuterGain: Tp = 0,
          distanceModel: zp = "inverse",
          maxDistance: Op = 1e3,
          panningModel: Dp = "HRTF",
          refDistance: ap = jp.g,
          rolloffFactor: Bp = 1
        } = pp;
        const Ip = this.liveHowl();
        if (null === Ip) return;
        Ip.pannerAttr({
          coneOuterAngle: Zp
        }, op);
        const lp = {
          coneInnerAngle: gp,
          coneOuterAngle: Zp,
          coneOuterGain: Tp,
          distanceModel: zp,
          maxDistance: Op,
          panningModel: Dp,
          refDistance: ap,
          rolloffFactor: Bp
        };
        Ip.pannerAttr(lp, op)
      }
    }
    const sp = new class {
      constructor() {
        this.stereoSounds = {}, this.spatialSounds = {}, this.spatialVoices = new ip.c, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, qp.e.subscribe("appManagerUpdated|soundVolume", (pp => {
          const op = Object.values(this.stereoSounds).concat(Object.values(this.spatialSounds));
          for (const gp of op) gp.setGlobalVolume(pp)
        }))
      }
      play(pp, op) {
        var gp;
        let zp, Op = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null === (gp = (0, bp.g)()) || void 0 === gp ? void 0 : gp.dW,
          Dp = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : jp.e,
          ap = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : jp.g,
          Ip = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        var qp;
        (0, bp.g)() ? zp = !!Array.isArray(Op) || (0, Bp.e)(Op) !== (null === (qp = (0, bp.g)()) || void 0 === qp ? void 0 : qp.dW): zp = !1;
        const Cp = (0, Zp.j)(pp),
          Up = this.loadSound(zp ? this.spatialSounds : this.stereoSounds, pp);
        if (!zp) {
          const pp = Up.play(Ip);
          return pp.setRelativeVolume(op), pp
        }
        const rp = (0, bp.g)(),
          dp = Array.isArray(Op) ? Op : rp.iJ.kS(Op),
          Vp = rp.iJ.kS(rp.dW);
        if (!dp || lp().sqrDist(dp, Vp) > Dp * Dp) return Ap;
        let Sp;
        if (!Ip) {
          if (!this.spatialVoices.admit({
              group: Rp.has(Cp) ? null : (0, ip.i)(pp),
              loudness: (0, ip.f)(op, lp().Wa(dp, Vp), ap),
              startMs: performance.now(),
              getDurationMs: () => {
                var pp, op;
                return null !== (pp = null === (op = Sp) || void 0 === op ? void 0 : op.getDurationMs()) && void 0 !== pp ? pp : 0
              },
              isAlive: () => {
                var pp, op;
                return null !== (pp = null === (op = Sp) || void 0 === op ? void 0 : op.isAlive()) && void 0 !== pp && pp
              },
              canStop: () => {
                var pp, op;
                return null !== (pp = null === (op = Sp) || void 0 === op ? void 0 : op.stopsAtOnce()) && void 0 !== pp && pp
              },
              stop: () => {
                var pp;
                null === (pp = Sp) || void 0 === pp || pp.stop()
              }
            })) return Ap
        }
        return Sp = Up.play(Ip), Sp.setRelativeVolume(op), Sp.setPannerAttr({
          refDistance: ap
        }), Sp.setPosition([dp[0], dp[1] + Tp.e.Hb * Tp.e.playerEyeToHeightRatio, dp[2]]), !Ip && (0, vp.l)() && (0, vp.i)(Cp, pp, dp[0] - Vp[0], dp[2] - Vp[2]), Sp
      }
      preload(pp) {
        const op = (0, Zp.n)(pp) ? [pp] : (0, Zp.w)(pp);
        if (0 === op.length) throw new Error(`Invalid sound name ${pp} (no sound has it or starts with it)`);
        for (const gp of op) this.loadSound(this.stereoSounds, gp)
      }
      preloadAtIdle(pp) {
        let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : dp.d;
        const gp = pp.filter((pp => !this.idlePreloads.has(pp)));
        for (const Tp of gp) this.idlePreloads.add(Tp);
        const Zp = this.idlePreloadGeneration;
        (0, rp.c)(gp, {
          ...op,
          Qo: () => Zp !== this.idlePreloadGeneration,
          fetchFile: pp => {
            this.idlePreloads.delete(pp);
            try {
              return this.preload(pp), Promise.resolve()
            } catch (op) {
              return Promise.reject(op)
            }
          }
        })
      }
      loadSound(pp, op) {
        const gp = pp[op];
        if (gp) return gp;
        const Tp = this.makeSound(pp, op);
        for (const Op of null !== (zp = (0, Zp.r)(op)) && void 0 !== zp ? zp : []) {
          var zp;
          pp[Op] || this.makeSound(pp, Op)
        }
        return Tp
      }
      makeSound(pp, op) {
        (0, dp.g)(op);
        const gp = new yp(op, Cp.b.get("soundVolume"));
        return pp[op] = gp, gp
      }
      freeSoundsAfterGame() {
        (0, Vp.d)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
      }
      freeSounds() {
        for (const pp of [this.stereoSounds, this.spatialSounds])
          for (const [op, gp] of Object.entries(pp)) !Up.b.has((0, Zp.j)(op)) && gp.loaded() && (gp.unloadOnceIdle(), delete pp[op])
      }
    }
  },
  38319: (pp, op, gp) => {
    gp.d(op, {
      c: () => zp
    });
    var Zp = gp(133);
    const Tp = JSON.parse('{"cherry_ponytail":{"frameMs":142.85714285714286,"frames":11,"glow":false,"rows":16},"infernal_attachables":{"frameMs":50,"frames":12,"glow":true,"rows":16},"infernal_wings":{"frameMs":50,"frames":12,"glow":true,"rows":16},"rin_attachables":{"frameMs":50,"frames":16,"glow":true,"rows":16}}');

    function zp(pp) {
      return (0, Zp.b)(Tp, pp)
    }
  },
  41635: (pp, op, gp) => {
    function Zp(pp, op) {
      var gp, Zp, Tp, zp, Op, Dp, ap, Bp;
      return pp.name === op.name && ((null === (gp = pp.attributes) || void 0 === gp || null === (Zp = gp.customAttributes) || void 0 === Zp ? void 0 : Zp.stackKey) === (null === (Tp = op.attributes) || void 0 === Tp || null === (zp = Tp.customAttributes) || void 0 === zp ? void 0 : zp.stackKey) && (!0 !== (null === (Op = pp.attributes) || void 0 === Op || null === (Dp = Op.customAttributes) || void 0 === Dp ? void 0 : Dp.unstackable) && !0 !== (null === (ap = op.attributes) || void 0 === ap || null === (Bp = ap.customAttributes) || void 0 === Bp ? void 0 : Bp.unstackable)))
    }
    gp.d(op, {
      b: () => Zp
    })
  },
  41747: (pp, op, gp) => {
    function Zp(pp) {
      return pp.includes("Leaf Bed")
    }

    function Tp(pp) {
      return / Bed(?: Head)?(?:\||$)/.test(pp) && !Zp(pp)
    }

    function zp(pp) {
      return pp.includes(" Strongbed")
    }

    function Op(pp) {
      return Zp(pp) || Tp(pp) || zp(pp)
    }
    gp.d(op, {
      b: () => Op,
      e: () => Zp,
      i: () => zp,
      l: () => Tp
    })
  },
  41740: (pp, op, gp) => {
    gp.d(op, {
      e: () => Dp
    });
    var Zp = gp(41747),
      Tp = gp(12357);
    let zp = null;

    function Op() {
      if (null !== zp) return zp;
      const pp = [],
        op = [],
        gp = [],
        Op = [];
      for (const zp of Object.keys(Tp.q))(0, Zp.e)(zp) ? pp.push(zp) : (0, Zp.l)(zp) && op.push(zp), (0, Zp.i)(zp) && gp.push(zp), (zp.includes(" Bed Head") || zp.includes(" Strongbed Head")) && Op.push(zp);
      return zp = {
        leafBeds: pp,
        woolBeds: op,
        strongBeds: gp,
        beds: [...pp, ...op, ...gp],
        bedHeads: Op
      }, zp
    }
    const Dp = {
      get leafBeds() {
        return Op().leafBeds
      },
      get woolBeds() {
        return Op().woolBeds
      },
      get strongBeds() {
        return Op().strongBeds
      },
      get beds() {
        return Op().beds
      },
      get bedHeads() {
        return Op().bedHeads
      },
      blockRemoveActionRoots: ["Chest", "Loot Chest", "Iron Chest", "Mailbox", "Bookshelf", "Empty Bookshelf"]
    }
  },
  9068: (pp, op, gp) => {
    gp.d(op, {
      c: () => Op,
      e: () => Tp,
      f: () => ap,
      h: () => zp,
      i: () => Bp,
      l: () => Zp,
      o: () => Dp
    });
    let Zp = function(pp) {
        return pp[pp.DEFAULT = 0] = "DEFAULT", pp[pp.BOAT = 1] = "BOAT", pp[pp.GLIDER = 2] = "GLIDER", pp[pp.BALLOON = 3] = "BALLOON", pp[pp.SLEEPING = 4] = "SLEEPING", pp[pp.RIDING_MOB = 5] = "RIDING_MOB", pp[pp.CAR = 6] = "CAR", pp[pp.HOVERCRAFT = 7] = "HOVERCRAFT", pp
      }({}),
      Tp = function(pp) {
        return pp[pp.WOOD = 0] = "WOOD", pp[pp.OBSIDIAN = 1] = "OBSIDIAN", pp[pp.SPEED = 2] = "SPEED", pp
      }({}),
      zp = function(pp) {
        return pp[pp.WOOD = 0] = "WOOD", pp[pp.IRON = 1] = "IRON", pp[pp.GOLD = 2] = "GOLD", pp[pp.DIAMOND = 3] = "DIAMOND", pp
      }({}),
      Op = function(pp) {
        return pp[pp.YELLOW = 0] = "YELLOW", pp[pp.WHITE = 1] = "WHITE", pp[pp.RED = 2] = "RED", pp[pp.PURPLE = 3] = "PURPLE", pp[pp.PINK = 4] = "PINK", pp[pp.ORANGE = 5] = "ORANGE", pp[pp.MAGENTA = 6] = "MAGENTA", pp[pp.LIME = 7] = "LIME", pp[pp.LIGHT_GRAY = 8] = "LIGHT_GRAY", pp[pp.LIGHT_BLUE = 9] = "LIGHT_BLUE", pp[pp.GREEN = 10] = "GREEN", pp[pp.GRAY = 11] = "GRAY", pp[pp.CYAN = 12] = "CYAN", pp[pp.BROWN = 13] = "BROWN", pp[pp.BLUE = 14] = "BLUE", pp[pp.BLACK = 15] = "BLACK", pp
      }({}),
      Dp = function(pp) {
        return pp[pp.ROTATION_1 = 0] = "ROTATION_1", pp[pp.ROTATION_2 = 1] = "ROTATION_2", pp[pp.ROTATION_3 = 2] = "ROTATION_3", pp[pp.ROTATION_4 = 3] = "ROTATION_4", pp
      }({}),
      ap = function(pp) {
        return pp[pp.KART = 0] = "KART", pp[pp.OFF_ROADER = 1] = "OFF_ROADER", pp[pp.CAR = 2] = "CAR", pp[pp.GOLD_MINING_DRILL = 3] = "GOLD_MINING_DRILL", pp[pp.ARMORED_CAR = 4] = "ARMORED_CAR", pp[pp.IRON_MINING_DRILL = 5] = "IRON_MINING_DRILL", pp[pp.DIAMOND_MINING_DRILL = 6] = "DIAMOND_MINING_DRILL", pp[pp.MOONSTONE_MINING_DRILL = 7] = "MOONSTONE_MINING_DRILL", pp
      }({});
    Zp.DEFAULT, Zp.BOAT, Tp.SPEED, Zp.GLIDER, zp.DIAMOND, Zp.BALLOON, Op.BLACK, Zp.SLEEPING, Dp.ROTATION_4, Zp.RIDING_MOB, Zp.CAR, ap.MOONSTONE_MINING_DRILL, Zp.HOVERCRAFT;
    let Bp = function(pp) {
      return pp[pp.NORMAL = 0] = "NORMAL", pp[pp.GLIDING = 1] = "GLIDING", pp[pp.FLOATING = 2] = "FLOATING", pp
    }({})
  }
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);