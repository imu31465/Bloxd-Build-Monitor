export const id = 129;
export const ids = [127, 129];
export const modules = {
  37639: (pp, op, gp) => {
    gp.r(op), gp.d(op, {
      countDecodesAs: () => lp,
      decodedAudio: () => bp
    });
    var Zp = gp(5824),
      Tp = gp(7501);
    const zp = Tp.Howler,
      Op = new Map;
    let Dp = 0;
    const ap = {
        song: 0,
        sound: 0
      },
      Bp = new WeakMap,
      Ip = new WeakSet;

    function lp(pp, op) {
      return Bp.set(pp, op), pp
    }

    function bp() {
      return {
        bytes: Dp,
        songsDecoded: ap.song,
        soundsDecoded: ap.sound
      }
    }

    function jp(pp) {
      if (Ip.has(pp)) return;
      Ip.add(pp);
      const op = 1 === pp.decodeAudioData.length,
        gp = pp.decodeAudioData.bind(pp);
      pp.decodeAudioData = (pp, Zp, Tp) => {
        const Ip = pp => {
          const op = zp._howls.filter((pp => "loaded" !== pp._state));
          try {
            null === Zp || void 0 === Zp || Zp(pp)
          } finally {
            const gp = op.find((pp => "loaded" === pp._state));
            void 0 !== gp && "string" === typeof gp._src && function(pp, op, gp) {
              var Zp;
              Dp += gp - (null !== (Zp = Op.get(op)) && void 0 !== Zp ? Zp : 0), Op.set(op, gp);
              const Tp = Bp.get(pp);
              void 0 !== Tp && ap[Tp]++
            }(gp, gp._src, pp.length * pp.numberOfChannels * Float32Array.BYTES_PER_ELEMENT)
          }
          return pp
        };
        if (!op) return gp(pp, Ip, Tp);
        const lp = gp(pp).then(Ip);
        return lp.catch((pp => {
          null === Tp || void 0 === Tp || Tp(pp)
        })), lp
      }
    }(0, Zp.d)(bp);
    const qp = Tp.Howl.prototype,
      Cp = qp.init;
    qp.init = function(pp) {
      return Tp.Howler.volume(), zp.ctx && jp(zp.ctx), Cp.call(this, pp)
    };
    const ip = qp.unload;
    qp.unload = function() {
      const pp = this._src,
        op = ip.call(this);
      if ("string" !== typeof pp) return op;
      const gp = Op.get(pp);
      return void 0 !== gp && function(pp) {
        return !zp._howls.some((op => op._src === pp || "string" === typeof op._src && pp.indexOf(op._src) >= 0))
      }(pp) && (Op.delete(pp), Dp -= gp), op
    }
  },
  7501: (pp, op, gp) => {
    gp.r(op), gp.d(op, {
      Howl: () => Tp.Howl,
      Howler: () => Tp.Howler,
      howlerOutput: () => ap,
      howlerResumed: () => Rp,
      musicOutput: () => Vp,
      readyAudioContext: () => Ap,
      resumeHowler: () => Sp,
      whenAudioOutput: () => ip
    });
    var Zp, Tp = gp(7509),
      zp = gp(6194),
      Op = gp(6865);
    const Dp = Tp.Howler,
      ap = Dp;

    function Bp() {
      var pp, op;
      if (Dp.ctx || !Dp.usingWebAudio || "undefined" === typeof AudioContext || !(0, Op.m)()) return;
      const gp = navigator.audioSession;
      let Zp;
      "auto" === (null === gp || void 0 === gp ? void 0 : gp.type) && (gp.type = "ambient");
      try {
        Zp = new AudioContext({
          sampleRate: 44100
        })
      } catch {
        return
      }
      const Tp = Zp.createGain();
      Tp.gain.setValueAtTime(Dp._muted ? 0 : null !== (pp = Dp._volume) && void 0 !== pp ? pp : 1, Zp.currentTime), Tp.connect(Zp.destination), Dp.ctx = Zp, Dp.masterGain = Tp, null === (op = Dp._setup) || void 0 === op || op.call(Dp)
    }
    Dp._mobileUnloaded = !0;
    const Ip = Dp.volume.bind(Tp.Howler);
    Dp.volume = function() {
      return Bp(), Ip(...arguments)
    };
    const lp = Dp.mute.bind(Tp.Howler);
    Dp.mute = pp => (Bp(), lp(pp));
    const bp = Tp.Howl.prototype,
      jp = bp.init;
    bp.init = function(pp) {
      return Bp(), jp.call(this, pp)
    };
    let qp = [];
    const Cp = Dp._setup;

    function ip(pp) {
      Dp.ctx && Dp.masterGain ? pp() : qp.push(pp)
    }

    function Up() {
      for (; Dp._html5AudioPool.length < Dp.html5PoolSize;) {
        const pp = new Audio;
        pp._unlocked = !0, Dp._releaseHtml5Audio(pp)
      }
      for (const op of Dp._howls)
        if (!op._webAudio)
          for (const gp of op._getSoundIds()) {
            var pp;
            const Zp = null === (pp = op._soundById(gp)) || void 0 === pp ? void 0 : pp._node;
            Zp && !Zp._unlocked && (Zp._unlocked = !0, Zp.load())
          }
    }
    Dp._setup = function() {
      if (null === Cp || void 0 === Cp || Cp.call(this), Dp.ctx && Dp.masterGain && qp.length > 0) {
        const op = qp;
        qp = [];
        for (const gp of op) try {
          gp()
        } catch (pp) {
          console.error("Audio output waiter failed", pp)
        }
      }
    }, (0, Op.m)() && (Dp._unlockAudio = () => {
      const pp = Dp.ctx;
      if (Dp._audioUnlocked || !pp) return;
      Dp.autoUnlock = !1;
      const op = pp.createBuffer(1, 1, 22050);
      Dp._scratchBuffer = op;
      const gp = new AbortController;
      let Zp = "afterPaint";
      const Tp = () => {
          var Zp;
          if (Dp._audioUnlocked) return;
          null === (Zp = Dp._autoResume) || void 0 === Zp || Zp.call(Dp);
          const Tp = pp.createBufferSource();
          Tp.buffer = op, Tp.connect(pp.destination), Tp.start(0), pp.resume().catch((() => {})), Tp.onended = () => {
            Tp.disconnect(0), Dp._audioUnlocked = !0, gp.abort();
            for (const pp of Dp._howls) pp._emit("unlock")
          }
        },
        ap = () => {
          Up(), Tp()
        },
        Bp = op => {
          if (Up(), "inTap" === Zp) {
            if ("running" === pp.state) return;
            console.warn("A click's resume after its frame left Howler's context suspended, so this click resumes it"), Tp()
          } else "afterPaint" === Zp && (Zp = "queued", (0, zp.c)(op.timeStamp, (() => {
            Zp = "inTap", Tp()
          })))
        };
      for (const zp of ["touchstart", "touchend"]) document.addEventListener(zp, ap, {
        capture: !0,
        signal: gp.signal
      });
      for (const zp of Op.c) document.addEventListener(zp, Bp, {
        capture: !0,
        signal: gp.signal
      })
    });
    let rp = 0;
    const dp = null === (Zp = Dp._autoSuspend) || void 0 === Zp ? void 0 : Zp.bind(Tp.Howler);

    function Vp() {
      Ap();
      const {
        ctx: pp,
        masterGain: op
      } = Dp;
      return pp && op ? {
        ctx: pp,
        destination: op,
        holdAwake: pp => {
          var op, gp;
          (rp += pp ? 1 : -1, pp) ? null === (op = Dp._autoResume) || void 0 === op || op.call(Dp): null === (gp = Dp._autoSuspend) || void 0 === gp || gp.call(Dp)
        },
        sleep: () => {
          var op;
          if (rp > 0 || "suspending" === Dp.state || "running" !== pp.state) return;
          vp(), null === (op = Dp._autoSuspend) || void 0 === op || op.call(Dp);
          const gp = Dp._suspendTimer;
          if (null === gp || void 0 === gp) return;
          clearTimeout(gp), Dp._suspendTimer = null, Dp.state = "suspending";
          const Zp = () => {
            var pp, op;
            (Dp.state = "suspended", Dp._resumeAfterSuspend) && (delete Dp._resumeAfterSuspend, null === (pp = Dp._autoResume) || void 0 === pp || pp.call(Dp), null === (op = Dp._autoSuspend) || void 0 === op || op.call(Dp))
          };
          pp.suspend().then(Zp, Zp)
        },
        wake: Sp
      } : null
    }

    function vp() {
      Dp._suspendTimer && (clearTimeout(Dp._suspendTimer), Dp._suspendTimer = null)
    }

    function Sp() {
      const pp = Dp.ctx;
      if (pp && "running" !== pp.state) {
        if ("suspending" === Dp.state) return Dp._resumeAfterSuspend = !0, void pp.resume().catch((() => {}));
        vp(), pp.resume().then(Fp, (() => {}))
      }
    }

    function Rp() {
      "suspending" !== Dp.state ? Fp() : Dp._resumeAfterSuspend = !0
    }

    function Fp() {
      var pp;
      Dp.state = "running";
      for (const op of Dp._howls) op._emit("resume");
      null === (pp = Dp._autoSuspend) || void 0 === pp || pp.call(Dp)
    }

    function Ap() {
      var pp;
      (Dp.volume(), Dp.ctx && Dp.autoUnlock) && (null === (pp = Dp._unlockAudio) || void 0 === pp || pp.call(Dp))
    }
    dp && (Dp._autoSuspend = () => rp > 0 ? Tp.Howler : dp()), Promise.all([gp.e(241), gp.e(240)]).then((() => gp(12314))).catch((pp => {
      console.error("Button click sound failed to load", pp)
    }))
  }
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);