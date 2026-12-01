export const id = 233;
export const ids = [232, 233];
export const modules = {
  35977: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => Be
    });
    const Be = new Set(["chunkBorders"])
  },
  35973: (ee, Me, Pe) => {
    Pe.r(Me), Pe.d(Me, {
      ALL_DEV_TOOLS: () => Ne,
      coreDevTools: () => ge,
      devTools: () => Fe
    });
    var Be = Pe(696),
      fe = Pe(1471),
      Ee = Pe(35977);
    const Ne = new Set(["sceneDownload", "ambientLight", "weaponRaycasts", "chunkBorders"]);
    async function Qe() {
      const {
        noaDevTools: ee
      } = await Pe.e(283).then((() => Pe(43867)));
      return ee
    }
    const Fe = new class {
        constructor() {
          this.loadHost = Qe, this.tools = Ne
        }
        setHost(ee) {
          this.tools = null === ee ? Ne : ee.tools, this.loadHost = null === ee ? Qe : async () => ee
        }
        supports(ee) {
          return this.tools.has(ee)
        }
        async downloadScene(ee, Me) {
          const Pe = await this.loadHost();
          await Pe.downloadScene(ee, Me)
        }
        async setAmbientLightIntensity(ee) {
          const Me = await this.loadHost();
          await Me.setAmbientLightIntensity(ee)
        }
        async capturePhoto(ee, Me, Pe) {
          return (await this.loadHost()).capturePhoto(ee, Me, Pe)
        }
        async snapshotNextFrame() {
          return (await this.loadHost()).snapshotNextFrame()
        }
      },
      ge = {
        tools: Ee.e,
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
    Be.E && Fe.setHost(ge), (0, fe.S)((() => {
      Fe.setHost(ge)
    }))
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);