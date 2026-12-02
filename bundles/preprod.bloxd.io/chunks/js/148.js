export const id = 148;
export const ids = [148];
export const modules = {
  44165: (VV, XV, PV) => {
    PV.r(XV), PV.d(XV, {
      ShaderPackCategory: () => xV
    });
    var tV = PV(70),
      pV = PV(1736),
      fV = PV(1338),
      IV = PV(112),
      SV = PV(8105),
      gV = PV(385),
      jV = PV(8130),
      ZV = PV(8123),
      cV = PV(4422),
      bV = PV(36203),
      kV = PV(4429),
      LV = PV(8043),
      TV = PV(6442),
      wV = PV(4786),
      nV = PV(6476),
      eV = PV(4397);
    const sV = ["none", ...bV.SHADER_PACK_PRESETS, "custom"];

    function YV(VV) {
      return null === VV ? "none" : (0, bV.isShaderPackPreset)(VV.preset) ? VV.preset : "custom"
    }

    function UV(VV, XV) {
      return VV ? "checking" : !1 === XV ? "noWebGpu" : "unchecked"
    }

    function CV(VV, XV) {
      const PV = (0, jV.storedPackOutcome)(VV, XV);
      return "none" !== PV.kind || "noCompiler" === PV.reason
    }
    var lV = PV(1452);
    const EV = {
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

    function OV(VV) {
      let {
        value: XV,
        onChange: PV,
        busy: tV,
        presetsDisabled: pV,
        onlyNone: fV,
        ownPackName: IV,
        t: SV
      } = VV;
      const gV = sV.map((VV => {
        const XV = EV[VV];
        return {
          value: VV,
          label: (0, lV.jsxs)(lV.Fragment, {
            children: [(0, lV.jsx)("span", {
              className: "ShaderPackChoiceTitle",
              children: SV(XV.title)
            }), (0, lV.jsx)("span", {
              className: "ShaderPackChoiceSubtitle",
              children: "custom" === VV && null !== IV ? (0, nV.i)(SV, "shaderPack:customSubtitlePack", {
                name: IV
              }) : SV(XV.subtitle)
            })]
          }),
          disabled: tV || fV && "none" !== VV || (0, bV.isShaderPackPreset)(VV) && pV
        }
      }));
      return (0, lV.jsx)(wV.d, {
        className: "ShaderPackChoices",
        options: gV,
        value: XV,
        onChange: PV,
        ariaLabel: SV("settingsMenu:shaderPack")
      })
    }
    var FV = PV(8087),
      KV = PV(1807),
      rV = PV(1799),
      WV = PV(24),
      dV = PV(1949),
      aV = PV(121);

    function iV() {
      const {
        gameState: VV
      } = (0, WV.k)(["gameState"]);
      return "landingPage" !== VV && "studio" !== VV
    }

    function zV() {
      const {
        pathname: VV,
        search: XV
      } = (0, KV.s)();
      return () => {
        (0, LV.E)(`${VV}${XV}`), (0, dV.d)()
      }
    }

    function uV(VV) {
      let {
        to: XV,
        className: PV,
        children: tV
      } = VV;
      const pV = iV(),
        fV = zV();
      return (0, lV.jsx)(rV.LinkPreserveSearch, {
        to: XV,
        className: PV,
        target: pV ? "_blank" : void 0,
        onClick: () => {
          pV || fV()
        },
        children: tV
      })
    }
    var vV = PV(1250),
      DV = PV.n(vV),
      BV = PV(4400),
      QV = PV(1596),
      oV = PV(8082);
    const hV = {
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
      qV = {
        failed: "shaderPack:statusFailedPreset",
        failedRecheck: "shaderPack:statusFailedRecheckPreset",
        unchecked: "shaderPack:statusUncheckedPreset",
        noWebGpu: "shaderPack:statusOffNoWebGpu"
      };

    function GV(VV, XV) {
      const PV = void 0 !== XV.preset ? qV[VV] : void 0;
      return void 0 !== PV ? PV : "failedRecheck" === VV && XV.listing ? "shaderPack:statusFailedRecheckListed" : hV[VV]
    }

    function JV(VV) {
      let {
        stored: XV,
        checking: PV,
        webGpuUsable: tV,
        changePending: pV,
        compiler: fV,
        t: IV
      } = VV;
      const SV = function(VV, XV, PV, tV, pV) {
          const fV = (0, jV.storedPackOutcome)(VV, pV);
          return "none" === fV.kind ? "noCompiler" === fV.reason ? XV ? "checking" : "noCompiler" : "presetOff" === fV.reason ? (0, jV.shaderPackNeedsCheck)(VV, pV) ? UV(XV, PV) : "failedRecheck" : "otherApiVersion" === fV.reason ? "wrongApiVersion" : "failed" : (0, eV.e)() ? "harnessBuild" : "blocked" === fV.kind ? (0, jV.shaderPackNeedsCheck)(VV, pV) ? UV(XV, PV) : "failedRecheck" : !1 === PV ? "offNoWebGpu" : tV ? "readyAfterReload" : "ready"
        }(XV, PV, tV, pV, fV),
        gV = "failed" === SV || "failedRecheck" === SV,
        ZV = gV || "wrongApiVersion" === SV || "noCompiler" === SV,
        cV = "ready" === SV || "readyAfterReload" === SV ? XV.validation.offInStrict : [];
      return (0, lV.jsxs)(lV.Fragment, {
        children: [(0, lV.jsxs)("div", {
          className: DV()("ShaderPackStatus", {
            Ready: "ready" === SV,
            Failed: ZV
          }),
          children: ["ready" === SV && (0, lV.jsx)(QV.e, {
            name: "circle-check"
          }), ZV && (0, lV.jsx)(QV.e, {
            name: "triangle-exclamation"
          }), "harnessBuild" === SV ? (0, eV.c)() : IV(GV(SV, XV), {
            packVersion: String(XV.manifest.apiVersion),
            version: String(BV.c)
          })]
        }), gV && (0, lV.jsx)(oV.e, {
          diagnostics: XV.validation.errors,
          more: XV.validation.moreErrors,
          t: IV
        }), cV.length > 0 && (0, lV.jsxs)(lV.Fragment, {
          children: [(0, lV.jsxs)("div", {
            className: "ShaderPackStatus OffInStrict",
            children: [(0, lV.jsx)(QV.e, {
              name: "triangle-exclamation"
            }), IV("shaderPack:offInStrict")]
          }), (0, lV.jsx)(oV.e, {
            diagnostics: cV,
            t: IV
          })]
        })]
      })
    }
    var NV = PV(1763),
      RV = PV(811);

    function MV(VV) {
      let {
        pack: XV,
        keptAside: PV,
        removeDisabled: tV,
        rG: fV,
        paused: IV,
        t: SV,
        ...gV
      } = VV;
      const {
        name: jV,
        author: ZV,
        description: cV
      } = XV.manifest;
      return (0, lV.jsxs)("div", {
        className: DV()("SettingBox ShaderPackSummary", {
          KeptAside: PV
        }),
        children: [(0, lV.jsxs)("div", {
          className: "ShaderPackSummaryHeader",
          children: [(0, lV.jsxs)("div", {
            children: [(0, lV.jsx)("div", {
              className: "ShaderPackName",
              children: jV
            }), ZV && (0, lV.jsx)("div", {
              className: "ShaderPackAuthor",
              children: (0, nV.i)(SV, "shaderPack:byAuthor", {
                author: ZV
              })
            }), cV && (0, lV.jsx)("div", {
              className: "ShaderPackDescription",
              children: cV
            }), XV.listing && (0, lV.jsx)("div", {
              className: "ShaderPackAuthor",
              children: (0, lV.jsx)(uV, {
                to: (0, LV.W)(XV.listing.packId),
                className: "ShaderPackListingLink",
                children: SV("shaderPackListing:openPackPage")
              })
            })]
          }), (0, lV.jsx)(pV.K, {
            disabled: tV,
            onClick: fV,
            children: SV("shaderPack:removePack")
          })]
        }), !PV && !IV && (0, lV.jsx)(JV, {
          stored: XV,
          t: SV,
          ...gV
        })]
      })
    }
    const AV = {
      none: "settings.shader_pack_preset.none",
      low: "settings.shader_pack_preset.low",
      high: "settings.shader_pack_preset.high",
      ultra: "settings.shader_pack_preset.ultra",
      custom: "settings.shader_pack_preset.custom"
    };

    function yV(VV) {
      return null !== VV && void 0 === VV.preset ? VV : null
    }

    function xV(VV) {
      var XV;
      let {
        setApplySettingsCallback: PV
      } = VV;
      const {
        t: wV
      } = (0, fV.F)(), nV = function() {
        const VV = iV(),
          XV = zV(),
          PV = (0, rV.useNavigatePreserveSearch)();
        return tV => {
          VV ? window.open(aV.currentUrl.mergeSearchParamsInto(tV), "_blank", "noopener") : (XV(), PV(tV))
        }
      }(), [eV, sV] = (0, tV.useState)(null), [UV, EV] = (0, tV.useState)(null), [KV, WV] = (0, tV.useState)(null), [dV, vV] = (0, tV.useState)(null), [DV] = (0, tV.useState)(gV.k), [BV, QV] = (0, tV.useState)(!0), [oV, hV] = (0, tV.useState)(!1), qV = (0, RV.d)(), [GV, xV] = (0, tV.useState)(null), {
        loading: HV,
        error: mV,
        setError: VX,
        onFiles: XX
      } = (0, FV.g)((async VV => {
        const XV = await (0, SV.loadPageShaderPackCompiler)();
        if (!XV) return void VX(wV("shaderPack:compilerUnavailable"));
        WV(XV);
        const PV = (0, jV.toStoredShaderPack)(VV, await (0, ZV.h)(XV, VV.files));
        (0, kV.noteShaderPackChosen)(), await (0, jV.saveShaderPack)(PV, XV) ? (EV(null), sV(PV), PX(eV, PV, XV)) : VX(wV("shaderPack:saveFailed"))
      }));

      function PX(VV, XV, tV) {
        (function(VV, XV, PV, tV) {
          return PV || CV(VV, tV) || CV(XV, tV)
        })(VV, XV, (0, jV.isShaderPackChangePending)(), tV) && ((0, jV.markShaderPackChangePending)(), PV((() => TV.j)))
      }
      async function tX(VV, XV) {
        QV(!0), xV(VV), VX(null), (0, kV.noteShaderPackChosen)();
        try {
          await XV()
        } catch (PV) {
          console.error("Failed to change the shader pack", PV), VX(wV("shaderPack:unexpectedError"))
        } finally {
          QV(!1), xV(null)
        }
      }(0, tV.useEffect)((() => {
        let VV = !1;
        return async function() {
          const XV = (0, IV.hasUsableWebGpuAdapter)(),
            [PV, tV] = await Promise.all([(0, cV.f)(), (0, jV.loadOwnShaderPack)()]);
          if (VV) return;
          sV(PV), EV(tV), hV(!0), QV(!1);
          const pV = null !== PV ? (0, SV.loadPageShaderPackCompiler)() : null,
            fV = await XV;
          if (VV) return;
          vV(fV);
          const gV = await pV;
          if (VV) return;
          if (WV(gV), null === PV || null === gV) return;
          const kV = await (0, bV.withCurrentPreset)(PV, gV),
            LV = fV && !(0, RV.d)() && (0, jV.shaderPackNeedsCheck)(kV, gV) ? await (0, ZV.d)(kV, gV) : kV;
          VV || LV === PV || sV((VV => VV === PV ? LV : VV))
        }().catch((XV => {
          console.error("Failed to load the stored shader pack", XV), VV || VX(wV("shaderPack:unexpectedError"))
        })).finally((() => {
          VV || (QV(!1), hV(!1))
        })), () => {
          VV = !0
        }
      }), []);
      const pX = null !== GV && void 0 !== GV ? GV : BV ? null : YV(eV),
        fX = yV(eV),
        IX = null !== fX && void 0 !== fX ? fX : UV,
        SX = {
          checking: oV,
          webGpuUsable: dV,
          changePending: (0, jV.isShaderPackChangePending)(),
          compiler: KV,
          t: wV
        };
      return (0, lV.jsxs)("div", {
        className: "ShaderPackCategory SettingsMenuRightInner",
        children: [(0, lV.jsx)("div", {
          className: "ShaderPackIntro",
          children: wV("shaderPack:intro")
        }), (0, lV.jsx)(OV, {
          value: pX,
          onChange: function(VV) {
            const XV = YV(eV);
            VV !== XV && ("custom" === VV && null === UV || (0, NV.reportAnalyticsClick)({
              id: AV[VV],
              value: XV
            }), "custom" !== VV ? function(VV) {
              tX(VV, (async () => {
                let XV = KV,
                  PV = null;
                if ("none" !== VV) {
                  if (XV = await (0, SV.loadPageShaderPackCompiler)(), !XV) return void VX(wV("shaderPack:compilerUnavailable"));
                  WV(XV);
                  const tV = await (0, bV.loadShaderPackPreset)(VV);
                  PV = (0, bV.toStoredPreset)(tV, await (0, ZV.h)(XV, tV.files), VV)
                }
                if (!await (0, jV.switchShaderPack)(PV, XV)) return void VX(wV("shaderPack:saveFailed"));
                const tV = yV(eV);
                null !== tV && EV(tV), sV(PV), PX(qV ? null : eV, PV, XV)
              }))
            }(VV) : null !== UV ? tX("custom", (async () => {
              const VV = null !== KV && void 0 !== KV ? KV : await (0, SV.loadPageShaderPackCompiler)();
              WV(VV);
              const XV = await (0, jV.restoreOwnShaderPack)(VV);
              if (null !== XV) {
                if (EV(null), sV(XV), PX(eV, XV, VV), dV && null !== VV && (0, jV.shaderPackNeedsCheck)(XV, VV)) {
                  hV(!0);
                  try {
                    const PV = await (0, ZV.d)(XV, VV);
                    sV((VV => VV === XV ? PV : VV))
                  } finally {
                    hV(!1)
                  }
                }
              } else VX(wV("shaderPack:saveFailed"))
            })) : nV(LV.R))
          },
          busy: BV || HV,
          presetsDisabled: oV || !0 !== dV,
          onlyNone: qV,
          ownPackName: null !== (XV = null === IX || void 0 === IX ? void 0 : IX.manifest.name) && void 0 !== XV ? XV : null,
          t: wV
        }), qV ? (0, lV.jsx)("div", {
          className: "SettingsBoxWarning",
          children: wV(null !== eV ? "shaderPack:pausedOnIosKept" : "shaderPack:pausedOnIos")
        }) : !1 === dV && (0, lV.jsx)("div", {
          className: "SettingsBoxWarning",
          children: wV(DV ? "shaderPack:needsWebGpuDisabledUntilRestart" : "shaderPack:needsWebGpu")
        }), null !== mV && (0, lV.jsxs)("div", {
          className: "ShaderPackCategoryError",
          children: [wV("general:error"), ": ", mV]
        }), (0, bV.isShaderPackPreset)(pX) && !qV && (0, lV.jsx)("div", {
          className: "SettingBox ShaderPackSummary",
          children: (null === eV || void 0 === eV ? void 0 : eV.preset) === pX && null === GV ? (0, lV.jsx)(JV, {
            stored: eV,
            ...SX
          }) : (0, lV.jsx)("div", {
            className: "ShaderPackStatus",
            children: wV("shaderPack:statusChecking")
          })
        }), (0, lV.jsx)(uV, {
          to: LV.R,
          className: "ShaderPackBrowseLink",
          children: (0, lV.jsx)(pV.k, {
            className: "ShaderPackBrowseButton",
            children: wV("shaderPackListing:browse")
          })
        }), IX && (0, lV.jsx)(MV, {
          pack: IX,
          keptAside: null === fX,
          removeDisabled: BV || HV,
          rG: function() {
            return tX(null, (async () => {
              if (null === yV(eV)) return await (0, jV.forgetOwnShaderPack)(), void EV(null);
              await (0, jV.removeShaderPack)(), sV(null), PX(qV ? null : eV, null, KV)
            }))
          },
          paused: qV,
          ...SX
        }), (0, lV.jsx)(FV.d, {
          busy: BV || HV || oV,
          disabled: BV || HV || oV || !0 !== dV || qV,
          onFiles: XX
        })]
      })
    }
  },
  8043: (VV, XV, PV) => {
    PV.d(XV, {
      A: () => nV,
      D: () => KV,
      E: () => ZV,
      F: () => WV,
      I: () => TV,
      L: () => BV,
      P: () => vV,
      R: () => IV,
      S: () => DV,
      W: () => gV,
      Y: () => SV,
      ab: () => zV,
      db: () => uV,
      e: () => eV,
      f: () => OV,
      fb: () => sV,
      g: () => wV,
      h: () => bV,
      jb: () => rV,
      l: () => cV,
      n: () => dV,
      q: () => kV,
      t: () => aV,
      v: () => QV,
      y: () => LV
    });
    var tV = PV(8046),
      pV = PV(185),
      fV = PV(5878);
    const IV = "/shader-packs",
      SV = `${IV}/publish`;

    function gV(VV) {
      return `${IV}/${encodeURIComponent(VV)}`
    }
    let jV = null;

    function ZV(VV) {
      jV = VV
    }

    function cV() {
      return jV
    }

    function bV() {
      jV = null
    }

    function kV(VV) {
      return VV.playerHasRank("developer") || VV.playerHasRank("admin")
    }
    const LV = ["terrain", "water", "models", "sky", "sunShadows", "strict"],
      TV = {
        terrain: "shaderPackListing:filterTerrain",
        water: "shaderPackListing:filterWater",
        models: "shaderPackListing:filterModels",
        sky: "shaderPackListing:filterSky",
        sunShadows: "shaderPackListing:filterShadows",
        strict: "shaderPackListing:filterAllGames"
      };

    function wV(VV, XV) {
      return VV.withFeatures.includes(XV) ? "with" : VV.withoutFeatures.includes(XV) ? "without" : null
    }

    function nV(VV) {
      return null === VV ? "with" : "with" === VV ? "without" : null
    }

    function eV(VV) {
      return "with" === VV ? "only" : null === VV ? "include" : void 0
    }

    function sV(VV, XV) {
      const PV = wV(VV, XV),
        tV = VV => VV.filter((VV => VV !== XV));
      return {
        withFeatures: null === PV ? [...VV.withFeatures, XV] : tV(VV.withFeatures),
        withoutFeatures: "with" === PV ? [...VV.withoutFeatures, XV] : tV(VV.withoutFeatures)
      }
    }
    const YV = "section",
      UV = "sort",
      CV = "filters",
      lV = "q",
      EV = "banned",
      OV = "popular",
      FV = "strict";

    function KV(VV) {
      var XV, PV, pV;
      const IV = VV.get(YV),
        SV = (null !== (XV = VV.get(CV)) && void 0 !== XV ? XV : FV).split(","),
        gV = VV.get(EV);
      return {
        section: "favourites" === IV || "mine" === IV ? IV : "explore",
        sort: null !== (PV = tV.B.find((XV => XV === VV.get(UV)))) && void 0 !== PV ? PV : OV,
        withFeatures: LV.filter((VV => SV.includes(VV) && !SV.includes(`-${VV}`))),
        withoutFeatures: LV.filter((VV => SV.includes(`-${VV}`))),
        searchQuery: (null === (pV = VV.get(lV)) || void 0 === pV ? void 0 : pV.slice(0, tV.N)) || null,
        pageNumber: (0, fV.d)(VV.get(fV.b)),
        banned: "only" === gV ? "with" : "include" === gV ? null : "without"
      }
    }

    function rV(VV, XV) {
      var PV;
      const tV = iV(XV);
      (0, fV.f)(VV, YV, "explore" === XV.section ? null : XV.section), (0, fV.f)(VV, UV, XV.sort === OV ? null : XV.sort), (0, fV.f)(VV, CV, tV === FV ? null : tV), (0, fV.f)(VV, lV, XV.searchQuery), (0, fV.f)(VV, EV, null !== (PV = eV(XV.banned)) && void 0 !== PV ? PV : null), (0, fV.g)(VV, XV.pageNumber)
    }

    function WV(VV) {
      const XV = new URLSearchParams;
      return rV(XV, {
        section: "explore",
        sort: OV,
        withFeatures: "strict" === VV ? [VV] : [VV, "strict"],
        withoutFeatures: [],
        searchQuery: null,
        pageNumber: 1,
        banned: "without"
      }), `${IV}?${XV.toString()}`
    }

    function dV(VV) {
      return iV(VV) === FV
    }

    function aV(VV) {
      return null !== VV.searchQuery || "with" === VV.banned || iV(VV) !== FV
    }

    function iV(VV) {
      return LV.flatMap((XV => {
        const PV = wV(VV, XV);
        return "with" === PV ? [XV] : "without" === PV ? [`-${XV}`] : []
      })).join(",")
    }
    const zV = {
        popular: "shaderPackListing:sortPopular",
        updated: "shaderPackListing:sortUpdated",
        newest: "shaderPackListing:sortNewest"
      },
      uV = {
        forest: "shaderPackListing:viewForest",
        desert: "shaderPackListing:viewDesert",
        water: "shaderPackListing:viewWater",
        night: "shaderPackListing:viewNight",
        cave: "shaderPackListing:viewCave"
      };

    function vV(VV) {
      return Math.round(100 * Math.max(0, 1 - 1 / VV))
    }

    function DV(VV, XV, PV, pV) {
      const fV = [];
      VV.isBanned && fV.push({
        tone: "warning",
        text: pV("shaderPackListing:ownerBanned"),
        detail: null
      });
      const {
        pending: IV
      } = VV;
      if (null === VV.brokenError || IV && !IV.error || fV.push({
          tone: "warning",
          text: pV("shaderPackListing:ownerBroken"),
          detail: VV.brokenError
        }), null !== IV && void 0 !== IV && IV.error) fV.push({
        tone: "warning",
        text: pV(XV ? "shaderPackListing:ownerUpdateFailed" : "shaderPackListing:ownerFirstFailed"),
        detail: (0, tV.m)(IV.error) ? null : IV.error
      });
      else if (IV) {
        const VV = null === IV.renderNotBefore ? 0 : IV.renderNotBefore - PV,
          tV = String(Math.ceil(VV / 6e4)),
          SV = pV(XV ? VV > 0 ? "shaderPackListing:ownerUpdateWaiting" : "shaderPackListing:ownerUpdateSoon" : VV > 0 ? "shaderPackListing:ownerFirstWaiting" : "shaderPackListing:ownerFirstSoon", {
            minutes: tV
          });
        fV.push({
          tone: "info",
          text: SV,
          detail: null
        })
      }
      return VV.listed || fV.push({
        tone: "info",
        text: pV("shaderPackListing:ownerUnlisted"),
        detail: null
      }), fV
    }

    function BV(VV) {
      return Math.max(1, Math.round(VV / 1024))
    }

    function QV(VV, XV, PV) {
      return VV instanceof pV.e && VV.errorMessageForUser ? VV.errorMessageForUser : XV(PV)
    }
  },
  36203: (VV, XV, PV) => {
    PV.r(XV), PV.d(XV, {
      SHADER_PACK_PRESETS: () => fV,
      isShaderPackPreset: () => IV,
      loadShaderPackPreset: () => SV,
      toStoredPreset: () => gV,
      withCurrentPreset: () => jV
    });
    var tV = PV(8096),
      pV = PV(8130);
    const fV = ["low", "high", "ultra"];

    function IV(VV) {
      return fV.includes(VV)
    }
    async function SV(VV) {
      const {
        PRESET_SOURCES: XV
      } = await PV.e(227).then((() => PV(36211)));
      return (0, tV.f)(XV[VV])
    }

    function gV(VV, XV, PV) {
      return {
        ...(0, pV.toStoredShaderPack)(VV, XV),
        preset: PV
      }
    }
    async function jV(VV, XV) {
      if (!IV(VV.preset)) return VV;
      let PV;
      try {
        PV = gV(await SV(VV.preset), null, VV.preset)
      } catch (tV) {
        return console.error(`Failed to load shader pack preset ${VV.preset}`, tV), VV
      }
      return function(VV, XV) {
        const PV = Object.keys(VV.files);
        return JSON.stringify(VV.manifest) === JSON.stringify(XV.manifest) && PV.length === Object.keys(XV.files).length && PV.every((PV => Object.hasOwn(XV.files, PV) && VV.files[PV] === XV.files[PV]))
      }(VV, PV) ? VV : await (0, pV.replaceShaderPack)(VV, PV, XV) ? PV : (console.warn("Didn't update the shader pack preset: the stored pack changed or couldn't be written"), VV)
    }
  },
  8046: (VV, XV, PV) => {
    PV.d(XV, {
      B: () => fV,
      C: () => SV,
      E: () => IV,
      F: () => tV,
      J: () => bV,
      N: () => ZV,
      R: () => YV,
      U: () => cV,
      Y: () => jV,
      b: () => LV,
      f: () => wV,
      h: () => TV,
      i: () => kV,
      m: () => sV,
      o: () => CV,
      q: () => gV,
      u: () => pV,
      x: () => UV
    });
    const tV = ["forest", "desert", "water", "night", "cave"];
    const pV = {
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
      fV = ["popular", "updated", "newest"],
      IV = 3,
      SV = 32,
      gV = 300;

    function jV(VV, XV) {
      return VV.slice(0, XV).replace(/[\uD800-\uDBFF]$/, "")
    }
    const ZV = 64,
      cV = 512,
      bV = 18e5;

    function kV(VV) {
      const XV = VV,
        PV = null === XV || void 0 === XV ? void 0 : XV.files;
      return "number" === typeof(null === XV || void 0 === XV ? void 0 : XV.apiVersion) && "string" === typeof XV.name && (null === XV.author || "string" === typeof XV.author) && (void 0 === XV.keepCircleShadows || "boolean" === typeof XV.keepCircleShadows) && "object" === typeof PV && null !== PV && Object.values(PV).every((VV => "string" === typeof VV))
    }
    const LV = "Bloxdhub",
      TV = "https://bloxdhub.com/shaders";

    function wV(VV) {
      return `https://bloxdhub.com/workshop/${encodeURIComponent(VV)}`
    }
    const nV = "Screenshot generation failed.",
      eV = "Its screenshots couldn't be generated:";

    function sV(VV) {
      var XV;
      return VV === nV || null !== (XV = null === VV || void 0 === VV ? void 0 : VV.startsWith(eV)) && void 0 !== XV && XV
    }

    function YV(VV, XV) {
      return `shaderPacks/${VV}/${XV}.json`
    }

    function UV(VV, XV, PV, tV) {
      return null === XV.renderId ? CV(VV, XV.baselineVersion, PV, tV) : `${VV}/${function(VV,XV,PV,tV){return`shaderPacks/${VV}/${XV}/${PV}-${tV}.webp`}(XV.packId,XV.renderId,PV,tV)}`
    }

    function CV(VV, XV, PV, tV) {
      return `${VV}/${function(VV,XV,PV){return`shaderPacks/baseline/${VV}/${XV}-${PV}.webp`}(XV,PV,tV)}`
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);