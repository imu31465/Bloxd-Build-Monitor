export const id = 52;
export const ids = [52];
export const modules = {
  6335: (II, RI, sI) => {
    sI.r(RI), sI.d(RI, {
      startMemoryDebug: () => zI
    });
    var WI = sI(2868),
      QI = sI(4371);
    const TI = 6e4,
      eI = 5,
      gI = ["wasmMainMiB", "wasmWorkersMiB", "jsHeapMiB", "gpuMiB", "footprintMiB", "footprintBudgetMiB", "decodedAudioMiB", "storedChunks", "knownChunks", "liveParticleSystems", "renderDistance", "sheds", "gcFull60s", "gcHighS", "canvasMP", "msaa"];
    const MI = 900,
      OI = 30;
    var lI = sI(781);
    const AI = [];
    let cI = 0;

    function zI() {
      (0, QI.z)() && (0, QI.J)(qI), JI(), setInterval(JI, TI)
    }

    function JI() {
      var II;
      const {
        client: RI,
        playedS: sI,
        snapshot: TI
      } = (0, lI.k)(), zI = null !== (II = TI.wasmMainMiB) && void 0 !== II ? II : function() {
        try {
          return (0, lI.R)((0, WI.p)().buffer.byteLength)
        } catch {
          return null
        }
      }(), JI = {
        client: RI,
        playedS: sI,
        hidden: document.hidden,
        snapshot: {
          ...TI,
          wasmMainMiB: zI
        }
      }, XI = function(II) {
        let {
          client: RI,
          playedS: sI,
          hidden: WI,
          snapshot: QI
        } = II;
        const TI = [`client=${null!==RI&&void 0!==RI?RI:"none"}`];
        null !== sI && TI.push(`playedS=${sI}`);
        const eI = QI.pageAgeS;
        "number" === typeof eI && TI.push(`pageAgeS=${eI}`), TI.push("hidden=" + (WI ? 1 : 0));
        for (const MI of gI) {
          const II = QI[MI];
          "number" === typeof II && Number.isFinite(II) && TI.push(`${MI}=${II}`)
        }
        return TI.join(" ")
      }(JI);
      if (!(0, QI.z)()) return void(0, QI.o)("memory", XI);
      AI.push(XI);
      const wI = cI < OI && function(II) {
        let {
          client: RI,
          playedS: sI,
          hidden: WI,
          snapshot: QI
        } = II;
        return "home" === RI && !0 === QI.afterJoin && !WI && null !== sI && sI < MI
      }(JI);
      wI && cI++, (wI || AI.length >= eI) && qI()
    }

    function qI() {
      for (const II of AI.splice(0))(0, QI.o)("memory", II)
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);