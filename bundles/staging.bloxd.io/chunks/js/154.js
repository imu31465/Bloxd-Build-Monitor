export const id = 154;
export const ids = [154, 328];
export const modules = {
  43954: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => kF,
      installListedShaderPack: () => GF
    });
    var KF = IF(8377),
      sF = IF(4446),
      AF = IF(1400),
      uF = IF(8422),
      iF = IF(4443),
      bF = IF(4441),
      oF = IF(8463),
      rF = IF(8449);
    async function GF(FF) {
      const cF = await (0, uF.loadPageShaderPackCompiler)();
      if (null === cF) return {
        kind: "failed",
        reason: "compiler"
      };
      const IF = await kF(FF, cF);
      return "failed" === IF.kind ? IF : await (0, oF.saveShaderPack)(IF.stored, cF) ? ((0, bF.e)(), IF) : {
        kind: "failed",
        reason: "save"
      }
    }
    async function kF(FF, cF) {
      const IF = await async function(FF) {
        let {
          packId: cF,
          sourceHash: IF
        } = FF;
        try {
          const FF = await fetch(`${AF.clientSideServerUrls.s3Url}/${(0,KF.S)(cF,IF)}`, {
            headers: {
              Accept: "application/json"
            }
          });
          if (!FF.ok) return console.error(`Failed to download shader pack ${cF} (${FF.status})`), null;
          const sF = await FF.json();
          return "object" !== typeof sF || null === sF ? (console.error(`Shader pack ${cF}'s source isn't an object`), null) : sF
        } catch (sF) {
          return console.error(`Failed to download shader pack ${cF}`, sF), null
        }
      }(FF);
      if (null === IF) return {
        kind: "failed",
        reason: "download"
      };
      const {
        apiVersion: uF,
        keepCircleShadows: bF
      } = IF;
      if (!(0, iF.i)(uF)) return {
        kind: "failed",
        reason: "apiVersion"
      };
      const GF = (0, sF.s)(IF.files);
      if ("string" === typeof GF) return console.error(`A listed shader pack breaks the pack rules: ${GF}`), {
        kind: "failed",
        reason: "invalid"
      };
      const kF = await (0, rF.i)(cF, GF, !1);
      if (!1 === (null === kF || void 0 === kF ? void 0 : kF.ok)) return {
        kind: "failed",
        reason: "errors"
      };
      const QF = {
        manifest: (0, KF.p)(FF, {
          apiVersion: uF,
          keepCircleShadows: bF
        }),
        files: GF
      };
      return {
        kind: "loaded",
        stored: (0, oF.toStoredShaderPack)(QF, kF, {
          packId: FF.packId,
          sourceHash: FF.sourceHash
        })
      }
    }
  },
  55886: (FF, cF, IF) => {
    IF.d(cF, {
      followListingUpdates: () => YF
    });
    var KF = IF(147),
      sF = IF(26),
      AF = IF(1756),
      uF = IF(1322),
      iF = IF(8422),
      bF = IF(4443),
      oF = IF(4441),
      rF = IF(43954),
      GF = IF(8463),
      kF = IF(4461);
    const QF = ["apiVersion", "invalid", "errors"];
    async function YF(FF, cF) {
      const IF = await uF.userContextManager.getCurrentUserContext(),
        YF = await AF.d.getShaderPackVersions(IF, [cF.packId]),
        zF = function(FF, cF, IF) {
          var KF;
          if (void 0 === IF || "unlisted" === IF.status) return {
            kind: "none"
          };
          if ("banned" === IF.status) return {
            kind: "remove"
          };
          if (!(0, bF.i)(IF.apiVersion)) return {
            kind: "none"
          };
          const {
            sourceHash: sF,
            name: AF,
            ownerName: uF,
            description: iF
          } = IF;
          return sF !== cF.sourceHash && sF !== cF.rejectedSourceHash ? {
            kind: "update",
            sourceHash: sF,
            name: AF,
            ownerName: uF,
            description: iF
          } : AF !== FF.manifest.name || uF !== FF.manifest.author || (iF || null) !== (null !== (KF = FF.manifest.description) && void 0 !== KF ? KF : null) ? {
            kind: "rename",
            name: AF,
            ownerName: uF,
            description: iF
          } : {
            kind: "none"
          }
        }(FF, cF, (0, KF.d)(YF, cF.packId));
      if ("update" === zF.kind && "landingPage" !== sF.c.get("gameState")) return !1;
      const BF = "update" === zF.kind || "rename" === zF.kind,
        JF = BF ? await (0, iF.loadPageShaderPackCompiler)() : null;
      if (BF && null === JF) return console.warn(`Didn't follow shader pack ${cF.packId}'s listing: the shader pack compiler couldn't load`), !0;
      const SF = await async function(FF, cF, IF, KF) {
        switch (IF.kind) {
          case "none":
            return;
          case "remove":
            return null;
          case "rename":
            return {
              ...FF, manifest: {
                ...FF.manifest,
                name: IF.name,
                author: IF.ownerName,
                description: IF.description || null
              }
            };
          case "update": {
            if (null === KF) return;
            const {
              sourceHash: sF,
              name: AF,
              ownerName: uF,
              description: iF
            } = IF, bF = await (0, rF.e)({
              packId: cF.packId,
              sourceHash: sF,
              name: AF,
              ownerName: uF,
              description: iF
            }, KF);
            if ("loaded" === bF.kind && null !== bF.stored.validation) return bF.stored;
            const oF = "failed" === bF.kind ? bF.reason : "no WebGPU device could check it";
            return console.warn(`Didn't update shader pack ${cF.packId}: ${oF}`), "failed" === bF.kind && QF.includes(bF.reason) ? {
              ...FF,
              listing: {
                ...cF,
                rejectedSourceHash: sF
              }
            } : void 0
          }
        }
      }(FF, cF, zF, JF);
      return void 0 === SF || (await (0, GF.replaceShaderPack)(FF, SF, JF) ? (null !== SF && SF.files === FF.files || (0, oF.e)(), !0) : (console.warn("Didn't apply the shader pack listing's update: the stored pack changed or couldn't be written"), JSON.stringify(await (0, kF.i)()) === JSON.stringify(FF)))
    }
  },
  8377: (FF, cF, IF) => {
    IF.d(cF, {
      B: () => AF,
      F: () => iF,
      I: () => uF,
      L: () => KF,
      P: () => kF,
      Q: () => rF,
      S: () => RF,
      V: () => GF,
      Z: () => oF,
      d: () => zF,
      h: () => JF,
      j: () => BF,
      l: () => QF,
      o: () => tF,
      p: () => YF,
      q: () => fF,
      t: () => bF,
      w: () => sF,
      z: () => pF
    });
    const KF = ["forest", "desert", "water", "night", "cave"];
    const sF = {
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
      AF = ["popular", "updated", "newest"],
      uF = 3,
      iF = 32,
      bF = 300;

    function oF(FF, cF) {
      return FF.slice(0, cF).replace(/[\uD800-\uDBFF]$/, "")
    }
    const rF = 64,
      GF = 512,
      kF = 18e5;

    function QF(FF) {
      const cF = FF,
        IF = null === cF || void 0 === cF ? void 0 : cF.files;
      return "number" === typeof(null === cF || void 0 === cF ? void 0 : cF.apiVersion) && "string" === typeof cF.name && (null === cF.author || "string" === typeof cF.author) && (void 0 === cF.keepCircleShadows || "boolean" === typeof cF.keepCircleShadows) && "object" === typeof IF && null !== IF && Object.values(IF).every((FF => "string" === typeof FF))
    }

    function YF(FF, cF) {
      return {
        apiVersion: cF.apiVersion,
        name: FF.name,
        author: FF.ownerName,
        description: FF.description || null,
        keepCircleShadows: !0 === cF.keepCircleShadows
      }
    }
    const zF = "Bloxdhub",
      BF = "https://bloxdhub.com/shaders";

    function JF(FF) {
      return `https://bloxdhub.com/workshop/${encodeURIComponent(FF)}`
    }
    const SF = "Screenshot generation failed.",
      VF = "Its screenshots couldn't be generated:";

    function tF(FF) {
      var cF;
      return FF === SF || null !== (cF = null === FF || void 0 === FF ? void 0 : FF.startsWith(VF)) && void 0 !== cF && cF
    }

    function RF(FF, cF) {
      return `shaderPacks/${FF}/${cF}.json`
    }

    function pF(FF, cF, IF, KF) {
      return null === cF.renderId ? fF(FF, cF.baselineVersion, IF, KF) : `${FF}/${function(FF,cF,IF,KF){return`shaderPacks/${FF}/${cF}/${IF}-${KF}.webp`}(cF.packId,cF.renderId,IF,KF)}`
    }

    function fF(FF, cF, IF, KF) {
      return `${FF}/${function(FF,cF,IF){return`shaderPacks/baseline/${FF}/${cF}-${IF}.webp`}(cF,IF,KF)}`
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);