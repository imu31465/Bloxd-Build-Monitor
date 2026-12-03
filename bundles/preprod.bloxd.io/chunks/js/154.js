export const id = 154;
export const ids = [154, 329];
export const modules = {
  44282: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => WU,
      installListedShaderPack: () => oU
    });
    var tU = FU(8242),
      aU = FU(4605),
      gU = FU(1437),
      pU = FU(8287),
      nU = FU(4600),
      NU = FU(4596),
      dU = FU(8323),
      AU = FU(8314);
    async function oU(UU) {
      const uU = await (0, pU.loadPageShaderPackCompiler)();
      if (null === uU) return {
        kind: "failed",
        reason: "compiler"
      };
      const FU = await WU(UU, uU);
      return "failed" === FU.kind ? FU : await (0, dU.saveShaderPack)(FU.stored, uU) ? ((0, NU.e)(), FU) : {
        kind: "failed",
        reason: "save"
      }
    }
    async function WU(UU, uU) {
      const FU = await async function(UU) {
        let {
          packId: uU,
          sourceHash: FU
        } = UU;
        try {
          const UU = await fetch(`${gU.clientSideServerUrls.s3Url}/${(0,tU.O)(uU,FU)}`, {
            headers: {
              Accept: "application/json"
            }
          });
          if (!UU.ok) return console.error(`Failed to download shader pack ${uU} (${UU.status})`), null;
          const aU = await UU.json();
          return "object" !== typeof aU || null === aU ? (console.error(`Shader pack ${uU}'s source isn't an object`), null) : aU
        } catch (aU) {
          return console.error(`Failed to download shader pack ${uU}`, aU), null
        }
      }(UU);
      if (null === FU) return {
        kind: "failed",
        reason: "download"
      };
      const {
        apiVersion: pU,
        keepCircleShadows: NU
      } = FU;
      if (!(0, nU.i)(pU)) return {
        kind: "failed",
        reason: "apiVersion"
      };
      const oU = (0, aU.p)(FU.files);
      if ("string" === typeof oU) return console.error(`A listed shader pack breaks the pack rules: ${oU}`), {
        kind: "failed",
        reason: "invalid"
      };
      const WU = await (0, AU.g)(uU, oU, !1);
      if (!1 === (null === WU || void 0 === WU ? void 0 : WU.ok)) return {
        kind: "failed",
        reason: "errors"
      };
      const KU = {
        manifest: (0, tU.q)(UU, {
          apiVersion: pU,
          keepCircleShadows: NU
        }),
        files: oU
      };
      return {
        kind: "loaded",
        stored: (0, dU.toStoredShaderPack)(KU, WU, {
          packId: UU.packId,
          sourceHash: UU.sourceHash
        })
      }
    }
  },
  56193: (UU, uU, FU) => {
    FU.d(uU, {
      followListingUpdates: () => xU
    });
    var tU = FU(229),
      aU = FU(22),
      gU = FU(1849),
      pU = FU(1345),
      nU = FU(8287),
      NU = FU(4600),
      dU = FU(4596),
      AU = FU(44282),
      oU = FU(8323),
      WU = FU(4616);
    const KU = ["apiVersion", "invalid", "errors"];
    async function xU(UU, uU) {
      const FU = await pU.userContextManager.getCurrentUserContext(),
        xU = await gU.e.getShaderPackVersions(FU, [uU.packId]),
        LU = function(UU, uU, FU) {
          var tU;
          if (void 0 === FU || "unlisted" === FU.status) return {
            kind: "none"
          };
          if ("banned" === FU.status) return {
            kind: "remove"
          };
          if (!(0, NU.i)(FU.apiVersion)) return {
            kind: "none"
          };
          const {
            sourceHash: aU,
            name: gU,
            ownerName: pU,
            description: nU
          } = FU;
          return aU !== uU.sourceHash && aU !== uU.rejectedSourceHash ? {
            kind: "update",
            sourceHash: aU,
            name: gU,
            ownerName: pU,
            description: nU
          } : gU !== UU.manifest.name || pU !== UU.manifest.author || (nU || null) !== (null !== (tU = UU.manifest.description) && void 0 !== tU ? tU : null) ? {
            kind: "rename",
            name: gU,
            ownerName: pU,
            description: nU
          } : {
            kind: "none"
          }
        }(UU, uU, (0, tU.b)(xU, uU.packId));
      if ("update" === LU.kind && "landingPage" !== aU.d.get("gameState")) return !1;
      const eU = "update" === LU.kind || "rename" === LU.kind,
        bU = eU ? await (0, nU.loadPageShaderPackCompiler)() : null;
      if (eU && null === bU) return console.warn(`Didn't follow shader pack ${uU.packId}'s listing: the shader pack compiler couldn't load`), !0;
      const qU = await async function(UU, uU, FU, tU) {
        switch (FU.kind) {
          case "none":
            return;
          case "remove":
            return null;
          case "rename":
            return {
              ...UU, manifest: {
                ...UU.manifest,
                name: FU.name,
                author: FU.ownerName,
                description: FU.description || null
              }
            };
          case "update": {
            if (null === tU) return;
            const {
              sourceHash: aU,
              name: gU,
              ownerName: pU,
              description: nU
            } = FU, NU = await (0, AU.b)({
              packId: uU.packId,
              sourceHash: aU,
              name: gU,
              ownerName: pU,
              description: nU
            }, tU);
            if ("loaded" === NU.kind && null !== NU.stored.validation) return NU.stored;
            const dU = "failed" === NU.kind ? NU.reason : "no WebGPU device could check it";
            return console.warn(`Didn't update shader pack ${uU.packId}: ${dU}`), "failed" === NU.kind && KU.includes(NU.reason) ? {
              ...UU,
              listing: {
                ...uU,
                rejectedSourceHash: aU
              }
            } : void 0
          }
        }
      }(UU, uU, LU, bU);
      return void 0 === qU || (await (0, oU.replaceShaderPack)(UU, qU, bU) ? (null !== qU && qU.files === UU.files || (0, dU.e)(), !0) : (console.warn("Didn't apply the shader pack listing's update: the stored pack changed or couldn't be written"), JSON.stringify(await (0, WU.g)()) === JSON.stringify(UU)))
    }
  },
  8242: (UU, uU, FU) => {
    FU.d(uU, {
      C: () => gU,
      D: () => nU,
      E: () => pU,
      F: () => tU,
      J: () => WU,
      L: () => AU,
      O: () => iU,
      R: () => oU,
      S: () => dU,
      e: () => LU,
      h: () => bU,
      k: () => eU,
      l: () => KU,
      o: () => vU,
      q: () => xU,
      s: () => GU,
      v: () => NU,
      y: () => aU,
      z: () => sU
    });
    const tU = ["forest", "desert", "water", "night", "cave"];
    const aU = {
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
      gU = ["popular", "updated", "newest"],
      pU = 3,
      nU = 32,
      NU = 300;

    function dU(UU, uU) {
      return UU.slice(0, uU).replace(/[\uD800-\uDBFF]$/, "")
    }
    const AU = 64,
      oU = 512,
      WU = 18e5;

    function KU(UU) {
      const uU = UU,
        FU = null === uU || void 0 === uU ? void 0 : uU.files;
      return "number" === typeof(null === uU || void 0 === uU ? void 0 : uU.apiVersion) && "string" === typeof uU.name && (null === uU.author || "string" === typeof uU.author) && (void 0 === uU.keepCircleShadows || "boolean" === typeof uU.keepCircleShadows) && "object" === typeof FU && null !== FU && Object.values(FU).every((UU => "string" === typeof UU))
    }

    function xU(UU, uU) {
      return {
        apiVersion: uU.apiVersion,
        name: UU.name,
        author: UU.ownerName,
        description: UU.description || null,
        keepCircleShadows: !0 === uU.keepCircleShadows
      }
    }
    const LU = "Bloxdhub",
      eU = "https://bloxdhub.com/shaders";

    function bU(UU) {
      return `https://bloxdhub.com/workshop/${encodeURIComponent(UU)}`
    }
    const qU = "Screenshot generation failed.",
      CU = "Its screenshots couldn't be generated:";

    function vU(UU) {
      var uU;
      return UU === qU || null !== (uU = null === UU || void 0 === UU ? void 0 : UU.startsWith(CU)) && void 0 !== uU && uU
    }

    function iU(UU, uU) {
      return `shaderPacks/${UU}/${uU}.json`
    }

    function sU(UU, uU, FU, tU) {
      return null === uU.renderId ? GU(UU, uU.baselineVersion, FU, tU) : `${UU}/${function(UU,uU,FU,tU){return`shaderPacks/${UU}/${uU}/${FU}-${tU}.webp`}(uU.packId,uU.renderId,FU,tU)}`
    }

    function GU(UU, uU, FU, tU) {
      return `${UU}/${function(UU,uU,FU){return`shaderPacks/baseline/${UU}/${uU}-${FU}.webp`}(uU,FU,tU)}`
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);