export const id = 208;
export const ids = [208];
export const modules = {
  11183: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => ak,
      h: () => qk,
      k: () => nk,
      n: () => pk
    });
    var Xk = Ck(6484);
    const Sk = 8,
      Tk = 3,
      wk = 1,
      ik = 2,
      Gk = 4,
      Vk = 8,
      Yk = 16,
      dk = 32,
      uk = 64,
      Kk = 128,
      Qk = 256,
      Jk = 512,
      Pk = 1024,
      xk = 2048,
      ck = 4096,
      Ak = 16384,
      yk = 32768,
      Uk = ["", "bloxdTerrainVertex", "bloxdTerrainSurface", "bloxdTerrainLight", "bloxdLiquidVertex", "bloxdLiquidSurface", "bloxdLiquidLight", "bloxdModelVertex", "bloxdModelSurface", "bloxdModelLight", "bloxdDefaultSurface", "bloxdDefaultLight", Xk.n, Xk.k];

    function Rk(kk) {
      if (!kk) return 0;
      const ek = Uk.indexOf(kk);
      if (ek <= 0) throw new Error(`"${kk}" is not a shader pack hook function`);
      return ek
    }

    function lk(kk) {
      if (0 === kk) return null;
      const ek = Uk[kk];
      if (void 0 === ek) throw new Error(`${kk} is not a shader pack hook function id`);
      return ek
    }

    function pk(kk) {
      const ek = Xk.c.length;
      return {
        strict: kk >= ek,
        program: Xk.c[kk % ek]
      }
    }

    function nk(kk) {
      return Number(kk.strict) * Xk.c.length + Xk.c.indexOf(kk.program)
    }

    function fk(kk) {
      return "" === kk ? [] : kk.split(" ")
    }

    function Zk(kk) {
      if (null === kk) return 0;
      if (kk === Xk.n) return Qk;
      if (kk === Xk.k) return Jk;
      throw new Error(`"${kk}" is not what bloxdSky calls`)
    }

    function ak(kk) {
      const ek = {
        variantFlags: new Uint16Array(Sk),
        hooks: new Uint8Array(Sk * Tk),
        moduleCodes: Array(Sk).fill(""),
        reads: Array(2 * Sk).fill("")
      };
      for (const Ck of kk) {
        const kk = nk(Ck.key),
          Xk = (kk, ek) => null === Ck.hooks.surface || Ck.reads.fragment.includes(kk) ? 0 : ek;
        ek.variantFlags[kk] = (Ck.sceneDepth ? wk : 0) | (Ck.movesVertices ? ik : 0) | (Ck.sunShadow ? Gk : 0) | (Ck.airShadow ? Vk : 0) | (Ck.discards ? Yk : 0) | Xk("localPosition", dk) | Xk("enchantSpeed", uk) | Xk("enchantTier", Kk) | Zk(Ck.sky) | (Ck.noise ? Pk : 0) | (Ck.stars ? xk : 0) | (Ck.fogsLast ? ck : 0) | (Ck.texel ? Ak : 0) | (Ck.skyCells ? yk : 0), ek.hooks[kk * Tk] = Rk(Ck.hooks.vertex), ek.hooks[kk * Tk + 1] = Rk(Ck.hooks.surface), ek.hooks[kk * Tk + 2] = Rk(Ck.hooks.light), ek.moduleCodes[kk] = Ck.moduleCode, ek.reads[2 * kk] = Ck.reads.vertex.join(" "), ek.reads[2 * kk + 1] = Ck.reads.fragment.join(" ")
      }
      if (kk.some((kk => void 0 !== kk.retryModuleCode))) {
        const Ck = Array(Sk).fill("");
        for (const ek of kk) Ck[nk(ek.key)] = ek.retryModuleCode ?? "";
        ek.moduleCodes.push(...Ck)
      }
      return ek
    }

    function qk(kk) {
      const {
        hooks: ek,
        moduleCodes: Ck,
        reads: dk
      } = kk;
      return Array.from(kk.variantFlags, ((kk, uk) => {
        const Kk = uk * Tk,
          Uk = Ck[Sk + uk];
        return {
          key: pk(uk),
          hooks: {
            vertex: lk(ek[Kk]),
            surface: lk(ek[Kk + 1]),
            light: lk(ek[Kk + 2])
          },
          moduleCode: Ck[uk],
          sceneDepth: 0 !== (kk & wk),
          sunShadow: 0 !== (kk & Gk),
          airShadow: 0 !== (kk & Vk),
          movesVertices: 0 !== (kk & ik),
          discards: 0 !== (kk & Yk),
          sky: 0 !== (kk & Qk) ? Xk.n : 0 !== (kk & Jk) ? Xk.k : null,
          noise: 0 !== (kk & Pk),
          stars: 0 !== (kk & xk),
          fogsLast: 0 !== (kk & ck),
          texel: 0 !== (kk & Ak),
          skyCells: 0 !== (kk & yk),
          skyCellReach: /fn bloxdCloudSignedDistance(Ahead)?\(/.test(Ck[uk]),
          reads: {
            vertex: fk(dk[2 * uk]),
            fragment: fk(dk[2 * uk + 1])
          },
          ...Uk ? {
            retryModuleCode: Uk
          } : {}
        }
      }))
    }
  },
  42647: (kk, ek, Ck) => {
    Ck.d(ek, {
      B: () => Gk,
      E: () => wk,
      H: () => Ak,
      I: () => Pk,
      J: () => xk,
      L: () => ck,
      c: () => Sk,
      d: () => Xk,
      e: () => Jk,
      h: () => Kk,
      l: () => yk,
      m: () => Yk,
      o: () => dk,
      s: () => Tk,
      u: () => Vk,
      x: () => ik
    });
    const Xk = 3,
      Sk = 0,
      Tk = 1,
      wk = 2,
      ik = {
        uniform: 3,
        Hu: 4,
        special: 5,
        volume: 6,
        sampler: 7,
        entities: 8,
        entityGrids: 9
      },
      Gk = 10,
      Vk = {
        uniform: 11,
        cube: 12,
        sampler: 13,
        lookup: 22,
        lookupSampler: 23
      },
      Yk = {
        texture: 14,
        sampler: 15
      },
      dk = 256,
      uk = "BloxdPackInputs",
      Kk = "bloxdPackInputs",
      Qk = [{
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
      Jk = 80;

    function Pk() {
      const kk = Qk.map((kk => {
          let {
            name: ek,
            type: Ck
          } = kk;
          return `    ${ek}: ${Ck},\n`
        })).join(""),
        ek = `@group(${Xk})`,
        Ck = Yk;
      return `struct ${uk} {\n${kk}}\n${ek} @binding(${Sk}) var<uniform> ${Kk}: ${uk};\n${ek} @binding(${Ck.texture}) var bloxdNoiseTexture: texture_2d<f32>;\n${ek} @binding(${Ck.sampler}) var bloxdNoiseSampler: sampler;\n`
    }

    function xk() {
      const kk = new Uint8Array(dk * dk * 4);
      for (let ek = 0; ek < kk.length; ek++) {
        let Ck = ek ^ ek >>> 16;
        Ck = Math.imul(Ck, 2146121005), Ck ^= Ck >>> 15, Ck = Math.imul(Ck, 2221713035), kk[ek] = (Ck ^ Ck >>> 16) >>> 24
      }
      return kk
    }

    function ck(kk, ek) {
      const Ck = new DataView(kk, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0, Jk),
        [Xk, Sk, Tk, wk, ik, Gk] = Qk;
      Ck.setFloat32(Xk.offset, ek.seconds, !0), Ck.setUint32(Sk.offset, ek.lit ? 1 : 0, !0);
      for (let Vk = 0; Vk < 3; Vk++) Ck.setInt32(Tk.offset + 4 * Vk, ek.renderOffset[Vk], !0), Ck.setFloat32(wk.offset + 4 * Vk, ek.sunDirection[Vk], !0), Ck.setFloat32(ik.offset + 4 * Vk, ek.eyePosition[Vk], !0), Ck.setFloat32(Gk.offset + 4 * Vk, ek.shadowDirection[Vk], !0)
    }

    function Ak(kk) {
      const ek = new Uint32Array(Math.max(1, kk.length));
      return kk.forEach(((kk, Ck) => {
        let {
          id: Xk,
          rotation: Sk
        } = kk;
        ek[Ck] = 65535 & Xk | (3 & Sk) << 16
      })), ek
    }
    const yk = {
      off: 0,
      strict: 1,
      allow: 2
    }
  },
  55265: (kk, ek, Ck) => {
    Ck.r(ek), Ck.d(ek, {
      SHADER_PACK_BUILT_IN_PRESETS: () => Sk.c,
      SHADER_PACK_INPUTS_BINDING: () => wk.c,
      SHADER_PACK_INPUTS_GROUP: () => wk.d,
      SHADER_PACK_INPUTS_SIZE: () => wk.e,
      SHADER_PACK_INPUTS_VAR: () => wk.h,
      SHADER_PACK_MODES: () => wk.l,
      SHADER_PACK_NOISE_BINDINGS: () => wk.m,
      SHADER_PACK_NOISE_SIZE: () => wk.o,
      SHADER_PACK_PROGRAMS: () => Xk.c,
      SHADER_PACK_SCENE_DEPTH_BINDING: () => wk.s,
      SHADER_PACK_SKY_BINDINGS: () => wk.u,
      SHADER_PACK_SUN_SHADOW_BINDINGS: () => wk.x,
      SHADER_PACK_SUN_SHADOW_MASK_BINDING: () => wk.B,
      SHADER_PACK_TEXTURES_BINDING: () => wk.E,
      SKY_ACCESSOR: () => Xk.g,
      SKY_DEFAULT_ACCESSOR: () => Xk.k,
      SKY_HOOK: () => Xk.n,
      builtInPresetId: () => Sk.d,
      builtInPresetLevers: () => Sk.f,
      builtInPresetRunsIn: () => Sk.g,
      encodeTextureLayers: () => wk.H,
      flattenVariants: () => Tk.e,
      hasPlantlessTwin: () => Sk.k,
      isBuiltInPreset: () => Sk.n,
      isVariantOff: () => Xk.o,
      packRunsIn: () => Xk.r,
      pagePackRunsIn: () => Sk.q,
      shaderPackInputsWgsl: () => wk.I,
      shaderPackNoiseTexels: () => wk.J,
      shaderPackVariantKeys: () => Xk.v,
      variantKeyId: () => Xk.y,
      writeShaderPackInputs: () => wk.L
    });
    var Xk = Ck(6484),
      Sk = Ck(6481),
      Tk = Ck(11183),
      wk = Ck(42647)
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);