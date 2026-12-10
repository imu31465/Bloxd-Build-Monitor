export const id = 166;
export const ids = [166];
export const modules = {
  8892: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => Os,
      g: () => Is,
      j: () => ys,
      m: () => Ds
    });
    var us = Gs(8900);
    const ns = 8,
      cs = 3,
      Es = 1,
      Ks = 2,
      bs = 4,
      os = 8,
      Zs = 16,
      Us = 32,
      Ps = 64,
      xs = 128,
      qs = 256,
      ks = 512,
      Qs = 1024,
      Ms = 2048,
      ls = 16384,
      Cs = 32768,
      ms = ["", "bloxdTerrainVertex", "bloxdTerrainSurface", "bloxdTerrainLight", "bloxdLiquidVertex", "bloxdLiquidSurface", "bloxdLiquidLight", "bloxdModelVertex", "bloxdModelSurface", "bloxdModelLight", "bloxdDefaultSurface", "bloxdDefaultLight", us.j, us.h];

    function gs(ss) {
      if (!ss) return 0;
      const ws = ms.indexOf(ss);
      if (ws <= 0) throw new Error(`"${ss}" is not a shader pack hook function`);
      return ws
    }

    function rs(ss) {
      if (0 === ss) return null;
      const ws = ms[ss];
      if (void 0 === ws) throw new Error(`${ss} is not a shader pack hook function id`);
      return ws
    }

    function Ds(ss) {
      const ws = us.b.length;
      return {
        strict: ss >= ws,
        program: us.b[ss % ws]
      }
    }

    function ys(ss) {
      return Number(ss.strict) * us.b.length + us.b.indexOf(ss.program)
    }

    function Fs(ss) {
      return "" === ss ? [] : ss.split(" ")
    }

    function zs(ss) {
      if (null === ss) return 0;
      if (ss === us.j) return qs;
      if (ss === us.h) return ks;
      throw new Error(`"${ss}" is not what bloxdSky calls`)
    }

    function Os(ss) {
      const ws = {
        variantFlags: new Uint16Array(ns),
        hooks: new Uint8Array(ns * cs),
        moduleCodes: Array(ns).fill(""),
        reads: Array(2 * ns).fill("")
      };
      for (const Gs of ss) {
        const ss = ys(Gs.key),
          us = (ss, ws) => null === Gs.hooks.surface || Gs.reads.fragment.includes(ss) ? 0 : ws;
        ws.variantFlags[ss] = (Gs.sceneDepth ? Es : 0) | (Gs.movesVertices ? Ks : 0) | (Gs.sunShadow ? bs : 0) | (Gs.airShadow ? os : 0) | (Gs.discards ? Zs : 0) | us("localPosition", Us) | us("enchantSpeed", Ps) | us("enchantTier", xs) | zs(Gs.sky) | (Gs.noise ? Qs : 0) | (Gs.stars ? Ms : 0) | (Gs.texel ? ls : 0) | (Gs.skyCells ? Cs : 0), ws.hooks[ss * cs] = gs(Gs.hooks.vertex), ws.hooks[ss * cs + 1] = gs(Gs.hooks.surface), ws.hooks[ss * cs + 2] = gs(Gs.hooks.light), ws.moduleCodes[ss] = Gs.moduleCode, ws.reads[2 * ss] = Gs.reads.vertex.join(" "), ws.reads[2 * ss + 1] = Gs.reads.fragment.join(" ")
      }
      if (ss.some((ss => void 0 !== ss.retryModuleCode))) {
        const Gs = Array(ns).fill("");
        for (const ws of ss) Gs[ys(ws.key)] = ws.retryModuleCode ?? "";
        ws.moduleCodes.push(...Gs)
      }
      return ws
    }

    function Is(ss) {
      const {
        hooks: ws,
        moduleCodes: Gs,
        reads: Us
      } = ss;
      return Array.from(ss.variantFlags, ((ss, Ps) => {
        const xs = Ps * cs,
          ms = Gs[ns + Ps];
        return {
          key: Ds(Ps),
          hooks: {
            vertex: rs(ws[xs]),
            surface: rs(ws[xs + 1]),
            light: rs(ws[xs + 2])
          },
          moduleCode: Gs[Ps],
          sceneDepth: 0 !== (ss & Es),
          sunShadow: 0 !== (ss & bs),
          airShadow: 0 !== (ss & os),
          movesVertices: 0 !== (ss & Ks),
          discards: 0 !== (ss & Zs),
          sky: 0 !== (ss & qs) ? us.j : 0 !== (ss & ks) ? us.h : null,
          noise: 0 !== (ss & Qs),
          stars: 0 !== (ss & Ms),
          texel: 0 !== (ss & ls),
          skyCells: 0 !== (ss & Cs),
          skyCellReach: /fn bloxdCloudSignedDistance(Ahead)?\(/.test(Gs[Ps]),
          reads: {
            vertex: Fs(Us[2 * Ps]),
            fragment: Fs(Us[2 * Ps + 1])
          },
          ...ms ? {
            retryModuleCode: ms
          } : {}
        }
      }))
    }
  },
  40006: (ss, ws, Gs) => {
    Gs.d(ws, {
      A: () => Ks,
      D: () => bs,
      H: () => Es,
      J: () => Cs,
      M: () => Qs,
      P: () => Ms,
      T: () => ls,
      c: () => ns,
      g: () => us,
      h: () => ks,
      l: () => xs,
      n: () => ms,
      q: () => Zs,
      t: () => Us,
      w: () => cs,
      y: () => os
    });
    const us = 3,
      ns = 0,
      cs = 1,
      Es = 2,
      Ks = {
        uniform: 3,
        UU: 4,
        special: 5,
        volume: 6,
        sampler: 7,
        entities: 8,
        entityGrids: 9
      },
      bs = 10,
      os = {
        uniform: 11,
        cube: 12,
        sampler: 13,
        lookup: 22,
        lookupSampler: 23
      },
      Zs = {
        texture: 14,
        sampler: 15
      },
      Us = 256,
      Ps = "BloxdPackInputs",
      xs = "bloxdPackInputs",
      qs = [{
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
      ks = 80;

    function Qs() {
      const ss = qs.map((ss => {
          let {
            name: ws,
            type: Gs
          } = ss;
          return `    ${ws}: ${Gs},\n`
        })).join(""),
        ws = `@group(${us})`,
        Gs = Zs;
      return `struct ${Ps} {\n${ss}}\n${ws} @binding(${ns}) var<uniform> ${xs}: ${Ps};\n${ws} @binding(${Gs.texture}) var bloxdNoiseTexture: texture_2d<f32>;\n${ws} @binding(${Gs.sampler}) var bloxdNoiseSampler: sampler;\n`
    }

    function Ms() {
      const ss = new Uint8Array(Us * Us * 4);
      for (let ws = 0; ws < ss.length; ws++) {
        let Gs = ws ^ ws >>> 16;
        Gs = Math.imul(Gs, 2146121005), Gs ^= Gs >>> 15, Gs = Math.imul(Gs, 2221713035), ss[ws] = (Gs ^ Gs >>> 16) >>> 24
      }
      return ss
    }

    function ls(ss, ws) {
      const Gs = new DataView(ss, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0, ks),
        [us, ns, cs, Es, Ks, bs] = qs;
      Gs.setFloat32(us.offset, ws.seconds, !0), Gs.setUint32(ns.offset, ws.lit ? 1 : 0, !0);
      for (let os = 0; os < 3; os++) Gs.setInt32(cs.offset + 4 * os, ws.renderOffset[os], !0), Gs.setFloat32(Es.offset + 4 * os, ws.sunDirection[os], !0), Gs.setFloat32(Ks.offset + 4 * os, ws.eyePosition[os], !0), Gs.setFloat32(bs.offset + 4 * os, ws.shadowDirection[os], !0)
    }

    function Cs(ss) {
      const ws = new Uint32Array(Math.max(1, ss.length));
      return ss.forEach(((ss, Gs) => {
        let {
          id: us,
          rotation: ns
        } = ss;
        ws[Gs] = 65535 & us | (3 & ns) << 16
      })), ws
    }
    const ms = {
      off: 0,
      strict: 1,
      allow: 2
    }
  },
  8900: (ss, ws, Gs) => {
    Gs.d(ws, {
      b: () => us,
      e: () => cs,
      h: () => Es,
      j: () => ns,
      n: () => os,
      o: () => Zs,
      s: () => Ks,
      v: () => bs
    });
    const us = ["terrain", "liquid", "model", "sky"],
      ns = "bloxdSkyLight",
      cs = "bloxdSky",
      Es = "bloxdDefaultSkyLight";

    function Ks() {
      const ss = [];
      for (const ws of [!1, !0])
        for (const Gs of us) ss.push({
          strict: ws,
          program: Gs
        });
      return ss
    }

    function bs(ss) {
      return `${ss.strict?"strict":"allow"}.${ss.program}`
    }

    function os(ss) {
      return !ss.hooks.vertex && !ss.hooks.surface && !ss.hooks.light
    }

    function Zs(ss, ws) {
      return "off" !== ws && (null === ss || ss.some((ss => ss.key.strict === ("strict" === ws) && !os(ss))))
    }
  },
  56983: (ss, ws, Gs) => {
    Gs.r(ws), Gs.d(ws, {
      SHADER_PACK_INPUTS_BINDING: () => cs.c,
      SHADER_PACK_INPUTS_GROUP: () => cs.g,
      SHADER_PACK_INPUTS_SIZE: () => cs.h,
      SHADER_PACK_INPUTS_VAR: () => cs.l,
      SHADER_PACK_MODES: () => cs.n,
      SHADER_PACK_NOISE_BINDINGS: () => cs.q,
      SHADER_PACK_NOISE_SIZE: () => cs.t,
      SHADER_PACK_PROGRAMS: () => us.b,
      SHADER_PACK_SCENE_DEPTH_BINDING: () => cs.w,
      SHADER_PACK_SKY_BINDINGS: () => cs.y,
      SHADER_PACK_SUN_SHADOW_BINDINGS: () => cs.A,
      SHADER_PACK_SUN_SHADOW_MASK_BINDING: () => cs.D,
      SHADER_PACK_TEXTURES_BINDING: () => cs.H,
      SKY_ACCESSOR: () => us.e,
      SKY_DEFAULT_ACCESSOR: () => us.h,
      SKY_HOOK: () => us.j,
      encodeTextureLayers: () => cs.J,
      flattenVariants: () => ns.e,
      isVariantOff: () => us.n,
      packRunsIn: () => us.o,
      shaderPackInputsWgsl: () => cs.M,
      shaderPackNoiseTexels: () => cs.P,
      shaderPackVariantKeys: () => us.s,
      variantKeyId: () => us.v,
      writeShaderPackInputs: () => cs.T
    });
    var us = Gs(8900),
      ns = Gs(8892),
      cs = Gs(40006)
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);