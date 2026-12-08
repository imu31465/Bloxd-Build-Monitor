export const id = 167;
export const ids = [167];
export const modules = {
  8736: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => iP,
      f: () => WP,
      h: () => hP,
      j: () => TP
    });
    var AP = RP(8741);
    const fP = 8,
      sP = 3,
      SP = 1,
      GP = 2,
      lP = 4,
      wP = 8,
      IP = 16,
      gP = 32,
      jP = 64,
      vP = 128,
      yP = 256,
      zP = 512,
      pP = 1024,
      xP = 2048,
      LP = 16384,
      HP = 32768,
      ZP = ["", "bloxdTerrainVertex", "bloxdTerrainSurface", "bloxdTerrainLight", "bloxdLiquidVertex", "bloxdLiquidSurface", "bloxdLiquidLight", "bloxdModelVertex", "bloxdModelSurface", "bloxdModelLight", "bloxdDefaultSurface", "bloxdDefaultLight", AP.l, AP.i];

    function nP(PP) {
      if (!PP) return 0;
      const JP = ZP.indexOf(PP);
      if (JP <= 0) throw new Error(`"${PP}" is not a shader pack hook function`);
      return JP
    }

    function DP(PP) {
      if (0 === PP) return null;
      const JP = ZP[PP];
      if (void 0 === JP) throw new Error(`${PP} is not a shader pack hook function id`);
      return JP
    }

    function TP(PP) {
      const JP = AP.c.length;
      return {
        strict: PP >= JP,
        program: AP.c[PP % JP]
      }
    }

    function hP(PP) {
      return Number(PP.strict) * AP.c.length + AP.c.indexOf(PP.program)
    }

    function aP(PP) {
      return "" === PP ? [] : PP.split(" ")
    }

    function YP(PP) {
      if (null === PP) return 0;
      if (PP === AP.l) return yP;
      if (PP === AP.i) return zP;
      throw new Error(`"${PP}" is not what bloxdSky calls`)
    }

    function iP(PP) {
      const JP = {
        variantFlags: new Uint16Array(fP),
        hooks: new Uint8Array(fP * sP),
        moduleCodes: Array(fP).fill(""),
        reads: Array(2 * fP).fill("")
      };
      for (const RP of PP) {
        const PP = hP(RP.key),
          AP = (PP, JP) => null === RP.hooks.surface || RP.reads.fragment.includes(PP) ? 0 : JP;
        JP.variantFlags[PP] = (RP.sceneDepth ? SP : 0) | (RP.movesVertices ? GP : 0) | (RP.sunShadow ? lP : 0) | (RP.airShadow ? wP : 0) | (RP.discards ? IP : 0) | AP("localPosition", gP) | AP("enchantSpeed", jP) | AP("enchantTier", vP) | YP(RP.sky) | (RP.noise ? pP : 0) | (RP.stars ? xP : 0) | (RP.texel ? LP : 0) | (RP.skyCells ? HP : 0), JP.hooks[PP * sP] = nP(RP.hooks.vertex), JP.hooks[PP * sP + 1] = nP(RP.hooks.surface), JP.hooks[PP * sP + 2] = nP(RP.hooks.light), JP.moduleCodes[PP] = RP.moduleCode, JP.reads[2 * PP] = RP.reads.vertex.join(" "), JP.reads[2 * PP + 1] = RP.reads.fragment.join(" ")
      }
      if (PP.some((PP => void 0 !== PP.retryModuleCode))) {
        const RP = Array(fP).fill("");
        for (const JP of PP) RP[hP(JP.key)] = JP.retryModuleCode ?? "";
        JP.moduleCodes.push(...RP)
      }
      return JP
    }

    function WP(PP) {
      const {
        hooks: JP,
        moduleCodes: RP,
        reads: gP
      } = PP;
      return Array.from(PP.variantFlags, ((PP, jP) => {
        const vP = jP * sP,
          ZP = RP[fP + jP];
        return {
          key: TP(jP),
          hooks: {
            vertex: DP(JP[vP]),
            surface: DP(JP[vP + 1]),
            light: DP(JP[vP + 2])
          },
          moduleCode: RP[jP],
          sceneDepth: 0 !== (PP & SP),
          sunShadow: 0 !== (PP & lP),
          airShadow: 0 !== (PP & wP),
          movesVertices: 0 !== (PP & GP),
          discards: 0 !== (PP & IP),
          sky: 0 !== (PP & yP) ? AP.l : 0 !== (PP & zP) ? AP.i : null,
          noise: 0 !== (PP & pP),
          stars: 0 !== (PP & xP),
          texel: 0 !== (PP & LP),
          skyCells: 0 !== (PP & HP),
          skyCellReach: /fn bloxdCloudSignedDistance(Ahead)?\(/.test(RP[jP]),
          reads: {
            vertex: aP(gP[2 * jP]),
            fragment: aP(gP[2 * jP + 1])
          },
          ...ZP ? {
            retryModuleCode: ZP
          } : {}
        }
      }))
    }
  },
  39813: (PP, JP, RP) => {
    RP.d(JP, {
      C: () => HP,
      F: () => pP,
      I: () => xP,
      J: () => LP,
      b: () => fP,
      e: () => AP,
      f: () => zP,
      g: () => vP,
      k: () => ZP,
      l: () => IP,
      n: () => gP,
      q: () => sP,
      u: () => wP,
      w: () => GP,
      x: () => lP,
      z: () => SP
    });
    const AP = 3,
      fP = 0,
      sP = 1,
      SP = 2,
      GP = {
        uniform: 3,
        uj: 4,
        special: 5,
        volume: 6,
        sampler: 7,
        entities: 8,
        entityGrids: 9
      },
      lP = 10,
      wP = {
        uniform: 11,
        cube: 12,
        sampler: 13,
        lookup: 22,
        lookupSampler: 23
      },
      IP = {
        texture: 14,
        sampler: 15
      },
      gP = 256,
      jP = "BloxdPackInputs",
      vP = "bloxdPackInputs",
      yP = [{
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
      zP = 80;

    function pP() {
      const PP = yP.map((PP => {
          let {
            name: JP,
            type: RP
          } = PP;
          return `    ${JP}: ${RP},\n`
        })).join(""),
        JP = `@group(${AP})`,
        RP = IP;
      return `struct ${jP} {\n${PP}}\n${JP} @binding(${fP}) var<uniform> ${vP}: ${jP};\n${JP} @binding(${RP.texture}) var bloxdNoiseTexture: texture_2d<f32>;\n${JP} @binding(${RP.sampler}) var bloxdNoiseSampler: sampler;\n`
    }

    function xP() {
      const PP = new Uint8Array(gP * gP * 4);
      for (let JP = 0; JP < PP.length; JP++) {
        let RP = JP ^ JP >>> 16;
        RP = Math.imul(RP, 2146121005), RP ^= RP >>> 15, RP = Math.imul(RP, 2221713035), PP[JP] = (RP ^ RP >>> 16) >>> 24
      }
      return PP
    }

    function LP(PP, JP) {
      const RP = new DataView(PP, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0, zP),
        [AP, fP, sP, SP, GP, lP] = yP;
      RP.setFloat32(AP.offset, JP.seconds, !0), RP.setUint32(fP.offset, JP.lit ? 1 : 0, !0);
      for (let wP = 0; wP < 3; wP++) RP.setInt32(sP.offset + 4 * wP, JP.renderOffset[wP], !0), RP.setFloat32(SP.offset + 4 * wP, JP.sunDirection[wP], !0), RP.setFloat32(GP.offset + 4 * wP, JP.eyePosition[wP], !0), RP.setFloat32(lP.offset + 4 * wP, JP.shadowDirection[wP], !0)
    }

    function HP(PP) {
      const JP = new Uint32Array(Math.max(1, PP.length));
      return PP.forEach(((PP, RP) => {
        let {
          id: AP,
          rotation: fP
        } = PP;
        JP[RP] = 65535 & AP | (3 & fP) << 16
      })), JP
    }
    const ZP = {
      off: 0,
      strict: 1,
      allow: 2
    }
  },
  8741: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => AP,
      e: () => sP,
      i: () => SP,
      l: () => fP,
      o: () => wP,
      s: () => IP,
      t: () => GP,
      x: () => lP
    });
    const AP = ["terrain", "liquid", "model", "sky"],
      fP = "bloxdSkyLight",
      sP = "bloxdSky",
      SP = "bloxdDefaultSkyLight";

    function GP() {
      const PP = [];
      for (const JP of [!1, !0])
        for (const RP of AP) PP.push({
          strict: JP,
          program: RP
        });
      return PP
    }

    function lP(PP) {
      return `${PP.strict?"strict":"allow"}.${PP.program}`
    }

    function wP(PP) {
      return !PP.hooks.vertex && !PP.hooks.surface && !PP.hooks.light
    }

    function IP(PP, JP) {
      return "off" !== JP && (null === PP || PP.some((PP => PP.key.strict === ("strict" === JP) && !wP(PP))))
    }
  },
  57159: (PP, JP, RP) => {
    RP.r(JP), RP.d(JP, {
      SHADER_PACK_INPUTS_BINDING: () => sP.b,
      SHADER_PACK_INPUTS_GROUP: () => sP.e,
      SHADER_PACK_INPUTS_SIZE: () => sP.f,
      SHADER_PACK_INPUTS_VAR: () => sP.g,
      SHADER_PACK_MODES: () => sP.k,
      SHADER_PACK_NOISE_BINDINGS: () => sP.l,
      SHADER_PACK_NOISE_SIZE: () => sP.n,
      SHADER_PACK_PROGRAMS: () => AP.c,
      SHADER_PACK_SCENE_DEPTH_BINDING: () => sP.q,
      SHADER_PACK_SKY_BINDINGS: () => sP.u,
      SHADER_PACK_SUN_SHADOW_BINDINGS: () => sP.w,
      SHADER_PACK_SUN_SHADOW_MASK_BINDING: () => sP.x,
      SHADER_PACK_TEXTURES_BINDING: () => sP.z,
      SKY_ACCESSOR: () => AP.e,
      SKY_DEFAULT_ACCESSOR: () => AP.i,
      SKY_HOOK: () => AP.l,
      encodeTextureLayers: () => sP.C,
      flattenVariants: () => fP.b,
      isVariantOff: () => AP.o,
      packRunsIn: () => AP.s,
      shaderPackInputsWgsl: () => sP.F,
      shaderPackNoiseTexels: () => sP.I,
      shaderPackVariantKeys: () => AP.t,
      variantKeyId: () => AP.x,
      writeShaderPackInputs: () => sP.J
    });
    var AP = RP(8741),
      fP = RP(8736),
      sP = RP(39813)
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);