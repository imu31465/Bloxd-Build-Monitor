export const id = 221;
export const ids = [220, 221];
export const modules = {
  35354: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      e: () => eJ
    });
    const eJ = new Set(["chunkBorders"])
  },
  35347: (JJ, ZJ, cJ) => {
    cJ.r(ZJ), cJ.d(ZJ, {
      ALL_DEV_TOOLS: () => WJ,
      coreDevTools: () => FJ,
      devTools: () => xJ
    });
    var eJ = cJ(676),
      sJ = cJ(1332),
      nJ = cJ(35354);
    const WJ = new Set(["sceneDownload", "ambientLight", "weaponRaycasts", "chunkBorders"]);
    async function PJ() {
      const {
        noaDevTools: JJ
      } = await cJ.e(270).then((() => cJ(43033)));
      return JJ
    }
    const xJ = new class {
        constructor() {
          this.loadHost = PJ, this.tools = WJ
        }
        setHost(JJ) {
          this.tools = null === JJ ? WJ : JJ.tools, this.loadHost = null === JJ ? PJ : async () => JJ
        }
        supports(JJ) {
          return this.tools.has(JJ)
        }
        async downloadScene(JJ, ZJ) {
          const cJ = await this.loadHost();
          await cJ.downloadScene(JJ, ZJ)
        }
        async setAmbientLightIntensity(JJ) {
          const ZJ = await this.loadHost();
          await ZJ.setAmbientLightIntensity(JJ)
        }
        async capturePhoto(JJ, ZJ, cJ) {
          return (await this.loadHost()).capturePhoto(JJ, ZJ, cJ)
        }
        async snapshotNextFrame() {
          return (await this.loadHost()).snapshotNextFrame()
        }
      },
      FJ = {
        tools: nJ.e,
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
    eJ.E && xJ.setHost(FJ), (0, sJ.E)((() => {
      xJ.setHost(FJ)
    }))
  }
};
Object.freeze(modules);
for (const JJ in modules) Object.freeze(modules[JJ]);