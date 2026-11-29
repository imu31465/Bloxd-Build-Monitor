export const id = 221;
export const ids = [220, 221];
export const modules = {
  35372: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => fX
    });
    const fX = new Set(["chunkBorders"])
  },
  35369: (XX, RX, CX) => {
    CX.r(RX), CX.d(RX, {
      ALL_DEV_TOOLS: () => AX,
      coreDevTools: () => LX,
      devTools: () => iX
    });
    var fX = CX(710),
      aX = CX(1400),
      nX = CX(35372);
    const AX = new Set(["sceneDownload", "ambientLight", "weaponRaycasts", "chunkBorders"]);
    async function oX() {
      const {
        noaDevTools: XX
      } = await CX.e(270).then((() => CX(43068)));
      return XX
    }
    const iX = new class {
        constructor() {
          this.loadHost = oX, this.tools = AX
        }
        setHost(XX) {
          this.tools = null === XX ? AX : XX.tools, this.loadHost = null === XX ? oX : async () => XX
        }
        supports(XX) {
          return this.tools.has(XX)
        }
        async downloadScene(XX, RX) {
          const CX = await this.loadHost();
          await CX.downloadScene(XX, RX)
        }
        async setAmbientLightIntensity(XX) {
          const RX = await this.loadHost();
          await RX.setAmbientLightIntensity(XX)
        }
        async capturePhoto(XX, RX, CX) {
          return (await this.loadHost()).capturePhoto(XX, RX, CX)
        }
        async snapshotNextFrame() {
          return (await this.loadHost()).snapshotNextFrame()
        }
      },
      LX = {
        tools: nX.c,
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
    fX.I && iX.setHost(LX), (0, aX.D)((() => {
      iX.setHost(LX)
    }))
  }
};
Object.freeze(modules);
for (const XX in modules) Object.freeze(modules[XX]);