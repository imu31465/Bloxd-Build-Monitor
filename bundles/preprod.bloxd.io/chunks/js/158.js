export const id = 158;
export const ids = [158];
export const modules = {
  36569: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      startHarnessShaderPack: () => Fb
    });
    var Yb = Qb(8572),
      Vb = Qb(4877),
      Hb = Qb(8663),
      Sb = Qb(8637),
      rb = Qb(4869),
      fb = Qb(4848),
      mb = Qb(4895),
      Ab = Qb(8671);
    async function Fb(bb, Lb) {
      const {
        stored: Qb,
        info: Fb
      } = await async function(bb, Lb) {
        const Qb = await async function(bb) {
          const Lb = await fetch(bb);
          if (!Lb.ok) throw new Error(`Couldn't fetch the shader pack at ${bb}: HTTP ${Lb.status}`);
          const Qb = await Lb.json();
          if (!(0, Yb.h)(Qb)) throw new Error(`The shader pack at ${bb} isn't a shader pack listing source`);
          return Qb
        }(bb);
        if (!(0, rb.h)(Qb.apiVersion)) throw new Error(`The pack is for shader pack API version ${Qb.apiVersion}; this build runs version ${rb.d}`);
        const fb = {
            manifest: {
              apiVersion: Qb.apiVersion,
              name: Qb.name,
              author: Qb.author,
              description: null,
              keepCircleShadows: !0 === Qb.keepCircleShadows
            },
            files: Qb.files,
            validation: null
          },
          Fb = {
            url: bb,
            name: Qb.name,
            features: [],
            errors: [],
            runsInMode: !1
          },
          wb = (0, Vb.o)(Qb.files);
        if ("string" === typeof wb) return Fb.errors = [{
          file: null,
          line: 0,
          message: wb
        }], {
          stored: fb,
          info: Fb
        };
        const Xb = await (0, Sb.loadPageShaderPackCompiler)();
        if (!Xb) throw new Error("The shader pack compiler couldn't load");
        const Gb = await (0, Ab.g)(Xb, wb, !1);
        if (!Gb) throw new Error("No WebGPU device could validate the shader pack");
        if (Fb.errors = [...Gb.errors], Gb.ok) {
          const bb = Xb.f4(wb, (0, mb.shaderPackTextures)());
          Fb.features = (0, Vb.l)(bb), Fb.runsInMode = (0, Hb.o)(bb.variants, Lb)
        }
        return {
          stored: {
            ...fb,
            validation: Gb
          },
          info: Fb
        }
      }(bb, Lb), [wb] = Fb.errors;
      if (wb) {
        const bb = null === wb.file ? "" : `${wb.file}:${wb.line}: `,
          Lb = Fb.errors.length > 1 ? ` (${Fb.errors.length-1} more)` : "";
        return {
          info: Fb,
          problem: `The shader pack doesn't compile: ${bb}${wb.message}${Lb}`
        }
      }
      return Fb.runsInMode ? ((0, fb.setHarnessUrlShaderPack)(Qb, Lb), {
        info: Fb,
        problem: null
      }) : {
        info: Fb,
        problem: `The shader pack runs nothing in ${Lb} mode`
      }
    }
  },
  8572: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      A: () => xb,
      D: () => Hb,
      H: () => rb,
      K: () => Sb,
      L: () => Yb,
      P: () => wb,
      R: () => Ab,
      U: () => sb,
      V: () => Fb,
      W: () => mb,
      c: () => Tb,
      d: () => ib,
      g: () => kb,
      h: () => Xb,
      k: () => Nb,
      n: () => Gb,
      o: () => zb,
      s: () => fb,
      w: () => Vb
    });
    const Yb = ["forest", "desert", "water", "night", "cave"];
    const Vb = {
        full: {
          width: 3840,
          height: 2160
        },
        large: {
          width: 1920,
          height: 1080
        },
        thumb: {
          width: 640,
          height: 360
        }
      },
      Hb = ["popular", "updated", "newest"],
      Sb = 3,
      rb = 32,
      fb = 300;

    function mb(bb, Lb) {
      return bb.slice(0, Lb).replace(/[\uD800-\uDBFF]$/, "")
    }
    const Ab = 64,
      Fb = 512,
      wb = 18e5;

    function Xb(bb) {
      const Lb = bb,
        Qb = null === Lb || void 0 === Lb ? void 0 : Lb.files;
      return "number" === typeof(null === Lb || void 0 === Lb ? void 0 : Lb.apiVersion) && "string" === typeof Lb.name && (null === Lb.author || "string" === typeof Lb.author) && (void 0 === Lb.keepCircleShadows || "boolean" === typeof Lb.keepCircleShadows) && "object" === typeof Qb && null !== Qb && Object.values(Qb).every((bb => "string" === typeof bb))
    }

    function Gb(bb, Lb) {
      return {
        apiVersion: Lb.apiVersion,
        name: bb.name,
        author: bb.ownerName,
        description: bb.description || null,
        keepCircleShadows: !0 === Lb.keepCircleShadows
      }
    }
    const Tb = "Bloxdhub",
      kb = "https://bloxdhub.com/shaders";

    function ib(bb) {
      return `https://bloxdhub.com/workshop/${encodeURIComponent(bb)}`
    }
    const ab = "Screenshot generation failed.",
      lb = "Its screenshots couldn't be generated:";

    function Nb(bb) {
      var Lb;
      return bb === ab || null !== (Lb = null === bb || void 0 === bb ? void 0 : bb.startsWith(lb)) && void 0 !== Lb && Lb
    }

    function sb(bb, Lb) {
      return `shaderPacks/${bb}/${Lb}.json`
    }

    function xb(bb, Lb, Qb, Yb) {
      return null === Lb.renderId ? zb(bb, Lb.baselineVersion, Qb, Yb) : `${bb}/${function(bb,Lb,Qb,Yb){return`shaderPacks/${bb}/${Lb}/${Qb}-${Yb}.webp`}(Lb.packId,Lb.renderId,Qb,Yb)}`
    }

    function zb(bb, Lb, Qb, Yb) {
      return `${bb}/${function(bb,Lb,Qb){return`shaderPacks/baseline/${bb}/${Lb}-${Qb}.webp`}(Lb,Qb,Yb)}`
    }
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);