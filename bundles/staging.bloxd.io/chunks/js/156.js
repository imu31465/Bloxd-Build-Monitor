export const id = 156;
export const ids = [156, 157, 162];
export const modules = {
  8360: (ss, Ms, qs) => {
    qs.r(Ms), qs.d(Ms, {
      SHADER_PACK_PRESETS: () => gs,
      isShaderPackPreset: () => vs,
      loadShaderPackPreset: () => Fs,
      toStoredPreset: () => zs,
      turnOffFailedPreset: () => ds,
      withCurrentPreset: () => Xs
    });
    var Ps = qs(8325),
      as = qs(8366),
      Ys = qs(4481),
      bs = qs(1079);
    const gs = ["low", "high", "ultra"];

    function vs(ss) {
      return gs.includes(ss)
    }
    async function Fs(ss) {
      const {
        PRESET_SOURCES: Ms
      } = await qs.e(233).then((() => qs(36212)));
      return (0, Ps.d)(Ms[ss])
    }

    function zs(ss, Ms, qs) {
      return {
        ...(0, as.toStoredShaderPack)(ss, Ms),
        preset: qs
      }
    }
    async function Xs(ss, Ms) {
      var qs;
      if (!vs(ss.preset)) return ss;
      let Ps;
      try {
        Ps = zs(await Fs(ss.preset), null, ss.preset)
      } catch (Xs) {
        return console.error(`Failed to load shader pack preset ${ss.preset}`, Xs), ss
      }
      const Ys = null === (qs = ss.validation) || void 0 === qs ? void 0 : qs.failedInGame,
        gs = void 0 !== Ys && (!0 === Ys || Ys.clientBuild !== (0, bs.f)());
      return os(ss, Ps) && !gs ? ss : await (0, as.replaceShaderPack)(ss, Ps, Ms) ? Ps : (console.warn("Didn't update the shader pack preset: the stored pack changed or couldn't be written"), ss)
    }
    async function ds(ss) {
      var Ms;
      const qs = await (0, Ys.c)(!0);
      vs(ss.preset) && (null === qs || void 0 === qs ? void 0 : qs.preset) === ss.preset && !0 === (null === (Ms = qs.validation) || void 0 === Ms ? void 0 : Ms.ok) && os(qs, ss) && await (0, as.replaceShaderPack)(qs, {
        ...qs,
        validation: {
          ...qs.validation,
          ok: !1,
          failedInGame: {
            clientBuild: (0, bs.f)()
          }
        }
      }, null)
    }

    function os(ss, Ms) {
      const qs = Object.keys(ss.files);
      return JSON.stringify(ss.manifest) === JSON.stringify(Ms.manifest) && qs.length === Object.keys(Ms.files).length && qs.every((qs => Object.hasOwn(Ms.files, qs) && ss.files[qs] === Ms.files[qs]))
    }
  },
  8325: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => Fs,
      d: () => zs
    });
    var Ps = qs(4472),
      as = qs(4464),
      Ys = qs(5003);
    const bs = 33554432,
      gs = 1024,
      vs = 65536;
    async function Fs(ss) {
      const Ms = (0, Ys.p)(ss);
      if (Ms) {
        if (Ms.size > bs) throw new Ys.d("shaderPack:loadZipTooBig", {
          megabytes: String(bs / 1048576)
        });
        return async function(ss) {
          return Xs((0, Ys.i)(ss, gs).map((Ms => ({
            path: Ms.path,
            read: qs => (0, Ys.o)(ss, Ms, qs)
          }))))
        }(new Uint8Array(await Ms.arrayBuffer()))
      }
      return Xs(ss.map((ss => ({
        path: (0, Ys.l)(ss),
        read: Ms => async function(ss, Ms) {
          return ss.size > Ms ? null : new Uint8Array(await ss.arrayBuffer())
        }(ss, Ms)
      }))))
    }
    async function zs(ss) {
      return Xs(Object.keys(ss).map((Ms => {
        const qs = (new TextEncoder).encode(ss[Ms]);
        return {
          path: Ms,
          read: async ss => qs.byteLength > ss ? null : qs
        }
      })))
    }
    async function Xs(ss) {
      const Ms = function(ss) {
          const Ms = ss.length > 0 ? ss[0].path.indexOf("/") : -1;
          if (-1 === Ms) return ss;
          const qs = ss[0].path.slice(0, Ms + 1);
          if (!ss.every((ss => ss.path.startsWith(qs)))) return ss;
          return ss.map((ss => ({
            ...ss,
            path: ss.path.slice(qs.length)
          })))
        }(ss.filter((ss => !(0, Ys.g)(ss.path)))),
        qs = Ms.filter((ss => "pack.json" === ss.path.toLowerCase()));
      if (0 === qs.length) throw new Ys.d("shaderPack:loadNoManifest");
      if (qs.length > 1) throw new Ys.d("shaderPack:loadDuplicateManifest");
      const bs = qs[0],
        gs = await bs.read(vs);
      if (null === gs) throw new Ys.d("shaderPack:loadManifestTooBig", {
        kilobytes: String(vs / 1024)
      });
      const Fs = function(ss) {
          let Ms;
          try {
            Ms = JSON.parse(ss)
          } catch (Fs) {
            throw new Ys.d("shaderPack:loadManifestNotJson", {
              error: Fs.message
            }, {
              cause: Fs
            })
          }
          if ("object" !== typeof Ms || null === Ms || Array.isArray(Ms)) throw new Ys.d("shaderPack:loadManifestNotObject");
          const {
            apiVersion: qs,
            name: Ps,
            author: bs,
            description: gs,
            keepCircleShadows: vs
          } = Ms;
          if (void 0 === qs) throw new Ys.d("shaderPack:loadNoApiVersion", {
            version: String(as.e)
          });
          if (!(0, as.g)(qs)) throw new Ys.d("shaderPack:loadWrongApiVersion", {
            packVersion: JSON.stringify(qs),
            version: String(as.e)
          });
          if ("string" !== typeof Ps || "" === Ps.trim()) throw new Ys.d("shaderPack:loadNoName");
          if (void 0 !== bs && null !== bs && "string" !== typeof bs) throw new Ys.d("shaderPack:loadAuthorNotString");
          if (void 0 !== gs && null !== gs && "string" !== typeof gs) throw new Ys.d("shaderPack:loadDescriptionNotString");
          if (void 0 !== vs && "boolean" !== typeof vs) throw new Ys.d("shaderPack:loadKeepCircleShadowsNotBoolean");
          return {
            apiVersion: qs,
            name: Ps,
            author: "string" === typeof bs ? bs : null,
            description: "string" === typeof gs && "" !== gs.trim() ? gs : null,
            keepCircleShadows: !0 === vs
          }
        }(ds(gs, bs.path)),
        zs = Ms.filter((ss => ss.path.toLowerCase().endsWith(".wgsl"))).sort(((ss, Ms) => (0, Ps.l)(ss.path, Ms.path)));
      if (0 === zs.length) throw new Ys.d("shaderPack:loadNoWgsl");
      if (zs.length > Ps.c) throw new Ys.d("shaderPack:loadTooManyWgsl", {
        count: String(Ps.c)
      });
      const Xs = zs.find(((ss, Ms) => Ms > 0 && ss.path === zs[Ms - 1].path));
      if (Xs) throw new Ys.d("shaderPack:loadDuplicatePath", {
        path: Xs.path
      });
      const os = [];
      let Bs = Ps.d;
      for (const as of zs) {
        const ss = await as.read(Bs);
        if (null === ss) throw new Ys.d("shaderPack:loadSourceTooBig", {
          kilobytes: String(Ps.d / 1024)
        });
        Bs -= ss.byteLength, os.push({
          path: as.path,
          source: ds(ss, as.path)
        })
      }
      return {
        manifest: Fs,
        files: os
      }
    }

    function ds(ss, Ms) {
      try {
        return new TextDecoder("utf-8", {
          fatal: !0
        }).decode(ss)
      } catch (qs) {
        throw new Ys.d("shaderPack:loadNotUtf8", {
          path: Ms
        }, {
          cause: qs
        })
      }
    }
  },
  8366: (ss, Ms, qs) => {
    qs.r(Ms), qs.d(Ms, {
      forgetOwnShaderPack: () => Zs,
      forgetShaderPackActiveHint: () => ks,
      isOtherApiVersion: () => Hs,
      isShaderPackActive: () => Ss,
      loadOwnShaderPack: () => Gs,
      pageShaderPackValidationVersion: () => Ks,
      reconcileStoredShaderPackHint: () => Is,
      removeShaderPack: () => cs,
      replaceShaderPack: () => Qs,
      restoreOwnShaderPack: () => ts,
      saveShaderPack: () => is,
      saveShaderPackIfNone: () => Us,
      shaderPackNeedsCheck: () => ns,
      storedPackOutcome: () => ps,
      storedShaderPackFiles: () => os,
      switchShaderPack: () => Ds,
      toStoredShaderPack: () => ds
    });
    var Ps = qs(4472),
      as = qs(4464),
      Ys = qs(36),
      bs = qs(1148),
      gs = qs(4490),
      vs = qs(4481),
      Fs = qs(4495);
    const zs = "shaderPackOwn";
    let Xs = null;

    function ds(ss, Ms, qs) {
      return {
        manifest: ss.manifest,
        files: (0, Ps.z)(ss.files),
        validation: Ms,
        ...qs && {
          listing: qs
        }
      }
    }

    function os(ss) {
      return Object.keys(ss.files).map((Ms => ({
        path: Ms,
        source: ss.files[Ms]
      })))
    }
    let Bs = Promise.resolve();

    function Os(ss) {
      const Ms = Bs.then(ss);
      return Bs = Ms.catch((() => {})), Ms
    }

    function is(ss, Ms) {
      return Os((async () => {
        const qs = await Ws(ss, Ms);
        return qs && void 0 === ss.preset && await Ys.f.removeItem(zs), qs
      }))
    }

    function Ds(ss, Ms) {
      return Os((async () => {
        const qs = await (0, vs.c)(!0);
        return !(null !== qs && void 0 === qs.preset && !await Ys.f.setItem(zs, qs)) && (null === ss ? (await Es(), !0) : Ws(ss, Ms))
      }))
    }

    function ts(ss) {
      return Os((async () => {
        var Ms;
        const qs = null !== (Ms = await Ys.f.getItem(zs)) && void 0 !== Ms ? Ms : null;
        return null !== qs && await Ws(qs, ss) ? (await Ys.f.removeItem(zs), qs) : null
      }))
    }
    async function Gs() {
      var ss;
      return null !== (ss = await Ys.f.getItem(zs)) && void 0 !== ss ? ss : null
    }

    function Zs() {
      return Os((async () => {
        await Ys.f.removeItem(zs)
      }))
    }

    function Us(ss, Ms) {
      return Os((async () => null === await (0, vs.c)(!0) && Ws(ss, Ms)))
    }

    function Qs(ss, Ms, qs) {
      return Os((async () => JSON.stringify(await (0, vs.c)()) === JSON.stringify(ss) && (null === Ms ? (await Es(), !0) : Ws(Ms, qs))))
    }
    async function Ws(ss, Ms) {
      const qs = await Ys.f.setItem(vs.b, ss);
      return qs && xs(ss, Ms), qs
    }
    async function Es() {
      await Ys.f.removeItem(vs.b), Ys.h.removeItem(bs.c)
    }

    function cs() {
      return Os(Es)
    }

    function Ss(ss, Ms) {
      return "active" === ps(ss, Ms).kind
    }

    function ps(ss, Ms) {
      var qs;
      if (null === ss) return {
        kind: "none",
        reason: "nothingStored"
      };
      if (Hs(ss)) return {
        kind: "none",
        reason: "otherApiVersion"
      };
      if (!1 === (null === (qs = ss.validation) || void 0 === qs ? void 0 : qs.ok) && (ss.validation.failedInGame || !ss.validation.fromRecheck)) return {
        kind: "none",
        reason: "failedWhenLoaded"
      };
      if (null === Ms) return {
        kind: "none",
        reason: "noCompiler"
      };
      const Ps = ns(ss, Ms);
      return !Ps && ss.validation.ok ? {
        kind: "active"
      } : void 0 !== ss.preset ? {
        kind: "none",
        reason: "presetOff"
      } : {
        kind: "blocked",
        messageKey: Ps ? "shaderPack:failedUnchecked" : "shaderPack:failedValidation"
      }
    }

    function Hs(ss) {
      return !(0, as.g)(ss.manifest.apiVersion)
    }

    function Ks(ss) {
      return Xs ??= ss.nC((0, Fs.shaderPackTextures)()), Xs
    }

    function ns(ss, Ms) {
      var qs;
      return (null === (qs = ss.validation) || void 0 === qs ? void 0 : qs.headerVersion) !== Ks(Ms)
    }

    function Is(ss) {
      return Os((async () => {
        xs(await (0, vs.c)(!0), ss)
      }))
    }

    function ks() {
      return Os((async () => {
        Ys.h.removeItem(bs.c)
      }))
    }

    function xs(ss, Ms) {
      null !== ss && Ss(ss, Ms) && !(0, gs.shaderPackPresetTestStopsForcing)(ss) ? Ys.h.setItem(bs.c, !0) : Ys.h.removeItem(bs.c)
    }
  },
  8355: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => zs,
      c: () => os,
      g: () => Xs
    });
    var Ps = qs(8360),
      as = qs(8366),
      Ys = qs(4495),
      bs = qs(4700),
      gs = qs(808);
    const vs = 100,
      Fs = ["Not implemented as constant expression", "invalid `switch` case selector value"];

    function zs(ss) {
      var Ms;
      const qs = null !== (Ms = ss.warnings) && void 0 !== Ms ? Ms : [],
        Ps = ss.errors.length > 0 && 0 === ss.moreErrors && ss.errors.every((ss => null !== ss.file && Fs.some((Ms => ss.message.includes(Ms))) && qs.some((Ms => Ms.file === ss.file && Ms.line === ss.line))));
      return Ps ? {
        forWarnings: Ps,
        errors: qs,
        warnings: []
      } : {
        forWarnings: Ps,
        errors: ss.errors,
        warnings: qs
      }
    }

    function Xs(ss, Ms, qs) {
      let Ps = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Bs();
      return ds(ss, ss.WC(Ms, (0, Ys.shaderPackTextures)()), qs, Ps)
    }
    async function ds(ss, Ms, qs, Ps) {
      if (Ms.errors.length > 0) return Os(ss, Ms.errors, Ms);
      const as = await async function(ss) {
        try {
          return ss ? await (0, gs.G)(ss) : null
        } catch (Ms) {
          return console.error("Couldn't get a WebGPU adapter to validate the shader pack.", Ms), null
        }
      }(Ps);
      if (!as) return null;
      if (qs && "blink" === (0, bs.b)()) return Os(ss, [], Ms);
      const Ys = await async function(ss) {
        try {
          return await ss.requestDevice()
        } catch (Ms) {
          return console.error("Couldn't get a WebGPU device to validate the shader pack.", Ms), null
        }
      }(as);
      if (!Ys) return null;
      let vs = !1;
      Ys.lost.then((() => {
        vs = !0
      }));
      try {
        const qs = await Promise.all(Ms.validationModules.map((Ms => async function(ss, Ms, qs) {
          Ms.pushErrorScope("validation");
          const Ps = Ms.createShaderModule({
              code: qs.code
            }),
            as = Ms.popErrorScope(),
            {
              messages: Ys
            } = await Ps.getCompilationInfo(),
            bs = Ys.filter((ss => "error" === ss.type)).map((Ms => ss.mapValidationMessage(qs, Ms))),
            gs = await as;
          gs && 0 === bs.length && bs.push({
            file: null,
            line: 0,
            message: gs.message,
            variants: [qs.key]
          });
          return bs
        }(ss, Ys, Ms))));
        return vs ? null : Os(ss, ss.Abs(qs.flat()), Ms)
      } catch (Fs) {
        return console.error("Couldn't validate the shader pack on WebGPU.", Fs), null
      } finally {
        Ys.destroy()
      }
    }
    async function os(ss, Ms) {
      var qs, bs;
      let gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => Ms.WC((0, as.storedShaderPackFiles)(ss), (0, Ys.shaderPackTextures)());
      if (!(0, as.shaderPackNeedsCheck)(ss, Ms) || (0, as.isOtherApiVersion)(ss) || null !== (qs = ss.validation) && void 0 !== qs && qs.failedInGame) return ss;
      const vs = await ds(Ms, gs(), (0, Ps.isShaderPackPreset)(ss.preset), Bs());
      if (!vs) return ss;
      const Fs = !1 === (null === (bs = ss.validation) || void 0 === bs ? void 0 : bs.ok) && !ss.validation.fromRecheck,
        zs = {
          ...ss,
          validation: Fs ? vs : {
            ...vs,
            fromRecheck: !0
          }
        };
      return await (0, as.replaceShaderPack)(ss, zs, Ms) || console.warn("Didn't save the shader pack's validation result: the stored pack changed or couldn't be written"), zs
    }

    function Bs() {
      var ss;
      return null !== (ss = navigator.gpu) && void 0 !== ss ? ss : null
    }

    function Os(ss, Ms, qs) {
      return {
        headerVersion: (0, as.pageShaderPackValidationVersion)(ss),
        ok: 0 === Ms.length,
        errors: Ms.slice(0, vs),
        moreErrors: Math.max(0, Ms.length - vs),
        offInStrict: qs.offInStrict,
        warnings: qs.warnings
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);