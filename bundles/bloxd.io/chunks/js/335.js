export const id = 335;
export const ids = [335];
export const modules = {
  44689: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => wb,
      installListedShaderPack: () => Fb
    });
    var Yb = Qb(8572),
      Vb = Qb(4877),
      Hb = Qb(1484),
      Sb = Qb(8637),
      rb = Qb(4869),
      fb = Qb(4862),
      mb = Qb(8682),
      Ab = Qb(8671);
    async function Fb(bb) {
      const Lb = await (0, Sb.loadPageShaderPackCompiler)();
      if (null === Lb) return {
        kind: "failed",
        reason: "compiler"
      };
      const Qb = await wb(bb, Lb);
      return "failed" === Qb.kind ? Qb : await (0, mb.saveShaderPack)(Qb.stored, Lb) ? ((0, fb.f)(), Qb) : {
        kind: "failed",
        reason: "save"
      }
    }
    async function wb(bb, Lb) {
      const Qb = await async function(bb) {
        let {
          packId: Lb,
          sourceHash: Qb
        } = bb;
        try {
          const bb = await fetch(`${Hb.clientSideServerUrls.s3Url}/${(0,Yb.U)(Lb,Qb)}`, {
            headers: {
              Accept: "application/json"
            }
          });
          if (!bb.ok) return console.error(`Failed to download shader pack ${Lb} (${bb.status})`), null;
          const Vb = await bb.json();
          return "object" !== typeof Vb || null === Vb ? (console.error(`Shader pack ${Lb}'s source isn't an object`), null) : Vb
        } catch (Vb) {
          return console.error(`Failed to download shader pack ${Lb}`, Vb), null
        }
      }(bb);
      if (null === Qb) return {
        kind: "failed",
        reason: "download"
      };
      const {
        apiVersion: Sb,
        keepCircleShadows: fb
      } = Qb;
      if (!(0, rb.h)(Sb)) return {
        kind: "failed",
        reason: "apiVersion"
      };
      const Fb = (0, Vb.o)(Qb.files);
      if ("string" === typeof Fb) return console.error(`A listed shader pack breaks the pack rules: ${Fb}`), {
        kind: "failed",
        reason: "invalid"
      };
      const wb = await (0, Ab.g)(Lb, Fb, !1);
      if (!1 === (null === wb || void 0 === wb ? void 0 : wb.ok)) return {
        kind: "failed",
        reason: "errors"
      };
      const Xb = {
        manifest: (0, Yb.n)(bb, {
          apiVersion: Sb,
          keepCircleShadows: fb
        }),
        files: Fb
      };
      return {
        kind: "loaded",
        stored: (0, mb.toStoredShaderPack)(Xb, wb, {
          packId: bb.packId,
          sourceHash: bb.sourceHash
        })
      }
    }
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);