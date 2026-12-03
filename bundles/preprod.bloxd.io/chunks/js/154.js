export const id = 154;
export const ids = [154, 329];
export const modules = {
  44143: (II, RI, sI) => {
    sI.d(RI, {
      d: () => cI,
      installListedShaderPack: () => AI
    });
    var WI = sI(8325),
      QI = sI(4532),
      TI = sI(1475),
      eI = sI(8387),
      gI = sI(4527),
      MI = sI(4520),
      OI = sI(8425),
      lI = sI(8413);
    async function AI(II) {
      const RI = await (0, eI.loadPageShaderPackCompiler)();
      if (null === RI) return {
        kind: "failed",
        reason: "compiler"
      };
      const sI = await cI(II, RI);
      return "failed" === sI.kind ? sI : await (0, OI.saveShaderPack)(sI.stored, RI) ? ((0, MI.f)(), sI) : {
        kind: "failed",
        reason: "save"
      }
    }
    async function cI(II, RI) {
      const sI = await async function(II) {
        let {
          packId: RI,
          sourceHash: sI
        } = II;
        try {
          const II = await fetch(`${TI.clientSideServerUrls.s3Url}/${(0,WI.Q)(RI,sI)}`, {
            headers: {
              Accept: "application/json"
            }
          });
          if (!II.ok) return console.error(`Failed to download shader pack ${RI} (${II.status})`), null;
          const QI = await II.json();
          return "object" !== typeof QI || null === QI ? (console.error(`Shader pack ${RI}'s source isn't an object`), null) : QI
        } catch (QI) {
          return console.error(`Failed to download shader pack ${RI}`, QI), null
        }
      }(II);
      if (null === sI) return {
        kind: "failed",
        reason: "download"
      };
      const {
        apiVersion: eI,
        keepCircleShadows: MI
      } = sI;
      if (!(0, gI.g)(eI)) return {
        kind: "failed",
        reason: "apiVersion"
      };
      const AI = (0, QI.u)(sI.files);
      if ("string" === typeof AI) return console.error(`A listed shader pack breaks the pack rules: ${AI}`), {
        kind: "failed",
        reason: "invalid"
      };
      const cI = await (0, lI.i)(RI, AI, !1);
      if (!1 === (null === cI || void 0 === cI ? void 0 : cI.ok)) return {
        kind: "failed",
        reason: "errors"
      };
      const zI = {
        manifest: (0, WI.r)(II, {
          apiVersion: eI,
          keepCircleShadows: MI
        }),
        files: AI
      };
      return {
        kind: "loaded",
        stored: (0, OI.toStoredShaderPack)(zI, cI, {
          packId: II.packId,
          sourceHash: II.sourceHash
        })
      }
    }
  },
  56008: (II, RI, sI) => {
    sI.d(RI, {
      followListingUpdates: () => JI
    });
    var WI = sI(252),
      QI = sI(30),
      TI = sI(1895),
      eI = sI(1394),
      gI = sI(8387),
      MI = sI(4527),
      OI = sI(4520),
      lI = sI(44143),
      AI = sI(8425),
      cI = sI(4544);
    const zI = ["apiVersion", "invalid", "errors"];
    async function JI(II, RI) {
      const sI = await eI.userContextManager.getCurrentUserContext(),
        JI = await TI.c.getShaderPackVersions(sI, [RI.packId]),
        qI = function(II, RI, sI) {
          var WI;
          if (void 0 === sI || "unlisted" === sI.status) return {
            kind: "none"
          };
          if ("banned" === sI.status) return {
            kind: "remove"
          };
          if (!(0, MI.g)(sI.apiVersion)) return {
            kind: "none"
          };
          const {
            sourceHash: QI,
            name: TI,
            ownerName: eI,
            description: gI
          } = sI;
          return QI !== RI.sourceHash && QI !== RI.rejectedSourceHash ? {
            kind: "update",
            sourceHash: QI,
            name: TI,
            ownerName: eI,
            description: gI
          } : TI !== II.manifest.name || eI !== II.manifest.author || (gI || null) !== (null !== (WI = II.manifest.description) && void 0 !== WI ? WI : null) ? {
            kind: "rename",
            name: TI,
            ownerName: eI,
            description: gI
          } : {
            kind: "none"
          }
        }(II, RI, (0, WI.c)(JI, RI.packId));
      if ("update" === qI.kind && "landingPage" !== QI.b.get("gameState")) return !1;
      const XI = "update" === qI.kind || "rename" === qI.kind,
        wI = XI ? await (0, gI.loadPageShaderPackCompiler)() : null;
      if (XI && null === wI) return console.warn(`Didn't follow shader pack ${RI.packId}'s listing: the shader pack compiler couldn't load`), !0;
      const EI = await async function(II, RI, sI, WI) {
        switch (sI.kind) {
          case "none":
            return;
          case "remove":
            return null;
          case "rename":
            return {
              ...II, manifest: {
                ...II.manifest,
                name: sI.name,
                author: sI.ownerName,
                description: sI.description || null
              }
            };
          case "update": {
            if (null === WI) return;
            const {
              sourceHash: QI,
              name: TI,
              ownerName: eI,
              description: gI
            } = sI, MI = await (0, lI.d)({
              packId: RI.packId,
              sourceHash: QI,
              name: TI,
              ownerName: eI,
              description: gI
            }, WI);
            if ("loaded" === MI.kind && null !== MI.stored.validation) return MI.stored;
            const OI = "failed" === MI.kind ? MI.reason : "no WebGPU device could check it";
            return console.warn(`Didn't update shader pack ${RI.packId}: ${OI}`), "failed" === MI.kind && zI.includes(MI.reason) ? {
              ...II,
              listing: {
                ...RI,
                rejectedSourceHash: QI
              }
            } : void 0
          }
        }
      }(II, RI, qI, wI);
      return void 0 === EI || (await (0, AI.replaceShaderPack)(II, EI, wI) ? (null !== EI && EI.files === II.files || (0, OI.f)(), !0) : (console.warn("Didn't apply the shader pack listing's update: the stored pack changed or couldn't be written"), JSON.stringify(await (0, cI.h)()) === JSON.stringify(II)))
    }
  },
  8325: (II, RI, sI) => {
    sI.d(RI, {
      A: () => SI,
      C: () => TI,
      D: () => gI,
      G: () => eI,
      J: () => WI,
      L: () => cI,
      O: () => lI,
      Q: () => xI,
      S: () => AI,
      W: () => OI,
      c: () => qI,
      g: () => wI,
      i: () => XI,
      m: () => zI,
      o: () => bI,
      r: () => JI,
      v: () => HI,
      x: () => MI,
      y: () => QI
    });
    const WI = ["forest", "desert", "water", "night", "cave"];
    const QI = {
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
      TI = ["popular", "updated", "newest"],
      eI = 3,
      gI = 32,
      MI = 300;

    function OI(II, RI) {
      return II.slice(0, RI).replace(/[\uD800-\uDBFF]$/, "")
    }
    const lI = 64,
      AI = 512,
      cI = 18e5;

    function zI(II) {
      const RI = II,
        sI = null === RI || void 0 === RI ? void 0 : RI.files;
      return "number" === typeof(null === RI || void 0 === RI ? void 0 : RI.apiVersion) && "string" === typeof RI.name && (null === RI.author || "string" === typeof RI.author) && (void 0 === RI.keepCircleShadows || "boolean" === typeof RI.keepCircleShadows) && "object" === typeof sI && null !== sI && Object.values(sI).every((II => "string" === typeof II))
    }

    function JI(II, RI) {
      return {
        apiVersion: RI.apiVersion,
        name: II.name,
        author: II.ownerName,
        description: II.description || null,
        keepCircleShadows: !0 === RI.keepCircleShadows
      }
    }
    const qI = "Bloxdhub",
      XI = "https://bloxdhub.com/shaders";

    function wI(II) {
      return `https://bloxdhub.com/workshop/${encodeURIComponent(II)}`
    }
    const EI = "Screenshot generation failed.",
      kI = "Its screenshots couldn't be generated:";

    function bI(II) {
      var RI;
      return II === EI || null !== (RI = null === II || void 0 === II ? void 0 : II.startsWith(kI)) && void 0 !== RI && RI
    }

    function xI(II, RI) {
      return `shaderPacks/${II}/${RI}.json`
    }

    function SI(II, RI, sI, WI) {
      return null === RI.renderId ? HI(II, RI.baselineVersion, sI, WI) : `${II}/${function(II,RI,sI,WI){return`shaderPacks/${II}/${RI}/${sI}-${WI}.webp`}(RI.packId,RI.renderId,sI,WI)}`
    }

    function HI(II, RI, sI, WI) {
      return `${II}/${function(II,RI,sI){return`shaderPacks/baseline/${II}/${RI}-${sI}.webp`}(RI,sI,WI)}`
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);