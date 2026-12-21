export const id = 204;
export const ids = [204];
export const modules = {
  10144: (kk, Rk, jk) => {
    jk.r(Rk), jk.d(Rk, {
      forgetOwnShaderPack: () => lk,
      forgetShaderPackActiveHint: () => Xk,
      isOtherApiVersion: () => Fk,
      isShaderPackActive: () => pk,
      loadOwnShaderPack: () => dk,
      pageShaderPackValidationVersion: () => Hk,
      reconcileStoredShaderPackHint: () => tk,
      removeShaderPack: () => Kk,
      removeShaderPackIf: () => ak,
      replaceShaderPack: () => Sk,
      restoreOwnShaderPack: () => Ik,
      saveShaderPack: () => bk,
      shaderPackNeedsCheck: () => Zk,
      storedPackOutcome: () => zk,
      storedShaderPackFiles: () => Gk,
      switchShaderPack: () => Bk,
      toStoredShaderPack: () => Ek
    });
    var rk = jk(5760),
      Yk = jk(5754),
      Qk = jk(39),
      wk = jk(5727),
      Tk = jk(1103),
      ck = jk(5784),
      yk = jk(5775),
      Uk = jk(5810);
    const Ak = "shaderPackOwn";
    let Ck = null;

    function Ek(kk, Rk, jk) {
      return {
        manifest: kk.manifest,
        files: (0, rk.x)(kk.files),
        validation: Rk,
        ...jk && {
          listing: jk
        }
      }
    }

    function Gk(kk) {
      return Object.keys(kk.files).map((Rk => ({
        path: Rk,
        source: kk.files[Rk]
      })))
    }
    let Lk = Promise.resolve();

    function Dk(kk) {
      const Rk = Lk.then(kk);
      return Lk = Rk.catch((() => {})), Rk
    }

    function bk(kk, Rk) {
      return Dk((async () => {
        const jk = await qk(kk, Rk);
        return jk && void 0 === kk.preset && await Qk.g.removeItem(Ak), jk
      }))
    }

    function Bk(kk, Rk) {
      return Dk((async () => {
        const jk = await (0, yk.h)(!0);
        return !(null !== jk && void 0 === jk.preset && !await Qk.g.setItem(Ak, jk)) && (null === kk ? (await nk(), !0) : qk(kk, Rk))
      }))
    }

    function Ik(kk) {
      return Dk((async () => {
        var Rk;
        const jk = null !== (Rk = await Qk.g.getItem(Ak)) && void 0 !== Rk ? Rk : null;
        return null !== jk && await qk(jk, kk) ? (await Qk.g.removeItem(Ak), jk) : null
      }))
    }
    async function dk() {
      var kk;
      return null !== (kk = await Qk.g.getItem(Ak)) && void 0 !== kk ? kk : null
    }

    function lk() {
      return Dk((async () => {
        await Qk.g.removeItem(Ak)
      }))
    }

    function Sk(kk, Rk, jk) {
      return Dk((async () => JSON.stringify(await (0, yk.h)()) === JSON.stringify(kk) && (null === Rk ? (await nk(), !0) : qk(Rk, jk))))
    }
    async function qk(kk, Rk) {
      const jk = await Qk.g.setItem(yk.e, kk);
      return jk && xk(kk, Rk), jk
    }
    async function nk() {
      await Qk.g.removeItem(yk.e), (0, Tk.h)(null)
    }

    function Kk() {
      return Dk(nk)
    }

    function ak(kk) {
      return Dk((async () => {
        const Rk = await (0, yk.h)(!0);
        return !(null === Rk || !kk(Rk)) && (await nk(), !0)
      }))
    }

    function pk(kk, Rk) {
      return "active" === zk(kk, Rk).kind
    }

    function zk(kk, Rk) {
      var jk;
      if (null === kk) return {
        kind: "none",
        reason: "nothingStored"
      };
      if ((0, wk.j)(kk)) return {
        kind: "active"
      };
      if (Fk(kk)) return {
        kind: "none",
        reason: "otherApiVersion"
      };
      if (!1 === (null === (jk = kk.validation) || void 0 === jk ? void 0 : jk.ok) && (kk.validation.failedInGame || !kk.validation.fromRecheck)) return {
        kind: "none",
        reason: "failedWhenLoaded"
      };
      if (null === Rk) return {
        kind: "none",
        reason: "noCompiler"
      };
      const rk = Zk(kk, Rk);
      return !rk && kk.validation.ok ? {
        kind: "active"
      } : void 0 !== kk.preset ? {
        kind: "none",
        reason: "presetOff"
      } : {
        kind: "blocked",
        messageKey: rk ? "shaderPack:failedUnchecked" : "shaderPack:failedValidation"
      }
    }

    function Fk(kk) {
      return !(0, Yk.l)(kk.manifest.apiVersion)
    }

    function Hk(kk) {
      return Ck ??= kk.pN((0, Uk.shaderPackTextures)()), Ck
    }

    function Zk(kk, Rk) {
      var jk;
      return (null === (jk = kk.validation) || void 0 === jk ? void 0 : jk.headerVersion) !== Hk(Rk)
    }

    function tk(kk) {
      return Dk((async () => {
        const Rk = await (0, yk.h)(!0);
        (null !== kk || null !== Rk && null !== (0, wk.m)(Rk)) && xk(Rk, kk)
      }))
    }

    function Xk() {
      return Dk((async () => {
        (0, Tk.h)(null)
      }))
    }

    function xk(kk, Rk) {
      null !== kk && pk(kk, Rk) && !(0, ck.shaderPackPresetTestStopsForcing)(kk) ? (0, Tk.h)(null !== (0, wk.m)(kk) ? "builtIn" : "active") : (0, Tk.h)(null)
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);