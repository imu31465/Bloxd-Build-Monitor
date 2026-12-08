export const id = 65;
export const ids = [65];
export const modules = {
  58629: (PP, JP, RP) => {
    RP.d(JP, {
      startRenderProbe: () => gP
    });
    var AP = RP(770),
      fP = RP(5970),
      sP = RP(4492),
      SP = RP(6150);
    const GP = 1e3,
      lP = 36e5,
      wP = [{
        field: "decodeProbe",
        name: "decode probe"
      }, {
        field: "particleProbe",
        name: "particle probe"
      }];

    function IP(PP, JP, RP) {
      var fP, sP;
      return `${PP}; ${RP?`os ${RP.os}, gpu ${null!==(fP=RP.gpuFamily)&&void 0!==fP?fP:"unknown"} ${null!==(sP=RP.gpuModel)&&void 0!==sP?sP:"unknown"}`:"device unknown"}, version ${AP.c}; ${JP}`
    }

    function gP(PP) {
      var JP;
      const RP = null !== (JP = null === PP || void 0 === PP ? void 0 : PP.backend) && void 0 !== JP ? JP : "none";
      if ("webgl" !== RP) {
        const PP = (0, SP.i)();
        for (const {
            field: JP
          }
          of wP) delete PP[JP];
        return void(0, sP.e)("renderprobe", `decode and particle probes not run: the renderer is ${RP}, and they read WebGL2's draws`)
      }
      const AP = (0, SP.i)();
      for (const {
          field: gP,
          name: jP
        }
        of wP)(0, SP.m)(AP, gP, ["1", "pending"], lP, GP).then((PP => {
        void 0 !== PP && (0, sP.e)("renderprobe", IP(jP, PP, (0, fP.e)(!1)))
      }))
    }
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);