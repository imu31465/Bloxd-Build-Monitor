export const id = 239;
export const ids = [238, 239];
export const modules = {
  36296: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => KF
    });
    const KF = new Set(["chunkBorders"])
  },
  36289: (FF, cF, IF) => {
    IF.r(cF), IF.d(cF, {
      ALL_DEV_TOOLS: () => uF,
      coreDevTools: () => oF,
      devTools: () => bF
    });
    var KF = IF(1032),
      sF = IF(1509),
      AF = IF(36296);
    const uF = new Set(["sceneDownload", "ambientLight", "weaponRaycasts", "chunkBorders"]);
    async function iF() {
      const {
        noaDevTools: FF
      } = await IF.e(296).then((() => IF(44424)));
      return FF
    }
    const bF = new class {
        constructor() {
          this.loadHost = iF, this.tools = uF
        }
        setHost(FF) {
          this.tools = null === FF ? uF : FF.tools, this.loadHost = null === FF ? iF : async () => FF
        }
        supports(FF) {
          return this.tools.has(FF)
        }
        async downloadScene(FF, cF) {
          const IF = await this.loadHost();
          await IF.downloadScene(FF, cF)
        }
        async setAmbientLightIntensity(FF) {
          const cF = await this.loadHost();
          await cF.setAmbientLightIntensity(FF)
        }
        async capturePhoto(FF, cF, IF) {
          return (await this.loadHost()).capturePhoto(FF, cF, IF)
        }
        async snapshotNextFrame() {
          return (await this.loadHost()).snapshotNextFrame()
        }
      },
      oF = {
        tools: AF.d,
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
    KF.D && bF.setHost(oF), (0, sF.O)((() => {
      bF.setHost(oF)
    }))
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);