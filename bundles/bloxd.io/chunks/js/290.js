export const id = 290;
export const ids = [289, 290];
export const modules = {
  38766: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => TO
    });
    const TO = new Set(["chunkBorders"])
  },
  38762: (OO, DO, MO) => {
    MO.r(DO), MO.d(DO, {
      coreDevTools: () => SO,
      devTools: () => HO
    });
    var TO = MO(1624);
    const SO = {
      tools: MO(38766).c,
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
    const HO = new class {
      constructor() {
        this.host = SO
      }
      setHost(OO) {
        this.host = null !== OO && void 0 !== OO ? OO : SO
      }
      supports(OO) {
        return this.host.tools.has(OO)
      }
      downloadScene(OO, DO) {
        return this.host.downloadScene(OO, DO)
      }
      setAmbientLightIntensity(OO) {
        return this.host.setAmbientLightIntensity(OO)
      }
      capturePhoto(OO, DO, MO) {
        return this.host.capturePhoto(OO, DO, MO)
      }
      snapshotNextFrame() {
        return this.host.snapshotNextFrame()
      }
    };
    (0, TO.Z)((() => {
      HO.setHost(SO)
    }))
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);