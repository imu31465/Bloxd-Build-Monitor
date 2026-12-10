export const id = 130;
export const ids = [127, 130];
export const modules = {
  40242: (ff, tf, If) => {
    If.r(tf), If.d(tf, {
      recoverAudio: () => Ef
    });
    var bf = If(5750),
      ef = If(7033),
      Lf = If(6453);
    let nf = null;

    function Ef(ff) {
      var tf;
      const If = ef.howlerOutput.ctx;
      if (!If) return;
      if (null === (tf = nf) || void 0 === tf || tf.abort(), nf = null, "hidden" !== document.visibilityState && ("running" === If.state ? (0, ef.howlerResumed)() : (0, ef.resumeHowler)(), ff()), "running" === If.state) return;
      const Ef = new AbortController;
      nf = Ef;
      const af = ff => {
        "running" !== If.state ? (0, bf.b)(ff.timeStamp, ef.resumeHowler) : Ef.abort()
      };
      for (const bf of Lf.i) document.addEventListener(bf, af, {
        capture: !0,
        signal: Ef.signal
      });
      If.addEventListener("statechange", (() => {
        "running" === If.state && Ef.abort()
      }), {
        signal: Ef.signal
      })
    }
  },
  7033: (ff, tf, If) => {
    If.r(tf), If.d(tf, {
      Howl: () => ef.Howl,
      Howler: () => ef.Howler,
      howlerOutput: () => af,
      howlerResumed: () => kf,
      musicOutput: () => rf,
      readyAudioContext: () => lf,
      resumeHowler: () => Of,
      whenAudioOutput: () => Cf
    });
    var bf, ef = If(7042),
      Lf = If(5750),
      nf = If(6453);
    const Ef = ef.Howler,
      af = Ef;

    function df() {
      var ff, tf;
      if (Ef.ctx || !Ef.usingWebAudio || "undefined" === typeof AudioContext || !(0, nf.n)()) return;
      const If = navigator.audioSession;
      let bf;
      "auto" === (null === If || void 0 === If ? void 0 : If.type) && (If.type = "ambient");
      try {
        bf = new AudioContext({
          sampleRate: 44100
        })
      } catch {
        return
      }
      const ef = bf.createGain();
      ef.gain.setValueAtTime(Ef._muted ? 0 : null !== (ff = Ef._volume) && void 0 !== ff ? ff : 1, bf.currentTime), ef.connect(bf.destination), Ef.ctx = bf, Ef.masterGain = ef, null === (tf = Ef._setup) || void 0 === tf || tf.call(Ef)
    }
    Ef._mobileUnloaded = !0;
    const sf = Ef.volume.bind(ef.Howler);
    Ef.volume = function() {
      return df(), sf(...arguments)
    };
    const Df = Ef.mute.bind(ef.Howler);
    Ef.mute = ff => (df(), Df(ff));
    const zf = ef.Howl.prototype,
      uf = zf.init;
    zf.init = function(ff) {
      return df(), uf.call(this, ff)
    };
    let Xf = [];
    const of = Ef._setup;

    function Cf(ff) {
      Ef.ctx && Ef.masterGain ? ff() : Xf.push(ff)
    }

    function wf() {
      for (; Ef._html5AudioPool.length < Ef.html5PoolSize;) {
        const ff = new Audio;
        ff._unlocked = !0, Ef._releaseHtml5Audio(ff)
      }
      for (const tf of Ef._howls)
        if (!tf._webAudio)
          for (const If of tf._getSoundIds()) {
            var ff;
            const bf = null === (ff = tf._soundById(If)) || void 0 === ff ? void 0 : ff._node;
            bf && !bf._unlocked && (bf._unlocked = !0, bf.load())
          }
    }
    Ef._setup = function() {
      if (null === of || void 0 === of || of.call(this), Ef.ctx && Ef.masterGain && Xf.length > 0) {
        const tf = Xf;
        Xf = [];
        for (const If of tf) try {
          If()
        } catch (ff) {
          console.error("Audio output waiter failed", ff)
        }
      }
    }, (0, nf.n)() && (Ef._unlockAudio = () => {
      const ff = Ef.ctx;
      if (Ef._audioUnlocked || !ff) return;
      Ef.autoUnlock = !1;
      const tf = ff.createBuffer(1, 1, 22050);
      Ef._scratchBuffer = tf;
      const If = new AbortController;
      let bf = "afterPaint";
      const ef = () => {
          var bf;
          if (Ef._audioUnlocked) return;
          null === (bf = Ef._autoResume) || void 0 === bf || bf.call(Ef);
          const ef = ff.createBufferSource();
          ef.buffer = tf, ef.connect(ff.destination), ef.start(0), ff.resume().catch((() => {})), ef.onended = () => {
            ef.disconnect(0), Ef._audioUnlocked = !0, If.abort();
            for (const ff of Ef._howls) ff._emit("unlock")
          }
        },
        af = () => {
          wf(), ef()
        },
        df = tf => {
          if (wf(), "inTap" === bf) {
            if ("running" === ff.state) return;
            console.warn("A click's resume after its frame left Howler's context suspended, so this click resumes it"), ef()
          } else "afterPaint" === bf && (bf = "queued", (0, Lf.b)(tf.timeStamp, (() => {
            bf = "inTap", ef()
          })))
        };
      for (const Lf of ["touchstart", "touchend"]) document.addEventListener(Lf, af, {
        capture: !0,
        signal: If.signal
      });
      for (const Lf of nf.e) document.addEventListener(Lf, df, {
        capture: !0,
        signal: If.signal
      })
    });
    let Uf = 0;
    const Jf = null === (bf = Ef._autoSuspend) || void 0 === bf ? void 0 : bf.bind(ef.Howler);

    function rf() {
      lf();
      const {
        ctx: ff,
        masterGain: tf
      } = Ef;
      return ff && tf ? {
        ctx: ff,
        destination: tf,
        holdAwake: ff => {
          var tf, If;
          (Uf += ff ? 1 : -1, ff) ? null === (tf = Ef._autoResume) || void 0 === tf || tf.call(Ef): null === (If = Ef._autoSuspend) || void 0 === If || If.call(Ef)
        },
        sleep: () => {
          var tf;
          if (Uf > 0 || "suspending" === Ef.state || "running" !== ff.state) return;
          Tf(), null === (tf = Ef._autoSuspend) || void 0 === tf || tf.call(Ef);
          const If = Ef._suspendTimer;
          if (null === If || void 0 === If) return;
          clearTimeout(If), Ef._suspendTimer = null, Ef.state = "suspending";
          const bf = () => {
            var ff, tf;
            (Ef.state = "suspended", Ef._resumeAfterSuspend) && (delete Ef._resumeAfterSuspend, null === (ff = Ef._autoResume) || void 0 === ff || ff.call(Ef), null === (tf = Ef._autoSuspend) || void 0 === tf || tf.call(Ef))
          };
          ff.suspend().then(bf, bf)
        },
        wake: Of
      } : null
    }

    function Tf() {
      Ef._suspendTimer && (clearTimeout(Ef._suspendTimer), Ef._suspendTimer = null)
    }

    function Of() {
      const ff = Ef.ctx;
      if (ff && "running" !== ff.state) {
        if ("suspending" === Ef.state) return Ef._resumeAfterSuspend = !0, void ff.resume().catch((() => {}));
        Tf(), ff.resume().then(Kf, (() => {}))
      }
    }

    function kf() {
      "suspending" !== Ef.state ? Kf() : Ef._resumeAfterSuspend = !0
    }

    function Kf() {
      var ff;
      Ef.state = "running";
      for (const tf of Ef._howls) tf._emit("resume");
      null === (ff = Ef._autoSuspend) || void 0 === ff || ff.call(Ef)
    }

    function lf() {
      var ff;
      (Ef.volume(), Ef.ctx && Ef.autoUnlock) && (null === (ff = Ef._unlockAudio) || void 0 === ff || ff.call(Ef))
    }
    Jf && (Ef._autoSuspend = () => Uf > 0 ? ef.Howler : Jf())
  }
};
Object.freeze(modules);
for (const ff in modules) Object.freeze(modules[ff]);