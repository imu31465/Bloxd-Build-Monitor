export const id = 233;
export const ids = [232, 233];
export const modules = {
  35919: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => HF
    });
    const HF = new Set(["chunkBorders"])
  },
  35911: (FF, jF, pF) => {
    pF.r(jF), pF.d(jF, {
      ALL_DEV_TOOLS: () => WF,
      coreDevTools: () => zF,
      devTools: () => KF
    });
    var HF = pF(691),
      oF = pF(1446),
      vF = pF(35919);
    const WF = new Set(["sceneDownload", "ambientLight", "weaponRaycasts", "chunkBorders"]);
    async function tF() {
      const {
        noaDevTools: FF
      } = await pF.e(283).then((() => pF(43673)));
      return FF
    }
    const KF = new class {
        constructor() {
          this.loadHost = tF, this.tools = WF
        }
        setHost(FF) {
          this.tools = null === FF ? WF : FF.tools, this.loadHost = null === FF ? tF : async () => FF
        }
        supports(FF) {
          return this.tools.has(FF)
        }
        async downloadScene(FF, jF) {
          const pF = await this.loadHost();
          await pF.downloadScene(FF, jF)
        }
        async setAmbientLightIntensity(FF) {
          const jF = await this.loadHost();
          await jF.setAmbientLightIntensity(FF)
        }
        async capturePhoto(FF, jF, pF) {
          return (await this.loadHost()).capturePhoto(FF, jF, pF)
        }
        async snapshotNextFrame() {
          return (await this.loadHost()).snapshotNextFrame()
        }
      },
      zF = {
        tools: vF.b,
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
    HF.G && KF.setHost(zF), (0, oF.L)((() => {
      KF.setHost(zF)
    }))
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);