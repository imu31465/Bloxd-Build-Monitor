export const id = 242;
export const ids = [241, 242];
export const modules = {
  36947: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => AP
    });
    const AP = new Set(["chunkBorders"])
  },
  36940: (PP, JP, RP) => {
    RP.r(JP), RP.d(JP, {
      ALL_DEV_TOOLS: () => SP,
      coreDevTools: () => wP,
      devTools: () => lP
    });
    var AP = RP(1054),
      fP = RP(1554),
      sP = RP(36947);
    const SP = new Set(["sceneDownload", "ambientLight", "weaponRaycasts", "chunkBorders"]);
    async function GP() {
      const {
        noaDevTools: PP
      } = await RP.e(304).then((() => RP(45569)));
      return PP
    }
    const lP = new class {
        constructor() {
          this.loadHost = GP, this.tools = SP
        }
        setHost(PP) {
          this.tools = null === PP ? SP : PP.tools, this.loadHost = null === PP ? GP : async () => PP
        }
        supports(PP) {
          return this.tools.has(PP)
        }
        async downloadScene(PP, JP) {
          const RP = await this.loadHost();
          await RP.downloadScene(PP, JP)
        }
        async setAmbientLightIntensity(PP) {
          const JP = await this.loadHost();
          await JP.setAmbientLightIntensity(PP)
        }
        async capturePhoto(PP, JP, RP) {
          return (await this.loadHost()).capturePhoto(PP, JP, RP)
        }
        async snapshotNextFrame() {
          return (await this.loadHost()).snapshotNextFrame()
        }
      },
      wP = {
        tools: sP.e,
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
    AP.B && lP.setHost(wP), (0, fP.M)((() => {
      lP.setHost(wP)
    }))
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);