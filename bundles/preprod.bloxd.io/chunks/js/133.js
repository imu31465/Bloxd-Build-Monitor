export const id = 133;
export const ids = [133, 134, 155];
export const modules = {
  6198: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => oC.k,
      g: () => aC,
      i: () => oC.u
    });
    var oC = lC(6206);
    const aC = [!1, !0].flatMap((CC => ["terrain", "liquid", "model"].map((DC => ({
      strict: CC,
      program: DC
    })))))
  },
  41335: (CC, DC, lC) => {
    lC.r(DC), lC.d(DC, {
      ShaderPackPage: () => LC,
      harnessShaderPackMode: () => hC,
      setHarnessUrlShaderPack: () => cC,
      shaderPackPage: () => bC
    });
    var oC = lC(125),
      aC = lC(46),
      PC = (lC(4968), lC(6198), lC(4965)),
      AC = lC(7893);
    lC(7869);
    const KC = {
      status: "none"
    };
    class LC {
      constructor() {
        this.stored = null, this.compiling = null, this.pagePack = null, this.resolved = null
      }
      preload() {
        if (null === this.stored) {
          if ((0, PC.k)(oC.featureFlags.settings.canUseShaderPacks)) return this.stored = Promise.resolve(null), vC().then((CC => {
            CC && aC.i.removeItem(PC.e)
          })), this.stored;
          this.prefetchHint() && this.compiler().catch((() => {})), this.stored = this.readStored()
        }
        return this.stored
      }
      prefetchHint() {
        return (0, PC.h)(oC.featureFlags.settings.canUseShaderPacks)
      }
      async loadActive() {
        const CC = await this.load();
        return "active" === CC.status ? CC.pack : null
      }
      load() {
        return this.pagePack ??= this.read().catch((CC => (console.error("Failed to load the shader pack", CC), KC))).then((CC => (this.resolved ??= CC, CC))), this.pagePack
      }
      hasNone() {
        var CC;
        return "none" === (null === (CC = this.resolved) || void 0 === CC ? void 0 : CC.status)
      }
      block(CC) {
        this.resolved = {
          status: "blocked",
          messageKey: CC,
          variants: null
        }, this.pagePack = Promise.resolve(this.resolved)
      }
      compiler() {
        return this.compiling ??= Promise.all([lC.e(92), lC.e(153), lC.e(159)]).then((() => lC(54607))).then((CC => (CC.prefetchCompiler(), CC))), this.compiling
      }
      async readStored() {
        const CC = await vC();
        return CC && this.compiler().then((CC => CC.reconcileHint())).catch((CC => {
          console.error("Failed to correct the shader pack hint", CC)
        })), CC
      }
      async read() {
        const CC = await this.preload();
        return CC ? (await this.compiler()).compilePagePack(CC) : KC
      }
    }
    async function vC() {
      if (!(0, PC.n)(oC.featureFlags.settings.canUseShaderPacks)) return null;
      try {
        const CC = await (0, AC.h)(!0);
        return CC || aC.i.setItem(PC.e, !1), CC
      } catch (CC) {
        return console.error("Failed to read the stored shader pack", CC), aC.i.removeItem(PC.e), null
      }
    }
    const bC = new LC;

    function cC(CC, DC) {}

    function hC() {
      return null
    }
  },
  7893: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => aC,
      h: () => PC
    });
    var oC = lC(46);
    const aC = "shaderPack";
    async function PC() {
      var CC;
      let DC = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
      return null !== (CC = await oC.h.getItem(aC, DC)) && void 0 !== CC ? CC : null
    }
  },
  7869: (CC, DC, lC) => {
    lC.r(DC), lC.d(DC, {
      loadShaderPackTextures: () => AC,
      shaderPackTextures: () => KC
    });
    var oC = lC(6206);
    let aC = null,
      PC = null;

    function AC() {
      return PC ??= Promise.all([lC.e(86), lC.e(215)]).then((() => lC(43023))).then((CC => {
        let {
          FORMER_BLOCK_IMAGE_NAMES: DC,
          textureNameToIndex: lC,
          textureAnimationData: PC
        } = CC;
        return aC ??= (0, oC.m)(lC, PC, DC), aC
      })), PC
    }

    function KC() {
      if (null === aC) throw new Error("Shader pack textures read before loadShaderPackTextures");
      return aC
    }
  },
  6206: (CC, DC, lC) => {
    lC.d(DC, {
      A: () => bC,
      B: () => hC,
      e: () => KC,
      i: () => AC,
      k: () => oC,
      m: () => rC,
      q: () => cC,
      u: () => aC,
      w: () => PC,
      x: () => vC
    });
    const oC = 5;

    function aC(CC) {
      return CC === oC
    }

    function PC(CC) {
      return [...CC.features]
    }
    const AC = 262144,
      KC = 256,
      LC = 256;

    function vC(CC) {
      if ("object" !== typeof CC || null === CC || Array.isArray(CC)) return "The pack has no files.";
      const DC = [];
      for (const [lC, oC] of Object.entries(CC)) {
        if ("string" !== typeof oC) return `${lC} isn't text.`;
        DC.push({
          path: lC,
          source: oC
        })
      }
      return DC.sort(((CC, DC) => cC(CC.path, DC.path))),
        function(CC) {
          if (0 === CC.length) return "The pack has no .wgsl files.";
          if (CC.length > KC) return `The pack has more than ${KC} .wgsl files.`;
          const DC = new Set;
          for (const {
              path: lC
            }
            of CC) {
            const CC = kC(lC);
            if (null !== CC) return CC;
            if (DC.has(lC)) return `The pack has two files at ${lC}.`;
            DC.add(lC)
          }
          return hC(CC) > AC ? `The pack's .wgsl files are over ${AC/1024} KB in total.` : null
        }(DC) ?? DC
    }

    function bC(CC) {
      const DC = {};
      for (const lC of CC) DC[lC.path] = lC.source;
      return DC
    }

    function cC(CC, DC) {
      return CC < DC ? -1 : CC > DC ? 1 : 0
    }

    function hC(CC) {
      const DC = new TextEncoder;
      let lC = 0;
      for (const {
          source: oC
        }
        of CC) lC += DC.encode(oC).byteLength;
      return lC
    }

    function kC(CC) {
      if (!CC.toLowerCase().endsWith(".wgsl")) return `${CC} isn't a .wgsl file.`;
      if (CC.length > LC) return `A file path is over ${LC} characters.`;
      if (CC.includes("\\") || /[\u0000-\u001f]/.test(CC)) return `${CC} isn't a valid file path.`;
      return CC.split("/").some((CC => "" === CC || "." === CC || ".." === CC)) ? `${CC} isn't a valid file path.` : null
    }
    const QC = /^(.*)\[rot\[([1-4])$/;

    function rC(CC, DC) {
      let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Map;
      const oC = new Map;
      DC.forEach(((CC, DC) => {
        let {
          numAnimStates: lC,
          animStartIdx: aC
        } = CC;
        for (let PC = 1; PC < lC; PC++) oC.set(aC + PC - 1, DC)
      }));
      const aC = Object.entries(CC),
        PC = new Map;
      for (const [rC, yC] of aC) {
        const CC = QC.exec(rC);
        "1" === CC?.[2] && PC.set(CC[1], yC + 1)
      }
      const AC = CC => {
          const DC = QC.exec(CC);
          return DC && PC.has(DC[1]) ? {
            root: DC[1],
            rotation: Number(DC[2]) - 1
          } : null
        },
        KC = new Set(aC.map((CC => {
          let [DC] = CC;
          return AC(DC)?.root ?? DC
        }))),
        LC = (CC, lC) => {
          const oC = CC.replace(/_?0$/, "");
          return (DC[lC]?.numAnimStates ?? 0) > 1 && !KC.has(oC) ? oC : CC
        },
        vC = new Map;
      for (const [QC, rC] of aC) vC.set(rC, LC(AC(QC)?.root ?? QC, rC));
      const bC = aC.reduce(((CC, DC) => {
          let [, lC] = DC;
          return Math.max(CC, lC + 1)
        }), 0),
        cC = Array.from({
          length: bC
        }, ((CC, DC) => ({
          id: DC + 1,
          rotation: 0
        }))),
        hC = new Map,
        kC = new Map;
      for (const [QC, rC] of aC) {
        const CC = AC(QC),
          DC = oC.get(rC);
        if (void 0 !== DC) {
          const lC = vC.get(DC);
          kC.set(QC, {
            name: QC,
            texture: lC,
            kind: "frame"
          }), CC && !kC.has(CC.root) && kC.set(CC.root, {
            name: CC.root,
            texture: lC,
            kind: "frame"
          });
          continue
        }
        const lC = vC.get(rC),
          aC = CC?.root ?? QC;
        if (lC !== aC && kC.set(aC, {
            name: aC,
            texture: lC,
            kind: "frame"
          }), CC) {
          const DC = PC.get(CC.root);
          cC[rC] = {
            id: DC,
            rotation: CC.rotation
          }, hC.set(lC, DC), kC.set(QC, {
            name: QC,
            texture: lC,
            kind: "rotation"
          })
        } else hC.set(lC, rC + 1)
      }
      for (const QC of hC.keys()) kC.delete(QC);
      for (const [QC, rC] of lC) {
        const CC = hC.get(rC);
        void 0 === CC || hC.has(QC) || (hC.set(QC, CC), kC.delete(QC))
      }
      return {
        named: [...hC].sort(((CC, DC) => {
          let [lC] = CC, [oC] = DC;
          return lC < oC ? -1 : lC > oC ? 1 : 0
        })).map((CC => {
          let [DC, lC] = CC;
          return {
            name: DC,
            id: lC
          }
        })),
        aliases: [...kC.values()],
        layers: cC
      }
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);