export const id = 156;
export const ids = [156, 159, 160];
export const modules = {
  7571: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => AX
    });
    var fX = CX(5915),
      aX = CX(1373);
    const nX = {
      strict: "shaderPack:variantStrict",
      nonStrict: "shaderPack:variantNonStrict",
      terrain: "shaderPack:variantTerrain",
      liquid: "shaderPack:variantLiquid",
      model: "shaderPack:variantModel"
    };

    function AX(XX) {
      let {
        diagnostics: RX,
        more: CX = 0,
        t: AX
      } = XX;
      return (0, aX.jsxs)("ul", {
        className: "ShaderPackDiagnostics",
        children: [RX.map(((XX, RX) => {
          const CX = (0, fX.f)(XX),
            oX = function(XX, RX) {
              const CX = (0, fX.b)(null !== XX && void 0 !== XX ? XX : []);
              if (0 === CX.length) return null;
              return CX.map((XX => XX.map((XX => RX(nX[XX]))).join(", "))).join("; ")
            }(XX.variants, AX);
          return (0, aX.jsxs)("li", {
            children: [CX && (0, aX.jsx)("span", {
              className: "ShaderPackDiagnosticLocation",
              children: CX
            }), XX.message, oX && (0, aX.jsx)("span", {
              className: "ShaderPackDiagnosticVariants",
              children: AX("shaderPack:onlyIn", {
                variants: oX
              })
            })]
          }, RX)
        })), CX > 0 && (0, aX.jsx)("li", {
          children: AX("shaderPack:moreErrors", {
            count: String(CX)
          })
        })]
      })
    }
  },
  7580: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => SX,
      g: () => zX
    });
    var fX = CX(58),
      aX = CX(1189),
      nX = CX.n(aX),
      AX = CX(5821),
      oX = CX(1479),
      iX = CX(1482),
      LX = CX(1275),
      cX = CX(5929),
      dX = CX(5922),
      hX = CX(4399);
    const PX = 33554432,
      GX = 1024,
      NX = 65536;
    async function eX(XX) {
      const RX = (0, hX.p)(XX);
      if (RX) {
        if (RX.size > PX) throw new hX.c("shaderPack:loadZipTooBig", {
          megabytes: String(PX / 1048576)
        });
        return async function(XX) {
          return bX((0, hX.j)(XX, GX).map((RX => ({
            path: RX.path,
            read: CX => (0, hX.l)(XX, RX, CX)
          }))))
        }(new Uint8Array(await RX.arrayBuffer()))
      }
      return bX(XX.map((XX => ({
        path: (0, hX.k)(XX),
        read: RX => async function(XX, RX) {
          return XX.size > RX ? null : new Uint8Array(await XX.arrayBuffer())
        }(XX, RX)
      }))))
    }
    async function bX(XX) {
      const RX = function(XX) {
          const RX = XX.length > 0 ? XX[0].path.indexOf("/") : -1;
          if (-1 === RX) return XX;
          const CX = XX[0].path.slice(0, RX + 1);
          if (!XX.every((XX => XX.path.startsWith(CX)))) return XX;
          return XX.map((XX => ({
            ...XX,
            path: XX.path.slice(CX.length)
          })))
        }(XX.filter((XX => !(0, hX.g)(XX.path)))),
        CX = RX.filter((XX => "pack.json" === XX.path.toLowerCase()));
      if (0 === CX.length) throw new hX.c("shaderPack:loadNoManifest");
      if (CX.length > 1) throw new hX.c("shaderPack:loadDuplicateManifest");
      const fX = CX[0],
        aX = await fX.read(NX);
      if (null === aX) throw new hX.c("shaderPack:loadManifestTooBig", {
        kilobytes: String(NX / 1024)
      });
      const nX = function(XX) {
          let RX;
          try {
            RX = JSON.parse(XX)
          } catch (oX) {
            throw new hX.c("shaderPack:loadManifestNotJson", {
              error: oX.message
            }, {
              cause: oX
            })
          }
          if ("object" !== typeof RX || null === RX || Array.isArray(RX)) throw new hX.c("shaderPack:loadManifestNotObject");
          const {
            apiVersion: CX,
            name: fX,
            author: aX,
            description: nX,
            keepCircleShadows: AX
          } = RX;
          if (void 0 === CX) throw new hX.c("shaderPack:loadNoApiVersion", {
            version: String(dX.b)
          });
          if (!(0, dX.e)(CX)) throw new hX.c("shaderPack:loadWrongApiVersion", {
            packVersion: JSON.stringify(CX),
            version: String(dX.b)
          });
          if ("string" !== typeof fX || "" === fX.trim()) throw new hX.c("shaderPack:loadNoName");
          if (void 0 !== aX && null !== aX && "string" !== typeof aX) throw new hX.c("shaderPack:loadAuthorNotString");
          if (void 0 !== nX && null !== nX && "string" !== typeof nX) throw new hX.c("shaderPack:loadDescriptionNotString");
          if (void 0 !== AX && "boolean" !== typeof AX) throw new hX.c("shaderPack:loadKeepCircleShadowsNotBoolean");
          return {
            apiVersion: CX,
            name: fX,
            author: "string" === typeof aX ? aX : null,
            description: "string" === typeof nX && "" !== nX.trim() ? nX : null,
            keepCircleShadows: !0 === AX
          }
        }(QX(aX, fX.path)),
        AX = RX.filter((XX => XX.path.toLowerCase().endsWith(".wgsl"))).sort(((XX, RX) => (0, cX.j)(XX.path, RX.path)));
      if (0 === AX.length) throw new hX.c("shaderPack:loadNoWgsl");
      if (AX.length > cX.d) throw new hX.c("shaderPack:loadTooManyWgsl", {
        count: String(cX.d)
      });
      const oX = AX.find(((XX, RX) => RX > 0 && XX.path === AX[RX - 1].path));
      if (oX) throw new hX.c("shaderPack:loadDuplicatePath", {
        path: oX.path
      });
      const iX = [];
      let LX = cX.e;
      for (const dX of AX) {
        const XX = await dX.read(LX);
        if (null === XX) throw new hX.c("shaderPack:loadSourceTooBig", {
          kilobytes: String(cX.e / 1024)
        });
        LX -= XX.byteLength, iX.push({
          path: dX.path,
          source: QX(XX, dX.path)
        })
      }
      return {
        manifest: nX,
        files: iX
      }
    }

    function QX(XX, RX) {
      try {
        return new TextDecoder("utf-8", {
          fatal: !0
        }).decode(XX)
      } catch (CX) {
        throw new hX.c("shaderPack:loadNotUtf8", {
          path: RX
        }, {
          cause: CX
        })
      }
    }
    var TX = CX(5915),
      uX = CX(5935),
      jX = CX(1373);

    function SX(XX) {
      let {
        busy: RX,
        disabled: CX,
        onFiles: fX
      } = XX;
      const {
        t: aX
      } = (0, LX.E)(), {
        getRootProps: cX,
        getInputProps: dX,
        isDragActive: hX,
        open: PX
      } = (0, AX.b)({
        onDrop: fX,
        noClick: !0,
        noKeyboard: !0,
        useFsAccessApi: !1,
        disabled: CX
      });
      return (0, jX.jsxs)("div", {
        ...cX({
          className: nX()("ShaderPackDropZone", {
            ActiveDrag: hX,
            Disabled: CX
          })
        }),
        children: [(0, jX.jsx)("input", {
          ...dX({
            webkitdirectory: "true"
          })
        }), RX && (0, jX.jsx)(oX.c, {}), !RX && (0, jX.jsxs)(jX.Fragment, {
          children: [(0, jX.jsx)("div", {
            className: "ShaderPackDropZoneIcon",
            children: (0, jX.jsx)(iX.c, {
              name: "up-from-bracket"
            })
          }), (0, jX.jsx)("div", {
            className: "ShaderPackDropZoneInstructions",
            children: aX((0, uX.i)() ? "shaderPack:dropHere" : "shaderPack:chooseZipInstructions")
          }), (0, jX.jsx)(uX.e, {
            disabled: CX,
            openFolderPicker: PX,
            onFiles: fX
          })]
        })]
      })
    }

    function zX(XX) {
      const {
        t: RX
      } = (0, LX.E)(), [CX, aX] = (0, fX.useState)(!1), [nX, AX] = (0, fX.useState)(null), oX = (0, fX.useRef)(!1);
      return {
        loading: CX,
        error: nX,
        setError: AX,
        onFiles: async function(CX) {
          if (!oX.current) {
            oX.current = !0, aX(!0), AX(null);
            try {
              await XX(await eX(CX))
            } catch (fX) {
              fX instanceof hX.c ? AX((0, TX.g)(RX, fX.translationKey, fX.params)) : (console.error("Failed to load the shader pack", fX), AX(RX("shaderPack:unexpectedError")))
            } finally {
              oX.current = !1, aX(!1)
            }
          }
        }
      }
    }
  },
  7633: (XX, RX, CX) => {
    CX.r(RX), CX.d(RX, {
      forgetShaderPackActiveHint: () => BX,
      isOtherApiVersion: () => WX,
      isShaderPackActive: () => uX,
      isShaderPackChangePending: () => zX,
      markShaderPackChangePending: () => SX,
      pageShaderPackValidationVersion: () => ZX,
      reconcileStoredShaderPackHint: () => pX,
      removeShaderPack: () => TX,
      replaceShaderPack: () => eX,
      saveShaderPack: () => NX,
      shaderPackNeedsCheck: () => JX,
      storedPackOutcome: () => jX,
      storedShaderPackFiles: () => hX,
      toStoredShaderPack: () => dX
    });
    var fX = CX(5929),
      aX = CX(5922),
      nX = CX(34),
      AX = CX(4694),
      oX = CX(7642),
      iX = CX(7604);
    const LX = "shaderPackChangePending";
    let cX = null;

    function dX(XX, RX, CX) {
      return {
        manifest: XX.manifest,
        files: (0, fX.y)(XX.files),
        validation: RX,
        ...CX && {
          listing: CX
        }
      }
    }

    function hX(XX) {
      return Object.keys(XX.files).map((RX => ({
        path: RX,
        source: XX.files[RX]
      })))
    }
    let PX = Promise.resolve();

    function GX(XX) {
      const RX = PX.then(XX);
      return PX = RX.catch((() => {})), RX
    }

    function NX(XX, RX) {
      return GX((() => bX(XX, RX)))
    }

    function eX(XX, RX, CX) {
      return GX((async () => JSON.stringify(await (0, oX.f)()) === JSON.stringify(XX) && (null === RX ? (await QX(), !0) : bX(RX, CX))))
    }
    async function bX(XX, RX) {
      const CX = await nX.g.setItem(oX.b, XX);
      return CX && VX(XX, RX), CX
    }
    async function QX() {
      await nX.g.removeItem(oX.b), nX.k.removeItem(AX.e)
    }

    function TX() {
      return GX(QX)
    }

    function uX(XX, RX) {
      return "active" === jX(XX, RX).kind
    }

    function jX(XX, RX) {
      var CX;
      return null === XX ? {
        kind: "none",
        reason: "nothingStored"
      } : WX(XX) ? {
        kind: "none",
        reason: "otherApiVersion"
      } : !1 !== (null === (CX = XX.validation) || void 0 === CX ? void 0 : CX.ok) || XX.validation.fromRecheck ? null === RX ? {
        kind: "none",
        reason: "noCompiler"
      } : JX(XX, RX) ? {
        kind: "blocked",
        messageKey: "shaderPack:failedUnchecked"
      } : XX.validation.ok ? {
        kind: "active"
      } : {
        kind: "blocked",
        messageKey: "shaderPack:failedValidation"
      } : {
        kind: "none",
        reason: "failedWhenLoaded"
      }
    }

    function SX() {
      nX.m.setItem(LX, performance.timeOrigin)
    }

    function zX() {
      return nX.m.getItem(LX) === performance.timeOrigin
    }

    function WX(XX) {
      return !(0, aX.e)(XX.manifest.apiVersion)
    }

    function ZX(XX) {
      return cX ??= XX.jF((0, iX.shaderPackTextures)()), cX
    }

    function JX(XX, RX) {
      var CX;
      return (null === (CX = XX.validation) || void 0 === CX ? void 0 : CX.headerVersion) !== ZX(RX)
    }

    function pX(XX) {
      return GX((async () => {
        VX(await (0, oX.f)(!0), XX)
      }))
    }

    function BX() {
      return GX((async () => {
        nX.k.removeItem(AX.e)
      }))
    }

    function VX(XX, RX) {
      uX(XX, RX) ? nX.k.setItem(AX.e, !0) : nX.k.removeItem(AX.e)
    }
  },
  7604: (XX, RX, CX) => {
    CX.r(RX), CX.d(RX, {
      loadShaderPackTextures: () => AX,
      shaderPackTextures: () => oX
    });
    var fX = CX(5929);
    let aX = null,
      nX = null;

    function AX() {
      return nX ??= Promise.all([CX.e(85), CX.e(126)]).then((() => CX(42469))).then((XX => {
        let {
          FORMER_BLOCK_IMAGE_NAMES: RX,
          textureNameToIndex: CX,
          textureAnimationData: nX
        } = XX;
        return aX ??= (0, fX.i)(CX, nX, RX), aX
      })), nX
    }

    function oX() {
      if (null === aX) throw new Error("Shader pack textures read before loadShaderPackTextures");
      return aX
    }
  },
  7625: (XX, RX, CX) => {
    CX.d(RX, {
      d: () => iX,
      f: () => oX
    });
    var fX = CX(7633),
      aX = CX(7604),
      nX = CX(127);
    const AX = 100;
    async function oX(XX, RX) {
      var CX;
      let fX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null !== (CX = navigator.gpu) && void 0 !== CX ? CX : null;
      const AX = XX.bXX(RX, (0, aX.shaderPackTextures)());
      if (AX.errors.length > 0) return LX(XX, AX.errors, AX.offInStrict);
      const oX = await async function(XX) {
        if (!XX) return null;
        try {
          const RX = await (0, nX.w)(XX);
          return RX ? await RX.requestDevice() : null
        } catch (RX) {
          return console.error("Couldn't get a WebGPU device to validate the shader pack.", RX), null
        }
      }(fX);
      if (!oX) return null;
      let iX = !1;
      oX.lost.then((() => {
        iX = !0
      }));
      try {
        const RX = await Promise.all(AX.validationModules.map((RX => async function(XX, RX, CX) {
          RX.pushErrorScope("validation");
          const fX = RX.createShaderModule({
              code: CX.code
            }),
            aX = RX.popErrorScope(),
            {
              messages: nX
            } = await fX.getCompilationInfo(),
            AX = nX.filter((XX => "error" === XX.type)).map((RX => XX.mapValidationMessage(CX, RX))),
            oX = await aX;
          oX && 0 === AX.length && AX.push({
            file: null,
            line: 0,
            message: oX.message,
            variants: [CX.key]
          });
          return AX
        }(XX, oX, RX))));
        return iX ? null : LX(XX, XX.ofX(RX.flat()), AX.offInStrict)
      } catch (cX) {
        return console.error("Couldn't validate the shader pack on WebGPU.", cX), null
      } finally {
        oX.destroy()
      }
    }
    async function iX(XX, RX) {
      var CX;
      if (!(0, fX.shaderPackNeedsCheck)(XX, RX) || (0, fX.isOtherApiVersion)(XX)) return XX;
      const aX = await oX(RX, (0, fX.storedShaderPackFiles)(XX));
      if (!aX) return XX;
      const nX = !1 === (null === (CX = XX.validation) || void 0 === CX ? void 0 : CX.ok) && !XX.validation.fromRecheck,
        AX = {
          ...XX,
          validation: nX ? aX : {
            ...aX,
            fromRecheck: !0
          }
        };
      return await (0, fX.replaceShaderPack)(XX, AX, RX) || console.warn("Didn't save the shader pack's validation result: the stored pack changed or couldn't be written"), AX
    }

    function LX(XX, RX, CX) {
      return {
        headerVersion: (0, fX.pageShaderPackValidationVersion)(XX),
        ok: 0 === RX.length,
        errors: RX.slice(0, AX),
        moreErrors: Math.max(0, RX.length - AX),
        offInStrict: CX
      }
    }
  }
};
Object.freeze(modules);
for (const XX in modules) Object.freeze(modules[XX]);