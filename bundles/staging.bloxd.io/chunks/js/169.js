export const id = 169;
export const ids = [169];
export const modules = {
  9370: (YY, QY, bY) => {
    bY.r(QY), bY.d(QY, {
      default: () => WY
    });
    var lY = bY(64),
      HY = bY(1976),
      vY = bY(1391),
      qY = bY.n(vY),
      BY = bY(438),
      VY = bY(9387),
      yY = bY(1813),
      pY = bY(1968),
      ZY = bY(6724),
      fY = bY(1900),
      CY = bY(5223),
      oY = bY(6733),
      FY = bY(2213),
      xY = bY(6722),
      KY = bY(1440),
      eY = bY(1393),
      DY = bY(1956),
      GY = bY(1521),
      AY = bY(105),
      LY = bY(1517),
      mY = bY(1914),
      PY = bY(425),
      rY = bY(9379),
      jY = bY(9389),
      cY = bY(1587),
      hY = bY(1418);

    function wY(YY) {
      let {
        pack: QY,
        view: bY,
        favourite: lY,
        notice: HY
      } = YY;
      const {
        width: vY,
        height: BY
      } = VY.w.thumb, {
        live: ZY
      } = QY;
      return (0, hY.jsx)("div", {
        className: "ShaderPackCard",
        children: (0, hY.jsxs)(cY.c, {
          level: 3,
          size: "medium",
          interactive: !0,
          surface: "raised",
          className: "ShaderPackCardTile",
          children: [(0, hY.jsxs)(pY.LinkPreserveSearch, {
            to: (0, rY.S)(QY.packId),
            className: "ShaderPackCardLink",
            children: [ZY && (0, hY.jsx)("img", {
              className: "ShaderPackCardImage",
              src: (0, VY.A)(GY.clientSideServerUrls.s3Url, ZY, bY, "thumb"),
              width: vY,
              height: BY,
              loading: "lazy",
              alt: "",
              draggable: !1
            }), ZY && (0, hY.jsx)(jY.e, {
              item: ZY
            }), !ZY && (0, hY.jsx)("div", {
              className: "ShaderPackCardImage ShaderPackCardImagePending",
              children: (0, hY.jsx)(yY.e, {
                name: "hourglass"
              })
            }), (0, hY.jsxs)("div", {
              className: "ShaderPackCardText",
              children: [HY && (0, hY.jsx)("div", {
                className: qY()("ShaderPackCardNotice", {
                  Warning: "warning" === HY.tone
                }),
                children: HY.text
              }), (0, hY.jsx)("div", {
                className: "ShaderPackCardName SmallTextBold",
                children: QY.name
              })]
            })]
          }), ZY && (0, hY.jsxs)("div", {
            className: "ShaderPackCardStats",
            children: [(0, hY.jsxs)("div", {
              className: "ShaderPackCardUses SmallTextBold",
              children: [(0, hY.jsx)(yY.e, {
                name: "download"
              }), (0, PY.J)(ZY.downloads)]
            }), lY && (0, hY.jsx)(fY.B, {
              onClick: lY.onToggle,
              isLiked: !0 === lY.isFavourite,
              isLoading: null === lY.isFavourite
            })]
          })]
        })
      })
    }
    var dY = bY(9397);

    function gY(YY) {
      let {
        results: QY,
        loading: bY,
        failed: lY,
        onRetry: HY,
        view: vY,
        previewView: BY
      } = YY;
      const {
        t: VY
      } = (0, LY.B)(), yY = (0, dY.p)(), pY = Date.now(), ZY = null === QY ? 0 : "owned" === QY.kind ? QY.packs.length : QY.page.results.length;
      return (0, hY.jsxs)("div", {
        className: qY()("ShaderPackBrowseResults", {
          Loading: bY && null !== QY
        }),
        children: [bY && null === QY && (0, hY.jsx)("div", {
          className: "ShaderPackBrowseMessage",
          children: (0, hY.jsx)(mY.d, {})
        }), lY && (0, hY.jsxs)("div", {
          className: "ShaderPackBrowseMessage",
          children: [VY("shaderPackListing:loadFailed"), (0, hY.jsx)(fY.e, {
            onClick: HY,
            children: VY("general:tryAgain")
          })]
        }), "listing" === (null === QY || void 0 === QY ? void 0 : QY.kind) && ZY > 0 && (0, hY.jsx)("div", {
          className: "ShaderPackBrowseGrid",
          children: QY.page.results.map((YY => (0, hY.jsx)(wY, {
            pack: {
              packId: YY.packId,
              name: YY.name,
              live: YY
            },
            view: BY,
            favourite: {
              isFavourite: yY.isFavourite(YY.packId),
              onToggle: () => {
                yY.toggle(YY.packId)
              }
            }
          }, YY.packId)))
        }), "owned" === (null === QY || void 0 === QY ? void 0 : QY.kind) && ZY > 0 && (0, hY.jsx)("div", {
          className: "ShaderPackBrowseGrid",
          children: QY.packs.map((YY => {
            var QY;
            return (0, hY.jsx)(wY, {
              pack: YY,
              view: BY,
              notice: YY.owner ? (0, rY.P)(YY.owner, !(null === (QY = YY.live) || void 0 === QY || !QY.renderId), pY, VY)[0] : void 0
            }, YY.packId)
          }))
        }), null !== QY && 0 === ZY && (0, hY.jsx)("div", {
          className: "ShaderPackBrowseMessage",
          children: VY(zY(vY))
        })]
      })
    }

    function zY(YY) {
      return "mine" === YY.section ? "shaderPackListing:noOwnPacks" : (0, rY.s)(YY) ? "general:noResults" : "favourites" === YY.section ? "shaderPackListing:noFavourites" : "general:noResults"
    }
    var iY = bY(9412);
    const uY = 24,
      OY = {
        favourites: "general:favourites",
        mine: "shaderPackListing:mine"
      };

    function WY() {
      var YY, QY, bY, vY;
      const {
        t: mY
      } = (0, LY.B)(), PY = (0, pY.useNavigatePreserveSearch)(), jY = (0, HY.r)(), {
        userContext: cY,
        isUserContextUpdating: wY
      } = (0, KY.c)(), [zY, WY] = (0, dY.l)(), [tY, EY] = (0, dY.h)(), UY = (0, lY.useRef)(!1), [NY, IY] = (0, ZY.n)(), sY = (0, rY.E)(NY), [nY, MY] = (0, lY.useState)(null !== (YY = sY.searchQuery) && void 0 !== YY ? YY : ""), aY = (0, lY.useRef)(null), {
        searchQuery: XY
      } = sY;
      (0, lY.useEffect)((() => {
        MY(null !== XY && void 0 !== XY ? XY : ""), aY.current && (aY.current.value = null !== XY && void 0 !== XY ? XY : "")
      }), [XY]);
      const [TY, RY] = (0, lY.useState)(null), [SY, JY] = (0, lY.useState)(!1), [kY, YQ] = (0, lY.useState)(!1), [QQ, bQ] = (0, lY.useState)(0), lQ = (0, lY.useRef)(0), HQ = JSON.stringify(sY), vQ = (0, rY.l)();

      function qQ() {
        null !== vQ ? (PY(vQ), eY.c.openPage(BY.n.SETTINGS, {
          openSettingsCategory: "Cf"
        })) : PY("/")
      }

      function BQ(YY) {
        IY((QY => {
          (0, rY.db)(QY, {
            ...sY,
            pageNumber: 1,
            ...YY
          })
        }))
      }

      function VQ() {
        const YY = nY.trim() || null;
        BQ({
          searchQuery: YY,
          ...null !== YY && !UY.current && (0, rY.n)(sY) && {
            withFeatures: [],
            withoutFeatures: []
          }
        })
      }(0, xY.b)(qQ), (0, dY.d)(), (0, lY.useEffect)((() => {
        if (wY) return;
        const YY = ++lQ.current,
          QY = JSON.parse(HQ);
        JY(!0), YQ(!1), async function(YY) {
          if ("mine" === YY.section) return {
            kind: "owned",
            packs: await DY.c.getOwnedShaderPacks(cY)
          };
          const QY = "favourites" === YY.section,
            bY = QY && (0, rY.n)(YY),
            lY = await DY.c.getShaderPacks(cY, {
              sort: QY ? rY.d : YY.sort,
              features: bY ? [] : YY.withFeatures,
              withoutFeatures: bY ? [] : YY.withoutFeatures,
              searchQuery: YY.searchQuery,
              pageNumber: YY.pageNumber,
              pageSize: uY,
              onlyFavourites: QY,
              banned: (0, rY.r)(cY) ? (0, rY.b)(YY.banned) : void 0
            });
          return {
            kind: "listing",
            page: lY
          }
        }(QY).then((QY => {
          lQ.current === YY && RY(QY)
        })).catch((QY => {
          lQ.current === YY && (console.error("Failed to get shader packs", QY), RY(null), YQ(!0))
        })).finally((() => {
          lQ.current === YY && JY(!1)
        }))
      }), [HQ, cY, wY, QQ]);
      const [yQ, pQ] = (0, lY.useState)(null), ZQ = null !== (bY = null === (vY = ("listing" === (null === TY || void 0 === TY ? void 0 : TY.kind) ? TY.page.results : (null !== (QY = null === TY || void 0 === TY ? void 0 : TY.packs) && void 0 !== QY ? QY : []).flatMap((YY => YY.live ? [YY.live] : [])))[0]) || void 0 === vY ? void 0 : vY.baselineVersion) && void 0 !== bY ? bY : null;
      (0, lY.useEffect)((() => {
        null !== ZQ && pQ(ZQ)
      }), [ZQ]);
      const fQ = "mine" === sY.section,
        CQ = (0, rY.r)(cY),
        oQ = YY => {
          "explore" !== sY.section && (YY.stopPropagation(), YY.preventDefault(), BQ({
            section: "explore"
          }))
        };
      return (0, hY.jsxs)("div", {
        className: "ShaderPackBrowse AnimFadeIn",
        children: [(0, hY.jsx)(fY.c, {
          onClick: qQ,
          children: mY(null === vQ ? "homePage:backToGames" : "shaderPackListing:backToSettings")
        }), (0, hY.jsxs)("div", {
          className: "ShaderPackBrowseHeader",
          children: [(0, hY.jsxs)("div", {
            className: "ShaderPackBrowseHeaderRow",
            children: [(0, hY.jsx)("h1", {
              className: "VisuallyHidden",
              children: mY("shaderPackListing:title")
            }), (0, hY.jsxs)("div", {
              className: "ShaderPackBrowseTabs",
              children: [(0, hY.jsx)("div", {
                className: qY()("ShaderPackBrowseSort", {
                  Active: "explore" === sY.section
                }),
                onMouseDownCapture: oQ,
                onTouchEndCapture: oQ,
                children: (0, hY.jsx)(CY.d, {
                  options: VY.E.map((YY => ({
                    value: YY,
                    label: mY(rY.W[YY])
                  }))),
                  value: sY.sort,
                  onChange: YY => {
                    BQ({
                      section: "explore",
                      sort: YY.value
                    })
                  }
                })
              }), Object.keys(OY).map((YY => (0, hY.jsx)(fY.Y, {
                active: sY.section === YY,
                onClick: () => {
                  BQ({
                    section: YY
                  })
                },
                children: mY(OY[YY])
              }, YY)))]
            }), !fQ && (0, hY.jsx)("div", {
              className: "ShaderPackBrowseDivider"
            }), !fQ && (0, hY.jsxs)("div", {
              className: "ShaderPackBrowseSearch",
              children: [(0, hY.jsx)("div", {
                className: "ShaderPackBrowseSearchIcon",
                children: (0, hY.jsx)(yY.e, {
                  name: "magnifying-glass"
                })
              }), (0, hY.jsx)(FY.b, {
                className: "ShaderPackBrowseSearchInput",
                placeholderText: mY("shaderPackListing:searchPlaceholder"),
                maxLength: VY.P,
                defaultValue: nY,
                domRef: aY,
                onValueChange: MY,
                onEnter: VQ
              }), (0, hY.jsx)(fY.e, {
                onClick: VQ,
                children: mY("general:search")
              })]
            }), !fQ && (0, hY.jsxs)(fY.Y, {
              className: qY()("ShaderPackBrowseFilterToggle", {
                Open: tY
              }),
              pressed: tY,
              onClick: () => {
                EY(!tY)
              },
              children: [mY("shaderPackListing:filter"), " ", (0, hY.jsx)(yY.e, {
                name: tY ? "angle-up" : "angle-down"
              })]
            }), (0, hY.jsx)("div", {
              className: "ShaderPackBrowseSpace"
            }), AY.featureFlags.settings.canUseShaderPacks && (0, hY.jsxs)(fY.n, {
              onClick: () => {
                PY(rY.U)
              },
              children: [(0, hY.jsx)(yY.e, {
                name: "upload"
              }), " ", mY("shaderPackListing:publish")]
            })]
          }), !fQ && tY && (0, hY.jsxs)("div", {
            className: "ShaderPackBrowseFeatures",
            children: [rY.z.map((YY => {
              const QY = (0, rY.f)(sY, YY),
                bY = mY(rY.J[YY]);
              return (0, hY.jsx)(fY.Y, {
                className: qY()("ShaderPackBrowseFeature", {
                  Without: "without" === QY
                }),
                active: "with" === QY,
                pressed: null !== QY,
                onClick: () => {
                  UY.current = !0, BQ((0, rY.bb)(sY, YY))
                },
                children: (0, hY.jsxs)("span", {
                  className: "ShaderPackBrowseFeatureLabel",
                  children: [(0, hY.jsxs)("span", {
                    className: "ShaderPackBrowseFeatureReserve",
                    children: [(0, hY.jsx)(yY.e, {
                      name: "check"
                    }), " ", bY]
                  }), (0, hY.jsxs)("span", {
                    children: [null !== QY && (0, hY.jsx)(yY.e, {
                      name: "with" === QY ? "check" : "xmark"
                    }), " ", bY]
                  })]
                })
              }, YY)
            })), CQ && (0, hY.jsx)(fY.Y, {
              className: qY()("ShaderPackBrowseFeature", {
                Without: "without" === sY.banned
              }),
              active: "with" === sY.banned,
              pressed: null !== sY.banned,
              onClick: () => {
                const YY = "without" === sY.banned && !UY.current && (0, rY.n)(sY);
                BQ({
                  banned: (0, rY.A)(sY.banned),
                  ...YY && {
                    withFeatures: [],
                    withoutFeatures: []
                  }
                })
              },
              children: (0, hY.jsxs)("span", {
                className: "ShaderPackBrowseFeatureLabel",
                children: [(0, hY.jsxs)("span", {
                  className: "ShaderPackBrowseFeatureReserve",
                  children: [(0, hY.jsx)(yY.e, {
                    name: "check"
                  }), " BANNED"]
                }), (0, hY.jsxs)("span", {
                  children: [null !== sY.banned && (0, hY.jsx)(yY.e, {
                    name: "with" === sY.banned ? "check" : "xmark"
                  }), " BANNED"]
                })]
              })
            })]
          })]
        }), (!fQ || null !== yQ) && (0, hY.jsx)("div", {
          className: "ShaderPackBrowseScenes",
          children: (0, hY.jsx)(iY.c, {
            selected: zY,
            onSelect: WY,
            imageUrl: YY => null === yQ ? null : (0, VY.q)(GY.clientSideServerUrls.s3Url, yQ, YY, "thumb")
          })
        }), (0, hY.jsx)(gY, {
          results: TY,
          loading: SY,
          failed: kY,
          onRetry: () => {
            bQ((YY => YY + 1))
          },
          view: sY,
          previewView: zY
        }), "listing" === (null === TY || void 0 === TY ? void 0 : TY.kind) && (0, hY.jsx)(oY.c, {
          className: "ShaderPackBrowsePagination",
          page: TY.page.pageNumber,
          totalPages: TY.page.totalPages,
          onSetPage: YY => {
            IY((QY => {
              (0, ZY.l)(QY, YY)
            }))
          },
          getPageHref: function(YY) {
            const QY = new URLSearchParams(NY);
            (0, ZY.l)(QY, YY);
            const bY = QY.toString();
            return bY ? `${jY.pathname}?${bY}` : jY.pathname
          }
        })]
      })
    }
  },
  9389: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => BY
    });
    var lY = bY(1391),
      HY = bY.n(lY),
      vY = bY(1517),
      qY = bY(1418);

    function BY(YY) {
      let {
        item: QY,
        className: bY
      } = YY;
      const {
        t: lY
      } = (0, vY.B)();
      return null === QY.renderId || QY.previewsOutdated ? (0, qY.jsx)("div", {
        className: HY()("ShaderPackPreviewsNotice", bY),
        children: (0, qY.jsx)("span", {
          children: lY(null === QY.renderId ? "shaderPackListing:screenshotsNotGenerated" : "shaderPackListing:screenshotsNotRegenerated")
        })
      }) : null
    }
  },
  9412: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => yY
    });
    var lY = bY(1391),
      HY = bY.n(lY),
      vY = bY(9387),
      qY = bY(1517),
      BY = bY(9379),
      VY = bY(1418);

    function yY(YY) {
      let {
        selected: QY,
        onSelect: bY,
        imageUrl: lY
      } = YY;
      const {
        t: yY
      } = (0, qY.B)();
      return (0, VY.jsx)("div", {
        className: "ShaderPackViewPicker",
        children: vY.I.map((YY => {
          const vY = lY(YY);
          return (0, VY.jsxs)("button", {
            type: "button",
            "aria-pressed": YY === QY,
            className: HY()("ShaderPackViewOption", {
              Selected: YY === QY
            }),
            onClick: () => {
              bY(YY)
            },
            children: [null !== vY && (0, VY.jsx)("img", {
              src: vY,
              alt: "",
              loading: "lazy",
              draggable: !1
            }), (0, VY.jsx)("span", {
              className: "SmallTextBold",
              children: yY(BY.Z[YY])
            })]
          }, YY)
        }))
      })
    }
  }
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);