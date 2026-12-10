export const id = 175;
export const ids = [175];
export const modules = {
  8767: (ff, tf, If) => {
    If.d(tf, {
      b: () => Qf,
      d: () => Yf,
      g: () => Kf,
      k: () => kf
    });
    var bf = If(8776);
    const ef = 8,
      Lf = 3,
      nf = 1,
      Ef = 2,
      af = 4,
      df = 8,
      sf = 16,
      Df = 32,
      zf = 64,
      uf = 128,
      Xf = 256,
      of = 512,
      Cf = 1024,
      wf = 2048,
      Uf = 16384,
      Jf = 32768,
      rf = ["", "bloxdTerrainVertex", "bloxdTerrainSurface", "bloxdTerrainLight", "bloxdLiquidVertex", "bloxdLiquidSurface", "bloxdLiquidLight", "bloxdModelVertex", "bloxdModelSurface", "bloxdModelLight", "bloxdDefaultSurface", "bloxdDefaultLight", bf.k, bf.i];

    function Tf(ff) {
      if (!ff) return 0;
      const tf = rf.indexOf(ff);
      if (tf <= 0) throw new Error(`"${ff}" is not a shader pack hook function`);
      return tf
    }

    function Of(ff) {
      if (0 === ff) return null;
      const tf = rf[ff];
      if (void 0 === tf) throw new Error(`${ff} is not a shader pack hook function id`);
      return tf
    }

    function kf(ff) {
      const tf = bf.c.length;
      return {
        strict: ff >= tf,
        program: bf.c[ff % tf]
      }
    }

    function Kf(ff) {
      return Number(ff.strict) * bf.c.length + bf.c.indexOf(ff.program)
    }

    function lf(ff) {
      return "" === ff ? [] : ff.split(" ")
    }

    function Bf(ff) {
      if (null === ff) return 0;
      if (ff === bf.k) return Xf;
      if (ff === bf.i) return of;
      throw new Error(`"${ff}" is not what bloxdSky calls`)
    }

    function Qf(ff) {
      const tf = {
        variantFlags: new Uint16Array(ef),
        hooks: new Uint8Array(ef * Lf),
        moduleCodes: Array(ef).fill(""),
        reads: Array(2 * ef).fill("")
      };
      for (const If of ff) {
        const ff = Kf(If.key),
          bf = (ff, tf) => null === If.hooks.surface || If.reads.fragment.includes(ff) ? 0 : tf;
        tf.variantFlags[ff] = (If.sceneDepth ? nf : 0) | (If.movesVertices ? Ef : 0) | (If.sunShadow ? af : 0) | (If.airShadow ? df : 0) | (If.discards ? sf : 0) | bf("localPosition", Df) | bf("enchantSpeed", zf) | bf("enchantTier", uf) | Bf(If.sky) | (If.noise ? Cf : 0) | (If.stars ? wf : 0) | (If.texel ? Uf : 0) | (If.skyCells ? Jf : 0), tf.hooks[ff * Lf] = Tf(If.hooks.vertex), tf.hooks[ff * Lf + 1] = Tf(If.hooks.surface), tf.hooks[ff * Lf + 2] = Tf(If.hooks.light), tf.moduleCodes[ff] = If.moduleCode, tf.reads[2 * ff] = If.reads.vertex.join(" "), tf.reads[2 * ff + 1] = If.reads.fragment.join(" ")
      }
      if (ff.some((ff => void 0 !== ff.retryModuleCode))) {
        const If = Array(ef).fill("");
        for (const tf of ff) If[Kf(tf.key)] = tf.retryModuleCode ?? "";
        tf.moduleCodes.push(...If)
      }
      return tf
    }

    function Yf(ff) {
      const {
        hooks: tf,
        moduleCodes: If,
        reads: Df
      } = ff;
      return Array.from(ff.variantFlags, ((ff, zf) => {
        const uf = zf * Lf,
          rf = If[ef + zf];
        return {
          key: kf(zf),
          hooks: {
            vertex: Of(tf[uf]),
            surface: Of(tf[uf + 1]),
            light: Of(tf[uf + 2])
          },
          moduleCode: If[zf],
          sceneDepth: 0 !== (ff & nf),
          sunShadow: 0 !== (ff & af),
          airShadow: 0 !== (ff & df),
          movesVertices: 0 !== (ff & Ef),
          discards: 0 !== (ff & sf),
          sky: 0 !== (ff & Xf) ? bf.k : 0 !== (ff & of) ? bf.i : null,
          noise: 0 !== (ff & Cf),
          stars: 0 !== (ff & wf),
          texel: 0 !== (ff & Uf),
          skyCells: 0 !== (ff & Jf),
          skyCellReach: /fn bloxdCloudSignedDistance(Ahead)?\(/.test(If[zf]),
          reads: {
            vertex: lf(Df[2 * zf]),
            fragment: lf(Df[2 * zf + 1])
          },
          ...rf ? {
            retryModuleCode: rf
          } : {}
        }
      }))
    }
  },
  39922: (ff, tf, If) => {
    If.d(tf, {
      B: () => Ef,
      E: () => af,
      H: () => nf,
      K: () => Jf,
      N: () => Cf,
      O: () => wf,
      R: () => Uf,
      d: () => ef,
      e: () => bf,
      g: () => of,
      k: () => uf,
      o: () => rf,
      p: () => sf,
      q: () => Df,
      t: () => Lf,
      x: () => df
    });
    const bf = 3,
      ef = 0,
      Lf = 1,
      nf = 2,
      Ef = {
        uniform: 3,
        hD: 4,
        special: 5,
        volume: 6,
        sampler: 7,
        entities: 8,
        entityGrids: 9
      },
      af = 10,
      df = {
        uniform: 11,
        cube: 12,
        sampler: 13,
        lookup: 22,
        lookupSampler: 23
      },
      sf = {
        texture: 14,
        sampler: 15
      },
      Df = 256,
      zf = "BloxdPackInputs",
      uf = "bloxdPackInputs",
      Xf = [{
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
      of = 80;

    function Cf() {
      const ff = Xf.map((ff => {
          let {
            name: tf,
            type: If
          } = ff;
          return `    ${tf}: ${If},\n`
        })).join(""),
        tf = `@group(${bf})`,
        If = sf;
      return `struct ${zf} {\n${ff}}\n${tf} @binding(${ef}) var<uniform> ${uf}: ${zf};\n${tf} @binding(${If.texture}) var bloxdNoiseTexture: texture_2d<f32>;\n${tf} @binding(${If.sampler}) var bloxdNoiseSampler: sampler;\n`
    }

    function wf() {
      const ff = new Uint8Array(Df * Df * 4);
      for (let tf = 0; tf < ff.length; tf++) {
        let If = tf ^ tf >>> 16;
        If = Math.imul(If, 2146121005), If ^= If >>> 15, If = Math.imul(If, 2221713035), ff[tf] = (If ^ If >>> 16) >>> 24
      }
      return ff
    }

    function Uf(ff, tf) {
      const If = new DataView(ff, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0, of),
        [bf, ef, Lf, nf, Ef, af] = Xf;
      If.setFloat32(bf.offset, tf.seconds, !0), If.setUint32(ef.offset, tf.lit ? 1 : 0, !0);
      for (let df = 0; df < 3; df++) If.setInt32(Lf.offset + 4 * df, tf.renderOffset[df], !0), If.setFloat32(nf.offset + 4 * df, tf.sunDirection[df], !0), If.setFloat32(Ef.offset + 4 * df, tf.eyePosition[df], !0), If.setFloat32(af.offset + 4 * df, tf.shadowDirection[df], !0)
    }

    function Jf(ff) {
      const tf = new Uint32Array(Math.max(1, ff.length));
      return ff.forEach(((ff, If) => {
        let {
          id: bf,
          rotation: ef
        } = ff;
        tf[If] = 65535 & bf | (3 & ef) << 16
      })), tf
    }
    const rf = {
      off: 0,
      strict: 1,
      allow: 2
    }
  },
  8776: (ff, tf, If) => {
    If.d(tf, {
      c: () => bf,
      e: () => Lf,
      i: () => nf,
      k: () => ef,
      n: () => df,
      p: () => sf,
      t: () => Ef,
      w: () => af
    });
    const bf = ["terrain", "liquid", "model", "sky"],
      ef = "bloxdSkyLight",
      Lf = "bloxdSky",
      nf = "bloxdDefaultSkyLight";

    function Ef() {
      const ff = [];
      for (const tf of [!1, !0])
        for (const If of bf) ff.push({
          strict: tf,
          program: If
        });
      return ff
    }

    function af(ff) {
      return `${ff.strict?"strict":"allow"}.${ff.program}`
    }

    function df(ff) {
      return !ff.hooks.vertex && !ff.hooks.surface && !ff.hooks.light
    }

    function sf(ff, tf) {
      return "off" !== tf && (null === ff || ff.some((ff => ff.key.strict === ("strict" === tf) && !df(ff))))
    }
  },
  53202: (ff, tf, If) => {
    If.r(tf), If.d(tf, {
      SHADER_PACK_INPUTS_BINDING: () => Lf.d,
      SHADER_PACK_INPUTS_GROUP: () => Lf.e,
      SHADER_PACK_INPUTS_SIZE: () => Lf.g,
      SHADER_PACK_INPUTS_VAR: () => Lf.k,
      SHADER_PACK_MODES: () => Lf.o,
      SHADER_PACK_NOISE_BINDINGS: () => Lf.p,
      SHADER_PACK_NOISE_SIZE: () => Lf.q,
      SHADER_PACK_PROGRAMS: () => bf.c,
      SHADER_PACK_SCENE_DEPTH_BINDING: () => Lf.t,
      SHADER_PACK_SKY_BINDINGS: () => Lf.x,
      SHADER_PACK_SUN_SHADOW_BINDINGS: () => Lf.B,
      SHADER_PACK_SUN_SHADOW_MASK_BINDING: () => Lf.E,
      SHADER_PACK_TEXTURES_BINDING: () => Lf.H,
      SKY_ACCESSOR: () => bf.e,
      SKY_DEFAULT_ACCESSOR: () => bf.i,
      SKY_HOOK: () => bf.k,
      encodeTextureLayers: () => Lf.K,
      flattenVariants: () => ef.b,
      isVariantOff: () => bf.n,
      packRunsIn: () => bf.p,
      shaderPackInputsWgsl: () => Lf.N,
      shaderPackNoiseTexels: () => Lf.O,
      shaderPackVariantKeys: () => bf.t,
      variantKeyId: () => bf.w,
      writeShaderPackInputs: () => Lf.R
    });
    var bf = If(8776),
      ef = If(8767),
      Lf = If(39922)
  }
};
Object.freeze(modules);
for (const ff in modules) Object.freeze(modules[ff]);