export const id = 153;
export const ids = [153];
export const modules = {
  36431: (ss, ds, xs) => {
    xs.d(ds, {
      startHarnessShaderPack: () => Ns
    });
    var fs = xs(8337),
      Bs = xs(4511),
      Gs = xs(8411),
      Ys = xs(8393),
      Xs = xs(4507),
      rs = xs(4495),
      Es = xs(4532),
      qs = xs(8416);
    async function Ns(ss, ds) {
      const {
        stored: xs,
        info: Ns
      } = await async function(ss, ds) {
        const xs = await async function(ss) {
          const ds = await fetch(ss);
          if (!ds.ok) throw new Error(`Couldn't fetch the shader pack at ${ss}: HTTP ${ds.status}`);
          const xs = await ds.json();
          if (!(0, fs.i)(xs)) throw new Error(`The shader pack at ${ss} isn't a shader pack listing source`);
          return xs
        }(ss);
        if (!(0, Xs.i)(xs.apiVersion)) throw new Error(`The pack is for shader pack API version ${xs.apiVersion}; this build runs version ${Xs.b}`);
        const rs = {
            manifest: {
              apiVersion: xs.apiVersion,
              name: xs.name,
              author: xs.author,
              description: null,
              keepCircleShadows: !0 === xs.keepCircleShadows
            },
            files: xs.files,
            validation: null
          },
          Ns = {
            url: ss,
            name: xs.name,
            features: [],
            errors: [],
            runsInMode: !1
          },
          Ks = (0, Bs.v)(xs.files);
        if ("string" === typeof Ks) return Ns.errors = [{
          file: null,
          line: 0,
          message: Ks
        }], {
          stored: rs,
          info: Ns
        };
        const ws = await (0, Ys.loadPageShaderPackCompiler)();
        if (!ws) throw new Error("The shader pack compiler couldn't load");
        const Ls = await (0, qs.i)(ws, Ks, !1);
        if (!Ls) throw new Error("No WebGPU device could validate the shader pack");
        if (Ns.errors = [...Ls.errors], Ls.ok) {
          const ss = ws.K4(Ks, (0, Es.shaderPackTextures)());
          Ns.features = (0, Bs.u)(ss), Ns.runsInMode = (0, Gs.q)(ss.variants, ds)
        }
        return {
          stored: {
            ...rs,
            validation: Ls
          },
          info: Ns
        }
      }(ss, ds), [Ks] = Ns.errors;
      if (Ks) {
        const ss = null === Ks.file ? "" : `${Ks.file}:${Ks.line}: `,
          ds = Ns.errors.length > 1 ? ` (${Ns.errors.length-1} more)` : "";
        return {
          info: Ns,
          problem: `The shader pack doesn't compile: ${ss}${Ks.message}${ds}`
        }
      }
      return Ns.runsInMode ? ((0, rs.setHarnessUrlShaderPack)(xs, ds), {
        info: Ns,
        problem: null
      }) : {
        info: Ns,
        problem: `The shader pack runs nothing in ${ds} mode`
      }
    }
  },
  8337: (ss, ds, xs) => {
    xs.d(ds, {
      A: () => es,
      C: () => Gs,
      G: () => Xs,
      I: () => Ys,
      M: () => fs,
      P: () => Ks,
      R: () => qs,
      S: () => gs,
      T: () => Ns,
      X: () => Es,
      b: () => Vs,
      d: () => is,
      h: () => Fs,
      i: () => ws,
      m: () => us,
      n: () => Ls,
      r: () => Rs,
      t: () => rs,
      w: () => Bs
    });
    const fs = ["forest", "desert", "water", "night", "cave"];
    const Bs = {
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
      Gs = ["popular", "updated", "newest"],
      Ys = 3,
      Xs = 32,
      rs = 300;

    function Es(ss, ds) {
      return ss.slice(0, ds).replace(/[\uD800-\uDBFF]$/, "")
    }
    const qs = 64,
      Ns = 512,
      Ks = 18e5;

    function ws(ss) {
      const ds = ss,
        xs = null === ds || void 0 === ds ? void 0 : ds.files;
      return "number" === typeof(null === ds || void 0 === ds ? void 0 : ds.apiVersion) && "string" === typeof ds.name && (null === ds.author || "string" === typeof ds.author) && (void 0 === ds.keepCircleShadows || "boolean" === typeof ds.keepCircleShadows) && "object" === typeof xs && null !== xs && Object.values(xs).every((ss => "string" === typeof ss))
    }

    function Ls(ss, ds) {
      return {
        apiVersion: ds.apiVersion,
        name: ss.name,
        author: ss.ownerName,
        description: ss.description || null,
        keepCircleShadows: !0 === ds.keepCircleShadows
      }
    }
    const Vs = "Bloxdhub",
      Fs = "https://bloxdhub.com/shaders";

    function is(ss) {
      return `https://bloxdhub.com/workshop/${encodeURIComponent(ss)}`
    }
    const Os = "Screenshot generation failed.",
      ps = "Its screenshots couldn't be generated:";

    function us(ss) {
      var ds;
      return ss === Os || null !== (ds = null === ss || void 0 === ss ? void 0 : ss.startsWith(ps)) && void 0 !== ds && ds
    }

    function gs(ss, ds) {
      return `shaderPacks/${ss}/${ds}.json`
    }

    function es(ss, ds, xs, fs) {
      return null === ds.renderId ? Rs(ss, ds.baselineVersion, xs, fs) : `${ss}/${function(ss,ds,xs,fs){return`shaderPacks/${ss}/${ds}/${xs}-${fs}.webp`}(ds.packId,ds.renderId,xs,fs)}`
    }

    function Rs(ss, ds, xs, fs) {
      return `${ss}/${function(ss,ds,xs){return`shaderPacks/baseline/${ss}/${ds}-${xs}.webp`}(ds,xs,fs)}`
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);