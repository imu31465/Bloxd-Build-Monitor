export const id = 58;
export const ids = [58];
export const modules = {
  7671: (ww, Pw, Uw) => {
    Uw.r(Pw), Uw.d(Pw, {
      startMemoryDebug: () => lw
    });
    var Fw = Uw(3392),
      Dw = Uw(1691);
    const uw = 6e4,
      jw = 5,
      pw = ["wasmMainMiB", "wasmWorkersMiB", "jsHeapMiB", "gpuMiB", "footprintMiB", "footprintBudgetMiB", "decodedAudioMiB", "storedChunks", "knownChunks", "liveParticleSystems", "renderDistance", "sheds", "gcFull60s", "gcHighS", "canvasMP", "msaa"];
    const ow = 900,
      Lw = 30;
    const Kw = 2e3,
      tw = 20,
      ew = ["wasmMainMiB", "wasmWorkersMiB", "jsHeapMiB", "gpuMiB", "footprintMiB", "decodedAudioMiB", "storedChunks"];
    class Qw {
      constructor(ww) {
        this.startMs = ww, this.peak = new Map, this.samples = 0, this.inGameMs = null, this.inGameFootprintMiB = null, this.inGameGpuMiB = null
      }
      sample(ww) {
        this.samples++;
        for (const Uw of ew) {
          const Fw = hw(ww[Uw]);
          var Pw;
          if (null !== Fw) this.peak.set(Uw, Math.max(null !== (Pw = this.peak.get(Uw)) && void 0 !== Pw ? Pw : Fw, Fw))
        }
      }
      inGame(ww, Pw) {
        this.sample(Pw), null === this.inGameMs && (this.inGameMs = ww, this.inGameFootprintMiB = hw(Pw.footprintMiB), this.inGameGpuMiB = hw(Pw.gpuMiB))
      }
      due(ww) {
        return null !== this.inGameMs ? ww - this.inGameMs >= 6e4 ? "settled" : null : ww - this.startMs >= 3e5 ? "unplayable" : null
      }
      line(ww, Pw) {
        const Uw = [`join peak (${ww}): joinS=${Ew(Pw-this.startMs)}`];
        null !== this.inGameMs && Uw.push(`inGameS=${Ew(this.inGameMs-this.startMs)}`), null !== this.inGameFootprintMiB && Uw.push(`inGameFootprintMiB=${this.inGameFootprintMiB}`), null !== this.inGameGpuMiB && Uw.push(`inGameGpuMiB=${this.inGameGpuMiB}`), Uw.push(`samples=${this.samples}`);
        for (const Fw of ew) {
          const ww = this.peak.get(Fw);
          void 0 !== ww && Uw.push(`${Fw}=${ww}`)
        }
        return Uw.join(" ")
      }
    }

    function hw(ww) {
      return "number" === typeof ww && Number.isFinite(ww) ? ww : null
    }

    function Ew(ww) {
      return Math.round(ww / 100) / 10
    }
    var Zw = Uw(18),
      gw = Uw(1227),
      Ww = Uw(25);
    const nw = [];
    let sw = 0,
      aw = null,
      Aw = 0;

    function lw() {
      (0, Dw.n)() && (0, Dw.x)(qw), Hw(), setInterval(Hw, uw),
        function() {
          let ww = Zw.d.get("gameState");
          (0, Zw.i)(ww) && mw();
          Ww.l.subscribe("appManagerUpdated|gameState", (Pw => {
            const Uw = function(ww, Pw, Uw, Fw) {
              return Fw.loading(Pw) && !Fw.loading(ww) ? Uw ? "restart" : "start" : Uw ? Fw.inGame(Pw) ? "inGame" : Fw.loading(Pw) ? null : "end" : null
            }(ww, Pw, null !== aw, Mw);
            if (ww = Pw, "restart" !== Uw && "end" !== Uw || fw("left"), "start" === Uw || "restart" === Uw) mw();
            else if ("inGame" === Uw) {
              var Fw;
              null === (Fw = aw) || void 0 === Fw || Fw.peak.inGame(performance.now(), dw().snapshot)
            }
          }))
        }()
    }

    function dw() {
      var ww;
      const {
        client: Pw,
        playedS: Uw,
        snapshot: Dw
      } = (0, gw.u)(), uw = null !== (ww = Dw.wasmMainMiB) && void 0 !== ww ? ww : function() {
        try {
          return (0, gw.X)((0, Fw.r)().buffer.byteLength)
        } catch {
          return null
        }
      }();
      return {
        client: Pw,
        playedS: Uw,
        hidden: document.hidden,
        snapshot: {
          ...Dw,
          wasmMainMiB: uw
        }
      }
    }

    function Hw() {
      const ww = dw(),
        Pw = function(ww) {
          let {
            client: Pw,
            playedS: Uw,
            hidden: Fw,
            snapshot: Dw
          } = ww;
          const uw = [`client=${null!==Pw&&void 0!==Pw?Pw:"none"}`];
          null !== Uw && uw.push(`playedS=${Uw}`);
          const jw = Dw.pageAgeS;
          "number" === typeof jw && uw.push(`pageAgeS=${jw}`), uw.push("hidden=" + (Fw ? 1 : 0));
          for (const ow of pw) {
            const ww = Dw[ow];
            "number" === typeof ww && Number.isFinite(ww) && uw.push(`${ow}=${ww}`)
          }
          return uw.join(" ")
        }(ww);
      if (!(0, Dw.n)()) return void(0, Dw.i)("memory", Pw);
      nw.push(Pw);
      const Uw = sw < Lw && function(ww) {
        let {
          client: Pw,
          playedS: Uw,
          hidden: Fw,
          snapshot: Dw
        } = ww;
        return "home" === Pw && !0 === Dw.afterJoin && !Fw && null !== Uw && Uw < ow
      }(ww);
      Uw && sw++, (Uw || nw.length >= jw) && qw()
    }

    function qw() {
      for (const ww of nw.splice(0))(0, Dw.i)("memory", ww)
    }
    const Mw = {
      loading: Zw.i,
      inGame: ww => "inGame" === ww
    };

    function mw() {
      if (Aw >= tw) return;
      const ww = new Qw(performance.now());
      ww.sample(dw().snapshot);
      const Pw = setInterval((() => {
        ww.sample(dw().snapshot);
        const Pw = ww.due(performance.now());
        null !== Pw && fw(Pw)
      }), Kw);
      aw = {
        peak: ww,
        timer: Pw
      }
    }

    function fw(ww) {
      null !== aw && (clearInterval(aw.timer), Aw++, (0, Dw.i)("memory", aw.peak.line(ww, performance.now())), aw = null)
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);