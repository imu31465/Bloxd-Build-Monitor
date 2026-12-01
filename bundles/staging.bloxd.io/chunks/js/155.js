export const id = 155;
export const ids = [155, 163];
export const modules = {
  7884: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => Cr
    });
    var pr = tr(6299),
      sr = tr(1423);
    const Kr = {
      strict: "shaderPack:variantStrict",
      nonStrict: "shaderPack:variantNonStrict",
      terrain: "shaderPack:variantTerrain",
      liquid: "shaderPack:variantLiquid",
      model: "shaderPack:variantModel",
      sky: "shaderPack:variantSky"
    };

    function Cr(rr) {
      let {
        diagnostics: Lr,
        more: tr = 0,
        t: Cr
      } = rr;
      return (0, sr.jsxs)("ul", {
        className: "ShaderPackDiagnostics",
        children: [Lr.map(((rr, Lr) => {
          const tr = (0, pr.h)(rr),
            br = function(rr, Lr) {
              const tr = (0, pr.d)(null !== rr && void 0 !== rr ? rr : []);
              if (0 === tr.length) return null;
              return tr.map((rr => rr.map((rr => Lr(Kr[rr]))).join(", "))).join("; ")
            }(rr.variants, Cr);
          return (0, sr.jsxs)("li", {
            children: [tr && (0, sr.jsx)("span", {
              className: "ShaderPackDiagnosticLocation",
              children: tr
            }), rr.message, br && (0, sr.jsx)("span", {
              className: "ShaderPackDiagnosticVariants",
              children: Cr("shaderPack:onlyIn", {
                variants: br
              })
            })]
          }, Lr)
        })), tr > 0 && (0, sr.jsx)("li", {
          children: Cr("shaderPack:moreErrors", {
            count: String(tr)
          })
        })]
      })
    }
  },
  7888: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => ar,
      e: () => er
    });
    var pr = tr(72),
      sr = tr(1218),
      Kr = tr.n(sr),
      Cr = tr(6224),
      br = tr(1548),
      kr = tr(1554),
      Sr = tr(1317),
      Rr = tr(7892),
      Nr = tr(4721),
      yr = tr(6299),
      qr = tr(6305),
      Br = tr(1423);

    function ar(rr) {
      let {
        busy: Lr,
        disabled: tr,
        onFiles: pr
      } = rr;
      const {
        t: sr
      } = (0, Sr.z)(), {
        getRootProps: Rr,
        getInputProps: Nr,
        isDragActive: yr,
        open: ar
      } = (0, Cr.e)({
        onDrop: pr,
        noClick: !0,
        noKeyboard: !0,
        useFsAccessApi: !1,
        disabled: tr
      });
      return (0, Br.jsxs)("div", {
        ...Rr({
          className: Kr()("ShaderPackDropZone", {
            ActiveDrag: yr,
            Disabled: tr
          })
        }),
        children: [(0, Br.jsx)("input", {
          ...Nr({
            webkitdirectory: "true"
          })
        }), Lr && (0, Br.jsx)(br.e, {}), !Lr && (0, Br.jsxs)(Br.Fragment, {
          children: [(0, Br.jsx)("div", {
            className: "ShaderPackDropZoneIcon",
            children: (0, Br.jsx)(kr.d, {
              name: "up-from-bracket"
            })
          }), (0, Br.jsx)("div", {
            className: "ShaderPackDropZoneInstructions",
            children: sr((0, qr.e)() ? "shaderPack:dropHere" : "shaderPack:chooseZipInstructions")
          }), (0, Br.jsx)(qr.c, {
            disabled: tr,
            openFolderPicker: ar,
            onFiles: pr
          })]
        })]
      })
    }

    function er(rr) {
      const {
        t: Lr
      } = (0, Sr.z)(), [tr, sr] = (0, pr.useState)(!1), [Kr, Cr] = (0, pr.useState)(null), br = (0, pr.useRef)(!1);
      return {
        loading: tr,
        error: Kr,
        setError: Cr,
        onFiles: async function(tr) {
          if (!br.current) {
            br.current = !0, sr(!0), Cr(null);
            try {
              await rr(await (0, Rr.c)(tr))
            } catch (pr) {
              pr instanceof Nr.b ? Cr((0, yr.i)(Lr, pr.translationKey, pr.params)) : (console.error("Failed to load the shader pack", pr), Cr(Lr("shaderPack:unexpectedError")))
            } finally {
              br.current = !1, sr(!1)
            }
          }
        }
      }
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
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);