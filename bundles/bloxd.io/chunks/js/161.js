export const id = 161;
export const ids = [161];
export const modules = {
  7849: (ee, Me, Pe) => {
    Pe.d(Me, {
      c: () => Ae,
      e: () => ae,
      h: () => be,
      l: () => De
    });
    var Be = Pe(7852);
    const fe = 8,
      Ee = 3,
      Ne = 1,
      Qe = 2,
      Fe = 4,
      ge = 8,
      Ue = 16,
      Ke = 32,
      ke = 64,
      ie = 128,
      de = 256,
      me = 512,
      Oe = 1024,
      Re = 2048,
      ue = 16384,
      Ze = 32768,
      Se = ["", "bloxdTerrainVertex", "bloxdTerrainSurface", "bloxdTerrainLight", "bloxdLiquidVertex", "bloxdLiquidSurface", "bloxdLiquidLight", "bloxdModelVertex", "bloxdModelSurface", "bloxdModelLight", "bloxdDefaultSurface", "bloxdDefaultLight", Be.g, Be.e];

    function re(ee) {
      if (!ee) return 0;
      const Me = Se.indexOf(ee);
      if (Me <= 0) throw new Error(`"${ee}" is not a shader pack hook function`);
      return Me
    }

    function Ie(ee) {
      if (0 === ee) return null;
      const Me = Se[ee];
      if (void 0 === Me) throw new Error(`${ee} is not a shader pack hook function id`);
      return Me
    }

    function De(ee) {
      const Me = Be.b.length;
      return {
        strict: ee >= Me,
        program: Be.b[ee % Me]
      }
    }

    function be(ee) {
      return Number(ee.strict) * Be.b.length + Be.b.indexOf(ee.program)
    }

    function ve(ee) {
      return "" === ee ? [] : ee.split(" ")
    }

    function ne(ee) {
      if (null === ee) return 0;
      if (ee === Be.g) return de;
      if (ee === Be.e) return me;
      throw new Error(`"${ee}" is not what bloxdSky calls`)
    }

    function Ae(ee) {
      const Me = {
        variantFlags: new Uint16Array(fe),
        hooks: new Uint8Array(fe * Ee),
        moduleCodes: Array(fe).fill(""),
        reads: Array(2 * fe).fill("")
      };
      for (const Pe of ee) {
        const ee = be(Pe.key),
          Be = (ee, Me) => null === Pe.hooks.surface || Pe.reads.fragment.includes(ee) ? 0 : Me;
        Me.variantFlags[ee] = (Pe.sceneDepth ? Ne : 0) | (Pe.movesVertices ? Qe : 0) | (Pe.sunShadow ? Fe : 0) | (Pe.airShadow ? ge : 0) | (Pe.discards ? Ue : 0) | Be("localPosition", Ke) | Be("enchantSpeed", ke) | Be("enchantTier", ie) | ne(Pe.sky) | (Pe.noise ? Oe : 0) | (Pe.stars ? Re : 0) | (Pe.texel ? ue : 0) | (Pe.skyCells ? Ze : 0), Me.hooks[ee * Ee] = re(Pe.hooks.vertex), Me.hooks[ee * Ee + 1] = re(Pe.hooks.surface), Me.hooks[ee * Ee + 2] = re(Pe.hooks.light), Me.moduleCodes[ee] = Pe.moduleCode, Me.reads[2 * ee] = Pe.reads.vertex.join(" "), Me.reads[2 * ee + 1] = Pe.reads.fragment.join(" ")
      }
      return Me
    }

    function ae(ee) {
      const {
        hooks: Me,
        moduleCodes: Pe,
        reads: fe
      } = ee;
      return Array.from(ee.variantFlags, ((ee, Ke) => {
        const ke = Ke * Ee;
        return {
          key: De(Ke),
          hooks: {
            vertex: Ie(Me[ke]),
            surface: Ie(Me[ke + 1]),
            light: Ie(Me[ke + 2])
          },
          moduleCode: Pe[Ke],
          sceneDepth: 0 !== (ee & Ne),
          sunShadow: 0 !== (ee & Fe),
          airShadow: 0 !== (ee & ge),
          movesVertices: 0 !== (ee & Qe),
          discards: 0 !== (ee & Ue),
          sky: 0 !== (ee & de) ? Be.g : 0 !== (ee & me) ? Be.e : null,
          noise: 0 !== (ee & Oe),
          stars: 0 !== (ee & Re),
          texel: 0 !== (ee & ue),
          skyCells: 0 !== (ee & Ze),
          skyCellReach: /fn bloxdCloudSignedDistance(Ahead)?\(/.test(Pe[Ke]),
          reads: {
            vertex: ve(fe[2 * Ke]),
            fragment: ve(fe[2 * Ke + 1])
          }
        }
      }))
    }
  },
  38744: (ee, Me, Pe) => {
    Pe.d(Me, {
      B: () => Fe,
      D: () => Ne,
      E: () => Ze,
      F: () => Oe,
      H: () => Re,
      J: () => ue,
      b: () => fe,
      d: () => Be,
      e: () => me,
      g: () => ie,
      k: () => Se,
      n: () => Ue,
      r: () => Ke,
      t: () => Ee,
      u: () => ge,
      x: () => Qe
    });
    const Be = 3,
      fe = 0,
      Ee = 1,
      Ne = 2,
      Qe = {
        uniform: 3,
        Hk: 4,
        special: 5,
        volume: 6,
        sampler: 7,
        entities: 8,
        entityGrids: 9
      },
      Fe = 10,
      ge = {
        uniform: 11,
        cube: 12,
        sampler: 13,
        lookup: 22,
        lookupSampler: 23
      },
      Ue = {
        texture: 14,
        sampler: 15
      },
      Ke = 256,
      ke = "BloxdPackInputs",
      ie = "bloxdPackInputs",
      de = [{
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
      me = 80;

    function Oe() {
      const ee = de.map((ee => {
          let {
            name: Me,
            type: Pe
          } = ee;
          return `    ${Me}: ${Pe},\n`
        })).join(""),
        Me = `@group(${Be})`,
        Pe = Ue;
      return `struct ${ke} {\n${ee}}\n${Me} @binding(${fe}) var<uniform> ${ie}: ${ke};\n${Me} @binding(${Pe.texture}) var bloxdNoiseTexture: texture_2d<f32>;\n${Me} @binding(${Pe.sampler}) var bloxdNoiseSampler: sampler;\n`
    }

    function Re() {
      const ee = new Uint8Array(Ke * Ke * 4);
      for (let Me = 0; Me < ee.length; Me++) {
        let Pe = Me ^ Me >>> 16;
        Pe = Math.imul(Pe, 2146121005), Pe ^= Pe >>> 15, Pe = Math.imul(Pe, 2221713035), ee[Me] = (Pe ^ Pe >>> 16) >>> 24
      }
      return ee
    }

    function ue(ee, Me) {
      const Pe = new DataView(ee, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0, me),
        [Be, fe, Ee, Ne, Qe, Fe] = de;
      Pe.setFloat32(Be.offset, Me.seconds, !0), Pe.setUint32(fe.offset, Me.lit ? 1 : 0, !0);
      for (let ge = 0; ge < 3; ge++) Pe.setInt32(Ee.offset + 4 * ge, Me.renderOffset[ge], !0), Pe.setFloat32(Ne.offset + 4 * ge, Me.sunDirection[ge], !0), Pe.setFloat32(Qe.offset + 4 * ge, Me.eyePosition[ge], !0), Pe.setFloat32(Fe.offset + 4 * ge, Me.shadowDirection[ge], !0)
    }

    function Ze(ee) {
      const Me = new Uint32Array(Math.max(1, ee.length));
      return ee.forEach(((ee, Pe) => {
        let {
          id: Be,
          rotation: fe
        } = ee;
        Me[Pe] = 65535 & Be | (3 & fe) << 16
      })), Me
    }
    const Se = {
      off: 0,
      strict: 1,
      allow: 2
    }
  },
  7852: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => Be,
      d: () => Ee,
      e: () => Ne,
      g: () => fe,
      i: () => ge,
      m: () => Ue,
      n: () => Qe,
      p: () => Fe
    });
    const Be = ["terrain", "liquid", "model", "sky"],
      fe = "bloxdSkyLight",
      Ee = "bloxdSky",
      Ne = "bloxdDefaultSkyLight";

    function Qe() {
      const ee = [];
      for (const Me of [!1, !0])
        for (const Pe of Be) ee.push({
          strict: Me,
          program: Pe
        });
      return ee
    }

    function Fe(ee) {
      return `${ee.strict?"strict":"allow"}.${ee.program}`
    }

    function ge(ee) {
      return !ee.hooks.vertex && !ee.hooks.surface && !ee.hooks.light
    }

    function Ue(ee, Me) {
      return "off" !== Me && (null === ee || ee.some((ee => ee.key.strict === ("strict" === Me) && !ge(ee))))
    }
  },
  54900: (ee, Me, Pe) => {
    Pe.r(Me), Pe.d(Me, {
      SHADER_PACK_INPUTS_BINDING: () => Ee.b,
      SHADER_PACK_INPUTS_GROUP: () => Ee.d,
      SHADER_PACK_INPUTS_SIZE: () => Ee.e,
      SHADER_PACK_INPUTS_VAR: () => Ee.g,
      SHADER_PACK_MODES: () => Ee.k,
      SHADER_PACK_NOISE_BINDINGS: () => Ee.n,
      SHADER_PACK_NOISE_SIZE: () => Ee.r,
      SHADER_PACK_PROGRAMS: () => Be.b,
      SHADER_PACK_SCENE_DEPTH_BINDING: () => Ee.t,
      SHADER_PACK_SKY_BINDINGS: () => Ee.u,
      SHADER_PACK_SUN_SHADOW_BINDINGS: () => Ee.x,
      SHADER_PACK_SUN_SHADOW_MASK_BINDING: () => Ee.B,
      SHADER_PACK_TEXTURES_BINDING: () => Ee.D,
      SKY_ACCESSOR: () => Be.d,
      SKY_DEFAULT_ACCESSOR: () => Be.e,
      SKY_HOOK: () => Be.g,
      encodeTextureLayers: () => Ee.E,
      flattenVariants: () => fe.c,
      isVariantOff: () => Be.i,
      packRunsIn: () => Be.m,
      shaderPackInputsWgsl: () => Ee.F,
      shaderPackNoiseTexels: () => Ee.H,
      shaderPackVariantKeys: () => Be.n,
      variantKeyId: () => Be.p,
      writeShaderPackInputs: () => Ee.J
    });
    var Be = Pe(7852),
      fe = Pe(7849),
      Ee = Pe(38744)
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);