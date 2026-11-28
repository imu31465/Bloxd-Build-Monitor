export const id = 138;
export const ids = [138, 139, 159];
export const modules = {
  6039: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      d: () => eJ.j,
      e: () => sJ,
      g: () => eJ.n
    });
    var eJ = cJ(6045);
    const sJ = [!1, !0].flatMap((JJ => ["terrain", "liquid", "model"].map((ZJ => ({
      strict: JJ,
      program: ZJ
    })))))
  },
  40844: (JJ, ZJ, cJ) => {
    cJ.r(ZJ), cJ.d(ZJ, {
      ShaderPackPage: () => xJ,
      harnessShaderPackMode: () => SJ,
      setHarnessUrlShaderPack: () => hJ,
      shaderPackPage: () => iJ
    });
    var eJ = cJ(80),
      sJ = cJ(31),
      nJ = (cJ(4783), cJ(6039), cJ(4775)),
      WJ = cJ(7729);
    cJ(7701);
    const PJ = {
      status: "none"
    };
    class xJ {
      constructor() {
        this.stored = null, this.compiling = null, this.pagePack = null, this.resolved = null
      }
      preload() {
        if (null === this.stored) {
          if ((0, nJ.k)(eJ.featureFlags.settings.canUseShaderPacks)) return this.stored = Promise.resolve(null), FJ().then((JJ => {
            JJ && sJ.k.removeItem(nJ.e)
          })), this.stored;
          this.prefetchHint() && this.compiler().catch((() => {})), this.stored = this.readStored()
        }
        return this.stored
      }
      prefetchHint() {
        return (0, nJ.g)(eJ.featureFlags.settings.canUseShaderPacks)
      }
      async loadActive() {
        const JJ = await this.load();
        return "active" === JJ.status ? JJ.pack : null
      }
      load() {
        return this.pagePack ??= this.read().catch((JJ => (console.error("Failed to load the shader pack", JJ), PJ))).then((JJ => (this.resolved ??= JJ, JJ))), this.pagePack
      }
      hasNone() {
        var JJ;
        return "none" === (null === (JJ = this.resolved) || void 0 === JJ ? void 0 : JJ.status)
      }
      block(JJ) {
        this.resolved = {
          status: "blocked",
          messageKey: JJ,
          variants: null
        }, this.pagePack = Promise.resolve(this.resolved)
      }
      compiler() {
        return this.compiling ??= Promise.all([cJ.e(91), cJ.e(157), cJ.e(163)]).then((() => cJ(54331))).then((JJ => (JJ.prefetchCompiler(), JJ))), this.compiling
      }
      async readStored() {
        const JJ = await FJ();
        return JJ && this.compiler().then((JJ => JJ.reconcileHint())).catch((JJ => {
          console.error("Failed to correct the shader pack hint", JJ)
        })), JJ
      }
      async read() {
        const JJ = await this.preload();
        return JJ ? (await this.compiler()).compilePagePack(JJ) : PJ
      }
    }
    async function FJ() {
      if (!(0, nJ.n)(eJ.featureFlags.settings.canUseShaderPacks)) return null;
      try {
        const JJ = await (0, WJ.f)(!0);
        return JJ || sJ.k.setItem(nJ.e, !1), JJ
      } catch (JJ) {
        return console.error("Failed to read the stored shader pack", JJ), sJ.k.removeItem(nJ.e), null
      }
    }
    const iJ = new xJ;

    function hJ(JJ, ZJ) {}

    function SJ() {
      return null
    }
  },
  7729: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      b: () => sJ,
      f: () => nJ
    });
    var eJ = cJ(31);
    const sJ = "shaderPack";
    async function nJ() {
      var JJ;
      let ZJ = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
      return null !== (JJ = await eJ.h.getItem(sJ, ZJ)) && void 0 !== JJ ? JJ : null
    }
  },
  7701: (JJ, ZJ, cJ) => {
    cJ.r(ZJ), cJ.d(ZJ, {
      loadShaderPackTextures: () => WJ,
      shaderPackTextures: () => PJ
    });
    var eJ = cJ(6045);
    let sJ = null,
      nJ = null;

    function WJ() {
      return nJ ??= Promise.all([cJ.e(85), cJ.e(126)]).then((() => cJ(42471))).then((JJ => {
        let {
          FORMER_BLOCK_IMAGE_NAMES: ZJ,
          textureNameToIndex: cJ,
          textureAnimationData: nJ
        } = JJ;
        return sJ ??= (0, eJ.k)(cJ, nJ, ZJ), sJ
      })), nJ
    }

    function PJ() {
      if (null === sJ) throw new Error("Shader pack textures read before loadShaderPackTextures");
      return sJ
    }
  },
  6045: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      c: () => PJ,
      g: () => WJ,
      j: () => eJ,
      k: () => tJ,
      l: () => hJ,
      n: () => sJ,
      o: () => nJ,
      q: () => FJ,
      r: () => iJ,
      t: () => SJ
    });
    const eJ = 5;

    function sJ(JJ) {
      return JJ === eJ
    }

    function nJ(JJ) {
      return [...JJ.features]
    }
    const WJ = 262144,
      PJ = 256,
      xJ = 256;

    function FJ(JJ) {
      if ("object" !== typeof JJ || null === JJ || Array.isArray(JJ)) return "The pack has no files.";
      const ZJ = [];
      for (const [cJ, eJ] of Object.entries(JJ)) {
        if ("string" !== typeof eJ) return `${cJ} isn't text.`;
        ZJ.push({
          path: cJ,
          source: eJ
        })
      }
      return ZJ.sort(((JJ, ZJ) => hJ(JJ.path, ZJ.path))),
        function(JJ) {
          if (0 === JJ.length) return "The pack has no .wgsl files.";
          if (JJ.length > PJ) return `The pack has more than ${PJ} .wgsl files.`;
          const ZJ = new Set;
          for (const {
              path: cJ
            }
            of JJ) {
            const JJ = RJ(cJ);
            if (null !== JJ) return JJ;
            if (ZJ.has(cJ)) return `The pack has two files at ${cJ}.`;
            ZJ.add(cJ)
          }
          return SJ(JJ) > WJ ? `The pack's .wgsl files are over ${WJ/1024} KB in total.` : null
        }(ZJ) ?? ZJ
    }

    function iJ(JJ) {
      const ZJ = {};
      for (const cJ of JJ) ZJ[cJ.path] = cJ.source;
      return ZJ
    }

    function hJ(JJ, ZJ) {
      return JJ < ZJ ? -1 : JJ > ZJ ? 1 : 0
    }

    function SJ(JJ) {
      const ZJ = new TextEncoder;
      let cJ = 0;
      for (const {
          source: eJ
        }
        of JJ) cJ += ZJ.encode(eJ).byteLength;
      return cJ
    }

    function RJ(JJ) {
      if (!JJ.toLowerCase().endsWith(".wgsl")) return `${JJ} isn't a .wgsl file.`;
      if (JJ.length > xJ) return `A file path is over ${xJ} characters.`;
      if (JJ.includes("\\") || /[\u0000-\u001f]/.test(JJ)) return `${JJ} isn't a valid file path.`;
      return JJ.split("/").some((JJ => "" === JJ || "." === JJ || ".." === JJ)) ? `${JJ} isn't a valid file path.` : null
    }
    const CJ = /^(.*)\[rot\[([1-4])$/;

    function tJ(JJ, ZJ) {
      let cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Map;
      const eJ = new Map;
      ZJ.forEach(((JJ, ZJ) => {
        let {
          numAnimStates: cJ,
          animStartIdx: sJ
        } = JJ;
        for (let nJ = 1; nJ < cJ; nJ++) eJ.set(sJ + nJ - 1, ZJ)
      }));
      const sJ = Object.entries(JJ),
        nJ = new Map;
      for (const [tJ, gJ] of sJ) {
        const JJ = CJ.exec(tJ);
        "1" === JJ?.[2] && nJ.set(JJ[1], gJ + 1)
      }
      const WJ = JJ => {
          const ZJ = CJ.exec(JJ);
          return ZJ && nJ.has(ZJ[1]) ? {
            root: ZJ[1],
            rotation: Number(ZJ[2]) - 1
          } : null
        },
        PJ = new Set(sJ.map((JJ => {
          let [ZJ] = JJ;
          return WJ(ZJ)?.root ?? ZJ
        }))),
        xJ = (JJ, cJ) => {
          const eJ = JJ.replace(/_?0$/, "");
          return (ZJ[cJ]?.numAnimStates ?? 0) > 1 && !PJ.has(eJ) ? eJ : JJ
        },
        FJ = new Map;
      for (const [CJ, tJ] of sJ) FJ.set(tJ, xJ(WJ(CJ)?.root ?? CJ, tJ));
      const iJ = sJ.reduce(((JJ, ZJ) => {
          let [, cJ] = ZJ;
          return Math.max(JJ, cJ + 1)
        }), 0),
        hJ = Array.from({
          length: iJ
        }, ((JJ, ZJ) => ({
          id: ZJ + 1,
          rotation: 0
        }))),
        SJ = new Map,
        RJ = new Map;
      for (const [CJ, tJ] of sJ) {
        const JJ = WJ(CJ),
          ZJ = eJ.get(tJ);
        if (void 0 !== ZJ) {
          const cJ = FJ.get(ZJ);
          RJ.set(CJ, {
            name: CJ,
            texture: cJ,
            kind: "frame"
          }), JJ && !RJ.has(JJ.root) && RJ.set(JJ.root, {
            name: JJ.root,
            texture: cJ,
            kind: "frame"
          });
          continue
        }
        const cJ = FJ.get(tJ),
          sJ = JJ?.root ?? CJ;
        if (cJ !== sJ && RJ.set(sJ, {
            name: sJ,
            texture: cJ,
            kind: "frame"
          }), JJ) {
          const ZJ = nJ.get(JJ.root);
          hJ[tJ] = {
            id: ZJ,
            rotation: JJ.rotation
          }, SJ.set(cJ, ZJ), RJ.set(CJ, {
            name: CJ,
            texture: cJ,
            kind: "rotation"
          })
        } else SJ.set(cJ, tJ + 1)
      }
      for (const CJ of SJ.keys()) RJ.delete(CJ);
      for (const [CJ, tJ] of cJ) {
        const JJ = SJ.get(tJ);
        void 0 === JJ || SJ.has(CJ) || (SJ.set(CJ, JJ), RJ.delete(CJ))
      }
      return {
        named: [...SJ].sort(((JJ, ZJ) => {
          let [cJ] = JJ, [eJ] = ZJ;
          return cJ < eJ ? -1 : cJ > eJ ? 1 : 0
        })).map((JJ => {
          let [ZJ, cJ] = JJ;
          return {
            name: ZJ,
            id: cJ
          }
        })),
        aliases: [...RJ.values()],
        layers: hJ
      }
    }
  }
};
Object.freeze(modules);
for (const JJ in modules) Object.freeze(modules[JJ]);