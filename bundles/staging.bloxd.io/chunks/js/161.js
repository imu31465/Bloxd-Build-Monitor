export const id = 161;
export const ids = [161, 162, 167];
export const modules = {
  9023: (tt, pt, ht) => {
    ht.r(pt), ht.d(pt, {
      SHADER_PACK_PRESETS: () => Ut,
      isShaderPackPreset: () => Gt,
      loadShaderPackPreset: () => et,
      toStoredPreset: () => kt,
      turnOffFailedPreset: () => Tt,
      withCurrentPreset: () => mt
    });
    var Lt = ht(8985),
      Rt = ht(9026),
      At = ht(5215),
      bt = ht(1042);
    const Ut = ["low", "high", "ultra"];

    function Gt(tt) {
      return Ut.includes(tt)
    }
    async function et(tt) {
      const {
        PRESET_SOURCES: pt
      } = await ht.e(242).then((() => ht(37170)));
      return (0, Lt.i)(pt[tt])
    }

    function kt(tt, pt, ht) {
      return {
        ...(0, Rt.toStoredShaderPack)(tt, pt),
        preset: ht
      }
    }
    async function mt(tt, pt) {
      var ht;
      if (!Gt(tt.preset)) return tt;
      let Lt;
      try {
        Lt = kt(await et(tt.preset), null, tt.preset)
      } catch (mt) {
        return console.error(`Failed to load shader pack preset ${tt.preset}`, mt), tt
      }
      const At = null === (ht = tt.validation) || void 0 === ht ? void 0 : ht.failedInGame,
        Ut = void 0 !== At && (!0 === At || At.clientBuild !== (0, bt.h)());
      return Ot(tt, Lt) && !Ut ? tt : await (0, Rt.replaceShaderPack)(tt, Lt, pt) ? Lt : (console.warn("Didn't update the shader pack preset: the stored pack changed or couldn't be written"), tt)
    }
    async function Tt(tt) {
      var pt;
      const ht = await (0, At.d)(!0);
      Gt(tt.preset) && (null === ht || void 0 === ht ? void 0 : ht.preset) === tt.preset && !0 === (null === (pt = ht.validation) || void 0 === pt ? void 0 : pt.ok) && Ot(ht, tt) && await (0, Rt.replaceShaderPack)(ht, {
        ...ht,
        validation: {
          ...ht.validation,
          ok: !1,
          failedInGame: {
            clientBuild: (0, bt.h)()
          }
        }
      }, null)
    }

    function Ot(tt, pt) {
      const ht = Object.keys(tt.files);
      return JSON.stringify(tt.manifest) === JSON.stringify(pt.manifest) && ht.length === Object.keys(pt.files).length && ht.every((ht => Object.hasOwn(pt.files, ht) && tt.files[ht] === pt.files[ht]))
    }
  },
  8985: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => et,
      i: () => kt
    });
    var Lt = ht(5210),
      Rt = ht(5203),
      At = ht(5549);
    const bt = 33554432,
      Ut = 1024,
      Gt = 65536;
    async function et(tt) {
      const pt = (0, At.t)(tt);
      if (pt) {
        if (pt.size > bt) throw new At.c("shaderPack:loadZipTooBig", {
          megabytes: String(bt / 1048576)
        });
        return async function(tt) {
          return mt((0, At.k)(tt, Ut).map((pt => ({
            path: pt.path,
            read: ht => (0, At.s)(tt, pt, ht)
          }))))
        }(new Uint8Array(await pt.arrayBuffer()))
      }
      return mt(tt.map((tt => ({
        path: (0, At.o)(tt),
        read: pt => async function(tt, pt) {
          return tt.size > pt ? null : new Uint8Array(await tt.arrayBuffer())
        }(tt, pt)
      }))))
    }
    async function kt(tt) {
      return mt(Object.keys(tt).map((pt => {
        const ht = (new TextEncoder).encode(tt[pt]);
        return {
          path: pt,
          read: async tt => ht.byteLength > tt ? null : ht
        }
      })))
    }
    async function mt(tt) {
      const pt = function(tt) {
          const pt = tt.length > 0 ? tt[0].path.indexOf("/") : -1;
          if (-1 === pt) return tt;
          const ht = tt[0].path.slice(0, pt + 1);
          if (!tt.every((tt => tt.path.startsWith(ht)))) return tt;
          return tt.map((tt => ({
            ...tt,
            path: tt.path.slice(ht.length)
          })))
        }(tt.filter((tt => !(0, At.g)(tt.path)))),
        ht = pt.filter((tt => "pack.json" === tt.path.toLowerCase()));
      if (0 === ht.length) throw new At.c("shaderPack:loadNoManifest");
      if (ht.length > 1) throw new At.c("shaderPack:loadDuplicateManifest");
      const bt = ht[0],
        Ut = await bt.read(Gt);
      if (null === Ut) throw new At.c("shaderPack:loadManifestTooBig", {
        kilobytes: String(Gt / 1024)
      });
      const et = function(tt) {
          let pt;
          try {
            pt = JSON.parse(tt)
          } catch (et) {
            throw new At.c("shaderPack:loadManifestNotJson", {
              error: et.message
            }, {
              cause: et
            })
          }
          if ("object" !== typeof pt || null === pt || Array.isArray(pt)) throw new At.c("shaderPack:loadManifestNotObject");
          const {
            apiVersion: ht,
            name: Lt,
            author: bt,
            description: Ut,
            keepCircleShadows: Gt
          } = pt;
          if (void 0 === ht) throw new At.c("shaderPack:loadNoApiVersion", {
            version: String(Rt.b)
          });
          if (!(0, Rt.h)(ht)) throw new At.c("shaderPack:loadWrongApiVersion", {
            packVersion: JSON.stringify(ht),
            version: String(Rt.b)
          });
          if ("string" !== typeof Lt || "" === Lt.trim()) throw new At.c("shaderPack:loadNoName");
          if (void 0 !== bt && null !== bt && "string" !== typeof bt) throw new At.c("shaderPack:loadAuthorNotString");
          if (void 0 !== Ut && null !== Ut && "string" !== typeof Ut) throw new At.c("shaderPack:loadDescriptionNotString");
          if (void 0 !== Gt && "boolean" !== typeof Gt) throw new At.c("shaderPack:loadKeepCircleShadowsNotBoolean");
          return {
            apiVersion: ht,
            name: Lt,
            author: "string" === typeof bt ? bt : null,
            description: "string" === typeof Ut && "" !== Ut.trim() ? Ut : null,
            keepCircleShadows: !0 === Gt
          }
        }(Tt(Ut, bt.path)),
        kt = pt.filter((tt => tt.path.toLowerCase().endsWith(".wgsl"))).sort(((tt, pt) => (0, Lt.p)(tt.path, pt.path)));
      if (0 === kt.length) throw new At.c("shaderPack:loadNoWgsl");
      if (kt.length > Lt.e) throw new At.c("shaderPack:loadTooManyWgsl", {
        count: String(Lt.e)
      });
      const mt = kt.find(((tt, pt) => pt > 0 && tt.path === kt[pt - 1].path));
      if (mt) throw new At.c("shaderPack:loadDuplicatePath", {
        path: mt.path
      });
      const Ot = [];
      let rt = Lt.h;
      for (const Rt of kt) {
        const tt = await Rt.read(rt);
        if (null === tt) throw new At.c("shaderPack:loadSourceTooBig", {
          kilobytes: String(Lt.h / 1024)
        });
        rt -= tt.byteLength, Ot.push({
          path: Rt.path,
          source: Tt(tt, Rt.path)
        })
      }
      return {
        manifest: et,
        files: Ot
      }
    }

    function Tt(tt, pt) {
      try {
        return new TextDecoder("utf-8", {
          fatal: !0
        }).decode(tt)
      } catch (ht) {
        throw new At.c("shaderPack:loadNotUtf8", {
          path: pt
        }, {
          cause: ht
        })
      }
    }
  },
  9026: (tt, pt, ht) => {
    ht.r(pt), ht.d(pt, {
      forgetOwnShaderPack: () => It,
      forgetShaderPackActiveHint: () => Wt,
      isOtherApiVersion: () => lt,
      isShaderPackActive: () => Ct,
      loadOwnShaderPack: () => ot,
      pageShaderPackValidationVersion: () => Xt,
      reconcileStoredShaderPackHint: () => dt,
      removeShaderPack: () => Mt,
      replaceShaderPack: () => Yt,
      restoreOwnShaderPack: () => qt,
      saveShaderPack: () => Kt,
      saveShaderPackIfNone: () => Qt,
      shaderPackNeedsCheck: () => st,
      storedPackOutcome: () => jt,
      storedShaderPackFiles: () => Ot,
      switchShaderPack: () => it,
      toStoredShaderPack: () => Tt
    });
    var Lt = ht(5210),
      Rt = ht(5203),
      At = ht(39),
      bt = ht(1104),
      Ut = ht(5224),
      Gt = ht(5215),
      et = ht(5227);
    const kt = "shaderPackOwn";
    let mt = null;

    function Tt(tt, pt, ht) {
      return {
        manifest: tt.manifest,
        files: (0, Lt.C)(tt.files),
        validation: pt,
        ...ht && {
          listing: ht
        }
      }
    }

    function Ot(tt) {
      return Object.keys(tt.files).map((pt => ({
        path: pt,
        source: tt.files[pt]
      })))
    }
    let rt = Promise.resolve();

    function ft(tt) {
      const pt = rt.then(tt);
      return rt = pt.catch((() => {})), pt
    }

    function Kt(tt, pt) {
      return ft((async () => {
        const ht = await Bt(tt, pt);
        return ht && void 0 === tt.preset && await At.f.removeItem(kt), ht
      }))
    }

    function it(tt, pt) {
      return ft((async () => {
        const ht = await (0, Gt.d)(!0);
        return !(null !== ht && void 0 === ht.preset && !await At.f.setItem(kt, ht)) && (null === tt ? (await Dt(), !0) : Bt(tt, pt))
      }))
    }

    function qt(tt) {
      return ft((async () => {
        var pt;
        const ht = null !== (pt = await At.f.getItem(kt)) && void 0 !== pt ? pt : null;
        return null !== ht && await Bt(ht, tt) ? (await At.f.removeItem(kt), ht) : null
      }))
    }
    async function ot() {
      var tt;
      return null !== (tt = await At.f.getItem(kt)) && void 0 !== tt ? tt : null
    }

    function It() {
      return ft((async () => {
        await At.f.removeItem(kt)
      }))
    }

    function Qt(tt, pt) {
      return ft((async () => null === await (0, Gt.d)(!0) && Bt(tt, pt)))
    }

    function Yt(tt, pt, ht) {
      return ft((async () => JSON.stringify(await (0, Gt.d)()) === JSON.stringify(tt) && (null === pt ? (await Dt(), !0) : Bt(pt, ht))))
    }
    async function Bt(tt, pt) {
      const ht = await At.f.setItem(Gt.b, tt);
      return ht && ut(tt, pt), ht
    }
    async function Dt() {
      await At.f.removeItem(Gt.b), At.g.removeItem(bt.e)
    }

    function Mt() {
      return ft(Dt)
    }

    function Ct(tt, pt) {
      return "active" === jt(tt, pt).kind
    }

    function jt(tt, pt) {
      var ht;
      if (null === tt) return {
        kind: "none",
        reason: "nothingStored"
      };
      if (lt(tt)) return {
        kind: "none",
        reason: "otherApiVersion"
      };
      if (!1 === (null === (ht = tt.validation) || void 0 === ht ? void 0 : ht.ok) && (tt.validation.failedInGame || !tt.validation.fromRecheck)) return {
        kind: "none",
        reason: "failedWhenLoaded"
      };
      if (null === pt) return {
        kind: "none",
        reason: "noCompiler"
      };
      const Lt = st(tt, pt);
      return !Lt && tt.validation.ok ? {
        kind: "active"
      } : void 0 !== tt.preset ? {
        kind: "none",
        reason: "presetOff"
      } : {
        kind: "blocked",
        messageKey: Lt ? "shaderPack:failedUnchecked" : "shaderPack:failedValidation"
      }
    }

    function lt(tt) {
      return !(0, Rt.h)(tt.manifest.apiVersion)
    }

    function Xt(tt) {
      return mt ??= tt.TE((0, et.shaderPackTextures)()), mt
    }

    function st(tt, pt) {
      var ht;
      return (null === (ht = tt.validation) || void 0 === ht ? void 0 : ht.headerVersion) !== Xt(pt)
    }

    function dt(tt) {
      return ft((async () => {
        ut(await (0, Gt.d)(!0), tt)
      }))
    }

    function Wt() {
      return ft((async () => {
        At.g.removeItem(bt.e)
      }))
    }

    function ut(tt, pt) {
      null !== tt && Ct(tt, pt) && !(0, Ut.shaderPackPresetTestStopsForcing)(tt) ? At.g.setItem(bt.e, !0) : At.g.removeItem(bt.e)
    }
  },
  9016: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => kt,
      g: () => Ot,
      h: () => mt
    });
    var Lt = ht(9023),
      Rt = ht(9026),
      At = ht(5227),
      bt = ht(5461),
      Ut = ht(766);
    const Gt = 100,
      et = ["Not implemented as constant expression", "invalid `switch` case selector value"];

    function kt(tt) {
      var pt;
      const ht = null !== (pt = tt.warnings) && void 0 !== pt ? pt : [],
        Lt = tt.errors.length > 0 && 0 === tt.moreErrors && tt.errors.every((tt => null !== tt.file && et.some((pt => tt.message.includes(pt))) && ht.some((pt => pt.file === tt.file && pt.line === tt.line))));
      return Lt ? {
        forWarnings: Lt,
        errors: ht,
        warnings: []
      } : {
        forWarnings: Lt,
        errors: tt.errors,
        warnings: ht
      }
    }

    function mt(tt, pt, ht) {
      let Lt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : rt();
      return Tt(tt, tt.cV(pt, (0, At.shaderPackTextures)()), ht, Lt)
    }
    async function Tt(tt, pt, ht, Lt) {
      if (pt.errors.length > 0) return ft(tt, pt.errors, pt);
      const Rt = await async function(tt) {
        try {
          return tt ? await (0, Ut.K)(tt) : null
        } catch (pt) {
          return console.error("Couldn't get a WebGPU adapter to validate the shader pack.", pt), null
        }
      }(Lt);
      if (!Rt) return null;
      if (ht && "blink" === (0, bt.c)()) return ft(tt, [], pt);
      const At = await async function(tt) {
        try {
          return await tt.requestDevice()
        } catch (pt) {
          return console.error("Couldn't get a WebGPU device to validate the shader pack.", pt), null
        }
      }(Rt);
      if (!At) return null;
      let Gt = !1;
      At.lost.then((() => {
        Gt = !0
      }));
      try {
        const ht = await Promise.all(pt.validationModules.map((pt => async function(tt, pt, ht) {
          pt.pushErrorScope("validation");
          const Lt = pt.createShaderModule({
              code: ht.code
            }),
            Rt = pt.popErrorScope(),
            {
              messages: At
            } = await Lt.getCompilationInfo(),
            bt = At.filter((tt => "error" === tt.type)).map((pt => tt.mapValidationMessage(ht, pt))),
            Ut = await Rt;
          Ut && 0 === bt.length && bt.push({
            file: null,
            line: 0,
            message: Ut.message,
            variants: [ht.key]
          });
          return bt
        }(tt, At, pt))));
        return Gt ? null : ft(tt, tt.Vbt(ht.flat()), pt)
      } catch (et) {
        return console.error("Couldn't validate the shader pack on WebGPU.", et), null
      } finally {
        At.destroy()
      }
    }
    async function Ot(tt, pt) {
      var ht, bt;
      let Ut = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => pt.cV((0, Rt.storedShaderPackFiles)(tt), (0, At.shaderPackTextures)());
      if (!(0, Rt.shaderPackNeedsCheck)(tt, pt) || (0, Rt.isOtherApiVersion)(tt) || null !== (ht = tt.validation) && void 0 !== ht && ht.failedInGame) return tt;
      const Gt = await Tt(pt, Ut(), (0, Lt.isShaderPackPreset)(tt.preset), rt());
      if (!Gt) return tt;
      const et = !1 === (null === (bt = tt.validation) || void 0 === bt ? void 0 : bt.ok) && !tt.validation.fromRecheck,
        kt = {
          ...tt,
          validation: et ? Gt : {
            ...Gt,
            fromRecheck: !0
          }
        };
      return await (0, Rt.replaceShaderPack)(tt, kt, pt) || console.warn("Didn't save the shader pack's validation result: the stored pack changed or couldn't be written"), kt
    }

    function rt() {
      var tt;
      return null !== (tt = navigator.gpu) && void 0 !== tt ? tt : null
    }

    function ft(tt, pt, ht) {
      return {
        headerVersion: (0, Rt.pageShaderPackValidationVersion)(tt),
        ok: 0 === pt.length,
        errors: pt.slice(0, Gt),
        moreErrors: Math.max(0, pt.length - Gt),
        offInStrict: ht.offInStrict,
        warnings: ht.warnings
      }
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);