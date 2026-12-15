export const id = 179;
export const ids = [179];
export const modules = {
  9422: (DD, JD, FD) => {
    FD.r(JD), FD.d(JD, {
      default: () => ND
    });
    var kD = FD(66),
      sD = FD(1952),
      UD = FD(1319),
      xD = FD.n(UD),
      dD = FD(414),
      uD = FD(7637),
      pD = FD(1788),
      zD = FD(1942),
      jD = FD(6774),
      tD = FD(1862),
      eD = FD(6352),
      yD = FD(5051),
      hD = FD(6780),
      rD = FD(2204),
      GD = FD(6770),
      BD = FD(1385),
      LD = FD(1324),
      SD = FD(1927),
      fD = FD(1455),
      nD = FD(105),
      qD = FD(1447),
      ID = FD(1875),
      cD = FD(409),
      CD = FD(7630),
      ZD = FD(9431),
      VD = FD(1530),
      bD = FD(1349);

    function TD(DD) {
      let {
        pack: JD,
        view: FD,
        favourite: kD,
        notice: sD
      } = DD;
      const {
        width: UD,
        height: dD
      } = uD.w.thumb, {
        live: jD
      } = JD;
      return (0, bD.jsx)("div", {
        className: "ShaderPackCard",
        children: (0, bD.jsxs)(VD.e, {
          level: 3,
          size: "medium",
          interactive: !0,
          surface: "raised",
          className: "ShaderPackCardTile",
          children: [(0, bD.jsxs)(zD.LinkPreserveSearch, {
            to: (0, CD.eb)(JD.packId),
            className: "ShaderPackCardLink",
            children: [jD && (0, bD.jsx)("img", {
              className: "ShaderPackCardImage",
              src: (0, uD.z)(fD.clientSideServerUrls.s3Url, jD, FD, "thumb"),
              width: UD,
              height: dD,
              loading: "lazy",
              alt: "",
              draggable: !1
            }), jD && (0, bD.jsx)(ZD.d, {
              item: jD
            }), !jD && (0, bD.jsx)("div", {
              className: "ShaderPackCardImage ShaderPackCardImagePending",
              children: (0, bD.jsx)(pD.e, {
                name: "hourglass"
              })
            }), (0, bD.jsxs)("div", {
              className: "ShaderPackCardText",
              children: [sD && (0, bD.jsx)("div", {
                className: xD()("ShaderPackCardNotice", {
                  Warning: "warning" === sD.tone
                }),
                children: sD.text
              }), (0, bD.jsx)("div", {
                className: "ShaderPackCardName SmallTextBold",
                children: JD.name
              })]
            })]
          }), jD && (0, bD.jsxs)("div", {
            className: "ShaderPackCardStats",
            children: [(0, bD.jsxs)("div", {
              className: "ShaderPackCardUses SmallTextBold",
              children: [(0, bD.jsx)(pD.e, {
                name: "download"
              }), (0, cD.N)(jD.downloads)]
            }), kD && (0, bD.jsx)(tD.z, {
              onClick: kD.onToggle,
              isLiked: !0 === kD.isFavourite,
              isLoading: null === kD.isFavourite
            })]
          })]
        })
      })
    }
    var iD = FD(9436);

    function mD(DD) {
      let {
        results: JD,
        loading: FD,
        failed: kD,
        onRetry: sD,
        view: UD,
        previewView: dD
      } = DD;
      const {
        t: uD
      } = (0, qD.I)(), pD = (0, iD.j)(), zD = Date.now(), jD = null === JD ? 0 : "owned" === JD.kind ? JD.packs.length : JD.page.results.length;
      return (0, bD.jsxs)("div", {
        className: xD()("ShaderPackBrowseResults", {
          Loading: FD && null !== JD
        }),
        children: [FD && null === JD && (0, bD.jsx)("div", {
          className: "ShaderPackBrowseMessage",
          children: (0, bD.jsx)(ID.c, {})
        }), kD && (0, bD.jsxs)("div", {
          className: "ShaderPackBrowseMessage",
          children: [uD("shaderPackListing:loadFailed"), (0, bD.jsx)(tD.h, {
            onClick: sD,
            children: uD("general:tryAgain")
          })]
        }), "listing" === (null === JD || void 0 === JD ? void 0 : JD.kind) && jD > 0 && (0, bD.jsx)("div", {
          className: "ShaderPackBrowseGrid",
          children: JD.page.results.map((DD => (0, bD.jsx)(TD, {
            pack: {
              packId: DD.packId,
              name: DD.name,
              live: DD
            },
            view: dD,
            favourite: {
              isFavourite: pD.isFavourite(DD.packId),
              onToggle: () => {
                pD.toggle(DD.packId)
              }
            }
          }, DD.packId)))
        }), "owned" === (null === JD || void 0 === JD ? void 0 : JD.kind) && jD > 0 && (0, bD.jsx)("div", {
          className: "ShaderPackBrowseGrid",
          children: JD.packs.map((DD => {
            var JD;
            return (0, bD.jsx)(TD, {
              pack: DD,
              view: dD,
              notice: DD.owner ? (0, CD.db)(DD.owner, !(null === (JD = DD.live) || void 0 === JD || !JD.renderId), zD, uD)[0] : void 0
            }, DD.packId)
          }))
        }), null !== JD && 0 === jD && (0, bD.jsx)("div", {
          className: "ShaderPackBrowseMessage",
          children: uD(KD(UD))
        })]
      })
    }

    function KD(DD) {
      return "mine" === DD.section ? "shaderPackListing:noOwnPacks" : (0, CD.z)(DD) ? "general:noResults" : "favourites" === DD.section ? "shaderPackListing:noFavourites" : "general:noResults"
    }
    var ED = FD(9449);
    const YD = 24,
      MD = {
        favourites: "general:favourites",
        mine: "shaderPackListing:mine"
      };

    function ND() {
      var DD, JD, FD, UD;
      const {
        t: ID
      } = (0, qD.I)(), cD = (0, zD.useNavigatePreserveSearch)(), ZD = (0, sD.p)(), {
        userContext: VD,
        isUserContextUpdating: TD
      } = (0, BD.b)(), [KD, ND] = (0, iD.i)(), [aD, RD] = (0, iD.e)(), HD = (0, kD.useRef)(!1), [oD, gD] = (0, jD.n)(), vD = (0, CD.H)(oD), [PD, lD] = (0, kD.useState)(null !== (DD = vD.searchQuery) && void 0 !== DD ? DD : ""), OD = (0, kD.useRef)(null), {
        searchQuery: QD
      } = vD;
      (0, kD.useEffect)((() => {
        lD(null !== QD && void 0 !== QD ? QD : ""), OD.current && (OD.current.value = null !== QD && void 0 !== QD ? QD : "")
      }), [QD]);
      const [XD, wD] = (0, kD.useState)(null), [WD, AD] = (0, kD.useState)(!1), [DJ, JJ] = (0, kD.useState)(!1), [FJ, kJ] = (0, kD.useState)(0), sJ = (0, kD.useRef)(0), UJ = JSON.stringify(vD), xJ = (0, CD.t)();

      function dJ() {
        null !== xJ ? (cD(xJ), LD.d.openPage(dD.n.SETTINGS, {
          openSettingsCategory: "Ct"
        })) : cD("/")
      }

      function uJ(DD) {
        gD((JD => {
          (0, CD.sb)(JD, {
            ...vD,
            pageNumber: 1,
            ...DD
          })
        }))
      }

      function pJ() {
        const DD = PD.trim() || null;
        uJ({
          searchQuery: DD,
          ...null !== DD && !HD.current && (0, CD.v)(vD) && {
            withFeatures: [],
            withoutFeatures: []
          }
        })
      }(0, GD.c)(dJ), (0, iD.b)(), (0, kD.useEffect)((() => {
        if (TD) return;
        const DD = ++sJ.current,
          JD = JSON.parse(UJ);
        AD(!0), JJ(!1), async function(DD) {
          if ("mine" === DD.section) return {
            kind: "owned",
            packs: await SD.b.getOwnedShaderPacks(VD)
          };
          const JD = "favourites" === DD.section,
            FD = JD && (0, CD.v)(DD),
            kD = await SD.b.getShaderPacks(VD, {
              sort: JD ? CD.m : DD.sort,
              features: FD ? [] : DD.withFeatures,
              withoutFeatures: FD ? [] : DD.withoutFeatures,
              searchQuery: DD.searchQuery,
              pageNumber: DD.pageNumber,
              pageSize: YD,
              onlyFavourites: JD,
              banned: (0, CD.y)(VD) ? (0, CD.i)(DD.banned) : void 0
            });
          return {
            kind: "listing",
            page: kD
          }
        }(JD).then((JD => {
          sJ.current === DD && wD(JD)
        })).catch((JD => {
          sJ.current === DD && (console.error("Failed to get shader packs", JD), wD(null), JJ(!0))
        })).finally((() => {
          sJ.current === DD && AD(!1)
        }))
      }), [UJ, VD, TD, FJ]);
      const [zJ, jJ] = (0, kD.useState)(null), tJ = null !== (FD = null === (UD = ("listing" === (null === XD || void 0 === XD ? void 0 : XD.kind) ? XD.page.results : (null !== (JD = null === XD || void 0 === XD ? void 0 : XD.packs) && void 0 !== JD ? JD : []).flatMap((DD => DD.live ? [DD.live] : [])))[0]) || void 0 === UD ? void 0 : UD.baselineVersion) && void 0 !== FD ? FD : null;
      (0, kD.useEffect)((() => {
        null !== tJ && jJ(tJ)
      }), [tJ]);
      const eJ = "mine" === vD.section,
        yJ = (0, CD.y)(VD),
        hJ = DD => {
          "explore" !== vD.section && (DD.stopPropagation(), DD.preventDefault(), uJ({
            section: "explore"
          }))
        };
      return (0, bD.jsxs)("div", {
        className: "ShaderPackBrowse AnimFadeIn",
        children: [(0, bD.jsx)(eD.d, {
          onClick: dJ,
          children: ID(null === xJ ? "homePage:backToGames" : "shaderPackListing:backToSettings")
        }), (0, bD.jsxs)("div", {
          className: "ShaderPackBrowseHeader",
          children: [(0, bD.jsxs)("div", {
            className: "ShaderPackBrowseHeaderRow",
            children: [(0, bD.jsx)("h1", {
              className: "VisuallyHidden",
              children: ID("shaderPackListing:title")
            }), (0, bD.jsxs)("div", {
              className: "ShaderPackBrowseTabs",
              children: [(0, bD.jsx)("div", {
                className: xD()("ShaderPackBrowseSort", {
                  Active: "explore" === vD.section
                }),
                onMouseDownCapture: hJ,
                onTouchEndCapture: hJ,
                children: (0, bD.jsx)(yD.e, {
                  options: uD.C.map((DD => ({
                    value: DD,
                    label: ID(CD.kb[DD])
                  }))),
                  value: vD.sort,
                  onChange: DD => {
                    uJ({
                      section: "explore",
                      sort: DD.value
                    })
                  }
                })
              }), Object.keys(MD).map((DD => (0, bD.jsx)(tD.X, {
                active: vD.section === DD,
                onClick: () => {
                  uJ({
                    section: DD
                  })
                },
                children: ID(MD[DD])
              }, DD)))]
            }), !eJ && (0, bD.jsx)("div", {
              className: "ShaderPackBrowseDivider"
            }), !eJ && (0, bD.jsxs)("div", {
              className: "ShaderPackBrowseSearch",
              children: [(0, bD.jsx)("div", {
                className: "ShaderPackBrowseSearchIcon",
                children: (0, bD.jsx)(pD.e, {
                  name: "magnifying-glass"
                })
              }), (0, bD.jsx)(rD.b, {
                className: "ShaderPackBrowseSearchInput",
                placeholderText: ID("shaderPackListing:searchPlaceholder"),
                maxLength: uD.Q,
                defaultValue: PD,
                domRef: OD,
                onValueChange: lD,
                onEnter: pJ
              }), (0, bD.jsx)(tD.h, {
                onClick: pJ,
                children: ID("general:search")
              })]
            }), !eJ && (0, bD.jsxs)(tD.X, {
              className: xD()("ShaderPackBrowseFilterToggle", {
                Open: aD
              }),
              pressed: aD,
              onClick: () => {
                RD(!aD)
              },
              children: [ID("shaderPackListing:filter"), " ", (0, bD.jsx)(pD.e, {
                name: aD ? "angle-up" : "angle-down"
              })]
            }), (0, bD.jsx)("div", {
              className: "ShaderPackBrowseSpace"
            }), nD.featureFlags.settings.canUseShaderPacks && (0, bD.jsxs)(tD.q, {
              onClick: () => {
                cD(CD.hb)
              },
              children: [(0, bD.jsx)(pD.e, {
                name: "upload"
              }), " ", ID("shaderPackListing:publish")]
            })]
          }), !eJ && aD && (0, bD.jsxs)("div", {
            className: "ShaderPackBrowseFeatures",
            children: [CD.E.map((DD => {
              const JD = (0, CD.o)(vD, DD),
                FD = ID(CD.R[DD]);
              return (0, bD.jsx)(tD.X, {
                className: xD()("ShaderPackBrowseFeature", {
                  Without: "without" === JD
                }),
                active: "with" === JD,
                pressed: null !== JD,
                onClick: () => {
                  HD.current = !0, uJ((0, CD.pb)(vD, DD))
                },
                children: (0, bD.jsxs)("span", {
                  className: "ShaderPackBrowseFeatureLabel",
                  children: [(0, bD.jsxs)("span", {
                    className: "ShaderPackBrowseFeatureReserve",
                    children: [(0, bD.jsx)(pD.e, {
                      name: "check"
                    }), " ", FD]
                  }), (0, bD.jsxs)("span", {
                    children: [null !== JD && (0, bD.jsx)(pD.e, {
                      name: "with" === JD ? "check" : "xmark"
                    }), " ", FD]
                  })]
                })
              }, DD)
            })), yJ && (0, bD.jsx)(tD.X, {
              className: xD()("ShaderPackBrowseFeature", {
                Without: "without" === vD.banned
              }),
              active: "with" === vD.banned,
              pressed: null !== vD.banned,
              onClick: () => {
                const DD = "without" === vD.banned && !HD.current && (0, CD.v)(vD);
                uJ({
                  banned: (0, CD.F)(vD.banned),
                  ...DD && {
                    withFeatures: [],
                    withoutFeatures: []
                  }
                })
              },
              children: (0, bD.jsxs)("span", {
                className: "ShaderPackBrowseFeatureLabel",
                children: [(0, bD.jsxs)("span", {
                  className: "ShaderPackBrowseFeatureReserve",
                  children: [(0, bD.jsx)(pD.e, {
                    name: "check"
                  }), " BANNED"]
                }), (0, bD.jsxs)("span", {
                  children: [null !== vD.banned && (0, bD.jsx)(pD.e, {
                    name: "with" === vD.banned ? "check" : "xmark"
                  }), " BANNED"]
                })]
              })
            })]
          })]
        }), (!eJ || null !== zJ) && (0, bD.jsx)("div", {
          className: "ShaderPackBrowseScenes",
          children: (0, bD.jsx)(ED.c, {
            selected: KD,
            onSelect: ND,
            imageUrl: DD => null === zJ ? null : (0, uD.q)(fD.clientSideServerUrls.s3Url, zJ, DD, "thumb")
          })
        }), (0, bD.jsx)(mD, {
          results: XD,
          loading: WD,
          failed: DJ,
          onRetry: () => {
            kJ((DD => DD + 1))
          },
          view: vD,
          previewView: KD
        }), "listing" === (null === XD || void 0 === XD ? void 0 : XD.kind) && (0, bD.jsx)(hD.d, {
          className: "ShaderPackBrowsePagination",
          page: XD.page.pageNumber,
          totalPages: XD.page.totalPages,
          onSetPage: DD => {
            gD((JD => {
              (0, jD.l)(JD, DD)
            }))
          },
          getPageHref: function(DD) {
            const JD = new URLSearchParams(oD);
            (0, jD.l)(JD, DD);
            const FD = JD.toString();
            return FD ? `${ZD.pathname}?${FD}` : ZD.pathname
          }
        })]
      })
    }
  },
  9431: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => dD
    });
    var kD = FD(1319),
      sD = FD.n(kD),
      UD = FD(1447),
      xD = FD(1349);

    function dD(DD) {
      let {
        item: JD,
        className: FD
      } = DD;
      const {
        t: kD
      } = (0, UD.I)();
      return null === JD.renderId || JD.previewsOutdated ? (0, xD.jsx)("div", {
        className: sD()("ShaderPackPreviewsNotice", FD),
        children: (0, xD.jsx)("span", {
          children: kD(null === JD.renderId ? "shaderPackListing:screenshotsNotGenerated" : "shaderPackListing:screenshotsNotRegenerated")
        })
      }) : null
    }
  },
  9449: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => pD
    });
    var kD = FD(1319),
      sD = FD.n(kD),
      UD = FD(7637),
      xD = FD(1447),
      dD = FD(7630),
      uD = FD(1349);

    function pD(DD) {
      let {
        selected: JD,
        onSelect: FD,
        imageUrl: kD
      } = DD;
      const {
        t: pD
      } = (0, xD.I)();
      return (0, uD.jsx)("div", {
        className: "ShaderPackViewPicker",
        children: UD.M.map((DD => {
          const UD = kD(DD);
          return (0, uD.jsxs)("button", {
            type: "button",
            "aria-pressed": DD === JD,
            className: sD()("ShaderPackViewOption", {
              Selected: DD === JD
            }),
            onClick: () => {
              FD(DD)
            },
            children: [null !== UD && (0, uD.jsx)("img", {
              src: UD,
              alt: "",
              loading: "lazy",
              draggable: !1
            }), (0, uD.jsx)("span", {
              className: "SmallTextBold",
              children: pD(dD.nb[DD])
            })]
          }, DD)
        }))
      })
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);