export const id = 248;
export const ids = [247, 248];
export const modules = {
  37154: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => us
    });
    const us = new Set(["chunkBorders"])
  },
  37145: (ss, ws, Gs) => {
    Gs.r(ws), Gs.d(ws, {
      ALL_DEV_TOOLS: () => Es,
      coreDevTools: () => os,
      devTools: () => bs
    });
    var us = Gs(987),
      ns = Gs(1505),
      cs = Gs(37154);
    const Es = new Set(["sceneDownload", "ambientLight", "weaponRaycasts", "chunkBorders"]);
    async function Ks() {
      const {
        noaDevTools: ss
      } = await Gs.e(309).then((() => Gs(45495)));
      return ss
    }
    const bs = new class {
        constructor() {
          this.loadHost = Ks, this.tools = Es
        }
        setHost(ss) {
          this.tools = null === ss ? Es : ss.tools, this.loadHost = null === ss ? Ks : async () => ss
        }
        supports(ss) {
          return this.tools.has(ss)
        }
        async downloadScene(ss, ws) {
          const Gs = await this.loadHost();
          await Gs.downloadScene(ss, ws)
        }
        async setAmbientLightIntensity(ss) {
          const ws = await this.loadHost();
          await ws.setAmbientLightIntensity(ss)
        }
        async capturePhoto(ss, ws, Gs) {
          return (await this.loadHost()).capturePhoto(ss, ws, Gs)
        }
        async snapshotNextFrame() {
          return (await this.loadHost()).snapshotNextFrame()
        }
      },
      os = {
        tools: cs.c,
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
    us.B && bs.setHost(os), (0, ns.Z)((() => {
      bs.setHost(os)
    }))
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);