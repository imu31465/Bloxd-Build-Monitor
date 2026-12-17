export const id = 142;
export const ids = [142];
export const modules = {
  44709: (OO, DO, MO) => {
    MO.r(DO), MO.d(DO, {
      ShaderPackCategory: () => kD
    });
    var TO = MO(63),
      SO = MO(1940),
      HO = MO(1489),
      IO = MO(96),
      uO = MO(10060),
      kO = MO(964),
      aO = MO(5667),
      QO = MO(10096),
      LO = MO(10081),
      gO = MO(5689),
      zO = MO(10088),
      EO = MO(5691),
      PO = MO(5711),
      xO = MO(7815),
      XO = MO(10098),
      pO = MO(10125),
      wO = MO(4987),
      CO = MO(7937),
      ZO = MO(5639),
      KO = MO(5641);
    const UO = ["none", ...zO.SHADER_PACK_PRESETS, "custom"];

    function sO(OO, DO) {
      return null === OO && DO ? "low" : function(OO) {
        return null === OO ? "none" : (0, zO.isShaderPackPreset)(OO.preset) ? OO.preset : "custom"
      }(OO)
    }

    function AO(OO, DO, MO) {
      return "low" === OO && KO.d && (MO || null !== DO && (0, KO.g)(DO))
    }

    function RO(OO, DO) {
      return OO ? "checking" : !1 === DO ? "noWebGpu" : "unchecked"
    }

    function jO(OO, DO) {
      const MO = (0, QO.storedPackOutcome)(OO, DO);
      return "none" !== MO.kind || "noCompiler" === MO.reason || "presetOff" === MO.reason && null !== OO && null !== DO && (0, QO.shaderPackNeedsCheck)(OO, DO)
    }
    var eO = MO(1386);
    const yO = {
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

    function iO(OO) {
      let {
        value: DO,
        onChange: MO,
        busy: TO,
        presetsDisabled: SO,
        lowOffered: HO = !1,
        onlyNone: IO,
        ownPackName: uO,
        t: kO
      } = OO;
      const aO = UO.map((OO => {
        const DO = yO[OO];
        return {
          value: OO,
          label: (0, eO.jsxs)(eO.Fragment, {
            children: [(0, eO.jsx)("span", {
              className: "ShaderPackChoiceTitle",
              children: kO(DO.title)
            }), (0, eO.jsx)("span", {
              className: "ShaderPackChoiceSubtitle",
              children: "custom" === OO && null !== uO ? (0, CO.g)(kO, "shaderPack:customSubtitlePack", {
                name: uO
              }) : kO(DO.subtitle)
            })]
          }),
          disabled: TO || IO && "none" !== OO || (0, zO.isShaderPackPreset)(OO) && SO && !("low" === OO && HO)
        }
      }));
      return (0, eO.jsx)(wO.c, {
        className: "ShaderPackChoices",
        options: aO,
        value: DO,
        onChange: MO,
        ariaLabel: kO("settingsMenu:shaderPack")
      })
    }
    var YO = MO(10051),
      WO = MO(2014),
      fO = MO(2005),
      NO = MO(13),
      lO = MO(2601),
      dO = MO(2146),
      qO = MO(102),
      hO = MO(39190);

    function rO() {
      const {
        gameState: OO
      } = (0, NO.n)(["gameState"]);
      return "landingPage" === OO || "studio" === OO ? "inPlace" : IO.featureFlags.isOwnTopLevelSite ? "newTab" : "leaveGame"
    }

    function cO() {
      const {
        pathname: OO,
        search: DO
      } = (0, WO.s)();
      return function() {
        let MO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : `${OO}${DO}`;
        (0, xO.L)(MO), (0, dO.i)()
      }
    }

    function JO(OO) {
      const DO = cO(),
        MO = (0, fO.useNavigatePreserveSearch)(),
        SO = (0, TO.useRef)(!1);
      return TO => {
        if ("newTab" !== OO) return "inPlace" === OO ? (DO(), void MO(TO)) : void(SO.current || (SO.current = !0, async function() {
          const OO = "shaderPackListing:leaveGameToBrowse";
          return lO.gameBridge.latest("connectedGame").replay ? (0, hO.d)(OO) : (0, hO.e)(OO)
        }().then((OO => {
          OO && (DO("/"), MO(TO))
        })).finally((() => {
          SO.current = !1
        }))));
        window.open(qO.currentUrl.mergeSearchParamsInto(TO), "_blank", "noopener")
      }
    }

    function BO(OO) {
      let {
        to: DO,
        className: MO,
        children: TO
      } = OO;
      const SO = rO(),
        HO = cO(),
        IO = JO(SO);
      return "leaveGame" === SO ? (0, eO.jsx)("a", {
        className: MO,
        role: "link",
        tabIndex: 0,
        "data-pad-focusable": !0,
        onClick: () => {
          IO(DO)
        },
        onKeyDown: OO => {
          "Enter" === OO.key && OO.target === OO.currentTarget && (OO.preventDefault(), IO(DO))
        },
        children: TO
      }) : (0, eO.jsx)(fO.LinkPreserveSearch, {
        to: DO,
        className: MO,
        target: "newTab" === SO ? "_blank" : void 0,
        onClick: () => {
          "inPlace" === SO && HO()
        },
        children: TO
      })
    }
    var mO = MO(1348),
      FO = MO.n(mO),
      tO = MO(5672),
      oO = MO(1844),
      vO = MO(10042);
    const VO = {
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
      bO = {
        failed: "shaderPack:statusFailedPreset",
        failedRecheck: "shaderPack:statusFailedRecheckPreset",
        unchecked: "shaderPack:statusUncheckedPreset",
        noWebGpu: "shaderPack:statusOffNoWebGpu"
      };

    function GO(OO, DO, MO) {
      const TO = void 0 !== DO.preset ? bO[OO] : void 0;
      return void 0 !== TO ? TO : "failed" === OO && MO ? "shaderPack:notThisBrowser" : "failedRecheck" === OO && DO.listing ? "shaderPack:statusFailedRecheckListed" : VO[OO]
    }

    function nO(OO) {
      var DO, MO;
      let {
        stored: TO,
        checking: SO,
        webGpuUsable: HO,
        changePending: IO,
        compiler: uO,
        t: kO
      } = OO;
      const aO = function(OO, DO, MO, TO, SO) {
          const HO = (0, QO.storedPackOutcome)(OO, SO);
          return "none" === HO.kind ? "noCompiler" === HO.reason ? DO ? "checking" : "noCompiler" : "presetOff" === HO.reason ? (0, QO.shaderPackNeedsCheck)(OO, SO) ? RO(DO, MO) : "failedRecheck" : "otherApiVersion" === HO.reason ? "wrongApiVersion" : "failed" : (0, ZO.m)() ? "harnessBuild" : "blocked" === HO.kind ? (0, QO.shaderPackNeedsCheck)(OO, SO) ? RO(DO, MO) : "failedRecheck" : !1 !== MO || KO.d && (0, KO.g)(OO) ? TO ? "readyAfterReload" : "ready" : "offNoWebGpu"
        }(TO, SO, HO, IO, uO),
        gO = "failed" === aO || "failedRecheck" === aO,
        zO = gO || "wrongApiVersion" === aO || "noCompiler" === aO,
        EO = "ready" === aO || "readyAfterReload" === aO,
        PO = EO ? TO.validation.offInStrict : [],
        xO = gO ? (0, LO.c)(TO.validation) : null,
        XO = null !== (DO = null === xO || void 0 === xO ? void 0 : xO.warnings) && void 0 !== DO ? DO : EO && null !== (MO = TO.validation.warnings) && void 0 !== MO ? MO : [];
      return (0, eO.jsxs)(eO.Fragment, {
        children: [(0, eO.jsxs)("div", {
          className: FO()("ShaderPackStatus", {
            Ready: "ready" === aO,
            Failed: zO
          }),
          children: ["ready" === aO && (0, eO.jsx)(oO.b, {
            name: "circle-check"
          }), zO && (0, eO.jsx)(oO.b, {
            name: "triangle-exclamation"
          }), "harnessBuild" === aO ? (0, ZO.f)() : kO(GO(aO, TO, !0 === (null === xO || void 0 === xO ? void 0 : xO.forWarnings)), {
            packVersion: String(TO.manifest.apiVersion),
            version: String(tO.e)
          })]
        }), xO && (0, eO.jsx)(vO.d, {
          diagnostics: xO.errors,
          more: TO.validation.moreErrors,
          t: kO
        }), (0, eO.jsx)(vO.g, {
          className: "ShaderPackStatus OffInStrict",
          label: "shaderPack:offInStrict",
          diagnostics: PO,
          t: kO
        }), (0, eO.jsx)(vO.g, {
          className: "ShaderPackStatus NotEveryBrowser",
          label: "shaderPack:notEveryBrowser",
          diagnostics: XO,
          t: kO
        })]
      })
    }

    function OD(OO) {
      let {
        webGpuUsable: DO,
        changePending: MO,
        t: TO
      } = OO;
      const SO = function(OO) {
        let DO = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return !1 !== OO || KO.d ? DO ? "readyAfterReload" : "ready" : "offNoWebGpu"
      }(DO, MO);
      return (0, eO.jsxs)("div", {
        className: FO()("ShaderPackStatus", {
          Ready: "ready" === SO
        }),
        children: ["ready" === SO && (0, eO.jsx)(oO.b, {
          name: "circle-check"
        }), TO(VO[SO])]
      })
    }
    var DD = MO(1960),
      MD = MO(1035);

    function TD(OO) {
      let {
        pack: DO,
        keptAside: MO,
        removeDisabled: TO,
        pY: HO,
        paused: IO,
        t: uO,
        ...kO
      } = OO;
      const {
        name: aO,
        author: QO,
        description: LO
      } = DO.manifest;
      return (0, eO.jsxs)("div", {
        className: FO()("SettingBox ShaderPackSummary", {
          KeptAside: MO
        }),
        children: [(0, eO.jsxs)("div", {
          className: "ShaderPackSummaryHeader",
          children: [(0, eO.jsxs)("div", {
            children: [(0, eO.jsx)("div", {
              className: "ShaderPackName",
              children: aO
            }), QO && (0, eO.jsx)("div", {
              className: "ShaderPackAuthor",
              children: (0, CO.g)(uO, "shaderPack:byAuthor", {
                author: QO
              })
            }), LO && (0, eO.jsx)("div", {
              className: "ShaderPackDescription",
              children: LO
            }), DO.listing && (0, eO.jsx)("div", {
              className: "ShaderPackAuthor",
              children: (0, eO.jsx)(BO, {
                to: (0, xO.$)(DO.listing.packId),
                className: "ShaderPackListingLink",
                children: uO("shaderPackListing:openPackPage")
              })
            })]
          }), (0, eO.jsx)(SO.U, {
            disabled: TO,
            onClick: HO,
            children: uO("shaderPack:removePack")
          })]
        }), !MO && !IO && (0, eO.jsx)(nO, {
          stored: DO,
          t: uO,
          ...kO
        })]
      })
    }
    var SD = MO(38891);
    const HD = {
      none: "settings.shader_pack_preset.none",
      low: "settings.shader_pack_preset.low",
      high: "settings.shader_pack_preset.high",
      ultra: "settings.shader_pack_preset.ultra",
      custom: "settings.shader_pack_preset.custom"
    };

    function ID(OO) {
      const [DO, MO] = (0, TO.useState)(OO);
      return (0, TO.useEffect)((() => {
        function DO() {
          MO(OO())
        }
        return DO(), (0, PO.subscribeShaderPackPresetV2)(DO)
      }), [OO]), DO
    }

    function uD(OO) {
      return null !== OO && void 0 === OO.preset ? OO : null
    }

    function kD(OO) {
      var DO;
      let {
        setApplySettingsCallback: MO
      } = OO;
      const {
        t: wO
      } = (0, HO.E)(), CO = JO(rO()), [ZO, KO] = (0, TO.useState)(null), UO = ID(PO.shaderPackPresetV2ShowsLow) && null === ZO, RO = ID(PO.shaderPackPresetV2OffersLow), yO = (0, TO.useRef)(!1);
      (0, TO.useEffect)((() => {
        UO && (yO.current = !0)
      }), [UO]);
      const [WO, fO] = (0, TO.useState)(null), [NO, lO] = (0, TO.useState)(null), [dO, qO] = (0, TO.useState)(null), [hO] = (0, TO.useState)(kO.l), [cO, mO] = (0, TO.useState)(!1), [FO, tO] = (0, TO.useState)(!0), [oO, vO] = (0, TO.useState)(!1), VO = (0, MD.e)(), [bO, GO] = (0, TO.useState)(null), {
        loading: kD,
        error: aD,
        setError: QD,
        onFiles: LD
      } = (0, YO.d)((async OO => {
        const DO = await (0, uO.loadPageShaderPackCompiler)();
        if (!DO) return void QD(wO("shaderPack:compilerUnavailable"));
        lO(DO);
        const MO = (0, QO.toStoredShaderPack)(OO, await (0, LO.i)(DO, OO.files));
        await (0, QO.saveShaderPack)(MO, DO) ? (fO(null), KO(MO), gD(ZO, MO, DO)) : QD(wO("shaderPack:saveFailed"))
      }));

      function gD(OO, DO, TO) {
        (0, PO.noteShaderPackPresetV2Changed)(),
        function(OO, DO, MO, TO) {
          return MO || arguments.length > 4 && void 0 !== arguments[4] && arguments[4] || jO(OO, TO) || jO(DO, TO)
        }(OO, DO, (0, aO.b)(), TO, yO.current) && ((0, aO.f)(), MO(pO.k))
      }
      async function zD(OO, DO) {
        tO(!0), GO(OO), QD(null);
        try {
          await DO()
        } catch (MO) {
          console.error("Failed to change the shader pack", MO), QD(wO("shaderPack:unexpectedError"))
        } finally {
          tO(!1), GO(null)
        }
      }(0, TO.useEffect)((() => {
        let OO = !1;
        return async function() {
          const DO = (0, IO.hasUsableWebGpuAdapter)(),
            [MO, TO] = await Promise.all([(0, gO.f)(), (0, QO.loadOwnShaderPack)()]);
          if (OO) return;
          KO(MO), fO(TO), vO(!0), tO(!1);
          const SO = null !== MO ? (0, uO.loadPageShaderPackCompiler)() : null,
            HO = await DO;
          if (OO) return;
          qO(HO), HO || (0, SD.e)().then((DO => {
            OO || mO(DO)
          }));
          const kO = await SO;
          if (OO) return;
          if (lO(kO), null === MO || null === kO) return;
          const aO = await (0, zO.withCurrentPreset)(MO, kO),
            EO = HO && !(0, MD.e)() && (0, QO.shaderPackNeedsCheck)(aO, kO) ? await (0, LO.g)(aO, kO) : aO;
          OO || EO === MO || KO((OO => OO === MO ? EO : OO))
        }().catch((DO => {
          console.error("Failed to load the stored shader pack", DO), OO || QD(wO("shaderPack:unexpectedError"))
        })).finally((() => {
          OO || (tO(!1), vO(!1))
        })), () => {
          OO = !0
        }
      }), []);
      const ED = null !== bO && void 0 !== bO ? bO : FO ? null : sO(ZO, UO),
        PD = uD(ZO),
        xD = null !== PD && void 0 !== PD ? PD : WO,
        XD = {
          checking: oO,
          webGpuUsable: dO,
          changePending: (0, aO.b)(),
          compiler: NO,
          t: wO
        };
      return (0, eO.jsxs)("div", {
        className: "ShaderPackCategory SettingsMenuRightInner",
        children: [(0, eO.jsx)("div", {
          className: "ShaderPackIntro",
          children: wO("shaderPack:intro")
        }), (0, eO.jsx)(iO, {
          value: ED,
          onChange: function(OO) {
            const DO = sO(ZO, UO);
            OO !== DO && ("custom" === OO && null === WO || (0, DD.reportAnalyticsClick)({
              id: HD[OO],
              value: DO
            }), "custom" !== OO ? function(OO) {
              if ("low" === OO && RO) return zD("low", (async () => {
                if (!await (0, QO.switchShaderPack)(null, NO)) return void QD(wO("shaderPack:saveFailed"));
                (0, PO.noteShaderPackPresetV2BackToArm)();
                const OO = uD(ZO);
                null !== OO && fO(OO), KO(null), (0, aO.f)(), MO(pO.k)
              }));
              zD(OO, (async () => {
                let DO = NO,
                  MO = null;
                if ("none" !== OO) {
                  if (DO = await (0, uO.loadPageShaderPackCompiler)(), !DO) return void QD(wO("shaderPack:compilerUnavailable"));
                  lO(DO);
                  const TO = await (0, zO.loadShaderPackPreset)(OO);
                  MO = (0, zO.toStoredPreset)(TO, await (0, LO.i)(DO, TO.files, OO), OO)
                }
                if (!await (0, QO.switchShaderPack)(MO, DO)) return void QD(wO("shaderPack:saveFailed"));
                "low" === OO && (0, EO.noteLowPresetChosen)();
                const TO = uD(ZO);
                null !== TO && fO(TO), KO(MO), gD(VO ? null : ZO, MO, DO)
              }))
            }(OO) : null !== WO ? zD("custom", (async () => {
              const OO = null !== NO && void 0 !== NO ? NO : await (0, uO.loadPageShaderPackCompiler)();
              lO(OO);
              const DO = await (0, QO.restoreOwnShaderPack)(OO);
              if (null !== DO) {
                if (fO(null), KO(DO), gD(ZO, DO, OO), dO && null !== OO && (0, QO.shaderPackNeedsCheck)(DO, OO)) {
                  vO(!0);
                  try {
                    const MO = await (0, LO.g)(DO, OO);
                    KO((OO => OO === DO ? MO : OO))
                  } finally {
                    vO(!1)
                  }
                }
              } else QD(wO("shaderPack:saveFailed"))
            })) : CO(xO.V))
          },
          busy: FO || kD,
          presetsDisabled: oO || !0 !== dO,
          lowOffered: RO,
          onlyNone: VO,
          ownPackName: null !== (DO = null === xD || void 0 === xD ? void 0 : xD.manifest.name) && void 0 !== DO ? DO : null,
          t: wO
        }), VO ? (0, eO.jsx)("div", {
          className: "SettingsBoxWarning",
          children: wO(null !== ZO ? "shaderPack:pausedOnIosKept" : "shaderPack:pausedOnIos")
        }) : !1 === dO && !AO(ED, ZO, RO) && (0, eO.jsx)("div", {
          className: "SettingsBoxWarning",
          children: wO(hO ? "shaderPack:needsWebGpuDisabledUntilRestart" : cO ? "shaderPack:needsFullWebGpu" : "shaderPack:needsWebGpu")
        }), null !== aD && (0, eO.jsxs)("div", {
          className: "ShaderPackCategoryError",
          children: [wO("general:error"), ": ", aD]
        }), (0, zO.isShaderPackPreset)(ED) && !VO && (0, eO.jsx)("div", {
          className: "SettingBox ShaderPackSummary",
          children: (null === ZO || void 0 === ZO ? void 0 : ZO.preset) === ED && null === bO ? (0, eO.jsx)(nO, {
            stored: ZO,
            ...XD
          }) : UO && null === bO ? (0, eO.jsx)(OD, {
            webGpuUsable: dO,
            changePending: (0, aO.b)(),
            t: wO
          }) : (0, eO.jsx)("div", {
            className: "ShaderPackStatus",
            children: wO("shaderPack:statusChecking")
          })
        }), (0, eO.jsx)(BO, {
          to: xO.V,
          className: "ShaderPackBrowseLink",
          children: (0, eO.jsx)(SO.m, {
            className: "ShaderPackBrowseButton",
            children: wO("shaderPackListing:browse")
          })
        }), xD && (0, eO.jsx)(TD, {
          pack: xD,
          keptAside: null === PD,
          removeDisabled: FO || kD,
          pY: function() {
            return zD(null, (async () => {
              if (null === uD(ZO)) return await (0, QO.forgetOwnShaderPack)(), void fO(null);
              await (0, QO.removeShaderPack)(), KO(null), gD(VO ? null : ZO, null, NO)
            }))
          },
          paused: VO,
          ...XD
        }), (0, eO.jsx)(YO.b, {
          busy: FO || kD || oO,
          disabled: FO || kD || oO || !0 !== dO || VO,
          onFiles: LD,
          footer: IO.featureFlags.isOwnTopLevelSite && (0, eO.jsx)(XO.d, {
            className: "ShaderPackCategoryHelp"
          })
        })]
      })
    }
  },
  10042: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => uO,
      g: () => kO
    });
    var TO = MO(1844),
      SO = MO(7937),
      HO = MO(1386);
    const IO = {
      strict: "shaderPack:variantStrict",
      nonStrict: "shaderPack:variantNonStrict",
      terrain: "shaderPack:variantTerrain",
      liquid: "shaderPack:variantLiquid",
      model: "shaderPack:variantModel",
      sky: "shaderPack:variantSky"
    };

    function uO(OO) {
      let {
        diagnostics: DO,
        more: MO = 0,
        t: TO
      } = OO;
      return (0, HO.jsxs)("ul", {
        className: "ShaderPackDiagnostics",
        children: [DO.map(((OO, DO) => {
          const MO = (0, SO.d)(OO),
            uO = function(OO, DO) {
              const MO = (0, SO.c)(null !== OO && void 0 !== OO ? OO : []);
              if (0 === MO.length) return null;
              return MO.map((OO => OO.map((OO => DO(IO[OO]))).join(", "))).join("; ")
            }(OO.variants, TO);
          return (0, HO.jsxs)("li", {
            children: [MO && (0, HO.jsx)("span", {
              className: "ShaderPackDiagnosticLocation",
              children: MO
            }), OO.message, uO && (0, HO.jsx)("span", {
              className: "ShaderPackDiagnosticVariants",
              children: TO("shaderPack:onlyIn", {
                variants: uO
              })
            })]
          }, DO)
        })), MO > 0 && (0, HO.jsx)("li", {
          children: TO("shaderPack:moreErrors", {
            count: String(MO)
          })
        })]
      })
    }

    function kO(OO) {
      let {
        className: DO,
        label: MO,
        diagnostics: SO,
        t: IO
      } = OO;
      return 0 === SO.length ? null : (0, HO.jsxs)(HO.Fragment, {
        children: [(0, HO.jsxs)("div", {
          className: DO,
          children: [(0, HO.jsx)(TO.b, {
            name: "triangle-exclamation"
          }), " ", IO(MO)]
        }), (0, HO.jsx)(uO, {
          diagnostics: SO,
          t: IO
        })]
      })
    }
  },
  10051: (OO, DO, MO) => {
    MO.d(DO, {
      b: () => PO,
      d: () => xO
    });
    var TO = MO(63),
      SO = MO(1348),
      HO = MO.n(SO),
      IO = MO(7900),
      uO = MO(1951),
      kO = MO(1844),
      aO = MO(1489),
      QO = MO(10053),
      LO = MO(6073),
      gO = MO(7937),
      zO = MO(7944),
      EO = MO(1386);

    function PO(OO) {
      let {
        busy: DO,
        disabled: MO,
        onFiles: TO,
        footer: SO
      } = OO;
      const {
        t: QO
      } = (0, aO.E)(), {
        getRootProps: LO,
        getInputProps: gO,
        isDragActive: PO,
        open: xO
      } = (0, IO.c)({
        onDrop: TO,
        noClick: !0,
        noKeyboard: !0,
        useFsAccessApi: !1,
        disabled: MO
      });
      return (0, EO.jsxs)("div", {
        ...LO({
          className: HO()("ShaderPackDropZone", {
            ActiveDrag: PO,
            Disabled: MO
          })
        }),
        children: [(0, EO.jsx)("input", {
          ...gO({
            webkitdirectory: "true"
          })
        }), (0, EO.jsxs)("div", {
          className: "ShaderPackDropZoneBody",
          children: [DO && (0, EO.jsx)(uO.c, {}), !DO && (0, EO.jsxs)(EO.Fragment, {
            children: [(0, EO.jsx)("div", {
              className: "ShaderPackDropZoneIcon",
              children: (0, EO.jsx)(kO.b, {
                name: "up-from-bracket"
              })
            }), (0, EO.jsx)("div", {
              className: "ShaderPackDropZoneInstructions",
              children: QO((0, zO.d)() ? "shaderPack:dropHere" : "shaderPack:chooseZipInstructions")
            }), (0, EO.jsx)(zO.b, {
              disabled: MO,
              openFolderPicker: xO,
              onFiles: TO
            })]
          })]
        }), SO && (0, EO.jsx)("div", {
          className: "ShaderPackDropZoneFooter",
          onDrop: OO => {
            OO.preventDefault()
          },
          children: SO
        })]
      })
    }

    function xO(OO) {
      const {
        t: DO
      } = (0, aO.E)(), [MO, SO] = (0, TO.useState)(!1), [HO, IO] = (0, TO.useState)(null), uO = (0, TO.useRef)(!1);
      return {
        loading: MO,
        error: HO,
        setError: IO,
        onFiles: async function(MO) {
          if (!uO.current) {
            uO.current = !0, SO(!0), IO(null);
            try {
              await OO(await (0, QO.c)(MO))
            } catch (TO) {
              TO instanceof LO.b ? IO((0, gO.g)(DO, TO.translationKey, TO.params)) : (console.error("Failed to load the shader pack", TO), IO(DO("shaderPack:unexpectedError")))
            } finally {
              uO.current = !1, SO(!1)
            }
          }
        }
      }
    }
  },
  10098: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => gO
    });
    var TO = MO(63),
      SO = MO(7822),
      HO = MO(1489),
      IO = MO(7815),
      uO = MO(1386);
    const kO = "\ue000",
      aO = "\ue001",
      QO = new RegExp(`([${kO}${aO}])`);

    function LO(OO) {
      let {
        href: DO,
        text: MO
      } = OO;
      return (0, uO.jsx)("a", {
        className: "ShaderPackHelpLink",
        href: DO,
        target: "_blank",
        rel: "noopener noreferrer",
        children: MO
      })
    }

    function gO(OO) {
      let {
        className: DO
      } = OO;
      const {
        t: MO
      } = (0, HO.E)(), gO = MO("shaderPackListing:bloxdhubHelp", {
        site: kO,
        docs: aO
      }).split(QO);
      return (0, uO.jsx)("p", {
        className: DO,
        children: gO.map(((OO, DO) => OO === kO ? (0, uO.jsx)(LO, {
          href: SO.j,
          text: SO.e
        }, DO) : OO === aO ? (0, uO.jsx)(LO, {
          href: IO.b,
          text: MO("shaderPackListing:docsLinkText")
        }, DO) : (0, uO.jsx)(TO.Fragment, {
          children: OO
        }, DO)))
      })
    }
  },
  7815: (OO, DO, MO) => {
    MO.d(DO, {
      $: () => aO,
      C: () => PO,
      G: () => pO,
      H: () => eO,
      L: () => LO,
      O: () => iO,
      P: () => xO,
      R: () => hO,
      U: () => dO,
      V: () => IO,
      Y: () => qO,
      ab: () => uO,
      b: () => kO,
      d: () => wO,
      db: () => NO,
      gb: () => lO,
      h: () => RO,
      kb: () => CO,
      l: () => XO,
      lb: () => yO,
      m: () => zO,
      n: () => gO,
      p: () => YO,
      t: () => EO,
      v: () => WO,
      y: () => rO
    });
    var TO = MO(7822),
      SO = MO(662),
      HO = MO(7012);
    const IO = "/shader-packs",
      uO = `${IO}/publish`,
      kO = "/docs/shaders";

    function aO(OO) {
      return `${IO}/${encodeURIComponent(OO)}`
    }
    let QO = null;

    function LO(OO) {
      QO = OO
    }

    function gO() {
      return QO
    }

    function zO() {
      QO = null
    }

    function EO(OO) {
      return OO.playerHasRank("developer") || OO.playerHasRank("admin")
    }
    const PO = ["terrain", "water", "models", "sky", "sunShadows", "strict"],
      xO = {
        terrain: "shaderPackListing:filterTerrain",
        water: "shaderPackListing:filterWater",
        models: "shaderPackListing:filterModels",
        sky: "shaderPackListing:filterSky",
        sunShadows: "shaderPackListing:filterShadows",
        strict: "shaderPackListing:filterAllGames"
      };

    function XO(OO, DO) {
      return OO.withFeatures.includes(DO) ? "with" : OO.withoutFeatures.includes(DO) ? "without" : null
    }

    function pO(OO) {
      return null === OO ? "with" : "with" === OO ? "without" : null
    }

    function wO(OO) {
      return "with" === OO ? "only" : null === OO ? "include" : void 0
    }

    function CO(OO, DO) {
      const MO = XO(OO, DO),
        TO = OO => OO.filter((OO => OO !== DO));
      return {
        withFeatures: null === MO ? [...OO.withFeatures, DO] : TO(OO.withFeatures),
        withoutFeatures: "with" === MO ? [...OO.withoutFeatures, DO] : TO(OO.withoutFeatures)
      }
    }
    const ZO = "section",
      KO = "sort",
      UO = "filters",
      sO = "q",
      AO = "banned",
      RO = "popular",
      jO = "strict";

    function eO(OO) {
      var DO, MO, SO;
      const IO = OO.get(ZO),
        uO = (null !== (DO = OO.get(UO)) && void 0 !== DO ? DO : jO).split(","),
        kO = OO.get(AO);
      return {
        section: "favourites" === IO || "mine" === IO ? IO : "explore",
        sort: null !== (MO = TO.B.find((DO => DO === OO.get(KO)))) && void 0 !== MO ? MO : RO,
        withFeatures: PO.filter((OO => uO.includes(OO) && !uO.includes(`-${OO}`))),
        withoutFeatures: PO.filter((OO => uO.includes(`-${OO}`))),
        searchQuery: (null === (SO = OO.get(sO)) || void 0 === SO ? void 0 : SO.slice(0, TO.L)) || null,
        pageNumber: (0, HO.d)(OO.get(HO.b)),
        banned: "only" === kO ? "with" : "include" === kO ? null : "without"
      }
    }

    function yO(OO, DO) {
      var MO;
      const TO = fO(DO);
      (0, HO.g)(OO, ZO, "explore" === DO.section ? null : DO.section), (0, HO.g)(OO, KO, DO.sort === RO ? null : DO.sort), (0, HO.g)(OO, UO, TO === jO ? null : TO), (0, HO.g)(OO, sO, DO.searchQuery), (0, HO.g)(OO, AO, null !== (MO = wO(DO.banned)) && void 0 !== MO ? MO : null), (0, HO.i)(OO, DO.pageNumber)
    }

    function iO(OO) {
      const DO = new URLSearchParams;
      return yO(DO, {
        section: "explore",
        sort: RO,
        withFeatures: "strict" === OO ? [OO] : [OO, "strict"],
        withoutFeatures: [],
        searchQuery: null,
        pageNumber: 1,
        banned: "without"
      }), `${IO}?${DO.toString()}`
    }

    function YO(OO) {
      return fO(OO) === jO
    }

    function WO(OO) {
      return null !== OO.searchQuery || "with" === OO.banned || fO(OO) !== jO
    }

    function fO(OO) {
      return PO.flatMap((DO => {
        const MO = XO(OO, DO);
        return "with" === MO ? [DO] : "without" === MO ? [`-${DO}`] : []
      })).join(",")
    }
    const NO = {
        popular: "shaderPackListing:sortPopular",
        updated: "shaderPackListing:sortUpdated",
        newest: "shaderPackListing:sortNewest"
      },
      lO = {
        forest: "shaderPackListing:viewForest",
        desert: "shaderPackListing:viewDesert",
        water: "shaderPackListing:viewWater",
        night: "shaderPackListing:viewNight",
        cave: "shaderPackListing:viewCave"
      };

    function dO(OO) {
      return Math.round(100 * Math.max(0, 1 - 1 / OO))
    }

    function qO(OO, DO, MO, SO) {
      const HO = [];
      OO.isBanned && HO.push({
        tone: "warning",
        text: SO("shaderPackListing:ownerBanned"),
        detail: null
      });
      const {
        pending: IO
      } = OO;
      if (null === OO.brokenError || IO && !IO.error || HO.push({
          tone: "warning",
          text: SO("shaderPackListing:ownerBroken"),
          detail: OO.brokenError
        }), null !== IO && void 0 !== IO && IO.error) HO.push({
        tone: "warning",
        text: SO(DO ? "shaderPackListing:ownerUpdateFailed" : "shaderPackListing:ownerFirstFailed"),
        detail: (0, TO.n)(IO.error) ? null : IO.error
      });
      else if (IO) {
        const OO = null === IO.renderNotBefore ? 0 : IO.renderNotBefore - MO,
          TO = String(Math.ceil(OO / 6e4)),
          uO = SO(DO ? OO > 0 ? "shaderPackListing:ownerUpdateWaiting" : "shaderPackListing:ownerUpdateSoon" : OO > 0 ? "shaderPackListing:ownerFirstWaiting" : "shaderPackListing:ownerFirstSoon", {
            minutes: TO
          });
        HO.push({
          tone: "info",
          text: uO,
          detail: null
        })
      }
      return OO.listed || HO.push({
        tone: "info",
        text: SO("shaderPackListing:ownerUnlisted"),
        detail: null
      }), HO
    }

    function hO(OO) {
      return Math.max(1, Math.round(OO / 1024))
    }

    function rO(OO, DO, MO) {
      return OO instanceof SO.b && OO.errorMessageForUser ? OO.errorMessageForUser : DO(MO)
    }
  },
  10081: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => QO,
      g: () => zO,
      i: () => LO
    });
    var TO = MO(5641),
      SO = MO(10088),
      HO = MO(10096),
      IO = MO(5714),
      uO = MO(720);
    const kO = 100,
      aO = ["Not implemented as constant expression", "invalid `switch` case selector value"];

    function QO(OO) {
      var DO;
      const MO = null !== (DO = OO.warnings) && void 0 !== DO ? DO : [],
        TO = OO.errors.length > 0 && 0 === OO.moreErrors && OO.errors.every((OO => null !== OO.file && aO.some((DO => OO.message.includes(DO))) && MO.some((DO => DO.file === OO.file && DO.line === OO.line))));
      return TO ? {
        forWarnings: TO,
        errors: MO,
        warnings: []
      } : {
        forWarnings: TO,
        errors: OO.errors,
        warnings: MO
      }
    }

    function LO(OO, DO, MO) {
      let TO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, uO.z)();
      return gO(OO, OO.UW(DO, (0, IO.shaderPackTextures)()), MO, TO)
    }
    async function gO(OO, DO, MO, SO) {
      if (DO.errors.length > 0) return EO(OO, DO.errors, DO);
      const HO = await
      function(OO) {
        return (0, uO.e)(OO, "validate the shader pack")
      }(SO);
      if (!HO) return null;
      if (void 0 !== MO && (0, TO.s)(MO)) return EO(OO, [], DO);
      const IO = await async function(OO) {
        try {
          return await OO.requestDevice()
        } catch (DO) {
          return console.error("Couldn't get a WebGPU device to validate the shader pack.", DO), null
        }
      }(HO);
      if (!IO) return null;
      let kO = !1;
      IO.lost.then((() => {
        kO = !0
      }));
      try {
        const MO = await Promise.all(DO.validationModules.map((DO => async function(OO, DO, MO) {
          DO.pushErrorScope("validation");
          const TO = DO.createShaderModule({
              code: MO.code
            }),
            SO = DO.popErrorScope(),
            {
              messages: HO
            } = await TO.getCompilationInfo(),
            IO = HO.filter((OO => "error" === OO.type)).map((DO => OO.mapValidationMessage(MO, DO))),
            uO = await SO;
          uO && 0 === IO.length && IO.push({
            file: null,
            line: 0,
            message: uO.message,
            variants: [MO.key]
          });
          return IO
        }(OO, IO, DO))));
        return kO ? null : EO(OO, OO.jW(MO.flat()), DO)
      } catch (aO) {
        return console.error("Couldn't validate the shader pack on WebGPU.", aO), null
      } finally {
        IO.destroy()
      }
    }
    async function zO(OO, DO) {
      var MO, TO;
      let kO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => DO.UW((0, HO.storedShaderPackFiles)(OO), (0, IO.shaderPackTextures)());
      if (!(0, HO.shaderPackNeedsCheck)(OO, DO) || (0, HO.isOtherApiVersion)(OO) || null !== (MO = OO.validation) && void 0 !== MO && MO.failedInGame) return OO;
      const aO = await gO(DO, kO(), (0, SO.shippedPresetOf)(OO), (0, uO.z)());
      if (!aO) return OO;
      const QO = !1 === (null === (TO = OO.validation) || void 0 === TO ? void 0 : TO.ok) && !OO.validation.fromRecheck,
        LO = {
          ...OO,
          validation: QO ? aO : {
            ...aO,
            fromRecheck: !0
          }
        };
      return await (0, HO.replaceShaderPack)(OO, LO, DO) || console.warn("Didn't save the shader pack's validation result: the stored pack changed or couldn't be written"), LO
    }

    function EO(OO, DO, MO) {
      return {
        headerVersion: (0, HO.pageShaderPackValidationVersion)(OO),
        ok: 0 === DO.length,
        errors: DO.slice(0, kO),
        moreErrors: Math.max(0, DO.length - kO),
        offInStrict: MO.offInStrict,
        warnings: MO.warnings
      }
    }
  },
  7822: (OO, DO, MO) => {
    MO.d(DO, {
      A: () => KO,
      B: () => HO,
      D: () => uO,
      F: () => IO,
      G: () => TO,
      K: () => gO,
      L: () => QO,
      M: () => ZO,
      N: () => LO,
      O: () => aO,
      e: () => PO,
      i: () => XO,
      j: () => xO,
      l: () => zO,
      n: () => CO,
      p: () => EO,
      s: () => UO,
      w: () => kO,
      y: () => SO
    });
    const TO = ["forest", "desert", "water", "night", "cave"];
    const SO = {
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
      HO = ["popular", "updated", "newest"],
      IO = 3,
      uO = 32,
      kO = 300;

    function aO(OO, DO) {
      return OO.slice(0, DO).replace(/[\uD800-\uDBFF]$/, "")
    }
    const QO = 64,
      LO = 512,
      gO = 18e5;

    function zO(OO) {
      const DO = OO,
        MO = null === DO || void 0 === DO ? void 0 : DO.files;
      return "number" === typeof(null === DO || void 0 === DO ? void 0 : DO.apiVersion) && "string" === typeof DO.name && (null === DO.author || "string" === typeof DO.author) && (void 0 === DO.keepCircleShadows || "boolean" === typeof DO.keepCircleShadows) && "object" === typeof MO && null !== MO && Object.values(MO).every((OO => "string" === typeof OO))
    }

    function EO(OO, DO) {
      return {
        apiVersion: DO.apiVersion,
        name: OO.name,
        author: OO.ownerName,
        description: OO.description || null,
        keepCircleShadows: !0 === DO.keepCircleShadows
      }
    }
    const PO = "Bloxdhub",
      xO = "https://bloxdhub.com/shaders";

    function XO(OO) {
      return `https://bloxdhub.com/workshop/${encodeURIComponent(OO)}`
    }
    const pO = "Screenshot generation failed.",
      wO = "Its screenshots couldn't be generated:";

    function CO(OO) {
      var DO;
      return OO === pO || null !== (DO = null === OO || void 0 === OO ? void 0 : OO.startsWith(wO)) && void 0 !== DO && DO
    }

    function ZO(OO, DO) {
      return `shaderPacks/${OO}/${DO}.json`
    }

    function KO(OO, DO, MO, TO) {
      return null === DO.renderId ? UO(OO, DO.baselineVersion, MO, TO) : `${OO}/${function(OO,DO,MO,TO){return`shaderPacks/${OO}/${DO}/${MO}-${TO}.webp`}(DO.packId,DO.renderId,MO,TO)}`
    }

    function UO(OO, DO, MO, TO) {
      return `${OO}/${function(OO,DO,MO){return`shaderPacks/baseline/${OO}/${DO}-${MO}.webp`}(DO,MO,TO)}`
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);