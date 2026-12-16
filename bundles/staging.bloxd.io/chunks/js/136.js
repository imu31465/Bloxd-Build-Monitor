export const id = 136;
export const ids = [132, 136];
export const modules = {
  41718: (ww, Pw, Uw) => {
    Uw.r(Pw), Uw.d(Pw, {
      recoverAudio: () => pw
    });
    var Fw = Uw(6345),
      Dw = Uw(7858),
      uw = Uw(7206);
    let jw = null;

    function pw(ww) {
      var Pw;
      const Uw = Dw.howlerOutput.ctx;
      if (!Uw) return;
      if (null === (Pw = jw) || void 0 === Pw || Pw.abort(), jw = null, "hidden" !== document.visibilityState && ("running" === Uw.state ? (0, Dw.howlerResumed)() : (0, Dw.resumeHowler)(), ww()), "running" === Uw.state) return;
      const pw = new AbortController;
      jw = pw;
      const ow = ww => {
        "running" !== Uw.state ? (0, Fw.b)(ww.timeStamp, Dw.resumeHowler) : pw.abort()
      };
      for (const Fw of uw.d) document.addEventListener(Fw, ow, {
        capture: !0,
        signal: pw.signal
      });
      Uw.addEventListener("statechange", (() => {
        "running" === Uw.state && pw.abort()
      }), {
        signal: pw.signal
      })
    }
  },
  7858: (ww, Pw, Uw) => {
    Uw.r(Pw), Uw.d(Pw, {
      Howl: () => Dw.Howl,
      Howler: () => Dw.Howler,
      howlerOutput: () => ow,
      howlerResumed: () => lw,
      musicOutput: () => sw,
      readyAudioContext: () => Hw,
      resumeHowler: () => Aw,
      whenAudioOutput: () => Zw
    });
    var Fw, Dw = Uw(7863),
      uw = Uw(6345),
      jw = Uw(7206);
    const pw = Dw.Howler,
      ow = pw;

    function Lw() {
      var ww, Pw;
      if (pw.ctx || !pw.usingWebAudio || "undefined" === typeof AudioContext || !(0, jw.k)()) return;
      const Uw = navigator.audioSession;
      let Fw;
      "auto" === (null === Uw || void 0 === Uw ? void 0 : Uw.type) && (Uw.type = "ambient");
      try {
        Fw = new AudioContext({
          sampleRate: 44100
        })
      } catch {
        return
      }
      const Dw = Fw.createGain();
      Dw.gain.setValueAtTime(pw._muted ? 0 : null !== (ww = pw._volume) && void 0 !== ww ? ww : 1, Fw.currentTime), Dw.connect(Fw.destination), pw.ctx = Fw, pw.masterGain = Dw, null === (Pw = pw._setup) || void 0 === Pw || Pw.call(pw)
    }
    pw._mobileUnloaded = !0;
    const Kw = pw.volume.bind(Dw.Howler);
    pw.volume = function() {
      return Lw(), Kw(...arguments)
    };
    const tw = pw.mute.bind(Dw.Howler);
    pw.mute = ww => (Lw(), tw(ww));
    const ew = Dw.Howl.prototype,
      Qw = ew.init;
    ew.init = function(ww) {
      return Lw(), Qw.call(this, ww)
    };
    let hw = [];
    const Ew = pw._setup;

    function Zw(ww) {
      pw.ctx && pw.masterGain ? ww() : hw.push(ww)
    }

    function gw() {
      for (; pw._html5AudioPool.length < pw.html5PoolSize;) {
        const ww = new Audio;
        ww._unlocked = !0, pw._releaseHtml5Audio(ww)
      }
      for (const Pw of pw._howls)
        if (!Pw._webAudio)
          for (const Uw of Pw._getSoundIds()) {
            var ww;
            const Fw = null === (ww = Pw._soundById(Uw)) || void 0 === ww ? void 0 : ww._node;
            Fw && !Fw._unlocked && (Fw._unlocked = !0, Fw.load())
          }
    }
    pw._setup = function() {
      if (null === Ew || void 0 === Ew || Ew.call(this), pw.ctx && pw.masterGain && hw.length > 0) {
        const Pw = hw;
        hw = [];
        for (const Uw of Pw) try {
          Uw()
        } catch (ww) {
          console.error("Audio output waiter failed", ww)
        }
      }
    }, (0, jw.k)() && (pw._unlockAudio = () => {
      const ww = pw.ctx;
      if (pw._audioUnlocked || !ww) return;
      pw.autoUnlock = !1;
      const Pw = ww.createBuffer(1, 1, 22050);
      pw._scratchBuffer = Pw;
      const Uw = new AbortController;
      let Fw = "afterPaint";
      const Dw = () => {
          var Fw;
          if (pw._audioUnlocked) return;
          null === (Fw = pw._autoResume) || void 0 === Fw || Fw.call(pw);
          const Dw = ww.createBufferSource();
          Dw.buffer = Pw, Dw.connect(ww.destination), Dw.start(0), ww.resume().catch((() => {})), Dw.onended = () => {
            Dw.disconnect(0), pw._audioUnlocked = !0, Uw.abort();
            for (const ww of pw._howls) ww._emit("unlock")
          }
        },
        ow = () => {
          gw(), Dw()
        },
        Lw = Pw => {
          if (gw(), "inTap" === Fw) {
            if ("running" === ww.state) return;
            console.warn("A click's resume after its frame left Howler's context suspended, so this click resumes it"), Dw()
          } else "afterPaint" === Fw && (Fw = "queued", (0, uw.b)(Pw.timeStamp, (() => {
            Fw = "inTap", Dw()
          })))
        };
      for (const uw of ["touchstart", "touchend"]) document.addEventListener(uw, ow, {
        capture: !0,
        signal: Uw.signal
      });
      for (const uw of jw.b) document.addEventListener(uw, Lw, {
        capture: !0,
        signal: Uw.signal
      })
    });
    let Ww = 0;
    const nw = null === (Fw = pw._autoSuspend) || void 0 === Fw ? void 0 : Fw.bind(Dw.Howler);

    function sw() {
      Hw();
      const {
        ctx: ww,
        masterGain: Pw
      } = pw;
      return ww && Pw ? {
        ctx: ww,
        destination: Pw,
        holdAwake: ww => {
          var Pw, Uw;
          (Ww += ww ? 1 : -1, ww) ? null === (Pw = pw._autoResume) || void 0 === Pw || Pw.call(pw): null === (Uw = pw._autoSuspend) || void 0 === Uw || Uw.call(pw)
        },
        sleep: () => {
          var Pw;
          if (Ww > 0 || "suspending" === pw.state || "running" !== ww.state) return;
          aw(), null === (Pw = pw._autoSuspend) || void 0 === Pw || Pw.call(pw);
          const Uw = pw._suspendTimer;
          if (null === Uw || void 0 === Uw) return;
          clearTimeout(Uw), pw._suspendTimer = null, pw.state = "suspending";
          const Fw = () => {
            var ww, Pw;
            (pw.state = "suspended", pw._resumeAfterSuspend) && (delete pw._resumeAfterSuspend, null === (ww = pw._autoResume) || void 0 === ww || ww.call(pw), null === (Pw = pw._autoSuspend) || void 0 === Pw || Pw.call(pw))
          };
          ww.suspend().then(Fw, Fw)
        },
        wake: Aw
      } : null
    }

    function aw() {
      pw._suspendTimer && (clearTimeout(pw._suspendTimer), pw._suspendTimer = null)
    }

    function Aw() {
      const ww = pw.ctx;
      if (ww && "running" !== ww.state) {
        if ("suspending" === pw.state) return pw._resumeAfterSuspend = !0, void ww.resume().catch((() => {}));
        aw(), ww.resume().then(dw, (() => {}))
      }
    }

    function lw() {
      "suspending" !== pw.state ? dw() : pw._resumeAfterSuspend = !0
    }

    function dw() {
      var ww;
      pw.state = "running";
      for (const Pw of pw._howls) Pw._emit("resume");
      null === (ww = pw._autoSuspend) || void 0 === ww || ww.call(pw)
    }

    function Hw() {
      var ww;
      (pw.volume(), pw.ctx && pw.autoUnlock) && (null === (ww = pw._unlockAudio) || void 0 === ww || ww.call(pw))
    }
    nw && (pw._autoSuspend = () => Ww > 0 ? Dw.Howler : nw()), Promise.all([Uw.e(253), Uw.e(252)]).then((() => Uw(12765))).catch((ww => {
      console.error("Button click sound failed to load", ww)
    }))
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);