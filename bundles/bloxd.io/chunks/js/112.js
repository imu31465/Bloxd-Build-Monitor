export const id = 112;
export const ids = [111, 112];
export const modules = {
  38450: (ss, Qs, fs) => {
    fs.r(Qs), fs.d(Qs, {
      countDecodesAs: () => Hs,
      decodedAudio: () => as
    });
    var Ts = fs(4252),
      ws = fs(5988);
    const Ds = ws.Howler,
      Ks = new Map;
    let ls = 0;
    const Fs = {
        song: 0,
        sound: 0
      },
      vs = new WeakMap,
      Us = new WeakSet;

    function Hs(ss, Qs) {
      return vs.set(ss, Qs), ss
    }

    function as() {
      return {
        bytes: ls,
        songsDecoded: Fs.song,
        soundsDecoded: Fs.sound
      }
    }

    function Bs(ss) {
      if (Us.has(ss)) return;
      Us.add(ss);
      const Qs = 1 === ss.decodeAudioData.length,
        fs = ss.decodeAudioData.bind(ss);
      ss.decodeAudioData = (ss, Ts, ws) => {
        const Us = ss => {
          const Qs = Ds._howls.filter((ss => "loaded" !== ss._state));
          try {
            null === Ts || void 0 === Ts || Ts(ss)
          } finally {
            const fs = Qs.find((ss => "loaded" === ss._state));
            void 0 !== fs && "string" === typeof fs._src && function(ss, Qs, fs) {
              var Ts;
              ls += fs - (null !== (Ts = Ks.get(Qs)) && void 0 !== Ts ? Ts : 0), Ks.set(Qs, fs);
              const ws = vs.get(ss);
              void 0 !== ws && Fs[ws]++
            }(fs, fs._src, ss.length * ss.numberOfChannels * Float32Array.BYTES_PER_ELEMENT)
          }
          return ss
        };
        if (!Qs) return fs(ss, Us, ws);
        const Hs = fs(ss).then(Us);
        return Hs.catch((ss => {
          null === ws || void 0 === ws || ws(ss)
        })), Hs
      }
    }(0, Ts.e)(as);
    const Os = ws.Howl.prototype,
      As = Os.init;
    Os.init = function(ss) {
      return ws.Howler.volume(), Ds.ctx && Bs(Ds.ctx), As.call(this, ss)
    };
    const Ms = Os.unload;
    Os.unload = function() {
      const ss = this._src,
        Qs = Ms.call(this);
      if ("string" !== typeof ss) return Qs;
      const fs = Ks.get(ss);
      return void 0 !== fs && function(ss) {
        return !Ds._howls.some((Qs => Qs._src === ss || "string" === typeof Qs._src && ss.indexOf(Qs._src) >= 0))
      }(ss) && (Ks.delete(ss), ls -= fs), Qs
    }
  },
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