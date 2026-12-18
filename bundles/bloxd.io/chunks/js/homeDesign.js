export const id = 48;
export const ids = [48, 272, 276];
export const modules = {
  38421: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => He,
      g: () => Le
    });
    var Me = Ne(64),
      qe = Ne(1373),
      ye = Ne.n(qe),
      Ye = Ne(38434),
      te = Ne(4450),
      le = Ne(38426),
      se = Ne(1874),
      Qe = Ne(3258),
      xe = Ne(1411);
    const Re = new Map;

    function Le(ee) {
      return (0, le.g)(ee).then((Pe => {
        if (null !== Pe) {
          Re.set(ee, Pe);
          for (const ee of Object.values(Pe))(0, Qe.j)(ee)
        }
      }))
    }
    const me = 128;
    let he = 0;

    function ue(ee) {
      let {
        src: Pe,
        silhouette: Ne
      } = ee;
      const [qe] = (0, Me.useState)((() => he++)), [ye, Ye] = (0, Me.useState)(!1);
      if (ye) return null;
      const te = `AchievementArtOutline${qe}${Ne?"Silhouette":""}`;
      return (0, xe.jsxs)("svg", {
        className: "AchievementIconArt",
        viewBox: "-8 -8 144 144",
        children: [(0, xe.jsxs)("filter", {
          id: te,
          colorInterpolationFilters: "sRGB",
          children: [(0, xe.jsx)("feComponentTransfer", {
            in: Ne ? "SourceAlpha" : "SourceGraphic",
            result: "art",
            children: (0, xe.jsx)("feFuncA", {
              type: "table",
              tableValues: "0 1 1 1"
            })
          }), (0, xe.jsx)("feMorphology", {
            in: "SourceAlpha",
            operator: "dilate",
            radius: 8,
            result: "outline"
          }), Ne ? (0, xe.jsxs)(xe.Fragment, {
            children: [(0, xe.jsx)("feComposite", {
              in: "outline",
              in2: "art",
              operator: "out",
              result: "ring"
            }), (0, xe.jsx)("feComponentTransfer", {
              in: "art",
              children: (0, xe.jsx)("feFuncA", {
                type: "linear",
                slope: .55
              })
            }), (0, xe.jsx)("feComposite", {
              in2: "ring",
              operator: "over"
            })]
          }) : (0, xe.jsx)("feComposite", {
            in: "art",
            in2: "outline",
            operator: "over"
          })]
        }, te), (0, xe.jsx)("image", {
          href: Pe,
          width: me,
          height: me,
          filter: `url(#${te})`,
          onError: () => {
            Ye(!0)
          }
        })]
      })
    }
    const He = (0, Me.memo)((function(ee) {
      let {
        scope: Pe,
        id: Ne,
        locked: qe,
        hidden: Qe = !1,
        lockBadge: Le = !0,
        className: me
      } = ee;
      const he = function(ee) {
          var Pe;
          const [Ne, qe] = (0, Me.useState)(null);
          return (0, Me.useEffect)((() => {
            if (null === ee || Re.has(ee) || !(0, le.d)(ee)) return;
            let Pe = !0;
            return (0, le.g)(ee).then((Ne => {
              null !== Ne && (Re.set(ee, Ne), Pe && qe({
                scope: ee,
                art: Ne
              }))
            })), () => {
              Pe = !1
            }
          }), [ee]), null === ee ? null : (null === Ne || void 0 === Ne ? void 0 : Ne.scope) === ee ? Ne.art : null !== (Pe = Re.get(ee)) && void 0 !== Pe ? Pe : null
        }(Qe ? null : Pe),
        He = he && Object.hasOwn(he, Ne) ? he[Ne] : null,
        Xe = Qe ? null : function(ee, Pe) {
          var Ne, Me;
          return null !== (Ne = null === (Me = Ye.c.getDefinition((0, te.h)(ee, Pe))) || void 0 === Me ? void 0 : Me.category) && void 0 !== Ne ? Ne : null
        }(Pe, Ne);
      return (0, xe.jsxs)("span", {
        className: ye()("AchievementIcon", Xe && `AchievementTile-${Xe}`, me, {
          AchievementIconLocked: qe
        }),
        "aria-hidden": "true",
        children: [(0, xe.jsxs)("span", {
          className: "AchievementIconFace",
          children: [Qe && (0, xe.jsx)("span", {
            className: "AchievementIconSecretMark",
            children: "?"
          }), null !== He && (0, xe.jsx)(ue, {
            src: He,
            silhouette: qe
          }, He)]
        }), qe && Le && (0, xe.jsx)("span", {
          className: "AchievementIconLockBadge",
          children: (0, xe.jsx)(se.b, {
            name: "lock"
          })
        })]
      })
    }))
  },
  38426: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => ye,
      g: () => Ye
    });
    var Me = Ne(4456);
    const qe = new Map([
      [Me.ob, () => Ne.e(358).then((() => Ne(44201))).then((ee => ee.default))]
    ]);

    function ye(ee) {
      return qe.has(ee)
    }
    async function Ye(ee) {
      const Pe = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : qe).get(ee);
      return Pe ? Pe().catch((Pe => (console.error(`Failed to load achievement art for ${ee}`, Pe), null))) : null
    }
  },
  38457: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      showInterestPopup: () => se
    });
    Ne(7160);
    var Me = Ne(64),
      qe = Ne(1834),
      ye = Ne(4525),
      Ye = Ne(7163),
      te = Ne(6776),
      le = Ne(1411);

    function se() {
      var ee;
      const Pe = {
        saved: !1
      };
      return qe.NotificationProvider.showCustomPopup({
        body: ee => (0, le.jsx)(Qe, {
          onSave: Ne => {
            Pe.saved = !0, (0, te.r)(Ne), ee()
          },
          onSkip: ee
        }),
        middleScreenPopupClassName: "InterestPopup",
        disableExitButton: !0 !== (null === (ee = (0, ye.p)()) || void 0 === ee ? void 0 : ee.pickerCloseButton),
        ignoreBackgroundPress: !0,
        onClose: () => {
          Pe.saved || (0, te.v)("popup")
        }
      })
    }

    function Qe(ee) {
      let {
        onSave: Pe,
        onSkip: Ne
      } = ee;
      return (0, Me.useEffect)((() => {
        (0, te.p)()
      }), []), (0, le.jsx)(Ye.c, {
        onSave: Pe,
        onSkip: Ne,
        padDefaultFocus: !0
      })
    }
  },
  38416: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      b: () => se
    });
    var Me = Ne(1535),
      qe = Ne(1874),
      ye = Ne(5379),
      Ye = Ne(5643),
      te = Ne(5531),
      le = Ne(1411);

    function se(ee) {
      let {
        children: Pe
      } = ee;
      const {
        t: Ne
      } = (0, Me.D)();
      return (0, le.jsxs)(Ye.b, {
        className: "SocialMenuBox SocialMenuParty",
        children: [(0, le.jsx)(te.f, {
          label: (0, le.jsxs)(le.Fragment, {
            children: [(0, le.jsx)(qe.b, {
              name: "user-group"
            }), " ", Ne("socialBar:party")]
          })
        }), (0, le.jsx)(ye.c, {}), Pe]
      })
    }
  },
  38462: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => le,
      h: () => se,
      l: () => Qe
    });
    var Me = Ne(2072),
      qe = Ne(449),
      ye = Ne(1381);
    const Ye = 60;
    let te = !1;

    function le(ee) {
      if (!(0, Me.g)(window.location.pathname)) return void ee();
      let Pe = 0;
      const Ne = () => {
        Pe++, (0, Me.g)(window.location.pathname) && Pe < Ye ? requestAnimationFrame(Ne) : ((0, Me.g)(window.location.pathname) && console.warn("Store: its URL stayed after it closed"), requestAnimationFrame(ee))
      };
      requestAnimationFrame(Ne)
    }

    function se() {
      te = !0, ye.h.closePage(qe.k.COSMETIC_SHOP)
    }

    function Qe() {
      const ee = te;
      return te = !1, ee
    }
  },
  38471: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => xe
    });
    var Me = Ne(64),
      qe = Ne(7312),
      ye = Ne(948),
      Ye = Ne(4724),
      te = Ne(1889);
    const le = 2e3,
      se = 5e3,
      Qe = ["pointerdown", "pointermove", "keydown", "wheel", "touchstart", "scroll", "blur", "focus"];

    function xe(ee) {
      const Pe = (0, te.v)(),
        xe = ee && !Pe;
      (0, Me.useEffect)((() => {
        if (!xe) return;
        let ee = null,
          Pe = null,
          Me = null;
        const te = () => !document.hasFocus() || document.activeElement instanceof HTMLIFrameElement || (0, Ye.getBillingClient)().purchaseUnderWay,
          Re = () => {
            var Ne;
            null === (Ne = Me) || void 0 === Ne || Ne(), Me = null, null !== ee && (clearTimeout(ee), ee = null), null !== Pe && (clearTimeout(Pe), Pe = null)
          },
          Le = () => {
            (0, qe.k)(!1), (0, qe.j)(!1), Re(), ee = setTimeout((() => {
              ee = null, Me = (0, ye.d)((() => {
                Me = null, te() ? Le() : ((0, qe.k)(!0), Pe = setTimeout((() => {
                  Pe = null, Me = (0, ye.d)((() => {
                    Me = null, te() ? Le() : (0, qe.j)(!0)
                  }))
                }), se - le), Promise.resolve().then((() => Ne(7308))).then((ee => {
                  ee.startBackgroundGameSetup()
                }), (ee => {
                  console.warn("Background game setup: its chunk failed to load", ee)
                })))
              }))
            }), le)
          };
        for (const Ne of Qe) window.addEventListener(Ne, Le, {
          capture: !0,
          passive: !0
        });
        return Le(), () => {
          for (const ee of Qe) window.removeEventListener(ee, Le, {
            capture: !0
          });
          Re(), (0, qe.k)(!1), (0, qe.j)(!1)
        }
      }), [xe])
    }
  },
  13201: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => he,
      f: () => He,
      h: () => ue,
      l: () => de,
      n: () => Xe,
      q: () => Ve
    });
    var Me = Ne(767),
      qe = Ne(437),
      ye = Ne(127),
      Ye = Ne(13210),
      te = Ne(459);
    const le = {
      skyblock: [Ye.e]
    };
    var se = Ne(755),
      Qe = Ne(124),
      xe = Ne(5119),
      Re = Ne(37),
      Le = Ne(2398),
      me = Ne(3123);
    const he = {
      listedVariations: null,
      backgroundImage: xe.r,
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

    function ue(ee, Pe, Ne) {
      var Me, qe;
      const ye = Qe.d[ee];
      return (0, se.B)(ye) ? null : {
        listedVariations: de(ee),
        backgroundImage: (0, xe.l)(ee, (0, xe.c)(ye)),
        badges: (0, Le.filterBadges)(ye.badges),
        category: ye.type,
        title: Ne(ye.title),
        variationTitle: ye.variationTitle ? Ne(ye.variationTitle) : null,
        description: Ne(ye.description),
        ownerSocialPreviewWithoutLocation: null,
        ccu: null !== Pe ? null !== (Me = Pe[ee]) && void 0 !== Me ? Me : 0 : null,
        favourites: null,
        isFavourite: null,
        useRejoinLastLobbyButton: ye.useRejoinLastLobbyButton,
        showWorldsInsteadOfCustomLobbies: ye.showWorldsInsteadOfCustomLobbies,
        canCreateCustomLobbies: null === (qe = ye.canCreateCustomLobbies) || void 0 === qe || qe,
        countdownInformation: (0, me.h)(ee)
      }
    }

    function He(ee, Pe) {
      const Ne = Qe.i[ee.schematicId];
      return {
        listedVariations: [],
        backgroundImage: (0, xe.g)(ee, "large"),
        badges: [],
        category: ee.gameCategory,
        title: void 0 !== (null === Ne || void 0 === Ne ? void 0 : Ne.title) ? Pe(Ne.title) : ee.name,
        variationTitle: null,
        description: void 0 !== (null === Ne || void 0 === Ne ? void 0 : Ne.description) ? Pe(Ne.description) : ee.description,
        ownerSocialPreviewWithoutLocation: "owner" in ee ? ee.owner : null,
        ccu: ee.ccu,
        favourites: ee.favourites,
        isFavourite: null,
        useRejoinLastLobbyButton: "persistWorld" in ee ? ee.persistWorld : null,
        showWorldsInsteadOfCustomLobbies: !1,
        canCreateCustomLobbies: !0,
        countdownInformation: null
      }
    }

    function Xe(ee, Pe, Ne, ye) {
      var Ye;
      const te = ee => {
          const Ne = (0, Me.w)(ee),
            qe = Pe.find((Pe => "custom" === Pe.type ? Pe.schematicId === Ne : Pe.gameNameWithVariation === ee));
          return qe ? [...qe.recentLobbies] : []
        },
        le = (0, Le.getRecentGameNameWithVariationLobbiesKey)(ee),
        se = null !== (Ye = Re.k.getItem(le)) && void 0 !== Ye ? Ye : [],
        Qe = [...te(ee), ...se],
        xe = [];
      for (const Me of Qe)(0, qe.z)(Me) && !xe.includes(Me) && xe.push(Me);
      let me = Qe;
      if (Ne) {
        const ee = te("classic_worlds"),
          Pe = Qe.filter((Pe => !ee.includes(Pe)));
        me = [...ee, ...Pe]
      }
      const he = [],
        ue = !1 === ye ? [] : me;
      for (const Me of ue)(0, qe.z)(Me) || he.includes(Me) || he.push(Me);
      return {
        recentlyPlayedPublicLobbies: xe,
        recentlyPlayedCustomLobbies: he
      }
    }

    function de(ee) {
      var Pe, Ne, Me;
      return null !== (Pe = null !== (Ne = (0, ye.j)() ? function(ee) {
        for (const [Pe, Ne] of Object.entries(le)) {
          const Me = [Pe, ...Ne.map((ee => (0, te.Nb)(Pe, ee)))];
          if (Me.includes(ee)) return Me
        }
        return null
      }(ee) : null) && void 0 !== Ne ? Ne : null === (Me = Qe.d[ee]) || void 0 === Me ? void 0 : Me.listedVariations) && void 0 !== Pe ? Pe : null
    }

    function Ve(ee) {
      var Pe, Ne;
      const Me = de(ee);
      if (!Me || 0 === Me.length || Me.includes(ee)) return ee;
      const qe = Re.k.getItem((0, me.l)(ee));
      return qe && Me.includes(qe) ? qe : null !== (Pe = null === (Ne = Qe.d[ee]) || void 0 === Ne ? void 0 : Ne.defaultListedVariation) && void 0 !== Pe ? Pe : Me[0]
    }
  },
  38399: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => se
    });
    var Me = Ne(64),
      qe = Ne(23),
      ye = Ne(1535),
      Ye = Ne(5023),
      te = Ne(4525),
      le = Ne(1411);

    function se(ee) {
      var Pe, Ne;
      let {
        page: Me
      } = ee;
      const {
        t: Ye
      } = (0, ye.D)(), {
        gameState: se
      } = (0, qe.m)(["gameState"]), xe = null === (Pe = (0, te.p)()) || void 0 === Pe || null === (Ne = Pe.pageTitles) || void 0 === Ne ? void 0 : Ne[Me];
      return void 0 === xe || "inGame" === se ? null : (0, le.jsx)(Qe, {
        text: Ye(xe)
      })
    }

    function Qe(ee) {
      let {
        text: Pe
      } = ee;
      const Ne = (0, Me.useRef)(null);
      return (0, Ye.b)(Ne, {
        minScale: .7,
        tooLong: "hide"
      }), (0, le.jsx)("h1", {
        ref: Ne,
        className: "HomeDesignPageTitle",
        children: Pe
      })
    }
  },
  38397: (ee, Pe, Ne) => {
    Ne.r(Pe), Ne.d(Pe, {
      default: () => rq,
      shippedHomeDesignId: () => Bq
    });
    var Me = Ne(449),
      qe = Ne(1373),
      ye = Ne.n(qe),
      Ye = Ne(64),
      te = Ne(2034),
      le = Ne(23),
      se = Ne(1381),
      Qe = Ne(1389),
      xe = Ne(2398),
      Re = Ne(5706),
      Le = Ne(6113),
      me = Ne(1427),
      he = Ne(1159),
      ue = Ne(1449);
    const He = 16,
      Xe = {
        "320x50": [320, 50],
        "320x100": [320, 100],
        "300x250": [300, 250],
        "728x90": [728, 90],
        "160x600": [160, 600]
      };

    function de(ee, Pe) {
      return Pe.tab + Pe.down + Xe[ee][1]
    }

    function Ve(ee, Pe) {
      return He + de(ee, Pe)
    }

    function Fe(ee, Pe) {
      return Xe[ee][0] + 32 <= Pe
    }

    function Se(ee, Pe, Ne, Me) {
      let qe = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "on",
        ye = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Pe;
      const Ye = (0, ue.e)(Pe, Ne),
        te = "off" === qe ? null : function(ee, Pe, Ne, Me) {
          var qe;
          return null !== (qe = ("tablet" === ee ? ["728x90", "320x100", "320x50"] : ["320x50"]).find((ee => Xe[ee][0] + Me.across <= Pe && Xe[ee][1] <= .2 * Ne && de(ee, Me) <= .3 * Ne))) && void 0 !== qe ? qe : null
        }(ee, ye, Ne, Me);
      if (!Ye) {
        const Pe = "tablet" === ee ? "fitBox" : null;
        if ("railInstead" === qe && "tablet" === ee && 664 <= Ne) return {
          anchor: null,
          rail: "160x600",
          inFlow: null,
          tile: "native",
          page: Pe
        };
        const ye = null === te ? 0 : Ve(te, Me);
        return {
          anchor: te,
          rail: "tablet" === ee && 664 + ye <= Ne ? "160x600" : null,
          inFlow: null,
          tile: "native",
          page: Pe
        }
      }
      let le = null;
      return "tablet" === ee && Fe("728x90", Pe) ? le = "728x90" : Fe("320x100", Pe) && (le = "320x100"), {
        anchor: te,
        rail: null,
        inFlow: le,
        tile: "native",
        page: null
      }
    }
    var Ze = Ne(4525),
      je = Ne(1289),
      Ke = Ne(1411);
    const ze = {
      adType: "leaderboard",
      adId: 3,
      adAlias: "banner_homepage"
    };

    function We(ee, Pe) {
      var Ne, Me, qe;
      const ye = "/" === (0, te.s)().pathname && null !== (Ne = null === (Me = (0, Ze.p)()) || void 0 === Me || null === (qe = Me.ads) || void 0 === qe ? void 0 : qe.anchor) && void 0 !== Ne ? Ne : "on";
      return (0, he.l)(((Ne, Me) => null === Pe ? "none" : function(ee, Pe, Ne, Me, qe, ye, Ye) {
        var te;
        return "desktop" === ee ? "none" : null !== (te = Se(ee, Ne, Me, qe, ye, Ye)[Pe]) && void 0 !== te ? te : "none"
      }((0, je.e)(), "anchor", Ne, Me, ee, ye, Pe)), [ee, ye, Pe])
    }

    function ke(ee) {
      var Pe, Ne;
      let {
        covered: qe = !1
      } = ee;
      const te = function() {
          const {
            hideAds: ee
          } = (0, le.m)(["hideAds"]), Pe = (0, Qe.j)((0, se.n)(), Me.k.SEASON_PASS);
          return (0, me.d)() && !ee && !Pe
        }(),
        he = function() {
          var ee, Pe;
          const {
            menuCoversPage: Ne,
            gameState: Me
          } = (0, le.m)(["menuCoversPage", "gameState"]), qe = (0, se.k)();
          return (!0 === (null === (ee = (0, Ze.p)()) || void 0 === ee || null === (Pe = ee.ads) || void 0 === Pe ? void 0 : Pe.everyPage) || !qe && !Ne) && ("landingPage" === Me || "studio" === Me)
        }(),
        ue = (0, Ye.useRef)(null),
        de = (0, Ye.useRef)(null),
        Fe = function(ee, Pe) {
          const [Ne, Me] = (0, Ye.useState)(null);
          return (0, Ye.useEffect)((() => {
            const Ne = ee.current,
              qe = Pe.current;
            let ye = 0,
              Ye = 0;
            const te = new ResizeObserver((ee => {
              for (const Pe of ee) Pe.target === Ne ? ye = Pe.contentRect.width : Ye = Pe.contentRect.width;
              ye > 0 && Ye > 0 && Me((ee => (null === ee || void 0 === ee ? void 0 : ee.band) === ye && ee.remPx === Ye ? ee : {
                band: ye,
                remPx: Ye
              }))
            }));
            return te.observe(Ne), te.observe(qe), () => {
              te.disconnect()
            }
          }), [ee, Pe]), Ne
        }(ue, de),
        [Se] = (0, Ye.useState)(xe.getRemInPx),
        je = (ke = null !== (Pe = null === Fe || void 0 === Fe ? void 0 : Fe.remPx) && void 0 !== Pe ? Pe : Se, (0, Ye.useMemo)((() => (0, Le.c)(ke, .5)), [ke]));
      var ke;
      const De = We(je, null !== (Ne = null === Fe || void 0 === Fe ? void 0 : Fe.band) && void 0 !== Ne ? Ne : null),
        Je = te && "none" !== De,
        ve = Je ? Ve(De, je) : null,
        [pe, Ae] = "none" === De ? [0, 0] : function(ee) {
          return Xe[ee]
        }(De),
        ne = Math.ceil(pe + je.across),
        Ue = Math.ceil(Ae + je.down),
        we = (0, Ye.useMemo)((() => ({
          maxDims: {
            width: ne,
            height: Ue
          }
        })), [ne, Ue]),
        Ee = (0, Ye.useRef)(null),
        Te = (0, Ye.useRef)(null),
        oe = (0, Ye.useRef)(null),
        ge = (0, Ye.useCallback)((ee => {
          var Pe;
          const Ne = Te.current,
            Me = Ee.current,
            qe = ue.current;
          if (null === Ne || null === Me || null === qe) return;
          let ye = null;
          if (null !== ee) {
            var Ye;
            const Pe = Me.getBoundingClientRect(),
              {
                ad: Ne
              } = ee,
              te = null !== (Ye = ee.tab) && void 0 !== Ye ? Ye : Ne,
              le = Math.min(Ne.left, te.left) - He,
              se = Math.min(Ne.top, te.top) - He,
              Qe = Math.min(Ne.bottom + He, qe.getBoundingClientRect().bottom);
            ye = {
              left: le - Pe.left,
              top: se - Pe.top,
              width: Math.max(Ne.right, te.right) + He - le,
              height: Qe - se
            }
          }
          const te = null === ye ? "none" : `${ye.left} ${ye.top} ${ye.width} ${ye.height}`;
          (null === (Pe = oe.current) || void 0 === Pe ? void 0 : Pe.ring) === Ne && oe.current.place === te || (oe.current = {
            ring: Ne,
            place: te
          }, null !== ye ? (Ne.style.display = "", Ne.style.left = `${ye.left}px`, Ne.style.top = `${ye.top}px`, Ne.style.width = `${ye.width}px`, Ne.style.height = `${ye.height}px`) : Ne.style.display = "none")
        }), []);
      return (0, Ye.useLayoutEffect)((() => {
        const ee = document.documentElement.classList;
        return ee.add("HomeDesignAnchorAd"), () => {
          ee.remove("HomeDesignAnchorAd")
        }
      }), []), (0, Ye.useLayoutEffect)((() => {
        if (null === ve) return;
        const ee = document.documentElement.style;
        return ee.setProperty("--home-ad-anchor-clearance", `calc(${ve}px + var(--home-ad-foot))`), () => {
          ee.removeProperty("--home-ad-anchor-clearance")
        }
      }), [ve]), (0, Ke.jsxs)("aside", {
        ref: ue,
        className: ye()("HomeDesignAd", "HomeDesignAd-anchor", {
          HomeDesignAdHidden: !Je || !he
        }),
        "aria-label": Je ? "Advertisement" : void 0,
        children: [(0, Ke.jsx)("span", {
          ref: de,
          className: "HomeDesignAdRemProbe"
        }), Je && (0, Ke.jsxs)("div", {
          ref: Ee,
          className: "HomeDesignAdHolder",
          children: [(0, Ke.jsx)("div", {
            ref: Te,
            className: "HomeDesignAdRing"
          }), (0, Ke.jsx)(Re.e, {
            info: ze,
            sizeInfo: we,
            showing: he,
            covered: qe,
            verticalAlign: "end",
            horizontalAlign: "center",
            noFillShowBloxdAdProbability: 0,
            extraContrastBackgroundBox: "bottom",
            contrastFrameScale: .5,
            holdFramedSize: !0,
            onFramedAd: ge
          })]
        })]
      })
    }
    var De = Ne(80),
      Je = Ne(5372),
      ve = Ne(7219),
      pe = Ne(6617),
      Ae = Ne(6622),
      ne = Ne(38399),
      Ue = Ne(1968),
      we = Ne(5490),
      Ee = (Ne(38408), Ne(2212)),
      Te = Ne(38416);

    function oe() {
      return (0, Ee.k)(), (0, Ke.jsx)("div", {
        className: "SocialMenu PartyHomeOldPage",
        children: (0, Ke.jsx)("div", {
          className: "SocialMenuSide",
          children: (0, Ke.jsx)(Te.b, {})
        })
      })
    }
    let ge = !1;
    const Ge = new Set;

    function re(ee) {
      ge = ee;
      for (const Pe of Ge) Pe()
    }

    function Be() {
      se.h.close(), re(!0)
    }

    function Ce() {
      re(!1)
    }

    function fe() {
      const [ee, Pe] = (0, Ye.useState)(ge);
      return (0, Ye.useEffect)((() => {
        const ee = () => {
          Pe(ge)
        };
        return Ge.add(ee), ee(), () => {
          Ge.delete(ee)
        }
      }), []), ee
    }

    function Ie() {
      var ee;
      const Pe = fe();
      (0, Ye.useLayoutEffect)((() => {
        if (Pe) return le.d.set({
          menuCoversPage: !0
        }), () => {
          le.d.set({
            menuCoversPage: !1
          })
        }
      }), [Pe]);
      const Ne = !0 === (null === (ee = (0, Ze.p)()) || void 0 === ee ? void 0 : ee.partyPageUnderPopups),
        Me = (0, se.s)(),
        qe = (0, Ye.useRef)(Me);
      return (0, Ye.useEffect)((() => {
        const ee = null === qe.current && null !== Me;
        qe.current = Me, Pe && Ne && ee && Ce()
      }), [Pe, Ne, Me]), Pe ? (0, De.createPortal)((0, Ke.jsxs)("div", {
        className: "H16PartyPage",
        children: [(0, Ke.jsxs)("div", {
          className: "H16PartyPageBody",
          children: [(0, we.e)() && (0, Ke.jsx)(oe, {}), !(0, we.e)() && (0, Ke.jsx)(Je.c, {
            close: Ce,
            error: null,
            partyTop: (0, Ke.jsx)(ve.c, {
              onPartyPage: !0
            }),
            givesWay: !Ne
          })]
        }), (0, Ke.jsx)(ne.c, {
          page: "party"
        }), (0, Ke.jsx)(Ae.c, {
          inPage: !0
        }), (0, Ke.jsx)(pe.g, {
          overMenu: !0,
          onClick: Ce,
          balance: !1
        })]
      }), Ne ? (0, Ue.e)() : document.body) : null
    }
    var ie = Ne(2960);
    let Oe = !1;
    const ce = new Set;

    function ae(ee) {
      Oe = ee;
      for (const Pe of ce) Pe()
    }

    function be() {
      ae(!1)
    }

    function eP() {
      const [ee, Pe] = (0, Ye.useState)(Oe);
      return (0, Ye.useEffect)((() => {
        const ee = () => {
          Pe(Oe)
        };
        return ce.add(ee), ee(), () => {
          ce.delete(ee)
        }
      }), []), ee
    }

    function PP() {
      const ee = eP(),
        Pe = (0, Ye.useRef)(null);
      return (0, Ye.useLayoutEffect)((() => {
        if (ee) return le.d.set({
          menuCoversPage: !0
        }), () => {
          le.d.set({
            menuCoversPage: !1
          })
        }
      }), [ee]), ee ? (0, De.createPortal)((0, Ke.jsxs)("div", {
        className: "H20AlertsPage",
        children: [(0, Ke.jsx)(ie.c, {
          containerRef: Pe,
          anchor: null,
          close: be
        }), (0, Ke.jsx)(pe.g, {
          overMenu: !0,
          onClick: be
        })]
      }), (0, Ue.e)()) : null
    }
    var NP = Ne(4464),
      MP = Ne(4456),
      qP = Ne(948),
      yP = Ne(38421),
      YP = Ne(2028),
      tP = Ne(6135),
      lP = Ne(4499),
      sP = Ne(6141);
    let QP = 0;
    var xP = Ne(846),
      RP = Ne(2987),
      LP = Ne(99),
      mP = Ne(2939),
      hP = Ne(3228),
      uP = Ne(1834),
      HP = Ne(3129),
      XP = Ne(4407),
      dP = Ne(3235),
      VP = Ne(4534),
      FP = Ne(6776),
      SP = Ne(4471),
      ZP = Ne(1535),
      jP = Ne(5113),
      KP = Ne(5338),
      zP = Ne(5318);
    const WP = 2 * Math.PI * 13;

    function kP(ee) {
      let {
        pass: Pe
      } = ee;
      return (0, Ke.jsxs)("span", {
        className: "H1PassRing",
        role: "img",
        "aria-label": `Tier ${Pe.tier}`,
        children: [(0, Ke.jsxs)("svg", {
          viewBox: "0 0 32 32",
          "aria-hidden": "true",
          children: [(0, Ke.jsx)("circle", {
            className: "H1PassRingTrack",
            cx: "16",
            cy: "16",
            r: 13
          }), (0, Ke.jsx)("circle", {
            className: "H1PassRingFill",
            cx: "16",
            cy: "16",
            r: 13,
            strokeDasharray: `${WP*Pe.progress} ${WP}`,
            transform: "rotate(-90 16 16)"
          })]
        }), (0, Ke.jsx)("span", {
          className: "H1PassRingTier",
          children: Pe.tier
        })]
      })
    }

    function DP(ee, Pe, Ne) {
      uP.NotificationProvider.showCustomPopup({
        body: () => (0, Ke.jsx)(XP.d, {
          title: ee,
          subtitle: Pe,
          links: Ne
        })
      })
    }
    const JP = "mobileIos" !== xP.siteUsed && "mobileAndroid" !== xP.siteUsed && "crazygames" !== xP.siteUsed && "desktopMicrosoftStore" !== xP.siteUsed && "msnPlay" !== xP.siteUsed;

    function vP(ee) {
      let {
        openFriends: Pe,
        goHome: Ne,
        scrollToVideos: qe,
        isHomeRoot: ye,
        tablet: Ye
      } = ee;
      const {
        t: te
      } = (0, ZP.D)(), {
        friends: Qe,
        requests: xe,
        invites: Re
      } = (0, Ee.q)(), {
        partyInformation: Le
      } = (0, HP.l)(), {
        unreadCount: me
      } = (0, mP.j)(), he = (0, dP.J)(), {
        storeShown: ue,
        pointing: He
      } = (0, VP.j)(), {
        state: Xe
      } = (0, FP.B)(), de = function() {
        var ee, Pe, Ne;
        const Me = (0, KP.f)(),
          qe = (0, KP.d)();
        if (null === Me || "noSeason" === qe.status) return null;
        const ye = "loaded" === qe.status ? qe.view : null,
          Ye = Date.now(),
          te = null === ye ? Ye < Me.endsAtMs : (0, zP.k)(ye, Ye);
        return {
          tier: null !== (ee = null === ye || void 0 === ye ? void 0 : ye.tier) && void 0 !== ee ? ee : 0,
          progress: null === ye || ye.xpForNextTier <= 0 ? 0 : ye.xpIntoTier / ye.xpForNextTier,
          claimable: null !== (Pe = null === ye || void 0 === ye ? void 0 : ye.claimable.length) && void 0 !== Pe ? Pe : 0,
          timeLeft: te ? `${(0,jP.d)(((null!==(Ne=null===ye||void 0===ye?void 0:ye.endsAtMs)&&void 0!==Ne?Ne:Me.endsAtMs)-Ye)/6e4).split(" ")[0]} left` : null,
          gifting: null !== Me.gifting
        }
      }(), Ve = (0, SP.h)(), Fe = (0, Ee.g)(Qe).length, Se = [];
      let Ze;
      Re.length > 0 && Se.push({
        text: 1 === Re.length ? te("socialBar:inviteCountShortOne") : te("socialBar:inviteCountShort", {
          count: Re.length
        })
      }), xe.length > 0 && Se.push({
        text: 1 === xe.length ? te("socialBar:friendRequestCountShortOne") : te("socialBar:friendRequestCountShort", {
          count: xe.length
        })
      }), Fe > 0 && Se.push({
        text: te("socialBar:onlineFriendCountShort", {
          count: Fe
        }),
        online: !0
      }), null !== de && de.claimable > 0 ? Ze = {
        text: `Claim ${de.claimable}`
      } : null !== de && Ye && null !== de.timeLeft && (Ze = {
        text: de.timeLeft
      });
      return [null === de ? null : {
        id: "pass",
        label: "Pass",
        icon: "star",
        glyph: (0, Ke.jsx)(kP, {
          pass: de
        }),
        badge: Ze,
        railRank: 4,
        run: () => {
          (0, hP.d)("homeStrip")
        }
      }, {
        id: "home",
        label: "Home",
        icon: "house",
        railRank: 1,
        current: ye,
        to: "/",
        run: Ne
      }, LP.featureFlags.useSocialFeatures ? {
        id: "friends",
        label: null === Le ? "Friends" : `Party (${Le.memberSocialPreviews.length+1})`,
        icon: "user-group",
        badge: Se.at(0),
        secondBadge: Se.at(1),
        railRank: 2,
        run: Pe
      } : null, {
        id: "create",
        label: te("general:create"),
        icon: "hammer",
        railRank: 3,
        to: "/studio"
      }, ue ? {
        id: "shop",
        label: "Shop",
        icon: "store",
        badge: null !== he || He ? {
          text: "New"
        } : void 0,
        railRank: 5,
        run: () => {
          (0, dP.o)({
            mode: "self",
            source: "homeHeader"
          })
        }
      } : null, {
        id: "search",
        label: te("general:search"),
        icon: "magnifying-glass",
        railRank: 6,
        run: () => {
          le.d.set({
            searchOpen: !0
          })
        }
      }, {
        id: "alerts",
        label: "Alerts",
        icon: "bell",
        badge: me > 0 ? {
          text: `${me} new`
        } : void 0,
        railRank: null
      }, {
        id: "settings",
        label: "Settings",
        icon: "gear",
        railRank: null,
        run: () => {
          se.h.openPage(Me.k.SETTINGS)
        }
      }, null !== de && de.gifting ? {
        id: "gifting",
        label: "Gifting",
        icon: "gift",
        railRank: null,
        run: () => {
          (0, hP.d)("homeStripGifting", "gifting")
        }
      } : null, ye && (0, FP.j)(Xe) ? {
        id: "picks",
        label: "Change picks",
        icon: "gamepad",
        railRank: null,
        run: FP.n
      } : null, LP.featureFlags.canUseYoutubeHomepage && ye ? {
        id: "videos",
        label: "Videos",
        icon: "video",
        railRank: null,
        run: qe
      } : null, {
        id: "socials",
        label: "Follow us",
        icon: "comment-dots",
        railRank: null,
        run: () => {
          DP(te("homePage:socialsPopupTitle"), te("homePage:socialsPopupSubtitle"), Me.ac)
        }
      }, JP ? {
        id: "apps",
        label: "Get the app",
        icon: "download",
        railRank: null,
        run: () => {
          DP(te("homePage:appsPopupTitle"), te("homePage:appsPopupSubtitle"), (0, Me.Z)("home_mobile_popup", RP.b))
        }
      } : null, Ve ? {
        id: "install",
        label: te("general:install"),
        icon: "download",
        railRank: null,
        run: () => {
          (0, SP.e)()
        }
      } : null].filter((ee => null !== ee))
    }

    function pP(ee, Pe) {
      return `${ee<600&&Pe>=ee?"bar":"rail"} ${Pe>500&&ee>=600?"tablet":"phone"} ${ee>Pe?"sideways":"upright"} ${Pe}`
    }

    function AP() {
      const [ee, Pe, Ne, Me] = (0, he.l)(pP).split(" ");
      return {
        bar: "bar" === ee,
        tablet: "tablet" === Pe,
        sideways: "sideways" === Ne,
        height: Number(Me)
      }
    }

    function nP() {
      const [ee, Pe] = (0, Ye.useState)({
        left: 0,
        right: 0,
        bottom: 0
      });
      return [ee, (0, Ye.useMemo)((() => {
        const ee = ee => {
          let Ne = null;
          return Me => {
            var qe;
            null === (qe = Ne) || void 0 === qe || qe.disconnect(), Ne = null, null !== Me && (Ne = new ResizeObserver((() => {
              const Ne = "bottom" === ee ? Me.offsetHeight : Me.offsetWidth;
              Pe((Pe => Pe[ee] === Ne ? Pe : {
                ...Pe,
                [ee]: Ne
              }))
            })), Ne.observe(Me, {
              box: "border-box"
            }))
          }
        };
        return {
          left: ee("left"),
          right: ee("right"),
          bottom: ee("bottom")
        }
      }), [])]
    }

    function UP() {
      var ee, Pe;
      const Ne = null !== (ee = null === (Pe = screen.orientation) || void 0 === Pe ? void 0 : Pe.angle) && void 0 !== ee ? ee : "number" === typeof window.orientation ? window.orientation : 0;
      return 90 === Ne ? "left" : 270 === Ne || -90 === Ne ? "right" : null
    }

    function wP() {
      const [ee, Pe] = (0, Ye.useState)(UP);
      return (0, Ye.useEffect)((() => (0, he.p)((() => {
        Pe(UP())
      }))), []), ee
    }

    function EP(ee, Pe) {
      return ee.left !== ee.right ? ee.right > ee.left ? "right" : "left" : ee.left > 0 && null !== Pe ? Pe : "left"
    }
    var TP = Ne(1874),
      oP = Ne(1632);

    function gP(ee) {
      let {
        badge: Pe
      } = ee;
      return (0, Ke.jsxs)("span", {
        className: ye()("H1ActionBadge", {
          H1ActionBadgeOnline: !0 === Pe.online
        }),
        children: [void 0 !== Pe.icon && (0, Ke.jsx)(TP.b, {
          className: "H1ActionBadgeIcon",
          name: Pe.icon
        }), Pe.text]
      })
    }

    function GP(ee) {
      var Pe;
      let {
        action: Ne,
        look: Me,
        expanded: qe,
        selected: Ye = !1
      } = ee;
      const te = [];
      void 0 !== Ne.badge && te.push(Ne.badge), void 0 !== Ne.secondBadge && te.push(Ne.secondBadge);
      const le = te.length > 1,
        se = ye()({
          nav: "H1NavItem",
          tile: "H1Tile",
          head: "H1HeadLink"
        } [Me], `H1Action-${Ne.id}`, {
          H1NavItemCurrent: Ye,
          H1ActionStacked: le
        }),
        Qe = (0, Ke.jsxs)(Ke.Fragment, {
          children: [!le && (0, Ke.jsx)("span", {
            className: "H1ActionGlyph",
            children: null !== (Pe = Ne.glyph) && void 0 !== Pe ? Pe : (0, Ke.jsx)(TP.b, {
              name: Ne.icon
            })
          }), le && (0, Ke.jsx)("span", {
            className: "H1ActionBadges",
            children: te.map((ee => (0, Ke.jsx)(gP, {
              badge: ee
            }, ee.text)))
          }), (0, Ke.jsx)("span", {
            className: "H1ActionLabel",
            children: Ne.label
          }), 1 === te.length && (0, Ke.jsx)(gP, {
            badge: te[0]
          })]
        });
      return void 0 !== Ne.to ? (0, Ke.jsx)(YP.LinkPreserveSearch, {
        to: Ne.to,
        className: se,
        "aria-current": !0 === Ne.current ? "page" : void 0,
        "data-pad-focusable": !0,
        showPress: !0,
        onClick: ee => {
          var Pe;
          !0 === Ne.current && ee.preventDefault(), null === (Pe = Ne.run) || void 0 === Pe || Pe.call(Ne)
        },
        children: Qe
      }) : (0, Ke.jsx)("button", {
        type: "button",
        className: se,
        "aria-expanded": qe,
        "data-pad-focusable": !0,
        ...oP.f,
        onClick: Ne.run,
        children: Qe
      })
    }

    function rP(ee) {
      let {
        actions: Pe,
        moreBadge: Ne,
        open: Me,
        onMore: qe
      } = ee;
      return (0, Ke.jsxs)("nav", {
        className: "H1Nav",
        "aria-label": "Home",
        children: [Pe.map((ee => {
          const Pe = "friends" === ee.id ? "friends" === Me : void 0;
          return (0, Ke.jsx)(GP, {
            action: ee,
            look: "nav",
            expanded: Pe,
            selected: null === Me ? !0 === ee.current : !0 === Pe
          }, ee.id)
        })), (0, Ke.jsx)(GP, {
          action: {
            id: "more",
            label: "More",
            icon: "ellipsis",
            badge: Ne,
            railRank: null,
            run: qe
          },
          look: "nav",
          expanded: "more" === Me,
          selected: "more" === Me
        })]
      })
    }
    var BP = Ne(1639),
      CP = Ne(4479),
      fP = Ne(2931),
      IP = Ne(5360),
      iP = Ne(4639),
      OP = Ne(4650),
      cP = Ne(4155),
      aP = Ne(2742),
      bP = Ne(1974);

    function eN(ee) {
      let {
        action: Pe
      } = ee;
      return (0, Ke.jsxs)("div", {
        className: "H1Tile H1TileAlerts",
        children: [(0, Ke.jsx)(fP.e, {
          placement: "socialBar"
        }), (0, Ke.jsx)("span", {
          className: "H1ActionLabel",
          children: Pe.label
        }), void 0 !== Pe.badge && (0, Ke.jsx)(gP, {
          badge: Pe.badge
        })]
      })
    }

    function PN(ee) {
      let {
        actions: Pe,
        close: Ne,
        label: Me = "More"
      } = ee;
      const qe = (0, Ye.useRef)(null);
      (0, BP.m)("overlay", qe, Ne);
      const ye = (0, iP.i)(),
        te = (0, aP.usePurchasesAllowed)();
      return (0, Ke.jsxs)("div", {
        ref: qe,
        className: "H1Sheet H1MoreSheet",
        role: "dialog",
        "aria-label": Me,
        children: [(0, Ke.jsxs)("div", {
          className: "H1SheetHead",
          children: [(0, Ke.jsx)(CP.c, {}), (0, Ke.jsxs)(bP.R, {
            className: "H1SheetClose",
            onClick: Ne,
            children: [(0, Ke.jsx)(TP.b, {
              name: "xmark"
            }), (0, Ke.jsx)("span", {
              children: "Close"
            })]
          })]
        }), (0, Ke.jsxs)("div", {
          className: "H1SheetBody",
          children: [(0, Ke.jsxs)("div", {
            className: "H1MoreProfile",
            children: [(0, Ke.jsx)(IP.c, {}), te && null !== ye && (0, Ke.jsx)(OP.d, {
              kind: ye,
              labelKeys: (0, cP.z)(Date.now()).socialBarKeys,
              className: "H1MoreRank",
              source: "socialBar"
            })]
          }), (0, Ke.jsx)("div", {
            className: "H1Tiles",
            children: Pe.map((ee => "alerts" === ee.id ? (0, Ke.jsx)(eN, {
              action: ee
            }, ee.id) : (0, Ke.jsx)(GP, {
              action: ee,
              look: "tile"
            }, ee.id)))
          }), (0, Ke.jsxs)("footer", {
            className: "H1SheetFooter",
            children: [(0, Ke.jsx)(YP.LinkPreserveSearch, {
              to: "/terms-of-service",
              onClick: Ne,
              children: "Terms of Service"
            }), (0, Ke.jsx)(YP.LinkPreserveSearch, {
              to: "/privacy-policy",
              onClick: Ne,
              children: "Privacy Policy"
            })]
          })]
        })]
      })
    }
    var NN = Ne(1982),
      MN = Ne(5499),
      qN = Ne(5549),
      yN = Ne(5368),
      YN = Ne(5388),
      tN = Ne(5554),
      lN = Ne(5547),
      sN = Ne(5523);

    function QN() {
      se.h.openPage(Me.k.SOCIAL)
    }

    function xN(ee) {
      let {
        close: Pe,
        children: Ne
      } = ee;
      const Me = (0, Ye.useRef)(null);
      (0, BP.m)("overlay", Me, Pe);
      const {
        followsLeader: qe
      } = (0, HP.l)(), {
        loading: ye,
        friends: te,
        requests: le,
        sameNetwork: se
      } = (0, Ee.q)(), {
        leftGame: Qe,
        coPlayers: xe
      } = (0, tN.k)(!0), Re = (0, qN.d)(te, se);
      return (0, Ke.jsxs)("div", {
        ref: Me,
        className: "H1Sheet H1FriendsDrawer",
        role: "dialog",
        "aria-label": "Friends",
        children: [(0, Ke.jsxs)("div", {
          className: "H1SheetHead",
          children: [(0, Ke.jsx)(yN.b, {
            surface: "sidebar",
            wide: !0
          }), (0, Ke.jsxs)(bP.R, {
            className: "H1SheetClose",
            onClick: Pe,
            children: [(0, Ke.jsx)(TP.b, {
              name: "xmark"
            }), (0, Ke.jsx)("span", {
              children: "Close"
            })]
          })]
        }), (0, Ke.jsxs)("div", {
          className: "H1FriendsMain",
          children: [Ne, (0, Ke.jsxs)("div", {
            className: "H1FriendsTop",
            children: [(0, Ke.jsx)(ve.c, {}), le.length > 0 && (0, Ke.jsxs)(bP.Z, {
              className: "H1FriendsRequests",
              showPress: !0,
              onClick: QN,
              analyticsClick: {
                id: "social.open_menu",
                value: "friends_header"
              },
              children: [(0, Ke.jsx)(TP.b, {
                name: "user-plus"
              }), " ", 1 === le.length ? "1 friend request" : `${le.length} friend requests`]
            })]
          }), (0, Ke.jsxs)("div", {
            className: "H1FriendsList",
            children: [null !== Qe && xe.length > 0 && (0, Ke.jsx)(tN.g, {
              leftGame: Qe,
              coPlayers: xe,
              inSidebar: !0
            }), ye && (0, Ke.jsx)(NN.b, {}), !ye && se.length > 0 && (0, Ke.jsxs)("section", {
              className: "H1FriendsSection",
              children: [(0, Ke.jsxs)("h3", {
                className: "H1FriendsSectionTitle",
                children: [(0, Ke.jsx)(TP.b, {
                  name: "wifi"
                }), " On your network"]
              }), (0, Ke.jsx)(lN.c, {
                players: se,
                friends: te,
                followsLeader: qe
              })]
            }), !ye && Re.length > 0 && (0, Ke.jsxs)("section", {
              className: "H1FriendsSection",
              children: [(0, Ke.jsxs)("h3", {
                className: "H1FriendsSectionTitle",
                children: ["All friends (", te.length, ")"]
              }), (0, Ke.jsx)(sN.d, {
                lazyLoadedClassName: "PlayerRows",
                observerUpdateDeps: [te, se],
                observerRoot: "H1FriendsMain",
                children: Re.map(((ee, Pe) => (0, Ke.jsx)(YN.i, {
                  playerSocialPreview: ee,
                  isFriend: !0,
                  hideFriendBadge: !0,
                  onFriendRemoved: ee => {
                    Ee.d.removeFriendFromState(ee)
                  },
                  zIndex: Re.length - Pe,
                  children: (0, Ke.jsx)(YN.e, {
                    friend: ee,
                    followsLeader: qe,
                    analyticsSurface: "social_bar"
                  })
                }, `${ee.name}_${ee.isError}`)))
              })]
            })]
          }), (0, Ke.jsxs)("div", {
            className: "H1FriendsFoot",
            children: [(0, Ke.jsxs)(bP.Z, {
              className: "H1FriendsFootButton",
              showPress: !0,
              onClick: QN,
              analyticsClick: {
                id: "social.open_menu",
                value: "no_friends_add"
              },
              children: [(0, Ke.jsx)(TP.b, {
                name: "user-plus"
              }), " Add friend"]
            }), (0, Ke.jsx)(MN.c, {
              surface: "home_no_friends"
            })]
          })]
        })]
      })
    }
    var RN = Ne(3090),
      LN = Ne(4198),
      mN = Ne(6670);

    function hN(ee) {
      let {
        invite: Pe
      } = ee;
      const {
        t: Ne
      } = (0, ZP.D)();
      return (0, Ke.jsxs)("li", {
        className: "H1Invite",
        children: [(0, Ke.jsx)("span", {
          className: "H1InviteFace",
          children: (0, Ke.jsx)(LN.b, {
            invite: Pe
          })
        }), (0, Ke.jsx)("span", {
          className: "H1InviteText",
          children: (0, Ke.jsx)(LN.c, {
            invite: Pe
          })
        }), "playRequest" === Pe.destination.kind && (0, Ke.jsx)("span", {
          className: "H1InviteAnswers",
          children: (0, Ke.jsx)(mN.h, {
            invite: Pe,
            showKeys: !1,
            surface: "toast"
          })
        }), "playRequest" !== Pe.destination.kind && (0, Ke.jsx)(bP.m, {
          className: "H1InviteJoin",
          analyticsClick: (0, RN.j)(Pe, !0, "social_menu"),
          onClick: () => {
            (0, RN.g)(Pe)
          },
          children: Ne("general:join")
        })]
      })
    }

    function uN() {
      const {
        invites: ee
      } = (0, Ee.q)();
      return 0 === ee.length ? null : (0, Ke.jsx)("ul", {
        className: "H1Invites",
        "aria-label": "Invites",
        children: ee.map((ee => (0, Ke.jsx)(hN, {
          invite: ee
        }, ee.id)))
      })
    }

    function HN(ee) {
      const {
        t: Pe
      } = (0, ZP.D)(), {
        friends: Ne,
        requests: Me,
        invites: qe
      } = (0, Ee.q)(), {
        leftGame: ye,
        coPlayers: Ye
      } = (0, tN.k)(!0);
      if (qe.length > 0) return {
        text: ee ? String(qe.length) : 1 === qe.length ? Pe("socialBar:inviteCountShortOne") : Pe("socialBar:inviteCountShort", {
          count: qe.length
        })
      };
      if (null !== ye && Ye.length > 0) return {
        text: "Add players"
      };
      if (Me.length > 0) {
        const Ne = 1 === Me.length ? Pe("socialBar:friendRequestCountShortOne") : Pe("socialBar:friendRequestCountShort", {
          count: Me.length
        });
        return {
          text: ee ? String(Me.length) : Ne
        }
      }
      const te = (0, Ee.g)(Ne).length;
      return te > 0 ? {
        text: Pe("socialBar:onlineFriendCountShort", {
          count: te
        }),
        online: !0
      } : void 0
    }
    var XN = Ne(120),
      dN = Ne(1349),
      VN = Ne(124),
      FN = Ne(3123),
      SN = Ne(7211),
      ZN = Ne(2066),
      jN = Ne(37),
      KN = Ne(3120),
      zN = Ne(7310),
      WN = Ne(13201),
      kN = Ne(7026),
      DN = Ne(2197),
      JN = Ne(1163);

    function vN(ee, Pe) {
      var Ne;
      const Me = VN.d[Pe];
      return ee(null !== (Ne = Me.variationTitle) && void 0 !== Ne ? Ne : Me.title)
    }

    function pN(ee) {
      var Pe;
      let {
        flip: Ne,
        close: Me
      } = ee;
      const {
        t: qe
      } = (0, ZP.D)(), te = (0, YP.useNavigatePreserveSearch)(), {
        game: le,
        flippedAt: se
      } = Ne, Qe = null !== (Pe = (0, WN.l)(le)) && void 0 !== Pe ? Pe : [], [xe, Re] = (0, Ye.useState)((() => (0, WN.q)(le))), Le = (0, KN.o)({
        kind: "play",
        gameNameWithVariation: xe,
        lobbyName: null
      }), me = (0, Ye.useRef)(null), [he, ue] = (0, Ye.useState)(!1);
      return (0, Ye.useEffect)((() => {
        const ee = window.setTimeout((() => {
          ue(!0)
        }), 250 - (performance.now() - se));
        return () => {
          window.clearTimeout(ee)
        }
      }), [se]), (0, Ye.useEffect)((() => {
        const ee = () => {
          me.current.scrollIntoView({
            block: "nearest",
            behavior: "smooth"
          })
        };
        return ee(), (0, JN.k)("(orientation: portrait)", ee)
      }), []), (0, BP.m)("overlay", me, Me), (0, Ye.useEffect)((() => (0, DN.q)(Me)), [Me]), (0, Ke.jsx)("div", {
        ref: me,
        className: ye()("H10Face", {
          H10FaceModes: Qe.length > 1,
          H10FaceArming: !he
        }),
        role: "group",
        "aria-label": vN(qe, le),
        children: (0, Ke.jsxs)("div", {
          className: "H10FaceBody",
          children: [(0, Ke.jsx)("span", {
            className: "H10FaceTitle",
            children: vN(qe, le)
          }), (0, Ke.jsx)(bP.m, {
            className: "H10FacePlay",
            padDefaultFocus: !0,
            disabled: Le.requested,
            analyticsClick: (0, kN.g)("tile_flip", xe),
            onClick: function() {
              he && !(0, KN.l)(xe, null, "game_page", !1) && ((0, zN.g)(), te((0, XN.c)(xe)))
            },
            children: (0, Ke.jsxs)("span", {
              className: "H10FacePlayInner",
              children: [!Le.asksLeader && !Le.requested && (0, Ke.jsx)(TP.b, {
                name: "play"
              }), (0, KN.b)(qe, Le, "general:play")]
            })
          }), (0, Ke.jsxs)("div", {
            className: "H10FaceRow",
            children: [Qe.length > 1 && (0, Ke.jsxs)("label", {
              className: "H10FaceMode",
              children: [(0, Ke.jsx)("span", {
                className: "VisuallyHidden",
                children: "Mode"
              }), (0, Ke.jsx)("select", {
                value: xe,
                "data-pad-focusable": !0,
                onChange: ee => {
                  const Pe = ee.target.value;
                  Re(Pe), jN.k.setItem((0, FN.l)(Pe), Pe)
                },
                children: Qe.map((ee => (0, Ke.jsx)("option", {
                  value: ee,
                  children: vN(qe, ee)
                }, ee)))
              }), (0, Ke.jsx)(TP.b, {
                name: "caret-down"
              })]
            }), (0, Ke.jsxs)(YP.LinkPreserveSearch, {
              to: (0, ZN.y)(xe),
              className: "H10FaceInfo",
              "data-pad-focusable": !0,
              showPress: !0,
              children: [(0, Ke.jsx)(TP.b, {
                name: "circle-info"
              }), "Info"]
            })]
          })]
        })
      })
    }

    function AN(ee) {
      var Pe, Ne;
      const Me = null === (Pe = /^\/game\/([^/]+)$/.exec(ee.pathname)) || void 0 === Pe ? void 0 : Pe[1];
      if (void 0 === Me) return null;
      const qe = (0, XN.l)(decodeURIComponent(Me));
      return void 0 === VN.d[qe] || dN.e.includes(qe) || "classic_worlds" === qe || "releaseCountdown" === (null === (Ne = (0, FN.h)(qe)) || void 0 === Ne ? void 0 : Ne.type) || (0, SN.f)(qe) ? null : qe
    }

    function nN(ee, Pe) {
      return [...ee.querySelectorAll("a.AvailableGameInner")].filter((ee => AN(ee) === Pe)).map((ee => ee.closest(".GameCardContainer")))
    }

    function UN(ee) {
      var Pe, Ne;
      let {
        page: Me,
        scrollRef: qe,
        showing: le,
        menuCoversPage: se,
        isHomeRoot: Qe,
        isGamePage: xe,
        look: Re
      } = ee;
      (0, lP.d)(le);
      const Le = AP(),
        [me, he] = nP(),
        ue = wP(),
        [He, Xe] = (0, Ye.useState)(null),
        {
          pathname: de
        } = (0, te.s)(),
        Ve = (0, Ye.useRef)(null),
        [Fe, Se] = (0, Ye.useState)(null),
        Ze = Qe && le,
        je = function(ee, Pe) {
          const [Ne, Me] = (0, Ye.useState)(null), qe = (0, Ye.useCallback)((() => {
            Me(null)
          }), []);
          return (0, Ye.useLayoutEffect)((() => {
            Me((Pe => {
              if (null === Pe || Pe.tile.isConnected || null === ee) return Pe;
              if (Pe.page === ee || !Pe.page.contains(Pe.tile)) return null;
              const Ne = nN(ee, Pe.game).at(Pe.copy);
              return void 0 === Ne ? null : {
                ...Pe,
                tile: Ne,
                page: ee
              }
            }))
          }), [ee]), (0, Ye.useEffect)((() => {
            if (!Pe || null === ee) return void Me(null);
            const Ne = Pe => {
              if (0 !== Pe.button || Pe.metaKey || Pe.ctrlKey || Pe.shiftKey || Pe.altKey || !(Pe.target instanceof Element)) return;
              const Ne = Pe.target.closest("a.AvailableGameInner"),
                qe = null === Ne || void 0 === Ne ? void 0 : Ne.closest(".GameCardContainer"),
                ye = Ne ? AN(Ne) : null;
              qe && null !== ye && (Pe.preventDefault(), Me({
                game: ye,
                tile: qe,
                copy: nN(ee, ye).indexOf(qe),
                page: ee,
                flippedAt: performance.now()
              }))
            };
            return ee.addEventListener("click", Ne, !0), () => {
              ee.removeEventListener("click", Ne, !0)
            }
          }), [ee, Pe]), (0, Ye.useEffect)((() => {
            if (null === Ne) return;
            const Pe = ee => {
                ee.target instanceof Node && Ne.tile.contains(ee.target) || qe()
              },
              Me = Pe => {
                Pe.target instanceof Element && Pe.target !== ee && Pe.target.contains(Ne.tile) && qe()
              };
            return document.addEventListener("click", Pe, !0), document.addEventListener("scroll", Me, !0), () => {
              document.removeEventListener("click", Pe, !0), document.removeEventListener("scroll", Me, !0)
            }
          }), [Ne, qe, ee]), null !== Ne && Ne.tile.isConnected ? (0, De.createPortal)((0, Ke.jsx)(pN, {
            flip: Ne,
            close: qe
          }, Ne.flippedAt), Ne.tile) : null
        }(Fe, !1 !== (null === Re || void 0 === Re ? void 0 : Re.tileFlips) && Ze && !se && null === He),
        ze = Ze && !Le.bar && !Le.tablet && !1 !== (null === Re || void 0 === Re ? void 0 : Re.documentScrolls);
      (0, Ye.useLayoutEffect)((() => {
        const ee = document.documentElement.classList;
        return ee.toggle("H10DocumentScrolls", ze), () => {
          ee.remove("H10DocumentScrolls")
        }
      }), [ze]), (0, Ye.useEffect)((() => {
        Xe(null), window.scrollTo(0, 0)
      }), [de]), (0, Ye.useEffect)((() => {
        !se && le || Xe(null)
      }), [se, le]);
      const We = EP(me, ue);
      var Je;
      ! function(ee, Pe) {
        let {
          railOn: Ne,
          wideRail: Me,
          panelOpen: qe,
          shown: ye
        } = Pe;
        (0, Ye.useEffect)((() => {
          const ee = document.documentElement.classList;
          return ee.toggle("H1HomeShown", ye), ee.toggle("H1RailOnLeft", "left" === Ne), ee.toggle("H1RailOnRight", "right" === Ne), ee.toggle("H1RailWide", Me), ee.toggle("H1PanelOpen", qe), () => {
            ee.remove("H1HomeShown", "H1RailOnLeft", "H1RailOnRight", "H1RailWide", "H1PanelOpen")
          }
        }), [Ne, Me, qe, ye]), (0, Ye.useEffect)((() => {
          const Pe = ee.current,
            Ne = document.documentElement,
            Me = () => {
              Ne.style.setProperty("--h1-under-games", `${Math.max(0,window.innerHeight-Pe.getBoundingClientRect().bottom)}px`)
            },
            qe = new ResizeObserver(Me);
          return qe.observe(Pe), window.addEventListener("resize", Me), () => {
            qe.disconnect(), window.removeEventListener("resize", Me), Ne.style.removeProperty("--h1-under-games")
          }
        }), [ee])
      }(Ve, {
        railOn: Le.bar ? null : We,
        wideRail: Le.tablet && !Le.bar,
        panelOpen: null !== He,
        shown: le && !se
      }), Je = null !== He, (0, Ye.useLayoutEffect)((() => {
        if (Je) return QP++, document.documentElement.classList.add("HomeDesignModalOpen"), () => {
          QP--, 0 === QP && document.documentElement.classList.remove("HomeDesignModalOpen")
        }
      }), [Je]);
      const ve = (0, Ye.useCallback)((() => {
          Xe(null)
        }), []),
        pe = ee => {
          Xe((Pe => Pe === ee ? null : ee))
        },
        Ae = HN(!0 === (null === Re || void 0 === Re ? void 0 : Re.friendsBadgeCounts)),
        ne = vP({
          isHomeRoot: Qe,
          tablet: Le.tablet && !Le.bar,
          openFriends: () => {
            pe("friends")
          },
          goHome: () => {
            if (Qe) {
              const ee = ze ? window : Fe;
              null === ee || void 0 === ee || ee.scrollTo({
                top: 0,
                behavior: "smooth"
              })
            }
          },
          scrollToVideos: () => {
            var ee;
            null === Fe || void 0 === Fe || null === (ee = Fe.querySelector(".YoutubeSubsectionHeader")) || void 0 === ee || ee.scrollIntoView({
              behavior: "smooth",
              block: "start"
            })
          }
        }),
        Ue = () => {
          pe("more")
        },
        we = (null !== (Pe = null === Re || void 0 === Re ? void 0 : Re.mapActions(ne, Ue)) && void 0 !== Pe ? Pe : ne).map((ee => {
          if ("friends" === ee.id) return {
            ...ee,
            badge: Ae,
            secondBadge: void 0
          };
          const {
            run: Pe
          } = ee;
          return void 0 === Pe || "more" === ee.id ? ee : {
            ...ee,
            run: () => {
              ve(), Pe()
            }
          }
        })),
        Ee = null !== (Ne = null === Re || void 0 === Re ? void 0 : Re.inSheet) && void 0 !== Ne ? Ne : [],
        {
          rail: Te,
          more: oe
        } = void 0 === Re ? function(ee, Pe) {
          const Ne = ee.filter((ee => null !== ee.railRank)).sort(((ee, Pe) => ee.railRank - Pe.railRank)).slice(0, Math.max(0, Pe - 1));
          return {
            rail: ee.filter((ee => Ne.includes(ee))),
            more: ee.filter((ee => !Ne.includes(ee)))
          }
        }(we, function(ee, Pe) {
          return ee.bar ? 5 : ee.tablet ? Math.min(7, Math.floor((ee.height - Math.max(48, Pe) - 8 + 9) / 75)) : Math.min(7, Math.floor((ee.height - Pe - 4 + 9) / 53))
        }(Le, me.bottom)) : {
          rail: we.filter((ee => !Ee.includes(ee.id))),
          more: Ee.flatMap((ee => we.filter((Pe => Pe.id === ee))))
        },
        ge = oe.some((ee => void 0 !== ee.badge)),
        Ge = (0, Ye.useCallback)((ee => {
          Se(ee), qe.current = null !== ee && void 0 !== ee ? ee : void 0
        }), [qe]);
      return (0, Ke.jsxs)(Ke.Fragment, {
        children: [(0, Ke.jsx)("div", {
          className: "HomePageBackgroundContainer"
        }), (0, Ke.jsx)("div", {
          className: "H1InsetProbe H1InsetProbeLeft",
          ref: he.left
        }), (0, Ke.jsx)("div", {
          className: "H1InsetProbe H1InsetProbeRight",
          ref: he.right
        }), (0, Ke.jsx)("div", {
          className: "H1InsetProbe H1InsetProbeBottom",
          ref: he.bottom
        }), (0, Ke.jsxs)("div", {
          className: ye()("HomePageInner H1Shell H10Shell", "H1Rail" + ("left" === We ? "Left" : "Right"), {
            H1ShellBar: Le.bar,
            H1ShellTablet: Le.tablet,
            H10DocScroll: ze,
            HomePageInnerUnderMenu: se
          }),
          children: [void 0 === Re && (0, Ke.jsx)(rP, {
            actions: Te,
            moreBadge: ge ? {
              text: "New"
            } : void 0,
            open: He,
            onMore: Ue
          }), void 0 !== Re && (0, Ke.jsx)(Re.Nav, {
            actions: Te,
            open: He
          }), (0, Ke.jsxs)("div", {
            className: "H1Column",
            children: [(0, Ke.jsxs)("div", {
              ref: Ve,
              className: "H10Layer",
              children: [null !== He && (0, Ke.jsx)("button", {
                type: "button",
                className: "H1Scrim",
                "aria-label": "Close",
                onClick: ve
              }), "friends" === He && (0, Ke.jsx)(xN, {
                close: ve,
                children: (0, Ke.jsx)(uN, {})
              }), "more" === He && (0, Ke.jsx)(PN, {
                actions: oe,
                close: ve,
                label: null === Re || void 0 === Re ? void 0 : Re.sheetLabel
              })]
            }), (0, Ke.jsx)("div", {
              ref: Ge,
              className: ze ? "H10Page" : "HomePageInnerRight H1Scroll",
              children: (0, Ke.jsxs)("div", {
                className: "HomePageInnerRightBody",
                children: [(0, Ke.jsx)("main", {
                  "data-pad-initial-area": !0,
                  children: Me
                }), !xe && (0, Ke.jsxs)("footer", {
                  className: "HomePageFooter",
                  ...sP.h,
                  children: [(0, Ke.jsx)(YP.LinkPreserveSearch, {
                    to: "/terms-of-service",
                    children: "Terms of Service"
                  }), (0, Ke.jsx)(YP.LinkPreserveSearch, {
                    to: "/privacy-policy",
                    children: "Privacy Policy"
                  }), (0, Ke.jsx)(tP.c, {}), void 0 !== (null === Re || void 0 === Re ? void 0 : Re.FooterLinks) && (0, Ke.jsx)(Re.FooterLinks, {})]
                })]
              })
            }, ze ? "document" : "box")]
          })]
        }), je, (0, Ke.jsx)(ke, {})]
      })
    }
    var wN = Ne(767),
      EN = Ne(1247),
      TN = Ne(2006),
      oN = Ne(6541),
      gN = Ne(6544),
      GN = Ne(7081),
      rN = Ne(6628),
      BN = Ne(4541),
      CN = Ne(6780);

    function fN() {
      var ee;
      const {
        t: Pe
      } = (0, ZP.D)(), {
        state: Ne,
        stripAsks: Me,
        readyToReport: qe
      } = (0, FP.B)(), te = (0, BN.g)(), {
        partySheetShown: se
      } = (0, le.m)(["partySheetShown"]), [Qe, xe] = (0, Ye.useState)(null !== (ee = null === Ne || void 0 === Ne ? void 0 : Ne.picks) && void 0 !== ee ? ee : []);
      return (0, Ye.useLayoutEffect)((() => {
        var ee;
        Me && xe(null !== (ee = null === Ne || void 0 === Ne ? void 0 : Ne.picks) && void 0 !== ee ? ee : [])
      }), [Me]), (0, Ye.useEffect)((() => {
        Me && qe && !te && !se && (0, FP.p)()
      }), [Me, qe, te, se]), !Me || se ? null : (0, Ke.jsxs)("div", {
        className: "H1Chips",
        role: "group",
        "aria-label": Pe("homePage:interestsTitle"),
        children: [(0, Ke.jsxs)("div", {
          className: "H1ChipsScroll",
          children: [(0, Ke.jsx)("span", {
            className: "H1ChipsQuestion",
            children: Pe("homePage:interestsTitle")
          }), CN.g.map((ee => {
            const Ne = Qe.includes(ee.id);
            return (0, Ke.jsxs)("button", {
              type: "button",
              className: ye()("H1Chip", {
                H1ChipPicked: Ne
              }),
              "aria-pressed": Ne,
              "data-pad-focusable": !0,
              onClick: () => {
                xe((Pe => Ne ? Pe.filter((Pe => Pe !== ee.id)) : [...Pe, ee.id]))
              },
              children: [Ne && (0, Ke.jsx)(TP.b, {
                name: "check"
              }), Pe(`homePage:interest_${ee.id}`)]
            }, ee.id)
          }))]
        }), (0, Ke.jsx)(bP.Z, {
          className: "H1ChipAction",
          onClick: () => {
            (0, FP.v)("strip")
          },
          children: Pe("homePage:interestsSkip")
        }), Qe.length > 0 && (0, Ke.jsx)(bP.m, {
          className: "H1ChipAction",
          onClick: () => {
            (0, FP.r)(Qe)
          },
          children: Pe("homePage:interestsDone")
        })]
      })
    }

    function IN(ee) {
      let {
        games: Pe
      } = ee;
      return (0, Ke.jsx)(Ke.Fragment, {
        children: Pe.map(((ee, Pe) => (0, Ke.jsxs)("div", {
          className: "H10Continue",
          children: [(0, Ke.jsx)(oN.h, {
            source: {
              type: "game",
              gameNameWithVariation: ee
            },
            imageFetchPriority: "high",
            hideCcu: !0,
            entrySource: "homePageRecentlyPlayed",
            analyticsClick: (0, kN.e)("continue", Pe, ee)
          }), (0, Ke.jsx)("span", {
            className: "H10ContinueChip",
            children: "Continue"
          })]
        }, ee)))
      })
    }

    function iN(ee) {
      let {
        tilePages: Pe,
        pickedForYouTiles: Ne,
        asksInline: Me = !0
      } = ee;
      const {
        t: qe
      } = (0, ZP.D)(), ye = function() {
        const ee = [];
        for (const Me of (0, GN.g)()) {
          var Pe, Ne;
          if ("custom" === Me.type && TN.c.isTakenDown(Me.schematicId)) continue;
          const qe = "bloxd" === Me.type ? null !== (Pe = null === (Ne = VN.d[Me.gameNameWithVariation]) || void 0 === Ne ? void 0 : Ne.recentlyPlayedAs) && void 0 !== Pe ? Pe : Me.gameNameWithVariation : (0, wN.y)(Me.schematicId);
          "classic_worlds" === qe || "custom" !== Me.type && void 0 === VN.d[qe] || ee.includes(qe) || ee.push(qe)
        }
        return ee.slice(0, 2)
      }(), te = (0, rN.d)(), le = (0, rN.d)(), se = ee => !ye.includes(ee.key), Qe = Ne.length > 0;
      return (0, Ke.jsxs)(gN.f.Provider, {
        value: (0, EN.t)(),
        children: [Me && (0, Ke.jsx)("div", {
          className: "H1RowHead",
          children: (0, Ke.jsx)(fN, {})
        }), Qe && (0, Ke.jsxs)("section", {
          className: "TopCustomGameList H10Section",
          children: [(0, Ke.jsx)("h2", {
            className: "H10Heading",
            children: qe("homePage:interestsPickedForYou")
          }), (0, Ke.jsxs)("div", {
            ref: te,
            className: "H10Grid",
            children: [(0, Ke.jsx)(IN, {
              games: ye
            }), Ne.filter(se)]
          })]
        }), (0, Ke.jsxs)("section", {
          className: "TopCustomGameList H10Section",
          children: [(0, Ke.jsx)("h2", {
            className: "H10Heading H10TopHeading",
            ...(0, sP.j)(sP.d),
            children: "Top Games"
          }), (0, Ke.jsxs)("div", {
            ref: le,
            className: "H10Grid",
            children: [!Qe && (0, Ke.jsx)(IN, {
              games: ye
            }), Pe.map(((ee, Pe) => ee.map(((ee, Ne) => {
              const Me = ee.thumbnails.map((ee => 0 === Pe ? ee : (0, Ye.cloneElement)(ee, {
                loadWhenNear: "card"
              })));
              return (0, Ke.jsxs)(Ye.Fragment, {
                children: [ee.leading, Qe ? Me : Me.filter(se)]
              }, `${Pe}-${Ne}`)
            }))))]
          })]
        })]
      })
    }

    function ON() {
      return null
    }
    var cN = Ne(38457);
    const aN = "h4InterestPopupAsked";

    function bN() {
      jN.k.setItem(aN, !0), (0, FP.n)(), (0, cN.showInterestPopup)()
    }
    var eM = Ne(4205),
      PM = Ne(1458),
      NM = Ne(4421),
      MM = Ne(7086);

    function qM(ee) {
      let {
        action: Pe
      } = ee;
      return (0, Ke.jsxs)("div", {
        className: "H1NavItem H1Action-alerts H12NavAlerts",
        children: [(0, Ke.jsx)(fP.e, {
          placement: "socialBar"
        }), (0, Ke.jsx)("span", {
          className: "H1ActionLabel",
          children: Pe.label
        }), void 0 !== Pe.badge && (0, Ke.jsx)(gP, {
          badge: Pe.badge
        })]
      })
    }

    function yM(ee) {
      var Pe;
      let {
        actions: Ne,
        open: Me,
        revealSelected: qe = !1
      } = ee;
      const te = (0, Ye.useRef)(null),
        le = (0, Ye.useRef)(null),
        se = (0, Ye.useRef)(null),
        {
          bar: Qe,
          tablet: xe
        } = AP(),
        Re = xe && !Qe,
        Le = Ne.find((ee => "home" === ee.id)),
        me = Ne.filter((ee => ee !== Le)),
        he = (0, MM.e)(le, Qe ? "x" : "y", me.map((ee => ee.id)).join());
      (0, Ye.useLayoutEffect)((() => {
        const ee = te.current;
        if (null === ee) return;
        const Pe = document.documentElement.style,
          Ne = new ResizeObserver((() => {
            Pe.setProperty("--h12-nav-width", `${ee.offsetWidth}px`), Pe.setProperty("--h12-nav-height", `${ee.offsetHeight}px`)
          }));
        return Ne.observe(ee, {
          box: "border-box"
        }), () => {
          Ne.disconnect(), Pe.removeProperty("--h12-nav-width"), Pe.removeProperty("--h12-nav-height")
        }
      }), []);
      const ue = (0, Ye.useRef)(Qe);
      (0, Ye.useLayoutEffect)((() => {
        ue.current !== Qe && (ue.current = Qe, le.current.scrollTo({
          left: 0,
          top: 0,
          behavior: "instant"
        }))
      }), [Qe]), (0, Ye.useLayoutEffect)((() => {
        const ee = le.current;
        let Pe = 0;
        const Ne = () => {
          const Ne = Math.min(Math.round(Qe ? ee.scrollLeft : ee.scrollTop), 40);
          Ne !== Pe && (Pe = Ne, ee.style.setProperty("--h12-nav-scrolled", `${Ne}px`))
        };
        return ee.addEventListener("scroll", Ne, {
          passive: !0
        }), () => {
          ee.removeEventListener("scroll", Ne), ee.style.removeProperty("--h12-nav-scrolled")
        }
      }), [Qe]);
      const He = null === Me ? null === (Pe = Ne.find((ee => !0 === ee.current))) || void 0 === Pe ? void 0 : Pe.id : Me;
      (0, Ye.useLayoutEffect)((() => {
        const ee = le.current;
        if (!qe || void 0 === He || He === (null === Le || void 0 === Le ? void 0 : Le.id) || null === ee) return;
        const Pe = ee.querySelector(`.H1Action-${He}`);
        if (null === Pe) return void console.warn(`H12Nav: no item for the selected ${He}`);
        const Ne = ee.getBoundingClientRect(),
          Me = Pe.getBoundingClientRect();
        ee.scrollTo({
          left: Qe ? ee.scrollLeft + Me.left - Ne.left - (Ne.width - Me.width) / 2 : 0,
          top: Qe ? 0 : ee.scrollTop + Me.top - Ne.top - (Ne.height - Me.height) / 2,
          behavior: se.current === Qe ? "smooth" : "instant"
        }), se.current = Qe
      }), [qe, He, Qe, null === Le || void 0 === Le ? void 0 : Le.id]), (0, Ye.useLayoutEffect)((() => {
        const ee = le.current;
        if (!Re || null === ee) return;
        const Pe = new ResizeObserver((() => {
          const Pe = Math.max(1, Math.floor((ee.clientHeight - 6 + 9) / 79));
          ee.style.setProperty("--h12-nav-rows", String(Pe))
        }));
        return Pe.observe(ee), () => {
          Pe.disconnect(), ee.style.removeProperty("--h12-nav-rows")
        }
      }), [Re]);
      const Xe = ee => {
        if ("alerts" === ee.id && void 0 === ee.run) return (0, Ke.jsx)(qM, {
          action: ee
        }, ee.id);
        const Pe = "friends" === ee.id || "more" === ee.id ? Me === ee.id : void 0;
        return (0, Ke.jsx)(GP, {
          action: ee,
          look: "nav",
          expanded: Pe,
          selected: null === Me ? !0 === ee.current : !0 === Pe
        }, ee.id)
      };
      return (0, Ke.jsxs)("nav", {
        ref: te,
        className: ye()("H1Nav H12Nav", {
          H12NavMoreBefore: he.before,
          H12NavMoreAfter: he.after
        }),
        "aria-label": "Home",
        children: [void 0 !== Le && Xe(Le), (0, Ke.jsx)("div", {
          className: "H12NavBody",
          children: (0, Ke.jsx)("div", {
            ref: le,
            className: "H12NavScroll",
            children: me.map(Xe)
          })
        })]
      })
    }
    const YM = {
      Nav: yM,
      documentScrolls: !1,
      sheetLabel: "Profile"
    };

    function tM(ee) {
      let {
        giftingInBar: Pe = !1,
        friendsBadgeCounts: Ne = !1,
        party: Me = !1,
        order: qe = [],
        inSheet: ye = [],
        ...Ye
      } = ee;
      const te = function() {
          const {
            state: ee
          } = (0, FP.B)();
          return null !== ee && (0, FP.A)(ee)
        }() && Ye.isHomeRoot,
        le = !AP().bar && !Pe,
        {
          userContext: se
        } = (0, PM.d)(),
        Qe = (0, Ke.jsx)(eM.e, {
          cosmetics: {
            ...se.getPlayerCosmetics()
          }
        });
      return (0, Ke.jsx)(UN, {
        ...Ye,
        look: {
          ...YM,
          friendsBadgeCounts: Ne,
          inSheet: ye,
          mapActions: (ee, Pe) => function(ee, Pe) {
            const Ne = ee => {
              const Ne = Pe.indexOf(ee.id);
              return -1 === Ne ? Pe.length : Ne
            };
            return ee.map(((ee, Pe) => ({
              action: ee,
              index: Pe
            }))).sort(((ee, Pe) => Ne(ee.action) - Ne(Pe.action) || ee.index - Pe.index)).map((ee => {
              let {
                action: Pe
              } = ee;
              return Pe
            }))
          }(function(ee, Pe, Ne) {
            let {
              canChangePicks: Me,
              stripShowsGifting: qe,
              profileGlyph: ye,
              party: Ye
            } = Ne;
            const te = ee.flatMap((ee => {
              switch (ee.id) {
                case "pass":
                case "picks":
                  return [];
                case "gifting":
                  return qe ? [] : [ee];
                case "home":
                  return [{
                    ...ee,
                    glyph: (0, Ke.jsx)(NN.b, {
                      loading: !1,
                      showFace: !0
                    })
                  }];
                case "shop":
                  return [{
                    ...ee,
                    glyph: (0, Ke.jsxs)(Ke.Fragment, {
                      children: [(0, Ke.jsx)(bP.M, {}), (0, Ke.jsx)(TP.b, {
                        name: "store"
                      })]
                    })
                  }];
                case "create":
                  return [{
                    ...ee,
                    icon: "star-christmas"
                  }];
                case "socials":
                  return [{
                    ...ee,
                    icon: "arrow-up-right-from-square"
                  }];
                case "videos":
                  return [{
                    ...ee,
                    glyph: (0, Ke.jsx)(NM.c, {})
                  }];
                case "friends":
                  return Ye ? [ee, {
                    id: "party",
                    label: "Party",
                    icon: "party-horn",
                    railRank: null,
                    run: Je.e
                  }] : [ee];
                default:
                  return [ee]
              }
            }));
            if (Me) {
              const ee = te.findIndex((ee => "videos" === ee.id || "socials" === ee.id));
              te.splice(-1 === ee ? te.length : ee, 0, {
                id: "picks",
                label: "Change picks",
                icon: "gamepad",
                railRank: null,
                run: bN
              })
            }
            return te.push({
              id: "more",
              label: "Profile",
              icon: "user",
              glyph: ye,
              railRank: null,
              run: Pe
            }), te
          }(ee, Pe, {
            canChangePicks: te,
            stripShowsGifting: le,
            profileGlyph: Qe,
            party: Me
          }), qe)
        }
      })
    }
    var lM;
    const sM = function(ee) {
        let {
          denseTablets: Pe
        } = ee;
        return document.documentElement.classList.add("HomeDesign-H1", "HomeDesign-H10"), document.documentElement.classList.toggle("H10DenseTablets", Pe), {
          slots: {
            Home: UN,
            PassStrip: ON,
            InterestStrip: ON,
            RecentlyPlayed: ON,
            LeftGamePrompt: ON,
            GameRows: iN
          }
        }
      }({
        denseTablets: !1
      }),
      {
        PassStrip: QM,
        ...xM
      } = null !== (lM = sM.slots) && void 0 !== lM ? lM : {},
      RM = {
        ...sM,
        slots: {
          ...xM,
          Home: tM,
          InterestStrip: function() {
            const {
              stripAsks: ee
            } = (0, FP.B)(), Pe = (0, BN.g)(), {
              partySheetShown: Ne
            } = (0, le.m)(["partySheetShown"]), Me = (0, se.k)();
            return (0, Ye.useEffect)((() => {
              !ee || Pe || Ne || Me || !0 !== jN.k.getItem(aN) && (jN.k.setItem(aN, !0), (0, cN.showInterestPopup)())
            }), [ee, Pe, Ne, Me]), null
          },
          GameRows: function(ee) {
            return (0, Ke.jsx)(iN, {
              ...ee,
              asksInline: !1
            })
          }
        }
      };
    var LM = Ne(1296);

    function mM(ee) {
      var Pe, Ne, Me;
      const qe = LM.e["tablet" === (0, je.e)() ? "tablet" : "phone"],
        ye = ee => {
          const Pe = qe.indexOf(String(ee.key));
          return -1 === Pe ? qe.length : Pe
        },
        Ye = ee.flat(),
        te = Ye.flatMap((ee => ee.thumbnails)).map(((ee, Pe) => ({
          tile: ee,
          index: Pe,
          rank: ye(ee)
        }))).sort(((ee, Pe) => ee.rank - Pe.rank || ee.index - Pe.index)).map((ee => {
          let {
            tile: Pe
          } = ee;
          return Pe
        })),
        le = (null !== (Pe = ee[0]) && void 0 !== Pe ? Pe : []).reduce(((ee, Pe) => ee + Pe.thumbnails.length), 0);
      return [
        [{
          leading: null !== (Ne = null === (Me = Ye.find((ee => null !== ee.leading))) || void 0 === Me ? void 0 : Me.leading) && void 0 !== Ne ? Ne : null,
          thumbnails: te.slice(0, le)
        }],
        [{
          leading: null,
          thumbnails: te.slice(le)
        }]
      ]
    }
    const hM = ["home", "friends", "shop", "more", "party", "search", "create", "alerts", "gifting"],
      uM = ["settings", "videos", "socials", "apps", "install", "picks"];
    document.documentElement.classList.add("HomeDesign-H12");
    const HM = {
      ...RM,
      slots: {
        ...RM.slots,
        Home: function(ee) {
          return (0, Ke.jsx)(tM, {
            ...ee,
            giftingInBar: !0,
            friendsBadgeCounts: !0,
            party: !0,
            order: hM,
            inSheet: uM
          })
        },
        GameRows: function(ee) {
          return (0, Ke.jsx)(iN, {
            ...ee,
            tilePages: mM(ee.tilePages),
            asksInline: !1
          })
        }
      }
    };
    var XM = Ne(437),
      dM = Ne(4488);
    const VM = {
        revealSelected: !1,
        navOnPages: !0,
        ccuBadge: !1
      },
      FM = (0, Ye.createContext)(VM);

    function SM() {
      return (0, Ye.useContext)(FM)
    }

    function ZM(ee, Pe) {
      let {
        homePaths: Ne = []
      } = Pe;
      return "/" === ee || Ne.some((Pe => ee.startsWith(Pe)))
    }
    const jM = ["home", "friends", "shop", "player", "party", "search", "create", "alerts", "gifting", "settings", "achievements"],
      KM = (0, Ye.createContext)(null);

    function zM(ee) {
      let {
        ccu: Pe
      } = ee;
      return (0, Ke.jsxs)(Ke.Fragment, {
        children: [(0, Ke.jsx)(NN.b, {
          loading: !1,
          showFace: !0
        }), null !== Pe && (0, Ke.jsxs)("span", {
          className: "H16Ccu",
          children: [(0, Ke.jsx)("span", {
            className: "H16CcuDot"
          }), Pe]
        })]
      })
    }

    function WM(ee) {
      Ce(), se.h.openPage(ee)
    }

    function kM() {
      Ce(), se.h.close()
    }

    function DM(ee) {
      let {
        fixed: Pe
      } = ee;
      const Ne = function() {
          const {
            t: ee
          } = (0, ZP.D)(), {
            pathname: Pe
          } = (0, te.s)(), Ne = (0, se.k)(), qe = (0, se.s)(), ye = fe(), le = (0, hP.i)(), Qe = (0, Ye.useContext)(KM), xe = AP(), {
            userContext: Re
          } = (0, PM.d)(), Le = HN(!0), me = SM(), {
            ccuBadge: he,
            adjustActions: ue
          } = me, He = (0, dM.m)(), Xe = null === He ? "-" : (0, XM.I)((0, dM.f)(He)), de = "/" === Pe, Ve = Ne || ye, Fe = ee => qe === ee && !ye, Se = vP({
            isHomeRoot: de,
            tablet: xe.tablet && !xe.bar,
            openFriends: () => {
              WM(Me.k.SOCIAL)
            },
            goHome: () => {
              var ee;
              de && !Ve && (null === Qe || void 0 === Qe || null === (ee = Qe.current) || void 0 === ee || ee.scrollTo({
                top: 0,
                behavior: "smooth"
              })), kM()
            },
            scrollToVideos: () => {}
          }).flatMap((Ne => {
            switch (Ne.id) {
              case "home":
                return [{
                  ...Ne,
                  label: "bloxd.io",
                  glyph: (0, Ke.jsx)(zM, {
                    ccu: he ? null : Xe
                  }),
                  badge: he ? {
                    text: Xe,
                    online: !0,
                    icon: "user"
                  } : void 0,
                  current: ZM(Pe, me) && !Ve
                }];
              case "friends":
                return [{
                  ...Ne,
                  label: "Friends",
                  badge: Le,
                  secondBadge: void 0,
                  current: Fe(Me.k.SOCIAL)
                }];
              case "shop":
                return [{
                  ...Ne,
                  label: ee("store:title"),
                  glyph: (0, Ke.jsxs)(Ke.Fragment, {
                    children: [(0, Ke.jsx)(bP.M, {}), (0, Ke.jsx)(TP.b, {
                      name: "store"
                    })]
                  }),
                  current: Fe(Me.k.COSMETIC_SHOP),
                  run: () => {
                    var ee;
                    Ce(), null === (ee = Ne.run) || void 0 === ee || ee.call(Ne)
                  }
                }];
              case "create":
                return [{
                  ...Ne,
                  icon: "star-christmas",
                  current: Pe.startsWith("/studio") && !Ve,
                  run: kM
                }];
              case "settings":
                return [{
                  ...Ne,
                  current: Fe(Me.k.SETTINGS),
                  run: () => {
                    WM(Me.k.SETTINGS)
                  }
                }];
              case "search":
                return [{
                  ...Ne,
                  run: () => {
                    var ee;
                    kM(), null === (ee = Ne.run) || void 0 === ee || ee.call(Ne)
                  }
                }];
              case "gifting":
                return [{
                  ...Ne,
                  current: Fe(Me.k.SEASON_PASS) && "gifting" === le,
                  run: () => {
                    var ee;
                    Ce(), null === (ee = Ne.run) || void 0 === ee || ee.call(Ne)
                  }
                }];
              case "alerts":
                return [Ne];
              default:
                return []
            }
          }));
          Se.push({
            id: "player",
            label: "Player",
            icon: "user",
            glyph: (0, Ke.jsx)(eM.e, {
              cosmetics: {
                ...Re.getPlayerCosmetics()
              }
            }),
            railRank: null,
            current: Fe(Me.k.CUSTOMISATION),
            run: () => {
              WM(Me.k.CUSTOMISATION)
            }
          }, {
            id: "party",
            label: "Party",
            icon: "party-horn",
            railRank: null,
            current: ye,
            run: Be
          }, {
            id: "achievements",
            label: "Achieve\xadments",
            icon: "trophy",
            railRank: null,
            current: Fe(Me.w),
            run: () => {
              WM(Me.w)
            }
          });
          const Ze = jM.flatMap((ee => Se.filter((Pe => Pe.id === ee))));
          return void 0 === ue ? Ze : ue(Ze)
        }(),
        {
          revealSelected: qe,
          navHidden: le
        } = SM(),
        Qe = void 0 !== le && le(),
        xe = AP(),
        [Re, Le] = nP(),
        me = EP(Re, wP());
      if ((0, Ye.useLayoutEffect)((() => {
          if (Qe) return;
          const ee = document.documentElement.classList;
          return ee.toggle("H16NavOnBottom", xe.bar), ee.toggle("H16NavOnLeft", !xe.bar && "left" === me), ee.toggle("H16NavOnRight", !xe.bar && "right" === me), () => {
            ee.remove("H16NavOnBottom", "H16NavOnLeft", "H16NavOnRight")
          }
        }), [xe.bar, me, Qe]), Qe) return null;
      const he = (0, Ke.jsxs)(Ke.Fragment, {
        children: [(0, Ke.jsx)("div", {
          className: "H1InsetProbe H1InsetProbeLeft",
          ref: Le.left
        }), (0, Ke.jsx)("div", {
          className: "H1InsetProbe H1InsetProbeRight",
          ref: Le.right
        }), (0, Ke.jsx)("div", {
          className: "H1InsetProbe H1InsetProbeBottom",
          ref: Le.bottom
        }), (0, Ke.jsx)(yM, {
          actions: Ne,
          open: null,
          revealSelected: qe
        })]
      });
      return Pe ? (0, De.createPortal)((0, Ke.jsx)("div", {
        className: ye()("H16NavFrame", "left" === me ? "H1RailLeft" : "H1RailRight", {
          H1ShellBar: xe.bar,
          H1ShellTablet: xe.tablet
        }),
        children: he
      }), document.body) : he
    }

    function JM(ee) {
      let {
        options: Pe
      } = ee;
      return (0, Ke.jsxs)(FM.Provider, {
        value: Pe,
        children: [Pe.navOnPages && (0, Ke.jsx)(DM, {
          fixed: !0
        }), (0, Ke.jsx)(Ie, {})]
      })
    }
    const vM = {
      Nav: function(ee) {
        const {
          menuCoversPage: Pe
        } = (0, le.m)(["menuCoversPage"]), Ne = SM(), {
          pathname: Me
        } = (0, te.s)();
        return Pe || !Ne.navOnPages && !ZM(Me, Ne) ? null : (0, Ke.jsx)(DM, {
          fixed: !1
        })
      },
      documentScrolls: !1,
      sheetLabel: "Player",
      tileFlips: !1,
      mapActions: () => []
    };

    function pM(ee) {
      let {
        options: Pe = VM,
        ...Ne
      } = ee;
      const {
        FooterLinks: Me
      } = Pe, qe = (0, Ye.useMemo)((() => ({
        ...vM,
        FooterLinks: Me
      })), [Me]);
      return (0, Ke.jsx)(FM.Provider, {
        value: Pe,
        children: (0, Ke.jsxs)(KM.Provider, {
          value: Ne.scrollRef,
          children: [(0, Ke.jsx)(UN, {
            ...Ne,
            look: qe
          }), Ne.menuCoversPage && Pe.navOnPages && (0, Ke.jsx)(DM, {
            fixed: !0
          }), (0, Ke.jsx)(Ie, {})]
        })
      })
    }
    document.documentElement.classList.add("HomeDesign-H12", "HomeDesign-H14");
    const AM = {
      ...HM,
      slots: {
        ...HM.slots,
        Home: pM
      },
      closeButtons: !0,
      pageNav: function() {
        return (0, Ke.jsx)(JM, {
          options: VM
        })
      }
    };
    document.documentElement.classList.add("HomeDesign-H16");
    const nM = {
      revealSelected: !0,
      navOnPages: !0,
      ccuBadge: !1
    };
    const UM = {
      ...AM,
      slots: {
        ...AM.slots,
        Home: function(ee) {
          return (0, Ke.jsx)(pM, {
            ...ee,
            options: nM
          })
        }
      },
      pageNav: function() {
        return (0, Ke.jsx)(JM, {
          options: nM
        })
      }
    };
    document.documentElement.classList.add("HomeDesign-H17");
    const wM = {
      revealSelected: !0,
      navOnPages: !1,
      ccuBadge: !1
    };
    const EM = {
      ...UM,
      slots: {
        ...UM.slots,
        Home: function(ee) {
          return (0, Ke.jsx)(pM, {
            ...ee,
            options: wM
          })
        }
      },
      pageNav: function() {
        return (0, Ke.jsx)(JM, {
          options: wM
        })
      }
    };
    document.documentElement.classList.add("HomeDesign-H18", "HomeDesign-H17");
    const TM = {
      revealSelected: !0,
      navOnPages: !1,
      ccuBadge: !0
    };
    const oM = {
        ...EM,
        slots: {
          ...EM.slots,
          Home: function(ee) {
            return (0, Ke.jsx)(pM, {
              ...ee,
              options: TM
            })
          }
        },
        pageNav: function() {
          return (0, Ke.jsx)(JM, {
            options: TM
          })
        },
        closeToHome: function() {
          Ce(), se.h.close(), "/" !== window.location.pathname && (0, YP.navigatePreserveSearch)("/")
        }
      },
      gM = ["home", "friends", "shop", "player", "achievements", "party", "search", "gifting", "create", "settings", "alerts"],
      GM = ["home", "friends", "shop", "player", "gifting", "achievements", "party", "search", "create", "settings", "alerts"];

    function rM(ee) {
      const {
        tablet: Pe
      } = AP(), Ne = eP();
      return (Pe ? GM : gM).flatMap((Pe => ee.filter((ee => ee.id === Pe)).map((ee => "alerts" === ee.id ? {
        ...ee,
        current: Ne,
        run: () => {
          Ce(), se.h.close(), ae(!0)
        }
      } : {
        ...ee,
        current: !0 === ee.current && !Ne,
        run: () => {
          var Pe;
          be(), null === (Pe = ee.run) || void 0 === Pe || Pe.call(ee)
        }
      }))))
    }

    function BM() {
      const {
        menuCoversPage: ee
      } = (0, le.m)(["menuCoversPage"]);
      return (0, Ye.useLayoutEffect)((() => {
        const Pe = document.documentElement.classList;
        return Pe.toggle("H20MenuOnHome", ee), () => {
          Pe.remove("H20MenuOnHome")
        }
      }), [ee]), null
    }
    var CM = Ne(4405);
    document.documentElement.classList.add("HomeDesign-H19", "HomeDesign-H18", "HomeDesign-H17");
    const fM = {
      revealSelected: !0,
      navOnPages: !1,
      ccuBadge: !0,
      adjustActions: rM,
      FooterLinks: function() {
        const {
          t: ee
        } = (0, ZP.D)(), Pe = (0, SP.h)();
        return (0, Ke.jsxs)(Ke.Fragment, {
          children: [CM.i && (0, Ke.jsx)("button", {
            type: "button",
            className: "H20FooterLink",
            onClick: () => {
              (0, CM.f)(ee, Pe, "home_mobile_popup")
            },
            children: "Get the app"
          }), (0, Ke.jsx)("button", {
            type: "button",
            className: "H20FooterLink",
            onClick: () => {
              (0, CM.h)(ee)
            },
            children: "Follow us"
          })]
        })
      },
      homePaths: ["/custom-games"]
    };

    function IM(ee) {
      let {
        options: Pe,
        ...Ne
      } = ee;
      return (0, Ke.jsxs)(Ke.Fragment, {
        children: [(0, Ke.jsx)(pM, {
          ...Ne,
          options: Pe
        }), (0, Ke.jsx)(PP, {}), (0, Ke.jsx)(BM, {})]
      })
    }

    function iM(ee) {
      let {
        options: Pe
      } = ee;
      return (0, Ke.jsxs)(Ke.Fragment, {
        children: [(0, Ke.jsx)(JM, {
          options: Pe
        }), (0, Ke.jsx)(PP, {}), (0, Ke.jsx)(BM, {})]
      })
    }
    const OM = {
      ...oM,
      slots: {
        ...oM.slots,
        Home: function(ee) {
          return (0, Ke.jsx)(IM, {
            ...ee,
            options: fM
          })
        },
        LeftGamePrompt: void 0
      },
      pageNav: function() {
        return (0, Ke.jsx)(iM, {
          options: fM
        })
      },
      closeToHome: () => {
        var ee;
        be(), null === (ee = oM.closeToHome) || void 0 === ee || ee.call(oM)
      },
      menusHoldHomeExtras: !0
    };

    function cM(ee) {
      const {
        t: Pe
      } = (0, ZP.D)(), Ne = {
        id: "socials",
        label: "Follow us",
        icon: "arrow-up-right-from-square",
        railRank: null,
        run: () => {
          Ce(), be(), se.h.close(), (0, CM.h)(Pe)
        }
      };
      return [...rM(ee), Ne]
    }
    document.documentElement.classList.add("HomeDesign-H20", "HomeDesign-H19", "HomeDesign-H18", "HomeDesign-H17");
    const aM = {
      revealSelected: !0,
      navOnPages: !1,
      ccuBadge: !0,
      adjustActions: cM,
      FooterLinks: function() {
        const {
          t: ee
        } = (0, ZP.D)(), Pe = (0, SP.h)();
        return CM.i ? (0, Ke.jsx)("button", {
          type: "button",
          className: "H20FooterLink",
          onClick: () => {
            (0, CM.f)(ee, Pe, "home_mobile_popup")
          },
          children: "Get the app"
        }) : null
      },
      homePaths: ["/custom-games"]
    };
    const bM = {
      ...OM,
      slots: {
        ...OM.slots,
        Home: function(ee) {
          return (0, Ke.jsx)(IM, {
            ...ee,
            options: aM
          })
        }
      },
      pageNav: function() {
        return (0, Ke.jsx)(iM, {
          options: aM
        })
      }
    };
    document.documentElement.classList.add("HomeDesign-H21", "HomeDesign-H20", "HomeDesign-H19", "HomeDesign-H18", "HomeDesign-H17");
    const eq = {
        ...bM
      },
      Pq = "h23BackDepth";

    function Nq(ee) {
      const Pe = "object" === typeof ee && null !== ee ? Reflect.get(ee, Pq) : void 0;
      return "number" === typeof Pe ? Pe : 0
    }
    const Mq = new class {
      constructor() {
        this.layers = [], this.dropQueued = !1, this.skipStale = !1, this.handOver = !1, this.backToHome = !1, this.closedThisTask = 0, this.held = !1, this.entryless = 0, this.onPopState = () => {
          if (this.held) return;
          const ee = Nq(window.history.state),
            Pe = this.layers.length > ee;
          let Ne = !1;
          for (; this.layers.length > ee;) {
            var Me;
            !1 === (null === (Me = this.layers.pop()) || void 0 === Me ? void 0 : Me.close()) && (Ne = !0)
          }
          Ne || (this.backToHome && Pe && ee > 0 && ee === this.layers.length ? setTimeout((() => {
            const ee = window.history.state,
              Pe = "object" === typeof ee && null !== ee ? Reflect.get(ee, "idx") : void 0;
            window.history.go(-(Nq(ee) + ("number" === typeof Pe ? Pe : 0)))
          }), 0) : this.skipStale && ee > this.layers.length && window.history.go(this.layers.length - ee))
        }, window.addEventListener("popstate", this.onPopState)
      }
      open(ee) {
        const Pe = {
          close: ee
        };
        if (this.held) return this.layers.push(Pe), this.entryless++, Pe;
        const Ne = this.handOver && this.closedThisTask > 0 && Nq(window.history.state) === this.layers.length + this.closedThisTask;
        this.layers.push(Pe);
        const Me = {
          ...window.history.state,
          [Pq]: this.layers.length
        };
        return Ne ? (this.closedThisTask--, window.history.replaceState(Me, "")) : window.history.pushState(Me, ""), Pe
      }
      skipStaleEntries() {
        this.skipStale = !0
      }
      handOverClosedEntries() {
        this.handOver = !0
      }
      backClosesToHome(ee) {
        this.backToHome = ee
      }
      closed(ee) {
        const Pe = this.layers.indexOf(ee);
        if (-1 === Pe) return;
        const Ne = Pe >= this.layers.length - this.entryless;
        this.layers.splice(Pe, 1), Ne ? this.entryless-- : (this.closedThisTask++, this.dropQueued || (this.dropQueued = !0, queueMicrotask((() => {
          this.dropQueued = !1, this.closedThisTask = 0;
          const ee = Nq(window.history.state) - (this.layers.length - this.entryless);
          ee > 0 && window.history.go(-ee)
        }))))
      }
      hold() {
        this.held = !0
      }
      release() {
        if (!this.held) return;
        this.held = !1, this.entryless = 0;
        const ee = Nq(window.history.state);
        if (ee > this.layers.length) window.history.go(this.layers.length - ee);
        else
          for (let Pe = ee + 1; Pe <= this.layers.length; Pe++) window.history.pushState({
            ...window.history.state,
            [Pq]: Pe
          }, "")
      }
      isHeld() {
        return this.held
      }
    };

    function qq() {
      Mq.release()
    }

    function yq(ee) {
      Mq.backClosesToHome(ee)
    }

    function Yq(ee, Pe) {
      const Ne = (0, Ye.useRef)(Pe);
      Ne.current = Pe;
      const [Me, qe] = (0, Ye.useState)(0);
      (0, Ye.useEffect)((() => {
        if (!ee) return;
        const Pe = Mq.open((() => {
          const ee = !1 !== Ne.current();
          return qe((ee => ee + 1)), ee
        }));
        return () => {
          Mq.closed(Pe)
        }
      }), [ee, Me])
    }

    function tq() {
      se.h.back()
    }

    function lq() {
      le.d.set({
        searchOpen: !1
      })
    }

    function sq() {
      const {
        menuStack: ee,
        searchOpen: Pe,
        gameState: Ne
      } = (0, le.m)(["menuStack", "searchOpen", "gameState"]), Me = "inGame" !== Ne;
      return Yq(Me && ee.length > 0, tq), Yq(fe(), Ce), Yq(eP(), be), Yq(Me && Pe, lq), Yq(function() {
        const [ee, Pe] = (0, Ye.useState)(uP.NotificationProvider.hasPopup());
        return (0, Ye.useEffect)((() => {
          const ee = () => {
            Pe(uP.NotificationProvider.hasPopup())
          };
          return ee(), uP.NotificationProvider.subscribePopupChanges(ee)
        }), []), ee
      }(), DN.j), null
    }
    document.documentElement.classList.add("HomeDesign-H22", "HomeDesign-H21", "HomeDesign-H20", "HomeDesign-H19", "HomeDesign-H18", "HomeDesign-H17");
    const Qq = {
      ...eq,
      slots: {
        ...eq.slots,
        Home: function(ee) {
          return (0, Ke.jsxs)(Ke.Fragment, {
            children: [(0, Ke.jsx)(IM, {
              ...ee,
              options: aM
            }), (0, Ke.jsx)(sq, {})]
          })
        }
      },
      pageNav: function() {
        return (0, Ke.jsxs)(Ke.Fragment, {
          children: [(0, Ke.jsx)(iM, {
            options: aM
          }), (0, Ke.jsx)(sq, {})]
        })
      }
    };
    document.documentElement.classList.add("HomeDesign-H23", "HomeDesign-H22", "HomeDesign-H21", "HomeDesign-H20", "HomeDesign-H19", "HomeDesign-H18", "HomeDesign-H17"), Mq.skipStaleEntries();
    const xq = {
      ...Qq,
      noSidebar: !0,
      changePicks: bN,
      searchCloseButton: !0,
      closeToHome: () => {
        var ee;
        le.d.set({
          searchOpen: !1
        }), null === (ee = Qq.closeToHome) || void 0 === ee || ee.call(Qq)
      }
    };
    document.documentElement.classList.add("HomeDesign-H24", "HomeDesign-H23", "HomeDesign-H22", "HomeDesign-H21", "HomeDesign-H20", "HomeDesign-H19", "HomeDesign-H18", "HomeDesign-H17"), Mq.handOverClosedEntries(), (0, qP.d)((() => {
      (0, NP.c)() && Promise.all([Ne.e(105), Ne.e(158), Ne.e(161), Ne.e(296), Ne.e(152), Ne.e(227), Ne.e(113), Ne.e(294), Ne.e(111), Ne.e(205), Ne.e(307), Ne.e(186), Ne.e(292), Ne.e(266)]).then((() => Ne(38644))).then((ee => ee.preloadAchievementsBody())).then((() => (0, yP.g)(MP.ob))).catch((ee => {
        console.error("H25: failed to preload the achievements page", ee)
      }))
    }));
    const Rq = {
      ...xq,
      badgePickScrollsOnlyUnderSheet: !0
    };
    document.documentElement.classList.add("HomeDesign-H25", "HomeDesign-H24", "HomeDesign-H23", "HomeDesign-H22", "HomeDesign-H21", "HomeDesign-H20", "HomeDesign-H19", "HomeDesign-H18", "HomeDesign-H17"), yq(!0);
    const Lq = {
      ...Rq,
      pickerCloseButton: !0
    };
    document.documentElement.classList.add("HomeDesign-H26");
    const mq = {
      ...Lq
    };
    document.documentElement.classList.add("HomeDesign-H27");
    const hq = "/" === window.location.pathname;

    function uq(ee) {
      const Pe = window.history.state,
        Ne = "object" === typeof Pe && null !== Pe ? Reflect.get(Pe, ee) : void 0;
      return "number" === typeof Ne ? Ne : 0
    }

    function Hq() {
      return uq("idx")
    }

    function Xq() {
      return uq("h23BackDepth")
    }
    const dq = {
      ...mq,
      closeToHome: function() {
        const ee = "/" === window.location.pathname,
          Pe = Xq();
        le.d.set({
          searchOpen: !1
        }), be(), Ce(), se.h.close(), ee || setTimeout((() => {
          if (hq) return void("/" !== window.location.pathname && Hq() > 0 && window.history.go(-Hq()));
          const ee = "/" === window.location.pathname ? Pe : Xq();
          if (ee > 0) {
            const Pe = window.history.state;
            window.addEventListener("popstate", (() => {
              ! function(ee) {
                window.history.replaceState(ee, "", `/${window.location.search}`)
              }(Pe)
            }), {
              once: !0,
              capture: !0
            }), window.history.go(-ee)
          } else "/" !== window.location.pathname && le.d.get("router").navigate({
            pathname: "/",
            search: window.location.search
          }, {
            replace: !0
          })
        }), 50)
      }
    };
    document.documentElement.classList.add("HomeDesign-H28");
    const Vq = {
      ...dq
    };
    var Fq = Ne(2072),
      Sq = Ne(38462);
    const Zq = ["home", "settings"],
      jq = ["search", "socials"];

    function Kq(ee) {
      Mq.hold(), (0, Sq.h)(), queueMicrotask(ee), (0, Sq.d)(qq)
    }

    function zq() {
      const {
        searchOpen: ee
      } = (0, le.m)(["searchOpen"]);
      (0, Ye.useLayoutEffect)((() => {
        const Pe = document.documentElement.classList;
        return Pe.toggle("H31SearchOpen", ee), () => {
          Pe.remove("H31SearchOpen")
        }
      }), [ee])
    }

    function Wq(ee) {
      let {
        options: Pe
      } = ee;
      const {
        t: Ne
      } = (0, ZP.D)(), {
        pathname: Me
      } = (0, te.s)(), {
        menuCoversPage: qe,
        searchOpen: ye
      } = (0, le.m)(["menuCoversPage", "searchOpen"]), se = !qe && !ye && ZM(Me, Pe);
      return zq(), (0, Ye.useLayoutEffect)((() => (document.documentElement.classList.toggle("H31SearchBoxShown", se), () => {
        document.documentElement.classList.remove("H31SearchBoxShown")
      })), [se]), se ? (0, Ke.jsxs)("button", {
        type: "button",
        className: "H31SearchBox",
        onClick: () => {
          le.d.set({
            searchOpen: !0
          })
        },
        children: [(0, Ke.jsx)(TP.b, {
          name: "magnifying-glass"
        }), (0, Ke.jsx)("span", {
          className: "H31SearchBoxLabel",
          children: Ne("general:search")
        })]
      }) : null
    }
    document.documentElement.classList.add("HomeDesign-H29", "HomeDesign-H28");
    const kq = {
      ...aM,
      navOnPages: !0,
      adjustActions: function(ee) {
        const Pe = cM(ee).map((ee => {
            const {
              run: Pe
            } = ee;
            return "shop" === ee.id || void 0 === Pe || void 0 !== ee.to ? ee : {
              ...ee,
              run: () => {
                (0, Qe.j)(se.h.stack(), Me.k.COSMETIC_SHOP) && (0, Fq.g)(window.location.pathname) ? Kq(Pe): Pe()
              }
            }
          })),
          Ne = ee => ee.flatMap((ee => Pe.filter((Pe => Pe.id === ee)))),
          qe = Ne(Zq),
          ye = Ne(jq);
        return [...qe, ...Pe.filter((ee => !qe.includes(ee) && !ye.includes(ee))), ...ye]
      },
      navHidden: function() {
        const ee = (0, se.s)(),
          Pe = (0, he.l)(ue.e);
        return ee === Me.k.CUSTOMISATION || ee === Me.k.SETTINGS && !Pe
      }
    };
    const Dq = {
      ...Vq,
      slots: {
        ...Vq.slots,
        Home: function(ee) {
          return (0, Ke.jsxs)(Ke.Fragment, {
            children: [(0, Ke.jsx)(IM, {
              ...ee,
              options: kq
            }), (0, Ke.jsx)(sq, {}), (0, Ke.jsx)(Wq, {
              options: kq
            })]
          })
        }
      },
      ads: {
        anchor: "on"
      },
      pageNav: function() {
        return (0, Ke.jsxs)(Ke.Fragment, {
          children: [(0, Ke.jsx)(iM, {
            options: kq
          }), (0, Ke.jsx)(sq, {})]
        })
      },
      navigationKeepsSearch: function() {
        return Mq.isHeld()
      }
    };
    document.documentElement.classList.add("HomeDesign-H31", "HomeDesign-H29", "HomeDesign-H28");
    const Jq = {
        ...Dq,
        slots: {
          ...Dq.slots,
          Home: function(ee) {
            return zq(), (0, Ke.jsxs)(Ke.Fragment, {
              children: [(0, Ke.jsx)(IM, {
                ...ee,
                options: kq
              }), (0, Ke.jsx)(sq, {})]
            })
          }
        }
      },
      vq = {
        ...kq,
        navHidden: void 0
      };
    var pq = Ne(4615);

    function Aq() {
      const ee = function() {
        const ee = (0, se.s)() === Me.k.COSMETIC_SHOP,
          [Pe, Ne] = (0, Ye.useState)(null);
        return (0, Ye.useEffect)((() => {
          var Pe;
          if (!ee) return void Ne(null);
          const Me = () => {
            Ne(document.querySelector(".EverythingMenuContainer .CosmeticShopGiftToggle"))
          };
          Me();
          const qe = new MutationObserver(Me);
          return qe.observe(null !== (Pe = document.querySelector(".EverythingMenuContainer")) && void 0 !== Pe ? Pe : document.body, {
            childList: !0,
            subtree: !0
          }), () => {
            qe.disconnect()
          }
        }), [ee]), Pe
      }();
      return (0, Ye.useLayoutEffect)((() => {
        if (null === ee) return;
        const Pe = document.documentElement.classList;
        return Pe.add("H35GiftRowBalanceShown"), () => {
          Pe.remove("H35GiftRowBalanceShown")
        }
      }), [ee]), null === ee ? null : (0, De.createPortal)((0, Ke.jsx)(pq.c, {
        source: "menuWallet",
        className: "MenuBarWallet H35GiftRowWallet"
      }), ee)
    }
    document.documentElement.classList.add("HomeDesign-H33", "HomeDesign-H31", "HomeDesign-H29", "HomeDesign-H28");
    const nq = {
      ...Jq,
      slots: {
        ...Jq.slots,
        Home: function(ee) {
          return zq(), (0, Ke.jsxs)(Ke.Fragment, {
            children: [(0, Ke.jsx)(IM, {
              ...ee,
              options: vq
            }), (0, Ke.jsx)(sq, {}), (0, Ke.jsx)(Aq, {})]
          })
        }
      },
      pageNav: function() {
        return zq(), (0, Ke.jsxs)(Ke.Fragment, {
          children: [(0, Ke.jsx)(iM, {
            options: vq
          }), (0, Ke.jsx)(sq, {}), (0, Ke.jsx)(ke, {})]
        })
      },
      ads: {
        anchor: "on",
        everyPage: !0
      },
      blockPassTargetClearOfFinal: !0,
      tabbedMenusInBar: !0
    };

    function Uq(ee) {
      let {
        options: Pe
      } = ee;
      const Ne = (0, aP.usePurchasesAllowed)(),
        {
          pathname: Me
        } = (0, te.s)(),
        {
          menuCoversPage: qe,
          searchOpen: ye
        } = (0, le.m)(["menuCoversPage", "searchOpen"]),
        se = function(ee) {
          const [Pe, Ne] = (0, Ye.useState)(null);
          return (0, Ye.useLayoutEffect)((() => {
            if (!ee) return void Ne(null);
            let Pe = 0,
              Me = 0;
            const qe = () => {
              const ee = document.querySelector(".HomePage .CenteredDivMiddle > .SeasonPassStripBar");
              null !== ee || ++Pe >= 60 ? Ne(ee) : Me = requestAnimationFrame(qe)
            };
            return qe(), () => {
              cancelAnimationFrame(Me)
            }
          }), [ee]), Pe
        }(Ne && !qe && !ye && ZM(Me, Pe));
      return null === se ? null : (0, De.createPortal)((0, Ke.jsx)(pq.c, {
        source: "menuWallet",
        className: "H37StripBalance",
        boxed: !0
      }), se)
    }
    const wq = {
      full: 2 / 3,
      square: 1
    };
    var Eq = Ne(38466),
      Tq = Ne(3152),
      oq = Ne(38471),
      gq = Ne(7223);

    function Gq() {
      Promise.resolve().then((() => Ne(7308))).then((ee => ee.matchmakingLibrariesPromise)).then((ee => ee.loadCharacterCustomisationUI())).catch((ee => {
        console.warn("The Player page's chunk didn't load ahead: its open loads it", ee)
      }))
    }
    yq(!1), document.documentElement.classList.add("HomeDesign-H35", "HomeDesign-H33", "HomeDesign-H31", "HomeDesign-H29", "HomeDesign-H28"),
      function(ee) {
        const Pe = document.documentElement.style;
        for (const [Ne, Me] of Object.entries(ee))
          for (const [ee, qe] of Object.entries(Me)) Pe.setProperty(`--home-tile-target-${Ne}-${ee}`, `${qe.tileWidth}px`), Pe.setProperty(`--home-tile-height-per-width-${Ne}-${ee}`, String(wq[qe.shape]));
        (0, rN.c)()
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
    const rq = {
        ...nq,
        slots: {
          ...nq.slots,
          Home: function(ee) {
            return zq(),
              function() {
                const [ee] = (0, Ye.useState)(Eq.d), [Pe] = (0, Ye.useState)((() => !(0, Tq.i)())), Ne = (0, gq.d)(), Me = (0, se.k)(), {
                  gameState: qe
                } = (0, le.m)(["gameState"]), ye = ee && Ne;
                (0, Ye.useEffect)((() => {
                  if (ye) return (0, qP.d)(Gq)
                }), [ye]), (0, oq.c)(ye && Pe && !Me && "landingPage" === qe)
              }(), (0, Ke.jsxs)(Ke.Fragment, {
                children: [(0, Ke.jsx)(IM, {
                  ...ee,
                  options: vq
                }), (0, Ke.jsx)(sq, {}), (0, Ke.jsx)(Uq, {
                  options: vq
                }), (0, Ke.jsx)(Aq, {})]
              })
          }
        },
        balanceBesidePageX: !0,
        fitStripSeasonName: !0,
        closeToHome: void 0,
        partyPageUnderPopups: !0,
        backOnGameAndCreatePages: !0,
        pageTitles: {
          [Me.k.SOCIAL]: "socialBar:friends",
          [Me.k.CUSTOMISATION]: "general:player",
          party: "socialBar:party",
          [Me.k.SETTINGS]: "general:settings"
        }
      },
      Bq = "H37"
  },
  38466: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => Ye,
      d: () => ye
    });
    const Me = 2;

    function qe(ee) {
      var Pe;
      return !0 !== (null === ee || void 0 === ee ? void 0 : ee.saveData) && !/2g$/.test(null !== (Pe = null === ee || void 0 === ee ? void 0 : ee.effectiveType) && void 0 !== Pe ? Pe : "")
    }

    function ye() {
      return qe(navigator.connection)
    }

    function Ye(ee) {
      return function(ee, Pe, Ne) {
        return void 0 !== ee && qe(ee) && "cellular" !== ee.type && (Ne || void 0 !== Pe && Pe > 0 && Pe <= Me)
      }(navigator.connection, navigator.hardwareConcurrency, ee)
    }
  },
  13210: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => qe,
      h: () => Me
    });
    const Me = "skyblockSkills",
      qe = "skills_test_gym"
  },
  38408: () => {}
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);