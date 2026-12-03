export const id = 239;
export const ids = [238, 239];
export const modules = {
  36599: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => tU
    });
    const tU = new Set(["chunkBorders"])
  },
  36597: (UU, uU, FU) => {
    FU.r(uU), FU.d(uU, {
      ALL_DEV_TOOLS: () => pU,
      coreDevTools: () => dU,
      devTools: () => NU
    });
    var tU = FU(755),
      aU = FU(1576),
      gU = FU(36599);
    const pU = new Set(["sceneDownload", "ambientLight", "weaponRaycasts", "chunkBorders"]);
    async function nU() {
      const {
        noaDevTools: UU
      } = await FU.e(297).then((() => FU(44826)));
      return UU
    }
    const NU = new class {
        constructor() {
          this.loadHost = nU, this.tools = pU
        }
        setHost(UU) {
          this.tools = null === UU ? pU : UU.tools, this.loadHost = null === UU ? nU : async () => UU
        }
        supports(UU) {
          return this.tools.has(UU)
        }
        async downloadScene(UU, uU) {
          const FU = await this.loadHost();
          await FU.downloadScene(UU, uU)
        }
        async setAmbientLightIntensity(UU) {
          const uU = await this.loadHost();
          await uU.setAmbientLightIntensity(UU)
        }
        async capturePhoto(UU, uU, FU) {
          return (await this.loadHost()).capturePhoto(UU, uU, FU)
        }
        async snapshotNextFrame() {
          return (await this.loadHost()).snapshotNextFrame()
        }
      },
      dU = {
        tools: gU.c,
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
    tU.H && NU.setHost(dU), (0, aU.J)((() => {
      NU.setHost(dU)
    }))
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);