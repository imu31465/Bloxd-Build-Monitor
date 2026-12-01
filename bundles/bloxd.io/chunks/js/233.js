export const id = 233;
export const ids = [232, 233];
export const modules = {
  35811: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => pr
    });
    const pr = new Set(["chunkBorders"])
  },
  35808: (rr, Lr, tr) => {
    tr.r(Lr), tr.d(Lr, {
      ALL_DEV_TOOLS: () => Cr,
      coreDevTools: () => Sr,
      devTools: () => kr
    });
    var pr = tr(693),
      sr = tr(1437),
      Kr = tr(35811);
    const Cr = new Set(["sceneDownload", "ambientLight", "weaponRaycasts", "chunkBorders"]);
    async function br() {
      const {
        noaDevTools: rr
      } = await tr.e(284).then((() => tr(43656)));
      return rr
    }
    const kr = new class {
        constructor() {
          this.loadHost = br, this.tools = Cr
        }
        setHost(rr) {
          this.tools = null === rr ? Cr : rr.tools, this.loadHost = null === rr ? br : async () => rr
        }
        supports(rr) {
          return this.tools.has(rr)
        }
        async downloadScene(rr, Lr) {
          const tr = await this.loadHost();
          await tr.downloadScene(rr, Lr)
        }
        async setAmbientLightIntensity(rr) {
          const Lr = await this.loadHost();
          await Lr.setAmbientLightIntensity(rr)
        }
        async capturePhoto(rr, Lr, tr) {
          return (await this.loadHost()).capturePhoto(rr, Lr, tr)
        }
        async snapshotNextFrame() {
          return (await this.loadHost()).snapshotNextFrame()
        }
      },
      Sr = {
        tools: Kr.b,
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
    pr.E && kr.setHost(Sr), (0, sr.M)((() => {
      kr.setHost(Sr)
    }))
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);