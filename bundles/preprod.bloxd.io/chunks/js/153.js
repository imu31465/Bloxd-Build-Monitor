export const id = 153;
export const ids = [153, 162, 163];
export const modules = {
  43271: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => qF,
      installListedShaderPack: () => CF
    });
    var HF = pF(7917),
      oF = pF(4112),
      vF = pF(1324),
      WF = pF(7960),
      tF = pF(4103),
      KF = pF(7993),
      zF = pF(7989);
    async function CF(FF) {
      const jF = await (0, WF.loadPageShaderPackCompiler)();
      if (null === jF) return {
        kind: "failed",
        reason: "compiler"
      };
      const pF = await qF(FF, jF);
      return "failed" === pF.kind ? pF : await (0, KF.saveShaderPack)(pF.stored, jF) ? ((0, KF.markShaderPackChangePending)(), pF) : {
        kind: "failed",
        reason: "save"
      }
    }
    async function qF(FF, jF) {
      const pF = await async function(FF) {
        let {
          packId: jF,
          sourceHash: pF
        } = FF;
        try {
          const FF = await fetch(`${vF.clientSideServerUrls.s3Url}/${(0,HF.M)(jF,pF)}`, {
            headers: {
              Accept: "application/json"
            }
          });
          if (!FF.ok) return console.error(`Failed to download shader pack ${jF} (${FF.status})`), null;
          const oF = await FF.json();
          return "object" !== typeof oF || null === oF ? (console.error(`Shader pack ${jF}'s source isn't an object`), null) : oF
        } catch (oF) {
          return console.error(`Failed to download shader pack ${jF}`, oF), null
        }
      }(FF);
      if (null === pF) return {
        kind: "failed",
        reason: "download"
      };
      if (!(0, tF.g)(pF.apiVersion)) return {
        kind: "failed",
        reason: "apiVersion"
      };
      const WF = (0, oF.t)(pF.files);
      if ("string" === typeof WF) return console.error(`A listed shader pack breaks the pack rules: ${WF}`), {
        kind: "failed",
        reason: "invalid"
      };
      const CF = await (0, zF.f)(jF, WF);
      if (!1 === (null === CF || void 0 === CF ? void 0 : CF.ok)) return {
        kind: "failed",
        reason: "errors"
      };
      const qF = {
        manifest: {
          apiVersion: pF.apiVersion,
          name: FF.name,
          author: FF.ownerName,
          description: FF.description || null,
          keepCircleShadows: !0 === pF.keepCircleShadows
        },
        files: WF
      };
      return {
        kind: "loaded",
        stored: (0, KF.toStoredShaderPack)(qF, CF, {
          packId: FF.packId,
          sourceHash: FF.sourceHash
        })
      }
    }
  },
  54656: (FF, jF, pF) => {
    pF.d(jF, {
      followListingUpdates: () => gF
    });
    var HF = pF(192),
      oF = pF(20),
      vF = pF(1712),
      WF = pF(1252),
      tF = pF(7960),
      KF = pF(4103),
      zF = pF(43271),
      CF = pF(7993);
    const qF = ["apiVersion", "invalid", "errors"];
    async function gF(FF, jF) {
      const pF = await WF.userContextManager.getCurrentUserContext(),
        gF = await vF.e.getShaderPackVersions(pF, [jF.packId]),
        iF = function(FF, jF, pF) {
          var HF;
          if (void 0 === pF || "unlisted" === pF.status) return {
            kind: "none"
          };
          if ("banned" === pF.status) return {
            kind: "remove"
          };
          if (!(0, KF.g)(pF.apiVersion)) return {
            kind: "none"
          };
          const {
            sourceHash: oF,
            name: vF,
            ownerName: WF,
            description: tF
          } = pF;
          return oF !== jF.sourceHash && oF !== jF.rejectedSourceHash ? {
            kind: "update",
            sourceHash: oF,
            name: vF,
            ownerName: WF,
            description: tF
          } : vF !== FF.manifest.name || WF !== FF.manifest.author || (tF || null) !== (null !== (HF = FF.manifest.description) && void 0 !== HF ? HF : null) ? {
            kind: "rename",
            name: vF,
            ownerName: WF,
            description: tF
          } : {
            kind: "none"
          }
        }(FF, jF, (0, HF.b)(gF, jF.packId));
      if ("update" === iF.kind && "landingPage" !== oF.e.get("gameState")) return !1;
      const lF = "update" === iF.kind || "rename" === iF.kind,
        sF = lF ? await (0, tF.loadPageShaderPackCompiler)() : null;
      if (lF && null === sF) return console.warn(`Didn't follow shader pack ${jF.packId}'s listing: the shader pack compiler couldn't load`), !0;
      const ZF = await async function(FF, jF, pF, HF) {
        switch (pF.kind) {
          case "none":
            return;
          case "remove":
            return null;
          case "rename":
            return {
              ...FF, manifest: {
                ...FF.manifest,
                name: pF.name,
                author: pF.ownerName,
                description: pF.description || null
              }
            };
          case "update": {
            if (null === HF) return;
            const {
              sourceHash: oF,
              name: vF,
              ownerName: WF,
              description: tF
            } = pF, KF = await (0, zF.c)({
              packId: jF.packId,
              sourceHash: oF,
              name: vF,
              ownerName: WF,
              description: tF
            }, HF);
            if ("loaded" === KF.kind && null !== KF.stored.validation) return KF.stored;
            const CF = "failed" === KF.kind ? KF.reason : "no WebGPU device could check it";
            return console.warn(`Didn't update shader pack ${jF.packId}: ${CF}`), "failed" === KF.kind && qF.includes(KF.reason) ? {
              ...FF,
              listing: {
                ...jF,
                rejectedSourceHash: oF
              }
            } : void 0
          }
        }
      }(FF, jF, iF, sF);
      return void 0 === ZF || (await (0, CF.replaceShaderPack)(FF, ZF, sF) ? (null !== ZF && ZF.files === FF.files || (0, CF.markShaderPackChangePending)(), !0) : (console.warn("Didn't apply the shader pack listing's update: the stored pack changed or couldn't be written"), !0))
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