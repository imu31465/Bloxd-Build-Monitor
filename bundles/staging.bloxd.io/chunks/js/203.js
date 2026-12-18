export const id = 203;
export const ids = [203];
export const modules = {
  43607: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => Le,
      installListedShaderPack: () => Re
    });
    var Me = Ne(7942),
      qe = Ne(5816),
      ye = Ne(1541),
      Ye = Ne(10217),
      te = Ne(5808),
      le = Ne(5800),
      se = Ne(5839),
      Qe = Ne(10258),
      xe = Ne(10244);
    async function Re(ee) {
      const Pe = await (0, Ye.loadPageShaderPackCompiler)();
      if (null === Pe) return {
        kind: "failed",
        reason: "compiler"
      };
      const Ne = await Le(ee, Pe);
      return "failed" === Ne.kind ? Ne : await (0, Qe.saveShaderPack)(Ne.stored, Pe) ? ((0, le.i)(), (0, se.noteShaderPackPresetV2Changed)(), Ne) : {
        kind: "failed",
        reason: "save"
      }
    }
    async function Le(ee, Pe) {
      const Ne = await async function(ee) {
        let {
          packId: Pe,
          sourceHash: Ne
        } = ee;
        try {
          const ee = await fetch(`${ye.clientSideServerUrls.s3Url}/${(0,Me.Q)(Pe,Ne)}`, {
            headers: {
              Accept: "application/json"
            }
          });
          if (!ee.ok) return console.error(`Failed to download shader pack ${Pe} (${ee.status})`), null;
          const qe = await ee.json();
          return "object" !== typeof qe || null === qe ? (console.error(`Shader pack ${Pe}'s source isn't an object`), null) : qe
        } catch (qe) {
          return console.error(`Failed to download shader pack ${Pe}`, qe), null
        }
      }(ee);
      if (null === Ne) return {
        kind: "failed",
        reason: "download"
      };
      const {
        apiVersion: Ye,
        keepCircleShadows: le
      } = Ne;
      if (!(0, te.i)(Ye)) return {
        kind: "failed",
        reason: "apiVersion"
      };
      const se = (0, qe.s)(Ne.files);
      if ("string" === typeof se) return console.error(`A listed shader pack breaks the pack rules: ${se}`), {
        kind: "failed",
        reason: "invalid"
      };
      const Re = await (0, xe.l)(Pe, se);
      if (!1 === (null === Re || void 0 === Re ? void 0 : Re.ok)) return {
        kind: "failed",
        reason: "errors"
      };
      const Le = {
        manifest: (0, Me.q)(ee, {
          apiVersion: Ye,
          keepCircleShadows: le
        }),
        files: se
      };
      return {
        kind: "loaded",
        stored: (0, Qe.toStoredShaderPack)(Le, Re, {
          packId: ee.packId,
          sourceHash: ee.sourceHash
        })
      }
    }
  },
  10244: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => Qe,
      h: () => Le,
      l: () => xe
    });
    var Me = Ne(5773),
      qe = Ne(10251),
      ye = Ne(10258),
      Ye = Ne(5842),
      te = Ne(806);
    const le = 100,
      se = ["Not implemented as constant expression", "invalid `switch` case selector value"];

    function Qe(ee) {
      var Pe;
      const Ne = null !== (Pe = ee.warnings) && void 0 !== Pe ? Pe : [],
        Me = ee.errors.length > 0 && 0 === ee.moreErrors && ee.errors.every((ee => null !== ee.file && se.some((Pe => ee.message.includes(Pe))) && Ne.some((Pe => Pe.file === ee.file && Pe.line === ee.line))));
      return Me ? {
        forWarnings: Me,
        errors: Ne,
        warnings: []
      } : {
        forWarnings: Me,
        errors: ee.errors,
        warnings: Ne
      }
    }

    function xe(ee, Pe, Ne) {
      let Me = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, te.y)();
      return Re(ee, ee.fn(Pe, (0, Ye.shaderPackTextures)()), Ne, Me)
    }
    async function Re(ee, Pe, Ne, qe) {
      if (Pe.errors.length > 0) return me(ee, Pe.errors, Pe);
      const ye = await
      function(ee) {
        return (0, te.c)(ee, "validate the shader pack")
      }(qe);
      if (!ye) return null;
      if (void 0 !== Ne && (0, Me.v)(Ne)) return me(ee, [], Pe);
      const Ye = await async function(ee) {
        try {
          return await ee.requestDevice()
        } catch (Pe) {
          return console.error("Couldn't get a WebGPU device to validate the shader pack.", Pe), null
        }
      }(ye);
      if (!Ye) return null;
      let le = !1;
      Ye.lost.then((() => {
        le = !0
      }));
      try {
        const Ne = await Promise.all(Pe.validationModules.map((Pe => async function(ee, Pe, Ne) {
          Pe.pushErrorScope("validation");
          const Me = Pe.createShaderModule({
              code: Ne.code
            }),
            qe = Pe.popErrorScope(),
            {
              messages: ye
            } = await Me.getCompilationInfo(),
            Ye = ye.filter((ee => "error" === ee.type)).map((Pe => ee.mapValidationMessage(Ne, Pe))),
            te = await qe;
          te && 0 === Ye.length && Ye.push({
            file: null,
            line: 0,
            message: te.message,
            variants: [Ne.key]
          });
          return Ye
        }(ee, Ye, Pe))));
        return le ? null : me(ee, ee.PU(Ne.flat()), Pe)
      } catch (se) {
        return console.error("Couldn't validate the shader pack on WebGPU.", se), null
      } finally {
        Ye.destroy()
      }
    }
    async function Le(ee, Pe) {
      var Ne, Me;
      let le = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => Pe.fn((0, ye.storedShaderPackFiles)(ee), (0, Ye.shaderPackTextures)());
      if (!(0, ye.shaderPackNeedsCheck)(ee, Pe) || (0, ye.isOtherApiVersion)(ee) || null !== (Ne = ee.validation) && void 0 !== Ne && Ne.failedInGame) return ee;
      const se = await Re(Pe, le(), (0, qe.shippedPresetOf)(ee), (0, te.y)());
      if (!se) return ee;
      const Qe = !1 === (null === (Me = ee.validation) || void 0 === Me ? void 0 : Me.ok) && !ee.validation.fromRecheck,
        xe = {
          ...ee,
          validation: Qe ? se : {
            ...se,
            fromRecheck: !0
          }
        };
      return await (0, ye.replaceShaderPack)(ee, xe, Pe) || console.warn("Didn't save the shader pack's validation result: the stored pack changed or couldn't be written"), xe
    }

    function me(ee, Pe, Ne) {
      return {
        headerVersion: (0, ye.pageShaderPackValidationVersion)(ee),
        ok: 0 === Pe.length,
        errors: Pe.slice(0, le),
        moreErrors: Math.max(0, Pe.length - le),
        offInStrict: Ne.offInStrict,
        warnings: Ne.warnings
      }
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);