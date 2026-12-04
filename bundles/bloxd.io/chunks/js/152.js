export const id = 152;
export const ids = [152];
export const modules = {
  44435: (FF, cF, IF) => {
    IF.r(cF), IF.d(cF, {
      ShaderPackCategory: () => WF
    });
    var KF = IF(83),
      sF = IF(1714),
      AF = IF(1393),
      uF = IF(120),
      iF = IF(8422),
      bF = IF(988),
      oF = IF(4441),
      rF = IF(8463),
      GF = IF(8449),
      kF = IF(4461),
      QF = IF(8456),
      YF = IF(4470),
      zF = IF(8373),
      BF = IF(6714),
      JF = IF(4794),
      SF = IF(6751),
      VF = IF(4439);
    const tF = ["none", ...QF.SHADER_PACK_PRESETS, "custom"];

    function RF(FF) {
      return null === FF ? "none" : (0, QF.isShaderPackPreset)(FF.preset) ? FF.preset : "custom"
    }

    function pF(FF, cF) {
      return FF ? "checking" : !1 === cF ? "noWebGpu" : "unchecked"
    }

    function fF(FF, cF) {
      const IF = (0, rF.storedPackOutcome)(FF, cF);
      return "none" !== IF.kind || "noCompiler" === IF.reason || "presetOff" === IF.reason && null !== FF && null !== cF && (0, rF.shaderPackNeedsCheck)(FF, cF)
    }
    var MF = IF(1490);
    const eF = {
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

    function DF(FF) {
      let {
        value: cF,
        onChange: IF,
        busy: KF,
        presetsDisabled: sF,
        onlyNone: AF,
        ownPackName: uF,
        t: iF
      } = FF;
      const bF = tF.map((FF => {
        const cF = eF[FF];
        return {
          value: FF,
          label: (0, MF.jsxs)(MF.Fragment, {
            children: [(0, MF.jsx)("span", {
              className: "ShaderPackChoiceTitle",
              children: iF(cF.title)
            }), (0, MF.jsx)("span", {
              className: "ShaderPackChoiceSubtitle",
              children: "custom" === FF && null !== uF ? (0, SF.j)(iF, "shaderPack:customSubtitlePack", {
                name: uF
              }) : iF(cF.subtitle)
            })]
          }),
          disabled: KF || AF && "none" !== FF || (0, QF.isShaderPackPreset)(FF) && sF
        }
      }));
      return (0, MF.jsx)(JF.e, {
        className: "ShaderPackChoices",
        options: bF,
        value: cF,
        onChange: IF,
        ariaLabel: iF("settingsMenu:shaderPack")
      })
    }
    var LF = IF(8410),
      CF = IF(1786),
      xF = IF(1775),
      aF = IF(26),
      qF = IF(1905),
      PF = IF(128);

    function TF() {
      const {
        gameState: FF
      } = (0, aF.n)(["gameState"]);
      return "landingPage" !== FF && "studio" !== FF
    }

    function dF() {
      const {
        pathname: FF,
        search: cF
      } = (0, CF.w)();
      return () => {
        (0, zF.E)(`${FF}${cF}`), (0, qF.d)()
      }
    }

    function XF(FF) {
      let {
        to: cF,
        className: IF,
        children: KF
      } = FF;
      const sF = TF(),
        AF = dF();
      return (0, MF.jsx)(xF.LinkPreserveSearch, {
        to: cF,
        className: IF,
        target: sF ? "_blank" : void 0,
        onClick: () => {
          sF || AF()
        },
        children: KF
      })
    }
    var yF = IF(1294),
      lF = IF.n(yF),
      HF = IF(4443),
      OF = IF(1625),
      UF = IF(8404);
    const hF = {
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
      mF = {
        failed: "shaderPack:statusFailedPreset",
        failedRecheck: "shaderPack:statusFailedRecheckPreset",
        unchecked: "shaderPack:statusUncheckedPreset",
        noWebGpu: "shaderPack:statusOffNoWebGpu"
      };

    function nF(FF, cF, IF) {
      const KF = void 0 !== cF.preset ? mF[FF] : void 0;
      return void 0 !== KF ? KF : "failed" === FF && IF ? "shaderPack:notThisBrowser" : "failedRecheck" === FF && cF.listing ? "shaderPack:statusFailedRecheckListed" : hF[FF]
    }

    function ZF(FF) {
      var cF, IF;
      let {
        stored: KF,
        checking: sF,
        webGpuUsable: AF,
        changePending: uF,
        compiler: iF,
        t: bF
      } = FF;
      const oF = function(FF, cF, IF, KF, sF) {
          const AF = (0, rF.storedPackOutcome)(FF, sF);
          return "none" === AF.kind ? "noCompiler" === AF.reason ? cF ? "checking" : "noCompiler" : "presetOff" === AF.reason ? (0, rF.shaderPackNeedsCheck)(FF, sF) ? pF(cF, IF) : "failedRecheck" : "otherApiVersion" === AF.reason ? "wrongApiVersion" : "failed" : (0, VF.i)() ? "harnessBuild" : "blocked" === AF.kind ? (0, rF.shaderPackNeedsCheck)(FF, sF) ? pF(cF, IF) : "failedRecheck" : !1 === IF ? "offNoWebGpu" : KF ? "readyAfterReload" : "ready"
        }(KF, sF, AF, uF, iF),
        kF = "failed" === oF || "failedRecheck" === oF,
        QF = kF || "wrongApiVersion" === oF || "noCompiler" === oF,
        YF = "ready" === oF || "readyAfterReload" === oF,
        zF = YF ? KF.validation.offInStrict : [],
        BF = kF ? (0, GF.d)(KF.validation) : null,
        JF = null !== (cF = null === BF || void 0 === BF ? void 0 : BF.warnings) && void 0 !== cF ? cF : YF && null !== (IF = KF.validation.warnings) && void 0 !== IF ? IF : [];
      return (0, MF.jsxs)(MF.Fragment, {
        children: [(0, MF.jsxs)("div", {
          className: lF()("ShaderPackStatus", {
            Ready: "ready" === oF,
            Failed: QF
          }),
          children: ["ready" === oF && (0, MF.jsx)(OF.b, {
            name: "circle-check"
          }), QF && (0, MF.jsx)(OF.b, {
            name: "triangle-exclamation"
          }), "harnessBuild" === oF ? (0, VF.e)() : bF(nF(oF, KF, !0 === (null === BF || void 0 === BF ? void 0 : BF.forWarnings)), {
            packVersion: String(KF.manifest.apiVersion),
            version: String(HF.e)
          })]
        }), BF && (0, MF.jsx)(UF.e, {
          diagnostics: BF.errors,
          more: KF.validation.moreErrors,
          t: bF
        }), (0, MF.jsx)(UF.h, {
          className: "ShaderPackStatus OffInStrict",
          label: "shaderPack:offInStrict",
          diagnostics: zF,
          t: bF
        }), (0, MF.jsx)(UF.h, {
          className: "ShaderPackStatus NotEveryBrowser",
          label: "shaderPack:notEveryBrowser",
          diagnostics: JF,
          t: bF
        })]
      })
    }
    var jF = IF(1745),
      NF = IF(1133);

    function wF(FF) {
      let {
        pack: cF,
        keptAside: IF,
        removeDisabled: KF,
        jU: AF,
        paused: uF,
        t: iF,
        ...bF
      } = FF;
      const {
        name: oF,
        author: rF,
        description: GF
      } = cF.manifest;
      return (0, MF.jsxs)("div", {
        className: lF()("SettingBox ShaderPackSummary", {
          KeptAside: IF
        }),
        children: [(0, MF.jsxs)("div", {
          className: "ShaderPackSummaryHeader",
          children: [(0, MF.jsxs)("div", {
            children: [(0, MF.jsx)("div", {
              className: "ShaderPackName",
              children: oF
            }), rF && (0, MF.jsx)("div", {
              className: "ShaderPackAuthor",
              children: (0, SF.j)(iF, "shaderPack:byAuthor", {
                author: rF
              })
            }), GF && (0, MF.jsx)("div", {
              className: "ShaderPackDescription",
              children: GF
            }), cF.listing && (0, MF.jsx)("div", {
              className: "ShaderPackAuthor",
              children: (0, MF.jsx)(XF, {
                to: (0, zF.S)(cF.listing.packId),
                className: "ShaderPackListingLink",
                children: iF("shaderPackListing:openPackPage")
              })
            })]
          }), (0, MF.jsx)(sF.M, {
            disabled: KF,
            onClick: AF,
            children: iF("shaderPack:removePack")
          })]
        }), !IF && !uF && (0, MF.jsx)(ZF, {
          stored: cF,
          t: iF,
          ...bF
        })]
      })
    }
    const EF = {
      none: "settings.shader_pack_preset.none",
      low: "settings.shader_pack_preset.low",
      high: "settings.shader_pack_preset.high",
      ultra: "settings.shader_pack_preset.ultra",
      custom: "settings.shader_pack_preset.custom"
    };

    function gF(FF) {
      return null !== FF && void 0 === FF.preset ? FF : null
    }

    function WF(FF) {
      var cF;
      let {
        setApplySettingsCallback: IF
      } = FF;
      const {
        t: JF
      } = (0, AF.F)(), SF = function() {
        const FF = TF(),
          cF = dF(),
          IF = (0, xF.useNavigatePreserveSearch)();
        return KF => {
          FF ? window.open(PF.currentUrl.mergeSearchParamsInto(KF), "_blank", "noopener") : (cF(), IF(KF))
        }
      }(), [VF, tF] = (0, KF.useState)(null), [pF, eF] = (0, KF.useState)(null), [CF, aF] = (0, KF.useState)(null), [qF, yF] = (0, KF.useState)(null), [lF] = (0, KF.useState)(bF.j), [HF, OF] = (0, KF.useState)(!0), [UF, hF] = (0, KF.useState)(!1), mF = (0, NF.c)(), [nF, WF] = (0, KF.useState)(null), {
        loading: vF,
        error: Fc,
        setError: cc,
        onFiles: Ic
      } = (0, LF.f)((async FF => {
        const cF = await (0, iF.loadPageShaderPackCompiler)();
        if (!cF) return void cc(JF("shaderPack:compilerUnavailable"));
        aF(cF);
        const IF = (0, rF.toStoredShaderPack)(FF, await (0, GF.i)(cF, FF.files, !1));
        (0, YF.noteShaderPackChosen)(), await (0, rF.saveShaderPack)(IF, cF) ? (eF(null), tF(IF), Kc(VF, IF, cF)) : cc(JF("shaderPack:saveFailed"))
      }));

      function Kc(FF, cF, KF) {
        (function(FF, cF, IF, KF) {
          return IF || fF(FF, KF) || fF(cF, KF)
        })(FF, cF, (0, oF.d)(), KF) && ((0, oF.e)(), IF((() => BF.i)))
      }
      async function sc(FF, cF) {
        OF(!0), WF(FF), cc(null), (0, YF.noteShaderPackChosen)();
        try {
          await cF()
        } catch (IF) {
          console.error("Failed to change the shader pack", IF), cc(JF("shaderPack:unexpectedError"))
        } finally {
          OF(!1), WF(null)
        }
      }(0, KF.useEffect)((() => {
        let FF = !1;
        return async function() {
          const cF = (0, uF.hasUsableWebGpuAdapter)(),
            [IF, KF] = await Promise.all([(0, kF.i)(), (0, rF.loadOwnShaderPack)()]);
          if (FF) return;
          tF(IF), eF(KF), hF(!0), OF(!1);
          const sF = null !== IF ? (0, iF.loadPageShaderPackCompiler)() : null,
            AF = await cF;
          if (FF) return;
          yF(AF);
          const bF = await sF;
          if (FF) return;
          if (aF(bF), null === IF || null === bF) return;
          const oF = await (0, QF.withCurrentPreset)(IF, bF),
            YF = AF && !(0, NF.c)() && (0, rF.shaderPackNeedsCheck)(oF, bF) ? await (0, GF.h)(oF, bF) : oF;
          FF || YF === IF || tF((FF => FF === IF ? YF : FF))
        }().catch((cF => {
          console.error("Failed to load the stored shader pack", cF), FF || cc(JF("shaderPack:unexpectedError"))
        })).finally((() => {
          FF || (OF(!1), hF(!1))
        })), () => {
          FF = !0
        }
      }), []);
      const Ac = null !== nF && void 0 !== nF ? nF : HF ? null : RF(VF),
        uc = gF(VF),
        ic = null !== uc && void 0 !== uc ? uc : pF,
        bc = {
          checking: UF,
          webGpuUsable: qF,
          changePending: (0, oF.d)(),
          compiler: CF,
          t: JF
        };
      return (0, MF.jsxs)("div", {
        className: "ShaderPackCategory SettingsMenuRightInner",
        children: [(0, MF.jsx)("div", {
          className: "ShaderPackIntro",
          children: JF("shaderPack:intro")
        }), (0, MF.jsx)(DF, {
          value: Ac,
          onChange: function(FF) {
            const cF = RF(VF);
            FF !== cF && ("custom" === FF && null === pF || (0, jF.reportAnalyticsClick)({
              id: EF[FF],
              value: cF
            }), "custom" !== FF ? function(FF) {
              sc(FF, (async () => {
                let cF = CF,
                  IF = null;
                if ("none" !== FF) {
                  if (cF = await (0, iF.loadPageShaderPackCompiler)(), !cF) return void cc(JF("shaderPack:compilerUnavailable"));
                  aF(cF);
                  const KF = await (0, QF.loadShaderPackPreset)(FF);
                  IF = (0, QF.toStoredPreset)(KF, await (0, GF.i)(cF, KF.files, !0), FF)
                }
                if (!await (0, rF.switchShaderPack)(IF, cF)) return void cc(JF("shaderPack:saveFailed"));
                const KF = gF(VF);
                null !== KF && eF(KF), tF(IF), Kc(mF ? null : VF, IF, cF)
              }))
            }(FF) : null !== pF ? sc("custom", (async () => {
              const FF = null !== CF && void 0 !== CF ? CF : await (0, iF.loadPageShaderPackCompiler)();
              aF(FF);
              const cF = await (0, rF.restoreOwnShaderPack)(FF);
              if (null !== cF) {
                if (eF(null), tF(cF), Kc(VF, cF, FF), qF && null !== FF && (0, rF.shaderPackNeedsCheck)(cF, FF)) {
                  hF(!0);
                  try {
                    const IF = await (0, GF.h)(cF, FF);
                    tF((FF => FF === cF ? IF : FF))
                  } finally {
                    hF(!1)
                  }
                }
              } else cc(JF("shaderPack:saveFailed"))
            })) : SF(zF.P))
          },
          busy: HF || vF,
          presetsDisabled: UF || !0 !== qF,
          onlyNone: mF,
          ownPackName: null !== (cF = null === ic || void 0 === ic ? void 0 : ic.manifest.name) && void 0 !== cF ? cF : null,
          t: JF
        }), mF ? (0, MF.jsx)("div", {
          className: "SettingsBoxWarning",
          children: JF(null !== VF ? "shaderPack:pausedOnIosKept" : "shaderPack:pausedOnIos")
        }) : !1 === qF && (0, MF.jsx)("div", {
          className: "SettingsBoxWarning",
          children: JF(lF ? "shaderPack:needsWebGpuDisabledUntilRestart" : "shaderPack:needsWebGpu")
        }), null !== Fc && (0, MF.jsxs)("div", {
          className: "ShaderPackCategoryError",
          children: [JF("general:error"), ": ", Fc]
        }), (0, QF.isShaderPackPreset)(Ac) && !mF && (0, MF.jsx)("div", {
          className: "SettingBox ShaderPackSummary",
          children: (null === VF || void 0 === VF ? void 0 : VF.preset) === Ac && null === nF ? (0, MF.jsx)(ZF, {
            stored: VF,
            ...bc
          }) : (0, MF.jsx)("div", {
            className: "ShaderPackStatus",
            children: JF("shaderPack:statusChecking")
          })
        }), (0, MF.jsx)(XF, {
          to: zF.P,
          className: "ShaderPackBrowseLink",
          children: (0, MF.jsx)(sF.m, {
            className: "ShaderPackBrowseButton",
            children: JF("shaderPackListing:browse")
          })
        }), ic && (0, MF.jsx)(wF, {
          pack: ic,
          keptAside: null === uc,
          removeDisabled: HF || vF,
          jU: function() {
            return sc(null, (async () => {
              if (null === gF(VF)) return await (0, rF.forgetOwnShaderPack)(), void eF(null);
              await (0, rF.removeShaderPack)(), tF(null), Kc(mF ? null : VF, null, CF)
            }))
          },
          paused: mF,
          ...bc
        }), (0, MF.jsx)(LF.c, {
          busy: HF || vF || UF,
          disabled: HF || vF || UF || !0 !== qF || mF,
          onFiles: Ic
        })]
      })
    }
  },
  8404: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => iF,
      h: () => bF
    });
    var KF = IF(1625),
      sF = IF(6751),
      AF = IF(1490);
    const uF = {
      strict: "shaderPack:variantStrict",
      nonStrict: "shaderPack:variantNonStrict",
      terrain: "shaderPack:variantTerrain",
      liquid: "shaderPack:variantLiquid",
      model: "shaderPack:variantModel",
      sky: "shaderPack:variantSky"
    };

    function iF(FF) {
      let {
        diagnostics: cF,
        more: IF = 0,
        t: KF
      } = FF;
      return (0, AF.jsxs)("ul", {
        className: "ShaderPackDiagnostics",
        children: [cF.map(((FF, cF) => {
          const IF = (0, sF.f)(FF),
            iF = function(FF, cF) {
              const IF = (0, sF.d)(null !== FF && void 0 !== FF ? FF : []);
              if (0 === IF.length) return null;
              return IF.map((FF => FF.map((FF => cF(uF[FF]))).join(", "))).join("; ")
            }(FF.variants, KF);
          return (0, AF.jsxs)("li", {
            children: [IF && (0, AF.jsx)("span", {
              className: "ShaderPackDiagnosticLocation",
              children: IF
            }), FF.message, iF && (0, AF.jsx)("span", {
              className: "ShaderPackDiagnosticVariants",
              children: KF("shaderPack:onlyIn", {
                variants: iF
              })
            })]
          }, cF)
        })), IF > 0 && (0, AF.jsx)("li", {
          children: KF("shaderPack:moreErrors", {
            count: String(IF)
          })
        })]
      })
    }

    function bF(FF) {
      let {
        className: cF,
        label: IF,
        diagnostics: sF,
        t: uF
      } = FF;
      return 0 === sF.length ? null : (0, AF.jsxs)(AF.Fragment, {
        children: [(0, AF.jsxs)("div", {
          className: cF,
          children: [(0, AF.jsx)(KF.b, {
            name: "triangle-exclamation"
          }), " ", uF(IF)]
        }), (0, AF.jsx)(iF, {
          diagnostics: sF,
          t: uF
        })]
      })
    }
  },
  8410: (FF, cF, IF) => {
    IF.d(cF, {
      c: () => zF,
      f: () => BF
    });
    var KF = IF(83),
      sF = IF(1294),
      AF = IF.n(sF),
      uF = IF(6672),
      iF = IF(1722),
      bF = IF(1625),
      oF = IF(1393),
      rF = IF(8413),
      GF = IF(4980),
      kF = IF(6751),
      QF = IF(6758),
      YF = IF(1490);

    function zF(FF) {
      let {
        busy: cF,
        disabled: IF,
        onFiles: KF
      } = FF;
      const {
        t: sF
      } = (0, oF.F)(), {
        getRootProps: rF,
        getInputProps: GF,
        isDragActive: kF,
        open: zF
      } = (0, uF.b)({
        onDrop: KF,
        noClick: !0,
        noKeyboard: !0,
        useFsAccessApi: !1,
        disabled: IF
      });
      return (0, YF.jsxs)("div", {
        ...rF({
          className: AF()("ShaderPackDropZone", {
            ActiveDrag: kF,
            Disabled: IF
          })
        }),
        children: [(0, YF.jsx)("input", {
          ...GF({
            webkitdirectory: "true"
          })
        }), cF && (0, YF.jsx)(iF.b, {}), !cF && (0, YF.jsxs)(YF.Fragment, {
          children: [(0, YF.jsx)("div", {
            className: "ShaderPackDropZoneIcon",
            children: (0, YF.jsx)(bF.b, {
              name: "up-from-bracket"
            })
          }), (0, YF.jsx)("div", {
            className: "ShaderPackDropZoneInstructions",
            children: sF((0, QF.d)() ? "shaderPack:dropHere" : "shaderPack:chooseZipInstructions")
          }), (0, YF.jsx)(QF.b, {
            disabled: IF,
            openFolderPicker: zF,
            onFiles: KF
          })]
        })]
      })
    }

    function BF(FF) {
      const {
        t: cF
      } = (0, oF.F)(), [IF, sF] = (0, KF.useState)(!1), [AF, uF] = (0, KF.useState)(null), iF = (0, KF.useRef)(!1);
      return {
        loading: IF,
        error: AF,
        setError: uF,
        onFiles: async function(IF) {
          if (!iF.current) {
            iF.current = !0, sF(!0), uF(null);
            try {
              await FF(await (0, rF.c)(IF))
            } catch (KF) {
              KF instanceof GF.e ? uF((0, kF.j)(cF, KF.translationKey, KF.params)) : (console.error("Failed to load the shader pack", KF), uF(cF("shaderPack:unexpectedError")))
            } finally {
              iF.current = !1, sF(!1)
            }
          }
        }
      }
    }
  },
  8373: (FF, cF, IF) => {
    IF.d(cF, {
      C: () => JF,
      D: () => LF,
      E: () => rF,
      G: () => xF,
      H: () => zF,
      K: () => lF,
      M: () => XF,
      P: () => uF,
      R: () => yF,
      S: () => bF,
      W: () => iF,
      X: () => TF,
      Y: () => dF,
      ab: () => VF,
      d: () => SF,
      db: () => CF,
      f: () => eF,
      i: () => BF,
      j: () => kF,
      l: () => GF,
      o: () => aF,
      r: () => QF,
      s: () => qF,
      v: () => HF,
      y: () => YF
    });
    var KF = IF(8377),
      sF = IF(727),
      AF = IF(5886);
    const uF = "/shader-packs",
      iF = `${uF}/publish`;

    function bF(FF) {
      return `${uF}/${encodeURIComponent(FF)}`
    }
    let oF = null;

    function rF(FF) {
      oF = FF
    }

    function GF() {
      return oF
    }

    function kF() {
      oF = null
    }

    function QF(FF) {
      return FF.playerHasRank("developer") || FF.playerHasRank("admin")
    }
    const YF = ["terrain", "water", "models", "sky", "sunShadows", "strict"],
      zF = {
        terrain: "shaderPackListing:filterTerrain",
        water: "shaderPackListing:filterWater",
        models: "shaderPackListing:filterModels",
        sky: "shaderPackListing:filterSky",
        sunShadows: "shaderPackListing:filterShadows",
        strict: "shaderPackListing:filterAllGames"
      };

    function BF(FF, cF) {
      return FF.withFeatures.includes(cF) ? "with" : FF.withoutFeatures.includes(cF) ? "without" : null
    }

    function JF(FF) {
      return null === FF ? "with" : "with" === FF ? "without" : null
    }

    function SF(FF) {
      return "with" === FF ? "only" : null === FF ? "include" : void 0
    }

    function VF(FF, cF) {
      const IF = BF(FF, cF),
        KF = FF => FF.filter((FF => FF !== cF));
      return {
        withFeatures: null === IF ? [...FF.withFeatures, cF] : KF(FF.withFeatures),
        withoutFeatures: "with" === IF ? [...FF.withoutFeatures, cF] : KF(FF.withoutFeatures)
      }
    }
    const tF = "section",
      RF = "sort",
      pF = "filters",
      fF = "q",
      MF = "banned",
      eF = "popular",
      DF = "strict";

    function LF(FF) {
      var cF, IF, sF;
      const uF = FF.get(tF),
        iF = (null !== (cF = FF.get(pF)) && void 0 !== cF ? cF : DF).split(","),
        bF = FF.get(MF);
      return {
        section: "favourites" === uF || "mine" === uF ? uF : "explore",
        sort: null !== (IF = KF.B.find((cF => cF === FF.get(RF)))) && void 0 !== IF ? IF : eF,
        withFeatures: YF.filter((FF => iF.includes(FF) && !iF.includes(`-${FF}`))),
        withoutFeatures: YF.filter((FF => iF.includes(`-${FF}`))),
        searchQuery: (null === (sF = FF.get(fF)) || void 0 === sF ? void 0 : sF.slice(0, KF.Q)) || null,
        pageNumber: (0, AF.f)(FF.get(AF.e)),
        banned: "only" === bF ? "with" : "include" === bF ? null : "without"
      }
    }

    function CF(FF, cF) {
      var IF;
      const KF = PF(cF);
      (0, AF.j)(FF, tF, "explore" === cF.section ? null : cF.section), (0, AF.j)(FF, RF, cF.sort === eF ? null : cF.sort), (0, AF.j)(FF, pF, KF === DF ? null : KF), (0, AF.j)(FF, fF, cF.searchQuery), (0, AF.j)(FF, MF, null !== (IF = SF(cF.banned)) && void 0 !== IF ? IF : null), (0, AF.l)(FF, cF.pageNumber)
    }

    function xF(FF) {
      const cF = new URLSearchParams;
      return CF(cF, {
        section: "explore",
        sort: eF,
        withFeatures: "strict" === FF ? [FF] : [FF, "strict"],
        withoutFeatures: [],
        searchQuery: null,
        pageNumber: 1,
        banned: "without"
      }), `${uF}?${cF.toString()}`
    }

    function aF(FF) {
      return PF(FF) === DF
    }

    function qF(FF) {
      return null !== FF.searchQuery || "with" === FF.banned || PF(FF) !== DF
    }

    function PF(FF) {
      return YF.flatMap((cF => {
        const IF = BF(FF, cF);
        return "with" === IF ? [cF] : "without" === IF ? [`-${cF}`] : []
      })).join(",")
    }
    const TF = {
        popular: "shaderPackListing:sortPopular",
        updated: "shaderPackListing:sortUpdated",
        newest: "shaderPackListing:sortNewest"
      },
      dF = {
        forest: "shaderPackListing:viewForest",
        desert: "shaderPackListing:viewDesert",
        water: "shaderPackListing:viewWater",
        night: "shaderPackListing:viewNight",
        cave: "shaderPackListing:viewCave"
      };

    function XF(FF) {
      return Math.round(100 * Math.max(0, 1 - 1 / FF))
    }

    function yF(FF, cF, IF, sF) {
      const AF = [];
      FF.isBanned && AF.push({
        tone: "warning",
        text: sF("shaderPackListing:ownerBanned"),
        detail: null
      });
      const {
        pending: uF
      } = FF;
      if (null === FF.brokenError || uF && !uF.error || AF.push({
          tone: "warning",
          text: sF("shaderPackListing:ownerBroken"),
          detail: FF.brokenError
        }), null !== uF && void 0 !== uF && uF.error) AF.push({
        tone: "warning",
        text: sF(cF ? "shaderPackListing:ownerUpdateFailed" : "shaderPackListing:ownerFirstFailed"),
        detail: (0, KF.o)(uF.error) ? null : uF.error
      });
      else if (uF) {
        const FF = null === uF.renderNotBefore ? 0 : uF.renderNotBefore - IF,
          KF = String(Math.ceil(FF / 6e4)),
          iF = sF(cF ? FF > 0 ? "shaderPackListing:ownerUpdateWaiting" : "shaderPackListing:ownerUpdateSoon" : FF > 0 ? "shaderPackListing:ownerFirstWaiting" : "shaderPackListing:ownerFirstSoon", {
            minutes: KF
          });
        AF.push({
          tone: "info",
          text: iF,
          detail: null
        })
      }
      return FF.listed || AF.push({
        tone: "info",
        text: sF("shaderPackListing:ownerUnlisted"),
        detail: null
      }), AF
    }

    function lF(FF) {
      return Math.max(1, Math.round(FF / 1024))
    }

    function HF(FF, cF, IF) {
      return FF instanceof sF.d && FF.errorMessageForUser ? FF.errorMessageForUser : cF(IF)
    }
  },
  8377: (FF, cF, IF) => {
    IF.d(cF, {
      B: () => AF,
      F: () => iF,
      I: () => uF,
      L: () => KF,
      P: () => kF,
      Q: () => rF,
      S: () => RF,
      V: () => GF,
      Z: () => oF,
      d: () => zF,
      h: () => JF,
      j: () => BF,
      l: () => QF,
      o: () => tF,
      p: () => YF,
      q: () => fF,
      t: () => bF,
      w: () => sF,
      z: () => pF
    });
    const KF = ["forest", "desert", "water", "night", "cave"];
    const sF = {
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
      AF = ["popular", "updated", "newest"],
      uF = 3,
      iF = 32,
      bF = 300;

    function oF(FF, cF) {
      return FF.slice(0, cF).replace(/[\uD800-\uDBFF]$/, "")
    }
    const rF = 64,
      GF = 512,
      kF = 18e5;

    function QF(FF) {
      const cF = FF,
        IF = null === cF || void 0 === cF ? void 0 : cF.files;
      return "number" === typeof(null === cF || void 0 === cF ? void 0 : cF.apiVersion) && "string" === typeof cF.name && (null === cF.author || "string" === typeof cF.author) && (void 0 === cF.keepCircleShadows || "boolean" === typeof cF.keepCircleShadows) && "object" === typeof IF && null !== IF && Object.values(IF).every((FF => "string" === typeof FF))
    }

    function YF(FF, cF) {
      return {
        apiVersion: cF.apiVersion,
        name: FF.name,
        author: FF.ownerName,
        description: FF.description || null,
        keepCircleShadows: !0 === cF.keepCircleShadows
      }
    }
    const zF = "Bloxdhub",
      BF = "https://bloxdhub.com/shaders";

    function JF(FF) {
      return `https://bloxdhub.com/workshop/${encodeURIComponent(FF)}`
    }
    const SF = "Screenshot generation failed.",
      VF = "Its screenshots couldn't be generated:";

    function tF(FF) {
      var cF;
      return FF === SF || null !== (cF = null === FF || void 0 === FF ? void 0 : FF.startsWith(VF)) && void 0 !== cF && cF
    }

    function RF(FF, cF) {
      return `shaderPacks/${FF}/${cF}.json`
    }

    function pF(FF, cF, IF, KF) {
      return null === cF.renderId ? fF(FF, cF.baselineVersion, IF, KF) : `${FF}/${function(FF,cF,IF,KF){return`shaderPacks/${FF}/${cF}/${IF}-${KF}.webp`}(cF.packId,cF.renderId,IF,KF)}`
    }

    function fF(FF, cF, IF, KF) {
      return `${FF}/${function(FF,cF,IF){return`shaderPacks/baseline/${FF}/${cF}-${IF}.webp`}(cF,IF,KF)}`
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);