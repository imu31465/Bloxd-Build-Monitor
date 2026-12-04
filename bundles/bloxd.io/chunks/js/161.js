export const id = 161;
export const ids = [161];
export const modules = {
  8342: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => ps,
      g: () => Hs,
      j: () => Es,
      l: () => Ws
    });
    var Ps = qs(8346);
    const as = 8,
      Ys = 3,
      bs = 1,
      gs = 2,
      vs = 4,
      Fs = 8,
      zs = 16,
      Xs = 32,
      ds = 64,
      os = 128,
      Bs = 256,
      Os = 512,
      is = 1024,
      Ds = 2048,
      ts = 16384,
      Gs = 32768,
      Zs = ["", "bloxdTerrainVertex", "bloxdTerrainSurface", "bloxdTerrainLight", "bloxdLiquidVertex", "bloxdLiquidSurface", "bloxdLiquidLight", "bloxdModelVertex", "bloxdModelSurface", "bloxdModelLight", "bloxdDefaultSurface", "bloxdDefaultLight", Ps.f, Ps.e];

    function Us(ss) {
      if (!ss) return 0;
      const Ms = Zs.indexOf(ss);
      if (Ms <= 0) throw new Error(`"${ss}" is not a shader pack hook function`);
      return Ms
    }

    function Qs(ss) {
      if (0 === ss) return null;
      const Ms = Zs[ss];
      if (void 0 === Ms) throw new Error(`${ss} is not a shader pack hook function id`);
      return Ms
    }

    function Ws(ss) {
      const Ms = Ps.b.length;
      return {
        strict: ss >= Ms,
        program: Ps.b[ss % Ms]
      }
    }

    function Es(ss) {
      return Number(ss.strict) * Ps.b.length + Ps.b.indexOf(ss.program)
    }

    function cs(ss) {
      return "" === ss ? [] : ss.split(" ")
    }

    function Ss(ss) {
      if (null === ss) return 0;
      if (ss === Ps.f) return Bs;
      if (ss === Ps.e) return Os;
      throw new Error(`"${ss}" is not what bloxdSky calls`)
    }

    function ps(ss) {
      const Ms = {
        variantFlags: new Uint16Array(as),
        hooks: new Uint8Array(as * Ys),
        moduleCodes: Array(as).fill(""),
        reads: Array(2 * as).fill("")
      };
      for (const qs of ss) {
        const ss = Es(qs.key),
          Ps = (ss, Ms) => null === qs.hooks.surface || qs.reads.fragment.includes(ss) ? 0 : Ms;
        Ms.variantFlags[ss] = (qs.sceneDepth ? bs : 0) | (qs.movesVertices ? gs : 0) | (qs.sunShadow ? vs : 0) | (qs.airShadow ? Fs : 0) | (qs.discards ? zs : 0) | Ps("localPosition", Xs) | Ps("enchantSpeed", ds) | Ps("enchantTier", os) | Ss(qs.sky) | (qs.noise ? is : 0) | (qs.stars ? Ds : 0) | (qs.texel ? ts : 0) | (qs.skyCells ? Gs : 0), Ms.hooks[ss * Ys] = Us(qs.hooks.vertex), Ms.hooks[ss * Ys + 1] = Us(qs.hooks.surface), Ms.hooks[ss * Ys + 2] = Us(qs.hooks.light), Ms.moduleCodes[ss] = qs.moduleCode, Ms.reads[2 * ss] = qs.reads.vertex.join(" "), Ms.reads[2 * ss + 1] = qs.reads.fragment.join(" ")
      }
      if (ss.some((ss => void 0 !== ss.retryModuleCode))) {
        const qs = Array(as).fill("");
        for (const Ms of ss) qs[Es(Ms.key)] = Ms.retryModuleCode ?? "";
        Ms.moduleCodes.push(...qs)
      }
      return Ms
    }

    function Hs(ss) {
      const {
        hooks: Ms,
        moduleCodes: qs,
        reads: Xs
      } = ss;
      return Array.from(ss.variantFlags, ((ss, ds) => {
        const os = ds * Ys,
          Zs = qs[as + ds];
        return {
          key: Ws(ds),
          hooks: {
            vertex: Qs(Ms[os]),
            surface: Qs(Ms[os + 1]),
            light: Qs(Ms[os + 2])
          },
          moduleCode: qs[ds],
          sceneDepth: 0 !== (ss & bs),
          sunShadow: 0 !== (ss & vs),
          airShadow: 0 !== (ss & Fs),
          movesVertices: 0 !== (ss & gs),
          discards: 0 !== (ss & zs),
          sky: 0 !== (ss & Bs) ? Ps.f : 0 !== (ss & Os) ? Ps.e : null,
          noise: 0 !== (ss & is),
          stars: 0 !== (ss & Ds),
          texel: 0 !== (ss & ts),
          skyCells: 0 !== (ss & Gs),
          skyCellReach: /fn bloxdCloudSignedDistance(Ahead)?\(/.test(qs[ds]),
          reads: {
            vertex: cs(Xs[2 * ds]),
            fragment: cs(Xs[2 * ds + 1])
          },
          ...Zs ? {
            retryModuleCode: Zs
          } : {}
        }
      }))
    }
  },
  39036: (ss, Ms, qs) => {
    qs.d(Ms, {
      B: () => Gs,
      C: () => is,
      E: () => Ds,
      I: () => ts,
      b: () => as,
      c: () => Ps,
      d: () => Os,
      f: () => os,
      g: () => Zs,
      h: () => zs,
      l: () => Xs,
      n: () => Ys,
      q: () => Fs,
      u: () => gs,
      v: () => vs,
      z: () => bs
    });
    const Ps = 3,
      as = 0,
      Ys = 1,
      bs = 2,
      gs = {
        uniform: 3,
        Vd: 4,
        special: 5,
        volume: 6,
        sampler: 7,
        entities: 8,
        entityGrids: 9
      },
      vs = 10,
      Fs = {
        uniform: 11,
        cube: 12,
        sampler: 13,
        lookup: 22,
        lookupSampler: 23
      },
      zs = {
        texture: 14,
        sampler: 15
      },
      Xs = 256,
      ds = "BloxdPackInputs",
      os = "bloxdPackInputs",
      Bs = [{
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
      Os = 80;

    function is() {
      const ss = Bs.map((ss => {
          let {
            name: Ms,
            type: qs
          } = ss;
          return `    ${Ms}: ${qs},\n`
        })).join(""),
        Ms = `@group(${Ps})`,
        qs = zs;
      return `struct ${ds} {\n${ss}}\n${Ms} @binding(${as}) var<uniform> ${os}: ${ds};\n${Ms} @binding(${qs.texture}) var bloxdNoiseTexture: texture_2d<f32>;\n${Ms} @binding(${qs.sampler}) var bloxdNoiseSampler: sampler;\n`
    }

    function Ds() {
      const ss = new Uint8Array(Xs * Xs * 4);
      for (let Ms = 0; Ms < ss.length; Ms++) {
        let qs = Ms ^ Ms >>> 16;
        qs = Math.imul(qs, 2146121005), qs ^= qs >>> 15, qs = Math.imul(qs, 2221713035), ss[Ms] = (qs ^ qs >>> 16) >>> 24
      }
      return ss
    }

    function ts(ss, Ms) {
      const qs = new DataView(ss, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0, Os),
        [Ps, as, Ys, bs, gs, vs] = Bs;
      qs.setFloat32(Ps.offset, Ms.seconds, !0), qs.setUint32(as.offset, Ms.lit ? 1 : 0, !0);
      for (let Fs = 0; Fs < 3; Fs++) qs.setInt32(Ys.offset + 4 * Fs, Ms.renderOffset[Fs], !0), qs.setFloat32(bs.offset + 4 * Fs, Ms.sunDirection[Fs], !0), qs.setFloat32(gs.offset + 4 * Fs, Ms.eyePosition[Fs], !0), qs.setFloat32(vs.offset + 4 * Fs, Ms.shadowDirection[Fs], !0)
    }

    function Gs(ss) {
      const Ms = new Uint32Array(Math.max(1, ss.length));
      return ss.forEach(((ss, qs) => {
        let {
          id: Ps,
          rotation: as
        } = ss;
        Ms[qs] = 65535 & Ps | (3 & as) << 16
      })), Ms
    }
    const Zs = {
      off: 0,
      strict: 1,
      allow: 2
    }
  },
  8346: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => Ps,
      c: () => Ys,
      e: () => bs,
      f: () => as,
      j: () => Fs,
      n: () => zs,
      q: () => gs,
      s: () => vs
    });
    const Ps = ["terrain", "liquid", "model", "sky"],
      as = "bloxdSkyLight",
      Ys = "bloxdSky",
      bs = "bloxdDefaultSkyLight";

    function gs() {
      const ss = [];
      for (const Ms of [!1, !0])
        for (const qs of Ps) ss.push({
          strict: Ms,
          program: qs
        });
      return ss
    }

    function vs(ss) {
      return `${ss.strict?"strict":"allow"}.${ss.program}`
    }

    function Fs(ss) {
      return !ss.hooks.vertex && !ss.hooks.surface && !ss.hooks.light
    }

    function zs(ss, Ms) {
      return "off" !== Ms && (null === ss || ss.some((ss => ss.key.strict === ("strict" === Ms) && !Fs(ss))))
    }
  },
  56002: (ss, Ms, qs) => {
    qs.r(Ms), qs.d(Ms, {
      SHADER_PACK_INPUTS_BINDING: () => Ys.b,
      SHADER_PACK_INPUTS_GROUP: () => Ys.c,
      SHADER_PACK_INPUTS_SIZE: () => Ys.d,
      SHADER_PACK_INPUTS_VAR: () => Ys.f,
      SHADER_PACK_MODES: () => Ys.g,
      SHADER_PACK_NOISE_BINDINGS: () => Ys.h,
      SHADER_PACK_NOISE_SIZE: () => Ys.l,
      SHADER_PACK_PROGRAMS: () => Ps.b,
      SHADER_PACK_SCENE_DEPTH_BINDING: () => Ys.n,
      SHADER_PACK_SKY_BINDINGS: () => Ys.q,
      SHADER_PACK_SUN_SHADOW_BINDINGS: () => Ys.u,
      SHADER_PACK_SUN_SHADOW_MASK_BINDING: () => Ys.v,
      SHADER_PACK_TEXTURES_BINDING: () => Ys.z,
      SKY_ACCESSOR: () => Ps.c,
      SKY_DEFAULT_ACCESSOR: () => Ps.e,
      SKY_HOOK: () => Ps.f,
      encodeTextureLayers: () => Ys.B,
      flattenVariants: () => as.e,
      isVariantOff: () => Ps.j,
      packRunsIn: () => Ps.n,
      shaderPackInputsWgsl: () => Ys.C,
      shaderPackNoiseTexels: () => Ys.E,
      shaderPackVariantKeys: () => Ps.q,
      variantKeyId: () => Ps.s,
      writeShaderPackInputs: () => Ys.I
    });
    var Ps = qs(8346),
      as = qs(8342),
      Ys = qs(39036)
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);