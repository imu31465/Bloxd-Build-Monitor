export const id = 166;
export const ids = [166];
export const modules = {
  8654: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => eb,
      f: () => Kb,
      i: () => Pb,
      k: () => zb
    });
    var Yb = Qb(8663);
    const Vb = 8,
      Hb = 3,
      Sb = 1,
      rb = 2,
      fb = 4,
      mb = 8,
      Ab = 16,
      Fb = 32,
      wb = 64,
      Xb = 128,
      Gb = 256,
      Tb = 512,
      kb = 1024,
      ib = 2048,
      ab = 16384,
      lb = 32768,
      Nb = ["", "bloxdTerrainVertex", "bloxdTerrainSurface", "bloxdTerrainLight", "bloxdLiquidVertex", "bloxdLiquidSurface", "bloxdLiquidLight", "bloxdModelVertex", "bloxdModelSurface", "bloxdModelLight", "bloxdDefaultSurface", "bloxdDefaultLight", Yb.l, Yb.h];

    function sb(bb) {
      if (!bb) return 0;
      const Lb = Nb.indexOf(bb);
      if (Lb <= 0) throw new Error(`"${bb}" is not a shader pack hook function`);
      return Lb
    }

    function xb(bb) {
      if (0 === bb) return null;
      const Lb = Nb[bb];
      if (void 0 === Lb) throw new Error(`${bb} is not a shader pack hook function id`);
      return Lb
    }

    function zb(bb) {
      const Lb = Yb.c.length;
      return {
        strict: bb >= Lb,
        program: Yb.c[bb % Lb]
      }
    }

    function Pb(bb) {
      return Number(bb.strict) * Yb.c.length + Yb.c.indexOf(bb.program)
    }

    function gb(bb) {
      return "" === bb ? [] : bb.split(" ")
    }

    function Jb(bb) {
      if (null === bb) return 0;
      if (bb === Yb.l) return Gb;
      if (bb === Yb.h) return Tb;
      throw new Error(`"${bb}" is not what bloxdSky calls`)
    }

    function eb(bb) {
      const Lb = {
        variantFlags: new Uint16Array(Vb),
        hooks: new Uint8Array(Vb * Hb),
        moduleCodes: Array(Vb).fill(""),
        reads: Array(2 * Vb).fill("")
      };
      for (const Qb of bb) {
        const bb = Pb(Qb.key),
          Yb = (bb, Lb) => null === Qb.hooks.surface || Qb.reads.fragment.includes(bb) ? 0 : Lb;
        Lb.variantFlags[bb] = (Qb.sceneDepth ? Sb : 0) | (Qb.movesVertices ? rb : 0) | (Qb.sunShadow ? fb : 0) | (Qb.airShadow ? mb : 0) | (Qb.discards ? Ab : 0) | Yb("localPosition", Fb) | Yb("enchantSpeed", wb) | Yb("enchantTier", Xb) | Jb(Qb.sky) | (Qb.noise ? kb : 0) | (Qb.stars ? ib : 0) | (Qb.texel ? ab : 0) | (Qb.skyCells ? lb : 0), Lb.hooks[bb * Hb] = sb(Qb.hooks.vertex), Lb.hooks[bb * Hb + 1] = sb(Qb.hooks.surface), Lb.hooks[bb * Hb + 2] = sb(Qb.hooks.light), Lb.moduleCodes[bb] = Qb.moduleCode, Lb.reads[2 * bb] = Qb.reads.vertex.join(" "), Lb.reads[2 * bb + 1] = Qb.reads.fragment.join(" ")
      }
      if (bb.some((bb => void 0 !== bb.retryModuleCode))) {
        const Qb = Array(Vb).fill("");
        for (const Lb of bb) Qb[Pb(Lb.key)] = Lb.retryModuleCode ?? "";
        Lb.moduleCodes.push(...Qb)
      }
      return Lb
    }

    function Kb(bb) {
      const {
        hooks: Lb,
        moduleCodes: Qb,
        reads: Fb
      } = bb;
      return Array.from(bb.variantFlags, ((bb, wb) => {
        const Xb = wb * Hb,
          Nb = Qb[Vb + wb];
        return {
          key: zb(wb),
          hooks: {
            vertex: xb(Lb[Xb]),
            surface: xb(Lb[Xb + 1]),
            light: xb(Lb[Xb + 2])
          },
          moduleCode: Qb[wb],
          sceneDepth: 0 !== (bb & Sb),
          sunShadow: 0 !== (bb & fb),
          airShadow: 0 !== (bb & mb),
          movesVertices: 0 !== (bb & rb),
          discards: 0 !== (bb & Ab),
          sky: 0 !== (bb & Gb) ? Yb.l : 0 !== (bb & Tb) ? Yb.h : null,
          noise: 0 !== (bb & kb),
          stars: 0 !== (bb & ib),
          texel: 0 !== (bb & ab),
          skyCells: 0 !== (bb & lb),
          skyCellReach: /fn bloxdCloudSignedDistance(Ahead)?\(/.test(Qb[wb]),
          reads: {
            vertex: gb(Fb[2 * wb]),
            fragment: gb(Fb[2 * wb + 1])
          },
          ...Nb ? {
            retryModuleCode: Nb
          } : {}
        }
      }))
    }
  },
  39531: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      B: () => fb,
      F: () => Sb,
      I: () => lb,
      M: () => kb,
      Q: () => ib,
      S: () => ab,
      d: () => Vb,
      h: () => Yb,
      i: () => Tb,
      m: () => Xb,
      n: () => Nb,
      q: () => Ab,
      r: () => Fb,
      v: () => Hb,
      x: () => mb,
      y: () => rb
    });
    const Yb = 3,
      Vb = 0,
      Hb = 1,
      Sb = 2,
      rb = {
        uniform: 3,
        Uw: 4,
        special: 5,
        volume: 6,
        sampler: 7,
        entities: 8,
        entityGrids: 9
      },
      fb = 10,
      mb = {
        uniform: 11,
        cube: 12,
        sampler: 13,
        lookup: 22,
        lookupSampler: 23
      },
      Ab = {
        texture: 14,
        sampler: 15
      },
      Fb = 256,
      wb = "BloxdPackInputs",
      Xb = "bloxdPackInputs",
      Gb = [{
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
      Tb = 80;

    function kb() {
      const bb = Gb.map((bb => {
          let {
            name: Lb,
            type: Qb
          } = bb;
          return `    ${Lb}: ${Qb},\n`
        })).join(""),
        Lb = `@group(${Yb})`,
        Qb = Ab;
      return `struct ${wb} {\n${bb}}\n${Lb} @binding(${Vb}) var<uniform> ${Xb}: ${wb};\n${Lb} @binding(${Qb.texture}) var bloxdNoiseTexture: texture_2d<f32>;\n${Lb} @binding(${Qb.sampler}) var bloxdNoiseSampler: sampler;\n`
    }

    function ib() {
      const bb = new Uint8Array(Fb * Fb * 4);
      for (let Lb = 0; Lb < bb.length; Lb++) {
        let Qb = Lb ^ Lb >>> 16;
        Qb = Math.imul(Qb, 2146121005), Qb ^= Qb >>> 15, Qb = Math.imul(Qb, 2221713035), bb[Lb] = (Qb ^ Qb >>> 16) >>> 24
      }
      return bb
    }

    function ab(bb, Lb) {
      const Qb = new DataView(bb, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0, Tb),
        [Yb, Vb, Hb, Sb, rb, fb] = Gb;
      Qb.setFloat32(Yb.offset, Lb.seconds, !0), Qb.setUint32(Vb.offset, Lb.lit ? 1 : 0, !0);
      for (let mb = 0; mb < 3; mb++) Qb.setInt32(Hb.offset + 4 * mb, Lb.renderOffset[mb], !0), Qb.setFloat32(Sb.offset + 4 * mb, Lb.sunDirection[mb], !0), Qb.setFloat32(rb.offset + 4 * mb, Lb.eyePosition[mb], !0), Qb.setFloat32(fb.offset + 4 * mb, Lb.shadowDirection[mb], !0)
    }

    function lb(bb) {
      const Lb = new Uint32Array(Math.max(1, bb.length));
      return bb.forEach(((bb, Qb) => {
        let {
          id: Yb,
          rotation: Vb
        } = bb;
        Lb[Qb] = 65535 & Yb | (3 & Vb) << 16
      })), Lb
    }
    const Nb = {
      off: 0,
      strict: 1,
      allow: 2
    }
  },
  8663: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => Yb,
      g: () => Hb,
      h: () => Sb,
      l: () => Vb,
      n: () => mb,
      o: () => Ab,
      p: () => rb,
      t: () => fb
    });
    const Yb = ["terrain", "liquid", "model", "sky"],
      Vb = "bloxdSkyLight",
      Hb = "bloxdSky",
      Sb = "bloxdDefaultSkyLight";

    function rb() {
      const bb = [];
      for (const Lb of [!1, !0])
        for (const Qb of Yb) bb.push({
          strict: Lb,
          program: Qb
        });
      return bb
    }

    function fb(bb) {
      return `${bb.strict?"strict":"allow"}.${bb.program}`
    }

    function mb(bb) {
      return !bb.hooks.vertex && !bb.hooks.surface && !bb.hooks.light
    }

    function Ab(bb, Lb) {
      return "off" !== Lb && (null === bb || bb.some((bb => bb.key.strict === ("strict" === Lb) && !mb(bb))))
    }
  },
  56716: (bb, Lb, Qb) => {
    Qb.r(Lb), Qb.d(Lb, {
      SHADER_PACK_INPUTS_BINDING: () => Hb.d,
      SHADER_PACK_INPUTS_GROUP: () => Hb.h,
      SHADER_PACK_INPUTS_SIZE: () => Hb.i,
      SHADER_PACK_INPUTS_VAR: () => Hb.m,
      SHADER_PACK_MODES: () => Hb.n,
      SHADER_PACK_NOISE_BINDINGS: () => Hb.q,
      SHADER_PACK_NOISE_SIZE: () => Hb.r,
      SHADER_PACK_PROGRAMS: () => Yb.c,
      SHADER_PACK_SCENE_DEPTH_BINDING: () => Hb.v,
      SHADER_PACK_SKY_BINDINGS: () => Hb.x,
      SHADER_PACK_SUN_SHADOW_BINDINGS: () => Hb.y,
      SHADER_PACK_SUN_SHADOW_MASK_BINDING: () => Hb.B,
      SHADER_PACK_TEXTURES_BINDING: () => Hb.F,
      SKY_ACCESSOR: () => Yb.g,
      SKY_DEFAULT_ACCESSOR: () => Yb.h,
      SKY_HOOK: () => Yb.l,
      encodeTextureLayers: () => Hb.I,
      flattenVariants: () => Vb.c,
      isVariantOff: () => Yb.n,
      packRunsIn: () => Yb.o,
      shaderPackInputsWgsl: () => Hb.M,
      shaderPackNoiseTexels: () => Hb.Q,
      shaderPackVariantKeys: () => Yb.p,
      variantKeyId: () => Yb.t,
      writeShaderPackInputs: () => Hb.S
    });
    var Yb = Qb(8663),
      Vb = Qb(8654),
      Hb = Qb(39531)
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);