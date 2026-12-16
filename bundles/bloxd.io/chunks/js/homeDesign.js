export const id = 48;
export const ids = [48, 268, 272];
export const modules = {
  38027: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => gw,
      f: () => Qw
    });
    var Fw = Uw(76),
      Dw = Uw(1390),
      uw = Uw.n(Dw),
      jw = Uw(38034),
      pw = Uw(4498),
      ow = Uw(38029),
      Lw = Uw(1853),
      Kw = Uw(3264),
      tw = Uw(1428);
    const ew = new Map;

    function Qw(ww) {
      return (0, ow.g)(ww).then((Pw => {
        if (null !== Pw) {
          ew.set(ww, Pw);
          for (const ww of Object.values(Pw))(0, Kw.j)(ww)
        }
      }))
    }
    const hw = 128;
    let Ew = 0;

    function Zw(ww) {
      let {
        src: Pw,
        silhouette: Uw
      } = ww;
      const [Dw] = (0, Fw.useState)((() => Ew++)), [uw, jw] = (0, Fw.useState)(!1);
      if (uw) return null;
      const pw = `AchievementArtOutline${Dw}${Uw?"Silhouette":""}`;
      return (0, tw.jsxs)("svg", {
        className: "AchievementIconArt",
        viewBox: "-8 -8 144 144",
        children: [(0, tw.jsxs)("filter", {
          id: pw,
          colorInterpolationFilters: "sRGB",
          children: [(0, tw.jsx)("feComponentTransfer", {
            in: Uw ? "SourceAlpha" : "SourceGraphic",
            result: "art",
            children: (0, tw.jsx)("feFuncA", {
              type: "table",
              tableValues: "0 1 1 1"
            })
          }), (0, tw.jsx)("feMorphology", {
            in: "SourceAlpha",
            operator: "dilate",
            radius: 8,
            result: "outline"
          }), Uw ? (0, tw.jsxs)(tw.Fragment, {
            children: [(0, tw.jsx)("feComposite", {
              in: "outline",
              in2: "art",
              operator: "out",
              result: "ring"
            }), (0, tw.jsx)("feComponentTransfer", {
              in: "art",
              children: (0, tw.jsx)("feFuncA", {
                type: "linear",
                slope: .55
              })
            }), (0, tw.jsx)("feComposite", {
              in2: "ring",
              operator: "over"
            })]
          }) : (0, tw.jsx)("feComposite", {
            in: "art",
            in2: "outline",
            operator: "over"
          })]
        }, pw), (0, tw.jsx)("image", {
          href: Pw,
          width: hw,
          height: hw,
          filter: `url(#${pw})`,
          onError: () => {
            jw(!0)
          }
        })]
      })
    }
    const gw = (0, Fw.memo)((function(ww) {
      let {
        scope: Pw,
        id: Uw,
        locked: Dw,
        hidden: Kw = !1,
        lockBadge: Qw = !0,
        className: hw
      } = ww;
      const Ew = function(ww) {
          var Pw;
          const [Uw, Dw] = (0, Fw.useState)(null);
          return (0, Fw.useEffect)((() => {
            if (null === ww || ew.has(ww) || !(0, ow.c)(ww)) return;
            let Pw = !0;
            return (0, ow.g)(ww).then((Uw => {
              null !== Uw && (ew.set(ww, Uw), Pw && Dw({
                scope: ww,
                art: Uw
              }))
            })), () => {
              Pw = !1
            }
          }), [ww]), null === ww ? null : (null === Uw || void 0 === Uw ? void 0 : Uw.scope) === ww ? Uw.art : null !== (Pw = ew.get(ww)) && void 0 !== Pw ? Pw : null
        }(Kw ? null : Pw),
        gw = Ew && Object.hasOwn(Ew, Uw) ? Ew[Uw] : null,
        Ww = Kw ? null : function(ww, Pw) {
          var Uw, Fw;
          return null !== (Uw = null === (Fw = jw.f.getDefinition((0, pw.f)(ww, Pw))) || void 0 === Fw ? void 0 : Fw.category) && void 0 !== Uw ? Uw : null
        }(Pw, Uw);
      return (0, tw.jsxs)("span", {
        className: uw()("AchievementIcon", Ww && `AchievementTile-${Ww}`, hw, {
          AchievementIconLocked: Dw
        }),
        "aria-hidden": "true",
        children: [(0, tw.jsxs)("span", {
          className: "AchievementIconFace",
          children: [Kw && (0, tw.jsx)("span", {
            className: "AchievementIconSecretMark",
            children: "?"
          }), null !== gw && (0, tw.jsx)(Zw, {
            src: gw,
            silhouette: Dw
          }, gw)]
        }), Dw && Qw && (0, tw.jsx)("span", {
          className: "AchievementIconLockBadge",
          children: (0, tw.jsx)(Lw.b, {
            name: "lock"
          })
        })]
      })
    }))
  },
  38029: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => uw,
      g: () => jw
    });
    var Fw = Uw(4506);
    const Dw = new Map([
      [Fw.cb, () => Uw.e(354).then((() => Uw(44105))).then((ww => ww.default))]
    ]);

    function uw(ww) {
      return Dw.has(ww)
    }
    async function jw(ww) {
      const Pw = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Dw).get(ww);
      return Pw ? Pw().catch((Pw => (console.error(`Failed to load achievement art for ${ww}`, Pw), null))) : null
    }
  },
  38059: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      showInterestPopup: () => Lw
    });
    Uw(7089);
    var Fw = Uw(76),
      Dw = Uw(1813),
      uw = Uw(4564),
      jw = Uw(7095),
      pw = Uw(6695),
      ow = Uw(1428);

    function Lw() {
      var ww;
      const Pw = {
        saved: !1
      };
      return Dw.NotificationProvider.showCustomPopup({
        body: ww => (0, ow.jsx)(Kw, {
          onSave: Uw => {
            Pw.saved = !0, (0, pw.q)(Uw), ww()
          },
          onSkip: ww
        }),
        middleScreenPopupClassName: "InterestPopup",
        disableExitButton: !0 !== (null === (ww = (0, uw.k)()) || void 0 === ww ? void 0 : ww.pickerCloseButton),
        ignoreBackgroundPress: !0,
        onClose: () => {
          Pw.saved || (0, pw.t)("popup")
        }
      })
    }

    function Kw(ww) {
      let {
        onSave: Pw,
        onSkip: Uw
      } = ww;
      return (0, Fw.useEffect)((() => {
        (0, pw.m)()
      }), []), (0, ow.jsx)(jw.b, {
        onSave: Pw,
        onSkip: Uw,
        padDefaultFocus: !0
      })
    }
  },
  38022: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => Lw
    });
    var Fw = Uw(1527),
      Dw = Uw(1853),
      uw = Uw(5350),
      jw = Uw(5565),
      pw = Uw(5480),
      ow = Uw(1428);

    function Lw(ww) {
      let {
        children: Pw
      } = ww;
      const {
        t: Uw
      } = (0, Fw.F)();
      return (0, ow.jsxs)(jw.c, {
        className: "SocialMenuBox SocialMenuParty",
        children: [(0, ow.jsx)(pw.e, {
          label: (0, ow.jsxs)(ow.Fragment, {
            children: [(0, ow.jsx)(Dw.b, {
              name: "user-group"
            }), " ", Uw("socialBar:party")]
          })
        }), (0, ow.jsx)(uw.e, {}), Pw]
      })
    }
  },
  38053: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => Ew,
      f: () => gw,
      j: () => Zw,
      l: () => nw,
      o: () => Ww,
      p: () => sw
    });
    var Fw = Uw(810),
      Dw = Uw(448),
      uw = Uw(425),
      jw = Uw(38056),
      pw = Uw(472);
    const ow = {
      skyblock: [jw.c]
    };
    var Lw = Uw(797),
      Kw = Uw(157),
      tw = Uw(5130),
      ew = Uw(36),
      Qw = Uw(2360),
      hw = Uw(3111);
    const Ew = {
      listedVariations: null,
      backgroundImage: tw.q,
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

    function Zw(ww, Pw, Uw) {
      var Fw, Dw;
      const uw = Kw.b[ww];
      return (0, Lw.C)(uw) ? null : {
        listedVariations: nw(ww),
        backgroundImage: (0, tw.m)(ww, (0, tw.d)(uw)),
        badges: (0, Qw.filterBadges)(uw.badges),
        category: uw.type,
        title: Uw(uw.title),
        variationTitle: uw.variationTitle ? Uw(uw.variationTitle) : null,
        description: Uw(uw.description),
        ownerSocialPreviewWithoutLocation: null,
        ccu: null !== Pw ? null !== (Fw = Pw[ww]) && void 0 !== Fw ? Fw : 0 : null,
        favourites: null,
        isFavourite: null,
        useRejoinLastLobbyButton: uw.useRejoinLastLobbyButton,
        showWorldsInsteadOfCustomLobbies: uw.showWorldsInsteadOfCustomLobbies,
        canCreateCustomLobbies: null === (Dw = uw.canCreateCustomLobbies) || void 0 === Dw || Dw,
        countdownInformation: (0, hw.l)(ww)
      }
    }

    function gw(ww, Pw) {
      const Uw = Kw.h[ww.schematicId];
      return {
        listedVariations: [],
        backgroundImage: (0, tw.h)(ww, "large"),
        badges: [],
        category: ww.gameCategory,
        title: void 0 !== (null === Uw || void 0 === Uw ? void 0 : Uw.title) ? Pw(Uw.title) : ww.name,
        variationTitle: null,
        description: void 0 !== (null === Uw || void 0 === Uw ? void 0 : Uw.description) ? Pw(Uw.description) : ww.description,
        ownerSocialPreviewWithoutLocation: "owner" in ww ? ww.owner : null,
        ccu: ww.ccu,
        favourites: ww.favourites,
        isFavourite: null,
        useRejoinLastLobbyButton: "persistWorld" in ww ? ww.persistWorld : null,
        showWorldsInsteadOfCustomLobbies: !1,
        canCreateCustomLobbies: !0,
        countdownInformation: null
      }
    }

    function Ww(ww, Pw, Uw, uw) {
      var jw;
      const pw = ww => {
          const Uw = (0, Fw.s)(ww),
            Dw = Pw.find((Pw => "custom" === Pw.type ? Pw.schematicId === Uw : Pw.gameNameWithVariation === ww));
          return Dw ? [...Dw.recentLobbies] : []
        },
        ow = (0, Qw.getRecentGameNameWithVariationLobbiesKey)(ww),
        Lw = null !== (jw = ew.h.getItem(ow)) && void 0 !== jw ? jw : [],
        Kw = [...pw(ww), ...Lw],
        tw = [];
      for (const Fw of Kw)(0, Dw.I)(Fw) && !tw.includes(Fw) && tw.push(Fw);
      let hw = Kw;
      if (Uw) {
        const ww = pw("classic_worlds"),
          Pw = Kw.filter((Pw => !ww.includes(Pw)));
        hw = [...ww, ...Pw]
      }
      const Ew = [],
        Zw = !1 === uw ? [] : hw;
      for (const Fw of Zw)(0, Dw.I)(Fw) || Ew.includes(Fw) || Ew.push(Fw);
      return {
        recentlyPlayedPublicLobbies: tw,
        recentlyPlayedCustomLobbies: Ew
      }
    }

    function nw(ww) {
      var Pw, Uw, Fw;
      return null !== (Pw = null !== (Uw = (0, uw.j)() ? function(ww) {
        for (const [Pw, Uw] of Object.entries(ow)) {
          const Fw = [Pw, ...Uw.map((ww => (0, pw.Vb)(Pw, ww)))];
          if (Fw.includes(ww)) return Fw
        }
        return null
      }(ww) : null) && void 0 !== Uw ? Uw : null === (Fw = Kw.b[ww]) || void 0 === Fw ? void 0 : Fw.listedVariations) && void 0 !== Pw ? Pw : null
    }

    function sw(ww) {
      var Pw, Uw;
      const Fw = nw(ww);
      if (!Fw || 0 === Fw.length || Fw.includes(ww)) return ww;
      const Dw = ew.h.getItem((0, hw.p)(ww));
      return Dw && Fw.includes(Dw) ? Dw : null !== (Pw = null === (Uw = Kw.b[ww]) || void 0 === Uw ? void 0 : Uw.defaultListedVariation) && void 0 !== Pw ? Pw : Fw[0]
    }
  },
  38011: (ww, Pw, Uw) => {
    Uw.r(Pw), Uw.d(Pw, {
      default: () => mD,
      shippedHomeDesignId: () => fD
    });
    var Fw = Uw(1390),
      Dw = Uw.n(Fw),
      uw = Uw(76),
      jw = Uw(2030),
      pw = Uw(18),
      ow = Uw(1392),
      Lw = Uw(1401),
      Kw = Uw(5638),
      tw = Uw(1434),
      ew = Uw(1448),
      Qw = Uw(1182);
    const hw = 16,
      Ew = {
        "320x50": [320, 50],
        "320x100": [320, 100],
        "300x250": [300, 250],
        "728x90": [728, 90],
        "160x600": [160, 600]
      };

    function Zw(ww) {
      return Ew[ww]
    }

    function gw(ww, Pw) {
      return hw + (Pw ? 16 : 0) + Ew[ww][1] + 8
    }

    function Ww(ww, Pw, Uw) {
      return Ew[ww][0] + 32 + (Uw ? 28 : 0) <= Pw
    }

    function nw(ww, Pw, Uw) {
      let Fw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "on";
      const Dw = (0, ew.k)(Pw, Uw),
        uw = "off" === Fw ? null : function(ww, Pw, Uw) {
          var Fw;
          const Dw = (0, ew.k)(Pw, Uw);
          return null !== (Fw = ("tablet" === ww ? ["728x90", "320x50"] : ["320x50"]).find((ww => Ww(ww, Pw, !Dw) && Ew[ww][1] <= .2 * Uw && gw(ww, Dw) <= .3 * Uw))) && void 0 !== Fw ? Fw : null
        }(ww, Pw, Uw);
      if (!Dw) {
        const Pw = "tablet" === ww ? "fitBox" : null;
        if ("railInstead" === Fw && "tablet" === ww && 664 <= Uw) return {
          anchor: null,
          rail: "160x600",
          inFlow: null,
          tile: "native",
          page: Pw
        };
        const Dw = null === uw ? 0 : gw(uw, !1);
        return {
          anchor: uw,
          rail: "tablet" === ww && 664 + Dw <= Uw ? "160x600" : null,
          inFlow: null,
          tile: "native",
          page: Pw
        }
      }
      let jw = null;
      return "tablet" === ww && Ww("728x90", Pw, !1) ? jw = "728x90" : Ww("320x100", Pw, !1) && (jw = "320x100"), {
        anchor: uw,
        rail: null,
        inFlow: jw,
        tile: "native",
        page: null
      }
    }

    function sw(ww, Pw, Uw, Fw, Dw) {
      var uw;
      return "desktop" === ww ? "none" : null !== (uw = nw(ww, Uw, Fw, Dw)[Pw]) && void 0 !== uw ? uw : "none"
    }
    var aw = Uw(4564),
      Aw = Uw(1316),
      lw = Uw(1428);

    function dw(ww) {
      var Pw, Uw;
      let {
        covered: Fw = !1
      } = ww;
      const hw = function() {
          const {
            hideAds: ww
          } = (0, pw.p)(["hideAds"]);
          return (0, tw.e)() && !ww
        }(),
        Ew = function() {
          var ww, Pw;
          const {
            menuCoversPage: Uw,
            gameState: Fw
          } = (0, pw.p)(["menuCoversPage", "gameState"]), Dw = (0, ow.f)();
          return (Lw.b && !0 === (null === (ww = (0, aw.k)()) || void 0 === ww || null === (Pw = ww.ads) || void 0 === Pw ? void 0 : Pw.everyPage) || !Dw && !Uw) && ("landingPage" === Fw || "studio" === Fw)
        }(),
        Ww = function(ww) {
          var Pw, Uw, Fw;
          const Dw = (0, Aw.d)(),
            uw = null !== (Pw = null === (Uw = (0, aw.k)()) || void 0 === Uw || null === (Fw = Uw.ads) || void 0 === Fw ? void 0 : Fw.anchor) && void 0 !== Pw ? Pw : "on",
            pw = (0, Qw.k)(((Pw, Uw) => sw(Dw, ww, Pw, Uw, uw))),
            ow = (0, Qw.k)(((Pw, Uw) => sw(Dw, ww, Pw, Uw, "on")));
          return "/" === (0, jw.t)().pathname ? pw : ow
        }("anchor"),
        nw = (0, Qw.k)(ew.k),
        dw = hw && "none" !== Ww,
        Hw = !0 === (null === (Pw = (0, aw.k)()) || void 0 === Pw || null === (Uw = Pw.ads) || void 0 === Uw ? void 0 : Uw.flush);
      let qw = null;
      if (dw && (qw = Hw ? Zw(Ww)[1] : gw(Ww, nw)), (0, uw.useLayoutEffect)((() => {
          const ww = document.documentElement.classList;
          return ww.add("HomeDesignAnchorAd"), () => {
            ww.remove("HomeDesignAnchorAd")
          }
        }), []), (0, uw.useLayoutEffect)((() => {
          if (null === qw) return;
          const ww = document.documentElement.style;
          return ww.setProperty("--home-ad-anchor-clearance", Hw ? `calc(${qw}px + max(var(--notchBottom), env(safe-area-inset-bottom, 0px)))` : `calc(${qw-8}px + max(var(--notchBottom), env(safe-area-inset-bottom, 0px), 8px))`), () => {
            ww.removeProperty("--home-ad-anchor-clearance")
          }
        }), [qw, Hw]), !dw) return null;
      const [Mw, mw] = Zw(Ww);
      return (0, lw.jsxs)("aside", {
        className: Dw()("HomeDesignAd", "HomeDesignAd-anchor", {
          HomeDesignAdHidden: !Ew,
          HomeDesignAdFlush: Hw
        }),
        "aria-label": "Advertisement",
        children: [!Hw && (0, lw.jsx)("span", {
          className: "HomeDesignAdLabel",
          children: "Ad"
        }), (0, lw.jsx)(Kw.d, {
          info: {
            adType: "leaderboard",
            adId: 3,
            adAlias: "banner_homepage"
          },
          sizeInfo: {
            maxDims: {
              width: Mw,
              height: mw
            }
          },
          showing: Ew,
          covered: Fw,
          noFillShowBloxdAdProbability: 0
        })]
      })
    }
    var Hw = Uw(97),
      qw = Uw(5342),
      Mw = Uw(7171),
      mw = Uw(6524),
      fw = Uw(6528),
      Bw = Uw(5443),
      zw = (Uw(38013), Uw(2180)),
      Yw = Uw(38022);

    function Sw() {
      return (0, zw.g)(), (0, lw.jsx)("div", {
        className: "SocialMenu PartyHomeOldPage",
        children: (0, lw.jsx)("div", {
          className: "SocialMenuSide",
          children: (0, lw.jsx)(Yw.d, {})
        })
      })
    }
    let iw = !1;
    const kw = new Set;

    function xw(ww) {
      iw = ww;
      for (const Pw of kw) Pw()
    }

    function Gw() {
      ow.b.close(), xw(!0)
    }

    function vw() {
      xw(!1)
    }

    function Cw() {
      const [ww, Pw] = (0, uw.useState)(iw);
      return (0, uw.useEffect)((() => {
        const ww = () => {
          Pw(iw)
        };
        return kw.add(ww), ww(), () => {
          kw.delete(ww)
        }
      }), []), ww
    }

    function yw() {
      var ww, Pw;
      const Uw = Cw();
      (0, uw.useLayoutEffect)((() => {
        if (Uw) return pw.d.set({
          menuCoversPage: !0
        }), () => {
          pw.d.set({
            menuCoversPage: !1
          })
        }
      }), [Uw]);
      const Fw = !0 === (null === (ww = (0, aw.k)()) || void 0 === ww ? void 0 : ww.partyPageUnderPopups),
        Dw = (0, ow.n)(),
        jw = (0, uw.useRef)(Dw);
      return (0, uw.useEffect)((() => {
        const ww = null === jw.current && null !== Dw;
        jw.current = Dw, Uw && Fw && ww && vw()
      }), [Uw, Fw, Dw]), Uw ? (0, Hw.createPortal)((0, lw.jsxs)("div", {
        className: "H16PartyPage",
        children: [(0, lw.jsxs)("div", {
          className: "H16PartyPageBody",
          children: [(0, Bw.b)() && (0, lw.jsx)(Sw, {}), !(0, Bw.b)() && (0, lw.jsx)(qw.b, {
            close: vw,
            error: null,
            partyTop: (0, lw.jsx)(Mw.e, {
              onPartyPage: !0
            }),
            givesWay: !Fw
          })]
        }), (0, lw.jsx)(fw.b, {
          inPage: !0
        }), (0, lw.jsx)(mw.f, {
          overMenu: !0,
          onClick: vw,
          balance: !1
        })]
      }), null !== (Pw = Fw ? document.querySelector(".WholeAppWrapperInner") : null) && void 0 !== Pw ? Pw : document.body) : null
    }
    var Rw = Uw(2926);
    let Ow = !1;
    const Tw = new Set;

    function Jw(ww) {
      Ow = ww;
      for (const Pw of Tw) Pw()
    }

    function Vw() {
      Jw(!1)
    }

    function rw() {
      const [ww, Pw] = (0, uw.useState)(Ow);
      return (0, uw.useEffect)((() => {
        const ww = () => {
          Pw(Ow)
        };
        return Tw.add(ww), ww(), () => {
          Tw.delete(ww)
        }
      }), []), ww
    }

    function Iw() {
      const ww = rw(),
        Pw = (0, uw.useRef)(null);
      return (0, uw.useLayoutEffect)((() => {
        if (ww) return pw.d.set({
          menuCoversPage: !0
        }), () => {
          pw.d.set({
            menuCoversPage: !1
          })
        }
      }), [ww]), ww ? (0, Hw.createPortal)((0, lw.jsxs)("div", {
        className: "H20AlertsPage",
        children: [(0, lw.jsx)(Rw.e, {
          containerRef: Pw,
          anchor: null,
          close: Vw
        }), (0, lw.jsx)(mw.f, {
          overMenu: !0,
          onClick: Vw
        })]
      }), document.body) : null
    }
    var Xw = Uw(4508),
      Nw = Uw(4506),
      bw = Uw(978),
      wP = Uw(38027),
      PP = Uw(2014),
      UP = Uw(6008),
      FP = Uw(4534),
      DP = Uw(6016);
    let uP = 0;
    var jP = Uw(459),
      pP = Uw(868),
      oP = Uw(127),
      LP = Uw(2900),
      KP = Uw(3228),
      tP = Uw(1813),
      eP = Uw(3113),
      QP = Uw(4459),
      hP = Uw(3239),
      EP = Uw(4569),
      ZP = Uw(6695),
      gP = Uw(4511),
      WP = Uw(1527),
      nP = Uw(5127),
      sP = Uw(5321),
      aP = Uw(5299);
    const AP = 2 * Math.PI * 13;

    function lP(ww) {
      let {
        pass: Pw
      } = ww;
      return (0, lw.jsxs)("span", {
        className: "H1PassRing",
        role: "img",
        "aria-label": `Tier ${Pw.tier}`,
        children: [(0, lw.jsxs)("svg", {
          viewBox: "0 0 32 32",
          "aria-hidden": "true",
          children: [(0, lw.jsx)("circle", {
            className: "H1PassRingTrack",
            cx: "16",
            cy: "16",
            r: 13
          }), (0, lw.jsx)("circle", {
            className: "H1PassRingFill",
            cx: "16",
            cy: "16",
            r: 13,
            strokeDasharray: `${AP*Pw.progress} ${AP}`,
            transform: "rotate(-90 16 16)"
          })]
        }), (0, lw.jsx)("span", {
          className: "H1PassRingTier",
          children: Pw.tier
        })]
      })
    }

    function dP(ww, Pw, Uw) {
      tP.NotificationProvider.showCustomPopup({
        body: () => (0, lw.jsx)(QP.c, {
          title: ww,
          subtitle: Pw,
          links: Uw
        })
      })
    }
    const HP = "mobileIos" !== pP.siteUsed && "mobileAndroid" !== pP.siteUsed && "crazygames" !== pP.siteUsed && "desktopMicrosoftStore" !== pP.siteUsed && "msnPlay" !== pP.siteUsed;

    function qP(ww) {
      var Pw, Uw;
      let {
        openFriends: Fw,
        goHome: Dw,
        scrollToVideos: uw,
        isHomeRoot: jw,
        tablet: Lw
      } = ww;
      const {
        t: Kw
      } = (0, WP.F)(), {
        friends: tw,
        requests: ew,
        invites: Qw
      } = (0, zw.l)(), {
        partyInformation: hw
      } = (0, eP.k)(), {
        unreadCount: Ew
      } = (0, LP.l)(), Zw = (0, hP.L)(), {
        storeShown: gw,
        pointing: Ww
      } = (0, EP.e)(), {
        state: nw
      } = (0, ZP.C)(), sw = function() {
        var ww, Pw, Uw;
        const Fw = (0, sP.g)(),
          Dw = (0, sP.f)();
        if (null === Fw || "noSeason" === Dw.status) return null;
        const uw = "loaded" === Dw.status ? Dw.view : null,
          jw = Date.now(),
          pw = null === uw ? jw < Fw.endsAtMs : (0, aP.u)(uw, jw);
        return {
          tier: null !== (ww = null === uw || void 0 === uw ? void 0 : uw.tier) && void 0 !== ww ? ww : 0,
          progress: null === uw || uw.xpForNextTier <= 0 ? 0 : uw.xpIntoTier / uw.xpForNextTier,
          claimable: null !== (Pw = null === uw || void 0 === uw ? void 0 : uw.claimable.length) && void 0 !== Pw ? Pw : 0,
          timeLeft: pw ? `${(0,nP.b)(((null!==(Uw=null===uw||void 0===uw?void 0:uw.endsAtMs)&&void 0!==Uw?Uw:Fw.endsAtMs)-jw)/6e4).split(" ")[0]} left` : null,
          gifting: null !== Fw.gifting
        }
      }(), aw = (0, gP.g)(), Aw = (0, zw.f)(tw).length, dw = [];
      let Hw;
      Qw.length > 0 && dw.push({
        text: 1 === Qw.length ? Kw("socialBar:inviteCountShortOne") : Kw("socialBar:inviteCountShort", {
          count: Qw.length
        })
      }), ew.length > 0 && dw.push({
        text: 1 === ew.length ? Kw("socialBar:friendRequestCountShortOne") : Kw("socialBar:friendRequestCountShort", {
          count: ew.length
        })
      }), Aw > 0 && dw.push({
        text: Kw("socialBar:onlineFriendCountShort", {
          count: Aw
        }),
        online: !0
      }), null !== sw && sw.claimable > 0 ? Hw = `Claim ${sw.claimable}` : null !== sw && Lw && null !== sw.timeLeft && (Hw = sw.timeLeft);
      return [null === sw ? null : {
        id: "pass",
        label: "Pass",
        icon: "star",
        glyph: (0, lw.jsx)(lP, {
          pass: sw
        }),
        badge: Hw,
        railRank: 4,
        run: () => {
          (0, KP.c)("homeStrip")
        }
      }, {
        id: "home",
        label: "Home",
        icon: "house",
        railRank: 1,
        current: jw,
        to: "/",
        run: Dw
      }, oP.featureFlags.useSocialFeatures ? {
        id: "friends",
        label: null === hw ? "Friends" : `Party (${hw.memberSocialPreviews.length+1})`,
        icon: "user-group",
        badge: null === (Pw = dw.at(0)) || void 0 === Pw ? void 0 : Pw.text,
        badgeOnline: null === (Uw = dw.at(0)) || void 0 === Uw ? void 0 : Uw.online,
        secondBadge: dw.at(1),
        railRank: 2,
        run: Fw
      } : null, {
        id: "create",
        label: Kw("general:create"),
        icon: "hammer",
        railRank: 3,
        to: "/studio"
      }, gw ? {
        id: "shop",
        label: "Shop",
        icon: "store",
        badge: null !== Zw || Ww ? "New" : void 0,
        railRank: 5,
        run: () => {
          (0, hP.t)({
            mode: "self",
            source: "homeHeader"
          })
        }
      } : null, {
        id: "search",
        label: Kw("general:search"),
        icon: "magnifying-glass",
        railRank: 6,
        run: () => {
          pw.d.set({
            searchOpen: !0
          })
        }
      }, {
        id: "alerts",
        label: "Alerts",
        icon: "bell",
        badge: Ew > 0 ? `${Ew} new` : void 0,
        railRank: null
      }, {
        id: "settings",
        label: "Settings",
        icon: "gear",
        railRank: null,
        run: () => {
          ow.b.openPage(jP.p.SETTINGS)
        }
      }, null !== sw && sw.gifting ? {
        id: "gifting",
        label: "Gifting",
        icon: "gift",
        railRank: null,
        run: () => {
          (0, KP.c)("homeStripGifting", "gifting")
        }
      } : null, jw && (0, ZP.k)(nw) ? {
        id: "picks",
        label: "Change picks",
        icon: "gamepad",
        railRank: null,
        run: ZP.l
      } : null, oP.featureFlags.canUseYoutubeHomepage && jw ? {
        id: "videos",
        label: "Videos",
        icon: "video",
        railRank: null,
        run: uw
      } : null, {
        id: "socials",
        label: "Follow us",
        icon: "comment-dots",
        railRank: null,
        run: () => {
          dP(Kw("homePage:socialsPopupTitle"), Kw("homePage:socialsPopupSubtitle"), jP.vc)
        }
      }, HP ? {
        id: "apps",
        label: "Get the app",
        icon: "download",
        railRank: null,
        run: () => {
          dP(Kw("homePage:appsPopupTitle"), Kw("homePage:appsPopupSubtitle"), jP.H)
        }
      } : null, aw ? {
        id: "install",
        label: Kw("general:install"),
        icon: "download",
        railRank: null,
        run: () => {
          (0, gP.c)()
        }
      } : null].filter((ww => null !== ww))
    }

    function MP(ww, Pw) {
      return `${ww<600&&Pw>=ww?"bar":"rail"} ${Pw>500&&ww>=600?"tablet":"phone"} ${ww>Pw?"sideways":"upright"} ${Pw}`
    }

    function mP() {
      const [ww, Pw, Uw, Fw] = (0, Qw.k)(MP).split(" ");
      return {
        bar: "bar" === ww,
        tablet: "tablet" === Pw,
        sideways: "sideways" === Uw,
        height: Number(Fw)
      }
    }

    function fP() {
      const [ww, Pw] = (0, uw.useState)({
        left: 0,
        right: 0,
        bottom: 0
      });
      return [ww, (0, uw.useMemo)((() => {
        const ww = ww => {
          let Uw = null;
          return Fw => {
            var Dw;
            null === (Dw = Uw) || void 0 === Dw || Dw.disconnect(), Uw = null, null !== Fw && (Uw = new ResizeObserver((() => {
              const Uw = "bottom" === ww ? Fw.offsetHeight : Fw.offsetWidth;
              Pw((Pw => Pw[ww] === Uw ? Pw : {
                ...Pw,
                [ww]: Uw
              }))
            })), Uw.observe(Fw, {
              box: "border-box"
            }))
          }
        };
        return {
          left: ww("left"),
          right: ww("right"),
          bottom: ww("bottom")
        }
      }), [])]
    }

    function BP() {
      var ww, Pw;
      const Uw = null !== (ww = null === (Pw = screen.orientation) || void 0 === Pw ? void 0 : Pw.angle) && void 0 !== ww ? ww : "number" === typeof window.orientation ? window.orientation : 0;
      return 90 === Uw ? "left" : 270 === Uw || -90 === Uw ? "right" : null
    }

    function zP() {
      const [ww, Pw] = (0, uw.useState)(BP);
      return (0, uw.useEffect)((() => (0, Qw.n)((() => {
        Pw(BP())
      }))), []), ww
    }

    function YP(ww, Pw) {
      return ww.left !== ww.right ? ww.right > ww.left ? "right" : "left" : ww.left > 0 && null !== Pw ? Pw : "left"
    }
    var SP = Uw(1853),
      iP = Uw(1604);

    function kP(ww) {
      let {
        badge: Pw
      } = ww;
      return (0, lw.jsx)("span", {
        className: Dw()("H1ActionBadge", {
          H1ActionBadgeOnline: !0 === Pw.online
        }),
        children: Pw.text
      })
    }

    function xP(ww) {
      var Pw;
      let {
        action: Uw,
        look: Fw,
        expanded: uw,
        selected: jw = !1
      } = ww;
      const pw = [];
      void 0 !== Uw.badge && pw.push({
        text: Uw.badge,
        online: Uw.badgeOnline
      }), void 0 !== Uw.secondBadge && pw.push(Uw.secondBadge);
      const ow = pw.length > 1,
        Lw = Dw()({
          nav: "H1NavItem",
          tile: "H1Tile",
          head: "H1HeadLink"
        } [Fw], `H1Action-${Uw.id}`, {
          H1NavItemCurrent: jw,
          H1ActionStacked: ow
        }),
        Kw = (0, lw.jsxs)(lw.Fragment, {
          children: [!ow && (0, lw.jsx)("span", {
            className: "H1ActionGlyph",
            children: null !== (Pw = Uw.glyph) && void 0 !== Pw ? Pw : (0, lw.jsx)(SP.b, {
              name: Uw.icon
            })
          }), ow && (0, lw.jsx)("span", {
            className: "H1ActionBadges",
            children: pw.map((ww => (0, lw.jsx)(kP, {
              badge: ww
            }, ww.text)))
          }), (0, lw.jsx)("span", {
            className: "H1ActionLabel",
            children: Uw.label
          }), 1 === pw.length && (0, lw.jsx)(kP, {
            badge: pw[0]
          })]
        });
      return void 0 !== Uw.to ? (0, lw.jsx)(PP.LinkPreserveSearch, {
        to: Uw.to,
        className: Lw,
        "aria-current": !0 === Uw.current ? "page" : void 0,
        "data-pad-focusable": !0,
        showPress: !0,
        onClick: ww => {
          var Pw;
          !0 === Uw.current && ww.preventDefault(), null === (Pw = Uw.run) || void 0 === Pw || Pw.call(Uw)
        },
        children: Kw
      }) : (0, lw.jsx)("button", {
        type: "button",
        className: Lw,
        "aria-expanded": uw,
        "data-pad-focusable": !0,
        ...iP.h,
        onClick: Uw.run,
        children: Kw
      })
    }

    function GP(ww) {
      let {
        actions: Pw,
        moreBadge: Uw,
        open: Fw,
        onMore: Dw
      } = ww;
      return (0, lw.jsxs)("nav", {
        className: "H1Nav",
        "aria-label": "Home",
        children: [Pw.map((ww => {
          const Pw = "friends" === ww.id ? "friends" === Fw : void 0;
          return (0, lw.jsx)(xP, {
            action: ww,
            look: "nav",
            expanded: Pw,
            selected: null === Fw ? !0 === ww.current : !0 === Pw
          }, ww.id)
        })), (0, lw.jsx)(xP, {
          action: {
            id: "more",
            label: "More",
            icon: "ellipsis",
            badge: Uw,
            railRank: null,
            run: Dw
          },
          look: "nav",
          expanded: "more" === Fw,
          selected: "more" === Fw
        })]
      })
    }
    var vP = Uw(1612),
      CP = Uw(4516),
      yP = Uw(2894),
      RP = Uw(5330),
      OP = Uw(4680),
      cP = Uw(4694),
      TP = Uw(4232),
      JP = Uw(2725),
      VP = Uw(1943);

    function rP(ww) {
      let {
        action: Pw
      } = ww;
      return (0, lw.jsxs)("div", {
        className: "H1Tile H1TileAlerts",
        children: [(0, lw.jsx)(yP.b, {
          placement: "socialBar"
        }), (0, lw.jsx)("span", {
          className: "H1ActionLabel",
          children: Pw.label
        }), void 0 !== Pw.badge && (0, lw.jsx)(kP, {
          badge: {
            text: Pw.badge
          }
        })]
      })
    }

    function IP(ww) {
      let {
        actions: Pw,
        close: Uw,
        label: Fw = "More"
      } = ww;
      const Dw = (0, uw.useRef)(null);
      (0, vP.r)("overlay", Dw, Uw);
      const jw = (0, OP.h)(),
        pw = (0, JP.usePurchasesAllowed)();
      return (0, lw.jsxs)("div", {
        ref: Dw,
        className: "H1Sheet H1MoreSheet",
        role: "dialog",
        "aria-label": Fw,
        children: [(0, lw.jsxs)("div", {
          className: "H1SheetHead",
          children: [(0, lw.jsx)(CP.c, {}), (0, lw.jsxs)(VP.P, {
            className: "H1SheetClose",
            onClick: Uw,
            children: [(0, lw.jsx)(SP.b, {
              name: "xmark"
            }), (0, lw.jsx)("span", {
              children: "Close"
            })]
          })]
        }), (0, lw.jsxs)("div", {
          className: "H1SheetBody",
          children: [(0, lw.jsxs)("div", {
            className: "H1MoreProfile",
            children: [(0, lw.jsx)(RP.d, {}), pw && null !== jw && (0, lw.jsx)(cP.e, {
              kind: jw,
              labelKeys: (0, TP.p)(Date.now()).socialBarKeys,
              className: "H1MoreRank",
              source: "socialBar"
            })]
          }), (0, lw.jsx)("div", {
            className: "H1Tiles",
            children: Pw.map((ww => "alerts" === ww.id ? (0, lw.jsx)(rP, {
              action: ww
            }, ww.id) : (0, lw.jsx)(xP, {
              action: ww,
              look: "tile"
            }, ww.id)))
          }), (0, lw.jsxs)("footer", {
            className: "H1SheetFooter",
            children: [(0, lw.jsx)(PP.LinkPreserveSearch, {
              to: "/terms-of-service",
              onClick: Uw,
              children: "Terms of Service"
            }), (0, lw.jsx)(PP.LinkPreserveSearch, {
              to: "/privacy-policy",
              onClick: Uw,
              children: "Privacy Policy"
            })]
          })]
        })]
      })
    }
    var XP = Uw(1951),
      NP = Uw(5459),
      bP = Uw(5515),
      wU = Uw(5336),
      PU = Uw(5353),
      UU = Uw(5517),
      FU = Uw(5506),
      DU = Uw(5478);

    function uU() {
      ow.b.openPage(jP.p.SOCIAL)
    }

    function jU(ww) {
      let {
        close: Pw,
        children: Uw
      } = ww;
      const Fw = (0, uw.useRef)(null);
      (0, vP.r)("overlay", Fw, Pw);
      const {
        followsLeader: Dw
      } = (0, eP.k)(), {
        loading: jw,
        friends: pw,
        requests: ow,
        sameNetwork: Lw
      } = (0, zw.l)(), {
        leftGame: Kw,
        coPlayers: tw
      } = (0, UU.l)(!0), ew = (0, bP.d)(pw, Lw);
      return (0, lw.jsxs)("div", {
        ref: Fw,
        className: "H1Sheet H1FriendsDrawer",
        role: "dialog",
        "aria-label": "Friends",
        children: [(0, lw.jsxs)("div", {
          className: "H1SheetHead",
          children: [(0, lw.jsx)(wU.d, {
            surface: "sidebar",
            wide: !0
          }), (0, lw.jsxs)(VP.P, {
            className: "H1SheetClose",
            onClick: Pw,
            children: [(0, lw.jsx)(SP.b, {
              name: "xmark"
            }), (0, lw.jsx)("span", {
              children: "Close"
            })]
          })]
        }), (0, lw.jsxs)("div", {
          className: "H1FriendsMain",
          children: [Uw, (0, lw.jsxs)("div", {
            className: "H1FriendsTop",
            children: [(0, lw.jsx)(Mw.e, {}), ow.length > 0 && (0, lw.jsxs)(VP.W, {
              className: "H1FriendsRequests",
              showPress: !0,
              onClick: uU,
              analyticsClick: {
                id: "social.open_menu",
                value: "friends_header"
              },
              children: [(0, lw.jsx)(SP.b, {
                name: "user-plus"
              }), " ", 1 === ow.length ? "1 friend request" : `${ow.length} friend requests`]
            })]
          }), (0, lw.jsxs)("div", {
            className: "H1FriendsList",
            children: [null !== Kw && tw.length > 0 && (0, lw.jsx)(UU.e, {
              leftGame: Kw,
              coPlayers: tw,
              inSidebar: !0
            }), jw && (0, lw.jsx)(XP.d, {}), !jw && Lw.length > 0 && (0, lw.jsxs)("section", {
              className: "H1FriendsSection",
              children: [(0, lw.jsxs)("h3", {
                className: "H1FriendsSectionTitle",
                children: [(0, lw.jsx)(SP.b, {
                  name: "wifi"
                }), " On your network"]
              }), (0, lw.jsx)(FU.c, {
                players: Lw,
                friends: pw,
                followsLeader: Dw
              })]
            }), !jw && ew.length > 0 && (0, lw.jsxs)("section", {
              className: "H1FriendsSection",
              children: [(0, lw.jsxs)("h3", {
                className: "H1FriendsSectionTitle",
                children: ["All friends (", pw.length, ")"]
              }), (0, lw.jsx)(DU.e, {
                lazyLoadedClassName: "PlayerRows",
                observerUpdateDeps: [pw, Lw],
                observerRoot: "H1FriendsMain",
                children: ew.map(((ww, Pw) => (0, lw.jsx)(PU.e, {
                  playerSocialPreview: ww,
                  isFriend: !0,
                  hideFriendBadge: !0,
                  onFriendRemoved: ww => {
                    zw.d.removeFriendFromState(ww)
                  },
                  zIndex: ew.length - Pw,
                  children: (0, lw.jsx)(PU.b, {
                    friend: ww,
                    followsLeader: Dw,
                    analyticsSurface: "social_bar"
                  })
                }, `${ww.name}_${ww.isError}`)))
              })]
            })]
          }), (0, lw.jsxs)("div", {
            className: "H1FriendsFoot",
            children: [(0, lw.jsxs)(VP.W, {
              className: "H1FriendsFootButton",
              showPress: !0,
              onClick: uU,
              analyticsClick: {
                id: "social.open_menu",
                value: "no_friends_add"
              },
              children: [(0, lw.jsx)(SP.b, {
                name: "user-plus"
              }), " Add friend"]
            }), (0, lw.jsx)(NP.b, {
              surface: "home_no_friends"
            })]
          })]
        })]
      })
    }
    var pU = Uw(3064),
      oU = Uw(4275),
      LU = Uw(6584);

    function KU(ww) {
      let {
        invite: Pw
      } = ww;
      const {
        t: Uw
      } = (0, WP.F)();
      return (0, lw.jsxs)("li", {
        className: "H1Invite",
        children: [(0, lw.jsx)("span", {
          className: "H1InviteFace",
          children: (0, lw.jsx)(oU.e, {
            invite: Pw
          })
        }), (0, lw.jsx)("span", {
          className: "H1InviteText",
          children: (0, lw.jsx)(oU.i, {
            invite: Pw
          })
        }), "playRequest" === Pw.destination.kind && (0, lw.jsx)("span", {
          className: "H1InviteAnswers",
          children: (0, lw.jsx)(LU.g, {
            invite: Pw,
            showKeys: !1,
            surface: "toast"
          })
        }), "playRequest" !== Pw.destination.kind && (0, lw.jsx)(VP.n, {
          className: "H1InviteJoin",
          analyticsClick: (0, pU.i)(Pw, !0, "social_menu"),
          onClick: () => {
            (0, pU.e)(Pw)
          },
          children: Uw("general:join")
        })]
      })
    }

    function tU() {
      const {
        invites: ww
      } = (0, zw.l)();
      return 0 === ww.length ? null : (0, lw.jsx)("ul", {
        className: "H1Invites",
        "aria-label": "Invites",
        children: ww.map((ww => (0, lw.jsx)(KU, {
          invite: ww
        }, ww.id)))
      })
    }

    function eU(ww) {
      const {
        t: Pw
      } = (0, WP.F)(), {
        friends: Uw,
        requests: Fw,
        invites: Dw
      } = (0, zw.l)(), {
        leftGame: uw,
        coPlayers: jw
      } = (0, UU.l)(!0);
      if (Dw.length > 0) return {
        text: ww ? String(Dw.length) : 1 === Dw.length ? Pw("socialBar:inviteCountShortOne") : Pw("socialBar:inviteCountShort", {
          count: Dw.length
        }),
        online: !1
      };
      if (null !== uw && jw.length > 0) return {
        text: "Add players",
        online: !1
      };
      if (Fw.length > 0) {
        const Uw = 1 === Fw.length ? Pw("socialBar:friendRequestCountShortOne") : Pw("socialBar:friendRequestCountShort", {
          count: Fw.length
        });
        return {
          text: ww ? String(Fw.length) : Uw,
          online: !1
        }
      }
      const pw = (0, zw.f)(Uw).length;
      return pw > 0 ? {
        text: Pw("socialBar:onlineFriendCountShort", {
          count: pw
        }),
        online: !0
      } : null
    }
    var QU = Uw(148),
      hU = Uw(1368),
      EU = Uw(157),
      ZU = Uw(3111),
      gU = Uw(7167),
      WU = Uw(2050),
      nU = Uw(36),
      sU = Uw(3107),
      aU = Uw(7241),
      AU = Uw(38053),
      lU = Uw(6976),
      dU = Uw(2162),
      HU = Uw(1185);

    function qU(ww, Pw) {
      var Uw;
      const Fw = EU.b[Pw];
      return ww(null !== (Uw = Fw.variationTitle) && void 0 !== Uw ? Uw : Fw.title)
    }

    function MU(ww) {
      var Pw;
      let {
        flip: Uw,
        close: Fw
      } = ww;
      const {
        t: jw
      } = (0, WP.F)(), pw = (0, PP.useNavigatePreserveSearch)(), {
        game: ow,
        flippedAt: Lw
      } = Uw, Kw = null !== (Pw = (0, AU.l)(ow)) && void 0 !== Pw ? Pw : [], [tw, ew] = (0, uw.useState)((() => (0, AU.p)(ow))), Qw = (0, sU.r)({
        kind: "play",
        gameNameWithVariation: tw,
        lobbyName: null
      }), hw = (0, uw.useRef)(null), [Ew, Zw] = (0, uw.useState)(!1);
      return (0, uw.useEffect)((() => {
        const ww = window.setTimeout((() => {
          Zw(!0)
        }), 250 - (performance.now() - Lw));
        return () => {
          window.clearTimeout(ww)
        }
      }), [Lw]), (0, uw.useEffect)((() => {
        const ww = () => {
          hw.current.scrollIntoView({
            block: "nearest",
            behavior: "smooth"
          })
        };
        return ww(), (0, HU.j)("(orientation: portrait)", ww)
      }), []), (0, vP.r)("overlay", hw, Fw), (0, uw.useEffect)((() => (0, dU.o)(Fw)), [Fw]), (0, lw.jsx)("div", {
        ref: hw,
        className: Dw()("H10Face", {
          H10FaceModes: Kw.length > 1,
          H10FaceArming: !Ew
        }),
        role: "group",
        "aria-label": qU(jw, ow),
        children: (0, lw.jsxs)("div", {
          className: "H10FaceBody",
          children: [(0, lw.jsx)("span", {
            className: "H10FaceTitle",
            children: qU(jw, ow)
          }), (0, lw.jsx)(VP.n, {
            className: "H10FacePlay",
            padDefaultFocus: !0,
            disabled: Qw.requested,
            analyticsClick: (0, lU.g)("tile_flip", tw),
            onClick: function() {
              Ew && !(0, sU.n)(tw, null, "game_page", !1) && ((0, aU.h)(), pw((0, QU.b)(tw)))
            },
            children: (0, lw.jsxs)("span", {
              className: "H10FacePlayInner",
              children: [!Qw.asksLeader && !Qw.requested && (0, lw.jsx)(SP.b, {
                name: "play"
              }), (0, sU.e)(jw, Qw, "general:play")]
            })
          }), (0, lw.jsxs)("div", {
            className: "H10FaceRow",
            children: [Kw.length > 1 && (0, lw.jsxs)("label", {
              className: "H10FaceMode",
              children: [(0, lw.jsx)("span", {
                className: "VisuallyHidden",
                children: "Mode"
              }), (0, lw.jsx)("select", {
                value: tw,
                "data-pad-focusable": !0,
                onChange: ww => {
                  const Pw = ww.target.value;
                  ew(Pw), nU.h.setItem((0, ZU.p)(Pw), Pw)
                },
                children: Kw.map((ww => (0, lw.jsx)("option", {
                  value: ww,
                  children: qU(jw, ww)
                }, ww)))
              }), (0, lw.jsx)(SP.b, {
                name: "caret-down"
              })]
            }), (0, lw.jsxs)(PP.LinkPreserveSearch, {
              to: (0, WU.t)(tw),
              className: "H10FaceInfo",
              "data-pad-focusable": !0,
              showPress: !0,
              children: [(0, lw.jsx)(SP.b, {
                name: "circle-info"
              }), "Info"]
            })]
          })]
        })
      })
    }

    function mU(ww) {
      var Pw, Uw;
      const Fw = null === (Pw = /^\/game\/([^/]+)$/.exec(ww.pathname)) || void 0 === Pw ? void 0 : Pw[1];
      if (void 0 === Fw) return null;
      const Dw = (0, QU.g)(decodeURIComponent(Fw));
      return void 0 === EU.b[Dw] || hU.d.includes(Dw) || "classic_worlds" === Dw || "releaseCountdown" === (null === (Uw = (0, ZU.l)(Dw)) || void 0 === Uw ? void 0 : Uw.type) || (0, gU.g)(Dw) ? null : Dw
    }

    function fU(ww, Pw) {
      return [...ww.querySelectorAll("a.AvailableGameInner")].filter((ww => mU(ww) === Pw)).map((ww => ww.closest(".GameCardContainer")))
    }

    function BU(ww) {
      var Pw, Uw;
      let {
        page: Fw,
        scrollRef: pw,
        showing: ow,
        menuCoversPage: Lw,
        isHomeRoot: Kw,
        isGamePage: tw,
        look: ew
      } = ww;
      (0, FP.d)(ow);
      const Qw = mP(),
        [hw, Ew] = fP(),
        Zw = zP(),
        [gw, Ww] = (0, uw.useState)(null),
        {
          pathname: nw
        } = (0, jw.t)(),
        sw = (0, uw.useRef)(null),
        [aw, Aw] = (0, uw.useState)(null),
        qw = Kw && ow,
        Mw = function(ww, Pw) {
          const [Uw, Fw] = (0, uw.useState)(null), Dw = (0, uw.useCallback)((() => {
            Fw(null)
          }), []);
          return (0, uw.useLayoutEffect)((() => {
            Fw((Pw => {
              if (null === Pw || Pw.tile.isConnected || null === ww) return Pw;
              if (Pw.page === ww || !Pw.page.contains(Pw.tile)) return null;
              const Uw = fU(ww, Pw.game).at(Pw.copy);
              return void 0 === Uw ? null : {
                ...Pw,
                tile: Uw,
                page: ww
              }
            }))
          }), [ww]), (0, uw.useEffect)((() => {
            if (!Pw || null === ww) return void Fw(null);
            const Uw = Pw => {
              if (0 !== Pw.button || Pw.metaKey || Pw.ctrlKey || Pw.shiftKey || Pw.altKey || !(Pw.target instanceof Element)) return;
              const Uw = Pw.target.closest("a.AvailableGameInner"),
                Dw = null === Uw || void 0 === Uw ? void 0 : Uw.closest(".GameCardContainer"),
                uw = Uw ? mU(Uw) : null;
              Dw && null !== uw && (Pw.preventDefault(), Fw({
                game: uw,
                tile: Dw,
                copy: fU(ww, uw).indexOf(Dw),
                page: ww,
                flippedAt: performance.now()
              }))
            };
            return ww.addEventListener("click", Uw, !0), () => {
              ww.removeEventListener("click", Uw, !0)
            }
          }), [ww, Pw]), (0, uw.useEffect)((() => {
            if (null === Uw) return;
            const Pw = ww => {
                ww.target instanceof Node && Uw.tile.contains(ww.target) || Dw()
              },
              Fw = Pw => {
                Pw.target instanceof Element && Pw.target !== ww && Pw.target.contains(Uw.tile) && Dw()
              };
            return document.addEventListener("click", Pw, !0), document.addEventListener("scroll", Fw, !0), () => {
              document.removeEventListener("click", Pw, !0), document.removeEventListener("scroll", Fw, !0)
            }
          }), [Uw, Dw, ww]), null !== Uw && Uw.tile.isConnected ? (0, Hw.createPortal)((0, lw.jsx)(MU, {
            flip: Uw,
            close: Dw
          }, Uw.flippedAt), Uw.tile) : null
        }(aw, !1 !== (null === ew || void 0 === ew ? void 0 : ew.tileFlips) && qw && !Lw && null === gw),
        mw = qw && !Qw.bar && !Qw.tablet && !1 !== (null === ew || void 0 === ew ? void 0 : ew.documentScrolls);
      (0, uw.useLayoutEffect)((() => {
        const ww = document.documentElement.classList;
        return ww.toggle("H10DocumentScrolls", mw), () => {
          ww.remove("H10DocumentScrolls")
        }
      }), [mw]), (0, uw.useEffect)((() => {
        Ww(null), window.scrollTo(0, 0)
      }), [nw]), (0, uw.useEffect)((() => {
        !Lw && ow || Ww(null)
      }), [Lw, ow]);
      const fw = YP(hw, Zw);
      var Bw;
      ! function(ww, Pw) {
        let {
          railOn: Uw,
          wideRail: Fw,
          panelOpen: Dw,
          shown: jw
        } = Pw;
        (0, uw.useEffect)((() => {
          const ww = document.documentElement.classList;
          return ww.toggle("H1HomeShown", jw), ww.toggle("H1RailOnLeft", "left" === Uw), ww.toggle("H1RailOnRight", "right" === Uw), ww.toggle("H1RailWide", Fw), ww.toggle("H1PanelOpen", Dw), () => {
            ww.remove("H1HomeShown", "H1RailOnLeft", "H1RailOnRight", "H1RailWide", "H1PanelOpen")
          }
        }), [Uw, Fw, Dw, jw]), (0, uw.useEffect)((() => {
          const Pw = ww.current,
            Uw = document.documentElement,
            Fw = () => {
              Uw.style.setProperty("--h1-under-games", `${Math.max(0,window.innerHeight-Pw.getBoundingClientRect().bottom)}px`)
            },
            Dw = new ResizeObserver(Fw);
          return Dw.observe(Pw), window.addEventListener("resize", Fw), () => {
            Dw.disconnect(), window.removeEventListener("resize", Fw), Uw.style.removeProperty("--h1-under-games")
          }
        }), [ww])
      }(sw, {
        railOn: Qw.bar ? null : fw,
        wideRail: Qw.tablet && !Qw.bar,
        panelOpen: null !== gw,
        shown: ow && !Lw
      }), Bw = null !== gw, (0, uw.useLayoutEffect)((() => {
        if (Bw) return uP++, document.documentElement.classList.add("HomeDesignModalOpen"), () => {
          uP--, 0 === uP && document.documentElement.classList.remove("HomeDesignModalOpen")
        }
      }), [Bw]);
      const zw = (0, uw.useCallback)((() => {
          Ww(null)
        }), []),
        Yw = ww => {
          Ww((Pw => Pw === ww ? null : ww))
        },
        Sw = eU(!0 === (null === ew || void 0 === ew ? void 0 : ew.friendsBadgeCounts)),
        iw = qP({
          isHomeRoot: Kw,
          tablet: Qw.tablet && !Qw.bar,
          openFriends: () => {
            Yw("friends")
          },
          goHome: () => {
            if (Kw) {
              const ww = mw ? window : aw;
              null === ww || void 0 === ww || ww.scrollTo({
                top: 0,
                behavior: "smooth"
              })
            }
          },
          scrollToVideos: () => {
            var ww;
            null === aw || void 0 === aw || null === (ww = aw.querySelector(".YoutubeSubsectionHeader")) || void 0 === ww || ww.scrollIntoView({
              behavior: "smooth",
              block: "start"
            })
          }
        }),
        kw = () => {
          Yw("more")
        },
        xw = (null !== (Pw = null === ew || void 0 === ew ? void 0 : ew.mapActions(iw, kw)) && void 0 !== Pw ? Pw : iw).map((ww => {
          if ("friends" === ww.id) return {
            ...ww,
            badge: null === Sw || void 0 === Sw ? void 0 : Sw.text,
            badgeOnline: null === Sw || void 0 === Sw ? void 0 : Sw.online,
            secondBadge: void 0
          };
          const {
            run: Pw
          } = ww;
          return void 0 === Pw || "more" === ww.id ? ww : {
            ...ww,
            run: () => {
              zw(), Pw()
            }
          }
        })),
        Gw = null !== (Uw = null === ew || void 0 === ew ? void 0 : ew.inSheet) && void 0 !== Uw ? Uw : [],
        {
          rail: vw,
          more: Cw
        } = void 0 === ew ? function(ww, Pw) {
          const Uw = ww.filter((ww => null !== ww.railRank)).sort(((ww, Pw) => ww.railRank - Pw.railRank)).slice(0, Math.max(0, Pw - 1));
          return {
            rail: ww.filter((ww => Uw.includes(ww))),
            more: ww.filter((ww => !Uw.includes(ww)))
          }
        }(xw, function(ww, Pw) {
          return ww.bar ? 5 : ww.tablet ? Math.min(7, Math.floor((ww.height - Math.max(48, Pw) - 8 + 9) / 75)) : Math.min(7, Math.floor((ww.height - Pw - 4 + 9) / 53))
        }(Qw, hw.bottom)) : {
          rail: xw.filter((ww => !Gw.includes(ww.id))),
          more: Gw.flatMap((ww => xw.filter((Pw => Pw.id === ww))))
        },
        yw = Cw.some((ww => void 0 !== ww.badge)),
        Rw = (0, uw.useCallback)((ww => {
          Aw(ww), pw.current = null !== ww && void 0 !== ww ? ww : void 0
        }), [pw]);
      return (0, lw.jsxs)(lw.Fragment, {
        children: [(0, lw.jsx)("div", {
          className: "HomePageBackgroundContainer"
        }), (0, lw.jsx)("div", {
          className: "H1InsetProbe H1InsetProbeLeft",
          ref: Ew.left
        }), (0, lw.jsx)("div", {
          className: "H1InsetProbe H1InsetProbeRight",
          ref: Ew.right
        }), (0, lw.jsx)("div", {
          className: "H1InsetProbe H1InsetProbeBottom",
          ref: Ew.bottom
        }), (0, lw.jsxs)("div", {
          className: Dw()("HomePageInner H1Shell H10Shell", "H1Rail" + ("left" === fw ? "Left" : "Right"), {
            H1ShellBar: Qw.bar,
            H1ShellTablet: Qw.tablet,
            H10DocScroll: mw,
            HomePageInnerUnderMenu: Lw
          }),
          children: [void 0 === ew && (0, lw.jsx)(GP, {
            actions: vw,
            moreBadge: yw ? "New" : void 0,
            open: gw,
            onMore: kw
          }), void 0 !== ew && (0, lw.jsx)(ew.Nav, {
            actions: vw,
            open: gw
          }), (0, lw.jsxs)("div", {
            className: "H1Column",
            children: [(0, lw.jsxs)("div", {
              ref: sw,
              className: "H10Layer",
              children: [null !== gw && (0, lw.jsx)("button", {
                type: "button",
                className: "H1Scrim",
                "aria-label": "Close",
                onClick: zw
              }), "friends" === gw && (0, lw.jsx)(jU, {
                close: zw,
                children: (0, lw.jsx)(tU, {})
              }), "more" === gw && (0, lw.jsx)(IP, {
                actions: Cw,
                close: zw,
                label: null === ew || void 0 === ew ? void 0 : ew.sheetLabel
              })]
            }), (0, lw.jsx)("div", {
              ref: Rw,
              className: mw ? "H10Page" : "HomePageInnerRight H1Scroll",
              children: (0, lw.jsxs)("div", {
                className: "HomePageInnerRightBody",
                children: [(0, lw.jsx)("main", {
                  "data-pad-initial-area": !0,
                  children: Fw
                }), !tw && (0, lw.jsxs)("footer", {
                  className: "HomePageFooter",
                  ...DP.c,
                  children: [(0, lw.jsx)(PP.LinkPreserveSearch, {
                    to: "/terms-of-service",
                    children: "Terms of Service"
                  }), (0, lw.jsx)(PP.LinkPreserveSearch, {
                    to: "/privacy-policy",
                    children: "Privacy Policy"
                  }), (0, lw.jsx)(UP.c, {}), void 0 !== (null === ew || void 0 === ew ? void 0 : ew.FooterLinks) && (0, lw.jsx)(ew.FooterLinks, {})]
                })]
              })
            }, mw ? "document" : "box")]
          })]
        }), Mw, (0, lw.jsx)(dw, {})]
      })
    }
    var zU = Uw(810),
      YU = Uw(1256),
      SU = Uw(1998),
      iU = Uw(6436),
      kU = Uw(6442),
      xU = Uw(7030),
      GU = Uw(6535),
      vU = Uw(4576),
      CU = Uw(6702);

    function yU() {
      var ww;
      const {
        t: Pw
      } = (0, WP.F)(), {
        state: Uw,
        stripAsks: Fw,
        readyToReport: jw
      } = (0, ZP.C)(), ow = (0, vU.i)(), {
        partySheetShown: Lw
      } = (0, pw.p)(["partySheetShown"]), [Kw, tw] = (0, uw.useState)(null !== (ww = null === Uw || void 0 === Uw ? void 0 : Uw.picks) && void 0 !== ww ? ww : []);
      return (0, uw.useLayoutEffect)((() => {
        var ww;
        Fw && tw(null !== (ww = null === Uw || void 0 === Uw ? void 0 : Uw.picks) && void 0 !== ww ? ww : [])
      }), [Fw]), (0, uw.useEffect)((() => {
        Fw && jw && !ow && !Lw && (0, ZP.m)()
      }), [Fw, jw, ow, Lw]), !Fw || Lw ? null : (0, lw.jsxs)("div", {
        className: "H1Chips",
        role: "group",
        "aria-label": Pw("homePage:interestsTitle"),
        children: [(0, lw.jsxs)("div", {
          className: "H1ChipsScroll",
          children: [(0, lw.jsx)("span", {
            className: "H1ChipsQuestion",
            children: Pw("homePage:interestsTitle")
          }), CU.h.map((ww => {
            const Uw = Kw.includes(ww.id);
            return (0, lw.jsxs)("button", {
              type: "button",
              className: Dw()("H1Chip", {
                H1ChipPicked: Uw
              }),
              "aria-pressed": Uw,
              "data-pad-focusable": !0,
              onClick: () => {
                tw((Pw => Uw ? Pw.filter((Pw => Pw !== ww.id)) : [...Pw, ww.id]))
              },
              children: [Uw && (0, lw.jsx)(SP.b, {
                name: "check"
              }), Pw(`homePage:interest_${ww.id}`)]
            }, ww.id)
          }))]
        }), (0, lw.jsx)(VP.W, {
          className: "H1ChipAction",
          onClick: () => {
            (0, ZP.t)("strip")
          },
          children: Pw("homePage:interestsSkip")
        }), Kw.length > 0 && (0, lw.jsx)(VP.n, {
          className: "H1ChipAction",
          onClick: () => {
            (0, ZP.q)(Kw)
          },
          children: Pw("homePage:interestsDone")
        })]
      })
    }

    function RU(ww) {
      let {
        games: Pw
      } = ww;
      return (0, lw.jsx)(lw.Fragment, {
        children: Pw.map(((ww, Pw) => (0, lw.jsxs)("div", {
          className: "H10Continue",
          children: [(0, lw.jsx)(iU.h, {
            source: {
              type: "game",
              gameNameWithVariation: ww
            },
            imageFetchPriority: "high",
            hideCcu: !0,
            entrySource: "homePageRecentlyPlayed",
            analyticsClick: (0, lU.d)("continue", Pw, ww)
          }), (0, lw.jsx)("span", {
            className: "H10ContinueChip",
            children: "Continue"
          })]
        }, ww)))
      })
    }

    function OU(ww) {
      let {
        tilePages: Pw,
        pickedForYouTiles: Uw,
        asksInline: Fw = !0
      } = ww;
      const {
        t: Dw
      } = (0, WP.F)(), jw = function() {
        const ww = [];
        for (const Fw of (0, xU.f)()) {
          var Pw, Uw;
          if ("custom" === Fw.type && SU.e.isTakenDown(Fw.schematicId)) continue;
          const Dw = "bloxd" === Fw.type ? null !== (Pw = null === (Uw = EU.b[Fw.gameNameWithVariation]) || void 0 === Uw ? void 0 : Uw.recentlyPlayedAs) && void 0 !== Pw ? Pw : Fw.gameNameWithVariation : (0, zU.y)(Fw.schematicId);
          "classic_worlds" === Dw || "custom" !== Fw.type && void 0 === EU.b[Dw] || ww.includes(Dw) || ww.push(Dw)
        }
        return ww.slice(0, 2)
      }(), pw = (0, GU.e)(), ow = (0, GU.e)(), Lw = ww => !jw.includes(ww.key), Kw = Uw.length > 0;
      return (0, lw.jsxs)(kU.e.Provider, {
        value: (0, YU.v)(),
        children: [Fw && (0, lw.jsx)("div", {
          className: "H1RowHead",
          children: (0, lw.jsx)(yU, {})
        }), Kw && (0, lw.jsxs)("section", {
          className: "TopCustomGameList H10Section",
          children: [(0, lw.jsx)("h2", {
            className: "H10Heading",
            children: Dw("homePage:interestsPickedForYou")
          }), (0, lw.jsxs)("div", {
            ref: pw,
            className: "H10Grid",
            children: [(0, lw.jsx)(RU, {
              games: jw
            }), Uw.filter(Lw)]
          })]
        }), (0, lw.jsxs)("section", {
          className: "TopCustomGameList H10Section",
          children: [(0, lw.jsx)("h2", {
            className: "H10Heading H10TopHeading",
            ...(0, DP.g)(DP.b),
            children: "Top Games"
          }), (0, lw.jsxs)("div", {
            ref: ow,
            className: "H10Grid",
            children: [!Kw && (0, lw.jsx)(RU, {
              games: jw
            }), Pw.map(((ww, Pw) => ww.map(((ww, Uw) => {
              const Fw = ww.thumbnails.map((ww => 0 === Pw ? ww : (0, uw.cloneElement)(ww, {
                loadWhenNear: "card"
              })));
              return (0, lw.jsxs)(uw.Fragment, {
                children: [ww.leading, Kw ? Fw : Fw.filter(Lw)]
              }, `${Pw}-${Uw}`)
            }))))]
          })]
        })]
      })
    }

    function cU() {
      return null
    }
    var TU = Uw(38059);
    const JU = "h4InterestPopupAsked";

    function VU() {
      nU.h.setItem(JU, !0), (0, ZP.l)(), (0, TU.showInterestPopup)()
    }
    var rU = Uw(4290),
      IU = Uw(1455),
      XU = Uw(4470),
      NU = Uw(7036);

    function bU(ww) {
      let {
        action: Pw
      } = ww;
      return (0, lw.jsxs)("div", {
        className: "H1NavItem H1Action-alerts H12NavAlerts",
        children: [(0, lw.jsx)(yP.b, {
          placement: "socialBar"
        }), (0, lw.jsx)("span", {
          className: "H1ActionLabel",
          children: Pw.label
        }), void 0 !== Pw.badge && (0, lw.jsx)(kP, {
          badge: {
            text: Pw.badge
          }
        })]
      })
    }

    function wF(ww) {
      var Pw;
      let {
        actions: Uw,
        open: Fw,
        revealSelected: jw = !1
      } = ww;
      const pw = (0, uw.useRef)(null),
        ow = (0, uw.useRef)(null),
        Lw = (0, uw.useRef)(null),
        {
          bar: Kw,
          tablet: tw
        } = mP(),
        ew = tw && !Kw,
        Qw = (0, NU.g)(ow, Kw ? "x" : "y", Uw.map((ww => ww.id)).join());
      (0, uw.useLayoutEffect)((() => {
        const ww = pw.current;
        if (null === ww) return;
        const Pw = document.documentElement.style,
          Uw = new ResizeObserver((() => {
            Pw.setProperty("--h12-nav-width", `${ww.offsetWidth}px`), Pw.setProperty("--h12-nav-height", `${ww.offsetHeight}px`)
          }));
        return Uw.observe(ww, {
          box: "border-box"
        }), () => {
          Uw.disconnect(), Pw.removeProperty("--h12-nav-width"), Pw.removeProperty("--h12-nav-height")
        }
      }), []);
      const hw = (0, uw.useRef)(Kw);
      (0, uw.useLayoutEffect)((() => {
        hw.current !== Kw && (hw.current = Kw, ow.current.scrollTo({
          left: 0,
          top: 0,
          behavior: "instant"
        }))
      }), [Kw]);
      const Ew = null === Fw ? null === (Pw = Uw.find((ww => !0 === ww.current))) || void 0 === Pw ? void 0 : Pw.id : Fw;
      return (0, uw.useLayoutEffect)((() => {
        const ww = ow.current;
        if (!jw || void 0 === Ew || null === ww) return;
        const Pw = ww.querySelector(`.H1Action-${Ew}`);
        if (null === Pw) return void console.warn(`H12Nav: no item for the selected ${Ew}`);
        const Uw = ww.getBoundingClientRect(),
          Fw = Pw.getBoundingClientRect();
        ww.scrollTo({
          left: Kw ? ww.scrollLeft + Fw.left - Uw.left - (Uw.width - Fw.width) / 2 : 0,
          top: Kw ? 0 : ww.scrollTop + Fw.top - Uw.top - (Uw.height - Fw.height) / 2,
          behavior: Lw.current === Kw ? "smooth" : "instant"
        }), Lw.current = Kw
      }), [jw, Ew, Kw]), (0, uw.useLayoutEffect)((() => {
        const ww = ow.current;
        if (!ew || null === ww) return;
        const Pw = new ResizeObserver((() => {
          const Pw = Math.max(1, Math.floor((ww.clientHeight - 6 + 9) / 79));
          ww.style.setProperty("--h12-nav-rows", String(Pw))
        }));
        return Pw.observe(ww), () => {
          Pw.disconnect(), ww.style.removeProperty("--h12-nav-rows")
        }
      }), [ew]), (0, lw.jsx)("nav", {
        ref: pw,
        className: Dw()("H1Nav H12Nav", {
          H12NavMoreBefore: Qw.before,
          H12NavMoreAfter: Qw.after
        }),
        "aria-label": "Home",
        children: (0, lw.jsxs)("div", {
          className: "H12NavBody",
          children: [(0, lw.jsx)("div", {
            ref: ow,
            className: "H12NavScroll",
            children: Uw.map((ww => {
              if ("alerts" === ww.id && void 0 === ww.run) return (0, lw.jsx)(bU, {
                action: ww
              }, ww.id);
              const Pw = "friends" === ww.id || "more" === ww.id ? Fw === ww.id : void 0;
              return (0, lw.jsx)(xP, {
                action: ww,
                look: "nav",
                expanded: Pw,
                selected: null === Fw ? !0 === ww.current : !0 === Pw
              }, ww.id)
            }))
          }), Qw.before && (0, lw.jsx)("span", {
            className: "H12NavCue H12NavCueBefore",
            "aria-hidden": !0,
            children: (0, lw.jsx)(SP.b, {
              name: Kw ? "caret-left" : "caret-up"
            })
          }), Qw.after && (0, lw.jsx)("span", {
            className: "H12NavCue H12NavCueAfter",
            "aria-hidden": !0,
            children: (0, lw.jsx)(SP.b, {
              name: Kw ? "caret-right" : "caret-down"
            })
          })]
        })
      })
    }
    const PF = {
      Nav: wF,
      documentScrolls: !1,
      sheetLabel: "Profile"
    };

    function UF(ww) {
      let {
        giftingInBar: Pw = !1,
        friendsBadgeCounts: Uw = !1,
        party: Fw = !1,
        order: Dw = [],
        inSheet: uw = [],
        ...jw
      } = ww;
      const pw = function() {
          const {
            state: ww
          } = (0, ZP.C)();
          return null !== ww && (0, ZP.y)(ww)
        }() && jw.isHomeRoot,
        ow = !mP().bar && !Pw,
        {
          userContext: Lw
        } = (0, IU.b)(),
        Kw = (0, lw.jsx)(rU.d, {
          cosmetics: {
            ...Lw.getPlayerCosmetics()
          }
        });
      return (0, lw.jsx)(BU, {
        ...jw,
        look: {
          ...PF,
          friendsBadgeCounts: Uw,
          inSheet: uw,
          mapActions: (ww, Pw) => function(ww, Pw) {
            const Uw = ww => {
              const Uw = Pw.indexOf(ww.id);
              return -1 === Uw ? Pw.length : Uw
            };
            return ww.map(((ww, Pw) => ({
              action: ww,
              index: Pw
            }))).sort(((ww, Pw) => Uw(ww.action) - Uw(Pw.action) || ww.index - Pw.index)).map((ww => {
              let {
                action: Pw
              } = ww;
              return Pw
            }))
          }(function(ww, Pw, Uw) {
            let {
              canChangePicks: Fw,
              stripShowsGifting: Dw,
              profileGlyph: uw,
              party: jw
            } = Uw;
            const pw = ww.flatMap((ww => {
              switch (ww.id) {
                case "pass":
                case "picks":
                  return [];
                case "gifting":
                  return Dw ? [] : [ww];
                case "home":
                  return [{
                    ...ww,
                    glyph: (0, lw.jsx)(XP.d, {
                      loading: !1,
                      showFace: !0
                    })
                  }];
                case "shop":
                  return [{
                    ...ww,
                    glyph: (0, lw.jsxs)(lw.Fragment, {
                      children: [(0, lw.jsx)(VP.M, {}), (0, lw.jsx)(SP.b, {
                        name: "store"
                      })]
                    })
                  }];
                case "create":
                  return [{
                    ...ww,
                    icon: "star-christmas"
                  }];
                case "socials":
                  return [{
                    ...ww,
                    icon: "arrow-up-right-from-square"
                  }];
                case "videos":
                  return [{
                    ...ww,
                    glyph: (0, lw.jsx)(XU.b, {})
                  }];
                case "friends":
                  return jw ? [ww, {
                    id: "party",
                    label: "Party",
                    icon: "party-horn",
                    railRank: null,
                    run: qw.f
                  }] : [ww];
                default:
                  return [ww]
              }
            }));
            if (Fw) {
              const ww = pw.findIndex((ww => "videos" === ww.id || "socials" === ww.id));
              pw.splice(-1 === ww ? pw.length : ww, 0, {
                id: "picks",
                label: "Change picks",
                icon: "gamepad",
                railRank: null,
                run: VU
              })
            }
            return pw.push({
              id: "more",
              label: "Profile",
              icon: "user",
              glyph: uw,
              railRank: null,
              run: Pw
            }), pw
          }(ww, Pw, {
            canChangePicks: pw,
            stripShowsGifting: ow,
            profileGlyph: Kw,
            party: Fw
          }), Dw)
        }
      })
    }
    var FF;
    const DF = function(ww) {
        let {
          denseTablets: Pw
        } = ww;
        return document.documentElement.classList.add("HomeDesign-H1", "HomeDesign-H10"), document.documentElement.classList.toggle("H10DenseTablets", Pw), {
          toasts: "socialAsBadge",
          slots: {
            Home: BU,
            PassStrip: cU,
            InterestStrip: cU,
            RecentlyPlayed: cU,
            LeftGamePrompt: cU,
            GameRows: OU
          }
        }
      }({
        denseTablets: !1
      }),
      {
        PassStrip: uF,
        ...jF
      } = null !== (FF = DF.slots) && void 0 !== FF ? FF : {},
      pF = {
        ...DF,
        slots: {
          ...jF,
          Home: UF,
          InterestStrip: function() {
            const {
              stripAsks: ww
            } = (0, ZP.C)(), Pw = (0, vU.i)(), {
              partySheetShown: Uw
            } = (0, pw.p)(["partySheetShown"]), Fw = (0, ow.f)();
            return (0, uw.useEffect)((() => {
              !ww || Pw || Uw || Fw || !0 !== nU.h.getItem(JU) && (nU.h.setItem(JU, !0), (0, TU.showInterestPopup)())
            }), [ww, Pw, Uw, Fw]), null
          },
          GameRows: function(ww) {
            return (0, lw.jsx)(OU, {
              ...ww,
              asksInline: !1
            })
          }
        }
      };
    var oF = Uw(1330);

    function LF(ww) {
      var Pw, Uw, Fw;
      const Dw = oF.e["tablet" === (0, Aw.d)() ? "tablet" : "phone"],
        uw = ww => {
          const Pw = Dw.indexOf(String(ww.key));
          return -1 === Pw ? Dw.length : Pw
        },
        jw = ww.flat(),
        pw = jw.flatMap((ww => ww.thumbnails)).map(((ww, Pw) => ({
          tile: ww,
          index: Pw,
          rank: uw(ww)
        }))).sort(((ww, Pw) => ww.rank - Pw.rank || ww.index - Pw.index)).map((ww => {
          let {
            tile: Pw
          } = ww;
          return Pw
        })),
        ow = (null !== (Pw = ww[0]) && void 0 !== Pw ? Pw : []).reduce(((ww, Pw) => ww + Pw.thumbnails.length), 0);
      return [
        [{
          leading: null !== (Uw = null === (Fw = jw.find((ww => null !== ww.leading))) || void 0 === Fw ? void 0 : Fw.leading) && void 0 !== Uw ? Uw : null,
          thumbnails: pw.slice(0, ow)
        }],
        [{
          leading: null,
          thumbnails: pw.slice(ow)
        }]
      ]
    }
    const KF = ["home", "friends", "shop", "more", "party", "search", "create", "alerts", "gifting"],
      tF = ["settings", "videos", "socials", "apps", "install", "picks"];
    document.documentElement.classList.add("HomeDesign-H12");
    const eF = {
      ...pF,
      slots: {
        ...pF.slots,
        Home: function(ww) {
          return (0, lw.jsx)(UF, {
            ...ww,
            giftingInBar: !0,
            friendsBadgeCounts: !0,
            party: !0,
            order: KF,
            inSheet: tF
          })
        },
        GameRows: function(ww) {
          return (0, lw.jsx)(OU, {
            ...ww,
            tilePages: LF(ww.tilePages),
            asksInline: !1
          })
        }
      }
    };
    var QF = Uw(448),
      hF = Uw(4524);
    const EF = {
        revealSelected: !1,
        navOnPages: !0,
        ccuBadge: !1
      },
      ZF = (0, uw.createContext)(EF);

    function gF() {
      return (0, uw.useContext)(ZF)
    }

    function WF(ww, Pw) {
      let {
        homePaths: Uw = []
      } = Pw;
      return "/" === ww || Uw.some((Pw => ww.startsWith(Pw)))
    }
    const nF = ["home", "friends", "shop", "player", "party", "search", "create", "alerts", "gifting", "settings", "achievements"],
      sF = (0, uw.createContext)(null);

    function aF(ww) {
      let {
        ccu: Pw
      } = ww;
      return (0, lw.jsxs)(lw.Fragment, {
        children: [(0, lw.jsx)(XP.d, {
          loading: !1,
          showFace: !0
        }), null !== Pw && (0, lw.jsxs)("span", {
          className: "H16Ccu",
          children: [(0, lw.jsx)("span", {
            className: "H16CcuDot"
          }), Pw]
        })]
      })
    }

    function AF(ww) {
      vw(), ow.b.openPage(ww)
    }

    function lF() {
      vw(), ow.b.close()
    }

    function dF(ww) {
      let {
        fixed: Pw
      } = ww;
      const Uw = function() {
          const {
            t: ww
          } = (0, WP.F)(), {
            pathname: Pw
          } = (0, jw.t)(), Uw = (0, ow.f)(), Fw = (0, ow.n)(), Dw = Cw(), pw = (0, uw.useContext)(sF), Lw = mP(), {
            userContext: Kw
          } = (0, IU.b)(), tw = eU(!0), ew = gF(), {
            ccuBadge: Qw,
            adjustActions: hw
          } = ew, Ew = (0, hF.k)(), Zw = null === Ew ? "-" : (0, QF.O)((0, hF.e)(Ew)), gw = "/" === Pw, Ww = Uw || Dw, nw = ww => Fw === ww && !Dw, sw = qP({
            isHomeRoot: gw,
            tablet: Lw.tablet && !Lw.bar,
            openFriends: () => {
              AF(jP.p.SOCIAL)
            },
            goHome: () => {
              var ww;
              gw && !Ww && (null === pw || void 0 === pw || null === (ww = pw.current) || void 0 === ww || ww.scrollTo({
                top: 0,
                behavior: "smooth"
              })), lF()
            },
            scrollToVideos: () => {}
          }).flatMap((Uw => {
            switch (Uw.id) {
              case "home":
                return [{
                  ...Uw,
                  label: "bloxd.io",
                  glyph: (0, lw.jsx)(aF, {
                    ccu: Qw ? null : Zw
                  }),
                  badge: Qw ? Zw : void 0,
                  badgeOnline: !0,
                  current: WF(Pw, ew) && !Ww
                }];
              case "friends":
                return [{
                  ...Uw,
                  label: "Friends",
                  badge: null === tw || void 0 === tw ? void 0 : tw.text,
                  badgeOnline: null === tw || void 0 === tw ? void 0 : tw.online,
                  secondBadge: void 0,
                  current: nw(jP.p.SOCIAL)
                }];
              case "shop":
                return [{
                  ...Uw,
                  label: ww("store:title"),
                  glyph: (0, lw.jsxs)(lw.Fragment, {
                    children: [(0, lw.jsx)(VP.M, {}), (0, lw.jsx)(SP.b, {
                      name: "store"
                    })]
                  }),
                  current: nw(jP.p.COSMETIC_SHOP),
                  run: () => {
                    var ww;
                    vw(), null === (ww = Uw.run) || void 0 === ww || ww.call(Uw)
                  }
                }];
              case "create":
                return [{
                  ...Uw,
                  icon: "star-christmas",
                  current: Pw.startsWith("/studio") && !Ww,
                  run: lF
                }];
              case "settings":
                return [{
                  ...Uw,
                  current: nw(jP.p.SETTINGS),
                  run: () => {
                    AF(jP.p.SETTINGS)
                  }
                }];
              case "search":
              case "gifting":
                return [{
                  ...Uw,
                  run: () => {
                    var ww;
                    lF(), null === (ww = Uw.run) || void 0 === ww || ww.call(Uw)
                  }
                }];
              case "alerts":
                return [Uw];
              default:
                return []
            }
          }));
          sw.push({
            id: "player",
            label: "Player",
            icon: "user",
            glyph: (0, lw.jsx)(rU.d, {
              cosmetics: {
                ...Kw.getPlayerCosmetics()
              }
            }),
            railRank: null,
            current: nw(jP.p.CUSTOMISATION),
            run: () => {
              AF(jP.p.CUSTOMISATION)
            }
          }, {
            id: "party",
            label: "Party",
            icon: "party-horn",
            railRank: null,
            current: Dw,
            run: Gw
          }, {
            id: "achievements",
            label: "Achieve\xadments",
            icon: "trophy",
            railRank: null,
            current: nw(jP.A),
            run: () => {
              AF(jP.A)
            }
          });
          const aw = nF.flatMap((ww => sw.filter((Pw => Pw.id === ww))));
          return void 0 === hw ? aw : hw(aw)
        }(),
        {
          revealSelected: Fw,
          navHidden: pw
        } = gF(),
        Kw = void 0 !== pw && pw(),
        tw = (0, ow.f)(),
        ew = Kw || !Lw.b && tw,
        Qw = mP(),
        [hw, Ew] = fP(),
        Zw = YP(hw, zP());
      if ((0, uw.useLayoutEffect)((() => {
          if (ew) return;
          const ww = document.documentElement.classList;
          return ww.toggle("H16NavOnBottom", Qw.bar), ww.toggle("H16NavOnLeft", !Qw.bar && "left" === Zw), ww.toggle("H16NavOnRight", !Qw.bar && "right" === Zw), () => {
            ww.remove("H16NavOnBottom", "H16NavOnLeft", "H16NavOnRight")
          }
        }), [Qw.bar, Zw, ew]), ew) return null;
      const gw = (0, lw.jsxs)(lw.Fragment, {
        children: [(0, lw.jsx)("div", {
          className: "H1InsetProbe H1InsetProbeLeft",
          ref: Ew.left
        }), (0, lw.jsx)("div", {
          className: "H1InsetProbe H1InsetProbeRight",
          ref: Ew.right
        }), (0, lw.jsx)("div", {
          className: "H1InsetProbe H1InsetProbeBottom",
          ref: Ew.bottom
        }), (0, lw.jsx)(wF, {
          actions: Uw,
          open: null,
          revealSelected: Fw
        })]
      });
      return Pw ? (0, Hw.createPortal)((0, lw.jsx)("div", {
        className: Dw()("H16NavFrame", "left" === Zw ? "H1RailLeft" : "H1RailRight", {
          H1ShellBar: Qw.bar,
          H1ShellTablet: Qw.tablet
        }),
        children: gw
      }), document.body) : gw
    }

    function HF(ww) {
      let {
        options: Pw
      } = ww;
      return (0, lw.jsxs)(ZF.Provider, {
        value: Pw,
        children: [Pw.navOnPages && (0, lw.jsx)(dF, {
          fixed: !0
        }), (0, lw.jsx)(yw, {})]
      })
    }
    const qF = {
      Nav: function(ww) {
        const {
          menuCoversPage: Pw
        } = (0, pw.p)(["menuCoversPage"]), Uw = gF(), {
          pathname: Fw
        } = (0, jw.t)();
        return Pw || !Uw.navOnPages && !WF(Fw, Uw) ? null : (0, lw.jsx)(dF, {
          fixed: !1
        })
      },
      documentScrolls: !1,
      sheetLabel: "Player",
      tileFlips: !1,
      mapActions: () => []
    };

    function MF(ww) {
      let {
        options: Pw = EF,
        ...Uw
      } = ww;
      const {
        FooterLinks: Fw
      } = Pw, Dw = (0, uw.useMemo)((() => ({
        ...qF,
        FooterLinks: Fw
      })), [Fw]);
      return (0, lw.jsx)(ZF.Provider, {
        value: Pw,
        children: (0, lw.jsxs)(sF.Provider, {
          value: Uw.scrollRef,
          children: [(0, lw.jsx)(BU, {
            ...Uw,
            look: Dw
          }), Uw.menuCoversPage && Pw.navOnPages && (0, lw.jsx)(dF, {
            fixed: !0
          }), (0, lw.jsx)(yw, {})]
        })
      })
    }
    document.documentElement.classList.add("HomeDesign-H12", "HomeDesign-H14");
    const mF = {
      ...eF,
      slots: {
        ...eF.slots,
        Home: MF
      },
      closeButtons: !0,
      pageNav: function() {
        return (0, lw.jsx)(HF, {
          options: EF
        })
      }
    };
    document.documentElement.classList.add("HomeDesign-H16");
    const fF = {
      revealSelected: !0,
      navOnPages: !0,
      ccuBadge: !1
    };
    const BF = {
      ...mF,
      slots: {
        ...mF.slots,
        Home: function(ww) {
          return (0, lw.jsx)(MF, {
            ...ww,
            options: fF
          })
        }
      },
      pageNav: function() {
        return (0, lw.jsx)(HF, {
          options: fF
        })
      }
    };
    document.documentElement.classList.add("HomeDesign-H17");
    const zF = {
      revealSelected: !0,
      navOnPages: !1,
      ccuBadge: !1
    };
    const YF = {
      ...BF,
      slots: {
        ...BF.slots,
        Home: function(ww) {
          return (0, lw.jsx)(MF, {
            ...ww,
            options: zF
          })
        }
      },
      pageNav: function() {
        return (0, lw.jsx)(HF, {
          options: zF
        })
      }
    };
    document.documentElement.classList.add("HomeDesign-H18", "HomeDesign-H17");
    const SF = {
      revealSelected: !0,
      navOnPages: !1,
      ccuBadge: !0
    };
    const iF = {
        ...YF,
        slots: {
          ...YF.slots,
          Home: function(ww) {
            return (0, lw.jsx)(MF, {
              ...ww,
              options: SF
            })
          }
        },
        pageNav: function() {
          return (0, lw.jsx)(HF, {
            options: SF
          })
        },
        closeToHome: function() {
          vw(), ow.b.close(), "/" !== window.location.pathname && (0, PP.navigatePreserveSearch)("/")
        }
      },
      kF = ["home", "friends", "shop", "player", "achievements", "party", "search", "gifting", "create", "settings", "alerts"],
      xF = ["home", "friends", "shop", "player", "gifting", "achievements", "party", "search", "create", "settings", "alerts"];

    function GF(ww) {
      const {
        tablet: Pw
      } = mP(), Uw = rw();
      return (Pw ? xF : kF).flatMap((Pw => ww.filter((ww => ww.id === Pw)).map((ww => "alerts" === ww.id ? {
        ...ww,
        current: Uw,
        run: () => {
          vw(), ow.b.close(), Jw(!0)
        }
      } : {
        ...ww,
        current: !0 === ww.current && !Uw,
        run: () => {
          var Pw;
          Vw(), null === (Pw = ww.run) || void 0 === Pw || Pw.call(ww)
        }
      }))))
    }

    function vF() {
      const {
        menuCoversPage: ww
      } = (0, pw.p)(["menuCoversPage"]);
      return (0, uw.useLayoutEffect)((() => {
        const Pw = document.documentElement.classList;
        return Pw.toggle("H20MenuOnHome", ww), () => {
          Pw.remove("H20MenuOnHome")
        }
      }), [ww]), null
    }
    var CF = Uw(4455);
    document.documentElement.classList.add("HomeDesign-H19", "HomeDesign-H18", "HomeDesign-H17");
    const yF = {
      revealSelected: !0,
      navOnPages: !1,
      ccuBadge: !0,
      adjustActions: GF,
      FooterLinks: function() {
        const {
          t: ww
        } = (0, WP.F)(), Pw = (0, gP.g)();
        return (0, lw.jsxs)(lw.Fragment, {
          children: [CF.i && (0, lw.jsx)("button", {
            type: "button",
            className: "H20FooterLink",
            onClick: () => {
              (0, CF.d)(ww, Pw)
            },
            children: "Get the app"
          }), (0, lw.jsx)("button", {
            type: "button",
            className: "H20FooterLink",
            onClick: () => {
              (0, CF.e)(ww)
            },
            children: "Follow us"
          })]
        })
      },
      homePaths: ["/custom-games"]
    };

    function RF(ww) {
      let {
        options: Pw,
        ...Uw
      } = ww;
      return (0, lw.jsxs)(lw.Fragment, {
        children: [(0, lw.jsx)(MF, {
          ...Uw,
          options: Pw
        }), (0, lw.jsx)(Iw, {}), (0, lw.jsx)(vF, {})]
      })
    }

    function OF(ww) {
      let {
        options: Pw
      } = ww;
      return (0, lw.jsxs)(lw.Fragment, {
        children: [(0, lw.jsx)(HF, {
          options: Pw
        }), (0, lw.jsx)(Iw, {}), (0, lw.jsx)(vF, {})]
      })
    }
    const cF = {
      ...iF,
      slots: {
        ...iF.slots,
        Home: function(ww) {
          return (0, lw.jsx)(RF, {
            ...ww,
            options: yF
          })
        },
        LeftGamePrompt: void 0
      },
      pageNav: function() {
        return (0, lw.jsx)(OF, {
          options: yF
        })
      },
      closeToHome: () => {
        var ww;
        Vw(), null === (ww = iF.closeToHome) || void 0 === ww || ww.call(iF)
      },
      menusHoldHomeExtras: !0
    };

    function TF(ww) {
      const {
        t: Pw
      } = (0, WP.F)(), Uw = {
        id: "socials",
        label: "Follow us",
        icon: "arrow-up-right-from-square",
        railRank: null,
        run: () => {
          vw(), Vw(), ow.b.close(), (0, CF.e)(Pw)
        }
      };
      return [...GF(ww), Uw]
    }
    document.documentElement.classList.add("HomeDesign-H20", "HomeDesign-H19", "HomeDesign-H18", "HomeDesign-H17");
    const JF = {
      revealSelected: !0,
      navOnPages: !1,
      ccuBadge: !0,
      adjustActions: TF,
      FooterLinks: function() {
        const {
          t: ww
        } = (0, WP.F)(), Pw = (0, gP.g)();
        return CF.i ? (0, lw.jsx)("button", {
          type: "button",
          className: "H20FooterLink",
          onClick: () => {
            (0, CF.d)(ww, Pw)
          },
          children: "Get the app"
        }) : null
      },
      homePaths: ["/custom-games"]
    };
    const VF = {
      ...cF,
      slots: {
        ...cF.slots,
        Home: function(ww) {
          return (0, lw.jsx)(RF, {
            ...ww,
            options: JF
          })
        }
      },
      pageNav: function() {
        return (0, lw.jsx)(OF, {
          options: JF
        })
      }
    };
    document.documentElement.classList.add("HomeDesign-H21", "HomeDesign-H20", "HomeDesign-H19", "HomeDesign-H18", "HomeDesign-H17");
    const rF = {
        ...VF
      },
      IF = "h23BackDepth";

    function XF(ww) {
      const Pw = "object" === typeof ww && null !== ww ? Reflect.get(ww, IF) : void 0;
      return "number" === typeof Pw ? Pw : 0
    }
    const NF = new class {
      constructor() {
        this.layers = [], this.dropQueued = !1, this.skipStale = !1, this.handOver = !1, this.backToHome = !1, this.closedThisTask = 0, this.onPopState = () => {
          const ww = XF(window.history.state),
            Pw = this.layers.length > ww;
          let Uw = !1;
          for (; this.layers.length > ww;) {
            var Fw;
            !1 === (null === (Fw = this.layers.pop()) || void 0 === Fw ? void 0 : Fw.close()) && (Uw = !0)
          }
          Uw || (this.backToHome && Pw && ww > 0 && ww === this.layers.length ? setTimeout((() => {
            const ww = window.history.state,
              Pw = "object" === typeof ww && null !== ww ? Reflect.get(ww, "idx") : void 0;
            window.history.go(-(XF(ww) + ("number" === typeof Pw ? Pw : 0)))
          }), 0) : this.skipStale && ww > this.layers.length && window.history.go(this.layers.length - ww))
        }, window.addEventListener("popstate", this.onPopState)
      }
      open(ww) {
        const Pw = {
            close: ww
          },
          Uw = this.handOver && this.closedThisTask > 0 && XF(window.history.state) === this.layers.length + this.closedThisTask;
        this.layers.push(Pw);
        const Fw = {
          ...window.history.state,
          [IF]: this.layers.length
        };
        return Uw ? (this.closedThisTask--, window.history.replaceState(Fw, "")) : window.history.pushState(Fw, ""), Pw
      }
      skipStaleEntries() {
        this.skipStale = !0
      }
      handOverClosedEntries() {
        this.handOver = !0
      }
      backClosesToHome(ww) {
        this.backToHome = ww
      }
      closed(ww) {
        const Pw = this.layers.indexOf(ww); - 1 !== Pw && (this.layers.splice(Pw, 1), this.closedThisTask++, this.dropQueued || (this.dropQueued = !0, queueMicrotask((() => {
          this.dropQueued = !1, this.closedThisTask = 0;
          const ww = XF(window.history.state) - this.layers.length;
          ww > 0 && window.history.go(-ww)
        }))))
      }
    };

    function bF(ww) {
      NF.backClosesToHome(ww)
    }

    function wD(ww, Pw) {
      const Uw = (0, uw.useRef)(Pw);
      Uw.current = Pw;
      const [Fw, Dw] = (0, uw.useState)(0);
      (0, uw.useEffect)((() => {
        if (!ww) return;
        const Pw = NF.open((() => {
          const ww = !1 !== Uw.current();
          return Dw((ww => ww + 1)), ww
        }));
        return () => {
          NF.closed(Pw)
        }
      }), [ww, Fw])
    }

    function PD() {
      ow.b.back()
    }

    function UD() {
      pw.d.set({
        searchOpen: !1
      })
    }

    function FD() {
      const {
        menuStack: ww,
        searchOpen: Pw,
        gameState: Uw
      } = (0, pw.p)(["menuStack", "searchOpen", "gameState"]), Fw = "inGame" !== Uw;
      return wD(Fw && ww.length > 0, PD), wD(Cw(), vw), wD(rw(), Vw), wD(Fw && Pw, UD), wD(function() {
        const [ww, Pw] = (0, uw.useState)(tP.NotificationProvider.hasPopup());
        return (0, uw.useEffect)((() => {
          const ww = () => {
            Pw(tP.NotificationProvider.hasPopup())
          };
          return ww(), tP.NotificationProvider.subscribePopupChanges(ww)
        }), []), ww
      }(), dU.k), null
    }
    document.documentElement.classList.add("HomeDesign-H22", "HomeDesign-H21", "HomeDesign-H20", "HomeDesign-H19", "HomeDesign-H18", "HomeDesign-H17");
    const DD = {
      ...rF,
      slots: {
        ...rF.slots,
        Home: function(ww) {
          return (0, lw.jsxs)(lw.Fragment, {
            children: [(0, lw.jsx)(RF, {
              ...ww,
              options: JF
            }), (0, lw.jsx)(FD, {})]
          })
        }
      },
      pageNav: function() {
        return (0, lw.jsxs)(lw.Fragment, {
          children: [(0, lw.jsx)(OF, {
            options: JF
          }), (0, lw.jsx)(FD, {})]
        })
      }
    };
    document.documentElement.classList.add("HomeDesign-H23", "HomeDesign-H22", "HomeDesign-H21", "HomeDesign-H20", "HomeDesign-H19", "HomeDesign-H18", "HomeDesign-H17"), NF.skipStaleEntries();
    const uD = {
      ...DD,
      noSidebar: !0,
      changePicks: VU,
      searchCloseButton: !0,
      closeToHome: () => {
        var ww;
        pw.d.set({
          searchOpen: !1
        }), null === (ww = DD.closeToHome) || void 0 === ww || ww.call(DD)
      }
    };
    document.documentElement.classList.add("HomeDesign-H24", "HomeDesign-H23", "HomeDesign-H22", "HomeDesign-H21", "HomeDesign-H20", "HomeDesign-H19", "HomeDesign-H18", "HomeDesign-H17"), NF.handOverClosedEntries(), (0, bw.d)((() => {
      (0, Xw.b)() && Lw.b && Promise.all([Uw.e(156), Uw.e(104), Uw.e(159), Uw.e(292), Uw.e(148), Uw.e(197), Uw.e(290), Uw.e(111), Uw.e(196), Uw.e(302), Uw.e(289), Uw.e(285), Uw.e(213)]).then((() => Uw(38246))).then((ww => ww.preloadAchievementsBody())).then((() => (0, wP.f)(Nw.cb))).catch((ww => {
        console.error("H25: failed to preload the achievements page", ww)
      }))
    }));
    const jD = {
      ...uD,
      badgePickScrollsOnlyUnderSheet: !0
    };
    document.documentElement.classList.add("HomeDesign-H25", "HomeDesign-H24", "HomeDesign-H23", "HomeDesign-H22", "HomeDesign-H21", "HomeDesign-H20", "HomeDesign-H19", "HomeDesign-H18", "HomeDesign-H17"), bF(!0);
    const pD = {
      ...jD,
      pickerCloseButton: !0
    };
    document.documentElement.classList.add("HomeDesign-H26");
    const oD = {
      ...pD
    };
    document.documentElement.classList.add("HomeDesign-H27");
    const LD = "/" === window.location.pathname;

    function KD(ww) {
      const Pw = window.history.state,
        Uw = "object" === typeof Pw && null !== Pw ? Reflect.get(Pw, ww) : void 0;
      return "number" === typeof Uw ? Uw : 0
    }

    function tD() {
      return KD("idx")
    }

    function eD() {
      return KD("h23BackDepth")
    }
    const QD = {
      ...oD,
      closeToHome: function() {
        const ww = "/" === window.location.pathname,
          Pw = eD();
        pw.d.set({
          searchOpen: !1
        }), Vw(), vw(), ow.b.close(), ww || setTimeout((() => {
          if (LD) return void("/" !== window.location.pathname && tD() > 0 && window.history.go(-tD()));
          const ww = "/" === window.location.pathname ? Pw : eD();
          if (ww > 0) {
            const Pw = window.history.state;
            window.addEventListener("popstate", (() => {
              ! function(ww) {
                window.history.replaceState(ww, "", `/${window.location.search}`)
              }(Pw)
            }), {
              once: !0,
              capture: !0
            }), window.history.go(-ww)
          } else "/" !== window.location.pathname && pw.d.get("router").navigate({
            pathname: "/",
            search: window.location.search
          }, {
            replace: !0
          })
        }), 50)
      }
    };
    document.documentElement.classList.add("HomeDesign-H28");
    const hD = {
      ...QD
    };
    var ED = Uw(2059),
      ZD = Uw(1409);

    function gD(ww) {
      let {
        options: Pw
      } = ww;
      const {
        t: Uw
      } = (0, WP.F)(), {
        pathname: Fw
      } = (0, jw.t)(), {
        menuCoversPage: Dw,
        searchOpen: ow
      } = (0, pw.p)(["menuCoversPage", "searchOpen"]), Lw = !Dw && !ow && WF(Fw, Pw);
      return (0, uw.useLayoutEffect)((() => {
        const ww = document.documentElement.classList;
        return ww.toggle("H31SearchBoxShown", Lw), ww.toggle("H31SearchOpen", ow), () => {
          ww.remove("H31SearchBoxShown", "H31SearchOpen")
        }
      }), [Lw, ow]), Lw ? (0, lw.jsxs)("button", {
        type: "button",
        className: "H31SearchBox",
        onClick: () => {
          pw.d.set({
            searchOpen: !0
          })
        },
        children: [(0, lw.jsx)(SP.b, {
          name: "magnifying-glass"
        }), (0, lw.jsx)("span", {
          className: "H31SearchBoxLabel",
          children: Uw("general:search")
        })]
      }) : null
    }
    document.documentElement.classList.add("HomeDesign-H29", "HomeDesign-H28");
    const WD = {
      ...JF,
      navOnPages: !0,
      adjustActions: function(ww) {
        const Pw = TF(ww).filter((ww => "search" !== ww.id)).map((ww => {
            const {
              run: Pw
            } = ww;
            return "shop" === ww.id || void 0 === Pw ? ww : {
              ...ww,
              run: () => {
                (0, ZD.i)(ow.b.stack(), jP.p.COSMETIC_SHOP) && (0, ED.h)(window.location.pathname) ? function(ww) {
                  ow.b.closePage(jP.p.COSMETIC_SHOP);
                  let Pw = 0;
                  const Uw = () => {
                    Pw++, (0, ED.h)(window.location.pathname) && Pw < 60 ? requestAnimationFrame(Uw) : (Pw >= 60 && console.warn("H31: the Store's URL stayed after it closed"), requestAnimationFrame(ww))
                  };
                  requestAnimationFrame(Uw)
                }(Pw) : Pw()
              }
            }
          })),
          Uw = Pw.find((ww => "settings" === ww.id)),
          Fw = Pw.filter((ww => ww !== Uw)),
          Dw = Fw.findIndex((ww => "alerts" === ww.id));
        return void 0 === Uw || -1 === Dw ? Fw : [...Fw.slice(0, Dw + 1), Uw, ...Fw.slice(Dw + 1)]
      },
      navHidden: function() {
        const ww = (0, ow.n)(),
          Pw = (0, Qw.k)(ew.k);
        return ww === jP.p.CUSTOMISATION || ww === jP.p.SETTINGS && !Pw
      }
    };
    const nD = {
      ...hD,
      slots: {
        ...hD.slots,
        Home: function(ww) {
          return (0, lw.jsxs)(lw.Fragment, {
            children: [(0, lw.jsx)(RF, {
              ...ww,
              options: WD
            }), (0, lw.jsx)(FD, {}), (0, lw.jsx)(gD, {
              options: WD
            })]
          })
        }
      },
      ads: {
        anchor: "on",
        flush: !0
      },
      pageNav: function() {
        return (0, lw.jsxs)(lw.Fragment, {
          children: [(0, lw.jsx)(OF, {
            options: WD
          }), (0, lw.jsx)(FD, {})]
        })
      }
    };
    var sD = Uw(4667);

    function aD() {
      pw.d.set({
        searchOpen: !0
      })
    }

    function AD(ww) {
      let {
        options: Pw,
        balance: Uw = !1
      } = ww;
      const {
        t: Fw
      } = (0, WP.F)(), ow = (0, JP.usePurchasesAllowed)(), {
        pathname: Lw
      } = (0, jw.t)(), {
        menuCoversPage: Kw,
        searchOpen: tw
      } = (0, pw.p)(["menuCoversPage", "searchOpen"]), ew = !Kw && !tw && WF(Lw, Pw), Qw = function(ww) {
        const [Pw, Uw] = (0, uw.useState)(null);
        return (0, uw.useLayoutEffect)((() => {
          if (!ww) return void Uw(null);
          let Pw = 0,
            Fw = 0;
          const Dw = () => {
            const ww = document.querySelector(".HomePage .CenteredDivMiddle > .SeasonPassStripBar");
            null !== ww || ++Pw >= 60 ? Uw(ww) : Fw = requestAnimationFrame(Dw)
          };
          return Dw(), () => {
            cancelAnimationFrame(Fw)
          }
        }), [ww]), Pw
      }(ew);
      return (0, uw.useLayoutEffect)((() => {
        const ww = document.documentElement.classList;
        return ww.toggle("H31SearchOpen", tw), () => {
          ww.remove("H31SearchOpen")
        }
      }), [tw]), ew ? (0, Hw.createPortal)((0, lw.jsxs)(lw.Fragment, {
        children: [Uw && ow && null !== Qw && (0, lw.jsx)(sD.c, {
          source: "menuWallet",
          className: "MenuBarWallet H37StripBalance"
        }), (0, lw.jsx)("button", {
          type: "button",
          ...iP.h,
          className: Dw()("H33SearchBox", {
            H33SearchBoxCorner: null === Qw
          }),
          "aria-label": Fw("general:search"),
          onClick: aD,
          children: (0, lw.jsx)(SP.b, {
            name: "magnifying-glass"
          })
        })]
      }), null !== Qw && void 0 !== Qw ? Qw : document.body) : null
    }
    document.documentElement.classList.add("HomeDesign-H31", "HomeDesign-H29", "HomeDesign-H28");
    const lD = {
        ...nD,
        slots: {
          ...nD.slots,
          Home: function(ww) {
            return (0, lw.jsxs)(lw.Fragment, {
              children: [(0, lw.jsx)(RF, {
                ...ww,
                options: WD
              }), (0, lw.jsx)(FD, {}), (0, lw.jsx)(AD, {
                options: WD
              })]
            })
          }
        }
      },
      dD = {
        ...WD,
        navHidden: void 0
      };

    function HD() {
      const ww = function() {
        const ww = (0, ow.n)() === jP.p.COSMETIC_SHOP,
          [Pw, Uw] = (0, uw.useState)(null);
        return (0, uw.useEffect)((() => {
          var Pw;
          if (!ww) return void Uw(null);
          const Fw = () => {
            Uw(document.querySelector(".EverythingMenuContainer .CosmeticShopGiftToggle"))
          };
          Fw();
          const Dw = new MutationObserver(Fw);
          return Dw.observe(null !== (Pw = document.querySelector(".EverythingMenuContainer")) && void 0 !== Pw ? Pw : document.body, {
            childList: !0,
            subtree: !0
          }), () => {
            Dw.disconnect()
          }
        }), [ww]), Pw
      }();
      return (0, uw.useLayoutEffect)((() => {
        if (null === ww) return;
        const Pw = document.documentElement.classList;
        return Pw.add("H35GiftRowBalanceShown"), () => {
          Pw.remove("H35GiftRowBalanceShown")
        }
      }), [ww]), null === ww ? null : (0, Hw.createPortal)((0, lw.jsx)(sD.c, {
        source: "menuWallet",
        className: "MenuBarWallet H35GiftRowWallet"
      }), ww)
    }
    document.documentElement.classList.add("HomeDesign-H33", "HomeDesign-H31", "HomeDesign-H29", "HomeDesign-H28");
    const qD = {
        ...lD,
        slots: {
          ...lD.slots,
          Home: function(ww) {
            return (0, lw.jsxs)(lw.Fragment, {
              children: [(0, lw.jsx)(RF, {
                ...ww,
                options: dD
              }), (0, lw.jsx)(FD, {}), (0, lw.jsx)(AD, {
                options: dD
              }), (0, lw.jsx)(HD, {})]
            })
          }
        },
        pageNav: function() {
          return (0, lw.jsxs)(lw.Fragment, {
            children: [(0, lw.jsx)(OF, {
              options: dD
            }), (0, lw.jsx)(FD, {}), (0, lw.jsx)(dw, {})]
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
      MD = {
        full: 2 / 3,
        square: 1
      };
    bF(!1), document.documentElement.classList.add("HomeDesign-H35", "HomeDesign-H33", "HomeDesign-H31", "HomeDesign-H29", "HomeDesign-H28"),
      function(ww) {
        const Pw = document.documentElement.style;
        for (const [Uw, Fw] of Object.entries(ww))
          for (const [ww, Dw] of Object.entries(Fw)) Pw.setProperty(`--home-tile-target-${Uw}-${ww}`, `${Dw.tileWidth}px`), Pw.setProperty(`--home-tile-height-per-width-${Uw}-${ww}`, String(MD[Dw.shape]));
        (0, GU.b)()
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
    const mD = {
        ...qD,
        slots: {
          ...qD.slots,
          Home: function(ww) {
            return (0, lw.jsxs)(lw.Fragment, {
              children: [(0, lw.jsx)(RF, {
                ...ww,
                options: dD
              }), (0, lw.jsx)(FD, {}), (0, lw.jsx)(AD, {
                options: dD,
                balance: !0
              }), (0, lw.jsx)(HD, {})]
            })
          }
        },
        balanceBesidePageX: !0,
        closeToHome: void 0,
        partyPageUnderPopups: !0,
        backOnGameAndCreatePages: !0
      },
      fD = "H37"
  },
  38056: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => Dw,
      d: () => Fw
    });
    const Fw = "skyblockSkills",
      Dw = "skills_test_gym"
  },
  38013: () => {}
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);