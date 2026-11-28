export const id = 155;
export const ids = [155];
export const modules = {
  54127: (tt, jt, bt) => {
    bt.d(jt, {
      startHarnessShaderPack: () => Vt
    });
    var dt = bt(7528),
      qt = bt(5970),
      Kt = bt(7605),
      Wt = bt(7575),
      Dt = bt(5966),
      Qt = bt(40710),
      Ct = bt(7588),
      Jt = bt(7614);
    async function Vt(tt, jt) {
      const {
        stored: bt,
        info: Vt
      } = await async function(tt, jt) {
        const bt = await async function(tt) {
          const jt = await fetch(tt);
          if (!jt.ok) throw new Error(`Couldn't fetch the shader pack at ${tt}: HTTP ${jt.status}`);
          const bt = await jt.json();
          if (!(0, dt.l)(bt)) throw new Error(`The shader pack at ${tt} isn't a shader pack listing source`);
          return bt
        }(tt);
        if (!(0, Dt.i)(bt.apiVersion)) throw new Error(`The pack is for shader pack API version ${bt.apiVersion}; this build runs version ${Dt.c}`);
        const Qt = {
            manifest: {
              apiVersion: bt.apiVersion,
              name: bt.name,
              author: bt.author,
              description: null,
              keepCircleShadows: !0 === bt.keepCircleShadows
            },
            files: bt.files,
            validation: null
          },
          Vt = {
            url: tt,
            name: bt.name,
            features: [],
            errors: [],
            runsInMode: !1
          },
          pt = (0, qt.u)(bt.files);
        if ("string" === typeof pt) return Vt.errors = [{
          file: null,
          line: 0,
          message: pt
        }], {
          stored: Qt,
          info: Vt
        };
        const It = await (0, Wt.loadPageShaderPackCompiler)();
        if (!It) throw new Error("The shader pack compiler couldn't load");
        const Tt = await (0, Jt.h)(It, pt);
        if (!Tt) throw new Error("No WebGPU device could validate the shader pack");
        if (Vt.errors = [...Tt.errors], Tt.ok) {
          const tt = It.Hjt(pt, (0, Ct.shaderPackTextures)());
          Vt.features = (0, qt.q)(tt), Vt.runsInMode = (0, Kt.m)(tt.variants, jt)
        }
        return {
          stored: {
            ...Qt,
            validation: Tt
          },
          info: Vt
        }
      }(tt, jt), [pt] = Vt.errors;
      if (pt) {
        const tt = null === pt.file ? "" : `${pt.file}:${pt.line}: `,
          jt = Vt.errors.length > 1 ? ` (${Vt.errors.length-1} more)` : "";
        return {
          info: Vt,
          problem: `The shader pack doesn't compile: ${tt}${pt.message}${jt}`
        }
      }
      return Vt.runsInMode ? ((0, Qt.setHarnessUrlShaderPack)(bt, jt), {
        info: Vt,
        problem: null
      }) : {
        info: Vt,
        problem: `The shader pack runs nothing in ${jt} mode`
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
  },
  7528: (tt, jt, bt) => {
    bt.d(jt, {
      A: () => Dt,
      E: () => Wt,
      G: () => dt,
      I: () => pt,
      M: () => Jt,
      P: () => zt,
      T: () => Vt,
      U: () => Ct,
      c: () => Tt,
      f: () => ot,
      h: () => nt,
      l: () => It,
      p: () => Rt,
      s: () => Bt,
      w: () => Qt,
      x: () => qt,
      y: () => lt,
      z: () => Kt
    });
    const dt = ["forest", "desert", "water", "night", "cave"];
    const qt = {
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
      Kt = ["popular", "updated", "newest"],
      Wt = 3,
      Dt = 32,
      Qt = 300;

    function Ct(tt, jt) {
      return tt.slice(0, jt).replace(/[\uD800-\uDBFF]$/, "")
    }
    const Jt = 64,
      Vt = 512,
      pt = 18e5;

    function It(tt) {
      const jt = tt,
        bt = null === jt || void 0 === jt ? void 0 : jt.files;
      return "number" === typeof(null === jt || void 0 === jt ? void 0 : jt.apiVersion) && "string" === typeof jt.name && (null === jt.author || "string" === typeof jt.author) && (void 0 === jt.keepCircleShadows || "boolean" === typeof jt.keepCircleShadows) && "object" === typeof bt && null !== bt && Object.values(bt).every((tt => "string" === typeof tt))
    }
    const Tt = "Bloxdhub",
      nt = "https://bloxdhub.com/shaders";

    function ot(tt) {
      return `https://bloxdhub.com/workshop/${encodeURIComponent(tt)}`
    }
    const rt = "Screenshot generation failed.",
      it = "Its screenshots couldn't be generated:";

    function Rt(tt) {
      var jt;
      return tt === rt || null !== (jt = null === tt || void 0 === tt ? void 0 : tt.startsWith(it)) && void 0 !== jt && jt
    }

    function zt(tt, jt) {
      return `shaderPacks/${tt}/${jt}.json`
    }

    function lt(tt, jt, bt, dt) {
      return null === jt.renderId ? Bt(tt, jt.baselineVersion, bt, dt) : `${tt}/${function(tt,jt,bt,dt){return`shaderPacks/${tt}/${jt}/${bt}-${dt}.webp`}(jt.packId,jt.renderId,bt,dt)}`
    }

    function Bt(tt, jt, bt, dt) {
      return `${tt}/${function(tt,jt,bt){return`shaderPacks/baseline/${tt}/${jt}-${bt}.webp`}(jt,bt,dt)}`
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);