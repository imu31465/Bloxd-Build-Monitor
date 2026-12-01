export const id = 224;
export const ids = [223, 224];
export const modules = {
  35843: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      c: () => rx
    });
    const rx = new Set(["chunkBorders"])
  },
  35840: (xx, Hx, Ox) => {
    Ox.r(Hx), Ox.d(Hx, {
      ALL_DEV_TOOLS: () => cx,
      coreDevTools: () => Sx,
      devTools: () => tx
    });
    var rx = Ox(769),
      Kx = Ox(1510),
      hx = Ox(35843);
    const cx = new Set(["sceneDownload", "ambientLight", "weaponRaycasts", "chunkBorders"]);
    async function Jx() {
      const {
        noaDevTools: xx
      } = await Ox.e(277).then((() => Ox(43648)));
      return xx
    }
    const tx = new class {
        constructor() {
          this.loadHost = Jx, this.tools = cx
        }
        setHost(xx) {
          this.tools = null === xx ? cx : xx.tools, this.loadHost = null === xx ? Jx : async () => xx
        }
        supports(xx) {
          return this.tools.has(xx)
        }
        async downloadScene(xx, Hx) {
          const Ox = await this.loadHost();
          await Ox.downloadScene(xx, Hx)
        }
        async setAmbientLightIntensity(xx) {
          const Hx = await this.loadHost();
          await Hx.setAmbientLightIntensity(xx)
        }
        async capturePhoto(xx, Hx, Ox) {
          return (await this.loadHost()).capturePhoto(xx, Hx, Ox)
        }
        async snapshotNextFrame() {
          return (await this.loadHost()).snapshotNextFrame()
        }
      },
      Sx = {
        tools: hx.c,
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
    rx.G && tx.setHost(Sx), (0, Kx.M)((() => {
      tx.setHost(Sx)
    }))
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);