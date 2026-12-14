export const id = 255;
export const ids = [255];
export const modules = {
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
  }
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);