export const id = 150;
export const ids = [150];
export const modules = {
  54602: (ss, Qs, fs) => {
    fs.d(Qs, {
      startHarnessShaderPack: () => Hs
    });
    var Ts = fs(7725),
      ws = fs(6175),
      Ds = fs(7812),
      Ks = fs(7778),
      ls = fs(6171),
      Fs = fs(41284),
      vs = fs(7797),
      Us = fs(7815);
    async function Hs(ss, Qs) {
      const {
        stored: fs,
        info: Hs
      } = await async function(ss, Qs) {
        const fs = await async function(ss) {
          const Qs = await fetch(ss);
          if (!Qs.ok) throw new Error(`Couldn't fetch the shader pack at ${ss}: HTTP ${Qs.status}`);
          const fs = await Qs.json();
          if (!(0, Ts.l)(fs)) throw new Error(`The shader pack at ${ss} isn't a shader pack listing source`);
          return fs
        }(ss);
        if (!(0, ls.h)(fs.apiVersion)) throw new Error(`The pack is for shader pack API version ${fs.apiVersion}; this build runs version ${ls.d}`);
        const Fs = {
            manifest: {
              apiVersion: fs.apiVersion,
              name: fs.name,
              author: fs.author,
              description: null,
              keepCircleShadows: !0 === fs.keepCircleShadows
            },
            files: fs.files,
            validation: null
          },
          Hs = {
            url: ss,
            name: fs.name,
            features: [],
            errors: [],
            runsInMode: !1
          },
          as = (0, ws.v)(fs.files);
        if ("string" === typeof as) return Hs.errors = [{
          file: null,
          line: 0,
          message: as
        }], {
          stored: Fs,
          info: Hs
        };
        const Bs = await (0, Ks.loadPageShaderPackCompiler)();
        if (!Bs) throw new Error("The shader pack compiler couldn't load");
        const Os = await (0, Us.e)(Bs, as);
        if (!Os) throw new Error("No WebGPU device could validate the shader pack");
        if (Hs.errors = [...Os.errors], Os.ok) {
          const ss = Bs.ffs(as, (0, vs.shaderPackTextures)());
          Hs.features = (0, ws.u)(ss), Hs.runsInMode = (0, Ds.g)(ss.variants, Qs)
        }
        return {
          stored: {
            ...Fs,
            validation: Os
          },
          info: Hs
        }
      }(ss, Qs), [as] = Hs.errors;
      if (as) {
        const ss = null === as.file ? "" : `${as.file}:${as.line}: `,
          Qs = Hs.errors.length > 1 ? ` (${Hs.errors.length-1} more)` : "";
        return {
          info: Hs,
          problem: `The shader pack doesn't compile: ${ss}${as.message}${Qs}`
        }
      }
      return Hs.runsInMode ? ((0, Fs.setHarnessUrlShaderPack)(fs, Qs), {
        info: Hs,
        problem: null
      }) : {
        info: Hs,
        problem: `The shader pack runs nothing in ${Qs} mode`
      }
    }
  },
  7818: (ss, Qs, fs) => {
    fs.r(Qs), fs.d(Qs, {
      forgetShaderPackActiveHint: () => ds,
      isOtherApiVersion: () => ks,
      isShaderPackActive: () => Ns,
      isShaderPackChangePending: () => Cs,
      markShaderPackChangePending: () => Gs,
      pageShaderPackValidationVersion: () => hs,
      reconcileStoredShaderPackHint: () => Ls,
      removeShaderPack: () => ns,
      replaceShaderPack: () => Ms,
      saveShaderPack: () => As,
      shaderPackNeedsCheck: () => Zs,
      storedPackOutcome: () => cs,
      storedShaderPackFiles: () => as,
      toStoredShaderPack: () => Hs
    });
    var Ts = fs(6175),
      ws = fs(6171),
      Ds = fs(34),
      Ks = fs(4952),
      ls = fs(7827),
      Fs = fs(7797);
    const vs = "shaderPackChangePending";
    let Us = null;

    function Hs(ss, Qs, fs) {
      return {
        manifest: ss.manifest,
        files: (0, Ts.x)(ss.files),
        validation: Qs,
        ...fs && {
          listing: fs
        }
      }
    }

    function as(ss) {
      return Object.keys(ss.files).map((Qs => ({
        path: Qs,
        source: ss.files[Qs]
      })))
    }
    let Bs = Promise.resolve();

    function Os(ss) {
      const Qs = Bs.then(ss);
      return Bs = Qs.catch((() => {})), Qs
    }

    function As(ss, Qs) {
      return Os((() => ys(ss, Qs)))
    }

    function Ms(ss, Qs, fs) {
      return Os((async () => JSON.stringify(await (0, ls.e)()) === JSON.stringify(ss) && (null === Qs ? (await es(), !0) : ys(Qs, fs))))
    }
    async function ys(ss, Qs) {
      const fs = await Ds.g.setItem(ls.d, ss);
      return fs && ts(ss, Qs), fs
    }
    async function es() {
      await Ds.g.removeItem(ls.d), Ds.k.removeItem(Ks.d)
    }

    function ns() {
      return Os(es)
    }

    function Ns(ss, Qs) {
      return "active" === cs(ss, Qs).kind
    }

    function cs(ss, Qs) {
      var fs;
      return null === ss ? {
        kind: "none",
        reason: "nothingStored"
      } : ks(ss) ? {
        kind: "none",
        reason: "otherApiVersion"
      } : !1 !== (null === (fs = ss.validation) || void 0 === fs ? void 0 : fs.ok) || ss.validation.fromRecheck ? null === Qs ? {
        kind: "none",
        reason: "noCompiler"
      } : Zs(ss, Qs) ? {
        kind: "blocked",
        messageKey: "shaderPack:failedUnchecked"
      } : ss.validation.ok ? {
        kind: "active"
      } : {
        kind: "blocked",
        messageKey: "shaderPack:failedValidation"
      } : {
        kind: "none",
        reason: "failedWhenLoaded"
      }
    }

    function Gs() {
      Ds.o.setItem(vs, performance.timeOrigin)
    }

    function Cs() {
      return Ds.o.getItem(vs) === performance.timeOrigin
    }

    function ks(ss) {
      return !(0, ws.h)(ss.manifest.apiVersion)
    }

    function hs(ss) {
      return Us ??= ss.Km((0, Fs.shaderPackTextures)()), Us
    }

    function Zs(ss, Qs) {
      var fs;
      return (null === (fs = ss.validation) || void 0 === fs ? void 0 : fs.headerVersion) !== hs(Qs)
    }

    function Ls(ss) {
      return Os((async () => {
        ts(await (0, ls.e)(!0), ss)
      }))
    }

    function ds() {
      return Os((async () => {
        Ds.k.removeItem(Ks.d)
      }))
    }

    function ts(ss, Qs) {
      Ns(ss, Qs) ? Ds.k.setItem(Ks.d, !0) : Ds.k.removeItem(Ks.d)
    }
  },
  7815: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => Fs,
      e: () => ls
    });
    var Ts = fs(7818),
      ws = fs(7797),
      Ds = fs(115);
    const Ks = 100;
    async function ls(ss, Qs) {
      var fs;
      let Ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null !== (fs = navigator.gpu) && void 0 !== fs ? fs : null;
      const Ks = ss.ffs(Qs, (0, ws.shaderPackTextures)());
      if (Ks.errors.length > 0) return vs(ss, Ks.errors, Ks.offInStrict);
      const ls = await async function(ss) {
        if (!ss) return null;
        try {
          const Qs = await (0, Ds.w)(ss);
          return Qs ? await Qs.requestDevice() : null
        } catch (Qs) {
          return console.error("Couldn't get a WebGPU device to validate the shader pack.", Qs), null
        }
      }(Ts);
      if (!ls) return null;
      let Fs = !1;
      ls.lost.then((() => {
        Fs = !0
      }));
      try {
        const Qs = await Promise.all(Ks.validationModules.map((Qs => async function(ss, Qs, fs) {
          Qs.pushErrorScope("validation");
          const Ts = Qs.createShaderModule({
              code: fs.code
            }),
            ws = Qs.popErrorScope(),
            {
              messages: Ds
            } = await Ts.getCompilationInfo(),
            Ks = Ds.filter((ss => "error" === ss.type)).map((Qs => ss.mapValidationMessage(fs, Qs))),
            ls = await ws;
          ls && 0 === Ks.length && Ks.push({
            file: null,
            line: 0,
            message: ls.message,
            variants: [fs.key]
          });
          return Ks
        }(ss, ls, Qs))));
        return Fs ? null : vs(ss, ss.Sws(Qs.flat()), Ks.offInStrict)
      } catch (Us) {
        return console.error("Couldn't validate the shader pack on WebGPU.", Us), null
      } finally {
        ls.destroy()
      }
    }
    async function Fs(ss, Qs) {
      var fs;
      if (!(0, Ts.shaderPackNeedsCheck)(ss, Qs) || (0, Ts.isOtherApiVersion)(ss)) return ss;
      const ws = await ls(Qs, (0, Ts.storedShaderPackFiles)(ss));
      if (!ws) return ss;
      const Ds = !1 === (null === (fs = ss.validation) || void 0 === fs ? void 0 : fs.ok) && !ss.validation.fromRecheck,
        Ks = {
          ...ss,
          validation: Ds ? ws : {
            ...ws,
            fromRecheck: !0
          }
        };
      return await (0, Ts.replaceShaderPack)(ss, Ks, Qs) || console.warn("Didn't save the shader pack's validation result: the stored pack changed or couldn't be written"), Ks
    }

    function vs(ss, Qs, fs) {
      return {
        headerVersion: (0, Ts.pageShaderPackValidationVersion)(ss),
        ok: 0 === Qs.length,
        errors: Qs.slice(0, Ks),
        moreErrors: Math.max(0, Qs.length - Ks),
        offInStrict: fs
      }
    }
  },
  7725: (ss, Qs, fs) => {
    fs.d(Qs, {
      A: () => Ks,
      C: () => Ts,
      G: () => as,
      H: () => Us,
      L: () => Ns,
      P: () => Hs,
      R: () => vs,
      b: () => Os,
      f: () => Ms,
      i: () => As,
      l: () => Bs,
      n: () => ns,
      o: () => Gs,
      p: () => Fs,
      q: () => ws,
      s: () => cs,
      v: () => Ds,
      w: () => ls
    });
    const Ts = ["forest", "desert", "water", "night", "cave"];
    const ws = {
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
      Ds = ["popular", "updated", "newest"],
      Ks = 3,
      ls = 32,
      Fs = 300;

    function vs(ss, Qs) {
      return ss.slice(0, Qs).replace(/[\uD800-\uDBFF]$/, "")
    }
    const Us = 64,
      Hs = 512,
      as = 18e5;

    function Bs(ss) {
      const Qs = ss,
        fs = null === Qs || void 0 === Qs ? void 0 : Qs.files;
      return "number" === typeof(null === Qs || void 0 === Qs ? void 0 : Qs.apiVersion) && "string" === typeof Qs.name && (null === Qs.author || "string" === typeof Qs.author) && (void 0 === Qs.keepCircleShadows || "boolean" === typeof Qs.keepCircleShadows) && "object" === typeof fs && null !== fs && Object.values(fs).every((ss => "string" === typeof ss))
    }
    const Os = "Bloxdhub",
      As = "https://bloxdhub.com/shaders";

    function Ms(ss) {
      return `https://bloxdhub.com/workshop/${encodeURIComponent(ss)}`
    }
    const ys = "Screenshot generation failed.",
      es = "Its screenshots couldn't be generated:";

    function ns(ss) {
      var Qs;
      return ss === ys || null !== (Qs = null === ss || void 0 === ss ? void 0 : ss.startsWith(es)) && void 0 !== Qs && Qs
    }

    function Ns(ss, Qs) {
      return `shaderPacks/${ss}/${Qs}.json`
    }

    function cs(ss, Qs, fs, Ts) {
      return null === Qs.renderId ? Gs(ss, Qs.baselineVersion, fs, Ts) : `${ss}/${function(ss,Qs,fs,Ts){return`shaderPacks/${ss}/${Qs}/${fs}-${Ts}.webp`}(Qs.packId,Qs.renderId,fs,Ts)}`
    }

    function Gs(ss, Qs, fs, Ts) {
      return `${ss}/${function(ss,Qs,fs){return`shaderPacks/baseline/${ss}/${Qs}-${fs}.webp`}(Qs,fs,Ts)}`
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);