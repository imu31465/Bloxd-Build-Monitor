export const id = 159;
export const ids = [159];
export const modules = {
  54591: (ss, Qs, fs) => {
    fs.r(Qs), fs.d(Qs, {
      compilePagePack: () => vs,
      prefetchCompiler: () => ls,
      reconcileHint: () => Fs
    });
    var Ts = fs(7778),
      ws = fs(7818),
      Ds = fs(7797),
      Ks = fs(7815);

    function ls() {
      (0, Ts.loadPageShaderPackCompiler)()
    }
    async function Fs() {
      const ss = await (0, Ts.loadPageShaderPackCompiler)();
      await (ss ? (0, ws.reconcileStoredShaderPackHint)(ss) : (0, ws.forgetShaderPackActiveHint)())
    }
    async function vs(ss) {
      const Qs = await (0, Ts.loadPageShaderPackCompiler)();
      if (!Qs) return {
        status: "none"
      };
      const fs = await (0, Ks.d)(ss, Qs),
        ls = (0, ws.storedPackOutcome)(fs, Qs);
      if ("none" === ls.kind) return {
        status: "none"
      };
      const Fs = Qs.ffs((0, ws.storedShaderPackFiles)(fs), (0, Ds.shaderPackTextures)());
      if ("blocked" === ls.kind) return {
        status: "blocked",
        messageKey: ls.messageKey,
        variants: 0 === Fs.errors.length ? Fs.variants : null
      };
      if (Fs.errors.length > 0) return console.error("Shader pack failed to compile after passing validation", Fs.errors), {
        status: "none"
      };
      const {
        name: vs,
        keepCircleShadows: Us
      } = fs.manifest;
      return {
        status: "active",
        pack: {
          name: vs,
          variants: Fs.variants,
          keepCircleShadows: !0 === Us
        }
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
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);