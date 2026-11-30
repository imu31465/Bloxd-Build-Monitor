export const id = 49;
export const ids = [49];
export const modules = {
  5823: (CC, DC, lC) => {
    lC.r(DC), lC.d(DC, {
      startMemoryDebug: () => kC
    });
    var oC = lC(2567),
      aC = lC(4101);
    const PC = 6e4,
      AC = 5,
      KC = ["wasmMainMiB", "wasmWorkersMiB", "jsHeapMiB", "gpuMiB", "footprintMiB", "footprintBudgetMiB", "decodedAudioMiB", "storedChunks", "knownChunks", "liveParticleSystems", "renderDistance", "sheds", "gcFull60s", "gcHighS", "canvasMP", "msaa"];
    const LC = 900,
      vC = 30;
    var bC = lC(732);
    const cC = [];
    let hC = 0;

    function kC() {
      (0, aC.v)() && (0, aC.B)(rC), QC(), setInterval(QC, PC)
    }

    function QC() {
      var CC;
      const {
        client: DC,
        playedS: lC,
        snapshot: PC
      } = (0, bC.n)(), kC = null !== (CC = PC.wasmMainMiB) && void 0 !== CC ? CC : function() {
        try {
          return (0, bC.O)((0, oC.v)().buffer.byteLength)
        } catch {
          return null
        }
      }(), QC = {
        client: DC,
        playedS: lC,
        hidden: document.hidden,
        snapshot: {
          ...PC,
          wasmMainMiB: kC
        }
      }, yC = function(CC) {
        let {
          client: DC,
          playedS: lC,
          hidden: oC,
          snapshot: aC
        } = CC;
        const PC = [`client=${null!==DC&&void 0!==DC?DC:"none"}`];
        null !== lC && PC.push(`playedS=${lC}`);
        const AC = aC.pageAgeS;
        "number" === typeof AC && PC.push(`pageAgeS=${AC}`), PC.push("hidden=" + (oC ? 1 : 0));
        for (const LC of KC) {
          const CC = aC[LC];
          "number" === typeof CC && Number.isFinite(CC) && PC.push(`${LC}=${CC}`)
        }
        return PC.join(" ")
      }(QC);
      if (!(0, aC.v)()) return void(0, aC.m)("memory", yC);
      cC.push(yC);
      const iC = hC < vC && function(CC) {
        let {
          client: DC,
          playedS: lC,
          hidden: oC,
          snapshot: aC
        } = CC;
        return "home" === DC && !0 === aC.afterJoin && !oC && null !== lC && lC < LC
      }(QC);
      iC && hC++, (iC || cC.length >= AC) && rC()
    }

    function rC() {
      for (const CC of cC.splice(0))(0, aC.m)("memory", CC)
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);