export const id = 66;
export const ids = [66];
export const modules = {
  54413: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      startRenderProbe: () => px
    });
    var Kx = Hx(738),
      rx = Hx(6297),
      vx = Hx(2888),
      Bx = Hx(6382);
    const ox = 1e3,
      fx = 36e5,
      cx = [{
        field: "decodeProbe",
        name: "decode probe"
      }, {
        field: "particleProbe",
        name: "particle probe"
      }];

    function Tx(xx, Ex, Hx) {
      var rx, vx;
      return `${xx}; ${Hx?`os ${Hx.os}, gpu ${null!==(rx=Hx.gpuFamily)&&void 0!==rx?rx:"unknown"} ${null!==(vx=Hx.gpuModel)&&void 0!==vx?vx:"unknown"}`:"device unknown"}, version ${Kx.d}; ${Ex}`
    }

    function px(xx) {
      var Ex;
      const Hx = null !== (Ex = null === xx || void 0 === xx ? void 0 : xx.backend) && void 0 !== Ex ? Ex : "none";
      if ("webgl" !== Hx) {
        const xx = (0, Bx.e)();
        for (const {
            field: Ex
          }
          of cx) delete xx[Ex];
        return void(0, vx.m)("renderprobe", `decode and particle probes not run: the renderer is ${Hx}, and they read WebGL2's draws`)
      }
      const Kx = (0, Bx.e)();
      for (const {
          field: px,
          name: hx
        }
        of cx)(0, Bx.i)(Kx, px, ["1", "pending"], fx, ox).then((xx => {
        void 0 !== xx && (0, vx.m)("renderprobe", Tx(hx, xx, (0, rx.d)(!1)))
      }))
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);