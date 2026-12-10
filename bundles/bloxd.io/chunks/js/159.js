export const id = 159;
export const ids = [159];
export const modules = {
  37072: (ss, ws, Gs) => {
    Gs.d(ws, {
      startHarnessShaderPack: () => Us
    });
    var us = Gs(8819),
      ns = Gs(5168),
      cs = Gs(8900),
      Es = Gs(8875),
      Ks = Gs(5165),
      bs = Gs(5141),
      os = Gs(5187),
      Zs = Gs(8909);
    async function Us(ss, ws) {
      const {
        stored: Gs,
        info: Us
      } = await async function(ss, ws) {
        const Gs = await async function(ss) {
          const ws = await fetch(ss);
          if (!ws.ok) throw new Error(`Couldn't fetch the shader pack at ${ss}: HTTP ${ws.status}`);
          const Gs = await ws.json();
          if (!(0, us.l)(Gs)) throw new Error(`The shader pack at ${ss} isn't a shader pack listing source`);
          return Gs
        }(ss);
        if (!(0, Ks.k)(Gs.apiVersion)) throw new Error(`The pack is for shader pack API version ${Gs.apiVersion}; this build runs version ${Ks.e}`);
        const bs = {
            manifest: {
              apiVersion: Gs.apiVersion,
              name: Gs.name,
              author: Gs.author,
              description: null,
              keepCircleShadows: !0 === Gs.keepCircleShadows
            },
            files: Gs.files,
            validation: null
          },
          Us = {
            url: ss,
            name: Gs.name,
            features: [],
            errors: [],
            runsInMode: !1,
            programsInMode: []
          },
          Ps = (0, ns.s)(Gs.files);
        if ("string" === typeof Ps) return Us.errors = [{
          file: null,
          line: 0,
          message: Ps
        }], {
          stored: bs,
          info: Us
        };
        const xs = await (0, Es.loadPageShaderPackCompiler)();
        if (!xs) throw new Error("The shader pack compiler couldn't load");
        const qs = await (0, Zs.h)(xs, Ps, !1);
        if (!qs) throw new Error("No WebGPU device could validate the shader pack");
        if (Us.errors = [...qs.errors], qs.ok) {
          const ss = xs.Qp(Ps, (0, os.shaderPackTextures)());
          Us.features = (0, ns.p)(ss), Us.runsInMode = (0, cs.o)(ss.variants, ws), Us.programsInMode = cs.b.filter((Gs => (0, cs.o)(ss.variants.filter((ss => ss.key.program === Gs)), ws)))
        }
        return {
          stored: {
            ...bs,
            validation: qs
          },
          info: Us
        }
      }(ss, ws), [Ps] = Us.errors;
      if (Ps) {
        const ss = null === Ps.file ? "" : `${Ps.file}:${Ps.line}: `,
          ws = Us.errors.length > 1 ? ` (${Us.errors.length-1} more)` : "";
        return {
          info: Us,
          problem: `The shader pack doesn't compile: ${ss}${Ps.message}${ws}`
        }
      }
      return Us.runsInMode ? ((0, bs.setHarnessUrlShaderPack)(Gs, ws), {
        info: Us,
        problem: null
      }) : {
        info: Us,
        problem: `The shader pack runs nothing in ${ws} mode`
      }
    }
  },
  8819: (ss, ws, Gs) => {
    Gs.d(ws, {
      A: () => Ks,
      D: () => Es,
      E: () => us,
      G: () => Ps,
      J: () => Zs,
      K: () => gs,
      M: () => Us,
      Q: () => os,
      e: () => ks,
      g: () => Ms,
      i: () => Qs,
      l: () => xs,
      m: () => ms,
      p: () => qs,
      r: () => Ds,
      s: () => bs,
      u: () => ns,
      v: () => rs,
      y: () => cs
    });
    const us = ["forest", "desert", "water", "night", "cave"];
    const ns = {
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
      cs = ["popular", "updated", "newest"],
      Es = 3,
      Ks = 32,
      bs = 300;

    function os(ss, ws) {
      return ss.slice(0, ws).replace(/[\uD800-\uDBFF]$/, "")
    }
    const Zs = 64,
      Us = 512,
      Ps = 18e5;

    function xs(ss) {
      const ws = ss,
        Gs = null === ws || void 0 === ws ? void 0 : ws.files;
      return "number" === typeof(null === ws || void 0 === ws ? void 0 : ws.apiVersion) && "string" === typeof ws.name && (null === ws.author || "string" === typeof ws.author) && (void 0 === ws.keepCircleShadows || "boolean" === typeof ws.keepCircleShadows) && "object" === typeof Gs && null !== Gs && Object.values(Gs).every((ss => "string" === typeof ss))
    }

    function qs(ss, ws) {
      return {
        apiVersion: ws.apiVersion,
        name: ss.name,
        author: ss.ownerName,
        description: ss.description || null,
        keepCircleShadows: !0 === ws.keepCircleShadows
      }
    }
    const ks = "Bloxdhub",
      Qs = "https://bloxdhub.com/shaders";

    function Ms(ss) {
      return `https://bloxdhub.com/workshop/${encodeURIComponent(ss)}`
    }
    const ls = "Screenshot generation failed.",
      Cs = "Its screenshots couldn't be generated:";

    function ms(ss) {
      var ws;
      return ss === ls || null !== (ws = null === ss || void 0 === ss ? void 0 : ss.startsWith(Cs)) && void 0 !== ws && ws
    }

    function gs(ss, ws) {
      return `shaderPacks/${ss}/${ws}.json`
    }

    function rs(ss, ws, Gs, us) {
      return null === ws.renderId ? Ds(ss, ws.baselineVersion, Gs, us) : `${ss}/${function(ss,ws,Gs,us){return`shaderPacks/${ss}/${ws}/${Gs}-${us}.webp`}(ws.packId,ws.renderId,Gs,us)}`
    }

    function Ds(ss, ws, Gs, us) {
      return `${ss}/${function(ss,ws,Gs){return`shaderPacks/baseline/${ss}/${ws}-${Gs}.webp`}(ws,Gs,us)}`
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);