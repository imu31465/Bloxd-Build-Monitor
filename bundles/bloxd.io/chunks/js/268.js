export const id = 268;
export const ids = [267, 268];
export const modules = {
  38074: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => lY
    });
    const lY = new Set(["chunkBorders"])
  },
  38071: (YY, QY, bY) => {
    bY.r(QY), bY.d(QY, {
      coreDevTools: () => HY,
      devTools: () => vY
    });
    var lY = bY(1636);
    const HY = {
      tools: bY(38074).e,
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
    const vY = new class {
      constructor() {
        this.host = HY
      }
      setHost(YY) {
        this.host = null !== YY && void 0 !== YY ? YY : HY
      }
      supports(YY) {
        return this.host.tools.has(YY)
      }
      downloadScene(YY, QY) {
        return this.host.downloadScene(YY, QY)
      }
      setAmbientLightIntensity(YY) {
        return this.host.setAmbientLightIntensity(YY)
      }
      capturePhoto(YY, QY, bY) {
        return this.host.capturePhoto(YY, QY, bY)
      }
      snapshotNextFrame() {
        return this.host.snapshotNextFrame()
      }
    };
    (0, lY.R)((() => {
      vY.setHost(HY)
    }))
  }
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);