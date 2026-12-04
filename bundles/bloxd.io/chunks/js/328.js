export const id = 328;
export const ids = [328];
export const modules = {
  44034: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => ds,
      installListedShaderPack: () => Xs
    });
    var Ps = qs(8277),
      as = qs(4472),
      Ys = qs(1480),
      bs = qs(8328),
      gs = qs(4464),
      vs = qs(4458),
      Fs = qs(8366),
      zs = qs(8355);
    async function Xs(ss) {
      const Ms = await (0, bs.loadPageShaderPackCompiler)();
      if (null === Ms) return {
        kind: "failed",
        reason: "compiler"
      };
      const qs = await ds(ss, Ms);
      return "failed" === qs.kind ? qs : await (0, Fs.saveShaderPack)(qs.stored, Ms) ? ((0, vs.e)(), qs) : {
        kind: "failed",
        reason: "save"
      }
    }
    async function ds(ss, Ms) {
      const qs = await async function(ss) {
        let {
          packId: Ms,
          sourceHash: qs
        } = ss;
        try {
          const ss = await fetch(`${Ys.clientSideServerUrls.s3Url}/${(0,Ps.Q)(Ms,qs)}`, {
            headers: {
              Accept: "application/json"
            }
          });
          if (!ss.ok) return console.error(`Failed to download shader pack ${Ms} (${ss.status})`), null;
          const as = await ss.json();
          return "object" !== typeof as || null === as ? (console.error(`Shader pack ${Ms}'s source isn't an object`), null) : as
        } catch (as) {
          return console.error(`Failed to download shader pack ${Ms}`, as), null
        }
      }(ss);
      if (null === qs) return {
        kind: "failed",
        reason: "download"
      };
      const {
        apiVersion: bs,
        keepCircleShadows: vs
      } = qs;
      if (!(0, gs.g)(bs)) return {
        kind: "failed",
        reason: "apiVersion"
      };
      const Xs = (0, as.w)(qs.files);
      if ("string" === typeof Xs) return console.error(`A listed shader pack breaks the pack rules: ${Xs}`), {
        kind: "failed",
        reason: "invalid"
      };
      const ds = await (0, zs.g)(Ms, Xs, !1);
      if (!1 === (null === ds || void 0 === ds ? void 0 : ds.ok)) return {
        kind: "failed",
        reason: "errors"
      };
      const os = {
        manifest: (0, Ps.p)(ss, {
          apiVersion: bs,
          keepCircleShadows: vs
        }),
        files: Xs
      };
      return {
        kind: "loaded",
        stored: (0, Fs.toStoredShaderPack)(os, ds, {
          packId: ss.packId,
          sourceHash: ss.sourceHash
        })
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);