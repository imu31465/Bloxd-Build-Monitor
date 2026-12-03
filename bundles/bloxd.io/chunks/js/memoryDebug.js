export const id = 52;
export const ids = [52];
export const modules = {
  6337: (UU, uU, FU) => {
    FU.r(uU), FU.d(uU, {
      startMemoryDebug: () => KU
    });
    var tU = FU(2863),
      aU = FU(4437);
    const gU = 6e4,
      pU = 5,
      nU = ["wasmMainMiB", "wasmWorkersMiB", "jsHeapMiB", "gpuMiB", "footprintMiB", "footprintBudgetMiB", "decodedAudioMiB", "storedChunks", "knownChunks", "liveParticleSystems", "renderDistance", "sheds", "gcFull60s", "gcHighS", "canvasMP", "msaa"];
    const NU = 900,
      dU = 30;
    var AU = FU(757);
    const oU = [];
    let WU = 0;

    function KU() {
      (0, aU.s)() && (0, aU.C)(LU), xU(), setInterval(xU, gU)
    }

    function xU() {
      var UU;
      const {
        client: uU,
        playedS: FU,
        snapshot: gU
      } = (0, AU.r)(), KU = null !== (UU = gU.wasmMainMiB) && void 0 !== UU ? UU : function() {
        try {
          return (0, AU.W)((0, tU.v)().buffer.byteLength)
        } catch {
          return null
        }
      }(), xU = {
        client: uU,
        playedS: FU,
        hidden: document.hidden,
        snapshot: {
          ...gU,
          wasmMainMiB: KU
        }
      }, eU = function(UU) {
        let {
          client: uU,
          playedS: FU,
          hidden: tU,
          snapshot: aU
        } = UU;
        const gU = [`client=${null!==uU&&void 0!==uU?uU:"none"}`];
        null !== FU && gU.push(`playedS=${FU}`);
        const pU = aU.pageAgeS;
        "number" === typeof pU && gU.push(`pageAgeS=${pU}`), gU.push("hidden=" + (tU ? 1 : 0));
        for (const NU of nU) {
          const UU = aU[NU];
          "number" === typeof UU && Number.isFinite(UU) && gU.push(`${NU}=${UU}`)
        }
        return gU.join(" ")
      }(xU);
      if (!(0, aU.s)()) return void(0, aU.l)("memory", eU);
      oU.push(eU);
      const bU = WU < dU && function(UU) {
        let {
          client: uU,
          playedS: FU,
          hidden: tU,
          snapshot: aU
        } = UU;
        return "home" === uU && !0 === aU.afterJoin && !tU && null !== FU && FU < NU
      }(xU);
      bU && WU++, (bU || oU.length >= pU) && LU()
    }

    function LU() {
      for (const UU of oU.splice(0))(0, aU.l)("memory", UU)
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);