export const id = 158;
export const ids = [158];
export const modules = {
  8114: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => KV,
      g: () => rV,
      j: () => EV,
      l: () => lV
    });
    var tV = PV(8121);
    const pV = 8,
      fV = 3,
      IV = 1,
      SV = 2,
      gV = 4,
      jV = 8,
      ZV = 16,
      cV = 32,
      bV = 64,
      kV = 128,
      LV = 256,
      TV = 512,
      wV = 1024,
      nV = 2048,
      eV = 16384,
      sV = 32768,
      YV = ["", "bloxdTerrainVertex", "bloxdTerrainSurface", "bloxdTerrainLight", "bloxdLiquidVertex", "bloxdLiquidSurface", "bloxdLiquidLight", "bloxdModelVertex", "bloxdModelSurface", "bloxdModelLight", "bloxdDefaultSurface", "bloxdDefaultLight", tV.f, tV.e];

    function UV(VV) {
      if (!VV) return 0;
      const XV = YV.indexOf(VV);
      if (XV <= 0) throw new Error(`"${VV}" is not a shader pack hook function`);
      return XV
    }

    function CV(VV) {
      if (0 === VV) return null;
      const XV = YV[VV];
      if (void 0 === XV) throw new Error(`${VV} is not a shader pack hook function id`);
      return XV
    }

    function lV(VV) {
      const XV = tV.c.length;
      return {
        strict: VV >= XV,
        program: tV.c[VV % XV]
      }
    }

    function EV(VV) {
      return Number(VV.strict) * tV.c.length + tV.c.indexOf(VV.program)
    }

    function OV(VV) {
      return "" === VV ? [] : VV.split(" ")
    }

    function FV(VV) {
      if (null === VV) return 0;
      if (VV === tV.f) return LV;
      if (VV === tV.e) return TV;
      throw new Error(`"${VV}" is not what bloxdSky calls`)
    }

    function KV(VV) {
      const XV = {
        variantFlags: new Uint16Array(pV),
        hooks: new Uint8Array(pV * fV),
        moduleCodes: Array(pV).fill(""),
        reads: Array(2 * pV).fill("")
      };
      for (const PV of VV) {
        const VV = EV(PV.key),
          tV = (VV, XV) => null === PV.hooks.surface || PV.reads.fragment.includes(VV) ? 0 : XV;
        XV.variantFlags[VV] = (PV.sceneDepth ? IV : 0) | (PV.movesVertices ? SV : 0) | (PV.sunShadow ? gV : 0) | (PV.airShadow ? jV : 0) | (PV.discards ? ZV : 0) | tV("localPosition", cV) | tV("enchantSpeed", bV) | tV("enchantTier", kV) | FV(PV.sky) | (PV.noise ? wV : 0) | (PV.stars ? nV : 0) | (PV.texel ? eV : 0) | (PV.skyCells ? sV : 0), XV.hooks[VV * fV] = UV(PV.hooks.vertex), XV.hooks[VV * fV + 1] = UV(PV.hooks.surface), XV.hooks[VV * fV + 2] = UV(PV.hooks.light), XV.moduleCodes[VV] = PV.moduleCode, XV.reads[2 * VV] = PV.reads.vertex.join(" "), XV.reads[2 * VV + 1] = PV.reads.fragment.join(" ")
      }
      return XV
    }

    function rV(VV) {
      const {
        hooks: XV,
        moduleCodes: PV,
        reads: pV
      } = VV;
      return Array.from(VV.variantFlags, ((VV, cV) => {
        const bV = cV * fV;
        return {
          key: lV(cV),
          hooks: {
            vertex: CV(XV[bV]),
            surface: CV(XV[bV + 1]),
            light: CV(XV[bV + 2])
          },
          moduleCode: PV[cV],
          sceneDepth: 0 !== (VV & IV),
          sunShadow: 0 !== (VV & gV),
          airShadow: 0 !== (VV & jV),
          movesVertices: 0 !== (VV & SV),
          discards: 0 !== (VV & ZV),
          sky: 0 !== (VV & LV) ? tV.f : 0 !== (VV & TV) ? tV.e : null,
          noise: 0 !== (VV & wV),
          stars: 0 !== (VV & nV),
          texel: 0 !== (VV & eV),
          skyCells: 0 !== (VV & sV),
          skyCellReach: /fn bloxdCloudSignedDistance(Ahead)?\(/.test(PV[cV]),
          reads: {
            vertex: OV(pV[2 * cV]),
            fragment: OV(pV[2 * cV + 1])
          }
        }
      }))
    }
  },
  39081: (VV, XV, PV) => {
    PV.d(XV, {
      C: () => IV,
      F: () => sV,
      I: () => wV,
      M: () => nV,
      P: () => eV,
      d: () => pV,
      g: () => tV,
      h: () => TV,
      j: () => kV,
      l: () => YV,
      n: () => ZV,
      q: () => cV,
      r: () => fV,
      u: () => jV,
      v: () => SV,
      z: () => gV
    });
    const tV = 3,
      pV = 0,
      fV = 1,
      IV = 2,
      SV = {
        uniform: 3,
        Hb: 4,
        special: 5,
        volume: 6,
        sampler: 7,
        entities: 8,
        entityGrids: 9
      },
      gV = 10,
      jV = {
        uniform: 11,
        cube: 12,
        sampler: 13,
        lookup: 22,
        lookupSampler: 23
      },
      ZV = {
        texture: 14,
        sampler: 15
      },
      cV = 256,
      bV = "BloxdPackInputs",
      kV = "bloxdPackInputs",
      LV = [{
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
      TV = 80;

    function wV() {
      const VV = LV.map((VV => {
          let {
            name: XV,
            type: PV
          } = VV;
          return `    ${XV}: ${PV},\n`
        })).join(""),
        XV = `@group(${tV})`,
        PV = ZV;
      return `struct ${bV} {\n${VV}}\n${XV} @binding(${pV}) var<uniform> ${kV}: ${bV};\n${XV} @binding(${PV.texture}) var bloxdNoiseTexture: texture_2d<f32>;\n${XV} @binding(${PV.sampler}) var bloxdNoiseSampler: sampler;\n`
    }

    function nV() {
      const VV = new Uint8Array(cV * cV * 4);
      for (let XV = 0; XV < VV.length; XV++) {
        let PV = XV ^ XV >>> 16;
        PV = Math.imul(PV, 2146121005), PV ^= PV >>> 15, PV = Math.imul(PV, 2221713035), VV[XV] = (PV ^ PV >>> 16) >>> 24
      }
      return VV
    }

    function eV(VV, XV) {
      const PV = new DataView(VV, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0, TV),
        [tV, pV, fV, IV, SV, gV] = LV;
      PV.setFloat32(tV.offset, XV.seconds, !0), PV.setUint32(pV.offset, XV.lit ? 1 : 0, !0);
      for (let jV = 0; jV < 3; jV++) PV.setInt32(fV.offset + 4 * jV, XV.renderOffset[jV], !0), PV.setFloat32(IV.offset + 4 * jV, XV.sunDirection[jV], !0), PV.setFloat32(SV.offset + 4 * jV, XV.eyePosition[jV], !0), PV.setFloat32(gV.offset + 4 * jV, XV.shadowDirection[jV], !0)
    }

    function sV(VV) {
      const XV = new Uint32Array(Math.max(1, VV.length));
      return VV.forEach(((VV, PV) => {
        let {
          id: tV,
          rotation: pV
        } = VV;
        XV[PV] = 65535 & tV | (3 & pV) << 16
      })), XV
    }
    const YV = {
      off: 0,
      strict: 1,
      allow: 2
    }
  },
  8121: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => tV,
      d: () => fV,
      e: () => IV,
      f: () => pV,
      j: () => jV,
      m: () => ZV,
      o: () => SV,
      r: () => gV
    });
    const tV = ["terrain", "liquid", "model", "sky"],
      pV = "bloxdSkyLight",
      fV = "bloxdSky",
      IV = "bloxdDefaultSkyLight";

    function SV() {
      const VV = [];
      for (const XV of [!1, !0])
        for (const PV of tV) VV.push({
          strict: XV,
          program: PV
        });
      return VV
    }

    function gV(VV) {
      return `${VV.strict?"strict":"allow"}.${VV.program}`
    }

    function jV(VV) {
      return !VV.hooks.vertex && !VV.hooks.surface && !VV.hooks.light
    }

    function ZV(VV, XV) {
      return "off" !== XV && (null === VV || VV.some((VV => VV.key.strict === ("strict" === XV) && !jV(VV))))
    }
  },
  55055: (VV, XV, PV) => {
    PV.r(XV), PV.d(XV, {
      SHADER_PACK_INPUTS_BINDING: () => fV.d,
      SHADER_PACK_INPUTS_GROUP: () => fV.g,
      SHADER_PACK_INPUTS_SIZE: () => fV.h,
      SHADER_PACK_INPUTS_VAR: () => fV.j,
      SHADER_PACK_MODES: () => fV.l,
      SHADER_PACK_NOISE_BINDINGS: () => fV.n,
      SHADER_PACK_NOISE_SIZE: () => fV.q,
      SHADER_PACK_PROGRAMS: () => tV.c,
      SHADER_PACK_SCENE_DEPTH_BINDING: () => fV.r,
      SHADER_PACK_SKY_BINDINGS: () => fV.u,
      SHADER_PACK_SUN_SHADOW_BINDINGS: () => fV.v,
      SHADER_PACK_SUN_SHADOW_MASK_BINDING: () => fV.z,
      SHADER_PACK_TEXTURES_BINDING: () => fV.C,
      SKY_ACCESSOR: () => tV.d,
      SKY_DEFAULT_ACCESSOR: () => tV.e,
      SKY_HOOK: () => tV.f,
      encodeTextureLayers: () => fV.F,
      flattenVariants: () => pV.c,
      isVariantOff: () => tV.j,
      packRunsIn: () => tV.m,
      shaderPackInputsWgsl: () => fV.I,
      shaderPackNoiseTexels: () => fV.M,
      shaderPackVariantKeys: () => tV.o,
      variantKeyId: () => tV.r,
      writeShaderPackInputs: () => fV.P
    });
    var tV = PV(8121),
      pV = PV(8114),
      fV = PV(39081)
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);