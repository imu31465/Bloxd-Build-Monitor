export const id = 152;
export const ids = [152, 163];
export const modules = {
  35749: (rr, Lr, tr) => {
    tr.d(Lr, {
      startHarnessShaderPack: () => Nr
    });
    var pr = tr(7848),
      sr = tr(4168),
      Kr = tr(7927),
      Cr = tr(7898),
      br = tr(4163),
      kr = tr(4158),
      Sr = tr(4186),
      Rr = tr(7930);
    async function Nr(rr, Lr) {
      const {
        stored: tr,
        info: Nr
      } = await async function(rr, Lr) {
        const tr = await async function(rr) {
          const Lr = await fetch(rr);
          if (!Lr.ok) throw new Error(`Couldn't fetch the shader pack at ${rr}: HTTP ${Lr.status}`);
          const tr = await Lr.json();
          if (!(0, pr.k)(tr)) throw new Error(`The shader pack at ${rr} isn't a shader pack listing source`);
          return tr
        }(rr);
        if (!(0, br.k)(tr.apiVersion)) throw new Error(`The pack is for shader pack API version ${tr.apiVersion}; this build runs version ${br.e}`);
        const kr = {
            manifest: {
              apiVersion: tr.apiVersion,
              name: tr.name,
              author: tr.author,
              description: null,
              keepCircleShadows: !0 === tr.keepCircleShadows
            },
            files: tr.files,
            validation: null
          },
          Nr = {
            url: rr,
            name: tr.name,
            features: [],
            errors: [],
            runsInMode: !1
          },
          yr = (0, sr.r)(tr.files);
        if ("string" === typeof yr) return Nr.errors = [{
          file: null,
          line: 0,
          message: yr
        }], {
          stored: kr,
          info: Nr
        };
        const qr = await (0, Cr.loadPageShaderPackCompiler)();
        if (!qr) throw new Error("The shader pack compiler couldn't load");
        const Br = await (0, Rr.f)(qr, yr);
        if (!Br) throw new Error("No WebGPU device could validate the shader pack");
        if (Nr.errors = [...Br.errors], Br.ok) {
          const rr = qr.LO(yr, (0, Sr.shaderPackTextures)());
          Nr.features = (0, sr.p)(rr), Nr.runsInMode = (0, Kr.q)(rr.variants, Lr)
        }
        return {
          stored: {
            ...kr,
            validation: Br
          },
          info: Nr
        }
      }(rr, Lr), [yr] = Nr.errors;
      if (yr) {
        const rr = null === yr.file ? "" : `${yr.file}:${yr.line}: `,
          Lr = Nr.errors.length > 1 ? ` (${Nr.errors.length-1} more)` : "";
        return {
          info: Nr,
          problem: `The shader pack doesn't compile: ${rr}${yr.message}${Lr}`
        }
      }
      return Nr.runsInMode ? ((0, kr.setHarnessUrlShaderPack)(tr, Lr), {
        info: Nr,
        problem: null
      }) : {
        info: Nr,
        problem: `The shader pack runs nothing in ${Lr} mode`
      }
    }
  },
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
  },
  7930: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => kr,
      f: () => br
    });
    var pr = tr(7938),
      sr = tr(4186),
      Kr = tr(129);
    const Cr = 100;
    async function br(rr, Lr) {
      var tr;
      let pr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null !== (tr = navigator.gpu) && void 0 !== tr ? tr : null;
      const Cr = rr.LO(Lr, (0, sr.shaderPackTextures)());
      if (Cr.errors.length > 0) return Sr(rr, Cr.errors, Cr.offInStrict);
      const br = await async function(rr) {
        if (!rr) return null;
        try {
          const Lr = await (0, Kr.F)(rr);
          return Lr ? await Lr.requestDevice() : null
        } catch (Lr) {
          return console.error("Couldn't get a WebGPU device to validate the shader pack.", Lr), null
        }
      }(pr);
      if (!br) return null;
      let kr = !1;
      br.lost.then((() => {
        kr = !0
      }));
      try {
        const Lr = await Promise.all(Cr.validationModules.map((Lr => async function(rr, Lr, tr) {
          Lr.pushErrorScope("validation");
          const pr = Lr.createShaderModule({
              code: tr.code
            }),
            sr = Lr.popErrorScope(),
            {
              messages: Kr
            } = await pr.getCompilationInfo(),
            Cr = Kr.filter((rr => "error" === rr.type)).map((Lr => rr.mapValidationMessage(tr, Lr))),
            br = await sr;
          br && 0 === Cr.length && Cr.push({
            file: null,
            line: 0,
            message: br.message,
            variants: [tr.key]
          });
          return Cr
        }(rr, br, Lr))));
        return kr ? null : Sr(rr, rr.sA(Lr.flat()), Cr.offInStrict)
      } catch (Rr) {
        return console.error("Couldn't validate the shader pack on WebGPU.", Rr), null
      } finally {
        br.destroy()
      }
    }
    async function kr(rr, Lr) {
      var tr;
      if (!(0, pr.shaderPackNeedsCheck)(rr, Lr) || (0, pr.isOtherApiVersion)(rr)) return rr;
      const sr = await br(Lr, (0, pr.storedShaderPackFiles)(rr));
      if (!sr) return rr;
      const Kr = !1 === (null === (tr = rr.validation) || void 0 === tr ? void 0 : tr.ok) && !rr.validation.fromRecheck,
        Cr = {
          ...rr,
          validation: Kr ? sr : {
            ...sr,
            fromRecheck: !0
          }
        };
      return await (0, pr.replaceShaderPack)(rr, Cr, Lr) || console.warn("Didn't save the shader pack's validation result: the stored pack changed or couldn't be written"), Cr
    }

    function Sr(rr, Lr, tr) {
      return {
        headerVersion: (0, pr.pageShaderPackValidationVersion)(rr),
        ok: 0 === Lr.length,
        errors: Lr.slice(0, Cr),
        moreErrors: Math.max(0, Lr.length - Cr),
        offInStrict: tr
      }
    }
  },
  7848: (rr, Lr, tr) => {
    tr.d(Lr, {
      C: () => Cr,
      F: () => pr,
      J: () => yr,
      K: () => Rr,
      O: () => xr,
      R: () => Nr,
      V: () => Sr,
      c: () => Br,
      e: () => er,
      i: () => ar,
      k: () => qr,
      m: () => wr,
      o: () => gr,
      q: () => kr,
      u: () => sr,
      v: () => jr,
      y: () => Kr,
      z: () => br
    });
    const pr = ["forest", "desert", "water", "night", "cave"];
    const sr = {
        full: {
          width: 3840,
          height: 2160
        },
        large: {
          width: 1920,
          height: 1080
        },
        thumb: {
          width: 640,
          height: 360
        }
      },
      Kr = ["popular", "updated", "newest"],
      Cr = 3,
      br = 32,
      kr = 300;

    function Sr(rr, Lr) {
      return rr.slice(0, Lr).replace(/[\uD800-\uDBFF]$/, "")
    }
    const Rr = 64,
      Nr = 512,
      yr = 18e5;

    function qr(rr) {
      const Lr = rr,
        tr = null === Lr || void 0 === Lr ? void 0 : Lr.files;
      return "number" === typeof(null === Lr || void 0 === Lr ? void 0 : Lr.apiVersion) && "string" === typeof Lr.name && (null === Lr.author || "string" === typeof Lr.author) && (void 0 === Lr.keepCircleShadows || "boolean" === typeof Lr.keepCircleShadows) && "object" === typeof tr && null !== tr && Object.values(tr).every((rr => "string" === typeof rr))
    }
    const Br = "Bloxdhub",
      ar = "https://bloxdhub.com/shaders";

    function er(rr) {
      return `https://bloxdhub.com/workshop/${encodeURIComponent(rr)}`
    }
    const Zr = "Screenshot generation failed.",
      vr = "Its screenshots couldn't be generated:";

    function wr(rr) {
      var Lr;
      return rr === Zr || null !== (Lr = null === rr || void 0 === rr ? void 0 : rr.startsWith(vr)) && void 0 !== Lr && Lr
    }

    function xr(rr, Lr) {
      return `shaderPacks/${rr}/${Lr}.json`
    }

    function jr(rr, Lr, tr, pr) {
      return null === Lr.renderId ? gr(rr, Lr.baselineVersion, tr, pr) : `${rr}/${function(rr,Lr,tr,pr){return`shaderPacks/${rr}/${Lr}/${tr}-${pr}.webp`}(Lr.packId,Lr.renderId,tr,pr)}`
    }

    function gr(rr, Lr, tr, pr) {
      return `${rr}/${function(rr,Lr,tr){return`shaderPacks/baseline/${rr}/${Lr}-${tr}.webp`}(Lr,tr,pr)}`
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);