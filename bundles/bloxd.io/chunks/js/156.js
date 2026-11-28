export const id = 156;
export const ids = [156, 159, 160];
export const modules = {
  7674: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      d: () => WJ
    });
    var eJ = cJ(6036),
      sJ = cJ(1317);
    const nJ = {
      strict: "shaderPack:variantStrict",
      nonStrict: "shaderPack:variantNonStrict",
      terrain: "shaderPack:variantTerrain",
      liquid: "shaderPack:variantLiquid",
      model: "shaderPack:variantModel"
    };

    function WJ(JJ) {
      let {
        diagnostics: ZJ,
        more: cJ = 0,
        t: WJ
      } = JJ;
      return (0, sJ.jsxs)("ul", {
        className: "ShaderPackDiagnostics",
        children: [ZJ.map(((JJ, ZJ) => {
          const cJ = (0, eJ.e)(JJ),
            PJ = function(JJ, ZJ) {
              const cJ = (0, eJ.c)(null !== JJ && void 0 !== JJ ? JJ : []);
              if (0 === cJ.length) return null;
              return cJ.map((JJ => JJ.map((JJ => ZJ(nJ[JJ]))).join(", "))).join("; ")
            }(JJ.variants, WJ);
          return (0, sJ.jsxs)("li", {
            children: [cJ && (0, sJ.jsx)("span", {
              className: "ShaderPackDiagnosticLocation",
              children: cJ
            }), JJ.message, PJ && (0, sJ.jsx)("span", {
              className: "ShaderPackDiagnosticVariants",
              children: WJ("shaderPack:onlyIn", {
                variants: PJ
              })
            })]
          }, ZJ)
        })), cJ > 0 && (0, sJ.jsx)("li", {
          children: WJ("shaderPack:moreErrors", {
            count: String(cJ)
          })
        })]
      })
    }
  },
  7678: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      b: () => LJ,
      f: () => AJ
    });
    var eJ = cJ(45),
      sJ = cJ(1116),
      nJ = cJ.n(sJ),
      WJ = cJ(5965),
      PJ = cJ(1400),
      xJ = cJ(1409),
      FJ = cJ(1201),
      iJ = cJ(6045),
      hJ = cJ(6039),
      SJ = cJ(4477);
    const RJ = 33554432,
      CJ = 1024,
      tJ = 65536;
    async function gJ(JJ) {
      const ZJ = (0, SJ.o)(JJ);
      if (ZJ) {
        if (ZJ.size > RJ) throw new SJ.d("shaderPack:loadZipTooBig", {
          megabytes: String(RJ / 1048576)
        });
        return async function(JJ) {
          return pJ((0, SJ.f)(JJ, CJ).map((ZJ => ({
            path: ZJ.path,
            read: cJ => (0, SJ.k)(JJ, ZJ, cJ)
          }))))
        }(new Uint8Array(await ZJ.arrayBuffer()))
      }
      return pJ(JJ.map((JJ => ({
        path: (0, SJ.i)(JJ),
        read: ZJ => async function(JJ, ZJ) {
          return JJ.size > ZJ ? null : new Uint8Array(await JJ.arrayBuffer())
        }(JJ, ZJ)
      }))))
    }
    async function pJ(JJ) {
      const ZJ = function(JJ) {
          const ZJ = JJ.length > 0 ? JJ[0].path.indexOf("/") : -1;
          if (-1 === ZJ) return JJ;
          const cJ = JJ[0].path.slice(0, ZJ + 1);
          if (!JJ.every((JJ => JJ.path.startsWith(cJ)))) return JJ;
          return JJ.map((JJ => ({
            ...JJ,
            path: JJ.path.slice(cJ.length)
          })))
        }(JJ.filter((JJ => !(0, SJ.e)(JJ.path)))),
        cJ = ZJ.filter((JJ => "pack.json" === JJ.path.toLowerCase()));
      if (0 === cJ.length) throw new SJ.d("shaderPack:loadNoManifest");
      if (cJ.length > 1) throw new SJ.d("shaderPack:loadDuplicateManifest");
      const eJ = cJ[0],
        sJ = await eJ.read(tJ);
      if (null === sJ) throw new SJ.d("shaderPack:loadManifestTooBig", {
        kilobytes: String(tJ / 1024)
      });
      const nJ = function(JJ) {
          let ZJ;
          try {
            ZJ = JSON.parse(JJ)
          } catch (PJ) {
            throw new SJ.d("shaderPack:loadManifestNotJson", {
              error: PJ.message
            }, {
              cause: PJ
            })
          }
          if ("object" !== typeof ZJ || null === ZJ || Array.isArray(ZJ)) throw new SJ.d("shaderPack:loadManifestNotObject");
          const {
            apiVersion: cJ,
            name: eJ,
            author: sJ,
            description: nJ,
            keepCircleShadows: WJ
          } = ZJ;
          if (void 0 === cJ) throw new SJ.d("shaderPack:loadNoApiVersion", {
            version: String(hJ.d)
          });
          if (!(0, hJ.g)(cJ)) throw new SJ.d("shaderPack:loadWrongApiVersion", {
            packVersion: JSON.stringify(cJ),
            version: String(hJ.d)
          });
          if ("string" !== typeof eJ || "" === eJ.trim()) throw new SJ.d("shaderPack:loadNoName");
          if (void 0 !== sJ && null !== sJ && "string" !== typeof sJ) throw new SJ.d("shaderPack:loadAuthorNotString");
          if (void 0 !== nJ && null !== nJ && "string" !== typeof nJ) throw new SJ.d("shaderPack:loadDescriptionNotString");
          if (void 0 !== WJ && "boolean" !== typeof WJ) throw new SJ.d("shaderPack:loadKeepCircleShadowsNotBoolean");
          return {
            apiVersion: cJ,
            name: eJ,
            author: "string" === typeof sJ ? sJ : null,
            description: "string" === typeof nJ && "" !== nJ.trim() ? nJ : null,
            keepCircleShadows: !0 === WJ
          }
        }(qJ(sJ, eJ.path)),
        WJ = ZJ.filter((JJ => JJ.path.toLowerCase().endsWith(".wgsl"))).sort(((JJ, ZJ) => (0, iJ.l)(JJ.path, ZJ.path)));
      if (0 === WJ.length) throw new SJ.d("shaderPack:loadNoWgsl");
      if (WJ.length > iJ.c) throw new SJ.d("shaderPack:loadTooManyWgsl", {
        count: String(iJ.c)
      });
      const PJ = WJ.find(((JJ, ZJ) => ZJ > 0 && JJ.path === WJ[ZJ - 1].path));
      if (PJ) throw new SJ.d("shaderPack:loadDuplicatePath", {
        path: PJ.path
      });
      const xJ = [];
      let FJ = iJ.g;
      for (const hJ of WJ) {
        const JJ = await hJ.read(FJ);
        if (null === JJ) throw new SJ.d("shaderPack:loadSourceTooBig", {
          kilobytes: String(iJ.g / 1024)
        });
        FJ -= JJ.byteLength, xJ.push({
          path: hJ.path,
          source: qJ(JJ, hJ.path)
        })
      }
      return {
        manifest: nJ,
        files: xJ
      }
    }

    function qJ(JJ, ZJ) {
      try {
        return new TextDecoder("utf-8", {
          fatal: !0
        }).decode(JJ)
      } catch (cJ) {
        throw new SJ.d("shaderPack:loadNotUtf8", {
          path: ZJ
        }, {
          cause: cJ
        })
      }
    }
    var jJ = cJ(6036),
      IJ = cJ(6048),
      wJ = cJ(1317);

    function LJ(JJ) {
      let {
        busy: ZJ,
        disabled: cJ,
        onFiles: eJ
      } = JJ;
      const {
        t: sJ
      } = (0, FJ.y)(), {
        getRootProps: iJ,
        getInputProps: hJ,
        isDragActive: SJ,
        open: RJ
      } = (0, WJ.e)({
        onDrop: eJ,
        noClick: !0,
        noKeyboard: !0,
        useFsAccessApi: !1,
        disabled: cJ
      });
      return (0, wJ.jsxs)("div", {
        ...iJ({
          className: nJ()("ShaderPackDropZone", {
            ActiveDrag: SJ,
            Disabled: cJ
          })
        }),
        children: [(0, wJ.jsx)("input", {
          ...hJ({
            webkitdirectory: "true"
          })
        }), ZJ && (0, wJ.jsx)(PJ.d, {}), !ZJ && (0, wJ.jsxs)(wJ.Fragment, {
          children: [(0, wJ.jsx)("div", {
            className: "ShaderPackDropZoneIcon",
            children: (0, wJ.jsx)(xJ.e, {
              name: "up-from-bracket"
            })
          }), (0, wJ.jsx)("div", {
            className: "ShaderPackDropZoneInstructions",
            children: sJ((0, IJ.e)() ? "shaderPack:dropHere" : "shaderPack:chooseZipInstructions")
          }), (0, wJ.jsx)(IJ.b, {
            disabled: cJ,
            openFolderPicker: RJ,
            onFiles: eJ
          })]
        })]
      })
    }

    function AJ(JJ) {
      const {
        t: ZJ
      } = (0, FJ.y)(), [cJ, sJ] = (0, eJ.useState)(!1), [nJ, WJ] = (0, eJ.useState)(null), PJ = (0, eJ.useRef)(!1);
      return {
        loading: cJ,
        error: nJ,
        setError: WJ,
        onFiles: async function(cJ) {
          if (!PJ.current) {
            PJ.current = !0, sJ(!0), WJ(null);
            try {
              await JJ(await gJ(cJ))
            } catch (eJ) {
              eJ instanceof SJ.d ? WJ((0, jJ.g)(ZJ, eJ.translationKey, eJ.params)) : (console.error("Failed to load the shader pack", eJ), WJ(ZJ("shaderPack:unexpectedError")))
            } finally {
              PJ.current = !1, sJ(!1)
            }
          }
        }
      }
    }
  },
  7726: (JJ, ZJ, cJ) => {
    cJ.r(ZJ), cJ.d(ZJ, {
      forgetShaderPackActiveHint: () => vJ,
      isOtherApiVersion: () => bJ,
      isShaderPackActive: () => IJ,
      isShaderPackChangePending: () => AJ,
      markShaderPackChangePending: () => LJ,
      pageShaderPackValidationVersion: () => EJ,
      reconcileStoredShaderPackHint: () => aJ,
      removeShaderPack: () => jJ,
      replaceShaderPack: () => gJ,
      saveShaderPack: () => tJ,
      shaderPackNeedsCheck: () => HJ,
      storedPackOutcome: () => wJ,
      storedShaderPackFiles: () => SJ,
      toStoredShaderPack: () => hJ
    });
    var eJ = cJ(6045),
      sJ = cJ(6039),
      nJ = cJ(31),
      WJ = cJ(4775),
      PJ = cJ(7729),
      xJ = cJ(7701);
    const FJ = "shaderPackChangePending";
    let iJ = null;

    function hJ(JJ, ZJ, cJ) {
      return {
        manifest: JJ.manifest,
        files: (0, eJ.r)(JJ.files),
        validation: ZJ,
        ...cJ && {
          listing: cJ
        }
      }
    }

    function SJ(JJ) {
      return Object.keys(JJ.files).map((ZJ => ({
        path: ZJ,
        source: JJ.files[ZJ]
      })))
    }
    let RJ = Promise.resolve();

    function CJ(JJ) {
      const ZJ = RJ.then(JJ);
      return RJ = ZJ.catch((() => {})), ZJ
    }

    function tJ(JJ, ZJ) {
      return CJ((() => pJ(JJ, ZJ)))
    }

    function gJ(JJ, ZJ, cJ) {
      return CJ((async () => JSON.stringify(await (0, PJ.f)()) === JSON.stringify(JJ) && (null === ZJ ? (await qJ(), !0) : pJ(ZJ, cJ))))
    }
    async function pJ(JJ, ZJ) {
      const cJ = await nJ.h.setItem(PJ.b, JJ);
      return cJ && zJ(JJ, ZJ), cJ
    }
    async function qJ() {
      await nJ.h.removeItem(PJ.b), nJ.k.removeItem(WJ.e)
    }

    function jJ() {
      return CJ(qJ)
    }

    function IJ(JJ, ZJ) {
      return "active" === wJ(JJ, ZJ).kind
    }

    function wJ(JJ, ZJ) {
      var cJ;
      return null === JJ ? {
        kind: "none",
        reason: "nothingStored"
      } : bJ(JJ) ? {
        kind: "none",
        reason: "otherApiVersion"
      } : !1 !== (null === (cJ = JJ.validation) || void 0 === cJ ? void 0 : cJ.ok) || JJ.validation.fromRecheck ? null === ZJ ? {
        kind: "none",
        reason: "noCompiler"
      } : HJ(JJ, ZJ) ? {
        kind: "blocked",
        messageKey: "shaderPack:failedUnchecked"
      } : JJ.validation.ok ? {
        kind: "active"
      } : {
        kind: "blocked",
        messageKey: "shaderPack:failedValidation"
      } : {
        kind: "none",
        reason: "failedWhenLoaded"
      }
    }

    function LJ() {
      nJ.m.setItem(FJ, performance.timeOrigin)
    }

    function AJ() {
      return nJ.m.getItem(FJ) === performance.timeOrigin
    }

    function bJ(JJ) {
      return !(0, sJ.g)(JJ.manifest.apiVersion)
    }

    function EJ(JJ) {
      return iJ ??= JJ.Lk((0, xJ.shaderPackTextures)()), iJ
    }

    function HJ(JJ, ZJ) {
      var cJ;
      return (null === (cJ = JJ.validation) || void 0 === cJ ? void 0 : cJ.headerVersion) !== EJ(ZJ)
    }

    function aJ(JJ) {
      return CJ((async () => {
        zJ(await (0, PJ.f)(!0), JJ)
      }))
    }

    function vJ() {
      return CJ((async () => {
        nJ.k.removeItem(WJ.e)
      }))
    }

    function zJ(JJ, ZJ) {
      IJ(JJ, ZJ) ? nJ.k.setItem(WJ.e, !0) : nJ.k.removeItem(WJ.e)
    }
  },
  7701: (JJ, ZJ, cJ) => {
    cJ.r(ZJ), cJ.d(ZJ, {
      loadShaderPackTextures: () => WJ,
      shaderPackTextures: () => PJ
    });
    var eJ = cJ(6045);
    let sJ = null,
      nJ = null;

    function WJ() {
      return nJ ??= Promise.all([cJ.e(85), cJ.e(126)]).then((() => cJ(42471))).then((JJ => {
        let {
          FORMER_BLOCK_IMAGE_NAMES: ZJ,
          textureNameToIndex: cJ,
          textureAnimationData: nJ
        } = JJ;
        return sJ ??= (0, eJ.k)(cJ, nJ, ZJ), sJ
      })), nJ
    }

    function PJ() {
      if (null === sJ) throw new Error("Shader pack textures read before loadShaderPackTextures");
      return sJ
    }
  },
  7717: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      c: () => xJ,
      g: () => PJ
    });
    var eJ = cJ(7726),
      sJ = cJ(7701),
      nJ = cJ(101);
    const WJ = 100;
    async function PJ(JJ, ZJ) {
      var cJ;
      let eJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null !== (cJ = navigator.gpu) && void 0 !== cJ ? cJ : null;
      const WJ = JJ.KJJ(ZJ, (0, sJ.shaderPackTextures)());
      if (WJ.errors.length > 0) return FJ(JJ, WJ.errors, WJ.offInStrict);
      const PJ = await async function(JJ) {
        if (!JJ) return null;
        try {
          const ZJ = await (0, nJ.u)(JJ);
          return ZJ ? await ZJ.requestDevice() : null
        } catch (ZJ) {
          return console.error("Couldn't get a WebGPU device to validate the shader pack.", ZJ), null
        }
      }(eJ);
      if (!PJ) return null;
      let xJ = !1;
      PJ.lost.then((() => {
        xJ = !0
      }));
      try {
        const ZJ = await Promise.all(WJ.validationModules.map((ZJ => async function(JJ, ZJ, cJ) {
          ZJ.pushErrorScope("validation");
          const eJ = ZJ.createShaderModule({
              code: cJ.code
            }),
            sJ = ZJ.popErrorScope(),
            {
              messages: nJ
            } = await eJ.getCompilationInfo(),
            WJ = nJ.filter((JJ => "error" === JJ.type)).map((ZJ => JJ.mapValidationMessage(cJ, ZJ))),
            PJ = await sJ;
          PJ && 0 === WJ.length && WJ.push({
            file: null,
            line: 0,
            message: PJ.message,
            variants: [cJ.key]
          });
          return WJ
        }(JJ, PJ, ZJ))));
        return xJ ? null : FJ(JJ, JJ.HeJ(ZJ.flat()), WJ.offInStrict)
      } catch (iJ) {
        return console.error("Couldn't validate the shader pack on WebGPU.", iJ), null
      } finally {
        PJ.destroy()
      }
    }
    async function xJ(JJ, ZJ) {
      var cJ;
      if (!(0, eJ.shaderPackNeedsCheck)(JJ, ZJ) || (0, eJ.isOtherApiVersion)(JJ)) return JJ;
      const sJ = await PJ(ZJ, (0, eJ.storedShaderPackFiles)(JJ));
      if (!sJ) return JJ;
      const nJ = !1 === (null === (cJ = JJ.validation) || void 0 === cJ ? void 0 : cJ.ok) && !JJ.validation.fromRecheck,
        WJ = {
          ...JJ,
          validation: nJ ? sJ : {
            ...sJ,
            fromRecheck: !0
          }
        };
      return await (0, eJ.replaceShaderPack)(JJ, WJ, ZJ) || console.warn("Didn't save the shader pack's validation result: the stored pack changed or couldn't be written"), WJ
    }

    function FJ(JJ, ZJ, cJ) {
      return {
        headerVersion: (0, eJ.pageShaderPackValidationVersion)(JJ),
        ok: 0 === ZJ.length,
        errors: ZJ.slice(0, WJ),
        moreErrors: Math.max(0, ZJ.length - WJ),
        offInStrict: cJ
      }
    }
  }
};
Object.freeze(modules);
for (const JJ in modules) Object.freeze(modules[JJ]);