export const id = 163;
export const ids = [163];
export const modules = {
  7938: (rr, Lr, tr) => {
    tr.r(Lr), tr.d(Lr, {
      forgetOwnShaderPack: () => jr,
      forgetShaderPackActiveHint: () => Jr,
      isOtherApiVersion: () => ir,
      isShaderPackActive: () => Hr,
      isShaderPackChangePending: () => Fr,
      loadOwnShaderPack: () => xr,
      markShaderPackChangePending: () => Yr,
      pageShaderPackValidationVersion: () => nr,
      reconcileStoredShaderPackHint: () => Tr,
      removeShaderPack: () => ur,
      replaceShaderPack: () => cr,
      restoreOwnShaderPack: () => wr,
      saveShaderPack: () => Zr,
      saveShaderPackIfNone: () => gr,
      shaderPackNeedsCheck: () => Dr,
      storedPackOutcome: () => Er,
      storedShaderPackFiles: () => Br,
      switchShaderPack: () => vr,
      toStoredShaderPack: () => qr
    });
    var pr = tr(4168),
      sr = tr(4163),
      Kr = tr(50),
      Cr = tr(808),
      br = tr(4178),
      kr = tr(4186),
      Sr = tr(806);
    const Rr = "shaderPackChangePending",
      Nr = "shaderPackOwn";
    let yr = null;

    function qr(rr, Lr, tr) {
      return {
        manifest: rr.manifest,
        files: (0, pr.t)(rr.files),
        validation: Lr,
        ...tr && {
          listing: tr
        }
      }
    }

    function Br(rr) {
      return Object.keys(rr.files).map((Lr => ({
        path: Lr,
        source: rr.files[Lr]
      })))
    }
    let ar = Promise.resolve();

    function er(rr) {
      const Lr = ar.then(rr);
      return ar = Lr.catch((() => {})), Lr
    }

    function Zr(rr, Lr) {
      return er((async () => {
        const tr = await lr(rr, Lr);
        return tr && (0, Sr.q)(), tr && void 0 === rr.preset && await Kr.e.removeItem(Nr), tr
      }))
    }

    function vr(rr, Lr) {
      return er((async () => {
        const tr = await (0, br.h)(!0);
        if (null !== tr && void 0 === tr.preset && !await Kr.e.setItem(Nr, tr)) return !1;
        if (null === rr) return await fr(), !0;
        const pr = await lr(rr, Lr);
        return pr && (0, Sr.q)(), pr
      }))
    }

    function wr(rr) {
      return er((async () => {
        var Lr;
        const tr = null !== (Lr = await Kr.e.getItem(Nr)) && void 0 !== Lr ? Lr : null;
        return null !== tr && await lr(tr, rr) ? (await Kr.e.removeItem(Nr), (0, Sr.q)(), tr) : null
      }))
    }
    async function xr() {
      var rr;
      return null !== (rr = await Kr.e.getItem(Nr)) && void 0 !== rr ? rr : null
    }

    function jr() {
      return er((async () => {
        await Kr.e.removeItem(Nr)
      }))
    }

    function gr(rr, Lr) {
      return er((async () => null === await (0, br.h)(!0) && lr(rr, Lr)))
    }

    function cr(rr, Lr, tr) {
      return er((async () => JSON.stringify(await (0, br.h)()) === JSON.stringify(rr) && (null === Lr ? (await fr(), !0) : lr(Lr, tr))))
    }
    async function lr(rr, Lr) {
      const tr = await Kr.e.setItem(br.e, rr);
      return tr && Wr(rr, Lr), tr
    }
    async function fr() {
      await Kr.e.removeItem(br.e), Kr.h.removeItem(Cr.d)
    }

    function ur() {
      return er(fr)
    }

    function Hr(rr, Lr) {
      return "active" === Er(rr, Lr).kind
    }

    function Er(rr, Lr) {
      var tr;
      if (null === rr) return {
        kind: "none",
        reason: "nothingStored"
      };
      if (ir(rr)) return {
        kind: "none",
        reason: "otherApiVersion"
      };
      if (!1 === (null === (tr = rr.validation) || void 0 === tr ? void 0 : tr.ok) && !rr.validation.fromRecheck) return {
        kind: "none",
        reason: "failedWhenLoaded"
      };
      if (null === Lr) return {
        kind: "none",
        reason: "noCompiler"
      };
      const pr = Dr(rr, Lr);
      return !pr && rr.validation.ok ? {
        kind: "active"
      } : void 0 !== rr.preset ? {
        kind: "none",
        reason: "presetOff"
      } : {
        kind: "blocked",
        messageKey: pr ? "shaderPack:failedUnchecked" : "shaderPack:failedValidation"
      }
    }

    function Yr() {
      Kr.l.setItem(Rr, performance.timeOrigin)
    }

    function Fr() {
      return Kr.l.getItem(Rr) === performance.timeOrigin
    }

    function ir(rr) {
      return !(0, sr.k)(rr.manifest.apiVersion)
    }

    function nr(rr) {
      return yr ??= rr.HO((0, kr.shaderPackTextures)()), yr
    }

    function Dr(rr, Lr) {
      var tr;
      return (null === (tr = rr.validation) || void 0 === tr ? void 0 : tr.headerVersion) !== nr(Lr)
    }

    function Tr(rr) {
      return er((async () => {
        Wr(await (0, br.h)(!0), rr)
      }))
    }

    function Jr() {
      return er((async () => {
        Kr.h.removeItem(Cr.d)
      }))
    }

    function Wr(rr, Lr) {
      Hr(rr, Lr) ? Kr.h.setItem(Cr.d, !0) : Kr.h.removeItem(Cr.d)
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);