export const id = 191;
export const ids = [191];
export const modules = {
  9654: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => Mw,
      f: () => mw,
      g: () => dw,
      i: () => lw
    });
    var Fw = Uw(5715);
    const Dw = 8,
      uw = 3,
      jw = 1,
      pw = 2,
      ow = 4,
      Lw = 8,
      Kw = 16,
      tw = 32,
      ew = 64,
      Qw = 128,
      hw = 256,
      Ew = 512,
      Zw = 1024,
      gw = 2048,
      Ww = 16384,
      nw = 32768,
      sw = ["", "bloxdTerrainVertex", "bloxdTerrainSurface", "bloxdTerrainLight", "bloxdLiquidVertex", "bloxdLiquidSurface", "bloxdLiquidLight", "bloxdModelVertex", "bloxdModelSurface", "bloxdModelLight", "bloxdDefaultSurface", "bloxdDefaultLight", Fw.n, Fw.j];

    function aw(ww) {
      if (!ww) return 0;
      const Pw = sw.indexOf(ww);
      if (Pw <= 0) throw new Error(`"${ww}" is not a shader pack hook function`);
      return Pw
    }

    function Aw(ww) {
      if (0 === ww) return null;
      const Pw = sw[ww];
      if (void 0 === Pw) throw new Error(`${ww} is not a shader pack hook function id`);
      return Pw
    }

    function lw(ww) {
      const Pw = Fw.b.length;
      return {
        strict: ww >= Pw,
        program: Fw.b[ww % Pw]
      }
    }

    function dw(ww) {
      return Number(ww.strict) * Fw.b.length + Fw.b.indexOf(ww.program)
    }

    function Hw(ww) {
      return "" === ww ? [] : ww.split(" ")
    }

    function qw(ww) {
      if (null === ww) return 0;
      if (ww === Fw.n) return hw;
      if (ww === Fw.j) return Ew;
      throw new Error(`"${ww}" is not what bloxdSky calls`)
    }

    function Mw(ww) {
      const Pw = {
        variantFlags: new Uint16Array(Dw),
        hooks: new Uint8Array(Dw * uw),
        moduleCodes: Array(Dw).fill(""),
        reads: Array(2 * Dw).fill("")
      };
      for (const Uw of ww) {
        const ww = dw(Uw.key),
          Fw = (ww, Pw) => null === Uw.hooks.surface || Uw.reads.fragment.includes(ww) ? 0 : Pw;
        Pw.variantFlags[ww] = (Uw.sceneDepth ? jw : 0) | (Uw.movesVertices ? pw : 0) | (Uw.sunShadow ? ow : 0) | (Uw.airShadow ? Lw : 0) | (Uw.discards ? Kw : 0) | Fw("localPosition", tw) | Fw("enchantSpeed", ew) | Fw("enchantTier", Qw) | qw(Uw.sky) | (Uw.noise ? Zw : 0) | (Uw.stars ? gw : 0) | (Uw.texel ? Ww : 0) | (Uw.skyCells ? nw : 0), Pw.hooks[ww * uw] = aw(Uw.hooks.vertex), Pw.hooks[ww * uw + 1] = aw(Uw.hooks.surface), Pw.hooks[ww * uw + 2] = aw(Uw.hooks.light), Pw.moduleCodes[ww] = Uw.moduleCode, Pw.reads[2 * ww] = Uw.reads.vertex.join(" "), Pw.reads[2 * ww + 1] = Uw.reads.fragment.join(" ")
      }
      if (ww.some((ww => void 0 !== ww.retryModuleCode))) {
        const Uw = Array(Dw).fill("");
        for (const Pw of ww) Uw[dw(Pw.key)] = Pw.retryModuleCode ?? "";
        Pw.moduleCodes.push(...Uw)
      }
      return Pw
    }

    function mw(ww) {
      const {
        hooks: Pw,
        moduleCodes: Uw,
        reads: tw
      } = ww;
      return Array.from(ww.variantFlags, ((ww, ew) => {
        const Qw = ew * uw,
          sw = Uw[Dw + ew];
        return {
          key: lw(ew),
          hooks: {
            vertex: Aw(Pw[Qw]),
            surface: Aw(Pw[Qw + 1]),
            light: Aw(Pw[Qw + 2])
          },
          moduleCode: Uw[ew],
          sceneDepth: 0 !== (ww & jw),
          sunShadow: 0 !== (ww & ow),
          airShadow: 0 !== (ww & Lw),
          movesVertices: 0 !== (ww & pw),
          discards: 0 !== (ww & Kw),
          sky: 0 !== (ww & hw) ? Fw.n : 0 !== (ww & Ew) ? Fw.j : null,
          noise: 0 !== (ww & Zw),
          stars: 0 !== (ww & gw),
          texel: 0 !== (ww & Ww),
          skyCells: 0 !== (ww & nw),
          skyCellReach: /fn bloxdCloudSignedDistance(Ahead)?\(/.test(Uw[ew]),
          reads: {
            vertex: Hw(tw[2 * ew]),
            fragment: Hw(tw[2 * ew + 1])
          },
          ...sw ? {
            retryModuleCode: sw
          } : {}
        }
      }))
    }
  },
  41505: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      A: () => pw,
      D: () => ow,
      E: () => jw,
      H: () => nw,
      L: () => Zw,
      M: () => gw,
      N: () => Ww,
      d: () => Dw,
      h: () => Fw,
      j: () => Ew,
      n: () => Qw,
      q: () => sw,
      r: () => Kw,
      v: () => tw,
      w: () => uw,
      z: () => Lw
    });
    const Fw = 3,
      Dw = 0,
      uw = 1,
      jw = 2,
      pw = {
        uniform: 3,
        Be: 4,
        special: 5,
        volume: 6,
        sampler: 7,
        entities: 8,
        entityGrids: 9
      },
      ow = 10,
      Lw = {
        uniform: 11,
        cube: 12,
        sampler: 13,
        lookup: 22,
        lookupSampler: 23
      },
      Kw = {
        texture: 14,
        sampler: 15
      },
      tw = 256,
      ew = "BloxdPackInputs",
      Qw = "bloxdPackInputs",
      hw = [{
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
      Ew = 80;

    function Zw() {
      const ww = hw.map((ww => {
          let {
            name: Pw,
            type: Uw
          } = ww;
          return `    ${Pw}: ${Uw},\n`
        })).join(""),
        Pw = `@group(${Fw})`,
        Uw = Kw;
      return `struct ${ew} {\n${ww}}\n${Pw} @binding(${Dw}) var<uniform> ${Qw}: ${ew};\n${Pw} @binding(${Uw.texture}) var bloxdNoiseTexture: texture_2d<f32>;\n${Pw} @binding(${Uw.sampler}) var bloxdNoiseSampler: sampler;\n`
    }

    function gw() {
      const ww = new Uint8Array(tw * tw * 4);
      for (let Pw = 0; Pw < ww.length; Pw++) {
        let Uw = Pw ^ Pw >>> 16;
        Uw = Math.imul(Uw, 2146121005), Uw ^= Uw >>> 15, Uw = Math.imul(Uw, 2221713035), ww[Pw] = (Uw ^ Uw >>> 16) >>> 24
      }
      return ww
    }

    function Ww(ww, Pw) {
      const Uw = new DataView(ww, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0, Ew),
        [Fw, Dw, uw, jw, pw, ow] = hw;
      Uw.setFloat32(Fw.offset, Pw.seconds, !0), Uw.setUint32(Dw.offset, Pw.lit ? 1 : 0, !0);
      for (let Lw = 0; Lw < 3; Lw++) Uw.setInt32(uw.offset + 4 * Lw, Pw.renderOffset[Lw], !0), Uw.setFloat32(jw.offset + 4 * Lw, Pw.sunDirection[Lw], !0), Uw.setFloat32(pw.offset + 4 * Lw, Pw.eyePosition[Lw], !0), Uw.setFloat32(ow.offset + 4 * Lw, Pw.shadowDirection[Lw], !0)
    }

    function nw(ww) {
      const Pw = new Uint32Array(Math.max(1, ww.length));
      return ww.forEach(((ww, Uw) => {
        let {
          id: Fw,
          rotation: Dw
        } = ww;
        Pw[Uw] = 65535 & Fw | (3 & Dw) << 16
      })), Pw
    }
    const sw = {
      off: 0,
      strict: 1,
      allow: 2
    }
  },
  55334: (ww, Pw, Uw) => {
    Uw.r(Pw), Uw.d(Pw, {
      SHADER_PACK_BUILT_IN_PRESETS: () => Dw.e,
      SHADER_PACK_INPUTS_BINDING: () => jw.d,
      SHADER_PACK_INPUTS_GROUP: () => jw.h,
      SHADER_PACK_INPUTS_SIZE: () => jw.j,
      SHADER_PACK_INPUTS_VAR: () => jw.n,
      SHADER_PACK_MODES: () => jw.q,
      SHADER_PACK_NOISE_BINDINGS: () => jw.r,
      SHADER_PACK_NOISE_SIZE: () => jw.v,
      SHADER_PACK_PROGRAMS: () => Fw.b,
      SHADER_PACK_SCENE_DEPTH_BINDING: () => jw.w,
      SHADER_PACK_SKY_BINDINGS: () => jw.z,
      SHADER_PACK_SUN_SHADOW_BINDINGS: () => jw.A,
      SHADER_PACK_SUN_SHADOW_MASK_BINDING: () => jw.D,
      SHADER_PACK_TEXTURES_BINDING: () => jw.E,
      SKY_ACCESSOR: () => Fw.f,
      SKY_DEFAULT_ACCESSOR: () => Fw.j,
      SKY_HOOK: () => Fw.n,
      builtInPresetId: () => Dw.h,
      builtInPresetLevers: () => Dw.k,
      builtInPresetRunsIn: () => Dw.o,
      encodeTextureLayers: () => jw.H,
      flattenVariants: () => uw.b,
      hasPlantlessTwin: () => Dw.r,
      isBuiltInPreset: () => Dw.v,
      isVariantOff: () => Fw.o,
      packRunsIn: () => Fw.q,
      pagePackRunsIn: () => Dw.w,
      shaderPackInputsWgsl: () => jw.L,
      shaderPackNoiseTexels: () => jw.M,
      shaderPackVariantKeys: () => Fw.s,
      variantKeyId: () => Fw.t,
      writeShaderPackInputs: () => jw.N
    });
    var Fw = Uw(5715),
      Dw = Uw(5708),
      uw = Uw(9654),
      jw = Uw(41505)
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);