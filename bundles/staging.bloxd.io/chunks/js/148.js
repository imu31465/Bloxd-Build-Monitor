export const id = 148;
export const ids = [148];
export const modules = {
  43663: (xx, Hx, Ox) => {
    Ox.r(Hx), Ox.d(Hx, {
      ShaderPackCategory: () => mx
    });
    var rx = Ox(64),
      Kx = Ox(1857),
      hx = Ox(1778),
      cx = Ox(1844),
      Jx = Ox(1360),
      tx = Ox(99),
      Sx = Ox(17),
      Dx = Ox(1975),
      ox = Ox(7933),
      ix = Ox(381),
      Xx = Ox(7978),
      Ix = Ox(7971),
      jx = Ox(7981),
      Nx = Ox(7880),
      Ax = Ox(6192),
      fx = Ox(6236),
      Tx = Ox(7925),
      ax = Ox(5007);

    function Px(xx, Hx) {
      const Ox = (0, Xx.storedPackOutcome)(xx, Hx);
      return "none" !== Ox.kind || "noCompiler" === Ox.reason
    }
    var zx = Ox(1271),
      Wx = Ox.n(zx),
      Yx = Ox(6239),
      Fx = Ox(1641),
      ux = Ox(7917),
      dx = Ox(1484);
    const Gx = {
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

    function bx(xx, Hx) {
      return "failedRecheck" === xx && Hx.listing ? "shaderPack:statusFailedRecheckListed" : Gx[xx]
    }

    function Mx(xx) {
      let {
        stored: Hx,
        checking: Ox,
        webGpuUsable: rx,
        changePending: Kx,
        compiler: hx,
        t: cx
      } = xx;
      const Jx = function(xx, Hx, Ox, rx, Kx) {
          const hx = (0, Xx.storedPackOutcome)(xx, Kx);
          return "none" === hx.kind ? "noCompiler" === hx.reason ? Hx ? "checking" : "noCompiler" : "otherApiVersion" === hx.reason ? "wrongApiVersion" : "failed" : (0, ax.c)() ? "harnessBuild" : "blocked" === hx.kind ? (0, Xx.shaderPackNeedsCheck)(xx, Kx) ? Hx ? "checking" : !1 === Ox ? "noWebGpu" : "unchecked" : "failedRecheck" : !1 === Ox ? "offNoWebGpu" : rx ? "readyAfterReload" : "ready"
        }(Hx, Ox, rx, Kx, hx),
        tx = "failed" === Jx || "failedRecheck" === Jx,
        Sx = tx || "wrongApiVersion" === Jx || "noCompiler" === Jx,
        Dx = "ready" === Jx || "readyAfterReload" === Jx ? Hx.validation.offInStrict : [];
      return (0, dx.jsxs)(dx.Fragment, {
        children: [(0, dx.jsxs)("div", {
          className: Wx()("ShaderPackStatus", {
            Ready: "ready" === Jx,
            Failed: Sx
          }),
          children: ["ready" === Jx && (0, dx.jsx)(Fx.e, {
            name: "circle-check"
          }), Sx && (0, dx.jsx)(Fx.e, {
            name: "triangle-exclamation"
          }), "harnessBuild" === Jx ? (0, ax.b)() : cx(bx(Jx, Hx), {
            packVersion: String(Hx.manifest.apiVersion),
            version: String(Yx.e)
          })]
        }), tx && (0, dx.jsx)(ux.c, {
          diagnostics: Hx.validation.errors,
          more: Hx.validation.moreErrors,
          t: cx
        }), Dx.length > 0 && (0, dx.jsxs)(dx.Fragment, {
          children: [(0, dx.jsxs)("div", {
            className: "ShaderPackStatus OffInStrict",
            children: [(0, dx.jsx)(Fx.e, {
              name: "triangle-exclamation"
            }), cx("shaderPack:offInStrict")]
          }), (0, dx.jsx)(ux.c, {
            diagnostics: Dx,
            t: cx
          })]
        })]
      })
    }
    var Qx = Ox(840);

    function mx(xx) {
      let {
        setApplySettingsCallback: Hx
      } = xx;
      const {
        t: Ox
      } = (0, Jx.D)(), [Kx, cx] = (0, rx.useState)(null), [Sx, Dx] = (0, rx.useState)(null), [ax, zx] = (0, rx.useState)(null), [Wx] = (0, rx.useState)(ix.m), [Yx, Fx] = (0, rx.useState)(!0), [ux, Gx] = (0, rx.useState)(!1), [bx, mx] = (0, rx.useState)(Qx.j), {
        loading: nx,
        error: lx,
        setError: ex,
        onFiles: px
      } = (0, Tx.f)((async xx => {
        const Hx = await (0, ox.loadPageShaderPackCompiler)();
        if (!Hx) return void ex(Ox("shaderPack:compilerUnavailable"));
        Dx(Hx);
        const rx = (0, Xx.toStoredShaderPack)(xx, await (0, Ix.d)(Hx, xx.files));
        await (0, Xx.saveShaderPack)(rx, Hx) ? (cx(rx), mx(!1), Ex(Kx, rx, Hx)) : ex(Ox("shaderPack:saveFailed"))
      }));

      function Ex(xx, Ox, rx) {
        (function(xx, Hx, Ox, rx) {
          return Ox || Px(xx, rx) || Px(Hx, rx)
        })(xx, Ox, (0, Xx.isShaderPackChangePending)(), rx) && ((0, Xx.markShaderPackChangePending)(), Hx((() => Ax.n)))
      }
      return (0, rx.useEffect)((() => {
        let xx = !1;
        return async function() {
          const Hx = (0, tx.hasUsableWebGpuAdapter)(),
            Ox = await (0, jx.e)();
          if (xx) return;
          cx(Ox), Gx(!0), Fx(!1);
          const rx = null !== Ox ? (0, ox.loadPageShaderPackCompiler)() : null,
            Kx = await Hx;
          if (xx) return;
          zx(Kx);
          const hx = await rx;
          if (!xx && (Dx(hx), null !== Ox && Kx && null !== hx && (0, Xx.shaderPackNeedsCheck)(Ox, hx))) {
            const Hx = await (0, Ix.b)(Ox, hx);
            xx || cx((xx => xx === Ox ? Hx : xx))
          }
        }().catch((Hx => {
          console.error("Failed to load the stored shader pack", Hx), xx || ex(Ox("shaderPack:unexpectedError"))
        })).finally((() => {
          xx || (Fx(!1), Gx(!1))
        })), () => {
          xx = !0
        }
      }), []), (0, dx.jsxs)("div", {
        className: "ShaderPackCategory SettingsMenuRightInner",
        children: [(0, dx.jsx)("div", {
          className: "ShaderPackIntro",
          children: Ox("shaderPack:intro")
        }), (0, dx.jsx)(sx, {
          to: Nx.V,
          className: "ShaderPackBrowseLink",
          children: (0, dx.jsx)(hx.l, {
            className: "ShaderPackBrowseButton",
            children: Ox("shaderPackListing:browse")
          })
        }), !1 === ax && (0, dx.jsx)("div", {
          className: "SettingsBoxWarning",
          children: Ox(Wx ? "shaderPack:needsWebGpuDisabledUntilRestart" : "shaderPack:needsWebGpu")
        }), null !== lx && (0, dx.jsxs)("div", {
          className: "ShaderPackCategoryError",
          children: [Ox("general:error"), ": ", lx]
        }), Kx && (0, dx.jsxs)("div", {
          className: "SettingBox ShaderPackSummary",
          children: [(0, dx.jsxs)("div", {
            className: "ShaderPackSummaryHeader",
            children: [(0, dx.jsxs)("div", {
              children: [(0, dx.jsx)("div", {
                className: "ShaderPackName",
                children: Kx.manifest.name
              }), Kx.manifest.author && (0, dx.jsx)("div", {
                className: "ShaderPackAuthor",
                children: (0, fx.g)(Ox, "shaderPack:byAuthor", {
                  author: Kx.manifest.author
                })
              }), Kx.manifest.description && (0, dx.jsx)("div", {
                className: "ShaderPackDescription",
                children: Kx.manifest.description
              }), Kx.listing && (0, dx.jsx)("div", {
                className: "ShaderPackAuthor",
                children: (0, dx.jsx)(sx, {
                  to: (0, Nx.Z)(Kx.listing.packId),
                  className: "ShaderPackListingLink",
                  children: Ox("shaderPackListing:openPackPage")
                })
              })]
            }), (0, dx.jsx)(hx.O, {
              disabled: Yx || nx,
              onClick: async function() {
                Fx(!0), ex(null), await (0, Xx.removeShaderPack)(), cx(null), Fx(!1), bx || Ex(Kx, null, Sx)
              },
              children: Ox("shaderPack:removePack")
            })]
          }), bx ? (0, dx.jsxs)("div", {
            className: "ShaderPackPaused",
            children: [(0, dx.jsx)("div", {
              className: "ShaderPackStatus",
              children: Ox("shaderPack:pausedOnIos")
            }), (0, dx.jsx)(hx.l, {
              onClick: function() {
                (0, Qx.p)(), mx(!1), (0, Xx.markShaderPackChangePending)(), Hx((() => Ax.n))
              },
              children: Ox("shaderPack:turnBackOn")
            })]
          }) : (0, dx.jsx)(Mx, {
            stored: Kx,
            checking: ux,
            webGpuUsable: ax,
            changePending: (0, Xx.isShaderPackChangePending)() || (0, Qx.b)(),
            compiler: Sx,
            t: Ox
          })]
        }), (0, dx.jsx)(Tx.b, {
          busy: Yx || nx || ux,
          disabled: Yx || nx || ux || !0 !== ax,
          onFiles: px
        })]
      })
    }

    function sx(xx) {
      let {
        to: Hx,
        className: Ox,
        children: rx
      } = xx;
      const {
        gameState: hx
      } = (0, Sx.k)(["gameState"]), {
        pathname: Jx,
        search: tx
      } = (0, Kx.x)(), ox = "landingPage" !== hx && "studio" !== hx;
      return (0, dx.jsx)(cx.LinkPreserveSearch, {
        to: Hx,
        className: Ox,
        target: ox ? "_blank" : void 0,
        onClick: () => {
          ox || ((0, Nx.J)(`${Jx}${tx}`), (0, Dx.d)())
        },
        children: rx
      })
    }
  },
  7880: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      B: () => Ax,
      F: () => dx,
      J: () => Dx,
      N: () => bx,
      Q: () => jx,
      T: () => px,
      U: () => lx,
      V: () => cx,
      X: () => ex,
      Z: () => tx,
      ab: () => Jx,
      c: () => fx,
      d: () => Fx,
      db: () => sx,
      e: () => Nx,
      fb: () => nx,
      gb: () => Tx,
      i: () => ix,
      jb: () => Gx,
      m: () => ox,
      q: () => Mx,
      s: () => Xx,
      v: () => Qx,
      y: () => Ex,
      z: () => Ix
    });
    var rx = Ox(7884),
      Kx = Ox(170),
      hx = Ox(5656);
    const cx = "/shader-packs",
      Jx = `${cx}/publish`;

    function tx(xx) {
      return `${cx}/${encodeURIComponent(xx)}`
    }
    let Sx = null;

    function Dx(xx) {
      Sx = xx
    }

    function ox() {
      return Sx
    }

    function ix() {
      Sx = null
    }

    function Xx(xx) {
      return xx.playerHasRank("developer") || xx.playerHasRank("admin")
    }
    const Ix = ["terrain", "water", "models", "sunShadows", "strict"],
      jx = {
        terrain: "shaderPackListing:filterTerrain",
        water: "shaderPackListing:filterWater",
        models: "shaderPackListing:filterModels",
        sunShadows: "shaderPackListing:filterShadows",
        strict: "shaderPackListing:filterAllGames"
      };

    function Nx(xx, Hx) {
      return xx.withFeatures.includes(Hx) ? "with" : xx.withoutFeatures.includes(Hx) ? "without" : null
    }

    function Ax(xx) {
      return null === xx ? "with" : "with" === xx ? "without" : null
    }

    function fx(xx) {
      return "with" === xx ? "only" : null === xx ? "include" : void 0
    }

    function Tx(xx, Hx) {
      const Ox = Nx(xx, Hx),
        rx = xx => xx.filter((xx => xx !== Hx));
      return {
        withFeatures: null === Ox ? [...xx.withFeatures, Hx] : rx(xx.withFeatures),
        withoutFeatures: "with" === Ox ? [...xx.withoutFeatures, Hx] : rx(xx.withoutFeatures)
      }
    }
    const ax = "section",
      Px = "sort",
      zx = "filters",
      Wx = "q",
      Yx = "banned",
      Fx = "popular",
      ux = "strict";

    function dx(xx) {
      var Hx, Ox, Kx;
      const cx = xx.get(ax),
        Jx = (null !== (Hx = xx.get(zx)) && void 0 !== Hx ? Hx : ux).split(","),
        tx = xx.get(Yx);
      return {
        section: "favourites" === cx || "mine" === cx ? cx : "explore",
        sort: null !== (Ox = rx.x.find((Hx => Hx === xx.get(Px)))) && void 0 !== Ox ? Ox : Fx,
        withFeatures: Ix.filter((xx => Jx.includes(xx) && !Jx.includes(`-${xx}`))),
        withoutFeatures: Ix.filter((xx => Jx.includes(`-${xx}`))),
        searchQuery: (null === (Kx = xx.get(Wx)) || void 0 === Kx ? void 0 : Kx.slice(0, rx.H)) || null,
        pageNumber: (0, hx.h)(xx.get(hx.d)),
        banned: "only" === tx ? "with" : "include" === tx ? null : "without"
      }
    }

    function Gx(xx, Hx) {
      var Ox;
      const rx = mx(Hx);
      (0, hx.i)(xx, ax, "explore" === Hx.section ? null : Hx.section), (0, hx.i)(xx, Px, Hx.sort === Fx ? null : Hx.sort), (0, hx.i)(xx, zx, rx === ux ? null : rx), (0, hx.i)(xx, Wx, Hx.searchQuery), (0, hx.i)(xx, Yx, null !== (Ox = fx(Hx.banned)) && void 0 !== Ox ? Ox : null), (0, hx.k)(xx, Hx.pageNumber)
    }

    function bx(xx) {
      const Hx = new URLSearchParams;
      return Gx(Hx, {
        section: "explore",
        sort: Fx,
        withFeatures: "strict" === xx ? [xx] : [xx, "strict"],
        withoutFeatures: [],
        searchQuery: null,
        pageNumber: 1,
        banned: "without"
      }), `${cx}?${Hx.toString()}`
    }

    function Mx(xx) {
      return mx(xx) === ux
    }

    function Qx(xx) {
      return null !== xx.searchQuery || "with" === xx.banned || mx(xx) !== ux
    }

    function mx(xx) {
      return Ix.flatMap((Hx => {
        const Ox = Nx(xx, Hx);
        return "with" === Ox ? [Hx] : "without" === Ox ? [`-${Hx}`] : []
      })).join(",")
    }
    const sx = {
        popular: "shaderPackListing:sortPopular",
        updated: "shaderPackListing:sortUpdated",
        newest: "shaderPackListing:sortNewest"
      },
      nx = {
        forest: "shaderPackListing:viewForest",
        desert: "shaderPackListing:viewDesert",
        water: "shaderPackListing:viewWater",
        night: "shaderPackListing:viewNight",
        cave: "shaderPackListing:viewCave"
      };

    function lx(xx) {
      return Math.round(100 * Math.max(0, 1 - 1 / xx))
    }

    function ex(xx, Hx, Ox, Kx) {
      const hx = [];
      xx.isBanned && hx.push({
        tone: "warning",
        text: Kx("shaderPackListing:ownerBanned"),
        detail: null
      });
      const {
        pending: cx
      } = xx;
      if (null === xx.brokenError || cx && !cx.error || hx.push({
          tone: "warning",
          text: Kx("shaderPackListing:ownerBroken"),
          detail: xx.brokenError
        }), null !== cx && void 0 !== cx && cx.error) hx.push({
        tone: "warning",
        text: Kx(Hx ? "shaderPackListing:ownerUpdateFailed" : "shaderPackListing:ownerFirstFailed"),
        detail: (0, rx.k)(cx.error) ? null : cx.error
      });
      else if (cx) {
        const xx = null === cx.renderNotBefore ? 0 : cx.renderNotBefore - Ox,
          rx = String(Math.ceil(xx / 6e4)),
          Jx = Kx(Hx ? xx > 0 ? "shaderPackListing:ownerUpdateWaiting" : "shaderPackListing:ownerUpdateSoon" : xx > 0 ? "shaderPackListing:ownerFirstWaiting" : "shaderPackListing:ownerFirstSoon", {
            minutes: rx
          });
        hx.push({
          tone: "info",
          text: Jx,
          detail: null
        })
      }
      return xx.listed || hx.push({
        tone: "info",
        text: Kx("shaderPackListing:ownerUnlisted"),
        detail: null
      }), hx
    }

    function px(xx) {
      return Math.max(1, Math.round(xx / 1024))
    }

    function Ex(xx, Hx, Ox) {
      return xx instanceof Kx.c && xx.errorMessageForUser ? xx.errorMessageForUser : Hx(Ox)
    }
  },
  7884: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      A: () => cx,
      C: () => rx,
      E: () => ix,
      H: () => Dx,
      L: () => ax,
      O: () => ox,
      Q: () => Sx,
      e: () => Ix,
      f: () => Nx,
      i: () => jx,
      j: () => Xx,
      k: () => Tx,
      o: () => zx,
      p: () => tx,
      s: () => Kx,
      v: () => Px,
      x: () => hx,
      z: () => Jx
    });
    const rx = ["forest", "desert", "water", "night", "cave"];
    const Kx = {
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
      hx = ["popular", "updated", "newest"],
      cx = 3,
      Jx = 32,
      tx = 300;

    function Sx(xx, Hx) {
      return xx.slice(0, Hx).replace(/[\uD800-\uDBFF]$/, "")
    }
    const Dx = 64,
      ox = 512,
      ix = 18e5;

    function Xx(xx) {
      const Hx = xx,
        Ox = null === Hx || void 0 === Hx ? void 0 : Hx.files;
      return "number" === typeof(null === Hx || void 0 === Hx ? void 0 : Hx.apiVersion) && "string" === typeof Hx.name && (null === Hx.author || "string" === typeof Hx.author) && (void 0 === Hx.keepCircleShadows || "boolean" === typeof Hx.keepCircleShadows) && "object" === typeof Ox && null !== Ox && Object.values(Ox).every((xx => "string" === typeof xx))
    }
    const Ix = "Bloxdhub",
      jx = "https://bloxdhub.com/shaders";

    function Nx(xx) {
      return `https://bloxdhub.com/workshop/${encodeURIComponent(xx)}`
    }
    const Ax = "Screenshot generation failed.",
      fx = "Its screenshots couldn't be generated:";

    function Tx(xx) {
      var Hx;
      return xx === Ax || null !== (Hx = null === xx || void 0 === xx ? void 0 : xx.startsWith(fx)) && void 0 !== Hx && Hx
    }

    function ax(xx, Hx) {
      return `shaderPacks/${xx}/${Hx}.json`
    }

    function Px(xx, Hx, Ox, rx) {
      return null === Hx.renderId ? zx(xx, Hx.baselineVersion, Ox, rx) : `${xx}/${function(xx,Hx,Ox,rx){return`shaderPacks/${xx}/${Hx}/${Ox}-${rx}.webp`}(Hx.packId,Hx.renderId,Ox,rx)}`
    }

    function zx(xx, Hx, Ox, rx) {
      return `${xx}/${function(xx,Hx,Ox){return`shaderPacks/baseline/${xx}/${Hx}-${Ox}.webp`}(Hx,Ox,rx)}`
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);