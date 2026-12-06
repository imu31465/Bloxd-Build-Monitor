export const id = 162;
export const ids = [162];
export const modules = {
  8592: (ss, Cs, ts) => {
    ts.r(Cs), ts.d(Cs, {
      forgetOwnShaderPack: () => As,
      forgetShaderPackActiveHint: () => cs,
      isOtherApiVersion: () => as,
      isShaderPackActive: () => Vs,
      loadOwnShaderPack: () => Xs,
      pageShaderPackValidationVersion: () => Fs,
      reconcileStoredShaderPackHint: () => bs,
      removeShaderPack: () => ls,
      replaceShaderPack: () => us,
      restoreOwnShaderPack: () => ws,
      saveShaderPack: () => Ts,
      saveShaderPackIfNone: () => Ss,
      shaderPackNeedsCheck: () => Bs,
      storedPackOutcome: () => Gs,
      storedShaderPackFiles: () => qs,
      switchShaderPack: () => Ms,
      toStoredShaderPack: () => Ds
    });
    var ks = ts(4560),
      os = ts(4557),
      Es = ts(21),
      Ps = ts(1121),
      Os = ts(4573),
      zs = ts(4570),
      hs = ts(4579);
    const ps = "shaderPackOwn";
    let xs = null;

    function Ds(ss, Cs, ts) {
      return {
        manifest: ss.manifest,
        files: (0, ks.x)(ss.files),
        validation: Cs,
        ...ts && {
          listing: ts
        }
      }
    }

    function qs(ss) {
      return Object.keys(ss.files).map((Cs => ({
        path: Cs,
        source: ss.files[Cs]
      })))
    }
    let fs = Promise.resolve();

    function Hs(ss) {
      const Cs = fs.then(ss);
      return fs = Cs.catch((() => {})), Cs
    }

    function Ts(ss, Cs) {
      return Hs((async () => {
        const ts = await ns(ss, Cs);
        return ts && void 0 === ss.preset && await Es.f.removeItem(ps), ts
      }))
    }

    function Ms(ss, Cs) {
      return Hs((async () => {
        const ts = await (0, zs.g)(!0);
        return !(null !== ts && void 0 === ts.preset && !await Es.f.setItem(ps, ts)) && (null === ss ? (await vs(), !0) : ns(ss, Cs))
      }))
    }

    function ws(ss) {
      return Hs((async () => {
        var Cs;
        const ts = null !== (Cs = await Es.f.getItem(ps)) && void 0 !== Cs ? Cs : null;
        return null !== ts && await ns(ts, ss) ? (await Es.f.removeItem(ps), ts) : null
      }))
    }
    async function Xs() {
      var ss;
      return null !== (ss = await Es.f.getItem(ps)) && void 0 !== ss ? ss : null
    }

    function As() {
      return Hs((async () => {
        await Es.f.removeItem(ps)
      }))
    }

    function Ss(ss, Cs) {
      return Hs((async () => null === await (0, zs.g)(!0) && ns(ss, Cs)))
    }

    function us(ss, Cs, ts) {
      return Hs((async () => JSON.stringify(await (0, zs.g)()) === JSON.stringify(ss) && (null === Cs ? (await vs(), !0) : ns(Cs, ts))))
    }
    async function ns(ss, Cs) {
      const ts = await Es.f.setItem(zs.e, ss);
      return ts && Ks(ss, Cs), ts
    }
    async function vs() {
      await Es.f.removeItem(zs.e), Es.i.removeItem(Ps.d)
    }

    function ls() {
      return Hs(vs)
    }

    function Vs(ss, Cs) {
      return "active" === Gs(ss, Cs).kind
    }

    function Gs(ss, Cs) {
      var ts;
      if (null === ss) return {
        kind: "none",
        reason: "nothingStored"
      };
      if (as(ss)) return {
        kind: "none",
        reason: "otherApiVersion"
      };
      if (!1 === (null === (ts = ss.validation) || void 0 === ts ? void 0 : ts.ok) && (ss.validation.failedInGame || !ss.validation.fromRecheck)) return {
        kind: "none",
        reason: "failedWhenLoaded"
      };
      if (null === Cs) return {
        kind: "none",
        reason: "noCompiler"
      };
      const ks = Bs(ss, Cs);
      return !ks && ss.validation.ok ? {
        kind: "active"
      } : void 0 !== ss.preset ? {
        kind: "none",
        reason: "presetOff"
      } : {
        kind: "blocked",
        messageKey: ks ? "shaderPack:failedUnchecked" : "shaderPack:failedValidation"
      }
    }

    function as(ss) {
      return !(0, os.g)(ss.manifest.apiVersion)
    }

    function Fs(ss) {
      return xs ??= ss.EY((0, hs.shaderPackTextures)()), xs
    }

    function Bs(ss, Cs) {
      var ts;
      return (null === (ts = ss.validation) || void 0 === ts ? void 0 : ts.headerVersion) !== Fs(Cs)
    }

    function bs(ss) {
      return Hs((async () => {
        Ks(await (0, zs.g)(!0), ss)
      }))
    }

    function cs() {
      return Hs((async () => {
        Es.i.removeItem(Ps.d)
      }))
    }

    function Ks(ss, Cs) {
      null !== ss && Vs(ss, Cs) && !(0, Os.shaderPackPresetTestStopsForcing)(ss) ? Es.i.setItem(Ps.d, !0) : Es.i.removeItem(Ps.d)
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);