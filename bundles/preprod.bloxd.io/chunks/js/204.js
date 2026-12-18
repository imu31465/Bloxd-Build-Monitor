export const id = 204;
export const ids = [204];
export const modules = {
  10258: (ee, Pe, Ne) => {
    Ne.r(Pe), Ne.d(Pe, {
      forgetOwnShaderPack: () => Fe,
      forgetShaderPackActiveHint: () => Ae,
      isOtherApiVersion: () => De,
      isShaderPackActive: () => We,
      loadOwnShaderPack: () => Ve,
      pageShaderPackValidationVersion: () => Je,
      reconcileStoredShaderPackHint: () => pe,
      removeShaderPack: () => Ke,
      removeShaderPackIf: () => ze,
      replaceShaderPack: () => Se,
      restoreOwnShaderPack: () => de,
      saveShaderPack: () => He,
      shaderPackNeedsCheck: () => ve,
      storedPackOutcome: () => ke,
      storedShaderPackFiles: () => me,
      switchShaderPack: () => Xe,
      toStoredShaderPack: () => Le
    });
    var Me = Ne(5816),
      qe = Ne(5808),
      ye = Ne(37),
      Ye = Ne(5773),
      te = Ne(1091),
      le = Ne(5829),
      se = Ne(5822),
      Qe = Ne(5842);
    const xe = "shaderPackOwn";
    let Re = null;

    function Le(ee, Pe, Ne) {
      return {
        manifest: ee.manifest,
        files: (0, Me.v)(ee.files),
        validation: Pe,
        ...Ne && {
          listing: Ne
        }
      }
    }

    function me(ee) {
      return Object.keys(ee.files).map((Pe => ({
        path: Pe,
        source: ee.files[Pe]
      })))
    }
    let he = Promise.resolve();

    function ue(ee) {
      const Pe = he.then(ee);
      return he = Pe.catch((() => {})), Pe
    }

    function He(ee, Pe) {
      return ue((async () => {
        const Ne = await Ze(ee, Pe);
        return Ne && void 0 === ee.preset && await ye.i.removeItem(xe), Ne
      }))
    }

    function Xe(ee, Pe) {
      return ue((async () => {
        const Ne = await (0, se.f)(!0);
        return !(null !== Ne && void 0 === Ne.preset && !await ye.i.setItem(xe, Ne)) && (null === ee ? (await je(), !0) : Ze(ee, Pe))
      }))
    }

    function de(ee) {
      return ue((async () => {
        var Pe;
        const Ne = null !== (Pe = await ye.i.getItem(xe)) && void 0 !== Pe ? Pe : null;
        return null !== Ne && await Ze(Ne, ee) ? (await ye.i.removeItem(xe), Ne) : null
      }))
    }
    async function Ve() {
      var ee;
      return null !== (ee = await ye.i.getItem(xe)) && void 0 !== ee ? ee : null
    }

    function Fe() {
      return ue((async () => {
        await ye.i.removeItem(xe)
      }))
    }

    function Se(ee, Pe, Ne) {
      return ue((async () => JSON.stringify(await (0, se.f)()) === JSON.stringify(ee) && (null === Pe ? (await je(), !0) : Ze(Pe, Ne))))
    }
    async function Ze(ee, Pe) {
      const Ne = await ye.i.setItem(se.d, ee);
      return Ne && ne(ee, Pe), Ne
    }
    async function je() {
      await ye.i.removeItem(se.d), (0, te.l)(null)
    }

    function Ke() {
      return ue(je)
    }

    function ze(ee) {
      return ue((async () => {
        const Pe = await (0, se.f)(!0);
        return !(null === Pe || !ee(Pe)) && (await je(), !0)
      }))
    }

    function We(ee, Pe) {
      return "active" === ke(ee, Pe).kind
    }

    function ke(ee, Pe) {
      var Ne;
      if (null === ee) return {
        kind: "none",
        reason: "nothingStored"
      };
      if ((0, Ye.l)(ee)) return {
        kind: "active"
      };
      if (De(ee)) return {
        kind: "none",
        reason: "otherApiVersion"
      };
      if (!1 === (null === (Ne = ee.validation) || void 0 === Ne ? void 0 : Ne.ok) && (ee.validation.failedInGame || !ee.validation.fromRecheck)) return {
        kind: "none",
        reason: "failedWhenLoaded"
      };
      if (null === Pe) return {
        kind: "none",
        reason: "noCompiler"
      };
      const Me = ve(ee, Pe);
      return !Me && ee.validation.ok ? {
        kind: "active"
      } : void 0 !== ee.preset ? {
        kind: "none",
        reason: "presetOff"
      } : {
        kind: "blocked",
        messageKey: Me ? "shaderPack:failedUnchecked" : "shaderPack:failedValidation"
      }
    }

    function De(ee) {
      return !(0, qe.i)(ee.manifest.apiVersion)
    }

    function Je(ee) {
      return Re ??= ee.jU((0, Qe.shaderPackTextures)()), Re
    }

    function ve(ee, Pe) {
      var Ne;
      return (null === (Ne = ee.validation) || void 0 === Ne ? void 0 : Ne.headerVersion) !== Je(Pe)
    }

    function pe(ee) {
      return ue((async () => {
        const Pe = await (0, se.f)(!0);
        (null !== ee || null !== Pe && null !== (0, Ye.m)(Pe)) && ne(Pe, ee)
      }))
    }

    function Ae() {
      return ue((async () => {
        (0, te.l)(null)
      }))
    }

    function ne(ee, Pe) {
      null !== ee && We(ee, Pe) && !(0, le.shaderPackPresetTestStopsForcing)(ee) ? (0, te.l)(null !== (0, Ye.m)(ee) ? "builtIn" : "active") : (0, te.l)(null)
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);