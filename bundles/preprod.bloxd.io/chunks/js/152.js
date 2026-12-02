export const id = 152;
export const ids = [152, 160];
export const modules = {
  8082: (VV, XV, PV) => {
    PV.d(XV, {
      e: () => IV
    });
    var tV = PV(6476),
      pV = PV(1452);
    const fV = {
      strict: "shaderPack:variantStrict",
      nonStrict: "shaderPack:variantNonStrict",
      terrain: "shaderPack:variantTerrain",
      liquid: "shaderPack:variantLiquid",
      model: "shaderPack:variantModel",
      sky: "shaderPack:variantSky"
    };

    function IV(VV) {
      let {
        diagnostics: XV,
        more: PV = 0,
        t: IV
      } = VV;
      return (0, pV.jsxs)("ul", {
        className: "ShaderPackDiagnostics",
        children: [XV.map(((VV, XV) => {
          const PV = (0, tV.f)(VV),
            SV = function(VV, XV) {
              const PV = (0, tV.e)(null !== VV && void 0 !== VV ? VV : []);
              if (0 === PV.length) return null;
              return PV.map((VV => VV.map((VV => XV(fV[VV]))).join(", "))).join("; ")
            }(VV.variants, IV);
          return (0, pV.jsxs)("li", {
            children: [PV && (0, pV.jsx)("span", {
              className: "ShaderPackDiagnosticLocation",
              children: PV
            }), VV.message, SV && (0, pV.jsx)("span", {
              className: "ShaderPackDiagnosticVariants",
              children: IV("shaderPack:onlyIn", {
                variants: SV
              })
            })]
          }, XV)
        })), PV > 0 && (0, pV.jsx)("li", {
          children: IV("shaderPack:moreErrors", {
            count: String(PV)
          })
        })]
      })
    }
  },
  8087: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => TV,
      g: () => wV
    });
    var tV = PV(70),
      pV = PV(1250),
      fV = PV.n(pV),
      IV = PV(6401),
      SV = PV(1593),
      gV = PV(1596),
      jV = PV(1338),
      ZV = PV(8096),
      cV = PV(4996),
      bV = PV(6476),
      kV = PV(6482),
      LV = PV(1452);

    function TV(VV) {
      let {
        busy: XV,
        disabled: PV,
        onFiles: tV
      } = VV;
      const {
        t: pV
      } = (0, jV.F)(), {
        getRootProps: ZV,
        getInputProps: cV,
        isDragActive: bV,
        open: TV
      } = (0, IV.b)({
        onDrop: tV,
        noClick: !0,
        noKeyboard: !0,
        useFsAccessApi: !1,
        disabled: PV
      });
      return (0, LV.jsxs)("div", {
        ...ZV({
          className: fV()("ShaderPackDropZone", {
            ActiveDrag: bV,
            Disabled: PV
          })
        }),
        children: [(0, LV.jsx)("input", {
          ...cV({
            webkitdirectory: "true"
          })
        }), XV && (0, LV.jsx)(SV.d, {}), !XV && (0, LV.jsxs)(LV.Fragment, {
          children: [(0, LV.jsx)("div", {
            className: "ShaderPackDropZoneIcon",
            children: (0, LV.jsx)(gV.e, {
              name: "up-from-bracket"
            })
          }), (0, LV.jsx)("div", {
            className: "ShaderPackDropZoneInstructions",
            children: pV((0, kV.g)() ? "shaderPack:dropHere" : "shaderPack:chooseZipInstructions")
          }), (0, LV.jsx)(kV.e, {
            disabled: PV,
            openFolderPicker: TV,
            onFiles: tV
          })]
        })]
      })
    }

    function wV(VV) {
      const {
        t: XV
      } = (0, jV.F)(), [PV, pV] = (0, tV.useState)(!1), [fV, IV] = (0, tV.useState)(null), SV = (0, tV.useRef)(!1);
      return {
        loading: PV,
        error: fV,
        setError: IV,
        onFiles: async function(PV) {
          if (!SV.current) {
            SV.current = !0, pV(!0), IV(null);
            try {
              await VV(await (0, ZV.d)(PV))
            } catch (tV) {
              tV instanceof cV.c ? IV((0, bV.i)(XV, tV.translationKey, tV.params)) : (console.error("Failed to load the shader pack", tV), IV(XV("shaderPack:unexpectedError")))
            } finally {
              SV.current = !1, pV(!1)
            }
          }
        }
      }
    }
  },
  8096: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => jV,
      f: () => ZV
    });
    var tV = PV(4408),
      pV = PV(4400),
      fV = PV(4996);
    const IV = 33554432,
      SV = 1024,
      gV = 65536;
    async function jV(VV) {
      const XV = (0, fV.m)(VV);
      if (XV) {
        if (XV.size > IV) throw new fV.c("shaderPack:loadZipTooBig", {
          megabytes: String(IV / 1048576)
        });
        return async function(VV) {
          return cV((0, fV.f)(VV, SV).map((XV => ({
            path: XV.path,
            read: PV => (0, fV.l)(VV, XV, PV)
          }))))
        }(new Uint8Array(await XV.arrayBuffer()))
      }
      return cV(VV.map((VV => ({
        path: (0, fV.j)(VV),
        read: XV => async function(VV, XV) {
          return VV.size > XV ? null : new Uint8Array(await VV.arrayBuffer())
        }(VV, XV)
      }))))
    }
    async function ZV(VV) {
      return cV(Object.keys(VV).map((XV => {
        const PV = (new TextEncoder).encode(VV[XV]);
        return {
          path: XV,
          read: async VV => PV.byteLength > VV ? null : PV
        }
      })))
    }
    async function cV(VV) {
      const XV = function(VV) {
          const XV = VV.length > 0 ? VV[0].path.indexOf("/") : -1;
          if (-1 === XV) return VV;
          const PV = VV[0].path.slice(0, XV + 1);
          if (!VV.every((VV => VV.path.startsWith(PV)))) return VV;
          return VV.map((VV => ({
            ...VV,
            path: VV.path.slice(PV.length)
          })))
        }(VV.filter((VV => !(0, fV.e)(VV.path)))),
        PV = XV.filter((VV => "pack.json" === VV.path.toLowerCase()));
      if (0 === PV.length) throw new fV.c("shaderPack:loadNoManifest");
      if (PV.length > 1) throw new fV.c("shaderPack:loadDuplicateManifest");
      const IV = PV[0],
        SV = await IV.read(gV);
      if (null === SV) throw new fV.c("shaderPack:loadManifestTooBig", {
        kilobytes: String(gV / 1024)
      });
      const jV = function(VV) {
          let XV;
          try {
            XV = JSON.parse(VV)
          } catch (jV) {
            throw new fV.c("shaderPack:loadManifestNotJson", {
              error: jV.message
            }, {
              cause: jV
            })
          }
          if ("object" !== typeof XV || null === XV || Array.isArray(XV)) throw new fV.c("shaderPack:loadManifestNotObject");
          const {
            apiVersion: PV,
            name: tV,
            author: IV,
            description: SV,
            keepCircleShadows: gV
          } = XV;
          if (void 0 === PV) throw new fV.c("shaderPack:loadNoApiVersion", {
            version: String(pV.c)
          });
          if (!(0, pV.f)(PV)) throw new fV.c("shaderPack:loadWrongApiVersion", {
            packVersion: JSON.stringify(PV),
            version: String(pV.c)
          });
          if ("string" !== typeof tV || "" === tV.trim()) throw new fV.c("shaderPack:loadNoName");
          if (void 0 !== IV && null !== IV && "string" !== typeof IV) throw new fV.c("shaderPack:loadAuthorNotString");
          if (void 0 !== SV && null !== SV && "string" !== typeof SV) throw new fV.c("shaderPack:loadDescriptionNotString");
          if (void 0 !== gV && "boolean" !== typeof gV) throw new fV.c("shaderPack:loadKeepCircleShadowsNotBoolean");
          return {
            apiVersion: PV,
            name: tV,
            author: "string" === typeof IV ? IV : null,
            description: "string" === typeof SV && "" !== SV.trim() ? SV : null,
            keepCircleShadows: !0 === gV
          }
        }(bV(SV, IV.path)),
        ZV = XV.filter((VV => VV.path.toLowerCase().endsWith(".wgsl"))).sort(((VV, XV) => (0, tV.o)(VV.path, XV.path)));
      if (0 === ZV.length) throw new fV.c("shaderPack:loadNoWgsl");
      if (ZV.length > tV.d) throw new fV.c("shaderPack:loadTooManyWgsl", {
        count: String(tV.d)
      });
      const cV = ZV.find(((VV, XV) => XV > 0 && VV.path === ZV[XV - 1].path));
      if (cV) throw new fV.c("shaderPack:loadDuplicatePath", {
        path: cV.path
      });
      const kV = [];
      let LV = tV.f;
      for (const pV of ZV) {
        const VV = await pV.read(LV);
        if (null === VV) throw new fV.c("shaderPack:loadSourceTooBig", {
          kilobytes: String(tV.f / 1024)
        });
        LV -= VV.byteLength, kV.push({
          path: pV.path,
          source: bV(VV, pV.path)
        })
      }
      return {
        manifest: jV,
        files: kV
      }
    }

    function bV(VV, XV) {
      try {
        return new TextDecoder("utf-8", {
          fatal: !0
        }).decode(VV)
      } catch (PV) {
        throw new fV.c("shaderPack:loadNotUtf8", {
          path: XV
        }, {
          cause: PV
        })
      }
    }
  },
  8130: (VV, XV, PV) => {
    PV.r(XV), PV.d(XV, {
      forgetOwnShaderPack: () => YV,
      forgetShaderPackActiveHint: () => uV,
      isOtherApiVersion: () => dV,
      isShaderPackActive: () => FV,
      isShaderPackChangePending: () => WV,
      loadOwnShaderPack: () => sV,
      markShaderPackChangePending: () => rV,
      pageShaderPackValidationVersion: () => aV,
      reconcileStoredShaderPackHint: () => zV,
      removeShaderPack: () => OV,
      replaceShaderPack: () => CV,
      restoreOwnShaderPack: () => eV,
      saveShaderPack: () => wV,
      saveShaderPackIfNone: () => UV,
      shaderPackNeedsCheck: () => iV,
      storedPackOutcome: () => KV,
      storedShaderPackFiles: () => kV,
      switchShaderPack: () => nV,
      toStoredShaderPack: () => bV
    });
    var tV = PV(4408),
      pV = PV(4400),
      fV = PV(42),
      IV = PV(820),
      SV = PV(4422),
      gV = PV(4436);
    const jV = "shaderPackChangePending",
      ZV = "shaderPackOwn";
    let cV = null;

    function bV(VV, XV, PV) {
      return {
        manifest: VV.manifest,
        files: (0, tV.x)(VV.files),
        validation: XV,
        ...PV && {
          listing: PV
        }
      }
    }

    function kV(VV) {
      return Object.keys(VV.files).map((XV => ({
        path: XV,
        source: VV.files[XV]
      })))
    }
    let LV = Promise.resolve();

    function TV(VV) {
      const XV = LV.then(VV);
      return LV = XV.catch((() => {})), XV
    }

    function wV(VV, XV) {
      return TV((async () => {
        const PV = await lV(VV, XV);
        return PV && void 0 === VV.preset && await fV.i.removeItem(ZV), PV
      }))
    }

    function nV(VV, XV) {
      return TV((async () => {
        const PV = await (0, SV.f)(!0);
        return !(null !== PV && void 0 === PV.preset && !await fV.i.setItem(ZV, PV)) && (null === VV ? (await EV(), !0) : lV(VV, XV))
      }))
    }

    function eV(VV) {
      return TV((async () => {
        var XV;
        const PV = null !== (XV = await fV.i.getItem(ZV)) && void 0 !== XV ? XV : null;
        return null !== PV && await lV(PV, VV) ? (await fV.i.removeItem(ZV), PV) : null
      }))
    }
    async function sV() {
      var VV;
      return null !== (VV = await fV.i.getItem(ZV)) && void 0 !== VV ? VV : null
    }

    function YV() {
      return TV((async () => {
        await fV.i.removeItem(ZV)
      }))
    }

    function UV(VV, XV) {
      return TV((async () => null === await (0, SV.f)(!0) && lV(VV, XV)))
    }

    function CV(VV, XV, PV) {
      return TV((async () => JSON.stringify(await (0, SV.f)()) === JSON.stringify(VV) && (null === XV ? (await EV(), !0) : lV(XV, PV))))
    }
    async function lV(VV, XV) {
      const PV = await fV.i.setItem(SV.d, VV);
      return PV && vV(VV, XV), PV
    }
    async function EV() {
      await fV.i.removeItem(SV.d), fV.l.removeItem(IV.d)
    }

    function OV() {
      return TV(EV)
    }

    function FV(VV, XV) {
      return "active" === KV(VV, XV).kind
    }

    function KV(VV, XV) {
      var PV;
      if (null === VV) return {
        kind: "none",
        reason: "nothingStored"
      };
      if (dV(VV)) return {
        kind: "none",
        reason: "otherApiVersion"
      };
      if (!1 === (null === (PV = VV.validation) || void 0 === PV ? void 0 : PV.ok) && !VV.validation.fromRecheck) return {
        kind: "none",
        reason: "failedWhenLoaded"
      };
      if (null === XV) return {
        kind: "none",
        reason: "noCompiler"
      };
      const tV = iV(VV, XV);
      return !tV && VV.validation.ok ? {
        kind: "active"
      } : void 0 !== VV.preset ? {
        kind: "none",
        reason: "presetOff"
      } : {
        kind: "blocked",
        messageKey: tV ? "shaderPack:failedUnchecked" : "shaderPack:failedValidation"
      }
    }

    function rV() {
      fV.p.setItem(jV, performance.timeOrigin)
    }

    function WV() {
      return fV.p.getItem(jV) === performance.timeOrigin
    }

    function dV(VV) {
      return !(0, pV.f)(VV.manifest.apiVersion)
    }

    function aV(VV) {
      return cV ??= VV.ZJ((0, gV.shaderPackTextures)()), cV
    }

    function iV(VV, XV) {
      var PV;
      return (null === (PV = VV.validation) || void 0 === PV ? void 0 : PV.headerVersion) !== aV(XV)
    }

    function zV(VV) {
      return TV((async () => {
        vV(await (0, SV.f)(!0), VV)
      }))
    }

    function uV() {
      return TV((async () => {
        fV.l.removeItem(IV.d)
      }))
    }

    function vV(VV, XV) {
      FV(VV, XV) ? fV.l.setItem(IV.d, !0) : fV.l.removeItem(IV.d)
    }
  },
  8123: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => gV,
      h: () => SV
    });
    var tV = PV(8130),
      pV = PV(4436),
      fV = PV(127);
    const IV = 100;
    async function SV(VV, XV) {
      var PV;
      let tV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null !== (PV = navigator.gpu) && void 0 !== PV ? PV : null;
      const IV = VV.gJ(XV, (0, pV.shaderPackTextures)());
      if (IV.errors.length > 0) return jV(VV, IV.errors, IV.offInStrict);
      const SV = await async function(VV) {
        if (!VV) return null;
        try {
          const XV = await (0, fV.D)(VV);
          return XV ? await XV.requestDevice() : null
        } catch (XV) {
          return console.error("Couldn't get a WebGPU device to validate the shader pack.", XV), null
        }
      }(tV);
      if (!SV) return null;
      let gV = !1;
      SV.lost.then((() => {
        gV = !0
      }));
      try {
        const XV = await Promise.all(IV.validationModules.map((XV => async function(VV, XV, PV) {
          XV.pushErrorScope("validation");
          const tV = XV.createShaderModule({
              code: PV.code
            }),
            pV = XV.popErrorScope(),
            {
              messages: fV
            } = await tV.getCompilationInfo(),
            IV = fV.filter((VV => "error" === VV.type)).map((XV => VV.mapValidationMessage(PV, XV))),
            SV = await pV;
          SV && 0 === IV.length && IV.push({
            file: null,
            line: 0,
            message: SV.message,
            variants: [PV.key]
          });
          return IV
        }(VV, SV, XV))));
        return gV ? null : jV(VV, VV.LJ(XV.flat()), IV.offInStrict)
      } catch (ZV) {
        return console.error("Couldn't validate the shader pack on WebGPU.", ZV), null
      } finally {
        SV.destroy()
      }
    }
    async function gV(VV, XV) {
      var PV;
      if (!(0, tV.shaderPackNeedsCheck)(VV, XV) || (0, tV.isOtherApiVersion)(VV)) return VV;
      const pV = await SV(XV, (0, tV.storedShaderPackFiles)(VV));
      if (!pV) return VV;
      const fV = !1 === (null === (PV = VV.validation) || void 0 === PV ? void 0 : PV.ok) && !VV.validation.fromRecheck,
        IV = {
          ...VV,
          validation: fV ? pV : {
            ...pV,
            fromRecheck: !0
          }
        };
      return await (0, tV.replaceShaderPack)(VV, IV, XV) || console.warn("Didn't save the shader pack's validation result: the stored pack changed or couldn't be written"), IV
    }

    function jV(VV, XV, PV) {
      return {
        headerVersion: (0, tV.pageShaderPackValidationVersion)(VV),
        ok: 0 === XV.length,
        errors: XV.slice(0, IV),
        moreErrors: Math.max(0, XV.length - IV),
        offInStrict: PV
      }
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);