export const id = 140;
export const ids = [140];
export const modules = {
  44599: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => Lw
    });
    var Fw = Uw(9659),
      Dw = Uw(5074),
      uw = Uw(8007),
      jw = Uw(44606),
      pw = Uw(1428);
    const ow = {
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

    function Lw(ww) {
      let {
        value: Pw,
        onChange: Uw,
        busy: Lw,
        presetsDisabled: Kw,
        onlyNone: tw,
        ownPackName: ew,
        t: Qw
      } = ww;
      const hw = jw.e.map((ww => {
        const Pw = ow[ww];
        return {
          value: ww,
          label: (0, pw.jsxs)(pw.Fragment, {
            children: [(0, pw.jsx)("span", {
              className: "ShaderPackChoiceTitle",
              children: Qw(Pw.title)
            }), (0, pw.jsx)("span", {
              className: "ShaderPackChoiceSubtitle",
              children: "custom" === ww && null !== ew ? (0, uw.j)(Qw, "shaderPack:customSubtitlePack", {
                name: ew
              }) : Qw(Pw.subtitle)
            })]
          }),
          disabled: Lw || tw && "none" !== ww || (0, Fw.isShaderPackPreset)(ww) && Kw
        }
      }));
      return (0, pw.jsx)(Dw.c, {
        className: "ShaderPackChoices",
        options: hw,
        value: Pw,
        onChange: Uw,
        ariaLabel: Qw("settingsMenu:shaderPack")
      })
    }
  },
  9616: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => pw,
      i: () => ow
    });
    var Fw = Uw(1853),
      Dw = Uw(8007),
      uw = Uw(1428);
    const jw = {
      strict: "shaderPack:variantStrict",
      nonStrict: "shaderPack:variantNonStrict",
      terrain: "shaderPack:variantTerrain",
      liquid: "shaderPack:variantLiquid",
      model: "shaderPack:variantModel",
      sky: "shaderPack:variantSky"
    };

    function pw(ww) {
      let {
        diagnostics: Pw,
        more: Uw = 0,
        t: Fw
      } = ww;
      return (0, uw.jsxs)("ul", {
        className: "ShaderPackDiagnostics",
        children: [Pw.map(((ww, Pw) => {
          const Uw = (0, Dw.g)(ww),
            pw = function(ww, Pw) {
              const Uw = (0, Dw.c)(null !== ww && void 0 !== ww ? ww : []);
              if (0 === Uw.length) return null;
              return Uw.map((ww => ww.map((ww => Pw(jw[ww]))).join(", "))).join("; ")
            }(ww.variants, Fw);
          return (0, uw.jsxs)("li", {
            children: [Uw && (0, uw.jsx)("span", {
              className: "ShaderPackDiagnosticLocation",
              children: Uw
            }), ww.message, pw && (0, uw.jsx)("span", {
              className: "ShaderPackDiagnosticVariants",
              children: Fw("shaderPack:onlyIn", {
                variants: pw
              })
            })]
          }, Pw)
        })), Uw > 0 && (0, uw.jsx)("li", {
          children: Fw("shaderPack:moreErrors", {
            count: String(Uw)
          })
        })]
      })
    }

    function ow(ww) {
      let {
        className: Pw,
        label: Uw,
        diagnostics: Dw,
        t: jw
      } = ww;
      return 0 === Dw.length ? null : (0, uw.jsxs)(uw.Fragment, {
        children: [(0, uw.jsxs)("div", {
          className: Pw,
          children: [(0, uw.jsx)(Fw.b, {
            name: "triangle-exclamation"
          }), " ", jw(Uw)]
        }), (0, uw.jsx)(pw, {
          diagnostics: Dw,
          t: jw
        })]
      })
    }
  },
  9624: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => Ew,
      g: () => Zw
    });
    var Fw = Uw(76),
      Dw = Uw(1390),
      uw = Uw.n(Dw),
      jw = Uw(7963),
      pw = Uw(1951),
      ow = Uw(1853),
      Lw = Uw(1527),
      Kw = Uw(9632),
      tw = Uw(6067),
      ew = Uw(8007),
      Qw = Uw(8010),
      hw = Uw(1428);

    function Ew(ww) {
      let {
        busy: Pw,
        disabled: Uw,
        onFiles: Fw,
        footer: Dw
      } = ww;
      const {
        t: Kw
      } = (0, Lw.F)(), {
        getRootProps: tw,
        getInputProps: ew,
        isDragActive: Ew,
        open: Zw
      } = (0, jw.b)({
        onDrop: Fw,
        noClick: !0,
        noKeyboard: !0,
        useFsAccessApi: !1,
        disabled: Uw
      });
      return (0, hw.jsxs)("div", {
        ...tw({
          className: uw()("ShaderPackDropZone", {
            ActiveDrag: Ew,
            Disabled: Uw
          })
        }),
        children: [(0, hw.jsx)("input", {
          ...ew({
            webkitdirectory: "true"
          })
        }), (0, hw.jsxs)("div", {
          className: "ShaderPackDropZoneBody",
          children: [Pw && (0, hw.jsx)(pw.d, {}), !Pw && (0, hw.jsxs)(hw.Fragment, {
            children: [(0, hw.jsx)("div", {
              className: "ShaderPackDropZoneIcon",
              children: (0, hw.jsx)(ow.b, {
                name: "up-from-bracket"
              })
            }), (0, hw.jsx)("div", {
              className: "ShaderPackDropZoneInstructions",
              children: Kw((0, Qw.h)() ? "shaderPack:dropHere" : "shaderPack:chooseZipInstructions")
            }), (0, hw.jsx)(Qw.e, {
              disabled: Uw,
              openFolderPicker: Zw,
              onFiles: Fw
            })]
          })]
        }), Dw && (0, hw.jsx)("div", {
          className: "ShaderPackDropZoneFooter",
          onDrop: ww => {
            ww.preventDefault()
          },
          children: Dw
        })]
      })
    }

    function Zw(ww) {
      const {
        t: Pw
      } = (0, Lw.F)(), [Uw, Dw] = (0, Fw.useState)(!1), [uw, jw] = (0, Fw.useState)(null), pw = (0, Fw.useRef)(!1);
      return {
        loading: Uw,
        error: uw,
        setError: jw,
        onFiles: async function(Uw) {
          if (!pw.current) {
            pw.current = !0, Dw(!0), jw(null);
            try {
              await ww(await (0, Kw.c)(Uw))
            } catch (Fw) {
              Fw instanceof tw.c ? jw((0, ew.j)(Pw, Fw.translationKey, Fw.params)) : (console.error("Failed to load the shader pack", Fw), jw(Pw("shaderPack:unexpectedError")))
            } finally {
              pw.current = !1, Dw(!1)
            }
          }
        }
      }
    }
  },
  44609: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => gw,
      i: () => Ww
    });
    var Fw = Uw(76),
      Dw = Uw(2030),
      uw = Uw(2014),
      jw = Uw(18),
      pw = Uw(2629),
      ow = Uw(2162),
      Lw = Uw(142),
      Kw = Uw(127),
      tw = Uw(39059),
      ew = Uw(7875),
      Qw = Uw(1428);

    function hw() {
      const {
        gameState: ww
      } = (0, jw.p)(["gameState"]);
      return "landingPage" === ww || "studio" === ww ? "inPlace" : Kw.featureFlags.isOwnTopLevelSite ? "newTab" : "leaveGame"
    }

    function Ew() {
      const {
        pathname: ww,
        search: Pw
      } = (0, Dw.t)();
      return function() {
        let Uw = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : `${ww}${Pw}`;
        (0, ew.N)(Uw), (0, ow.i)()
      }
    }

    function Zw(ww) {
      const Pw = Ew(),
        Uw = (0, uw.useNavigatePreserveSearch)(),
        Dw = (0, Fw.useRef)(!1);
      return Fw => {
        if ("newTab" !== ww) return "inPlace" === ww ? (Pw(), void Uw(Fw)) : void(Dw.current || (Dw.current = !0, async function() {
          const ww = "shaderPackListing:leaveGameToBrowse";
          return pw.gameBridge.latest("connectedGame").replay ? (0, tw.b)(ww) : (0, tw.d)(ww)
        }().then((ww => {
          ww && (Pw("/"), Uw(Fw))
        })).finally((() => {
          Dw.current = !1
        }))));
        window.open(Lw.currentUrl.mergeSearchParamsInto(Fw), "_blank", "noopener")
      }
    }

    function gw(ww) {
      let {
        to: Pw,
        className: Uw,
        children: Fw
      } = ww;
      const Dw = hw(),
        jw = Ew(),
        pw = Zw(Dw);
      return "leaveGame" === Dw ? (0, Qw.jsx)("a", {
        className: Uw,
        role: "link",
        tabIndex: 0,
        "data-pad-focusable": !0,
        onClick: () => {
          pw(Pw)
        },
        onKeyDown: ww => {
          "Enter" === ww.key && ww.target === ww.currentTarget && (ww.preventDefault(), pw(Pw))
        },
        children: Fw
      }) : (0, Qw.jsx)(uw.LinkPreserveSearch, {
        to: Pw,
        className: Uw,
        target: "newTab" === Dw ? "_blank" : void 0,
        onClick: () => {
          "inPlace" === Dw && jw()
        },
        children: Fw
      })
    }

    function Ww() {
      return Zw(hw())
    }
  },
  44621: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => tw
    });
    var Fw = Uw(1390),
      Dw = Uw.n(Fw),
      uw = Uw(1943),
      jw = Uw(7875),
      pw = Uw(8007),
      ow = Uw(44609),
      Lw = Uw(44618),
      Kw = Uw(1428);

    function tw(ww) {
      let {
        pack: Pw,
        keptAside: Uw,
        removeDisabled: Fw,
        mG: tw,
        paused: ew,
        t: Qw,
        ...hw
      } = ww;
      const {
        name: Ew,
        author: Zw,
        description: gw
      } = Pw.manifest;
      return (0, Kw.jsxs)("div", {
        className: Dw()("SettingBox ShaderPackSummary", {
          KeptAside: Uw
        }),
        children: [(0, Kw.jsxs)("div", {
          className: "ShaderPackSummaryHeader",
          children: [(0, Kw.jsxs)("div", {
            children: [(0, Kw.jsx)("div", {
              className: "ShaderPackName",
              children: Ew
            }), Zw && (0, Kw.jsx)("div", {
              className: "ShaderPackAuthor",
              children: (0, pw.j)(Qw, "shaderPack:byAuthor", {
                author: Zw
              })
            }), gw && (0, Kw.jsx)("div", {
              className: "ShaderPackDescription",
              children: gw
            }), Pw.listing && (0, Kw.jsx)("div", {
              className: "ShaderPackAuthor",
              children: (0, Kw.jsx)(ow.e, {
                to: (0, jw.eb)(Pw.listing.packId),
                className: "ShaderPackListingLink",
                children: Qw("shaderPackListing:openPackPage")
              })
            })]
          }), (0, Kw.jsx)(uw.T, {
            disabled: Fw,
            onClick: tw,
            children: Qw("shaderPack:removePack")
          })]
        }), !Uw && !ew && (0, Kw.jsx)(Lw.e, {
          stored: Pw,
          t: Qw,
          ...hw
        })]
      })
    }
  },
  44618: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => Ew
    });
    Uw(76);
    var Fw = Uw(1390),
      Dw = Uw.n(Fw),
      uw = Uw(5732),
      jw = Uw(1853),
      pw = Uw(5692),
      ow = Uw(9657),
      Lw = Uw(9616),
      Kw = Uw(44606),
      tw = Uw(1428);
    const ew = {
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
      Qw = {
        failed: "shaderPack:statusFailedPreset",
        failedRecheck: "shaderPack:statusFailedRecheckPreset",
        unchecked: "shaderPack:statusUncheckedPreset",
        noWebGpu: "shaderPack:statusOffNoWebGpu"
      };

    function hw(ww, Pw, Uw) {
      const Fw = void 0 !== Pw.preset ? Qw[ww] : void 0;
      return void 0 !== Fw ? Fw : "failed" === ww && Uw ? "shaderPack:notThisBrowser" : "failedRecheck" === ww && Pw.listing ? "shaderPack:statusFailedRecheckListed" : ew[ww]
    }

    function Ew(ww) {
      var Pw, Uw;
      let {
        stored: Fw,
        checking: ew,
        webGpuUsable: Qw,
        changePending: Ew,
        compiler: Zw,
        t: gw
      } = ww;
      const Ww = (0, Kw.q)(Fw, ew, Qw, Ew, Zw),
        nw = "failed" === Ww || "failedRecheck" === Ww,
        sw = nw || "wrongApiVersion" === Ww || "noCompiler" === Ww,
        aw = "ready" === Ww || "readyAfterReload" === Ww,
        Aw = aw ? Fw.validation.offInStrict : [],
        lw = nw ? (0, ow.e)(Fw.validation) : null,
        dw = null !== (Pw = null === lw || void 0 === lw ? void 0 : lw.warnings) && void 0 !== Pw ? Pw : aw && null !== (Uw = Fw.validation.warnings) && void 0 !== Uw ? Uw : [];
      return (0, tw.jsxs)(tw.Fragment, {
        children: [(0, tw.jsxs)("div", {
          className: Dw()("ShaderPackStatus", {
            Ready: "ready" === Ww,
            Failed: sw
          }),
          children: ["ready" === Ww && (0, tw.jsx)(jw.b, {
            name: "circle-check"
          }), sw && (0, tw.jsx)(jw.b, {
            name: "triangle-exclamation"
          }), "harnessBuild" === Ww ? (0, pw.g)() : gw(hw(Ww, Fw, !0 === (null === lw || void 0 === lw ? void 0 : lw.forWarnings)), {
            packVersion: String(Fw.manifest.apiVersion),
            version: String(uw.d)
          })]
        }), lw && (0, tw.jsx)(Lw.e, {
          diagnostics: lw.errors,
          more: Fw.validation.moreErrors,
          t: gw
        }), (0, tw.jsx)(Lw.i, {
          className: "ShaderPackStatus OffInStrict",
          label: "shaderPack:offInStrict",
          diagnostics: Aw,
          t: gw
        }), (0, tw.jsx)(Lw.i, {
          className: "ShaderPackStatus NotEveryBrowser",
          label: "shaderPack:notEveryBrowser",
          diagnostics: dw,
          t: gw
        })]
      })
    }
  },
  44606: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => jw,
      i: () => Kw,
      m: () => pw,
      q: () => ow
    });
    var Fw = Uw(5692),
      Dw = Uw(9659),
      uw = Uw(9664);
    const jw = ["none", ...Dw.SHADER_PACK_PRESETS, "custom"];

    function pw(ww) {
      return null === ww ? "none" : (0, Dw.isShaderPackPreset)(ww.preset) ? ww.preset : "custom"
    }

    function ow(ww, Pw, Uw, Dw, jw) {
      const pw = (0, uw.storedPackOutcome)(ww, jw);
      return "none" === pw.kind ? "noCompiler" === pw.reason ? Pw ? "checking" : "noCompiler" : "presetOff" === pw.reason ? (0, uw.shaderPackNeedsCheck)(ww, jw) ? Lw(Pw, Uw) : "failedRecheck" : "otherApiVersion" === pw.reason ? "wrongApiVersion" : "failed" : (0, Fw.r)() ? "harnessBuild" : "blocked" === pw.kind ? (0, uw.shaderPackNeedsCheck)(ww, jw) ? Lw(Pw, Uw) : "failedRecheck" : !1 === Uw ? "offNoWebGpu" : Dw ? "readyAfterReload" : "ready"
    }

    function Lw(ww, Pw) {
      return ww ? "checking" : !1 === Pw ? "noWebGpu" : "unchecked"
    }

    function Kw(ww, Pw, Uw, Fw) {
      return Uw || tw(ww, Fw) || tw(Pw, Fw)
    }

    function tw(ww, Pw) {
      const Uw = (0, uw.storedPackOutcome)(ww, Pw);
      return "none" !== Uw.kind || "noCompiler" === Uw.reason || "presetOff" === Uw.reason && null !== ww && null !== Pw && (0, uw.shaderPackNeedsCheck)(ww, Pw)
    }
  },
  7875: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      C: () => Cw,
      E: () => Ew,
      F: () => Ww,
      J: () => mw,
      N: () => tw,
      P: () => Bw,
      Q: () => Zw,
      T: () => vw,
      W: () => xw,
      Z: () => jw,
      ab: () => Gw,
      b: () => ow,
      eb: () => Lw,
      f: () => nw,
      h: () => qw,
      ib: () => pw,
      jb: () => iw,
      kb: () => kw,
      l: () => gw,
      mb: () => sw,
      n: () => Qw,
      pb: () => fw,
      q: () => ew,
      r: () => zw,
      v: () => hw,
      y: () => Yw
    });
    var Fw = Uw(7877),
      Dw = Uw(776),
      uw = Uw(7023);
    const jw = "/shader-packs",
      pw = `${jw}/publish`,
      ow = "/docs/shaders";

    function Lw(ww) {
      return `${jw}/${encodeURIComponent(ww)}`
    }
    let Kw = null;

    function tw(ww) {
      Kw = ww
    }

    function ew() {
      return Kw
    }

    function Qw() {
      Kw = null
    }

    function hw(ww) {
      return ww.playerHasRank("developer") || ww.playerHasRank("admin")
    }
    const Ew = ["terrain", "water", "models", "sky", "sunShadows", "strict"],
      Zw = {
        terrain: "shaderPackListing:filterTerrain",
        water: "shaderPackListing:filterWater",
        models: "shaderPackListing:filterModels",
        sky: "shaderPackListing:filterSky",
        sunShadows: "shaderPackListing:filterShadows",
        strict: "shaderPackListing:filterAllGames"
      };

    function gw(ww, Pw) {
      return ww.withFeatures.includes(Pw) ? "with" : ww.withoutFeatures.includes(Pw) ? "without" : null
    }

    function Ww(ww) {
      return null === ww ? "with" : "with" === ww ? "without" : null
    }

    function nw(ww) {
      return "with" === ww ? "only" : null === ww ? "include" : void 0
    }

    function sw(ww, Pw) {
      const Uw = gw(ww, Pw),
        Fw = ww => ww.filter((ww => ww !== Pw));
      return {
        withFeatures: null === Uw ? [...ww.withFeatures, Pw] : Fw(ww.withFeatures),
        withoutFeatures: "with" === Uw ? [...ww.withoutFeatures, Pw] : Fw(ww.withoutFeatures)
      }
    }
    const aw = "section",
      Aw = "sort",
      lw = "filters",
      dw = "q",
      Hw = "banned",
      qw = "popular",
      Mw = "strict";

    function mw(ww) {
      var Pw, Uw, Dw;
      const jw = ww.get(aw),
        pw = (null !== (Pw = ww.get(lw)) && void 0 !== Pw ? Pw : Mw).split(","),
        ow = ww.get(Hw);
      return {
        section: "favourites" === jw || "mine" === jw ? jw : "explore",
        sort: null !== (Uw = Fw.A.find((Pw => Pw === ww.get(Aw)))) && void 0 !== Uw ? Uw : qw,
        withFeatures: Ew.filter((ww => pw.includes(ww) && !pw.includes(`-${ww}`))),
        withoutFeatures: Ew.filter((ww => pw.includes(`-${ww}`))),
        searchQuery: (null === (Dw = ww.get(dw)) || void 0 === Dw ? void 0 : Dw.slice(0, Fw.J)) || null,
        pageNumber: (0, uw.f)(ww.get(uw.e)),
        banned: "only" === ow ? "with" : "include" === ow ? null : "without"
      }
    }

    function fw(ww, Pw) {
      var Uw;
      const Fw = Sw(Pw);
      (0, uw.h)(ww, aw, "explore" === Pw.section ? null : Pw.section), (0, uw.h)(ww, Aw, Pw.sort === qw ? null : Pw.sort), (0, uw.h)(ww, lw, Fw === Mw ? null : Fw), (0, uw.h)(ww, dw, Pw.searchQuery), (0, uw.h)(ww, Hw, null !== (Uw = nw(Pw.banned)) && void 0 !== Uw ? Uw : null), (0, uw.k)(ww, Pw.pageNumber)
    }

    function Bw(ww) {
      const Pw = new URLSearchParams;
      return fw(Pw, {
        section: "explore",
        sort: qw,
        withFeatures: "strict" === ww ? [ww] : [ww, "strict"],
        withoutFeatures: [],
        searchQuery: null,
        pageNumber: 1,
        banned: "without"
      }), `${jw}?${Pw.toString()}`
    }

    function zw(ww) {
      return Sw(ww) === Mw
    }

    function Yw(ww) {
      return null !== ww.searchQuery || "with" === ww.banned || Sw(ww) !== Mw
    }

    function Sw(ww) {
      return Ew.flatMap((Pw => {
        const Uw = gw(ww, Pw);
        return "with" === Uw ? [Pw] : "without" === Uw ? [`-${Pw}`] : []
      })).join(",")
    }
    const iw = {
        popular: "shaderPackListing:sortPopular",
        updated: "shaderPackListing:sortUpdated",
        newest: "shaderPackListing:sortNewest"
      },
      kw = {
        forest: "shaderPackListing:viewForest",
        desert: "shaderPackListing:viewDesert",
        water: "shaderPackListing:viewWater",
        night: "shaderPackListing:viewNight",
        cave: "shaderPackListing:viewCave"
      };

    function xw(ww) {
      return Math.round(100 * Math.max(0, 1 - 1 / ww))
    }

    function Gw(ww, Pw, Uw, Dw) {
      const uw = [];
      ww.isBanned && uw.push({
        tone: "warning",
        text: Dw("shaderPackListing:ownerBanned"),
        detail: null
      });
      const {
        pending: jw
      } = ww;
      if (null === ww.brokenError || jw && !jw.error || uw.push({
          tone: "warning",
          text: Dw("shaderPackListing:ownerBroken"),
          detail: ww.brokenError
        }), null !== jw && void 0 !== jw && jw.error) uw.push({
        tone: "warning",
        text: Dw(Pw ? "shaderPackListing:ownerUpdateFailed" : "shaderPackListing:ownerFirstFailed"),
        detail: (0, Fw.r)(jw.error) ? null : jw.error
      });
      else if (jw) {
        const ww = null === jw.renderNotBefore ? 0 : jw.renderNotBefore - Uw,
          Fw = String(Math.ceil(ww / 6e4)),
          pw = Dw(Pw ? ww > 0 ? "shaderPackListing:ownerUpdateWaiting" : "shaderPackListing:ownerUpdateSoon" : ww > 0 ? "shaderPackListing:ownerFirstWaiting" : "shaderPackListing:ownerFirstSoon", {
            minutes: Fw
          });
        uw.push({
          tone: "info",
          text: pw,
          detail: null
        })
      }
      return ww.listed || uw.push({
        tone: "info",
        text: Dw("shaderPackListing:ownerUnlisted"),
        detail: null
      }), uw
    }

    function vw(ww) {
      return Math.max(1, Math.round(ww / 1024))
    }

    function Cw(ww, Pw, Uw) {
      return ww instanceof Dw.d && ww.errorMessageForUser ? ww.errorMessageForUser : Pw(Uw)
    }
  },
  9657: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => Kw,
      i: () => Qw,
      k: () => tw
    });
    var Fw = Uw(5696),
      Dw = Uw(9659),
      uw = Uw(9664),
      jw = Uw(5770),
      pw = Uw(836);
    const ow = 100,
      Lw = ["Not implemented as constant expression", "invalid `switch` case selector value"];

    function Kw(ww) {
      var Pw;
      const Uw = null !== (Pw = ww.warnings) && void 0 !== Pw ? Pw : [],
        Fw = ww.errors.length > 0 && 0 === ww.moreErrors && ww.errors.every((ww => null !== ww.file && Lw.some((Pw => ww.message.includes(Pw))) && Uw.some((Pw => Pw.file === ww.file && Pw.line === ww.line))));
      return Fw ? {
        forWarnings: Fw,
        errors: Uw,
        warnings: []
      } : {
        forWarnings: Fw,
        errors: ww.errors,
        warnings: Uw
      }
    }

    function tw(ww, Pw, Uw) {
      let Fw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, pw.A)();
      return ew(ww, ww.fC(Pw, (0, jw.shaderPackTextures)()), Uw, Fw)
    }
    async function ew(ww, Pw, Uw, Dw) {
      if (Pw.errors.length > 0) return hw(ww, Pw.errors, Pw);
      const uw = await
      function(ww) {
        return (0, pw.c)(ww, "validate the shader pack")
      }(Dw);
      if (!uw) return null;
      if (void 0 !== Uw && (0, Fw.n)(Uw)) return hw(ww, [], Pw);
      const jw = await async function(ww) {
        try {
          return await ww.requestDevice()
        } catch (Pw) {
          return console.error("Couldn't get a WebGPU device to validate the shader pack.", Pw), null
        }
      }(uw);
      if (!jw) return null;
      let ow = !1;
      jw.lost.then((() => {
        ow = !0
      }));
      try {
        const Uw = await Promise.all(Pw.validationModules.map((Pw => async function(ww, Pw, Uw) {
          Pw.pushErrorScope("validation");
          const Fw = Pw.createShaderModule({
              code: Uw.code
            }),
            Dw = Pw.popErrorScope(),
            {
              messages: uw
            } = await Fw.getCompilationInfo(),
            jw = uw.filter((ww => "error" === ww.type)).map((Pw => ww.mapValidationMessage(Uw, Pw))),
            pw = await Dw;
          pw && 0 === jw.length && jw.push({
            file: null,
            line: 0,
            message: pw.message,
            variants: [Uw.key]
          });
          return jw
        }(ww, jw, Pw))));
        return ow ? null : hw(ww, ww.zC(Uw.flat()), Pw)
      } catch (Lw) {
        return console.error("Couldn't validate the shader pack on WebGPU.", Lw), null
      } finally {
        jw.destroy()
      }
    }
    async function Qw(ww, Pw) {
      var Uw, Fw;
      let ow = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => Pw.fC((0, uw.storedShaderPackFiles)(ww), (0, jw.shaderPackTextures)());
      if (!(0, uw.shaderPackNeedsCheck)(ww, Pw) || (0, uw.isOtherApiVersion)(ww) || null !== (Uw = ww.validation) && void 0 !== Uw && Uw.failedInGame) return ww;
      const Lw = await ew(Pw, ow(), (0, Dw.shippedPresetOf)(ww), (0, pw.A)());
      if (!Lw) return ww;
      const Kw = !1 === (null === (Fw = ww.validation) || void 0 === Fw ? void 0 : Fw.ok) && !ww.validation.fromRecheck,
        tw = {
          ...ww,
          validation: Kw ? Lw : {
            ...Lw,
            fromRecheck: !0
          }
        };
      return await (0, uw.replaceShaderPack)(ww, tw, Pw) || console.warn("Didn't save the shader pack's validation result: the stored pack changed or couldn't be written"), tw
    }

    function hw(ww, Pw, Uw) {
      return {
        headerVersion: (0, uw.pageShaderPackValidationVersion)(ww),
        ok: 0 === Pw.length,
        errors: Pw.slice(0, ow),
        moreErrors: Math.max(0, Pw.length - ow),
        offInStrict: Uw.offInStrict,
        warnings: Uw.warnings
      }
    }
  },
  7877: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      A: () => uw,
      E: () => pw,
      F: () => jw,
      G: () => Fw,
      H: () => ew,
      J: () => Kw,
      N: () => aw,
      O: () => tw,
      Q: () => Lw,
      e: () => Ew,
      i: () => gw,
      k: () => Zw,
      o: () => Qw,
      r: () => sw,
      s: () => hw,
      t: () => lw,
      u: () => ow,
      y: () => Dw,
      z: () => Aw
    });
    const Fw = ["forest", "desert", "water", "night", "cave"];
    const Dw = {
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
      uw = ["popular", "updated", "newest"],
      jw = 3,
      pw = 32,
      ow = 300;

    function Lw(ww, Pw) {
      return ww.slice(0, Pw).replace(/[\uD800-\uDBFF]$/, "")
    }
    const Kw = 64,
      tw = 512,
      ew = 18e5;

    function Qw(ww) {
      const Pw = ww,
        Uw = null === Pw || void 0 === Pw ? void 0 : Pw.files;
      return "number" === typeof(null === Pw || void 0 === Pw ? void 0 : Pw.apiVersion) && "string" === typeof Pw.name && (null === Pw.author || "string" === typeof Pw.author) && (void 0 === Pw.keepCircleShadows || "boolean" === typeof Pw.keepCircleShadows) && "object" === typeof Uw && null !== Uw && Object.values(Uw).every((ww => "string" === typeof ww))
    }

    function hw(ww, Pw) {
      return {
        apiVersion: Pw.apiVersion,
        name: ww.name,
        author: ww.ownerName,
        description: ww.description || null,
        keepCircleShadows: !0 === Pw.keepCircleShadows
      }
    }
    const Ew = "Bloxdhub",
      Zw = "https://bloxdhub.com/shaders";

    function gw(ww) {
      return `https://bloxdhub.com/workshop/${encodeURIComponent(ww)}`
    }
    const Ww = "Screenshot generation failed.",
      nw = "Its screenshots couldn't be generated:";

    function sw(ww) {
      var Pw;
      return ww === Ww || null !== (Pw = null === ww || void 0 === ww ? void 0 : ww.startsWith(nw)) && void 0 !== Pw && Pw
    }

    function aw(ww, Pw) {
      return `shaderPacks/${ww}/${Pw}.json`
    }

    function Aw(ww, Pw, Uw, Fw) {
      return null === Pw.renderId ? lw(ww, Pw.baselineVersion, Uw, Fw) : `${ww}/${function(ww,Pw,Uw,Fw){return`shaderPacks/${ww}/${Pw}/${Uw}-${Fw}.webp`}(Pw.packId,Pw.renderId,Uw,Fw)}`
    }

    function lw(ww, Pw, Uw, Fw) {
      return `${ww}/${function(ww,Pw,Uw){return`shaderPacks/baseline/${ww}/${Pw}-${Uw}.webp`}(Pw,Uw,Fw)}`
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);