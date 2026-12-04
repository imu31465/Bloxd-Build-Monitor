export const id = 239;
export const ids = [238, 239];
export const modules = {
  36512: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => fs
    });
    const fs = new Set(["chunkBorders"])
  },
  36508: (ss, ds, xs) => {
    xs.r(ds), xs.d(ds, {
      ALL_DEV_TOOLS: () => Ys,
      coreDevTools: () => Es,
      devTools: () => rs
    });
    var fs = xs(1015),
      Bs = xs(1536),
      Gs = xs(36512);
    const Ys = new Set(["sceneDownload", "ambientLight", "weaponRaycasts", "chunkBorders"]);
    async function Xs() {
      const {
        noaDevTools: ss
      } = await xs.e(297).then((() => xs(44785)));
      return ss
    }
    const rs = new class {
        constructor() {
          this.loadHost = Xs, this.tools = Ys
        }
        setHost(ss) {
          this.tools = null === ss ? Ys : ss.tools, this.loadHost = null === ss ? Xs : async () => ss
        }
        supports(ss) {
          return this.tools.has(ss)
        }
        async downloadScene(ss, ds) {
          const xs = await this.loadHost();
          await xs.downloadScene(ss, ds)
        }
        async setAmbientLightIntensity(ss) {
          const ds = await this.loadHost();
          await ds.setAmbientLightIntensity(ss)
        }
        async capturePhoto(ss, ds, xs) {
          return (await this.loadHost()).capturePhoto(ss, ds, xs)
        }
        async snapshotNextFrame() {
          return (await this.loadHost()).snapshotNextFrame()
        }
      },
      Es = {
        tools: Gs.c,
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
    fs.D && rs.setHost(Es), (0, Bs.U)((() => {
      rs.setHost(Es)
    }))
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);