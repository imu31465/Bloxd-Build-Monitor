export const id = 201;
export const ids = [201];
export const modules = {
  10236: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => We,
      d: () => ke,
      g: () => je,
      k: () => Ze
    });
    var Me = Ne(5792);
    const qe = 8,
      ye = 3,
      Ye = 1,
      te = 2,
      le = 4,
      se = 8,
      Qe = 16,
      xe = 32,
      Re = 64,
      Le = 128,
      me = 256,
      he = 512,
      ue = 1024,
      He = 2048,
      Xe = 16384,
      de = 32768,
      Ve = ["", "bloxdTerrainVertex", "bloxdTerrainSurface", "bloxdTerrainLight", "bloxdLiquidVertex", "bloxdLiquidSurface", "bloxdLiquidLight", "bloxdModelVertex", "bloxdModelSurface", "bloxdModelLight", "bloxdDefaultSurface", "bloxdDefaultLight", Me.k, Me.j];

    function Fe(ee) {
      if (!ee) return 0;
      const Pe = Ve.indexOf(ee);
      if (Pe <= 0) throw new Error(`"${ee}" is not a shader pack hook function`);
      return Pe
    }

    function Se(ee) {
      if (0 === ee) return null;
      const Pe = Ve[ee];
      if (void 0 === Pe) throw new Error(`${ee} is not a shader pack hook function id`);
      return Pe
    }

    function Ze(ee) {
      const Pe = Me.e.length;
      return {
        strict: ee >= Pe,
        program: Me.e[ee % Pe]
      }
    }

    function je(ee) {
      return Number(ee.strict) * Me.e.length + Me.e.indexOf(ee.program)
    }

    function Ke(ee) {
      return "" === ee ? [] : ee.split(" ")
    }

    function ze(ee) {
      if (null === ee) return 0;
      if (ee === Me.k) return me;
      if (ee === Me.j) return he;
      throw new Error(`"${ee}" is not what bloxdSky calls`)
    }

    function We(ee) {
      const Pe = {
        variantFlags: new Uint16Array(qe),
        hooks: new Uint8Array(qe * ye),
        moduleCodes: Array(qe).fill(""),
        reads: Array(2 * qe).fill("")
      };
      for (const Ne of ee) {
        const ee = je(Ne.key),
          Me = (ee, Pe) => null === Ne.hooks.surface || Ne.reads.fragment.includes(ee) ? 0 : Pe;
        Pe.variantFlags[ee] = (Ne.sceneDepth ? Ye : 0) | (Ne.movesVertices ? te : 0) | (Ne.sunShadow ? le : 0) | (Ne.airShadow ? se : 0) | (Ne.discards ? Qe : 0) | Me("localPosition", xe) | Me("enchantSpeed", Re) | Me("enchantTier", Le) | ze(Ne.sky) | (Ne.noise ? ue : 0) | (Ne.stars ? He : 0) | (Ne.texel ? Xe : 0) | (Ne.skyCells ? de : 0), Pe.hooks[ee * ye] = Fe(Ne.hooks.vertex), Pe.hooks[ee * ye + 1] = Fe(Ne.hooks.surface), Pe.hooks[ee * ye + 2] = Fe(Ne.hooks.light), Pe.moduleCodes[ee] = Ne.moduleCode, Pe.reads[2 * ee] = Ne.reads.vertex.join(" "), Pe.reads[2 * ee + 1] = Ne.reads.fragment.join(" ")
      }
      if (ee.some((ee => void 0 !== ee.retryModuleCode))) {
        const Ne = Array(qe).fill("");
        for (const Pe of ee) Ne[je(Pe.key)] = Pe.retryModuleCode ?? "";
        Pe.moduleCodes.push(...Ne)
      }
      return Pe
    }

    function ke(ee) {
      const {
        hooks: Pe,
        moduleCodes: Ne,
        reads: xe
      } = ee;
      return Array.from(ee.variantFlags, ((ee, Re) => {
        const Le = Re * ye,
          Ve = Ne[qe + Re];
        return {
          key: Ze(Re),
          hooks: {
            vertex: Se(Pe[Le]),
            surface: Se(Pe[Le + 1]),
            light: Se(Pe[Le + 2])
          },
          moduleCode: Ne[Re],
          sceneDepth: 0 !== (ee & Ye),
          sunShadow: 0 !== (ee & le),
          airShadow: 0 !== (ee & se),
          movesVertices: 0 !== (ee & te),
          discards: 0 !== (ee & Qe),
          sky: 0 !== (ee & me) ? Me.k : 0 !== (ee & he) ? Me.j : null,
          noise: 0 !== (ee & ue),
          stars: 0 !== (ee & He),
          texel: 0 !== (ee & Xe),
          skyCells: 0 !== (ee & de),
          skyCellReach: /fn bloxdCloudSignedDistance(Ahead)?\(/.test(Ne[Re]),
          reads: {
            vertex: Ke(xe[2 * Re]),
            fragment: Ke(xe[2 * Re + 1])
          },
          ...Ve ? {
            retryModuleCode: Ve
          } : {}
        }
      }))
    }
  },
  41532: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      C: () => te,
      D: () => le,
      E: () => Ye,
      I: () => de,
      M: () => ue,
      Q: () => He,
      U: () => Xe,
      e: () => qe,
      g: () => Me,
      i: () => he,
      j: () => Le,
      l: () => Ve,
      p: () => Qe,
      q: () => xe,
      u: () => ye,
      y: () => se
    });
    const Me = 3,
      qe = 0,
      ye = 1,
      Ye = 2,
      te = {
        uniform: 3,
        cR: 4,
        special: 5,
        volume: 6,
        sampler: 7,
        entities: 8,
        entityGrids: 9
      },
      le = 10,
      se = {
        uniform: 11,
        cube: 12,
        sampler: 13,
        lookup: 22,
        lookupSampler: 23
      },
      Qe = {
        texture: 14,
        sampler: 15
      },
      xe = 256,
      Re = "BloxdPackInputs",
      Le = "bloxdPackInputs",
      me = [{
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
      he = 80;

    function ue() {
      const ee = me.map((ee => {
          let {
            name: Pe,
            type: Ne
          } = ee;
          return `    ${Pe}: ${Ne},\n`
        })).join(""),
        Pe = `@group(${Me})`,
        Ne = Qe;
      return `struct ${Re} {\n${ee}}\n${Pe} @binding(${qe}) var<uniform> ${Le}: ${Re};\n${Pe} @binding(${Ne.texture}) var bloxdNoiseTexture: texture_2d<f32>;\n${Pe} @binding(${Ne.sampler}) var bloxdNoiseSampler: sampler;\n`
    }

    function He() {
      const ee = new Uint8Array(xe * xe * 4);
      for (let Pe = 0; Pe < ee.length; Pe++) {
        let Ne = Pe ^ Pe >>> 16;
        Ne = Math.imul(Ne, 2146121005), Ne ^= Ne >>> 15, Ne = Math.imul(Ne, 2221713035), ee[Pe] = (Ne ^ Ne >>> 16) >>> 24
      }
      return ee
    }

    function Xe(ee, Pe) {
      const Ne = new DataView(ee, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0, he),
        [Me, qe, ye, Ye, te, le] = me;
      Ne.setFloat32(Me.offset, Pe.seconds, !0), Ne.setUint32(qe.offset, Pe.lit ? 1 : 0, !0);
      for (let se = 0; se < 3; se++) Ne.setInt32(ye.offset + 4 * se, Pe.renderOffset[se], !0), Ne.setFloat32(Ye.offset + 4 * se, Pe.sunDirection[se], !0), Ne.setFloat32(te.offset + 4 * se, Pe.eyePosition[se], !0), Ne.setFloat32(le.offset + 4 * se, Pe.shadowDirection[se], !0)
    }

    function de(ee) {
      const Pe = new Uint32Array(Math.max(1, ee.length));
      return ee.forEach(((ee, Ne) => {
        let {
          id: Me,
          rotation: qe
        } = ee;
        Pe[Ne] = 65535 & Me | (3 & qe) << 16
      })), Pe
    }
    const Ve = {
      off: 0,
      strict: 1,
      allow: 2
    }
  },
  55004: (ee, Pe, Ne) => {
    Ne.r(Pe), Ne.d(Pe, {
      SHADER_PACK_BUILT_IN_PRESETS: () => qe.c,
      SHADER_PACK_INPUTS_BINDING: () => Ye.e,
      SHADER_PACK_INPUTS_GROUP: () => Ye.g,
      SHADER_PACK_INPUTS_SIZE: () => Ye.i,
      SHADER_PACK_INPUTS_VAR: () => Ye.j,
      SHADER_PACK_MODES: () => Ye.l,
      SHADER_PACK_NOISE_BINDINGS: () => Ye.p,
      SHADER_PACK_NOISE_SIZE: () => Ye.q,
      SHADER_PACK_PROGRAMS: () => Me.e,
      SHADER_PACK_SCENE_DEPTH_BINDING: () => Ye.u,
      SHADER_PACK_SKY_BINDINGS: () => Ye.y,
      SHADER_PACK_SUN_SHADOW_BINDINGS: () => Ye.C,
      SHADER_PACK_SUN_SHADOW_MASK_BINDING: () => Ye.D,
      SHADER_PACK_TEXTURES_BINDING: () => Ye.E,
      SKY_ACCESSOR: () => Me.f,
      SKY_DEFAULT_ACCESSOR: () => Me.j,
      SKY_HOOK: () => Me.k,
      builtInPresetId: () => qe.f,
      builtInPresetLevers: () => qe.i,
      builtInPresetRunsIn: () => qe.l,
      encodeTextureLayers: () => Ye.I,
      flattenVariants: () => ye.c,
      hasPlantlessTwin: () => qe.p,
      isBuiltInPreset: () => qe.q,
      isVariantOff: () => Me.m,
      packRunsIn: () => Me.p,
      pagePackRunsIn: () => qe.t,
      shaderPackInputsWgsl: () => Ye.M,
      shaderPackNoiseTexels: () => Ye.Q,
      shaderPackVariantKeys: () => Me.t,
      variantKeyId: () => Me.x,
      writeShaderPackInputs: () => Ye.U
    });
    var Me = Ne(5792),
      qe = Ne(5788),
      ye = Ne(10236),
      Ye = Ne(41532)
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);