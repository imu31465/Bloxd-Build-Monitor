export const id = 153;
export const ids = [153];
export const modules = {
  36291: (ss, Cs, ts) => {
    ts.d(Cs, {
      startHarnessShaderPack: () => xs
    });
    var ks = ts(8486),
      os = ts(4560),
      Es = ts(8576),
      Ps = ts(8550),
      Os = ts(4557),
      zs = ts(4537),
      hs = ts(4579),
      ps = ts(8579);
    async function xs(ss, Cs) {
      const {
        stored: ts,
        info: xs
      } = await async function(ss, Cs) {
        const ts = await async function(ss) {
          const Cs = await fetch(ss);
          if (!Cs.ok) throw new Error(`Couldn't fetch the shader pack at ${ss}: HTTP ${Cs.status}`);
          const ts = await Cs.json();
          if (!(0, ks.i)(ts)) throw new Error(`The shader pack at ${ss} isn't a shader pack listing source`);
          return ts
        }(ss);
        if (!(0, Os.g)(ts.apiVersion)) throw new Error(`The pack is for shader pack API version ${ts.apiVersion}; this build runs version ${Os.b}`);
        const zs = {
            manifest: {
              apiVersion: ts.apiVersion,
              name: ts.name,
              author: ts.author,
              description: null,
              keepCircleShadows: !0 === ts.keepCircleShadows
            },
            files: ts.files,
            validation: null
          },
          xs = {
            url: ss,
            name: ts.name,
            features: [],
            errors: [],
            runsInMode: !1
          },
          Ds = (0, os.v)(ts.files);
        if ("string" === typeof Ds) return xs.errors = [{
          file: null,
          line: 0,
          message: Ds
        }], {
          stored: zs,
          info: xs
        };
        const qs = await (0, Ps.loadPageShaderPackCompiler)();
        if (!qs) throw new Error("The shader pack compiler couldn't load");
        const fs = await (0, ps.g)(qs, Ds, !1);
        if (!fs) throw new Error("No WebGPU device could validate the shader pack");
        if (xs.errors = [...fs.errors], fs.ok) {
          const ss = qs.JI(Ds, (0, hs.shaderPackTextures)());
          xs.features = (0, os.u)(ss), xs.runsInMode = (0, Es.p)(ss.variants, Cs)
        }
        return {
          stored: {
            ...zs,
            validation: fs
          },
          info: xs
        }
      }(ss, Cs), [Ds] = xs.errors;
      if (Ds) {
        const ss = null === Ds.file ? "" : `${Ds.file}:${Ds.line}: `,
          Cs = xs.errors.length > 1 ? ` (${xs.errors.length-1} more)` : "";
        return {
          info: xs,
          problem: `The shader pack doesn't compile: ${ss}${Ds.message}${Cs}`
        }
      }
      return xs.runsInMode ? ((0, zs.setHarnessUrlShaderPack)(ts, Cs), {
        info: xs,
        problem: null
      }) : {
        info: xs,
        problem: `The shader pack runs nothing in ${Cs} mode`
      }
    }
  },
  8486: (ss, Cs, ts) => {
    ts.d(Cs, {
      B: () => us,
      D: () => Es,
      F: () => Os,
      G: () => Ps,
      I: () => ks,
      L: () => Ds,
      M: () => ps,
      O: () => Ss,
      R: () => xs,
      S: () => hs,
      c: () => Hs,
      e: () => Ms,
      h: () => Ts,
      i: () => qs,
      m: () => As,
      q: () => fs,
      s: () => ns,
      t: () => zs,
      x: () => os
    });
    const ks = ["forest", "desert", "water", "night", "cave"];
    const os = {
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
      Es = ["popular", "updated", "newest"],
      Ps = 3,
      Os = 32,
      zs = 300;

    function hs(ss, Cs) {
      return ss.slice(0, Cs).replace(/[\uD800-\uDBFF]$/, "")
    }
    const ps = 64,
      xs = 512,
      Ds = 18e5;

    function qs(ss) {
      const Cs = ss,
        ts = null === Cs || void 0 === Cs ? void 0 : Cs.files;
      return "number" === typeof(null === Cs || void 0 === Cs ? void 0 : Cs.apiVersion) && "string" === typeof Cs.name && (null === Cs.author || "string" === typeof Cs.author) && (void 0 === Cs.keepCircleShadows || "boolean" === typeof Cs.keepCircleShadows) && "object" === typeof ts && null !== ts && Object.values(ts).every((ss => "string" === typeof ss))
    }

    function fs(ss, Cs) {
      return {
        apiVersion: Cs.apiVersion,
        name: ss.name,
        author: ss.ownerName,
        description: ss.description || null,
        keepCircleShadows: !0 === Cs.keepCircleShadows
      }
    }
    const Hs = "Bloxdhub",
      Ts = "https://bloxdhub.com/shaders";

    function Ms(ss) {
      return `https://bloxdhub.com/workshop/${encodeURIComponent(ss)}`
    }
    const ws = "Screenshot generation failed.",
      Xs = "Its screenshots couldn't be generated:";

    function As(ss) {
      var Cs;
      return ss === ws || null !== (Cs = null === ss || void 0 === ss ? void 0 : ss.startsWith(Xs)) && void 0 !== Cs && Cs
    }

    function Ss(ss, Cs) {
      return `shaderPacks/${ss}/${Cs}.json`
    }

    function us(ss, Cs, ts, ks) {
      return null === Cs.renderId ? ns(ss, Cs.baselineVersion, ts, ks) : `${ss}/${function(ss,Cs,ts,ks){return`shaderPacks/${ss}/${Cs}/${ts}-${ks}.webp`}(Cs.packId,Cs.renderId,ts,ks)}`
    }

    function ns(ss, Cs, ts, ks) {
      return `${ss}/${function(ss,Cs,ts){return`shaderPacks/baseline/${ss}/${Cs}-${ts}.webp`}(Cs,ts,ks)}`
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);