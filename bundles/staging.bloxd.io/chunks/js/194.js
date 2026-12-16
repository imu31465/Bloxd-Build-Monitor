export const id = 194;
export const ids = [194];
export const modules = {
  9664: (ww, Pw, Uw) => {
    Uw.r(Pw), Uw.d(Pw, {
      forgetOwnShaderPack: () => aw,
      forgetShaderPackActiveHint: () => iw,
      isOtherApiVersion: () => Bw,
      isShaderPackActive: () => mw,
      loadOwnShaderPack: () => sw,
      pageShaderPackValidationVersion: () => zw,
      reconcileStoredShaderPackHint: () => Sw,
      removeShaderPack: () => qw,
      removeShaderPackIf: () => Mw,
      replaceShaderPack: () => lw,
      restoreOwnShaderPack: () => nw,
      saveShaderPack: () => gw,
      saveShaderPackIfNone: () => Aw,
      shaderPackNeedsCheck: () => Yw,
      storedPackOutcome: () => fw,
      storedShaderPackFiles: () => hw,
      switchShaderPack: () => Ww,
      toStoredShaderPack: () => Qw
    });
    var Fw = Uw(5739),
      Dw = Uw(5732),
      uw = Uw(36),
      jw = Uw(5696),
      pw = Uw(1119),
      ow = Uw(5758),
      Lw = Uw(5749),
      Kw = Uw(5770);
    const tw = "shaderPackOwn";
    let ew = null;

    function Qw(ww, Pw, Uw) {
      return {
        manifest: ww.manifest,
        files: (0, Fw.r)(ww.files),
        validation: Pw,
        ...Uw && {
          listing: Uw
        }
      }
    }

    function hw(ww) {
      return Object.keys(ww.files).map((Pw => ({
        path: Pw,
        source: ww.files[Pw]
      })))
    }
    let Ew = Promise.resolve();

    function Zw(ww) {
      const Pw = Ew.then(ww);
      return Ew = Pw.catch((() => {})), Pw
    }

    function gw(ww, Pw) {
      return Zw((async () => {
        const Uw = await dw(ww, Pw);
        return Uw && void 0 === ww.preset && await uw.e.removeItem(tw), Uw
      }))
    }

    function Ww(ww, Pw) {
      return Zw((async () => {
        const Uw = await (0, Lw.g)(!0);
        return !(null !== Uw && void 0 === Uw.preset && !await uw.e.setItem(tw, Uw)) && (null === ww ? (await Hw(), !0) : dw(ww, Pw))
      }))
    }

    function nw(ww) {
      return Zw((async () => {
        var Pw;
        const Uw = null !== (Pw = await uw.e.getItem(tw)) && void 0 !== Pw ? Pw : null;
        return null !== Uw && await dw(Uw, ww) ? (await uw.e.removeItem(tw), Uw) : null
      }))
    }
    async function sw() {
      var ww;
      return null !== (ww = await uw.e.getItem(tw)) && void 0 !== ww ? ww : null
    }

    function aw() {
      return Zw((async () => {
        await uw.e.removeItem(tw)
      }))
    }

    function Aw(ww, Pw) {
      return Zw((async () => null === await (0, Lw.g)(!0) && dw(ww, Pw)))
    }

    function lw(ww, Pw, Uw) {
      return Zw((async () => JSON.stringify(await (0, Lw.g)()) === JSON.stringify(ww) && (null === Pw ? (await Hw(), !0) : dw(Pw, Uw))))
    }
    async function dw(ww, Pw) {
      const Uw = await uw.e.setItem(Lw.c, ww);
      return Uw && kw(ww, Pw), Uw
    }
    async function Hw() {
      await uw.e.removeItem(Lw.c), (0, pw.j)(null)
    }

    function qw() {
      return Zw(Hw)
    }

    function Mw(ww) {
      return Zw((async () => {
        const Pw = await (0, Lw.g)(!0);
        return !(null === Pw || !ww(Pw)) && (await Hw(), !0)
      }))
    }

    function mw(ww, Pw) {
      return "active" === fw(ww, Pw).kind
    }

    function fw(ww, Pw) {
      var Uw;
      if (null === ww) return {
        kind: "none",
        reason: "nothingStored"
      };
      if ((0, jw.e)(ww)) return {
        kind: "active"
      };
      if (Bw(ww)) return {
        kind: "none",
        reason: "otherApiVersion"
      };
      if (!1 === (null === (Uw = ww.validation) || void 0 === Uw ? void 0 : Uw.ok) && (ww.validation.failedInGame || !ww.validation.fromRecheck)) return {
        kind: "none",
        reason: "failedWhenLoaded"
      };
      if (null === Pw) return {
        kind: "none",
        reason: "noCompiler"
      };
      const Fw = Yw(ww, Pw);
      return !Fw && ww.validation.ok ? {
        kind: "active"
      } : void 0 !== ww.preset ? {
        kind: "none",
        reason: "presetOff"
      } : {
        kind: "blocked",
        messageKey: Fw ? "shaderPack:failedUnchecked" : "shaderPack:failedValidation"
      }
    }

    function Bw(ww) {
      return !(0, Dw.i)(ww.manifest.apiVersion)
    }

    function zw(ww) {
      return ew ??= ww.rC((0, Kw.shaderPackTextures)()), ew
    }

    function Yw(ww, Pw) {
      var Uw;
      return (null === (Uw = ww.validation) || void 0 === Uw ? void 0 : Uw.headerVersion) !== zw(Pw)
    }

    function Sw(ww) {
      return Zw((async () => {
        const Pw = await (0, Lw.g)(!0);
        (null !== ww || null !== Pw && null !== (0, jw.h)(Pw)) && kw(Pw, ww)
      }))
    }

    function iw() {
      return Zw((async () => {
        (0, pw.j)(null)
      }))
    }

    function kw(ww, Pw) {
      null !== ww && mw(ww, Pw) && !(0, ow.shaderPackPresetTestStopsForcing)(ww) ? (0, pw.j)(null !== (0, jw.h)(ww) ? "builtIn" : "active") : (0, pw.j)(null)
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);