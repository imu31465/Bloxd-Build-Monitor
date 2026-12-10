export const id = 165;
export const ids = [165];
export const modules = {
  42459: (rr, Wr, or) => {
    or.r(Wr), or.d(Wr, {
      ShaderPackCategory: () => oW
    });
    var mr = or(68),
      xr = or(1733),
      Vr = or(1329),
      Zr = or(103),
      dr = or(8823),
      Rr = or(958),
      gr = or(5199),
      Xr = or(8866),
      nr = or(8858),
      Sr = or(5223),
      Er = or(8864),
      Br = or(5227),
      Nr = or(8778),
      Ur = or(8896),
      zr = or(4618),
      Dr = or(7210),
      pr = or(5192);
    const Kr = ["none", ...Er.SHADER_PACK_PRESETS, "custom"];

    function Lr(rr) {
      return null === rr ? "none" : (0, Er.isShaderPackPreset)(rr.preset) ? rr.preset : "custom"
    }

    function lr(rr, Wr) {
      return rr ? "checking" : !1 === Wr ? "noWebGpu" : "unchecked"
    }

    function Qr(rr, Wr) {
      const or = (0, Xr.storedPackOutcome)(rr, Wr);
      return "none" !== or.kind || "noCompiler" === or.reason || "presetOff" === or.reason && null !== rr && null !== Wr && (0, Xr.shaderPackNeedsCheck)(rr, Wr)
    }
    var Fr = or(1425);
    const ar = {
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

    function Cr(rr) {
      let {
        value: Wr,
        onChange: or,
        busy: mr,
        presetsDisabled: xr,
        onlyNone: Vr,
        ownPackName: Zr,
        t: dr
      } = rr;
      const Rr = Kr.map((rr => {
        const Wr = ar[rr];
        return {
          value: rr,
          label: (0, Fr.jsxs)(Fr.Fragment, {
            children: [(0, Fr.jsx)("span", {
              className: "ShaderPackChoiceTitle",
              children: dr(Wr.title)
            }), (0, Fr.jsx)("span", {
              className: "ShaderPackChoiceSubtitle",
              children: "custom" === rr && null !== Zr ? (0, Dr.i)(dr, "shaderPack:customSubtitlePack", {
                name: Zr
              }) : dr(Wr.subtitle)
            })]
          }),
          disabled: mr || Vr && "none" !== rr || (0, Er.isShaderPackPreset)(rr) && xr
        }
      }));
      return (0, Fr.jsx)(zr.e, {
        className: "ShaderPackChoices",
        options: Rr,
        value: Wr,
        onChange: or,
        ariaLabel: dr("settingsMenu:shaderPack")
      })
    }
    var Ar = or(8817),
      fr = or(1820),
      wr = or(1806),
      Or = or(20),
      kr = or(2321),
      hr = or(1920),
      cr = or(113),
      br = or(37571);

    function Gr() {
      const {
        gameState: rr
      } = (0, Or.s)(["gameState"]);
      return "landingPage" === rr || "studio" === rr ? "inPlace" : Zr.featureFlags.isOwnTopLevelSite ? "newTab" : "leaveGame"
    }

    function tr() {
      const {
        pathname: rr,
        search: Wr
      } = (0, fr.n)();
      return function() {
        let or = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : `${rr}${Wr}`;
        (0, Nr.A)(or), (0, hr.f)()
      }
    }

    function er(rr) {
      const Wr = tr(),
        or = (0, wr.useNavigatePreserveSearch)(),
        xr = (0, mr.useRef)(!1);
      return mr => {
        if ("newTab" !== rr) return "inPlace" === rr ? (Wr(), void or(mr)) : void(xr.current || (xr.current = !0, async function() {
          const rr = "shaderPackListing:leaveGameToBrowse";
          return kr.gameBridge.latest("connectedGame").replay ? (0, br.d)(rr) : (0, br.h)(rr)
        }().then((rr => {
          rr && (Wr("/"), or(mr))
        })).finally((() => {
          xr.current = !1
        }))));
        window.open(cr.currentUrl.mergeSearchParamsInto(mr), "_blank", "noopener")
      }
    }

    function Ir(rr) {
      let {
        to: Wr,
        className: or,
        children: mr
      } = rr;
      const xr = Gr(),
        Vr = tr(),
        Zr = er(xr);
      return "leaveGame" === xr ? (0, Fr.jsx)("a", {
        className: or,
        role: "link",
        tabIndex: 0,
        "data-pad-focusable": !0,
        onClick: () => {
          Zr(Wr)
        },
        onKeyDown: rr => {
          "Enter" === rr.key && rr.target === rr.currentTarget && (rr.preventDefault(), Zr(Wr))
        },
        children: mr
      }) : (0, Fr.jsx)(wr.LinkPreserveSearch, {
        to: Wr,
        className: or,
        target: "newTab" === xr ? "_blank" : void 0,
        onClick: () => {
          "inPlace" === xr && Vr()
        },
        children: mr
      })
    }
    var vr = or(1247),
      Mr = or.n(vr),
      Jr = or(5205),
      qr = or(1644),
      Hr = or(8812);
    const ur = {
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
      Tr = {
        failed: "shaderPack:statusFailedPreset",
        failedRecheck: "shaderPack:statusFailedRecheckPreset",
        unchecked: "shaderPack:statusUncheckedPreset",
        noWebGpu: "shaderPack:statusOffNoWebGpu"
      };

    function Yr(rr, Wr, or) {
      const mr = void 0 !== Wr.preset ? Tr[rr] : void 0;
      return void 0 !== mr ? mr : "failed" === rr && or ? "shaderPack:notThisBrowser" : "failedRecheck" === rr && Wr.listing ? "shaderPack:statusFailedRecheckListed" : ur[rr]
    }

    function sr(rr) {
      var Wr, or;
      let {
        stored: mr,
        checking: xr,
        webGpuUsable: Vr,
        changePending: Zr,
        compiler: dr,
        t: Rr
      } = rr;
      const gr = function(rr, Wr, or, mr, xr) {
          const Vr = (0, Xr.storedPackOutcome)(rr, xr);
          return "none" === Vr.kind ? "noCompiler" === Vr.reason ? Wr ? "checking" : "noCompiler" : "presetOff" === Vr.reason ? (0, Xr.shaderPackNeedsCheck)(rr, xr) ? lr(Wr, or) : "failedRecheck" : "otherApiVersion" === Vr.reason ? "wrongApiVersion" : "failed" : (0, pr.f)() ? "harnessBuild" : "blocked" === Vr.kind ? (0, Xr.shaderPackNeedsCheck)(rr, xr) ? lr(Wr, or) : "failedRecheck" : !1 === or ? "offNoWebGpu" : mr ? "readyAfterReload" : "ready"
        }(mr, xr, Vr, Zr, dr),
        Sr = "failed" === gr || "failedRecheck" === gr,
        Er = Sr || "wrongApiVersion" === gr || "noCompiler" === gr,
        Br = "ready" === gr || "readyAfterReload" === gr,
        Nr = Br ? mr.validation.offInStrict : [],
        Ur = Sr ? (0, nr.d)(mr.validation) : null,
        zr = null !== (Wr = null === Ur || void 0 === Ur ? void 0 : Ur.warnings) && void 0 !== Wr ? Wr : Br && null !== (or = mr.validation.warnings) && void 0 !== or ? or : [];
      return (0, Fr.jsxs)(Fr.Fragment, {
        children: [(0, Fr.jsxs)("div", {
          className: Mr()("ShaderPackStatus", {
            Ready: "ready" === gr,
            Failed: Er
          }),
          children: ["ready" === gr && (0, Fr.jsx)(qr.e, {
            name: "circle-check"
          }), Er && (0, Fr.jsx)(qr.e, {
            name: "triangle-exclamation"
          }), "harnessBuild" === gr ? (0, pr.d)() : Rr(Yr(gr, mr, !0 === (null === Ur || void 0 === Ur ? void 0 : Ur.forWarnings)), {
            packVersion: String(mr.manifest.apiVersion),
            version: String(Jr.c)
          })]
        }), Ur && (0, Fr.jsx)(Hr.d, {
          diagnostics: Ur.errors,
          more: mr.validation.moreErrors,
          t: Rr
        }), (0, Fr.jsx)(Hr.h, {
          className: "ShaderPackStatus OffInStrict",
          label: "shaderPack:offInStrict",
          diagnostics: Nr,
          t: Rr
        }), (0, Fr.jsx)(Hr.h, {
          className: "ShaderPackStatus NotEveryBrowser",
          label: "shaderPack:notEveryBrowser",
          diagnostics: zr,
          t: Rr
        })]
      })
    }
    var yr = or(1776),
      ir = or(1028);

    function Pr(rr) {
      let {
        pack: Wr,
        keptAside: or,
        removeDisabled: mr,
        XM: Vr,
        paused: Zr,
        t: dr,
        ...Rr
      } = rr;
      const {
        name: gr,
        author: Xr,
        description: nr
      } = Wr.manifest;
      return (0, Fr.jsxs)("div", {
        className: Mr()("SettingBox ShaderPackSummary", {
          KeptAside: or
        }),
        children: [(0, Fr.jsxs)("div", {
          className: "ShaderPackSummaryHeader",
          children: [(0, Fr.jsxs)("div", {
            children: [(0, Fr.jsx)("div", {
              className: "ShaderPackName",
              children: gr
            }), Xr && (0, Fr.jsx)("div", {
              className: "ShaderPackAuthor",
              children: (0, Dr.i)(dr, "shaderPack:byAuthor", {
                author: Xr
              })
            }), nr && (0, Fr.jsx)("div", {
              className: "ShaderPackDescription",
              children: nr
            }), Wr.listing && (0, Fr.jsx)("div", {
              className: "ShaderPackAuthor",
              children: (0, Fr.jsx)(Ir, {
                to: (0, Nr.S)(Wr.listing.packId),
                className: "ShaderPackListingLink",
                children: dr("shaderPackListing:openPackPage")
              })
            })]
          }), (0, Fr.jsx)(xr.X, {
            disabled: mr,
            onClick: Vr,
            children: dr("shaderPack:removePack")
          })]
        }), !or && !Zr && (0, Fr.jsx)(sr, {
          stored: Wr,
          t: dr,
          ...Rr
        })]
      })
    }
    var jr = or(37311);
    const rW = {
      none: "settings.shader_pack_preset.none",
      low: "settings.shader_pack_preset.low",
      high: "settings.shader_pack_preset.high",
      ultra: "settings.shader_pack_preset.ultra",
      custom: "settings.shader_pack_preset.custom"
    };

    function WW(rr) {
      return null !== rr && void 0 === rr.preset ? rr : null
    }

    function oW(rr) {
      var Wr;
      let {
        setApplySettingsCallback: or
      } = rr;
      const {
        t: zr
      } = (0, Vr.v)(), Dr = er(Gr()), [pr, Kr] = (0, mr.useState)(null), [lr, ar] = (0, mr.useState)(null), [fr, wr] = (0, mr.useState)(null), [Or, kr] = (0, mr.useState)(null), [hr] = (0, mr.useState)(Rr.k), [cr, br] = (0, mr.useState)(!1), [tr, vr] = (0, mr.useState)(!0), [Mr, Jr] = (0, mr.useState)(!1), qr = (0, ir.b)(), [Hr, ur] = (0, mr.useState)(null), {
        loading: Tr,
        error: Yr,
        setError: oW,
        onFiles: mW
      } = (0, Ar.f)((async rr => {
        const Wr = await (0, dr.loadPageShaderPackCompiler)();
        if (!Wr) return void oW(zr("shaderPack:compilerUnavailable"));
        wr(Wr);
        const or = (0, Xr.toStoredShaderPack)(rr, await (0, nr.g)(Wr, rr.files, !1));
        (0, Br.noteShaderPackChosen)(), await (0, Xr.saveShaderPack)(or, Wr) ? (ar(null), Kr(or), xW(pr, or, Wr)) : oW(zr("shaderPack:saveFailed"))
      }));

      function xW(rr, Wr, mr) {
        (function(rr, Wr, or, mr) {
          return or || Qr(rr, mr) || Qr(Wr, mr)
        })(rr, Wr, (0, gr.b)(), mr) && ((0, gr.e)(), or((() => Ur.l)))
      }
      async function VW(rr, Wr) {
        vr(!0), ur(rr), oW(null), (0, Br.noteShaderPackChosen)();
        try {
          await Wr()
        } catch (or) {
          console.error("Failed to change the shader pack", or), oW(zr("shaderPack:unexpectedError"))
        } finally {
          vr(!1), ur(null)
        }
      }(0, mr.useEffect)((() => {
        let rr = !1;
        return async function() {
          const Wr = (0, Zr.hasUsableWebGpuAdapter)(),
            [or, mr] = await Promise.all([(0, Sr.f)(), (0, Xr.loadOwnShaderPack)()]);
          if (rr) return;
          Kr(or), ar(mr), Jr(!0), vr(!1);
          const xr = null !== or ? (0, dr.loadPageShaderPackCompiler)() : null,
            Vr = await Wr;
          if (rr) return;
          kr(Vr), Vr || (0, jr.f)().then((Wr => {
            rr || br(Wr)
          }));
          const Rr = await xr;
          if (rr) return;
          if (wr(Rr), null === or || null === Rr) return;
          const gr = await (0, Er.withCurrentPreset)(or, Rr),
            Br = Vr && !(0, ir.b)() && (0, Xr.shaderPackNeedsCheck)(gr, Rr) ? await (0, nr.f)(gr, Rr) : gr;
          rr || Br === or || Kr((rr => rr === or ? Br : rr))
        }().catch((Wr => {
          console.error("Failed to load the stored shader pack", Wr), rr || oW(zr("shaderPack:unexpectedError"))
        })).finally((() => {
          rr || (vr(!1), Jr(!1))
        })), () => {
          rr = !0
        }
      }), []);
      const ZW = null !== Hr && void 0 !== Hr ? Hr : tr ? null : Lr(pr),
        dW = WW(pr),
        RW = null !== dW && void 0 !== dW ? dW : lr,
        gW = {
          checking: Mr,
          webGpuUsable: Or,
          changePending: (0, gr.b)(),
          compiler: fr,
          t: zr
        };
      return (0, Fr.jsxs)("div", {
        className: "ShaderPackCategory SettingsMenuRightInner",
        children: [(0, Fr.jsx)("div", {
          className: "ShaderPackIntro",
          children: zr("shaderPack:intro")
        }), (0, Fr.jsx)(Cr, {
          value: ZW,
          onChange: function(rr) {
            const Wr = Lr(pr);
            rr !== Wr && ("custom" === rr && null === lr || (0, yr.reportAnalyticsClick)({
              id: rW[rr],
              value: Wr
            }), "custom" !== rr ? function(rr) {
              VW(rr, (async () => {
                let Wr = fr,
                  or = null;
                if ("none" !== rr) {
                  if (Wr = await (0, dr.loadPageShaderPackCompiler)(), !Wr) return void oW(zr("shaderPack:compilerUnavailable"));
                  wr(Wr);
                  const mr = await (0, Er.loadShaderPackPreset)(rr);
                  or = (0, Er.toStoredPreset)(mr, await (0, nr.g)(Wr, mr.files, !0), rr)
                }
                if (!await (0, Xr.switchShaderPack)(or, Wr)) return void oW(zr("shaderPack:saveFailed"));
                "low" === rr && (0, Br.noteLowPresetChosen)();
                const mr = WW(pr);
                null !== mr && ar(mr), Kr(or), xW(qr ? null : pr, or, Wr)
              }))
            }(rr) : null !== lr ? VW("custom", (async () => {
              const rr = null !== fr && void 0 !== fr ? fr : await (0, dr.loadPageShaderPackCompiler)();
              wr(rr);
              const Wr = await (0, Xr.restoreOwnShaderPack)(rr);
              if (null !== Wr) {
                if (ar(null), Kr(Wr), xW(pr, Wr, rr), Or && null !== rr && (0, Xr.shaderPackNeedsCheck)(Wr, rr)) {
                  Jr(!0);
                  try {
                    const or = await (0, nr.f)(Wr, rr);
                    Kr((rr => rr === Wr ? or : rr))
                  } finally {
                    Jr(!1)
                  }
                }
              } else oW(zr("shaderPack:saveFailed"))
            })) : Dr(Nr.M))
          },
          busy: tr || Tr,
          presetsDisabled: Mr || !0 !== Or,
          onlyNone: qr,
          ownPackName: null !== (Wr = null === RW || void 0 === RW ? void 0 : RW.manifest.name) && void 0 !== Wr ? Wr : null,
          t: zr
        }), qr ? (0, Fr.jsx)("div", {
          className: "SettingsBoxWarning",
          children: zr(null !== pr ? "shaderPack:pausedOnIosKept" : "shaderPack:pausedOnIos")
        }) : !1 === Or && (0, Fr.jsx)("div", {
          className: "SettingsBoxWarning",
          children: zr(hr ? "shaderPack:needsWebGpuDisabledUntilRestart" : cr ? "shaderPack:needsFullWebGpu" : "shaderPack:needsWebGpu")
        }), null !== Yr && (0, Fr.jsxs)("div", {
          className: "ShaderPackCategoryError",
          children: [zr("general:error"), ": ", Yr]
        }), (0, Er.isShaderPackPreset)(ZW) && !qr && (0, Fr.jsx)("div", {
          className: "SettingBox ShaderPackSummary",
          children: (null === pr || void 0 === pr ? void 0 : pr.preset) === ZW && null === Hr ? (0, Fr.jsx)(sr, {
            stored: pr,
            ...gW
          }) : (0, Fr.jsx)("div", {
            className: "ShaderPackStatus",
            children: zr("shaderPack:statusChecking")
          })
        }), (0, Fr.jsx)(Ir, {
          to: Nr.M,
          className: "ShaderPackBrowseLink",
          children: (0, Fr.jsx)(xr.n, {
            className: "ShaderPackBrowseButton",
            children: zr("shaderPackListing:browse")
          })
        }), RW && (0, Fr.jsx)(Pr, {
          pack: RW,
          keptAside: null === dW,
          removeDisabled: tr || Tr,
          XM: function() {
            return VW(null, (async () => {
              if (null === WW(pr)) return await (0, Xr.forgetOwnShaderPack)(), void ar(null);
              await (0, Xr.removeShaderPack)(), Kr(null), xW(qr ? null : pr, null, fr)
            }))
          },
          paused: qr,
          ...gW
        }), (0, Fr.jsx)(Ar.b, {
          busy: tr || Tr || Mr,
          disabled: tr || Tr || Mr || !0 !== Or || qr,
          onFiles: mW
        })]
      })
    }
  },
  8812: (rr, Wr, or) => {
    or.d(Wr, {
      d: () => dr,
      h: () => Rr
    });
    var mr = or(1644),
      xr = or(7210),
      Vr = or(1425);
    const Zr = {
      strict: "shaderPack:variantStrict",
      nonStrict: "shaderPack:variantNonStrict",
      terrain: "shaderPack:variantTerrain",
      liquid: "shaderPack:variantLiquid",
      model: "shaderPack:variantModel",
      sky: "shaderPack:variantSky"
    };

    function dr(rr) {
      let {
        diagnostics: Wr,
        more: or = 0,
        t: mr
      } = rr;
      return (0, Vr.jsxs)("ul", {
        className: "ShaderPackDiagnostics",
        children: [Wr.map(((rr, Wr) => {
          const or = (0, xr.g)(rr),
            dr = function(rr, Wr) {
              const or = (0, xr.d)(null !== rr && void 0 !== rr ? rr : []);
              if (0 === or.length) return null;
              return or.map((rr => rr.map((rr => Wr(Zr[rr]))).join(", "))).join("; ")
            }(rr.variants, mr);
          return (0, Vr.jsxs)("li", {
            children: [or && (0, Vr.jsx)("span", {
              className: "ShaderPackDiagnosticLocation",
              children: or
            }), rr.message, dr && (0, Vr.jsx)("span", {
              className: "ShaderPackDiagnosticVariants",
              children: mr("shaderPack:onlyIn", {
                variants: dr
              })
            })]
          }, Wr)
        })), or > 0 && (0, Vr.jsx)("li", {
          children: mr("shaderPack:moreErrors", {
            count: String(or)
          })
        })]
      })
    }

    function Rr(rr) {
      let {
        className: Wr,
        label: or,
        diagnostics: xr,
        t: Zr
      } = rr;
      return 0 === xr.length ? null : (0, Vr.jsxs)(Vr.Fragment, {
        children: [(0, Vr.jsxs)("div", {
          className: Wr,
          children: [(0, Vr.jsx)(mr.e, {
            name: "triangle-exclamation"
          }), " ", Zr(or)]
        }), (0, Vr.jsx)(dr, {
          diagnostics: xr,
          t: Zr
        })]
      })
    }
  },
  8817: (rr, Wr, or) => {
    or.d(Wr, {
      b: () => Nr,
      f: () => Ur
    });
    var mr = or(68),
      xr = or(1247),
      Vr = or.n(xr),
      Zr = or(7172),
      dr = or(1743),
      Rr = or(1644),
      gr = or(1329),
      Xr = or(8821),
      nr = or(5515),
      Sr = or(7210),
      Er = or(7218),
      Br = or(1425);

    function Nr(rr) {
      let {
        busy: Wr,
        disabled: or,
        onFiles: mr
      } = rr;
      const {
        t: xr
      } = (0, gr.v)(), {
        getRootProps: Xr,
        getInputProps: nr,
        isDragActive: Sr,
        open: Nr
      } = (0, Zr.e)({
        onDrop: mr,
        noClick: !0,
        noKeyboard: !0,
        useFsAccessApi: !1,
        disabled: or
      });
      return (0, Br.jsxs)("div", {
        ...Xr({
          className: Vr()("ShaderPackDropZone", {
            ActiveDrag: Sr,
            Disabled: or
          })
        }),
        children: [(0, Br.jsx)("input", {
          ...nr({
            webkitdirectory: "true"
          })
        }), Wr && (0, Br.jsx)(dr.d, {}), !Wr && (0, Br.jsxs)(Br.Fragment, {
          children: [(0, Br.jsx)("div", {
            className: "ShaderPackDropZoneIcon",
            children: (0, Br.jsx)(Rr.e, {
              name: "up-from-bracket"
            })
          }), (0, Br.jsx)("div", {
            className: "ShaderPackDropZoneInstructions",
            children: xr((0, Er.d)() ? "shaderPack:dropHere" : "shaderPack:chooseZipInstructions")
          }), (0, Br.jsx)(Er.c, {
            disabled: or,
            openFolderPicker: Nr,
            onFiles: mr
          })]
        })]
      })
    }

    function Ur(rr) {
      const {
        t: Wr
      } = (0, gr.v)(), [or, xr] = (0, mr.useState)(!1), [Vr, Zr] = (0, mr.useState)(null), dr = (0, mr.useRef)(!1);
      return {
        loading: or,
        error: Vr,
        setError: Zr,
        onFiles: async function(or) {
          if (!dr.current) {
            dr.current = !0, xr(!0), Zr(null);
            try {
              await rr(await (0, Xr.e)(or))
            } catch (mr) {
              mr instanceof nr.b ? Zr((0, Sr.i)(Wr, mr.translationKey, mr.params)) : (console.error("Failed to load the shader pack", mr), Zr(Wr("shaderPack:unexpectedError")))
            } finally {
              dr.current = !1, xr(!1)
            }
          }
        }
      }
    }
  },
  8778: (rr, Wr, or) => {
    or.d(Wr, {
      A: () => Xr,
      C: () => wr,
      G: () => Nr,
      H: () => er,
      I: () => Gr,
      M: () => Zr,
      O: () => tr,
      S: () => Rr,
      V: () => dr,
      X: () => cr,
      _: () => br,
      cb: () => pr,
      d: () => Dr,
      e: () => ar,
      f: () => Ur,
      fb: () => fr,
      g: () => Sr,
      j: () => nr,
      m: () => Or,
      n: () => Er,
      p: () => kr,
      t: () => Ir,
      u: () => Br,
      v: () => zr,
      w: () => Ar
    });
    var mr = or(8783),
      xr = or(684),
      Vr = or(6303);
    const Zr = "/shader-packs",
      dr = `${Zr}/publish`;

    function Rr(rr) {
      return `${Zr}/${encodeURIComponent(rr)}`
    }
    let gr = null;

    function Xr(rr) {
      gr = rr
    }

    function nr() {
      return gr
    }

    function Sr() {
      gr = null
    }

    function Er(rr) {
      return rr.playerHasRank("developer") || rr.playerHasRank("admin")
    }
    const Br = ["terrain", "water", "models", "sky", "sunShadows", "strict"],
      Nr = {
        terrain: "shaderPackListing:filterTerrain",
        water: "shaderPackListing:filterWater",
        models: "shaderPackListing:filterModels",
        sky: "shaderPackListing:filterSky",
        sunShadows: "shaderPackListing:filterShadows",
        strict: "shaderPackListing:filterAllGames"
      };

    function Ur(rr, Wr) {
      return rr.withFeatures.includes(Wr) ? "with" : rr.withoutFeatures.includes(Wr) ? "without" : null
    }

    function zr(rr) {
      return null === rr ? "with" : "with" === rr ? "without" : null
    }

    function Dr(rr) {
      return "with" === rr ? "only" : null === rr ? "include" : void 0
    }

    function pr(rr, Wr) {
      const or = Ur(rr, Wr),
        mr = rr => rr.filter((rr => rr !== Wr));
      return {
        withFeatures: null === or ? [...rr.withFeatures, Wr] : mr(rr.withFeatures),
        withoutFeatures: "with" === or ? [...rr.withoutFeatures, Wr] : mr(rr.withoutFeatures)
      }
    }
    const Kr = "section",
      Lr = "sort",
      lr = "filters",
      Qr = "q",
      Fr = "banned",
      ar = "popular",
      Cr = "strict";

    function Ar(rr) {
      var Wr, or, xr;
      const Zr = rr.get(Kr),
        dr = (null !== (Wr = rr.get(lr)) && void 0 !== Wr ? Wr : Cr).split(","),
        Rr = rr.get(Fr);
      return {
        section: "favourites" === Zr || "mine" === Zr ? Zr : "explore",
        sort: null !== (or = mr.C.find((Wr => Wr === rr.get(Lr)))) && void 0 !== or ? or : ar,
        withFeatures: Br.filter((rr => dr.includes(rr) && !dr.includes(`-${rr}`))),
        withoutFeatures: Br.filter((rr => dr.includes(`-${rr}`))),
        searchQuery: (null === (xr = rr.get(Qr)) || void 0 === xr ? void 0 : xr.slice(0, mr.M)) || null,
        pageNumber: (0, Vr.g)(rr.get(Vr.e)),
        banned: "only" === Rr ? "with" : "include" === Rr ? null : "without"
      }
    }

    function fr(rr, Wr) {
      var or;
      const mr = hr(Wr);
      (0, Vr.k)(rr, Kr, "explore" === Wr.section ? null : Wr.section), (0, Vr.k)(rr, Lr, Wr.sort === ar ? null : Wr.sort), (0, Vr.k)(rr, lr, mr === Cr ? null : mr), (0, Vr.k)(rr, Qr, Wr.searchQuery), (0, Vr.k)(rr, Fr, null !== (or = Dr(Wr.banned)) && void 0 !== or ? or : null), (0, Vr.o)(rr, Wr.pageNumber)
    }

    function wr(rr) {
      const Wr = new URLSearchParams;
      return fr(Wr, {
        section: "explore",
        sort: ar,
        withFeatures: "strict" === rr ? [rr] : [rr, "strict"],
        withoutFeatures: [],
        searchQuery: null,
        pageNumber: 1,
        banned: "without"
      }), `${Zr}?${Wr.toString()}`
    }

    function Or(rr) {
      return hr(rr) === Cr
    }

    function kr(rr) {
      return null !== rr.searchQuery || "with" === rr.banned || hr(rr) !== Cr
    }

    function hr(rr) {
      return Br.flatMap((Wr => {
        const or = Ur(rr, Wr);
        return "with" === or ? [Wr] : "without" === or ? [`-${Wr}`] : []
      })).join(",")
    }
    const cr = {
        popular: "shaderPackListing:sortPopular",
        updated: "shaderPackListing:sortUpdated",
        newest: "shaderPackListing:sortNewest"
      },
      br = {
        forest: "shaderPackListing:viewForest",
        desert: "shaderPackListing:viewDesert",
        water: "shaderPackListing:viewWater",
        night: "shaderPackListing:viewNight",
        cave: "shaderPackListing:viewCave"
      };

    function Gr(rr) {
      return Math.round(100 * Math.max(0, 1 - 1 / rr))
    }

    function tr(rr, Wr, or, xr) {
      const Vr = [];
      rr.isBanned && Vr.push({
        tone: "warning",
        text: xr("shaderPackListing:ownerBanned"),
        detail: null
      });
      const {
        pending: Zr
      } = rr;
      if (null === rr.brokenError || Zr && !Zr.error || Vr.push({
          tone: "warning",
          text: xr("shaderPackListing:ownerBroken"),
          detail: rr.brokenError
        }), null !== Zr && void 0 !== Zr && Zr.error) Vr.push({
        tone: "warning",
        text: xr(Wr ? "shaderPackListing:ownerUpdateFailed" : "shaderPackListing:ownerFirstFailed"),
        detail: (0, mr.l)(Zr.error) ? null : Zr.error
      });
      else if (Zr) {
        const rr = null === Zr.renderNotBefore ? 0 : Zr.renderNotBefore - or,
          mr = String(Math.ceil(rr / 6e4)),
          dr = xr(Wr ? rr > 0 ? "shaderPackListing:ownerUpdateWaiting" : "shaderPackListing:ownerUpdateSoon" : rr > 0 ? "shaderPackListing:ownerFirstWaiting" : "shaderPackListing:ownerFirstSoon", {
            minutes: mr
          });
        Vr.push({
          tone: "info",
          text: dr,
          detail: null
        })
      }
      return rr.listed || Vr.push({
        tone: "info",
        text: xr("shaderPackListing:ownerUnlisted"),
        detail: null
      }), Vr
    }

    function er(rr) {
      return Math.max(1, Math.round(rr / 1024))
    }

    function Ir(rr, Wr, or) {
      return rr instanceof xr.e && rr.errorMessageForUser ? rr.errorMessageForUser : Wr(or)
    }
  },
  8783: (rr, Wr, or) => {
    or.d(Wr, {
      C: () => Vr,
      E: () => dr,
      G: () => Zr,
      H: () => mr,
      K: () => Sr,
      M: () => Xr,
      N: () => Lr,
      Q: () => nr,
      T: () => gr,
      c: () => Nr,
      g: () => zr,
      h: () => Ur,
      j: () => Er,
      l: () => Kr,
      p: () => Br,
      q: () => Qr,
      u: () => Rr,
      v: () => xr,
      z: () => lr
    });
    const mr = ["forest", "desert", "water", "night", "cave"];
    const xr = {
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
      Vr = ["popular", "updated", "newest"],
      Zr = 3,
      dr = 32,
      Rr = 300;

    function gr(rr, Wr) {
      return rr.slice(0, Wr).replace(/[\uD800-\uDBFF]$/, "")
    }
    const Xr = 64,
      nr = 512,
      Sr = 18e5;

    function Er(rr) {
      const Wr = rr,
        or = null === Wr || void 0 === Wr ? void 0 : Wr.files;
      return "number" === typeof(null === Wr || void 0 === Wr ? void 0 : Wr.apiVersion) && "string" === typeof Wr.name && (null === Wr.author || "string" === typeof Wr.author) && (void 0 === Wr.keepCircleShadows || "boolean" === typeof Wr.keepCircleShadows) && "object" === typeof or && null !== or && Object.values(or).every((rr => "string" === typeof rr))
    }

    function Br(rr, Wr) {
      return {
        apiVersion: Wr.apiVersion,
        name: rr.name,
        author: rr.ownerName,
        description: rr.description || null,
        keepCircleShadows: !0 === Wr.keepCircleShadows
      }
    }
    const Nr = "Bloxdhub",
      Ur = "https://bloxdhub.com/shaders";

    function zr(rr) {
      return `https://bloxdhub.com/workshop/${encodeURIComponent(rr)}`
    }
    const Dr = "Screenshot generation failed.",
      pr = "Its screenshots couldn't be generated:";

    function Kr(rr) {
      var Wr;
      return rr === Dr || null !== (Wr = null === rr || void 0 === rr ? void 0 : rr.startsWith(pr)) && void 0 !== Wr && Wr
    }

    function Lr(rr, Wr) {
      return `shaderPacks/${rr}/${Wr}.json`
    }

    function lr(rr, Wr, or, mr) {
      return null === Wr.renderId ? Qr(rr, Wr.baselineVersion, or, mr) : `${rr}/${function(rr,Wr,or,mr){return`shaderPacks/${rr}/${Wr}/${or}-${mr}.webp`}(Wr.packId,Wr.renderId,or,mr)}`
    }

    function Qr(rr, Wr, or, mr) {
      return `${rr}/${function(rr,Wr,or){return`shaderPacks/baseline/${rr}/${Wr}-${or}.webp`}(Wr,or,mr)}`
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);