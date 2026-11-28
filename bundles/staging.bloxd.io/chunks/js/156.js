export const id = 156;
export const ids = [156, 159, 160];
export const modules = {
  7565: (tt, jt, bt) => {
    bt.d(jt, {
      c: () => Wt
    });
    var dt = bt(5959),
      qt = bt(1317);
    const Kt = {
      strict: "shaderPack:variantStrict",
      nonStrict: "shaderPack:variantNonStrict",
      terrain: "shaderPack:variantTerrain",
      liquid: "shaderPack:variantLiquid",
      model: "shaderPack:variantModel"
    };

    function Wt(tt) {
      let {
        diagnostics: jt,
        more: bt = 0,
        t: Wt
      } = tt;
      return (0, qt.jsxs)("ul", {
        className: "ShaderPackDiagnostics",
        children: [jt.map(((tt, jt) => {
          const bt = (0, dt.g)(tt),
            Dt = function(tt, jt) {
              const bt = (0, dt.d)(null !== tt && void 0 !== tt ? tt : []);
              if (0 === bt.length) return null;
              return bt.map((tt => tt.map((tt => jt(Kt[tt]))).join(", "))).join("; ")
            }(tt.variants, Wt);
          return (0, qt.jsxs)("li", {
            children: [bt && (0, qt.jsx)("span", {
              className: "ShaderPackDiagnosticLocation",
              children: bt
            }), tt.message, Dt && (0, qt.jsx)("span", {
              className: "ShaderPackDiagnosticVariants",
              children: Wt("shaderPack:onlyIn", {
                variants: Dt
              })
            })]
          }, jt)
        })), bt > 0 && (0, qt.jsx)("li", {
          children: Wt("shaderPack:moreErrors", {
            count: String(bt)
          })
        })]
      })
    }
  },
  7573: (tt, jt, bt) => {
    bt.d(jt, {
      b: () => Bt,
      c: () => Yt
    });
    var dt = bt(44),
      qt = bt(1116),
      Kt = bt.n(qt),
      Wt = bt(5888),
      Dt = bt(1427),
      Qt = bt(1434),
      Ct = bt(1204),
      Jt = bt(5970),
      Vt = bt(5966),
      pt = bt(4391);
    const It = 33554432,
      Tt = 1024,
      nt = 65536;
    async function ot(tt) {
      const jt = (0, pt.s)(tt);
      if (jt) {
        if (jt.size > It) throw new pt.e("shaderPack:loadZipTooBig", {
          megabytes: String(It / 1048576)
        });
        return async function(tt) {
          return rt((0, pt.k)(tt, Tt).map((jt => ({
            path: jt.path,
            read: bt => (0, pt.p)(tt, jt, bt)
          }))))
        }(new Uint8Array(await jt.arrayBuffer()))
      }
      return rt(tt.map((tt => ({
        path: (0, pt.l)(tt),
        read: jt => async function(tt, jt) {
          return tt.size > jt ? null : new Uint8Array(await tt.arrayBuffer())
        }(tt, jt)
      }))))
    }
    async function rt(tt) {
      const jt = function(tt) {
          const jt = tt.length > 0 ? tt[0].path.indexOf("/") : -1;
          if (-1 === jt) return tt;
          const bt = tt[0].path.slice(0, jt + 1);
          if (!tt.every((tt => tt.path.startsWith(bt)))) return tt;
          return tt.map((tt => ({
            ...tt,
            path: tt.path.slice(bt.length)
          })))
        }(tt.filter((tt => !(0, pt.h)(tt.path)))),
        bt = jt.filter((tt => "pack.json" === tt.path.toLowerCase()));
      if (0 === bt.length) throw new pt.e("shaderPack:loadNoManifest");
      if (bt.length > 1) throw new pt.e("shaderPack:loadDuplicateManifest");
      const dt = bt[0],
        qt = await dt.read(nt);
      if (null === qt) throw new pt.e("shaderPack:loadManifestTooBig", {
        kilobytes: String(nt / 1024)
      });
      const Kt = function(tt) {
          let jt;
          try {
            jt = JSON.parse(tt)
          } catch (Dt) {
            throw new pt.e("shaderPack:loadManifestNotJson", {
              error: Dt.message
            }, {
              cause: Dt
            })
          }
          if ("object" !== typeof jt || null === jt || Array.isArray(jt)) throw new pt.e("shaderPack:loadManifestNotObject");
          const {
            apiVersion: bt,
            name: dt,
            author: qt,
            description: Kt,
            keepCircleShadows: Wt
          } = jt;
          if (void 0 === bt) throw new pt.e("shaderPack:loadNoApiVersion", {
            version: String(Vt.c)
          });
          if (!(0, Vt.i)(bt)) throw new pt.e("shaderPack:loadWrongApiVersion", {
            packVersion: JSON.stringify(bt),
            version: String(Vt.c)
          });
          if ("string" !== typeof dt || "" === dt.trim()) throw new pt.e("shaderPack:loadNoName");
          if (void 0 !== qt && null !== qt && "string" !== typeof qt) throw new pt.e("shaderPack:loadAuthorNotString");
          if (void 0 !== Kt && null !== Kt && "string" !== typeof Kt) throw new pt.e("shaderPack:loadDescriptionNotString");
          if (void 0 !== Wt && "boolean" !== typeof Wt) throw new pt.e("shaderPack:loadKeepCircleShadowsNotBoolean");
          return {
            apiVersion: bt,
            name: dt,
            author: "string" === typeof qt ? qt : null,
            description: "string" === typeof Kt && "" !== Kt.trim() ? Kt : null,
            keepCircleShadows: !0 === Wt
          }
        }(it(qt, dt.path)),
        Wt = jt.filter((tt => tt.path.toLowerCase().endsWith(".wgsl"))).sort(((tt, jt) => (0, Jt.l)(tt.path, jt.path)));
      if (0 === Wt.length) throw new pt.e("shaderPack:loadNoWgsl");
      if (Wt.length > Jt.c) throw new pt.e("shaderPack:loadTooManyWgsl", {
        count: String(Jt.c)
      });
      const Dt = Wt.find(((tt, jt) => jt > 0 && tt.path === Wt[jt - 1].path));
      if (Dt) throw new pt.e("shaderPack:loadDuplicatePath", {
        path: Dt.path
      });
      const Qt = [];
      let Ct = Jt.f;
      for (const Vt of Wt) {
        const tt = await Vt.read(Ct);
        if (null === tt) throw new pt.e("shaderPack:loadSourceTooBig", {
          kilobytes: String(Jt.f / 1024)
        });
        Ct -= tt.byteLength, Qt.push({
          path: Vt.path,
          source: it(tt, Vt.path)
        })
      }
      return {
        manifest: Kt,
        files: Qt
      }
    }

    function it(tt, jt) {
      try {
        return new TextDecoder("utf-8", {
          fatal: !0
        }).decode(tt)
      } catch (bt) {
        throw new pt.e("shaderPack:loadNotUtf8", {
          path: jt
        }, {
          cause: bt
        })
      }
    }
    var Rt = bt(5959),
      zt = bt(5974),
      lt = bt(1317);

    function Bt(tt) {
      let {
        busy: jt,
        disabled: bt,
        onFiles: dt
      } = tt;
      const {
        t: qt
      } = (0, Ct.J)(), {
        getRootProps: Jt,
        getInputProps: Vt,
        isDragActive: pt,
        open: It
      } = (0, Wt.b)({
        onDrop: dt,
        noClick: !0,
        noKeyboard: !0,
        useFsAccessApi: !1,
        disabled: bt
      });
      return (0, lt.jsxs)("div", {
        ...Jt({
          className: Kt()("ShaderPackDropZone", {
            ActiveDrag: pt,
            Disabled: bt
          })
        }),
        children: [(0, lt.jsx)("input", {
          ...Vt({
            webkitdirectory: "true"
          })
        }), jt && (0, lt.jsx)(Dt.b, {}), !jt && (0, lt.jsxs)(lt.Fragment, {
          children: [(0, lt.jsx)("div", {
            className: "ShaderPackDropZoneIcon",
            children: (0, lt.jsx)(Qt.d, {
              name: "up-from-bracket"
            })
          }), (0, lt.jsx)("div", {
            className: "ShaderPackDropZoneInstructions",
            children: qt((0, zt.e)() ? "shaderPack:dropHere" : "shaderPack:chooseZipInstructions")
          }), (0, lt.jsx)(zt.d, {
            disabled: bt,
            openFolderPicker: It,
            onFiles: dt
          })]
        })]
      })
    }

    function Yt(tt) {
      const {
        t: jt
      } = (0, Ct.J)(), [bt, qt] = (0, dt.useState)(!1), [Kt, Wt] = (0, dt.useState)(null), Dt = (0, dt.useRef)(!1);
      return {
        loading: bt,
        error: Kt,
        setError: Wt,
        onFiles: async function(bt) {
          if (!Dt.current) {
            Dt.current = !0, qt(!0), Wt(null);
            try {
              await tt(await ot(bt))
            } catch (dt) {
              dt instanceof pt.e ? Wt((0, Rt.j)(jt, dt.translationKey, dt.params)) : (console.error("Failed to load the shader pack", dt), Wt(jt("shaderPack:unexpectedError")))
            } finally {
              Dt.current = !1, qt(!1)
            }
          }
        }
      }
    }
  },
  7620: (tt, jt, bt) => {
    bt.r(jt), bt.d(jt, {
      forgetShaderPackActiveHint: () => Mt,
      isOtherApiVersion: () => Nt,
      isShaderPackActive: () => zt,
      isShaderPackChangePending: () => Yt,
      markShaderPackChangePending: () => Bt,
      pageShaderPackValidationVersion: () => vt,
      reconcileStoredShaderPackHint: () => St,
      removeShaderPack: () => Rt,
      replaceShaderPack: () => ot,
      saveShaderPack: () => nt,
      shaderPackNeedsCheck: () => Ot,
      storedPackOutcome: () => lt,
      storedShaderPackFiles: () => pt,
      toStoredShaderPack: () => Vt
    });
    var dt = bt(5970),
      qt = bt(5966),
      Kt = bt(27),
      Wt = bt(4710),
      Dt = bt(7629),
      Qt = bt(7588);
    const Ct = "shaderPackChangePending";
    let Jt = null;

    function Vt(tt, jt, bt) {
      return {
        manifest: tt.manifest,
        files: (0, dt.w)(tt.files),
        validation: jt,
        ...bt && {
          listing: bt
        }
      }
    }

    function pt(tt) {
      return Object.keys(tt.files).map((jt => ({
        path: jt,
        source: tt.files[jt]
      })))
    }
    let It = Promise.resolve();

    function Tt(tt) {
      const jt = It.then(tt);
      return It = jt.catch((() => {})), jt
    }

    function nt(tt, jt) {
      return Tt((() => rt(tt, jt)))
    }

    function ot(tt, jt, bt) {
      return Tt((async () => JSON.stringify(await (0, Dt.h)()) === JSON.stringify(tt) && (null === jt ? (await it(), !0) : rt(jt, bt))))
    }
    async function rt(tt, jt) {
      const bt = await Kt.e.setItem(Dt.e, tt);
      return bt && Ht(tt, jt), bt
    }
    async function it() {
      await Kt.e.removeItem(Dt.e), Kt.f.removeItem(Wt.c)
    }

    function Rt() {
      return Tt(it)
    }

    function zt(tt, jt) {
      return "active" === lt(tt, jt).kind
    }

    function lt(tt, jt) {
      var bt;
      return null === tt ? {
        kind: "none",
        reason: "nothingStored"
      } : Nt(tt) ? {
        kind: "none",
        reason: "otherApiVersion"
      } : !1 !== (null === (bt = tt.validation) || void 0 === bt ? void 0 : bt.ok) || tt.validation.fromRecheck ? null === jt ? {
        kind: "none",
        reason: "noCompiler"
      } : Ot(tt, jt) ? {
        kind: "blocked",
        messageKey: "shaderPack:failedUnchecked"
      } : tt.validation.ok ? {
        kind: "active"
      } : {
        kind: "blocked",
        messageKey: "shaderPack:failedValidation"
      } : {
        kind: "none",
        reason: "failedWhenLoaded"
      }
    }

    function Bt() {
      Kt.j.setItem(Ct, performance.timeOrigin)
    }

    function Yt() {
      return Kt.j.getItem(Ct) === performance.timeOrigin
    }

    function Nt(tt) {
      return !(0, qt.i)(tt.manifest.apiVersion)
    }

    function vt(tt) {
      return Jt ??= tt.vG((0, Qt.shaderPackTextures)()), Jt
    }

    function Ot(tt, jt) {
      var bt;
      return (null === (bt = tt.validation) || void 0 === bt ? void 0 : bt.headerVersion) !== vt(jt)
    }

    function St(tt) {
      return Tt((async () => {
        Ht(await (0, Dt.h)(!0), tt)
      }))
    }

    function Mt() {
      return Tt((async () => {
        Kt.f.removeItem(Wt.c)
      }))
    }

    function Ht(tt, jt) {
      zt(tt, jt) ? Kt.f.setItem(Wt.c, !0) : Kt.f.removeItem(Wt.c)
    }
  },
  7588: (tt, jt, bt) => {
    bt.r(jt), bt.d(jt, {
      loadShaderPackTextures: () => Wt,
      shaderPackTextures: () => Dt
    });
    var dt = bt(5970);
    let qt = null,
      Kt = null;

    function Wt() {
      return Kt ??= Promise.all([bt.e(85), bt.e(126)]).then((() => bt(42323))).then((tt => {
        let {
          FORMER_BLOCK_IMAGE_NAMES: jt,
          textureNameToIndex: bt,
          textureAnimationData: Kt
        } = tt;
        return qt ??= (0, dt.i)(bt, Kt, jt), qt
      })), Kt
    }

    function Dt() {
      if (null === qt) throw new Error("Shader pack textures read before loadShaderPackTextures");
      return qt
    }
  },
  7614: (tt, jt, bt) => {
    bt.d(jt, {
      e: () => Qt,
      h: () => Dt
    });
    var dt = bt(7620),
      qt = bt(7588),
      Kt = bt(100);
    const Wt = 100;
    async function Dt(tt, jt) {
      var bt;
      let dt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null !== (bt = navigator.gpu) && void 0 !== bt ? bt : null;
      const Wt = tt.Hjt(jt, (0, qt.shaderPackTextures)());
      if (Wt.errors.length > 0) return Ct(tt, Wt.errors, Wt.offInStrict);
      const Dt = await async function(tt) {
        if (!tt) return null;
        try {
          const jt = await (0, Kt.z)(tt);
          return jt ? await jt.requestDevice() : null
        } catch (jt) {
          return console.error("Couldn't get a WebGPU device to validate the shader pack.", jt), null
        }
      }(dt);
      if (!Dt) return null;
      let Qt = !1;
      Dt.lost.then((() => {
        Qt = !0
      }));
      try {
        const jt = await Promise.all(Wt.validationModules.map((jt => async function(tt, jt, bt) {
          jt.pushErrorScope("validation");
          const dt = jt.createShaderModule({
              code: bt.code
            }),
            qt = jt.popErrorScope(),
            {
              messages: Kt
            } = await dt.getCompilationInfo(),
            Wt = Kt.filter((tt => "error" === tt.type)).map((jt => tt.mapValidationMessage(bt, jt))),
            Dt = await qt;
          Dt && 0 === Wt.length && Wt.push({
            file: null,
            line: 0,
            message: Dt.message,
            variants: [bt.key]
          });
          return Wt
        }(tt, Dt, jt))));
        return Qt ? null : Ct(tt, tt.Hqt(jt.flat()), Wt.offInStrict)
      } catch (Jt) {
        return console.error("Couldn't validate the shader pack on WebGPU.", Jt), null
      } finally {
        Dt.destroy()
      }
    }
    async function Qt(tt, jt) {
      var bt;
      if (!(0, dt.shaderPackNeedsCheck)(tt, jt) || (0, dt.isOtherApiVersion)(tt)) return tt;
      const qt = await Dt(jt, (0, dt.storedShaderPackFiles)(tt));
      if (!qt) return tt;
      const Kt = !1 === (null === (bt = tt.validation) || void 0 === bt ? void 0 : bt.ok) && !tt.validation.fromRecheck,
        Wt = {
          ...tt,
          validation: Kt ? qt : {
            ...qt,
            fromRecheck: !0
          }
        };
      return await (0, dt.replaceShaderPack)(tt, Wt, jt) || console.warn("Didn't save the shader pack's validation result: the stored pack changed or couldn't be written"), Wt
    }

    function Ct(tt, jt, bt) {
      return {
        headerVersion: (0, dt.pageShaderPackValidationVersion)(tt),
        ok: 0 === jt.length,
        errors: jt.slice(0, Wt),
        moreErrors: Math.max(0, jt.length - Wt),
        offInStrict: bt
      }
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);