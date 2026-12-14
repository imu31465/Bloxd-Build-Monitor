export const id = 171;
export const ids = [171];
export const modules = {
  43462: (pp, op, gp) => {
    gp.d(op, {
      d: () => Bp
    });
    var Zp = gp(9309),
      Tp = gp(4904),
      zp = gp(7634),
      Op = gp(43469),
      Dp = gp(1620);
    const ap = {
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

    function Bp(pp) {
      let {
        value: op,
        onChange: gp,
        busy: Bp,
        presetsDisabled: Ip,
        onlyNone: lp,
        ownPackName: bp,
        t: jp
      } = pp;
      const qp = Op.e.map((pp => {
        const op = ap[pp];
        return {
          value: pp,
          label: (0, Dp.jsxs)(Dp.Fragment, {
            children: [(0, Dp.jsx)("span", {
              className: "ShaderPackChoiceTitle",
              children: jp(op.title)
            }), (0, Dp.jsx)("span", {
              className: "ShaderPackChoiceSubtitle",
              children: "custom" === pp && null !== bp ? (0, zp.m)(jp, "shaderPack:customSubtitlePack", {
                name: bp
              }) : jp(op.subtitle)
            })]
          }),
          disabled: Bp || lp && "none" !== pp || (0, Zp.isShaderPackPreset)(pp) && Ip
        }
      }));
      return (0, Dp.jsx)(Tp.d, {
        className: "ShaderPackChoices",
        options: qp,
        value: op,
        onChange: gp,
        ariaLabel: jp("settingsMenu:shaderPack")
      })
    }
  },
  9269: (pp, op, gp) => {
    gp.d(op, {
      e: () => Dp,
      h: () => ap
    });
    var Zp = gp(1875),
      Tp = gp(7634),
      zp = gp(1620);
    const Op = {
      strict: "shaderPack:variantStrict",
      nonStrict: "shaderPack:variantNonStrict",
      terrain: "shaderPack:variantTerrain",
      liquid: "shaderPack:variantLiquid",
      model: "shaderPack:variantModel",
      sky: "shaderPack:variantSky"
    };

    function Dp(pp) {
      let {
        diagnostics: op,
        more: gp = 0,
        t: Zp
      } = pp;
      return (0, zp.jsxs)("ul", {
        className: "ShaderPackDiagnostics",
        children: [op.map(((pp, op) => {
          const gp = (0, Tp.i)(pp),
            Dp = function(pp, op) {
              const gp = (0, Tp.e)(null !== pp && void 0 !== pp ? pp : []);
              if (0 === gp.length) return null;
              return gp.map((pp => pp.map((pp => op(Op[pp]))).join(", "))).join("; ")
            }(pp.variants, Zp);
          return (0, zp.jsxs)("li", {
            children: [gp && (0, zp.jsx)("span", {
              className: "ShaderPackDiagnosticLocation",
              children: gp
            }), pp.message, Dp && (0, zp.jsx)("span", {
              className: "ShaderPackDiagnosticVariants",
              children: Zp("shaderPack:onlyIn", {
                variants: Dp
              })
            })]
          }, op)
        })), gp > 0 && (0, zp.jsx)("li", {
          children: Zp("shaderPack:moreErrors", {
            count: String(gp)
          })
        })]
      })
    }

    function ap(pp) {
      let {
        className: op,
        label: gp,
        diagnostics: Tp,
        t: Op
      } = pp;
      return 0 === Tp.length ? null : (0, zp.jsxs)(zp.Fragment, {
        children: [(0, zp.jsxs)("div", {
          className: op,
          children: [(0, zp.jsx)(Zp.e, {
            name: "triangle-exclamation"
          }), " ", Op(gp)]
        }), (0, zp.jsx)(Dp, {
          diagnostics: Tp,
          t: Op
        })]
      })
    }
  },
  9278: (pp, op, gp) => {
    gp.d(op, {
      d: () => Cp,
      f: () => ip
    });
    var Zp = gp(64),
      Tp = gp(1396),
      zp = gp.n(Tp),
      Op = gp(7593),
      Dp = gp(1962),
      ap = gp(1875),
      Bp = gp(1521),
      Ip = gp(9281),
      lp = gp(5942),
      bp = gp(7634),
      jp = gp(7642),
      qp = gp(1620);

    function Cp(pp) {
      let {
        busy: op,
        disabled: gp,
        onFiles: Zp
      } = pp;
      const {
        t: Tp
      } = (0, Bp.D)(), {
        getRootProps: Ip,
        getInputProps: lp,
        isDragActive: bp,
        open: Cp
      } = (0, Op.d)({
        onDrop: Zp,
        noClick: !0,
        noKeyboard: !0,
        useFsAccessApi: !1,
        disabled: gp
      });
      return (0, qp.jsxs)("div", {
        ...Ip({
          className: zp()("ShaderPackDropZone", {
            ActiveDrag: bp,
            Disabled: gp
          })
        }),
        children: [(0, qp.jsx)("input", {
          ...lp({
            webkitdirectory: "true"
          })
        }), op && (0, qp.jsx)(Dp.d, {}), !op && (0, qp.jsxs)(qp.Fragment, {
          children: [(0, qp.jsx)("div", {
            className: "ShaderPackDropZoneIcon",
            children: (0, qp.jsx)(ap.e, {
              name: "up-from-bracket"
            })
          }), (0, qp.jsx)("div", {
            className: "ShaderPackDropZoneInstructions",
            children: Tp((0, jp.d)() ? "shaderPack:dropHere" : "shaderPack:chooseZipInstructions")
          }), (0, qp.jsx)(jp.b, {
            disabled: gp,
            openFolderPicker: Cp,
            onFiles: Zp
          })]
        })]
      })
    }

    function ip(pp) {
      const {
        t: op
      } = (0, Bp.D)(), [gp, Tp] = (0, Zp.useState)(!1), [zp, Op] = (0, Zp.useState)(null), Dp = (0, Zp.useRef)(!1);
      return {
        loading: gp,
        error: zp,
        setError: Op,
        onFiles: async function(gp) {
          if (!Dp.current) {
            Dp.current = !0, Tp(!0), Op(null);
            try {
              await pp(await (0, Ip.e)(gp))
            } catch (Zp) {
              Zp instanceof lp.d ? Op((0, bp.m)(op, Zp.translationKey, Zp.params)) : (console.error("Failed to load the shader pack", Zp), Op(op("shaderPack:unexpectedError")))
            } finally {
              Dp.current = !1, Tp(!1)
            }
          }
        }
      }
    }
  },
  43477: (pp, op, gp) => {
    gp.d(op, {
      b: () => Up,
      c: () => rp
    });
    var Zp = gp(64),
      Tp = gp(2030),
      zp = gp(2023),
      Op = gp(18),
      Dp = gp(2611),
      ap = gp(2147),
      Bp = gp(120),
      Ip = gp(106),
      lp = gp(38565),
      bp = gp(9224),
      jp = gp(1620);

    function qp() {
      const {
        gameState: pp
      } = (0, Op.m)(["gameState"]);
      return "landingPage" === pp || "studio" === pp ? "inPlace" : Ip.featureFlags.isOwnTopLevelSite ? "newTab" : "leaveGame"
    }

    function Cp() {
      const {
        pathname: pp,
        search: op
      } = (0, Tp.r)();
      return function() {
        let gp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : `${pp}${op}`;
        (0, bp.E)(gp), (0, ap.j)()
      }
    }

    function ip(pp) {
      const op = Cp(),
        gp = (0, zp.useNavigatePreserveSearch)(),
        Tp = (0, Zp.useRef)(!1);
      return Zp => {
        if ("newTab" !== pp) return "inPlace" === pp ? (op(), void gp(Zp)) : void(Tp.current || (Tp.current = !0, async function() {
          const pp = "shaderPackListing:leaveGameToBrowse";
          return Dp.gameBridge.latest("connectedGame").replay ? (0, lp.d)(pp) : (0, lp.e)(pp)
        }().then((pp => {
          pp && (op("/"), gp(Zp))
        })).finally((() => {
          Tp.current = !1
        }))));
        window.open(Bp.currentUrl.mergeSearchParamsInto(Zp), "_blank", "noopener")
      }
    }

    function Up(pp) {
      let {
        to: op,
        className: gp,
        children: Zp
      } = pp;
      const Tp = qp(),
        Op = Cp(),
        Dp = ip(Tp);
      return "leaveGame" === Tp ? (0, jp.jsx)("a", {
        className: gp,
        role: "link",
        tabIndex: 0,
        "data-pad-focusable": !0,
        onClick: () => {
          Dp(op)
        },
        onKeyDown: pp => {
          "Enter" === pp.key && pp.target === pp.currentTarget && (pp.preventDefault(), Dp(op))
        },
        children: Zp
      }) : (0, jp.jsx)(zp.LinkPreserveSearch, {
        to: op,
        className: gp,
        target: "newTab" === Tp ? "_blank" : void 0,
        onClick: () => {
          "inPlace" === Tp && Op()
        },
        children: Zp
      })
    }

    function rp() {
      return ip(qp())
    }
  },
  43483: (pp, op, gp) => {
    gp.d(op, {
      b: () => lp
    });
    var Zp = gp(1396),
      Tp = gp.n(Zp),
      zp = gp(1954),
      Op = gp(9224),
      Dp = gp(7634),
      ap = gp(43477),
      Bp = gp(43481),
      Ip = gp(1620);

    function lp(pp) {
      let {
        pack: op,
        keptAside: gp,
        removeDisabled: Zp,
        BX: lp,
        paused: bp,
        t: jp,
        ...qp
      } = pp;
      const {
        name: Cp,
        author: ip,
        description: Up
      } = op.manifest;
      return (0, Ip.jsxs)("div", {
        className: Tp()("SettingBox ShaderPackSummary", {
          KeptAside: gp
        }),
        children: [(0, Ip.jsxs)("div", {
          className: "ShaderPackSummaryHeader",
          children: [(0, Ip.jsxs)("div", {
            children: [(0, Ip.jsx)("div", {
              className: "ShaderPackName",
              children: Cp
            }), ip && (0, Ip.jsx)("div", {
              className: "ShaderPackAuthor",
              children: (0, Dp.m)(jp, "shaderPack:byAuthor", {
                author: ip
              })
            }), Up && (0, Ip.jsx)("div", {
              className: "ShaderPackDescription",
              children: Up
            }), op.listing && (0, Ip.jsx)("div", {
              className: "ShaderPackAuthor",
              children: (0, Ip.jsx)(ap.b, {
                to: (0, Op.T)(op.listing.packId),
                className: "ShaderPackListingLink",
                children: jp("shaderPackListing:openPackPage")
              })
            })]
          }), (0, Ip.jsx)(zp.V, {
            disabled: Zp,
            onClick: lp,
            children: jp("shaderPack:removePack")
          })]
        }), !gp && !bp && (0, Ip.jsx)(Bp.b, {
          stored: op,
          t: jp,
          ...qp
        })]
      })
    }
  },
  43481: (pp, op, gp) => {
    gp.d(op, {
      b: () => Cp
    });
    gp(64);
    var Zp = gp(1396),
      Tp = gp.n(Zp),
      zp = gp(5607),
      Op = gp(1875),
      Dp = gp(5576),
      ap = gp(9303),
      Bp = gp(9269),
      Ip = gp(43469),
      lp = gp(1620);
    const bp = {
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
      jp = {
        failed: "shaderPack:statusFailedPreset",
        failedRecheck: "shaderPack:statusFailedRecheckPreset",
        unchecked: "shaderPack:statusUncheckedPreset",
        noWebGpu: "shaderPack:statusOffNoWebGpu"
      };

    function qp(pp, op, gp) {
      const Zp = void 0 !== op.preset ? jp[pp] : void 0;
      return void 0 !== Zp ? Zp : "failed" === pp && gp ? "shaderPack:notThisBrowser" : "failedRecheck" === pp && op.listing ? "shaderPack:statusFailedRecheckListed" : bp[pp]
    }

    function Cp(pp) {
      var op, gp;
      let {
        stored: Zp,
        checking: bp,
        webGpuUsable: jp,
        changePending: Cp,
        compiler: ip,
        t: Up
      } = pp;
      const rp = (0, Ip.m)(Zp, bp, jp, Cp, ip),
        dp = "failed" === rp || "failedRecheck" === rp,
        Vp = dp || "wrongApiVersion" === rp || "noCompiler" === rp,
        vp = "ready" === rp || "readyAfterReload" === rp,
        Sp = vp ? Zp.validation.offInStrict : [],
        Rp = dp ? (0, ap.d)(Zp.validation) : null,
        Fp = null !== (op = null === Rp || void 0 === Rp ? void 0 : Rp.warnings) && void 0 !== op ? op : vp && null !== (gp = Zp.validation.warnings) && void 0 !== gp ? gp : [];
      return (0, lp.jsxs)(lp.Fragment, {
        children: [(0, lp.jsxs)("div", {
          className: Tp()("ShaderPackStatus", {
            Ready: "ready" === rp,
            Failed: Vp
          }),
          children: ["ready" === rp && (0, lp.jsx)(Op.e, {
            name: "circle-check"
          }), Vp && (0, lp.jsx)(Op.e, {
            name: "triangle-exclamation"
          }), "harnessBuild" === rp ? (0, Dp.g)() : Up(qp(rp, Zp, !0 === (null === Rp || void 0 === Rp ? void 0 : Rp.forWarnings)), {
            packVersion: String(Zp.manifest.apiVersion),
            version: String(zp.b)
          })]
        }), Rp && (0, lp.jsx)(Bp.e, {
          diagnostics: Rp.errors,
          more: Zp.validation.moreErrors,
          t: Up
        }), (0, lp.jsx)(Bp.h, {
          className: "ShaderPackStatus OffInStrict",
          label: "shaderPack:offInStrict",
          diagnostics: Sp,
          t: Up
        }), (0, lp.jsx)(Bp.h, {
          className: "ShaderPackStatus NotEveryBrowser",
          label: "shaderPack:notEveryBrowser",
          diagnostics: Fp,
          t: Up
        })]
      })
    }
  },
  43469: (pp, op, gp) => {
    gp.d(op, {
      e: () => Op,
      h: () => Ip,
      j: () => Dp,
      m: () => ap
    });
    var Zp = gp(5576),
      Tp = gp(9309),
      zp = gp(9314);
    const Op = ["none", ...Tp.SHADER_PACK_PRESETS, "custom"];

    function Dp(pp) {
      return null === pp ? "none" : (0, Tp.isShaderPackPreset)(pp.preset) ? pp.preset : "custom"
    }

    function ap(pp, op, gp, Tp, Op) {
      const Dp = (0, zp.storedPackOutcome)(pp, Op);
      return "none" === Dp.kind ? "noCompiler" === Dp.reason ? op ? "checking" : "noCompiler" : "presetOff" === Dp.reason ? (0, zp.shaderPackNeedsCheck)(pp, Op) ? Bp(op, gp) : "failedRecheck" : "otherApiVersion" === Dp.reason ? "wrongApiVersion" : "failed" : (0, Zp.m)() ? "harnessBuild" : "blocked" === Dp.kind ? (0, zp.shaderPackNeedsCheck)(pp, Op) ? Bp(op, gp) : "failedRecheck" : !1 === gp ? "offNoWebGpu" : Tp ? "readyAfterReload" : "ready"
    }

    function Bp(pp, op) {
      return pp ? "checking" : !1 === op ? "noWebGpu" : "unchecked"
    }

    function Ip(pp, op, gp, Zp) {
      return gp || lp(pp, Zp) || lp(op, Zp)
    }

    function lp(pp, op) {
      const gp = (0, zp.storedPackOutcome)(pp, op);
      return "none" !== gp.kind || "noCompiler" === gp.reason || "presetOff" === gp.reason && null !== pp && null !== op && (0, zp.shaderPackNeedsCheck)(pp, op)
    }
  },
  9224: (pp, op, gp) => {
    gp.d(op, {
      B: () => Up,
      C: () => sp,
      E: () => Ip,
      F: () => Lp,
      H: () => Cp,
      K: () => Gp,
      N: () => Wp,
      Q: () => Op,
      S: () => cp,
      T: () => ap,
      V: () => Dp,
      W: () => Xp,
      _: () => mp,
      ab: () => dp,
      cb: () => Jp,
      e: () => rp,
      f: () => Ap,
      g: () => ip,
      j: () => bp,
      k: () => lp,
      l: () => kp,
      p: () => jp,
      r: () => Mp,
      u: () => wp,
      x: () => qp
    });
    var Zp = gp(9230),
      Tp = gp(762),
      zp = gp(6694);
    const Op = "/shader-packs",
      Dp = `${Op}/publish`;

    function ap(pp) {
      return `${Op}/${encodeURIComponent(pp)}`
    }
    let Bp = null;

    function Ip(pp) {
      Bp = pp
    }

    function lp() {
      return Bp
    }

    function bp() {
      Bp = null
    }

    function jp(pp) {
      return pp.playerHasRank("developer") || pp.playerHasRank("admin")
    }
    const qp = ["terrain", "water", "models", "sky", "sunShadows", "strict"],
      Cp = {
        terrain: "shaderPackListing:filterTerrain",
        water: "shaderPackListing:filterWater",
        models: "shaderPackListing:filterModels",
        sky: "shaderPackListing:filterSky",
        sunShadows: "shaderPackListing:filterShadows",
        strict: "shaderPackListing:filterAllGames"
      };

    function ip(pp, op) {
      return pp.withFeatures.includes(op) ? "with" : pp.withoutFeatures.includes(op) ? "without" : null
    }

    function Up(pp) {
      return null === pp ? "with" : "with" === pp ? "without" : null
    }

    function rp(pp) {
      return "with" === pp ? "only" : null === pp ? "include" : void 0
    }

    function dp(pp, op) {
      const gp = ip(pp, op),
        Zp = pp => pp.filter((pp => pp !== op));
      return {
        withFeatures: null === gp ? [...pp.withFeatures, op] : Zp(pp.withFeatures),
        withoutFeatures: "with" === gp ? [...pp.withoutFeatures, op] : Zp(pp.withoutFeatures)
      }
    }
    const Vp = "section",
      vp = "sort",
      Sp = "filters",
      Rp = "q",
      Fp = "banned",
      Ap = "popular",
      yp = "strict";

    function sp(pp) {
      var op, gp, Tp;
      const Op = pp.get(Vp),
        Dp = (null !== (op = pp.get(Sp)) && void 0 !== op ? op : yp).split(","),
        ap = pp.get(Fp);
      return {
        section: "favourites" === Op || "mine" === Op ? Op : "explore",
        sort: null !== (gp = Zp.w.find((op => op === pp.get(vp)))) && void 0 !== gp ? gp : Ap,
        withFeatures: qp.filter((pp => Dp.includes(pp) && !Dp.includes(`-${pp}`))),
        withoutFeatures: qp.filter((pp => Dp.includes(`-${pp}`))),
        searchQuery: (null === (Tp = pp.get(Rp)) || void 0 === Tp ? void 0 : Tp.slice(0, Zp.L)) || null,
        pageNumber: (0, zp.e)(pp.get(zp.c)),
        banned: "only" === ap ? "with" : "include" === ap ? null : "without"
      }
    }

    function Jp(pp, op) {
      var gp;
      const Zp = np(op);
      (0, zp.f)(pp, Vp, "explore" === op.section ? null : op.section), (0, zp.f)(pp, vp, op.sort === Ap ? null : op.sort), (0, zp.f)(pp, Sp, Zp === yp ? null : Zp), (0, zp.f)(pp, Rp, op.searchQuery), (0, zp.f)(pp, Fp, null !== (gp = rp(op.banned)) && void 0 !== gp ? gp : null), (0, zp.h)(pp, op.pageNumber)
    }

    function Lp(pp) {
      const op = new URLSearchParams;
      return Jp(op, {
        section: "explore",
        sort: Ap,
        withFeatures: "strict" === pp ? [pp] : [pp, "strict"],
        withoutFeatures: [],
        searchQuery: null,
        pageNumber: 1,
        banned: "without"
      }), `${Op}?${op.toString()}`
    }

    function kp(pp) {
      return np(pp) === yp
    }

    function Mp(pp) {
      return null !== pp.searchQuery || "with" === pp.banned || np(pp) !== yp
    }

    function np(pp) {
      return qp.flatMap((op => {
        const gp = ip(pp, op);
        return "with" === gp ? [op] : "without" === gp ? [`-${op}`] : []
      })).join(",")
    }
    const Xp = {
        popular: "shaderPackListing:sortPopular",
        updated: "shaderPackListing:sortUpdated",
        newest: "shaderPackListing:sortNewest"
      },
      mp = {
        forest: "shaderPackListing:viewForest",
        desert: "shaderPackListing:viewDesert",
        water: "shaderPackListing:viewWater",
        night: "shaderPackListing:viewNight",
        cave: "shaderPackListing:viewCave"
      };

    function Wp(pp) {
      return Math.round(100 * Math.max(0, 1 - 1 / pp))
    }

    function cp(pp, op, gp, Tp) {
      const zp = [];
      pp.isBanned && zp.push({
        tone: "warning",
        text: Tp("shaderPackListing:ownerBanned"),
        detail: null
      });
      const {
        pending: Op
      } = pp;
      if (null === pp.brokenError || Op && !Op.error || zp.push({
          tone: "warning",
          text: Tp("shaderPackListing:ownerBroken"),
          detail: pp.brokenError
        }), null !== Op && void 0 !== Op && Op.error) zp.push({
        tone: "warning",
        text: Tp(op ? "shaderPackListing:ownerUpdateFailed" : "shaderPackListing:ownerFirstFailed"),
        detail: (0, Zp.j)(Op.error) ? null : Op.error
      });
      else if (Op) {
        const pp = null === Op.renderNotBefore ? 0 : Op.renderNotBefore - gp,
          Zp = String(Math.ceil(pp / 6e4)),
          Dp = Tp(op ? pp > 0 ? "shaderPackListing:ownerUpdateWaiting" : "shaderPackListing:ownerUpdateSoon" : pp > 0 ? "shaderPackListing:ownerFirstWaiting" : "shaderPackListing:ownerFirstSoon", {
            minutes: Zp
          });
        zp.push({
          tone: "info",
          text: Dp,
          detail: null
        })
      }
      return pp.listed || zp.push({
        tone: "info",
        text: Tp("shaderPackListing:ownerUnlisted"),
        detail: null
      }), zp
    }

    function Gp(pp) {
      return Math.max(1, Math.round(pp / 1024))
    }

    function wp(pp, op, gp) {
      return pp instanceof Tp.b && pp.errorMessageForUser ? pp.errorMessageForUser : op(gp)
    }
  },
  9303: (pp, op, gp) => {
    gp.d(op, {
      d: () => Ip,
      e: () => jp,
      f: () => lp
    });
    var Zp = gp(5583),
      Tp = gp(9309),
      zp = gp(9314),
      Op = gp(5635),
      Dp = gp(834);
    const ap = 100,
      Bp = ["Not implemented as constant expression", "invalid `switch` case selector value"];

    function Ip(pp) {
      var op;
      const gp = null !== (op = pp.warnings) && void 0 !== op ? op : [],
        Zp = pp.errors.length > 0 && 0 === pp.moreErrors && pp.errors.every((pp => null !== pp.file && Bp.some((op => pp.message.includes(op))) && gp.some((op => op.file === pp.file && op.line === pp.line))));
      return Zp ? {
        forWarnings: Zp,
        errors: gp,
        warnings: []
      } : {
        forWarnings: Zp,
        errors: pp.errors,
        warnings: gp
      }
    }

    function lp(pp, op, gp) {
      let Zp = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, Dp.x)();
      return bp(pp, pp.FW(op, (0, Op.shaderPackTextures)()), gp, Zp)
    }
    async function bp(pp, op, gp, Tp) {
      if (op.errors.length > 0) return qp(pp, op.errors, op);
      const zp = await
      function(pp) {
        return (0, Dp.c)(pp, "validate the shader pack")
      }(Tp);
      if (!zp) return null;
      if (void 0 !== gp && (0, Zp.n)(gp)) return qp(pp, [], op);
      const Op = await async function(pp) {
        try {
          return await pp.requestDevice()
        } catch (op) {
          return console.error("Couldn't get a WebGPU device to validate the shader pack.", op), null
        }
      }(zp);
      if (!Op) return null;
      let ap = !1;
      Op.lost.then((() => {
        ap = !0
      }));
      try {
        const gp = await Promise.all(op.validationModules.map((op => async function(pp, op, gp) {
          op.pushErrorScope("validation");
          const Zp = op.createShaderModule({
              code: gp.code
            }),
            Tp = op.popErrorScope(),
            {
              messages: zp
            } = await Zp.getCompilationInfo(),
            Op = zp.filter((pp => "error" === pp.type)).map((op => pp.mapValidationMessage(gp, op))),
            Dp = await Tp;
          Dp && 0 === Op.length && Op.push({
            file: null,
            line: 0,
            message: Dp.message,
            variants: [gp.key]
          });
          return Op
        }(pp, Op, op))));
        return ap ? null : qp(pp, pp.wW(gp.flat()), op)
      } catch (Bp) {
        return console.error("Couldn't validate the shader pack on WebGPU.", Bp), null
      } finally {
        Op.destroy()
      }
    }
    async function jp(pp, op) {
      var gp, Zp;
      let ap = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => op.FW((0, zp.storedShaderPackFiles)(pp), (0, Op.shaderPackTextures)());
      if (!(0, zp.shaderPackNeedsCheck)(pp, op) || (0, zp.isOtherApiVersion)(pp) || null !== (gp = pp.validation) && void 0 !== gp && gp.failedInGame) return pp;
      const Bp = await bp(op, ap(), (0, Tp.shippedPresetOf)(pp), (0, Dp.x)());
      if (!Bp) return pp;
      const Ip = !1 === (null === (Zp = pp.validation) || void 0 === Zp ? void 0 : Zp.ok) && !pp.validation.fromRecheck,
        lp = {
          ...pp,
          validation: Ip ? Bp : {
            ...Bp,
            fromRecheck: !0
          }
        };
      return await (0, zp.replaceShaderPack)(pp, lp, op) || console.warn("Didn't save the shader pack's validation result: the stored pack changed or couldn't be written"), lp
    }

    function qp(pp, op, gp) {
      return {
        headerVersion: (0, zp.pageShaderPackValidationVersion)(pp),
        ok: 0 === op.length,
        errors: op.slice(0, ap),
        moreErrors: Math.max(0, op.length - ap),
        offInStrict: gp.offInStrict,
        warnings: gp.warnings
      }
    }
  },
  9230: (pp, op, gp) => {
    gp.d(op, {
      A: () => Dp,
      B: () => Op,
      F: () => Zp,
      I: () => bp,
      L: () => Ip,
      M: () => vp,
      Q: () => lp,
      T: () => Bp,
      b: () => Cp,
      d: () => Up,
      e: () => ip,
      i: () => jp,
      j: () => Vp,
      m: () => qp,
      q: () => Rp,
      r: () => ap,
      t: () => Tp,
      v: () => Sp,
      w: () => zp
    });
    const Zp = ["forest", "desert", "water", "night", "cave"];
    const Tp = {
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
      zp = ["popular", "updated", "newest"],
      Op = 3,
      Dp = 32,
      ap = 300;

    function Bp(pp, op) {
      return pp.slice(0, op).replace(/[\uD800-\uDBFF]$/, "")
    }
    const Ip = 64,
      lp = 512,
      bp = 18e5;

    function jp(pp) {
      const op = pp,
        gp = null === op || void 0 === op ? void 0 : op.files;
      return "number" === typeof(null === op || void 0 === op ? void 0 : op.apiVersion) && "string" === typeof op.name && (null === op.author || "string" === typeof op.author) && (void 0 === op.keepCircleShadows || "boolean" === typeof op.keepCircleShadows) && "object" === typeof gp && null !== gp && Object.values(gp).every((pp => "string" === typeof pp))
    }

    function qp(pp, op) {
      return {
        apiVersion: op.apiVersion,
        name: pp.name,
        author: pp.ownerName,
        description: pp.description || null,
        keepCircleShadows: !0 === op.keepCircleShadows
      }
    }
    const Cp = "Bloxdhub",
      ip = "https://bloxdhub.com/shaders";

    function Up(pp) {
      return `https://bloxdhub.com/workshop/${encodeURIComponent(pp)}`
    }
    const rp = "Screenshot generation failed.",
      dp = "Its screenshots couldn't be generated:";

    function Vp(pp) {
      var op;
      return pp === rp || null !== (op = null === pp || void 0 === pp ? void 0 : pp.startsWith(dp)) && void 0 !== op && op
    }

    function vp(pp, op) {
      return `shaderPacks/${pp}/${op}.json`
    }

    function Sp(pp, op, gp, Zp) {
      return null === op.renderId ? Rp(pp, op.baselineVersion, gp, Zp) : `${pp}/${function(pp,op,gp,Zp){return`shaderPacks/${pp}/${op}/${gp}-${Zp}.webp`}(op.packId,op.renderId,gp,Zp)}`
    }

    function Rp(pp, op, gp, Zp) {
      return `${pp}/${function(pp,op,gp){return`shaderPacks/baseline/${pp}/${op}-${gp}.webp`}(op,gp,Zp)}`
    }
  }
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);