export const id = 156;
export const ids = [156, 157, 162];
export const modules = {
  8421: (II, RI, sI) => {
    sI.r(RI), sI.d(RI, {
      SHADER_PACK_PRESETS: () => gI,
      isShaderPackPreset: () => MI,
      loadShaderPackPreset: () => OI,
      toStoredPreset: () => lI,
      turnOffFailedPreset: () => cI,
      withCurrentPreset: () => AI
    });
    var WI = sI(8384),
      QI = sI(8425),
      TI = sI(4544),
      eI = sI(811);
    const gI = ["low", "high", "ultra"];

    function MI(II) {
      return gI.includes(II)
    }
    async function OI(II) {
      const {
        PRESET_SOURCES: RI
      } = await sI.e(233).then((() => sI(36364)));
      return (0, WI.e)(RI[II])
    }

    function lI(II, RI, sI) {
      return {
        ...(0, QI.toStoredShaderPack)(II, RI),
        preset: sI
      }
    }
    async function AI(II, RI) {
      var sI;
      if (!MI(II.preset)) return II;
      let WI;
      try {
        WI = lI(await OI(II.preset), null, II.preset)
      } catch (AI) {
        return console.error(`Failed to load shader pack preset ${II.preset}`, AI), II
      }
      const TI = null === (sI = II.validation) || void 0 === sI ? void 0 : sI.failedInGame,
        gI = void 0 !== TI && (!0 === TI || TI.clientBuild !== (0, eI.e)());
      return zI(II, WI) && !gI ? II : await (0, QI.replaceShaderPack)(II, WI, RI) ? WI : (console.warn("Didn't update the shader pack preset: the stored pack changed or couldn't be written"), II)
    }
    async function cI(II) {
      var RI;
      const sI = await (0, TI.h)(!0);
      MI(II.preset) && (null === sI || void 0 === sI ? void 0 : sI.preset) === II.preset && !0 === (null === (RI = sI.validation) || void 0 === RI ? void 0 : RI.ok) && zI(sI, II) && await (0, QI.replaceShaderPack)(sI, {
        ...sI,
        validation: {
          ...sI.validation,
          ok: !1,
          failedInGame: {
            clientBuild: (0, eI.e)()
          }
        }
      }, null)
    }

    function zI(II, RI) {
      const sI = Object.keys(II.files);
      return JSON.stringify(II.manifest) === JSON.stringify(RI.manifest) && sI.length === Object.keys(RI.files).length && sI.every((sI => Object.hasOwn(RI.files, sI) && II.files[sI] === RI.files[sI]))
    }
  },
  8384: (II, RI, sI) => {
    sI.d(RI, {
      c: () => OI,
      e: () => lI
    });
    var WI = sI(4532),
      QI = sI(4527),
      TI = sI(5116);
    const eI = 33554432,
      gI = 1024,
      MI = 65536;
    async function OI(II) {
      const RI = (0, TI.u)(II);
      if (RI) {
        if (RI.size > eI) throw new TI.e("shaderPack:loadZipTooBig", {
          megabytes: String(eI / 1048576)
        });
        return async function(II) {
          return AI((0, TI.k)(II, gI).map((RI => ({
            path: RI.path,
            read: sI => (0, TI.s)(II, RI, sI)
          }))))
        }(new Uint8Array(await RI.arrayBuffer()))
      }
      return AI(II.map((II => ({
        path: (0, TI.o)(II),
        read: RI => async function(II, RI) {
          return II.size > RI ? null : new Uint8Array(await II.arrayBuffer())
        }(II, RI)
      }))))
    }
    async function lI(II) {
      return AI(Object.keys(II).map((RI => {
        const sI = (new TextEncoder).encode(II[RI]);
        return {
          path: RI,
          read: async II => sI.byteLength > II ? null : sI
        }
      })))
    }
    async function AI(II) {
      const RI = function(II) {
          const RI = II.length > 0 ? II[0].path.indexOf("/") : -1;
          if (-1 === RI) return II;
          const sI = II[0].path.slice(0, RI + 1);
          if (!II.every((II => II.path.startsWith(sI)))) return II;
          return II.map((II => ({
            ...II,
            path: II.path.slice(sI.length)
          })))
        }(II.filter((II => !(0, TI.g)(II.path)))),
        sI = RI.filter((II => "pack.json" === II.path.toLowerCase()));
      if (0 === sI.length) throw new TI.e("shaderPack:loadNoManifest");
      if (sI.length > 1) throw new TI.e("shaderPack:loadDuplicateManifest");
      const eI = sI[0],
        gI = await eI.read(MI);
      if (null === gI) throw new TI.e("shaderPack:loadManifestTooBig", {
        kilobytes: String(MI / 1024)
      });
      const OI = function(II) {
          let RI;
          try {
            RI = JSON.parse(II)
          } catch (OI) {
            throw new TI.e("shaderPack:loadManifestNotJson", {
              error: OI.message
            }, {
              cause: OI
            })
          }
          if ("object" !== typeof RI || null === RI || Array.isArray(RI)) throw new TI.e("shaderPack:loadManifestNotObject");
          const {
            apiVersion: sI,
            name: WI,
            author: eI,
            description: gI,
            keepCircleShadows: MI
          } = RI;
          if (void 0 === sI) throw new TI.e("shaderPack:loadNoApiVersion", {
            version: String(QI.b)
          });
          if (!(0, QI.g)(sI)) throw new TI.e("shaderPack:loadWrongApiVersion", {
            packVersion: JSON.stringify(sI),
            version: String(QI.b)
          });
          if ("string" !== typeof WI || "" === WI.trim()) throw new TI.e("shaderPack:loadNoName");
          if (void 0 !== eI && null !== eI && "string" !== typeof eI) throw new TI.e("shaderPack:loadAuthorNotString");
          if (void 0 !== gI && null !== gI && "string" !== typeof gI) throw new TI.e("shaderPack:loadDescriptionNotString");
          if (void 0 !== MI && "boolean" !== typeof MI) throw new TI.e("shaderPack:loadKeepCircleShadowsNotBoolean");
          return {
            apiVersion: sI,
            name: WI,
            author: "string" === typeof eI ? eI : null,
            description: "string" === typeof gI && "" !== gI.trim() ? gI : null,
            keepCircleShadows: !0 === MI
          }
        }(cI(gI, eI.path)),
        lI = RI.filter((II => II.path.toLowerCase().endsWith(".wgsl"))).sort(((II, RI) => (0, WI.n)(II.path, RI.path)));
      if (0 === lI.length) throw new TI.e("shaderPack:loadNoWgsl");
      if (lI.length > WI.e) throw new TI.e("shaderPack:loadTooManyWgsl", {
        count: String(WI.e)
      });
      const AI = lI.find(((II, RI) => RI > 0 && II.path === lI[RI - 1].path));
      if (AI) throw new TI.e("shaderPack:loadDuplicatePath", {
        path: AI.path
      });
      const zI = [];
      let JI = WI.f;
      for (const QI of lI) {
        const II = await QI.read(JI);
        if (null === II) throw new TI.e("shaderPack:loadSourceTooBig", {
          kilobytes: String(WI.f / 1024)
        });
        JI -= II.byteLength, zI.push({
          path: QI.path,
          source: cI(II, QI.path)
        })
      }
      return {
        manifest: OI,
        files: zI
      }
    }

    function cI(II, RI) {
      try {
        return new TextDecoder("utf-8", {
          fatal: !0
        }).decode(II)
      } catch (sI) {
        throw new TI.e("shaderPack:loadNotUtf8", {
          path: RI
        }, {
          cause: sI
        })
      }
    }
  },
  8425: (II, RI, sI) => {
    sI.r(RI), sI.d(RI, {
      forgetOwnShaderPack: () => bI,
      forgetShaderPackActiveHint: () => LI,
      isOtherApiVersion: () => dI,
      isShaderPackActive: () => KI,
      loadOwnShaderPack: () => kI,
      pageShaderPackValidationVersion: () => jI,
      reconcileStoredShaderPackHint: () => ZI,
      removeShaderPack: () => vI,
      replaceShaderPack: () => SI,
      restoreOwnShaderPack: () => EI,
      saveShaderPack: () => XI,
      saveShaderPackIfNone: () => xI,
      shaderPackNeedsCheck: () => nI,
      storedPackOutcome: () => rI,
      storedShaderPackFiles: () => zI,
      switchShaderPack: () => wI,
      toStoredShaderPack: () => cI
    });
    var WI = sI(4532),
      QI = sI(4527),
      TI = sI(43),
      eI = sI(886),
      gI = sI(4553),
      MI = sI(4544),
      OI = sI(4561);
    const lI = "shaderPackOwn";
    let AI = null;

    function cI(II, RI, sI) {
      return {
        manifest: II.manifest,
        files: (0, WI.y)(II.files),
        validation: RI,
        ...sI && {
          listing: sI
        }
      }
    }

    function zI(II) {
      return Object.keys(II.files).map((RI => ({
        path: RI,
        source: II.files[RI]
      })))
    }
    let JI = Promise.resolve();

    function qI(II) {
      const RI = JI.then(II);
      return JI = RI.catch((() => {})), RI
    }

    function XI(II, RI) {
      return qI((async () => {
        const sI = await HI(II, RI);
        return sI && void 0 === II.preset && await TI.i.removeItem(lI), sI
      }))
    }

    function wI(II, RI) {
      return qI((async () => {
        const sI = await (0, MI.h)(!0);
        return !(null !== sI && void 0 === sI.preset && !await TI.i.setItem(lI, sI)) && (null === II ? (await pI(), !0) : HI(II, RI))
      }))
    }

    function EI(II) {
      return qI((async () => {
        var RI;
        const sI = null !== (RI = await TI.i.getItem(lI)) && void 0 !== RI ? RI : null;
        return null !== sI && await HI(sI, II) ? (await TI.i.removeItem(lI), sI) : null
      }))
    }
    async function kI() {
      var II;
      return null !== (II = await TI.i.getItem(lI)) && void 0 !== II ? II : null
    }

    function bI() {
      return qI((async () => {
        await TI.i.removeItem(lI)
      }))
    }

    function xI(II, RI) {
      return qI((async () => null === await (0, MI.h)(!0) && HI(II, RI)))
    }

    function SI(II, RI, sI) {
      return qI((async () => JSON.stringify(await (0, MI.h)()) === JSON.stringify(II) && (null === RI ? (await pI(), !0) : HI(RI, sI))))
    }
    async function HI(II, RI) {
      const sI = await TI.i.setItem(MI.e, II);
      return sI && CI(II, RI), sI
    }
    async function pI() {
      await TI.i.removeItem(MI.e), TI.j.removeItem(eI.b)
    }

    function vI() {
      return qI(pI)
    }

    function KI(II, RI) {
      return "active" === rI(II, RI).kind
    }

    function rI(II, RI) {
      var sI;
      if (null === II) return {
        kind: "none",
        reason: "nothingStored"
      };
      if (dI(II)) return {
        kind: "none",
        reason: "otherApiVersion"
      };
      if (!1 === (null === (sI = II.validation) || void 0 === sI ? void 0 : sI.ok) && (II.validation.failedInGame || !II.validation.fromRecheck)) return {
        kind: "none",
        reason: "failedWhenLoaded"
      };
      if (null === RI) return {
        kind: "none",
        reason: "noCompiler"
      };
      const WI = nI(II, RI);
      return !WI && II.validation.ok ? {
        kind: "active"
      } : void 0 !== II.preset ? {
        kind: "none",
        reason: "presetOff"
      } : {
        kind: "blocked",
        messageKey: WI ? "shaderPack:failedUnchecked" : "shaderPack:failedValidation"
      }
    }

    function dI(II) {
      return !(0, QI.g)(II.manifest.apiVersion)
    }

    function jI(II) {
      return AI ??= II.pY((0, OI.shaderPackTextures)()), AI
    }

    function nI(II, RI) {
      var sI;
      return (null === (sI = II.validation) || void 0 === sI ? void 0 : sI.headerVersion) !== jI(RI)
    }

    function ZI(II) {
      return qI((async () => {
        CI(await (0, MI.h)(!0), II)
      }))
    }

    function LI() {
      return qI((async () => {
        TI.j.removeItem(eI.b)
      }))
    }

    function CI(II, RI) {
      null !== II && KI(II, RI) && !(0, gI.shaderPackPresetTestStopsForcing)(II) ? TI.j.setItem(eI.b, !0) : TI.j.removeItem(eI.b)
    }
  },
  8413: (II, RI, sI) => {
    sI.d(RI, {
      e: () => AI,
      i: () => OI
    });
    var WI = sI(8421),
      QI = sI(8425),
      TI = sI(4561),
      eI = sI(4770),
      gI = sI(145);
    const MI = 100;

    function OI(II, RI, sI) {
      let WI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : cI();
      return lI(II, II.bY(RI, (0, TI.shaderPackTextures)()), sI, WI)
    }
    async function lI(II, RI, sI, WI) {
      if (RI.errors.length > 0) return zI(II, RI.errors, RI.offInStrict);
      const QI = await async function(II) {
        try {
          return II ? await (0, gI.F)(II) : null
        } catch (RI) {
          return console.error("Couldn't get a WebGPU adapter to validate the shader pack.", RI), null
        }
      }(WI);
      if (!QI) return null;
      if (sI && "blink" === (0, eI.b)()) return zI(II, [], RI.offInStrict);
      const TI = await async function(II) {
        try {
          return await II.requestDevice()
        } catch (RI) {
          return console.error("Couldn't get a WebGPU device to validate the shader pack.", RI), null
        }
      }(QI);
      if (!TI) return null;
      let MI = !1;
      TI.lost.then((() => {
        MI = !0
      }));
      try {
        const sI = await Promise.all(RI.validationModules.map((RI => async function(II, RI, sI) {
          RI.pushErrorScope("validation");
          const WI = RI.createShaderModule({
              code: sI.code
            }),
            QI = RI.popErrorScope(),
            {
              messages: TI
            } = await WI.getCompilationInfo(),
            eI = TI.filter((II => "error" === II.type)).map((RI => II.mapValidationMessage(sI, RI))),
            gI = await QI;
          gI && 0 === eI.length && eI.push({
            file: null,
            line: 0,
            message: gI.message,
            variants: [sI.key]
          });
          return eI
        }(II, TI, RI))));
        return MI ? null : zI(II, II.ReI(sI.flat()), RI.offInStrict)
      } catch (OI) {
        return console.error("Couldn't validate the shader pack on WebGPU.", OI), null
      } finally {
        TI.destroy()
      }
    }
    async function AI(II, RI) {
      var sI, eI;
      let gI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => RI.bY((0, QI.storedShaderPackFiles)(II), (0, TI.shaderPackTextures)());
      if (!(0, QI.shaderPackNeedsCheck)(II, RI) || (0, QI.isOtherApiVersion)(II) || null !== (sI = II.validation) && void 0 !== sI && sI.failedInGame) return II;
      const MI = await lI(RI, gI(), (0, WI.isShaderPackPreset)(II.preset), cI());
      if (!MI) return II;
      const OI = !1 === (null === (eI = II.validation) || void 0 === eI ? void 0 : eI.ok) && !II.validation.fromRecheck,
        AI = {
          ...II,
          validation: OI ? MI : {
            ...MI,
            fromRecheck: !0
          }
        };
      return await (0, QI.replaceShaderPack)(II, AI, RI) || console.warn("Didn't save the shader pack's validation result: the stored pack changed or couldn't be written"), AI
    }

    function cI() {
      var II;
      return null !== (II = navigator.gpu) && void 0 !== II ? II : null
    }

    function zI(II, RI, sI) {
      return {
        headerVersion: (0, QI.pageShaderPackValidationVersion)(II),
        ok: 0 === RI.length,
        errors: RI.slice(0, MI),
        moreErrors: Math.max(0, RI.length - MI),
        offInStrict: sI
      }
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);