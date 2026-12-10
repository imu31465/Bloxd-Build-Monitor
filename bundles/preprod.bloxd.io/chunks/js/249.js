export const id = 249;
export const ids = [248, 249];
export const modules = {
  37222: (rr, Wr, or) => {
    or.d(Wr, {
      e: () => mr
    });
    const mr = new Set(["chunkBorders"])
  },
  37214: (rr, Wr, or) => {
    or.r(Wr), or.d(Wr, {
      coreDevTools: () => xr,
      devTools: () => Vr
    });
    var mr = or(1443);
    const xr = {
      tools: or(37222).e,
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
    const Vr = new class {
      constructor() {
        this.host = xr
      }
      setHost(rr) {
        this.host = null !== rr && void 0 !== rr ? rr : xr
      }
      supports(rr) {
        return this.host.tools.has(rr)
      }
      downloadScene(rr, Wr) {
        return this.host.downloadScene(rr, Wr)
      }
      setAmbientLightIntensity(rr) {
        return this.host.setAmbientLightIntensity(rr)
      }
      capturePhoto(rr, Wr, or) {
        return this.host.capturePhoto(rr, Wr, or)
      }
      snapshotNextFrame() {
        return this.host.snapshotNextFrame()
      }
    };
    (0, mr.T)((() => {
      Vr.setHost(xr)
    }))
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);