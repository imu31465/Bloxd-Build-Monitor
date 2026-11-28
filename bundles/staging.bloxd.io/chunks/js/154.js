export const id = 154;
export const ids = [154, 159, 160];
export const modules = {
  42331: (tt, jt, bt) => {
    bt.d(jt, {
      c: () => Vt,
      installListedShaderPack: () => Jt
    });
    var dt = bt(7528),
      qt = bt(5970),
      Kt = bt(1215),
      Wt = bt(7575),
      Dt = bt(5966),
      Qt = bt(7620),
      Ct = bt(7614);
    async function Jt(tt) {
      const jt = await (0, Wt.loadPageShaderPackCompiler)();
      if (null === jt) return {
        kind: "failed",
        reason: "compiler"
      };
      const bt = await Vt(tt, jt);
      return "failed" === bt.kind ? bt : await (0, Qt.saveShaderPack)(bt.stored, jt) ? ((0, Qt.markShaderPackChangePending)(), bt) : {
        kind: "failed",
        reason: "save"
      }
    }
    async function Vt(tt, jt) {
      const bt = await async function(tt) {
        let {
          packId: jt,
          sourceHash: bt
        } = tt;
        try {
          const tt = await fetch(`${Kt.clientSideServerUrls.s3Url}/${(0,dt.P)(jt,bt)}`, {
            headers: {
              Accept: "application/json"
            }
          });
          if (!tt.ok) return console.error(`Failed to download shader pack ${jt} (${tt.status})`), null;
          const qt = await tt.json();
          return "object" !== typeof qt || null === qt ? (console.error(`Shader pack ${jt}'s source isn't an object`), null) : qt
        } catch (qt) {
          return console.error(`Failed to download shader pack ${jt}`, qt), null
        }
      }(tt);
      if (null === bt) return {
        kind: "failed",
        reason: "download"
      };
      if (!(0, Dt.i)(bt.apiVersion)) return {
        kind: "failed",
        reason: "apiVersion"
      };
      const Wt = (0, qt.u)(bt.files);
      if ("string" === typeof Wt) return console.error(`A listed shader pack breaks the pack rules: ${Wt}`), {
        kind: "failed",
        reason: "invalid"
      };
      const Jt = await (0, Ct.h)(jt, Wt);
      if (!1 === (null === Jt || void 0 === Jt ? void 0 : Jt.ok)) return {
        kind: "failed",
        reason: "errors"
      };
      const Vt = {
        manifest: {
          apiVersion: bt.apiVersion,
          name: tt.name,
          author: tt.ownerName,
          description: tt.description || null,
          keepCircleShadows: !0 === bt.keepCircleShadows
        },
        files: Wt
      };
      return {
        kind: "loaded",
        stored: (0, Qt.toStoredShaderPack)(Vt, Jt, {
          packId: tt.packId,
          sourceHash: tt.sourceHash
        })
      }
    }
  },
  45272: (tt, jt, bt) => {
    bt.d(jt, {
      followListingUpdates: () => pt
    });
    var dt = bt(193),
      qt = bt(16),
      Kt = bt(1590),
      Wt = bt(1145),
      Dt = bt(7575),
      Qt = bt(5966),
      Ct = bt(42331),
      Jt = bt(7620);
    const Vt = ["apiVersion", "invalid", "errors"];
    async function pt(tt, jt) {
      const bt = await Wt.userContextManager.getCurrentUserContext(),
        pt = await Kt.c.getShaderPackVersions(bt, [jt.packId]),
        It = function(tt, jt, bt) {
          var dt;
          if (void 0 === bt || "unlisted" === bt.status) return {
            kind: "none"
          };
          if ("banned" === bt.status) return {
            kind: "remove"
          };
          if (!(0, Qt.i)(bt.apiVersion)) return {
            kind: "none"
          };
          const {
            sourceHash: qt,
            name: Kt,
            ownerName: Wt,
            description: Dt
          } = bt;
          return qt !== jt.sourceHash && qt !== jt.rejectedSourceHash ? {
            kind: "update",
            sourceHash: qt,
            name: Kt,
            ownerName: Wt,
            description: Dt
          } : Kt !== tt.manifest.name || Wt !== tt.manifest.author || (Dt || null) !== (null !== (dt = tt.manifest.description) && void 0 !== dt ? dt : null) ? {
            kind: "rename",
            name: Kt,
            ownerName: Wt,
            description: Dt
          } : {
            kind: "none"
          }
        }(tt, jt, (0, dt.d)(pt, jt.packId));
      if ("update" === It.kind && "landingPage" !== qt.e.get("gameState")) return !1;
      const Tt = "update" === It.kind || "rename" === It.kind,
        nt = Tt ? await (0, Dt.loadPageShaderPackCompiler)() : null;
      if (Tt && null === nt) return console.warn(`Didn't follow shader pack ${jt.packId}'s listing: the shader pack compiler couldn't load`), !0;
      const ot = await async function(tt, jt, bt, dt) {
        switch (bt.kind) {
          case "none":
            return;
          case "remove":
            return null;
          case "rename":
            return {
              ...tt, manifest: {
                ...tt.manifest,
                name: bt.name,
                author: bt.ownerName,
                description: bt.description || null
              }
            };
          case "update": {
            if (null === dt) return;
            const {
              sourceHash: qt,
              name: Kt,
              ownerName: Wt,
              description: Dt
            } = bt, Qt = await (0, Ct.c)({
              packId: jt.packId,
              sourceHash: qt,
              name: Kt,
              ownerName: Wt,
              description: Dt
            }, dt);
            if ("loaded" === Qt.kind && null !== Qt.stored.validation) return Qt.stored;
            const Jt = "failed" === Qt.kind ? Qt.reason : "no WebGPU device could check it";
            return console.warn(`Didn't update shader pack ${jt.packId}: ${Jt}`), "failed" === Qt.kind && Vt.includes(Qt.reason) ? {
              ...tt,
              listing: {
                ...jt,
                rejectedSourceHash: qt
              }
            } : void 0
          }
        }
      }(tt, jt, It, nt);
      return void 0 === ot || (await (0, Jt.replaceShaderPack)(tt, ot, nt) ? (null !== ot && ot.files === tt.files || (0, Jt.markShaderPackChangePending)(), !0) : (console.warn("Didn't apply the shader pack listing's update: the stored pack changed or couldn't be written"), !0))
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
  7588: (tt, jt, bt) => {
    bt.r(jt), bt.d(jt, {
      loadShaderPackTextures: () => Wt,
      shaderPackTextures: () => Dt
    });
    var dt = bt(5970);
    let qt = null,
      Kt = null;

    function Wt() {
      return Kt ??= Promise.all([bt.e(85), bt.e(126)]).then((() => bt(42323))).then((tt => {
        let {
          FORMER_BLOCK_IMAGE_NAMES: jt,
          textureNameToIndex: bt,
          textureAnimationData: Kt
        } = tt;
        return qt ??= (0, dt.i)(bt, Kt, jt), qt
      })), Kt
    }

    function Dt() {
      if (null === qt) throw new Error("Shader pack textures read before loadShaderPackTextures");
      return qt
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