export const id = 168;
export const ids = [168];
export const modules = {
  8968: (TT, wT, NT) => {
    NT.r(wT), NT.d(wT, {
      default: () => PT
    });
    var dT = NT(78),
      yT = NT(1901),
      rT = NT(1318),
      xT = NT.n(rT),
      YT = NT(425),
      GT = NT(8980),
      oT = NT(1763),
      VT = NT(1891),
      hT = NT(6527),
      mT = NT(1828),
      WT = NT(5122),
      BT = NT(6531),
      FT = NT(2139),
      RT = NT(6524),
      ST = NT(1337),
      AT = NT(26),
      DT = NT(1876),
      MT = NT(1424),
      uT = NT(120),
      fT = NT(1414),
      kT = NT(1842),
      XT = NT(414),
      UT = NT(8975),
      lT = NT(8983),
      bT = NT(1501),
      gT = NT(1513);

    function eT(TT) {
      let {
        pack: wT,
        view: NT,
        favourite: dT,
        notice: yT
      } = TT;
      const {
        width: rT,
        height: YT
      } = GT.w.thumb, {
        live: hT
      } = wT;
      return (0, gT.jsx)("div", {
        className: "ShaderPackCard",
        children: (0, gT.jsxs)(bT.d, {
          level: 3,
          size: "medium",
          interactive: !0,
          surface: "raised",
          className: "ShaderPackCardTile",
          children: [(0, gT.jsxs)(VT.LinkPreserveSearch, {
            to: (0, UT.X)(wT.packId),
            className: "ShaderPackCardLink",
            children: [hT && (0, gT.jsx)("img", {
              className: "ShaderPackCardImage",
              src: (0, GT.A)(MT.clientSideServerUrls.s3Url, hT, NT, "thumb"),
              width: rT,
              height: YT,
              loading: "lazy",
              alt: "",
              draggable: !1
            }), hT && (0, gT.jsx)(lT.e, {
              item: hT
            }), !hT && (0, gT.jsx)("div", {
              className: "ShaderPackCardImage ShaderPackCardImagePending",
              children: (0, gT.jsx)(oT.d, {
                name: "hourglass"
              })
            }), (0, gT.jsxs)("div", {
              className: "ShaderPackCardText",
              children: [yT && (0, gT.jsx)("div", {
                className: xT()("ShaderPackCardNotice", {
                  Warning: "warning" === yT.tone
                }),
                children: yT.text
              }), (0, gT.jsx)("div", {
                className: "ShaderPackCardName SmallTextBold",
                children: wT.name
              })]
            })]
          }), hT && (0, gT.jsxs)("div", {
            className: "ShaderPackCardStats",
            children: [(0, gT.jsxs)("div", {
              className: "ShaderPackCardUses SmallTextBold",
              children: [(0, gT.jsx)(oT.d, {
                name: "download"
              }), (0, XT.G)(hT.downloads)]
            }), dT && (0, gT.jsx)(mT.w, {
              onClick: dT.onToggle,
              isLiked: !0 === dT.isFavourite,
              isLoading: null === dT.isFavourite
            })]
          })]
        })
      })
    }
    var LT = NT(8988);

    function ET(TT) {
      let {
        results: wT,
        loading: NT,
        failed: dT,
        onRetry: yT,
        view: rT,
        previewView: YT
      } = TT;
      const {
        t: GT
      } = (0, fT.G)(), oT = (0, LT.l)(), VT = Date.now(), hT = null === wT ? 0 : "owned" === wT.kind ? wT.packs.length : wT.page.results.length;
      return (0, gT.jsxs)("div", {
        className: xT()("ShaderPackBrowseResults", {
          Loading: NT && null !== wT
        }),
        children: [NT && null === wT && (0, gT.jsx)("div", {
          className: "ShaderPackBrowseMessage",
          children: (0, gT.jsx)(kT.b, {})
        }), dT && (0, gT.jsxs)("div", {
          className: "ShaderPackBrowseMessage",
          children: [GT("shaderPackListing:loadFailed"), (0, gT.jsx)(mT.f, {
            onClick: yT,
            children: GT("general:tryAgain")
          })]
        }), "listing" === (null === wT || void 0 === wT ? void 0 : wT.kind) && hT > 0 && (0, gT.jsx)("div", {
          className: "ShaderPackBrowseGrid",
          children: wT.page.results.map((TT => (0, gT.jsx)(eT, {
            pack: {
              packId: TT.packId,
              name: TT.name,
              live: TT
            },
            view: YT,
            favourite: {
              isFavourite: oT.isFavourite(TT.packId),
              onToggle: () => {
                oT.toggle(TT.packId)
              }
            }
          }, TT.packId)))
        }), "owned" === (null === wT || void 0 === wT ? void 0 : wT.kind) && hT > 0 && (0, gT.jsx)("div", {
          className: "ShaderPackBrowseGrid",
          children: wT.packs.map((TT => {
            var wT;
            return (0, gT.jsx)(eT, {
              pack: TT,
              view: YT,
              notice: TT.owner ? (0, UT.V)(TT.owner, !(null === (wT = TT.live) || void 0 === wT || !wT.renderId), VT, GT)[0] : void 0
            }, TT.packId)
          }))
        }), null !== wT && 0 === hT && (0, gT.jsx)("div", {
          className: "ShaderPackBrowseMessage",
          children: GT(iT(rT))
        })]
      })
    }

    function iT(TT) {
      return "mine" === TT.section ? "shaderPackListing:noOwnPacks" : (0, UT.t)(TT) ? "general:noResults" : "favourites" === TT.section ? "shaderPackListing:noFavourites" : "general:noResults"
    }
    var cT = NT(9005);
    const KT = 24,
      jT = {
        favourites: "general:favourites",
        mine: "shaderPackListing:mine"
      };

    function PT() {
      var TT, wT, NT, rT;
      const {
        t: kT
      } = (0, fT.G)(), XT = (0, VT.useNavigatePreserveSearch)(), lT = (0, yT.z)(), {
        userContext: bT,
        isUserContextUpdating: eT
      } = (0, ST.b)(), [iT, PT] = (0, LT.h)(), [qT, zT] = (0, LT.d)(), sT = (0, dT.useRef)(!1), [aT, pT] = (0, hT.n)(), nT = (0, UT.E)(aT), [vT, JT] = (0, dT.useState)(null !== (TT = nT.searchQuery) && void 0 !== TT ? TT : ""), OT = (0, dT.useRef)(null), {
        searchQuery: CT
      } = nT;
      (0, dT.useEffect)((() => {
        JT(null !== CT && void 0 !== CT ? CT : ""), OT.current && (OT.current.value = null !== CT && void 0 !== CT ? CT : "")
      }), [CT]);
      const [ZT, IT] = (0, dT.useState)(null), [tT, QT] = (0, dT.useState)(!1), [HT, Tw] = (0, dT.useState)(!1), [ww, Nw] = (0, dT.useState)(0), dw = (0, dT.useRef)(0), yw = JSON.stringify(nT), rw = (0, UT.o)();

      function xw() {
        null !== rw ? (XT(rw), AT.b.set({
          openEverythingMenuName: YT.i.SETTINGS,
          openSettingsCategory: "zm"
        })) : XT("/")
      }

      function Yw(TT) {
        pT((wT => {
          (0, UT.jb)(wT, {
            ...nT,
            pageNumber: 1,
            ...TT
          })
        }))
      }

      function Gw() {
        const TT = vT.trim() || null;
        Yw({
          searchQuery: TT,
          ...null !== TT && !sT.current && (0, UT.p)(nT) && {
            withFeatures: [],
            withoutFeatures: []
          }
        })
      }(0, RT.e)(xw), (0, LT.c)(), (0, dT.useEffect)((() => {
        if (eT) return;
        const TT = ++dw.current,
          wT = JSON.parse(yw);
        QT(!0), Tw(!1), async function(TT) {
          if ("mine" === TT.section) return {
            kind: "owned",
            packs: await DT.e.getOwnedShaderPacks(bT)
          };
          const wT = "favourites" === TT.section,
            NT = wT && (0, UT.p)(TT),
            dT = await DT.e.getShaderPacks(bT, {
              sort: wT ? UT.f : TT.sort,
              features: NT ? [] : TT.withFeatures,
              withoutFeatures: NT ? [] : TT.withoutFeatures,
              searchQuery: TT.searchQuery,
              pageNumber: TT.pageNumber,
              pageSize: KT,
              onlyFavourites: wT,
              banned: (0, UT.r)(bT) ? (0, UT.e)(TT.banned) : void 0
            });
          return {
            kind: "listing",
            page: dT
          }
        }(wT).then((wT => {
          dw.current === TT && IT(wT)
        })).catch((wT => {
          dw.current === TT && (console.error("Failed to get shader packs", wT), IT(null), Tw(!0))
        })).finally((() => {
          dw.current === TT && QT(!1)
        }))
      }), [yw, bT, eT, ww]);
      const [ow, Vw] = (0, dT.useState)(null), hw = null !== (NT = null === (rT = ("listing" === (null === ZT || void 0 === ZT ? void 0 : ZT.kind) ? ZT.page.results : (null !== (wT = null === ZT || void 0 === ZT ? void 0 : ZT.packs) && void 0 !== wT ? wT : []).flatMap((TT => TT.live ? [TT.live] : [])))[0]) || void 0 === rT ? void 0 : rT.baselineVersion) && void 0 !== NT ? NT : null;
      (0, dT.useEffect)((() => {
        null !== hw && Vw(hw)
      }), [hw]);
      const mw = "mine" === nT.section,
        Ww = (0, UT.r)(bT),
        Bw = TT => {
          "explore" !== nT.section && (TT.stopPropagation(), TT.preventDefault(), Yw({
            section: "explore"
          }))
        };
      return (0, gT.jsxs)("div", {
        className: "ShaderPackBrowse AnimFadeIn",
        children: [(0, gT.jsx)(mT.e, {
          onClick: xw,
          children: kT(null === rw ? "homePage:backToGames" : "shaderPackListing:backToSettings")
        }), (0, gT.jsxs)("div", {
          className: "ShaderPackBrowseHeader",
          children: [(0, gT.jsxs)("div", {
            className: "ShaderPackBrowseHeaderRow",
            children: [(0, gT.jsx)("h1", {
              className: "VisuallyHidden",
              children: kT("shaderPackListing:title")
            }), (0, gT.jsxs)("div", {
              className: "ShaderPackBrowseTabs",
              children: [(0, gT.jsx)("div", {
                className: xT()("ShaderPackBrowseSort", {
                  Active: "explore" === nT.section
                }),
                onMouseDownCapture: Bw,
                onTouchEndCapture: Bw,
                children: (0, gT.jsx)(WT.c, {
                  options: GT.B.map((TT => ({
                    value: TT,
                    label: kT(UT.db[TT])
                  }))),
                  value: nT.sort,
                  onChange: TT => {
                    Yw({
                      section: "explore",
                      sort: TT.value
                    })
                  }
                })
              }), Object.keys(jT).map((TT => (0, gT.jsx)(mT.W, {
                active: nT.section === TT,
                onClick: () => {
                  Yw({
                    section: TT
                  })
                },
                children: kT(jT[TT])
              }, TT)))]
            }), !mw && (0, gT.jsx)("div", {
              className: "ShaderPackBrowseDivider"
            }), !mw && (0, gT.jsxs)("div", {
              className: "ShaderPackBrowseSearch",
              children: [(0, gT.jsx)("div", {
                className: "ShaderPackBrowseSearchIcon",
                children: (0, gT.jsx)(oT.d, {
                  name: "magnifying-glass"
                })
              }), (0, gT.jsx)(FT.b, {
                className: "ShaderPackBrowseSearchInput",
                placeholderText: kT("shaderPackListing:searchPlaceholder"),
                maxLength: GT.J,
                defaultValue: vT,
                domRef: OT,
                onValueChange: JT,
                onEnter: Gw
              }), (0, gT.jsx)(mT.f, {
                onClick: Gw,
                children: kT("general:search")
              })]
            }), !mw && (0, gT.jsxs)(mT.W, {
              className: xT()("ShaderPackBrowseFilterToggle", {
                Open: qT
              }),
              pressed: qT,
              onClick: () => {
                zT(!qT)
              },
              children: [kT("shaderPackListing:filter"), " ", (0, gT.jsx)(oT.d, {
                name: qT ? "angle-up" : "angle-down"
              })]
            }), (0, gT.jsx)("div", {
              className: "ShaderPackBrowseSpace"
            }), uT.featureFlags.settings.canUseShaderPacks && (0, gT.jsxs)(mT.m, {
              onClick: () => {
                XT(UT.$)
              },
              children: [(0, gT.jsx)(oT.d, {
                name: "upload"
              }), " ", kT("shaderPackListing:publish")]
            })]
          }), !mw && qT && (0, gT.jsxs)("div", {
            className: "ShaderPackBrowseFeatures",
            children: [UT.y.map((TT => {
              const wT = (0, UT.j)(nT, TT),
                NT = kT(UT.L[TT]);
              return (0, gT.jsx)(mT.W, {
                className: xT()("ShaderPackBrowseFeature", {
                  Without: "without" === wT
                }),
                active: "with" === wT,
                pressed: null !== wT,
                onClick: () => {
                  sT.current = !0, Yw((0, UT.ib)(nT, TT))
                },
                children: (0, gT.jsxs)("span", {
                  className: "ShaderPackBrowseFeatureLabel",
                  children: [(0, gT.jsxs)("span", {
                    className: "ShaderPackBrowseFeatureReserve",
                    children: [(0, gT.jsx)(oT.d, {
                      name: "check"
                    }), " ", NT]
                  }), (0, gT.jsxs)("span", {
                    children: [null !== wT && (0, gT.jsx)(oT.d, {
                      name: "with" === wT ? "check" : "xmark"
                    }), " ", NT]
                  })]
                })
              }, TT)
            })), Ww && (0, gT.jsx)(mT.W, {
              className: xT()("ShaderPackBrowseFeature", {
                Without: "without" === nT.banned
              }),
              active: "with" === nT.banned,
              pressed: null !== nT.banned,
              onClick: () => {
                const TT = "without" === nT.banned && !sT.current && (0, UT.p)(nT);
                Yw({
                  banned: (0, UT.B)(nT.banned),
                  ...TT && {
                    withFeatures: [],
                    withoutFeatures: []
                  }
                })
              },
              children: (0, gT.jsxs)("span", {
                className: "ShaderPackBrowseFeatureLabel",
                children: [(0, gT.jsxs)("span", {
                  className: "ShaderPackBrowseFeatureReserve",
                  children: [(0, gT.jsx)(oT.d, {
                    name: "check"
                  }), " BANNED"]
                }), (0, gT.jsxs)("span", {
                  children: [null !== nT.banned && (0, gT.jsx)(oT.d, {
                    name: "with" === nT.banned ? "check" : "xmark"
                  }), " BANNED"]
                })]
              })
            })]
          })]
        }), (!mw || null !== ow) && (0, gT.jsx)("div", {
          className: "ShaderPackBrowseScenes",
          children: (0, gT.jsx)(cT.c, {
            selected: iT,
            onSelect: PT,
            imageUrl: TT => null === ow ? null : (0, GT.q)(MT.clientSideServerUrls.s3Url, ow, TT, "thumb")
          })
        }), (0, gT.jsx)(ET, {
          results: ZT,
          loading: tT,
          failed: HT,
          onRetry: () => {
            Nw((TT => TT + 1))
          },
          view: nT,
          previewView: iT
        }), "listing" === (null === ZT || void 0 === ZT ? void 0 : ZT.kind) && (0, gT.jsx)(BT.c, {
          className: "ShaderPackBrowsePagination",
          page: ZT.page.pageNumber,
          totalPages: ZT.page.totalPages,
          onSetPage: TT => {
            pT((wT => {
              (0, hT.k)(wT, TT)
            }))
          },
          getPageHref: function(TT) {
            const wT = new URLSearchParams(aT);
            (0, hT.k)(wT, TT);
            const NT = wT.toString();
            return NT ? `${lT.pathname}?${NT}` : lT.pathname
          }
        })]
      })
    }
  },
  8983: (TT, wT, NT) => {
    NT.d(wT, {
      e: () => YT
    });
    var dT = NT(1318),
      yT = NT.n(dT),
      rT = NT(1414),
      xT = NT(1513);

    function YT(TT) {
      let {
        item: wT,
        className: NT
      } = TT;
      const {
        t: dT
      } = (0, rT.G)();
      return null === wT.renderId || wT.previewsOutdated ? (0, xT.jsx)("div", {
        className: yT()("ShaderPackPreviewsNotice", NT),
        children: (0, xT.jsx)("span", {
          children: dT(null === wT.renderId ? "shaderPackListing:screenshotsNotGenerated" : "shaderPackListing:screenshotsNotRegenerated")
        })
      }) : null
    }
  },
  9005: (TT, wT, NT) => {
    NT.d(wT, {
      c: () => oT
    });
    var dT = NT(1318),
      yT = NT.n(dT),
      rT = NT(8980),
      xT = NT(1414),
      YT = NT(8975),
      GT = NT(1513);

    function oT(TT) {
      let {
        selected: wT,
        onSelect: NT,
        imageUrl: dT
      } = TT;
      const {
        t: oT
      } = (0, xT.G)();
      return (0, GT.jsx)("div", {
        className: "ShaderPackViewPicker",
        children: rT.E.map((TT => {
          const rT = dT(TT);
          return (0, GT.jsxs)("button", {
            type: "button",
            "aria-pressed": TT === wT,
            className: yT()("ShaderPackViewOption", {
              Selected: TT === wT
            }),
            onClick: () => {
              NT(TT)
            },
            children: [null !== rT && (0, GT.jsx)("img", {
              src: rT,
              alt: "",
              loading: "lazy",
              draggable: !1
            }), (0, GT.jsx)("span", {
              className: "SmallTextBold",
              children: oT(YT.fb[TT])
            })]
          }, TT)
        }))
      })
    }
  }
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);