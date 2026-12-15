export const id = 137;
export const ids = [137];
export const modules = {
  44740: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => pD
    });
    var kD = FD(9509),
      sD = FD(4850),
      UD = FD(7772),
      xD = FD(44746),
      dD = FD(1349);
    const uD = {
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

    function pD(DD) {
      let {
        value: JD,
        onChange: FD,
        busy: pD,
        presetsDisabled: zD,
        onlyNone: jD,
        ownPackName: tD,
        t: eD
      } = DD;
      const yD = xD.c.map((DD => {
        const JD = uD[DD];
        return {
          value: DD,
          label: (0, dD.jsxs)(dD.Fragment, {
            children: [(0, dD.jsx)("span", {
              className: "ShaderPackChoiceTitle",
              children: eD(JD.title)
            }), (0, dD.jsx)("span", {
              className: "ShaderPackChoiceSubtitle",
              children: "custom" === DD && null !== tD ? (0, UD.f)(eD, "shaderPack:customSubtitlePack", {
                name: tD
              }) : eD(JD.subtitle)
            })]
          }),
          disabled: pD || jD && "none" !== DD || (0, kD.isShaderPackPreset)(DD) && zD
        }
      }));
      return (0, dD.jsx)(sD.c, {
        className: "ShaderPackChoices",
        options: yD,
        value: JD,
        onChange: FD,
        ariaLabel: eD("settingsMenu:shaderPack")
      })
    }
  },
  9466: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => dD,
      g: () => uD
    });
    var kD = FD(1788),
      sD = FD(7772),
      UD = FD(1349);
    const xD = {
      strict: "shaderPack:variantStrict",
      nonStrict: "shaderPack:variantNonStrict",
      terrain: "shaderPack:variantTerrain",
      liquid: "shaderPack:variantLiquid",
      model: "shaderPack:variantModel",
      sky: "shaderPack:variantSky"
    };

    function dD(DD) {
      let {
        diagnostics: JD,
        more: FD = 0,
        t: kD
      } = DD;
      return (0, UD.jsxs)("ul", {
        className: "ShaderPackDiagnostics",
        children: [JD.map(((DD, JD) => {
          const FD = (0, sD.d)(DD),
            dD = function(DD, JD) {
              const FD = (0, sD.c)(null !== DD && void 0 !== DD ? DD : []);
              if (0 === FD.length) return null;
              return FD.map((DD => DD.map((DD => JD(xD[DD]))).join(", "))).join("; ")
            }(DD.variants, kD);
          return (0, UD.jsxs)("li", {
            children: [FD && (0, UD.jsx)("span", {
              className: "ShaderPackDiagnosticLocation",
              children: FD
            }), DD.message, dD && (0, UD.jsx)("span", {
              className: "ShaderPackDiagnosticVariants",
              children: kD("shaderPack:onlyIn", {
                variants: dD
              })
            })]
          }, JD)
        })), FD > 0 && (0, UD.jsx)("li", {
          children: kD("shaderPack:moreErrors", {
            count: String(FD)
          })
        })]
      })
    }

    function uD(DD) {
      let {
        className: JD,
        label: FD,
        diagnostics: sD,
        t: xD
      } = DD;
      return 0 === sD.length ? null : (0, UD.jsxs)(UD.Fragment, {
        children: [(0, UD.jsxs)("div", {
          className: JD,
          children: [(0, UD.jsx)(kD.e, {
            name: "triangle-exclamation"
          }), " ", xD(FD)]
        }), (0, UD.jsx)(dD, {
          diagnostics: sD,
          t: xD
        })]
      })
    }
  },
  9471: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => hD,
      e: () => rD
    });
    var kD = FD(66),
      sD = FD(1319),
      UD = FD.n(sD),
      xD = FD(7723),
      dD = FD(1875),
      uD = FD(1788),
      pD = FD(1447),
      zD = FD(9476),
      jD = FD(5924),
      tD = FD(7772),
      eD = FD(7781),
      yD = FD(1349);

    function hD(DD) {
      let {
        busy: JD,
        disabled: FD,
        onFiles: kD,
        footer: sD
      } = DD;
      const {
        t: zD
      } = (0, pD.I)(), {
        getRootProps: jD,
        getInputProps: tD,
        isDragActive: hD,
        open: rD
      } = (0, xD.d)({
        onDrop: kD,
        noClick: !0,
        noKeyboard: !0,
        useFsAccessApi: !1,
        disabled: FD
      });
      return (0, yD.jsxs)("div", {
        ...jD({
          className: UD()("ShaderPackDropZone", {
            ActiveDrag: hD,
            Disabled: FD
          })
        }),
        children: [(0, yD.jsx)("input", {
          ...tD({
            webkitdirectory: "true"
          })
        }), (0, yD.jsxs)("div", {
          className: "ShaderPackDropZoneBody",
          children: [JD && (0, yD.jsx)(dD.c, {}), !JD && (0, yD.jsxs)(yD.Fragment, {
            children: [(0, yD.jsx)("div", {
              className: "ShaderPackDropZoneIcon",
              children: (0, yD.jsx)(uD.e, {
                name: "up-from-bracket"
              })
            }), (0, yD.jsx)("div", {
              className: "ShaderPackDropZoneInstructions",
              children: zD((0, eD.f)() ? "shaderPack:dropHere" : "shaderPack:chooseZipInstructions")
            }), (0, yD.jsx)(eD.e, {
              disabled: FD,
              openFolderPicker: rD,
              onFiles: kD
            })]
          })]
        }), sD && (0, yD.jsx)("div", {
          className: "ShaderPackDropZoneFooter",
          onDrop: DD => {
            DD.preventDefault()
          },
          children: sD
        })]
      })
    }

    function rD(DD) {
      const {
        t: JD
      } = (0, pD.I)(), [FD, sD] = (0, kD.useState)(!1), [UD, xD] = (0, kD.useState)(null), dD = (0, kD.useRef)(!1);
      return {
        loading: FD,
        error: UD,
        setError: xD,
        onFiles: async function(FD) {
          if (!dD.current) {
            dD.current = !0, sD(!0), xD(null);
            try {
              await DD(await (0, zD.d)(FD))
            } catch (kD) {
              kD instanceof jD.d ? xD((0, tD.f)(JD, kD.translationKey, kD.params)) : (console.error("Failed to load the shader pack", kD), xD(JD("shaderPack:unexpectedError")))
            } finally {
              dD.current = !1, sD(!1)
            }
          }
        }
      }
    }
  },
  44748: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => GD,
      e: () => BD
    });
    var kD = FD(66),
      sD = FD(1952),
      UD = FD(1942),
      xD = FD(18),
      dD = FD(2711),
      uD = FD(2088),
      pD = FD(121),
      zD = FD(105),
      jD = FD(39045),
      tD = FD(7630),
      eD = FD(1349);

    function yD() {
      const {
        gameState: DD
      } = (0, xD.p)(["gameState"]);
      return "landingPage" === DD || "studio" === DD ? "inPlace" : zD.featureFlags.isOwnTopLevelSite ? "newTab" : "leaveGame"
    }

    function hD() {
      const {
        pathname: DD,
        search: JD
      } = (0, sD.p)();
      return function() {
        let FD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : `${DD}${JD}`;
        (0, tD.J)(FD), (0, uD.i)()
      }
    }

    function rD(DD) {
      const JD = hD(),
        FD = (0, UD.useNavigatePreserveSearch)(),
        sD = (0, kD.useRef)(!1);
      return kD => {
        if ("newTab" !== DD) return "inPlace" === DD ? (JD(), void FD(kD)) : void(sD.current || (sD.current = !0, async function() {
          const DD = "shaderPackListing:leaveGameToBrowse";
          return dD.gameBridge.latest("connectedGame").replay ? (0, jD.d)(DD) : (0, jD.f)(DD)
        }().then((DD => {
          DD && (JD("/"), FD(kD))
        })).finally((() => {
          sD.current = !1
        }))));
        window.open(pD.currentUrl.mergeSearchParamsInto(kD), "_blank", "noopener")
      }
    }

    function GD(DD) {
      let {
        to: JD,
        className: FD,
        children: kD
      } = DD;
      const sD = yD(),
        xD = hD(),
        dD = rD(sD);
      return "leaveGame" === sD ? (0, eD.jsx)("a", {
        className: FD,
        role: "link",
        tabIndex: 0,
        "data-pad-focusable": !0,
        onClick: () => {
          dD(JD)
        },
        onKeyDown: DD => {
          "Enter" === DD.key && DD.target === DD.currentTarget && (DD.preventDefault(), dD(JD))
        },
        children: kD
      }) : (0, eD.jsx)(UD.LinkPreserveSearch, {
        to: JD,
        className: FD,
        target: "newTab" === sD ? "_blank" : void 0,
        onClick: () => {
          "inPlace" === sD && xD()
        },
        children: kD
      })
    }

    function BD() {
      return rD(yD())
    }
  },
  44752: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => jD
    });
    var kD = FD(1319),
      sD = FD.n(kD),
      UD = FD(1862),
      xD = FD(7630),
      dD = FD(7772),
      uD = FD(44748),
      pD = FD(44750),
      zD = FD(1349);

    function jD(DD) {
      let {
        pack: JD,
        keptAside: FD,
        removeDisabled: kD,
        YK: jD,
        paused: tD,
        t: eD,
        ...yD
      } = DD;
      const {
        name: hD,
        author: rD,
        description: GD
      } = JD.manifest;
      return (0, zD.jsxs)("div", {
        className: sD()("SettingBox ShaderPackSummary", {
          KeptAside: FD
        }),
        children: [(0, zD.jsxs)("div", {
          className: "ShaderPackSummaryHeader",
          children: [(0, zD.jsxs)("div", {
            children: [(0, zD.jsx)("div", {
              className: "ShaderPackName",
              children: hD
            }), rD && (0, zD.jsx)("div", {
              className: "ShaderPackAuthor",
              children: (0, dD.f)(eD, "shaderPack:byAuthor", {
                author: rD
              })
            }), GD && (0, zD.jsx)("div", {
              className: "ShaderPackDescription",
              children: GD
            }), JD.listing && (0, zD.jsx)("div", {
              className: "ShaderPackAuthor",
              children: (0, zD.jsx)(uD.c, {
                to: (0, xD.eb)(JD.listing.packId),
                className: "ShaderPackListingLink",
                children: eD("shaderPackListing:openPackPage")
              })
            })]
          }), (0, zD.jsx)(UD.T, {
            disabled: kD,
            onClick: jD,
            children: eD("shaderPack:removePack")
          })]
        }), !FD && !tD && (0, zD.jsx)(pD.c, {
          stored: JD,
          t: eD,
          ...yD
        })]
      })
    }
  },
  44750: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => hD
    });
    FD(66);
    var kD = FD(1319),
      sD = FD.n(kD),
      UD = FD(5579),
      xD = FD(1788),
      dD = FD(5555),
      uD = FD(9502),
      pD = FD(9466),
      zD = FD(44746),
      jD = FD(1349);
    const tD = {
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
      eD = {
        failed: "shaderPack:statusFailedPreset",
        failedRecheck: "shaderPack:statusFailedRecheckPreset",
        unchecked: "shaderPack:statusUncheckedPreset",
        noWebGpu: "shaderPack:statusOffNoWebGpu"
      };

    function yD(DD, JD, FD) {
      const kD = void 0 !== JD.preset ? eD[DD] : void 0;
      return void 0 !== kD ? kD : "failed" === DD && FD ? "shaderPack:notThisBrowser" : "failedRecheck" === DD && JD.listing ? "shaderPack:statusFailedRecheckListed" : tD[DD]
    }

    function hD(DD) {
      var JD, FD;
      let {
        stored: kD,
        checking: tD,
        webGpuUsable: eD,
        changePending: hD,
        compiler: rD,
        t: GD
      } = DD;
      const BD = (0, zD.h)(kD, tD, eD, hD, rD),
        LD = "failed" === BD || "failedRecheck" === BD,
        SD = LD || "wrongApiVersion" === BD || "noCompiler" === BD,
        fD = "ready" === BD || "readyAfterReload" === BD,
        nD = fD ? kD.validation.offInStrict : [],
        qD = LD ? (0, uD.d)(kD.validation) : null,
        ID = null !== (JD = null === qD || void 0 === qD ? void 0 : qD.warnings) && void 0 !== JD ? JD : fD && null !== (FD = kD.validation.warnings) && void 0 !== FD ? FD : [];
      return (0, jD.jsxs)(jD.Fragment, {
        children: [(0, jD.jsxs)("div", {
          className: sD()("ShaderPackStatus", {
            Ready: "ready" === BD,
            Failed: SD
          }),
          children: ["ready" === BD && (0, jD.jsx)(xD.e, {
            name: "circle-check"
          }), SD && (0, jD.jsx)(xD.e, {
            name: "triangle-exclamation"
          }), "harnessBuild" === BD ? (0, dD.f)() : GD(yD(BD, kD, !0 === (null === qD || void 0 === qD ? void 0 : qD.forWarnings)), {
            packVersion: String(kD.manifest.apiVersion),
            version: String(UD.b)
          })]
        }), qD && (0, jD.jsx)(pD.d, {
          diagnostics: qD.errors,
          more: kD.validation.moreErrors,
          t: GD
        }), (0, jD.jsx)(pD.g, {
          className: "ShaderPackStatus OffInStrict",
          label: "shaderPack:offInStrict",
          diagnostics: nD,
          t: GD
        }), (0, jD.jsx)(pD.g, {
          className: "ShaderPackStatus NotEveryBrowser",
          label: "shaderPack:notEveryBrowser",
          diagnostics: ID,
          t: GD
        })]
      })
    }
  },
  44746: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => xD,
      e: () => zD,
      g: () => dD,
      h: () => uD
    });
    var kD = FD(5555),
      sD = FD(9509),
      UD = FD(9517);
    const xD = ["none", ...sD.SHADER_PACK_PRESETS, "custom"];

    function dD(DD) {
      return null === DD ? "none" : (0, sD.isShaderPackPreset)(DD.preset) ? DD.preset : "custom"
    }

    function uD(DD, JD, FD, sD, xD) {
      const dD = (0, UD.storedPackOutcome)(DD, xD);
      return "none" === dD.kind ? "noCompiler" === dD.reason ? JD ? "checking" : "noCompiler" : "presetOff" === dD.reason ? (0, UD.shaderPackNeedsCheck)(DD, xD) ? pD(JD, FD) : "failedRecheck" : "otherApiVersion" === dD.reason ? "wrongApiVersion" : "failed" : (0, kD.j)() ? "harnessBuild" : "blocked" === dD.kind ? (0, UD.shaderPackNeedsCheck)(DD, xD) ? pD(JD, FD) : "failedRecheck" : !1 === FD ? "offNoWebGpu" : sD ? "readyAfterReload" : "ready"
    }

    function pD(DD, JD) {
      return DD ? "checking" : !1 === JD ? "noWebGpu" : "unchecked"
    }

    function zD(DD, JD, FD, kD) {
      return FD || jD(DD, kD) || jD(JD, kD)
    }

    function jD(DD, JD) {
      const FD = (0, UD.storedPackOutcome)(DD, JD);
      return "none" !== FD.kind || "noCompiler" === FD.reason || "presetOff" === FD.reason && null !== DD && null !== JD && (0, UD.shaderPackNeedsCheck)(DD, JD)
    }
  },
  7630: (DD, JD, FD) => {
    FD.d(JD, {
      $: () => xD,
      C: () => RD,
      E: () => hD,
      F: () => BD,
      H: () => VD,
      J: () => jD,
      N: () => TD,
      R: () => rD,
      T: () => aD,
      X: () => MD,
      db: () => ND,
      e: () => uD,
      eb: () => pD,
      hb: () => dD,
      i: () => LD,
      kb: () => ED,
      m: () => CD,
      nb: () => YD,
      o: () => GD,
      pb: () => SD,
      q: () => eD,
      sb: () => bD,
      t: () => tD,
      v: () => iD,
      y: () => yD,
      z: () => mD
    });
    var kD = FD(7637),
      sD = FD(708),
      UD = FD(6774);
    const xD = "/shader-packs",
      dD = `${xD}/publish`,
      uD = "/docs/shaders";

    function pD(DD) {
      return `${xD}/${encodeURIComponent(DD)}`
    }
    let zD = null;

    function jD(DD) {
      zD = DD
    }

    function tD() {
      return zD
    }

    function eD() {
      zD = null
    }

    function yD(DD) {
      return DD.playerHasRank("developer") || DD.playerHasRank("admin")
    }
    const hD = ["terrain", "water", "models", "sky", "sunShadows", "strict"],
      rD = {
        terrain: "shaderPackListing:filterTerrain",
        water: "shaderPackListing:filterWater",
        models: "shaderPackListing:filterModels",
        sky: "shaderPackListing:filterSky",
        sunShadows: "shaderPackListing:filterShadows",
        strict: "shaderPackListing:filterAllGames"
      };

    function GD(DD, JD) {
      return DD.withFeatures.includes(JD) ? "with" : DD.withoutFeatures.includes(JD) ? "without" : null
    }

    function BD(DD) {
      return null === DD ? "with" : "with" === DD ? "without" : null
    }

    function LD(DD) {
      return "with" === DD ? "only" : null === DD ? "include" : void 0
    }

    function SD(DD, JD) {
      const FD = GD(DD, JD),
        kD = DD => DD.filter((DD => DD !== JD));
      return {
        withFeatures: null === FD ? [...DD.withFeatures, JD] : kD(DD.withFeatures),
        withoutFeatures: "with" === FD ? [...DD.withoutFeatures, JD] : kD(DD.withoutFeatures)
      }
    }
    const fD = "section",
      nD = "sort",
      qD = "filters",
      ID = "q",
      cD = "banned",
      CD = "popular",
      ZD = "strict";

    function VD(DD) {
      var JD, FD, sD;
      const xD = DD.get(fD),
        dD = (null !== (JD = DD.get(qD)) && void 0 !== JD ? JD : ZD).split(","),
        uD = DD.get(cD);
      return {
        section: "favourites" === xD || "mine" === xD ? xD : "explore",
        sort: null !== (FD = kD.C.find((JD => JD === DD.get(nD)))) && void 0 !== FD ? FD : CD,
        withFeatures: hD.filter((DD => dD.includes(DD) && !dD.includes(`-${DD}`))),
        withoutFeatures: hD.filter((DD => dD.includes(`-${DD}`))),
        searchQuery: (null === (sD = DD.get(ID)) || void 0 === sD ? void 0 : sD.slice(0, kD.Q)) || null,
        pageNumber: (0, UD.g)(DD.get(UD.c)),
        banned: "only" === uD ? "with" : "include" === uD ? null : "without"
      }
    }

    function bD(DD, JD) {
      var FD;
      const kD = KD(JD);
      (0, UD.j)(DD, fD, "explore" === JD.section ? null : JD.section), (0, UD.j)(DD, nD, JD.sort === CD ? null : JD.sort), (0, UD.j)(DD, qD, kD === ZD ? null : kD), (0, UD.j)(DD, ID, JD.searchQuery), (0, UD.j)(DD, cD, null !== (FD = LD(JD.banned)) && void 0 !== FD ? FD : null), (0, UD.l)(DD, JD.pageNumber)
    }

    function TD(DD) {
      const JD = new URLSearchParams;
      return bD(JD, {
        section: "explore",
        sort: CD,
        withFeatures: "strict" === DD ? [DD] : [DD, "strict"],
        withoutFeatures: [],
        searchQuery: null,
        pageNumber: 1,
        banned: "without"
      }), `${xD}?${JD.toString()}`
    }

    function iD(DD) {
      return KD(DD) === ZD
    }

    function mD(DD) {
      return null !== DD.searchQuery || "with" === DD.banned || KD(DD) !== ZD
    }

    function KD(DD) {
      return hD.flatMap((JD => {
        const FD = GD(DD, JD);
        return "with" === FD ? [JD] : "without" === FD ? [`-${JD}`] : []
      })).join(",")
    }
    const ED = {
        popular: "shaderPackListing:sortPopular",
        updated: "shaderPackListing:sortUpdated",
        newest: "shaderPackListing:sortNewest"
      },
      YD = {
        forest: "shaderPackListing:viewForest",
        desert: "shaderPackListing:viewDesert",
        water: "shaderPackListing:viewWater",
        night: "shaderPackListing:viewNight",
        cave: "shaderPackListing:viewCave"
      };

    function MD(DD) {
      return Math.round(100 * Math.max(0, 1 - 1 / DD))
    }

    function ND(DD, JD, FD, sD) {
      const UD = [];
      DD.isBanned && UD.push({
        tone: "warning",
        text: sD("shaderPackListing:ownerBanned"),
        detail: null
      });
      const {
        pending: xD
      } = DD;
      if (null === DD.brokenError || xD && !xD.error || UD.push({
          tone: "warning",
          text: sD("shaderPackListing:ownerBroken"),
          detail: DD.brokenError
        }), null !== xD && void 0 !== xD && xD.error) UD.push({
        tone: "warning",
        text: sD(JD ? "shaderPackListing:ownerUpdateFailed" : "shaderPackListing:ownerFirstFailed"),
        detail: (0, kD.m)(xD.error) ? null : xD.error
      });
      else if (xD) {
        const DD = null === xD.renderNotBefore ? 0 : xD.renderNotBefore - FD,
          kD = String(Math.ceil(DD / 6e4)),
          dD = sD(JD ? DD > 0 ? "shaderPackListing:ownerUpdateWaiting" : "shaderPackListing:ownerUpdateSoon" : DD > 0 ? "shaderPackListing:ownerFirstWaiting" : "shaderPackListing:ownerFirstSoon", {
            minutes: kD
          });
        UD.push({
          tone: "info",
          text: dD,
          detail: null
        })
      }
      return DD.listed || UD.push({
        tone: "info",
        text: sD("shaderPackListing:ownerUnlisted"),
        detail: null
      }), UD
    }

    function aD(DD) {
      return Math.max(1, Math.round(DD / 1024))
    }

    function RD(DD, JD, FD) {
      return DD instanceof sD.c && DD.errorMessageForUser ? DD.errorMessageForUser : JD(FD)
    }
  },
  9502: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => zD,
      h: () => eD,
      l: () => jD
    });
    var kD = FD(5564),
      sD = FD(9509),
      UD = FD(9517),
      xD = FD(5606),
      dD = FD(773);
    const uD = 100,
      pD = ["Not implemented as constant expression", "invalid `switch` case selector value"];

    function zD(DD) {
      var JD;
      const FD = null !== (JD = DD.warnings) && void 0 !== JD ? JD : [],
        kD = DD.errors.length > 0 && 0 === DD.moreErrors && DD.errors.every((DD => null !== DD.file && pD.some((JD => DD.message.includes(JD))) && FD.some((JD => JD.file === DD.file && JD.line === DD.line))));
      return kD ? {
        forWarnings: kD,
        errors: FD,
        warnings: []
      } : {
        forWarnings: kD,
        errors: DD.errors,
        warnings: FD
      }
    }

    function jD(DD, JD, FD) {
      let kD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, dD.p)();
      return tD(DD, DD.rY(JD, (0, xD.shaderPackTextures)()), FD, kD)
    }
    async function tD(DD, JD, FD, sD) {
      if (JD.errors.length > 0) return yD(DD, JD.errors, JD);
      const UD = await
      function(DD) {
        return (0, dD.b)(DD, "validate the shader pack")
      }(sD);
      if (!UD) return null;
      if (void 0 !== FD && (0, kD.r)(FD)) return yD(DD, [], JD);
      const xD = await async function(DD) {
        try {
          return await DD.requestDevice()
        } catch (JD) {
          return console.error("Couldn't get a WebGPU device to validate the shader pack.", JD), null
        }
      }(UD);
      if (!xD) return null;
      let uD = !1;
      xD.lost.then((() => {
        uD = !0
      }));
      try {
        const FD = await Promise.all(JD.validationModules.map((JD => async function(DD, JD, FD) {
          JD.pushErrorScope("validation");
          const kD = JD.createShaderModule({
              code: FD.code
            }),
            sD = JD.popErrorScope(),
            {
              messages: UD
            } = await kD.getCompilationInfo(),
            xD = UD.filter((DD => "error" === DD.type)).map((JD => DD.mapValidationMessage(FD, JD))),
            dD = await sD;
          dD && 0 === xD.length && xD.push({
            file: null,
            line: 0,
            message: dD.message,
            variants: [FD.key]
          });
          return xD
        }(DD, xD, JD))));
        return uD ? null : yD(DD, DD.fY(FD.flat()), JD)
      } catch (pD) {
        return console.error("Couldn't validate the shader pack on WebGPU.", pD), null
      } finally {
        xD.destroy()
      }
    }
    async function eD(DD, JD) {
      var FD, kD;
      let uD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => JD.rY((0, UD.storedShaderPackFiles)(DD), (0, xD.shaderPackTextures)());
      if (!(0, UD.shaderPackNeedsCheck)(DD, JD) || (0, UD.isOtherApiVersion)(DD) || null !== (FD = DD.validation) && void 0 !== FD && FD.failedInGame) return DD;
      const pD = await tD(JD, uD(), (0, sD.shippedPresetOf)(DD), (0, dD.p)());
      if (!pD) return DD;
      const zD = !1 === (null === (kD = DD.validation) || void 0 === kD ? void 0 : kD.ok) && !DD.validation.fromRecheck,
        jD = {
          ...DD,
          validation: zD ? pD : {
            ...pD,
            fromRecheck: !0
          }
        };
      return await (0, UD.replaceShaderPack)(DD, jD, JD) || console.warn("Didn't save the shader pack's validation result: the stored pack changed or couldn't be written"), jD
    }

    function yD(DD, JD, FD) {
      return {
        headerVersion: (0, UD.pageShaderPackValidationVersion)(DD),
        ok: 0 === JD.length,
        errors: JD.slice(0, uD),
        moreErrors: Math.max(0, JD.length - uD),
        offInStrict: FD.offInStrict,
        warnings: FD.warnings
      }
    }
  },
  7637: (DD, JD, FD) => {
    FD.d(JD, {
      C: () => UD,
      G: () => dD,
      I: () => xD,
      M: () => kD,
      O: () => tD,
      Q: () => zD,
      S: () => fD,
      W: () => jD,
      X: () => pD,
      c: () => hD,
      f: () => GD,
      j: () => rD,
      k: () => eD,
      m: () => SD,
      n: () => yD,
      q: () => qD,
      t: () => uD,
      w: () => sD,
      z: () => nD
    });
    const kD = ["forest", "desert", "water", "night", "cave"];
    const sD = {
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
      UD = ["popular", "updated", "newest"],
      xD = 3,
      dD = 32,
      uD = 300;

    function pD(DD, JD) {
      return DD.slice(0, JD).replace(/[\uD800-\uDBFF]$/, "")
    }
    const zD = 64,
      jD = 512,
      tD = 18e5;

    function eD(DD) {
      const JD = DD,
        FD = null === JD || void 0 === JD ? void 0 : JD.files;
      return "number" === typeof(null === JD || void 0 === JD ? void 0 : JD.apiVersion) && "string" === typeof JD.name && (null === JD.author || "string" === typeof JD.author) && (void 0 === JD.keepCircleShadows || "boolean" === typeof JD.keepCircleShadows) && "object" === typeof FD && null !== FD && Object.values(FD).every((DD => "string" === typeof DD))
    }

    function yD(DD, JD) {
      return {
        apiVersion: JD.apiVersion,
        name: DD.name,
        author: DD.ownerName,
        description: DD.description || null,
        keepCircleShadows: !0 === JD.keepCircleShadows
      }
    }
    const hD = "Bloxdhub",
      rD = "https://bloxdhub.com/shaders";

    function GD(DD) {
      return `https://bloxdhub.com/workshop/${encodeURIComponent(DD)}`
    }
    const BD = "Screenshot generation failed.",
      LD = "Its screenshots couldn't be generated:";

    function SD(DD) {
      var JD;
      return DD === BD || null !== (JD = null === DD || void 0 === DD ? void 0 : DD.startsWith(LD)) && void 0 !== JD && JD
    }

    function fD(DD, JD) {
      return `shaderPacks/${DD}/${JD}.json`
    }

    function nD(DD, JD, FD, kD) {
      return null === JD.renderId ? qD(DD, JD.baselineVersion, FD, kD) : `${DD}/${function(DD,JD,FD,kD){return`shaderPacks/${DD}/${JD}/${FD}-${kD}.webp`}(JD.packId,JD.renderId,FD,kD)}`
    }

    function qD(DD, JD, FD, kD) {
      return `${DD}/${function(DD,JD,FD){return`shaderPacks/baseline/${DD}/${JD}-${FD}.webp`}(JD,FD,kD)}`
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);