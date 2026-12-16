export const id = 142;
export const ids = [142, 193];
export const modules = {
  44116: (II, JI, iI) => {
    iI.d(JI, {
      d: () => kI,
      installListedShaderPack: () => xI
    });
    var pI = iI(7943),
      rI = iI(5841),
      mI = iI(1574),
      EI = iI(9864),
      gI = iI(5837),
      wI = iI(5828),
      MI = iI(9895),
      uI = iI(9885);
    async function xI(II) {
      const JI = await (0, EI.loadPageShaderPackCompiler)();
      if (null === JI) return {
        kind: "failed",
        reason: "compiler"
      };
      const iI = await kI(II, JI);
      return "failed" === iI.kind ? iI : await (0, MI.saveShaderPack)(iI.stored, JI) ? ((0, wI.c)(), iI) : {
        kind: "failed",
        reason: "save"
      }
    }
    async function kI(II, JI) {
      const iI = await async function(II) {
        let {
          packId: JI,
          sourceHash: iI
        } = II;
        try {
          const II = await fetch(`${mI.clientSideServerUrls.s3Url}/${(0,pI.L)(JI,iI)}`, {
            headers: {
              Accept: "application/json"
            }
          });
          if (!II.ok) return console.error(`Failed to download shader pack ${JI} (${II.status})`), null;
          const rI = await II.json();
          return "object" !== typeof rI || null === rI ? (console.error(`Shader pack ${JI}'s source isn't an object`), null) : rI
        } catch (rI) {
          return console.error(`Failed to download shader pack ${JI}`, rI), null
        }
      }(II);
      if (null === iI) return {
        kind: "failed",
        reason: "download"
      };
      const {
        apiVersion: EI,
        keepCircleShadows: wI
      } = iI;
      if (!(0, gI.h)(EI)) return {
        kind: "failed",
        reason: "apiVersion"
      };
      const xI = (0, rI.p)(iI.files);
      if ("string" === typeof xI) return console.error(`A listed shader pack breaks the pack rules: ${xI}`), {
        kind: "failed",
        reason: "invalid"
      };
      const kI = await (0, uI.i)(JI, xI);
      if (!1 === (null === kI || void 0 === kI ? void 0 : kI.ok)) return {
        kind: "failed",
        reason: "errors"
      };
      const eI = {
        manifest: (0, pI.m)(II, {
          apiVersion: EI,
          keepCircleShadows: wI
        }),
        files: xI
      };
      return {
        kind: "loaded",
        stored: (0, MI.toStoredShaderPack)(eI, kI, {
          packId: II.packId,
          sourceHash: II.sourceHash
        })
      }
    }
  },
  56104: (II, JI, iI) => {
    iI.d(JI, {
      followListingUpdates: () => PI
    });
    var pI = iI(139),
      rI = iI(12),
      mI = iI(2066),
      EI = iI(1488),
      gI = iI(9864),
      wI = iI(5837),
      MI = iI(5828),
      uI = iI(44116),
      xI = iI(9895),
      kI = iI(5850);
    const eI = ["apiVersion", "invalid", "errors"];
    async function PI(II, JI) {
      const iI = await EI.userContextManager.getCurrentUserContext(),
        PI = await mI.e.getShaderPackVersions(iI, [JI.packId]),
        DI = function(II, JI, iI) {
          var pI;
          if (void 0 === iI || "unlisted" === iI.status) return {
            kind: "none"
          };
          if ("banned" === iI.status) return {
            kind: "remove"
          };
          if (!(0, wI.h)(iI.apiVersion)) return {
            kind: "none"
          };
          const {
            sourceHash: rI,
            name: mI,
            ownerName: EI,
            description: gI
          } = iI;
          return rI !== JI.sourceHash && rI !== JI.rejectedSourceHash ? {
            kind: "update",
            sourceHash: rI,
            name: mI,
            ownerName: EI,
            description: gI
          } : mI !== II.manifest.name || EI !== II.manifest.author || (gI || null) !== (null !== (pI = II.manifest.description) && void 0 !== pI ? pI : null) ? {
            kind: "rename",
            name: mI,
            ownerName: EI,
            description: gI
          } : {
            kind: "none"
          }
        }(II, JI, (0, pI.b)(PI, JI.packId));
      if ("update" === DI.kind && "landingPage" !== rI.d.get("gameState")) return !1;
      const LI = "update" === DI.kind || "rename" === DI.kind,
        XI = LI ? await (0, gI.loadPageShaderPackCompiler)() : null;
      if (LI && null === XI) return console.warn(`Didn't follow shader pack ${JI.packId}'s listing: the shader pack compiler couldn't load`), !0;
      const HI = await async function(II, JI, iI, pI) {
        switch (iI.kind) {
          case "none":
            return;
          case "remove":
            return null;
          case "rename":
            return {
              ...II, manifest: {
                ...II.manifest,
                name: iI.name,
                author: iI.ownerName,
                description: iI.description || null
              }
            };
          case "update": {
            if (null === pI) return;
            const {
              sourceHash: rI,
              name: mI,
              ownerName: EI,
              description: gI
            } = iI, wI = await (0, uI.d)({
              packId: JI.packId,
              sourceHash: rI,
              name: mI,
              ownerName: EI,
              description: gI
            }, pI);
            if ("loaded" === wI.kind && null !== wI.stored.validation) return wI.stored;
            const MI = "failed" === wI.kind ? wI.reason : "no WebGPU device could check it";
            return console.warn(`Didn't update shader pack ${JI.packId}: ${MI}`), "failed" === wI.kind && eI.includes(wI.reason) ? {
              ...II,
              listing: {
                ...JI,
                rejectedSourceHash: rI
              }
            } : void 0
          }
        }
      }(II, JI, DI, XI);
      return void 0 === HI || (await (0, xI.replaceShaderPack)(II, HI, XI) ? (null !== HI && HI.files === II.files || (0, MI.c)(), !0) : (console.warn("Didn't apply the shader pack listing's update: the stored pack changed or couldn't be written"), JSON.stringify(await (0, kI.i)()) === JSON.stringify(II)))
    }
  },
  9885: (II, JI, iI) => {
    iI.d(JI, {
      e: () => uI,
      f: () => eI,
      i: () => xI
    });
    var pI = iI(5809),
      rI = iI(9891),
      mI = iI(9895),
      EI = iI(5858),
      gI = iI(828);
    const wI = 100,
      MI = ["Not implemented as constant expression", "invalid `switch` case selector value"];

    function uI(II) {
      var JI;
      const iI = null !== (JI = II.warnings) && void 0 !== JI ? JI : [],
        pI = II.errors.length > 0 && 0 === II.moreErrors && II.errors.every((II => null !== II.file && MI.some((JI => II.message.includes(JI))) && iI.some((JI => JI.file === II.file && JI.line === II.line))));
      return pI ? {
        forWarnings: pI,
        errors: iI,
        warnings: []
      } : {
        forWarnings: pI,
        errors: II.errors,
        warnings: iI
      }
    }

    function xI(II, JI, iI) {
      let pI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, gI.y)();
      return kI(II, II.mG(JI, (0, EI.shaderPackTextures)()), iI, pI)
    }
    async function kI(II, JI, iI, rI) {
      if (JI.errors.length > 0) return PI(II, JI.errors, JI);
      const mI = await
      function(II) {
        return (0, gI.b)(II, "validate the shader pack")
      }(rI);
      if (!mI) return null;
      if (void 0 !== iI && (0, pI.n)(iI)) return PI(II, [], JI);
      const EI = await async function(II) {
        try {
          return await II.requestDevice()
        } catch (JI) {
          return console.error("Couldn't get a WebGPU device to validate the shader pack.", JI), null
        }
      }(mI);
      if (!EI) return null;
      let wI = !1;
      EI.lost.then((() => {
        wI = !0
      }));
      try {
        const iI = await Promise.all(JI.validationModules.map((JI => async function(II, JI, iI) {
          JI.pushErrorScope("validation");
          const pI = JI.createShaderModule({
              code: iI.code
            }),
            rI = JI.popErrorScope(),
            {
              messages: mI
            } = await pI.getCompilationInfo(),
            EI = mI.filter((II => "error" === II.type)).map((JI => II.mapValidationMessage(iI, JI))),
            gI = await rI;
          gI && 0 === EI.length && EI.push({
            file: null,
            line: 0,
            message: gI.message,
            variants: [iI.key]
          });
          return EI
        }(II, EI, JI))));
        return wI ? null : PI(II, II.wG(iI.flat()), JI)
      } catch (MI) {
        return console.error("Couldn't validate the shader pack on WebGPU.", MI), null
      } finally {
        EI.destroy()
      }
    }
    async function eI(II, JI) {
      var iI, pI;
      let wI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => JI.mG((0, mI.storedShaderPackFiles)(II), (0, EI.shaderPackTextures)());
      if (!(0, mI.shaderPackNeedsCheck)(II, JI) || (0, mI.isOtherApiVersion)(II) || null !== (iI = II.validation) && void 0 !== iI && iI.failedInGame) return II;
      const MI = await kI(JI, wI(), (0, rI.shippedPresetOf)(II), (0, gI.y)());
      if (!MI) return II;
      const uI = !1 === (null === (pI = II.validation) || void 0 === pI ? void 0 : pI.ok) && !II.validation.fromRecheck,
        xI = {
          ...II,
          validation: uI ? MI : {
            ...MI,
            fromRecheck: !0
          }
        };
      return await (0, mI.replaceShaderPack)(II, xI, JI) || console.warn("Didn't save the shader pack's validation result: the stored pack changed or couldn't be written"), xI
    }

    function PI(II, JI, iI) {
      return {
        headerVersion: (0, mI.pageShaderPackValidationVersion)(II),
        ok: 0 === JI.length,
        errors: JI.slice(0, wI),
        moreErrors: Math.max(0, JI.length - wI),
        offInStrict: iI.offInStrict,
        warnings: iI.warnings
      }
    }
  },
  7943: (II, JI, iI) => {
    iI.d(JI, {
      B: () => mI,
      C: () => gI,
      E: () => EI,
      G: () => pI,
      H: () => kI,
      K: () => uI,
      L: () => ZI,
      P: () => xI,
      S: () => MI,
      c: () => DI,
      e: () => XI,
      f: () => LI,
      h: () => eI,
      i: () => hI,
      m: () => PI,
      n: () => yI,
      q: () => wI,
      u: () => rI,
      y: () => KI
    });
    const pI = ["forest", "desert", "water", "night", "cave"];
    const rI = {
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
      mI = ["popular", "updated", "newest"],
      EI = 3,
      gI = 32,
      wI = 300;

    function MI(II, JI) {
      return II.slice(0, JI).replace(/[\uD800-\uDBFF]$/, "")
    }
    const uI = 64,
      xI = 512,
      kI = 18e5;

    function eI(II) {
      const JI = II,
        iI = null === JI || void 0 === JI ? void 0 : JI.files;
      return "number" === typeof(null === JI || void 0 === JI ? void 0 : JI.apiVersion) && "string" === typeof JI.name && (null === JI.author || "string" === typeof JI.author) && (void 0 === JI.keepCircleShadows || "boolean" === typeof JI.keepCircleShadows) && "object" === typeof iI && null !== iI && Object.values(iI).every((II => "string" === typeof II))
    }

    function PI(II, JI) {
      return {
        apiVersion: JI.apiVersion,
        name: II.name,
        author: II.ownerName,
        description: II.description || null,
        keepCircleShadows: !0 === JI.keepCircleShadows
      }
    }
    const DI = "Bloxdhub",
      LI = "https://bloxdhub.com/shaders";

    function XI(II) {
      return `https://bloxdhub.com/workshop/${encodeURIComponent(II)}`
    }
    const HI = "Screenshot generation failed.",
      qI = "Its screenshots couldn't be generated:";

    function hI(II) {
      var JI;
      return II === HI || null !== (JI = null === II || void 0 === II ? void 0 : II.startsWith(qI)) && void 0 !== JI && JI
    }

    function ZI(II, JI) {
      return `shaderPacks/${II}/${JI}.json`
    }

    function KI(II, JI, iI, pI) {
      return null === JI.renderId ? yI(II, JI.baselineVersion, iI, pI) : `${II}/${function(II,JI,iI,pI){return`shaderPacks/${II}/${JI}/${iI}-${pI}.webp`}(JI.packId,JI.renderId,iI,pI)}`
    }

    function yI(II, JI, iI, pI) {
      return `${II}/${function(II,JI,iI){return`shaderPacks/baseline/${II}/${JI}-${iI}.webp`}(JI,iI,pI)}`
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);