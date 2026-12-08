export const id = 337;
export const ids = [337];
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
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);