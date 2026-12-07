export const id = 241;
export const ids = [240, 241];
export const modules = {
  36650: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => Yb
    });
    const Yb = new Set(["chunkBorders"])
  },
  36647: (bb, Lb, Qb) => {
    Qb.r(Lb), Qb.d(Lb, {
      ALL_DEV_TOOLS: () => Sb,
      coreDevTools: () => mb,
      devTools: () => fb
    });
    var Yb = Qb(1050),
      Vb = Qb(1589),
      Hb = Qb(36650);
    const Sb = new Set(["sceneDownload", "ambientLight", "weaponRaycasts", "chunkBorders"]);
    async function rb() {
      const {
        noaDevTools: bb
      } = await Qb.e(303).then((() => Qb(45164)));
      return bb
    }
    const fb = new class {
        constructor() {
          this.loadHost = rb, this.tools = Sb
        }
        setHost(bb) {
          this.tools = null === bb ? Sb : bb.tools, this.loadHost = null === bb ? rb : async () => bb
        }
        supports(bb) {
          return this.tools.has(bb)
        }
        async downloadScene(bb, Lb) {
          const Qb = await this.loadHost();
          await Qb.downloadScene(bb, Lb)
        }
        async setAmbientLightIntensity(bb) {
          const Lb = await this.loadHost();
          await Lb.setAmbientLightIntensity(bb)
        }
        async capturePhoto(bb, Lb, Qb) {
          return (await this.loadHost()).capturePhoto(bb, Lb, Qb)
        }
        async snapshotNextFrame() {
          return (await this.loadHost()).snapshotNextFrame()
        }
      },
      mb = {
        tools: Hb.c,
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
    Yb.I && fb.setHost(mb), (0, Vb.cb)((() => {
      fb.setHost(mb)
    }))
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);