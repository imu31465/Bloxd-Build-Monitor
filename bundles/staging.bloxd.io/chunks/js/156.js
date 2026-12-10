export const id = 156;
export const ids = [156];
export const modules = {
  9036: (NN, nN, eN) => {
    eN.r(nN), eN.d(nN, {
      default: () => pN
    });
    var tN = eN(77),
      ON = eN(1886),
      VN = eN(1354),
      uN = eN.n(VN),
      KN = eN(435),
      HN = eN(9051),
      FN = eN(1709),
      fN = eN(1875),
      rN = eN(6535),
      dN = eN(1797),
      LN = eN(5573),
      BN = eN(6544),
      jN = eN(2092),
      TN = eN(6529),
      hN = eN(1373),
      RN = eN(21),
      XN = eN(1862),
      YN = eN(1448),
      gN = eN(125),
      JN = eN(1441),
      iN = eN(1811),
      wN = eN(423),
      ZN = eN(9043),
      bN = eN(9060),
      GN = eN(1521);

    function sN(NN) {
      let {
        pack: nN,
        view: eN,
        favourite: tN,
        notice: ON
      } = NN;
      const {
        width: VN,
        height: KN
      } = HN.w.thumb, {
        live: rN
      } = nN;
      return (0, GN.jsx)("div", {
        className: "ShaderPackCard",
        children: (0, GN.jsxs)("div", {
          className: "ShaderPackCardTile",
          children: [(0, GN.jsxs)(fN.LinkPreserveSearch, {
            to: (0, ZN._)(nN.packId),
            className: "ShaderPackCardLink",
            children: [rN && (0, GN.jsx)("img", {
              className: "ShaderPackCardImage",
              src: (0, HN.y)(YN.clientSideServerUrls.s3Url, rN, eN, "thumb"),
              width: VN,
              height: KN,
              loading: "lazy",
              alt: "",
              draggable: !1
            }), rN && (0, GN.jsx)(bN.c, {
              item: rN
            }), !rN && (0, GN.jsx)("div", {
              className: "ShaderPackCardImage ShaderPackCardImagePending",
              children: (0, GN.jsx)(FN.d, {
                name: "hourglass"
              })
            }), (0, GN.jsxs)("div", {
              className: "ShaderPackCardText",
              children: [ON && (0, GN.jsx)("div", {
                className: uN()("ShaderPackCardNotice", {
                  Warning: "warning" === ON.tone
                }),
                children: ON.text
              }), (0, GN.jsx)("div", {
                className: "ShaderPackCardName SmallTextBold",
                children: nN.name
              })]
            })]
          }), rN && (0, GN.jsxs)("div", {
            className: "ShaderPackCardStats",
            children: [(0, GN.jsxs)("div", {
              className: "ShaderPackCardUses SmallTextBold",
              children: [(0, GN.jsx)(FN.d, {
                name: "download"
              }), (0, wN.I)(rN.downloads)]
            }), tN && (0, GN.jsx)(dN.z, {
              onClick: tN.onToggle,
              isLiked: !0 === tN.isFavourite,
              isLoading: null === tN.isFavourite
            })]
          })]
        })
      })
    }
    var cN = eN(9067);

    function oN(NN) {
      let {
        results: nN,
        loading: eN,
        failed: tN,
        onRetry: ON,
        view: VN,
        previewView: KN
      } = NN;
      const {
        t: HN
      } = (0, JN.D)(), FN = (0, cN.h)(), fN = Date.now(), rN = null === nN ? 0 : "owned" === nN.kind ? nN.packs.length : nN.page.results.length;
      return (0, GN.jsxs)("div", {
        className: uN()("ShaderPackBrowseResults", {
          Loading: eN && null !== nN
        }),
        children: [eN && null === nN && (0, GN.jsx)("div", {
          className: "ShaderPackBrowseMessage",
          children: (0, GN.jsx)(iN.c, {})
        }), tN && (0, GN.jsxs)("div", {
          className: "ShaderPackBrowseMessage",
          children: [HN("shaderPackListing:loadFailed"), (0, GN.jsx)(dN.f, {
            onClick: ON,
            children: HN("general:tryAgain")
          })]
        }), "listing" === (null === nN || void 0 === nN ? void 0 : nN.kind) && rN > 0 && (0, GN.jsx)("div", {
          className: "ShaderPackBrowseGrid",
          children: nN.page.results.map((NN => (0, GN.jsx)(sN, {
            pack: {
              packId: NN.packId,
              name: NN.name,
              live: NN
            },
            view: KN,
            favourite: {
              isFavourite: FN.isFavourite(NN.packId),
              onToggle: () => {
                FN.toggle(NN.packId)
              }
            }
          }, NN.packId)))
        }), "owned" === (null === nN || void 0 === nN ? void 0 : nN.kind) && rN > 0 && (0, GN.jsx)("div", {
          className: "ShaderPackBrowseGrid",
          children: nN.packs.map((NN => {
            var nN;
            return (0, GN.jsx)(sN, {
              pack: NN,
              view: KN,
              notice: NN.owner ? (0, ZN.W)(NN.owner, !(null === (nN = NN.live) || void 0 === nN || !nN.renderId), fN, HN)[0] : void 0
            }, NN.packId)
          }))
        }), null !== nN && 0 === rN && (0, GN.jsx)("div", {
          className: "ShaderPackBrowseMessage",
          children: HN(yN(VN))
        })]
      })
    }

    function yN(NN) {
      return "mine" === NN.section ? "shaderPackListing:noOwnPacks" : (0, ZN.s)(NN) ? "general:noResults" : "favourites" === NN.section ? "shaderPackListing:noFavourites" : "general:noResults"
    }
    var CN = eN(9079);
    const MN = 24,
      DN = {
        favourites: "general:favourites",
        mine: "shaderPackListing:mine"
      };

    function pN() {
      var NN, nN, eN, VN;
      const {
        t: iN
      } = (0, JN.D)(), wN = (0, fN.useNavigatePreserveSearch)(), bN = (0, ON.w)(), {
        userContext: sN,
        isUserContextUpdating: yN
      } = (0, hN.b)(), [pN, vN] = (0, cN.g)(), [IN, SN] = (0, cN.d)(), kN = (0, tN.useRef)(!1), [UN, QN] = (0, rN.k)(), lN = (0, ZN.F)(UN), [xN, aN] = (0, tN.useState)(null !== (NN = lN.searchQuery) && void 0 !== NN ? NN : ""), PN = (0, tN.useRef)(null), {
        searchQuery: EN
      } = lN;
      (0, tN.useEffect)((() => {
        aN(null !== EN && void 0 !== EN ? EN : ""), PN.current && (PN.current.value = null !== EN && void 0 !== EN ? EN : "")
      }), [EN]);
      const [mN, WN] = (0, tN.useState)(null), [zN, qN] = (0, tN.useState)(!1), [AN, Nn] = (0, tN.useState)(!1), [nn, en] = (0, tN.useState)(0), tn = (0, tN.useRef)(0), On = JSON.stringify(lN), Vn = (0, ZN.j)();

      function un() {
        null !== Vn ? (wN(Vn), RN.d.set({
          openEverythingMenuName: KN.o.SETTINGS,
          openSettingsCategory: "cB"
        })) : wN("/")
      }

      function Kn(NN) {
        QN((nN => {
          (0, ZN.gb)(nN, {
            ...lN,
            pageNumber: 1,
            ...NN
          })
        }))
      }

      function Hn() {
        const NN = xN.trim() || null;
        Kn({
          searchQuery: NN,
          ...null !== NN && !kN.current && (0, ZN.n)(lN) && {
            withFeatures: [],
            withoutFeatures: []
          }
        })
      }(0, TN.d)(un), (0, cN.c)(), (0, tN.useEffect)((() => {
        if (yN) return;
        const NN = ++tn.current,
          nN = JSON.parse(On);
        qN(!0), Nn(!1), async function(NN) {
          if ("mine" === NN.section) return {
            kind: "owned",
            packs: await XN.d.getOwnedShaderPacks(sN)
          };
          const nN = "favourites" === NN.section,
            eN = nN && (0, ZN.n)(NN),
            tN = await XN.d.getShaderPacks(sN, {
              sort: nN ? ZN.d : NN.sort,
              features: eN ? [] : NN.withFeatures,
              withoutFeatures: eN ? [] : NN.withoutFeatures,
              searchQuery: NN.searchQuery,
              pageNumber: NN.pageNumber,
              pageSize: MN,
              onlyFavourites: nN,
              banned: (0, ZN.p)(sN) ? (0, ZN.b)(NN.banned) : void 0
            });
          return {
            kind: "listing",
            page: tN
          }
        }(nN).then((nN => {
          tn.current === NN && WN(nN)
        })).catch((nN => {
          tn.current === NN && (console.error("Failed to get shader packs", nN), WN(null), Nn(!0))
        })).finally((() => {
          tn.current === NN && qN(!1)
        }))
      }), [On, sN, yN, nn]);
      const [Fn, fn] = (0, tN.useState)(null), rn = null !== (eN = null === (VN = ("listing" === (null === mN || void 0 === mN ? void 0 : mN.kind) ? mN.page.results : (null !== (nN = null === mN || void 0 === mN ? void 0 : mN.packs) && void 0 !== nN ? nN : []).flatMap((NN => NN.live ? [NN.live] : [])))[0]) || void 0 === VN ? void 0 : VN.baselineVersion) && void 0 !== eN ? eN : null;
      (0, tN.useEffect)((() => {
        null !== rn && fn(rn)
      }), [rn]);
      const dn = "mine" === lN.section,
        Ln = (0, ZN.p)(sN),
        Bn = NN => {
          "explore" !== lN.section && (NN.stopPropagation(), NN.preventDefault(), Kn({
            section: "explore"
          }))
        };
      return (0, GN.jsxs)("div", {
        className: "ShaderPackBrowse AnimFadeIn",
        children: [(0, GN.jsx)(dN.d, {
          onClick: un,
          children: iN(null === Vn ? "homePage:backToGames" : "shaderPackListing:backToSettings")
        }), (0, GN.jsxs)("div", {
          className: "ShaderPackBrowseHeader",
          children: [(0, GN.jsxs)("div", {
            className: "ShaderPackBrowseHeaderRow",
            children: [(0, GN.jsx)("h1", {
              className: "VisuallyHidden",
              children: iN("shaderPackListing:title")
            }), (0, GN.jsxs)("div", {
              className: "ShaderPackBrowseTabs",
              children: [(0, GN.jsx)("div", {
                className: uN()("ShaderPackBrowseSort", {
                  Active: "explore" === lN.section
                }),
                onMouseDownCapture: Bn,
                onTouchEndCapture: Bn,
                children: (0, GN.jsx)(LN.c, {
                  options: HN.z.map((NN => ({
                    value: NN,
                    label: iN(ZN.db[NN])
                  }))),
                  value: lN.sort,
                  onChange: NN => {
                    Kn({
                      section: "explore",
                      sort: NN.value
                    })
                  }
                })
              }), Object.keys(DN).map((NN => (0, GN.jsx)(dN.bb, {
                active: lN.section === NN,
                onClick: () => {
                  Kn({
                    section: NN
                  })
                },
                children: iN(DN[NN])
              }, NN)))]
            }), !dn && (0, GN.jsx)("div", {
              className: "ShaderPackBrowseDivider"
            }), !dn && (0, GN.jsxs)("div", {
              className: "ShaderPackBrowseSearch",
              children: [(0, GN.jsx)("div", {
                className: "ShaderPackBrowseSearchIcon",
                children: (0, GN.jsx)(FN.d, {
                  name: "magnifying-glass"
                })
              }), (0, GN.jsx)(jN.d, {
                className: "ShaderPackBrowseSearchInput",
                placeholderText: iN("shaderPackListing:searchPlaceholder"),
                maxLength: HN.L,
                defaultValue: xN,
                domRef: PN,
                onValueChange: aN,
                onEnter: Hn
              }), (0, GN.jsx)(dN.f, {
                onClick: Hn,
                children: iN("general:search")
              })]
            }), !dn && (0, GN.jsxs)(dN.bb, {
              className: uN()("ShaderPackBrowseFilterToggle", {
                Open: IN
              }),
              pressed: IN,
              onClick: () => {
                SN(!IN)
              },
              children: [iN("shaderPackListing:filter"), " ", (0, GN.jsx)(FN.d, {
                name: IN ? "angle-up" : "angle-down"
              })]
            }), (0, GN.jsx)("div", {
              className: "ShaderPackBrowseSpace"
            }), gN.featureFlags.settings.canUseShaderPacks && (0, GN.jsxs)(dN.m, {
              onClick: () => {
                wN(ZN.bb)
              },
              children: [(0, GN.jsx)(FN.d, {
                name: "upload"
              }), " ", iN("shaderPackListing:publish")]
            })]
          }), !dn && IN && (0, GN.jsxs)("div", {
            className: "ShaderPackBrowseFeatures",
            children: [ZN.x.map((NN => {
              const nN = (0, ZN.g)(lN, NN),
                eN = iN(ZN.L[NN]);
              return (0, GN.jsx)(dN.bb, {
                className: uN()("ShaderPackBrowseFeature", {
                  Without: "without" === nN
                }),
                active: "with" === nN,
                pressed: null !== nN,
                onClick: () => {
                  kN.current = !0, Kn((0, ZN.fb)(lN, NN))
                },
                children: (0, GN.jsxs)("span", {
                  className: "ShaderPackBrowseFeatureLabel",
                  children: [(0, GN.jsxs)("span", {
                    className: "ShaderPackBrowseFeatureReserve",
                    children: [(0, GN.jsx)(FN.d, {
                      name: "check"
                    }), " ", eN]
                  }), (0, GN.jsxs)("span", {
                    children: [null !== nN && (0, GN.jsx)(FN.d, {
                      name: "with" === nN ? "check" : "xmark"
                    }), " ", eN]
                  })]
                })
              }, NN)
            })), Ln && (0, GN.jsx)(dN.bb, {
              className: uN()("ShaderPackBrowseFeature", {
                Without: "without" === lN.banned
              }),
              active: "with" === lN.banned,
              pressed: null !== lN.banned,
              onClick: () => {
                const NN = "without" === lN.banned && !kN.current && (0, ZN.n)(lN);
                Kn({
                  banned: (0, ZN.B)(lN.banned),
                  ...NN && {
                    withFeatures: [],
                    withoutFeatures: []
                  }
                })
              },
              children: (0, GN.jsxs)("span", {
                className: "ShaderPackBrowseFeatureLabel",
                children: [(0, GN.jsxs)("span", {
                  className: "ShaderPackBrowseFeatureReserve",
                  children: [(0, GN.jsx)(FN.d, {
                    name: "check"
                  }), " BANNED"]
                }), (0, GN.jsxs)("span", {
                  children: [null !== lN.banned && (0, GN.jsx)(FN.d, {
                    name: "with" === lN.banned ? "check" : "xmark"
                  }), " BANNED"]
                })]
              })
            })]
          })]
        }), (!dn || null !== Fn) && (0, GN.jsx)("div", {
          className: "ShaderPackBrowseScenes",
          children: (0, GN.jsx)(CN.b, {
            selected: pN,
            onSelect: vN,
            imageUrl: NN => null === Fn ? null : (0, HN.t)(YN.clientSideServerUrls.s3Url, Fn, NN, "thumb")
          })
        }), (0, GN.jsx)(oN, {
          results: mN,
          loading: zN,
          failed: AN,
          onRetry: () => {
            en((NN => NN + 1))
          },
          view: lN,
          previewView: pN
        }), "listing" === (null === mN || void 0 === mN ? void 0 : mN.kind) && (0, GN.jsx)(BN.e, {
          className: "ShaderPackBrowsePagination",
          page: mN.page.pageNumber,
          totalPages: mN.page.totalPages,
          onSetPage: NN => {
            QN((nN => {
              (0, rN.h)(nN, NN)
            }))
          },
          getPageHref: function(NN) {
            const nN = new URLSearchParams(UN);
            (0, rN.h)(nN, NN);
            const eN = nN.toString();
            return eN ? `${bN.pathname}?${eN}` : bN.pathname
          }
        })]
      })
    }
  },
  9060: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => KN
    });
    var tN = eN(1354),
      ON = eN.n(tN),
      VN = eN(1441),
      uN = eN(1521);

    function KN(NN) {
      let {
        item: nN,
        className: eN
      } = NN;
      const {
        t: tN
      } = (0, VN.D)();
      return null === nN.renderId || nN.previewsOutdated ? (0, uN.jsx)("div", {
        className: ON()("ShaderPackPreviewsNotice", eN),
        children: (0, uN.jsx)("span", {
          children: tN(null === nN.renderId ? "shaderPackListing:screenshotsNotGenerated" : "shaderPackListing:screenshotsNotRegenerated")
        })
      }) : null
    }
  },
  9079: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => FN
    });
    var tN = eN(1354),
      ON = eN.n(tN),
      VN = eN(9051),
      uN = eN(1441),
      KN = eN(9043),
      HN = eN(1521);

    function FN(NN) {
      let {
        selected: nN,
        onSelect: eN,
        imageUrl: tN
      } = NN;
      const {
        t: FN
      } = (0, uN.D)();
      return (0, HN.jsx)("div", {
        className: "ShaderPackViewPicker",
        children: VN.F.map((NN => {
          const VN = tN(NN);
          return (0, HN.jsxs)("button", {
            type: "button",
            "aria-pressed": NN === nN,
            className: ON()("ShaderPackViewOption", {
              Selected: NN === nN
            }),
            onClick: () => {
              eN(NN)
            },
            children: [null !== VN && (0, HN.jsx)("img", {
              src: VN,
              alt: "",
              loading: "lazy",
              draggable: !1
            }), (0, HN.jsx)("span", {
              className: "SmallTextBold",
              children: FN(KN.eb[NN])
            })]
          }, NN)
        }))
      })
    }
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);