export const id = 329;
export const ids = [329];
export const modules = {
  44246: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => Ks,
      installListedShaderPack: () => Ns
    });
    var fs = xs(8337),
      Bs = xs(4511),
      Gs = xs(1429),
      Ys = xs(8393),
      Xs = xs(4507),
      rs = xs(4500),
      Es = xs(8428),
      qs = xs(8416);
    async function Ns(ss) {
      const ds = await (0, Ys.loadPageShaderPackCompiler)();
      if (null === ds) return {
        kind: "failed",
        reason: "compiler"
      };
      const xs = await Ks(ss, ds);
      return "failed" === xs.kind ? xs : await (0, Es.saveShaderPack)(xs.stored, ds) ? ((0, rs.h)(), xs) : {
        kind: "failed",
        reason: "save"
      }
    }
    async function Ks(ss, ds) {
      const xs = await async function(ss) {
        let {
          packId: ds,
          sourceHash: xs
        } = ss;
        try {
          const ss = await fetch(`${Gs.clientSideServerUrls.s3Url}/${(0,fs.S)(ds,xs)}`, {
            headers: {
              Accept: "application/json"
            }
          });
          if (!ss.ok) return console.error(`Failed to download shader pack ${ds} (${ss.status})`), null;
          const Bs = await ss.json();
          return "object" !== typeof Bs || null === Bs ? (console.error(`Shader pack ${ds}'s source isn't an object`), null) : Bs
        } catch (Bs) {
          return console.error(`Failed to download shader pack ${ds}`, Bs), null
        }
      }(ss);
      if (null === xs) return {
        kind: "failed",
        reason: "download"
      };
      const {
        apiVersion: Ys,
        keepCircleShadows: rs
      } = xs;
      if (!(0, Xs.i)(Ys)) return {
        kind: "failed",
        reason: "apiVersion"
      };
      const Ns = (0, Bs.v)(xs.files);
      if ("string" === typeof Ns) return console.error(`A listed shader pack breaks the pack rules: ${Ns}`), {
        kind: "failed",
        reason: "invalid"
      };
      const Ks = await (0, qs.i)(ds, Ns, !1);
      if (!1 === (null === Ks || void 0 === Ks ? void 0 : Ks.ok)) return {
        kind: "failed",
        reason: "errors"
      };
      const ws = {
        manifest: (0, fs.n)(ss, {
          apiVersion: Ys,
          keepCircleShadows: rs
        }),
        files: Ns
      };
      return {
        kind: "loaded",
        stored: (0, Es.toStoredShaderPack)(ws, Ks, {
          packId: ss.packId,
          sourceHash: ss.sourceHash
        })
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);