export const id = 111;
export const ids = [111];
export const modules = {
  5988: (ss, Qs, fs) => {
    fs.r(Qs), fs.d(Qs, {
      Howl: () => ws.Howl,
      Howler: () => ws.Howler,
      musicOutput: () => Ms,
      readyAudioContext: () => ys
    });
    var Ts, ws = fs(5996),
      Ds = fs(4924),
      Ks = fs(5735);
    const ls = ws.Howler;

    function Fs() {
      var ss, Qs;
      if (ls.ctx || !ls.usingWebAudio || "undefined" === typeof AudioContext || !(0, Ks.i)()) return;
      const fs = navigator.audioSession;
      let Ts;
      "auto" === (null === fs || void 0 === fs ? void 0 : fs.type) && (fs.type = "ambient");
      try {
        Ts = new AudioContext({
          sampleRate: 44100
        })
      } catch {
        return
      }
      const ws = Ts.createGain();
      ws.gain.setValueAtTime(ls._muted ? 0 : null !== (ss = ls._volume) && void 0 !== ss ? ss : 1, Ts.currentTime), ws.connect(Ts.destination), ls.ctx = Ts, ls.masterGain = ws, null === (Qs = ls._setup) || void 0 === Qs || Qs.call(ls)
    }
    ls._mobileUnloaded = !0;
    const vs = ls.volume.bind(ws.Howler);
    ls.volume = function() {
      return Fs(), vs(...arguments)
    };
    const Us = ls.mute.bind(ws.Howler);
    ls.mute = ss => (Fs(), Us(ss));
    const Hs = ws.Howl.prototype,
      as = Hs.init;

    function Bs() {
      for (; ls._html5AudioPool.length < ls.html5PoolSize;) {
        const ss = new Audio;
        ss._unlocked = !0, ls._releaseHtml5Audio(ss)
      }
      for (const Qs of ls._howls)
        if (!Qs._webAudio)
          for (const fs of Qs._getSoundIds()) {
            var ss;
            const Ts = null === (ss = Qs._soundById(fs)) || void 0 === ss ? void 0 : ss._node;
            Ts && !Ts._unlocked && (Ts._unlocked = !0, Ts.load())
          }
    }
    Hs.init = function(ss) {
      return Fs(), as.call(this, ss)
    }, (0, Ks.i)() && (ls._unlockAudio = () => {
      const ss = ls.ctx;
      if (ls._audioUnlocked || !ss) return;
      ls.autoUnlock = !1;
      const Qs = ss.createBuffer(1, 1, 22050);
      ls._scratchBuffer = Qs;
      const fs = new AbortController;
      let Ts = "afterPaint";
      const ws = () => {
          var Ts;
          if (ls._audioUnlocked) return;
          null === (Ts = ls._autoResume) || void 0 === Ts || Ts.call(ls);
          const ws = ss.createBufferSource();
          ws.buffer = Qs, ws.connect(ss.destination), ws.start(0), ss.resume().catch((() => {})), ws.onended = () => {
            ws.disconnect(0), ls._audioUnlocked = !0, fs.abort();
            for (const ss of ls._howls) ss._emit("unlock")
          }
        },
        Fs = () => {
          Bs(), ws()
        },
        vs = Qs => {
          if (Bs(), "inTap" === Ts) {
            if ("running" === ss.state) return;
            console.warn("A click's resume after its frame left Howler's context suspended, so this click resumes it"), ws()
          } else "afterPaint" === Ts && (Ts = "queued", (0, Ds.e)(Qs.timeStamp, (() => {
            Ts = "inTap", ws()
          })))
        };
      for (const Ds of ["touchstart", "touchend"]) document.addEventListener(Ds, Fs, {
        capture: !0,
        signal: fs.signal
      });
      for (const Ds of Ks.e) document.addEventListener(Ds, vs, {
        capture: !0,
        signal: fs.signal
      })
    });
    let Os = 0;
    const As = null === (Ts = ls._autoSuspend) || void 0 === Ts ? void 0 : Ts.bind(ws.Howler);

    function Ms() {
      ys();
      const {
        ctx: ss,
        masterGain: Qs
      } = ls;
      return ss && Qs ? {
        ctx: ss,
        destination: Qs,
        holdAwake: ss => {
          var Qs, fs;
          (Os += ss ? 1 : -1, ss) ? null === (Qs = ls._autoResume) || void 0 === Qs || Qs.call(ls): null === (fs = ls._autoSuspend) || void 0 === fs || fs.call(ls)
        },
        wake: () => {
          var Qs;
          "running" !== ss.state && (null === (Qs = ls._autoResume) || void 0 === Qs || Qs.call(ls), ss.resume().catch((() => {})))
        }
      } : null
    }

    function ys() {
      var ss;
      (ls.volume(), ls.ctx && ls.autoUnlock) && (null === (ss = ls._unlockAudio) || void 0 === ss || ss.call(ls))
    }
    As && (ls._autoSuspend = () => Os > 0 ? ws.Howler : As())
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);