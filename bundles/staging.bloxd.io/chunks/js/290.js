export const id = 290;
export const ids = [289, 290];
export const modules = {
  39196: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => nU
    });
    const nU = new Set(["chunkBorders"])
  },
  39188: (UU, jU, eU) => {
    eU.r(jU), eU.d(jU, {
      coreDevTools: () => FU,
      devTools: () => OU
    });
    var nU = eU(1679);
    const FU = {
      tools: eU(39196).c,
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
    const OU = new class {
      constructor() {
        this.host = FU
      }
      setHost(UU) {
        this.host = null !== UU && void 0 !== UU ? UU : FU
      }
      supports(UU) {
        return this.host.tools.has(UU)
      }
      downloadScene(UU, jU) {
        return this.host.downloadScene(UU, jU)
      }
      setAmbientLightIntensity(UU) {
        return this.host.setAmbientLightIntensity(UU)
      }
      capturePhoto(UU, jU, eU) {
        return this.host.capturePhoto(UU, jU, eU)
      }
      snapshotNextFrame() {
        return this.host.snapshotNextFrame()
      }
    };
    (0, nU.S)((() => {
      OU.setHost(FU)
    }))
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);