export const id = 71;
export const ids = [71];
export const modules = {
  56416: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      startRenderProbe: () => tw
    });
    var Fw = Uw(802),
      Dw = Uw(6823),
      uw = Uw(1691),
      jw = Uw(6933);
    const pw = 1e3,
      ow = 36e5,
      Lw = [{
        field: "decodeProbe",
        name: "decode probe"
      }, {
        field: "particleProbe",
        name: "particle probe"
      }];

    function Kw(ww, Pw, Uw) {
      var Dw, uw;
      return `${ww}; ${Uw?`os ${Uw.os}, gpu ${null!==(Dw=Uw.gpuFamily)&&void 0!==Dw?Dw:"unknown"} ${null!==(uw=Uw.gpuModel)&&void 0!==uw?uw:"unknown"}`:"device unknown"}, version ${Fw.d}; ${Pw}`
    }

    function tw(ww) {
      var Pw;
      const Uw = null !== (Pw = null === ww || void 0 === ww ? void 0 : ww.backend) && void 0 !== Pw ? Pw : "none";
      if ("webgl" !== Uw) {
        const ww = (0, jw.i)();
        for (const {
            field: Pw
          }
          of Lw) delete ww[Pw];
        return void(0, uw.i)("renderprobe", `decode and particle probes not run: the renderer is ${Uw}, and they read WebGL2's draws`)
      }
      const Fw = (0, jw.i)();
      for (const {
          field: tw,
          name: ew
        }
        of Lw)(0, jw.j)(Fw, tw, ["1", "pending"], ow, pw).then((ww => {
        void 0 !== ww && (0, uw.i)("renderprobe", Kw(ew, ww, (0, Dw.b)(!1)))
      }))
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);