export const id = 163;
export const ids = [163];
export const modules = {
  54114: (tt, jt, bt) => {
    bt.r(jt), bt.d(jt, {
      compilePagePack: () => Ct,
      prefetchCompiler: () => Dt,
      reconcileHint: () => Qt
    });
    var dt = bt(7575),
      qt = bt(7620),
      Kt = bt(7588),
      Wt = bt(7614);

    function Dt() {
      (0, dt.loadPageShaderPackCompiler)()
    }
    async function Qt() {
      const tt = await (0, dt.loadPageShaderPackCompiler)();
      await (tt ? (0, qt.reconcileStoredShaderPackHint)(tt) : (0, qt.forgetShaderPackActiveHint)())
    }
    async function Ct(tt) {
      const jt = await (0, dt.loadPageShaderPackCompiler)();
      if (!jt) return {
        status: "none"
      };
      const bt = await (0, Wt.e)(tt, jt),
        Dt = (0, qt.storedPackOutcome)(bt, jt);
      if ("none" === Dt.kind) return {
        status: "none"
      };
      const Qt = jt.Hjt((0, qt.storedShaderPackFiles)(bt), (0, Kt.shaderPackTextures)());
      if ("blocked" === Dt.kind) return {
        status: "blocked",
        messageKey: Dt.messageKey,
        variants: 0 === Qt.errors.length ? Qt.variants : null
      };
      if (Qt.errors.length > 0) return console.error("Shader pack failed to compile after passing validation", Qt.errors), {
        status: "none"
      };
      const {
        name: Ct,
        keepCircleShadows: Jt
      } = bt.manifest;
      return {
        status: "active",
        pack: {
          name: Ct,
          variants: Qt.variants,
          keepCircleShadows: !0 === Jt
        }
      }
    }
  },
  7620: (tt, jt, bt) => {
    bt.r(jt), bt.d(jt, {
      forgetShaderPackActiveHint: () => Mt,
      isOtherApiVersion: () => Nt,
      isShaderPackActive: () => zt,
      isShaderPackChangePending: () => Yt,
      markShaderPackChangePending: () => Bt,
      pageShaderPackValidationVersion: () => vt,
      reconcileStoredShaderPackHint: () => St,
      removeShaderPack: () => Rt,
      replaceShaderPack: () => ot,
      saveShaderPack: () => nt,
      shaderPackNeedsCheck: () => Ot,
      storedPackOutcome: () => lt,
      storedShaderPackFiles: () => pt,
      toStoredShaderPack: () => Vt
    });
    var dt = bt(5970),
      qt = bt(5966),
      Kt = bt(27),
      Wt = bt(4710),
      Dt = bt(7629),
      Qt = bt(7588);
    const Ct = "shaderPackChangePending";
    let Jt = null;

    function Vt(tt, jt, bt) {
      return {
        manifest: tt.manifest,
        files: (0, dt.w)(tt.files),
        validation: jt,
        ...bt && {
          listing: bt
        }
      }
    }

    function pt(tt) {
      return Object.keys(tt.files).map((jt => ({
        path: jt,
        source: tt.files[jt]
      })))
    }
    let It = Promise.resolve();

    function Tt(tt) {
      const jt = It.then(tt);
      return It = jt.catch((() => {})), jt
    }

    function nt(tt, jt) {
      return Tt((() => rt(tt, jt)))
    }

    function ot(tt, jt, bt) {
      return Tt((async () => JSON.stringify(await (0, Dt.h)()) === JSON.stringify(tt) && (null === jt ? (await it(), !0) : rt(jt, bt))))
    }
    async function rt(tt, jt) {
      const bt = await Kt.e.setItem(Dt.e, tt);
      return bt && Ht(tt, jt), bt
    }
    async function it() {
      await Kt.e.removeItem(Dt.e), Kt.f.removeItem(Wt.c)
    }

    function Rt() {
      return Tt(it)
    }

    function zt(tt, jt) {
      return "active" === lt(tt, jt).kind
    }

    function lt(tt, jt) {
      var bt;
      return null === tt ? {
        kind: "none",
        reason: "nothingStored"
      } : Nt(tt) ? {
        kind: "none",
        reason: "otherApiVersion"
      } : !1 !== (null === (bt = tt.validation) || void 0 === bt ? void 0 : bt.ok) || tt.validation.fromRecheck ? null === jt ? {
        kind: "none",
        reason: "noCompiler"
      } : Ot(tt, jt) ? {
        kind: "blocked",
        messageKey: "shaderPack:failedUnchecked"
      } : tt.validation.ok ? {
        kind: "active"
      } : {
        kind: "blocked",
        messageKey: "shaderPack:failedValidation"
      } : {
        kind: "none",
        reason: "failedWhenLoaded"
      }
    }

    function Bt() {
      Kt.j.setItem(Ct, performance.timeOrigin)
    }

    function Yt() {
      return Kt.j.getItem(Ct) === performance.timeOrigin
    }

    function Nt(tt) {
      return !(0, qt.i)(tt.manifest.apiVersion)
    }

    function vt(tt) {
      return Jt ??= tt.vG((0, Qt.shaderPackTextures)()), Jt
    }

    function Ot(tt, jt) {
      var bt;
      return (null === (bt = tt.validation) || void 0 === bt ? void 0 : bt.headerVersion) !== vt(jt)
    }

    function St(tt) {
      return Tt((async () => {
        Ht(await (0, Dt.h)(!0), tt)
      }))
    }

    function Mt() {
      return Tt((async () => {
        Kt.f.removeItem(Wt.c)
      }))
    }

    function Ht(tt, jt) {
      zt(tt, jt) ? Kt.f.setItem(Wt.c, !0) : Kt.f.removeItem(Wt.c)
    }
  },
  7614: (tt, jt, bt) => {
    bt.d(jt, {
      e: () => Qt,
      h: () => Dt
    });
    var dt = bt(7620),
      qt = bt(7588),
      Kt = bt(100);
    const Wt = 100;
    async function Dt(tt, jt) {
      var bt;
      let dt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null !== (bt = navigator.gpu) && void 0 !== bt ? bt : null;
      const Wt = tt.Hjt(jt, (0, qt.shaderPackTextures)());
      if (Wt.errors.length > 0) return Ct(tt, Wt.errors, Wt.offInStrict);
      const Dt = await async function(tt) {
        if (!tt) return null;
        try {
          const jt = await (0, Kt.z)(tt);
          return jt ? await jt.requestDevice() : null
        } catch (jt) {
          return console.error("Couldn't get a WebGPU device to validate the shader pack.", jt), null
        }
      }(dt);
      if (!Dt) return null;
      let Qt = !1;
      Dt.lost.then((() => {
        Qt = !0
      }));
      try {
        const jt = await Promise.all(Wt.validationModules.map((jt => async function(tt, jt, bt) {
          jt.pushErrorScope("validation");
          const dt = jt.createShaderModule({
              code: bt.code
            }),
            qt = jt.popErrorScope(),
            {
              messages: Kt
            } = await dt.getCompilationInfo(),
            Wt = Kt.filter((tt => "error" === tt.type)).map((jt => tt.mapValidationMessage(bt, jt))),
            Dt = await qt;
          Dt && 0 === Wt.length && Wt.push({
            file: null,
            line: 0,
            message: Dt.message,
            variants: [bt.key]
          });
          return Wt
        }(tt, Dt, jt))));
        return Qt ? null : Ct(tt, tt.Hqt(jt.flat()), Wt.offInStrict)
      } catch (Jt) {
        return console.error("Couldn't validate the shader pack on WebGPU.", Jt), null
      } finally {
        Dt.destroy()
      }
    }
    async function Qt(tt, jt) {
      var bt;
      if (!(0, dt.shaderPackNeedsCheck)(tt, jt) || (0, dt.isOtherApiVersion)(tt)) return tt;
      const qt = await Dt(jt, (0, dt.storedShaderPackFiles)(tt));
      if (!qt) return tt;
      const Kt = !1 === (null === (bt = tt.validation) || void 0 === bt ? void 0 : bt.ok) && !tt.validation.fromRecheck,
        Wt = {
          ...tt,
          validation: Kt ? qt : {
            ...qt,
            fromRecheck: !0
          }
        };
      return await (0, dt.replaceShaderPack)(tt, Wt, jt) || console.warn("Didn't save the shader pack's validation result: the stored pack changed or couldn't be written"), Wt
    }

    function Ct(tt, jt, bt) {
      return {
        headerVersion: (0, dt.pageShaderPackValidationVersion)(tt),
        ok: 0 === jt.length,
        errors: jt.slice(0, Wt),
        moreErrors: Math.max(0, jt.length - Wt),
        offInStrict: bt
      }
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);