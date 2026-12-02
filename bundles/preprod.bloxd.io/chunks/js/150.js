export const id = 150;
export const ids = [150];
export const modules = {
  44423: (UU, oU, yU) => {
    yU.r(oU), yU.d(oU, {
      ShaderPackCategory: () => cU
    });
    var qU = yU(68),
      RU = yU(1799),
      DU = yU(1440),
      VU = yU(99),
      kU = yU(8114),
      MU = yU(376),
      ZU = yU(8150),
      nU = yU(8146),
      TU = yU(4477),
      hU = yU(36215),
      PU = yU(4479),
      pU = yU(8055),
      mU = yU(6486),
      CU = yU(4802),
      wU = yU(6519),
      KU = yU(4454);
    const FU = ["none", ...hU.SHADER_PACK_PRESETS, "custom"];

    function eU(UU) {
      return null === UU ? "none" : (0, hU.isShaderPackPreset)(UU.preset) ? UU.preset : "custom"
    }

    function lU(UU, oU) {
      return UU ? "checking" : !1 === oU ? "noWebGpu" : "unchecked"
    }

    function sU(UU, oU) {
      const yU = (0, ZU.storedPackOutcome)(UU, oU);
      return "none" !== yU.kind || "noCompiler" === yU.reason
    }
    var rU = yU(1548);
    const aU = {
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

    function OU(UU) {
      let {
        value: oU,
        onChange: yU,
        busy: qU,
        presetsDisabled: RU,
        onlyNone: DU,
        ownPackName: VU,
        t: kU
      } = UU;
      const MU = FU.map((UU => {
        const oU = aU[UU];
        return {
          value: UU,
          label: (0, rU.jsxs)(rU.Fragment, {
            children: [(0, rU.jsx)("span", {
              className: "ShaderPackChoiceTitle",
              children: kU(oU.title)
            }), (0, rU.jsx)("span", {
              className: "ShaderPackChoiceSubtitle",
              children: "custom" === UU && null !== VU ? (0, wU.j)(kU, "shaderPack:customSubtitlePack", {
                name: VU
              }) : kU(oU.subtitle)
            })]
          }),
          disabled: qU || DU && "none" !== UU || (0, hU.isShaderPackPreset)(UU) && RU
        }
      }));
      return (0, rU.jsx)(CU.d, {
        className: "ShaderPackChoices",
        options: MU,
        value: oU,
        onChange: yU,
        ariaLabel: kU("settingsMenu:shaderPack")
      })
    }
    var JU = yU(8102),
      GU = yU(1877),
      YU = yU(1870),
      QU = yU(21),
      AU = yU(1980),
      HU = yU(116);

    function bU() {
      const {
        gameState: UU
      } = (0, QU.q)(["gameState"]);
      return "landingPage" !== UU && "studio" !== UU
    }

    function xU() {
      const {
        pathname: UU,
        search: oU
      } = (0, GU.s)();
      return () => {
        (0, pU.G)(`${UU}${oU}`), (0, AU.d)()
      }
    }

    function NU(UU) {
      let {
        to: oU,
        className: yU,
        children: qU
      } = UU;
      const RU = bU(),
        DU = xU();
      return (0, rU.jsx)(YU.LinkPreserveSearch, {
        to: oU,
        className: yU,
        target: RU ? "_blank" : void 0,
        onClick: () => {
          RU || DU()
        },
        children: qU
      })
    }
    var zU = yU(1350),
      vU = yU.n(zU),
      tU = yU(4459),
      gU = yU(1721),
      LU = yU(8095);
    const IU = {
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
      BU = {
        failed: "shaderPack:statusFailedPreset",
        failedRecheck: "shaderPack:statusFailedRecheckPreset",
        unchecked: "shaderPack:statusUncheckedPreset",
        noWebGpu: "shaderPack:statusOffNoWebGpu"
      };

    function jU(UU, oU) {
      const yU = void 0 !== oU.preset ? BU[UU] : void 0;
      return void 0 !== yU ? yU : "failedRecheck" === UU && oU.listing ? "shaderPack:statusFailedRecheckListed" : IU[UU]
    }

    function SU(UU) {
      let {
        stored: oU,
        checking: yU,
        webGpuUsable: qU,
        changePending: RU,
        compiler: DU,
        t: VU
      } = UU;
      const kU = function(UU, oU, yU, qU, RU) {
          const DU = (0, ZU.storedPackOutcome)(UU, RU);
          return "none" === DU.kind ? "noCompiler" === DU.reason ? oU ? "checking" : "noCompiler" : "presetOff" === DU.reason ? (0, ZU.shaderPackNeedsCheck)(UU, RU) ? lU(oU, yU) : "failedRecheck" : "otherApiVersion" === DU.reason ? "wrongApiVersion" : "failed" : (0, KU.f)() ? "harnessBuild" : "blocked" === DU.kind ? (0, ZU.shaderPackNeedsCheck)(UU, RU) ? lU(oU, yU) : "failedRecheck" : !1 === yU ? "offNoWebGpu" : qU ? "readyAfterReload" : "ready"
        }(oU, yU, qU, RU, DU),
        MU = "failed" === kU || "failedRecheck" === kU,
        nU = MU || "wrongApiVersion" === kU || "noCompiler" === kU,
        TU = "ready" === kU || "readyAfterReload" === kU ? oU.validation.offInStrict : [];
      return (0, rU.jsxs)(rU.Fragment, {
        children: [(0, rU.jsxs)("div", {
          className: vU()("ShaderPackStatus", {
            Ready: "ready" === kU,
            Failed: nU
          }),
          children: ["ready" === kU && (0, rU.jsx)(gU.c, {
            name: "circle-check"
          }), nU && (0, rU.jsx)(gU.c, {
            name: "triangle-exclamation"
          }), "harnessBuild" === kU ? (0, KU.b)() : VU(jU(kU, oU), {
            packVersion: String(oU.manifest.apiVersion),
            version: String(tU.c)
          })]
        }), MU && (0, rU.jsx)(LU.c, {
          diagnostics: oU.validation.errors,
          more: oU.validation.moreErrors,
          t: VU
        }), TU.length > 0 && (0, rU.jsxs)(rU.Fragment, {
          children: [(0, rU.jsxs)("div", {
            className: "ShaderPackStatus OffInStrict",
            children: [(0, rU.jsx)(gU.c, {
              name: "triangle-exclamation"
            }), VU("shaderPack:offInStrict")]
          }), (0, rU.jsx)(LU.c, {
            diagnostics: TU,
            t: VU
          })]
        })]
      })
    }
    var dU = yU(1833),
      uU = yU(876);

    function XU(UU) {
      let {
        pack: oU,
        keptAside: yU,
        removeDisabled: qU,
        pB: DU,
        paused: VU,
        t: kU,
        ...MU
      } = UU;
      const {
        name: ZU,
        author: nU,
        description: TU
      } = oU.manifest;
      return (0, rU.jsxs)("div", {
        className: vU()("SettingBox ShaderPackSummary", {
          KeptAside: yU
        }),
        children: [(0, rU.jsxs)("div", {
          className: "ShaderPackSummaryHeader",
          children: [(0, rU.jsxs)("div", {
            children: [(0, rU.jsx)("div", {
              className: "ShaderPackName",
              children: ZU
            }), nU && (0, rU.jsx)("div", {
              className: "ShaderPackAuthor",
              children: (0, wU.j)(kU, "shaderPack:byAuthor", {
                author: nU
              })
            }), TU && (0, rU.jsx)("div", {
              className: "ShaderPackDescription",
              children: TU
            }), oU.listing && (0, rU.jsx)("div", {
              className: "ShaderPackAuthor",
              children: (0, rU.jsx)(NU, {
                to: (0, pU.W)(oU.listing.packId),
                className: "ShaderPackListingLink",
                children: kU("shaderPackListing:openPackPage")
              })
            })]
          }), (0, rU.jsx)(RU.N, {
            disabled: qU,
            onClick: DU,
            children: kU("shaderPack:removePack")
          })]
        }), !yU && !VU && (0, rU.jsx)(SU, {
          stored: oU,
          t: kU,
          ...MU
        })]
      })
    }
    const EU = {
      none: "settings.shader_pack_preset.none",
      low: "settings.shader_pack_preset.low",
      high: "settings.shader_pack_preset.high",
      ultra: "settings.shader_pack_preset.ultra",
      custom: "settings.shader_pack_preset.custom"
    };

    function WU(UU) {
      return null !== UU && void 0 === UU.preset ? UU : null
    }

    function cU(UU) {
      var oU;
      let {
        setApplySettingsCallback: yU
      } = UU;
      const {
        t: CU
      } = (0, DU.J)(), wU = function() {
        const UU = bU(),
          oU = xU(),
          yU = (0, YU.useNavigatePreserveSearch)();
        return qU => {
          UU ? window.open(HU.currentUrl.mergeSearchParamsInto(qU), "_blank", "noopener") : (oU(), yU(qU))
        }
      }(), [KU, FU] = (0, qU.useState)(null), [lU, aU] = (0, qU.useState)(null), [GU, QU] = (0, qU.useState)(null), [AU, zU] = (0, qU.useState)(null), [vU] = (0, qU.useState)(MU.l), [tU, gU] = (0, qU.useState)(!0), [LU, IU] = (0, qU.useState)(!1), BU = (0, uU.b)(), [jU, cU] = (0, qU.useState)(null), {
        loading: iU,
        error: fU,
        setError: Uo,
        onFiles: oo
      } = (0, JU.d)((async UU => {
        const oU = await (0, kU.loadPageShaderPackCompiler)();
        if (!oU) return void Uo(CU("shaderPack:compilerUnavailable"));
        QU(oU);
        const yU = (0, ZU.toStoredShaderPack)(UU, await (0, nU.e)(oU, UU.files));
        (0, PU.noteShaderPackChosen)(), await (0, ZU.saveShaderPack)(yU, oU) ? (aU(null), FU(yU), yo(KU, yU, oU)) : Uo(CU("shaderPack:saveFailed"))
      }));

      function yo(UU, oU, qU) {
        (function(UU, oU, yU, qU) {
          return yU || sU(UU, qU) || sU(oU, qU)
        })(UU, oU, (0, ZU.isShaderPackChangePending)(), qU) && ((0, ZU.markShaderPackChangePending)(), yU((() => mU.k)))
      }
      async function qo(UU, oU) {
        gU(!0), cU(UU), Uo(null), (0, PU.noteShaderPackChosen)();
        try {
          await oU()
        } catch (yU) {
          console.error("Failed to change the shader pack", yU), Uo(CU("shaderPack:unexpectedError"))
        } finally {
          gU(!1), cU(null)
        }
      }(0, qU.useEffect)((() => {
        let UU = !1;
        return async function() {
          const oU = (0, VU.hasUsableWebGpuAdapter)(),
            [yU, qU] = await Promise.all([(0, TU.c)(), (0, ZU.loadOwnShaderPack)()]);
          if (UU) return;
          FU(yU), aU(qU), IU(!0), gU(!1);
          const RU = null !== yU ? (0, kU.loadPageShaderPackCompiler)() : null,
            DU = await oU;
          if (UU) return;
          zU(DU);
          const MU = await RU;
          if (UU) return;
          if (QU(MU), null === yU || null === MU) return;
          const PU = await (0, hU.withCurrentPreset)(yU, MU),
            pU = DU && !(0, uU.b)() && (0, ZU.shaderPackNeedsCheck)(PU, MU) ? await (0, nU.d)(PU, MU) : PU;
          UU || pU === yU || FU((UU => UU === yU ? pU : UU))
        }().catch((oU => {
          console.error("Failed to load the stored shader pack", oU), UU || Uo(CU("shaderPack:unexpectedError"))
        })).finally((() => {
          UU || (gU(!1), IU(!1))
        })), () => {
          UU = !0
        }
      }), []);
      const Ro = null !== jU && void 0 !== jU ? jU : tU ? null : eU(KU),
        Do = WU(KU),
        Vo = null !== Do && void 0 !== Do ? Do : lU,
        ko = {
          checking: LU,
          webGpuUsable: AU,
          changePending: (0, ZU.isShaderPackChangePending)(),
          compiler: GU,
          t: CU
        };
      return (0, rU.jsxs)("div", {
        className: "ShaderPackCategory SettingsMenuRightInner",
        children: [(0, rU.jsx)("div", {
          className: "ShaderPackIntro",
          children: CU("shaderPack:intro")
        }), (0, rU.jsx)(OU, {
          value: Ro,
          onChange: function(UU) {
            const oU = eU(KU);
            UU !== oU && ("custom" === UU && null === lU || (0, dU.reportAnalyticsClick)({
              id: EU[UU],
              value: oU
            }), "custom" !== UU ? function(UU) {
              qo(UU, (async () => {
                let oU = GU,
                  yU = null;
                if ("none" !== UU) {
                  if (oU = await (0, kU.loadPageShaderPackCompiler)(), !oU) return void Uo(CU("shaderPack:compilerUnavailable"));
                  QU(oU);
                  const qU = await (0, hU.loadShaderPackPreset)(UU);
                  yU = (0, hU.toStoredPreset)(qU, await (0, nU.e)(oU, qU.files), UU)
                }
                if (!await (0, ZU.switchShaderPack)(yU, oU)) return void Uo(CU("shaderPack:saveFailed"));
                const qU = WU(KU);
                null !== qU && aU(qU), FU(yU), yo(BU ? null : KU, yU, oU)
              }))
            }(UU) : null !== lU ? qo("custom", (async () => {
              const UU = null !== GU && void 0 !== GU ? GU : await (0, kU.loadPageShaderPackCompiler)();
              QU(UU);
              const oU = await (0, ZU.restoreOwnShaderPack)(UU);
              if (null !== oU) {
                if (aU(null), FU(oU), yo(KU, oU, UU), AU && null !== UU && (0, ZU.shaderPackNeedsCheck)(oU, UU)) {
                  IU(!0);
                  try {
                    const yU = await (0, nU.d)(oU, UU);
                    FU((UU => UU === oU ? yU : UU))
                  } finally {
                    IU(!1)
                  }
                }
              } else Uo(CU("shaderPack:saveFailed"))
            })) : wU(pU.Q))
          },
          busy: tU || iU,
          presetsDisabled: LU || !0 !== AU,
          onlyNone: BU,
          ownPackName: null !== (oU = null === Vo || void 0 === Vo ? void 0 : Vo.manifest.name) && void 0 !== oU ? oU : null,
          t: CU
        }), BU ? (0, rU.jsx)("div", {
          className: "SettingsBoxWarning",
          children: CU(null !== KU ? "shaderPack:pausedOnIosKept" : "shaderPack:pausedOnIos")
        }) : !1 === AU && (0, rU.jsx)("div", {
          className: "SettingsBoxWarning",
          children: CU(vU ? "shaderPack:needsWebGpuDisabledUntilRestart" : "shaderPack:needsWebGpu")
        }), null !== fU && (0, rU.jsxs)("div", {
          className: "ShaderPackCategoryError",
          children: [CU("general:error"), ": ", fU]
        }), (0, hU.isShaderPackPreset)(Ro) && !BU && (0, rU.jsx)("div", {
          className: "SettingBox ShaderPackSummary",
          children: (null === KU || void 0 === KU ? void 0 : KU.preset) === Ro && null === jU ? (0, rU.jsx)(SU, {
            stored: KU,
            ...ko
          }) : (0, rU.jsx)("div", {
            className: "ShaderPackStatus",
            children: CU("shaderPack:statusChecking")
          })
        }), (0, rU.jsx)(NU, {
          to: pU.Q,
          className: "ShaderPackBrowseLink",
          children: (0, rU.jsx)(RU.l, {
            className: "ShaderPackBrowseButton",
            children: CU("shaderPackListing:browse")
          })
        }), Vo && (0, rU.jsx)(XU, {
          pack: Vo,
          keptAside: null === Do,
          removeDisabled: tU || iU,
          pB: function() {
            return qo(null, (async () => {
              if (null === WU(KU)) return await (0, ZU.forgetOwnShaderPack)(), void aU(null);
              await (0, ZU.removeShaderPack)(), FU(null), yo(BU ? null : KU, null, GU)
            }))
          },
          paused: BU,
          ...ko
        }), (0, rU.jsx)(JU.b, {
          busy: tU || iU || LU,
          disabled: tU || iU || LU || !0 !== AU || BU,
          onFiles: oo
        })]
      })
    }
  },
  8055: (UU, oU, yU) => {
    yU.d(oU, {
      $: () => xU,
      B: () => pU,
      D: () => wU,
      F: () => GU,
      G: () => nU,
      H: () => QU,
      L: () => mU,
      M: () => tU,
      P: () => zU,
      Q: () => VU,
      S: () => vU,
      W: () => MU,
      Z: () => kU,
      d: () => KU,
      db: () => NU,
      f: () => OU,
      hb: () => FU,
      j: () => CU,
      jb: () => YU,
      k: () => hU,
      l: () => TU,
      o: () => AU,
      s: () => PU,
      w: () => HU,
      y: () => gU
    });
    var qU = yU(8060),
      RU = yU(183),
      DU = yU(5931);
    const VU = "/shader-packs",
      kU = `${VU}/publish`;

    function MU(UU) {
      return `${VU}/${encodeURIComponent(UU)}`
    }
    let ZU = null;

    function nU(UU) {
      ZU = UU
    }

    function TU() {
      return ZU
    }

    function hU() {
      ZU = null
    }

    function PU(UU) {
      return UU.playerHasRank("developer") || UU.playerHasRank("admin")
    }
    const pU = ["terrain", "water", "models", "sky", "sunShadows", "strict"],
      mU = {
        terrain: "shaderPackListing:filterTerrain",
        water: "shaderPackListing:filterWater",
        models: "shaderPackListing:filterModels",
        sky: "shaderPackListing:filterSky",
        sunShadows: "shaderPackListing:filterShadows",
        strict: "shaderPackListing:filterAllGames"
      };

    function CU(UU, oU) {
      return UU.withFeatures.includes(oU) ? "with" : UU.withoutFeatures.includes(oU) ? "without" : null
    }

    function wU(UU) {
      return null === UU ? "with" : "with" === UU ? "without" : null
    }

    function KU(UU) {
      return "with" === UU ? "only" : null === UU ? "include" : void 0
    }

    function FU(UU, oU) {
      const yU = CU(UU, oU),
        qU = UU => UU.filter((UU => UU !== oU));
      return {
        withFeatures: null === yU ? [...UU.withFeatures, oU] : qU(UU.withFeatures),
        withoutFeatures: "with" === yU ? [...UU.withoutFeatures, oU] : qU(UU.withoutFeatures)
      }
    }
    const eU = "section",
      lU = "sort",
      sU = "filters",
      rU = "q",
      aU = "banned",
      OU = "popular",
      JU = "strict";

    function GU(UU) {
      var oU, yU, RU;
      const VU = UU.get(eU),
        kU = (null !== (oU = UU.get(sU)) && void 0 !== oU ? oU : JU).split(","),
        MU = UU.get(aU);
      return {
        section: "favourites" === VU || "mine" === VU ? VU : "explore",
        sort: null !== (yU = qU.z.find((oU => oU === UU.get(lU)))) && void 0 !== yU ? yU : OU,
        withFeatures: pU.filter((UU => kU.includes(UU) && !kU.includes(`-${UU}`))),
        withoutFeatures: pU.filter((UU => kU.includes(`-${UU}`))),
        searchQuery: (null === (RU = UU.get(rU)) || void 0 === RU ? void 0 : RU.slice(0, qU.M)) || null,
        pageNumber: (0, DU.d)(UU.get(DU.c)),
        banned: "only" === MU ? "with" : "include" === MU ? null : "without"
      }
    }

    function YU(UU, oU) {
      var yU;
      const qU = bU(oU);
      (0, DU.e)(UU, eU, "explore" === oU.section ? null : oU.section), (0, DU.e)(UU, lU, oU.sort === OU ? null : oU.sort), (0, DU.e)(UU, sU, qU === JU ? null : qU), (0, DU.e)(UU, rU, oU.searchQuery), (0, DU.e)(UU, aU, null !== (yU = KU(oU.banned)) && void 0 !== yU ? yU : null), (0, DU.f)(UU, oU.pageNumber)
    }

    function QU(UU) {
      const oU = new URLSearchParams;
      return YU(oU, {
        section: "explore",
        sort: OU,
        withFeatures: "strict" === UU ? [UU] : [UU, "strict"],
        withoutFeatures: [],
        searchQuery: null,
        pageNumber: 1,
        banned: "without"
      }), `${VU}?${oU.toString()}`
    }

    function AU(UU) {
      return bU(UU) === JU
    }

    function HU(UU) {
      return null !== UU.searchQuery || "with" === UU.banned || bU(UU) !== JU
    }

    function bU(UU) {
      return pU.flatMap((oU => {
        const yU = CU(UU, oU);
        return "with" === yU ? [oU] : "without" === yU ? [`-${oU}`] : []
      })).join(",")
    }
    const xU = {
        popular: "shaderPackListing:sortPopular",
        updated: "shaderPackListing:sortUpdated",
        newest: "shaderPackListing:sortNewest"
      },
      NU = {
        forest: "shaderPackListing:viewForest",
        desert: "shaderPackListing:viewDesert",
        water: "shaderPackListing:viewWater",
        night: "shaderPackListing:viewNight",
        cave: "shaderPackListing:viewCave"
      };

    function zU(UU) {
      return Math.round(100 * Math.max(0, 1 - 1 / UU))
    }

    function vU(UU, oU, yU, RU) {
      const DU = [];
      UU.isBanned && DU.push({
        tone: "warning",
        text: RU("shaderPackListing:ownerBanned"),
        detail: null
      });
      const {
        pending: VU
      } = UU;
      if (null === UU.brokenError || VU && !VU.error || DU.push({
          tone: "warning",
          text: RU("shaderPackListing:ownerBroken"),
          detail: UU.brokenError
        }), null !== VU && void 0 !== VU && VU.error) DU.push({
        tone: "warning",
        text: RU(oU ? "shaderPackListing:ownerUpdateFailed" : "shaderPackListing:ownerFirstFailed"),
        detail: (0, qU.k)(VU.error) ? null : VU.error
      });
      else if (VU) {
        const UU = null === VU.renderNotBefore ? 0 : VU.renderNotBefore - yU,
          qU = String(Math.ceil(UU / 6e4)),
          kU = RU(oU ? UU > 0 ? "shaderPackListing:ownerUpdateWaiting" : "shaderPackListing:ownerUpdateSoon" : UU > 0 ? "shaderPackListing:ownerFirstWaiting" : "shaderPackListing:ownerFirstSoon", {
            minutes: qU
          });
        DU.push({
          tone: "info",
          text: kU,
          detail: null
        })
      }
      return UU.listed || DU.push({
        tone: "info",
        text: RU("shaderPackListing:ownerUnlisted"),
        detail: null
      }), DU
    }

    function tU(UU) {
      return Math.max(1, Math.round(UU / 1024))
    }

    function gU(UU, oU, yU) {
      return UU instanceof RU.b && UU.errorMessageForUser ? UU.errorMessageForUser : oU(yU)
    }
  },
  36215: (UU, oU, yU) => {
    yU.r(oU), yU.d(oU, {
      SHADER_PACK_PRESETS: () => DU,
      isShaderPackPreset: () => VU,
      loadShaderPackPreset: () => kU,
      toStoredPreset: () => MU,
      withCurrentPreset: () => ZU
    });
    var qU = yU(8111),
      RU = yU(8150);
    const DU = ["low", "high", "ultra"];

    function VU(UU) {
      return DU.includes(UU)
    }
    async function kU(UU) {
      const {
        PRESET_SOURCES: oU
      } = await yU.e(230).then((() => yU(36219)));
      return (0, qU.h)(oU[UU])
    }

    function MU(UU, oU, yU) {
      return {
        ...(0, RU.toStoredShaderPack)(UU, oU),
        preset: yU
      }
    }
    async function ZU(UU, oU) {
      if (!VU(UU.preset)) return UU;
      let yU;
      try {
        yU = MU(await kU(UU.preset), null, UU.preset)
      } catch (qU) {
        return console.error(`Failed to load shader pack preset ${UU.preset}`, qU), UU
      }
      return function(UU, oU) {
        const yU = Object.keys(UU.files);
        return JSON.stringify(UU.manifest) === JSON.stringify(oU.manifest) && yU.length === Object.keys(oU.files).length && yU.every((yU => Object.hasOwn(oU.files, yU) && UU.files[yU] === oU.files[yU]))
      }(UU, yU) ? UU : await (0, RU.replaceShaderPack)(UU, yU, oU) ? yU : (console.warn("Didn't update the shader pack preset: the stored pack changed or couldn't be written"), UU)
    }
  },
  8060: (UU, oU, yU) => {
    yU.d(oU, {
      B: () => kU,
      E: () => VU,
      F: () => qU,
      I: () => hU,
      M: () => nU,
      P: () => lU,
      T: () => TU,
      X: () => ZU,
      c: () => mU,
      d: () => wU,
      g: () => CU,
      h: () => PU,
      k: () => eU,
      l: () => pU,
      o: () => rU,
      q: () => MU,
      u: () => RU,
      y: () => sU,
      z: () => DU
    });
    const qU = ["forest", "desert", "water", "night", "cave"];
    const RU = {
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
      DU = ["popular", "updated", "newest"],
      VU = 3,
      kU = 32,
      MU = 300;

    function ZU(UU, oU) {
      return UU.slice(0, oU).replace(/[\uD800-\uDBFF]$/, "")
    }
    const nU = 64,
      TU = 512,
      hU = 18e5;

    function PU(UU) {
      const oU = UU,
        yU = null === oU || void 0 === oU ? void 0 : oU.files;
      return "number" === typeof(null === oU || void 0 === oU ? void 0 : oU.apiVersion) && "string" === typeof oU.name && (null === oU.author || "string" === typeof oU.author) && (void 0 === oU.keepCircleShadows || "boolean" === typeof oU.keepCircleShadows) && "object" === typeof yU && null !== yU && Object.values(yU).every((UU => "string" === typeof UU))
    }

    function pU(UU, oU) {
      return {
        apiVersion: oU.apiVersion,
        name: UU.name,
        author: UU.ownerName,
        description: UU.description || null,
        keepCircleShadows: !0 === oU.keepCircleShadows
      }
    }
    const mU = "Bloxdhub",
      CU = "https://bloxdhub.com/shaders";

    function wU(UU) {
      return `https://bloxdhub.com/workshop/${encodeURIComponent(UU)}`
    }
    const KU = "Screenshot generation failed.",
      FU = "Its screenshots couldn't be generated:";

    function eU(UU) {
      var oU;
      return UU === KU || null !== (oU = null === UU || void 0 === UU ? void 0 : UU.startsWith(FU)) && void 0 !== oU && oU
    }

    function lU(UU, oU) {
      return `shaderPacks/${UU}/${oU}.json`
    }

    function sU(UU, oU, yU, qU) {
      return null === oU.renderId ? rU(UU, oU.baselineVersion, yU, qU) : `${UU}/${function(UU,oU,yU,qU){return`shaderPacks/${UU}/${oU}/${yU}-${qU}.webp`}(oU.packId,oU.renderId,yU,qU)}`
    }

    function rU(UU, oU, yU, qU) {
      return `${UU}/${function(UU,oU,yU){return`shaderPacks/baseline/${UU}/${oU}-${yU}.webp`}(oU,yU,qU)}`
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);