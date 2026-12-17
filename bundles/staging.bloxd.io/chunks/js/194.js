export const id = 194;
export const ids = [194];
export const modules = {
  10339: (UU, jU, eU) => {
    eU.r(jU), eU.d(jU, {
      default: () => VU
    });
    var nU = eU(70),
      FU = eU(2051),
      OU = eU(1406),
      pU = eU.n(OU),
      KU = eU(460),
      TU = eU(8079),
      wU = eU(1899),
      qU = eU(2037),
      uU = eU(7179),
      AU = eU(1979),
      lU = eU(6735),
      JU = eU(5339),
      WU = eU(7181),
      aU = eU(2351),
      zU = eU(7170),
      fU = eU(1468),
      tU = eU(1414),
      HU = eU(2020),
      DU = eU(1538),
      RU = eU(113),
      LU = eU(1527),
      SU = eU(1985),
      cU = eU(448),
      NU = eU(8070),
      XU = eU(10343),
      oU = eU(1621),
      EU = eU(1435);

    function BU(UU) {
      let {
        pack: jU,
        view: eU,
        favourite: nU,
        notice: FU
      } = UU;
      const {
        width: OU,
        height: KU
      } = TU.s.thumb, {
        live: uU
      } = jU;
      return (0, EU.jsx)("div", {
        className: "ShaderPackCard",
        children: (0, EU.jsx)(oU.c, {
          level: 3,
          size: "medium",
          interactive: !0,
          surface: "raised",
          className: "ShaderPackCardTile",
          children: (0, EU.jsxs)("div", {
            className: "ShaderPackCardClip",
            children: [(0, EU.jsxs)(qU.LinkPreserveSearch, {
              to: (0, NU.X)(jU.packId),
              className: "ShaderPackCardLink",
              children: [uU && (0, EU.jsx)("img", {
                className: "ShaderPackCardImage",
                src: (0, TU.u)(DU.clientSideServerUrls.s3Url, uU, eU, "thumb"),
                width: OU,
                height: KU,
                loading: "lazy",
                alt: "",
                draggable: !1
              }), uU && (0, EU.jsx)(XU.b, {
                item: uU
              }), !uU && (0, EU.jsx)("div", {
                className: "ShaderPackCardImage ShaderPackCardImagePending",
                children: (0, EU.jsx)(wU.c, {
                  name: "hourglass"
                })
              }), (0, EU.jsxs)("div", {
                className: "ShaderPackCardText",
                children: [FU && (0, EU.jsx)("div", {
                  className: pU()("ShaderPackCardNotice", {
                    Warning: "warning" === FU.tone
                  }),
                  children: FU.text
                }), (0, EU.jsx)("div", {
                  className: "ShaderPackCardName SmallTextBold",
                  children: jU.name
                })]
              })]
            }), uU && (0, EU.jsxs)("div", {
              className: "ShaderPackCardStats",
              children: [(0, EU.jsxs)("div", {
                className: "ShaderPackCardUses SmallTextBold",
                children: [(0, EU.jsx)(wU.c, {
                  name: "download"
                }), (0, cU.H)(uU.downloads)]
              }), nU && (0, EU.jsx)(AU.A, {
                onClick: nU.onToggle,
                isLiked: !0 === nU.isFavourite,
                isLoading: null === nU.isFavourite
              })]
            })]
          })
        })
      })
    }
    var ZU = eU(10348);

    function rU(UU) {
      let {
        results: jU,
        loading: eU,
        failed: nU,
        onRetry: FU,
        view: OU,
        previewView: KU
      } = UU;
      const {
        t: TU
      } = (0, LU.P)(), wU = (0, ZU.i)(), qU = Date.now(), uU = null === jU ? 0 : "owned" === jU.kind ? jU.packs.length : jU.page.results.length;
      return (0, EU.jsxs)("div", {
        className: pU()("ShaderPackBrowseResults", {
          Loading: eU && null !== jU
        }),
        children: [eU && null === jU && (0, EU.jsx)("div", {
          className: "ShaderPackBrowseMessage",
          children: (0, EU.jsx)(SU.e, {})
        }), nU && (0, EU.jsxs)("div", {
          className: "ShaderPackBrowseMessage",
          children: [TU("shaderPackListing:loadFailed"), (0, EU.jsx)(AU.f, {
            onClick: FU,
            children: TU("general:tryAgain")
          })]
        }), "listing" === (null === jU || void 0 === jU ? void 0 : jU.kind) && uU > 0 && (0, EU.jsx)("div", {
          className: "ShaderPackBrowseGrid",
          children: jU.page.results.map((UU => (0, EU.jsx)(BU, {
            pack: {
              packId: UU.packId,
              name: UU.name,
              live: UU
            },
            view: KU,
            favourite: {
              isFavourite: wU.isFavourite(UU.packId),
              onToggle: () => {
                wU.toggle(UU.packId)
              }
            }
          }, UU.packId)))
        }), "owned" === (null === jU || void 0 === jU ? void 0 : jU.kind) && uU > 0 && (0, EU.jsx)("div", {
          className: "ShaderPackBrowseGrid",
          children: jU.packs.map((UU => {
            var jU;
            return (0, EU.jsx)(BU, {
              pack: UU,
              view: KU,
              notice: UU.owner ? (0, NU.U)(UU.owner, !(null === (jU = UU.live) || void 0 === jU || !jU.renderId), qU, TU)[0] : void 0
            }, UU.packId)
          }))
        }), null !== jU && 0 === uU && (0, EU.jsx)("div", {
          className: "ShaderPackBrowseMessage",
          children: TU(YU(OU))
        })]
      })
    }

    function YU(UU) {
      return "mine" === UU.section ? "shaderPackListing:noOwnPacks" : (0, NU.v)(UU) ? "general:noResults" : "favourites" === UU.section ? "shaderPackListing:noFavourites" : "general:noResults"
    }
    var IU = eU(10357);
    const GU = 24,
      hU = {
        favourites: "general:favourites",
        mine: "shaderPackListing:mine"
      };

    function VU() {
      var UU, jU, eU, OU;
      const {
        t: SU
      } = (0, LU.P)(), cU = (0, qU.useNavigatePreserveSearch)(), XU = (0, FU.u)(), {
        userContext: oU,
        isUserContextUpdating: BU
      } = (0, fU.b)(), [YU, VU] = (0, ZU.e)(), [yU, iU] = (0, ZU.c)(), gU = (0, nU.useRef)(!1), [QU, CU] = (0, uU.r)(), mU = (0, NU.F)(QU), [kU, sU] = (0, nU.useState)(null !== (UU = mU.searchQuery) && void 0 !== UU ? UU : ""), bU = (0, nU.useRef)(null), {
        searchQuery: MU
      } = mU;
      (0, nU.useEffect)((() => {
        sU(null !== MU && void 0 !== MU ? MU : ""), bU.current && (bU.current.value = null !== MU && void 0 !== MU ? MU : "")
      }), [MU]);
      const [xU, vU] = (0, nU.useState)(null), [PU, dU] = (0, nU.useState)(!1), [Uj, jj] = (0, nU.useState)(!1), [ej, nj] = (0, nU.useState)(0), Fj = (0, nU.useRef)(0), Oj = JSON.stringify(mU), pj = (0, NU.o)();

      function Kj() {
        null !== pj ? (cU(pj), tU.d.openPage(KU.q.SETTINGS, {
          openSettingsCategory: "XA"
        })) : cU("/")
      }

      function Tj(UU) {
        CU((jU => {
          (0, NU.ib)(jU, {
            ...mU,
            pageNumber: 1,
            ...UU
          })
        }))
      }

      function wj() {
        const UU = kU.trim() || null;
        Tj({
          searchQuery: UU,
          ...null !== UU && !gU.current && (0, NU.q)(mU) && {
            withFeatures: [],
            withoutFeatures: []
          }
        })
      }(0, zU.c)(Kj), (0, ZU.b)(), (0, nU.useEffect)((() => {
        if (BU) return;
        const UU = ++Fj.current,
          jU = JSON.parse(Oj);
        dU(!0), jj(!1), async function(UU) {
          if ("mine" === UU.section) return {
            kind: "owned",
            packs: await HU.e.getOwnedShaderPacks(oU)
          };
          const jU = "favourites" === UU.section,
            eU = jU && (0, NU.q)(UU),
            nU = await HU.e.getShaderPacks(oU, {
              sort: jU ? NU.h : UU.sort,
              features: eU ? [] : UU.withFeatures,
              withoutFeatures: eU ? [] : UU.withoutFeatures,
              searchQuery: UU.searchQuery,
              pageNumber: UU.pageNumber,
              pageSize: GU,
              onlyFavourites: jU,
              banned: (0, NU.r)(oU) ? (0, NU.e)(UU.banned) : void 0
            });
          return {
            kind: "listing",
            page: nU
          }
        }(jU).then((jU => {
          Fj.current === UU && vU(jU)
        })).catch((jU => {
          Fj.current === UU && (console.error("Failed to get shader packs", jU), vU(null), jj(!0))
        })).finally((() => {
          Fj.current === UU && dU(!1)
        }))
      }), [Oj, oU, BU, ej]);
      const [qj, uj] = (0, nU.useState)(null), Aj = null !== (eU = null === (OU = ("listing" === (null === xU || void 0 === xU ? void 0 : xU.kind) ? xU.page.results : (null !== (jU = null === xU || void 0 === xU ? void 0 : xU.packs) && void 0 !== jU ? jU : []).flatMap((UU => UU.live ? [UU.live] : [])))[0]) || void 0 === OU ? void 0 : OU.baselineVersion) && void 0 !== eU ? eU : null;
      (0, nU.useEffect)((() => {
        null !== Aj && uj(Aj)
      }), [Aj]);
      const lj = "mine" === mU.section,
        Jj = (0, NU.r)(oU),
        Wj = UU => {
          "explore" !== mU.section && (UU.stopPropagation(), UU.preventDefault(), Tj({
            section: "explore"
          }))
        };
      return (0, EU.jsxs)("div", {
        className: "ShaderPackBrowse AnimFadeIn",
        children: [(0, EU.jsx)(lU.d, {
          onClick: Kj,
          children: SU(null === pj ? "homePage:backToGames" : "shaderPackListing:backToSettings")
        }), (0, EU.jsxs)("div", {
          className: "ShaderPackBrowseHeader",
          children: [(0, EU.jsxs)("div", {
            className: "ShaderPackBrowseHeaderRow",
            children: [(0, EU.jsx)("h1", {
              className: "VisuallyHidden",
              children: SU("shaderPackListing:title")
            }), (0, EU.jsxs)("div", {
              className: "ShaderPackBrowseTabs",
              children: [(0, EU.jsx)("div", {
                className: pU()("ShaderPackBrowseSort", {
                  Active: "explore" === mU.section
                }),
                onMouseDownCapture: Wj,
                onTouchEndCapture: Wj,
                children: (0, EU.jsx)(JU.e, {
                  options: TU.w.map((UU => ({
                    value: UU,
                    label: SU(NU.ab[UU])
                  }))),
                  value: mU.sort,
                  onChange: UU => {
                    Tj({
                      section: "explore",
                      sort: UU.value
                    })
                  }
                })
              }), Object.keys(hU).map((UU => (0, EU.jsx)(AU.Z, {
                active: mU.section === UU,
                onClick: () => {
                  Tj({
                    section: UU
                  })
                },
                children: SU(hU[UU])
              }, UU)))]
            }), !lj && (0, EU.jsx)("div", {
              className: "ShaderPackBrowseDivider"
            }), !lj && (0, EU.jsxs)("div", {
              className: "ShaderPackBrowseSearch",
              children: [(0, EU.jsx)("div", {
                className: "ShaderPackBrowseSearchIcon",
                children: (0, EU.jsx)(wU.c, {
                  name: "magnifying-glass"
                })
              }), (0, EU.jsx)(aU.c, {
                className: "ShaderPackBrowseSearchInput",
                placeholderText: SU("shaderPackListing:searchPlaceholder"),
                maxLength: TU.K,
                defaultValue: kU,
                domRef: bU,
                onValueChange: sU,
                onEnter: wj
              }), (0, EU.jsx)(AU.f, {
                onClick: wj,
                children: SU("general:search")
              })]
            }), !lj && (0, EU.jsxs)(AU.Z, {
              className: pU()("ShaderPackBrowseFilterToggle", {
                Open: yU
              }),
              pressed: yU,
              onClick: () => {
                iU(!yU)
              },
              children: [SU("shaderPackListing:filter"), " ", (0, EU.jsx)(wU.c, {
                name: yU ? "angle-up" : "angle-down"
              })]
            }), (0, EU.jsx)("div", {
              className: "ShaderPackBrowseSpace"
            }), RU.featureFlags.settings.canUseShaderPacks && (0, EU.jsxs)(AU.o, {
              onClick: () => {
                cU(NU._)
              },
              children: [(0, EU.jsx)(wU.c, {
                name: "upload"
              }), " ", SU("shaderPackListing:publish")]
            })]
          }), !lj && yU && (0, EU.jsxs)("div", {
            className: "ShaderPackBrowseFeatures",
            children: [NU.A.map((UU => {
              const jU = (0, NU.k)(mU, UU),
                eU = SU(NU.N[UU]);
              return (0, EU.jsx)(AU.Z, {
                className: pU()("ShaderPackBrowseFeature", {
                  Without: "without" === jU
                }),
                active: "with" === jU,
                pressed: null !== jU,
                onClick: () => {
                  gU.current = !0, Tj((0, NU.gb)(mU, UU))
                },
                children: (0, EU.jsxs)("span", {
                  className: "ShaderPackBrowseFeatureLabel",
                  children: [(0, EU.jsxs)("span", {
                    className: "ShaderPackBrowseFeatureReserve",
                    children: [(0, EU.jsx)(wU.c, {
                      name: "check"
                    }), " ", eU]
                  }), (0, EU.jsxs)("span", {
                    children: [null !== jU && (0, EU.jsx)(wU.c, {
                      name: "with" === jU ? "check" : "xmark"
                    }), " ", eU]
                  })]
                })
              }, UU)
            })), Jj && (0, EU.jsx)(AU.Z, {
              className: pU()("ShaderPackBrowseFeature", {
                Without: "without" === mU.banned
              }),
              active: "with" === mU.banned,
              pressed: null !== mU.banned,
              onClick: () => {
                const UU = "without" === mU.banned && !gU.current && (0, NU.q)(mU);
                Tj({
                  banned: (0, NU.C)(mU.banned),
                  ...UU && {
                    withFeatures: [],
                    withoutFeatures: []
                  }
                })
              },
              children: (0, EU.jsxs)("span", {
                className: "ShaderPackBrowseFeatureLabel",
                children: [(0, EU.jsxs)("span", {
                  className: "ShaderPackBrowseFeatureReserve",
                  children: [(0, EU.jsx)(wU.c, {
                    name: "check"
                  }), " BANNED"]
                }), (0, EU.jsxs)("span", {
                  children: [null !== mU.banned && (0, EU.jsx)(wU.c, {
                    name: "with" === mU.banned ? "check" : "xmark"
                  }), " BANNED"]
                })]
              })
            })]
          })]
        }), (!lj || null !== qj) && (0, EU.jsx)("div", {
          className: "ShaderPackBrowseScenes",
          children: (0, EU.jsx)(IU.d, {
            selected: YU,
            onSelect: VU,
            imageUrl: UU => null === qj ? null : (0, TU.n)(DU.clientSideServerUrls.s3Url, qj, UU, "thumb")
          })
        }), (0, EU.jsx)(rU, {
          results: xU,
          loading: PU,
          failed: Uj,
          onRetry: () => {
            nj((UU => UU + 1))
          },
          view: mU,
          previewView: YU
        }), "listing" === (null === xU || void 0 === xU ? void 0 : xU.kind) && (0, EU.jsx)(WU.b, {
          className: "ShaderPackBrowsePagination",
          page: xU.page.pageNumber,
          totalPages: xU.page.totalPages,
          onSetPage: UU => {
            CU((jU => {
              (0, uU.n)(jU, UU)
            }))
          },
          getPageHref: function(UU) {
            const jU = new URLSearchParams(QU);
            (0, uU.n)(jU, UU);
            const eU = jU.toString();
            return eU ? `${XU.pathname}?${eU}` : XU.pathname
          }
        })]
      })
    }
  },
  10343: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => KU
    });
    var nU = eU(1406),
      FU = eU.n(nU),
      OU = eU(1527),
      pU = eU(1435);

    function KU(UU) {
      let {
        item: jU,
        className: eU
      } = UU;
      const {
        t: nU
      } = (0, OU.P)();
      return null === jU.renderId || jU.previewsOutdated ? (0, pU.jsx)("div", {
        className: FU()("ShaderPackPreviewsNotice", eU),
        children: (0, pU.jsx)("span", {
          children: nU(null === jU.renderId ? "shaderPackListing:screenshotsNotGenerated" : "shaderPackListing:screenshotsNotRegenerated")
        })
      }) : null
    }
  },
  10357: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => wU
    });
    var nU = eU(1406),
      FU = eU.n(nU),
      OU = eU(8079),
      pU = eU(1527),
      KU = eU(8070),
      TU = eU(1435);

    function wU(UU) {
      let {
        selected: jU,
        onSelect: eU,
        imageUrl: nU
      } = UU;
      const {
        t: wU
      } = (0, pU.P)();
      return (0, TU.jsx)("div", {
        className: "ShaderPackViewPicker",
        children: OU.D.map((UU => {
          const OU = nU(UU);
          return (0, TU.jsxs)("button", {
            type: "button",
            "aria-pressed": UU === jU,
            className: FU()("ShaderPackViewOption", {
              Selected: UU === jU
            }),
            onClick: () => {
              eU(UU)
            },
            children: [null !== OU && (0, TU.jsx)("img", {
              src: OU,
              alt: "",
              loading: "lazy",
              draggable: !1
            }), (0, TU.jsx)("span", {
              className: "SmallTextBold",
              children: wU(KU.cb[UU])
            })]
          }, UU)
        }))
      })
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);