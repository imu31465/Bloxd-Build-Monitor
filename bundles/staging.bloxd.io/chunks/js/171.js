export const id = 171;
export const ids = [171];
export const modules = {
  43405: (OO, yO, EO) => {
    EO.d(yO, {
      e: () => HO
    });
    var kO = EO(9195),
      LO = EO(4740),
      zO = EO(7483),
      nO = EO(43413),
      dO = EO(1265);
    const BO = {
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

    function HO(OO) {
      let {
        value: yO,
        onChange: EO,
        busy: HO,
        presetsDisabled: QO,
        onlyNone: hO,
        ownPackName: VO,
        t: tO
      } = OO;
      const gO = nO.b.map((OO => {
        const yO = BO[OO];
        return {
          value: OO,
          label: (0, dO.jsxs)(dO.Fragment, {
            children: [(0, dO.jsx)("span", {
              className: "ShaderPackChoiceTitle",
              children: tO(yO.title)
            }), (0, dO.jsx)("span", {
              className: "ShaderPackChoiceSubtitle",
              children: "custom" === OO && null !== VO ? (0, zO.i)(tO, "shaderPack:customSubtitlePack", {
                name: VO
              }) : tO(yO.subtitle)
            })]
          }),
          disabled: HO || hO && "none" !== OO || (0, kO.isShaderPackPreset)(OO) && QO
        }
      }));
      return (0, dO.jsx)(LO.c, {
        className: "ShaderPackChoices",
        options: gO,
        value: yO,
        onChange: EO,
        ariaLabel: tO("settingsMenu:shaderPack")
      })
    }
  },
  9147: (OO, yO, EO) => {
    EO.d(yO, {
      e: () => dO,
      i: () => BO
    });
    var kO = EO(1674),
      LO = EO(7483),
      zO = EO(1265);
    const nO = {
      strict: "shaderPack:variantStrict",
      nonStrict: "shaderPack:variantNonStrict",
      terrain: "shaderPack:variantTerrain",
      liquid: "shaderPack:variantLiquid",
      model: "shaderPack:variantModel",
      sky: "shaderPack:variantSky"
    };

    function dO(OO) {
      let {
        diagnostics: yO,
        more: EO = 0,
        t: kO
      } = OO;
      return (0, zO.jsxs)("ul", {
        className: "ShaderPackDiagnostics",
        children: [yO.map(((OO, yO) => {
          const EO = (0, LO.f)(OO),
            dO = function(OO, yO) {
              const EO = (0, LO.e)(null !== OO && void 0 !== OO ? OO : []);
              if (0 === EO.length) return null;
              return EO.map((OO => OO.map((OO => yO(nO[OO]))).join(", "))).join("; ")
            }(OO.variants, kO);
          return (0, zO.jsxs)("li", {
            children: [EO && (0, zO.jsx)("span", {
              className: "ShaderPackDiagnosticLocation",
              children: EO
            }), OO.message, dO && (0, zO.jsx)("span", {
              className: "ShaderPackDiagnosticVariants",
              children: kO("shaderPack:onlyIn", {
                variants: dO
              })
            })]
          }, yO)
        })), EO > 0 && (0, zO.jsx)("li", {
          children: kO("shaderPack:moreErrors", {
            count: String(EO)
          })
        })]
      })
    }

    function BO(OO) {
      let {
        className: yO,
        label: EO,
        diagnostics: LO,
        t: nO
      } = OO;
      return 0 === LO.length ? null : (0, zO.jsxs)(zO.Fragment, {
        children: [(0, zO.jsxs)("div", {
          className: yO,
          children: [(0, zO.jsx)(kO.c, {
            name: "triangle-exclamation"
          }), " ", nO(EO)]
        }), (0, zO.jsx)(dO, {
          diagnostics: LO,
          t: nO
        })]
      })
    }
  },
  9151: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => wO,
      e: () => bO
    });
    var kO = EO(58),
      LO = EO(1230),
      zO = EO.n(LO),
      nO = EO(7438),
      dO = EO(1772),
      BO = EO(1674),
      HO = EO(1358),
      QO = EO(9156),
      hO = EO(5700),
      VO = EO(7483),
      tO = EO(7491),
      gO = EO(1265);

    function wO(OO) {
      let {
        busy: yO,
        disabled: EO,
        onFiles: kO
      } = OO;
      const {
        t: LO
      } = (0, HO.B)(), {
        getRootProps: QO,
        getInputProps: hO,
        isDragActive: VO,
        open: wO
      } = (0, nO.b)({
        onDrop: kO,
        noClick: !0,
        noKeyboard: !0,
        useFsAccessApi: !1,
        disabled: EO
      });
      return (0, gO.jsxs)("div", {
        ...QO({
          className: zO()("ShaderPackDropZone", {
            ActiveDrag: VO,
            Disabled: EO
          })
        }),
        children: [(0, gO.jsx)("input", {
          ...hO({
            webkitdirectory: "true"
          })
        }), yO && (0, gO.jsx)(dO.d, {}), !yO && (0, gO.jsxs)(gO.Fragment, {
          children: [(0, gO.jsx)("div", {
            className: "ShaderPackDropZoneIcon",
            children: (0, gO.jsx)(BO.c, {
              name: "up-from-bracket"
            })
          }), (0, gO.jsx)("div", {
            className: "ShaderPackDropZoneInstructions",
            children: LO((0, tO.c)() ? "shaderPack:dropHere" : "shaderPack:chooseZipInstructions")
          }), (0, gO.jsx)(tO.b, {
            disabled: EO,
            openFolderPicker: wO,
            onFiles: kO
          })]
        })]
      })
    }

    function bO(OO) {
      const {
        t: yO
      } = (0, HO.B)(), [EO, LO] = (0, kO.useState)(!1), [zO, nO] = (0, kO.useState)(null), dO = (0, kO.useRef)(!1);
      return {
        loading: EO,
        error: zO,
        setError: nO,
        onFiles: async function(EO) {
          if (!dO.current) {
            dO.current = !0, LO(!0), nO(null);
            try {
              await OO(await (0, QO.c)(EO))
            } catch (kO) {
              kO instanceof hO.d ? nO((0, VO.i)(yO, kO.translationKey, kO.params)) : (console.error("Failed to load the shader pack", kO), nO(yO("shaderPack:unexpectedError")))
            } finally {
              dO.current = !1, LO(!1)
            }
          }
        }
      }
    }
  },
  43418: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => DO,
      g: () => UO
    });
    var kO = EO(58),
      LO = EO(1836),
      zO = EO(1829),
      nO = EO(21),
      dO = EO(2436),
      BO = EO(1962),
      HO = EO(104),
      QO = EO(92),
      hO = EO(38402),
      VO = EO(9098),
      tO = EO(1265);

    function gO() {
      const {
        gameState: OO
      } = (0, nO.r)(["gameState"]);
      return "landingPage" === OO || "studio" === OO ? "inPlace" : QO.featureFlags.isOwnTopLevelSite ? "newTab" : "leaveGame"
    }

    function wO() {
      const {
        pathname: OO,
        search: yO
      } = (0, LO.s)();
      return function() {
        let EO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : `${OO}${yO}`;
        (0, VO.H)(EO), (0, BO.i)()
      }
    }

    function bO(OO) {
      const yO = wO(),
        EO = (0, zO.useNavigatePreserveSearch)(),
        LO = (0, kO.useRef)(!1);
      return kO => {
        if ("newTab" !== OO) return "inPlace" === OO ? (yO(), void EO(kO)) : void(LO.current || (LO.current = !0, async function() {
          const OO = "shaderPackListing:leaveGameToBrowse";
          return dO.gameBridge.latest("connectedGame").replay ? (0, hO.c)(OO) : (0, hO.g)(OO)
        }().then((OO => {
          OO && (yO("/"), EO(kO))
        })).finally((() => {
          LO.current = !1
        }))));
        window.open(HO.currentUrl.mergeSearchParamsInto(kO), "_blank", "noopener")
      }
    }

    function DO(OO) {
      let {
        to: yO,
        className: EO,
        children: kO
      } = OO;
      const LO = gO(),
        nO = wO(),
        dO = bO(LO);
      return "leaveGame" === LO ? (0, tO.jsx)("a", {
        className: EO,
        role: "link",
        tabIndex: 0,
        "data-pad-focusable": !0,
        onClick: () => {
          dO(yO)
        },
        onKeyDown: OO => {
          "Enter" === OO.key && OO.target === OO.currentTarget && (OO.preventDefault(), dO(yO))
        },
        children: kO
      }) : (0, tO.jsx)(zO.LinkPreserveSearch, {
        to: yO,
        className: EO,
        target: "newTab" === LO ? "_blank" : void 0,
        onClick: () => {
          "inPlace" === LO && nO()
        },
        children: kO
      })
    }

    function UO() {
      return bO(gO())
    }
  },
  43428: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => hO
    });
    var kO = EO(1230),
      LO = EO.n(kO),
      zO = EO(1768),
      nO = EO(9098),
      dO = EO(7483),
      BO = EO(43418),
      HO = EO(43423),
      QO = EO(1265);

    function hO(OO) {
      let {
        pack: yO,
        keptAside: EO,
        removeDisabled: kO,
        pT: hO,
        paused: VO,
        t: tO,
        ...gO
      } = OO;
      const {
        name: wO,
        author: bO,
        description: DO
      } = yO.manifest;
      return (0, QO.jsxs)("div", {
        className: LO()("SettingBox ShaderPackSummary", {
          KeptAside: EO
        }),
        children: [(0, QO.jsxs)("div", {
          className: "ShaderPackSummaryHeader",
          children: [(0, QO.jsxs)("div", {
            children: [(0, QO.jsx)("div", {
              className: "ShaderPackName",
              children: wO
            }), bO && (0, QO.jsx)("div", {
              className: "ShaderPackAuthor",
              children: (0, dO.i)(tO, "shaderPack:byAuthor", {
                author: bO
              })
            }), DO && (0, QO.jsx)("div", {
              className: "ShaderPackDescription",
              children: DO
            }), yO.listing && (0, QO.jsx)("div", {
              className: "ShaderPackAuthor",
              children: (0, QO.jsx)(BO.d, {
                to: (0, nO._)(yO.listing.packId),
                className: "ShaderPackListingLink",
                children: tO("shaderPackListing:openPackPage")
              })
            })]
          }), (0, QO.jsx)(zO.R, {
            disabled: kO,
            onClick: hO,
            children: tO("shaderPack:removePack")
          })]
        }), !EO && !VO && (0, QO.jsx)(HO.b, {
          stored: yO,
          t: tO,
          ...gO
        })]
      })
    }
  },
  43423: (OO, yO, EO) => {
    EO.d(yO, {
      b: () => wO
    });
    EO(58);
    var kO = EO(1230),
      LO = EO.n(kO),
      zO = EO(5394),
      nO = EO(1674),
      dO = EO(5346),
      BO = EO(9186),
      HO = EO(9147),
      QO = EO(43413),
      hO = EO(1265);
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
      tO = {
        failed: "shaderPack:statusFailedPreset",
        failedRecheck: "shaderPack:statusFailedRecheckPreset",
        unchecked: "shaderPack:statusUncheckedPreset",
        noWebGpu: "shaderPack:statusOffNoWebGpu"
      };

    function gO(OO, yO, EO) {
      const kO = void 0 !== yO.preset ? tO[OO] : void 0;
      return void 0 !== kO ? kO : "failed" === OO && EO ? "shaderPack:notThisBrowser" : "failedRecheck" === OO && yO.listing ? "shaderPack:statusFailedRecheckListed" : VO[OO]
    }

    function wO(OO) {
      var yO, EO;
      let {
        stored: kO,
        checking: VO,
        webGpuUsable: tO,
        changePending: wO,
        compiler: bO,
        t: DO
      } = OO;
      const UO = (0, QO.e)(kO, VO, tO, wO, bO),
        RO = "failed" === UO || "failedRecheck" === UO,
        KO = RO || "wrongApiVersion" === UO || "noCompiler" === UO,
        cO = "ready" === UO || "readyAfterReload" === UO,
        FO = cO ? kO.validation.offInStrict : [],
        fO = RO ? (0, BO.e)(kO.validation) : null,
        GO = null !== (yO = null === fO || void 0 === fO ? void 0 : fO.warnings) && void 0 !== yO ? yO : cO && null !== (EO = kO.validation.warnings) && void 0 !== EO ? EO : [];
      return (0, hO.jsxs)(hO.Fragment, {
        children: [(0, hO.jsxs)("div", {
          className: LO()("ShaderPackStatus", {
            Ready: "ready" === UO,
            Failed: KO
          }),
          children: ["ready" === UO && (0, hO.jsx)(nO.c, {
            name: "circle-check"
          }), KO && (0, hO.jsx)(nO.c, {
            name: "triangle-exclamation"
          }), "harnessBuild" === UO ? (0, dO.g)() : DO(gO(UO, kO, !0 === (null === fO || void 0 === fO ? void 0 : fO.forWarnings)), {
            packVersion: String(kO.manifest.apiVersion),
            version: String(zO.e)
          })]
        }), fO && (0, hO.jsx)(HO.e, {
          diagnostics: fO.errors,
          more: kO.validation.moreErrors,
          t: DO
        }), (0, hO.jsx)(HO.i, {
          className: "ShaderPackStatus OffInStrict",
          label: "shaderPack:offInStrict",
          diagnostics: FO,
          t: DO
        }), (0, hO.jsx)(HO.i, {
          className: "ShaderPackStatus NotEveryBrowser",
          label: "shaderPack:notEveryBrowser",
          diagnostics: GO,
          t: DO
        })]
      })
    }
  },
  43413: (OO, yO, EO) => {
    EO.d(yO, {
      b: () => nO,
      c: () => QO,
      d: () => dO,
      e: () => BO
    });
    var kO = EO(5346),
      LO = EO(9195),
      zO = EO(9204);
    const nO = ["none", ...LO.SHADER_PACK_PRESETS, "custom"];

    function dO(OO) {
      return null === OO ? "none" : (0, LO.isShaderPackPreset)(OO.preset) ? OO.preset : "custom"
    }

    function BO(OO, yO, EO, LO, nO) {
      const dO = (0, zO.storedPackOutcome)(OO, nO);
      return "none" === dO.kind ? "noCompiler" === dO.reason ? yO ? "checking" : "noCompiler" : "presetOff" === dO.reason ? (0, zO.shaderPackNeedsCheck)(OO, nO) ? HO(yO, EO) : "failedRecheck" : "otherApiVersion" === dO.reason ? "wrongApiVersion" : "failed" : (0, kO.n)() ? "harnessBuild" : "blocked" === dO.kind ? (0, zO.shaderPackNeedsCheck)(OO, nO) ? HO(yO, EO) : "failedRecheck" : !1 === EO ? "offNoWebGpu" : LO ? "readyAfterReload" : "ready"
    }

    function HO(OO, yO) {
      return OO ? "checking" : !1 === yO ? "noWebGpu" : "unchecked"
    }

    function QO(OO, yO, EO, kO) {
      return EO || hO(OO, kO) || hO(yO, kO)
    }

    function hO(OO, yO) {
      const EO = (0, zO.storedPackOutcome)(OO, yO);
      return "none" !== EO.kind || "noCompiler" === EO.reason || "presetOff" === EO.reason && null !== OO && null !== yO && (0, zO.shaderPackNeedsCheck)(OO, yO)
    }
  },
  9098: (OO, yO, EO) => {
    EO.d(yO, {
      $: () => dO,
      D: () => gO,
      F: () => DO,
      G: () => JO,
      H: () => QO,
      J: () => mO,
      K: () => wO,
      N: () => qO,
      R: () => TO,
      V: () => nO,
      Y: () => uO,
      _: () => BO,
      d: () => UO,
      db: () => iO,
      fb: () => lO,
      g: () => ZO,
      i: () => bO,
      jb: () => RO,
      l: () => VO,
      n: () => hO,
      nb: () => pO,
      r: () => jO,
      s: () => tO,
      v: () => sO,
      z: () => xO
    });
    var kO = EO(9106),
      LO = EO(685),
      zO = EO(6539);
    const nO = "/shader-packs",
      dO = `${nO}/publish`;

    function BO(OO) {
      return `${nO}/${encodeURIComponent(OO)}`
    }
    let HO = null;

    function QO(OO) {
      HO = OO
    }

    function hO() {
      return HO
    }

    function VO() {
      HO = null
    }

    function tO(OO) {
      return OO.playerHasRank("developer") || OO.playerHasRank("admin")
    }
    const gO = ["terrain", "water", "models", "sky", "sunShadows", "strict"],
      wO = {
        terrain: "shaderPackListing:filterTerrain",
        water: "shaderPackListing:filterWater",
        models: "shaderPackListing:filterModels",
        sky: "shaderPackListing:filterSky",
        sunShadows: "shaderPackListing:filterShadows",
        strict: "shaderPackListing:filterAllGames"
      };

    function bO(OO, yO) {
      return OO.withFeatures.includes(yO) ? "with" : OO.withoutFeatures.includes(yO) ? "without" : null
    }

    function DO(OO) {
      return null === OO ? "with" : "with" === OO ? "without" : null
    }

    function UO(OO) {
      return "with" === OO ? "only" : null === OO ? "include" : void 0
    }

    function RO(OO, yO) {
      const EO = bO(OO, yO),
        kO = OO => OO.filter((OO => OO !== yO));
      return {
        withFeatures: null === EO ? [...OO.withFeatures, yO] : kO(OO.withFeatures),
        withoutFeatures: "with" === EO ? [...OO.withoutFeatures, yO] : kO(OO.withoutFeatures)
      }
    }
    const KO = "section",
      cO = "sort",
      FO = "filters",
      fO = "q",
      GO = "banned",
      ZO = "popular",
      vO = "strict";

    function JO(OO) {
      var yO, EO, LO;
      const nO = OO.get(KO),
        dO = (null !== (yO = OO.get(FO)) && void 0 !== yO ? yO : vO).split(","),
        BO = OO.get(GO);
      return {
        section: "favourites" === nO || "mine" === nO ? nO : "explore",
        sort: null !== (EO = kO.E.find((yO => yO === OO.get(cO)))) && void 0 !== EO ? EO : ZO,
        withFeatures: gO.filter((OO => dO.includes(OO) && !dO.includes(`-${OO}`))),
        withoutFeatures: gO.filter((OO => dO.includes(`-${OO}`))),
        searchQuery: (null === (LO = OO.get(fO)) || void 0 === LO ? void 0 : LO.slice(0, kO.O)) || null,
        pageNumber: (0, zO.g)(OO.get(zO.e)),
        banned: "only" === BO ? "with" : "include" === BO ? null : "without"
      }
    }

    function pO(OO, yO) {
      var EO;
      const kO = oO(yO);
      (0, zO.h)(OO, KO, "explore" === yO.section ? null : yO.section), (0, zO.h)(OO, cO, yO.sort === ZO ? null : yO.sort), (0, zO.h)(OO, FO, kO === vO ? null : kO), (0, zO.h)(OO, fO, yO.searchQuery), (0, zO.h)(OO, GO, null !== (EO = UO(yO.banned)) && void 0 !== EO ? EO : null), (0, zO.k)(OO, yO.pageNumber)
    }

    function mO(OO) {
      const yO = new URLSearchParams;
      return pO(yO, {
        section: "explore",
        sort: ZO,
        withFeatures: "strict" === OO ? [OO] : [OO, "strict"],
        withoutFeatures: [],
        searchQuery: null,
        pageNumber: 1,
        banned: "without"
      }), `${nO}?${yO.toString()}`
    }

    function jO(OO) {
      return oO(OO) === vO
    }

    function sO(OO) {
      return null !== OO.searchQuery || "with" === OO.banned || oO(OO) !== vO
    }

    function oO(OO) {
      return gO.flatMap((yO => {
        const EO = bO(OO, yO);
        return "with" === EO ? [yO] : "without" === EO ? [`-${yO}`] : []
      })).join(",")
    }
    const iO = {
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

    function TO(OO) {
      return Math.round(100 * Math.max(0, 1 - 1 / OO))
    }

    function uO(OO, yO, EO, LO) {
      const zO = [];
      OO.isBanned && zO.push({
        tone: "warning",
        text: LO("shaderPackListing:ownerBanned"),
        detail: null
      });
      const {
        pending: nO
      } = OO;
      if (null === OO.brokenError || nO && !nO.error || zO.push({
          tone: "warning",
          text: LO("shaderPackListing:ownerBroken"),
          detail: OO.brokenError
        }), null !== nO && void 0 !== nO && nO.error) zO.push({
        tone: "warning",
        text: LO(yO ? "shaderPackListing:ownerUpdateFailed" : "shaderPackListing:ownerFirstFailed"),
        detail: (0, kO.o)(nO.error) ? null : nO.error
      });
      else if (nO) {
        const OO = null === nO.renderNotBefore ? 0 : nO.renderNotBefore - EO,
          kO = String(Math.ceil(OO / 6e4)),
          dO = LO(yO ? OO > 0 ? "shaderPackListing:ownerUpdateWaiting" : "shaderPackListing:ownerUpdateSoon" : OO > 0 ? "shaderPackListing:ownerFirstWaiting" : "shaderPackListing:ownerFirstSoon", {
            minutes: kO
          });
        zO.push({
          tone: "info",
          text: dO,
          detail: null
        })
      }
      return OO.listed || zO.push({
        tone: "info",
        text: LO("shaderPackListing:ownerUnlisted"),
        detail: null
      }), zO
    }

    function qO(OO) {
      return Math.max(1, Math.round(OO / 1024))
    }

    function xO(OO, yO, EO) {
      return OO instanceof LO.b && OO.errorMessageForUser ? OO.errorMessageForUser : yO(EO)
    }
  },
  9186: (OO, yO, EO) => {
    EO.d(yO, {
      e: () => QO,
      f: () => tO,
      j: () => hO
    });
    var kO = EO(5354),
      LO = EO(9195),
      zO = EO(9204),
      nO = EO(5425),
      dO = EO(725);
    const BO = 100,
      HO = ["Not implemented as constant expression", "invalid `switch` case selector value"];

    function QO(OO) {
      var yO;
      const EO = null !== (yO = OO.warnings) && void 0 !== yO ? yO : [],
        kO = OO.errors.length > 0 && 0 === OO.moreErrors && OO.errors.every((OO => null !== OO.file && HO.some((yO => OO.message.includes(yO))) && EO.some((yO => yO.file === OO.file && yO.line === OO.line))));
      return kO ? {
        forWarnings: kO,
        errors: EO,
        warnings: []
      } : {
        forWarnings: kO,
        errors: OO.errors,
        warnings: EO
      }
    }

    function hO(OO, yO, EO) {
      let kO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, dO.q)();
      return VO(OO, OO.Cx(yO, (0, nO.shaderPackTextures)()), EO, kO)
    }
    async function VO(OO, yO, EO, LO) {
      if (yO.errors.length > 0) return gO(OO, yO.errors, yO);
      const zO = await
      function(OO) {
        return (0, dO.d)(OO, "validate the shader pack")
      }(LO);
      if (!zO) return null;
      if (void 0 !== EO && (0, kO.o)(EO)) return gO(OO, [], yO);
      const nO = await async function(OO) {
        try {
          return await OO.requestDevice()
        } catch (yO) {
          return console.error("Couldn't get a WebGPU device to validate the shader pack.", yO), null
        }
      }(zO);
      if (!nO) return null;
      let BO = !1;
      nO.lost.then((() => {
        BO = !0
      }));
      try {
        const EO = await Promise.all(yO.validationModules.map((yO => async function(OO, yO, EO) {
          yO.pushErrorScope("validation");
          const kO = yO.createShaderModule({
              code: EO.code
            }),
            LO = yO.popErrorScope(),
            {
              messages: zO
            } = await kO.getCompilationInfo(),
            nO = zO.filter((OO => "error" === OO.type)).map((yO => OO.mapValidationMessage(EO, yO))),
            dO = await LO;
          dO && 0 === nO.length && nO.push({
            file: null,
            line: 0,
            message: dO.message,
            variants: [EO.key]
          });
          return nO
        }(OO, nO, yO))));
        return BO ? null : gO(OO, OO.kN(EO.flat()), yO)
      } catch (HO) {
        return console.error("Couldn't validate the shader pack on WebGPU.", HO), null
      } finally {
        nO.destroy()
      }
    }
    async function tO(OO, yO) {
      var EO, kO;
      let BO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => yO.Cx((0, zO.storedShaderPackFiles)(OO), (0, nO.shaderPackTextures)());
      if (!(0, zO.shaderPackNeedsCheck)(OO, yO) || (0, zO.isOtherApiVersion)(OO) || null !== (EO = OO.validation) && void 0 !== EO && EO.failedInGame) return OO;
      const HO = await VO(yO, BO(), (0, LO.shippedPresetOf)(OO), (0, dO.q)());
      if (!HO) return OO;
      const QO = !1 === (null === (kO = OO.validation) || void 0 === kO ? void 0 : kO.ok) && !OO.validation.fromRecheck,
        hO = {
          ...OO,
          validation: QO ? HO : {
            ...HO,
            fromRecheck: !0
          }
        };
      return await (0, zO.replaceShaderPack)(OO, hO, yO) || console.warn("Didn't save the shader pack's validation result: the stored pack changed or couldn't be written"), hO
    }

    function gO(OO, yO, EO) {
      return {
        headerVersion: (0, zO.pageShaderPackValidationVersion)(OO),
        ok: 0 === yO.length,
        errors: yO.slice(0, BO),
        moreErrors: Math.max(0, yO.length - BO),
        offInStrict: EO.offInStrict,
        warnings: EO.warnings
      }
    }
  },
  9106: (OO, yO, EO) => {
    EO.d(yO, {
      D: () => FO,
      E: () => zO,
      G: () => dO,
      I: () => nO,
      L: () => kO,
      N: () => VO,
      O: () => QO,
      R: () => cO,
      S: () => hO,
      W: () => HO,
      c: () => wO,
      f: () => DO,
      g: () => bO,
      k: () => tO,
      o: () => KO,
      s: () => gO,
      v: () => fO,
      w: () => BO,
      z: () => LO
    });
    const kO = ["forest", "desert", "water", "night", "cave"];
    const LO = {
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
      zO = ["popular", "updated", "newest"],
      nO = 3,
      dO = 32,
      BO = 300;

    function HO(OO, yO) {
      return OO.slice(0, yO).replace(/[\uD800-\uDBFF]$/, "")
    }
    const QO = 64,
      hO = 512,
      VO = 18e5;

    function tO(OO) {
      const yO = OO,
        EO = null === yO || void 0 === yO ? void 0 : yO.files;
      return "number" === typeof(null === yO || void 0 === yO ? void 0 : yO.apiVersion) && "string" === typeof yO.name && (null === yO.author || "string" === typeof yO.author) && (void 0 === yO.keepCircleShadows || "boolean" === typeof yO.keepCircleShadows) && "object" === typeof EO && null !== EO && Object.values(EO).every((OO => "string" === typeof OO))
    }

    function gO(OO, yO) {
      return {
        apiVersion: yO.apiVersion,
        name: OO.name,
        author: OO.ownerName,
        description: OO.description || null,
        keepCircleShadows: !0 === yO.keepCircleShadows
      }
    }
    const wO = "Bloxdhub",
      bO = "https://bloxdhub.com/shaders";

    function DO(OO) {
      return `https://bloxdhub.com/workshop/${encodeURIComponent(OO)}`
    }
    const UO = "Screenshot generation failed.",
      RO = "Its screenshots couldn't be generated:";

    function KO(OO) {
      var yO;
      return OO === UO || null !== (yO = null === OO || void 0 === OO ? void 0 : OO.startsWith(RO)) && void 0 !== yO && yO
    }

    function cO(OO, yO) {
      return `shaderPacks/${OO}/${yO}.json`
    }

    function FO(OO, yO, EO, kO) {
      return null === yO.renderId ? fO(OO, yO.baselineVersion, EO, kO) : `${OO}/${function(OO,yO,EO,kO){return`shaderPacks/${OO}/${yO}/${EO}-${kO}.webp`}(yO.packId,yO.renderId,EO,kO)}`
    }

    function fO(OO, yO, EO, kO) {
      return `${OO}/${function(OO,yO,EO){return`shaderPacks/baseline/${OO}/${yO}-${EO}.webp`}(yO,EO,kO)}`
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);