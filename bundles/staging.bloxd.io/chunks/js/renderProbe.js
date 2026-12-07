export const id = 65;
export const ids = [65];
export const modules = {
  58021: (xx, px, gx) => {
    gx.d(px, {
      startRenderProbe: () => sx
    });
    var Zx = gx(766),
      Px = gx(5914),
      Ux = gx(4468),
      bx = gx(6080);
    const Fx = 1e3,
      fx = 36e5,
      zx = [{
        field: "decodeProbe",
        name: "decode probe"
      }, {
        field: "particleProbe",
        name: "particle probe"
      }];

    function kx(xx, px, gx) {
      var Px, Ux;
      return `${xx}; ${gx?`os ${gx.os}, gpu ${null!==(Px=gx.gpuFamily)&&void 0!==Px?Px:"unknown"} ${null!==(Ux=gx.gpuModel)&&void 0!==Ux?Ux:"unknown"}`:"device unknown"}, version ${Zx.e}; ${px}`
    }

    function sx(xx) {
      var px;
      const gx = null !== (px = null === xx || void 0 === xx ? void 0 : xx.backend) && void 0 !== px ? px : "none";
      if ("webgl" !== gx) {
        const xx = (0, bx.e)();
        for (const {
            field: px
          }
          of zx) delete xx[px];
        return void(0, Ux.i)("renderprobe", `decode and particle probes not run: the renderer is ${gx}, and they read WebGL2's draws`)
      }
      const Zx = (0, bx.e)();
      for (const {
          field: sx,
          name: ax
        }
        of zx)(0, bx.i)(Zx, sx, ["1", "pending"], fx, Fx).then((xx => {
        void 0 !== xx && (0, Ux.i)("renderprobe", kx(ax, xx, (0, Px.c)(!1)))
      }))
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);