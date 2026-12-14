export const id = 171;
export const ids = [171];
export const modules = {
  43707: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => yY
    });
    var lY = bY(9465),
      HY = bY(4846),
      vY = bY(7667),
      qY = bY(43715),
      BY = bY(1418);
    const VY = {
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

    function yY(YY) {
      let {
        value: QY,
        onChange: bY,
        busy: yY,
        presetsDisabled: pY,
        onlyNone: ZY,
        ownPackName: fY,
        t: CY
      } = YY;
      const oY = qY.e.map((YY => {
        const QY = VY[YY];
        return {
          value: YY,
          label: (0, BY.jsxs)(BY.Fragment, {
            children: [(0, BY.jsx)("span", {
              className: "ShaderPackChoiceTitle",
              children: CY(QY.title)
            }), (0, BY.jsx)("span", {
              className: "ShaderPackChoiceSubtitle",
              children: "custom" === YY && null !== fY ? (0, vY.h)(CY, "shaderPack:customSubtitlePack", {
                name: fY
              }) : CY(QY.subtitle)
            })]
          }),
          disabled: yY || ZY && "none" !== YY || (0, lY.isShaderPackPreset)(YY) && pY
        }
      }));
      return (0, BY.jsx)(HY.e, {
        className: "ShaderPackChoices",
        options: oY,
        value: QY,
        onChange: bY,
        ariaLabel: CY("settingsMenu:shaderPack")
      })
    }
  },
  9422: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => BY,
      g: () => VY
    });
    var lY = bY(1813),
      HY = bY(7667),
      vY = bY(1418);
    const qY = {
      strict: "shaderPack:variantStrict",
      nonStrict: "shaderPack:variantNonStrict",
      terrain: "shaderPack:variantTerrain",
      liquid: "shaderPack:variantLiquid",
      model: "shaderPack:variantModel",
      sky: "shaderPack:variantSky"
    };

    function BY(YY) {
      let {
        diagnostics: QY,
        more: bY = 0,
        t: lY
      } = YY;
      return (0, vY.jsxs)("ul", {
        className: "ShaderPackDiagnostics",
        children: [QY.map(((YY, QY) => {
          const bY = (0, HY.e)(YY),
            BY = function(YY, QY) {
              const bY = (0, HY.d)(null !== YY && void 0 !== YY ? YY : []);
              if (0 === bY.length) return null;
              return bY.map((YY => YY.map((YY => QY(qY[YY]))).join(", "))).join("; ")
            }(YY.variants, lY);
          return (0, vY.jsxs)("li", {
            children: [bY && (0, vY.jsx)("span", {
              className: "ShaderPackDiagnosticLocation",
              children: bY
            }), YY.message, BY && (0, vY.jsx)("span", {
              className: "ShaderPackDiagnosticVariants",
              children: lY("shaderPack:onlyIn", {
                variants: BY
              })
            })]
          }, QY)
        })), bY > 0 && (0, vY.jsx)("li", {
          children: lY("shaderPack:moreErrors", {
            count: String(bY)
          })
        })]
      })
    }

    function VY(YY) {
      let {
        className: QY,
        label: bY,
        diagnostics: HY,
        t: qY
      } = YY;
      return 0 === HY.length ? null : (0, vY.jsxs)(vY.Fragment, {
        children: [(0, vY.jsxs)("div", {
          className: QY,
          children: [(0, vY.jsx)(lY.e, {
            name: "triangle-exclamation"
          }), " ", qY(bY)]
        }), (0, vY.jsx)(BY, {
          diagnostics: HY,
          t: qY
        })]
      })
    }
  },
  9424: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => FY,
      f: () => xY
    });
    var lY = bY(64),
      HY = bY(1391),
      vY = bY.n(HY),
      qY = bY(7630),
      BY = bY(1914),
      VY = bY(1813),
      yY = bY(1517),
      pY = bY(9426),
      ZY = bY(5811),
      fY = bY(7667),
      CY = bY(7670),
      oY = bY(1418);

    function FY(YY) {
      let {
        busy: QY,
        disabled: bY,
        onFiles: lY
      } = YY;
      const {
        t: HY
      } = (0, yY.B)(), {
        getRootProps: pY,
        getInputProps: ZY,
        isDragActive: fY,
        open: FY
      } = (0, qY.e)({
        onDrop: lY,
        noClick: !0,
        noKeyboard: !0,
        useFsAccessApi: !1,
        disabled: bY
      });
      return (0, oY.jsxs)("div", {
        ...pY({
          className: vY()("ShaderPackDropZone", {
            ActiveDrag: fY,
            Disabled: bY
          })
        }),
        children: [(0, oY.jsx)("input", {
          ...ZY({
            webkitdirectory: "true"
          })
        }), QY && (0, oY.jsx)(BY.d, {}), !QY && (0, oY.jsxs)(oY.Fragment, {
          children: [(0, oY.jsx)("div", {
            className: "ShaderPackDropZoneIcon",
            children: (0, oY.jsx)(VY.e, {
              name: "up-from-bracket"
            })
          }), (0, oY.jsx)("div", {
            className: "ShaderPackDropZoneInstructions",
            children: HY((0, CY.f)() ? "shaderPack:dropHere" : "shaderPack:chooseZipInstructions")
          }), (0, oY.jsx)(CY.d, {
            disabled: bY,
            openFolderPicker: FY,
            onFiles: lY
          })]
        })]
      })
    }

    function xY(YY) {
      const {
        t: QY
      } = (0, yY.B)(), [bY, HY] = (0, lY.useState)(!1), [vY, qY] = (0, lY.useState)(null), BY = (0, lY.useRef)(!1);
      return {
        loading: bY,
        error: vY,
        setError: qY,
        onFiles: async function(bY) {
          if (!BY.current) {
            BY.current = !0, HY(!0), qY(null);
            try {
              await YY(await (0, pY.d)(bY))
            } catch (lY) {
              lY instanceof ZY.e ? qY((0, fY.h)(QY, lY.translationKey, lY.params)) : (console.error("Failed to load the shader pack", lY), qY(QY("shaderPack:unexpectedError")))
            } finally {
              BY.current = !1, HY(!1)
            }
          }
        }
      }
    }
  },
  43721: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => KY,
      h: () => eY
    });
    var lY = bY(64),
      HY = bY(1976),
      vY = bY(1968),
      qY = bY(16),
      BY = bY(2547),
      VY = bY(2092),
      yY = bY(118),
      pY = bY(105),
      ZY = bY(38699),
      fY = bY(9379),
      CY = bY(1418);

    function oY() {
      const {
        gameState: YY
      } = (0, qY.o)(["gameState"]);
      return "landingPage" === YY || "studio" === YY ? "inPlace" : pY.featureFlags.isOwnTopLevelSite ? "newTab" : "leaveGame"
    }

    function FY() {
      const {
        pathname: YY,
        search: QY
      } = (0, HY.r)();
      return function() {
        let bY = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : `${YY}${QY}`;
        (0, fY.G)(bY), (0, VY.l)()
      }
    }

    function xY(YY) {
      const QY = FY(),
        bY = (0, vY.useNavigatePreserveSearch)(),
        HY = (0, lY.useRef)(!1);
      return lY => {
        if ("newTab" !== YY) return "inPlace" === YY ? (QY(), void bY(lY)) : void(HY.current || (HY.current = !0, async function() {
          const YY = "shaderPackListing:leaveGameToBrowse";
          return BY.gameBridge.latest("connectedGame").replay ? (0, ZY.e)(YY) : (0, ZY.i)(YY)
        }().then((YY => {
          YY && (QY("/"), bY(lY))
        })).finally((() => {
          HY.current = !1
        }))));
        window.open(yY.currentUrl.mergeSearchParamsInto(lY), "_blank", "noopener")
      }
    }

    function KY(YY) {
      let {
        to: QY,
        className: bY,
        children: lY
      } = YY;
      const HY = oY(),
        qY = FY(),
        BY = xY(HY);
      return "leaveGame" === HY ? (0, CY.jsx)("a", {
        className: bY,
        role: "link",
        tabIndex: 0,
        "data-pad-focusable": !0,
        onClick: () => {
          BY(QY)
        },
        onKeyDown: YY => {
          "Enter" === YY.key && YY.target === YY.currentTarget && (YY.preventDefault(), BY(QY))
        },
        children: lY
      }) : (0, CY.jsx)(vY.LinkPreserveSearch, {
        to: QY,
        className: bY,
        target: "newTab" === HY ? "_blank" : void 0,
        onClick: () => {
          "inPlace" === HY && qY()
        },
        children: lY
      })
    }

    function eY() {
      return xY(oY())
    }
  },
  43732: (YY, QY, bY) => {
    bY.d(QY, {
      b: () => ZY
    });
    var lY = bY(1391),
      HY = bY.n(lY),
      vY = bY(1900),
      qY = bY(9379),
      BY = bY(7667),
      VY = bY(43721),
      yY = bY(43724),
      pY = bY(1418);

    function ZY(YY) {
      let {
        pack: QY,
        keptAside: bY,
        removeDisabled: lY,
        fN: ZY,
        paused: fY,
        t: CY,
        ...oY
      } = YY;
      const {
        name: FY,
        author: xY,
        description: KY
      } = QY.manifest;
      return (0, pY.jsxs)("div", {
        className: HY()("SettingBox ShaderPackSummary", {
          KeptAside: bY
        }),
        children: [(0, pY.jsxs)("div", {
          className: "ShaderPackSummaryHeader",
          children: [(0, pY.jsxs)("div", {
            children: [(0, pY.jsx)("div", {
              className: "ShaderPackName",
              children: FY
            }), xY && (0, pY.jsx)("div", {
              className: "ShaderPackAuthor",
              children: (0, BY.h)(CY, "shaderPack:byAuthor", {
                author: xY
              })
            }), KY && (0, pY.jsx)("div", {
              className: "ShaderPackDescription",
              children: KY
            }), QY.listing && (0, pY.jsx)("div", {
              className: "ShaderPackAuthor",
              children: (0, pY.jsx)(VY.e, {
                to: (0, qY.S)(QY.listing.packId),
                className: "ShaderPackListingLink",
                children: CY("shaderPackListing:openPackPage")
              })
            })]
          }), (0, pY.jsx)(vY.U, {
            disabled: lY,
            onClick: ZY,
            children: CY("shaderPack:removePack")
          })]
        }), !bY && !fY && (0, pY.jsx)(yY.e, {
          stored: QY,
          t: CY,
          ...oY
        })]
      })
    }
  },
  43724: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => FY
    });
    bY(64);
    var lY = bY(1391),
      HY = bY.n(lY),
      vY = bY(5517),
      qY = bY(1813),
      BY = bY(5479),
      VY = bY(9456),
      yY = bY(9422),
      pY = bY(43715),
      ZY = bY(1418);
    const fY = {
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
      CY = {
        failed: "shaderPack:statusFailedPreset",
        failedRecheck: "shaderPack:statusFailedRecheckPreset",
        unchecked: "shaderPack:statusUncheckedPreset",
        noWebGpu: "shaderPack:statusOffNoWebGpu"
      };

    function oY(YY, QY, bY) {
      const lY = void 0 !== QY.preset ? CY[YY] : void 0;
      return void 0 !== lY ? lY : "failed" === YY && bY ? "shaderPack:notThisBrowser" : "failedRecheck" === YY && QY.listing ? "shaderPack:statusFailedRecheckListed" : fY[YY]
    }

    function FY(YY) {
      var QY, bY;
      let {
        stored: lY,
        checking: fY,
        webGpuUsable: CY,
        changePending: FY,
        compiler: xY,
        t: KY
      } = YY;
      const eY = (0, pY.k)(lY, fY, CY, FY, xY),
        DY = "failed" === eY || "failedRecheck" === eY,
        GY = DY || "wrongApiVersion" === eY || "noCompiler" === eY,
        AY = "ready" === eY || "readyAfterReload" === eY,
        LY = AY ? lY.validation.offInStrict : [],
        mY = DY ? (0, VY.d)(lY.validation) : null,
        PY = null !== (QY = null === mY || void 0 === mY ? void 0 : mY.warnings) && void 0 !== QY ? QY : AY && null !== (bY = lY.validation.warnings) && void 0 !== bY ? bY : [];
      return (0, ZY.jsxs)(ZY.Fragment, {
        children: [(0, ZY.jsxs)("div", {
          className: HY()("ShaderPackStatus", {
            Ready: "ready" === eY,
            Failed: GY
          }),
          children: ["ready" === eY && (0, ZY.jsx)(qY.e, {
            name: "circle-check"
          }), GY && (0, ZY.jsx)(qY.e, {
            name: "triangle-exclamation"
          }), "harnessBuild" === eY ? (0, BY.f)() : KY(oY(eY, lY, !0 === (null === mY || void 0 === mY ? void 0 : mY.forWarnings)), {
            packVersion: String(lY.manifest.apiVersion),
            version: String(vY.e)
          })]
        }), mY && (0, ZY.jsx)(yY.e, {
          diagnostics: mY.errors,
          more: lY.validation.moreErrors,
          t: KY
        }), (0, ZY.jsx)(yY.g, {
          className: "ShaderPackStatus OffInStrict",
          label: "shaderPack:offInStrict",
          diagnostics: LY,
          t: KY
        }), (0, ZY.jsx)(yY.g, {
          className: "ShaderPackStatus NotEveryBrowser",
          label: "shaderPack:notEveryBrowser",
          diagnostics: PY,
          t: KY
        })]
      })
    }
  },
  43715: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => qY,
      g: () => pY,
      j: () => BY,
      k: () => VY
    });
    var lY = bY(5479),
      HY = bY(9465),
      vY = bY(9471);
    const qY = ["none", ...HY.SHADER_PACK_PRESETS, "custom"];

    function BY(YY) {
      return null === YY ? "none" : (0, HY.isShaderPackPreset)(YY.preset) ? YY.preset : "custom"
    }

    function VY(YY, QY, bY, HY, qY) {
      const BY = (0, vY.storedPackOutcome)(YY, qY);
      return "none" === BY.kind ? "noCompiler" === BY.reason ? QY ? "checking" : "noCompiler" : "presetOff" === BY.reason ? (0, vY.shaderPackNeedsCheck)(YY, qY) ? yY(QY, bY) : "failedRecheck" : "otherApiVersion" === BY.reason ? "wrongApiVersion" : "failed" : (0, lY.m)() ? "harnessBuild" : "blocked" === BY.kind ? (0, vY.shaderPackNeedsCheck)(YY, qY) ? yY(QY, bY) : "failedRecheck" : !1 === bY ? "offNoWebGpu" : HY ? "readyAfterReload" : "ready"
    }

    function yY(YY, QY) {
      return YY ? "checking" : !1 === QY ? "noWebGpu" : "unchecked"
    }

    function pY(YY, QY, bY, lY) {
      return bY || ZY(YY, lY) || ZY(QY, lY)
    }

    function ZY(YY, QY) {
      const bY = (0, vY.storedPackOutcome)(YY, QY);
      return "none" !== bY.kind || "noCompiler" === bY.reason || "presetOff" === bY.reason && null !== YY && null !== QY && (0, vY.shaderPackNeedsCheck)(YY, QY)
    }
  },
  9379: (YY, QY, bY) => {
    bY.d(QY, {
      A: () => KY,
      E: () => cY,
      G: () => pY,
      I: () => wY,
      J: () => FY,
      M: () => tY,
      N: () => OY,
      O: () => qY,
      P: () => WY,
      S: () => VY,
      U: () => BY,
      W: () => iY,
      Z: () => uY,
      b: () => eY,
      bb: () => DY,
      d: () => rY,
      db: () => hY,
      f: () => xY,
      h: () => fY,
      l: () => ZY,
      n: () => dY,
      r: () => CY,
      s: () => gY,
      v: () => EY,
      z: () => oY
    });
    var lY = bY(9387),
      HY = bY(720),
      vY = bY(6724);
    const qY = "/shader-packs",
      BY = `${qY}/publish`;

    function VY(YY) {
      return `${qY}/${encodeURIComponent(YY)}`
    }
    let yY = null;

    function pY(YY) {
      yY = YY
    }

    function ZY() {
      return yY
    }

    function fY() {
      yY = null
    }

    function CY(YY) {
      return YY.playerHasRank("developer") || YY.playerHasRank("admin")
    }
    const oY = ["terrain", "water", "models", "sky", "sunShadows", "strict"],
      FY = {
        terrain: "shaderPackListing:filterTerrain",
        water: "shaderPackListing:filterWater",
        models: "shaderPackListing:filterModels",
        sky: "shaderPackListing:filterSky",
        sunShadows: "shaderPackListing:filterShadows",
        strict: "shaderPackListing:filterAllGames"
      };

    function xY(YY, QY) {
      return YY.withFeatures.includes(QY) ? "with" : YY.withoutFeatures.includes(QY) ? "without" : null
    }

    function KY(YY) {
      return null === YY ? "with" : "with" === YY ? "without" : null
    }

    function eY(YY) {
      return "with" === YY ? "only" : null === YY ? "include" : void 0
    }

    function DY(YY, QY) {
      const bY = xY(YY, QY),
        lY = YY => YY.filter((YY => YY !== QY));
      return {
        withFeatures: null === bY ? [...YY.withFeatures, QY] : lY(YY.withFeatures),
        withoutFeatures: "with" === bY ? [...YY.withoutFeatures, QY] : lY(YY.withoutFeatures)
      }
    }
    const GY = "section",
      AY = "sort",
      LY = "filters",
      mY = "q",
      PY = "banned",
      rY = "popular",
      jY = "strict";

    function cY(YY) {
      var QY, bY, HY;
      const qY = YY.get(GY),
        BY = (null !== (QY = YY.get(LY)) && void 0 !== QY ? QY : jY).split(","),
        VY = YY.get(PY);
      return {
        section: "favourites" === qY || "mine" === qY ? qY : "explore",
        sort: null !== (bY = lY.E.find((QY => QY === YY.get(AY)))) && void 0 !== bY ? bY : rY,
        withFeatures: oY.filter((YY => BY.includes(YY) && !BY.includes(`-${YY}`))),
        withoutFeatures: oY.filter((YY => BY.includes(`-${YY}`))),
        searchQuery: (null === (HY = YY.get(mY)) || void 0 === HY ? void 0 : HY.slice(0, lY.P)) || null,
        pageNumber: (0, vY.e)(YY.get(vY.d)),
        banned: "only" === VY ? "with" : "include" === VY ? null : "without"
      }
    }

    function hY(YY, QY) {
      var bY;
      const lY = zY(QY);
      (0, vY.i)(YY, GY, "explore" === QY.section ? null : QY.section), (0, vY.i)(YY, AY, QY.sort === rY ? null : QY.sort), (0, vY.i)(YY, LY, lY === jY ? null : lY), (0, vY.i)(YY, mY, QY.searchQuery), (0, vY.i)(YY, PY, null !== (bY = eY(QY.banned)) && void 0 !== bY ? bY : null), (0, vY.l)(YY, QY.pageNumber)
    }

    function wY(YY) {
      const QY = new URLSearchParams;
      return hY(QY, {
        section: "explore",
        sort: rY,
        withFeatures: "strict" === YY ? [YY] : [YY, "strict"],
        withoutFeatures: [],
        searchQuery: null,
        pageNumber: 1,
        banned: "without"
      }), `${qY}?${QY.toString()}`
    }

    function dY(YY) {
      return zY(YY) === jY
    }

    function gY(YY) {
      return null !== YY.searchQuery || "with" === YY.banned || zY(YY) !== jY
    }

    function zY(YY) {
      return oY.flatMap((QY => {
        const bY = xY(YY, QY);
        return "with" === bY ? [QY] : "without" === bY ? [`-${QY}`] : []
      })).join(",")
    }
    const iY = {
        popular: "shaderPackListing:sortPopular",
        updated: "shaderPackListing:sortUpdated",
        newest: "shaderPackListing:sortNewest"
      },
      uY = {
        forest: "shaderPackListing:viewForest",
        desert: "shaderPackListing:viewDesert",
        water: "shaderPackListing:viewWater",
        night: "shaderPackListing:viewNight",
        cave: "shaderPackListing:viewCave"
      };

    function OY(YY) {
      return Math.round(100 * Math.max(0, 1 - 1 / YY))
    }

    function WY(YY, QY, bY, HY) {
      const vY = [];
      YY.isBanned && vY.push({
        tone: "warning",
        text: HY("shaderPackListing:ownerBanned"),
        detail: null
      });
      const {
        pending: qY
      } = YY;
      if (null === YY.brokenError || qY && !qY.error || vY.push({
          tone: "warning",
          text: HY("shaderPackListing:ownerBroken"),
          detail: YY.brokenError
        }), null !== qY && void 0 !== qY && qY.error) vY.push({
        tone: "warning",
        text: HY(QY ? "shaderPackListing:ownerUpdateFailed" : "shaderPackListing:ownerFirstFailed"),
        detail: (0, lY.j)(qY.error) ? null : qY.error
      });
      else if (qY) {
        const YY = null === qY.renderNotBefore ? 0 : qY.renderNotBefore - bY,
          lY = String(Math.ceil(YY / 6e4)),
          BY = HY(QY ? YY > 0 ? "shaderPackListing:ownerUpdateWaiting" : "shaderPackListing:ownerUpdateSoon" : YY > 0 ? "shaderPackListing:ownerFirstWaiting" : "shaderPackListing:ownerFirstSoon", {
            minutes: lY
          });
        vY.push({
          tone: "info",
          text: BY,
          detail: null
        })
      }
      return YY.listed || vY.push({
        tone: "info",
        text: HY("shaderPackListing:ownerUnlisted"),
        detail: null
      }), vY
    }

    function tY(YY) {
      return Math.max(1, Math.round(YY / 1024))
    }

    function EY(YY, QY, bY) {
      return YY instanceof HY.d && YY.errorMessageForUser ? YY.errorMessageForUser : QY(bY)
    }
  },
  9456: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => pY,
      f: () => CY,
      j: () => ZY
    });
    var lY = bY(5481),
      HY = bY(9465),
      vY = bY(9471),
      qY = bY(5552),
      BY = bY(789);
    const VY = 100,
      yY = ["Not implemented as constant expression", "invalid `switch` case selector value"];

    function pY(YY) {
      var QY;
      const bY = null !== (QY = YY.warnings) && void 0 !== QY ? QY : [],
        lY = YY.errors.length > 0 && 0 === YY.moreErrors && YY.errors.every((YY => null !== YY.file && yY.some((QY => YY.message.includes(QY))) && bY.some((QY => QY.file === YY.file && QY.line === YY.line))));
      return lY ? {
        forWarnings: lY,
        errors: bY,
        warnings: []
      } : {
        forWarnings: lY,
        errors: YY.errors,
        warnings: bY
      }
    }

    function ZY(YY, QY, bY) {
      let lY = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, BY.w)();
      return fY(YY, YY.rM(QY, (0, qY.shaderPackTextures)()), bY, lY)
    }
    async function fY(YY, QY, bY, HY) {
      if (QY.errors.length > 0) return oY(YY, QY.errors, QY);
      const vY = await
      function(YY) {
        return (0, BY.d)(YY, "validate the shader pack")
      }(HY);
      if (!vY) return null;
      if (void 0 !== bY && (0, lY.n)(bY)) return oY(YY, [], QY);
      const qY = await async function(YY) {
        try {
          return await YY.requestDevice()
        } catch (QY) {
          return console.error("Couldn't get a WebGPU device to validate the shader pack.", QY), null
        }
      }(vY);
      if (!qY) return null;
      let VY = !1;
      qY.lost.then((() => {
        VY = !0
      }));
      try {
        const bY = await Promise.all(QY.validationModules.map((QY => async function(YY, QY, bY) {
          QY.pushErrorScope("validation");
          const lY = QY.createShaderModule({
              code: bY.code
            }),
            HY = QY.popErrorScope(),
            {
              messages: vY
            } = await lY.getCompilationInfo(),
            qY = vY.filter((YY => "error" === YY.type)).map((QY => YY.mapValidationMessage(bY, QY))),
            BY = await HY;
          BY && 0 === qY.length && qY.push({
            file: null,
            line: 0,
            message: BY.message,
            variants: [bY.key]
          });
          return qY
        }(YY, qY, QY))));
        return VY ? null : oY(YY, YY.gM(bY.flat()), QY)
      } catch (yY) {
        return console.error("Couldn't validate the shader pack on WebGPU.", yY), null
      } finally {
        qY.destroy()
      }
    }
    async function CY(YY, QY) {
      var bY, lY;
      let VY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => QY.rM((0, vY.storedShaderPackFiles)(YY), (0, qY.shaderPackTextures)());
      if (!(0, vY.shaderPackNeedsCheck)(YY, QY) || (0, vY.isOtherApiVersion)(YY) || null !== (bY = YY.validation) && void 0 !== bY && bY.failedInGame) return YY;
      const yY = await fY(QY, VY(), (0, HY.shippedPresetOf)(YY), (0, BY.w)());
      if (!yY) return YY;
      const pY = !1 === (null === (lY = YY.validation) || void 0 === lY ? void 0 : lY.ok) && !YY.validation.fromRecheck,
        ZY = {
          ...YY,
          validation: pY ? yY : {
            ...yY,
            fromRecheck: !0
          }
        };
      return await (0, vY.replaceShaderPack)(YY, ZY, QY) || console.warn("Didn't save the shader pack's validation result: the stored pack changed or couldn't be written"), ZY
    }

    function oY(YY, QY, bY) {
      return {
        headerVersion: (0, vY.pageShaderPackValidationVersion)(YY),
        ok: 0 === QY.length,
        errors: QY.slice(0, VY),
        moreErrors: Math.max(0, QY.length - VY),
        offInStrict: bY.offInStrict,
        warnings: bY.warnings
      }
    }
  },
  9387: (YY, QY, bY) => {
    bY.d(QY, {
      A: () => LY,
      E: () => vY,
      F: () => BY,
      H: () => qY,
      I: () => lY,
      M: () => fY,
      P: () => pY,
      T: () => AY,
      V: () => ZY,
      X: () => yY,
      b: () => FY,
      d: () => KY,
      f: () => xY,
      g: () => CY,
      j: () => GY,
      n: () => oY,
      q: () => mY,
      s: () => VY,
      w: () => HY
    });
    const lY = ["forest", "desert", "water", "night", "cave"];
    const HY = {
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
      vY = ["popular", "updated", "newest"],
      qY = 3,
      BY = 32,
      VY = 300;

    function yY(YY, QY) {
      return YY.slice(0, QY).replace(/[\uD800-\uDBFF]$/, "")
    }
    const pY = 64,
      ZY = 512,
      fY = 18e5;

    function CY(YY) {
      const QY = YY,
        bY = null === QY || void 0 === QY ? void 0 : QY.files;
      return "number" === typeof(null === QY || void 0 === QY ? void 0 : QY.apiVersion) && "string" === typeof QY.name && (null === QY.author || "string" === typeof QY.author) && (void 0 === QY.keepCircleShadows || "boolean" === typeof QY.keepCircleShadows) && "object" === typeof bY && null !== bY && Object.values(bY).every((YY => "string" === typeof YY))
    }

    function oY(YY, QY) {
      return {
        apiVersion: QY.apiVersion,
        name: YY.name,
        author: YY.ownerName,
        description: YY.description || null,
        keepCircleShadows: !0 === QY.keepCircleShadows
      }
    }
    const FY = "Bloxdhub",
      xY = "https://bloxdhub.com/shaders";

    function KY(YY) {
      return `https://bloxdhub.com/workshop/${encodeURIComponent(YY)}`
    }
    const eY = "Screenshot generation failed.",
      DY = "Its screenshots couldn't be generated:";

    function GY(YY) {
      var QY;
      return YY === eY || null !== (QY = null === YY || void 0 === YY ? void 0 : YY.startsWith(DY)) && void 0 !== QY && QY
    }

    function AY(YY, QY) {
      return `shaderPacks/${YY}/${QY}.json`
    }

    function LY(YY, QY, bY, lY) {
      return null === QY.renderId ? mY(YY, QY.baselineVersion, bY, lY) : `${YY}/${function(YY,QY,bY,lY){return`shaderPacks/${YY}/${QY}/${bY}-${lY}.webp`}(QY.packId,QY.renderId,bY,lY)}`
    }

    function mY(YY, QY, bY, lY) {
      return `${YY}/${function(YY,QY,bY){return`shaderPacks/baseline/${YY}/${QY}-${bY}.webp`}(QY,bY,lY)}`
    }
  }
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);