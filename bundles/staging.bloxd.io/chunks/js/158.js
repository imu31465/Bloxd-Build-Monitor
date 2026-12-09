export const id = 158;
export const ids = [158];
export const modules = {
  45490: (ee, Qe, je) => {
    je.r(Qe), je.d(Qe, {
      ShaderPackCategory: () => lQ
    });
    var le = je(69),
      Me = je(1768),
      ae = je(1412),
      Re = je(117),
      ne = je(8649),
      Ye = je(988),
      re = je(4978),
      oe = je(8699),
      Ke = je(8683),
      ie = je(5e3),
      Ae = je(8691),
      we = je(5008),
      fe = je(8583),
      Ne = je(7046),
      Pe = je(4521),
      me = je(7088),
      pe = je(4976);
    const ce = ["none", ...Ae.SHADER_PACK_PRESETS, "custom"];

    function ve(ee) {
      return null === ee ? "none" : (0, Ae.isShaderPackPreset)(ee.preset) ? ee.preset : "custom"
    }

    function Se(ee, Qe) {
      return ee ? "checking" : !1 === Qe ? "noWebGpu" : "unchecked"
    }

    function he(ee, Qe) {
      const je = (0, oe.storedPackOutcome)(ee, Qe);
      return "none" !== je.kind || "noCompiler" === je.reason || "presetOff" === je.reason && null !== ee && null !== Qe && (0, oe.shaderPackNeedsCheck)(ee, Qe)
    }
    var Ge = je(1515);
    const Fe = {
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

    function ge(ee) {
      let {
        value: Qe,
        onChange: je,
        busy: le,
        presetsDisabled: Me,
        onlyNone: ae,
        ownPackName: Re,
        t: ne
      } = ee;
      const Ye = ce.map((ee => {
        const Qe = Fe[ee];
        return {
          value: ee,
          label: (0, Ge.jsxs)(Ge.Fragment, {
            children: [(0, Ge.jsx)("span", {
              className: "ShaderPackChoiceTitle",
              children: ne(Qe.title)
            }), (0, Ge.jsx)("span", {
              className: "ShaderPackChoiceSubtitle",
              children: "custom" === ee && null !== Re ? (0, me.h)(ne, "shaderPack:customSubtitlePack", {
                name: Re
              }) : ne(Qe.subtitle)
            })]
          }),
          disabled: le || ae && "none" !== ee || (0, Ae.isShaderPackPreset)(ee) && Me
        }
      }));
      return (0, Ge.jsx)(Pe.b, {
        className: "ShaderPackChoices",
        options: Ye,
        value: Qe,
        onChange: je,
        ariaLabel: ne("settingsMenu:shaderPack")
      })
    }
    var te = je(8643),
      Be = je(1863),
      ze = je(1850),
      Le = je(20),
      Te = je(2379),
      Ue = je(1974),
      qe = je(127),
      Je = je(37270);

    function We() {
      const {
        gameState: ee
      } = (0, Le.n)(["gameState"]);
      return "landingPage" === ee || "studio" === ee ? "inPlace" : Re.featureFlags.isOwnTopLevelSite ? "newTab" : "leaveGame"
    }

    function Ce() {
      const {
        pathname: ee,
        search: Qe
      } = (0, Be.r)();
      return function() {
        let je = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : `${ee}${Qe}`;
        (0, fe.J)(je), (0, Ue.f)()
      }
    }

    function ye(ee) {
      const Qe = Ce(),
        je = (0, ze.useNavigatePreserveSearch)(),
        Me = (0, le.useRef)(!1);
      return le => {
        if ("newTab" !== ee) return "inPlace" === ee ? (Qe(), void je(le)) : void(Me.current || (Me.current = !0, async function() {
          const ee = "shaderPackListing:leaveGameToBrowse";
          return Te.gameBridge.latest("connectedGame").replay ? (0, Je.e)(ee) : (0, Je.h)(ee)
        }().then((ee => {
          ee && (Qe("/"), je(le))
        })).finally((() => {
          Me.current = !1
        }))));
        window.open(qe.currentUrl.mergeSearchParamsInto(le), "_blank", "noopener")
      }
    }

    function Ie(ee) {
      let {
        to: Qe,
        className: je,
        children: le
      } = ee;
      const Me = We(),
        ae = Ce(),
        Re = ye(Me);
      return "leaveGame" === Me ? (0, Ge.jsx)("a", {
        className: je,
        role: "link",
        tabIndex: 0,
        "data-pad-focusable": !0,
        onClick: () => {
          Re(Qe)
        },
        onKeyDown: ee => {
          "Enter" === ee.key && ee.target === ee.currentTarget && (ee.preventDefault(), Re(Qe))
        },
        children: le
      }) : (0, Ge.jsx)(ze.LinkPreserveSearch, {
        to: Qe,
        className: je,
        target: "newTab" === Me ? "_blank" : void 0,
        onClick: () => {
          "inPlace" === Me && ae()
        },
        children: le
      })
    }
    var He = je(1315),
      se = je.n(He),
      be = je(4982),
      de = je(1676),
      ke = je(8639);
    const Oe = {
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
      Xe = {
        failed: "shaderPack:statusFailedPreset",
        failedRecheck: "shaderPack:statusFailedRecheckPreset",
        unchecked: "shaderPack:statusUncheckedPreset",
        noWebGpu: "shaderPack:statusOffNoWebGpu"
      };

    function xe(ee, Qe, je) {
      const le = void 0 !== Qe.preset ? Xe[ee] : void 0;
      return void 0 !== le ? le : "failed" === ee && je ? "shaderPack:notThisBrowser" : "failedRecheck" === ee && Qe.listing ? "shaderPack:statusFailedRecheckListed" : Oe[ee]
    }

    function Ee(ee) {
      var Qe, je;
      let {
        stored: le,
        checking: Me,
        webGpuUsable: ae,
        changePending: Re,
        compiler: ne,
        t: Ye
      } = ee;
      const re = function(ee, Qe, je, le, Me) {
          const ae = (0, oe.storedPackOutcome)(ee, Me);
          return "none" === ae.kind ? "noCompiler" === ae.reason ? Qe ? "checking" : "noCompiler" : "presetOff" === ae.reason ? (0, oe.shaderPackNeedsCheck)(ee, Me) ? Se(Qe, je) : "failedRecheck" : "otherApiVersion" === ae.reason ? "wrongApiVersion" : "failed" : (0, pe.h)() ? "harnessBuild" : "blocked" === ae.kind ? (0, oe.shaderPackNeedsCheck)(ee, Me) ? Se(Qe, je) : "failedRecheck" : !1 === je ? "offNoWebGpu" : le ? "readyAfterReload" : "ready"
        }(le, Me, ae, Re, ne),
        ie = "failed" === re || "failedRecheck" === re,
        Ae = ie || "wrongApiVersion" === re || "noCompiler" === re,
        we = "ready" === re || "readyAfterReload" === re,
        fe = we ? le.validation.offInStrict : [],
        Ne = ie ? (0, Ke.d)(le.validation) : null,
        Pe = null !== (Qe = null === Ne || void 0 === Ne ? void 0 : Ne.warnings) && void 0 !== Qe ? Qe : we && null !== (je = le.validation.warnings) && void 0 !== je ? je : [];
      return (0, Ge.jsxs)(Ge.Fragment, {
        children: [(0, Ge.jsxs)("div", {
          className: se()("ShaderPackStatus", {
            Ready: "ready" === re,
            Failed: Ae
          }),
          children: ["ready" === re && (0, Ge.jsx)(de.e, {
            name: "circle-check"
          }), Ae && (0, Ge.jsx)(de.e, {
            name: "triangle-exclamation"
          }), "harnessBuild" === re ? (0, pe.e)() : Ye(xe(re, le, !0 === (null === Ne || void 0 === Ne ? void 0 : Ne.forWarnings)), {
            packVersion: String(le.manifest.apiVersion),
            version: String(be.e)
          })]
        }), Ne && (0, Ge.jsx)(ke.c, {
          diagnostics: Ne.errors,
          more: le.validation.moreErrors,
          t: Ye
        }), (0, Ge.jsx)(ke.d, {
          className: "ShaderPackStatus OffInStrict",
          label: "shaderPack:offInStrict",
          diagnostics: fe,
          t: Ye
        }), (0, Ge.jsx)(ke.d, {
          className: "ShaderPackStatus NotEveryBrowser",
          label: "shaderPack:notEveryBrowser",
          diagnostics: Pe,
          t: Ye
        })]
      })
    }
    var Ve = je(1815),
      ue = je(1117);

    function Ze(ee) {
      let {
        pack: Qe,
        keptAside: je,
        removeDisabled: le,
        YH: ae,
        paused: Re,
        t: ne,
        ...Ye
      } = ee;
      const {
        name: re,
        author: oe,
        description: Ke
      } = Qe.manifest;
      return (0, Ge.jsxs)("div", {
        className: se()("SettingBox ShaderPackSummary", {
          KeptAside: je
        }),
        children: [(0, Ge.jsxs)("div", {
          className: "ShaderPackSummaryHeader",
          children: [(0, Ge.jsxs)("div", {
            children: [(0, Ge.jsx)("div", {
              className: "ShaderPackName",
              children: re
            }), oe && (0, Ge.jsx)("div", {
              className: "ShaderPackAuthor",
              children: (0, me.h)(ne, "shaderPack:byAuthor", {
                author: oe
              })
            }), Ke && (0, Ge.jsx)("div", {
              className: "ShaderPackDescription",
              children: Ke
            }), Qe.listing && (0, Ge.jsx)("div", {
              className: "ShaderPackAuthor",
              children: (0, Ge.jsx)(Ie, {
                to: (0, fe.ab)(Qe.listing.packId),
                className: "ShaderPackListingLink",
                children: ne("shaderPackListing:openPackPage")
              })
            })]
          }), (0, Ge.jsx)(Me.V, {
            disabled: le,
            onClick: ae,
            children: ne("shaderPack:removePack")
          })]
        }), !je && !Re && (0, Ge.jsx)(Ee, {
          stored: Qe,
          t: ne,
          ...Ye
        })]
      })
    }
    var De = je(37031),
      eQ = je(1019);
    const QQ = {
      none: "settings.shader_pack_preset.none",
      low: "settings.shader_pack_preset.low",
      high: "settings.shader_pack_preset.high",
      ultra: "settings.shader_pack_preset.ultra",
      custom: "settings.shader_pack_preset.custom"
    };

    function jQ(ee) {
      return null !== ee && void 0 === ee.preset ? ee : null
    }

    function lQ(ee) {
      var Qe;
      let {
        setApplySettingsCallback: je
      } = ee;
      const {
        t: Pe
      } = (0, ae.F)(), me = ye(We()), [pe, ce] = (0, le.useState)(null), [Se, Fe] = (0, le.useState)(null), [Be, ze] = (0, le.useState)(null), [Le, Te] = (0, le.useState)(null), [Ue] = (0, le.useState)(Ye.i), [qe, Je] = (0, le.useState)(!1), [Ce, He] = (0, le.useState)(!0), [se, be] = (0, le.useState)(!1), de = (0, ue.b)(), [ke, Oe] = (0, le.useState)(null), {
        loading: Xe,
        error: xe,
        setError: lQ,
        onFiles: MQ
      } = (0, te.f)((async ee => {
        const Qe = await (0, ne.loadPageShaderPackCompiler)();
        if (!Qe) return void lQ(Pe("shaderPack:compilerUnavailable"));
        ze(Qe);
        const je = (0, oe.toStoredShaderPack)(ee, await (0, Ke.h)(Qe, ee.files, !1));
        (0, we.noteShaderPackChosen)(), await (0, oe.saveShaderPack)(je, Qe) ? (Fe(null), ce(je), aQ(pe, je, Qe)) : lQ(Pe("shaderPack:saveFailed"))
      }));

      function aQ(ee, Qe, le) {
        (function(ee, Qe, je, le) {
          return je || he(ee, le) || he(Qe, le)
        })(ee, Qe, (0, re.d)(), le) && ((0, re.g)(), je((() => Ne.j)))
      }
      async function RQ(ee, Qe) {
        He(!0), Oe(ee), lQ(null), (0, we.noteShaderPackChosen)();
        try {
          await Qe()
        } catch (je) {
          console.error("Failed to change the shader pack", je), lQ(Pe("shaderPack:unexpectedError"))
        } finally {
          He(!1), Oe(null)
        }
      }(0, le.useEffect)((() => {
        let ee = !1;
        return async function() {
          const Qe = (0, Re.hasUsableWebGpuAdapter)(),
            [je, le] = await Promise.all([(0, ie.h)(), (0, oe.loadOwnShaderPack)()]);
          if (ee) return;
          ce(je), Fe(le), be(!0), He(!1);
          const Me = null !== je ? (0, ne.loadPageShaderPackCompiler)() : null,
            ae = await Qe;
          if (ee) return;
          Te(ae), !ae && eQ.t && (0, De.f)(!0).then((Qe => {
            ee || Je(Qe)
          }));
          const Ye = await Me;
          if (ee) return;
          if (ze(Ye), null === je || null === Ye) return;
          const re = await (0, Ae.withCurrentPreset)(je, Ye),
            we = ae && !(0, ue.b)() && (0, oe.shaderPackNeedsCheck)(re, Ye) ? await (0, Ke.f)(re, Ye) : re;
          ee || we === je || ce((ee => ee === je ? we : ee))
        }().catch((Qe => {
          console.error("Failed to load the stored shader pack", Qe), ee || lQ(Pe("shaderPack:unexpectedError"))
        })).finally((() => {
          ee || (He(!1), be(!1))
        })), () => {
          ee = !0
        }
      }), []);
      const nQ = null !== ke && void 0 !== ke ? ke : Ce ? null : ve(pe),
        YQ = jQ(pe),
        rQ = null !== YQ && void 0 !== YQ ? YQ : Se,
        oQ = {
          checking: se,
          webGpuUsable: Le,
          changePending: (0, re.d)(),
          compiler: Be,
          t: Pe
        };
      return (0, Ge.jsxs)("div", {
        className: "ShaderPackCategory SettingsMenuRightInner",
        children: [(0, Ge.jsx)("div", {
          className: "ShaderPackIntro",
          children: Pe("shaderPack:intro")
        }), (0, Ge.jsx)(ge, {
          value: nQ,
          onChange: function(ee) {
            const Qe = ve(pe);
            ee !== Qe && ("custom" === ee && null === Se || (0, Ve.reportAnalyticsClick)({
              id: QQ[ee],
              value: Qe
            }), "custom" !== ee ? function(ee) {
              RQ(ee, (async () => {
                let Qe = Be,
                  je = null;
                if ("none" !== ee) {
                  if (Qe = await (0, ne.loadPageShaderPackCompiler)(), !Qe) return void lQ(Pe("shaderPack:compilerUnavailable"));
                  ze(Qe);
                  const le = await (0, Ae.loadShaderPackPreset)(ee);
                  je = (0, Ae.toStoredPreset)(le, await (0, Ke.h)(Qe, le.files, !0), ee)
                }
                if (!await (0, oe.switchShaderPack)(je, Qe)) return void lQ(Pe("shaderPack:saveFailed"));
                "low" === ee && (0, we.noteLowPresetChosen)();
                const le = jQ(pe);
                null !== le && Fe(le), ce(je), aQ(de ? null : pe, je, Qe)
              }))
            }(ee) : null !== Se ? RQ("custom", (async () => {
              const ee = null !== Be && void 0 !== Be ? Be : await (0, ne.loadPageShaderPackCompiler)();
              ze(ee);
              const Qe = await (0, oe.restoreOwnShaderPack)(ee);
              if (null !== Qe) {
                if (Fe(null), ce(Qe), aQ(pe, Qe, ee), Le && null !== ee && (0, oe.shaderPackNeedsCheck)(Qe, ee)) {
                  be(!0);
                  try {
                    const je = await (0, Ke.f)(Qe, ee);
                    ce((ee => ee === Qe ? je : ee))
                  } finally {
                    be(!1)
                  }
                }
              } else lQ(Pe("shaderPack:saveFailed"))
            })) : me(fe.W))
          },
          busy: Ce || Xe,
          presetsDisabled: se || !0 !== Le,
          onlyNone: de,
          ownPackName: null !== (Qe = null === rQ || void 0 === rQ ? void 0 : rQ.manifest.name) && void 0 !== Qe ? Qe : null,
          t: Pe
        }), de ? (0, Ge.jsx)("div", {
          className: "SettingsBoxWarning",
          children: Pe(null !== pe ? "shaderPack:pausedOnIosKept" : "shaderPack:pausedOnIos")
        }) : !1 === Le && (0, Ge.jsx)("div", {
          className: "SettingsBoxWarning",
          children: Pe(Ue ? "shaderPack:needsWebGpuDisabledUntilRestart" : qe ? "shaderPack:needsFullWebGpu" : "shaderPack:needsWebGpu")
        }), null !== xe && (0, Ge.jsxs)("div", {
          className: "ShaderPackCategoryError",
          children: [Pe("general:error"), ": ", xe]
        }), (0, Ae.isShaderPackPreset)(nQ) && !de && (0, Ge.jsx)("div", {
          className: "SettingBox ShaderPackSummary",
          children: (null === pe || void 0 === pe ? void 0 : pe.preset) === nQ && null === ke ? (0, Ge.jsx)(Ee, {
            stored: pe,
            ...oQ
          }) : (0, Ge.jsx)("div", {
            className: "ShaderPackStatus",
            children: Pe("shaderPack:statusChecking")
          })
        }), (0, Ge.jsx)(Ie, {
          to: fe.W,
          className: "ShaderPackBrowseLink",
          children: (0, Ge.jsx)(Me.t, {
            className: "ShaderPackBrowseButton",
            children: Pe("shaderPackListing:browse")
          })
        }), rQ && (0, Ge.jsx)(Ze, {
          pack: rQ,
          keptAside: null === YQ,
          removeDisabled: Ce || Xe,
          YH: function() {
            return RQ(null, (async () => {
              if (null === jQ(pe)) return await (0, oe.forgetOwnShaderPack)(), void Fe(null);
              await (0, oe.removeShaderPack)(), ce(null), aQ(de ? null : pe, null, Be)
            }))
          },
          paused: de,
          ...oQ
        }), (0, Ge.jsx)(te.c, {
          busy: Ce || Xe || se,
          disabled: Ce || Xe || se || !0 !== Le || de,
          onFiles: MQ
        })]
      })
    }
  },
  8639: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => ne,
      d: () => Ye
    });
    var le = je(1676),
      Me = je(7088),
      ae = je(1515);
    const Re = {
      strict: "shaderPack:variantStrict",
      nonStrict: "shaderPack:variantNonStrict",
      terrain: "shaderPack:variantTerrain",
      liquid: "shaderPack:variantLiquid",
      model: "shaderPack:variantModel",
      sky: "shaderPack:variantSky"
    };

    function ne(ee) {
      let {
        diagnostics: Qe,
        more: je = 0,
        t: le
      } = ee;
      return (0, ae.jsxs)("ul", {
        className: "ShaderPackDiagnostics",
        children: [Qe.map(((ee, Qe) => {
          const je = (0, Me.d)(ee),
            ne = function(ee, Qe) {
              const je = (0, Me.c)(null !== ee && void 0 !== ee ? ee : []);
              if (0 === je.length) return null;
              return je.map((ee => ee.map((ee => Qe(Re[ee]))).join(", "))).join("; ")
            }(ee.variants, le);
          return (0, ae.jsxs)("li", {
            children: [je && (0, ae.jsx)("span", {
              className: "ShaderPackDiagnosticLocation",
              children: je
            }), ee.message, ne && (0, ae.jsx)("span", {
              className: "ShaderPackDiagnosticVariants",
              children: le("shaderPack:onlyIn", {
                variants: ne
              })
            })]
          }, Qe)
        })), je > 0 && (0, ae.jsx)("li", {
          children: le("shaderPack:moreErrors", {
            count: String(je)
          })
        })]
      })
    }

    function Ye(ee) {
      let {
        className: Qe,
        label: je,
        diagnostics: Me,
        t: Re
      } = ee;
      return 0 === Me.length ? null : (0, ae.jsxs)(ae.Fragment, {
        children: [(0, ae.jsxs)("div", {
          className: Qe,
          children: [(0, ae.jsx)(le.e, {
            name: "triangle-exclamation"
          }), " ", Re(je)]
        }), (0, ae.jsx)(ne, {
          diagnostics: Me,
          t: Re
        })]
      })
    }
  },
  8643: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => fe,
      f: () => Ne
    });
    var le = je(69),
      Me = je(1315),
      ae = je.n(Me),
      Re = je(7017),
      ne = je(1782),
      Ye = je(1676),
      re = je(1412),
      oe = je(8645),
      Ke = je(5324),
      ie = je(7088),
      Ae = je(7090),
      we = je(1515);

    function fe(ee) {
      let {
        busy: Qe,
        disabled: je,
        onFiles: le
      } = ee;
      const {
        t: Me
      } = (0, re.F)(), {
        getRootProps: oe,
        getInputProps: Ke,
        isDragActive: ie,
        open: fe
      } = (0, Re.b)({
        onDrop: le,
        noClick: !0,
        noKeyboard: !0,
        useFsAccessApi: !1,
        disabled: je
      });
      return (0, we.jsxs)("div", {
        ...oe({
          className: ae()("ShaderPackDropZone", {
            ActiveDrag: ie,
            Disabled: je
          })
        }),
        children: [(0, we.jsx)("input", {
          ...Ke({
            webkitdirectory: "true"
          })
        }), Qe && (0, we.jsx)(ne.d, {}), !Qe && (0, we.jsxs)(we.Fragment, {
          children: [(0, we.jsx)("div", {
            className: "ShaderPackDropZoneIcon",
            children: (0, we.jsx)(Ye.e, {
              name: "up-from-bracket"
            })
          }), (0, we.jsx)("div", {
            className: "ShaderPackDropZoneInstructions",
            children: Me((0, Ae.d)() ? "shaderPack:dropHere" : "shaderPack:chooseZipInstructions")
          }), (0, we.jsx)(Ae.c, {
            disabled: je,
            openFolderPicker: fe,
            onFiles: le
          })]
        })]
      })
    }

    function Ne(ee) {
      const {
        t: Qe
      } = (0, re.F)(), [je, Me] = (0, le.useState)(!1), [ae, Re] = (0, le.useState)(null), ne = (0, le.useRef)(!1);
      return {
        loading: je,
        error: ae,
        setError: Re,
        onFiles: async function(je) {
          if (!ne.current) {
            ne.current = !0, Me(!0), Re(null);
            try {
              await ee(await (0, oe.b)(je))
            } catch (le) {
              le instanceof Ke.b ? Re((0, ie.h)(Qe, le.translationKey, le.params)) : (console.error("Failed to load the shader pack", le), Re(Qe("shaderPack:unexpectedError")))
            } finally {
              ne.current = !1, Me(!1)
            }
          }
        }
      }
    }
  },
  8583: (ee, Qe, je) => {
    je.d(Qe, {
      A: () => we,
      E: () => Pe,
      H: () => te,
      J: () => oe,
      M: () => ze,
      O: () => fe,
      S: () => ye,
      T: () => We,
      W: () => Re,
      Z: () => Ce,
      ab: () => Ye,
      cb: () => ne,
      e: () => me,
      fb: () => qe,
      g: () => Fe,
      i: () => Ne,
      ib: () => Je,
      jb: () => pe,
      k: () => ie,
      kb: () => Be,
      l: () => Ke,
      m: () => Le,
      p: () => Ae,
      t: () => Te,
      x: () => Ie
    });
    var le = je(8588),
      Me = je(713),
      ae = je(6190);
    const Re = "/shader-packs",
      ne = `${Re}/publish`;

    function Ye(ee) {
      return `${Re}/${encodeURIComponent(ee)}`
    }
    let re = null;

    function oe(ee) {
      re = ee
    }

    function Ke() {
      return re
    }

    function ie() {
      re = null
    }

    function Ae(ee) {
      return ee.playerHasRank("developer") || ee.playerHasRank("admin")
    }
    const we = ["terrain", "water", "models", "sky", "sunShadows", "strict"],
      fe = {
        terrain: "shaderPackListing:filterTerrain",
        water: "shaderPackListing:filterWater",
        models: "shaderPackListing:filterModels",
        sky: "shaderPackListing:filterSky",
        sunShadows: "shaderPackListing:filterShadows",
        strict: "shaderPackListing:filterAllGames"
      };

    function Ne(ee, Qe) {
      return ee.withFeatures.includes(Qe) ? "with" : ee.withoutFeatures.includes(Qe) ? "without" : null
    }

    function Pe(ee) {
      return null === ee ? "with" : "with" === ee ? "without" : null
    }

    function me(ee) {
      return "with" === ee ? "only" : null === ee ? "include" : void 0
    }

    function pe(ee, Qe) {
      const je = Ne(ee, Qe),
        le = ee => ee.filter((ee => ee !== Qe));
      return {
        withFeatures: null === je ? [...ee.withFeatures, Qe] : le(ee.withFeatures),
        withoutFeatures: "with" === je ? [...ee.withoutFeatures, Qe] : le(ee.withoutFeatures)
      }
    }
    const ce = "section",
      ve = "sort",
      Se = "filters",
      he = "q",
      Ge = "banned",
      Fe = "popular",
      ge = "strict";

    function te(ee) {
      var Qe, je, Me;
      const Re = ee.get(ce),
        ne = (null !== (Qe = ee.get(Se)) && void 0 !== Qe ? Qe : ge).split(","),
        Ye = ee.get(Ge);
      return {
        section: "favourites" === Re || "mine" === Re ? Re : "explore",
        sort: null !== (je = le.B.find((Qe => Qe === ee.get(ve)))) && void 0 !== je ? je : Fe,
        withFeatures: we.filter((ee => ne.includes(ee) && !ne.includes(`-${ee}`))),
        withoutFeatures: we.filter((ee => ne.includes(`-${ee}`))),
        searchQuery: (null === (Me = ee.get(he)) || void 0 === Me ? void 0 : Me.slice(0, le.R)) || null,
        pageNumber: (0, ae.e)(ee.get(ae.c)),
        banned: "only" === Ye ? "with" : "include" === Ye ? null : "without"
      }
    }

    function Be(ee, Qe) {
      var je;
      const le = Ue(Qe);
      (0, ae.f)(ee, ce, "explore" === Qe.section ? null : Qe.section), (0, ae.f)(ee, ve, Qe.sort === Fe ? null : Qe.sort), (0, ae.f)(ee, Se, le === ge ? null : le), (0, ae.f)(ee, he, Qe.searchQuery), (0, ae.f)(ee, Ge, null !== (je = me(Qe.banned)) && void 0 !== je ? je : null), (0, ae.i)(ee, Qe.pageNumber)
    }

    function ze(ee) {
      const Qe = new URLSearchParams;
      return Be(Qe, {
        section: "explore",
        sort: Fe,
        withFeatures: "strict" === ee ? [ee] : [ee, "strict"],
        withoutFeatures: [],
        searchQuery: null,
        pageNumber: 1,
        banned: "without"
      }), `${Re}?${Qe.toString()}`
    }

    function Le(ee) {
      return Ue(ee) === ge
    }

    function Te(ee) {
      return null !== ee.searchQuery || "with" === ee.banned || Ue(ee) !== ge
    }

    function Ue(ee) {
      return we.flatMap((Qe => {
        const je = Ne(ee, Qe);
        return "with" === je ? [Qe] : "without" === je ? [`-${Qe}`] : []
      })).join(",")
    }
    const qe = {
        popular: "shaderPackListing:sortPopular",
        updated: "shaderPackListing:sortUpdated",
        newest: "shaderPackListing:sortNewest"
      },
      Je = {
        forest: "shaderPackListing:viewForest",
        desert: "shaderPackListing:viewDesert",
        water: "shaderPackListing:viewWater",
        night: "shaderPackListing:viewNight",
        cave: "shaderPackListing:viewCave"
      };

    function We(ee) {
      return Math.round(100 * Math.max(0, 1 - 1 / ee))
    }

    function Ce(ee, Qe, je, Me) {
      const ae = [];
      ee.isBanned && ae.push({
        tone: "warning",
        text: Me("shaderPackListing:ownerBanned"),
        detail: null
      });
      const {
        pending: Re
      } = ee;
      if (null === ee.brokenError || Re && !Re.error || ae.push({
          tone: "warning",
          text: Me("shaderPackListing:ownerBroken"),
          detail: ee.brokenError
        }), null !== Re && void 0 !== Re && Re.error) ae.push({
        tone: "warning",
        text: Me(Qe ? "shaderPackListing:ownerUpdateFailed" : "shaderPackListing:ownerFirstFailed"),
        detail: (0, le.n)(Re.error) ? null : Re.error
      });
      else if (Re) {
        const ee = null === Re.renderNotBefore ? 0 : Re.renderNotBefore - je,
          le = String(Math.ceil(ee / 6e4)),
          ne = Me(Qe ? ee > 0 ? "shaderPackListing:ownerUpdateWaiting" : "shaderPackListing:ownerUpdateSoon" : ee > 0 ? "shaderPackListing:ownerFirstWaiting" : "shaderPackListing:ownerFirstSoon", {
            minutes: le
          });
        ae.push({
          tone: "info",
          text: ne,
          detail: null
        })
      }
      return ee.listed || ae.push({
        tone: "info",
        text: Me("shaderPackListing:ownerUnlisted"),
        detail: null
      }), ae
    }

    function ye(ee) {
      return Math.max(1, Math.round(ee / 1024))
    }

    function Ie(ee, Qe, je) {
      return ee instanceof Me.c && ee.errorMessageForUser ? ee.errorMessageForUser : Qe(je)
    }
  },
  8588: (ee, Qe, je) => {
    je.d(Qe, {
      B: () => ae,
      F: () => ne,
      I: () => Re,
      K: () => le,
      N: () => ie,
      R: () => oe,
      U: () => ve,
      W: () => Ke,
      _: () => re,
      d: () => fe,
      f: () => Pe,
      i: () => Ne,
      l: () => Ae,
      n: () => ce,
      o: () => we,
      q: () => he,
      r: () => Ye,
      u: () => Me,
      y: () => Se
    });
    const le = ["forest", "desert", "water", "night", "cave"];
    const Me = {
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
      ae = ["popular", "updated", "newest"],
      Re = 3,
      ne = 32,
      Ye = 300;

    function re(ee, Qe) {
      return ee.slice(0, Qe).replace(/[\uD800-\uDBFF]$/, "")
    }
    const oe = 64,
      Ke = 512,
      ie = 18e5;

    function Ae(ee) {
      const Qe = ee,
        je = null === Qe || void 0 === Qe ? void 0 : Qe.files;
      return "number" === typeof(null === Qe || void 0 === Qe ? void 0 : Qe.apiVersion) && "string" === typeof Qe.name && (null === Qe.author || "string" === typeof Qe.author) && (void 0 === Qe.keepCircleShadows || "boolean" === typeof Qe.keepCircleShadows) && "object" === typeof je && null !== je && Object.values(je).every((ee => "string" === typeof ee))
    }

    function we(ee, Qe) {
      return {
        apiVersion: Qe.apiVersion,
        name: ee.name,
        author: ee.ownerName,
        description: ee.description || null,
        keepCircleShadows: !0 === Qe.keepCircleShadows
      }
    }
    const fe = "Bloxdhub",
      Ne = "https://bloxdhub.com/shaders";

    function Pe(ee) {
      return `https://bloxdhub.com/workshop/${encodeURIComponent(ee)}`
    }
    const me = "Screenshot generation failed.",
      pe = "Its screenshots couldn't be generated:";

    function ce(ee) {
      var Qe;
      return ee === me || null !== (Qe = null === ee || void 0 === ee ? void 0 : ee.startsWith(pe)) && void 0 !== Qe && Qe
    }

    function ve(ee, Qe) {
      return `shaderPacks/${ee}/${Qe}.json`
    }

    function Se(ee, Qe, je, le) {
      return null === Qe.renderId ? he(ee, Qe.baselineVersion, je, le) : `${ee}/${function(ee,Qe,je,le){return`shaderPacks/${ee}/${Qe}/${je}-${le}.webp`}(Qe.packId,Qe.renderId,je,le)}`
    }

    function he(ee, Qe, je, le) {
      return `${ee}/${function(ee,Qe,je){return`shaderPacks/baseline/${ee}/${Qe}-${je}.webp`}(Qe,je,le)}`
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);