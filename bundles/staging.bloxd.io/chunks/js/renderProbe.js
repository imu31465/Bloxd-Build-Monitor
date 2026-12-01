export const id = 60;
export const ids = [60];
export const modules = {
  55994: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      startRenderProbe: () => ox
    });
    var rx = Ox(737),
      Kx = Ox(5445),
      hx = Ox(4160),
      cx = Ox(5605);
    const Jx = 1e3,
      tx = 36e5,
      Sx = [{
        field: "decodeProbe",
        name: "decode probe"
      }, {
        field: "particleProbe",
        name: "particle probe"
      }];

    function Dx(xx, Hx, Ox) {
      var Kx, hx;
      return `${xx}; ${Ox?`os ${Ox.os}, gpu ${null!==(Kx=Ox.gpuFamily)&&void 0!==Kx?Kx:"unknown"} ${null!==(hx=Ox.gpuModel)&&void 0!==hx?hx:"unknown"}`:"device unknown"}, version ${rx.c}; ${Hx}`
    }

    function ox(xx) {
      var Hx;
      const Ox = null !== (Hx = null === xx || void 0 === xx ? void 0 : xx.backend) && void 0 !== Hx ? Hx : "none";
      if ("webgl" !== Ox) {
        const xx = (0, cx.g)();
        for (const {
            field: Hx
          }
          of Sx) delete xx[Hx];
        return void(0, hx.j)("renderprobe", `decode and particle probes not run: the renderer is ${Ox}, and they read WebGL2's draws`)
      }
      const rx = (0, cx.g)();
      for (const {
          field: ox,
          name: ix
        }
        of Sx)(0, cx.k)(rx, ox, ["1", "pending"], tx, Jx).then((xx => {
        void 0 !== xx && (0, hx.j)("renderprobe", Dx(ix, xx, (0, Kx.b)(!1)))
      }))
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);