export const id = 148;
export const ids = [148];
export const modules = {
  8048: (UU, oU, yU) => {
    yU.r(oU), yU.d(oU, {
      default: () => zU
    });
    var qU = yU(68),
      RU = yU(1877),
      DU = yU(1350),
      VU = yU.n(DU),
      kU = yU(390),
      MU = yU(8060),
      ZU = yU(1721),
      nU = yU(1870),
      TU = yU(5931),
      hU = yU(1799),
      PU = yU(4961),
      pU = yU(5937),
      mU = yU(2028),
      CU = yU(5922),
      wU = yU(1369),
      KU = yU(21),
      FU = yU(1860),
      eU = yU(1449),
      lU = yU(99),
      sU = yU(1440),
      rU = yU(1812),
      aU = yU(1477),
      OU = yU(8055),
      JU = yU(8062),
      GU = yU(1548);

    function YU(UU) {
      let {
        pack: oU,
        view: yU,
        favourite: qU,
        notice: RU
      } = UU;
      const {
        width: DU,
        height: kU
      } = MU.u.thumb, {
        live: TU
      } = oU;
      return (0, GU.jsx)("div", {
        className: "ShaderPackCard",
        children: (0, GU.jsxs)("div", {
          className: "ShaderPackCardTile",
          children: [(0, GU.jsxs)(nU.LinkPreserveSearch, {
            to: (0, OU.W)(oU.packId),
            className: "ShaderPackCardLink",
            children: [TU && (0, GU.jsx)("img", {
              className: "ShaderPackCardImage",
              src: (0, MU.y)(eU.clientSideServerUrls.s3Url, TU, yU, "thumb"),
              width: DU,
              height: kU,
              loading: "lazy",
              alt: "",
              draggable: !1
            }), TU && (0, GU.jsx)(JU.e, {
              item: TU
            }), !TU && (0, GU.jsx)("div", {
              className: "ShaderPackCardImage ShaderPackCardImagePending",
              children: (0, GU.jsx)(ZU.c, {
                name: "hourglass"
              })
            }), (0, GU.jsxs)("div", {
              className: "ShaderPackCardText",
              children: [RU && (0, GU.jsx)("div", {
                className: VU()("ShaderPackCardNotice", {
                  Warning: "warning" === RU.tone
                }),
                children: RU.text
              }), (0, GU.jsx)("div", {
                className: "ShaderPackCardName SmallTextBold",
                children: oU.name
              })]
            })]
          }), TU && (0, GU.jsxs)("div", {
            className: "ShaderPackCardStats",
            children: [(0, GU.jsxs)("div", {
              className: "ShaderPackCardUses SmallTextBold",
              children: [(0, GU.jsx)(ZU.c, {
                name: "download"
              }), (0, aU.J)(TU.downloads)]
            }), qU && (0, GU.jsx)(hU.v, {
              onClick: qU.onToggle,
              isLiked: !0 === qU.isFavourite,
              isLoading: null === qU.isFavourite
            })]
          })]
        })
      })
    }
    var QU = yU(8066);

    function AU(UU) {
      let {
        results: oU,
        loading: yU,
        failed: qU,
        onRetry: RU,
        view: DU,
        previewView: kU
      } = UU;
      const {
        t: MU
      } = (0, sU.J)(), ZU = (0, QU.l)(), nU = Date.now(), TU = null === oU ? 0 : "owned" === oU.kind ? oU.packs.length : oU.page.results.length;
      return (0, GU.jsxs)("div", {
        className: VU()("ShaderPackBrowseResults", {
          Loading: yU && null !== oU
        }),
        children: [yU && null === oU && (0, GU.jsx)("div", {
          className: "ShaderPackBrowseMessage",
          children: (0, GU.jsx)(rU.b, {})
        }), qU && (0, GU.jsxs)("div", {
          className: "ShaderPackBrowseMessage",
          children: [MU("shaderPackListing:loadFailed"), (0, GU.jsx)(hU.e, {
            onClick: RU,
            children: MU("general:tryAgain")
          })]
        }), "listing" === (null === oU || void 0 === oU ? void 0 : oU.kind) && TU > 0 && (0, GU.jsx)("div", {
          className: "ShaderPackBrowseGrid",
          children: oU.page.results.map((UU => (0, GU.jsx)(YU, {
            pack: {
              packId: UU.packId,
              name: UU.name,
              live: UU
            },
            view: kU,
            favourite: {
              isFavourite: ZU.isFavourite(UU.packId),
              onToggle: () => {
                ZU.toggle(UU.packId)
              }
            }
          }, UU.packId)))
        }), "owned" === (null === oU || void 0 === oU ? void 0 : oU.kind) && TU > 0 && (0, GU.jsx)("div", {
          className: "ShaderPackBrowseGrid",
          children: oU.packs.map((UU => {
            var oU;
            return (0, GU.jsx)(YU, {
              pack: UU,
              view: kU,
              notice: UU.owner ? (0, OU.S)(UU.owner, !(null === (oU = UU.live) || void 0 === oU || !oU.renderId), nU, MU)[0] : void 0
            }, UU.packId)
          }))
        }), null !== oU && 0 === TU && (0, GU.jsx)("div", {
          className: "ShaderPackBrowseMessage",
          children: MU(HU(DU))
        })]
      })
    }

    function HU(UU) {
      return "mine" === UU.section ? "shaderPackListing:noOwnPacks" : (0, OU.w)(UU) ? "general:noResults" : "favourites" === UU.section ? "shaderPackListing:noFavourites" : "general:noResults"
    }
    var bU = yU(8077);
    const xU = 24,
      NU = {
        favourites: "general:favourites",
        mine: "shaderPackListing:mine"
      };

    function zU() {
      var UU, oU, yU, DU;
      const {
        t: rU
      } = (0, sU.J)(), aU = (0, nU.useNavigatePreserveSearch)(), JU = (0, RU.s)(), {
        userContext: YU,
        isUserContextUpdating: HU
      } = (0, wU.c)(), [zU, vU] = (0, QU.h)(), [tU, gU] = (0, QU.g)(), LU = (0, qU.useRef)(!1), [IU, BU] = (0, TU.g)(), jU = (0, OU.F)(IU), [SU, dU] = (0, qU.useState)(null !== (UU = jU.searchQuery) && void 0 !== UU ? UU : ""), uU = (0, qU.useRef)(null), {
        searchQuery: XU
      } = jU;
      (0, qU.useEffect)((() => {
        dU(null !== XU && void 0 !== XU ? XU : ""), uU.current && (uU.current.value = null !== XU && void 0 !== XU ? XU : "")
      }), [XU]);
      const [EU, WU] = (0, qU.useState)(null), [cU, iU] = (0, qU.useState)(!1), [fU, Uo] = (0, qU.useState)(!1), [oo, yo] = (0, qU.useState)(0), qo = (0, qU.useRef)(0), Ro = JSON.stringify(jU), Do = (0, OU.l)();

      function Vo() {
        null !== Do ? (aU(Do), KU.e.set({
          openEverythingMenuName: kU.p.SETTINGS,
          openSettingsCategory: "Jp"
        })) : aU("/")
      }

      function ko(UU) {
        BU((oU => {
          (0, OU.jb)(oU, {
            ...jU,
            pageNumber: 1,
            ...UU
          })
        }))
      }

      function Mo() {
        const UU = SU.trim() || null;
        ko({
          searchQuery: UU,
          ...null !== UU && !LU.current && (0, OU.o)(jU) && {
            withFeatures: [],
            withoutFeatures: []
          }
        })
      }(0, CU.d)(Vo), (0, QU.e)(), (0, qU.useEffect)((() => {
        if (HU) return;
        const UU = ++qo.current,
          oU = JSON.parse(Ro);
        iU(!0), Uo(!1), async function(UU) {
          if ("mine" === UU.section) return {
            kind: "owned",
            packs: await FU.b.getOwnedShaderPacks(YU)
          };
          const oU = "favourites" === UU.section,
            yU = oU && (0, OU.o)(UU),
            qU = await FU.b.getShaderPacks(YU, {
              sort: oU ? OU.f : UU.sort,
              features: yU ? [] : UU.withFeatures,
              withoutFeatures: yU ? [] : UU.withoutFeatures,
              searchQuery: UU.searchQuery,
              pageNumber: UU.pageNumber,
              pageSize: xU,
              onlyFavourites: oU,
              banned: (0, OU.s)(YU) ? (0, OU.d)(UU.banned) : void 0
            });
          return {
            kind: "listing",
            page: qU
          }
        }(oU).then((oU => {
          qo.current === UU && WU(oU)
        })).catch((oU => {
          qo.current === UU && (console.error("Failed to get shader packs", oU), WU(null), Uo(!0))
        })).finally((() => {
          qo.current === UU && iU(!1)
        }))
      }), [Ro, YU, HU, oo]);
      const [Zo, no] = (0, qU.useState)(null), To = null !== (yU = null === (DU = ("listing" === (null === EU || void 0 === EU ? void 0 : EU.kind) ? EU.page.results : (null !== (oU = null === EU || void 0 === EU ? void 0 : EU.packs) && void 0 !== oU ? oU : []).flatMap((UU => UU.live ? [UU.live] : [])))[0]) || void 0 === DU ? void 0 : DU.baselineVersion) && void 0 !== yU ? yU : null;
      (0, qU.useEffect)((() => {
        null !== To && no(To)
      }), [To]);
      const ho = "mine" === jU.section,
        Po = (0, OU.s)(YU),
        po = UU => {
          "explore" !== jU.section && (UU.stopPropagation(), UU.preventDefault(), ko({
            section: "explore"
          }))
        };
      return (0, GU.jsxs)("div", {
        className: "ShaderPackBrowse AnimFadeIn",
        children: [(0, GU.jsx)(hU.c, {
          onClick: Vo,
          children: rU(null === Do ? "homePage:backToGames" : "shaderPackListing:backToSettings")
        }), (0, GU.jsxs)("div", {
          className: "ShaderPackBrowseHeader",
          children: [(0, GU.jsxs)("div", {
            className: "ShaderPackBrowseHeaderRow",
            children: [(0, GU.jsx)("h1", {
              className: "VisuallyHidden",
              children: rU("shaderPackListing:title")
            }), (0, GU.jsxs)("div", {
              className: "ShaderPackBrowseTabs",
              children: [(0, GU.jsx)("div", {
                className: VU()("ShaderPackBrowseSort", {
                  Active: "explore" === jU.section
                }),
                onMouseDownCapture: po,
                onTouchEndCapture: po,
                children: (0, GU.jsx)(PU.c, {
                  options: MU.z.map((UU => ({
                    value: UU,
                    label: rU(OU.$[UU])
                  }))),
                  value: jU.sort,
                  onChange: UU => {
                    ko({
                      section: "explore",
                      sort: UU.value
                    })
                  }
                })
              }), Object.keys(NU).map((UU => (0, GU.jsx)(hU.S, {
                active: jU.section === UU,
                onClick: () => {
                  ko({
                    section: UU
                  })
                },
                children: rU(NU[UU])
              }, UU)))]
            }), !ho && (0, GU.jsx)("div", {
              className: "ShaderPackBrowseDivider"
            }), !ho && (0, GU.jsxs)("div", {
              className: "ShaderPackBrowseSearch",
              children: [(0, GU.jsx)("div", {
                className: "ShaderPackBrowseSearchIcon",
                children: (0, GU.jsx)(ZU.c, {
                  name: "magnifying-glass"
                })
              }), (0, GU.jsx)(mU.d, {
                className: "ShaderPackBrowseSearchInput",
                placeholderText: rU("shaderPackListing:searchPlaceholder"),
                maxLength: MU.M,
                defaultValue: SU,
                domRef: uU,
                onValueChange: dU,
                onEnter: Mo
              }), (0, GU.jsx)(hU.e, {
                onClick: Mo,
                children: rU("general:search")
              })]
            }), !ho && (0, GU.jsxs)(hU.S, {
              className: VU()("ShaderPackBrowseFilterToggle", {
                Open: tU
              }),
              pressed: tU,
              onClick: () => {
                gU(!tU)
              },
              children: [rU("shaderPackListing:filter"), " ", (0, GU.jsx)(ZU.c, {
                name: tU ? "angle-up" : "angle-down"
              })]
            }), (0, GU.jsx)("div", {
              className: "ShaderPackBrowseSpace"
            }), lU.featureFlags.settings.canUseShaderPacks && (0, GU.jsxs)(hU.l, {
              onClick: () => {
                aU(OU.Z)
              },
              children: [(0, GU.jsx)(ZU.c, {
                name: "upload"
              }), " ", rU("shaderPackListing:publish")]
            })]
          }), !ho && tU && (0, GU.jsxs)("div", {
            className: "ShaderPackBrowseFeatures",
            children: [OU.B.map((UU => {
              const oU = (0, OU.j)(jU, UU),
                yU = rU(OU.L[UU]);
              return (0, GU.jsx)(hU.S, {
                className: VU()("ShaderPackBrowseFeature", {
                  Without: "without" === oU
                }),
                active: "with" === oU,
                pressed: null !== oU,
                onClick: () => {
                  LU.current = !0, ko((0, OU.hb)(jU, UU))
                },
                children: (0, GU.jsxs)("span", {
                  className: "ShaderPackBrowseFeatureLabel",
                  children: [(0, GU.jsxs)("span", {
                    className: "ShaderPackBrowseFeatureReserve",
                    children: [(0, GU.jsx)(ZU.c, {
                      name: "check"
                    }), " ", yU]
                  }), (0, GU.jsxs)("span", {
                    children: [null !== oU && (0, GU.jsx)(ZU.c, {
                      name: "with" === oU ? "check" : "xmark"
                    }), " ", yU]
                  })]
                })
              }, UU)
            })), Po && (0, GU.jsx)(hU.S, {
              className: VU()("ShaderPackBrowseFeature", {
                Without: "without" === jU.banned
              }),
              active: "with" === jU.banned,
              pressed: null !== jU.banned,
              onClick: () => {
                const UU = "without" === jU.banned && !LU.current && (0, OU.o)(jU);
                ko({
                  banned: (0, OU.D)(jU.banned),
                  ...UU && {
                    withFeatures: [],
                    withoutFeatures: []
                  }
                })
              },
              children: (0, GU.jsxs)("span", {
                className: "ShaderPackBrowseFeatureLabel",
                children: [(0, GU.jsxs)("span", {
                  className: "ShaderPackBrowseFeatureReserve",
                  children: [(0, GU.jsx)(ZU.c, {
                    name: "check"
                  }), " BANNED"]
                }), (0, GU.jsxs)("span", {
                  children: [null !== jU.banned && (0, GU.jsx)(ZU.c, {
                    name: "with" === jU.banned ? "check" : "xmark"
                  }), " BANNED"]
                })]
              })
            })]
          })]
        }), (!ho || null !== Zo) && (0, GU.jsx)("div", {
          className: "ShaderPackBrowseScenes",
          children: (0, GU.jsx)(bU.c, {
            selected: zU,
            onSelect: vU,
            imageUrl: UU => null === Zo ? null : (0, MU.o)(eU.clientSideServerUrls.s3Url, Zo, UU, "thumb")
          })
        }), (0, GU.jsx)(AU, {
          results: EU,
          loading: cU,
          failed: fU,
          onRetry: () => {
            yo((UU => UU + 1))
          },
          view: jU,
          previewView: zU
        }), "listing" === (null === EU || void 0 === EU ? void 0 : EU.kind) && (0, GU.jsx)(pU.b, {
          className: "ShaderPackBrowsePagination",
          page: EU.page.pageNumber,
          totalPages: EU.page.totalPages,
          onSetPage: UU => {
            BU((oU => {
              (0, TU.f)(oU, UU)
            }))
          },
          getPageHref: function(UU) {
            const oU = new URLSearchParams(IU);
            (0, TU.f)(oU, UU);
            const yU = oU.toString();
            return yU ? `${JU.pathname}?${yU}` : JU.pathname
          }
        })]
      })
    }
  },
  8062: (UU, oU, yU) => {
    yU.d(oU, {
      e: () => kU
    });
    var qU = yU(1350),
      RU = yU.n(qU),
      DU = yU(1440),
      VU = yU(1548);

    function kU(UU) {
      let {
        item: oU,
        className: yU
      } = UU;
      const {
        t: qU
      } = (0, DU.J)();
      return null === oU.renderId || oU.previewsOutdated ? (0, VU.jsx)("div", {
        className: RU()("ShaderPackPreviewsNotice", yU),
        children: (0, VU.jsx)("span", {
          children: qU(null === oU.renderId ? "shaderPackListing:screenshotsNotGenerated" : "shaderPackListing:screenshotsNotRegenerated")
        })
      }) : null
    }
  },
  8077: (UU, oU, yU) => {
    yU.d(oU, {
      c: () => ZU
    });
    var qU = yU(1350),
      RU = yU.n(qU),
      DU = yU(8060),
      VU = yU(1440),
      kU = yU(8055),
      MU = yU(1548);

    function ZU(UU) {
      let {
        selected: oU,
        onSelect: yU,
        imageUrl: qU
      } = UU;
      const {
        t: ZU
      } = (0, VU.J)();
      return (0, MU.jsx)("div", {
        className: "ShaderPackViewPicker",
        children: DU.F.map((UU => {
          const DU = qU(UU);
          return (0, MU.jsxs)("button", {
            type: "button",
            "aria-pressed": UU === oU,
            className: RU()("ShaderPackViewOption", {
              Selected: UU === oU
            }),
            onClick: () => {
              yU(UU)
            },
            children: [null !== DU && (0, MU.jsx)("img", {
              src: DU,
              alt: "",
              loading: "lazy",
              draggable: !1
            }), (0, MU.jsx)("span", {
              className: "SmallTextBold",
              children: ZU(kU.db[UU])
            })]
          }, UU)
        }))
      })
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);