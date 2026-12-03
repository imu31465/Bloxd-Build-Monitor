export const id = 156;
export const ids = [156, 157, 162];
export const modules = {
  8318: (UU, uU, FU) => {
    FU.r(uU), FU.d(uU, {
      SHADER_PACK_PRESETS: () => nU,
      isShaderPackPreset: () => NU,
      loadShaderPackPreset: () => dU,
      toStoredPreset: () => AU,
      turnOffFailedPreset: () => WU,
      withCurrentPreset: () => oU
    });
    var tU = FU(8281),
      aU = FU(8323),
      gU = FU(4616),
      pU = FU(776);
    const nU = ["low", "high", "ultra"];

    function NU(UU) {
      return nU.includes(UU)
    }
    async function dU(UU) {
      const {
        PRESET_SOURCES: uU
      } = await FU.e(233).then((() => FU(36509)));
      return (0, tU.g)(uU[UU])
    }

    function AU(UU, uU, FU) {
      return {
        ...(0, aU.toStoredShaderPack)(UU, uU),
        preset: FU
      }
    }
    async function oU(UU, uU) {
      var FU;
      if (!NU(UU.preset)) return UU;
      let tU;
      try {
        tU = AU(await dU(UU.preset), null, UU.preset)
      } catch (oU) {
        return console.error(`Failed to load shader pack preset ${UU.preset}`, oU), UU
      }
      const gU = null === (FU = UU.validation) || void 0 === FU ? void 0 : FU.failedInGame,
        nU = void 0 !== gU && (!0 === gU || gU.clientBuild !== (0, pU.g)());
      return KU(UU, tU) && !nU ? UU : await (0, aU.replaceShaderPack)(UU, tU, uU) ? tU : (console.warn("Didn't update the shader pack preset: the stored pack changed or couldn't be written"), UU)
    }
    async function WU(UU) {
      var uU;
      const FU = await (0, gU.g)(!0);
      NU(UU.preset) && (null === FU || void 0 === FU ? void 0 : FU.preset) === UU.preset && !0 === (null === (uU = FU.validation) || void 0 === uU ? void 0 : uU.ok) && KU(FU, UU) && await (0, aU.replaceShaderPack)(FU, {
        ...FU,
        validation: {
          ...FU.validation,
          ok: !1,
          failedInGame: {
            clientBuild: (0, pU.g)()
          }
        }
      }, null)
    }

    function KU(UU, uU) {
      const FU = Object.keys(UU.files);
      return JSON.stringify(UU.manifest) === JSON.stringify(uU.manifest) && FU.length === Object.keys(uU.files).length && FU.every((FU => Object.hasOwn(uU.files, FU) && UU.files[FU] === uU.files[FU]))
    }
  },
  8281: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => dU,
      g: () => AU
    });
    var tU = FU(4605),
      aU = FU(4600),
      gU = FU(5154);
    const pU = 33554432,
      nU = 1024,
      NU = 65536;
    async function dU(UU) {
      const uU = (0, gU.k)(UU);
      if (uU) {
        if (uU.size > pU) throw new gU.d("shaderPack:loadZipTooBig", {
          megabytes: String(pU / 1048576)
        });
        return async function(UU) {
          return oU((0, gU.f)(UU, nU).map((uU => ({
            path: uU.path,
            read: FU => (0, gU.h)(UU, uU, FU)
          }))))
        }(new Uint8Array(await uU.arrayBuffer()))
      }
      return oU(UU.map((UU => ({
        path: (0, gU.g)(UU),
        read: uU => async function(UU, uU) {
          return UU.size > uU ? null : new Uint8Array(await UU.arrayBuffer())
        }(UU, uU)
      }))))
    }
    async function AU(UU) {
      return oU(Object.keys(UU).map((uU => {
        const FU = (new TextEncoder).encode(UU[uU]);
        return {
          path: uU,
          read: async UU => FU.byteLength > UU ? null : FU
        }
      })))
    }
    async function oU(UU) {
      const uU = function(UU) {
          const uU = UU.length > 0 ? UU[0].path.indexOf("/") : -1;
          if (-1 === uU) return UU;
          const FU = UU[0].path.slice(0, uU + 1);
          if (!UU.every((UU => UU.path.startsWith(FU)))) return UU;
          return UU.map((UU => ({
            ...UU,
            path: UU.path.slice(FU.length)
          })))
        }(UU.filter((UU => !(0, gU.e)(UU.path)))),
        FU = uU.filter((UU => "pack.json" === UU.path.toLowerCase()));
      if (0 === FU.length) throw new gU.d("shaderPack:loadNoManifest");
      if (FU.length > 1) throw new gU.d("shaderPack:loadDuplicateManifest");
      const pU = FU[0],
        nU = await pU.read(NU);
      if (null === nU) throw new gU.d("shaderPack:loadManifestTooBig", {
        kilobytes: String(NU / 1024)
      });
      const dU = function(UU) {
          let uU;
          try {
            uU = JSON.parse(UU)
          } catch (dU) {
            throw new gU.d("shaderPack:loadManifestNotJson", {
              error: dU.message
            }, {
              cause: dU
            })
          }
          if ("object" !== typeof uU || null === uU || Array.isArray(uU)) throw new gU.d("shaderPack:loadManifestNotObject");
          const {
            apiVersion: FU,
            name: tU,
            author: pU,
            description: nU,
            keepCircleShadows: NU
          } = uU;
          if (void 0 === FU) throw new gU.d("shaderPack:loadNoApiVersion", {
            version: String(aU.d)
          });
          if (!(0, aU.i)(FU)) throw new gU.d("shaderPack:loadWrongApiVersion", {
            packVersion: JSON.stringify(FU),
            version: String(aU.d)
          });
          if ("string" !== typeof tU || "" === tU.trim()) throw new gU.d("shaderPack:loadNoName");
          if (void 0 !== pU && null !== pU && "string" !== typeof pU) throw new gU.d("shaderPack:loadAuthorNotString");
          if (void 0 !== nU && null !== nU && "string" !== typeof nU) throw new gU.d("shaderPack:loadDescriptionNotString");
          if (void 0 !== NU && "boolean" !== typeof NU) throw new gU.d("shaderPack:loadKeepCircleShadowsNotBoolean");
          return {
            apiVersion: FU,
            name: tU,
            author: "string" === typeof pU ? pU : null,
            description: "string" === typeof nU && "" !== nU.trim() ? nU : null,
            keepCircleShadows: !0 === NU
          }
        }(WU(nU, pU.path)),
        AU = uU.filter((UU => UU.path.toLowerCase().endsWith(".wgsl"))).sort(((UU, uU) => (0, tU.j)(UU.path, uU.path)));
      if (0 === AU.length) throw new gU.d("shaderPack:loadNoWgsl");
      if (AU.length > tU.d) throw new gU.d("shaderPack:loadTooManyWgsl", {
        count: String(tU.d)
      });
      const oU = AU.find(((UU, uU) => uU > 0 && UU.path === AU[uU - 1].path));
      if (oU) throw new gU.d("shaderPack:loadDuplicatePath", {
        path: oU.path
      });
      const KU = [];
      let xU = tU.e;
      for (const aU of AU) {
        const UU = await aU.read(xU);
        if (null === UU) throw new gU.d("shaderPack:loadSourceTooBig", {
          kilobytes: String(tU.e / 1024)
        });
        xU -= UU.byteLength, KU.push({
          path: aU.path,
          source: WU(UU, aU.path)
        })
      }
      return {
        manifest: dU,
        files: KU
      }
    }

    function WU(UU, uU) {
      try {
        return new TextDecoder("utf-8", {
          fatal: !0
        }).decode(UU)
      } catch (FU) {
        throw new gU.d("shaderPack:loadNotUtf8", {
          path: uU
        }, {
          cause: FU
        })
      }
    }
  },
  8323: (UU, uU, FU) => {
    FU.r(uU), FU.d(uU, {
      forgetOwnShaderPack: () => vU,
      forgetShaderPackActiveHint: () => ZU,
      isOtherApiVersion: () => cU,
      isShaderPackActive: () => EU,
      loadOwnShaderPack: () => CU,
      pageShaderPackValidationVersion: () => zU,
      reconcileStoredShaderPackHint: () => SU,
      removeShaderPack: () => hU,
      replaceShaderPack: () => sU,
      restoreOwnShaderPack: () => qU,
      saveShaderPack: () => eU,
      saveShaderPackIfNone: () => iU,
      shaderPackNeedsCheck: () => JU,
      storedPackOutcome: () => yU,
      storedShaderPackFiles: () => KU,
      switchShaderPack: () => bU,
      toStoredShaderPack: () => WU
    });
    var tU = FU(4605),
      aU = FU(4600),
      gU = FU(34),
      pU = FU(858),
      nU = FU(4621),
      NU = FU(4616),
      dU = FU(4628);
    const AU = "shaderPackOwn";
    let oU = null;

    function WU(UU, uU, FU) {
      return {
        manifest: UU.manifest,
        files: (0, tU.r)(UU.files),
        validation: uU,
        ...FU && {
          listing: FU
        }
      }
    }

    function KU(UU) {
      return Object.keys(UU.files).map((uU => ({
        path: uU,
        source: UU.files[uU]
      })))
    }
    let xU = Promise.resolve();

    function LU(UU) {
      const uU = xU.then(UU);
      return xU = uU.catch((() => {})), uU
    }

    function eU(UU, uU) {
      return LU((async () => {
        const FU = await GU(UU, uU);
        return FU && void 0 === UU.preset && await gU.e.removeItem(AU), FU
      }))
    }

    function bU(UU, uU) {
      return LU((async () => {
        const FU = await (0, NU.g)(!0);
        return !(null !== FU && void 0 === FU.preset && !await gU.e.setItem(AU, FU)) && (null === UU ? (await PU(), !0) : GU(UU, uU))
      }))
    }

    function qU(UU) {
      return LU((async () => {
        var uU;
        const FU = null !== (uU = await gU.e.getItem(AU)) && void 0 !== uU ? uU : null;
        return null !== FU && await GU(FU, UU) ? (await gU.e.removeItem(AU), FU) : null
      }))
    }
    async function CU() {
      var UU;
      return null !== (UU = await gU.e.getItem(AU)) && void 0 !== UU ? UU : null
    }

    function vU() {
      return LU((async () => {
        await gU.e.removeItem(AU)
      }))
    }

    function iU(UU, uU) {
      return LU((async () => null === await (0, NU.g)(!0) && GU(UU, uU)))
    }

    function sU(UU, uU, FU) {
      return LU((async () => JSON.stringify(await (0, NU.g)()) === JSON.stringify(UU) && (null === uU ? (await PU(), !0) : GU(uU, FU))))
    }
    async function GU(UU, uU) {
      const FU = await gU.e.setItem(NU.d, UU);
      return FU && jU(UU, uU), FU
    }
    async function PU() {
      await gU.e.removeItem(NU.d), gU.g.removeItem(pU.b)
    }

    function hU() {
      return LU(PU)
    }

    function EU(UU, uU) {
      return "active" === yU(UU, uU).kind
    }

    function yU(UU, uU) {
      var FU;
      if (null === UU) return {
        kind: "none",
        reason: "nothingStored"
      };
      if (cU(UU)) return {
        kind: "none",
        reason: "otherApiVersion"
      };
      if (!1 === (null === (FU = UU.validation) || void 0 === FU ? void 0 : FU.ok) && (UU.validation.failedInGame || !UU.validation.fromRecheck)) return {
        kind: "none",
        reason: "failedWhenLoaded"
      };
      if (null === uU) return {
        kind: "none",
        reason: "noCompiler"
      };
      const tU = JU(UU, uU);
      return !tU && UU.validation.ok ? {
        kind: "active"
      } : void 0 !== UU.preset ? {
        kind: "none",
        reason: "presetOff"
      } : {
        kind: "blocked",
        messageKey: tU ? "shaderPack:failedUnchecked" : "shaderPack:failedValidation"
      }
    }

    function cU(UU) {
      return !(0, aU.i)(UU.manifest.apiVersion)
    }

    function zU(UU) {
      return oU ??= UU.Rm((0, dU.shaderPackTextures)()), oU
    }

    function JU(UU, uU) {
      var FU;
      return (null === (FU = UU.validation) || void 0 === FU ? void 0 : FU.headerVersion) !== zU(uU)
    }

    function SU(UU) {
      return LU((async () => {
        jU(await (0, NU.g)(!0), UU)
      }))
    }

    function ZU() {
      return LU((async () => {
        gU.g.removeItem(pU.b)
      }))
    }

    function jU(UU, uU) {
      null !== UU && EU(UU, uU) && !(0, nU.shaderPackPresetTestStopsForcing)(UU) ? gU.g.setItem(pU.b, !0) : gU.g.removeItem(pU.b)
    }
  },
  8314: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => oU,
      g: () => dU
    });
    var tU = FU(8318),
      aU = FU(8323),
      gU = FU(4628),
      pU = FU(4862),
      nU = FU(126);
    const NU = 100;

    function dU(UU, uU, FU) {
      let tU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : WU();
      return AU(UU, UU.Jm(uU, (0, gU.shaderPackTextures)()), FU, tU)
    }
    async function AU(UU, uU, FU, tU) {
      if (uU.errors.length > 0) return KU(UU, uU.errors, uU.offInStrict);
      const aU = await async function(UU) {
        try {
          return UU ? await (0, nU.y)(UU) : null
        } catch (uU) {
          return console.error("Couldn't get a WebGPU adapter to validate the shader pack.", uU), null
        }
      }(tU);
      if (!aU) return null;
      if (FU && "blink" === (0, pU.c)()) return KU(UU, [], uU.offInStrict);
      const gU = await async function(UU) {
        try {
          return await UU.requestDevice()
        } catch (uU) {
          return console.error("Couldn't get a WebGPU device to validate the shader pack.", uU), null
        }
      }(aU);
      if (!gU) return null;
      let NU = !1;
      gU.lost.then((() => {
        NU = !0
      }));
      try {
        const FU = await Promise.all(uU.validationModules.map((uU => async function(UU, uU, FU) {
          uU.pushErrorScope("validation");
          const tU = uU.createShaderModule({
              code: FU.code
            }),
            aU = uU.popErrorScope(),
            {
              messages: gU
            } = await tU.getCompilationInfo(),
            pU = gU.filter((UU => "error" === UU.type)).map((uU => UU.mapValidationMessage(FU, uU))),
            nU = await aU;
          nU && 0 === pU.length && pU.push({
            file: null,
            line: 0,
            message: nU.message,
            variants: [FU.key]
          });
          return pU
        }(UU, gU, uU))));
        return NU ? null : KU(UU, UU.UpU(FU.flat()), uU.offInStrict)
      } catch (dU) {
        return console.error("Couldn't validate the shader pack on WebGPU.", dU), null
      } finally {
        gU.destroy()
      }
    }
    async function oU(UU, uU) {
      var FU, pU;
      let nU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => uU.Jm((0, aU.storedShaderPackFiles)(UU), (0, gU.shaderPackTextures)());
      if (!(0, aU.shaderPackNeedsCheck)(UU, uU) || (0, aU.isOtherApiVersion)(UU) || null !== (FU = UU.validation) && void 0 !== FU && FU.failedInGame) return UU;
      const NU = await AU(uU, nU(), (0, tU.isShaderPackPreset)(UU.preset), WU());
      if (!NU) return UU;
      const dU = !1 === (null === (pU = UU.validation) || void 0 === pU ? void 0 : pU.ok) && !UU.validation.fromRecheck,
        oU = {
          ...UU,
          validation: dU ? NU : {
            ...NU,
            fromRecheck: !0
          }
        };
      return await (0, aU.replaceShaderPack)(UU, oU, uU) || console.warn("Didn't save the shader pack's validation result: the stored pack changed or couldn't be written"), oU
    }

    function WU() {
      var UU;
      return null !== (UU = navigator.gpu) && void 0 !== UU ? UU : null
    }

    function KU(UU, uU, FU) {
      return {
        headerVersion: (0, aU.pageShaderPackValidationVersion)(UU),
        ok: 0 === uU.length,
        errors: uU.slice(0, NU),
        moreErrors: Math.max(0, uU.length - NU),
        offInStrict: FU
      }
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);