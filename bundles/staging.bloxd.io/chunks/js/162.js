export const id = 162;
export const ids = [162];
export const modules = {
  7704: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      e: () => IJ,
      f: () => wJ,
      h: () => qJ,
      j: () => pJ
    });
    var eJ = cJ(7710);
    const sJ = 6,
      nJ = 3,
      WJ = 1,
      PJ = 2,
      xJ = 4,
      FJ = 8,
      iJ = 16,
      hJ = 32,
      SJ = 64,
      RJ = 128,
      CJ = ["", "bloxdTerrainVertex", "bloxdTerrainSurface", "bloxdTerrainLight", "bloxdLiquidVertex", "bloxdLiquidSurface", "bloxdLiquidLight", "bloxdModelVertex", "bloxdModelSurface", "bloxdModelLight", "bloxdDefaultSurface", "bloxdDefaultLight"];

    function tJ(JJ) {
      if (!JJ) return 0;
      const ZJ = CJ.indexOf(JJ);
      if (ZJ <= 0) throw new Error(`"${JJ}" is not a shader pack hook function`);
      return ZJ
    }

    function gJ(JJ) {
      if (0 === JJ) return null;
      const ZJ = CJ[JJ];
      if (void 0 === ZJ) throw new Error(`${JJ} is not a shader pack hook function id`);
      return ZJ
    }

    function pJ(JJ) {
      const ZJ = eJ.b.length;
      return {
        strict: JJ >= ZJ,
        program: eJ.b[JJ % ZJ]
      }
    }

    function qJ(JJ) {
      return Number(JJ.strict) * eJ.b.length + eJ.b.indexOf(JJ.program)
    }

    function jJ(JJ) {
      return "" === JJ ? [] : JJ.split(" ")
    }

    function IJ(JJ) {
      const ZJ = {
        variantFlags: new Uint8Array(sJ),
        hooks: new Uint8Array(sJ * nJ),
        moduleCodes: Array(sJ).fill(""),
        reads: Array(2 * sJ).fill("")
      };
      for (const cJ of JJ) {
        const JJ = qJ(cJ.key),
          eJ = (JJ, ZJ) => null === cJ.hooks.surface || cJ.reads.fragment.includes(JJ) ? 0 : ZJ;
        ZJ.variantFlags[JJ] = (cJ.sceneDepth ? WJ : 0) | (cJ.movesVertices ? PJ : 0) | (cJ.sunShadow ? xJ : 0) | (cJ.airShadow ? FJ : 0) | (cJ.discards ? iJ : 0) | eJ("localPosition", hJ) | eJ("enchantSpeed", SJ) | eJ("enchantTier", RJ), ZJ.hooks[JJ * nJ] = tJ(cJ.hooks.vertex), ZJ.hooks[JJ * nJ + 1] = tJ(cJ.hooks.surface), ZJ.hooks[JJ * nJ + 2] = tJ(cJ.hooks.light), ZJ.moduleCodes[JJ] = cJ.moduleCode, ZJ.reads[2 * JJ] = cJ.reads.vertex.join(" "), ZJ.reads[2 * JJ + 1] = cJ.reads.fragment.join(" ")
      }
      return ZJ
    }

    function wJ(JJ) {
      const {
        hooks: ZJ,
        moduleCodes: cJ,
        reads: eJ
      } = JJ;
      return Array.from(JJ.variantFlags, ((JJ, sJ) => {
        const hJ = sJ * nJ;
        return {
          key: pJ(sJ),
          hooks: {
            vertex: gJ(ZJ[hJ]),
            surface: gJ(ZJ[hJ + 1]),
            light: gJ(ZJ[hJ + 2])
          },
          moduleCode: cJ[sJ],
          sceneDepth: 0 !== (JJ & WJ),
          sunShadow: 0 !== (JJ & xJ),
          airShadow: 0 !== (JJ & FJ),
          movesVertices: 0 !== (JJ & PJ),
          discards: 0 !== (JJ & iJ),
          reads: {
            vertex: jJ(eJ[2 * sJ]),
            fragment: jJ(eJ[2 * sJ + 1])
          }
        }
      }))
    }
  },
  42783: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      C: () => RJ,
      F: () => CJ,
      d: () => sJ,
      e: () => eJ,
      i: () => SJ,
      j: () => iJ,
      k: () => gJ,
      n: () => nJ,
      r: () => PJ,
      t: () => xJ,
      x: () => WJ,
      z: () => tJ
    });
    const eJ = 3,
      sJ = 0,
      nJ = 1,
      WJ = 2,
      PJ = {
        uniform: 3,
        tR: 4,
        special: 5,
        volume: 6,
        sampler: 7,
        entities: 8,
        entityGrids: 9
      },
      xJ = 10,
      FJ = "BloxdPackInputs",
      iJ = "bloxdPackInputs",
      hJ = [{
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
      SJ = 80;

    function RJ() {
      const JJ = hJ.map((JJ => {
        let {
          name: ZJ,
          type: cJ
        } = JJ;
        return `    ${ZJ}: ${cJ},\n`
      })).join("");
      return `struct ${FJ} {\n${JJ}}\n@group(${eJ}) @binding(${sJ}) var<uniform> ${iJ}: ${FJ};\n`
    }

    function CJ(JJ, ZJ) {
      const cJ = new DataView(JJ, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0, SJ),
        [eJ, sJ, nJ, WJ, PJ, xJ] = hJ;
      cJ.setFloat32(eJ.offset, ZJ.seconds, !0), cJ.setUint32(sJ.offset, ZJ.lit ? 1 : 0, !0);
      for (let FJ = 0; FJ < 3; FJ++) cJ.setInt32(nJ.offset + 4 * FJ, ZJ.renderOffset[FJ], !0), cJ.setFloat32(WJ.offset + 4 * FJ, ZJ.NJJ[FJ], !0), cJ.setFloat32(PJ.offset + 4 * FJ, ZJ.eyePosition[FJ], !0), cJ.setFloat32(xJ.offset + 4 * FJ, ZJ.shadowDirection[FJ], !0)
    }

    function tJ(JJ) {
      const ZJ = new Uint32Array(Math.max(1, JJ.length));
      return JJ.forEach(((JJ, cJ) => {
        let {
          id: eJ,
          rotation: sJ
        } = JJ;
        ZJ[cJ] = 65535 & eJ | (3 & sJ) << 16
      })), ZJ
    }
    const gJ = {
      off: 0,
      strict: 1,
      allow: 2
    }
  },
  7710: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      b: () => eJ,
      c: () => WJ,
      d: () => PJ,
      e: () => sJ,
      h: () => nJ
    });
    const eJ = ["terrain", "liquid", "model"];

    function sJ() {
      const JJ = [];
      for (const ZJ of [!1, !0])
        for (const cJ of eJ) JJ.push({
          strict: ZJ,
          program: cJ
        });
      return JJ
    }

    function nJ(JJ) {
      return `${JJ.strict?"strict":"allow"}.${JJ.program}`
    }

    function WJ(JJ) {
      return !JJ.hooks.vertex && !JJ.hooks.surface && !JJ.hooks.light
    }

    function PJ(JJ, ZJ) {
      return "off" !== ZJ && (null === JJ || JJ.some((JJ => JJ.key.strict === ("strict" === ZJ) && !WJ(JJ))))
    }
  },
  45415: (JJ, ZJ, cJ) => {
    cJ.r(ZJ), cJ.d(ZJ, {
      SHADER_PACK_INPUTS_BINDING: () => nJ.d,
      SHADER_PACK_INPUTS_GROUP: () => nJ.e,
      SHADER_PACK_INPUTS_SIZE: () => nJ.i,
      SHADER_PACK_INPUTS_VAR: () => nJ.j,
      SHADER_PACK_MODES: () => nJ.k,
      SHADER_PACK_PROGRAMS: () => eJ.b,
      SHADER_PACK_SCENE_DEPTH_BINDING: () => nJ.n,
      SHADER_PACK_SUN_SHADOW_BINDINGS: () => nJ.r,
      SHADER_PACK_SUN_SHADOW_MASK_BINDING: () => nJ.t,
      SHADER_PACK_TEXTURES_BINDING: () => nJ.x,
      encodeTextureLayers: () => nJ.z,
      flattenVariants: () => sJ.e,
      isVariantOff: () => eJ.c,
      packRunsIn: () => eJ.d,
      shaderPackInputsWgsl: () => nJ.C,
      shaderPackVariantKeys: () => eJ.e,
      variantKeyId: () => eJ.h,
      writeShaderPackInputs: () => nJ.F
    });
    var eJ = cJ(7710),
      sJ = cJ(7704),
      nJ = cJ(42783)
  }
};
Object.freeze(modules);
for (const JJ in modules) Object.freeze(modules[JJ]);