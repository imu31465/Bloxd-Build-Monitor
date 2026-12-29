export const id = 287;
export const ids = [286, 287];
export const modules = {
  39924: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => Xk
    });
    const Xk = new Set(["chunkBorders"])
  },
  39917: (kk, ek, Ck) => {
    Ck.r(ek), Ck.d(ek, {
      coreDevTools: () => Sk,
      devTools: () => Tk
    });
    var Xk = Ck(1635);
    const Sk = {
      tools: Ck(39924).e,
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
    const Tk = new class {
      constructor() {
        this.host = Sk
      }
      setHost(kk) {
        this.host = null !== kk && void 0 !== kk ? kk : Sk
      }
      supports(kk) {
        return this.host.tools.has(kk)
      }
      downloadScene(kk, ek) {
        return this.host.downloadScene(kk, ek)
      }
      setAmbientLightIntensity(kk) {
        return this.host.setAmbientLightIntensity(kk)
      }
      capturePhoto(kk, ek, Ck) {
        return this.host.capturePhoto(kk, ek, Ck)
      }
      snapshotNextFrame() {
        return this.host.snapshotNextFrame()
      }
    };
    (0, Xk.mb)((() => {
      Tk.setHost(Sk)
    }))
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);