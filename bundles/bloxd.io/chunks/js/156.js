export const id = 156;
export const ids = [156, 157, 162];
export const modules = {
  8421: (ss, ds, xs) => {
    xs.r(ds), xs.d(ds, {
      SHADER_PACK_PRESETS: () => Xs,
      isShaderPackPreset: () => rs,
      loadShaderPackPreset: () => Es,
      toStoredPreset: () => qs,
      turnOffFailedPreset: () => Ks,
      withCurrentPreset: () => Ns
    });
    var fs = xs(8388),
      Bs = xs(8428),
      Gs = xs(4523),
      Ys = xs(1040);
    const Xs = ["low", "high", "ultra"];

    function rs(ss) {
      return Xs.includes(ss)
    }
    async function Es(ss) {
      const {
        PRESET_SOURCES: ds
      } = await xs.e(233).then((() => xs(36421)));
      return (0, fs.g)(ds[ss])
    }

    function qs(ss, ds, xs) {
      return {
        ...(0, Bs.toStoredShaderPack)(ss, ds),
        preset: xs
      }
    }
    async function Ns(ss, ds) {
      var xs;
      if (!rs(ss.preset)) return ss;
      let fs;
      try {
        fs = qs(await Es(ss.preset), null, ss.preset)
      } catch (Ns) {
        return console.error(`Failed to load shader pack preset ${ss.preset}`, Ns), ss
      }
      const Gs = null === (xs = ss.validation) || void 0 === xs ? void 0 : xs.failedInGame,
        Xs = void 0 !== Gs && (!0 === Gs || Gs.clientBuild !== (0, Ys.f)());
      return ws(ss, fs) && !Xs ? ss : await (0, Bs.replaceShaderPack)(ss, fs, ds) ? fs : (console.warn("Didn't update the shader pack preset: the stored pack changed or couldn't be written"), ss)
    }
    async function Ks(ss) {
      var ds;
      const xs = await (0, Gs.f)(!0);
      rs(ss.preset) && (null === xs || void 0 === xs ? void 0 : xs.preset) === ss.preset && !0 === (null === (ds = xs.validation) || void 0 === ds ? void 0 : ds.ok) && ws(xs, ss) && await (0, Bs.replaceShaderPack)(xs, {
        ...xs,
        validation: {
          ...xs.validation,
          ok: !1,
          failedInGame: {
            clientBuild: (0, Ys.f)()
          }
        }
      }, null)
    }

    function ws(ss, ds) {
      const xs = Object.keys(ss.files);
      return JSON.stringify(ss.manifest) === JSON.stringify(ds.manifest) && xs.length === Object.keys(ds.files).length && xs.every((xs => Object.hasOwn(ds.files, xs) && ss.files[xs] === ds.files[xs]))
    }
  },
  8388: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => Es,
      g: () => qs
    });
    var fs = xs(4511),
      Bs = xs(4507),
      Gs = xs(5054);
    const Ys = 33554432,
      Xs = 1024,
      rs = 65536;
    async function Es(ss) {
      const ds = (0, Gs.q)(ss);
      if (ds) {
        if (ds.size > Ys) throw new Gs.d("shaderPack:loadZipTooBig", {
          megabytes: String(Ys / 1048576)
        });
        return async function(ss) {
          return Ns((0, Gs.i)(ss, Xs).map((ds => ({
            path: ds.path,
            read: xs => (0, Gs.m)(ss, ds, xs)
          }))))
        }(new Uint8Array(await ds.arrayBuffer()))
      }
      return Ns(ss.map((ss => ({
        path: (0, Gs.k)(ss),
        read: ds => async function(ss, ds) {
          return ss.size > ds ? null : new Uint8Array(await ss.arrayBuffer())
        }(ss, ds)
      }))))
    }
    async function qs(ss) {
      return Ns(Object.keys(ss).map((ds => {
        const xs = (new TextEncoder).encode(ss[ds]);
        return {
          path: ds,
          read: async ss => xs.byteLength > ss ? null : xs
        }
      })))
    }
    async function Ns(ss) {
      const ds = function(ss) {
          const ds = ss.length > 0 ? ss[0].path.indexOf("/") : -1;
          if (-1 === ds) return ss;
          const xs = ss[0].path.slice(0, ds + 1);
          if (!ss.every((ss => ss.path.startsWith(xs)))) return ss;
          return ss.map((ss => ({
            ...ss,
            path: ss.path.slice(xs.length)
          })))
        }(ss.filter((ss => !(0, Gs.g)(ss.path)))),
        xs = ds.filter((ss => "pack.json" === ss.path.toLowerCase()));
      if (0 === xs.length) throw new Gs.d("shaderPack:loadNoManifest");
      if (xs.length > 1) throw new Gs.d("shaderPack:loadDuplicateManifest");
      const Ys = xs[0],
        Xs = await Ys.read(rs);
      if (null === Xs) throw new Gs.d("shaderPack:loadManifestTooBig", {
        kilobytes: String(rs / 1024)
      });
      const Es = function(ss) {
          let ds;
          try {
            ds = JSON.parse(ss)
          } catch (Es) {
            throw new Gs.d("shaderPack:loadManifestNotJson", {
              error: Es.message
            }, {
              cause: Es
            })
          }
          if ("object" !== typeof ds || null === ds || Array.isArray(ds)) throw new Gs.d("shaderPack:loadManifestNotObject");
          const {
            apiVersion: xs,
            name: fs,
            author: Ys,
            description: Xs,
            keepCircleShadows: rs
          } = ds;
          if (void 0 === xs) throw new Gs.d("shaderPack:loadNoApiVersion", {
            version: String(Bs.b)
          });
          if (!(0, Bs.i)(xs)) throw new Gs.d("shaderPack:loadWrongApiVersion", {
            packVersion: JSON.stringify(xs),
            version: String(Bs.b)
          });
          if ("string" !== typeof fs || "" === fs.trim()) throw new Gs.d("shaderPack:loadNoName");
          if (void 0 !== Ys && null !== Ys && "string" !== typeof Ys) throw new Gs.d("shaderPack:loadAuthorNotString");
          if (void 0 !== Xs && null !== Xs && "string" !== typeof Xs) throw new Gs.d("shaderPack:loadDescriptionNotString");
          if (void 0 !== rs && "boolean" !== typeof rs) throw new Gs.d("shaderPack:loadKeepCircleShadowsNotBoolean");
          return {
            apiVersion: xs,
            name: fs,
            author: "string" === typeof Ys ? Ys : null,
            description: "string" === typeof Xs && "" !== Xs.trim() ? Xs : null,
            keepCircleShadows: !0 === rs
          }
        }(Ks(Xs, Ys.path)),
        qs = ds.filter((ss => ss.path.toLowerCase().endsWith(".wgsl"))).sort(((ss, ds) => (0, fs.o)(ss.path, ds.path)));
      if (0 === qs.length) throw new Gs.d("shaderPack:loadNoWgsl");
      if (qs.length > fs.b) throw new Gs.d("shaderPack:loadTooManyWgsl", {
        count: String(fs.b)
      });
      const Ns = qs.find(((ss, ds) => ds > 0 && ss.path === qs[ds - 1].path));
      if (Ns) throw new Gs.d("shaderPack:loadDuplicatePath", {
        path: Ns.path
      });
      const ws = [];
      let Ls = fs.f;
      for (const Bs of qs) {
        const ss = await Bs.read(Ls);
        if (null === ss) throw new Gs.d("shaderPack:loadSourceTooBig", {
          kilobytes: String(fs.f / 1024)
        });
        Ls -= ss.byteLength, ws.push({
          path: Bs.path,
          source: Ks(ss, Bs.path)
        })
      }
      return {
        manifest: Es,
        files: ws
      }
    }

    function Ks(ss, ds) {
      try {
        return new TextDecoder("utf-8", {
          fatal: !0
        }).decode(ss)
      } catch (xs) {
        throw new Gs.d("shaderPack:loadNotUtf8", {
          path: ds
        }, {
          cause: xs
        })
      }
    }
  },
  8428: (ss, ds, xs) => {
    xs.r(ds), xs.d(ds, {
      forgetOwnShaderPack: () => us,
      forgetShaderPackActiveHint: () => ys,
      isOtherApiVersion: () => Hs,
      isShaderPackActive: () => Ws,
      loadOwnShaderPack: () => ps,
      pageShaderPackValidationVersion: () => vs,
      reconcileStoredShaderPackHint: () => Ts,
      removeShaderPack: () => bs,
      replaceShaderPack: () => es,
      restoreOwnShaderPack: () => Os,
      saveShaderPack: () => Fs,
      saveShaderPackIfNone: () => gs,
      shaderPackNeedsCheck: () => Us,
      storedPackOutcome: () => cs,
      storedShaderPackFiles: () => ws,
      switchShaderPack: () => is,
      toStoredShaderPack: () => Ks
    });
    var fs = xs(4511),
      Bs = xs(4507),
      Gs = xs(31),
      Ys = xs(1124),
      Xs = xs(4530),
      rs = xs(4523),
      Es = xs(4532);
    const qs = "shaderPackOwn";
    let Ns = null;

    function Ks(ss, ds, xs) {
      return {
        manifest: ss.manifest,
        files: (0, fs.x)(ss.files),
        validation: ds,
        ...xs && {
          listing: xs
        }
      }
    }

    function ws(ss) {
      return Object.keys(ss.files).map((ds => ({
        path: ds,
        source: ss.files[ds]
      })))
    }
    let Ls = Promise.resolve();

    function Vs(ss) {
      const ds = Ls.then(ss);
      return Ls = ds.catch((() => {})), ds
    }

    function Fs(ss, ds) {
      return Vs((async () => {
        const xs = await Rs(ss, ds);
        return xs && void 0 === ss.preset && await Gs.g.removeItem(qs), xs
      }))
    }

    function is(ss, ds) {
      return Vs((async () => {
        const xs = await (0, rs.f)(!0);
        return !(null !== xs && void 0 === xs.preset && !await Gs.g.setItem(qs, xs)) && (null === ss ? (await Ss(), !0) : Rs(ss, ds))
      }))
    }

    function Os(ss) {
      return Vs((async () => {
        var ds;
        const xs = null !== (ds = await Gs.g.getItem(qs)) && void 0 !== ds ? ds : null;
        return null !== xs && await Rs(xs, ss) ? (await Gs.g.removeItem(qs), xs) : null
      }))
    }
    async function ps() {
      var ss;
      return null !== (ss = await Gs.g.getItem(qs)) && void 0 !== ss ? ss : null
    }

    function us() {
      return Vs((async () => {
        await Gs.g.removeItem(qs)
      }))
    }

    function gs(ss, ds) {
      return Vs((async () => null === await (0, rs.f)(!0) && Rs(ss, ds)))
    }

    function es(ss, ds, xs) {
      return Vs((async () => JSON.stringify(await (0, rs.f)()) === JSON.stringify(ss) && (null === ds ? (await Ss(), !0) : Rs(ds, xs))))
    }
    async function Rs(ss, ds) {
      const xs = await Gs.g.setItem(rs.b, ss);
      return xs && Zs(ss, ds), xs
    }
    async function Ss() {
      await Gs.g.removeItem(rs.b), Gs.i.removeItem(Ys.b)
    }

    function bs() {
      return Vs(Ss)
    }

    function Ws(ss, ds) {
      return "active" === cs(ss, ds).kind
    }

    function cs(ss, ds) {
      var xs;
      if (null === ss) return {
        kind: "none",
        reason: "nothingStored"
      };
      if (Hs(ss)) return {
        kind: "none",
        reason: "otherApiVersion"
      };
      if (!1 === (null === (xs = ss.validation) || void 0 === xs ? void 0 : xs.ok) && (ss.validation.failedInGame || !ss.validation.fromRecheck)) return {
        kind: "none",
        reason: "failedWhenLoaded"
      };
      if (null === ds) return {
        kind: "none",
        reason: "noCompiler"
      };
      const fs = Us(ss, ds);
      return !fs && ss.validation.ok ? {
        kind: "active"
      } : void 0 !== ss.preset ? {
        kind: "none",
        reason: "presetOff"
      } : {
        kind: "blocked",
        messageKey: fs ? "shaderPack:failedUnchecked" : "shaderPack:failedValidation"
      }
    }

    function Hs(ss) {
      return !(0, Bs.i)(ss.manifest.apiVersion)
    }

    function vs(ss) {
      return Ns ??= ss.O4((0, Es.shaderPackTextures)()), Ns
    }

    function Us(ss, ds) {
      var xs;
      return (null === (xs = ss.validation) || void 0 === xs ? void 0 : xs.headerVersion) !== vs(ds)
    }

    function Ts(ss) {
      return Vs((async () => {
        Zs(await (0, rs.f)(!0), ss)
      }))
    }

    function ys() {
      return Vs((async () => {
        Gs.i.removeItem(Ys.b)
      }))
    }

    function Zs(ss, ds) {
      null !== ss && Ws(ss, ds) && !(0, Xs.shaderPackPresetTestStopsForcing)(ss) ? Gs.i.setItem(Ys.b, !0) : Gs.i.removeItem(Ys.b)
    }
  },
  8416: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => qs,
      f: () => ws,
      i: () => Ns
    });
    var fs = xs(8421),
      Bs = xs(8428),
      Gs = xs(4532),
      Ys = xs(4743),
      Xs = xs(791);
    const rs = 100,
      Es = ["Not implemented as constant expression", "invalid `switch` case selector value"];

    function qs(ss) {
      var ds;
      const xs = null !== (ds = ss.warnings) && void 0 !== ds ? ds : [],
        fs = ss.errors.length > 0 && 0 === ss.moreErrors && ss.errors.every((ss => null !== ss.file && Es.some((ds => ss.message.includes(ds))) && xs.some((ds => ds.file === ss.file && ds.line === ss.line))));
      return fs ? {
        forWarnings: fs,
        errors: xs,
        warnings: []
      } : {
        forWarnings: fs,
        errors: ss.errors,
        warnings: xs
      }
    }

    function Ns(ss, ds, xs) {
      let fs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Ls();
      return Ks(ss, ss.K4(ds, (0, Gs.shaderPackTextures)()), xs, fs)
    }
    async function Ks(ss, ds, xs, fs) {
      if (ds.errors.length > 0) return Vs(ss, ds.errors, ds);
      const Bs = await async function(ss) {
        try {
          return ss ? await (0, Xs.I)(ss) : null
        } catch (ds) {
          return console.error("Couldn't get a WebGPU adapter to validate the shader pack.", ds), null
        }
      }(fs);
      if (!Bs) return null;
      if (xs && "blink" === (0, Ys.c)()) return Vs(ss, [], ds);
      const Gs = await async function(ss) {
        try {
          return await ss.requestDevice()
        } catch (ds) {
          return console.error("Couldn't get a WebGPU device to validate the shader pack.", ds), null
        }
      }(Bs);
      if (!Gs) return null;
      let rs = !1;
      Gs.lost.then((() => {
        rs = !0
      }));
      try {
        const xs = await Promise.all(ds.validationModules.map((ds => async function(ss, ds, xs) {
          ds.pushErrorScope("validation");
          const fs = ds.createShaderModule({
              code: xs.code
            }),
            Bs = ds.popErrorScope(),
            {
              messages: Gs
            } = await fs.getCompilationInfo(),
            Ys = Gs.filter((ss => "error" === ss.type)).map((ds => ss.mapValidationMessage(xs, ds))),
            Xs = await Bs;
          Xs && 0 === Ys.length && Ys.push({
            file: null,
            line: 0,
            message: Xs.message,
            variants: [xs.key]
          });
          return Ys
        }(ss, Gs, ds))));
        return rs ? null : Vs(ss, ss.FGs(xs.flat()), ds)
      } catch (Es) {
        return console.error("Couldn't validate the shader pack on WebGPU.", Es), null
      } finally {
        Gs.destroy()
      }
    }
    async function ws(ss, ds) {
      var xs, Ys;
      let Xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => ds.K4((0, Bs.storedShaderPackFiles)(ss), (0, Gs.shaderPackTextures)());
      if (!(0, Bs.shaderPackNeedsCheck)(ss, ds) || (0, Bs.isOtherApiVersion)(ss) || null !== (xs = ss.validation) && void 0 !== xs && xs.failedInGame) return ss;
      const rs = await Ks(ds, Xs(), (0, fs.isShaderPackPreset)(ss.preset), Ls());
      if (!rs) return ss;
      const Es = !1 === (null === (Ys = ss.validation) || void 0 === Ys ? void 0 : Ys.ok) && !ss.validation.fromRecheck,
        qs = {
          ...ss,
          validation: Es ? rs : {
            ...rs,
            fromRecheck: !0
          }
        };
      return await (0, Bs.replaceShaderPack)(ss, qs, ds) || console.warn("Didn't save the shader pack's validation result: the stored pack changed or couldn't be written"), qs
    }

    function Ls() {
      var ss;
      return null !== (ss = navigator.gpu) && void 0 !== ss ? ss : null
    }

    function Vs(ss, ds, xs) {
      return {
        headerVersion: (0, Bs.pageShaderPackValidationVersion)(ss),
        ok: 0 === ds.length,
        errors: ds.slice(0, rs),
        moreErrors: Math.max(0, ds.length - rs),
        offInStrict: xs.offInStrict,
        warnings: xs.warnings
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);