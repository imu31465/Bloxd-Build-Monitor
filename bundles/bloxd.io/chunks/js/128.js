export const id = 128;
export const ids = [127, 128];
export const modules = {
  40105: (rr, Wr, or) => {
    or.r(Wr), or.d(Wr, {
      countDecodesAs: () => nr,
      decodedAudio: () => Sr
    });
    var mr = or(5381),
      xr = or(7071);
    const Vr = xr.Howler,
      Zr = new Map;
    let dr = 0;
    const Rr = {
        song: 0,
        sound: 0
      },
      gr = new WeakMap,
      Xr = new WeakSet;

    function nr(rr, Wr) {
      return gr.set(rr, Wr), rr
    }

    function Sr() {
      return {
        bytes: dr,
        songsDecoded: Rr.song,
        soundsDecoded: Rr.sound
      }
    }

    function Er(rr) {
      if (Xr.has(rr)) return;
      Xr.add(rr);
      const Wr = 1 === rr.decodeAudioData.length,
        or = rr.decodeAudioData.bind(rr);
      rr.decodeAudioData = (rr, mr, xr) => {
        const Xr = rr => {
          const Wr = Vr._howls.filter((rr => "loaded" !== rr._state));
          try {
            null === mr || void 0 === mr || mr(rr)
          } finally {
            const or = Wr.find((rr => "loaded" === rr._state));
            void 0 !== or && "string" === typeof or._src && function(rr, Wr, or) {
              var mr;
              dr += or - (null !== (mr = Zr.get(Wr)) && void 0 !== mr ? mr : 0), Zr.set(Wr, or);
              const xr = gr.get(rr);
              void 0 !== xr && Rr[xr]++
            }(or, or._src, rr.length * rr.numberOfChannels * Float32Array.BYTES_PER_ELEMENT)
          }
          return rr
        };
        if (!Wr) return or(rr, Xr, xr);
        const nr = or(rr).then(Xr);
        return nr.catch((rr => {
          null === xr || void 0 === xr || xr(rr)
        })), nr
      }
    }(0, mr.h)(Sr);
    const Br = xr.Howl.prototype,
      Nr = Br.init;
    Br.init = function(rr) {
      return xr.Howler.volume(), Vr.ctx && Er(Vr.ctx), Nr.call(this, rr)
    };
    const Ur = Br.unload;
    Br.unload = function() {
      const rr = this._src,
        Wr = Ur.call(this);
      if ("string" !== typeof rr) return Wr;
      const or = Zr.get(rr);
      return void 0 !== or && function(rr) {
        return !Vr._howls.some((Wr => Wr._src === rr || "string" === typeof Wr._src && rr.indexOf(Wr._src) >= 0))
      }(rr) && (Zr.delete(rr), dr -= or), Wr
    }
  },
  7071: (rr, Wr, or) => {
    or.r(Wr), or.d(Wr, {
      Howl: () => xr.Howl,
      Howler: () => xr.Howler,
      howlerOutput: () => Rr,
      howlerResumed: () => Qr,
      musicOutput: () => Kr,
      readyAudioContext: () => ar,
      resumeHowler: () => lr,
      whenAudioOutput: () => Ur
    });
    var mr, xr = or(7074),
      Vr = or(5761),
      Zr = or(6432);
    const dr = xr.Howler,
      Rr = dr;

    function gr() {
      var rr, Wr;
      if (dr.ctx || !dr.usingWebAudio || "undefined" === typeof AudioContext || !(0, Zr.l)()) return;
      const or = navigator.audioSession;
      let mr;
      "auto" === (null === or || void 0 === or ? void 0 : or.type) && (or.type = "ambient");
      try {
        mr = new AudioContext({
          sampleRate: 44100
        })
      } catch {
        return
      }
      const xr = mr.createGain();
      xr.gain.setValueAtTime(dr._muted ? 0 : null !== (rr = dr._volume) && void 0 !== rr ? rr : 1, mr.currentTime), xr.connect(mr.destination), dr.ctx = mr, dr.masterGain = xr, null === (Wr = dr._setup) || void 0 === Wr || Wr.call(dr)
    }
    dr._mobileUnloaded = !0;
    const Xr = dr.volume.bind(xr.Howler);
    dr.volume = function() {
      return gr(), Xr(...arguments)
    };
    const nr = dr.mute.bind(xr.Howler);
    dr.mute = rr => (gr(), nr(rr));
    const Sr = xr.Howl.prototype,
      Er = Sr.init;
    Sr.init = function(rr) {
      return gr(), Er.call(this, rr)
    };
    let Br = [];
    const Nr = dr._setup;

    function Ur(rr) {
      dr.ctx && dr.masterGain ? rr() : Br.push(rr)
    }

    function zr() {
      for (; dr._html5AudioPool.length < dr.html5PoolSize;) {
        const rr = new Audio;
        rr._unlocked = !0, dr._releaseHtml5Audio(rr)
      }
      for (const Wr of dr._howls)
        if (!Wr._webAudio)
          for (const or of Wr._getSoundIds()) {
            var rr;
            const mr = null === (rr = Wr._soundById(or)) || void 0 === rr ? void 0 : rr._node;
            mr && !mr._unlocked && (mr._unlocked = !0, mr.load())
          }
    }
    dr._setup = function() {
      if (null === Nr || void 0 === Nr || Nr.call(this), dr.ctx && dr.masterGain && Br.length > 0) {
        const Wr = Br;
        Br = [];
        for (const or of Wr) try {
          or()
        } catch (rr) {
          console.error("Audio output waiter failed", rr)
        }
      }
    }, (0, Zr.l)() && (dr._unlockAudio = () => {
      const rr = dr.ctx;
      if (dr._audioUnlocked || !rr) return;
      dr.autoUnlock = !1;
      const Wr = rr.createBuffer(1, 1, 22050);
      dr._scratchBuffer = Wr;
      const or = new AbortController;
      let mr = "afterPaint";
      const xr = () => {
          var mr;
          if (dr._audioUnlocked) return;
          null === (mr = dr._autoResume) || void 0 === mr || mr.call(dr);
          const xr = rr.createBufferSource();
          xr.buffer = Wr, xr.connect(rr.destination), xr.start(0), rr.resume().catch((() => {})), xr.onended = () => {
            xr.disconnect(0), dr._audioUnlocked = !0, or.abort();
            for (const rr of dr._howls) rr._emit("unlock")
          }
        },
        Rr = () => {
          zr(), xr()
        },
        gr = Wr => {
          if (zr(), "inTap" === mr) {
            if ("running" === rr.state) return;
            console.warn("A click's resume after its frame left Howler's context suspended, so this click resumes it"), xr()
          } else "afterPaint" === mr && (mr = "queued", (0, Vr.b)(Wr.timeStamp, (() => {
            mr = "inTap", xr()
          })))
        };
      for (const Vr of ["touchstart", "touchend"]) document.addEventListener(Vr, Rr, {
        capture: !0,
        signal: or.signal
      });
      for (const Vr of Zr.d) document.addEventListener(Vr, gr, {
        capture: !0,
        signal: or.signal
      })
    });
    let Dr = 0;
    const pr = null === (mr = dr._autoSuspend) || void 0 === mr ? void 0 : mr.bind(xr.Howler);

    function Kr() {
      ar();
      const {
        ctx: rr,
        masterGain: Wr
      } = dr;
      return rr && Wr ? {
        ctx: rr,
        destination: Wr,
        holdAwake: rr => {
          var Wr, or;
          (Dr += rr ? 1 : -1, rr) ? null === (Wr = dr._autoResume) || void 0 === Wr || Wr.call(dr): null === (or = dr._autoSuspend) || void 0 === or || or.call(dr)
        },
        sleep: () => {
          var Wr;
          if (Dr > 0 || "suspending" === dr.state || "running" !== rr.state) return;
          Lr(), null === (Wr = dr._autoSuspend) || void 0 === Wr || Wr.call(dr);
          const or = dr._suspendTimer;
          if (null === or || void 0 === or) return;
          clearTimeout(or), dr._suspendTimer = null, dr.state = "suspending";
          const mr = () => {
            var rr, Wr;
            (dr.state = "suspended", dr._resumeAfterSuspend) && (delete dr._resumeAfterSuspend, null === (rr = dr._autoResume) || void 0 === rr || rr.call(dr), null === (Wr = dr._autoSuspend) || void 0 === Wr || Wr.call(dr))
          };
          rr.suspend().then(mr, mr)
        },
        wake: lr
      } : null
    }

    function Lr() {
      dr._suspendTimer && (clearTimeout(dr._suspendTimer), dr._suspendTimer = null)
    }

    function lr() {
      const rr = dr.ctx;
      if (rr && "running" !== rr.state) {
        if ("suspending" === dr.state) return dr._resumeAfterSuspend = !0, void rr.resume().catch((() => {}));
        Lr(), rr.resume().then(Fr, (() => {}))
      }
    }

    function Qr() {
      "suspending" !== dr.state ? Fr() : dr._resumeAfterSuspend = !0
    }

    function Fr() {
      var rr;
      dr.state = "running";
      for (const Wr of dr._howls) Wr._emit("resume");
      null === (rr = dr._autoSuspend) || void 0 === rr || rr.call(dr)
    }

    function ar() {
      var rr;
      (dr.volume(), dr.ctx && dr.autoUnlock) && (null === (rr = dr._unlockAudio) || void 0 === rr || rr.call(dr))
    }
    pr && (dr._autoSuspend = () => Dr > 0 ? xr.Howler : pr())
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);