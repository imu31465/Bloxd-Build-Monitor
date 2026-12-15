export const id = 46;
export const ids = [46, 251];
export const modules = {
  12636: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => SD,
      h: () => hD
    });
    var kD = FD(66),
      sD = FD(1319),
      UD = FD.n(sD),
      xD = FD(12639),
      dD = FD(4316),
      uD = FD(4323);
    const pD = new Map([
      [uD.W, () => FD.e(348).then((() => FD(44235))).then((DD => DD.default))]
    ]);
    async function zD(DD) {
      const JD = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : pD).get(DD);
      return JD ? JD().catch((JD => (console.error(`Failed to load achievement art for ${DD}`, JD), null))) : null
    }
    var jD = FD(1788),
      tD = FD(2374),
      eD = FD(1349);
    const yD = new Map;

    function hD(DD) {
      return zD(DD).then((JD => {
        if (null !== JD) {
          yD.set(DD, JD);
          for (const DD of Object.values(JD))(0, tD.f)(DD)
        }
      }))
    }

    function rD(DD) {
      var JD;
      const [FD, sD] = (0, kD.useState)(null);
      return (0, kD.useEffect)((() => {
        if (null === DD || yD.has(DD) || ! function(DD) {
            return pD.has(DD)
          }(DD)) return;
        let JD = !0;
        return zD(DD).then((FD => {
          null !== FD && (yD.set(DD, FD), JD && sD({
            scope: DD,
            art: FD
          }))
        })), () => {
          JD = !1
        }
      }), [DD]), null === DD ? null : (null === FD || void 0 === FD ? void 0 : FD.scope) === DD ? FD.art : null !== (JD = yD.get(DD)) && void 0 !== JD ? JD : null
    }
    const GD = 128;
    let BD = 0;

    function LD(DD) {
      let {
        src: JD,
        silhouette: FD
      } = DD;
      const [sD] = (0, kD.useState)((() => BD++)), [UD, xD] = (0, kD.useState)(!1);
      if (UD) return null;
      const dD = `AchievementArtOutline${sD}${FD?"Silhouette":""}`;
      return (0, eD.jsxs)("svg", {
        className: "AchievementIconArt",
        viewBox: "-8 -8 144 144",
        children: [(0, eD.jsxs)("filter", {
          id: dD,
          colorInterpolationFilters: "sRGB",
          children: [(0, eD.jsx)("feComponentTransfer", {
            in: FD ? "SourceAlpha" : "SourceGraphic",
            result: "art",
            children: (0, eD.jsx)("feFuncA", {
              type: "table",
              tableValues: "0 1 1 1"
            })
          }), (0, eD.jsx)("feMorphology", {
            in: "SourceAlpha",
            operator: "dilate",
            radius: 8,
            result: "outline"
          }), FD ? (0, eD.jsxs)(eD.Fragment, {
            children: [(0, eD.jsx)("feComposite", {
              in: "outline",
              in2: "art",
              operator: "out",
              result: "ring"
            }), (0, eD.jsx)("feComponentTransfer", {
              in: "art",
              children: (0, eD.jsx)("feFuncA", {
                type: "linear",
                slope: .55
              })
            }), (0, eD.jsx)("feComposite", {
              in2: "ring",
              operator: "over"
            })]
          }) : (0, eD.jsx)("feComposite", {
            in: "art",
            in2: "outline",
            operator: "over"
          })]
        }, dD), (0, eD.jsx)("image", {
          href: JD,
          width: GD,
          height: GD,
          filter: `url(#${dD})`,
          onError: () => {
            xD(!0)
          }
        })]
      })
    }
    const SD = (0, kD.memo)((function(DD) {
      let {
        scope: JD,
        id: FD,
        locked: kD,
        hidden: sD = !1,
        lockBadge: uD = !0,
        className: pD
      } = DD;
      const zD = rD(sD ? null : JD),
        tD = zD && Object.hasOwn(zD, FD) ? zD[FD] : null,
        yD = sD ? null : function(DD, JD) {
          var FD, kD;
          return null !== (FD = null === (kD = xD.f.getDefinition((0, dD.f)(DD, JD))) || void 0 === kD ? void 0 : kD.category) && void 0 !== FD ? FD : null
        }(JD, FD);
      return (0, eD.jsxs)("span", {
        className: UD()("AchievementIcon", yD && `AchievementTile-${yD}`, pD, {
          AchievementIconLocked: kD
        }),
        "aria-hidden": "true",
        children: [(0, eD.jsxs)("span", {
          className: "AchievementIconFace",
          children: [sD && (0, eD.jsx)("span", {
            className: "AchievementIconSecretMark",
            children: "?"
          }), null !== tD && (0, eD.jsx)(LD, {
            src: tD,
            silhouette: kD
          }, tD)]
        }), kD && uD && (0, eD.jsx)("span", {
          className: "AchievementIconLockBadge",
          children: (0, eD.jsx)(jD.e, {
            name: "lock"
          })
        })]
      })
    }))
  },
  12662: (DD, JD, FD) => {
    FD.d(JD, {
      showInterestPopup: () => pD
    });
    FD(6844);
    var kD = FD(66),
      sD = FD(1748),
      UD = FD(2458),
      xD = FD(6847),
      dD = FD(6508),
      uD = FD(1349);

    function pD() {
      var DD;
      const JD = {
        saved: !1
      };
      return sD.NotificationProvider.showCustomPopup({
        body: DD => (0, uD.jsx)(zD, {
          onSave: FD => {
            JD.saved = !0, (0, dD.r)(FD), DD()
          },
          onSkip: DD
        }),
        middleScreenPopupClassName: "InterestPopup",
        disableExitButton: !0 !== (null === (DD = (0, UD.g)()) || void 0 === DD ? void 0 : DD.pickerCloseButton),
        ignoreBackgroundPress: !0,
        onClose: () => {
          JD.saved || (0, dD.u)("popup")
        }
      })
    }

    function zD(DD) {
      let {
        onSave: JD,
        onSkip: FD
      } = DD;
      return (0, kD.useEffect)((() => {
        (0, dD.n)()
      }), []), (0, uD.jsx)(xD.c, {
        onSave: JD,
        onSkip: FD,
        padDefaultFocus: !0
      })
    }
  },
  12649: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => hD,
      g: () => GD,
      j: () => rD,
      n: () => LD,
      o: () => BD,
      p: () => SD
    });
    var kD = FD(734),
      sD = FD(409),
      UD = FD(383),
      xD = FD(12654),
      dD = FD(424);
    const uD = {
      skyblock: [xD.c]
    };
    var pD = FD(723),
      zD = FD(128),
      jD = FD(4928),
      tD = FD(27),
      eD = FD(2481),
      yD = FD(3109);
    const hD = {
      listedVariations: null,
      backgroundImage: jD.p,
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

    function rD(DD, JD, FD) {
      var kD, sD;
      const UD = zD.b[DD];
      return (0, pD.B)(UD) ? null : {
        listedVariations: LD(DD),
        backgroundImage: (0, jD.n)(DD, (0, jD.c)(UD)),
        badges: (0, eD.filterBadges)(UD.badges),
        category: UD.type,
        title: FD(UD.title),
        variationTitle: UD.variationTitle ? FD(UD.variationTitle) : null,
        description: FD(UD.description),
        ownerSocialPreviewWithoutLocation: null,
        ccu: null !== JD ? null !== (kD = JD[DD]) && void 0 !== kD ? kD : 0 : null,
        favourites: null,
        isFavourite: null,
        useRejoinLastLobbyButton: UD.useRejoinLastLobbyButton,
        showWorldsInsteadOfCustomLobbies: UD.showWorldsInsteadOfCustomLobbies,
        canCreateCustomLobbies: null === (sD = UD.canCreateCustomLobbies) || void 0 === sD || sD,
        countdownInformation: (0, yD.k)(DD)
      }
    }

    function GD(DD, JD) {
      const FD = zD.e[DD.schematicId];
      return {
        listedVariations: [],
        backgroundImage: (0, jD.f)(DD, "large"),
        badges: [],
        category: DD.gameCategory,
        title: void 0 !== (null === FD || void 0 === FD ? void 0 : FD.title) ? JD(FD.title) : DD.name,
        variationTitle: null,
        description: void 0 !== (null === FD || void 0 === FD ? void 0 : FD.description) ? JD(FD.description) : DD.description,
        ownerSocialPreviewWithoutLocation: "owner" in DD ? DD.owner : null,
        ccu: DD.ccu,
        favourites: DD.favourites,
        isFavourite: null,
        useRejoinLastLobbyButton: "persistWorld" in DD ? DD.persistWorld : null,
        showWorldsInsteadOfCustomLobbies: !1,
        canCreateCustomLobbies: !0,
        countdownInformation: null
      }
    }

    function BD(DD, JD, FD, UD) {
      var xD;
      const dD = DD => {
          const FD = (0, kD.y)(DD),
            sD = JD.find((JD => "custom" === JD.type ? JD.schematicId === FD : JD.gameNameWithVariation === DD));
          return sD ? [...sD.recentLobbies] : []
        },
        uD = (0, eD.getRecentGameNameWithVariationLobbiesKey)(DD),
        pD = null !== (xD = tD.h.getItem(uD)) && void 0 !== xD ? xD : [],
        zD = [...dD(DD), ...pD],
        jD = [];
      for (const kD of zD)(0, sD.F)(kD) && !jD.includes(kD) && jD.push(kD);
      let yD = zD;
      if (FD) {
        const DD = dD("classic_worlds"),
          JD = zD.filter((JD => !DD.includes(JD)));
        yD = [...DD, ...JD]
      }
      const hD = [],
        rD = !1 === UD ? [] : yD;
      for (const kD of rD)(0, sD.F)(kD) || hD.includes(kD) || hD.push(kD);
      return {
        recentlyPlayedPublicLobbies: jD,
        recentlyPlayedCustomLobbies: hD
      }
    }

    function LD(DD) {
      var JD, FD, kD;
      return null !== (JD = null !== (FD = (0, UD.i)() ? function(DD) {
        for (const [JD, FD] of Object.entries(uD)) {
          const kD = [JD, ...FD.map((DD => (0, dD.$b)(JD, DD)))];
          if (kD.includes(DD)) return kD
        }
        return null
      }(DD) : null) && void 0 !== FD ? FD : null === (kD = zD.b[DD]) || void 0 === kD ? void 0 : kD.listedVariations) && void 0 !== JD ? JD : null
    }

    function SD(DD) {
      var JD, FD;
      const kD = LD(DD);
      if (!kD || 0 === kD.length || kD.includes(DD)) return DD;
      const sD = tD.h.getItem((0, yD.n)(DD));
      return sD && kD.includes(sD) ? sD : null !== (JD = null === (FD = zD.b[DD]) || void 0 === FD ? void 0 : FD.defaultListedVariation) && void 0 !== JD ? JD : kD[0]
    }
  },
  12630: (DD, JD, FD) => {
    FD.r(JD), FD.d(JD, {
      default: () => cs,
      shippedHomeDesignId: () => Cs
    });
    var kD = FD(1319),
      sD = FD.n(kD),
      UD = FD(66),
      xD = FD(1952),
      dD = FD(18),
      uD = FD(1324),
      pD = FD(1331),
      zD = FD(5509),
      jD = FD(1356),
      tD = FD(1377),
      eD = FD(1127);
    const yD = 16,
      hD = {
        "320x50": [320, 50],
        "320x100": [320, 100],
        "300x250": [300, 250],
        "728x90": [728, 90],
        "160x600": [160, 600]
      };

    function rD(DD) {
      return hD[DD]
    }

    function GD(DD, JD) {
      return yD + (JD ? 16 : 0) + hD[DD][1] + 8
    }

    function BD(DD, JD, FD) {
      return hD[DD][0] + 32 + (FD ? 28 : 0) <= JD
    }

    function LD(DD, JD, FD) {
      let kD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "on";
      const sD = (0, tD.c)(JD, FD),
        UD = "off" === kD ? null : function(DD, JD, FD) {
          var kD;
          const sD = (0, tD.c)(JD, FD);
          return null !== (kD = ("tablet" === DD ? ["728x90", "320x50"] : ["320x50"]).find((DD => BD(DD, JD, !sD) && hD[DD][1] <= .2 * FD && GD(DD, sD) <= .3 * FD))) && void 0 !== kD ? kD : null
        }(DD, JD, FD);
      if (!sD) {
        const JD = "tablet" === DD ? "fitBox" : null;
        if ("railInstead" === kD && "tablet" === DD && 664 <= FD) return {
          anchor: null,
          rail: "160x600",
          inFlow: null,
          tile: "native",
          page: JD
        };
        const sD = null === UD ? 0 : GD(UD, !1);
        return {
          anchor: UD,
          rail: "tablet" === DD && 664 + sD <= FD ? "160x600" : null,
          inFlow: null,
          tile: "native",
          page: JD
        }
      }
      let xD = null;
      return "tablet" === DD && BD("728x90", JD, !1) ? xD = "728x90" : BD("320x100", JD, !1) && (xD = "320x100"), {
        anchor: UD,
        rail: null,
        inFlow: xD,
        tile: "native",
        page: null
      }
    }

    function SD(DD, JD, FD, kD, sD) {
      var UD;
      return "desktop" === DD ? "none" : null !== (UD = LD(DD, FD, kD, sD)[JD]) && void 0 !== UD ? UD : "none"
    }
    var fD = FD(2458),
      nD = FD(1261),
      qD = FD(1349);

    function ID(DD) {
      var JD, FD;
      let {
        covered: kD = !1
      } = DD;
      const yD = function() {
          const {
            hideAds: DD
          } = (0, dD.p)(["hideAds"]);
          return (0, jD.b)() && !DD
        }(),
        hD = function() {
          var DD, JD;
          const {
            menuCoversPage: FD,
            gameState: kD
          } = (0, dD.p)(["menuCoversPage", "gameState"]), sD = (0, uD.g)();
          return (pD.b && !0 === (null === (DD = (0, fD.g)()) || void 0 === DD || null === (JD = DD.ads) || void 0 === JD ? void 0 : JD.everyPage) || !sD && !FD) && ("landingPage" === kD || "studio" === kD)
        }(),
        BD = function(DD) {
          var JD, FD, kD;
          const sD = (0, nD.b)(),
            UD = null !== (JD = null === (FD = (0, fD.g)()) || void 0 === FD || null === (kD = FD.ads) || void 0 === kD ? void 0 : kD.anchor) && void 0 !== JD ? JD : "on",
            dD = (0, eD.n)(((JD, FD) => SD(sD, DD, JD, FD, UD))),
            uD = (0, eD.n)(((JD, FD) => SD(sD, DD, JD, FD, "on")));
          return "/" === (0, xD.p)().pathname ? dD : uD
        }("anchor"),
        LD = (0, eD.n)(tD.c),
        ID = yD && "none" !== BD,
        cD = !0 === (null === (JD = (0, fD.g)()) || void 0 === JD || null === (FD = JD.ads) || void 0 === FD ? void 0 : FD.flush);
      let CD = null;
      if (ID && (CD = cD ? rD(BD)[1] : GD(BD, LD)), (0, UD.useLayoutEffect)((() => {
          const DD = document.documentElement.classList;
          return DD.add("HomeDesignAnchorAd"), () => {
            DD.remove("HomeDesignAnchorAd")
          }
        }), []), (0, UD.useLayoutEffect)((() => {
          if (null === CD) return;
          const DD = document.documentElement.style;
          return DD.setProperty("--home-ad-anchor-clearance", cD ? `calc(${CD}px + max(var(--notchBottom), env(safe-area-inset-bottom, 0px)))` : `calc(${CD-8}px + max(var(--notchBottom), env(safe-area-inset-bottom, 0px), 8px))`), () => {
            DD.removeProperty("--home-ad-anchor-clearance")
          }
        }), [CD, cD]), !ID) return null;
      const [ZD, VD] = rD(BD);
      return (0, qD.jsxs)("aside", {
        className: sD()("HomeDesignAd", "HomeDesignAd-anchor", {
          HomeDesignAdHidden: !hD,
          HomeDesignAdFlush: cD
        }),
        "aria-label": "Advertisement",
        children: [!cD && (0, qD.jsx)("span", {
          className: "HomeDesignAdLabel",
          children: "Ad"
        }), (0, qD.jsx)(zD.c, {
          info: {
            adType: "leaderboard",
            adId: 3,
            adAlias: "banner_homepage"
          },
          sizeInfo: {
            maxDims: {
              width: ZD,
              height: VD
            }
          },
          showing: hD,
          covered: kD,
          noFillShowBloxdAdProbability: 0
        })]
      })
    }
    var cD = FD(84),
      CD = FD(5178),
      ZD = FD(6902),
      VD = FD(6352),
      bD = FD(2224);
    let TD = !1;
    const iD = new Set;

    function mD(DD) {
      TD = DD;
      for (const JD of iD) JD()
    }

    function KD() {
      uD.d.close(), mD(!0)
    }

    function ED() {
      mD(!1)
    }

    function YD() {
      const [DD, JD] = (0, UD.useState)(TD);
      return (0, UD.useEffect)((() => {
        const DD = () => {
          JD(TD)
        };
        return iD.add(DD), DD(), () => {
          iD.delete(DD)
        }
      }), []), DD
    }

    function MD() {
      var DD, JD;
      const FD = YD();
      (0, UD.useLayoutEffect)((() => {
        if (FD) return dD.e.set({
          menuCoversPage: !0
        }), () => {
          dD.e.set({
            menuCoversPage: !1
          })
        }
      }), [FD]);
      const kD = !0 === (null === (DD = (0, fD.g)()) || void 0 === DD ? void 0 : DD.partyPageUnderPopups),
        sD = (0, uD.n)(),
        xD = (0, UD.useRef)(sD);
      return (0, UD.useEffect)((() => {
        const DD = null === xD.current && null !== sD;
        xD.current = sD, FD && kD && DD && ED()
      }), [FD, kD, sD]), FD ? (0, cD.createPortal)((0, qD.jsxs)("div", {
        className: "H16PartyPage",
        children: [(0, qD.jsx)("div", {
          className: "H16PartyPageBody",
          children: (0, qD.jsx)(CD.c, {
            close: ED,
            error: null,
            partyTop: (0, qD.jsx)(ZD.d, {
              onPartyPage: !0
            }),
            givesWay: !kD
          })
        }), (0, qD.jsx)(bD.c, {
          inPage: !0
        }), (0, qD.jsx)(VD.g, {
          overMenu: !0,
          onClick: ED,
          balance: !1
        })]
      }), null !== (JD = kD ? document.querySelector(".WholeAppWrapperInner") : null) && void 0 !== JD ? JD : document.body) : null
    }
    var ND = FD(2949);
    let aD = !1;
    const RD = new Set;

    function HD(DD) {
      aD = DD;
      for (const JD of RD) JD()
    }

    function oD() {
      HD(!1)
    }

    function gD() {
      const [DD, JD] = (0, UD.useState)(aD);
      return (0, UD.useEffect)((() => {
        const DD = () => {
          JD(aD)
        };
        return RD.add(DD), DD(), () => {
          RD.delete(DD)
        }
      }), []), DD
    }

    function vD() {
      const DD = gD(),
        JD = (0, UD.useRef)(null);
      return (0, UD.useLayoutEffect)((() => {
        if (DD) return dD.e.set({
          menuCoversPage: !0
        }), () => {
          dD.e.set({
            menuCoversPage: !1
          })
        }
      }), [DD]), DD ? (0, cD.createPortal)((0, qD.jsxs)("div", {
        className: "H20AlertsPage",
        children: [(0, qD.jsx)(ND.b, {
          containerRef: JD,
          anchor: null,
          close: oD
        }), (0, qD.jsx)(VD.g, {
          overMenu: !0,
          onClick: oD
        })]
      }), document.body) : null
    }
    var PD = FD(4325),
      lD = FD(4323),
      OD = FD(892),
      QD = FD(12636),
      XD = FD(1942),
      wD = FD(5858),
      WD = FD(4361),
      AD = FD(5861);
    let DJ = 0;
    var JJ = FD(414),
      FJ = FD(791),
      kJ = FD(105),
      sJ = FD(2100),
      UJ = FD(2923),
      xJ = FD(3221),
      dJ = FD(1748),
      uJ = FD(3116),
      pJ = FD(4280),
      zJ = FD(2342),
      jJ = FD(4388),
      tJ = FD(6508),
      eJ = FD(4335),
      yJ = FD(1447),
      hJ = FD(4923),
      rJ = FD(5147),
      GJ = FD(5123);
    const BJ = 2 * Math.PI * 13;

    function LJ(DD) {
      let {
        pass: JD
      } = DD;
      return (0, qD.jsxs)("span", {
        className: "H1PassRing",
        role: "img",
        "aria-label": `Tier ${JD.tier}`,
        children: [(0, qD.jsxs)("svg", {
          viewBox: "0 0 32 32",
          "aria-hidden": "true",
          children: [(0, qD.jsx)("circle", {
            className: "H1PassRingTrack",
            cx: "16",
            cy: "16",
            r: 13
          }), (0, qD.jsx)("circle", {
            className: "H1PassRingFill",
            cx: "16",
            cy: "16",
            r: 13,
            strokeDasharray: `${BJ*JD.progress} ${BJ}`,
            transform: "rotate(-90 16 16)"
          })]
        }), (0, qD.jsx)("span", {
          className: "H1PassRingTier",
          children: JD.tier
        })]
      })
    }

    function SJ(DD, JD, FD) {
      dJ.NotificationProvider.showCustomPopup({
        body: () => (0, qD.jsx)(pJ.d, {
          title: DD,
          subtitle: JD,
          links: FD
        })
      })
    }
    const fJ = "mobileIos" !== FJ.siteUsed && "mobileAndroid" !== FJ.siteUsed && "crazygames" !== FJ.siteUsed && "desktopMicrosoftStore" !== FJ.siteUsed && "msnPlay" !== FJ.siteUsed;

    function nJ(DD) {
      var JD, FD;
      let {
        openFriends: kD,
        goHome: sD,
        scrollToVideos: UD,
        isHomeRoot: xD,
        tablet: pD
      } = DD;
      const {
        t: zD
      } = (0, yJ.I)(), {
        friends: jD,
        requests: tD,
        invites: eD
      } = (0, sJ.j)(), {
        partyInformation: yD
      } = (0, uJ.i)(), {
        unreadCount: hD
      } = (0, UJ.k)(), rD = (0, zJ.D)(), {
        storeShown: GD,
        pointing: BD
      } = (0, jJ.h)(), {
        state: LD
      } = (0, tJ.A)(), SD = function() {
        var DD, JD, FD;
        const kD = (0, rJ.f)(),
          sD = (0, rJ.d)();
        if (null === kD || "noSeason" === sD.status) return null;
        const UD = "loaded" === sD.status ? sD.view : null,
          xD = Date.now(),
          dD = null === UD ? xD < kD.endsAtMs : (0, GJ.o)(UD, xD);
        return {
          tier: null !== (DD = null === UD || void 0 === UD ? void 0 : UD.tier) && void 0 !== DD ? DD : 0,
          progress: null === UD || UD.xpForNextTier <= 0 ? 0 : UD.xpIntoTier / UD.xpForNextTier,
          claimable: null !== (JD = null === UD || void 0 === UD ? void 0 : UD.claimable.length) && void 0 !== JD ? JD : 0,
          timeLeft: dD ? `${(0,hJ.c)(((null!==(FD=null===UD||void 0===UD?void 0:UD.endsAtMs)&&void 0!==FD?FD:kD.endsAtMs)-xD)/6e4).split(" ")[0]} left` : null,
          gifting: null !== kD.gifting
        }
      }(), fD = (0, eJ.h)(), nD = (0, sJ.f)(jD).length, ID = [];
      let cD;
      eD.length > 0 && ID.push({
        text: 1 === eD.length ? zD("socialBar:inviteCountShortOne") : zD("socialBar:inviteCountShort", {
          count: eD.length
        })
      }), tD.length > 0 && ID.push({
        text: 1 === tD.length ? zD("socialBar:friendRequestCountShortOne") : zD("socialBar:friendRequestCountShort", {
          count: tD.length
        })
      }), nD > 0 && ID.push({
        text: zD("socialBar:onlineFriendCountShort", {
          count: nD
        }),
        online: !0
      }), null !== SD && SD.claimable > 0 ? cD = `Claim ${SD.claimable}` : null !== SD && pD && null !== SD.timeLeft && (cD = SD.timeLeft);
      return [null === SD ? null : {
        id: "pass",
        label: "Pass",
        icon: "star",
        glyph: (0, qD.jsx)(LJ, {
          pass: SD
        }),
        badge: cD,
        railRank: 4,
        run: () => {
          (0, xJ.c)("homeStrip")
        }
      }, {
        id: "home",
        label: "Home",
        icon: "house",
        railRank: 1,
        current: xD,
        to: "/",
        run: sD
      }, kJ.featureFlags.useSocialFeatures ? {
        id: "friends",
        label: null === yD ? "Friends" : `Party (${yD.memberSocialPreviews.length+1})`,
        icon: "user-group",
        badge: null === (JD = ID.at(0)) || void 0 === JD ? void 0 : JD.text,
        badgeOnline: null === (FD = ID.at(0)) || void 0 === FD ? void 0 : FD.online,
        secondBadge: ID.at(1),
        railRank: 2,
        run: kD
      } : null, {
        id: "create",
        label: zD("general:create"),
        icon: "hammer",
        railRank: 3,
        to: "/studio"
      }, GD ? {
        id: "shop",
        label: "Shop",
        icon: "store",
        badge: null !== rD || BD ? "New" : void 0,
        railRank: 5,
        run: () => {
          (0, zJ.m)({
            mode: "self",
            source: "homeHeader"
          })
        }
      } : null, {
        id: "search",
        label: zD("general:search"),
        icon: "magnifying-glass",
        railRank: 6,
        run: () => {
          dD.e.set({
            searchOpen: !0
          })
        }
      }, {
        id: "alerts",
        label: "Alerts",
        icon: "bell",
        badge: hD > 0 ? `${hD} new` : void 0,
        railRank: null
      }, {
        id: "settings",
        label: "Settings",
        icon: "gear",
        railRank: null,
        run: () => {
          uD.d.openPage(JJ.n.SETTINGS)
        }
      }, null !== SD && SD.gifting ? {
        id: "gifting",
        label: "Gifting",
        icon: "gift",
        railRank: null,
        run: () => {
          (0, xJ.c)("homeStripGifting", "gifting")
        }
      } : null, xD && (0, tJ.h)(LD) ? {
        id: "picks",
        label: "Change picks",
        icon: "gamepad",
        railRank: null,
        run: tJ.j
      } : null, kJ.featureFlags.canUseYoutubeHomepage && xD ? {
        id: "videos",
        label: "Videos",
        icon: "video",
        railRank: null,
        run: UD
      } : null, {
        id: "socials",
        label: "Follow us",
        icon: "comment-dots",
        railRank: null,
        run: () => {
          SJ(zD("homePage:socialsPopupTitle"), zD("homePage:socialsPopupSubtitle"), JJ.kc)
        }
      }, fJ ? {
        id: "apps",
        label: "Get the app",
        icon: "download",
        railRank: null,
        run: () => {
          SJ(zD("homePage:appsPopupTitle"), zD("homePage:appsPopupSubtitle"), JJ.y)
        }
      } : null, fD ? {
        id: "install",
        label: zD("general:install"),
        icon: "download",
        railRank: null,
        run: () => {
          (0, eJ.e)()
        }
      } : null].filter((DD => null !== DD))
    }

    function qJ(DD, JD) {
      return `${DD<600&&JD>=DD?"bar":"rail"} ${JD>500&&DD>=600?"tablet":"phone"} ${DD>JD?"sideways":"upright"} ${JD}`
    }

    function IJ() {
      const [DD, JD, FD, kD] = (0, eD.n)(qJ).split(" ");
      return {
        bar: "bar" === DD,
        tablet: "tablet" === JD,
        sideways: "sideways" === FD,
        height: Number(kD)
      }
    }

    function cJ() {
      const [DD, JD] = (0, UD.useState)({
        left: 0,
        right: 0,
        bottom: 0
      });
      return [DD, (0, UD.useMemo)((() => {
        const DD = DD => {
          let FD = null;
          return kD => {
            var sD;
            null === (sD = FD) || void 0 === sD || sD.disconnect(), FD = null, null !== kD && (FD = new ResizeObserver((() => {
              const FD = "bottom" === DD ? kD.offsetHeight : kD.offsetWidth;
              JD((JD => JD[DD] === FD ? JD : {
                ...JD,
                [DD]: FD
              }))
            })), FD.observe(kD, {
              box: "border-box"
            }))
          }
        };
        return {
          left: DD("left"),
          right: DD("right"),
          bottom: DD("bottom")
        }
      }), [])]
    }

    function CJ() {
      var DD, JD;
      const FD = null !== (DD = null === (JD = screen.orientation) || void 0 === JD ? void 0 : JD.angle) && void 0 !== DD ? DD : "number" === typeof window.orientation ? window.orientation : 0;
      return 90 === FD ? "left" : 270 === FD || -90 === FD ? "right" : null
    }

    function ZJ() {
      const [DD, JD] = (0, UD.useState)(CJ);
      return (0, UD.useEffect)((() => (0, eD.r)((() => {
        JD(CJ())
      }))), []), DD
    }

    function VJ(DD, JD) {
      return DD.left !== DD.right ? DD.right > DD.left ? "right" : "left" : DD.left > 0 && null !== JD ? JD : "left"
    }
    var bJ = FD(1788),
      TJ = FD(1534);

    function iJ(DD) {
      let {
        badge: JD
      } = DD;
      return (0, qD.jsx)("span", {
        className: sD()("H1ActionBadge", {
          H1ActionBadgeOnline: !0 === JD.online
        }),
        children: JD.text
      })
    }

    function mJ(DD) {
      var JD;
      let {
        action: FD,
        look: kD,
        expanded: UD,
        selected: xD = !1
      } = DD;
      const dD = [];
      void 0 !== FD.badge && dD.push({
        text: FD.badge,
        online: FD.badgeOnline
      }), void 0 !== FD.secondBadge && dD.push(FD.secondBadge);
      const uD = dD.length > 1,
        pD = sD()({
          nav: "H1NavItem",
          tile: "H1Tile",
          head: "H1HeadLink"
        } [kD], `H1Action-${FD.id}`, {
          H1NavItemCurrent: xD,
          H1ActionStacked: uD
        }),
        zD = (0, qD.jsxs)(qD.Fragment, {
          children: [!uD && (0, qD.jsx)("span", {
            className: "H1ActionGlyph",
            children: null !== (JD = FD.glyph) && void 0 !== JD ? JD : (0, qD.jsx)(bJ.e, {
              name: FD.icon
            })
          }), uD && (0, qD.jsx)("span", {
            className: "H1ActionBadges",
            children: dD.map((DD => (0, qD.jsx)(iJ, {
              badge: DD
            }, DD.text)))
          }), (0, qD.jsx)("span", {
            className: "H1ActionLabel",
            children: FD.label
          }), 1 === dD.length && (0, qD.jsx)(iJ, {
            badge: dD[0]
          })]
        });
      return void 0 !== FD.to ? (0, qD.jsx)(XD.LinkPreserveSearch, {
        to: FD.to,
        className: pD,
        "aria-current": !0 === FD.current ? "page" : void 0,
        "data-pad-focusable": !0,
        showPress: !0,
        onClick: DD => {
          var JD;
          !0 === FD.current && DD.preventDefault(), null === (JD = FD.run) || void 0 === JD || JD.call(FD)
        },
        children: zD
      }) : (0, qD.jsx)("button", {
        type: "button",
        className: pD,
        "aria-expanded": UD,
        "data-pad-focusable": !0,
        ...TJ.g,
        onClick: FD.run,
        children: zD
      })
    }

    function KJ(DD) {
      let {
        actions: JD,
        moreBadge: FD,
        open: kD,
        onMore: sD
      } = DD;
      return (0, qD.jsxs)("nav", {
        className: "H1Nav",
        "aria-label": "Home",
        children: [JD.map((DD => {
          const JD = "friends" === DD.id ? "friends" === kD : void 0;
          return (0, qD.jsx)(mJ, {
            action: DD,
            look: "nav",
            expanded: JD,
            selected: null === kD ? !0 === DD.current : !0 === JD
          }, DD.id)
        })), (0, qD.jsx)(mJ, {
          action: {
            id: "more",
            label: "More",
            icon: "ellipsis",
            badge: FD,
            railRank: null,
            run: sD
          },
          look: "nav",
          expanded: "more" === kD,
          selected: "more" === kD
        })]
      })
    }
    var EJ = FD(1536),
      YJ = FD(4342),
      MJ = FD(2919),
      NJ = FD(5165),
      aJ = FD(4476),
      RJ = FD(4488),
      HJ = FD(4084),
      oJ = FD(2227),
      gJ = FD(1862);

    function vJ(DD) {
      let {
        action: JD
      } = DD;
      return (0, qD.jsxs)("div", {
        className: "H1Tile H1TileAlerts",
        children: [(0, qD.jsx)(MJ.c, {
          placement: "socialBar"
        }), (0, qD.jsx)("span", {
          className: "H1ActionLabel",
          children: JD.label
        }), void 0 !== JD.badge && (0, qD.jsx)(iJ, {
          badge: {
            text: JD.badge
          }
        })]
      })
    }

    function PJ(DD) {
      let {
        actions: JD,
        close: FD,
        label: kD = "More"
      } = DD;
      const sD = (0, UD.useRef)(null);
      (0, EJ.o)("overlay", sD, FD);
      const xD = (0, aJ.k)(),
        dD = (0, oJ.usePurchasesAllowed)();
      return (0, qD.jsxs)("div", {
        ref: sD,
        className: "H1Sheet H1MoreSheet",
        role: "dialog",
        "aria-label": kD,
        children: [(0, qD.jsxs)("div", {
          className: "H1SheetHead",
          children: [(0, qD.jsx)(YJ.b, {}), (0, qD.jsxs)(gJ.S, {
            className: "H1SheetClose",
            onClick: FD,
            children: [(0, qD.jsx)(bJ.e, {
              name: "xmark"
            }), (0, qD.jsx)("span", {
              children: "Close"
            })]
          })]
        }), (0, qD.jsxs)("div", {
          className: "H1SheetBody",
          children: [(0, qD.jsxs)("div", {
            className: "H1MoreProfile",
            children: [(0, qD.jsx)(NJ.e, {}), dD && null !== xD && (0, qD.jsx)(RJ.b, {
              kind: xD,
              labelKeys: (0, HJ.o)(Date.now()).socialBarKeys,
              className: "H1MoreRank",
              source: "socialBar"
            })]
          }), (0, qD.jsx)("div", {
            className: "H1Tiles",
            children: JD.map((DD => "alerts" === DD.id ? (0, qD.jsx)(vJ, {
              action: DD
            }, DD.id) : (0, qD.jsx)(mJ, {
              action: DD,
              look: "tile"
            }, DD.id)))
          }), (0, qD.jsxs)("footer", {
            className: "H1SheetFooter",
            children: [(0, qD.jsx)(XD.LinkPreserveSearch, {
              to: "/terms-of-service",
              onClick: FD,
              children: "Terms of Service"
            }), (0, qD.jsx)(XD.LinkPreserveSearch, {
              to: "/privacy-policy",
              onClick: FD,
              children: "Privacy Policy"
            })]
          })]
        })]
      })
    }
    var lJ = FD(1875),
      OJ = FD(5316),
      QJ = FD(5364),
      XJ = FD(5172),
      wJ = FD(5189),
      WJ = FD(5372),
      AJ = FD(5361),
      DF = FD(5333);

    function JF() {
      uD.d.openPage(JJ.n.SOCIAL)
    }

    function FF(DD) {
      let {
        close: JD,
        children: FD
      } = DD;
      const kD = (0, UD.useRef)(null);
      (0, EJ.o)("overlay", kD, JD);
      const {
        followsLeader: sD
      } = (0, uJ.i)(), {
        loading: xD,
        friends: dD,
        requests: uD,
        sameNetwork: pD
      } = (0, sJ.j)(), {
        leftGame: zD,
        coPlayers: jD
      } = (0, WJ.i)(!0), tD = (0, QJ.c)(dD, pD);
      return (0, qD.jsxs)("div", {
        ref: kD,
        className: "H1Sheet H1FriendsDrawer",
        role: "dialog",
        "aria-label": "Friends",
        children: [(0, qD.jsxs)("div", {
          className: "H1SheetHead",
          children: [(0, qD.jsx)(XJ.e, {
            surface: "sidebar",
            wide: !0
          }), (0, qD.jsxs)(gJ.S, {
            className: "H1SheetClose",
            onClick: JD,
            children: [(0, qD.jsx)(bJ.e, {
              name: "xmark"
            }), (0, qD.jsx)("span", {
              children: "Close"
            })]
          })]
        }), (0, qD.jsxs)("div", {
          className: "H1FriendsMain",
          children: [FD, (0, qD.jsxs)("div", {
            className: "H1FriendsTop",
            children: [(0, qD.jsx)(ZD.d, {}), uD.length > 0 && (0, qD.jsxs)(gJ.X, {
              className: "H1FriendsRequests",
              showPress: !0,
              onClick: JF,
              analyticsClick: {
                id: "social.open_menu",
                value: "friends_header"
              },
              children: [(0, qD.jsx)(bJ.e, {
                name: "user-plus"
              }), " ", 1 === uD.length ? "1 friend request" : `${uD.length} friend requests`]
            })]
          }), (0, qD.jsxs)("div", {
            className: "H1FriendsList",
            children: [null !== zD && jD.length > 0 && (0, qD.jsx)(WJ.g, {
              leftGame: zD,
              coPlayers: jD,
              inSidebar: !0
            }), xD && (0, qD.jsx)(lJ.c, {}), !xD && pD.length > 0 && (0, qD.jsxs)("section", {
              className: "H1FriendsSection",
              children: [(0, qD.jsxs)("h3", {
                className: "H1FriendsSectionTitle",
                children: [(0, qD.jsx)(bJ.e, {
                  name: "wifi"
                }), " On your network"]
              }), (0, qD.jsx)(AJ.c, {
                players: pD,
                friends: dD,
                followsLeader: sD
              })]
            }), !xD && tD.length > 0 && (0, qD.jsxs)("section", {
              className: "H1FriendsSection",
              children: [(0, qD.jsxs)("h3", {
                className: "H1FriendsSectionTitle",
                children: ["All friends (", dD.length, ")"]
              }), (0, qD.jsx)(DF.e, {
                lazyLoadedClassName: "PlayerRows",
                observerUpdateDeps: [dD, pD],
                observerRoot: "H1FriendsMain",
                children: tD.map(((DD, JD) => (0, qD.jsx)(wJ.f, {
                  playerSocialPreview: DD,
                  isFriend: !0,
                  hideFriendBadge: !0,
                  onFriendRemoved: DD => {
                    sJ.c.removeFriendFromState(DD)
                  },
                  zIndex: tD.length - JD,
                  children: (0, qD.jsx)(wJ.c, {
                    friend: DD,
                    followsLeader: sD,
                    analyticsSurface: "social_bar"
                  })
                }, `${DD.name}_${DD.isError}`)))
              })]
            })]
          }), (0, qD.jsxs)("div", {
            className: "H1FriendsFoot",
            children: [(0, qD.jsxs)(gJ.X, {
              className: "H1FriendsFootButton",
              showPress: !0,
              onClick: JF,
              analyticsClick: {
                id: "social.open_menu",
                value: "no_friends_add"
              },
              children: [(0, qD.jsx)(bJ.e, {
                name: "user-plus"
              }), " Add friend"]
            }), (0, qD.jsx)(OJ.c, {
              surface: "home_no_friends"
            })]
          })]
        })]
      })
    }
    var kF = FD(3069),
      sF = FD(4100),
      UF = FD(6413);

    function xF(DD) {
      let {
        invite: JD
      } = DD;
      const {
        t: FD
      } = (0, yJ.I)();
      return (0, qD.jsxs)("li", {
        className: "H1Invite",
        children: [(0, qD.jsx)("span", {
          className: "H1InviteFace",
          children: (0, qD.jsx)(sF.e, {
            invite: JD
          })
        }), (0, qD.jsx)("span", {
          className: "H1InviteText",
          children: (0, qD.jsx)(sF.h, {
            invite: JD
          })
        }), "playRequest" === JD.destination.kind && (0, qD.jsx)("span", {
          className: "H1InviteAnswers",
          children: (0, qD.jsx)(UF.h, {
            invite: JD,
            showKeys: !1,
            surface: "toast"
          })
        }), "playRequest" !== JD.destination.kind && (0, qD.jsx)(gJ.q, {
          className: "H1InviteJoin",
          analyticsClick: (0, kF.k)(JD, !0, "social_menu"),
          onClick: () => {
            (0, kF.i)(JD)
          },
          children: FD("general:join")
        })]
      })
    }

    function dF() {
      const {
        invites: DD
      } = (0, sJ.j)();
      return 0 === DD.length ? null : (0, qD.jsx)("ul", {
        className: "H1Invites",
        "aria-label": "Invites",
        children: DD.map((DD => (0, qD.jsx)(xF, {
          invite: DD
        }, DD.id)))
      })
    }

    function uF(DD) {
      const {
        t: JD
      } = (0, yJ.I)(), {
        friends: FD,
        requests: kD,
        invites: sD
      } = (0, sJ.j)(), {
        leftGame: UD,
        coPlayers: xD
      } = (0, WJ.i)(!0);
      if (sD.length > 0) return {
        text: DD ? String(sD.length) : 1 === sD.length ? JD("socialBar:inviteCountShortOne") : JD("socialBar:inviteCountShort", {
          count: sD.length
        }),
        online: !1
      };
      if (null !== UD && xD.length > 0) return {
        text: "Add players",
        online: !1
      };
      if (kD.length > 0) {
        const FD = 1 === kD.length ? JD("socialBar:friendRequestCountShortOne") : JD("socialBar:friendRequestCountShort", {
          count: kD.length
        });
        return {
          text: DD ? String(kD.length) : FD,
          online: !1
        }
      }
      const dD = (0, sJ.f)(FD).length;
      return dD > 0 ? {
        text: JD("socialBar:onlineFriendCountShort", {
          count: dD
        }),
        online: !0
      } : null
    }
    var pF = FD(123),
      zF = FD(1301),
      jF = FD(128),
      tF = FD(3109),
      eF = FD(6897),
      yF = FD(1972),
      hF = FD(27),
      rF = FD(3100),
      GF = FD(6976),
      BF = FD(12649),
      LF = FD(6736),
      SF = FD(2088),
      fF = FD(1129);

    function nF(DD, JD) {
      var FD;
      const kD = jF.b[JD];
      return DD(null !== (FD = kD.variationTitle) && void 0 !== FD ? FD : kD.title)
    }

    function qF(DD) {
      var JD;
      let {
        flip: FD,
        close: kD
      } = DD;
      const {
        t: xD
      } = (0, yJ.I)(), dD = (0, XD.useNavigatePreserveSearch)(), {
        game: uD,
        flippedAt: pD
      } = FD, zD = null !== (JD = (0, BF.n)(uD)) && void 0 !== JD ? JD : [], [jD, tD] = (0, UD.useState)((() => (0, BF.p)(uD))), eD = (0, rF.k)({
        kind: "play",
        gameNameWithVariation: jD,
        lobbyName: null
      }), yD = (0, UD.useRef)(null), [hD, rD] = (0, UD.useState)(!1);
      return (0, UD.useEffect)((() => {
        const DD = window.setTimeout((() => {
          rD(!0)
        }), 250 - (performance.now() - pD));
        return () => {
          window.clearTimeout(DD)
        }
      }), [pD]), (0, UD.useEffect)((() => {
        const DD = () => {
          yD.current.scrollIntoView({
            block: "nearest",
            behavior: "smooth"
          })
        };
        return DD(), (0, fF.i)("(orientation: portrait)", DD)
      }), []), (0, EJ.o)("overlay", yD, kD), (0, UD.useEffect)((() => (0, SF.q)(kD)), [kD]), (0, qD.jsx)("div", {
        ref: yD,
        className: sD()("H10Face", {
          H10FaceModes: zD.length > 1,
          H10FaceArming: !hD
        }),
        role: "group",
        "aria-label": nF(xD, uD),
        children: (0, qD.jsxs)("div", {
          className: "H10FaceBody",
          children: [(0, qD.jsx)("span", {
            className: "H10FaceTitle",
            children: nF(xD, uD)
          }), (0, qD.jsx)(gJ.q, {
            className: "H10FacePlay",
            padDefaultFocus: !0,
            disabled: eD.requested,
            analyticsClick: (0, LF.i)("tile_flip", jD),
            onClick: function() {
              hD && !(0, rF.i)(jD, null, "game_page", !1) && ((0, GF.c)(), dD((0, pF.c)(jD)))
            },
            children: (0, qD.jsxs)("span", {
              className: "H10FacePlayInner",
              children: [!eD.asksLeader && !eD.requested && (0, qD.jsx)(bJ.e, {
                name: "play"
              }), (0, rF.b)(xD, eD, "general:play")]
            })
          }), (0, qD.jsxs)("div", {
            className: "H10FaceRow",
            children: [zD.length > 1 && (0, qD.jsxs)("label", {
              className: "H10FaceMode",
              children: [(0, qD.jsx)("span", {
                className: "VisuallyHidden",
                children: "Mode"
              }), (0, qD.jsx)("select", {
                value: jD,
                "data-pad-focusable": !0,
                onChange: DD => {
                  const JD = DD.target.value;
                  tD(JD), hF.h.setItem((0, tF.n)(JD), JD)
                },
                children: zD.map((DD => (0, qD.jsx)("option", {
                  value: DD,
                  children: nF(xD, DD)
                }, DD)))
              }), (0, qD.jsx)(bJ.e, {
                name: "caret-down"
              })]
            }), (0, qD.jsxs)(XD.LinkPreserveSearch, {
              to: (0, yF.t)(jD),
              className: "H10FaceInfo",
              "data-pad-focusable": !0,
              showPress: !0,
              children: [(0, qD.jsx)(bJ.e, {
                name: "circle-info"
              }), "Info"]
            })]
          })]
        })
      })
    }

    function IF(DD) {
      var JD, FD;
      const kD = null === (JD = /^\/game\/([^/]+)$/.exec(DD.pathname)) || void 0 === JD ? void 0 : JD[1];
      if (void 0 === kD) return null;
      const sD = (0, pF.m)(decodeURIComponent(kD));
      return void 0 === jF.b[sD] || zF.c.includes(sD) || "classic_worlds" === sD || "releaseCountdown" === (null === (FD = (0, tF.k)(sD)) || void 0 === FD ? void 0 : FD.type) || (0, eF.h)(sD) ? null : sD
    }

    function cF(DD, JD) {
      return [...DD.querySelectorAll("a.AvailableGameInner")].filter((DD => IF(DD) === JD)).map((DD => DD.closest(".GameCardContainer")))
    }

    function CF(DD) {
      var JD, FD;
      let {
        page: kD,
        scrollRef: dD,
        showing: uD,
        menuCoversPage: pD,
        isHomeRoot: zD,
        isGamePage: jD,
        look: tD
      } = DD;
      (0, WD.e)(uD);
      const eD = IJ(),
        [yD, hD] = cJ(),
        rD = ZJ(),
        [GD, BD] = (0, UD.useState)(null),
        {
          pathname: LD
        } = (0, xD.p)(),
        SD = (0, UD.useRef)(null),
        [fD, nD] = (0, UD.useState)(null),
        CD = zD && uD,
        ZD = function(DD, JD) {
          const [FD, kD] = (0, UD.useState)(null), sD = (0, UD.useCallback)((() => {
            kD(null)
          }), []);
          return (0, UD.useLayoutEffect)((() => {
            kD((JD => {
              if (null === JD || JD.tile.isConnected || null === DD) return JD;
              if (JD.page === DD || !JD.page.contains(JD.tile)) return null;
              const FD = cF(DD, JD.game).at(JD.copy);
              return void 0 === FD ? null : {
                ...JD,
                tile: FD,
                page: DD
              }
            }))
          }), [DD]), (0, UD.useEffect)((() => {
            if (!JD || null === DD) return void kD(null);
            const FD = JD => {
              if (0 !== JD.button || JD.metaKey || JD.ctrlKey || JD.shiftKey || JD.altKey || !(JD.target instanceof Element)) return;
              const FD = JD.target.closest("a.AvailableGameInner"),
                sD = null === FD || void 0 === FD ? void 0 : FD.closest(".GameCardContainer"),
                UD = FD ? IF(FD) : null;
              sD && null !== UD && (JD.preventDefault(), kD({
                game: UD,
                tile: sD,
                copy: cF(DD, UD).indexOf(sD),
                page: DD,
                flippedAt: performance.now()
              }))
            };
            return DD.addEventListener("click", FD, !0), () => {
              DD.removeEventListener("click", FD, !0)
            }
          }), [DD, JD]), (0, UD.useEffect)((() => {
            if (null === FD) return;
            const JD = DD => {
                DD.target instanceof Node && FD.tile.contains(DD.target) || sD()
              },
              kD = JD => {
                JD.target instanceof Element && JD.target !== DD && JD.target.contains(FD.tile) && sD()
              };
            return document.addEventListener("click", JD, !0), document.addEventListener("scroll", kD, !0), () => {
              document.removeEventListener("click", JD, !0), document.removeEventListener("scroll", kD, !0)
            }
          }), [FD, sD, DD]), null !== FD && FD.tile.isConnected ? (0, cD.createPortal)((0, qD.jsx)(qF, {
            flip: FD,
            close: sD
          }, FD.flippedAt), FD.tile) : null
        }(fD, !1 !== (null === tD || void 0 === tD ? void 0 : tD.tileFlips) && CD && !pD && null === GD),
        VD = CD && !eD.bar && !eD.tablet && !1 !== (null === tD || void 0 === tD ? void 0 : tD.documentScrolls);
      (0, UD.useLayoutEffect)((() => {
        const DD = document.documentElement.classList;
        return DD.toggle("H10DocumentScrolls", VD), () => {
          DD.remove("H10DocumentScrolls")
        }
      }), [VD]), (0, UD.useEffect)((() => {
        BD(null), window.scrollTo(0, 0)
      }), [LD]), (0, UD.useEffect)((() => {
        !pD && uD || BD(null)
      }), [pD, uD]);
      const bD = VJ(yD, rD);
      var TD;
      ! function(DD, JD) {
        let {
          railOn: FD,
          wideRail: kD,
          panelOpen: sD,
          shown: xD
        } = JD;
        (0, UD.useEffect)((() => {
          const DD = document.documentElement.classList;
          return DD.toggle("H1HomeShown", xD), DD.toggle("H1RailOnLeft", "left" === FD), DD.toggle("H1RailOnRight", "right" === FD), DD.toggle("H1RailWide", kD), DD.toggle("H1PanelOpen", sD), () => {
            DD.remove("H1HomeShown", "H1RailOnLeft", "H1RailOnRight", "H1RailWide", "H1PanelOpen")
          }
        }), [FD, kD, sD, xD]), (0, UD.useEffect)((() => {
          const JD = DD.current,
            FD = document.documentElement,
            kD = () => {
              FD.style.setProperty("--h1-under-games", `${Math.max(0,window.innerHeight-JD.getBoundingClientRect().bottom)}px`)
            },
            sD = new ResizeObserver(kD);
          return sD.observe(JD), window.addEventListener("resize", kD), () => {
            sD.disconnect(), window.removeEventListener("resize", kD), FD.style.removeProperty("--h1-under-games")
          }
        }), [DD])
      }(SD, {
        railOn: eD.bar ? null : bD,
        wideRail: eD.tablet && !eD.bar,
        panelOpen: null !== GD,
        shown: uD && !pD
      }), TD = null !== GD, (0, UD.useLayoutEffect)((() => {
        if (TD) return DJ++, document.documentElement.classList.add("HomeDesignModalOpen"), () => {
          DJ--, 0 === DJ && document.documentElement.classList.remove("HomeDesignModalOpen")
        }
      }), [TD]);
      const iD = (0, UD.useCallback)((() => {
          BD(null)
        }), []),
        mD = DD => {
          BD((JD => JD === DD ? null : DD))
        },
        KD = uF(!0 === (null === tD || void 0 === tD ? void 0 : tD.friendsBadgeCounts)),
        ED = nJ({
          isHomeRoot: zD,
          tablet: eD.tablet && !eD.bar,
          openFriends: () => {
            mD("friends")
          },
          goHome: () => {
            if (zD) {
              const DD = VD ? window : fD;
              null === DD || void 0 === DD || DD.scrollTo({
                top: 0,
                behavior: "smooth"
              })
            }
          },
          scrollToVideos: () => {
            var DD;
            null === fD || void 0 === fD || null === (DD = fD.querySelector(".YoutubeSubsectionHeader")) || void 0 === DD || DD.scrollIntoView({
              behavior: "smooth",
              block: "start"
            })
          }
        }),
        YD = () => {
          mD("more")
        },
        MD = (null !== (JD = null === tD || void 0 === tD ? void 0 : tD.mapActions(ED, YD)) && void 0 !== JD ? JD : ED).map((DD => {
          if ("friends" === DD.id) return {
            ...DD,
            badge: null === KD || void 0 === KD ? void 0 : KD.text,
            badgeOnline: null === KD || void 0 === KD ? void 0 : KD.online,
            secondBadge: void 0
          };
          const {
            run: JD
          } = DD;
          return void 0 === JD || "more" === DD.id ? DD : {
            ...DD,
            run: () => {
              iD(), JD()
            }
          }
        })),
        ND = null !== (FD = null === tD || void 0 === tD ? void 0 : tD.inSheet) && void 0 !== FD ? FD : [],
        {
          rail: aD,
          more: RD
        } = void 0 === tD ? function(DD, JD) {
          const FD = DD.filter((DD => null !== DD.railRank)).sort(((DD, JD) => DD.railRank - JD.railRank)).slice(0, Math.max(0, JD - 1));
          return {
            rail: DD.filter((DD => FD.includes(DD))),
            more: DD.filter((DD => !FD.includes(DD)))
          }
        }(MD, function(DD, JD) {
          return DD.bar ? 5 : DD.tablet ? Math.min(7, Math.floor((DD.height - Math.max(48, JD) - 8 + 9) / 75)) : Math.min(7, Math.floor((DD.height - JD - 4 + 9) / 53))
        }(eD, yD.bottom)) : {
          rail: MD.filter((DD => !ND.includes(DD.id))),
          more: ND.flatMap((DD => MD.filter((JD => JD.id === DD))))
        },
        HD = RD.some((DD => void 0 !== DD.badge)),
        oD = (0, UD.useCallback)((DD => {
          nD(DD), dD.current = null !== DD && void 0 !== DD ? DD : void 0
        }), [dD]);
      return (0, qD.jsxs)(qD.Fragment, {
        children: [(0, qD.jsx)("div", {
          className: "HomePageBackgroundContainer"
        }), (0, qD.jsx)("div", {
          className: "H1InsetProbe H1InsetProbeLeft",
          ref: hD.left
        }), (0, qD.jsx)("div", {
          className: "H1InsetProbe H1InsetProbeRight",
          ref: hD.right
        }), (0, qD.jsx)("div", {
          className: "H1InsetProbe H1InsetProbeBottom",
          ref: hD.bottom
        }), (0, qD.jsxs)("div", {
          className: sD()("HomePageInner H1Shell H10Shell", "H1Rail" + ("left" === bD ? "Left" : "Right"), {
            H1ShellBar: eD.bar,
            H1ShellTablet: eD.tablet,
            H10DocScroll: VD,
            HomePageInnerUnderMenu: pD
          }),
          children: [void 0 === tD && (0, qD.jsx)(KJ, {
            actions: aD,
            moreBadge: HD ? "New" : void 0,
            open: GD,
            onMore: YD
          }), void 0 !== tD && (0, qD.jsx)(tD.Nav, {
            actions: aD,
            open: GD
          }), (0, qD.jsxs)("div", {
            className: "H1Column",
            children: [(0, qD.jsxs)("div", {
              ref: SD,
              className: "H10Layer",
              children: [null !== GD && (0, qD.jsx)("button", {
                type: "button",
                className: "H1Scrim",
                "aria-label": "Close",
                onClick: iD
              }), "friends" === GD && (0, qD.jsx)(FF, {
                close: iD,
                children: (0, qD.jsx)(dF, {})
              }), "more" === GD && (0, qD.jsx)(PJ, {
                actions: RD,
                close: iD,
                label: null === tD || void 0 === tD ? void 0 : tD.sheetLabel
              })]
            }), (0, qD.jsx)("div", {
              ref: oD,
              className: VD ? "H10Page" : "HomePageInnerRight H1Scroll",
              children: (0, qD.jsxs)("div", {
                className: "HomePageInnerRightBody",
                children: [(0, qD.jsx)("main", {
                  "data-pad-initial-area": !0,
                  children: kD
                }), !jD && (0, qD.jsxs)("footer", {
                  className: "HomePageFooter",
                  ...AD.g,
                  children: [(0, qD.jsx)(XD.LinkPreserveSearch, {
                    to: "/terms-of-service",
                    children: "Terms of Service"
                  }), (0, qD.jsx)(XD.LinkPreserveSearch, {
                    to: "/privacy-policy",
                    children: "Privacy Policy"
                  }), (0, qD.jsx)(wD.c, {}), void 0 !== (null === tD || void 0 === tD ? void 0 : tD.FooterLinks) && (0, qD.jsx)(tD.FooterLinks, {})]
                })]
              })
            }, VD ? "document" : "box")]
          })]
        }), ZD, (0, qD.jsx)(ID, {})]
      })
    }
    var ZF = FD(734),
      VF = FD(1207),
      bF = FD(1927),
      TF = FD(6275),
      iF = FD(6281),
      mF = FD(6789),
      KF = FD(4396),
      EF = FD(6512);

    function YF() {
      var DD;
      const {
        t: JD
      } = (0, yJ.I)(), {
        state: FD,
        stripAsks: kD,
        readyToReport: xD
      } = (0, tJ.A)(), uD = (0, KF.j)(), {
        partySheetShown: pD
      } = (0, dD.p)(["partySheetShown"]), [zD, jD] = (0, UD.useState)(null !== (DD = null === FD || void 0 === FD ? void 0 : FD.picks) && void 0 !== DD ? DD : []);
      return (0, UD.useLayoutEffect)((() => {
        var DD;
        kD && jD(null !== (DD = null === FD || void 0 === FD ? void 0 : FD.picks) && void 0 !== DD ? DD : [])
      }), [kD]), (0, UD.useEffect)((() => {
        kD && xD && !uD && !pD && (0, tJ.n)()
      }), [kD, xD, uD, pD]), !kD || pD ? null : (0, qD.jsxs)("div", {
        className: "H1Chips",
        role: "group",
        "aria-label": JD("homePage:interestsTitle"),
        children: [(0, qD.jsxs)("div", {
          className: "H1ChipsScroll",
          children: [(0, qD.jsx)("span", {
            className: "H1ChipsQuestion",
            children: JD("homePage:interestsTitle")
          }), EF.g.map((DD => {
            const FD = zD.includes(DD.id);
            return (0, qD.jsxs)("button", {
              type: "button",
              className: sD()("H1Chip", {
                H1ChipPicked: FD
              }),
              "aria-pressed": FD,
              "data-pad-focusable": !0,
              onClick: () => {
                jD((JD => FD ? JD.filter((JD => JD !== DD.id)) : [...JD, DD.id]))
              },
              children: [FD && (0, qD.jsx)(bJ.e, {
                name: "check"
              }), JD(`homePage:interest_${DD.id}`)]
            }, DD.id)
          }))]
        }), (0, qD.jsx)(gJ.X, {
          className: "H1ChipAction",
          onClick: () => {
            (0, tJ.u)("strip")
          },
          children: JD("homePage:interestsSkip")
        }), zD.length > 0 && (0, qD.jsx)(gJ.q, {
          className: "H1ChipAction",
          onClick: () => {
            (0, tJ.r)(zD)
          },
          children: JD("homePage:interestsDone")
        })]
      })
    }

    function MF(DD) {
      let {
        games: JD
      } = DD;
      return (0, qD.jsx)(qD.Fragment, {
        children: JD.map(((DD, JD) => (0, qD.jsxs)("div", {
          className: "H10Continue",
          children: [(0, qD.jsx)(TF.h, {
            source: {
              type: "game",
              gameNameWithVariation: DD
            },
            imageFetchPriority: "high",
            hideCcu: !0,
            entrySource: "homePageRecentlyPlayed",
            analyticsClick: (0, LF.e)("continue", JD, DD)
          }), (0, qD.jsx)("span", {
            className: "H10ContinueChip",
            children: "Continue"
          })]
        }, DD)))
      })
    }

    function NF(DD) {
      let {
        tilePages: JD,
        pickedForYouTiles: FD,
        asksInline: kD = !0
      } = DD;
      const {
        t: sD
      } = (0, yJ.I)(), xD = function() {
        const DD = [];
        for (const kD of (0, mF.g)()) {
          var JD, FD;
          if ("custom" === kD.type && bF.b.isTakenDown(kD.schematicId)) continue;
          const sD = "bloxd" === kD.type ? null !== (JD = null === (FD = jF.b[kD.gameNameWithVariation]) || void 0 === FD ? void 0 : FD.recentlyPlayedAs) && void 0 !== JD ? JD : kD.gameNameWithVariation : (0, ZF.D)(kD.schematicId);
          "classic_worlds" === sD || "custom" !== kD.type && void 0 === jF.b[sD] || DD.includes(sD) || DD.push(sD)
        }
        return DD.slice(0, 2)
      }(), dD = DD => !xD.includes(DD.key), uD = FD.length > 0;
      return (0, qD.jsxs)(iF.d.Provider, {
        value: (0, VF.w)(),
        children: [kD && (0, qD.jsx)("div", {
          className: "H1RowHead",
          children: (0, qD.jsx)(YF, {})
        }), uD && (0, qD.jsxs)("section", {
          className: "TopCustomGameList H10Section",
          children: [(0, qD.jsx)("h2", {
            className: "H10Heading",
            children: sD("homePage:interestsPickedForYou")
          }), (0, qD.jsxs)("div", {
            className: "H10Grid",
            children: [(0, qD.jsx)(MF, {
              games: xD
            }), FD.filter(dD)]
          })]
        }), (0, qD.jsxs)("section", {
          className: "TopCustomGameList H10Section",
          children: [(0, qD.jsx)("h2", {
            className: "H10Heading H10TopHeading",
            ...(0, AD.i)(AD.c),
            children: "Top Games"
          }), (0, qD.jsxs)("div", {
            className: "H10Grid",
            children: [!uD && (0, qD.jsx)(MF, {
              games: xD
            }), JD.map(((DD, JD) => DD.map(((DD, FD) => {
              const kD = DD.thumbnails.map((DD => 0 === JD ? DD : (0, UD.cloneElement)(DD, {
                loadWhenNear: "card"
              })));
              return (0, qD.jsxs)(UD.Fragment, {
                children: [DD.leading, uD ? kD : kD.filter(dD)]
              }, `${JD}-${FD}`)
            }))))]
          })]
        })]
      })
    }

    function aF() {
      return null
    }
    var RF = FD(12662);
    const HF = "h4InterestPopupAsked";

    function oF() {
      hF.h.setItem(HF, !0), (0, tJ.j)(), (0, RF.showInterestPopup)()
    }
    var gF = FD(4108),
      vF = FD(1385),
      PF = FD(4292),
      lF = FD(6797);

    function OF(DD) {
      let {
        action: JD
      } = DD;
      return (0, qD.jsxs)("div", {
        className: "H1NavItem H1Action-alerts H12NavAlerts",
        children: [(0, qD.jsx)(MJ.c, {
          placement: "socialBar"
        }), (0, qD.jsx)("span", {
          className: "H1ActionLabel",
          children: JD.label
        }), void 0 !== JD.badge && (0, qD.jsx)(iJ, {
          badge: {
            text: JD.badge
          }
        })]
      })
    }

    function QF(DD) {
      var JD;
      let {
        actions: FD,
        open: kD,
        revealSelected: xD = !1
      } = DD;
      const dD = (0, UD.useRef)(null),
        uD = (0, UD.useRef)(null),
        pD = (0, UD.useRef)(!1),
        {
          bar: zD,
          tablet: jD
        } = IJ(),
        tD = jD && !zD,
        eD = (0, lF.f)(uD, zD ? "x" : "y", FD.map((DD => DD.id)).join());
      (0, UD.useLayoutEffect)((() => {
        const DD = dD.current;
        if (null === DD) return;
        const JD = document.documentElement.style,
          FD = new ResizeObserver((() => {
            JD.setProperty("--h12-nav-width", `${DD.offsetWidth}px`), JD.setProperty("--h12-nav-height", `${DD.offsetHeight}px`)
          }));
        return FD.observe(DD, {
          box: "border-box"
        }), () => {
          FD.disconnect(), JD.removeProperty("--h12-nav-width"), JD.removeProperty("--h12-nav-height")
        }
      }), []);
      const yD = null === kD ? null === (JD = FD.find((DD => !0 === DD.current))) || void 0 === JD ? void 0 : JD.id : kD;
      return (0, UD.useLayoutEffect)((() => {
        const DD = uD.current;
        if (!xD || void 0 === yD || null === DD) return;
        const JD = DD.querySelector(`.H1Action-${yD}`);
        if (null === JD) return void console.warn(`H12Nav: no item for the selected ${yD}`);
        const FD = DD.getBoundingClientRect(),
          kD = JD.getBoundingClientRect();
        DD.scrollTo({
          left: zD ? DD.scrollLeft + kD.left - FD.left - (FD.width - kD.width) / 2 : 0,
          top: zD ? 0 : DD.scrollTop + kD.top - FD.top - (FD.height - kD.height) / 2,
          behavior: pD.current ? "smooth" : "instant"
        }), pD.current = !0
      }), [xD, yD, zD]), (0, UD.useLayoutEffect)((() => {
        const DD = uD.current;
        if (!tD || null === DD) return;
        const JD = new ResizeObserver((() => {
          const JD = Math.max(1, Math.floor((DD.clientHeight - 6 + 9) / 79));
          DD.style.setProperty("--h12-nav-rows", String(JD))
        }));
        return JD.observe(DD), () => {
          JD.disconnect(), DD.style.removeProperty("--h12-nav-rows")
        }
      }), [tD]), (0, qD.jsx)("nav", {
        ref: dD,
        className: sD()("H1Nav H12Nav", {
          H12NavMoreBefore: eD.before,
          H12NavMoreAfter: eD.after
        }),
        "aria-label": "Home",
        children: (0, qD.jsxs)("div", {
          className: "H12NavBody",
          children: [(0, qD.jsx)("div", {
            ref: uD,
            className: "H12NavScroll",
            children: FD.map((DD => {
              if ("alerts" === DD.id && void 0 === DD.run) return (0, qD.jsx)(OF, {
                action: DD
              }, DD.id);
              const JD = "friends" === DD.id || "more" === DD.id ? kD === DD.id : void 0;
              return (0, qD.jsx)(mJ, {
                action: DD,
                look: "nav",
                expanded: JD,
                selected: null === kD ? !0 === DD.current : !0 === JD
              }, DD.id)
            }))
          }), eD.before && (0, qD.jsx)("span", {
            className: "H12NavCue H12NavCueBefore",
            "aria-hidden": !0,
            children: (0, qD.jsx)(bJ.e, {
              name: zD ? "caret-left" : "caret-up"
            })
          }), eD.after && (0, qD.jsx)("span", {
            className: "H12NavCue H12NavCueAfter",
            "aria-hidden": !0,
            children: (0, qD.jsx)(bJ.e, {
              name: zD ? "caret-right" : "caret-down"
            })
          })]
        })
      })
    }
    const XF = {
      Nav: QF,
      documentScrolls: !1,
      sheetLabel: "Profile"
    };

    function wF(DD) {
      let {
        giftingInBar: JD = !1,
        friendsBadgeCounts: FD = !1,
        party: kD = !1,
        order: sD = [],
        inSheet: UD = [],
        ...xD
      } = DD;
      const dD = function() {
          const {
            state: DD
          } = (0, tJ.A)();
          return null !== DD && (0, tJ.z)(DD)
        }() && xD.isHomeRoot,
        uD = !IJ().bar && !JD,
        {
          userContext: pD
        } = (0, vF.b)(),
        zD = (0, qD.jsx)(gF.b, {
          cosmetics: {
            ...pD.getPlayerCosmetics()
          }
        });
      return (0, qD.jsx)(CF, {
        ...xD,
        look: {
          ...XF,
          friendsBadgeCounts: FD,
          inSheet: UD,
          mapActions: (DD, JD) => function(DD, JD) {
            const FD = DD => {
              const FD = JD.indexOf(DD.id);
              return -1 === FD ? JD.length : FD
            };
            return DD.map(((DD, JD) => ({
              action: DD,
              index: JD
            }))).sort(((DD, JD) => FD(DD.action) - FD(JD.action) || DD.index - JD.index)).map((DD => {
              let {
                action: JD
              } = DD;
              return JD
            }))
          }(function(DD, JD, FD) {
            let {
              canChangePicks: kD,
              stripShowsGifting: sD,
              profileGlyph: UD,
              party: xD
            } = FD;
            const dD = DD.flatMap((DD => {
              switch (DD.id) {
                case "pass":
                case "picks":
                  return [];
                case "gifting":
                  return sD ? [] : [DD];
                case "home":
                  return [{
                    ...DD,
                    glyph: (0, qD.jsx)(lJ.c, {
                      loading: !1,
                      showFace: !0
                    })
                  }];
                case "shop":
                  return [{
                    ...DD,
                    glyph: (0, qD.jsxs)(qD.Fragment, {
                      children: [(0, qD.jsx)(gJ.M, {}), (0, qD.jsx)(bJ.e, {
                        name: "store"
                      })]
                    })
                  }];
                case "create":
                  return [{
                    ...DD,
                    icon: "star-christmas"
                  }];
                case "socials":
                  return [{
                    ...DD,
                    icon: "arrow-up-right-from-square"
                  }];
                case "videos":
                  return [{
                    ...DD,
                    glyph: (0, qD.jsx)(PF.c, {})
                  }];
                case "friends":
                  return xD ? [DD, {
                    id: "party",
                    label: "Party",
                    icon: "party-horn",
                    railRank: null,
                    run: CD.g
                  }] : [DD];
                default:
                  return [DD]
              }
            }));
            if (kD) {
              const DD = dD.findIndex((DD => "videos" === DD.id || "socials" === DD.id));
              dD.splice(-1 === DD ? dD.length : DD, 0, {
                id: "picks",
                label: "Change picks",
                icon: "gamepad",
                railRank: null,
                run: oF
              })
            }
            return dD.push({
              id: "more",
              label: "Profile",
              icon: "user",
              glyph: UD,
              railRank: null,
              run: JD
            }), dD
          }(DD, JD, {
            canChangePicks: dD,
            stripShowsGifting: uD,
            profileGlyph: zD,
            party: kD
          }), sD)
        }
      })
    }
    var WF;
    const AF = function(DD) {
        let {
          denseTablets: JD
        } = DD;
        return document.documentElement.classList.add("HomeDesign-H1", "HomeDesign-H10"), document.documentElement.classList.toggle("H10DenseTablets", JD), {
          toasts: "socialAsBadge",
          slots: {
            Home: CF,
            PassStrip: aF,
            InterestStrip: aF,
            RecentlyPlayed: aF,
            LeftGamePrompt: aF,
            GameRows: NF
          }
        }
      }({
        denseTablets: !1
      }),
      {
        PassStrip: Dk,
        ...Jk
      } = null !== (WF = AF.slots) && void 0 !== WF ? WF : {},
      Fk = {
        ...AF,
        slots: {
          ...Jk,
          Home: wF,
          InterestStrip: function() {
            const {
              stripAsks: DD
            } = (0, tJ.A)(), JD = (0, KF.j)(), {
              partySheetShown: FD
            } = (0, dD.p)(["partySheetShown"]), kD = (0, uD.g)();
            return (0, UD.useEffect)((() => {
              !DD || JD || FD || kD || !0 !== hF.h.getItem(HF) && (hF.h.setItem(HF, !0), (0, RF.showInterestPopup)())
            }), [DD, JD, FD, kD]), null
          },
          GameRows: function(DD) {
            return (0, qD.jsx)(NF, {
              ...DD,
              asksInline: !1
            })
          }
        }
      };
    var kk = FD(1263);

    function sk(DD) {
      var JD, FD, kD;
      const sD = kk.c["tablet" === (0, nD.b)() ? "tablet" : "phone"],
        UD = DD => {
          const JD = sD.indexOf(String(DD.key));
          return -1 === JD ? sD.length : JD
        },
        xD = DD.flat(),
        dD = xD.flatMap((DD => DD.thumbnails)).map(((DD, JD) => ({
          tile: DD,
          index: JD,
          rank: UD(DD)
        }))).sort(((DD, JD) => DD.rank - JD.rank || DD.index - JD.index)).map((DD => {
          let {
            tile: JD
          } = DD;
          return JD
        })),
        uD = (null !== (JD = DD[0]) && void 0 !== JD ? JD : []).reduce(((DD, JD) => DD + JD.thumbnails.length), 0);
      return [
        [{
          leading: null !== (FD = null === (kD = xD.find((DD => null !== DD.leading))) || void 0 === kD ? void 0 : kD.leading) && void 0 !== FD ? FD : null,
          thumbnails: dD.slice(0, uD)
        }],
        [{
          leading: null,
          thumbnails: dD.slice(uD)
        }]
      ]
    }
    const Uk = ["home", "friends", "shop", "more", "party", "search", "create", "alerts", "gifting"],
      xk = ["settings", "videos", "socials", "apps", "install", "picks"];
    document.documentElement.classList.add("HomeDesign-H12");
    const dk = {
      ...Fk,
      slots: {
        ...Fk.slots,
        Home: function(DD) {
          return (0, qD.jsx)(wF, {
            ...DD,
            giftingInBar: !0,
            friendsBadgeCounts: !0,
            party: !0,
            order: Uk,
            inSheet: xk
          })
        },
        GameRows: function(DD) {
          return (0, qD.jsx)(NF, {
            ...DD,
            tilePages: sk(DD.tilePages),
            asksInline: !1
          })
        }
      }
    };
    var uk = FD(409),
      pk = FD(4349);
    const zk = {
        revealSelected: !1,
        navOnPages: !0,
        ccuBadge: !1
      },
      jk = (0, UD.createContext)(zk);

    function tk() {
      return (0, UD.useContext)(jk)
    }

    function ek(DD, JD) {
      let {
        homePaths: FD = []
      } = JD;
      return "/" === DD || FD.some((JD => DD.startsWith(JD)))
    }
    const yk = ["home", "friends", "shop", "player", "party", "search", "create", "alerts", "gifting", "settings", "achievements"],
      hk = (0, UD.createContext)(null);

    function rk(DD) {
      let {
        ccu: JD
      } = DD;
      return (0, qD.jsxs)(qD.Fragment, {
        children: [(0, qD.jsx)(lJ.c, {
          loading: !1,
          showFace: !0
        }), null !== JD && (0, qD.jsxs)("span", {
          className: "H16Ccu",
          children: [(0, qD.jsx)("span", {
            className: "H16CcuDot"
          }), JD]
        })]
      })
    }

    function Gk(DD) {
      ED(), uD.d.openPage(DD)
    }

    function Bk() {
      ED(), uD.d.close()
    }

    function Lk(DD) {
      let {
        fixed: JD
      } = DD;
      const FD = function() {
          const {
            t: DD
          } = (0, yJ.I)(), {
            pathname: JD
          } = (0, xD.p)(), FD = (0, uD.g)(), kD = (0, uD.n)(), sD = YD(), dD = (0, UD.useContext)(hk), pD = IJ(), {
            userContext: zD
          } = (0, vF.b)(), jD = uF(!0), tD = tk(), {
            ccuBadge: eD,
            adjustActions: yD
          } = tD, hD = (0, pk.q)(), rD = null === hD ? "-" : (0, uk.N)((0, pk.g)(hD)), GD = "/" === JD, BD = FD || sD, LD = DD => kD === DD && !sD, SD = nJ({
            isHomeRoot: GD,
            tablet: pD.tablet && !pD.bar,
            openFriends: () => {
              Gk(JJ.n.SOCIAL)
            },
            goHome: () => {
              var DD;
              GD && !BD && (null === dD || void 0 === dD || null === (DD = dD.current) || void 0 === DD || DD.scrollTo({
                top: 0,
                behavior: "smooth"
              })), Bk()
            },
            scrollToVideos: () => {}
          }).flatMap((FD => {
            switch (FD.id) {
              case "home":
                return [{
                  ...FD,
                  label: "bloxd.io",
                  glyph: (0, qD.jsx)(rk, {
                    ccu: eD ? null : rD
                  }),
                  badge: eD ? rD : void 0,
                  badgeOnline: !0,
                  current: ek(JD, tD) && !BD
                }];
              case "friends":
                return [{
                  ...FD,
                  label: "Friends",
                  badge: null === jD || void 0 === jD ? void 0 : jD.text,
                  badgeOnline: null === jD || void 0 === jD ? void 0 : jD.online,
                  secondBadge: void 0,
                  current: LD(JJ.n.SOCIAL)
                }];
              case "shop":
                return [{
                  ...FD,
                  label: DD("store:title"),
                  glyph: (0, qD.jsxs)(qD.Fragment, {
                    children: [(0, qD.jsx)(gJ.M, {}), (0, qD.jsx)(bJ.e, {
                      name: "store"
                    })]
                  }),
                  current: LD(JJ.n.COSMETIC_SHOP),
                  run: () => {
                    var DD;
                    ED(), null === (DD = FD.run) || void 0 === DD || DD.call(FD)
                  }
                }];
              case "create":
                return [{
                  ...FD,
                  icon: "star-christmas",
                  current: JD.startsWith("/studio") && !BD,
                  run: Bk
                }];
              case "settings":
                return [{
                  ...FD,
                  current: LD(JJ.n.SETTINGS),
                  run: () => {
                    Gk(JJ.n.SETTINGS)
                  }
                }];
              case "search":
              case "gifting":
                return [{
                  ...FD,
                  run: () => {
                    var DD;
                    Bk(), null === (DD = FD.run) || void 0 === DD || DD.call(FD)
                  }
                }];
              case "alerts":
                return [FD];
              default:
                return []
            }
          }));
          SD.push({
            id: "player",
            label: "Player",
            icon: "user",
            glyph: (0, qD.jsx)(gF.b, {
              cosmetics: {
                ...zD.getPlayerCosmetics()
              }
            }),
            railRank: null,
            current: LD(JJ.n.CUSTOMISATION),
            run: () => {
              Gk(JJ.n.CUSTOMISATION)
            }
          }, {
            id: "party",
            label: "Party",
            icon: "party-horn",
            railRank: null,
            current: sD,
            run: KD
          }, {
            id: "achievements",
            label: "Achieve\xadments",
            icon: "trophy",
            railRank: null,
            current: LD(JJ.u),
            run: () => {
              Gk(JJ.u)
            }
          });
          const fD = yk.flatMap((DD => SD.filter((JD => JD.id === DD))));
          return void 0 === yD ? fD : yD(fD)
        }(),
        {
          revealSelected: kD,
          navHidden: dD
        } = tk(),
        pD = void 0 !== dD && dD(),
        zD = IJ(),
        [jD, tD] = cJ(),
        eD = VJ(jD, ZJ());
      if ((0, UD.useLayoutEffect)((() => {
          if (pD) return;
          const DD = document.documentElement.classList;
          return DD.toggle("H16NavOnBottom", zD.bar), DD.toggle("H16NavOnLeft", !zD.bar && "left" === eD), DD.toggle("H16NavOnRight", !zD.bar && "right" === eD), () => {
            DD.remove("H16NavOnBottom", "H16NavOnLeft", "H16NavOnRight")
          }
        }), [zD.bar, eD, pD]), pD) return null;
      const yD = (0, qD.jsxs)(qD.Fragment, {
        children: [(0, qD.jsx)("div", {
          className: "H1InsetProbe H1InsetProbeLeft",
          ref: tD.left
        }), (0, qD.jsx)("div", {
          className: "H1InsetProbe H1InsetProbeRight",
          ref: tD.right
        }), (0, qD.jsx)("div", {
          className: "H1InsetProbe H1InsetProbeBottom",
          ref: tD.bottom
        }), (0, qD.jsx)(QF, {
          actions: FD,
          open: null,
          revealSelected: kD
        })]
      });
      return JD ? (0, cD.createPortal)((0, qD.jsx)("div", {
        className: sD()("H16NavFrame", "left" === eD ? "H1RailLeft" : "H1RailRight", {
          H1ShellBar: zD.bar,
          H1ShellTablet: zD.tablet
        }),
        children: yD
      }), document.body) : yD
    }

    function Sk(DD) {
      let {
        options: JD
      } = DD;
      return (0, qD.jsxs)(jk.Provider, {
        value: JD,
        children: [JD.navOnPages && (0, qD.jsx)(Lk, {
          fixed: !0
        }), (0, qD.jsx)(MD, {})]
      })
    }
    const fk = {
      Nav: function(DD) {
        const {
          menuCoversPage: JD
        } = (0, dD.p)(["menuCoversPage"]), FD = tk(), {
          pathname: kD
        } = (0, xD.p)();
        return JD || !FD.navOnPages && !ek(kD, FD) ? null : (0, qD.jsx)(Lk, {
          fixed: !1
        })
      },
      documentScrolls: !1,
      sheetLabel: "Player",
      tileFlips: !1,
      mapActions: () => []
    };

    function nk(DD) {
      let {
        options: JD = zk,
        ...FD
      } = DD;
      const {
        FooterLinks: kD
      } = JD, sD = (0, UD.useMemo)((() => ({
        ...fk,
        FooterLinks: kD
      })), [kD]);
      return (0, qD.jsx)(jk.Provider, {
        value: JD,
        children: (0, qD.jsxs)(hk.Provider, {
          value: FD.scrollRef,
          children: [(0, qD.jsx)(CF, {
            ...FD,
            look: sD
          }), FD.menuCoversPage && JD.navOnPages && (0, qD.jsx)(Lk, {
            fixed: !0
          }), (0, qD.jsx)(MD, {})]
        })
      })
    }
    document.documentElement.classList.add("HomeDesign-H12", "HomeDesign-H14");
    const qk = {
      ...dk,
      slots: {
        ...dk.slots,
        Home: nk
      },
      closeButtons: !0,
      pageNav: function() {
        return (0, qD.jsx)(Sk, {
          options: zk
        })
      }
    };
    document.documentElement.classList.add("HomeDesign-H16");
    const Ik = {
      revealSelected: !0,
      navOnPages: !0,
      ccuBadge: !1
    };
    const ck = {
      ...qk,
      slots: {
        ...qk.slots,
        Home: function(DD) {
          return (0, qD.jsx)(nk, {
            ...DD,
            options: Ik
          })
        }
      },
      pageNav: function() {
        return (0, qD.jsx)(Sk, {
          options: Ik
        })
      }
    };
    document.documentElement.classList.add("HomeDesign-H17");
    const Ck = {
      revealSelected: !0,
      navOnPages: !1,
      ccuBadge: !1
    };
    const Zk = {
      ...ck,
      slots: {
        ...ck.slots,
        Home: function(DD) {
          return (0, qD.jsx)(nk, {
            ...DD,
            options: Ck
          })
        }
      },
      pageNav: function() {
        return (0, qD.jsx)(Sk, {
          options: Ck
        })
      }
    };
    document.documentElement.classList.add("HomeDesign-H18", "HomeDesign-H17");
    const Vk = {
      revealSelected: !0,
      navOnPages: !1,
      ccuBadge: !0
    };
    const bk = {
        ...Zk,
        slots: {
          ...Zk.slots,
          Home: function(DD) {
            return (0, qD.jsx)(nk, {
              ...DD,
              options: Vk
            })
          }
        },
        pageNav: function() {
          return (0, qD.jsx)(Sk, {
            options: Vk
          })
        },
        closeToHome: function() {
          ED(), uD.d.close(), "/" !== window.location.pathname && (0, XD.navigatePreserveSearch)("/")
        }
      },
      Tk = ["home", "friends", "shop", "player", "achievements", "party", "search", "gifting", "create", "settings", "alerts"],
      ik = ["home", "friends", "shop", "player", "gifting", "achievements", "party", "search", "create", "settings", "alerts"];

    function mk(DD) {
      const {
        tablet: JD
      } = IJ(), FD = gD();
      return (JD ? ik : Tk).flatMap((JD => DD.filter((DD => DD.id === JD)).map((DD => "alerts" === DD.id ? {
        ...DD,
        current: FD,
        run: () => {
          ED(), uD.d.close(), HD(!0)
        }
      } : {
        ...DD,
        current: !0 === DD.current && !FD,
        run: () => {
          var JD;
          oD(), null === (JD = DD.run) || void 0 === JD || JD.call(DD)
        }
      }))))
    }

    function Kk() {
      const {
        menuCoversPage: DD
      } = (0, dD.p)(["menuCoversPage"]);
      return (0, UD.useLayoutEffect)((() => {
        const JD = document.documentElement.classList;
        return JD.toggle("H20MenuOnHome", DD), () => {
          JD.remove("H20MenuOnHome")
        }
      }), [DD]), null
    }
    var Ek = FD(4276);
    document.documentElement.classList.add("HomeDesign-H19", "HomeDesign-H18", "HomeDesign-H17");
    const Yk = {
      revealSelected: !0,
      navOnPages: !1,
      ccuBadge: !0,
      adjustActions: mk,
      FooterLinks: function() {
        const {
          t: DD
        } = (0, yJ.I)(), JD = (0, eJ.h)();
        return (0, qD.jsxs)(qD.Fragment, {
          children: [Ek.i && (0, qD.jsx)("button", {
            type: "button",
            className: "H20FooterLink",
            onClick: () => {
              (0, Ek.f)(DD, JD)
            },
            children: "Get the app"
          }), (0, qD.jsx)("button", {
            type: "button",
            className: "H20FooterLink",
            onClick: () => {
              (0, Ek.h)(DD)
            },
            children: "Follow us"
          })]
        })
      },
      homePaths: ["/custom-games"]
    };

    function Mk(DD) {
      let {
        options: JD,
        ...FD
      } = DD;
      return (0, qD.jsxs)(qD.Fragment, {
        children: [(0, qD.jsx)(nk, {
          ...FD,
          options: JD
        }), (0, qD.jsx)(vD, {}), (0, qD.jsx)(Kk, {})]
      })
    }

    function Nk(DD) {
      let {
        options: JD
      } = DD;
      return (0, qD.jsxs)(qD.Fragment, {
        children: [(0, qD.jsx)(Sk, {
          options: JD
        }), (0, qD.jsx)(vD, {}), (0, qD.jsx)(Kk, {})]
      })
    }
    const ak = {
      ...bk,
      slots: {
        ...bk.slots,
        Home: function(DD) {
          return (0, qD.jsx)(Mk, {
            ...DD,
            options: Yk
          })
        },
        LeftGamePrompt: void 0
      },
      pageNav: function() {
        return (0, qD.jsx)(Nk, {
          options: Yk
        })
      },
      closeToHome: () => {
        var DD;
        oD(), null === (DD = bk.closeToHome) || void 0 === DD || DD.call(bk)
      },
      menusHoldHomeExtras: !0
    };

    function Rk(DD) {
      const {
        t: JD
      } = (0, yJ.I)(), FD = {
        id: "socials",
        label: "Follow us",
        icon: "arrow-up-right-from-square",
        railRank: null,
        run: () => {
          ED(), oD(), uD.d.close(), (0, Ek.h)(JD)
        }
      };
      return [...mk(DD), FD]
    }
    document.documentElement.classList.add("HomeDesign-H20", "HomeDesign-H19", "HomeDesign-H18", "HomeDesign-H17");
    const Hk = {
      revealSelected: !0,
      navOnPages: !1,
      ccuBadge: !0,
      adjustActions: Rk,
      FooterLinks: function() {
        const {
          t: DD
        } = (0, yJ.I)(), JD = (0, eJ.h)();
        return Ek.i ? (0, qD.jsx)("button", {
          type: "button",
          className: "H20FooterLink",
          onClick: () => {
            (0, Ek.f)(DD, JD)
          },
          children: "Get the app"
        }) : null
      },
      homePaths: ["/custom-games"]
    };
    const gk = {
      ...ak,
      slots: {
        ...ak.slots,
        Home: function(DD) {
          return (0, qD.jsx)(Mk, {
            ...DD,
            options: Hk
          })
        }
      },
      pageNav: function() {
        return (0, qD.jsx)(Nk, {
          options: Hk
        })
      }
    };
    document.documentElement.classList.add("HomeDesign-H21", "HomeDesign-H20", "HomeDesign-H19", "HomeDesign-H18", "HomeDesign-H17");
    const vk = {
        ...gk
      },
      Pk = "h23BackDepth";

    function lk(DD) {
      const JD = "object" === typeof DD && null !== DD ? Reflect.get(DD, Pk) : void 0;
      return "number" === typeof JD ? JD : 0
    }
    const Ok = new class {
      constructor() {
        this.layers = [], this.dropQueued = !1, this.skipStale = !1, this.handOver = !1, this.backToHome = !1, this.closedThisTask = 0, this.onPopState = () => {
          const DD = lk(window.history.state),
            JD = this.layers.length > DD;
          let FD = !1;
          for (; this.layers.length > DD;) {
            var kD;
            !1 === (null === (kD = this.layers.pop()) || void 0 === kD ? void 0 : kD.close()) && (FD = !0)
          }
          FD || (this.backToHome && JD && DD > 0 && DD === this.layers.length ? setTimeout((() => {
            const DD = window.history.state,
              JD = "object" === typeof DD && null !== DD ? Reflect.get(DD, "idx") : void 0;
            window.history.go(-(lk(DD) + ("number" === typeof JD ? JD : 0)))
          }), 0) : this.skipStale && DD > this.layers.length && window.history.go(this.layers.length - DD))
        }, window.addEventListener("popstate", this.onPopState)
      }
      open(DD) {
        const JD = {
            close: DD
          },
          FD = this.handOver && this.closedThisTask > 0 && lk(window.history.state) === this.layers.length + this.closedThisTask;
        this.layers.push(JD);
        const kD = {
          ...window.history.state,
          [Pk]: this.layers.length
        };
        return FD ? (this.closedThisTask--, window.history.replaceState(kD, "")) : window.history.pushState(kD, ""), JD
      }
      skipStaleEntries() {
        this.skipStale = !0
      }
      handOverClosedEntries() {
        this.handOver = !0
      }
      backClosesToHome(DD) {
        this.backToHome = DD
      }
      closed(DD) {
        const JD = this.layers.indexOf(DD); - 1 !== JD && (this.layers.splice(JD, 1), this.closedThisTask++, this.dropQueued || (this.dropQueued = !0, queueMicrotask((() => {
          this.dropQueued = !1, this.closedThisTask = 0;
          const DD = lk(window.history.state) - this.layers.length;
          DD > 0 && window.history.go(-DD)
        }))))
      }
    };

    function Qk(DD) {
      Ok.backClosesToHome(DD)
    }

    function Xk(DD, JD) {
      const FD = (0, UD.useRef)(JD);
      FD.current = JD;
      const [kD, sD] = (0, UD.useState)(0);
      (0, UD.useEffect)((() => {
        if (!DD) return;
        const JD = Ok.open((() => {
          const DD = !1 !== FD.current();
          return sD((DD => DD + 1)), DD
        }));
        return () => {
          Ok.closed(JD)
        }
      }), [DD, kD])
    }

    function wk() {
      uD.d.back()
    }

    function Wk() {
      dD.e.set({
        searchOpen: !1
      })
    }

    function Ak() {
      const {
        menuStack: DD,
        searchOpen: JD,
        gameState: FD
      } = (0, dD.p)(["menuStack", "searchOpen", "gameState"]), kD = "inGame" !== FD;
      return Xk(kD && DD.length > 0, wk), Xk(YD(), ED), Xk(gD(), oD), Xk(kD && JD, Wk), Xk(function() {
        const [DD, JD] = (0, UD.useState)(dJ.NotificationProvider.hasPopup());
        return (0, UD.useEffect)((() => {
          const DD = () => {
            JD(dJ.NotificationProvider.hasPopup())
          };
          return DD(), dJ.NotificationProvider.subscribePopupChanges(DD)
        }), []), DD
      }(), SF.n), null
    }
    document.documentElement.classList.add("HomeDesign-H22", "HomeDesign-H21", "HomeDesign-H20", "HomeDesign-H19", "HomeDesign-H18", "HomeDesign-H17");
    const Ds = {
      ...vk,
      slots: {
        ...vk.slots,
        Home: function(DD) {
          return (0, qD.jsxs)(qD.Fragment, {
            children: [(0, qD.jsx)(Mk, {
              ...DD,
              options: Hk
            }), (0, qD.jsx)(Ak, {})]
          })
        }
      },
      pageNav: function() {
        return (0, qD.jsxs)(qD.Fragment, {
          children: [(0, qD.jsx)(Nk, {
            options: Hk
          }), (0, qD.jsx)(Ak, {})]
        })
      }
    };
    document.documentElement.classList.add("HomeDesign-H23", "HomeDesign-H22", "HomeDesign-H21", "HomeDesign-H20", "HomeDesign-H19", "HomeDesign-H18", "HomeDesign-H17"), Ok.skipStaleEntries();
    const Fs = {
      ...Ds,
      noSidebar: !0,
      changePicks: oF,
      searchCloseButton: !0,
      closeToHome: () => {
        var DD;
        dD.e.set({
          searchOpen: !1
        }), null === (DD = Ds.closeToHome) || void 0 === DD || DD.call(Ds)
      }
    };
    document.documentElement.classList.add("HomeDesign-H24", "HomeDesign-H23", "HomeDesign-H22", "HomeDesign-H21", "HomeDesign-H20", "HomeDesign-H19", "HomeDesign-H18", "HomeDesign-H17"), Ok.handOverClosedEntries(), (0, OD.d)((() => {
      (0, PD.c)() && pD.b && Promise.all([FD.e(153), FD.e(101), FD.e(156), FD.e(287), FD.e(145), FD.e(192), FD.e(284), FD.e(108), FD.e(191), FD.e(296), FD.e(283), FD.e(279), FD.e(208)]).then((() => FD(38229))).then((DD => DD.preloadAchievementsBody())).then((() => (0, QD.h)(lD.W))).catch((DD => {
        console.error("H25: failed to preload the achievements page", DD)
      }))
    }));
    const ks = {
      ...Fs,
      badgePickScrollsOnlyUnderSheet: !0
    };
    document.documentElement.classList.add("HomeDesign-H25", "HomeDesign-H24", "HomeDesign-H23", "HomeDesign-H22", "HomeDesign-H21", "HomeDesign-H20", "HomeDesign-H19", "HomeDesign-H18", "HomeDesign-H17"), Qk(!0);
    const ss = {
      ...ks,
      pickerCloseButton: !0
    };
    document.documentElement.classList.add("HomeDesign-H26");
    const Us = {
      ...ss
    };
    document.documentElement.classList.add("HomeDesign-H27");
    const xs = "/" === window.location.pathname;

    function ds(DD) {
      const JD = window.history.state,
        FD = "object" === typeof JD && null !== JD ? Reflect.get(JD, DD) : void 0;
      return "number" === typeof FD ? FD : 0
    }

    function us() {
      return ds("idx")
    }

    function ps() {
      return ds("h23BackDepth")
    }
    const zs = {
      ...Us,
      closeToHome: function() {
        const DD = "/" === window.location.pathname,
          JD = ps();
        dD.e.set({
          searchOpen: !1
        }), oD(), ED(), uD.d.close(), DD || setTimeout((() => {
          if (xs) return void("/" !== window.location.pathname && us() > 0 && window.history.go(-us()));
          const DD = "/" === window.location.pathname ? JD : ps();
          if (DD > 0) {
            const JD = window.history.state;
            window.addEventListener("popstate", (() => {
              ! function(DD) {
                window.history.replaceState(DD, "", `/${window.location.search}`)
              }(JD)
            }), {
              once: !0,
              capture: !0
            }), window.history.go(-DD)
          } else "/" !== window.location.pathname && dD.e.get("router").navigate({
            pathname: "/",
            search: window.location.search
          }, {
            replace: !0
          })
        }), 50)
      }
    };
    document.documentElement.classList.add("HomeDesign-H28");
    const ts = {
      ...zs
    };
    var es = FD(1976),
      ys = FD(1334);

    function hs(DD) {
      let {
        options: JD
      } = DD;
      const {
        t: FD
      } = (0, yJ.I)(), {
        pathname: kD
      } = (0, xD.p)(), {
        menuCoversPage: sD,
        searchOpen: uD
      } = (0, dD.p)(["menuCoversPage", "searchOpen"]), pD = !sD && !uD && ek(kD, JD);
      return (0, UD.useLayoutEffect)((() => {
        const DD = document.documentElement.classList;
        return DD.toggle("H31SearchBoxShown", pD), DD.toggle("H31SearchOpen", uD), () => {
          DD.remove("H31SearchBoxShown", "H31SearchOpen")
        }
      }), [pD, uD]), pD ? (0, qD.jsxs)("button", {
        type: "button",
        className: "H31SearchBox",
        onClick: () => {
          dD.e.set({
            searchOpen: !0
          })
        },
        children: [(0, qD.jsx)(bJ.e, {
          name: "magnifying-glass"
        }), (0, qD.jsx)("span", {
          className: "H31SearchBoxLabel",
          children: FD("general:search")
        })]
      }) : null
    }
    document.documentElement.classList.add("HomeDesign-H29", "HomeDesign-H28");
    const rs = {
      ...Hk,
      navOnPages: !0,
      adjustActions: function(DD) {
        const JD = Rk(DD).filter((DD => "search" !== DD.id)).map((DD => {
            const {
              run: JD
            } = DD;
            return "shop" === DD.id || void 0 === JD ? DD : {
              ...DD,
              run: () => {
                (0, ys.l)(uD.d.stack(), JJ.n.COSMETIC_SHOP) && (0, es.g)(window.location.pathname) ? function(DD) {
                  uD.d.closePage(JJ.n.COSMETIC_SHOP);
                  let JD = 0;
                  const FD = () => {
                    JD++, (0, es.g)(window.location.pathname) && JD < 60 ? requestAnimationFrame(FD) : (JD >= 60 && console.warn("H31: the Store's URL stayed after it closed"), requestAnimationFrame(DD))
                  };
                  requestAnimationFrame(FD)
                }(JD) : JD()
              }
            }
          })),
          FD = JD.find((DD => "settings" === DD.id)),
          kD = JD.filter((DD => DD !== FD)),
          sD = kD.findIndex((DD => "alerts" === DD.id));
        return void 0 === FD || -1 === sD ? kD : [...kD.slice(0, sD + 1), FD, ...kD.slice(sD + 1)]
      },
      navHidden: function() {
        const DD = (0, uD.n)(),
          JD = (0, eD.n)(tD.c);
        return DD === JJ.n.CUSTOMISATION || DD === JJ.n.SETTINGS && !JD
      }
    };
    const Gs = {
      ...ts,
      slots: {
        ...ts.slots,
        Home: function(DD) {
          return (0, qD.jsxs)(qD.Fragment, {
            children: [(0, qD.jsx)(Mk, {
              ...DD,
              options: rs
            }), (0, qD.jsx)(Ak, {}), (0, qD.jsx)(hs, {
              options: rs
            })]
          })
        }
      },
      ads: {
        anchor: "on",
        flush: !0
      },
      pageNav: function() {
        return (0, qD.jsxs)(qD.Fragment, {
          children: [(0, qD.jsx)(Nk, {
            options: rs
          }), (0, qD.jsx)(Ak, {})]
        })
      }
    };
    var Bs = FD(2317);

    function Ls() {
      dD.e.set({
        searchOpen: !0
      })
    }

    function Ss(DD) {
      let {
        options: JD,
        balance: FD = !1
      } = DD;
      const {
        t: kD
      } = (0, yJ.I)(), uD = (0, oJ.usePurchasesAllowed)(), {
        pathname: pD
      } = (0, xD.p)(), {
        menuCoversPage: zD,
        searchOpen: jD
      } = (0, dD.p)(["menuCoversPage", "searchOpen"]), tD = !zD && !jD && ek(pD, JD), eD = function(DD) {
        const [JD, FD] = (0, UD.useState)(null);
        return (0, UD.useLayoutEffect)((() => {
          if (!DD) return void FD(null);
          let JD = 0,
            kD = 0;
          const sD = () => {
            const DD = document.querySelector(".HomePage .CenteredDivMiddle > .SeasonPassStripBar");
            null !== DD || ++JD >= 60 ? FD(DD) : kD = requestAnimationFrame(sD)
          };
          return sD(), () => {
            cancelAnimationFrame(kD)
          }
        }), [DD]), JD
      }(tD);
      return (0, UD.useLayoutEffect)((() => {
        const DD = document.documentElement.classList;
        return DD.toggle("H31SearchOpen", jD), () => {
          DD.remove("H31SearchOpen")
        }
      }), [jD]), tD ? (0, cD.createPortal)((0, qD.jsxs)(qD.Fragment, {
        children: [(0, qD.jsx)("button", {
          type: "button",
          ...TJ.g,
          className: sD()("H33SearchBox", {
            H33SearchBoxCorner: null === eD
          }),
          "aria-label": kD("general:search"),
          onClick: Ls,
          children: (0, qD.jsx)(bJ.e, {
            name: "magnifying-glass"
          })
        }), FD && uD && null !== eD && (0, qD.jsx)(Bs.b, {
          source: "menuWallet",
          className: "MenuBarWallet H37StripBalance"
        })]
      }), null !== eD && void 0 !== eD ? eD : document.body) : null
    }
    document.documentElement.classList.add("HomeDesign-H31", "HomeDesign-H29", "HomeDesign-H28");
    const fs = {
      ...Gs,
      slots: {
        ...Gs.slots,
        Home: function(DD) {
          return (0, qD.jsxs)(qD.Fragment, {
            children: [(0, qD.jsx)(Mk, {
              ...DD,
              options: rs
            }), (0, qD.jsx)(Ak, {}), (0, qD.jsx)(Ss, {
              options: rs
            })]
          })
        }
      }
    };
    const ns = {
      ...rs,
      navHidden: function() {
        const DD = (0, uD.n)();
        return !(0, eD.n)(tD.c) && (DD === JJ.n.CUSTOMISATION || DD === JJ.n.SETTINGS)
      }
    };

    function qs() {
      const DD = function() {
        const DD = (0, uD.n)() === JJ.n.COSMETIC_SHOP,
          [JD, FD] = (0, UD.useState)(null);
        return (0, UD.useEffect)((() => {
          var JD;
          if (!DD) return void FD(null);
          const kD = () => {
            FD(document.querySelector(".EverythingMenuContainer .CosmeticShopGiftToggle"))
          };
          kD();
          const sD = new MutationObserver(kD);
          return sD.observe(null !== (JD = document.querySelector(".EverythingMenuContainer")) && void 0 !== JD ? JD : document.body, {
            childList: !0,
            subtree: !0
          }), () => {
            sD.disconnect()
          }
        }), [DD]), JD
      }();
      return (0, UD.useLayoutEffect)((() => {
        if (null === DD) return;
        const JD = document.documentElement.classList;
        return JD.add("H35GiftRowBalanceShown"), () => {
          JD.remove("H35GiftRowBalanceShown")
        }
      }), [DD]), null === DD ? null : (0, cD.createPortal)((0, qD.jsx)(Bs.b, {
        source: "menuWallet",
        className: "MenuBarWallet H35GiftRowWallet"
      }), DD)
    }
    document.documentElement.classList.add("HomeDesign-H33", "HomeDesign-H31", "HomeDesign-H29", "HomeDesign-H28");
    const Is = {
      ...fs,
      slots: {
        ...fs.slots,
        Home: function(DD) {
          return (0, qD.jsxs)(qD.Fragment, {
            children: [(0, qD.jsx)(Mk, {
              ...DD,
              options: ns
            }), (0, qD.jsx)(Ak, {}), (0, qD.jsx)(Ss, {
              options: ns
            }), (0, qD.jsx)(qs, {})]
          })
        }
      },
      pageNav: function() {
        return (0, qD.jsxs)(qD.Fragment, {
          children: [(0, qD.jsx)(Nk, {
            options: ns
          }), (0, qD.jsx)(Ak, {}), (0, qD.jsx)(ID, {})]
        })
      },
      ads: {
        anchor: "on",
        flush: !0,
        everyPage: !0
      },
      blockPassTargetClearOfFinal: !0
    };
    Qk(!1), document.documentElement.classList.add("HomeDesign-H35", "HomeDesign-H33", "HomeDesign-H31", "HomeDesign-H29", "HomeDesign-H28");
    const cs = {
        ...Is,
        slots: {
          ...Is.slots,
          Home: function(DD) {
            return (0, qD.jsxs)(qD.Fragment, {
              children: [(0, qD.jsx)(Mk, {
                ...DD,
                options: ns
              }), (0, qD.jsx)(Ak, {}), (0, qD.jsx)(Ss, {
                options: ns,
                balance: !0
              }), (0, qD.jsx)(qs, {})]
            })
          }
        },
        balanceBesideEveryX: !0,
        closeToHome: void 0,
        partyPageUnderPopups: !0
      },
      Cs = "H37"
  },
  12654: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => sD,
      g: () => kD
    });
    const kD = "skyblockSkills",
      sD = "skills_test_gym"
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);