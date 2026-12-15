export const id = 173;
export const ids = [173, 182];
export const modules = {
  42735: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => VO,
      installListedShaderPack: () => hO
    });
    var kO = EO(9106),
      LO = EO(5400),
      zO = EO(1363),
      nO = EO(9164),
      dO = EO(5394),
      BO = EO(5386),
      HO = EO(9204),
      QO = EO(9186);
    async function hO(OO) {
      const yO = await (0, nO.loadPageShaderPackCompiler)();
      if (null === yO) return {
        kind: "failed",
        reason: "compiler"
      };
      const EO = await VO(OO, yO);
      return "failed" === EO.kind ? EO : await (0, HO.saveShaderPack)(EO.stored, yO) ? ((0, BO.h)(), EO) : {
        kind: "failed",
        reason: "save"
      }
    }
    async function VO(OO, yO) {
      const EO = await async function(OO) {
        let {
          packId: yO,
          sourceHash: EO
        } = OO;
        try {
          const OO = await fetch(`${zO.clientSideServerUrls.s3Url}/${(0,kO.R)(yO,EO)}`, {
            headers: {
              Accept: "application/json"
            }
          });
          if (!OO.ok) return console.error(`Failed to download shader pack ${yO} (${OO.status})`), null;
          const LO = await OO.json();
          return "object" !== typeof LO || null === LO ? (console.error(`Shader pack ${yO}'s source isn't an object`), null) : LO
        } catch (LO) {
          return console.error(`Failed to download shader pack ${yO}`, LO), null
        }
      }(OO);
      if (null === EO) return {
        kind: "failed",
        reason: "download"
      };
      const {
        apiVersion: nO,
        keepCircleShadows: BO
      } = EO;
      if (!(0, dO.i)(nO)) return {
        kind: "failed",
        reason: "apiVersion"
      };
      const hO = (0, LO.o)(EO.files);
      if ("string" === typeof hO) return console.error(`A listed shader pack breaks the pack rules: ${hO}`), {
        kind: "failed",
        reason: "invalid"
      };
      const VO = await (0, QO.j)(yO, hO);
      if (!1 === (null === VO || void 0 === VO ? void 0 : VO.ok)) return {
        kind: "failed",
        reason: "errors"
      };
      const tO = {
        manifest: (0, kO.s)(OO, {
          apiVersion: nO,
          keepCircleShadows: BO
        }),
        files: hO
      };
      return {
        kind: "loaded",
        stored: (0, HO.toStoredShaderPack)(tO, VO, {
          packId: OO.packId,
          sourceHash: OO.sourceHash
        })
      }
    }
  },
  54386: (OO, yO, EO) => {
    EO.d(yO, {
      followListingUpdates: () => gO
    });
    var kO = EO(118),
      LO = EO(21),
      zO = EO(1812),
      nO = EO(1286),
      dO = EO(9164),
      BO = EO(5394),
      HO = EO(5386),
      QO = EO(42735),
      hO = EO(9204),
      VO = EO(5411);
    const tO = ["apiVersion", "invalid", "errors"];
    async function gO(OO, yO) {
      const EO = await nO.userContextManager.getCurrentUserContext(),
        gO = await zO.d.getShaderPackVersions(EO, [yO.packId]),
        wO = function(OO, yO, EO) {
          var kO;
          if (void 0 === EO || "unlisted" === EO.status) return {
            kind: "none"
          };
          if ("banned" === EO.status) return {
            kind: "remove"
          };
          if (!(0, BO.i)(EO.apiVersion)) return {
            kind: "none"
          };
          const {
            sourceHash: LO,
            name: zO,
            ownerName: nO,
            description: dO
          } = EO;
          return LO !== yO.sourceHash && LO !== yO.rejectedSourceHash ? {
            kind: "update",
            sourceHash: LO,
            name: zO,
            ownerName: nO,
            description: dO
          } : zO !== OO.manifest.name || nO !== OO.manifest.author || (dO || null) !== (null !== (kO = OO.manifest.description) && void 0 !== kO ? kO : null) ? {
            kind: "rename",
            name: zO,
            ownerName: nO,
            description: dO
          } : {
            kind: "none"
          }
        }(OO, yO, (0, kO.e)(gO, yO.packId));
      if ("update" === wO.kind && "landingPage" !== LO.e.get("gameState")) return !1;
      const bO = "update" === wO.kind || "rename" === wO.kind,
        DO = bO ? await (0, dO.loadPageShaderPackCompiler)() : null;
      if (bO && null === DO) return console.warn(`Didn't follow shader pack ${yO.packId}'s listing: the shader pack compiler couldn't load`), !0;
      const UO = await async function(OO, yO, EO, kO) {
        switch (EO.kind) {
          case "none":
            return;
          case "remove":
            return null;
          case "rename":
            return {
              ...OO, manifest: {
                ...OO.manifest,
                name: EO.name,
                author: EO.ownerName,
                description: EO.description || null
              }
            };
          case "update": {
            if (null === kO) return;
            const {
              sourceHash: LO,
              name: zO,
              ownerName: nO,
              description: dO
            } = EO, BO = await (0, QO.c)({
              packId: yO.packId,
              sourceHash: LO,
              name: zO,
              ownerName: nO,
              description: dO
            }, kO);
            if ("loaded" === BO.kind && null !== BO.stored.validation) return BO.stored;
            const HO = "failed" === BO.kind ? BO.reason : "no WebGPU device could check it";
            return console.warn(`Didn't update shader pack ${yO.packId}: ${HO}`), "failed" === BO.kind && tO.includes(BO.reason) ? {
              ...OO,
              listing: {
                ...yO,
                rejectedSourceHash: LO
              }
            } : void 0
          }
        }
      }(OO, yO, wO, DO);
      return void 0 === UO || (await (0, hO.replaceShaderPack)(OO, UO, DO) ? (null !== UO && UO.files === OO.files || (0, HO.h)(), !0) : (console.warn("Didn't apply the shader pack listing's update: the stored pack changed or couldn't be written"), JSON.stringify(await (0, VO.h)()) === JSON.stringify(OO)))
    }
  },
  9186: (OO, yO, EO) => {
    EO.d(yO, {
      e: () => QO,
      f: () => tO,
      j: () => hO
    });
    var kO = EO(5354),
      LO = EO(9195),
      zO = EO(9204),
      nO = EO(5425),
      dO = EO(725);
    const BO = 100,
      HO = ["Not implemented as constant expression", "invalid `switch` case selector value"];

    function QO(OO) {
      var yO;
      const EO = null !== (yO = OO.warnings) && void 0 !== yO ? yO : [],
        kO = OO.errors.length > 0 && 0 === OO.moreErrors && OO.errors.every((OO => null !== OO.file && HO.some((yO => OO.message.includes(yO))) && EO.some((yO => yO.file === OO.file && yO.line === OO.line))));
      return kO ? {
        forWarnings: kO,
        errors: EO,
        warnings: []
      } : {
        forWarnings: kO,
        errors: OO.errors,
        warnings: EO
      }
    }

    function hO(OO, yO, EO) {
      let kO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, dO.q)();
      return VO(OO, OO.Cx(yO, (0, nO.shaderPackTextures)()), EO, kO)
    }
    async function VO(OO, yO, EO, LO) {
      if (yO.errors.length > 0) return gO(OO, yO.errors, yO);
      const zO = await
      function(OO) {
        return (0, dO.d)(OO, "validate the shader pack")
      }(LO);
      if (!zO) return null;
      if (void 0 !== EO && (0, kO.o)(EO)) return gO(OO, [], yO);
      const nO = await async function(OO) {
        try {
          return await OO.requestDevice()
        } catch (yO) {
          return console.error("Couldn't get a WebGPU device to validate the shader pack.", yO), null
        }
      }(zO);
      if (!nO) return null;
      let BO = !1;
      nO.lost.then((() => {
        BO = !0
      }));
      try {
        const EO = await Promise.all(yO.validationModules.map((yO => async function(OO, yO, EO) {
          yO.pushErrorScope("validation");
          const kO = yO.createShaderModule({
              code: EO.code
            }),
            LO = yO.popErrorScope(),
            {
              messages: zO
            } = await kO.getCompilationInfo(),
            nO = zO.filter((OO => "error" === OO.type)).map((yO => OO.mapValidationMessage(EO, yO))),
            dO = await LO;
          dO && 0 === nO.length && nO.push({
            file: null,
            line: 0,
            message: dO.message,
            variants: [EO.key]
          });
          return nO
        }(OO, nO, yO))));
        return BO ? null : gO(OO, OO.kN(EO.flat()), yO)
      } catch (HO) {
        return console.error("Couldn't validate the shader pack on WebGPU.", HO), null
      } finally {
        nO.destroy()
      }
    }
    async function tO(OO, yO) {
      var EO, kO;
      let BO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => yO.Cx((0, zO.storedShaderPackFiles)(OO), (0, nO.shaderPackTextures)());
      if (!(0, zO.shaderPackNeedsCheck)(OO, yO) || (0, zO.isOtherApiVersion)(OO) || null !== (EO = OO.validation) && void 0 !== EO && EO.failedInGame) return OO;
      const HO = await VO(yO, BO(), (0, LO.shippedPresetOf)(OO), (0, dO.q)());
      if (!HO) return OO;
      const QO = !1 === (null === (kO = OO.validation) || void 0 === kO ? void 0 : kO.ok) && !OO.validation.fromRecheck,
        hO = {
          ...OO,
          validation: QO ? HO : {
            ...HO,
            fromRecheck: !0
          }
        };
      return await (0, zO.replaceShaderPack)(OO, hO, yO) || console.warn("Didn't save the shader pack's validation result: the stored pack changed or couldn't be written"), hO
    }

    function gO(OO, yO, EO) {
      return {
        headerVersion: (0, zO.pageShaderPackValidationVersion)(OO),
        ok: 0 === yO.length,
        errors: yO.slice(0, BO),
        moreErrors: Math.max(0, yO.length - BO),
        offInStrict: EO.offInStrict,
        warnings: EO.warnings
      }
    }
  },
  9106: (OO, yO, EO) => {
    EO.d(yO, {
      D: () => FO,
      E: () => zO,
      G: () => dO,
      I: () => nO,
      L: () => kO,
      N: () => VO,
      O: () => QO,
      R: () => cO,
      S: () => hO,
      W: () => HO,
      c: () => wO,
      f: () => DO,
      g: () => bO,
      k: () => tO,
      o: () => KO,
      s: () => gO,
      v: () => fO,
      w: () => BO,
      z: () => LO
    });
    const kO = ["forest", "desert", "water", "night", "cave"];
    const LO = {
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
      zO = ["popular", "updated", "newest"],
      nO = 3,
      dO = 32,
      BO = 300;

    function HO(OO, yO) {
      return OO.slice(0, yO).replace(/[\uD800-\uDBFF]$/, "")
    }
    const QO = 64,
      hO = 512,
      VO = 18e5;

    function tO(OO) {
      const yO = OO,
        EO = null === yO || void 0 === yO ? void 0 : yO.files;
      return "number" === typeof(null === yO || void 0 === yO ? void 0 : yO.apiVersion) && "string" === typeof yO.name && (null === yO.author || "string" === typeof yO.author) && (void 0 === yO.keepCircleShadows || "boolean" === typeof yO.keepCircleShadows) && "object" === typeof EO && null !== EO && Object.values(EO).every((OO => "string" === typeof OO))
    }

    function gO(OO, yO) {
      return {
        apiVersion: yO.apiVersion,
        name: OO.name,
        author: OO.ownerName,
        description: OO.description || null,
        keepCircleShadows: !0 === yO.keepCircleShadows
      }
    }
    const wO = "Bloxdhub",
      bO = "https://bloxdhub.com/shaders";

    function DO(OO) {
      return `https://bloxdhub.com/workshop/${encodeURIComponent(OO)}`
    }
    const UO = "Screenshot generation failed.",
      RO = "Its screenshots couldn't be generated:";

    function KO(OO) {
      var yO;
      return OO === UO || null !== (yO = null === OO || void 0 === OO ? void 0 : OO.startsWith(RO)) && void 0 !== yO && yO
    }

    function cO(OO, yO) {
      return `shaderPacks/${OO}/${yO}.json`
    }

    function FO(OO, yO, EO, kO) {
      return null === yO.renderId ? fO(OO, yO.baselineVersion, EO, kO) : `${OO}/${function(OO,yO,EO,kO){return`shaderPacks/${OO}/${yO}/${EO}-${kO}.webp`}(yO.packId,yO.renderId,EO,kO)}`
    }

    function fO(OO, yO, EO, kO) {
      return `${OO}/${function(OO,yO,EO){return`shaderPacks/baseline/${OO}/${yO}-${EO}.webp`}(yO,EO,kO)}`
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);