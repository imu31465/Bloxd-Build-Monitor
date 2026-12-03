export const id = 329;
export const ids = [329];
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
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);