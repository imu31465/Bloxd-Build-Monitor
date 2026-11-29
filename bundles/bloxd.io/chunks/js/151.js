export const id = 151;
export const ids = [151];
export const modules = {
  7524: (XX, RX, CX) => {
    CX.r(RX), CX.d(RX, {
      default: () => kX
    });
    var fX = CX(58),
      aX = CX(1676),
      nX = CX(1189),
      AX = CX.n(nX),
      oX = CX(381),
      iX = CX(7536),
      LX = CX(1482),
      cX = CX(1665),
      dX = CX(5251),
      hX = CX(1590),
      PX = CX(4354),
      GX = CX(5258),
      NX = CX(1860),
      eX = CX(5248),
      bX = CX(1213),
      QX = CX(23),
      TX = CX(1649),
      uX = CX(1288),
      jX = CX(104),
      SX = CX(1275),
      zX = CX(1479),
      WX = CX(1314),
      ZX = CX(7529),
      JX = CX(7544),
      pX = CX(1373);

    function BX(XX) {
      let {
        pack: RX,
        view: CX,
        favourite: fX,
        notice: aX
      } = XX;
      const {
        width: nX,
        height: oX
      } = iX.w.thumb, {
        live: dX
      } = RX;
      return (0, pX.jsx)("div", {
        className: "ShaderPackCard",
        children: (0, pX.jsxs)("div", {
          className: "ShaderPackCardTile",
          children: [(0, pX.jsxs)(cX.LinkPreserveSearch, {
            to: (0, ZX.N)(RX.packId),
            className: "ShaderPackCardLink",
            children: [dX && (0, pX.jsx)("img", {
              className: "ShaderPackCardImage",
              src: (0, iX.A)(uX.clientSideServerUrls.s3Url, dX, CX, "thumb"),
              width: nX,
              height: oX,
              loading: "lazy",
              alt: "",
              draggable: !1
            }), dX && (0, pX.jsx)(JX.b, {
              item: dX
            }), !dX && (0, pX.jsx)("div", {
              className: "ShaderPackCardImage ShaderPackCardImagePending",
              children: (0, pX.jsx)(LX.c, {
                name: "hourglass"
              })
            }), (0, pX.jsxs)("div", {
              className: "ShaderPackCardText",
              children: [aX && (0, pX.jsx)("div", {
                className: AX()("ShaderPackCardNotice", {
                  Warning: "warning" === aX.tone
                }),
                children: aX.text
              }), (0, pX.jsx)("div", {
                className: "ShaderPackCardName SmallTextBold",
                children: RX.name
              })]
            })]
          }), dX && (0, pX.jsxs)("div", {
            className: "ShaderPackCardStats",
            children: [(0, pX.jsxs)("div", {
              className: "ShaderPackCardUses SmallTextBold",
              children: [(0, pX.jsx)(LX.c, {
                name: "download"
              }), (0, WX.H)(dX.downloads)]
            }), fX && (0, pX.jsx)(hX.u, {
              onClick: fX.onToggle,
              isLiked: !0 === fX.isFavourite,
              isLoading: null === fX.isFavourite
            })]
          })]
        })
      })
    }
    var VX = CX(7553);

    function MX(XX) {
      let {
        results: RX,
        loading: CX,
        failed: fX,
        onRetry: aX,
        view: nX,
        previewView: oX
      } = XX;
      const {
        t: iX
      } = (0, SX.E)(), LX = (0, VX.l)(), cX = Date.now(), dX = null === RX ? 0 : "owned" === RX.kind ? RX.packs.length : RX.page.results.length;
      return (0, pX.jsxs)("div", {
        className: AX()("ShaderPackBrowseResults", {
          Loading: CX && null !== RX
        }),
        children: [CX && null === RX && (0, pX.jsx)("div", {
          className: "ShaderPackBrowseMessage",
          children: (0, pX.jsx)(zX.c, {})
        }), fX && (0, pX.jsxs)("div", {
          className: "ShaderPackBrowseMessage",
          children: [iX("shaderPackListing:loadFailed"), (0, pX.jsx)(hX.d, {
            onClick: aX,
            children: iX("general:tryAgain")
          })]
        }), "listing" === (null === RX || void 0 === RX ? void 0 : RX.kind) && dX > 0 && (0, pX.jsx)("div", {
          className: "ShaderPackBrowseGrid",
          children: RX.page.results.map((XX => (0, pX.jsx)(BX, {
            pack: {
              packId: XX.packId,
              name: XX.name,
              live: XX
            },
            view: oX,
            favourite: {
              isFavourite: LX.isFavourite(XX.packId),
              onToggle: () => {
                LX.toggle(XX.packId)
              }
            }
          }, XX.packId)))
        }), "owned" === (null === RX || void 0 === RX ? void 0 : RX.kind) && dX > 0 && (0, pX.jsx)("div", {
          className: "ShaderPackBrowseGrid",
          children: RX.packs.map((XX => {
            var RX;
            return (0, pX.jsx)(BX, {
              pack: XX,
              view: oX,
              notice: XX.owner ? (0, ZX.M)(XX.owner, !(null === (RX = XX.live) || void 0 === RX || !RX.renderId), cX, iX)[0] : void 0
            }, XX.packId)
          }))
        }), null !== RX && 0 === dX && (0, pX.jsx)("div", {
          className: "ShaderPackBrowseMessage",
          children: iX(UX(nX))
        })]
      })
    }

    function UX(XX) {
      return "mine" === XX.section ? "shaderPackListing:noOwnPacks" : (0, ZX.p)(XX) ? "general:noResults" : "favourites" === XX.section ? "shaderPackListing:noFavourites" : "general:noResults"
    }
    var FX = CX(7561);
    const xX = 24,
      yX = {
        favourites: "general:favourites",
        mine: "shaderPackListing:mine"
      };

    function kX() {
      var XX, RX, CX, nX;
      const {
        t: zX
      } = (0, SX.E)(), WX = (0, cX.useNavigatePreserveSearch)(), JX = (0, aX.r)(), {
        userContext: BX,
        isUserContextUpdating: UX
      } = (0, bX.e)(), [kX, mX] = (0, VX.h)(), [vX, KX] = (0, VX.e)(), qX = (0, fX.useRef)(!1), [lX, YX] = (0, dX.l)(), DX = (0, ZX.A)(lX), [IX, wX] = (0, fX.useState)(null !== (XX = DX.searchQuery) && void 0 !== XX ? XX : ""), HX = (0, fX.useRef)(null), {
        searchQuery: sX
      } = DX;
      (0, fX.useEffect)((() => {
        wX(null !== sX && void 0 !== sX ? sX : ""), HX.current && (HX.current.value = null !== sX && void 0 !== sX ? sX : "")
      }), [sX]);
      const [OX, gX] = (0, fX.useState)(null), [EX, tX] = (0, fX.useState)(!1), [rX, XR] = (0, fX.useState)(!1), [RR, CR] = (0, fX.useState)(0), fR = (0, fX.useRef)(0), aR = JSON.stringify(DX), nR = (0, ZX.i)();

      function AR() {
        null !== nR ? (WX(nR), QX.d.set({
          openEverythingMenuName: oX.p.SETTINGS,
          openSettingsCategory: "VG"
        })) : WX("/")
      }

      function oR(XX) {
        YX((RX => {
          (0, ZX._)(RX, {
            ...DX,
            pageNumber: 1,
            ...XX
          })
        }))
      }

      function iR() {
        const XX = IX.trim() || null;
        oR({
          searchQuery: XX,
          ...null !== XX && !qX.current && (0, ZX.k)(DX) && {
            withFeatures: [],
            withoutFeatures: []
          }
        })
      }(0, eX.b)(AR), (0, VX.b)(), (0, fX.useEffect)((() => {
        if (UX) return;
        const XX = ++fR.current,
          RX = JSON.parse(aR);
        tX(!0), XR(!1), async function(XX) {
          if ("mine" === XX.section) return {
            kind: "owned",
            packs: await TX.b.getOwnedShaderPacks(BX)
          };
          const RX = "favourites" === XX.section,
            CX = RX && (0, ZX.k)(XX),
            fX = await TX.b.getShaderPacks(BX, {
              sort: RX ? ZX.e : XX.sort,
              features: CX ? [] : XX.withFeatures,
              withoutFeatures: CX ? [] : XX.withoutFeatures,
              searchQuery: XX.searchQuery,
              pageNumber: XX.pageNumber,
              pageSize: xX,
              onlyFavourites: RX,
              banned: (0, ZX.l)(BX) ? (0, ZX.c)(XX.banned) : void 0
            });
          return {
            kind: "listing",
            page: fX
          }
        }(RX).then((RX => {
          fR.current === XX && gX(RX)
        })).catch((RX => {
          fR.current === XX && (console.error("Failed to get shader packs", RX), gX(null), XR(!0))
        })).finally((() => {
          fR.current === XX && tX(!1)
        }))
      }), [aR, BX, UX, RR]);
      const [LR, cR] = (0, fX.useState)(null), dR = null !== (CX = null === (nX = ("listing" === (null === OX || void 0 === OX ? void 0 : OX.kind) ? OX.page.results : (null !== (RX = null === OX || void 0 === OX ? void 0 : OX.packs) && void 0 !== RX ? RX : []).flatMap((XX => XX.live ? [XX.live] : [])))[0]) || void 0 === nX ? void 0 : nX.baselineVersion) && void 0 !== CX ? CX : null;
      (0, fX.useEffect)((() => {
        null !== dR && cR(dR)
      }), [dR]);
      const hR = "mine" === DX.section,
        PR = (0, ZX.l)(BX),
        GR = XX => {
          "explore" !== DX.section && (XX.stopPropagation(), XX.preventDefault(), oR({
            section: "explore"
          }))
        };
      return (0, pX.jsxs)("div", {
        className: "ShaderPackBrowse AnimFadeIn",
        children: [(0, pX.jsx)(hX.b, {
          onClick: AR,
          children: zX(null === nR ? "homePage:backToGames" : "shaderPackListing:backToSettings")
        }), (0, pX.jsxs)("div", {
          className: "ShaderPackBrowseHeader",
          children: [(0, pX.jsxs)("div", {
            className: "ShaderPackBrowseHeaderRow",
            children: [(0, pX.jsx)("h1", {
              className: "VisuallyHidden",
              children: zX("shaderPackListing:title")
            }), (0, pX.jsxs)("div", {
              className: "ShaderPackBrowseTabs",
              children: [(0, pX.jsx)("div", {
                className: AX()("ShaderPackBrowseSort", {
                  Active: "explore" === DX.section
                }),
                onMouseDownCapture: GR,
                onTouchEndCapture: GR,
                children: (0, pX.jsx)(PX.d, {
                  options: iX.B.map((XX => ({
                    value: XX,
                    label: zX(ZX.Q[XX])
                  }))),
                  value: DX.sort,
                  onChange: XX => {
                    oR({
                      section: "explore",
                      sort: XX.value
                    })
                  }
                })
              }), Object.keys(yX).map((XX => (0, pX.jsx)(hX.R, {
                active: DX.section === XX,
                onClick: () => {
                  oR({
                    section: XX
                  })
                },
                children: zX(yX[XX])
              }, XX)))]
            }), !hR && (0, pX.jsx)("div", {
              className: "ShaderPackBrowseDivider"
            }), !hR && (0, pX.jsxs)("div", {
              className: "ShaderPackBrowseSearch",
              children: [(0, pX.jsx)("div", {
                className: "ShaderPackBrowseSearchIcon",
                children: (0, pX.jsx)(LX.c, {
                  name: "magnifying-glass"
                })
              }), (0, pX.jsx)(NX.c, {
                className: "ShaderPackBrowseSearchInput",
                placeholderText: zX("shaderPackListing:searchPlaceholder"),
                maxLength: iX.N,
                defaultValue: IX,
                domRef: HX,
                onValueChange: wX,
                onEnter: iR
              }), (0, pX.jsx)(hX.d, {
                onClick: iR,
                children: zX("general:search")
              })]
            }), !hR && (0, pX.jsxs)(hX.R, {
              className: AX()("ShaderPackBrowseFilterToggle", {
                Open: vX
              }),
              pressed: vX,
              onClick: () => {
                KX(!vX)
              },
              children: [zX("shaderPackListing:filter"), " ", (0, pX.jsx)(LX.c, {
                name: vX ? "angle-up" : "angle-down"
              })]
            }), (0, pX.jsx)("div", {
              className: "ShaderPackBrowseSpace"
            }), jX.featureFlags.settings.canUseShaderPacks && (0, pX.jsxs)(hX.n, {
              onClick: () => {
                WX(ZX.P)
              },
              children: [(0, pX.jsx)(LX.c, {
                name: "upload"
              }), " ", zX("shaderPackListing:publish")]
            })]
          }), !hR && vX && (0, pX.jsxs)("div", {
            className: "ShaderPackBrowseFeatures",
            children: [ZX.t.map((XX => {
              const RX = (0, ZX.g)(DX, XX),
                CX = zX(ZX.G[XX]);
              return (0, pX.jsx)(hX.R, {
                className: AX()("ShaderPackBrowseFeature", {
                  Without: "without" === RX
                }),
                active: "with" === RX,
                pressed: null !== RX,
                onClick: () => {
                  qX.current = !0, oR((0, ZX.X)(DX, XX))
                },
                children: (0, pX.jsxs)("span", {
                  className: "ShaderPackBrowseFeatureLabel",
                  children: [(0, pX.jsxs)("span", {
                    className: "ShaderPackBrowseFeatureReserve",
                    children: [(0, pX.jsx)(LX.c, {
                      name: "check"
                    }), " ", CX]
                  }), (0, pX.jsxs)("span", {
                    children: [null !== RX && (0, pX.jsx)(LX.c, {
                      name: "with" === RX ? "check" : "xmark"
                    }), " ", CX]
                  })]
                })
              }, XX)
            })), PR && (0, pX.jsx)(hX.R, {
              className: AX()("ShaderPackBrowseFeature", {
                Without: "without" === DX.banned
              }),
              active: "with" === DX.banned,
              pressed: null !== DX.banned,
              onClick: () => {
                const XX = "without" === DX.banned && !qX.current && (0, ZX.k)(DX);
                oR({
                  banned: (0, ZX.x)(DX.banned),
                  ...XX && {
                    withFeatures: [],
                    withoutFeatures: []
                  }
                })
              },
              children: (0, pX.jsxs)("span", {
                className: "ShaderPackBrowseFeatureLabel",
                children: [(0, pX.jsxs)("span", {
                  className: "ShaderPackBrowseFeatureReserve",
                  children: [(0, pX.jsx)(LX.c, {
                    name: "check"
                  }), " BANNED"]
                }), (0, pX.jsxs)("span", {
                  children: [null !== DX.banned && (0, pX.jsx)(LX.c, {
                    name: "with" === DX.banned ? "check" : "xmark"
                  }), " BANNED"]
                })]
              })
            })]
          })]
        }), (!hR || null !== LR) && (0, pX.jsx)("div", {
          className: "ShaderPackBrowseScenes",
          children: (0, pX.jsx)(FX.d, {
            selected: kX,
            onSelect: mX,
            imageUrl: XX => null === LR ? null : (0, iX.q)(uX.clientSideServerUrls.s3Url, LR, XX, "thumb")
          })
        }), (0, pX.jsx)(MX, {
          results: OX,
          loading: EX,
          failed: rX,
          onRetry: () => {
            CR((XX => XX + 1))
          },
          view: DX,
          previewView: kX
        }), "listing" === (null === OX || void 0 === OX ? void 0 : OX.kind) && (0, pX.jsx)(GX.e, {
          className: "ShaderPackBrowsePagination",
          page: OX.page.pageNumber,
          totalPages: OX.page.totalPages,
          onSetPage: XX => {
            YX((RX => {
              (0, dX.j)(RX, XX)
            }))
          },
          getPageHref: function(XX) {
            const RX = new URLSearchParams(lX);
            (0, dX.j)(RX, XX);
            const CX = RX.toString();
            return CX ? `${JX.pathname}?${CX}` : JX.pathname
          }
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const XX in modules) Object.freeze(modules[XX]);