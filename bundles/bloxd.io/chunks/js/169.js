export const id = 169;
export const ids = [169, 278];
export const modules = {
  42264: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => Dk,
      f: () => nk
    });
    jk(39053);
    var rk = jk(76),
      Yk = jk(1963),
      Qk = jk(2604),
      wk = jk(2663),
      Tk = jk(21),
      ck = jk(4311),
      yk = jk(42267),
      Uk = jk(42272),
      Ak = jk(39035),
      Ck = jk(39044),
      Ek = jk(39064),
      Gk = jk(39059);
    var Lk = jk(1413);
    const Dk = (0, rk.memo)((function() {
      var kk;
      const {
        isTouchScreen: Rk,
        clientEscMenuOptions: jk,
        scriptedCameraFacing: Qk,
        crosshairShownOverride: Dk,
        crosshairGameView: Bk
      } = (0, Tk.p)(["isTouchScreen", "clientEscMenuOptions", "scriptedCameraFacing", "crosshairShownOverride", "crosshairGameView"]), Ik = (0, ck.i)("gunshotOrigin"), dk = (0, rk.useRef)(null), lk = (0, rk.useRef)(!1), [Sk, qk] = (0, rk.useState)(bk);
      (0, Yk.e)("cameraZoomSet", qk), (0, rk.useEffect)((() => {
        qk(bk())
      }), []);
      const Kk = (0, wk.i)("heldItemAim"),
        ak = (0, Ek.k)(),
        pk = (0, ck.i)("_spectatorHud"),
        Fk = null !== (kk = null === pk || void 0 === pk ? void 0 : pk.watchingId) && void 0 !== kk ? kk : null,
        Hk = !0 === (null === pk || void 0 === pk ? void 0 : pk.close),
        Zk = null === pk || void 0 === pk ? void 0 : pk.viewedCrosshair,
        tk = null === pk || void 0 === pk ? void 0 : pk.holdsGun,
        Xk = (0, rk.useMemo)((() => function(kk, Rk) {
          if (null === kk || void 0 === kk || null === kk.watchingId || !kk.close) return null;
          const jk = void 0 === kk.viewedCrosshair ? null : (0, Gk.f)(kk.viewedCrosshair);
          return {
            settings: null !== jk && void 0 !== jk ? jk : Rk,
            gun: !0 === kk.holdsGun
          }
        }({
          watchingId: Fk,
          close: Hk,
          viewedCrosshair: Zk,
          holdsGun: tk
        }, ak)), [Fk, Hk, Zk, tk, ak]),
        xk = null === Xk ? Kk.gun : Xk.gun,
        Jk = null === Xk ? ak : Xk.settings,
        Nk = (0, rk.useRef)(Jk);
      Nk.current = Jk;
      const vk = (0, rk.useRef)(!0);
      vk.current = null === Xk;
      const [fk, ik] = (0, rk.useState)(!1);
      (0, rk.useEffect)((() => (0, Uk.d)("crosshairAccuracy", nk)), []), (0, Yk.e)("mouseState", (kk => {
        var Rk;
        let {
          isDown: jk
        } = kk;
        const rk = jk && vk.current;
        lk.current = rk, null === (Rk = dk.current) || void 0 === Rk || Rk.call(dk, rk), "shapes" === Nk.current.style && ik(rk)
      }));
      const Vk = (0, Ak.g)(Rk, jk.touchActionButtons),
        sk = (0, yk.d)(Bk, Dk);
      if (null !== Xk) {
        if (!1 === sk) return null
      } else {
        if (!(null !== sk && void 0 !== sk ? sk : (0, yk.j)(Kk, Sk > 1, Vk, Ik))) return null;
        if ("movement" === Qk || "cursor" === Qk) return null
      }
      return (0, Lk.jsxs)(Lk.Fragment, {
        children: [xk && (0, Lk.jsx)(zk, {
          custom: Jk.forGuns && "shapes" === Jk.style ? Jk : null,
          touch: Rk,
          watched: null !== Xk
        }), !xk && (0, Lk.jsx)(Ck.c, {
          settings: Jk,
          touch: Rk,
          pressRef: dk,
          pressed: "shapes" === Jk.style ? fk : lk.current
        })]
      })
    }));

    function bk() {
      return Qk.gameBridge.lookup("cameraZoom", null)
    }
    const Bk = [{
        current: null
      }, {
        current: null
      }, {
        current: null
      }, {
        current: null
      }],
      Ik = {
        current: null
      },
      dk = {
        current: null
      };
    let lk = 0,
      Sk = 0,
      qk = !1;

    function nk(kk) {
      Sk = kk, Bk[0].current || Ik.current || dk.current ? pk(Kk()) : lk = kk
    }

    function Kk() {
      return qk ? 0 : Sk
    }

    function ak(kk) {
      return ((0, yk.g)(kk) - (0, yk.g)(0)) * window.innerHeight / 100
    }

    function pk(kk) {
      var Rk;
      if (null === (Rk = dk.current) || void 0 === Rk || Rk.call(dk, ak(kk)), Bk[0].current) {
        const Rk = `${(0,yk.g)(kk)}vh`;
        Bk[0].current.style.transform = `translateX(calc(0px - ${Rk}))`, Bk[1].current.style.transform = `translateX(calc(0px + ${Rk}))`, Bk[2].current.style.transform = `translateY(calc(0px - ${Rk}))`, Bk[3].current.style.transform = `translateY(calc(0px + ${Rk}))`
      }
      Ik.current && (Ik.current.style.filter = `blur(${Math.round(kk/10)}px)`)
    }

    function zk(kk) {
      let {
        custom: Rk,
        touch: jk,
        watched: Qk
      } = kk;
      const wk = (0, Yk.h)("aimingOverlay", "none"),
        Tk = "1.2vh",
        ck = "0.3vh";
      (0, rk.useEffect)((() => {
        lk && !qk && pk(lk)
      }), []);
      const yk = (0, rk.useRef)(null !== Rk),
        Uk = (0, rk.useRef)(!1);
      return (0, rk.useLayoutEffect)((() => {
        var kk;
        (qk = Qk, Rk) ? null === (kk = dk.current) || void 0 === kk || kk.call(dk, ak(Kk())): (yk.current || Qk || Uk.current) && pk(Kk());
        yk.current = null !== Rk, Uk.current = Qk
      }), [Rk, Qk]), (0, rk.useLayoutEffect)((() => () => {
        qk = !1
      }), []), (0, Lk.jsxs)(Lk.Fragment, {
        children: ["sniper" === wk && (0, Lk.jsxs)("div", {
          ref: Ik,
          className: "GunCrosshairOverlayWrapper",
          children: [(0, Lk.jsx)("div", {
            className: "GunCrosshairOverlay"
          }), (0, Lk.jsx)("div", {
            className: "GunCrosshairOverlayLine1"
          }), (0, Lk.jsx)("div", {
            className: "GunCrosshairOverlayLine2"
          }), (0, Lk.jsx)("div", {
            className: "GunCrosshairOverlayDot"
          })]
        }), (0, Lk.jsxs)("div", {
          className: "GunCrosshairWrapper",
          style: {
            opacity: "sniper" === wk ? 0 : 1
          },
          children: [Rk && (0, Lk.jsx)(Ck.c, {
            settings: Rk,
            touch: jk,
            spreadRef: dk
          }), !Rk && (0, Lk.jsxs)(Lk.Fragment, {
            children: [(0, Lk.jsx)("div", {
              className: "GunCrosshair",
              style: {
                width: Tk,
                height: ck,
                top: "49.85vh",
                left: "calc(50vw - 0.6vh)"
              },
              ref: Bk[0]
            }), (0, Lk.jsx)("div", {
              className: "GunCrosshair",
              style: {
                width: Tk,
                height: ck,
                top: "49.85vh",
                left: "calc(50vw - 0.6vh)"
              },
              ref: Bk[1]
            }), (0, Lk.jsx)("div", {
              className: "GunCrosshair",
              style: {
                width: ck,
                height: Tk,
                top: "49.4vh",
                left: "calc(50vw - 0.15vh)"
              },
              ref: Bk[2]
            }), (0, Lk.jsx)("div", {
              className: "GunCrosshair",
              style: {
                width: ck,
                height: Tk,
                top: "49.4vh",
                left: "calc(50vw - 0.15vh)"
              },
              ref: Bk[3]
            })]
          })]
        })]
      })
    }
  },
  42267: (kk, Rk, jk) => {
    function rk(kk, Rk, jk, rk) {
      return !(jk && !kk.aimable) && (!Rk || kk.gun && "head" !== rk)
    }

    function Yk(kk) {
      return Math.max(.1 * kk, 1)
    }

    function Qk(kk, Rk) {
      return !kk && Rk
    }
    jk.d(Rk, {
      d: () => Qk,
      g: () => Yk,
      j: () => rk
    })
  },
  42272: (kk, Rk, jk) => {
    jk.d(Rk, {
      b: () => Tk,
      d: () => wk
    });
    let rk = null;
    const Yk = {
        crosshairAccuracy: [],
        turnDamageIndicators: [],
        turnSoundCues: []
      },
      Qk = {
        crosshairAccuracy: kk => {
          const Rk = Yk.crosshairAccuracy.at(-1);
          Rk ? Rk.hook(kk) : rk = kk
        },
        turnDamageIndicators: kk => {
          var Rk;
          null === (Rk = Yk.turnDamageIndicators.at(-1)) || void 0 === Rk || Rk.hook(kk)
        },
        turnSoundCues: kk => {
          var Rk;
          null === (Rk = Yk.turnSoundCues.at(-1)) || void 0 === Rk || Rk.hook(kk)
        }
      };

    function wk(kk, Rk) {
      const jk = {
          hook: Rk
        },
        wk = Yk[kk];
      if (wk.push(jk), "crosshairAccuracy" === kk && null !== rk) {
        const kk = rk;
        rk = null, Qk.crosshairAccuracy(kk)
      }
      return () => {
        const kk = wk.indexOf(jk); - 1 !== kk && wk.splice(kk, 1)
      }
    }

    function Tk() {
      return Qk
    }
  },
  12726: (kk, Rk, jk) => {
    function rk(kk, Rk) {
      return 0 === kk.length ? 0 : kk[Math.min(kk.length - 1, Math.floor(Rk * kk.length))]
    }

    function Yk(kk) {
      return kk.toFixed(1)
    }
    jk.d(Rk, {
      c: () => Yk,
      d: () => rk
    })
  },
  38696: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => Yk
    });
    var rk = jk(3354);

    function Yk(kk) {
      return kk === (0, rk.g)().kN ? (0, rk.g)().yN : kk
    }
  },
  38685: (kk, Rk, jk) => {
    jk.r(Rk), jk.d(Rk, {
      soundManager: () => zk,
      soundVolumes: () => Kk
    });
    var rk = jk(13244),
      Yk = jk(933),
      Qk = jk(7872),
      wk = jk(13239),
      Tk = jk(38692),
      ck = jk(38761),
      yk = jk(38696),
      Uk = jk(484),
      Ak = jk.n(Uk),
      Ck = jk(3354),
      Ek = jk(38757),
      Gk = jk(29),
      Lk = jk(21),
      Dk = jk(38705),
      bk = jk(38711),
      Bk = jk(38715),
      Ik = jk(38724),
      dk = jk(38730),
      lk = jk(38736),
      Sk = jk(38745),
      qk = jk(38751);
    const nk = new Set(["note"]),
      Kk = {
        gunHeadshot: .96,
        bulletShellBounce: .18,
        firstPersonReload: .24,
        thirdPersonReload: .08,
        gunShot: .4
      };
    const ak = {
      stop: () => ak,
      fade: () => ak,
      rate: () => ak,
      stopsAtOnce: () => !1,
      isAlive: () => !1,
      getDurationMs: () => 0,
      getVolume: () => 0,
      getRelativeVolume: () => 0,
      setRelativeVolume: () => ak,
      setPannerAttr: () => ak,
      setPosition: () => ak,
      setMuffle: () => ak
    };
    class pk {
      constructor(kk, Rk) {
        this._howl = void 0, this._volumeMultiplier = void 0, this._loadFailed = !1, this._unloaded = !1, this._volumeMultiplier = new ck.g, this._volumeMultiplier.setMultiplierType("globalVolume", Rk), this._howl = (0, Tk.countDecodesAs)(new Qk.Howl({
          src: [...(0, rk.u)(kk).src],
          pool: 15
        }), "sound"), this._howl.once("loaderror", (() => {
          this._loadFailed = !0
        }))
      }
      play() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const Rk = this._howl.play(wk.d);
        kk && this._howl.loop(!0, Rk);
        let jk = 1;
        (0, wk.f)(this._howl, this._volumeMultiplier.getTotalMultipliedVal(), Rk);
        const rk = {
          stop: () => {
            var kk;
            return null === (kk = this.liveHowl()) || void 0 === kk || kk.stop(Rk), rk
          },
          fade: (kk, jk, Yk) => {
            var Qk;
            return null === (Qk = this.liveHowl()) || void 0 === Qk || Qk.fade(kk, jk, Yk, Rk), rk
          },
          rate: kk => {
            var jk;
            return null === (jk = this.liveHowl()) || void 0 === jk || jk.rate(kk, Rk), rk
          },
          stopsAtOnce: () => this._howl.playing(Rk) && !this._howl._playLock,
          isAlive: () => {
            const kk = this._howl._soundById(Rk);
            return !this._loadFailed && !!kk && !kk._ended
          },
          getDurationMs: () => this._howl._soundById(Rk) ? 1e3 * this._howl.duration(Rk) / this._howl.rate(Rk) : 0,
          getVolume: () => jk * this._volumeMultiplier.getTotalMultipliedVal(),
          getRelativeVolume: () => jk,
          setRelativeVolume: kk => {
            if (kk > 1) throw new Error("Volume should be <= 1");
            jk = Lk.c.get("soundOnFromAd") ? kk : 0;
            const Yk = this.liveHowl();
            return Yk && (0, wk.f)(Yk, Math.min(1, jk * this._volumeMultiplier.getTotalMultipliedVal()), Rk), rk
          },
          setPannerAttr: kk => {
            let {
              coneInnerAngle: jk,
              coneOuterAngle: Yk = 360,
              coneOuterGain: Qk,
              distanceModel: wk,
              maxDistance: Tk,
              panningModel: ck,
              refDistance: yk,
              rolloffFactor: Uk
            } = kk;
            return this._setPannerAttr({
              id: Rk,
              coneInnerAngle: jk,
              coneOuterAngle: Yk,
              coneOuterGain: Qk,
              distanceModel: wk,
              maxDistance: Tk,
              panningModel: ck,
              refDistance: yk,
              rolloffFactor: Uk
            }), rk
          },
          setPosition: kk => {
            var jk;
            return null === (jk = this.liveHowl()) || void 0 === jk || jk.pos(kk[2], kk[1], kk[0], Rk), rk
          },
          setMuffle: kk => {
            const jk = this.liveHowl();
            return jk && (0, qk.d)(jk, Rk, kk), rk
          }
        };
        return rk
      }
      liveHowl() {
        return this._unloaded ? null : this._howl
      }
      loaded() {
        return "loaded" === this._howl.state()
      }
      unloadOnceIdle() {
        (0, wk.i)(this._howl, (() => {
          this._unloaded = !0
        }))
      }
      setGlobalVolume(kk) {
        this._volumeMultiplier.setMultiplierType("globalVolume", kk), this._howl.volume(kk)
      }
      _setPannerAttr(kk) {
        let {
          id: Rk,
          coneInnerAngle: jk = 360,
          coneOuterAngle: rk = 360,
          coneOuterGain: Yk = 0,
          distanceModel: Qk = "inverse",
          maxDistance: wk = 1e3,
          panningModel: Tk = "HRTF",
          refDistance: ck = Ek.g,
          rolloffFactor: yk = 1
        } = kk;
        const Uk = this.liveHowl();
        if (null === Uk) return;
        Uk.pannerAttr({
          coneOuterAngle: rk
        }, Rk);
        const Ak = {
          coneInnerAngle: jk,
          coneOuterAngle: rk,
          coneOuterGain: Yk,
          distanceModel: Qk,
          maxDistance: wk,
          panningModel: Tk,
          refDistance: ck,
          rolloffFactor: yk
        };
        Uk.pannerAttr(Ak, Rk)
      }
    }
    const zk = new class {
      constructor() {
        this.stereoSounds = {}, this.spatialSounds = {}, this.spatialVoices = new Dk.b, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, Gk.l.subscribe("appManagerUpdated|soundVolume", (kk => {
          const Rk = Object.values(this.stereoSounds).concat(Object.values(this.spatialSounds));
          for (const jk of Rk) jk.setGlobalVolume(kk)
        }))
      }
      play(kk, Rk) {
        var jk;
        let Qk, wk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null === (jk = (0, Ck.g)()) || void 0 === jk ? void 0 : jk.yN,
          Tk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Ek.d,
          ck = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Ek.g,
          Uk = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        var Gk;
        (0, Ck.g)() ? Qk = !!Array.isArray(wk) || (0, yk.e)(wk) !== (null === (Gk = (0, Ck.g)()) || void 0 === Gk ? void 0 : Gk.yN): Qk = !1;
        const Lk = (0, rk.l)(kk),
          bk = this.loadSound(Qk ? this.spatialSounds : this.stereoSounds, kk);
        if (!Qk) {
          const kk = bk.play(Uk);
          return kk.setRelativeVolume(Rk), kk
        }
        const Bk = (0, Ck.g)(),
          Ik = Array.isArray(wk) ? wk : Bk.jH.kS(wk),
          dk = Bk.jH.kS(Bk.yN);
        if (!Ik || Ak().sqrDist(Ik, dk) > Tk * Tk) return ak;
        let lk;
        if (!Uk) {
          if (!this.spatialVoices.admit({
              group: nk.has(Lk) ? null : (0, Dk.d)(kk),
              loudness: (0, Dk.c)(Rk, Ak().MT(Ik, dk), ck),
              startMs: performance.now(),
              getDurationMs: () => {
                var kk, Rk;
                return null !== (kk = null === (Rk = lk) || void 0 === Rk ? void 0 : Rk.getDurationMs()) && void 0 !== kk ? kk : 0
              },
              isAlive: () => {
                var kk, Rk;
                return null !== (kk = null === (Rk = lk) || void 0 === Rk ? void 0 : Rk.isAlive()) && void 0 !== kk && kk
              },
              canStop: () => {
                var kk, Rk;
                return null !== (kk = null === (Rk = lk) || void 0 === Rk ? void 0 : Rk.stopsAtOnce()) && void 0 !== kk && kk
              },
              stop: () => {
                var kk;
                null === (kk = lk) || void 0 === kk || kk.stop()
              }
            })) return ak
        }
        return lk = bk.play(Uk), lk.setRelativeVolume(Rk), lk.setPannerAttr({
          refDistance: ck
        }), lk.setPosition([Ik[0], Ik[1] + Yk.e.yE * Yk.e.playerEyeToHeightRatio, Ik[2]]), !Uk && (0, Sk.h)() && (0, Sk.d)(Lk, kk, Ik[0] - dk[0], Ik[2] - dk[2]), lk
      }
      preload(kk) {
        const Rk = (0, rk.p)(kk) ? [kk] : (0, rk.x)(kk);
        if (0 === Rk.length) throw new Error(`Invalid sound name ${kk} (no sound has it or starts with it)`);
        for (const jk of Rk) this.loadSound(this.stereoSounds, jk)
      }
      preloadAtIdle(kk) {
        let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ik.f;
        const jk = kk.filter((kk => !this.idlePreloads.has(kk)));
        for (const Yk of jk) this.idlePreloads.add(Yk);
        const rk = this.idlePreloadGeneration;
        (0, Bk.e)(jk, {
          ...Rk,
          ij: () => rk !== this.idlePreloadGeneration,
          fetchFile: kk => {
            this.idlePreloads.delete(kk);
            try {
              return this.preload(kk), Promise.resolve()
            } catch (Rk) {
              return Promise.reject(Rk)
            }
          }
        })
      }
      loadSound(kk, Rk) {
        const jk = kk[Rk];
        if (jk) return jk;
        const Yk = this.makeSound(kk, Rk);
        for (const wk of null !== (Qk = (0, rk.r)(Rk)) && void 0 !== Qk ? Qk : []) {
          var Qk;
          kk[wk] || this.makeSound(kk, wk)
        }
        return Yk
      }
      makeSound(kk, Rk) {
        (0, dk.b)(Rk);
        const jk = new pk(Rk, Lk.c.get("soundVolume"));
        return kk[Rk] = jk, jk
      }
      freeSoundsAfterGame() {
        (0, lk.e)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
      }
      freeSounds() {
        for (const kk of [this.stereoSounds, this.spatialSounds])
          for (const [Rk, jk] of Object.entries(kk)) !bk.e.has((0, rk.l)(Rk)) && jk.loaded() && (jk.unloadOnceIdle(), delete kk[Rk])
      }
    }
  },
  42365: (kk, Rk, jk) => {
    function rk(kk, Rk) {
      var jk, rk, Yk, Qk, wk, Tk, ck, yk;
      return kk.name === Rk.name && ((null === (jk = kk.attributes) || void 0 === jk || null === (rk = jk.customAttributes) || void 0 === rk ? void 0 : rk.stackKey) === (null === (Yk = Rk.attributes) || void 0 === Yk || null === (Qk = Yk.customAttributes) || void 0 === Qk ? void 0 : Qk.stackKey) && (!0 !== (null === (wk = kk.attributes) || void 0 === wk || null === (Tk = wk.customAttributes) || void 0 === Tk ? void 0 : Tk.unstackable) && !0 !== (null === (ck = Rk.attributes) || void 0 === ck || null === (yk = ck.customAttributes) || void 0 === yk ? void 0 : yk.unstackable)))
    }
    jk.d(Rk, {
      c: () => rk
    })
  },
  42545: (kk, Rk, jk) => {
    function rk(kk) {
      return kk.includes("Leaf Bed")
    }

    function Yk(kk) {
      return / Bed(?: Head)?(?:\||$)/.test(kk) && !rk(kk)
    }

    function Qk(kk) {
      return kk.includes(" Strongbed")
    }

    function wk(kk) {
      return rk(kk) || Yk(kk) || Qk(kk)
    }
    jk.d(Rk, {
      e: () => wk,
      i: () => rk,
      k: () => Qk,
      n: () => Yk
    })
  },
  42539: (kk, Rk, jk) => {
    jk.d(Rk, {
      b: () => Tk
    });
    var rk = jk(42545),
      Yk = jk(9674);
    let Qk = null;

    function wk() {
      if (null !== Qk) return Qk;
      const kk = [],
        Rk = [],
        jk = [],
        wk = [];
      for (const Qk of Object.keys(Yk.l))(0, rk.i)(Qk) ? kk.push(Qk) : (0, rk.n)(Qk) && Rk.push(Qk), (0, rk.k)(Qk) && jk.push(Qk), (Qk.includes(" Bed Head") || Qk.includes(" Strongbed Head")) && wk.push(Qk);
      return Qk = {
        leafBeds: kk,
        woolBeds: Rk,
        strongBeds: jk,
        beds: [...kk, ...Rk, ...jk],
        bedHeads: wk
      }, Qk
    }
    const Tk = {
      get leafBeds() {
        return wk().leafBeds
      },
      get woolBeds() {
        return wk().woolBeds
      },
      get strongBeds() {
        return wk().strongBeds
      },
      get beds() {
        return wk().beds
      },
      get bedHeads() {
        return wk().bedHeads
      },
      blockRemoveActionRoots: ["Chest", "Loot Chest", "Iron Chest", "Mailbox", "Bookshelf", "Empty Bookshelf"]
    }
  },
  9500: (kk, Rk, jk) => {
    jk.d(Rk, {
      b: () => wk,
      d: () => Yk,
      f: () => ck,
      j: () => Qk,
      m: () => yk,
      p: () => rk,
      s: () => Tk
    });
    let rk = function(kk) {
        return kk[kk.DEFAULT = 0] = "DEFAULT", kk[kk.BOAT = 1] = "BOAT", kk[kk.GLIDER = 2] = "GLIDER", kk[kk.BALLOON = 3] = "BALLOON", kk[kk.SLEEPING = 4] = "SLEEPING", kk[kk.RIDING_MOB = 5] = "RIDING_MOB", kk[kk.CAR = 6] = "CAR", kk[kk.HOVERCRAFT = 7] = "HOVERCRAFT", kk
      }({}),
      Yk = function(kk) {
        return kk[kk.WOOD = 0] = "WOOD", kk[kk.OBSIDIAN = 1] = "OBSIDIAN", kk[kk.SPEED = 2] = "SPEED", kk
      }({}),
      Qk = function(kk) {
        return kk[kk.WOOD = 0] = "WOOD", kk[kk.IRON = 1] = "IRON", kk[kk.GOLD = 2] = "GOLD", kk[kk.DIAMOND = 3] = "DIAMOND", kk
      }({}),
      wk = function(kk) {
        return kk[kk.YELLOW = 0] = "YELLOW", kk[kk.WHITE = 1] = "WHITE", kk[kk.RED = 2] = "RED", kk[kk.PURPLE = 3] = "PURPLE", kk[kk.PINK = 4] = "PINK", kk[kk.ORANGE = 5] = "ORANGE", kk[kk.MAGENTA = 6] = "MAGENTA", kk[kk.LIME = 7] = "LIME", kk[kk.LIGHT_GRAY = 8] = "LIGHT_GRAY", kk[kk.LIGHT_BLUE = 9] = "LIGHT_BLUE", kk[kk.GREEN = 10] = "GREEN", kk[kk.GRAY = 11] = "GRAY", kk[kk.CYAN = 12] = "CYAN", kk[kk.BROWN = 13] = "BROWN", kk[kk.BLUE = 14] = "BLUE", kk[kk.BLACK = 15] = "BLACK", kk
      }({}),
      Tk = function(kk) {
        return kk[kk.ROTATION_1 = 0] = "ROTATION_1", kk[kk.ROTATION_2 = 1] = "ROTATION_2", kk[kk.ROTATION_3 = 2] = "ROTATION_3", kk[kk.ROTATION_4 = 3] = "ROTATION_4", kk
      }({}),
      ck = function(kk) {
        return kk[kk.KART = 0] = "KART", kk[kk.OFF_ROADER = 1] = "OFF_ROADER", kk[kk.CAR = 2] = "CAR", kk[kk.GOLD_MINING_DRILL = 3] = "GOLD_MINING_DRILL", kk[kk.ARMORED_CAR = 4] = "ARMORED_CAR", kk[kk.IRON_MINING_DRILL = 5] = "IRON_MINING_DRILL", kk[kk.DIAMOND_MINING_DRILL = 6] = "DIAMOND_MINING_DRILL", kk[kk.MOONSTONE_MINING_DRILL = 7] = "MOONSTONE_MINING_DRILL", kk
      }({});
    rk.DEFAULT, rk.BOAT, Yk.SPEED, rk.GLIDER, Qk.DIAMOND, rk.BALLOON, wk.BLACK, rk.SLEEPING, Tk.ROTATION_4, rk.RIDING_MOB, rk.CAR, ck.MOONSTONE_MINING_DRILL, rk.HOVERCRAFT;
    let yk = function(kk) {
      return kk[kk.NORMAL = 0] = "NORMAL", kk[kk.GLIDING = 1] = "GLIDING", kk[kk.FLOATING = 2] = "FLOATING", kk
    }({})
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);