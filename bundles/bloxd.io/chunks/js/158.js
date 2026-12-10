export const id = 158;
export const ids = [158];
export const modules = {
  45506: (ss, ws, Gs) => {
    Gs.r(ws), Gs.d(ws, {
      ShaderPackCategory: () => Ew
    });
    var us = Gs(67),
      ns = Gs(1733),
      cs = Gs(1389),
      Es = Gs(100),
      Ks = Gs(8875),
      bs = Gs(950),
      os = Gs(5156),
      Zs = Gs(8924),
      Us = Gs(8909),
      Ps = Gs(5180),
      xs = Gs(8917),
      qs = Gs(5185),
      ks = Gs(8810),
      Qs = Gs(7275),
      Ms = Gs(4546),
      ls = Gs(7314),
      Cs = Gs(5148);
    const ms = ["none", ...xs.SHADER_PACK_PRESETS, "custom"];

    function gs(ss) {
      return null === ss ? "none" : (0, xs.isShaderPackPreset)(ss.preset) ? ss.preset : "custom"
    }

    function rs(ss, ws) {
      return ss ? "checking" : !1 === ws ? "noWebGpu" : "unchecked"
    }

    function Ds(ss, ws) {
      const Gs = (0, Zs.storedPackOutcome)(ss, ws);
      return "none" !== Gs.kind || "noCompiler" === Gs.reason || "presetOff" === Gs.reason && null !== ss && null !== ws && (0, Zs.shaderPackNeedsCheck)(ss, ws)
    }
    var ys = Gs(1481);
    const Fs = {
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

    function zs(ss) {
      let {
        value: ws,
        onChange: Gs,
        busy: us,
        presetsDisabled: ns,
        onlyNone: cs,
        ownPackName: Es,
        t: Ks
      } = ss;
      const bs = ms.map((ss => {
        const ws = Fs[ss];
        return {
          value: ss,
          label: (0, ys.jsxs)(ys.Fragment, {
            children: [(0, ys.jsx)("span", {
              className: "ShaderPackChoiceTitle",
              children: Ks(ws.title)
            }), (0, ys.jsx)("span", {
              className: "ShaderPackChoiceSubtitle",
              children: "custom" === ss && null !== Es ? (0, ls.k)(Ks, "shaderPack:customSubtitlePack", {
                name: Es
              }) : Ks(ws.subtitle)
            })]
          }),
          disabled: us || cs && "none" !== ss || (0, xs.isShaderPackPreset)(ss) && ns
        }
      }));
      return (0, ys.jsx)(Ms.e, {
        className: "ShaderPackChoices",
        options: bs,
        value: ws,
        onChange: Gs,
        ariaLabel: Ks("settingsMenu:shaderPack")
      })
    }
    var Os = Gs(8863),
      Is = Gs(1826),
      es = Gs(1817),
      Bs = Gs(22),
      Hs = Gs(2309),
      Ts = Gs(1935),
      hs = Gs(110),
      Ss = Gs(37503);

    function ts() {
      const {
        gameState: ss
      } = (0, Bs.t)(["gameState"]);
      return "landingPage" === ss || "studio" === ss ? "inPlace" : Es.featureFlags.isOwnTopLevelSite ? "newTab" : "leaveGame"
    }

    function Rs() {
      const {
        pathname: ss,
        search: ws
      } = (0, Is.p)();
      return function() {
        let Gs = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : `${ss}${ws}`;
        (0, ks.K)(Gs), (0, Ts.c)()
      }
    }

    function Ws(ss) {
      const ws = Rs(),
        Gs = (0, es.useNavigatePreserveSearch)(),
        ns = (0, us.useRef)(!1);
      return us => {
        if ("newTab" !== ss) return "inPlace" === ss ? (ws(), void Gs(us)) : void(ns.current || (ns.current = !0, async function() {
          const ss = "shaderPackListing:leaveGameToBrowse";
          return Hs.gameBridge.latest("connectedGame").replay ? (0, Ss.d)(ss) : (0, Ss.g)(ss)
        }().then((ss => {
          ss && (ws("/"), Gs(us))
        })).finally((() => {
          ns.current = !1
        }))));
        window.open(hs.currentUrl.mergeSearchParamsInto(us), "_blank", "noopener")
      }
    }

    function Vs(ss) {
      let {
        to: ws,
        className: Gs,
        children: us
      } = ss;
      const ns = ts(),
        cs = Rs(),
        Es = Ws(ns);
      return "leaveGame" === ns ? (0, ys.jsx)("a", {
        className: Gs,
        role: "link",
        tabIndex: 0,
        "data-pad-focusable": !0,
        onClick: () => {
          Es(ws)
        },
        onKeyDown: ss => {
          "Enter" === ss.key && ss.target === ss.currentTarget && (ss.preventDefault(), Es(ws))
        },
        children: us
      }) : (0, ys.jsx)(es.LinkPreserveSearch, {
        to: ws,
        className: Gs,
        target: "newTab" === ns ? "_blank" : void 0,
        onClick: () => {
          "inPlace" === ns && cs()
        },
        children: us
      })
    }
    var Ls = Gs(1294),
      ps = Gs.n(Ls),
      vs = Gs(5165),
      Ys = Gs(1656),
      as = Gs(8854);
    const fs = {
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
      Ns = {
        failed: "shaderPack:statusFailedPreset",
        failedRecheck: "shaderPack:statusFailedRecheckPreset",
        unchecked: "shaderPack:statusUncheckedPreset",
        noWebGpu: "shaderPack:statusOffNoWebGpu"
      };

    function Xs(ss, ws, Gs) {
      const us = void 0 !== ws.preset ? Ns[ss] : void 0;
      return void 0 !== us ? us : "failed" === ss && Gs ? "shaderPack:notThisBrowser" : "failedRecheck" === ss && ws.listing ? "shaderPack:statusFailedRecheckListed" : fs[ss]
    }

    function As(ss) {
      var ws, Gs;
      let {
        stored: us,
        checking: ns,
        webGpuUsable: cs,
        changePending: Es,
        compiler: Ks,
        t: bs
      } = ss;
      const os = function(ss, ws, Gs, us, ns) {
          const cs = (0, Zs.storedPackOutcome)(ss, ns);
          return "none" === cs.kind ? "noCompiler" === cs.reason ? ws ? "checking" : "noCompiler" : "presetOff" === cs.reason ? (0, Zs.shaderPackNeedsCheck)(ss, ns) ? rs(ws, Gs) : "failedRecheck" : "otherApiVersion" === cs.reason ? "wrongApiVersion" : "failed" : (0, Cs.c)() ? "harnessBuild" : "blocked" === cs.kind ? (0, Zs.shaderPackNeedsCheck)(ss, ns) ? rs(ws, Gs) : "failedRecheck" : !1 === Gs ? "offNoWebGpu" : us ? "readyAfterReload" : "ready"
        }(us, ns, cs, Es, Ks),
        Ps = "failed" === os || "failedRecheck" === os,
        xs = Ps || "wrongApiVersion" === os || "noCompiler" === os,
        qs = "ready" === os || "readyAfterReload" === os,
        ks = qs ? us.validation.offInStrict : [],
        Qs = Ps ? (0, Us.d)(us.validation) : null,
        Ms = null !== (ws = null === Qs || void 0 === Qs ? void 0 : Qs.warnings) && void 0 !== ws ? ws : qs && null !== (Gs = us.validation.warnings) && void 0 !== Gs ? Gs : [];
      return (0, ys.jsxs)(ys.Fragment, {
        children: [(0, ys.jsxs)("div", {
          className: ps()("ShaderPackStatus", {
            Ready: "ready" === os,
            Failed: xs
          }),
          children: ["ready" === os && (0, ys.jsx)(Ys.e, {
            name: "circle-check"
          }), xs && (0, ys.jsx)(Ys.e, {
            name: "triangle-exclamation"
          }), "harnessBuild" === os ? (0, Cs.b)() : bs(Xs(os, us, !0 === (null === Qs || void 0 === Qs ? void 0 : Qs.forWarnings)), {
            packVersion: String(us.manifest.apiVersion),
            version: String(vs.e)
          })]
        }), Qs && (0, ys.jsx)(as.c, {
          diagnostics: Qs.errors,
          more: us.validation.moreErrors,
          t: bs
        }), (0, ys.jsx)(as.d, {
          className: "ShaderPackStatus OffInStrict",
          label: "shaderPack:offInStrict",
          diagnostics: ks,
          t: bs
        }), (0, ys.jsx)(as.d, {
          className: "ShaderPackStatus NotEveryBrowser",
          label: "shaderPack:notEveryBrowser",
          diagnostics: Ms,
          t: bs
        })]
      })
    }
    var ds = Gs(1781),
      is = Gs(1098);

    function sw(ss) {
      let {
        pack: ws,
        keptAside: Gs,
        removeDisabled: us,
        uL: cs,
        paused: Es,
        t: Ks,
        ...bs
      } = ss;
      const {
        name: os,
        author: Zs,
        description: Us
      } = ws.manifest;
      return (0, ys.jsxs)("div", {
        className: ps()("SettingBox ShaderPackSummary", {
          KeptAside: Gs
        }),
        children: [(0, ys.jsxs)("div", {
          className: "ShaderPackSummaryHeader",
          children: [(0, ys.jsxs)("div", {
            children: [(0, ys.jsx)("div", {
              className: "ShaderPackName",
              children: os
            }), Zs && (0, ys.jsx)("div", {
              className: "ShaderPackAuthor",
              children: (0, ls.k)(Ks, "shaderPack:byAuthor", {
                author: Zs
              })
            }), Us && (0, ys.jsx)("div", {
              className: "ShaderPackDescription",
              children: Us
            }), ws.listing && (0, ys.jsx)("div", {
              className: "ShaderPackAuthor",
              children: (0, ys.jsx)(Vs, {
                to: (0, ks.$)(ws.listing.packId),
                className: "ShaderPackListingLink",
                children: Ks("shaderPackListing:openPackPage")
              })
            })]
          }), (0, ys.jsx)(ns._, {
            disabled: us,
            onClick: cs,
            children: Ks("shaderPack:removePack")
          })]
        }), !Gs && !Es && (0, ys.jsx)(As, {
          stored: ws,
          t: Ks,
          ...bs
        })]
      })
    }
    var ww = Gs(37236),
      Gw = Gs(987);
    const uw = {
      none: "settings.shader_pack_preset.none",
      low: "settings.shader_pack_preset.low",
      high: "settings.shader_pack_preset.high",
      ultra: "settings.shader_pack_preset.ultra",
      custom: "settings.shader_pack_preset.custom"
    };

    function nw(ss) {
      return null !== ss && void 0 === ss.preset ? ss : null
    }

    function Ew(ss) {
      var ws;
      let {
        setApplySettingsCallback: Gs
      } = ss;
      const {
        t: Ms
      } = (0, cs.B)(), ls = Ws(ts()), [Cs, ms] = (0, us.useState)(null), [rs, Fs] = (0, us.useState)(null), [Is, es] = (0, us.useState)(null), [Bs, Hs] = (0, us.useState)(null), [Ts] = (0, us.useState)(bs.j), [hs, Ss] = (0, us.useState)(!1), [Rs, Ls] = (0, us.useState)(!0), [ps, vs] = (0, us.useState)(!1), Ys = (0, is.c)(), [as, fs] = (0, us.useState)(null), {
        loading: Ns,
        error: Xs,
        setError: Ew,
        onFiles: Jw
      } = (0, Os.c)((async ss => {
        const ws = await (0, Ks.loadPageShaderPackCompiler)();
        if (!ws) return void Ew(Ms("shaderPack:compilerUnavailable"));
        es(ws);
        const Gs = (0, Zs.toStoredShaderPack)(ss, await (0, Us.h)(ws, ss.files, !1));
        (0, qs.noteShaderPackChosen)(), await (0, Zs.saveShaderPack)(Gs, ws) ? (Fs(null), ms(Gs), Kw(Cs, Gs, ws)) : Ew(Ms("shaderPack:saveFailed"))
      }));

      function Kw(ss, ws, us) {
        (function(ss, ws, Gs, us) {
          return Gs || Ds(ss, us) || Ds(ws, us)
        })(ss, ws, (0, os.b)(), us) && ((0, os.c)(), Gs((() => Qs.n)))
      }
      async function jw(ss, ws) {
        Ls(!0), fs(ss), Ew(null), (0, qs.noteShaderPackChosen)();
        try {
          await ws()
        } catch (Gs) {
          console.error("Failed to change the shader pack", Gs), Ew(Ms("shaderPack:unexpectedError"))
        } finally {
          Ls(!1), fs(null)
        }
      }(0, us.useEffect)((() => {
        let ss = !1;
        return async function() {
          const ws = (0, Es.hasUsableWebGpuAdapter)(),
            [Gs, us] = await Promise.all([(0, Ps.c)(), (0, Zs.loadOwnShaderPack)()]);
          if (ss) return;
          ms(Gs), Fs(us), vs(!0), Ls(!1);
          const ns = null !== Gs ? (0, Ks.loadPageShaderPackCompiler)() : null,
            cs = await ws;
          if (ss) return;
          Hs(cs), !cs && Gw.B && (0, ww.h)(!0).then((ws => {
            ss || Ss(ws)
          }));
          const bs = await ns;
          if (ss) return;
          if (es(bs), null === Gs || null === bs) return;
          const os = await (0, xs.withCurrentPreset)(Gs, bs),
            qs = cs && !(0, is.c)() && (0, Zs.shaderPackNeedsCheck)(os, bs) ? await (0, Us.e)(os, bs) : os;
          ss || qs === Gs || ms((ss => ss === Gs ? qs : ss))
        }().catch((ws => {
          console.error("Failed to load the stored shader pack", ws), ss || Ew(Ms("shaderPack:unexpectedError"))
        })).finally((() => {
          ss || (Ls(!1), vs(!1))
        })), () => {
          ss = !0
        }
      }), []);
      const bw = null !== as && void 0 !== as ? as : Rs ? null : gs(Cs),
        ow = nw(Cs),
        Zw = null !== ow && void 0 !== ow ? ow : rs,
        Uw = {
          checking: ps,
          webGpuUsable: Bs,
          changePending: (0, os.b)(),
          compiler: Is,
          t: Ms
        };
      return (0, ys.jsxs)("div", {
        className: "ShaderPackCategory SettingsMenuRightInner",
        children: [(0, ys.jsx)("div", {
          className: "ShaderPackIntro",
          children: Ms("shaderPack:intro")
        }), (0, ys.jsx)(zs, {
          value: bw,
          onChange: function(ss) {
            const ws = gs(Cs);
            ss !== ws && ("custom" === ss && null === rs || (0, ds.reportAnalyticsClick)({
              id: uw[ss],
              value: ws
            }), "custom" !== ss ? function(ss) {
              jw(ss, (async () => {
                let ws = Is,
                  Gs = null;
                if ("none" !== ss) {
                  if (ws = await (0, Ks.loadPageShaderPackCompiler)(), !ws) return void Ew(Ms("shaderPack:compilerUnavailable"));
                  es(ws);
                  const us = await (0, xs.loadShaderPackPreset)(ss);
                  Gs = (0, xs.toStoredPreset)(us, await (0, Us.h)(ws, us.files, !0), ss)
                }
                if (!await (0, Zs.switchShaderPack)(Gs, ws)) return void Ew(Ms("shaderPack:saveFailed"));
                "low" === ss && (0, qs.noteLowPresetChosen)();
                const us = nw(Cs);
                null !== us && Fs(us), ms(Gs), Kw(Ys ? null : Cs, Gs, ws)
              }))
            }(ss) : null !== rs ? jw("custom", (async () => {
              const ss = null !== Is && void 0 !== Is ? Is : await (0, Ks.loadPageShaderPackCompiler)();
              es(ss);
              const ws = await (0, Zs.restoreOwnShaderPack)(ss);
              if (null !== ws) {
                if (Fs(null), ms(ws), Kw(Cs, ws, ss), Bs && null !== ss && (0, Zs.shaderPackNeedsCheck)(ws, ss)) {
                  vs(!0);
                  try {
                    const Gs = await (0, Us.e)(ws, ss);
                    ms((ss => ss === ws ? Gs : ss))
                  } finally {
                    vs(!1)
                  }
                }
              } else Ew(Ms("shaderPack:saveFailed"))
            })) : ls(ks.U))
          },
          busy: Rs || Ns,
          presetsDisabled: ps || !0 !== Bs,
          onlyNone: Ys,
          ownPackName: null !== (ws = null === Zw || void 0 === Zw ? void 0 : Zw.manifest.name) && void 0 !== ws ? ws : null,
          t: Ms
        }), Ys ? (0, ys.jsx)("div", {
          className: "SettingsBoxWarning",
          children: Ms(null !== Cs ? "shaderPack:pausedOnIosKept" : "shaderPack:pausedOnIos")
        }) : !1 === Bs && (0, ys.jsx)("div", {
          className: "SettingsBoxWarning",
          children: Ms(Ts ? "shaderPack:needsWebGpuDisabledUntilRestart" : hs ? "shaderPack:needsFullWebGpu" : "shaderPack:needsWebGpu")
        }), null !== Xs && (0, ys.jsxs)("div", {
          className: "ShaderPackCategoryError",
          children: [Ms("general:error"), ": ", Xs]
        }), (0, xs.isShaderPackPreset)(bw) && !Ys && (0, ys.jsx)("div", {
          className: "SettingBox ShaderPackSummary",
          children: (null === Cs || void 0 === Cs ? void 0 : Cs.preset) === bw && null === as ? (0, ys.jsx)(As, {
            stored: Cs,
            ...Uw
          }) : (0, ys.jsx)("div", {
            className: "ShaderPackStatus",
            children: Ms("shaderPack:statusChecking")
          })
        }), (0, ys.jsx)(Vs, {
          to: ks.U,
          className: "ShaderPackBrowseLink",
          children: (0, ys.jsx)(ns.q, {
            className: "ShaderPackBrowseButton",
            children: Ms("shaderPackListing:browse")
          })
        }), Zw && (0, ys.jsx)(sw, {
          pack: Zw,
          keptAside: null === ow,
          removeDisabled: Rs || Ns,
          uL: function() {
            return jw(null, (async () => {
              if (null === nw(Cs)) return await (0, Zs.forgetOwnShaderPack)(), void Fs(null);
              await (0, Zs.removeShaderPack)(), ms(null), Kw(Ys ? null : Cs, null, Is)
            }))
          },
          paused: Ys,
          ...Uw
        }), (0, ys.jsx)(Os.b, {
          busy: Rs || Ns || ps,
          disabled: Rs || Ns || ps || !0 !== Bs || Ys,
          onFiles: Jw
        })]
      })
    }
  },
  8854: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => Ks,
      d: () => bs
    });
    var us = Gs(1656),
      ns = Gs(7314),
      cs = Gs(1481);
    const Es = {
      strict: "shaderPack:variantStrict",
      nonStrict: "shaderPack:variantNonStrict",
      terrain: "shaderPack:variantTerrain",
      liquid: "shaderPack:variantLiquid",
      model: "shaderPack:variantModel",
      sky: "shaderPack:variantSky"
    };

    function Ks(ss) {
      let {
        diagnostics: ws,
        more: Gs = 0,
        t: us
      } = ss;
      return (0, cs.jsxs)("ul", {
        className: "ShaderPackDiagnostics",
        children: [ws.map(((ss, ws) => {
          const Gs = (0, ns.h)(ss),
            Ks = function(ss, ws) {
              const Gs = (0, ns.e)(null !== ss && void 0 !== ss ? ss : []);
              if (0 === Gs.length) return null;
              return Gs.map((ss => ss.map((ss => ws(Es[ss]))).join(", "))).join("; ")
            }(ss.variants, us);
          return (0, cs.jsxs)("li", {
            children: [Gs && (0, cs.jsx)("span", {
              className: "ShaderPackDiagnosticLocation",
              children: Gs
            }), ss.message, Ks && (0, cs.jsx)("span", {
              className: "ShaderPackDiagnosticVariants",
              children: us("shaderPack:onlyIn", {
                variants: Ks
              })
            })]
          }, ws)
        })), Gs > 0 && (0, cs.jsx)("li", {
          children: us("shaderPack:moreErrors", {
            count: String(Gs)
          })
        })]
      })
    }

    function bs(ss) {
      let {
        className: ws,
        label: Gs,
        diagnostics: ns,
        t: Es
      } = ss;
      return 0 === ns.length ? null : (0, cs.jsxs)(cs.Fragment, {
        children: [(0, cs.jsxs)("div", {
          className: ws,
          children: [(0, cs.jsx)(us.e, {
            name: "triangle-exclamation"
          }), " ", Es(Gs)]
        }), (0, cs.jsx)(Ks, {
          diagnostics: ns,
          t: Es
        })]
      })
    }
  },
  8863: (ss, ws, Gs) => {
    Gs.d(ws, {
      b: () => ks,
      c: () => Qs
    });
    var us = Gs(67),
      ns = Gs(1294),
      cs = Gs.n(ns),
      Es = Gs(7242),
      Ks = Gs(1749),
      bs = Gs(1656),
      os = Gs(1389),
      Zs = Gs(8871),
      Us = Gs(5506),
      Ps = Gs(7314),
      xs = Gs(7322),
      qs = Gs(1481);

    function ks(ss) {
      let {
        busy: ws,
        disabled: Gs,
        onFiles: us
      } = ss;
      const {
        t: ns
      } = (0, os.B)(), {
        getRootProps: Zs,
        getInputProps: Us,
        isDragActive: Ps,
        open: ks
      } = (0, Es.c)({
        onDrop: us,
        noClick: !0,
        noKeyboard: !0,
        useFsAccessApi: !1,
        disabled: Gs
      });
      return (0, qs.jsxs)("div", {
        ...Zs({
          className: cs()("ShaderPackDropZone", {
            ActiveDrag: Ps,
            Disabled: Gs
          })
        }),
        children: [(0, qs.jsx)("input", {
          ...Us({
            webkitdirectory: "true"
          })
        }), ws && (0, qs.jsx)(Ks.d, {}), !ws && (0, qs.jsxs)(qs.Fragment, {
          children: [(0, qs.jsx)("div", {
            className: "ShaderPackDropZoneIcon",
            children: (0, qs.jsx)(bs.e, {
              name: "up-from-bracket"
            })
          }), (0, qs.jsx)("div", {
            className: "ShaderPackDropZoneInstructions",
            children: ns((0, xs.e)() ? "shaderPack:dropHere" : "shaderPack:chooseZipInstructions")
          }), (0, qs.jsx)(xs.d, {
            disabled: Gs,
            openFolderPicker: ks,
            onFiles: us
          })]
        })]
      })
    }

    function Qs(ss) {
      const {
        t: ws
      } = (0, os.B)(), [Gs, ns] = (0, us.useState)(!1), [cs, Es] = (0, us.useState)(null), Ks = (0, us.useRef)(!1);
      return {
        loading: Gs,
        error: cs,
        setError: Es,
        onFiles: async function(Gs) {
          if (!Ks.current) {
            Ks.current = !0, ns(!0), Es(null);
            try {
              await ss(await (0, Zs.d)(Gs))
            } catch (us) {
              us instanceof Us.e ? Es((0, Ps.k)(ws, us.translationKey, us.params)) : (console.error("Failed to load the shader pack", us), Es(ws("shaderPack:unexpectedError")))
            } finally {
              Ks.current = !1, ns(!1)
            }
          }
        }
      }
    }
  },
  8810: (ss, ws, Gs) => {
    Gs.d(ws, {
      $: () => bs,
      A: () => qs,
      E: () => Ms,
      G: () => Os,
      K: () => Zs,
      L: () => es,
      O: () => ks,
      R: () => Ws,
      T: () => ts,
      U: () => Es,
      Y: () => Rs,
      b: () => ls,
      bb: () => Ks,
      cb: () => hs,
      f: () => Fs,
      gb: () => Ss,
      h: () => Qs,
      j: () => Ps,
      kb: () => Cs,
      lb: () => Is,
      m: () => Us,
      p: () => Bs,
      s: () => xs,
      u: () => Hs,
      x: () => Vs
    });
    var us = Gs(8819),
      ns = Gs(676),
      cs = Gs(6382);
    const Es = "/shader-packs",
      Ks = `${Es}/publish`;

    function bs(ss) {
      return `${Es}/${encodeURIComponent(ss)}`
    }
    let os = null;

    function Zs(ss) {
      os = ss
    }

    function Us() {
      return os
    }

    function Ps() {
      os = null
    }

    function xs(ss) {
      return ss.playerHasRank("developer") || ss.playerHasRank("admin")
    }
    const qs = ["terrain", "water", "models", "sky", "sunShadows", "strict"],
      ks = {
        terrain: "shaderPackListing:filterTerrain",
        water: "shaderPackListing:filterWater",
        models: "shaderPackListing:filterModels",
        sky: "shaderPackListing:filterSky",
        sunShadows: "shaderPackListing:filterShadows",
        strict: "shaderPackListing:filterAllGames"
      };

    function Qs(ss, ws) {
      return ss.withFeatures.includes(ws) ? "with" : ss.withoutFeatures.includes(ws) ? "without" : null
    }

    function Ms(ss) {
      return null === ss ? "with" : "with" === ss ? "without" : null
    }

    function ls(ss) {
      return "with" === ss ? "only" : null === ss ? "include" : void 0
    }

    function Cs(ss, ws) {
      const Gs = Qs(ss, ws),
        us = ss => ss.filter((ss => ss !== ws));
      return {
        withFeatures: null === Gs ? [...ss.withFeatures, ws] : us(ss.withFeatures),
        withoutFeatures: "with" === Gs ? [...ss.withoutFeatures, ws] : us(ss.withoutFeatures)
      }
    }
    const ms = "section",
      gs = "sort",
      rs = "filters",
      Ds = "q",
      ys = "banned",
      Fs = "popular",
      zs = "strict";

    function Os(ss) {
      var ws, Gs, ns;
      const Es = ss.get(ms),
        Ks = (null !== (ws = ss.get(rs)) && void 0 !== ws ? ws : zs).split(","),
        bs = ss.get(ys);
      return {
        section: "favourites" === Es || "mine" === Es ? Es : "explore",
        sort: null !== (Gs = us.y.find((ws => ws === ss.get(gs)))) && void 0 !== Gs ? Gs : Fs,
        withFeatures: qs.filter((ss => Ks.includes(ss) && !Ks.includes(`-${ss}`))),
        withoutFeatures: qs.filter((ss => Ks.includes(`-${ss}`))),
        searchQuery: (null === (ns = ss.get(Ds)) || void 0 === ns ? void 0 : ns.slice(0, us.J)) || null,
        pageNumber: (0, cs.g)(ss.get(cs.c)),
        banned: "only" === bs ? "with" : "include" === bs ? null : "without"
      }
    }

    function Is(ss, ws) {
      var Gs;
      const us = Ts(ws);
      (0, cs.h)(ss, ms, "explore" === ws.section ? null : ws.section), (0, cs.h)(ss, gs, ws.sort === Fs ? null : ws.sort), (0, cs.h)(ss, rs, us === zs ? null : us), (0, cs.h)(ss, Ds, ws.searchQuery), (0, cs.h)(ss, ys, null !== (Gs = ls(ws.banned)) && void 0 !== Gs ? Gs : null), (0, cs.i)(ss, ws.pageNumber)
    }

    function es(ss) {
      const ws = new URLSearchParams;
      return Is(ws, {
        section: "explore",
        sort: Fs,
        withFeatures: "strict" === ss ? [ss] : [ss, "strict"],
        withoutFeatures: [],
        searchQuery: null,
        pageNumber: 1,
        banned: "without"
      }), `${Es}?${ws.toString()}`
    }

    function Bs(ss) {
      return Ts(ss) === zs
    }

    function Hs(ss) {
      return null !== ss.searchQuery || "with" === ss.banned || Ts(ss) !== zs
    }

    function Ts(ss) {
      return qs.flatMap((ws => {
        const Gs = Qs(ss, ws);
        return "with" === Gs ? [ws] : "without" === Gs ? [`-${ws}`] : []
      })).join(",")
    }
    const hs = {
        popular: "shaderPackListing:sortPopular",
        updated: "shaderPackListing:sortUpdated",
        newest: "shaderPackListing:sortNewest"
      },
      Ss = {
        forest: "shaderPackListing:viewForest",
        desert: "shaderPackListing:viewDesert",
        water: "shaderPackListing:viewWater",
        night: "shaderPackListing:viewNight",
        cave: "shaderPackListing:viewCave"
      };

    function ts(ss) {
      return Math.round(100 * Math.max(0, 1 - 1 / ss))
    }

    function Rs(ss, ws, Gs, ns) {
      const cs = [];
      ss.isBanned && cs.push({
        tone: "warning",
        text: ns("shaderPackListing:ownerBanned"),
        detail: null
      });
      const {
        pending: Es
      } = ss;
      if (null === ss.brokenError || Es && !Es.error || cs.push({
          tone: "warning",
          text: ns("shaderPackListing:ownerBroken"),
          detail: ss.brokenError
        }), null !== Es && void 0 !== Es && Es.error) cs.push({
        tone: "warning",
        text: ns(ws ? "shaderPackListing:ownerUpdateFailed" : "shaderPackListing:ownerFirstFailed"),
        detail: (0, us.m)(Es.error) ? null : Es.error
      });
      else if (Es) {
        const ss = null === Es.renderNotBefore ? 0 : Es.renderNotBefore - Gs,
          us = String(Math.ceil(ss / 6e4)),
          Ks = ns(ws ? ss > 0 ? "shaderPackListing:ownerUpdateWaiting" : "shaderPackListing:ownerUpdateSoon" : ss > 0 ? "shaderPackListing:ownerFirstWaiting" : "shaderPackListing:ownerFirstSoon", {
            minutes: us
          });
        cs.push({
          tone: "info",
          text: Ks,
          detail: null
        })
      }
      return ss.listed || cs.push({
        tone: "info",
        text: ns("shaderPackListing:ownerUnlisted"),
        detail: null
      }), cs
    }

    function Ws(ss) {
      return Math.max(1, Math.round(ss / 1024))
    }

    function Vs(ss, ws, Gs) {
      return ss instanceof ns.c && ss.errorMessageForUser ? ss.errorMessageForUser : ws(Gs)
    }
  },
  8819: (ss, ws, Gs) => {
    Gs.d(ws, {
      A: () => Ks,
      D: () => Es,
      E: () => us,
      G: () => Ps,
      J: () => Zs,
      K: () => gs,
      M: () => Us,
      Q: () => os,
      e: () => ks,
      g: () => Ms,
      i: () => Qs,
      l: () => xs,
      m: () => ms,
      p: () => qs,
      r: () => Ds,
      s: () => bs,
      u: () => ns,
      v: () => rs,
      y: () => cs
    });
    const us = ["forest", "desert", "water", "night", "cave"];
    const ns = {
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
      cs = ["popular", "updated", "newest"],
      Es = 3,
      Ks = 32,
      bs = 300;

    function os(ss, ws) {
      return ss.slice(0, ws).replace(/[\uD800-\uDBFF]$/, "")
    }
    const Zs = 64,
      Us = 512,
      Ps = 18e5;

    function xs(ss) {
      const ws = ss,
        Gs = null === ws || void 0 === ws ? void 0 : ws.files;
      return "number" === typeof(null === ws || void 0 === ws ? void 0 : ws.apiVersion) && "string" === typeof ws.name && (null === ws.author || "string" === typeof ws.author) && (void 0 === ws.keepCircleShadows || "boolean" === typeof ws.keepCircleShadows) && "object" === typeof Gs && null !== Gs && Object.values(Gs).every((ss => "string" === typeof ss))
    }

    function qs(ss, ws) {
      return {
        apiVersion: ws.apiVersion,
        name: ss.name,
        author: ss.ownerName,
        description: ss.description || null,
        keepCircleShadows: !0 === ws.keepCircleShadows
      }
    }
    const ks = "Bloxdhub",
      Qs = "https://bloxdhub.com/shaders";

    function Ms(ss) {
      return `https://bloxdhub.com/workshop/${encodeURIComponent(ss)}`
    }
    const ls = "Screenshot generation failed.",
      Cs = "Its screenshots couldn't be generated:";

    function ms(ss) {
      var ws;
      return ss === ls || null !== (ws = null === ss || void 0 === ss ? void 0 : ss.startsWith(Cs)) && void 0 !== ws && ws
    }

    function gs(ss, ws) {
      return `shaderPacks/${ss}/${ws}.json`
    }

    function rs(ss, ws, Gs, us) {
      return null === ws.renderId ? Ds(ss, ws.baselineVersion, Gs, us) : `${ss}/${function(ss,ws,Gs,us){return`shaderPacks/${ss}/${ws}/${Gs}-${us}.webp`}(ws.packId,ws.renderId,Gs,us)}`
    }

    function Ds(ss, ws, Gs, us) {
      return `${ss}/${function(ss,ws,Gs){return`shaderPacks/baseline/${ss}/${ws}-${Gs}.webp`}(ws,Gs,us)}`
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);