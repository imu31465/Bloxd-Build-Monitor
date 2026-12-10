export const id = 303;
export const ids = [303];
export const modules = {
  41864: (rr, Wr, or) => {
    or.d(Wr, {
      e: () => Sr,
      installListedShaderPack: () => nr
    });
    var mr = or(8783),
      xr = or(5211),
      Vr = or(1343),
      Zr = or(8823),
      dr = or(5205),
      Rr = or(5199),
      gr = or(8866),
      Xr = or(8858);
    async function nr(rr) {
      const Wr = await (0, Zr.loadPageShaderPackCompiler)();
      if (null === Wr) return {
        kind: "failed",
        reason: "compiler"
      };
      const or = await Sr(rr, Wr);
      return "failed" === or.kind ? or : await (0, gr.saveShaderPack)(or.stored, Wr) ? ((0, Rr.e)(), or) : {
        kind: "failed",
        reason: "save"
      }
    }
    async function Sr(rr, Wr) {
      const or = await async function(rr) {
        let {
          packId: Wr,
          sourceHash: or
        } = rr;
        try {
          const rr = await fetch(`${Vr.clientSideServerUrls.s3Url}/${(0,mr.N)(Wr,or)}`, {
            headers: {
              Accept: "application/json"
            }
          });
          if (!rr.ok) return console.error(`Failed to download shader pack ${Wr} (${rr.status})`), null;
          const xr = await rr.json();
          return "object" !== typeof xr || null === xr ? (console.error(`Shader pack ${Wr}'s source isn't an object`), null) : xr
        } catch (xr) {
          return console.error(`Failed to download shader pack ${Wr}`, xr), null
        }
      }(rr);
      if (null === or) return {
        kind: "failed",
        reason: "download"
      };
      const {
        apiVersion: Zr,
        keepCircleShadows: Rr
      } = or;
      if (!(0, dr.j)(Zr)) return {
        kind: "failed",
        reason: "apiVersion"
      };
      const nr = (0, xr.p)(or.files);
      if ("string" === typeof nr) return console.error(`A listed shader pack breaks the pack rules: ${nr}`), {
        kind: "failed",
        reason: "invalid"
      };
      const Sr = await (0, Xr.g)(Wr, nr, !1);
      if (!1 === (null === Sr || void 0 === Sr ? void 0 : Sr.ok)) return {
        kind: "failed",
        reason: "errors"
      };
      const Er = {
        manifest: (0, mr.p)(rr, {
          apiVersion: Zr,
          keepCircleShadows: Rr
        }),
        files: nr
      };
      return {
        kind: "loaded",
        stored: (0, gr.toStoredShaderPack)(Er, Sr, {
          packId: rr.packId,
          sourceHash: rr.sourceHash
        })
      }
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);