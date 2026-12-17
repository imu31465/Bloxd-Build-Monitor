export const id = 48;
export const ids = [48, 272, 276];
export const modules = {
  38888: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => zU,
      f: () => lU
    });
    var nU = eU(70),
      FU = eU(1406),
      OU = eU.n(FU),
      pU = eU(38894),
      KU = eU(4534),
      TU = eU(38892),
      wU = eU(1899),
      qU = eU(3332),
      uU = eU(1435);
    const AU = new Map;

    function lU(UU) {
      return (0, TU.h)(UU).then((jU => {
        if (null !== jU) {
          AU.set(UU, jU);
          for (const UU of Object.values(jU))(0, qU.k)(UU)
        }
      }))
    }
    const JU = 128;
    let WU = 0;

    function aU(UU) {
      let {
        src: jU,
        silhouette: eU
      } = UU;
      const [FU] = (0, nU.useState)((() => WU++)), [OU, pU] = (0, nU.useState)(!1);
      if (OU) return null;
      const KU = `AchievementArtOutline${FU}${eU?"Silhouette":""}`;
      return (0, uU.jsxs)("svg", {
        className: "AchievementIconArt",
        viewBox: "-8 -8 144 144",
        children: [(0, uU.jsxs)("filter", {
          id: KU,
          colorInterpolationFilters: "sRGB",
          children: [(0, uU.jsx)("feComponentTransfer", {
            in: eU ? "SourceAlpha" : "SourceGraphic",
            result: "art",
            children: (0, uU.jsx)("feFuncA", {
              type: "table",
              tableValues: "0 1 1 1"
            })
          }), (0, uU.jsx)("feMorphology", {
            in: "SourceAlpha",
            operator: "dilate",
            radius: 8,
            result: "outline"
          }), eU ? (0, uU.jsxs)(uU.Fragment, {
            children: [(0, uU.jsx)("feComposite", {
              in: "outline",
              in2: "art",
              operator: "out",
              result: "ring"
            }), (0, uU.jsx)("feComponentTransfer", {
              in: "art",
              children: (0, uU.jsx)("feFuncA", {
                type: "linear",
                slope: .55
              })
            }), (0, uU.jsx)("feComposite", {
              in2: "ring",
              operator: "over"
            })]
          }) : (0, uU.jsx)("feComposite", {
            in: "art",
            in2: "outline",
            operator: "over"
          })]
        }, KU), (0, uU.jsx)("image", {
          href: jU,
          width: JU,
          height: JU,
          filter: `url(#${KU})`,
          onError: () => {
            pU(!0)
          }
        })]
      })
    }
    const zU = (0, nU.memo)((function(UU) {
      let {
        scope: jU,
        id: eU,
        locked: FU,
        hidden: qU = !1,
        lockBadge: lU = !0,
        className: JU
      } = UU;
      const WU = function(UU) {
          var jU;
          const [eU, FU] = (0, nU.useState)(null);
          return (0, nU.useEffect)((() => {
            if (null === UU || AU.has(UU) || !(0, TU.d)(UU)) return;
            let jU = !0;
            return (0, TU.h)(UU).then((eU => {
              null !== eU && (AU.set(UU, eU), jU && FU({
                scope: UU,
                art: eU
              }))
            })), () => {
              jU = !1
            }
          }), [UU]), null === UU ? null : (null === eU || void 0 === eU ? void 0 : eU.scope) === UU ? eU.art : null !== (jU = AU.get(UU)) && void 0 !== jU ? jU : null
        }(qU ? null : jU),
        zU = WU && Object.hasOwn(WU, eU) ? WU[eU] : null,
        fU = qU ? null : function(UU, jU) {
          var eU, nU;
          return null !== (eU = null === (nU = pU.h.getDefinition((0, KU.f)(UU, jU))) || void 0 === nU ? void 0 : nU.category) && void 0 !== eU ? eU : null
        }(jU, eU);
      return (0, uU.jsxs)("span", {
        className: OU()("AchievementIcon", fU && `AchievementTile-${fU}`, JU, {
          AchievementIconLocked: FU
        }),
        "aria-hidden": "true",
        children: [(0, uU.jsxs)("span", {
          className: "AchievementIconFace",
          children: [qU && (0, uU.jsx)("span", {
            className: "AchievementIconSecretMark",
            children: "?"
          }), null !== zU && (0, uU.jsx)(aU, {
            src: zU,
            silhouette: FU
          }, zU)]
        }), FU && lU && (0, uU.jsx)("span", {
          className: "AchievementIconLockBadge",
          children: (0, uU.jsx)(wU.c, {
            name: "lock"
          })
        })]
      })
    }))
  },
  38892: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => OU,
      h: () => pU
    });
    var nU = eU(4538);
    const FU = new Map([
      [nU.nb, () => eU.e(356).then((() => eU(44618))).then((UU => UU.default))]
    ]);

    function OU(UU) {
      return FU.has(UU)
    }
    async function pU(UU) {
      const jU = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : FU).get(UU);
      return jU ? jU().catch((jU => (console.error(`Failed to load achievement art for ${UU}`, jU), null))) : null
    }
  },
  38913: (UU, jU, eU) => {
    eU.d(jU, {
      showInterestPopup: () => wU
    });
    eU(7252);
    var nU = eU(70),
      FU = eU(1853),
      OU = eU(4599),
      pU = eU(7260),
      KU = eU(6887),
      TU = eU(1435);

    function wU() {
      var UU;
      const jU = {
        saved: !1
      };
      return FU.NotificationProvider.showCustomPopup({
        body: UU => (0, TU.jsx)(qU, {
          onSave: eU => {
            jU.saved = !0, (0, KU.k)(eU), UU()
          },
          onSkip: UU
        }),
        middleScreenPopupClassName: "InterestPopup",
        disableExitButton: !0 !== (null === (UU = (0, OU.n)()) || void 0 === UU ? void 0 : UU.pickerCloseButton),
        ignoreBackgroundPress: !0,
        onClose: () => {
          jU.saved || (0, KU.o)("popup")
        }
      })
    }

    function qU(UU) {
      let {
        onSave: jU,
        onSkip: eU
      } = UU;
      return (0, nU.useEffect)((() => {
        (0, KU.j)()
      }), []), (0, TU.jsx)(pU.c, {
        onSave: jU,
        onSkip: eU,
        padDefaultFocus: !0
      })
    }
  },
  38882: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => wU
    });
    var nU = eU(1527),
      FU = eU(1899),
      OU = eU(5462),
      pU = eU(5716),
      KU = eU(5611),
      TU = eU(1435);

    function wU(UU) {
      let {
        children: jU
      } = UU;
      const {
        t: eU
      } = (0, nU.P)();
      return (0, TU.jsxs)(pU.b, {
        className: "SocialMenuBox SocialMenuParty",
        children: [(0, TU.jsx)(KU.g, {
          label: (0, TU.jsxs)(TU.Fragment, {
            children: [(0, TU.jsx)(FU.c, {
              name: "user-group"
            }), " ", eU("socialBar:party")]
          })
        }), (0, TU.jsx)(OU.c, {}), jU]
      })
    }
  },
  38922: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => TU,
      d: () => wU,
      f: () => qU
    });
    var nU = eU(2083),
      FU = eU(460),
      OU = eU(1414);
    const pU = 60;
    let KU = !1;

    function TU(UU) {
      if (!(0, nU.g)(window.location.pathname)) return void UU();
      let jU = 0;
      const eU = () => {
        jU++, (0, nU.g)(window.location.pathname) && jU < pU ? requestAnimationFrame(eU) : ((0, nU.g)(window.location.pathname) && console.warn("Store: its URL stayed after it closed"), requestAnimationFrame(UU))
      };
      requestAnimationFrame(eU)
    }

    function wU(UU, jU) {
      let {
        forPage: eU
      } = jU;
      KU = eU, OU.d.closePage(FU.q.COSMETIC_SHOP), TU(UU)
    }

    function qU() {
      const UU = KU;
      return KU = !1, UU
    }
  },
  13394: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => WU,
      g: () => zU,
      k: () => aU,
      o: () => tU,
      q: () => fU,
      t: () => HU
    });
    var nU = eU(789),
      FU = eU(448),
      OU = eU(423),
      pU = eU(13402),
      KU = eU(474);
    const TU = {
      skyblock: [pU.d]
    };
    var wU = eU(783),
      qU = eU(136),
      uU = eU(5236),
      AU = eU(32),
      lU = eU(2427),
      JU = eU(3185);
    const WU = {
      listedVariations: null,
      backgroundImage: uU.o,
      badges: [],
      category: null,
      title: null,
      variationTitle: null,
      description: null,
      ownerSocialPreviewWithoutLocation: null,
      ccu: null,
      favourites: null,
      isFavourite: null,
      useRejoinLastLobbyButton: null,
      showWorldsInsteadOfCustomLobbies: null,
      canCreateCustomLobbies: null,
      countdownInformation: null
    };

    function aU(UU, jU, eU) {
      var nU, FU;
      const OU = qU.b[UU];
      return (0, wU.I)(OU) ? null : {
        listedVariations: tU(UU),
        backgroundImage: (0, uU.k)(UU, (0, uU.d)(OU)),
        badges: (0, lU.filterBadges)(OU.badges),
        category: OU.type,
        title: eU(OU.title),
        variationTitle: OU.variationTitle ? eU(OU.variationTitle) : null,
        description: eU(OU.description),
        ownerSocialPreviewWithoutLocation: null,
        ccu: null !== jU ? null !== (nU = jU[UU]) && void 0 !== nU ? nU : 0 : null,
        favourites: null,
        isFavourite: null,
        useRejoinLastLobbyButton: OU.useRejoinLastLobbyButton,
        showWorldsInsteadOfCustomLobbies: OU.showWorldsInsteadOfCustomLobbies,
        canCreateCustomLobbies: null === (FU = OU.canCreateCustomLobbies) || void 0 === FU || FU,
        countdownInformation: (0, JU.k)(UU)
      }
    }

    function zU(UU, jU) {
      const eU = qU.e[UU.schematicId];
      return {
        listedVariations: [],
        backgroundImage: (0, uU.e)(UU, "large"),
        badges: [],
        category: UU.gameCategory,
        title: void 0 !== (null === eU || void 0 === eU ? void 0 : eU.title) ? jU(eU.title) : UU.name,
        variationTitle: null,
        description: void 0 !== (null === eU || void 0 === eU ? void 0 : eU.description) ? jU(eU.description) : UU.description,
        ownerSocialPreviewWithoutLocation: "owner" in UU ? UU.owner : null,
        ccu: UU.ccu,
        favourites: UU.favourites,
        isFavourite: null,
        useRejoinLastLobbyButton: "persistWorld" in UU ? UU.persistWorld : null,
        showWorldsInsteadOfCustomLobbies: !1,
        canCreateCustomLobbies: !0,
        countdownInformation: null
      }
    }

    function fU(UU, jU, eU, OU) {
      var pU;
      const KU = UU => {
          const eU = (0, nU.v)(UU),
            FU = jU.find((jU => "custom" === jU.type ? jU.schematicId === eU : jU.gameNameWithVariation === UU));
          return FU ? [...FU.recentLobbies] : []
        },
        TU = (0, lU.getRecentGameNameWithVariationLobbiesKey)(UU),
        wU = null !== (pU = AU.g.getItem(TU)) && void 0 !== pU ? pU : [],
        qU = [...KU(UU), ...wU],
        uU = [];
      for (const nU of qU)(0, FU.z)(nU) && !uU.includes(nU) && uU.push(nU);
      let JU = qU;
      if (eU) {
        const UU = KU("classic_worlds"),
          jU = qU.filter((jU => !UU.includes(jU)));
        JU = [...UU, ...jU]
      }
      const WU = [],
        aU = !1 === OU ? [] : JU;
      for (const nU of aU)(0, FU.z)(nU) || WU.includes(nU) || WU.push(nU);
      return {
        recentlyPlayedPublicLobbies: uU,
        recentlyPlayedCustomLobbies: WU
      }
    }

    function tU(UU) {
      var jU, eU, nU;
      return null !== (jU = null !== (eU = (0, OU.n)() ? function(UU) {
        for (const [jU, eU] of Object.entries(TU)) {
          const nU = [jU, ...eU.map((UU => (0, KU.Kb)(jU, UU)))];
          if (nU.includes(UU)) return nU
        }
        return null
      }(UU) : null) && void 0 !== eU ? eU : null === (nU = qU.b[UU]) || void 0 === nU ? void 0 : nU.listedVariations) && void 0 !== jU ? jU : null
    }

    function HU(UU) {
      var jU, eU;
      const nU = tU(UU);
      if (!nU || 0 === nU.length || nU.includes(UU)) return UU;
      const FU = AU.g.getItem((0, JU.o)(UU));
      return FU && nU.includes(FU) ? FU : null !== (jU = null === (eU = qU.b[UU]) || void 0 === eU ? void 0 : eU.defaultListedVariation) && void 0 !== jU ? jU : nU[0]
    }
  },
  38871: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => wU
    });
    var nU = eU(70),
      FU = eU(15),
      OU = eU(1527),
      pU = eU(5122),
      KU = eU(4599),
      TU = eU(1435);

    function wU(UU) {
      var jU, eU;
      let {
        page: nU
      } = UU;
      const {
        t: pU
      } = (0, OU.P)(), {
        gameState: wU
      } = (0, FU.p)(["gameState"]), uU = null === (jU = (0, KU.n)()) || void 0 === jU || null === (eU = jU.pageTitles) || void 0 === eU ? void 0 : eU[nU];
      return void 0 === uU || "inGame" === wU ? null : (0, TU.jsx)(qU, {
        text: pU(uU)
      })
    }

    function qU(UU) {
      let {
        text: jU
      } = UU;
      const eU = (0, nU.useRef)(null);
      return (0, pU.d)(eU, {
        minScale: .7,
        tooLong: "hide"
      }), (0, TU.jsx)("h1", {
        ref: eU,
        className: "HomeDesignPageTitle",
        children: jU
      })
    }
  },
  38869: (UU, jU, eU) => {
    eU.r(jU), eU.d(jU, {
      default: () => VF,
      shippedHomeDesignId: () => yF
    });
    var nU = eU(460),
      FU = eU(1406),
      OU = eU.n(FU),
      pU = eU(70),
      KU = eU(2051),
      TU = eU(15),
      wU = eU(1414),
      qU = eU(1424),
      uU = eU(2427),
      AU = eU(5785),
      lU = eU(6185),
      JU = eU(1447),
      WU = eU(1173),
      aU = eU(1466);
    const zU = 16,
      fU = {
        "320x50": [320, 50],
        "320x100": [320, 100],
        "300x250": [300, 250],
        "728x90": [728, 90],
        "160x600": [160, 600]
      };

    function tU(UU, jU) {
      return jU.tab + jU.down + fU[UU][1]
    }

    function HU(UU, jU) {
      return zU + tU(UU, jU)
    }

    function DU(UU, jU) {
      return fU[UU][0] + 32 <= jU
    }

    function RU(UU, jU, eU, nU) {
      let FU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "on",
        OU = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : jU;
      const pU = (0, aU.h)(jU, eU),
        KU = "off" === FU ? null : function(UU, jU, eU, nU) {
          var FU;
          return null !== (FU = ("tablet" === UU ? ["728x90", "320x100", "320x50"] : ["320x50"]).find((UU => fU[UU][0] + nU.across <= jU && fU[UU][1] <= .2 * eU && tU(UU, nU) <= .3 * eU))) && void 0 !== FU ? FU : null
        }(UU, OU, eU, nU);
      if (!pU) {
        const jU = "tablet" === UU ? "fitBox" : null;
        if ("railInstead" === FU && "tablet" === UU && 664 <= eU) return {
          anchor: null,
          rail: "160x600",
          inFlow: null,
          tile: "native",
          page: jU
        };
        const OU = null === KU ? 0 : HU(KU, nU);
        return {
          anchor: KU,
          rail: "tablet" === UU && 664 + OU <= eU ? "160x600" : null,
          inFlow: null,
          tile: "native",
          page: jU
        }
      }
      let TU = null;
      return "tablet" === UU && DU("728x90", jU) ? TU = "728x90" : DU("320x100", jU) && (TU = "320x100"), {
        anchor: KU,
        rail: null,
        inFlow: TU,
        tile: "native",
        page: null
      }
    }
    var LU = eU(4599),
      SU = eU(1329),
      cU = eU(1435);
    const NU = {
      adType: "leaderboard",
      adId: 3,
      adAlias: "banner_homepage"
    };

    function XU(UU, jU) {
      var eU, nU, FU;
      const OU = "/" === (0, KU.u)().pathname && null !== (eU = null === (nU = (0, LU.n)()) || void 0 === nU || null === (FU = nU.ads) || void 0 === FU ? void 0 : FU.anchor) && void 0 !== eU ? eU : "on";
      return (0, WU.o)(((eU, nU) => null === jU ? "none" : function(UU, jU, eU, nU, FU, OU, pU) {
        var KU;
        return "desktop" === UU ? "none" : null !== (KU = RU(UU, eU, nU, FU, OU, pU)[jU]) && void 0 !== KU ? KU : "none"
      }((0, SU.e)(), "anchor", eU, nU, UU, OU, jU)), [UU, OU, jU])
    }

    function oU(UU) {
      var jU, eU;
      let {
        covered: FU = !1
      } = UU;
      const KU = function() {
          const {
            hideAds: UU
          } = (0, TU.p)(["hideAds"]), jU = (0, qU.g)((0, wU.i)(), nU.q.SEASON_PASS);
          return (0, JU.b)() && !UU && !jU
        }(),
        WU = function() {
          var UU, jU;
          const {
            menuCoversPage: eU,
            gameState: nU
          } = (0, TU.p)(["menuCoversPage", "gameState"]), FU = (0, wU.h)();
          return (!0 === (null === (UU = (0, LU.n)()) || void 0 === UU || null === (jU = UU.ads) || void 0 === jU ? void 0 : jU.everyPage) || !FU && !eU) && ("landingPage" === nU || "studio" === nU)
        }(),
        aU = (0, pU.useRef)(null),
        tU = (0, pU.useRef)(null),
        DU = function(UU, jU) {
          const [eU, nU] = (0, pU.useState)(null);
          return (0, pU.useEffect)((() => {
            const eU = UU.current,
              FU = jU.current;
            let OU = 0,
              pU = 0;
            const KU = new ResizeObserver((UU => {
              for (const jU of UU) jU.target === eU ? OU = jU.contentRect.width : pU = jU.contentRect.width;
              OU > 0 && pU > 0 && nU((UU => (null === UU || void 0 === UU ? void 0 : UU.band) === OU && UU.remPx === pU ? UU : {
                band: OU,
                remPx: pU
              }))
            }));
            return KU.observe(eU), KU.observe(FU), () => {
              KU.disconnect()
            }
          }), [UU, jU]), eU
        }(aU, tU),
        [RU] = (0, pU.useState)(uU.getRemInPx),
        SU = (oU = null !== (jU = null === DU || void 0 === DU ? void 0 : DU.remPx) && void 0 !== jU ? jU : RU, (0, pU.useMemo)((() => (0, lU.d)(oU, .5)), [oU]));
      var oU;
      const EU = XU(SU, null !== (eU = null === DU || void 0 === DU ? void 0 : DU.band) && void 0 !== eU ? eU : null),
        BU = KU && "none" !== EU,
        ZU = BU ? HU(EU, SU) : null,
        [rU, YU] = "none" === EU ? [0, 0] : function(UU) {
          return fU[UU]
        }(EU),
        IU = Math.ceil(rU + SU.across),
        GU = Math.ceil(YU + SU.down),
        hU = (0, pU.useMemo)((() => ({
          maxDims: {
            width: IU,
            height: GU
          }
        })), [IU, GU]),
        VU = (0, pU.useRef)(null),
        yU = (0, pU.useRef)(null),
        iU = (0, pU.useRef)(null),
        gU = (0, pU.useCallback)((UU => {
          var jU;
          const eU = yU.current,
            nU = VU.current,
            FU = aU.current;
          if (null === eU || null === nU || null === FU) return;
          let OU = null;
          if (null !== UU) {
            var pU;
            const jU = nU.getBoundingClientRect(),
              {
                ad: eU
              } = UU,
              KU = null !== (pU = UU.tab) && void 0 !== pU ? pU : eU,
              TU = Math.min(eU.left, KU.left) - zU,
              wU = Math.min(eU.top, KU.top) - zU,
              qU = Math.min(eU.bottom + zU, FU.getBoundingClientRect().bottom);
            OU = {
              left: TU - jU.left,
              top: wU - jU.top,
              width: Math.max(eU.right, KU.right) + zU - TU,
              height: qU - wU
            }
          }
          const KU = null === OU ? "none" : `${OU.left} ${OU.top} ${OU.width} ${OU.height}`;
          (null === (jU = iU.current) || void 0 === jU ? void 0 : jU.ring) === eU && iU.current.place === KU || (iU.current = {
            ring: eU,
            place: KU
          }, null !== OU ? (eU.style.display = "", eU.style.left = `${OU.left}px`, eU.style.top = `${OU.top}px`, eU.style.width = `${OU.width}px`, eU.style.height = `${OU.height}px`) : eU.style.display = "none")
        }), []);
      return (0, pU.useLayoutEffect)((() => {
        const UU = document.documentElement.classList;
        return UU.add("HomeDesignAnchorAd"), () => {
          UU.remove("HomeDesignAnchorAd")
        }
      }), []), (0, pU.useLayoutEffect)((() => {
        if (null === ZU) return;
        const UU = document.documentElement.style;
        return UU.setProperty("--home-ad-anchor-clearance", `calc(${ZU}px + var(--home-ad-foot))`), () => {
          UU.removeProperty("--home-ad-anchor-clearance")
        }
      }), [ZU]), (0, cU.jsxs)("aside", {
        ref: aU,
        className: OU()("HomeDesignAd", "HomeDesignAd-anchor", {
          HomeDesignAdHidden: !BU || !WU
        }),
        "aria-label": BU ? "Advertisement" : void 0,
        children: [(0, cU.jsx)("span", {
          ref: tU,
          className: "HomeDesignAdRemProbe"
        }), BU && (0, cU.jsxs)("div", {
          ref: VU,
          className: "HomeDesignAdHolder",
          children: [(0, cU.jsx)("div", {
            ref: yU,
            className: "HomeDesignAdRing"
          }), (0, cU.jsx)(AU.b, {
            info: NU,
            sizeInfo: hU,
            showing: WU,
            covered: FU,
            verticalAlign: "end",
            horizontalAlign: "center",
            noFillShowBloxdAdProbability: 0,
            extraContrastBackgroundBox: "bottom",
            contrastFrameScale: .5,
            holdFramedSize: !0,
            onFramedAd: gU
          })]
        })]
      })
    }
    var EU = eU(91),
      BU = eU(5455),
      ZU = eU(7328),
      rU = eU(6735),
      YU = eU(6742),
      IU = eU(38871),
      GU = eU(1972),
      hU = eU(5568),
      VU = (eU(38877), eU(2240)),
      yU = eU(38882);

    function iU() {
      return (0, VU.f)(), (0, cU.jsx)("div", {
        className: "SocialMenu PartyHomeOldPage",
        children: (0, cU.jsx)("div", {
          className: "SocialMenuSide",
          children: (0, cU.jsx)(yU.b, {})
        })
      })
    }
    let gU = !1;
    const QU = new Set;

    function CU(UU) {
      gU = UU;
      for (const jU of QU) jU()
    }

    function mU() {
      wU.d.close(), CU(!0)
    }

    function kU() {
      CU(!1)
    }

    function sU() {
      const [UU, jU] = (0, pU.useState)(gU);
      return (0, pU.useEffect)((() => {
        const UU = () => {
          jU(gU)
        };
        return QU.add(UU), UU(), () => {
          QU.delete(UU)
        }
      }), []), UU
    }

    function bU() {
      var UU;
      const jU = sU();
      (0, pU.useLayoutEffect)((() => {
        if (jU) return TU.e.set({
          menuCoversPage: !0
        }), () => {
          TU.e.set({
            menuCoversPage: !1
          })
        }
      }), [jU]);
      const eU = !0 === (null === (UU = (0, LU.n)()) || void 0 === UU ? void 0 : UU.partyPageUnderPopups),
        nU = (0, wU.o)(),
        FU = (0, pU.useRef)(nU);
      return (0, pU.useEffect)((() => {
        const UU = null === FU.current && null !== nU;
        FU.current = nU, jU && eU && UU && kU()
      }), [jU, eU, nU]), jU ? (0, EU.createPortal)((0, cU.jsxs)("div", {
        className: "H16PartyPage",
        children: [(0, cU.jsxs)("div", {
          className: "H16PartyPageBody",
          children: [(0, hU.b)() && (0, cU.jsx)(iU, {}), !(0, hU.b)() && (0, cU.jsx)(BU.b, {
            close: kU,
            error: null,
            partyTop: (0, cU.jsx)(ZU.c, {
              onPartyPage: !0
            }),
            givesWay: !eU
          })]
        }), (0, cU.jsx)(IU.e, {
          page: "party"
        }), (0, cU.jsx)(YU.d, {
          inPage: !0
        }), (0, cU.jsx)(rU.k, {
          overMenu: !0,
          onClick: kU,
          balance: !1
        })]
      }), eU ? (0, GU.e)() : document.body) : null
    }
    var MU = eU(3e3);
    let xU = !1;
    const vU = new Set;

    function PU(UU) {
      xU = UU;
      for (const jU of vU) jU()
    }

    function dU() {
      PU(!1)
    }

    function Uj() {
      const [UU, jU] = (0, pU.useState)(xU);
      return (0, pU.useEffect)((() => {
        const UU = () => {
          jU(xU)
        };
        return vU.add(UU), UU(), () => {
          vU.delete(UU)
        }
      }), []), UU
    }

    function jj() {
      const UU = Uj(),
        jU = (0, pU.useRef)(null);
      return (0, pU.useLayoutEffect)((() => {
        if (UU) return TU.e.set({
          menuCoversPage: !0
        }), () => {
          TU.e.set({
            menuCoversPage: !1
          })
        }
      }), [UU]), UU ? (0, EU.createPortal)((0, cU.jsxs)("div", {
        className: "H20AlertsPage",
        children: [(0, cU.jsx)(MU.e, {
          containerRef: jU,
          anchor: null,
          close: dU
        }), (0, cU.jsx)(rU.k, {
          overMenu: !0,
          onClick: dU
        })]
      }), (0, GU.e)()) : null
    }
    var ej = eU(4542),
      nj = eU(4538),
      Fj = eU(966),
      Oj = eU(38888),
      pj = eU(2037),
      Kj = eU(6194),
      Tj = eU(4562),
      wj = eU(6199);
    let qj = 0;
    var uj = eU(858),
      Aj = eU(113),
      lj = eU(2972),
      Jj = eU(3306),
      Wj = eU(1853),
      aj = eU(3191),
      zj = eU(4496),
      fj = eU(3319),
      tj = eU(4607),
      Hj = eU(6887),
      Dj = eU(4549),
      Rj = eU(1527),
      Lj = eU(5232),
      Sj = eU(5421),
      cj = eU(5400);
    const Nj = 2 * Math.PI * 13;

    function Xj(UU) {
      let {
        pass: jU
      } = UU;
      return (0, cU.jsxs)("span", {
        className: "H1PassRing",
        role: "img",
        "aria-label": `Tier ${jU.tier}`,
        children: [(0, cU.jsxs)("svg", {
          viewBox: "0 0 32 32",
          "aria-hidden": "true",
          children: [(0, cU.jsx)("circle", {
            className: "H1PassRingTrack",
            cx: "16",
            cy: "16",
            r: 13
          }), (0, cU.jsx)("circle", {
            className: "H1PassRingFill",
            cx: "16",
            cy: "16",
            r: 13,
            strokeDasharray: `${Nj*jU.progress} ${Nj}`,
            transform: "rotate(-90 16 16)"
          })]
        }), (0, cU.jsx)("span", {
          className: "H1PassRingTier",
          children: jU.tier
        })]
      })
    }

    function oj(UU, jU, eU) {
      Wj.NotificationProvider.showCustomPopup({
        body: () => (0, cU.jsx)(zj.c, {
          title: UU,
          subtitle: jU,
          links: eU
        })
      })
    }
    const Ej = "mobileIos" !== uj.siteUsed && "mobileAndroid" !== uj.siteUsed && "crazygames" !== uj.siteUsed && "desktopMicrosoftStore" !== uj.siteUsed && "msnPlay" !== uj.siteUsed;

    function Bj(UU) {
      let {
        openFriends: jU,
        goHome: eU,
        scrollToVideos: FU,
        isHomeRoot: OU,
        tablet: pU
      } = UU;
      const {
        t: KU
      } = (0, Rj.P)(), {
        friends: qU,
        requests: uU,
        invites: AU
      } = (0, VU.i)(), {
        partyInformation: lU
      } = (0, aj.m)(), {
        unreadCount: JU
      } = (0, lj.h)(), WU = (0, fj.C)(), {
        storeShown: aU,
        pointing: zU
      } = (0, tj.h)(), {
        state: fU
      } = (0, Hj.t)(), tU = function() {
        var UU, jU, eU;
        const nU = (0, Sj.l)(),
          FU = (0, Sj.h)();
        if (null === nU || "noSeason" === FU.status) return null;
        const OU = "loaded" === FU.status ? FU.view : null,
          pU = Date.now(),
          KU = null === OU ? pU < nU.endsAtMs : (0, cj.p)(OU, pU);
        return {
          tier: null !== (UU = null === OU || void 0 === OU ? void 0 : OU.tier) && void 0 !== UU ? UU : 0,
          progress: null === OU || OU.xpForNextTier <= 0 ? 0 : OU.xpIntoTier / OU.xpForNextTier,
          claimable: null !== (jU = null === OU || void 0 === OU ? void 0 : OU.claimable.length) && void 0 !== jU ? jU : 0,
          timeLeft: KU ? `${(0,Lj.c)(((null!==(eU=null===OU||void 0===OU?void 0:OU.endsAtMs)&&void 0!==eU?eU:nU.endsAtMs)-pU)/6e4).split(" ")[0]} left` : null,
          gifting: null !== nU.gifting
        }
      }(), HU = (0, Dj.e)(), DU = (0, VU.e)(qU).length, RU = [];
      let LU;
      AU.length > 0 && RU.push({
        text: 1 === AU.length ? KU("socialBar:inviteCountShortOne") : KU("socialBar:inviteCountShort", {
          count: AU.length
        })
      }), uU.length > 0 && RU.push({
        text: 1 === uU.length ? KU("socialBar:friendRequestCountShortOne") : KU("socialBar:friendRequestCountShort", {
          count: uU.length
        })
      }), DU > 0 && RU.push({
        text: KU("socialBar:onlineFriendCountShort", {
          count: DU
        }),
        online: !0
      }), null !== tU && tU.claimable > 0 ? LU = {
        text: `Claim ${tU.claimable}`
      } : null !== tU && pU && null !== tU.timeLeft && (LU = {
        text: tU.timeLeft
      });
      return [null === tU ? null : {
        id: "pass",
        label: "Pass",
        icon: "star",
        glyph: (0, cU.jsx)(Xj, {
          pass: tU
        }),
        badge: LU,
        railRank: 4,
        run: () => {
          (0, Jj.e)("homeStrip")
        }
      }, {
        id: "home",
        label: "Home",
        icon: "house",
        railRank: 1,
        current: OU,
        to: "/",
        run: eU
      }, Aj.featureFlags.useSocialFeatures ? {
        id: "friends",
        label: null === lU ? "Friends" : `Party (${lU.memberSocialPreviews.length+1})`,
        icon: "user-group",
        badge: RU.at(0),
        secondBadge: RU.at(1),
        railRank: 2,
        run: jU
      } : null, {
        id: "create",
        label: KU("general:create"),
        icon: "hammer",
        railRank: 3,
        to: "/studio"
      }, aU ? {
        id: "shop",
        label: "Shop",
        icon: "store",
        badge: null !== WU || zU ? {
          text: "New"
        } : void 0,
        railRank: 5,
        run: () => {
          (0, fj.s)({
            mode: "self",
            source: "homeHeader"
          })
        }
      } : null, {
        id: "search",
        label: KU("general:search"),
        icon: "magnifying-glass",
        railRank: 6,
        run: () => {
          TU.e.set({
            searchOpen: !0
          })
        }
      }, {
        id: "alerts",
        label: "Alerts",
        icon: "bell",
        badge: JU > 0 ? {
          text: `${JU} new`
        } : void 0,
        railRank: null
      }, {
        id: "settings",
        label: "Settings",
        icon: "gear",
        railRank: null,
        run: () => {
          wU.d.openPage(nU.q.SETTINGS)
        }
      }, null !== tU && tU.gifting ? {
        id: "gifting",
        label: "Gifting",
        icon: "gift",
        railRank: null,
        run: () => {
          (0, Jj.e)("homeStripGifting", "gifting")
        }
      } : null, OU && (0, Hj.h)(fU) ? {
        id: "picks",
        label: "Change picks",
        icon: "gamepad",
        railRank: null,
        run: Hj.i
      } : null, Aj.featureFlags.canUseYoutubeHomepage && OU ? {
        id: "videos",
        label: "Videos",
        icon: "video",
        railRank: null,
        run: FU
      } : null, {
        id: "socials",
        label: "Follow us",
        icon: "comment-dots",
        railRank: null,
        run: () => {
          oj(KU("homePage:socialsPopupTitle"), KU("homePage:socialsPopupSubtitle"), nU.oc)
        }
      }, Ej ? {
        id: "apps",
        label: "Get the app",
        icon: "download",
        railRank: null,
        run: () => {
          oj(KU("homePage:appsPopupTitle"), KU("homePage:appsPopupSubtitle"), nU.H)
        }
      } : null, HU ? {
        id: "install",
        label: KU("general:install"),
        icon: "download",
        railRank: null,
        run: () => {
          (0, Dj.b)()
        }
      } : null].filter((UU => null !== UU))
    }

    function Zj(UU, jU) {
      return `${UU<600&&jU>=UU?"bar":"rail"} ${jU>500&&UU>=600?"tablet":"phone"} ${UU>jU?"sideways":"upright"} ${jU}`
    }

    function rj() {
      const [UU, jU, eU, nU] = (0, WU.o)(Zj).split(" ");
      return {
        bar: "bar" === UU,
        tablet: "tablet" === jU,
        sideways: "sideways" === eU,
        height: Number(nU)
      }
    }

    function Yj() {
      const [UU, jU] = (0, pU.useState)({
        left: 0,
        right: 0,
        bottom: 0
      });
      return [UU, (0, pU.useMemo)((() => {
        const UU = UU => {
          let eU = null;
          return nU => {
            var FU;
            null === (FU = eU) || void 0 === FU || FU.disconnect(), eU = null, null !== nU && (eU = new ResizeObserver((() => {
              const eU = "bottom" === UU ? nU.offsetHeight : nU.offsetWidth;
              jU((jU => jU[UU] === eU ? jU : {
                ...jU,
                [UU]: eU
              }))
            })), eU.observe(nU, {
              box: "border-box"
            }))
          }
        };
        return {
          left: UU("left"),
          right: UU("right"),
          bottom: UU("bottom")
        }
      }), [])]
    }

    function Ij() {
      var UU, jU;
      const eU = null !== (UU = null === (jU = screen.orientation) || void 0 === jU ? void 0 : jU.angle) && void 0 !== UU ? UU : "number" === typeof window.orientation ? window.orientation : 0;
      return 90 === eU ? "left" : 270 === eU || -90 === eU ? "right" : null
    }

    function Gj() {
      const [UU, jU] = (0, pU.useState)(Ij);
      return (0, pU.useEffect)((() => (0, WU.q)((() => {
        jU(Ij())
      }))), []), UU
    }

    function hj(UU, jU) {
      return UU.left !== UU.right ? UU.right > UU.left ? "right" : "left" : UU.left > 0 && null !== jU ? jU : "left"
    }
    var Vj = eU(1899),
      yj = eU(1629);

    function ij(UU) {
      let {
        badge: jU
      } = UU;
      return (0, cU.jsxs)("span", {
        className: OU()("H1ActionBadge", {
          H1ActionBadgeOnline: !0 === jU.online
        }),
        children: [void 0 !== jU.icon && (0, cU.jsx)(Vj.c, {
          className: "H1ActionBadgeIcon",
          name: jU.icon
        }), jU.text]
      })
    }

    function gj(UU) {
      var jU;
      let {
        action: eU,
        look: nU,
        expanded: FU,
        selected: pU = !1
      } = UU;
      const KU = [];
      void 0 !== eU.badge && KU.push(eU.badge), void 0 !== eU.secondBadge && KU.push(eU.secondBadge);
      const TU = KU.length > 1,
        wU = OU()({
          nav: "H1NavItem",
          tile: "H1Tile",
          head: "H1HeadLink"
        } [nU], `H1Action-${eU.id}`, {
          H1NavItemCurrent: pU,
          H1ActionStacked: TU
        }),
        qU = (0, cU.jsxs)(cU.Fragment, {
          children: [!TU && (0, cU.jsx)("span", {
            className: "H1ActionGlyph",
            children: null !== (jU = eU.glyph) && void 0 !== jU ? jU : (0, cU.jsx)(Vj.c, {
              name: eU.icon
            })
          }), TU && (0, cU.jsx)("span", {
            className: "H1ActionBadges",
            children: KU.map((UU => (0, cU.jsx)(ij, {
              badge: UU
            }, UU.text)))
          }), (0, cU.jsx)("span", {
            className: "H1ActionLabel",
            children: eU.label
          }), 1 === KU.length && (0, cU.jsx)(ij, {
            badge: KU[0]
          })]
        });
      return void 0 !== eU.to ? (0, cU.jsx)(pj.LinkPreserveSearch, {
        to: eU.to,
        className: wU,
        "aria-current": !0 === eU.current ? "page" : void 0,
        "data-pad-focusable": !0,
        showPress: !0,
        onClick: UU => {
          var jU;
          !0 === eU.current && UU.preventDefault(), null === (jU = eU.run) || void 0 === jU || jU.call(eU)
        },
        children: qU
      }) : (0, cU.jsx)("button", {
        type: "button",
        className: wU,
        "aria-expanded": FU,
        "data-pad-focusable": !0,
        ...yj.e,
        onClick: eU.run,
        children: qU
      })
    }

    function Qj(UU) {
      let {
        actions: jU,
        moreBadge: eU,
        open: nU,
        onMore: FU
      } = UU;
      return (0, cU.jsxs)("nav", {
        className: "H1Nav",
        "aria-label": "Home",
        children: [jU.map((UU => {
          const jU = "friends" === UU.id ? "friends" === nU : void 0;
          return (0, cU.jsx)(gj, {
            action: UU,
            look: "nav",
            expanded: jU,
            selected: null === nU ? !0 === UU.current : !0 === jU
          }, UU.id)
        })), (0, cU.jsx)(gj, {
          action: {
            id: "more",
            label: "More",
            icon: "ellipsis",
            badge: eU,
            railRank: null,
            run: FU
          },
          look: "nav",
          expanded: "more" === nU,
          selected: "more" === nU
        })]
      })
    }
    var Cj = eU(1637),
      mj = eU(4554),
      kj = eU(2968),
      sj = eU(5440),
      bj = eU(4717),
      Mj = eU(4726),
      xj = eU(4234),
      vj = eU(2776),
      Pj = eU(1979);

    function dj(UU) {
      let {
        action: jU
      } = UU;
      return (0, cU.jsxs)("div", {
        className: "H1Tile H1TileAlerts",
        children: [(0, cU.jsx)(kj.b, {
          placement: "socialBar"
        }), (0, cU.jsx)("span", {
          className: "H1ActionLabel",
          children: jU.label
        }), void 0 !== jU.badge && (0, cU.jsx)(ij, {
          badge: jU.badge
        })]
      })
    }

    function Ue(UU) {
      let {
        actions: jU,
        close: eU,
        label: nU = "More"
      } = UU;
      const FU = (0, pU.useRef)(null);
      (0, Cj.r)("overlay", FU, eU);
      const OU = (0, bj.h)(),
        KU = (0, vj.usePurchasesAllowed)();
      return (0, cU.jsxs)("div", {
        ref: FU,
        className: "H1Sheet H1MoreSheet",
        role: "dialog",
        "aria-label": nU,
        children: [(0, cU.jsxs)("div", {
          className: "H1SheetHead",
          children: [(0, cU.jsx)(mj.b, {}), (0, cU.jsxs)(Pj.T, {
            className: "H1SheetClose",
            onClick: eU,
            children: [(0, cU.jsx)(Vj.c, {
              name: "xmark"
            }), (0, cU.jsx)("span", {
              children: "Close"
            })]
          })]
        }), (0, cU.jsxs)("div", {
          className: "H1SheetBody",
          children: [(0, cU.jsxs)("div", {
            className: "H1MoreProfile",
            children: [(0, cU.jsx)(sj.e, {}), KU && null !== OU && (0, cU.jsx)(Mj.e, {
              kind: OU,
              labelKeys: (0, xj.n)(Date.now()).socialBarKeys,
              className: "H1MoreRank",
              source: "socialBar"
            })]
          }), (0, cU.jsx)("div", {
            className: "H1Tiles",
            children: jU.map((UU => "alerts" === UU.id ? (0, cU.jsx)(dj, {
              action: UU
            }, UU.id) : (0, cU.jsx)(gj, {
              action: UU,
              look: "tile"
            }, UU.id)))
          }), (0, cU.jsxs)("footer", {
            className: "H1SheetFooter",
            children: [(0, cU.jsx)(pj.LinkPreserveSearch, {
              to: "/terms-of-service",
              onClick: eU,
              children: "Terms of Service"
            }), (0, cU.jsx)(pj.LinkPreserveSearch, {
              to: "/privacy-policy",
              onClick: eU,
              children: "Privacy Policy"
            })]
          })]
        })]
      })
    }
    var je = eU(1985),
      ee = eU(5576),
      ne = eU(5639),
      Fe = eU(5449),
      Oe = eU(5468),
      pe = eU(5642),
      Ke = eU(5630),
      Te = eU(5609);

    function we() {
      wU.d.openPage(nU.q.SOCIAL)
    }

    function qe(UU) {
      let {
        close: jU,
        children: eU
      } = UU;
      const nU = (0, pU.useRef)(null);
      (0, Cj.r)("overlay", nU, jU);
      const {
        followsLeader: FU
      } = (0, aj.m)(), {
        loading: OU,
        friends: KU,
        requests: TU,
        sameNetwork: wU
      } = (0, VU.i)(), {
        leftGame: qU,
        coPlayers: uU
      } = (0, pe.i)(!0), AU = (0, ne.b)(KU, wU);
      return (0, cU.jsxs)("div", {
        ref: nU,
        className: "H1Sheet H1FriendsDrawer",
        role: "dialog",
        "aria-label": "Friends",
        children: [(0, cU.jsxs)("div", {
          className: "H1SheetHead",
          children: [(0, cU.jsx)(Fe.b, {
            surface: "sidebar",
            wide: !0
          }), (0, cU.jsxs)(Pj.T, {
            className: "H1SheetClose",
            onClick: jU,
            children: [(0, cU.jsx)(Vj.c, {
              name: "xmark"
            }), (0, cU.jsx)("span", {
              children: "Close"
            })]
          })]
        }), (0, cU.jsxs)("div", {
          className: "H1FriendsMain",
          children: [eU, (0, cU.jsxs)("div", {
            className: "H1FriendsTop",
            children: [(0, cU.jsx)(ZU.c, {}), TU.length > 0 && (0, cU.jsxs)(Pj.Z, {
              className: "H1FriendsRequests",
              showPress: !0,
              onClick: we,
              analyticsClick: {
                id: "social.open_menu",
                value: "friends_header"
              },
              children: [(0, cU.jsx)(Vj.c, {
                name: "user-plus"
              }), " ", 1 === TU.length ? "1 friend request" : `${TU.length} friend requests`]
            })]
          }), (0, cU.jsxs)("div", {
            className: "H1FriendsList",
            children: [null !== qU && uU.length > 0 && (0, cU.jsx)(pe.f, {
              leftGame: qU,
              coPlayers: uU,
              inSidebar: !0
            }), OU && (0, cU.jsx)(je.e, {}), !OU && wU.length > 0 && (0, cU.jsxs)("section", {
              className: "H1FriendsSection",
              children: [(0, cU.jsxs)("h3", {
                className: "H1FriendsSectionTitle",
                children: [(0, cU.jsx)(Vj.c, {
                  name: "wifi"
                }), " On your network"]
              }), (0, cU.jsx)(Ke.c, {
                players: wU,
                friends: KU,
                followsLeader: FU
              })]
            }), !OU && AU.length > 0 && (0, cU.jsxs)("section", {
              className: "H1FriendsSection",
              children: [(0, cU.jsxs)("h3", {
                className: "H1FriendsSectionTitle",
                children: ["All friends (", KU.length, ")"]
              }), (0, cU.jsx)(Te.c, {
                lazyLoadedClassName: "PlayerRows",
                observerUpdateDeps: [KU, wU],
                observerRoot: "H1FriendsMain",
                children: AU.map(((UU, jU) => (0, cU.jsx)(Oe.f, {
                  playerSocialPreview: UU,
                  isFriend: !0,
                  hideFriendBadge: !0,
                  onFriendRemoved: UU => {
                    VU.d.removeFriendFromState(UU)
                  },
                  zIndex: AU.length - jU,
                  children: (0, cU.jsx)(Oe.b, {
                    friend: UU,
                    followsLeader: FU,
                    analyticsSurface: "social_bar"
                  })
                }, `${UU.name}_${UU.isError}`)))
              })]
            })]
          }), (0, cU.jsxs)("div", {
            className: "H1FriendsFoot",
            children: [(0, cU.jsxs)(Pj.Z, {
              className: "H1FriendsFootButton",
              showPress: !0,
              onClick: we,
              analyticsClick: {
                id: "social.open_menu",
                value: "no_friends_add"
              },
              children: [(0, cU.jsx)(Vj.c, {
                name: "user-plus"
              }), " Add friend"]
            }), (0, cU.jsx)(ee.d, {
              surface: "home_no_friends"
            })]
          })]
        })]
      })
    }
    var ue = eU(3139),
      Ae = eU(4280),
      le = eU(6792);

    function Je(UU) {
      let {
        invite: jU
      } = UU;
      const {
        t: eU
      } = (0, Rj.P)();
      return (0, cU.jsxs)("li", {
        className: "H1Invite",
        children: [(0, cU.jsx)("span", {
          className: "H1InviteFace",
          children: (0, cU.jsx)(Ae.b, {
            invite: jU
          })
        }), (0, cU.jsx)("span", {
          className: "H1InviteText",
          children: (0, cU.jsx)(Ae.e, {
            invite: jU
          })
        }), "playRequest" === jU.destination.kind && (0, cU.jsx)("span", {
          className: "H1InviteAnswers",
          children: (0, cU.jsx)(le.e, {
            invite: jU,
            showKeys: !1,
            surface: "toast"
          })
        }), "playRequest" !== jU.destination.kind && (0, cU.jsx)(Pj.o, {
          className: "H1InviteJoin",
          analyticsClick: (0, ue.j)(jU, !0, "social_menu"),
          onClick: () => {
            (0, ue.i)(jU)
          },
          children: eU("general:join")
        })]
      })
    }

    function We() {
      const {
        invites: UU
      } = (0, VU.i)();
      return 0 === UU.length ? null : (0, cU.jsx)("ul", {
        className: "H1Invites",
        "aria-label": "Invites",
        children: UU.map((UU => (0, cU.jsx)(Je, {
          invite: UU
        }, UU.id)))
      })
    }

    function ae(UU) {
      const {
        t: jU
      } = (0, Rj.P)(), {
        friends: eU,
        requests: nU,
        invites: FU
      } = (0, VU.i)(), {
        leftGame: OU,
        coPlayers: pU
      } = (0, pe.i)(!0);
      if (FU.length > 0) return {
        text: UU ? String(FU.length) : 1 === FU.length ? jU("socialBar:inviteCountShortOne") : jU("socialBar:inviteCountShort", {
          count: FU.length
        })
      };
      if (null !== OU && pU.length > 0) return {
        text: "Add players"
      };
      if (nU.length > 0) {
        const eU = 1 === nU.length ? jU("socialBar:friendRequestCountShortOne") : jU("socialBar:friendRequestCountShort", {
          count: nU.length
        });
        return {
          text: UU ? String(nU.length) : eU
        }
      }
      const KU = (0, VU.e)(eU).length;
      return KU > 0 ? {
        text: jU("socialBar:onlineFriendCountShort", {
          count: KU
        }),
        online: !0
      } : void 0
    }
    var ze = eU(127),
      fe = eU(1390),
      te = eU(136),
      He = eU(3185),
      De = eU(7319),
      Re = eU(2076),
      Le = eU(32),
      Se = eU(3182),
      ce = eU(7406),
      Ne = eU(13394),
      Xe = eU(7138),
      oe = eU(2228),
      Ee = eU(1180);

    function Be(UU, jU) {
      var eU;
      const nU = te.b[jU];
      return UU(null !== (eU = nU.variationTitle) && void 0 !== eU ? eU : nU.title)
    }

    function Ze(UU) {
      var jU;
      let {
        flip: eU,
        close: nU
      } = UU;
      const {
        t: FU
      } = (0, Rj.P)(), KU = (0, pj.useNavigatePreserveSearch)(), {
        game: TU,
        flippedAt: wU
      } = eU, qU = null !== (jU = (0, Ne.o)(TU)) && void 0 !== jU ? jU : [], [uU, AU] = (0, pU.useState)((() => (0, Ne.t)(TU))), lU = (0, Se.n)({
        kind: "play",
        gameNameWithVariation: uU,
        lobbyName: null
      }), JU = (0, pU.useRef)(null), [WU, aU] = (0, pU.useState)(!1);
      return (0, pU.useEffect)((() => {
        const UU = window.setTimeout((() => {
          aU(!0)
        }), 250 - (performance.now() - wU));
        return () => {
          window.clearTimeout(UU)
        }
      }), [wU]), (0, pU.useEffect)((() => {
        const UU = () => {
          JU.current.scrollIntoView({
            block: "nearest",
            behavior: "smooth"
          })
        };
        return UU(), (0, Ee.g)("(orientation: portrait)", UU)
      }), []), (0, Cj.r)("overlay", JU, nU), (0, pU.useEffect)((() => (0, oe.p)(nU)), [nU]), (0, cU.jsx)("div", {
        ref: JU,
        className: OU()("H10Face", {
          H10FaceModes: qU.length > 1,
          H10FaceArming: !WU
        }),
        role: "group",
        "aria-label": Be(FU, TU),
        children: (0, cU.jsxs)("div", {
          className: "H10FaceBody",
          children: [(0, cU.jsx)("span", {
            className: "H10FaceTitle",
            children: Be(FU, TU)
          }), (0, cU.jsx)(Pj.o, {
            className: "H10FacePlay",
            padDefaultFocus: !0,
            disabled: lU.requested,
            analyticsClick: (0, Xe.g)("tile_flip", uU),
            onClick: function() {
              WU && !(0, Se.k)(uU, null, "game_page", !1) && ((0, ce.e)(), KU((0, ze.e)(uU)))
            },
            children: (0, cU.jsxs)("span", {
              className: "H10FacePlayInner",
              children: [!lU.asksLeader && !lU.requested && (0, cU.jsx)(Vj.c, {
                name: "play"
              }), (0, Se.c)(FU, lU, "general:play")]
            })
          }), (0, cU.jsxs)("div", {
            className: "H10FaceRow",
            children: [qU.length > 1 && (0, cU.jsxs)("label", {
              className: "H10FaceMode",
              children: [(0, cU.jsx)("span", {
                className: "VisuallyHidden",
                children: "Mode"
              }), (0, cU.jsx)("select", {
                value: uU,
                "data-pad-focusable": !0,
                onChange: UU => {
                  const jU = UU.target.value;
                  AU(jU), Le.g.setItem((0, He.o)(jU), jU)
                },
                children: qU.map((UU => (0, cU.jsx)("option", {
                  value: UU,
                  children: Be(FU, UU)
                }, UU)))
              }), (0, cU.jsx)(Vj.c, {
                name: "caret-down"
              })]
            }), (0, cU.jsxs)(pj.LinkPreserveSearch, {
              to: (0, Re.y)(uU),
              className: "H10FaceInfo",
              "data-pad-focusable": !0,
              showPress: !0,
              children: [(0, cU.jsx)(Vj.c, {
                name: "circle-info"
              }), "Info"]
            })]
          })]
        })
      })
    }

    function re(UU) {
      var jU, eU;
      const nU = null === (jU = /^\/game\/([^/]+)$/.exec(UU.pathname)) || void 0 === jU ? void 0 : jU[1];
      if (void 0 === nU) return null;
      const FU = (0, ze.k)(decodeURIComponent(nU));
      return void 0 === te.b[FU] || fe.c.includes(FU) || "classic_worlds" === FU || "releaseCountdown" === (null === (eU = (0, He.k)(FU)) || void 0 === eU ? void 0 : eU.type) || (0, De.g)(FU) ? null : FU
    }

    function Ye(UU, jU) {
      return [...UU.querySelectorAll("a.AvailableGameInner")].filter((UU => re(UU) === jU)).map((UU => UU.closest(".GameCardContainer")))
    }

    function Ie(UU) {
      var jU, eU;
      let {
        page: nU,
        scrollRef: FU,
        showing: TU,
        menuCoversPage: wU,
        isHomeRoot: qU,
        isGamePage: uU,
        look: AU
      } = UU;
      (0, Tj.d)(TU);
      const lU = rj(),
        [JU, WU] = Yj(),
        aU = Gj(),
        [zU, fU] = (0, pU.useState)(null),
        {
          pathname: tU
        } = (0, KU.u)(),
        HU = (0, pU.useRef)(null),
        [DU, RU] = (0, pU.useState)(null),
        LU = qU && TU,
        SU = function(UU, jU) {
          const [eU, nU] = (0, pU.useState)(null), FU = (0, pU.useCallback)((() => {
            nU(null)
          }), []);
          return (0, pU.useLayoutEffect)((() => {
            nU((jU => {
              if (null === jU || jU.tile.isConnected || null === UU) return jU;
              if (jU.page === UU || !jU.page.contains(jU.tile)) return null;
              const eU = Ye(UU, jU.game).at(jU.copy);
              return void 0 === eU ? null : {
                ...jU,
                tile: eU,
                page: UU
              }
            }))
          }), [UU]), (0, pU.useEffect)((() => {
            if (!jU || null === UU) return void nU(null);
            const eU = jU => {
              if (0 !== jU.button || jU.metaKey || jU.ctrlKey || jU.shiftKey || jU.altKey || !(jU.target instanceof Element)) return;
              const eU = jU.target.closest("a.AvailableGameInner"),
                FU = null === eU || void 0 === eU ? void 0 : eU.closest(".GameCardContainer"),
                OU = eU ? re(eU) : null;
              FU && null !== OU && (jU.preventDefault(), nU({
                game: OU,
                tile: FU,
                copy: Ye(UU, OU).indexOf(FU),
                page: UU,
                flippedAt: performance.now()
              }))
            };
            return UU.addEventListener("click", eU, !0), () => {
              UU.removeEventListener("click", eU, !0)
            }
          }), [UU, jU]), (0, pU.useEffect)((() => {
            if (null === eU) return;
            const jU = UU => {
                UU.target instanceof Node && eU.tile.contains(UU.target) || FU()
              },
              nU = jU => {
                jU.target instanceof Element && jU.target !== UU && jU.target.contains(eU.tile) && FU()
              };
            return document.addEventListener("click", jU, !0), document.addEventListener("scroll", nU, !0), () => {
              document.removeEventListener("click", jU, !0), document.removeEventListener("scroll", nU, !0)
            }
          }), [eU, FU, UU]), null !== eU && eU.tile.isConnected ? (0, EU.createPortal)((0, cU.jsx)(Ze, {
            flip: eU,
            close: FU
          }, eU.flippedAt), eU.tile) : null
        }(DU, !1 !== (null === AU || void 0 === AU ? void 0 : AU.tileFlips) && LU && !wU && null === zU),
        NU = LU && !lU.bar && !lU.tablet && !1 !== (null === AU || void 0 === AU ? void 0 : AU.documentScrolls);
      (0, pU.useLayoutEffect)((() => {
        const UU = document.documentElement.classList;
        return UU.toggle("H10DocumentScrolls", NU), () => {
          UU.remove("H10DocumentScrolls")
        }
      }), [NU]), (0, pU.useEffect)((() => {
        fU(null), window.scrollTo(0, 0)
      }), [tU]), (0, pU.useEffect)((() => {
        !wU && TU || fU(null)
      }), [wU, TU]);
      const XU = hj(JU, aU);
      var BU;
      ! function(UU, jU) {
        let {
          railOn: eU,
          wideRail: nU,
          panelOpen: FU,
          shown: OU
        } = jU;
        (0, pU.useEffect)((() => {
          const UU = document.documentElement.classList;
          return UU.toggle("H1HomeShown", OU), UU.toggle("H1RailOnLeft", "left" === eU), UU.toggle("H1RailOnRight", "right" === eU), UU.toggle("H1RailWide", nU), UU.toggle("H1PanelOpen", FU), () => {
            UU.remove("H1HomeShown", "H1RailOnLeft", "H1RailOnRight", "H1RailWide", "H1PanelOpen")
          }
        }), [eU, nU, FU, OU]), (0, pU.useEffect)((() => {
          const jU = UU.current,
            eU = document.documentElement,
            nU = () => {
              eU.style.setProperty("--h1-under-games", `${Math.max(0,window.innerHeight-jU.getBoundingClientRect().bottom)}px`)
            },
            FU = new ResizeObserver(nU);
          return FU.observe(jU), window.addEventListener("resize", nU), () => {
            FU.disconnect(), window.removeEventListener("resize", nU), eU.style.removeProperty("--h1-under-games")
          }
        }), [UU])
      }(HU, {
        railOn: lU.bar ? null : XU,
        wideRail: lU.tablet && !lU.bar,
        panelOpen: null !== zU,
        shown: TU && !wU
      }), BU = null !== zU, (0, pU.useLayoutEffect)((() => {
        if (BU) return qj++, document.documentElement.classList.add("HomeDesignModalOpen"), () => {
          qj--, 0 === qj && document.documentElement.classList.remove("HomeDesignModalOpen")
        }
      }), [BU]);
      const ZU = (0, pU.useCallback)((() => {
          fU(null)
        }), []),
        rU = UU => {
          fU((jU => jU === UU ? null : UU))
        },
        YU = ae(!0 === (null === AU || void 0 === AU ? void 0 : AU.friendsBadgeCounts)),
        IU = Bj({
          isHomeRoot: qU,
          tablet: lU.tablet && !lU.bar,
          openFriends: () => {
            rU("friends")
          },
          goHome: () => {
            if (qU) {
              const UU = NU ? window : DU;
              null === UU || void 0 === UU || UU.scrollTo({
                top: 0,
                behavior: "smooth"
              })
            }
          },
          scrollToVideos: () => {
            var UU;
            null === DU || void 0 === DU || null === (UU = DU.querySelector(".YoutubeSubsectionHeader")) || void 0 === UU || UU.scrollIntoView({
              behavior: "smooth",
              block: "start"
            })
          }
        }),
        GU = () => {
          rU("more")
        },
        hU = (null !== (jU = null === AU || void 0 === AU ? void 0 : AU.mapActions(IU, GU)) && void 0 !== jU ? jU : IU).map((UU => {
          if ("friends" === UU.id) return {
            ...UU,
            badge: YU,
            secondBadge: void 0
          };
          const {
            run: jU
          } = UU;
          return void 0 === jU || "more" === UU.id ? UU : {
            ...UU,
            run: () => {
              ZU(), jU()
            }
          }
        })),
        VU = null !== (eU = null === AU || void 0 === AU ? void 0 : AU.inSheet) && void 0 !== eU ? eU : [],
        {
          rail: yU,
          more: iU
        } = void 0 === AU ? function(UU, jU) {
          const eU = UU.filter((UU => null !== UU.railRank)).sort(((UU, jU) => UU.railRank - jU.railRank)).slice(0, Math.max(0, jU - 1));
          return {
            rail: UU.filter((UU => eU.includes(UU))),
            more: UU.filter((UU => !eU.includes(UU)))
          }
        }(hU, function(UU, jU) {
          return UU.bar ? 5 : UU.tablet ? Math.min(7, Math.floor((UU.height - Math.max(48, jU) - 8 + 9) / 75)) : Math.min(7, Math.floor((UU.height - jU - 4 + 9) / 53))
        }(lU, JU.bottom)) : {
          rail: hU.filter((UU => !VU.includes(UU.id))),
          more: VU.flatMap((UU => hU.filter((jU => jU.id === UU))))
        },
        gU = iU.some((UU => void 0 !== UU.badge)),
        QU = (0, pU.useCallback)((UU => {
          RU(UU), FU.current = null !== UU && void 0 !== UU ? UU : void 0
        }), [FU]);
      return (0, cU.jsxs)(cU.Fragment, {
        children: [(0, cU.jsx)("div", {
          className: "HomePageBackgroundContainer"
        }), (0, cU.jsx)("div", {
          className: "H1InsetProbe H1InsetProbeLeft",
          ref: WU.left
        }), (0, cU.jsx)("div", {
          className: "H1InsetProbe H1InsetProbeRight",
          ref: WU.right
        }), (0, cU.jsx)("div", {
          className: "H1InsetProbe H1InsetProbeBottom",
          ref: WU.bottom
        }), (0, cU.jsxs)("div", {
          className: OU()("HomePageInner H1Shell H10Shell", "H1Rail" + ("left" === XU ? "Left" : "Right"), {
            H1ShellBar: lU.bar,
            H1ShellTablet: lU.tablet,
            H10DocScroll: NU,
            HomePageInnerUnderMenu: wU
          }),
          children: [void 0 === AU && (0, cU.jsx)(Qj, {
            actions: yU,
            moreBadge: gU ? {
              text: "New"
            } : void 0,
            open: zU,
            onMore: GU
          }), void 0 !== AU && (0, cU.jsx)(AU.Nav, {
            actions: yU,
            open: zU
          }), (0, cU.jsxs)("div", {
            className: "H1Column",
            children: [(0, cU.jsxs)("div", {
              ref: HU,
              className: "H10Layer",
              children: [null !== zU && (0, cU.jsx)("button", {
                type: "button",
                className: "H1Scrim",
                "aria-label": "Close",
                onClick: ZU
              }), "friends" === zU && (0, cU.jsx)(qe, {
                close: ZU,
                children: (0, cU.jsx)(We, {})
              }), "more" === zU && (0, cU.jsx)(Ue, {
                actions: iU,
                close: ZU,
                label: null === AU || void 0 === AU ? void 0 : AU.sheetLabel
              })]
            }), (0, cU.jsx)("div", {
              ref: QU,
              className: NU ? "H10Page" : "HomePageInnerRight H1Scroll",
              children: (0, cU.jsxs)("div", {
                className: "HomePageInnerRightBody",
                children: [(0, cU.jsx)("main", {
                  "data-pad-initial-area": !0,
                  children: nU
                }), !uU && (0, cU.jsxs)("footer", {
                  className: "HomePageFooter",
                  ...wj.c,
                  children: [(0, cU.jsx)(pj.LinkPreserveSearch, {
                    to: "/terms-of-service",
                    children: "Terms of Service"
                  }), (0, cU.jsx)(pj.LinkPreserveSearch, {
                    to: "/privacy-policy",
                    children: "Privacy Policy"
                  }), (0, cU.jsx)(Kj.b, {}), void 0 !== (null === AU || void 0 === AU ? void 0 : AU.FooterLinks) && (0, cU.jsx)(AU.FooterLinks, {})]
                })]
              })
            }, NU ? "document" : "box")]
          })]
        }), SU, (0, cU.jsx)(oU, {})]
      })
    }
    var Ge = eU(789),
      he = eU(1263),
      Ve = eU(2020),
      ye = eU(6668),
      ie = eU(6677),
      ge = eU(7189),
      Qe = eU(6751),
      Ce = eU(4615),
      me = eU(6890);

    function ke() {
      var UU;
      const {
        t: jU
      } = (0, Rj.P)(), {
        state: eU,
        stripAsks: nU,
        readyToReport: FU
      } = (0, Hj.t)(), KU = (0, Ce.g)(), {
        partySheetShown: wU
      } = (0, TU.p)(["partySheetShown"]), [qU, uU] = (0, pU.useState)(null !== (UU = null === eU || void 0 === eU ? void 0 : eU.picks) && void 0 !== UU ? UU : []);
      return (0, pU.useLayoutEffect)((() => {
        var UU;
        nU && uU(null !== (UU = null === eU || void 0 === eU ? void 0 : eU.picks) && void 0 !== UU ? UU : [])
      }), [nU]), (0, pU.useEffect)((() => {
        nU && FU && !KU && !wU && (0, Hj.j)()
      }), [nU, FU, KU, wU]), !nU || wU ? null : (0, cU.jsxs)("div", {
        className: "H1Chips",
        role: "group",
        "aria-label": jU("homePage:interestsTitle"),
        children: [(0, cU.jsxs)("div", {
          className: "H1ChipsScroll",
          children: [(0, cU.jsx)("span", {
            className: "H1ChipsQuestion",
            children: jU("homePage:interestsTitle")
          }), me.d.map((UU => {
            const eU = qU.includes(UU.id);
            return (0, cU.jsxs)("button", {
              type: "button",
              className: OU()("H1Chip", {
                H1ChipPicked: eU
              }),
              "aria-pressed": eU,
              "data-pad-focusable": !0,
              onClick: () => {
                uU((jU => eU ? jU.filter((jU => jU !== UU.id)) : [...jU, UU.id]))
              },
              children: [eU && (0, cU.jsx)(Vj.c, {
                name: "check"
              }), jU(`homePage:interest_${UU.id}`)]
            }, UU.id)
          }))]
        }), (0, cU.jsx)(Pj.Z, {
          className: "H1ChipAction",
          onClick: () => {
            (0, Hj.o)("strip")
          },
          children: jU("homePage:interestsSkip")
        }), qU.length > 0 && (0, cU.jsx)(Pj.o, {
          className: "H1ChipAction",
          onClick: () => {
            (0, Hj.k)(qU)
          },
          children: jU("homePage:interestsDone")
        })]
      })
    }

    function se(UU) {
      let {
        games: jU
      } = UU;
      return (0, cU.jsx)(cU.Fragment, {
        children: jU.map(((UU, jU) => (0, cU.jsxs)("div", {
          className: "H10Continue",
          children: [(0, cU.jsx)(ye.e, {
            source: {
              type: "game",
              gameNameWithVariation: UU
            },
            imageFetchPriority: "high",
            hideCcu: !0,
            entrySource: "homePageRecentlyPlayed",
            analyticsClick: (0, Xe.c)("continue", jU, UU)
          }), (0, cU.jsx)("span", {
            className: "H10ContinueChip",
            children: "Continue"
          })]
        }, UU)))
      })
    }

    function be(UU) {
      let {
        tilePages: jU,
        pickedForYouTiles: eU,
        asksInline: nU = !0
      } = UU;
      const {
        t: FU
      } = (0, Rj.P)(), OU = function() {
        const UU = [];
        for (const nU of (0, ge.h)()) {
          var jU, eU;
          if ("custom" === nU.type && Ve.e.isTakenDown(nU.schematicId)) continue;
          const FU = "bloxd" === nU.type ? null !== (jU = null === (eU = te.b[nU.gameNameWithVariation]) || void 0 === eU ? void 0 : eU.recentlyPlayedAs) && void 0 !== jU ? jU : nU.gameNameWithVariation : (0, Ge.B)(nU.schematicId);
          "classic_worlds" === FU || "custom" !== nU.type && void 0 === te.b[FU] || UU.includes(FU) || UU.push(FU)
        }
        return UU.slice(0, 2)
      }(), KU = (0, Qe.e)(), TU = (0, Qe.e)(), wU = UU => !OU.includes(UU.key), qU = eU.length > 0;
      return (0, cU.jsxs)(ie.e.Provider, {
        value: (0, he.r)(),
        children: [nU && (0, cU.jsx)("div", {
          className: "H1RowHead",
          children: (0, cU.jsx)(ke, {})
        }), qU && (0, cU.jsxs)("section", {
          className: "TopCustomGameList H10Section",
          children: [(0, cU.jsx)("h2", {
            className: "H10Heading",
            children: FU("homePage:interestsPickedForYou")
          }), (0, cU.jsxs)("div", {
            ref: KU,
            className: "H10Grid",
            children: [(0, cU.jsx)(se, {
              games: OU
            }), eU.filter(wU)]
          })]
        }), (0, cU.jsxs)("section", {
          className: "TopCustomGameList H10Section",
          children: [(0, cU.jsx)("h2", {
            className: "H10Heading H10TopHeading",
            ...(0, wj.e)(wj.b),
            children: "Top Games"
          }), (0, cU.jsxs)("div", {
            ref: TU,
            className: "H10Grid",
            children: [!qU && (0, cU.jsx)(se, {
              games: OU
            }), jU.map(((UU, jU) => UU.map(((UU, eU) => {
              const nU = UU.thumbnails.map((UU => 0 === jU ? UU : (0, pU.cloneElement)(UU, {
                loadWhenNear: "card"
              })));
              return (0, cU.jsxs)(pU.Fragment, {
                children: [UU.leading, qU ? nU : nU.filter(wU)]
              }, `${jU}-${eU}`)
            }))))]
          })]
        })]
      })
    }

    function Me() {
      return null
    }
    var xe = eU(38913);
    const ve = "h4InterestPopupAsked";

    function Pe() {
      Le.g.setItem(ve, !0), (0, Hj.i)(), (0, xe.showInterestPopup)()
    }
    var de = eU(4290),
      Un = eU(1468),
      jn = eU(4505),
      en = eU(7195);

    function nn(UU) {
      let {
        action: jU
      } = UU;
      return (0, cU.jsxs)("div", {
        className: "H1NavItem H1Action-alerts H12NavAlerts",
        children: [(0, cU.jsx)(kj.b, {
          placement: "socialBar"
        }), (0, cU.jsx)("span", {
          className: "H1ActionLabel",
          children: jU.label
        }), void 0 !== jU.badge && (0, cU.jsx)(ij, {
          badge: jU.badge
        })]
      })
    }

    function Fn(UU) {
      var jU;
      let {
        actions: eU,
        open: nU,
        revealSelected: FU = !1
      } = UU;
      const KU = (0, pU.useRef)(null),
        TU = (0, pU.useRef)(null),
        wU = (0, pU.useRef)(null),
        {
          bar: qU,
          tablet: uU
        } = rj(),
        AU = uU && !qU,
        lU = eU.find((UU => "home" === UU.id)),
        JU = eU.filter((UU => UU !== lU)),
        WU = (0, en.f)(TU, qU ? "x" : "y", JU.map((UU => UU.id)).join());
      (0, pU.useLayoutEffect)((() => {
        const UU = KU.current;
        if (null === UU) return;
        const jU = document.documentElement.style,
          eU = new ResizeObserver((() => {
            jU.setProperty("--h12-nav-width", `${UU.offsetWidth}px`), jU.setProperty("--h12-nav-height", `${UU.offsetHeight}px`)
          }));
        return eU.observe(UU, {
          box: "border-box"
        }), () => {
          eU.disconnect(), jU.removeProperty("--h12-nav-width"), jU.removeProperty("--h12-nav-height")
        }
      }), []);
      const aU = (0, pU.useRef)(qU);
      (0, pU.useLayoutEffect)((() => {
        aU.current !== qU && (aU.current = qU, TU.current.scrollTo({
          left: 0,
          top: 0,
          behavior: "instant"
        }))
      }), [qU]), (0, pU.useLayoutEffect)((() => {
        const UU = TU.current;
        let jU = 0;
        const eU = () => {
          const eU = Math.min(Math.round(qU ? UU.scrollLeft : UU.scrollTop), 40);
          eU !== jU && (jU = eU, UU.style.setProperty("--h12-nav-scrolled", `${eU}px`))
        };
        return UU.addEventListener("scroll", eU, {
          passive: !0
        }), () => {
          UU.removeEventListener("scroll", eU), UU.style.removeProperty("--h12-nav-scrolled")
        }
      }), [qU]);
      const zU = null === nU ? null === (jU = eU.find((UU => !0 === UU.current))) || void 0 === jU ? void 0 : jU.id : nU;
      (0, pU.useLayoutEffect)((() => {
        const UU = TU.current;
        if (!FU || void 0 === zU || zU === (null === lU || void 0 === lU ? void 0 : lU.id) || null === UU) return;
        const jU = UU.querySelector(`.H1Action-${zU}`);
        if (null === jU) return void console.warn(`H12Nav: no item for the selected ${zU}`);
        const eU = UU.getBoundingClientRect(),
          nU = jU.getBoundingClientRect();
        UU.scrollTo({
          left: qU ? UU.scrollLeft + nU.left - eU.left - (eU.width - nU.width) / 2 : 0,
          top: qU ? 0 : UU.scrollTop + nU.top - eU.top - (eU.height - nU.height) / 2,
          behavior: wU.current === qU ? "smooth" : "instant"
        }), wU.current = qU
      }), [FU, zU, qU, null === lU || void 0 === lU ? void 0 : lU.id]), (0, pU.useLayoutEffect)((() => {
        const UU = TU.current;
        if (!AU || null === UU) return;
        const jU = new ResizeObserver((() => {
          const jU = Math.max(1, Math.floor((UU.clientHeight - 6 + 9) / 79));
          UU.style.setProperty("--h12-nav-rows", String(jU))
        }));
        return jU.observe(UU), () => {
          jU.disconnect(), UU.style.removeProperty("--h12-nav-rows")
        }
      }), [AU]);
      const fU = UU => {
        if ("alerts" === UU.id && void 0 === UU.run) return (0, cU.jsx)(nn, {
          action: UU
        }, UU.id);
        const jU = "friends" === UU.id || "more" === UU.id ? nU === UU.id : void 0;
        return (0, cU.jsx)(gj, {
          action: UU,
          look: "nav",
          expanded: jU,
          selected: null === nU ? !0 === UU.current : !0 === jU
        }, UU.id)
      };
      return (0, cU.jsxs)("nav", {
        ref: KU,
        className: OU()("H1Nav H12Nav", {
          H12NavMoreBefore: WU.before,
          H12NavMoreAfter: WU.after
        }),
        "aria-label": "Home",
        children: [void 0 !== lU && fU(lU), (0, cU.jsx)("div", {
          className: "H12NavBody",
          children: (0, cU.jsx)("div", {
            ref: TU,
            className: "H12NavScroll",
            children: JU.map(fU)
          })
        })]
      })
    }
    const On = {
      Nav: Fn,
      documentScrolls: !1,
      sheetLabel: "Profile"
    };

    function pn(UU) {
      let {
        giftingInBar: jU = !1,
        friendsBadgeCounts: eU = !1,
        party: nU = !1,
        order: FU = [],
        inSheet: OU = [],
        ...pU
      } = UU;
      const KU = function() {
          const {
            state: UU
          } = (0, Hj.t)();
          return null !== UU && (0, Hj.r)(UU)
        }() && pU.isHomeRoot,
        TU = !rj().bar && !jU,
        {
          userContext: wU
        } = (0, Un.b)(),
        qU = (0, cU.jsx)(de.b, {
          cosmetics: {
            ...wU.getPlayerCosmetics()
          }
        });
      return (0, cU.jsx)(Ie, {
        ...pU,
        look: {
          ...On,
          friendsBadgeCounts: eU,
          inSheet: OU,
          mapActions: (UU, jU) => function(UU, jU) {
            const eU = UU => {
              const eU = jU.indexOf(UU.id);
              return -1 === eU ? jU.length : eU
            };
            return UU.map(((UU, jU) => ({
              action: UU,
              index: jU
            }))).sort(((UU, jU) => eU(UU.action) - eU(jU.action) || UU.index - jU.index)).map((UU => {
              let {
                action: jU
              } = UU;
              return jU
            }))
          }(function(UU, jU, eU) {
            let {
              canChangePicks: nU,
              stripShowsGifting: FU,
              profileGlyph: OU,
              party: pU
            } = eU;
            const KU = UU.flatMap((UU => {
              switch (UU.id) {
                case "pass":
                case "picks":
                  return [];
                case "gifting":
                  return FU ? [] : [UU];
                case "home":
                  return [{
                    ...UU,
                    glyph: (0, cU.jsx)(je.e, {
                      loading: !1,
                      showFace: !0
                    })
                  }];
                case "shop":
                  return [{
                    ...UU,
                    glyph: (0, cU.jsxs)(cU.Fragment, {
                      children: [(0, cU.jsx)(Pj.P, {}), (0, cU.jsx)(Vj.c, {
                        name: "store"
                      })]
                    })
                  }];
                case "create":
                  return [{
                    ...UU,
                    icon: "star-christmas"
                  }];
                case "socials":
                  return [{
                    ...UU,
                    icon: "arrow-up-right-from-square"
                  }];
                case "videos":
                  return [{
                    ...UU,
                    glyph: (0, cU.jsx)(jn.b, {})
                  }];
                case "friends":
                  return pU ? [UU, {
                    id: "party",
                    label: "Party",
                    icon: "party-horn",
                    railRank: null,
                    run: BU.c
                  }] : [UU];
                default:
                  return [UU]
              }
            }));
            if (nU) {
              const UU = KU.findIndex((UU => "videos" === UU.id || "socials" === UU.id));
              KU.splice(-1 === UU ? KU.length : UU, 0, {
                id: "picks",
                label: "Change picks",
                icon: "gamepad",
                railRank: null,
                run: Pe
              })
            }
            return KU.push({
              id: "more",
              label: "Profile",
              icon: "user",
              glyph: OU,
              railRank: null,
              run: jU
            }), KU
          }(UU, jU, {
            canChangePicks: KU,
            stripShowsGifting: TU,
            profileGlyph: qU,
            party: nU
          }), FU)
        }
      })
    }
    var Kn;
    const Tn = function(UU) {
        let {
          denseTablets: jU
        } = UU;
        return document.documentElement.classList.add("HomeDesign-H1", "HomeDesign-H10"), document.documentElement.classList.toggle("H10DenseTablets", jU), {
          slots: {
            Home: Ie,
            PassStrip: Me,
            InterestStrip: Me,
            RecentlyPlayed: Me,
            LeftGamePrompt: Me,
            GameRows: be
          }
        }
      }({
        denseTablets: !1
      }),
      {
        PassStrip: wn,
        ...qn
      } = null !== (Kn = Tn.slots) && void 0 !== Kn ? Kn : {},
      un = {
        ...Tn,
        slots: {
          ...qn,
          Home: pn,
          InterestStrip: function() {
            const {
              stripAsks: UU
            } = (0, Hj.t)(), jU = (0, Ce.g)(), {
              partySheetShown: eU
            } = (0, TU.p)(["partySheetShown"]), nU = (0, wU.h)();
            return (0, pU.useEffect)((() => {
              !UU || jU || eU || nU || !0 !== Le.g.getItem(ve) && (Le.g.setItem(ve, !0), (0, xe.showInterestPopup)())
            }), [UU, jU, eU, nU]), null
          },
          GameRows: function(UU) {
            return (0, cU.jsx)(be, {
              ...UU,
              asksInline: !1
            })
          }
        }
      };
    var An = eU(1345);

    function Jn(UU) {
      var jU, eU, nU;
      const FU = An.b["tablet" === (0, SU.e)() ? "tablet" : "phone"],
        OU = UU => {
          const jU = FU.indexOf(String(UU.key));
          return -1 === jU ? FU.length : jU
        },
        pU = UU.flat(),
        KU = pU.flatMap((UU => UU.thumbnails)).map(((UU, jU) => ({
          tile: UU,
          index: jU,
          rank: OU(UU)
        }))).sort(((UU, jU) => UU.rank - jU.rank || UU.index - jU.index)).map((UU => {
          let {
            tile: jU
          } = UU;
          return jU
        })),
        TU = (null !== (jU = UU[0]) && void 0 !== jU ? jU : []).reduce(((UU, jU) => UU + jU.thumbnails.length), 0);
      return [
        [{
          leading: null !== (eU = null === (nU = pU.find((UU => null !== UU.leading))) || void 0 === nU ? void 0 : nU.leading) && void 0 !== eU ? eU : null,
          thumbnails: KU.slice(0, TU)
        }],
        [{
          leading: null,
          thumbnails: KU.slice(TU)
        }]
      ]
    }
    const Wn = ["home", "friends", "shop", "more", "party", "search", "create", "alerts", "gifting"],
      an = ["settings", "videos", "socials", "apps", "install", "picks"];
    document.documentElement.classList.add("HomeDesign-H12");
    const zn = {
      ...un,
      slots: {
        ...un.slots,
        Home: function(UU) {
          return (0, cU.jsx)(pn, {
            ...UU,
            giftingInBar: !0,
            friendsBadgeCounts: !0,
            party: !0,
            order: Wn,
            inSheet: an
          })
        },
        GameRows: function(UU) {
          return (0, cU.jsx)(be, {
            ...UU,
            tilePages: Jn(UU.tilePages),
            asksInline: !1
          })
        }
      }
    };
    var fn = eU(448),
      tn = eU(4557);
    const Hn = {
        revealSelected: !1,
        navOnPages: !0,
        ccuBadge: !1
      },
      Dn = (0, pU.createContext)(Hn);

    function Rn() {
      return (0, pU.useContext)(Dn)
    }

    function Ln(UU, jU) {
      let {
        homePaths: eU = []
      } = jU;
      return "/" === UU || eU.some((jU => UU.startsWith(jU)))
    }
    const Sn = ["home", "friends", "shop", "player", "party", "search", "create", "alerts", "gifting", "settings", "achievements"],
      cn = (0, pU.createContext)(null);

    function Nn(UU) {
      let {
        ccu: jU
      } = UU;
      return (0, cU.jsxs)(cU.Fragment, {
        children: [(0, cU.jsx)(je.e, {
          loading: !1,
          showFace: !0
        }), null !== jU && (0, cU.jsxs)("span", {
          className: "H16Ccu",
          children: [(0, cU.jsx)("span", {
            className: "H16CcuDot"
          }), jU]
        })]
      })
    }

    function Xn(UU) {
      kU(), wU.d.openPage(UU)
    }

    function En() {
      kU(), wU.d.close()
    }

    function Bn(UU) {
      let {
        fixed: jU
      } = UU;
      const eU = function() {
          const {
            t: UU
          } = (0, Rj.P)(), {
            pathname: jU
          } = (0, KU.u)(), eU = (0, wU.h)(), FU = (0, wU.o)(), OU = sU(), TU = (0, Jj.g)(), qU = (0, pU.useContext)(cn), uU = rj(), {
            userContext: AU
          } = (0, Un.b)(), lU = ae(!0), JU = Rn(), {
            ccuBadge: WU,
            adjustActions: aU
          } = JU, zU = (0, tn.i)(), fU = null === zU ? "-" : (0, fn.H)((0, tn.c)(zU)), tU = "/" === jU, HU = eU || OU, DU = UU => FU === UU && !OU, RU = Bj({
            isHomeRoot: tU,
            tablet: uU.tablet && !uU.bar,
            openFriends: () => {
              Xn(nU.q.SOCIAL)
            },
            goHome: () => {
              var UU;
              tU && !HU && (null === qU || void 0 === qU || null === (UU = qU.current) || void 0 === UU || UU.scrollTo({
                top: 0,
                behavior: "smooth"
              })), En()
            },
            scrollToVideos: () => {}
          }).flatMap((eU => {
            switch (eU.id) {
              case "home":
                return [{
                  ...eU,
                  label: "bloxd.io",
                  glyph: (0, cU.jsx)(Nn, {
                    ccu: WU ? null : fU
                  }),
                  badge: WU ? {
                    text: fU,
                    online: !0,
                    icon: "user"
                  } : void 0,
                  current: Ln(jU, JU) && !HU
                }];
              case "friends":
                return [{
                  ...eU,
                  label: "Friends",
                  badge: lU,
                  secondBadge: void 0,
                  current: DU(nU.q.SOCIAL)
                }];
              case "shop":
                return [{
                  ...eU,
                  label: UU("store:title"),
                  glyph: (0, cU.jsxs)(cU.Fragment, {
                    children: [(0, cU.jsx)(Pj.P, {}), (0, cU.jsx)(Vj.c, {
                      name: "store"
                    })]
                  }),
                  current: DU(nU.q.COSMETIC_SHOP),
                  run: () => {
                    var UU;
                    kU(), null === (UU = eU.run) || void 0 === UU || UU.call(eU)
                  }
                }];
              case "create":
                return [{
                  ...eU,
                  icon: "star-christmas",
                  current: jU.startsWith("/studio") && !HU,
                  run: En
                }];
              case "settings":
                return [{
                  ...eU,
                  current: DU(nU.q.SETTINGS),
                  run: () => {
                    Xn(nU.q.SETTINGS)
                  }
                }];
              case "search":
                return [{
                  ...eU,
                  run: () => {
                    var UU;
                    En(), null === (UU = eU.run) || void 0 === UU || UU.call(eU)
                  }
                }];
              case "gifting":
                return [{
                  ...eU,
                  current: DU(nU.q.SEASON_PASS) && "gifting" === TU,
                  run: () => {
                    var UU;
                    kU(), null === (UU = eU.run) || void 0 === UU || UU.call(eU)
                  }
                }];
              case "alerts":
                return [eU];
              default:
                return []
            }
          }));
          RU.push({
            id: "player",
            label: "Player",
            icon: "user",
            glyph: (0, cU.jsx)(de.b, {
              cosmetics: {
                ...AU.getPlayerCosmetics()
              }
            }),
            railRank: null,
            current: DU(nU.q.CUSTOMISATION),
            run: () => {
              Xn(nU.q.CUSTOMISATION)
            }
          }, {
            id: "party",
            label: "Party",
            icon: "party-horn",
            railRank: null,
            current: OU,
            run: mU
          }, {
            id: "achievements",
            label: "Achieve\xadments",
            icon: "trophy",
            railRank: null,
            current: DU(nU.z),
            run: () => {
              Xn(nU.z)
            }
          });
          const LU = Sn.flatMap((UU => RU.filter((jU => jU.id === UU))));
          return void 0 === aU ? LU : aU(LU)
        }(),
        {
          revealSelected: FU,
          navHidden: TU
        } = Rn(),
        qU = void 0 !== TU && TU(),
        uU = rj(),
        [AU, lU] = Yj(),
        JU = hj(AU, Gj());
      if ((0, pU.useLayoutEffect)((() => {
          if (qU) return;
          const UU = document.documentElement.classList;
          return UU.toggle("H16NavOnBottom", uU.bar), UU.toggle("H16NavOnLeft", !uU.bar && "left" === JU), UU.toggle("H16NavOnRight", !uU.bar && "right" === JU), () => {
            UU.remove("H16NavOnBottom", "H16NavOnLeft", "H16NavOnRight")
          }
        }), [uU.bar, JU, qU]), qU) return null;
      const WU = (0, cU.jsxs)(cU.Fragment, {
        children: [(0, cU.jsx)("div", {
          className: "H1InsetProbe H1InsetProbeLeft",
          ref: lU.left
        }), (0, cU.jsx)("div", {
          className: "H1InsetProbe H1InsetProbeRight",
          ref: lU.right
        }), (0, cU.jsx)("div", {
          className: "H1InsetProbe H1InsetProbeBottom",
          ref: lU.bottom
        }), (0, cU.jsx)(Fn, {
          actions: eU,
          open: null,
          revealSelected: FU
        })]
      });
      return jU ? (0, EU.createPortal)((0, cU.jsx)("div", {
        className: OU()("H16NavFrame", "left" === JU ? "H1RailLeft" : "H1RailRight", {
          H1ShellBar: uU.bar,
          H1ShellTablet: uU.tablet
        }),
        children: WU
      }), document.body) : WU
    }

    function Zn(UU) {
      let {
        options: jU
      } = UU;
      return (0, cU.jsxs)(Dn.Provider, {
        value: jU,
        children: [jU.navOnPages && (0, cU.jsx)(Bn, {
          fixed: !0
        }), (0, cU.jsx)(bU, {})]
      })
    }
    const rn = {
      Nav: function(UU) {
        const {
          menuCoversPage: jU
        } = (0, TU.p)(["menuCoversPage"]), eU = Rn(), {
          pathname: nU
        } = (0, KU.u)();
        return jU || !eU.navOnPages && !Ln(nU, eU) ? null : (0, cU.jsx)(Bn, {
          fixed: !1
        })
      },
      documentScrolls: !1,
      sheetLabel: "Player",
      tileFlips: !1,
      mapActions: () => []
    };

    function Yn(UU) {
      let {
        options: jU = Hn,
        ...eU
      } = UU;
      const {
        FooterLinks: nU
      } = jU, FU = (0, pU.useMemo)((() => ({
        ...rn,
        FooterLinks: nU
      })), [nU]);
      return (0, cU.jsx)(Dn.Provider, {
        value: jU,
        children: (0, cU.jsxs)(cn.Provider, {
          value: eU.scrollRef,
          children: [(0, cU.jsx)(Ie, {
            ...eU,
            look: FU
          }), eU.menuCoversPage && jU.navOnPages && (0, cU.jsx)(Bn, {
            fixed: !0
          }), (0, cU.jsx)(bU, {})]
        })
      })
    }
    document.documentElement.classList.add("HomeDesign-H12", "HomeDesign-H14");
    const In = {
      ...zn,
      slots: {
        ...zn.slots,
        Home: Yn
      },
      closeButtons: !0,
      pageNav: function() {
        return (0, cU.jsx)(Zn, {
          options: Hn
        })
      }
    };
    document.documentElement.classList.add("HomeDesign-H16");
    const Gn = {
      revealSelected: !0,
      navOnPages: !0,
      ccuBadge: !1
    };
    const hn = {
      ...In,
      slots: {
        ...In.slots,
        Home: function(UU) {
          return (0, cU.jsx)(Yn, {
            ...UU,
            options: Gn
          })
        }
      },
      pageNav: function() {
        return (0, cU.jsx)(Zn, {
          options: Gn
        })
      }
    };
    document.documentElement.classList.add("HomeDesign-H17");
    const Vn = {
      revealSelected: !0,
      navOnPages: !1,
      ccuBadge: !1
    };
    const yn = {
      ...hn,
      slots: {
        ...hn.slots,
        Home: function(UU) {
          return (0, cU.jsx)(Yn, {
            ...UU,
            options: Vn
          })
        }
      },
      pageNav: function() {
        return (0, cU.jsx)(Zn, {
          options: Vn
        })
      }
    };
    document.documentElement.classList.add("HomeDesign-H18", "HomeDesign-H17");
    const gn = {
      revealSelected: !0,
      navOnPages: !1,
      ccuBadge: !0
    };
    const Qn = {
        ...yn,
        slots: {
          ...yn.slots,
          Home: function(UU) {
            return (0, cU.jsx)(Yn, {
              ...UU,
              options: gn
            })
          }
        },
        pageNav: function() {
          return (0, cU.jsx)(Zn, {
            options: gn
          })
        },
        closeToHome: function() {
          kU(), wU.d.close(), "/" !== window.location.pathname && (0, pj.navigatePreserveSearch)("/")
        }
      },
      Cn = ["home", "friends", "shop", "player", "achievements", "party", "search", "gifting", "create", "settings", "alerts"],
      mn = ["home", "friends", "shop", "player", "gifting", "achievements", "party", "search", "create", "settings", "alerts"];

    function kn(UU) {
      const {
        tablet: jU
      } = rj(), eU = Uj();
      return (jU ? mn : Cn).flatMap((jU => UU.filter((UU => UU.id === jU)).map((UU => "alerts" === UU.id ? {
        ...UU,
        current: eU,
        run: () => {
          kU(), wU.d.close(), PU(!0)
        }
      } : {
        ...UU,
        current: !0 === UU.current && !eU,
        run: () => {
          var jU;
          dU(), null === (jU = UU.run) || void 0 === jU || jU.call(UU)
        }
      }))))
    }

    function sn() {
      const {
        menuCoversPage: UU
      } = (0, TU.p)(["menuCoversPage"]);
      return (0, pU.useLayoutEffect)((() => {
        const jU = document.documentElement.classList;
        return jU.toggle("H20MenuOnHome", UU), () => {
          jU.remove("H20MenuOnHome")
        }
      }), [UU]), null
    }
    var bn = eU(4487);
    document.documentElement.classList.add("HomeDesign-H19", "HomeDesign-H18", "HomeDesign-H17");
    const Mn = {
      revealSelected: !0,
      navOnPages: !1,
      ccuBadge: !0,
      adjustActions: kn,
      FooterLinks: function() {
        const {
          t: UU
        } = (0, Rj.P)(), jU = (0, Dj.e)();
        return (0, cU.jsxs)(cU.Fragment, {
          children: [bn.k && (0, cU.jsx)("button", {
            type: "button",
            className: "H20FooterLink",
            onClick: () => {
              (0, bn.h)(UU, jU)
            },
            children: "Get the app"
          }), (0, cU.jsx)("button", {
            type: "button",
            className: "H20FooterLink",
            onClick: () => {
              (0, bn.j)(UU)
            },
            children: "Follow us"
          })]
        })
      },
      homePaths: ["/custom-games"]
    };

    function xn(UU) {
      let {
        options: jU,
        ...eU
      } = UU;
      return (0, cU.jsxs)(cU.Fragment, {
        children: [(0, cU.jsx)(Yn, {
          ...eU,
          options: jU
        }), (0, cU.jsx)(jj, {}), (0, cU.jsx)(sn, {})]
      })
    }

    function vn(UU) {
      let {
        options: jU
      } = UU;
      return (0, cU.jsxs)(cU.Fragment, {
        children: [(0, cU.jsx)(Zn, {
          options: jU
        }), (0, cU.jsx)(jj, {}), (0, cU.jsx)(sn, {})]
      })
    }
    const Pn = {
      ...Qn,
      slots: {
        ...Qn.slots,
        Home: function(UU) {
          return (0, cU.jsx)(xn, {
            ...UU,
            options: Mn
          })
        },
        LeftGamePrompt: void 0
      },
      pageNav: function() {
        return (0, cU.jsx)(vn, {
          options: Mn
        })
      },
      closeToHome: () => {
        var UU;
        dU(), null === (UU = Qn.closeToHome) || void 0 === UU || UU.call(Qn)
      },
      menusHoldHomeExtras: !0
    };

    function dn(UU) {
      const {
        t: jU
      } = (0, Rj.P)(), eU = {
        id: "socials",
        label: "Follow us",
        icon: "arrow-up-right-from-square",
        railRank: null,
        run: () => {
          kU(), dU(), wU.d.close(), (0, bn.j)(jU)
        }
      };
      return [...kn(UU), eU]
    }
    document.documentElement.classList.add("HomeDesign-H20", "HomeDesign-H19", "HomeDesign-H18", "HomeDesign-H17");
    const UF = {
      revealSelected: !0,
      navOnPages: !1,
      ccuBadge: !0,
      adjustActions: dn,
      FooterLinks: function() {
        const {
          t: UU
        } = (0, Rj.P)(), jU = (0, Dj.e)();
        return bn.k ? (0, cU.jsx)("button", {
          type: "button",
          className: "H20FooterLink",
          onClick: () => {
            (0, bn.h)(UU, jU)
          },
          children: "Get the app"
        }) : null
      },
      homePaths: ["/custom-games"]
    };
    const jF = {
      ...Pn,
      slots: {
        ...Pn.slots,
        Home: function(UU) {
          return (0, cU.jsx)(xn, {
            ...UU,
            options: UF
          })
        }
      },
      pageNav: function() {
        return (0, cU.jsx)(vn, {
          options: UF
        })
      }
    };
    document.documentElement.classList.add("HomeDesign-H21", "HomeDesign-H20", "HomeDesign-H19", "HomeDesign-H18", "HomeDesign-H17");
    const eF = {
        ...jF
      },
      nF = "h23BackDepth";

    function FF(UU) {
      const jU = "object" === typeof UU && null !== UU ? Reflect.get(UU, nF) : void 0;
      return "number" === typeof jU ? jU : 0
    }
    const OF = new class {
      constructor() {
        this.layers = [], this.dropQueued = !1, this.skipStale = !1, this.handOver = !1, this.backToHome = !1, this.closedThisTask = 0, this.onPopState = () => {
          const UU = FF(window.history.state),
            jU = this.layers.length > UU;
          let eU = !1;
          for (; this.layers.length > UU;) {
            var nU;
            !1 === (null === (nU = this.layers.pop()) || void 0 === nU ? void 0 : nU.close()) && (eU = !0)
          }
          eU || (this.backToHome && jU && UU > 0 && UU === this.layers.length ? setTimeout((() => {
            const UU = window.history.state,
              jU = "object" === typeof UU && null !== UU ? Reflect.get(UU, "idx") : void 0;
            window.history.go(-(FF(UU) + ("number" === typeof jU ? jU : 0)))
          }), 0) : this.skipStale && UU > this.layers.length && window.history.go(this.layers.length - UU))
        }, window.addEventListener("popstate", this.onPopState)
      }
      open(UU) {
        const jU = {
            close: UU
          },
          eU = this.handOver && this.closedThisTask > 0 && FF(window.history.state) === this.layers.length + this.closedThisTask;
        this.layers.push(jU);
        const nU = {
          ...window.history.state,
          [nF]: this.layers.length
        };
        return eU ? (this.closedThisTask--, window.history.replaceState(nU, "")) : window.history.pushState(nU, ""), jU
      }
      skipStaleEntries() {
        this.skipStale = !0
      }
      handOverClosedEntries() {
        this.handOver = !0
      }
      backClosesToHome(UU) {
        this.backToHome = UU
      }
      closed(UU) {
        const jU = this.layers.indexOf(UU); - 1 !== jU && (this.layers.splice(jU, 1), this.closedThisTask++, this.dropQueued || (this.dropQueued = !0, queueMicrotask((() => {
          this.dropQueued = !1, this.closedThisTask = 0;
          const UU = FF(window.history.state) - this.layers.length;
          UU > 0 && window.history.go(-UU)
        }))))
      }
    };

    function pF(UU) {
      OF.backClosesToHome(UU)
    }

    function KF(UU, jU) {
      const eU = (0, pU.useRef)(jU);
      eU.current = jU;
      const [nU, FU] = (0, pU.useState)(0);
      (0, pU.useEffect)((() => {
        if (!UU) return;
        const jU = OF.open((() => {
          const UU = !1 !== eU.current();
          return FU((UU => UU + 1)), UU
        }));
        return () => {
          OF.closed(jU)
        }
      }), [UU, nU])
    }

    function TF() {
      wU.d.back()
    }

    function wF() {
      TU.e.set({
        searchOpen: !1
      })
    }

    function qF() {
      const {
        menuStack: UU,
        searchOpen: jU,
        gameState: eU
      } = (0, TU.p)(["menuStack", "searchOpen", "gameState"]), nU = "inGame" !== eU;
      return KF(nU && UU.length > 0, TF), KF(sU(), kU), KF(Uj(), dU), KF(nU && jU, wF), KF(function() {
        const [UU, jU] = (0, pU.useState)(Wj.NotificationProvider.hasPopup());
        return (0, pU.useEffect)((() => {
          const UU = () => {
            jU(Wj.NotificationProvider.hasPopup())
          };
          return UU(), Wj.NotificationProvider.subscribePopupChanges(UU)
        }), []), UU
      }(), oe.l), null
    }
    document.documentElement.classList.add("HomeDesign-H22", "HomeDesign-H21", "HomeDesign-H20", "HomeDesign-H19", "HomeDesign-H18", "HomeDesign-H17");
    const uF = {
      ...eF,
      slots: {
        ...eF.slots,
        Home: function(UU) {
          return (0, cU.jsxs)(cU.Fragment, {
            children: [(0, cU.jsx)(xn, {
              ...UU,
              options: UF
            }), (0, cU.jsx)(qF, {})]
          })
        }
      },
      pageNav: function() {
        return (0, cU.jsxs)(cU.Fragment, {
          children: [(0, cU.jsx)(vn, {
            options: UF
          }), (0, cU.jsx)(qF, {})]
        })
      }
    };
    document.documentElement.classList.add("HomeDesign-H23", "HomeDesign-H22", "HomeDesign-H21", "HomeDesign-H20", "HomeDesign-H19", "HomeDesign-H18", "HomeDesign-H17"), OF.skipStaleEntries();
    const AF = {
      ...uF,
      noSidebar: !0,
      changePicks: Pe,
      searchCloseButton: !0,
      closeToHome: () => {
        var UU;
        TU.e.set({
          searchOpen: !1
        }), null === (UU = uF.closeToHome) || void 0 === UU || UU.call(uF)
      }
    };
    document.documentElement.classList.add("HomeDesign-H24", "HomeDesign-H23", "HomeDesign-H22", "HomeDesign-H21", "HomeDesign-H20", "HomeDesign-H19", "HomeDesign-H18", "HomeDesign-H17"), OF.handOverClosedEntries(), (0, Fj.c)((() => {
      (0, ej.d)() && Promise.all([eU.e(105), eU.e(158), eU.e(161), eU.e(296), eU.e(152), eU.e(227), eU.e(113), eU.e(294), eU.e(111), eU.e(205), eU.e(306), eU.e(186), eU.e(292), eU.e(258)]).then((() => eU(39128))).then((UU => UU.preloadAchievementsBody())).then((() => (0, Oj.f)(nj.nb))).catch((UU => {
        console.error("H25: failed to preload the achievements page", UU)
      }))
    }));
    const lF = {
      ...AF,
      badgePickScrollsOnlyUnderSheet: !0
    };
    document.documentElement.classList.add("HomeDesign-H25", "HomeDesign-H24", "HomeDesign-H23", "HomeDesign-H22", "HomeDesign-H21", "HomeDesign-H20", "HomeDesign-H19", "HomeDesign-H18", "HomeDesign-H17"), pF(!0);
    const JF = {
      ...lF,
      pickerCloseButton: !0
    };
    document.documentElement.classList.add("HomeDesign-H26");
    const WF = {
      ...JF
    };
    document.documentElement.classList.add("HomeDesign-H27");
    const aF = "/" === window.location.pathname;

    function zF(UU) {
      const jU = window.history.state,
        eU = "object" === typeof jU && null !== jU ? Reflect.get(jU, UU) : void 0;
      return "number" === typeof eU ? eU : 0
    }

    function fF() {
      return zF("idx")
    }

    function tF() {
      return zF("h23BackDepth")
    }
    const HF = {
      ...WF,
      closeToHome: function() {
        const UU = "/" === window.location.pathname,
          jU = tF();
        TU.e.set({
          searchOpen: !1
        }), dU(), kU(), wU.d.close(), UU || setTimeout((() => {
          if (aF) return void("/" !== window.location.pathname && fF() > 0 && window.history.go(-fF()));
          const UU = "/" === window.location.pathname ? jU : tF();
          if (UU > 0) {
            const jU = window.history.state;
            window.addEventListener("popstate", (() => {
              ! function(UU) {
                window.history.replaceState(UU, "", `/${window.location.search}`)
              }(jU)
            }), {
              once: !0,
              capture: !0
            }), window.history.go(-UU)
          } else "/" !== window.location.pathname && TU.e.get("router").navigate({
            pathname: "/",
            search: window.location.search
          }, {
            replace: !0
          })
        }), 50)
      }
    };
    document.documentElement.classList.add("HomeDesign-H28");
    const DF = {
      ...HF
    };
    var RF = eU(2083),
      LF = eU(38922);
    const SF = ["home", "settings"],
      cF = ["search", "socials"];

    function NF() {
      const {
        searchOpen: UU
      } = (0, TU.p)(["searchOpen"]);
      (0, pU.useLayoutEffect)((() => {
        const jU = document.documentElement.classList;
        return jU.toggle("H31SearchOpen", UU), () => {
          jU.remove("H31SearchOpen")
        }
      }), [UU])
    }

    function XF(UU) {
      let {
        options: jU
      } = UU;
      const {
        t: eU
      } = (0, Rj.P)(), {
        pathname: nU
      } = (0, KU.u)(), {
        menuCoversPage: FU,
        searchOpen: OU
      } = (0, TU.p)(["menuCoversPage", "searchOpen"]), wU = !FU && !OU && Ln(nU, jU);
      return NF(), (0, pU.useLayoutEffect)((() => (document.documentElement.classList.toggle("H31SearchBoxShown", wU), () => {
        document.documentElement.classList.remove("H31SearchBoxShown")
      })), [wU]), wU ? (0, cU.jsxs)("button", {
        type: "button",
        className: "H31SearchBox",
        onClick: () => {
          TU.e.set({
            searchOpen: !0
          })
        },
        children: [(0, cU.jsx)(Vj.c, {
          name: "magnifying-glass"
        }), (0, cU.jsx)("span", {
          className: "H31SearchBoxLabel",
          children: eU("general:search")
        })]
      }) : null
    }
    document.documentElement.classList.add("HomeDesign-H29", "HomeDesign-H28");
    const oF = {
      ...UF,
      navOnPages: !0,
      adjustActions: function(UU) {
        const jU = dn(UU).map((UU => {
            const {
              run: jU
            } = UU;
            return "shop" === UU.id || void 0 === jU ? UU : {
              ...UU,
              run: () => {
                (0, qU.g)(wU.d.stack(), nU.q.COSMETIC_SHOP) && (0, RF.g)(window.location.pathname) ? (0, LF.d)(jU, {
                  forPage: "home" !== UU.id
                }) : jU()
              }
            }
          })),
          eU = UU => UU.flatMap((UU => jU.filter((jU => jU.id === UU)))),
          FU = eU(SF),
          OU = eU(cF);
        return [...FU, ...jU.filter((UU => !FU.includes(UU) && !OU.includes(UU))), ...OU]
      },
      navHidden: function() {
        const UU = (0, wU.o)(),
          jU = (0, WU.o)(aU.h);
        return UU === nU.q.CUSTOMISATION || UU === nU.q.SETTINGS && !jU
      }
    };
    const EF = {
      ...DF,
      slots: {
        ...DF.slots,
        Home: function(UU) {
          return (0, cU.jsxs)(cU.Fragment, {
            children: [(0, cU.jsx)(xn, {
              ...UU,
              options: oF
            }), (0, cU.jsx)(qF, {}), (0, cU.jsx)(XF, {
              options: oF
            })]
          })
        }
      },
      ads: {
        anchor: "on"
      },
      pageNav: function() {
        return (0, cU.jsxs)(cU.Fragment, {
          children: [(0, cU.jsx)(vn, {
            options: oF
          }), (0, cU.jsx)(qF, {})]
        })
      }
    };
    document.documentElement.classList.add("HomeDesign-H31", "HomeDesign-H29", "HomeDesign-H28");
    const BF = {
        ...EF,
        slots: {
          ...EF.slots,
          Home: function(UU) {
            return NF(), (0, cU.jsxs)(cU.Fragment, {
              children: [(0, cU.jsx)(xn, {
                ...UU,
                options: oF
              }), (0, cU.jsx)(qF, {})]
            })
          }
        }
      },
      ZF = {
        ...oF,
        navHidden: void 0
      };
    var rF = eU(4693);

    function YF() {
      const UU = function() {
        const UU = (0, wU.o)() === nU.q.COSMETIC_SHOP,
          [jU, eU] = (0, pU.useState)(null);
        return (0, pU.useEffect)((() => {
          var jU;
          if (!UU) return void eU(null);
          const nU = () => {
            eU(document.querySelector(".EverythingMenuContainer .CosmeticShopGiftToggle"))
          };
          nU();
          const FU = new MutationObserver(nU);
          return FU.observe(null !== (jU = document.querySelector(".EverythingMenuContainer")) && void 0 !== jU ? jU : document.body, {
            childList: !0,
            subtree: !0
          }), () => {
            FU.disconnect()
          }
        }), [UU]), jU
      }();
      return (0, pU.useLayoutEffect)((() => {
        if (null === UU) return;
        const jU = document.documentElement.classList;
        return jU.add("H35GiftRowBalanceShown"), () => {
          jU.remove("H35GiftRowBalanceShown")
        }
      }), [UU]), null === UU ? null : (0, EU.createPortal)((0, cU.jsx)(rF.c, {
        source: "menuWallet",
        className: "MenuBarWallet H35GiftRowWallet"
      }), UU)
    }
    document.documentElement.classList.add("HomeDesign-H33", "HomeDesign-H31", "HomeDesign-H29", "HomeDesign-H28");
    const IF = {
      ...BF,
      slots: {
        ...BF.slots,
        Home: function(UU) {
          return NF(), (0, cU.jsxs)(cU.Fragment, {
            children: [(0, cU.jsx)(xn, {
              ...UU,
              options: ZF
            }), (0, cU.jsx)(qF, {}), (0, cU.jsx)(YF, {})]
          })
        }
      },
      pageNav: function() {
        return NF(), (0, cU.jsxs)(cU.Fragment, {
          children: [(0, cU.jsx)(vn, {
            options: ZF
          }), (0, cU.jsx)(qF, {}), (0, cU.jsx)(oU, {})]
        })
      },
      ads: {
        anchor: "on",
        everyPage: !0
      },
      blockPassTargetClearOfFinal: !0,
      tabbedMenusInBar: !0
    };

    function GF(UU) {
      let {
        options: jU
      } = UU;
      const eU = (0, vj.usePurchasesAllowed)(),
        {
          pathname: nU
        } = (0, KU.u)(),
        {
          menuCoversPage: FU,
          searchOpen: OU
        } = (0, TU.p)(["menuCoversPage", "searchOpen"]),
        wU = function(UU) {
          const [jU, eU] = (0, pU.useState)(null);
          return (0, pU.useLayoutEffect)((() => {
            if (!UU) return void eU(null);
            let jU = 0,
              nU = 0;
            const FU = () => {
              const UU = document.querySelector(".HomePage .CenteredDivMiddle > .SeasonPassStripBar");
              null !== UU || ++jU >= 60 ? eU(UU) : nU = requestAnimationFrame(FU)
            };
            return FU(), () => {
              cancelAnimationFrame(nU)
            }
          }), [UU]), jU
        }(eU && !FU && !OU && Ln(nU, jU));
      return null === wU ? null : (0, EU.createPortal)((0, cU.jsx)(rF.c, {
        source: "menuWallet",
        className: "H37StripBalance",
        boxed: !0
      }), wU)
    }
    const hF = {
      full: 2 / 3,
      square: 1
    };
    pF(!1), document.documentElement.classList.add("HomeDesign-H35", "HomeDesign-H33", "HomeDesign-H31", "HomeDesign-H29", "HomeDesign-H28"),
      function(UU) {
        const jU = document.documentElement.style;
        for (const [eU, nU] of Object.entries(UU))
          for (const [UU, FU] of Object.entries(nU)) jU.setProperty(`--home-tile-target-${eU}-${UU}`, `${FU.tileWidth}px`), jU.setProperty(`--home-tile-height-per-width-${eU}-${UU}`, String(hF[FU.shape]));
        (0, Qe.d)()
      }({
        phone: {
          portrait: {
            tileWidth: 136,
            shape: "square"
          },
          landscape: {
            tileWidth: 130,
            shape: "square"
          }
        },
        tablet: {
          portrait: {
            tileWidth: 104,
            shape: "square"
          },
          landscape: {
            tileWidth: 173,
            shape: "full"
          }
        }
      });
    const VF = {
        ...IF,
        slots: {
          ...IF.slots,
          Home: function(UU) {
            return NF(), (0, cU.jsxs)(cU.Fragment, {
              children: [(0, cU.jsx)(xn, {
                ...UU,
                options: ZF
              }), (0, cU.jsx)(qF, {}), (0, cU.jsx)(GF, {
                options: ZF
              }), (0, cU.jsx)(YF, {})]
            })
          }
        },
        balanceBesidePageX: !0,
        fitStripSeasonName: !0,
        closeToHome: void 0,
        partyPageUnderPopups: !0,
        backOnGameAndCreatePages: !0,
        pageTitles: {
          [nU.q.SOCIAL]: "socialBar:friends",
          [nU.q.CUSTOMISATION]: "general:player",
          party: "socialBar:party",
          [nU.q.SETTINGS]: "general:settings"
        }
      },
      yF = "H37"
  },
  13402: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => FU,
      e: () => nU
    });
    const nU = "skyblockSkills",
      FU = "skills_test_gym"
  },
  38877: () => {}
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);