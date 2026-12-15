export const id = 186;
export const ids = [186];
export const modules = {
  9494: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => ZD,
      d: () => VD,
      f: () => ID,
      j: () => qD
    });
    var kD = FD(5573);
    const sD = 8,
      UD = 3,
      xD = 1,
      dD = 2,
      uD = 4,
      pD = 8,
      zD = 16,
      jD = 32,
      tD = 64,
      eD = 128,
      yD = 256,
      hD = 512,
      rD = 1024,
      GD = 2048,
      BD = 16384,
      LD = 32768,
      SD = ["", "bloxdTerrainVertex", "bloxdTerrainSurface", "bloxdTerrainLight", "bloxdLiquidVertex", "bloxdLiquidSurface", "bloxdLiquidLight", "bloxdModelVertex", "bloxdModelSurface", "bloxdModelLight", "bloxdDefaultSurface", "bloxdDefaultLight", kD.n, kD.j];

    function fD(DD) {
      if (!DD) return 0;
      const JD = SD.indexOf(DD);
      if (JD <= 0) throw new Error(`"${DD}" is not a shader pack hook function`);
      return JD
    }

    function nD(DD) {
      if (0 === DD) return null;
      const JD = SD[DD];
      if (void 0 === JD) throw new Error(`${DD} is not a shader pack hook function id`);
      return JD
    }

    function qD(DD) {
      const JD = kD.d.length;
      return {
        strict: DD >= JD,
        program: kD.d[DD % JD]
      }
    }

    function ID(DD) {
      return Number(DD.strict) * kD.d.length + kD.d.indexOf(DD.program)
    }

    function cD(DD) {
      return "" === DD ? [] : DD.split(" ")
    }

    function CD(DD) {
      if (null === DD) return 0;
      if (DD === kD.n) return yD;
      if (DD === kD.j) return hD;
      throw new Error(`"${DD}" is not what bloxdSky calls`)
    }

    function ZD(DD) {
      const JD = {
        variantFlags: new Uint16Array(sD),
        hooks: new Uint8Array(sD * UD),
        moduleCodes: Array(sD).fill(""),
        reads: Array(2 * sD).fill("")
      };
      for (const FD of DD) {
        const DD = ID(FD.key),
          kD = (DD, JD) => null === FD.hooks.surface || FD.reads.fragment.includes(DD) ? 0 : JD;
        JD.variantFlags[DD] = (FD.sceneDepth ? xD : 0) | (FD.movesVertices ? dD : 0) | (FD.sunShadow ? uD : 0) | (FD.airShadow ? pD : 0) | (FD.discards ? zD : 0) | kD("localPosition", jD) | kD("enchantSpeed", tD) | kD("enchantTier", eD) | CD(FD.sky) | (FD.noise ? rD : 0) | (FD.stars ? GD : 0) | (FD.texel ? BD : 0) | (FD.skyCells ? LD : 0), JD.hooks[DD * UD] = fD(FD.hooks.vertex), JD.hooks[DD * UD + 1] = fD(FD.hooks.surface), JD.hooks[DD * UD + 2] = fD(FD.hooks.light), JD.moduleCodes[DD] = FD.moduleCode, JD.reads[2 * DD] = FD.reads.vertex.join(" "), JD.reads[2 * DD + 1] = FD.reads.fragment.join(" ")
      }
      if (DD.some((DD => void 0 !== DD.retryModuleCode))) {
        const FD = Array(sD).fill("");
        for (const JD of DD) FD[ID(JD.key)] = JD.retryModuleCode ?? "";
        JD.moduleCodes.push(...FD)
      }
      return JD
    }

    function VD(DD) {
      const {
        hooks: JD,
        moduleCodes: FD,
        reads: jD
      } = DD;
      return Array.from(DD.variantFlags, ((DD, tD) => {
        const eD = tD * UD,
          SD = FD[sD + tD];
        return {
          key: qD(tD),
          hooks: {
            vertex: nD(JD[eD]),
            surface: nD(JD[eD + 1]),
            light: nD(JD[eD + 2])
          },
          moduleCode: FD[tD],
          sceneDepth: 0 !== (DD & xD),
          sunShadow: 0 !== (DD & uD),
          airShadow: 0 !== (DD & pD),
          movesVertices: 0 !== (DD & dD),
          discards: 0 !== (DD & zD),
          sky: 0 !== (DD & yD) ? kD.n : 0 !== (DD & hD) ? kD.j : null,
          noise: 0 !== (DD & rD),
          stars: 0 !== (DD & GD),
          texel: 0 !== (DD & BD),
          skyCells: 0 !== (DD & LD),
          skyCellReach: /fn bloxdCloudSignedDistance(Ahead)?\(/.test(FD[tD]),
          reads: {
            vertex: cD(jD[2 * tD]),
            fragment: cD(jD[2 * tD + 1])
          },
          ...SD ? {
            retryModuleCode: SD
          } : {}
        }
      }))
    }
  },
  41572: (DD, JD, FD) => {
    FD.d(JD, {
      A: () => xD,
      D: () => LD,
      E: () => rD,
      F: () => GD,
      G: () => BD,
      d: () => sD,
      h: () => kD,
      i: () => hD,
      l: () => eD,
      m: () => SD,
      p: () => zD,
      s: () => jD,
      t: () => UD,
      u: () => pD,
      x: () => dD,
      y: () => uD
    });
    const kD = 3,
      sD = 0,
      UD = 1,
      xD = 2,
      dD = {
        uniform: 3,
        Vt: 4,
        special: 5,
        volume: 6,
        sampler: 7,
        entities: 8,
        entityGrids: 9
      },
      uD = 10,
      pD = {
        uniform: 11,
        cube: 12,
        sampler: 13,
        lookup: 22,
        lookupSampler: 23
      },
      zD = {
        texture: 14,
        sampler: 15
      },
      jD = 256,
      tD = "BloxdPackInputs",
      eD = "bloxdPackInputs",
      yD = [{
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
      hD = 80;

    function rD() {
      const DD = yD.map((DD => {
          let {
            name: JD,
            type: FD
          } = DD;
          return `    ${JD}: ${FD},\n`
        })).join(""),
        JD = `@group(${kD})`,
        FD = zD;
      return `struct ${tD} {\n${DD}}\n${JD} @binding(${sD}) var<uniform> ${eD}: ${tD};\n${JD} @binding(${FD.texture}) var bloxdNoiseTexture: texture_2d<f32>;\n${JD} @binding(${FD.sampler}) var bloxdNoiseSampler: sampler;\n`
    }

    function GD() {
      const DD = new Uint8Array(jD * jD * 4);
      for (let JD = 0; JD < DD.length; JD++) {
        let FD = JD ^ JD >>> 16;
        FD = Math.imul(FD, 2146121005), FD ^= FD >>> 15, FD = Math.imul(FD, 2221713035), DD[JD] = (FD ^ FD >>> 16) >>> 24
      }
      return DD
    }

    function BD(DD, JD) {
      const FD = new DataView(DD, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0, hD),
        [kD, sD, UD, xD, dD, uD] = yD;
      FD.setFloat32(kD.offset, JD.seconds, !0), FD.setUint32(sD.offset, JD.lit ? 1 : 0, !0);
      for (let pD = 0; pD < 3; pD++) FD.setInt32(UD.offset + 4 * pD, JD.renderOffset[pD], !0), FD.setFloat32(xD.offset + 4 * pD, JD.sunDirection[pD], !0), FD.setFloat32(dD.offset + 4 * pD, JD.eyePosition[pD], !0), FD.setFloat32(uD.offset + 4 * pD, JD.shadowDirection[pD], !0)
    }

    function LD(DD) {
      const JD = new Uint32Array(Math.max(1, DD.length));
      return DD.forEach(((DD, FD) => {
        let {
          id: kD,
          rotation: sD
        } = DD;
        JD[FD] = 65535 & kD | (3 & sD) << 16
      })), JD
    }
    const SD = {
      off: 0,
      strict: 1,
      allow: 2
    }
  },
  55375: (DD, JD, FD) => {
    FD.r(JD), FD.d(JD, {
      SHADER_PACK_BUILT_IN_PRESETS: () => sD.c,
      SHADER_PACK_INPUTS_BINDING: () => xD.d,
      SHADER_PACK_INPUTS_GROUP: () => xD.h,
      SHADER_PACK_INPUTS_SIZE: () => xD.i,
      SHADER_PACK_INPUTS_VAR: () => xD.l,
      SHADER_PACK_MODES: () => xD.m,
      SHADER_PACK_NOISE_BINDINGS: () => xD.p,
      SHADER_PACK_NOISE_SIZE: () => xD.s,
      SHADER_PACK_PROGRAMS: () => kD.d,
      SHADER_PACK_SCENE_DEPTH_BINDING: () => xD.t,
      SHADER_PACK_SKY_BINDINGS: () => xD.u,
      SHADER_PACK_SUN_SHADOW_BINDINGS: () => xD.x,
      SHADER_PACK_SUN_SHADOW_MASK_BINDING: () => xD.y,
      SHADER_PACK_TEXTURES_BINDING: () => xD.A,
      SKY_ACCESSOR: () => kD.h,
      SKY_DEFAULT_ACCESSOR: () => kD.j,
      SKY_HOOK: () => kD.n,
      builtInPresetId: () => sD.f,
      builtInPresetLevers: () => sD.j,
      builtInPresetRunsIn: () => sD.n,
      encodeTextureLayers: () => xD.D,
      flattenVariants: () => UD.c,
      hasPlantlessTwin: () => sD.o,
      isBuiltInPreset: () => sD.p,
      isVariantOff: () => kD.q,
      packRunsIn: () => kD.r,
      pagePackRunsIn: () => sD.r,
      shaderPackInputsWgsl: () => xD.E,
      shaderPackNoiseTexels: () => xD.F,
      shaderPackVariantKeys: () => kD.v,
      variantKeyId: () => kD.z,
      writeShaderPackInputs: () => xD.G
    });
    var kD = FD(5573),
      sD = FD(5571),
      UD = FD(9494),
      xD = FD(41572)
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);