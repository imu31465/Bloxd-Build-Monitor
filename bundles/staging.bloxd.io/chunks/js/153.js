export const id = 153;
export const ids = [153];
export const modules = {
  42899: (tt, jt, bt) => {
    bt.r(jt), bt.d(jt, {
      ShaderPackCategory: () => st
    });
    var dt = bt(44),
      qt = bt(1616),
      Kt = bt(1545),
      Wt = bt(1600),
      Dt = bt(1204),
      Qt = bt(75),
      Ct = bt(16),
      Jt = bt(1745),
      Vt = bt(7575),
      pt = bt(319),
      It = bt(7620),
      Tt = bt(7614),
      nt = bt(7629),
      ot = bt(7522),
      rt = bt(5922),
      it = bt(5959),
      Rt = bt(7573),
      zt = bt(4714);

    function lt(tt, jt) {
      const bt = (0, It.storedPackOutcome)(tt, jt);
      return "none" !== bt.kind || "noCompiler" === bt.reason
    }
    var Bt = bt(1116),
      Yt = bt.n(Bt),
      Nt = bt(5966),
      vt = bt(1434),
      Ot = bt(7565),
      St = bt(1317);
    const Mt = {
      ready: "shaderPack:statusReady",
      readyAfterReload: "shaderPack:statusReadyAfterReload",
      noWebGpu: "shaderPack:statusNoWebGpu",
      offNoWebGpu: "shaderPack:statusOffNoWebGpu",
      failed: "shaderPack:statusFailed",
      failedRecheck: "shaderPack:statusFailedRecheck",
      wrongApiVersion: "shaderPack:statusWrongApiVersion",
      checking: "shaderPack:statusChecking",
      unchecked: "shaderPack:statusUnchecked",
      noCompiler: "shaderPack:statusNoCompiler"
    };

    function Ht(tt, jt) {
      return "failedRecheck" === tt && jt.listing ? "shaderPack:statusFailedRecheckListed" : Mt[tt]
    }

    function ct(tt) {
      let {
        stored: jt,
        checking: bt,
        webGpuUsable: dt,
        changePending: qt,
        compiler: Kt,
        t: Wt
      } = tt;
      const Dt = function(tt, jt, bt, dt, qt) {
          const Kt = (0, It.storedPackOutcome)(tt, qt);
          return "none" === Kt.kind ? "noCompiler" === Kt.reason ? jt ? "checking" : "noCompiler" : "otherApiVersion" === Kt.reason ? "wrongApiVersion" : "failed" : (0, zt.e)() ? "harnessBuild" : "blocked" === Kt.kind ? (0, It.shaderPackNeedsCheck)(tt, qt) ? jt ? "checking" : !1 === bt ? "noWebGpu" : "unchecked" : "failedRecheck" : !1 === bt ? "offNoWebGpu" : dt ? "readyAfterReload" : "ready"
        }(jt, bt, dt, qt, Kt),
        Qt = "failed" === Dt || "failedRecheck" === Dt,
        Ct = Qt || "wrongApiVersion" === Dt || "noCompiler" === Dt,
        Jt = "ready" === Dt || "readyAfterReload" === Dt ? jt.validation.offInStrict : [];
      return (0, St.jsxs)(St.Fragment, {
        children: [(0, St.jsxs)("div", {
          className: Yt()("ShaderPackStatus", {
            Ready: "ready" === Dt,
            Failed: Ct
          }),
          children: ["ready" === Dt && (0, St.jsx)(vt.d, {
            name: "circle-check"
          }), Ct && (0, St.jsx)(vt.d, {
            name: "triangle-exclamation"
          }), "harnessBuild" === Dt ? (0, zt.c)() : Wt(Ht(Dt, jt), {
            packVersion: String(jt.manifest.apiVersion),
            version: String(Nt.c)
          })]
        }), Qt && (0, St.jsx)(Ot.c, {
          diagnostics: jt.validation.errors,
          more: jt.validation.moreErrors,
          t: Wt
        }), Jt.length > 0 && (0, St.jsxs)(St.Fragment, {
          children: [(0, St.jsxs)("div", {
            className: "ShaderPackStatus OffInStrict",
            children: [(0, St.jsx)(vt.d, {
              name: "triangle-exclamation"
            }), Wt("shaderPack:offInStrict")]
          }), (0, St.jsx)(Ot.c, {
            diagnostics: Jt,
            t: Wt
          })]
        })]
      })
    }

    function st(tt) {
      let {
        setApplySettingsCallback: jt
      } = tt;
      const {
        t: bt
      } = (0, Dt.J)(), [qt, Wt] = (0, dt.useState)(null), [Ct, Jt] = (0, dt.useState)(null), [zt, Bt] = (0, dt.useState)(null), [Yt] = (0, dt.useState)(pt.o), [Nt, vt] = (0, dt.useState)(!0), [Ot, Mt] = (0, dt.useState)(!1), {
        loading: Ht,
        error: st,
        setError: et,
        onFiles: Ut
      } = (0, Rt.c)((async tt => {
        const jt = await (0, Vt.loadPageShaderPackCompiler)();
        if (!jt) return void et(bt("shaderPack:compilerUnavailable"));
        Jt(jt);
        const dt = (0, It.toStoredShaderPack)(tt, await (0, Tt.h)(jt, tt.files));
        await (0, It.saveShaderPack)(dt, jt) ? (Wt(dt), Gt(qt, dt, jt)) : et(bt("shaderPack:saveFailed"))
      }));

      function Gt(tt, bt, dt) {
        (function(tt, jt, bt, dt) {
          return bt || lt(tt, dt) || lt(jt, dt)
        })(tt, bt, (0, It.isShaderPackChangePending)(), dt) && ((0, It.markShaderPackChangePending)(), jt((() => rt.m)))
      }
      return (0, dt.useEffect)((() => {
        let tt = !1;
        return async function() {
          const jt = (0, Qt.hasUsableWebGpuAdapter)(),
            bt = await (0, nt.h)();
          if (tt) return;
          Wt(bt), Mt(!0), vt(!1);
          const dt = null !== bt ? (0, Vt.loadPageShaderPackCompiler)() : null,
            qt = await jt;
          if (tt) return;
          Bt(qt);
          const Kt = await dt;
          if (!tt && (Jt(Kt), null !== bt && qt && null !== Kt && (0, It.shaderPackNeedsCheck)(bt, Kt))) {
            const jt = await (0, Tt.e)(bt, Kt);
            tt || Wt((tt => tt === bt ? jt : tt))
          }
        }().catch((jt => {
          console.error("Failed to load the stored shader pack", jt), tt || et(bt("shaderPack:unexpectedError"))
        })).finally((() => {
          tt || (vt(!1), Mt(!1))
        })), () => {
          tt = !0
        }
      }), []), (0, St.jsxs)("div", {
        className: "ShaderPackCategory SettingsMenuRightInner",
        children: [(0, St.jsx)("div", {
          className: "ShaderPackIntro",
          children: bt("shaderPack:intro")
        }), (0, St.jsx)(mt, {
          to: ot.Q,
          className: "ShaderPackBrowseLink",
          children: (0, St.jsx)(Kt.q, {
            className: "ShaderPackBrowseButton",
            children: bt("shaderPackListing:browse")
          })
        }), !1 === zt && (0, St.jsx)("div", {
          className: "SettingsBoxWarning",
          children: bt(Yt ? "shaderPack:needsWebGpuDisabledUntilRestart" : "shaderPack:needsWebGpu")
        }), null !== st && (0, St.jsxs)("div", {
          className: "ShaderPackCategoryError",
          children: [bt("general:error"), ": ", st]
        }), qt && (0, St.jsxs)("div", {
          className: "SettingBox ShaderPackSummary",
          children: [(0, St.jsxs)("div", {
            className: "ShaderPackSummaryHeader",
            children: [(0, St.jsxs)("div", {
              children: [(0, St.jsx)("div", {
                className: "ShaderPackName",
                children: qt.manifest.name
              }), qt.manifest.author && (0, St.jsx)("div", {
                className: "ShaderPackAuthor",
                children: (0, it.j)(bt, "shaderPack:byAuthor", {
                  author: qt.manifest.author
                })
              }), qt.manifest.description && (0, St.jsx)("div", {
                className: "ShaderPackDescription",
                children: qt.manifest.description
              }), qt.listing && (0, St.jsx)("div", {
                className: "ShaderPackAuthor",
                children: (0, St.jsx)(mt, {
                  to: (0, ot.U)(qt.listing.packId),
                  className: "ShaderPackListingLink",
                  children: bt("shaderPackListing:openPackPage")
                })
              })]
            }), (0, St.jsx)(Kt.I, {
              disabled: Nt || Ht,
              onClick: async function() {
                vt(!0), et(null), await (0, It.removeShaderPack)(), Wt(null), vt(!1), Gt(qt, null, Ct)
              },
              children: bt("shaderPack:removePack")
            })]
          }), (0, St.jsx)(ct, {
            stored: qt,
            checking: Ot,
            webGpuUsable: zt,
            changePending: (0, It.isShaderPackChangePending)(),
            compiler: Ct,
            t: bt
          })]
        }), (0, St.jsx)(Rt.b, {
          busy: Nt || Ht || Ot,
          disabled: Nt || Ht || Ot || !0 !== zt,
          onFiles: Ut
        })]
      })
    }

    function mt(tt) {
      let {
        to: jt,
        className: bt,
        children: dt
      } = tt;
      const {
        gameState: Kt
      } = (0, Ct.m)(["gameState"]), {
        pathname: Dt,
        search: Qt
      } = (0, qt.r)(), Vt = "landingPage" !== Kt && "studio" !== Kt;
      return (0, St.jsx)(Wt.LinkPreserveSearch, {
        to: jt,
        className: bt,
        target: Vt ? "_blank" : void 0,
        onClick: () => {
          Vt || ((0, ot.H)(`${Dt}${Qt}`), (0, Jt.i)())
        },
        children: dt
      })
    }
  },
  7522: (tt, jt, bt) => {
    bt.d(jt, {
      B: () => rt,
      E: () => St,
      H: () => Jt,
      J: () => Ht,
      K: () => nt,
      L: () => ht,
      N: () => Gt,
      Q: () => Wt,
      R: () => xt,
      U: () => Qt,
      X: () => Dt,
      Y: () => et,
      ab: () => Ut,
      db: () => Rt,
      e: () => it,
      f: () => vt,
      fb: () => Mt,
      g: () => ot,
      j: () => pt,
      n: () => Vt,
      o: () => ct,
      r: () => It,
      v: () => st,
      w: () => Zt,
      z: () => Tt
    });
    var dt = bt(7528),
      qt = bt(142),
      Kt = bt(5303);
    const Wt = "/shader-packs",
      Dt = `${Wt}/publish`;

    function Qt(tt) {
      return `${Wt}/${encodeURIComponent(tt)}`
    }
    let Ct = null;

    function Jt(tt) {
      Ct = tt
    }

    function Vt() {
      return Ct
    }

    function pt() {
      Ct = null
    }

    function It(tt) {
      return tt.playerHasRank("developer") || tt.playerHasRank("admin")
    }
    const Tt = ["terrain", "water", "models", "sunShadows", "strict"],
      nt = {
        terrain: "shaderPackListing:filterTerrain",
        water: "shaderPackListing:filterWater",
        models: "shaderPackListing:filterModels",
        sunShadows: "shaderPackListing:filterShadows",
        strict: "shaderPackListing:filterAllGames"
      };

    function ot(tt, jt) {
      return tt.withFeatures.includes(jt) ? "with" : tt.withoutFeatures.includes(jt) ? "without" : null
    }

    function rt(tt) {
      return null === tt ? "with" : "with" === tt ? "without" : null
    }

    function it(tt) {
      return "with" === tt ? "only" : null === tt ? "include" : void 0
    }

    function Rt(tt, jt) {
      const bt = ot(tt, jt),
        dt = tt => tt.filter((tt => tt !== jt));
      return {
        withFeatures: null === bt ? [...tt.withFeatures, jt] : dt(tt.withFeatures),
        withoutFeatures: "with" === bt ? [...tt.withoutFeatures, jt] : dt(tt.withoutFeatures)
      }
    }
    const zt = "section",
      lt = "sort",
      Bt = "filters",
      Yt = "q",
      Nt = "banned",
      vt = "popular",
      Ot = "strict";

    function St(tt) {
      var jt, bt, qt;
      const Wt = tt.get(zt),
        Dt = (null !== (jt = tt.get(Bt)) && void 0 !== jt ? jt : Ot).split(","),
        Qt = tt.get(Nt);
      return {
        section: "favourites" === Wt || "mine" === Wt ? Wt : "explore",
        sort: null !== (bt = dt.z.find((jt => jt === tt.get(lt)))) && void 0 !== bt ? bt : vt,
        withFeatures: Tt.filter((tt => Dt.includes(tt) && !Dt.includes(`-${tt}`))),
        withoutFeatures: Tt.filter((tt => Dt.includes(`-${tt}`))),
        searchQuery: (null === (qt = tt.get(Yt)) || void 0 === qt ? void 0 : qt.slice(0, dt.M)) || null,
        pageNumber: (0, Kt.c)(tt.get(Kt.b)),
        banned: "only" === Qt ? "with" : "include" === Qt ? null : "without"
      }
    }

    function Mt(tt, jt) {
      var bt;
      const dt = mt(jt);
      (0, Kt.g)(tt, zt, "explore" === jt.section ? null : jt.section), (0, Kt.g)(tt, lt, jt.sort === vt ? null : jt.sort), (0, Kt.g)(tt, Bt, dt === Ot ? null : dt), (0, Kt.g)(tt, Yt, jt.searchQuery), (0, Kt.g)(tt, Nt, null !== (bt = it(jt.banned)) && void 0 !== bt ? bt : null), (0, Kt.i)(tt, jt.pageNumber)
    }

    function Ht(tt) {
      const jt = new URLSearchParams;
      return Mt(jt, {
        section: "explore",
        sort: vt,
        withFeatures: "strict" === tt ? [tt] : [tt, "strict"],
        withoutFeatures: [],
        searchQuery: null,
        pageNumber: 1,
        banned: "without"
      }), `${Wt}?${jt.toString()}`
    }

    function ct(tt) {
      return mt(tt) === Ot
    }

    function st(tt) {
      return null !== tt.searchQuery || "with" === tt.banned || mt(tt) !== Ot
    }

    function mt(tt) {
      return Tt.flatMap((jt => {
        const bt = ot(tt, jt);
        return "with" === bt ? [jt] : "without" === bt ? [`-${jt}`] : []
      })).join(",")
    }
    const et = {
        popular: "shaderPackListing:sortPopular",
        updated: "shaderPackListing:sortUpdated",
        newest: "shaderPackListing:sortNewest"
      },
      Ut = {
        forest: "shaderPackListing:viewForest",
        desert: "shaderPackListing:viewDesert",
        water: "shaderPackListing:viewWater",
        night: "shaderPackListing:viewNight",
        cave: "shaderPackListing:viewCave"
      };

    function Gt(tt) {
      return Math.round(100 * Math.max(0, 1 - 1 / tt))
    }

    function xt(tt, jt, bt, qt) {
      const Kt = [];
      tt.isBanned && Kt.push({
        tone: "warning",
        text: qt("shaderPackListing:ownerBanned"),
        detail: null
      });
      const {
        pending: Wt
      } = tt;
      if (null === tt.brokenError || Wt && !Wt.error || Kt.push({
          tone: "warning",
          text: qt("shaderPackListing:ownerBroken"),
          detail: tt.brokenError
        }), null !== Wt && void 0 !== Wt && Wt.error) Kt.push({
        tone: "warning",
        text: qt(jt ? "shaderPackListing:ownerUpdateFailed" : "shaderPackListing:ownerFirstFailed"),
        detail: (0, dt.p)(Wt.error) ? null : Wt.error
      });
      else if (Wt) {
        const tt = null === Wt.renderNotBefore ? 0 : Wt.renderNotBefore - bt,
          dt = String(Math.ceil(tt / 6e4)),
          Dt = qt(jt ? tt > 0 ? "shaderPackListing:ownerUpdateWaiting" : "shaderPackListing:ownerUpdateSoon" : tt > 0 ? "shaderPackListing:ownerFirstWaiting" : "shaderPackListing:ownerFirstSoon", {
            minutes: dt
          });
        Kt.push({
          tone: "info",
          text: Dt,
          detail: null
        })
      }
      return tt.listed || Kt.push({
        tone: "info",
        text: qt("shaderPackListing:ownerUnlisted"),
        detail: null
      }), Kt
    }

    function ht(tt) {
      return Math.max(1, Math.round(tt / 1024))
    }

    function Zt(tt, jt, bt) {
      return tt instanceof qt.e && tt.errorMessageForUser ? tt.errorMessageForUser : jt(bt)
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