export const id = 161;
export const ids = [161, 162, 167];
export const modules = {
  9138: (NN, nN, eN) => {
    eN.r(nN), eN.d(nN, {
      SHADER_PACK_PRESETS: () => KN,
      isShaderPackPreset: () => HN,
      loadShaderPackPreset: () => FN,
      toStoredPreset: () => fN,
      turnOffFailedPreset: () => dN,
      withCurrentPreset: () => rN
    });
    var tN = eN(9097),
      ON = eN(9140),
      VN = eN(5300),
      uN = eN(1087);
    const KN = ["low", "high", "ultra"];

    function HN(NN) {
      return KN.includes(NN)
    }
    async function FN(NN) {
      const {
        PRESET_SOURCES: nN
      } = await eN.e(242).then((() => eN(37196)));
      return (0, tN.g)(nN[NN])
    }

    function fN(NN, nN, eN) {
      return {
        ...(0, ON.toStoredShaderPack)(NN, nN),
        preset: eN
      }
    }
    async function rN(NN, nN) {
      var eN;
      if (!HN(NN.preset)) return NN;
      let tN;
      try {
        tN = fN(await FN(NN.preset), null, NN.preset)
      } catch (rN) {
        return console.error(`Failed to load shader pack preset ${NN.preset}`, rN), NN
      }
      const VN = null === (eN = NN.validation) || void 0 === eN ? void 0 : eN.failedInGame,
        KN = void 0 !== VN && (!0 === VN || VN.clientBuild !== (0, uN.f)());
      return LN(NN, tN) && !KN ? NN : await (0, ON.replaceShaderPack)(NN, tN, nN) ? tN : (console.warn("Didn't update the shader pack preset: the stored pack changed or couldn't be written"), NN)
    }
    async function dN(NN) {
      var nN;
      const eN = await (0, VN.e)(!0);
      HN(NN.preset) && (null === eN || void 0 === eN ? void 0 : eN.preset) === NN.preset && !0 === (null === (nN = eN.validation) || void 0 === nN ? void 0 : nN.ok) && LN(eN, NN) && await (0, ON.replaceShaderPack)(eN, {
        ...eN,
        validation: {
          ...eN.validation,
          ok: !1,
          failedInGame: {
            clientBuild: (0, uN.f)()
          }
        }
      }, null)
    }

    function LN(NN, nN) {
      const eN = Object.keys(NN.files);
      return JSON.stringify(NN.manifest) === JSON.stringify(nN.manifest) && eN.length === Object.keys(nN.files).length && eN.every((eN => Object.hasOwn(nN.files, eN) && NN.files[eN] === nN.files[eN]))
    }
  },
  9097: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => FN,
      g: () => fN
    });
    var tN = eN(5292),
      ON = eN(5290),
      VN = eN(5641);
    const uN = 33554432,
      KN = 1024,
      HN = 65536;
    async function FN(NN) {
      const nN = (0, VN.k)(NN);
      if (nN) {
        if (nN.size > uN) throw new VN.b("shaderPack:loadZipTooBig", {
          megabytes: String(uN / 1048576)
        });
        return async function(NN) {
          return rN((0, VN.d)(NN, KN).map((nN => ({
            path: nN.path,
            read: eN => (0, VN.h)(NN, nN, eN)
          }))))
        }(new Uint8Array(await nN.arrayBuffer()))
      }
      return rN(NN.map((NN => ({
        path: (0, VN.g)(NN),
        read: nN => async function(NN, nN) {
          return NN.size > nN ? null : new Uint8Array(await NN.arrayBuffer())
        }(NN, nN)
      }))))
    }
    async function fN(NN) {
      return rN(Object.keys(NN).map((nN => {
        const eN = (new TextEncoder).encode(NN[nN]);
        return {
          path: nN,
          read: async NN => eN.byteLength > NN ? null : eN
        }
      })))
    }
    async function rN(NN) {
      const nN = function(NN) {
          const nN = NN.length > 0 ? NN[0].path.indexOf("/") : -1;
          if (-1 === nN) return NN;
          const eN = NN[0].path.slice(0, nN + 1);
          if (!NN.every((NN => NN.path.startsWith(eN)))) return NN;
          return NN.map((NN => ({
            ...NN,
            path: NN.path.slice(eN.length)
          })))
        }(NN.filter((NN => !(0, VN.c)(NN.path)))),
        eN = nN.filter((NN => "pack.json" === NN.path.toLowerCase()));
      if (0 === eN.length) throw new VN.b("shaderPack:loadNoManifest");
      if (eN.length > 1) throw new VN.b("shaderPack:loadDuplicateManifest");
      const uN = eN[0],
        KN = await uN.read(HN);
      if (null === KN) throw new VN.b("shaderPack:loadManifestTooBig", {
        kilobytes: String(HN / 1024)
      });
      const FN = function(NN) {
          let nN;
          try {
            nN = JSON.parse(NN)
          } catch (FN) {
            throw new VN.b("shaderPack:loadManifestNotJson", {
              error: FN.message
            }, {
              cause: FN
            })
          }
          if ("object" !== typeof nN || null === nN || Array.isArray(nN)) throw new VN.b("shaderPack:loadManifestNotObject");
          const {
            apiVersion: eN,
            name: tN,
            author: uN,
            description: KN,
            keepCircleShadows: HN
          } = nN;
          if (void 0 === eN) throw new VN.b("shaderPack:loadNoApiVersion", {
            version: String(ON.b)
          });
          if (!(0, ON.e)(eN)) throw new VN.b("shaderPack:loadWrongApiVersion", {
            packVersion: JSON.stringify(eN),
            version: String(ON.b)
          });
          if ("string" !== typeof tN || "" === tN.trim()) throw new VN.b("shaderPack:loadNoName");
          if (void 0 !== uN && null !== uN && "string" !== typeof uN) throw new VN.b("shaderPack:loadAuthorNotString");
          if (void 0 !== KN && null !== KN && "string" !== typeof KN) throw new VN.b("shaderPack:loadDescriptionNotString");
          if (void 0 !== HN && "boolean" !== typeof HN) throw new VN.b("shaderPack:loadKeepCircleShadowsNotBoolean");
          return {
            apiVersion: eN,
            name: tN,
            author: "string" === typeof uN ? uN : null,
            description: "string" === typeof KN && "" !== KN.trim() ? KN : null,
            keepCircleShadows: !0 === HN
          }
        }(dN(KN, uN.path)),
        fN = nN.filter((NN => NN.path.toLowerCase().endsWith(".wgsl"))).sort(((NN, nN) => (0, tN.m)(NN.path, nN.path)));
      if (0 === fN.length) throw new VN.b("shaderPack:loadNoWgsl");
      if (fN.length > tN.d) throw new VN.b("shaderPack:loadTooManyWgsl", {
        count: String(tN.d)
      });
      const rN = fN.find(((NN, nN) => nN > 0 && NN.path === fN[nN - 1].path));
      if (rN) throw new VN.b("shaderPack:loadDuplicatePath", {
        path: rN.path
      });
      const LN = [];
      let BN = tN.g;
      for (const ON of fN) {
        const NN = await ON.read(BN);
        if (null === NN) throw new VN.b("shaderPack:loadSourceTooBig", {
          kilobytes: String(tN.g / 1024)
        });
        BN -= NN.byteLength, LN.push({
          path: ON.path,
          source: dN(NN, ON.path)
        })
      }
      return {
        manifest: FN,
        files: LN
      }
    }

    function dN(NN, nN) {
      try {
        return new TextDecoder("utf-8", {
          fatal: !0
        }).decode(NN)
      } catch (eN) {
        throw new VN.b("shaderPack:loadNotUtf8", {
          path: nN
        }, {
          cause: eN
        })
      }
    }
  },
  9140: (NN, nN, eN) => {
    eN.r(nN), eN.d(nN, {
      forgetOwnShaderPack: () => YN,
      forgetShaderPackActiveHint: () => CN,
      isOtherApiVersion: () => sN,
      isShaderPackActive: () => bN,
      loadOwnShaderPack: () => XN,
      pageShaderPackValidationVersion: () => cN,
      reconcileStoredShaderPackHint: () => yN,
      removeShaderPack: () => ZN,
      replaceShaderPack: () => JN,
      restoreOwnShaderPack: () => RN,
      saveShaderPack: () => TN,
      saveShaderPackIfNone: () => gN,
      shaderPackNeedsCheck: () => oN,
      storedPackOutcome: () => GN,
      storedShaderPackFiles: () => LN,
      switchShaderPack: () => hN,
      toStoredShaderPack: () => dN
    });
    var tN = eN(5292),
      ON = eN(5290),
      VN = eN(40),
      uN = eN(1160),
      KN = eN(5303),
      HN = eN(5300),
      FN = eN(5307);
    const fN = "shaderPackOwn";
    let rN = null;

    function dN(NN, nN, eN) {
      return {
        manifest: NN.manifest,
        files: (0, tN.v)(NN.files),
        validation: nN,
        ...eN && {
          listing: eN
        }
      }
    }

    function LN(NN) {
      return Object.keys(NN.files).map((nN => ({
        path: nN,
        source: NN.files[nN]
      })))
    }
    let BN = Promise.resolve();

    function jN(NN) {
      const nN = BN.then(NN);
      return BN = nN.catch((() => {})), nN
    }

    function TN(NN, nN) {
      return jN((async () => {
        const eN = await iN(NN, nN);
        return eN && void 0 === NN.preset && await VN.e.removeItem(fN), eN
      }))
    }

    function hN(NN, nN) {
      return jN((async () => {
        const eN = await (0, HN.e)(!0);
        return !(null !== eN && void 0 === eN.preset && !await VN.e.setItem(fN, eN)) && (null === NN ? (await wN(), !0) : iN(NN, nN))
      }))
    }

    function RN(NN) {
      return jN((async () => {
        var nN;
        const eN = null !== (nN = await VN.e.getItem(fN)) && void 0 !== nN ? nN : null;
        return null !== eN && await iN(eN, NN) ? (await VN.e.removeItem(fN), eN) : null
      }))
    }
    async function XN() {
      var NN;
      return null !== (NN = await VN.e.getItem(fN)) && void 0 !== NN ? NN : null
    }

    function YN() {
      return jN((async () => {
        await VN.e.removeItem(fN)
      }))
    }

    function gN(NN, nN) {
      return jN((async () => null === await (0, HN.e)(!0) && iN(NN, nN)))
    }

    function JN(NN, nN, eN) {
      return jN((async () => JSON.stringify(await (0, HN.e)()) === JSON.stringify(NN) && (null === nN ? (await wN(), !0) : iN(nN, eN))))
    }
    async function iN(NN, nN) {
      const eN = await VN.e.setItem(HN.c, NN);
      return eN && MN(NN, nN), eN
    }
    async function wN() {
      await VN.e.removeItem(HN.c), VN.h.removeItem(uN.e)
    }

    function ZN() {
      return jN(wN)
    }

    function bN(NN, nN) {
      return "active" === GN(NN, nN).kind
    }

    function GN(NN, nN) {
      var eN;
      if (null === NN) return {
        kind: "none",
        reason: "nothingStored"
      };
      if (sN(NN)) return {
        kind: "none",
        reason: "otherApiVersion"
      };
      if (!1 === (null === (eN = NN.validation) || void 0 === eN ? void 0 : eN.ok) && (NN.validation.failedInGame || !NN.validation.fromRecheck)) return {
        kind: "none",
        reason: "failedWhenLoaded"
      };
      if (null === nN) return {
        kind: "none",
        reason: "noCompiler"
      };
      const tN = oN(NN, nN);
      return !tN && NN.validation.ok ? {
        kind: "active"
      } : void 0 !== NN.preset ? {
        kind: "none",
        reason: "presetOff"
      } : {
        kind: "blocked",
        messageKey: tN ? "shaderPack:failedUnchecked" : "shaderPack:failedValidation"
      }
    }

    function sN(NN) {
      return !(0, ON.e)(NN.manifest.apiVersion)
    }

    function cN(NN) {
      return rN ??= NN.Jm((0, FN.shaderPackTextures)()), rN
    }

    function oN(NN, nN) {
      var eN;
      return (null === (eN = NN.validation) || void 0 === eN ? void 0 : eN.headerVersion) !== cN(nN)
    }

    function yN(NN) {
      return jN((async () => {
        MN(await (0, HN.e)(!0), NN)
      }))
    }

    function CN() {
      return jN((async () => {
        VN.h.removeItem(uN.e)
      }))
    }

    function MN(NN, nN) {
      null !== NN && bN(NN, nN) && !(0, KN.shaderPackPresetTestStopsForcing)(NN) ? VN.h.setItem(uN.e, !0) : VN.h.removeItem(uN.e)
    }
  },
  9130: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => fN,
      g: () => LN,
      i: () => rN
    });
    var tN = eN(9138),
      ON = eN(9140),
      VN = eN(5307),
      uN = eN(5533),
      KN = eN(796);
    const HN = 100,
      FN = ["Not implemented as constant expression", "invalid `switch` case selector value"];

    function fN(NN) {
      var nN;
      const eN = null !== (nN = NN.warnings) && void 0 !== nN ? nN : [],
        tN = NN.errors.length > 0 && 0 === NN.moreErrors && NN.errors.every((NN => null !== NN.file && FN.some((nN => NN.message.includes(nN))) && eN.some((nN => nN.file === NN.file && nN.line === NN.line))));
      return tN ? {
        forWarnings: tN,
        errors: eN,
        warnings: []
      } : {
        forWarnings: tN,
        errors: NN.errors,
        warnings: eN
      }
    }

    function rN(NN, nN, eN) {
      let tN = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : BN();
      return dN(NN, NN.Tm(nN, (0, VN.shaderPackTextures)()), eN, tN)
    }
    async function dN(NN, nN, eN, tN) {
      if (nN.errors.length > 0) return jN(NN, nN.errors, nN);
      const ON = await async function(NN) {
        try {
          return NN ? await (0, KN.x)(NN) : null
        } catch (nN) {
          return console.error("Couldn't get a WebGPU adapter to validate the shader pack.", nN), null
        }
      }(tN);
      if (!ON) return null;
      if (eN && "blink" === (0, uN.b)()) return jN(NN, [], nN);
      const VN = await async function(NN) {
        try {
          return await NN.requestDevice()
        } catch (nN) {
          return console.error("Couldn't get a WebGPU device to validate the shader pack.", nN), null
        }
      }(ON);
      if (!VN) return null;
      let HN = !1;
      VN.lost.then((() => {
        HN = !0
      }));
      try {
        const eN = await Promise.all(nN.validationModules.map((nN => async function(NN, nN, eN) {
          nN.pushErrorScope("validation");
          const tN = nN.createShaderModule({
              code: eN.code
            }),
            ON = nN.popErrorScope(),
            {
              messages: VN
            } = await tN.getCompilationInfo(),
            uN = VN.filter((NN => "error" === NN.type)).map((nN => NN.mapValidationMessage(eN, nN))),
            KN = await ON;
          KN && 0 === uN.length && uN.push({
            file: null,
            line: 0,
            message: KN.message,
            variants: [eN.key]
          });
          return uN
        }(NN, VN, nN))));
        return HN ? null : jN(NN, NN.vuN(eN.flat()), nN)
      } catch (FN) {
        return console.error("Couldn't validate the shader pack on WebGPU.", FN), null
      } finally {
        VN.destroy()
      }
    }
    async function LN(NN, nN) {
      var eN, uN;
      let KN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => nN.Tm((0, ON.storedShaderPackFiles)(NN), (0, VN.shaderPackTextures)());
      if (!(0, ON.shaderPackNeedsCheck)(NN, nN) || (0, ON.isOtherApiVersion)(NN) || null !== (eN = NN.validation) && void 0 !== eN && eN.failedInGame) return NN;
      const HN = await dN(nN, KN(), (0, tN.isShaderPackPreset)(NN.preset), BN());
      if (!HN) return NN;
      const FN = !1 === (null === (uN = NN.validation) || void 0 === uN ? void 0 : uN.ok) && !NN.validation.fromRecheck,
        fN = {
          ...NN,
          validation: FN ? HN : {
            ...HN,
            fromRecheck: !0
          }
        };
      return await (0, ON.replaceShaderPack)(NN, fN, nN) || console.warn("Didn't save the shader pack's validation result: the stored pack changed or couldn't be written"), fN
    }

    function BN() {
      var NN;
      return null !== (NN = navigator.gpu) && void 0 !== NN ? NN : null
    }

    function jN(NN, nN, eN) {
      return {
        headerVersion: (0, ON.pageShaderPackValidationVersion)(NN),
        ok: 0 === nN.length,
        errors: nN.slice(0, HN),
        moreErrors: Math.max(0, nN.length - HN),
        offInStrict: eN.offInStrict,
        warnings: eN.warnings
      }
    }
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);