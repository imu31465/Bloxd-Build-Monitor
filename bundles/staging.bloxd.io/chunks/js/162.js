export const id = 162;
export const ids = [162];
export const modules = {
  7611: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => uX,
      g: () => jX,
      h: () => QX,
      j: () => bX
    });
    var fX = CX(7618);
    const aX = 6,
      nX = 3,
      AX = 1,
      oX = 2,
      iX = 4,
      LX = 8,
      cX = 16,
      dX = 32,
      hX = 64,
      PX = 128,
      GX = ["", "bloxdTerrainVertex", "bloxdTerrainSurface", "bloxdTerrainLight", "bloxdLiquidVertex", "bloxdLiquidSurface", "bloxdLiquidLight", "bloxdModelVertex", "bloxdModelSurface", "bloxdModelLight", "bloxdDefaultSurface", "bloxdDefaultLight"];

    function NX(XX) {
      if (!XX) return 0;
      const RX = GX.indexOf(XX);
      if (RX <= 0) throw new Error(`"${XX}" is not a shader pack hook function`);
      return RX
    }

    function eX(XX) {
      if (0 === XX) return null;
      const RX = GX[XX];
      if (void 0 === RX) throw new Error(`${XX} is not a shader pack hook function id`);
      return RX
    }

    function bX(XX) {
      const RX = fX.d.length;
      return {
        strict: XX >= RX,
        program: fX.d[XX % RX]
      }
    }

    function QX(XX) {
      return Number(XX.strict) * fX.d.length + fX.d.indexOf(XX.program)
    }

    function TX(XX) {
      return "" === XX ? [] : XX.split(" ")
    }

    function uX(XX) {
      const RX = {
        variantFlags: new Uint8Array(aX),
        hooks: new Uint8Array(aX * nX),
        moduleCodes: Array(aX).fill(""),
        reads: Array(2 * aX).fill("")
      };
      for (const CX of XX) {
        const XX = QX(CX.key),
          fX = (XX, RX) => null === CX.hooks.surface || CX.reads.fragment.includes(XX) ? 0 : RX;
        RX.variantFlags[XX] = (CX.sceneDepth ? AX : 0) | (CX.movesVertices ? oX : 0) | (CX.sunShadow ? iX : 0) | (CX.airShadow ? LX : 0) | (CX.discards ? cX : 0) | fX("localPosition", dX) | fX("enchantSpeed", hX) | fX("enchantTier", PX), RX.hooks[XX * nX] = NX(CX.hooks.vertex), RX.hooks[XX * nX + 1] = NX(CX.hooks.surface), RX.hooks[XX * nX + 2] = NX(CX.hooks.light), RX.moduleCodes[XX] = CX.moduleCode, RX.reads[2 * XX] = CX.reads.vertex.join(" "), RX.reads[2 * XX + 1] = CX.reads.fragment.join(" ")
      }
      return RX
    }

    function jX(XX) {
      const {
        hooks: RX,
        moduleCodes: CX,
        reads: fX
      } = XX;
      return Array.from(XX.variantFlags, ((XX, aX) => {
        const dX = aX * nX;
        return {
          key: bX(aX),
          hooks: {
            vertex: eX(RX[dX]),
            surface: eX(RX[dX + 1]),
            light: eX(RX[dX + 2])
          },
          moduleCode: CX[aX],
          sceneDepth: 0 !== (XX & AX),
          sunShadow: 0 !== (XX & iX),
          airShadow: 0 !== (XX & LX),
          movesVertices: 0 !== (XX & oX),
          discards: 0 !== (XX & cX),
          reads: {
            vertex: TX(fX[2 * aX]),
            fragment: TX(fX[2 * aX + 1])
          }
        }
      }))
    }
  },
  42815: (XX, RX, CX) => {
    CX.d(RX, {
      C: () => GX,
      d: () => aX,
      f: () => fX,
      i: () => hX,
      j: () => cX,
      k: () => eX,
      n: () => nX,
      q: () => oX,
      t: () => iX,
      v: () => AX,
      w: () => NX,
      z: () => PX
    });
    const fX = 3,
      aX = 0,
      nX = 1,
      AX = 2,
      oX = {
        uniform: 3,
        GP: 4,
        special: 5,
        volume: 6,
        sampler: 7,
        entities: 8,
        entityGrids: 9
      },
      iX = 10,
      LX = "BloxdPackInputs",
      cX = "bloxdPackInputs",
      dX = [{
        name: "seconds",
        type: "f32",
        offset: 0
      }, {
        name: "lit",
        type: "u32",
        offset: 4
      }, {
        name: "renderOffset",
        type: "vec3i",
        offset: 16
      }, {
        name: "sunDirection",
        type: "vec3f",
        offset: 32
      }, {
        name: "eyePosition",
        type: "vec3f",
        offset: 48
      }, {
        name: "shadowDirection",
        type: "vec3f",
        offset: 64
      }],
      hX = 80;

    function PX() {
      const XX = dX.map((XX => {
        let {
          name: RX,
          type: CX
        } = XX;
        return `    ${RX}: ${CX},\n`
      })).join("");
      return `struct ${LX} {\n${XX}}\n@group(${fX}) @binding(${aX}) var<uniform> ${cX}: ${LX};\n`
    }

    function GX(XX, RX) {
      const CX = new DataView(XX, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0, hX),
        [fX, aX, nX, AX, oX, iX] = dX;
      CX.setFloat32(fX.offset, RX.seconds, !0), CX.setUint32(aX.offset, RX.lit ? 1 : 0, !0);
      for (let LX = 0; LX < 3; LX++) CX.setInt32(nX.offset + 4 * LX, RX.renderOffset[LX], !0), CX.setFloat32(AX.offset + 4 * LX, RX.TXX[LX], !0), CX.setFloat32(oX.offset + 4 * LX, RX.eyePosition[LX], !0), CX.setFloat32(iX.offset + 4 * LX, RX.shadowDirection[LX], !0)
    }

    function NX(XX) {
      const RX = new Uint32Array(Math.max(1, XX.length));
      return XX.forEach(((XX, CX) => {
        let {
          id: fX,
          rotation: aX
        } = XX;
        RX[CX] = 65535 & fX | (3 & aX) << 16
      })), RX
    }
    const eX = {
      off: 0,
      strict: 1,
      allow: 2
    }
  },
  7618: (XX, RX, CX) => {
    CX.d(RX, {
      d: () => fX,
      e: () => AX,
      h: () => oX,
      l: () => aX,
      n: () => nX
    });
    const fX = ["terrain", "liquid", "model"];

    function aX() {
      const XX = [];
      for (const RX of [!1, !0])
        for (const CX of fX) XX.push({
          strict: RX,
          program: CX
        });
      return XX
    }

    function nX(XX) {
      return `${XX.strict?"strict":"allow"}.${XX.program}`
    }

    function AX(XX) {
      return !XX.hooks.vertex && !XX.hooks.surface && !XX.hooks.light
    }

    function oX(XX, RX) {
      return "off" !== RX && (null === XX || XX.some((XX => XX.key.strict === ("strict" === RX) && !AX(XX))))
    }
  },
  45478: (XX, RX, CX) => {
    CX.r(RX), CX.d(RX, {
      SHADER_PACK_INPUTS_BINDING: () => nX.d,
      SHADER_PACK_INPUTS_GROUP: () => nX.f,
      SHADER_PACK_INPUTS_SIZE: () => nX.i,
      SHADER_PACK_INPUTS_VAR: () => nX.j,
      SHADER_PACK_MODES: () => nX.k,
      SHADER_PACK_PROGRAMS: () => fX.d,
      SHADER_PACK_SCENE_DEPTH_BINDING: () => nX.n,
      SHADER_PACK_SUN_SHADOW_BINDINGS: () => nX.q,
      SHADER_PACK_SUN_SHADOW_MASK_BINDING: () => nX.t,
      SHADER_PACK_TEXTURES_BINDING: () => nX.v,
      encodeTextureLayers: () => nX.w,
      flattenVariants: () => aX.c,
      isVariantOff: () => fX.e,
      packRunsIn: () => fX.h,
      shaderPackInputsWgsl: () => nX.z,
      shaderPackVariantKeys: () => fX.l,
      variantKeyId: () => fX.n,
      writeShaderPackInputs: () => nX.C
    });
    var fX = CX(7618),
      aX = CX(7611),
      nX = CX(42815)
  }
};
Object.freeze(modules);
for (const XX in modules) Object.freeze(modules[XX]);