export const id = 176;
export const ids = [176];
export const modules = {
  8794: (ff, tf, If) => {
    If.r(tf), If.d(tf, {
      forgetOwnShaderPack: () => rf,
      forgetShaderPackActiveHint: () => jf,
      isOtherApiVersion: () => Yf,
      isShaderPackActive: () => Bf,
      loadOwnShaderPack: () => Jf,
      pageShaderPackValidationVersion: () => Af,
      reconcileStoredShaderPackHint: () => Vf,
      removeShaderPack: () => lf,
      replaceShaderPack: () => Of,
      restoreOwnShaderPack: () => Uf,
      saveShaderPack: () => Cf,
      saveShaderPackIfNone: () => Tf,
      shaderPackNeedsCheck: () => Sf,
      storedPackOutcome: () => Qf,
      storedShaderPackFiles: () => uf,
      switchShaderPack: () => wf,
      toStoredShaderPack: () => zf
    });
    var bf = If(5184),
      ef = If(5179),
      Lf = If(36),
      nf = If(1056),
      Ef = If(5201),
      af = If(5194),
      df = If(5205);
    const sf = "shaderPackOwn";
    let Df = null;

    function zf(ff, tf, If) {
      return {
        manifest: ff.manifest,
        files: (0, bf.z)(ff.files),
        validation: tf,
        ...If && {
          listing: If
        }
      }
    }

    function uf(ff) {
      return Object.keys(ff.files).map((tf => ({
        path: tf,
        source: ff.files[tf]
      })))
    }
    let Xf = Promise.resolve();

    function of(ff) {
      const tf = Xf.then(ff);
      return Xf = tf.catch((() => {})), tf
    }

    function Cf(ff, tf) {
      return of((async () => {
        const If = await kf(ff, tf);
        return If && void 0 === ff.preset && await Lf.h.removeItem(sf), If
      }))
    }

    function wf(ff, tf) {
      return of((async () => {
        const If = await (0, af.e)(!0);
        return !(null !== If && void 0 === If.preset && !await Lf.h.setItem(sf, If)) && (null === ff ? (await Kf(), !0) : kf(ff, tf))
      }))
    }

    function Uf(ff) {
      return of((async () => {
        var tf;
        const If = null !== (tf = await Lf.h.getItem(sf)) && void 0 !== tf ? tf : null;
        return null !== If && await kf(If, ff) ? (await Lf.h.removeItem(sf), If) : null
      }))
    }
    async function Jf() {
      var ff;
      return null !== (ff = await Lf.h.getItem(sf)) && void 0 !== ff ? ff : null
    }

    function rf() {
      return of((async () => {
        await Lf.h.removeItem(sf)
      }))
    }

    function Tf(ff, tf) {
      return of((async () => null === await (0, af.e)(!0) && kf(ff, tf)))
    }

    function Of(ff, tf, If) {
      return of((async () => JSON.stringify(await (0, af.e)()) === JSON.stringify(ff) && (null === tf ? (await Kf(), !0) : kf(tf, If))))
    }
    async function kf(ff, tf) {
      const If = await Lf.h.setItem(af.b, ff);
      return If && Rf(ff, tf), If
    }
    async function Kf() {
      await Lf.h.removeItem(af.b), Lf.l.removeItem(nf.b)
    }

    function lf() {
      return of(Kf)
    }

    function Bf(ff, tf) {
      return "active" === Qf(ff, tf).kind
    }

    function Qf(ff, tf) {
      var If;
      if (null === ff) return {
        kind: "none",
        reason: "nothingStored"
      };
      if (Yf(ff)) return {
        kind: "none",
        reason: "otherApiVersion"
      };
      if (!1 === (null === (If = ff.validation) || void 0 === If ? void 0 : If.ok) && (ff.validation.failedInGame || !ff.validation.fromRecheck)) return {
        kind: "none",
        reason: "failedWhenLoaded"
      };
      if (null === tf) return {
        kind: "none",
        reason: "noCompiler"
      };
      const bf = Sf(ff, tf);
      return !bf && ff.validation.ok ? {
        kind: "active"
      } : void 0 !== ff.preset ? {
        kind: "none",
        reason: "presetOff"
      } : {
        kind: "blocked",
        messageKey: bf ? "shaderPack:failedUnchecked" : "shaderPack:failedValidation"
      }
    }

    function Yf(ff) {
      return !(0, ef.g)(ff.manifest.apiVersion)
    }

    function Af(ff) {
      return Df ??= ff.jR((0, df.shaderPackTextures)()), Df
    }

    function Sf(ff, tf) {
      var If;
      return (null === (If = ff.validation) || void 0 === If ? void 0 : If.headerVersion) !== Af(tf)
    }

    function Vf(ff) {
      return of((async () => {
        Rf(await (0, af.e)(!0), ff)
      }))
    }

    function jf() {
      return of((async () => {
        Lf.l.removeItem(nf.b)
      }))
    }

    function Rf(ff, tf) {
      null !== ff && Bf(ff, tf) && !(0, Ef.shaderPackPresetTestStopsForcing)(ff) ? Lf.l.setItem(nf.b, !0) : Lf.l.removeItem(nf.b)
    }
  }
};
Object.freeze(modules);
for (const ff in modules) Object.freeze(modules[ff]);