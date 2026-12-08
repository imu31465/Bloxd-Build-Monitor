export const id = 162;
export const ids = [162, 163, 168];
export const modules = {
  8749: (PP, JP, RP) => {
    RP.r(JP), RP.d(JP, {
      SHADER_PACK_PRESETS: () => GP,
      isShaderPackPreset: () => lP,
      loadShaderPackPreset: () => wP,
      toStoredPreset: () => IP,
      turnOffFailedPreset: () => jP,
      withCurrentPreset: () => gP
    });
    var AP = RP(8709),
      fP = RP(8754),
      sP = RP(5023),
      SP = RP(1077);
    const GP = ["low", "high", "ultra"];

    function lP(PP) {
      return GP.includes(PP)
    }
    async function wP(PP) {
      const {
        PRESET_SOURCES: JP
      } = await RP.e(236).then((() => RP(36858)));
      return (0, AP.h)(JP[PP])
    }

    function IP(PP, JP, RP) {
      return {
        ...(0, fP.toStoredShaderPack)(PP, JP),
        preset: RP
      }
    }
    async function gP(PP, JP) {
      var RP;
      if (!lP(PP.preset)) return PP;
      let AP;
      try {
        AP = IP(await wP(PP.preset), null, PP.preset)
      } catch (gP) {
        return console.error(`Failed to load shader pack preset ${PP.preset}`, gP), PP
      }
      const sP = null === (RP = PP.validation) || void 0 === RP ? void 0 : RP.failedInGame,
        GP = void 0 !== sP && (!0 === sP || sP.clientBuild !== (0, SP.e)());
      return vP(PP, AP) && !GP ? PP : await (0, fP.replaceShaderPack)(PP, AP, JP) ? AP : (console.warn("Didn't update the shader pack preset: the stored pack changed or couldn't be written"), PP)
    }
    async function jP(PP) {
      var JP;
      const RP = await (0, sP.c)(!0);
      lP(PP.preset) && (null === RP || void 0 === RP ? void 0 : RP.preset) === PP.preset && !0 === (null === (JP = RP.validation) || void 0 === JP ? void 0 : JP.ok) && vP(RP, PP) && await (0, fP.replaceShaderPack)(RP, {
        ...RP,
        validation: {
          ...RP.validation,
          ok: !1,
          failedInGame: {
            clientBuild: (0, SP.e)()
          }
        }
      }, null)
    }

    function vP(PP, JP) {
      const RP = Object.keys(PP.files);
      return JSON.stringify(PP.manifest) === JSON.stringify(JP.manifest) && RP.length === Object.keys(JP.files).length && RP.every((RP => Object.hasOwn(JP.files, RP) && PP.files[RP] === JP.files[RP]))
    }
  },
  8709: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => wP,
      h: () => IP
    });
    var AP = RP(5006),
      fP = RP(5002),
      sP = RP(5329);
    const SP = 33554432,
      GP = 1024,
      lP = 65536;
    async function wP(PP) {
      const JP = (0, sP.r)(PP);
      if (JP) {
        if (JP.size > SP) throw new sP.e("shaderPack:loadZipTooBig", {
          megabytes: String(SP / 1048576)
        });
        return async function(PP) {
          return gP((0, sP.i)(PP, GP).map((JP => ({
            path: JP.path,
            read: RP => (0, sP.o)(PP, JP, RP)
          }))))
        }(new Uint8Array(await JP.arrayBuffer()))
      }
      return gP(PP.map((PP => ({
        path: (0, sP.l)(PP),
        read: JP => async function(PP, JP) {
          return PP.size > JP ? null : new Uint8Array(await PP.arrayBuffer())
        }(PP, JP)
      }))))
    }
    async function IP(PP) {
      return gP(Object.keys(PP).map((JP => {
        const RP = (new TextEncoder).encode(PP[JP]);
        return {
          path: JP,
          read: async PP => RP.byteLength > PP ? null : RP
        }
      })))
    }
    async function gP(PP) {
      const JP = function(PP) {
          const JP = PP.length > 0 ? PP[0].path.indexOf("/") : -1;
          if (-1 === JP) return PP;
          const RP = PP[0].path.slice(0, JP + 1);
          if (!PP.every((PP => PP.path.startsWith(RP)))) return PP;
          return PP.map((PP => ({
            ...PP,
            path: PP.path.slice(RP.length)
          })))
        }(PP.filter((PP => !(0, sP.f)(PP.path)))),
        RP = JP.filter((PP => "pack.json" === PP.path.toLowerCase()));
      if (0 === RP.length) throw new sP.e("shaderPack:loadNoManifest");
      if (RP.length > 1) throw new sP.e("shaderPack:loadDuplicateManifest");
      const SP = RP[0],
        GP = await SP.read(lP);
      if (null === GP) throw new sP.e("shaderPack:loadManifestTooBig", {
        kilobytes: String(lP / 1024)
      });
      const wP = function(PP) {
          let JP;
          try {
            JP = JSON.parse(PP)
          } catch (wP) {
            throw new sP.e("shaderPack:loadManifestNotJson", {
              error: wP.message
            }, {
              cause: wP
            })
          }
          if ("object" !== typeof JP || null === JP || Array.isArray(JP)) throw new sP.e("shaderPack:loadManifestNotObject");
          const {
            apiVersion: RP,
            name: AP,
            author: SP,
            description: GP,
            keepCircleShadows: lP
          } = JP;
          if (void 0 === RP) throw new sP.e("shaderPack:loadNoApiVersion", {
            version: String(fP.b)
          });
          if (!(0, fP.h)(RP)) throw new sP.e("shaderPack:loadWrongApiVersion", {
            packVersion: JSON.stringify(RP),
            version: String(fP.b)
          });
          if ("string" !== typeof AP || "" === AP.trim()) throw new sP.e("shaderPack:loadNoName");
          if (void 0 !== SP && null !== SP && "string" !== typeof SP) throw new sP.e("shaderPack:loadAuthorNotString");
          if (void 0 !== GP && null !== GP && "string" !== typeof GP) throw new sP.e("shaderPack:loadDescriptionNotString");
          if (void 0 !== lP && "boolean" !== typeof lP) throw new sP.e("shaderPack:loadKeepCircleShadowsNotBoolean");
          return {
            apiVersion: RP,
            name: AP,
            author: "string" === typeof SP ? SP : null,
            description: "string" === typeof GP && "" !== GP.trim() ? GP : null,
            keepCircleShadows: !0 === lP
          }
        }(jP(GP, SP.path)),
        IP = JP.filter((PP => PP.path.toLowerCase().endsWith(".wgsl"))).sort(((PP, JP) => (0, AP.n)(PP.path, JP.path)));
      if (0 === IP.length) throw new sP.e("shaderPack:loadNoWgsl");
      if (IP.length > AP.c) throw new sP.e("shaderPack:loadTooManyWgsl", {
        count: String(AP.c)
      });
      const gP = IP.find(((PP, JP) => JP > 0 && PP.path === IP[JP - 1].path));
      if (gP) throw new sP.e("shaderPack:loadDuplicatePath", {
        path: gP.path
      });
      const vP = [];
      let yP = AP.e;
      for (const fP of IP) {
        const PP = await fP.read(yP);
        if (null === PP) throw new sP.e("shaderPack:loadSourceTooBig", {
          kilobytes: String(AP.e / 1024)
        });
        yP -= PP.byteLength, vP.push({
          path: fP.path,
          source: jP(PP, fP.path)
        })
      }
      return {
        manifest: wP,
        files: vP
      }
    }

    function jP(PP, JP) {
      try {
        return new TextDecoder("utf-8", {
          fatal: !0
        }).decode(PP)
      } catch (RP) {
        throw new sP.e("shaderPack:loadNotUtf8", {
          path: JP
        }, {
          cause: RP
        })
      }
    }
  },
  8754: (PP, JP, RP) => {
    RP.r(JP), RP.d(JP, {
      forgetOwnShaderPack: () => ZP,
      forgetShaderPackActiveHint: () => XP,
      isOtherApiVersion: () => WP,
      isShaderPackActive: () => YP,
      loadOwnShaderPack: () => HP,
      pageShaderPackValidationVersion: () => mP,
      reconcileStoredShaderPackHint: () => rP,
      removeShaderPack: () => aP,
      replaceShaderPack: () => DP,
      restoreOwnShaderPack: () => LP,
      saveShaderPack: () => pP,
      saveShaderPackIfNone: () => nP,
      shaderPackNeedsCheck: () => OP,
      storedPackOutcome: () => iP,
      storedShaderPackFiles: () => vP,
      switchShaderPack: () => xP,
      toStoredShaderPack: () => jP
    });
    var AP = RP(5006),
      fP = RP(5002),
      sP = RP(36),
      SP = RP(1170),
      GP = RP(5030),
      lP = RP(5023),
      wP = RP(5037);
    const IP = "shaderPackOwn";
    let gP = null;

    function jP(PP, JP, RP) {
      return {
        manifest: PP.manifest,
        files: (0, AP.y)(PP.files),
        validation: JP,
        ...RP && {
          listing: RP
        }
      }
    }

    function vP(PP) {
      return Object.keys(PP.files).map((JP => ({
        path: JP,
        source: PP.files[JP]
      })))
    }
    let yP = Promise.resolve();

    function zP(PP) {
      const JP = yP.then(PP);
      return yP = JP.catch((() => {})), JP
    }

    function pP(PP, JP) {
      return zP((async () => {
        const RP = await TP(PP, JP);
        return RP && void 0 === PP.preset && await sP.g.removeItem(IP), RP
      }))
    }

    function xP(PP, JP) {
      return zP((async () => {
        const RP = await (0, lP.c)(!0);
        return !(null !== RP && void 0 === RP.preset && !await sP.g.setItem(IP, RP)) && (null === PP ? (await hP(), !0) : TP(PP, JP))
      }))
    }

    function LP(PP) {
      return zP((async () => {
        var JP;
        const RP = null !== (JP = await sP.g.getItem(IP)) && void 0 !== JP ? JP : null;
        return null !== RP && await TP(RP, PP) ? (await sP.g.removeItem(IP), RP) : null
      }))
    }
    async function HP() {
      var PP;
      return null !== (PP = await sP.g.getItem(IP)) && void 0 !== PP ? PP : null
    }

    function ZP() {
      return zP((async () => {
        await sP.g.removeItem(IP)
      }))
    }

    function nP(PP, JP) {
      return zP((async () => null === await (0, lP.c)(!0) && TP(PP, JP)))
    }

    function DP(PP, JP, RP) {
      return zP((async () => JSON.stringify(await (0, lP.c)()) === JSON.stringify(PP) && (null === JP ? (await hP(), !0) : TP(JP, RP))))
    }
    async function TP(PP, JP) {
      const RP = await sP.g.setItem(lP.b, PP);
      return RP && oP(PP, JP), RP
    }
    async function hP() {
      await sP.g.removeItem(lP.b), sP.h.removeItem(SP.b)
    }

    function aP() {
      return zP(hP)
    }

    function YP(PP, JP) {
      return "active" === iP(PP, JP).kind
    }

    function iP(PP, JP) {
      var RP;
      if (null === PP) return {
        kind: "none",
        reason: "nothingStored"
      };
      if (WP(PP)) return {
        kind: "none",
        reason: "otherApiVersion"
      };
      if (!1 === (null === (RP = PP.validation) || void 0 === RP ? void 0 : RP.ok) && (PP.validation.failedInGame || !PP.validation.fromRecheck)) return {
        kind: "none",
        reason: "failedWhenLoaded"
      };
      if (null === JP) return {
        kind: "none",
        reason: "noCompiler"
      };
      const AP = OP(PP, JP);
      return !AP && PP.validation.ok ? {
        kind: "active"
      } : void 0 !== PP.preset ? {
        kind: "none",
        reason: "presetOff"
      } : {
        kind: "blocked",
        messageKey: AP ? "shaderPack:failedUnchecked" : "shaderPack:failedValidation"
      }
    }

    function WP(PP) {
      return !(0, fP.h)(PP.manifest.apiVersion)
    }

    function mP(PP) {
      return gP ??= PP.pC((0, wP.shaderPackTextures)()), gP
    }

    function OP(PP, JP) {
      var RP;
      return (null === (RP = PP.validation) || void 0 === RP ? void 0 : RP.headerVersion) !== mP(JP)
    }

    function rP(PP) {
      return zP((async () => {
        oP(await (0, lP.c)(!0), PP)
      }))
    }

    function XP() {
      return zP((async () => {
        sP.h.removeItem(SP.b)
      }))
    }

    function oP(PP, JP) {
      null !== PP && YP(PP, JP) && !(0, GP.shaderPackPresetTestStopsForcing)(PP) ? sP.h.setItem(SP.b, !0) : sP.h.removeItem(SP.b)
    }
  },
  8746: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => IP,
      e: () => vP,
      f: () => gP
    });
    var AP = RP(8749),
      fP = RP(8754),
      sP = RP(5037),
      SP = RP(5235),
      GP = RP(814);
    const lP = 100,
      wP = ["Not implemented as constant expression", "invalid `switch` case selector value"];

    function IP(PP) {
      var JP;
      const RP = null !== (JP = PP.warnings) && void 0 !== JP ? JP : [],
        AP = PP.errors.length > 0 && 0 === PP.moreErrors && PP.errors.every((PP => null !== PP.file && wP.some((JP => PP.message.includes(JP))) && RP.some((JP => JP.file === PP.file && JP.line === PP.line))));
      return AP ? {
        forWarnings: AP,
        errors: RP,
        warnings: []
      } : {
        forWarnings: AP,
        errors: PP.errors,
        warnings: RP
      }
    }

    function gP(PP, JP, RP) {
      let AP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : yP();
      return jP(PP, PP.gC(JP, (0, sP.shaderPackTextures)()), RP, AP)
    }
    async function jP(PP, JP, RP, AP) {
      if (JP.errors.length > 0) return zP(PP, JP.errors, JP);
      const fP = await async function(PP) {
        try {
          return PP ? await (0, GP.K)(PP) : null
        } catch (JP) {
          return console.error("Couldn't get a WebGPU adapter to validate the shader pack.", JP), null
        }
      }(AP);
      if (!fP) return null;
      if (RP && "blink" === (0, SP.d)()) return zP(PP, [], JP);
      const sP = await async function(PP) {
        try {
          return await PP.requestDevice()
        } catch (JP) {
          return console.error("Couldn't get a WebGPU device to validate the shader pack.", JP), null
        }
      }(fP);
      if (!sP) return null;
      let lP = !1;
      sP.lost.then((() => {
        lP = !0
      }));
      try {
        const RP = await Promise.all(JP.validationModules.map((JP => async function(PP, JP, RP) {
          JP.pushErrorScope("validation");
          const AP = JP.createShaderModule({
              code: RP.code
            }),
            fP = JP.popErrorScope(),
            {
              messages: sP
            } = await AP.getCompilationInfo(),
            SP = sP.filter((PP => "error" === PP.type)).map((JP => PP.mapValidationMessage(RP, JP))),
            GP = await fP;
          GP && 0 === SP.length && SP.push({
            file: null,
            line: 0,
            message: GP.message,
            variants: [RP.key]
          });
          return SP
        }(PP, sP, JP))));
        return lP ? null : zP(PP, PP.MSP(RP.flat()), JP)
      } catch (wP) {
        return console.error("Couldn't validate the shader pack on WebGPU.", wP), null
      } finally {
        sP.destroy()
      }
    }
    async function vP(PP, JP) {
      var RP, SP;
      let GP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => JP.gC((0, fP.storedShaderPackFiles)(PP), (0, sP.shaderPackTextures)());
      if (!(0, fP.shaderPackNeedsCheck)(PP, JP) || (0, fP.isOtherApiVersion)(PP) || null !== (RP = PP.validation) && void 0 !== RP && RP.failedInGame) return PP;
      const lP = await jP(JP, GP(), (0, AP.isShaderPackPreset)(PP.preset), yP());
      if (!lP) return PP;
      const wP = !1 === (null === (SP = PP.validation) || void 0 === SP ? void 0 : SP.ok) && !PP.validation.fromRecheck,
        IP = {
          ...PP,
          validation: wP ? lP : {
            ...lP,
            fromRecheck: !0
          }
        };
      return await (0, fP.replaceShaderPack)(PP, IP, JP) || console.warn("Didn't save the shader pack's validation result: the stored pack changed or couldn't be written"), IP
    }

    function yP() {
      var PP;
      return null !== (PP = navigator.gpu) && void 0 !== PP ? PP : null
    }

    function zP(PP, JP, RP) {
      return {
        headerVersion: (0, fP.pageShaderPackValidationVersion)(PP),
        ok: 0 === JP.length,
        errors: JP.slice(0, lP),
        moreErrors: Math.max(0, JP.length - lP),
        offInStrict: RP.offInStrict,
        warnings: RP.warnings
      }
    }
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);