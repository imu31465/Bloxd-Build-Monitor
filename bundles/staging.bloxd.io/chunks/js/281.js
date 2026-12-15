export const id = 281;
export const ids = [280, 281];
export const modules = {
  38322: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => kD
    });
    const kD = new Set(["chunkBorders"])
  },
  38320: (DD, JD, FD) => {
    FD.r(JD), FD.d(JD, {
      coreDevTools: () => sD,
      devTools: () => UD
    });
    var kD = FD(1578);
    const sD = {
      tools: FD(38322).b,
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
    const UD = new class {
      constructor() {
        this.host = sD
      }
      setHost(DD) {
        this.host = null !== DD && void 0 !== DD ? DD : sD
      }
      supports(DD) {
        return this.host.tools.has(DD)
      }
      downloadScene(DD, JD) {
        return this.host.downloadScene(DD, JD)
      }
      setAmbientLightIntensity(DD) {
        return this.host.setAmbientLightIntensity(DD)
      }
      capturePhoto(DD, JD, FD) {
        return this.host.capturePhoto(DD, JD, FD)
      }
      snapshotNextFrame() {
        return this.host.snapshotNextFrame()
      }
    };
    (0, kD.U)((() => {
      UD.setHost(sD)
    }))
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);