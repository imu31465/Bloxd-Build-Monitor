export const id = 161;
export const ids = [161];
export const modules = {
  8408: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => cs,
      h: () => Hs,
      l: () => Ss,
      o: () => Rs
    });
    var fs = xs(8411);
    const Bs = 8,
      Gs = 3,
      Ys = 1,
      Xs = 2,
      rs = 4,
      Es = 8,
      qs = 16,
      Ns = 32,
      Ks = 64,
      ws = 128,
      Ls = 256,
      Vs = 512,
      Fs = 1024,
      is = 2048,
      Os = 16384,
      ps = 32768,
      us = ["", "bloxdTerrainVertex", "bloxdTerrainSurface", "bloxdTerrainLight", "bloxdLiquidVertex", "bloxdLiquidSurface", "bloxdLiquidLight", "bloxdModelVertex", "bloxdModelSurface", "bloxdModelLight", "bloxdDefaultSurface", "bloxdDefaultLight", fs.k, fs.i];

    function gs(ss) {
      if (!ss) return 0;
      const ds = us.indexOf(ss);
      if (ds <= 0) throw new Error(`"${ss}" is not a shader pack hook function`);
      return ds
    }

    function es(ss) {
      if (0 === ss) return null;
      const ds = us[ss];
      if (void 0 === ds) throw new Error(`${ss} is not a shader pack hook function id`);
      return ds
    }

    function Rs(ss) {
      const ds = fs.e.length;
      return {
        strict: ss >= ds,
        program: fs.e[ss % ds]
      }
    }

    function Ss(ss) {
      return Number(ss.strict) * fs.e.length + fs.e.indexOf(ss.program)
    }

    function bs(ss) {
      return "" === ss ? [] : ss.split(" ")
    }

    function Ws(ss) {
      if (null === ss) return 0;
      if (ss === fs.k) return Ls;
      if (ss === fs.i) return Vs;
      throw new Error(`"${ss}" is not what bloxdSky calls`)
    }

    function cs(ss) {
      const ds = {
        variantFlags: new Uint16Array(Bs),
        hooks: new Uint8Array(Bs * Gs),
        moduleCodes: Array(Bs).fill(""),
        reads: Array(2 * Bs).fill("")
      };
      for (const xs of ss) {
        const ss = Ss(xs.key),
          fs = (ss, ds) => null === xs.hooks.surface || xs.reads.fragment.includes(ss) ? 0 : ds;
        ds.variantFlags[ss] = (xs.sceneDepth ? Ys : 0) | (xs.movesVertices ? Xs : 0) | (xs.sunShadow ? rs : 0) | (xs.airShadow ? Es : 0) | (xs.discards ? qs : 0) | fs("localPosition", Ns) | fs("enchantSpeed", Ks) | fs("enchantTier", ws) | Ws(xs.sky) | (xs.noise ? Fs : 0) | (xs.stars ? is : 0) | (xs.texel ? Os : 0) | (xs.skyCells ? ps : 0), ds.hooks[ss * Gs] = gs(xs.hooks.vertex), ds.hooks[ss * Gs + 1] = gs(xs.hooks.surface), ds.hooks[ss * Gs + 2] = gs(xs.hooks.light), ds.moduleCodes[ss] = xs.moduleCode, ds.reads[2 * ss] = xs.reads.vertex.join(" "), ds.reads[2 * ss + 1] = xs.reads.fragment.join(" ")
      }
      if (ss.some((ss => void 0 !== ss.retryModuleCode))) {
        const xs = Array(Bs).fill("");
        for (const ds of ss) xs[Ss(ds.key)] = ds.retryModuleCode ?? "";
        ds.moduleCodes.push(...xs)
      }
      return ds
    }

    function Hs(ss) {
      const {
        hooks: ds,
        moduleCodes: xs,
        reads: Ns
      } = ss;
      return Array.from(ss.variantFlags, ((ss, Ks) => {
        const ws = Ks * Gs,
          us = xs[Bs + Ks];
        return {
          key: Rs(Ks),
          hooks: {
            vertex: es(ds[ws]),
            surface: es(ds[ws + 1]),
            light: es(ds[ws + 2])
          },
          moduleCode: xs[Ks],
          sceneDepth: 0 !== (ss & Ys),
          sunShadow: 0 !== (ss & rs),
          airShadow: 0 !== (ss & Es),
          movesVertices: 0 !== (ss & Xs),
          discards: 0 !== (ss & qs),
          sky: 0 !== (ss & Ls) ? fs.k : 0 !== (ss & Vs) ? fs.i : null,
          noise: 0 !== (ss & Fs),
          stars: 0 !== (ss & is),
          texel: 0 !== (ss & Os),
          skyCells: 0 !== (ss & ps),
          skyCellReach: /fn bloxdCloudSignedDistance(Ahead)?\(/.test(xs[Ks]),
          reads: {
            vertex: bs(Ns[2 * Ks]),
            fragment: bs(Ns[2 * Ks + 1])
          },
          ...us ? {
            retryModuleCode: us
          } : {}
        }
      }))
    }
  },
  39265: (ss, ds, xs) => {
    xs.d(ds, {
      D: () => rs,
      G: () => Ys,
      H: () => ps,
      L: () => Fs,
      N: () => is,
      R: () => Os,
      b: () => Bs,
      d: () => fs,
      e: () => Vs,
      i: () => ws,
      m: () => us,
      o: () => qs,
      r: () => Ns,
      s: () => Gs,
      w: () => Es,
      z: () => Xs
    });
    const fs = 3,
      Bs = 0,
      Gs = 1,
      Ys = 2,
      Xs = {
        uniform: 3,
        YN: 4,
        special: 5,
        volume: 6,
        sampler: 7,
        entities: 8,
        entityGrids: 9
      },
      rs = 10,
      Es = {
        uniform: 11,
        cube: 12,
        sampler: 13,
        lookup: 22,
        lookupSampler: 23
      },
      qs = {
        texture: 14,
        sampler: 15
      },
      Ns = 256,
      Ks = "BloxdPackInputs",
      ws = "bloxdPackInputs",
      Ls = [{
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
      Vs = 80;

    function Fs() {
      const ss = Ls.map((ss => {
          let {
            name: ds,
            type: xs
          } = ss;
          return `    ${ds}: ${xs},\n`
        })).join(""),
        ds = `@group(${fs})`,
        xs = qs;
      return `struct ${Ks} {\n${ss}}\n${ds} @binding(${Bs}) var<uniform> ${ws}: ${Ks};\n${ds} @binding(${xs.texture}) var bloxdNoiseTexture: texture_2d<f32>;\n${ds} @binding(${xs.sampler}) var bloxdNoiseSampler: sampler;\n`
    }

    function is() {
      const ss = new Uint8Array(Ns * Ns * 4);
      for (let ds = 0; ds < ss.length; ds++) {
        let xs = ds ^ ds >>> 16;
        xs = Math.imul(xs, 2146121005), xs ^= xs >>> 15, xs = Math.imul(xs, 2221713035), ss[ds] = (xs ^ xs >>> 16) >>> 24
      }
      return ss
    }

    function Os(ss, ds) {
      const xs = new DataView(ss, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0, Vs),
        [fs, Bs, Gs, Ys, Xs, rs] = Ls;
      xs.setFloat32(fs.offset, ds.seconds, !0), xs.setUint32(Bs.offset, ds.lit ? 1 : 0, !0);
      for (let Es = 0; Es < 3; Es++) xs.setInt32(Gs.offset + 4 * Es, ds.renderOffset[Es], !0), xs.setFloat32(Ys.offset + 4 * Es, ds.sunDirection[Es], !0), xs.setFloat32(Xs.offset + 4 * Es, ds.eyePosition[Es], !0), xs.setFloat32(rs.offset + 4 * Es, ds.shadowDirection[Es], !0)
    }

    function ps(ss) {
      const ds = new Uint32Array(Math.max(1, ss.length));
      return ss.forEach(((ss, xs) => {
        let {
          id: fs,
          rotation: Bs
        } = ss;
        ds[xs] = 65535 & fs | (3 & Bs) << 16
      })), ds
    }
    const us = {
      off: 0,
      strict: 1,
      allow: 2
    }
  },
  8411: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => fs,
      h: () => Gs,
      i: () => Ys,
      k: () => Bs,
      n: () => Es,
      q: () => qs,
      u: () => Xs,
      x: () => rs
    });
    const fs = ["terrain", "liquid", "model", "sky"],
      Bs = "bloxdSkyLight",
      Gs = "bloxdSky",
      Ys = "bloxdDefaultSkyLight";

    function Xs() {
      const ss = [];
      for (const ds of [!1, !0])
        for (const xs of fs) ss.push({
          strict: ds,
          program: xs
        });
      return ss
    }

    function rs(ss) {
      return `${ss.strict?"strict":"allow"}.${ss.program}`
    }

    function Es(ss) {
      return !ss.hooks.vertex && !ss.hooks.surface && !ss.hooks.light
    }

    function qs(ss, ds) {
      return "off" !== ds && (null === ss || ss.some((ss => ss.key.strict === ("strict" === ds) && !Es(ss))))
    }
  },
  55993: (ss, ds, xs) => {
    xs.r(ds), xs.d(ds, {
      SHADER_PACK_INPUTS_BINDING: () => Gs.b,
      SHADER_PACK_INPUTS_GROUP: () => Gs.d,
      SHADER_PACK_INPUTS_SIZE: () => Gs.e,
      SHADER_PACK_INPUTS_VAR: () => Gs.i,
      SHADER_PACK_MODES: () => Gs.m,
      SHADER_PACK_NOISE_BINDINGS: () => Gs.o,
      SHADER_PACK_NOISE_SIZE: () => Gs.r,
      SHADER_PACK_PROGRAMS: () => fs.e,
      SHADER_PACK_SCENE_DEPTH_BINDING: () => Gs.s,
      SHADER_PACK_SKY_BINDINGS: () => Gs.w,
      SHADER_PACK_SUN_SHADOW_BINDINGS: () => Gs.z,
      SHADER_PACK_SUN_SHADOW_MASK_BINDING: () => Gs.D,
      SHADER_PACK_TEXTURES_BINDING: () => Gs.G,
      SKY_ACCESSOR: () => fs.h,
      SKY_DEFAULT_ACCESSOR: () => fs.i,
      SKY_HOOK: () => fs.k,
      encodeTextureLayers: () => Gs.H,
      flattenVariants: () => Bs.e,
      isVariantOff: () => fs.n,
      packRunsIn: () => fs.q,
      shaderPackInputsWgsl: () => Gs.L,
      shaderPackNoiseTexels: () => Gs.N,
      shaderPackVariantKeys: () => fs.u,
      variantKeyId: () => fs.x,
      writeShaderPackInputs: () => Gs.R
    });
    var fs = xs(8411),
      Bs = xs(8408),
      Gs = xs(39265)
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);