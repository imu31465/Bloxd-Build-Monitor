export const id = 179;
export const ids = [179];
export const modules = {
  9050: (TT, wT, NT) => {
    NT.d(wT, {
      d: () => bT,
      h: () => gT,
      i: () => XT,
      j: () => kT
    });
    var dT = NT(5391);
    const yT = 8,
      rT = 3,
      xT = 1,
      YT = 2,
      GT = 4,
      oT = 8,
      VT = 16,
      hT = 32,
      mT = 64,
      WT = 128,
      BT = 256,
      FT = 512,
      RT = 1024,
      ST = 2048,
      AT = 16384,
      DT = 32768,
      MT = ["", "bloxdTerrainVertex", "bloxdTerrainSurface", "bloxdTerrainLight", "bloxdLiquidVertex", "bloxdLiquidSurface", "bloxdLiquidLight", "bloxdModelVertex", "bloxdModelSurface", "bloxdModelLight", "bloxdDefaultSurface", "bloxdDefaultLight", dT.i, dT.g];

    function uT(TT) {
      if (!TT) return 0;
      const wT = MT.indexOf(TT);
      if (wT <= 0) throw new Error(`"${TT}" is not a shader pack hook function`);
      return wT
    }

    function fT(TT) {
      if (0 === TT) return null;
      const wT = MT[TT];
      if (void 0 === wT) throw new Error(`${TT} is not a shader pack hook function id`);
      return wT
    }

    function kT(TT) {
      const wT = dT.d.length;
      return {
        strict: TT >= wT,
        program: dT.d[TT % wT]
      }
    }

    function XT(TT) {
      return Number(TT.strict) * dT.d.length + dT.d.indexOf(TT.program)
    }

    function UT(TT) {
      return "" === TT ? [] : TT.split(" ")
    }

    function lT(TT) {
      if (null === TT) return 0;
      if (TT === dT.i) return BT;
      if (TT === dT.g) return FT;
      throw new Error(`"${TT}" is not what bloxdSky calls`)
    }

    function bT(TT) {
      const wT = {
        variantFlags: new Uint16Array(yT),
        hooks: new Uint8Array(yT * rT),
        moduleCodes: Array(yT).fill(""),
        reads: Array(2 * yT).fill("")
      };
      for (const NT of TT) {
        const TT = XT(NT.key),
          dT = (TT, wT) => null === NT.hooks.surface || NT.reads.fragment.includes(TT) ? 0 : wT;
        wT.variantFlags[TT] = (NT.sceneDepth ? xT : 0) | (NT.movesVertices ? YT : 0) | (NT.sunShadow ? GT : 0) | (NT.airShadow ? oT : 0) | (NT.discards ? VT : 0) | dT("localPosition", hT) | dT("enchantSpeed", mT) | dT("enchantTier", WT) | lT(NT.sky) | (NT.noise ? RT : 0) | (NT.stars ? ST : 0) | (NT.texel ? AT : 0) | (NT.skyCells ? DT : 0), wT.hooks[TT * rT] = uT(NT.hooks.vertex), wT.hooks[TT * rT + 1] = uT(NT.hooks.surface), wT.hooks[TT * rT + 2] = uT(NT.hooks.light), wT.moduleCodes[TT] = NT.moduleCode, wT.reads[2 * TT] = NT.reads.vertex.join(" "), wT.reads[2 * TT + 1] = NT.reads.fragment.join(" ")
      }
      if (TT.some((TT => void 0 !== TT.retryModuleCode))) {
        const NT = Array(yT).fill("");
        for (const wT of TT) NT[XT(wT.key)] = wT.retryModuleCode ?? "";
        wT.moduleCodes.push(...NT)
      }
      return wT
    }

    function gT(TT) {
      const {
        hooks: wT,
        moduleCodes: NT,
        reads: hT
      } = TT;
      return Array.from(TT.variantFlags, ((TT, mT) => {
        const WT = mT * rT,
          MT = NT[yT + mT];
        return {
          key: kT(mT),
          hooks: {
            vertex: fT(wT[WT]),
            surface: fT(wT[WT + 1]),
            light: fT(wT[WT + 2])
          },
          moduleCode: NT[mT],
          sceneDepth: 0 !== (TT & xT),
          sunShadow: 0 !== (TT & GT),
          airShadow: 0 !== (TT & oT),
          movesVertices: 0 !== (TT & YT),
          discards: 0 !== (TT & VT),
          sky: 0 !== (TT & BT) ? dT.i : 0 !== (TT & FT) ? dT.g : null,
          noise: 0 !== (TT & RT),
          stars: 0 !== (TT & ST),
          texel: 0 !== (TT & AT),
          skyCells: 0 !== (TT & DT),
          skyCellReach: /fn bloxdCloudSignedDistance(Ahead)?\(/.test(NT[mT]),
          reads: {
            vertex: UT(hT[2 * mT]),
            fragment: UT(hT[2 * mT + 1])
          },
          ...MT ? {
            retryModuleCode: MT
          } : {}
        }
      }))
    }
  },
  39932: (TT, wT, NT) => {
    NT.d(wT, {
      B: () => GT,
      D: () => xT,
      G: () => DT,
      J: () => RT,
      L: () => ST,
      M: () => AT,
      c: () => yT,
      d: () => dT,
      f: () => FT,
      i: () => WT,
      m: () => MT,
      p: () => VT,
      r: () => hT,
      v: () => rT,
      x: () => oT,
      z: () => YT
    });
    const dT = 3,
      yT = 0,
      rT = 1,
      xT = 2,
      YT = {
        uniform: 3,
        am: 4,
        special: 5,
        volume: 6,
        sampler: 7,
        entities: 8,
        entityGrids: 9
      },
      GT = 10,
      oT = {
        uniform: 11,
        cube: 12,
        sampler: 13,
        lookup: 22,
        lookupSampler: 23
      },
      VT = {
        texture: 14,
        sampler: 15
      },
      hT = 256,
      mT = "BloxdPackInputs",
      WT = "bloxdPackInputs",
      BT = [{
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
      FT = 80;

    function RT() {
      const TT = BT.map((TT => {
          let {
            name: wT,
            type: NT
          } = TT;
          return `    ${wT}: ${NT},\n`
        })).join(""),
        wT = `@group(${dT})`,
        NT = VT;
      return `struct ${mT} {\n${TT}}\n${wT} @binding(${yT}) var<uniform> ${WT}: ${mT};\n${wT} @binding(${NT.texture}) var bloxdNoiseTexture: texture_2d<f32>;\n${wT} @binding(${NT.sampler}) var bloxdNoiseSampler: sampler;\n`
    }

    function ST() {
      const TT = new Uint8Array(hT * hT * 4);
      for (let wT = 0; wT < TT.length; wT++) {
        let NT = wT ^ wT >>> 16;
        NT = Math.imul(NT, 2146121005), NT ^= NT >>> 15, NT = Math.imul(NT, 2221713035), TT[wT] = (NT ^ NT >>> 16) >>> 24
      }
      return TT
    }

    function AT(TT, wT) {
      const NT = new DataView(TT, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0, FT),
        [dT, yT, rT, xT, YT, GT] = BT;
      NT.setFloat32(dT.offset, wT.seconds, !0), NT.setUint32(yT.offset, wT.lit ? 1 : 0, !0);
      for (let oT = 0; oT < 3; oT++) NT.setInt32(rT.offset + 4 * oT, wT.renderOffset[oT], !0), NT.setFloat32(xT.offset + 4 * oT, wT.sunDirection[oT], !0), NT.setFloat32(YT.offset + 4 * oT, wT.eyePosition[oT], !0), NT.setFloat32(GT.offset + 4 * oT, wT.shadowDirection[oT], !0)
    }

    function DT(TT) {
      const wT = new Uint32Array(Math.max(1, TT.length));
      return TT.forEach(((TT, NT) => {
        let {
          id: dT,
          rotation: yT
        } = TT;
        wT[NT] = 65535 & dT | (3 & yT) << 16
      })), wT
    }
    const MT = {
      off: 0,
      strict: 1,
      allow: 2
    }
  },
  53308: (TT, wT, NT) => {
    NT.r(wT), NT.d(wT, {
      SHADER_PACK_BUILT_IN_PRESETS: () => yT.b,
      SHADER_PACK_INPUTS_BINDING: () => xT.c,
      SHADER_PACK_INPUTS_GROUP: () => xT.d,
      SHADER_PACK_INPUTS_SIZE: () => xT.f,
      SHADER_PACK_INPUTS_VAR: () => xT.i,
      SHADER_PACK_MODES: () => xT.m,
      SHADER_PACK_NOISE_BINDINGS: () => xT.p,
      SHADER_PACK_NOISE_SIZE: () => xT.r,
      SHADER_PACK_PROGRAMS: () => dT.d,
      SHADER_PACK_SCENE_DEPTH_BINDING: () => xT.v,
      SHADER_PACK_SKY_BINDINGS: () => xT.x,
      SHADER_PACK_SUN_SHADOW_BINDINGS: () => xT.z,
      SHADER_PACK_SUN_SHADOW_MASK_BINDING: () => xT.B,
      SHADER_PACK_TEXTURES_BINDING: () => xT.D,
      SKY_ACCESSOR: () => dT.f,
      SKY_DEFAULT_ACCESSOR: () => dT.g,
      SKY_HOOK: () => dT.i,
      builtInPresetId: () => yT.c,
      builtInPresetLevers: () => yT.f,
      builtInPresetRunsIn: () => yT.h,
      encodeTextureLayers: () => xT.G,
      flattenVariants: () => rT.d,
      hasPlantlessTwin: () => yT.l,
      isBuiltInPreset: () => yT.p,
      isVariantOff: () => dT.j,
      packRunsIn: () => dT.l,
      pagePackRunsIn: () => yT.r,
      shaderPackInputsWgsl: () => xT.J,
      shaderPackNoiseTexels: () => xT.L,
      shaderPackVariantKeys: () => dT.n,
      variantKeyId: () => dT.r,
      writeShaderPackInputs: () => xT.M
    });
    var dT = NT(5391),
      yT = NT(5383),
      rT = NT(9050),
      xT = NT(39932)
  }
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);