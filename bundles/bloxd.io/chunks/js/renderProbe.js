export const id = 59;
export const ids = [59];
export const modules = {
  55049: (XX, RX, CX) => {
    CX.d(RX, {
      startRenderProbe: () => dX
    });
    var fX = CX(691),
      aX = CX(5042),
      nX = CX(3947),
      AX = CX(5214);
    const oX = 1e3,
      iX = 36e5,
      LX = [{
        field: "decodeProbe",
        name: "decode probe"
      }, {
        field: "particleProbe",
        name: "particle probe"
      }];

    function cX(XX, RX, CX) {
      var aX, nX;
      return `${XX}; ${CX?`os ${CX.os}, gpu ${null!==(aX=CX.gpuFamily)&&void 0!==aX?aX:"unknown"} ${null!==(nX=CX.gpuModel)&&void 0!==nX?nX:"unknown"}`:"device unknown"}, version ${fX.c}; ${RX}`
    }

    function dX(XX) {
      var RX;
      const CX = null !== (RX = null === XX || void 0 === XX ? void 0 : XX.backend) && void 0 !== RX ? RX : "none";
      if ("webgl" !== CX) {
        const XX = (0, AX.d)();
        for (const {
            field: RX
          }
          of LX) delete XX[RX];
        return void(0, nX.n)("renderprobe", `decode and particle probes not run: the renderer is ${CX}, and they read WebGL2's draws`)
      }
      const fX = (0, AX.d)();
      for (const {
          field: dX,
          name: hX
        }
        of LX)(0, AX.f)(fX, dX, ["1", "pending"], iX, oX).then((XX => {
        void 0 !== XX && (0, nX.n)("renderprobe", cX(hX, XX, (0, aX.d)(!1)))
      }))
    }
  }
};
Object.freeze(modules);
for (const XX in modules) Object.freeze(modules[XX]);