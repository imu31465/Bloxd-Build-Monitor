export const id = 167;
export const ids = [167];
export const modules = {
  8682: (bb, Lb, Qb) => {
    Qb.r(Lb), Qb.d(Lb, {
      forgetOwnShaderPack: () => Nb,
      forgetShaderPackActiveHint: () => jb,
      isOtherApiVersion: () => Kb,
      isShaderPackActive: () => Jb,
      loadOwnShaderPack: () => lb,
      pageShaderPackValidationVersion: () => pb,
      reconcileStoredShaderPackHint: () => ob,
      removeShaderPack: () => gb,
      replaceShaderPack: () => xb,
      restoreOwnShaderPack: () => ab,
      saveShaderPack: () => kb,
      saveShaderPackIfNone: () => sb,
      shaderPackNeedsCheck: () => Mb,
      storedPackOutcome: () => eb,
      storedShaderPackFiles: () => Xb,
      switchShaderPack: () => ib,
      toStoredShaderPack: () => wb
    });
    var Yb = Qb(4877),
      Vb = Qb(4869),
      Hb = Qb(40),
      Sb = Qb(1179),
      rb = Qb(4892),
      fb = Qb(4886),
      mb = Qb(4895);
    const Ab = "shaderPackOwn";
    let Fb = null;

    function wb(bb, Lb, Qb) {
      return {
        manifest: bb.manifest,
        files: (0, Yb.p)(bb.files),
        validation: Lb,
        ...Qb && {
          listing: Qb
        }
      }
    }

    function Xb(bb) {
      return Object.keys(bb.files).map((Lb => ({
        path: Lb,
        source: bb.files[Lb]
      })))
    }
    let Gb = Promise.resolve();

    function Tb(bb) {
      const Lb = Gb.then(bb);
      return Gb = Lb.catch((() => {})), Lb
    }

    function kb(bb, Lb) {
      return Tb((async () => {
        const Qb = await zb(bb, Lb);
        return Qb && void 0 === bb.preset && await Hb.f.removeItem(Ab), Qb
      }))
    }

    function ib(bb, Lb) {
      return Tb((async () => {
        const Qb = await (0, fb.f)(!0);
        return !(null !== Qb && void 0 === Qb.preset && !await Hb.f.setItem(Ab, Qb)) && (null === bb ? (await Pb(), !0) : zb(bb, Lb))
      }))
    }

    function ab(bb) {
      return Tb((async () => {
        var Lb;
        const Qb = null !== (Lb = await Hb.f.getItem(Ab)) && void 0 !== Lb ? Lb : null;
        return null !== Qb && await zb(Qb, bb) ? (await Hb.f.removeItem(Ab), Qb) : null
      }))
    }
    async function lb() {
      var bb;
      return null !== (bb = await Hb.f.getItem(Ab)) && void 0 !== bb ? bb : null
    }

    function Nb() {
      return Tb((async () => {
        await Hb.f.removeItem(Ab)
      }))
    }

    function sb(bb, Lb) {
      return Tb((async () => null === await (0, fb.f)(!0) && zb(bb, Lb)))
    }

    function xb(bb, Lb, Qb) {
      return Tb((async () => JSON.stringify(await (0, fb.f)()) === JSON.stringify(bb) && (null === Lb ? (await Pb(), !0) : zb(Lb, Qb))))
    }
    async function zb(bb, Lb) {
      const Qb = await Hb.f.setItem(fb.c, bb);
      return Qb && Ib(bb, Lb), Qb
    }
    async function Pb() {
      await Hb.f.removeItem(fb.c), Hb.j.removeItem(Sb.e)
    }

    function gb() {
      return Tb(Pb)
    }

    function Jb(bb, Lb) {
      return "active" === eb(bb, Lb).kind
    }

    function eb(bb, Lb) {
      var Qb;
      if (null === bb) return {
        kind: "none",
        reason: "nothingStored"
      };
      if (Kb(bb)) return {
        kind: "none",
        reason: "otherApiVersion"
      };
      if (!1 === (null === (Qb = bb.validation) || void 0 === Qb ? void 0 : Qb.ok) && (bb.validation.failedInGame || !bb.validation.fromRecheck)) return {
        kind: "none",
        reason: "failedWhenLoaded"
      };
      if (null === Lb) return {
        kind: "none",
        reason: "noCompiler"
      };
      const Yb = Mb(bb, Lb);
      return !Yb && bb.validation.ok ? {
        kind: "active"
      } : void 0 !== bb.preset ? {
        kind: "none",
        reason: "presetOff"
      } : {
        kind: "blocked",
        messageKey: Yb ? "shaderPack:failedUnchecked" : "shaderPack:failedValidation"
      }
    }

    function Kb(bb) {
      return !(0, Vb.h)(bb.manifest.apiVersion)
    }

    function pb(bb) {
      return Fb ??= bb.o4((0, mb.shaderPackTextures)()), Fb
    }

    function Mb(bb, Lb) {
      var Qb;
      return (null === (Qb = bb.validation) || void 0 === Qb ? void 0 : Qb.headerVersion) !== pb(Lb)
    }

    function ob(bb) {
      return Tb((async () => {
        Ib(await (0, fb.f)(!0), bb)
      }))
    }

    function jb() {
      return Tb((async () => {
        Hb.j.removeItem(Sb.e)
      }))
    }

    function Ib(bb, Lb) {
      null !== bb && Jb(bb, Lb) && !(0, rb.shaderPackPresetTestStopsForcing)(bb) ? Hb.j.setItem(Sb.e, !0) : Hb.j.removeItem(Sb.e)
    }
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);