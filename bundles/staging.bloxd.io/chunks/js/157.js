export const id = 157;
export const ids = [157, 163];
export const modules = {
  35730: (rr, Lr, tr) => {
    tr.r(Lr), tr.d(Lr, {
      SHADER_PACK_PRESETS: () => Kr,
      isShaderPackPreset: () => Cr,
      loadShaderPackPreset: () => br,
      toStoredPreset: () => kr,
      withCurrentPreset: () => Sr
    });
    var pr = tr(7892),
      sr = tr(7938);
    const Kr = ["low", "high", "ultra"];

    function Cr(rr) {
      return Kr.includes(rr)
    }
    async function br(rr) {
      const {
        PRESET_SOURCES: Lr
      } = await tr.e(227).then((() => tr(35738)));
      return (0, pr.g)(Lr[rr])
    }

    function kr(rr, Lr, tr) {
      return {
        ...(0, sr.toStoredShaderPack)(rr, Lr),
        preset: tr
      }
    }
    async function Sr(rr, Lr) {
      if (!Cr(rr.preset)) return rr;
      let tr;
      try {
        tr = kr(await br(rr.preset), null, rr.preset)
      } catch (pr) {
        return console.error(`Failed to load shader pack preset ${rr.preset}`, pr), rr
      }
      return function(rr, Lr) {
        const tr = Object.keys(rr.files);
        return JSON.stringify(rr.manifest) === JSON.stringify(Lr.manifest) && tr.length === Object.keys(Lr.files).length && tr.every((tr => Object.hasOwn(Lr.files, tr) && rr.files[tr] === Lr.files[tr]))
      }(rr, tr) ? rr : await (0, sr.replaceShaderPack)(rr, tr, Lr) ? tr : (console.warn("Didn't update the shader pack preset: the stored pack changed or couldn't be written"), rr)
    }
  },
  7892: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => Sr,
      g: () => Rr
    });
    var pr = tr(4168),
      sr = tr(4163),
      Kr = tr(4721);
    const Cr = 33554432,
      br = 1024,
      kr = 65536;
    async function Sr(rr) {
      const Lr = (0, Kr.s)(rr);
      if (Lr) {
        if (Lr.size > Cr) throw new Kr.b("shaderPack:loadZipTooBig", {
          megabytes: String(Cr / 1048576)
        });
        return async function(rr) {
          return Nr((0, Kr.i)(rr, br).map((Lr => ({
            path: Lr.path,
            read: tr => (0, Kr.o)(rr, Lr, tr)
          }))))
        }(new Uint8Array(await Lr.arrayBuffer()))
      }
      return Nr(rr.map((rr => ({
        path: (0, Kr.l)(rr),
        read: Lr => async function(rr, Lr) {
          return rr.size > Lr ? null : new Uint8Array(await rr.arrayBuffer())
        }(rr, Lr)
      }))))
    }
    async function Rr(rr) {
      return Nr(Object.keys(rr).map((Lr => {
        const tr = (new TextEncoder).encode(rr[Lr]);
        return {
          path: Lr,
          read: async rr => tr.byteLength > rr ? null : tr
        }
      })))
    }
    async function Nr(rr) {
      const Lr = function(rr) {
          const Lr = rr.length > 0 ? rr[0].path.indexOf("/") : -1;
          if (-1 === Lr) return rr;
          const tr = rr[0].path.slice(0, Lr + 1);
          if (!rr.every((rr => rr.path.startsWith(tr)))) return rr;
          return rr.map((rr => ({
            ...rr,
            path: rr.path.slice(tr.length)
          })))
        }(rr.filter((rr => !(0, Kr.f)(rr.path)))),
        tr = Lr.filter((rr => "pack.json" === rr.path.toLowerCase()));
      if (0 === tr.length) throw new Kr.b("shaderPack:loadNoManifest");
      if (tr.length > 1) throw new Kr.b("shaderPack:loadDuplicateManifest");
      const Cr = tr[0],
        br = await Cr.read(kr);
      if (null === br) throw new Kr.b("shaderPack:loadManifestTooBig", {
        kilobytes: String(kr / 1024)
      });
      const Sr = function(rr) {
          let Lr;
          try {
            Lr = JSON.parse(rr)
          } catch (Sr) {
            throw new Kr.b("shaderPack:loadManifestNotJson", {
              error: Sr.message
            }, {
              cause: Sr
            })
          }
          if ("object" !== typeof Lr || null === Lr || Array.isArray(Lr)) throw new Kr.b("shaderPack:loadManifestNotObject");
          const {
            apiVersion: tr,
            name: pr,
            author: Cr,
            description: br,
            keepCircleShadows: kr
          } = Lr;
          if (void 0 === tr) throw new Kr.b("shaderPack:loadNoApiVersion", {
            version: String(sr.e)
          });
          if (!(0, sr.k)(tr)) throw new Kr.b("shaderPack:loadWrongApiVersion", {
            packVersion: JSON.stringify(tr),
            version: String(sr.e)
          });
          if ("string" !== typeof pr || "" === pr.trim()) throw new Kr.b("shaderPack:loadNoName");
          if (void 0 !== Cr && null !== Cr && "string" !== typeof Cr) throw new Kr.b("shaderPack:loadAuthorNotString");
          if (void 0 !== br && null !== br && "string" !== typeof br) throw new Kr.b("shaderPack:loadDescriptionNotString");
          if (void 0 !== kr && "boolean" !== typeof kr) throw new Kr.b("shaderPack:loadKeepCircleShadowsNotBoolean");
          return {
            apiVersion: tr,
            name: pr,
            author: "string" === typeof Cr ? Cr : null,
            description: "string" === typeof br && "" !== br.trim() ? br : null,
            keepCircleShadows: !0 === kr
          }
        }(yr(br, Cr.path)),
        Rr = Lr.filter((rr => rr.path.toLowerCase().endsWith(".wgsl"))).sort(((rr, Lr) => (0, pr.k)(rr.path, Lr.path)));
      if (0 === Rr.length) throw new Kr.b("shaderPack:loadNoWgsl");
      if (Rr.length > pr.b) throw new Kr.b("shaderPack:loadTooManyWgsl", {
        count: String(pr.b)
      });
      const Nr = Rr.find(((rr, Lr) => Lr > 0 && rr.path === Rr[Lr - 1].path));
      if (Nr) throw new Kr.b("shaderPack:loadDuplicatePath", {
        path: Nr.path
      });
      const qr = [];
      let Br = pr.f;
      for (const sr of Rr) {
        const rr = await sr.read(Br);
        if (null === rr) throw new Kr.b("shaderPack:loadSourceTooBig", {
          kilobytes: String(pr.f / 1024)
        });
        Br -= rr.byteLength, qr.push({
          path: sr.path,
          source: yr(rr, sr.path)
        })
      }
      return {
        manifest: Sr,
        files: qr
      }
    }

    function yr(rr, Lr) {
      try {
        return new TextDecoder("utf-8", {
          fatal: !0
        }).decode(rr)
      } catch (tr) {
        throw new Kr.b("shaderPack:loadNotUtf8", {
          path: Lr
        }, {
          cause: tr
        })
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
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);