export const id = 156;
export const ids = [156, 157, 163];
export const modules = {
  35801: (FF, jF, pF) => {
    pF.r(jF), pF.d(jF, {
      compilePagePack: () => CF,
      prefetchCompiler: () => KF,
      reconcileHint: () => zF
    });
    var HF = pF(7960),
      oF = pF(7993),
      vF = pF(4129),
      WF = pF(7989),
      tF = pF(35804);

    function KF() {
      (0, HF.loadPageShaderPackCompiler)()
    }
    async function zF() {
      const FF = await (0, HF.loadPageShaderPackCompiler)();
      await (FF ? (0, oF.reconcileStoredShaderPackHint)(FF) : (0, oF.forgetShaderPackActiveHint)())
    }
    async function CF(FF) {
      const jF = await (0, HF.loadPageShaderPackCompiler)();
      if (!jF) return {
        status: "none"
      };
      const pF = await (0, WF.c)(await (0, tF.withCurrentPreset)(FF, jF), jF),
        KF = (0, oF.storedPackOutcome)(pF, jF);
      if ("none" === KF.kind) return {
        status: "none"
      };
      const zF = jF.YV((0, oF.storedShaderPackFiles)(pF), (0, vF.shaderPackTextures)());
      if ("blocked" === KF.kind) return {
        status: "blocked",
        messageKey: KF.messageKey,
        variants: 0 === zF.errors.length ? zF.variants : null
      };
      if (zF.errors.length > 0) return console.error("Shader pack failed to compile after passing validation", zF.errors), {
        status: "none"
      };
      const {
        name: CF,
        keepCircleShadows: qF
      } = pF.manifest, gF = (0, tF.isShaderPackPreset)(pF.preset) ? pF.preset : void 0;
      return {
        status: "active",
        pack: {
          name: CF,
          variants: zF.variants,
          keepCircleShadows: !0 === qF,
          ...gF && {
            preset: gF
          }
        }
      }
    }
  },
  35804: (FF, jF, pF) => {
    pF.r(jF), pF.d(jF, {
      SHADER_PACK_PRESETS: () => vF,
      isShaderPackPreset: () => WF,
      loadShaderPackPreset: () => tF,
      toStoredPreset: () => KF,
      withCurrentPreset: () => zF
    });
    var HF = pF(7956),
      oF = pF(7993);
    const vF = ["low", "high", "ultra"];

    function WF(FF) {
      return vF.includes(FF)
    }
    async function tF(FF) {
      const {
        PRESET_SOURCES: jF
      } = await pF.e(227).then((() => pF(35812)));
      return (0, HF.e)(jF[FF])
    }

    function KF(FF, jF, pF) {
      return {
        ...(0, oF.toStoredShaderPack)(FF, jF),
        preset: pF
      }
    }
    async function zF(FF, jF) {
      if (!WF(FF.preset)) return FF;
      let pF;
      try {
        pF = KF(await tF(FF.preset), null, FF.preset)
      } catch (HF) {
        return console.error(`Failed to load shader pack preset ${FF.preset}`, HF), FF
      }
      return function(FF, jF) {
        const pF = Object.keys(FF.files);
        return JSON.stringify(FF.manifest) === JSON.stringify(jF.manifest) && pF.length === Object.keys(jF.files).length && pF.every((pF => Object.hasOwn(jF.files, pF) && FF.files[pF] === jF.files[pF]))
      }(FF, pF) ? FF : await (0, oF.replaceShaderPack)(FF, pF, jF) ? pF : (console.warn("Didn't update the shader pack preset: the stored pack changed or couldn't be written"), FF)
    }
  },
  7956: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => zF,
      e: () => CF
    });
    var HF = pF(4112),
      oF = pF(4103),
      vF = pF(4696);
    const WF = 33554432,
      tF = 1024,
      KF = 65536;
    async function zF(FF) {
      const jF = (0, vF.j)(FF);
      if (jF) {
        if (jF.size > WF) throw new vF.c("shaderPack:loadZipTooBig", {
          megabytes: String(WF / 1048576)
        });
        return async function(FF) {
          return qF((0, vF.g)(FF, tF).map((jF => ({
            path: jF.path,
            read: pF => (0, vF.i)(FF, jF, pF)
          }))))
        }(new Uint8Array(await jF.arrayBuffer()))
      }
      return qF(FF.map((FF => ({
        path: (0, vF.h)(FF),
        read: jF => async function(FF, jF) {
          return FF.size > jF ? null : new Uint8Array(await FF.arrayBuffer())
        }(FF, jF)
      }))))
    }
    async function CF(FF) {
      return qF(Object.keys(FF).map((jF => {
        const pF = (new TextEncoder).encode(FF[jF]);
        return {
          path: jF,
          read: async FF => pF.byteLength > FF ? null : pF
        }
      })))
    }
    async function qF(FF) {
      const jF = function(FF) {
          const jF = FF.length > 0 ? FF[0].path.indexOf("/") : -1;
          if (-1 === jF) return FF;
          const pF = FF[0].path.slice(0, jF + 1);
          if (!FF.every((FF => FF.path.startsWith(pF)))) return FF;
          return FF.map((FF => ({
            ...FF,
            path: FF.path.slice(pF.length)
          })))
        }(FF.filter((FF => !(0, vF.d)(FF.path)))),
        pF = jF.filter((FF => "pack.json" === FF.path.toLowerCase()));
      if (0 === pF.length) throw new vF.c("shaderPack:loadNoManifest");
      if (pF.length > 1) throw new vF.c("shaderPack:loadDuplicateManifest");
      const WF = pF[0],
        tF = await WF.read(KF);
      if (null === tF) throw new vF.c("shaderPack:loadManifestTooBig", {
        kilobytes: String(KF / 1024)
      });
      const zF = function(FF) {
          let jF;
          try {
            jF = JSON.parse(FF)
          } catch (zF) {
            throw new vF.c("shaderPack:loadManifestNotJson", {
              error: zF.message
            }, {
              cause: zF
            })
          }
          if ("object" !== typeof jF || null === jF || Array.isArray(jF)) throw new vF.c("shaderPack:loadManifestNotObject");
          const {
            apiVersion: pF,
            name: HF,
            author: WF,
            description: tF,
            keepCircleShadows: KF
          } = jF;
          if (void 0 === pF) throw new vF.c("shaderPack:loadNoApiVersion", {
            version: String(oF.b)
          });
          if (!(0, oF.g)(pF)) throw new vF.c("shaderPack:loadWrongApiVersion", {
            packVersion: JSON.stringify(pF),
            version: String(oF.b)
          });
          if ("string" !== typeof HF || "" === HF.trim()) throw new vF.c("shaderPack:loadNoName");
          if (void 0 !== WF && null !== WF && "string" !== typeof WF) throw new vF.c("shaderPack:loadAuthorNotString");
          if (void 0 !== tF && null !== tF && "string" !== typeof tF) throw new vF.c("shaderPack:loadDescriptionNotString");
          if (void 0 !== KF && "boolean" !== typeof KF) throw new vF.c("shaderPack:loadKeepCircleShadowsNotBoolean");
          return {
            apiVersion: pF,
            name: HF,
            author: "string" === typeof WF ? WF : null,
            description: "string" === typeof tF && "" !== tF.trim() ? tF : null,
            keepCircleShadows: !0 === KF
          }
        }(gF(tF, WF.path)),
        CF = jF.filter((FF => FF.path.toLowerCase().endsWith(".wgsl"))).sort(((FF, jF) => (0, HF.n)(FF.path, jF.path)));
      if (0 === CF.length) throw new vF.c("shaderPack:loadNoWgsl");
      if (CF.length > HF.c) throw new vF.c("shaderPack:loadTooManyWgsl", {
        count: String(HF.c)
      });
      const qF = CF.find(((FF, jF) => jF > 0 && FF.path === CF[jF - 1].path));
      if (qF) throw new vF.c("shaderPack:loadDuplicatePath", {
        path: qF.path
      });
      const iF = [];
      let lF = HF.e;
      for (const oF of CF) {
        const FF = await oF.read(lF);
        if (null === FF) throw new vF.c("shaderPack:loadSourceTooBig", {
          kilobytes: String(HF.e / 1024)
        });
        lF -= FF.byteLength, iF.push({
          path: oF.path,
          source: gF(FF, oF.path)
        })
      }
      return {
        manifest: zF,
        files: iF
      }
    }

    function gF(FF, jF) {
      try {
        return new TextDecoder("utf-8", {
          fatal: !0
        }).decode(FF)
      } catch (pF) {
        throw new vF.c("shaderPack:loadNotUtf8", {
          path: jF
        }, {
          cause: pF
        })
      }
    }
  },
  7993: (FF, jF, pF) => {
    pF.r(jF), pF.d(jF, {
      forgetOwnShaderPack: () => hF,
      forgetShaderPackActiveHint: () => VF,
      isOtherApiVersion: () => LF,
      isShaderPackActive: () => mF,
      isShaderPackChangePending: () => TF,
      loadOwnShaderPack: () => DF,
      markShaderPackChangePending: () => MF,
      pageShaderPackValidationVersion: () => xF,
      reconcileStoredShaderPackHint: () => aF,
      removeShaderPack: () => QF,
      replaceShaderPack: () => OF,
      restoreOwnShaderPack: () => RF,
      saveShaderPack: () => yF,
      saveShaderPackIfNone: () => bF,
      shaderPackNeedsCheck: () => fF,
      storedPackOutcome: () => IF,
      storedShaderPackFiles: () => lF,
      switchShaderPack: () => JF,
      toStoredShaderPack: () => iF
    });
    var HF = pF(4112),
      oF = pF(4103),
      vF = pF(29),
      WF = pF(813),
      tF = pF(4123),
      KF = pF(4129),
      zF = pF(807);
    const CF = "shaderPackChangePending",
      qF = "shaderPackOwn";
    let gF = null;

    function iF(FF, jF, pF) {
      return {
        manifest: FF.manifest,
        files: (0, HF.u)(FF.files),
        validation: jF,
        ...pF && {
          listing: pF
        }
      }
    }

    function lF(FF) {
      return Object.keys(FF.files).map((jF => ({
        path: jF,
        source: FF.files[jF]
      })))
    }
    let sF = Promise.resolve();

    function ZF(FF) {
      const jF = sF.then(FF);
      return sF = jF.catch((() => {})), jF
    }

    function yF(FF, jF) {
      return ZF((async () => {
        const pF = await YF(FF, jF);
        return pF && (0, zF.p)(), pF && void 0 === FF.preset && await vF.f.removeItem(qF), pF
      }))
    }

    function JF(FF, jF) {
      return ZF((async () => {
        const pF = await (0, tF.f)(!0);
        if (null !== pF && void 0 === pF.preset && !await vF.f.setItem(qF, pF)) return !1;
        if (null === FF) return await XF(), !0;
        const HF = await YF(FF, jF);
        return HF && (0, zF.p)(), HF
      }))
    }

    function RF(FF) {
      return ZF((async () => {
        var jF;
        const pF = null !== (jF = await vF.f.getItem(qF)) && void 0 !== jF ? jF : null;
        return null !== pF && await YF(pF, FF) ? (await vF.f.removeItem(qF), (0, zF.p)(), pF) : null
      }))
    }
    async function DF() {
      var FF;
      return null !== (FF = await vF.f.getItem(qF)) && void 0 !== FF ? FF : null
    }

    function hF() {
      return ZF((async () => {
        await vF.f.removeItem(qF)
      }))
    }

    function bF(FF, jF) {
      return ZF((async () => null === await (0, tF.f)(!0) && YF(FF, jF)))
    }

    function OF(FF, jF, pF) {
      return ZF((async () => JSON.stringify(await (0, tF.f)()) === JSON.stringify(FF) && (null === jF ? (await XF(), !0) : YF(jF, pF))))
    }
    async function YF(FF, jF) {
      const pF = await vF.f.setItem(tF.c, FF);
      return pF && EF(FF, jF), pF
    }
    async function XF() {
      await vF.f.removeItem(tF.c), vF.j.removeItem(WF.d)
    }

    function QF() {
      return ZF(XF)
    }

    function mF(FF, jF) {
      return "active" === IF(FF, jF).kind
    }

    function IF(FF, jF) {
      var pF;
      if (null === FF) return {
        kind: "none",
        reason: "nothingStored"
      };
      if (LF(FF)) return {
        kind: "none",
        reason: "otherApiVersion"
      };
      if (!1 === (null === (pF = FF.validation) || void 0 === pF ? void 0 : pF.ok) && !FF.validation.fromRecheck) return {
        kind: "none",
        reason: "failedWhenLoaded"
      };
      if (null === jF) return {
        kind: "none",
        reason: "noCompiler"
      };
      const HF = fF(FF, jF);
      return !HF && FF.validation.ok ? {
        kind: "active"
      } : void 0 !== FF.preset ? {
        kind: "none",
        reason: "presetOff"
      } : {
        kind: "blocked",
        messageKey: HF ? "shaderPack:failedUnchecked" : "shaderPack:failedValidation"
      }
    }

    function MF() {
      vF.l.setItem(CF, performance.timeOrigin)
    }

    function TF() {
      return vF.l.getItem(CF) === performance.timeOrigin
    }

    function LF(FF) {
      return !(0, oF.g)(FF.manifest.apiVersion)
    }

    function xF(FF) {
      return gF ??= FF.XV((0, KF.shaderPackTextures)()), gF
    }

    function fF(FF, jF) {
      var pF;
      return (null === (pF = FF.validation) || void 0 === pF ? void 0 : pF.headerVersion) !== xF(jF)
    }

    function aF(FF) {
      return ZF((async () => {
        EF(await (0, tF.f)(!0), FF)
      }))
    }

    function VF() {
      return ZF((async () => {
        vF.j.removeItem(WF.d)
      }))
    }

    function EF(FF, jF) {
      mF(FF, jF) ? vF.j.setItem(WF.d, !0) : vF.j.removeItem(WF.d)
    }
  },
  7989: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => KF,
      f: () => tF
    });
    var HF = pF(7993),
      oF = pF(4129),
      vF = pF(107);
    const WF = 100;
    async function tF(FF, jF) {
      var pF;
      let HF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null !== (pF = navigator.gpu) && void 0 !== pF ? pF : null;
      const WF = FF.YV(jF, (0, oF.shaderPackTextures)());
      if (WF.errors.length > 0) return zF(FF, WF.errors, WF.offInStrict);
      const tF = await async function(FF) {
        if (!FF) return null;
        try {
          const jF = await (0, vF.D)(FF);
          return jF ? await jF.requestDevice() : null
        } catch (jF) {
          return console.error("Couldn't get a WebGPU device to validate the shader pack.", jF), null
        }
      }(HF);
      if (!tF) return null;
      let KF = !1;
      tF.lost.then((() => {
        KF = !0
      }));
      try {
        const jF = await Promise.all(WF.validationModules.map((jF => async function(FF, jF, pF) {
          jF.pushErrorScope("validation");
          const HF = jF.createShaderModule({
              code: pF.code
            }),
            oF = jF.popErrorScope(),
            {
              messages: vF
            } = await HF.getCompilationInfo(),
            WF = vF.filter((FF => "error" === FF.type)).map((jF => FF.mapValidationMessage(pF, jF))),
            tF = await oF;
          tF && 0 === WF.length && WF.push({
            file: null,
            line: 0,
            message: tF.message,
            variants: [pF.key]
          });
          return WF
        }(FF, tF, jF))));
        return KF ? null : zF(FF, FF.mV(jF.flat()), WF.offInStrict)
      } catch (CF) {
        return console.error("Couldn't validate the shader pack on WebGPU.", CF), null
      } finally {
        tF.destroy()
      }
    }
    async function KF(FF, jF) {
      var pF;
      if (!(0, HF.shaderPackNeedsCheck)(FF, jF) || (0, HF.isOtherApiVersion)(FF)) return FF;
      const oF = await tF(jF, (0, HF.storedShaderPackFiles)(FF));
      if (!oF) return FF;
      const vF = !1 === (null === (pF = FF.validation) || void 0 === pF ? void 0 : pF.ok) && !FF.validation.fromRecheck,
        WF = {
          ...FF,
          validation: vF ? oF : {
            ...oF,
            fromRecheck: !0
          }
        };
      return await (0, HF.replaceShaderPack)(FF, WF, jF) || console.warn("Didn't save the shader pack's validation result: the stored pack changed or couldn't be written"), WF
    }

    function zF(FF, jF, pF) {
      return {
        headerVersion: (0, HF.pageShaderPackValidationVersion)(FF),
        ok: 0 === jF.length,
        errors: jF.slice(0, WF),
        moreErrors: Math.max(0, jF.length - WF),
        offInStrict: pF
      }
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);