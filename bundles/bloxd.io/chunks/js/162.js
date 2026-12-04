export const id = 162;
export const ids = [162];
export const modules = {
  8366: (ss, Ms, qs) => {
    qs.r(Ms), qs.d(Ms, {
      forgetOwnShaderPack: () => Zs,
      forgetShaderPackActiveHint: () => ks,
      isOtherApiVersion: () => Hs,
      isShaderPackActive: () => Ss,
      loadOwnShaderPack: () => Gs,
      pageShaderPackValidationVersion: () => Ks,
      reconcileStoredShaderPackHint: () => Is,
      removeShaderPack: () => cs,
      replaceShaderPack: () => Qs,
      restoreOwnShaderPack: () => ts,
      saveShaderPack: () => is,
      saveShaderPackIfNone: () => Us,
      shaderPackNeedsCheck: () => ns,
      storedPackOutcome: () => ps,
      storedShaderPackFiles: () => os,
      switchShaderPack: () => Ds,
      toStoredShaderPack: () => ds
    });
    var Ps = qs(4472),
      as = qs(4464),
      Ys = qs(36),
      bs = qs(1148),
      gs = qs(4490),
      vs = qs(4481),
      Fs = qs(4495);
    const zs = "shaderPackOwn";
    let Xs = null;

    function ds(ss, Ms, qs) {
      return {
        manifest: ss.manifest,
        files: (0, Ps.z)(ss.files),
        validation: Ms,
        ...qs && {
          listing: qs
        }
      }
    }

    function os(ss) {
      return Object.keys(ss.files).map((Ms => ({
        path: Ms,
        source: ss.files[Ms]
      })))
    }
    let Bs = Promise.resolve();

    function Os(ss) {
      const Ms = Bs.then(ss);
      return Bs = Ms.catch((() => {})), Ms
    }

    function is(ss, Ms) {
      return Os((async () => {
        const qs = await Ws(ss, Ms);
        return qs && void 0 === ss.preset && await Ys.f.removeItem(zs), qs
      }))
    }

    function Ds(ss, Ms) {
      return Os((async () => {
        const qs = await (0, vs.c)(!0);
        return !(null !== qs && void 0 === qs.preset && !await Ys.f.setItem(zs, qs)) && (null === ss ? (await Es(), !0) : Ws(ss, Ms))
      }))
    }

    function ts(ss) {
      return Os((async () => {
        var Ms;
        const qs = null !== (Ms = await Ys.f.getItem(zs)) && void 0 !== Ms ? Ms : null;
        return null !== qs && await Ws(qs, ss) ? (await Ys.f.removeItem(zs), qs) : null
      }))
    }
    async function Gs() {
      var ss;
      return null !== (ss = await Ys.f.getItem(zs)) && void 0 !== ss ? ss : null
    }

    function Zs() {
      return Os((async () => {
        await Ys.f.removeItem(zs)
      }))
    }

    function Us(ss, Ms) {
      return Os((async () => null === await (0, vs.c)(!0) && Ws(ss, Ms)))
    }

    function Qs(ss, Ms, qs) {
      return Os((async () => JSON.stringify(await (0, vs.c)()) === JSON.stringify(ss) && (null === Ms ? (await Es(), !0) : Ws(Ms, qs))))
    }
    async function Ws(ss, Ms) {
      const qs = await Ys.f.setItem(vs.b, ss);
      return qs && xs(ss, Ms), qs
    }
    async function Es() {
      await Ys.f.removeItem(vs.b), Ys.h.removeItem(bs.c)
    }

    function cs() {
      return Os(Es)
    }

    function Ss(ss, Ms) {
      return "active" === ps(ss, Ms).kind
    }

    function ps(ss, Ms) {
      var qs;
      if (null === ss) return {
        kind: "none",
        reason: "nothingStored"
      };
      if (Hs(ss)) return {
        kind: "none",
        reason: "otherApiVersion"
      };
      if (!1 === (null === (qs = ss.validation) || void 0 === qs ? void 0 : qs.ok) && (ss.validation.failedInGame || !ss.validation.fromRecheck)) return {
        kind: "none",
        reason: "failedWhenLoaded"
      };
      if (null === Ms) return {
        kind: "none",
        reason: "noCompiler"
      };
      const Ps = ns(ss, Ms);
      return !Ps && ss.validation.ok ? {
        kind: "active"
      } : void 0 !== ss.preset ? {
        kind: "none",
        reason: "presetOff"
      } : {
        kind: "blocked",
        messageKey: Ps ? "shaderPack:failedUnchecked" : "shaderPack:failedValidation"
      }
    }

    function Hs(ss) {
      return !(0, as.g)(ss.manifest.apiVersion)
    }

    function Ks(ss) {
      return Xs ??= ss.nC((0, Fs.shaderPackTextures)()), Xs
    }

    function ns(ss, Ms) {
      var qs;
      return (null === (qs = ss.validation) || void 0 === qs ? void 0 : qs.headerVersion) !== Ks(Ms)
    }

    function Is(ss) {
      return Os((async () => {
        xs(await (0, vs.c)(!0), ss)
      }))
    }

    function ks() {
      return Os((async () => {
        Ys.h.removeItem(bs.c)
      }))
    }

    function xs(ss, Ms) {
      null !== ss && Ss(ss, Ms) && !(0, gs.shaderPackPresetTestStopsForcing)(ss) ? Ys.h.setItem(bs.c, !0) : Ys.h.removeItem(bs.c)
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);