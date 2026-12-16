export const id = 167;
export const ids = [167, 274];
export const modules = {
  42022: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => Zw,
      g: () => dw
    });
    Uw(38579);
    var Fw = Uw(76),
      Dw = Uw(1938),
      uw = Uw(2629),
      jw = Uw(2683),
      pw = Uw(18),
      ow = Uw(4325),
      Lw = Uw(42031),
      Kw = Uw(42033),
      tw = Uw(38538),
      ew = Uw(38574),
      Qw = Uw(38601),
      hw = Uw(38599);
    var Ew = Uw(1428);
    const Zw = (0, Fw.memo)((function() {
      var ww;
      const {
        isTouchScreen: Pw,
        clientEscMenuOptions: Uw,
        scriptedCameraFacing: uw,
        crosshairShownOverride: Zw,
        crosshairGameView: Ww
      } = (0, pw.p)(["isTouchScreen", "clientEscMenuOptions", "scriptedCameraFacing", "crosshairShownOverride", "crosshairGameView"]), nw = (0, ow.n)("gunshotOrigin"), sw = (0, Fw.useRef)(null), aw = (0, Fw.useRef)(!1), [Aw, lw] = (0, Fw.useState)(gw);
      (0, Dw.i)("cameraZoomSet", lw), (0, Fw.useEffect)((() => {
        lw(gw())
      }), []);
      const Hw = (0, jw.i)("heldItemAim"),
        qw = (0, Qw.n)(),
        Mw = (0, ow.n)("_spectatorHud"),
        fw = null !== (ww = null === Mw || void 0 === Mw ? void 0 : Mw.watchingId) && void 0 !== ww ? ww : null,
        Bw = !0 === (null === Mw || void 0 === Mw ? void 0 : Mw.close),
        zw = null === Mw || void 0 === Mw ? void 0 : Mw.viewedCrosshair,
        Yw = null === Mw || void 0 === Mw ? void 0 : Mw.holdsGun,
        Sw = (0, Fw.useMemo)((() => function(ww, Pw) {
          if (null === ww || void 0 === ww || null === ww.watchingId || !ww.close) return null;
          const Uw = void 0 === ww.viewedCrosshair ? null : (0, hw.c)(ww.viewedCrosshair);
          return {
            settings: null !== Uw && void 0 !== Uw ? Uw : Pw,
            gun: !0 === ww.holdsGun
          }
        }({
          watchingId: fw,
          close: Bw,
          viewedCrosshair: zw,
          holdsGun: Yw
        }, qw)), [fw, Bw, zw, Yw, qw]),
        iw = null === Sw ? Hw.gun : Sw.gun,
        kw = null === Sw ? qw : Sw.settings,
        xw = (0, Fw.useRef)(kw);
      xw.current = kw;
      const Gw = (0, Fw.useRef)(!0);
      Gw.current = null === Sw;
      const [vw, Cw] = (0, Fw.useState)(!1);
      (0, Fw.useEffect)((() => (0, Kw.f)("crosshairAccuracy", dw)), []), (0, Dw.i)("mouseState", (ww => {
        let {
          isDown: Pw
        } = ww;
        const Uw = Pw && Gw.current;
        aw.current = Uw, sw.current && (sw.current.style.transform = (0, ew.e)(Uw, xw.current.growOnClick)), "shapes" === xw.current.style && Cw(Uw)
      }));
      const yw = (0, tw.h)(Pw, Uw.touchActionButtons),
        Rw = (0, Lw.d)(Ww, Zw);
      if (null !== Sw) {
        if (!1 === Rw) return null
      } else {
        if (!(null !== Rw && void 0 !== Rw ? Rw : (0, Lw.g)(Hw, Aw > 1, yw, nw))) return null;
        if ("movement" === uw || "cursor" === uw) return null
      }
      return (0, Ew.jsxs)(Ew.Fragment, {
        children: [iw && (0, Ew.jsx)(mw, {
          custom: kw.forGuns && "shapes" === kw.style ? kw : null,
          touch: Pw,
          watched: null !== Sw
        }), !iw && (0, Ew.jsx)(ew.b, {
          settings: kw,
          touch: Pw,
          pressRef: sw,
          pressed: "shapes" === kw.style ? vw : aw.current
        })]
      })
    }));

    function gw() {
      return uw.gameBridge.lookup("cameraZoom", null)
    }
    const Ww = [{
        current: null
      }, {
        current: null
      }, {
        current: null
      }, {
        current: null
      }],
      nw = {
        current: null
      },
      sw = {
        current: null
      };
    let aw = 0,
      Aw = 0,
      lw = !1;

    function dw(ww) {
      Aw = ww, Ww[0].current || nw.current || sw.current ? Mw(Hw()) : aw = ww
    }

    function Hw() {
      return lw ? 0 : Aw
    }

    function qw(ww) {
      return ((0, Lw.f)(ww) - (0, Lw.f)(0)) * window.innerHeight / 100
    }

    function Mw(ww) {
      var Pw;
      if (null === (Pw = sw.current) || void 0 === Pw || Pw.call(sw, qw(ww)), Ww[0].current) {
        const Pw = `${(0,Lw.f)(ww)}vh`;
        Ww[0].current.style.transform = `translateX(calc(0px - ${Pw}))`, Ww[1].current.style.transform = `translateX(calc(0px + ${Pw}))`, Ww[2].current.style.transform = `translateY(calc(0px - ${Pw}))`, Ww[3].current.style.transform = `translateY(calc(0px + ${Pw}))`
      }
      nw.current && (nw.current.style.filter = `blur(${Math.round(ww/10)}px)`)
    }

    function mw(ww) {
      let {
        custom: Pw,
        touch: Uw,
        watched: uw
      } = ww;
      const jw = (0, Dw.m)("aimingOverlay", "none"),
        pw = "1.2vh",
        ow = "0.3vh";
      (0, Fw.useEffect)((() => {
        aw && !lw && Mw(aw)
      }), []);
      const Lw = (0, Fw.useRef)(null !== Pw),
        Kw = (0, Fw.useRef)(!1);
      return (0, Fw.useLayoutEffect)((() => {
        var ww;
        (lw = uw, Pw) ? null === (ww = sw.current) || void 0 === ww || ww.call(sw, qw(Hw())): (Lw.current || uw || Kw.current) && Mw(Hw());
        Lw.current = null !== Pw, Kw.current = uw
      }), [Pw, uw]), (0, Fw.useLayoutEffect)((() => () => {
        lw = !1
      }), []), (0, Ew.jsxs)(Ew.Fragment, {
        children: ["sniper" === jw && (0, Ew.jsxs)("div", {
          ref: nw,
          className: "GunCrosshairOverlayWrapper",
          children: [(0, Ew.jsx)("div", {
            className: "GunCrosshairOverlay"
          }), (0, Ew.jsx)("div", {
            className: "GunCrosshairOverlayLine1"
          }), (0, Ew.jsx)("div", {
            className: "GunCrosshairOverlayLine2"
          }), (0, Ew.jsx)("div", {
            className: "GunCrosshairOverlayDot"
          })]
        }), (0, Ew.jsxs)("div", {
          className: "GunCrosshairWrapper",
          style: {
            opacity: "sniper" === jw ? 0 : 1
          },
          children: [Pw && (0, Ew.jsx)(ew.b, {
            settings: Pw,
            touch: Uw,
            spreadRef: sw
          }), !Pw && (0, Ew.jsxs)(Ew.Fragment, {
            children: [(0, Ew.jsx)("div", {
              className: "GunCrosshair",
              style: {
                width: pw,
                height: ow,
                top: "49.85vh",
                left: "calc(50vw - 0.6vh)"
              },
              ref: Ww[0]
            }), (0, Ew.jsx)("div", {
              className: "GunCrosshair",
              style: {
                width: pw,
                height: ow,
                top: "49.85vh",
                left: "calc(50vw - 0.6vh)"
              },
              ref: Ww[1]
            }), (0, Ew.jsx)("div", {
              className: "GunCrosshair",
              style: {
                width: ow,
                height: pw,
                top: "49.4vh",
                left: "calc(50vw - 0.15vh)"
              },
              ref: Ww[2]
            }), (0, Ew.jsx)("div", {
              className: "GunCrosshair",
              style: {
                width: ow,
                height: pw,
                top: "49.4vh",
                left: "calc(50vw - 0.15vh)"
              },
              ref: Ww[3]
            })]
          })]
        })]
      })
    }
  },
  42031: (ww, Pw, Uw) => {
    function Fw(ww, Pw, Uw, Fw) {
      return !(Uw && !ww.aimable) && (!Pw || ww.gun && "head" !== Fw)
    }

    function Dw(ww) {
      return Math.max(.1 * ww, 1)
    }

    function uw(ww, Pw) {
      return !ww && Pw
    }
    Uw.d(Pw, {
      d: () => uw,
      f: () => Dw,
      g: () => Fw
    })
  },
  42033: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => pw,
      f: () => jw
    });
    let Fw = null;
    const Dw = {
        crosshairAccuracy: [],
        turnDamageIndicators: [],
        turnSoundCues: []
      },
      uw = {
        crosshairAccuracy: ww => {
          const Pw = Dw.crosshairAccuracy.at(-1);
          Pw ? Pw.hook(ww) : Fw = ww
        },
        turnDamageIndicators: ww => {
          var Pw;
          null === (Pw = Dw.turnDamageIndicators.at(-1)) || void 0 === Pw || Pw.hook(ww)
        },
        turnSoundCues: ww => {
          var Pw;
          null === (Pw = Dw.turnSoundCues.at(-1)) || void 0 === Pw || Pw.hook(ww)
        }
      };

    function jw(ww, Pw) {
      const Uw = {
          hook: Pw
        },
        jw = Dw[ww];
      if (jw.push(Uw), "crosshairAccuracy" === ww && null !== Fw) {
        const ww = Fw;
        Fw = null, uw.crosshairAccuracy(ww)
      }
      return () => {
        const ww = jw.indexOf(Uw); - 1 !== ww && jw.splice(ww, 1)
      }
    }

    function pw() {
      return uw
    }
  },
  12205: (ww, Pw, Uw) => {
    function Fw(ww, Pw) {
      return 0 === ww.length ? 0 : ww[Math.min(ww.length - 1, Math.floor(Pw * ww.length))]
    }

    function Dw(ww) {
      return ww.toFixed(1)
    }
    Uw.d(Pw, {
      b: () => Dw,
      e: () => Fw
    })
  },
  38082: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => Dw
    });
    var Fw = Uw(3381);

    function Dw(ww) {
      return ww === (0, Fw.f)().gC ? (0, Fw.f)().nC : ww
    }
  },
  38072: (ww, Pw, Uw) => {
    Uw.r(Pw), Uw.d(Pw, {
      soundManager: () => Mw,
      soundVolumes: () => dw
    });
    var Fw = Uw(12782),
      Dw = Uw(958),
      uw = Uw(7858),
      jw = Uw(12773),
      pw = Uw(38075),
      ow = Uw(38136),
      Lw = Uw(38082),
      Kw = Uw(478),
      tw = Uw.n(Kw),
      ew = Uw(3381),
      Qw = Uw(38132),
      hw = Uw(25),
      Ew = Uw(18),
      Zw = Uw(38086),
      gw = Uw(38091),
      Ww = Uw(38096),
      nw = Uw(38098),
      sw = Uw(38113),
      aw = Uw(38115),
      Aw = Uw(38123);
    const lw = new Set(["note"]),
      dw = {
        gunHeadshot: .96,
        bulletShellBounce: .18,
        firstPersonReload: .24,
        thirdPersonReload: .08,
        gunShot: .4
      };
    const Hw = {
      stop: () => Hw,
      fade: () => Hw,
      rate: () => Hw,
      stopsAtOnce: () => !1,
      isAlive: () => !1,
      getDurationMs: () => 0,
      getVolume: () => 0,
      getRelativeVolume: () => 0,
      setRelativeVolume: () => Hw,
      setPannerAttr: () => Hw,
      setPosition: () => Hw,
      setMuffle: () => Hw
    };
    class qw {
      constructor(ww, Pw) {
        this._howl = void 0, this._volumeMultiplier = void 0, this._loadFailed = !1, this._unloaded = !1, this._volumeMultiplier = new ow.i, this._volumeMultiplier.setMultiplierType("globalVolume", Pw), this._howl = (0, pw.countDecodesAs)(new uw.Howl({
          src: [...(0, Fw.r)(ww).src],
          pool: 15
        }), "sound"), this._howl.once("loaderror", (() => {
          this._loadFailed = !0
        }))
      }
      play() {
        let ww = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const Pw = this._howl.play(jw.c);
        ww && this._howl.loop(!0, Pw);
        let Uw = 1;
        (0, jw.g)(this._howl, this._volumeMultiplier.getTotalMultipliedVal(), Pw);
        const Fw = {
          stop: () => {
            var ww;
            return null === (ww = this.liveHowl()) || void 0 === ww || ww.stop(Pw), Fw
          },
          fade: (ww, Uw, Dw) => {
            var uw;
            return null === (uw = this.liveHowl()) || void 0 === uw || uw.fade(ww, Uw, Dw, Pw), Fw
          },
          rate: ww => {
            var Uw;
            return null === (Uw = this.liveHowl()) || void 0 === Uw || Uw.rate(ww, Pw), Fw
          },
          stopsAtOnce: () => this._howl.playing(Pw) && !this._howl._playLock,
          isAlive: () => {
            const ww = this._howl._soundById(Pw);
            return !this._loadFailed && !!ww && !ww._ended
          },
          getDurationMs: () => this._howl._soundById(Pw) ? 1e3 * this._howl.duration(Pw) / this._howl.rate(Pw) : 0,
          getVolume: () => Uw * this._volumeMultiplier.getTotalMultipliedVal(),
          getRelativeVolume: () => Uw,
          setRelativeVolume: ww => {
            if (ww > 1) throw new Error("Volume should be <= 1");
            Uw = Ew.d.get("soundOnFromAd") ? ww : 0;
            const Dw = this.liveHowl();
            return Dw && (0, jw.g)(Dw, Math.min(1, Uw * this._volumeMultiplier.getTotalMultipliedVal()), Pw), Fw
          },
          setPannerAttr: ww => {
            let {
              coneInnerAngle: Uw,
              coneOuterAngle: Dw = 360,
              coneOuterGain: uw,
              distanceModel: jw,
              maxDistance: pw,
              panningModel: ow,
              refDistance: Lw,
              rolloffFactor: Kw
            } = ww;
            return this._setPannerAttr({
              id: Pw,
              coneInnerAngle: Uw,
              coneOuterAngle: Dw,
              coneOuterGain: uw,
              distanceModel: jw,
              maxDistance: pw,
              panningModel: ow,
              refDistance: Lw,
              rolloffFactor: Kw
            }), Fw
          },
          setPosition: ww => {
            var Uw;
            return null === (Uw = this.liveHowl()) || void 0 === Uw || Uw.pos(ww[2], ww[1], ww[0], Pw), Fw
          },
          setMuffle: ww => {
            const Uw = this.liveHowl();
            return Uw && (0, Aw.b)(Uw, Pw, ww), Fw
          }
        };
        return Fw
      }
      liveHowl() {
        return this._unloaded ? null : this._howl
      }
      loaded() {
        return "loaded" === this._howl.state()
      }
      unloadOnceIdle() {
        (0, jw.i)(this._howl, (() => {
          this._unloaded = !0
        }))
      }
      setGlobalVolume(ww) {
        this._volumeMultiplier.setMultiplierType("globalVolume", ww), this._howl.volume(ww)
      }
      _setPannerAttr(ww) {
        let {
          id: Pw,
          coneInnerAngle: Uw = 360,
          coneOuterAngle: Fw = 360,
          coneOuterGain: Dw = 0,
          distanceModel: uw = "inverse",
          maxDistance: jw = 1e3,
          panningModel: pw = "HRTF",
          refDistance: ow = Qw.f,
          rolloffFactor: Lw = 1
        } = ww;
        const Kw = this.liveHowl();
        if (null === Kw) return;
        Kw.pannerAttr({
          coneOuterAngle: Fw
        }, Pw);
        const tw = {
          coneInnerAngle: Uw,
          coneOuterAngle: Fw,
          coneOuterGain: Dw,
          distanceModel: uw,
          maxDistance: jw,
          panningModel: pw,
          refDistance: ow,
          rolloffFactor: Lw
        };
        Kw.pannerAttr(tw, Pw)
      }
    }
    const Mw = new class {
      constructor() {
        this.stereoSounds = {}, this.spatialSounds = {}, this.spatialVoices = new Zw.c, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, hw.l.subscribe("appManagerUpdated|soundVolume", (ww => {
          const Pw = Object.values(this.stereoSounds).concat(Object.values(this.spatialSounds));
          for (const Uw of Pw) Uw.setGlobalVolume(ww)
        }))
      }
      play(ww, Pw) {
        var Uw;
        let uw, jw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null === (Uw = (0, ew.f)()) || void 0 === Uw ? void 0 : Uw.nC,
          pw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Qw.b,
          ow = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Qw.f,
          Kw = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        var hw;
        (0, ew.f)() ? uw = !!Array.isArray(jw) || (0, Lw.b)(jw) !== (null === (hw = (0, ew.f)()) || void 0 === hw ? void 0 : hw.nC): uw = !1;
        const Ew = (0, Fw.i)(ww),
          gw = this.loadSound(uw ? this.spatialSounds : this.stereoSounds, ww);
        if (!uw) {
          const ww = gw.play(Kw);
          return ww.setRelativeVolume(Pw), ww
        }
        const Ww = (0, ew.f)(),
          nw = Array.isArray(jw) ? jw : Ww.vY.pH(jw),
          sw = Ww.vY.pH(Ww.nC);
        if (!nw || tw().sqrDist(nw, sw) > pw * pw) return Hw;
        let Aw;
        if (!Kw) {
          if (!this.spatialVoices.admit({
              group: lw.has(Ew) ? null : (0, Zw.j)(ww),
              loudness: (0, Zw.g)(Pw, tw().rK(nw, sw), ow),
              startMs: performance.now(),
              getDurationMs: () => {
                var ww, Pw;
                return null !== (ww = null === (Pw = Aw) || void 0 === Pw ? void 0 : Pw.getDurationMs()) && void 0 !== ww ? ww : 0
              },
              isAlive: () => {
                var ww, Pw;
                return null !== (ww = null === (Pw = Aw) || void 0 === Pw ? void 0 : Pw.isAlive()) && void 0 !== ww && ww
              },
              canStop: () => {
                var ww, Pw;
                return null !== (ww = null === (Pw = Aw) || void 0 === Pw ? void 0 : Pw.stopsAtOnce()) && void 0 !== ww && ww
              },
              stop: () => {
                var ww;
                null === (ww = Aw) || void 0 === ww || ww.stop()
              }
            })) return Hw
        }
        return Aw = gw.play(Kw), Aw.setRelativeVolume(Pw), Aw.setPannerAttr({
          refDistance: ow
        }), Aw.setPosition([nw[0], nw[1] + Dw.h.FQ * Dw.h.playerEyeToHeightRatio, nw[2]]), !Kw && (0, aw.h)() && (0, aw.f)(Ew, ww, nw[0] - sw[0], nw[2] - sw[2]), Aw
      }
      preload(ww) {
        const Pw = (0, Fw.l)(ww) ? [ww] : (0, Fw.v)(ww);
        if (0 === Pw.length) throw new Error(`Invalid sound name ${ww} (no sound has it or starts with it)`);
        for (const Uw of Pw) this.loadSound(this.stereoSounds, Uw)
      }
      preloadAtIdle(ww) {
        let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : nw.e;
        const Uw = ww.filter((ww => !this.idlePreloads.has(ww)));
        for (const Dw of Uw) this.idlePreloads.add(Dw);
        const Fw = this.idlePreloadGeneration;
        (0, Ww.d)(Uw, {
          ...Pw,
          bP: () => Fw !== this.idlePreloadGeneration,
          fetchFile: ww => {
            this.idlePreloads.delete(ww);
            try {
              return this.preload(ww), Promise.resolve()
            } catch (Pw) {
              return Promise.reject(Pw)
            }
          }
        })
      }
      loadSound(ww, Pw) {
        const Uw = ww[Pw];
        if (Uw) return Uw;
        const Dw = this.makeSound(ww, Pw);
        for (const jw of null !== (uw = (0, Fw.o)(Pw)) && void 0 !== uw ? uw : []) {
          var uw;
          ww[jw] || this.makeSound(ww, jw)
        }
        return Dw
      }
      makeSound(ww, Pw) {
        (0, nw.g)(Pw);
        const Uw = new qw(Pw, Ew.d.get("soundVolume"));
        return ww[Pw] = Uw, Uw
      }
      freeSoundsAfterGame() {
        (0, sw.e)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
      }
      freeSounds() {
        for (const ww of [this.stereoSounds, this.spatialSounds])
          for (const [Pw, Uw] of Object.entries(ww)) !gw.b.has((0, Fw.i)(Pw)) && Uw.loaded() && (Uw.unloadOnceIdle(), delete ww[Pw])
      }
    }
  },
  38773: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => uw
    });
    var Fw = Uw(166);
    const Dw = JSON.parse('{"cherry_ponytail":{"frameMs":142.85714285714286,"frames":11,"glow":false,"rows":16},"infernal_attachables":{"frameMs":50,"frames":12,"glow":true,"rows":16},"infernal_wings":{"frameMs":50,"frames":12,"glow":true,"rows":16},"rin_attachables":{"frameMs":50,"frames":16,"glow":true,"rows":16}}');

    function uw(ww) {
      return (0, Fw.e)(Dw, ww)
    }
  },
  42122: (ww, Pw, Uw) => {
    function Fw(ww, Pw) {
      var Uw, Fw, Dw, uw, jw, pw, ow, Lw;
      return ww.name === Pw.name && ((null === (Uw = ww.attributes) || void 0 === Uw || null === (Fw = Uw.customAttributes) || void 0 === Fw ? void 0 : Fw.stackKey) === (null === (Dw = Pw.attributes) || void 0 === Dw || null === (uw = Dw.customAttributes) || void 0 === uw ? void 0 : uw.stackKey) && (!0 !== (null === (jw = ww.attributes) || void 0 === jw || null === (pw = jw.customAttributes) || void 0 === pw ? void 0 : pw.unstackable) && !0 !== (null === (ow = Pw.attributes) || void 0 === ow || null === (Lw = ow.customAttributes) || void 0 === Lw ? void 0 : Lw.unstackable)))
    }
    Uw.d(Pw, {
      d: () => Fw
    })
  },
  42286: (ww, Pw, Uw) => {
    function Fw(ww) {
      return ww.includes("Leaf Bed")
    }

    function Dw(ww) {
      return / Bed(?: Head)?(?:\||$)/.test(ww) && !Fw(ww)
    }

    function uw(ww) {
      return ww.includes(" Strongbed")
    }

    function jw(ww) {
      return Fw(ww) || Dw(ww) || uw(ww)
    }
    Uw.d(Pw, {
      d: () => jw,
      f: () => Fw,
      j: () => uw,
      k: () => Dw
    })
  },
  42284: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => pw
    });
    var Fw = Uw(42286),
      Dw = Uw(12813);
    let uw = null;

    function jw() {
      if (null !== uw) return uw;
      const ww = [],
        Pw = [],
        Uw = [],
        jw = [];
      for (const uw of Object.keys(Dw.l))(0, Fw.f)(uw) ? ww.push(uw) : (0, Fw.k)(uw) && Pw.push(uw), (0, Fw.j)(uw) && Uw.push(uw), (uw.includes(" Bed Head") || uw.includes(" Strongbed Head")) && jw.push(uw);
      return uw = {
        leafBeds: ww,
        woolBeds: Pw,
        strongBeds: Uw,
        beds: [...ww, ...Pw, ...Uw],
        bedHeads: jw
      }, uw
    }
    const pw = {
      get leafBeds() {
        return jw().leafBeds
      },
      get woolBeds() {
        return jw().woolBeds
      },
      get strongBeds() {
        return jw().strongBeds
      },
      get beds() {
        return jw().beds
      },
      get bedHeads() {
        return jw().bedHeads
      },
      blockRemoveActionRoots: ["Chest", "Loot Chest", "Iron Chest", "Mailbox", "Bookshelf", "Empty Bookshelf"]
    }
  },
  9371: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => jw,
      e: () => Dw,
      g: () => ow,
      h: () => uw,
      j: () => Lw,
      k: () => Fw,
      o: () => pw
    });
    let Fw = function(ww) {
        return ww[ww.DEFAULT = 0] = "DEFAULT", ww[ww.BOAT = 1] = "BOAT", ww[ww.GLIDER = 2] = "GLIDER", ww[ww.BALLOON = 3] = "BALLOON", ww[ww.SLEEPING = 4] = "SLEEPING", ww[ww.RIDING_MOB = 5] = "RIDING_MOB", ww[ww.CAR = 6] = "CAR", ww[ww.HOVERCRAFT = 7] = "HOVERCRAFT", ww
      }({}),
      Dw = function(ww) {
        return ww[ww.WOOD = 0] = "WOOD", ww[ww.OBSIDIAN = 1] = "OBSIDIAN", ww[ww.SPEED = 2] = "SPEED", ww
      }({}),
      uw = function(ww) {
        return ww[ww.WOOD = 0] = "WOOD", ww[ww.IRON = 1] = "IRON", ww[ww.GOLD = 2] = "GOLD", ww[ww.DIAMOND = 3] = "DIAMOND", ww
      }({}),
      jw = function(ww) {
        return ww[ww.YELLOW = 0] = "YELLOW", ww[ww.WHITE = 1] = "WHITE", ww[ww.RED = 2] = "RED", ww[ww.PURPLE = 3] = "PURPLE", ww[ww.PINK = 4] = "PINK", ww[ww.ORANGE = 5] = "ORANGE", ww[ww.MAGENTA = 6] = "MAGENTA", ww[ww.LIME = 7] = "LIME", ww[ww.LIGHT_GRAY = 8] = "LIGHT_GRAY", ww[ww.LIGHT_BLUE = 9] = "LIGHT_BLUE", ww[ww.GREEN = 10] = "GREEN", ww[ww.GRAY = 11] = "GRAY", ww[ww.CYAN = 12] = "CYAN", ww[ww.BROWN = 13] = "BROWN", ww[ww.BLUE = 14] = "BLUE", ww[ww.BLACK = 15] = "BLACK", ww
      }({}),
      pw = function(ww) {
        return ww[ww.ROTATION_1 = 0] = "ROTATION_1", ww[ww.ROTATION_2 = 1] = "ROTATION_2", ww[ww.ROTATION_3 = 2] = "ROTATION_3", ww[ww.ROTATION_4 = 3] = "ROTATION_4", ww
      }({}),
      ow = function(ww) {
        return ww[ww.KART = 0] = "KART", ww[ww.OFF_ROADER = 1] = "OFF_ROADER", ww[ww.CAR = 2] = "CAR", ww[ww.GOLD_MINING_DRILL = 3] = "GOLD_MINING_DRILL", ww[ww.ARMORED_CAR = 4] = "ARMORED_CAR", ww[ww.IRON_MINING_DRILL = 5] = "IRON_MINING_DRILL", ww[ww.DIAMOND_MINING_DRILL = 6] = "DIAMOND_MINING_DRILL", ww[ww.MOONSTONE_MINING_DRILL = 7] = "MOONSTONE_MINING_DRILL", ww
      }({});
    Fw.DEFAULT, Fw.BOAT, Dw.SPEED, Fw.GLIDER, uw.DIAMOND, Fw.BALLOON, jw.BLACK, Fw.SLEEPING, pw.ROTATION_4, Fw.RIDING_MOB, Fw.CAR, ow.MOONSTONE_MINING_DRILL, Fw.HOVERCRAFT;
    let Lw = function(ww) {
      return ww[ww.NORMAL = 0] = "NORMAL", ww[ww.GLIDING = 1] = "GLIDING", ww[ww.FLOATING = 2] = "FLOATING", ww
    }({})
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);