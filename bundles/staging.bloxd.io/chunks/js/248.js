export const id = 248;
export const ids = [247, 248];
export const modules = {
  37272: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => Lt
    });
    const Lt = new Set(["chunkBorders"])
  },
  37269: (tt, pt, ht) => {
    ht.r(pt), ht.d(pt, {
      ALL_DEV_TOOLS: () => bt,
      coreDevTools: () => et,
      devTools: () => Gt
    });
    var Lt = ht(1026),
      Rt = ht(1526),
      At = ht(37272);
    const bt = new Set(["sceneDownload", "ambientLight", "weaponRaycasts", "chunkBorders"]);
    async function Ut() {
      const {
        noaDevTools: tt
      } = await ht.e(309).then((() => ht(45848)));
      return tt
    }
    const Gt = new class {
        constructor() {
          this.loadHost = Ut, this.tools = bt
        }
        setHost(tt) {
          this.tools = null === tt ? bt : tt.tools, this.loadHost = null === tt ? Ut : async () => tt
        }
        supports(tt) {
          return this.tools.has(tt)
        }
        async downloadScene(tt, pt) {
          const ht = await this.loadHost();
          await ht.downloadScene(tt, pt)
        }
        async setAmbientLightIntensity(tt) {
          const pt = await this.loadHost();
          await pt.setAmbientLightIntensity(tt)
        }
        async capturePhoto(tt, pt, ht) {
          return (await this.loadHost()).capturePhoto(tt, pt, ht)
        }
        async snapshotNextFrame() {
          return (await this.loadHost()).snapshotNextFrame()
        }
      },
      et = {
        tools: At.b,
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
    Lt.A && Gt.setHost(et), (0, Rt.H)((() => {
      Gt.setHost(et)
    }))
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);