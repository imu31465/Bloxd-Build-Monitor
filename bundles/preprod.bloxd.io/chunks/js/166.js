export const id = 166;
export const ids = [166];
export const modules = {
  9002: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => jt,
      i: () => lt,
      l: () => Dt,
      o: () => Bt
    });
    var Lt = ht(9011);
    const Rt = 8,
      At = 3,
      bt = 1,
      Ut = 2,
      Gt = 4,
      et = 8,
      kt = 16,
      mt = 32,
      Tt = 64,
      Ot = 128,
      rt = 256,
      ft = 512,
      Kt = 1024,
      it = 2048,
      qt = 16384,
      ot = 32768,
      It = ["", "bloxdTerrainVertex", "bloxdTerrainSurface", "bloxdTerrainLight", "bloxdLiquidVertex", "bloxdLiquidSurface", "bloxdLiquidLight", "bloxdModelVertex", "bloxdModelSurface", "bloxdModelLight", "bloxdDefaultSurface", "bloxdDefaultLight", Lt.j, Lt.g];

    function Qt(tt) {
      if (!tt) return 0;
      const pt = It.indexOf(tt);
      if (pt <= 0) throw new Error(`"${tt}" is not a shader pack hook function`);
      return pt
    }

    function Yt(tt) {
      if (0 === tt) return null;
      const pt = It[tt];
      if (void 0 === pt) throw new Error(`${tt} is not a shader pack hook function id`);
      return pt
    }

    function Bt(tt) {
      const pt = Lt.e.length;
      return {
        strict: tt >= pt,
        program: Lt.e[tt % pt]
      }
    }

    function Dt(tt) {
      return Number(tt.strict) * Lt.e.length + Lt.e.indexOf(tt.program)
    }

    function Mt(tt) {
      return "" === tt ? [] : tt.split(" ")
    }

    function Ct(tt) {
      if (null === tt) return 0;
      if (tt === Lt.j) return rt;
      if (tt === Lt.g) return ft;
      throw new Error(`"${tt}" is not what bloxdSky calls`)
    }

    function jt(tt) {
      const pt = {
        variantFlags: new Uint16Array(Rt),
        hooks: new Uint8Array(Rt * At),
        moduleCodes: Array(Rt).fill(""),
        reads: Array(2 * Rt).fill("")
      };
      for (const ht of tt) {
        const tt = Dt(ht.key),
          Lt = (tt, pt) => null === ht.hooks.surface || ht.reads.fragment.includes(tt) ? 0 : pt;
        pt.variantFlags[tt] = (ht.sceneDepth ? bt : 0) | (ht.movesVertices ? Ut : 0) | (ht.sunShadow ? Gt : 0) | (ht.airShadow ? et : 0) | (ht.discards ? kt : 0) | Lt("localPosition", mt) | Lt("enchantSpeed", Tt) | Lt("enchantTier", Ot) | Ct(ht.sky) | (ht.noise ? Kt : 0) | (ht.stars ? it : 0) | (ht.texel ? qt : 0) | (ht.skyCells ? ot : 0), pt.hooks[tt * At] = Qt(ht.hooks.vertex), pt.hooks[tt * At + 1] = Qt(ht.hooks.surface), pt.hooks[tt * At + 2] = Qt(ht.hooks.light), pt.moduleCodes[tt] = ht.moduleCode, pt.reads[2 * tt] = ht.reads.vertex.join(" "), pt.reads[2 * tt + 1] = ht.reads.fragment.join(" ")
      }
      if (tt.some((tt => void 0 !== tt.retryModuleCode))) {
        const ht = Array(Rt).fill("");
        for (const pt of tt) ht[Dt(pt.key)] = pt.retryModuleCode ?? "";
        pt.moduleCodes.push(...ht)
      }
      return pt
    }

    function lt(tt) {
      const {
        hooks: pt,
        moduleCodes: ht,
        reads: mt
      } = tt;
      return Array.from(tt.variantFlags, ((tt, Tt) => {
        const Ot = Tt * At,
          It = ht[Rt + Tt];
        return {
          key: Bt(Tt),
          hooks: {
            vertex: Yt(pt[Ot]),
            surface: Yt(pt[Ot + 1]),
            light: Yt(pt[Ot + 2])
          },
          moduleCode: ht[Tt],
          sceneDepth: 0 !== (tt & bt),
          sunShadow: 0 !== (tt & Gt),
          airShadow: 0 !== (tt & et),
          movesVertices: 0 !== (tt & Ut),
          discards: 0 !== (tt & kt),
          sky: 0 !== (tt & rt) ? Lt.j : 0 !== (tt & ft) ? Lt.g : null,
          noise: 0 !== (tt & Kt),
          stars: 0 !== (tt & it),
          texel: 0 !== (tt & qt),
          skyCells: 0 !== (tt & ot),
          skyCellReach: /fn bloxdCloudSignedDistance(Ahead)?\(/.test(ht[Tt]),
          reads: {
            vertex: Mt(mt[2 * Tt]),
            fragment: Mt(mt[2 * Tt + 1])
          },
          ...It ? {
            retryModuleCode: It
          } : {}
        }
      }))
    }
  },
  40143: (tt, pt, ht) => {
    ht.d(pt, {
      A: () => Ut,
      D: () => Gt,
      G: () => bt,
      J: () => ot,
      N: () => Kt,
      O: () => it,
      R: () => qt,
      b: () => Rt,
      d: () => Lt,
      h: () => ft,
      l: () => Ot,
      p: () => It,
      s: () => kt,
      t: () => mt,
      u: () => At,
      x: () => et
    });
    const Lt = 3,
      Rt = 0,
      At = 1,
      bt = 2,
      Ut = {
        uniform: 3,
        bO: 4,
        special: 5,
        volume: 6,
        sampler: 7,
        entities: 8,
        entityGrids: 9
      },
      Gt = 10,
      et = {
        uniform: 11,
        cube: 12,
        sampler: 13,
        lookup: 22,
        lookupSampler: 23
      },
      kt = {
        texture: 14,
        sampler: 15
      },
      mt = 256,
      Tt = "BloxdPackInputs",
      Ot = "bloxdPackInputs",
      rt = [{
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
      ft = 80;

    function Kt() {
      const tt = rt.map((tt => {
          let {
            name: pt,
            type: ht
          } = tt;
          return `    ${pt}: ${ht},\n`
        })).join(""),
        pt = `@group(${Lt})`,
        ht = kt;
      return `struct ${Tt} {\n${tt}}\n${pt} @binding(${Rt}) var<uniform> ${Ot}: ${Tt};\n${pt} @binding(${ht.texture}) var bloxdNoiseTexture: texture_2d<f32>;\n${pt} @binding(${ht.sampler}) var bloxdNoiseSampler: sampler;\n`
    }

    function it() {
      const tt = new Uint8Array(mt * mt * 4);
      for (let pt = 0; pt < tt.length; pt++) {
        let ht = pt ^ pt >>> 16;
        ht = Math.imul(ht, 2146121005), ht ^= ht >>> 15, ht = Math.imul(ht, 2221713035), tt[pt] = (ht ^ ht >>> 16) >>> 24
      }
      return tt
    }

    function qt(tt, pt) {
      const ht = new DataView(tt, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0, ft),
        [Lt, Rt, At, bt, Ut, Gt] = rt;
      ht.setFloat32(Lt.offset, pt.seconds, !0), ht.setUint32(Rt.offset, pt.lit ? 1 : 0, !0);
      for (let et = 0; et < 3; et++) ht.setInt32(At.offset + 4 * et, pt.renderOffset[et], !0), ht.setFloat32(bt.offset + 4 * et, pt.sunDirection[et], !0), ht.setFloat32(Ut.offset + 4 * et, pt.eyePosition[et], !0), ht.setFloat32(Gt.offset + 4 * et, pt.shadowDirection[et], !0)
    }

    function ot(tt) {
      const pt = new Uint32Array(Math.max(1, tt.length));
      return tt.forEach(((tt, ht) => {
        let {
          id: Lt,
          rotation: Rt
        } = tt;
        pt[ht] = 65535 & Lt | (3 & Rt) << 16
      })), pt
    }
    const It = {
      off: 0,
      strict: 1,
      allow: 2
    }
  },
  9011: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => Lt,
      f: () => At,
      g: () => bt,
      j: () => Rt,
      l: () => et,
      o: () => kt,
      r: () => Ut,
      t: () => Gt
    });
    const Lt = ["terrain", "liquid", "model", "sky"],
      Rt = "bloxdSkyLight",
      At = "bloxdSky",
      bt = "bloxdDefaultSkyLight";

    function Ut() {
      const tt = [];
      for (const pt of [!1, !0])
        for (const ht of Lt) tt.push({
          strict: pt,
          program: ht
        });
      return tt
    }

    function Gt(tt) {
      return `${tt.strict?"strict":"allow"}.${tt.program}`
    }

    function et(tt) {
      return !tt.hooks.vertex && !tt.hooks.surface && !tt.hooks.light
    }

    function kt(tt, pt) {
      return "off" !== pt && (null === tt || tt.some((tt => tt.key.strict === ("strict" === pt) && !et(tt))))
    }
  },
  57261: (tt, pt, ht) => {
    ht.r(pt), ht.d(pt, {
      SHADER_PACK_INPUTS_BINDING: () => At.b,
      SHADER_PACK_INPUTS_GROUP: () => At.d,
      SHADER_PACK_INPUTS_SIZE: () => At.h,
      SHADER_PACK_INPUTS_VAR: () => At.l,
      SHADER_PACK_MODES: () => At.p,
      SHADER_PACK_NOISE_BINDINGS: () => At.s,
      SHADER_PACK_NOISE_SIZE: () => At.t,
      SHADER_PACK_PROGRAMS: () => Lt.e,
      SHADER_PACK_SCENE_DEPTH_BINDING: () => At.u,
      SHADER_PACK_SKY_BINDINGS: () => At.x,
      SHADER_PACK_SUN_SHADOW_BINDINGS: () => At.A,
      SHADER_PACK_SUN_SHADOW_MASK_BINDING: () => At.D,
      SHADER_PACK_TEXTURES_BINDING: () => At.G,
      SKY_ACCESSOR: () => Lt.f,
      SKY_DEFAULT_ACCESSOR: () => Lt.g,
      SKY_HOOK: () => Lt.j,
      encodeTextureLayers: () => At.J,
      flattenVariants: () => Rt.e,
      isVariantOff: () => Lt.l,
      packRunsIn: () => Lt.o,
      shaderPackInputsWgsl: () => At.N,
      shaderPackNoiseTexels: () => At.O,
      shaderPackVariantKeys: () => Lt.r,
      variantKeyId: () => Lt.t,
      writeShaderPackInputs: () => At.R
    });
    var Lt = ht(9011),
      Rt = ht(9002),
      At = ht(40143)
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);