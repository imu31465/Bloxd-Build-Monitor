export const id = 161;
export const ids = [161];
export const modules = {
  8308: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => yU,
      g: () => cU,
      j: () => PU,
      m: () => GU
    });
    var tU = FU(8310);
    const aU = 8,
      gU = 3,
      pU = 1,
      nU = 2,
      NU = 4,
      dU = 8,
      AU = 16,
      oU = 32,
      WU = 64,
      KU = 128,
      xU = 256,
      LU = 512,
      eU = 1024,
      bU = 2048,
      qU = 16384,
      CU = 32768,
      vU = ["", "bloxdTerrainVertex", "bloxdTerrainSurface", "bloxdTerrainLight", "bloxdLiquidVertex", "bloxdLiquidSurface", "bloxdLiquidLight", "bloxdModelVertex", "bloxdModelSurface", "bloxdModelLight", "bloxdDefaultSurface", "bloxdDefaultLight", tU.j, tU.i];

    function iU(UU) {
      if (!UU) return 0;
      const uU = vU.indexOf(UU);
      if (uU <= 0) throw new Error(`"${UU}" is not a shader pack hook function`);
      return uU
    }

    function sU(UU) {
      if (0 === UU) return null;
      const uU = vU[UU];
      if (void 0 === uU) throw new Error(`${UU} is not a shader pack hook function id`);
      return uU
    }

    function GU(UU) {
      const uU = tU.e.length;
      return {
        strict: UU >= uU,
        program: tU.e[UU % uU]
      }
    }

    function PU(UU) {
      return Number(UU.strict) * tU.e.length + tU.e.indexOf(UU.program)
    }

    function hU(UU) {
      return "" === UU ? [] : UU.split(" ")
    }

    function EU(UU) {
      if (null === UU) return 0;
      if (UU === tU.j) return xU;
      if (UU === tU.i) return LU;
      throw new Error(`"${UU}" is not what bloxdSky calls`)
    }

    function yU(UU) {
      const uU = {
        variantFlags: new Uint16Array(aU),
        hooks: new Uint8Array(aU * gU),
        moduleCodes: Array(aU).fill(""),
        reads: Array(2 * aU).fill("")
      };
      for (const FU of UU) {
        const UU = PU(FU.key),
          tU = (UU, uU) => null === FU.hooks.surface || FU.reads.fragment.includes(UU) ? 0 : uU;
        uU.variantFlags[UU] = (FU.sceneDepth ? pU : 0) | (FU.movesVertices ? nU : 0) | (FU.sunShadow ? NU : 0) | (FU.airShadow ? dU : 0) | (FU.discards ? AU : 0) | tU("localPosition", oU) | tU("enchantSpeed", WU) | tU("enchantTier", KU) | EU(FU.sky) | (FU.noise ? eU : 0) | (FU.stars ? bU : 0) | (FU.texel ? qU : 0) | (FU.skyCells ? CU : 0), uU.hooks[UU * gU] = iU(FU.hooks.vertex), uU.hooks[UU * gU + 1] = iU(FU.hooks.surface), uU.hooks[UU * gU + 2] = iU(FU.hooks.light), uU.moduleCodes[UU] = FU.moduleCode, uU.reads[2 * UU] = FU.reads.vertex.join(" "), uU.reads[2 * UU + 1] = FU.reads.fragment.join(" ")
      }
      return uU
    }

    function cU(UU) {
      const {
        hooks: uU,
        moduleCodes: FU,
        reads: aU
      } = UU;
      return Array.from(UU.variantFlags, ((UU, oU) => {
        const WU = oU * gU;
        return {
          key: GU(oU),
          hooks: {
            vertex: sU(uU[WU]),
            surface: sU(uU[WU + 1]),
            light: sU(uU[WU + 2])
          },
          moduleCode: FU[oU],
          sceneDepth: 0 !== (UU & pU),
          sunShadow: 0 !== (UU & NU),
          airShadow: 0 !== (UU & dU),
          movesVertices: 0 !== (UU & nU),
          discards: 0 !== (UU & AU),
          sky: 0 !== (UU & xU) ? tU.j : 0 !== (UU & LU) ? tU.i : null,
          noise: 0 !== (UU & eU),
          stars: 0 !== (UU & bU),
          texel: 0 !== (UU & qU),
          skyCells: 0 !== (UU & CU),
          skyCellReach: /fn bloxdCloudSignedDistance(Ahead)?\(/.test(FU[oU]),
          reads: {
            vertex: hU(aU[2 * oU]),
            fragment: hU(aU[2 * oU + 1])
          }
        }
      }))
    }
  },
  39408: (UU, uU, FU) => {
    FU.d(uU, {
      B: () => dU,
      D: () => nU,
      F: () => NU,
      H: () => pU,
      L: () => CU,
      P: () => eU,
      T: () => bU,
      U: () => qU,
      d: () => aU,
      f: () => tU,
      i: () => LU,
      l: () => KU,
      o: () => vU,
      r: () => AU,
      v: () => oU,
      z: () => gU
    });
    const tU = 3,
      aU = 0,
      gU = 1,
      pU = 2,
      nU = {
        uniform: 3,
        NK: 4,
        special: 5,
        volume: 6,
        sampler: 7,
        entities: 8,
        entityGrids: 9
      },
      NU = 10,
      dU = {
        uniform: 11,
        cube: 12,
        sampler: 13,
        lookup: 22,
        lookupSampler: 23
      },
      AU = {
        texture: 14,
        sampler: 15
      },
      oU = 256,
      WU = "BloxdPackInputs",
      KU = "bloxdPackInputs",
      xU = [{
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
      LU = 80;

    function eU() {
      const UU = xU.map((UU => {
          let {
            name: uU,
            type: FU
          } = UU;
          return `    ${uU}: ${FU},\n`
        })).join(""),
        uU = `@group(${tU})`,
        FU = AU;
      return `struct ${WU} {\n${UU}}\n${uU} @binding(${aU}) var<uniform> ${KU}: ${WU};\n${uU} @binding(${FU.texture}) var bloxdNoiseTexture: texture_2d<f32>;\n${uU} @binding(${FU.sampler}) var bloxdNoiseSampler: sampler;\n`
    }

    function bU() {
      const UU = new Uint8Array(oU * oU * 4);
      for (let uU = 0; uU < UU.length; uU++) {
        let FU = uU ^ uU >>> 16;
        FU = Math.imul(FU, 2146121005), FU ^= FU >>> 15, FU = Math.imul(FU, 2221713035), UU[uU] = (FU ^ FU >>> 16) >>> 24
      }
      return UU
    }

    function qU(UU, uU) {
      const FU = new DataView(UU, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0, LU),
        [tU, aU, gU, pU, nU, NU] = xU;
      FU.setFloat32(tU.offset, uU.seconds, !0), FU.setUint32(aU.offset, uU.lit ? 1 : 0, !0);
      for (let dU = 0; dU < 3; dU++) FU.setInt32(gU.offset + 4 * dU, uU.renderOffset[dU], !0), FU.setFloat32(pU.offset + 4 * dU, uU.sunDirection[dU], !0), FU.setFloat32(nU.offset + 4 * dU, uU.eyePosition[dU], !0), FU.setFloat32(NU.offset + 4 * dU, uU.shadowDirection[dU], !0)
    }

    function CU(UU) {
      const uU = new Uint32Array(Math.max(1, UU.length));
      return UU.forEach(((UU, FU) => {
        let {
          id: tU,
          rotation: aU
        } = UU;
        uU[FU] = 65535 & tU | (3 & aU) << 16
      })), uU
    }
    const vU = {
      off: 0,
      strict: 1,
      allow: 2
    }
  },
  8310: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => tU,
      f: () => gU,
      i: () => pU,
      j: () => aU,
      n: () => dU,
      q: () => AU,
      t: () => nU,
      w: () => NU
    });
    const tU = ["terrain", "liquid", "model", "sky"],
      aU = "bloxdSkyLight",
      gU = "bloxdSky",
      pU = "bloxdDefaultSkyLight";

    function nU() {
      const UU = [];
      for (const uU of [!1, !0])
        for (const FU of tU) UU.push({
          strict: uU,
          program: FU
        });
      return UU
    }

    function NU(UU) {
      return `${UU.strict?"strict":"allow"}.${UU.program}`
    }

    function dU(UU) {
      return !UU.hooks.vertex && !UU.hooks.surface && !UU.hooks.light
    }

    function AU(UU, uU) {
      return "off" !== uU && (null === UU || UU.some((UU => UU.key.strict === ("strict" === uU) && !dU(UU))))
    }
  },
  56174: (UU, uU, FU) => {
    FU.r(uU), FU.d(uU, {
      SHADER_PACK_INPUTS_BINDING: () => gU.d,
      SHADER_PACK_INPUTS_GROUP: () => gU.f,
      SHADER_PACK_INPUTS_SIZE: () => gU.i,
      SHADER_PACK_INPUTS_VAR: () => gU.l,
      SHADER_PACK_MODES: () => gU.o,
      SHADER_PACK_NOISE_BINDINGS: () => gU.r,
      SHADER_PACK_NOISE_SIZE: () => gU.v,
      SHADER_PACK_PROGRAMS: () => tU.e,
      SHADER_PACK_SCENE_DEPTH_BINDING: () => gU.z,
      SHADER_PACK_SKY_BINDINGS: () => gU.B,
      SHADER_PACK_SUN_SHADOW_BINDINGS: () => gU.D,
      SHADER_PACK_SUN_SHADOW_MASK_BINDING: () => gU.F,
      SHADER_PACK_TEXTURES_BINDING: () => gU.H,
      SKY_ACCESSOR: () => tU.f,
      SKY_DEFAULT_ACCESSOR: () => tU.i,
      SKY_HOOK: () => tU.j,
      encodeTextureLayers: () => gU.L,
      flattenVariants: () => aU.e,
      isVariantOff: () => tU.n,
      packRunsIn: () => tU.q,
      shaderPackInputsWgsl: () => gU.P,
      shaderPackNoiseTexels: () => gU.T,
      shaderPackVariantKeys: () => tU.t,
      variantKeyId: () => tU.w,
      writeShaderPackInputs: () => gU.U
    });
    var tU = FU(8310),
      aU = FU(8308),
      gU = FU(39408)
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);