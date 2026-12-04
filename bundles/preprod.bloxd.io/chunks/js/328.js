export const id = 328;
export const ids = [328];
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
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);