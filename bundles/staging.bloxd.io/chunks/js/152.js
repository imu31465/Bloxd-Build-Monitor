export const id = 152;
export const ids = [152, 163];
export const modules = {
  35898: (ee, Me, Pe) => {
    Pe.d(Me, {
      startHarnessShaderPack: () => Ke
    });
    var Be = Pe(7765),
      fe = Pe(4064),
      Ee = Pe(7852),
      Ne = Pe(7827),
      Qe = Pe(4060),
      Fe = Pe(4050),
      ge = Pe(4086),
      Ue = Pe(7854);
    async function Ke(ee, Me) {
      const {
        stored: Pe,
        info: Ke
      } = await async function(ee, Me) {
        const Pe = await async function(ee) {
          const Me = await fetch(ee);
          if (!Me.ok) throw new Error(`Couldn't fetch the shader pack at ${ee}: HTTP ${Me.status}`);
          const Pe = await Me.json();
          if (!(0, Be.n)(Pe)) throw new Error(`The shader pack at ${ee} isn't a shader pack listing source`);
          return Pe
        }(ee);
        if (!(0, Qe.h)(Pe.apiVersion)) throw new Error(`The pack is for shader pack API version ${Pe.apiVersion}; this build runs version ${Qe.b}`);
        const Fe = {
            manifest: {
              apiVersion: Pe.apiVersion,
              name: Pe.name,
              author: Pe.author,
              description: null,
              keepCircleShadows: !0 === Pe.keepCircleShadows
            },
            files: Pe.files,
            validation: null
          },
          Ke = {
            url: ee,
            name: Pe.name,
            features: [],
            errors: [],
            runsInMode: !1
          },
          ke = (0, fe.t)(Pe.files);
        if ("string" === typeof ke) return Ke.errors = [{
          file: null,
          line: 0,
          message: ke
        }], {
          stored: Fe,
          info: Ke
        };
        const ie = await (0, Ne.loadPageShaderPackCompiler)();
        if (!ie) throw new Error("The shader pack compiler couldn't load");
        const de = await (0, Ue.e)(ie, ke);
        if (!de) throw new Error("No WebGPU device could validate the shader pack");
        if (Ke.errors = [...de.errors], de.ok) {
          const ee = ie.nC(ke, (0, ge.shaderPackTextures)());
          Ke.features = (0, fe.p)(ee), Ke.runsInMode = (0, Ee.m)(ee.variants, Me)
        }
        return {
          stored: {
            ...Fe,
            validation: de
          },
          info: Ke
        }
      }(ee, Me), [ke] = Ke.errors;
      if (ke) {
        const ee = null === ke.file ? "" : `${ke.file}:${ke.line}: `,
          Me = Ke.errors.length > 1 ? ` (${Ke.errors.length-1} more)` : "";
        return {
          info: Ke,
          problem: `The shader pack doesn't compile: ${ee}${ke.message}${Me}`
        }
      }
      return Ke.runsInMode ? ((0, Fe.setHarnessUrlShaderPack)(Pe, Me), {
        info: Ke,
        problem: null
      }) : {
        info: Ke,
        problem: `The shader pack runs nothing in ${Me} mode`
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
  },
  7765: (ee, Me, Pe) => {
    Pe.d(Me, {
      B: () => fe,
      D: () => re,
      E: () => Ee,
      F: () => Qe,
      I: () => Ne,
      K: () => Be,
      M: () => ke,
      O: () => Ue,
      Q: () => Se,
      U: () => Ke,
      Y: () => ge,
      e: () => de,
      h: () => Oe,
      l: () => me,
      n: () => ie,
      q: () => Ze,
      u: () => Ie,
      x: () => Fe
    });
    const Be = ["forest", "desert", "water", "night", "cave"];
    const fe = {
        full: {
          width: 3840,
          height: 2160
        },
        large: {
          width: 1920,
          height: 1080
        },
        thumb: {
          width: 640,
          height: 360
        }
      },
      Ee = ["popular", "updated", "newest"],
      Ne = 3,
      Qe = 32,
      Fe = 300;

    function ge(ee, Me) {
      return ee.slice(0, Me).replace(/[\uD800-\uDBFF]$/, "")
    }
    const Ue = 64,
      Ke = 512,
      ke = 18e5;

    function ie(ee) {
      const Me = ee,
        Pe = null === Me || void 0 === Me ? void 0 : Me.files;
      return "number" === typeof(null === Me || void 0 === Me ? void 0 : Me.apiVersion) && "string" === typeof Me.name && (null === Me.author || "string" === typeof Me.author) && (void 0 === Me.keepCircleShadows || "boolean" === typeof Me.keepCircleShadows) && "object" === typeof Pe && null !== Pe && Object.values(Pe).every((ee => "string" === typeof ee))
    }
    const de = "Bloxdhub",
      me = "https://bloxdhub.com/shaders";

    function Oe(ee) {
      return `https://bloxdhub.com/workshop/${encodeURIComponent(ee)}`
    }
    const Re = "Screenshot generation failed.",
      ue = "Its screenshots couldn't be generated:";

    function Ze(ee) {
      var Me;
      return ee === Re || null !== (Me = null === ee || void 0 === ee ? void 0 : ee.startsWith(ue)) && void 0 !== Me && Me
    }

    function Se(ee, Me) {
      return `shaderPacks/${ee}/${Me}.json`
    }

    function re(ee, Me, Pe, Be) {
      return null === Me.renderId ? Ie(ee, Me.baselineVersion, Pe, Be) : `${ee}/${function(ee,Me,Pe,Be){return`shaderPacks/${ee}/${Me}/${Pe}-${Be}.webp`}(Me.packId,Me.renderId,Pe,Be)}`
    }

    function Ie(ee, Me, Pe, Be) {
      return `${ee}/${function(ee,Me,Pe){return`shaderPacks/baseline/${ee}/${Me}-${Pe}.webp`}(Me,Pe,Be)}`
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);