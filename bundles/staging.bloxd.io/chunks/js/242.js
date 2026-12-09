export const id = 242;
export const ids = [241, 242];
export const modules = {
  36959: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => le
    });
    const le = new Set(["chunkBorders"])
  },
  36955: (ee, Qe, je) => {
    je.r(Qe), je.d(Qe, {
      ALL_DEV_TOOLS: () => Re,
      coreDevTools: () => re,
      devTools: () => Ye
    });
    var le = je(1019),
      Me = je(1532),
      ae = je(36959);
    const Re = new Set(["sceneDownload", "ambientLight", "weaponRaycasts", "chunkBorders"]);
    async function ne() {
      const {
        noaDevTools: ee
      } = await je.e(304).then((() => je(45481)));
      return ee
    }
    const Ye = new class {
        constructor() {
          this.loadHost = ne, this.tools = Re
        }
        setHost(ee) {
          this.tools = null === ee ? Re : ee.tools, this.loadHost = null === ee ? ne : async () => ee
        }
        supports(ee) {
          return this.tools.has(ee)
        }
        async downloadScene(ee, Qe) {
          const je = await this.loadHost();
          await je.downloadScene(ee, Qe)
        }
        async setAmbientLightIntensity(ee) {
          const Qe = await this.loadHost();
          await Qe.setAmbientLightIntensity(ee)
        }
        async capturePhoto(ee, Qe, je) {
          return (await this.loadHost()).capturePhoto(ee, Qe, je)
        }
        async snapshotNextFrame() {
          return (await this.loadHost()).snapshotNextFrame()
        }
      },
      re = {
        tools: ae.d,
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
    le.t && Ye.setHost(re), (0, Me.W)((() => {
      Ye.setHost(re)
    }))
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);