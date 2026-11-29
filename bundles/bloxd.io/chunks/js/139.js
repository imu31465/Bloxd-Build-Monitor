export const id = 139;
export const ids = [139, 159];
export const modules = {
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