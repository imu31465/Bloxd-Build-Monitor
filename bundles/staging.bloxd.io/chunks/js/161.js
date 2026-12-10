export const id = 161;
export const ids = [161, 162, 167];
export const modules = {
  8917: (ss, ws, Gs) => {
    Gs.r(ws), Gs.d(ws, {
      SHADER_PACK_PRESETS: () => Ks,
      isShaderPackPreset: () => bs,
      loadShaderPackPreset: () => os,
      toStoredPreset: () => Zs,
      turnOffFailedPreset: () => Ps,
      withCurrentPreset: () => Us
    });
    var us = Gs(8871),
      ns = Gs(8924),
      cs = Gs(5180),
      Es = Gs(1013);
    const Ks = ["low", "high", "ultra"];

    function bs(ss) {
      return Ks.includes(ss)
    }
    async function os(ss) {
      const {
        PRESET_SOURCES: ws
      } = await Gs.e(242).then((() => Gs(37057)));
      return (0, us.h)(ws[ss])
    }

    function Zs(ss, ws, Gs) {
      return {
        ...(0, ns.toStoredShaderPack)(ss, ws),
        preset: Gs
      }
    }
    async function Us(ss, ws) {
      var Gs;
      if (!bs(ss.preset)) return ss;
      let us;
      try {
        us = Zs(await os(ss.preset), null, ss.preset)
      } catch (Us) {
        return console.error(`Failed to load shader pack preset ${ss.preset}`, Us), ss
      }
      const cs = null === (Gs = ss.validation) || void 0 === Gs ? void 0 : Gs.failedInGame,
        Ks = void 0 !== cs && (!0 === cs || cs.clientBuild !== (0, Es.f)());
      return xs(ss, us) && !Ks ? ss : await (0, ns.replaceShaderPack)(ss, us, ws) ? us : (console.warn("Didn't update the shader pack preset: the stored pack changed or couldn't be written"), ss)
    }
    async function Ps(ss) {
      var ws;
      const Gs = await (0, cs.c)(!0);
      bs(ss.preset) && (null === Gs || void 0 === Gs ? void 0 : Gs.preset) === ss.preset && !0 === (null === (ws = Gs.validation) || void 0 === ws ? void 0 : ws.ok) && xs(Gs, ss) && await (0, ns.replaceShaderPack)(Gs, {
        ...Gs,
        validation: {
          ...Gs.validation,
          ok: !1,
          failedInGame: {
            clientBuild: (0, Es.f)()
          }
        }
      }, null)
    }

    function xs(ss, ws) {
      const Gs = Object.keys(ss.files);
      return JSON.stringify(ss.manifest) === JSON.stringify(ws.manifest) && Gs.length === Object.keys(ws.files).length && Gs.every((Gs => Object.hasOwn(ws.files, Gs) && ss.files[Gs] === ws.files[Gs]))
    }
  },
  8871: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => os,
      h: () => Zs
    });
    var us = Gs(5168),
      ns = Gs(5165),
      cs = Gs(5506);
    const Es = 33554432,
      Ks = 1024,
      bs = 65536;
    async function os(ss) {
      const ws = (0, cs.o)(ss);
      if (ws) {
        if (ws.size > Es) throw new cs.e("shaderPack:loadZipTooBig", {
          megabytes: String(Es / 1048576)
        });
        return async function(ss) {
          return Us((0, cs.j)(ss, Ks).map((ws => ({
            path: ws.path,
            read: Gs => (0, cs.n)(ss, ws, Gs)
          }))))
        }(new Uint8Array(await ws.arrayBuffer()))
      }
      return Us(ss.map((ss => ({
        path: (0, cs.m)(ss),
        read: ws => async function(ss, ws) {
          return ss.size > ws ? null : new Uint8Array(await ss.arrayBuffer())
        }(ss, ws)
      }))))
    }
    async function Zs(ss) {
      return Us(Object.keys(ss).map((ws => {
        const Gs = (new TextEncoder).encode(ss[ws]);
        return {
          path: ws,
          read: async ss => Gs.byteLength > ss ? null : Gs
        }
      })))
    }
    async function Us(ss) {
      const ws = function(ss) {
          const ws = ss.length > 0 ? ss[0].path.indexOf("/") : -1;
          if (-1 === ws) return ss;
          const Gs = ss[0].path.slice(0, ws + 1);
          if (!ss.every((ss => ss.path.startsWith(Gs)))) return ss;
          return ss.map((ss => ({
            ...ss,
            path: ss.path.slice(Gs.length)
          })))
        }(ss.filter((ss => !(0, cs.i)(ss.path)))),
        Gs = ws.filter((ss => "pack.json" === ss.path.toLowerCase()));
      if (0 === Gs.length) throw new cs.e("shaderPack:loadNoManifest");
      if (Gs.length > 1) throw new cs.e("shaderPack:loadDuplicateManifest");
      const Es = Gs[0],
        Ks = await Es.read(bs);
      if (null === Ks) throw new cs.e("shaderPack:loadManifestTooBig", {
        kilobytes: String(bs / 1024)
      });
      const os = function(ss) {
          let ws;
          try {
            ws = JSON.parse(ss)
          } catch (os) {
            throw new cs.e("shaderPack:loadManifestNotJson", {
              error: os.message
            }, {
              cause: os
            })
          }
          if ("object" !== typeof ws || null === ws || Array.isArray(ws)) throw new cs.e("shaderPack:loadManifestNotObject");
          const {
            apiVersion: Gs,
            name: us,
            author: Es,
            description: Ks,
            keepCircleShadows: bs
          } = ws;
          if (void 0 === Gs) throw new cs.e("shaderPack:loadNoApiVersion", {
            version: String(ns.e)
          });
          if (!(0, ns.k)(Gs)) throw new cs.e("shaderPack:loadWrongApiVersion", {
            packVersion: JSON.stringify(Gs),
            version: String(ns.e)
          });
          if ("string" !== typeof us || "" === us.trim()) throw new cs.e("shaderPack:loadNoName");
          if (void 0 !== Es && null !== Es && "string" !== typeof Es) throw new cs.e("shaderPack:loadAuthorNotString");
          if (void 0 !== Ks && null !== Ks && "string" !== typeof Ks) throw new cs.e("shaderPack:loadDescriptionNotString");
          if (void 0 !== bs && "boolean" !== typeof bs) throw new cs.e("shaderPack:loadKeepCircleShadowsNotBoolean");
          return {
            apiVersion: Gs,
            name: us,
            author: "string" === typeof Es ? Es : null,
            description: "string" === typeof Ks && "" !== Ks.trim() ? Ks : null,
            keepCircleShadows: !0 === bs
          }
        }(Ps(Ks, Es.path)),
        Zs = ws.filter((ss => ss.path.toLowerCase().endsWith(".wgsl"))).sort(((ss, ws) => (0, us.j)(ss.path, ws.path)));
      if (0 === Zs.length) throw new cs.e("shaderPack:loadNoWgsl");
      if (Zs.length > us.d) throw new cs.e("shaderPack:loadTooManyWgsl", {
        count: String(us.d)
      });
      const Us = Zs.find(((ss, ws) => ws > 0 && ss.path === Zs[ws - 1].path));
      if (Us) throw new cs.e("shaderPack:loadDuplicatePath", {
        path: Us.path
      });
      const xs = [];
      let qs = us.f;
      for (const ns of Zs) {
        const ss = await ns.read(qs);
        if (null === ss) throw new cs.e("shaderPack:loadSourceTooBig", {
          kilobytes: String(us.f / 1024)
        });
        qs -= ss.byteLength, xs.push({
          path: ns.path,
          source: Ps(ss, ns.path)
        })
      }
      return {
        manifest: os,
        files: xs
      }
    }

    function Ps(ss, ws) {
      try {
        return new TextDecoder("utf-8", {
          fatal: !0
        }).decode(ss)
      } catch (Gs) {
        throw new cs.e("shaderPack:loadNotUtf8", {
          path: ws
        }, {
          cause: Gs
        })
      }
    }
  },
  8924: (ss, ws, Gs) => {
    Gs.r(ws), Gs.d(ws, {
      forgetOwnShaderPack: () => ms,
      forgetShaderPackActiveHint: () => Ts,
      isOtherApiVersion: () => Is,
      isShaderPackActive: () => zs,
      loadOwnShaderPack: () => Cs,
      pageShaderPackValidationVersion: () => es,
      reconcileStoredShaderPackHint: () => Hs,
      removeShaderPack: () => Fs,
      replaceShaderPack: () => rs,
      restoreOwnShaderPack: () => ls,
      saveShaderPack: () => Qs,
      saveShaderPackIfNone: () => gs,
      shaderPackNeedsCheck: () => Bs,
      storedPackOutcome: () => Os,
      storedShaderPackFiles: () => xs,
      switchShaderPack: () => Ms,
      toStoredShaderPack: () => Ps
    });
    var us = Gs(5168),
      ns = Gs(5165),
      cs = Gs(41),
      Es = Gs(1101),
      Ks = Gs(5185),
      bs = Gs(5180),
      os = Gs(5187);
    const Zs = "shaderPackOwn";
    let Us = null;

    function Ps(ss, ws, Gs) {
      return {
        manifest: ss.manifest,
        files: (0, us.v)(ss.files),
        validation: ws,
        ...Gs && {
          listing: Gs
        }
      }
    }

    function xs(ss) {
      return Object.keys(ss.files).map((ws => ({
        path: ws,
        source: ss.files[ws]
      })))
    }
    let qs = Promise.resolve();

    function ks(ss) {
      const ws = qs.then(ss);
      return qs = ws.catch((() => {})), ws
    }

    function Qs(ss, ws) {
      return ks((async () => {
        const Gs = await Ds(ss, ws);
        return Gs && void 0 === ss.preset && await cs.e.removeItem(Zs), Gs
      }))
    }

    function Ms(ss, ws) {
      return ks((async () => {
        const Gs = await (0, bs.c)(!0);
        return !(null !== Gs && void 0 === Gs.preset && !await cs.e.setItem(Zs, Gs)) && (null === ss ? (await ys(), !0) : Ds(ss, ws))
      }))
    }

    function ls(ss) {
      return ks((async () => {
        var ws;
        const Gs = null !== (ws = await cs.e.getItem(Zs)) && void 0 !== ws ? ws : null;
        return null !== Gs && await Ds(Gs, ss) ? (await cs.e.removeItem(Zs), Gs) : null
      }))
    }
    async function Cs() {
      var ss;
      return null !== (ss = await cs.e.getItem(Zs)) && void 0 !== ss ? ss : null
    }

    function ms() {
      return ks((async () => {
        await cs.e.removeItem(Zs)
      }))
    }

    function gs(ss, ws) {
      return ks((async () => null === await (0, bs.c)(!0) && Ds(ss, ws)))
    }

    function rs(ss, ws, Gs) {
      return ks((async () => JSON.stringify(await (0, bs.c)()) === JSON.stringify(ss) && (null === ws ? (await ys(), !0) : Ds(ws, Gs))))
    }
    async function Ds(ss, ws) {
      const Gs = await cs.e.setItem(bs.b, ss);
      return Gs && hs(ss, ws), Gs
    }
    async function ys() {
      await cs.e.removeItem(bs.b), cs.f.removeItem(Es.e)
    }

    function Fs() {
      return ks(ys)
    }

    function zs(ss, ws) {
      return "active" === Os(ss, ws).kind
    }

    function Os(ss, ws) {
      var Gs;
      if (null === ss) return {
        kind: "none",
        reason: "nothingStored"
      };
      if (Is(ss)) return {
        kind: "none",
        reason: "otherApiVersion"
      };
      if (!1 === (null === (Gs = ss.validation) || void 0 === Gs ? void 0 : Gs.ok) && (ss.validation.failedInGame || !ss.validation.fromRecheck)) return {
        kind: "none",
        reason: "failedWhenLoaded"
      };
      if (null === ws) return {
        kind: "none",
        reason: "noCompiler"
      };
      const us = Bs(ss, ws);
      return !us && ss.validation.ok ? {
        kind: "active"
      } : void 0 !== ss.preset ? {
        kind: "none",
        reason: "presetOff"
      } : {
        kind: "blocked",
        messageKey: us ? "shaderPack:failedUnchecked" : "shaderPack:failedValidation"
      }
    }

    function Is(ss) {
      return !(0, ns.k)(ss.manifest.apiVersion)
    }

    function es(ss) {
      return Us ??= ss.Ip((0, os.shaderPackTextures)()), Us
    }

    function Bs(ss, ws) {
      var Gs;
      return (null === (Gs = ss.validation) || void 0 === Gs ? void 0 : Gs.headerVersion) !== es(ws)
    }

    function Hs(ss) {
      return ks((async () => {
        hs(await (0, bs.c)(!0), ss)
      }))
    }

    function Ts() {
      return ks((async () => {
        cs.f.removeItem(Es.e)
      }))
    }

    function hs(ss, ws) {
      null !== ss && zs(ss, ws) && !(0, Ks.shaderPackPresetTestStopsForcing)(ss) ? cs.f.setItem(Es.e, !0) : cs.f.removeItem(Es.e)
    }
  },
  8909: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => Zs,
      e: () => xs,
      h: () => Us
    });
    var us = Gs(8917),
      ns = Gs(8924),
      cs = Gs(5187),
      Es = Gs(5418),
      Ks = Gs(752);
    const bs = 100,
      os = ["Not implemented as constant expression", "invalid `switch` case selector value"];

    function Zs(ss) {
      var ws;
      const Gs = null !== (ws = ss.warnings) && void 0 !== ws ? ws : [],
        us = ss.errors.length > 0 && 0 === ss.moreErrors && ss.errors.every((ss => null !== ss.file && os.some((ws => ss.message.includes(ws))) && Gs.some((ws => ws.file === ss.file && ws.line === ss.line))));
      return us ? {
        forWarnings: us,
        errors: Gs,
        warnings: []
      } : {
        forWarnings: us,
        errors: ss.errors,
        warnings: Gs
      }
    }

    function Us(ss, ws, Gs) {
      let us = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : qs();
      return Ps(ss, ss.Qp(ws, (0, cs.shaderPackTextures)()), Gs, us)
    }
    async function Ps(ss, ws, Gs, us) {
      if (ws.errors.length > 0) return ks(ss, ws.errors, ws);
      const ns = await async function(ss) {
        try {
          return ss ? await (0, Ks.I)(ss) : null
        } catch (ws) {
          return console.error("Couldn't get a WebGPU adapter to validate the shader pack.", ws), null
        }
      }(us);
      if (!ns) return null;
      if (Gs && "blink" === (0, Es.d)()) return ks(ss, [], ws);
      const cs = await async function(ss) {
        try {
          return await ss.requestDevice()
        } catch (ws) {
          return console.error("Couldn't get a WebGPU device to validate the shader pack.", ws), null
        }
      }(ns);
      if (!cs) return null;
      let bs = !1;
      cs.lost.then((() => {
        bs = !0
      }));
      try {
        const Gs = await Promise.all(ws.validationModules.map((ws => async function(ss, ws, Gs) {
          ws.pushErrorScope("validation");
          const us = ws.createShaderModule({
              code: Gs.code
            }),
            ns = ws.popErrorScope(),
            {
              messages: cs
            } = await us.getCompilationInfo(),
            Es = cs.filter((ss => "error" === ss.type)).map((ws => ss.mapValidationMessage(Gs, ws))),
            Ks = await ns;
          Ks && 0 === Es.length && Es.push({
            file: null,
            line: 0,
            message: Ks.message,
            variants: [Gs.key]
          });
          return Es
        }(ss, cs, ws))));
        return bs ? null : ks(ss, ss.JJs(Gs.flat()), ws)
      } catch (os) {
        return console.error("Couldn't validate the shader pack on WebGPU.", os), null
      } finally {
        cs.destroy()
      }
    }
    async function xs(ss, ws) {
      var Gs, Es;
      let Ks = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => ws.Qp((0, ns.storedShaderPackFiles)(ss), (0, cs.shaderPackTextures)());
      if (!(0, ns.shaderPackNeedsCheck)(ss, ws) || (0, ns.isOtherApiVersion)(ss) || null !== (Gs = ss.validation) && void 0 !== Gs && Gs.failedInGame) return ss;
      const bs = await Ps(ws, Ks(), (0, us.isShaderPackPreset)(ss.preset), qs());
      if (!bs) return ss;
      const os = !1 === (null === (Es = ss.validation) || void 0 === Es ? void 0 : Es.ok) && !ss.validation.fromRecheck,
        Zs = {
          ...ss,
          validation: os ? bs : {
            ...bs,
            fromRecheck: !0
          }
        };
      return await (0, ns.replaceShaderPack)(ss, Zs, ws) || console.warn("Didn't save the shader pack's validation result: the stored pack changed or couldn't be written"), Zs
    }

    function qs() {
      var ss;
      return null !== (ss = navigator.gpu) && void 0 !== ss ? ss : null
    }

    function ks(ss, ws, Gs) {
      return {
        headerVersion: (0, ns.pageShaderPackValidationVersion)(ss),
        ok: 0 === ws.length,
        errors: ws.slice(0, bs),
        moreErrors: Math.max(0, ws.length - bs),
        offInStrict: Gs.offInStrict,
        warnings: Gs.warnings
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);