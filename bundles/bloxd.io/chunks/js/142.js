export const id = 142;
export const ids = [142];
export const modules = {
  44591: (ee, Pe, Ne) => {
    Ne.r(Pe), Ne.d(Pe, {
      ShaderPackCategory: () => lP
    });
    var Me = Ne(64),
      qe = Ne(1974),
      ye = Ne(1535),
      Ye = Ne(99),
      te = Ne(10217),
      le = Ne(1024),
      se = Ne(5800),
      Qe = Ne(10258),
      xe = Ne(10244),
      Re = Ne(5822),
      Le = Ne(10251),
      me = Ne(5829),
      he = Ne(5839),
      ue = Ne(7938),
      He = Ne(10263),
      Xe = Ne(10286),
      de = Ne(5060),
      Ve = Ne(8114),
      Fe = Ne(5766),
      Se = Ne(5773);
    const Ze = ["none", ...Le.SHADER_PACK_PRESETS, "custom"];

    function je(ee, Pe) {
      return null === ee && Pe ? "low" : function(ee) {
        return null === ee ? "none" : (0, Le.isShaderPackPreset)(ee.preset) ? ee.preset : "custom"
      }(ee)
    }

    function Ke(ee, Pe, Ne) {
      return "low" === ee && Se.i && (Ne || null !== Pe && (0, Se.l)(Pe))
    }

    function ze(ee, Pe) {
      return ee ? "checking" : !1 === Pe ? "noWebGpu" : "unchecked"
    }

    function We(ee, Pe) {
      const Ne = (0, Qe.storedPackOutcome)(ee, Pe);
      return "none" !== Ne.kind || "noCompiler" === Ne.reason || "presetOff" === Ne.reason && null !== ee && null !== Pe && (0, Qe.shaderPackNeedsCheck)(ee, Pe)
    }
    var ke = Ne(1411);
    const De = {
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

    function Je(ee) {
      let {
        value: Pe,
        onChange: Ne,
        busy: Me,
        presetsDisabled: qe,
        lowOffered: ye = !1,
        onlyNone: Ye,
        ownPackName: te,
        t: le
      } = ee;
      const se = Ze.map((ee => {
        const Pe = De[ee];
        return {
          value: ee,
          label: (0, ke.jsxs)(ke.Fragment, {
            children: [(0, ke.jsx)("span", {
              className: "ShaderPackChoiceTitle",
              children: le(Pe.title)
            }), (0, ke.jsx)("span", {
              className: "ShaderPackChoiceSubtitle",
              children: "custom" === ee && null !== te ? (0, Ve.i)(le, "shaderPack:customSubtitlePack", {
                name: te
              }) : le(Pe.subtitle)
            })]
          }),
          disabled: Me || Ye && "none" !== ee || (0, Le.isShaderPackPreset)(ee) && qe && !("low" === ee && ye)
        }
      }));
      return (0, ke.jsx)(de.d, {
        className: "ShaderPackChoices",
        options: se,
        value: Pe,
        onChange: Ne,
        ariaLabel: le("settingsMenu:shaderPack")
      })
    }
    var ve = Ne(10210),
      pe = Ne(2034),
      Ae = Ne(2028),
      ne = Ne(23),
      Ue = Ne(2640),
      we = Ne(2197),
      Ee = Ne(114),
      Te = Ne(39129);

    function oe() {
      const {
        gameState: ee
      } = (0, ne.m)(["gameState"]);
      return "landingPage" === ee || "studio" === ee ? "inPlace" : Ye.featureFlags.isOwnTopLevelSite ? "newTab" : "leaveGame"
    }

    function ge() {
      const {
        pathname: ee,
        search: Pe
      } = (0, pe.s)();
      return function() {
        let Ne = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : `${ee}${Pe}`;
        (0, ue.O)(Ne), (0, we.e)()
      }
    }

    function Ge(ee) {
      const Pe = ge(),
        Ne = (0, Ae.useNavigatePreserveSearch)(),
        qe = (0, Me.useRef)(!1);
      return Me => {
        if ("newTab" !== ee) return "inPlace" === ee ? (Pe(), void Ne(Me)) : void(qe.current || (qe.current = !0, async function() {
          const ee = "shaderPackListing:leaveGameToBrowse";
          return Ue.gameBridge.latest("connectedGame").replay ? (0, Te.c)(ee) : (0, Te.d)(ee)
        }().then((ee => {
          ee && (Pe("/"), Ne(Me))
        })).finally((() => {
          qe.current = !1
        }))));
        window.open(Ee.currentUrl.mergeSearchParamsInto(Me), "_blank", "noopener")
      }
    }

    function re(ee) {
      let {
        to: Pe,
        className: Ne,
        children: Me
      } = ee;
      const qe = oe(),
        ye = ge(),
        Ye = Ge(qe);
      return "leaveGame" === qe ? (0, ke.jsx)("a", {
        className: Ne,
        role: "link",
        tabIndex: 0,
        "data-pad-focusable": !0,
        onClick: () => {
          Ye(Pe)
        },
        onKeyDown: ee => {
          "Enter" === ee.key && ee.target === ee.currentTarget && (ee.preventDefault(), Ye(Pe))
        },
        children: Me
      }) : (0, ke.jsx)(Ae.LinkPreserveSearch, {
        to: Pe,
        className: Ne,
        target: "newTab" === qe ? "_blank" : void 0,
        onClick: () => {
          "inPlace" === qe && ye()
        },
        children: Me
      })
    }
    var Be = Ne(1373),
      Ce = Ne.n(Be),
      fe = Ne(5808),
      Ie = Ne(1874),
      ie = Ne(10203);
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
      ce = {
        failed: "shaderPack:statusFailedPreset",
        failedRecheck: "shaderPack:statusFailedRecheckPreset",
        unchecked: "shaderPack:statusUncheckedPreset",
        noWebGpu: "shaderPack:statusOffNoWebGpu"
      };

    function ae(ee, Pe, Ne) {
      const Me = void 0 !== Pe.preset ? ce[ee] : void 0;
      return void 0 !== Me ? Me : "failed" === ee && Ne ? "shaderPack:notThisBrowser" : "failedRecheck" === ee && Pe.listing ? "shaderPack:statusFailedRecheckListed" : Oe[ee]
    }

    function be(ee) {
      var Pe, Ne;
      let {
        stored: Me,
        checking: qe,
        webGpuUsable: ye,
        changePending: Ye,
        compiler: te,
        t: le
      } = ee;
      const se = function(ee, Pe, Ne, Me, qe) {
          const ye = (0, Qe.storedPackOutcome)(ee, qe);
          return "none" === ye.kind ? "noCompiler" === ye.reason ? Pe ? "checking" : "noCompiler" : "presetOff" === ye.reason ? (0, Qe.shaderPackNeedsCheck)(ee, qe) ? ze(Pe, Ne) : "failedRecheck" : "otherApiVersion" === ye.reason ? "wrongApiVersion" : "failed" : (0, Fe.w)() ? "harnessBuild" : "blocked" === ye.kind ? (0, Qe.shaderPackNeedsCheck)(ee, qe) ? ze(Pe, Ne) : "failedRecheck" : !1 !== Ne || Se.i && (0, Se.l)(ee) ? Me ? "readyAfterReload" : "ready" : "offNoWebGpu"
        }(Me, qe, ye, Ye, te),
        Re = "failed" === se || "failedRecheck" === se,
        Le = Re || "wrongApiVersion" === se || "noCompiler" === se,
        me = "ready" === se || "readyAfterReload" === se,
        he = me ? Me.validation.offInStrict : [],
        ue = Re ? (0, xe.e)(Me.validation) : null,
        He = null !== (Pe = null === ue || void 0 === ue ? void 0 : ue.warnings) && void 0 !== Pe ? Pe : me && null !== (Ne = Me.validation.warnings) && void 0 !== Ne ? Ne : [];
      return (0, ke.jsxs)(ke.Fragment, {
        children: [(0, ke.jsxs)("div", {
          className: Ce()("ShaderPackStatus", {
            Ready: "ready" === se,
            Failed: Le
          }),
          children: ["ready" === se && (0, ke.jsx)(Ie.b, {
            name: "circle-check"
          }), Le && (0, ke.jsx)(Ie.b, {
            name: "triangle-exclamation"
          }), "harnessBuild" === se ? (0, Fe.f)() : le(ae(se, Me, !0 === (null === ue || void 0 === ue ? void 0 : ue.forWarnings)), {
            packVersion: String(Me.manifest.apiVersion),
            version: String(fe.e)
          })]
        }), ue && (0, ke.jsx)(ie.d, {
          diagnostics: ue.errors,
          more: Me.validation.moreErrors,
          t: le
        }), (0, ke.jsx)(ie.h, {
          className: "ShaderPackStatus OffInStrict",
          label: "shaderPack:offInStrict",
          diagnostics: he,
          t: le
        }), (0, ke.jsx)(ie.h, {
          className: "ShaderPackStatus NotEveryBrowser",
          label: "shaderPack:notEveryBrowser",
          diagnostics: He,
          t: le
        })]
      })
    }

    function eP(ee) {
      let {
        webGpuUsable: Pe,
        changePending: Ne,
        t: Me
      } = ee;
      const qe = function(ee) {
        let Pe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return !1 !== ee || Se.i ? Pe ? "readyAfterReload" : "ready" : "offNoWebGpu"
      }(Pe, Ne);
      return (0, ke.jsxs)("div", {
        className: Ce()("ShaderPackStatus", {
          Ready: "ready" === qe
        }),
        children: ["ready" === qe && (0, ke.jsx)(Ie.b, {
          name: "circle-check"
        }), Me(Oe[qe])]
      })
    }
    var PP = Ne(1993),
      NP = Ne(1089);

    function MP(ee) {
      let {
        pack: Pe,
        keptAside: Ne,
        removeDisabled: Me,
        RJ: ye,
        paused: Ye,
        t: te,
        ...le
      } = ee;
      const {
        name: se,
        author: Qe,
        description: xe
      } = Pe.manifest;
      return (0, ke.jsxs)("div", {
        className: Ce()("SettingBox ShaderPackSummary", {
          KeptAside: Ne
        }),
        children: [(0, ke.jsxs)("div", {
          className: "ShaderPackSummaryHeader",
          children: [(0, ke.jsxs)("div", {
            children: [(0, ke.jsx)("div", {
              className: "ShaderPackName",
              children: se
            }), Qe && (0, ke.jsx)("div", {
              className: "ShaderPackAuthor",
              children: (0, Ve.i)(te, "shaderPack:byAuthor", {
                author: Qe
              })
            }), xe && (0, ke.jsx)("div", {
              className: "ShaderPackDescription",
              children: xe
            }), Pe.listing && (0, ke.jsx)("div", {
              className: "ShaderPackAuthor",
              children: (0, ke.jsx)(re, {
                to: (0, ue.fb)(Pe.listing.packId),
                className: "ShaderPackListingLink",
                children: te("shaderPackListing:openPackPage")
              })
            })]
          }), (0, ke.jsx)(qe.V, {
            disabled: Me,
            onClick: ye,
            children: te("shaderPack:removePack")
          })]
        }), !Ne && !Ye && (0, ke.jsx)(be, {
          stored: Pe,
          t: te,
          ...le
        })]
      })
    }
    var qP = Ne(38841);
    const yP = {
      none: "settings.shader_pack_preset.none",
      low: "settings.shader_pack_preset.low",
      high: "settings.shader_pack_preset.high",
      ultra: "settings.shader_pack_preset.ultra",
      custom: "settings.shader_pack_preset.custom"
    };

    function YP(ee) {
      const [Pe, Ne] = (0, Me.useState)(ee);
      return (0, Me.useEffect)((() => {
        function Pe() {
          Ne(ee())
        }
        return Pe(), (0, he.subscribeShaderPackPresetV2)(Pe)
      }), [ee]), Pe
    }

    function tP(ee) {
      return null !== ee && void 0 === ee.preset ? ee : null
    }

    function lP(ee) {
      var Pe;
      let {
        setApplySettingsCallback: Ne
      } = ee;
      const {
        t: de
      } = (0, ye.D)(), Ve = Ge(oe()), [Fe, Se] = (0, Me.useState)(null), Ze = YP(he.shaderPackPresetV2ShowsLow) && null === Fe, ze = YP(he.shaderPackPresetV2OffersLow), De = (0, Me.useRef)(!1);
      (0, Me.useEffect)((() => {
        Ze && (De.current = !0)
      }), [Ze]);
      const [pe, Ae] = (0, Me.useState)(null), [ne, Ue] = (0, Me.useState)(null), [we, Ee] = (0, Me.useState)(null), [Te] = (0, Me.useState)(le.g), [ge, Be] = (0, Me.useState)(!1), [Ce, fe] = (0, Me.useState)(!0), [Ie, ie] = (0, Me.useState)(!1), Oe = (0, NP.e)(), [ce, ae] = (0, Me.useState)(null), {
        loading: lP,
        error: sP,
        setError: QP,
        onFiles: xP
      } = (0, ve.g)((async ee => {
        const Pe = await (0, te.loadPageShaderPackCompiler)();
        if (!Pe) return void QP(de("shaderPack:compilerUnavailable"));
        Ue(Pe);
        const Ne = (0, Qe.toStoredShaderPack)(ee, await (0, xe.l)(Pe, ee.files));
        await (0, Qe.saveShaderPack)(Ne, Pe) ? (Ae(null), Se(Ne), RP(Fe, Ne, Pe)) : QP(de("shaderPack:saveFailed"))
      }));

      function RP(ee, Pe, Me) {
        (0, he.noteShaderPackPresetV2Changed)(),
        function(ee, Pe, Ne, Me) {
          return Ne || arguments.length > 4 && void 0 !== arguments[4] && arguments[4] || We(ee, Me) || We(Pe, Me)
        }(ee, Pe, (0, se.e)(), Me, De.current) && ((0, se.i)(), Ne(Xe.m))
      }
      async function LP(ee, Pe) {
        fe(!0), ae(ee), QP(null);
        try {
          await Pe()
        } catch (Ne) {
          console.error("Failed to change the shader pack", Ne), QP(de("shaderPack:unexpectedError"))
        } finally {
          fe(!1), ae(null)
        }
      }(0, Me.useEffect)((() => {
        let ee = !1;
        return async function() {
          const Pe = (0, Ye.hasUsableWebGpuAdapter)(),
            [Ne, Me] = await Promise.all([(0, Re.f)(), (0, Qe.loadOwnShaderPack)()]);
          if (ee) return;
          Se(Ne), Ae(Me), ie(!0), fe(!1);
          const qe = null !== Ne ? (0, te.loadPageShaderPackCompiler)() : null,
            ye = await Pe;
          if (ee) return;
          Ee(ye), ye || (0, qP.e)().then((Pe => {
            ee || Be(Pe)
          }));
          const le = await qe;
          if (ee) return;
          if (Ue(le), null === Ne || null === le) return;
          const se = await (0, Le.withCurrentPreset)(Ne, le),
            me = ye && !(0, NP.e)() && (0, Qe.shaderPackNeedsCheck)(se, le) ? await (0, xe.h)(se, le) : se;
          ee || me === Ne || Se((ee => ee === Ne ? me : ee))
        }().catch((Pe => {
          console.error("Failed to load the stored shader pack", Pe), ee || QP(de("shaderPack:unexpectedError"))
        })).finally((() => {
          ee || (fe(!1), ie(!1))
        })), () => {
          ee = !0
        }
      }), []);
      const mP = null !== ce && void 0 !== ce ? ce : Ce ? null : je(Fe, Ze),
        hP = tP(Fe),
        uP = null !== hP && void 0 !== hP ? hP : pe,
        HP = {
          checking: Ie,
          webGpuUsable: we,
          changePending: (0, se.e)(),
          compiler: ne,
          t: de
        };
      return (0, ke.jsxs)("div", {
        className: "ShaderPackCategory SettingsMenuRightInner",
        children: [(0, ke.jsx)("div", {
          className: "ShaderPackIntro",
          children: de("shaderPack:intro")
        }), (0, ke.jsx)(Je, {
          value: mP,
          onChange: function(ee) {
            const Pe = je(Fe, Ze);
            ee !== Pe && ("custom" === ee && null === pe || (0, PP.reportAnalyticsClick)({
              id: yP[ee],
              value: Pe
            }), "custom" !== ee ? function(ee) {
              if ("low" === ee && ze) return LP("low", (async () => {
                if (!await (0, Qe.switchShaderPack)(null, ne)) return void QP(de("shaderPack:saveFailed"));
                (0, he.noteShaderPackPresetV2BackToArm)();
                const ee = tP(Fe);
                null !== ee && Ae(ee), Se(null), (0, se.i)(), Ne(Xe.m)
              }));
              LP(ee, (async () => {
                let Pe = ne,
                  Ne = null;
                if ("none" !== ee) {
                  if (Pe = await (0, te.loadPageShaderPackCompiler)(), !Pe) return void QP(de("shaderPack:compilerUnavailable"));
                  Ue(Pe);
                  const Me = await (0, Le.loadShaderPackPreset)(ee);
                  Ne = (0, Le.toStoredPreset)(Me, await (0, xe.l)(Pe, Me.files, ee), ee)
                }
                if (!await (0, Qe.switchShaderPack)(Ne, Pe)) return void QP(de("shaderPack:saveFailed"));
                "low" === ee && (0, me.noteLowPresetChosen)();
                const Me = tP(Fe);
                null !== Me && Ae(Me), Se(Ne), RP(Oe ? null : Fe, Ne, Pe)
              }))
            }(ee) : null !== pe ? LP("custom", (async () => {
              const ee = null !== ne && void 0 !== ne ? ne : await (0, te.loadPageShaderPackCompiler)();
              Ue(ee);
              const Pe = await (0, Qe.restoreOwnShaderPack)(ee);
              if (null !== Pe) {
                if (Ae(null), Se(Pe), RP(Fe, Pe, ee), we && null !== ee && (0, Qe.shaderPackNeedsCheck)(Pe, ee)) {
                  ie(!0);
                  try {
                    const Ne = await (0, xe.h)(Pe, ee);
                    Se((ee => ee === Pe ? Ne : ee))
                  } finally {
                    ie(!1)
                  }
                }
              } else QP(de("shaderPack:saveFailed"))
            })) : Ve(ue.Z))
          },
          busy: Ce || lP,
          presetsDisabled: Ie || !0 !== we,
          lowOffered: ze,
          onlyNone: Oe,
          ownPackName: null !== (Pe = null === uP || void 0 === uP ? void 0 : uP.manifest.name) && void 0 !== Pe ? Pe : null,
          t: de
        }), Oe ? (0, ke.jsx)("div", {
          className: "SettingsBoxWarning",
          children: de(null !== Fe ? "shaderPack:pausedOnIosKept" : "shaderPack:pausedOnIos")
        }) : !1 === we && !Ke(mP, Fe, ze) && (0, ke.jsx)("div", {
          className: "SettingsBoxWarning",
          children: de(Te ? "shaderPack:needsWebGpuDisabledUntilRestart" : ge ? "shaderPack:needsFullWebGpu" : "shaderPack:needsWebGpu")
        }), null !== sP && (0, ke.jsxs)("div", {
          className: "ShaderPackCategoryError",
          children: [de("general:error"), ": ", sP]
        }), (0, Le.isShaderPackPreset)(mP) && !Oe && (0, ke.jsx)("div", {
          className: "SettingBox ShaderPackSummary",
          children: (null === Fe || void 0 === Fe ? void 0 : Fe.preset) === mP && null === ce ? (0, ke.jsx)(be, {
            stored: Fe,
            ...HP
          }) : Ze && null === ce ? (0, ke.jsx)(eP, {
            webGpuUsable: we,
            changePending: (0, se.e)(),
            t: de
          }) : (0, ke.jsx)("div", {
            className: "ShaderPackStatus",
            children: de("shaderPack:statusChecking")
          })
        }), (0, ke.jsx)(re, {
          to: ue.Z,
          className: "ShaderPackBrowseLink",
          children: (0, ke.jsx)(qe.m, {
            className: "ShaderPackBrowseButton",
            children: de("shaderPackListing:browse")
          })
        }), uP && (0, ke.jsx)(MP, {
          pack: uP,
          keptAside: null === hP,
          removeDisabled: Ce || lP,
          RJ: function() {
            return LP(null, (async () => {
              if (null === tP(Fe)) return await (0, Qe.forgetOwnShaderPack)(), void Ae(null);
              await (0, Qe.removeShaderPack)(), Se(null), RP(Oe ? null : Fe, null, ne)
            }))
          },
          paused: Oe,
          ...HP
        }), (0, ke.jsx)(ve.c, {
          busy: Ce || lP || Ie,
          disabled: Ce || lP || Ie || !0 !== we || Oe,
          onFiles: xP,
          footer: Ye.featureFlags.isOwnTopLevelSite && (0, ke.jsx)(He.c, {
            className: "ShaderPackCategoryHelp"
          })
        })]
      })
    }
  },
  10203: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => te,
      h: () => le
    });
    var Me = Ne(1874),
      qe = Ne(8114),
      ye = Ne(1411);
    const Ye = {
      strict: "shaderPack:variantStrict",
      nonStrict: "shaderPack:variantNonStrict",
      terrain: "shaderPack:variantTerrain",
      liquid: "shaderPack:variantLiquid",
      model: "shaderPack:variantModel",
      sky: "shaderPack:variantSky"
    };

    function te(ee) {
      let {
        diagnostics: Pe,
        more: Ne = 0,
        t: Me
      } = ee;
      return (0, ye.jsxs)("ul", {
        className: "ShaderPackDiagnostics",
        children: [Pe.map(((ee, Pe) => {
          const Ne = (0, qe.f)(ee),
            te = function(ee, Pe) {
              const Ne = (0, qe.b)(null !== ee && void 0 !== ee ? ee : []);
              if (0 === Ne.length) return null;
              return Ne.map((ee => ee.map((ee => Pe(Ye[ee]))).join(", "))).join("; ")
            }(ee.variants, Me);
          return (0, ye.jsxs)("li", {
            children: [Ne && (0, ye.jsx)("span", {
              className: "ShaderPackDiagnosticLocation",
              children: Ne
            }), ee.message, te && (0, ye.jsx)("span", {
              className: "ShaderPackDiagnosticVariants",
              children: Me("shaderPack:onlyIn", {
                variants: te
              })
            })]
          }, Pe)
        })), Ne > 0 && (0, ye.jsx)("li", {
          children: Me("shaderPack:moreErrors", {
            count: String(Ne)
          })
        })]
      })
    }

    function le(ee) {
      let {
        className: Pe,
        label: Ne,
        diagnostics: qe,
        t: Ye
      } = ee;
      return 0 === qe.length ? null : (0, ye.jsxs)(ye.Fragment, {
        children: [(0, ye.jsxs)("div", {
          className: Pe,
          children: [(0, ye.jsx)(Me.b, {
            name: "triangle-exclamation"
          }), " ", Ye(Ne)]
        }), (0, ye.jsx)(te, {
          diagnostics: qe,
          t: Ye
        })]
      })
    }
  },
  10210: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => he,
      g: () => ue
    });
    var Me = Ne(64),
      qe = Ne(1373),
      ye = Ne.n(qe),
      Ye = Ne(8062),
      te = Ne(1982),
      le = Ne(1874),
      se = Ne(1535),
      Qe = Ne(10212),
      xe = Ne(6202),
      Re = Ne(8114),
      Le = Ne(8117),
      me = Ne(1411);

    function he(ee) {
      let {
        busy: Pe,
        disabled: Ne,
        onFiles: Me,
        footer: qe
      } = ee;
      const {
        t: Qe
      } = (0, se.D)(), {
        getRootProps: xe,
        getInputProps: Re,
        isDragActive: he,
        open: ue
      } = (0, Ye.e)({
        onDrop: Me,
        noClick: !0,
        noKeyboard: !0,
        useFsAccessApi: !1,
        disabled: Ne
      });
      return (0, me.jsxs)("div", {
        ...xe({
          className: ye()("ShaderPackDropZone", {
            ActiveDrag: he,
            Disabled: Ne
          })
        }),
        children: [(0, me.jsx)("input", {
          ...Re({
            webkitdirectory: "true"
          })
        }), (0, me.jsxs)("div", {
          className: "ShaderPackDropZoneBody",
          children: [Pe && (0, me.jsx)(te.b, {}), !Pe && (0, me.jsxs)(me.Fragment, {
            children: [(0, me.jsx)("div", {
              className: "ShaderPackDropZoneIcon",
              children: (0, me.jsx)(le.b, {
                name: "up-from-bracket"
              })
            }), (0, me.jsx)("div", {
              className: "ShaderPackDropZoneInstructions",
              children: Qe((0, Le.e)() ? "shaderPack:dropHere" : "shaderPack:chooseZipInstructions")
            }), (0, me.jsx)(Le.c, {
              disabled: Ne,
              openFolderPicker: ue,
              onFiles: Me
            })]
          })]
        }), qe && (0, me.jsx)("div", {
          className: "ShaderPackDropZoneFooter",
          onDrop: ee => {
            ee.preventDefault()
          },
          children: qe
        })]
      })
    }

    function ue(ee) {
      const {
        t: Pe
      } = (0, se.D)(), [Ne, qe] = (0, Me.useState)(!1), [ye, Ye] = (0, Me.useState)(null), te = (0, Me.useRef)(!1);
      return {
        loading: Ne,
        error: ye,
        setError: Ye,
        onFiles: async function(Ne) {
          if (!te.current) {
            te.current = !0, qe(!0), Ye(null);
            try {
              await ee(await (0, Qe.e)(Ne))
            } catch (Me) {
              Me instanceof xe.d ? Ye((0, Re.i)(Pe, Me.translationKey, Me.params)) : (console.error("Failed to load the shader pack", Me), Ye(Pe("shaderPack:unexpectedError")))
            } finally {
              te.current = !1, qe(!1)
            }
          }
        }
      }
    }
  },
  10263: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => Re
    });
    var Me = Ne(64),
      qe = Ne(7942),
      ye = Ne(1535),
      Ye = Ne(7938),
      te = Ne(1411);
    const le = "\ue000",
      se = "\ue001",
      Qe = new RegExp(`([${le}${se}])`);

    function xe(ee) {
      let {
        href: Pe,
        text: Ne
      } = ee;
      return (0, te.jsx)("a", {
        className: "ShaderPackHelpLink",
        href: Pe,
        target: "_blank",
        rel: "noopener noreferrer",
        children: Ne
      })
    }

    function Re(ee) {
      let {
        className: Pe
      } = ee;
      const {
        t: Ne
      } = (0, ye.D)(), Re = Ne("shaderPackListing:bloxdhubHelp", {
        site: le,
        docs: se
      }).split(Qe);
      return (0, te.jsx)("p", {
        className: Pe,
        children: Re.map(((ee, Pe) => ee === le ? (0, te.jsx)(xe, {
          href: qe.j,
          text: qe.e
        }, Pe) : ee === se ? (0, te.jsx)(xe, {
          href: Ye.b,
          text: Ne("shaderPackListing:docsLinkText")
        }, Pe) : (0, te.jsx)(Me.Fragment, {
          children: ee
        }, Pe)))
      })
    }
  },
  7938: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      A: () => pe,
      C: () => oe,
      F: () => he,
      H: () => Xe,
      L: () => ke,
      O: () => xe,
      P: () => Je,
      Q: () => ue,
      S: () => Te,
      V: () => we,
      Z: () => Ye,
      b: () => le,
      bb: () => Ee,
      e: () => de,
      fb: () => se,
      h: () => ze,
      jb: () => te,
      l: () => He,
      n: () => Le,
      nb: () => ne,
      pb: () => Ue,
      r: () => Re,
      tb: () => Ve,
      ub: () => De,
      v: () => ve,
      z: () => me
    });
    var Me = Ne(7942),
      qe = Ne(742),
      ye = Ne(7068);
    const Ye = "/shader-packs",
      te = `${Ye}/publish`,
      le = "/docs/shaders";

    function se(ee) {
      return `${Ye}/${encodeURIComponent(ee)}`
    }
    let Qe = null;

    function xe(ee) {
      Qe = ee
    }

    function Re() {
      return Qe
    }

    function Le() {
      Qe = null
    }

    function me(ee) {
      return ee.playerHasRank("developer") || ee.playerHasRank("admin")
    }
    const he = ["terrain", "water", "models", "sky", "sunShadows", "strict"],
      ue = {
        terrain: "shaderPackListing:filterTerrain",
        water: "shaderPackListing:filterWater",
        models: "shaderPackListing:filterModels",
        sky: "shaderPackListing:filterSky",
        sunShadows: "shaderPackListing:filterShadows",
        strict: "shaderPackListing:filterAllGames"
      };

    function He(ee, Pe) {
      return ee.withFeatures.includes(Pe) ? "with" : ee.withoutFeatures.includes(Pe) ? "without" : null
    }

    function Xe(ee) {
      return null === ee ? "with" : "with" === ee ? "without" : null
    }

    function de(ee) {
      return "with" === ee ? "only" : null === ee ? "include" : void 0
    }

    function Ve(ee, Pe) {
      const Ne = He(ee, Pe),
        Me = ee => ee.filter((ee => ee !== Pe));
      return {
        withFeatures: null === Ne ? [...ee.withFeatures, Pe] : Me(ee.withFeatures),
        withoutFeatures: "with" === Ne ? [...ee.withoutFeatures, Pe] : Me(ee.withoutFeatures)
      }
    }
    const Fe = "section",
      Se = "sort",
      Ze = "filters",
      je = "q",
      Ke = "banned",
      ze = "popular",
      We = "strict";

    function ke(ee) {
      var Pe, Ne, qe;
      const Ye = ee.get(Fe),
        te = (null !== (Pe = ee.get(Ze)) && void 0 !== Pe ? Pe : We).split(","),
        le = ee.get(Ke);
      return {
        section: "favourites" === Ye || "mine" === Ye ? Ye : "explore",
        sort: null !== (Ne = Me.D.find((Pe => Pe === ee.get(Se)))) && void 0 !== Ne ? Ne : ze,
        withFeatures: he.filter((ee => te.includes(ee) && !te.includes(`-${ee}`))),
        withoutFeatures: he.filter((ee => te.includes(`-${ee}`))),
        searchQuery: (null === (qe = ee.get(je)) || void 0 === qe ? void 0 : qe.slice(0, Me.M)) || null,
        pageNumber: (0, ye.f)(ee.get(ye.e)),
        banned: "only" === le ? "with" : "include" === le ? null : "without"
      }
    }

    function De(ee, Pe) {
      var Ne;
      const Me = Ae(Pe);
      (0, ye.h)(ee, Fe, "explore" === Pe.section ? null : Pe.section), (0, ye.h)(ee, Se, Pe.sort === ze ? null : Pe.sort), (0, ye.h)(ee, Ze, Me === We ? null : Me), (0, ye.h)(ee, je, Pe.searchQuery), (0, ye.h)(ee, Ke, null !== (Ne = de(Pe.banned)) && void 0 !== Ne ? Ne : null), (0, ye.i)(ee, Pe.pageNumber)
    }

    function Je(ee) {
      const Pe = new URLSearchParams;
      return De(Pe, {
        section: "explore",
        sort: ze,
        withFeatures: "strict" === ee ? [ee] : [ee, "strict"],
        withoutFeatures: [],
        searchQuery: null,
        pageNumber: 1,
        banned: "without"
      }), `${Ye}?${Pe.toString()}`
    }

    function ve(ee) {
      return Ae(ee) === We
    }

    function pe(ee) {
      return null !== ee.searchQuery || "with" === ee.banned || Ae(ee) !== We
    }

    function Ae(ee) {
      return he.flatMap((Pe => {
        const Ne = He(ee, Pe);
        return "with" === Ne ? [Pe] : "without" === Ne ? [`-${Pe}`] : []
      })).join(",")
    }
    const ne = {
        popular: "shaderPackListing:sortPopular",
        updated: "shaderPackListing:sortUpdated",
        newest: "shaderPackListing:sortNewest"
      },
      Ue = {
        forest: "shaderPackListing:viewForest",
        desert: "shaderPackListing:viewDesert",
        water: "shaderPackListing:viewWater",
        night: "shaderPackListing:viewNight",
        cave: "shaderPackListing:viewCave"
      };

    function we(ee) {
      return Math.round(100 * Math.max(0, 1 - 1 / ee))
    }

    function Ee(ee, Pe, Ne, qe) {
      const ye = [];
      ee.isBanned && ye.push({
        tone: "warning",
        text: qe("shaderPackListing:ownerBanned"),
        detail: null
      });
      const {
        pending: Ye
      } = ee;
      if (null === ee.brokenError || Ye && !Ye.error || ye.push({
          tone: "warning",
          text: qe("shaderPackListing:ownerBroken"),
          detail: ee.brokenError
        }), null !== Ye && void 0 !== Ye && Ye.error) ye.push({
        tone: "warning",
        text: qe(Pe ? "shaderPackListing:ownerUpdateFailed" : "shaderPackListing:ownerFirstFailed"),
        detail: (0, Me.p)(Ye.error) ? null : Ye.error
      });
      else if (Ye) {
        const ee = null === Ye.renderNotBefore ? 0 : Ye.renderNotBefore - Ne,
          Me = String(Math.ceil(ee / 6e4)),
          te = qe(Pe ? ee > 0 ? "shaderPackListing:ownerUpdateWaiting" : "shaderPackListing:ownerUpdateSoon" : ee > 0 ? "shaderPackListing:ownerFirstWaiting" : "shaderPackListing:ownerFirstSoon", {
            minutes: Me
          });
        ye.push({
          tone: "info",
          text: te,
          detail: null
        })
      }
      return ee.listed || ye.push({
        tone: "info",
        text: qe("shaderPackListing:ownerUnlisted"),
        detail: null
      }), ye
    }

    function Te(ee) {
      return Math.max(1, Math.round(ee / 1024))
    }

    function oe(ee, Pe, Ne) {
      return ee instanceof qe.b && ee.errorMessageForUser ? ee.errorMessageForUser : Pe(Ne)
    }
  },
  10244: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => Qe,
      h: () => Le,
      l: () => xe
    });
    var Me = Ne(5773),
      qe = Ne(10251),
      ye = Ne(10258),
      Ye = Ne(5842),
      te = Ne(806);
    const le = 100,
      se = ["Not implemented as constant expression", "invalid `switch` case selector value"];

    function Qe(ee) {
      var Pe;
      const Ne = null !== (Pe = ee.warnings) && void 0 !== Pe ? Pe : [],
        Me = ee.errors.length > 0 && 0 === ee.moreErrors && ee.errors.every((ee => null !== ee.file && se.some((Pe => ee.message.includes(Pe))) && Ne.some((Pe => Pe.file === ee.file && Pe.line === ee.line))));
      return Me ? {
        forWarnings: Me,
        errors: Ne,
        warnings: []
      } : {
        forWarnings: Me,
        errors: ee.errors,
        warnings: Ne
      }
    }

    function xe(ee, Pe, Ne) {
      let Me = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, te.y)();
      return Re(ee, ee.fn(Pe, (0, Ye.shaderPackTextures)()), Ne, Me)
    }
    async function Re(ee, Pe, Ne, qe) {
      if (Pe.errors.length > 0) return me(ee, Pe.errors, Pe);
      const ye = await
      function(ee) {
        return (0, te.c)(ee, "validate the shader pack")
      }(qe);
      if (!ye) return null;
      if (void 0 !== Ne && (0, Me.v)(Ne)) return me(ee, [], Pe);
      const Ye = await async function(ee) {
        try {
          return await ee.requestDevice()
        } catch (Pe) {
          return console.error("Couldn't get a WebGPU device to validate the shader pack.", Pe), null
        }
      }(ye);
      if (!Ye) return null;
      let le = !1;
      Ye.lost.then((() => {
        le = !0
      }));
      try {
        const Ne = await Promise.all(Pe.validationModules.map((Pe => async function(ee, Pe, Ne) {
          Pe.pushErrorScope("validation");
          const Me = Pe.createShaderModule({
              code: Ne.code
            }),
            qe = Pe.popErrorScope(),
            {
              messages: ye
            } = await Me.getCompilationInfo(),
            Ye = ye.filter((ee => "error" === ee.type)).map((Pe => ee.mapValidationMessage(Ne, Pe))),
            te = await qe;
          te && 0 === Ye.length && Ye.push({
            file: null,
            line: 0,
            message: te.message,
            variants: [Ne.key]
          });
          return Ye
        }(ee, Ye, Pe))));
        return le ? null : me(ee, ee.PU(Ne.flat()), Pe)
      } catch (se) {
        return console.error("Couldn't validate the shader pack on WebGPU.", se), null
      } finally {
        Ye.destroy()
      }
    }
    async function Le(ee, Pe) {
      var Ne, Me;
      let le = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => Pe.fn((0, ye.storedShaderPackFiles)(ee), (0, Ye.shaderPackTextures)());
      if (!(0, ye.shaderPackNeedsCheck)(ee, Pe) || (0, ye.isOtherApiVersion)(ee) || null !== (Ne = ee.validation) && void 0 !== Ne && Ne.failedInGame) return ee;
      const se = await Re(Pe, le(), (0, qe.shippedPresetOf)(ee), (0, te.y)());
      if (!se) return ee;
      const Qe = !1 === (null === (Me = ee.validation) || void 0 === Me ? void 0 : Me.ok) && !ee.validation.fromRecheck,
        xe = {
          ...ee,
          validation: Qe ? se : {
            ...se,
            fromRecheck: !0
          }
        };
      return await (0, ye.replaceShaderPack)(ee, xe, Pe) || console.warn("Didn't save the shader pack's validation result: the stored pack changed or couldn't be written"), xe
    }

    function me(ee, Pe, Ne) {
      return {
        headerVersion: (0, ye.pageShaderPackValidationVersion)(ee),
        ok: 0 === Pe.length,
        errors: Pe.slice(0, le),
        moreErrors: Math.max(0, Pe.length - le),
        offInStrict: Ne.offInStrict,
        warnings: Ne.warnings
      }
    }
  },
  7942: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      D: () => ye,
      E: () => te,
      F: () => Ye,
      J: () => Me,
      L: () => Re,
      M: () => Qe,
      Q: () => Fe,
      R: () => xe,
      S: () => se,
      e: () => he,
      f: () => He,
      j: () => ue,
      m: () => Le,
      p: () => Ve,
      q: () => me,
      r: () => Ze,
      u: () => le,
      w: () => qe,
      z: () => Se
    });
    const Me = ["forest", "desert", "water", "night", "cave"];
    const qe = {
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
      ye = ["popular", "updated", "newest"],
      Ye = 3,
      te = 32,
      le = 300;

    function se(ee, Pe) {
      return ee.slice(0, Pe).replace(/[\uD800-\uDBFF]$/, "")
    }
    const Qe = 64,
      xe = 512,
      Re = 18e5;

    function Le(ee) {
      const Pe = ee,
        Ne = null === Pe || void 0 === Pe ? void 0 : Pe.files;
      return "number" === typeof(null === Pe || void 0 === Pe ? void 0 : Pe.apiVersion) && "string" === typeof Pe.name && (null === Pe.author || "string" === typeof Pe.author) && (void 0 === Pe.keepCircleShadows || "boolean" === typeof Pe.keepCircleShadows) && "object" === typeof Ne && null !== Ne && Object.values(Ne).every((ee => "string" === typeof ee))
    }

    function me(ee, Pe) {
      return {
        apiVersion: Pe.apiVersion,
        name: ee.name,
        author: ee.ownerName,
        description: ee.description || null,
        keepCircleShadows: !0 === Pe.keepCircleShadows
      }
    }
    const he = "Bloxdhub",
      ue = "https://bloxdhub.com/shaders";

    function He(ee) {
      return `https://bloxdhub.com/workshop/${encodeURIComponent(ee)}`
    }
    const Xe = "Screenshot generation failed.",
      de = "Its screenshots couldn't be generated:";

    function Ve(ee) {
      var Pe;
      return ee === Xe || null !== (Pe = null === ee || void 0 === ee ? void 0 : ee.startsWith(de)) && void 0 !== Pe && Pe
    }

    function Fe(ee, Pe) {
      return `shaderPacks/${ee}/${Pe}.json`
    }

    function Se(ee, Pe, Ne, Me) {
      return null === Pe.renderId ? Ze(ee, Pe.baselineVersion, Ne, Me) : `${ee}/${function(ee,Pe,Ne,Me){return`shaderPacks/${ee}/${Pe}/${Ne}-${Me}.webp`}(Pe.packId,Pe.renderId,Ne,Me)}`
    }

    function Ze(ee, Pe, Ne, Me) {
      return `${ee}/${function(ee,Pe,Ne){return`shaderPacks/baseline/${ee}/${Pe}-${Ne}.webp`}(Pe,Ne,Me)}`
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);