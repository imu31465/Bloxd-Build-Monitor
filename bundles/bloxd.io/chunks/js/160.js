export const id = 160;
export const ids = [160, 337];
export const modules = {
  45042: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => jP,
      installListedShaderPack: () => gP
    });
    var AP = RP(8653),
      fP = RP(5006),
      sP = RP(1453),
      SP = RP(8718),
      GP = RP(5002),
      lP = RP(4997),
      wP = RP(8754),
      IP = RP(8746);
    async function gP(PP) {
      const JP = await (0, SP.loadPageShaderPackCompiler)();
      if (null === JP) return {
        kind: "failed",
        reason: "compiler"
      };
      const RP = await jP(PP, JP);
      return "failed" === RP.kind ? RP : await (0, wP.saveShaderPack)(RP.stored, JP) ? ((0, lP.d)(), RP) : {
        kind: "failed",
        reason: "save"
      }
    }
    async function jP(PP, JP) {
      const RP = await async function(PP) {
        let {
          packId: JP,
          sourceHash: RP
        } = PP;
        try {
          const PP = await fetch(`${sP.clientSideServerUrls.s3Url}/${(0,AP.U)(JP,RP)}`, {
            headers: {
              Accept: "application/json"
            }
          });
          if (!PP.ok) return console.error(`Failed to download shader pack ${JP} (${PP.status})`), null;
          const fP = await PP.json();
          return "object" !== typeof fP || null === fP ? (console.error(`Shader pack ${JP}'s source isn't an object`), null) : fP
        } catch (fP) {
          return console.error(`Failed to download shader pack ${JP}`, fP), null
        }
      }(PP);
      if (null === RP) return {
        kind: "failed",
        reason: "download"
      };
      const {
        apiVersion: SP,
        keepCircleShadows: lP
      } = RP;
      if (!(0, GP.h)(SP)) return {
        kind: "failed",
        reason: "apiVersion"
      };
      const gP = (0, fP.u)(RP.files);
      if ("string" === typeof gP) return console.error(`A listed shader pack breaks the pack rules: ${gP}`), {
        kind: "failed",
        reason: "invalid"
      };
      const jP = await (0, IP.f)(JP, gP, !1);
      if (!1 === (null === jP || void 0 === jP ? void 0 : jP.ok)) return {
        kind: "failed",
        reason: "errors"
      };
      const vP = {
        manifest: (0, AP.o)(PP, {
          apiVersion: SP,
          keepCircleShadows: lP
        }),
        files: gP
      };
      return {
        kind: "loaded",
        stored: (0, wP.toStoredShaderPack)(vP, jP, {
          packId: PP.packId,
          sourceHash: PP.sourceHash
        })
      }
    }
  },
  57175: (PP, JP, RP) => {
    RP.d(JP, {
      followListingUpdates: () => yP
    });
    var AP = RP(151),
      fP = RP(16),
      sP = RP(1843),
      SP = RP(1364),
      GP = RP(8718),
      lP = RP(5002),
      wP = RP(4997),
      IP = RP(45042),
      gP = RP(8754),
      jP = RP(5023);
    const vP = ["apiVersion", "invalid", "errors"];
    async function yP(PP, JP) {
      const RP = await SP.userContextManager.getCurrentUserContext(),
        yP = await sP.e.getShaderPackVersions(RP, [JP.packId]),
        zP = function(PP, JP, RP) {
          var AP;
          if (void 0 === RP || "unlisted" === RP.status) return {
            kind: "none"
          };
          if ("banned" === RP.status) return {
            kind: "remove"
          };
          if (!(0, lP.h)(RP.apiVersion)) return {
            kind: "none"
          };
          const {
            sourceHash: fP,
            name: sP,
            ownerName: SP,
            description: GP
          } = RP;
          return fP !== JP.sourceHash && fP !== JP.rejectedSourceHash ? {
            kind: "update",
            sourceHash: fP,
            name: sP,
            ownerName: SP,
            description: GP
          } : sP !== PP.manifest.name || SP !== PP.manifest.author || (GP || null) !== (null !== (AP = PP.manifest.description) && void 0 !== AP ? AP : null) ? {
            kind: "rename",
            name: sP,
            ownerName: SP,
            description: GP
          } : {
            kind: "none"
          }
        }(PP, JP, (0, AP.b)(yP, JP.packId));
      if ("update" === zP.kind && "landingPage" !== fP.e.get("gameState")) return !1;
      const pP = "update" === zP.kind || "rename" === zP.kind,
        xP = pP ? await (0, GP.loadPageShaderPackCompiler)() : null;
      if (pP && null === xP) return console.warn(`Didn't follow shader pack ${JP.packId}'s listing: the shader pack compiler couldn't load`), !0;
      const LP = await async function(PP, JP, RP, AP) {
        switch (RP.kind) {
          case "none":
            return;
          case "remove":
            return null;
          case "rename":
            return {
              ...PP, manifest: {
                ...PP.manifest,
                name: RP.name,
                author: RP.ownerName,
                description: RP.description || null
              }
            };
          case "update": {
            if (null === AP) return;
            const {
              sourceHash: fP,
              name: sP,
              ownerName: SP,
              description: GP
            } = RP, lP = await (0, IP.d)({
              packId: JP.packId,
              sourceHash: fP,
              name: sP,
              ownerName: SP,
              description: GP
            }, AP);
            if ("loaded" === lP.kind && null !== lP.stored.validation) return lP.stored;
            const wP = "failed" === lP.kind ? lP.reason : "no WebGPU device could check it";
            return console.warn(`Didn't update shader pack ${JP.packId}: ${wP}`), "failed" === lP.kind && vP.includes(lP.reason) ? {
              ...PP,
              listing: {
                ...JP,
                rejectedSourceHash: fP
              }
            } : void 0
          }
        }
      }(PP, JP, zP, xP);
      return void 0 === LP || (await (0, gP.replaceShaderPack)(PP, LP, xP) ? (null !== LP && LP.files === PP.files || (0, wP.d)(), !0) : (console.warn("Didn't apply the shader pack listing's update: the stored pack changed or couldn't be written"), JSON.stringify(await (0, jP.c)()) === JSON.stringify(PP)))
    }
  },
  8653: (PP, JP, RP) => {
    RP.d(JP, {
      B: () => sP,
      E: () => GP,
      H: () => SP,
      K: () => AP,
      N: () => jP,
      R: () => IP,
      U: () => nP,
      Y: () => gP,
      _: () => wP,
      b: () => zP,
      d: () => xP,
      f: () => pP,
      h: () => vP,
      k: () => ZP,
      o: () => yP,
      p: () => TP,
      t: () => lP,
      v: () => fP,
      x: () => DP
    });
    const AP = ["forest", "desert", "water", "night", "cave"];
    const fP = {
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
      sP = ["popular", "updated", "newest"],
      SP = 3,
      GP = 32,
      lP = 300;

    function wP(PP, JP) {
      return PP.slice(0, JP).replace(/[\uD800-\uDBFF]$/, "")
    }
    const IP = 64,
      gP = 512,
      jP = 18e5;

    function vP(PP) {
      const JP = PP,
        RP = null === JP || void 0 === JP ? void 0 : JP.files;
      return "number" === typeof(null === JP || void 0 === JP ? void 0 : JP.apiVersion) && "string" === typeof JP.name && (null === JP.author || "string" === typeof JP.author) && (void 0 === JP.keepCircleShadows || "boolean" === typeof JP.keepCircleShadows) && "object" === typeof RP && null !== RP && Object.values(RP).every((PP => "string" === typeof PP))
    }

    function yP(PP, JP) {
      return {
        apiVersion: JP.apiVersion,
        name: PP.name,
        author: PP.ownerName,
        description: PP.description || null,
        keepCircleShadows: !0 === JP.keepCircleShadows
      }
    }
    const zP = "Bloxdhub",
      pP = "https://bloxdhub.com/shaders";

    function xP(PP) {
      return `https://bloxdhub.com/workshop/${encodeURIComponent(PP)}`
    }
    const LP = "Screenshot generation failed.",
      HP = "Its screenshots couldn't be generated:";

    function ZP(PP) {
      var JP;
      return PP === LP || null !== (JP = null === PP || void 0 === PP ? void 0 : PP.startsWith(HP)) && void 0 !== JP && JP
    }

    function nP(PP, JP) {
      return `shaderPacks/${PP}/${JP}.json`
    }

    function DP(PP, JP, RP, AP) {
      return null === JP.renderId ? TP(PP, JP.baselineVersion, RP, AP) : `${PP}/${function(PP,JP,RP,AP){return`shaderPacks/${PP}/${JP}/${RP}-${AP}.webp`}(JP.packId,JP.renderId,RP,AP)}`
    }

    function TP(PP, JP, RP, AP) {
      return `${PP}/${function(PP,JP,RP){return`shaderPacks/baseline/${PP}/${JP}-${RP}.webp`}(JP,RP,AP)}`
    }
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);