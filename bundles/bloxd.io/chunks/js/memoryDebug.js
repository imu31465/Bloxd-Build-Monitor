export const id = 58;
export const ids = [58];
export const modules = {
  7868: (UU, jU, eU) => {
    eU.r(jU), eU.d(jU, {
      startMemoryDebug: () => LU
    });
    var nU = eU(3467),
      FU = eU(1731);
    const OU = 6e4,
      pU = 5,
      KU = ["wasmMainMiB", "wasmWorkersMiB", "jsHeapMiB", "gpuMiB", "footprintMiB", "footprintBudgetMiB", "decodedAudioMiB", "recorderMiB", "storedChunks", "knownChunks", "liveParticleSystems", "renderDistance", "sheds", "gcFull60s", "gcHighS", "canvasMP", "msaa"];
    const TU = 900,
      wU = 30;
    const qU = 2e3,
      uU = 20,
      AU = ["wasmMainMiB", "wasmWorkersMiB", "jsHeapMiB", "gpuMiB", "footprintMiB", "decodedAudioMiB", "storedChunks"];
    class lU {
      constructor(UU) {
        this.startMs = UU, this.peak = new Map, this.samples = 0, this.inGameMs = null, this.inGameFootprintMiB = null, this.inGameGpuMiB = null
      }
      sample(UU) {
        this.samples++;
        for (const eU of AU) {
          const nU = JU(UU[eU]);
          var jU;
          if (null !== nU) this.peak.set(eU, Math.max(null !== (jU = this.peak.get(eU)) && void 0 !== jU ? jU : nU, nU))
        }
      }
      inGame(UU, jU) {
        this.sample(jU), null === this.inGameMs && (this.inGameMs = UU, this.inGameFootprintMiB = JU(jU.footprintMiB), this.inGameGpuMiB = JU(jU.gpuMiB))
      }
      due(UU) {
        return null !== this.inGameMs ? UU - this.inGameMs >= 6e4 ? "settled" : null : UU - this.startMs >= 3e5 ? "unplayable" : null
      }
      line(UU, jU) {
        const eU = [`join peak (${UU}): joinS=${WU(jU-this.startMs)}`];
        null !== this.inGameMs && eU.push(`inGameS=${WU(this.inGameMs-this.startMs)}`), null !== this.inGameFootprintMiB && eU.push(`inGameFootprintMiB=${this.inGameFootprintMiB}`), null !== this.inGameGpuMiB && eU.push(`inGameGpuMiB=${this.inGameGpuMiB}`), eU.push(`samples=${this.samples}`);
        for (const nU of AU) {
          const UU = this.peak.get(nU);
          void 0 !== UU && eU.push(`${nU}=${UU}`)
        }
        return eU.join(" ")
      }
    }

    function JU(UU) {
      return "number" === typeof UU && Number.isFinite(UU) ? UU : null
    }

    function WU(UU) {
      return Math.round(UU / 100) / 10
    }
    var aU = eU(15),
      zU = eU(1243),
      fU = eU(22);
    const tU = [];
    let HU = 0,
      DU = null,
      RU = 0;

    function LU() {
      (0, FU.n)() && (0, FU.s)(NU), cU(), setInterval(cU, OU),
        function() {
          let UU = aU.e.get("gameState");
          (0, aU.j)(UU) && oU();
          fU.m.subscribe("appManagerUpdated|gameState", (jU => {
            const eU = function(UU, jU, eU, nU) {
              return nU.loading(jU) && !nU.loading(UU) ? eU ? "restart" : "start" : eU ? nU.inGame(jU) ? "inGame" : nU.loading(jU) ? null : "end" : null
            }(UU, jU, null !== DU, XU);
            if (UU = jU, "restart" !== eU && "end" !== eU || EU("left"), "start" === eU || "restart" === eU) oU();
            else if ("inGame" === eU) {
              var nU;
              null === (nU = DU) || void 0 === nU || nU.peak.inGame(performance.now(), SU().snapshot)
            }
          }))
        }()
    }

    function SU() {
      var UU;
      const {
        client: jU,
        playedS: eU,
        snapshot: FU
      } = (0, zU.q)(), OU = null !== (UU = FU.wasmMainMiB) && void 0 !== UU ? UU : function() {
        try {
          return (0, zU.X)((0, nU.v)().buffer.byteLength)
        } catch {
          return null
        }
      }();
      return {
        client: jU,
        playedS: eU,
        hidden: document.hidden,
        snapshot: {
          ...FU,
          wasmMainMiB: OU
        }
      }
    }

    function cU() {
      const UU = SU(),
        jU = function(UU) {
          let {
            client: jU,
            playedS: eU,
            hidden: nU,
            snapshot: FU
          } = UU;
          const OU = [`client=${null!==jU&&void 0!==jU?jU:"none"}`];
          null !== eU && OU.push(`playedS=${eU}`);
          const pU = FU.pageAgeS;
          "number" === typeof pU && OU.push(`pageAgeS=${pU}`), OU.push("hidden=" + (nU ? 1 : 0));
          for (const wU of KU) {
            const UU = FU[wU];
            "number" === typeof UU && Number.isFinite(UU) && OU.push(`${wU}=${UU}`)
          }
          const TU = FU.recState;
          return "string" === typeof TU && OU.push(`recState=${TU}`), OU.join(" ")
        }(UU);
      if (!(0, FU.n)()) return void(0, FU.h)("memory", jU);
      tU.push(jU);
      const eU = HU < wU && function(UU) {
        let {
          client: jU,
          playedS: eU,
          hidden: nU,
          snapshot: FU
        } = UU;
        return "home" === jU && !0 === FU.afterJoin && !nU && null !== eU && eU < TU
      }(UU);
      eU && HU++, (eU || tU.length >= pU) && NU()
    }

    function NU() {
      for (const UU of tU.splice(0))(0, FU.h)("memory", UU)
    }
    const XU = {
      loading: aU.j,
      inGame: UU => "inGame" === UU
    };

    function oU() {
      if (RU >= uU) return;
      const UU = new lU(performance.now());
      UU.sample(SU().snapshot);
      const jU = setInterval((() => {
        UU.sample(SU().snapshot);
        const jU = UU.due(performance.now());
        null !== jU && EU(jU)
      }), qU);
      DU = {
        peak: UU,
        timer: jU
      }
    }

    function EU(UU) {
      null !== DU && (clearInterval(DU.timer), RU++, (0, FU.h)("memory", DU.peak.line(UU, performance.now())), DU = null)
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);