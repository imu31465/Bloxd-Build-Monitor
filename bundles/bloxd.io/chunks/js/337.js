export const id = 337;
export const ids = [337];
export const modules = {
  44937: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => ie,
      installListedShaderPack: () => Ke
    });
    var le = je(8588),
      Me = je(4986),
      ae = je(1426),
      Re = je(8649),
      ne = je(4982),
      Ye = je(4978),
      re = je(8699),
      oe = je(8683);
    async function Ke(ee) {
      const Qe = await (0, Re.loadPageShaderPackCompiler)();
      if (null === Qe) return {
        kind: "failed",
        reason: "compiler"
      };
      const je = await ie(ee, Qe);
      return "failed" === je.kind ? je : await (0, re.saveShaderPack)(je.stored, Qe) ? ((0, Ye.g)(), je) : {
        kind: "failed",
        reason: "save"
      }
    }
    async function ie(ee, Qe) {
      const je = await async function(ee) {
        let {
          packId: Qe,
          sourceHash: je
        } = ee;
        try {
          const ee = await fetch(`${ae.clientSideServerUrls.s3Url}/${(0,le.U)(Qe,je)}`, {
            headers: {
              Accept: "application/json"
            }
          });
          if (!ee.ok) return console.error(`Failed to download shader pack ${Qe} (${ee.status})`), null;
          const Me = await ee.json();
          return "object" !== typeof Me || null === Me ? (console.error(`Shader pack ${Qe}'s source isn't an object`), null) : Me
        } catch (Me) {
          return console.error(`Failed to download shader pack ${Qe}`, Me), null
        }
      }(ee);
      if (null === je) return {
        kind: "failed",
        reason: "download"
      };
      const {
        apiVersion: Re,
        keepCircleShadows: Ye
      } = je;
      if (!(0, ne.g)(Re)) return {
        kind: "failed",
        reason: "apiVersion"
      };
      const Ke = (0, Me.y)(je.files);
      if ("string" === typeof Ke) return console.error(`A listed shader pack breaks the pack rules: ${Ke}`), {
        kind: "failed",
        reason: "invalid"
      };
      const ie = await (0, oe.h)(Qe, Ke, !1);
      if (!1 === (null === ie || void 0 === ie ? void 0 : ie.ok)) return {
        kind: "failed",
        reason: "errors"
      };
      const Ae = {
        manifest: (0, le.o)(ee, {
          apiVersion: Re,
          keepCircleShadows: Ye
        }),
        files: Ke
      };
      return {
        kind: "loaded",
        stored: (0, re.toStoredShaderPack)(Ae, ie, {
          packId: ee.packId,
          sourceHash: ee.sourceHash
        })
      }
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);