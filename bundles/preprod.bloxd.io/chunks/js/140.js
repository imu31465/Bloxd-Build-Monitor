export const id = 140;
export const ids = [140];
export const modules = {
  45150: (II, JI, iI) => {
    iI.d(JI, {
      e: () => MI
    });
    var pI = iI(9891),
      rI = iI(5158),
      mI = iI(8077),
      EI = iI(45154),
      gI = iI(1453);
    const wI = {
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

    function MI(II) {
      let {
        value: JI,
        onChange: iI,
        busy: MI,
        presetsDisabled: uI,
        onlyNone: xI,
        ownPackName: kI,
        t: eI
      } = II;
      const PI = EI.c.map((II => {
        const JI = wI[II];
        return {
          value: II,
          label: (0, gI.jsxs)(gI.Fragment, {
            children: [(0, gI.jsx)("span", {
              className: "ShaderPackChoiceTitle",
              children: eI(JI.title)
            }), (0, gI.jsx)("span", {
              className: "ShaderPackChoiceSubtitle",
              children: "custom" === II && null !== kI ? (0, mI.j)(eI, "shaderPack:customSubtitlePack", {
                name: kI
              }) : eI(JI.subtitle)
            })]
          }),
          disabled: MI || xI && "none" !== II || (0, pI.isShaderPackPreset)(II) && uI
        }
      }));
      return (0, gI.jsx)(rI.c, {
        className: "ShaderPackChoices",
        options: PI,
        value: JI,
        onChange: iI,
        ariaLabel: eI("settingsMenu:shaderPack")
      })
    }
  },
  9848: (II, JI, iI) => {
    iI.d(JI, {
      d: () => gI,
      f: () => wI
    });
    var pI = iI(1908),
      rI = iI(8077),
      mI = iI(1453);
    const EI = {
      strict: "shaderPack:variantStrict",
      nonStrict: "shaderPack:variantNonStrict",
      terrain: "shaderPack:variantTerrain",
      liquid: "shaderPack:variantLiquid",
      model: "shaderPack:variantModel",
      sky: "shaderPack:variantSky"
    };

    function gI(II) {
      let {
        diagnostics: JI,
        more: iI = 0,
        t: pI
      } = II;
      return (0, mI.jsxs)("ul", {
        className: "ShaderPackDiagnostics",
        children: [JI.map(((II, JI) => {
          const iI = (0, rI.g)(II),
            gI = function(II, JI) {
              const iI = (0, rI.c)(null !== II && void 0 !== II ? II : []);
              if (0 === iI.length) return null;
              return iI.map((II => II.map((II => JI(EI[II]))).join(", "))).join("; ")
            }(II.variants, pI);
          return (0, mI.jsxs)("li", {
            children: [iI && (0, mI.jsx)("span", {
              className: "ShaderPackDiagnosticLocation",
              children: iI
            }), II.message, gI && (0, mI.jsx)("span", {
              className: "ShaderPackDiagnosticVariants",
              children: pI("shaderPack:onlyIn", {
                variants: gI
              })
            })]
          }, JI)
        })), iI > 0 && (0, mI.jsx)("li", {
          children: pI("shaderPack:moreErrors", {
            count: String(iI)
          })
        })]
      })
    }

    function wI(II) {
      let {
        className: JI,
        label: iI,
        diagnostics: rI,
        t: EI
      } = II;
      return 0 === rI.length ? null : (0, mI.jsxs)(mI.Fragment, {
        children: [(0, mI.jsxs)("div", {
          className: JI,
          children: [(0, mI.jsx)(pI.d, {
            name: "triangle-exclamation"
          }), " ", EI(iI)]
        }), (0, mI.jsx)(gI, {
          diagnostics: rI,
          t: EI
        })]
      })
    }
  },
  9853: (II, JI, iI) => {
    iI.d(JI, {
      d: () => DI,
      f: () => LI
    });
    var pI = iI(66),
      rI = iI(1427),
      mI = iI.n(rI),
      EI = iI(8028),
      gI = iI(2021),
      wI = iI(1908),
      MI = iI(1566),
      uI = iI(9857),
      xI = iI(6187),
      kI = iI(8077),
      eI = iI(8083),
      PI = iI(1453);

    function DI(II) {
      let {
        busy: JI,
        disabled: iI,
        onFiles: pI,
        footer: rI
      } = II;
      const {
        t: uI
      } = (0, MI.D)(), {
        getRootProps: xI,
        getInputProps: kI,
        isDragActive: DI,
        open: LI
      } = (0, EI.d)({
        onDrop: pI,
        noClick: !0,
        noKeyboard: !0,
        useFsAccessApi: !1,
        disabled: iI
      });
      return (0, PI.jsxs)("div", {
        ...xI({
          className: mI()("ShaderPackDropZone", {
            ActiveDrag: DI,
            Disabled: iI
          })
        }),
        children: [(0, PI.jsx)("input", {
          ...kI({
            webkitdirectory: "true"
          })
        }), (0, PI.jsxs)("div", {
          className: "ShaderPackDropZoneBody",
          children: [JI && (0, PI.jsx)(gI.d, {}), !JI && (0, PI.jsxs)(PI.Fragment, {
            children: [(0, PI.jsx)("div", {
              className: "ShaderPackDropZoneIcon",
              children: (0, PI.jsx)(wI.d, {
                name: "up-from-bracket"
              })
            }), (0, PI.jsx)("div", {
              className: "ShaderPackDropZoneInstructions",
              children: uI((0, eI.e)() ? "shaderPack:dropHere" : "shaderPack:chooseZipInstructions")
            }), (0, PI.jsx)(eI.c, {
              disabled: iI,
              openFolderPicker: LI,
              onFiles: pI
            })]
          })]
        }), rI && (0, PI.jsx)("div", {
          className: "ShaderPackDropZoneFooter",
          onDrop: II => {
            II.preventDefault()
          },
          children: rI
        })]
      })
    }

    function LI(II) {
      const {
        t: JI
      } = (0, MI.D)(), [iI, rI] = (0, pI.useState)(!1), [mI, EI] = (0, pI.useState)(null), gI = (0, pI.useRef)(!1);
      return {
        loading: iI,
        error: mI,
        setError: EI,
        onFiles: async function(iI) {
          if (!gI.current) {
            gI.current = !0, rI(!0), EI(null);
            try {
              await II(await (0, uI.c)(iI))
            } catch (pI) {
              pI instanceof xI.e ? EI((0, kI.j)(JI, pI.translationKey, pI.params)) : (console.error("Failed to load the shader pack", pI), EI(JI("shaderPack:unexpectedError")))
            } finally {
              gI.current = !1, rI(!1)
            }
          }
        }
      }
    }
  },
  45160: (II, JI, iI) => {
    iI.d(JI, {
      d: () => XI,
      h: () => HI
    });
    var pI = iI(66),
      rI = iI(2089),
      mI = iI(2083),
      EI = iI(12),
      gI = iI(2679),
      wI = iI(2228),
      MI = iI(121),
      uI = iI(114),
      xI = iI(39451),
      kI = iI(7938),
      eI = iI(1453);

    function PI() {
      const {
        gameState: II
      } = (0, EI.o)(["gameState"]);
      return "landingPage" === II || "studio" === II ? "inPlace" : uI.featureFlags.isOwnTopLevelSite ? "newTab" : "leaveGame"
    }

    function DI() {
      const {
        pathname: II,
        search: JI
      } = (0, rI.r)();
      return function() {
        let iI = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : `${II}${JI}`;
        (0, kI.K)(iI), (0, wI.e)()
      }
    }

    function LI(II) {
      const JI = DI(),
        iI = (0, mI.useNavigatePreserveSearch)(),
        rI = (0, pI.useRef)(!1);
      return pI => {
        if ("newTab" !== II) return "inPlace" === II ? (JI(), void iI(pI)) : void(rI.current || (rI.current = !0, async function() {
          const II = "shaderPackListing:leaveGameToBrowse";
          return gI.gameBridge.latest("connectedGame").replay ? (0, xI.e)(II) : (0, xI.f)(II)
        }().then((II => {
          II && (JI("/"), iI(pI))
        })).finally((() => {
          rI.current = !1
        }))));
        window.open(MI.currentUrl.mergeSearchParamsInto(pI), "_blank", "noopener")
      }
    }

    function XI(II) {
      let {
        to: JI,
        className: iI,
        children: pI
      } = II;
      const rI = PI(),
        EI = DI(),
        gI = LI(rI);
      return "leaveGame" === rI ? (0, eI.jsx)("a", {
        className: iI,
        role: "link",
        tabIndex: 0,
        "data-pad-focusable": !0,
        onClick: () => {
          gI(JI)
        },
        onKeyDown: II => {
          "Enter" === II.key && II.target === II.currentTarget && (II.preventDefault(), gI(JI))
        },
        children: pI
      }) : (0, eI.jsx)(mI.LinkPreserveSearch, {
        to: JI,
        className: iI,
        target: "newTab" === rI ? "_blank" : void 0,
        onClick: () => {
          "inPlace" === rI && EI()
        },
        children: pI
      })
    }

    function HI() {
      return LI(PI())
    }
  },
  45172: (II, JI, iI) => {
    iI.d(JI, {
      c: () => xI
    });
    var pI = iI(1427),
      rI = iI.n(pI),
      mI = iI(2008),
      EI = iI(7938),
      gI = iI(8077),
      wI = iI(45160),
      MI = iI(45163),
      uI = iI(1453);

    function xI(II) {
      let {
        pack: JI,
        keptAside: iI,
        removeDisabled: pI,
        QV: xI,
        paused: kI,
        t: eI,
        ...PI
      } = II;
      const {
        name: DI,
        author: LI,
        description: XI
      } = JI.manifest;
      return (0, uI.jsxs)("div", {
        className: rI()("SettingBox ShaderPackSummary", {
          KeptAside: iI
        }),
        children: [(0, uI.jsxs)("div", {
          className: "ShaderPackSummaryHeader",
          children: [(0, uI.jsxs)("div", {
            children: [(0, uI.jsx)("div", {
              className: "ShaderPackName",
              children: DI
            }), LI && (0, uI.jsx)("div", {
              className: "ShaderPackAuthor",
              children: (0, gI.j)(eI, "shaderPack:byAuthor", {
                author: LI
              })
            }), XI && (0, uI.jsx)("div", {
              className: "ShaderPackDescription",
              children: XI
            }), JI.listing && (0, uI.jsx)("div", {
              className: "ShaderPackAuthor",
              children: (0, uI.jsx)(wI.d, {
                to: (0, EI.bb)(JI.listing.packId),
                className: "ShaderPackListingLink",
                children: eI("shaderPackListing:openPackPage")
              })
            })]
          }), (0, uI.jsx)(mI.S, {
            disabled: pI,
            onClick: xI,
            children: eI("shaderPack:removePack")
          })]
        }), !iI && !kI && (0, uI.jsx)(MI.c, {
          stored: JI,
          t: eI,
          ...PI
        })]
      })
    }
  },
  45163: (II, JI, iI) => {
    iI.d(JI, {
      c: () => DI
    });
    iI(66);
    var pI = iI(1427),
      rI = iI.n(pI),
      mI = iI(5837),
      EI = iI(1908),
      gI = iI(5807),
      wI = iI(9885),
      MI = iI(9848),
      uI = iI(45154),
      xI = iI(1453);
    const kI = {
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
      eI = {
        failed: "shaderPack:statusFailedPreset",
        failedRecheck: "shaderPack:statusFailedRecheckPreset",
        unchecked: "shaderPack:statusUncheckedPreset",
        noWebGpu: "shaderPack:statusOffNoWebGpu"
      };

    function PI(II, JI, iI) {
      const pI = void 0 !== JI.preset ? eI[II] : void 0;
      return void 0 !== pI ? pI : "failed" === II && iI ? "shaderPack:notThisBrowser" : "failedRecheck" === II && JI.listing ? "shaderPack:statusFailedRecheckListed" : kI[II]
    }

    function DI(II) {
      var JI, iI;
      let {
        stored: pI,
        checking: kI,
        webGpuUsable: eI,
        changePending: DI,
        compiler: LI,
        t: XI
      } = II;
      const HI = (0, uI.l)(pI, kI, eI, DI, LI),
        qI = "failed" === HI || "failedRecheck" === HI,
        hI = qI || "wrongApiVersion" === HI || "noCompiler" === HI,
        ZI = "ready" === HI || "readyAfterReload" === HI,
        KI = ZI ? pI.validation.offInStrict : [],
        yI = qI ? (0, wI.e)(pI.validation) : null,
        cI = null !== (JI = null === yI || void 0 === yI ? void 0 : yI.warnings) && void 0 !== JI ? JI : ZI && null !== (iI = pI.validation.warnings) && void 0 !== iI ? iI : [];
      return (0, xI.jsxs)(xI.Fragment, {
        children: [(0, xI.jsxs)("div", {
          className: rI()("ShaderPackStatus", {
            Ready: "ready" === HI,
            Failed: hI
          }),
          children: ["ready" === HI && (0, xI.jsx)(EI.d, {
            name: "circle-check"
          }), hI && (0, xI.jsx)(EI.d, {
            name: "triangle-exclamation"
          }), "harnessBuild" === HI ? (0, gI.f)() : XI(PI(HI, pI, !0 === (null === yI || void 0 === yI ? void 0 : yI.forWarnings)), {
            packVersion: String(pI.manifest.apiVersion),
            version: String(mI.c)
          })]
        }), yI && (0, xI.jsx)(MI.d, {
          diagnostics: yI.errors,
          more: pI.validation.moreErrors,
          t: XI
        }), (0, xI.jsx)(MI.f, {
          className: "ShaderPackStatus OffInStrict",
          label: "shaderPack:offInStrict",
          diagnostics: KI,
          t: XI
        }), (0, xI.jsx)(MI.f, {
          className: "ShaderPackStatus NotEveryBrowser",
          label: "shaderPack:notEveryBrowser",
          diagnostics: cI,
          t: XI
        })]
      })
    }
  },
  45154: (II, JI, iI) => {
    iI.d(JI, {
      c: () => EI,
      e: () => uI,
      i: () => gI,
      l: () => wI
    });
    var pI = iI(5807),
      rI = iI(9891),
      mI = iI(9895);
    const EI = ["none", ...rI.SHADER_PACK_PRESETS, "custom"];

    function gI(II) {
      return null === II ? "none" : (0, rI.isShaderPackPreset)(II.preset) ? II.preset : "custom"
    }

    function wI(II, JI, iI, rI, EI) {
      const gI = (0, mI.storedPackOutcome)(II, EI);
      return "none" === gI.kind ? "noCompiler" === gI.reason ? JI ? "checking" : "noCompiler" : "presetOff" === gI.reason ? (0, mI.shaderPackNeedsCheck)(II, EI) ? MI(JI, iI) : "failedRecheck" : "otherApiVersion" === gI.reason ? "wrongApiVersion" : "failed" : (0, pI.p)() ? "harnessBuild" : "blocked" === gI.kind ? (0, mI.shaderPackNeedsCheck)(II, EI) ? MI(JI, iI) : "failedRecheck" : !1 === iI ? "offNoWebGpu" : rI ? "readyAfterReload" : "ready"
    }

    function MI(II, JI) {
      return II ? "checking" : !1 === JI ? "noWebGpu" : "unchecked"
    }

    function uI(II, JI, iI, pI) {
      return iI || xI(II, pI) || xI(JI, pI)
    }

    function xI(II, JI) {
      const iI = (0, mI.storedPackOutcome)(II, JI);
      return "none" !== iI.kind || "noCompiler" === iI.reason || "presetOff" === iI.reason && null !== II && null !== JI && (0, mI.shaderPackNeedsCheck)(II, JI)
    }
  },
  7938: (II, JI, iI) => {
    iI.d(JI, {
      A: () => WI,
      B: () => SI,
      C: () => DI,
      E: () => HI,
      H: () => NI,
      K: () => xI,
      O: () => VI,
      S: () => LI,
      T: () => tI,
      U: () => fI,
      Y: () => EI,
      _: () => sI,
      bb: () => MI,
      c: () => wI,
      d: () => qI,
      db: () => gI,
      fb: () => jI,
      h: () => CI,
      ib: () => oI,
      j: () => XI,
      jb: () => hI,
      kb: () => AI,
      m: () => eI,
      p: () => kI,
      t: () => bI,
      w: () => PI
    });
    var pI = iI(7943),
      rI = iI(765),
      mI = iI(7121);
    const EI = "/shader-packs",
      gI = `${EI}/publish`,
      wI = "/docs/shaders";

    function MI(II) {
      return `${EI}/${encodeURIComponent(II)}`
    }
    let uI = null;

    function xI(II) {
      uI = II
    }

    function kI() {
      return uI
    }

    function eI() {
      uI = null
    }

    function PI(II) {
      return II.playerHasRank("developer") || II.playerHasRank("admin")
    }
    const DI = ["terrain", "water", "models", "sky", "sunShadows", "strict"],
      LI = {
        terrain: "shaderPackListing:filterTerrain",
        water: "shaderPackListing:filterWater",
        models: "shaderPackListing:filterModels",
        sky: "shaderPackListing:filterSky",
        sunShadows: "shaderPackListing:filterShadows",
        strict: "shaderPackListing:filterAllGames"
      };

    function XI(II, JI) {
      return II.withFeatures.includes(JI) ? "with" : II.withoutFeatures.includes(JI) ? "without" : null
    }

    function HI(II) {
      return null === II ? "with" : "with" === II ? "without" : null
    }

    function qI(II) {
      return "with" === II ? "only" : null === II ? "include" : void 0
    }

    function hI(II, JI) {
      const iI = XI(II, JI),
        pI = II => II.filter((II => II !== JI));
      return {
        withFeatures: null === iI ? [...II.withFeatures, JI] : pI(II.withFeatures),
        withoutFeatures: "with" === iI ? [...II.withoutFeatures, JI] : pI(II.withoutFeatures)
      }
    }
    const ZI = "section",
      KI = "sort",
      yI = "filters",
      cI = "q",
      nI = "banned",
      CI = "popular",
      FI = "strict";

    function NI(II) {
      var JI, iI, rI;
      const EI = II.get(ZI),
        gI = (null !== (JI = II.get(yI)) && void 0 !== JI ? JI : FI).split(","),
        wI = II.get(nI);
      return {
        section: "favourites" === EI || "mine" === EI ? EI : "explore",
        sort: null !== (iI = pI.B.find((JI => JI === II.get(KI)))) && void 0 !== iI ? iI : CI,
        withFeatures: DI.filter((II => gI.includes(II) && !gI.includes(`-${II}`))),
        withoutFeatures: DI.filter((II => gI.includes(`-${II}`))),
        searchQuery: (null === (rI = II.get(cI)) || void 0 === rI ? void 0 : rI.slice(0, pI.K)) || null,
        pageNumber: (0, mI.f)(II.get(mI.d)),
        banned: "only" === wI ? "with" : "include" === wI ? null : "without"
      }
    }

    function AI(II, JI) {
      var iI;
      const pI = GI(JI);
      (0, mI.i)(II, ZI, "explore" === JI.section ? null : JI.section), (0, mI.i)(II, KI, JI.sort === CI ? null : JI.sort), (0, mI.i)(II, yI, pI === FI ? null : pI), (0, mI.i)(II, cI, JI.searchQuery), (0, mI.i)(II, nI, null !== (iI = qI(JI.banned)) && void 0 !== iI ? iI : null), (0, mI.j)(II, JI.pageNumber)
    }

    function VI(II) {
      const JI = new URLSearchParams;
      return AI(JI, {
        section: "explore",
        sort: CI,
        withFeatures: "strict" === II ? [II] : [II, "strict"],
        withoutFeatures: [],
        searchQuery: null,
        pageNumber: 1,
        banned: "without"
      }), `${EI}?${JI.toString()}`
    }

    function bI(II) {
      return GI(II) === FI
    }

    function WI(II) {
      return null !== II.searchQuery || "with" === II.banned || GI(II) !== FI
    }

    function GI(II) {
      return DI.flatMap((JI => {
        const iI = XI(II, JI);
        return "with" === iI ? [JI] : "without" === iI ? [`-${JI}`] : []
      })).join(",")
    }
    const jI = {
        popular: "shaderPackListing:sortPopular",
        updated: "shaderPackListing:sortUpdated",
        newest: "shaderPackListing:sortNewest"
      },
      oI = {
        forest: "shaderPackListing:viewForest",
        desert: "shaderPackListing:viewDesert",
        water: "shaderPackListing:viewWater",
        night: "shaderPackListing:viewNight",
        cave: "shaderPackListing:viewCave"
      };

    function fI(II) {
      return Math.round(100 * Math.max(0, 1 - 1 / II))
    }

    function sI(II, JI, iI, rI) {
      const mI = [];
      II.isBanned && mI.push({
        tone: "warning",
        text: rI("shaderPackListing:ownerBanned"),
        detail: null
      });
      const {
        pending: EI
      } = II;
      if (null === II.brokenError || EI && !EI.error || mI.push({
          tone: "warning",
          text: rI("shaderPackListing:ownerBroken"),
          detail: II.brokenError
        }), null !== EI && void 0 !== EI && EI.error) mI.push({
        tone: "warning",
        text: rI(JI ? "shaderPackListing:ownerUpdateFailed" : "shaderPackListing:ownerFirstFailed"),
        detail: (0, pI.i)(EI.error) ? null : EI.error
      });
      else if (EI) {
        const II = null === EI.renderNotBefore ? 0 : EI.renderNotBefore - iI,
          pI = String(Math.ceil(II / 6e4)),
          gI = rI(JI ? II > 0 ? "shaderPackListing:ownerUpdateWaiting" : "shaderPackListing:ownerUpdateSoon" : II > 0 ? "shaderPackListing:ownerFirstWaiting" : "shaderPackListing:ownerFirstSoon", {
            minutes: pI
          });
        mI.push({
          tone: "info",
          text: gI,
          detail: null
        })
      }
      return II.listed || mI.push({
        tone: "info",
        text: rI("shaderPackListing:ownerUnlisted"),
        detail: null
      }), mI
    }

    function tI(II) {
      return Math.max(1, Math.round(II / 1024))
    }

    function SI(II, JI, iI) {
      return II instanceof rI.b && II.errorMessageForUser ? II.errorMessageForUser : JI(iI)
    }
  },
  9885: (II, JI, iI) => {
    iI.d(JI, {
      e: () => uI,
      f: () => eI,
      i: () => xI
    });
    var pI = iI(5809),
      rI = iI(9891),
      mI = iI(9895),
      EI = iI(5858),
      gI = iI(828);
    const wI = 100,
      MI = ["Not implemented as constant expression", "invalid `switch` case selector value"];

    function uI(II) {
      var JI;
      const iI = null !== (JI = II.warnings) && void 0 !== JI ? JI : [],
        pI = II.errors.length > 0 && 0 === II.moreErrors && II.errors.every((II => null !== II.file && MI.some((JI => II.message.includes(JI))) && iI.some((JI => JI.file === II.file && JI.line === II.line))));
      return pI ? {
        forWarnings: pI,
        errors: iI,
        warnings: []
      } : {
        forWarnings: pI,
        errors: II.errors,
        warnings: iI
      }
    }

    function xI(II, JI, iI) {
      let pI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, gI.y)();
      return kI(II, II.mG(JI, (0, EI.shaderPackTextures)()), iI, pI)
    }
    async function kI(II, JI, iI, rI) {
      if (JI.errors.length > 0) return PI(II, JI.errors, JI);
      const mI = await
      function(II) {
        return (0, gI.b)(II, "validate the shader pack")
      }(rI);
      if (!mI) return null;
      if (void 0 !== iI && (0, pI.n)(iI)) return PI(II, [], JI);
      const EI = await async function(II) {
        try {
          return await II.requestDevice()
        } catch (JI) {
          return console.error("Couldn't get a WebGPU device to validate the shader pack.", JI), null
        }
      }(mI);
      if (!EI) return null;
      let wI = !1;
      EI.lost.then((() => {
        wI = !0
      }));
      try {
        const iI = await Promise.all(JI.validationModules.map((JI => async function(II, JI, iI) {
          JI.pushErrorScope("validation");
          const pI = JI.createShaderModule({
              code: iI.code
            }),
            rI = JI.popErrorScope(),
            {
              messages: mI
            } = await pI.getCompilationInfo(),
            EI = mI.filter((II => "error" === II.type)).map((JI => II.mapValidationMessage(iI, JI))),
            gI = await rI;
          gI && 0 === EI.length && EI.push({
            file: null,
            line: 0,
            message: gI.message,
            variants: [iI.key]
          });
          return EI
        }(II, EI, JI))));
        return wI ? null : PI(II, II.wG(iI.flat()), JI)
      } catch (MI) {
        return console.error("Couldn't validate the shader pack on WebGPU.", MI), null
      } finally {
        EI.destroy()
      }
    }
    async function eI(II, JI) {
      var iI, pI;
      let wI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => JI.mG((0, mI.storedShaderPackFiles)(II), (0, EI.shaderPackTextures)());
      if (!(0, mI.shaderPackNeedsCheck)(II, JI) || (0, mI.isOtherApiVersion)(II) || null !== (iI = II.validation) && void 0 !== iI && iI.failedInGame) return II;
      const MI = await kI(JI, wI(), (0, rI.shippedPresetOf)(II), (0, gI.y)());
      if (!MI) return II;
      const uI = !1 === (null === (pI = II.validation) || void 0 === pI ? void 0 : pI.ok) && !II.validation.fromRecheck,
        xI = {
          ...II,
          validation: uI ? MI : {
            ...MI,
            fromRecheck: !0
          }
        };
      return await (0, mI.replaceShaderPack)(II, xI, JI) || console.warn("Didn't save the shader pack's validation result: the stored pack changed or couldn't be written"), xI
    }

    function PI(II, JI, iI) {
      return {
        headerVersion: (0, mI.pageShaderPackValidationVersion)(II),
        ok: 0 === JI.length,
        errors: JI.slice(0, wI),
        moreErrors: Math.max(0, JI.length - wI),
        offInStrict: iI.offInStrict,
        warnings: iI.warnings
      }
    }
  },
  7943: (II, JI, iI) => {
    iI.d(JI, {
      B: () => mI,
      C: () => gI,
      E: () => EI,
      G: () => pI,
      H: () => kI,
      K: () => uI,
      L: () => ZI,
      P: () => xI,
      S: () => MI,
      c: () => DI,
      e: () => XI,
      f: () => LI,
      h: () => eI,
      i: () => hI,
      m: () => PI,
      n: () => yI,
      q: () => wI,
      u: () => rI,
      y: () => KI
    });
    const pI = ["forest", "desert", "water", "night", "cave"];
    const rI = {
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
      mI = ["popular", "updated", "newest"],
      EI = 3,
      gI = 32,
      wI = 300;

    function MI(II, JI) {
      return II.slice(0, JI).replace(/[\uD800-\uDBFF]$/, "")
    }
    const uI = 64,
      xI = 512,
      kI = 18e5;

    function eI(II) {
      const JI = II,
        iI = null === JI || void 0 === JI ? void 0 : JI.files;
      return "number" === typeof(null === JI || void 0 === JI ? void 0 : JI.apiVersion) && "string" === typeof JI.name && (null === JI.author || "string" === typeof JI.author) && (void 0 === JI.keepCircleShadows || "boolean" === typeof JI.keepCircleShadows) && "object" === typeof iI && null !== iI && Object.values(iI).every((II => "string" === typeof II))
    }

    function PI(II, JI) {
      return {
        apiVersion: JI.apiVersion,
        name: II.name,
        author: II.ownerName,
        description: II.description || null,
        keepCircleShadows: !0 === JI.keepCircleShadows
      }
    }
    const DI = "Bloxdhub",
      LI = "https://bloxdhub.com/shaders";

    function XI(II) {
      return `https://bloxdhub.com/workshop/${encodeURIComponent(II)}`
    }
    const HI = "Screenshot generation failed.",
      qI = "Its screenshots couldn't be generated:";

    function hI(II) {
      var JI;
      return II === HI || null !== (JI = null === II || void 0 === II ? void 0 : II.startsWith(qI)) && void 0 !== JI && JI
    }

    function ZI(II, JI) {
      return `shaderPacks/${II}/${JI}.json`
    }

    function KI(II, JI, iI, pI) {
      return null === JI.renderId ? yI(II, JI.baselineVersion, iI, pI) : `${II}/${function(II,JI,iI,pI){return`shaderPacks/${II}/${JI}/${iI}-${pI}.webp`}(JI.packId,JI.renderId,iI,pI)}`
    }

    function yI(II, JI, iI, pI) {
      return `${II}/${function(II,JI,iI){return`shaderPacks/baseline/${II}/${JI}-${iI}.webp`}(JI,iI,pI)}`
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);