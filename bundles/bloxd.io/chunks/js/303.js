export const id = 303;
export const ids = [303];
export const modules = {
  41808: (ff, tf, If) => {
    If.d(tf, {
      d: () => zf,
      installListedShaderPack: () => Df
    });
    var bf = If(8693),
      ef = If(5184),
      Lf = If(1387),
      nf = If(8747),
      Ef = If(5179),
      af = If(5175),
      df = If(8794),
      sf = If(8783);
    async function Df(ff) {
      const tf = await (0, nf.loadPageShaderPackCompiler)();
      if (null === tf) return {
        kind: "failed",
        reason: "compiler"
      };
      const If = await zf(ff, tf);
      return "failed" === If.kind ? If : await (0, df.saveShaderPack)(If.stored, tf) ? ((0, af.e)(), If) : {
        kind: "failed",
        reason: "save"
      }
    }
    async function zf(ff, tf) {
      const If = await async function(ff) {
        let {
          packId: tf,
          sourceHash: If
        } = ff;
        try {
          const ff = await fetch(`${Lf.clientSideServerUrls.s3Url}/${(0,bf.S)(tf,If)}`, {
            headers: {
              Accept: "application/json"
            }
          });
          if (!ff.ok) return console.error(`Failed to download shader pack ${tf} (${ff.status})`), null;
          const ef = await ff.json();
          return "object" !== typeof ef || null === ef ? (console.error(`Shader pack ${tf}'s source isn't an object`), null) : ef
        } catch (ef) {
          return console.error(`Failed to download shader pack ${tf}`, ef), null
        }
      }(ff);
      if (null === If) return {
        kind: "failed",
        reason: "download"
      };
      const {
        apiVersion: nf,
        keepCircleShadows: af
      } = If;
      if (!(0, Ef.g)(nf)) return {
        kind: "failed",
        reason: "apiVersion"
      };
      const Df = (0, ef.v)(If.files);
      if ("string" === typeof Df) return console.error(`A listed shader pack breaks the pack rules: ${Df}`), {
        kind: "failed",
        reason: "invalid"
      };
      const zf = await (0, sf.i)(tf, Df, !1);
      if (!1 === (null === zf || void 0 === zf ? void 0 : zf.ok)) return {
        kind: "failed",
        reason: "errors"
      };
      const uf = {
        manifest: (0, bf.u)(ff, {
          apiVersion: nf,
          keepCircleShadows: af
        }),
        files: Df
      };
      return {
        kind: "loaded",
        stored: (0, df.toStoredShaderPack)(uf, zf, {
          packId: ff.packId,
          sourceHash: ff.sourceHash
        })
      }
    }
  }
};
Object.freeze(modules);
for (const ff in modules) Object.freeze(modules[ff]);