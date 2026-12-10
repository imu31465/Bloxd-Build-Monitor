export const id = 341;
export const ids = [341];
export const modules = {
  45002: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => Ps,
      installListedShaderPack: () => Us
    });
    var us = Gs(8819),
      ns = Gs(5168),
      cs = Gs(1396),
      Es = Gs(8875),
      Ks = Gs(5165),
      bs = Gs(5156),
      os = Gs(8924),
      Zs = Gs(8909);
    async function Us(ss) {
      const ws = await (0, Es.loadPageShaderPackCompiler)();
      if (null === ws) return {
        kind: "failed",
        reason: "compiler"
      };
      const Gs = await Ps(ss, ws);
      return "failed" === Gs.kind ? Gs : await (0, os.saveShaderPack)(Gs.stored, ws) ? ((0, bs.c)(), Gs) : {
        kind: "failed",
        reason: "save"
      }
    }
    async function Ps(ss, ws) {
      const Gs = await async function(ss) {
        let {
          packId: ws,
          sourceHash: Gs
        } = ss;
        try {
          const ss = await fetch(`${cs.clientSideServerUrls.s3Url}/${(0,us.K)(ws,Gs)}`, {
            headers: {
              Accept: "application/json"
            }
          });
          if (!ss.ok) return console.error(`Failed to download shader pack ${ws} (${ss.status})`), null;
          const ns = await ss.json();
          return "object" !== typeof ns || null === ns ? (console.error(`Shader pack ${ws}'s source isn't an object`), null) : ns
        } catch (ns) {
          return console.error(`Failed to download shader pack ${ws}`, ns), null
        }
      }(ss);
      if (null === Gs) return {
        kind: "failed",
        reason: "download"
      };
      const {
        apiVersion: Es,
        keepCircleShadows: bs
      } = Gs;
      if (!(0, Ks.k)(Es)) return {
        kind: "failed",
        reason: "apiVersion"
      };
      const Us = (0, ns.s)(Gs.files);
      if ("string" === typeof Us) return console.error(`A listed shader pack breaks the pack rules: ${Us}`), {
        kind: "failed",
        reason: "invalid"
      };
      const Ps = await (0, Zs.h)(ws, Us, !1);
      if (!1 === (null === Ps || void 0 === Ps ? void 0 : Ps.ok)) return {
        kind: "failed",
        reason: "errors"
      };
      const xs = {
        manifest: (0, us.p)(ss, {
          apiVersion: Es,
          keepCircleShadows: bs
        }),
        files: Us
      };
      return {
        kind: "loaded",
        stored: (0, os.toStoredShaderPack)(xs, Ps, {
          packId: ss.packId,
          sourceHash: ss.sourceHash
        })
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);