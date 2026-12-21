export const id = 290;
export const ids = [289, 290];
export const modules = {
  38925: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => rk
    });
    const rk = new Set(["chunkBorders"])
  },
  38923: (kk, Rk, jk) => {
    jk.r(Rk), jk.d(Rk, {
      coreDevTools: () => Yk,
      devTools: () => Qk
    });
    var rk = jk(1663);
    const Yk = {
      tools: jk(38925).c,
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
    const Qk = new class {
      constructor() {
        this.host = Yk
      }
      setHost(kk) {
        this.host = null !== kk && void 0 !== kk ? kk : Yk
      }
      supports(kk) {
        return this.host.tools.has(kk)
      }
      downloadScene(kk, Rk) {
        return this.host.downloadScene(kk, Rk)
      }
      setAmbientLightIntensity(kk) {
        return this.host.setAmbientLightIntensity(kk)
      }
      capturePhoto(kk, Rk, jk) {
        return this.host.capturePhoto(kk, Rk, jk)
      }
      snapshotNextFrame() {
        return this.host.snapshotNextFrame()
      }
    };
    (0, rk.cb)((() => {
      Qk.setHost(Yk)
    }))
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);