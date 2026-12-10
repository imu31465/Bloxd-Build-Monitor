export const id = 249;
export const ids = [248, 249];
export const modules = {
  37222: (ff, tf, If) => {
    If.d(tf, {
      d: () => bf
    });
    const bf = new Set(["chunkBorders"])
  },
  37213: (ff, tf, If) => {
    If.r(tf), If.d(tf, {
      coreDevTools: () => ef,
      devTools: () => Lf
    });
    var bf = If(1490);
    const ef = {
      tools: If(37222).d,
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
    const Lf = new class {
      constructor() {
        this.host = ef
      }
      setHost(ff) {
        this.host = null !== ff && void 0 !== ff ? ff : ef
      }
      supports(ff) {
        return this.host.tools.has(ff)
      }
      downloadScene(ff, tf) {
        return this.host.downloadScene(ff, tf)
      }
      setAmbientLightIntensity(ff) {
        return this.host.setAmbientLightIntensity(ff)
      }
      capturePhoto(ff, tf, If) {
        return this.host.capturePhoto(ff, tf, If)
      }
      snapshotNextFrame() {
        return this.host.snapshotNextFrame()
      }
    };
    (0, bf.K)((() => {
      Lf.setHost(ef)
    }))
  }
};
Object.freeze(modules);
for (const ff in modules) Object.freeze(modules[ff]);