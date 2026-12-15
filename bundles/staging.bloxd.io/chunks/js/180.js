export const id = 180;
export const ids = [180];
export const modules = {
  9182: (OO, yO, EO) => {
    EO.d(yO, {
      e: () => JO,
      i: () => pO,
      j: () => GO,
      k: () => fO
    });
    var kO = EO(5377);
    const LO = 8,
      zO = 3,
      nO = 1,
      dO = 2,
      BO = 4,
      HO = 8,
      QO = 16,
      hO = 32,
      VO = 64,
      tO = 128,
      gO = 256,
      wO = 512,
      bO = 1024,
      DO = 2048,
      UO = 16384,
      RO = 32768,
      KO = ["", "bloxdTerrainVertex", "bloxdTerrainSurface", "bloxdTerrainLight", "bloxdLiquidVertex", "bloxdLiquidSurface", "bloxdLiquidLight", "bloxdModelVertex", "bloxdModelSurface", "bloxdModelLight", "bloxdDefaultSurface", "bloxdDefaultLight", kO.f, kO.e];

    function cO(OO) {
      if (!OO) return 0;
      const yO = KO.indexOf(OO);
      if (yO <= 0) throw new Error(`"${OO}" is not a shader pack hook function`);
      return yO
    }

    function FO(OO) {
      if (0 === OO) return null;
      const yO = KO[OO];
      if (void 0 === yO) throw new Error(`${OO} is not a shader pack hook function id`);
      return yO
    }

    function fO(OO) {
      const yO = kO.b.length;
      return {
        strict: OO >= yO,
        program: kO.b[OO % yO]
      }
    }

    function GO(OO) {
      return Number(OO.strict) * kO.b.length + kO.b.indexOf(OO.program)
    }

    function ZO(OO) {
      return "" === OO ? [] : OO.split(" ")
    }

    function vO(OO) {
      if (null === OO) return 0;
      if (OO === kO.f) return gO;
      if (OO === kO.e) return wO;
      throw new Error(`"${OO}" is not what bloxdSky calls`)
    }

    function JO(OO) {
      const yO = {
        variantFlags: new Uint16Array(LO),
        hooks: new Uint8Array(LO * zO),
        moduleCodes: Array(LO).fill(""),
        reads: Array(2 * LO).fill("")
      };
      for (const EO of OO) {
        const OO = GO(EO.key),
          kO = (OO, yO) => null === EO.hooks.surface || EO.reads.fragment.includes(OO) ? 0 : yO;
        yO.variantFlags[OO] = (EO.sceneDepth ? nO : 0) | (EO.movesVertices ? dO : 0) | (EO.sunShadow ? BO : 0) | (EO.airShadow ? HO : 0) | (EO.discards ? QO : 0) | kO("localPosition", hO) | kO("enchantSpeed", VO) | kO("enchantTier", tO) | vO(EO.sky) | (EO.noise ? bO : 0) | (EO.stars ? DO : 0) | (EO.texel ? UO : 0) | (EO.skyCells ? RO : 0), yO.hooks[OO * zO] = cO(EO.hooks.vertex), yO.hooks[OO * zO + 1] = cO(EO.hooks.surface), yO.hooks[OO * zO + 2] = cO(EO.hooks.light), yO.moduleCodes[OO] = EO.moduleCode, yO.reads[2 * OO] = EO.reads.vertex.join(" "), yO.reads[2 * OO + 1] = EO.reads.fragment.join(" ")
      }
      if (OO.some((OO => void 0 !== OO.retryModuleCode))) {
        const EO = Array(LO).fill("");
        for (const yO of OO) EO[GO(yO.key)] = yO.retryModuleCode ?? "";
        yO.moduleCodes.push(...EO)
      }
      return yO
    }

    function pO(OO) {
      const {
        hooks: yO,
        moduleCodes: EO,
        reads: hO
      } = OO;
      return Array.from(OO.variantFlags, ((OO, VO) => {
        const tO = VO * zO,
          KO = EO[LO + VO];
        return {
          key: fO(VO),
          hooks: {
            vertex: FO(yO[tO]),
            surface: FO(yO[tO + 1]),
            light: FO(yO[tO + 2])
          },
          moduleCode: EO[VO],
          sceneDepth: 0 !== (OO & nO),
          sunShadow: 0 !== (OO & BO),
          airShadow: 0 !== (OO & HO),
          movesVertices: 0 !== (OO & dO),
          discards: 0 !== (OO & QO),
          sky: 0 !== (OO & gO) ? kO.f : 0 !== (OO & wO) ? kO.e : null,
          noise: 0 !== (OO & bO),
          stars: 0 !== (OO & DO),
          texel: 0 !== (OO & UO),
          skyCells: 0 !== (OO & RO),
          skyCellReach: /fn bloxdCloudSignedDistance(Ahead)?\(/.test(EO[VO]),
          reads: {
            vertex: ZO(hO[2 * VO]),
            fragment: ZO(hO[2 * VO + 1])
          },
          ...KO ? {
            retryModuleCode: KO
          } : {}
        }
      }))
    }
  },
  40843: (OO, yO, EO) => {
    EO.d(yO, {
      A: () => dO,
      D: () => BO,
      G: () => nO,
      J: () => RO,
      L: () => bO,
      O: () => DO,
      R: () => UO,
      d: () => LO,
      f: () => kO,
      g: () => wO,
      j: () => tO,
      m: () => KO,
      n: () => QO,
      p: () => hO,
      t: () => zO,
      w: () => HO
    });
    const kO = 3,
      LO = 0,
      zO = 1,
      nO = 2,
      dO = {
        uniform: 3,
        ZV: 4,
        special: 5,
        volume: 6,
        sampler: 7,
        entities: 8,
        entityGrids: 9
      },
      BO = 10,
      HO = {
        uniform: 11,
        cube: 12,
        sampler: 13,
        lookup: 22,
        lookupSampler: 23
      },
      QO = {
        texture: 14,
        sampler: 15
      },
      hO = 256,
      VO = "BloxdPackInputs",
      tO = "bloxdPackInputs",
      gO = [{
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
      wO = 80;

    function bO() {
      const OO = gO.map((OO => {
          let {
            name: yO,
            type: EO
          } = OO;
          return `    ${yO}: ${EO},\n`
        })).join(""),
        yO = `@group(${kO})`,
        EO = QO;
      return `struct ${VO} {\n${OO}}\n${yO} @binding(${LO}) var<uniform> ${tO}: ${VO};\n${yO} @binding(${EO.texture}) var bloxdNoiseTexture: texture_2d<f32>;\n${yO} @binding(${EO.sampler}) var bloxdNoiseSampler: sampler;\n`
    }

    function DO() {
      const OO = new Uint8Array(hO * hO * 4);
      for (let yO = 0; yO < OO.length; yO++) {
        let EO = yO ^ yO >>> 16;
        EO = Math.imul(EO, 2146121005), EO ^= EO >>> 15, EO = Math.imul(EO, 2221713035), OO[yO] = (EO ^ EO >>> 16) >>> 24
      }
      return OO
    }

    function UO(OO, yO) {
      const EO = new DataView(OO, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0, wO),
        [kO, LO, zO, nO, dO, BO] = gO;
      EO.setFloat32(kO.offset, yO.seconds, !0), EO.setUint32(LO.offset, yO.lit ? 1 : 0, !0);
      for (let HO = 0; HO < 3; HO++) EO.setInt32(zO.offset + 4 * HO, yO.renderOffset[HO], !0), EO.setFloat32(nO.offset + 4 * HO, yO.sunDirection[HO], !0), EO.setFloat32(dO.offset + 4 * HO, yO.eyePosition[HO], !0), EO.setFloat32(BO.offset + 4 * HO, yO.shadowDirection[HO], !0)
    }

    function RO(OO) {
      const yO = new Uint32Array(Math.max(1, OO.length));
      return OO.forEach(((OO, EO) => {
        let {
          id: kO,
          rotation: LO
        } = OO;
        yO[EO] = 65535 & kO | (3 & LO) << 16
      })), yO
    }
    const KO = {
      off: 0,
      strict: 1,
      allow: 2
    }
  },
  54364: (OO, yO, EO) => {
    EO.r(yO), EO.d(yO, {
      SHADER_PACK_BUILT_IN_PRESETS: () => LO.c,
      SHADER_PACK_INPUTS_BINDING: () => nO.d,
      SHADER_PACK_INPUTS_GROUP: () => nO.f,
      SHADER_PACK_INPUTS_SIZE: () => nO.g,
      SHADER_PACK_INPUTS_VAR: () => nO.j,
      SHADER_PACK_MODES: () => nO.m,
      SHADER_PACK_NOISE_BINDINGS: () => nO.n,
      SHADER_PACK_NOISE_SIZE: () => nO.p,
      SHADER_PACK_PROGRAMS: () => kO.b,
      SHADER_PACK_SCENE_DEPTH_BINDING: () => nO.t,
      SHADER_PACK_SKY_BINDINGS: () => nO.w,
      SHADER_PACK_SUN_SHADOW_BINDINGS: () => nO.A,
      SHADER_PACK_SUN_SHADOW_MASK_BINDING: () => nO.D,
      SHADER_PACK_TEXTURES_BINDING: () => nO.G,
      SKY_ACCESSOR: () => kO.d,
      SKY_DEFAULT_ACCESSOR: () => kO.e,
      SKY_HOOK: () => kO.f,
      builtInPresetId: () => LO.e,
      builtInPresetLevers: () => LO.f,
      builtInPresetRunsIn: () => LO.i,
      encodeTextureLayers: () => nO.J,
      flattenVariants: () => zO.e,
      hasPlantlessTwin: () => LO.k,
      isBuiltInPreset: () => LO.n,
      isVariantOff: () => kO.j,
      packRunsIn: () => kO.l,
      pagePackRunsIn: () => LO.q,
      shaderPackInputsWgsl: () => nO.L,
      shaderPackNoiseTexels: () => nO.O,
      shaderPackVariantKeys: () => kO.n,
      variantKeyId: () => kO.o,
      writeShaderPackInputs: () => nO.R
    });
    var kO = EO(5377),
      LO = EO(5370),
      zO = EO(9182),
      nO = EO(40843)
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);