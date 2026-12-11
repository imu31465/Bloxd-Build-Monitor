export const id = 256;
export const ids = [255, 256];
export const modules = {
  37331: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      e: () => Kx
    });
    const Kx = new Set(["chunkBorders"])
  },
  37328: (xx, Ex, Hx) => {
    Hx.r(Ex), Hx.d(Ex, {
      coreDevTools: () => rx,
      devTools: () => vx
    });
    var Kx = Hx(1520);
    const rx = {
      tools: Hx(37331).e,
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
    const vx = new class {
      constructor() {
        this.host = rx
      }
      setHost(xx) {
        this.host = null !== xx && void 0 !== xx ? xx : rx
      }
      supports(xx) {
        return this.host.tools.has(xx)
      }
      downloadScene(xx, Ex) {
        return this.host.downloadScene(xx, Ex)
      }
      setAmbientLightIntensity(xx) {
        return this.host.setAmbientLightIntensity(xx)
      }
      capturePhoto(xx, Ex, Hx) {
        return this.host.capturePhoto(xx, Ex, Hx)
      }
      snapshotNextFrame() {
        return this.host.snapshotNextFrame()
      }
    };
    (0, Kx.P)((() => {
      vx.setHost(rx)
    }))
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);