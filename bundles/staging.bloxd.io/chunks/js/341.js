export const id = 341;
export const ids = [341];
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
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);