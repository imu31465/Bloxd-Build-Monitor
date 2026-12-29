export const id = 57;
export const ids = [57];
export const modules = {
  8493: (kk, ek, Ck) => {
    Ck.r(ek), Ck.d(ek, {
      startMemoryDebug: () => lk
    });
    var Xk = Ck(3568),
      Sk = Ck(2417);
    const Tk = 6e4,
      wk = 5,
      ik = ["wasmMainMiB", "wasmWorkersMiB", "jsHeapMiB", "gpuMiB", "footprintMiB", "footprintBudgetMiB", "decodedAudioMiB", "recorderMiB", "storedChunks", "knownChunks", "liveParticleSystems", "renderDistance", "sheds", "gcFull60s", "gcHighS", "canvasMP", "msaa"];
    const Gk = 900,
      Vk = 30;
    const Yk = 2e3,
      dk = 20,
      uk = ["wasmMainMiB", "wasmWorkersMiB", "jsHeapMiB", "gpuMiB", "footprintMiB", "decodedAudioMiB", "storedChunks"];
    class Kk {
      constructor(kk) {
        this.startMs = kk, this.peak = new Map, this.samples = 0, this.inGameMs = null, this.inGameFootprintMiB = null, this.inGameGpuMiB = null
      }
      sample(kk) {
        this.samples++;
        for (const Ck of uk) {
          const Xk = Qk(kk[Ck]);
          var ek;
          if (null !== Xk) this.peak.set(Ck, Math.max(null !== (ek = this.peak.get(Ck)) && void 0 !== ek ? ek : Xk, Xk))
        }
      }
      inGame(kk, ek) {
        this.sample(ek), null === this.inGameMs && (this.inGameMs = kk, this.inGameFootprintMiB = Qk(ek.footprintMiB), this.inGameGpuMiB = Qk(ek.gpuMiB))
      }
      due(kk) {
        return null !== this.inGameMs ? kk - this.inGameMs >= 6e4 ? "settled" : null : kk - this.startMs >= 3e5 ? "unplayable" : null
      }
      line(kk, ek) {
        const Ck = [`join peak (${kk}): joinS=${Jk(ek-this.startMs)}`];
        null !== this.inGameMs && Ck.push(`inGameS=${Jk(this.inGameMs-this.startMs)}`), null !== this.inGameFootprintMiB && Ck.push(`inGameFootprintMiB=${this.inGameFootprintMiB}`), null !== this.inGameGpuMiB && Ck.push(`inGameGpuMiB=${this.inGameGpuMiB}`), Ck.push(`samples=${this.samples}`);
        for (const Xk of uk) {
          const kk = this.peak.get(Xk);
          void 0 !== kk && Ck.push(`${Xk}=${kk}`)
        }
        return Ck.join(" ")
      }
    }

    function Qk(kk) {
      return "number" === typeof kk && Number.isFinite(kk) ? kk : null
    }

    function Jk(kk) {
      return Math.round(kk / 100) / 10
    }
    var Pk = Ck(21),
      xk = Ck(1218),
      ck = Ck(26);
    const Ak = [];
    let yk = 0,
      Uk = null,
      Rk = 0;

    function lk() {
      (0, Sk.r)() && (0, Sk.z)(fk), nk(), setInterval(nk, Tk),
        function() {
          let kk = Pk.b.get("gameState");
          (0, Pk.j)(kk) && ak();
          ck.k.subscribe("appManagerUpdated|gameState", (ek => {
            const Ck = function(kk, ek, Ck, Xk) {
              return Xk.loading(ek) && !Xk.loading(kk) ? Ck ? "restart" : "start" : Ck ? Xk.inGame(ek) ? "inGame" : Xk.loading(ek) ? null : "end" : null
            }(kk, ek, null !== Uk, Zk);
            if (kk = ek, "restart" !== Ck && "end" !== Ck || qk("left"), "start" === Ck || "restart" === Ck) ak();
            else if ("inGame" === Ck) {
              var Xk;
              null === (Xk = Uk) || void 0 === Xk || Xk.peak.inGame(performance.now(), pk().snapshot)
            }
          }))
        }()
    }

    function pk() {
      var kk;
      const {
        client: ek,
        playedS: Ck,
        snapshot: Sk
      } = (0, xk.r)(), Tk = null !== (kk = Sk.wasmMainMiB) && void 0 !== kk ? kk : function() {
        try {
          return (0, xk.cb)((0, Xk.p)().buffer.byteLength)
        } catch {
          return null
        }
      }();
      return {
        client: ek,
        playedS: Ck,
        hidden: document.hidden,
        snapshot: {
          ...Sk,
          wasmMainMiB: Tk
        }
      }
    }

    function nk() {
      const kk = pk(),
        ek = function(kk) {
          let {
            client: ek,
            playedS: Ck,
            hidden: Xk,
            snapshot: Sk
          } = kk;
          const Tk = [`client=${null!==ek&&void 0!==ek?ek:"none"}`];
          null !== Ck && Tk.push(`playedS=${Ck}`);
          const wk = Sk.pageAgeS;
          "number" === typeof wk && Tk.push(`pageAgeS=${wk}`), Tk.push("hidden=" + (Xk ? 1 : 0));
          for (const Vk of ik) {
            const kk = Sk[Vk];
            "number" === typeof kk && Number.isFinite(kk) && Tk.push(`${Vk}=${kk}`)
          }
          const Gk = Sk.recState;
          return "string" === typeof Gk && Tk.push(`recState=${Gk}`), Tk.join(" ")
        }(kk);
      if (!(0, Sk.r)()) return void(0, Sk.i)("memory", ek);
      Ak.push(ek);
      const Ck = yk < Vk && function(kk) {
        let {
          client: ek,
          playedS: Ck,
          hidden: Xk,
          snapshot: Sk
        } = kk;
        return "home" === ek && !0 === Sk.afterJoin && !Xk && null !== Ck && Ck < Gk
      }(kk);
      Ck && yk++, (Ck || Ak.length >= wk) && fk()
    }

    function fk() {
      for (const kk of Ak.splice(0))(0, Sk.i)("memory", kk)
    }
    const Zk = {
      loading: Pk.j,
      inGame: kk => "inGame" === kk
    };

    function ak() {
      if (Rk >= dk) return;
      const kk = new Kk(performance.now());
      kk.sample(pk().snapshot);
      const ek = setInterval((() => {
        kk.sample(pk().snapshot);
        const ek = kk.due(performance.now());
        null !== ek && qk(ek)
      }), Yk);
      Uk = {
        peak: kk,
        timer: ek
      }
    }

    function qk(kk) {
      null !== Uk && (clearInterval(Uk.timer), Rk++, (0, Sk.i)("memory", Uk.peak.line(kk, performance.now())), Uk = null)
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);