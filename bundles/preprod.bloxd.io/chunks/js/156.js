export const id = 156;
export const ids = [156];
export const modules = {
  8637: (PP, JP, RP) => {
    RP.r(JP), RP.d(JP, {
      default: () => cP
    });
    var AP = RP(71),
      fP = RP(1871),
      sP = RP(1337),
      SP = RP.n(sP),
      GP = RP(445),
      lP = RP(8653),
      wP = RP(1706),
      IP = RP(1857),
      gP = RP(6212),
      jP = RP(1784),
      vP = RP(5275),
      yP = RP(6218),
      zP = RP(2078),
      pP = RP(6210),
      xP = RP(1357),
      LP = RP(16),
      HP = RP(1843),
      ZP = RP(1453),
      nP = RP(115),
      DP = RP(1442),
      TP = RP(1797),
      hP = RP(433),
      aP = RP(8646),
      YP = RP(8660),
      iP = RP(1536);

    function WP(PP) {
      let {
        pack: JP,
        view: RP,
        favourite: AP,
        notice: fP
      } = PP;
      const {
        width: sP,
        height: GP
      } = lP.v.thumb, {
        live: gP
      } = JP;
      return (0, iP.jsx)("div", {
        className: "ShaderPackCard",
        children: (0, iP.jsxs)("div", {
          className: "ShaderPackCardTile",
          children: [(0, iP.jsxs)(IP.LinkPreserveSearch, {
            to: (0, aP.X)(JP.packId),
            className: "ShaderPackCardLink",
            children: [gP && (0, iP.jsx)("img", {
              className: "ShaderPackCardImage",
              src: (0, lP.x)(ZP.clientSideServerUrls.s3Url, gP, RP, "thumb"),
              width: sP,
              height: GP,
              loading: "lazy",
              alt: "",
              draggable: !1
            }), gP && (0, iP.jsx)(YP.c, {
              item: gP
            }), !gP && (0, iP.jsx)("div", {
              className: "ShaderPackCardImage ShaderPackCardImagePending",
              children: (0, iP.jsx)(wP.b, {
                name: "hourglass"
              })
            }), (0, iP.jsxs)("div", {
              className: "ShaderPackCardText",
              children: [fP && (0, iP.jsx)("div", {
                className: SP()("ShaderPackCardNotice", {
                  Warning: "warning" === fP.tone
                }),
                children: fP.text
              }), (0, iP.jsx)("div", {
                className: "ShaderPackCardName SmallTextBold",
                children: JP.name
              })]
            })]
          }), gP && (0, iP.jsxs)("div", {
            className: "ShaderPackCardStats",
            children: [(0, iP.jsxs)("div", {
              className: "ShaderPackCardUses SmallTextBold",
              children: [(0, iP.jsx)(wP.b, {
                name: "download"
              }), (0, hP.X)(gP.downloads)]
            }), AP && (0, iP.jsx)(jP.u, {
              onClick: AP.onToggle,
              isLiked: !0 === AP.isFavourite,
              isLoading: null === AP.isFavourite
            })]
          })]
        })
      })
    }
    var mP = RP(8664);

    function OP(PP) {
      let {
        results: JP,
        loading: RP,
        failed: AP,
        onRetry: fP,
        view: sP,
        previewView: GP
      } = PP;
      const {
        t: lP
      } = (0, DP.A)(), wP = (0, mP.k)(), IP = Date.now(), gP = null === JP ? 0 : "owned" === JP.kind ? JP.packs.length : JP.page.results.length;
      return (0, iP.jsxs)("div", {
        className: SP()("ShaderPackBrowseResults", {
          Loading: RP && null !== JP
        }),
        children: [RP && null === JP && (0, iP.jsx)("div", {
          className: "ShaderPackBrowseMessage",
          children: (0, iP.jsx)(TP.b, {})
        }), AP && (0, iP.jsxs)("div", {
          className: "ShaderPackBrowseMessage",
          children: [lP("shaderPackListing:loadFailed"), (0, iP.jsx)(jP.c, {
            onClick: fP,
            children: lP("general:tryAgain")
          })]
        }), "listing" === (null === JP || void 0 === JP ? void 0 : JP.kind) && gP > 0 && (0, iP.jsx)("div", {
          className: "ShaderPackBrowseGrid",
          children: JP.page.results.map((PP => (0, iP.jsx)(WP, {
            pack: {
              packId: PP.packId,
              name: PP.name,
              live: PP
            },
            view: GP,
            favourite: {
              isFavourite: wP.isFavourite(PP.packId),
              onToggle: () => {
                wP.toggle(PP.packId)
              }
            }
          }, PP.packId)))
        }), "owned" === (null === JP || void 0 === JP ? void 0 : JP.kind) && gP > 0 && (0, iP.jsx)("div", {
          className: "ShaderPackBrowseGrid",
          children: JP.packs.map((PP => {
            var JP;
            return (0, iP.jsx)(WP, {
              pack: PP,
              view: GP,
              notice: PP.owner ? (0, aP.W)(PP.owner, !(null === (JP = PP.live) || void 0 === JP || !JP.renderId), IP, lP)[0] : void 0
            }, PP.packId)
          }))
        }), null !== JP && 0 === gP && (0, iP.jsx)("div", {
          className: "ShaderPackBrowseMessage",
          children: lP(rP(sP))
        })]
      })
    }

    function rP(PP) {
      return "mine" === PP.section ? "shaderPackListing:noOwnPacks" : (0, aP.p)(PP) ? "general:noResults" : "favourites" === PP.section ? "shaderPackListing:noFavourites" : "general:noResults"
    }
    var XP = RP(8675);
    const oP = 24,
      NP = {
        favourites: "general:favourites",
        mine: "shaderPackListing:mine"
      };

    function cP() {
      var PP, JP, RP, sP;
      const {
        t: TP
      } = (0, DP.A)(), hP = (0, IP.useNavigatePreserveSearch)(), YP = (0, fP.s)(), {
        userContext: WP,
        isUserContextUpdating: rP
      } = (0, xP.e)(), [cP, FP] = (0, mP.j)(), [kP, qP] = (0, mP.g)(), eP = (0, AP.useRef)(!1), [dP, KP] = (0, gP.q)(), BP = (0, aP.A)(dP), [QP, CP] = (0, AP.useState)(null !== (PP = BP.searchQuery) && void 0 !== PP ? PP : ""), MP = (0, AP.useRef)(null), {
        searchQuery: UP
      } = BP;
      (0, AP.useEffect)((() => {
        CP(null !== UP && void 0 !== UP ? UP : ""), MP.current && (MP.current.value = null !== UP && void 0 !== UP ? UP : "")
      }), [UP]);
      const [tP, bP] = (0, AP.useState)(null), [VP, EP] = (0, AP.useState)(!1), [uP, PJ] = (0, AP.useState)(!1), [JJ, RJ] = (0, AP.useState)(0), AJ = (0, AP.useRef)(0), fJ = JSON.stringify(BP), sJ = (0, aP.i)();

      function SJ() {
        null !== sJ ? (hP(sJ), LP.e.set({
          openEverythingMenuName: GP.r.SETTINGS,
          openSettingsCategory: "xy"
        })) : hP("/")
      }

      function GJ(PP) {
        KP((JP => {
          (0, aP.cb)(JP, {
            ...BP,
            pageNumber: 1,
            ...PP
          })
        }))
      }

      function lJ() {
        const PP = QP.trim() || null;
        GJ({
          searchQuery: PP,
          ...null !== PP && !eP.current && (0, aP.l)(BP) && {
            withFeatures: [],
            withoutFeatures: []
          }
        })
      }(0, pP.e)(SJ), (0, mP.c)(), (0, AP.useEffect)((() => {
        if (rP) return;
        const PP = ++AJ.current,
          JP = JSON.parse(fJ);
        EP(!0), PJ(!1), async function(PP) {
          if ("mine" === PP.section) return {
            kind: "owned",
            packs: await HP.e.getOwnedShaderPacks(WP)
          };
          const JP = "favourites" === PP.section,
            RP = JP && (0, aP.l)(PP),
            AP = await HP.e.getShaderPacks(WP, {
              sort: JP ? aP.d : PP.sort,
              features: RP ? [] : PP.withFeatures,
              withoutFeatures: RP ? [] : PP.withoutFeatures,
              searchQuery: PP.searchQuery,
              pageNumber: PP.pageNumber,
              pageSize: oP,
              onlyFavourites: JP,
              banned: (0, aP.n)(WP) ? (0, aP.c)(PP.banned) : void 0
            });
          return {
            kind: "listing",
            page: AP
          }
        }(JP).then((JP => {
          AJ.current === PP && bP(JP)
        })).catch((JP => {
          AJ.current === PP && (console.error("Failed to get shader packs", JP), bP(null), PJ(!0))
        })).finally((() => {
          AJ.current === PP && EP(!1)
        }))
      }), [fJ, WP, rP, JJ]);
      const [wJ, IJ] = (0, AP.useState)(null), gJ = null !== (RP = null === (sP = ("listing" === (null === tP || void 0 === tP ? void 0 : tP.kind) ? tP.page.results : (null !== (JP = null === tP || void 0 === tP ? void 0 : tP.packs) && void 0 !== JP ? JP : []).flatMap((PP => PP.live ? [PP.live] : [])))[0]) || void 0 === sP ? void 0 : sP.baselineVersion) && void 0 !== RP ? RP : null;
      (0, AP.useEffect)((() => {
        null !== gJ && IJ(gJ)
      }), [gJ]);
      const jJ = "mine" === BP.section,
        vJ = (0, aP.n)(WP),
        yJ = PP => {
          "explore" !== BP.section && (PP.stopPropagation(), PP.preventDefault(), GJ({
            section: "explore"
          }))
        };
      return (0, iP.jsxs)("div", {
        className: "ShaderPackBrowse AnimFadeIn",
        children: [(0, iP.jsx)(jP.b, {
          onClick: SJ,
          children: TP(null === sJ ? "homePage:backToGames" : "shaderPackListing:backToSettings")
        }), (0, iP.jsxs)("div", {
          className: "ShaderPackBrowseHeader",
          children: [(0, iP.jsxs)("div", {
            className: "ShaderPackBrowseHeaderRow",
            children: [(0, iP.jsx)("h1", {
              className: "VisuallyHidden",
              children: TP("shaderPackListing:title")
            }), (0, iP.jsxs)("div", {
              className: "ShaderPackBrowseTabs",
              children: [(0, iP.jsx)("div", {
                className: SP()("ShaderPackBrowseSort", {
                  Active: "explore" === BP.section
                }),
                onMouseDownCapture: yJ,
                onTouchEndCapture: yJ,
                children: (0, iP.jsx)(vP.c, {
                  options: lP.B.map((PP => ({
                    value: PP,
                    label: TP(aP.$[PP])
                  }))),
                  value: BP.sort,
                  onChange: PP => {
                    GJ({
                      section: "explore",
                      sort: PP.value
                    })
                  }
                })
              }), Object.keys(NP).map((PP => (0, iP.jsx)(jP.O, {
                active: BP.section === PP,
                onClick: () => {
                  GJ({
                    section: PP
                  })
                },
                children: TP(NP[PP])
              }, PP)))]
            }), !jJ && (0, iP.jsx)("div", {
              className: "ShaderPackBrowseDivider"
            }), !jJ && (0, iP.jsxs)("div", {
              className: "ShaderPackBrowseSearch",
              children: [(0, iP.jsx)("div", {
                className: "ShaderPackBrowseSearchIcon",
                children: (0, iP.jsx)(wP.b, {
                  name: "magnifying-glass"
                })
              }), (0, iP.jsx)(zP.b, {
                className: "ShaderPackBrowseSearchInput",
                placeholderText: TP("shaderPackListing:searchPlaceholder"),
                maxLength: lP.R,
                defaultValue: QP,
                domRef: MP,
                onValueChange: CP,
                onEnter: lJ
              }), (0, iP.jsx)(jP.c, {
                onClick: lJ,
                children: TP("general:search")
              })]
            }), !jJ && (0, iP.jsxs)(jP.O, {
              className: SP()("ShaderPackBrowseFilterToggle", {
                Open: kP
              }),
              pressed: kP,
              onClick: () => {
                qP(!kP)
              },
              children: [TP("shaderPackListing:filter"), " ", (0, iP.jsx)(wP.b, {
                name: kP ? "angle-up" : "angle-down"
              })]
            }), (0, iP.jsx)("div", {
              className: "ShaderPackBrowseSpace"
            }), nP.featureFlags.settings.canUseShaderPacks && (0, iP.jsxs)(jP.j, {
              onClick: () => {
                hP(aP.Z)
              },
              children: [(0, iP.jsx)(wP.b, {
                name: "upload"
              }), " ", TP("shaderPackListing:publish")]
            })]
          }), !jJ && kP && (0, iP.jsxs)("div", {
            className: "ShaderPackBrowseFeatures",
            children: [aP.v.map((PP => {
              const JP = (0, aP.e)(BP, PP),
                RP = TP(aP.L[PP]);
              return (0, iP.jsx)(jP.O, {
                className: SP()("ShaderPackBrowseFeature", {
                  Without: "without" === JP
                }),
                active: "with" === JP,
                pressed: null !== JP,
                onClick: () => {
                  eP.current = !0, GJ((0, aP.bb)(BP, PP))
                },
                children: (0, iP.jsxs)("span", {
                  className: "ShaderPackBrowseFeatureLabel",
                  children: [(0, iP.jsxs)("span", {
                    className: "ShaderPackBrowseFeatureReserve",
                    children: [(0, iP.jsx)(wP.b, {
                      name: "check"
                    }), " ", RP]
                  }), (0, iP.jsxs)("span", {
                    children: [null !== JP && (0, iP.jsx)(wP.b, {
                      name: "with" === JP ? "check" : "xmark"
                    }), " ", RP]
                  })]
                })
              }, PP)
            })), vJ && (0, iP.jsx)(jP.O, {
              className: SP()("ShaderPackBrowseFeature", {
                Without: "without" === BP.banned
              }),
              active: "with" === BP.banned,
              pressed: null !== BP.banned,
              onClick: () => {
                const PP = "without" === BP.banned && !eP.current && (0, aP.l)(BP);
                GJ({
                  banned: (0, aP.z)(BP.banned),
                  ...PP && {
                    withFeatures: [],
                    withoutFeatures: []
                  }
                })
              },
              children: (0, iP.jsxs)("span", {
                className: "ShaderPackBrowseFeatureLabel",
                children: [(0, iP.jsxs)("span", {
                  className: "ShaderPackBrowseFeatureReserve",
                  children: [(0, iP.jsx)(wP.b, {
                    name: "check"
                  }), " BANNED"]
                }), (0, iP.jsxs)("span", {
                  children: [null !== BP.banned && (0, iP.jsx)(wP.b, {
                    name: "with" === BP.banned ? "check" : "xmark"
                  }), " BANNED"]
                })]
              })
            })]
          })]
        }), (!jJ || null !== wJ) && (0, iP.jsx)("div", {
          className: "ShaderPackBrowseScenes",
          children: (0, iP.jsx)(XP.d, {
            selected: cP,
            onSelect: FP,
            imageUrl: PP => null === wJ ? null : (0, lP.p)(ZP.clientSideServerUrls.s3Url, wJ, PP, "thumb")
          })
        }), (0, iP.jsx)(OP, {
          results: tP,
          loading: VP,
          failed: uP,
          onRetry: () => {
            RJ((PP => PP + 1))
          },
          view: BP,
          previewView: cP
        }), "listing" === (null === tP || void 0 === tP ? void 0 : tP.kind) && (0, iP.jsx)(yP.e, {
          className: "ShaderPackBrowsePagination",
          page: tP.page.pageNumber,
          totalPages: tP.page.totalPages,
          onSetPage: PP => {
            KP((JP => {
              (0, gP.m)(JP, PP)
            }))
          },
          getPageHref: function(PP) {
            const JP = new URLSearchParams(dP);
            (0, gP.m)(JP, PP);
            const RP = JP.toString();
            return RP ? `${YP.pathname}?${RP}` : YP.pathname
          }
        })]
      })
    }
  },
  8660: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => GP
    });
    var AP = RP(1337),
      fP = RP.n(AP),
      sP = RP(1442),
      SP = RP(1536);

    function GP(PP) {
      let {
        item: JP,
        className: RP
      } = PP;
      const {
        t: AP
      } = (0, sP.A)();
      return null === JP.renderId || JP.previewsOutdated ? (0, SP.jsx)("div", {
        className: fP()("ShaderPackPreviewsNotice", RP),
        children: (0, SP.jsx)("span", {
          children: AP(null === JP.renderId ? "shaderPackListing:screenshotsNotGenerated" : "shaderPackListing:screenshotsNotRegenerated")
        })
      }) : null
    }
  },
  8675: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => wP
    });
    var AP = RP(1337),
      fP = RP.n(AP),
      sP = RP(8653),
      SP = RP(1442),
      GP = RP(8646),
      lP = RP(1536);

    function wP(PP) {
      let {
        selected: JP,
        onSelect: RP,
        imageUrl: AP
      } = PP;
      const {
        t: wP
      } = (0, SP.A)();
      return (0, lP.jsx)("div", {
        className: "ShaderPackViewPicker",
        children: sP.K.map((PP => {
          const sP = AP(PP);
          return (0, lP.jsxs)("button", {
            type: "button",
            "aria-pressed": PP === JP,
            className: fP()("ShaderPackViewOption", {
              Selected: PP === JP
            }),
            onClick: () => {
              RP(PP)
            },
            children: [null !== sP && (0, lP.jsx)("img", {
              src: sP,
              alt: "",
              loading: "lazy",
              draggable: !1
            }), (0, lP.jsx)("span", {
              className: "SmallTextBold",
              children: wP(GP.ab[PP])
            })]
          }, PP)
        }))
      })
    }
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);