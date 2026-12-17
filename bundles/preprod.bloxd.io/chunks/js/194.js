export const id = 194;
export const ids = [194];
export const modules = {
  10002: (OO, DO, MO) => {
    MO.r(DO), MO.d(DO, {
      default: () => qO
    });
    var TO = MO(63),
      SO = MO(2014),
      HO = MO(1348),
      IO = MO.n(HO),
      uO = MO(383),
      kO = MO(7822),
      aO = MO(1844),
      QO = MO(2005),
      LO = MO(7012),
      gO = MO(1940),
      zO = MO(6557),
      EO = MO(5173),
      PO = MO(7018),
      xO = MO(2236),
      XO = MO(7008),
      pO = MO(1410),
      wO = MO(1357),
      CO = MO(1989),
      ZO = MO(1501),
      KO = MO(96),
      UO = MO(1489),
      sO = MO(1951),
      AO = MO(372),
      RO = MO(7815),
      jO = MO(10007),
      eO = MO(1564),
      yO = MO(1386);

    function iO(OO) {
      let {
        pack: DO,
        view: MO,
        favourite: TO,
        notice: SO
      } = OO;
      const {
        width: HO,
        height: uO
      } = kO.y.thumb, {
        live: LO
      } = DO;
      return (0, yO.jsx)("div", {
        className: "ShaderPackCard",
        children: (0, yO.jsx)(eO.b, {
          level: 3,
          size: "medium",
          interactive: !0,
          surface: "raised",
          className: "ShaderPackCardTile",
          children: (0, yO.jsxs)("div", {
            className: "ShaderPackCardClip",
            children: [(0, yO.jsxs)(QO.LinkPreserveSearch, {
              to: (0, RO.$)(DO.packId),
              className: "ShaderPackCardLink",
              children: [LO && (0, yO.jsx)("img", {
                className: "ShaderPackCardImage",
                src: (0, kO.A)(ZO.clientSideServerUrls.s3Url, LO, MO, "thumb"),
                width: HO,
                height: uO,
                loading: "lazy",
                alt: "",
                draggable: !1
              }), LO && (0, yO.jsx)(jO.d, {
                item: LO
              }), !LO && (0, yO.jsx)("div", {
                className: "ShaderPackCardImage ShaderPackCardImagePending",
                children: (0, yO.jsx)(aO.b, {
                  name: "hourglass"
                })
              }), (0, yO.jsxs)("div", {
                className: "ShaderPackCardText",
                children: [SO && (0, yO.jsx)("div", {
                  className: IO()("ShaderPackCardNotice", {
                    Warning: "warning" === SO.tone
                  }),
                  children: SO.text
                }), (0, yO.jsx)("div", {
                  className: "ShaderPackCardName SmallTextBold",
                  children: DO.name
                })]
              })]
            }), LO && (0, yO.jsxs)("div", {
              className: "ShaderPackCardStats",
              children: [(0, yO.jsxs)("div", {
                className: "ShaderPackCardUses SmallTextBold",
                children: [(0, yO.jsx)(aO.b, {
                  name: "download"
                }), (0, AO.M)(LO.downloads)]
              }), TO && (0, yO.jsx)(gO.y, {
                onClick: TO.onToggle,
                isLiked: !0 === TO.isFavourite,
                isLoading: null === TO.isFavourite
              })]
            })]
          })
        })
      })
    }
    var YO = MO(10015);

    function WO(OO) {
      let {
        results: DO,
        loading: MO,
        failed: TO,
        onRetry: SO,
        view: HO,
        previewView: uO
      } = OO;
      const {
        t: kO
      } = (0, UO.E)(), aO = (0, YO.j)(), QO = Date.now(), LO = null === DO ? 0 : "owned" === DO.kind ? DO.packs.length : DO.page.results.length;
      return (0, yO.jsxs)("div", {
        className: IO()("ShaderPackBrowseResults", {
          Loading: MO && null !== DO
        }),
        children: [MO && null === DO && (0, yO.jsx)("div", {
          className: "ShaderPackBrowseMessage",
          children: (0, yO.jsx)(sO.c, {})
        }), TO && (0, yO.jsxs)("div", {
          className: "ShaderPackBrowseMessage",
          children: [kO("shaderPackListing:loadFailed"), (0, yO.jsx)(gO.f, {
            onClick: SO,
            children: kO("general:tryAgain")
          })]
        }), "listing" === (null === DO || void 0 === DO ? void 0 : DO.kind) && LO > 0 && (0, yO.jsx)("div", {
          className: "ShaderPackBrowseGrid",
          children: DO.page.results.map((OO => (0, yO.jsx)(iO, {
            pack: {
              packId: OO.packId,
              name: OO.name,
              live: OO
            },
            view: uO,
            favourite: {
              isFavourite: aO.isFavourite(OO.packId),
              onToggle: () => {
                aO.toggle(OO.packId)
              }
            }
          }, OO.packId)))
        }), "owned" === (null === DO || void 0 === DO ? void 0 : DO.kind) && LO > 0 && (0, yO.jsx)("div", {
          className: "ShaderPackBrowseGrid",
          children: DO.packs.map((OO => {
            var DO;
            return (0, yO.jsx)(iO, {
              pack: OO,
              view: uO,
              notice: OO.owner ? (0, RO.Y)(OO.owner, !(null === (DO = OO.live) || void 0 === DO || !DO.renderId), QO, kO)[0] : void 0
            }, OO.packId)
          }))
        }), null !== DO && 0 === LO && (0, yO.jsx)("div", {
          className: "ShaderPackBrowseMessage",
          children: kO(fO(HO))
        })]
      })
    }

    function fO(OO) {
      return "mine" === OO.section ? "shaderPackListing:noOwnPacks" : (0, RO.v)(OO) ? "general:noResults" : "favourites" === OO.section ? "shaderPackListing:noFavourites" : "general:noResults"
    }
    var NO = MO(10029);
    const lO = 24,
      dO = {
        favourites: "general:favourites",
        mine: "shaderPackListing:mine"
      };

    function qO() {
      var OO, DO, MO, HO;
      const {
        t: sO
      } = (0, UO.E)(), AO = (0, QO.useNavigatePreserveSearch)(), jO = (0, SO.s)(), {
        userContext: eO,
        isUserContextUpdating: iO
      } = (0, pO.d)(), [fO, qO] = (0, YO.h)(), [hO, rO] = (0, YO.e)(), cO = (0, TO.useRef)(!1), [JO, BO] = (0, LO.j)(), mO = (0, RO.H)(JO), [FO, tO] = (0, TO.useState)(null !== (OO = mO.searchQuery) && void 0 !== OO ? OO : ""), oO = (0, TO.useRef)(null), {
        searchQuery: vO
      } = mO;
      (0, TO.useEffect)((() => {
        tO(null !== vO && void 0 !== vO ? vO : ""), oO.current && (oO.current.value = null !== vO && void 0 !== vO ? vO : "")
      }), [vO]);
      const [VO, bO] = (0, TO.useState)(null), [GO, nO] = (0, TO.useState)(!1), [OD, DD] = (0, TO.useState)(!1), [MD, TD] = (0, TO.useState)(0), SD = (0, TO.useRef)(0), HD = JSON.stringify(mO), ID = (0, RO.n)();

      function uD() {
        null !== ID ? (AO(ID), wO.i.openPage(uO.s.SETTINGS, {
          openSettingsCategory: "Xg"
        })) : AO("/")
      }

      function kD(OO) {
        BO((DO => {
          (0, RO.lb)(DO, {
            ...mO,
            pageNumber: 1,
            ...OO
          })
        }))
      }

      function aD() {
        const OO = FO.trim() || null;
        kD({
          searchQuery: OO,
          ...null !== OO && !cO.current && (0, RO.p)(mO) && {
            withFeatures: [],
            withoutFeatures: []
          }
        })
      }(0, XO.e)(uD), (0, YO.b)(), (0, TO.useEffect)((() => {
        if (iO) return;
        const OO = ++SD.current,
          DO = JSON.parse(HD);
        nO(!0), DD(!1), async function(OO) {
          if ("mine" === OO.section) return {
            kind: "owned",
            packs: await CO.d.getOwnedShaderPacks(eO)
          };
          const DO = "favourites" === OO.section,
            MO = DO && (0, RO.p)(OO),
            TO = await CO.d.getShaderPacks(eO, {
              sort: DO ? RO.h : OO.sort,
              features: MO ? [] : OO.withFeatures,
              withoutFeatures: MO ? [] : OO.withoutFeatures,
              searchQuery: OO.searchQuery,
              pageNumber: OO.pageNumber,
              pageSize: lO,
              onlyFavourites: DO,
              banned: (0, RO.t)(eO) ? (0, RO.d)(OO.banned) : void 0
            });
          return {
            kind: "listing",
            page: TO
          }
        }(DO).then((DO => {
          SD.current === OO && bO(DO)
        })).catch((DO => {
          SD.current === OO && (console.error("Failed to get shader packs", DO), bO(null), DD(!0))
        })).finally((() => {
          SD.current === OO && nO(!1)
        }))
      }), [HD, eO, iO, MD]);
      const [QD, LD] = (0, TO.useState)(null), gD = null !== (MO = null === (HO = ("listing" === (null === VO || void 0 === VO ? void 0 : VO.kind) ? VO.page.results : (null !== (DO = null === VO || void 0 === VO ? void 0 : VO.packs) && void 0 !== DO ? DO : []).flatMap((OO => OO.live ? [OO.live] : [])))[0]) || void 0 === HO ? void 0 : HO.baselineVersion) && void 0 !== MO ? MO : null;
      (0, TO.useEffect)((() => {
        null !== gD && LD(gD)
      }), [gD]);
      const zD = "mine" === mO.section,
        ED = (0, RO.t)(eO),
        PD = OO => {
          "explore" !== mO.section && (OO.stopPropagation(), OO.preventDefault(), kD({
            section: "explore"
          }))
        };
      return (0, yO.jsxs)("div", {
        className: "ShaderPackBrowse AnimFadeIn",
        children: [(0, yO.jsx)(zO.d, {
          onClick: uD,
          children: sO(null === ID ? "homePage:backToGames" : "shaderPackListing:backToSettings")
        }), (0, yO.jsxs)("div", {
          className: "ShaderPackBrowseHeader",
          children: [(0, yO.jsxs)("div", {
            className: "ShaderPackBrowseHeaderRow",
            children: [(0, yO.jsx)("h1", {
              className: "VisuallyHidden",
              children: sO("shaderPackListing:title")
            }), (0, yO.jsxs)("div", {
              className: "ShaderPackBrowseTabs",
              children: [(0, yO.jsx)("div", {
                className: IO()("ShaderPackBrowseSort", {
                  Active: "explore" === mO.section
                }),
                onMouseDownCapture: PD,
                onTouchEndCapture: PD,
                children: (0, yO.jsx)(EO.d, {
                  options: kO.B.map((OO => ({
                    value: OO,
                    label: sO(RO.db[OO])
                  }))),
                  value: mO.sort,
                  onChange: OO => {
                    kD({
                      section: "explore",
                      sort: OO.value
                    })
                  }
                })
              }), Object.keys(dO).map((OO => (0, yO.jsx)(gO.X, {
                active: mO.section === OO,
                onClick: () => {
                  kD({
                    section: OO
                  })
                },
                children: sO(dO[OO])
              }, OO)))]
            }), !zD && (0, yO.jsx)("div", {
              className: "ShaderPackBrowseDivider"
            }), !zD && (0, yO.jsxs)("div", {
              className: "ShaderPackBrowseSearch",
              children: [(0, yO.jsx)("div", {
                className: "ShaderPackBrowseSearchIcon",
                children: (0, yO.jsx)(aO.b, {
                  name: "magnifying-glass"
                })
              }), (0, yO.jsx)(xO.b, {
                className: "ShaderPackBrowseSearchInput",
                placeholderText: sO("shaderPackListing:searchPlaceholder"),
                maxLength: kO.L,
                defaultValue: FO,
                domRef: oO,
                onValueChange: tO,
                onEnter: aD
              }), (0, yO.jsx)(gO.f, {
                onClick: aD,
                children: sO("general:search")
              })]
            }), !zD && (0, yO.jsxs)(gO.X, {
              className: IO()("ShaderPackBrowseFilterToggle", {
                Open: hO
              }),
              pressed: hO,
              onClick: () => {
                rO(!hO)
              },
              children: [sO("shaderPackListing:filter"), " ", (0, yO.jsx)(aO.b, {
                name: hO ? "angle-up" : "angle-down"
              })]
            }), (0, yO.jsx)("div", {
              className: "ShaderPackBrowseSpace"
            }), KO.featureFlags.settings.canUseShaderPacks && (0, yO.jsxs)(gO.m, {
              onClick: () => {
                AO(RO.ab)
              },
              children: [(0, yO.jsx)(aO.b, {
                name: "upload"
              }), " ", sO("shaderPackListing:publish")]
            })]
          }), !zD && hO && (0, yO.jsxs)("div", {
            className: "ShaderPackBrowseFeatures",
            children: [RO.C.map((OO => {
              const DO = (0, RO.l)(mO, OO),
                MO = sO(RO.P[OO]);
              return (0, yO.jsx)(gO.X, {
                className: IO()("ShaderPackBrowseFeature", {
                  Without: "without" === DO
                }),
                active: "with" === DO,
                pressed: null !== DO,
                onClick: () => {
                  cO.current = !0, kD((0, RO.kb)(mO, OO))
                },
                children: (0, yO.jsxs)("span", {
                  className: "ShaderPackBrowseFeatureLabel",
                  children: [(0, yO.jsxs)("span", {
                    className: "ShaderPackBrowseFeatureReserve",
                    children: [(0, yO.jsx)(aO.b, {
                      name: "check"
                    }), " ", MO]
                  }), (0, yO.jsxs)("span", {
                    children: [null !== DO && (0, yO.jsx)(aO.b, {
                      name: "with" === DO ? "check" : "xmark"
                    }), " ", MO]
                  })]
                })
              }, OO)
            })), ED && (0, yO.jsx)(gO.X, {
              className: IO()("ShaderPackBrowseFeature", {
                Without: "without" === mO.banned
              }),
              active: "with" === mO.banned,
              pressed: null !== mO.banned,
              onClick: () => {
                const OO = "without" === mO.banned && !cO.current && (0, RO.p)(mO);
                kD({
                  banned: (0, RO.G)(mO.banned),
                  ...OO && {
                    withFeatures: [],
                    withoutFeatures: []
                  }
                })
              },
              children: (0, yO.jsxs)("span", {
                className: "ShaderPackBrowseFeatureLabel",
                children: [(0, yO.jsxs)("span", {
                  className: "ShaderPackBrowseFeatureReserve",
                  children: [(0, yO.jsx)(aO.b, {
                    name: "check"
                  }), " BANNED"]
                }), (0, yO.jsxs)("span", {
                  children: [null !== mO.banned && (0, yO.jsx)(aO.b, {
                    name: "with" === mO.banned ? "check" : "xmark"
                  }), " BANNED"]
                })]
              })
            })]
          })]
        }), (!zD || null !== QD) && (0, yO.jsx)("div", {
          className: "ShaderPackBrowseScenes",
          children: (0, yO.jsx)(NO.c, {
            selected: fO,
            onSelect: qO,
            imageUrl: OO => null === QD ? null : (0, kO.s)(ZO.clientSideServerUrls.s3Url, QD, OO, "thumb")
          })
        }), (0, yO.jsx)(WO, {
          results: VO,
          loading: GO,
          failed: OD,
          onRetry: () => {
            TD((OO => OO + 1))
          },
          view: mO,
          previewView: fO
        }), "listing" === (null === VO || void 0 === VO ? void 0 : VO.kind) && (0, yO.jsx)(PO.b, {
          className: "ShaderPackBrowsePagination",
          page: VO.page.pageNumber,
          totalPages: VO.page.totalPages,
          onSetPage: OO => {
            BO((DO => {
              (0, LO.i)(DO, OO)
            }))
          },
          getPageHref: function(OO) {
            const DO = new URLSearchParams(JO);
            (0, LO.i)(DO, OO);
            const MO = DO.toString();
            return MO ? `${jO.pathname}?${MO}` : jO.pathname
          }
        })]
      })
    }
  },
  10007: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => uO
    });
    var TO = MO(1348),
      SO = MO.n(TO),
      HO = MO(1489),
      IO = MO(1386);

    function uO(OO) {
      let {
        item: DO,
        className: MO
      } = OO;
      const {
        t: TO
      } = (0, HO.E)();
      return null === DO.renderId || DO.previewsOutdated ? (0, IO.jsx)("div", {
        className: SO()("ShaderPackPreviewsNotice", MO),
        children: (0, IO.jsx)("span", {
          children: TO(null === DO.renderId ? "shaderPackListing:screenshotsNotGenerated" : "shaderPackListing:screenshotsNotRegenerated")
        })
      }) : null
    }
  },
  10029: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => aO
    });
    var TO = MO(1348),
      SO = MO.n(TO),
      HO = MO(7822),
      IO = MO(1489),
      uO = MO(7815),
      kO = MO(1386);

    function aO(OO) {
      let {
        selected: DO,
        onSelect: MO,
        imageUrl: TO
      } = OO;
      const {
        t: aO
      } = (0, IO.E)();
      return (0, kO.jsx)("div", {
        className: "ShaderPackViewPicker",
        children: HO.G.map((OO => {
          const HO = TO(OO);
          return (0, kO.jsxs)("button", {
            type: "button",
            "aria-pressed": OO === DO,
            className: SO()("ShaderPackViewOption", {
              Selected: OO === DO
            }),
            onClick: () => {
              MO(OO)
            },
            children: [null !== HO && (0, kO.jsx)("img", {
              src: HO,
              alt: "",
              loading: "lazy",
              draggable: !1
            }), (0, kO.jsx)("span", {
              className: "SmallTextBold",
              children: aO(uO.gb[OO])
            })]
          }, OO)
        }))
      })
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);