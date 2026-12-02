export const id = 146;
export const ids = [146];
export const modules = {
  8040: (VV, XV, PV) => {
    PV.r(XV), PV.d(XV, {
      default: () => vV
    });
    var tV = PV(70),
      pV = PV(1807),
      fV = PV(1250),
      IV = PV.n(fV),
      SV = PV(396),
      gV = PV(8046),
      jV = PV(1596),
      ZV = PV(1799),
      cV = PV(5878),
      bV = PV(1736),
      kV = PV(4935),
      LV = PV(5886),
      TV = PV(1982),
      wV = PV(5874),
      nV = PV(1270),
      eV = PV(24),
      sV = PV(1786),
      YV = PV(1351),
      UV = PV(112),
      CV = PV(1338),
      lV = PV(1593),
      EV = PV(1379),
      OV = PV(8043),
      FV = PV(8055),
      KV = PV(1452);

    function rV(VV) {
      let {
        pack: XV,
        view: PV,
        favourite: tV,
        notice: pV
      } = VV;
      const {
        width: fV,
        height: SV
      } = gV.u.thumb, {
        live: cV
      } = XV;
      return (0, KV.jsx)("div", {
        className: "ShaderPackCard",
        children: (0, KV.jsxs)("div", {
          className: "ShaderPackCardTile",
          children: [(0, KV.jsxs)(ZV.LinkPreserveSearch, {
            to: (0, OV.W)(XV.packId),
            className: "ShaderPackCardLink",
            children: [cV && (0, KV.jsx)("img", {
              className: "ShaderPackCardImage",
              src: (0, gV.x)(YV.clientSideServerUrls.s3Url, cV, PV, "thumb"),
              width: fV,
              height: SV,
              loading: "lazy",
              alt: "",
              draggable: !1
            }), cV && (0, KV.jsx)(FV.c, {
              item: cV
            }), !cV && (0, KV.jsx)("div", {
              className: "ShaderPackCardImage ShaderPackCardImagePending",
              children: (0, KV.jsx)(jV.e, {
                name: "hourglass"
              })
            }), (0, KV.jsxs)("div", {
              className: "ShaderPackCardText",
              children: [pV && (0, KV.jsx)("div", {
                className: IV()("ShaderPackCardNotice", {
                  Warning: "warning" === pV.tone
                }),
                children: pV.text
              }), (0, KV.jsx)("div", {
                className: "ShaderPackCardName SmallTextBold",
                children: XV.name
              })]
            })]
          }), cV && (0, KV.jsxs)("div", {
            className: "ShaderPackCardStats",
            children: [(0, KV.jsxs)("div", {
              className: "ShaderPackCardUses SmallTextBold",
              children: [(0, KV.jsx)(jV.e, {
                name: "download"
              }), (0, EV.N)(cV.downloads)]
            }), tV && (0, KV.jsx)(bV.v, {
              onClick: tV.onToggle,
              isLiked: !0 === tV.isFavourite,
              isLoading: null === tV.isFavourite
            })]
          })]
        })
      })
    }
    var WV = PV(8060);

    function dV(VV) {
      let {
        results: XV,
        loading: PV,
        failed: tV,
        onRetry: pV,
        view: fV,
        previewView: SV
      } = VV;
      const {
        t: gV
      } = (0, CV.F)(), jV = (0, WV.m)(), ZV = Date.now(), cV = null === XV ? 0 : "owned" === XV.kind ? XV.packs.length : XV.page.results.length;
      return (0, KV.jsxs)("div", {
        className: IV()("ShaderPackBrowseResults", {
          Loading: PV && null !== XV
        }),
        children: [PV && null === XV && (0, KV.jsx)("div", {
          className: "ShaderPackBrowseMessage",
          children: (0, KV.jsx)(lV.d, {})
        }), tV && (0, KV.jsxs)("div", {
          className: "ShaderPackBrowseMessage",
          children: [gV("shaderPackListing:loadFailed"), (0, KV.jsx)(bV.d, {
            onClick: pV,
            children: gV("general:tryAgain")
          })]
        }), "listing" === (null === XV || void 0 === XV ? void 0 : XV.kind) && cV > 0 && (0, KV.jsx)("div", {
          className: "ShaderPackBrowseGrid",
          children: XV.page.results.map((VV => (0, KV.jsx)(rV, {
            pack: {
              packId: VV.packId,
              name: VV.name,
              live: VV
            },
            view: SV,
            favourite: {
              isFavourite: jV.isFavourite(VV.packId),
              onToggle: () => {
                jV.toggle(VV.packId)
              }
            }
          }, VV.packId)))
        }), "owned" === (null === XV || void 0 === XV ? void 0 : XV.kind) && cV > 0 && (0, KV.jsx)("div", {
          className: "ShaderPackBrowseGrid",
          children: XV.packs.map((VV => {
            var XV;
            return (0, KV.jsx)(rV, {
              pack: VV,
              view: SV,
              notice: VV.owner ? (0, OV.S)(VV.owner, !(null === (XV = VV.live) || void 0 === XV || !XV.renderId), ZV, gV)[0] : void 0
            }, VV.packId)
          }))
        }), null !== XV && 0 === cV && (0, KV.jsx)("div", {
          className: "ShaderPackBrowseMessage",
          children: gV(aV(fV))
        })]
      })
    }

    function aV(VV) {
      return "mine" === VV.section ? "shaderPackListing:noOwnPacks" : (0, OV.t)(VV) ? "general:noResults" : "favourites" === VV.section ? "shaderPackListing:noFavourites" : "general:noResults"
    }
    var iV = PV(8064);
    const zV = 24,
      uV = {
        favourites: "general:favourites",
        mine: "shaderPackListing:mine"
      };

    function vV() {
      var VV, XV, PV, fV;
      const {
        t: lV
      } = (0, CV.F)(), EV = (0, ZV.useNavigatePreserveSearch)(), FV = (0, pV.s)(), {
        userContext: rV,
        isUserContextUpdating: aV
      } = (0, nV.d)(), [vV, DV] = (0, WV.j)(), [BV, QV] = (0, WV.g)(), oV = (0, tV.useRef)(!1), [hV, qV] = (0, cV.j)(), GV = (0, OV.D)(hV), [JV, NV] = (0, tV.useState)(null !== (VV = GV.searchQuery) && void 0 !== VV ? VV : ""), RV = (0, tV.useRef)(null), {
        searchQuery: MV
      } = GV;
      (0, tV.useEffect)((() => {
        NV(null !== MV && void 0 !== MV ? MV : ""), RV.current && (RV.current.value = null !== MV && void 0 !== MV ? MV : "")
      }), [MV]);
      const [AV, yV] = (0, tV.useState)(null), [xV, HV] = (0, tV.useState)(!1), [mV, VX] = (0, tV.useState)(!1), [XX, PX] = (0, tV.useState)(0), tX = (0, tV.useRef)(0), pX = JSON.stringify(GV), fX = (0, OV.l)();

      function IX() {
        null !== fX ? (EV(fX), eV.b.set({
          openEverythingMenuName: SV.m.SETTINGS,
          openSettingsCategory: "sL"
        })) : EV("/")
      }

      function SX(VV) {
        qV((XV => {
          (0, OV.jb)(XV, {
            ...GV,
            pageNumber: 1,
            ...VV
          })
        }))
      }

      function gX() {
        const VV = JV.trim() || null;
        SX({
          searchQuery: VV,
          ...null !== VV && !oV.current && (0, OV.n)(GV) && {
            withFeatures: [],
            withoutFeatures: []
          }
        })
      }(0, wV.b)(IX), (0, WV.d)(), (0, tV.useEffect)((() => {
        if (aV) return;
        const VV = ++tX.current,
          XV = JSON.parse(pX);
        HV(!0), VX(!1), async function(VV) {
          if ("mine" === VV.section) return {
            kind: "owned",
            packs: await sV.e.getOwnedShaderPacks(rV)
          };
          const XV = "favourites" === VV.section,
            PV = XV && (0, OV.n)(VV),
            tV = await sV.e.getShaderPacks(rV, {
              sort: XV ? OV.f : VV.sort,
              features: PV ? [] : VV.withFeatures,
              withoutFeatures: PV ? [] : VV.withoutFeatures,
              searchQuery: VV.searchQuery,
              pageNumber: VV.pageNumber,
              pageSize: zV,
              onlyFavourites: XV,
              banned: (0, OV.q)(rV) ? (0, OV.e)(VV.banned) : void 0
            });
          return {
            kind: "listing",
            page: tV
          }
        }(XV).then((XV => {
          tX.current === VV && yV(XV)
        })).catch((XV => {
          tX.current === VV && (console.error("Failed to get shader packs", XV), yV(null), VX(!0))
        })).finally((() => {
          tX.current === VV && HV(!1)
        }))
      }), [pX, rV, aV, XX]);
      const [jX, ZX] = (0, tV.useState)(null), cX = null !== (PV = null === (fV = ("listing" === (null === AV || void 0 === AV ? void 0 : AV.kind) ? AV.page.results : (null !== (XV = null === AV || void 0 === AV ? void 0 : AV.packs) && void 0 !== XV ? XV : []).flatMap((VV => VV.live ? [VV.live] : [])))[0]) || void 0 === fV ? void 0 : fV.baselineVersion) && void 0 !== PV ? PV : null;
      (0, tV.useEffect)((() => {
        null !== cX && ZX(cX)
      }), [cX]);
      const bX = "mine" === GV.section,
        kX = (0, OV.q)(rV),
        LX = VV => {
          "explore" !== GV.section && (VV.stopPropagation(), VV.preventDefault(), SX({
            section: "explore"
          }))
        };
      return (0, KV.jsxs)("div", {
        className: "ShaderPackBrowse AnimFadeIn",
        children: [(0, KV.jsx)(bV.c, {
          onClick: IX,
          children: lV(null === fX ? "homePage:backToGames" : "shaderPackListing:backToSettings")
        }), (0, KV.jsxs)("div", {
          className: "ShaderPackBrowseHeader",
          children: [(0, KV.jsxs)("div", {
            className: "ShaderPackBrowseHeaderRow",
            children: [(0, KV.jsx)("h1", {
              className: "VisuallyHidden",
              children: lV("shaderPackListing:title")
            }), (0, KV.jsxs)("div", {
              className: "ShaderPackBrowseTabs",
              children: [(0, KV.jsx)("div", {
                className: IV()("ShaderPackBrowseSort", {
                  Active: "explore" === GV.section
                }),
                onMouseDownCapture: LX,
                onTouchEndCapture: LX,
                children: (0, KV.jsx)(kV.c, {
                  options: gV.B.map((VV => ({
                    value: VV,
                    label: lV(OV.ab[VV])
                  }))),
                  value: GV.sort,
                  onChange: VV => {
                    SX({
                      section: "explore",
                      sort: VV.value
                    })
                  }
                })
              }), Object.keys(uV).map((VV => (0, KV.jsx)(bV.N, {
                active: GV.section === VV,
                onClick: () => {
                  SX({
                    section: VV
                  })
                },
                children: lV(uV[VV])
              }, VV)))]
            }), !bX && (0, KV.jsx)("div", {
              className: "ShaderPackBrowseDivider"
            }), !bX && (0, KV.jsxs)("div", {
              className: "ShaderPackBrowseSearch",
              children: [(0, KV.jsx)("div", {
                className: "ShaderPackBrowseSearchIcon",
                children: (0, KV.jsx)(jV.e, {
                  name: "magnifying-glass"
                })
              }), (0, KV.jsx)(TV.c, {
                className: "ShaderPackBrowseSearchInput",
                placeholderText: lV("shaderPackListing:searchPlaceholder"),
                maxLength: gV.N,
                defaultValue: JV,
                domRef: RV,
                onValueChange: NV,
                onEnter: gX
              }), (0, KV.jsx)(bV.d, {
                onClick: gX,
                children: lV("general:search")
              })]
            }), !bX && (0, KV.jsxs)(bV.N, {
              className: IV()("ShaderPackBrowseFilterToggle", {
                Open: BV
              }),
              pressed: BV,
              onClick: () => {
                QV(!BV)
              },
              children: [lV("shaderPackListing:filter"), " ", (0, KV.jsx)(jV.e, {
                name: BV ? "angle-up" : "angle-down"
              })]
            }), (0, KV.jsx)("div", {
              className: "ShaderPackBrowseSpace"
            }), UV.featureFlags.settings.canUseShaderPacks && (0, KV.jsxs)(bV.k, {
              onClick: () => {
                EV(OV.Y)
              },
              children: [(0, KV.jsx)(jV.e, {
                name: "upload"
              }), " ", lV("shaderPackListing:publish")]
            })]
          }), !bX && BV && (0, KV.jsxs)("div", {
            className: "ShaderPackBrowseFeatures",
            children: [OV.y.map((VV => {
              const XV = (0, OV.g)(GV, VV),
                PV = lV(OV.I[VV]);
              return (0, KV.jsx)(bV.N, {
                className: IV()("ShaderPackBrowseFeature", {
                  Without: "without" === XV
                }),
                active: "with" === XV,
                pressed: null !== XV,
                onClick: () => {
                  oV.current = !0, SX((0, OV.fb)(GV, VV))
                },
                children: (0, KV.jsxs)("span", {
                  className: "ShaderPackBrowseFeatureLabel",
                  children: [(0, KV.jsxs)("span", {
                    className: "ShaderPackBrowseFeatureReserve",
                    children: [(0, KV.jsx)(jV.e, {
                      name: "check"
                    }), " ", PV]
                  }), (0, KV.jsxs)("span", {
                    children: [null !== XV && (0, KV.jsx)(jV.e, {
                      name: "with" === XV ? "check" : "xmark"
                    }), " ", PV]
                  })]
                })
              }, VV)
            })), kX && (0, KV.jsx)(bV.N, {
              className: IV()("ShaderPackBrowseFeature", {
                Without: "without" === GV.banned
              }),
              active: "with" === GV.banned,
              pressed: null !== GV.banned,
              onClick: () => {
                const VV = "without" === GV.banned && !oV.current && (0, OV.n)(GV);
                SX({
                  banned: (0, OV.A)(GV.banned),
                  ...VV && {
                    withFeatures: [],
                    withoutFeatures: []
                  }
                })
              },
              children: (0, KV.jsxs)("span", {
                className: "ShaderPackBrowseFeatureLabel",
                children: [(0, KV.jsxs)("span", {
                  className: "ShaderPackBrowseFeatureReserve",
                  children: [(0, KV.jsx)(jV.e, {
                    name: "check"
                  }), " BANNED"]
                }), (0, KV.jsxs)("span", {
                  children: [null !== GV.banned && (0, KV.jsx)(jV.e, {
                    name: "with" === GV.banned ? "check" : "xmark"
                  }), " BANNED"]
                })]
              })
            })]
          })]
        }), (!bX || null !== jX) && (0, KV.jsx)("div", {
          className: "ShaderPackBrowseScenes",
          children: (0, KV.jsx)(iV.d, {
            selected: vV,
            onSelect: DV,
            imageUrl: VV => null === jX ? null : (0, gV.o)(YV.clientSideServerUrls.s3Url, jX, VV, "thumb")
          })
        }), (0, KV.jsx)(dV, {
          results: AV,
          loading: xV,
          failed: mV,
          onRetry: () => {
            PX((VV => VV + 1))
          },
          view: GV,
          previewView: vV
        }), "listing" === (null === AV || void 0 === AV ? void 0 : AV.kind) && (0, KV.jsx)(LV.d, {
          className: "ShaderPackBrowsePagination",
          page: AV.page.pageNumber,
          totalPages: AV.page.totalPages,
          onSetPage: VV => {
            qV((XV => {
              (0, cV.g)(XV, VV)
            }))
          },
          getPageHref: function(VV) {
            const XV = new URLSearchParams(hV);
            (0, cV.g)(XV, VV);
            const PV = XV.toString();
            return PV ? `${FV.pathname}?${PV}` : FV.pathname
          }
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);