export const id = 175;
export const ids = [175];
export const modules = {
  8845: (rr, Wr, or) => {
    or.d(Wr, {
      b: () => Ar,
      c: () => fr,
      f: () => Fr,
      j: () => Qr
    });
    var mr = or(8851);
    const xr = 8,
      Vr = 3,
      Zr = 1,
      dr = 2,
      Rr = 4,
      gr = 8,
      Xr = 16,
      nr = 32,
      Sr = 64,
      Er = 128,
      Br = 256,
      Nr = 512,
      Ur = 1024,
      zr = 2048,
      Dr = 16384,
      pr = 32768,
      Kr = ["", "bloxdTerrainVertex", "bloxdTerrainSurface", "bloxdTerrainLight", "bloxdLiquidVertex", "bloxdLiquidSurface", "bloxdLiquidLight", "bloxdModelVertex", "bloxdModelSurface", "bloxdModelLight", "bloxdDefaultSurface", "bloxdDefaultLight", mr.l, mr.k];

    function Lr(rr) {
      if (!rr) return 0;
      const Wr = Kr.indexOf(rr);
      if (Wr <= 0) throw new Error(`"${rr}" is not a shader pack hook function`);
      return Wr
    }

    function lr(rr) {
      if (0 === rr) return null;
      const Wr = Kr[rr];
      if (void 0 === Wr) throw new Error(`${rr} is not a shader pack hook function id`);
      return Wr
    }

    function Qr(rr) {
      const Wr = mr.c.length;
      return {
        strict: rr >= Wr,
        program: mr.c[rr % Wr]
      }
    }

    function Fr(rr) {
      return Number(rr.strict) * mr.c.length + mr.c.indexOf(rr.program)
    }

    function ar(rr) {
      return "" === rr ? [] : rr.split(" ")
    }

    function Cr(rr) {
      if (null === rr) return 0;
      if (rr === mr.l) return Br;
      if (rr === mr.k) return Nr;
      throw new Error(`"${rr}" is not what bloxdSky calls`)
    }

    function Ar(rr) {
      const Wr = {
        variantFlags: new Uint16Array(xr),
        hooks: new Uint8Array(xr * Vr),
        moduleCodes: Array(xr).fill(""),
        reads: Array(2 * xr).fill("")
      };
      for (const or of rr) {
        const rr = Fr(or.key),
          mr = (rr, Wr) => null === or.hooks.surface || or.reads.fragment.includes(rr) ? 0 : Wr;
        Wr.variantFlags[rr] = (or.sceneDepth ? Zr : 0) | (or.movesVertices ? dr : 0) | (or.sunShadow ? Rr : 0) | (or.airShadow ? gr : 0) | (or.discards ? Xr : 0) | mr("localPosition", nr) | mr("enchantSpeed", Sr) | mr("enchantTier", Er) | Cr(or.sky) | (or.noise ? Ur : 0) | (or.stars ? zr : 0) | (or.texel ? Dr : 0) | (or.skyCells ? pr : 0), Wr.hooks[rr * Vr] = Lr(or.hooks.vertex), Wr.hooks[rr * Vr + 1] = Lr(or.hooks.surface), Wr.hooks[rr * Vr + 2] = Lr(or.hooks.light), Wr.moduleCodes[rr] = or.moduleCode, Wr.reads[2 * rr] = or.reads.vertex.join(" "), Wr.reads[2 * rr + 1] = or.reads.fragment.join(" ")
      }
      if (rr.some((rr => void 0 !== rr.retryModuleCode))) {
        const or = Array(xr).fill("");
        for (const Wr of rr) or[Fr(Wr.key)] = Wr.retryModuleCode ?? "";
        Wr.moduleCodes.push(...or)
      }
      return Wr
    }

    function fr(rr) {
      const {
        hooks: Wr,
        moduleCodes: or,
        reads: nr
      } = rr;
      return Array.from(rr.variantFlags, ((rr, Sr) => {
        const Er = Sr * Vr,
          Kr = or[xr + Sr];
        return {
          key: Qr(Sr),
          hooks: {
            vertex: lr(Wr[Er]),
            surface: lr(Wr[Er + 1]),
            light: lr(Wr[Er + 2])
          },
          moduleCode: or[Sr],
          sceneDepth: 0 !== (rr & Zr),
          sunShadow: 0 !== (rr & Rr),
          airShadow: 0 !== (rr & gr),
          movesVertices: 0 !== (rr & dr),
          discards: 0 !== (rr & Xr),
          sky: 0 !== (rr & Br) ? mr.l : 0 !== (rr & Nr) ? mr.k : null,
          noise: 0 !== (rr & Ur),
          stars: 0 !== (rr & zr),
          texel: 0 !== (rr & Dr),
          skyCells: 0 !== (rr & pr),
          skyCellReach: /fn bloxdCloudSignedDistance(Ahead)?\(/.test(or[Sr]),
          reads: {
            vertex: ar(nr[2 * Sr]),
            fragment: ar(nr[2 * Sr + 1])
          },
          ...Kr ? {
            retryModuleCode: Kr
          } : {}
        }
      }))
    }
  },
  39920: (rr, Wr, or) => {
    or.d(Wr, {
      A: () => Rr,
      B: () => Zr,
      D: () => pr,
      E: () => Ur,
      H: () => zr,
      I: () => Dr,
      c: () => xr,
      d: () => mr,
      g: () => Nr,
      h: () => Er,
      k: () => Kr,
      o: () => Xr,
      s: () => nr,
      t: () => Vr,
      v: () => gr,
      y: () => dr
    });
    const mr = 3,
      xr = 0,
      Vr = 1,
      Zr = 2,
      dr = {
        uniform: 3,
        HS: 4,
        special: 5,
        volume: 6,
        sampler: 7,
        entities: 8,
        entityGrids: 9
      },
      Rr = 10,
      gr = {
        uniform: 11,
        cube: 12,
        sampler: 13,
        lookup: 22,
        lookupSampler: 23
      },
      Xr = {
        texture: 14,
        sampler: 15
      },
      nr = 256,
      Sr = "BloxdPackInputs",
      Er = "bloxdPackInputs",
      Br = [{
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
      Nr = 80;

    function Ur() {
      const rr = Br.map((rr => {
          let {
            name: Wr,
            type: or
          } = rr;
          return `    ${Wr}: ${or},\n`
        })).join(""),
        Wr = `@group(${mr})`,
        or = Xr;
      return `struct ${Sr} {\n${rr}}\n${Wr} @binding(${xr}) var<uniform> ${Er}: ${Sr};\n${Wr} @binding(${or.texture}) var bloxdNoiseTexture: texture_2d<f32>;\n${Wr} @binding(${or.sampler}) var bloxdNoiseSampler: sampler;\n`
    }

    function zr() {
      const rr = new Uint8Array(nr * nr * 4);
      for (let Wr = 0; Wr < rr.length; Wr++) {
        let or = Wr ^ Wr >>> 16;
        or = Math.imul(or, 2146121005), or ^= or >>> 15, or = Math.imul(or, 2221713035), rr[Wr] = (or ^ or >>> 16) >>> 24
      }
      return rr
    }

    function Dr(rr, Wr) {
      const or = new DataView(rr, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0, Nr),
        [mr, xr, Vr, Zr, dr, Rr] = Br;
      or.setFloat32(mr.offset, Wr.seconds, !0), or.setUint32(xr.offset, Wr.lit ? 1 : 0, !0);
      for (let gr = 0; gr < 3; gr++) or.setInt32(Vr.offset + 4 * gr, Wr.renderOffset[gr], !0), or.setFloat32(Zr.offset + 4 * gr, Wr.sunDirection[gr], !0), or.setFloat32(dr.offset + 4 * gr, Wr.eyePosition[gr], !0), or.setFloat32(Rr.offset + 4 * gr, Wr.shadowDirection[gr], !0)
    }

    function pr(rr) {
      const Wr = new Uint32Array(Math.max(1, rr.length));
      return rr.forEach(((rr, or) => {
        let {
          id: mr,
          rotation: xr
        } = rr;
        Wr[or] = 65535 & mr | (3 & xr) << 16
      })), Wr
    }
    const Kr = {
      off: 0,
      strict: 1,
      allow: 2
    }
  },
  8851: (rr, Wr, or) => {
    or.d(Wr, {
      c: () => mr,
      g: () => Vr,
      k: () => Zr,
      l: () => xr,
      o: () => gr,
      r: () => Xr,
      s: () => dr,
      v: () => Rr
    });
    const mr = ["terrain", "liquid", "model", "sky"],
      xr = "bloxdSkyLight",
      Vr = "bloxdSky",
      Zr = "bloxdDefaultSkyLight";

    function dr() {
      const rr = [];
      for (const Wr of [!1, !0])
        for (const or of mr) rr.push({
          strict: Wr,
          program: or
        });
      return rr
    }

    function Rr(rr) {
      return `${rr.strict?"strict":"allow"}.${rr.program}`
    }

    function gr(rr) {
      return !rr.hooks.vertex && !rr.hooks.surface && !rr.hooks.light
    }

    function Xr(rr, Wr) {
      return "off" !== Wr && (null === rr || rr.some((rr => rr.key.strict === ("strict" === Wr) && !gr(rr))))
    }
  },
  53184: (rr, Wr, or) => {
    or.r(Wr), or.d(Wr, {
      SHADER_PACK_INPUTS_BINDING: () => Vr.c,
      SHADER_PACK_INPUTS_GROUP: () => Vr.d,
      SHADER_PACK_INPUTS_SIZE: () => Vr.g,
      SHADER_PACK_INPUTS_VAR: () => Vr.h,
      SHADER_PACK_MODES: () => Vr.k,
      SHADER_PACK_NOISE_BINDINGS: () => Vr.o,
      SHADER_PACK_NOISE_SIZE: () => Vr.s,
      SHADER_PACK_PROGRAMS: () => mr.c,
      SHADER_PACK_SCENE_DEPTH_BINDING: () => Vr.t,
      SHADER_PACK_SKY_BINDINGS: () => Vr.v,
      SHADER_PACK_SUN_SHADOW_BINDINGS: () => Vr.y,
      SHADER_PACK_SUN_SHADOW_MASK_BINDING: () => Vr.A,
      SHADER_PACK_TEXTURES_BINDING: () => Vr.B,
      SKY_ACCESSOR: () => mr.g,
      SKY_DEFAULT_ACCESSOR: () => mr.k,
      SKY_HOOK: () => mr.l,
      encodeTextureLayers: () => Vr.D,
      flattenVariants: () => xr.b,
      isVariantOff: () => mr.o,
      packRunsIn: () => mr.r,
      shaderPackInputsWgsl: () => Vr.E,
      shaderPackNoiseTexels: () => Vr.H,
      shaderPackVariantKeys: () => mr.s,
      variantKeyId: () => mr.v,
      writeShaderPackInputs: () => Vr.I
    });
    var mr = or(8851),
      xr = or(8845),
      Vr = or(39920)
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);