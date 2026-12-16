export const id = 287;
export const ids = [286, 287];
export const modules = {
  38320: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => Fw
    });
    const Fw = new Set(["chunkBorders"])
  },
  38318: (ww, Pw, Uw) => {
    Uw.r(Pw), Uw.d(Pw, {
      coreDevTools: () => Dw,
      devTools: () => uw
    });
    var Fw = Uw(1644);
    const Dw = {
      tools: Uw(38320).b,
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
    const uw = new class {
      constructor() {
        this.host = Dw
      }
      setHost(ww) {
        this.host = null !== ww && void 0 !== ww ? ww : Dw
      }
      supports(ww) {
        return this.host.tools.has(ww)
      }
      downloadScene(ww, Pw) {
        return this.host.downloadScene(ww, Pw)
      }
      setAmbientLightIntensity(ww) {
        return this.host.setAmbientLightIntensity(ww)
      }
      capturePhoto(ww, Pw, Uw) {
        return this.host.capturePhoto(ww, Pw, Uw)
      }
      snapshotNextFrame() {
        return this.host.snapshotNextFrame()
      }
    };
    (0, Fw.$)((() => {
      uw.setHost(Dw)
    }))
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);