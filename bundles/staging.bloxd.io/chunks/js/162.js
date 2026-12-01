export const id = 162;
export const ids = [162, 163];
export const modules = {
  43506: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => Ke,
      installListedShaderPack: () => Ue
    });
    var Be = Pe(7765),
      fe = Pe(4064),
      Ee = Pe(1363),
      Ne = Pe(7827),
      Qe = Pe(4060),
      Fe = Pe(7861),
      ge = Pe(7854);
    async function Ue(ee) {
      const Me = await (0, Ne.loadPageShaderPackCompiler)();
      if (null === Me) return {
        kind: "failed",
        reason: "compiler"
      };
      const Pe = await Ke(ee, Me);
      return "failed" === Pe.kind ? Pe : await (0, Fe.saveShaderPack)(Pe.stored, Me) ? ((0, Fe.markShaderPackChangePending)(), Pe) : {
        kind: "failed",
        reason: "save"
      }
    }
    async function Ke(ee, Me) {
      const Pe = await async function(ee) {
        let {
          packId: Me,
          sourceHash: Pe
        } = ee;
        try {
          const ee = await fetch(`${Ee.clientSideServerUrls.s3Url}/${(0,Be.Q)(Me,Pe)}`, {
            headers: {
              Accept: "application/json"
            }
          });
          if (!ee.ok) return console.error(`Failed to download shader pack ${Me} (${ee.status})`), null;
          const fe = await ee.json();
          return "object" !== typeof fe || null === fe ? (console.error(`Shader pack ${Me}'s source isn't an object`), null) : fe
        } catch (fe) {
          return console.error(`Failed to download shader pack ${Me}`, fe), null
        }
      }(ee);
      if (null === Pe) return {
        kind: "failed",
        reason: "download"
      };
      if (!(0, Qe.h)(Pe.apiVersion)) return {
        kind: "failed",
        reason: "apiVersion"
      };
      const Ne = (0, fe.t)(Pe.files);
      if ("string" === typeof Ne) return console.error(`A listed shader pack breaks the pack rules: ${Ne}`), {
        kind: "failed",
        reason: "invalid"
      };
      const Ue = await (0, ge.e)(Me, Ne);
      if (!1 === (null === Ue || void 0 === Ue ? void 0 : Ue.ok)) return {
        kind: "failed",
        reason: "errors"
      };
      const Ke = {
        manifest: {
          apiVersion: Pe.apiVersion,
          name: ee.name,
          author: ee.ownerName,
          description: ee.description || null,
          keepCircleShadows: !0 === Pe.keepCircleShadows
        },
        files: Ne
      };
      return {
        kind: "loaded",
        stored: (0, Fe.toStoredShaderPack)(Ke, Ue, {
          packId: ee.packId,
          sourceHash: ee.sourceHash
        })
      }
    }
  },
  7861: (ee, Me, Pe) => {
    Pe.r(Me), Pe.d(Me, {
      forgetOwnShaderPack: () => re,
      forgetShaderPackActiveHint: () => Ve,
      isOtherApiVersion: () => Je,
      isShaderPackActive: () => Ae,
      isShaderPackChangePending: () => we,
      loadOwnShaderPack: () => Se,
      markShaderPackChangePending: () => oe,
      pageShaderPackValidationVersion: () => Xe,
      reconcileStoredShaderPackHint: () => Ge,
      removeShaderPack: () => ne,
      replaceShaderPack: () => De,
      restoreOwnShaderPack: () => Ze,
      saveShaderPack: () => Re,
      saveShaderPackIfNone: () => Ie,
      shaderPackNeedsCheck: () => le,
      storedPackOutcome: () => ae,
      storedShaderPackFiles: () => de,
      switchShaderPack: () => ue,
      toStoredShaderPack: () => ie
    });
    var Be = Pe(4064),
      fe = Pe(4060),
      Ee = Pe(36),
      Ne = Pe(812),
      Qe = Pe(4074),
      Fe = Pe(4086),
      ge = Pe(803);
    const Ue = "shaderPackChangePending",
      Ke = "shaderPackOwn";
    let ke = null;

    function ie(ee, Me, Pe) {
      return {
        manifest: ee.manifest,
        files: (0, Be.v)(ee.files),
        validation: Me,
        ...Pe && {
          listing: Pe
        }
      }
    }

    function de(ee) {
      return Object.keys(ee.files).map((Me => ({
        path: Me,
        source: ee.files[Me]
      })))
    }
    let me = Promise.resolve();

    function Oe(ee) {
      const Me = me.then(ee);
      return me = Me.catch((() => {})), Me
    }

    function Re(ee, Me) {
      return Oe((async () => {
        const Pe = await be(ee, Me);
        return Pe && (0, ge.m)(), Pe && void 0 === ee.preset && await Ee.g.removeItem(Ke), Pe
      }))
    }

    function ue(ee, Me) {
      return Oe((async () => {
        const Pe = await (0, Qe.g)(!0);
        if (null !== Pe && void 0 === Pe.preset && !await Ee.g.setItem(Ke, Pe)) return !1;
        if (null === ee) return await ve(), !0;
        const Be = await be(ee, Me);
        return Be && (0, ge.m)(), Be
      }))
    }

    function Ze(ee) {
      return Oe((async () => {
        var Me;
        const Pe = null !== (Me = await Ee.g.getItem(Ke)) && void 0 !== Me ? Me : null;
        return null !== Pe && await be(Pe, ee) ? (await Ee.g.removeItem(Ke), (0, ge.m)(), Pe) : null
      }))
    }
    async function Se() {
      var ee;
      return null !== (ee = await Ee.g.getItem(Ke)) && void 0 !== ee ? ee : null
    }

    function re() {
      return Oe((async () => {
        await Ee.g.removeItem(Ke)
      }))
    }

    function Ie(ee, Me) {
      return Oe((async () => null === await (0, Qe.g)(!0) && be(ee, Me)))
    }

    function De(ee, Me, Pe) {
      return Oe((async () => JSON.stringify(await (0, Qe.g)()) === JSON.stringify(ee) && (null === Me ? (await ve(), !0) : be(Me, Pe))))
    }
    async function be(ee, Me) {
      const Pe = await Ee.g.setItem(Qe.d, ee);
      return Pe && ye(ee, Me), Pe
    }
    async function ve() {
      await Ee.g.removeItem(Qe.d), Ee.k.removeItem(Ne.e)
    }

    function ne() {
      return Oe(ve)
    }

    function Ae(ee, Me) {
      return "active" === ae(ee, Me).kind
    }

    function ae(ee, Me) {
      var Pe;
      if (null === ee) return {
        kind: "none",
        reason: "nothingStored"
      };
      if (Je(ee)) return {
        kind: "none",
        reason: "otherApiVersion"
      };
      if (!1 === (null === (Pe = ee.validation) || void 0 === Pe ? void 0 : Pe.ok) && !ee.validation.fromRecheck) return {
        kind: "none",
        reason: "failedWhenLoaded"
      };
      if (null === Me) return {
        kind: "none",
        reason: "noCompiler"
      };
      const Be = le(ee, Me);
      return !Be && ee.validation.ok ? {
        kind: "active"
      } : void 0 !== ee.preset ? {
        kind: "none",
        reason: "presetOff"
      } : {
        kind: "blocked",
        messageKey: Be ? "shaderPack:failedUnchecked" : "shaderPack:failedValidation"
      }
    }

    function oe() {
      Ee.l.setItem(Ue, performance.timeOrigin)
    }

    function we() {
      return Ee.l.getItem(Ue) === performance.timeOrigin
    }

    function Je(ee) {
      return !(0, fe.h)(ee.manifest.apiVersion)
    }

    function Xe(ee) {
      return ke ??= ee.JC((0, Fe.shaderPackTextures)()), ke
    }

    function le(ee, Me) {
      var Pe;
      return (null === (Pe = ee.validation) || void 0 === Pe ? void 0 : Pe.headerVersion) !== Xe(Me)
    }

    function Ge(ee) {
      return Oe((async () => {
        ye(await (0, Qe.g)(!0), ee)
      }))
    }

    function Ve() {
      return Oe((async () => {
        Ee.k.removeItem(Ne.e)
      }))
    }

    function ye(ee, Me) {
      Ae(ee, Me) ? Ee.k.setItem(Ne.e, !0) : Ee.k.removeItem(Ne.e)
    }
  },
  7854: (ee, Me, Pe) => {
    Pe.d(Me, {
      c: () => Fe,
      e: () => Qe
    });
    var Be = Pe(7861),
      fe = Pe(4086),
      Ee = Pe(135);
    const Ne = 100;
    async function Qe(ee, Me) {
      var Pe;
      let Be = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null !== (Pe = navigator.gpu) && void 0 !== Pe ? Pe : null;
      const Ne = ee.nC(Me, (0, fe.shaderPackTextures)());
      if (Ne.errors.length > 0) return ge(ee, Ne.errors, Ne.offInStrict);
      const Qe = await async function(ee) {
        if (!ee) return null;
        try {
          const Me = await (0, Ee.A)(ee);
          return Me ? await Me.requestDevice() : null
        } catch (Me) {
          return console.error("Couldn't get a WebGPU device to validate the shader pack.", Me), null
        }
      }(Be);
      if (!Qe) return null;
      let Fe = !1;
      Qe.lost.then((() => {
        Fe = !0
      }));
      try {
        const Me = await Promise.all(Ne.validationModules.map((Me => async function(ee, Me, Pe) {
          Me.pushErrorScope("validation");
          const Be = Me.createShaderModule({
              code: Pe.code
            }),
            fe = Me.popErrorScope(),
            {
              messages: Ee
            } = await Be.getCompilationInfo(),
            Ne = Ee.filter((ee => "error" === ee.type)).map((Me => ee.mapValidationMessage(Pe, Me))),
            Qe = await fe;
          Qe && 0 === Ne.length && Ne.push({
            file: null,
            line: 0,
            message: Qe.message,
            variants: [Pe.key]
          });
          return Ne
        }(ee, Qe, Me))));
        return Fe ? null : ge(ee, ee.lC(Me.flat()), Ne.offInStrict)
      } catch (Ue) {
        return console.error("Couldn't validate the shader pack on WebGPU.", Ue), null
      } finally {
        Qe.destroy()
      }
    }
    async function Fe(ee, Me) {
      var Pe;
      if (!(0, Be.shaderPackNeedsCheck)(ee, Me) || (0, Be.isOtherApiVersion)(ee)) return ee;
      const fe = await Qe(Me, (0, Be.storedShaderPackFiles)(ee));
      if (!fe) return ee;
      const Ee = !1 === (null === (Pe = ee.validation) || void 0 === Pe ? void 0 : Pe.ok) && !ee.validation.fromRecheck,
        Ne = {
          ...ee,
          validation: Ee ? fe : {
            ...fe,
            fromRecheck: !0
          }
        };
      return await (0, Be.replaceShaderPack)(ee, Ne, Me) || console.warn("Didn't save the shader pack's validation result: the stored pack changed or couldn't be written"), Ne
    }

    function ge(ee, Me, Pe) {
      return {
        headerVersion: (0, Be.pageShaderPackValidationVersion)(ee),
        ok: 0 === Me.length,
        errors: Me.slice(0, Ne),
        moreErrors: Math.max(0, Me.length - Ne),
        offInStrict: Pe
      }
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);