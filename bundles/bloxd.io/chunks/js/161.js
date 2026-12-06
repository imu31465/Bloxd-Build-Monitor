export const id = 161;
export const ids = [161];
export const modules = {
  8570: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => Gs,
      d: () => as,
      e: () => vs,
      i: () => ns
    });
    var ks = ts(8576);
    const os = 8,
      Es = 3,
      Ps = 1,
      Os = 2,
      zs = 4,
      hs = 8,
      ps = 16,
      xs = 32,
      Ds = 64,
      qs = 128,
      fs = 256,
      Hs = 512,
      Ts = 1024,
      Ms = 2048,
      ws = 16384,
      Xs = 32768,
      As = ["", "bloxdTerrainVertex", "bloxdTerrainSurface", "bloxdTerrainLight", "bloxdLiquidVertex", "bloxdLiquidSurface", "bloxdLiquidLight", "bloxdModelVertex", "bloxdModelSurface", "bloxdModelLight", "bloxdDefaultSurface", "bloxdDefaultLight", ks.m, ks.l];

    function Ss(ss) {
      if (!ss) return 0;
      const Cs = As.indexOf(ss);
      if (Cs <= 0) throw new Error(`"${ss}" is not a shader pack hook function`);
      return Cs
    }

    function us(ss) {
      if (0 === ss) return null;
      const Cs = As[ss];
      if (void 0 === Cs) throw new Error(`${ss} is not a shader pack hook function id`);
      return Cs
    }

    function ns(ss) {
      const Cs = ks.e.length;
      return {
        strict: ss >= Cs,
        program: ks.e[ss % Cs]
      }
    }

    function vs(ss) {
      return Number(ss.strict) * ks.e.length + ks.e.indexOf(ss.program)
    }

    function ls(ss) {
      return "" === ss ? [] : ss.split(" ")
    }

    function Vs(ss) {
      if (null === ss) return 0;
      if (ss === ks.m) return fs;
      if (ss === ks.l) return Hs;
      throw new Error(`"${ss}" is not what bloxdSky calls`)
    }

    function Gs(ss) {
      const Cs = {
        variantFlags: new Uint16Array(os),
        hooks: new Uint8Array(os * Es),
        moduleCodes: Array(os).fill(""),
        reads: Array(2 * os).fill("")
      };
      for (const ts of ss) {
        const ss = vs(ts.key),
          ks = (ss, Cs) => null === ts.hooks.surface || ts.reads.fragment.includes(ss) ? 0 : Cs;
        Cs.variantFlags[ss] = (ts.sceneDepth ? Ps : 0) | (ts.movesVertices ? Os : 0) | (ts.sunShadow ? zs : 0) | (ts.airShadow ? hs : 0) | (ts.discards ? ps : 0) | ks("localPosition", xs) | ks("enchantSpeed", Ds) | ks("enchantTier", qs) | Vs(ts.sky) | (ts.noise ? Ts : 0) | (ts.stars ? Ms : 0) | (ts.texel ? ws : 0) | (ts.skyCells ? Xs : 0), Cs.hooks[ss * Es] = Ss(ts.hooks.vertex), Cs.hooks[ss * Es + 1] = Ss(ts.hooks.surface), Cs.hooks[ss * Es + 2] = Ss(ts.hooks.light), Cs.moduleCodes[ss] = ts.moduleCode, Cs.reads[2 * ss] = ts.reads.vertex.join(" "), Cs.reads[2 * ss + 1] = ts.reads.fragment.join(" ")
      }
      if (ss.some((ss => void 0 !== ss.retryModuleCode))) {
        const ts = Array(os).fill("");
        for (const Cs of ss) ts[vs(Cs.key)] = Cs.retryModuleCode ?? "";
        Cs.moduleCodes.push(...ts)
      }
      return Cs
    }

    function as(ss) {
      const {
        hooks: Cs,
        moduleCodes: ts,
        reads: xs
      } = ss;
      return Array.from(ss.variantFlags, ((ss, Ds) => {
        const qs = Ds * Es,
          As = ts[os + Ds];
        return {
          key: ns(Ds),
          hooks: {
            vertex: us(Cs[qs]),
            surface: us(Cs[qs + 1]),
            light: us(Cs[qs + 2])
          },
          moduleCode: ts[Ds],
          sceneDepth: 0 !== (ss & Ps),
          sunShadow: 0 !== (ss & zs),
          airShadow: 0 !== (ss & hs),
          movesVertices: 0 !== (ss & Os),
          discards: 0 !== (ss & ps),
          sky: 0 !== (ss & fs) ? ks.m : 0 !== (ss & Hs) ? ks.l : null,
          noise: 0 !== (ss & Ts),
          stars: 0 !== (ss & Ms),
          texel: 0 !== (ss & ws),
          skyCells: 0 !== (ss & Xs),
          skyCellReach: /fn bloxdCloudSignedDistance(Ahead)?\(/.test(ts[Ds]),
          reads: {
            vertex: ls(xs[2 * Ds]),
            fragment: ls(xs[2 * Ds + 1])
          },
          ...As ? {
            retryModuleCode: As
          } : {}
        }
      }))
    }
  },
  39193: (ss, Cs, ts) => {
    ts.d(Cs, {
      A: () => Ts,
      E: () => Ms,
      I: () => ws,
      b: () => os,
      e: () => ks,
      f: () => Hs,
      g: () => qs,
      h: () => As,
      i: () => ps,
      k: () => xs,
      n: () => Es,
      p: () => hs,
      q: () => Os,
      s: () => zs,
      t: () => Ps,
      w: () => Xs
    });
    const ks = 3,
      os = 0,
      Es = 1,
      Ps = 2,
      Os = {
        uniform: 3,
        Xq: 4,
        special: 5,
        volume: 6,
        sampler: 7,
        entities: 8,
        entityGrids: 9
      },
      zs = 10,
      hs = {
        uniform: 11,
        cube: 12,
        sampler: 13,
        lookup: 22,
        lookupSampler: 23
      },
      ps = {
        texture: 14,
        sampler: 15
      },
      xs = 256,
      Ds = "BloxdPackInputs",
      qs = "bloxdPackInputs",
      fs = [{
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
      Hs = 80;

    function Ts() {
      const ss = fs.map((ss => {
          let {
            name: Cs,
            type: ts
          } = ss;
          return `    ${Cs}: ${ts},\n`
        })).join(""),
        Cs = `@group(${ks})`,
        ts = ps;
      return `struct ${Ds} {\n${ss}}\n${Cs} @binding(${os}) var<uniform> ${qs}: ${Ds};\n${Cs} @binding(${ts.texture}) var bloxdNoiseTexture: texture_2d<f32>;\n${Cs} @binding(${ts.sampler}) var bloxdNoiseSampler: sampler;\n`
    }

    function Ms() {
      const ss = new Uint8Array(xs * xs * 4);
      for (let Cs = 0; Cs < ss.length; Cs++) {
        let ts = Cs ^ Cs >>> 16;
        ts = Math.imul(ts, 2146121005), ts ^= ts >>> 15, ts = Math.imul(ts, 2221713035), ss[Cs] = (ts ^ ts >>> 16) >>> 24
      }
      return ss
    }

    function ws(ss, Cs) {
      const ts = new DataView(ss, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0, Hs),
        [ks, os, Es, Ps, Os, zs] = fs;
      ts.setFloat32(ks.offset, Cs.seconds, !0), ts.setUint32(os.offset, Cs.lit ? 1 : 0, !0);
      for (let hs = 0; hs < 3; hs++) ts.setInt32(Es.offset + 4 * hs, Cs.renderOffset[hs], !0), ts.setFloat32(Ps.offset + 4 * hs, Cs.sunDirection[hs], !0), ts.setFloat32(Os.offset + 4 * hs, Cs.eyePosition[hs], !0), ts.setFloat32(zs.offset + 4 * hs, Cs.shadowDirection[hs], !0)
    }

    function Xs(ss) {
      const Cs = new Uint32Array(Math.max(1, ss.length));
      return ss.forEach(((ss, ts) => {
        let {
          id: ks,
          rotation: os
        } = ss;
        Cs[ts] = 65535 & ks | (3 & os) << 16
      })), Cs
    }
    const As = {
      off: 0,
      strict: 1,
      allow: 2
    }
  },
  8576: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => ks,
      h: () => Es,
      l: () => Ps,
      m: () => os,
      o: () => hs,
      p: () => ps,
      t: () => Os,
      x: () => zs
    });
    const ks = ["terrain", "liquid", "model", "sky"],
      os = "bloxdSkyLight",
      Es = "bloxdSky",
      Ps = "bloxdDefaultSkyLight";

    function Os() {
      const ss = [];
      for (const Cs of [!1, !0])
        for (const ts of ks) ss.push({
          strict: Cs,
          program: ts
        });
      return ss
    }

    function zs(ss) {
      return `${ss.strict?"strict":"allow"}.${ss.program}`
    }

    function hs(ss) {
      return !ss.hooks.vertex && !ss.hooks.surface && !ss.hooks.light
    }

    function ps(ss, Cs) {
      return "off" !== Cs && (null === ss || ss.some((ss => ss.key.strict === ("strict" === Cs) && !hs(ss))))
    }
  },
  55955: (ss, Cs, ts) => {
    ts.r(Cs), ts.d(Cs, {
      SHADER_PACK_INPUTS_BINDING: () => Es.b,
      SHADER_PACK_INPUTS_GROUP: () => Es.e,
      SHADER_PACK_INPUTS_SIZE: () => Es.f,
      SHADER_PACK_INPUTS_VAR: () => Es.g,
      SHADER_PACK_MODES: () => Es.h,
      SHADER_PACK_NOISE_BINDINGS: () => Es.i,
      SHADER_PACK_NOISE_SIZE: () => Es.k,
      SHADER_PACK_PROGRAMS: () => ks.e,
      SHADER_PACK_SCENE_DEPTH_BINDING: () => Es.n,
      SHADER_PACK_SKY_BINDINGS: () => Es.p,
      SHADER_PACK_SUN_SHADOW_BINDINGS: () => Es.q,
      SHADER_PACK_SUN_SHADOW_MASK_BINDING: () => Es.s,
      SHADER_PACK_TEXTURES_BINDING: () => Es.t,
      SKY_ACCESSOR: () => ks.h,
      SKY_DEFAULT_ACCESSOR: () => ks.l,
      SKY_HOOK: () => ks.m,
      encodeTextureLayers: () => Es.w,
      flattenVariants: () => os.b,
      isVariantOff: () => ks.o,
      packRunsIn: () => ks.p,
      shaderPackInputsWgsl: () => Es.A,
      shaderPackNoiseTexels: () => Es.E,
      shaderPackVariantKeys: () => ks.t,
      variantKeyId: () => ks.x,
      writeShaderPackInputs: () => Es.I
    });
    var ks = ts(8576),
      os = ts(8570),
      Es = ts(39193)
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);