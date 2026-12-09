export const id = 167;
export const ids = [167];
export const modules = {
  9026: (tt, pt, ht) => {
    ht.r(pt), ht.d(pt, {
      forgetOwnShaderPack: () => It,
      forgetShaderPackActiveHint: () => Wt,
      isOtherApiVersion: () => lt,
      isShaderPackActive: () => Ct,
      loadOwnShaderPack: () => ot,
      pageShaderPackValidationVersion: () => Xt,
      reconcileStoredShaderPackHint: () => dt,
      removeShaderPack: () => Mt,
      replaceShaderPack: () => Yt,
      restoreOwnShaderPack: () => qt,
      saveShaderPack: () => Kt,
      saveShaderPackIfNone: () => Qt,
      shaderPackNeedsCheck: () => st,
      storedPackOutcome: () => jt,
      storedShaderPackFiles: () => Ot,
      switchShaderPack: () => it,
      toStoredShaderPack: () => Tt
    });
    var Lt = ht(5210),
      Rt = ht(5203),
      At = ht(39),
      bt = ht(1104),
      Ut = ht(5224),
      Gt = ht(5215),
      et = ht(5227);
    const kt = "shaderPackOwn";
    let mt = null;

    function Tt(tt, pt, ht) {
      return {
        manifest: tt.manifest,
        files: (0, Lt.C)(tt.files),
        validation: pt,
        ...ht && {
          listing: ht
        }
      }
    }

    function Ot(tt) {
      return Object.keys(tt.files).map((pt => ({
        path: pt,
        source: tt.files[pt]
      })))
    }
    let rt = Promise.resolve();

    function ft(tt) {
      const pt = rt.then(tt);
      return rt = pt.catch((() => {})), pt
    }

    function Kt(tt, pt) {
      return ft((async () => {
        const ht = await Bt(tt, pt);
        return ht && void 0 === tt.preset && await At.f.removeItem(kt), ht
      }))
    }

    function it(tt, pt) {
      return ft((async () => {
        const ht = await (0, Gt.d)(!0);
        return !(null !== ht && void 0 === ht.preset && !await At.f.setItem(kt, ht)) && (null === tt ? (await Dt(), !0) : Bt(tt, pt))
      }))
    }

    function qt(tt) {
      return ft((async () => {
        var pt;
        const ht = null !== (pt = await At.f.getItem(kt)) && void 0 !== pt ? pt : null;
        return null !== ht && await Bt(ht, tt) ? (await At.f.removeItem(kt), ht) : null
      }))
    }
    async function ot() {
      var tt;
      return null !== (tt = await At.f.getItem(kt)) && void 0 !== tt ? tt : null
    }

    function It() {
      return ft((async () => {
        await At.f.removeItem(kt)
      }))
    }

    function Qt(tt, pt) {
      return ft((async () => null === await (0, Gt.d)(!0) && Bt(tt, pt)))
    }

    function Yt(tt, pt, ht) {
      return ft((async () => JSON.stringify(await (0, Gt.d)()) === JSON.stringify(tt) && (null === pt ? (await Dt(), !0) : Bt(pt, ht))))
    }
    async function Bt(tt, pt) {
      const ht = await At.f.setItem(Gt.b, tt);
      return ht && ut(tt, pt), ht
    }
    async function Dt() {
      await At.f.removeItem(Gt.b), At.g.removeItem(bt.e)
    }

    function Mt() {
      return ft(Dt)
    }

    function Ct(tt, pt) {
      return "active" === jt(tt, pt).kind
    }

    function jt(tt, pt) {
      var ht;
      if (null === tt) return {
        kind: "none",
        reason: "nothingStored"
      };
      if (lt(tt)) return {
        kind: "none",
        reason: "otherApiVersion"
      };
      if (!1 === (null === (ht = tt.validation) || void 0 === ht ? void 0 : ht.ok) && (tt.validation.failedInGame || !tt.validation.fromRecheck)) return {
        kind: "none",
        reason: "failedWhenLoaded"
      };
      if (null === pt) return {
        kind: "none",
        reason: "noCompiler"
      };
      const Lt = st(tt, pt);
      return !Lt && tt.validation.ok ? {
        kind: "active"
      } : void 0 !== tt.preset ? {
        kind: "none",
        reason: "presetOff"
      } : {
        kind: "blocked",
        messageKey: Lt ? "shaderPack:failedUnchecked" : "shaderPack:failedValidation"
      }
    }

    function lt(tt) {
      return !(0, Rt.h)(tt.manifest.apiVersion)
    }

    function Xt(tt) {
      return mt ??= tt.TE((0, et.shaderPackTextures)()), mt
    }

    function st(tt, pt) {
      var ht;
      return (null === (ht = tt.validation) || void 0 === ht ? void 0 : ht.headerVersion) !== Xt(pt)
    }

    function dt(tt) {
      return ft((async () => {
        ut(await (0, Gt.d)(!0), tt)
      }))
    }

    function Wt() {
      return ft((async () => {
        At.g.removeItem(bt.e)
      }))
    }

    function ut(tt, pt) {
      null !== tt && Ct(tt, pt) && !(0, Ut.shaderPackPresetTestStopsForcing)(tt) ? At.g.setItem(bt.e, !0) : At.g.removeItem(bt.e)
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);