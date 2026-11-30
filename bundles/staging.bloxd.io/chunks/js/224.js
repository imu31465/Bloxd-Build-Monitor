export const id = 224;
export const ids = [223, 224];
export const modules = {
  35594: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => Ts
    });
    const Ts = new Set(["chunkBorders"])
  },
  35590: (ss, Qs, fs) => {
    fs.r(Qs), fs.d(Qs, {
      ALL_DEV_TOOLS: () => Ks,
      coreDevTools: () => vs,
      devTools: () => Fs
    });
    var Ts = fs(676),
      ws = fs(1380),
      Ds = fs(35594);
    const Ks = new Set(["sceneDownload", "ambientLight", "weaponRaycasts", "chunkBorders"]);
    async function ls() {
      const {
        noaDevTools: ss
      } = await fs.e(277).then((() => fs(43281)));
      return ss
    }
    const Fs = new class {
        constructor() {
          this.loadHost = ls, this.tools = Ks
        }
        setHost(ss) {
          this.tools = null === ss ? Ks : ss.tools, this.loadHost = null === ss ? ls : async () => ss
        }
        supports(ss) {
          return this.tools.has(ss)
        }
        async downloadScene(ss, Qs) {
          const fs = await this.loadHost();
          await fs.downloadScene(ss, Qs)
        }
        async setAmbientLightIntensity(ss) {
          const Qs = await this.loadHost();
          await Qs.setAmbientLightIntensity(ss)
        }
        async capturePhoto(ss, Qs, fs) {
          return (await this.loadHost()).capturePhoto(ss, Qs, fs)
        }
        async snapshotNextFrame() {
          return (await this.loadHost()).snapshotNextFrame()
        }
      },
      vs = {
        tools: Ds.d,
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
    Ts.G && Fs.setHost(vs), (0, ws.P)((() => {
      Fs.setHost(vs)
    }))
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);