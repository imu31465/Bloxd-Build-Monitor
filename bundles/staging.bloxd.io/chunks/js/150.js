export const id = 150;
export const ids = [150];
export const modules = {
  8235: (UU, uU, FU) => {
    FU.r(uU), FU.d(uU, {
      default: () => rU
    });
    var tU = FU(55),
      aU = FU(1872),
      gU = FU(1331),
      pU = FU.n(gU),
      nU = FU(371),
      NU = FU(8242),
      dU = FU(1712),
      AU = FU(1862),
      oU = FU(6072),
      WU = FU(1796),
      KU = FU(5100),
      xU = FU(6080),
      LU = FU(2075),
      eU = FU(6064),
      bU = FU(1342),
      qU = FU(22),
      CU = FU(1849),
      vU = FU(1437),
      iU = FU(101),
      sU = FU(1424),
      GU = FU(1811),
      PU = FU(1471),
      hU = FU(8237),
      EU = FU(8245),
      yU = FU(1548);

    function cU(UU) {
      let {
        pack: uU,
        view: FU,
        favourite: tU,
        notice: aU
      } = UU;
      const {
        width: gU,
        height: nU
      } = NU.y.thumb, {
        live: oU
      } = uU;
      return (0, yU.jsx)("div", {
        className: "ShaderPackCard",
        children: (0, yU.jsxs)("div", {
          className: "ShaderPackCardTile",
          children: [(0, yU.jsxs)(AU.LinkPreserveSearch, {
            to: (0, hU.jb)(uU.packId),
            className: "ShaderPackCardLink",
            children: [oU && (0, yU.jsx)("img", {
              className: "ShaderPackCardImage",
              src: (0, NU.z)(vU.clientSideServerUrls.s3Url, oU, FU, "thumb"),
              width: gU,
              height: nU,
              loading: "lazy",
              alt: "",
              draggable: !1
            }), oU && (0, yU.jsx)(EU.d, {
              item: oU
            }), !oU && (0, yU.jsx)("div", {
              className: "ShaderPackCardImage ShaderPackCardImagePending",
              children: (0, yU.jsx)(dU.c, {
                name: "hourglass"
              })
            }), (0, yU.jsxs)("div", {
              className: "ShaderPackCardText",
              children: [aU && (0, yU.jsx)("div", {
                className: pU()("ShaderPackCardNotice", {
                  Warning: "warning" === aU.tone
                }),
                children: aU.text
              }), (0, yU.jsx)("div", {
                className: "ShaderPackCardName SmallTextBold",
                children: uU.name
              })]
            })]
          }), oU && (0, yU.jsxs)("div", {
            className: "ShaderPackCardStats",
            children: [(0, yU.jsxs)("div", {
              className: "ShaderPackCardUses SmallTextBold",
              children: [(0, yU.jsx)(dU.c, {
                name: "download"
              }), (0, PU.P)(oU.downloads)]
            }), tU && (0, yU.jsx)(WU.F, {
              onClick: tU.onToggle,
              isLiked: !0 === tU.isFavourite,
              isLoading: null === tU.isFavourite
            })]
          })]
        })
      })
    }
    var zU = FU(8253);

    function JU(UU) {
      let {
        results: uU,
        loading: FU,
        failed: tU,
        onRetry: aU,
        view: gU,
        previewView: nU
      } = UU;
      const {
        t: NU
      } = (0, sU.C)(), dU = (0, zU.l)(), AU = Date.now(), oU = null === uU ? 0 : "owned" === uU.kind ? uU.packs.length : uU.page.results.length;
      return (0, yU.jsxs)("div", {
        className: pU()("ShaderPackBrowseResults", {
          Loading: FU && null !== uU
        }),
        children: [FU && null === uU && (0, yU.jsx)("div", {
          className: "ShaderPackBrowseMessage",
          children: (0, yU.jsx)(GU.d, {})
        }), tU && (0, yU.jsxs)("div", {
          className: "ShaderPackBrowseMessage",
          children: [NU("shaderPackListing:loadFailed"), (0, yU.jsx)(WU.f, {
            onClick: aU,
            children: NU("general:tryAgain")
          })]
        }), "listing" === (null === uU || void 0 === uU ? void 0 : uU.kind) && oU > 0 && (0, yU.jsx)("div", {
          className: "ShaderPackBrowseGrid",
          children: uU.page.results.map((UU => (0, yU.jsx)(cU, {
            pack: {
              packId: UU.packId,
              name: UU.name,
              live: UU
            },
            view: nU,
            favourite: {
              isFavourite: dU.isFavourite(UU.packId),
              onToggle: () => {
                dU.toggle(UU.packId)
              }
            }
          }, UU.packId)))
        }), "owned" === (null === uU || void 0 === uU ? void 0 : uU.kind) && oU > 0 && (0, yU.jsx)("div", {
          className: "ShaderPackBrowseGrid",
          children: uU.packs.map((UU => {
            var uU;
            return (0, yU.jsx)(cU, {
              pack: UU,
              view: nU,
              notice: UU.owner ? (0, hU.fb)(UU.owner, !(null === (uU = UU.live) || void 0 === uU || !uU.renderId), AU, NU)[0] : void 0
            }, UU.packId)
          }))
        }), null !== uU && 0 === oU && (0, yU.jsx)("div", {
          className: "ShaderPackBrowseMessage",
          children: NU(SU(gU))
        })]
      })
    }

    function SU(UU) {
      return "mine" === UU.section ? "shaderPackListing:noOwnPacks" : (0, hU.z)(UU) ? "general:noResults" : "favourites" === UU.section ? "shaderPackListing:noFavourites" : "general:noResults"
    }
    var ZU = FU(8265);
    const jU = 24,
      QU = {
        favourites: "general:favourites",
        mine: "shaderPackListing:mine"
      };

    function rU() {
      var UU, uU, FU, gU;
      const {
        t: GU
      } = (0, sU.C)(), PU = (0, AU.useNavigatePreserveSearch)(), EU = (0, aU.u)(), {
        userContext: cU,
        isUserContextUpdating: SU
      } = (0, bU.b)(), [rU, IU] = (0, zU.h)(), [kU, BU] = (0, zU.g)(), MU = (0, tU.useRef)(!1), [XU, RU] = (0, oU.p)(), fU = (0, hU.N)(XU), [lU, OU] = (0, tU.useState)(null !== (UU = fU.searchQuery) && void 0 !== UU ? UU : ""), TU = (0, tU.useRef)(null), {
        searchQuery: HU
      } = fU;
      (0, tU.useEffect)((() => {
        OU(null !== HU && void 0 !== HU ? HU : ""), TU.current && (TU.current.value = null !== HU && void 0 !== HU ? HU : "")
      }), [HU]);
      const [mU, wU] = (0, tU.useState)(null), [YU, VU] = (0, tU.useState)(!1), [DU, Uu] = (0, tU.useState)(!1), [uu, Fu] = (0, tU.useState)(0), tu = (0, tU.useRef)(0), au = JSON.stringify(fU), gu = (0, hU.q)();

      function pu() {
        null !== gu ? (PU(gu), qU.d.set({
          openEverythingMenuName: nU.q.SETTINGS,
          openSettingsCategory: "Zx"
        })) : PU("/")
      }

      function nu(UU) {
        RU((uU => {
          (0, hU.vb)(uU, {
            ...fU,
            pageNumber: 1,
            ...UU
          })
        }))
      }

      function Nu() {
        const UU = lU.trim() || null;
        nu({
          searchQuery: UU,
          ...null !== UU && !MU.current && (0, hU.u)(fU) && {
            withFeatures: [],
            withoutFeatures: []
          }
        })
      }(0, eU.e)(pu), (0, zU.d)(), (0, tU.useEffect)((() => {
        if (SU) return;
        const UU = ++tu.current,
          uU = JSON.parse(au);
        VU(!0), Uu(!1), async function(UU) {
          if ("mine" === UU.section) return {
            kind: "owned",
            packs: await CU.e.getOwnedShaderPacks(cU)
          };
          const uU = "favourites" === UU.section,
            FU = uU && (0, hU.u)(UU),
            tU = await CU.e.getShaderPacks(cU, {
              sort: uU ? hU.h : UU.sort,
              features: FU ? [] : UU.withFeatures,
              withoutFeatures: FU ? [] : UU.withoutFeatures,
              searchQuery: UU.searchQuery,
              pageNumber: UU.pageNumber,
              pageSize: jU,
              onlyFavourites: uU,
              banned: (0, hU.w)(cU) ? (0, hU.e)(UU.banned) : void 0
            });
          return {
            kind: "listing",
            page: tU
          }
        }(uU).then((uU => {
          tu.current === UU && wU(uU)
        })).catch((uU => {
          tu.current === UU && (console.error("Failed to get shader packs", uU), wU(null), Uu(!0))
        })).finally((() => {
          tu.current === UU && VU(!1)
        }))
      }), [au, cU, SU, uu]);
      const [du, Au] = (0, tU.useState)(null), ou = null !== (FU = null === (gU = ("listing" === (null === mU || void 0 === mU ? void 0 : mU.kind) ? mU.page.results : (null !== (uU = null === mU || void 0 === mU ? void 0 : mU.packs) && void 0 !== uU ? uU : []).flatMap((UU => UU.live ? [UU.live] : [])))[0]) || void 0 === gU ? void 0 : gU.baselineVersion) && void 0 !== FU ? FU : null;
      (0, tU.useEffect)((() => {
        null !== ou && Au(ou)
      }), [ou]);
      const Wu = "mine" === fU.section,
        Ku = (0, hU.w)(cU),
        xu = UU => {
          "explore" !== fU.section && (UU.stopPropagation(), UU.preventDefault(), nu({
            section: "explore"
          }))
        };
      return (0, yU.jsxs)("div", {
        className: "ShaderPackBrowse AnimFadeIn",
        children: [(0, yU.jsx)(WU.c, {
          onClick: pu,
          children: GU(null === gu ? "homePage:backToGames" : "shaderPackListing:backToSettings")
        }), (0, yU.jsxs)("div", {
          className: "ShaderPackBrowseHeader",
          children: [(0, yU.jsxs)("div", {
            className: "ShaderPackBrowseHeaderRow",
            children: [(0, yU.jsx)("h1", {
              className: "VisuallyHidden",
              children: GU("shaderPackListing:title")
            }), (0, yU.jsxs)("div", {
              className: "ShaderPackBrowseTabs",
              children: [(0, yU.jsx)("div", {
                className: pU()("ShaderPackBrowseSort", {
                  Active: "explore" === fU.section
                }),
                onMouseDownCapture: xu,
                onTouchEndCapture: xu,
                children: (0, yU.jsx)(KU.c, {
                  options: NU.C.map((UU => ({
                    value: UU,
                    label: GU(hU.pb[UU])
                  }))),
                  value: fU.sort,
                  onChange: UU => {
                    nu({
                      section: "explore",
                      sort: UU.value
                    })
                  }
                })
              }), Object.keys(QU).map((UU => (0, yU.jsx)(WU.bb, {
                active: fU.section === UU,
                onClick: () => {
                  nu({
                    section: UU
                  })
                },
                children: GU(QU[UU])
              }, UU)))]
            }), !Wu && (0, yU.jsx)("div", {
              className: "ShaderPackBrowseDivider"
            }), !Wu && (0, yU.jsxs)("div", {
              className: "ShaderPackBrowseSearch",
              children: [(0, yU.jsx)("div", {
                className: "ShaderPackBrowseSearchIcon",
                children: (0, yU.jsx)(dU.c, {
                  name: "magnifying-glass"
                })
              }), (0, yU.jsx)(LU.c, {
                className: "ShaderPackBrowseSearchInput",
                placeholderText: GU("shaderPackListing:searchPlaceholder"),
                maxLength: NU.L,
                defaultValue: lU,
                domRef: TU,
                onValueChange: OU,
                onEnter: Nu
              }), (0, yU.jsx)(WU.f, {
                onClick: Nu,
                children: GU("general:search")
              })]
            }), !Wu && (0, yU.jsxs)(WU.bb, {
              className: pU()("ShaderPackBrowseFilterToggle", {
                Open: kU
              }),
              pressed: kU,
              onClick: () => {
                BU(!kU)
              },
              children: [GU("shaderPackListing:filter"), " ", (0, yU.jsx)(dU.c, {
                name: kU ? "angle-up" : "angle-down"
              })]
            }), (0, yU.jsx)("div", {
              className: "ShaderPackBrowseSpace"
            }), iU.featureFlags.settings.canUseShaderPacks && (0, yU.jsxs)(WU.r, {
              onClick: () => {
                PU(hU.lb)
              },
              children: [(0, yU.jsx)(dU.c, {
                name: "upload"
              }), " ", GU("shaderPackListing:publish")]
            })]
          }), !Wu && kU && (0, yU.jsxs)("div", {
            className: "ShaderPackBrowseFeatures",
            children: [hU.H.map((UU => {
              const uU = (0, hU.j)(fU, UU),
                FU = GU(hU.Z[UU]);
              return (0, yU.jsx)(WU.bb, {
                className: pU()("ShaderPackBrowseFeature", {
                  Without: "without" === uU
                }),
                active: "with" === uU,
                pressed: null !== uU,
                onClick: () => {
                  MU.current = !0, nu((0, hU.tb)(fU, UU))
                },
                children: (0, yU.jsxs)("span", {
                  className: "ShaderPackBrowseFeatureLabel",
                  children: [(0, yU.jsxs)("span", {
                    className: "ShaderPackBrowseFeatureReserve",
                    children: [(0, yU.jsx)(dU.c, {
                      name: "check"
                    }), " ", FU]
                  }), (0, yU.jsxs)("span", {
                    children: [null !== uU && (0, yU.jsx)(dU.c, {
                      name: "with" === uU ? "check" : "xmark"
                    }), " ", FU]
                  })]
                })
              }, UU)
            })), Ku && (0, yU.jsx)(WU.bb, {
              className: pU()("ShaderPackBrowseFeature", {
                Without: "without" === fU.banned
              }),
              active: "with" === fU.banned,
              pressed: null !== fU.banned,
              onClick: () => {
                const UU = "without" === fU.banned && !MU.current && (0, hU.u)(fU);
                nu({
                  banned: (0, hU.J)(fU.banned),
                  ...UU && {
                    withFeatures: [],
                    withoutFeatures: []
                  }
                })
              },
              children: (0, yU.jsxs)("span", {
                className: "ShaderPackBrowseFeatureLabel",
                children: [(0, yU.jsxs)("span", {
                  className: "ShaderPackBrowseFeatureReserve",
                  children: [(0, yU.jsx)(dU.c, {
                    name: "check"
                  }), " BANNED"]
                }), (0, yU.jsxs)("span", {
                  children: [null !== fU.banned && (0, yU.jsx)(dU.c, {
                    name: "with" === fU.banned ? "check" : "xmark"
                  }), " BANNED"]
                })]
              })
            })]
          })]
        }), (!Wu || null !== du) && (0, yU.jsx)("div", {
          className: "ShaderPackBrowseScenes",
          children: (0, yU.jsx)(ZU.c, {
            selected: rU,
            onSelect: IU,
            imageUrl: UU => null === du ? null : (0, NU.s)(vU.clientSideServerUrls.s3Url, du, UU, "thumb")
          })
        }), (0, yU.jsx)(JU, {
          results: mU,
          loading: YU,
          failed: DU,
          onRetry: () => {
            Fu((UU => UU + 1))
          },
          view: fU,
          previewView: rU
        }), "listing" === (null === mU || void 0 === mU ? void 0 : mU.kind) && (0, yU.jsx)(xU.e, {
          className: "ShaderPackBrowsePagination",
          page: mU.page.pageNumber,
          totalPages: mU.page.totalPages,
          onSetPage: UU => {
            RU((uU => {
              (0, oU.m)(uU, UU)
            }))
          },
          getPageHref: function(UU) {
            const uU = new URLSearchParams(XU);
            (0, oU.m)(uU, UU);
            const FU = uU.toString();
            return FU ? `${EU.pathname}?${FU}` : EU.pathname
          }
        })]
      })
    }
  },
  8245: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => nU
    });
    var tU = FU(1331),
      aU = FU.n(tU),
      gU = FU(1424),
      pU = FU(1548);

    function nU(UU) {
      let {
        item: uU,
        className: FU
      } = UU;
      const {
        t: tU
      } = (0, gU.C)();
      return null === uU.renderId || uU.previewsOutdated ? (0, pU.jsx)("div", {
        className: aU()("ShaderPackPreviewsNotice", FU),
        children: (0, pU.jsx)("span", {
          children: tU(null === uU.renderId ? "shaderPackListing:screenshotsNotGenerated" : "shaderPackListing:screenshotsNotRegenerated")
        })
      }) : null
    }
  },
  8265: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => dU
    });
    var tU = FU(1331),
      aU = FU.n(tU),
      gU = FU(8242),
      pU = FU(1424),
      nU = FU(8237),
      NU = FU(1548);

    function dU(UU) {
      let {
        selected: uU,
        onSelect: FU,
        imageUrl: tU
      } = UU;
      const {
        t: dU
      } = (0, pU.C)();
      return (0, NU.jsx)("div", {
        className: "ShaderPackViewPicker",
        children: gU.F.map((UU => {
          const gU = tU(UU);
          return (0, NU.jsxs)("button", {
            type: "button",
            "aria-pressed": UU === uU,
            className: aU()("ShaderPackViewOption", {
              Selected: UU === uU
            }),
            onClick: () => {
              FU(UU)
            },
            children: [null !== gU && (0, NU.jsx)("img", {
              src: gU,
              alt: "",
              loading: "lazy",
              draggable: !1
            }), (0, NU.jsx)("span", {
              className: "SmallTextBold",
              children: dU(nU.qb[UU])
            })]
          }, UU)
        }))
      })
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);