export const id = 202;
export const ids = [202];
export const modules = {
  38553: (ee, Pe, Ne) => {
    Ne.r(Pe), Ne.d(Pe, {
      compilePagePack: () => Qe,
      prefetchCompiler: () => le,
      reconcileHint: () => se
    });
    var Me = Ne(10217),
      qe = Ne(10258),
      ye = Ne(5842),
      Ye = Ne(10244),
      te = Ne(10251);

    function le() {
      (0, Me.loadPageShaderPackCompiler)()
    }
    async function se() {
      const ee = await (0, Me.loadPageShaderPackCompiler)();
      await (ee ? (0, qe.reconcileStoredShaderPackHint)(ee) : (0, qe.forgetShaderPackActiveHint)())
    }
    async function Qe(ee) {
      var Pe;
      const Ne = await (0, Me.loadPageShaderPackCompiler)();
      if (!Ne) return {
        status: "none"
      };
      const le = await (0, te.withCurrentPreset)(ee, Ne);
      let se = null;
      const Qe = () => se ??= Ne.fn((0, qe.storedShaderPackFiles)(le), (0, ye.shaderPackTextures)()),
        xe = await (0, Ye.h)(le, Ne, Qe),
        Re = (0, qe.storedPackOutcome)(xe, Ne);
      if ("none" === Re.kind || void 0 !== (null === (Pe = ee.validation) || void 0 === Pe ? void 0 : Pe.failedInGame)) return {
        status: "none"
      };
      const Le = Qe();
      if ("blocked" === Re.kind) return {
        status: "blocked",
        messageKey: Re.messageKey,
        variants: 0 === Le.errors.length ? Le.variants : null
      };
      if (Le.errors.length > 0) return console.error("Shader pack failed to compile after passing validation", Le.errors), {
        status: "none"
      };
      const {
        name: me,
        keepCircleShadows: he
      } = xe.manifest, ue = (0, te.shippedPresetOf)(xe);
      return {
        status: "active",
        pack: {
          name: me,
          variants: Le.variants,
          keepCircleShadows: !0 === he,
          ...ue && {
            preset: ue,
            presetCopy: xe
          }
        }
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