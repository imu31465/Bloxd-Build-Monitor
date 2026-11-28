export const id = 111;
export const ids = [110, 111];
export const modules = {
  37829: (tt, jt, bt) => {
    bt.r(jt), bt.d(jt, {
      countDecodesAs: () => Vt,
      decodedAudio: () => pt
    });
    var dt = bt(4071),
      qt = bt(5645);
    const Kt = qt.Howler,
      Wt = new Map;
    let Dt = 0;
    const Qt = {
        song: 0,
        sound: 0
      },
      Ct = new WeakMap,
      Jt = new WeakSet;

    function Vt(tt, jt) {
      return Ct.set(tt, jt), tt
    }

    function pt() {
      return {
        bytes: Dt,
        songsDecoded: Qt.song,
        soundsDecoded: Qt.sound
      }
    }

    function It(tt) {
      if (Jt.has(tt)) return;
      Jt.add(tt);
      const jt = 1 === tt.decodeAudioData.length,
        bt = tt.decodeAudioData.bind(tt);
      tt.decodeAudioData = (tt, dt, qt) => {
        const Jt = tt => {
          const jt = Kt._howls.filter((tt => "loaded" !== tt._state));
          try {
            null === dt || void 0 === dt || dt(tt)
          } finally {
            const bt = jt.find((tt => "loaded" === tt._state));
            void 0 !== bt && "string" === typeof bt._src && function(tt, jt, bt) {
              var dt;
              Dt += bt - (null !== (dt = Wt.get(jt)) && void 0 !== dt ? dt : 0), Wt.set(jt, bt);
              const qt = Ct.get(tt);
              void 0 !== qt && Qt[qt]++
            }(bt, bt._src, tt.length * tt.numberOfChannels * Float32Array.BYTES_PER_ELEMENT)
          }
          return tt
        };
        if (!jt) return bt(tt, Jt, qt);
        const Vt = bt(tt).then(Jt);
        return Vt.catch((tt => {
          null === qt || void 0 === qt || qt(tt)
        })), Vt
      }
    }(0, dt.e)(pt);
    const Tt = qt.Howl.prototype,
      nt = Tt.init;
    Tt.init = function(tt) {
      return qt.Howler.volume(), Kt.ctx && It(Kt.ctx), nt.call(this, tt)
    };
    const ot = Tt.unload;
    Tt.unload = function() {
      const tt = this._src,
        jt = ot.call(this);
      if ("string" !== typeof tt) return jt;
      const bt = Wt.get(tt);
      return void 0 !== bt && function(tt) {
        return !Kt._howls.some((jt => jt._src === tt || "string" === typeof jt._src && tt.indexOf(jt._src) >= 0))
      }(tt) && (Wt.delete(tt), Dt -= bt), jt
    }
  },
  5645: (tt, jt, bt) => {
    bt.r(jt), bt.d(jt, {
      Howl: () => qt.Howl,
      Howler: () => qt.Howler,
      musicOutput: () => ot,
      readyAudioContext: () => rt
    });
    var dt, qt = bt(5648),
      Kt = bt(4690),
      Wt = bt(5390);
    const Dt = qt.Howler;

    function Qt() {
      var tt, jt;
      if (Dt.ctx || !Dt.usingWebAudio || "undefined" === typeof AudioContext || !(0, Wt.i)()) return;
      const bt = navigator.audioSession;
      let dt;
      "auto" === (null === bt || void 0 === bt ? void 0 : bt.type) && (bt.type = "ambient");
      try {
        dt = new AudioContext({
          sampleRate: 44100
        })
      } catch {
        return
      }
      const qt = dt.createGain();
      qt.gain.setValueAtTime(Dt._muted ? 0 : null !== (tt = Dt._volume) && void 0 !== tt ? tt : 1, dt.currentTime), qt.connect(dt.destination), Dt.ctx = dt, Dt.masterGain = qt, null === (jt = Dt._setup) || void 0 === jt || jt.call(Dt)
    }
    Dt._mobileUnloaded = !0;
    const Ct = Dt.volume.bind(qt.Howler);
    Dt.volume = function() {
      return Qt(), Ct(...arguments)
    };
    const Jt = Dt.mute.bind(qt.Howler);
    Dt.mute = tt => (Qt(), Jt(tt));
    const Vt = qt.Howl.prototype,
      pt = Vt.init;

    function It() {
      for (; Dt._html5AudioPool.length < Dt.html5PoolSize;) {
        const tt = new Audio;
        tt._unlocked = !0, Dt._releaseHtml5Audio(tt)
      }
      for (const jt of Dt._howls)
        if (!jt._webAudio)
          for (const bt of jt._getSoundIds()) {
            var tt;
            const dt = null === (tt = jt._soundById(bt)) || void 0 === tt ? void 0 : tt._node;
            dt && !dt._unlocked && (dt._unlocked = !0, dt.load())
          }
    }
    Vt.init = function(tt) {
      return Qt(), pt.call(this, tt)
    }, (0, Wt.i)() && (Dt._unlockAudio = () => {
      const tt = Dt.ctx;
      if (Dt._audioUnlocked || !tt) return;
      Dt.autoUnlock = !1;
      const jt = tt.createBuffer(1, 1, 22050);
      Dt._scratchBuffer = jt;
      const bt = new AbortController;
      let dt = "afterPaint";
      const qt = () => {
          var dt;
          if (Dt._audioUnlocked) return;
          null === (dt = Dt._autoResume) || void 0 === dt || dt.call(Dt);
          const qt = tt.createBufferSource();
          qt.buffer = jt, qt.connect(tt.destination), qt.start(0), tt.resume().catch((() => {})), qt.onended = () => {
            qt.disconnect(0), Dt._audioUnlocked = !0, bt.abort();
            for (const tt of Dt._howls) tt._emit("unlock")
          }
        },
        Qt = () => {
          It(), qt()
        },
        Ct = jt => {
          if (It(), "inTap" === dt) {
            if ("running" === tt.state) return;
            console.warn("A click's resume after its frame left Howler's context suspended, so this click resumes it"), qt()
          } else "afterPaint" === dt && (dt = "queued", (0, Kt.b)(jt.timeStamp, (() => {
            dt = "inTap", qt()
          })))
        };
      for (const Kt of ["touchstart", "touchend"]) document.addEventListener(Kt, Qt, {
        capture: !0,
        signal: bt.signal
      });
      for (const Kt of Wt.c) document.addEventListener(Kt, Ct, {
        capture: !0,
        signal: bt.signal
      })
    });
    let Tt = 0;
    const nt = null === (dt = Dt._autoSuspend) || void 0 === dt ? void 0 : dt.bind(qt.Howler);

    function ot() {
      rt();
      const {
        ctx: tt,
        masterGain: jt
      } = Dt;
      return tt && jt ? {
        ctx: tt,
        destination: jt,
        holdAwake: tt => {
          var jt, bt;
          (Tt += tt ? 1 : -1, tt) ? null === (jt = Dt._autoResume) || void 0 === jt || jt.call(Dt): null === (bt = Dt._autoSuspend) || void 0 === bt || bt.call(Dt)
        },
        wake: () => {
          var jt;
          "running" !== tt.state && (null === (jt = Dt._autoResume) || void 0 === jt || jt.call(Dt), tt.resume().catch((() => {})))
        }
      } : null
    }

    function rt() {
      var tt;
      (Dt.volume(), Dt.ctx && Dt.autoUnlock) && (null === (tt = Dt._unlockAudio) || void 0 === tt || tt.call(Dt))
    }
    nt && (Dt._autoSuspend = () => Tt > 0 ? qt.Howler : nt())
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);