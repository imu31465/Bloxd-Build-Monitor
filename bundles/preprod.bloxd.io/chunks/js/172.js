export const id = 172;
export const ids = [172, 181];
export const modules = {
  41768: (TT, wT, NT) => {
    NT.d(wT, {
      b: () => mT,
      installListedShaderPack: () => hT
    });
    var dT = NT(8980),
      yT = NT(5407),
      rT = NT(1424),
      xT = NT(9037),
      YT = NT(5405),
      GT = NT(5397),
      oT = NT(9068),
      VT = NT(9057);
    async function hT(TT) {
      const wT = await (0, xT.loadPageShaderPackCompiler)();
      if (null === wT) return {
        kind: "failed",
        reason: "compiler"
      };
      const NT = await mT(TT, wT);
      return "failed" === NT.kind ? NT : await (0, oT.saveShaderPack)(NT.stored, wT) ? ((0, GT.g)(), NT) : {
        kind: "failed",
        reason: "save"
      }
    }
    async function mT(TT, wT) {
      const NT = await async function(TT) {
        let {
          packId: wT,
          sourceHash: NT
        } = TT;
        try {
          const TT = await fetch(`${rT.clientSideServerUrls.s3Url}/${(0,dT.N)(wT,NT)}`, {
            headers: {
              Accept: "application/json"
            }
          });
          if (!TT.ok) return console.error(`Failed to download shader pack ${wT} (${TT.status})`), null;
          const yT = await TT.json();
          return "object" !== typeof yT || null === yT ? (console.error(`Shader pack ${wT}'s source isn't an object`), null) : yT
        } catch (yT) {
          return console.error(`Failed to download shader pack ${wT}`, yT), null
        }
      }(TT);
      if (null === NT) return {
        kind: "failed",
        reason: "download"
      };
      const {
        apiVersion: xT,
        keepCircleShadows: GT
      } = NT;
      if (!(0, YT.j)(xT)) return {
        kind: "failed",
        reason: "apiVersion"
      };
      const hT = (0, yT.u)(NT.files);
      if ("string" === typeof hT) return console.error(`A listed shader pack breaks the pack rules: ${hT}`), {
        kind: "failed",
        reason: "invalid"
      };
      const mT = await (0, VT.h)(wT, hT);
      if (!1 === (null === mT || void 0 === mT ? void 0 : mT.ok)) return {
        kind: "failed",
        reason: "errors"
      };
      const WT = {
        manifest: (0, dT.n)(TT, {
          apiVersion: xT,
          keepCircleShadows: GT
        }),
        files: hT
      };
      return {
        kind: "loaded",
        stored: (0, oT.toStoredShaderPack)(WT, mT, {
          packId: TT.packId,
          sourceHash: TT.sourceHash
        })
      }
    }
  },
  53321: (TT, wT, NT) => {
    NT.d(wT, {
      followListingUpdates: () => BT
    });
    var dT = NT(147),
      yT = NT(26),
      rT = NT(1876),
      xT = NT(1345),
      YT = NT(9037),
      GT = NT(5405),
      oT = NT(5397),
      VT = NT(41768),
      hT = NT(9068),
      mT = NT(5418);
    const WT = ["apiVersion", "invalid", "errors"];
    async function BT(TT, wT) {
      const NT = await xT.userContextManager.getCurrentUserContext(),
        BT = await rT.e.getShaderPackVersions(NT, [wT.packId]),
        FT = function(TT, wT, NT) {
          var dT;
          if (void 0 === NT || "unlisted" === NT.status) return {
            kind: "none"
          };
          if ("banned" === NT.status) return {
            kind: "remove"
          };
          if (!(0, GT.j)(NT.apiVersion)) return {
            kind: "none"
          };
          const {
            sourceHash: yT,
            name: rT,
            ownerName: xT,
            description: YT
          } = NT;
          return yT !== wT.sourceHash && yT !== wT.rejectedSourceHash ? {
            kind: "update",
            sourceHash: yT,
            name: rT,
            ownerName: xT,
            description: YT
          } : rT !== TT.manifest.name || xT !== TT.manifest.author || (YT || null) !== (null !== (dT = TT.manifest.description) && void 0 !== dT ? dT : null) ? {
            kind: "rename",
            name: rT,
            ownerName: xT,
            description: YT
          } : {
            kind: "none"
          }
        }(TT, wT, (0, dT.b)(BT, wT.packId));
      if ("update" === FT.kind && "landingPage" !== yT.b.get("gameState")) return !1;
      const RT = "update" === FT.kind || "rename" === FT.kind,
        ST = RT ? await (0, YT.loadPageShaderPackCompiler)() : null;
      if (RT && null === ST) return console.warn(`Didn't follow shader pack ${wT.packId}'s listing: the shader pack compiler couldn't load`), !0;
      const AT = await async function(TT, wT, NT, dT) {
        switch (NT.kind) {
          case "none":
            return;
          case "remove":
            return null;
          case "rename":
            return {
              ...TT, manifest: {
                ...TT.manifest,
                name: NT.name,
                author: NT.ownerName,
                description: NT.description || null
              }
            };
          case "update": {
            if (null === dT) return;
            const {
              sourceHash: yT,
              name: rT,
              ownerName: xT,
              description: YT
            } = NT, GT = await (0, VT.b)({
              packId: wT.packId,
              sourceHash: yT,
              name: rT,
              ownerName: xT,
              description: YT
            }, dT);
            if ("loaded" === GT.kind && null !== GT.stored.validation) return GT.stored;
            const oT = "failed" === GT.kind ? GT.reason : "no WebGPU device could check it";
            return console.warn(`Didn't update shader pack ${wT.packId}: ${oT}`), "failed" === GT.kind && WT.includes(GT.reason) ? {
              ...TT,
              listing: {
                ...wT,
                rejectedSourceHash: yT
              }
            } : void 0
          }
        }
      }(TT, wT, FT, ST);
      return void 0 === AT || (await (0, hT.replaceShaderPack)(TT, AT, ST) ? (null !== AT && AT.files === TT.files || (0, oT.g)(), !0) : (console.warn("Didn't apply the shader pack listing's update: the stored pack changed or couldn't be written"), JSON.stringify(await (0, mT.g)()) === JSON.stringify(TT)))
    }
  },
  9057: (TT, wT, NT) => {
    NT.d(wT, {
      c: () => VT,
      d: () => WT,
      h: () => hT
    });
    var dT = NT(5374),
      yT = NT(9064),
      rT = NT(9068),
      xT = NT(5436),
      YT = NT(774);
    const GT = 100,
      oT = ["Not implemented as constant expression", "invalid `switch` case selector value"];

    function VT(TT) {
      var wT;
      const NT = null !== (wT = TT.warnings) && void 0 !== wT ? wT : [],
        dT = TT.errors.length > 0 && 0 === TT.moreErrors && TT.errors.every((TT => null !== TT.file && oT.some((wT => TT.message.includes(wT))) && NT.some((wT => wT.file === TT.file && wT.line === TT.line))));
      return dT ? {
        forWarnings: dT,
        errors: NT,
        warnings: []
      } : {
        forWarnings: dT,
        errors: TT.errors,
        warnings: NT
      }
    }

    function hT(TT, wT, NT) {
      let dT = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, YT.y)();
      return mT(TT, TT.VZ(wT, (0, xT.shaderPackTextures)()), NT, dT)
    }
    async function mT(TT, wT, NT, yT) {
      if (wT.errors.length > 0) return BT(TT, wT.errors, wT);
      const rT = await
      function(TT) {
        return (0, YT.d)(TT, "validate the shader pack")
      }(yT);
      if (!rT) return null;
      if (void 0 !== NT && (0, dT.k)(NT)) return BT(TT, [], wT);
      const xT = await async function(TT) {
        try {
          return await TT.requestDevice()
        } catch (wT) {
          return console.error("Couldn't get a WebGPU device to validate the shader pack.", wT), null
        }
      }(rT);
      if (!xT) return null;
      let GT = !1;
      xT.lost.then((() => {
        GT = !0
      }));
      try {
        const NT = await Promise.all(wT.validationModules.map((wT => async function(TT, wT, NT) {
          wT.pushErrorScope("validation");
          const dT = wT.createShaderModule({
              code: NT.code
            }),
            yT = wT.popErrorScope(),
            {
              messages: rT
            } = await dT.getCompilationInfo(),
            xT = rT.filter((TT => "error" === TT.type)).map((wT => TT.mapValidationMessage(NT, wT))),
            YT = await yT;
          YT && 0 === xT.length && xT.push({
            file: null,
            line: 0,
            message: YT.message,
            variants: [NT.key]
          });
          return xT
        }(TT, xT, wT))));
        return GT ? null : BT(TT, TT.uZ(NT.flat()), wT)
      } catch (oT) {
        return console.error("Couldn't validate the shader pack on WebGPU.", oT), null
      } finally {
        xT.destroy()
      }
    }
    async function WT(TT, wT) {
      var NT, dT;
      let GT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => wT.VZ((0, rT.storedShaderPackFiles)(TT), (0, xT.shaderPackTextures)());
      if (!(0, rT.shaderPackNeedsCheck)(TT, wT) || (0, rT.isOtherApiVersion)(TT) || null !== (NT = TT.validation) && void 0 !== NT && NT.failedInGame) return TT;
      const oT = await mT(wT, GT(), (0, yT.shippedPresetOf)(TT), (0, YT.y)());
      if (!oT) return TT;
      const VT = !1 === (null === (dT = TT.validation) || void 0 === dT ? void 0 : dT.ok) && !TT.validation.fromRecheck,
        hT = {
          ...TT,
          validation: VT ? oT : {
            ...oT,
            fromRecheck: !0
          }
        };
      return await (0, rT.replaceShaderPack)(TT, hT, wT) || console.warn("Didn't save the shader pack's validation result: the stored pack changed or couldn't be written"), hT
    }

    function BT(TT, wT, NT) {
      return {
        headerVersion: (0, rT.pageShaderPackValidationVersion)(TT),
        ok: 0 === wT.length,
        errors: wT.slice(0, GT),
        moreErrors: Math.max(0, wT.length - GT),
        offInStrict: NT.offInStrict,
        warnings: NT.warnings
      }
    }
  },
  8980: (TT, wT, NT) => {
    NT.d(wT, {
      A: () => fT,
      B: () => rT,
      C: () => YT,
      D: () => xT,
      E: () => dT,
      I: () => mT,
      J: () => VT,
      N: () => uT,
      R: () => hT,
      S: () => oT,
      d: () => FT,
      e: () => ST,
      h: () => RT,
      j: () => WT,
      m: () => MT,
      n: () => BT,
      q: () => kT,
      u: () => GT,
      w: () => yT
    });
    const dT = ["forest", "desert", "water", "night", "cave"];
    const yT = {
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
      rT = ["popular", "updated", "newest"],
      xT = 3,
      YT = 32,
      GT = 300;

    function oT(TT, wT) {
      return TT.slice(0, wT).replace(/[\uD800-\uDBFF]$/, "")
    }
    const VT = 64,
      hT = 512,
      mT = 18e5;

    function WT(TT) {
      const wT = TT,
        NT = null === wT || void 0 === wT ? void 0 : wT.files;
      return "number" === typeof(null === wT || void 0 === wT ? void 0 : wT.apiVersion) && "string" === typeof wT.name && (null === wT.author || "string" === typeof wT.author) && (void 0 === wT.keepCircleShadows || "boolean" === typeof wT.keepCircleShadows) && "object" === typeof NT && null !== NT && Object.values(NT).every((TT => "string" === typeof TT))
    }

    function BT(TT, wT) {
      return {
        apiVersion: wT.apiVersion,
        name: TT.name,
        author: TT.ownerName,
        description: TT.description || null,
        keepCircleShadows: !0 === wT.keepCircleShadows
      }
    }
    const FT = "Bloxdhub",
      RT = "https://bloxdhub.com/shaders";

    function ST(TT) {
      return `https://bloxdhub.com/workshop/${encodeURIComponent(TT)}`
    }
    const AT = "Screenshot generation failed.",
      DT = "Its screenshots couldn't be generated:";

    function MT(TT) {
      var wT;
      return TT === AT || null !== (wT = null === TT || void 0 === TT ? void 0 : TT.startsWith(DT)) && void 0 !== wT && wT
    }

    function uT(TT, wT) {
      return `shaderPacks/${TT}/${wT}.json`
    }

    function fT(TT, wT, NT, dT) {
      return null === wT.renderId ? kT(TT, wT.baselineVersion, NT, dT) : `${TT}/${function(TT,wT,NT,dT){return`shaderPacks/${TT}/${wT}/${NT}-${dT}.webp`}(wT.packId,wT.renderId,NT,dT)}`
    }

    function kT(TT, wT, NT, dT) {
      return `${TT}/${function(TT,wT,NT){return`shaderPacks/baseline/${TT}/${wT}-${NT}.webp`}(wT,NT,dT)}`
    }
  }
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);