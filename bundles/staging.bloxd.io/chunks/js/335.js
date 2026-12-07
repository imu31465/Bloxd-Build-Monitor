export const id = 335;
export const ids = [335];
export const modules = {
  44591: (xx, px, gx) => {
    gx.d(px, {
      e: () => ax,
      installListedShaderPack: () => sx
    });
    var Zx = gx(8645),
      Px = gx(4897),
      Ux = gx(1444),
      bx = gx(8695),
      Fx = gx(4890),
      fx = gx(4882),
      zx = gx(8724),
      kx = gx(8715);
    async function sx(xx) {
      const px = await (0, bx.loadPageShaderPackCompiler)();
      if (null === px) return {
        kind: "failed",
        reason: "compiler"
      };
      const gx = await ax(xx, px);
      return "failed" === gx.kind ? gx : await (0, zx.saveShaderPack)(gx.stored, px) ? ((0, fx.g)(), gx) : {
        kind: "failed",
        reason: "save"
      }
    }
    async function ax(xx, px) {
      const gx = await async function(xx) {
        let {
          packId: px,
          sourceHash: gx
        } = xx;
        try {
          const xx = await fetch(`${Ux.clientSideServerUrls.s3Url}/${(0,Zx.Q)(px,gx)}`, {
            headers: {
              Accept: "application/json"
            }
          });
          if (!xx.ok) return console.error(`Failed to download shader pack ${px} (${xx.status})`), null;
          const Px = await xx.json();
          return "object" !== typeof Px || null === Px ? (console.error(`Shader pack ${px}'s source isn't an object`), null) : Px
        } catch (Px) {
          return console.error(`Failed to download shader pack ${px}`, Px), null
        }
      }(xx);
      if (null === gx) return {
        kind: "failed",
        reason: "download"
      };
      const {
        apiVersion: bx,
        keepCircleShadows: fx
      } = gx;
      if (!(0, Fx.l)(bx)) return {
        kind: "failed",
        reason: "apiVersion"
      };
      const sx = (0, Px.s)(gx.files);
      if ("string" === typeof sx) return console.error(`A listed shader pack breaks the pack rules: ${sx}`), {
        kind: "failed",
        reason: "invalid"
      };
      const ax = await (0, kx.g)(px, sx, !1);
      if (!1 === (null === ax || void 0 === ax ? void 0 : ax.ok)) return {
        kind: "failed",
        reason: "errors"
      };
      const wx = {
        manifest: (0, Zx.q)(xx, {
          apiVersion: bx,
          keepCircleShadows: fx
        }),
        files: sx
      };
      return {
        kind: "loaded",
        stored: (0, zx.toStoredShaderPack)(wx, ax, {
          packId: xx.packId,
          sourceHash: xx.sourceHash
        })
      }
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);