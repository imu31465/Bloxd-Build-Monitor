export const id = 170;
export const ids = [170];
export const modules = {
  42621: (xx, Ex, Hx) => {
    Hx.r(Ex), Hx.d(Ex, {
      ShaderPackCategory: () => HE
    });
    var Kx = Hx(76),
      rx = Hx(1772),
      vx = Hx(1391),
      Bx = Hx(113),
      ox = Hx(9037),
      fx = Hx(982),
      cx = Hx(5307),
      Tx = Hx(9076),
      px = Hx(9060),
      hx = Hx(5330),
      Px = Hx(9069),
      Zx = Hx(5337),
      jx = Hx(8972),
      Yx = Hx(9104),
      Sx = Hx(4667),
      dx = Hx(7398),
      Gx = Hx(5277);
    const ux = ["none", ...Px.SHADER_PACK_PRESETS, "custom"];

    function ax(xx) {
      return null === xx ? "none" : (0, Px.isShaderPackPreset)(xx.preset) ? xx.preset : "custom"
    }

    function Rx(xx, Ex) {
      return xx ? "checking" : !1 === Ex ? "noWebGpu" : "unchecked"
    }

    function tx(xx, Ex) {
      const Hx = (0, Tx.storedPackOutcome)(xx, Ex);
      return "none" !== Hx.kind || "noCompiler" === Hx.reason || "presetOff" === Hx.reason && null !== xx && null !== Ex && (0, Tx.shaderPackNeedsCheck)(xx, Ex)
    }
    var Ax = Hx(1482);
    const bx = {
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

    function Qx(xx) {
      let {
        value: Ex,
        onChange: Hx,
        busy: Kx,
        presetsDisabled: rx,
        onlyNone: vx,
        ownPackName: Bx,
        t: ox
      } = xx;
      const fx = ux.map((xx => {
        const Ex = bx[xx];
        return {
          value: xx,
          label: (0, Ax.jsxs)(Ax.Fragment, {
            children: [(0, Ax.jsx)("span", {
              className: "ShaderPackChoiceTitle",
              children: ox(Ex.title)
            }), (0, Ax.jsx)("span", {
              className: "ShaderPackChoiceSubtitle",
              children: "custom" === xx && null !== Bx ? (0, dx.h)(ox, "shaderPack:customSubtitlePack", {
                name: Bx
              }) : ox(Ex.subtitle)
            })]
          }),
          disabled: Kx || vx && "none" !== xx || (0, Px.isShaderPackPreset)(xx) && rx
        }
      }));
      return (0, Ax.jsx)(Sx.d, {
        className: "ShaderPackChoices",
        options: fx,
        value: Ex,
        onChange: Hx,
        ariaLabel: ox("settingsMenu:shaderPack")
      })
    }
    var nx = Hx(9025),
      wx = Hx(1857),
      Dx = Hx(1845),
      Fx = Hx(25),
      Xx = Hx(2437),
      qx = Hx(1987),
      gx = Hx(127),
      Vx = Hx(37659);

    function Ix() {
      const {
        gameState: xx
      } = (0, Fx.j)(["gameState"]);
      return "landingPage" === xx || "studio" === xx ? "inPlace" : Bx.featureFlags.isOwnTopLevelSite ? "newTab" : "leaveGame"
    }

    function lx() {
      const {
        pathname: xx,
        search: Ex
      } = (0, wx.r)();
      return function() {
        let Hx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : `${xx}${Ex}`;
        (0, jx.R)(Hx), (0, qx.i)()
      }
    }

    function yx(xx) {
      const Ex = lx(),
        Hx = (0, Dx.useNavigatePreserveSearch)(),
        rx = (0, Kx.useRef)(!1);
      return Kx => {
        if ("newTab" !== xx) return "inPlace" === xx ? (Ex(), void Hx(Kx)) : void(rx.current || (rx.current = !0, async function() {
          const xx = "shaderPackListing:leaveGameToBrowse";
          return Xx.gameBridge.latest("connectedGame").replay ? (0, Vx.c)(xx) : (0, Vx.f)(xx)
        }().then((xx => {
          xx && (Ex("/"), Hx(Kx))
        })).finally((() => {
          rx.current = !1
        }))));
        window.open(gx.currentUrl.mergeSearchParamsInto(Kx), "_blank", "noopener")
      }
    }

    function Ux(xx) {
      let {
        to: Ex,
        className: Hx,
        children: Kx
      } = xx;
      const rx = Ix(),
        vx = lx(),
        Bx = yx(rx);
      return "leaveGame" === rx ? (0, Ax.jsx)("a", {
        className: Hx,
        role: "link",
        tabIndex: 0,
        "data-pad-focusable": !0,
        onClick: () => {
          Bx(Ex)
        },
        onKeyDown: xx => {
          "Enter" === xx.key && xx.target === xx.currentTarget && (xx.preventDefault(), Bx(Ex))
        },
        children: Kx
      }) : (0, Ax.jsx)(Dx.LinkPreserveSearch, {
        to: Ex,
        className: Hx,
        target: "newTab" === rx ? "_blank" : void 0,
        onClick: () => {
          "inPlace" === rx && vx()
        },
        children: Kx
      })
    }
    var kx = Hx(1311),
      Mx = Hx.n(kx),
      Jx = Hx(5312),
      ex = Hx(1700),
      mx = Hx(9018);
    const Lx = {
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
      Ox = {
        failed: "shaderPack:statusFailedPreset",
        failedRecheck: "shaderPack:statusFailedRecheckPreset",
        unchecked: "shaderPack:statusUncheckedPreset",
        noWebGpu: "shaderPack:statusOffNoWebGpu"
      };

    function Wx(xx, Ex, Hx) {
      const Kx = void 0 !== Ex.preset ? Ox[xx] : void 0;
      return void 0 !== Kx ? Kx : "failed" === xx && Hx ? "shaderPack:notThisBrowser" : "failedRecheck" === xx && Ex.listing ? "shaderPack:statusFailedRecheckListed" : Lx[xx]
    }

    function ix(xx) {
      var Ex, Hx;
      let {
        stored: Kx,
        checking: rx,
        webGpuUsable: vx,
        changePending: Bx,
        compiler: ox,
        t: fx
      } = xx;
      const cx = function(xx, Ex, Hx, Kx, rx) {
          const vx = (0, Tx.storedPackOutcome)(xx, rx);
          return "none" === vx.kind ? "noCompiler" === vx.reason ? Ex ? "checking" : "noCompiler" : "presetOff" === vx.reason ? (0, Tx.shaderPackNeedsCheck)(xx, rx) ? Rx(Ex, Hx) : "failedRecheck" : "otherApiVersion" === vx.reason ? "wrongApiVersion" : "failed" : (0, Gx.n)() ? "harnessBuild" : "blocked" === vx.kind ? (0, Tx.shaderPackNeedsCheck)(xx, rx) ? Rx(Ex, Hx) : "failedRecheck" : !1 === Hx ? "offNoWebGpu" : Kx ? "readyAfterReload" : "ready"
        }(Kx, rx, vx, Bx, ox),
        hx = "failed" === cx || "failedRecheck" === cx,
        Px = hx || "wrongApiVersion" === cx || "noCompiler" === cx,
        Zx = "ready" === cx || "readyAfterReload" === cx,
        jx = Zx ? Kx.validation.offInStrict : [],
        Yx = hx ? (0, px.b)(Kx.validation) : null,
        Sx = null !== (Ex = null === Yx || void 0 === Yx ? void 0 : Yx.warnings) && void 0 !== Ex ? Ex : Zx && null !== (Hx = Kx.validation.warnings) && void 0 !== Hx ? Hx : [];
      return (0, Ax.jsxs)(Ax.Fragment, {
        children: [(0, Ax.jsxs)("div", {
          className: Mx()("ShaderPackStatus", {
            Ready: "ready" === cx,
            Failed: Px
          }),
          children: ["ready" === cx && (0, Ax.jsx)(ex.c, {
            name: "circle-check"
          }), Px && (0, Ax.jsx)(ex.c, {
            name: "triangle-exclamation"
          }), "harnessBuild" === cx ? (0, Gx.g)() : fx(Wx(cx, Kx, !0 === (null === Yx || void 0 === Yx ? void 0 : Yx.forWarnings)), {
            packVersion: String(Kx.manifest.apiVersion),
            version: String(Jx.c)
          })]
        }), Yx && (0, Ax.jsx)(mx.d, {
          diagnostics: Yx.errors,
          more: Kx.validation.moreErrors,
          t: fx
        }), (0, Ax.jsx)(mx.h, {
          className: "ShaderPackStatus OffInStrict",
          label: "shaderPack:offInStrict",
          diagnostics: jx,
          t: fx
        }), (0, Ax.jsx)(mx.h, {
          className: "ShaderPackStatus NotEveryBrowser",
          label: "shaderPack:notEveryBrowser",
          diagnostics: Sx,
          t: fx
        })]
      })
    }
    var zx = Hx(1811),
      Nx = Hx(1046);

    function Cx(xx) {
      let {
        pack: Ex,
        keptAside: Hx,
        removeDisabled: Kx,
        pI: vx,
        paused: Bx,
        t: ox,
        ...fx
      } = xx;
      const {
        name: cx,
        author: Tx,
        description: px
      } = Ex.manifest;
      return (0, Ax.jsxs)("div", {
        className: Mx()("SettingBox ShaderPackSummary", {
          KeptAside: Hx
        }),
        children: [(0, Ax.jsxs)("div", {
          className: "ShaderPackSummaryHeader",
          children: [(0, Ax.jsxs)("div", {
            children: [(0, Ax.jsx)("div", {
              className: "ShaderPackName",
              children: cx
            }), Tx && (0, Ax.jsx)("div", {
              className: "ShaderPackAuthor",
              children: (0, dx.h)(ox, "shaderPack:byAuthor", {
                author: Tx
              })
            }), px && (0, Ax.jsx)("div", {
              className: "ShaderPackDescription",
              children: px
            }), Ex.listing && (0, Ax.jsx)("div", {
              className: "ShaderPackAuthor",
              children: (0, Ax.jsx)(Ux, {
                to: (0, jx.ib)(Ex.listing.packId),
                className: "ShaderPackListingLink",
                children: ox("shaderPackListing:openPackPage")
              })
            })]
          }), (0, Ax.jsx)(rx._, {
            disabled: Kx,
            onClick: vx,
            children: ox("shaderPack:removePack")
          })]
        }), !Hx && !Bx && (0, Ax.jsx)(ix, {
          stored: Ex,
          t: ox,
          ...fx
        })]
      })
    }
    var sx = Hx(37402);
    const xE = {
      none: "settings.shader_pack_preset.none",
      low: "settings.shader_pack_preset.low",
      high: "settings.shader_pack_preset.high",
      ultra: "settings.shader_pack_preset.ultra",
      custom: "settings.shader_pack_preset.custom"
    };

    function EE(xx) {
      return null !== xx && void 0 === xx.preset ? xx : null
    }

    function HE(xx) {
      var Ex;
      let {
        setApplySettingsCallback: Hx
      } = xx;
      const {
        t: Sx
      } = (0, vx.J)(), dx = yx(Ix()), [Gx, ux] = (0, Kx.useState)(null), [Rx, bx] = (0, Kx.useState)(null), [wx, Dx] = (0, Kx.useState)(null), [Fx, Xx] = (0, Kx.useState)(null), [qx] = (0, Kx.useState)(fx.l), [gx, Vx] = (0, Kx.useState)(!1), [lx, kx] = (0, Kx.useState)(!0), [Mx, Jx] = (0, Kx.useState)(!1), ex = (0, Nx.d)(), [mx, Lx] = (0, Kx.useState)(null), {
        loading: Ox,
        error: Wx,
        setError: HE,
        onFiles: KE
      } = (0, nx.f)((async xx => {
        const Ex = await (0, ox.loadPageShaderPackCompiler)();
        if (!Ex) return void HE(Sx("shaderPack:compilerUnavailable"));
        Dx(Ex);
        const Hx = (0, Tx.toStoredShaderPack)(xx, await (0, px.g)(Ex, xx.files));
        (0, Zx.noteShaderPackChosen)(), await (0, Tx.saveShaderPack)(Hx, Ex) ? (bx(null), ux(Hx), rE(Gx, Hx, Ex)) : HE(Sx("shaderPack:saveFailed"))
      }));

      function rE(xx, Ex, Kx) {
        (function(xx, Ex, Hx, Kx) {
          return Hx || tx(xx, Kx) || tx(Ex, Kx)
        })(xx, Ex, (0, cx.e)(), Kx) && ((0, cx.i)(), Hx((() => Yx.k)))
      }
      async function vE(xx, Ex) {
        kx(!0), Lx(xx), HE(null), (0, Zx.noteShaderPackChosen)();
        try {
          await Ex()
        } catch (Hx) {
          console.error("Failed to change the shader pack", Hx), HE(Sx("shaderPack:unexpectedError"))
        } finally {
          kx(!1), Lx(null)
        }
      }(0, Kx.useEffect)((() => {
        let xx = !1;
        return async function() {
          const Ex = (0, Bx.hasUsableWebGpuAdapter)(),
            [Hx, Kx] = await Promise.all([(0, hx.g)(), (0, Tx.loadOwnShaderPack)()]);
          if (xx) return;
          ux(Hx), bx(Kx), Jx(!0), kx(!1);
          const rx = null !== Hx ? (0, ox.loadPageShaderPackCompiler)() : null,
            vx = await Ex;
          if (xx) return;
          Xx(vx), vx || (0, sx.f)().then((Ex => {
            xx || Vx(Ex)
          }));
          const fx = await rx;
          if (xx) return;
          if (Dx(fx), null === Hx || null === fx) return;
          const cx = await (0, Px.withCurrentPreset)(Hx, fx),
            Zx = vx && !(0, Nx.d)() && (0, Tx.shaderPackNeedsCheck)(cx, fx) ? await (0, px.c)(cx, fx) : cx;
          xx || Zx === Hx || ux((xx => xx === Hx ? Zx : xx))
        }().catch((Ex => {
          console.error("Failed to load the stored shader pack", Ex), xx || HE(Sx("shaderPack:unexpectedError"))
        })).finally((() => {
          xx || (kx(!1), Jx(!1))
        })), () => {
          xx = !0
        }
      }), []);
      const BE = null !== mx && void 0 !== mx ? mx : lx ? null : ax(Gx),
        oE = EE(Gx),
        fE = null !== oE && void 0 !== oE ? oE : Rx,
        cE = {
          checking: Mx,
          webGpuUsable: Fx,
          changePending: (0, cx.e)(),
          compiler: wx,
          t: Sx
        };
      return (0, Ax.jsxs)("div", {
        className: "ShaderPackCategory SettingsMenuRightInner",
        children: [(0, Ax.jsx)("div", {
          className: "ShaderPackIntro",
          children: Sx("shaderPack:intro")
        }), (0, Ax.jsx)(Qx, {
          value: BE,
          onChange: function(xx) {
            const Ex = ax(Gx);
            xx !== Ex && ("custom" === xx && null === Rx || (0, zx.reportAnalyticsClick)({
              id: xE[xx],
              value: Ex
            }), "custom" !== xx ? function(xx) {
              vE(xx, (async () => {
                let Ex = wx,
                  Hx = null;
                if ("none" !== xx) {
                  if (Ex = await (0, ox.loadPageShaderPackCompiler)(), !Ex) return void HE(Sx("shaderPack:compilerUnavailable"));
                  Dx(Ex);
                  const Kx = await (0, Px.loadShaderPackPreset)(xx);
                  Hx = (0, Px.toStoredPreset)(Kx, await (0, px.g)(Ex, Kx.files, xx), xx)
                }
                if (!await (0, Tx.switchShaderPack)(Hx, Ex)) return void HE(Sx("shaderPack:saveFailed"));
                "low" === xx && (0, Zx.noteLowPresetChosen)();
                const Kx = EE(Gx);
                null !== Kx && bx(Kx), ux(Hx), rE(ex ? null : Gx, Hx, Ex)
              }))
            }(xx) : null !== Rx ? vE("custom", (async () => {
              const xx = null !== wx && void 0 !== wx ? wx : await (0, ox.loadPageShaderPackCompiler)();
              Dx(xx);
              const Ex = await (0, Tx.restoreOwnShaderPack)(xx);
              if (null !== Ex) {
                if (bx(null), ux(Ex), rE(Gx, Ex, xx), Fx && null !== xx && (0, Tx.shaderPackNeedsCheck)(Ex, xx)) {
                  Jx(!0);
                  try {
                    const Hx = await (0, px.c)(Ex, xx);
                    ux((xx => xx === Ex ? Hx : xx))
                  } finally {
                    Jx(!1)
                  }
                }
              } else HE(Sx("shaderPack:saveFailed"))
            })) : dx(jx.db))
          },
          busy: lx || Ox,
          presetsDisabled: Mx || !0 !== Fx,
          onlyNone: ex,
          ownPackName: null !== (Ex = null === fE || void 0 === fE ? void 0 : fE.manifest.name) && void 0 !== Ex ? Ex : null,
          t: Sx
        }), ex ? (0, Ax.jsx)("div", {
          className: "SettingsBoxWarning",
          children: Sx(null !== Gx ? "shaderPack:pausedOnIosKept" : "shaderPack:pausedOnIos")
        }) : !1 === Fx && (0, Ax.jsx)("div", {
          className: "SettingsBoxWarning",
          children: Sx(qx ? "shaderPack:needsWebGpuDisabledUntilRestart" : gx ? "shaderPack:needsFullWebGpu" : "shaderPack:needsWebGpu")
        }), null !== Wx && (0, Ax.jsxs)("div", {
          className: "ShaderPackCategoryError",
          children: [Sx("general:error"), ": ", Wx]
        }), (0, Px.isShaderPackPreset)(BE) && !ex && (0, Ax.jsx)("div", {
          className: "SettingBox ShaderPackSummary",
          children: (null === Gx || void 0 === Gx ? void 0 : Gx.preset) === BE && null === mx ? (0, Ax.jsx)(ix, {
            stored: Gx,
            ...cE
          }) : (0, Ax.jsx)("div", {
            className: "ShaderPackStatus",
            children: Sx("shaderPack:statusChecking")
          })
        }), (0, Ax.jsx)(Ux, {
          to: jx.db,
          className: "ShaderPackBrowseLink",
          children: (0, Ax.jsx)(rx.m, {
            className: "ShaderPackBrowseButton",
            children: Sx("shaderPackListing:browse")
          })
        }), fE && (0, Ax.jsx)(Cx, {
          pack: fE,
          keptAside: null === oE,
          removeDisabled: lx || Ox,
          pI: function() {
            return vE(null, (async () => {
              if (null === EE(Gx)) return await (0, Tx.forgetOwnShaderPack)(), void bx(null);
              await (0, Tx.removeShaderPack)(), ux(null), rE(ex ? null : Gx, null, wx)
            }))
          },
          paused: ex,
          ...cE
        }), (0, Ax.jsx)(nx.b, {
          busy: lx || Ox || Mx,
          disabled: lx || Ox || Mx || !0 !== Fx || ex,
          onFiles: KE
        })]
      })
    }
  },
  9018: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      d: () => ox,
      h: () => fx
    });
    var Kx = Hx(1700),
      rx = Hx(7398),
      vx = Hx(1482);
    const Bx = {
      strict: "shaderPack:variantStrict",
      nonStrict: "shaderPack:variantNonStrict",
      terrain: "shaderPack:variantTerrain",
      liquid: "shaderPack:variantLiquid",
      model: "shaderPack:variantModel",
      sky: "shaderPack:variantSky"
    };

    function ox(xx) {
      let {
        diagnostics: Ex,
        more: Hx = 0,
        t: Kx
      } = xx;
      return (0, vx.jsxs)("ul", {
        className: "ShaderPackDiagnostics",
        children: [Ex.map(((xx, Ex) => {
          const Hx = (0, rx.d)(xx),
            ox = function(xx, Ex) {
              const Hx = (0, rx.c)(null !== xx && void 0 !== xx ? xx : []);
              if (0 === Hx.length) return null;
              return Hx.map((xx => xx.map((xx => Ex(Bx[xx]))).join(", "))).join("; ")
            }(xx.variants, Kx);
          return (0, vx.jsxs)("li", {
            children: [Hx && (0, vx.jsx)("span", {
              className: "ShaderPackDiagnosticLocation",
              children: Hx
            }), xx.message, ox && (0, vx.jsx)("span", {
              className: "ShaderPackDiagnosticVariants",
              children: Kx("shaderPack:onlyIn", {
                variants: ox
              })
            })]
          }, Ex)
        })), Hx > 0 && (0, vx.jsx)("li", {
          children: Kx("shaderPack:moreErrors", {
            count: String(Hx)
          })
        })]
      })
    }

    function fx(xx) {
      let {
        className: Ex,
        label: Hx,
        diagnostics: rx,
        t: Bx
      } = xx;
      return 0 === rx.length ? null : (0, vx.jsxs)(vx.Fragment, {
        children: [(0, vx.jsxs)("div", {
          className: Ex,
          children: [(0, vx.jsx)(Kx.c, {
            name: "triangle-exclamation"
          }), " ", Bx(Hx)]
        }), (0, vx.jsx)(ox, {
          diagnostics: rx,
          t: Bx
        })]
      })
    }
  },
  9025: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      b: () => jx,
      f: () => Yx
    });
    var Kx = Hx(76),
      rx = Hx(1311),
      vx = Hx.n(rx),
      Bx = Hx(7351),
      ox = Hx(1781),
      fx = Hx(1700),
      cx = Hx(1391),
      Tx = Hx(9029),
      px = Hx(5625),
      hx = Hx(7398),
      Px = Hx(7402),
      Zx = Hx(1482);

    function jx(xx) {
      let {
        busy: Ex,
        disabled: Hx,
        onFiles: Kx
      } = xx;
      const {
        t: rx
      } = (0, cx.J)(), {
        getRootProps: Tx,
        getInputProps: px,
        isDragActive: hx,
        open: jx
      } = (0, Bx.d)({
        onDrop: Kx,
        noClick: !0,
        noKeyboard: !0,
        useFsAccessApi: !1,
        disabled: Hx
      });
      return (0, Zx.jsxs)("div", {
        ...Tx({
          className: vx()("ShaderPackDropZone", {
            ActiveDrag: hx,
            Disabled: Hx
          })
        }),
        children: [(0, Zx.jsx)("input", {
          ...px({
            webkitdirectory: "true"
          })
        }), Ex && (0, Zx.jsx)(ox.d, {}), !Ex && (0, Zx.jsxs)(Zx.Fragment, {
          children: [(0, Zx.jsx)("div", {
            className: "ShaderPackDropZoneIcon",
            children: (0, Zx.jsx)(fx.c, {
              name: "up-from-bracket"
            })
          }), (0, Zx.jsx)("div", {
            className: "ShaderPackDropZoneInstructions",
            children: rx((0, Px.i)() ? "shaderPack:dropHere" : "shaderPack:chooseZipInstructions")
          }), (0, Zx.jsx)(Px.e, {
            disabled: Hx,
            openFolderPicker: jx,
            onFiles: Kx
          })]
        })]
      })
    }

    function Yx(xx) {
      const {
        t: Ex
      } = (0, cx.J)(), [Hx, rx] = (0, Kx.useState)(!1), [vx, Bx] = (0, Kx.useState)(null), ox = (0, Kx.useRef)(!1);
      return {
        loading: Hx,
        error: vx,
        setError: Bx,
        onFiles: async function(Hx) {
          if (!ox.current) {
            ox.current = !0, rx(!0), Bx(null);
            try {
              await xx(await (0, Tx.d)(Hx))
            } catch (Kx) {
              Kx instanceof px.c ? Bx((0, hx.h)(Ex, Kx.translationKey, Kx.params)) : (console.error("Failed to load the shader pack", Kx), Bx(Ex("shaderPack:unexpectedError")))
            } finally {
              ox.current = !1, rx(!1)
            }
          }
        }
      }
    }
  },
  8972: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      $: () => Ix,
      D: () => Ux,
      G: () => Zx,
      K: () => Sx,
      N: () => nx,
      R: () => Tx,
      V: () => Dx,
      Y: () => jx,
      Z: () => yx,
      c: () => dx,
      db: () => Bx,
      eb: () => lx,
      g: () => bx,
      ib: () => fx,
      k: () => Yx,
      mb: () => ox,
      n: () => hx,
      qb: () => gx,
      r: () => px,
      t: () => Fx,
      tb: () => Vx,
      ub: () => Gx,
      wb: () => wx,
      x: () => Px,
      z: () => Xx
    });
    var Kx = Hx(8978),
      rx = Hx(727),
      vx = Hx(6455);
    const Bx = "/shader-packs",
      ox = `${Bx}/publish`;

    function fx(xx) {
      return `${Bx}/${encodeURIComponent(xx)}`
    }
    let cx = null;

    function Tx(xx) {
      cx = xx
    }

    function px() {
      return cx
    }

    function hx() {
      cx = null
    }

    function Px(xx) {
      return xx.playerHasRank("developer") || xx.playerHasRank("admin")
    }
    const Zx = ["terrain", "water", "models", "sky", "sunShadows", "strict"],
      jx = {
        terrain: "shaderPackListing:filterTerrain",
        water: "shaderPackListing:filterWater",
        models: "shaderPackListing:filterModels",
        sky: "shaderPackListing:filterSky",
        sunShadows: "shaderPackListing:filterShadows",
        strict: "shaderPackListing:filterAllGames"
      };

    function Yx(xx, Ex) {
      return xx.withFeatures.includes(Ex) ? "with" : xx.withoutFeatures.includes(Ex) ? "without" : null
    }

    function Sx(xx) {
      return null === xx ? "with" : "with" === xx ? "without" : null
    }

    function dx(xx) {
      return "with" === xx ? "only" : null === xx ? "include" : void 0
    }

    function Gx(xx, Ex) {
      const Hx = Yx(xx, Ex),
        Kx = xx => xx.filter((xx => xx !== Ex));
      return {
        withFeatures: null === Hx ? [...xx.withFeatures, Ex] : Kx(xx.withFeatures),
        withoutFeatures: "with" === Hx ? [...xx.withoutFeatures, Ex] : Kx(xx.withoutFeatures)
      }
    }
    const ux = "section",
      ax = "sort",
      Rx = "filters",
      tx = "q",
      Ax = "banned",
      bx = "popular",
      Qx = "strict";

    function nx(xx) {
      var Ex, Hx, rx;
      const Bx = xx.get(ux),
        ox = (null !== (Ex = xx.get(Rx)) && void 0 !== Ex ? Ex : Qx).split(","),
        fx = xx.get(Ax);
      return {
        section: "favourites" === Bx || "mine" === Bx ? Bx : "explore",
        sort: null !== (Hx = Kx.A.find((Ex => Ex === xx.get(ax)))) && void 0 !== Hx ? Hx : bx,
        withFeatures: Zx.filter((xx => ox.includes(xx) && !ox.includes(`-${xx}`))),
        withoutFeatures: Zx.filter((xx => ox.includes(`-${xx}`))),
        searchQuery: (null === (rx = xx.get(tx)) || void 0 === rx ? void 0 : rx.slice(0, Kx.P)) || null,
        pageNumber: (0, vx.i)(xx.get(vx.e)),
        banned: "only" === fx ? "with" : "include" === fx ? null : "without"
      }
    }

    function wx(xx, Ex) {
      var Hx;
      const Kx = qx(Ex);
      (0, vx.m)(xx, ux, "explore" === Ex.section ? null : Ex.section), (0, vx.m)(xx, ax, Ex.sort === bx ? null : Ex.sort), (0, vx.m)(xx, Rx, Kx === Qx ? null : Kx), (0, vx.m)(xx, tx, Ex.searchQuery), (0, vx.m)(xx, Ax, null !== (Hx = dx(Ex.banned)) && void 0 !== Hx ? Hx : null), (0, vx.o)(xx, Ex.pageNumber)
    }

    function Dx(xx) {
      const Ex = new URLSearchParams;
      return wx(Ex, {
        section: "explore",
        sort: bx,
        withFeatures: "strict" === xx ? [xx] : [xx, "strict"],
        withoutFeatures: [],
        searchQuery: null,
        pageNumber: 1,
        banned: "without"
      }), `${Bx}?${Ex.toString()}`
    }

    function Fx(xx) {
      return qx(xx) === Qx
    }

    function Xx(xx) {
      return null !== xx.searchQuery || "with" === xx.banned || qx(xx) !== Qx
    }

    function qx(xx) {
      return Zx.flatMap((Ex => {
        const Hx = Yx(xx, Ex);
        return "with" === Hx ? [Ex] : "without" === Hx ? [`-${Ex}`] : []
      })).join(",")
    }
    const gx = {
        popular: "shaderPackListing:sortPopular",
        updated: "shaderPackListing:sortUpdated",
        newest: "shaderPackListing:sortNewest"
      },
      Vx = {
        forest: "shaderPackListing:viewForest",
        desert: "shaderPackListing:viewDesert",
        water: "shaderPackListing:viewWater",
        night: "shaderPackListing:viewNight",
        cave: "shaderPackListing:viewCave"
      };

    function Ix(xx) {
      return Math.round(100 * Math.max(0, 1 - 1 / xx))
    }

    function lx(xx, Ex, Hx, rx) {
      const vx = [];
      xx.isBanned && vx.push({
        tone: "warning",
        text: rx("shaderPackListing:ownerBanned"),
        detail: null
      });
      const {
        pending: Bx
      } = xx;
      if (null === xx.brokenError || Bx && !Bx.error || vx.push({
          tone: "warning",
          text: rx("shaderPackListing:ownerBroken"),
          detail: xx.brokenError
        }), null !== Bx && void 0 !== Bx && Bx.error) vx.push({
        tone: "warning",
        text: rx(Ex ? "shaderPackListing:ownerUpdateFailed" : "shaderPackListing:ownerFirstFailed"),
        detail: (0, Kx.p)(Bx.error) ? null : Bx.error
      });
      else if (Bx) {
        const xx = null === Bx.renderNotBefore ? 0 : Bx.renderNotBefore - Hx,
          Kx = String(Math.ceil(xx / 6e4)),
          ox = rx(Ex ? xx > 0 ? "shaderPackListing:ownerUpdateWaiting" : "shaderPackListing:ownerUpdateSoon" : xx > 0 ? "shaderPackListing:ownerFirstWaiting" : "shaderPackListing:ownerFirstSoon", {
            minutes: Kx
          });
        vx.push({
          tone: "info",
          text: ox,
          detail: null
        })
      }
      return xx.listed || vx.push({
        tone: "info",
        text: rx("shaderPackListing:ownerUnlisted"),
        detail: null
      }), vx
    }

    function yx(xx) {
      return Math.max(1, Math.round(xx / 1024))
    }

    function Ux(xx, Ex, Hx) {
      return xx instanceof rx.c && xx.errorMessageForUser ? xx.errorMessageForUser : Ex(Hx)
    }
  },
  9060: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      b: () => Tx,
      c: () => Px,
      g: () => px
    });
    var Kx = Hx(5283),
      rx = Hx(9069),
      vx = Hx(9076),
      Bx = Hx(5339),
      ox = Hx(776);
    const fx = 100,
      cx = ["Not implemented as constant expression", "invalid `switch` case selector value"];

    function Tx(xx) {
      var Ex;
      const Hx = null !== (Ex = xx.warnings) && void 0 !== Ex ? Ex : [],
        Kx = xx.errors.length > 0 && 0 === xx.moreErrors && xx.errors.every((xx => null !== xx.file && cx.some((Ex => xx.message.includes(Ex))) && Hx.some((Ex => Ex.file === xx.file && Ex.line === xx.line))));
      return Kx ? {
        forWarnings: Kx,
        errors: Hx,
        warnings: []
      } : {
        forWarnings: Kx,
        errors: xx.errors,
        warnings: Hx
      }
    }

    function px(xx, Ex, Hx) {
      let Kx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, ox.z)();
      return hx(xx, xx.Zk(Ex, (0, Bx.shaderPackTextures)()), Hx, Kx)
    }
    async function hx(xx, Ex, Hx, rx) {
      if (Ex.errors.length > 0) return Zx(xx, Ex.errors, Ex);
      const vx = await
      function(xx) {
        return (0, ox.e)(xx, "validate the shader pack")
      }(rx);
      if (!vx) return null;
      if (void 0 !== Hx && (0, Kx.n)(Hx)) return Zx(xx, [], Ex);
      const Bx = await async function(xx) {
        try {
          return await xx.requestDevice()
        } catch (Ex) {
          return console.error("Couldn't get a WebGPU device to validate the shader pack.", Ex), null
        }
      }(vx);
      if (!Bx) return null;
      let fx = !1;
      Bx.lost.then((() => {
        fx = !0
      }));
      try {
        const Hx = await Promise.all(Ex.validationModules.map((Ex => async function(xx, Ex, Hx) {
          Ex.pushErrorScope("validation");
          const Kx = Ex.createShaderModule({
              code: Hx.code
            }),
            rx = Ex.popErrorScope(),
            {
              messages: vx
            } = await Kx.getCompilationInfo(),
            Bx = vx.filter((xx => "error" === xx.type)).map((Ex => xx.mapValidationMessage(Hx, Ex))),
            ox = await rx;
          ox && 0 === Bx.length && Bx.push({
            file: null,
            line: 0,
            message: ox.message,
            variants: [Hx.key]
          });
          return Bx
        }(xx, Bx, Ex))));
        return fx ? null : Zx(xx, xx.Yk(Hx.flat()), Ex)
      } catch (cx) {
        return console.error("Couldn't validate the shader pack on WebGPU.", cx), null
      } finally {
        Bx.destroy()
      }
    }
    async function Px(xx, Ex) {
      var Hx, Kx;
      let fx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => Ex.Zk((0, vx.storedShaderPackFiles)(xx), (0, Bx.shaderPackTextures)());
      if (!(0, vx.shaderPackNeedsCheck)(xx, Ex) || (0, vx.isOtherApiVersion)(xx) || null !== (Hx = xx.validation) && void 0 !== Hx && Hx.failedInGame) return xx;
      const cx = await hx(Ex, fx(), (0, rx.shippedPresetOf)(xx), (0, ox.z)());
      if (!cx) return xx;
      const Tx = !1 === (null === (Kx = xx.validation) || void 0 === Kx ? void 0 : Kx.ok) && !xx.validation.fromRecheck,
        px = {
          ...xx,
          validation: Tx ? cx : {
            ...cx,
            fromRecheck: !0
          }
        };
      return await (0, vx.replaceShaderPack)(xx, px, Ex) || console.warn("Didn't save the shader pack's validation result: the stored pack changed or couldn't be written"), px
    }

    function Zx(xx, Ex, Hx) {
      return {
        headerVersion: (0, vx.pageShaderPackValidationVersion)(xx),
        ok: 0 === Ex.length,
        errors: Ex.slice(0, fx),
        moreErrors: Math.max(0, Ex.length - fx),
        offInStrict: Hx.offInStrict,
        warnings: Hx.warnings
      }
    }
  },
  8978: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      A: () => vx,
      D: () => ox,
      G: () => Bx,
      K: () => Kx,
      M: () => hx,
      P: () => Tx,
      R: () => ax,
      T: () => px,
      W: () => cx,
      e: () => jx,
      i: () => Sx,
      j: () => Yx,
      n: () => Px,
      p: () => ux,
      q: () => Zx,
      s: () => tx,
      u: () => fx,
      w: () => rx,
      z: () => Rx
    });
    const Kx = ["forest", "desert", "water", "night", "cave"];
    const rx = {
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
      vx = ["popular", "updated", "newest"],
      Bx = 3,
      ox = 32,
      fx = 300;

    function cx(xx, Ex) {
      return xx.slice(0, Ex).replace(/[\uD800-\uDBFF]$/, "")
    }
    const Tx = 64,
      px = 512,
      hx = 18e5;

    function Px(xx) {
      const Ex = xx,
        Hx = null === Ex || void 0 === Ex ? void 0 : Ex.files;
      return "number" === typeof(null === Ex || void 0 === Ex ? void 0 : Ex.apiVersion) && "string" === typeof Ex.name && (null === Ex.author || "string" === typeof Ex.author) && (void 0 === Ex.keepCircleShadows || "boolean" === typeof Ex.keepCircleShadows) && "object" === typeof Hx && null !== Hx && Object.values(Hx).every((xx => "string" === typeof xx))
    }

    function Zx(xx, Ex) {
      return {
        apiVersion: Ex.apiVersion,
        name: xx.name,
        author: xx.ownerName,
        description: xx.description || null,
        keepCircleShadows: !0 === Ex.keepCircleShadows
      }
    }
    const jx = "Bloxdhub",
      Yx = "https://bloxdhub.com/shaders";

    function Sx(xx) {
      return `https://bloxdhub.com/workshop/${encodeURIComponent(xx)}`
    }
    const dx = "Screenshot generation failed.",
      Gx = "Its screenshots couldn't be generated:";

    function ux(xx) {
      var Ex;
      return xx === dx || null !== (Ex = null === xx || void 0 === xx ? void 0 : xx.startsWith(Gx)) && void 0 !== Ex && Ex
    }

    function ax(xx, Ex) {
      return `shaderPacks/${xx}/${Ex}.json`
    }

    function Rx(xx, Ex, Hx, Kx) {
      return null === Ex.renderId ? tx(xx, Ex.baselineVersion, Hx, Kx) : `${xx}/${function(xx,Ex,Hx,Kx){return`shaderPacks/${xx}/${Ex}/${Hx}-${Kx}.webp`}(Ex.packId,Ex.renderId,Hx,Kx)}`
    }

    function tx(xx, Ex, Hx, Kx) {
      return `${xx}/${function(xx,Ex,Hx){return`shaderPacks/baseline/${xx}/${Ex}-${Hx}.webp`}(Ex,Hx,Kx)}`
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);