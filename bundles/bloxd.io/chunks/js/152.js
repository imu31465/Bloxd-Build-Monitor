export const id = 152;
export const ids = [152];
export const modules = {
  44547: (ss, Ms, qs) => {
    qs.r(Ms), qs.d(Ms, {
      ShaderPackCategory: () => sM
    });
    var Ps = qs(60),
      as = qs(1785),
      Ys = qs(1467),
      bs = qs(90),
      gs = qs(8328),
      vs = qs(1011),
      Fs = qs(4458),
      zs = qs(8366),
      Xs = qs(8355),
      ds = qs(4481),
      os = qs(8360),
      Bs = qs(4490),
      Os = qs(8269),
      is = qs(6707),
      Ds = qs(4808),
      ts = qs(6748),
      Gs = qs(4450);
    const Zs = ["none", ...os.SHADER_PACK_PRESETS, "custom"];

    function Us(ss) {
      return null === ss ? "none" : (0, os.isShaderPackPreset)(ss.preset) ? ss.preset : "custom"
    }

    function Qs(ss, Ms) {
      return ss ? "checking" : !1 === Ms ? "noWebGpu" : "unchecked"
    }

    function Ws(ss, Ms) {
      const qs = (0, zs.storedPackOutcome)(ss, Ms);
      return "none" !== qs.kind || "noCompiler" === qs.reason || "presetOff" === qs.reason && null !== ss && null !== Ms && (0, zs.shaderPackNeedsCheck)(ss, Ms)
    }
    var Es = qs(1552);
    const cs = {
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

    function Ss(ss) {
      let {
        value: Ms,
        onChange: qs,
        busy: Ps,
        presetsDisabled: as,
        onlyNone: Ys,
        ownPackName: bs,
        t: gs
      } = ss;
      const vs = Zs.map((ss => {
        const Ms = cs[ss];
        return {
          value: ss,
          label: (0, Es.jsxs)(Es.Fragment, {
            children: [(0, Es.jsx)("span", {
              className: "ShaderPackChoiceTitle",
              children: gs(Ms.title)
            }), (0, Es.jsx)("span", {
              className: "ShaderPackChoiceSubtitle",
              children: "custom" === ss && null !== bs ? (0, ts.h)(gs, "shaderPack:customSubtitlePack", {
                name: bs
              }) : gs(Ms.subtitle)
            })]
          }),
          disabled: Ps || Ys && "none" !== ss || (0, os.isShaderPackPreset)(ss) && as
        }
      }));
      return (0, Es.jsx)(Ds.c, {
        className: "ShaderPackChoices",
        options: vs,
        value: Ms,
        onChange: qs,
        ariaLabel: gs("settingsMenu:shaderPack")
      })
    }
    var ps = qs(8319),
      Hs = qs(1867),
      Ks = qs(1855),
      ns = qs(25),
      Is = qs(1985),
      ks = qs(103);

    function xs() {
      const {
        gameState: ss
      } = (0, ns.p)(["gameState"]);
      return "landingPage" !== ss && "studio" !== ss
    }

    function Ls() {
      const {
        pathname: ss,
        search: Ms
      } = (0, Hs.y)();
      return () => {
        (0, Os.J)(`${ss}${Ms}`), (0, Is.f)()
      }
    }

    function Ts(ss) {
      let {
        to: Ms,
        className: qs,
        children: Ps
      } = ss;
      const as = xs(),
        Ys = Ls();
      return (0, Es.jsx)(Ks.LinkPreserveSearch, {
        to: Ms,
        className: qs,
        target: as ? "_blank" : void 0,
        onClick: () => {
          as || Ys()
        },
        children: Ps
      })
    }
    var ls = qs(1345),
      As = qs.n(ls),
      fs = qs(4464),
      Rs = qs(1713),
      ys = qs(8314);
    const Cs = {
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
      es = {
        failed: "shaderPack:statusFailedPreset",
        failedRecheck: "shaderPack:statusFailedRecheckPreset",
        unchecked: "shaderPack:statusUncheckedPreset",
        noWebGpu: "shaderPack:statusOffNoWebGpu"
      };

    function hs(ss, Ms, qs) {
      const Ps = void 0 !== Ms.preset ? es[ss] : void 0;
      return void 0 !== Ps ? Ps : "failed" === ss && qs ? "shaderPack:notThisBrowser" : "failedRecheck" === ss && Ms.listing ? "shaderPack:statusFailedRecheckListed" : Cs[ss]
    }

    function Ns(ss) {
      var Ms, qs;
      let {
        stored: Ps,
        checking: as,
        webGpuUsable: Ys,
        changePending: bs,
        compiler: gs,
        t: vs
      } = ss;
      const Fs = function(ss, Ms, qs, Ps, as) {
          const Ys = (0, zs.storedPackOutcome)(ss, as);
          return "none" === Ys.kind ? "noCompiler" === Ys.reason ? Ms ? "checking" : "noCompiler" : "presetOff" === Ys.reason ? (0, zs.shaderPackNeedsCheck)(ss, as) ? Qs(Ms, qs) : "failedRecheck" : "otherApiVersion" === Ys.reason ? "wrongApiVersion" : "failed" : (0, Gs.d)() ? "harnessBuild" : "blocked" === Ys.kind ? (0, zs.shaderPackNeedsCheck)(ss, as) ? Qs(Ms, qs) : "failedRecheck" : !1 === qs ? "offNoWebGpu" : Ps ? "readyAfterReload" : "ready"
        }(Ps, as, Ys, bs, gs),
        ds = "failed" === Fs || "failedRecheck" === Fs,
        os = ds || "wrongApiVersion" === Fs || "noCompiler" === Fs,
        Bs = "ready" === Fs || "readyAfterReload" === Fs,
        Os = Bs ? Ps.validation.offInStrict : [],
        is = ds ? (0, Xs.b)(Ps.validation) : null,
        Ds = null !== (Ms = null === is || void 0 === is ? void 0 : is.warnings) && void 0 !== Ms ? Ms : Bs && null !== (qs = Ps.validation.warnings) && void 0 !== qs ? qs : [];
      return (0, Es.jsxs)(Es.Fragment, {
        children: [(0, Es.jsxs)("div", {
          className: As()("ShaderPackStatus", {
            Ready: "ready" === Fs,
            Failed: os
          }),
          children: ["ready" === Fs && (0, Es.jsx)(Rs.c, {
            name: "circle-check"
          }), os && (0, Es.jsx)(Rs.c, {
            name: "triangle-exclamation"
          }), "harnessBuild" === Fs ? (0, Gs.b)() : vs(hs(Fs, Ps, !0 === (null === is || void 0 === is ? void 0 : is.forWarnings)), {
            packVersion: String(Ps.manifest.apiVersion),
            version: String(fs.e)
          })]
        }), is && (0, Es.jsx)(ys.e, {
          diagnostics: is.errors,
          more: Ps.validation.moreErrors,
          t: vs
        }), (0, Es.jsx)(ys.i, {
          className: "ShaderPackStatus OffInStrict",
          label: "shaderPack:offInStrict",
          diagnostics: Os,
          t: vs
        }), (0, Es.jsx)(ys.i, {
          className: "ShaderPackStatus NotEveryBrowser",
          label: "shaderPack:notEveryBrowser",
          diagnostics: Ds,
          t: vs
        })]
      })
    }
    var us = qs(1814),
      Vs = qs(1144);

    function ws(ss) {
      let {
        pack: Ms,
        keptAside: qs,
        removeDisabled: Ps,
        Gy: Ys,
        paused: bs,
        t: gs,
        ...vs
      } = ss;
      const {
        name: Fs,
        author: zs,
        description: Xs
      } = Ms.manifest;
      return (0, Es.jsxs)("div", {
        className: As()("SettingBox ShaderPackSummary", {
          KeptAside: qs
        }),
        children: [(0, Es.jsxs)("div", {
          className: "ShaderPackSummaryHeader",
          children: [(0, Es.jsxs)("div", {
            children: [(0, Es.jsx)("div", {
              className: "ShaderPackName",
              children: Fs
            }), zs && (0, Es.jsx)("div", {
              className: "ShaderPackAuthor",
              children: (0, ts.h)(gs, "shaderPack:byAuthor", {
                author: zs
              })
            }), Xs && (0, Es.jsx)("div", {
              className: "ShaderPackDescription",
              children: Xs
            }), Ms.listing && (0, Es.jsx)("div", {
              className: "ShaderPackAuthor",
              children: (0, Es.jsx)(Ts, {
                to: (0, Os.W)(Ms.listing.packId),
                className: "ShaderPackListingLink",
                children: gs("shaderPackListing:openPackPage")
              })
            })]
          }), (0, Es.jsx)(as.L, {
            disabled: Ps,
            onClick: Ys,
            children: gs("shaderPack:removePack")
          })]
        }), !qs && !bs && (0, Es.jsx)(Ns, {
          stored: Ms,
          t: gs,
          ...vs
        })]
      })
    }
    const rs = {
      none: "settings.shader_pack_preset.none",
      low: "settings.shader_pack_preset.low",
      high: "settings.shader_pack_preset.high",
      ultra: "settings.shader_pack_preset.ultra",
      custom: "settings.shader_pack_preset.custom"
    };

    function ms(ss) {
      return null !== ss && void 0 === ss.preset ? ss : null
    }

    function sM(ss) {
      var Ms;
      let {
        setApplySettingsCallback: qs
      } = ss;
      const {
        t: Ds
      } = (0, Ys.H)(), ts = function() {
        const ss = xs(),
          Ms = Ls(),
          qs = (0, Ks.useNavigatePreserveSearch)();
        return Ps => {
          ss ? window.open(ks.currentUrl.mergeSearchParamsInto(Ps), "_blank", "noopener") : (Ms(), qs(Ps))
        }
      }(), [Gs, Zs] = (0, Ps.useState)(null), [Qs, cs] = (0, Ps.useState)(null), [Hs, ns] = (0, Ps.useState)(null), [Is, ls] = (0, Ps.useState)(null), [As] = (0, Ps.useState)(vs.h), [fs, Rs] = (0, Ps.useState)(!0), [ys, Cs] = (0, Ps.useState)(!1), es = (0, Vs.c)(), [hs, sM] = (0, Ps.useState)(null), {
        loading: MM,
        error: qM,
        setError: PM,
        onFiles: aM
      } = (0, ps.h)((async ss => {
        const Ms = await (0, gs.loadPageShaderPackCompiler)();
        if (!Ms) return void PM(Ds("shaderPack:compilerUnavailable"));
        ns(Ms);
        const qs = (0, zs.toStoredShaderPack)(ss, await (0, Xs.g)(Ms, ss.files, !1));
        (0, Bs.noteShaderPackChosen)(), await (0, zs.saveShaderPack)(qs, Ms) ? (cs(null), Zs(qs), YM(Gs, qs, Ms)) : PM(Ds("shaderPack:saveFailed"))
      }));

      function YM(ss, Ms, Ps) {
        (function(ss, Ms, qs, Ps) {
          return qs || Ws(ss, Ps) || Ws(Ms, Ps)
        })(ss, Ms, (0, Fs.b)(), Ps) && ((0, Fs.e)(), qs((() => is.h)))
      }
      async function bM(ss, Ms) {
        Rs(!0), sM(ss), PM(null), (0, Bs.noteShaderPackChosen)();
        try {
          await Ms()
        } catch (qs) {
          console.error("Failed to change the shader pack", qs), PM(Ds("shaderPack:unexpectedError"))
        } finally {
          Rs(!1), sM(null)
        }
      }(0, Ps.useEffect)((() => {
        let ss = !1;
        return async function() {
          const Ms = (0, bs.hasUsableWebGpuAdapter)(),
            [qs, Ps] = await Promise.all([(0, ds.c)(), (0, zs.loadOwnShaderPack)()]);
          if (ss) return;
          Zs(qs), cs(Ps), Cs(!0), Rs(!1);
          const as = null !== qs ? (0, gs.loadPageShaderPackCompiler)() : null,
            Ys = await Ms;
          if (ss) return;
          ls(Ys);
          const vs = await as;
          if (ss) return;
          if (ns(vs), null === qs || null === vs) return;
          const Fs = await (0, os.withCurrentPreset)(qs, vs),
            Bs = Ys && !(0, Vs.c)() && (0, zs.shaderPackNeedsCheck)(Fs, vs) ? await (0, Xs.c)(Fs, vs) : Fs;
          ss || Bs === qs || Zs((ss => ss === qs ? Bs : ss))
        }().catch((Ms => {
          console.error("Failed to load the stored shader pack", Ms), ss || PM(Ds("shaderPack:unexpectedError"))
        })).finally((() => {
          ss || (Rs(!1), Cs(!1))
        })), () => {
          ss = !0
        }
      }), []);
      const gM = null !== hs && void 0 !== hs ? hs : fs ? null : Us(Gs),
        vM = ms(Gs),
        FM = null !== vM && void 0 !== vM ? vM : Qs,
        zM = {
          checking: ys,
          webGpuUsable: Is,
          changePending: (0, Fs.b)(),
          compiler: Hs,
          t: Ds
        };
      return (0, Es.jsxs)("div", {
        className: "ShaderPackCategory SettingsMenuRightInner",
        children: [(0, Es.jsx)("div", {
          className: "ShaderPackIntro",
          children: Ds("shaderPack:intro")
        }), (0, Es.jsx)(Ss, {
          value: gM,
          onChange: function(ss) {
            const Ms = Us(Gs);
            ss !== Ms && ("custom" === ss && null === Qs || (0, us.reportAnalyticsClick)({
              id: rs[ss],
              value: Ms
            }), "custom" !== ss ? function(ss) {
              bM(ss, (async () => {
                let Ms = Hs,
                  qs = null;
                if ("none" !== ss) {
                  if (Ms = await (0, gs.loadPageShaderPackCompiler)(), !Ms) return void PM(Ds("shaderPack:compilerUnavailable"));
                  ns(Ms);
                  const Ps = await (0, os.loadShaderPackPreset)(ss);
                  qs = (0, os.toStoredPreset)(Ps, await (0, Xs.g)(Ms, Ps.files, !0), ss)
                }
                if (!await (0, zs.switchShaderPack)(qs, Ms)) return void PM(Ds("shaderPack:saveFailed"));
                const Ps = ms(Gs);
                null !== Ps && cs(Ps), Zs(qs), YM(es ? null : Gs, qs, Ms)
              }))
            }(ss) : null !== Qs ? bM("custom", (async () => {
              const ss = null !== Hs && void 0 !== Hs ? Hs : await (0, gs.loadPageShaderPackCompiler)();
              ns(ss);
              const Ms = await (0, zs.restoreOwnShaderPack)(ss);
              if (null !== Ms) {
                if (cs(null), Zs(Ms), YM(Gs, Ms, ss), Is && null !== ss && (0, zs.shaderPackNeedsCheck)(Ms, ss)) {
                  Cs(!0);
                  try {
                    const qs = await (0, Xs.c)(Ms, ss);
                    Zs((ss => ss === Ms ? qs : ss))
                  } finally {
                    Cs(!1)
                  }
                }
              } else PM(Ds("shaderPack:saveFailed"))
            })) : ts(Os.U))
          },
          busy: fs || MM,
          presetsDisabled: ys || !0 !== Is,
          onlyNone: es,
          ownPackName: null !== (Ms = null === FM || void 0 === FM ? void 0 : FM.manifest.name) && void 0 !== Ms ? Ms : null,
          t: Ds
        }), es ? (0, Es.jsx)("div", {
          className: "SettingsBoxWarning",
          children: Ds(null !== Gs ? "shaderPack:pausedOnIosKept" : "shaderPack:pausedOnIos")
        }) : !1 === Is && (0, Es.jsx)("div", {
          className: "SettingsBoxWarning",
          children: Ds(As ? "shaderPack:needsWebGpuDisabledUntilRestart" : "shaderPack:needsWebGpu")
        }), null !== qM && (0, Es.jsxs)("div", {
          className: "ShaderPackCategoryError",
          children: [Ds("general:error"), ": ", qM]
        }), (0, os.isShaderPackPreset)(gM) && !es && (0, Es.jsx)("div", {
          className: "SettingBox ShaderPackSummary",
          children: (null === Gs || void 0 === Gs ? void 0 : Gs.preset) === gM && null === hs ? (0, Es.jsx)(Ns, {
            stored: Gs,
            ...zM
          }) : (0, Es.jsx)("div", {
            className: "ShaderPackStatus",
            children: Ds("shaderPack:statusChecking")
          })
        }), (0, Es.jsx)(Ts, {
          to: Os.U,
          className: "ShaderPackBrowseLink",
          children: (0, Es.jsx)(as.j, {
            className: "ShaderPackBrowseButton",
            children: Ds("shaderPackListing:browse")
          })
        }), FM && (0, Es.jsx)(ws, {
          pack: FM,
          keptAside: null === vM,
          removeDisabled: fs || MM,
          Gy: function() {
            return bM(null, (async () => {
              if (null === ms(Gs)) return await (0, zs.forgetOwnShaderPack)(), void cs(null);
              await (0, zs.removeShaderPack)(), Zs(null), YM(es ? null : Gs, null, Hs)
            }))
          },
          paused: es,
          ...zM
        }), (0, Es.jsx)(ps.d, {
          busy: fs || MM || ys,
          disabled: fs || MM || ys || !0 !== Is || es,
          onFiles: aM
        })]
      })
    }
  },
  8314: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => gs,
      i: () => vs
    });
    var Ps = qs(1713),
      as = qs(6748),
      Ys = qs(1552);
    const bs = {
      strict: "shaderPack:variantStrict",
      nonStrict: "shaderPack:variantNonStrict",
      terrain: "shaderPack:variantTerrain",
      liquid: "shaderPack:variantLiquid",
      model: "shaderPack:variantModel",
      sky: "shaderPack:variantSky"
    };

    function gs(ss) {
      let {
        diagnostics: Ms,
        more: qs = 0,
        t: Ps
      } = ss;
      return (0, Ys.jsxs)("ul", {
        className: "ShaderPackDiagnostics",
        children: [Ms.map(((ss, Ms) => {
          const qs = (0, as.e)(ss),
            gs = function(ss, Ms) {
              const qs = (0, as.c)(null !== ss && void 0 !== ss ? ss : []);
              if (0 === qs.length) return null;
              return qs.map((ss => ss.map((ss => Ms(bs[ss]))).join(", "))).join("; ")
            }(ss.variants, Ps);
          return (0, Ys.jsxs)("li", {
            children: [qs && (0, Ys.jsx)("span", {
              className: "ShaderPackDiagnosticLocation",
              children: qs
            }), ss.message, gs && (0, Ys.jsx)("span", {
              className: "ShaderPackDiagnosticVariants",
              children: Ps("shaderPack:onlyIn", {
                variants: gs
              })
            })]
          }, Ms)
        })), qs > 0 && (0, Ys.jsx)("li", {
          children: Ps("shaderPack:moreErrors", {
            count: String(qs)
          })
        })]
      })
    }

    function vs(ss) {
      let {
        className: Ms,
        label: qs,
        diagnostics: as,
        t: bs
      } = ss;
      return 0 === as.length ? null : (0, Ys.jsxs)(Ys.Fragment, {
        children: [(0, Ys.jsxs)("div", {
          className: Ms,
          children: [(0, Ys.jsx)(Ps.c, {
            name: "triangle-exclamation"
          }), " ", bs(qs)]
        }), (0, Ys.jsx)(gs, {
          diagnostics: as,
          t: bs
        })]
      })
    }
  },
  8319: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => Os,
      h: () => is
    });
    var Ps = qs(60),
      as = qs(1345),
      Ys = qs.n(as),
      bs = qs(6668),
      gs = qs(1796),
      vs = qs(1713),
      Fs = qs(1467),
      zs = qs(8325),
      Xs = qs(5003),
      ds = qs(6748),
      os = qs(6754),
      Bs = qs(1552);

    function Os(ss) {
      let {
        busy: Ms,
        disabled: qs,
        onFiles: Ps
      } = ss;
      const {
        t: as
      } = (0, Fs.H)(), {
        getRootProps: zs,
        getInputProps: Xs,
        isDragActive: ds,
        open: Os
      } = (0, bs.d)({
        onDrop: Ps,
        noClick: !0,
        noKeyboard: !0,
        useFsAccessApi: !1,
        disabled: qs
      });
      return (0, Bs.jsxs)("div", {
        ...zs({
          className: Ys()("ShaderPackDropZone", {
            ActiveDrag: ds,
            Disabled: qs
          })
        }),
        children: [(0, Bs.jsx)("input", {
          ...Xs({
            webkitdirectory: "true"
          })
        }), Ms && (0, Bs.jsx)(gs.c, {}), !Ms && (0, Bs.jsxs)(Bs.Fragment, {
          children: [(0, Bs.jsx)("div", {
            className: "ShaderPackDropZoneIcon",
            children: (0, Bs.jsx)(vs.c, {
              name: "up-from-bracket"
            })
          }), (0, Bs.jsx)("div", {
            className: "ShaderPackDropZoneInstructions",
            children: as((0, os.d)() ? "shaderPack:dropHere" : "shaderPack:chooseZipInstructions")
          }), (0, Bs.jsx)(os.c, {
            disabled: qs,
            openFolderPicker: Os,
            onFiles: Ps
          })]
        })]
      })
    }

    function is(ss) {
      const {
        t: Ms
      } = (0, Fs.H)(), [qs, as] = (0, Ps.useState)(!1), [Ys, bs] = (0, Ps.useState)(null), gs = (0, Ps.useRef)(!1);
      return {
        loading: qs,
        error: Ys,
        setError: bs,
        onFiles: async function(qs) {
          if (!gs.current) {
            gs.current = !0, as(!0), bs(null);
            try {
              await ss(await (0, zs.b)(qs))
            } catch (Ps) {
              Ps instanceof Xs.d ? bs((0, ds.h)(Ms, Ps.translationKey, Ps.params)) : (console.error("Failed to load the shader pack", Ps), bs(Ms("shaderPack:unexpectedError")))
            } finally {
              gs.current = !1, as(!1)
            }
          }
        }
      }
    }
  },
  8269: (ss, Ms, qs) => {
    qs.d(Ms, {
      B: () => Bs,
      E: () => Ds,
      H: () => ps,
      J: () => zs,
      L: () => Ks,
      P: () => Os,
      Q: () => As,
      S: () => Ts,
      U: () => bs,
      V: () => ls,
      W: () => vs,
      Y: () => gs,
      ab: () => xs,
      bb: () => Ls,
      c: () => ts,
      cb: () => Gs,
      d: () => cs,
      db: () => Hs,
      f: () => is,
      j: () => ds,
      k: () => Xs,
      o: () => ns,
      r: () => os,
      u: () => Is,
      y: () => fs
    });
    var Ps = qs(8277),
      as = qs(753),
      Ys = qs(5900);
    const bs = "/shader-packs",
      gs = `${bs}/publish`;

    function vs(ss) {
      return `${bs}/${encodeURIComponent(ss)}`
    }
    let Fs = null;

    function zs(ss) {
      Fs = ss
    }

    function Xs() {
      return Fs
    }

    function ds() {
      Fs = null
    }

    function os(ss) {
      return ss.playerHasRank("developer") || ss.playerHasRank("admin")
    }
    const Bs = ["terrain", "water", "models", "sky", "sunShadows", "strict"],
      Os = {
        terrain: "shaderPackListing:filterTerrain",
        water: "shaderPackListing:filterWater",
        models: "shaderPackListing:filterModels",
        sky: "shaderPackListing:filterSky",
        sunShadows: "shaderPackListing:filterShadows",
        strict: "shaderPackListing:filterAllGames"
      };

    function is(ss, Ms) {
      return ss.withFeatures.includes(Ms) ? "with" : ss.withoutFeatures.includes(Ms) ? "without" : null
    }

    function Ds(ss) {
      return null === ss ? "with" : "with" === ss ? "without" : null
    }

    function ts(ss) {
      return "with" === ss ? "only" : null === ss ? "include" : void 0
    }

    function Gs(ss, Ms) {
      const qs = is(ss, Ms),
        Ps = ss => ss.filter((ss => ss !== Ms));
      return {
        withFeatures: null === qs ? [...ss.withFeatures, Ms] : Ps(ss.withFeatures),
        withoutFeatures: "with" === qs ? [...ss.withoutFeatures, Ms] : Ps(ss.withoutFeatures)
      }
    }
    const Zs = "section",
      Us = "sort",
      Qs = "filters",
      Ws = "q",
      Es = "banned",
      cs = "popular",
      Ss = "strict";

    function ps(ss) {
      var Ms, qs, as;
      const bs = ss.get(Zs),
        gs = (null !== (Ms = ss.get(Qs)) && void 0 !== Ms ? Ms : Ss).split(","),
        vs = ss.get(Es);
      return {
        section: "favourites" === bs || "mine" === bs ? bs : "explore",
        sort: null !== (qs = Ps.x.find((Ms => Ms === ss.get(Us)))) && void 0 !== qs ? qs : cs,
        withFeatures: Bs.filter((ss => gs.includes(ss) && !gs.includes(`-${ss}`))),
        withoutFeatures: Bs.filter((ss => gs.includes(`-${ss}`))),
        searchQuery: (null === (as = ss.get(Ws)) || void 0 === as ? void 0 : as.slice(0, Ps.M)) || null,
        pageNumber: (0, Ys.g)(ss.get(Ys.e)),
        banned: "only" === vs ? "with" : "include" === vs ? null : "without"
      }
    }

    function Hs(ss, Ms) {
      var qs;
      const Ps = ks(Ms);
      (0, Ys.h)(ss, Zs, "explore" === Ms.section ? null : Ms.section), (0, Ys.h)(ss, Us, Ms.sort === cs ? null : Ms.sort), (0, Ys.h)(ss, Qs, Ps === Ss ? null : Ps), (0, Ys.h)(ss, Ws, Ms.searchQuery), (0, Ys.h)(ss, Es, null !== (qs = ts(Ms.banned)) && void 0 !== qs ? qs : null), (0, Ys.l)(ss, Ms.pageNumber)
    }

    function Ks(ss) {
      const Ms = new URLSearchParams;
      return Hs(Ms, {
        section: "explore",
        sort: cs,
        withFeatures: "strict" === ss ? [ss] : [ss, "strict"],
        withoutFeatures: [],
        searchQuery: null,
        pageNumber: 1,
        banned: "without"
      }), `${bs}?${Ms.toString()}`
    }

    function ns(ss) {
      return ks(ss) === Ss
    }

    function Is(ss) {
      return null !== ss.searchQuery || "with" === ss.banned || ks(ss) !== Ss
    }

    function ks(ss) {
      return Bs.flatMap((Ms => {
        const qs = is(ss, Ms);
        return "with" === qs ? [Ms] : "without" === qs ? [`-${Ms}`] : []
      })).join(",")
    }
    const xs = {
        popular: "shaderPackListing:sortPopular",
        updated: "shaderPackListing:sortUpdated",
        newest: "shaderPackListing:sortNewest"
      },
      Ls = {
        forest: "shaderPackListing:viewForest",
        desert: "shaderPackListing:viewDesert",
        water: "shaderPackListing:viewWater",
        night: "shaderPackListing:viewNight",
        cave: "shaderPackListing:viewCave"
      };

    function Ts(ss) {
      return Math.round(100 * Math.max(0, 1 - 1 / ss))
    }

    function ls(ss, Ms, qs, as) {
      const Ys = [];
      ss.isBanned && Ys.push({
        tone: "warning",
        text: as("shaderPackListing:ownerBanned"),
        detail: null
      });
      const {
        pending: bs
      } = ss;
      if (null === ss.brokenError || bs && !bs.error || Ys.push({
          tone: "warning",
          text: as("shaderPackListing:ownerBroken"),
          detail: ss.brokenError
        }), null !== bs && void 0 !== bs && bs.error) Ys.push({
        tone: "warning",
        text: as(Ms ? "shaderPackListing:ownerUpdateFailed" : "shaderPackListing:ownerFirstFailed"),
        detail: (0, Ps.m)(bs.error) ? null : bs.error
      });
      else if (bs) {
        const ss = null === bs.renderNotBefore ? 0 : bs.renderNotBefore - qs,
          Ps = String(Math.ceil(ss / 6e4)),
          gs = as(Ms ? ss > 0 ? "shaderPackListing:ownerUpdateWaiting" : "shaderPackListing:ownerUpdateSoon" : ss > 0 ? "shaderPackListing:ownerFirstWaiting" : "shaderPackListing:ownerFirstSoon", {
            minutes: Ps
          });
        Ys.push({
          tone: "info",
          text: gs,
          detail: null
        })
      }
      return ss.listed || Ys.push({
        tone: "info",
        text: as("shaderPackListing:ownerUnlisted"),
        detail: null
      }), Ys
    }

    function As(ss) {
      return Math.max(1, Math.round(ss / 1024))
    }

    function fs(ss, Ms, qs) {
      return ss instanceof as.b && ss.errorMessageForUser ? ss.errorMessageForUser : Ms(qs)
    }
  },
  8277: (ss, Ms, qs) => {
    qs.d(Ms, {
      B: () => gs,
      F: () => bs,
      G: () => Ps,
      I: () => ds,
      M: () => zs,
      Q: () => Us,
      T: () => Xs,
      W: () => Fs,
      d: () => Os,
      g: () => Ds,
      h: () => is,
      i: () => os,
      m: () => Zs,
      p: () => Bs,
      q: () => Ws,
      r: () => vs,
      s: () => as,
      t: () => Qs,
      x: () => Ys
    });
    const Ps = ["forest", "desert", "water", "night", "cave"];
    const as = {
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
      Ys = ["popular", "updated", "newest"],
      bs = 3,
      gs = 32,
      vs = 300;

    function Fs(ss, Ms) {
      return ss.slice(0, Ms).replace(/[\uD800-\uDBFF]$/, "")
    }
    const zs = 64,
      Xs = 512,
      ds = 18e5;

    function os(ss) {
      const Ms = ss,
        qs = null === Ms || void 0 === Ms ? void 0 : Ms.files;
      return "number" === typeof(null === Ms || void 0 === Ms ? void 0 : Ms.apiVersion) && "string" === typeof Ms.name && (null === Ms.author || "string" === typeof Ms.author) && (void 0 === Ms.keepCircleShadows || "boolean" === typeof Ms.keepCircleShadows) && "object" === typeof qs && null !== qs && Object.values(qs).every((ss => "string" === typeof ss))
    }

    function Bs(ss, Ms) {
      return {
        apiVersion: Ms.apiVersion,
        name: ss.name,
        author: ss.ownerName,
        description: ss.description || null,
        keepCircleShadows: !0 === Ms.keepCircleShadows
      }
    }
    const Os = "Bloxdhub",
      is = "https://bloxdhub.com/shaders";

    function Ds(ss) {
      return `https://bloxdhub.com/workshop/${encodeURIComponent(ss)}`
    }
    const ts = "Screenshot generation failed.",
      Gs = "Its screenshots couldn't be generated:";

    function Zs(ss) {
      var Ms;
      return ss === ts || null !== (Ms = null === ss || void 0 === ss ? void 0 : ss.startsWith(Gs)) && void 0 !== Ms && Ms
    }

    function Us(ss, Ms) {
      return `shaderPacks/${ss}/${Ms}.json`
    }

    function Qs(ss, Ms, qs, Ps) {
      return null === Ms.renderId ? Ws(ss, Ms.baselineVersion, qs, Ps) : `${ss}/${function(ss,Ms,qs,Ps){return`shaderPacks/${ss}/${Ms}/${qs}-${Ps}.webp`}(Ms.packId,Ms.renderId,qs,Ps)}`
    }

    function Ws(ss, Ms, qs, Ps) {
      return `${ss}/${function(ss,Ms,qs){return`shaderPacks/baseline/${ss}/${Ms}-${qs}.webp`}(Ms,qs,Ps)}`
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);