export const id = 58;
export const ids = [58];
export const modules = {
  7703: (kk, Rk, jk) => {
    jk.r(Rk), jk.d(Rk, {
      startMemoryDebug: () => qk
    });
    var rk = jk(3369),
      Yk = jk(1720);
    const Qk = 6e4,
      wk = 5,
      Tk = ["wasmMainMiB", "wasmWorkersMiB", "jsHeapMiB", "gpuMiB", "footprintMiB", "footprintBudgetMiB", "decodedAudioMiB", "recorderMiB", "storedChunks", "knownChunks", "liveParticleSystems", "renderDistance", "sheds", "gcFull60s", "gcHighS", "canvasMP", "msaa"];
    const ck = 900,
      yk = 30;
    const Uk = 2e3,
      Ak = 20,
      Ck = ["wasmMainMiB", "wasmWorkersMiB", "jsHeapMiB", "gpuMiB", "footprintMiB", "decodedAudioMiB", "storedChunks"];
    class Ek {
      constructor(kk) {
        this.startMs = kk, this.peak = new Map, this.samples = 0, this.inGameMs = null, this.inGameFootprintMiB = null, this.inGameGpuMiB = null
      }
      sample(kk) {
        this.samples++;
        for (const jk of Ck) {
          const rk = Gk(kk[jk]);
          var Rk;
          if (null !== rk) this.peak.set(jk, Math.max(null !== (Rk = this.peak.get(jk)) && void 0 !== Rk ? Rk : rk, rk))
        }
      }
      inGame(kk, Rk) {
        this.sample(Rk), null === this.inGameMs && (this.inGameMs = kk, this.inGameFootprintMiB = Gk(Rk.footprintMiB), this.inGameGpuMiB = Gk(Rk.gpuMiB))
      }
      due(kk) {
        return null !== this.inGameMs ? kk - this.inGameMs >= 6e4 ? "settled" : null : kk - this.startMs >= 3e5 ? "unplayable" : null
      }
      line(kk, Rk) {
        const jk = [`join peak (${kk}): joinS=${Lk(Rk-this.startMs)}`];
        null !== this.inGameMs && jk.push(`inGameS=${Lk(this.inGameMs-this.startMs)}`), null !== this.inGameFootprintMiB && jk.push(`inGameFootprintMiB=${this.inGameFootprintMiB}`), null !== this.inGameGpuMiB && jk.push(`inGameGpuMiB=${this.inGameGpuMiB}`), jk.push(`samples=${this.samples}`);
        for (const rk of Ck) {
          const kk = this.peak.get(rk);
          void 0 !== kk && jk.push(`${rk}=${kk}`)
        }
        return jk.join(" ")
      }
    }

    function Gk(kk) {
      return "number" === typeof kk && Number.isFinite(kk) ? kk : null
    }

    function Lk(kk) {
      return Math.round(kk / 100) / 10
    }
    var Dk = jk(21),
      bk = jk(1239),
      Bk = jk(29);
    const Ik = [];
    let dk = 0,
      lk = null,
      Sk = 0;

    function qk() {
      (0, Yk.v)() && (0, Yk.C)(ak), Kk(), setInterval(Kk, Qk),
        function() {
          let kk = Dk.c.get("gameState");
          (0, Dk.j)(kk) && zk();
          Bk.l.subscribe("appManagerUpdated|gameState", (Rk => {
            const jk = function(kk, Rk, jk, rk) {
              return rk.loading(Rk) && !rk.loading(kk) ? jk ? "restart" : "start" : jk ? rk.inGame(Rk) ? "inGame" : rk.loading(Rk) ? null : "end" : null
            }(kk, Rk, null !== lk, pk);
            if (kk = Rk, "restart" !== jk && "end" !== jk || Fk("left"), "start" === jk || "restart" === jk) zk();
            else if ("inGame" === jk) {
              var rk;
              null === (rk = lk) || void 0 === rk || rk.peak.inGame(performance.now(), nk().snapshot)
            }
          }))
        }()
    }

    function nk() {
      var kk;
      const {
        client: Rk,
        playedS: jk,
        snapshot: Yk
      } = (0, bk.v)(), Qk = null !== (kk = Yk.wasmMainMiB) && void 0 !== kk ? kk : function() {
        try {
          return (0, bk.bb)((0, rk.o)().buffer.byteLength)
        } catch {
          return null
        }
      }();
      return {
        client: Rk,
        playedS: jk,
        hidden: document.hidden,
        snapshot: {
          ...Yk,
          wasmMainMiB: Qk
        }
      }
    }

    function Kk() {
      const kk = nk(),
        Rk = function(kk) {
          let {
            client: Rk,
            playedS: jk,
            hidden: rk,
            snapshot: Yk
          } = kk;
          const Qk = [`client=${null!==Rk&&void 0!==Rk?Rk:"none"}`];
          null !== jk && Qk.push(`playedS=${jk}`);
          const wk = Yk.pageAgeS;
          "number" === typeof wk && Qk.push(`pageAgeS=${wk}`), Qk.push("hidden=" + (rk ? 1 : 0));
          for (const yk of Tk) {
            const kk = Yk[yk];
            "number" === typeof kk && Number.isFinite(kk) && Qk.push(`${yk}=${kk}`)
          }
          const ck = Yk.recState;
          return "string" === typeof ck && Qk.push(`recState=${ck}`), Qk.join(" ")
        }(kk);
      if (!(0, Yk.v)()) return void(0, Yk.k)("memory", Rk);
      Ik.push(Rk);
      const jk = dk < yk && function(kk) {
        let {
          client: Rk,
          playedS: jk,
          hidden: rk,
          snapshot: Yk
        } = kk;
        return "home" === Rk && !0 === Yk.afterJoin && !rk && null !== jk && jk < ck
      }(kk);
      jk && dk++, (jk || Ik.length >= wk) && ak()
    }

    function ak() {
      for (const kk of Ik.splice(0))(0, Yk.k)("memory", kk)
    }
    const pk = {
      loading: Dk.j,
      inGame: kk => "inGame" === kk
    };

    function zk() {
      if (Sk >= Ak) return;
      const kk = new Ek(performance.now());
      kk.sample(nk().snapshot);
      const Rk = setInterval((() => {
        kk.sample(nk().snapshot);
        const Rk = kk.due(performance.now());
        null !== Rk && Fk(Rk)
      }), Uk);
      lk = {
        peak: kk,
        timer: Rk
      }
    }

    function Fk(kk) {
      null !== lk && (clearInterval(lk.timer), Sk++, (0, Yk.k)("memory", lk.peak.line(kk, performance.now())), lk = null)
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);