export const id = 180;
export const ids = [180];
export const modules = {
  9448: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => cY,
      g: () => hY,
      j: () => PY,
      l: () => mY
    });
    var lY = bY(5501);
    const HY = 8,
      vY = 3,
      qY = 1,
      BY = 2,
      VY = 4,
      yY = 8,
      pY = 16,
      ZY = 32,
      fY = 64,
      CY = 128,
      oY = 256,
      FY = 512,
      xY = 1024,
      KY = 2048,
      eY = 16384,
      DY = 32768,
      GY = ["", "bloxdTerrainVertex", "bloxdTerrainSurface", "bloxdTerrainLight", "bloxdLiquidVertex", "bloxdLiquidSurface", "bloxdLiquidLight", "bloxdModelVertex", "bloxdModelSurface", "bloxdModelLight", "bloxdDefaultSurface", "bloxdDefaultLight", lY.g, lY.f];

    function AY(YY) {
      if (!YY) return 0;
      const QY = GY.indexOf(YY);
      if (QY <= 0) throw new Error(`"${YY}" is not a shader pack hook function`);
      return QY
    }

    function LY(YY) {
      if (0 === YY) return null;
      const QY = GY[YY];
      if (void 0 === QY) throw new Error(`${YY} is not a shader pack hook function id`);
      return QY
    }

    function mY(YY) {
      const QY = lY.b.length;
      return {
        strict: YY >= QY,
        program: lY.b[YY % QY]
      }
    }

    function PY(YY) {
      return Number(YY.strict) * lY.b.length + lY.b.indexOf(YY.program)
    }

    function rY(YY) {
      return "" === YY ? [] : YY.split(" ")
    }

    function jY(YY) {
      if (null === YY) return 0;
      if (YY === lY.g) return oY;
      if (YY === lY.f) return FY;
      throw new Error(`"${YY}" is not what bloxdSky calls`)
    }

    function cY(YY) {
      const QY = {
        variantFlags: new Uint16Array(HY),
        hooks: new Uint8Array(HY * vY),
        moduleCodes: Array(HY).fill(""),
        reads: Array(2 * HY).fill("")
      };
      for (const bY of YY) {
        const YY = PY(bY.key),
          lY = (YY, QY) => null === bY.hooks.surface || bY.reads.fragment.includes(YY) ? 0 : QY;
        QY.variantFlags[YY] = (bY.sceneDepth ? qY : 0) | (bY.movesVertices ? BY : 0) | (bY.sunShadow ? VY : 0) | (bY.airShadow ? yY : 0) | (bY.discards ? pY : 0) | lY("localPosition", ZY) | lY("enchantSpeed", fY) | lY("enchantTier", CY) | jY(bY.sky) | (bY.noise ? xY : 0) | (bY.stars ? KY : 0) | (bY.texel ? eY : 0) | (bY.skyCells ? DY : 0), QY.hooks[YY * vY] = AY(bY.hooks.vertex), QY.hooks[YY * vY + 1] = AY(bY.hooks.surface), QY.hooks[YY * vY + 2] = AY(bY.hooks.light), QY.moduleCodes[YY] = bY.moduleCode, QY.reads[2 * YY] = bY.reads.vertex.join(" "), QY.reads[2 * YY + 1] = bY.reads.fragment.join(" ")
      }
      if (YY.some((YY => void 0 !== YY.retryModuleCode))) {
        const bY = Array(HY).fill("");
        for (const QY of YY) bY[PY(QY.key)] = QY.retryModuleCode ?? "";
        QY.moduleCodes.push(...bY)
      }
      return QY
    }

    function hY(YY) {
      const {
        hooks: QY,
        moduleCodes: bY,
        reads: ZY
      } = YY;
      return Array.from(YY.variantFlags, ((YY, fY) => {
        const CY = fY * vY,
          GY = bY[HY + fY];
        return {
          key: mY(fY),
          hooks: {
            vertex: LY(QY[CY]),
            surface: LY(QY[CY + 1]),
            light: LY(QY[CY + 2])
          },
          moduleCode: bY[fY],
          sceneDepth: 0 !== (YY & qY),
          sunShadow: 0 !== (YY & VY),
          airShadow: 0 !== (YY & yY),
          movesVertices: 0 !== (YY & BY),
          discards: 0 !== (YY & pY),
          sky: 0 !== (YY & oY) ? lY.g : 0 !== (YY & FY) ? lY.f : null,
          noise: 0 !== (YY & xY),
          stars: 0 !== (YY & KY),
          texel: 0 !== (YY & eY),
          skyCells: 0 !== (YY & DY),
          skyCellReach: /fn bloxdCloudSignedDistance(Ahead)?\(/.test(bY[fY]),
          reads: {
            vertex: rY(ZY[2 * fY]),
            fragment: rY(ZY[2 * fY + 1])
          },
          ...GY ? {
            retryModuleCode: GY
          } : {}
        }
      }))
    }
  },
  41176: (YY, QY, bY) => {
    bY.d(QY, {
      B: () => DY,
      F: () => xY,
      J: () => KY,
      L: () => eY,
      c: () => HY,
      d: () => lY,
      e: () => FY,
      i: () => CY,
      k: () => GY,
      m: () => pY,
      p: () => ZY,
      q: () => vY,
      r: () => yY,
      u: () => BY,
      w: () => VY,
      y: () => qY
    });
    const lY = 3,
      HY = 0,
      vY = 1,
      qY = 2,
      BY = {
        uniform: 3,
        Kf: 4,
        special: 5,
        volume: 6,
        sampler: 7,
        entities: 8,
        entityGrids: 9
      },
      VY = 10,
      yY = {
        uniform: 11,
        cube: 12,
        sampler: 13,
        lookup: 22,
        lookupSampler: 23
      },
      pY = {
        texture: 14,
        sampler: 15
      },
      ZY = 256,
      fY = "BloxdPackInputs",
      CY = "bloxdPackInputs",
      oY = [{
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
      FY = 80;

    function xY() {
      const YY = oY.map((YY => {
          let {
            name: QY,
            type: bY
          } = YY;
          return `    ${QY}: ${bY},\n`
        })).join(""),
        QY = `@group(${lY})`,
        bY = pY;
      return `struct ${fY} {\n${YY}}\n${QY} @binding(${HY}) var<uniform> ${CY}: ${fY};\n${QY} @binding(${bY.texture}) var bloxdNoiseTexture: texture_2d<f32>;\n${QY} @binding(${bY.sampler}) var bloxdNoiseSampler: sampler;\n`
    }

    function KY() {
      const YY = new Uint8Array(ZY * ZY * 4);
      for (let QY = 0; QY < YY.length; QY++) {
        let bY = QY ^ QY >>> 16;
        bY = Math.imul(bY, 2146121005), bY ^= bY >>> 15, bY = Math.imul(bY, 2221713035), YY[QY] = (bY ^ bY >>> 16) >>> 24
      }
      return YY
    }

    function eY(YY, QY) {
      const bY = new DataView(YY, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0, FY),
        [lY, HY, vY, qY, BY, VY] = oY;
      bY.setFloat32(lY.offset, QY.seconds, !0), bY.setUint32(HY.offset, QY.lit ? 1 : 0, !0);
      for (let yY = 0; yY < 3; yY++) bY.setInt32(vY.offset + 4 * yY, QY.renderOffset[yY], !0), bY.setFloat32(qY.offset + 4 * yY, QY.sunDirection[yY], !0), bY.setFloat32(BY.offset + 4 * yY, QY.eyePosition[yY], !0), bY.setFloat32(VY.offset + 4 * yY, QY.shadowDirection[yY], !0)
    }

    function DY(YY) {
      const QY = new Uint32Array(Math.max(1, YY.length));
      return YY.forEach(((YY, bY) => {
        let {
          id: lY,
          rotation: HY
        } = YY;
        QY[bY] = 65535 & lY | (3 & HY) << 16
      })), QY
    }
    const GY = {
      off: 0,
      strict: 1,
      allow: 2
    }
  },
  54737: (YY, QY, bY) => {
    bY.r(QY), bY.d(QY, {
      SHADER_PACK_BUILT_IN_PRESETS: () => HY.b,
      SHADER_PACK_INPUTS_BINDING: () => qY.c,
      SHADER_PACK_INPUTS_GROUP: () => qY.d,
      SHADER_PACK_INPUTS_SIZE: () => qY.e,
      SHADER_PACK_INPUTS_VAR: () => qY.i,
      SHADER_PACK_MODES: () => qY.k,
      SHADER_PACK_NOISE_BINDINGS: () => qY.m,
      SHADER_PACK_NOISE_SIZE: () => qY.p,
      SHADER_PACK_PROGRAMS: () => lY.b,
      SHADER_PACK_SCENE_DEPTH_BINDING: () => qY.q,
      SHADER_PACK_SKY_BINDINGS: () => qY.r,
      SHADER_PACK_SUN_SHADOW_BINDINGS: () => qY.u,
      SHADER_PACK_SUN_SHADOW_MASK_BINDING: () => qY.w,
      SHADER_PACK_TEXTURES_BINDING: () => qY.y,
      SKY_ACCESSOR: () => lY.d,
      SKY_DEFAULT_ACCESSOR: () => lY.f,
      SKY_HOOK: () => lY.g,
      builtInPresetId: () => HY.f,
      builtInPresetLevers: () => HY.i,
      builtInPresetRunsIn: () => HY.m,
      encodeTextureLayers: () => qY.B,
      flattenVariants: () => vY.c,
      hasPlantlessTwin: () => HY.q,
      isBuiltInPreset: () => HY.s,
      isVariantOff: () => lY.h,
      packRunsIn: () => lY.k,
      pagePackRunsIn: () => HY.v,
      shaderPackInputsWgsl: () => qY.F,
      shaderPackNoiseTexels: () => qY.J,
      shaderPackVariantKeys: () => lY.l,
      variantKeyId: () => lY.o,
      writeShaderPackInputs: () => qY.L
    });
    var lY = bY(5501),
      HY = bY(5493),
      vY = bY(9448),
      qY = bY(41176)
  }
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);