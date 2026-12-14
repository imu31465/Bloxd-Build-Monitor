export const id = 268;
export const ids = [267, 268];
export const modules = {
  37892: (pp, op, gp) => {
    gp.d(op, {
      d: () => Zp
    });
    const Zp = new Set(["chunkBorders"])
  },
  37887: (pp, op, gp) => {
    gp.r(op), gp.d(op, {
      coreDevTools: () => Tp,
      devTools: () => zp
    });
    var Zp = gp(1678);
    const Tp = {
      tools: gp(37892).d,
      downloadScene: async () => {
        throw new Error("This client can't download the scene")
      },
      setAmbientLightIntensity: async () => {
        throw new Error("This client can't set the ambient light")
      },
      capturePhoto: async () => {
        throw new Error("No game is drawing yet")
      },
      snapshotNextFrame: async () => {
        throw new Error("No game is drawing yet")
      }
    };
    const zp = new class {
      constructor() {
        this.host = Tp
      }
      setHost(pp) {
        this.host = null !== pp && void 0 !== pp ? pp : Tp
      }
      supports(pp) {
        return this.host.tools.has(pp)
      }
      downloadScene(pp, op) {
        return this.host.downloadScene(pp, op)
      }
      setAmbientLightIntensity(pp) {
        return this.host.setAmbientLightIntensity(pp)
      }
      capturePhoto(pp, op, gp) {
        return this.host.capturePhoto(pp, op, gp)
      }
      snapshotNextFrame() {
        return this.host.snapshotNextFrame()
      }
    };
    (0, Zp.G)((() => {
      zp.setHost(Tp)
    }))
  }
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);