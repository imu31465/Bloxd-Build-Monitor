export const id = 156;
export const ids = [156, 157, 162];
export const modules = {
  8456: (FF, cF, IF) => {
    IF.r(cF), IF.d(cF, {
      SHADER_PACK_PRESETS: () => iF,
      isShaderPackPreset: () => bF,
      loadShaderPackPreset: () => oF,
      toStoredPreset: () => rF,
      turnOffFailedPreset: () => kF,
      withCurrentPreset: () => GF
    });
    var KF = IF(8413),
      sF = IF(8463),
      AF = IF(4461),
      uF = IF(1062);
    const iF = ["low", "high", "ultra"];

    function bF(FF) {
      return iF.includes(FF)
    }
    async function oF(FF) {
      const {
        PRESET_SOURCES: cF
      } = await IF.e(233).then((() => IF(36201)));
      return (0, KF.f)(cF[FF])
    }

    function rF(FF, cF, IF) {
      return {
        ...(0, sF.toStoredShaderPack)(FF, cF),
        preset: IF
      }
    }
    async function GF(FF, cF) {
      var IF;
      if (!bF(FF.preset)) return FF;
      let KF;
      try {
        KF = rF(await oF(FF.preset), null, FF.preset)
      } catch (GF) {
        return console.error(`Failed to load shader pack preset ${FF.preset}`, GF), FF
      }
      const AF = null === (IF = FF.validation) || void 0 === IF ? void 0 : IF.failedInGame,
        iF = void 0 !== AF && (!0 === AF || AF.clientBuild !== (0, uF.g)());
      return QF(FF, KF) && !iF ? FF : await (0, sF.replaceShaderPack)(FF, KF, cF) ? KF : (console.warn("Didn't update the shader pack preset: the stored pack changed or couldn't be written"), FF)
    }
    async function kF(FF) {
      var cF;
      const IF = await (0, AF.i)(!0);
      bF(FF.preset) && (null === IF || void 0 === IF ? void 0 : IF.preset) === FF.preset && !0 === (null === (cF = IF.validation) || void 0 === cF ? void 0 : cF.ok) && QF(IF, FF) && await (0, sF.replaceShaderPack)(IF, {
        ...IF,
        validation: {
          ...IF.validation,
          ok: !1,
          failedInGame: {
            clientBuild: (0, uF.g)()
          }
        }
      }, null)
    }

    function QF(FF, cF) {
      const IF = Object.keys(FF.files);
      return JSON.stringify(FF.manifest) === JSON.stringify(cF.manifest) && IF.length === Object.keys(cF.files).length && IF.every((IF => Object.hasOwn(cF.files, IF) && FF.files[IF] === cF.files[IF]))
    }
  },
  8413: (FF, cF, IF) => {
    IF.d(cF, {
      c: () => oF,
      f: () => rF
    });
    var KF = IF(4446),
      sF = IF(4443),
      AF = IF(4980);
    const uF = 33554432,
      iF = 1024,
      bF = 65536;
    async function oF(FF) {
      const cF = (0, AF.q)(FF);
      if (cF) {
        if (cF.size > uF) throw new AF.e("shaderPack:loadZipTooBig", {
          megabytes: String(uF / 1048576)
        });
        return async function(FF) {
          return GF((0, AF.j)(FF, iF).map((cF => ({
            path: cF.path,
            read: IF => (0, AF.n)(FF, cF, IF)
          }))))
        }(new Uint8Array(await cF.arrayBuffer()))
      }
      return GF(FF.map((FF => ({
        path: (0, AF.l)(FF),
        read: cF => async function(FF, cF) {
          return FF.size > cF ? null : new Uint8Array(await FF.arrayBuffer())
        }(FF, cF)
      }))))
    }
    async function rF(FF) {
      return GF(Object.keys(FF).map((cF => {
        const IF = (new TextEncoder).encode(FF[cF]);
        return {
          path: cF,
          read: async FF => IF.byteLength > FF ? null : IF
        }
      })))
    }
    async function GF(FF) {
      const cF = function(FF) {
          const cF = FF.length > 0 ? FF[0].path.indexOf("/") : -1;
          if (-1 === cF) return FF;
          const IF = FF[0].path.slice(0, cF + 1);
          if (!FF.every((FF => FF.path.startsWith(IF)))) return FF;
          return FF.map((FF => ({
            ...FF,
            path: FF.path.slice(IF.length)
          })))
        }(FF.filter((FF => !(0, AF.f)(FF.path)))),
        IF = cF.filter((FF => "pack.json" === FF.path.toLowerCase()));
      if (0 === IF.length) throw new AF.e("shaderPack:loadNoManifest");
      if (IF.length > 1) throw new AF.e("shaderPack:loadDuplicateManifest");
      const uF = IF[0],
        iF = await uF.read(bF);
      if (null === iF) throw new AF.e("shaderPack:loadManifestTooBig", {
        kilobytes: String(bF / 1024)
      });
      const oF = function(FF) {
          let cF;
          try {
            cF = JSON.parse(FF)
          } catch (oF) {
            throw new AF.e("shaderPack:loadManifestNotJson", {
              error: oF.message
            }, {
              cause: oF
            })
          }
          if ("object" !== typeof cF || null === cF || Array.isArray(cF)) throw new AF.e("shaderPack:loadManifestNotObject");
          const {
            apiVersion: IF,
            name: KF,
            author: uF,
            description: iF,
            keepCircleShadows: bF
          } = cF;
          if (void 0 === IF) throw new AF.e("shaderPack:loadNoApiVersion", {
            version: String(sF.e)
          });
          if (!(0, sF.i)(IF)) throw new AF.e("shaderPack:loadWrongApiVersion", {
            packVersion: JSON.stringify(IF),
            version: String(sF.e)
          });
          if ("string" !== typeof KF || "" === KF.trim()) throw new AF.e("shaderPack:loadNoName");
          if (void 0 !== uF && null !== uF && "string" !== typeof uF) throw new AF.e("shaderPack:loadAuthorNotString");
          if (void 0 !== iF && null !== iF && "string" !== typeof iF) throw new AF.e("shaderPack:loadDescriptionNotString");
          if (void 0 !== bF && "boolean" !== typeof bF) throw new AF.e("shaderPack:loadKeepCircleShadowsNotBoolean");
          return {
            apiVersion: IF,
            name: KF,
            author: "string" === typeof uF ? uF : null,
            description: "string" === typeof iF && "" !== iF.trim() ? iF : null,
            keepCircleShadows: !0 === bF
          }
        }(kF(iF, uF.path)),
        rF = cF.filter((FF => FF.path.toLowerCase().endsWith(".wgsl"))).sort(((FF, cF) => (0, KF.n)(FF.path, cF.path)));
      if (0 === rF.length) throw new AF.e("shaderPack:loadNoWgsl");
      if (rF.length > KF.e) throw new AF.e("shaderPack:loadTooManyWgsl", {
        count: String(KF.e)
      });
      const GF = rF.find(((FF, cF) => cF > 0 && FF.path === rF[cF - 1].path));
      if (GF) throw new AF.e("shaderPack:loadDuplicatePath", {
        path: GF.path
      });
      const QF = [];
      let YF = KF.i;
      for (const sF of rF) {
        const FF = await sF.read(YF);
        if (null === FF) throw new AF.e("shaderPack:loadSourceTooBig", {
          kilobytes: String(KF.i / 1024)
        });
        YF -= FF.byteLength, QF.push({
          path: sF.path,
          source: kF(FF, sF.path)
        })
      }
      return {
        manifest: oF,
        files: QF
      }
    }

    function kF(FF, cF) {
      try {
        return new TextDecoder("utf-8", {
          fatal: !0
        }).decode(FF)
      } catch (IF) {
        throw new AF.e("shaderPack:loadNotUtf8", {
          path: cF
        }, {
          cause: IF
        })
      }
    }
  },
  8463: (FF, cF, IF) => {
    IF.r(cF), IF.d(cF, {
      forgetOwnShaderPack: () => tF,
      forgetShaderPackActiveHint: () => PF,
      isOtherApiVersion: () => CF,
      isShaderPackActive: () => DF,
      loadOwnShaderPack: () => VF,
      pageShaderPackValidationVersion: () => xF,
      reconcileStoredShaderPackHint: () => qF,
      removeShaderPack: () => eF,
      replaceShaderPack: () => pF,
      restoreOwnShaderPack: () => SF,
      saveShaderPack: () => BF,
      saveShaderPackIfNone: () => RF,
      shaderPackNeedsCheck: () => aF,
      storedPackOutcome: () => LF,
      storedShaderPackFiles: () => QF,
      switchShaderPack: () => JF,
      toStoredShaderPack: () => kF
    });
    var KF = IF(4446),
      sF = IF(4443),
      AF = IF(49),
      uF = IF(1138),
      iF = IF(4470),
      bF = IF(4461),
      oF = IF(4476);
    const rF = "shaderPackOwn";
    let GF = null;

    function kF(FF, cF, IF) {
      return {
        manifest: FF.manifest,
        files: (0, KF.u)(FF.files),
        validation: cF,
        ...IF && {
          listing: IF
        }
      }
    }

    function QF(FF) {
      return Object.keys(FF.files).map((cF => ({
        path: cF,
        source: FF.files[cF]
      })))
    }
    let YF = Promise.resolve();

    function zF(FF) {
      const cF = YF.then(FF);
      return YF = cF.catch((() => {})), cF
    }

    function BF(FF, cF) {
      return zF((async () => {
        const IF = await fF(FF, cF);
        return IF && void 0 === FF.preset && await AF.e.removeItem(rF), IF
      }))
    }

    function JF(FF, cF) {
      return zF((async () => {
        const IF = await (0, bF.i)(!0);
        return !(null !== IF && void 0 === IF.preset && !await AF.e.setItem(rF, IF)) && (null === FF ? (await MF(), !0) : fF(FF, cF))
      }))
    }

    function SF(FF) {
      return zF((async () => {
        var cF;
        const IF = null !== (cF = await AF.e.getItem(rF)) && void 0 !== cF ? cF : null;
        return null !== IF && await fF(IF, FF) ? (await AF.e.removeItem(rF), IF) : null
      }))
    }
    async function VF() {
      var FF;
      return null !== (FF = await AF.e.getItem(rF)) && void 0 !== FF ? FF : null
    }

    function tF() {
      return zF((async () => {
        await AF.e.removeItem(rF)
      }))
    }

    function RF(FF, cF) {
      return zF((async () => null === await (0, bF.i)(!0) && fF(FF, cF)))
    }

    function pF(FF, cF, IF) {
      return zF((async () => JSON.stringify(await (0, bF.i)()) === JSON.stringify(FF) && (null === cF ? (await MF(), !0) : fF(cF, IF))))
    }
    async function fF(FF, cF) {
      const IF = await AF.e.setItem(bF.e, FF);
      return IF && TF(FF, cF), IF
    }
    async function MF() {
      await AF.e.removeItem(bF.e), AF.g.removeItem(uF.b)
    }

    function eF() {
      return zF(MF)
    }

    function DF(FF, cF) {
      return "active" === LF(FF, cF).kind
    }

    function LF(FF, cF) {
      var IF;
      if (null === FF) return {
        kind: "none",
        reason: "nothingStored"
      };
      if (CF(FF)) return {
        kind: "none",
        reason: "otherApiVersion"
      };
      if (!1 === (null === (IF = FF.validation) || void 0 === IF ? void 0 : IF.ok) && (FF.validation.failedInGame || !FF.validation.fromRecheck)) return {
        kind: "none",
        reason: "failedWhenLoaded"
      };
      if (null === cF) return {
        kind: "none",
        reason: "noCompiler"
      };
      const KF = aF(FF, cF);
      return !KF && FF.validation.ok ? {
        kind: "active"
      } : void 0 !== FF.preset ? {
        kind: "none",
        reason: "presetOff"
      } : {
        kind: "blocked",
        messageKey: KF ? "shaderPack:failedUnchecked" : "shaderPack:failedValidation"
      }
    }

    function CF(FF) {
      return !(0, sF.i)(FF.manifest.apiVersion)
    }

    function xF(FF) {
      return GF ??= FF.HZ((0, oF.shaderPackTextures)()), GF
    }

    function aF(FF, cF) {
      var IF;
      return (null === (IF = FF.validation) || void 0 === IF ? void 0 : IF.headerVersion) !== xF(cF)
    }

    function qF(FF) {
      return zF((async () => {
        TF(await (0, bF.i)(!0), FF)
      }))
    }

    function PF() {
      return zF((async () => {
        AF.g.removeItem(uF.b)
      }))
    }

    function TF(FF, cF) {
      null !== FF && DF(FF, cF) && !(0, iF.shaderPackPresetTestStopsForcing)(FF) ? AF.g.setItem(uF.b, !0) : AF.g.removeItem(uF.b)
    }
  },
  8449: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => rF,
      h: () => QF,
      i: () => GF
    });
    var KF = IF(8456),
      sF = IF(8463),
      AF = IF(4476),
      uF = IF(4695),
      iF = IF(789);
    const bF = 100,
      oF = ["Not implemented as constant expression", "invalid `switch` case selector value"];

    function rF(FF) {
      var cF;
      const IF = null !== (cF = FF.warnings) && void 0 !== cF ? cF : [],
        KF = FF.errors.length > 0 && 0 === FF.moreErrors && FF.errors.every((FF => null !== FF.file && oF.some((cF => FF.message.includes(cF))) && IF.some((cF => cF.file === FF.file && cF.line === FF.line))));
      return KF ? {
        forWarnings: KF,
        errors: IF,
        warnings: []
      } : {
        forWarnings: KF,
        errors: FF.errors,
        warnings: IF
      }
    }

    function GF(FF, cF, IF) {
      let KF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : YF();
      return kF(FF, FF.bZ(cF, (0, AF.shaderPackTextures)()), IF, KF)
    }
    async function kF(FF, cF, IF, KF) {
      if (cF.errors.length > 0) return zF(FF, cF.errors, cF);
      const sF = await async function(FF) {
        try {
          return FF ? await (0, iF.D)(FF) : null
        } catch (cF) {
          return console.error("Couldn't get a WebGPU adapter to validate the shader pack.", cF), null
        }
      }(KF);
      if (!sF) return null;
      if (IF && "blink" === (0, uF.b)()) return zF(FF, [], cF);
      const AF = await async function(FF) {
        try {
          return await FF.requestDevice()
        } catch (cF) {
          return console.error("Couldn't get a WebGPU device to validate the shader pack.", cF), null
        }
      }(sF);
      if (!AF) return null;
      let bF = !1;
      AF.lost.then((() => {
        bF = !0
      }));
      try {
        const IF = await Promise.all(cF.validationModules.map((cF => async function(FF, cF, IF) {
          cF.pushErrorScope("validation");
          const KF = cF.createShaderModule({
              code: IF.code
            }),
            sF = cF.popErrorScope(),
            {
              messages: AF
            } = await KF.getCompilationInfo(),
            uF = AF.filter((FF => "error" === FF.type)).map((cF => FF.mapValidationMessage(IF, cF))),
            iF = await sF;
          iF && 0 === uF.length && uF.push({
            file: null,
            line: 0,
            message: iF.message,
            variants: [IF.key]
          });
          return uF
        }(FF, AF, cF))));
        return bF ? null : zF(FF, FF.kuF(IF.flat()), cF)
      } catch (oF) {
        return console.error("Couldn't validate the shader pack on WebGPU.", oF), null
      } finally {
        AF.destroy()
      }
    }
    async function QF(FF, cF) {
      var IF, uF;
      let iF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => cF.bZ((0, sF.storedShaderPackFiles)(FF), (0, AF.shaderPackTextures)());
      if (!(0, sF.shaderPackNeedsCheck)(FF, cF) || (0, sF.isOtherApiVersion)(FF) || null !== (IF = FF.validation) && void 0 !== IF && IF.failedInGame) return FF;
      const bF = await kF(cF, iF(), (0, KF.isShaderPackPreset)(FF.preset), YF());
      if (!bF) return FF;
      const oF = !1 === (null === (uF = FF.validation) || void 0 === uF ? void 0 : uF.ok) && !FF.validation.fromRecheck,
        rF = {
          ...FF,
          validation: oF ? bF : {
            ...bF,
            fromRecheck: !0
          }
        };
      return await (0, sF.replaceShaderPack)(FF, rF, cF) || console.warn("Didn't save the shader pack's validation result: the stored pack changed or couldn't be written"), rF
    }

    function YF() {
      var FF;
      return null !== (FF = navigator.gpu) && void 0 !== FF ? FF : null
    }

    function zF(FF, cF, IF) {
      return {
        headerVersion: (0, sF.pageShaderPackValidationVersion)(FF),
        ok: 0 === cF.length,
        errors: cF.slice(0, bF),
        moreErrors: Math.max(0, cF.length - bF),
        offInStrict: IF.offInStrict,
        warnings: IF.warnings
      }
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);