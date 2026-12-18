export const id = 290;
export const ids = [289, 290];
export const modules = {
  38724: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => Me
    });
    const Me = new Set(["chunkBorders"])
  },
  38716: (ee, Pe, Ne) => {
    Ne.r(Pe), Ne.d(Pe, {
      coreDevTools: () => qe,
      devTools: () => ye
    });
    var Me = Ne(1668);
    const qe = {
      tools: Ne(38724).e,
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
    const ye = new class {
      constructor() {
        this.host = qe
      }
      setHost(ee) {
        this.host = null !== ee && void 0 !== ee ? ee : qe
      }
      supports(ee) {
        return this.host.tools.has(ee)
      }
      downloadScene(ee, Pe) {
        return this.host.downloadScene(ee, Pe)
      }
      setAmbientLightIntensity(ee) {
        return this.host.setAmbientLightIntensity(ee)
      }
      capturePhoto(ee, Pe, Ne) {
        return this.host.capturePhoto(ee, Pe, Ne)
      }
      snapshotNextFrame() {
        return this.host.snapshotNextFrame()
      }
    };
    (0, Me.ab)((() => {
      ye.setHost(qe)
    }))
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);