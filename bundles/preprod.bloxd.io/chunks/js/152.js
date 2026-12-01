export const id = 152;
export const ids = [152, 163];
export const modules = {
  35823: (FF, jF, pF) => {
    pF.d(jF, {
      startHarnessShaderPack: () => qF
    });
    var HF = pF(7917),
      oF = pF(4112),
      vF = pF(7985),
      WF = pF(7960),
      tF = pF(4103),
      KF = pF(4088),
      zF = pF(4129),
      CF = pF(7989);
    async function qF(FF, jF) {
      const {
        stored: pF,
        info: qF
      } = await async function(FF, jF) {
        const pF = await async function(FF) {
          const jF = await fetch(FF);
          if (!jF.ok) throw new Error(`Couldn't fetch the shader pack at ${FF}: HTTP ${jF.status}`);
          const pF = await jF.json();
          if (!(0, HF.j)(pF)) throw new Error(`The shader pack at ${FF} isn't a shader pack listing source`);
          return pF
        }(FF);
        if (!(0, tF.g)(pF.apiVersion)) throw new Error(`The pack is for shader pack API version ${pF.apiVersion}; this build runs version ${tF.b}`);
        const KF = {
            manifest: {
              apiVersion: pF.apiVersion,
              name: pF.name,
              author: pF.author,
              description: null,
              keepCircleShadows: !0 === pF.keepCircleShadows
            },
            files: pF.files,
            validation: null
          },
          qF = {
            url: FF,
            name: pF.name,
            features: [],
            errors: [],
            runsInMode: !1
          },
          gF = (0, oF.t)(pF.files);
        if ("string" === typeof gF) return qF.errors = [{
          file: null,
          line: 0,
          message: gF
        }], {
          stored: KF,
          info: qF
        };
        const iF = await (0, WF.loadPageShaderPackCompiler)();
        if (!iF) throw new Error("The shader pack compiler couldn't load");
        const lF = await (0, CF.f)(iF, gF);
        if (!lF) throw new Error("No WebGPU device could validate the shader pack");
        if (qF.errors = [...lF.errors], lF.ok) {
          const FF = iF.YV(gF, (0, zF.shaderPackTextures)());
          qF.features = (0, oF.s)(FF), qF.runsInMode = (0, vF.m)(FF.variants, jF)
        }
        return {
          stored: {
            ...KF,
            validation: lF
          },
          info: qF
        }
      }(FF, jF), [gF] = qF.errors;
      if (gF) {
        const FF = null === gF.file ? "" : `${gF.file}:${gF.line}: `,
          jF = qF.errors.length > 1 ? ` (${qF.errors.length-1} more)` : "";
        return {
          info: qF,
          problem: `The shader pack doesn't compile: ${FF}${gF.message}${jF}`
        }
      }
      return qF.runsInMode ? ((0, KF.setHarnessUrlShaderPack)(pF, jF), {
        info: qF,
        problem: null
      }) : {
        info: qF,
        problem: `The shader pack runs nothing in ${jF} mode`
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
  },
  7917: (FF, jF, pF) => {
    pF.d(jF, {
      B: () => tF,
      F: () => WF,
      I: () => HF,
      K: () => gF,
      L: () => CF,
      M: () => DF,
      Q: () => qF,
      R: () => zF,
      c: () => lF,
      f: () => ZF,
      i: () => sF,
      j: () => iF,
      m: () => RF,
      q: () => bF,
      s: () => KF,
      t: () => oF,
      v: () => hF,
      x: () => vF
    });
    const HF = ["forest", "desert", "water", "night", "cave"];
    const oF = {
        full: {
          width: 3840,
          height: 2160
        },
        large: {
          width: 1920,
          height: 1080
        },
        thumb: {
          width: 640,
          height: 360
        }
      },
      vF = ["popular", "updated", "newest"],
      WF = 3,
      tF = 32,
      KF = 300;

    function zF(FF, jF) {
      return FF.slice(0, jF).replace(/[\uD800-\uDBFF]$/, "")
    }
    const CF = 64,
      qF = 512,
      gF = 18e5;

    function iF(FF) {
      const jF = FF,
        pF = null === jF || void 0 === jF ? void 0 : jF.files;
      return "number" === typeof(null === jF || void 0 === jF ? void 0 : jF.apiVersion) && "string" === typeof jF.name && (null === jF.author || "string" === typeof jF.author) && (void 0 === jF.keepCircleShadows || "boolean" === typeof jF.keepCircleShadows) && "object" === typeof pF && null !== pF && Object.values(pF).every((FF => "string" === typeof FF))
    }
    const lF = "Bloxdhub",
      sF = "https://bloxdhub.com/shaders";

    function ZF(FF) {
      return `https://bloxdhub.com/workshop/${encodeURIComponent(FF)}`
    }
    const yF = "Screenshot generation failed.",
      JF = "Its screenshots couldn't be generated:";

    function RF(FF) {
      var jF;
      return FF === yF || null !== (jF = null === FF || void 0 === FF ? void 0 : FF.startsWith(JF)) && void 0 !== jF && jF
    }

    function DF(FF, jF) {
      return `shaderPacks/${FF}/${jF}.json`
    }

    function hF(FF, jF, pF, HF) {
      return null === jF.renderId ? bF(FF, jF.baselineVersion, pF, HF) : `${FF}/${function(FF,jF,pF,HF){return`shaderPacks/${FF}/${jF}/${pF}-${HF}.webp`}(jF.packId,jF.renderId,pF,HF)}`
    }

    function bF(FF, jF, pF, HF) {
      return `${FF}/${function(FF,jF,pF){return`shaderPacks/baseline/${FF}/${jF}-${pF}.webp`}(jF,pF,HF)}`
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);