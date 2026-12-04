export const id = 152;
export const ids = [152];
export const modules = {
  44791: (ss, ds, xs) => {
    xs.r(ds), xs.d(ds, {
      ShaderPackCategory: () => sj
    });
    var fs = xs(66),
      Bs = xs(1774),
      Gs = xs(1418),
      Ys = xs(117),
      Xs = xs(8393),
      rs = xs(976),
      Es = xs(4500),
      qs = xs(8428),
      Ns = xs(8416),
      Ks = xs(4523),
      ws = xs(8421),
      Ls = xs(4530),
      Vs = xs(8329),
      Fs = xs(6799),
      is = xs(4846),
      Os = xs(6841),
      ps = xs(4497);
    const us = ["none", ...ws.SHADER_PACK_PRESETS, "custom"];

    function gs(ss) {
      return null === ss ? "none" : (0, ws.isShaderPackPreset)(ss.preset) ? ss.preset : "custom"
    }

    function es(ss, ds) {
      return ss ? "checking" : !1 === ds ? "noWebGpu" : "unchecked"
    }

    function Rs(ss, ds) {
      const xs = (0, qs.storedPackOutcome)(ss, ds);
      return "none" !== xs.kind || "noCompiler" === xs.reason || "presetOff" === xs.reason && null !== ss && null !== ds && (0, qs.shaderPackNeedsCheck)(ss, ds)
    }
    var Ss = xs(1518);
    const bs = {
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

    function Ws(ss) {
      let {
        value: ds,
        onChange: xs,
        busy: fs,
        presetsDisabled: Bs,
        onlyNone: Gs,
        ownPackName: Ys,
        t: Xs
      } = ss;
      const rs = us.map((ss => {
        const ds = bs[ss];
        return {
          value: ss,
          label: (0, Ss.jsxs)(Ss.Fragment, {
            children: [(0, Ss.jsx)("span", {
              className: "ShaderPackChoiceTitle",
              children: Xs(ds.title)
            }), (0, Ss.jsx)("span", {
              className: "ShaderPackChoiceSubtitle",
              children: "custom" === ss && null !== Ys ? (0, Os.j)(Xs, "shaderPack:customSubtitlePack", {
                name: Ys
              }) : Xs(ds.subtitle)
            })]
          }),
          disabled: fs || Gs && "none" !== ss || (0, ws.isShaderPackPreset)(ss) && Bs
        }
      }));
      return (0, Ss.jsx)(is.d, {
        className: "ShaderPackChoices",
        options: rs,
        value: ds,
        onChange: xs,
        ariaLabel: Xs("settingsMenu:shaderPack")
      })
    }
    var cs = xs(8382),
      Hs = xs(1861),
      vs = xs(1852),
      Us = xs(16),
      Ts = xs(1956),
      ys = xs(131);

    function Zs() {
      const {
        gameState: ss
      } = (0, Us.o)(["gameState"]);
      return "landingPage" !== ss && "studio" !== ss
    }

    function Cs() {
      const {
        pathname: ss,
        search: ds
      } = (0, Hs.v)();
      return () => {
        (0, Vs.K)(`${ss}${ds}`), (0, Ts.f)()
      }
    }

    function As(ss) {
      let {
        to: ds,
        className: xs,
        children: fs
      } = ss;
      const Bs = Zs(),
        Gs = Cs();
      return (0, Ss.jsx)(vs.LinkPreserveSearch, {
        to: ds,
        className: xs,
        target: Bs ? "_blank" : void 0,
        onClick: () => {
          Bs || Gs()
        },
        children: fs
      })
    }
    var zs = xs(1311),
      as = xs.n(zs),
      ls = xs(4507),
      os = xs(1676),
      ms = xs(8378);
    const Is = {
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
      Qs = {
        failed: "shaderPack:statusFailedPreset",
        failedRecheck: "shaderPack:statusFailedRecheckPreset",
        unchecked: "shaderPack:statusUncheckedPreset",
        noWebGpu: "shaderPack:statusOffNoWebGpu"
      };

    function ks(ss, ds, xs) {
      const fs = void 0 !== ds.preset ? Qs[ss] : void 0;
      return void 0 !== fs ? fs : "failed" === ss && xs ? "shaderPack:notThisBrowser" : "failedRecheck" === ss && ds.listing ? "shaderPack:statusFailedRecheckListed" : Is[ss]
    }

    function Ps(ss) {
      var ds, xs;
      let {
        stored: fs,
        checking: Bs,
        webGpuUsable: Gs,
        changePending: Ys,
        compiler: Xs,
        t: rs
      } = ss;
      const Es = function(ss, ds, xs, fs, Bs) {
          const Gs = (0, qs.storedPackOutcome)(ss, Bs);
          return "none" === Gs.kind ? "noCompiler" === Gs.reason ? ds ? "checking" : "noCompiler" : "presetOff" === Gs.reason ? (0, qs.shaderPackNeedsCheck)(ss, Bs) ? es(ds, xs) : "failedRecheck" : "otherApiVersion" === Gs.reason ? "wrongApiVersion" : "failed" : (0, ps.f)() ? "harnessBuild" : "blocked" === Gs.kind ? (0, qs.shaderPackNeedsCheck)(ss, Bs) ? es(ds, xs) : "failedRecheck" : !1 === xs ? "offNoWebGpu" : fs ? "readyAfterReload" : "ready"
        }(fs, Bs, Gs, Ys, Xs),
        Ks = "failed" === Es || "failedRecheck" === Es,
        ws = Ks || "wrongApiVersion" === Es || "noCompiler" === Es,
        Ls = "ready" === Es || "readyAfterReload" === Es,
        Vs = Ls ? fs.validation.offInStrict : [],
        Fs = Ks ? (0, Ns.e)(fs.validation) : null,
        is = null !== (ds = null === Fs || void 0 === Fs ? void 0 : Fs.warnings) && void 0 !== ds ? ds : Ls && null !== (xs = fs.validation.warnings) && void 0 !== xs ? xs : [];
      return (0, Ss.jsxs)(Ss.Fragment, {
        children: [(0, Ss.jsxs)("div", {
          className: as()("ShaderPackStatus", {
            Ready: "ready" === Es,
            Failed: ws
          }),
          children: ["ready" === Es && (0, Ss.jsx)(os.e, {
            name: "circle-check"
          }), ws && (0, Ss.jsx)(os.e, {
            name: "triangle-exclamation"
          }), "harnessBuild" === Es ? (0, ps.e)() : rs(ks(Es, fs, !0 === (null === Fs || void 0 === Fs ? void 0 : Fs.forWarnings)), {
            packVersion: String(fs.manifest.apiVersion),
            version: String(ls.b)
          })]
        }), Fs && (0, Ss.jsx)(ms.b, {
          diagnostics: Fs.errors,
          more: fs.validation.moreErrors,
          t: rs
        }), (0, Ss.jsx)(ms.f, {
          className: "ShaderPackStatus OffInStrict",
          label: "shaderPack:offInStrict",
          diagnostics: Vs,
          t: rs
        }), (0, Ss.jsx)(ms.f, {
          className: "ShaderPackStatus NotEveryBrowser",
          label: "shaderPack:notEveryBrowser",
          diagnostics: is,
          t: rs
        })]
      })
    }
    var ns = xs(1807),
      Ms = xs(1115);

    function ts(ss) {
      let {
        pack: ds,
        keptAside: xs,
        removeDisabled: fs,
        rD: Gs,
        paused: Ys,
        t: Xs,
        ...rs
      } = ss;
      const {
        name: Es,
        author: qs,
        description: Ns
      } = ds.manifest;
      return (0, Ss.jsxs)("div", {
        className: as()("SettingBox ShaderPackSummary", {
          KeptAside: xs
        }),
        children: [(0, Ss.jsxs)("div", {
          className: "ShaderPackSummaryHeader",
          children: [(0, Ss.jsxs)("div", {
            children: [(0, Ss.jsx)("div", {
              className: "ShaderPackName",
              children: Es
            }), qs && (0, Ss.jsx)("div", {
              className: "ShaderPackAuthor",
              children: (0, Os.j)(Xs, "shaderPack:byAuthor", {
                author: qs
              })
            }), Ns && (0, Ss.jsx)("div", {
              className: "ShaderPackDescription",
              children: Ns
            }), ds.listing && (0, Ss.jsx)("div", {
              className: "ShaderPackAuthor",
              children: (0, Ss.jsx)(As, {
                to: (0, Vs.$)(ds.listing.packId),
                className: "ShaderPackListingLink",
                children: Xs("shaderPackListing:openPackPage")
              })
            })]
          }), (0, Ss.jsx)(Bs.S, {
            disabled: fs,
            onClick: Gs,
            children: Xs("shaderPack:removePack")
          })]
        }), !xs && !Ys && (0, Ss.jsx)(Ps, {
          stored: ds,
          t: Xs,
          ...rs
        })]
      })
    }
    const hs = {
      none: "settings.shader_pack_preset.none",
      low: "settings.shader_pack_preset.low",
      high: "settings.shader_pack_preset.high",
      ultra: "settings.shader_pack_preset.ultra",
      custom: "settings.shader_pack_preset.custom"
    };

    function Ds(ss) {
      return null !== ss && void 0 === ss.preset ? ss : null
    }

    function sj(ss) {
      var ds;
      let {
        setApplySettingsCallback: xs
      } = ss;
      const {
        t: is
      } = (0, Gs.I)(), Os = function() {
        const ss = Zs(),
          ds = Cs(),
          xs = (0, vs.useNavigatePreserveSearch)();
        return fs => {
          ss ? window.open(ys.currentUrl.mergeSearchParamsInto(fs), "_blank", "noopener") : (ds(), xs(fs))
        }
      }(), [ps, us] = (0, fs.useState)(null), [es, bs] = (0, fs.useState)(null), [Hs, Us] = (0, fs.useState)(null), [Ts, zs] = (0, fs.useState)(null), [as] = (0, fs.useState)(rs.h), [ls, os] = (0, fs.useState)(!0), [ms, Is] = (0, fs.useState)(!1), Qs = (0, Ms.b)(), [ks, sj] = (0, fs.useState)(null), {
        loading: jj,
        error: dj,
        setError: xj,
        onFiles: fj
      } = (0, cs.i)((async ss => {
        const ds = await (0, Xs.loadPageShaderPackCompiler)();
        if (!ds) return void xj(is("shaderPack:compilerUnavailable"));
        Us(ds);
        const xs = (0, qs.toStoredShaderPack)(ss, await (0, Ns.i)(ds, ss.files, !1));
        (0, Ls.noteShaderPackChosen)(), await (0, qs.saveShaderPack)(xs, ds) ? (bs(null), us(xs), Jj(ps, xs, ds)) : xj(is("shaderPack:saveFailed"))
      }));

      function Jj(ss, ds, fs) {
        (function(ss, ds, xs, fs) {
          return xs || Rs(ss, fs) || Rs(ds, fs)
        })(ss, ds, (0, Es.d)(), fs) && ((0, Es.h)(), xs((() => Fs.o)))
      }
      async function Bj(ss, ds) {
        os(!0), sj(ss), xj(null), (0, Ls.noteShaderPackChosen)();
        try {
          await ds()
        } catch (xs) {
          console.error("Failed to change the shader pack", xs), xj(is("shaderPack:unexpectedError"))
        } finally {
          os(!1), sj(null)
        }
      }(0, fs.useEffect)((() => {
        let ss = !1;
        return async function() {
          const ds = (0, Ys.hasUsableWebGpuAdapter)(),
            [xs, fs] = await Promise.all([(0, Ks.f)(), (0, qs.loadOwnShaderPack)()]);
          if (ss) return;
          us(xs), bs(fs), Is(!0), os(!1);
          const Bs = null !== xs ? (0, Xs.loadPageShaderPackCompiler)() : null,
            Gs = await ds;
          if (ss) return;
          zs(Gs);
          const rs = await Bs;
          if (ss) return;
          if (Us(rs), null === xs || null === rs) return;
          const Es = await (0, ws.withCurrentPreset)(xs, rs),
            Ls = Gs && !(0, Ms.b)() && (0, qs.shaderPackNeedsCheck)(Es, rs) ? await (0, Ns.f)(Es, rs) : Es;
          ss || Ls === xs || us((ss => ss === xs ? Ls : ss))
        }().catch((ds => {
          console.error("Failed to load the stored shader pack", ds), ss || xj(is("shaderPack:unexpectedError"))
        })).finally((() => {
          ss || (os(!1), Is(!1))
        })), () => {
          ss = !0
        }
      }), []);
      const Gj = null !== ks && void 0 !== ks ? ks : ls ? null : gs(ps),
        Yj = Ds(ps),
        Xj = null !== Yj && void 0 !== Yj ? Yj : es,
        rj = {
          checking: ms,
          webGpuUsable: Ts,
          changePending: (0, Es.d)(),
          compiler: Hs,
          t: is
        };
      return (0, Ss.jsxs)("div", {
        className: "ShaderPackCategory SettingsMenuRightInner",
        children: [(0, Ss.jsx)("div", {
          className: "ShaderPackIntro",
          children: is("shaderPack:intro")
        }), (0, Ss.jsx)(Ws, {
          value: Gj,
          onChange: function(ss) {
            const ds = gs(ps);
            ss !== ds && ("custom" === ss && null === es || (0, ns.reportAnalyticsClick)({
              id: hs[ss],
              value: ds
            }), "custom" !== ss ? function(ss) {
              Bj(ss, (async () => {
                let ds = Hs,
                  xs = null;
                if ("none" !== ss) {
                  if (ds = await (0, Xs.loadPageShaderPackCompiler)(), !ds) return void xj(is("shaderPack:compilerUnavailable"));
                  Us(ds);
                  const fs = await (0, ws.loadShaderPackPreset)(ss);
                  xs = (0, ws.toStoredPreset)(fs, await (0, Ns.i)(ds, fs.files, !0), ss)
                }
                if (!await (0, qs.switchShaderPack)(xs, ds)) return void xj(is("shaderPack:saveFailed"));
                const fs = Ds(ps);
                null !== fs && bs(fs), us(xs), Jj(Qs ? null : ps, xs, ds)
              }))
            }(ss) : null !== es ? Bj("custom", (async () => {
              const ss = null !== Hs && void 0 !== Hs ? Hs : await (0, Xs.loadPageShaderPackCompiler)();
              Us(ss);
              const ds = await (0, qs.restoreOwnShaderPack)(ss);
              if (null !== ds) {
                if (bs(null), us(ds), Jj(ps, ds, ss), Ts && null !== ss && (0, qs.shaderPackNeedsCheck)(ds, ss)) {
                  Is(!0);
                  try {
                    const xs = await (0, Ns.f)(ds, ss);
                    us((ss => ss === ds ? xs : ss))
                  } finally {
                    Is(!1)
                  }
                }
              } else xj(is("shaderPack:saveFailed"))
            })) : Os(Vs.W))
          },
          busy: ls || jj,
          presetsDisabled: ms || !0 !== Ts,
          onlyNone: Qs,
          ownPackName: null !== (ds = null === Xj || void 0 === Xj ? void 0 : Xj.manifest.name) && void 0 !== ds ? ds : null,
          t: is
        }), Qs ? (0, Ss.jsx)("div", {
          className: "SettingsBoxWarning",
          children: is(null !== ps ? "shaderPack:pausedOnIosKept" : "shaderPack:pausedOnIos")
        }) : !1 === Ts && (0, Ss.jsx)("div", {
          className: "SettingsBoxWarning",
          children: is(as ? "shaderPack:needsWebGpuDisabledUntilRestart" : "shaderPack:needsWebGpu")
        }), null !== dj && (0, Ss.jsxs)("div", {
          className: "ShaderPackCategoryError",
          children: [is("general:error"), ": ", dj]
        }), (0, ws.isShaderPackPreset)(Gj) && !Qs && (0, Ss.jsx)("div", {
          className: "SettingBox ShaderPackSummary",
          children: (null === ps || void 0 === ps ? void 0 : ps.preset) === Gj && null === ks ? (0, Ss.jsx)(Ps, {
            stored: ps,
            ...rj
          }) : (0, Ss.jsx)("div", {
            className: "ShaderPackStatus",
            children: is("shaderPack:statusChecking")
          })
        }), (0, Ss.jsx)(As, {
          to: Vs.W,
          className: "ShaderPackBrowseLink",
          children: (0, Ss.jsx)(Bs.l, {
            className: "ShaderPackBrowseButton",
            children: is("shaderPackListing:browse")
          })
        }), Xj && (0, Ss.jsx)(ts, {
          pack: Xj,
          keptAside: null === Yj,
          removeDisabled: ls || jj,
          rD: function() {
            return Bj(null, (async () => {
              if (null === Ds(ps)) return await (0, qs.forgetOwnShaderPack)(), void bs(null);
              await (0, qs.removeShaderPack)(), us(null), Jj(Qs ? null : ps, null, Hs)
            }))
          },
          paused: Qs,
          ...rj
        }), (0, Ss.jsx)(cs.e, {
          busy: ls || jj || ms,
          disabled: ls || jj || ms || !0 !== Ts || Qs,
          onFiles: fj
        })]
      })
    }
  },
  8378: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => Xs,
      f: () => rs
    });
    var fs = xs(1676),
      Bs = xs(6841),
      Gs = xs(1518);
    const Ys = {
      strict: "shaderPack:variantStrict",
      nonStrict: "shaderPack:variantNonStrict",
      terrain: "shaderPack:variantTerrain",
      liquid: "shaderPack:variantLiquid",
      model: "shaderPack:variantModel",
      sky: "shaderPack:variantSky"
    };

    function Xs(ss) {
      let {
        diagnostics: ds,
        more: xs = 0,
        t: fs
      } = ss;
      return (0, Gs.jsxs)("ul", {
        className: "ShaderPackDiagnostics",
        children: [ds.map(((ss, ds) => {
          const xs = (0, Bs.g)(ss),
            Xs = function(ss, ds) {
              const xs = (0, Bs.e)(null !== ss && void 0 !== ss ? ss : []);
              if (0 === xs.length) return null;
              return xs.map((ss => ss.map((ss => ds(Ys[ss]))).join(", "))).join("; ")
            }(ss.variants, fs);
          return (0, Gs.jsxs)("li", {
            children: [xs && (0, Gs.jsx)("span", {
              className: "ShaderPackDiagnosticLocation",
              children: xs
            }), ss.message, Xs && (0, Gs.jsx)("span", {
              className: "ShaderPackDiagnosticVariants",
              children: fs("shaderPack:onlyIn", {
                variants: Xs
              })
            })]
          }, ds)
        })), xs > 0 && (0, Gs.jsx)("li", {
          children: fs("shaderPack:moreErrors", {
            count: String(xs)
          })
        })]
      })
    }

    function rs(ss) {
      let {
        className: ds,
        label: xs,
        diagnostics: Bs,
        t: Ys
      } = ss;
      return 0 === Bs.length ? null : (0, Gs.jsxs)(Gs.Fragment, {
        children: [(0, Gs.jsxs)("div", {
          className: ds,
          children: [(0, Gs.jsx)(fs.e, {
            name: "triangle-exclamation"
          }), " ", Ys(xs)]
        }), (0, Gs.jsx)(Xs, {
          diagnostics: Bs,
          t: Ys
        })]
      })
    }
  },
  8382: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => Vs,
      i: () => Fs
    });
    var fs = xs(66),
      Bs = xs(1311),
      Gs = xs.n(Bs),
      Ys = xs(6764),
      Xs = xs(1787),
      rs = xs(1676),
      Es = xs(1418),
      qs = xs(8388),
      Ns = xs(5054),
      Ks = xs(6841),
      ws = xs(6843),
      Ls = xs(1518);

    function Vs(ss) {
      let {
        busy: ds,
        disabled: xs,
        onFiles: fs
      } = ss;
      const {
        t: Bs
      } = (0, Es.I)(), {
        getRootProps: qs,
        getInputProps: Ns,
        isDragActive: Ks,
        open: Vs
      } = (0, Ys.d)({
        onDrop: fs,
        noClick: !0,
        noKeyboard: !0,
        useFsAccessApi: !1,
        disabled: xs
      });
      return (0, Ls.jsxs)("div", {
        ...qs({
          className: Gs()("ShaderPackDropZone", {
            ActiveDrag: Ks,
            Disabled: xs
          })
        }),
        children: [(0, Ls.jsx)("input", {
          ...Ns({
            webkitdirectory: "true"
          })
        }), ds && (0, Ls.jsx)(Xs.d, {}), !ds && (0, Ls.jsxs)(Ls.Fragment, {
          children: [(0, Ls.jsx)("div", {
            className: "ShaderPackDropZoneIcon",
            children: (0, Ls.jsx)(rs.e, {
              name: "up-from-bracket"
            })
          }), (0, Ls.jsx)("div", {
            className: "ShaderPackDropZoneInstructions",
            children: Bs((0, ws.f)() ? "shaderPack:dropHere" : "shaderPack:chooseZipInstructions")
          }), (0, Ls.jsx)(ws.b, {
            disabled: xs,
            openFolderPicker: Vs,
            onFiles: fs
          })]
        })]
      })
    }

    function Fs(ss) {
      const {
        t: ds
      } = (0, Es.I)(), [xs, Bs] = (0, fs.useState)(!1), [Gs, Ys] = (0, fs.useState)(null), Xs = (0, fs.useRef)(!1);
      return {
        loading: xs,
        error: Gs,
        setError: Ys,
        onFiles: async function(xs) {
          if (!Xs.current) {
            Xs.current = !0, Bs(!0), Ys(null);
            try {
              await ss(await (0, qs.e)(xs))
            } catch (fs) {
              fs instanceof Ns.d ? Ys((0, Ks.j)(ds, fs.translationKey, fs.params)) : (console.error("Failed to load the shader pack", fs), Ys(ds("shaderPack:unexpectedError")))
            } finally {
              Xs.current = !1, Bs(!1)
            }
          }
        }
      }
    }
  },
  8329: (ss, ds, xs) => {
    xs.d(ds, {
      $: () => rs,
      B: () => Ls,
      D: () => is,
      G: () => cs,
      K: () => qs,
      M: () => vs,
      Q: () => Vs,
      R: () => as,
      T: () => As,
      W: () => Ys,
      Z: () => zs,
      cb: () => Xs,
      d: () => Os,
      db: () => Zs,
      eb: () => Cs,
      fb: () => ps,
      h: () => bs,
      hb: () => Hs,
      j: () => Fs,
      l: () => Ks,
      o: () => Ns,
      q: () => Us,
      u: () => ws,
      v: () => Ts,
      z: () => ls
    });
    var fs = xs(8337),
      Bs = xs(724),
      Gs = xs(5963);
    const Ys = "/shader-packs",
      Xs = `${Ys}/publish`;

    function rs(ss) {
      return `${Ys}/${encodeURIComponent(ss)}`
    }
    let Es = null;

    function qs(ss) {
      Es = ss
    }

    function Ns() {
      return Es
    }

    function Ks() {
      Es = null
    }

    function ws(ss) {
      return ss.playerHasRank("developer") || ss.playerHasRank("admin")
    }
    const Ls = ["terrain", "water", "models", "sky", "sunShadows", "strict"],
      Vs = {
        terrain: "shaderPackListing:filterTerrain",
        water: "shaderPackListing:filterWater",
        models: "shaderPackListing:filterModels",
        sky: "shaderPackListing:filterSky",
        sunShadows: "shaderPackListing:filterShadows",
        strict: "shaderPackListing:filterAllGames"
      };

    function Fs(ss, ds) {
      return ss.withFeatures.includes(ds) ? "with" : ss.withoutFeatures.includes(ds) ? "without" : null
    }

    function is(ss) {
      return null === ss ? "with" : "with" === ss ? "without" : null
    }

    function Os(ss) {
      return "with" === ss ? "only" : null === ss ? "include" : void 0
    }

    function ps(ss, ds) {
      const xs = Fs(ss, ds),
        fs = ss => ss.filter((ss => ss !== ds));
      return {
        withFeatures: null === xs ? [...ss.withFeatures, ds] : fs(ss.withFeatures),
        withoutFeatures: "with" === xs ? [...ss.withoutFeatures, ds] : fs(ss.withoutFeatures)
      }
    }
    const us = "section",
      gs = "sort",
      es = "filters",
      Rs = "q",
      Ss = "banned",
      bs = "popular",
      Ws = "strict";

    function cs(ss) {
      var ds, xs, Bs;
      const Ys = ss.get(us),
        Xs = (null !== (ds = ss.get(es)) && void 0 !== ds ? ds : Ws).split(","),
        rs = ss.get(Ss);
      return {
        section: "favourites" === Ys || "mine" === Ys ? Ys : "explore",
        sort: null !== (xs = fs.C.find((ds => ds === ss.get(gs)))) && void 0 !== xs ? xs : bs,
        withFeatures: Ls.filter((ss => Xs.includes(ss) && !Xs.includes(`-${ss}`))),
        withoutFeatures: Ls.filter((ss => Xs.includes(`-${ss}`))),
        searchQuery: (null === (Bs = ss.get(Rs)) || void 0 === Bs ? void 0 : Bs.slice(0, fs.R)) || null,
        pageNumber: (0, Gs.d)(ss.get(Gs.c)),
        banned: "only" === rs ? "with" : "include" === rs ? null : "without"
      }
    }

    function Hs(ss, ds) {
      var xs;
      const fs = ys(ds);
      (0, Gs.f)(ss, us, "explore" === ds.section ? null : ds.section), (0, Gs.f)(ss, gs, ds.sort === bs ? null : ds.sort), (0, Gs.f)(ss, es, fs === Ws ? null : fs), (0, Gs.f)(ss, Rs, ds.searchQuery), (0, Gs.f)(ss, Ss, null !== (xs = Os(ds.banned)) && void 0 !== xs ? xs : null), (0, Gs.j)(ss, ds.pageNumber)
    }

    function vs(ss) {
      const ds = new URLSearchParams;
      return Hs(ds, {
        section: "explore",
        sort: bs,
        withFeatures: "strict" === ss ? [ss] : [ss, "strict"],
        withoutFeatures: [],
        searchQuery: null,
        pageNumber: 1,
        banned: "without"
      }), `${Ys}?${ds.toString()}`
    }

    function Us(ss) {
      return ys(ss) === Ws
    }

    function Ts(ss) {
      return null !== ss.searchQuery || "with" === ss.banned || ys(ss) !== Ws
    }

    function ys(ss) {
      return Ls.flatMap((ds => {
        const xs = Fs(ss, ds);
        return "with" === xs ? [ds] : "without" === xs ? [`-${ds}`] : []
      })).join(",")
    }
    const Zs = {
        popular: "shaderPackListing:sortPopular",
        updated: "shaderPackListing:sortUpdated",
        newest: "shaderPackListing:sortNewest"
      },
      Cs = {
        forest: "shaderPackListing:viewForest",
        desert: "shaderPackListing:viewDesert",
        water: "shaderPackListing:viewWater",
        night: "shaderPackListing:viewNight",
        cave: "shaderPackListing:viewCave"
      };

    function As(ss) {
      return Math.round(100 * Math.max(0, 1 - 1 / ss))
    }

    function zs(ss, ds, xs, Bs) {
      const Gs = [];
      ss.isBanned && Gs.push({
        tone: "warning",
        text: Bs("shaderPackListing:ownerBanned"),
        detail: null
      });
      const {
        pending: Ys
      } = ss;
      if (null === ss.brokenError || Ys && !Ys.error || Gs.push({
          tone: "warning",
          text: Bs("shaderPackListing:ownerBroken"),
          detail: ss.brokenError
        }), null !== Ys && void 0 !== Ys && Ys.error) Gs.push({
        tone: "warning",
        text: Bs(ds ? "shaderPackListing:ownerUpdateFailed" : "shaderPackListing:ownerFirstFailed"),
        detail: (0, fs.m)(Ys.error) ? null : Ys.error
      });
      else if (Ys) {
        const ss = null === Ys.renderNotBefore ? 0 : Ys.renderNotBefore - xs,
          fs = String(Math.ceil(ss / 6e4)),
          Xs = Bs(ds ? ss > 0 ? "shaderPackListing:ownerUpdateWaiting" : "shaderPackListing:ownerUpdateSoon" : ss > 0 ? "shaderPackListing:ownerFirstWaiting" : "shaderPackListing:ownerFirstSoon", {
            minutes: fs
          });
        Gs.push({
          tone: "info",
          text: Xs,
          detail: null
        })
      }
      return ss.listed || Gs.push({
        tone: "info",
        text: Bs("shaderPackListing:ownerUnlisted"),
        detail: null
      }), Gs
    }

    function as(ss) {
      return Math.max(1, Math.round(ss / 1024))
    }

    function ls(ss, ds, xs) {
      return ss instanceof Bs.e && ss.errorMessageForUser ? ss.errorMessageForUser : ds(xs)
    }
  },
  8337: (ss, ds, xs) => {
    xs.d(ds, {
      A: () => es,
      C: () => Gs,
      G: () => Xs,
      I: () => Ys,
      M: () => fs,
      P: () => Ks,
      R: () => qs,
      S: () => gs,
      T: () => Ns,
      X: () => Es,
      b: () => Vs,
      d: () => is,
      h: () => Fs,
      i: () => ws,
      m: () => us,
      n: () => Ls,
      r: () => Rs,
      t: () => rs,
      w: () => Bs
    });
    const fs = ["forest", "desert", "water", "night", "cave"];
    const Bs = {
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
      Gs = ["popular", "updated", "newest"],
      Ys = 3,
      Xs = 32,
      rs = 300;

    function Es(ss, ds) {
      return ss.slice(0, ds).replace(/[\uD800-\uDBFF]$/, "")
    }
    const qs = 64,
      Ns = 512,
      Ks = 18e5;

    function ws(ss) {
      const ds = ss,
        xs = null === ds || void 0 === ds ? void 0 : ds.files;
      return "number" === typeof(null === ds || void 0 === ds ? void 0 : ds.apiVersion) && "string" === typeof ds.name && (null === ds.author || "string" === typeof ds.author) && (void 0 === ds.keepCircleShadows || "boolean" === typeof ds.keepCircleShadows) && "object" === typeof xs && null !== xs && Object.values(xs).every((ss => "string" === typeof ss))
    }

    function Ls(ss, ds) {
      return {
        apiVersion: ds.apiVersion,
        name: ss.name,
        author: ss.ownerName,
        description: ss.description || null,
        keepCircleShadows: !0 === ds.keepCircleShadows
      }
    }
    const Vs = "Bloxdhub",
      Fs = "https://bloxdhub.com/shaders";

    function is(ss) {
      return `https://bloxdhub.com/workshop/${encodeURIComponent(ss)}`
    }
    const Os = "Screenshot generation failed.",
      ps = "Its screenshots couldn't be generated:";

    function us(ss) {
      var ds;
      return ss === Os || null !== (ds = null === ss || void 0 === ss ? void 0 : ss.startsWith(ps)) && void 0 !== ds && ds
    }

    function gs(ss, ds) {
      return `shaderPacks/${ss}/${ds}.json`
    }

    function es(ss, ds, xs, fs) {
      return null === ds.renderId ? Rs(ss, ds.baselineVersion, xs, fs) : `${ss}/${function(ss,ds,xs,fs){return`shaderPacks/${ss}/${ds}/${xs}-${fs}.webp`}(ds.packId,ds.renderId,xs,fs)}`
    }

    function Rs(ss, ds, xs, fs) {
      return `${ss}/${function(ss,ds,xs){return`shaderPacks/baseline/${ss}/${ds}-${xs}.webp`}(ds,xs,fs)}`
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);