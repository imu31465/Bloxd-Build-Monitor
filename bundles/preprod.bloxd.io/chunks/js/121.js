export const id = 121;
export const ids = [120, 121];
export const modules = {
  39499: (ss, ds, xs) => {
    xs.r(ds), xs.d(ds, {
      countDecodesAs: () => Ns,
      decodedAudio: () => Ks
    });
    var fs = xs(4710),
      Bs = xs(6668);
    const Gs = Bs.Howler,
      Ys = new Map;
    let Xs = 0;
    const rs = {
        song: 0,
        sound: 0
      },
      Es = new WeakMap,
      qs = new WeakSet;

    function Ns(ss, ds) {
      return Es.set(ss, ds), ss
    }

    function Ks() {
      return {
        bytes: Xs,
        songsDecoded: rs.song,
        soundsDecoded: rs.sound
      }
    }

    function ws(ss) {
      if (qs.has(ss)) return;
      qs.add(ss);
      const ds = 1 === ss.decodeAudioData.length,
        xs = ss.decodeAudioData.bind(ss);
      ss.decodeAudioData = (ss, fs, Bs) => {
        const qs = ss => {
          const ds = Gs._howls.filter((ss => "loaded" !== ss._state));
          try {
            null === fs || void 0 === fs || fs(ss)
          } finally {
            const xs = ds.find((ss => "loaded" === ss._state));
            void 0 !== xs && "string" === typeof xs._src && function(ss, ds, xs) {
              var fs;
              Xs += xs - (null !== (fs = Ys.get(ds)) && void 0 !== fs ? fs : 0), Ys.set(ds, xs);
              const Bs = Es.get(ss);
              void 0 !== Bs && rs[Bs]++
            }(xs, xs._src, ss.length * ss.numberOfChannels * Float32Array.BYTES_PER_ELEMENT)
          }
          return ss
        };
        if (!ds) return xs(ss, qs, Bs);
        const Ns = xs(ss).then(qs);
        return Ns.catch((ss => {
          null === Bs || void 0 === Bs || Bs(ss)
        })), Ns
      }
    }(0, fs.f)(Ks);
    const Ls = Bs.Howl.prototype,
      Vs = Ls.init;
    Ls.init = function(ss) {
      return Bs.Howler.volume(), Gs.ctx && ws(Gs.ctx), Vs.call(this, ss)
    };
    const Fs = Ls.unload;
    Ls.unload = function() {
      const ss = this._src,
        ds = Fs.call(this);
      if ("string" !== typeof ss) return ds;
      const xs = Ys.get(ss);
      return void 0 !== xs && function(ss) {
        return !Gs._howls.some((ds => ds._src === ss || "string" === typeof ds._src && ss.indexOf(ds._src) >= 0))
      }(ss) && (Ys.delete(ss), Xs -= xs), ds
    }
  },
  6668: (ss, ds, xs) => {
    xs.r(ds), xs.d(ds, {
      Howl: () => Bs.Howl,
      Howler: () => Bs.Howler,
      howlerOutput: () => rs,
      musicOutput: () => us,
      readyAudioContext: () => gs,
      whenAudioOutput: () => Fs
    });
    var fs, Bs = xs(6674),
      Gs = xs(5313),
      Ys = xs(6094);
    const Xs = Bs.Howler,
      rs = Xs;

    function Es() {
      var ss, ds;
      if (Xs.ctx || !Xs.usingWebAudio || "undefined" === typeof AudioContext || !(0, Ys.h)()) return;
      const xs = navigator.audioSession;
      let fs;
      "auto" === (null === xs || void 0 === xs ? void 0 : xs.type) && (xs.type = "ambient");
      try {
        fs = new AudioContext({
          sampleRate: 44100
        })
      } catch {
        return
      }
      const Bs = fs.createGain();
      Bs.gain.setValueAtTime(Xs._muted ? 0 : null !== (ss = Xs._volume) && void 0 !== ss ? ss : 1, fs.currentTime), Bs.connect(fs.destination), Xs.ctx = fs, Xs.masterGain = Bs, null === (ds = Xs._setup) || void 0 === ds || ds.call(Xs)
    }
    Xs._mobileUnloaded = !0;
    const qs = Xs.volume.bind(Bs.Howler);
    Xs.volume = function() {
      return Es(), qs(...arguments)
    };
    const Ns = Xs.mute.bind(Bs.Howler);
    Xs.mute = ss => (Es(), Ns(ss));
    const Ks = Bs.Howl.prototype,
      ws = Ks.init;
    Ks.init = function(ss) {
      return Es(), ws.call(this, ss)
    };
    let Ls = [];
    const Vs = Xs._setup;

    function Fs(ss) {
      Xs.ctx && Xs.masterGain ? ss() : Ls.push(ss)
    }

    function is() {
      for (; Xs._html5AudioPool.length < Xs.html5PoolSize;) {
        const ss = new Audio;
        ss._unlocked = !0, Xs._releaseHtml5Audio(ss)
      }
      for (const ds of Xs._howls)
        if (!ds._webAudio)
          for (const xs of ds._getSoundIds()) {
            var ss;
            const fs = null === (ss = ds._soundById(xs)) || void 0 === ss ? void 0 : ss._node;
            fs && !fs._unlocked && (fs._unlocked = !0, fs.load())
          }
    }
    Xs._setup = function() {
      if (null === Vs || void 0 === Vs || Vs.call(this), Xs.ctx && Xs.masterGain && Ls.length > 0) {
        const ds = Ls;
        Ls = [];
        for (const xs of ds) try {
          xs()
        } catch (ss) {
          console.error("Audio output waiter failed", ss)
        }
      }
    }, (0, Ys.h)() && (Xs._unlockAudio = () => {
      const ss = Xs.ctx;
      if (Xs._audioUnlocked || !ss) return;
      Xs.autoUnlock = !1;
      const ds = ss.createBuffer(1, 1, 22050);
      Xs._scratchBuffer = ds;
      const xs = new AbortController;
      let fs = "afterPaint";
      const Bs = () => {
          var fs;
          if (Xs._audioUnlocked) return;
          null === (fs = Xs._autoResume) || void 0 === fs || fs.call(Xs);
          const Bs = ss.createBufferSource();
          Bs.buffer = ds, Bs.connect(ss.destination), Bs.start(0), ss.resume().catch((() => {})), Bs.onended = () => {
            Bs.disconnect(0), Xs._audioUnlocked = !0, xs.abort();
            for (const ss of Xs._howls) ss._emit("unlock")
          }
        },
        rs = () => {
          is(), Bs()
        },
        Es = ds => {
          if (is(), "inTap" === fs) {
            if ("running" === ss.state) return;
            console.warn("A click's resume after its frame left Howler's context suspended, so this click resumes it"), Bs()
          } else "afterPaint" === fs && (fs = "queued", (0, Gs.c)(ds.timeStamp, (() => {
            fs = "inTap", Bs()
          })))
        };
      for (const Gs of ["touchstart", "touchend"]) document.addEventListener(Gs, rs, {
        capture: !0,
        signal: xs.signal
      });
      for (const Gs of Ys.e) document.addEventListener(Gs, Es, {
        capture: !0,
        signal: xs.signal
      })
    });
    let Os = 0;
    const ps = null === (fs = Xs._autoSuspend) || void 0 === fs ? void 0 : fs.bind(Bs.Howler);

    function us() {
      gs();
      const {
        ctx: ss,
        masterGain: ds
      } = Xs;
      return ss && ds ? {
        ctx: ss,
        destination: ds,
        holdAwake: ss => {
          var ds, xs;
          (Os += ss ? 1 : -1, ss) ? null === (ds = Xs._autoResume) || void 0 === ds || ds.call(Xs): null === (xs = Xs._autoSuspend) || void 0 === xs || xs.call(Xs)
        },
        sleep: () => {
          var ds;
          if (Os > 0 || "suspending" === Xs.state || "running" !== ss.state) return;
          Xs._suspendTimer && (clearTimeout(Xs._suspendTimer), Xs._suspendTimer = null), null === (ds = Xs._autoSuspend) || void 0 === ds || ds.call(Xs);
          const xs = Xs._suspendTimer;
          if (null === xs || void 0 === xs) return;
          clearTimeout(xs), Xs._suspendTimer = null, Xs.state = "suspending";
          const fs = () => {
            var ss, ds;
            (Xs.state = "suspended", Xs._resumeAfterSuspend) && (delete Xs._resumeAfterSuspend, null === (ss = Xs._autoResume) || void 0 === ss || ss.call(Xs), null === (ds = Xs._autoSuspend) || void 0 === ds || ds.call(Xs))
          };
          ss.suspend().then(fs, fs)
        },
        wake: () => {
          var ds;
          "running" !== ss.state && (null === (ds = Xs._autoResume) || void 0 === ds || ds.call(Xs), ss.resume().catch((() => {})))
        }
      } : null
    }

    function gs() {
      var ss;
      (Xs.volume(), Xs.ctx && Xs.autoUnlock) && (null === (ss = Xs._unlockAudio) || void 0 === ss || ss.call(Xs))
    }
    ps && (Xs._autoSuspend = () => Os > 0 ? Bs.Howler : ps())
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);