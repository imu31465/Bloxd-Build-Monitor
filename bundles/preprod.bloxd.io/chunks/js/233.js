export const id = 233;
export const ids = [232, 233];
export const modules = {
  36290: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => tV
    });
    const tV = new Set(["chunkBorders"])
  },
  36286: (VV, XV, PV) => {
    PV.r(XV), PV.d(XV, {
      ALL_DEV_TOOLS: () => IV,
      coreDevTools: () => jV,
      devTools: () => gV
    });
    var tV = PV(701),
      pV = PV(1470),
      fV = PV(36290);
    const IV = new Set(["sceneDownload", "ambientLight", "weaponRaycasts", "chunkBorders"]);
    async function SV() {
      const {
        noaDevTools: VV
      } = await PV.e(284).then((() => PV(44155)));
      return VV
    }
    const gV = new class {
        constructor() {
          this.loadHost = SV, this.tools = IV
        }
        setHost(VV) {
          this.tools = null === VV ? IV : VV.tools, this.loadHost = null === VV ? SV : async () => VV
        }
        supports(VV) {
          return this.tools.has(VV)
        }
        async downloadScene(VV, XV) {
          const PV = await this.loadHost();
          await PV.downloadScene(VV, XV)
        }
        async setAmbientLightIntensity(VV) {
          const XV = await this.loadHost();
          await XV.setAmbientLightIntensity(VV)
        }
        async capturePhoto(VV, XV, PV) {
          return (await this.loadHost()).capturePhoto(VV, XV, PV)
        }
        async snapshotNextFrame() {
          return (await this.loadHost()).snapshotNextFrame()
        }
      },
      jV = {
        tools: fV.b,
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
    tV.F && gV.setHost(jV), (0, pV.L)((() => {
      gV.setHost(jV)
    }))
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);