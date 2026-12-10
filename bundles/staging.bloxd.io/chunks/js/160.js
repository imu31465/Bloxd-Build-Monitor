export const id = 160;
export const ids = [160, 341];
export const modules = {
  45257: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => dN,
      installListedShaderPack: () => rN
    });
    var tN = eN(9051),
      ON = eN(5292),
      VN = eN(1448),
      uN = eN(9100),
      KN = eN(5290),
      HN = eN(5288),
      FN = eN(9140),
      fN = eN(9130);
    async function rN(NN) {
      const nN = await (0, uN.loadPageShaderPackCompiler)();
      if (null === nN) return {
        kind: "failed",
        reason: "compiler"
      };
      const eN = await dN(NN, nN);
      return "failed" === eN.kind ? eN : await (0, FN.saveShaderPack)(eN.stored, nN) ? ((0, HN.f)(), eN) : {
        kind: "failed",
        reason: "save"
      }
    }
    async function dN(NN, nN) {
      const eN = await async function(NN) {
        let {
          packId: nN,
          sourceHash: eN
        } = NN;
        try {
          const NN = await fetch(`${VN.clientSideServerUrls.s3Url}/${(0,tN.M)(nN,eN)}`, {
            headers: {
              Accept: "application/json"
            }
          });
          if (!NN.ok) return console.error(`Failed to download shader pack ${nN} (${NN.status})`), null;
          const ON = await NN.json();
          return "object" !== typeof ON || null === ON ? (console.error(`Shader pack ${nN}'s source isn't an object`), null) : ON
        } catch (ON) {
          return console.error(`Failed to download shader pack ${nN}`, ON), null
        }
      }(NN);
      if (null === eN) return {
        kind: "failed",
        reason: "download"
      };
      const {
        apiVersion: uN,
        keepCircleShadows: HN
      } = eN;
      if (!(0, KN.e)(uN)) return {
        kind: "failed",
        reason: "apiVersion"
      };
      const rN = (0, ON.r)(eN.files);
      if ("string" === typeof rN) return console.error(`A listed shader pack breaks the pack rules: ${rN}`), {
        kind: "failed",
        reason: "invalid"
      };
      const dN = await (0, fN.i)(nN, rN, !1);
      if (!1 === (null === dN || void 0 === dN ? void 0 : dN.ok)) return {
        kind: "failed",
        reason: "errors"
      };
      const LN = {
        manifest: (0, tN.p)(NN, {
          apiVersion: uN,
          keepCircleShadows: HN
        }),
        files: rN
      };
      return {
        kind: "loaded",
        stored: (0, FN.toStoredShaderPack)(LN, dN, {
          packId: NN.packId,
          sourceHash: NN.sourceHash
        })
      }
    }
  },
  57359: (NN, nN, eN) => {
    eN.d(nN, {
      followListingUpdates: () => BN
    });
    var tN = eN(145),
      ON = eN(21),
      VN = eN(1862),
      uN = eN(1375),
      KN = eN(9100),
      HN = eN(5290),
      FN = eN(5288),
      fN = eN(45257),
      rN = eN(9140),
      dN = eN(5300);
    const LN = ["apiVersion", "invalid", "errors"];
    async function BN(NN, nN) {
      const eN = await uN.userContextManager.getCurrentUserContext(),
        BN = await VN.d.getShaderPackVersions(eN, [nN.packId]),
        jN = function(NN, nN, eN) {
          var tN;
          if (void 0 === eN || "unlisted" === eN.status) return {
            kind: "none"
          };
          if ("banned" === eN.status) return {
            kind: "remove"
          };
          if (!(0, HN.e)(eN.apiVersion)) return {
            kind: "none"
          };
          const {
            sourceHash: ON,
            name: VN,
            ownerName: uN,
            description: KN
          } = eN;
          return ON !== nN.sourceHash && ON !== nN.rejectedSourceHash ? {
            kind: "update",
            sourceHash: ON,
            name: VN,
            ownerName: uN,
            description: KN
          } : VN !== NN.manifest.name || uN !== NN.manifest.author || (KN || null) !== (null !== (tN = NN.manifest.description) && void 0 !== tN ? tN : null) ? {
            kind: "rename",
            name: VN,
            ownerName: uN,
            description: KN
          } : {
            kind: "none"
          }
        }(NN, nN, (0, tN.c)(BN, nN.packId));
      if ("update" === jN.kind && "landingPage" !== ON.d.get("gameState")) return !1;
      const TN = "update" === jN.kind || "rename" === jN.kind,
        hN = TN ? await (0, KN.loadPageShaderPackCompiler)() : null;
      if (TN && null === hN) return console.warn(`Didn't follow shader pack ${nN.packId}'s listing: the shader pack compiler couldn't load`), !0;
      const RN = await async function(NN, nN, eN, tN) {
        switch (eN.kind) {
          case "none":
            return;
          case "remove":
            return null;
          case "rename":
            return {
              ...NN, manifest: {
                ...NN.manifest,
                name: eN.name,
                author: eN.ownerName,
                description: eN.description || null
              }
            };
          case "update": {
            if (null === tN) return;
            const {
              sourceHash: ON,
              name: VN,
              ownerName: uN,
              description: KN
            } = eN, HN = await (0, fN.d)({
              packId: nN.packId,
              sourceHash: ON,
              name: VN,
              ownerName: uN,
              description: KN
            }, tN);
            if ("loaded" === HN.kind && null !== HN.stored.validation) return HN.stored;
            const FN = "failed" === HN.kind ? HN.reason : "no WebGPU device could check it";
            return console.warn(`Didn't update shader pack ${nN.packId}: ${FN}`), "failed" === HN.kind && LN.includes(HN.reason) ? {
              ...NN,
              listing: {
                ...nN,
                rejectedSourceHash: ON
              }
            } : void 0
          }
        }
      }(NN, nN, jN, hN);
      return void 0 === RN || (await (0, rN.replaceShaderPack)(NN, RN, hN) ? (null !== RN && RN.files === NN.files || (0, FN.f)(), !0) : (console.warn("Didn't apply the shader pack listing's update: the stored pack changed or couldn't be written"), JSON.stringify(await (0, dN.e)()) === JSON.stringify(NN)))
    }
  },
  9051: (NN, nN, eN) => {
    eN.d(nN, {
      A: () => KN,
      C: () => uN,
      F: () => tN,
      H: () => dN,
      L: () => fN,
      M: () => gN,
      O: () => rN,
      P: () => FN,
      b: () => jN,
      d: () => hN,
      f: () => TN,
      j: () => LN,
      l: () => YN,
      p: () => BN,
      t: () => iN,
      v: () => HN,
      w: () => ON,
      y: () => JN,
      z: () => VN
    });
    const tN = ["forest", "desert", "water", "night", "cave"];
    const ON = {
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
      VN = ["popular", "updated", "newest"],
      uN = 3,
      KN = 32,
      HN = 300;

    function FN(NN, nN) {
      return NN.slice(0, nN).replace(/[\uD800-\uDBFF]$/, "")
    }
    const fN = 64,
      rN = 512,
      dN = 18e5;

    function LN(NN) {
      const nN = NN,
        eN = null === nN || void 0 === nN ? void 0 : nN.files;
      return "number" === typeof(null === nN || void 0 === nN ? void 0 : nN.apiVersion) && "string" === typeof nN.name && (null === nN.author || "string" === typeof nN.author) && (void 0 === nN.keepCircleShadows || "boolean" === typeof nN.keepCircleShadows) && "object" === typeof eN && null !== eN && Object.values(eN).every((NN => "string" === typeof NN))
    }

    function BN(NN, nN) {
      return {
        apiVersion: nN.apiVersion,
        name: NN.name,
        author: NN.ownerName,
        description: NN.description || null,
        keepCircleShadows: !0 === nN.keepCircleShadows
      }
    }
    const jN = "Bloxdhub",
      TN = "https://bloxdhub.com/shaders";

    function hN(NN) {
      return `https://bloxdhub.com/workshop/${encodeURIComponent(NN)}`
    }
    const RN = "Screenshot generation failed.",
      XN = "Its screenshots couldn't be generated:";

    function YN(NN) {
      var nN;
      return NN === RN || null !== (nN = null === NN || void 0 === NN ? void 0 : NN.startsWith(XN)) && void 0 !== nN && nN
    }

    function gN(NN, nN) {
      return `shaderPacks/${NN}/${nN}.json`
    }

    function JN(NN, nN, eN, tN) {
      return null === nN.renderId ? iN(NN, nN.baselineVersion, eN, tN) : `${NN}/${function(NN,nN,eN,tN){return`shaderPacks/${NN}/${nN}/${eN}-${tN}.webp`}(nN.packId,nN.renderId,eN,tN)}`
    }

    function iN(NN, nN, eN, tN) {
      return `${NN}/${function(NN,nN,eN){return`shaderPacks/baseline/${NN}/${nN}-${eN}.webp`}(nN,eN,tN)}`
    }
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);