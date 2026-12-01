export const id = 158;
export const ids = [158];
export const modules = {
  7961: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      c: () => ax,
      f: () => Px,
      h: () => fx,
      j: () => Ax
    });
    var rx = Ox(7967);
    const Kx = 6,
      hx = 3,
      cx = 1,
      Jx = 2,
      tx = 4,
      Sx = 8,
      Dx = 16,
      ox = 32,
      ix = 64,
      Xx = 128,
      Ix = ["", "bloxdTerrainVertex", "bloxdTerrainSurface", "bloxdTerrainLight", "bloxdLiquidVertex", "bloxdLiquidSurface", "bloxdLiquidLight", "bloxdModelVertex", "bloxdModelSurface", "bloxdModelLight", "bloxdDefaultSurface", "bloxdDefaultLight"];

    function jx(xx) {
      if (!xx) return 0;
      const Hx = Ix.indexOf(xx);
      if (Hx <= 0) throw new Error(`"${xx}" is not a shader pack hook function`);
      return Hx
    }

    function Nx(xx) {
      if (0 === xx) return null;
      const Hx = Ix[xx];
      if (void 0 === Hx) throw new Error(`${xx} is not a shader pack hook function id`);
      return Hx
    }

    function Ax(xx) {
      const Hx = rx.c.length;
      return {
        strict: xx >= Hx,
        program: rx.c[xx % Hx]
      }
    }

    function fx(xx) {
      return Number(xx.strict) * rx.c.length + rx.c.indexOf(xx.program)
    }

    function Tx(xx) {
      return "" === xx ? [] : xx.split(" ")
    }

    function ax(xx) {
      const Hx = {
        variantFlags: new Uint8Array(Kx),
        hooks: new Uint8Array(Kx * hx),
        moduleCodes: Array(Kx).fill(""),
        reads: Array(2 * Kx).fill("")
      };
      for (const Ox of xx) {
        const xx = fx(Ox.key),
          rx = (xx, Hx) => null === Ox.hooks.surface || Ox.reads.fragment.includes(xx) ? 0 : Hx;
        Hx.variantFlags[xx] = (Ox.sceneDepth ? cx : 0) | (Ox.movesVertices ? Jx : 0) | (Ox.sunShadow ? tx : 0) | (Ox.airShadow ? Sx : 0) | (Ox.discards ? Dx : 0) | rx("localPosition", ox) | rx("enchantSpeed", ix) | rx("enchantTier", Xx), Hx.hooks[xx * hx] = jx(Ox.hooks.vertex), Hx.hooks[xx * hx + 1] = jx(Ox.hooks.surface), Hx.hooks[xx * hx + 2] = jx(Ox.hooks.light), Hx.moduleCodes[xx] = Ox.moduleCode, Hx.reads[2 * xx] = Ox.reads.vertex.join(" "), Hx.reads[2 * xx + 1] = Ox.reads.fragment.join(" ")
      }
      return Hx
    }

    function Px(xx) {
      const {
        hooks: Hx,
        moduleCodes: Ox,
        reads: rx
      } = xx;
      return Array.from(xx.variantFlags, ((xx, Kx) => {
        const ox = Kx * hx;
        return {
          key: Ax(Kx),
          hooks: {
            vertex: Nx(Hx[ox]),
            surface: Nx(Hx[ox + 1]),
            light: Nx(Hx[ox + 2])
          },
          moduleCode: Ox[Kx],
          sceneDepth: 0 !== (xx & cx),
          sunShadow: 0 !== (xx & tx),
          airShadow: 0 !== (xx & Sx),
          movesVertices: 0 !== (xx & Jx),
          discards: 0 !== (xx & Dx),
          reads: {
            vertex: Tx(rx[2 * Kx]),
            fragment: Tx(rx[2 * Kx + 1])
          }
        }
      }))
    }
  },
  38629: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      A: () => Xx,
      D: () => Ix,
      d: () => Kx,
      g: () => rx,
      h: () => ix,
      j: () => Dx,
      m: () => Nx,
      q: () => hx,
      r: () => Jx,
      t: () => tx,
      x: () => cx,
      z: () => jx
    });
    const rx = 3,
      Kx = 0,
      hx = 1,
      cx = 2,
      Jx = {
        uniform: 3,
        aX: 4,
        special: 5,
        volume: 6,
        sampler: 7,
        entities: 8,
        entityGrids: 9
      },
      tx = 10,
      Sx = "BloxdPackInputs",
      Dx = "bloxdPackInputs",
      ox = [{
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
      ix = 80;

    function Xx() {
      const xx = ox.map((xx => {
        let {
          name: Hx,
          type: Ox
        } = xx;
        return `    ${Hx}: ${Ox},\n`
      })).join("");
      return `struct ${Sx} {\n${xx}}\n@group(${rx}) @binding(${Kx}) var<uniform> ${Dx}: ${Sx};\n`
    }

    function Ix(xx, Hx) {
      const Ox = new DataView(xx, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0, ix),
        [rx, Kx, hx, cx, Jx, tx] = ox;
      Ox.setFloat32(rx.offset, Hx.seconds, !0), Ox.setUint32(Kx.offset, Hx.lit ? 1 : 0, !0);
      for (let Sx = 0; Sx < 3; Sx++) Ox.setInt32(hx.offset + 4 * Sx, Hx.renderOffset[Sx], !0), Ox.setFloat32(cx.offset + 4 * Sx, Hx.rOx[Sx], !0), Ox.setFloat32(Jx.offset + 4 * Sx, Hx.eyePosition[Sx], !0), Ox.setFloat32(tx.offset + 4 * Sx, Hx.shadowDirection[Sx], !0)
    }

    function jx(xx) {
      const Hx = new Uint32Array(Math.max(1, xx.length));
      return xx.forEach(((xx, Ox) => {
        let {
          id: rx,
          rotation: Kx
        } = xx;
        Hx[Ox] = 65535 & rx | (3 & Kx) << 16
      })), Hx
    }
    const Nx = {
      off: 0,
      strict: 1,
      allow: 2
    }
  },
  7967: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      c: () => rx,
      e: () => cx,
      i: () => Jx,
      l: () => Kx,
      o: () => hx
    });
    const rx = ["terrain", "liquid", "model"];

    function Kx() {
      const xx = [];
      for (const Hx of [!1, !0])
        for (const Ox of rx) xx.push({
          strict: Hx,
          program: Ox
        });
      return xx
    }

    function hx(xx) {
      return `${xx.strict?"strict":"allow"}.${xx.program}`
    }

    function cx(xx) {
      return !xx.hooks.vertex && !xx.hooks.surface && !xx.hooks.light
    }

    function Jx(xx, Hx) {
      return "off" !== Hx && (null === xx || xx.some((xx => xx.key.strict === ("strict" === Hx) && !cx(xx))))
    }
  },
  54628: (xx, Hx, Ox) => {
    Ox.r(Hx), Ox.d(Hx, {
      SHADER_PACK_INPUTS_BINDING: () => hx.d,
      SHADER_PACK_INPUTS_GROUP: () => hx.g,
      SHADER_PACK_INPUTS_SIZE: () => hx.h,
      SHADER_PACK_INPUTS_VAR: () => hx.j,
      SHADER_PACK_MODES: () => hx.m,
      SHADER_PACK_PROGRAMS: () => rx.c,
      SHADER_PACK_SCENE_DEPTH_BINDING: () => hx.q,
      SHADER_PACK_SUN_SHADOW_BINDINGS: () => hx.r,
      SHADER_PACK_SUN_SHADOW_MASK_BINDING: () => hx.t,
      SHADER_PACK_TEXTURES_BINDING: () => hx.x,
      encodeTextureLayers: () => hx.z,
      flattenVariants: () => Kx.c,
      isVariantOff: () => rx.e,
      packRunsIn: () => rx.i,
      shaderPackInputsWgsl: () => hx.A,
      shaderPackVariantKeys: () => rx.l,
      variantKeyId: () => rx.o,
      writeShaderPackInputs: () => hx.D
    });
    var rx = Ox(7967),
      Kx = Ox(7961),
      hx = Ox(38629)
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);