export const id = 126;
export const ids = [123, 126];
export const modules = {
  40336: (ss, ws, Gs) => {
    Gs.r(ws), Gs.d(ws, {
      recoverAudio: () => Ks
    });
    var us = Gs(5767),
      ns = Gs(7143),
      cs = Gs(6523);
    let Es = null;

    function Ks(ss) {
      var ws;
      const Gs = ns.howlerOutput.ctx;
      if (!Gs) return;
      if (null === (ws = Es) || void 0 === ws || ws.abort(), Es = null, "hidden" !== document.visibilityState && ("running" === Gs.state ? (0, ns.howlerResumed)() : (0, ns.resumeHowler)(), ss()), "running" === Gs.state) return;
      const Ks = new AbortController;
      Es = Ks;
      const bs = ss => {
        "running" !== Gs.state ? (0, us.b)(ss.timeStamp, ns.resumeHowler) : Ks.abort()
      };
      for (const us of cs.e) document.addEventListener(us, bs, {
        capture: !0,
        signal: Ks.signal
      });
      Gs.addEventListener("statechange", (() => {
        "running" === Gs.state && Ks.abort()
      }), {
        signal: Ks.signal
      })
    }
  },
  7143: (ss, ws, Gs) => {
    Gs.r(ws), Gs.d(ws, {
      Howl: () => ns.Howl,
      Howler: () => ns.Howler,
      howlerOutput: () => bs,
      howlerResumed: () => Ds,
      musicOutput: () => ms,
      readyAudioContext: () => Fs,
      resumeHowler: () => rs,
      whenAudioOutput: () => Qs
    });
    var us, ns = Gs(7147),
      cs = Gs(5767),
      Es = Gs(6523);
    const Ks = ns.Howler,
      bs = Ks;

    function os() {
      var ss, ws;
      if (Ks.ctx || !Ks.usingWebAudio || "undefined" === typeof AudioContext || !(0, Es.l)()) return;
      const Gs = navigator.audioSession;
      let us;
      "auto" === (null === Gs || void 0 === Gs ? void 0 : Gs.type) && (Gs.type = "ambient");
      try {
        us = new AudioContext({
          sampleRate: 44100
        })
      } catch {
        return
      }
      const ns = us.createGain();
      ns.gain.setValueAtTime(Ks._muted ? 0 : null !== (ss = Ks._volume) && void 0 !== ss ? ss : 1, us.currentTime), ns.connect(us.destination), Ks.ctx = us, Ks.masterGain = ns, null === (ws = Ks._setup) || void 0 === ws || ws.call(Ks)
    }
    Ks._mobileUnloaded = !0;
    const Zs = Ks.volume.bind(ns.Howler);
    Ks.volume = function() {
      return os(), Zs(...arguments)
    };
    const Us = Ks.mute.bind(ns.Howler);
    Ks.mute = ss => (os(), Us(ss));
    const Ps = ns.Howl.prototype,
      xs = Ps.init;
    Ps.init = function(ss) {
      return os(), xs.call(this, ss)
    };
    let qs = [];
    const ks = Ks._setup;

    function Qs(ss) {
      Ks.ctx && Ks.masterGain ? ss() : qs.push(ss)
    }

    function Ms() {
      for (; Ks._html5AudioPool.length < Ks.html5PoolSize;) {
        const ss = new Audio;
        ss._unlocked = !0, Ks._releaseHtml5Audio(ss)
      }
      for (const ws of Ks._howls)
        if (!ws._webAudio)
          for (const Gs of ws._getSoundIds()) {
            var ss;
            const us = null === (ss = ws._soundById(Gs)) || void 0 === ss ? void 0 : ss._node;
            us && !us._unlocked && (us._unlocked = !0, us.load())
          }
    }
    Ks._setup = function() {
      if (null === ks || void 0 === ks || ks.call(this), Ks.ctx && Ks.masterGain && qs.length > 0) {
        const ws = qs;
        qs = [];
        for (const Gs of ws) try {
          Gs()
        } catch (ss) {
          console.error("Audio output waiter failed", ss)
        }
      }
    }, (0, Es.l)() && (Ks._unlockAudio = () => {
      const ss = Ks.ctx;
      if (Ks._audioUnlocked || !ss) return;
      Ks.autoUnlock = !1;
      const ws = ss.createBuffer(1, 1, 22050);
      Ks._scratchBuffer = ws;
      const Gs = new AbortController;
      let us = "afterPaint";
      const ns = () => {
          var us;
          if (Ks._audioUnlocked) return;
          null === (us = Ks._autoResume) || void 0 === us || us.call(Ks);
          const ns = ss.createBufferSource();
          ns.buffer = ws, ns.connect(ss.destination), ns.start(0), ss.resume().catch((() => {})), ns.onended = () => {
            ns.disconnect(0), Ks._audioUnlocked = !0, Gs.abort();
            for (const ss of Ks._howls) ss._emit("unlock")
          }
        },
        bs = () => {
          Ms(), ns()
        },
        os = ws => {
          if (Ms(), "inTap" === us) {
            if ("running" === ss.state) return;
            console.warn("A click's resume after its frame left Howler's context suspended, so this click resumes it"), ns()
          } else "afterPaint" === us && (us = "queued", (0, cs.b)(ws.timeStamp, (() => {
            us = "inTap", ns()
          })))
        };
      for (const cs of ["touchstart", "touchend"]) document.addEventListener(cs, bs, {
        capture: !0,
        signal: Gs.signal
      });
      for (const cs of Es.d) document.addEventListener(cs, os, {
        capture: !0,
        signal: Gs.signal
      })
    });
    let ls = 0;
    const Cs = null === (us = Ks._autoSuspend) || void 0 === us ? void 0 : us.bind(ns.Howler);

    function ms() {
      Fs();
      const {
        ctx: ss,
        masterGain: ws
      } = Ks;
      return ss && ws ? {
        ctx: ss,
        destination: ws,
        holdAwake: ss => {
          var ws, Gs;
          (ls += ss ? 1 : -1, ss) ? null === (ws = Ks._autoResume) || void 0 === ws || ws.call(Ks): null === (Gs = Ks._autoSuspend) || void 0 === Gs || Gs.call(Ks)
        },
        sleep: () => {
          var ws;
          if (ls > 0 || "suspending" === Ks.state || "running" !== ss.state) return;
          gs(), null === (ws = Ks._autoSuspend) || void 0 === ws || ws.call(Ks);
          const Gs = Ks._suspendTimer;
          if (null === Gs || void 0 === Gs) return;
          clearTimeout(Gs), Ks._suspendTimer = null, Ks.state = "suspending";
          const us = () => {
            var ss, ws;
            (Ks.state = "suspended", Ks._resumeAfterSuspend) && (delete Ks._resumeAfterSuspend, null === (ss = Ks._autoResume) || void 0 === ss || ss.call(Ks), null === (ws = Ks._autoSuspend) || void 0 === ws || ws.call(Ks))
          };
          ss.suspend().then(us, us)
        },
        wake: rs
      } : null
    }

    function gs() {
      Ks._suspendTimer && (clearTimeout(Ks._suspendTimer), Ks._suspendTimer = null)
    }

    function rs() {
      const ss = Ks.ctx;
      if (ss && "running" !== ss.state) {
        if ("suspending" === Ks.state) return Ks._resumeAfterSuspend = !0, void ss.resume().catch((() => {}));
        gs(), ss.resume().then(ys, (() => {}))
      }
    }

    function Ds() {
      "suspending" !== Ks.state ? ys() : Ks._resumeAfterSuspend = !0
    }

    function ys() {
      var ss;
      Ks.state = "running";
      for (const ws of Ks._howls) ws._emit("resume");
      null === (ss = Ks._autoSuspend) || void 0 === ss || ss.call(Ks)
    }

    function Fs() {
      var ss;
      (Ks.volume(), Ks.ctx && Ks.autoUnlock) && (null === (ss = Ks._unlockAudio) || void 0 === ss || ss.call(Ks))
    }
    Cs && (Ks._autoSuspend = () => ls > 0 ? ns.Howler : Cs())
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);