export const id = 152;
export const ids = [152, 155, 156];
export const modules = {
  7764: (ss, Qs, fs) => {
    fs.d(Qs, {
      b: () => Ks
    });
    var Ts = fs(6162),
      ws = fs(1357);
    const Ds = {
      strict: "shaderPack:variantStrict",
      nonStrict: "shaderPack:variantNonStrict",
      terrain: "shaderPack:variantTerrain",
      liquid: "shaderPack:variantLiquid",
      model: "shaderPack:variantModel"
    };

    function Ks(ss) {
      let {
        diagnostics: Qs,
        more: fs = 0,
        t: Ks
      } = ss;
      return (0, ws.jsxs)("ul", {
        className: "ShaderPackDiagnostics",
        children: [Qs.map(((ss, Qs) => {
          const fs = (0, Ts.d)(ss),
            ls = function(ss, Qs) {
              const fs = (0, Ts.c)(null !== ss && void 0 !== ss ? ss : []);
              if (0 === fs.length) return null;
              return fs.map((ss => ss.map((ss => Qs(Ds[ss]))).join(", "))).join("; ")
            }(ss.variants, Ks);
          return (0, ws.jsxs)("li", {
            children: [fs && (0, ws.jsx)("span", {
              className: "ShaderPackDiagnosticLocation",
              children: fs
            }), ss.message, ls && (0, ws.jsx)("span", {
              className: "ShaderPackDiagnosticVariants",
              children: Ks("shaderPack:onlyIn", {
                variants: ls
              })
            })]
          }, Qs)
        })), fs > 0 && (0, ws.jsx)("li", {
          children: Ks("shaderPack:moreErrors", {
            count: String(fs)
          })
        })]
      })
    }
  },
  7772: (ss, Qs, fs) => {
    fs.d(Qs, {
      e: () => Gs,
      i: () => Cs
    });
    var Ts = fs(53),
      ws = fs(1165),
      Ds = fs.n(ws),
      Ks = fs(6099),
      ls = fs(1491),
      Fs = fs(1500),
      vs = fs(1260),
      Us = fs(6175),
      Hs = fs(6171),
      as = fs(4615);
    const Bs = 33554432,
      Os = 1024,
      As = 65536;
    async function Ms(ss) {
      const Qs = (0, as.v)(ss);
      if (Qs) {
        if (Qs.size > Bs) throw new as.b("shaderPack:loadZipTooBig", {
          megabytes: String(Bs / 1048576)
        });
        return async function(ss) {
          return ys((0, as.j)(ss, Os).map((Qs => ({
            path: Qs.path,
            read: fs => (0, as.r)(ss, Qs, fs)
          }))))
        }(new Uint8Array(await Qs.arrayBuffer()))
      }
      return ys(ss.map((ss => ({
        path: (0, as.n)(ss),
        read: Qs => async function(ss, Qs) {
          return ss.size > Qs ? null : new Uint8Array(await ss.arrayBuffer())
        }(ss, Qs)
      }))))
    }
    async function ys(ss) {
      const Qs = function(ss) {
          const Qs = ss.length > 0 ? ss[0].path.indexOf("/") : -1;
          if (-1 === Qs) return ss;
          const fs = ss[0].path.slice(0, Qs + 1);
          if (!ss.every((ss => ss.path.startsWith(fs)))) return ss;
          return ss.map((ss => ({
            ...ss,
            path: ss.path.slice(fs.length)
          })))
        }(ss.filter((ss => !(0, as.f)(ss.path)))),
        fs = Qs.filter((ss => "pack.json" === ss.path.toLowerCase()));
      if (0 === fs.length) throw new as.b("shaderPack:loadNoManifest");
      if (fs.length > 1) throw new as.b("shaderPack:loadDuplicateManifest");
      const Ts = fs[0],
        ws = await Ts.read(As);
      if (null === ws) throw new as.b("shaderPack:loadManifestTooBig", {
        kilobytes: String(As / 1024)
      });
      const Ds = function(ss) {
          let Qs;
          try {
            Qs = JSON.parse(ss)
          } catch (ls) {
            throw new as.b("shaderPack:loadManifestNotJson", {
              error: ls.message
            }, {
              cause: ls
            })
          }
          if ("object" !== typeof Qs || null === Qs || Array.isArray(Qs)) throw new as.b("shaderPack:loadManifestNotObject");
          const {
            apiVersion: fs,
            name: Ts,
            author: ws,
            description: Ds,
            keepCircleShadows: Ks
          } = Qs;
          if (void 0 === fs) throw new as.b("shaderPack:loadNoApiVersion", {
            version: String(Hs.d)
          });
          if (!(0, Hs.h)(fs)) throw new as.b("shaderPack:loadWrongApiVersion", {
            packVersion: JSON.stringify(fs),
            version: String(Hs.d)
          });
          if ("string" !== typeof Ts || "" === Ts.trim()) throw new as.b("shaderPack:loadNoName");
          if (void 0 !== ws && null !== ws && "string" !== typeof ws) throw new as.b("shaderPack:loadAuthorNotString");
          if (void 0 !== Ds && null !== Ds && "string" !== typeof Ds) throw new as.b("shaderPack:loadDescriptionNotString");
          if (void 0 !== Ks && "boolean" !== typeof Ks) throw new as.b("shaderPack:loadKeepCircleShadowsNotBoolean");
          return {
            apiVersion: fs,
            name: Ts,
            author: "string" === typeof ws ? ws : null,
            description: "string" === typeof Ds && "" !== Ds.trim() ? Ds : null,
            keepCircleShadows: !0 === Ks
          }
        }(es(ws, Ts.path)),
        Ks = Qs.filter((ss => ss.path.toLowerCase().endsWith(".wgsl"))).sort(((ss, Qs) => (0, Us.o)(ss.path, Qs.path)));
      if (0 === Ks.length) throw new as.b("shaderPack:loadNoWgsl");
      if (Ks.length > Us.e) throw new as.b("shaderPack:loadTooManyWgsl", {
        count: String(Us.e)
      });
      const ls = Ks.find(((ss, Qs) => Qs > 0 && ss.path === Ks[Qs - 1].path));
      if (ls) throw new as.b("shaderPack:loadDuplicatePath", {
        path: ls.path
      });
      const Fs = [];
      let vs = Us.i;
      for (const Hs of Ks) {
        const ss = await Hs.read(vs);
        if (null === ss) throw new as.b("shaderPack:loadSourceTooBig", {
          kilobytes: String(Us.i / 1024)
        });
        vs -= ss.byteLength, Fs.push({
          path: Hs.path,
          source: es(ss, Hs.path)
        })
      }
      return {
        manifest: Ds,
        files: Fs
      }
    }

    function es(ss, Qs) {
      try {
        return new TextDecoder("utf-8", {
          fatal: !0
        }).decode(ss)
      } catch (fs) {
        throw new as.b("shaderPack:loadNotUtf8", {
          path: Qs
        }, {
          cause: fs
        })
      }
    }
    var ns = fs(6162),
      Ns = fs(6177),
      cs = fs(1357);

    function Gs(ss) {
      let {
        busy: Qs,
        disabled: fs,
        onFiles: Ts
      } = ss;
      const {
        t: ws
      } = (0, vs.D)(), {
        getRootProps: Us,
        getInputProps: Hs,
        isDragActive: as,
        open: Bs
      } = (0, Ks.b)({
        onDrop: Ts,
        noClick: !0,
        noKeyboard: !0,
        useFsAccessApi: !1,
        disabled: fs
      });
      return (0, cs.jsxs)("div", {
        ...Us({
          className: Ds()("ShaderPackDropZone", {
            ActiveDrag: as,
            Disabled: fs
          })
        }),
        children: [(0, cs.jsx)("input", {
          ...Hs({
            webkitdirectory: "true"
          })
        }), Qs && (0, cs.jsx)(ls.c, {}), !Qs && (0, cs.jsxs)(cs.Fragment, {
          children: [(0, cs.jsx)("div", {
            className: "ShaderPackDropZoneIcon",
            children: (0, cs.jsx)(Fs.e, {
              name: "up-from-bracket"
            })
          }), (0, cs.jsx)("div", {
            className: "ShaderPackDropZoneInstructions",
            children: ws((0, Ns.e)() ? "shaderPack:dropHere" : "shaderPack:chooseZipInstructions")
          }), (0, cs.jsx)(Ns.b, {
            disabled: fs,
            openFolderPicker: Bs,
            onFiles: Ts
          })]
        })]
      })
    }

    function Cs(ss) {
      const {
        t: Qs
      } = (0, vs.D)(), [fs, ws] = (0, Ts.useState)(!1), [Ds, Ks] = (0, Ts.useState)(null), ls = (0, Ts.useRef)(!1);
      return {
        loading: fs,
        error: Ds,
        setError: Ks,
        onFiles: async function(fs) {
          if (!ls.current) {
            ls.current = !0, ws(!0), Ks(null);
            try {
              await ss(await Ms(fs))
            } catch (Ts) {
              Ts instanceof as.b ? Ks((0, ns.g)(Qs, Ts.translationKey, Ts.params)) : (console.error("Failed to load the shader pack", Ts), Ks(Qs("shaderPack:unexpectedError")))
            } finally {
              ls.current = !1, ws(!1)
            }
          }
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
  7797: (ss, Qs, fs) => {
    fs.r(Qs), fs.d(Qs, {
      loadShaderPackTextures: () => Ks,
      shaderPackTextures: () => ls
    });
    var Ts = fs(6175);
    let ws = null,
      Ds = null;

    function Ks() {
      return Ds ??= Promise.all([fs.e(86), fs.e(215)]).then((() => fs(42886))).then((ss => {
        let {
          FORMER_BLOCK_IMAGE_NAMES: Qs,
          textureNameToIndex: fs,
          textureAnimationData: Ds
        } = ss;
        return ws ??= (0, Ts.m)(fs, Ds, Qs), ws
      })), Ds
    }

    function ls() {
      if (null === ws) throw new Error("Shader pack textures read before loadShaderPackTextures");
      return ws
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