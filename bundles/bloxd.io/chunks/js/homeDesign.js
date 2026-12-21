export const id = 48;
export const ids = [48, 272, 276];
export const modules = {
  38625: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => bk,
      d: () => Ek
    });
    var rk = jk(76),
      Yk = jk(1383),
      Qk = jk.n(Yk),
      wk = jk(38636),
      Tk = jk(4484),
      ck = jk(38628),
      yk = jk(1867),
      Uk = jk(3242),
      Ak = jk(1413);
    const Ck = new Map;

    function Ek(kk) {
      return (0, ck.h)(kk).then((Rk => {
        if (null !== Rk) {
          Ck.set(kk, Rk);
          for (const kk of Object.values(Rk))(0, Uk.j)(kk)
        }
      }))
    }
    const Gk = 128;
    let Lk = 0;

    function Dk(kk) {
      let {
        src: Rk,
        silhouette: jk
      } = kk;
      const [Yk] = (0, rk.useState)((() => Lk++)), [Qk, wk] = (0, rk.useState)(!1);
      if (Qk) return null;
      const Tk = `AchievementArtOutline${Yk}${jk?"Silhouette":""}`;
      return (0, Ak.jsxs)("svg", {
        className: "AchievementIconArt",
        viewBox: "-8 -8 144 144",
        children: [(0, Ak.jsxs)("filter", {
          id: Tk,
          colorInterpolationFilters: "sRGB",
          children: [(0, Ak.jsx)("feComponentTransfer", {
            in: jk ? "SourceAlpha" : "SourceGraphic",
            result: "art",
            children: (0, Ak.jsx)("feFuncA", {
              type: "table",
              tableValues: "0 1 1 1"
            })
          }), (0, Ak.jsx)("feMorphology", {
            in: "SourceAlpha",
            operator: "dilate",
            radius: 8,
            result: "outline"
          }), jk ? (0, Ak.jsxs)(Ak.Fragment, {
            children: [(0, Ak.jsx)("feComposite", {
              in: "outline",
              in2: "art",
              operator: "out",
              result: "ring"
            }), (0, Ak.jsx)("feComponentTransfer", {
              in: "art",
              children: (0, Ak.jsx)("feFuncA", {
                type: "linear",
                slope: .55
              })
            }), (0, Ak.jsx)("feComposite", {
              in2: "ring",
              operator: "over"
            })]
          }) : (0, Ak.jsx)("feComposite", {
            in: "art",
            in2: "outline",
            operator: "over"
          })]
        }, Tk), (0, Ak.jsx)("image", {
          href: Rk,
          width: Gk,
          height: Gk,
          filter: `url(#${Tk})`,
          onError: () => {
            wk(!0)
          }
        })]
      })
    }
    const bk = (0, rk.memo)((function(kk) {
      let {
        scope: Rk,
        id: jk,
        locked: Yk,
        hidden: Uk = !1,
        lockBadge: Ek = !0,
        className: Gk
      } = kk;
      const Lk = function(kk) {
          var Rk;
          const [jk, Yk] = (0, rk.useState)(null);
          return (0, rk.useEffect)((() => {
            if (null === kk || Ck.has(kk) || !(0, ck.e)(kk)) return;
            let Rk = !0;
            return (0, ck.h)(kk).then((jk => {
              null !== jk && (Ck.set(kk, jk), Rk && Yk({
                scope: kk,
                art: jk
              }))
            })), () => {
              Rk = !1
            }
          }), [kk]), null === kk ? null : (null === jk || void 0 === jk ? void 0 : jk.scope) === kk ? jk.art : null !== (Rk = Ck.get(kk)) && void 0 !== Rk ? Rk : null
        }(Uk ? null : Rk),
        bk = Lk && Object.hasOwn(Lk, jk) ? Lk[jk] : null,
        Bk = Uk ? null : function(kk, Rk) {
          var jk, rk;
          return null !== (jk = null === (rk = wk.f.getDefinition((0, Tk.g)(kk, Rk))) || void 0 === rk ? void 0 : rk.category) && void 0 !== jk ? jk : null
        }(Rk, jk);
      return (0, Ak.jsxs)("span", {
        className: Qk()("AchievementIcon", Bk && `AchievementTile-${Bk}`, Gk, {
          AchievementIconLocked: Yk
        }),
        "aria-hidden": "true",
        children: [(0, Ak.jsxs)("span", {
          className: "AchievementIconFace",
          children: [Uk && (0, Ak.jsx)("span", {
            className: "AchievementIconSecretMark",
            children: "?"
          }), null !== bk && (0, Ak.jsx)(Dk, {
            src: bk,
            silhouette: Yk
          }, bk)]
        }), Yk && Ek && (0, Ak.jsx)("span", {
          className: "AchievementIconLockBadge",
          children: (0, Ak.jsx)(yk.e, {
            name: "lock"
          })
        })]
      })
    }))
  },
  38628: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => Qk,
      h: () => wk
    });
    var rk = jk(4490);
    const Yk = new Map([
      [rk.V, () => jk.e(358).then((() => jk(44395))).then((kk => kk.default))]
    ]);

    function Qk(kk) {
      return Yk.has(kk)
    }
    async function wk(kk) {
      const Rk = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Yk).get(kk);
      return Rk ? Rk().catch((Rk => (console.error(`Failed to load achievement art for ${kk}`, Rk), null))) : null
    }
  },
  38653: (kk, Rk, jk) => {
    jk.d(Rk, {
      showInterestPopup: () => yk
    });
    jk(7108);
    var rk = jk(76),
      Yk = jk(1828),
      Qk = jk(4553),
      wk = jk(7114),
      Tk = jk(6733),
      ck = jk(1413);

    function yk() {
      var kk;
      const Rk = {
        saved: !1
      };
      return Yk.NotificationProvider.showCustomPopup({
        body: kk => (0, ck.jsx)(Uk, {
          onSave: jk => {
            Rk.saved = !0, (0, Tk.m)(jk), kk()
          },
          onSkip: kk
        }),
        middleScreenPopupClassName: "InterestPopup",
        disableExitButton: !0 !== (null === (kk = (0, Qk.n)()) || void 0 === kk ? void 0 : kk.pickerCloseButton),
        ignoreBackgroundPress: !0,
        onClose: () => {
          Rk.saved || (0, Tk.p)("popup")
        }
      })
    }

    function Uk(kk) {
      let {
        onSave: Rk,
        onSkip: jk
      } = kk;
      return (0, rk.useEffect)((() => {
        (0, Tk.j)()
      }), []), (0, ck.jsx)(wk.d, {
        onSave: Rk,
        onSkip: jk,
        padDefaultFocus: !0
      })
    }
  },
  38617: (kk, Rk, jk) => {
    jk.d(Rk, {
      b: () => yk
    });
    var rk = jk(1528),
      Yk = jk(1867),
      Qk = jk(5358),
      wk = jk(5580),
      Tk = jk(5503),
      ck = jk(1413);

    function yk(kk) {
      let {
        children: Rk
      } = kk;
      const {
        t: jk
      } = (0, rk.D)();
      return (0, ck.jsxs)(wk.c, {
        className: "SocialMenuBox SocialMenuParty",
        children: [(0, ck.jsx)(Tk.f, {
          label: (0, ck.jsxs)(ck.Fragment, {
            children: [(0, ck.jsx)(Yk.e, {
              name: "user-group"
            }), " ", jk("socialBar:party")]
          })
        }), (0, ck.jsx)(Qk.c, {}), Rk]
      })
    }
  },
  38659: (kk, Rk, jk) => {
    jk.d(Rk, {
      b: () => ck,
      d: () => yk,
      e: () => Uk
    });
    var rk = jk(2075),
      Yk = jk(460),
      Qk = jk(1386);
    const wk = 60;
    let Tk = !1;

    function ck(kk) {
      if (!(0, rk.m)(window.location.pathname)) return void kk();
      let Rk = 0;
      const jk = () => {
        Rk++, (0, rk.m)(window.location.pathname) && Rk < wk ? requestAnimationFrame(jk) : ((0, rk.m)(window.location.pathname) && console.warn("Store: its URL stayed after it closed"), requestAnimationFrame(kk))
      };
      requestAnimationFrame(jk)
    }

    function yk() {
      Tk = !0, Qk.g.closePage(Yk.r.COSMETIC_SHOP)
    }

    function Uk() {
      const kk = Tk;
      return Tk = !1, kk
    }
  },
  38674: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => Ak
    });
    var rk = jk(76),
      Yk = jk(7294),
      Qk = jk(961),
      wk = jk(4742),
      Tk = jk(1888);
    const ck = 2e3,
      yk = 5e3,
      Uk = ["pointerdown", "pointermove", "keydown", "wheel", "touchstart", "scroll", "blur", "focus"];

    function Ak(kk) {
      const Rk = (0, Tk.z)(),
        Ak = kk && !Rk;
      (0, rk.useEffect)((() => {
        if (!Ak) return;
        let kk = null,
          Rk = null,
          rk = null;
        const Tk = () => !document.hasFocus() || document.activeElement instanceof HTMLIFrameElement || (0, wk.getBillingClient)().purchaseUnderWay,
          Ck = () => {
            var jk;
            null === (jk = rk) || void 0 === jk || jk(), rk = null, null !== kk && (clearTimeout(kk), kk = null), null !== Rk && (clearTimeout(Rk), Rk = null)
          },
          Ek = () => {
            (0, Yk.n)(!1), (0, Yk.m)(!1), Ck(), kk = setTimeout((() => {
              kk = null, rk = (0, Qk.d)((() => {
                rk = null, Tk() ? Ek() : ((0, Yk.n)(!0), Rk = setTimeout((() => {
                  Rk = null, rk = (0, Qk.d)((() => {
                    rk = null, Tk() ? Ek() : (0, Yk.m)(!0)
                  }))
                }), yk - ck), Promise.resolve().then((() => jk(7281))).then((kk => {
                  kk.startBackgroundGameSetup()
                }), (kk => {
                  console.warn("Background game setup: its chunk failed to load", kk)
                })))
              }))
            }), ck)
          };
        for (const jk of Uk) window.addEventListener(jk, Ek, {
          capture: !0,
          passive: !0
        });
        return Ek(), () => {
          for (const kk of Uk) window.removeEventListener(kk, Ek, {
            capture: !0
          });
          Ck(), (0, Yk.n)(!1), (0, Yk.m)(!1)
        }
      }), [Ak])
    }
  },
  13105: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => Lk,
      h: () => bk,
      l: () => Dk,
      o: () => Ik,
      s: () => Bk,
      t: () => dk
    });
    var rk = jk(782),
      Yk = jk(446),
      Qk = jk(152),
      wk = jk(13113),
      Tk = jk(472);
    const ck = {
      skyblock: [wk.c]
    };
    var yk = jk(776),
      Uk = jk(147),
      Ak = jk(5114),
      Ck = jk(39),
      Ek = jk(2375),
      Gk = jk(3109);
    const Lk = {
      listedVariations: null,
      backgroundImage: Ak.r,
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

    function Dk(kk, Rk, jk) {
      var rk, Yk;
      const Qk = Uk.c[kk];
      return (0, yk.B)(Qk) ? null : {
        listedVariations: Ik(kk),
        backgroundImage: (0, Ak.j)(kk, (0, Ak.c)(Qk)),
        badges: (0, Ek.filterBadges)(Qk.badges),
        category: Qk.type,
        title: jk(Qk.title),
        variationTitle: Qk.variationTitle ? jk(Qk.variationTitle) : null,
        description: jk(Qk.description),
        ownerSocialPreviewWithoutLocation: null,
        ccu: null !== Rk ? null !== (rk = Rk[kk]) && void 0 !== rk ? rk : 0 : null,
        favourites: null,
        isFavourite: null,
        useRejoinLastLobbyButton: Qk.useRejoinLastLobbyButton,
        showWorldsInsteadOfCustomLobbies: Qk.showWorldsInsteadOfCustomLobbies,
        canCreateCustomLobbies: null === (Yk = Qk.canCreateCustomLobbies) || void 0 === Yk || Yk,
        countdownInformation: (0, Gk.j)(kk)
      }
    }

    function bk(kk, Rk) {
      const jk = Uk.f[kk.schematicId];
      return {
        listedVariations: [],
        backgroundImage: (0, Ak.g)(kk, "large"),
        badges: [],
        category: kk.gameCategory,
        title: void 0 !== (null === jk || void 0 === jk ? void 0 : jk.title) ? Rk(jk.title) : kk.name,
        variationTitle: null,
        description: void 0 !== (null === jk || void 0 === jk ? void 0 : jk.description) ? Rk(jk.description) : kk.description,
        ownerSocialPreviewWithoutLocation: "owner" in kk ? kk.owner : null,
        ccu: kk.ccu,
        favourites: kk.favourites,
        isFavourite: null,
        useRejoinLastLobbyButton: "persistWorld" in kk ? kk.persistWorld : null,
        showWorldsInsteadOfCustomLobbies: !1,
        canCreateCustomLobbies: !0,
        countdownInformation: null
      }
    }

    function Bk(kk, Rk, jk, Qk) {
      var wk;
      const Tk = kk => {
          const jk = (0, rk.t)(kk),
            Yk = Rk.find((Rk => "custom" === Rk.type ? Rk.schematicId === jk : Rk.gameNameWithVariation === kk));
          return Yk ? [...Yk.recentLobbies] : []
        },
        ck = (0, Ek.getRecentGameNameWithVariationLobbiesKey)(kk),
        yk = null !== (wk = Ck.k.getItem(ck)) && void 0 !== wk ? wk : [],
        Uk = [...Tk(kk), ...yk],
        Ak = [];
      for (const rk of Uk)(0, Yk.F)(rk) && !Ak.includes(rk) && Ak.push(rk);
      let Gk = Uk;
      if (jk) {
        const kk = Tk("classic_worlds"),
          Rk = Uk.filter((Rk => !kk.includes(Rk)));
        Gk = [...kk, ...Rk]
      }
      const Lk = [],
        Dk = !1 === Qk ? [] : Gk;
      for (const rk of Dk)(0, Yk.F)(rk) || Lk.includes(rk) || Lk.push(rk);
      return {
        recentlyPlayedPublicLobbies: Ak,
        recentlyPlayedCustomLobbies: Lk
      }
    }

    function Ik(kk) {
      var Rk, jk, rk;
      return null !== (Rk = null !== (jk = (0, Qk.i)() ? function(kk) {
        for (const [Rk, jk] of Object.entries(ck)) {
          const rk = [Rk, ...jk.map((kk => (0, Tk.Rb)(Rk, kk)))];
          if (rk.includes(kk)) return rk
        }
        return null
      }(kk) : null) && void 0 !== jk ? jk : null === (rk = Uk.c[kk]) || void 0 === rk ? void 0 : rk.listedVariations) && void 0 !== Rk ? Rk : null
    }

    function dk(kk) {
      var Rk, jk;
      const rk = Ik(kk);
      if (!rk || 0 === rk.length || rk.includes(kk)) return kk;
      const Yk = Ck.k.getItem((0, Gk.n)(kk));
      return Yk && rk.includes(Yk) ? Yk : null !== (Rk = null === (jk = Uk.c[kk]) || void 0 === jk ? void 0 : jk.defaultListedVariation) && void 0 !== Rk ? Rk : rk[0]
    }
  },
  38606: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => yk
    });
    var rk = jk(76),
      Yk = jk(21),
      Qk = jk(1528),
      wk = jk(5029),
      Tk = jk(4553),
      ck = jk(1413);

    function yk(kk) {
      var Rk, jk;
      let {
        page: rk
      } = kk;
      const {
        t: wk
      } = (0, Qk.D)(), {
        gameState: yk
      } = (0, Yk.p)(["gameState"]), Ak = null === (Rk = (0, Tk.n)()) || void 0 === Rk || null === (jk = Rk.pageTitles) || void 0 === jk ? void 0 : jk[rk];
      return void 0 === Ak || "inGame" === yk ? null : (0, ck.jsx)(Uk, {
        text: wk(Ak)
      })
    }

    function Uk(kk) {
      let {
        text: Rk
      } = kk;
      const jk = (0, rk.useRef)(null);
      return (0, wk.e)(jk, {
        minScale: .7,
        tooLong: "hide"
      }), (0, ck.jsx)("h1", {
        ref: jk,
        className: "HomeDesignPageTitle",
        children: Rk
      })
    }
  },
  38600: (kk, Rk, jk) => {
    jk.r(Rk), jk.d(Rk, {
      default: () => uY,
      shippedHomeDesignId: () => PY
    });
    var rk = jk(460),
      Yk = jk(1383),
      Qk = jk.n(Yk),
      wk = jk(76),
      Tk = jk(2044),
      ck = jk(21),
      yk = jk(1386),
      Uk = jk(1397),
      Ak = jk(2375),
      Ck = jk(5668),
      Ek = jk(6086),
      Gk = jk(1426),
      Lk = jk(1178),
      Dk = jk(1445);
    const bk = 16,
      Bk = {
        "320x50": [320, 50],
        "320x100": [320, 100],
        "300x250": [300, 250],
        "728x90": [728, 90],
        "160x600": [160, 600]
      };

    function Ik(kk, Rk) {
      return Rk.tab + Rk.down + Bk[kk][1]
    }

    function dk(kk, Rk) {
      return bk + Ik(kk, Rk)
    }

    function lk(kk, Rk) {
      return Bk[kk][0] + 32 <= Rk
    }

    function Sk(kk, Rk, jk, rk) {
      let Yk = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "on",
        Qk = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Rk;
      const wk = (0, Dk.g)(Rk, jk),
        Tk = "off" === Yk ? null : function(kk, Rk, jk, rk) {
          var Yk;
          return null !== (Yk = ("tablet" === kk ? ["728x90", "320x100", "320x50"] : ["320x50"]).find((kk => Bk[kk][0] + rk.across <= Rk && Bk[kk][1] <= .2 * jk && Ik(kk, rk) <= .3 * jk))) && void 0 !== Yk ? Yk : null
        }(kk, Qk, jk, rk);
      if (!wk) {
        const Rk = "tablet" === kk ? "fitBox" : null;
        if ("railInstead" === Yk && "tablet" === kk && 664 <= jk) return {
          anchor: null,
          rail: "160x600",
          inFlow: null,
          tile: "native",
          page: Rk
        };
        const Qk = null === Tk ? 0 : dk(Tk, rk);
        return {
          anchor: Tk,
          rail: "tablet" === kk && 664 + Qk <= jk ? "160x600" : null,
          inFlow: null,
          tile: "native",
          page: Rk
        }
      }
      let ck = null;
      return "tablet" === kk && lk("728x90", Rk) ? ck = "728x90" : lk("320x100", Rk) && (ck = "320x100"), {
        anchor: Tk,
        rail: null,
        inFlow: ck,
        tile: "native",
        page: null
      }
    }
    var qk = jk(4553),
      nk = jk(1301),
      Kk = jk(1413);
    const ak = {
      adType: "leaderboard",
      adId: 3,
      adAlias: "banner_homepage"
    };

    function pk(kk, Rk) {
      var jk, rk, Yk;
      const Qk = "/" === (0, Tk.v)().pathname && null !== (jk = null === (rk = (0, qk.n)()) || void 0 === rk || null === (Yk = rk.ads) || void 0 === Yk ? void 0 : Yk.anchor) && void 0 !== jk ? jk : "on";
      return (0, Lk.o)(((jk, rk) => null === Rk ? "none" : function(kk, Rk, jk, rk, Yk, Qk, wk) {
        var Tk;
        return "desktop" === kk ? "none" : null !== (Tk = Sk(kk, jk, rk, Yk, Qk, wk)[Rk]) && void 0 !== Tk ? Tk : "none"
      }((0, nk.e)(), "anchor", jk, rk, kk, Qk, Rk)), [kk, Qk, Rk])
    }

    function zk(kk) {
      var Rk, jk;
      let {
        covered: Yk = !1
      } = kk;
      const Tk = function() {
          const {
            hideAds: kk
          } = (0, ck.p)(["hideAds"]), Rk = (0, Uk.h)((0, yk.l)(), rk.r.SEASON_PASS);
          return (0, Gk.b)() && !kk && !Rk
        }(),
        Lk = function() {
          var kk, Rk;
          const {
            menuCoversPage: jk,
            gameState: rk
          } = (0, ck.p)(["menuCoversPage", "gameState"]), Yk = (0, yk.k)();
          return (!0 === (null === (kk = (0, qk.n)()) || void 0 === kk || null === (Rk = kk.ads) || void 0 === Rk ? void 0 : Rk.everyPage) || !Yk && !jk) && ("landingPage" === rk || "studio" === rk)
        }(),
        Dk = (0, wk.useRef)(null),
        Ik = (0, wk.useRef)(null),
        lk = function(kk, Rk) {
          const [jk, rk] = (0, wk.useState)(null);
          return (0, wk.useEffect)((() => {
            const jk = kk.current,
              Yk = Rk.current;
            let Qk = 0,
              wk = 0;
            const Tk = new ResizeObserver((kk => {
              for (const Rk of kk) Rk.target === jk ? Qk = Rk.contentRect.width : wk = Rk.contentRect.width;
              Qk > 0 && wk > 0 && rk((kk => (null === kk || void 0 === kk ? void 0 : kk.band) === Qk && kk.remPx === wk ? kk : {
                band: Qk,
                remPx: wk
              }))
            }));
            return Tk.observe(jk), Tk.observe(Yk), () => {
              Tk.disconnect()
            }
          }), [kk, Rk]), jk
        }(Dk, Ik),
        [Sk] = (0, wk.useState)(Ak.getRemInPx),
        nk = (zk = null !== (Rk = null === lk || void 0 === lk ? void 0 : lk.remPx) && void 0 !== Rk ? Rk : Sk, (0, wk.useMemo)((() => (0, Ek.b)(zk, .5)), [zk]));
      var zk;
      const Fk = pk(nk, null !== (jk = null === lk || void 0 === lk ? void 0 : lk.band) && void 0 !== jk ? jk : null),
        Hk = Tk && "none" !== Fk,
        Zk = Hk ? dk(Fk, nk) : null,
        [tk, Xk] = "none" === Fk ? [0, 0] : function(kk) {
          return Bk[kk]
        }(Fk),
        xk = Math.ceil(tk + nk.across),
        Jk = Math.ceil(Xk + nk.down),
        Nk = (0, wk.useMemo)((() => ({
          maxDims: {
            width: xk,
            height: Jk
          }
        })), [xk, Jk]),
        vk = (0, wk.useRef)(null),
        fk = (0, wk.useRef)(null),
        ik = (0, wk.useRef)(null),
        Vk = (0, wk.useCallback)((kk => {
          var Rk;
          const jk = fk.current,
            rk = vk.current,
            Yk = Dk.current;
          if (null === jk || null === rk || null === Yk) return;
          let Qk = null;
          if (null !== kk) {
            var wk;
            const Rk = rk.getBoundingClientRect(),
              {
                ad: jk
              } = kk,
              Tk = null !== (wk = kk.tab) && void 0 !== wk ? wk : jk,
              ck = Math.min(jk.left, Tk.left) - bk,
              yk = Math.min(jk.top, Tk.top) - bk,
              Uk = Math.min(jk.bottom + bk, Yk.getBoundingClientRect().bottom);
            Qk = {
              left: ck - Rk.left,
              top: yk - Rk.top,
              width: Math.max(jk.right, Tk.right) + bk - ck,
              height: Uk - yk
            }
          }
          const Tk = null === Qk ? "none" : `${Qk.left} ${Qk.top} ${Qk.width} ${Qk.height}`;
          (null === (Rk = ik.current) || void 0 === Rk ? void 0 : Rk.ring) === jk && ik.current.place === Tk || (ik.current = {
            ring: jk,
            place: Tk
          }, null !== Qk ? (jk.style.display = "", jk.style.left = `${Qk.left}px`, jk.style.top = `${Qk.top}px`, jk.style.width = `${Qk.width}px`, jk.style.height = `${Qk.height}px`) : jk.style.display = "none")
        }), []);
      return (0, wk.useLayoutEffect)((() => {
        const kk = document.documentElement.classList;
        return kk.add("HomeDesignAnchorAd"), () => {
          kk.remove("HomeDesignAnchorAd")
        }
      }), []), (0, wk.useLayoutEffect)((() => {
        if (null === Zk) return;
        const kk = document.documentElement.style;
        return kk.setProperty("--home-ad-anchor-clearance", `calc(${Zk}px + var(--home-ad-foot))`), () => {
          kk.removeProperty("--home-ad-anchor-clearance")
        }
      }), [Zk]), (0, Kk.jsxs)("aside", {
        ref: Dk,
        className: Qk()("HomeDesignAd", "HomeDesignAd-anchor", {
          HomeDesignAdHidden: !Hk || !Lk
        }),
        "aria-label": Hk ? "Advertisement" : void 0,
        children: [(0, Kk.jsx)("span", {
          ref: Ik,
          className: "HomeDesignAdRemProbe"
        }), Hk && (0, Kk.jsxs)("div", {
          ref: vk,
          className: "HomeDesignAdHolder",
          children: [(0, Kk.jsx)("div", {
            ref: fk,
            className: "HomeDesignAdRing"
          }), (0, Kk.jsx)(Ck.d, {
            info: ak,
            sizeInfo: Nk,
            showing: Lk,
            covered: Yk,
            verticalAlign: "end",
            horizontalAlign: "center",
            noFillShowBloxdAdProbability: 0,
            extraContrastBackgroundBox: "bottom",
            contrastFrameScale: .5,
            holdFramedSize: !0,
            onFramedAd: Vk
          })]
        })]
      })
    }
    var Fk = jk(94),
      Hk = jk(5349),
      Zk = jk(7183),
      tk = jk(6591),
      Xk = jk(6600),
      xk = jk(38606),
      Jk = jk(1967),
      Nk = jk(5469),
      vk = (jk(38610), jk(2205)),
      fk = jk(38617);

    function ik() {
      return (0, vk.g)(), (0, Kk.jsx)("div", {
        className: "SocialMenu PartyHomeOldPage",
        children: (0, Kk.jsx)("div", {
          className: "SocialMenuSide",
          children: (0, Kk.jsx)(fk.b, {})
        })
      })
    }
    let Vk = !1;
    const sk = new Set;

    function uk(kk) {
      Vk = kk;
      for (const Rk of sk) Rk()
    }

    function Pk() {
      yk.g.close(), uk(!0)
    }

    function mk() {
      uk(!1)
    }

    function hk() {
      const [kk, Rk] = (0, wk.useState)(Vk);
      return (0, wk.useEffect)((() => {
        const kk = () => {
          Rk(Vk)
        };
        return sk.add(kk), kk(), () => {
          sk.delete(kk)
        }
      }), []), kk
    }

    function gk() {
      var kk;
      const Rk = hk();
      (0, wk.useLayoutEffect)((() => {
        if (Rk) return ck.c.set({
          menuCoversPage: !0
        }), () => {
          ck.c.set({
            menuCoversPage: !1
          })
        }
      }), [Rk]);
      const jk = !0 === (null === (kk = (0, qk.n)()) || void 0 === kk ? void 0 : kk.partyPageUnderPopups),
        rk = (0, yk.o)(),
        Yk = (0, wk.useRef)(rk);
      return (0, wk.useEffect)((() => {
        const kk = null === Yk.current && null !== rk;
        Yk.current = rk, Rk && jk && kk && mk()
      }), [Rk, jk, rk]), Rk ? (0, Fk.createPortal)((0, Kk.jsxs)("div", {
        className: "H16PartyPage",
        children: [(0, Kk.jsxs)("div", {
          className: "H16PartyPageBody",
          children: [(0, Nk.b)() && (0, Kk.jsx)(ik, {}), !(0, Nk.b)() && (0, Kk.jsx)(Hk.e, {
            close: mk,
            error: null,
            partyTop: (0, Kk.jsx)(Zk.c, {
              onPartyPage: !0
            }),
            givesWay: !jk
          })]
        }), (0, Kk.jsx)(xk.d, {
          page: "party"
        }), (0, Kk.jsx)(Xk.d, {
          inPage: !0
        }), (0, Kk.jsx)(tk.f, {
          overMenu: !0,
          onClick: mk,
          balance: !1
        })]
      }), jk ? (0, Jk.d)() : document.body) : null
    }
    var ek = jk(2910);
    let Wk = !1;
    const Ok = new Set;

    function Mk(kk) {
      Wk = kk;
      for (const Rk of Ok) Rk()
    }

    function kR() {
      Mk(!1)
    }

    function RR() {
      const [kk, Rk] = (0, wk.useState)(Wk);
      return (0, wk.useEffect)((() => {
        const kk = () => {
          Rk(Wk)
        };
        return Ok.add(kk), kk(), () => {
          Ok.delete(kk)
        }
      }), []), kk
    }

    function jR() {
      const kk = RR(),
        Rk = (0, wk.useRef)(null);
      return (0, wk.useLayoutEffect)((() => {
        if (kk) return ck.c.set({
          menuCoversPage: !0
        }), () => {
          ck.c.set({
            menuCoversPage: !1
          })
        }
      }), [kk]), kk ? (0, Fk.createPortal)((0, Kk.jsxs)("div", {
        className: "H20AlertsPage",
        children: [(0, Kk.jsx)(ek.b, {
          containerRef: Rk,
          anchor: null,
          close: kR
        }), (0, Kk.jsx)(tk.f, {
          overMenu: !0,
          onClick: kR
        })]
      }), (0, Jk.d)()) : null
    }
    var rR = jk(4494),
      YR = jk(4490),
      QR = jk(961),
      wR = jk(38625),
      TR = jk(2034),
      cR = jk(6103),
      yR = jk(4523),
      UR = jk(6105);
    let AR = 0;
    var CR = jk(835),
      ER = jk(2949),
      GR = jk(117),
      LR = jk(2881),
      DR = jk(3212),
      bR = jk(1828),
      BR = jk(3112),
      IR = jk(4449),
      dR = jk(3224),
      lR = jk(4561),
      SR = jk(6733),
      qR = jk(4496),
      nR = jk(1528),
      KR = jk(5110),
      aR = jk(5323),
      pR = jk(5307);
    const zR = 2 * Math.PI * 13;

    function FR(kk) {
      let {
        pass: Rk
      } = kk;
      return (0, Kk.jsxs)("span", {
        className: "H1PassRing",
        role: "img",
        "aria-label": `Tier ${Rk.tier}`,
        children: [(0, Kk.jsxs)("svg", {
          viewBox: "0 0 32 32",
          "aria-hidden": "true",
          children: [(0, Kk.jsx)("circle", {
            className: "H1PassRingTrack",
            cx: "16",
            cy: "16",
            r: 13
          }), (0, Kk.jsx)("circle", {
            className: "H1PassRingFill",
            cx: "16",
            cy: "16",
            r: 13,
            strokeDasharray: `${zR*Rk.progress} ${zR}`,
            transform: "rotate(-90 16 16)"
          })]
        }), (0, Kk.jsx)("span", {
          className: "H1PassRingTier",
          children: Rk.tier
        })]
      })
    }

    function HR(kk, Rk, jk) {
      bR.NotificationProvider.showCustomPopup({
        body: () => (0, Kk.jsx)(IR.b, {
          title: kk,
          subtitle: Rk,
          links: jk
        })
      })
    }
    const ZR = "mobileIos" !== CR.siteUsed && "mobileAndroid" !== CR.siteUsed && "crazygames" !== CR.siteUsed && "desktopMicrosoftStore" !== CR.siteUsed && "msnPlay" !== CR.siteUsed;

    function oR(kk) {
      let {
        openFriends: Rk,
        goHome: jk,
        scrollToVideos: Yk,
        isHomeRoot: Qk,
        tablet: wk
      } = kk;
      const {
        t: Tk
      } = (0, nR.D)(), {
        friends: Uk,
        requests: Ak,
        invites: Ck
      } = (0, vk.k)(), {
        partyInformation: Ek
      } = (0, BR.h)(), {
        unreadCount: Gk
      } = (0, LR.i)(), Lk = (0, dR.O)(), {
        storeShown: Dk,
        pointing: bk
      } = (0, lR.i)(), {
        state: Bk
      } = (0, SR.A)(), Ik = function() {
        var kk, Rk, jk;
        const rk = (0, aR.l)(),
          Yk = (0, aR.i)();
        if (null === rk || "noSeason" === Yk.status) return null;
        const Qk = "loaded" === Yk.status ? Yk.view : null,
          wk = Date.now(),
          Tk = null === Qk ? wk < rk.endsAtMs : (0, pR.n)(Qk, wk);
        return {
          tier: null !== (kk = null === Qk || void 0 === Qk ? void 0 : Qk.tier) && void 0 !== kk ? kk : 0,
          progress: null === Qk || Qk.xpForNextTier <= 0 ? 0 : Qk.xpIntoTier / Qk.xpForNextTier,
          claimable: null !== (Rk = null === Qk || void 0 === Qk ? void 0 : Qk.claimable.length) && void 0 !== Rk ? Rk : 0,
          timeLeft: Tk ? `${(0,KR.b)(((null!==(jk=null===Qk||void 0===Qk?void 0:Qk.endsAtMs)&&void 0!==jk?jk:rk.endsAtMs)-wk)/6e4).split(" ")[0]} left` : null,
          gifting: null !== rk.gifting
        }
      }(), dk = (0, qR.e)(), lk = (0, vk.e)(Uk).length, Sk = [];
      let qk;
      Ck.length > 0 && Sk.push({
        text: 1 === Ck.length ? Tk("socialBar:inviteCountShortOne") : Tk("socialBar:inviteCountShort", {
          count: Ck.length
        })
      }), Ak.length > 0 && Sk.push({
        text: 1 === Ak.length ? Tk("socialBar:friendRequestCountShortOne") : Tk("socialBar:friendRequestCountShort", {
          count: Ak.length
        })
      }), lk > 0 && Sk.push({
        text: Tk("socialBar:onlineFriendCountShort", {
          count: lk
        }),
        online: !0
      }), null !== Ik && Ik.claimable > 0 ? qk = {
        text: `Claim ${Ik.claimable}`
      } : null !== Ik && wk && null !== Ik.timeLeft && (qk = {
        text: Ik.timeLeft
      });
      return [null === Ik ? null : {
        id: "pass",
        label: "Pass",
        icon: "star",
        glyph: (0, Kk.jsx)(FR, {
          pass: Ik
        }),
        badge: qk,
        railRank: 4,
        run: () => {
          (0, DR.e)("homeStrip")
        }
      }, {
        id: "home",
        label: "Home",
        icon: "house",
        railRank: 1,
        current: Qk,
        to: "/",
        run: jk
      }, GR.featureFlags.useSocialFeatures ? {
        id: "friends",
        label: null === Ek ? "Friends" : `Party (${Ek.memberSocialPreviews.length+1})`,
        icon: "user-group",
        badge: Sk.at(0),
        secondBadge: Sk.at(1),
        railRank: 2,
        run: Rk
      } : null, {
        id: "create",
        label: Tk("general:create"),
        icon: "hammer",
        railRank: 3,
        to: "/studio"
      }, Dk ? {
        id: "shop",
        label: "Shop",
        icon: "store",
        badge: null !== Lk || bk ? {
          text: "New"
        } : void 0,
        railRank: 5,
        run: () => {
          (0, dR.u)({
            mode: "self",
            source: "homeHeader"
          })
        }
      } : null, {
        id: "search",
        label: Tk("general:search"),
        icon: "magnifying-glass",
        railRank: 6,
        run: () => {
          ck.c.set({
            searchOpen: !0
          })
        }
      }, {
        id: "alerts",
        label: "Alerts",
        icon: "bell",
        badge: Gk > 0 ? {
          text: `${Gk} new`
        } : void 0,
        railRank: null
      }, {
        id: "settings",
        label: "Settings",
        icon: "gear",
        railRank: null,
        run: () => {
          yk.g.openPage(rk.r.SETTINGS)
        }
      }, null !== Ik && Ik.gifting ? {
        id: "gifting",
        label: "Gifting",
        icon: "gift",
        railRank: null,
        run: () => {
          (0, DR.e)("homeStripGifting", "gifting")
        }
      } : null, Qk && (0, SR.g)(Bk) ? {
        id: "picks",
        label: "Change picks",
        icon: "gamepad",
        railRank: null,
        run: SR.h
      } : null, GR.featureFlags.canUseYoutubeHomepage && Qk ? {
        id: "videos",
        label: "Videos",
        icon: "video",
        railRank: null,
        run: Yk
      } : null, {
        id: "socials",
        label: "Follow us",
        icon: "comment-dots",
        railRank: null,
        run: () => {
          HR(Tk("homePage:socialsPopupTitle"), Tk("homePage:socialsPopupSubtitle"), rk.pc)
        }
      }, ZR ? {
        id: "apps",
        label: "Get the app",
        icon: "download",
        railRank: null,
        run: () => {
          HR(Tk("homePage:appsPopupTitle"), Tk("homePage:appsPopupSubtitle"), (0, rk.jb)("home_mobile_popup", ER.e))
        }
      } : null, dk ? {
        id: "install",
        label: Tk("general:install"),
        icon: "download",
        railRank: null,
        run: () => {
          (0, qR.c)()
        }
      } : null].filter((kk => null !== kk))
    }

    function tR(kk, Rk) {
      return `${kk<600&&Rk>=kk?"bar":"rail"} ${Rk>500&&kk>=600?"tablet":"phone"} ${kk>Rk?"sideways":"upright"} ${Rk}`
    }

    function XR() {
      const [kk, Rk, jk, rk] = (0, Lk.o)(tR).split(" ");
      return {
        bar: "bar" === kk,
        tablet: "tablet" === Rk,
        sideways: "sideways" === jk,
        height: Number(rk)
      }
    }

    function xR() {
      const [kk, Rk] = (0, wk.useState)({
        left: 0,
        right: 0,
        bottom: 0
      });
      return [kk, (0, wk.useMemo)((() => {
        const kk = kk => {
          let jk = null;
          return rk => {
            var Yk;
            null === (Yk = jk) || void 0 === Yk || Yk.disconnect(), jk = null, null !== rk && (jk = new ResizeObserver((() => {
              const jk = "bottom" === kk ? rk.offsetHeight : rk.offsetWidth;
              Rk((Rk => Rk[kk] === jk ? Rk : {
                ...Rk,
                [kk]: jk
              }))
            })), jk.observe(rk, {
              box: "border-box"
            }))
          }
        };
        return {
          left: kk("left"),
          right: kk("right"),
          bottom: kk("bottom")
        }
      }), [])]
    }

    function JR() {
      var kk, Rk;
      const jk = null !== (kk = null === (Rk = screen.orientation) || void 0 === Rk ? void 0 : Rk.angle) && void 0 !== kk ? kk : "number" === typeof window.orientation ? window.orientation : 0;
      return 90 === jk ? "left" : 270 === jk || -90 === jk ? "right" : null
    }

    function NR() {
      const [kk, Rk] = (0, wk.useState)(JR);
      return (0, wk.useEffect)((() => (0, Lk.p)((() => {
        Rk(JR())
      }))), []), kk
    }

    function vR(kk, Rk) {
      return kk.left !== kk.right ? kk.right > kk.left ? "right" : "left" : kk.left > 0 && null !== Rk ? Rk : "left"
    }
    var fR = jk(1867),
      iR = jk(1612);

    function VR(kk) {
      let {
        badge: Rk
      } = kk;
      return (0, Kk.jsxs)("span", {
        className: Qk()("H1ActionBadge", {
          H1ActionBadgeOnline: !0 === Rk.online
        }),
        children: [void 0 !== Rk.icon && (0, Kk.jsx)(fR.e, {
          className: "H1ActionBadgeIcon",
          name: Rk.icon
        }), Rk.text]
      })
    }

    function sR(kk) {
      var Rk;
      let {
        action: jk,
        look: rk,
        expanded: Yk,
        selected: wk = !1
      } = kk;
      const Tk = [];
      void 0 !== jk.badge && Tk.push(jk.badge), void 0 !== jk.secondBadge && Tk.push(jk.secondBadge);
      const ck = Tk.length > 1,
        yk = Qk()({
          nav: "H1NavItem",
          tile: "H1Tile",
          head: "H1HeadLink"
        } [rk], `H1Action-${jk.id}`, {
          H1NavItemCurrent: wk,
          H1ActionStacked: ck
        }),
        Uk = (0, Kk.jsxs)(Kk.Fragment, {
          children: [!ck && (0, Kk.jsx)("span", {
            className: "H1ActionGlyph",
            children: null !== (Rk = jk.glyph) && void 0 !== Rk ? Rk : (0, Kk.jsx)(fR.e, {
              name: jk.icon
            })
          }), ck && (0, Kk.jsx)("span", {
            className: "H1ActionBadges",
            children: Tk.map((kk => (0, Kk.jsx)(VR, {
              badge: kk
            }, kk.text)))
          }), (0, Kk.jsx)("span", {
            className: "H1ActionLabel",
            children: jk.label
          }), 1 === Tk.length && (0, Kk.jsx)(VR, {
            badge: Tk[0]
          })]
        });
      return void 0 !== jk.to ? (0, Kk.jsx)(TR.LinkPreserveSearch, {
        to: jk.to,
        className: yk,
        "aria-current": !0 === jk.current ? "page" : void 0,
        "data-pad-focusable": !0,
        showPress: !0,
        onClick: kk => {
          var Rk;
          !0 === jk.current && kk.preventDefault(), null === (Rk = jk.run) || void 0 === Rk || Rk.call(jk)
        },
        children: Uk
      }) : (0, Kk.jsx)("button", {
        type: "button",
        className: yk,
        "aria-expanded": Yk,
        "data-pad-focusable": !0,
        ...iR.e,
        onClick: jk.run,
        children: Uk
      })
    }

    function uR(kk) {
      let {
        actions: Rk,
        moreBadge: jk,
        open: rk,
        onMore: Yk
      } = kk;
      return (0, Kk.jsxs)("nav", {
        className: "H1Nav",
        "aria-label": "Home",
        children: [Rk.map((kk => {
          const Rk = "friends" === kk.id ? "friends" === rk : void 0;
          return (0, Kk.jsx)(sR, {
            action: kk,
            look: "nav",
            expanded: Rk,
            selected: null === rk ? !0 === kk.current : !0 === Rk
          }, kk.id)
        })), (0, Kk.jsx)(sR, {
          action: {
            id: "more",
            label: "More",
            icon: "ellipsis",
            badge: jk,
            railRank: null,
            run: Yk
          },
          look: "nav",
          expanded: "more" === rk,
          selected: "more" === rk
        })]
      })
    }
    var PR = jk(1618),
      mR = jk(4500),
      hR = jk(2872),
      gR = jk(5339),
      eR = jk(4675),
      WR = jk(4684),
      OR = jk(4203),
      MR = jk(2691),
      kj = jk(1970);

    function Rj(kk) {
      let {
        action: Rk
      } = kk;
      return (0, Kk.jsxs)("div", {
        className: "H1Tile H1TileAlerts",
        children: [(0, Kk.jsx)(hR.c, {
          placement: "socialBar"
        }), (0, Kk.jsx)("span", {
          className: "H1ActionLabel",
          children: Rk.label
        }), void 0 !== Rk.badge && (0, Kk.jsx)(VR, {
          badge: Rk.badge
        })]
      })
    }

    function jj(kk) {
      let {
        actions: Rk,
        close: jk,
        label: rk = "More"
      } = kk;
      const Yk = (0, wk.useRef)(null);
      (0, PR.y)("overlay", Yk, jk);
      const Qk = (0, eR.d)(),
        Tk = (0, MR.usePurchasesAllowed)();
      return (0, Kk.jsxs)("div", {
        ref: Yk,
        className: "H1Sheet H1MoreSheet",
        role: "dialog",
        "aria-label": rk,
        children: [(0, Kk.jsxs)("div", {
          className: "H1SheetHead",
          children: [(0, Kk.jsx)(mR.b, {}), (0, Kk.jsxs)(kj.T, {
            className: "H1SheetClose",
            onClick: jk,
            children: [(0, Kk.jsx)(fR.e, {
              name: "xmark"
            }), (0, Kk.jsx)("span", {
              children: "Close"
            })]
          })]
        }), (0, Kk.jsxs)("div", {
          className: "H1SheetBody",
          children: [(0, Kk.jsxs)("div", {
            className: "H1MoreProfile",
            children: [(0, Kk.jsx)(gR.c, {}), Tk && null !== Qk && (0, Kk.jsx)(WR.b, {
              kind: Qk,
              labelKeys: (0, OR.t)(Date.now()).socialBarKeys,
              className: "H1MoreRank",
              source: "socialBar"
            })]
          }), (0, Kk.jsx)("div", {
            className: "H1Tiles",
            children: Rk.map((kk => "alerts" === kk.id ? (0, Kk.jsx)(Rj, {
              action: kk
            }, kk.id) : (0, Kk.jsx)(sR, {
              action: kk,
              look: "tile"
            }, kk.id)))
          }), (0, Kk.jsxs)("footer", {
            className: "H1SheetFooter",
            children: [(0, Kk.jsx)(TR.LinkPreserveSearch, {
              to: "/terms-of-service",
              onClick: jk,
              children: "Terms of Service"
            }), (0, Kk.jsx)(TR.LinkPreserveSearch, {
              to: "/privacy-policy",
              onClick: jk,
              children: "Privacy Policy"
            })]
          })]
        })]
      })
    }
    var rj = jk(1982),
      Yj = jk(5477),
      Qj = jk(5517),
      wj = jk(5347),
      Tj = jk(5367),
      cj = jk(5519),
      yj = jk(5515),
      Uj = jk(5497);

    function Aj() {
      yk.g.openPage(rk.r.SOCIAL)
    }

    function Cj(kk) {
      let {
        close: Rk,
        children: jk
      } = kk;
      const rk = (0, wk.useRef)(null);
      (0, PR.y)("overlay", rk, Rk);
      const {
        followsLeader: Yk
      } = (0, BR.h)(), {
        loading: Qk,
        friends: Tk,
        requests: ck,
        sameNetwork: yk
      } = (0, vk.k)(), {
        leftGame: Uk,
        coPlayers: Ak
      } = (0, cj.i)(!0), Ck = (0, Qj.c)(Tk, yk);
      return (0, Kk.jsxs)("div", {
        ref: rk,
        className: "H1Sheet H1FriendsDrawer",
        role: "dialog",
        "aria-label": "Friends",
        children: [(0, Kk.jsxs)("div", {
          className: "H1SheetHead",
          children: [(0, Kk.jsx)(wj.d, {
            surface: "sidebar",
            wide: !0
          }), (0, Kk.jsxs)(kj.T, {
            className: "H1SheetClose",
            onClick: Rk,
            children: [(0, Kk.jsx)(fR.e, {
              name: "xmark"
            }), (0, Kk.jsx)("span", {
              children: "Close"
            })]
          })]
        }), (0, Kk.jsxs)("div", {
          className: "H1FriendsMain",
          children: [jk, (0, Kk.jsxs)("div", {
            className: "H1FriendsTop",
            children: [(0, Kk.jsx)(Zk.c, {}), ck.length > 0 && (0, Kk.jsxs)(kj._, {
              className: "H1FriendsRequests",
              showPress: !0,
              onClick: Aj,
              analyticsClick: {
                id: "social.open_menu",
                value: "friends_header"
              },
              children: [(0, Kk.jsx)(fR.e, {
                name: "user-plus"
              }), " ", 1 === ck.length ? "1 friend request" : `${ck.length} friend requests`]
            })]
          }), (0, Kk.jsxs)("div", {
            className: "H1FriendsList",
            children: [null !== Uk && Ak.length > 0 && (0, Kk.jsx)(cj.g, {
              leftGame: Uk,
              coPlayers: Ak,
              inSidebar: !0
            }), Qk && (0, Kk.jsx)(rj.c, {}), !Qk && yk.length > 0 && (0, Kk.jsxs)("section", {
              className: "H1FriendsSection",
              children: [(0, Kk.jsxs)("h3", {
                className: "H1FriendsSectionTitle",
                children: [(0, Kk.jsx)(fR.e, {
                  name: "wifi"
                }), " On your network"]
              }), (0, Kk.jsx)(yj.d, {
                players: yk,
                friends: Tk,
                followsLeader: Yk
              })]
            }), !Qk && Ck.length > 0 && (0, Kk.jsxs)("section", {
              className: "H1FriendsSection",
              children: [(0, Kk.jsxs)("h3", {
                className: "H1FriendsSectionTitle",
                children: ["All friends (", Tk.length, ")"]
              }), (0, Kk.jsx)(Uj.e, {
                lazyLoadedClassName: "PlayerRows",
                observerUpdateDeps: [Tk, yk],
                observerRoot: "H1FriendsMain",
                children: Ck.map(((kk, Rk) => (0, Kk.jsx)(Tj.d, {
                  playerSocialPreview: kk,
                  isFriend: !0,
                  hideFriendBadge: !0,
                  onFriendRemoved: kk => {
                    vk.d.removeFriendFromState(kk)
                  },
                  zIndex: Ck.length - Rk,
                  children: (0, Kk.jsx)(Tj.c, {
                    friend: kk,
                    followsLeader: Yk,
                    analyticsSurface: "social_bar"
                  })
                }, `${kk.name}_${kk.isError}`)))
              })]
            })]
          }), (0, Kk.jsxs)("div", {
            className: "H1FriendsFoot",
            children: [(0, Kk.jsxs)(kj._, {
              className: "H1FriendsFootButton",
              showPress: !0,
              onClick: Aj,
              analyticsClick: {
                id: "social.open_menu",
                value: "no_friends_add"
              },
              children: [(0, Kk.jsx)(fR.e, {
                name: "user-plus"
              }), " Add friend"]
            }), (0, Kk.jsx)(Yj.e, {
              surface: "home_no_friends"
            })]
          })]
        })]
      })
    }
    var Ej = jk(3068),
      Gj = jk(4251),
      Lj = jk(6643);

    function Dj(kk) {
      let {
        invite: Rk
      } = kk;
      const {
        t: jk
      } = (0, nR.D)();
      return (0, Kk.jsxs)("li", {
        className: "H1Invite",
        children: [(0, Kk.jsx)("span", {
          className: "H1InviteFace",
          children: (0, Kk.jsx)(Gj.e, {
            invite: Rk
          })
        }), (0, Kk.jsx)("span", {
          className: "H1InviteText",
          children: (0, Kk.jsx)(Gj.i, {
            invite: Rk
          })
        }), "playRequest" === Rk.destination.kind && (0, Kk.jsx)("span", {
          className: "H1InviteAnswers",
          children: (0, Kk.jsx)(Lj.g, {
            invite: Rk,
            showKeys: !1,
            surface: "toast"
          })
        }), "playRequest" !== Rk.destination.kind && (0, Kk.jsx)(kj.j, {
          className: "H1InviteJoin",
          analyticsClick: (0, Ej.g)(Rk, !0, "social_menu"),
          onClick: () => {
            (0, Ej.e)(Rk)
          },
          children: jk("general:join")
        })]
      })
    }

    function bj() {
      const {
        invites: kk
      } = (0, vk.k)();
      return 0 === kk.length ? null : (0, Kk.jsx)("ul", {
        className: "H1Invites",
        "aria-label": "Invites",
        children: kk.map((kk => (0, Kk.jsx)(Dj, {
          invite: kk
        }, kk.id)))
      })
    }

    function Bj(kk) {
      const {
        t: Rk
      } = (0, nR.D)(), {
        friends: jk,
        requests: rk,
        invites: Yk
      } = (0, vk.k)(), {
        leftGame: Qk,
        coPlayers: wk
      } = (0, cj.i)(!0);
      if (Yk.length > 0) return {
        text: kk ? String(Yk.length) : 1 === Yk.length ? Rk("socialBar:inviteCountShortOne") : Rk("socialBar:inviteCountShort", {
          count: Yk.length
        })
      };
      if (null !== Qk && wk.length > 0) return {
        text: "Add players"
      };
      if (rk.length > 0) {
        const jk = 1 === rk.length ? Rk("socialBar:friendRequestCountShortOne") : Rk("socialBar:friendRequestCountShort", {
          count: rk.length
        });
        return {
          text: kk ? String(rk.length) : jk
        }
      }
      const Tk = (0, vk.e)(jk).length;
      return Tk > 0 ? {
        text: Rk("socialBar:onlineFriendCountShort", {
          count: Tk
        }),
        online: !0
      } : void 0
    }
    var Ij = jk(138),
      dj = jk(1359),
      lj = jk(147),
      Sj = jk(3109),
      qj = jk(7174),
      nj = jk(2069),
      Kj = jk(39),
      aj = jk(3100),
      pj = jk(7286),
      zj = jk(13105),
      Fj = jk(6983),
      Hj = jk(2194),
      Zj = jk(1184);

    function oj(kk, Rk) {
      var jk;
      const rk = lj.c[Rk];
      return kk(null !== (jk = rk.variationTitle) && void 0 !== jk ? jk : rk.title)
    }

    function tj(kk) {
      var Rk;
      let {
        flip: jk,
        close: rk
      } = kk;
      const {
        t: Yk
      } = (0, nR.D)(), Tk = (0, TR.useNavigatePreserveSearch)(), {
        game: ck,
        flippedAt: yk
      } = jk, Uk = null !== (Rk = (0, zj.o)(ck)) && void 0 !== Rk ? Rk : [], [Ak, Ck] = (0, wk.useState)((() => (0, zj.t)(ck))), Ek = (0, aj.o)({
        kind: "play",
        gameNameWithVariation: Ak,
        lobbyName: null
      }), Gk = (0, wk.useRef)(null), [Lk, Dk] = (0, wk.useState)(!1);
      return (0, wk.useEffect)((() => {
        const kk = window.setTimeout((() => {
          Dk(!0)
        }), 250 - (performance.now() - yk));
        return () => {
          window.clearTimeout(kk)
        }
      }), [yk]), (0, wk.useEffect)((() => {
        const kk = () => {
          Gk.current.scrollIntoView({
            block: "nearest",
            behavior: "smooth"
          })
        };
        return kk(), (0, Zj.k)("(orientation: portrait)", kk)
      }), []), (0, PR.y)("overlay", Gk, rk), (0, wk.useEffect)((() => (0, Hj.s)(rk)), [rk]), (0, Kk.jsx)("div", {
        ref: Gk,
        className: Qk()("H10Face", {
          H10FaceModes: Uk.length > 1,
          H10FaceArming: !Lk
        }),
        role: "group",
        "aria-label": oj(Yk, ck),
        children: (0, Kk.jsxs)("div", {
          className: "H10FaceBody",
          children: [(0, Kk.jsx)("span", {
            className: "H10FaceTitle",
            children: oj(Yk, ck)
          }), (0, Kk.jsx)(kj.j, {
            className: "H10FacePlay",
            padDefaultFocus: !0,
            disabled: Ek.requested,
            analyticsClick: (0, Fj.f)("tile_flip", Ak),
            onClick: function() {
              Lk && !(0, aj.l)(Ak, null, "game_page", !1) && ((0, pj.e)(), Tk((0, Ij.e)(Ak)))
            },
            children: (0, Kk.jsxs)("span", {
              className: "H10FacePlayInner",
              children: [!Ek.asksLeader && !Ek.requested && (0, Kk.jsx)(fR.e, {
                name: "play"
              }), (0, aj.c)(Yk, Ek, "general:play")]
            })
          }), (0, Kk.jsxs)("div", {
            className: "H10FaceRow",
            children: [Uk.length > 1 && (0, Kk.jsxs)("label", {
              className: "H10FaceMode",
              children: [(0, Kk.jsx)("span", {
                className: "VisuallyHidden",
                children: "Mode"
              }), (0, Kk.jsx)("select", {
                value: Ak,
                "data-pad-focusable": !0,
                onChange: kk => {
                  const Rk = kk.target.value;
                  Ck(Rk), Kj.k.setItem((0, Sj.n)(Rk), Rk)
                },
                children: Uk.map((kk => (0, Kk.jsx)("option", {
                  value: kk,
                  children: oj(Yk, kk)
                }, kk)))
              }), (0, Kk.jsx)(fR.e, {
                name: "caret-down"
              })]
            }), (0, Kk.jsxs)(TR.LinkPreserveSearch, {
              to: (0, nj.z)(Ak),
              className: "H10FaceInfo",
              "data-pad-focusable": !0,
              showPress: !0,
              children: [(0, Kk.jsx)(fR.e, {
                name: "circle-info"
              }), "Info"]
            })]
          })]
        })
      })
    }

    function Xj(kk) {
      var Rk, jk;
      const rk = null === (Rk = /^\/game\/([^/]+)$/.exec(kk.pathname)) || void 0 === Rk ? void 0 : Rk[1];
      if (void 0 === rk) return null;
      const Yk = (0, Ij.m)(decodeURIComponent(rk));
      return void 0 === lj.c[Yk] || dj.c.includes(Yk) || "classic_worlds" === Yk || "releaseCountdown" === (null === (jk = (0, Sj.j)(Yk)) || void 0 === jk ? void 0 : jk.type) || (0, qj.e)(Yk) ? null : Yk
    }

    function xj(kk, Rk) {
      return [...kk.querySelectorAll("a.AvailableGameInner")].filter((kk => Xj(kk) === Rk)).map((kk => kk.closest(".GameCardContainer")))
    }

    function Jj(kk) {
      var Rk, jk;
      let {
        page: rk,
        scrollRef: Yk,
        showing: ck,
        menuCoversPage: yk,
        isHomeRoot: Uk,
        isGamePage: Ak,
        look: Ck
      } = kk;
      (0, yR.e)(ck);
      const Ek = XR(),
        [Gk, Lk] = xR(),
        Dk = NR(),
        [bk, Bk] = (0, wk.useState)(null),
        {
          pathname: Ik
        } = (0, Tk.v)(),
        dk = (0, wk.useRef)(null),
        [lk, Sk] = (0, wk.useState)(null),
        qk = Uk && ck,
        nk = function(kk, Rk) {
          const [jk, rk] = (0, wk.useState)(null), Yk = (0, wk.useCallback)((() => {
            rk(null)
          }), []);
          return (0, wk.useLayoutEffect)((() => {
            rk((Rk => {
              if (null === Rk || Rk.tile.isConnected || null === kk) return Rk;
              if (Rk.page === kk || !Rk.page.contains(Rk.tile)) return null;
              const jk = xj(kk, Rk.game).at(Rk.copy);
              return void 0 === jk ? null : {
                ...Rk,
                tile: jk,
                page: kk
              }
            }))
          }), [kk]), (0, wk.useEffect)((() => {
            if (!Rk || null === kk) return void rk(null);
            const jk = Rk => {
              if (0 !== Rk.button || Rk.metaKey || Rk.ctrlKey || Rk.shiftKey || Rk.altKey || !(Rk.target instanceof Element)) return;
              const jk = Rk.target.closest("a.AvailableGameInner"),
                Yk = null === jk || void 0 === jk ? void 0 : jk.closest(".GameCardContainer"),
                Qk = jk ? Xj(jk) : null;
              Yk && null !== Qk && (Rk.preventDefault(), rk({
                game: Qk,
                tile: Yk,
                copy: xj(kk, Qk).indexOf(Yk),
                page: kk,
                flippedAt: performance.now()
              }))
            };
            return kk.addEventListener("click", jk, !0), () => {
              kk.removeEventListener("click", jk, !0)
            }
          }), [kk, Rk]), (0, wk.useEffect)((() => {
            if (null === jk) return;
            const Rk = kk => {
                kk.target instanceof Node && jk.tile.contains(kk.target) || Yk()
              },
              rk = Rk => {
                Rk.target instanceof Element && Rk.target !== kk && Rk.target.contains(jk.tile) && Yk()
              };
            return document.addEventListener("click", Rk, !0), document.addEventListener("scroll", rk, !0), () => {
              document.removeEventListener("click", Rk, !0), document.removeEventListener("scroll", rk, !0)
            }
          }), [jk, Yk, kk]), null !== jk && jk.tile.isConnected ? (0, Fk.createPortal)((0, Kk.jsx)(tj, {
            flip: jk,
            close: Yk
          }, jk.flippedAt), jk.tile) : null
        }(lk, !1 !== (null === Ck || void 0 === Ck ? void 0 : Ck.tileFlips) && qk && !yk && null === bk),
        ak = qk && !Ek.bar && !Ek.tablet && !1 !== (null === Ck || void 0 === Ck ? void 0 : Ck.documentScrolls);
      (0, wk.useLayoutEffect)((() => {
        const kk = document.documentElement.classList;
        return kk.toggle("H10DocumentScrolls", ak), () => {
          kk.remove("H10DocumentScrolls")
        }
      }), [ak]), (0, wk.useEffect)((() => {
        Bk(null), window.scrollTo(0, 0)
      }), [Ik]), (0, wk.useEffect)((() => {
        !yk && ck || Bk(null)
      }), [yk, ck]);
      const pk = vR(Gk, Dk);
      var Hk;
      ! function(kk, Rk) {
        let {
          railOn: jk,
          wideRail: rk,
          panelOpen: Yk,
          shown: Qk
        } = Rk;
        (0, wk.useEffect)((() => {
          const kk = document.documentElement.classList;
          return kk.toggle("H1HomeShown", Qk), kk.toggle("H1RailOnLeft", "left" === jk), kk.toggle("H1RailOnRight", "right" === jk), kk.toggle("H1RailWide", rk), kk.toggle("H1PanelOpen", Yk), () => {
            kk.remove("H1HomeShown", "H1RailOnLeft", "H1RailOnRight", "H1RailWide", "H1PanelOpen")
          }
        }), [jk, rk, Yk, Qk]), (0, wk.useEffect)((() => {
          const Rk = kk.current,
            jk = document.documentElement,
            rk = () => {
              jk.style.setProperty("--h1-under-games", `${Math.max(0,window.innerHeight-Rk.getBoundingClientRect().bottom)}px`)
            },
            Yk = new ResizeObserver(rk);
          return Yk.observe(Rk), window.addEventListener("resize", rk), () => {
            Yk.disconnect(), window.removeEventListener("resize", rk), jk.style.removeProperty("--h1-under-games")
          }
        }), [kk])
      }(dk, {
        railOn: Ek.bar ? null : pk,
        wideRail: Ek.tablet && !Ek.bar,
        panelOpen: null !== bk,
        shown: ck && !yk
      }), Hk = null !== bk, (0, wk.useLayoutEffect)((() => {
        if (Hk) return AR++, document.documentElement.classList.add("HomeDesignModalOpen"), () => {
          AR--, 0 === AR && document.documentElement.classList.remove("HomeDesignModalOpen")
        }
      }), [Hk]);
      const Zk = (0, wk.useCallback)((() => {
          Bk(null)
        }), []),
        tk = kk => {
          Bk((Rk => Rk === kk ? null : kk))
        },
        Xk = Bj(!0 === (null === Ck || void 0 === Ck ? void 0 : Ck.friendsBadgeCounts)),
        xk = oR({
          isHomeRoot: Uk,
          tablet: Ek.tablet && !Ek.bar,
          openFriends: () => {
            tk("friends")
          },
          goHome: () => {
            if (Uk) {
              const kk = ak ? window : lk;
              null === kk || void 0 === kk || kk.scrollTo({
                top: 0,
                behavior: "smooth"
              })
            }
          },
          scrollToVideos: () => {
            var kk;
            null === lk || void 0 === lk || null === (kk = lk.querySelector(".YoutubeSubsectionHeader")) || void 0 === kk || kk.scrollIntoView({
              behavior: "smooth",
              block: "start"
            })
          }
        }),
        Jk = () => {
          tk("more")
        },
        Nk = (null !== (Rk = null === Ck || void 0 === Ck ? void 0 : Ck.mapActions(xk, Jk)) && void 0 !== Rk ? Rk : xk).map((kk => {
          if ("friends" === kk.id) return {
            ...kk,
            badge: Xk,
            secondBadge: void 0
          };
          const {
            run: Rk
          } = kk;
          return void 0 === Rk || "more" === kk.id ? kk : {
            ...kk,
            run: () => {
              Zk(), Rk()
            }
          }
        })),
        vk = null !== (jk = null === Ck || void 0 === Ck ? void 0 : Ck.inSheet) && void 0 !== jk ? jk : [],
        {
          rail: fk,
          more: ik
        } = void 0 === Ck ? function(kk, Rk) {
          const jk = kk.filter((kk => null !== kk.railRank)).sort(((kk, Rk) => kk.railRank - Rk.railRank)).slice(0, Math.max(0, Rk - 1));
          return {
            rail: kk.filter((kk => jk.includes(kk))),
            more: kk.filter((kk => !jk.includes(kk)))
          }
        }(Nk, function(kk, Rk) {
          return kk.bar ? 5 : kk.tablet ? Math.min(7, Math.floor((kk.height - Math.max(48, Rk) - 8 + 9) / 75)) : Math.min(7, Math.floor((kk.height - Rk - 4 + 9) / 53))
        }(Ek, Gk.bottom)) : {
          rail: Nk.filter((kk => !vk.includes(kk.id))),
          more: vk.flatMap((kk => Nk.filter((Rk => Rk.id === kk))))
        },
        Vk = ik.some((kk => void 0 !== kk.badge)),
        sk = (0, wk.useCallback)((kk => {
          Sk(kk), Yk.current = null !== kk && void 0 !== kk ? kk : void 0
        }), [Yk]);
      return (0, Kk.jsxs)(Kk.Fragment, {
        children: [(0, Kk.jsx)("div", {
          className: "HomePageBackgroundContainer"
        }), (0, Kk.jsx)("div", {
          className: "H1InsetProbe H1InsetProbeLeft",
          ref: Lk.left
        }), (0, Kk.jsx)("div", {
          className: "H1InsetProbe H1InsetProbeRight",
          ref: Lk.right
        }), (0, Kk.jsx)("div", {
          className: "H1InsetProbe H1InsetProbeBottom",
          ref: Lk.bottom
        }), (0, Kk.jsxs)("div", {
          className: Qk()("HomePageInner H1Shell H10Shell", "H1Rail" + ("left" === pk ? "Left" : "Right"), {
            H1ShellBar: Ek.bar,
            H1ShellTablet: Ek.tablet,
            H10DocScroll: ak,
            HomePageInnerUnderMenu: yk
          }),
          children: [void 0 === Ck && (0, Kk.jsx)(uR, {
            actions: fk,
            moreBadge: Vk ? {
              text: "New"
            } : void 0,
            open: bk,
            onMore: Jk
          }), void 0 !== Ck && (0, Kk.jsx)(Ck.Nav, {
            actions: fk,
            open: bk
          }), (0, Kk.jsxs)("div", {
            className: "H1Column",
            children: [(0, Kk.jsxs)("div", {
              ref: dk,
              className: "H10Layer",
              children: [null !== bk && (0, Kk.jsx)("button", {
                type: "button",
                className: "H1Scrim",
                "aria-label": "Close",
                onClick: Zk
              }), "friends" === bk && (0, Kk.jsx)(Cj, {
                close: Zk,
                children: (0, Kk.jsx)(bj, {})
              }), "more" === bk && (0, Kk.jsx)(jj, {
                actions: ik,
                close: Zk,
                label: null === Ck || void 0 === Ck ? void 0 : Ck.sheetLabel
              })]
            }), (0, Kk.jsx)("div", {
              ref: sk,
              className: ak ? "H10Page" : "HomePageInnerRight H1Scroll",
              children: (0, Kk.jsxs)("div", {
                className: "HomePageInnerRightBody",
                children: [(0, Kk.jsx)("main", {
                  "data-pad-initial-area": !0,
                  children: rk
                }), !Ak && (0, Kk.jsxs)("footer", {
                  className: "HomePageFooter",
                  ...UR.d,
                  children: [(0, Kk.jsx)(TR.LinkPreserveSearch, {
                    to: "/terms-of-service",
                    children: "Terms of Service"
                  }), (0, Kk.jsx)(TR.LinkPreserveSearch, {
                    to: "/privacy-policy",
                    children: "Privacy Policy"
                  }), (0, Kk.jsx)(cR.d, {}), void 0 !== (null === Ck || void 0 === Ck ? void 0 : Ck.FooterLinks) && (0, Kk.jsx)(Ck.FooterLinks, {})]
                })]
              })
            }, ak ? "document" : "box")]
          })]
        }), nk, (0, Kk.jsx)(zk, {})]
      })
    }
    var Nj = jk(782),
      vj = jk(1251),
      fj = jk(2015),
      ij = jk(6534),
      Vj = jk(6536),
      sj = jk(7043),
      uj = jk(6602),
      Pj = jk(4569),
      mj = jk(6739);

    function hj() {
      var kk;
      const {
        t: Rk
      } = (0, nR.D)(), {
        state: jk,
        stripAsks: rk,
        readyToReport: Yk
      } = (0, SR.A)(), Tk = (0, Pj.j)(), {
        partySheetShown: yk
      } = (0, ck.p)(["partySheetShown"]), [Uk, Ak] = (0, wk.useState)(null !== (kk = null === jk || void 0 === jk ? void 0 : jk.picks) && void 0 !== kk ? kk : []);
      return (0, wk.useLayoutEffect)((() => {
        var kk;
        rk && Ak(null !== (kk = null === jk || void 0 === jk ? void 0 : jk.picks) && void 0 !== kk ? kk : [])
      }), [rk]), (0, wk.useEffect)((() => {
        rk && Yk && !Tk && !yk && (0, SR.j)()
      }), [rk, Yk, Tk, yk]), !rk || yk ? null : (0, Kk.jsxs)("div", {
        className: "H1Chips",
        role: "group",
        "aria-label": Rk("homePage:interestsTitle"),
        children: [(0, Kk.jsxs)("div", {
          className: "H1ChipsScroll",
          children: [(0, Kk.jsx)("span", {
            className: "H1ChipsQuestion",
            children: Rk("homePage:interestsTitle")
          }), mj.c.map((kk => {
            const jk = Uk.includes(kk.id);
            return (0, Kk.jsxs)("button", {
              type: "button",
              className: Qk()("H1Chip", {
                H1ChipPicked: jk
              }),
              "aria-pressed": jk,
              "data-pad-focusable": !0,
              onClick: () => {
                Ak((Rk => jk ? Rk.filter((Rk => Rk !== kk.id)) : [...Rk, kk.id]))
              },
              children: [jk && (0, Kk.jsx)(fR.e, {
                name: "check"
              }), Rk(`homePage:interest_${kk.id}`)]
            }, kk.id)
          }))]
        }), (0, Kk.jsx)(kj._, {
          className: "H1ChipAction",
          onClick: () => {
            (0, SR.p)("strip")
          },
          children: Rk("homePage:interestsSkip")
        }), Uk.length > 0 && (0, Kk.jsx)(kj.j, {
          className: "H1ChipAction",
          onClick: () => {
            (0, SR.m)(Uk)
          },
          children: Rk("homePage:interestsDone")
        })]
      })
    }

    function gj(kk) {
      let {
        games: Rk
      } = kk;
      return (0, Kk.jsx)(Kk.Fragment, {
        children: Rk.map(((kk, Rk) => (0, Kk.jsxs)("div", {
          className: "H10Continue",
          children: [(0, Kk.jsx)(ij.e, {
            source: {
              type: "game",
              gameNameWithVariation: kk
            },
            imageFetchPriority: "high",
            hideCcu: !0,
            entrySource: "homePageRecentlyPlayed",
            analyticsClick: (0, Fj.e)("continue", Rk, kk)
          }), (0, Kk.jsx)("span", {
            className: "H10ContinueChip",
            children: "Continue"
          })]
        }, kk)))
      })
    }

    function ej(kk) {
      let {
        tilePages: Rk,
        pickedForYouTiles: jk,
        asksInline: rk = !0
      } = kk;
      const {
        t: Yk
      } = (0, nR.D)(), Qk = function() {
        const kk = [];
        for (const rk of (0, sj.e)()) {
          var Rk, jk;
          if ("custom" === rk.type && fj.d.isTakenDown(rk.schematicId)) continue;
          const Yk = "bloxd" === rk.type ? null !== (Rk = null === (jk = lj.c[rk.gameNameWithVariation]) || void 0 === jk ? void 0 : jk.recentlyPlayedAs) && void 0 !== Rk ? Rk : rk.gameNameWithVariation : (0, Nj.B)(rk.schematicId);
          "classic_worlds" === Yk || "custom" !== rk.type && void 0 === lj.c[Yk] || kk.includes(Yk) || kk.push(Yk)
        }
        return kk.slice(0, 2)
      }(), Tk = (0, uj.f)(), ck = (0, uj.f)(), yk = kk => !Qk.includes(kk.key), Uk = jk.length > 0;
      return (0, Kk.jsxs)(Vj.e.Provider, {
        value: (0, vj.v)(),
        children: [rk && (0, Kk.jsx)("div", {
          className: "H1RowHead",
          children: (0, Kk.jsx)(hj, {})
        }), Uk && (0, Kk.jsxs)("section", {
          className: "TopCustomGameList H10Section",
          children: [(0, Kk.jsx)("h2", {
            className: "H10Heading",
            children: Yk("homePage:interestsPickedForYou")
          }), (0, Kk.jsxs)("div", {
            ref: Tk,
            className: "H10Grid",
            children: [(0, Kk.jsx)(gj, {
              games: Qk
            }), jk.filter(yk)]
          })]
        }), (0, Kk.jsxs)("section", {
          className: "TopCustomGameList H10Section",
          children: [(0, Kk.jsx)("h2", {
            className: "H10Heading H10TopHeading",
            ...(0, UR.g)(UR.c),
            children: "Top Games"
          }), (0, Kk.jsxs)("div", {
            ref: ck,
            className: "H10Grid",
            children: [!Uk && (0, Kk.jsx)(gj, {
              games: Qk
            }), Rk.map(((kk, Rk) => kk.map(((kk, jk) => {
              const rk = kk.thumbnails.map((kk => 0 === Rk ? kk : (0, wk.cloneElement)(kk, {
                loadWhenNear: "card"
              })));
              return (0, Kk.jsxs)(wk.Fragment, {
                children: [kk.leading, Uk ? rk : rk.filter(yk)]
              }, `${Rk}-${jk}`)
            }))))]
          })]
        })]
      })
    }

    function Wj() {
      return null
    }
    var Oj = jk(38653);
    const Mj = "h4InterestPopupAsked";

    function kr() {
      Kj.k.setItem(Mj, !0), (0, SR.h)(), (0, Oj.showInterestPopup)()
    }
    var Rr = jk(4260),
      jr = jk(1454),
      rr = jk(4461),
      Yr = jk(7047);

    function Qr(kk) {
      let {
        action: Rk
      } = kk;
      return (0, Kk.jsxs)("div", {
        className: "H1NavItem H1Action-alerts H12NavAlerts",
        children: [(0, Kk.jsx)(hR.c, {
          placement: "socialBar"
        }), (0, Kk.jsx)("span", {
          className: "H1ActionLabel",
          children: Rk.label
        }), void 0 !== Rk.badge && (0, Kk.jsx)(VR, {
          badge: Rk.badge
        })]
      })
    }

    function wr(kk) {
      var Rk;
      let {
        actions: jk,
        open: rk,
        revealSelected: Yk = !1
      } = kk;
      const Tk = (0, wk.useRef)(null),
        ck = (0, wk.useRef)(null),
        yk = (0, wk.useRef)(null),
        {
          bar: Uk,
          tablet: Ak
        } = XR(),
        Ck = Ak && !Uk,
        Ek = jk.find((kk => "home" === kk.id)),
        Gk = jk.filter((kk => kk !== Ek)),
        Lk = (0, Yr.g)(ck, Uk ? "x" : "y", Gk.map((kk => kk.id)).join());
      (0, wk.useLayoutEffect)((() => {
        const kk = Tk.current;
        if (null === kk) return;
        const Rk = document.documentElement.style,
          jk = new ResizeObserver((() => {
            Rk.setProperty("--h12-nav-width", `${kk.offsetWidth}px`), Rk.setProperty("--h12-nav-height", `${kk.offsetHeight}px`)
          }));
        return jk.observe(kk, {
          box: "border-box"
        }), () => {
          jk.disconnect(), Rk.removeProperty("--h12-nav-width"), Rk.removeProperty("--h12-nav-height")
        }
      }), []);
      const Dk = (0, wk.useRef)(Uk);
      (0, wk.useLayoutEffect)((() => {
        Dk.current !== Uk && (Dk.current = Uk, ck.current.scrollTo({
          left: 0,
          top: 0,
          behavior: "instant"
        }))
      }), [Uk]), (0, wk.useLayoutEffect)((() => {
        const kk = ck.current;
        let Rk = 0;
        const jk = () => {
          const jk = Math.min(Math.round(Uk ? kk.scrollLeft : kk.scrollTop), 40);
          jk !== Rk && (Rk = jk, kk.style.setProperty("--h12-nav-scrolled", `${jk}px`))
        };
        return kk.addEventListener("scroll", jk, {
          passive: !0
        }), () => {
          kk.removeEventListener("scroll", jk), kk.style.removeProperty("--h12-nav-scrolled")
        }
      }), [Uk]);
      const bk = null === rk ? null === (Rk = jk.find((kk => !0 === kk.current))) || void 0 === Rk ? void 0 : Rk.id : rk;
      (0, wk.useLayoutEffect)((() => {
        const kk = ck.current;
        if (!Yk || void 0 === bk || bk === (null === Ek || void 0 === Ek ? void 0 : Ek.id) || null === kk) return;
        const Rk = kk.querySelector(`.H1Action-${bk}`);
        if (null === Rk) return void console.warn(`H12Nav: no item for the selected ${bk}`);
        const jk = kk.getBoundingClientRect(),
          rk = Rk.getBoundingClientRect();
        kk.scrollTo({
          left: Uk ? kk.scrollLeft + rk.left - jk.left - (jk.width - rk.width) / 2 : 0,
          top: Uk ? 0 : kk.scrollTop + rk.top - jk.top - (jk.height - rk.height) / 2,
          behavior: yk.current === Uk ? "smooth" : "instant"
        }), yk.current = Uk
      }), [Yk, bk, Uk, null === Ek || void 0 === Ek ? void 0 : Ek.id]), (0, wk.useLayoutEffect)((() => {
        const kk = ck.current;
        if (!Ck || null === kk) return;
        const Rk = new ResizeObserver((() => {
          const Rk = Math.max(1, Math.floor((kk.clientHeight - 6 + 9) / 79));
          kk.style.setProperty("--h12-nav-rows", String(Rk))
        }));
        return Rk.observe(kk), () => {
          Rk.disconnect(), kk.style.removeProperty("--h12-nav-rows")
        }
      }), [Ck]);
      const Bk = kk => {
        if ("alerts" === kk.id && void 0 === kk.run) return (0, Kk.jsx)(Qr, {
          action: kk
        }, kk.id);
        const Rk = "friends" === kk.id || "more" === kk.id ? rk === kk.id : void 0;
        return (0, Kk.jsx)(sR, {
          action: kk,
          look: "nav",
          expanded: Rk,
          selected: null === rk ? !0 === kk.current : !0 === Rk
        }, kk.id)
      };
      return (0, Kk.jsxs)("nav", {
        ref: Tk,
        className: Qk()("H1Nav H12Nav", {
          H12NavMoreBefore: Lk.before,
          H12NavMoreAfter: Lk.after
        }),
        "aria-label": "Home",
        children: [void 0 !== Ek && Bk(Ek), (0, Kk.jsx)("div", {
          className: "H12NavBody",
          children: (0, Kk.jsx)("div", {
            ref: ck,
            className: "H12NavScroll",
            children: Gk.map(Bk)
          })
        })]
      })
    }
    const Tr = {
      Nav: wr,
      documentScrolls: !1,
      sheetLabel: "Profile"
    };

    function cr(kk) {
      let {
        giftingInBar: Rk = !1,
        friendsBadgeCounts: jk = !1,
        party: rk = !1,
        order: Yk = [],
        inSheet: Qk = [],
        ...wk
      } = kk;
      const Tk = function() {
          const {
            state: kk
          } = (0, SR.A)();
          return null !== kk && (0, SR.w)(kk)
        }() && wk.isHomeRoot,
        ck = !XR().bar && !Rk,
        {
          userContext: yk
        } = (0, jr.d)(),
        Uk = (0, Kk.jsx)(Rr.d, {
          cosmetics: {
            ...yk.getPlayerCosmetics()
          }
        });
      return (0, Kk.jsx)(Jj, {
        ...wk,
        look: {
          ...Tr,
          friendsBadgeCounts: jk,
          inSheet: Qk,
          mapActions: (kk, Rk) => function(kk, Rk) {
            const jk = kk => {
              const jk = Rk.indexOf(kk.id);
              return -1 === jk ? Rk.length : jk
            };
            return kk.map(((kk, Rk) => ({
              action: kk,
              index: Rk
            }))).sort(((kk, Rk) => jk(kk.action) - jk(Rk.action) || kk.index - Rk.index)).map((kk => {
              let {
                action: Rk
              } = kk;
              return Rk
            }))
          }(function(kk, Rk, jk) {
            let {
              canChangePicks: rk,
              stripShowsGifting: Yk,
              profileGlyph: Qk,
              party: wk
            } = jk;
            const Tk = kk.flatMap((kk => {
              switch (kk.id) {
                case "pass":
                case "picks":
                  return [];
                case "gifting":
                  return Yk ? [] : [kk];
                case "home":
                  return [{
                    ...kk,
                    glyph: (0, Kk.jsx)(rj.c, {
                      loading: !1,
                      showFace: !0
                    })
                  }];
                case "shop":
                  return [{
                    ...kk,
                    glyph: (0, Kk.jsxs)(Kk.Fragment, {
                      children: [(0, Kk.jsx)(kj.M, {}), (0, Kk.jsx)(fR.e, {
                        name: "store"
                      })]
                    })
                  }];
                case "create":
                  return [{
                    ...kk,
                    icon: "star-christmas"
                  }];
                case "socials":
                  return [{
                    ...kk,
                    icon: "arrow-up-right-from-square"
                  }];
                case "videos":
                  return [{
                    ...kk,
                    glyph: (0, Kk.jsx)(rr.b, {})
                  }];
                case "friends":
                  return wk ? [kk, {
                    id: "party",
                    label: "Party",
                    icon: "party-horn",
                    railRank: null,
                    run: Hk.i
                  }] : [kk];
                default:
                  return [kk]
              }
            }));
            if (rk) {
              const kk = Tk.findIndex((kk => "videos" === kk.id || "socials" === kk.id));
              Tk.splice(-1 === kk ? Tk.length : kk, 0, {
                id: "picks",
                label: "Change picks",
                icon: "gamepad",
                railRank: null,
                run: kr
              })
            }
            return Tk.push({
              id: "more",
              label: "Profile",
              icon: "user",
              glyph: Qk,
              railRank: null,
              run: Rk
            }), Tk
          }(kk, Rk, {
            canChangePicks: Tk,
            stripShowsGifting: ck,
            profileGlyph: Uk,
            party: rk
          }), Yk)
        }
      })
    }
    var yr;
    const Ur = function(kk) {
        let {
          denseTablets: Rk
        } = kk;
        return document.documentElement.classList.add("HomeDesign-H1", "HomeDesign-H10"), document.documentElement.classList.toggle("H10DenseTablets", Rk), {
          slots: {
            Home: Jj,
            PassStrip: Wj,
            InterestStrip: Wj,
            RecentlyPlayed: Wj,
            LeftGamePrompt: Wj,
            GameRows: ej
          }
        }
      }({
        denseTablets: !1
      }),
      {
        PassStrip: Ar,
        ...Cr
      } = null !== (yr = Ur.slots) && void 0 !== yr ? yr : {},
      Er = {
        ...Ur,
        slots: {
          ...Cr,
          Home: cr,
          InterestStrip: function() {
            const {
              stripAsks: kk
            } = (0, SR.A)(), Rk = (0, Pj.j)(), {
              partySheetShown: jk
            } = (0, ck.p)(["partySheetShown"]), rk = (0, yk.k)();
            return (0, wk.useEffect)((() => {
              !kk || Rk || jk || rk || !0 !== Kj.k.getItem(Mj) && (Kj.k.setItem(Mj, !0), (0, Oj.showInterestPopup)())
            }), [kk, Rk, jk, rk]), null
          },
          GameRows: function(kk) {
            return (0, Kk.jsx)(ej, {
              ...kk,
              asksInline: !1
            })
          }
        }
      };
    var Gr = jk(1308);

    function Lr(kk) {
      var Rk, jk, rk;
      const Yk = Gr.b["tablet" === (0, nk.e)() ? "tablet" : "phone"],
        Qk = kk => {
          const Rk = Yk.indexOf(String(kk.key));
          return -1 === Rk ? Yk.length : Rk
        },
        wk = kk.flat(),
        Tk = wk.flatMap((kk => kk.thumbnails)).map(((kk, Rk) => ({
          tile: kk,
          index: Rk,
          rank: Qk(kk)
        }))).sort(((kk, Rk) => kk.rank - Rk.rank || kk.index - Rk.index)).map((kk => {
          let {
            tile: Rk
          } = kk;
          return Rk
        })),
        ck = (null !== (Rk = kk[0]) && void 0 !== Rk ? Rk : []).reduce(((kk, Rk) => kk + Rk.thumbnails.length), 0);
      return [
        [{
          leading: null !== (jk = null === (rk = wk.find((kk => null !== kk.leading))) || void 0 === rk ? void 0 : rk.leading) && void 0 !== jk ? jk : null,
          thumbnails: Tk.slice(0, ck)
        }],
        [{
          leading: null,
          thumbnails: Tk.slice(ck)
        }]
      ]
    }
    const Dr = ["home", "friends", "shop", "more", "party", "search", "create", "alerts", "gifting"],
      br = ["settings", "videos", "socials", "apps", "install", "picks"];
    document.documentElement.classList.add("HomeDesign-H12");
    const Br = {
      ...Er,
      slots: {
        ...Er.slots,
        Home: function(kk) {
          return (0, Kk.jsx)(cr, {
            ...kk,
            giftingInBar: !0,
            friendsBadgeCounts: !0,
            party: !0,
            order: Dr,
            inSheet: br
          })
        },
        GameRows: function(kk) {
          return (0, Kk.jsx)(ej, {
            ...kk,
            tilePages: Lr(kk.tilePages),
            asksInline: !1
          })
        }
      }
    };
    var Ir = jk(446),
      dr = jk(4508);
    const lr = {
        revealSelected: !1,
        navOnPages: !0,
        ccuBadge: !1
      },
      Sr = (0, wk.createContext)(lr);

    function qr() {
      return (0, wk.useContext)(Sr)
    }

    function nr(kk, Rk) {
      let {
        homePaths: jk = []
      } = Rk;
      return "/" === kk || jk.some((Rk => kk.startsWith(Rk)))
    }
    const Kr = ["home", "friends", "shop", "player", "party", "search", "create", "alerts", "gifting", "settings", "achievements"],
      ar = (0, wk.createContext)(null);

    function pr(kk) {
      let {
        ccu: Rk
      } = kk;
      return (0, Kk.jsxs)(Kk.Fragment, {
        children: [(0, Kk.jsx)(rj.c, {
          loading: !1,
          showFace: !0
        }), null !== Rk && (0, Kk.jsxs)("span", {
          className: "H16Ccu",
          children: [(0, Kk.jsx)("span", {
            className: "H16CcuDot"
          }), Rk]
        })]
      })
    }

    function zr(kk) {
      mk(), yk.g.openPage(kk)
    }

    function Fr() {
      mk(), yk.g.close()
    }

    function Hr(kk) {
      let {
        fixed: Rk
      } = kk;
      const jk = function() {
          const {
            t: kk
          } = (0, nR.D)(), {
            pathname: Rk
          } = (0, Tk.v)(), jk = (0, yk.k)(), Yk = (0, yk.o)(), Qk = hk(), ck = (0, DR.j)(), Uk = (0, wk.useContext)(ar), Ak = XR(), {
            userContext: Ck
          } = (0, jr.d)(), Ek = Bj(!0), Gk = qr(), {
            ccuBadge: Lk,
            adjustActions: Dk
          } = Gk, bk = (0, dr.l)(), Bk = null === bk ? "-" : (0, Ir.N)((0, dr.d)(bk)), Ik = "/" === Rk, dk = jk || Qk, lk = kk => Yk === kk && !Qk, Sk = oR({
            isHomeRoot: Ik,
            tablet: Ak.tablet && !Ak.bar,
            openFriends: () => {
              zr(rk.r.SOCIAL)
            },
            goHome: () => {
              var kk;
              Ik && !dk && (null === Uk || void 0 === Uk || null === (kk = Uk.current) || void 0 === kk || kk.scrollTo({
                top: 0,
                behavior: "smooth"
              })), Fr()
            },
            scrollToVideos: () => {}
          }).flatMap((jk => {
            switch (jk.id) {
              case "home":
                return [{
                  ...jk,
                  label: "bloxd.io",
                  glyph: (0, Kk.jsx)(pr, {
                    ccu: Lk ? null : Bk
                  }),
                  badge: Lk ? {
                    text: Bk,
                    online: !0,
                    icon: "user"
                  } : void 0,
                  current: nr(Rk, Gk) && !dk
                }];
              case "friends":
                return [{
                  ...jk,
                  label: "Friends",
                  badge: Ek,
                  secondBadge: void 0,
                  current: lk(rk.r.SOCIAL)
                }];
              case "shop":
                return [{
                  ...jk,
                  label: kk("store:title"),
                  glyph: (0, Kk.jsxs)(Kk.Fragment, {
                    children: [(0, Kk.jsx)(kj.M, {}), (0, Kk.jsx)(fR.e, {
                      name: "store"
                    })]
                  }),
                  current: lk(rk.r.COSMETIC_SHOP),
                  run: () => {
                    var kk;
                    mk(), null === (kk = jk.run) || void 0 === kk || kk.call(jk)
                  }
                }];
              case "create":
                return [{
                  ...jk,
                  icon: "star-christmas",
                  current: Rk.startsWith("/studio") && !dk,
                  run: Fr
                }];
              case "settings":
                return [{
                  ...jk,
                  current: lk(rk.r.SETTINGS),
                  run: () => {
                    zr(rk.r.SETTINGS)
                  }
                }];
              case "search":
                return [{
                  ...jk,
                  run: () => {
                    var kk;
                    Fr(), null === (kk = jk.run) || void 0 === kk || kk.call(jk)
                  }
                }];
              case "gifting":
                return [{
                  ...jk,
                  current: lk(rk.r.SEASON_PASS) && "gifting" === ck,
                  run: () => {
                    var kk;
                    mk(), null === (kk = jk.run) || void 0 === kk || kk.call(jk)
                  }
                }];
              case "alerts":
                return [jk];
              default:
                return []
            }
          }));
          Sk.push({
            id: "player",
            label: "Player",
            icon: "user",
            glyph: (0, Kk.jsx)(Rr.d, {
              cosmetics: {
                ...Ck.getPlayerCosmetics()
              }
            }),
            railRank: null,
            current: lk(rk.r.CUSTOMISATION),
            run: () => {
              zr(rk.r.CUSTOMISATION)
            }
          }, {
            id: "party",
            label: "Party",
            icon: "party-horn",
            railRank: null,
            current: Qk,
            run: Pk
          }, {
            id: "achievements",
            label: "Achieve\xadments",
            icon: "trophy",
            railRank: null,
            current: lk(rk.C),
            run: () => {
              zr(rk.C)
            }
          });
          const qk = Kr.flatMap((kk => Sk.filter((Rk => Rk.id === kk))));
          return void 0 === Dk ? qk : Dk(qk)
        }(),
        {
          revealSelected: Yk,
          navHidden: ck
        } = qr(),
        Uk = void 0 !== ck && ck(),
        Ak = XR(),
        [Ck, Ek] = xR(),
        Gk = vR(Ck, NR());
      if ((0, wk.useLayoutEffect)((() => {
          if (Uk) return;
          const kk = document.documentElement.classList;
          return kk.toggle("H16NavOnBottom", Ak.bar), kk.toggle("H16NavOnLeft", !Ak.bar && "left" === Gk), kk.toggle("H16NavOnRight", !Ak.bar && "right" === Gk), () => {
            kk.remove("H16NavOnBottom", "H16NavOnLeft", "H16NavOnRight")
          }
        }), [Ak.bar, Gk, Uk]), Uk) return null;
      const Lk = (0, Kk.jsxs)(Kk.Fragment, {
        children: [(0, Kk.jsx)("div", {
          className: "H1InsetProbe H1InsetProbeLeft",
          ref: Ek.left
        }), (0, Kk.jsx)("div", {
          className: "H1InsetProbe H1InsetProbeRight",
          ref: Ek.right
        }), (0, Kk.jsx)("div", {
          className: "H1InsetProbe H1InsetProbeBottom",
          ref: Ek.bottom
        }), (0, Kk.jsx)(wr, {
          actions: jk,
          open: null,
          revealSelected: Yk
        })]
      });
      return Rk ? (0, Fk.createPortal)((0, Kk.jsx)("div", {
        className: Qk()("H16NavFrame", "left" === Gk ? "H1RailLeft" : "H1RailRight", {
          H1ShellBar: Ak.bar,
          H1ShellTablet: Ak.tablet
        }),
        children: Lk
      }), document.body) : Lk
    }

    function Zr(kk) {
      let {
        options: Rk
      } = kk;
      return (0, Kk.jsxs)(Sr.Provider, {
        value: Rk,
        children: [Rk.navOnPages && (0, Kk.jsx)(Hr, {
          fixed: !0
        }), (0, Kk.jsx)(gk, {})]
      })
    }
    const or = {
      Nav: function(kk) {
        const {
          menuCoversPage: Rk
        } = (0, ck.p)(["menuCoversPage"]), jk = qr(), {
          pathname: rk
        } = (0, Tk.v)();
        return Rk || !jk.navOnPages && !nr(rk, jk) ? null : (0, Kk.jsx)(Hr, {
          fixed: !1
        })
      },
      documentScrolls: !1,
      sheetLabel: "Player",
      tileFlips: !1,
      mapActions: () => []
    };

    function tr(kk) {
      let {
        options: Rk = lr,
        ...jk
      } = kk;
      const {
        FooterLinks: rk
      } = Rk, Yk = (0, wk.useMemo)((() => ({
        ...or,
        FooterLinks: rk
      })), [rk]);
      return (0, Kk.jsx)(Sr.Provider, {
        value: Rk,
        children: (0, Kk.jsxs)(ar.Provider, {
          value: jk.scrollRef,
          children: [(0, Kk.jsx)(Jj, {
            ...jk,
            look: Yk
          }), jk.menuCoversPage && Rk.navOnPages && (0, Kk.jsx)(Hr, {
            fixed: !0
          }), (0, Kk.jsx)(gk, {})]
        })
      })
    }
    document.documentElement.classList.add("HomeDesign-H12", "HomeDesign-H14");
    const Xr = {
      ...Br,
      slots: {
        ...Br.slots,
        Home: tr
      },
      closeButtons: !0,
      pageNav: function() {
        return (0, Kk.jsx)(Zr, {
          options: lr
        })
      }
    };
    document.documentElement.classList.add("HomeDesign-H16");
    const xr = {
      revealSelected: !0,
      navOnPages: !0,
      ccuBadge: !1
    };
    const Jr = {
      ...Xr,
      slots: {
        ...Xr.slots,
        Home: function(kk) {
          return (0, Kk.jsx)(tr, {
            ...kk,
            options: xr
          })
        }
      },
      pageNav: function() {
        return (0, Kk.jsx)(Zr, {
          options: xr
        })
      }
    };
    document.documentElement.classList.add("HomeDesign-H17");
    const Nr = {
      revealSelected: !0,
      navOnPages: !1,
      ccuBadge: !1
    };
    const vr = {
      ...Jr,
      slots: {
        ...Jr.slots,
        Home: function(kk) {
          return (0, Kk.jsx)(tr, {
            ...kk,
            options: Nr
          })
        }
      },
      pageNav: function() {
        return (0, Kk.jsx)(Zr, {
          options: Nr
        })
      }
    };
    document.documentElement.classList.add("HomeDesign-H18", "HomeDesign-H17");
    const fr = {
      revealSelected: !0,
      navOnPages: !1,
      ccuBadge: !0
    };
    const ir = {
        ...vr,
        slots: {
          ...vr.slots,
          Home: function(kk) {
            return (0, Kk.jsx)(tr, {
              ...kk,
              options: fr
            })
          }
        },
        pageNav: function() {
          return (0, Kk.jsx)(Zr, {
            options: fr
          })
        },
        closeToHome: function() {
          mk(), yk.g.close(), "/" !== window.location.pathname && (0, TR.navigatePreserveSearch)("/")
        }
      },
      Vr = ["home", "friends", "shop", "player", "achievements", "party", "search", "gifting", "create", "settings", "alerts"],
      sr = ["home", "friends", "shop", "player", "gifting", "achievements", "party", "search", "create", "settings", "alerts"];

    function ur(kk) {
      const {
        tablet: Rk
      } = XR(), jk = RR();
      return (Rk ? sr : Vr).flatMap((Rk => kk.filter((kk => kk.id === Rk)).map((kk => "alerts" === kk.id ? {
        ...kk,
        current: jk,
        run: () => {
          mk(), yk.g.close(), Mk(!0)
        }
      } : {
        ...kk,
        current: !0 === kk.current && !jk,
        run: () => {
          var Rk;
          kR(), null === (Rk = kk.run) || void 0 === Rk || Rk.call(kk)
        }
      }))))
    }

    function Pr() {
      const {
        menuCoversPage: kk
      } = (0, ck.p)(["menuCoversPage"]);
      return (0, wk.useLayoutEffect)((() => {
        const Rk = document.documentElement.classList;
        return Rk.toggle("H20MenuOnHome", kk), () => {
          Rk.remove("H20MenuOnHome")
        }
      }), [kk]), null
    }
    var mr = jk(4441);
    document.documentElement.classList.add("HomeDesign-H19", "HomeDesign-H18", "HomeDesign-H17");
    const hr = {
      revealSelected: !0,
      navOnPages: !1,
      ccuBadge: !0,
      adjustActions: ur,
      FooterLinks: function() {
        const {
          t: kk
        } = (0, nR.D)(), Rk = (0, qR.e)();
        return (0, Kk.jsxs)(Kk.Fragment, {
          children: [mr.m && (0, Kk.jsx)("button", {
            type: "button",
            className: "H20FooterLink",
            onClick: () => {
              (0, mr.i)(kk, Rk, "home_mobile_popup")
            },
            children: "Get the app"
          }), (0, Kk.jsx)("button", {
            type: "button",
            className: "H20FooterLink",
            onClick: () => {
              (0, mr.k)(kk)
            },
            children: "Follow us"
          })]
        })
      },
      homePaths: ["/custom-games"]
    };

    function gr(kk) {
      let {
        options: Rk,
        ...jk
      } = kk;
      return (0, Kk.jsxs)(Kk.Fragment, {
        children: [(0, Kk.jsx)(tr, {
          ...jk,
          options: Rk
        }), (0, Kk.jsx)(jR, {}), (0, Kk.jsx)(Pr, {})]
      })
    }

    function er(kk) {
      let {
        options: Rk
      } = kk;
      return (0, Kk.jsxs)(Kk.Fragment, {
        children: [(0, Kk.jsx)(Zr, {
          options: Rk
        }), (0, Kk.jsx)(jR, {}), (0, Kk.jsx)(Pr, {})]
      })
    }
    const Wr = {
      ...ir,
      slots: {
        ...ir.slots,
        Home: function(kk) {
          return (0, Kk.jsx)(gr, {
            ...kk,
            options: hr
          })
        },
        LeftGamePrompt: void 0
      },
      pageNav: function() {
        return (0, Kk.jsx)(er, {
          options: hr
        })
      },
      closeToHome: () => {
        var kk;
        kR(), null === (kk = ir.closeToHome) || void 0 === kk || kk.call(ir)
      },
      menusHoldHomeExtras: !0
    };

    function Or(kk) {
      const {
        t: Rk
      } = (0, nR.D)(), jk = {
        id: "socials",
        label: "Follow us",
        icon: "arrow-up-right-from-square",
        railRank: null,
        run: () => {
          mk(), kR(), yk.g.close(), (0, mr.k)(Rk)
        }
      };
      return [...ur(kk), jk]
    }
    document.documentElement.classList.add("HomeDesign-H20", "HomeDesign-H19", "HomeDesign-H18", "HomeDesign-H17");
    const Mr = {
      revealSelected: !0,
      navOnPages: !1,
      ccuBadge: !0,
      adjustActions: Or,
      FooterLinks: function() {
        const {
          t: kk
        } = (0, nR.D)(), Rk = (0, qR.e)();
        return mr.m ? (0, Kk.jsx)("button", {
          type: "button",
          className: "H20FooterLink",
          onClick: () => {
            (0, mr.i)(kk, Rk, "home_mobile_popup")
          },
          children: "Get the app"
        }) : null
      },
      homePaths: ["/custom-games"]
    };
    const kY = {
      ...Wr,
      slots: {
        ...Wr.slots,
        Home: function(kk) {
          return (0, Kk.jsx)(gr, {
            ...kk,
            options: Mr
          })
        }
      },
      pageNav: function() {
        return (0, Kk.jsx)(er, {
          options: Mr
        })
      }
    };
    document.documentElement.classList.add("HomeDesign-H21", "HomeDesign-H20", "HomeDesign-H19", "HomeDesign-H18", "HomeDesign-H17");
    const RY = {
        ...kY
      },
      jY = "h23BackDepth";

    function rY(kk) {
      const Rk = "object" === typeof kk && null !== kk ? Reflect.get(kk, jY) : void 0;
      return "number" === typeof Rk ? Rk : 0
    }
    const YY = new class {
      constructor() {
        this.layers = [], this.dropQueued = !1, this.skipStale = !1, this.handOver = !1, this.backToHome = !1, this.closedThisTask = 0, this.held = !1, this.entryless = 0, this.onPopState = () => {
          if (this.held) return;
          const kk = rY(window.history.state),
            Rk = this.layers.length > kk;
          let jk = !1;
          for (; this.layers.length > kk;) {
            var rk;
            !1 === (null === (rk = this.layers.pop()) || void 0 === rk ? void 0 : rk.close()) && (jk = !0)
          }
          jk || (this.backToHome && Rk && kk > 0 && kk === this.layers.length ? setTimeout((() => {
            const kk = window.history.state,
              Rk = "object" === typeof kk && null !== kk ? Reflect.get(kk, "idx") : void 0;
            window.history.go(-(rY(kk) + ("number" === typeof Rk ? Rk : 0)))
          }), 0) : this.skipStale && kk > this.layers.length && window.history.go(this.layers.length - kk))
        }, window.addEventListener("popstate", this.onPopState)
      }
      open(kk) {
        const Rk = {
          close: kk
        };
        if (this.held) return this.layers.push(Rk), this.entryless++, Rk;
        const jk = this.handOver && this.closedThisTask > 0 && rY(window.history.state) === this.layers.length + this.closedThisTask;
        this.layers.push(Rk);
        const rk = {
          ...window.history.state,
          [jY]: this.layers.length
        };
        return jk ? (this.closedThisTask--, window.history.replaceState(rk, "")) : window.history.pushState(rk, ""), Rk
      }
      skipStaleEntries() {
        this.skipStale = !0
      }
      handOverClosedEntries() {
        this.handOver = !0
      }
      backClosesToHome(kk) {
        this.backToHome = kk
      }
      closed(kk) {
        const Rk = this.layers.indexOf(kk);
        if (-1 === Rk) return;
        const jk = Rk >= this.layers.length - this.entryless;
        this.layers.splice(Rk, 1), jk ? this.entryless-- : (this.closedThisTask++, this.dropQueued || (this.dropQueued = !0, queueMicrotask((() => {
          this.dropQueued = !1, this.closedThisTask = 0;
          const kk = rY(window.history.state) - (this.layers.length - this.entryless);
          kk > 0 && window.history.go(-kk)
        }))))
      }
      hold() {
        this.held = !0
      }
      release() {
        if (!this.held) return;
        this.held = !1, this.entryless = 0;
        const kk = rY(window.history.state);
        if (kk > this.layers.length) window.history.go(this.layers.length - kk);
        else
          for (let Rk = kk + 1; Rk <= this.layers.length; Rk++) window.history.pushState({
            ...window.history.state,
            [jY]: Rk
          }, "")
      }
      isHeld() {
        return this.held
      }
    };

    function QY() {
      YY.release()
    }

    function wY(kk) {
      YY.backClosesToHome(kk)
    }

    function TY(kk, Rk) {
      const jk = (0, wk.useRef)(Rk);
      jk.current = Rk;
      const [rk, Yk] = (0, wk.useState)(0);
      (0, wk.useEffect)((() => {
        if (!kk) return;
        const Rk = YY.open((() => {
          const kk = !1 !== jk.current();
          return Yk((kk => kk + 1)), kk
        }));
        return () => {
          YY.closed(Rk)
        }
      }), [kk, rk])
    }

    function cY() {
      yk.g.back()
    }

    function yY() {
      ck.c.set({
        searchOpen: !1
      })
    }

    function UY() {
      const {
        menuStack: kk,
        searchOpen: Rk,
        gameState: jk
      } = (0, ck.p)(["menuStack", "searchOpen", "gameState"]), rk = "inGame" !== jk;
      return TY(rk && kk.length > 0, cY), TY(hk(), mk), TY(RR(), kR), TY(rk && Rk, yY), TY(function() {
        const [kk, Rk] = (0, wk.useState)(bR.NotificationProvider.hasPopup());
        return (0, wk.useEffect)((() => {
          const kk = () => {
            Rk(bR.NotificationProvider.hasPopup())
          };
          return kk(), bR.NotificationProvider.subscribePopupChanges(kk)
        }), []), kk
      }(), Hj.m), null
    }
    document.documentElement.classList.add("HomeDesign-H22", "HomeDesign-H21", "HomeDesign-H20", "HomeDesign-H19", "HomeDesign-H18", "HomeDesign-H17");
    const AY = {
      ...RY,
      slots: {
        ...RY.slots,
        Home: function(kk) {
          return (0, Kk.jsxs)(Kk.Fragment, {
            children: [(0, Kk.jsx)(gr, {
              ...kk,
              options: Mr
            }), (0, Kk.jsx)(UY, {})]
          })
        }
      },
      pageNav: function() {
        return (0, Kk.jsxs)(Kk.Fragment, {
          children: [(0, Kk.jsx)(er, {
            options: Mr
          }), (0, Kk.jsx)(UY, {})]
        })
      }
    };
    document.documentElement.classList.add("HomeDesign-H23", "HomeDesign-H22", "HomeDesign-H21", "HomeDesign-H20", "HomeDesign-H19", "HomeDesign-H18", "HomeDesign-H17"), YY.skipStaleEntries();
    const CY = {
      ...AY,
      noSidebar: !0,
      changePicks: kr,
      searchCloseButton: !0,
      closeToHome: () => {
        var kk;
        ck.c.set({
          searchOpen: !1
        }), null === (kk = AY.closeToHome) || void 0 === kk || kk.call(AY)
      }
    };
    document.documentElement.classList.add("HomeDesign-H24", "HomeDesign-H23", "HomeDesign-H22", "HomeDesign-H21", "HomeDesign-H20", "HomeDesign-H19", "HomeDesign-H18", "HomeDesign-H17"), YY.handOverClosedEntries(), (0, QR.d)((() => {
      (0, rR.b)() && Promise.all([jk.e(105), jk.e(158), jk.e(161), jk.e(296), jk.e(152), jk.e(227), jk.e(113), jk.e(294), jk.e(111), jk.e(205), jk.e(307), jk.e(186), jk.e(292), jk.e(266)]).then((() => jk(38865))).then((kk => kk.preloadAchievementsBody())).then((() => (0, wR.d)(YR.V))).catch((kk => {
        console.error("H25: failed to preload the achievements page", kk)
      }))
    }));
    const EY = {
      ...CY,
      badgePickScrollsOnlyUnderSheet: !0
    };
    document.documentElement.classList.add("HomeDesign-H25", "HomeDesign-H24", "HomeDesign-H23", "HomeDesign-H22", "HomeDesign-H21", "HomeDesign-H20", "HomeDesign-H19", "HomeDesign-H18", "HomeDesign-H17"), wY(!0);
    const GY = {
      ...EY,
      pickerCloseButton: !0
    };
    document.documentElement.classList.add("HomeDesign-H26");
    const LY = {
      ...GY
    };
    document.documentElement.classList.add("HomeDesign-H27");
    const DY = "/" === window.location.pathname;

    function bY(kk) {
      const Rk = window.history.state,
        jk = "object" === typeof Rk && null !== Rk ? Reflect.get(Rk, kk) : void 0;
      return "number" === typeof jk ? jk : 0
    }

    function BY() {
      return bY("idx")
    }

    function IY() {
      return bY("h23BackDepth")
    }
    const dY = {
      ...LY,
      closeToHome: function() {
        const kk = "/" === window.location.pathname,
          Rk = IY();
        ck.c.set({
          searchOpen: !1
        }), kR(), mk(), yk.g.close(), kk || setTimeout((() => {
          if (DY) return void("/" !== window.location.pathname && BY() > 0 && window.history.go(-BY()));
          const kk = "/" === window.location.pathname ? Rk : IY();
          if (kk > 0) {
            const Rk = window.history.state;
            window.addEventListener("popstate", (() => {
              ! function(kk) {
                window.history.replaceState(kk, "", `/${window.location.search}`)
              }(Rk)
            }), {
              once: !0,
              capture: !0
            }), window.history.go(-kk)
          } else "/" !== window.location.pathname && ck.c.get("router").navigate({
            pathname: "/",
            search: window.location.search
          }, {
            replace: !0
          })
        }), 50)
      }
    };
    document.documentElement.classList.add("HomeDesign-H28");
    const lY = {
      ...dY
    };
    var SY = jk(2075),
      qY = jk(38659);
    const nY = ["home", "settings"],
      KY = ["search", "socials"];

    function aY(kk) {
      YY.hold(), (0, qY.d)(), queueMicrotask(kk), (0, qY.b)(QY)
    }

    function pY() {
      const {
        searchOpen: kk
      } = (0, ck.p)(["searchOpen"]);
      (0, wk.useLayoutEffect)((() => {
        const Rk = document.documentElement.classList;
        return Rk.toggle("H31SearchOpen", kk), () => {
          Rk.remove("H31SearchOpen")
        }
      }), [kk])
    }

    function zY(kk) {
      let {
        options: Rk
      } = kk;
      const {
        t: jk
      } = (0, nR.D)(), {
        pathname: rk
      } = (0, Tk.v)(), {
        menuCoversPage: Yk,
        searchOpen: Qk
      } = (0, ck.p)(["menuCoversPage", "searchOpen"]), yk = !Yk && !Qk && nr(rk, Rk);
      return pY(), (0, wk.useLayoutEffect)((() => (document.documentElement.classList.toggle("H31SearchBoxShown", yk), () => {
        document.documentElement.classList.remove("H31SearchBoxShown")
      })), [yk]), yk ? (0, Kk.jsxs)("button", {
        type: "button",
        className: "H31SearchBox",
        onClick: () => {
          ck.c.set({
            searchOpen: !0
          })
        },
        children: [(0, Kk.jsx)(fR.e, {
          name: "magnifying-glass"
        }), (0, Kk.jsx)("span", {
          className: "H31SearchBoxLabel",
          children: jk("general:search")
        })]
      }) : null
    }
    document.documentElement.classList.add("HomeDesign-H29", "HomeDesign-H28");
    const FY = {
      ...Mr,
      navOnPages: !0,
      adjustActions: function(kk) {
        const Rk = Or(kk).map((kk => {
            const {
              run: Rk
            } = kk;
            return "shop" === kk.id || void 0 === Rk || void 0 !== kk.to ? kk : {
              ...kk,
              run: () => {
                (0, Uk.h)(yk.g.stack(), rk.r.COSMETIC_SHOP) && (0, SY.m)(window.location.pathname) ? aY(Rk): Rk()
              }
            }
          })),
          jk = kk => kk.flatMap((kk => Rk.filter((Rk => Rk.id === kk)))),
          Yk = jk(nY),
          Qk = jk(KY);
        return [...Yk, ...Rk.filter((kk => !Yk.includes(kk) && !Qk.includes(kk))), ...Qk]
      },
      navHidden: function() {
        const kk = (0, yk.o)(),
          Rk = (0, Lk.o)(Dk.g);
        return kk === rk.r.CUSTOMISATION || kk === rk.r.SETTINGS && !Rk
      }
    };
    const HY = {
      ...lY,
      slots: {
        ...lY.slots,
        Home: function(kk) {
          return (0, Kk.jsxs)(Kk.Fragment, {
            children: [(0, Kk.jsx)(gr, {
              ...kk,
              options: FY
            }), (0, Kk.jsx)(UY, {}), (0, Kk.jsx)(zY, {
              options: FY
            })]
          })
        }
      },
      ads: {
        anchor: "on"
      },
      pageNav: function() {
        return (0, Kk.jsxs)(Kk.Fragment, {
          children: [(0, Kk.jsx)(er, {
            options: FY
          }), (0, Kk.jsx)(UY, {})]
        })
      },
      navigationKeepsSearch: function() {
        return YY.isHeld()
      }
    };
    document.documentElement.classList.add("HomeDesign-H31", "HomeDesign-H29", "HomeDesign-H28");
    const ZY = {
        ...HY,
        slots: {
          ...HY.slots,
          Home: function(kk) {
            return pY(), (0, Kk.jsxs)(Kk.Fragment, {
              children: [(0, Kk.jsx)(gr, {
                ...kk,
                options: FY
              }), (0, Kk.jsx)(UY, {})]
            })
          }
        }
      },
      oY = {
        ...FY,
        navHidden: void 0
      };
    var tY = jk(4648);

    function XY() {
      const kk = function() {
        const kk = (0, yk.o)() === rk.r.COSMETIC_SHOP,
          [Rk, jk] = (0, wk.useState)(null);
        return (0, wk.useEffect)((() => {
          var Rk;
          if (!kk) return void jk(null);
          const rk = () => {
            jk(document.querySelector(".EverythingMenuContainer .CosmeticShopGiftToggle"))
          };
          rk();
          const Yk = new MutationObserver(rk);
          return Yk.observe(null !== (Rk = document.querySelector(".EverythingMenuContainer")) && void 0 !== Rk ? Rk : document.body, {
            childList: !0,
            subtree: !0
          }), () => {
            Yk.disconnect()
          }
        }), [kk]), Rk
      }();
      return (0, wk.useLayoutEffect)((() => {
        if (null === kk) return;
        const Rk = document.documentElement.classList;
        return Rk.add("H35GiftRowBalanceShown"), () => {
          Rk.remove("H35GiftRowBalanceShown")
        }
      }), [kk]), null === kk ? null : (0, Fk.createPortal)((0, Kk.jsx)(tY.d, {
        source: "menuWallet",
        className: "MenuBarWallet H35GiftRowWallet"
      }), kk)
    }
    document.documentElement.classList.add("HomeDesign-H33", "HomeDesign-H31", "HomeDesign-H29", "HomeDesign-H28");
    const xY = {
      ...ZY,
      slots: {
        ...ZY.slots,
        Home: function(kk) {
          return pY(), (0, Kk.jsxs)(Kk.Fragment, {
            children: [(0, Kk.jsx)(gr, {
              ...kk,
              options: oY
            }), (0, Kk.jsx)(UY, {}), (0, Kk.jsx)(XY, {})]
          })
        }
      },
      pageNav: function() {
        return pY(), (0, Kk.jsxs)(Kk.Fragment, {
          children: [(0, Kk.jsx)(er, {
            options: oY
          }), (0, Kk.jsx)(UY, {}), (0, Kk.jsx)(zk, {})]
        })
      },
      ads: {
        anchor: "on",
        everyPage: !0
      },
      blockPassTargetClearOfFinal: !0,
      tabbedMenusInBar: !0
    };

    function JY(kk) {
      let {
        options: Rk
      } = kk;
      const jk = (0, MR.usePurchasesAllowed)(),
        {
          pathname: rk
        } = (0, Tk.v)(),
        {
          menuCoversPage: Yk,
          searchOpen: Qk
        } = (0, ck.p)(["menuCoversPage", "searchOpen"]),
        yk = function(kk) {
          const [Rk, jk] = (0, wk.useState)(null);
          return (0, wk.useLayoutEffect)((() => {
            if (!kk) return void jk(null);
            let Rk = 0,
              rk = 0;
            const Yk = () => {
              const kk = document.querySelector(".HomePage .CenteredDivMiddle > .SeasonPassStripBar");
              null !== kk || ++Rk >= 60 ? jk(kk) : rk = requestAnimationFrame(Yk)
            };
            return Yk(), () => {
              cancelAnimationFrame(rk)
            }
          }), [kk]), Rk
        }(jk && !Yk && !Qk && nr(rk, Rk));
      return null === yk ? null : (0, Fk.createPortal)((0, Kk.jsx)(tY.d, {
        source: "menuWallet",
        className: "H37StripBalance",
        boxed: !0
      }), yk)
    }
    const NY = {
      full: 2 / 3,
      square: 1
    };
    var vY = jk(38665),
      fY = jk(3134),
      iY = jk(38674),
      VY = jk(7192);

    function sY() {
      Promise.resolve().then((() => jk(7281))).then((kk => kk.matchmakingLibrariesPromise)).then((kk => kk.loadCharacterCustomisationUI())).catch((kk => {
        console.warn("The Player page's chunk didn't load ahead: its open loads it", kk)
      }))
    }
    wY(!1), document.documentElement.classList.add("HomeDesign-H35", "HomeDesign-H33", "HomeDesign-H31", "HomeDesign-H29", "HomeDesign-H28"),
      function(kk) {
        const Rk = document.documentElement.style;
        for (const [jk, rk] of Object.entries(kk))
          for (const [kk, Yk] of Object.entries(rk)) Rk.setProperty(`--home-tile-target-${jk}-${kk}`, `${Yk.tileWidth}px`), Rk.setProperty(`--home-tile-height-per-width-${jk}-${kk}`, String(NY[Yk.shape]));
        (0, uj.b)()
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
    const uY = {
        ...xY,
        slots: {
          ...xY.slots,
          Home: function(kk) {
            return pY(),
              function() {
                const [kk] = (0, wk.useState)(vY.g), [Rk] = (0, wk.useState)((() => !(0, fY.h)())), jk = (0, VY.e)(), rk = (0, yk.k)(), {
                  gameState: Yk
                } = (0, ck.p)(["gameState"]), Qk = kk && jk;
                (0, wk.useEffect)((() => {
                  if (Qk) return (0, QR.d)(sY)
                }), [Qk]), (0, iY.d)(Qk && Rk && !rk && "landingPage" === Yk)
              }(), (0, Kk.jsxs)(Kk.Fragment, {
                children: [(0, Kk.jsx)(gr, {
                  ...kk,
                  options: oY
                }), (0, Kk.jsx)(UY, {}), (0, Kk.jsx)(JY, {
                  options: oY
                }), (0, Kk.jsx)(XY, {})]
              })
          }
        },
        balanceBesidePageX: !0,
        fitStripSeasonName: !0,
        closeToHome: void 0,
        partyPageUnderPopups: !0,
        backOnGameAndCreatePages: !0,
        pageTitles: {
          [rk.r.SOCIAL]: "socialBar:friends",
          [rk.r.CUSTOMISATION]: "general:player",
          party: "socialBar:party",
          [rk.r.SETTINGS]: "general:settings"
        }
      },
      PY = "H37"
  },
  38665: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => wk,
      g: () => Qk
    });
    const rk = 2;

    function Yk(kk) {
      var Rk;
      return !0 !== (null === kk || void 0 === kk ? void 0 : kk.saveData) && !/2g$/.test(null !== (Rk = null === kk || void 0 === kk ? void 0 : kk.effectiveType) && void 0 !== Rk ? Rk : "")
    }

    function Qk() {
      return Yk(navigator.connection)
    }

    function wk(kk) {
      return function(kk, Rk, jk) {
        return void 0 !== kk && Yk(kk) && "cellular" !== kk.type && (jk || void 0 !== Rk && Rk > 0 && Rk <= rk)
      }(navigator.connection, navigator.hardwareConcurrency, kk)
    }
  },
  13113: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => Yk,
      f: () => rk
    });
    const rk = "skyblockSkills",
      Yk = "skills_test_gym"
  },
  38610: () => {}
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);