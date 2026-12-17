export const id = 48;
export const ids = [48, 272, 276];
export const modules = {
  38485: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => XO,
      g: () => zO
    });
    var TO = MO(63),
      SO = MO(1348),
      HO = MO.n(SO),
      IO = MO(38497),
      uO = MO(4406),
      kO = MO(38490),
      aO = MO(1844),
      QO = MO(3223),
      LO = MO(1386);
    const gO = new Map;

    function zO(OO) {
      return (0, kO.f)(OO).then((DO => {
        if (null !== DO) {
          gO.set(OO, DO);
          for (const OO of Object.values(DO))(0, QO.g)(OO)
        }
      }))
    }
    const EO = 128;
    let PO = 0;

    function xO(OO) {
      let {
        src: DO,
        silhouette: MO
      } = OO;
      const [SO] = (0, TO.useState)((() => PO++)), [HO, IO] = (0, TO.useState)(!1);
      if (HO) return null;
      const uO = `AchievementArtOutline${SO}${MO?"Silhouette":""}`;
      return (0, LO.jsxs)("svg", {
        className: "AchievementIconArt",
        viewBox: "-8 -8 144 144",
        children: [(0, LO.jsxs)("filter", {
          id: uO,
          colorInterpolationFilters: "sRGB",
          children: [(0, LO.jsx)("feComponentTransfer", {
            in: MO ? "SourceAlpha" : "SourceGraphic",
            result: "art",
            children: (0, LO.jsx)("feFuncA", {
              type: "table",
              tableValues: "0 1 1 1"
            })
          }), (0, LO.jsx)("feMorphology", {
            in: "SourceAlpha",
            operator: "dilate",
            radius: 8,
            result: "outline"
          }), MO ? (0, LO.jsxs)(LO.Fragment, {
            children: [(0, LO.jsx)("feComposite", {
              in: "outline",
              in2: "art",
              operator: "out",
              result: "ring"
            }), (0, LO.jsx)("feComponentTransfer", {
              in: "art",
              children: (0, LO.jsx)("feFuncA", {
                type: "linear",
                slope: .55
              })
            }), (0, LO.jsx)("feComposite", {
              in2: "ring",
              operator: "over"
            })]
          }) : (0, LO.jsx)("feComposite", {
            in: "art",
            in2: "outline",
            operator: "over"
          })]
        }, uO), (0, LO.jsx)("image", {
          href: DO,
          width: EO,
          height: EO,
          filter: `url(#${uO})`,
          onError: () => {
            IO(!0)
          }
        })]
      })
    }
    const XO = (0, TO.memo)((function(OO) {
      let {
        scope: DO,
        id: MO,
        locked: SO,
        hidden: QO = !1,
        lockBadge: zO = !0,
        className: EO
      } = OO;
      const PO = function(OO) {
          var DO;
          const [MO, SO] = (0, TO.useState)(null);
          return (0, TO.useEffect)((() => {
            if (null === OO || gO.has(OO) || !(0, kO.b)(OO)) return;
            let DO = !0;
            return (0, kO.f)(OO).then((MO => {
              null !== MO && (gO.set(OO, MO), DO && SO({
                scope: OO,
                art: MO
              }))
            })), () => {
              DO = !1
            }
          }), [OO]), null === OO ? null : (null === MO || void 0 === MO ? void 0 : MO.scope) === OO ? MO.art : null !== (DO = gO.get(OO)) && void 0 !== DO ? DO : null
        }(QO ? null : DO),
        XO = PO && Object.hasOwn(PO, MO) ? PO[MO] : null,
        pO = QO ? null : function(OO, DO) {
          var MO, TO;
          return null !== (MO = null === (TO = IO.d.getDefinition((0, uO.g)(OO, DO))) || void 0 === TO ? void 0 : TO.category) && void 0 !== MO ? MO : null
        }(DO, MO);
      return (0, LO.jsxs)("span", {
        className: HO()("AchievementIcon", pO && `AchievementTile-${pO}`, EO, {
          AchievementIconLocked: SO
        }),
        "aria-hidden": "true",
        children: [(0, LO.jsxs)("span", {
          className: "AchievementIconFace",
          children: [QO && (0, LO.jsx)("span", {
            className: "AchievementIconSecretMark",
            children: "?"
          }), null !== XO && (0, LO.jsx)(xO, {
            src: XO,
            silhouette: SO
          }, XO)]
        }), SO && zO && (0, LO.jsx)("span", {
          className: "AchievementIconLockBadge",
          children: (0, LO.jsx)(aO.b, {
            name: "lock"
          })
        })]
      })
    }))
  },
  38490: (OO, DO, MO) => {
    MO.d(DO, {
      b: () => HO,
      f: () => IO
    });
    var TO = MO(4412);
    const SO = new Map([
      [TO.ab, () => MO.e(356).then((() => MO(44318))).then((OO => OO.default))]
    ]);

    function HO(OO) {
      return SO.has(OO)
    }
    async function IO(OO) {
      const DO = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : SO).get(OO);
      return DO ? DO().catch((DO => (console.error(`Failed to load achievement art for ${OO}`, DO), null))) : null
    }
  },
  38511: (OO, DO, MO) => {
    MO.d(DO, {
      showInterestPopup: () => aO
    });
    MO(7086);
    var TO = MO(63),
      SO = MO(1804),
      HO = MO(4464),
      IO = MO(7094),
      uO = MO(6714),
      kO = MO(1386);

    function aO() {
      var OO;
      const DO = {
        saved: !1
      };
      return SO.NotificationProvider.showCustomPopup({
        body: OO => (0, kO.jsx)(QO, {
          onSave: MO => {
            DO.saved = !0, (0, uO.m)(MO), OO()
          },
          onSkip: OO
        }),
        middleScreenPopupClassName: "InterestPopup",
        disableExitButton: !0 !== (null === (OO = (0, HO.n)()) || void 0 === OO ? void 0 : OO.pickerCloseButton),
        ignoreBackgroundPress: !0,
        onClose: () => {
          DO.saved || (0, uO.q)("popup")
        }
      })
    }

    function QO(OO) {
      let {
        onSave: DO,
        onSkip: MO
      } = OO;
      return (0, TO.useEffect)((() => {
        (0, uO.l)()
      }), []), (0, kO.jsx)(IO.b, {
        onSave: DO,
        onSkip: MO,
        padDefaultFocus: !0
      })
    }
  },
  38480: (OO, DO, MO) => {
    MO.d(DO, {
      b: () => aO
    });
    var TO = MO(1489),
      SO = MO(1844),
      HO = MO(5293),
      IO = MO(5512),
      uO = MO(5438),
      kO = MO(1386);

    function aO(OO) {
      let {
        children: DO
      } = OO;
      const {
        t: MO
      } = (0, TO.E)();
      return (0, kO.jsxs)(IO.b, {
        className: "SocialMenuBox SocialMenuParty",
        children: [(0, kO.jsx)(uO.d, {
          label: (0, kO.jsxs)(kO.Fragment, {
            children: [(0, kO.jsx)(SO.b, {
              name: "user-group"
            }), " ", MO("socialBar:party")]
          })
        }), (0, kO.jsx)(HO.d, {}), DO]
      })
    }
  },
  13100: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => PO,
      h: () => XO,
      l: () => xO,
      p: () => wO,
      t: () => pO,
      x: () => CO
    });
    var TO = MO(685),
      SO = MO(372),
      HO = MO(355),
      IO = MO(13104),
      uO = MO(390);
    const kO = {
      skyblock: [IO.b]
    };
    var aO = MO(675),
      QO = MO(111),
      LO = MO(5038),
      gO = MO(27),
      zO = MO(2341),
      EO = MO(3073);
    const PO = {
      listedVariations: null,
      backgroundImage: LO.q,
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

    function xO(OO, DO, MO) {
      var TO, SO;
      const HO = QO.c[OO];
      return (0, aO.B)(HO) ? null : {
        listedVariations: wO(OO),
        backgroundImage: (0, LO.l)(OO, (0, LO.d)(HO)),
        badges: (0, zO.filterBadges)(HO.badges),
        category: HO.type,
        title: MO(HO.title),
        variationTitle: HO.variationTitle ? MO(HO.variationTitle) : null,
        description: MO(HO.description),
        ownerSocialPreviewWithoutLocation: null,
        ccu: null !== DO ? null !== (TO = DO[OO]) && void 0 !== TO ? TO : 0 : null,
        favourites: null,
        isFavourite: null,
        useRejoinLastLobbyButton: HO.useRejoinLastLobbyButton,
        showWorldsInsteadOfCustomLobbies: HO.showWorldsInsteadOfCustomLobbies,
        canCreateCustomLobbies: null === (SO = HO.canCreateCustomLobbies) || void 0 === SO || SO,
        countdownInformation: (0, EO.k)(OO)
      }
    }

    function XO(OO, DO) {
      const MO = QO.g[OO.schematicId];
      return {
        listedVariations: [],
        backgroundImage: (0, LO.f)(OO, "large"),
        badges: [],
        category: OO.gameCategory,
        title: void 0 !== (null === MO || void 0 === MO ? void 0 : MO.title) ? DO(MO.title) : OO.name,
        variationTitle: null,
        description: void 0 !== (null === MO || void 0 === MO ? void 0 : MO.description) ? DO(MO.description) : OO.description,
        ownerSocialPreviewWithoutLocation: "owner" in OO ? OO.owner : null,
        ccu: OO.ccu,
        favourites: OO.favourites,
        isFavourite: null,
        useRejoinLastLobbyButton: "persistWorld" in OO ? OO.persistWorld : null,
        showWorldsInsteadOfCustomLobbies: !1,
        canCreateCustomLobbies: !0,
        countdownInformation: null
      }
    }

    function pO(OO, DO, MO, HO) {
      var IO;
      const uO = OO => {
          const MO = (0, TO.w)(OO),
            SO = DO.find((DO => "custom" === DO.type ? DO.schematicId === MO : DO.gameNameWithVariation === OO));
          return SO ? [...SO.recentLobbies] : []
        },
        kO = (0, zO.getRecentGameNameWithVariationLobbiesKey)(OO),
        aO = null !== (IO = gO.g.getItem(kO)) && void 0 !== IO ? IO : [],
        QO = [...uO(OO), ...aO],
        LO = [];
      for (const TO of QO)(0, SO.H)(TO) && !LO.includes(TO) && LO.push(TO);
      let EO = QO;
      if (MO) {
        const OO = uO("classic_worlds"),
          DO = QO.filter((DO => !OO.includes(DO)));
        EO = [...OO, ...DO]
      }
      const PO = [],
        xO = !1 === HO ? [] : EO;
      for (const TO of xO)(0, SO.H)(TO) || PO.includes(TO) || PO.push(TO);
      return {
        recentlyPlayedPublicLobbies: LO,
        recentlyPlayedCustomLobbies: PO
      }
    }

    function wO(OO) {
      var DO, MO, TO;
      return null !== (DO = null !== (MO = (0, HO.l)() ? function(OO) {
        for (const [DO, MO] of Object.entries(kO)) {
          const TO = [DO, ...MO.map((OO => (0, uO.Ub)(DO, OO)))];
          if (TO.includes(OO)) return TO
        }
        return null
      }(OO) : null) && void 0 !== MO ? MO : null === (TO = QO.c[OO]) || void 0 === TO ? void 0 : TO.listedVariations) && void 0 !== DO ? DO : null
    }

    function CO(OO) {
      var DO, MO;
      const TO = wO(OO);
      if (!TO || 0 === TO.length || TO.includes(OO)) return OO;
      const SO = gO.g.getItem((0, EO.o)(OO));
      return SO && TO.includes(SO) ? SO : null !== (DO = null === (MO = QO.c[OO]) || void 0 === MO ? void 0 : MO.defaultListedVariation) && void 0 !== DO ? DO : TO[0]
    }
  },
  38469: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => aO
    });
    var TO = MO(63),
      SO = MO(13),
      HO = MO(1489),
      IO = MO(4951),
      uO = MO(4464),
      kO = MO(1386);

    function aO(OO) {
      var DO, MO;
      let {
        page: TO
      } = OO;
      const {
        t: IO
      } = (0, HO.E)(), {
        gameState: aO
      } = (0, SO.n)(["gameState"]), LO = null === (DO = (0, uO.n)()) || void 0 === DO || null === (MO = DO.pageTitles) || void 0 === MO ? void 0 : MO[TO];
      return void 0 === LO || "inGame" === aO ? null : (0, kO.jsx)(QO, {
        text: IO(LO)
      })
    }

    function QO(OO) {
      let {
        text: DO
      } = OO;
      const MO = (0, TO.useRef)(null);
      return (0, IO.b)(MO, {
        minScale: .7,
        tooLong: "hide"
      }), (0, kO.jsx)("h1", {
        ref: MO,
        className: "HomeDesignPageTitle",
        children: DO
      })
    }
  },
  38464: (OO, DO, MO) => {
    MO.r(DO), MO.d(DO, {
      default: () => fS,
      shippedHomeDesignId: () => NS
    });
    var TO = MO(383),
      SO = MO(1348),
      HO = MO.n(SO),
      IO = MO(63),
      uO = MO(2014),
      kO = MO(13),
      aO = MO(1357),
      QO = MO(1372),
      LO = MO(2341),
      gO = MO(5585),
      zO = MO(5985),
      EO = MO(1398),
      PO = MO(1109),
      xO = MO(1407);
    const XO = 16,
      pO = {
        "320x50": [320, 50],
        "320x100": [320, 100],
        "300x250": [300, 250],
        "728x90": [728, 90],
        "160x600": [160, 600]
      };

    function wO(OO, DO) {
      return DO.tab + DO.down + pO[OO][1]
    }

    function CO(OO, DO) {
      return XO + wO(OO, DO)
    }

    function ZO(OO, DO) {
      return pO[OO][0] + 32 <= DO
    }

    function KO(OO, DO, MO, TO) {
      let SO = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "on",
        HO = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : DO;
      const IO = (0, xO.k)(DO, MO),
        uO = "off" === SO ? null : function(OO, DO, MO, TO) {
          var SO;
          return null !== (SO = ("tablet" === OO ? ["728x90", "320x100", "320x50"] : ["320x50"]).find((OO => pO[OO][0] + TO.across <= DO && pO[OO][1] <= .2 * MO && wO(OO, TO) <= .3 * MO))) && void 0 !== SO ? SO : null
        }(OO, HO, MO, TO);
      if (!IO) {
        const DO = "tablet" === OO ? "fitBox" : null;
        if ("railInstead" === SO && "tablet" === OO && 664 <= MO) return {
          anchor: null,
          rail: "160x600",
          inFlow: null,
          tile: "native",
          page: DO
        };
        const HO = null === uO ? 0 : CO(uO, TO);
        return {
          anchor: uO,
          rail: "tablet" === OO && 664 + HO <= MO ? "160x600" : null,
          inFlow: null,
          tile: "native",
          page: DO
        }
      }
      let kO = null;
      return "tablet" === OO && ZO("728x90", DO) ? kO = "728x90" : ZO("320x100", DO) && (kO = "320x100"), {
        anchor: uO,
        rail: null,
        inFlow: kO,
        tile: "native",
        page: null
      }
    }
    var UO = MO(4464),
      sO = MO(1250),
      AO = MO(1386);
    const RO = {
      adType: "leaderboard",
      adId: 3,
      adAlias: "banner_homepage"
    };

    function jO(OO, DO) {
      var MO, TO, SO;
      const HO = "/" === (0, uO.s)().pathname && null !== (MO = null === (TO = (0, UO.n)()) || void 0 === TO || null === (SO = TO.ads) || void 0 === SO ? void 0 : SO.anchor) && void 0 !== MO ? MO : "on";
      return (0, PO.r)(((MO, TO) => null === DO ? "none" : function(OO, DO, MO, TO, SO, HO, IO) {
        var uO;
        return "desktop" === OO ? "none" : null !== (uO = KO(OO, MO, TO, SO, HO, IO)[DO]) && void 0 !== uO ? uO : "none"
      }((0, sO.b)(), "anchor", MO, TO, OO, HO, DO)), [OO, HO, DO])
    }

    function eO(OO) {
      var DO, MO;
      let {
        covered: SO = !1
      } = OO;
      const uO = function() {
          const {
            hideAds: OO
          } = (0, kO.n)(["hideAds"]), DO = (0, QO.i)((0, aO.n)(), TO.s.SEASON_PASS);
          return (0, EO.b)() && !OO && !DO
        }(),
        PO = function() {
          var OO, DO;
          const {
            menuCoversPage: MO,
            gameState: TO
          } = (0, kO.n)(["menuCoversPage", "gameState"]), SO = (0, aO.k)();
          return (!0 === (null === (OO = (0, UO.n)()) || void 0 === OO || null === (DO = OO.ads) || void 0 === DO ? void 0 : DO.everyPage) || !SO && !MO) && ("landingPage" === TO || "studio" === TO)
        }(),
        xO = (0, IO.useRef)(null),
        wO = (0, IO.useRef)(null),
        ZO = function(OO, DO) {
          const [MO, TO] = (0, IO.useState)(null);
          return (0, IO.useEffect)((() => {
            const MO = OO.current,
              SO = DO.current;
            let HO = 0,
              IO = 0;
            const uO = new ResizeObserver((OO => {
              for (const DO of OO) DO.target === MO ? HO = DO.contentRect.width : IO = DO.contentRect.width;
              HO > 0 && IO > 0 && TO((OO => (null === OO || void 0 === OO ? void 0 : OO.band) === HO && OO.remPx === IO ? OO : {
                band: HO,
                remPx: IO
              }))
            }));
            return uO.observe(MO), uO.observe(SO), () => {
              uO.disconnect()
            }
          }), [OO, DO]), MO
        }(xO, wO),
        [KO] = (0, IO.useState)(LO.getRemInPx),
        sO = (eO = null !== (DO = null === ZO || void 0 === ZO ? void 0 : ZO.remPx) && void 0 !== DO ? DO : KO, (0, IO.useMemo)((() => (0, zO.e)(eO, .5)), [eO]));
      var eO;
      const yO = jO(sO, null !== (MO = null === ZO || void 0 === ZO ? void 0 : ZO.band) && void 0 !== MO ? MO : null),
        iO = uO && "none" !== yO,
        YO = iO ? CO(yO, sO) : null,
        [WO, fO] = "none" === yO ? [0, 0] : function(OO) {
          return pO[OO]
        }(yO),
        NO = Math.ceil(WO + sO.across),
        lO = Math.ceil(fO + sO.down),
        dO = (0, IO.useMemo)((() => ({
          maxDims: {
            width: NO,
            height: lO
          }
        })), [NO, lO]),
        qO = (0, IO.useRef)(null),
        hO = (0, IO.useRef)(null),
        rO = (0, IO.useRef)(null),
        cO = (0, IO.useCallback)((OO => {
          var DO;
          const MO = hO.current,
            TO = qO.current,
            SO = xO.current;
          if (null === MO || null === TO || null === SO) return;
          let HO = null;
          if (null !== OO) {
            var IO;
            const DO = TO.getBoundingClientRect(),
              {
                ad: MO
              } = OO,
              uO = null !== (IO = OO.tab) && void 0 !== IO ? IO : MO,
              kO = Math.min(MO.left, uO.left) - XO,
              aO = Math.min(MO.top, uO.top) - XO,
              QO = Math.min(MO.bottom + XO, SO.getBoundingClientRect().bottom);
            HO = {
              left: kO - DO.left,
              top: aO - DO.top,
              width: Math.max(MO.right, uO.right) + XO - kO,
              height: QO - aO
            }
          }
          const uO = null === HO ? "none" : `${HO.left} ${HO.top} ${HO.width} ${HO.height}`;
          (null === (DO = rO.current) || void 0 === DO ? void 0 : DO.ring) === MO && rO.current.place === uO || (rO.current = {
            ring: MO,
            place: uO
          }, null !== HO ? (MO.style.display = "", MO.style.left = `${HO.left}px`, MO.style.top = `${HO.top}px`, MO.style.width = `${HO.width}px`, MO.style.height = `${HO.height}px`) : MO.style.display = "none")
        }), []);
      return (0, IO.useLayoutEffect)((() => {
        const OO = document.documentElement.classList;
        return OO.add("HomeDesignAnchorAd"), () => {
          OO.remove("HomeDesignAnchorAd")
        }
      }), []), (0, IO.useLayoutEffect)((() => {
        if (null === YO) return;
        const OO = document.documentElement.style;
        return OO.setProperty("--home-ad-anchor-clearance", `calc(${YO}px + var(--home-ad-foot))`), () => {
          OO.removeProperty("--home-ad-anchor-clearance")
        }
      }), [YO]), (0, AO.jsxs)("aside", {
        ref: xO,
        className: HO()("HomeDesignAd", "HomeDesignAd-anchor", {
          HomeDesignAdHidden: !iO || !PO
        }),
        "aria-label": iO ? "Advertisement" : void 0,
        children: [(0, AO.jsx)("span", {
          ref: wO,
          className: "HomeDesignAdRemProbe"
        }), iO && (0, AO.jsxs)("div", {
          ref: qO,
          className: "HomeDesignAdHolder",
          children: [(0, AO.jsx)("div", {
            ref: hO,
            className: "HomeDesignAdRing"
          }), (0, AO.jsx)(gO.b, {
            info: RO,
            sizeInfo: dO,
            showing: PO,
            covered: SO,
            verticalAlign: "end",
            horizontalAlign: "center",
            noFillShowBloxdAdProbability: 0,
            extraContrastBackgroundBox: "bottom",
            contrastFrameScale: .5,
            holdFramedSize: !0,
            onFramedAd: cO
          })]
        })]
      })
    }
    var yO = MO(80),
      iO = MO(5290),
      YO = MO(7160),
      WO = MO(6557),
      fO = MO(6562),
      NO = MO(38469),
      lO = MO(1933),
      dO = MO(5395),
      qO = (MO(38475), MO(2153)),
      hO = MO(38480);

    function rO() {
      return (0, qO.i)(), (0, AO.jsx)("div", {
        className: "SocialMenu PartyHomeOldPage",
        children: (0, AO.jsx)("div", {
          className: "SocialMenuSide",
          children: (0, AO.jsx)(hO.b, {})
        })
      })
    }
    let cO = !1;
    const JO = new Set;

    function BO(OO) {
      cO = OO;
      for (const DO of JO) DO()
    }

    function mO() {
      aO.i.close(), BO(!0)
    }

    function FO() {
      BO(!1)
    }

    function tO() {
      const [OO, DO] = (0, IO.useState)(cO);
      return (0, IO.useEffect)((() => {
        const OO = () => {
          DO(cO)
        };
        return JO.add(OO), OO(), () => {
          JO.delete(OO)
        }
      }), []), OO
    }

    function oO() {
      var OO;
      const DO = tO();
      (0, IO.useLayoutEffect)((() => {
        if (DO) return kO.e.set({
          menuCoversPage: !0
        }), () => {
          kO.e.set({
            menuCoversPage: !1
          })
        }
      }), [DO]);
      const MO = !0 === (null === (OO = (0, UO.n)()) || void 0 === OO ? void 0 : OO.partyPageUnderPopups),
        TO = (0, aO.t)(),
        SO = (0, IO.useRef)(TO);
      return (0, IO.useEffect)((() => {
        const OO = null === SO.current && null !== TO;
        SO.current = TO, DO && MO && OO && FO()
      }), [DO, MO, TO]), DO ? (0, yO.createPortal)((0, AO.jsxs)("div", {
        className: "H16PartyPage",
        children: [(0, AO.jsxs)("div", {
          className: "H16PartyPageBody",
          children: [(0, dO.c)() && (0, AO.jsx)(rO, {}), !(0, dO.c)() && (0, AO.jsx)(iO.b, {
            close: FO,
            error: null,
            partyTop: (0, AO.jsx)(YO.d, {
              onPartyPage: !0
            }),
            givesWay: !MO
          })]
        }), (0, AO.jsx)(NO.c, {
          page: "party"
        }), (0, AO.jsx)(fO.e, {
          inPage: !0
        }), (0, AO.jsx)(WO.g, {
          overMenu: !0,
          onClick: FO,
          balance: !1
        })]
      }), MO ? (0, lO.e)() : document.body) : null
    }
    var vO = MO(2874);
    let VO = !1;
    const bO = new Set;

    function GO(OO) {
      VO = OO;
      for (const DO of bO) DO()
    }

    function nO() {
      GO(!1)
    }

    function OD() {
      const [OO, DO] = (0, IO.useState)(VO);
      return (0, IO.useEffect)((() => {
        const OO = () => {
          DO(VO)
        };
        return bO.add(OO), OO(), () => {
          bO.delete(OO)
        }
      }), []), OO
    }

    function DD() {
      const OO = OD(),
        DO = (0, IO.useRef)(null);
      return (0, IO.useLayoutEffect)((() => {
        if (OO) return kO.e.set({
          menuCoversPage: !0
        }), () => {
          kO.e.set({
            menuCoversPage: !1
          })
        }
      }), [OO]), OO ? (0, yO.createPortal)((0, AO.jsxs)("div", {
        className: "H20AlertsPage",
        children: [(0, AO.jsx)(vO.b, {
          containerRef: DO,
          anchor: null,
          close: nO
        }), (0, AO.jsx)(WO.g, {
          overMenu: !0,
          onClick: nO
        })]
      }), (0, lO.e)()) : null
    }
    var MD = MO(4418),
      TD = MO(4412),
      SD = MO(888),
      HD = MO(38485),
      ID = MO(2005),
      uD = MO(6002),
      kD = MO(4441),
      aD = MO(6011);
    let QD = 0;
    var LD = MO(761),
      gD = MO(96),
      zD = MO(2856),
      ED = MO(3190),
      PD = MO(1804),
      xD = MO(3075),
      XD = MO(4379),
      pD = MO(3204),
      wD = MO(4466),
      CD = MO(6714),
      ZD = MO(4420),
      KD = MO(1489),
      UD = MO(5036),
      sD = MO(5257),
      AD = MO(5237);
    const RD = 2 * Math.PI * 13;

    function jD(OO) {
      let {
        pass: DO
      } = OO;
      return (0, AO.jsxs)("span", {
        className: "H1PassRing",
        role: "img",
        "aria-label": `Tier ${DO.tier}`,
        children: [(0, AO.jsxs)("svg", {
          viewBox: "0 0 32 32",
          "aria-hidden": "true",
          children: [(0, AO.jsx)("circle", {
            className: "H1PassRingTrack",
            cx: "16",
            cy: "16",
            r: 13
          }), (0, AO.jsx)("circle", {
            className: "H1PassRingFill",
            cx: "16",
            cy: "16",
            r: 13,
            strokeDasharray: `${RD*DO.progress} ${RD}`,
            transform: "rotate(-90 16 16)"
          })]
        }), (0, AO.jsx)("span", {
          className: "H1PassRingTier",
          children: DO.tier
        })]
      })
    }

    function eD(OO, DO, MO) {
      PD.NotificationProvider.showCustomPopup({
        body: () => (0, AO.jsx)(XD.b, {
          title: OO,
          subtitle: DO,
          links: MO
        })
      })
    }
    const yD = "mobileIos" !== LD.siteUsed && "mobileAndroid" !== LD.siteUsed && "crazygames" !== LD.siteUsed && "desktopMicrosoftStore" !== LD.siteUsed && "msnPlay" !== LD.siteUsed;

    function iD(OO) {
      let {
        openFriends: DO,
        goHome: MO,
        scrollToVideos: SO,
        isHomeRoot: HO,
        tablet: IO
      } = OO;
      const {
        t: uO
      } = (0, KD.E)(), {
        friends: QO,
        requests: LO,
        invites: gO
      } = (0, qO.l)(), {
        partyInformation: zO
      } = (0, xD.m)(), {
        unreadCount: EO
      } = (0, zD.k)(), PO = (0, pD.M)(), {
        storeShown: xO,
        pointing: XO
      } = (0, wD.i)(), {
        state: pO
      } = (0, CD.z)(), wO = function() {
        var OO, DO, MO;
        const TO = (0, sD.i)(),
          SO = (0, sD.g)();
        if (null === TO || "noSeason" === SO.status) return null;
        const HO = "loaded" === SO.status ? SO.view : null,
          IO = Date.now(),
          uO = null === HO ? IO < TO.endsAtMs : (0, AD.p)(HO, IO);
        return {
          tier: null !== (OO = null === HO || void 0 === HO ? void 0 : HO.tier) && void 0 !== OO ? OO : 0,
          progress: null === HO || HO.xpForNextTier <= 0 ? 0 : HO.xpIntoTier / HO.xpForNextTier,
          claimable: null !== (DO = null === HO || void 0 === HO ? void 0 : HO.claimable.length) && void 0 !== DO ? DO : 0,
          timeLeft: uO ? `${(0,UD.c)(((null!==(MO=null===HO||void 0===HO?void 0:HO.endsAtMs)&&void 0!==MO?MO:TO.endsAtMs)-IO)/6e4).split(" ")[0]} left` : null,
          gifting: null !== TO.gifting
        }
      }(), CO = (0, ZD.d)(), ZO = (0, qO.f)(QO).length, KO = [];
      let UO;
      gO.length > 0 && KO.push({
        text: 1 === gO.length ? uO("socialBar:inviteCountShortOne") : uO("socialBar:inviteCountShort", {
          count: gO.length
        })
      }), LO.length > 0 && KO.push({
        text: 1 === LO.length ? uO("socialBar:friendRequestCountShortOne") : uO("socialBar:friendRequestCountShort", {
          count: LO.length
        })
      }), ZO > 0 && KO.push({
        text: uO("socialBar:onlineFriendCountShort", {
          count: ZO
        }),
        online: !0
      }), null !== wO && wO.claimable > 0 ? UO = {
        text: `Claim ${wO.claimable}`
      } : null !== wO && IO && null !== wO.timeLeft && (UO = {
        text: wO.timeLeft
      });
      return [null === wO ? null : {
        id: "pass",
        label: "Pass",
        icon: "star",
        glyph: (0, AO.jsx)(jD, {
          pass: wO
        }),
        badge: UO,
        railRank: 4,
        run: () => {
          (0, ED.c)("homeStrip")
        }
      }, {
        id: "home",
        label: "Home",
        icon: "house",
        railRank: 1,
        current: HO,
        to: "/",
        run: MO
      }, gD.featureFlags.useSocialFeatures ? {
        id: "friends",
        label: null === zO ? "Friends" : `Party (${zO.memberSocialPreviews.length+1})`,
        icon: "user-group",
        badge: KO.at(0),
        secondBadge: KO.at(1),
        railRank: 2,
        run: DO
      } : null, {
        id: "create",
        label: uO("general:create"),
        icon: "hammer",
        railRank: 3,
        to: "/studio"
      }, xO ? {
        id: "shop",
        label: "Shop",
        icon: "store",
        badge: null !== PO || XO ? {
          text: "New"
        } : void 0,
        railRank: 5,
        run: () => {
          (0, pD.s)({
            mode: "self",
            source: "homeHeader"
          })
        }
      } : null, {
        id: "search",
        label: uO("general:search"),
        icon: "magnifying-glass",
        railRank: 6,
        run: () => {
          kO.e.set({
            searchOpen: !0
          })
        }
      }, {
        id: "alerts",
        label: "Alerts",
        icon: "bell",
        badge: EO > 0 ? {
          text: `${EO} new`
        } : void 0,
        railRank: null
      }, {
        id: "settings",
        label: "Settings",
        icon: "gear",
        railRank: null,
        run: () => {
          aO.i.openPage(TO.s.SETTINGS)
        }
      }, null !== wO && wO.gifting ? {
        id: "gifting",
        label: "Gifting",
        icon: "gift",
        railRank: null,
        run: () => {
          (0, ED.c)("homeStripGifting", "gifting")
        }
      } : null, HO && (0, CD.i)(pO) ? {
        id: "picks",
        label: "Change picks",
        icon: "gamepad",
        railRank: null,
        run: CD.j
      } : null, gD.featureFlags.canUseYoutubeHomepage && HO ? {
        id: "videos",
        label: "Videos",
        icon: "video",
        railRank: null,
        run: SO
      } : null, {
        id: "socials",
        label: "Follow us",
        icon: "comment-dots",
        railRank: null,
        run: () => {
          eD(uO("homePage:socialsPopupTitle"), uO("homePage:socialsPopupSubtitle"), TO.wc)
        }
      }, yD ? {
        id: "apps",
        label: "Get the app",
        icon: "download",
        railRank: null,
        run: () => {
          eD(uO("homePage:appsPopupTitle"), uO("homePage:appsPopupSubtitle"), TO.O)
        }
      } : null, CO ? {
        id: "install",
        label: uO("general:install"),
        icon: "download",
        railRank: null,
        run: () => {
          (0, ZD.b)()
        }
      } : null].filter((OO => null !== OO))
    }

    function YD(OO, DO) {
      return `${OO<600&&DO>=OO?"bar":"rail"} ${DO>500&&OO>=600?"tablet":"phone"} ${OO>DO?"sideways":"upright"} ${DO}`
    }

    function WD() {
      const [OO, DO, MO, TO] = (0, PO.r)(YD).split(" ");
      return {
        bar: "bar" === OO,
        tablet: "tablet" === DO,
        sideways: "sideways" === MO,
        height: Number(TO)
      }
    }

    function fD() {
      const [OO, DO] = (0, IO.useState)({
        left: 0,
        right: 0,
        bottom: 0
      });
      return [OO, (0, IO.useMemo)((() => {
        const OO = OO => {
          let MO = null;
          return TO => {
            var SO;
            null === (SO = MO) || void 0 === SO || SO.disconnect(), MO = null, null !== TO && (MO = new ResizeObserver((() => {
              const MO = "bottom" === OO ? TO.offsetHeight : TO.offsetWidth;
              DO((DO => DO[OO] === MO ? DO : {
                ...DO,
                [OO]: MO
              }))
            })), MO.observe(TO, {
              box: "border-box"
            }))
          }
        };
        return {
          left: OO("left"),
          right: OO("right"),
          bottom: OO("bottom")
        }
      }), [])]
    }

    function ND() {
      var OO, DO;
      const MO = null !== (OO = null === (DO = screen.orientation) || void 0 === DO ? void 0 : DO.angle) && void 0 !== OO ? OO : "number" === typeof window.orientation ? window.orientation : 0;
      return 90 === MO ? "left" : 270 === MO || -90 === MO ? "right" : null
    }

    function lD() {
      const [OO, DO] = (0, IO.useState)(ND);
      return (0, IO.useEffect)((() => (0, PO.u)((() => {
        DO(ND())
      }))), []), OO
    }

    function dD(OO, DO) {
      return OO.left !== OO.right ? OO.right > OO.left ? "right" : "left" : OO.left > 0 && null !== DO ? DO : "left"
    }
    var qD = MO(1844),
      hD = MO(1570);

    function rD(OO) {
      let {
        badge: DO
      } = OO;
      return (0, AO.jsxs)("span", {
        className: HO()("H1ActionBadge", {
          H1ActionBadgeOnline: !0 === DO.online
        }),
        children: [void 0 !== DO.icon && (0, AO.jsx)(qD.b, {
          className: "H1ActionBadgeIcon",
          name: DO.icon
        }), DO.text]
      })
    }

    function cD(OO) {
      var DO;
      let {
        action: MO,
        look: TO,
        expanded: SO,
        selected: IO = !1
      } = OO;
      const uO = [];
      void 0 !== MO.badge && uO.push(MO.badge), void 0 !== MO.secondBadge && uO.push(MO.secondBadge);
      const kO = uO.length > 1,
        aO = HO()({
          nav: "H1NavItem",
          tile: "H1Tile",
          head: "H1HeadLink"
        } [TO], `H1Action-${MO.id}`, {
          H1NavItemCurrent: IO,
          H1ActionStacked: kO
        }),
        QO = (0, AO.jsxs)(AO.Fragment, {
          children: [!kO && (0, AO.jsx)("span", {
            className: "H1ActionGlyph",
            children: null !== (DO = MO.glyph) && void 0 !== DO ? DO : (0, AO.jsx)(qD.b, {
              name: MO.icon
            })
          }), kO && (0, AO.jsx)("span", {
            className: "H1ActionBadges",
            children: uO.map((OO => (0, AO.jsx)(rD, {
              badge: OO
            }, OO.text)))
          }), (0, AO.jsx)("span", {
            className: "H1ActionLabel",
            children: MO.label
          }), 1 === uO.length && (0, AO.jsx)(rD, {
            badge: uO[0]
          })]
        });
      return void 0 !== MO.to ? (0, AO.jsx)(ID.LinkPreserveSearch, {
        to: MO.to,
        className: aO,
        "aria-current": !0 === MO.current ? "page" : void 0,
        "data-pad-focusable": !0,
        showPress: !0,
        onClick: OO => {
          var DO;
          !0 === MO.current && OO.preventDefault(), null === (DO = MO.run) || void 0 === DO || DO.call(MO)
        },
        children: QO
      }) : (0, AO.jsx)("button", {
        type: "button",
        className: aO,
        "aria-expanded": SO,
        "data-pad-focusable": !0,
        ...hD.e,
        onClick: MO.run,
        children: QO
      })
    }

    function JD(OO) {
      let {
        actions: DO,
        moreBadge: MO,
        open: TO,
        onMore: SO
      } = OO;
      return (0, AO.jsxs)("nav", {
        className: "H1Nav",
        "aria-label": "Home",
        children: [DO.map((OO => {
          const DO = "friends" === OO.id ? "friends" === TO : void 0;
          return (0, AO.jsx)(cD, {
            action: OO,
            look: "nav",
            expanded: DO,
            selected: null === TO ? !0 === OO.current : !0 === DO
          }, OO.id)
        })), (0, AO.jsx)(cD, {
          action: {
            id: "more",
            label: "More",
            icon: "ellipsis",
            badge: MO,
            railRank: null,
            run: SO
          },
          look: "nav",
          expanded: "more" === TO,
          selected: "more" === TO
        })]
      })
    }
    var BD = MO(1579),
      mD = MO(4423),
      FD = MO(2849),
      tD = MO(5275),
      oD = MO(4586),
      vD = MO(4599),
      VD = MO(4129),
      bD = MO(2685),
      GD = MO(1940);

    function nD(OO) {
      let {
        action: DO
      } = OO;
      return (0, AO.jsxs)("div", {
        className: "H1Tile H1TileAlerts",
        children: [(0, AO.jsx)(FD.c, {
          placement: "socialBar"
        }), (0, AO.jsx)("span", {
          className: "H1ActionLabel",
          children: DO.label
        }), void 0 !== DO.badge && (0, AO.jsx)(rD, {
          badge: DO.badge
        })]
      })
    }

    function OM(OO) {
      let {
        actions: DO,
        close: MO,
        label: TO = "More"
      } = OO;
      const SO = (0, IO.useRef)(null);
      (0, BD.r)("overlay", SO, MO);
      const HO = (0, oD.l)(),
        uO = (0, bD.usePurchasesAllowed)();
      return (0, AO.jsxs)("div", {
        ref: SO,
        className: "H1Sheet H1MoreSheet",
        role: "dialog",
        "aria-label": TO,
        children: [(0, AO.jsxs)("div", {
          className: "H1SheetHead",
          children: [(0, AO.jsx)(mD.d, {}), (0, AO.jsxs)(GD.R, {
            className: "H1SheetClose",
            onClick: MO,
            children: [(0, AO.jsx)(qD.b, {
              name: "xmark"
            }), (0, AO.jsx)("span", {
              children: "Close"
            })]
          })]
        }), (0, AO.jsxs)("div", {
          className: "H1SheetBody",
          children: [(0, AO.jsxs)("div", {
            className: "H1MoreProfile",
            children: [(0, AO.jsx)(tD.b, {}), uO && null !== HO && (0, AO.jsx)(vD.c, {
              kind: HO,
              labelKeys: (0, VD.t)(Date.now()).socialBarKeys,
              className: "H1MoreRank",
              source: "socialBar"
            })]
          }), (0, AO.jsx)("div", {
            className: "H1Tiles",
            children: DO.map((OO => "alerts" === OO.id ? (0, AO.jsx)(nD, {
              action: OO
            }, OO.id) : (0, AO.jsx)(cD, {
              action: OO,
              look: "tile"
            }, OO.id)))
          }), (0, AO.jsxs)("footer", {
            className: "H1SheetFooter",
            children: [(0, AO.jsx)(ID.LinkPreserveSearch, {
              to: "/terms-of-service",
              onClick: MO,
              children: "Terms of Service"
            }), (0, AO.jsx)(ID.LinkPreserveSearch, {
              to: "/privacy-policy",
              onClick: MO,
              children: "Privacy Policy"
            })]
          })]
        })]
      })
    }
    var DM = MO(1951),
      MM = MO(5403),
      TM = MO(5454),
      SM = MO(5284),
      HM = MO(5299),
      IM = MO(5457),
      uM = MO(5448),
      kM = MO(5430);

    function aM() {
      aO.i.openPage(TO.s.SOCIAL)
    }

    function QM(OO) {
      let {
        close: DO,
        children: MO
      } = OO;
      const TO = (0, IO.useRef)(null);
      (0, BD.r)("overlay", TO, DO);
      const {
        followsLeader: SO
      } = (0, xD.m)(), {
        loading: HO,
        friends: uO,
        requests: kO,
        sameNetwork: aO
      } = (0, qO.l)(), {
        leftGame: QO,
        coPlayers: LO
      } = (0, IM.k)(!0), gO = (0, TM.d)(uO, aO);
      return (0, AO.jsxs)("div", {
        ref: TO,
        className: "H1Sheet H1FriendsDrawer",
        role: "dialog",
        "aria-label": "Friends",
        children: [(0, AO.jsxs)("div", {
          className: "H1SheetHead",
          children: [(0, AO.jsx)(SM.e, {
            surface: "sidebar",
            wide: !0
          }), (0, AO.jsxs)(GD.R, {
            className: "H1SheetClose",
            onClick: DO,
            children: [(0, AO.jsx)(qD.b, {
              name: "xmark"
            }), (0, AO.jsx)("span", {
              children: "Close"
            })]
          })]
        }), (0, AO.jsxs)("div", {
          className: "H1FriendsMain",
          children: [MO, (0, AO.jsxs)("div", {
            className: "H1FriendsTop",
            children: [(0, AO.jsx)(YO.d, {}), kO.length > 0 && (0, AO.jsxs)(GD.X, {
              className: "H1FriendsRequests",
              showPress: !0,
              onClick: aM,
              analyticsClick: {
                id: "social.open_menu",
                value: "friends_header"
              },
              children: [(0, AO.jsx)(qD.b, {
                name: "user-plus"
              }), " ", 1 === kO.length ? "1 friend request" : `${kO.length} friend requests`]
            })]
          }), (0, AO.jsxs)("div", {
            className: "H1FriendsList",
            children: [null !== QO && LO.length > 0 && (0, AO.jsx)(IM.f, {
              leftGame: QO,
              coPlayers: LO,
              inSidebar: !0
            }), HO && (0, AO.jsx)(DM.c, {}), !HO && aO.length > 0 && (0, AO.jsxs)("section", {
              className: "H1FriendsSection",
              children: [(0, AO.jsxs)("h3", {
                className: "H1FriendsSectionTitle",
                children: [(0, AO.jsx)(qD.b, {
                  name: "wifi"
                }), " On your network"]
              }), (0, AO.jsx)(uM.e, {
                players: aO,
                friends: uO,
                followsLeader: SO
              })]
            }), !HO && gO.length > 0 && (0, AO.jsxs)("section", {
              className: "H1FriendsSection",
              children: [(0, AO.jsxs)("h3", {
                className: "H1FriendsSectionTitle",
                children: ["All friends (", uO.length, ")"]
              }), (0, AO.jsx)(kM.b, {
                lazyLoadedClassName: "PlayerRows",
                observerUpdateDeps: [uO, aO],
                observerRoot: "H1FriendsMain",
                children: gO.map(((OO, DO) => (0, AO.jsx)(HM.i, {
                  playerSocialPreview: OO,
                  isFriend: !0,
                  hideFriendBadge: !0,
                  onFriendRemoved: OO => {
                    qO.b.removeFriendFromState(OO)
                  },
                  zIndex: gO.length - DO,
                  children: (0, AO.jsx)(HM.e, {
                    friend: OO,
                    followsLeader: SO,
                    analyticsSurface: "social_bar"
                  })
                }, `${OO.name}_${OO.isError}`)))
              })]
            })]
          }), (0, AO.jsxs)("div", {
            className: "H1FriendsFoot",
            children: [(0, AO.jsxs)(GD.X, {
              className: "H1FriendsFootButton",
              showPress: !0,
              onClick: aM,
              analyticsClick: {
                id: "social.open_menu",
                value: "no_friends_add"
              },
              children: [(0, AO.jsx)(qD.b, {
                name: "user-plus"
              }), " Add friend"]
            }), (0, AO.jsx)(MM.e, {
              surface: "home_no_friends"
            })]
          })]
        })]
      })
    }
    var LM = MO(3020),
      gM = MO(4175),
      zM = MO(6616);

    function EM(OO) {
      let {
        invite: DO
      } = OO;
      const {
        t: MO
      } = (0, KD.E)();
      return (0, AO.jsxs)("li", {
        className: "H1Invite",
        children: [(0, AO.jsx)("span", {
          className: "H1InviteFace",
          children: (0, AO.jsx)(gM.c, {
            invite: DO
          })
        }), (0, AO.jsx)("span", {
          className: "H1InviteText",
          children: (0, AO.jsx)(gM.d, {
            invite: DO
          })
        }), "playRequest" === DO.destination.kind && (0, AO.jsx)("span", {
          className: "H1InviteAnswers",
          children: (0, AO.jsx)(zM.i, {
            invite: DO,
            showKeys: !1,
            surface: "toast"
          })
        }), "playRequest" !== DO.destination.kind && (0, AO.jsx)(GD.m, {
          className: "H1InviteJoin",
          analyticsClick: (0, LM.f)(DO, !0, "social_menu"),
          onClick: () => {
            (0, LM.d)(DO)
          },
          children: MO("general:join")
        })]
      })
    }

    function PM() {
      const {
        invites: OO
      } = (0, qO.l)();
      return 0 === OO.length ? null : (0, AO.jsx)("ul", {
        className: "H1Invites",
        "aria-label": "Invites",
        children: OO.map((OO => (0, AO.jsx)(EM, {
          invite: OO
        }, OO.id)))
      })
    }

    function xM(OO) {
      const {
        t: DO
      } = (0, KD.E)(), {
        friends: MO,
        requests: TO,
        invites: SO
      } = (0, qO.l)(), {
        leftGame: HO,
        coPlayers: IO
      } = (0, IM.k)(!0);
      if (SO.length > 0) return {
        text: OO ? String(SO.length) : 1 === SO.length ? DO("socialBar:inviteCountShortOne") : DO("socialBar:inviteCountShort", {
          count: SO.length
        })
      };
      if (null !== HO && IO.length > 0) return {
        text: "Add players"
      };
      if (TO.length > 0) {
        const MO = 1 === TO.length ? DO("socialBar:friendRequestCountShortOne") : DO("socialBar:friendRequestCountShort", {
          count: TO.length
        });
        return {
          text: OO ? String(TO.length) : MO
        }
      }
      const uO = (0, qO.f)(MO).length;
      return uO > 0 ? {
        text: DO("socialBar:onlineFriendCountShort", {
          count: uO
        }),
        online: !0
      } : void 0
    }
    var XM = MO(107),
      pM = MO(1318),
      wM = MO(111),
      CM = MO(3073),
      ZM = MO(7158),
      KM = MO(2034),
      UM = MO(27),
      sM = MO(3064),
      AM = MO(7233),
      RM = MO(13100),
      jM = MO(6965),
      eM = MO(2146),
      yM = MO(1116);

    function iM(OO, DO) {
      var MO;
      const TO = wM.c[DO];
      return OO(null !== (MO = TO.variationTitle) && void 0 !== MO ? MO : TO.title)
    }

    function YM(OO) {
      var DO;
      let {
        flip: MO,
        close: TO
      } = OO;
      const {
        t: SO
      } = (0, KD.E)(), uO = (0, ID.useNavigatePreserveSearch)(), {
        game: kO,
        flippedAt: aO
      } = MO, QO = null !== (DO = (0, RM.p)(kO)) && void 0 !== DO ? DO : [], [LO, gO] = (0, IO.useState)((() => (0, RM.x)(kO))), zO = (0, sM.m)({
        kind: "play",
        gameNameWithVariation: LO,
        lobbyName: null
      }), EO = (0, IO.useRef)(null), [PO, xO] = (0, IO.useState)(!1);
      return (0, IO.useEffect)((() => {
        const OO = window.setTimeout((() => {
          xO(!0)
        }), 250 - (performance.now() - aO));
        return () => {
          window.clearTimeout(OO)
        }
      }), [aO]), (0, IO.useEffect)((() => {
        const OO = () => {
          EO.current.scrollIntoView({
            block: "nearest",
            behavior: "smooth"
          })
        };
        return OO(), (0, yM.g)("(orientation: portrait)", OO)
      }), []), (0, BD.r)("overlay", EO, TO), (0, IO.useEffect)((() => (0, eM.r)(TO)), [TO]), (0, AO.jsx)("div", {
        ref: EO,
        className: HO()("H10Face", {
          H10FaceModes: QO.length > 1,
          H10FaceArming: !PO
        }),
        role: "group",
        "aria-label": iM(SO, kO),
        children: (0, AO.jsxs)("div", {
          className: "H10FaceBody",
          children: [(0, AO.jsx)("span", {
            className: "H10FaceTitle",
            children: iM(SO, kO)
          }), (0, AO.jsx)(GD.m, {
            className: "H10FacePlay",
            padDefaultFocus: !0,
            disabled: zO.requested,
            analyticsClick: (0, jM.e)("tile_flip", LO),
            onClick: function() {
              PO && !(0, sM.j)(LO, null, "game_page", !1) && ((0, AM.d)(), uO((0, XM.b)(LO)))
            },
            children: (0, AO.jsxs)("span", {
              className: "H10FacePlayInner",
              children: [!zO.asksLeader && !zO.requested && (0, AO.jsx)(qD.b, {
                name: "play"
              }), (0, sM.d)(SO, zO, "general:play")]
            })
          }), (0, AO.jsxs)("div", {
            className: "H10FaceRow",
            children: [QO.length > 1 && (0, AO.jsxs)("label", {
              className: "H10FaceMode",
              children: [(0, AO.jsx)("span", {
                className: "VisuallyHidden",
                children: "Mode"
              }), (0, AO.jsx)("select", {
                value: LO,
                "data-pad-focusable": !0,
                onChange: OO => {
                  const DO = OO.target.value;
                  gO(DO), UM.g.setItem((0, CM.o)(DO), DO)
                },
                children: QO.map((OO => (0, AO.jsx)("option", {
                  value: OO,
                  children: iM(SO, OO)
                }, OO)))
              }), (0, AO.jsx)(qD.b, {
                name: "caret-down"
              })]
            }), (0, AO.jsxs)(ID.LinkPreserveSearch, {
              to: (0, KM.A)(LO),
              className: "H10FaceInfo",
              "data-pad-focusable": !0,
              showPress: !0,
              children: [(0, AO.jsx)(qD.b, {
                name: "circle-info"
              }), "Info"]
            })]
          })]
        })
      })
    }

    function WM(OO) {
      var DO, MO;
      const TO = null === (DO = /^\/game\/([^/]+)$/.exec(OO.pathname)) || void 0 === DO ? void 0 : DO[1];
      if (void 0 === TO) return null;
      const SO = (0, XM.f)(decodeURIComponent(TO));
      return void 0 === wM.c[SO] || pM.c.includes(SO) || "classic_worlds" === SO || "releaseCountdown" === (null === (MO = (0, CM.k)(SO)) || void 0 === MO ? void 0 : MO.type) || (0, ZM.f)(SO) ? null : SO
    }

    function fM(OO, DO) {
      return [...OO.querySelectorAll("a.AvailableGameInner")].filter((OO => WM(OO) === DO)).map((OO => OO.closest(".GameCardContainer")))
    }

    function NM(OO) {
      var DO, MO;
      let {
        page: TO,
        scrollRef: SO,
        showing: kO,
        menuCoversPage: aO,
        isHomeRoot: QO,
        isGamePage: LO,
        look: gO
      } = OO;
      (0, kD.d)(kO);
      const zO = WD(),
        [EO, PO] = fD(),
        xO = lD(),
        [XO, pO] = (0, IO.useState)(null),
        {
          pathname: wO
        } = (0, uO.s)(),
        CO = (0, IO.useRef)(null),
        [ZO, KO] = (0, IO.useState)(null),
        UO = QO && kO,
        sO = function(OO, DO) {
          const [MO, TO] = (0, IO.useState)(null), SO = (0, IO.useCallback)((() => {
            TO(null)
          }), []);
          return (0, IO.useLayoutEffect)((() => {
            TO((DO => {
              if (null === DO || DO.tile.isConnected || null === OO) return DO;
              if (DO.page === OO || !DO.page.contains(DO.tile)) return null;
              const MO = fM(OO, DO.game).at(DO.copy);
              return void 0 === MO ? null : {
                ...DO,
                tile: MO,
                page: OO
              }
            }))
          }), [OO]), (0, IO.useEffect)((() => {
            if (!DO || null === OO) return void TO(null);
            const MO = DO => {
              if (0 !== DO.button || DO.metaKey || DO.ctrlKey || DO.shiftKey || DO.altKey || !(DO.target instanceof Element)) return;
              const MO = DO.target.closest("a.AvailableGameInner"),
                SO = null === MO || void 0 === MO ? void 0 : MO.closest(".GameCardContainer"),
                HO = MO ? WM(MO) : null;
              SO && null !== HO && (DO.preventDefault(), TO({
                game: HO,
                tile: SO,
                copy: fM(OO, HO).indexOf(SO),
                page: OO,
                flippedAt: performance.now()
              }))
            };
            return OO.addEventListener("click", MO, !0), () => {
              OO.removeEventListener("click", MO, !0)
            }
          }), [OO, DO]), (0, IO.useEffect)((() => {
            if (null === MO) return;
            const DO = OO => {
                OO.target instanceof Node && MO.tile.contains(OO.target) || SO()
              },
              TO = DO => {
                DO.target instanceof Element && DO.target !== OO && DO.target.contains(MO.tile) && SO()
              };
            return document.addEventListener("click", DO, !0), document.addEventListener("scroll", TO, !0), () => {
              document.removeEventListener("click", DO, !0), document.removeEventListener("scroll", TO, !0)
            }
          }), [MO, SO, OO]), null !== MO && MO.tile.isConnected ? (0, yO.createPortal)((0, AO.jsx)(YM, {
            flip: MO,
            close: SO
          }, MO.flippedAt), MO.tile) : null
        }(ZO, !1 !== (null === gO || void 0 === gO ? void 0 : gO.tileFlips) && UO && !aO && null === XO),
        RO = UO && !zO.bar && !zO.tablet && !1 !== (null === gO || void 0 === gO ? void 0 : gO.documentScrolls);
      (0, IO.useLayoutEffect)((() => {
        const OO = document.documentElement.classList;
        return OO.toggle("H10DocumentScrolls", RO), () => {
          OO.remove("H10DocumentScrolls")
        }
      }), [RO]), (0, IO.useEffect)((() => {
        pO(null), window.scrollTo(0, 0)
      }), [wO]), (0, IO.useEffect)((() => {
        !aO && kO || pO(null)
      }), [aO, kO]);
      const jO = dD(EO, xO);
      var iO;
      ! function(OO, DO) {
        let {
          railOn: MO,
          wideRail: TO,
          panelOpen: SO,
          shown: HO
        } = DO;
        (0, IO.useEffect)((() => {
          const OO = document.documentElement.classList;
          return OO.toggle("H1HomeShown", HO), OO.toggle("H1RailOnLeft", "left" === MO), OO.toggle("H1RailOnRight", "right" === MO), OO.toggle("H1RailWide", TO), OO.toggle("H1PanelOpen", SO), () => {
            OO.remove("H1HomeShown", "H1RailOnLeft", "H1RailOnRight", "H1RailWide", "H1PanelOpen")
          }
        }), [MO, TO, SO, HO]), (0, IO.useEffect)((() => {
          const DO = OO.current,
            MO = document.documentElement,
            TO = () => {
              MO.style.setProperty("--h1-under-games", `${Math.max(0,window.innerHeight-DO.getBoundingClientRect().bottom)}px`)
            },
            SO = new ResizeObserver(TO);
          return SO.observe(DO), window.addEventListener("resize", TO), () => {
            SO.disconnect(), window.removeEventListener("resize", TO), MO.style.removeProperty("--h1-under-games")
          }
        }), [OO])
      }(CO, {
        railOn: zO.bar ? null : jO,
        wideRail: zO.tablet && !zO.bar,
        panelOpen: null !== XO,
        shown: kO && !aO
      }), iO = null !== XO, (0, IO.useLayoutEffect)((() => {
        if (iO) return QD++, document.documentElement.classList.add("HomeDesignModalOpen"), () => {
          QD--, 0 === QD && document.documentElement.classList.remove("HomeDesignModalOpen")
        }
      }), [iO]);
      const YO = (0, IO.useCallback)((() => {
          pO(null)
        }), []),
        WO = OO => {
          pO((DO => DO === OO ? null : OO))
        },
        fO = xM(!0 === (null === gO || void 0 === gO ? void 0 : gO.friendsBadgeCounts)),
        NO = iD({
          isHomeRoot: QO,
          tablet: zO.tablet && !zO.bar,
          openFriends: () => {
            WO("friends")
          },
          goHome: () => {
            if (QO) {
              const OO = RO ? window : ZO;
              null === OO || void 0 === OO || OO.scrollTo({
                top: 0,
                behavior: "smooth"
              })
            }
          },
          scrollToVideos: () => {
            var OO;
            null === ZO || void 0 === ZO || null === (OO = ZO.querySelector(".YoutubeSubsectionHeader")) || void 0 === OO || OO.scrollIntoView({
              behavior: "smooth",
              block: "start"
            })
          }
        }),
        lO = () => {
          WO("more")
        },
        dO = (null !== (DO = null === gO || void 0 === gO ? void 0 : gO.mapActions(NO, lO)) && void 0 !== DO ? DO : NO).map((OO => {
          if ("friends" === OO.id) return {
            ...OO,
            badge: fO,
            secondBadge: void 0
          };
          const {
            run: DO
          } = OO;
          return void 0 === DO || "more" === OO.id ? OO : {
            ...OO,
            run: () => {
              YO(), DO()
            }
          }
        })),
        qO = null !== (MO = null === gO || void 0 === gO ? void 0 : gO.inSheet) && void 0 !== MO ? MO : [],
        {
          rail: hO,
          more: rO
        } = void 0 === gO ? function(OO, DO) {
          const MO = OO.filter((OO => null !== OO.railRank)).sort(((OO, DO) => OO.railRank - DO.railRank)).slice(0, Math.max(0, DO - 1));
          return {
            rail: OO.filter((OO => MO.includes(OO))),
            more: OO.filter((OO => !MO.includes(OO)))
          }
        }(dO, function(OO, DO) {
          return OO.bar ? 5 : OO.tablet ? Math.min(7, Math.floor((OO.height - Math.max(48, DO) - 8 + 9) / 75)) : Math.min(7, Math.floor((OO.height - DO - 4 + 9) / 53))
        }(zO, EO.bottom)) : {
          rail: dO.filter((OO => !qO.includes(OO.id))),
          more: qO.flatMap((OO => dO.filter((DO => DO.id === OO))))
        },
        cO = rO.some((OO => void 0 !== OO.badge)),
        JO = (0, IO.useCallback)((OO => {
          KO(OO), SO.current = null !== OO && void 0 !== OO ? OO : void 0
        }), [SO]);
      return (0, AO.jsxs)(AO.Fragment, {
        children: [(0, AO.jsx)("div", {
          className: "HomePageBackgroundContainer"
        }), (0, AO.jsx)("div", {
          className: "H1InsetProbe H1InsetProbeLeft",
          ref: PO.left
        }), (0, AO.jsx)("div", {
          className: "H1InsetProbe H1InsetProbeRight",
          ref: PO.right
        }), (0, AO.jsx)("div", {
          className: "H1InsetProbe H1InsetProbeBottom",
          ref: PO.bottom
        }), (0, AO.jsxs)("div", {
          className: HO()("HomePageInner H1Shell H10Shell", "H1Rail" + ("left" === jO ? "Left" : "Right"), {
            H1ShellBar: zO.bar,
            H1ShellTablet: zO.tablet,
            H10DocScroll: RO,
            HomePageInnerUnderMenu: aO
          }),
          children: [void 0 === gO && (0, AO.jsx)(JD, {
            actions: hO,
            moreBadge: cO ? {
              text: "New"
            } : void 0,
            open: XO,
            onMore: lO
          }), void 0 !== gO && (0, AO.jsx)(gO.Nav, {
            actions: hO,
            open: XO
          }), (0, AO.jsxs)("div", {
            className: "H1Column",
            children: [(0, AO.jsxs)("div", {
              ref: CO,
              className: "H10Layer",
              children: [null !== XO && (0, AO.jsx)("button", {
                type: "button",
                className: "H1Scrim",
                "aria-label": "Close",
                onClick: YO
              }), "friends" === XO && (0, AO.jsx)(QM, {
                close: YO,
                children: (0, AO.jsx)(PM, {})
              }), "more" === XO && (0, AO.jsx)(OM, {
                actions: rO,
                close: YO,
                label: null === gO || void 0 === gO ? void 0 : gO.sheetLabel
              })]
            }), (0, AO.jsx)("div", {
              ref: JO,
              className: RO ? "H10Page" : "HomePageInnerRight H1Scroll",
              children: (0, AO.jsxs)("div", {
                className: "HomePageInnerRightBody",
                children: [(0, AO.jsx)("main", {
                  "data-pad-initial-area": !0,
                  children: TO
                }), !LO && (0, AO.jsxs)("footer", {
                  className: "HomePageFooter",
                  ...aD.c,
                  children: [(0, AO.jsx)(ID.LinkPreserveSearch, {
                    to: "/terms-of-service",
                    children: "Terms of Service"
                  }), (0, AO.jsx)(ID.LinkPreserveSearch, {
                    to: "/privacy-policy",
                    children: "Privacy Policy"
                  }), (0, AO.jsx)(uD.d, {}), void 0 !== (null === gO || void 0 === gO ? void 0 : gO.FooterLinks) && (0, AO.jsx)(gO.FooterLinks, {})]
                })]
              })
            }, RO ? "document" : "box")]
          })]
        }), sO, (0, AO.jsx)(eO, {})]
      })
    }
    var lM = MO(685),
      dM = MO(1192),
      qM = MO(1989),
      hM = MO(6472),
      rM = MO(6479),
      cM = MO(7027),
      JM = MO(6567),
      BM = MO(4474),
      mM = MO(6722);

    function FM() {
      var OO;
      const {
        t: DO
      } = (0, KD.E)(), {
        state: MO,
        stripAsks: TO,
        readyToReport: SO
      } = (0, CD.z)(), uO = (0, BM.h)(), {
        partySheetShown: aO
      } = (0, kO.n)(["partySheetShown"]), [QO, LO] = (0, IO.useState)(null !== (OO = null === MO || void 0 === MO ? void 0 : MO.picks) && void 0 !== OO ? OO : []);
      return (0, IO.useLayoutEffect)((() => {
        var OO;
        TO && LO(null !== (OO = null === MO || void 0 === MO ? void 0 : MO.picks) && void 0 !== OO ? OO : [])
      }), [TO]), (0, IO.useEffect)((() => {
        TO && SO && !uO && !aO && (0, CD.l)()
      }), [TO, SO, uO, aO]), !TO || aO ? null : (0, AO.jsxs)("div", {
        className: "H1Chips",
        role: "group",
        "aria-label": DO("homePage:interestsTitle"),
        children: [(0, AO.jsxs)("div", {
          className: "H1ChipsScroll",
          children: [(0, AO.jsx)("span", {
            className: "H1ChipsQuestion",
            children: DO("homePage:interestsTitle")
          }), mM.i.map((OO => {
            const MO = QO.includes(OO.id);
            return (0, AO.jsxs)("button", {
              type: "button",
              className: HO()("H1Chip", {
                H1ChipPicked: MO
              }),
              "aria-pressed": MO,
              "data-pad-focusable": !0,
              onClick: () => {
                LO((DO => MO ? DO.filter((DO => DO !== OO.id)) : [...DO, OO.id]))
              },
              children: [MO && (0, AO.jsx)(qD.b, {
                name: "check"
              }), DO(`homePage:interest_${OO.id}`)]
            }, OO.id)
          }))]
        }), (0, AO.jsx)(GD.X, {
          className: "H1ChipAction",
          onClick: () => {
            (0, CD.q)("strip")
          },
          children: DO("homePage:interestsSkip")
        }), QO.length > 0 && (0, AO.jsx)(GD.m, {
          className: "H1ChipAction",
          onClick: () => {
            (0, CD.m)(QO)
          },
          children: DO("homePage:interestsDone")
        })]
      })
    }

    function tM(OO) {
      let {
        games: DO
      } = OO;
      return (0, AO.jsx)(AO.Fragment, {
        children: DO.map(((OO, DO) => (0, AO.jsxs)("div", {
          className: "H10Continue",
          children: [(0, AO.jsx)(hM.h, {
            source: {
              type: "game",
              gameNameWithVariation: OO
            },
            imageFetchPriority: "high",
            hideCcu: !0,
            entrySource: "homePageRecentlyPlayed",
            analyticsClick: (0, jM.c)("continue", DO, OO)
          }), (0, AO.jsx)("span", {
            className: "H10ContinueChip",
            children: "Continue"
          })]
        }, OO)))
      })
    }

    function oM(OO) {
      let {
        tilePages: DO,
        pickedForYouTiles: MO,
        asksInline: TO = !0
      } = OO;
      const {
        t: SO
      } = (0, KD.E)(), HO = function() {
        const OO = [];
        for (const TO of (0, cM.f)()) {
          var DO, MO;
          if ("custom" === TO.type && qM.d.isTakenDown(TO.schematicId)) continue;
          const SO = "bloxd" === TO.type ? null !== (DO = null === (MO = wM.c[TO.gameNameWithVariation]) || void 0 === MO ? void 0 : MO.recentlyPlayedAs) && void 0 !== DO ? DO : TO.gameNameWithVariation : (0, lM.A)(TO.schematicId);
          "classic_worlds" === SO || "custom" !== TO.type && void 0 === wM.c[SO] || OO.includes(SO) || OO.push(SO)
        }
        return OO.slice(0, 2)
      }(), uO = (0, JM.e)(), kO = (0, JM.e)(), aO = OO => !HO.includes(OO.key), QO = MO.length > 0;
      return (0, AO.jsxs)(rM.f.Provider, {
        value: (0, dM.u)(),
        children: [TO && (0, AO.jsx)("div", {
          className: "H1RowHead",
          children: (0, AO.jsx)(FM, {})
        }), QO && (0, AO.jsxs)("section", {
          className: "TopCustomGameList H10Section",
          children: [(0, AO.jsx)("h2", {
            className: "H10Heading",
            children: SO("homePage:interestsPickedForYou")
          }), (0, AO.jsxs)("div", {
            ref: uO,
            className: "H10Grid",
            children: [(0, AO.jsx)(tM, {
              games: HO
            }), MO.filter(aO)]
          })]
        }), (0, AO.jsxs)("section", {
          className: "TopCustomGameList H10Section",
          children: [(0, AO.jsx)("h2", {
            className: "H10Heading H10TopHeading",
            ...(0, aD.e)(aD.b),
            children: "Top Games"
          }), (0, AO.jsxs)("div", {
            ref: kO,
            className: "H10Grid",
            children: [!QO && (0, AO.jsx)(tM, {
              games: HO
            }), DO.map(((OO, DO) => OO.map(((OO, MO) => {
              const TO = OO.thumbnails.map((OO => 0 === DO ? OO : (0, IO.cloneElement)(OO, {
                loadWhenNear: "card"
              })));
              return (0, AO.jsxs)(IO.Fragment, {
                children: [OO.leading, QO ? TO : TO.filter(aO)]
              }, `${DO}-${MO}`)
            }))))]
          })]
        })]
      })
    }

    function vM() {
      return null
    }
    var VM = MO(38511);
    const bM = "h4InterestPopupAsked";

    function GM() {
      UM.g.setItem(bM, !0), (0, CD.j)(), (0, VM.showInterestPopup)()
    }
    var nM = MO(4189),
      OT = MO(1410),
      DT = MO(4389),
      MT = MO(7035);

    function TT(OO) {
      let {
        action: DO
      } = OO;
      return (0, AO.jsxs)("div", {
        className: "H1NavItem H1Action-alerts H12NavAlerts",
        children: [(0, AO.jsx)(FD.c, {
          placement: "socialBar"
        }), (0, AO.jsx)("span", {
          className: "H1ActionLabel",
          children: DO.label
        }), void 0 !== DO.badge && (0, AO.jsx)(rD, {
          badge: DO.badge
        })]
      })
    }

    function ST(OO) {
      var DO;
      let {
        actions: MO,
        open: TO,
        revealSelected: SO = !1
      } = OO;
      const uO = (0, IO.useRef)(null),
        kO = (0, IO.useRef)(null),
        aO = (0, IO.useRef)(null),
        {
          bar: QO,
          tablet: LO
        } = WD(),
        gO = LO && !QO,
        zO = MO.find((OO => "home" === OO.id)),
        EO = MO.filter((OO => OO !== zO)),
        PO = (0, MT.e)(kO, QO ? "x" : "y", EO.map((OO => OO.id)).join());
      (0, IO.useLayoutEffect)((() => {
        const OO = uO.current;
        if (null === OO) return;
        const DO = document.documentElement.style,
          MO = new ResizeObserver((() => {
            DO.setProperty("--h12-nav-width", `${OO.offsetWidth}px`), DO.setProperty("--h12-nav-height", `${OO.offsetHeight}px`)
          }));
        return MO.observe(OO, {
          box: "border-box"
        }), () => {
          MO.disconnect(), DO.removeProperty("--h12-nav-width"), DO.removeProperty("--h12-nav-height")
        }
      }), []);
      const xO = (0, IO.useRef)(QO);
      (0, IO.useLayoutEffect)((() => {
        xO.current !== QO && (xO.current = QO, kO.current.scrollTo({
          left: 0,
          top: 0,
          behavior: "instant"
        }))
      }), [QO]), (0, IO.useLayoutEffect)((() => {
        const OO = kO.current;
        let DO = 0;
        const MO = () => {
          const MO = Math.min(Math.round(QO ? OO.scrollLeft : OO.scrollTop), 40);
          MO !== DO && (DO = MO, OO.style.setProperty("--h12-nav-scrolled", `${MO}px`))
        };
        return OO.addEventListener("scroll", MO, {
          passive: !0
        }), () => {
          OO.removeEventListener("scroll", MO), OO.style.removeProperty("--h12-nav-scrolled")
        }
      }), [QO]);
      const XO = null === TO ? null === (DO = MO.find((OO => !0 === OO.current))) || void 0 === DO ? void 0 : DO.id : TO;
      (0, IO.useLayoutEffect)((() => {
        const OO = kO.current;
        if (!SO || void 0 === XO || XO === (null === zO || void 0 === zO ? void 0 : zO.id) || null === OO) return;
        const DO = OO.querySelector(`.H1Action-${XO}`);
        if (null === DO) return void console.warn(`H12Nav: no item for the selected ${XO}`);
        const MO = OO.getBoundingClientRect(),
          TO = DO.getBoundingClientRect();
        OO.scrollTo({
          left: QO ? OO.scrollLeft + TO.left - MO.left - (MO.width - TO.width) / 2 : 0,
          top: QO ? 0 : OO.scrollTop + TO.top - MO.top - (MO.height - TO.height) / 2,
          behavior: aO.current === QO ? "smooth" : "instant"
        }), aO.current = QO
      }), [SO, XO, QO, null === zO || void 0 === zO ? void 0 : zO.id]), (0, IO.useLayoutEffect)((() => {
        const OO = kO.current;
        if (!gO || null === OO) return;
        const DO = new ResizeObserver((() => {
          const DO = Math.max(1, Math.floor((OO.clientHeight - 6 + 9) / 79));
          OO.style.setProperty("--h12-nav-rows", String(DO))
        }));
        return DO.observe(OO), () => {
          DO.disconnect(), OO.style.removeProperty("--h12-nav-rows")
        }
      }), [gO]);
      const pO = OO => {
        if ("alerts" === OO.id && void 0 === OO.run) return (0, AO.jsx)(TT, {
          action: OO
        }, OO.id);
        const DO = "friends" === OO.id || "more" === OO.id ? TO === OO.id : void 0;
        return (0, AO.jsx)(cD, {
          action: OO,
          look: "nav",
          expanded: DO,
          selected: null === TO ? !0 === OO.current : !0 === DO
        }, OO.id)
      };
      return (0, AO.jsxs)("nav", {
        ref: uO,
        className: HO()("H1Nav H12Nav", {
          H12NavMoreBefore: PO.before,
          H12NavMoreAfter: PO.after
        }),
        "aria-label": "Home",
        children: [void 0 !== zO && pO(zO), (0, AO.jsx)("div", {
          className: "H12NavBody",
          children: (0, AO.jsx)("div", {
            ref: kO,
            className: "H12NavScroll",
            children: EO.map(pO)
          })
        })]
      })
    }
    const HT = {
      Nav: ST,
      documentScrolls: !1,
      sheetLabel: "Profile"
    };

    function IT(OO) {
      let {
        giftingInBar: DO = !1,
        friendsBadgeCounts: MO = !1,
        party: TO = !1,
        order: SO = [],
        inSheet: HO = [],
        ...IO
      } = OO;
      const uO = function() {
          const {
            state: OO
          } = (0, CD.z)();
          return null !== OO && (0, CD.x)(OO)
        }() && IO.isHomeRoot,
        kO = !WD().bar && !DO,
        {
          userContext: aO
        } = (0, OT.d)(),
        QO = (0, AO.jsx)(nM.e, {
          cosmetics: {
            ...aO.getPlayerCosmetics()
          }
        });
      return (0, AO.jsx)(NM, {
        ...IO,
        look: {
          ...HT,
          friendsBadgeCounts: MO,
          inSheet: HO,
          mapActions: (OO, DO) => function(OO, DO) {
            const MO = OO => {
              const MO = DO.indexOf(OO.id);
              return -1 === MO ? DO.length : MO
            };
            return OO.map(((OO, DO) => ({
              action: OO,
              index: DO
            }))).sort(((OO, DO) => MO(OO.action) - MO(DO.action) || OO.index - DO.index)).map((OO => {
              let {
                action: DO
              } = OO;
              return DO
            }))
          }(function(OO, DO, MO) {
            let {
              canChangePicks: TO,
              stripShowsGifting: SO,
              profileGlyph: HO,
              party: IO
            } = MO;
            const uO = OO.flatMap((OO => {
              switch (OO.id) {
                case "pass":
                case "picks":
                  return [];
                case "gifting":
                  return SO ? [] : [OO];
                case "home":
                  return [{
                    ...OO,
                    glyph: (0, AO.jsx)(DM.c, {
                      loading: !1,
                      showFace: !0
                    })
                  }];
                case "shop":
                  return [{
                    ...OO,
                    glyph: (0, AO.jsxs)(AO.Fragment, {
                      children: [(0, AO.jsx)(GD.J, {}), (0, AO.jsx)(qD.b, {
                        name: "store"
                      })]
                    })
                  }];
                case "create":
                  return [{
                    ...OO,
                    icon: "star-christmas"
                  }];
                case "socials":
                  return [{
                    ...OO,
                    icon: "arrow-up-right-from-square"
                  }];
                case "videos":
                  return [{
                    ...OO,
                    glyph: (0, AO.jsx)(DT.d, {})
                  }];
                case "friends":
                  return IO ? [OO, {
                    id: "party",
                    label: "Party",
                    icon: "party-horn",
                    railRank: null,
                    run: iO.d
                  }] : [OO];
                default:
                  return [OO]
              }
            }));
            if (TO) {
              const OO = uO.findIndex((OO => "videos" === OO.id || "socials" === OO.id));
              uO.splice(-1 === OO ? uO.length : OO, 0, {
                id: "picks",
                label: "Change picks",
                icon: "gamepad",
                railRank: null,
                run: GM
              })
            }
            return uO.push({
              id: "more",
              label: "Profile",
              icon: "user",
              glyph: HO,
              railRank: null,
              run: DO
            }), uO
          }(OO, DO, {
            canChangePicks: uO,
            stripShowsGifting: kO,
            profileGlyph: QO,
            party: TO
          }), SO)
        }
      })
    }
    var uT;
    const kT = function(OO) {
        let {
          denseTablets: DO
        } = OO;
        return document.documentElement.classList.add("HomeDesign-H1", "HomeDesign-H10"), document.documentElement.classList.toggle("H10DenseTablets", DO), {
          slots: {
            Home: NM,
            PassStrip: vM,
            InterestStrip: vM,
            RecentlyPlayed: vM,
            LeftGamePrompt: vM,
            GameRows: oM
          }
        }
      }({
        denseTablets: !1
      }),
      {
        PassStrip: aT,
        ...QT
      } = null !== (uT = kT.slots) && void 0 !== uT ? uT : {},
      LT = {
        ...kT,
        slots: {
          ...QT,
          Home: IT,
          InterestStrip: function() {
            const {
              stripAsks: OO
            } = (0, CD.z)(), DO = (0, BM.h)(), {
              partySheetShown: MO
            } = (0, kO.n)(["partySheetShown"]), TO = (0, aO.k)();
            return (0, IO.useEffect)((() => {
              !OO || DO || MO || TO || !0 !== UM.g.getItem(bM) && (UM.g.setItem(bM, !0), (0, VM.showInterestPopup)())
            }), [OO, DO, MO, TO]), null
          },
          GameRows: function(OO) {
            return (0, AO.jsx)(oM, {
              ...OO,
              asksInline: !1
            })
          }
        }
      };
    var gT = MO(1267);

    function zT(OO) {
      var DO, MO, TO;
      const SO = gT.c["tablet" === (0, sO.b)() ? "tablet" : "phone"],
        HO = OO => {
          const DO = SO.indexOf(String(OO.key));
          return -1 === DO ? SO.length : DO
        },
        IO = OO.flat(),
        uO = IO.flatMap((OO => OO.thumbnails)).map(((OO, DO) => ({
          tile: OO,
          index: DO,
          rank: HO(OO)
        }))).sort(((OO, DO) => OO.rank - DO.rank || OO.index - DO.index)).map((OO => {
          let {
            tile: DO
          } = OO;
          return DO
        })),
        kO = (null !== (DO = OO[0]) && void 0 !== DO ? DO : []).reduce(((OO, DO) => OO + DO.thumbnails.length), 0);
      return [
        [{
          leading: null !== (MO = null === (TO = IO.find((OO => null !== OO.leading))) || void 0 === TO ? void 0 : TO.leading) && void 0 !== MO ? MO : null,
          thumbnails: uO.slice(0, kO)
        }],
        [{
          leading: null,
          thumbnails: uO.slice(kO)
        }]
      ]
    }
    const ET = ["home", "friends", "shop", "more", "party", "search", "create", "alerts", "gifting"],
      PT = ["settings", "videos", "socials", "apps", "install", "picks"];
    document.documentElement.classList.add("HomeDesign-H12");
    const xT = {
      ...LT,
      slots: {
        ...LT.slots,
        Home: function(OO) {
          return (0, AO.jsx)(IT, {
            ...OO,
            giftingInBar: !0,
            friendsBadgeCounts: !0,
            party: !0,
            order: ET,
            inSheet: PT
          })
        },
        GameRows: function(OO) {
          return (0, AO.jsx)(oM, {
            ...OO,
            tilePages: zT(OO.tilePages),
            asksInline: !1
          })
        }
      }
    };
    var XT = MO(372),
      pT = MO(4432);
    const wT = {
        revealSelected: !1,
        navOnPages: !0,
        ccuBadge: !1
      },
      CT = (0, IO.createContext)(wT);

    function ZT() {
      return (0, IO.useContext)(CT)
    }

    function KT(OO, DO) {
      let {
        homePaths: MO = []
      } = DO;
      return "/" === OO || MO.some((DO => OO.startsWith(DO)))
    }
    const UT = ["home", "friends", "shop", "player", "party", "search", "create", "alerts", "gifting", "settings", "achievements"],
      sT = (0, IO.createContext)(null);

    function AT(OO) {
      let {
        ccu: DO
      } = OO;
      return (0, AO.jsxs)(AO.Fragment, {
        children: [(0, AO.jsx)(DM.c, {
          loading: !1,
          showFace: !0
        }), null !== DO && (0, AO.jsxs)("span", {
          className: "H16Ccu",
          children: [(0, AO.jsx)("span", {
            className: "H16CcuDot"
          }), DO]
        })]
      })
    }

    function RT(OO) {
      FO(), aO.i.openPage(OO)
    }

    function jT() {
      FO(), aO.i.close()
    }

    function eT(OO) {
      let {
        fixed: DO
      } = OO;
      const MO = function() {
          const {
            t: OO
          } = (0, KD.E)(), {
            pathname: DO
          } = (0, uO.s)(), MO = (0, aO.k)(), SO = (0, aO.t)(), HO = tO(), kO = (0, ED.h)(), QO = (0, IO.useContext)(sT), LO = WD(), {
            userContext: gO
          } = (0, OT.d)(), zO = xM(!0), EO = ZT(), {
            ccuBadge: PO,
            adjustActions: xO
          } = EO, XO = (0, pT.j)(), pO = null === XO ? "-" : (0, XT.M)((0, pT.e)(XO)), wO = "/" === DO, CO = MO || HO, ZO = OO => SO === OO && !HO, KO = iD({
            isHomeRoot: wO,
            tablet: LO.tablet && !LO.bar,
            openFriends: () => {
              RT(TO.s.SOCIAL)
            },
            goHome: () => {
              var OO;
              wO && !CO && (null === QO || void 0 === QO || null === (OO = QO.current) || void 0 === OO || OO.scrollTo({
                top: 0,
                behavior: "smooth"
              })), jT()
            },
            scrollToVideos: () => {}
          }).flatMap((MO => {
            switch (MO.id) {
              case "home":
                return [{
                  ...MO,
                  label: "bloxd.io",
                  glyph: (0, AO.jsx)(AT, {
                    ccu: PO ? null : pO
                  }),
                  badge: PO ? {
                    text: pO,
                    online: !0,
                    icon: "user"
                  } : void 0,
                  current: KT(DO, EO) && !CO
                }];
              case "friends":
                return [{
                  ...MO,
                  label: "Friends",
                  badge: zO,
                  secondBadge: void 0,
                  current: ZO(TO.s.SOCIAL)
                }];
              case "shop":
                return [{
                  ...MO,
                  label: OO("store:title"),
                  glyph: (0, AO.jsxs)(AO.Fragment, {
                    children: [(0, AO.jsx)(GD.J, {}), (0, AO.jsx)(qD.b, {
                      name: "store"
                    })]
                  }),
                  current: ZO(TO.s.COSMETIC_SHOP),
                  run: () => {
                    var OO;
                    FO(), null === (OO = MO.run) || void 0 === OO || OO.call(MO)
                  }
                }];
              case "create":
                return [{
                  ...MO,
                  icon: "star-christmas",
                  current: DO.startsWith("/studio") && !CO,
                  run: jT
                }];
              case "settings":
                return [{
                  ...MO,
                  current: ZO(TO.s.SETTINGS),
                  run: () => {
                    RT(TO.s.SETTINGS)
                  }
                }];
              case "search":
                return [{
                  ...MO,
                  run: () => {
                    var OO;
                    jT(), null === (OO = MO.run) || void 0 === OO || OO.call(MO)
                  }
                }];
              case "gifting":
                return [{
                  ...MO,
                  current: ZO(TO.s.SEASON_PASS) && "gifting" === kO,
                  run: () => {
                    var OO;
                    FO(), null === (OO = MO.run) || void 0 === OO || OO.call(MO)
                  }
                }];
              case "alerts":
                return [MO];
              default:
                return []
            }
          }));
          KO.push({
            id: "player",
            label: "Player",
            icon: "user",
            glyph: (0, AO.jsx)(nM.e, {
              cosmetics: {
                ...gO.getPlayerCosmetics()
              }
            }),
            railRank: null,
            current: ZO(TO.s.CUSTOMISATION),
            run: () => {
              RT(TO.s.CUSTOMISATION)
            }
          }, {
            id: "party",
            label: "Party",
            icon: "party-horn",
            railRank: null,
            current: HO,
            run: mO
          }, {
            id: "achievements",
            label: "Achieve\xadments",
            icon: "trophy",
            railRank: null,
            current: ZO(TO.G),
            run: () => {
              RT(TO.G)
            }
          });
          const UO = UT.flatMap((OO => KO.filter((DO => DO.id === OO))));
          return void 0 === xO ? UO : xO(UO)
        }(),
        {
          revealSelected: SO,
          navHidden: kO
        } = ZT(),
        QO = void 0 !== kO && kO(),
        LO = WD(),
        [gO, zO] = fD(),
        EO = dD(gO, lD());
      if ((0, IO.useLayoutEffect)((() => {
          if (QO) return;
          const OO = document.documentElement.classList;
          return OO.toggle("H16NavOnBottom", LO.bar), OO.toggle("H16NavOnLeft", !LO.bar && "left" === EO), OO.toggle("H16NavOnRight", !LO.bar && "right" === EO), () => {
            OO.remove("H16NavOnBottom", "H16NavOnLeft", "H16NavOnRight")
          }
        }), [LO.bar, EO, QO]), QO) return null;
      const PO = (0, AO.jsxs)(AO.Fragment, {
        children: [(0, AO.jsx)("div", {
          className: "H1InsetProbe H1InsetProbeLeft",
          ref: zO.left
        }), (0, AO.jsx)("div", {
          className: "H1InsetProbe H1InsetProbeRight",
          ref: zO.right
        }), (0, AO.jsx)("div", {
          className: "H1InsetProbe H1InsetProbeBottom",
          ref: zO.bottom
        }), (0, AO.jsx)(ST, {
          actions: MO,
          open: null,
          revealSelected: SO
        })]
      });
      return DO ? (0, yO.createPortal)((0, AO.jsx)("div", {
        className: HO()("H16NavFrame", "left" === EO ? "H1RailLeft" : "H1RailRight", {
          H1ShellBar: LO.bar,
          H1ShellTablet: LO.tablet
        }),
        children: PO
      }), document.body) : PO
    }

    function yT(OO) {
      let {
        options: DO
      } = OO;
      return (0, AO.jsxs)(CT.Provider, {
        value: DO,
        children: [DO.navOnPages && (0, AO.jsx)(eT, {
          fixed: !0
        }), (0, AO.jsx)(oO, {})]
      })
    }
    const iT = {
      Nav: function(OO) {
        const {
          menuCoversPage: DO
        } = (0, kO.n)(["menuCoversPage"]), MO = ZT(), {
          pathname: TO
        } = (0, uO.s)();
        return DO || !MO.navOnPages && !KT(TO, MO) ? null : (0, AO.jsx)(eT, {
          fixed: !1
        })
      },
      documentScrolls: !1,
      sheetLabel: "Player",
      tileFlips: !1,
      mapActions: () => []
    };

    function YT(OO) {
      let {
        options: DO = wT,
        ...MO
      } = OO;
      const {
        FooterLinks: TO
      } = DO, SO = (0, IO.useMemo)((() => ({
        ...iT,
        FooterLinks: TO
      })), [TO]);
      return (0, AO.jsx)(CT.Provider, {
        value: DO,
        children: (0, AO.jsxs)(sT.Provider, {
          value: MO.scrollRef,
          children: [(0, AO.jsx)(NM, {
            ...MO,
            look: SO
          }), MO.menuCoversPage && DO.navOnPages && (0, AO.jsx)(eT, {
            fixed: !0
          }), (0, AO.jsx)(oO, {})]
        })
      })
    }
    document.documentElement.classList.add("HomeDesign-H12", "HomeDesign-H14");
    const WT = {
      ...xT,
      slots: {
        ...xT.slots,
        Home: YT
      },
      closeButtons: !0,
      pageNav: function() {
        return (0, AO.jsx)(yT, {
          options: wT
        })
      }
    };
    document.documentElement.classList.add("HomeDesign-H16");
    const fT = {
      revealSelected: !0,
      navOnPages: !0,
      ccuBadge: !1
    };
    const NT = {
      ...WT,
      slots: {
        ...WT.slots,
        Home: function(OO) {
          return (0, AO.jsx)(YT, {
            ...OO,
            options: fT
          })
        }
      },
      pageNav: function() {
        return (0, AO.jsx)(yT, {
          options: fT
        })
      }
    };
    document.documentElement.classList.add("HomeDesign-H17");
    const lT = {
      revealSelected: !0,
      navOnPages: !1,
      ccuBadge: !1
    };
    const dT = {
      ...NT,
      slots: {
        ...NT.slots,
        Home: function(OO) {
          return (0, AO.jsx)(YT, {
            ...OO,
            options: lT
          })
        }
      },
      pageNav: function() {
        return (0, AO.jsx)(yT, {
          options: lT
        })
      }
    };
    document.documentElement.classList.add("HomeDesign-H18", "HomeDesign-H17");
    const qT = {
      revealSelected: !0,
      navOnPages: !1,
      ccuBadge: !0
    };
    const hT = {
        ...dT,
        slots: {
          ...dT.slots,
          Home: function(OO) {
            return (0, AO.jsx)(YT, {
              ...OO,
              options: qT
            })
          }
        },
        pageNav: function() {
          return (0, AO.jsx)(yT, {
            options: qT
          })
        },
        closeToHome: function() {
          FO(), aO.i.close(), "/" !== window.location.pathname && (0, ID.navigatePreserveSearch)("/")
        }
      },
      rT = ["home", "friends", "shop", "player", "achievements", "party", "search", "gifting", "create", "settings", "alerts"],
      cT = ["home", "friends", "shop", "player", "gifting", "achievements", "party", "search", "create", "settings", "alerts"];

    function JT(OO) {
      const {
        tablet: DO
      } = WD(), MO = OD();
      return (DO ? cT : rT).flatMap((DO => OO.filter((OO => OO.id === DO)).map((OO => "alerts" === OO.id ? {
        ...OO,
        current: MO,
        run: () => {
          FO(), aO.i.close(), GO(!0)
        }
      } : {
        ...OO,
        current: !0 === OO.current && !MO,
        run: () => {
          var DO;
          nO(), null === (DO = OO.run) || void 0 === DO || DO.call(OO)
        }
      }))))
    }

    function BT() {
      const {
        menuCoversPage: OO
      } = (0, kO.n)(["menuCoversPage"]);
      return (0, IO.useLayoutEffect)((() => {
        const DO = document.documentElement.classList;
        return DO.toggle("H20MenuOnHome", OO), () => {
          DO.remove("H20MenuOnHome")
        }
      }), [OO]), null
    }
    var mT = MO(4373);
    document.documentElement.classList.add("HomeDesign-H19", "HomeDesign-H18", "HomeDesign-H17");
    const FT = {
      revealSelected: !0,
      navOnPages: !1,
      ccuBadge: !0,
      adjustActions: JT,
      FooterLinks: function() {
        const {
          t: OO
        } = (0, KD.E)(), DO = (0, ZD.d)();
        return (0, AO.jsxs)(AO.Fragment, {
          children: [mT.l && (0, AO.jsx)("button", {
            type: "button",
            className: "H20FooterLink",
            onClick: () => {
              (0, mT.g)(OO, DO)
            },
            children: "Get the app"
          }), (0, AO.jsx)("button", {
            type: "button",
            className: "H20FooterLink",
            onClick: () => {
              (0, mT.j)(OO)
            },
            children: "Follow us"
          })]
        })
      },
      homePaths: ["/custom-games"]
    };

    function tT(OO) {
      let {
        options: DO,
        ...MO
      } = OO;
      return (0, AO.jsxs)(AO.Fragment, {
        children: [(0, AO.jsx)(YT, {
          ...MO,
          options: DO
        }), (0, AO.jsx)(DD, {}), (0, AO.jsx)(BT, {})]
      })
    }

    function oT(OO) {
      let {
        options: DO
      } = OO;
      return (0, AO.jsxs)(AO.Fragment, {
        children: [(0, AO.jsx)(yT, {
          options: DO
        }), (0, AO.jsx)(DD, {}), (0, AO.jsx)(BT, {})]
      })
    }
    const vT = {
      ...hT,
      slots: {
        ...hT.slots,
        Home: function(OO) {
          return (0, AO.jsx)(tT, {
            ...OO,
            options: FT
          })
        },
        LeftGamePrompt: void 0
      },
      pageNav: function() {
        return (0, AO.jsx)(oT, {
          options: FT
        })
      },
      closeToHome: () => {
        var OO;
        nO(), null === (OO = hT.closeToHome) || void 0 === OO || OO.call(hT)
      },
      menusHoldHomeExtras: !0
    };

    function VT(OO) {
      const {
        t: DO
      } = (0, KD.E)(), MO = {
        id: "socials",
        label: "Follow us",
        icon: "arrow-up-right-from-square",
        railRank: null,
        run: () => {
          FO(), nO(), aO.i.close(), (0, mT.j)(DO)
        }
      };
      return [...JT(OO), MO]
    }
    document.documentElement.classList.add("HomeDesign-H20", "HomeDesign-H19", "HomeDesign-H18", "HomeDesign-H17");
    const bT = {
      revealSelected: !0,
      navOnPages: !1,
      ccuBadge: !0,
      adjustActions: VT,
      FooterLinks: function() {
        const {
          t: OO
        } = (0, KD.E)(), DO = (0, ZD.d)();
        return mT.l ? (0, AO.jsx)("button", {
          type: "button",
          className: "H20FooterLink",
          onClick: () => {
            (0, mT.g)(OO, DO)
          },
          children: "Get the app"
        }) : null
      },
      homePaths: ["/custom-games"]
    };
    const GT = {
      ...vT,
      slots: {
        ...vT.slots,
        Home: function(OO) {
          return (0, AO.jsx)(tT, {
            ...OO,
            options: bT
          })
        }
      },
      pageNav: function() {
        return (0, AO.jsx)(oT, {
          options: bT
        })
      }
    };
    document.documentElement.classList.add("HomeDesign-H21", "HomeDesign-H20", "HomeDesign-H19", "HomeDesign-H18", "HomeDesign-H17");
    const nT = {
        ...GT
      },
      OS = "h23BackDepth";

    function DS(OO) {
      const DO = "object" === typeof OO && null !== OO ? Reflect.get(OO, OS) : void 0;
      return "number" === typeof DO ? DO : 0
    }
    const MS = new class {
      constructor() {
        this.layers = [], this.dropQueued = !1, this.skipStale = !1, this.handOver = !1, this.backToHome = !1, this.closedThisTask = 0, this.onPopState = () => {
          const OO = DS(window.history.state),
            DO = this.layers.length > OO;
          let MO = !1;
          for (; this.layers.length > OO;) {
            var TO;
            !1 === (null === (TO = this.layers.pop()) || void 0 === TO ? void 0 : TO.close()) && (MO = !0)
          }
          MO || (this.backToHome && DO && OO > 0 && OO === this.layers.length ? setTimeout((() => {
            const OO = window.history.state,
              DO = "object" === typeof OO && null !== OO ? Reflect.get(OO, "idx") : void 0;
            window.history.go(-(DS(OO) + ("number" === typeof DO ? DO : 0)))
          }), 0) : this.skipStale && OO > this.layers.length && window.history.go(this.layers.length - OO))
        }, window.addEventListener("popstate", this.onPopState)
      }
      open(OO) {
        const DO = {
            close: OO
          },
          MO = this.handOver && this.closedThisTask > 0 && DS(window.history.state) === this.layers.length + this.closedThisTask;
        this.layers.push(DO);
        const TO = {
          ...window.history.state,
          [OS]: this.layers.length
        };
        return MO ? (this.closedThisTask--, window.history.replaceState(TO, "")) : window.history.pushState(TO, ""), DO
      }
      skipStaleEntries() {
        this.skipStale = !0
      }
      handOverClosedEntries() {
        this.handOver = !0
      }
      backClosesToHome(OO) {
        this.backToHome = OO
      }
      closed(OO) {
        const DO = this.layers.indexOf(OO); - 1 !== DO && (this.layers.splice(DO, 1), this.closedThisTask++, this.dropQueued || (this.dropQueued = !0, queueMicrotask((() => {
          this.dropQueued = !1, this.closedThisTask = 0;
          const OO = DS(window.history.state) - this.layers.length;
          OO > 0 && window.history.go(-OO)
        }))))
      }
    };

    function TS(OO) {
      MS.backClosesToHome(OO)
    }

    function SS(OO, DO) {
      const MO = (0, IO.useRef)(DO);
      MO.current = DO;
      const [TO, SO] = (0, IO.useState)(0);
      (0, IO.useEffect)((() => {
        if (!OO) return;
        const DO = MS.open((() => {
          const OO = !1 !== MO.current();
          return SO((OO => OO + 1)), OO
        }));
        return () => {
          MS.closed(DO)
        }
      }), [OO, TO])
    }

    function HS() {
      aO.i.back()
    }

    function IS() {
      kO.e.set({
        searchOpen: !1
      })
    }

    function uS() {
      const {
        menuStack: OO,
        searchOpen: DO,
        gameState: MO
      } = (0, kO.n)(["menuStack", "searchOpen", "gameState"]), TO = "inGame" !== MO;
      return SS(TO && OO.length > 0, HS), SS(tO(), FO), SS(OD(), nO), SS(TO && DO, IS), SS(function() {
        const [OO, DO] = (0, IO.useState)(PD.NotificationProvider.hasPopup());
        return (0, IO.useEffect)((() => {
          const OO = () => {
            DO(PD.NotificationProvider.hasPopup())
          };
          return OO(), PD.NotificationProvider.subscribePopupChanges(OO)
        }), []), OO
      }(), eM.k), null
    }
    document.documentElement.classList.add("HomeDesign-H22", "HomeDesign-H21", "HomeDesign-H20", "HomeDesign-H19", "HomeDesign-H18", "HomeDesign-H17");
    const kS = {
      ...nT,
      slots: {
        ...nT.slots,
        Home: function(OO) {
          return (0, AO.jsxs)(AO.Fragment, {
            children: [(0, AO.jsx)(tT, {
              ...OO,
              options: bT
            }), (0, AO.jsx)(uS, {})]
          })
        }
      },
      pageNav: function() {
        return (0, AO.jsxs)(AO.Fragment, {
          children: [(0, AO.jsx)(oT, {
            options: bT
          }), (0, AO.jsx)(uS, {})]
        })
      }
    };
    document.documentElement.classList.add("HomeDesign-H23", "HomeDesign-H22", "HomeDesign-H21", "HomeDesign-H20", "HomeDesign-H19", "HomeDesign-H18", "HomeDesign-H17"), MS.skipStaleEntries();
    const aS = {
      ...kS,
      noSidebar: !0,
      changePicks: GM,
      searchCloseButton: !0,
      closeToHome: () => {
        var OO;
        kO.e.set({
          searchOpen: !1
        }), null === (OO = kS.closeToHome) || void 0 === OO || OO.call(kS)
      }
    };
    document.documentElement.classList.add("HomeDesign-H24", "HomeDesign-H23", "HomeDesign-H22", "HomeDesign-H21", "HomeDesign-H20", "HomeDesign-H19", "HomeDesign-H18", "HomeDesign-H17"), MS.handOverClosedEntries(), (0, SD.d)((() => {
      (0, MD.e)() && Promise.all([MO.e(105), MO.e(158), MO.e(161), MO.e(296), MO.e(152), MO.e(227), MO.e(113), MO.e(294), MO.e(111), MO.e(205), MO.e(306), MO.e(186), MO.e(292), MO.e(258)]).then((() => MO(38698))).then((OO => OO.preloadAchievementsBody())).then((() => (0, HD.g)(TD.ab))).catch((OO => {
        console.error("H25: failed to preload the achievements page", OO)
      }))
    }));
    const QS = {
      ...aS,
      badgePickScrollsOnlyUnderSheet: !0
    };
    document.documentElement.classList.add("HomeDesign-H25", "HomeDesign-H24", "HomeDesign-H23", "HomeDesign-H22", "HomeDesign-H21", "HomeDesign-H20", "HomeDesign-H19", "HomeDesign-H18", "HomeDesign-H17"), TS(!0);
    const LS = {
      ...QS,
      pickerCloseButton: !0
    };
    document.documentElement.classList.add("HomeDesign-H26");
    const gS = {
      ...LS
    };
    document.documentElement.classList.add("HomeDesign-H27");
    const zS = "/" === window.location.pathname;

    function ES(OO) {
      const DO = window.history.state,
        MO = "object" === typeof DO && null !== DO ? Reflect.get(DO, OO) : void 0;
      return "number" === typeof MO ? MO : 0
    }

    function PS() {
      return ES("idx")
    }

    function xS() {
      return ES("h23BackDepth")
    }
    const XS = {
      ...gS,
      closeToHome: function() {
        const OO = "/" === window.location.pathname,
          DO = xS();
        kO.e.set({
          searchOpen: !1
        }), nO(), FO(), aO.i.close(), OO || setTimeout((() => {
          if (zS) return void("/" !== window.location.pathname && PS() > 0 && window.history.go(-PS()));
          const OO = "/" === window.location.pathname ? DO : xS();
          if (OO > 0) {
            const DO = window.history.state;
            window.addEventListener("popstate", (() => {
              ! function(OO) {
                window.history.replaceState(OO, "", `/${window.location.search}`)
              }(DO)
            }), {
              once: !0,
              capture: !0
            }), window.history.go(-OO)
          } else "/" !== window.location.pathname && kO.e.get("router").navigate({
            pathname: "/",
            search: window.location.search
          }, {
            replace: !0
          })
        }), 50)
      }
    };
    document.documentElement.classList.add("HomeDesign-H28");
    const pS = {
      ...XS
    };
    var wS = MO(2037);
    const CS = ["home", "settings"],
      ZS = ["search", "socials"];

    function KS() {
      const {
        searchOpen: OO
      } = (0, kO.n)(["searchOpen"]);
      (0, IO.useLayoutEffect)((() => {
        const DO = document.documentElement.classList;
        return DO.toggle("H31SearchOpen", OO), () => {
          DO.remove("H31SearchOpen")
        }
      }), [OO])
    }

    function US(OO) {
      let {
        options: DO
      } = OO;
      const {
        t: MO
      } = (0, KD.E)(), {
        pathname: TO
      } = (0, uO.s)(), {
        menuCoversPage: SO,
        searchOpen: HO
      } = (0, kO.n)(["menuCoversPage", "searchOpen"]), aO = !SO && !HO && KT(TO, DO);
      return KS(), (0, IO.useLayoutEffect)((() => (document.documentElement.classList.toggle("H31SearchBoxShown", aO), () => {
        document.documentElement.classList.remove("H31SearchBoxShown")
      })), [aO]), aO ? (0, AO.jsxs)("button", {
        type: "button",
        className: "H31SearchBox",
        onClick: () => {
          kO.e.set({
            searchOpen: !0
          })
        },
        children: [(0, AO.jsx)(qD.b, {
          name: "magnifying-glass"
        }), (0, AO.jsx)("span", {
          className: "H31SearchBoxLabel",
          children: MO("general:search")
        })]
      }) : null
    }
    document.documentElement.classList.add("HomeDesign-H29", "HomeDesign-H28");
    const sS = {
      ...bT,
      navOnPages: !0,
      adjustActions: function(OO) {
        const DO = VT(OO).map((OO => {
            const {
              run: DO
            } = OO;
            return "shop" === OO.id || void 0 === DO ? OO : {
              ...OO,
              run: () => {
                (0, QO.i)(aO.i.stack(), TO.s.COSMETIC_SHOP) && (0, wS.j)(window.location.pathname) ? function(OO) {
                  aO.i.closePage(TO.s.COSMETIC_SHOP);
                  let DO = 0;
                  const MO = () => {
                    DO++, (0, wS.j)(window.location.pathname) && DO < 60 ? requestAnimationFrame(MO) : (DO >= 60 && console.warn("H31: the Store's URL stayed after it closed"), requestAnimationFrame(OO))
                  };
                  requestAnimationFrame(MO)
                }(DO) : DO()
              }
            }
          })),
          MO = OO => OO.flatMap((OO => DO.filter((DO => DO.id === OO)))),
          SO = MO(CS),
          HO = MO(ZS);
        return [...SO, ...DO.filter((OO => !SO.includes(OO) && !HO.includes(OO))), ...HO]
      },
      navHidden: function() {
        const OO = (0, aO.t)(),
          DO = (0, PO.r)(xO.k);
        return OO === TO.s.CUSTOMISATION || OO === TO.s.SETTINGS && !DO
      }
    };
    const AS = {
      ...pS,
      slots: {
        ...pS.slots,
        Home: function(OO) {
          return (0, AO.jsxs)(AO.Fragment, {
            children: [(0, AO.jsx)(tT, {
              ...OO,
              options: sS
            }), (0, AO.jsx)(uS, {}), (0, AO.jsx)(US, {
              options: sS
            })]
          })
        }
      },
      ads: {
        anchor: "on"
      },
      pageNav: function() {
        return (0, AO.jsxs)(AO.Fragment, {
          children: [(0, AO.jsx)(oT, {
            options: sS
          }), (0, AO.jsx)(uS, {})]
        })
      }
    };
    document.documentElement.classList.add("HomeDesign-H31", "HomeDesign-H29", "HomeDesign-H28");
    const RS = {
        ...AS,
        slots: {
          ...AS.slots,
          Home: function(OO) {
            return KS(), (0, AO.jsxs)(AO.Fragment, {
              children: [(0, AO.jsx)(tT, {
                ...OO,
                options: sS
              }), (0, AO.jsx)(uS, {})]
            })
          }
        }
      },
      jS = {
        ...sS,
        navHidden: void 0
      };
    var eS = MO(4565);

    function yS() {
      const OO = function() {
        const OO = (0, aO.t)() === TO.s.COSMETIC_SHOP,
          [DO, MO] = (0, IO.useState)(null);
        return (0, IO.useEffect)((() => {
          var DO;
          if (!OO) return void MO(null);
          const TO = () => {
            MO(document.querySelector(".EverythingMenuContainer .CosmeticShopGiftToggle"))
          };
          TO();
          const SO = new MutationObserver(TO);
          return SO.observe(null !== (DO = document.querySelector(".EverythingMenuContainer")) && void 0 !== DO ? DO : document.body, {
            childList: !0,
            subtree: !0
          }), () => {
            SO.disconnect()
          }
        }), [OO]), DO
      }();
      return (0, IO.useLayoutEffect)((() => {
        if (null === OO) return;
        const DO = document.documentElement.classList;
        return DO.add("H35GiftRowBalanceShown"), () => {
          DO.remove("H35GiftRowBalanceShown")
        }
      }), [OO]), null === OO ? null : (0, yO.createPortal)((0, AO.jsx)(eS.d, {
        source: "menuWallet",
        className: "MenuBarWallet H35GiftRowWallet"
      }), OO)
    }
    document.documentElement.classList.add("HomeDesign-H33", "HomeDesign-H31", "HomeDesign-H29", "HomeDesign-H28");
    const iS = {
      ...RS,
      slots: {
        ...RS.slots,
        Home: function(OO) {
          return KS(), (0, AO.jsxs)(AO.Fragment, {
            children: [(0, AO.jsx)(tT, {
              ...OO,
              options: jS
            }), (0, AO.jsx)(uS, {}), (0, AO.jsx)(yS, {})]
          })
        }
      },
      pageNav: function() {
        return KS(), (0, AO.jsxs)(AO.Fragment, {
          children: [(0, AO.jsx)(oT, {
            options: jS
          }), (0, AO.jsx)(uS, {}), (0, AO.jsx)(eO, {})]
        })
      },
      ads: {
        anchor: "on",
        everyPage: !0
      },
      blockPassTargetClearOfFinal: !0,
      tabbedMenusInBar: !0
    };

    function YS(OO) {
      let {
        options: DO
      } = OO;
      const MO = (0, bD.usePurchasesAllowed)(),
        {
          pathname: TO
        } = (0, uO.s)(),
        {
          menuCoversPage: SO,
          searchOpen: HO
        } = (0, kO.n)(["menuCoversPage", "searchOpen"]),
        aO = function(OO) {
          const [DO, MO] = (0, IO.useState)(null);
          return (0, IO.useLayoutEffect)((() => {
            if (!OO) return void MO(null);
            let DO = 0,
              TO = 0;
            const SO = () => {
              const OO = document.querySelector(".HomePage .CenteredDivMiddle > .SeasonPassStripBar");
              null !== OO || ++DO >= 60 ? MO(OO) : TO = requestAnimationFrame(SO)
            };
            return SO(), () => {
              cancelAnimationFrame(TO)
            }
          }), [OO]), DO
        }(MO && !SO && !HO && KT(TO, DO));
      return null === aO ? null : (0, yO.createPortal)((0, AO.jsx)(eS.d, {
        source: "menuWallet",
        className: "H37StripBalance",
        boxed: !0
      }), aO)
    }
    const WS = {
      full: 2 / 3,
      square: 1
    };
    TS(!1), document.documentElement.classList.add("HomeDesign-H35", "HomeDesign-H33", "HomeDesign-H31", "HomeDesign-H29", "HomeDesign-H28"),
      function(OO) {
        const DO = document.documentElement.style;
        for (const [MO, TO] of Object.entries(OO))
          for (const [OO, SO] of Object.entries(TO)) DO.setProperty(`--home-tile-target-${MO}-${OO}`, `${SO.tileWidth}px`), DO.setProperty(`--home-tile-height-per-width-${MO}-${OO}`, String(WS[SO.shape]));
        (0, JM.b)()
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
    const fS = {
        ...iS,
        slots: {
          ...iS.slots,
          Home: function(OO) {
            return KS(), (0, AO.jsxs)(AO.Fragment, {
              children: [(0, AO.jsx)(tT, {
                ...OO,
                options: jS
              }), (0, AO.jsx)(uS, {}), (0, AO.jsx)(YS, {
                options: jS
              }), (0, AO.jsx)(yS, {})]
            })
          }
        },
        balanceBesidePageX: !0,
        fitStripSeasonName: !0,
        closeToHome: void 0,
        partyPageUnderPopups: !0,
        backOnGameAndCreatePages: !0,
        pageTitles: {
          [TO.s.SOCIAL]: "socialBar:friends",
          [TO.s.CUSTOMISATION]: "general:player",
          party: "socialBar:party",
          [TO.s.SETTINGS]: "general:settings"
        }
      },
      NS = "H37"
  },
  13104: (OO, DO, MO) => {
    MO.d(DO, {
      b: () => SO,
      f: () => TO
    });
    const TO = "skyblockSkills",
      SO = "skills_test_gym"
  },
  38475: () => {}
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);