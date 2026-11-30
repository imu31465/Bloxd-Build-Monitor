export const id = 152;
export const ids = [152, 155, 156];
export const modules = {
  7841: (CC, DC, lC) => {
    lC.d(DC, {
      e: () => AC
    });
    var oC = lC(6189),
      aC = lC(1431);
    const PC = {
      strict: "shaderPack:variantStrict",
      nonStrict: "shaderPack:variantNonStrict",
      terrain: "shaderPack:variantTerrain",
      liquid: "shaderPack:variantLiquid",
      model: "shaderPack:variantModel"
    };

    function AC(CC) {
      let {
        diagnostics: DC,
        more: lC = 0,
        t: AC
      } = CC;
      return (0, aC.jsxs)("ul", {
        className: "ShaderPackDiagnostics",
        children: [DC.map(((CC, DC) => {
          const lC = (0, oC.h)(CC),
            KC = function(CC, DC) {
              const lC = (0, oC.d)(null !== CC && void 0 !== CC ? CC : []);
              if (0 === lC.length) return null;
              return lC.map((CC => CC.map((CC => DC(PC[CC]))).join(", "))).join("; ")
            }(CC.variants, AC);
          return (0, aC.jsxs)("li", {
            children: [lC && (0, aC.jsx)("span", {
              className: "ShaderPackDiagnosticLocation",
              children: lC
            }), CC.message, KC && (0, aC.jsx)("span", {
              className: "ShaderPackDiagnosticVariants",
              children: AC("shaderPack:onlyIn", {
                variants: KC
              })
            })]
          }, DC)
        })), lC > 0 && (0, aC.jsx)("li", {
          children: AC("shaderPack:moreErrors", {
            count: String(lC)
          })
        })]
      })
    }
  },
  7849: (CC, DC, lC) => {
    lC.d(DC, {
      b: () => nC,
      f: () => wC
    });
    var oC = lC(81),
      aC = lC(1214),
      PC = lC.n(aC),
      AC = lC(6126),
      KC = lC(1572),
      LC = lC(1581),
      vC = lC(1312),
      bC = lC(6206),
      cC = lC(6198),
      hC = lC(4609);
    const kC = 33554432,
      QC = 1024,
      rC = 65536;
    async function yC(CC) {
      const DC = (0, hC.r)(CC);
      if (DC) {
        if (DC.size > kC) throw new hC.c("shaderPack:loadZipTooBig", {
          megabytes: String(kC / 1048576)
        });
        return async function(CC) {
          return iC((0, hC.g)(CC, QC).map((DC => ({
            path: DC.path,
            read: lC => (0, hC.o)(CC, DC, lC)
          }))))
        }(new Uint8Array(await DC.arrayBuffer()))
      }
      return iC(CC.map((CC => ({
        path: (0, hC.k)(CC),
        read: DC => async function(CC, DC) {
          return CC.size > DC ? null : new Uint8Array(await CC.arrayBuffer())
        }(CC, DC)
      }))))
    }
    async function iC(CC) {
      const DC = function(CC) {
          const DC = CC.length > 0 ? CC[0].path.indexOf("/") : -1;
          if (-1 === DC) return CC;
          const lC = CC[0].path.slice(0, DC + 1);
          if (!CC.every((CC => CC.path.startsWith(lC)))) return CC;
          return CC.map((CC => ({
            ...CC,
            path: CC.path.slice(lC.length)
          })))
        }(CC.filter((CC => !(0, hC.f)(CC.path)))),
        lC = DC.filter((CC => "pack.json" === CC.path.toLowerCase()));
      if (0 === lC.length) throw new hC.c("shaderPack:loadNoManifest");
      if (lC.length > 1) throw new hC.c("shaderPack:loadDuplicateManifest");
      const oC = lC[0],
        aC = await oC.read(rC);
      if (null === aC) throw new hC.c("shaderPack:loadManifestTooBig", {
        kilobytes: String(rC / 1024)
      });
      const PC = function(CC) {
          let DC;
          try {
            DC = JSON.parse(CC)
          } catch (KC) {
            throw new hC.c("shaderPack:loadManifestNotJson", {
              error: KC.message
            }, {
              cause: KC
            })
          }
          if ("object" !== typeof DC || null === DC || Array.isArray(DC)) throw new hC.c("shaderPack:loadManifestNotObject");
          const {
            apiVersion: lC,
            name: oC,
            author: aC,
            description: PC,
            keepCircleShadows: AC
          } = DC;
          if (void 0 === lC) throw new hC.c("shaderPack:loadNoApiVersion", {
            version: String(cC.d)
          });
          if (!(0, cC.i)(lC)) throw new hC.c("shaderPack:loadWrongApiVersion", {
            packVersion: JSON.stringify(lC),
            version: String(cC.d)
          });
          if ("string" !== typeof oC || "" === oC.trim()) throw new hC.c("shaderPack:loadNoName");
          if (void 0 !== aC && null !== aC && "string" !== typeof aC) throw new hC.c("shaderPack:loadAuthorNotString");
          if (void 0 !== PC && null !== PC && "string" !== typeof PC) throw new hC.c("shaderPack:loadDescriptionNotString");
          if (void 0 !== AC && "boolean" !== typeof AC) throw new hC.c("shaderPack:loadKeepCircleShadowsNotBoolean");
          return {
            apiVersion: lC,
            name: oC,
            author: "string" === typeof aC ? aC : null,
            description: "string" === typeof PC && "" !== PC.trim() ? PC : null,
            keepCircleShadows: !0 === AC
          }
        }(XC(aC, oC.path)),
        AC = DC.filter((CC => CC.path.toLowerCase().endsWith(".wgsl"))).sort(((CC, DC) => (0, bC.q)(CC.path, DC.path)));
      if (0 === AC.length) throw new hC.c("shaderPack:loadNoWgsl");
      if (AC.length > bC.e) throw new hC.c("shaderPack:loadTooManyWgsl", {
        count: String(bC.e)
      });
      const KC = AC.find(((CC, DC) => DC > 0 && CC.path === AC[DC - 1].path));
      if (KC) throw new hC.c("shaderPack:loadDuplicatePath", {
        path: KC.path
      });
      const LC = [];
      let vC = bC.i;
      for (const cC of AC) {
        const CC = await cC.read(vC);
        if (null === CC) throw new hC.c("shaderPack:loadSourceTooBig", {
          kilobytes: String(bC.i / 1024)
        });
        vC -= CC.byteLength, LC.push({
          path: cC.path,
          source: XC(CC, cC.path)
        })
      }
      return {
        manifest: PC,
        files: LC
      }
    }

    function XC(CC, DC) {
      try {
        return new TextDecoder("utf-8", {
          fatal: !0
        }).decode(CC)
      } catch (lC) {
        throw new hC.c("shaderPack:loadNotUtf8", {
          path: DC
        }, {
          cause: lC
        })
      }
    }
    var RC = lC(6189),
      EC = lC(6214),
      xC = lC(1431);

    function nC(CC) {
      let {
        busy: DC,
        disabled: lC,
        onFiles: oC
      } = CC;
      const {
        t: aC
      } = (0, vC.E)(), {
        getRootProps: bC,
        getInputProps: cC,
        isDragActive: hC,
        open: kC
      } = (0, AC.d)({
        onDrop: oC,
        noClick: !0,
        noKeyboard: !0,
        useFsAccessApi: !1,
        disabled: lC
      });
      return (0, xC.jsxs)("div", {
        ...bC({
          className: PC()("ShaderPackDropZone", {
            ActiveDrag: hC,
            Disabled: lC
          })
        }),
        children: [(0, xC.jsx)("input", {
          ...cC({
            webkitdirectory: "true"
          })
        }), DC && (0, xC.jsx)(KC.e, {}), !DC && (0, xC.jsxs)(xC.Fragment, {
          children: [(0, xC.jsx)("div", {
            className: "ShaderPackDropZoneIcon",
            children: (0, xC.jsx)(LC.b, {
              name: "up-from-bracket"
            })
          }), (0, xC.jsx)("div", {
            className: "ShaderPackDropZoneInstructions",
            children: aC((0, EC.i)() ? "shaderPack:dropHere" : "shaderPack:chooseZipInstructions")
          }), (0, xC.jsx)(EC.e, {
            disabled: lC,
            openFolderPicker: kC,
            onFiles: oC
          })]
        })]
      })
    }

    function wC(CC) {
      const {
        t: DC
      } = (0, vC.E)(), [lC, aC] = (0, oC.useState)(!1), [PC, AC] = (0, oC.useState)(null), KC = (0, oC.useRef)(!1);
      return {
        loading: lC,
        error: PC,
        setError: AC,
        onFiles: async function(lC) {
          if (!KC.current) {
            KC.current = !0, aC(!0), AC(null);
            try {
              await CC(await yC(lC))
            } catch (oC) {
              oC instanceof hC.c ? AC((0, RC.k)(DC, oC.translationKey, oC.params)) : (console.error("Failed to load the shader pack", oC), AC(DC("shaderPack:unexpectedError")))
            } finally {
              KC.current = !1, aC(!1)
            }
          }
        }
      }
    }
  },
  7886: (CC, DC, lC) => {
    lC.r(DC), lC.d(DC, {
      forgetShaderPackActiveHint: () => sC,
      isOtherApiVersion: () => uC,
      isShaderPackActive: () => EC,
      isShaderPackChangePending: () => wC,
      markShaderPackChangePending: () => nC,
      pageShaderPackValidationVersion: () => jC,
      reconcileStoredShaderPackHint: () => BC,
      removeShaderPack: () => RC,
      replaceShaderPack: () => yC,
      saveShaderPack: () => rC,
      shaderPackNeedsCheck: () => SC,
      storedPackOutcome: () => xC,
      storedShaderPackFiles: () => hC,
      toStoredShaderPack: () => cC
    });
    var oC = lC(6206),
      aC = lC(6198),
      PC = lC(46),
      AC = lC(4965),
      KC = lC(7893),
      LC = lC(7869);
    const vC = "shaderPackChangePending";
    let bC = null;

    function cC(CC, DC, lC) {
      return {
        manifest: CC.manifest,
        files: (0, oC.A)(CC.files),
        validation: DC,
        ...lC && {
          listing: lC
        }
      }
    }

    function hC(CC) {
      return Object.keys(CC.files).map((DC => ({
        path: DC,
        source: CC.files[DC]
      })))
    }
    let kC = Promise.resolve();

    function QC(CC) {
      const DC = kC.then(CC);
      return kC = DC.catch((() => {})), DC
    }

    function rC(CC, DC) {
      return QC((() => iC(CC, DC)))
    }

    function yC(CC, DC, lC) {
      return QC((async () => JSON.stringify(await (0, KC.h)()) === JSON.stringify(CC) && (null === DC ? (await XC(), !0) : iC(DC, lC))))
    }
    async function iC(CC, DC) {
      const lC = await PC.h.setItem(KC.d, CC);
      return lC && ZC(CC, DC), lC
    }
    async function XC() {
      await PC.h.removeItem(KC.d), PC.i.removeItem(AC.e)
    }

    function RC() {
      return QC(XC)
    }

    function EC(CC, DC) {
      return "active" === xC(CC, DC).kind
    }

    function xC(CC, DC) {
      var lC;
      return null === CC ? {
        kind: "none",
        reason: "nothingStored"
      } : uC(CC) ? {
        kind: "none",
        reason: "otherApiVersion"
      } : !1 !== (null === (lC = CC.validation) || void 0 === lC ? void 0 : lC.ok) || CC.validation.fromRecheck ? null === DC ? {
        kind: "none",
        reason: "noCompiler"
      } : SC(CC, DC) ? {
        kind: "blocked",
        messageKey: "shaderPack:failedUnchecked"
      } : CC.validation.ok ? {
        kind: "active"
      } : {
        kind: "blocked",
        messageKey: "shaderPack:failedValidation"
      } : {
        kind: "none",
        reason: "failedWhenLoaded"
      }
    }

    function nC() {
      PC.m.setItem(vC, performance.timeOrigin)
    }

    function wC() {
      return PC.m.getItem(vC) === performance.timeOrigin
    }

    function uC(CC) {
      return !(0, aC.i)(CC.manifest.apiVersion)
    }

    function jC(CC) {
      return bC ??= CC.tV((0, LC.shaderPackTextures)()), bC
    }

    function SC(CC, DC) {
      var lC;
      return (null === (lC = CC.validation) || void 0 === lC ? void 0 : lC.headerVersion) !== jC(DC)
    }

    function BC(CC) {
      return QC((async () => {
        ZC(await (0, KC.h)(!0), CC)
      }))
    }

    function sC() {
      return QC((async () => {
        PC.i.removeItem(AC.e)
      }))
    }

    function ZC(CC, DC) {
      EC(CC, DC) ? PC.i.setItem(AC.e, !0) : PC.i.removeItem(AC.e)
    }
  },
  7869: (CC, DC, lC) => {
    lC.r(DC), lC.d(DC, {
      loadShaderPackTextures: () => AC,
      shaderPackTextures: () => KC
    });
    var oC = lC(6206);
    let aC = null,
      PC = null;

    function AC() {
      return PC ??= Promise.all([lC.e(86), lC.e(215)]).then((() => lC(43023))).then((CC => {
        let {
          FORMER_BLOCK_IMAGE_NAMES: DC,
          textureNameToIndex: lC,
          textureAnimationData: PC
        } = CC;
        return aC ??= (0, oC.m)(lC, PC, DC), aC
      })), PC
    }

    function KC() {
      if (null === aC) throw new Error("Shader pack textures read before loadShaderPackTextures");
      return aC
    }
  },
  7882: (CC, DC, lC) => {
    lC.d(DC, {
      e: () => LC,
      i: () => KC
    });
    var oC = lC(7886),
      aC = lC(7869),
      PC = lC(143);
    const AC = 100;
    async function KC(CC, DC) {
      var lC;
      let oC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null !== (lC = navigator.gpu) && void 0 !== lC ? lC : null;
      const AC = CC.FDC(DC, (0, aC.shaderPackTextures)());
      if (AC.errors.length > 0) return vC(CC, AC.errors, AC.offInStrict);
      const KC = await async function(CC) {
        if (!CC) return null;
        try {
          const DC = await (0, PC.z)(CC);
          return DC ? await DC.requestDevice() : null
        } catch (DC) {
          return console.error("Couldn't get a WebGPU device to validate the shader pack.", DC), null
        }
      }(oC);
      if (!KC) return null;
      let LC = !1;
      KC.lost.then((() => {
        LC = !0
      }));
      try {
        const DC = await Promise.all(AC.validationModules.map((DC => async function(CC, DC, lC) {
          DC.pushErrorScope("validation");
          const oC = DC.createShaderModule({
              code: lC.code
            }),
            aC = DC.popErrorScope(),
            {
              messages: PC
            } = await oC.getCompilationInfo(),
            AC = PC.filter((CC => "error" === CC.type)).map((DC => CC.mapValidationMessage(lC, DC))),
            KC = await aC;
          KC && 0 === AC.length && AC.push({
            file: null,
            line: 0,
            message: KC.message,
            variants: [lC.key]
          });
          return AC
        }(CC, KC, DC))));
        return LC ? null : vC(CC, CC.BaC(DC.flat()), AC.offInStrict)
      } catch (bC) {
        return console.error("Couldn't validate the shader pack on WebGPU.", bC), null
      } finally {
        KC.destroy()
      }
    }
    async function LC(CC, DC) {
      var lC;
      if (!(0, oC.shaderPackNeedsCheck)(CC, DC) || (0, oC.isOtherApiVersion)(CC)) return CC;
      const aC = await KC(DC, (0, oC.storedShaderPackFiles)(CC));
      if (!aC) return CC;
      const PC = !1 === (null === (lC = CC.validation) || void 0 === lC ? void 0 : lC.ok) && !CC.validation.fromRecheck,
        AC = {
          ...CC,
          validation: PC ? aC : {
            ...aC,
            fromRecheck: !0
          }
        };
      return await (0, oC.replaceShaderPack)(CC, AC, DC) || console.warn("Didn't save the shader pack's validation result: the stored pack changed or couldn't be written"), AC
    }

    function vC(CC, DC, lC) {
      return {
        headerVersion: (0, oC.pageShaderPackValidationVersion)(CC),
        ok: 0 === DC.length,
        errors: DC.slice(0, AC),
        moreErrors: Math.max(0, DC.length - AC),
        offInStrict: lC
      }
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);