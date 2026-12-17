export const id = 201;
export const ids = [201];
export const modules = {
  10077: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => jO,
      g: () => eO,
      j: () => sO,
      k: () => UO
    });
    var TO = MO(5660);
    const SO = 8,
      HO = 3,
      IO = 1,
      uO = 2,
      kO = 4,
      aO = 8,
      QO = 16,
      LO = 32,
      gO = 64,
      zO = 128,
      EO = 256,
      PO = 512,
      xO = 1024,
      XO = 2048,
      pO = 16384,
      wO = 32768,
      CO = ["", "bloxdTerrainVertex", "bloxdTerrainSurface", "bloxdTerrainLight", "bloxdLiquidVertex", "bloxdLiquidSurface", "bloxdLiquidLight", "bloxdModelVertex", "bloxdModelSurface", "bloxdModelLight", "bloxdDefaultSurface", "bloxdDefaultLight", TO.k, TO.h];

    function ZO(OO) {
      if (!OO) return 0;
      const DO = CO.indexOf(OO);
      if (DO <= 0) throw new Error(`"${OO}" is not a shader pack hook function`);
      return DO
    }

    function KO(OO) {
      if (0 === OO) return null;
      const DO = CO[OO];
      if (void 0 === DO) throw new Error(`${OO} is not a shader pack hook function id`);
      return DO
    }

    function UO(OO) {
      const DO = TO.c.length;
      return {
        strict: OO >= DO,
        program: TO.c[OO % DO]
      }
    }

    function sO(OO) {
      return Number(OO.strict) * TO.c.length + TO.c.indexOf(OO.program)
    }

    function AO(OO) {
      return "" === OO ? [] : OO.split(" ")
    }

    function RO(OO) {
      if (null === OO) return 0;
      if (OO === TO.k) return EO;
      if (OO === TO.h) return PO;
      throw new Error(`"${OO}" is not what bloxdSky calls`)
    }

    function jO(OO) {
      const DO = {
        variantFlags: new Uint16Array(SO),
        hooks: new Uint8Array(SO * HO),
        moduleCodes: Array(SO).fill(""),
        reads: Array(2 * SO).fill("")
      };
      for (const MO of OO) {
        const OO = sO(MO.key),
          TO = (OO, DO) => null === MO.hooks.surface || MO.reads.fragment.includes(OO) ? 0 : DO;
        DO.variantFlags[OO] = (MO.sceneDepth ? IO : 0) | (MO.movesVertices ? uO : 0) | (MO.sunShadow ? kO : 0) | (MO.airShadow ? aO : 0) | (MO.discards ? QO : 0) | TO("localPosition", LO) | TO("enchantSpeed", gO) | TO("enchantTier", zO) | RO(MO.sky) | (MO.noise ? xO : 0) | (MO.stars ? XO : 0) | (MO.texel ? pO : 0) | (MO.skyCells ? wO : 0), DO.hooks[OO * HO] = ZO(MO.hooks.vertex), DO.hooks[OO * HO + 1] = ZO(MO.hooks.surface), DO.hooks[OO * HO + 2] = ZO(MO.hooks.light), DO.moduleCodes[OO] = MO.moduleCode, DO.reads[2 * OO] = MO.reads.vertex.join(" "), DO.reads[2 * OO + 1] = MO.reads.fragment.join(" ")
      }
      if (OO.some((OO => void 0 !== OO.retryModuleCode))) {
        const MO = Array(SO).fill("");
        for (const DO of OO) MO[sO(DO.key)] = DO.retryModuleCode ?? "";
        DO.moduleCodes.push(...MO)
      }
      return DO
    }

    function eO(OO) {
      const {
        hooks: DO,
        moduleCodes: MO,
        reads: LO
      } = OO;
      return Array.from(OO.variantFlags, ((OO, gO) => {
        const zO = gO * HO,
          CO = MO[SO + gO];
        return {
          key: UO(gO),
          hooks: {
            vertex: KO(DO[zO]),
            surface: KO(DO[zO + 1]),
            light: KO(DO[zO + 2])
          },
          moduleCode: MO[gO],
          sceneDepth: 0 !== (OO & IO),
          sunShadow: 0 !== (OO & kO),
          airShadow: 0 !== (OO & aO),
          movesVertices: 0 !== (OO & uO),
          discards: 0 !== (OO & QO),
          sky: 0 !== (OO & EO) ? TO.k : 0 !== (OO & PO) ? TO.h : null,
          noise: 0 !== (OO & xO),
          stars: 0 !== (OO & XO),
          texel: 0 !== (OO & pO),
          skyCells: 0 !== (OO & wO),
          skyCellReach: /fn bloxdCloudSignedDistance(Ahead)?\(/.test(MO[gO]),
          reads: {
            vertex: AO(LO[2 * gO]),
            fragment: AO(LO[2 * gO + 1])
          },
          ...CO ? {
            retryModuleCode: CO
          } : {}
        }
      }))
    }
  },
  41571: (OO, DO, MO) => {
    MO.d(DO, {
      D: () => kO,
      E: () => IO,
      G: () => wO,
      H: () => xO,
      K: () => XO,
      O: () => pO,
      d: () => SO,
      e: () => TO,
      h: () => PO,
      j: () => zO,
      m: () => CO,
      o: () => QO,
      r: () => LO,
      t: () => HO,
      x: () => aO,
      z: () => uO
    });
    const TO = 3,
      SO = 0,
      HO = 1,
      IO = 2,
      uO = {
        uniform: 3,
        wg: 4,
        special: 5,
        volume: 6,
        sampler: 7,
        entities: 8,
        entityGrids: 9
      },
      kO = 10,
      aO = {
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
      LO = 256,
      gO = "BloxdPackInputs",
      zO = "bloxdPackInputs",
      EO = [{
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
      PO = 80;

    function xO() {
      const OO = EO.map((OO => {
          let {
            name: DO,
            type: MO
          } = OO;
          return `    ${DO}: ${MO},\n`
        })).join(""),
        DO = `@group(${TO})`,
        MO = QO;
      return `struct ${gO} {\n${OO}}\n${DO} @binding(${SO}) var<uniform> ${zO}: ${gO};\n${DO} @binding(${MO.texture}) var bloxdNoiseTexture: texture_2d<f32>;\n${DO} @binding(${MO.sampler}) var bloxdNoiseSampler: sampler;\n`
    }

    function XO() {
      const OO = new Uint8Array(LO * LO * 4);
      for (let DO = 0; DO < OO.length; DO++) {
        let MO = DO ^ DO >>> 16;
        MO = Math.imul(MO, 2146121005), MO ^= MO >>> 15, MO = Math.imul(MO, 2221713035), OO[DO] = (MO ^ MO >>> 16) >>> 24
      }
      return OO
    }

    function pO(OO, DO) {
      const MO = new DataView(OO, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0, PO),
        [TO, SO, HO, IO, uO, kO] = EO;
      MO.setFloat32(TO.offset, DO.seconds, !0), MO.setUint32(SO.offset, DO.lit ? 1 : 0, !0);
      for (let aO = 0; aO < 3; aO++) MO.setInt32(HO.offset + 4 * aO, DO.renderOffset[aO], !0), MO.setFloat32(IO.offset + 4 * aO, DO.sunDirection[aO], !0), MO.setFloat32(uO.offset + 4 * aO, DO.eyePosition[aO], !0), MO.setFloat32(kO.offset + 4 * aO, DO.shadowDirection[aO], !0)
    }

    function wO(OO) {
      const DO = new Uint32Array(Math.max(1, OO.length));
      return OO.forEach(((OO, MO) => {
        let {
          id: TO,
          rotation: SO
        } = OO;
        DO[MO] = 65535 & TO | (3 & SO) << 16
      })), DO
    }
    const CO = {
      off: 0,
      strict: 1,
      allow: 2
    }
  },
  55426: (OO, DO, MO) => {
    MO.r(DO), MO.d(DO, {
      SHADER_PACK_BUILT_IN_PRESETS: () => SO.c,
      SHADER_PACK_INPUTS_BINDING: () => IO.d,
      SHADER_PACK_INPUTS_GROUP: () => IO.e,
      SHADER_PACK_INPUTS_SIZE: () => IO.h,
      SHADER_PACK_INPUTS_VAR: () => IO.j,
      SHADER_PACK_MODES: () => IO.m,
      SHADER_PACK_NOISE_BINDINGS: () => IO.o,
      SHADER_PACK_NOISE_SIZE: () => IO.r,
      SHADER_PACK_PROGRAMS: () => TO.c,
      SHADER_PACK_SCENE_DEPTH_BINDING: () => IO.t,
      SHADER_PACK_SKY_BINDINGS: () => IO.x,
      SHADER_PACK_SUN_SHADOW_BINDINGS: () => IO.z,
      SHADER_PACK_SUN_SHADOW_MASK_BINDING: () => IO.D,
      SHADER_PACK_TEXTURES_BINDING: () => IO.E,
      SKY_ACCESSOR: () => TO.d,
      SKY_DEFAULT_ACCESSOR: () => TO.h,
      SKY_HOOK: () => TO.k,
      builtInPresetId: () => SO.f,
      builtInPresetLevers: () => SO.j,
      builtInPresetRunsIn: () => SO.m,
      encodeTextureLayers: () => IO.G,
      flattenVariants: () => HO.d,
      hasPlantlessTwin: () => SO.q,
      isBuiltInPreset: () => SO.t,
      isVariantOff: () => TO.m,
      packRunsIn: () => TO.o,
      pagePackRunsIn: () => SO.u,
      shaderPackInputsWgsl: () => IO.H,
      shaderPackNoiseTexels: () => IO.K,
      shaderPackVariantKeys: () => TO.p,
      variantKeyId: () => TO.r,
      writeShaderPackInputs: () => IO.O
    });
    var TO = MO(5660),
      SO = MO(5653),
      HO = MO(10077),
      IO = MO(41571)
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);