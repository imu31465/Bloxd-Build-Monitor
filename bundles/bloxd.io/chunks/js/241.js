export const id = 241;
export const ids = [240, 241];
export const modules = {
  36803: (xx, px, gx) => {
    gx.d(px, {
      c: () => Zx
    });
    const Zx = new Set(["chunkBorders"])
  },
  36796: (xx, px, gx) => {
    gx.r(px), gx.d(px, {
      ALL_DEV_TOOLS: () => bx,
      coreDevTools: () => zx,
      devTools: () => fx
    });
    var Zx = gx(1046),
      Px = gx(1547),
      Ux = gx(36803);
    const bx = new Set(["sceneDownload", "ambientLight", "weaponRaycasts", "chunkBorders"]);
    async function Fx() {
      const {
        noaDevTools: xx
      } = await gx.e(303).then((() => gx(45126)));
      return xx
    }
    const fx = new class {
        constructor() {
          this.loadHost = Fx, this.tools = bx
        }
        setHost(xx) {
          this.tools = null === xx ? bx : xx.tools, this.loadHost = null === xx ? Fx : async () => xx
        }
        supports(xx) {
          return this.tools.has(xx)
        }
        async downloadScene(xx, px) {
          const gx = await this.loadHost();
          await gx.downloadScene(xx, px)
        }
        async setAmbientLightIntensity(xx) {
          const px = await this.loadHost();
          await px.setAmbientLightIntensity(xx)
        }
        async capturePhoto(xx, px, gx) {
          return (await this.loadHost()).capturePhoto(xx, px, gx)
        }
        async snapshotNextFrame() {
          return (await this.loadHost()).snapshotNextFrame()
        }
      },
      zx = {
        tools: Ux.c,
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
    Zx.E && fx.setHost(zx), (0, Px.J)((() => {
      fx.setHost(zx)
    }))
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);