export const id = 268;
export const ids = [267, 268];
export const modules = {
  37750: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => kO
    });
    const kO = new Set(["chunkBorders"])
  },
  37744: (OO, yO, EO) => {
    EO.r(yO), EO.d(yO, {
      coreDevTools: () => LO,
      devTools: () => zO
    });
    var kO = EO(1478);
    const LO = {
      tools: EO(37750).c,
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
    const zO = new class {
      constructor() {
        this.host = LO
      }
      setHost(OO) {
        this.host = null !== OO && void 0 !== OO ? OO : LO
      }
      supports(OO) {
        return this.host.tools.has(OO)
      }
      downloadScene(OO, yO) {
        return this.host.downloadScene(OO, yO)
      }
      setAmbientLightIntensity(OO) {
        return this.host.setAmbientLightIntensity(OO)
      }
      capturePhoto(OO, yO, EO) {
        return this.host.capturePhoto(OO, yO, EO)
      }
      snapshotNextFrame() {
        return this.host.snapshotNextFrame()
      }
    };
    (0, kO.O)((() => {
      zO.setHost(LO)
    }))
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);