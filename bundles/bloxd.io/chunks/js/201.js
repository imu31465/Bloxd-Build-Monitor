export const id = 201;
export const ids = [201];
export const modules = {
  10404: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => XU,
      f: () => oU,
      g: () => SU,
      k: () => LU
    });
    var nU = eU(5848);
    const FU = 8,
      OU = 3,
      pU = 1,
      KU = 2,
      TU = 4,
      wU = 8,
      qU = 16,
      uU = 32,
      AU = 64,
      lU = 128,
      JU = 256,
      WU = 512,
      aU = 1024,
      zU = 2048,
      fU = 16384,
      tU = 32768,
      HU = ["", "bloxdTerrainVertex", "bloxdTerrainSurface", "bloxdTerrainLight", "bloxdLiquidVertex", "bloxdLiquidSurface", "bloxdLiquidLight", "bloxdModelVertex", "bloxdModelSurface", "bloxdModelLight", "bloxdDefaultSurface", "bloxdDefaultLight", nU.l, nU.i];

    function DU(UU) {
      if (!UU) return 0;
      const jU = HU.indexOf(UU);
      if (jU <= 0) throw new Error(`"${UU}" is not a shader pack hook function`);
      return jU
    }

    function RU(UU) {
      if (0 === UU) return null;
      const jU = HU[UU];
      if (void 0 === jU) throw new Error(`${UU} is not a shader pack hook function id`);
      return jU
    }

    function LU(UU) {
      const jU = nU.c.length;
      return {
        strict: UU >= jU,
        program: nU.c[UU % jU]
      }
    }

    function SU(UU) {
      return Number(UU.strict) * nU.c.length + nU.c.indexOf(UU.program)
    }

    function cU(UU) {
      return "" === UU ? [] : UU.split(" ")
    }

    function NU(UU) {
      if (null === UU) return 0;
      if (UU === nU.l) return JU;
      if (UU === nU.i) return WU;
      throw new Error(`"${UU}" is not what bloxdSky calls`)
    }

    function XU(UU) {
      const jU = {
        variantFlags: new Uint16Array(FU),
        hooks: new Uint8Array(FU * OU),
        moduleCodes: Array(FU).fill(""),
        reads: Array(2 * FU).fill("")
      };
      for (const eU of UU) {
        const UU = SU(eU.key),
          nU = (UU, jU) => null === eU.hooks.surface || eU.reads.fragment.includes(UU) ? 0 : jU;
        jU.variantFlags[UU] = (eU.sceneDepth ? pU : 0) | (eU.movesVertices ? KU : 0) | (eU.sunShadow ? TU : 0) | (eU.airShadow ? wU : 0) | (eU.discards ? qU : 0) | nU("localPosition", uU) | nU("enchantSpeed", AU) | nU("enchantTier", lU) | NU(eU.sky) | (eU.noise ? aU : 0) | (eU.stars ? zU : 0) | (eU.texel ? fU : 0) | (eU.skyCells ? tU : 0), jU.hooks[UU * OU] = DU(eU.hooks.vertex), jU.hooks[UU * OU + 1] = DU(eU.hooks.surface), jU.hooks[UU * OU + 2] = DU(eU.hooks.light), jU.moduleCodes[UU] = eU.moduleCode, jU.reads[2 * UU] = eU.reads.vertex.join(" "), jU.reads[2 * UU + 1] = eU.reads.fragment.join(" ")
      }
      if (UU.some((UU => void 0 !== UU.retryModuleCode))) {
        const eU = Array(FU).fill("");
        for (const jU of UU) eU[SU(jU.key)] = jU.retryModuleCode ?? "";
        jU.moduleCodes.push(...eU)
      }
      return jU
    }

    function oU(UU) {
      const {
        hooks: jU,
        moduleCodes: eU,
        reads: uU
      } = UU;
      return Array.from(UU.variantFlags, ((UU, AU) => {
        const lU = AU * OU,
          HU = eU[FU + AU];
        return {
          key: LU(AU),
          hooks: {
            vertex: RU(jU[lU]),
            surface: RU(jU[lU + 1]),
            light: RU(jU[lU + 2])
          },
          moduleCode: eU[AU],
          sceneDepth: 0 !== (UU & pU),
          sunShadow: 0 !== (UU & TU),
          airShadow: 0 !== (UU & wU),
          movesVertices: 0 !== (UU & KU),
          discards: 0 !== (UU & qU),
          sky: 0 !== (UU & JU) ? nU.l : 0 !== (UU & WU) ? nU.i : null,
          noise: 0 !== (UU & aU),
          stars: 0 !== (UU & zU),
          texel: 0 !== (UU & fU),
          skyCells: 0 !== (UU & tU),
          skyCellReach: /fn bloxdCloudSignedDistance(Ahead)?\(/.test(eU[AU]),
          reads: {
            vertex: cU(uU[2 * AU]),
            fragment: cU(uU[2 * AU + 1])
          },
          ...HU ? {
            retryModuleCode: HU
          } : {}
        }
      }))
    }
  },
  41978: (UU, jU, eU) => {
    eU.d(jU, {
      B: () => TU,
      E: () => pU,
      F: () => tU,
      J: () => aU,
      M: () => zU,
      N: () => fU,
      d: () => FU,
      h: () => nU,
      l: () => WU,
      m: () => lU,
      o: () => HU,
      q: () => qU,
      s: () => uU,
      t: () => OU,
      w: () => wU,
      y: () => KU
    });
    const nU = 3,
      FU = 0,
      OU = 1,
      pU = 2,
      KU = {
        uniform: 3,
        EA: 4,
        special: 5,
        volume: 6,
        sampler: 7,
        entities: 8,
        entityGrids: 9
      },
      TU = 10,
      wU = {
        uniform: 11,
        cube: 12,
        sampler: 13,
        lookup: 22,
        lookupSampler: 23
      },
      qU = {
        texture: 14,
        sampler: 15
      },
      uU = 256,
      AU = "BloxdPackInputs",
      lU = "bloxdPackInputs",
      JU = [{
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
      WU = 80;

    function aU() {
      const UU = JU.map((UU => {
          let {
            name: jU,
            type: eU
          } = UU;
          return `    ${jU}: ${eU},\n`
        })).join(""),
        jU = `@group(${nU})`,
        eU = qU;
      return `struct ${AU} {\n${UU}}\n${jU} @binding(${FU}) var<uniform> ${lU}: ${AU};\n${jU} @binding(${eU.texture}) var bloxdNoiseTexture: texture_2d<f32>;\n${jU} @binding(${eU.sampler}) var bloxdNoiseSampler: sampler;\n`
    }

    function zU() {
      const UU = new Uint8Array(uU * uU * 4);
      for (let jU = 0; jU < UU.length; jU++) {
        let eU = jU ^ jU >>> 16;
        eU = Math.imul(eU, 2146121005), eU ^= eU >>> 15, eU = Math.imul(eU, 2221713035), UU[jU] = (eU ^ eU >>> 16) >>> 24
      }
      return UU
    }

    function fU(UU, jU) {
      const eU = new DataView(UU, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0, WU),
        [nU, FU, OU, pU, KU, TU] = JU;
      eU.setFloat32(nU.offset, jU.seconds, !0), eU.setUint32(FU.offset, jU.lit ? 1 : 0, !0);
      for (let wU = 0; wU < 3; wU++) eU.setInt32(OU.offset + 4 * wU, jU.renderOffset[wU], !0), eU.setFloat32(pU.offset + 4 * wU, jU.sunDirection[wU], !0), eU.setFloat32(KU.offset + 4 * wU, jU.eyePosition[wU], !0), eU.setFloat32(TU.offset + 4 * wU, jU.shadowDirection[wU], !0)
    }

    function tU(UU) {
      const jU = new Uint32Array(Math.max(1, UU.length));
      return UU.forEach(((UU, eU) => {
        let {
          id: nU,
          rotation: FU
        } = UU;
        jU[eU] = 65535 & nU | (3 & FU) << 16
      })), jU
    }
    const HU = {
      off: 0,
      strict: 1,
      allow: 2
    }
  },
  55686: (UU, jU, eU) => {
    eU.r(jU), eU.d(jU, {
      SHADER_PACK_BUILT_IN_PRESETS: () => FU.c,
      SHADER_PACK_INPUTS_BINDING: () => pU.d,
      SHADER_PACK_INPUTS_GROUP: () => pU.h,
      SHADER_PACK_INPUTS_SIZE: () => pU.l,
      SHADER_PACK_INPUTS_VAR: () => pU.m,
      SHADER_PACK_MODES: () => pU.o,
      SHADER_PACK_NOISE_BINDINGS: () => pU.q,
      SHADER_PACK_NOISE_SIZE: () => pU.s,
      SHADER_PACK_PROGRAMS: () => nU.c,
      SHADER_PACK_SCENE_DEPTH_BINDING: () => pU.t,
      SHADER_PACK_SKY_BINDINGS: () => pU.w,
      SHADER_PACK_SUN_SHADOW_BINDINGS: () => pU.y,
      SHADER_PACK_SUN_SHADOW_MASK_BINDING: () => pU.B,
      SHADER_PACK_TEXTURES_BINDING: () => pU.E,
      SKY_ACCESSOR: () => nU.g,
      SKY_DEFAULT_ACCESSOR: () => nU.i,
      SKY_HOOK: () => nU.l,
      builtInPresetId: () => FU.d,
      builtInPresetLevers: () => FU.g,
      builtInPresetRunsIn: () => FU.k,
      encodeTextureLayers: () => pU.F,
      flattenVariants: () => OU.b,
      hasPlantlessTwin: () => FU.l,
      isBuiltInPreset: () => FU.p,
      isVariantOff: () => nU.m,
      packRunsIn: () => nU.n,
      pagePackRunsIn: () => FU.t,
      shaderPackInputsWgsl: () => pU.J,
      shaderPackNoiseTexels: () => pU.M,
      shaderPackVariantKeys: () => nU.q,
      variantKeyId: () => nU.t,
      writeShaderPackInputs: () => pU.N
    });
    var nU = eU(5848),
      FU = eU(5841),
      OU = eU(10404),
      pU = eU(41978)
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);