export const id = 221;
export const ids = [220, 221];
export const modules = {
  35330: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => dt
    });
    const dt = new Set(["chunkBorders"])
  },
  35321: (tt, jt, bt) => {
    bt.r(jt), bt.d(jt, {
      ALL_DEV_TOOLS: () => Wt,
      coreDevTools: () => Ct,
      devTools: () => Qt
    });
    var dt = bt(670),
      qt = bt(1340),
      Kt = bt(35330);
    const Wt = new Set(["sceneDownload", "ambientLight", "weaponRaycasts", "chunkBorders"]);
    async function Dt() {
      const {
        noaDevTools: tt
      } = await bt.e(270).then((() => bt(42889)));
      return tt
    }
    const Qt = new class {
        constructor() {
          this.loadHost = Dt, this.tools = Wt
        }
        setHost(tt) {
          this.tools = null === tt ? Wt : tt.tools, this.loadHost = null === tt ? Dt : async () => tt
        }
        supports(tt) {
          return this.tools.has(tt)
        }
        async downloadScene(tt, jt) {
          const bt = await this.loadHost();
          await bt.downloadScene(tt, jt)
        }
        async setAmbientLightIntensity(tt) {
          const jt = await this.loadHost();
          await jt.setAmbientLightIntensity(tt)
        }
        async capturePhoto(tt, jt, bt) {
          return (await this.loadHost()).capturePhoto(tt, jt, bt)
        }
        async snapshotNextFrame() {
          return (await this.loadHost()).snapshotNextFrame()
        }
      },
      Ct = {
        tools: Kt.d,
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
    dt.C && Qt.setHost(Ct), (0, qt.D)((() => {
      Qt.setHost(Ct)
    }))
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);