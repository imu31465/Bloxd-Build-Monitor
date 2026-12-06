export const id = 328;
export const ids = [328];
export const modules = {
  44060: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => Ds,
      installListedShaderPack: () => xs
    });
    var ks = ts(8486),
      os = ts(4560),
      Es = ts(1438),
      Ps = ts(8550),
      Os = ts(4557),
      zs = ts(4548),
      hs = ts(8592),
      ps = ts(8579);
    async function xs(ss) {
      const Cs = await (0, Ps.loadPageShaderPackCompiler)();
      if (null === Cs) return {
        kind: "failed",
        reason: "compiler"
      };
      const ts = await Ds(ss, Cs);
      return "failed" === ts.kind ? ts : await (0, hs.saveShaderPack)(ts.stored, Cs) ? ((0, zs.h)(), ts) : {
        kind: "failed",
        reason: "save"
      }
    }
    async function Ds(ss, Cs) {
      const ts = await async function(ss) {
        let {
          packId: Cs,
          sourceHash: ts
        } = ss;
        try {
          const ss = await fetch(`${Es.clientSideServerUrls.s3Url}/${(0,ks.O)(Cs,ts)}`, {
            headers: {
              Accept: "application/json"
            }
          });
          if (!ss.ok) return console.error(`Failed to download shader pack ${Cs} (${ss.status})`), null;
          const os = await ss.json();
          return "object" !== typeof os || null === os ? (console.error(`Shader pack ${Cs}'s source isn't an object`), null) : os
        } catch (os) {
          return console.error(`Failed to download shader pack ${Cs}`, os), null
        }
      }(ss);
      if (null === ts) return {
        kind: "failed",
        reason: "download"
      };
      const {
        apiVersion: Ps,
        keepCircleShadows: zs
      } = ts;
      if (!(0, Os.g)(Ps)) return {
        kind: "failed",
        reason: "apiVersion"
      };
      const xs = (0, os.v)(ts.files);
      if ("string" === typeof xs) return console.error(`A listed shader pack breaks the pack rules: ${xs}`), {
        kind: "failed",
        reason: "invalid"
      };
      const Ds = await (0, ps.g)(Cs, xs, !1);
      if (!1 === (null === Ds || void 0 === Ds ? void 0 : Ds.ok)) return {
        kind: "failed",
        reason: "errors"
      };
      const qs = {
        manifest: (0, ks.q)(ss, {
          apiVersion: Ps,
          keepCircleShadows: zs
        }),
        files: xs
      };
      return {
        kind: "loaded",
        stored: (0, hs.toStoredShaderPack)(qs, Ds, {
          packId: ss.packId,
          sourceHash: ss.sourceHash
        })
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);