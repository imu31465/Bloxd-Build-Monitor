export const id = 155;
export const ids = [155, 163];
export const modules = {
  7807: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => Ne
    });
    var Be = Pe(6197),
      fe = Pe(1456);
    const Ee = {
      strict: "shaderPack:variantStrict",
      nonStrict: "shaderPack:variantNonStrict",
      terrain: "shaderPack:variantTerrain",
      liquid: "shaderPack:variantLiquid",
      model: "shaderPack:variantModel",
      sky: "shaderPack:variantSky"
    };

    function Ne(ee) {
      let {
        diagnostics: Me,
        more: Pe = 0,
        t: Ne
      } = ee;
      return (0, fe.jsxs)("ul", {
        className: "ShaderPackDiagnostics",
        children: [Me.map(((ee, Me) => {
          const Pe = (0, Be.c)(ee),
            Qe = function(ee, Me) {
              const Pe = (0, Be.b)(null !== ee && void 0 !== ee ? ee : []);
              if (0 === Pe.length) return null;
              return Pe.map((ee => ee.map((ee => Me(Ee[ee]))).join(", "))).join("; ")
            }(ee.variants, Ne);
          return (0, fe.jsxs)("li", {
            children: [Pe && (0, fe.jsx)("span", {
              className: "ShaderPackDiagnosticLocation",
              children: Pe
            }), ee.message, Qe && (0, fe.jsx)("span", {
              className: "ShaderPackDiagnosticVariants",
              children: Ne("shaderPack:onlyIn", {
                variants: Qe
              })
            })]
          }, Me)
        })), Pe > 0 && (0, fe.jsx)("li", {
          children: Ne("shaderPack:moreErrors", {
            count: String(Pe)
          })
        })]
      })
    }
  },
  7812: (ee, Me, Pe) => {
    Pe.d(Me, {
      c: () => me,
      f: () => Oe
    });
    var Be = Pe(59),
      fe = Pe(1251),
      Ee = Pe.n(fe),
      Ne = Pe(6122),
      Qe = Pe(1576),
      Fe = Pe(1585),
      ge = Pe(1355),
      Ue = Pe(7821),
      Ke = Pe(4612),
      ke = Pe(6197),
      ie = Pe(6206),
      de = Pe(1456);

    function me(ee) {
      let {
        busy: Me,
        disabled: Pe,
        onFiles: Be
      } = ee;
      const {
        t: fe
      } = (0, ge.A)(), {
        getRootProps: Ue,
        getInputProps: Ke,
        isDragActive: ke,
        open: me
      } = (0, Ne.e)({
        onDrop: Be,
        noClick: !0,
        noKeyboard: !0,
        useFsAccessApi: !1,
        disabled: Pe
      });
      return (0, de.jsxs)("div", {
        ...Ue({
          className: Ee()("ShaderPackDropZone", {
            ActiveDrag: ke,
            Disabled: Pe
          })
        }),
        children: [(0, de.jsx)("input", {
          ...Ke({
            webkitdirectory: "true"
          })
        }), Me && (0, de.jsx)(Qe.d, {}), !Me && (0, de.jsxs)(de.Fragment, {
          children: [(0, de.jsx)("div", {
            className: "ShaderPackDropZoneIcon",
            children: (0, de.jsx)(Fe.c, {
              name: "up-from-bracket"
            })
          }), (0, de.jsx)("div", {
            className: "ShaderPackDropZoneInstructions",
            children: fe((0, ie.d)() ? "shaderPack:dropHere" : "shaderPack:chooseZipInstructions")
          }), (0, de.jsx)(ie.b, {
            disabled: Pe,
            openFolderPicker: me,
            onFiles: Be
          })]
        })]
      })
    }

    function Oe(ee) {
      const {
        t: Me
      } = (0, ge.A)(), [Pe, fe] = (0, Be.useState)(!1), [Ee, Ne] = (0, Be.useState)(null), Qe = (0, Be.useRef)(!1);
      return {
        loading: Pe,
        error: Ee,
        setError: Ne,
        onFiles: async function(Pe) {
          if (!Qe.current) {
            Qe.current = !0, fe(!0), Ne(null);
            try {
              await ee(await (0, Ue.d)(Pe))
            } catch (Be) {
              Be instanceof Ke.d ? Ne((0, ke.d)(Me, Be.translationKey, Be.params)) : (console.error("Failed to load the shader pack", Be), Ne(Me("shaderPack:unexpectedError")))
            } finally {
              Qe.current = !1, fe(!1)
            }
          }
        }
      }
    }
  },
  7821: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => ge,
      g: () => Ue
    });
    var Be = Pe(4064),
      fe = Pe(4060),
      Ee = Pe(4612);
    const Ne = 33554432,
      Qe = 1024,
      Fe = 65536;
    async function ge(ee) {
      const Me = (0, Ee.r)(ee);
      if (Me) {
        if (Me.size > Ne) throw new Ee.d("shaderPack:loadZipTooBig", {
          megabytes: String(Ne / 1048576)
        });
        return async function(ee) {
          return Ke((0, Ee.h)(ee, Qe).map((Me => ({
            path: Me.path,
            read: Pe => (0, Ee.n)(ee, Me, Pe)
          }))))
        }(new Uint8Array(await Me.arrayBuffer()))
      }
      return Ke(ee.map((ee => ({
        path: (0, Ee.j)(ee),
        read: Me => async function(ee, Me) {
          return ee.size > Me ? null : new Uint8Array(await ee.arrayBuffer())
        }(ee, Me)
      }))))
    }
    async function Ue(ee) {
      return Ke(Object.keys(ee).map((Me => {
        const Pe = (new TextEncoder).encode(ee[Me]);
        return {
          path: Me,
          read: async ee => Pe.byteLength > ee ? null : Pe
        }
      })))
    }
    async function Ke(ee) {
      const Me = function(ee) {
          const Me = ee.length > 0 ? ee[0].path.indexOf("/") : -1;
          if (-1 === Me) return ee;
          const Pe = ee[0].path.slice(0, Me + 1);
          if (!ee.every((ee => ee.path.startsWith(Pe)))) return ee;
          return ee.map((ee => ({
            ...ee,
            path: ee.path.slice(Pe.length)
          })))
        }(ee.filter((ee => !(0, Ee.e)(ee.path)))),
        Pe = Me.filter((ee => "pack.json" === ee.path.toLowerCase()));
      if (0 === Pe.length) throw new Ee.d("shaderPack:loadNoManifest");
      if (Pe.length > 1) throw new Ee.d("shaderPack:loadDuplicateManifest");
      const Ne = Pe[0],
        Qe = await Ne.read(Fe);
      if (null === Qe) throw new Ee.d("shaderPack:loadManifestTooBig", {
        kilobytes: String(Fe / 1024)
      });
      const ge = function(ee) {
          let Me;
          try {
            Me = JSON.parse(ee)
          } catch (ge) {
            throw new Ee.d("shaderPack:loadManifestNotJson", {
              error: ge.message
            }, {
              cause: ge
            })
          }
          if ("object" !== typeof Me || null === Me || Array.isArray(Me)) throw new Ee.d("shaderPack:loadManifestNotObject");
          const {
            apiVersion: Pe,
            name: Be,
            author: Ne,
            description: Qe,
            keepCircleShadows: Fe
          } = Me;
          if (void 0 === Pe) throw new Ee.d("shaderPack:loadNoApiVersion", {
            version: String(fe.b)
          });
          if (!(0, fe.h)(Pe)) throw new Ee.d("shaderPack:loadWrongApiVersion", {
            packVersion: JSON.stringify(Pe),
            version: String(fe.b)
          });
          if ("string" !== typeof Be || "" === Be.trim()) throw new Ee.d("shaderPack:loadNoName");
          if (void 0 !== Ne && null !== Ne && "string" !== typeof Ne) throw new Ee.d("shaderPack:loadAuthorNotString");
          if (void 0 !== Qe && null !== Qe && "string" !== typeof Qe) throw new Ee.d("shaderPack:loadDescriptionNotString");
          if (void 0 !== Fe && "boolean" !== typeof Fe) throw new Ee.d("shaderPack:loadKeepCircleShadowsNotBoolean");
          return {
            apiVersion: Pe,
            name: Be,
            author: "string" === typeof Ne ? Ne : null,
            description: "string" === typeof Qe && "" !== Qe.trim() ? Qe : null,
            keepCircleShadows: !0 === Fe
          }
        }(ke(Qe, Ne.path)),
        Ue = Me.filter((ee => ee.path.toLowerCase().endsWith(".wgsl"))).sort(((ee, Me) => (0, Be.m)(ee.path, Me.path)));
      if (0 === Ue.length) throw new Ee.d("shaderPack:loadNoWgsl");
      if (Ue.length > Be.e) throw new Ee.d("shaderPack:loadTooManyWgsl", {
        count: String(Be.e)
      });
      const Ke = Ue.find(((ee, Me) => Me > 0 && ee.path === Ue[Me - 1].path));
      if (Ke) throw new Ee.d("shaderPack:loadDuplicatePath", {
        path: Ke.path
      });
      const ie = [];
      let de = Be.g;
      for (const fe of Ue) {
        const ee = await fe.read(de);
        if (null === ee) throw new Ee.d("shaderPack:loadSourceTooBig", {
          kilobytes: String(Be.g / 1024)
        });
        de -= ee.byteLength, ie.push({
          path: fe.path,
          source: ke(ee, fe.path)
        })
      }
      return {
        manifest: ge,
        files: ie
      }
    }

    function ke(ee, Me) {
      try {
        return new TextDecoder("utf-8", {
          fatal: !0
        }).decode(ee)
      } catch (Pe) {
        throw new Ee.d("shaderPack:loadNotUtf8", {
          path: Me
        }, {
          cause: Pe
        })
      }
    }
  },
  7861: (ee, Me, Pe) => {
    Pe.r(Me), Pe.d(Me, {
      forgetOwnShaderPack: () => re,
      forgetShaderPackActiveHint: () => Ve,
      isOtherApiVersion: () => Je,
      isShaderPackActive: () => Ae,
      isShaderPackChangePending: () => we,
      loadOwnShaderPack: () => Se,
      markShaderPackChangePending: () => oe,
      pageShaderPackValidationVersion: () => Xe,
      reconcileStoredShaderPackHint: () => Ge,
      removeShaderPack: () => ne,
      replaceShaderPack: () => De,
      restoreOwnShaderPack: () => Ze,
      saveShaderPack: () => Re,
      saveShaderPackIfNone: () => Ie,
      shaderPackNeedsCheck: () => le,
      storedPackOutcome: () => ae,
      storedShaderPackFiles: () => de,
      switchShaderPack: () => ue,
      toStoredShaderPack: () => ie
    });
    var Be = Pe(4064),
      fe = Pe(4060),
      Ee = Pe(36),
      Ne = Pe(812),
      Qe = Pe(4074),
      Fe = Pe(4086),
      ge = Pe(803);
    const Ue = "shaderPackChangePending",
      Ke = "shaderPackOwn";
    let ke = null;

    function ie(ee, Me, Pe) {
      return {
        manifest: ee.manifest,
        files: (0, Be.v)(ee.files),
        validation: Me,
        ...Pe && {
          listing: Pe
        }
      }
    }

    function de(ee) {
      return Object.keys(ee.files).map((Me => ({
        path: Me,
        source: ee.files[Me]
      })))
    }
    let me = Promise.resolve();

    function Oe(ee) {
      const Me = me.then(ee);
      return me = Me.catch((() => {})), Me
    }

    function Re(ee, Me) {
      return Oe((async () => {
        const Pe = await be(ee, Me);
        return Pe && (0, ge.m)(), Pe && void 0 === ee.preset && await Ee.g.removeItem(Ke), Pe
      }))
    }

    function ue(ee, Me) {
      return Oe((async () => {
        const Pe = await (0, Qe.g)(!0);
        if (null !== Pe && void 0 === Pe.preset && !await Ee.g.setItem(Ke, Pe)) return !1;
        if (null === ee) return await ve(), !0;
        const Be = await be(ee, Me);
        return Be && (0, ge.m)(), Be
      }))
    }

    function Ze(ee) {
      return Oe((async () => {
        var Me;
        const Pe = null !== (Me = await Ee.g.getItem(Ke)) && void 0 !== Me ? Me : null;
        return null !== Pe && await be(Pe, ee) ? (await Ee.g.removeItem(Ke), (0, ge.m)(), Pe) : null
      }))
    }
    async function Se() {
      var ee;
      return null !== (ee = await Ee.g.getItem(Ke)) && void 0 !== ee ? ee : null
    }

    function re() {
      return Oe((async () => {
        await Ee.g.removeItem(Ke)
      }))
    }

    function Ie(ee, Me) {
      return Oe((async () => null === await (0, Qe.g)(!0) && be(ee, Me)))
    }

    function De(ee, Me, Pe) {
      return Oe((async () => JSON.stringify(await (0, Qe.g)()) === JSON.stringify(ee) && (null === Me ? (await ve(), !0) : be(Me, Pe))))
    }
    async function be(ee, Me) {
      const Pe = await Ee.g.setItem(Qe.d, ee);
      return Pe && ye(ee, Me), Pe
    }
    async function ve() {
      await Ee.g.removeItem(Qe.d), Ee.k.removeItem(Ne.e)
    }

    function ne() {
      return Oe(ve)
    }

    function Ae(ee, Me) {
      return "active" === ae(ee, Me).kind
    }

    function ae(ee, Me) {
      var Pe;
      if (null === ee) return {
        kind: "none",
        reason: "nothingStored"
      };
      if (Je(ee)) return {
        kind: "none",
        reason: "otherApiVersion"
      };
      if (!1 === (null === (Pe = ee.validation) || void 0 === Pe ? void 0 : Pe.ok) && !ee.validation.fromRecheck) return {
        kind: "none",
        reason: "failedWhenLoaded"
      };
      if (null === Me) return {
        kind: "none",
        reason: "noCompiler"
      };
      const Be = le(ee, Me);
      return !Be && ee.validation.ok ? {
        kind: "active"
      } : void 0 !== ee.preset ? {
        kind: "none",
        reason: "presetOff"
      } : {
        kind: "blocked",
        messageKey: Be ? "shaderPack:failedUnchecked" : "shaderPack:failedValidation"
      }
    }

    function oe() {
      Ee.l.setItem(Ue, performance.timeOrigin)
    }

    function we() {
      return Ee.l.getItem(Ue) === performance.timeOrigin
    }

    function Je(ee) {
      return !(0, fe.h)(ee.manifest.apiVersion)
    }

    function Xe(ee) {
      return ke ??= ee.JC((0, Fe.shaderPackTextures)()), ke
    }

    function le(ee, Me) {
      var Pe;
      return (null === (Pe = ee.validation) || void 0 === Pe ? void 0 : Pe.headerVersion) !== Xe(Me)
    }

    function Ge(ee) {
      return Oe((async () => {
        ye(await (0, Qe.g)(!0), ee)
      }))
    }

    function Ve() {
      return Oe((async () => {
        Ee.k.removeItem(Ne.e)
      }))
    }

    function ye(ee, Me) {
      Ae(ee, Me) ? Ee.k.setItem(Ne.e, !0) : Ee.k.removeItem(Ne.e)
    }
  },
  7854: (ee, Me, Pe) => {
    Pe.d(Me, {
      c: () => Fe,
      e: () => Qe
    });
    var Be = Pe(7861),
      fe = Pe(4086),
      Ee = Pe(135);
    const Ne = 100;
    async function Qe(ee, Me) {
      var Pe;
      let Be = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null !== (Pe = navigator.gpu) && void 0 !== Pe ? Pe : null;
      const Ne = ee.nC(Me, (0, fe.shaderPackTextures)());
      if (Ne.errors.length > 0) return ge(ee, Ne.errors, Ne.offInStrict);
      const Qe = await async function(ee) {
        if (!ee) return null;
        try {
          const Me = await (0, Ee.A)(ee);
          return Me ? await Me.requestDevice() : null
        } catch (Me) {
          return console.error("Couldn't get a WebGPU device to validate the shader pack.", Me), null
        }
      }(Be);
      if (!Qe) return null;
      let Fe = !1;
      Qe.lost.then((() => {
        Fe = !0
      }));
      try {
        const Me = await Promise.all(Ne.validationModules.map((Me => async function(ee, Me, Pe) {
          Me.pushErrorScope("validation");
          const Be = Me.createShaderModule({
              code: Pe.code
            }),
            fe = Me.popErrorScope(),
            {
              messages: Ee
            } = await Be.getCompilationInfo(),
            Ne = Ee.filter((ee => "error" === ee.type)).map((Me => ee.mapValidationMessage(Pe, Me))),
            Qe = await fe;
          Qe && 0 === Ne.length && Ne.push({
            file: null,
            line: 0,
            message: Qe.message,
            variants: [Pe.key]
          });
          return Ne
        }(ee, Qe, Me))));
        return Fe ? null : ge(ee, ee.lC(Me.flat()), Ne.offInStrict)
      } catch (Ue) {
        return console.error("Couldn't validate the shader pack on WebGPU.", Ue), null
      } finally {
        Qe.destroy()
      }
    }
    async function Fe(ee, Me) {
      var Pe;
      if (!(0, Be.shaderPackNeedsCheck)(ee, Me) || (0, Be.isOtherApiVersion)(ee)) return ee;
      const fe = await Qe(Me, (0, Be.storedShaderPackFiles)(ee));
      if (!fe) return ee;
      const Ee = !1 === (null === (Pe = ee.validation) || void 0 === Pe ? void 0 : Pe.ok) && !ee.validation.fromRecheck,
        Ne = {
          ...ee,
          validation: Ee ? fe : {
            ...fe,
            fromRecheck: !0
          }
        };
      return await (0, Be.replaceShaderPack)(ee, Ne, Me) || console.warn("Didn't save the shader pack's validation result: the stored pack changed or couldn't be written"), Ne
    }

    function ge(ee, Me, Pe) {
      return {
        headerVersion: (0, Be.pageShaderPackValidationVersion)(ee),
        ok: 0 === Me.length,
        errors: Me.slice(0, Ne),
        moreErrors: Math.max(0, Me.length - Ne),
        offInStrict: Pe
      }
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);