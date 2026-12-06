export const id = 121;
export const ids = [120, 121];
export const modules = {
  39399: (ss, Cs, ts) => {
    ts.r(Cs), ts.d(Cs, {
      countDecodesAs: () => xs,
      decodedAudio: () => Ds
    });
    var ks = ts(4763),
      os = ts(6727);
    const Es = os.Howler,
      Ps = new Map;
    let Os = 0;
    const zs = {
        song: 0,
        sound: 0
      },
      hs = new WeakMap,
      ps = new WeakSet;

    function xs(ss, Cs) {
      return hs.set(ss, Cs), ss
    }

    function Ds() {
      return {
        bytes: Os,
        songsDecoded: zs.song,
        soundsDecoded: zs.sound
      }
    }

    function qs(ss) {
      if (ps.has(ss)) return;
      ps.add(ss);
      const Cs = 1 === ss.decodeAudioData.length,
        ts = ss.decodeAudioData.bind(ss);
      ss.decodeAudioData = (ss, ks, os) => {
        const ps = ss => {
          const Cs = Es._howls.filter((ss => "loaded" !== ss._state));
          try {
            null === ks || void 0 === ks || ks(ss)
          } finally {
            const ts = Cs.find((ss => "loaded" === ss._state));
            void 0 !== ts && "string" === typeof ts._src && function(ss, Cs, ts) {
              var ks;
              Os += ts - (null !== (ks = Ps.get(Cs)) && void 0 !== ks ? ks : 0), Ps.set(Cs, ts);
              const os = hs.get(ss);
              void 0 !== os && zs[os]++
            }(ts, ts._src, ss.length * ss.numberOfChannels * Float32Array.BYTES_PER_ELEMENT)
          }
          return ss
        };
        if (!Cs) return ts(ss, ps, os);
        const xs = ts(ss).then(ps);
        return xs.catch((ss => {
          null === os || void 0 === os || os(ss)
        })), xs
      }
    }(0, ks.h)(Ds);
    const fs = os.Howl.prototype,
      Hs = fs.init;
    fs.init = function(ss) {
      return os.Howler.volume(), Es.ctx && qs(Es.ctx), Hs.call(this, ss)
    };
    const Ts = fs.unload;
    fs.unload = function() {
      const ss = this._src,
        Cs = Ts.call(this);
      if ("string" !== typeof ss) return Cs;
      const ts = Ps.get(ss);
      return void 0 !== ts && function(ss) {
        return !Es._howls.some((Cs => Cs._src === ss || "string" === typeof Cs._src && ss.indexOf(Cs._src) >= 0))
      }(ss) && (Ps.delete(ss), Os -= ts), Cs
    }
  },
  6727: (ss, Cs, ts) => {
    ts.r(Cs), ts.d(Cs, {
      Howl: () => os.Howl,
      Howler: () => os.Howler,
      howlerOutput: () => zs,
      musicOutput: () => As,
      readyAudioContext: () => Ss,
      whenAudioOutput: () => Ts
    });
    var ks, os = ts(6731),
      Es = ts(5368),
      Ps = ts(6144);
    const Os = os.Howler,
      zs = Os;

    function hs() {
      var ss, Cs;
      if (Os.ctx || !Os.usingWebAudio || "undefined" === typeof AudioContext || !(0, Ps.k)()) return;
      const ts = navigator.audioSession;
      let ks;
      "auto" === (null === ts || void 0 === ts ? void 0 : ts.type) && (ts.type = "ambient");
      try {
        ks = new AudioContext({
          sampleRate: 44100
        })
      } catch {
        return
      }
      const os = ks.createGain();
      os.gain.setValueAtTime(Os._muted ? 0 : null !== (ss = Os._volume) && void 0 !== ss ? ss : 1, ks.currentTime), os.connect(ks.destination), Os.ctx = ks, Os.masterGain = os, null === (Cs = Os._setup) || void 0 === Cs || Cs.call(Os)
    }
    Os._mobileUnloaded = !0;
    const ps = Os.volume.bind(os.Howler);
    Os.volume = function() {
      return hs(), ps(...arguments)
    };
    const xs = Os.mute.bind(os.Howler);
    Os.mute = ss => (hs(), xs(ss));
    const Ds = os.Howl.prototype,
      qs = Ds.init;
    Ds.init = function(ss) {
      return hs(), qs.call(this, ss)
    };
    let fs = [];
    const Hs = Os._setup;

    function Ts(ss) {
      Os.ctx && Os.masterGain ? ss() : fs.push(ss)
    }

    function Ms() {
      for (; Os._html5AudioPool.length < Os.html5PoolSize;) {
        const ss = new Audio;
        ss._unlocked = !0, Os._releaseHtml5Audio(ss)
      }
      for (const Cs of Os._howls)
        if (!Cs._webAudio)
          for (const ts of Cs._getSoundIds()) {
            var ss;
            const ks = null === (ss = Cs._soundById(ts)) || void 0 === ss ? void 0 : ss._node;
            ks && !ks._unlocked && (ks._unlocked = !0, ks.load())
          }
    }
    Os._setup = function() {
      if (null === Hs || void 0 === Hs || Hs.call(this), Os.ctx && Os.masterGain && fs.length > 0) {
        const Cs = fs;
        fs = [];
        for (const ts of Cs) try {
          ts()
        } catch (ss) {
          console.error("Audio output waiter failed", ss)
        }
      }
    }, (0, Ps.k)() && (Os._unlockAudio = () => {
      const ss = Os.ctx;
      if (Os._audioUnlocked || !ss) return;
      Os.autoUnlock = !1;
      const Cs = ss.createBuffer(1, 1, 22050);
      Os._scratchBuffer = Cs;
      const ts = new AbortController;
      let ks = "afterPaint";
      const os = () => {
          var ks;
          if (Os._audioUnlocked) return;
          null === (ks = Os._autoResume) || void 0 === ks || ks.call(Os);
          const os = ss.createBufferSource();
          os.buffer = Cs, os.connect(ss.destination), os.start(0), ss.resume().catch((() => {})), os.onended = () => {
            os.disconnect(0), Os._audioUnlocked = !0, ts.abort();
            for (const ss of Os._howls) ss._emit("unlock")
          }
        },
        zs = () => {
          Ms(), os()
        },
        hs = Cs => {
          if (Ms(), "inTap" === ks) {
            if ("running" === ss.state) return;
            console.warn("A click's resume after its frame left Howler's context suspended, so this click resumes it"), os()
          } else "afterPaint" === ks && (ks = "queued", (0, Es.b)(Cs.timeStamp, (() => {
            ks = "inTap", os()
          })))
        };
      for (const Es of ["touchstart", "touchend"]) document.addEventListener(Es, zs, {
        capture: !0,
        signal: ts.signal
      });
      for (const Es of Ps.c) document.addEventListener(Es, hs, {
        capture: !0,
        signal: ts.signal
      })
    });
    let ws = 0;
    const Xs = null === (ks = Os._autoSuspend) || void 0 === ks ? void 0 : ks.bind(os.Howler);

    function As() {
      Ss();
      const {
        ctx: ss,
        masterGain: Cs
      } = Os;
      return ss && Cs ? {
        ctx: ss,
        destination: Cs,
        holdAwake: ss => {
          var Cs, ts;
          (ws += ss ? 1 : -1, ss) ? null === (Cs = Os._autoResume) || void 0 === Cs || Cs.call(Os): null === (ts = Os._autoSuspend) || void 0 === ts || ts.call(Os)
        },
        sleep: () => {
          var Cs;
          if (ws > 0 || "suspending" === Os.state || "running" !== ss.state) return;
          Os._suspendTimer && (clearTimeout(Os._suspendTimer), Os._suspendTimer = null), null === (Cs = Os._autoSuspend) || void 0 === Cs || Cs.call(Os);
          const ts = Os._suspendTimer;
          if (null === ts || void 0 === ts) return;
          clearTimeout(ts), Os._suspendTimer = null, Os.state = "suspending";
          const ks = () => {
            var ss, Cs;
            (Os.state = "suspended", Os._resumeAfterSuspend) && (delete Os._resumeAfterSuspend, null === (ss = Os._autoResume) || void 0 === ss || ss.call(Os), null === (Cs = Os._autoSuspend) || void 0 === Cs || Cs.call(Os))
          };
          ss.suspend().then(ks, ks)
        },
        wake: () => {
          var Cs;
          "running" !== ss.state && (null === (Cs = Os._autoResume) || void 0 === Cs || Cs.call(Os), ss.resume().catch((() => {})))
        }
      } : null
    }

    function Ss() {
      var ss;
      (Os.volume(), Os.ctx && Os.autoUnlock) && (null === (ss = Os._unlockAudio) || void 0 === ss || ss.call(Os))
    }
    Xs && (Os._autoSuspend = () => ws > 0 ? os.Howler : Xs())
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);