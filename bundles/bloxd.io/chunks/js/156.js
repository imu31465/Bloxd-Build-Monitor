export const id = 156;
export const ids = [156, 157, 162];
export const modules = {
  8587: (ss, Cs, ts) => {
    ts.r(Cs), ts.d(Cs, {
      SHADER_PACK_PRESETS: () => Os,
      isShaderPackPreset: () => zs,
      loadShaderPackPreset: () => hs,
      toStoredPreset: () => ps,
      turnOffFailedPreset: () => Ds,
      withCurrentPreset: () => xs
    });
    var ks = ts(8542),
      os = ts(8592),
      Es = ts(4570),
      Ps = ts(1022);
    const Os = ["low", "high", "ultra"];

    function zs(ss) {
      return Os.includes(ss)
    }
    async function hs(ss) {
      const {
        PRESET_SOURCES: Cs
      } = await ts.e(233).then((() => ts(36285)));
      return (0, ks.e)(Cs[ss])
    }

    function ps(ss, Cs, ts) {
      return {
        ...(0, os.toStoredShaderPack)(ss, Cs),
        preset: ts
      }
    }
    async function xs(ss, Cs) {
      var ts;
      if (!zs(ss.preset)) return ss;
      let ks;
      try {
        ks = ps(await hs(ss.preset), null, ss.preset)
      } catch (xs) {
        return console.error(`Failed to load shader pack preset ${ss.preset}`, xs), ss
      }
      const Es = null === (ts = ss.validation) || void 0 === ts ? void 0 : ts.failedInGame,
        Os = void 0 !== Es && (!0 === Es || Es.clientBuild !== (0, Ps.e)());
      return qs(ss, ks) && !Os ? ss : await (0, os.replaceShaderPack)(ss, ks, Cs) ? ks : (console.warn("Didn't update the shader pack preset: the stored pack changed or couldn't be written"), ss)
    }
    async function Ds(ss) {
      var Cs;
      const ts = await (0, Es.g)(!0);
      zs(ss.preset) && (null === ts || void 0 === ts ? void 0 : ts.preset) === ss.preset && !0 === (null === (Cs = ts.validation) || void 0 === Cs ? void 0 : Cs.ok) && qs(ts, ss) && await (0, os.replaceShaderPack)(ts, {
        ...ts,
        validation: {
          ...ts.validation,
          ok: !1,
          failedInGame: {
            clientBuild: (0, Ps.e)()
          }
        }
      }, null)
    }

    function qs(ss, Cs) {
      const ts = Object.keys(ss.files);
      return JSON.stringify(ss.manifest) === JSON.stringify(Cs.manifest) && ts.length === Object.keys(Cs.files).length && ts.every((ts => Object.hasOwn(Cs.files, ts) && ss.files[ts] === Cs.files[ts]))
    }
  },
  8542: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => hs,
      e: () => ps
    });
    var ks = ts(4560),
      os = ts(4557),
      Es = ts(5107);
    const Ps = 33554432,
      Os = 1024,
      zs = 65536;
    async function hs(ss) {
      const Cs = (0, Es.q)(ss);
      if (Cs) {
        if (Cs.size > Ps) throw new Es.d("shaderPack:loadZipTooBig", {
          megabytes: String(Ps / 1048576)
        });
        return async function(ss) {
          return xs((0, Es.j)(ss, Os).map((Cs => ({
            path: Cs.path,
            read: ts => (0, Es.p)(ss, Cs, ts)
          }))))
        }(new Uint8Array(await Cs.arrayBuffer()))
      }
      return xs(ss.map((ss => ({
        path: (0, Es.m)(ss),
        read: Cs => async function(ss, Cs) {
          return ss.size > Cs ? null : new Uint8Array(await ss.arrayBuffer())
        }(ss, Cs)
      }))))
    }
    async function ps(ss) {
      return xs(Object.keys(ss).map((Cs => {
        const ts = (new TextEncoder).encode(ss[Cs]);
        return {
          path: Cs,
          read: async ss => ts.byteLength > ss ? null : ts
        }
      })))
    }
    async function xs(ss) {
      const Cs = function(ss) {
          const Cs = ss.length > 0 ? ss[0].path.indexOf("/") : -1;
          if (-1 === Cs) return ss;
          const ts = ss[0].path.slice(0, Cs + 1);
          if (!ss.every((ss => ss.path.startsWith(ts)))) return ss;
          return ss.map((ss => ({
            ...ss,
            path: ss.path.slice(ts.length)
          })))
        }(ss.filter((ss => !(0, Es.h)(ss.path)))),
        ts = Cs.filter((ss => "pack.json" === ss.path.toLowerCase()));
      if (0 === ts.length) throw new Es.d("shaderPack:loadNoManifest");
      if (ts.length > 1) throw new Es.d("shaderPack:loadDuplicateManifest");
      const Ps = ts[0],
        Os = await Ps.read(zs);
      if (null === Os) throw new Es.d("shaderPack:loadManifestTooBig", {
        kilobytes: String(zs / 1024)
      });
      const hs = function(ss) {
          let Cs;
          try {
            Cs = JSON.parse(ss)
          } catch (hs) {
            throw new Es.d("shaderPack:loadManifestNotJson", {
              error: hs.message
            }, {
              cause: hs
            })
          }
          if ("object" !== typeof Cs || null === Cs || Array.isArray(Cs)) throw new Es.d("shaderPack:loadManifestNotObject");
          const {
            apiVersion: ts,
            name: ks,
            author: Ps,
            description: Os,
            keepCircleShadows: zs
          } = Cs;
          if (void 0 === ts) throw new Es.d("shaderPack:loadNoApiVersion", {
            version: String(os.b)
          });
          if (!(0, os.g)(ts)) throw new Es.d("shaderPack:loadWrongApiVersion", {
            packVersion: JSON.stringify(ts),
            version: String(os.b)
          });
          if ("string" !== typeof ks || "" === ks.trim()) throw new Es.d("shaderPack:loadNoName");
          if (void 0 !== Ps && null !== Ps && "string" !== typeof Ps) throw new Es.d("shaderPack:loadAuthorNotString");
          if (void 0 !== Os && null !== Os && "string" !== typeof Os) throw new Es.d("shaderPack:loadDescriptionNotString");
          if (void 0 !== zs && "boolean" !== typeof zs) throw new Es.d("shaderPack:loadKeepCircleShadowsNotBoolean");
          return {
            apiVersion: ts,
            name: ks,
            author: "string" === typeof Ps ? Ps : null,
            description: "string" === typeof Os && "" !== Os.trim() ? Os : null,
            keepCircleShadows: !0 === zs
          }
        }(Ds(Os, Ps.path)),
        ps = Cs.filter((ss => ss.path.toLowerCase().endsWith(".wgsl"))).sort(((ss, Cs) => (0, ks.p)(ss.path, Cs.path)));
      if (0 === ps.length) throw new Es.d("shaderPack:loadNoWgsl");
      if (ps.length > ks.d) throw new Es.d("shaderPack:loadTooManyWgsl", {
        count: String(ks.d)
      });
      const xs = ps.find(((ss, Cs) => Cs > 0 && ss.path === ps[Cs - 1].path));
      if (xs) throw new Es.d("shaderPack:loadDuplicatePath", {
        path: xs.path
      });
      const qs = [];
      let fs = ks.h;
      for (const os of ps) {
        const ss = await os.read(fs);
        if (null === ss) throw new Es.d("shaderPack:loadSourceTooBig", {
          kilobytes: String(ks.h / 1024)
        });
        fs -= ss.byteLength, qs.push({
          path: os.path,
          source: Ds(ss, os.path)
        })
      }
      return {
        manifest: hs,
        files: qs
      }
    }

    function Ds(ss, Cs) {
      try {
        return new TextDecoder("utf-8", {
          fatal: !0
        }).decode(ss)
      } catch (ts) {
        throw new Es.d("shaderPack:loadNotUtf8", {
          path: Cs
        }, {
          cause: ts
        })
      }
    }
  },
  8592: (ss, Cs, ts) => {
    ts.r(Cs), ts.d(Cs, {
      forgetOwnShaderPack: () => As,
      forgetShaderPackActiveHint: () => cs,
      isOtherApiVersion: () => as,
      isShaderPackActive: () => Vs,
      loadOwnShaderPack: () => Xs,
      pageShaderPackValidationVersion: () => Fs,
      reconcileStoredShaderPackHint: () => bs,
      removeShaderPack: () => ls,
      replaceShaderPack: () => us,
      restoreOwnShaderPack: () => ws,
      saveShaderPack: () => Ts,
      saveShaderPackIfNone: () => Ss,
      shaderPackNeedsCheck: () => Bs,
      storedPackOutcome: () => Gs,
      storedShaderPackFiles: () => qs,
      switchShaderPack: () => Ms,
      toStoredShaderPack: () => Ds
    });
    var ks = ts(4560),
      os = ts(4557),
      Es = ts(21),
      Ps = ts(1121),
      Os = ts(4573),
      zs = ts(4570),
      hs = ts(4579);
    const ps = "shaderPackOwn";
    let xs = null;

    function Ds(ss, Cs, ts) {
      return {
        manifest: ss.manifest,
        files: (0, ks.x)(ss.files),
        validation: Cs,
        ...ts && {
          listing: ts
        }
      }
    }

    function qs(ss) {
      return Object.keys(ss.files).map((Cs => ({
        path: Cs,
        source: ss.files[Cs]
      })))
    }
    let fs = Promise.resolve();

    function Hs(ss) {
      const Cs = fs.then(ss);
      return fs = Cs.catch((() => {})), Cs
    }

    function Ts(ss, Cs) {
      return Hs((async () => {
        const ts = await ns(ss, Cs);
        return ts && void 0 === ss.preset && await Es.f.removeItem(ps), ts
      }))
    }

    function Ms(ss, Cs) {
      return Hs((async () => {
        const ts = await (0, zs.g)(!0);
        return !(null !== ts && void 0 === ts.preset && !await Es.f.setItem(ps, ts)) && (null === ss ? (await vs(), !0) : ns(ss, Cs))
      }))
    }

    function ws(ss) {
      return Hs((async () => {
        var Cs;
        const ts = null !== (Cs = await Es.f.getItem(ps)) && void 0 !== Cs ? Cs : null;
        return null !== ts && await ns(ts, ss) ? (await Es.f.removeItem(ps), ts) : null
      }))
    }
    async function Xs() {
      var ss;
      return null !== (ss = await Es.f.getItem(ps)) && void 0 !== ss ? ss : null
    }

    function As() {
      return Hs((async () => {
        await Es.f.removeItem(ps)
      }))
    }

    function Ss(ss, Cs) {
      return Hs((async () => null === await (0, zs.g)(!0) && ns(ss, Cs)))
    }

    function us(ss, Cs, ts) {
      return Hs((async () => JSON.stringify(await (0, zs.g)()) === JSON.stringify(ss) && (null === Cs ? (await vs(), !0) : ns(Cs, ts))))
    }
    async function ns(ss, Cs) {
      const ts = await Es.f.setItem(zs.e, ss);
      return ts && Ks(ss, Cs), ts
    }
    async function vs() {
      await Es.f.removeItem(zs.e), Es.i.removeItem(Ps.d)
    }

    function ls() {
      return Hs(vs)
    }

    function Vs(ss, Cs) {
      return "active" === Gs(ss, Cs).kind
    }

    function Gs(ss, Cs) {
      var ts;
      if (null === ss) return {
        kind: "none",
        reason: "nothingStored"
      };
      if (as(ss)) return {
        kind: "none",
        reason: "otherApiVersion"
      };
      if (!1 === (null === (ts = ss.validation) || void 0 === ts ? void 0 : ts.ok) && (ss.validation.failedInGame || !ss.validation.fromRecheck)) return {
        kind: "none",
        reason: "failedWhenLoaded"
      };
      if (null === Cs) return {
        kind: "none",
        reason: "noCompiler"
      };
      const ks = Bs(ss, Cs);
      return !ks && ss.validation.ok ? {
        kind: "active"
      } : void 0 !== ss.preset ? {
        kind: "none",
        reason: "presetOff"
      } : {
        kind: "blocked",
        messageKey: ks ? "shaderPack:failedUnchecked" : "shaderPack:failedValidation"
      }
    }

    function as(ss) {
      return !(0, os.g)(ss.manifest.apiVersion)
    }

    function Fs(ss) {
      return xs ??= ss.EY((0, hs.shaderPackTextures)()), xs
    }

    function Bs(ss, Cs) {
      var ts;
      return (null === (ts = ss.validation) || void 0 === ts ? void 0 : ts.headerVersion) !== Fs(Cs)
    }

    function bs(ss) {
      return Hs((async () => {
        Ks(await (0, zs.g)(!0), ss)
      }))
    }

    function cs() {
      return Hs((async () => {
        Es.i.removeItem(Ps.d)
      }))
    }

    function Ks(ss, Cs) {
      null !== ss && Vs(ss, Cs) && !(0, Os.shaderPackPresetTestStopsForcing)(ss) ? Es.i.setItem(Ps.d, !0) : Es.i.removeItem(Ps.d)
    }
  },
  8579: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => ps,
      f: () => qs,
      g: () => xs
    });
    var ks = ts(8587),
      os = ts(8592),
      Es = ts(4579),
      Ps = ts(4799),
      Os = ts(746);
    const zs = 100,
      hs = ["Not implemented as constant expression", "invalid `switch` case selector value"];

    function ps(ss) {
      var Cs;
      const ts = null !== (Cs = ss.warnings) && void 0 !== Cs ? Cs : [],
        ks = ss.errors.length > 0 && 0 === ss.moreErrors && ss.errors.every((ss => null !== ss.file && hs.some((Cs => ss.message.includes(Cs))) && ts.some((Cs => Cs.file === ss.file && Cs.line === ss.line))));
      return ks ? {
        forWarnings: ks,
        errors: ts,
        warnings: []
      } : {
        forWarnings: ks,
        errors: ss.errors,
        warnings: ts
      }
    }

    function xs(ss, Cs, ts) {
      let ks = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : fs();
      return Ds(ss, ss.JI(Cs, (0, Es.shaderPackTextures)()), ts, ks)
    }
    async function Ds(ss, Cs, ts, ks) {
      if (Cs.errors.length > 0) return Hs(ss, Cs.errors, Cs);
      const os = await async function(ss) {
        try {
          return ss ? await (0, Os.C)(ss) : null
        } catch (Cs) {
          return console.error("Couldn't get a WebGPU adapter to validate the shader pack.", Cs), null
        }
      }(ks);
      if (!os) return null;
      if (ts && "blink" === (0, Ps.e)()) return Hs(ss, [], Cs);
      const Es = await async function(ss) {
        try {
          return await ss.requestDevice()
        } catch (Cs) {
          return console.error("Couldn't get a WebGPU device to validate the shader pack.", Cs), null
        }
      }(os);
      if (!Es) return null;
      let zs = !1;
      Es.lost.then((() => {
        zs = !0
      }));
      try {
        const ts = await Promise.all(Cs.validationModules.map((Cs => async function(ss, Cs, ts) {
          Cs.pushErrorScope("validation");
          const ks = Cs.createShaderModule({
              code: ts.code
            }),
            os = Cs.popErrorScope(),
            {
              messages: Es
            } = await ks.getCompilationInfo(),
            Ps = Es.filter((ss => "error" === ss.type)).map((Cs => ss.mapValidationMessage(ts, Cs))),
            Os = await os;
          Os && 0 === Ps.length && Ps.push({
            file: null,
            line: 0,
            message: Os.message,
            variants: [ts.key]
          });
          return Ps
        }(ss, Es, Cs))));
        return zs ? null : Hs(ss, ss.jPs(ts.flat()), Cs)
      } catch (hs) {
        return console.error("Couldn't validate the shader pack on WebGPU.", hs), null
      } finally {
        Es.destroy()
      }
    }
    async function qs(ss, Cs) {
      var ts, Ps;
      let Os = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => Cs.JI((0, os.storedShaderPackFiles)(ss), (0, Es.shaderPackTextures)());
      if (!(0, os.shaderPackNeedsCheck)(ss, Cs) || (0, os.isOtherApiVersion)(ss) || null !== (ts = ss.validation) && void 0 !== ts && ts.failedInGame) return ss;
      const zs = await Ds(Cs, Os(), (0, ks.isShaderPackPreset)(ss.preset), fs());
      if (!zs) return ss;
      const hs = !1 === (null === (Ps = ss.validation) || void 0 === Ps ? void 0 : Ps.ok) && !ss.validation.fromRecheck,
        ps = {
          ...ss,
          validation: hs ? zs : {
            ...zs,
            fromRecheck: !0
          }
        };
      return await (0, os.replaceShaderPack)(ss, ps, Cs) || console.warn("Didn't save the shader pack's validation result: the stored pack changed or couldn't be written"), ps
    }

    function fs() {
      var ss;
      return null !== (ss = navigator.gpu) && void 0 !== ss ? ss : null
    }

    function Hs(ss, Cs, ts) {
      return {
        headerVersion: (0, os.pageShaderPackValidationVersion)(ss),
        ok: 0 === Cs.length,
        errors: Cs.slice(0, zs),
        moreErrors: Math.max(0, Cs.length - zs),
        offInStrict: ts.offInStrict,
        warnings: ts.warnings
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);