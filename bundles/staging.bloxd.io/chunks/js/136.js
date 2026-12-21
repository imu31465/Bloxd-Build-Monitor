export const id = 136;
export const ids = [134, 136];
export const modules = {
  38692: (kk, Rk, jk) => {
    jk.r(Rk), jk.d(Rk, {
      countDecodesAs: () => Ak,
      decodedAudio: () => Ck
    });
    var rk = jk(6012),
      Yk = jk(7872);
    const Qk = Yk.Howler,
      wk = new Map;
    let Tk = 0;
    const ck = {
        song: 0,
        sound: 0
      },
      yk = new WeakMap,
      Uk = new WeakSet;

    function Ak(kk, Rk) {
      return yk.set(kk, Rk), kk
    }

    function Ck() {
      return {
        bytes: Tk,
        songsDecoded: ck.song,
        soundsDecoded: ck.sound
      }
    }

    function Ek(kk) {
      if (Uk.has(kk)) return;
      Uk.add(kk);
      const Rk = 1 === kk.decodeAudioData.length,
        jk = kk.decodeAudioData.bind(kk);
      kk.decodeAudioData = (kk, rk, Yk) => {
        const Uk = kk => {
          const Rk = Qk._howls.filter((kk => "loaded" !== kk._state));
          try {
            null === rk || void 0 === rk || rk(kk)
          } finally {
            const jk = Rk.find((kk => "loaded" === kk._state));
            void 0 !== jk && "string" === typeof jk._src && function(kk, Rk, jk) {
              var rk;
              Tk += jk - (null !== (rk = wk.get(Rk)) && void 0 !== rk ? rk : 0), wk.set(Rk, jk);
              const Yk = yk.get(kk);
              void 0 !== Yk && ck[Yk]++
            }(jk, jk._src, kk.length * kk.numberOfChannels * Float32Array.BYTES_PER_ELEMENT)
          }
          return kk
        };
        if (!Rk) return jk(kk, Uk, Yk);
        const Ak = jk(kk).then(Uk);
        return Ak.catch((kk => {
          null === Yk || void 0 === Yk || Yk(kk)
        })), Ak
      }
    }(0, rk.d)(Ck);
    const Gk = Yk.Howl.prototype,
      Lk = Gk.init;
    Gk.init = function(kk) {
      return Yk.Howler.volume(), Qk.ctx && Ek(Qk.ctx), Lk.call(this, kk)
    };
    const Dk = Gk.unload;
    Gk.unload = function() {
      const kk = this._src,
        Rk = Dk.call(this);
      if ("string" !== typeof kk) return Rk;
      const jk = wk.get(kk);
      return void 0 !== jk && function(kk) {
        return !Qk._howls.some((Rk => Rk._src === kk || "string" === typeof Rk._src && kk.indexOf(Rk._src) >= 0))
      }(kk) && (wk.delete(kk), Tk -= jk), Rk
    }
  },
  7872: (kk, Rk, jk) => {
    jk.r(Rk), jk.d(Rk, {
      Howl: () => Yk.Howl,
      Howler: () => Yk.Howler,
      howlerOutput: () => ck,
      howlerResumed: () => qk,
      musicOutput: () => dk,
      readyAudioContext: () => Kk,
      resumeHowler: () => Sk,
      whenAudioOutput: () => Dk
    });
    var rk, Yk = jk(7877),
      Qk = jk(2177),
      wk = jk(7252);
    const Tk = Yk.Howler,
      ck = Tk;

    function yk() {
      var kk, Rk;
      if (Tk.ctx || !Tk.usingWebAudio || "undefined" === typeof AudioContext || !(0, wk.m)()) return;
      const jk = navigator.audioSession;
      let rk;
      "auto" === (null === jk || void 0 === jk ? void 0 : jk.type) && (jk.type = "ambient");
      try {
        rk = new AudioContext({
          sampleRate: 44100
        })
      } catch {
        return
      }
      const Yk = rk.createGain();
      Yk.gain.setValueAtTime(Tk._muted ? 0 : null !== (kk = Tk._volume) && void 0 !== kk ? kk : 1, rk.currentTime), Yk.connect(rk.destination), Tk.ctx = rk, Tk.masterGain = Yk, null === (Rk = Tk._setup) || void 0 === Rk || Rk.call(Tk)
    }
    Tk._mobileUnloaded = !0;
    const Uk = Tk.volume.bind(Yk.Howler);
    Tk.volume = function() {
      return yk(), Uk(...arguments)
    };
    const Ak = Tk.mute.bind(Yk.Howler);
    Tk.mute = kk => (yk(), Ak(kk));
    const Ck = Yk.Howl.prototype,
      Ek = Ck.init;
    Ck.init = function(kk) {
      return yk(), Ek.call(this, kk)
    };
    let Gk = [];
    const Lk = Tk._setup;

    function Dk(kk) {
      Tk.ctx && Tk.masterGain ? kk() : Gk.push(kk)
    }

    function bk() {
      for (; Tk._html5AudioPool.length < Tk.html5PoolSize;) {
        const kk = new Audio;
        kk._unlocked = !0, Tk._releaseHtml5Audio(kk)
      }
      for (const Rk of Tk._howls)
        if (!Rk._webAudio)
          for (const jk of Rk._getSoundIds()) {
            var kk;
            const rk = null === (kk = Rk._soundById(jk)) || void 0 === kk ? void 0 : kk._node;
            rk && !rk._unlocked && (rk._unlocked = !0, rk.load())
          }
    }
    Tk._setup = function() {
      if (null === Lk || void 0 === Lk || Lk.call(this), Tk.ctx && Tk.masterGain && Gk.length > 0) {
        const Rk = Gk;
        Gk = [];
        for (const jk of Rk) try {
          jk()
        } catch (kk) {
          console.error("Audio output waiter failed", kk)
        }
      }
    }, (0, wk.m)() && (Tk._unlockAudio = () => {
      const kk = Tk.ctx;
      if (Tk._audioUnlocked || !kk) return;
      Tk.autoUnlock = !1;
      const Rk = kk.createBuffer(1, 1, 22050);
      Tk._scratchBuffer = Rk;
      const jk = new AbortController;
      let rk = "afterPaint";
      const Yk = () => {
          var rk;
          if (Tk._audioUnlocked) return;
          null === (rk = Tk._autoResume) || void 0 === rk || rk.call(Tk);
          const Yk = kk.createBufferSource();
          Yk.buffer = Rk, Yk.connect(kk.destination), Yk.start(0), kk.resume().catch((() => {})), Yk.onended = () => {
            Yk.disconnect(0), Tk._audioUnlocked = !0, jk.abort();
            for (const kk of Tk._howls) kk._emit("unlock")
          }
        },
        ck = () => {
          bk(), Yk()
        },
        yk = Rk => {
          if (bk(), "inTap" === rk) {
            if ("running" === kk.state) return;
            console.warn("A click's resume after its frame left Howler's context suspended, so this click resumes it"), Yk()
          } else "afterPaint" === rk && (rk = "queued", (0, Qk.e)(Rk.timeStamp, (() => {
            rk = "inTap", Yk()
          })))
        };
      for (const Qk of ["touchstart", "touchend"]) document.addEventListener(Qk, ck, {
        capture: !0,
        signal: jk.signal
      });
      for (const Qk of wk.c) document.addEventListener(Qk, yk, {
        capture: !0,
        signal: jk.signal
      })
    });
    let Bk = 0;
    const Ik = null === (rk = Tk._autoSuspend) || void 0 === rk ? void 0 : rk.bind(Yk.Howler);

    function dk() {
      Kk();
      const {
        ctx: kk,
        masterGain: Rk
      } = Tk;
      return kk && Rk ? {
        ctx: kk,
        destination: Rk,
        holdAwake: kk => {
          var Rk, jk;
          (Bk += kk ? 1 : -1, kk) ? null === (Rk = Tk._autoResume) || void 0 === Rk || Rk.call(Tk): null === (jk = Tk._autoSuspend) || void 0 === jk || jk.call(Tk)
        },
        sleep: () => {
          var Rk;
          if (Bk > 0 || "suspending" === Tk.state || "running" !== kk.state) return;
          lk(), null === (Rk = Tk._autoSuspend) || void 0 === Rk || Rk.call(Tk);
          const jk = Tk._suspendTimer;
          if (null === jk || void 0 === jk) return;
          clearTimeout(jk), Tk._suspendTimer = null, Tk.state = "suspending";
          const rk = () => {
            var kk, Rk;
            (Tk.state = "suspended", Tk._resumeAfterSuspend) && (delete Tk._resumeAfterSuspend, null === (kk = Tk._autoResume) || void 0 === kk || kk.call(Tk), null === (Rk = Tk._autoSuspend) || void 0 === Rk || Rk.call(Tk))
          };
          kk.suspend().then(rk, rk)
        },
        wake: Sk
      } : null
    }

    function lk() {
      Tk._suspendTimer && (clearTimeout(Tk._suspendTimer), Tk._suspendTimer = null)
    }

    function Sk() {
      const kk = Tk.ctx;
      if (kk && "running" !== kk.state) {
        if ("suspending" === Tk.state) return Tk._resumeAfterSuspend = !0, void kk.resume().catch((() => {}));
        lk(), kk.resume().then(nk, (() => {}))
      }
    }

    function qk() {
      "suspending" !== Tk.state ? nk() : Tk._resumeAfterSuspend = !0
    }

    function nk() {
      var kk;
      Tk.state = "running";
      for (const Rk of Tk._howls) Rk._emit("resume");
      null === (kk = Tk._autoSuspend) || void 0 === kk || kk.call(Tk)
    }

    function Kk() {
      var kk;
      (Tk.volume(), Tk.ctx && Tk.autoUnlock) && (null === (kk = Tk._unlockAudio) || void 0 === kk || kk.call(Tk))
    }
    Ik && (Tk._autoSuspend = () => Bk > 0 ? Yk.Howler : Ik()), Promise.all([jk.e(260), jk.e(259)]).then((() => jk(13230))).catch((kk => {
      console.error("Button click sound failed to load", kk)
    }))
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);