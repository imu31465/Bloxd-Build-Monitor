export const id = 201;
export const ids = [201];
export const modules = {
  10129: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => pk,
      h: () => zk,
      k: () => nk,
      o: () => qk
    });
    var rk = jk(5744);
    const Yk = 8,
      Qk = 3,
      wk = 1,
      Tk = 2,
      ck = 4,
      yk = 8,
      Uk = 16,
      Ak = 32,
      Ck = 64,
      Ek = 128,
      Gk = 256,
      Lk = 512,
      Dk = 1024,
      bk = 2048,
      Bk = 16384,
      Ik = 32768,
      dk = ["", "bloxdTerrainVertex", "bloxdTerrainSurface", "bloxdTerrainLight", "bloxdLiquidVertex", "bloxdLiquidSurface", "bloxdLiquidLight", "bloxdModelVertex", "bloxdModelSurface", "bloxdModelLight", "bloxdDefaultSurface", "bloxdDefaultLight", rk.j, rk.h];

    function lk(kk) {
      if (!kk) return 0;
      const Rk = dk.indexOf(kk);
      if (Rk <= 0) throw new Error(`"${kk}" is not a shader pack hook function`);
      return Rk
    }

    function Sk(kk) {
      if (0 === kk) return null;
      const Rk = dk[kk];
      if (void 0 === Rk) throw new Error(`${kk} is not a shader pack hook function id`);
      return Rk
    }

    function qk(kk) {
      const Rk = rk.d.length;
      return {
        strict: kk >= Rk,
        program: rk.d[kk % Rk]
      }
    }

    function nk(kk) {
      return Number(kk.strict) * rk.d.length + rk.d.indexOf(kk.program)
    }

    function Kk(kk) {
      return "" === kk ? [] : kk.split(" ")
    }

    function ak(kk) {
      if (null === kk) return 0;
      if (kk === rk.j) return Gk;
      if (kk === rk.h) return Lk;
      throw new Error(`"${kk}" is not what bloxdSky calls`)
    }

    function pk(kk) {
      const Rk = {
        variantFlags: new Uint16Array(Yk),
        hooks: new Uint8Array(Yk * Qk),
        moduleCodes: Array(Yk).fill(""),
        reads: Array(2 * Yk).fill("")
      };
      for (const jk of kk) {
        const kk = nk(jk.key),
          rk = (kk, Rk) => null === jk.hooks.surface || jk.reads.fragment.includes(kk) ? 0 : Rk;
        Rk.variantFlags[kk] = (jk.sceneDepth ? wk : 0) | (jk.movesVertices ? Tk : 0) | (jk.sunShadow ? ck : 0) | (jk.airShadow ? yk : 0) | (jk.discards ? Uk : 0) | rk("localPosition", Ak) | rk("enchantSpeed", Ck) | rk("enchantTier", Ek) | ak(jk.sky) | (jk.noise ? Dk : 0) | (jk.stars ? bk : 0) | (jk.texel ? Bk : 0) | (jk.skyCells ? Ik : 0), Rk.hooks[kk * Qk] = lk(jk.hooks.vertex), Rk.hooks[kk * Qk + 1] = lk(jk.hooks.surface), Rk.hooks[kk * Qk + 2] = lk(jk.hooks.light), Rk.moduleCodes[kk] = jk.moduleCode, Rk.reads[2 * kk] = jk.reads.vertex.join(" "), Rk.reads[2 * kk + 1] = jk.reads.fragment.join(" ")
      }
      if (kk.some((kk => void 0 !== kk.retryModuleCode))) {
        const jk = Array(Yk).fill("");
        for (const Rk of kk) jk[nk(Rk.key)] = Rk.retryModuleCode ?? "";
        Rk.moduleCodes.push(...jk)
      }
      return Rk
    }

    function zk(kk) {
      const {
        hooks: Rk,
        moduleCodes: jk,
        reads: Ak
      } = kk;
      return Array.from(kk.variantFlags, ((kk, Ck) => {
        const Ek = Ck * Qk,
          dk = jk[Yk + Ck];
        return {
          key: qk(Ck),
          hooks: {
            vertex: Sk(Rk[Ek]),
            surface: Sk(Rk[Ek + 1]),
            light: Sk(Rk[Ek + 2])
          },
          moduleCode: jk[Ck],
          sceneDepth: 0 !== (kk & wk),
          sunShadow: 0 !== (kk & ck),
          airShadow: 0 !== (kk & yk),
          movesVertices: 0 !== (kk & Tk),
          discards: 0 !== (kk & Uk),
          sky: 0 !== (kk & Gk) ? rk.j : 0 !== (kk & Lk) ? rk.h : null,
          noise: 0 !== (kk & Dk),
          stars: 0 !== (kk & bk),
          texel: 0 !== (kk & Bk),
          skyCells: 0 !== (kk & Ik),
          skyCellReach: /fn bloxdCloudSignedDistance(Ahead)?\(/.test(jk[Ck]),
          reads: {
            vertex: Kk(Ak[2 * Ck]),
            fragment: Kk(Ak[2 * Ck + 1])
          },
          ...dk ? {
            retryModuleCode: dk
          } : {}
        }
      }))
    }
  },
  41755: (kk, Rk, jk) => {
    jk.d(Rk, {
      D: () => Tk,
      H: () => ck,
      I: () => wk,
      K: () => Ik,
      M: () => Dk,
      O: () => bk,
      P: () => Bk,
      e: () => Yk,
      i: () => rk,
      k: () => Lk,
      l: () => Ek,
      m: () => dk,
      p: () => Uk,
      s: () => Ak,
      w: () => Qk,
      z: () => yk
    });
    const rk = 3,
      Yk = 0,
      Qk = 1,
      wk = 2,
      Tk = {
        uniform: 3,
        tC: 4,
        special: 5,
        volume: 6,
        sampler: 7,
        entities: 8,
        entityGrids: 9
      },
      ck = 10,
      yk = {
        uniform: 11,
        cube: 12,
        sampler: 13,
        lookup: 22,
        lookupSampler: 23
      },
      Uk = {
        texture: 14,
        sampler: 15
      },
      Ak = 256,
      Ck = "BloxdPackInputs",
      Ek = "bloxdPackInputs",
      Gk = [{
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
      Lk = 80;

    function Dk() {
      const kk = Gk.map((kk => {
          let {
            name: Rk,
            type: jk
          } = kk;
          return `    ${Rk}: ${jk},\n`
        })).join(""),
        Rk = `@group(${rk})`,
        jk = Uk;
      return `struct ${Ck} {\n${kk}}\n${Rk} @binding(${Yk}) var<uniform> ${Ek}: ${Ck};\n${Rk} @binding(${jk.texture}) var bloxdNoiseTexture: texture_2d<f32>;\n${Rk} @binding(${jk.sampler}) var bloxdNoiseSampler: sampler;\n`
    }

    function bk() {
      const kk = new Uint8Array(Ak * Ak * 4);
      for (let Rk = 0; Rk < kk.length; Rk++) {
        let jk = Rk ^ Rk >>> 16;
        jk = Math.imul(jk, 2146121005), jk ^= jk >>> 15, jk = Math.imul(jk, 2221713035), kk[Rk] = (jk ^ jk >>> 16) >>> 24
      }
      return kk
    }

    function Bk(kk, Rk) {
      const jk = new DataView(kk, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0, Lk),
        [rk, Yk, Qk, wk, Tk, ck] = Gk;
      jk.setFloat32(rk.offset, Rk.seconds, !0), jk.setUint32(Yk.offset, Rk.lit ? 1 : 0, !0);
      for (let yk = 0; yk < 3; yk++) jk.setInt32(Qk.offset + 4 * yk, Rk.renderOffset[yk], !0), jk.setFloat32(wk.offset + 4 * yk, Rk.sunDirection[yk], !0), jk.setFloat32(Tk.offset + 4 * yk, Rk.eyePosition[yk], !0), jk.setFloat32(ck.offset + 4 * yk, Rk.shadowDirection[yk], !0)
    }

    function Ik(kk) {
      const Rk = new Uint32Array(Math.max(1, kk.length));
      return kk.forEach(((kk, jk) => {
        let {
          id: rk,
          rotation: Yk
        } = kk;
        Rk[jk] = 65535 & rk | (3 & Yk) << 16
      })), Rk
    }
    const dk = {
      off: 0,
      strict: 1,
      allow: 2
    }
  },
  55227: (kk, Rk, jk) => {
    jk.r(Rk), jk.d(Rk, {
      SHADER_PACK_BUILT_IN_PRESETS: () => Yk.d,
      SHADER_PACK_INPUTS_BINDING: () => wk.e,
      SHADER_PACK_INPUTS_GROUP: () => wk.i,
      SHADER_PACK_INPUTS_SIZE: () => wk.k,
      SHADER_PACK_INPUTS_VAR: () => wk.l,
      SHADER_PACK_MODES: () => wk.m,
      SHADER_PACK_NOISE_BINDINGS: () => wk.p,
      SHADER_PACK_NOISE_SIZE: () => wk.s,
      SHADER_PACK_PROGRAMS: () => rk.d,
      SHADER_PACK_SCENE_DEPTH_BINDING: () => wk.w,
      SHADER_PACK_SKY_BINDINGS: () => wk.z,
      SHADER_PACK_SUN_SHADOW_BINDINGS: () => wk.D,
      SHADER_PACK_SUN_SHADOW_MASK_BINDING: () => wk.H,
      SHADER_PACK_TEXTURES_BINDING: () => wk.I,
      SKY_ACCESSOR: () => rk.e,
      SKY_DEFAULT_ACCESSOR: () => rk.h,
      SKY_HOOK: () => rk.j,
      builtInPresetId: () => Yk.e,
      builtInPresetLevers: () => Yk.g,
      builtInPresetRunsIn: () => Yk.k,
      encodeTextureLayers: () => wk.K,
      flattenVariants: () => Qk.d,
      hasPlantlessTwin: () => Yk.o,
      isBuiltInPreset: () => Yk.r,
      isVariantOff: () => rk.m,
      packRunsIn: () => rk.n,
      pagePackRunsIn: () => Yk.t,
      shaderPackInputsWgsl: () => wk.M,
      shaderPackNoiseTexels: () => wk.O,
      shaderPackVariantKeys: () => rk.p,
      variantKeyId: () => rk.q,
      writeShaderPackInputs: () => wk.P
    });
    var rk = jk(5744),
      Yk = jk(5739),
      Qk = jk(10129),
      wk = jk(41755)
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);