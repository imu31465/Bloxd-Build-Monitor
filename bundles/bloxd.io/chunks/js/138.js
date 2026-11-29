export const id = 138;
export const ids = [138, 139, 159];
export const modules = {
  5922: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => fX.g,
      d: () => aX,
      e: () => fX.n
    });
    var fX = CX(5929);
    const aX = [!1, !0].flatMap((XX => ["terrain", "liquid", "model"].map((RX => ({
      strict: XX,
      program: RX
    })))))
  },
  40862: (XX, RX, CX) => {
    CX.r(RX), CX.d(RX, {
      ShaderPackPage: () => iX,
      harnessShaderPackMode: () => hX,
      setHarnessUrlShaderPack: () => dX,
      shaderPackPage: () => cX
    });
    var fX = CX(104),
      aX = CX(34),
      nX = (CX(4699), CX(5922), CX(4694)),
      AX = CX(7642);
    CX(7604);
    const oX = {
      status: "none"
    };
    class iX {
      constructor() {
        this.stored = null, this.compiling = null, this.pagePack = null, this.resolved = null
      }
      preload() {
        if (null === this.stored) {
          if ((0, nX.j)(fX.featureFlags.settings.canUseShaderPacks)) return this.stored = Promise.resolve(null), LX().then((XX => {
            XX && aX.k.removeItem(nX.e)
          })), this.stored;
          this.prefetchHint() && this.compiler().catch((() => {})), this.stored = this.readStored()
        }
        return this.stored
      }
      prefetchHint() {
        return (0, nX.h)(fX.featureFlags.settings.canUseShaderPacks)
      }
      async loadActive() {
        const XX = await this.load();
        return "active" === XX.status ? XX.pack : null
      }
      load() {
        return this.pagePack ??= this.read().catch((XX => (console.error("Failed to load the shader pack", XX), oX))).then((XX => (this.resolved ??= XX, XX))), this.pagePack
      }
      hasNone() {
        var XX;
        return "none" === (null === (XX = this.resolved) || void 0 === XX ? void 0 : XX.status)
      }
      block(XX) {
        this.resolved = {
          status: "blocked",
          messageKey: XX,
          variants: null
        }, this.pagePack = Promise.resolve(this.resolved)
      }
      compiler() {
        return this.compiling ??= Promise.all([CX.e(91), CX.e(157), CX.e(163)]).then((() => CX(54132))).then((XX => (XX.prefetchCompiler(), XX))), this.compiling
      }
      async readStored() {
        const XX = await LX();
        return XX && this.compiler().then((XX => XX.reconcileHint())).catch((XX => {
          console.error("Failed to correct the shader pack hint", XX)
        })), XX
      }
      async read() {
        const XX = await this.preload();
        return XX ? (await this.compiler()).compilePagePack(XX) : oX
      }
    }
    async function LX() {
      if (!(0, nX.n)(fX.featureFlags.settings.canUseShaderPacks)) return null;
      try {
        const XX = await (0, AX.f)(!0);
        return XX || aX.k.setItem(nX.e, !1), XX
      } catch (XX) {
        return console.error("Failed to read the stored shader pack", XX), aX.k.removeItem(nX.e), null
      }
    }
    const cX = new iX;

    function dX(XX, RX) {}

    function hX() {
      return null
    }
  },
  7642: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => aX,
      f: () => nX
    });
    var fX = CX(34);
    const aX = "shaderPack";
    async function nX() {
      var XX;
      let RX = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
      return null !== (XX = await fX.g.getItem(aX, RX)) && void 0 !== XX ? XX : null
    }
  },
  7604: (XX, RX, CX) => {
    CX.r(RX), CX.d(RX, {
      loadShaderPackTextures: () => AX,
      shaderPackTextures: () => oX
    });
    var fX = CX(5929);
    let aX = null,
      nX = null;

    function AX() {
      return nX ??= Promise.all([CX.e(85), CX.e(126)]).then((() => CX(42469))).then((XX => {
        let {
          FORMER_BLOCK_IMAGE_NAMES: RX,
          textureNameToIndex: CX,
          textureAnimationData: nX
        } = XX;
        return aX ??= (0, fX.i)(CX, nX, RX), aX
      })), nX
    }

    function oX() {
      if (null === aX) throw new Error("Shader pack textures read before loadShaderPackTextures");
      return aX
    }
  },
  5929: (XX, RX, CX) => {
    CX.d(RX, {
      B: () => hX,
      d: () => oX,
      e: () => AX,
      g: () => fX,
      i: () => NX,
      j: () => dX,
      n: () => aX,
      q: () => nX,
      u: () => LX,
      y: () => cX
    });
    const fX = 5;

    function aX(XX) {
      return XX === fX
    }

    function nX(XX) {
      return [...XX.features]
    }
    const AX = 262144,
      oX = 256,
      iX = 256;

    function LX(XX) {
      if ("object" !== typeof XX || null === XX || Array.isArray(XX)) return "The pack has no files.";
      const RX = [];
      for (const [CX, fX] of Object.entries(XX)) {
        if ("string" !== typeof fX) return `${CX} isn't text.`;
        RX.push({
          path: CX,
          source: fX
        })
      }
      return RX.sort(((XX, RX) => dX(XX.path, RX.path))),
        function(XX) {
          if (0 === XX.length) return "The pack has no .wgsl files.";
          if (XX.length > oX) return `The pack has more than ${oX} .wgsl files.`;
          const RX = new Set;
          for (const {
              path: CX
            }
            of XX) {
            const XX = PX(CX);
            if (null !== XX) return XX;
            if (RX.has(CX)) return `The pack has two files at ${CX}.`;
            RX.add(CX)
          }
          return hX(XX) > AX ? `The pack's .wgsl files are over ${AX/1024} KB in total.` : null
        }(RX) ?? RX
    }

    function cX(XX) {
      const RX = {};
      for (const CX of XX) RX[CX.path] = CX.source;
      return RX
    }

    function dX(XX, RX) {
      return XX < RX ? -1 : XX > RX ? 1 : 0
    }

    function hX(XX) {
      const RX = new TextEncoder;
      let CX = 0;
      for (const {
          source: fX
        }
        of XX) CX += RX.encode(fX).byteLength;
      return CX
    }

    function PX(XX) {
      if (!XX.toLowerCase().endsWith(".wgsl")) return `${XX} isn't a .wgsl file.`;
      if (XX.length > iX) return `A file path is over ${iX} characters.`;
      if (XX.includes("\\") || /[\u0000-\u001f]/.test(XX)) return `${XX} isn't a valid file path.`;
      return XX.split("/").some((XX => "" === XX || "." === XX || ".." === XX)) ? `${XX} isn't a valid file path.` : null
    }
    const GX = /^(.*)\[rot\[([1-4])$/;

    function NX(XX, RX) {
      let CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Map;
      const fX = new Map;
      RX.forEach(((XX, RX) => {
        let {
          numAnimStates: CX,
          animStartIdx: aX
        } = XX;
        for (let nX = 1; nX < CX; nX++) fX.set(aX + nX - 1, RX)
      }));
      const aX = Object.entries(XX),
        nX = new Map;
      for (const [NX, eX] of aX) {
        const XX = GX.exec(NX);
        "1" === XX?.[2] && nX.set(XX[1], eX + 1)
      }
      const AX = XX => {
          const RX = GX.exec(XX);
          return RX && nX.has(RX[1]) ? {
            root: RX[1],
            rotation: Number(RX[2]) - 1
          } : null
        },
        oX = new Set(aX.map((XX => {
          let [RX] = XX;
          return AX(RX)?.root ?? RX
        }))),
        iX = (XX, CX) => {
          const fX = XX.replace(/_?0$/, "");
          return (RX[CX]?.numAnimStates ?? 0) > 1 && !oX.has(fX) ? fX : XX
        },
        LX = new Map;
      for (const [GX, NX] of aX) LX.set(NX, iX(AX(GX)?.root ?? GX, NX));
      const cX = aX.reduce(((XX, RX) => {
          let [, CX] = RX;
          return Math.max(XX, CX + 1)
        }), 0),
        dX = Array.from({
          length: cX
        }, ((XX, RX) => ({
          id: RX + 1,
          rotation: 0
        }))),
        hX = new Map,
        PX = new Map;
      for (const [GX, NX] of aX) {
        const XX = AX(GX),
          RX = fX.get(NX);
        if (void 0 !== RX) {
          const CX = LX.get(RX);
          PX.set(GX, {
            name: GX,
            texture: CX,
            kind: "frame"
          }), XX && !PX.has(XX.root) && PX.set(XX.root, {
            name: XX.root,
            texture: CX,
            kind: "frame"
          });
          continue
        }
        const CX = LX.get(NX),
          aX = XX?.root ?? GX;
        if (CX !== aX && PX.set(aX, {
            name: aX,
            texture: CX,
            kind: "frame"
          }), XX) {
          const RX = nX.get(XX.root);
          dX[NX] = {
            id: RX,
            rotation: XX.rotation
          }, hX.set(CX, RX), PX.set(GX, {
            name: GX,
            texture: CX,
            kind: "rotation"
          })
        } else hX.set(CX, NX + 1)
      }
      for (const GX of hX.keys()) PX.delete(GX);
      for (const [GX, NX] of CX) {
        const XX = hX.get(NX);
        void 0 === XX || hX.has(GX) || (hX.set(GX, XX), PX.delete(GX))
      }
      return {
        named: [...hX].sort(((XX, RX) => {
          let [CX] = XX, [fX] = RX;
          return CX < fX ? -1 : CX > fX ? 1 : 0
        })).map((XX => {
          let [RX, CX] = XX;
          return {
            name: RX,
            id: CX
          }
        })),
        aliases: [...PX.values()],
        layers: dX
      }
    }
  }
};
Object.freeze(modules);
for (const XX in modules) Object.freeze(modules[XX]);