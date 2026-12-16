export const id = 48;
export const ids = [48, 268, 272];
export const modules = {
  38350: (II, JI, iI) => {
    iI.d(JI, {
      b: () => XI,
      d: () => eI
    });
    var pI = iI(66),
      rI = iI(1427),
      mI = iI.n(rI),
      EI = iI(38357),
      gI = iI(4566),
      wI = iI(38354),
      MI = iI(1908),
      uI = iI(3302),
      xI = iI(1453);
    const kI = new Map;

    function eI(II) {
      return (0, wI.d)(II).then((JI => {
        if (null !== JI) {
          kI.set(II, JI);
          for (const II of Object.values(JI))(0, uI.l)(II)
        }
      }))
    }
    const PI = 128;
    let DI = 0;

    function LI(II) {
      let {
        src: JI,
        silhouette: iI
      } = II;
      const [rI] = (0, pI.useState)((() => DI++)), [mI, EI] = (0, pI.useState)(!1);
      if (mI) return null;
      const gI = `AchievementArtOutline${rI}${iI?"Silhouette":""}`;
      return (0, xI.jsxs)("svg", {
        className: "AchievementIconArt",
        viewBox: "-8 -8 144 144",
        children: [(0, xI.jsxs)("filter", {
          id: gI,
          colorInterpolationFilters: "sRGB",
          children: [(0, xI.jsx)("feComponentTransfer", {
            in: iI ? "SourceAlpha" : "SourceGraphic",
            result: "art",
            children: (0, xI.jsx)("feFuncA", {
              type: "table",
              tableValues: "0 1 1 1"
            })
          }), (0, xI.jsx)("feMorphology", {
            in: "SourceAlpha",
            operator: "dilate",
            radius: 8,
            result: "outline"
          }), iI ? (0, xI.jsxs)(xI.Fragment, {
            children: [(0, xI.jsx)("feComposite", {
              in: "outline",
              in2: "art",
              operator: "out",
              result: "ring"
            }), (0, xI.jsx)("feComponentTransfer", {
              in: "art",
              children: (0, xI.jsx)("feFuncA", {
                type: "linear",
                slope: .55
              })
            }), (0, xI.jsx)("feComposite", {
              in2: "ring",
              operator: "over"
            })]
          }) : (0, xI.jsx)("feComposite", {
            in: "art",
            in2: "outline",
            operator: "over"
          })]
        }, gI), (0, xI.jsx)("image", {
          href: JI,
          width: PI,
          height: PI,
          filter: `url(#${gI})`,
          onError: () => {
            EI(!0)
          }
        })]
      })
    }
    const XI = (0, pI.memo)((function(II) {
      let {
        scope: JI,
        id: iI,
        locked: rI,
        hidden: uI = !1,
        lockBadge: eI = !0,
        className: PI
      } = II;
      const DI = function(II) {
          var JI;
          const [iI, rI] = (0, pI.useState)(null);
          return (0, pI.useEffect)((() => {
            if (null === II || kI.has(II) || !(0, wI.b)(II)) return;
            let JI = !0;
            return (0, wI.d)(II).then((iI => {
              null !== iI && (kI.set(II, iI), JI && rI({
                scope: II,
                art: iI
              }))
            })), () => {
              JI = !1
            }
          }), [II]), null === II ? null : (null === iI || void 0 === iI ? void 0 : iI.scope) === II ? iI.art : null !== (JI = kI.get(II)) && void 0 !== JI ? JI : null
        }(uI ? null : JI),
        XI = DI && Object.hasOwn(DI, iI) ? DI[iI] : null,
        HI = uI ? null : function(II, JI) {
          var iI, pI;
          return null !== (iI = null === (pI = EI.d.getDefinition((0, gI.e)(II, JI))) || void 0 === pI ? void 0 : pI.category) && void 0 !== iI ? iI : null
        }(JI, iI);
      return (0, xI.jsxs)("span", {
        className: mI()("AchievementIcon", HI && `AchievementTile-${HI}`, PI, {
          AchievementIconLocked: rI
        }),
        "aria-hidden": "true",
        children: [(0, xI.jsxs)("span", {
          className: "AchievementIconFace",
          children: [uI && (0, xI.jsx)("span", {
            className: "AchievementIconSecretMark",
            children: "?"
          }), null !== XI && (0, xI.jsx)(LI, {
            src: XI,
            silhouette: rI
          }, XI)]
        }), rI && eI && (0, xI.jsx)("span", {
          className: "AchievementIconLockBadge",
          children: (0, xI.jsx)(MI.d, {
            name: "lock"
          })
        })]
      })
    }))
  },
  38354: (II, JI, iI) => {
    iI.d(JI, {
      b: () => mI,
      d: () => EI
    });
    var pI = iI(4572);
    const rI = new Map([
      [pI.mb, () => iI.e(354).then((() => iI(44617))).then((II => II.default))]
    ]);

    function mI(II) {
      return rI.has(II)
    }
    async function EI(II) {
      const JI = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : rI).get(II);
      return JI ? JI().catch((JI => (console.error(`Failed to load achievement art for ${II}`, JI), null))) : null
    }
  },
  38386: (II, JI, iI) => {
    iI.d(JI, {
      showInterestPopup: () => MI
    });
    iI(7179);
    var pI = iI(66),
      rI = iI(1857),
      mI = iI(4646),
      EI = iI(7185),
      gI = iI(6787),
      wI = iI(1453);

    function MI() {
      var II;
      const JI = {
        saved: !1
      };
      return rI.NotificationProvider.showCustomPopup({
        body: II => (0, wI.jsx)(uI, {
          onSave: iI => {
            JI.saved = !0, (0, gI.r)(iI), II()
          },
          onSkip: II
        }),
        middleScreenPopupClassName: "InterestPopup",
        disableExitButton: !0 !== (null === (II = (0, mI.r)()) || void 0 === II ? void 0 : II.pickerCloseButton),
        ignoreBackgroundPress: !0,
        onClose: () => {
          JI.saved || (0, gI.t)("popup")
        }
      })
    }

    function uI(II) {
      let {
        onSave: JI,
        onSkip: iI
      } = II;
      return (0, pI.useEffect)((() => {
        (0, gI.n)()
      }), []), (0, wI.jsx)(EI.c, {
        onSave: JI,
        onSkip: iI,
        padDefaultFocus: !0
      })
    }
  },
  38342: (II, JI, iI) => {
    iI.d(JI, {
      b: () => MI
    });
    var pI = iI(1566),
      rI = iI(1908),
      mI = iI(5464),
      EI = iI(5701),
      gI = iI(5605),
      wI = iI(1453);

    function MI(II) {
      let {
        children: JI
      } = II;
      const {
        t: iI
      } = (0, pI.D)();
      return (0, wI.jsxs)(EI.c, {
        className: "SocialMenuBox SocialMenuParty",
        children: [(0, wI.jsx)(gI.e, {
          label: (0, wI.jsxs)(wI.Fragment, {
            children: [(0, wI.jsx)(rI.d, {
              name: "user-group"
            }), " ", iI("socialBar:party")]
          })
        }), (0, wI.jsx)(mI.b, {}), JI]
      })
    }
  },
  38380: (II, JI, iI) => {
    iI.d(JI, {
      e: () => DI,
      g: () => XI,
      i: () => LI,
      l: () => qI,
      m: () => HI,
      o: () => hI
    });
    var pI = iI(792),
      rI = iI(441),
      mI = iI(415),
      EI = iI(38382),
      gI = iI(468);
    const wI = {
      skyblock: [EI.d]
    };
    var MI = iI(784),
      uI = iI(134),
      xI = iI(5222),
      kI = iI(32),
      eI = iI(2421),
      PI = iI(3153);
    const DI = {
      listedVariations: null,
      backgroundImage: xI.o,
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

    function LI(II, JI, iI) {
      var pI, rI;
      const mI = uI.d[II];
      return (0, MI.G)(mI) ? null : {
        listedVariations: qI(II),
        backgroundImage: (0, xI.k)(II, (0, xI.d)(mI)),
        badges: (0, eI.filterBadges)(mI.badges),
        category: mI.type,
        title: iI(mI.title),
        variationTitle: mI.variationTitle ? iI(mI.variationTitle) : null,
        description: iI(mI.description),
        ownerSocialPreviewWithoutLocation: null,
        ccu: null !== JI ? null !== (pI = JI[II]) && void 0 !== pI ? pI : 0 : null,
        favourites: null,
        isFavourite: null,
        useRejoinLastLobbyButton: mI.useRejoinLastLobbyButton,
        showWorldsInsteadOfCustomLobbies: mI.showWorldsInsteadOfCustomLobbies,
        canCreateCustomLobbies: null === (rI = mI.canCreateCustomLobbies) || void 0 === rI || rI,
        countdownInformation: (0, PI.k)(II)
      }
    }

    function XI(II, JI) {
      const iI = uI.h[II.schematicId];
      return {
        listedVariations: [],
        backgroundImage: (0, xI.e)(II, "large"),
        badges: [],
        category: II.gameCategory,
        title: void 0 !== (null === iI || void 0 === iI ? void 0 : iI.title) ? JI(iI.title) : II.name,
        variationTitle: null,
        description: void 0 !== (null === iI || void 0 === iI ? void 0 : iI.description) ? JI(iI.description) : II.description,
        ownerSocialPreviewWithoutLocation: "owner" in II ? II.owner : null,
        ccu: II.ccu,
        favourites: II.favourites,
        isFavourite: null,
        useRejoinLastLobbyButton: "persistWorld" in II ? II.persistWorld : null,
        showWorldsInsteadOfCustomLobbies: !1,
        canCreateCustomLobbies: !0,
        countdownInformation: null
      }
    }

    function HI(II, JI, iI, mI) {
      var EI;
      const gI = II => {
          const iI = (0, pI.y)(II),
            rI = JI.find((JI => "custom" === JI.type ? JI.schematicId === iI : JI.gameNameWithVariation === II));
          return rI ? [...rI.recentLobbies] : []
        },
        wI = (0, eI.getRecentGameNameWithVariationLobbiesKey)(II),
        MI = null !== (EI = kI.g.getItem(wI)) && void 0 !== EI ? EI : [],
        uI = [...gI(II), ...MI],
        xI = [];
      for (const pI of uI)(0, rI.w)(pI) && !xI.includes(pI) && xI.push(pI);
      let PI = uI;
      if (iI) {
        const II = gI("classic_worlds"),
          JI = uI.filter((JI => !II.includes(JI)));
        PI = [...II, ...JI]
      }
      const DI = [],
        LI = !1 === mI ? [] : PI;
      for (const pI of LI)(0, rI.w)(pI) || DI.includes(pI) || DI.push(pI);
      return {
        recentlyPlayedPublicLobbies: xI,
        recentlyPlayedCustomLobbies: DI
      }
    }

    function qI(II) {
      var JI, iI, pI;
      return null !== (JI = null !== (iI = (0, mI.k)() ? function(II) {
        for (const [JI, iI] of Object.entries(wI)) {
          const pI = [JI, ...iI.map((II => (0, gI.Tb)(JI, II)))];
          if (pI.includes(II)) return pI
        }
        return null
      }(II) : null) && void 0 !== iI ? iI : null === (pI = uI.d[II]) || void 0 === pI ? void 0 : pI.listedVariations) && void 0 !== JI ? JI : null
    }

    function hI(II) {
      var JI, iI;
      const pI = qI(II);
      if (!pI || 0 === pI.length || pI.includes(II)) return II;
      const rI = kI.g.getItem((0, PI.n)(II));
      return rI && pI.includes(rI) ? rI : null !== (JI = null === (iI = uI.d[II]) || void 0 === iI ? void 0 : iI.defaultListedVariation) && void 0 !== JI ? JI : pI[0]
    }
  },
  38331: (II, JI, iI) => {
    iI.r(JI), iI.d(JI, {
      default: () => Vr,
      shippedHomeDesignId: () => br
    });
    var pI = iI(1427),
      rI = iI.n(pI),
      mI = iI(66),
      EI = iI(2089),
      gI = iI(12),
      wI = iI(1429),
      MI = iI(1432),
      uI = iI(5775),
      xI = iI(1462),
      kI = iI(1477),
      eI = iI(1182);
    const PI = 16,
      DI = {
        "320x50": [320, 50],
        "320x100": [320, 100],
        "300x250": [300, 250],
        "728x90": [728, 90],
        "160x600": [160, 600]
      };

    function LI(II) {
      return DI[II]
    }

    function XI(II, JI) {
      return PI + (JI ? 16 : 0) + DI[II][1] + 8
    }

    function HI(II, JI, iI) {
      return DI[II][0] + 32 + (iI ? 28 : 0) <= JI
    }

    function qI(II, JI, iI) {
      let pI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "on";
      const rI = (0, kI.j)(JI, iI),
        mI = "off" === pI ? null : function(II, JI, iI) {
          var pI;
          const rI = (0, kI.j)(JI, iI);
          return null !== (pI = ("tablet" === II ? ["728x90", "320x50"] : ["320x50"]).find((II => HI(II, JI, !rI) && DI[II][1] <= .2 * iI && XI(II, rI) <= .3 * iI))) && void 0 !== pI ? pI : null
        }(II, JI, iI);
      if (!rI) {
        const JI = "tablet" === II ? "fitBox" : null;
        if ("railInstead" === pI && "tablet" === II && 664 <= iI) return {
          anchor: null,
          rail: "160x600",
          inFlow: null,
          tile: "native",
          page: JI
        };
        const rI = null === mI ? 0 : XI(mI, !1);
        return {
          anchor: mI,
          rail: "tablet" === II && 664 + rI <= iI ? "160x600" : null,
          inFlow: null,
          tile: "native",
          page: JI
        }
      }
      let EI = null;
      return "tablet" === II && HI("728x90", JI, !1) ? EI = "728x90" : HI("320x100", JI, !1) && (EI = "320x100"), {
        anchor: mI,
        rail: null,
        inFlow: EI,
        tile: "native",
        page: null
      }
    }

    function hI(II, JI, iI, pI, rI) {
      var mI;
      return "desktop" === II ? "none" : null !== (mI = qI(II, iI, pI, rI)[JI]) && void 0 !== mI ? mI : "none"
    }
    var ZI = iI(4646),
      KI = iI(1339),
      yI = iI(1453);

    function cI(II) {
      var JI, iI;
      let {
        covered: pI = !1
      } = II;
      const PI = function() {
          const {
            hideAds: II
          } = (0, gI.o)(["hideAds"]);
          return (0, xI.b)() && !II
        }(),
        DI = function() {
          var II, JI;
          const {
            menuCoversPage: iI,
            gameState: pI
          } = (0, gI.o)(["menuCoversPage", "gameState"]), rI = (0, wI.e)();
          return (MI.b && !0 === (null === (II = (0, ZI.r)()) || void 0 === II || null === (JI = II.ads) || void 0 === JI ? void 0 : JI.everyPage) || !rI && !iI) && ("landingPage" === pI || "studio" === pI)
        }(),
        HI = function(II) {
          var JI, iI, pI;
          const rI = (0, KI.c)(),
            mI = null !== (JI = null === (iI = (0, ZI.r)()) || void 0 === iI || null === (pI = iI.ads) || void 0 === pI ? void 0 : pI.anchor) && void 0 !== JI ? JI : "on",
            gI = (0, eI.n)(((JI, iI) => hI(rI, II, JI, iI, mI))),
            wI = (0, eI.n)(((JI, iI) => hI(rI, II, JI, iI, "on")));
          return "/" === (0, EI.r)().pathname ? gI : wI
        }("anchor"),
        qI = (0, eI.n)(kI.j),
        cI = PI && "none" !== HI,
        nI = !0 === (null === (JI = (0, ZI.r)()) || void 0 === JI || null === (iI = JI.ads) || void 0 === iI ? void 0 : iI.flush);
      let CI = null;
      if (cI && (CI = nI ? LI(HI)[1] : XI(HI, qI)), (0, mI.useLayoutEffect)((() => {
          const II = document.documentElement.classList;
          return II.add("HomeDesignAnchorAd"), () => {
            II.remove("HomeDesignAnchorAd")
          }
        }), []), (0, mI.useLayoutEffect)((() => {
          if (null === CI) return;
          const II = document.documentElement.style;
          return II.setProperty("--home-ad-anchor-clearance", nI ? `calc(${CI}px + max(var(--notchBottom), env(safe-area-inset-bottom, 0px)))` : `calc(${CI-8}px + max(var(--notchBottom), env(safe-area-inset-bottom, 0px), 8px))`), () => {
            II.removeProperty("--home-ad-anchor-clearance")
          }
        }), [CI, nI]), !cI) return null;
      const [FI, NI] = LI(HI);
      return (0, yI.jsxs)("aside", {
        className: rI()("HomeDesignAd", "HomeDesignAd-anchor", {
          HomeDesignAdHidden: !DI,
          HomeDesignAdFlush: nI
        }),
        "aria-label": "Advertisement",
        children: [!nI && (0, yI.jsx)("span", {
          className: "HomeDesignAdLabel",
          children: "Ad"
        }), (0, yI.jsx)(uI.b, {
          info: {
            adType: "leaderboard",
            adId: 3,
            adAlias: "banner_homepage"
          },
          sizeInfo: {
            maxDims: {
              width: FI,
              height: NI
            }
          },
          showing: DI,
          covered: pI,
          noFillShowBloxdAdProbability: 0
        })]
      })
    }
    var nI = iI(88),
      CI = iI(5457),
      FI = iI(7238),
      NI = iI(6638),
      AI = iI(6647),
      VI = iI(5573),
      bI = (iI(38334), iI(2243)),
      WI = iI(38342);

    function GI() {
      return (0, bI.g)(), (0, yI.jsx)("div", {
        className: "SocialMenu PartyHomeOldPage",
        children: (0, yI.jsx)("div", {
          className: "SocialMenuSide",
          children: (0, yI.jsx)(WI.b, {})
        })
      })
    }
    let jI = !1;
    const oI = new Set;

    function fI(II) {
      jI = II;
      for (const JI of oI) JI()
    }

    function sI() {
      wI.b.close(), fI(!0)
    }

    function tI() {
      fI(!1)
    }

    function SI() {
      const [II, JI] = (0, mI.useState)(jI);
      return (0, mI.useEffect)((() => {
        const II = () => {
          JI(jI)
        };
        return oI.add(II), II(), () => {
          oI.delete(II)
        }
      }), []), II
    }

    function TI() {
      var II, JI;
      const iI = SI();
      (0, mI.useLayoutEffect)((() => {
        if (iI) return gI.d.set({
          menuCoversPage: !0
        }), () => {
          gI.d.set({
            menuCoversPage: !1
          })
        }
      }), [iI]);
      const pI = !0 === (null === (II = (0, ZI.r)()) || void 0 === II ? void 0 : II.partyPageUnderPopups),
        rI = (0, wI.i)(),
        EI = (0, mI.useRef)(rI);
      return (0, mI.useEffect)((() => {
        const II = null === EI.current && null !== rI;
        EI.current = rI, iI && pI && II && tI()
      }), [iI, pI, rI]), iI ? (0, nI.createPortal)((0, yI.jsxs)("div", {
        className: "H16PartyPage",
        children: [(0, yI.jsxs)("div", {
          className: "H16PartyPageBody",
          children: [(0, VI.c)() && (0, yI.jsx)(GI, {}), !(0, VI.c)() && (0, yI.jsx)(CI.c, {
            close: tI,
            error: null,
            partyTop: (0, yI.jsx)(FI.d, {
              onPartyPage: !0
            }),
            givesWay: !pI
          })]
        }), (0, yI.jsx)(AI.c, {
          inPage: !0
        }), (0, yI.jsx)(NI.g, {
          overMenu: !0,
          onClick: tI,
          balance: !1
        })]
      }), null !== (JI = pI ? document.querySelector(".WholeAppWrapperInner") : null) && void 0 !== JI ? JI : document.body) : null
    }
    var dI = iI(2953);
    let aI = !1;
    const OI = new Set;

    function YI(II) {
      aI = II;
      for (const JI of OI) JI()
    }

    function RI() {
      YI(!1)
    }

    function QI() {
      const [II, JI] = (0, mI.useState)(aI);
      return (0, mI.useEffect)((() => {
        const II = () => {
          JI(aI)
        };
        return OI.add(II), II(), () => {
          OI.delete(II)
        }
      }), []), II
    }

    function UI() {
      const II = QI(),
        JI = (0, mI.useRef)(null);
      return (0, mI.useLayoutEffect)((() => {
        if (II) return gI.d.set({
          menuCoversPage: !0
        }), () => {
          gI.d.set({
            menuCoversPage: !1
          })
        }
      }), [II]), II ? (0, nI.createPortal)((0, yI.jsxs)("div", {
        className: "H20AlertsPage",
        children: [(0, yI.jsx)(dI.e, {
          containerRef: JI,
          anchor: null,
          close: RI
        }), (0, yI.jsx)(NI.g, {
          overMenu: !0,
          onClick: RI
        })]
      }), document.body) : null
    }
    var lI = iI(4581),
      vI = iI(4572),
      zI = iI(976),
      BI = iI(38350),
      IJ = iI(2083),
      JJ = iI(6128),
      iJ = iI(4609),
      pJ = iI(6136);
    let rJ = 0;
    var mJ = iI(453),
      EJ = iI(870),
      gJ = iI(114),
      wJ = iI(2929),
      MJ = iI(3269),
      uJ = iI(1857),
      xJ = iI(3158),
      kJ = iI(4531),
      eJ = iI(3274),
      PJ = iI(4651),
      DJ = iI(6787),
      LJ = iI(4590),
      XJ = iI(1566),
      HJ = iI(5220),
      qJ = iI(5426),
      hJ = iI(5405);
    const ZJ = 2 * Math.PI * 13;

    function KJ(II) {
      let {
        pass: JI
      } = II;
      return (0, yI.jsxs)("span", {
        className: "H1PassRing",
        role: "img",
        "aria-label": `Tier ${JI.tier}`,
        children: [(0, yI.jsxs)("svg", {
          viewBox: "0 0 32 32",
          "aria-hidden": "true",
          children: [(0, yI.jsx)("circle", {
            className: "H1PassRingTrack",
            cx: "16",
            cy: "16",
            r: 13
          }), (0, yI.jsx)("circle", {
            className: "H1PassRingFill",
            cx: "16",
            cy: "16",
            r: 13,
            strokeDasharray: `${ZJ*JI.progress} ${ZJ}`,
            transform: "rotate(-90 16 16)"
          })]
        }), (0, yI.jsx)("span", {
          className: "H1PassRingTier",
          children: JI.tier
        })]
      })
    }

    function yJ(II, JI, iI) {
      uJ.NotificationProvider.showCustomPopup({
        body: () => (0, yI.jsx)(kJ.b, {
          title: II,
          subtitle: JI,
          links: iI
        })
      })
    }
    const cJ = "mobileIos" !== EJ.siteUsed && "mobileAndroid" !== EJ.siteUsed && "crazygames" !== EJ.siteUsed && "desktopMicrosoftStore" !== EJ.siteUsed && "msnPlay" !== EJ.siteUsed;

    function nJ(II) {
      var JI, iI;
      let {
        openFriends: pI,
        goHome: rI,
        scrollToVideos: mI,
        isHomeRoot: EI,
        tablet: MI
      } = II;
      const {
        t: uI
      } = (0, XJ.D)(), {
        friends: xI,
        requests: kI,
        invites: eI
      } = (0, bI.l)(), {
        partyInformation: PI
      } = (0, xJ.n)(), {
        unreadCount: DI
      } = (0, wJ.k)(), LI = (0, eJ.C)(), {
        storeShown: XI,
        pointing: HI
      } = (0, PJ.f)(), {
        state: qI
      } = (0, DJ.C)(), hI = function() {
        var II, JI, iI;
        const pI = (0, qJ.e)(),
          rI = (0, qJ.d)();
        if (null === pI || "noSeason" === rI.status) return null;
        const mI = "loaded" === rI.status ? rI.view : null,
          EI = Date.now(),
          gI = null === mI ? EI < pI.endsAtMs : (0, hJ.s)(mI, EI);
        return {
          tier: null !== (II = null === mI || void 0 === mI ? void 0 : mI.tier) && void 0 !== II ? II : 0,
          progress: null === mI || mI.xpForNextTier <= 0 ? 0 : mI.xpIntoTier / mI.xpForNextTier,
          claimable: null !== (JI = null === mI || void 0 === mI ? void 0 : mI.claimable.length) && void 0 !== JI ? JI : 0,
          timeLeft: gI ? `${(0,HJ.d)(((null!==(iI=null===mI||void 0===mI?void 0:mI.endsAtMs)&&void 0!==iI?iI:pI.endsAtMs)-EI)/6e4).split(" ")[0]} left` : null,
          gifting: null !== pI.gifting
        }
      }(), ZI = (0, LJ.f)(), KI = (0, bI.f)(xI).length, cI = [];
      let nI;
      eI.length > 0 && cI.push({
        text: 1 === eI.length ? uI("socialBar:inviteCountShortOne") : uI("socialBar:inviteCountShort", {
          count: eI.length
        })
      }), kI.length > 0 && cI.push({
        text: 1 === kI.length ? uI("socialBar:friendRequestCountShortOne") : uI("socialBar:friendRequestCountShort", {
          count: kI.length
        })
      }), KI > 0 && cI.push({
        text: uI("socialBar:onlineFriendCountShort", {
          count: KI
        }),
        online: !0
      }), null !== hI && hI.claimable > 0 ? nI = `Claim ${hI.claimable}` : null !== hI && MI && null !== hI.timeLeft && (nI = hI.timeLeft);
      return [null === hI ? null : {
        id: "pass",
        label: "Pass",
        icon: "star",
        glyph: (0, yI.jsx)(KJ, {
          pass: hI
        }),
        badge: nI,
        railRank: 4,
        run: () => {
          (0, MJ.b)("homeStrip")
        }
      }, {
        id: "home",
        label: "Home",
        icon: "house",
        railRank: 1,
        current: EI,
        to: "/",
        run: rI
      }, gJ.featureFlags.useSocialFeatures ? {
        id: "friends",
        label: null === PI ? "Friends" : `Party (${PI.memberSocialPreviews.length+1})`,
        icon: "user-group",
        badge: null === (JI = cI.at(0)) || void 0 === JI ? void 0 : JI.text,
        badgeOnline: null === (iI = cI.at(0)) || void 0 === iI ? void 0 : iI.online,
        secondBadge: cI.at(1),
        railRank: 2,
        run: pI
      } : null, {
        id: "create",
        label: uI("general:create"),
        icon: "hammer",
        railRank: 3,
        to: "/studio"
      }, XI ? {
        id: "shop",
        label: "Shop",
        icon: "store",
        badge: null !== LI || HI ? "New" : void 0,
        railRank: 5,
        run: () => {
          (0, eJ.j)({
            mode: "self",
            source: "homeHeader"
          })
        }
      } : null, {
        id: "search",
        label: uI("general:search"),
        icon: "magnifying-glass",
        railRank: 6,
        run: () => {
          gI.d.set({
            searchOpen: !0
          })
        }
      }, {
        id: "alerts",
        label: "Alerts",
        icon: "bell",
        badge: DI > 0 ? `${DI} new` : void 0,
        railRank: null
      }, {
        id: "settings",
        label: "Settings",
        icon: "gear",
        railRank: null,
        run: () => {
          wI.b.openPage(mJ.r.SETTINGS)
        }
      }, null !== hI && hI.gifting ? {
        id: "gifting",
        label: "Gifting",
        icon: "gift",
        railRank: null,
        run: () => {
          (0, MJ.b)("homeStripGifting", "gifting")
        }
      } : null, EI && (0, DJ.j)(qI) ? {
        id: "picks",
        label: "Change picks",
        icon: "gamepad",
        railRank: null,
        run: DJ.k
      } : null, gJ.featureFlags.canUseYoutubeHomepage && EI ? {
        id: "videos",
        label: "Videos",
        icon: "video",
        railRank: null,
        run: mI
      } : null, {
        id: "socials",
        label: "Follow us",
        icon: "comment-dots",
        railRank: null,
        run: () => {
          yJ(uI("homePage:socialsPopupTitle"), uI("homePage:socialsPopupSubtitle"), mJ.Ic)
        }
      }, cJ ? {
        id: "apps",
        label: "Get the app",
        icon: "download",
        railRank: null,
        run: () => {
          yJ(uI("homePage:appsPopupTitle"), uI("homePage:appsPopupSubtitle"), mJ.E)
        }
      } : null, ZI ? {
        id: "install",
        label: uI("general:install"),
        icon: "download",
        railRank: null,
        run: () => {
          (0, LJ.d)()
        }
      } : null].filter((II => null !== II))
    }

    function CJ(II, JI) {
      return `${II<600&&JI>=II?"bar":"rail"} ${JI>500&&II>=600?"tablet":"phone"} ${II>JI?"sideways":"upright"} ${JI}`
    }

    function FJ() {
      const [II, JI, iI, pI] = (0, eI.n)(CJ).split(" ");
      return {
        bar: "bar" === II,
        tablet: "tablet" === JI,
        sideways: "sideways" === iI,
        height: Number(pI)
      }
    }

    function NJ() {
      const [II, JI] = (0, mI.useState)({
        left: 0,
        right: 0,
        bottom: 0
      });
      return [II, (0, mI.useMemo)((() => {
        const II = II => {
          let iI = null;
          return pI => {
            var rI;
            null === (rI = iI) || void 0 === rI || rI.disconnect(), iI = null, null !== pI && (iI = new ResizeObserver((() => {
              const iI = "bottom" === II ? pI.offsetHeight : pI.offsetWidth;
              JI((JI => JI[II] === iI ? JI : {
                ...JI,
                [II]: iI
              }))
            })), iI.observe(pI, {
              box: "border-box"
            }))
          }
        };
        return {
          left: II("left"),
          right: II("right"),
          bottom: II("bottom")
        }
      }), [])]
    }

    function AJ() {
      var II, JI;
      const iI = null !== (II = null === (JI = screen.orientation) || void 0 === JI ? void 0 : JI.angle) && void 0 !== II ? II : "number" === typeof window.orientation ? window.orientation : 0;
      return 90 === iI ? "left" : 270 === iI || -90 === iI ? "right" : null
    }

    function VJ() {
      const [II, JI] = (0, mI.useState)(AJ);
      return (0, mI.useEffect)((() => (0, eI.r)((() => {
        JI(AJ())
      }))), []), II
    }

    function bJ(II, JI) {
      return II.left !== II.right ? II.right > II.left ? "right" : "left" : II.left > 0 && null !== JI ? JI : "left"
    }
    var WJ = iI(1908),
      GJ = iI(1645);

    function jJ(II) {
      let {
        badge: JI
      } = II;
      return (0, yI.jsx)("span", {
        className: rI()("H1ActionBadge", {
          H1ActionBadgeOnline: !0 === JI.online
        }),
        children: JI.text
      })
    }

    function oJ(II) {
      var JI;
      let {
        action: iI,
        look: pI,
        expanded: mI,
        selected: EI = !1
      } = II;
      const gI = [];
      void 0 !== iI.badge && gI.push({
        text: iI.badge,
        online: iI.badgeOnline
      }), void 0 !== iI.secondBadge && gI.push(iI.secondBadge);
      const wI = gI.length > 1,
        MI = rI()({
          nav: "H1NavItem",
          tile: "H1Tile",
          head: "H1HeadLink"
        } [pI], `H1Action-${iI.id}`, {
          H1NavItemCurrent: EI,
          H1ActionStacked: wI
        }),
        uI = (0, yI.jsxs)(yI.Fragment, {
          children: [!wI && (0, yI.jsx)("span", {
            className: "H1ActionGlyph",
            children: null !== (JI = iI.glyph) && void 0 !== JI ? JI : (0, yI.jsx)(WJ.d, {
              name: iI.icon
            })
          }), wI && (0, yI.jsx)("span", {
            className: "H1ActionBadges",
            children: gI.map((II => (0, yI.jsx)(jJ, {
              badge: II
            }, II.text)))
          }), (0, yI.jsx)("span", {
            className: "H1ActionLabel",
            children: iI.label
          }), 1 === gI.length && (0, yI.jsx)(jJ, {
            badge: gI[0]
          })]
        });
      return void 0 !== iI.to ? (0, yI.jsx)(IJ.LinkPreserveSearch, {
        to: iI.to,
        className: MI,
        "aria-current": !0 === iI.current ? "page" : void 0,
        "data-pad-focusable": !0,
        showPress: !0,
        onClick: II => {
          var JI;
          !0 === iI.current && II.preventDefault(), null === (JI = iI.run) || void 0 === JI || JI.call(iI)
        },
        children: uI
      }) : (0, yI.jsx)("button", {
        type: "button",
        className: MI,
        "aria-expanded": mI,
        "data-pad-focusable": !0,
        ...GJ.i,
        onClick: iI.run,
        children: uI
      })
    }

    function fJ(II) {
      let {
        actions: JI,
        moreBadge: iI,
        open: pI,
        onMore: rI
      } = II;
      return (0, yI.jsxs)("nav", {
        className: "H1Nav",
        "aria-label": "Home",
        children: [JI.map((II => {
          const JI = "friends" === II.id ? "friends" === pI : void 0;
          return (0, yI.jsx)(oJ, {
            action: II,
            look: "nav",
            expanded: JI,
            selected: null === pI ? !0 === II.current : !0 === JI
          }, II.id)
        })), (0, yI.jsx)(oJ, {
          action: {
            id: "more",
            label: "More",
            icon: "ellipsis",
            badge: iI,
            railRank: null,
            run: rI
          },
          look: "nav",
          expanded: "more" === pI,
          selected: "more" === pI
        })]
      })
    }
    var sJ = iI(1653),
      tJ = iI(4599),
      SJ = iI(2926),
      TJ = iI(5445),
      dJ = iI(4774),
      aJ = iI(4789),
      OJ = iI(4260),
      YJ = iI(2771),
      RJ = iI(2008);

    function QJ(II) {
      let {
        action: JI
      } = II;
      return (0, yI.jsxs)("div", {
        className: "H1Tile H1TileAlerts",
        children: [(0, yI.jsx)(SJ.b, {
          placement: "socialBar"
        }), (0, yI.jsx)("span", {
          className: "H1ActionLabel",
          children: JI.label
        }), void 0 !== JI.badge && (0, yI.jsx)(jJ, {
          badge: {
            text: JI.badge
          }
        })]
      })
    }

    function UJ(II) {
      let {
        actions: JI,
        close: iI,
        label: pI = "More"
      } = II;
      const rI = (0, mI.useRef)(null);
      (0, sJ.m)("overlay", rI, iI);
      const EI = (0, dJ.j)(),
        gI = (0, YJ.usePurchasesAllowed)();
      return (0, yI.jsxs)("div", {
        ref: rI,
        className: "H1Sheet H1MoreSheet",
        role: "dialog",
        "aria-label": pI,
        children: [(0, yI.jsxs)("div", {
          className: "H1SheetHead",
          children: [(0, yI.jsx)(tJ.d, {}), (0, yI.jsxs)(RJ.Q, {
            className: "H1SheetClose",
            onClick: iI,
            children: [(0, yI.jsx)(WJ.d, {
              name: "xmark"
            }), (0, yI.jsx)("span", {
              children: "Close"
            })]
          })]
        }), (0, yI.jsxs)("div", {
          className: "H1SheetBody",
          children: [(0, yI.jsxs)("div", {
            className: "H1MoreProfile",
            children: [(0, yI.jsx)(TJ.c, {}), gI && null !== EI && (0, yI.jsx)(aJ.e, {
              kind: EI,
              labelKeys: (0, OJ.q)(Date.now()).socialBarKeys,
              className: "H1MoreRank",
              source: "socialBar"
            })]
          }), (0, yI.jsx)("div", {
            className: "H1Tiles",
            children: JI.map((II => "alerts" === II.id ? (0, yI.jsx)(QJ, {
              action: II
            }, II.id) : (0, yI.jsx)(oJ, {
              action: II,
              look: "tile"
            }, II.id)))
          }), (0, yI.jsxs)("footer", {
            className: "H1SheetFooter",
            children: [(0, yI.jsx)(IJ.LinkPreserveSearch, {
              to: "/terms-of-service",
              onClick: iI,
              children: "Terms of Service"
            }), (0, yI.jsx)(IJ.LinkPreserveSearch, {
              to: "/privacy-policy",
              onClick: iI,
              children: "Privacy Policy"
            })]
          })]
        })]
      })
    }
    var lJ = iI(2021),
      vJ = iI(5586),
      zJ = iI(5630),
      BJ = iI(5451),
      Ii = iI(5473),
      Ji = iI(5639),
      ii = iI(5623),
      ri = iI(5600);

    function mi() {
      wI.b.openPage(mJ.r.SOCIAL)
    }

    function Ei(II) {
      let {
        close: JI,
        children: iI
      } = II;
      const pI = (0, mI.useRef)(null);
      (0, sJ.m)("overlay", pI, JI);
      const {
        followsLeader: rI
      } = (0, xJ.n)(), {
        loading: EI,
        friends: gI,
        requests: wI,
        sameNetwork: MI
      } = (0, bI.l)(), {
        leftGame: uI,
        coPlayers: xI
      } = (0, Ji.j)(!0), kI = (0, zJ.d)(gI, MI);
      return (0, yI.jsxs)("div", {
        ref: pI,
        className: "H1Sheet H1FriendsDrawer",
        role: "dialog",
        "aria-label": "Friends",
        children: [(0, yI.jsxs)("div", {
          className: "H1SheetHead",
          children: [(0, yI.jsx)(BJ.d, {
            surface: "sidebar",
            wide: !0
          }), (0, yI.jsxs)(RJ.Q, {
            className: "H1SheetClose",
            onClick: JI,
            children: [(0, yI.jsx)(WJ.d, {
              name: "xmark"
            }), (0, yI.jsx)("span", {
              children: "Close"
            })]
          })]
        }), (0, yI.jsxs)("div", {
          className: "H1FriendsMain",
          children: [iI, (0, yI.jsxs)("div", {
            className: "H1FriendsTop",
            children: [(0, yI.jsx)(FI.d, {}), wI.length > 0 && (0, yI.jsxs)(RJ.V, {
              className: "H1FriendsRequests",
              showPress: !0,
              onClick: mi,
              analyticsClick: {
                id: "social.open_menu",
                value: "friends_header"
              },
              children: [(0, yI.jsx)(WJ.d, {
                name: "user-plus"
              }), " ", 1 === wI.length ? "1 friend request" : `${wI.length} friend requests`]
            })]
          }), (0, yI.jsxs)("div", {
            className: "H1FriendsList",
            children: [null !== uI && xI.length > 0 && (0, yI.jsx)(Ji.e, {
              leftGame: uI,
              coPlayers: xI,
              inSidebar: !0
            }), EI && (0, yI.jsx)(lJ.d, {}), !EI && MI.length > 0 && (0, yI.jsxs)("section", {
              className: "H1FriendsSection",
              children: [(0, yI.jsxs)("h3", {
                className: "H1FriendsSectionTitle",
                children: [(0, yI.jsx)(WJ.d, {
                  name: "wifi"
                }), " On your network"]
              }), (0, yI.jsx)(ii.d, {
                players: MI,
                friends: gI,
                followsLeader: rI
              })]
            }), !EI && kI.length > 0 && (0, yI.jsxs)("section", {
              className: "H1FriendsSection",
              children: [(0, yI.jsxs)("h3", {
                className: "H1FriendsSectionTitle",
                children: ["All friends (", gI.length, ")"]
              }), (0, yI.jsx)(ri.b, {
                lazyLoadedClassName: "PlayerRows",
                observerUpdateDeps: [gI, MI],
                observerRoot: "H1FriendsMain",
                children: kI.map(((II, JI) => (0, yI.jsx)(Ii.f, {
                  playerSocialPreview: II,
                  isFriend: !0,
                  hideFriendBadge: !0,
                  onFriendRemoved: II => {
                    bI.d.removeFriendFromState(II)
                  },
                  zIndex: kI.length - JI,
                  children: (0, yI.jsx)(Ii.b, {
                    friend: II,
                    followsLeader: rI,
                    analyticsSurface: "social_bar"
                  })
                }, `${II.name}_${II.isError}`)))
              })]
            })]
          }), (0, yI.jsxs)("div", {
            className: "H1FriendsFoot",
            children: [(0, yI.jsxs)(RJ.V, {
              className: "H1FriendsFootButton",
              showPress: !0,
              onClick: mi,
              analyticsClick: {
                id: "social.open_menu",
                value: "no_friends_add"
              },
              children: [(0, yI.jsx)(WJ.d, {
                name: "user-plus"
              }), " Add friend"]
            }), (0, yI.jsx)(vJ.b, {
              surface: "home_no_friends"
            })]
          })]
        })]
      })
    }
    var gi = iI(3098),
      wi = iI(4314),
      Mi = iI(6698);

    function ui(II) {
      let {
        invite: JI
      } = II;
      const {
        t: iI
      } = (0, XJ.D)();
      return (0, yI.jsxs)("li", {
        className: "H1Invite",
        children: [(0, yI.jsx)("span", {
          className: "H1InviteFace",
          children: (0, yI.jsx)(wi.e, {
            invite: JI
          })
        }), (0, yI.jsx)("span", {
          className: "H1InviteText",
          children: (0, yI.jsx)(wi.h, {
            invite: JI
          })
        }), "playRequest" === JI.destination.kind && (0, yI.jsx)("span", {
          className: "H1InviteAnswers",
          children: (0, yI.jsx)(Mi.f, {
            invite: JI,
            showKeys: !1,
            surface: "toast"
          })
        }), "playRequest" !== JI.destination.kind && (0, yI.jsx)(RJ.p, {
          className: "H1InviteJoin",
          analyticsClick: (0, gi.g)(JI, !0, "social_menu"),
          onClick: () => {
            (0, gi.d)(JI)
          },
          children: iI("general:join")
        })]
      })
    }

    function xi() {
      const {
        invites: II
      } = (0, bI.l)();
      return 0 === II.length ? null : (0, yI.jsx)("ul", {
        className: "H1Invites",
        "aria-label": "Invites",
        children: II.map((II => (0, yI.jsx)(ui, {
          invite: II
        }, II.id)))
      })
    }

    function ki(II) {
      const {
        t: JI
      } = (0, XJ.D)(), {
        friends: iI,
        requests: pI,
        invites: rI
      } = (0, bI.l)(), {
        leftGame: mI,
        coPlayers: EI
      } = (0, Ji.j)(!0);
      if (rI.length > 0) return {
        text: II ? String(rI.length) : 1 === rI.length ? JI("socialBar:inviteCountShortOne") : JI("socialBar:inviteCountShort", {
          count: rI.length
        }),
        online: !1
      };
      if (null !== mI && EI.length > 0) return {
        text: "Add players",
        online: !1
      };
      if (pI.length > 0) {
        const iI = 1 === pI.length ? JI("socialBar:friendRequestCountShortOne") : JI("socialBar:friendRequestCountShort", {
          count: pI.length
        });
        return {
          text: II ? String(pI.length) : iI,
          online: !1
        }
      }
      const gI = (0, bI.f)(iI).length;
      return gI > 0 ? {
        text: JI("socialBar:onlineFriendCountShort", {
          count: gI
        }),
        online: !0
      } : null
    }
    var ei = iI(128),
      Pi = iI(1400),
      Di = iI(134),
      Li = iI(3153),
      Xi = iI(7235),
      Hi = iI(2114),
      qi = iI(32),
      Zi = iI(3144),
      Ki = iI(7319),
      yi = iI(38380),
      ci = iI(7071),
      ni = iI(2228),
      Ci = iI(1189);

    function Fi(II, JI) {
      var iI;
      const pI = Di.d[JI];
      return II(null !== (iI = pI.variationTitle) && void 0 !== iI ? iI : pI.title)
    }

    function Ni(II) {
      var JI;
      let {
        flip: iI,
        close: pI
      } = II;
      const {
        t: EI
      } = (0, XJ.D)(), gI = (0, IJ.useNavigatePreserveSearch)(), {
        game: wI,
        flippedAt: MI
      } = iI, uI = null !== (JI = (0, yi.l)(wI)) && void 0 !== JI ? JI : [], [xI, kI] = (0, mI.useState)((() => (0, yi.o)(wI))), eI = (0, Zi.j)({
        kind: "play",
        gameNameWithVariation: xI,
        lobbyName: null
      }), PI = (0, mI.useRef)(null), [DI, LI] = (0, mI.useState)(!1);
      return (0, mI.useEffect)((() => {
        const II = window.setTimeout((() => {
          LI(!0)
        }), 250 - (performance.now() - MI));
        return () => {
          window.clearTimeout(II)
        }
      }), [MI]), (0, mI.useEffect)((() => {
        const II = () => {
          PI.current.scrollIntoView({
            block: "nearest",
            behavior: "smooth"
          })
        };
        return II(), (0, Ci.i)("(orientation: portrait)", II)
      }), []), (0, sJ.m)("overlay", PI, pI), (0, mI.useEffect)((() => (0, ni.r)(pI)), [pI]), (0, yI.jsx)("div", {
        ref: PI,
        className: rI()("H10Face", {
          H10FaceModes: uI.length > 1,
          H10FaceArming: !DI
        }),
        role: "group",
        "aria-label": Fi(EI, wI),
        children: (0, yI.jsxs)("div", {
          className: "H10FaceBody",
          children: [(0, yI.jsx)("span", {
            className: "H10FaceTitle",
            children: Fi(EI, wI)
          }), (0, yI.jsx)(RJ.p, {
            className: "H10FacePlay",
            padDefaultFocus: !0,
            disabled: eI.requested,
            analyticsClick: (0, ci.e)("tile_flip", xI),
            onClick: function() {
              DI && !(0, Zi.g)(xI, null, "game_page", !1) && ((0, Ki.e)(), gI((0, ei.d)(xI)))
            },
            children: (0, yI.jsxs)("span", {
              className: "H10FacePlayInner",
              children: [!eI.asksLeader && !eI.requested && (0, yI.jsx)(WJ.d, {
                name: "play"
              }), (0, Zi.b)(EI, eI, "general:play")]
            })
          }), (0, yI.jsxs)("div", {
            className: "H10FaceRow",
            children: [uI.length > 1 && (0, yI.jsxs)("label", {
              className: "H10FaceMode",
              children: [(0, yI.jsx)("span", {
                className: "VisuallyHidden",
                children: "Mode"
              }), (0, yI.jsx)("select", {
                value: xI,
                "data-pad-focusable": !0,
                onChange: II => {
                  const JI = II.target.value;
                  kI(JI), qi.g.setItem((0, Li.n)(JI), JI)
                },
                children: uI.map((II => (0, yI.jsx)("option", {
                  value: II,
                  children: Fi(EI, II)
                }, II)))
              }), (0, yI.jsx)(WJ.d, {
                name: "caret-down"
              })]
            }), (0, yI.jsxs)(IJ.LinkPreserveSearch, {
              to: (0, Hi.t)(xI),
              className: "H10FaceInfo",
              "data-pad-focusable": !0,
              showPress: !0,
              children: [(0, yI.jsx)(WJ.d, {
                name: "circle-info"
              }), "Info"]
            })]
          })]
        })
      })
    }

    function Ai(II) {
      var JI, iI;
      const pI = null === (JI = /^\/game\/([^/]+)$/.exec(II.pathname)) || void 0 === JI ? void 0 : JI[1];
      if (void 0 === pI) return null;
      const rI = (0, ei.g)(decodeURIComponent(pI));
      return void 0 === Di.d[rI] || Pi.b.includes(rI) || "classic_worlds" === rI || "releaseCountdown" === (null === (iI = (0, Li.k)(rI)) || void 0 === iI ? void 0 : iI.type) || (0, Xi.f)(rI) ? null : rI
    }

    function Vi(II, JI) {
      return [...II.querySelectorAll("a.AvailableGameInner")].filter((II => Ai(II) === JI)).map((II => II.closest(".GameCardContainer")))
    }

    function bi(II) {
      var JI, iI;
      let {
        page: pI,
        scrollRef: gI,
        showing: wI,
        menuCoversPage: MI,
        isHomeRoot: uI,
        isGamePage: xI,
        look: kI
      } = II;
      (0, iJ.e)(wI);
      const eI = FJ(),
        [PI, DI] = NJ(),
        LI = VJ(),
        [XI, HI] = (0, mI.useState)(null),
        {
          pathname: qI
        } = (0, EI.r)(),
        hI = (0, mI.useRef)(null),
        [ZI, KI] = (0, mI.useState)(null),
        CI = uI && wI,
        FI = function(II, JI) {
          const [iI, pI] = (0, mI.useState)(null), rI = (0, mI.useCallback)((() => {
            pI(null)
          }), []);
          return (0, mI.useLayoutEffect)((() => {
            pI((JI => {
              if (null === JI || JI.tile.isConnected || null === II) return JI;
              if (JI.page === II || !JI.page.contains(JI.tile)) return null;
              const iI = Vi(II, JI.game).at(JI.copy);
              return void 0 === iI ? null : {
                ...JI,
                tile: iI,
                page: II
              }
            }))
          }), [II]), (0, mI.useEffect)((() => {
            if (!JI || null === II) return void pI(null);
            const iI = JI => {
              if (0 !== JI.button || JI.metaKey || JI.ctrlKey || JI.shiftKey || JI.altKey || !(JI.target instanceof Element)) return;
              const iI = JI.target.closest("a.AvailableGameInner"),
                rI = null === iI || void 0 === iI ? void 0 : iI.closest(".GameCardContainer"),
                mI = iI ? Ai(iI) : null;
              rI && null !== mI && (JI.preventDefault(), pI({
                game: mI,
                tile: rI,
                copy: Vi(II, mI).indexOf(rI),
                page: II,
                flippedAt: performance.now()
              }))
            };
            return II.addEventListener("click", iI, !0), () => {
              II.removeEventListener("click", iI, !0)
            }
          }), [II, JI]), (0, mI.useEffect)((() => {
            if (null === iI) return;
            const JI = II => {
                II.target instanceof Node && iI.tile.contains(II.target) || rI()
              },
              pI = JI => {
                JI.target instanceof Element && JI.target !== II && JI.target.contains(iI.tile) && rI()
              };
            return document.addEventListener("click", JI, !0), document.addEventListener("scroll", pI, !0), () => {
              document.removeEventListener("click", JI, !0), document.removeEventListener("scroll", pI, !0)
            }
          }), [iI, rI, II]), null !== iI && iI.tile.isConnected ? (0, nI.createPortal)((0, yI.jsx)(Ni, {
            flip: iI,
            close: rI
          }, iI.flippedAt), iI.tile) : null
        }(ZI, !1 !== (null === kI || void 0 === kI ? void 0 : kI.tileFlips) && CI && !MI && null === XI),
        NI = CI && !eI.bar && !eI.tablet && !1 !== (null === kI || void 0 === kI ? void 0 : kI.documentScrolls);
      (0, mI.useLayoutEffect)((() => {
        const II = document.documentElement.classList;
        return II.toggle("H10DocumentScrolls", NI), () => {
          II.remove("H10DocumentScrolls")
        }
      }), [NI]), (0, mI.useEffect)((() => {
        HI(null), window.scrollTo(0, 0)
      }), [qI]), (0, mI.useEffect)((() => {
        !MI && wI || HI(null)
      }), [MI, wI]);
      const AI = bJ(PI, LI);
      var VI;
      ! function(II, JI) {
        let {
          railOn: iI,
          wideRail: pI,
          panelOpen: rI,
          shown: EI
        } = JI;
        (0, mI.useEffect)((() => {
          const II = document.documentElement.classList;
          return II.toggle("H1HomeShown", EI), II.toggle("H1RailOnLeft", "left" === iI), II.toggle("H1RailOnRight", "right" === iI), II.toggle("H1RailWide", pI), II.toggle("H1PanelOpen", rI), () => {
            II.remove("H1HomeShown", "H1RailOnLeft", "H1RailOnRight", "H1RailWide", "H1PanelOpen")
          }
        }), [iI, pI, rI, EI]), (0, mI.useEffect)((() => {
          const JI = II.current,
            iI = document.documentElement,
            pI = () => {
              iI.style.setProperty("--h1-under-games", `${Math.max(0,window.innerHeight-JI.getBoundingClientRect().bottom)}px`)
            },
            rI = new ResizeObserver(pI);
          return rI.observe(JI), window.addEventListener("resize", pI), () => {
            rI.disconnect(), window.removeEventListener("resize", pI), iI.style.removeProperty("--h1-under-games")
          }
        }), [II])
      }(hI, {
        railOn: eI.bar ? null : AI,
        wideRail: eI.tablet && !eI.bar,
        panelOpen: null !== XI,
        shown: wI && !MI
      }), VI = null !== XI, (0, mI.useLayoutEffect)((() => {
        if (VI) return rJ++, document.documentElement.classList.add("HomeDesignModalOpen"), () => {
          rJ--, 0 === rJ && document.documentElement.classList.remove("HomeDesignModalOpen")
        }
      }), [VI]);
      const bI = (0, mI.useCallback)((() => {
          HI(null)
        }), []),
        WI = II => {
          HI((JI => JI === II ? null : II))
        },
        GI = ki(!0 === (null === kI || void 0 === kI ? void 0 : kI.friendsBadgeCounts)),
        jI = nJ({
          isHomeRoot: uI,
          tablet: eI.tablet && !eI.bar,
          openFriends: () => {
            WI("friends")
          },
          goHome: () => {
            if (uI) {
              const II = NI ? window : ZI;
              null === II || void 0 === II || II.scrollTo({
                top: 0,
                behavior: "smooth"
              })
            }
          },
          scrollToVideos: () => {
            var II;
            null === ZI || void 0 === ZI || null === (II = ZI.querySelector(".YoutubeSubsectionHeader")) || void 0 === II || II.scrollIntoView({
              behavior: "smooth",
              block: "start"
            })
          }
        }),
        oI = () => {
          WI("more")
        },
        fI = (null !== (JI = null === kI || void 0 === kI ? void 0 : kI.mapActions(jI, oI)) && void 0 !== JI ? JI : jI).map((II => {
          if ("friends" === II.id) return {
            ...II,
            badge: null === GI || void 0 === GI ? void 0 : GI.text,
            badgeOnline: null === GI || void 0 === GI ? void 0 : GI.online,
            secondBadge: void 0
          };
          const {
            run: JI
          } = II;
          return void 0 === JI || "more" === II.id ? II : {
            ...II,
            run: () => {
              bI(), JI()
            }
          }
        })),
        sI = null !== (iI = null === kI || void 0 === kI ? void 0 : kI.inSheet) && void 0 !== iI ? iI : [],
        {
          rail: tI,
          more: SI
        } = void 0 === kI ? function(II, JI) {
          const iI = II.filter((II => null !== II.railRank)).sort(((II, JI) => II.railRank - JI.railRank)).slice(0, Math.max(0, JI - 1));
          return {
            rail: II.filter((II => iI.includes(II))),
            more: II.filter((II => !iI.includes(II)))
          }
        }(fI, function(II, JI) {
          return II.bar ? 5 : II.tablet ? Math.min(7, Math.floor((II.height - Math.max(48, JI) - 8 + 9) / 75)) : Math.min(7, Math.floor((II.height - JI - 4 + 9) / 53))
        }(eI, PI.bottom)) : {
          rail: fI.filter((II => !sI.includes(II.id))),
          more: sI.flatMap((II => fI.filter((JI => JI.id === II))))
        },
        TI = SI.some((II => void 0 !== II.badge)),
        dI = (0, mI.useCallback)((II => {
          KI(II), gI.current = null !== II && void 0 !== II ? II : void 0
        }), [gI]);
      return (0, yI.jsxs)(yI.Fragment, {
        children: [(0, yI.jsx)("div", {
          className: "HomePageBackgroundContainer"
        }), (0, yI.jsx)("div", {
          className: "H1InsetProbe H1InsetProbeLeft",
          ref: DI.left
        }), (0, yI.jsx)("div", {
          className: "H1InsetProbe H1InsetProbeRight",
          ref: DI.right
        }), (0, yI.jsx)("div", {
          className: "H1InsetProbe H1InsetProbeBottom",
          ref: DI.bottom
        }), (0, yI.jsxs)("div", {
          className: rI()("HomePageInner H1Shell H10Shell", "H1Rail" + ("left" === AI ? "Left" : "Right"), {
            H1ShellBar: eI.bar,
            H1ShellTablet: eI.tablet,
            H10DocScroll: NI,
            HomePageInnerUnderMenu: MI
          }),
          children: [void 0 === kI && (0, yI.jsx)(fJ, {
            actions: tI,
            moreBadge: TI ? "New" : void 0,
            open: XI,
            onMore: oI
          }), void 0 !== kI && (0, yI.jsx)(kI.Nav, {
            actions: tI,
            open: XI
          }), (0, yI.jsxs)("div", {
            className: "H1Column",
            children: [(0, yI.jsxs)("div", {
              ref: hI,
              className: "H10Layer",
              children: [null !== XI && (0, yI.jsx)("button", {
                type: "button",
                className: "H1Scrim",
                "aria-label": "Close",
                onClick: bI
              }), "friends" === XI && (0, yI.jsx)(Ei, {
                close: bI,
                children: (0, yI.jsx)(xi, {})
              }), "more" === XI && (0, yI.jsx)(UJ, {
                actions: SI,
                close: bI,
                label: null === kI || void 0 === kI ? void 0 : kI.sheetLabel
              })]
            }), (0, yI.jsx)("div", {
              ref: dI,
              className: NI ? "H10Page" : "HomePageInnerRight H1Scroll",
              children: (0, yI.jsxs)("div", {
                className: "HomePageInnerRightBody",
                children: [(0, yI.jsx)("main", {
                  "data-pad-initial-area": !0,
                  children: pI
                }), !xI && (0, yI.jsxs)("footer", {
                  className: "HomePageFooter",
                  ...pJ.d,
                  children: [(0, yI.jsx)(IJ.LinkPreserveSearch, {
                    to: "/terms-of-service",
                    children: "Terms of Service"
                  }), (0, yI.jsx)(IJ.LinkPreserveSearch, {
                    to: "/privacy-policy",
                    children: "Privacy Policy"
                  }), (0, yI.jsx)(JJ.b, {}), void 0 !== (null === kI || void 0 === kI ? void 0 : kI.FooterLinks) && (0, yI.jsx)(kI.FooterLinks, {})]
                })]
              })
            }, NI ? "document" : "box")]
          })]
        }), FI, (0, yI.jsx)(cI, {})]
      })
    }
    var Wi = iI(792),
      Gi = iI(1278),
      ji = iI(2066),
      oi = iI(6557),
      fi = iI(6560),
      si = iI(7128),
      ti = iI(6650),
      Si = iI(4659),
      Ti = iI(6794);

    function di() {
      var II;
      const {
        t: JI
      } = (0, XJ.D)(), {
        state: iI,
        stripAsks: pI,
        readyToReport: EI
      } = (0, DJ.C)(), wI = (0, Si.i)(), {
        partySheetShown: MI
      } = (0, gI.o)(["partySheetShown"]), [uI, xI] = (0, mI.useState)(null !== (II = null === iI || void 0 === iI ? void 0 : iI.picks) && void 0 !== II ? II : []);
      return (0, mI.useLayoutEffect)((() => {
        var II;
        pI && xI(null !== (II = null === iI || void 0 === iI ? void 0 : iI.picks) && void 0 !== II ? II : [])
      }), [pI]), (0, mI.useEffect)((() => {
        pI && EI && !wI && !MI && (0, DJ.n)()
      }), [pI, EI, wI, MI]), !pI || MI ? null : (0, yI.jsxs)("div", {
        className: "H1Chips",
        role: "group",
        "aria-label": JI("homePage:interestsTitle"),
        children: [(0, yI.jsxs)("div", {
          className: "H1ChipsScroll",
          children: [(0, yI.jsx)("span", {
            className: "H1ChipsQuestion",
            children: JI("homePage:interestsTitle")
          }), Ti.h.map((II => {
            const iI = uI.includes(II.id);
            return (0, yI.jsxs)("button", {
              type: "button",
              className: rI()("H1Chip", {
                H1ChipPicked: iI
              }),
              "aria-pressed": iI,
              "data-pad-focusable": !0,
              onClick: () => {
                xI((JI => iI ? JI.filter((JI => JI !== II.id)) : [...JI, II.id]))
              },
              children: [iI && (0, yI.jsx)(WJ.d, {
                name: "check"
              }), JI(`homePage:interest_${II.id}`)]
            }, II.id)
          }))]
        }), (0, yI.jsx)(RJ.V, {
          className: "H1ChipAction",
          onClick: () => {
            (0, DJ.t)("strip")
          },
          children: JI("homePage:interestsSkip")
        }), uI.length > 0 && (0, yI.jsx)(RJ.p, {
          className: "H1ChipAction",
          onClick: () => {
            (0, DJ.r)(uI)
          },
          children: JI("homePage:interestsDone")
        })]
      })
    }

    function ai(II) {
      let {
        games: JI
      } = II;
      return (0, yI.jsx)(yI.Fragment, {
        children: JI.map(((II, JI) => (0, yI.jsxs)("div", {
          className: "H10Continue",
          children: [(0, yI.jsx)(oi.f, {
            source: {
              type: "game",
              gameNameWithVariation: II
            },
            imageFetchPriority: "high",
            hideCcu: !0,
            entrySource: "homePageRecentlyPlayed",
            analyticsClick: (0, ci.c)("continue", JI, II)
          }), (0, yI.jsx)("span", {
            className: "H10ContinueChip",
            children: "Continue"
          })]
        }, II)))
      })
    }

    function Oi(II) {
      let {
        tilePages: JI,
        pickedForYouTiles: iI,
        asksInline: pI = !0
      } = II;
      const {
        t: rI
      } = (0, XJ.D)(), EI = function() {
        const II = [];
        for (const pI of (0, si.d)()) {
          var JI, iI;
          if ("custom" === pI.type && ji.e.isTakenDown(pI.schematicId)) continue;
          const rI = "bloxd" === pI.type ? null !== (JI = null === (iI = Di.d[pI.gameNameWithVariation]) || void 0 === iI ? void 0 : iI.recentlyPlayedAs) && void 0 !== JI ? JI : pI.gameNameWithVariation : (0, Wi.C)(pI.schematicId);
          "classic_worlds" === rI || "custom" !== pI.type && void 0 === Di.d[rI] || II.includes(rI) || II.push(rI)
        }
        return II.slice(0, 2)
      }(), gI = (0, ti.c)(), wI = (0, ti.c)(), MI = II => !EI.includes(II.key), uI = iI.length > 0;
      return (0, yI.jsxs)(fi.d.Provider, {
        value: (0, Gi.r)(),
        children: [pI && (0, yI.jsx)("div", {
          className: "H1RowHead",
          children: (0, yI.jsx)(di, {})
        }), uI && (0, yI.jsxs)("section", {
          className: "TopCustomGameList H10Section",
          children: [(0, yI.jsx)("h2", {
            className: "H10Heading",
            children: rI("homePage:interestsPickedForYou")
          }), (0, yI.jsxs)("div", {
            ref: gI,
            className: "H10Grid",
            children: [(0, yI.jsx)(ai, {
              games: EI
            }), iI.filter(MI)]
          })]
        }), (0, yI.jsxs)("section", {
          className: "TopCustomGameList H10Section",
          children: [(0, yI.jsx)("h2", {
            className: "H10Heading H10TopHeading",
            ...(0, pJ.g)(pJ.b),
            children: "Top Games"
          }), (0, yI.jsxs)("div", {
            ref: wI,
            className: "H10Grid",
            children: [!uI && (0, yI.jsx)(ai, {
              games: EI
            }), JI.map(((II, JI) => II.map(((II, iI) => {
              const pI = II.thumbnails.map((II => 0 === JI ? II : (0, mI.cloneElement)(II, {
                loadWhenNear: "card"
              })));
              return (0, yI.jsxs)(mI.Fragment, {
                children: [II.leading, uI ? pI : pI.filter(MI)]
              }, `${JI}-${iI}`)
            }))))]
          })]
        })]
      })
    }

    function Yi() {
      return null
    }
    var Ri = iI(38386);
    const Qi = "h4InterestPopupAsked";

    function Ui() {
      qi.g.setItem(Qi, !0), (0, DJ.k)(), (0, Ri.showInterestPopup)()
    }
    var li = iI(4325),
      vi = iI(1481),
      zi = iI(4541),
      Bi = iI(7136);

    function Ip(II) {
      let {
        action: JI
      } = II;
      return (0, yI.jsxs)("div", {
        className: "H1NavItem H1Action-alerts H12NavAlerts",
        children: [(0, yI.jsx)(SJ.b, {
          placement: "socialBar"
        }), (0, yI.jsx)("span", {
          className: "H1ActionLabel",
          children: JI.label
        }), void 0 !== JI.badge && (0, yI.jsx)(jJ, {
          badge: {
            text: JI.badge
          }
        })]
      })
    }

    function Jp(II) {
      var JI;
      let {
        actions: iI,
        open: pI,
        revealSelected: EI = !1
      } = II;
      const gI = (0, mI.useRef)(null),
        wI = (0, mI.useRef)(null),
        MI = (0, mI.useRef)(null),
        {
          bar: uI,
          tablet: xI
        } = FJ(),
        kI = xI && !uI,
        eI = (0, Bi.e)(wI, uI ? "x" : "y", iI.map((II => II.id)).join());
      (0, mI.useLayoutEffect)((() => {
        const II = gI.current;
        if (null === II) return;
        const JI = document.documentElement.style,
          iI = new ResizeObserver((() => {
            JI.setProperty("--h12-nav-width", `${II.offsetWidth}px`), JI.setProperty("--h12-nav-height", `${II.offsetHeight}px`)
          }));
        return iI.observe(II, {
          box: "border-box"
        }), () => {
          iI.disconnect(), JI.removeProperty("--h12-nav-width"), JI.removeProperty("--h12-nav-height")
        }
      }), []);
      const PI = (0, mI.useRef)(uI);
      (0, mI.useLayoutEffect)((() => {
        PI.current !== uI && (PI.current = uI, wI.current.scrollTo({
          left: 0,
          top: 0,
          behavior: "instant"
        }))
      }), [uI]);
      const DI = null === pI ? null === (JI = iI.find((II => !0 === II.current))) || void 0 === JI ? void 0 : JI.id : pI;
      return (0, mI.useLayoutEffect)((() => {
        const II = wI.current;
        if (!EI || void 0 === DI || null === II) return;
        const JI = II.querySelector(`.H1Action-${DI}`);
        if (null === JI) return void console.warn(`H12Nav: no item for the selected ${DI}`);
        const iI = II.getBoundingClientRect(),
          pI = JI.getBoundingClientRect();
        II.scrollTo({
          left: uI ? II.scrollLeft + pI.left - iI.left - (iI.width - pI.width) / 2 : 0,
          top: uI ? 0 : II.scrollTop + pI.top - iI.top - (iI.height - pI.height) / 2,
          behavior: MI.current === uI ? "smooth" : "instant"
        }), MI.current = uI
      }), [EI, DI, uI]), (0, mI.useLayoutEffect)((() => {
        const II = wI.current;
        if (!kI || null === II) return;
        const JI = new ResizeObserver((() => {
          const JI = Math.max(1, Math.floor((II.clientHeight - 6 + 9) / 79));
          II.style.setProperty("--h12-nav-rows", String(JI))
        }));
        return JI.observe(II), () => {
          JI.disconnect(), II.style.removeProperty("--h12-nav-rows")
        }
      }), [kI]), (0, yI.jsx)("nav", {
        ref: gI,
        className: rI()("H1Nav H12Nav", {
          H12NavMoreBefore: eI.before,
          H12NavMoreAfter: eI.after
        }),
        "aria-label": "Home",
        children: (0, yI.jsxs)("div", {
          className: "H12NavBody",
          children: [(0, yI.jsx)("div", {
            ref: wI,
            className: "H12NavScroll",
            children: iI.map((II => {
              if ("alerts" === II.id && void 0 === II.run) return (0, yI.jsx)(Ip, {
                action: II
              }, II.id);
              const JI = "friends" === II.id || "more" === II.id ? pI === II.id : void 0;
              return (0, yI.jsx)(oJ, {
                action: II,
                look: "nav",
                expanded: JI,
                selected: null === pI ? !0 === II.current : !0 === JI
              }, II.id)
            }))
          }), eI.before && (0, yI.jsx)("span", {
            className: "H12NavCue H12NavCueBefore",
            "aria-hidden": !0,
            children: (0, yI.jsx)(WJ.d, {
              name: uI ? "caret-left" : "caret-up"
            })
          }), eI.after && (0, yI.jsx)("span", {
            className: "H12NavCue H12NavCueAfter",
            "aria-hidden": !0,
            children: (0, yI.jsx)(WJ.d, {
              name: uI ? "caret-right" : "caret-down"
            })
          })]
        })
      })
    }
    const ip = {
      Nav: Jp,
      documentScrolls: !1,
      sheetLabel: "Profile"
    };

    function pp(II) {
      let {
        giftingInBar: JI = !1,
        friendsBadgeCounts: iI = !1,
        party: pI = !1,
        order: rI = [],
        inSheet: mI = [],
        ...EI
      } = II;
      const gI = function() {
          const {
            state: II
          } = (0, DJ.C)();
          return null !== II && (0, DJ.z)(II)
        }() && EI.isHomeRoot,
        wI = !FJ().bar && !JI,
        {
          userContext: MI
        } = (0, vi.b)(),
        uI = (0, yI.jsx)(li.b, {
          cosmetics: {
            ...MI.getPlayerCosmetics()
          }
        });
      return (0, yI.jsx)(bi, {
        ...EI,
        look: {
          ...ip,
          friendsBadgeCounts: iI,
          inSheet: mI,
          mapActions: (II, JI) => function(II, JI) {
            const iI = II => {
              const iI = JI.indexOf(II.id);
              return -1 === iI ? JI.length : iI
            };
            return II.map(((II, JI) => ({
              action: II,
              index: JI
            }))).sort(((II, JI) => iI(II.action) - iI(JI.action) || II.index - JI.index)).map((II => {
              let {
                action: JI
              } = II;
              return JI
            }))
          }(function(II, JI, iI) {
            let {
              canChangePicks: pI,
              stripShowsGifting: rI,
              profileGlyph: mI,
              party: EI
            } = iI;
            const gI = II.flatMap((II => {
              switch (II.id) {
                case "pass":
                case "picks":
                  return [];
                case "gifting":
                  return rI ? [] : [II];
                case "home":
                  return [{
                    ...II,
                    glyph: (0, yI.jsx)(lJ.d, {
                      loading: !1,
                      showFace: !0
                    })
                  }];
                case "shop":
                  return [{
                    ...II,
                    glyph: (0, yI.jsxs)(yI.Fragment, {
                      children: [(0, yI.jsx)(RJ.N, {}), (0, yI.jsx)(WJ.d, {
                        name: "store"
                      })]
                    })
                  }];
                case "create":
                  return [{
                    ...II,
                    icon: "star-christmas"
                  }];
                case "socials":
                  return [{
                    ...II,
                    icon: "arrow-up-right-from-square"
                  }];
                case "videos":
                  return [{
                    ...II,
                    glyph: (0, yI.jsx)(zi.d, {})
                  }];
                case "friends":
                  return EI ? [II, {
                    id: "party",
                    label: "Party",
                    icon: "party-horn",
                    railRank: null,
                    run: CI.g
                  }] : [II];
                default:
                  return [II]
              }
            }));
            if (pI) {
              const II = gI.findIndex((II => "videos" === II.id || "socials" === II.id));
              gI.splice(-1 === II ? gI.length : II, 0, {
                id: "picks",
                label: "Change picks",
                icon: "gamepad",
                railRank: null,
                run: Ui
              })
            }
            return gI.push({
              id: "more",
              label: "Profile",
              icon: "user",
              glyph: mI,
              railRank: null,
              run: JI
            }), gI
          }(II, JI, {
            canChangePicks: gI,
            stripShowsGifting: wI,
            profileGlyph: uI,
            party: pI
          }), rI)
        }
      })
    }
    var rp;
    const mp = function(II) {
        let {
          denseTablets: JI
        } = II;
        return document.documentElement.classList.add("HomeDesign-H1", "HomeDesign-H10"), document.documentElement.classList.toggle("H10DenseTablets", JI), {
          toasts: "socialAsBadge",
          slots: {
            Home: bi,
            PassStrip: Yi,
            InterestStrip: Yi,
            RecentlyPlayed: Yi,
            LeftGamePrompt: Yi,
            GameRows: Oi
          }
        }
      }({
        denseTablets: !1
      }),
      {
        PassStrip: Ep,
        ...gp
      } = null !== (rp = mp.slots) && void 0 !== rp ? rp : {},
      wp = {
        ...mp,
        slots: {
          ...gp,
          Home: pp,
          InterestStrip: function() {
            const {
              stripAsks: II
            } = (0, DJ.C)(), JI = (0, Si.i)(), {
              partySheetShown: iI
            } = (0, gI.o)(["partySheetShown"]), pI = (0, wI.e)();
            return (0, mI.useEffect)((() => {
              !II || JI || iI || pI || !0 !== qi.g.getItem(Qi) && (qi.g.setItem(Qi, !0), (0, Ri.showInterestPopup)())
            }), [II, JI, iI, pI]), null
          },
          GameRows: function(II) {
            return (0, yI.jsx)(Oi, {
              ...II,
              asksInline: !1
            })
          }
        }
      };
    var Mp = iI(1348);

    function xp(II) {
      var JI, iI, pI;
      const rI = Mp.e["tablet" === (0, KI.c)() ? "tablet" : "phone"],
        mI = II => {
          const JI = rI.indexOf(String(II.key));
          return -1 === JI ? rI.length : JI
        },
        EI = II.flat(),
        gI = EI.flatMap((II => II.thumbnails)).map(((II, JI) => ({
          tile: II,
          index: JI,
          rank: mI(II)
        }))).sort(((II, JI) => II.rank - JI.rank || II.index - JI.index)).map((II => {
          let {
            tile: JI
          } = II;
          return JI
        })),
        wI = (null !== (JI = II[0]) && void 0 !== JI ? JI : []).reduce(((II, JI) => II + JI.thumbnails.length), 0);
      return [
        [{
          leading: null !== (iI = null === (pI = EI.find((II => null !== II.leading))) || void 0 === pI ? void 0 : pI.leading) && void 0 !== iI ? iI : null,
          thumbnails: gI.slice(0, wI)
        }],
        [{
          leading: null,
          thumbnails: gI.slice(wI)
        }]
      ]
    }
    const kp = ["home", "friends", "shop", "more", "party", "search", "create", "alerts", "gifting"],
      ep = ["settings", "videos", "socials", "apps", "install", "picks"];
    document.documentElement.classList.add("HomeDesign-H12");
    const Pp = {
      ...wp,
      slots: {
        ...wp.slots,
        Home: function(II) {
          return (0, yI.jsx)(pp, {
            ...II,
            giftingInBar: !0,
            friendsBadgeCounts: !0,
            party: !0,
            order: kp,
            inSheet: ep
          })
        },
        GameRows: function(II) {
          return (0, yI.jsx)(Oi, {
            ...II,
            tilePages: xp(II.tilePages),
            asksInline: !1
          })
        }
      }
    };
    var Dp = iI(441),
      Lp = iI(4601);
    const Xp = {
        revealSelected: !1,
        navOnPages: !0,
        ccuBadge: !1
      },
      Hp = (0, mI.createContext)(Xp);

    function qp() {
      return (0, mI.useContext)(Hp)
    }

    function hp(II, JI) {
      let {
        homePaths: iI = []
      } = JI;
      return "/" === II || iI.some((JI => II.startsWith(JI)))
    }
    const Zp = ["home", "friends", "shop", "player", "party", "search", "create", "alerts", "gifting", "settings", "achievements"],
      Kp = (0, mI.createContext)(null);

    function yp(II) {
      let {
        ccu: JI
      } = II;
      return (0, yI.jsxs)(yI.Fragment, {
        children: [(0, yI.jsx)(lJ.d, {
          loading: !1,
          showFace: !0
        }), null !== JI && (0, yI.jsxs)("span", {
          className: "H16Ccu",
          children: [(0, yI.jsx)("span", {
            className: "H16CcuDot"
          }), JI]
        })]
      })
    }

    function cp(II) {
      tI(), wI.b.openPage(II)
    }

    function np() {
      tI(), wI.b.close()
    }

    function Cp(II) {
      let {
        fixed: JI
      } = II;
      const iI = function() {
          const {
            t: II
          } = (0, XJ.D)(), {
            pathname: JI
          } = (0, EI.r)(), iI = (0, wI.e)(), pI = (0, wI.i)(), rI = SI(), gI = (0, mI.useContext)(Kp), MI = FJ(), {
            userContext: uI
          } = (0, vi.b)(), xI = ki(!0), kI = qp(), {
            ccuBadge: eI,
            adjustActions: PI
          } = kI, DI = (0, Lp.m)(), LI = null === DI ? "-" : (0, Dp.A)((0, Lp.f)(DI)), XI = "/" === JI, HI = iI || rI, qI = II => pI === II && !rI, hI = nJ({
            isHomeRoot: XI,
            tablet: MI.tablet && !MI.bar,
            openFriends: () => {
              cp(mJ.r.SOCIAL)
            },
            goHome: () => {
              var II;
              XI && !HI && (null === gI || void 0 === gI || null === (II = gI.current) || void 0 === II || II.scrollTo({
                top: 0,
                behavior: "smooth"
              })), np()
            },
            scrollToVideos: () => {}
          }).flatMap((iI => {
            switch (iI.id) {
              case "home":
                return [{
                  ...iI,
                  label: "bloxd.io",
                  glyph: (0, yI.jsx)(yp, {
                    ccu: eI ? null : LI
                  }),
                  badge: eI ? LI : void 0,
                  badgeOnline: !0,
                  current: hp(JI, kI) && !HI
                }];
              case "friends":
                return [{
                  ...iI,
                  label: "Friends",
                  badge: null === xI || void 0 === xI ? void 0 : xI.text,
                  badgeOnline: null === xI || void 0 === xI ? void 0 : xI.online,
                  secondBadge: void 0,
                  current: qI(mJ.r.SOCIAL)
                }];
              case "shop":
                return [{
                  ...iI,
                  label: II("store:title"),
                  glyph: (0, yI.jsxs)(yI.Fragment, {
                    children: [(0, yI.jsx)(RJ.N, {}), (0, yI.jsx)(WJ.d, {
                      name: "store"
                    })]
                  }),
                  current: qI(mJ.r.COSMETIC_SHOP),
                  run: () => {
                    var II;
                    tI(), null === (II = iI.run) || void 0 === II || II.call(iI)
                  }
                }];
              case "create":
                return [{
                  ...iI,
                  icon: "star-christmas",
                  current: JI.startsWith("/studio") && !HI,
                  run: np
                }];
              case "settings":
                return [{
                  ...iI,
                  current: qI(mJ.r.SETTINGS),
                  run: () => {
                    cp(mJ.r.SETTINGS)
                  }
                }];
              case "search":
              case "gifting":
                return [{
                  ...iI,
                  run: () => {
                    var II;
                    np(), null === (II = iI.run) || void 0 === II || II.call(iI)
                  }
                }];
              case "alerts":
                return [iI];
              default:
                return []
            }
          }));
          hI.push({
            id: "player",
            label: "Player",
            icon: "user",
            glyph: (0, yI.jsx)(li.b, {
              cosmetics: {
                ...uI.getPlayerCosmetics()
              }
            }),
            railRank: null,
            current: qI(mJ.r.CUSTOMISATION),
            run: () => {
              cp(mJ.r.CUSTOMISATION)
            }
          }, {
            id: "party",
            label: "Party",
            icon: "party-horn",
            railRank: null,
            current: rI,
            run: sI
          }, {
            id: "achievements",
            label: "Achieve\xadments",
            icon: "trophy",
            railRank: null,
            current: qI(mJ.A),
            run: () => {
              cp(mJ.A)
            }
          });
          const ZI = Zp.flatMap((II => hI.filter((JI => JI.id === II))));
          return void 0 === PI ? ZI : PI(ZI)
        }(),
        {
          revealSelected: pI,
          navHidden: gI
        } = qp(),
        uI = void 0 !== gI && gI(),
        xI = (0, wI.e)(),
        kI = uI || !MI.b && xI,
        eI = FJ(),
        [PI, DI] = NJ(),
        LI = bJ(PI, VJ());
      if ((0, mI.useLayoutEffect)((() => {
          if (kI) return;
          const II = document.documentElement.classList;
          return II.toggle("H16NavOnBottom", eI.bar), II.toggle("H16NavOnLeft", !eI.bar && "left" === LI), II.toggle("H16NavOnRight", !eI.bar && "right" === LI), () => {
            II.remove("H16NavOnBottom", "H16NavOnLeft", "H16NavOnRight")
          }
        }), [eI.bar, LI, kI]), kI) return null;
      const XI = (0, yI.jsxs)(yI.Fragment, {
        children: [(0, yI.jsx)("div", {
          className: "H1InsetProbe H1InsetProbeLeft",
          ref: DI.left
        }), (0, yI.jsx)("div", {
          className: "H1InsetProbe H1InsetProbeRight",
          ref: DI.right
        }), (0, yI.jsx)("div", {
          className: "H1InsetProbe H1InsetProbeBottom",
          ref: DI.bottom
        }), (0, yI.jsx)(Jp, {
          actions: iI,
          open: null,
          revealSelected: pI
        })]
      });
      return JI ? (0, nI.createPortal)((0, yI.jsx)("div", {
        className: rI()("H16NavFrame", "left" === LI ? "H1RailLeft" : "H1RailRight", {
          H1ShellBar: eI.bar,
          H1ShellTablet: eI.tablet
        }),
        children: XI
      }), document.body) : XI
    }

    function Fp(II) {
      let {
        options: JI
      } = II;
      return (0, yI.jsxs)(Hp.Provider, {
        value: JI,
        children: [JI.navOnPages && (0, yI.jsx)(Cp, {
          fixed: !0
        }), (0, yI.jsx)(TI, {})]
      })
    }
    const Np = {
      Nav: function(II) {
        const {
          menuCoversPage: JI
        } = (0, gI.o)(["menuCoversPage"]), iI = qp(), {
          pathname: pI
        } = (0, EI.r)();
        return JI || !iI.navOnPages && !hp(pI, iI) ? null : (0, yI.jsx)(Cp, {
          fixed: !1
        })
      },
      documentScrolls: !1,
      sheetLabel: "Player",
      tileFlips: !1,
      mapActions: () => []
    };

    function Ap(II) {
      let {
        options: JI = Xp,
        ...iI
      } = II;
      const {
        FooterLinks: pI
      } = JI, rI = (0, mI.useMemo)((() => ({
        ...Np,
        FooterLinks: pI
      })), [pI]);
      return (0, yI.jsx)(Hp.Provider, {
        value: JI,
        children: (0, yI.jsxs)(Kp.Provider, {
          value: iI.scrollRef,
          children: [(0, yI.jsx)(bi, {
            ...iI,
            look: rI
          }), iI.menuCoversPage && JI.navOnPages && (0, yI.jsx)(Cp, {
            fixed: !0
          }), (0, yI.jsx)(TI, {})]
        })
      })
    }
    document.documentElement.classList.add("HomeDesign-H12", "HomeDesign-H14");
    const Vp = {
      ...Pp,
      slots: {
        ...Pp.slots,
        Home: Ap
      },
      closeButtons: !0,
      pageNav: function() {
        return (0, yI.jsx)(Fp, {
          options: Xp
        })
      }
    };
    document.documentElement.classList.add("HomeDesign-H16");
    const bp = {
      revealSelected: !0,
      navOnPages: !0,
      ccuBadge: !1
    };
    const Wp = {
      ...Vp,
      slots: {
        ...Vp.slots,
        Home: function(II) {
          return (0, yI.jsx)(Ap, {
            ...II,
            options: bp
          })
        }
      },
      pageNav: function() {
        return (0, yI.jsx)(Fp, {
          options: bp
        })
      }
    };
    document.documentElement.classList.add("HomeDesign-H17");
    const Gp = {
      revealSelected: !0,
      navOnPages: !1,
      ccuBadge: !1
    };
    const jp = {
      ...Wp,
      slots: {
        ...Wp.slots,
        Home: function(II) {
          return (0, yI.jsx)(Ap, {
            ...II,
            options: Gp
          })
        }
      },
      pageNav: function() {
        return (0, yI.jsx)(Fp, {
          options: Gp
        })
      }
    };
    document.documentElement.classList.add("HomeDesign-H18", "HomeDesign-H17");
    const op = {
      revealSelected: !0,
      navOnPages: !1,
      ccuBadge: !0
    };
    const fp = {
        ...jp,
        slots: {
          ...jp.slots,
          Home: function(II) {
            return (0, yI.jsx)(Ap, {
              ...II,
              options: op
            })
          }
        },
        pageNav: function() {
          return (0, yI.jsx)(Fp, {
            options: op
          })
        },
        closeToHome: function() {
          tI(), wI.b.close(), "/" !== window.location.pathname && (0, IJ.navigatePreserveSearch)("/")
        }
      },
      sp = ["home", "friends", "shop", "player", "achievements", "party", "search", "gifting", "create", "settings", "alerts"],
      tp = ["home", "friends", "shop", "player", "gifting", "achievements", "party", "search", "create", "settings", "alerts"];

    function Sp(II) {
      const {
        tablet: JI
      } = FJ(), iI = QI();
      return (JI ? tp : sp).flatMap((JI => II.filter((II => II.id === JI)).map((II => "alerts" === II.id ? {
        ...II,
        current: iI,
        run: () => {
          tI(), wI.b.close(), YI(!0)
        }
      } : {
        ...II,
        current: !0 === II.current && !iI,
        run: () => {
          var JI;
          RI(), null === (JI = II.run) || void 0 === JI || JI.call(II)
        }
      }))))
    }

    function Tp() {
      const {
        menuCoversPage: II
      } = (0, gI.o)(["menuCoversPage"]);
      return (0, mI.useLayoutEffect)((() => {
        const JI = document.documentElement.classList;
        return JI.toggle("H20MenuOnHome", II), () => {
          JI.remove("H20MenuOnHome")
        }
      }), [II]), null
    }
    var dp = iI(4528);
    document.documentElement.classList.add("HomeDesign-H19", "HomeDesign-H18", "HomeDesign-H17");
    const ap = {
      revealSelected: !0,
      navOnPages: !1,
      ccuBadge: !0,
      adjustActions: Sp,
      FooterLinks: function() {
        const {
          t: II
        } = (0, XJ.D)(), JI = (0, LJ.f)();
        return (0, yI.jsxs)(yI.Fragment, {
          children: [dp.j && (0, yI.jsx)("button", {
            type: "button",
            className: "H20FooterLink",
            onClick: () => {
              (0, dp.d)(II, JI)
            },
            children: "Get the app"
          }), (0, yI.jsx)("button", {
            type: "button",
            className: "H20FooterLink",
            onClick: () => {
              (0, dp.g)(II)
            },
            children: "Follow us"
          })]
        })
      },
      homePaths: ["/custom-games"]
    };

    function Op(II) {
      let {
        options: JI,
        ...iI
      } = II;
      return (0, yI.jsxs)(yI.Fragment, {
        children: [(0, yI.jsx)(Ap, {
          ...iI,
          options: JI
        }), (0, yI.jsx)(UI, {}), (0, yI.jsx)(Tp, {})]
      })
    }

    function Yp(II) {
      let {
        options: JI
      } = II;
      return (0, yI.jsxs)(yI.Fragment, {
        children: [(0, yI.jsx)(Fp, {
          options: JI
        }), (0, yI.jsx)(UI, {}), (0, yI.jsx)(Tp, {})]
      })
    }
    const Rp = {
      ...fp,
      slots: {
        ...fp.slots,
        Home: function(II) {
          return (0, yI.jsx)(Op, {
            ...II,
            options: ap
          })
        },
        LeftGamePrompt: void 0
      },
      pageNav: function() {
        return (0, yI.jsx)(Yp, {
          options: ap
        })
      },
      closeToHome: () => {
        var II;
        RI(), null === (II = fp.closeToHome) || void 0 === II || II.call(fp)
      },
      menusHoldHomeExtras: !0
    };

    function Qp(II) {
      const {
        t: JI
      } = (0, XJ.D)(), iI = {
        id: "socials",
        label: "Follow us",
        icon: "arrow-up-right-from-square",
        railRank: null,
        run: () => {
          tI(), RI(), wI.b.close(), (0, dp.g)(JI)
        }
      };
      return [...Sp(II), iI]
    }
    document.documentElement.classList.add("HomeDesign-H20", "HomeDesign-H19", "HomeDesign-H18", "HomeDesign-H17");
    const Up = {
      revealSelected: !0,
      navOnPages: !1,
      ccuBadge: !0,
      adjustActions: Qp,
      FooterLinks: function() {
        const {
          t: II
        } = (0, XJ.D)(), JI = (0, LJ.f)();
        return dp.j ? (0, yI.jsx)("button", {
          type: "button",
          className: "H20FooterLink",
          onClick: () => {
            (0, dp.d)(II, JI)
          },
          children: "Get the app"
        }) : null
      },
      homePaths: ["/custom-games"]
    };
    const lp = {
      ...Rp,
      slots: {
        ...Rp.slots,
        Home: function(II) {
          return (0, yI.jsx)(Op, {
            ...II,
            options: Up
          })
        }
      },
      pageNav: function() {
        return (0, yI.jsx)(Yp, {
          options: Up
        })
      }
    };
    document.documentElement.classList.add("HomeDesign-H21", "HomeDesign-H20", "HomeDesign-H19", "HomeDesign-H18", "HomeDesign-H17");
    const vp = {
        ...lp
      },
      zp = "h23BackDepth";

    function Bp(II) {
      const JI = "object" === typeof II && null !== II ? Reflect.get(II, zp) : void 0;
      return "number" === typeof JI ? JI : 0
    }
    const Ir = new class {
      constructor() {
        this.layers = [], this.dropQueued = !1, this.skipStale = !1, this.handOver = !1, this.backToHome = !1, this.closedThisTask = 0, this.onPopState = () => {
          const II = Bp(window.history.state),
            JI = this.layers.length > II;
          let iI = !1;
          for (; this.layers.length > II;) {
            var pI;
            !1 === (null === (pI = this.layers.pop()) || void 0 === pI ? void 0 : pI.close()) && (iI = !0)
          }
          iI || (this.backToHome && JI && II > 0 && II === this.layers.length ? setTimeout((() => {
            const II = window.history.state,
              JI = "object" === typeof II && null !== II ? Reflect.get(II, "idx") : void 0;
            window.history.go(-(Bp(II) + ("number" === typeof JI ? JI : 0)))
          }), 0) : this.skipStale && II > this.layers.length && window.history.go(this.layers.length - II))
        }, window.addEventListener("popstate", this.onPopState)
      }
      open(II) {
        const JI = {
            close: II
          },
          iI = this.handOver && this.closedThisTask > 0 && Bp(window.history.state) === this.layers.length + this.closedThisTask;
        this.layers.push(JI);
        const pI = {
          ...window.history.state,
          [zp]: this.layers.length
        };
        return iI ? (this.closedThisTask--, window.history.replaceState(pI, "")) : window.history.pushState(pI, ""), JI
      }
      skipStaleEntries() {
        this.skipStale = !0
      }
      handOverClosedEntries() {
        this.handOver = !0
      }
      backClosesToHome(II) {
        this.backToHome = II
      }
      closed(II) {
        const JI = this.layers.indexOf(II); - 1 !== JI && (this.layers.splice(JI, 1), this.closedThisTask++, this.dropQueued || (this.dropQueued = !0, queueMicrotask((() => {
          this.dropQueued = !1, this.closedThisTask = 0;
          const II = Bp(window.history.state) - this.layers.length;
          II > 0 && window.history.go(-II)
        }))))
      }
    };

    function Jr(II) {
      Ir.backClosesToHome(II)
    }

    function ir(II, JI) {
      const iI = (0, mI.useRef)(JI);
      iI.current = JI;
      const [pI, rI] = (0, mI.useState)(0);
      (0, mI.useEffect)((() => {
        if (!II) return;
        const JI = Ir.open((() => {
          const II = !1 !== iI.current();
          return rI((II => II + 1)), II
        }));
        return () => {
          Ir.closed(JI)
        }
      }), [II, pI])
    }

    function pr() {
      wI.b.back()
    }

    function rr() {
      gI.d.set({
        searchOpen: !1
      })
    }

    function mr() {
      const {
        menuStack: II,
        searchOpen: JI,
        gameState: iI
      } = (0, gI.o)(["menuStack", "searchOpen", "gameState"]), pI = "inGame" !== iI;
      return ir(pI && II.length > 0, pr), ir(SI(), tI), ir(QI(), RI), ir(pI && JI, rr), ir(function() {
        const [II, JI] = (0, mI.useState)(uJ.NotificationProvider.hasPopup());
        return (0, mI.useEffect)((() => {
          const II = () => {
            JI(uJ.NotificationProvider.hasPopup())
          };
          return II(), uJ.NotificationProvider.subscribePopupChanges(II)
        }), []), II
      }(), ni.m), null
    }
    document.documentElement.classList.add("HomeDesign-H22", "HomeDesign-H21", "HomeDesign-H20", "HomeDesign-H19", "HomeDesign-H18", "HomeDesign-H17");
    const Er = {
      ...vp,
      slots: {
        ...vp.slots,
        Home: function(II) {
          return (0, yI.jsxs)(yI.Fragment, {
            children: [(0, yI.jsx)(Op, {
              ...II,
              options: Up
            }), (0, yI.jsx)(mr, {})]
          })
        }
      },
      pageNav: function() {
        return (0, yI.jsxs)(yI.Fragment, {
          children: [(0, yI.jsx)(Yp, {
            options: Up
          }), (0, yI.jsx)(mr, {})]
        })
      }
    };
    document.documentElement.classList.add("HomeDesign-H23", "HomeDesign-H22", "HomeDesign-H21", "HomeDesign-H20", "HomeDesign-H19", "HomeDesign-H18", "HomeDesign-H17"), Ir.skipStaleEntries();
    const gr = {
      ...Er,
      noSidebar: !0,
      changePicks: Ui,
      searchCloseButton: !0,
      closeToHome: () => {
        var II;
        gI.d.set({
          searchOpen: !1
        }), null === (II = Er.closeToHome) || void 0 === II || II.call(Er)
      }
    };
    document.documentElement.classList.add("HomeDesign-H24", "HomeDesign-H23", "HomeDesign-H22", "HomeDesign-H21", "HomeDesign-H20", "HomeDesign-H19", "HomeDesign-H18", "HomeDesign-H17"), Ir.handOverClosedEntries(), (0, zI.b)((() => {
      (0, lI.c)() && MI.b && Promise.all([iI.e(156), iI.e(104), iI.e(159), iI.e(292), iI.e(148), iI.e(197), iI.e(290), iI.e(111), iI.e(196), iI.e(302), iI.e(289), iI.e(285), iI.e(213)]).then((() => iI(38584))).then((II => II.preloadAchievementsBody())).then((() => (0, BI.d)(vI.mb))).catch((II => {
        console.error("H25: failed to preload the achievements page", II)
      }))
    }));
    const wr = {
      ...gr,
      badgePickScrollsOnlyUnderSheet: !0
    };
    document.documentElement.classList.add("HomeDesign-H25", "HomeDesign-H24", "HomeDesign-H23", "HomeDesign-H22", "HomeDesign-H21", "HomeDesign-H20", "HomeDesign-H19", "HomeDesign-H18", "HomeDesign-H17"), Jr(!0);
    const Mr = {
      ...wr,
      pickerCloseButton: !0
    };
    document.documentElement.classList.add("HomeDesign-H26");
    const ur = {
      ...Mr
    };
    document.documentElement.classList.add("HomeDesign-H27");
    const xr = "/" === window.location.pathname;

    function kr(II) {
      const JI = window.history.state,
        iI = "object" === typeof JI && null !== JI ? Reflect.get(JI, II) : void 0;
      return "number" === typeof iI ? iI : 0
    }

    function er() {
      return kr("idx")
    }

    function Pr() {
      return kr("h23BackDepth")
    }
    const Dr = {
      ...ur,
      closeToHome: function() {
        const II = "/" === window.location.pathname,
          JI = Pr();
        gI.d.set({
          searchOpen: !1
        }), RI(), tI(), wI.b.close(), II || setTimeout((() => {
          if (xr) return void("/" !== window.location.pathname && er() > 0 && window.history.go(-er()));
          const II = "/" === window.location.pathname ? JI : Pr();
          if (II > 0) {
            const JI = window.history.state;
            window.addEventListener("popstate", (() => {
              ! function(II) {
                window.history.replaceState(II, "", `/${window.location.search}`)
              }(JI)
            }), {
              once: !0,
              capture: !0
            }), window.history.go(-II)
          } else "/" !== window.location.pathname && gI.d.get("router").navigate({
            pathname: "/",
            search: window.location.search
          }, {
            replace: !0
          })
        }), 50)
      }
    };
    document.documentElement.classList.add("HomeDesign-H28");
    const Lr = {
      ...Dr
    };
    var Xr = iI(2121),
      Hr = iI(1441);

    function qr(II) {
      let {
        options: JI
      } = II;
      const {
        t: iI
      } = (0, XJ.D)(), {
        pathname: pI
      } = (0, EI.r)(), {
        menuCoversPage: rI,
        searchOpen: wI
      } = (0, gI.o)(["menuCoversPage", "searchOpen"]), MI = !rI && !wI && hp(pI, JI);
      return (0, mI.useLayoutEffect)((() => {
        const II = document.documentElement.classList;
        return II.toggle("H31SearchBoxShown", MI), II.toggle("H31SearchOpen", wI), () => {
          II.remove("H31SearchBoxShown", "H31SearchOpen")
        }
      }), [MI, wI]), MI ? (0, yI.jsxs)("button", {
        type: "button",
        className: "H31SearchBox",
        onClick: () => {
          gI.d.set({
            searchOpen: !0
          })
        },
        children: [(0, yI.jsx)(WJ.d, {
          name: "magnifying-glass"
        }), (0, yI.jsx)("span", {
          className: "H31SearchBoxLabel",
          children: iI("general:search")
        })]
      }) : null
    }
    document.documentElement.classList.add("HomeDesign-H29", "HomeDesign-H28");
    const hr = {
      ...Up,
      navOnPages: !0,
      adjustActions: function(II) {
        const JI = Qp(II).filter((II => "search" !== II.id)).map((II => {
            const {
              run: JI
            } = II;
            return "shop" === II.id || void 0 === JI ? II : {
              ...II,
              run: () => {
                (0, Hr.h)(wI.b.stack(), mJ.r.COSMETIC_SHOP) && (0, Xr.g)(window.location.pathname) ? function(II) {
                  wI.b.closePage(mJ.r.COSMETIC_SHOP);
                  let JI = 0;
                  const iI = () => {
                    JI++, (0, Xr.g)(window.location.pathname) && JI < 60 ? requestAnimationFrame(iI) : (JI >= 60 && console.warn("H31: the Store's URL stayed after it closed"), requestAnimationFrame(II))
                  };
                  requestAnimationFrame(iI)
                }(JI) : JI()
              }
            }
          })),
          iI = JI.find((II => "settings" === II.id)),
          pI = JI.filter((II => II !== iI)),
          rI = pI.findIndex((II => "alerts" === II.id));
        return void 0 === iI || -1 === rI ? pI : [...pI.slice(0, rI + 1), iI, ...pI.slice(rI + 1)]
      },
      navHidden: function() {
        const II = (0, wI.i)(),
          JI = (0, eI.n)(kI.j);
        return II === mJ.r.CUSTOMISATION || II === mJ.r.SETTINGS && !JI
      }
    };
    const Zr = {
      ...Lr,
      slots: {
        ...Lr.slots,
        Home: function(II) {
          return (0, yI.jsxs)(yI.Fragment, {
            children: [(0, yI.jsx)(Op, {
              ...II,
              options: hr
            }), (0, yI.jsx)(mr, {}), (0, yI.jsx)(qr, {
              options: hr
            })]
          })
        }
      },
      ads: {
        anchor: "on",
        flush: !0
      },
      pageNav: function() {
        return (0, yI.jsxs)(yI.Fragment, {
          children: [(0, yI.jsx)(Yp, {
            options: hr
          }), (0, yI.jsx)(mr, {})]
        })
      }
    };
    var Kr = iI(4746);

    function yr() {
      gI.d.set({
        searchOpen: !0
      })
    }

    function cr(II) {
      let {
        options: JI,
        balance: iI = !1
      } = II;
      const {
        t: pI
      } = (0, XJ.D)(), wI = (0, YJ.usePurchasesAllowed)(), {
        pathname: MI
      } = (0, EI.r)(), {
        menuCoversPage: uI,
        searchOpen: xI
      } = (0, gI.o)(["menuCoversPage", "searchOpen"]), kI = !uI && !xI && hp(MI, JI), eI = function(II) {
        const [JI, iI] = (0, mI.useState)(null);
        return (0, mI.useLayoutEffect)((() => {
          if (!II) return void iI(null);
          let JI = 0,
            pI = 0;
          const rI = () => {
            const II = document.querySelector(".HomePage .CenteredDivMiddle > .SeasonPassStripBar");
            null !== II || ++JI >= 60 ? iI(II) : pI = requestAnimationFrame(rI)
          };
          return rI(), () => {
            cancelAnimationFrame(pI)
          }
        }), [II]), JI
      }(kI);
      return (0, mI.useLayoutEffect)((() => {
        const II = document.documentElement.classList;
        return II.toggle("H31SearchOpen", xI), () => {
          II.remove("H31SearchOpen")
        }
      }), [xI]), kI ? (0, nI.createPortal)((0, yI.jsxs)(yI.Fragment, {
        children: [iI && wI && null !== eI && (0, yI.jsx)(Kr.c, {
          source: "menuWallet",
          className: "MenuBarWallet H37StripBalance"
        }), (0, yI.jsx)("button", {
          type: "button",
          ...GJ.i,
          className: rI()("H33SearchBox", {
            H33SearchBoxCorner: null === eI
          }),
          "aria-label": pI("general:search"),
          onClick: yr,
          children: (0, yI.jsx)(WJ.d, {
            name: "magnifying-glass"
          })
        })]
      }), null !== eI && void 0 !== eI ? eI : document.body) : null
    }
    document.documentElement.classList.add("HomeDesign-H31", "HomeDesign-H29", "HomeDesign-H28");
    const nr = {
        ...Zr,
        slots: {
          ...Zr.slots,
          Home: function(II) {
            return (0, yI.jsxs)(yI.Fragment, {
              children: [(0, yI.jsx)(Op, {
                ...II,
                options: hr
              }), (0, yI.jsx)(mr, {}), (0, yI.jsx)(cr, {
                options: hr
              })]
            })
          }
        }
      },
      Cr = {
        ...hr,
        navHidden: void 0
      };

    function Fr() {
      const II = function() {
        const II = (0, wI.i)() === mJ.r.COSMETIC_SHOP,
          [JI, iI] = (0, mI.useState)(null);
        return (0, mI.useEffect)((() => {
          var JI;
          if (!II) return void iI(null);
          const pI = () => {
            iI(document.querySelector(".EverythingMenuContainer .CosmeticShopGiftToggle"))
          };
          pI();
          const rI = new MutationObserver(pI);
          return rI.observe(null !== (JI = document.querySelector(".EverythingMenuContainer")) && void 0 !== JI ? JI : document.body, {
            childList: !0,
            subtree: !0
          }), () => {
            rI.disconnect()
          }
        }), [II]), JI
      }();
      return (0, mI.useLayoutEffect)((() => {
        if (null === II) return;
        const JI = document.documentElement.classList;
        return JI.add("H35GiftRowBalanceShown"), () => {
          JI.remove("H35GiftRowBalanceShown")
        }
      }), [II]), null === II ? null : (0, nI.createPortal)((0, yI.jsx)(Kr.c, {
        source: "menuWallet",
        className: "MenuBarWallet H35GiftRowWallet"
      }), II)
    }
    document.documentElement.classList.add("HomeDesign-H33", "HomeDesign-H31", "HomeDesign-H29", "HomeDesign-H28");
    const Nr = {
        ...nr,
        slots: {
          ...nr.slots,
          Home: function(II) {
            return (0, yI.jsxs)(yI.Fragment, {
              children: [(0, yI.jsx)(Op, {
                ...II,
                options: Cr
              }), (0, yI.jsx)(mr, {}), (0, yI.jsx)(cr, {
                options: Cr
              }), (0, yI.jsx)(Fr, {})]
            })
          }
        },
        pageNav: function() {
          return (0, yI.jsxs)(yI.Fragment, {
            children: [(0, yI.jsx)(Yp, {
              options: Cr
            }), (0, yI.jsx)(mr, {}), (0, yI.jsx)(cI, {})]
          })
        },
        ads: {
          anchor: "on",
          flush: !0,
          everyPage: !0
        },
        blockPassTargetClearOfFinal: !0,
        tabbedMenusInBar: !0
      },
      Ar = {
        full: 2 / 3,
        square: 1
      };
    Jr(!1), document.documentElement.classList.add("HomeDesign-H35", "HomeDesign-H33", "HomeDesign-H31", "HomeDesign-H29", "HomeDesign-H28"),
      function(II) {
        const JI = document.documentElement.style;
        for (const [iI, pI] of Object.entries(II))
          for (const [II, rI] of Object.entries(pI)) JI.setProperty(`--home-tile-target-${iI}-${II}`, `${rI.tileWidth}px`), JI.setProperty(`--home-tile-height-per-width-${iI}-${II}`, String(Ar[rI.shape]));
        (0, ti.b)()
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
    const Vr = {
        ...Nr,
        slots: {
          ...Nr.slots,
          Home: function(II) {
            return (0, yI.jsxs)(yI.Fragment, {
              children: [(0, yI.jsx)(Op, {
                ...II,
                options: Cr
              }), (0, yI.jsx)(mr, {}), (0, yI.jsx)(cr, {
                options: Cr,
                balance: !0
              }), (0, yI.jsx)(Fr, {})]
            })
          }
        },
        balanceBesidePageX: !0,
        closeToHome: void 0,
        partyPageUnderPopups: !0,
        backOnGameAndCreatePages: !0
      },
      br = "H37"
  },
  38382: (II, JI, iI) => {
    iI.d(JI, {
      d: () => rI,
      g: () => pI
    });
    const pI = "skyblockSkills",
      rI = "skills_test_gym"
  },
  38334: () => {}
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);