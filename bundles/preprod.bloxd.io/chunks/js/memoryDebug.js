export const id = 52;
export const ids = [52];
export const modules = {
  6413: (FF, cF, IF) => {
    IF.r(cF), IF.d(cF, {
      startMemoryDebug: () => QF
    });
    var KF = IF(2727),
      sF = IF(4290);
    const AF = 6e4,
      uF = 5,
      iF = ["wasmMainMiB", "wasmWorkersMiB", "jsHeapMiB", "gpuMiB", "footprintMiB", "footprintBudgetMiB", "decodedAudioMiB", "storedChunks", "knownChunks", "liveParticleSystems", "renderDistance", "sheds", "gcFull60s", "gcHighS", "canvasMP", "msaa"];
    const bF = 900,
      oF = 30;
    var rF = IF(1041);
    const GF = [];
    let kF = 0;

    function QF() {
      (0, sF.r)() && (0, sF.z)(zF), YF(), setInterval(YF, AF)
    }

    function YF() {
      var FF;
      const {
        client: cF,
        playedS: IF,
        snapshot: AF
      } = (0, rF.n)(), QF = null !== (FF = AF.wasmMainMiB) && void 0 !== FF ? FF : function() {
        try {
          return (0, rF.S)((0, KF.s)().buffer.byteLength)
        } catch {
          return null
        }
      }(), YF = {
        client: cF,
        playedS: IF,
        hidden: document.hidden,
        snapshot: {
          ...AF,
          wasmMainMiB: QF
        }
      }, BF = function(FF) {
        let {
          client: cF,
          playedS: IF,
          hidden: KF,
          snapshot: sF
        } = FF;
        const AF = [`client=${null!==cF&&void 0!==cF?cF:"none"}`];
        null !== IF && AF.push(`playedS=${IF}`);
        const uF = sF.pageAgeS;
        "number" === typeof uF && AF.push(`pageAgeS=${uF}`), AF.push("hidden=" + (KF ? 1 : 0));
        for (const bF of iF) {
          const FF = sF[bF];
          "number" === typeof FF && Number.isFinite(FF) && AF.push(`${bF}=${FF}`)
        }
        return AF.join(" ")
      }(YF);
      if (!(0, sF.r)()) return void(0, sF.i)("memory", BF);
      GF.push(BF);
      const JF = kF < oF && function(FF) {
        let {
          client: cF,
          playedS: IF,
          hidden: KF,
          snapshot: sF
        } = FF;
        return "home" === cF && !0 === sF.afterJoin && !KF && null !== IF && IF < bF
      }(YF);
      JF && kF++, (JF || GF.length >= uF) && zF()
    }

    function zF() {
      for (const FF of GF.splice(0))(0, sF.i)("memory", FF)
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);