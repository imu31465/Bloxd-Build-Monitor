export const id = 239;
export const ids = [238, 239];
export const modules = {
  36454: (II, RI, sI) => {
    sI.d(RI, {
      c: () => WI
    });
    const WI = new Set(["chunkBorders"])
  },
  36452: (II, RI, sI) => {
    sI.r(RI), sI.d(RI, {
      ALL_DEV_TOOLS: () => eI,
      coreDevTools: () => OI,
      devTools: () => MI
    });
    var WI = sI(777),
      QI = sI(1605),
      TI = sI(36454);
    const eI = new Set(["sceneDownload", "ambientLight", "weaponRaycasts", "chunkBorders"]);
    async function gI() {
      const {
        noaDevTools: II
      } = await sI.e(297).then((() => sI(44655)));
      return II
    }
    const MI = new class {
        constructor() {
          this.loadHost = gI, this.tools = eI
        }
        setHost(II) {
          this.tools = null === II ? eI : II.tools, this.loadHost = null === II ? gI : async () => II
        }
        supports(II) {
          return this.tools.has(II)
        }
        async downloadScene(II, RI) {
          const sI = await this.loadHost();
          await sI.downloadScene(II, RI)
        }
        async setAmbientLightIntensity(II) {
          const RI = await this.loadHost();
          await RI.setAmbientLightIntensity(II)
        }
        async capturePhoto(II, RI, sI) {
          return (await this.loadHost()).capturePhoto(II, RI, sI)
        }
        async snapshotNextFrame() {
          return (await this.loadHost()).snapshotNextFrame()
        }
      },
      OI = {
        tools: TI.c,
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
    WI.H && MI.setHost(OI), (0, QI.U)((() => {
      MI.setHost(OI)
    }))
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);