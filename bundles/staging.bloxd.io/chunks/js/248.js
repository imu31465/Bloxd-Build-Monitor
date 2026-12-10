export const id = 248;
export const ids = [247, 248];
export const modules = {
  37273: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => tN
    });
    const tN = new Set(["chunkBorders"])
  },
  37270: (NN, nN, eN) => {
    eN.r(nN), eN.d(nN, {
      ALL_DEV_TOOLS: () => uN,
      coreDevTools: () => FN,
      devTools: () => HN
    });
    var tN = eN(1060),
      ON = eN(1542),
      VN = eN(37273);
    const uN = new Set(["sceneDownload", "ambientLight", "weaponRaycasts", "chunkBorders"]);
    async function KN() {
      const {
        noaDevTools: NN
      } = await eN.e(309).then((() => eN(45772)));
      return NN
    }
    const HN = new class {
        constructor() {
          this.loadHost = KN, this.tools = uN
        }
        setHost(NN) {
          this.tools = null === NN ? uN : NN.tools, this.loadHost = null === NN ? KN : async () => NN
        }
        supports(NN) {
          return this.tools.has(NN)
        }
        async downloadScene(NN, nN) {
          const eN = await this.loadHost();
          await eN.downloadScene(NN, nN)
        }
        async setAmbientLightIntensity(NN) {
          const nN = await this.loadHost();
          await nN.setAmbientLightIntensity(NN)
        }
        async capturePhoto(NN, nN, eN) {
          return (await this.loadHost()).capturePhoto(NN, nN, eN)
        }
        async snapshotNextFrame() {
          return (await this.loadHost()).snapshotNextFrame()
        }
      },
      FN = {
        tools: VN.b,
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
    tN.F && HN.setHost(FN), (0, ON.P)((() => {
      HN.setHost(FN)
    }))
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);