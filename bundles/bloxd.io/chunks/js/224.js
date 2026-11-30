export const id = 224;
export const ids = [223, 224];
export const modules = {
  35696: (CC, DC, lC) => {
    lC.d(DC, {
      b: () => oC
    });
    const oC = new Set(["chunkBorders"])
  },
  35694: (CC, DC, lC) => {
    lC.r(DC), lC.d(DC, {
      ALL_DEV_TOOLS: () => AC,
      coreDevTools: () => vC,
      devTools: () => LC
    });
    var oC = lC(728),
      aC = lC(1450),
      PC = lC(35696);
    const AC = new Set(["sceneDownload", "ambientLight", "weaponRaycasts", "chunkBorders"]);
    async function KC() {
      const {
        noaDevTools: CC
      } = await lC.e(277).then((() => lC(43395)));
      return CC
    }
    const LC = new class {
        constructor() {
          this.loadHost = KC, this.tools = AC
        }
        setHost(CC) {
          this.tools = null === CC ? AC : CC.tools, this.loadHost = null === CC ? KC : async () => CC
        }
        supports(CC) {
          return this.tools.has(CC)
        }
        async downloadScene(CC, DC) {
          const lC = await this.loadHost();
          await lC.downloadScene(CC, DC)
        }
        async setAmbientLightIntensity(CC) {
          const DC = await this.loadHost();
          await DC.setAmbientLightIntensity(CC)
        }
        async capturePhoto(CC, DC, lC) {
          return (await this.loadHost()).capturePhoto(CC, DC, lC)
        }
        async snapshotNextFrame() {
          return (await this.loadHost()).snapshotNextFrame()
        }
      },
      vC = {
        tools: PC.b,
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
    oC.I && LC.setHost(vC), (0, aC.M)((() => {
      LC.setHost(vC)
    }))
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);