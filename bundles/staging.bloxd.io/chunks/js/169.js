export const id = 169;
export const ids = [169];
export const modules = {
  9096: (OO, yO, EO) => {
    EO.r(yO), EO.d(yO, {
      default: () => uO
    });
    var kO = EO(58),
      LO = EO(1836),
      zO = EO(1230),
      nO = EO.n(zO),
      dO = EO(399),
      BO = EO(9106),
      HO = EO(1674),
      QO = EO(1829),
      hO = EO(6539),
      VO = EO(1768),
      tO = EO(5107),
      gO = EO(6544),
      wO = EO(2086),
      bO = EO(6534),
      DO = EO(1284),
      UO = EO(1235),
      RO = EO(1812),
      KO = EO(1363),
      cO = EO(92),
      FO = EO(1358),
      fO = EO(1772),
      GO = EO(393),
      ZO = EO(9098),
      vO = EO(9115),
      JO = EO(1431),
      pO = EO(1265);

    function mO(OO) {
      let {
        pack: yO,
        view: EO,
        favourite: kO,
        notice: LO
      } = OO;
      const {
        width: zO,
        height: dO
      } = BO.z.thumb, {
        live: hO
      } = yO;
      return (0, pO.jsx)("div", {
        className: "ShaderPackCard",
        children: (0, pO.jsxs)(JO.b, {
          level: 3,
          size: "medium",
          interactive: !0,
          surface: "raised",
          className: "ShaderPackCardTile",
          children: [(0, pO.jsxs)(QO.LinkPreserveSearch, {
            to: (0, ZO._)(yO.packId),
            className: "ShaderPackCardLink",
            children: [hO && (0, pO.jsx)("img", {
              className: "ShaderPackCardImage",
              src: (0, BO.D)(KO.clientSideServerUrls.s3Url, hO, EO, "thumb"),
              width: zO,
              height: dO,
              loading: "lazy",
              alt: "",
              draggable: !1
            }), hO && (0, pO.jsx)(vO.b, {
              item: hO
            }), !hO && (0, pO.jsx)("div", {
              className: "ShaderPackCardImage ShaderPackCardImagePending",
              children: (0, pO.jsx)(HO.c, {
                name: "hourglass"
              })
            }), (0, pO.jsxs)("div", {
              className: "ShaderPackCardText",
              children: [LO && (0, pO.jsx)("div", {
                className: nO()("ShaderPackCardNotice", {
                  Warning: "warning" === LO.tone
                }),
                children: LO.text
              }), (0, pO.jsx)("div", {
                className: "ShaderPackCardName SmallTextBold",
                children: yO.name
              })]
            })]
          }), hO && (0, pO.jsxs)("div", {
            className: "ShaderPackCardStats",
            children: [(0, pO.jsxs)("div", {
              className: "ShaderPackCardUses SmallTextBold",
              children: [(0, pO.jsx)(HO.c, {
                name: "download"
              }), (0, GO.K)(hO.downloads)]
            }), kO && (0, pO.jsx)(VO.u, {
              onClick: kO.onToggle,
              isLiked: !0 === kO.isFavourite,
              isLoading: null === kO.isFavourite
            })]
          })]
        })
      })
    }
    var jO = EO(9123);

    function sO(OO) {
      let {
        results: yO,
        loading: EO,
        failed: kO,
        onRetry: LO,
        view: zO,
        previewView: dO
      } = OO;
      const {
        t: BO
      } = (0, FO.B)(), HO = (0, jO.k)(), QO = Date.now(), hO = null === yO ? 0 : "owned" === yO.kind ? yO.packs.length : yO.page.results.length;
      return (0, pO.jsxs)("div", {
        className: nO()("ShaderPackBrowseResults", {
          Loading: EO && null !== yO
        }),
        children: [EO && null === yO && (0, pO.jsx)("div", {
          className: "ShaderPackBrowseMessage",
          children: (0, pO.jsx)(fO.d, {})
        }), kO && (0, pO.jsxs)("div", {
          className: "ShaderPackBrowseMessage",
          children: [BO("shaderPackListing:loadFailed"), (0, pO.jsx)(VO.d, {
            onClick: LO,
            children: BO("general:tryAgain")
          })]
        }), "listing" === (null === yO || void 0 === yO ? void 0 : yO.kind) && hO > 0 && (0, pO.jsx)("div", {
          className: "ShaderPackBrowseGrid",
          children: yO.page.results.map((OO => (0, pO.jsx)(mO, {
            pack: {
              packId: OO.packId,
              name: OO.name,
              live: OO
            },
            view: dO,
            favourite: {
              isFavourite: HO.isFavourite(OO.packId),
              onToggle: () => {
                HO.toggle(OO.packId)
              }
            }
          }, OO.packId)))
        }), "owned" === (null === yO || void 0 === yO ? void 0 : yO.kind) && hO > 0 && (0, pO.jsx)("div", {
          className: "ShaderPackBrowseGrid",
          children: yO.packs.map((OO => {
            var yO;
            return (0, pO.jsx)(mO, {
              pack: OO,
              view: dO,
              notice: OO.owner ? (0, ZO.Y)(OO.owner, !(null === (yO = OO.live) || void 0 === yO || !yO.renderId), QO, BO)[0] : void 0
            }, OO.packId)
          }))
        }), null !== yO && 0 === hO && (0, pO.jsx)("div", {
          className: "ShaderPackBrowseMessage",
          children: BO(oO(zO))
        })]
      })
    }

    function oO(OO) {
      return "mine" === OO.section ? "shaderPackListing:noOwnPacks" : (0, ZO.v)(OO) ? "general:noResults" : "favourites" === OO.section ? "shaderPackListing:noFavourites" : "general:noResults"
    }
    var iO = EO(9131);
    const lO = 24,
      TO = {
        favourites: "general:favourites",
        mine: "shaderPackListing:mine"
      };

    function uO() {
      var OO, yO, EO, zO;
      const {
        t: fO
      } = (0, FO.B)(), GO = (0, QO.useNavigatePreserveSearch)(), vO = (0, LO.s)(), {
        userContext: JO,
        isUserContextUpdating: mO
      } = (0, DO.d)(), [oO, uO] = (0, jO.j)(), [qO, xO] = (0, jO.h)(), NO = (0, kO.useRef)(!1), [IO, YO] = (0, hO.n)(), XO = (0, ZO.G)(IO), [aO, CO] = (0, kO.useState)(null !== (OO = XO.searchQuery) && void 0 !== OO ? OO : ""), PO = (0, kO.useRef)(null), {
        searchQuery: rO
      } = XO;
      (0, kO.useEffect)((() => {
        CO(null !== rO && void 0 !== rO ? rO : ""), PO.current && (PO.current.value = null !== rO && void 0 !== rO ? rO : "")
      }), [rO]);
      const [WO, AO] = (0, kO.useState)(null), [eO, SO] = (0, kO.useState)(!1), [MO, Oy] = (0, kO.useState)(!1), [yy, Ey] = (0, kO.useState)(0), ky = (0, kO.useRef)(0), Ly = JSON.stringify(XO), zy = (0, ZO.n)();

      function ny() {
        null !== zy ? (GO(zy), UO.c.openPage(dO.m.SETTINGS, {
          openSettingsCategory: "fV"
        })) : GO("/")
      }

      function dy(OO) {
        YO((yO => {
          (0, ZO.nb)(yO, {
            ...XO,
            pageNumber: 1,
            ...OO
          })
        }))
      }

      function By() {
        const OO = aO.trim() || null;
        dy({
          searchQuery: OO,
          ...null !== OO && !NO.current && (0, ZO.r)(XO) && {
            withFeatures: [],
            withoutFeatures: []
          }
        })
      }(0, bO.b)(ny), (0, jO.d)(), (0, kO.useEffect)((() => {
        if (mO) return;
        const OO = ++ky.current,
          yO = JSON.parse(Ly);
        SO(!0), Oy(!1), async function(OO) {
          if ("mine" === OO.section) return {
            kind: "owned",
            packs: await RO.d.getOwnedShaderPacks(JO)
          };
          const yO = "favourites" === OO.section,
            EO = yO && (0, ZO.r)(OO),
            kO = await RO.d.getShaderPacks(JO, {
              sort: yO ? ZO.g : OO.sort,
              features: EO ? [] : OO.withFeatures,
              withoutFeatures: EO ? [] : OO.withoutFeatures,
              searchQuery: OO.searchQuery,
              pageNumber: OO.pageNumber,
              pageSize: lO,
              onlyFavourites: yO,
              banned: (0, ZO.s)(JO) ? (0, ZO.d)(OO.banned) : void 0
            });
          return {
            kind: "listing",
            page: kO
          }
        }(yO).then((yO => {
          ky.current === OO && AO(yO)
        })).catch((yO => {
          ky.current === OO && (console.error("Failed to get shader packs", yO), AO(null), Oy(!0))
        })).finally((() => {
          ky.current === OO && SO(!1)
        }))
      }), [Ly, JO, mO, yy]);
      const [Hy, Qy] = (0, kO.useState)(null), hy = null !== (EO = null === (zO = ("listing" === (null === WO || void 0 === WO ? void 0 : WO.kind) ? WO.page.results : (null !== (yO = null === WO || void 0 === WO ? void 0 : WO.packs) && void 0 !== yO ? yO : []).flatMap((OO => OO.live ? [OO.live] : [])))[0]) || void 0 === zO ? void 0 : zO.baselineVersion) && void 0 !== EO ? EO : null;
      (0, kO.useEffect)((() => {
        null !== hy && Qy(hy)
      }), [hy]);
      const Vy = "mine" === XO.section,
        ty = (0, ZO.s)(JO),
        gy = OO => {
          "explore" !== XO.section && (OO.stopPropagation(), OO.preventDefault(), dy({
            section: "explore"
          }))
        };
      return (0, pO.jsxs)("div", {
        className: "ShaderPackBrowse AnimFadeIn",
        children: [(0, pO.jsx)(VO.c, {
          onClick: ny,
          children: fO(null === zy ? "homePage:backToGames" : "shaderPackListing:backToSettings")
        }), (0, pO.jsxs)("div", {
          className: "ShaderPackBrowseHeader",
          children: [(0, pO.jsxs)("div", {
            className: "ShaderPackBrowseHeaderRow",
            children: [(0, pO.jsx)("h1", {
              className: "VisuallyHidden",
              children: fO("shaderPackListing:title")
            }), (0, pO.jsxs)("div", {
              className: "ShaderPackBrowseTabs",
              children: [(0, pO.jsx)("div", {
                className: nO()("ShaderPackBrowseSort", {
                  Active: "explore" === XO.section
                }),
                onMouseDownCapture: gy,
                onTouchEndCapture: gy,
                children: (0, pO.jsx)(tO.c, {
                  options: BO.E.map((OO => ({
                    value: OO,
                    label: fO(ZO.db[OO])
                  }))),
                  value: XO.sort,
                  onChange: OO => {
                    dy({
                      section: "explore",
                      sort: OO.value
                    })
                  }
                })
              }), Object.keys(TO).map((OO => (0, pO.jsx)(VO.X, {
                active: XO.section === OO,
                onClick: () => {
                  dy({
                    section: OO
                  })
                },
                children: fO(TO[OO])
              }, OO)))]
            }), !Vy && (0, pO.jsx)("div", {
              className: "ShaderPackBrowseDivider"
            }), !Vy && (0, pO.jsxs)("div", {
              className: "ShaderPackBrowseSearch",
              children: [(0, pO.jsx)("div", {
                className: "ShaderPackBrowseSearchIcon",
                children: (0, pO.jsx)(HO.c, {
                  name: "magnifying-glass"
                })
              }), (0, pO.jsx)(wO.d, {
                className: "ShaderPackBrowseSearchInput",
                placeholderText: fO("shaderPackListing:searchPlaceholder"),
                maxLength: BO.O,
                defaultValue: aO,
                domRef: PO,
                onValueChange: CO,
                onEnter: By
              }), (0, pO.jsx)(VO.d, {
                onClick: By,
                children: fO("general:search")
              })]
            }), !Vy && (0, pO.jsxs)(VO.X, {
              className: nO()("ShaderPackBrowseFilterToggle", {
                Open: qO
              }),
              pressed: qO,
              onClick: () => {
                xO(!qO)
              },
              children: [fO("shaderPackListing:filter"), " ", (0, pO.jsx)(HO.c, {
                name: qO ? "angle-up" : "angle-down"
              })]
            }), (0, pO.jsx)("div", {
              className: "ShaderPackBrowseSpace"
            }), cO.featureFlags.settings.canUseShaderPacks && (0, pO.jsxs)(VO.j, {
              onClick: () => {
                GO(ZO.$)
              },
              children: [(0, pO.jsx)(HO.c, {
                name: "upload"
              }), " ", fO("shaderPackListing:publish")]
            })]
          }), !Vy && qO && (0, pO.jsxs)("div", {
            className: "ShaderPackBrowseFeatures",
            children: [ZO.D.map((OO => {
              const yO = (0, ZO.i)(XO, OO),
                EO = fO(ZO.K[OO]);
              return (0, pO.jsx)(VO.X, {
                className: nO()("ShaderPackBrowseFeature", {
                  Without: "without" === yO
                }),
                active: "with" === yO,
                pressed: null !== yO,
                onClick: () => {
                  NO.current = !0, dy((0, ZO.jb)(XO, OO))
                },
                children: (0, pO.jsxs)("span", {
                  className: "ShaderPackBrowseFeatureLabel",
                  children: [(0, pO.jsxs)("span", {
                    className: "ShaderPackBrowseFeatureReserve",
                    children: [(0, pO.jsx)(HO.c, {
                      name: "check"
                    }), " ", EO]
                  }), (0, pO.jsxs)("span", {
                    children: [null !== yO && (0, pO.jsx)(HO.c, {
                      name: "with" === yO ? "check" : "xmark"
                    }), " ", EO]
                  })]
                })
              }, OO)
            })), ty && (0, pO.jsx)(VO.X, {
              className: nO()("ShaderPackBrowseFeature", {
                Without: "without" === XO.banned
              }),
              active: "with" === XO.banned,
              pressed: null !== XO.banned,
              onClick: () => {
                const OO = "without" === XO.banned && !NO.current && (0, ZO.r)(XO);
                dy({
                  banned: (0, ZO.F)(XO.banned),
                  ...OO && {
                    withFeatures: [],
                    withoutFeatures: []
                  }
                })
              },
              children: (0, pO.jsxs)("span", {
                className: "ShaderPackBrowseFeatureLabel",
                children: [(0, pO.jsxs)("span", {
                  className: "ShaderPackBrowseFeatureReserve",
                  children: [(0, pO.jsx)(HO.c, {
                    name: "check"
                  }), " BANNED"]
                }), (0, pO.jsxs)("span", {
                  children: [null !== XO.banned && (0, pO.jsx)(HO.c, {
                    name: "with" === XO.banned ? "check" : "xmark"
                  }), " BANNED"]
                })]
              })
            })]
          })]
        }), (!Vy || null !== Hy) && (0, pO.jsx)("div", {
          className: "ShaderPackBrowseScenes",
          children: (0, pO.jsx)(iO.d, {
            selected: oO,
            onSelect: uO,
            imageUrl: OO => null === Hy ? null : (0, BO.v)(KO.clientSideServerUrls.s3Url, Hy, OO, "thumb")
          })
        }), (0, pO.jsx)(sO, {
          results: WO,
          loading: eO,
          failed: MO,
          onRetry: () => {
            Ey((OO => OO + 1))
          },
          view: XO,
          previewView: oO
        }), "listing" === (null === WO || void 0 === WO ? void 0 : WO.kind) && (0, pO.jsx)(gO.e, {
          className: "ShaderPackBrowsePagination",
          page: WO.page.pageNumber,
          totalPages: WO.page.totalPages,
          onSetPage: OO => {
            YO((yO => {
              (0, hO.k)(yO, OO)
            }))
          },
          getPageHref: function(OO) {
            const yO = new URLSearchParams(IO);
            (0, hO.k)(yO, OO);
            const EO = yO.toString();
            return EO ? `${vO.pathname}?${EO}` : vO.pathname
          }
        })]
      })
    }
  },
  9115: (OO, yO, EO) => {
    EO.d(yO, {
      b: () => dO
    });
    var kO = EO(1230),
      LO = EO.n(kO),
      zO = EO(1358),
      nO = EO(1265);

    function dO(OO) {
      let {
        item: yO,
        className: EO
      } = OO;
      const {
        t: kO
      } = (0, zO.B)();
      return null === yO.renderId || yO.previewsOutdated ? (0, nO.jsx)("div", {
        className: LO()("ShaderPackPreviewsNotice", EO),
        children: (0, nO.jsx)("span", {
          children: kO(null === yO.renderId ? "shaderPackListing:screenshotsNotGenerated" : "shaderPackListing:screenshotsNotRegenerated")
        })
      }) : null
    }
  },
  9131: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => HO
    });
    var kO = EO(1230),
      LO = EO.n(kO),
      zO = EO(9106),
      nO = EO(1358),
      dO = EO(9098),
      BO = EO(1265);

    function HO(OO) {
      let {
        selected: yO,
        onSelect: EO,
        imageUrl: kO
      } = OO;
      const {
        t: HO
      } = (0, nO.B)();
      return (0, BO.jsx)("div", {
        className: "ShaderPackViewPicker",
        children: zO.L.map((OO => {
          const zO = kO(OO);
          return (0, BO.jsxs)("button", {
            type: "button",
            "aria-pressed": OO === yO,
            className: LO()("ShaderPackViewOption", {
              Selected: OO === yO
            }),
            onClick: () => {
              EO(OO)
            },
            children: [null !== zO && (0, BO.jsx)("img", {
              src: zO,
              alt: "",
              loading: "lazy",
              draggable: !1
            }), (0, BO.jsx)("span", {
              className: "SmallTextBold",
              children: HO(dO.fb[OO])
            })]
          }, OO)
        }))
      })
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);