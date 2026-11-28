export const id = 112;
export const ids = [110, 111, 112];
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
  37853: (tt, jt, bt) => {
    async function dt(tt) {
      const jt = await fetch(tt, {
        priority: "low"
      });
      if (!jt.ok) throw new Error(`Fetching ${tt} failed: HTTP ${jt.status}`);
      const bt = jt.body.getReader();
      for (; !(await bt.read()).done;);
    }
    bt.d(jt, {
      e: () => dt
    })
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
  },
  37846: (tt, jt, bt) => {
    function dt(tt, jt) {
      let {
        afterJoin: bt,
        joining: dt,
        idle: qt,
        fetchFile: Kt,
        Gt: Wt = () => !1
      } = jt;
      const Dt = jt => {
        jt >= tt.length || Wt() || bt((() => {
          qt((() => {
            Wt() || (dt() ? Dt(jt) : Kt(tt[jt]).catch((() => {})).finally((() => {
              Dt(jt + 1)
            })))
          }))
        }))
      };
      Dt(0)
    }
    bt.d(jt, {
      e: () => dt
    })
  },
  37840: (tt, jt, bt) => {
    bt.d(jt, {
      b: () => dt
    });
    const dt = new Set(["gunSemiAutomatic", "gunSubmachineGun", "gunShotgun", "gunRifle", "gunPistol", "gunMisc", "step", "dig", "randomItems", "randomExp", "randomCash", "randomFallsmall", "note", "rpg", "phoneAndMoney"])
  },
  37856: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => Kt,
      e: () => Dt,
      f: () => Wt
    });
    const dt = 4;
    let qt = null;

    function Kt(tt) {
      return qt = tt, () => {
        qt === tt && (qt = null)
      }
    }

    function Wt() {
      return null !== qt
    }

    function Dt(tt, jt, bt, Kt) {
      const Wt = function(tt, jt) {
        return "randomCannon" === tt || "randomFirecracker" === tt ? "explosion" : tt.startsWith("gun") ? /_shot_|^headshot/.test(jt) ? "combat" : null : tt.startsWith("mob") ? "creature" : /^(hit\d*|bow|successfulBowHit)$/.test(jt) ? "combat" : /^(chestOpen|chestClose|doorOpen|doorClose|trapdoorOpen)/.test(jt) ? "container" : null
      }(tt, jt);
      if (null === Wt || !qt) return;
      bt * bt + Kt * Kt >= dt && qt(Wt, Math.PI / 2 - Math.atan2(Kt, bt))
    }
  },
  37851: (tt, jt, bt) => {
    bt.d(jt, {
      e: () => Jt,
      f: () => Vt
    });
    var dt = bt(16),
      qt = bt(37816),
      Kt = bt(792),
      Wt = bt(37853),
      Dt = bt(5645),
      Qt = bt(242),
      Ct = bt(37846);
    const Jt = {
        afterJoin: tt => {
          (0, Kt.d)(dt.e.get("gameState"), tt)
        },
        joining: () => (0, Kt.h)(dt.e.get("gameState")),
        idle: Qt.c
      },
      Vt = function(tt) {
        const jt = new Set,
          bt = new Set,
          dt = jt => jt.flatMap((jt => {
            const bt = (dt = (0, qt.p)(jt).src, Kt = tt.canPlay, dt.find((tt => {
              var jt;
              const bt = null === (jt = /\.([^.]+)$/.exec(tt.split("?", 1)[0])) || void 0 === jt ? void 0 : jt[1];
              return void 0 !== bt && Kt(bt.toLowerCase())
            })));
            var dt, Kt;
            return void 0 === bt ? [] : [bt]
          }));
        return Kt => {
          var Wt;
          const Dt = (0, qt.h)(Kt),
            Qt = [];
          jt.has(Dt) || (jt.add(Dt), Qt.push(...dt((0, qt.i)(Dt).filter((tt => tt !== Kt)))));
          const [Jt, Vt] = null !== (Wt = [...qt.d].find((tt => {
            let [, jt] = tt;
            return jt.includes(Dt)
          }))) && void 0 !== Wt ? Wt : [void 0, []];
          if (void 0 !== Jt && !bt.has(Jt)) {
            bt.add(Jt);
            for (const tt of Vt) jt.has(tt) || (jt.add(tt), Qt.push(...dt((0, qt.i)(tt))))
          }
          Qt.length > 0 && (0, Ct.e)(Qt, tt)
        }
      }({
        ...Jt,
        fetchFile: Wt.e,
        canPlay: tt => !!Dt.Howler.codecs(tt)
      })
  },
  37836: (tt, jt, bt) => {
    bt.d(jt, {
      b: () => Wt,
      c: () => qt,
      g: () => dt
    });

    function dt(tt) {
      return tt.replace(/[_\-\s]*\d+$/, "") || tt
    }

    function qt(tt, jt, bt) {
      return bt <= 0 ? 0 : tt * bt / Math.max(jt, bt)
    }

    function Kt(tt, jt) {
      const bt = tt.getDurationMs();
      return bt > 0 ? tt.loudness * Math.max(0, 1 - (jt - tt.startMs) / bt) : 0
    }
    class Wt {
      constructor() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 24,
          jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 6;
        this.maxVoices = tt, this.maxPerGroup = jt, this.voices = []
      }
      admit(tt) {
        if (this.voices = this.voices.filter((tt => tt.isAlive())), null !== tt.group) {
          const jt = this.voices.filter((jt => jt.group === tt.group));
          if (jt.length >= this.maxPerGroup && !this.dropLeastWorth(jt, tt)) return !1
        }
        return !(this.voices.length >= this.maxVoices && !this.dropLeastWorth(this.voices, tt)) && (this.voices.push(tt), !0)
      }
      dropLeastWorth(tt, jt) {
        let bt = null,
          dt = 1 / 0;
        for (const qt of tt) {
          if (!qt.canStop()) continue;
          const tt = Kt(qt, jt.startMs);
          tt < dt && (bt = qt, dt = tt)
        }
        return !(!bt || jt.loudness < dt) && (this.voices.splice(this.voices.indexOf(bt), 1), bt.stop(), !0)
      }
    }
  },
  37872: (tt, jt, bt) => {
    bt.d(jt, {
      b: () => Kt,
      f: () => Wt,
      i: () => dt
    });
    class dt {
      constructor(tt) {
        this.multipliers = {}, this._onUpdate = void 0, this._onUpdate = tt
      }
      setMultiplierType(tt, jt) {
        var bt;
        this.multipliers[tt] = jt, null === (bt = this._onUpdate) || void 0 === bt || bt.call(this)
      }
      removeMultiplier(tt) {
        var jt;
        delete this.multipliers[tt], null === (jt = this._onUpdate) || void 0 === jt || jt.call(this)
      }
      getMultiplierType(tt) {
        return this.multipliers[tt]
      }
      getTotalMultipliedVal() {
        let tt = 1;
        for (const jt in this.multipliers) tt *= this.multipliers[jt];
        return tt
      }
    }
    class qt {
      constructor() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        this.booleans = {}, this._onUpdate = void 0, this._onUpdate = tt
      }
      setBooleanType(tt, jt) {
        const bt = this._getTotalBooleanVal();
        this.booleans[tt] = !!jt;
        const dt = this.getTotalBooleanVal();
        var qt;
        dt !== bt && (null === (qt = this._onUpdate) || void 0 === qt || qt.call(this, dt, this.booleans));
        return dt
      }
      removeBoolean(tt) {
        const jt = this._getTotalBooleanVal();
        delete this.booleans[tt];
        const bt = this._getTotalBooleanVal();
        var dt;
        null !== bt && bt !== jt && (null === (dt = this._onUpdate) || void 0 === dt || dt.call(this, bt, this.booleans));
        return null !== bt && void 0 !== bt && bt
      }
      getBooleanType(tt) {
        return this.booleans[tt]
      }
      getTotalBooleanVal() {
        throw new Error("This is an abstract class, use BooleanAndCombinator")
      }
      forceUpdate() {
        var tt;
        null === (tt = this._onUpdate) || void 0 === tt || tt.call(this, this.getTotalBooleanVal(), this.booleans)
      }
      _getTotalBooleanVal() {
        throw new Error("This is an abstract class, use BooleanAndCombinator")
      }
    }
    class Kt extends qt {
      getTotalBooleanVal() {
        const tt = this._getTotalBooleanVal();
        if (null === tt) throw new Error("Should not be gotten before at least 1 type has been initialised");
        return tt
      }
      _getTotalBooleanVal() {
        let tt = !1,
          jt = !0;
        for (const bt in this.booleans) tt = !0, jt &&= this.booleans[bt];
        return tt ? jt : null
      }
    }
    class Wt extends qt {
      getTotalBooleanVal() {
        const tt = this._getTotalBooleanVal();
        if (null === tt) throw new Error("Should not be gotten before at least 1 type has been initialised");
        return tt
      }
      _getTotalBooleanVal() {
        let tt = !1,
          jt = !1;
        for (const bt in this.booleans) tt = !0, jt ||= this.booleans[bt];
        return tt ? jt : null
      }
    }
  },
  37864: (tt, jt, bt) => {
    bt.d(jt, {
      e: () => Kt,
      i: () => dt,
      k: () => qt
    });
    const dt = 15,
      qt = 3,
      Kt = 30
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);