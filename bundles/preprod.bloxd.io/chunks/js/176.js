export const id = 176;
export const ids = [176];
export const modules = {
  8866: (rr, Wr, or) => {
    or.r(Wr), or.d(Wr, {
      forgetOwnShaderPack: () => Kr,
      forgetShaderPackActiveHint: () => hr,
      isOtherApiVersion: () => fr,
      isShaderPackActive: () => Cr,
      loadOwnShaderPack: () => pr,
      pageShaderPackValidationVersion: () => wr,
      reconcileStoredShaderPackHint: () => kr,
      removeShaderPack: () => ar,
      replaceShaderPack: () => lr,
      restoreOwnShaderPack: () => Dr,
      saveShaderPack: () => Ur,
      saveShaderPackIfNone: () => Lr,
      shaderPackNeedsCheck: () => Or,
      storedPackOutcome: () => Ar,
      storedShaderPackFiles: () => Er,
      switchShaderPack: () => zr,
      toStoredShaderPack: () => Sr
    });
    var mr = or(5211),
      xr = or(5205),
      Vr = or(37),
      Zr = or(1034),
      dr = or(5227),
      Rr = or(5223),
      gr = or(5236);
    const Xr = "shaderPackOwn";
    let nr = null;

    function Sr(rr, Wr, or) {
      return {
        manifest: rr.manifest,
        files: (0, mr.r)(rr.files),
        validation: Wr,
        ...or && {
          listing: or
        }
      }
    }

    function Er(rr) {
      return Object.keys(rr.files).map((Wr => ({
        path: Wr,
        source: rr.files[Wr]
      })))
    }
    let Br = Promise.resolve();

    function Nr(rr) {
      const Wr = Br.then(rr);
      return Br = Wr.catch((() => {})), Wr
    }

    function Ur(rr, Wr) {
      return Nr((async () => {
        const or = await Qr(rr, Wr);
        return or && void 0 === rr.preset && await Vr.f.removeItem(Xr), or
      }))
    }

    function zr(rr, Wr) {
      return Nr((async () => {
        const or = await (0, Rr.f)(!0);
        return !(null !== or && void 0 === or.preset && !await Vr.f.setItem(Xr, or)) && (null === rr ? (await Fr(), !0) : Qr(rr, Wr))
      }))
    }

    function Dr(rr) {
      return Nr((async () => {
        var Wr;
        const or = null !== (Wr = await Vr.f.getItem(Xr)) && void 0 !== Wr ? Wr : null;
        return null !== or && await Qr(or, rr) ? (await Vr.f.removeItem(Xr), or) : null
      }))
    }
    async function pr() {
      var rr;
      return null !== (rr = await Vr.f.getItem(Xr)) && void 0 !== rr ? rr : null
    }

    function Kr() {
      return Nr((async () => {
        await Vr.f.removeItem(Xr)
      }))
    }

    function Lr(rr, Wr) {
      return Nr((async () => null === await (0, Rr.f)(!0) && Qr(rr, Wr)))
    }

    function lr(rr, Wr, or) {
      return Nr((async () => JSON.stringify(await (0, Rr.f)()) === JSON.stringify(rr) && (null === Wr ? (await Fr(), !0) : Qr(Wr, or))))
    }
    async function Qr(rr, Wr) {
      const or = await Vr.f.setItem(Rr.b, rr);
      return or && cr(rr, Wr), or
    }
    async function Fr() {
      await Vr.f.removeItem(Rr.b), Vr.g.removeItem(Zr.d)
    }

    function ar() {
      return Nr(Fr)
    }

    function Cr(rr, Wr) {
      return "active" === Ar(rr, Wr).kind
    }

    function Ar(rr, Wr) {
      var or;
      if (null === rr) return {
        kind: "none",
        reason: "nothingStored"
      };
      if (fr(rr)) return {
        kind: "none",
        reason: "otherApiVersion"
      };
      if (!1 === (null === (or = rr.validation) || void 0 === or ? void 0 : or.ok) && (rr.validation.failedInGame || !rr.validation.fromRecheck)) return {
        kind: "none",
        reason: "failedWhenLoaded"
      };
      if (null === Wr) return {
        kind: "none",
        reason: "noCompiler"
      };
      const mr = Or(rr, Wr);
      return !mr && rr.validation.ok ? {
        kind: "active"
      } : void 0 !== rr.preset ? {
        kind: "none",
        reason: "presetOff"
      } : {
        kind: "blocked",
        messageKey: mr ? "shaderPack:failedUnchecked" : "shaderPack:failedValidation"
      }
    }

    function fr(rr) {
      return !(0, xr.j)(rr.manifest.apiVersion)
    }

    function wr(rr) {
      return nr ??= rr.mq((0, gr.shaderPackTextures)()), nr
    }

    function Or(rr, Wr) {
      var or;
      return (null === (or = rr.validation) || void 0 === or ? void 0 : or.headerVersion) !== wr(Wr)
    }

    function kr(rr) {
      return Nr((async () => {
        cr(await (0, Rr.f)(!0), rr)
      }))
    }

    function hr() {
      return Nr((async () => {
        Vr.g.removeItem(Zr.d)
      }))
    }

    function cr(rr, Wr) {
      null !== rr && Cr(rr, Wr) && !(0, dr.shaderPackPresetTestStopsForcing)(rr) ? Vr.g.setItem(Zr.d, !0) : Vr.g.removeItem(Zr.d)
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);