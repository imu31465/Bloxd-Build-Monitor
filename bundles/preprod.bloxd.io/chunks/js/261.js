export const id = 261;
export const ids = [260, 261];
export const modules = {
  37196: (TT, wT, NT) => {
    NT.d(wT, {
      d: () => dT
    });
    const dT = new Set(["chunkBorders"])
  },
  37190: (TT, wT, NT) => {
    NT.r(wT), NT.d(wT, {
      coreDevTools: () => yT,
      devTools: () => rT
    });
    var dT = NT(1553);
    const yT = {
      tools: NT(37196).d,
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
    const rT = new class {
      constructor() {
        this.host = yT
      }
      setHost(TT) {
        this.host = null !== TT && void 0 !== TT ? TT : yT
      }
      supports(TT) {
        return this.host.tools.has(TT)
      }
      downloadScene(TT, wT) {
        return this.host.downloadScene(TT, wT)
      }
      setAmbientLightIntensity(TT) {
        return this.host.setAmbientLightIntensity(TT)
      }
      capturePhoto(TT, wT, NT) {
        return this.host.capturePhoto(TT, wT, NT)
      }
      snapshotNextFrame() {
        return this.host.snapshotNextFrame()
      }
    };
    (0, dT.U)((() => {
      rT.setHost(yT)
    }))
  }
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);