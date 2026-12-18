export const id = 71;
export const ids = [71];
export const modules = {
  56046: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      startRenderProbe: () => xe
    });
    var Me = Ne(760),
      qe = Ne(6871),
      ye = Ne(1723),
      Ye = Ne(6993);
    const te = 1e3,
      le = 36e5,
      se = [{
        field: "decodeProbe",
        name: "decode probe"
      }, {
        field: "particleProbe",
        name: "particle probe"
      }];

    function Qe(ee, Pe, Ne) {
      var qe, ye;
      return `${ee}; ${Ne?`os ${Ne.os}, gpu ${null!==(qe=Ne.gpuFamily)&&void 0!==qe?qe:"unknown"} ${null!==(ye=Ne.gpuModel)&&void 0!==ye?ye:"unknown"}`:"device unknown"}, version ${Me.b}; ${Pe}`
    }

    function xe(ee) {
      var Pe;
      const Ne = null !== (Pe = null === ee || void 0 === ee ? void 0 : ee.backend) && void 0 !== Pe ? Pe : "none";
      if ("webgl" !== Ne) {
        const ee = (0, Ye.f)();
        for (const {
            field: Pe
          }
          of se) delete ee[Pe];
        return void(0, ye.l)("renderprobe", `decode and particle probes not run: the renderer is ${Ne}, and they read WebGL2's draws`)
      }
      const Me = (0, Ye.f)();
      for (const {
          field: xe,
          name: Re
        }
        of se)(0, Ye.j)(Me, xe, ["1", "pending"], le, te).then((ee => {
        void 0 !== ee && (0, ye.l)("renderprobe", Qe(Re, ee, (0, qe.e)(!1)))
      }))
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);