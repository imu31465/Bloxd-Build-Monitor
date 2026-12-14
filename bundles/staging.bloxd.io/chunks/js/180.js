export const id = 180;
export const ids = [180];
export const modules = {
  9301: (pp, op, gp) => {
    gp.d(op, {
      c: () => sp,
      e: () => Jp,
      g: () => Fp,
      i: () => Rp
    });
    var Zp = gp(5600);
    const Tp = 8,
      zp = 3,
      Op = 1,
      Dp = 2,
      ap = 4,
      Bp = 8,
      Ip = 16,
      lp = 32,
      bp = 64,
      jp = 128,
      qp = 256,
      Cp = 512,
      ip = 1024,
      Up = 2048,
      rp = 16384,
      dp = 32768,
      Vp = ["", "bloxdTerrainVertex", "bloxdTerrainSurface", "bloxdTerrainLight", "bloxdLiquidVertex", "bloxdLiquidSurface", "bloxdLiquidLight", "bloxdModelVertex", "bloxdModelSurface", "bloxdModelLight", "bloxdDefaultSurface", "bloxdDefaultLight", Zp.h, Zp.g];

    function vp(pp) {
      if (!pp) return 0;
      const op = Vp.indexOf(pp);
      if (op <= 0) throw new Error(`"${pp}" is not a shader pack hook function`);
      return op
    }

    function Sp(pp) {
      if (0 === pp) return null;
      const op = Vp[pp];
      if (void 0 === op) throw new Error(`${pp} is not a shader pack hook function id`);
      return op
    }

    function Rp(pp) {
      const op = Zp.c.length;
      return {
        strict: pp >= op,
        program: Zp.c[pp % op]
      }
    }

    function Fp(pp) {
      return Number(pp.strict) * Zp.c.length + Zp.c.indexOf(pp.program)
    }

    function Ap(pp) {
      return "" === pp ? [] : pp.split(" ")
    }

    function yp(pp) {
      if (null === pp) return 0;
      if (pp === Zp.h) return qp;
      if (pp === Zp.g) return Cp;
      throw new Error(`"${pp}" is not what bloxdSky calls`)
    }

    function sp(pp) {
      const op = {
        variantFlags: new Uint16Array(Tp),
        hooks: new Uint8Array(Tp * zp),
        moduleCodes: Array(Tp).fill(""),
        reads: Array(2 * Tp).fill("")
      };
      for (const gp of pp) {
        const pp = Fp(gp.key),
          Zp = (pp, op) => null === gp.hooks.surface || gp.reads.fragment.includes(pp) ? 0 : op;
        op.variantFlags[pp] = (gp.sceneDepth ? Op : 0) | (gp.movesVertices ? Dp : 0) | (gp.sunShadow ? ap : 0) | (gp.airShadow ? Bp : 0) | (gp.discards ? Ip : 0) | Zp("localPosition", lp) | Zp("enchantSpeed", bp) | Zp("enchantTier", jp) | yp(gp.sky) | (gp.noise ? ip : 0) | (gp.stars ? Up : 0) | (gp.texel ? rp : 0) | (gp.skyCells ? dp : 0), op.hooks[pp * zp] = vp(gp.hooks.vertex), op.hooks[pp * zp + 1] = vp(gp.hooks.surface), op.hooks[pp * zp + 2] = vp(gp.hooks.light), op.moduleCodes[pp] = gp.moduleCode, op.reads[2 * pp] = gp.reads.vertex.join(" "), op.reads[2 * pp + 1] = gp.reads.fragment.join(" ")
      }
      if (pp.some((pp => void 0 !== pp.retryModuleCode))) {
        const gp = Array(Tp).fill("");
        for (const op of pp) gp[Fp(op.key)] = op.retryModuleCode ?? "";
        op.moduleCodes.push(...gp)
      }
      return op
    }

    function Jp(pp) {
      const {
        hooks: op,
        moduleCodes: gp,
        reads: lp
      } = pp;
      return Array.from(pp.variantFlags, ((pp, bp) => {
        const jp = bp * zp,
          Vp = gp[Tp + bp];
        return {
          key: Rp(bp),
          hooks: {
            vertex: Sp(op[jp]),
            surface: Sp(op[jp + 1]),
            light: Sp(op[jp + 2])
          },
          moduleCode: gp[bp],
          sceneDepth: 0 !== (pp & Op),
          sunShadow: 0 !== (pp & ap),
          airShadow: 0 !== (pp & Bp),
          movesVertices: 0 !== (pp & Dp),
          discards: 0 !== (pp & Ip),
          sky: 0 !== (pp & qp) ? Zp.h : 0 !== (pp & Cp) ? Zp.g : null,
          noise: 0 !== (pp & ip),
          stars: 0 !== (pp & Up),
          texel: 0 !== (pp & rp),
          skyCells: 0 !== (pp & dp),
          skyCellReach: /fn bloxdCloudSignedDistance(Ahead)?\(/.test(gp[bp]),
          reads: {
            vertex: Ap(lp[2 * bp]),
            fragment: Ap(lp[2 * bp + 1])
          },
          ...Vp ? {
            retryModuleCode: Vp
          } : {}
        }
      }))
    }
  },
  40959: (pp, op, gp) => {
    gp.d(op, {
      C: () => dp,
      F: () => ip,
      H: () => Up,
      J: () => rp,
      d: () => Tp,
      f: () => Zp,
      h: () => Cp,
      j: () => jp,
      k: () => Vp,
      m: () => Ip,
      n: () => lp,
      p: () => zp,
      r: () => Bp,
      u: () => Dp,
      v: () => ap,
      y: () => Op
    });
    const Zp = 3,
      Tp = 0,
      zp = 1,
      Op = 2,
      Dp = {
        uniform: 3,
        Cb: 4,
        special: 5,
        volume: 6,
        sampler: 7,
        entities: 8,
        entityGrids: 9
      },
      ap = 10,
      Bp = {
        uniform: 11,
        cube: 12,
        sampler: 13,
        lookup: 22,
        lookupSampler: 23
      },
      Ip = {
        texture: 14,
        sampler: 15
      },
      lp = 256,
      bp = "BloxdPackInputs",
      jp = "bloxdPackInputs",
      qp = [{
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
      Cp = 80;

    function ip() {
      const pp = qp.map((pp => {
          let {
            name: op,
            type: gp
          } = pp;
          return `    ${op}: ${gp},\n`
        })).join(""),
        op = `@group(${Zp})`,
        gp = Ip;
      return `struct ${bp} {\n${pp}}\n${op} @binding(${Tp}) var<uniform> ${jp}: ${bp};\n${op} @binding(${gp.texture}) var bloxdNoiseTexture: texture_2d<f32>;\n${op} @binding(${gp.sampler}) var bloxdNoiseSampler: sampler;\n`
    }

    function Up() {
      const pp = new Uint8Array(lp * lp * 4);
      for (let op = 0; op < pp.length; op++) {
        let gp = op ^ op >>> 16;
        gp = Math.imul(gp, 2146121005), gp ^= gp >>> 15, gp = Math.imul(gp, 2221713035), pp[op] = (gp ^ gp >>> 16) >>> 24
      }
      return pp
    }

    function rp(pp, op) {
      const gp = new DataView(pp, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0, Cp),
        [Zp, Tp, zp, Op, Dp, ap] = qp;
      gp.setFloat32(Zp.offset, op.seconds, !0), gp.setUint32(Tp.offset, op.lit ? 1 : 0, !0);
      for (let Bp = 0; Bp < 3; Bp++) gp.setInt32(zp.offset + 4 * Bp, op.renderOffset[Bp], !0), gp.setFloat32(Op.offset + 4 * Bp, op.sunDirection[Bp], !0), gp.setFloat32(Dp.offset + 4 * Bp, op.eyePosition[Bp], !0), gp.setFloat32(ap.offset + 4 * Bp, op.shadowDirection[Bp], !0)
    }

    function dp(pp) {
      const op = new Uint32Array(Math.max(1, pp.length));
      return pp.forEach(((pp, gp) => {
        let {
          id: Zp,
          rotation: Tp
        } = pp;
        op[gp] = 65535 & Zp | (3 & Tp) << 16
      })), op
    }
    const Vp = {
      off: 0,
      strict: 1,
      allow: 2
    }
  },
  54557: (pp, op, gp) => {
    gp.r(op), gp.d(op, {
      SHADER_PACK_BUILT_IN_PRESETS: () => Tp.c,
      SHADER_PACK_INPUTS_BINDING: () => Op.d,
      SHADER_PACK_INPUTS_GROUP: () => Op.f,
      SHADER_PACK_INPUTS_SIZE: () => Op.h,
      SHADER_PACK_INPUTS_VAR: () => Op.j,
      SHADER_PACK_MODES: () => Op.k,
      SHADER_PACK_NOISE_BINDINGS: () => Op.m,
      SHADER_PACK_NOISE_SIZE: () => Op.n,
      SHADER_PACK_PROGRAMS: () => Zp.c,
      SHADER_PACK_SCENE_DEPTH_BINDING: () => Op.p,
      SHADER_PACK_SKY_BINDINGS: () => Op.r,
      SHADER_PACK_SUN_SHADOW_BINDINGS: () => Op.u,
      SHADER_PACK_SUN_SHADOW_MASK_BINDING: () => Op.v,
      SHADER_PACK_TEXTURES_BINDING: () => Op.y,
      SKY_ACCESSOR: () => Zp.e,
      SKY_DEFAULT_ACCESSOR: () => Zp.g,
      SKY_HOOK: () => Zp.h,
      builtInPresetId: () => Tp.f,
      builtInPresetLevers: () => Tp.h,
      builtInPresetRunsIn: () => Tp.l,
      encodeTextureLayers: () => Op.C,
      flattenVariants: () => zp.c,
      hasPlantlessTwin: () => Tp.m,
      isBuiltInPreset: () => Tp.n,
      isVariantOff: () => Zp.k,
      packRunsIn: () => Zp.n,
      pagePackRunsIn: () => Tp.r,
      shaderPackInputsWgsl: () => Op.F,
      shaderPackNoiseTexels: () => Op.H,
      shaderPackVariantKeys: () => Zp.o,
      variantKeyId: () => Zp.p,
      writeShaderPackInputs: () => Op.J
    });
    var Zp = gp(5600),
      Tp = gp(5598),
      zp = gp(9301),
      Op = gp(40959)
  }
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);