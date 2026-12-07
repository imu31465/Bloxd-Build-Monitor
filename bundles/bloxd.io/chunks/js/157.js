export const id = 157;
export const ids = [157];
export const modules = {
  45137: (xx, px, gx) => {
    gx.r(px), gx.d(px, {
      ShaderPackCategory: () => Zp
    });
    var Zx = gx(74),
      Px = gx(1770),
      Ux = gx(1429),
      bx = gx(110),
      Fx = gx(8695),
      fx = gx(1018),
      zx = gx(4882),
      kx = gx(8724),
      sx = gx(8715),
      ax = gx(4902),
      wx = gx(8720),
      Nx = gx(4909),
      lx = gx(8642),
      Ix = gx(7045),
      cx = gx(4507),
      vx = gx(7083),
      dx = gx(4877);
    const Yx = ["none", ...wx.SHADER_PACK_PRESETS, "custom"];

    function qx(xx) {
      return null === xx ? "none" : (0, wx.isShaderPackPreset)(xx.preset) ? xx.preset : "custom"
    }

    function hx(xx, px) {
      return xx ? "checking" : !1 === px ? "noWebGpu" : "unchecked"
    }

    function nx(xx, px) {
      const gx = (0, kx.storedPackOutcome)(xx, px);
      return "none" !== gx.kind || "noCompiler" === gx.reason || "presetOff" === gx.reason && null !== xx && null !== px && (0, kx.shaderPackNeedsCheck)(xx, px)
    }
    var ox = gx(1526);
    const Lx = {
      none: {
        title: "shaderPack:choiceNone",
        subtitle: "shaderPack:noneSubtitle"
      },
      low: {
        title: "shaderPack:choiceLow",
        subtitle: "shaderPack:lowSubtitle"
      },
      high: {
        title: "shaderPack:choiceHigh",
        subtitle: "shaderPack:highSubtitle"
      },
      ultra: {
        title: "shaderPack:choiceUltra",
        subtitle: "shaderPack:ultraSubtitle"
      },
      custom: {
        title: "shaderPack:choiceCustom",
        subtitle: "shaderPack:customSubtitle"
      }
    };

    function Tx(xx) {
      let {
        value: px,
        onChange: gx,
        busy: Zx,
        presetsDisabled: Px,
        onlyNone: Ux,
        ownPackName: bx,
        t: Fx
      } = xx;
      const fx = Yx.map((xx => {
        const px = Lx[xx];
        return {
          value: xx,
          label: (0, ox.jsxs)(ox.Fragment, {
            children: [(0, ox.jsx)("span", {
              className: "ShaderPackChoiceTitle",
              children: Fx(px.title)
            }), (0, ox.jsx)("span", {
              className: "ShaderPackChoiceSubtitle",
              children: "custom" === xx && null !== bx ? (0, vx.k)(Fx, "shaderPack:customSubtitlePack", {
                name: bx
              }) : Fx(px.subtitle)
            })]
          }),
          disabled: Zx || Ux && "none" !== xx || (0, wx.isShaderPackPreset)(xx) && Px
        }
      }));
      return (0, ox.jsx)(cx.e, {
        className: "ShaderPackChoices",
        options: fx,
        value: px,
        onChange: gx,
        ariaLabel: Fx("settingsMenu:shaderPack")
      })
    }
    var Cx = gx(8682),
      Hx = gx(1855),
      Bx = gx(1844),
      ex = gx(24),
      Xx = gx(2406),
      yx = gx(1980),
      Dx = gx(127),
      Jx = gx(37095);

    function Qx() {
      const {
        gameState: xx
      } = (0, ex.p)(["gameState"]);
      return "landingPage" === xx || "studio" === xx ? "inPlace" : bx.featureFlags.isOwnTopLevelSite ? "newTab" : "leaveGame"
    }

    function Kx() {
      const {
        pathname: xx,
        search: px
      } = (0, Hx.t)();
      return function() {
        let gx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : `${xx}${px}`;
        (0, lx.K)(gx), (0, yx.g)()
      }
    }

    function Wx(xx) {
      const px = Kx(),
        gx = (0, Bx.useNavigatePreserveSearch)(),
        Px = (0, Zx.useRef)(!1);
      return Zx => {
        if ("newTab" !== xx) return "inPlace" === xx ? (px(), void gx(Zx)) : void(Px.current || (Px.current = !0, async function() {
          const xx = "shaderPackListing:leaveGameToBrowse";
          return Xx.gameBridge.latest("connectedGame").replay ? (0, Jx.b)(xx) : (0, Jx.d)(xx)
        }().then((xx => {
          xx && (px("/"), gx(Zx))
        })).finally((() => {
          Px.current = !1
        }))));
        window.open(Dx.currentUrl.mergeSearchParamsInto(Zx), "_blank", "noopener")
      }
    }

    function tx(xx) {
      let {
        to: px,
        className: gx,
        children: Zx
      } = xx;
      const Px = Qx(),
        Ux = Kx(),
        bx = Wx(Px);
      return "leaveGame" === Px ? (0, ox.jsx)("a", {
        className: gx,
        role: "link",
        tabIndex: 0,
        "data-pad-focusable": !0,
        onClick: () => {
          bx(px)
        },
        onKeyDown: xx => {
          "Enter" === xx.key && xx.target === xx.currentTarget && (xx.preventDefault(), bx(px))
        },
        children: Zx
      }) : (0, ox.jsx)(Bx.LinkPreserveSearch, {
        to: px,
        className: gx,
        target: "newTab" === Px ? "_blank" : void 0,
        onClick: () => {
          "inPlace" === Px && Ux()
        },
        children: Zx
      })
    }
    var Ox = gx(1352),
      Vx = gx.n(Ox),
      Mx = gx(4890),
      Gx = gx(1693),
      Sx = gx(8673);
    const ux = {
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
      },
      ix = {
        failed: "shaderPack:statusFailedPreset",
        failedRecheck: "shaderPack:statusFailedRecheckPreset",
        unchecked: "shaderPack:statusUncheckedPreset",
        noWebGpu: "shaderPack:statusOffNoWebGpu"
      };

    function rx(xx, px, gx) {
      const Zx = void 0 !== px.preset ? ix[xx] : void 0;
      return void 0 !== Zx ? Zx : "failed" === xx && gx ? "shaderPack:notThisBrowser" : "failedRecheck" === xx && px.listing ? "shaderPack:statusFailedRecheckListed" : ux[xx]
    }

    function mx(xx) {
      var px, gx;
      let {
        stored: Zx,
        checking: Px,
        webGpuUsable: Ux,
        changePending: bx,
        compiler: Fx,
        t: fx
      } = xx;
      const zx = function(xx, px, gx, Zx, Px) {
          const Ux = (0, kx.storedPackOutcome)(xx, Px);
          return "none" === Ux.kind ? "noCompiler" === Ux.reason ? px ? "checking" : "noCompiler" : "presetOff" === Ux.reason ? (0, kx.shaderPackNeedsCheck)(xx, Px) ? hx(px, gx) : "failedRecheck" : "otherApiVersion" === Ux.reason ? "wrongApiVersion" : "failed" : (0, dx.h)() ? "harnessBuild" : "blocked" === Ux.kind ? (0, kx.shaderPackNeedsCheck)(xx, Px) ? hx(px, gx) : "failedRecheck" : !1 === gx ? "offNoWebGpu" : Zx ? "readyAfterReload" : "ready"
        }(Zx, Px, Ux, bx, Fx),
        ax = "failed" === zx || "failedRecheck" === zx,
        wx = ax || "wrongApiVersion" === zx || "noCompiler" === zx,
        Nx = "ready" === zx || "readyAfterReload" === zx,
        lx = Nx ? Zx.validation.offInStrict : [],
        Ix = ax ? (0, sx.e)(Zx.validation) : null,
        cx = null !== (px = null === Ix || void 0 === Ix ? void 0 : Ix.warnings) && void 0 !== px ? px : Nx && null !== (gx = Zx.validation.warnings) && void 0 !== gx ? gx : [];
      return (0, ox.jsxs)(ox.Fragment, {
        children: [(0, ox.jsxs)("div", {
          className: Vx()("ShaderPackStatus", {
            Ready: "ready" === zx,
            Failed: wx
          }),
          children: ["ready" === zx && (0, ox.jsx)(Gx.b, {
            name: "circle-check"
          }), wx && (0, ox.jsx)(Gx.b, {
            name: "triangle-exclamation"
          }), "harnessBuild" === zx ? (0, dx.e)() : fx(rx(zx, Zx, !0 === (null === Ix || void 0 === Ix ? void 0 : Ix.forWarnings)), {
            packVersion: String(Zx.manifest.apiVersion),
            version: String(Mx.e)
          })]
        }), Ix && (0, ox.jsx)(Sx.b, {
          diagnostics: Ix.errors,
          more: Zx.validation.moreErrors,
          t: fx
        }), (0, ox.jsx)(Sx.c, {
          className: "ShaderPackStatus OffInStrict",
          label: "shaderPack:offInStrict",
          diagnostics: lx,
          t: fx
        }), (0, ox.jsx)(Sx.c, {
          className: "ShaderPackStatus NotEveryBrowser",
          label: "shaderPack:notEveryBrowser",
          diagnostics: cx,
          t: fx
        })]
      })
    }
    var Ex = gx(1812),
      jx = gx(1176);

    function Rx(xx) {
      let {
        pack: px,
        keptAside: gx,
        removeDisabled: Zx,
        fW: Ux,
        paused: bx,
        t: Fx,
        ...fx
      } = xx;
      const {
        name: zx,
        author: kx,
        description: sx
      } = px.manifest;
      return (0, ox.jsxs)("div", {
        className: Vx()("SettingBox ShaderPackSummary", {
          KeptAside: gx
        }),
        children: [(0, ox.jsxs)("div", {
          className: "ShaderPackSummaryHeader",
          children: [(0, ox.jsxs)("div", {
            children: [(0, ox.jsx)("div", {
              className: "ShaderPackName",
              children: zx
            }), kx && (0, ox.jsx)("div", {
              className: "ShaderPackAuthor",
              children: (0, vx.k)(Fx, "shaderPack:byAuthor", {
                author: kx
              })
            }), sx && (0, ox.jsx)("div", {
              className: "ShaderPackDescription",
              children: sx
            }), px.listing && (0, ox.jsx)("div", {
              className: "ShaderPackAuthor",
              children: (0, ox.jsx)(tx, {
                to: (0, lx.bb)(px.listing.packId),
                className: "ShaderPackListingLink",
                children: Fx("shaderPackListing:openPackPage")
              })
            })]
          }), (0, ox.jsx)(Px.M, {
            disabled: Zx,
            onClick: Ux,
            children: Fx("shaderPack:removePack")
          })]
        }), !gx && !bx && (0, ox.jsx)(mx, {
          stored: px,
          t: Fx,
          ...fx
        })]
      })
    }
    var Ax = gx(36871),
      xp = gx(1046);
    const pp = {
      none: "settings.shader_pack_preset.none",
      low: "settings.shader_pack_preset.low",
      high: "settings.shader_pack_preset.high",
      ultra: "settings.shader_pack_preset.ultra",
      custom: "settings.shader_pack_preset.custom"
    };

    function gp(xx) {
      return null !== xx && void 0 === xx.preset ? xx : null
    }

    function Zp(xx) {
      var px;
      let {
        setApplySettingsCallback: gx
      } = xx;
      const {
        t: cx
      } = (0, Ux.D)(), vx = Wx(Qx()), [dx, Yx] = (0, Zx.useState)(null), [hx, Lx] = (0, Zx.useState)(null), [Hx, Bx] = (0, Zx.useState)(null), [ex, Xx] = (0, Zx.useState)(null), [yx] = (0, Zx.useState)(fx.i), [Dx, Jx] = (0, Zx.useState)(!1), [Kx, Ox] = (0, Zx.useState)(!0), [Vx, Mx] = (0, Zx.useState)(!1), Gx = (0, jx.e)(), [Sx, ux] = (0, Zx.useState)(null), {
        loading: ix,
        error: rx,
        setError: Zp,
        onFiles: Pp
      } = (0, Cx.d)((async xx => {
        const px = await (0, Fx.loadPageShaderPackCompiler)();
        if (!px) return void Zp(cx("shaderPack:compilerUnavailable"));
        Bx(px);
        const gx = (0, kx.toStoredShaderPack)(xx, await (0, sx.g)(px, xx.files, !1));
        (0, Nx.noteShaderPackChosen)(), await (0, kx.saveShaderPack)(gx, px) ? (Lx(null), Yx(gx), Up(dx, gx, px)) : Zp(cx("shaderPack:saveFailed"))
      }));

      function Up(xx, px, Zx) {
        (function(xx, px, gx, Zx) {
          return gx || nx(xx, Zx) || nx(px, Zx)
        })(xx, px, (0, zx.c)(), Zx) && ((0, zx.g)(), gx((() => Ix.i)))
      }
      async function bp(xx, px) {
        Ox(!0), ux(xx), Zp(null), (0, Nx.noteShaderPackChosen)();
        try {
          await px()
        } catch (gx) {
          console.error("Failed to change the shader pack", gx), Zp(cx("shaderPack:unexpectedError"))
        } finally {
          Ox(!1), ux(null)
        }
      }(0, Zx.useEffect)((() => {
        let xx = !1;
        return async function() {
          const px = (0, bx.hasUsableWebGpuAdapter)(),
            [gx, Zx] = await Promise.all([(0, ax.f)(), (0, kx.loadOwnShaderPack)()]);
          if (xx) return;
          Yx(gx), Lx(Zx), Mx(!0), Ox(!1);
          const Px = null !== gx ? (0, Fx.loadPageShaderPackCompiler)() : null,
            Ux = await px;
          if (xx) return;
          Xx(Ux), !Ux && xp.E && (0, Ax.i)(!0).then((px => {
            xx || Jx(px)
          }));
          const fx = await Px;
          if (xx) return;
          if (Bx(fx), null === gx || null === fx) return;
          const zx = await (0, wx.withCurrentPreset)(gx, fx),
            Nx = Ux && !(0, jx.e)() && (0, kx.shaderPackNeedsCheck)(zx, fx) ? await (0, sx.f)(zx, fx) : zx;
          xx || Nx === gx || Yx((xx => xx === gx ? Nx : xx))
        }().catch((px => {
          console.error("Failed to load the stored shader pack", px), xx || Zp(cx("shaderPack:unexpectedError"))
        })).finally((() => {
          xx || (Ox(!1), Mx(!1))
        })), () => {
          xx = !0
        }
      }), []);
      const Fp = null !== Sx && void 0 !== Sx ? Sx : Kx ? null : qx(dx),
        fp = gp(dx),
        zp = null !== fp && void 0 !== fp ? fp : hx,
        kp = {
          checking: Vx,
          webGpuUsable: ex,
          changePending: (0, zx.c)(),
          compiler: Hx,
          t: cx
        };
      return (0, ox.jsxs)("div", {
        className: "ShaderPackCategory SettingsMenuRightInner",
        children: [(0, ox.jsx)("div", {
          className: "ShaderPackIntro",
          children: cx("shaderPack:intro")
        }), (0, ox.jsx)(Tx, {
          value: Fp,
          onChange: function(xx) {
            const px = qx(dx);
            xx !== px && ("custom" === xx && null === hx || (0, Ex.reportAnalyticsClick)({
              id: pp[xx],
              value: px
            }), "custom" !== xx ? function(xx) {
              bp(xx, (async () => {
                let px = Hx,
                  gx = null;
                if ("none" !== xx) {
                  if (px = await (0, Fx.loadPageShaderPackCompiler)(), !px) return void Zp(cx("shaderPack:compilerUnavailable"));
                  Bx(px);
                  const Zx = await (0, wx.loadShaderPackPreset)(xx);
                  gx = (0, wx.toStoredPreset)(Zx, await (0, sx.g)(px, Zx.files, !0), xx)
                }
                if (!await (0, kx.switchShaderPack)(gx, px)) return void Zp(cx("shaderPack:saveFailed"));
                const Zx = gp(dx);
                null !== Zx && Lx(Zx), Yx(gx), Up(Gx ? null : dx, gx, px)
              }))
            }(xx) : null !== hx ? bp("custom", (async () => {
              const xx = null !== Hx && void 0 !== Hx ? Hx : await (0, Fx.loadPageShaderPackCompiler)();
              Bx(xx);
              const px = await (0, kx.restoreOwnShaderPack)(xx);
              if (null !== px) {
                if (Lx(null), Yx(px), Up(dx, px, xx), ex && null !== xx && (0, kx.shaderPackNeedsCheck)(px, xx)) {
                  Mx(!0);
                  try {
                    const gx = await (0, sx.f)(px, xx);
                    Yx((xx => xx === px ? gx : xx))
                  } finally {
                    Mx(!1)
                  }
                }
              } else Zp(cx("shaderPack:saveFailed"))
            })) : vx(lx.$))
          },
          busy: Kx || ix,
          presetsDisabled: Vx || !0 !== ex,
          onlyNone: Gx,
          ownPackName: null !== (px = null === zp || void 0 === zp ? void 0 : zp.manifest.name) && void 0 !== px ? px : null,
          t: cx
        }), Gx ? (0, ox.jsx)("div", {
          className: "SettingsBoxWarning",
          children: cx(null !== dx ? "shaderPack:pausedOnIosKept" : "shaderPack:pausedOnIos")
        }) : !1 === ex && (0, ox.jsx)("div", {
          className: "SettingsBoxWarning",
          children: cx(yx ? "shaderPack:needsWebGpuDisabledUntilRestart" : Dx ? "shaderPack:needsFullWebGpu" : "shaderPack:needsWebGpu")
        }), null !== rx && (0, ox.jsxs)("div", {
          className: "ShaderPackCategoryError",
          children: [cx("general:error"), ": ", rx]
        }), (0, wx.isShaderPackPreset)(Fp) && !Gx && (0, ox.jsx)("div", {
          className: "SettingBox ShaderPackSummary",
          children: (null === dx || void 0 === dx ? void 0 : dx.preset) === Fp && null === Sx ? (0, ox.jsx)(mx, {
            stored: dx,
            ...kp
          }) : (0, ox.jsx)("div", {
            className: "ShaderPackStatus",
            children: cx("shaderPack:statusChecking")
          })
        }), (0, ox.jsx)(tx, {
          to: lx.$,
          className: "ShaderPackBrowseLink",
          children: (0, ox.jsx)(Px.p, {
            className: "ShaderPackBrowseButton",
            children: cx("shaderPackListing:browse")
          })
        }), zp && (0, ox.jsx)(Rx, {
          pack: zp,
          keptAside: null === fp,
          removeDisabled: Kx || ix,
          fW: function() {
            return bp(null, (async () => {
              if (null === gp(dx)) return await (0, kx.forgetOwnShaderPack)(), void Lx(null);
              await (0, kx.removeShaderPack)(), Yx(null), Up(Gx ? null : dx, null, Hx)
            }))
          },
          paused: Gx,
          ...kp
        }), (0, ox.jsx)(Cx.b, {
          busy: Kx || ix || Vx,
          disabled: Kx || ix || Vx || !0 !== ex || Gx,
          onFiles: Pp
        })]
      })
    }
  },
  8673: (xx, px, gx) => {
    gx.d(px, {
      b: () => Fx,
      c: () => fx
    });
    var Zx = gx(1693),
      Px = gx(7083),
      Ux = gx(1526);
    const bx = {
      strict: "shaderPack:variantStrict",
      nonStrict: "shaderPack:variantNonStrict",
      terrain: "shaderPack:variantTerrain",
      liquid: "shaderPack:variantLiquid",
      model: "shaderPack:variantModel",
      sky: "shaderPack:variantSky"
    };

    function Fx(xx) {
      let {
        diagnostics: px,
        more: gx = 0,
        t: Zx
      } = xx;
      return (0, Ux.jsxs)("ul", {
        className: "ShaderPackDiagnostics",
        children: [px.map(((xx, px) => {
          const gx = (0, Px.h)(xx),
            Fx = function(xx, px) {
              const gx = (0, Px.e)(null !== xx && void 0 !== xx ? xx : []);
              if (0 === gx.length) return null;
              return gx.map((xx => xx.map((xx => px(bx[xx]))).join(", "))).join("; ")
            }(xx.variants, Zx);
          return (0, Ux.jsxs)("li", {
            children: [gx && (0, Ux.jsx)("span", {
              className: "ShaderPackDiagnosticLocation",
              children: gx
            }), xx.message, Fx && (0, Ux.jsx)("span", {
              className: "ShaderPackDiagnosticVariants",
              children: Zx("shaderPack:onlyIn", {
                variants: Fx
              })
            })]
          }, px)
        })), gx > 0 && (0, Ux.jsx)("li", {
          children: Zx("shaderPack:moreErrors", {
            count: String(gx)
          })
        })]
      })
    }

    function fx(xx) {
      let {
        className: px,
        label: gx,
        diagnostics: Px,
        t: bx
      } = xx;
      return 0 === Px.length ? null : (0, Ux.jsxs)(Ux.Fragment, {
        children: [(0, Ux.jsxs)("div", {
          className: px,
          children: [(0, Ux.jsx)(Zx.b, {
            name: "triangle-exclamation"
          }), " ", bx(gx)]
        }), (0, Ux.jsx)(Fx, {
          diagnostics: Px,
          t: bx
        })]
      })
    }
  },
  8682: (xx, px, gx) => {
    gx.d(px, {
      b: () => lx,
      d: () => Ix
    });
    var Zx = gx(74),
      Px = gx(1352),
      Ux = gx.n(Px),
      bx = gx(7013),
      Fx = gx(1780),
      fx = gx(1693),
      zx = gx(1429),
      kx = gx(8687),
      sx = gx(5217),
      ax = gx(7083),
      wx = gx(7090),
      Nx = gx(1526);

    function lx(xx) {
      let {
        busy: px,
        disabled: gx,
        onFiles: Zx
      } = xx;
      const {
        t: Px
      } = (0, zx.D)(), {
        getRootProps: kx,
        getInputProps: sx,
        isDragActive: ax,
        open: lx
      } = (0, bx.d)({
        onDrop: Zx,
        noClick: !0,
        noKeyboard: !0,
        useFsAccessApi: !1,
        disabled: gx
      });
      return (0, Nx.jsxs)("div", {
        ...kx({
          className: Ux()("ShaderPackDropZone", {
            ActiveDrag: ax,
            Disabled: gx
          })
        }),
        children: [(0, Nx.jsx)("input", {
          ...sx({
            webkitdirectory: "true"
          })
        }), px && (0, Nx.jsx)(Fx.e, {}), !px && (0, Nx.jsxs)(Nx.Fragment, {
          children: [(0, Nx.jsx)("div", {
            className: "ShaderPackDropZoneIcon",
            children: (0, Nx.jsx)(fx.b, {
              name: "up-from-bracket"
            })
          }), (0, Nx.jsx)("div", {
            className: "ShaderPackDropZoneInstructions",
            children: Px((0, wx.g)() ? "shaderPack:dropHere" : "shaderPack:chooseZipInstructions")
          }), (0, Nx.jsx)(wx.d, {
            disabled: gx,
            openFolderPicker: lx,
            onFiles: Zx
          })]
        })]
      })
    }

    function Ix(xx) {
      const {
        t: px
      } = (0, zx.D)(), [gx, Px] = (0, Zx.useState)(!1), [Ux, bx] = (0, Zx.useState)(null), Fx = (0, Zx.useRef)(!1);
      return {
        loading: gx,
        error: Ux,
        setError: bx,
        onFiles: async function(gx) {
          if (!Fx.current) {
            Fx.current = !0, Px(!0), bx(null);
            try {
              await xx(await (0, kx.b)(gx))
            } catch (Zx) {
              Zx instanceof sx.d ? bx((0, ax.k)(px, Zx.translationKey, Zx.params)) : (console.error("Failed to load the shader pack", Zx), bx(px("shaderPack:unexpectedError")))
            } finally {
              Fx.current = !1, Px(!1)
            }
          }
        }
      }
    }
  },
  8642: (xx, px, gx) => {
    gx.d(px, {
      $: () => bx,
      B: () => Nx,
      F: () => cx,
      H: () => Cx,
      K: () => kx,
      O: () => Bx,
      S: () => lx,
      W: () => Wx,
      Y: () => Qx,
      ab: () => Kx,
      bb: () => fx,
      db: () => Fx,
      e: () => vx,
      fb: () => Dx,
      g: () => Lx,
      h: () => Ix,
      ib: () => Jx,
      k: () => ax,
      mb: () => dx,
      o: () => sx,
      ob: () => Hx,
      s: () => ex,
      v: () => wx,
      x: () => Xx,
      y: () => tx
    });
    var Zx = gx(8645),
      Px = gx(739),
      Ux = gx(6146);
    const bx = "/shader-packs",
      Fx = `${bx}/publish`;

    function fx(xx) {
      return `${bx}/${encodeURIComponent(xx)}`
    }
    let zx = null;

    function kx(xx) {
      zx = xx
    }

    function sx() {
      return zx
    }

    function ax() {
      zx = null
    }

    function wx(xx) {
      return xx.playerHasRank("developer") || xx.playerHasRank("admin")
    }
    const Nx = ["terrain", "water", "models", "sky", "sunShadows", "strict"],
      lx = {
        terrain: "shaderPackListing:filterTerrain",
        water: "shaderPackListing:filterWater",
        models: "shaderPackListing:filterModels",
        sky: "shaderPackListing:filterSky",
        sunShadows: "shaderPackListing:filterShadows",
        strict: "shaderPackListing:filterAllGames"
      };

    function Ix(xx, px) {
      return xx.withFeatures.includes(px) ? "with" : xx.withoutFeatures.includes(px) ? "without" : null
    }

    function cx(xx) {
      return null === xx ? "with" : "with" === xx ? "without" : null
    }

    function vx(xx) {
      return "with" === xx ? "only" : null === xx ? "include" : void 0
    }

    function dx(xx, px) {
      const gx = Ix(xx, px),
        Zx = xx => xx.filter((xx => xx !== px));
      return {
        withFeatures: null === gx ? [...xx.withFeatures, px] : Zx(xx.withFeatures),
        withoutFeatures: "with" === gx ? [...xx.withoutFeatures, px] : Zx(xx.withoutFeatures)
      }
    }
    const Yx = "section",
      qx = "sort",
      hx = "filters",
      nx = "q",
      ox = "banned",
      Lx = "popular",
      Tx = "strict";

    function Cx(xx) {
      var px, gx, Px;
      const bx = xx.get(Yx),
        Fx = (null !== (px = xx.get(hx)) && void 0 !== px ? px : Tx).split(","),
        fx = xx.get(ox);
      return {
        section: "favourites" === bx || "mine" === bx ? bx : "explore",
        sort: null !== (gx = Zx.A.find((px => px === xx.get(qx)))) && void 0 !== gx ? gx : Lx,
        withFeatures: Nx.filter((xx => Fx.includes(xx) && !Fx.includes(`-${xx}`))),
        withoutFeatures: Nx.filter((xx => Fx.includes(`-${xx}`))),
        searchQuery: (null === (Px = xx.get(nx)) || void 0 === Px ? void 0 : Px.slice(0, Zx.M)) || null,
        pageNumber: (0, Ux.e)(xx.get(Ux.d)),
        banned: "only" === fx ? "with" : "include" === fx ? null : "without"
      }
    }

    function Hx(xx, px) {
      var gx;
      const Zx = yx(px);
      (0, Ux.f)(xx, Yx, "explore" === px.section ? null : px.section), (0, Ux.f)(xx, qx, px.sort === Lx ? null : px.sort), (0, Ux.f)(xx, hx, Zx === Tx ? null : Zx), (0, Ux.f)(xx, nx, px.searchQuery), (0, Ux.f)(xx, ox, null !== (gx = vx(px.banned)) && void 0 !== gx ? gx : null), (0, Ux.j)(xx, px.pageNumber)
    }

    function Bx(xx) {
      const px = new URLSearchParams;
      return Hx(px, {
        section: "explore",
        sort: Lx,
        withFeatures: "strict" === xx ? [xx] : [xx, "strict"],
        withoutFeatures: [],
        searchQuery: null,
        pageNumber: 1,
        banned: "without"
      }), `${bx}?${px.toString()}`
    }

    function ex(xx) {
      return yx(xx) === Tx
    }

    function Xx(xx) {
      return null !== xx.searchQuery || "with" === xx.banned || yx(xx) !== Tx
    }

    function yx(xx) {
      return Nx.flatMap((px => {
        const gx = Ix(xx, px);
        return "with" === gx ? [px] : "without" === gx ? [`-${px}`] : []
      })).join(",")
    }
    const Dx = {
        popular: "shaderPackListing:sortPopular",
        updated: "shaderPackListing:sortUpdated",
        newest: "shaderPackListing:sortNewest"
      },
      Jx = {
        forest: "shaderPackListing:viewForest",
        desert: "shaderPackListing:viewDesert",
        water: "shaderPackListing:viewWater",
        night: "shaderPackListing:viewNight",
        cave: "shaderPackListing:viewCave"
      };

    function Qx(xx) {
      return Math.round(100 * Math.max(0, 1 - 1 / xx))
    }

    function Kx(xx, px, gx, Px) {
      const Ux = [];
      xx.isBanned && Ux.push({
        tone: "warning",
        text: Px("shaderPackListing:ownerBanned"),
        detail: null
      });
      const {
        pending: bx
      } = xx;
      if (null === xx.brokenError || bx && !bx.error || Ux.push({
          tone: "warning",
          text: Px("shaderPackListing:ownerBroken"),
          detail: xx.brokenError
        }), null !== bx && void 0 !== bx && bx.error) Ux.push({
        tone: "warning",
        text: Px(px ? "shaderPackListing:ownerUpdateFailed" : "shaderPackListing:ownerFirstFailed"),
        detail: (0, Zx.o)(bx.error) ? null : bx.error
      });
      else if (bx) {
        const xx = null === bx.renderNotBefore ? 0 : bx.renderNotBefore - gx,
          Zx = String(Math.ceil(xx / 6e4)),
          Fx = Px(px ? xx > 0 ? "shaderPackListing:ownerUpdateWaiting" : "shaderPackListing:ownerUpdateSoon" : xx > 0 ? "shaderPackListing:ownerFirstWaiting" : "shaderPackListing:ownerFirstSoon", {
            minutes: Zx
          });
        Ux.push({
          tone: "info",
          text: Fx,
          detail: null
        })
      }
      return xx.listed || Ux.push({
        tone: "info",
        text: Px("shaderPackListing:ownerUnlisted"),
        detail: null
      }), Ux
    }

    function Wx(xx) {
      return Math.max(1, Math.round(xx / 1024))
    }

    function tx(xx, px, gx) {
      return xx instanceof Px.b && xx.errorMessageForUser ? xx.errorMessageForUser : px(gx)
    }
  },
  8645: (xx, px, gx) => {
    gx.d(px, {
      A: () => Ux,
      E: () => Fx,
      F: () => bx,
      G: () => Zx,
      K: () => ax,
      M: () => kx,
      Q: () => qx,
      U: () => sx,
      Y: () => zx,
      e: () => lx,
      i: () => cx,
      j: () => Ix,
      n: () => wx,
      o: () => Yx,
      q: () => Nx,
      s: () => nx,
      u: () => fx,
      w: () => Px,
      x: () => hx
    });
    const Zx = ["forest", "desert", "water", "night", "cave"];
    const Px = {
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
      Ux = ["popular", "updated", "newest"],
      bx = 3,
      Fx = 32,
      fx = 300;

    function zx(xx, px) {
      return xx.slice(0, px).replace(/[\uD800-\uDBFF]$/, "")
    }
    const kx = 64,
      sx = 512,
      ax = 18e5;

    function wx(xx) {
      const px = xx,
        gx = null === px || void 0 === px ? void 0 : px.files;
      return "number" === typeof(null === px || void 0 === px ? void 0 : px.apiVersion) && "string" === typeof px.name && (null === px.author || "string" === typeof px.author) && (void 0 === px.keepCircleShadows || "boolean" === typeof px.keepCircleShadows) && "object" === typeof gx && null !== gx && Object.values(gx).every((xx => "string" === typeof xx))
    }

    function Nx(xx, px) {
      return {
        apiVersion: px.apiVersion,
        name: xx.name,
        author: xx.ownerName,
        description: xx.description || null,
        keepCircleShadows: !0 === px.keepCircleShadows
      }
    }
    const lx = "Bloxdhub",
      Ix = "https://bloxdhub.com/shaders";

    function cx(xx) {
      return `https://bloxdhub.com/workshop/${encodeURIComponent(xx)}`
    }
    const vx = "Screenshot generation failed.",
      dx = "Its screenshots couldn't be generated:";

    function Yx(xx) {
      var px;
      return xx === vx || null !== (px = null === xx || void 0 === xx ? void 0 : xx.startsWith(dx)) && void 0 !== px && px
    }

    function qx(xx, px) {
      return `shaderPacks/${xx}/${px}.json`
    }

    function hx(xx, px, gx, Zx) {
      return null === px.renderId ? nx(xx, px.baselineVersion, gx, Zx) : `${xx}/${function(xx,px,gx,Zx){return`shaderPacks/${xx}/${px}/${gx}-${Zx}.webp`}(px.packId,px.renderId,gx,Zx)}`
    }

    function nx(xx, px, gx, Zx) {
      return `${xx}/${function(xx,px,gx){return`shaderPacks/baseline/${xx}/${px}-${gx}.webp`}(px,gx,Zx)}`
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);