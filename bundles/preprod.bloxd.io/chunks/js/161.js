export const id = 161;
export const ids = [161];
export const modules = {
  8437: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => LF,
      d: () => CF,
      h: () => MF,
      k: () => fF
    });
    var KF = IF(8443);
    const sF = 8,
      AF = 3,
      uF = 1,
      iF = 2,
      bF = 4,
      oF = 8,
      rF = 16,
      GF = 32,
      kF = 64,
      QF = 128,
      YF = 256,
      zF = 512,
      BF = 1024,
      JF = 2048,
      SF = 16384,
      VF = 32768,
      tF = ["", "bloxdTerrainVertex", "bloxdTerrainSurface", "bloxdTerrainLight", "bloxdLiquidVertex", "bloxdLiquidSurface", "bloxdLiquidLight", "bloxdModelVertex", "bloxdModelSurface", "bloxdModelLight", "bloxdDefaultSurface", "bloxdDefaultLight", KF.l, KF.i];

    function RF(FF) {
      if (!FF) return 0;
      const cF = tF.indexOf(FF);
      if (cF <= 0) throw new Error(`"${FF}" is not a shader pack hook function`);
      return cF
    }

    function pF(FF) {
      if (0 === FF) return null;
      const cF = tF[FF];
      if (void 0 === cF) throw new Error(`${FF} is not a shader pack hook function id`);
      return cF
    }

    function fF(FF) {
      const cF = KF.c.length;
      return {
        strict: FF >= cF,
        program: KF.c[FF % cF]
      }
    }

    function MF(FF) {
      return Number(FF.strict) * KF.c.length + KF.c.indexOf(FF.program)
    }

    function eF(FF) {
      return "" === FF ? [] : FF.split(" ")
    }

    function DF(FF) {
      if (null === FF) return 0;
      if (FF === KF.l) return YF;
      if (FF === KF.i) return zF;
      throw new Error(`"${FF}" is not what bloxdSky calls`)
    }

    function LF(FF) {
      const cF = {
        variantFlags: new Uint16Array(sF),
        hooks: new Uint8Array(sF * AF),
        moduleCodes: Array(sF).fill(""),
        reads: Array(2 * sF).fill("")
      };
      for (const IF of FF) {
        const FF = MF(IF.key),
          KF = (FF, cF) => null === IF.hooks.surface || IF.reads.fragment.includes(FF) ? 0 : cF;
        cF.variantFlags[FF] = (IF.sceneDepth ? uF : 0) | (IF.movesVertices ? iF : 0) | (IF.sunShadow ? bF : 0) | (IF.airShadow ? oF : 0) | (IF.discards ? rF : 0) | KF("localPosition", GF) | KF("enchantSpeed", kF) | KF("enchantTier", QF) | DF(IF.sky) | (IF.noise ? BF : 0) | (IF.stars ? JF : 0) | (IF.texel ? SF : 0) | (IF.skyCells ? VF : 0), cF.hooks[FF * AF] = RF(IF.hooks.vertex), cF.hooks[FF * AF + 1] = RF(IF.hooks.surface), cF.hooks[FF * AF + 2] = RF(IF.hooks.light), cF.moduleCodes[FF] = IF.moduleCode, cF.reads[2 * FF] = IF.reads.vertex.join(" "), cF.reads[2 * FF + 1] = IF.reads.fragment.join(" ")
      }
      if (FF.some((FF => void 0 !== FF.retryModuleCode))) {
        const IF = Array(sF).fill("");
        for (const cF of FF) IF[MF(cF.key)] = cF.retryModuleCode ?? "";
        cF.moduleCodes.push(...IF)
      }
      return cF
    }

    function CF(FF) {
      const {
        hooks: cF,
        moduleCodes: IF,
        reads: GF
      } = FF;
      return Array.from(FF.variantFlags, ((FF, kF) => {
        const QF = kF * AF,
          tF = IF[sF + kF];
        return {
          key: fF(kF),
          hooks: {
            vertex: pF(cF[QF]),
            surface: pF(cF[QF + 1]),
            light: pF(cF[QF + 2])
          },
          moduleCode: IF[kF],
          sceneDepth: 0 !== (FF & uF),
          sunShadow: 0 !== (FF & bF),
          airShadow: 0 !== (FF & oF),
          movesVertices: 0 !== (FF & iF),
          discards: 0 !== (FF & rF),
          sky: 0 !== (FF & YF) ? KF.l : 0 !== (FF & zF) ? KF.i : null,
          noise: 0 !== (FF & BF),
          stars: 0 !== (FF & JF),
          texel: 0 !== (FF & SF),
          skyCells: 0 !== (FF & VF),
          skyCellReach: /fn bloxdCloudSignedDistance(Ahead)?\(/.test(IF[kF]),
          reads: {
            vertex: eF(GF[2 * kF]),
            fragment: eF(GF[2 * kF + 1])
          },
          ...tF ? {
            retryModuleCode: tF
          } : {}
        }
      }))
    }
  },
  39128: (FF, cF, IF) => {
    IF.d(cF, {
      C: () => iF,
      D: () => bF,
      F: () => uF,
      G: () => VF,
      K: () => BF,
      O: () => JF,
      Q: () => SF,
      e: () => sF,
      h: () => KF,
      i: () => zF,
      l: () => QF,
      o: () => tF,
      p: () => rF,
      t: () => GF,
      v: () => AF,
      z: () => oF
    });
    const KF = 3,
      sF = 0,
      AF = 1,
      uF = 2,
      iF = {
        uniform: 3,
        YQ: 4,
        special: 5,
        volume: 6,
        sampler: 7,
        entities: 8,
        entityGrids: 9
      },
      bF = 10,
      oF = {
        uniform: 11,
        cube: 12,
        sampler: 13,
        lookup: 22,
        lookupSampler: 23
      },
      rF = {
        texture: 14,
        sampler: 15
      },
      GF = 256,
      kF = "BloxdPackInputs",
      QF = "bloxdPackInputs",
      YF = [{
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
      zF = 80;

    function BF() {
      const FF = YF.map((FF => {
          let {
            name: cF,
            type: IF
          } = FF;
          return `    ${cF}: ${IF},\n`
        })).join(""),
        cF = `@group(${KF})`,
        IF = rF;
      return `struct ${kF} {\n${FF}}\n${cF} @binding(${sF}) var<uniform> ${QF}: ${kF};\n${cF} @binding(${IF.texture}) var bloxdNoiseTexture: texture_2d<f32>;\n${cF} @binding(${IF.sampler}) var bloxdNoiseSampler: sampler;\n`
    }

    function JF() {
      const FF = new Uint8Array(GF * GF * 4);
      for (let cF = 0; cF < FF.length; cF++) {
        let IF = cF ^ cF >>> 16;
        IF = Math.imul(IF, 2146121005), IF ^= IF >>> 15, IF = Math.imul(IF, 2221713035), FF[cF] = (IF ^ IF >>> 16) >>> 24
      }
      return FF
    }

    function SF(FF, cF) {
      const IF = new DataView(FF, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0, zF),
        [KF, sF, AF, uF, iF, bF] = YF;
      IF.setFloat32(KF.offset, cF.seconds, !0), IF.setUint32(sF.offset, cF.lit ? 1 : 0, !0);
      for (let oF = 0; oF < 3; oF++) IF.setInt32(AF.offset + 4 * oF, cF.renderOffset[oF], !0), IF.setFloat32(uF.offset + 4 * oF, cF.sunDirection[oF], !0), IF.setFloat32(iF.offset + 4 * oF, cF.eyePosition[oF], !0), IF.setFloat32(bF.offset + 4 * oF, cF.shadowDirection[oF], !0)
    }

    function VF(FF) {
      const cF = new Uint32Array(Math.max(1, FF.length));
      return FF.forEach(((FF, IF) => {
        let {
          id: KF,
          rotation: sF
        } = FF;
        cF[IF] = 65535 & KF | (3 & sF) << 16
      })), cF
    }
    const tF = {
      off: 0,
      strict: 1,
      allow: 2
    }
  },
  8443: (FF, cF, IF) => {
    IF.d(cF, {
      c: () => KF,
      f: () => AF,
      i: () => uF,
      l: () => sF,
      m: () => oF,
      n: () => rF,
      p: () => iF,
      t: () => bF
    });
    const KF = ["terrain", "liquid", "model", "sky"],
      sF = "bloxdSkyLight",
      AF = "bloxdSky",
      uF = "bloxdDefaultSkyLight";

    function iF() {
      const FF = [];
      for (const cF of [!1, !0])
        for (const IF of KF) FF.push({
          strict: cF,
          program: IF
        });
      return FF
    }

    function bF(FF) {
      return `${FF.strict?"strict":"allow"}.${FF.program}`
    }

    function oF(FF) {
      return !FF.hooks.vertex && !FF.hooks.surface && !FF.hooks.light
    }

    function rF(FF, cF) {
      return "off" !== cF && (null === FF || FF.some((FF => FF.key.strict === ("strict" === cF) && !oF(FF))))
    }
  },
  55869: (FF, cF, IF) => {
    IF.r(cF), IF.d(cF, {
      SHADER_PACK_INPUTS_BINDING: () => AF.e,
      SHADER_PACK_INPUTS_GROUP: () => AF.h,
      SHADER_PACK_INPUTS_SIZE: () => AF.i,
      SHADER_PACK_INPUTS_VAR: () => AF.l,
      SHADER_PACK_MODES: () => AF.o,
      SHADER_PACK_NOISE_BINDINGS: () => AF.p,
      SHADER_PACK_NOISE_SIZE: () => AF.t,
      SHADER_PACK_PROGRAMS: () => KF.c,
      SHADER_PACK_SCENE_DEPTH_BINDING: () => AF.v,
      SHADER_PACK_SKY_BINDINGS: () => AF.z,
      SHADER_PACK_SUN_SHADOW_BINDINGS: () => AF.C,
      SHADER_PACK_SUN_SHADOW_MASK_BINDING: () => AF.D,
      SHADER_PACK_TEXTURES_BINDING: () => AF.F,
      SKY_ACCESSOR: () => KF.f,
      SKY_DEFAULT_ACCESSOR: () => KF.i,
      SKY_HOOK: () => KF.l,
      encodeTextureLayers: () => AF.G,
      flattenVariants: () => sF.b,
      isVariantOff: () => KF.m,
      packRunsIn: () => KF.n,
      shaderPackInputsWgsl: () => AF.K,
      shaderPackNoiseTexels: () => AF.O,
      shaderPackVariantKeys: () => KF.p,
      variantKeyId: () => KF.t,
      writeShaderPackInputs: () => AF.Q
    });
    var KF = IF(8443),
      sF = IF(8437),
      AF = IF(39128)
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);