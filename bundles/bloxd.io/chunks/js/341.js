export const id = 341;
export const ids = [341];
export const modules = {
  45343: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => Tt,
      installListedShaderPack: () => mt
    });
    var Lt = ht(8950),
      Rt = ht(5210),
      At = ht(1429),
      bt = ht(8993),
      Ut = ht(5203),
      Gt = ht(5200),
      et = ht(9026),
      kt = ht(9016);
    async function mt(tt) {
      const pt = await (0, bt.loadPageShaderPackCompiler)();
      if (null === pt) return {
        kind: "failed",
        reason: "compiler"
      };
      const ht = await Tt(tt, pt);
      return "failed" === ht.kind ? ht : await (0, et.saveShaderPack)(ht.stored, pt) ? ((0, Gt.d)(), ht) : {
        kind: "failed",
        reason: "save"
      }
    }
    async function Tt(tt, pt) {
      const ht = await async function(tt) {
        let {
          packId: pt,
          sourceHash: ht
        } = tt;
        try {
          const tt = await fetch(`${At.clientSideServerUrls.s3Url}/${(0,Lt.P)(pt,ht)}`, {
            headers: {
              Accept: "application/json"
            }
          });
          if (!tt.ok) return console.error(`Failed to download shader pack ${pt} (${tt.status})`), null;
          const Rt = await tt.json();
          return "object" !== typeof Rt || null === Rt ? (console.error(`Shader pack ${pt}'s source isn't an object`), null) : Rt
        } catch (Rt) {
          return console.error(`Failed to download shader pack ${pt}`, Rt), null
        }
      }(tt);
      if (null === ht) return {
        kind: "failed",
        reason: "download"
      };
      const {
        apiVersion: bt,
        keepCircleShadows: Gt
      } = ht;
      if (!(0, Ut.h)(bt)) return {
        kind: "failed",
        reason: "apiVersion"
      };
      const mt = (0, Rt.B)(ht.files);
      if ("string" === typeof mt) return console.error(`A listed shader pack breaks the pack rules: ${mt}`), {
        kind: "failed",
        reason: "invalid"
      };
      const Tt = await (0, kt.h)(pt, mt, !1);
      if (!1 === (null === Tt || void 0 === Tt ? void 0 : Tt.ok)) return {
        kind: "failed",
        reason: "errors"
      };
      const Ot = {
        manifest: (0, Lt.o)(tt, {
          apiVersion: bt,
          keepCircleShadows: Gt
        }),
        files: mt
      };
      return {
        kind: "loaded",
        stored: (0, et.toStoredShaderPack)(Ot, Tt, {
          packId: tt.packId,
          sourceHash: tt.sourceHash
        })
      }
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);