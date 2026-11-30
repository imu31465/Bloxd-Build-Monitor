export const id = 158;
export const ids = [158];
export const modules = {
  7806: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => Ns,
      f: () => cs,
      h: () => es,
      j: () => ys
    });
    var Ts = fs(7812);
    const ws = 6,
      Ds = 3,
      Ks = 1,
      ls = 2,
      Fs = 4,
      vs = 8,
      Us = 16,
      Hs = 32,
      as = 64,
      Bs = 128,
      Os = ["", "bloxdTerrainVertex", "bloxdTerrainSurface", "bloxdTerrainLight", "bloxdLiquidVertex", "bloxdLiquidSurface", "bloxdLiquidLight", "bloxdModelVertex", "bloxdModelSurface", "bloxdModelLight", "bloxdDefaultSurface", "bloxdDefaultLight"];

    function As(ss) {
      if (!ss) return 0;
      const Qs = Os.indexOf(ss);
      if (Qs <= 0) throw new Error(`"${ss}" is not a shader pack hook function`);
      return Qs
    }

    function Ms(ss) {
      if (0 === ss) return null;
      const Qs = Os[ss];
      if (void 0 === Qs) throw new Error(`${ss} is not a shader pack hook function id`);
      return Qs
    }

    function ys(ss) {
      const Qs = Ts.b.length;
      return {
        strict: ss >= Qs,
        program: Ts.b[ss % Qs]
      }
    }

    function es(ss) {
      return Number(ss.strict) * Ts.b.length + Ts.b.indexOf(ss.program)
    }

    function ns(ss) {
      return "" === ss ? [] : ss.split(" ")
    }

    function Ns(ss) {
      const Qs = {
        variantFlags: new Uint8Array(ws),
        hooks: new Uint8Array(ws * Ds),
        moduleCodes: Array(ws).fill(""),
        reads: Array(2 * ws).fill("")
      };
      for (const fs of ss) {
        const ss = es(fs.key),
          Ts = (ss, Qs) => null === fs.hooks.surface || fs.reads.fragment.includes(ss) ? 0 : Qs;
        Qs.variantFlags[ss] = (fs.sceneDepth ? Ks : 0) | (fs.movesVertices ? ls : 0) | (fs.sunShadow ? Fs : 0) | (fs.airShadow ? vs : 0) | (fs.discards ? Us : 0) | Ts("localPosition", Hs) | Ts("enchantSpeed", as) | Ts("enchantTier", Bs), Qs.hooks[ss * Ds] = As(fs.hooks.vertex), Qs.hooks[ss * Ds + 1] = As(fs.hooks.surface), Qs.hooks[ss * Ds + 2] = As(fs.hooks.light), Qs.moduleCodes[ss] = fs.moduleCode, Qs.reads[2 * ss] = fs.reads.vertex.join(" "), Qs.reads[2 * ss + 1] = fs.reads.fragment.join(" ")
      }
      return Qs
    }

    function cs(ss) {
      const {
        hooks: Qs,
        moduleCodes: fs,
        reads: Ts
      } = ss;
      return Array.from(ss.variantFlags, ((ss, ws) => {
        const Hs = ws * Ds;
        return {
          key: ys(ws),
          hooks: {
            vertex: Ms(Qs[Hs]),
            surface: Ms(Qs[Hs + 1]),
            light: Ms(Qs[Hs + 2])
          },
          moduleCode: fs[ws],
          sceneDepth: 0 !== (ss & Ks),
          sunShadow: 0 !== (ss & Fs),
          airShadow: 0 !== (ss & vs),
          movesVertices: 0 !== (ss & ls),
          discards: 0 !== (ss & Us),
          reads: {
            vertex: ns(Ts[2 * ws]),
            fragment: ns(Ts[2 * ws + 1])
          }
        }
      }))
    }
  },
  38297: (ss, Qs, fs) => {
    fs.d(Qs, {
      B: () => Bs,
      C: () => Os,
      d: () => ws,
      f: () => Ts,
      g: () => as,
      k: () => Us,
      o: () => Ms,
      q: () => Ds,
      s: () => ls,
      v: () => Fs,
      y: () => Ks,
      z: () => As
    });
    const Ts = 3,
      ws = 0,
      Ds = 1,
      Ks = 2,
      ls = {
        uniform: 3,
        Wa: 4,
        special: 5,
        volume: 6,
        sampler: 7,
        entities: 8,
        entityGrids: 9
      },
      Fs = 10,
      vs = "BloxdPackInputs",
      Us = "bloxdPackInputs",
      Hs = [{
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
      as = 80;

    function Bs() {
      const ss = Hs.map((ss => {
        let {
          name: Qs,
          type: fs
        } = ss;
        return `    ${Qs}: ${fs},\n`
      })).join("");
      return `struct ${vs} {\n${ss}}\n@group(${Ts}) @binding(${ws}) var<uniform> ${Us}: ${vs};\n`
    }

    function Os(ss, Qs) {
      const fs = new DataView(ss, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0, as),
        [Ts, ws, Ds, Ks, ls, Fs] = Hs;
      fs.setFloat32(Ts.offset, Qs.seconds, !0), fs.setUint32(ws.offset, Qs.lit ? 1 : 0, !0);
      for (let vs = 0; vs < 3; vs++) fs.setInt32(Ds.offset + 4 * vs, Qs.renderOffset[vs], !0), fs.setFloat32(Ks.offset + 4 * vs, Qs.wfs[vs], !0), fs.setFloat32(ls.offset + 4 * vs, Qs.eyePosition[vs], !0), fs.setFloat32(Fs.offset + 4 * vs, Qs.shadowDirection[vs], !0)
    }

    function As(ss) {
      const Qs = new Uint32Array(Math.max(1, ss.length));
      return ss.forEach(((ss, fs) => {
        let {
          id: Ts,
          rotation: ws
        } = ss;
        Qs[fs] = 65535 & Ts | (3 & ws) << 16
      })), Qs
    }
    const Ms = {
      off: 0,
      strict: 1,
      allow: 2
    }
  },
  7812: (ss, Qs, fs) => {
    fs.d(Qs, {
      b: () => Ts,
      d: () => Ks,
      g: () => ls,
      k: () => ws,
      n: () => Ds
    });
    const Ts = ["terrain", "liquid", "model"];

    function ws() {
      const ss = [];
      for (const Qs of [!1, !0])
        for (const fs of Ts) ss.push({
          strict: Qs,
          program: fs
        });
      return ss
    }

    function Ds(ss) {
      return `${ss.strict?"strict":"allow"}.${ss.program}`
    }

    function Ks(ss) {
      return !ss.hooks.vertex && !ss.hooks.surface && !ss.hooks.light
    }

    function ls(ss, Qs) {
      return "off" !== Qs && (null === ss || ss.some((ss => ss.key.strict === ("strict" === Qs) && !Ks(ss))))
    }
  },
  54077: (ss, Qs, fs) => {
    fs.r(Qs), fs.d(Qs, {
      SHADER_PACK_INPUTS_BINDING: () => Ds.d,
      SHADER_PACK_INPUTS_GROUP: () => Ds.f,
      SHADER_PACK_INPUTS_SIZE: () => Ds.g,
      SHADER_PACK_INPUTS_VAR: () => Ds.k,
      SHADER_PACK_MODES: () => Ds.o,
      SHADER_PACK_PROGRAMS: () => Ts.b,
      SHADER_PACK_SCENE_DEPTH_BINDING: () => Ds.q,
      SHADER_PACK_SUN_SHADOW_BINDINGS: () => Ds.s,
      SHADER_PACK_SUN_SHADOW_MASK_BINDING: () => Ds.v,
      SHADER_PACK_TEXTURES_BINDING: () => Ds.y,
      encodeTextureLayers: () => Ds.z,
      flattenVariants: () => ws.d,
      isVariantOff: () => Ts.d,
      packRunsIn: () => Ts.g,
      shaderPackInputsWgsl: () => Ds.B,
      shaderPackVariantKeys: () => Ts.k,
      variantKeyId: () => Ts.n,
      writeShaderPackInputs: () => Ds.C
    });
    var Ts = fs(7812),
      ws = fs(7806),
      Ds = fs(38297)
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);