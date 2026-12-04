export const id = 239;
export const ids = [238, 239];
export const modules = {
  36294: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => Ps
    });
    const Ps = new Set(["chunkBorders"])
  },
  36286: (ss, Ms, qs) => {
    qs.r(Ms), qs.d(Ms, {
      ALL_DEV_TOOLS: () => bs,
      coreDevTools: () => Fs,
      devTools: () => vs
    });
    var Ps = qs(1048),
      as = qs(1576),
      Ys = qs(36294);
    const bs = new Set(["sceneDownload", "ambientLight", "weaponRaycasts", "chunkBorders"]);
    async function gs() {
      const {
        noaDevTools: ss
      } = await qs.e(296).then((() => qs(44539)));
      return ss
    }
    const vs = new class {
        constructor() {
          this.loadHost = gs, this.tools = bs
        }
        setHost(ss) {
          this.tools = null === ss ? bs : ss.tools, this.loadHost = null === ss ? gs : async () => ss
        }
        supports(ss) {
          return this.tools.has(ss)
        }
        async downloadScene(ss, Ms) {
          const qs = await this.loadHost();
          await qs.downloadScene(ss, Ms)
        }
        async setAmbientLightIntensity(ss) {
          const Ms = await this.loadHost();
          await Ms.setAmbientLightIntensity(ss)
        }
        async capturePhoto(ss, Ms, qs) {
          return (await this.loadHost()).capturePhoto(ss, Ms, qs)
        }
        async snapshotNextFrame() {
          return (await this.loadHost()).snapshotNextFrame()
        }
      },
      Fs = {
        tools: Ys.c,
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
    Ps.J && vs.setHost(Fs), (0, as.P)((() => {
      vs.setHost(Fs)
    }))
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);