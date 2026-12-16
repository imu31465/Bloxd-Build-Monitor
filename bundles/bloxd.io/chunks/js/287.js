export const id = 287;
export const ids = [286, 287];
export const modules = {
  38673: (II, JI, iI) => {
    iI.d(JI, {
      d: () => pI
    });
    const pI = new Set(["chunkBorders"])
  },
  38668: (II, JI, iI) => {
    iI.r(JI), iI.d(JI, {
      coreDevTools: () => rI,
      devTools: () => mI
    });
    var pI = iI(1689);
    const rI = {
      tools: iI(38673).d,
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
    const mI = new class {
      constructor() {
        this.host = rI
      }
      setHost(II) {
        this.host = null !== II && void 0 !== II ? II : rI
      }
      supports(II) {
        return this.host.tools.has(II)
      }
      downloadScene(II, JI) {
        return this.host.downloadScene(II, JI)
      }
      setAmbientLightIntensity(II) {
        return this.host.setAmbientLightIntensity(II)
      }
      capturePhoto(II, JI, iI) {
        return this.host.capturePhoto(II, JI, iI)
      }
      snapshotNextFrame() {
        return this.host.snapshotNextFrame()
      }
    };
    (0, pI.Q)((() => {
      mI.setHost(rI)
    }))
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);