export const id = 239;
export const ids = [238, 239];
export const modules = {
  36368: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => ks
    });
    const ks = new Set(["chunkBorders"])
  },
  36361: (ss, Cs, ts) => {
    ts.r(Cs), ts.d(Cs, {
      ALL_DEV_TOOLS: () => Ps,
      coreDevTools: () => hs,
      devTools: () => zs
    });
    var ks = ts(994),
      os = ts(1540),
      Es = ts(36368);
    const Ps = new Set(["sceneDownload", "ambientLight", "weaponRaycasts", "chunkBorders"]);
    async function Os() {
      const {
        noaDevTools: ss
      } = await ts.e(296).then((() => ts(44593)));
      return ss
    }
    const zs = new class {
        constructor() {
          this.loadHost = Os, this.tools = Ps
        }
        setHost(ss) {
          this.tools = null === ss ? Ps : ss.tools, this.loadHost = null === ss ? Os : async () => ss
        }
        supports(ss) {
          return this.tools.has(ss)
        }
        async downloadScene(ss, Cs) {
          const ts = await this.loadHost();
          await ts.downloadScene(ss, Cs)
        }
        async setAmbientLightIntensity(ss) {
          const Cs = await this.loadHost();
          await Cs.setAmbientLightIntensity(ss)
        }
        async capturePhoto(ss, Cs, ts) {
          return (await this.loadHost()).capturePhoto(ss, Cs, ts)
        }
        async snapshotNextFrame() {
          return (await this.loadHost()).snapshotNextFrame()
        }
      },
      hs = {
        tools: Es.b,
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
    ks.G && zs.setHost(hs), (0, os.O)((() => {
      zs.setHost(hs)
    }))
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);