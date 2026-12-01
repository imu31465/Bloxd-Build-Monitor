export const id = 116;
export const ids = [116];
export const modules = {
  6131: (FF, jF, pF) => {
    pF.r(jF), pF.d(jF, {
      Howl: () => oF.Howl,
      Howler: () => oF.Howler,
      musicOutput: () => RF,
      readyAudioContext: () => DF,
      whenAudioOutput: () => sF
    });
    var HF, oF = pF(6140),
      vF = pF(5023),
      WF = pF(5835);
    const tF = oF.Howler;

    function KF() {
      var FF, jF;
      if (tF.ctx || !tF.usingWebAudio || "undefined" === typeof AudioContext || !(0, WF.f)()) return;
      const pF = navigator.audioSession;
      let HF;
      "auto" === (null === pF || void 0 === pF ? void 0 : pF.type) && (pF.type = "ambient");
      try {
        HF = new AudioContext({
          sampleRate: 44100
        })
      } catch {
        return
      }
      const oF = HF.createGain();
      oF.gain.setValueAtTime(tF._muted ? 0 : null !== (FF = tF._volume) && void 0 !== FF ? FF : 1, HF.currentTime), oF.connect(HF.destination), tF.ctx = HF, tF.masterGain = oF, null === (jF = tF._setup) || void 0 === jF || jF.call(tF)
    }
    tF._mobileUnloaded = !0;
    const zF = tF.volume.bind(oF.Howler);
    tF.volume = function() {
      return KF(), zF(...arguments)
    };
    const CF = tF.mute.bind(oF.Howler);
    tF.mute = FF => (KF(), CF(FF));
    const qF = oF.Howl.prototype,
      gF = qF.init;
    qF.init = function(FF) {
      return KF(), gF.call(this, FF)
    };
    let iF = [];
    const lF = tF._setup;

    function sF(FF) {
      tF.ctx && tF.masterGain ? FF() : iF.push(FF)
    }

    function ZF() {
      for (; tF._html5AudioPool.length < tF.html5PoolSize;) {
        const FF = new Audio;
        FF._unlocked = !0, tF._releaseHtml5Audio(FF)
      }
      for (const jF of tF._howls)
        if (!jF._webAudio)
          for (const pF of jF._getSoundIds()) {
            var FF;
            const HF = null === (FF = jF._soundById(pF)) || void 0 === FF ? void 0 : FF._node;
            HF && !HF._unlocked && (HF._unlocked = !0, HF.load())
          }
    }
    tF._setup = function() {
      if (null === lF || void 0 === lF || lF.call(this), tF.ctx && tF.masterGain && iF.length > 0) {
        const jF = iF;
        iF = [];
        for (const pF of jF) try {
          pF()
        } catch (FF) {
          console.error("Audio output waiter failed", FF)
        }
      }
    }, (0, WF.f)() && (tF._unlockAudio = () => {
      const FF = tF.ctx;
      if (tF._audioUnlocked || !FF) return;
      tF.autoUnlock = !1;
      const jF = FF.createBuffer(1, 1, 22050);
      tF._scratchBuffer = jF;
      const pF = new AbortController;
      let HF = "afterPaint";
      const oF = () => {
          var HF;
          if (tF._audioUnlocked) return;
          null === (HF = tF._autoResume) || void 0 === HF || HF.call(tF);
          const oF = FF.createBufferSource();
          oF.buffer = jF, oF.connect(FF.destination), oF.start(0), FF.resume().catch((() => {})), oF.onended = () => {
            oF.disconnect(0), tF._audioUnlocked = !0, pF.abort();
            for (const FF of tF._howls) FF._emit("unlock")
          }
        },
        KF = () => {
          ZF(), oF()
        },
        zF = jF => {
          if (ZF(), "inTap" === HF) {
            if ("running" === FF.state) return;
            console.warn("A click's resume after its frame left Howler's context suspended, so this click resumes it"), oF()
          } else "afterPaint" === HF && (HF = "queued", (0, vF.b)(jF.timeStamp, (() => {
            HF = "inTap", oF()
          })))
        };
      for (const vF of ["touchstart", "touchend"]) document.addEventListener(vF, KF, {
        capture: !0,
        signal: pF.signal
      });
      for (const vF of WF.c) document.addEventListener(vF, zF, {
        capture: !0,
        signal: pF.signal
      })
    });
    let yF = 0;
    const JF = null === (HF = tF._autoSuspend) || void 0 === HF ? void 0 : HF.bind(oF.Howler);

    function RF() {
      DF();
      const {
        ctx: FF,
        masterGain: jF
      } = tF;
      return FF && jF ? {
        ctx: FF,
        destination: jF,
        holdAwake: FF => {
          var jF, pF;
          (yF += FF ? 1 : -1, FF) ? null === (jF = tF._autoResume) || void 0 === jF || jF.call(tF): null === (pF = tF._autoSuspend) || void 0 === pF || pF.call(tF)
        },
        wake: () => {
          var jF;
          "running" !== FF.state && (null === (jF = tF._autoResume) || void 0 === jF || jF.call(tF), FF.resume().catch((() => {})))
        }
      } : null
    }

    function DF() {
      var FF;
      (tF.volume(), tF.ctx && tF.autoUnlock) && (null === (FF = tF._unlockAudio) || void 0 === FF || FF.call(tF))
    }
    JF && (tF._autoSuspend = () => yF > 0 ? oF.Howler : JF())
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);