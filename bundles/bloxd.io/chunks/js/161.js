export const id = 161;
export const ids = [161];
export const modules = {
  7922: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => Hr,
      c: () => Er,
      f: () => lr,
      i: () => cr
    });
    var pr = tr(7927);
    const sr = 8,
      Kr = 3,
      Cr = 1,
      br = 2,
      kr = 4,
      Sr = 8,
      Rr = 16,
      Nr = 32,
      yr = 64,
      qr = 128,
      Br = 256,
      ar = 512,
      er = 1024,
      Zr = 2048,
      vr = 16384,
      wr = 32768,
      xr = ["", "bloxdTerrainVertex", "bloxdTerrainSurface", "bloxdTerrainLight", "bloxdLiquidVertex", "bloxdLiquidSurface", "bloxdLiquidLight", "bloxdModelVertex", "bloxdModelSurface", "bloxdModelLight", "bloxdDefaultSurface", "bloxdDefaultLight", pr.k, pr.i];

    function jr(rr) {
      if (!rr) return 0;
      const Lr = xr.indexOf(rr);
      if (Lr <= 0) throw new Error(`"${rr}" is not a shader pack hook function`);
      return Lr
    }

    function gr(rr) {
      if (0 === rr) return null;
      const Lr = xr[rr];
      if (void 0 === Lr) throw new Error(`${rr} is not a shader pack hook function id`);
      return Lr
    }

    function cr(rr) {
      const Lr = pr.c.length;
      return {
        strict: rr >= Lr,
        program: pr.c[rr % Lr]
      }
    }

    function lr(rr) {
      return Number(rr.strict) * pr.c.length + pr.c.indexOf(rr.program)
    }

    function fr(rr) {
      return "" === rr ? [] : rr.split(" ")
    }

    function ur(rr) {
      if (null === rr) return 0;
      if (rr === pr.k) return Br;
      if (rr === pr.i) return ar;
      throw new Error(`"${rr}" is not what bloxdSky calls`)
    }

    function Hr(rr) {
      const Lr = {
        variantFlags: new Uint16Array(sr),
        hooks: new Uint8Array(sr * Kr),
        moduleCodes: Array(sr).fill(""),
        reads: Array(2 * sr).fill("")
      };
      for (const tr of rr) {
        const rr = lr(tr.key),
          pr = (rr, Lr) => null === tr.hooks.surface || tr.reads.fragment.includes(rr) ? 0 : Lr;
        Lr.variantFlags[rr] = (tr.sceneDepth ? Cr : 0) | (tr.movesVertices ? br : 0) | (tr.sunShadow ? kr : 0) | (tr.airShadow ? Sr : 0) | (tr.discards ? Rr : 0) | pr("localPosition", Nr) | pr("enchantSpeed", yr) | pr("enchantTier", qr) | ur(tr.sky) | (tr.noise ? er : 0) | (tr.stars ? Zr : 0) | (tr.texel ? vr : 0) | (tr.skyCells ? wr : 0), Lr.hooks[rr * Kr] = jr(tr.hooks.vertex), Lr.hooks[rr * Kr + 1] = jr(tr.hooks.surface), Lr.hooks[rr * Kr + 2] = jr(tr.hooks.light), Lr.moduleCodes[rr] = tr.moduleCode, Lr.reads[2 * rr] = tr.reads.vertex.join(" "), Lr.reads[2 * rr + 1] = tr.reads.fragment.join(" ")
      }
      return Lr
    }

    function Er(rr) {
      const {
        hooks: Lr,
        moduleCodes: tr,
        reads: sr
      } = rr;
      return Array.from(rr.variantFlags, ((rr, Nr) => {
        const yr = Nr * Kr;
        return {
          key: cr(Nr),
          hooks: {
            vertex: gr(Lr[yr]),
            surface: gr(Lr[yr + 1]),
            light: gr(Lr[yr + 2])
          },
          moduleCode: tr[Nr],
          sceneDepth: 0 !== (rr & Cr),
          sunShadow: 0 !== (rr & kr),
          airShadow: 0 !== (rr & Sr),
          movesVertices: 0 !== (rr & br),
          discards: 0 !== (rr & Rr),
          sky: 0 !== (rr & Br) ? pr.k : 0 !== (rr & ar) ? pr.i : null,
          noise: 0 !== (rr & er),
          stars: 0 !== (rr & Zr),
          texel: 0 !== (rr & vr),
          skyCells: 0 !== (rr & wr),
          skyCellReach: /fn bloxdCloudSignedDistance(Ahead)?\(/.test(tr[Nr]),
          reads: {
            vertex: fr(sr[2 * Nr]),
            fragment: fr(sr[2 * Nr + 1])
          }
        }
      }))
    }
  },
  38449: (rr, Lr, tr) => {
    tr.d(Lr, {
      A: () => kr,
      E: () => Cr,
      G: () => wr,
      H: () => er,
      J: () => Zr,
      L: () => vr,
      c: () => sr,
      f: () => pr,
      h: () => ar,
      k: () => qr,
      l: () => xr,
      o: () => Rr,
      p: () => Nr,
      r: () => Kr,
      s: () => Sr,
      w: () => br
    });
    const pr = 3,
      sr = 0,
      Kr = 1,
      Cr = 2,
      br = {
        uniform: 3,
        qq: 4,
        special: 5,
        volume: 6,
        sampler: 7,
        entities: 8,
        entityGrids: 9
      },
      kr = 10,
      Sr = {
        uniform: 11,
        cube: 12,
        sampler: 13,
        lookup: 22,
        lookupSampler: 23
      },
      Rr = {
        texture: 14,
        sampler: 15
      },
      Nr = 256,
      yr = "BloxdPackInputs",
      qr = "bloxdPackInputs",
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
      ar = 80;

    function er() {
      const rr = Br.map((rr => {
          let {
            name: Lr,
            type: tr
          } = rr;
          return `    ${Lr}: ${tr},\n`
        })).join(""),
        Lr = `@group(${pr})`,
        tr = Rr;
      return `struct ${yr} {\n${rr}}\n${Lr} @binding(${sr}) var<uniform> ${qr}: ${yr};\n${Lr} @binding(${tr.texture}) var bloxdNoiseTexture: texture_2d<f32>;\n${Lr} @binding(${tr.sampler}) var bloxdNoiseSampler: sampler;\n`
    }

    function Zr() {
      const rr = new Uint8Array(Nr * Nr * 4);
      for (let Lr = 0; Lr < rr.length; Lr++) {
        let tr = Lr ^ Lr >>> 16;
        tr = Math.imul(tr, 2146121005), tr ^= tr >>> 15, tr = Math.imul(tr, 2221713035), rr[Lr] = (tr ^ tr >>> 16) >>> 24
      }
      return rr
    }

    function vr(rr, Lr) {
      const tr = new DataView(rr, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0, ar),
        [pr, sr, Kr, Cr, br, kr] = Br;
      tr.setFloat32(pr.offset, Lr.seconds, !0), tr.setUint32(sr.offset, Lr.lit ? 1 : 0, !0);
      for (let Sr = 0; Sr < 3; Sr++) tr.setInt32(Kr.offset + 4 * Sr, Lr.renderOffset[Sr], !0), tr.setFloat32(Cr.offset + 4 * Sr, Lr.sunDirection[Sr], !0), tr.setFloat32(br.offset + 4 * Sr, Lr.eyePosition[Sr], !0), tr.setFloat32(kr.offset + 4 * Sr, Lr.shadowDirection[Sr], !0)
    }

    function wr(rr) {
      const Lr = new Uint32Array(Math.max(1, rr.length));
      return rr.forEach(((rr, tr) => {
        let {
          id: pr,
          rotation: sr
        } = rr;
        Lr[tr] = 65535 & pr | (3 & sr) << 16
      })), Lr
    }
    const xr = {
      off: 0,
      strict: 1,
      allow: 2
    }
  },
  7927: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => pr,
      e: () => Kr,
      i: () => Cr,
      k: () => sr,
      o: () => Sr,
      q: () => Rr,
      r: () => br,
      s: () => kr
    });
    const pr = ["terrain", "liquid", "model", "sky"],
      sr = "bloxdSkyLight",
      Kr = "bloxdSky",
      Cr = "bloxdDefaultSkyLight";

    function br() {
      const rr = [];
      for (const Lr of [!1, !0])
        for (const tr of pr) rr.push({
          strict: Lr,
          program: tr
        });
      return rr
    }

    function kr(rr) {
      return `${rr.strict?"strict":"allow"}.${rr.program}`
    }

    function Sr(rr) {
      return !rr.hooks.vertex && !rr.hooks.surface && !rr.hooks.light
    }

    function Rr(rr, Lr) {
      return "off" !== Lr && (null === rr || rr.some((rr => rr.key.strict === ("strict" === Lr) && !Sr(rr))))
    }
  },
  54570: (rr, Lr, tr) => {
    tr.r(Lr), tr.d(Lr, {
      SHADER_PACK_INPUTS_BINDING: () => Kr.c,
      SHADER_PACK_INPUTS_GROUP: () => Kr.f,
      SHADER_PACK_INPUTS_SIZE: () => Kr.h,
      SHADER_PACK_INPUTS_VAR: () => Kr.k,
      SHADER_PACK_MODES: () => Kr.l,
      SHADER_PACK_NOISE_BINDINGS: () => Kr.o,
      SHADER_PACK_NOISE_SIZE: () => Kr.p,
      SHADER_PACK_PROGRAMS: () => pr.c,
      SHADER_PACK_SCENE_DEPTH_BINDING: () => Kr.r,
      SHADER_PACK_SKY_BINDINGS: () => Kr.s,
      SHADER_PACK_SUN_SHADOW_BINDINGS: () => Kr.w,
      SHADER_PACK_SUN_SHADOW_MASK_BINDING: () => Kr.A,
      SHADER_PACK_TEXTURES_BINDING: () => Kr.E,
      SKY_ACCESSOR: () => pr.e,
      SKY_DEFAULT_ACCESSOR: () => pr.i,
      SKY_HOOK: () => pr.k,
      encodeTextureLayers: () => Kr.G,
      flattenVariants: () => sr.b,
      isVariantOff: () => pr.o,
      packRunsIn: () => pr.q,
      shaderPackInputsWgsl: () => Kr.H,
      shaderPackNoiseTexels: () => Kr.J,
      shaderPackVariantKeys: () => pr.r,
      variantKeyId: () => pr.s,
      writeShaderPackInputs: () => Kr.L
    });
    var pr = tr(7927),
      sr = tr(7922),
      Kr = tr(38449)
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);