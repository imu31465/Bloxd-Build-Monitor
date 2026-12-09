export const id = 158;
export const ids = [158];
export const modules = {
  45865: (tt, pt, ht) => {
    ht.r(pt), ht.d(pt, {
      ShaderPackCategory: () => Rp
    });
    var Lt = ht(64),
      Rt = ht(1762),
      At = ht(1418),
      bt = ht(97),
      Ut = ht(8993),
      Gt = ht(983),
      et = ht(5200),
      kt = ht(9026),
      mt = ht(9016),
      Tt = ht(5215),
      Ot = ht(9023),
      rt = ht(5224),
      ft = ht(8947),
      Kt = ht(7327),
      it = ht(4587),
      qt = ht(7360),
      ot = ht(5195);
    const It = ["none", ...Ot.SHADER_PACK_PRESETS, "custom"];

    function Qt(tt) {
      return null === tt ? "none" : (0, Ot.isShaderPackPreset)(tt.preset) ? tt.preset : "custom"
    }

    function Yt(tt, pt) {
      return tt ? "checking" : !1 === pt ? "noWebGpu" : "unchecked"
    }

    function Bt(tt, pt) {
      const ht = (0, kt.storedPackOutcome)(tt, pt);
      return "none" !== ht.kind || "noCompiler" === ht.reason || "presetOff" === ht.reason && null !== tt && null !== pt && (0, kt.shaderPackNeedsCheck)(tt, pt)
    }
    var Dt = ht(1504);
    const Mt = {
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

    function Ct(tt) {
      let {
        value: pt,
        onChange: ht,
        busy: Lt,
        presetsDisabled: Rt,
        onlyNone: At,
        ownPackName: bt,
        t: Ut
      } = tt;
      const Gt = It.map((tt => {
        const pt = Mt[tt];
        return {
          value: tt,
          label: (0, Dt.jsxs)(Dt.Fragment, {
            children: [(0, Dt.jsx)("span", {
              className: "ShaderPackChoiceTitle",
              children: Ut(pt.title)
            }), (0, Dt.jsx)("span", {
              className: "ShaderPackChoiceSubtitle",
              children: "custom" === tt && null !== bt ? (0, qt.i)(Ut, "shaderPack:customSubtitlePack", {
                name: bt
              }) : Ut(pt.subtitle)
            })]
          }),
          disabled: Lt || At && "none" !== tt || (0, Ot.isShaderPackPreset)(tt) && Rt
        }
      }));
      return (0, Dt.jsx)(it.c, {
        className: "ShaderPackChoices",
        options: Gt,
        value: pt,
        onChange: ht,
        ariaLabel: Ut("settingsMenu:shaderPack")
      })
    }
    var jt = ht(8982),
      lt = ht(1857),
      Xt = ht(1847),
      st = ht(22),
      dt = ht(2391),
      Wt = ht(1982),
      ut = ht(111),
      Pt = ht(37594);

    function gt() {
      const {
        gameState: tt
      } = (0, st.l)(["gameState"]);
      return "landingPage" === tt || "studio" === tt ? "inPlace" : bt.featureFlags.isOwnTopLevelSite ? "newTab" : "leaveGame"
    }

    function Ft() {
      const {
        pathname: tt,
        search: pt
      } = (0, lt.p)();
      return function() {
        let ht = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : `${tt}${pt}`;
        (0, ft.D)(ht), (0, Wt.d)()
      }
    }

    function nt(tt) {
      const pt = Ft(),
        ht = (0, Xt.useNavigatePreserveSearch)(),
        Rt = (0, Lt.useRef)(!1);
      return Lt => {
        if ("newTab" !== tt) return "inPlace" === tt ? (pt(), void ht(Lt)) : void(Rt.current || (Rt.current = !0, async function() {
          const tt = "shaderPackListing:leaveGameToBrowse";
          return dt.gameBridge.latest("connectedGame").replay ? (0, Pt.c)(tt) : (0, Pt.f)(tt)
        }().then((tt => {
          tt && (pt("/"), ht(Lt))
        })).finally((() => {
          Rt.current = !1
        }))));
        window.open(ut.currentUrl.mergeSearchParamsInto(Lt), "_blank", "noopener")
      }
    }

    function vt(tt) {
      let {
        to: pt,
        className: ht,
        children: Lt
      } = tt;
      const Rt = gt(),
        At = Ft(),
        bt = nt(Rt);
      return "leaveGame" === Rt ? (0, Dt.jsx)("a", {
        className: ht,
        role: "link",
        tabIndex: 0,
        "data-pad-focusable": !0,
        onClick: () => {
          bt(pt)
        },
        onKeyDown: tt => {
          "Enter" === tt.key && tt.target === tt.currentTarget && (tt.preventDefault(), bt(pt))
        },
        children: Lt
      }) : (0, Dt.jsx)(Xt.LinkPreserveSearch, {
        to: pt,
        className: ht,
        target: "newTab" === Rt ? "_blank" : void 0,
        onClick: () => {
          "inPlace" === Rt && At()
        },
        children: Lt
      })
    }
    var Zt = ht(1330),
      yt = ht.n(Zt),
      Nt = ht(5203),
      wt = ht(1679),
      xt = ht(8979);
    const Ht = {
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
      Vt = {
        failed: "shaderPack:statusFailedPreset",
        failedRecheck: "shaderPack:statusFailedRecheckPreset",
        unchecked: "shaderPack:statusUncheckedPreset",
        noWebGpu: "shaderPack:statusOffNoWebGpu"
      };

    function ct(tt, pt, ht) {
      const Lt = void 0 !== pt.preset ? Vt[tt] : void 0;
      return void 0 !== Lt ? Lt : "failed" === tt && ht ? "shaderPack:notThisBrowser" : "failedRecheck" === tt && pt.listing ? "shaderPack:statusFailedRecheckListed" : Ht[tt]
    }

    function zt(tt) {
      var pt, ht;
      let {
        stored: Lt,
        checking: Rt,
        webGpuUsable: At,
        changePending: bt,
        compiler: Ut,
        t: Gt
      } = tt;
      const et = function(tt, pt, ht, Lt, Rt) {
          const At = (0, kt.storedPackOutcome)(tt, Rt);
          return "none" === At.kind ? "noCompiler" === At.reason ? pt ? "checking" : "noCompiler" : "presetOff" === At.reason ? (0, kt.shaderPackNeedsCheck)(tt, Rt) ? Yt(pt, ht) : "failedRecheck" : "otherApiVersion" === At.reason ? "wrongApiVersion" : "failed" : (0, ot.g)() ? "harnessBuild" : "blocked" === At.kind ? (0, kt.shaderPackNeedsCheck)(tt, Rt) ? Yt(pt, ht) : "failedRecheck" : !1 === ht ? "offNoWebGpu" : Lt ? "readyAfterReload" : "ready"
        }(Lt, Rt, At, bt, Ut),
        Tt = "failed" === et || "failedRecheck" === et,
        Ot = Tt || "wrongApiVersion" === et || "noCompiler" === et,
        rt = "ready" === et || "readyAfterReload" === et,
        ft = rt ? Lt.validation.offInStrict : [],
        Kt = Tt ? (0, mt.c)(Lt.validation) : null,
        it = null !== (pt = null === Kt || void 0 === Kt ? void 0 : Kt.warnings) && void 0 !== pt ? pt : rt && null !== (ht = Lt.validation.warnings) && void 0 !== ht ? ht : [];
      return (0, Dt.jsxs)(Dt.Fragment, {
        children: [(0, Dt.jsxs)("div", {
          className: yt()("ShaderPackStatus", {
            Ready: "ready" === et,
            Failed: Ot
          }),
          children: ["ready" === et && (0, Dt.jsx)(wt.e, {
            name: "circle-check"
          }), Ot && (0, Dt.jsx)(wt.e, {
            name: "triangle-exclamation"
          }), "harnessBuild" === et ? (0, ot.e)() : Gt(ct(et, Lt, !0 === (null === Kt || void 0 === Kt ? void 0 : Kt.forWarnings)), {
            packVersion: String(Lt.manifest.apiVersion),
            version: String(Nt.b)
          })]
        }), Kt && (0, Dt.jsx)(xt.d, {
          diagnostics: Kt.errors,
          more: Lt.validation.moreErrors,
          t: Gt
        }), (0, Dt.jsx)(xt.e, {
          className: "ShaderPackStatus OffInStrict",
          label: "shaderPack:offInStrict",
          diagnostics: ft,
          t: Gt
        }), (0, Dt.jsx)(xt.e, {
          className: "ShaderPackStatus NotEveryBrowser",
          label: "shaderPack:notEveryBrowser",
          diagnostics: it,
          t: Gt
        })]
      })
    }
    var Et = ht(1797),
      St = ht(1095);

    function Jt(tt) {
      let {
        pack: pt,
        keptAside: ht,
        removeDisabled: Lt,
        tV: At,
        paused: bt,
        t: Ut,
        ...Gt
      } = tt;
      const {
        name: et,
        author: kt,
        description: mt
      } = pt.manifest;
      return (0, Dt.jsxs)("div", {
        className: yt()("SettingBox ShaderPackSummary", {
          KeptAside: ht
        }),
        children: [(0, Dt.jsxs)("div", {
          className: "ShaderPackSummaryHeader",
          children: [(0, Dt.jsxs)("div", {
            children: [(0, Dt.jsx)("div", {
              className: "ShaderPackName",
              children: et
            }), kt && (0, Dt.jsx)("div", {
              className: "ShaderPackAuthor",
              children: (0, qt.i)(Ut, "shaderPack:byAuthor", {
                author: kt
              })
            }), mt && (0, Dt.jsx)("div", {
              className: "ShaderPackDescription",
              children: mt
            }), pt.listing && (0, Dt.jsx)("div", {
              className: "ShaderPackAuthor",
              children: (0, Dt.jsx)(vt, {
                to: (0, ft.V)(pt.listing.packId),
                className: "ShaderPackListingLink",
                children: Ut("shaderPackListing:openPackPage")
              })
            })]
          }), (0, Dt.jsx)(Rt.N, {
            disabled: Lt,
            onClick: At,
            children: Ut("shaderPack:removePack")
          })]
        }), !ht && !bt && (0, Dt.jsx)(zt, {
          stored: pt,
          t: Ut,
          ...Gt
        })]
      })
    }
    var tp = ht(37369),
      pp = ht(1026);
    const hp = {
      none: "settings.shader_pack_preset.none",
      low: "settings.shader_pack_preset.low",
      high: "settings.shader_pack_preset.high",
      ultra: "settings.shader_pack_preset.ultra",
      custom: "settings.shader_pack_preset.custom"
    };

    function Lp(tt) {
      return null !== tt && void 0 === tt.preset ? tt : null
    }

    function Rp(tt) {
      var pt;
      let {
        setApplySettingsCallback: ht
      } = tt;
      const {
        t: it
      } = (0, At.A)(), qt = nt(gt()), [ot, It] = (0, Lt.useState)(null), [Yt, Mt] = (0, Lt.useState)(null), [lt, Xt] = (0, Lt.useState)(null), [st, dt] = (0, Lt.useState)(null), [Wt] = (0, Lt.useState)(Gt.k), [ut, Pt] = (0, Lt.useState)(!1), [Ft, Zt] = (0, Lt.useState)(!0), [yt, Nt] = (0, Lt.useState)(!1), wt = (0, St.e)(), [xt, Ht] = (0, Lt.useState)(null), {
        loading: Vt,
        error: ct,
        setError: Rp,
        onFiles: Ap
      } = (0, jt.e)((async tt => {
        const pt = await (0, Ut.loadPageShaderPackCompiler)();
        if (!pt) return void Rp(it("shaderPack:compilerUnavailable"));
        Xt(pt);
        const ht = (0, kt.toStoredShaderPack)(tt, await (0, mt.h)(pt, tt.files, !1));
        (0, rt.noteShaderPackChosen)(), await (0, kt.saveShaderPack)(ht, pt) ? (Mt(null), It(ht), bp(ot, ht, pt)) : Rp(it("shaderPack:saveFailed"))
      }));

      function bp(tt, pt, Lt) {
        (function(tt, pt, ht, Lt) {
          return ht || Bt(tt, Lt) || Bt(pt, Lt)
        })(tt, pt, (0, et.c)(), Lt) && ((0, et.d)(), ht((() => Kt.n)))
      }
      async function Up(tt, pt) {
        Zt(!0), Ht(tt), Rp(null), (0, rt.noteShaderPackChosen)();
        try {
          await pt()
        } catch (ht) {
          console.error("Failed to change the shader pack", ht), Rp(it("shaderPack:unexpectedError"))
        } finally {
          Zt(!1), Ht(null)
        }
      }(0, Lt.useEffect)((() => {
        let tt = !1;
        return async function() {
          const pt = (0, bt.hasUsableWebGpuAdapter)(),
            [ht, Lt] = await Promise.all([(0, Tt.d)(), (0, kt.loadOwnShaderPack)()]);
          if (tt) return;
          It(ht), Mt(Lt), Nt(!0), Zt(!1);
          const Rt = null !== ht ? (0, Ut.loadPageShaderPackCompiler)() : null,
            At = await pt;
          if (tt) return;
          dt(At), !At && pp.A && (0, tp.f)(!0).then((pt => {
            tt || Pt(pt)
          }));
          const Gt = await Rt;
          if (tt) return;
          if (Xt(Gt), null === ht || null === Gt) return;
          const et = await (0, Ot.withCurrentPreset)(ht, Gt),
            rt = At && !(0, St.e)() && (0, kt.shaderPackNeedsCheck)(et, Gt) ? await (0, mt.g)(et, Gt) : et;
          tt || rt === ht || It((tt => tt === ht ? rt : tt))
        }().catch((pt => {
          console.error("Failed to load the stored shader pack", pt), tt || Rp(it("shaderPack:unexpectedError"))
        })).finally((() => {
          tt || (Zt(!1), Nt(!1))
        })), () => {
          tt = !0
        }
      }), []);
      const Gp = null !== xt && void 0 !== xt ? xt : Ft ? null : Qt(ot),
        ep = Lp(ot),
        kp = null !== ep && void 0 !== ep ? ep : Yt,
        mp = {
          checking: yt,
          webGpuUsable: st,
          changePending: (0, et.c)(),
          compiler: lt,
          t: it
        };
      return (0, Dt.jsxs)("div", {
        className: "ShaderPackCategory SettingsMenuRightInner",
        children: [(0, Dt.jsx)("div", {
          className: "ShaderPackIntro",
          children: it("shaderPack:intro")
        }), (0, Dt.jsx)(Ct, {
          value: Gp,
          onChange: function(tt) {
            const pt = Qt(ot);
            tt !== pt && ("custom" === tt && null === Yt || (0, Et.reportAnalyticsClick)({
              id: hp[tt],
              value: pt
            }), "custom" !== tt ? function(tt) {
              Up(tt, (async () => {
                let pt = lt,
                  ht = null;
                if ("none" !== tt) {
                  if (pt = await (0, Ut.loadPageShaderPackCompiler)(), !pt) return void Rp(it("shaderPack:compilerUnavailable"));
                  Xt(pt);
                  const Lt = await (0, Ot.loadShaderPackPreset)(tt);
                  ht = (0, Ot.toStoredPreset)(Lt, await (0, mt.h)(pt, Lt.files, !0), tt)
                }
                if (!await (0, kt.switchShaderPack)(ht, pt)) return void Rp(it("shaderPack:saveFailed"));
                "low" === tt && (0, rt.noteLowPresetChosen)();
                const Lt = Lp(ot);
                null !== Lt && Mt(Lt), It(ht), bp(wt ? null : ot, ht, pt)
              }))
            }(tt) : null !== Yt ? Up("custom", (async () => {
              const tt = null !== lt && void 0 !== lt ? lt : await (0, Ut.loadPageShaderPackCompiler)();
              Xt(tt);
              const pt = await (0, kt.restoreOwnShaderPack)(tt);
              if (null !== pt) {
                if (Mt(null), It(pt), bp(ot, pt, tt), st && null !== tt && (0, kt.shaderPackNeedsCheck)(pt, tt)) {
                  Nt(!0);
                  try {
                    const ht = await (0, mt.g)(pt, tt);
                    It((tt => tt === pt ? ht : tt))
                  } finally {
                    Nt(!1)
                  }
                }
              } else Rp(it("shaderPack:saveFailed"))
            })) : qt(ft.Q))
          },
          busy: Ft || Vt,
          presetsDisabled: yt || !0 !== st,
          onlyNone: wt,
          ownPackName: null !== (pt = null === kp || void 0 === kp ? void 0 : kp.manifest.name) && void 0 !== pt ? pt : null,
          t: it
        }), wt ? (0, Dt.jsx)("div", {
          className: "SettingsBoxWarning",
          children: it(null !== ot ? "shaderPack:pausedOnIosKept" : "shaderPack:pausedOnIos")
        }) : !1 === st && (0, Dt.jsx)("div", {
          className: "SettingsBoxWarning",
          children: it(Wt ? "shaderPack:needsWebGpuDisabledUntilRestart" : ut ? "shaderPack:needsFullWebGpu" : "shaderPack:needsWebGpu")
        }), null !== ct && (0, Dt.jsxs)("div", {
          className: "ShaderPackCategoryError",
          children: [it("general:error"), ": ", ct]
        }), (0, Ot.isShaderPackPreset)(Gp) && !wt && (0, Dt.jsx)("div", {
          className: "SettingBox ShaderPackSummary",
          children: (null === ot || void 0 === ot ? void 0 : ot.preset) === Gp && null === xt ? (0, Dt.jsx)(zt, {
            stored: ot,
            ...mp
          }) : (0, Dt.jsx)("div", {
            className: "ShaderPackStatus",
            children: it("shaderPack:statusChecking")
          })
        }), (0, Dt.jsx)(vt, {
          to: ft.Q,
          className: "ShaderPackBrowseLink",
          children: (0, Dt.jsx)(Rt.m, {
            className: "ShaderPackBrowseButton",
            children: it("shaderPackListing:browse")
          })
        }), kp && (0, Dt.jsx)(Jt, {
          pack: kp,
          keptAside: null === ep,
          removeDisabled: Ft || Vt,
          tV: function() {
            return Up(null, (async () => {
              if (null === Lp(ot)) return await (0, kt.forgetOwnShaderPack)(), void Mt(null);
              await (0, kt.removeShaderPack)(), It(null), bp(wt ? null : ot, null, lt)
            }))
          },
          paused: wt,
          ...mp
        }), (0, Dt.jsx)(jt.b, {
          busy: Ft || Vt || yt,
          disabled: Ft || Vt || yt || !0 !== st || wt,
          onFiles: Ap
        })]
      })
    }
  },
  8979: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => Ut,
      e: () => Gt
    });
    var Lt = ht(1679),
      Rt = ht(7360),
      At = ht(1504);
    const bt = {
      strict: "shaderPack:variantStrict",
      nonStrict: "shaderPack:variantNonStrict",
      terrain: "shaderPack:variantTerrain",
      liquid: "shaderPack:variantLiquid",
      model: "shaderPack:variantModel",
      sky: "shaderPack:variantSky"
    };

    function Ut(tt) {
      let {
        diagnostics: pt,
        more: ht = 0,
        t: Lt
      } = tt;
      return (0, At.jsxs)("ul", {
        className: "ShaderPackDiagnostics",
        children: [pt.map(((tt, pt) => {
          const ht = (0, Rt.g)(tt),
            Ut = function(tt, pt) {
              const ht = (0, Rt.e)(null !== tt && void 0 !== tt ? tt : []);
              if (0 === ht.length) return null;
              return ht.map((tt => tt.map((tt => pt(bt[tt]))).join(", "))).join("; ")
            }(tt.variants, Lt);
          return (0, At.jsxs)("li", {
            children: [ht && (0, At.jsx)("span", {
              className: "ShaderPackDiagnosticLocation",
              children: ht
            }), tt.message, Ut && (0, At.jsx)("span", {
              className: "ShaderPackDiagnosticVariants",
              children: Lt("shaderPack:onlyIn", {
                variants: Ut
              })
            })]
          }, pt)
        })), ht > 0 && (0, At.jsx)("li", {
          children: Lt("shaderPack:moreErrors", {
            count: String(ht)
          })
        })]
      })
    }

    function Gt(tt) {
      let {
        className: pt,
        label: ht,
        diagnostics: Rt,
        t: bt
      } = tt;
      return 0 === Rt.length ? null : (0, At.jsxs)(At.Fragment, {
        children: [(0, At.jsxs)("div", {
          className: pt,
          children: [(0, At.jsx)(Lt.e, {
            name: "triangle-exclamation"
          }), " ", bt(ht)]
        }), (0, At.jsx)(Ut, {
          diagnostics: Rt,
          t: bt
        })]
      })
    }
  },
  8982: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => ft,
      e: () => Kt
    });
    var Lt = ht(64),
      Rt = ht(1330),
      At = ht.n(Rt),
      bt = ht(7298),
      Ut = ht(1771),
      Gt = ht(1679),
      et = ht(1418),
      kt = ht(8985),
      mt = ht(5549),
      Tt = ht(7360),
      Ot = ht(7362),
      rt = ht(1504);

    function ft(tt) {
      let {
        busy: pt,
        disabled: ht,
        onFiles: Lt
      } = tt;
      const {
        t: Rt
      } = (0, et.A)(), {
        getRootProps: kt,
        getInputProps: mt,
        isDragActive: Tt,
        open: ft
      } = (0, bt.d)({
        onDrop: Lt,
        noClick: !0,
        noKeyboard: !0,
        useFsAccessApi: !1,
        disabled: ht
      });
      return (0, rt.jsxs)("div", {
        ...kt({
          className: At()("ShaderPackDropZone", {
            ActiveDrag: Tt,
            Disabled: ht
          })
        }),
        children: [(0, rt.jsx)("input", {
          ...mt({
            webkitdirectory: "true"
          })
        }), pt && (0, rt.jsx)(Ut.b, {}), !pt && (0, rt.jsxs)(rt.Fragment, {
          children: [(0, rt.jsx)("div", {
            className: "ShaderPackDropZoneIcon",
            children: (0, rt.jsx)(Gt.e, {
              name: "up-from-bracket"
            })
          }), (0, rt.jsx)("div", {
            className: "ShaderPackDropZoneInstructions",
            children: Rt((0, Ot.f)() ? "shaderPack:dropHere" : "shaderPack:chooseZipInstructions")
          }), (0, rt.jsx)(Ot.c, {
            disabled: ht,
            openFolderPicker: ft,
            onFiles: Lt
          })]
        })]
      })
    }

    function Kt(tt) {
      const {
        t: pt
      } = (0, et.A)(), [ht, Rt] = (0, Lt.useState)(!1), [At, bt] = (0, Lt.useState)(null), Ut = (0, Lt.useRef)(!1);
      return {
        loading: ht,
        error: At,
        setError: bt,
        onFiles: async function(ht) {
          if (!Ut.current) {
            Ut.current = !0, Rt(!0), bt(null);
            try {
              await tt(await (0, kt.e)(ht))
            } catch (Lt) {
              Lt instanceof mt.c ? bt((0, Tt.i)(pt, Lt.translationKey, Lt.params)) : (console.error("Failed to load the shader pack", Lt), bt(pt("shaderPack:unexpectedError")))
            } finally {
              Ut.current = !1, Rt(!1)
            }
          }
        }
      }
    }
  },
  8947: (tt, pt, ht) => {
    ht.d(pt, {
      D: () => kt,
      G: () => Xt,
      I: () => ft,
      K: () => nt,
      N: () => gt,
      Q: () => bt,
      R: () => Ft,
      V: () => Gt,
      W: () => Ut,
      _: () => ut,
      cb: () => Pt,
      d: () => qt,
      f: () => Mt,
      fb: () => ot,
      h: () => Kt,
      ib: () => lt,
      j: () => Tt,
      m: () => mt,
      p: () => st,
      t: () => Ot,
      u: () => dt,
      v: () => vt,
      w: () => rt,
      x: () => it,
      z: () => jt
    });
    var Lt = ht(8950),
      Rt = ht(707),
      At = ht(6486);
    const bt = "/shader-packs",
      Ut = `${bt}/publish`;

    function Gt(tt) {
      return `${bt}/${encodeURIComponent(tt)}`
    }
    let et = null;

    function kt(tt) {
      et = tt
    }

    function mt() {
      return et
    }

    function Tt() {
      et = null
    }

    function Ot(tt) {
      return tt.playerHasRank("developer") || tt.playerHasRank("admin")
    }
    const rt = ["terrain", "water", "models", "sky", "sunShadows", "strict"],
      ft = {
        terrain: "shaderPackListing:filterTerrain",
        water: "shaderPackListing:filterWater",
        models: "shaderPackListing:filterModels",
        sky: "shaderPackListing:filterSky",
        sunShadows: "shaderPackListing:filterShadows",
        strict: "shaderPackListing:filterAllGames"
      };

    function Kt(tt, pt) {
      return tt.withFeatures.includes(pt) ? "with" : tt.withoutFeatures.includes(pt) ? "without" : null
    }

    function it(tt) {
      return null === tt ? "with" : "with" === tt ? "without" : null
    }

    function qt(tt) {
      return "with" === tt ? "only" : null === tt ? "include" : void 0
    }

    function ot(tt, pt) {
      const ht = Kt(tt, pt),
        Lt = tt => tt.filter((tt => tt !== pt));
      return {
        withFeatures: null === ht ? [...tt.withFeatures, pt] : Lt(tt.withFeatures),
        withoutFeatures: "with" === ht ? [...tt.withoutFeatures, pt] : Lt(tt.withoutFeatures)
      }
    }
    const It = "section",
      Qt = "sort",
      Yt = "filters",
      Bt = "q",
      Dt = "banned",
      Mt = "popular",
      Ct = "strict";

    function jt(tt) {
      var pt, ht, Rt;
      const bt = tt.get(It),
        Ut = (null !== (pt = tt.get(Yt)) && void 0 !== pt ? pt : Ct).split(","),
        Gt = tt.get(Dt);
      return {
        section: "favourites" === bt || "mine" === bt ? bt : "explore",
        sort: null !== (ht = Lt.v.find((pt => pt === tt.get(Qt)))) && void 0 !== ht ? ht : Mt,
        withFeatures: rt.filter((tt => Ut.includes(tt) && !Ut.includes(`-${tt}`))),
        withoutFeatures: rt.filter((tt => Ut.includes(`-${tt}`))),
        searchQuery: (null === (Rt = tt.get(Bt)) || void 0 === Rt ? void 0 : Rt.slice(0, Lt.L)) || null,
        pageNumber: (0, At.f)(tt.get(At.b)),
        banned: "only" === Gt ? "with" : "include" === Gt ? null : "without"
      }
    }

    function lt(tt, pt) {
      var ht;
      const Lt = Wt(pt);
      (0, At.h)(tt, It, "explore" === pt.section ? null : pt.section), (0, At.h)(tt, Qt, pt.sort === Mt ? null : pt.sort), (0, At.h)(tt, Yt, Lt === Ct ? null : Lt), (0, At.h)(tt, Bt, pt.searchQuery), (0, At.h)(tt, Dt, null !== (ht = qt(pt.banned)) && void 0 !== ht ? ht : null), (0, At.k)(tt, pt.pageNumber)
    }

    function Xt(tt) {
      const pt = new URLSearchParams;
      return lt(pt, {
        section: "explore",
        sort: Mt,
        withFeatures: "strict" === tt ? [tt] : [tt, "strict"],
        withoutFeatures: [],
        searchQuery: null,
        pageNumber: 1,
        banned: "without"
      }), `${bt}?${pt.toString()}`
    }

    function st(tt) {
      return Wt(tt) === Ct
    }

    function dt(tt) {
      return null !== tt.searchQuery || "with" === tt.banned || Wt(tt) !== Ct
    }

    function Wt(tt) {
      return rt.flatMap((pt => {
        const ht = Kt(tt, pt);
        return "with" === ht ? [pt] : "without" === ht ? [`-${pt}`] : []
      })).join(",")
    }
    const ut = {
        popular: "shaderPackListing:sortPopular",
        updated: "shaderPackListing:sortUpdated",
        newest: "shaderPackListing:sortNewest"
      },
      Pt = {
        forest: "shaderPackListing:viewForest",
        desert: "shaderPackListing:viewDesert",
        water: "shaderPackListing:viewWater",
        night: "shaderPackListing:viewNight",
        cave: "shaderPackListing:viewCave"
      };

    function gt(tt) {
      return Math.round(100 * Math.max(0, 1 - 1 / tt))
    }

    function Ft(tt, pt, ht, Rt) {
      const At = [];
      tt.isBanned && At.push({
        tone: "warning",
        text: Rt("shaderPackListing:ownerBanned"),
        detail: null
      });
      const {
        pending: bt
      } = tt;
      if (null === tt.brokenError || bt && !bt.error || At.push({
          tone: "warning",
          text: Rt("shaderPackListing:ownerBroken"),
          detail: tt.brokenError
        }), null !== bt && void 0 !== bt && bt.error) At.push({
        tone: "warning",
        text: Rt(pt ? "shaderPackListing:ownerUpdateFailed" : "shaderPackListing:ownerFirstFailed"),
        detail: (0, Lt.k)(bt.error) ? null : bt.error
      });
      else if (bt) {
        const tt = null === bt.renderNotBefore ? 0 : bt.renderNotBefore - ht,
          Lt = String(Math.ceil(tt / 6e4)),
          Ut = Rt(pt ? tt > 0 ? "shaderPackListing:ownerUpdateWaiting" : "shaderPackListing:ownerUpdateSoon" : tt > 0 ? "shaderPackListing:ownerFirstWaiting" : "shaderPackListing:ownerFirstSoon", {
            minutes: Lt
          });
        At.push({
          tone: "info",
          text: Ut,
          detail: null
        })
      }
      return tt.listed || At.push({
        tone: "info",
        text: Rt("shaderPackListing:ownerUnlisted"),
        detail: null
      }), At
    }

    function nt(tt) {
      return Math.max(1, Math.round(tt / 1024))
    }

    function vt(tt, pt, ht) {
      return tt instanceof Rt.b && tt.errorMessageForUser ? tt.errorMessageForUser : pt(ht)
    }
  },
  8950: (tt, pt, ht) => {
    ht.d(pt, {
      B: () => bt,
      F: () => Lt,
      I: () => Tt,
      L: () => kt,
      P: () => Qt,
      Q: () => mt,
      R: () => et,
      b: () => ft,
      c: () => it,
      g: () => Kt,
      h: () => Ot,
      k: () => It,
      o: () => rt,
      q: () => Bt,
      s: () => Gt,
      t: () => Rt,
      u: () => Yt,
      v: () => At,
      z: () => Ut
    });
    const Lt = ["forest", "desert", "water", "night", "cave"];
    const Rt = {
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
      At = ["popular", "updated", "newest"],
      bt = 3,
      Ut = 32,
      Gt = 300;

    function et(tt, pt) {
      return tt.slice(0, pt).replace(/[\uD800-\uDBFF]$/, "")
    }
    const kt = 64,
      mt = 512,
      Tt = 18e5;

    function Ot(tt) {
      const pt = tt,
        ht = null === pt || void 0 === pt ? void 0 : pt.files;
      return "number" === typeof(null === pt || void 0 === pt ? void 0 : pt.apiVersion) && "string" === typeof pt.name && (null === pt.author || "string" === typeof pt.author) && (void 0 === pt.keepCircleShadows || "boolean" === typeof pt.keepCircleShadows) && "object" === typeof ht && null !== ht && Object.values(ht).every((tt => "string" === typeof tt))
    }

    function rt(tt, pt) {
      return {
        apiVersion: pt.apiVersion,
        name: tt.name,
        author: tt.ownerName,
        description: tt.description || null,
        keepCircleShadows: !0 === pt.keepCircleShadows
      }
    }
    const ft = "Bloxdhub",
      Kt = "https://bloxdhub.com/shaders";

    function it(tt) {
      return `https://bloxdhub.com/workshop/${encodeURIComponent(tt)}`
    }
    const qt = "Screenshot generation failed.",
      ot = "Its screenshots couldn't be generated:";

    function It(tt) {
      var pt;
      return tt === qt || null !== (pt = null === tt || void 0 === tt ? void 0 : tt.startsWith(ot)) && void 0 !== pt && pt
    }

    function Qt(tt, pt) {
      return `shaderPacks/${tt}/${pt}.json`
    }

    function Yt(tt, pt, ht, Lt) {
      return null === pt.renderId ? Bt(tt, pt.baselineVersion, ht, Lt) : `${tt}/${function(tt,pt,ht,Lt){return`shaderPacks/${tt}/${pt}/${ht}-${Lt}.webp`}(pt.packId,pt.renderId,ht,Lt)}`
    }

    function Bt(tt, pt, ht, Lt) {
      return `${tt}/${function(tt,pt,ht){return`shaderPacks/baseline/${tt}/${pt}-${ht}.webp`}(pt,ht,Lt)}`
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);