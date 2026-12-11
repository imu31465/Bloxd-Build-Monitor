export const id = 179;
export const ids = [179];
export const modules = {
  9058: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      c: () => nx,
      d: () => wx,
      h: () => Ax,
      j: () => tx
    });
    var Kx = Hx(5298);
    const rx = 8,
      vx = 3,
      Bx = 1,
      ox = 2,
      fx = 4,
      cx = 8,
      Tx = 16,
      px = 32,
      hx = 64,
      Px = 128,
      Zx = 256,
      jx = 512,
      Yx = 1024,
      Sx = 2048,
      dx = 16384,
      Gx = 32768,
      ux = ["", "bloxdTerrainVertex", "bloxdTerrainSurface", "bloxdTerrainLight", "bloxdLiquidVertex", "bloxdLiquidSurface", "bloxdLiquidLight", "bloxdModelVertex", "bloxdModelSurface", "bloxdModelLight", "bloxdDefaultSurface", "bloxdDefaultLight", Kx.l, Kx.j];

    function ax(xx) {
      if (!xx) return 0;
      const Ex = ux.indexOf(xx);
      if (Ex <= 0) throw new Error(`"${xx}" is not a shader pack hook function`);
      return Ex
    }

    function Rx(xx) {
      if (0 === xx) return null;
      const Ex = ux[xx];
      if (void 0 === Ex) throw new Error(`${xx} is not a shader pack hook function id`);
      return Ex
    }

    function tx(xx) {
      const Ex = Kx.e.length;
      return {
        strict: xx >= Ex,
        program: Kx.e[xx % Ex]
      }
    }

    function Ax(xx) {
      return Number(xx.strict) * Kx.e.length + Kx.e.indexOf(xx.program)
    }

    function bx(xx) {
      return "" === xx ? [] : xx.split(" ")
    }

    function Qx(xx) {
      if (null === xx) return 0;
      if (xx === Kx.l) return Zx;
      if (xx === Kx.j) return jx;
      throw new Error(`"${xx}" is not what bloxdSky calls`)
    }

    function nx(xx) {
      const Ex = {
        variantFlags: new Uint16Array(rx),
        hooks: new Uint8Array(rx * vx),
        moduleCodes: Array(rx).fill(""),
        reads: Array(2 * rx).fill("")
      };
      for (const Hx of xx) {
        const xx = Ax(Hx.key),
          Kx = (xx, Ex) => null === Hx.hooks.surface || Hx.reads.fragment.includes(xx) ? 0 : Ex;
        Ex.variantFlags[xx] = (Hx.sceneDepth ? Bx : 0) | (Hx.movesVertices ? ox : 0) | (Hx.sunShadow ? fx : 0) | (Hx.airShadow ? cx : 0) | (Hx.discards ? Tx : 0) | Kx("localPosition", px) | Kx("enchantSpeed", hx) | Kx("enchantTier", Px) | Qx(Hx.sky) | (Hx.noise ? Yx : 0) | (Hx.stars ? Sx : 0) | (Hx.texel ? dx : 0) | (Hx.skyCells ? Gx : 0), Ex.hooks[xx * vx] = ax(Hx.hooks.vertex), Ex.hooks[xx * vx + 1] = ax(Hx.hooks.surface), Ex.hooks[xx * vx + 2] = ax(Hx.hooks.light), Ex.moduleCodes[xx] = Hx.moduleCode, Ex.reads[2 * xx] = Hx.reads.vertex.join(" "), Ex.reads[2 * xx + 1] = Hx.reads.fragment.join(" ")
      }
      if (xx.some((xx => void 0 !== xx.retryModuleCode))) {
        const Hx = Array(rx).fill("");
        for (const Ex of xx) Hx[Ax(Ex.key)] = Ex.retryModuleCode ?? "";
        Ex.moduleCodes.push(...Hx)
      }
      return Ex
    }

    function wx(xx) {
      const {
        hooks: Ex,
        moduleCodes: Hx,
        reads: px
      } = xx;
      return Array.from(xx.variantFlags, ((xx, hx) => {
        const Px = hx * vx,
          ux = Hx[rx + hx];
        return {
          key: tx(hx),
          hooks: {
            vertex: Rx(Ex[Px]),
            surface: Rx(Ex[Px + 1]),
            light: Rx(Ex[Px + 2])
          },
          moduleCode: Hx[hx],
          sceneDepth: 0 !== (xx & Bx),
          sunShadow: 0 !== (xx & fx),
          airShadow: 0 !== (xx & cx),
          movesVertices: 0 !== (xx & ox),
          discards: 0 !== (xx & Tx),
          sky: 0 !== (xx & Zx) ? Kx.l : 0 !== (xx & jx) ? Kx.j : null,
          noise: 0 !== (xx & Yx),
          stars: 0 !== (xx & Sx),
          texel: 0 !== (xx & dx),
          skyCells: 0 !== (xx & Gx),
          skyCellReach: /fn bloxdCloudSignedDistance(Ahead)?\(/.test(Hx[hx]),
          reads: {
            vertex: bx(px[2 * hx]),
            fragment: bx(px[2 * hx + 1])
          },
          ...ux ? {
            retryModuleCode: ux
          } : {}
        }
      }))
    }
  },
  40124: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      B: () => cx,
      E: () => ox,
      I: () => fx,
      J: () => Bx,
      M: () => Gx,
      Q: () => Yx,
      R: () => Sx,
      S: () => dx,
      b: () => rx,
      f: () => Kx,
      j: () => jx,
      n: () => Px,
      r: () => ux,
      s: () => Tx,
      u: () => px,
      x: () => vx
    });
    const Kx = 3,
      rx = 0,
      vx = 1,
      Bx = 2,
      ox = {
        uniform: 3,
        Vh: 4,
        special: 5,
        volume: 6,
        sampler: 7,
        entities: 8,
        entityGrids: 9
      },
      fx = 10,
      cx = {
        uniform: 11,
        cube: 12,
        sampler: 13,
        lookup: 22,
        lookupSampler: 23
      },
      Tx = {
        texture: 14,
        sampler: 15
      },
      px = 256,
      hx = "BloxdPackInputs",
      Px = "bloxdPackInputs",
      Zx = [{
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
      jx = 80;

    function Yx() {
      const xx = Zx.map((xx => {
          let {
            name: Ex,
            type: Hx
          } = xx;
          return `    ${Ex}: ${Hx},\n`
        })).join(""),
        Ex = `@group(${Kx})`,
        Hx = Tx;
      return `struct ${hx} {\n${xx}}\n${Ex} @binding(${rx}) var<uniform> ${Px}: ${hx};\n${Ex} @binding(${Hx.texture}) var bloxdNoiseTexture: texture_2d<f32>;\n${Ex} @binding(${Hx.sampler}) var bloxdNoiseSampler: sampler;\n`
    }

    function Sx() {
      const xx = new Uint8Array(px * px * 4);
      for (let Ex = 0; Ex < xx.length; Ex++) {
        let Hx = Ex ^ Ex >>> 16;
        Hx = Math.imul(Hx, 2146121005), Hx ^= Hx >>> 15, Hx = Math.imul(Hx, 2221713035), xx[Ex] = (Hx ^ Hx >>> 16) >>> 24
      }
      return xx
    }

    function dx(xx, Ex) {
      const Hx = new DataView(xx, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0, jx),
        [Kx, rx, vx, Bx, ox, fx] = Zx;
      Hx.setFloat32(Kx.offset, Ex.seconds, !0), Hx.setUint32(rx.offset, Ex.lit ? 1 : 0, !0);
      for (let cx = 0; cx < 3; cx++) Hx.setInt32(vx.offset + 4 * cx, Ex.renderOffset[cx], !0), Hx.setFloat32(Bx.offset + 4 * cx, Ex.sunDirection[cx], !0), Hx.setFloat32(ox.offset + 4 * cx, Ex.eyePosition[cx], !0), Hx.setFloat32(fx.offset + 4 * cx, Ex.shadowDirection[cx], !0)
    }

    function Gx(xx) {
      const Ex = new Uint32Array(Math.max(1, xx.length));
      return xx.forEach(((xx, Hx) => {
        let {
          id: Kx,
          rotation: rx
        } = xx;
        Ex[Hx] = 65535 & Kx | (3 & rx) << 16
      })), Ex
    }
    const ux = {
      off: 0,
      strict: 1,
      allow: 2
    }
  },
  53356: (xx, Ex, Hx) => {
    Hx.r(Ex), Hx.d(Ex, {
      SHADER_PACK_BUILT_IN_PRESETS: () => rx.c,
      SHADER_PACK_INPUTS_BINDING: () => Bx.b,
      SHADER_PACK_INPUTS_GROUP: () => Bx.f,
      SHADER_PACK_INPUTS_SIZE: () => Bx.j,
      SHADER_PACK_INPUTS_VAR: () => Bx.n,
      SHADER_PACK_MODES: () => Bx.r,
      SHADER_PACK_NOISE_BINDINGS: () => Bx.s,
      SHADER_PACK_NOISE_SIZE: () => Bx.u,
      SHADER_PACK_PROGRAMS: () => Kx.e,
      SHADER_PACK_SCENE_DEPTH_BINDING: () => Bx.x,
      SHADER_PACK_SKY_BINDINGS: () => Bx.B,
      SHADER_PACK_SUN_SHADOW_BINDINGS: () => Bx.E,
      SHADER_PACK_SUN_SHADOW_MASK_BINDING: () => Bx.I,
      SHADER_PACK_TEXTURES_BINDING: () => Bx.J,
      SKY_ACCESSOR: () => Kx.i,
      SKY_DEFAULT_ACCESSOR: () => Kx.j,
      SKY_HOOK: () => Kx.l,
      builtInPresetId: () => rx.f,
      builtInPresetRunsIn: () => rx.j,
      encodeTextureLayers: () => Bx.M,
      flattenVariants: () => vx.c,
      hasPlantlessTwin: () => rx.l,
      isBuiltInPreset: () => rx.m,
      isVariantOff: () => Kx.o,
      packRunsIn: () => Kx.r,
      pagePackRunsIn: () => rx.q,
      shaderPackInputsWgsl: () => Bx.Q,
      shaderPackNoiseTexels: () => Bx.R,
      shaderPackVariantKeys: () => Kx.v,
      variantKeyId: () => Kx.w,
      writeShaderPackInputs: () => Bx.S
    });
    var Kx = Hx(5298),
      rx = Hx(5295),
      vx = Hx(9058),
      Bx = Hx(40124)
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);