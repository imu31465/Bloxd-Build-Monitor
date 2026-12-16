export const id = 191;
export const ids = [191];
export const modules = {
  9882: (II, JI, iI) => {
    iI.d(JI, {
      e: () => FI,
      f: () => NI,
      h: () => cI,
      k: () => yI
    });
    var pI = iI(5819);
    const rI = 8,
      mI = 3,
      EI = 1,
      gI = 2,
      wI = 4,
      MI = 8,
      uI = 16,
      xI = 32,
      kI = 64,
      eI = 128,
      PI = 256,
      DI = 512,
      LI = 1024,
      XI = 2048,
      HI = 16384,
      qI = 32768,
      hI = ["", "bloxdTerrainVertex", "bloxdTerrainSurface", "bloxdTerrainLight", "bloxdLiquidVertex", "bloxdLiquidSurface", "bloxdLiquidLight", "bloxdModelVertex", "bloxdModelSurface", "bloxdModelLight", "bloxdDefaultSurface", "bloxdDefaultLight", pI.m, pI.k];

    function ZI(II) {
      if (!II) return 0;
      const JI = hI.indexOf(II);
      if (JI <= 0) throw new Error(`"${II}" is not a shader pack hook function`);
      return JI
    }

    function KI(II) {
      if (0 === II) return null;
      const JI = hI[II];
      if (void 0 === JI) throw new Error(`${II} is not a shader pack hook function id`);
      return JI
    }

    function yI(II) {
      const JI = pI.d.length;
      return {
        strict: II >= JI,
        program: pI.d[II % JI]
      }
    }

    function cI(II) {
      return Number(II.strict) * pI.d.length + pI.d.indexOf(II.program)
    }

    function nI(II) {
      return "" === II ? [] : II.split(" ")
    }

    function CI(II) {
      if (null === II) return 0;
      if (II === pI.m) return PI;
      if (II === pI.k) return DI;
      throw new Error(`"${II}" is not what bloxdSky calls`)
    }

    function FI(II) {
      const JI = {
        variantFlags: new Uint16Array(rI),
        hooks: new Uint8Array(rI * mI),
        moduleCodes: Array(rI).fill(""),
        reads: Array(2 * rI).fill("")
      };
      for (const iI of II) {
        const II = cI(iI.key),
          pI = (II, JI) => null === iI.hooks.surface || iI.reads.fragment.includes(II) ? 0 : JI;
        JI.variantFlags[II] = (iI.sceneDepth ? EI : 0) | (iI.movesVertices ? gI : 0) | (iI.sunShadow ? wI : 0) | (iI.airShadow ? MI : 0) | (iI.discards ? uI : 0) | pI("localPosition", xI) | pI("enchantSpeed", kI) | pI("enchantTier", eI) | CI(iI.sky) | (iI.noise ? LI : 0) | (iI.stars ? XI : 0) | (iI.texel ? HI : 0) | (iI.skyCells ? qI : 0), JI.hooks[II * mI] = ZI(iI.hooks.vertex), JI.hooks[II * mI + 1] = ZI(iI.hooks.surface), JI.hooks[II * mI + 2] = ZI(iI.hooks.light), JI.moduleCodes[II] = iI.moduleCode, JI.reads[2 * II] = iI.reads.vertex.join(" "), JI.reads[2 * II + 1] = iI.reads.fragment.join(" ")
      }
      if (II.some((II => void 0 !== II.retryModuleCode))) {
        const iI = Array(rI).fill("");
        for (const JI of II) iI[cI(JI.key)] = JI.retryModuleCode ?? "";
        JI.moduleCodes.push(...iI)
      }
      return JI
    }

    function NI(II) {
      const {
        hooks: JI,
        moduleCodes: iI,
        reads: xI
      } = II;
      return Array.from(II.variantFlags, ((II, kI) => {
        const eI = kI * mI,
          hI = iI[rI + kI];
        return {
          key: yI(kI),
          hooks: {
            vertex: KI(JI[eI]),
            surface: KI(JI[eI + 1]),
            light: KI(JI[eI + 2])
          },
          moduleCode: iI[kI],
          sceneDepth: 0 !== (II & EI),
          sunShadow: 0 !== (II & wI),
          airShadow: 0 !== (II & MI),
          movesVertices: 0 !== (II & gI),
          discards: 0 !== (II & uI),
          sky: 0 !== (II & PI) ? pI.m : 0 !== (II & DI) ? pI.k : null,
          noise: 0 !== (II & LI),
          stars: 0 !== (II & XI),
          texel: 0 !== (II & HI),
          skyCells: 0 !== (II & qI),
          skyCellReach: /fn bloxdCloudSignedDistance(Ahead)?\(/.test(iI[kI]),
          reads: {
            vertex: nI(xI[2 * kI]),
            fragment: nI(xI[2 * kI + 1])
          },
          ...hI ? {
            retryModuleCode: hI
          } : {}
        }
      }))
    }
  },
  41975: (II, JI, iI) => {
    iI.d(JI, {
      B: () => wI,
      F: () => EI,
      I: () => qI,
      L: () => LI,
      M: () => XI,
      P: () => HI,
      e: () => rI,
      f: () => pI,
      h: () => DI,
      k: () => eI,
      m: () => hI,
      n: () => uI,
      p: () => xI,
      t: () => mI,
      w: () => MI,
      y: () => gI
    });
    const pI = 3,
      rI = 0,
      mI = 1,
      EI = 2,
      gI = {
        uniform: 3,
        sk: 4,
        special: 5,
        volume: 6,
        sampler: 7,
        entities: 8,
        entityGrids: 9
      },
      wI = 10,
      MI = {
        uniform: 11,
        cube: 12,
        sampler: 13,
        lookup: 22,
        lookupSampler: 23
      },
      uI = {
        texture: 14,
        sampler: 15
      },
      xI = 256,
      kI = "BloxdPackInputs",
      eI = "bloxdPackInputs",
      PI = [{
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
      DI = 80;

    function LI() {
      const II = PI.map((II => {
          let {
            name: JI,
            type: iI
          } = II;
          return `    ${JI}: ${iI},\n`
        })).join(""),
        JI = `@group(${pI})`,
        iI = uI;
      return `struct ${kI} {\n${II}}\n${JI} @binding(${rI}) var<uniform> ${eI}: ${kI};\n${JI} @binding(${iI.texture}) var bloxdNoiseTexture: texture_2d<f32>;\n${JI} @binding(${iI.sampler}) var bloxdNoiseSampler: sampler;\n`
    }

    function XI() {
      const II = new Uint8Array(xI * xI * 4);
      for (let JI = 0; JI < II.length; JI++) {
        let iI = JI ^ JI >>> 16;
        iI = Math.imul(iI, 2146121005), iI ^= iI >>> 15, iI = Math.imul(iI, 2221713035), II[JI] = (iI ^ iI >>> 16) >>> 24
      }
      return II
    }

    function HI(II, JI) {
      const iI = new DataView(II, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0, DI),
        [pI, rI, mI, EI, gI, wI] = PI;
      iI.setFloat32(pI.offset, JI.seconds, !0), iI.setUint32(rI.offset, JI.lit ? 1 : 0, !0);
      for (let MI = 0; MI < 3; MI++) iI.setInt32(mI.offset + 4 * MI, JI.renderOffset[MI], !0), iI.setFloat32(EI.offset + 4 * MI, JI.sunDirection[MI], !0), iI.setFloat32(gI.offset + 4 * MI, JI.eyePosition[MI], !0), iI.setFloat32(wI.offset + 4 * MI, JI.shadowDirection[MI], !0)
    }

    function qI(II) {
      const JI = new Uint32Array(Math.max(1, II.length));
      return II.forEach(((II, iI) => {
        let {
          id: pI,
          rotation: rI
        } = II;
        JI[iI] = 65535 & pI | (3 & rI) << 16
      })), JI
    }
    const hI = {
      off: 0,
      strict: 1,
      allow: 2
    }
  },
  56089: (II, JI, iI) => {
    iI.r(JI), iI.d(JI, {
      SHADER_PACK_BUILT_IN_PRESETS: () => rI.e,
      SHADER_PACK_INPUTS_BINDING: () => EI.e,
      SHADER_PACK_INPUTS_GROUP: () => EI.f,
      SHADER_PACK_INPUTS_SIZE: () => EI.h,
      SHADER_PACK_INPUTS_VAR: () => EI.k,
      SHADER_PACK_MODES: () => EI.m,
      SHADER_PACK_NOISE_BINDINGS: () => EI.n,
      SHADER_PACK_NOISE_SIZE: () => EI.p,
      SHADER_PACK_PROGRAMS: () => pI.d,
      SHADER_PACK_SCENE_DEPTH_BINDING: () => EI.t,
      SHADER_PACK_SKY_BINDINGS: () => EI.w,
      SHADER_PACK_SUN_SHADOW_BINDINGS: () => EI.y,
      SHADER_PACK_SUN_SHADOW_MASK_BINDING: () => EI.B,
      SHADER_PACK_TEXTURES_BINDING: () => EI.F,
      SKY_ACCESSOR: () => pI.h,
      SKY_DEFAULT_ACCESSOR: () => pI.k,
      SKY_HOOK: () => pI.m,
      builtInPresetId: () => rI.h,
      builtInPresetLevers: () => rI.k,
      builtInPresetRunsIn: () => rI.n,
      encodeTextureLayers: () => EI.I,
      flattenVariants: () => mI.e,
      hasPlantlessTwin: () => rI.o,
      isBuiltInPreset: () => rI.p,
      isVariantOff: () => pI.q,
      packRunsIn: () => pI.s,
      pagePackRunsIn: () => rI.t,
      shaderPackInputsWgsl: () => EI.L,
      shaderPackNoiseTexels: () => EI.M,
      shaderPackVariantKeys: () => pI.v,
      variantKeyId: () => pI.w,
      writeShaderPackInputs: () => EI.P
    });
    var pI = iI(5819),
      rI = iI(5817),
      mI = iI(9882),
      EI = iI(41975)
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);