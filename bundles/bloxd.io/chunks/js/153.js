export const id = 153;
export const ids = [153];
export const modules = {
  36218: (ss, Ms, qs) => {
    qs.d(Ms, {
      startHarnessShaderPack: () => Xs
    });
    var Ps = qs(8277),
      as = qs(4472),
      Ys = qs(8346),
      bs = qs(8328),
      gs = qs(4464),
      vs = qs(4441),
      Fs = qs(4495),
      zs = qs(8355);
    async function Xs(ss, Ms) {
      const {
        stored: qs,
        info: Xs
      } = await async function(ss, Ms) {
        const qs = await async function(ss) {
          const Ms = await fetch(ss);
          if (!Ms.ok) throw new Error(`Couldn't fetch the shader pack at ${ss}: HTTP ${Ms.status}`);
          const qs = await Ms.json();
          if (!(0, Ps.i)(qs)) throw new Error(`The shader pack at ${ss} isn't a shader pack listing source`);
          return qs
        }(ss);
        if (!(0, gs.g)(qs.apiVersion)) throw new Error(`The pack is for shader pack API version ${qs.apiVersion}; this build runs version ${gs.e}`);
        const vs = {
            manifest: {
              apiVersion: qs.apiVersion,
              name: qs.name,
              author: qs.author,
              description: null,
              keepCircleShadows: !0 === qs.keepCircleShadows
            },
            files: qs.files,
            validation: null
          },
          Xs = {
            url: ss,
            name: qs.name,
            features: [],
            errors: [],
            runsInMode: !1
          },
          ds = (0, as.w)(qs.files);
        if ("string" === typeof ds) return Xs.errors = [{
          file: null,
          line: 0,
          message: ds
        }], {
          stored: vs,
          info: Xs
        };
        const os = await (0, bs.loadPageShaderPackCompiler)();
        if (!os) throw new Error("The shader pack compiler couldn't load");
        const Bs = await (0, zs.g)(os, ds, !1);
        if (!Bs) throw new Error("No WebGPU device could validate the shader pack");
        if (Xs.errors = [...Bs.errors], Bs.ok) {
          const ss = os.WC(ds, (0, Fs.shaderPackTextures)());
          Xs.features = (0, as.s)(ss), Xs.runsInMode = (0, Ys.n)(ss.variants, Ms)
        }
        return {
          stored: {
            ...vs,
            validation: Bs
          },
          info: Xs
        }
      }(ss, Ms), [ds] = Xs.errors;
      if (ds) {
        const ss = null === ds.file ? "" : `${ds.file}:${ds.line}: `,
          Ms = Xs.errors.length > 1 ? ` (${Xs.errors.length-1} more)` : "";
        return {
          info: Xs,
          problem: `The shader pack doesn't compile: ${ss}${ds.message}${Ms}`
        }
      }
      return Xs.runsInMode ? ((0, vs.setHarnessUrlShaderPack)(qs, Ms), {
        info: Xs,
        problem: null
      }) : {
        info: Xs,
        problem: `The shader pack runs nothing in ${Ms} mode`
      }
    }
  },
  8277: (ss, Ms, qs) => {
    qs.d(Ms, {
      B: () => gs,
      F: () => bs,
      G: () => Ps,
      I: () => ds,
      M: () => zs,
      Q: () => Us,
      T: () => Xs,
      W: () => Fs,
      d: () => Os,
      g: () => Ds,
      h: () => is,
      i: () => os,
      m: () => Zs,
      p: () => Bs,
      q: () => Ws,
      r: () => vs,
      s: () => as,
      t: () => Qs,
      x: () => Ys
    });
    const Ps = ["forest", "desert", "water", "night", "cave"];
    const as = {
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
      Ys = ["popular", "updated", "newest"],
      bs = 3,
      gs = 32,
      vs = 300;

    function Fs(ss, Ms) {
      return ss.slice(0, Ms).replace(/[\uD800-\uDBFF]$/, "")
    }
    const zs = 64,
      Xs = 512,
      ds = 18e5;

    function os(ss) {
      const Ms = ss,
        qs = null === Ms || void 0 === Ms ? void 0 : Ms.files;
      return "number" === typeof(null === Ms || void 0 === Ms ? void 0 : Ms.apiVersion) && "string" === typeof Ms.name && (null === Ms.author || "string" === typeof Ms.author) && (void 0 === Ms.keepCircleShadows || "boolean" === typeof Ms.keepCircleShadows) && "object" === typeof qs && null !== qs && Object.values(qs).every((ss => "string" === typeof ss))
    }

    function Bs(ss, Ms) {
      return {
        apiVersion: Ms.apiVersion,
        name: ss.name,
        author: ss.ownerName,
        description: ss.description || null,
        keepCircleShadows: !0 === Ms.keepCircleShadows
      }
    }
    const Os = "Bloxdhub",
      is = "https://bloxdhub.com/shaders";

    function Ds(ss) {
      return `https://bloxdhub.com/workshop/${encodeURIComponent(ss)}`
    }
    const ts = "Screenshot generation failed.",
      Gs = "Its screenshots couldn't be generated:";

    function Zs(ss) {
      var Ms;
      return ss === ts || null !== (Ms = null === ss || void 0 === ss ? void 0 : ss.startsWith(Gs)) && void 0 !== Ms && Ms
    }

    function Us(ss, Ms) {
      return `shaderPacks/${ss}/${Ms}.json`
    }

    function Qs(ss, Ms, qs, Ps) {
      return null === Ms.renderId ? Ws(ss, Ms.baselineVersion, qs, Ps) : `${ss}/${function(ss,Ms,qs,Ps){return`shaderPacks/${ss}/${Ms}/${qs}-${Ps}.webp`}(Ms.packId,Ms.renderId,qs,Ps)}`
    }

    function Ws(ss, Ms, qs, Ps) {
      return `${ss}/${function(ss,Ms,qs){return`shaderPacks/baseline/${ss}/${Ms}-${qs}.webp`}(Ms,qs,Ps)}`
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);