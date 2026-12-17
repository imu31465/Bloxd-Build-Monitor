export const id = 58;
export const ids = [58];
export const modules = {
  7631: (OO, DO, MO) => {
    MO.r(DO), MO.d(DO, {
      startMemoryDebug: () => UO
    });
    var TO = MO(3330),
      SO = MO(1687);
    const HO = 6e4,
      IO = 5,
      uO = ["wasmMainMiB", "wasmWorkersMiB", "jsHeapMiB", "gpuMiB", "footprintMiB", "footprintBudgetMiB", "decodedAudioMiB", "recorderMiB", "storedChunks", "knownChunks", "liveParticleSystems", "renderDistance", "sheds", "gcFull60s", "gcHighS", "canvasMP", "msaa"];
    const kO = 900,
      aO = 30;
    const QO = 2e3,
      LO = 20,
      gO = ["wasmMainMiB", "wasmWorkersMiB", "jsHeapMiB", "gpuMiB", "footprintMiB", "decodedAudioMiB", "storedChunks"];
    class zO {
      constructor(OO) {
        this.startMs = OO, this.peak = new Map, this.samples = 0, this.inGameMs = null, this.inGameFootprintMiB = null, this.inGameGpuMiB = null
      }
      sample(OO) {
        this.samples++;
        for (const MO of gO) {
          const TO = EO(OO[MO]);
          var DO;
          if (null !== TO) this.peak.set(MO, Math.max(null !== (DO = this.peak.get(MO)) && void 0 !== DO ? DO : TO, TO))
        }
      }
      inGame(OO, DO) {
        this.sample(DO), null === this.inGameMs && (this.inGameMs = OO, this.inGameFootprintMiB = EO(DO.footprintMiB), this.inGameGpuMiB = EO(DO.gpuMiB))
      }
      due(OO) {
        return null !== this.inGameMs ? OO - this.inGameMs >= 6e4 ? "settled" : null : OO - this.startMs >= 3e5 ? "unplayable" : null
      }
      line(OO, DO) {
        const MO = [`join peak (${OO}): joinS=${PO(DO-this.startMs)}`];
        null !== this.inGameMs && MO.push(`inGameS=${PO(this.inGameMs-this.startMs)}`), null !== this.inGameFootprintMiB && MO.push(`inGameFootprintMiB=${this.inGameFootprintMiB}`), null !== this.inGameGpuMiB && MO.push(`inGameGpuMiB=${this.inGameGpuMiB}`), MO.push(`samples=${this.samples}`);
        for (const TO of gO) {
          const OO = this.peak.get(TO);
          void 0 !== OO && MO.push(`${TO}=${OO}`)
        }
        return MO.join(" ")
      }
    }

    function EO(OO) {
      return "number" === typeof OO && Number.isFinite(OO) ? OO : null
    }

    function PO(OO) {
      return Math.round(OO / 100) / 10
    }
    var xO = MO(13),
      XO = MO(1170),
      pO = MO(18);
    const wO = [];
    let CO = 0,
      ZO = null,
      KO = 0;

    function UO() {
      (0, SO.m)() && (0, SO.s)(RO), AO(), setInterval(AO, HO),
        function() {
          let OO = xO.e.get("gameState");
          (0, xO.i)(OO) && eO();
          pO.k.subscribe("appManagerUpdated|gameState", (DO => {
            const MO = function(OO, DO, MO, TO) {
              return TO.loading(DO) && !TO.loading(OO) ? MO ? "restart" : "start" : MO ? TO.inGame(DO) ? "inGame" : TO.loading(DO) ? null : "end" : null
            }(OO, DO, null !== ZO, jO);
            if (OO = DO, "restart" !== MO && "end" !== MO || yO("left"), "start" === MO || "restart" === MO) eO();
            else if ("inGame" === MO) {
              var TO;
              null === (TO = ZO) || void 0 === TO || TO.peak.inGame(performance.now(), sO().snapshot)
            }
          }))
        }()
    }

    function sO() {
      var OO;
      const {
        client: DO,
        playedS: MO,
        snapshot: SO
      } = (0, XO.v)(), HO = null !== (OO = SO.wasmMainMiB) && void 0 !== OO ? OO : function() {
        try {
          return (0, XO.ab)((0, TO.s)().buffer.byteLength)
        } catch {
          return null
        }
      }();
      return {
        client: DO,
        playedS: MO,
        hidden: document.hidden,
        snapshot: {
          ...SO,
          wasmMainMiB: HO
        }
      }
    }

    function AO() {
      const OO = sO(),
        DO = function(OO) {
          let {
            client: DO,
            playedS: MO,
            hidden: TO,
            snapshot: SO
          } = OO;
          const HO = [`client=${null!==DO&&void 0!==DO?DO:"none"}`];
          null !== MO && HO.push(`playedS=${MO}`);
          const IO = SO.pageAgeS;
          "number" === typeof IO && HO.push(`pageAgeS=${IO}`), HO.push("hidden=" + (TO ? 1 : 0));
          for (const aO of uO) {
            const OO = SO[aO];
            "number" === typeof OO && Number.isFinite(OO) && HO.push(`${aO}=${OO}`)
          }
          const kO = SO.recState;
          return "string" === typeof kO && HO.push(`recState=${kO}`), HO.join(" ")
        }(OO);
      if (!(0, SO.m)()) return void(0, SO.f)("memory", DO);
      wO.push(DO);
      const MO = CO < aO && function(OO) {
        let {
          client: DO,
          playedS: MO,
          hidden: TO,
          snapshot: SO
        } = OO;
        return "home" === DO && !0 === SO.afterJoin && !TO && null !== MO && MO < kO
      }(OO);
      MO && CO++, (MO || wO.length >= IO) && RO()
    }

    function RO() {
      for (const OO of wO.splice(0))(0, SO.f)("memory", OO)
    }
    const jO = {
      loading: xO.i,
      inGame: OO => "inGame" === OO
    };

    function eO() {
      if (KO >= LO) return;
      const OO = new zO(performance.now());
      OO.sample(sO().snapshot);
      const DO = setInterval((() => {
        OO.sample(sO().snapshot);
        const DO = OO.due(performance.now());
        null !== DO && yO(DO)
      }), QO);
      ZO = {
        peak: OO,
        timer: DO
      }
    }

    function yO(OO) {
      null !== ZO && (clearInterval(ZO.timer), KO++, (0, SO.f)("memory", ZO.peak.line(OO, performance.now())), ZO = null)
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);