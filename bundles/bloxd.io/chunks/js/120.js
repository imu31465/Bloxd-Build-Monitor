export const id = 120;
export const ids = [120];
export const modules = {
  6575: (ss, Ms, qs) => {
    qs.r(Ms), qs.d(Ms, {
      Howl: () => as.Howl,
      Howler: () => as.Howler,
      howlerOutput: () => vs,
      musicOutput: () => Zs,
      readyAudioContext: () => Us,
      whenAudioOutput: () => is
    });
    var Ps, as = qs(6577),
      Ys = qs(5257),
      bs = qs(6018);
    const gs = as.Howler,
      vs = gs;

    function Fs() {
      var ss, Ms;
      if (gs.ctx || !gs.usingWebAudio || "undefined" === typeof AudioContext || !(0, bs.g)()) return;
      const qs = navigator.audioSession;
      let Ps;
      "auto" === (null === qs || void 0 === qs ? void 0 : qs.type) && (qs.type = "ambient");
      try {
        Ps = new AudioContext({
          sampleRate: 44100
        })
      } catch {
        return
      }
      const as = Ps.createGain();
      as.gain.setValueAtTime(gs._muted ? 0 : null !== (ss = gs._volume) && void 0 !== ss ? ss : 1, Ps.currentTime), as.connect(Ps.destination), gs.ctx = Ps, gs.masterGain = as, null === (Ms = gs._setup) || void 0 === Ms || Ms.call(gs)
    }
    gs._mobileUnloaded = !0;
    const zs = gs.volume.bind(as.Howler);
    gs.volume = function() {
      return Fs(), zs(...arguments)
    };
    const Xs = gs.mute.bind(as.Howler);
    gs.mute = ss => (Fs(), Xs(ss));
    const ds = as.Howl.prototype,
      os = ds.init;
    ds.init = function(ss) {
      return Fs(), os.call(this, ss)
    };
    let Bs = [];
    const Os = gs._setup;

    function is(ss) {
      gs.ctx && gs.masterGain ? ss() : Bs.push(ss)
    }

    function Ds() {
      for (; gs._html5AudioPool.length < gs.html5PoolSize;) {
        const ss = new Audio;
        ss._unlocked = !0, gs._releaseHtml5Audio(ss)
      }
      for (const Ms of gs._howls)
        if (!Ms._webAudio)
          for (const qs of Ms._getSoundIds()) {
            var ss;
            const Ps = null === (ss = Ms._soundById(qs)) || void 0 === ss ? void 0 : ss._node;
            Ps && !Ps._unlocked && (Ps._unlocked = !0, Ps.load())
          }
    }
    gs._setup = function() {
      if (null === Os || void 0 === Os || Os.call(this), gs.ctx && gs.masterGain && Bs.length > 0) {
        const Ms = Bs;
        Bs = [];
        for (const qs of Ms) try {
          qs()
        } catch (ss) {
          console.error("Audio output waiter failed", ss)
        }
      }
    }, (0, bs.g)() && (gs._unlockAudio = () => {
      const ss = gs.ctx;
      if (gs._audioUnlocked || !ss) return;
      gs.autoUnlock = !1;
      const Ms = ss.createBuffer(1, 1, 22050);
      gs._scratchBuffer = Ms;
      const qs = new AbortController;
      let Ps = "afterPaint";
      const as = () => {
          var Ps;
          if (gs._audioUnlocked) return;
          null === (Ps = gs._autoResume) || void 0 === Ps || Ps.call(gs);
          const as = ss.createBufferSource();
          as.buffer = Ms, as.connect(ss.destination), as.start(0), ss.resume().catch((() => {})), as.onended = () => {
            as.disconnect(0), gs._audioUnlocked = !0, qs.abort();
            for (const ss of gs._howls) ss._emit("unlock")
          }
        },
        vs = () => {
          Ds(), as()
        },
        Fs = Ms => {
          if (Ds(), "inTap" === Ps) {
            if ("running" === ss.state) return;
            console.warn("A click's resume after its frame left Howler's context suspended, so this click resumes it"), as()
          } else "afterPaint" === Ps && (Ps = "queued", (0, Ys.d)(Ms.timeStamp, (() => {
            Ps = "inTap", as()
          })))
        };
      for (const Ys of ["touchstart", "touchend"]) document.addEventListener(Ys, vs, {
        capture: !0,
        signal: qs.signal
      });
      for (const Ys of bs.b) document.addEventListener(Ys, Fs, {
        capture: !0,
        signal: qs.signal
      })
    });
    let ts = 0;
    const Gs = null === (Ps = gs._autoSuspend) || void 0 === Ps ? void 0 : Ps.bind(as.Howler);

    function Zs() {
      Us();
      const {
        ctx: ss,
        masterGain: Ms
      } = gs;
      return ss && Ms ? {
        ctx: ss,
        destination: Ms,
        holdAwake: ss => {
          var Ms, qs;
          (ts += ss ? 1 : -1, ss) ? null === (Ms = gs._autoResume) || void 0 === Ms || Ms.call(gs): null === (qs = gs._autoSuspend) || void 0 === qs || qs.call(gs)
        },
        sleep: () => {
          var Ms;
          if (ts > 0 || "suspending" === gs.state || "running" !== ss.state) return;
          gs._suspendTimer && (clearTimeout(gs._suspendTimer), gs._suspendTimer = null), null === (Ms = gs._autoSuspend) || void 0 === Ms || Ms.call(gs);
          const qs = gs._suspendTimer;
          if (null === qs || void 0 === qs) return;
          clearTimeout(qs), gs._suspendTimer = null, gs.state = "suspending";
          const Ps = () => {
            var ss, Ms;
            (gs.state = "suspended", gs._resumeAfterSuspend) && (delete gs._resumeAfterSuspend, null === (ss = gs._autoResume) || void 0 === ss || ss.call(gs), null === (Ms = gs._autoSuspend) || void 0 === Ms || Ms.call(gs))
          };
          ss.suspend().then(Ps, Ps)
        },
        wake: () => {
          var Ms;
          "running" !== ss.state && (null === (Ms = gs._autoResume) || void 0 === Ms || Ms.call(gs), ss.resume().catch((() => {})))
        }
      } : null
    }

    function Us() {
      var ss;
      (gs.volume(), gs.ctx && gs.autoUnlock) && (null === (ss = gs._unlockAudio) || void 0 === ss || ss.call(gs))
    }
    Gs && (gs._autoSuspend = () => ts > 0 ? as.Howler : Gs())
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);