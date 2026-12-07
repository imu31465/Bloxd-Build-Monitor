export const id = 166;
export const ids = [166];
export const modules = {
  8708: (xx, px, gx) => {
    gx.d(px, {
      c: () => Cx,
      f: () => Hx,
      h: () => ox,
      k: () => nx
    });
    var Zx = gx(8713);
    const Px = 8,
      Ux = 3,
      bx = 1,
      Fx = 2,
      fx = 4,
      zx = 8,
      kx = 16,
      sx = 32,
      ax = 64,
      wx = 128,
      Nx = 256,
      lx = 512,
      Ix = 1024,
      cx = 2048,
      vx = 16384,
      dx = 32768,
      Yx = ["", "bloxdTerrainVertex", "bloxdTerrainSurface", "bloxdTerrainLight", "bloxdLiquidVertex", "bloxdLiquidSurface", "bloxdLiquidLight", "bloxdModelVertex", "bloxdModelSurface", "bloxdModelLight", "bloxdDefaultSurface", "bloxdDefaultLight", Zx.l, Zx.h];

    function qx(xx) {
      if (!xx) return 0;
      const px = Yx.indexOf(xx);
      if (px <= 0) throw new Error(`"${xx}" is not a shader pack hook function`);
      return px
    }

    function hx(xx) {
      if (0 === xx) return null;
      const px = Yx[xx];
      if (void 0 === px) throw new Error(`${xx} is not a shader pack hook function id`);
      return px
    }

    function nx(xx) {
      const px = Zx.e.length;
      return {
        strict: xx >= px,
        program: Zx.e[xx % px]
      }
    }

    function ox(xx) {
      return Number(xx.strict) * Zx.e.length + Zx.e.indexOf(xx.program)
    }

    function Lx(xx) {
      return "" === xx ? [] : xx.split(" ")
    }

    function Tx(xx) {
      if (null === xx) return 0;
      if (xx === Zx.l) return Nx;
      if (xx === Zx.h) return lx;
      throw new Error(`"${xx}" is not what bloxdSky calls`)
    }

    function Cx(xx) {
      const px = {
        variantFlags: new Uint16Array(Px),
        hooks: new Uint8Array(Px * Ux),
        moduleCodes: Array(Px).fill(""),
        reads: Array(2 * Px).fill("")
      };
      for (const gx of xx) {
        const xx = ox(gx.key),
          Zx = (xx, px) => null === gx.hooks.surface || gx.reads.fragment.includes(xx) ? 0 : px;
        px.variantFlags[xx] = (gx.sceneDepth ? bx : 0) | (gx.movesVertices ? Fx : 0) | (gx.sunShadow ? fx : 0) | (gx.airShadow ? zx : 0) | (gx.discards ? kx : 0) | Zx("localPosition", sx) | Zx("enchantSpeed", ax) | Zx("enchantTier", wx) | Tx(gx.sky) | (gx.noise ? Ix : 0) | (gx.stars ? cx : 0) | (gx.texel ? vx : 0) | (gx.skyCells ? dx : 0), px.hooks[xx * Ux] = qx(gx.hooks.vertex), px.hooks[xx * Ux + 1] = qx(gx.hooks.surface), px.hooks[xx * Ux + 2] = qx(gx.hooks.light), px.moduleCodes[xx] = gx.moduleCode, px.reads[2 * xx] = gx.reads.vertex.join(" "), px.reads[2 * xx + 1] = gx.reads.fragment.join(" ")
      }
      if (xx.some((xx => void 0 !== xx.retryModuleCode))) {
        const gx = Array(Px).fill("");
        for (const px of xx) gx[ox(px.key)] = px.retryModuleCode ?? "";
        px.moduleCodes.push(...gx)
      }
      return px
    }

    function Hx(xx) {
      const {
        hooks: px,
        moduleCodes: gx,
        reads: sx
      } = xx;
      return Array.from(xx.variantFlags, ((xx, ax) => {
        const wx = ax * Ux,
          Yx = gx[Px + ax];
        return {
          key: nx(ax),
          hooks: {
            vertex: hx(px[wx]),
            surface: hx(px[wx + 1]),
            light: hx(px[wx + 2])
          },
          moduleCode: gx[ax],
          sceneDepth: 0 !== (xx & bx),
          sunShadow: 0 !== (xx & fx),
          airShadow: 0 !== (xx & zx),
          movesVertices: 0 !== (xx & Fx),
          discards: 0 !== (xx & kx),
          sky: 0 !== (xx & Nx) ? Zx.l : 0 !== (xx & lx) ? Zx.h : null,
          noise: 0 !== (xx & Ix),
          stars: 0 !== (xx & cx),
          texel: 0 !== (xx & vx),
          skyCells: 0 !== (xx & dx),
          skyCellReach: /fn bloxdCloudSignedDistance(Ahead)?\(/.test(gx[ax]),
          reads: {
            vertex: Lx(sx[2 * ax]),
            fragment: Lx(sx[2 * ax + 1])
          },
          ...Yx ? {
            retryModuleCode: Yx
          } : {}
        }
      }))
    }
  },
  39596: (xx, px, gx) => {
    gx.d(px, {
      A: () => Fx,
      D: () => fx,
      G: () => bx,
      J: () => dx,
      K: () => Ix,
      L: () => cx,
      M: () => vx,
      c: () => Px,
      d: () => Zx,
      f: () => lx,
      h: () => wx,
      k: () => Yx,
      n: () => kx,
      p: () => sx,
      s: () => Ux,
      w: () => zx
    });
    const Zx = 3,
      Px = 0,
      Ux = 1,
      bx = 2,
      Fx = {
        uniform: 3,
        fw: 4,
        special: 5,
        volume: 6,
        sampler: 7,
        entities: 8,
        entityGrids: 9
      },
      fx = 10,
      zx = {
        uniform: 11,
        cube: 12,
        sampler: 13,
        lookup: 22,
        lookupSampler: 23
      },
      kx = {
        texture: 14,
        sampler: 15
      },
      sx = 256,
      ax = "BloxdPackInputs",
      wx = "bloxdPackInputs",
      Nx = [{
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
      lx = 80;

    function Ix() {
      const xx = Nx.map((xx => {
          let {
            name: px,
            type: gx
          } = xx;
          return `    ${px}: ${gx},\n`
        })).join(""),
        px = `@group(${Zx})`,
        gx = kx;
      return `struct ${ax} {\n${xx}}\n${px} @binding(${Px}) var<uniform> ${wx}: ${ax};\n${px} @binding(${gx.texture}) var bloxdNoiseTexture: texture_2d<f32>;\n${px} @binding(${gx.sampler}) var bloxdNoiseSampler: sampler;\n`
    }

    function cx() {
      const xx = new Uint8Array(sx * sx * 4);
      for (let px = 0; px < xx.length; px++) {
        let gx = px ^ px >>> 16;
        gx = Math.imul(gx, 2146121005), gx ^= gx >>> 15, gx = Math.imul(gx, 2221713035), xx[px] = (gx ^ gx >>> 16) >>> 24
      }
      return xx
    }

    function vx(xx, px) {
      const gx = new DataView(xx, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0, lx),
        [Zx, Px, Ux, bx, Fx, fx] = Nx;
      gx.setFloat32(Zx.offset, px.seconds, !0), gx.setUint32(Px.offset, px.lit ? 1 : 0, !0);
      for (let zx = 0; zx < 3; zx++) gx.setInt32(Ux.offset + 4 * zx, px.renderOffset[zx], !0), gx.setFloat32(bx.offset + 4 * zx, px.sunDirection[zx], !0), gx.setFloat32(Fx.offset + 4 * zx, px.eyePosition[zx], !0), gx.setFloat32(fx.offset + 4 * zx, px.shadowDirection[zx], !0)
    }

    function dx(xx) {
      const px = new Uint32Array(Math.max(1, xx.length));
      return xx.forEach(((xx, gx) => {
        let {
          id: Zx,
          rotation: Px
        } = xx;
        px[gx] = 65535 & Zx | (3 & Px) << 16
      })), px
    }
    const Yx = {
      off: 0,
      strict: 1,
      allow: 2
    }
  },
  8713: (xx, px, gx) => {
    gx.d(px, {
      e: () => Zx,
      g: () => Ux,
      h: () => bx,
      l: () => Px,
      o: () => zx,
      r: () => kx,
      s: () => Fx,
      t: () => fx
    });
    const Zx = ["terrain", "liquid", "model", "sky"],
      Px = "bloxdSkyLight",
      Ux = "bloxdSky",
      bx = "bloxdDefaultSkyLight";

    function Fx() {
      const xx = [];
      for (const px of [!1, !0])
        for (const gx of Zx) xx.push({
          strict: px,
          program: gx
        });
      return xx
    }

    function fx(xx) {
      return `${xx.strict?"strict":"allow"}.${xx.program}`
    }

    function zx(xx) {
      return !xx.hooks.vertex && !xx.hooks.surface && !xx.hooks.light
    }

    function kx(xx, px) {
      return "off" !== px && (null === xx || xx.some((xx => xx.key.strict === ("strict" === px) && !zx(xx))))
    }
  },
  56523: (xx, px, gx) => {
    gx.r(px), gx.d(px, {
      SHADER_PACK_INPUTS_BINDING: () => Ux.c,
      SHADER_PACK_INPUTS_GROUP: () => Ux.d,
      SHADER_PACK_INPUTS_SIZE: () => Ux.f,
      SHADER_PACK_INPUTS_VAR: () => Ux.h,
      SHADER_PACK_MODES: () => Ux.k,
      SHADER_PACK_NOISE_BINDINGS: () => Ux.n,
      SHADER_PACK_NOISE_SIZE: () => Ux.p,
      SHADER_PACK_PROGRAMS: () => Zx.e,
      SHADER_PACK_SCENE_DEPTH_BINDING: () => Ux.s,
      SHADER_PACK_SKY_BINDINGS: () => Ux.w,
      SHADER_PACK_SUN_SHADOW_BINDINGS: () => Ux.A,
      SHADER_PACK_SUN_SHADOW_MASK_BINDING: () => Ux.D,
      SHADER_PACK_TEXTURES_BINDING: () => Ux.G,
      SKY_ACCESSOR: () => Zx.g,
      SKY_DEFAULT_ACCESSOR: () => Zx.h,
      SKY_HOOK: () => Zx.l,
      encodeTextureLayers: () => Ux.J,
      flattenVariants: () => Px.c,
      isVariantOff: () => Zx.o,
      packRunsIn: () => Zx.r,
      shaderPackInputsWgsl: () => Ux.K,
      shaderPackNoiseTexels: () => Ux.L,
      shaderPackVariantKeys: () => Zx.s,
      variantKeyId: () => Zx.t,
      writeShaderPackInputs: () => Ux.M
    });
    var Zx = gx(8713),
      Px = gx(8708),
      Ux = gx(39596)
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);