export const id = 161;
export const ids = [161];
export const modules = {
  7979: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => mF,
      f: () => IF,
      g: () => YF,
      k: () => OF
    });
    var HF = pF(7985);
    const oF = 8,
      vF = 3,
      WF = 1,
      tF = 2,
      KF = 4,
      zF = 8,
      CF = 16,
      qF = 32,
      gF = 64,
      iF = 128,
      lF = 256,
      sF = 512,
      ZF = 1024,
      yF = 2048,
      JF = 16384,
      RF = 32768,
      DF = ["", "bloxdTerrainVertex", "bloxdTerrainSurface", "bloxdTerrainLight", "bloxdLiquidVertex", "bloxdLiquidSurface", "bloxdLiquidLight", "bloxdModelVertex", "bloxdModelSurface", "bloxdModelLight", "bloxdDefaultSurface", "bloxdDefaultLight", HF.j, HF.g];

    function hF(FF) {
      if (!FF) return 0;
      const jF = DF.indexOf(FF);
      if (jF <= 0) throw new Error(`"${FF}" is not a shader pack hook function`);
      return jF
    }

    function bF(FF) {
      if (0 === FF) return null;
      const jF = DF[FF];
      if (void 0 === jF) throw new Error(`${FF} is not a shader pack hook function id`);
      return jF
    }

    function OF(FF) {
      const jF = HF.d.length;
      return {
        strict: FF >= jF,
        program: HF.d[FF % jF]
      }
    }

    function YF(FF) {
      return Number(FF.strict) * HF.d.length + HF.d.indexOf(FF.program)
    }

    function XF(FF) {
      return "" === FF ? [] : FF.split(" ")
    }

    function QF(FF) {
      if (null === FF) return 0;
      if (FF === HF.j) return lF;
      if (FF === HF.g) return sF;
      throw new Error(`"${FF}" is not what bloxdSky calls`)
    }

    function mF(FF) {
      const jF = {
        variantFlags: new Uint16Array(oF),
        hooks: new Uint8Array(oF * vF),
        moduleCodes: Array(oF).fill(""),
        reads: Array(2 * oF).fill("")
      };
      for (const pF of FF) {
        const FF = YF(pF.key),
          HF = (FF, jF) => null === pF.hooks.surface || pF.reads.fragment.includes(FF) ? 0 : jF;
        jF.variantFlags[FF] = (pF.sceneDepth ? WF : 0) | (pF.movesVertices ? tF : 0) | (pF.sunShadow ? KF : 0) | (pF.airShadow ? zF : 0) | (pF.discards ? CF : 0) | HF("localPosition", qF) | HF("enchantSpeed", gF) | HF("enchantTier", iF) | QF(pF.sky) | (pF.noise ? ZF : 0) | (pF.stars ? yF : 0) | (pF.texel ? JF : 0) | (pF.skyCells ? RF : 0), jF.hooks[FF * vF] = hF(pF.hooks.vertex), jF.hooks[FF * vF + 1] = hF(pF.hooks.surface), jF.hooks[FF * vF + 2] = hF(pF.hooks.light), jF.moduleCodes[FF] = pF.moduleCode, jF.reads[2 * FF] = pF.reads.vertex.join(" "), jF.reads[2 * FF + 1] = pF.reads.fragment.join(" ")
      }
      return jF
    }

    function IF(FF) {
      const {
        hooks: jF,
        moduleCodes: pF,
        reads: oF
      } = FF;
      return Array.from(FF.variantFlags, ((FF, qF) => {
        const gF = qF * vF;
        return {
          key: OF(qF),
          hooks: {
            vertex: bF(jF[gF]),
            surface: bF(jF[gF + 1]),
            light: bF(jF[gF + 2])
          },
          moduleCode: pF[qF],
          sceneDepth: 0 !== (FF & WF),
          sunShadow: 0 !== (FF & KF),
          airShadow: 0 !== (FF & zF),
          movesVertices: 0 !== (FF & tF),
          discards: 0 !== (FF & CF),
          sky: 0 !== (FF & lF) ? HF.j : 0 !== (FF & sF) ? HF.g : null,
          noise: 0 !== (FF & ZF),
          stars: 0 !== (FF & yF),
          texel: 0 !== (FF & JF),
          skyCells: 0 !== (FF & RF),
          skyCellReach: /fn bloxdCloudSignedDistance(Ahead)?\(/.test(pF[qF]),
          reads: {
            vertex: XF(oF[2 * qF]),
            fragment: XF(oF[2 * qF + 1])
          }
        }
      }))
    }
  },
  38628: (FF, jF, pF) => {
    pF.d(jF, {
      A: () => WF,
      B: () => RF,
      D: () => ZF,
      F: () => yF,
      H: () => JF,
      c: () => oF,
      e: () => HF,
      f: () => sF,
      i: () => iF,
      l: () => DF,
      m: () => CF,
      p: () => qF,
      q: () => vF,
      t: () => zF,
      v: () => tF,
      x: () => KF
    });
    const HF = 3,
      oF = 0,
      vF = 1,
      WF = 2,
      tF = {
        uniform: 3,
        Fi: 4,
        special: 5,
        volume: 6,
        sampler: 7,
        entities: 8,
        entityGrids: 9
      },
      KF = 10,
      zF = {
        uniform: 11,
        cube: 12,
        sampler: 13,
        lookup: 22,
        lookupSampler: 23
      },
      CF = {
        texture: 14,
        sampler: 15
      },
      qF = 256,
      gF = "BloxdPackInputs",
      iF = "bloxdPackInputs",
      lF = [{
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
      sF = 80;

    function ZF() {
      const FF = lF.map((FF => {
          let {
            name: jF,
            type: pF
          } = FF;
          return `    ${jF}: ${pF},\n`
        })).join(""),
        jF = `@group(${HF})`,
        pF = CF;
      return `struct ${gF} {\n${FF}}\n${jF} @binding(${oF}) var<uniform> ${iF}: ${gF};\n${jF} @binding(${pF.texture}) var bloxdNoiseTexture: texture_2d<f32>;\n${jF} @binding(${pF.sampler}) var bloxdNoiseSampler: sampler;\n`
    }

    function yF() {
      const FF = new Uint8Array(qF * qF * 4);
      for (let jF = 0; jF < FF.length; jF++) {
        let pF = jF ^ jF >>> 16;
        pF = Math.imul(pF, 2146121005), pF ^= pF >>> 15, pF = Math.imul(pF, 2221713035), FF[jF] = (pF ^ pF >>> 16) >>> 24
      }
      return FF
    }

    function JF(FF, jF) {
      const pF = new DataView(FF, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0, sF),
        [HF, oF, vF, WF, tF, KF] = lF;
      pF.setFloat32(HF.offset, jF.seconds, !0), pF.setUint32(oF.offset, jF.lit ? 1 : 0, !0);
      for (let zF = 0; zF < 3; zF++) pF.setInt32(vF.offset + 4 * zF, jF.renderOffset[zF], !0), pF.setFloat32(WF.offset + 4 * zF, jF.sunDirection[zF], !0), pF.setFloat32(tF.offset + 4 * zF, jF.eyePosition[zF], !0), pF.setFloat32(KF.offset + 4 * zF, jF.shadowDirection[zF], !0)
    }

    function RF(FF) {
      const jF = new Uint32Array(Math.max(1, FF.length));
      return FF.forEach(((FF, pF) => {
        let {
          id: HF,
          rotation: oF
        } = FF;
        jF[pF] = 65535 & HF | (3 & oF) << 16
      })), jF
    }
    const DF = {
      off: 0,
      strict: 1,
      allow: 2
    }
  },
  7985: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => HF,
      e: () => vF,
      g: () => WF,
      j: () => oF,
      l: () => zF,
      m: () => CF,
      n: () => tF,
      q: () => KF
    });
    const HF = ["terrain", "liquid", "model", "sky"],
      oF = "bloxdSkyLight",
      vF = "bloxdSky",
      WF = "bloxdDefaultSkyLight";

    function tF() {
      const FF = [];
      for (const jF of [!1, !0])
        for (const pF of HF) FF.push({
          strict: jF,
          program: pF
        });
      return FF
    }

    function KF(FF) {
      return `${FF.strict?"strict":"allow"}.${FF.program}`
    }

    function zF(FF) {
      return !FF.hooks.vertex && !FF.hooks.surface && !FF.hooks.light
    }

    function CF(FF, jF) {
      return "off" !== jF && (null === FF || FF.some((FF => FF.key.strict === ("strict" === jF) && !zF(FF))))
    }
  },
  54642: (FF, jF, pF) => {
    pF.r(jF), pF.d(jF, {
      SHADER_PACK_INPUTS_BINDING: () => vF.c,
      SHADER_PACK_INPUTS_GROUP: () => vF.e,
      SHADER_PACK_INPUTS_SIZE: () => vF.f,
      SHADER_PACK_INPUTS_VAR: () => vF.i,
      SHADER_PACK_MODES: () => vF.l,
      SHADER_PACK_NOISE_BINDINGS: () => vF.m,
      SHADER_PACK_NOISE_SIZE: () => vF.p,
      SHADER_PACK_PROGRAMS: () => HF.d,
      SHADER_PACK_SCENE_DEPTH_BINDING: () => vF.q,
      SHADER_PACK_SKY_BINDINGS: () => vF.t,
      SHADER_PACK_SUN_SHADOW_BINDINGS: () => vF.v,
      SHADER_PACK_SUN_SHADOW_MASK_BINDING: () => vF.x,
      SHADER_PACK_TEXTURES_BINDING: () => vF.A,
      SKY_ACCESSOR: () => HF.e,
      SKY_DEFAULT_ACCESSOR: () => HF.g,
      SKY_HOOK: () => HF.j,
      encodeTextureLayers: () => vF.B,
      flattenVariants: () => oF.b,
      isVariantOff: () => HF.l,
      packRunsIn: () => HF.m,
      shaderPackInputsWgsl: () => vF.D,
      shaderPackNoiseTexels: () => vF.F,
      shaderPackVariantKeys: () => HF.n,
      variantKeyId: () => HF.q,
      writeShaderPackInputs: () => vF.H
    });
    var HF = pF(7985),
      oF = pF(7979),
      vF = pF(38628)
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);