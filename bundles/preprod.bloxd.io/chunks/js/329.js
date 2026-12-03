export const id = 329;
export const ids = [329];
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
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);