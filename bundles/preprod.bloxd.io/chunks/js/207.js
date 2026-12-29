export const id = 207;
export const ids = [206, 207, 210];
export const modules = {
  11200: (kk, ek, Ck) => {
    Ck.r(ek), Ck.d(ek, {
      forgetOwnShaderPack: () => Uk,
      forgetShaderPackActiveHint: () => jk,
      isOtherApiVersion: () => qk,
      isShaderPackActive: () => Zk,
      loadOwnShaderPack: () => yk,
      pageShaderPackValidationVersion: () => bk,
      reconcileStoredShaderPackHint: () => Mk,
      removeShaderPack: () => nk,
      removeShaderPackIf: () => fk,
      replaceShaderPack: () => Rk,
      restoreOwnShaderPack: () => Ak,
      saveShaderPack: () => xk,
      shaderPackNeedsCheck: () => rk,
      storedPackOutcome: () => ak,
      storedShaderPackFiles: () => Qk,
      switchShaderPack: () => ck,
      toStoredShaderPack: () => Kk
    });
    var Xk = Ck(8863),
      Sk = Ck(8856),
      Tk = Ck(34),
      wk = Ck(6471),
      ik = Ck(1108),
      Gk = Ck(6439),
      Vk = Ck(11207),
      Yk = Ck(11176);
    const dk = "shaderPackOwn";
    let uk = null;

    function Kk(kk, ek, Ck) {
      return {
        manifest: kk.manifest,
        files: (0, Xk.z)(kk.files),
        validation: ek,
        ...Ck && {
          listing: Ck
        }
      }
    }

    function Qk(kk) {
      return Object.keys(kk.files).map((ek => ({
        path: ek,
        source: kk.files[ek]
      })))
    }
    let Jk = Promise.resolve();

    function Pk(kk) {
      const ek = Jk.then(kk);
      return Jk = ek.catch((() => {})), ek
    }

    function xk(kk, ek) {
      return Pk((async () => {
        const Ck = await lk(kk, ek);
        return Ck && void 0 === kk.preset && await Tk.d.removeItem(dk), Ck
      }))
    }

    function ck(kk, ek) {
      return Pk((async () => {
        const Ck = await (0, Vk.e)(!0);
        return !(null !== Ck && void 0 === Ck.preset && !await Tk.d.setItem(dk, Ck)) && (null === kk ? (await pk(), !0) : lk(kk, ek))
      }))
    }

    function Ak(kk) {
      return Pk((async () => {
        var ek;
        const Ck = null !== (ek = await Tk.d.getItem(dk)) && void 0 !== ek ? ek : null;
        return null !== Ck && await lk(Ck, kk) ? (await Tk.d.removeItem(dk), Ck) : null
      }))
    }
    async function yk() {
      var kk;
      return null !== (kk = await Tk.d.getItem(dk)) && void 0 !== kk ? kk : null
    }

    function Uk() {
      return Pk((async () => {
        await Tk.d.removeItem(dk)
      }))
    }

    function Rk(kk, ek, Ck) {
      return Pk((async () => JSON.stringify(await (0, Vk.e)()) === JSON.stringify(kk) && (null === ek ? (await pk(), !0) : lk(ek, Ck))))
    }
    async function lk(kk, ek) {
      const Ck = await Tk.d.setItem(Vk.c, kk);
      return Ck && Lk(kk, ek), Ck
    }
    async function pk() {
      await Tk.d.removeItem(Vk.c), (0, ik.j)(null)
    }

    function nk() {
      return Pk(pk)
    }

    function fk(kk) {
      return Pk((async () => {
        const ek = await (0, Vk.e)(!0);
        return !(null === ek || !kk(ek)) && (await pk(), !0)
      }))
    }

    function Zk(kk, ek) {
      return "active" === ak(kk, ek).kind
    }

    function ak(kk, ek) {
      var Ck;
      if (null === kk) return {
        kind: "none",
        reason: "nothingStored"
      };
      if ((0, wk.h)(kk)) return {
        kind: "active"
      };
      if (qk(kk)) return {
        kind: "none",
        reason: "otherApiVersion"
      };
      if (!1 === (null === (Ck = kk.validation) || void 0 === Ck ? void 0 : Ck.ok) && (kk.validation.failedInGame || !kk.validation.fromRecheck)) return {
        kind: "none",
        reason: "failedWhenLoaded"
      };
      if (null === ek) return {
        kind: "none",
        reason: "noCompiler"
      };
      const Xk = rk(kk, ek);
      return !Xk && kk.validation.ok ? {
        kind: "active"
      } : void 0 !== kk.preset ? {
        kind: "none",
        reason: "presetOff"
      } : {
        kind: "blocked",
        messageKey: Xk ? "shaderPack:failedUnchecked" : "shaderPack:failedValidation"
      }
    }

    function qk(kk) {
      return !(0, Sk.e)(kk.manifest.apiVersion)
    }

    function bk(kk) {
      return uk ??= kk.lE((0, Yk.shaderPackTextures)()), uk
    }

    function rk(kk, ek) {
      var Ck;
      return (null === (Ck = kk.validation) || void 0 === Ck ? void 0 : Ck.headerVersion) !== bk(ek)
    }

    function Mk(kk) {
      return Pk((async () => {
        const ek = await (0, Vk.e)(!0);
        (null !== kk || null !== ek && null !== (0, wk.k)(ek)) && Lk(ek, kk)
      }))
    }

    function jk() {
      return Pk((async () => {
        (0, ik.j)(null)
      }))
    }

    function Lk(kk, ek) {
      null !== kk && Zk(kk, ek) && !(0, Gk.shaderPackPresetTestStopsForcing)(kk) ? (0, ik.j)(null !== (0, wk.k)(kk) ? "builtIn" : "active") : (0, ik.j)(null)
    }
  },
  11176: (kk, ek, Ck) => {
    Ck.d(ek, {
      b: () => wk,
      shaderPackTextures: () => ik
    });
    var Xk = Ck(8863);
    let Sk = null,
      Tk = null;

    function wk() {
      return Tk ??= Promise.all([Ck.e(102), Ck.e(178)]).then((() => Ck(44566))).then((kk => {
        let {
          FORMER_BLOCK_IMAGE_NAMES: ek,
          textureNameToIndex: Ck,
          textureAnimationData: Tk
        } = kk;
        return Sk ??= (0, Xk.m)(Ck, Tk, ek), Sk
      })), Tk
    }

    function ik() {
      if (null === Sk) throw new Error("Shader pack textures read before loadShaderPackTextures");
      return Sk
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);