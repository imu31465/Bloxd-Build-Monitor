export const id = 162;
export const ids = [162];
export const modules = {
  8428: (ss, ds, xs) => {
    xs.r(ds), xs.d(ds, {
      forgetOwnShaderPack: () => us,
      forgetShaderPackActiveHint: () => ys,
      isOtherApiVersion: () => Hs,
      isShaderPackActive: () => Ws,
      loadOwnShaderPack: () => ps,
      pageShaderPackValidationVersion: () => vs,
      reconcileStoredShaderPackHint: () => Ts,
      removeShaderPack: () => bs,
      replaceShaderPack: () => es,
      restoreOwnShaderPack: () => Os,
      saveShaderPack: () => Fs,
      saveShaderPackIfNone: () => gs,
      shaderPackNeedsCheck: () => Us,
      storedPackOutcome: () => cs,
      storedShaderPackFiles: () => ws,
      switchShaderPack: () => is,
      toStoredShaderPack: () => Ks
    });
    var fs = xs(4511),
      Bs = xs(4507),
      Gs = xs(31),
      Ys = xs(1124),
      Xs = xs(4530),
      rs = xs(4523),
      Es = xs(4532);
    const qs = "shaderPackOwn";
    let Ns = null;

    function Ks(ss, ds, xs) {
      return {
        manifest: ss.manifest,
        files: (0, fs.x)(ss.files),
        validation: ds,
        ...xs && {
          listing: xs
        }
      }
    }

    function ws(ss) {
      return Object.keys(ss.files).map((ds => ({
        path: ds,
        source: ss.files[ds]
      })))
    }
    let Ls = Promise.resolve();

    function Vs(ss) {
      const ds = Ls.then(ss);
      return Ls = ds.catch((() => {})), ds
    }

    function Fs(ss, ds) {
      return Vs((async () => {
        const xs = await Rs(ss, ds);
        return xs && void 0 === ss.preset && await Gs.g.removeItem(qs), xs
      }))
    }

    function is(ss, ds) {
      return Vs((async () => {
        const xs = await (0, rs.f)(!0);
        return !(null !== xs && void 0 === xs.preset && !await Gs.g.setItem(qs, xs)) && (null === ss ? (await Ss(), !0) : Rs(ss, ds))
      }))
    }

    function Os(ss) {
      return Vs((async () => {
        var ds;
        const xs = null !== (ds = await Gs.g.getItem(qs)) && void 0 !== ds ? ds : null;
        return null !== xs && await Rs(xs, ss) ? (await Gs.g.removeItem(qs), xs) : null
      }))
    }
    async function ps() {
      var ss;
      return null !== (ss = await Gs.g.getItem(qs)) && void 0 !== ss ? ss : null
    }

    function us() {
      return Vs((async () => {
        await Gs.g.removeItem(qs)
      }))
    }

    function gs(ss, ds) {
      return Vs((async () => null === await (0, rs.f)(!0) && Rs(ss, ds)))
    }

    function es(ss, ds, xs) {
      return Vs((async () => JSON.stringify(await (0, rs.f)()) === JSON.stringify(ss) && (null === ds ? (await Ss(), !0) : Rs(ds, xs))))
    }
    async function Rs(ss, ds) {
      const xs = await Gs.g.setItem(rs.b, ss);
      return xs && Zs(ss, ds), xs
    }
    async function Ss() {
      await Gs.g.removeItem(rs.b), Gs.i.removeItem(Ys.b)
    }

    function bs() {
      return Vs(Ss)
    }

    function Ws(ss, ds) {
      return "active" === cs(ss, ds).kind
    }

    function cs(ss, ds) {
      var xs;
      if (null === ss) return {
        kind: "none",
        reason: "nothingStored"
      };
      if (Hs(ss)) return {
        kind: "none",
        reason: "otherApiVersion"
      };
      if (!1 === (null === (xs = ss.validation) || void 0 === xs ? void 0 : xs.ok) && (ss.validation.failedInGame || !ss.validation.fromRecheck)) return {
        kind: "none",
        reason: "failedWhenLoaded"
      };
      if (null === ds) return {
        kind: "none",
        reason: "noCompiler"
      };
      const fs = Us(ss, ds);
      return !fs && ss.validation.ok ? {
        kind: "active"
      } : void 0 !== ss.preset ? {
        kind: "none",
        reason: "presetOff"
      } : {
        kind: "blocked",
        messageKey: fs ? "shaderPack:failedUnchecked" : "shaderPack:failedValidation"
      }
    }

    function Hs(ss) {
      return !(0, Bs.i)(ss.manifest.apiVersion)
    }

    function vs(ss) {
      return Ns ??= ss.O4((0, Es.shaderPackTextures)()), Ns
    }

    function Us(ss, ds) {
      var xs;
      return (null === (xs = ss.validation) || void 0 === xs ? void 0 : xs.headerVersion) !== vs(ds)
    }

    function Ts(ss) {
      return Vs((async () => {
        Zs(await (0, rs.f)(!0), ss)
      }))
    }

    function ys() {
      return Vs((async () => {
        Gs.i.removeItem(Ys.b)
      }))
    }

    function Zs(ss, ds) {
      null !== ss && Ws(ss, ds) && !(0, Xs.shaderPackPresetTestStopsForcing)(ss) ? Gs.i.setItem(Ys.b, !0) : Gs.i.removeItem(Ys.b)
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);