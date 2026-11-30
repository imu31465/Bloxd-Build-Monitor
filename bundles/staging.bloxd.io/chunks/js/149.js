export const id = 149;
export const ids = [149, 155, 156];
export const modules = {
  43027: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => cC,
      installListedShaderPack: () => bC
    });
    var oC = lC(7801),
      aC = lC(6206),
      PC = lC(1321),
      AC = lC(7851),
      KC = lC(6198),
      LC = lC(7886),
      vC = lC(7882);
    async function bC(CC) {
      const DC = await (0, AC.loadPageShaderPackCompiler)();
      if (null === DC) return {
        kind: "failed",
        reason: "compiler"
      };
      const lC = await cC(CC, DC);
      return "failed" === lC.kind ? lC : await (0, LC.saveShaderPack)(lC.stored, DC) ? ((0, LC.markShaderPackChangePending)(), lC) : {
        kind: "failed",
        reason: "save"
      }
    }
    async function cC(CC, DC) {
      const lC = await async function(CC) {
        let {
          packId: DC,
          sourceHash: lC
        } = CC;
        try {
          const CC = await fetch(`${PC.clientSideServerUrls.s3Url}/${(0,oC.M)(DC,lC)}`, {
            headers: {
              Accept: "application/json"
            }
          });
          if (!CC.ok) return console.error(`Failed to download shader pack ${DC} (${CC.status})`), null;
          const aC = await CC.json();
          return "object" !== typeof aC || null === aC ? (console.error(`Shader pack ${DC}'s source isn't an object`), null) : aC
        } catch (aC) {
          return console.error(`Failed to download shader pack ${DC}`, aC), null
        }
      }(CC);
      if (null === lC) return {
        kind: "failed",
        reason: "download"
      };
      if (!(0, KC.i)(lC.apiVersion)) return {
        kind: "failed",
        reason: "apiVersion"
      };
      const AC = (0, aC.x)(lC.files);
      if ("string" === typeof AC) return console.error(`A listed shader pack breaks the pack rules: ${AC}`), {
        kind: "failed",
        reason: "invalid"
      };
      const bC = await (0, vC.i)(DC, AC);
      if (!1 === (null === bC || void 0 === bC ? void 0 : bC.ok)) return {
        kind: "failed",
        reason: "errors"
      };
      const cC = {
        manifest: {
          apiVersion: lC.apiVersion,
          name: CC.name,
          author: CC.ownerName,
          description: CC.description || null,
          keepCircleShadows: !0 === lC.keepCircleShadows
        },
        files: AC
      };
      return {
        kind: "loaded",
        stored: (0, LC.toStoredShaderPack)(cC, bC, {
          packId: CC.packId,
          sourceHash: CC.sourceHash
        })
      }
    }
  },
  54159: (CC, DC, lC) => {
    lC.d(DC, {
      followListingUpdates: () => hC
    });
    var oC = lC(235),
      aC = lC(22),
      PC = lC(1750),
      AC = lC(1237),
      KC = lC(7851),
      LC = lC(6198),
      vC = lC(43027),
      bC = lC(7886);
    const cC = ["apiVersion", "invalid", "errors"];
    async function hC(CC, DC) {
      const lC = await AC.userContextManager.getCurrentUserContext(),
        hC = await PC.e.getShaderPackVersions(lC, [DC.packId]),
        kC = function(CC, DC, lC) {
          var oC;
          if (void 0 === lC || "unlisted" === lC.status) return {
            kind: "none"
          };
          if ("banned" === lC.status) return {
            kind: "remove"
          };
          if (!(0, LC.i)(lC.apiVersion)) return {
            kind: "none"
          };
          const {
            sourceHash: aC,
            name: PC,
            ownerName: AC,
            description: KC
          } = lC;
          return aC !== DC.sourceHash && aC !== DC.rejectedSourceHash ? {
            kind: "update",
            sourceHash: aC,
            name: PC,
            ownerName: AC,
            description: KC
          } : PC !== CC.manifest.name || AC !== CC.manifest.author || (KC || null) !== (null !== (oC = CC.manifest.description) && void 0 !== oC ? oC : null) ? {
            kind: "rename",
            name: PC,
            ownerName: AC,
            description: KC
          } : {
            kind: "none"
          }
        }(CC, DC, (0, oC.d)(hC, DC.packId));
      if ("update" === kC.kind && "landingPage" !== aC.e.get("gameState")) return !1;
      const QC = "update" === kC.kind || "rename" === kC.kind,
        rC = QC ? await (0, KC.loadPageShaderPackCompiler)() : null;
      if (QC && null === rC) return console.warn(`Didn't follow shader pack ${DC.packId}'s listing: the shader pack compiler couldn't load`), !0;
      const yC = await async function(CC, DC, lC, oC) {
        switch (lC.kind) {
          case "none":
            return;
          case "remove":
            return null;
          case "rename":
            return {
              ...CC, manifest: {
                ...CC.manifest,
                name: lC.name,
                author: lC.ownerName,
                description: lC.description || null
              }
            };
          case "update": {
            if (null === oC) return;
            const {
              sourceHash: aC,
              name: PC,
              ownerName: AC,
              description: KC
            } = lC, LC = await (0, vC.d)({
              packId: DC.packId,
              sourceHash: aC,
              name: PC,
              ownerName: AC,
              description: KC
            }, oC);
            if ("loaded" === LC.kind && null !== LC.stored.validation) return LC.stored;
            const bC = "failed" === LC.kind ? LC.reason : "no WebGPU device could check it";
            return console.warn(`Didn't update shader pack ${DC.packId}: ${bC}`), "failed" === LC.kind && cC.includes(LC.reason) ? {
              ...CC,
              listing: {
                ...DC,
                rejectedSourceHash: aC
              }
            } : void 0
          }
        }
      }(CC, DC, kC, rC);
      return void 0 === yC || (await (0, bC.replaceShaderPack)(CC, yC, rC) ? (null !== yC && yC.files === CC.files || (0, bC.markShaderPackChangePending)(), !0) : (console.warn("Didn't apply the shader pack listing's update: the stored pack changed or couldn't be written"), !0))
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
  },
  7801: (CC, DC, lC) => {
    lC.d(DC, {
      C: () => KC,
      D: () => AC,
      F: () => oC,
      I: () => hC,
      J: () => bC,
      M: () => EC,
      Q: () => cC,
      R: () => vC,
      b: () => QC,
      f: () => yC,
      g: () => rC,
      k: () => kC,
      o: () => RC,
      q: () => nC,
      s: () => LC,
      t: () => aC,
      v: () => xC,
      z: () => PC
    });
    const oC = ["forest", "desert", "water", "night", "cave"];
    const aC = {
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
      PC = ["popular", "updated", "newest"],
      AC = 3,
      KC = 32,
      LC = 300;

    function vC(CC, DC) {
      return CC.slice(0, DC).replace(/[\uD800-\uDBFF]$/, "")
    }
    const bC = 64,
      cC = 512,
      hC = 18e5;

    function kC(CC) {
      const DC = CC,
        lC = null === DC || void 0 === DC ? void 0 : DC.files;
      return "number" === typeof(null === DC || void 0 === DC ? void 0 : DC.apiVersion) && "string" === typeof DC.name && (null === DC.author || "string" === typeof DC.author) && (void 0 === DC.keepCircleShadows || "boolean" === typeof DC.keepCircleShadows) && "object" === typeof lC && null !== lC && Object.values(lC).every((CC => "string" === typeof CC))
    }
    const QC = "Bloxdhub",
      rC = "https://bloxdhub.com/shaders";

    function yC(CC) {
      return `https://bloxdhub.com/workshop/${encodeURIComponent(CC)}`
    }
    const iC = "Screenshot generation failed.",
      XC = "Its screenshots couldn't be generated:";

    function RC(CC) {
      var DC;
      return CC === iC || null !== (DC = null === CC || void 0 === CC ? void 0 : CC.startsWith(XC)) && void 0 !== DC && DC
    }

    function EC(CC, DC) {
      return `shaderPacks/${CC}/${DC}.json`
    }

    function xC(CC, DC, lC, oC) {
      return null === DC.renderId ? nC(CC, DC.baselineVersion, lC, oC) : `${CC}/${function(CC,DC,lC,oC){return`shaderPacks/${CC}/${DC}/${lC}-${oC}.webp`}(DC.packId,DC.renderId,lC,oC)}`
    }

    function nC(CC, DC, lC, oC) {
      return `${CC}/${function(CC,DC,lC){return`shaderPacks/baseline/${CC}/${DC}-${lC}.webp`}(DC,lC,oC)}`
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);