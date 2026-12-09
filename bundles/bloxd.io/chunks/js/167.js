export const id = 167;
export const ids = [167];
export const modules = {
  8669: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => te,
      c: () => Be,
      e: () => Ge,
      i: () => he
    });
    var le = je(8677);
    const Me = 8,
      ae = 3,
      Re = 1,
      ne = 2,
      Ye = 4,
      re = 8,
      oe = 16,
      Ke = 32,
      ie = 64,
      Ae = 128,
      we = 256,
      fe = 512,
      Ne = 1024,
      Pe = 2048,
      me = 16384,
      pe = 32768,
      ce = ["", "bloxdTerrainVertex", "bloxdTerrainSurface", "bloxdTerrainLight", "bloxdLiquidVertex", "bloxdLiquidSurface", "bloxdLiquidLight", "bloxdModelVertex", "bloxdModelSurface", "bloxdModelLight", "bloxdDefaultSurface", "bloxdDefaultLight", le.m, le.k];

    function ve(ee) {
      if (!ee) return 0;
      const Qe = ce.indexOf(ee);
      if (Qe <= 0) throw new Error(`"${ee}" is not a shader pack hook function`);
      return Qe
    }

    function Se(ee) {
      if (0 === ee) return null;
      const Qe = ce[ee];
      if (void 0 === Qe) throw new Error(`${ee} is not a shader pack hook function id`);
      return Qe
    }

    function he(ee) {
      const Qe = le.e.length;
      return {
        strict: ee >= Qe,
        program: le.e[ee % Qe]
      }
    }

    function Ge(ee) {
      return Number(ee.strict) * le.e.length + le.e.indexOf(ee.program)
    }

    function Fe(ee) {
      return "" === ee ? [] : ee.split(" ")
    }

    function ge(ee) {
      if (null === ee) return 0;
      if (ee === le.m) return we;
      if (ee === le.k) return fe;
      throw new Error(`"${ee}" is not what bloxdSky calls`)
    }

    function te(ee) {
      const Qe = {
        variantFlags: new Uint16Array(Me),
        hooks: new Uint8Array(Me * ae),
        moduleCodes: Array(Me).fill(""),
        reads: Array(2 * Me).fill("")
      };
      for (const je of ee) {
        const ee = Ge(je.key),
          le = (ee, Qe) => null === je.hooks.surface || je.reads.fragment.includes(ee) ? 0 : Qe;
        Qe.variantFlags[ee] = (je.sceneDepth ? Re : 0) | (je.movesVertices ? ne : 0) | (je.sunShadow ? Ye : 0) | (je.airShadow ? re : 0) | (je.discards ? oe : 0) | le("localPosition", Ke) | le("enchantSpeed", ie) | le("enchantTier", Ae) | ge(je.sky) | (je.noise ? Ne : 0) | (je.stars ? Pe : 0) | (je.texel ? me : 0) | (je.skyCells ? pe : 0), Qe.hooks[ee * ae] = ve(je.hooks.vertex), Qe.hooks[ee * ae + 1] = ve(je.hooks.surface), Qe.hooks[ee * ae + 2] = ve(je.hooks.light), Qe.moduleCodes[ee] = je.moduleCode, Qe.reads[2 * ee] = je.reads.vertex.join(" "), Qe.reads[2 * ee + 1] = je.reads.fragment.join(" ")
      }
      if (ee.some((ee => void 0 !== ee.retryModuleCode))) {
        const je = Array(Me).fill("");
        for (const Qe of ee) je[Ge(Qe.key)] = Qe.retryModuleCode ?? "";
        Qe.moduleCodes.push(...je)
      }
      return Qe
    }

    function Be(ee) {
      const {
        hooks: Qe,
        moduleCodes: je,
        reads: Ke
      } = ee;
      return Array.from(ee.variantFlags, ((ee, ie) => {
        const Ae = ie * ae,
          ce = je[Me + ie];
        return {
          key: he(ie),
          hooks: {
            vertex: Se(Qe[Ae]),
            surface: Se(Qe[Ae + 1]),
            light: Se(Qe[Ae + 2])
          },
          moduleCode: je[ie],
          sceneDepth: 0 !== (ee & Re),
          sunShadow: 0 !== (ee & Ye),
          airShadow: 0 !== (ee & re),
          movesVertices: 0 !== (ee & ne),
          discards: 0 !== (ee & oe),
          sky: 0 !== (ee & we) ? le.m : 0 !== (ee & fe) ? le.k : null,
          noise: 0 !== (ee & Ne),
          stars: 0 !== (ee & Pe),
          texel: 0 !== (ee & me),
          skyCells: 0 !== (ee & pe),
          skyCellReach: /fn bloxdCloudSignedDistance(Ahead)?\(/.test(je[ie]),
          reads: {
            vertex: Fe(Ke[2 * ie]),
            fragment: Fe(Ke[2 * ie + 1])
          },
          ...ce ? {
            retryModuleCode: ce
          } : {}
        }
      }))
    }
  },
  39769: (ee, Qe, je) => {
    je.d(Qe, {
      A: () => ne,
      C: () => Ye,
      E: () => Re,
      F: () => pe,
      J: () => Ne,
      M: () => Pe,
      N: () => me,
      c: () => Me,
      f: () => le,
      i: () => fe,
      l: () => Ae,
      n: () => ce,
      r: () => oe,
      v: () => Ke,
      x: () => ae,
      y: () => re
    });
    const le = 3,
      Me = 0,
      ae = 1,
      Re = 2,
      ne = {
        uniform: 3,
        wA: 4,
        special: 5,
        volume: 6,
        sampler: 7,
        entities: 8,
        entityGrids: 9
      },
      Ye = 10,
      re = {
        uniform: 11,
        cube: 12,
        sampler: 13,
        lookup: 22,
        lookupSampler: 23
      },
      oe = {
        texture: 14,
        sampler: 15
      },
      Ke = 256,
      ie = "BloxdPackInputs",
      Ae = "bloxdPackInputs",
      we = [{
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
      fe = 80;

    function Ne() {
      const ee = we.map((ee => {
          let {
            name: Qe,
            type: je
          } = ee;
          return `    ${Qe}: ${je},\n`
        })).join(""),
        Qe = `@group(${le})`,
        je = oe;
      return `struct ${ie} {\n${ee}}\n${Qe} @binding(${Me}) var<uniform> ${Ae}: ${ie};\n${Qe} @binding(${je.texture}) var bloxdNoiseTexture: texture_2d<f32>;\n${Qe} @binding(${je.sampler}) var bloxdNoiseSampler: sampler;\n`
    }

    function Pe() {
      const ee = new Uint8Array(Ke * Ke * 4);
      for (let Qe = 0; Qe < ee.length; Qe++) {
        let je = Qe ^ Qe >>> 16;
        je = Math.imul(je, 2146121005), je ^= je >>> 15, je = Math.imul(je, 2221713035), ee[Qe] = (je ^ je >>> 16) >>> 24
      }
      return ee
    }

    function me(ee, Qe) {
      const je = new DataView(ee, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0, fe),
        [le, Me, ae, Re, ne, Ye] = we;
      je.setFloat32(le.offset, Qe.seconds, !0), je.setUint32(Me.offset, Qe.lit ? 1 : 0, !0);
      for (let re = 0; re < 3; re++) je.setInt32(ae.offset + 4 * re, Qe.renderOffset[re], !0), je.setFloat32(Re.offset + 4 * re, Qe.sunDirection[re], !0), je.setFloat32(ne.offset + 4 * re, Qe.eyePosition[re], !0), je.setFloat32(Ye.offset + 4 * re, Qe.shadowDirection[re], !0)
    }

    function pe(ee) {
      const Qe = new Uint32Array(Math.max(1, ee.length));
      return ee.forEach(((ee, je) => {
        let {
          id: le,
          rotation: Me
        } = ee;
        Qe[je] = 65535 & le | (3 & Me) << 16
      })), Qe
    }
    const ce = {
      off: 0,
      strict: 1,
      allow: 2
    }
  },
  8677: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => le,
      h: () => ae,
      k: () => Re,
      m: () => Me,
      q: () => re,
      r: () => oe,
      t: () => ne,
      x: () => Ye
    });
    const le = ["terrain", "liquid", "model", "sky"],
      Me = "bloxdSkyLight",
      ae = "bloxdSky",
      Re = "bloxdDefaultSkyLight";

    function ne() {
      const ee = [];
      for (const Qe of [!1, !0])
        for (const je of le) ee.push({
          strict: Qe,
          program: je
        });
      return ee
    }

    function Ye(ee) {
      return `${ee.strict?"strict":"allow"}.${ee.program}`
    }

    function re(ee) {
      return !ee.hooks.vertex && !ee.hooks.surface && !ee.hooks.light
    }

    function oe(ee, Qe) {
      return "off" !== Qe && (null === ee || ee.some((ee => ee.key.strict === ("strict" === Qe) && !re(ee))))
    }
  },
  56886: (ee, Qe, je) => {
    je.r(Qe), je.d(Qe, {
      SHADER_PACK_INPUTS_BINDING: () => ae.c,
      SHADER_PACK_INPUTS_GROUP: () => ae.f,
      SHADER_PACK_INPUTS_SIZE: () => ae.i,
      SHADER_PACK_INPUTS_VAR: () => ae.l,
      SHADER_PACK_MODES: () => ae.n,
      SHADER_PACK_NOISE_BINDINGS: () => ae.r,
      SHADER_PACK_NOISE_SIZE: () => ae.v,
      SHADER_PACK_PROGRAMS: () => le.e,
      SHADER_PACK_SCENE_DEPTH_BINDING: () => ae.x,
      SHADER_PACK_SKY_BINDINGS: () => ae.y,
      SHADER_PACK_SUN_SHADOW_BINDINGS: () => ae.A,
      SHADER_PACK_SUN_SHADOW_MASK_BINDING: () => ae.C,
      SHADER_PACK_TEXTURES_BINDING: () => ae.E,
      SKY_ACCESSOR: () => le.h,
      SKY_DEFAULT_ACCESSOR: () => le.k,
      SKY_HOOK: () => le.m,
      encodeTextureLayers: () => ae.F,
      flattenVariants: () => Me.b,
      isVariantOff: () => le.q,
      packRunsIn: () => le.r,
      shaderPackInputsWgsl: () => ae.J,
      shaderPackNoiseTexels: () => ae.M,
      shaderPackVariantKeys: () => le.t,
      variantKeyId: () => le.x,
      writeShaderPackInputs: () => ae.N
    });
    var le = je(8677),
      Me = je(8669),
      ae = je(39769)
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);