export const id = 168;
export const ids = [168];
export const modules = {
  8699: (ee, Qe, je) => {
    je.r(Qe), je.d(Qe, {
      forgetOwnShaderPack: () => ce,
      forgetShaderPackActiveHint: () => Ue,
      isOtherApiVersion: () => Be,
      isShaderPackActive: () => ge,
      loadOwnShaderPack: () => pe,
      pageShaderPackValidationVersion: () => ze,
      reconcileStoredShaderPackHint: () => Te,
      removeShaderPack: () => Fe,
      replaceShaderPack: () => Se,
      restoreOwnShaderPack: () => me,
      saveShaderPack: () => Ne,
      saveShaderPackIfNone: () => ve,
      shaderPackNeedsCheck: () => Le,
      storedPackOutcome: () => te,
      storedShaderPackFiles: () => Ae,
      switchShaderPack: () => Pe,
      toStoredShaderPack: () => ie
    });
    var le = je(4986),
      Me = je(4982),
      ae = je(42),
      Re = je(1122),
      ne = je(5008),
      Ye = je(5e3),
      re = je(5014);
    const oe = "shaderPackOwn";
    let Ke = null;

    function ie(ee, Qe, je) {
      return {
        manifest: ee.manifest,
        files: (0, le.C)(ee.files),
        validation: Qe,
        ...je && {
          listing: je
        }
      }
    }

    function Ae(ee) {
      return Object.keys(ee.files).map((Qe => ({
        path: Qe,
        source: ee.files[Qe]
      })))
    }
    let we = Promise.resolve();

    function fe(ee) {
      const Qe = we.then(ee);
      return we = Qe.catch((() => {})), Qe
    }

    function Ne(ee, Qe) {
      return fe((async () => {
        const je = await he(ee, Qe);
        return je && void 0 === ee.preset && await ae.f.removeItem(oe), je
      }))
    }

    function Pe(ee, Qe) {
      return fe((async () => {
        const je = await (0, Ye.h)(!0);
        return !(null !== je && void 0 === je.preset && !await ae.f.setItem(oe, je)) && (null === ee ? (await Ge(), !0) : he(ee, Qe))
      }))
    }

    function me(ee) {
      return fe((async () => {
        var Qe;
        const je = null !== (Qe = await ae.f.getItem(oe)) && void 0 !== Qe ? Qe : null;
        return null !== je && await he(je, ee) ? (await ae.f.removeItem(oe), je) : null
      }))
    }
    async function pe() {
      var ee;
      return null !== (ee = await ae.f.getItem(oe)) && void 0 !== ee ? ee : null
    }

    function ce() {
      return fe((async () => {
        await ae.f.removeItem(oe)
      }))
    }

    function ve(ee, Qe) {
      return fe((async () => null === await (0, Ye.h)(!0) && he(ee, Qe)))
    }

    function Se(ee, Qe, je) {
      return fe((async () => JSON.stringify(await (0, Ye.h)()) === JSON.stringify(ee) && (null === Qe ? (await Ge(), !0) : he(Qe, je))))
    }
    async function he(ee, Qe) {
      const je = await ae.f.setItem(Ye.d, ee);
      return je && qe(ee, Qe), je
    }
    async function Ge() {
      await ae.f.removeItem(Ye.d), ae.i.removeItem(Re.d)
    }

    function Fe() {
      return fe(Ge)
    }

    function ge(ee, Qe) {
      return "active" === te(ee, Qe).kind
    }

    function te(ee, Qe) {
      var je;
      if (null === ee) return {
        kind: "none",
        reason: "nothingStored"
      };
      if (Be(ee)) return {
        kind: "none",
        reason: "otherApiVersion"
      };
      if (!1 === (null === (je = ee.validation) || void 0 === je ? void 0 : je.ok) && (ee.validation.failedInGame || !ee.validation.fromRecheck)) return {
        kind: "none",
        reason: "failedWhenLoaded"
      };
      if (null === Qe) return {
        kind: "none",
        reason: "noCompiler"
      };
      const le = Le(ee, Qe);
      return !le && ee.validation.ok ? {
        kind: "active"
      } : void 0 !== ee.preset ? {
        kind: "none",
        reason: "presetOff"
      } : {
        kind: "blocked",
        messageKey: le ? "shaderPack:failedUnchecked" : "shaderPack:failedValidation"
      }
    }

    function Be(ee) {
      return !(0, Me.g)(ee.manifest.apiVersion)
    }

    function ze(ee) {
      return Ke ??= ee.Zk((0, re.shaderPackTextures)()), Ke
    }

    function Le(ee, Qe) {
      var je;
      return (null === (je = ee.validation) || void 0 === je ? void 0 : je.headerVersion) !== ze(Qe)
    }

    function Te(ee) {
      return fe((async () => {
        qe(await (0, Ye.h)(!0), ee)
      }))
    }

    function Ue() {
      return fe((async () => {
        ae.i.removeItem(Re.d)
      }))
    }

    function qe(ee, Qe) {
      null !== ee && ge(ee, Qe) && !(0, ne.shaderPackPresetTestStopsForcing)(ee) ? ae.i.setItem(Re.d, !0) : ae.i.removeItem(Re.d)
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);