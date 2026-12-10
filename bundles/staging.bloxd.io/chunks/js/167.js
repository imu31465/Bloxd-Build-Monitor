export const id = 167;
export const ids = [167];
export const modules = {
  8924: (ss, ws, Gs) => {
    Gs.r(ws), Gs.d(ws, {
      forgetOwnShaderPack: () => ms,
      forgetShaderPackActiveHint: () => Ts,
      isOtherApiVersion: () => Is,
      isShaderPackActive: () => zs,
      loadOwnShaderPack: () => Cs,
      pageShaderPackValidationVersion: () => es,
      reconcileStoredShaderPackHint: () => Hs,
      removeShaderPack: () => Fs,
      replaceShaderPack: () => rs,
      restoreOwnShaderPack: () => ls,
      saveShaderPack: () => Qs,
      saveShaderPackIfNone: () => gs,
      shaderPackNeedsCheck: () => Bs,
      storedPackOutcome: () => Os,
      storedShaderPackFiles: () => xs,
      switchShaderPack: () => Ms,
      toStoredShaderPack: () => Ps
    });
    var us = Gs(5168),
      ns = Gs(5165),
      cs = Gs(41),
      Es = Gs(1101),
      Ks = Gs(5185),
      bs = Gs(5180),
      os = Gs(5187);
    const Zs = "shaderPackOwn";
    let Us = null;

    function Ps(ss, ws, Gs) {
      return {
        manifest: ss.manifest,
        files: (0, us.v)(ss.files),
        validation: ws,
        ...Gs && {
          listing: Gs
        }
      }
    }

    function xs(ss) {
      return Object.keys(ss.files).map((ws => ({
        path: ws,
        source: ss.files[ws]
      })))
    }
    let qs = Promise.resolve();

    function ks(ss) {
      const ws = qs.then(ss);
      return qs = ws.catch((() => {})), ws
    }

    function Qs(ss, ws) {
      return ks((async () => {
        const Gs = await Ds(ss, ws);
        return Gs && void 0 === ss.preset && await cs.e.removeItem(Zs), Gs
      }))
    }

    function Ms(ss, ws) {
      return ks((async () => {
        const Gs = await (0, bs.c)(!0);
        return !(null !== Gs && void 0 === Gs.preset && !await cs.e.setItem(Zs, Gs)) && (null === ss ? (await ys(), !0) : Ds(ss, ws))
      }))
    }

    function ls(ss) {
      return ks((async () => {
        var ws;
        const Gs = null !== (ws = await cs.e.getItem(Zs)) && void 0 !== ws ? ws : null;
        return null !== Gs && await Ds(Gs, ss) ? (await cs.e.removeItem(Zs), Gs) : null
      }))
    }
    async function Cs() {
      var ss;
      return null !== (ss = await cs.e.getItem(Zs)) && void 0 !== ss ? ss : null
    }

    function ms() {
      return ks((async () => {
        await cs.e.removeItem(Zs)
      }))
    }

    function gs(ss, ws) {
      return ks((async () => null === await (0, bs.c)(!0) && Ds(ss, ws)))
    }

    function rs(ss, ws, Gs) {
      return ks((async () => JSON.stringify(await (0, bs.c)()) === JSON.stringify(ss) && (null === ws ? (await ys(), !0) : Ds(ws, Gs))))
    }
    async function Ds(ss, ws) {
      const Gs = await cs.e.setItem(bs.b, ss);
      return Gs && hs(ss, ws), Gs
    }
    async function ys() {
      await cs.e.removeItem(bs.b), cs.f.removeItem(Es.e)
    }

    function Fs() {
      return ks(ys)
    }

    function zs(ss, ws) {
      return "active" === Os(ss, ws).kind
    }

    function Os(ss, ws) {
      var Gs;
      if (null === ss) return {
        kind: "none",
        reason: "nothingStored"
      };
      if (Is(ss)) return {
        kind: "none",
        reason: "otherApiVersion"
      };
      if (!1 === (null === (Gs = ss.validation) || void 0 === Gs ? void 0 : Gs.ok) && (ss.validation.failedInGame || !ss.validation.fromRecheck)) return {
        kind: "none",
        reason: "failedWhenLoaded"
      };
      if (null === ws) return {
        kind: "none",
        reason: "noCompiler"
      };
      const us = Bs(ss, ws);
      return !us && ss.validation.ok ? {
        kind: "active"
      } : void 0 !== ss.preset ? {
        kind: "none",
        reason: "presetOff"
      } : {
        kind: "blocked",
        messageKey: us ? "shaderPack:failedUnchecked" : "shaderPack:failedValidation"
      }
    }

    function Is(ss) {
      return !(0, ns.k)(ss.manifest.apiVersion)
    }

    function es(ss) {
      return Us ??= ss.Ip((0, os.shaderPackTextures)()), Us
    }

    function Bs(ss, ws) {
      var Gs;
      return (null === (Gs = ss.validation) || void 0 === Gs ? void 0 : Gs.headerVersion) !== es(ws)
    }

    function Hs(ss) {
      return ks((async () => {
        hs(await (0, bs.c)(!0), ss)
      }))
    }

    function Ts() {
      return ks((async () => {
        cs.f.removeItem(Es.e)
      }))
    }

    function hs(ss, ws) {
      null !== ss && zs(ss, ws) && !(0, Ks.shaderPackPresetTestStopsForcing)(ss) ? cs.f.setItem(Es.e, !0) : cs.f.removeItem(Es.e)
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);