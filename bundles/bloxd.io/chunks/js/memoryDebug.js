export const id = 53;
export const ids = [53];
export const modules = {
  7159: (OO, yO, EO) => {
    EO.r(yO), EO.d(yO, {
      startMemoryDebug: () => fO
    });
    var kO = EO(3171),
      LO = EO(1527);
    const zO = 6e4,
      nO = 5,
      dO = ["wasmMainMiB", "wasmWorkersMiB", "jsHeapMiB", "gpuMiB", "footprintMiB", "footprintBudgetMiB", "decodedAudioMiB", "storedChunks", "knownChunks", "liveParticleSystems", "renderDistance", "sheds", "gcFull60s", "gcHighS", "canvasMP", "msaa"];
    const BO = 900,
      HO = 30;
    const QO = 2e3,
      hO = 20,
      VO = ["wasmMainMiB", "wasmWorkersMiB", "jsHeapMiB", "gpuMiB", "footprintMiB", "decodedAudioMiB", "storedChunks"];
    class tO {
      constructor(OO) {
        this.startMs = OO, this.peak = new Map, this.samples = 0, this.inGameMs = null, this.inGameFootprintMiB = null, this.inGameGpuMiB = null
      }
      sample(OO) {
        this.samples++;
        for (const EO of VO) {
          const kO = gO(OO[EO]);
          var yO;
          if (null !== kO) this.peak.set(EO, Math.max(null !== (yO = this.peak.get(EO)) && void 0 !== yO ? yO : kO, kO))
        }
      }
      inGame(OO, yO) {
        this.sample(yO), null === this.inGameMs && (this.inGameMs = OO, this.inGameFootprintMiB = gO(yO.footprintMiB), this.inGameGpuMiB = gO(yO.gpuMiB))
      }
      due(OO) {
        return null !== this.inGameMs ? OO - this.inGameMs >= 6e4 ? "settled" : null : OO - this.startMs >= 3e5 ? "unplayable" : null
      }
      line(OO, yO) {
        const EO = [`join peak (${OO}): joinS=${wO(yO-this.startMs)}`];
        null !== this.inGameMs && EO.push(`inGameS=${wO(this.inGameMs-this.startMs)}`), null !== this.inGameFootprintMiB && EO.push(`inGameFootprintMiB=${this.inGameFootprintMiB}`), null !== this.inGameGpuMiB && EO.push(`inGameGpuMiB=${this.inGameGpuMiB}`), EO.push(`samples=${this.samples}`);
        for (const kO of VO) {
          const OO = this.peak.get(kO);
          void 0 !== OO && EO.push(`${kO}=${OO}`)
        }
        return EO.join(" ")
      }
    }

    function gO(OO) {
      return "number" === typeof OO && Number.isFinite(OO) ? OO : null
    }

    function wO(OO) {
      return Math.round(OO / 100) / 10
    }
    var bO = EO(21),
      DO = EO(1133),
      UO = EO(24);
    const RO = [];
    let KO = 0,
      cO = null,
      FO = 0;

    function fO() {
      (0, LO.p)() && (0, LO.y)(vO), ZO(), setInterval(ZO, zO),
        function() {
          let OO = bO.e.get("gameState");
          (0, bO.l)(OO) && pO();
          UO.l.subscribe("appManagerUpdated|gameState", (yO => {
            const EO = function(OO, yO, EO, kO) {
              return kO.loading(yO) && !kO.loading(OO) ? EO ? "restart" : "start" : EO ? kO.inGame(yO) ? "inGame" : kO.loading(yO) ? null : "end" : null
            }(OO, yO, null !== cO, JO);
            if (OO = yO, "restart" !== EO && "end" !== EO || mO("left"), "start" === EO || "restart" === EO) pO();
            else if ("inGame" === EO) {
              var kO;
              null === (kO = cO) || void 0 === kO || kO.peak.inGame(performance.now(), GO().snapshot)
            }
          }))
        }()
    }

    function GO() {
      var OO;
      const {
        client: yO,
        playedS: EO,
        snapshot: LO
      } = (0, DO.p)(), zO = null !== (OO = LO.wasmMainMiB) && void 0 !== OO ? OO : function() {
        try {
          return (0, DO.X)((0, kO.w)().buffer.byteLength)
        } catch {
          return null
        }
      }();
      return {
        client: yO,
        playedS: EO,
        hidden: document.hidden,
        snapshot: {
          ...LO,
          wasmMainMiB: zO
        }
      }
    }

    function ZO() {
      const OO = GO(),
        yO = function(OO) {
          let {
            client: yO,
            playedS: EO,
            hidden: kO,
            snapshot: LO
          } = OO;
          const zO = [`client=${null!==yO&&void 0!==yO?yO:"none"}`];
          null !== EO && zO.push(`playedS=${EO}`);
          const nO = LO.pageAgeS;
          "number" === typeof nO && zO.push(`pageAgeS=${nO}`), zO.push("hidden=" + (kO ? 1 : 0));
          for (const BO of dO) {
            const OO = LO[BO];
            "number" === typeof OO && Number.isFinite(OO) && zO.push(`${BO}=${OO}`)
          }
          return zO.join(" ")
        }(OO);
      if (!(0, LO.p)()) return void(0, LO.j)("memory", yO);
      RO.push(yO);
      const EO = KO < HO && function(OO) {
        let {
          client: yO,
          playedS: EO,
          hidden: kO,
          snapshot: LO
        } = OO;
        return "home" === yO && !0 === LO.afterJoin && !kO && null !== EO && EO < BO
      }(OO);
      EO && KO++, (EO || RO.length >= nO) && vO()
    }

    function vO() {
      for (const OO of RO.splice(0))(0, LO.j)("memory", OO)
    }
    const JO = {
      loading: bO.l,
      inGame: OO => "inGame" === OO
    };

    function pO() {
      if (FO >= hO) return;
      const OO = new tO(performance.now());
      OO.sample(GO().snapshot);
      const yO = setInterval((() => {
        OO.sample(GO().snapshot);
        const yO = OO.due(performance.now());
        null !== yO && mO(yO)
      }), QO);
      cO = {
        peak: OO,
        timer: yO
      }
    }

    function mO(OO) {
      null !== cO && (clearInterval(cO.timer), FO++, (0, LO.j)("memory", cO.peak.line(OO, performance.now())), cO = null)
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);