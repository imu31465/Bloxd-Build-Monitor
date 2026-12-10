export const id = 65;
export const ids = [65];
export const modules = {
  58824: (NN, nN, eN) => {
    eN.d(nN, {
      startRenderProbe: () => rN
    });
    var tN = eN(748),
      ON = eN(6303),
      VN = eN(2892),
      uN = eN(6466);
    const KN = 1e3,
      HN = 36e5,
      FN = [{
        field: "decodeProbe",
        name: "decode probe"
      }, {
        field: "particleProbe",
        name: "particle probe"
      }];

    function fN(NN, nN, eN) {
      var ON, VN;
      return `${NN}; ${eN?`os ${eN.os}, gpu ${null!==(ON=eN.gpuFamily)&&void 0!==ON?ON:"unknown"} ${null!==(VN=eN.gpuModel)&&void 0!==VN?VN:"unknown"}`:"device unknown"}, version ${tN.b}; ${nN}`
    }

    function rN(NN) {
      var nN;
      const eN = null !== (nN = null === NN || void 0 === NN ? void 0 : NN.backend) && void 0 !== nN ? nN : "none";
      if ("webgl" !== eN) {
        const NN = (0, uN.e)();
        for (const {
            field: nN
          }
          of FN) delete NN[nN];
        return void(0, VN.l)("renderprobe", `decode and particle probes not run: the renderer is ${eN}, and they read WebGL2's draws`)
      }
      const tN = (0, uN.e)();
      for (const {
          field: rN,
          name: dN
        }
        of FN)(0, uN.h)(tN, rN, ["1", "pending"], HN, KN).then((NN => {
        void 0 !== NN && (0, VN.l)("renderprobe", fN(dN, NN, (0, ON.d)(!1)))
      }))
    }
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);