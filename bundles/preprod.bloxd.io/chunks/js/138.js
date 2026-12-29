export const id = 138;
export const ids = [134, 138];
export const modules = {
  42877: (kk, ek, Ck) => {
    Ck.r(ek), Ck.d(ek, {
      recoverAudio: () => ik
    });
    var Xk = Ck(1175),
      Sk = Ck(8679),
      Tk = Ck(7909);
    let wk = null;

    function ik(kk) {
      var ek;
      const Ck = Sk.howlerOutput.ctx;
      if (!Ck) return;
      if (null === (ek = wk) || void 0 === ek || ek.abort(), wk = null, "hidden" !== document.visibilityState && ("running" === Ck.state ? (0, Sk.howlerResumed)() : (0, Sk.resumeHowler)(), kk()), "running" === Ck.state) return;
      const ik = new AbortController;
      wk = ik;
      const Gk = kk => {
        "running" !== Ck.state ? (0, Xk.e)(kk.timeStamp, Sk.resumeHowler) : ik.abort()
      };
      for (const Xk of Tk.e) document.addEventListener(Xk, Gk, {
        capture: !0,
        signal: ik.signal
      });
      Ck.addEventListener("statechange", (() => {
        "running" === Ck.state && ik.abort()
      }), {
        signal: ik.signal
      })
    }
  },
  8679: (kk, ek, Ck) => {
    Ck.r(ek), Ck.d(ek, {
      Howl: () => Sk.Howl,
      Howler: () => Sk.Howler,
      howlerOutput: () => Gk,
      howlerResumed: () => lk,
      musicOutput: () => yk,
      readyAudioContext: () => nk,
      resumeHowler: () => Rk,
      whenAudioOutput: () => Pk
    });
    var Xk, Sk = Ck(8684),
      Tk = Ck(1175),
      wk = Ck(7909);
    const ik = Sk.Howler,
      Gk = ik;

    function Vk() {
      var kk, ek;
      if (ik.ctx || !ik.usingWebAudio || "undefined" === typeof AudioContext || !(0, wk.h)()) return;
      const Ck = navigator.audioSession;
      let Xk;
      "auto" === (null === Ck || void 0 === Ck ? void 0 : Ck.type) && (Ck.type = "ambient");
      try {
        Xk = new AudioContext({
          sampleRate: 44100
        })
      } catch {
        return
      }
      const Sk = Xk.createGain();
      Sk.gain.setValueAtTime(ik._muted ? 0 : null !== (kk = ik._volume) && void 0 !== kk ? kk : 1, Xk.currentTime), Sk.connect(Xk.destination), ik.ctx = Xk, ik.masterGain = Sk, null === (ek = ik._setup) || void 0 === ek || ek.call(ik)
    }
    ik._mobileUnloaded = !0;
    const Yk = ik.volume.bind(Sk.Howler);
    ik.volume = function() {
      return Vk(), Yk(...arguments)
    };
    const dk = ik.mute.bind(Sk.Howler);
    ik.mute = kk => (Vk(), dk(kk));
    const uk = Sk.Howl.prototype,
      Kk = uk.init;
    uk.init = function(kk) {
      return Vk(), Kk.call(this, kk)
    };
    let Qk = [];
    const Jk = ik._setup;

    function Pk(kk) {
      ik.ctx && ik.masterGain ? kk() : Qk.push(kk)
    }

    function xk() {
      for (; ik._html5AudioPool.length < ik.html5PoolSize;) {
        const kk = new Audio;
        kk._unlocked = !0, ik._releaseHtml5Audio(kk)
      }
      for (const ek of ik._howls)
        if (!ek._webAudio)
          for (const Ck of ek._getSoundIds()) {
            var kk;
            const Xk = null === (kk = ek._soundById(Ck)) || void 0 === kk ? void 0 : kk._node;
            Xk && !Xk._unlocked && (Xk._unlocked = !0, Xk.load())
          }
    }
    ik._setup = function() {
      if (null === Jk || void 0 === Jk || Jk.call(this), ik.ctx && ik.masterGain && Qk.length > 0) {
        const ek = Qk;
        Qk = [];
        for (const Ck of ek) try {
          Ck()
        } catch (kk) {
          console.error("Audio output waiter failed", kk)
        }
      }
    }, (0, wk.h)() && (ik._unlockAudio = () => {
      const kk = ik.ctx;
      if (ik._audioUnlocked || !kk) return;
      ik.autoUnlock = !1;
      const ek = kk.createBuffer(1, 1, 22050);
      ik._scratchBuffer = ek;
      const Ck = new AbortController;
      let Xk = "afterPaint";
      const Sk = () => {
          var Xk;
          if (ik._audioUnlocked) return;
          null === (Xk = ik._autoResume) || void 0 === Xk || Xk.call(ik);
          const Sk = kk.createBufferSource();
          Sk.buffer = ek, Sk.connect(kk.destination), Sk.start(0), kk.resume().catch((() => {})), Sk.onended = () => {
            Sk.disconnect(0), ik._audioUnlocked = !0, Ck.abort();
            for (const kk of ik._howls) kk._emit("unlock")
          }
        },
        Gk = () => {
          xk(), Sk()
        },
        Vk = ek => {
          if (xk(), "inTap" === Xk) {
            if ("running" === kk.state) return;
            console.warn("A click's resume after its frame left Howler's context suspended, so this click resumes it"), Sk()
          } else "afterPaint" === Xk && (Xk = "queued", (0, Tk.e)(ek.timeStamp, (() => {
            Xk = "inTap", Sk()
          })))
        };
      for (const Tk of ["touchstart", "touchend"]) document.addEventListener(Tk, Gk, {
        capture: !0,
        signal: Ck.signal
      });
      for (const Tk of wk.d) document.addEventListener(Tk, Vk, {
        capture: !0,
        signal: Ck.signal
      })
    });
    let ck = 0;
    const Ak = null === (Xk = ik._autoSuspend) || void 0 === Xk ? void 0 : Xk.bind(Sk.Howler);

    function yk() {
      nk();
      const {
        ctx: kk,
        masterGain: ek
      } = ik;
      return kk && ek ? {
        ctx: kk,
        destination: ek,
        holdAwake: kk => {
          var ek, Ck;
          (ck += kk ? 1 : -1, kk) ? null === (ek = ik._autoResume) || void 0 === ek || ek.call(ik): null === (Ck = ik._autoSuspend) || void 0 === Ck || Ck.call(ik)
        },
        sleep: () => {
          var ek;
          if (ck > 0 || "suspending" === ik.state || "running" !== kk.state) return;
          Uk(), null === (ek = ik._autoSuspend) || void 0 === ek || ek.call(ik);
          const Ck = ik._suspendTimer;
          if (null === Ck || void 0 === Ck) return;
          clearTimeout(Ck), ik._suspendTimer = null, ik.state = "suspending";
          const Xk = () => {
            var kk, ek;
            (ik.state = "suspended", ik._resumeAfterSuspend) && (delete ik._resumeAfterSuspend, null === (kk = ik._autoResume) || void 0 === kk || kk.call(ik), null === (ek = ik._autoSuspend) || void 0 === ek || ek.call(ik))
          };
          kk.suspend().then(Xk, Xk)
        },
        wake: Rk
      } : null
    }

    function Uk() {
      ik._suspendTimer && (clearTimeout(ik._suspendTimer), ik._suspendTimer = null)
    }

    function Rk() {
      const kk = ik.ctx;
      if (kk && "running" !== kk.state) {
        if ("suspending" === ik.state) return ik._resumeAfterSuspend = !0, void kk.resume().catch((() => {}));
        Uk(), kk.resume().then(pk, (() => {}))
      }
    }

    function lk() {
      "suspending" !== ik.state ? pk() : ik._resumeAfterSuspend = !0
    }

    function pk() {
      var kk;
      ik.state = "running";
      for (const ek of ik._howls) ek._emit("resume");
      null === (kk = ik._autoSuspend) || void 0 === kk || kk.call(ik)
    }

    function nk() {
      var kk;
      (ik.volume(), ik.ctx && ik.autoUnlock) && (null === (kk = ik._unlockAudio) || void 0 === kk || kk.call(ik))
    }
    Ak && (ik._autoSuspend = () => ck > 0 ? Sk.Howler : Ak()), Promise.all([Ck.e(265), Ck.e(264)]).then((() => Ck(14263))).catch((kk => {
      console.error("Button click sound failed to load", kk)
    }))
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);