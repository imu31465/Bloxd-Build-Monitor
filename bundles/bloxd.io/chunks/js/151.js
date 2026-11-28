export const id = 151;
export const ids = [151];
export const modules = {
  7622: (JJ, ZJ, cJ) => {
    cJ.r(ZJ), cJ.d(ZJ, {
      default: () => MJ
    });
    var eJ = cJ(45),
      sJ = cJ(1623),
      nJ = cJ(1116),
      WJ = cJ.n(nJ),
      PJ = cJ(365),
      xJ = cJ(7638),
      FJ = cJ(1409),
      iJ = cJ(1610),
      hJ = cJ(5375),
      SJ = cJ(1536),
      RJ = cJ(4426),
      CJ = cJ(5381),
      tJ = cJ(1803),
      gJ = cJ(5369),
      pJ = cJ(1138),
      qJ = cJ(16),
      jJ = cJ(1591),
      IJ = cJ(1215),
      wJ = cJ(80),
      LJ = cJ(1201),
      AJ = cJ(1400),
      bJ = cJ(1247),
      EJ = cJ(7630),
      HJ = cJ(7646),
      aJ = cJ(1317);

    function vJ(JJ) {
      let {
        pack: ZJ,
        view: cJ,
        favourite: eJ,
        notice: sJ
      } = JJ;
      const {
        width: nJ,
        height: PJ
      } = xJ.s.thumb, {
        live: hJ
      } = ZJ;
      return (0, aJ.jsx)("div", {
        className: "ShaderPackCard",
        children: (0, aJ.jsxs)("div", {
          className: "ShaderPackCardTile",
          children: [(0, aJ.jsxs)(iJ.LinkPreserveSearch, {
            to: (0, EJ.$)(ZJ.packId),
            className: "ShaderPackCardLink",
            children: [hJ && (0, aJ.jsx)("img", {
              className: "ShaderPackCardImage",
              src: (0, xJ.w)(IJ.clientSideServerUrls.s3Url, hJ, cJ, "thumb"),
              width: nJ,
              height: PJ,
              loading: "lazy",
              alt: "",
              draggable: !1
            }), hJ && (0, aJ.jsx)(HJ.e, {
              item: hJ
            }), !hJ && (0, aJ.jsx)("div", {
              className: "ShaderPackCardImage ShaderPackCardImagePending",
              children: (0, aJ.jsx)(FJ.e, {
                name: "hourglass"
              })
            }), (0, aJ.jsxs)("div", {
              className: "ShaderPackCardText",
              children: [sJ && (0, aJ.jsx)("div", {
                className: WJ()("ShaderPackCardNotice", {
                  Warning: "warning" === sJ.tone
                }),
                children: sJ.text
              }), (0, aJ.jsx)("div", {
                className: "ShaderPackCardName SmallTextBold",
                children: ZJ.name
              })]
            })]
          }), hJ && (0, aJ.jsxs)("div", {
            className: "ShaderPackCardStats",
            children: [(0, aJ.jsxs)("div", {
              className: "ShaderPackCardUses SmallTextBold",
              children: [(0, aJ.jsx)(FJ.e, {
                name: "download"
              }), (0, bJ.N)(hJ.downloads)]
            }), eJ && (0, aJ.jsx)(SJ.z, {
              onClick: eJ.onToggle,
              isLiked: !0 === eJ.isFavourite,
              isLoading: null === eJ.isFavourite
            })]
          })]
        })
      })
    }
    var zJ = cJ(7650);

    function QJ(JJ) {
      let {
        results: ZJ,
        loading: cJ,
        failed: eJ,
        onRetry: sJ,
        view: nJ,
        previewView: PJ
      } = JJ;
      const {
        t: xJ
      } = (0, LJ.y)(), FJ = (0, zJ.h)(), iJ = Date.now(), hJ = null === ZJ ? 0 : "owned" === ZJ.kind ? ZJ.packs.length : ZJ.page.results.length;
      return (0, aJ.jsxs)("div", {
        className: WJ()("ShaderPackBrowseResults", {
          Loading: cJ && null !== ZJ
        }),
        children: [cJ && null === ZJ && (0, aJ.jsx)("div", {
          className: "ShaderPackBrowseMessage",
          children: (0, aJ.jsx)(AJ.d, {})
        }), eJ && (0, aJ.jsxs)("div", {
          className: "ShaderPackBrowseMessage",
          children: [xJ("shaderPackListing:loadFailed"), (0, aJ.jsx)(SJ.e, {
            onClick: sJ,
            children: xJ("general:tryAgain")
          })]
        }), "listing" === (null === ZJ || void 0 === ZJ ? void 0 : ZJ.kind) && hJ > 0 && (0, aJ.jsx)("div", {
          className: "ShaderPackBrowseGrid",
          children: ZJ.page.results.map((JJ => (0, aJ.jsx)(vJ, {
            pack: {
              packId: JJ.packId,
              name: JJ.name,
              live: JJ
            },
            view: PJ,
            favourite: {
              isFavourite: FJ.isFavourite(JJ.packId),
              onToggle: () => {
                FJ.toggle(JJ.packId)
              }
            }
          }, JJ.packId)))
        }), "owned" === (null === ZJ || void 0 === ZJ ? void 0 : ZJ.kind) && hJ > 0 && (0, aJ.jsx)("div", {
          className: "ShaderPackBrowseGrid",
          children: ZJ.packs.map((JJ => {
            var ZJ;
            return (0, aJ.jsx)(vJ, {
              pack: JJ,
              view: PJ,
              notice: JJ.owner ? (0, EJ._)(JJ.owner, !(null === (ZJ = JJ.live) || void 0 === ZJ || !ZJ.renderId), iJ, xJ)[0] : void 0
            }, JJ.packId)
          }))
        }), null !== ZJ && 0 === hJ && (0, aJ.jsx)("div", {
          className: "ShaderPackBrowseMessage",
          children: xJ(VJ(nJ))
        })]
      })
    }

    function VJ(JJ) {
      return "mine" === JJ.section ? "shaderPackListing:noOwnPacks" : (0, EJ.w)(JJ) ? "general:noResults" : "favourites" === JJ.section ? "shaderPackListing:noFavourites" : "general:noResults"
    }
    var GJ = cJ(7656);
    const kJ = 24,
      dJ = {
        favourites: "general:favourites",
        mine: "shaderPackListing:mine"
      };

    function MJ() {
      var JJ, ZJ, cJ, nJ;
      const {
        t: AJ
      } = (0, LJ.y)(), bJ = (0, iJ.useNavigatePreserveSearch)(), HJ = (0, sJ.q)(), {
        userContext: vJ,
        isUserContextUpdating: VJ
      } = (0, pJ.b)(), [MJ, YJ] = (0, zJ.e)(), [uJ, OJ] = (0, zJ.c)(), KJ = (0, eJ.useRef)(!1), [lJ, NJ] = (0, hJ.k)(), yJ = (0, EJ.K)(lJ), [DJ, BJ] = (0, eJ.useState)(null !== (JJ = yJ.searchQuery) && void 0 !== JJ ? JJ : ""), rJ = (0, eJ.useRef)(null), {
        searchQuery: mJ
      } = yJ;
      (0, eJ.useEffect)((() => {
        BJ(null !== mJ && void 0 !== mJ ? mJ : ""), rJ.current && (rJ.current.value = null !== mJ && void 0 !== mJ ? mJ : "")
      }), [mJ]);
      const [fJ, XJ] = (0, eJ.useState)(null), [UJ, TJ] = (0, eJ.useState)(!1), [oJ, JZ] = (0, eJ.useState)(!1), [ZZ, cZ] = (0, eJ.useState)(0), eZ = (0, eJ.useRef)(0), sZ = JSON.stringify(yJ), nZ = (0, EJ.n)();

      function WZ() {
        null !== nZ ? (bJ(nZ), qJ.d.set({
          openEverythingMenuName: PJ.o.SETTINGS,
          openSettingsCategory: "QC"
        })) : bJ("/")
      }

      function PZ(JJ) {
        NJ((ZJ => {
          (0, EJ.mb)(ZJ, {
            ...yJ,
            pageNumber: 1,
            ...JJ
          })
        }))
      }

      function xZ() {
        const JJ = DJ.trim() || null;
        PZ({
          searchQuery: JJ,
          ...null !== JJ && !KJ.current && (0, EJ.r)(yJ) && {
            withFeatures: [],
            withoutFeatures: []
          }
        })
      }(0, gJ.c)(WZ), (0, zJ.b)(), (0, eJ.useEffect)((() => {
        if (VJ) return;
        const JJ = ++eZ.current,
          ZJ = JSON.parse(sZ);
        TJ(!0), JZ(!1), async function(JJ) {
          if ("mine" === JJ.section) return {
            kind: "owned",
            packs: await jJ.b.getOwnedShaderPacks(vJ)
          };
          const ZJ = "favourites" === JJ.section,
            cJ = ZJ && (0, EJ.r)(JJ),
            eJ = await jJ.b.getShaderPacks(vJ, {
              sort: ZJ ? EJ.f : JJ.sort,
              features: cJ ? [] : JJ.withFeatures,
              withoutFeatures: cJ ? [] : JJ.withoutFeatures,
              searchQuery: JJ.searchQuery,
              pageNumber: JJ.pageNumber,
              pageSize: kJ,
              onlyFavourites: ZJ,
              banned: (0, EJ.v)(vJ) ? (0, EJ.e)(JJ.banned) : void 0
            });
          return {
            kind: "listing",
            page: eJ
          }
        }(ZJ).then((ZJ => {
          eZ.current === JJ && XJ(ZJ)
        })).catch((ZJ => {
          eZ.current === JJ && (console.error("Failed to get shader packs", ZJ), XJ(null), JZ(!0))
        })).finally((() => {
          eZ.current === JJ && TJ(!1)
        }))
      }), [sZ, vJ, VJ, ZZ]);
      const [FZ, iZ] = (0, eJ.useState)(null), hZ = null !== (cJ = null === (nJ = ("listing" === (null === fJ || void 0 === fJ ? void 0 : fJ.kind) ? fJ.page.results : (null !== (ZJ = null === fJ || void 0 === fJ ? void 0 : fJ.packs) && void 0 !== ZJ ? ZJ : []).flatMap((JJ => JJ.live ? [JJ.live] : [])))[0]) || void 0 === nJ ? void 0 : nJ.baselineVersion) && void 0 !== cJ ? cJ : null;
      (0, eJ.useEffect)((() => {
        null !== hZ && iZ(hZ)
      }), [hZ]);
      const SZ = "mine" === yJ.section,
        RZ = (0, EJ.v)(vJ),
        CZ = JJ => {
          "explore" !== yJ.section && (JJ.stopPropagation(), JJ.preventDefault(), PZ({
            section: "explore"
          }))
        };
      return (0, aJ.jsxs)("div", {
        className: "ShaderPackBrowse AnimFadeIn",
        children: [(0, aJ.jsx)(SJ.c, {
          onClick: WZ,
          children: AJ(null === nZ ? "homePage:backToGames" : "shaderPackListing:backToSettings")
        }), (0, aJ.jsxs)("div", {
          className: "ShaderPackBrowseHeader",
          children: [(0, aJ.jsxs)("div", {
            className: "ShaderPackBrowseHeaderRow",
            children: [(0, aJ.jsx)("h1", {
              className: "VisuallyHidden",
              children: AJ("shaderPackListing:title")
            }), (0, aJ.jsxs)("div", {
              className: "ShaderPackBrowseTabs",
              children: [(0, aJ.jsx)("div", {
                className: WJ()("ShaderPackBrowseSort", {
                  Active: "explore" === yJ.section
                }),
                onMouseDownCapture: CZ,
                onTouchEndCapture: CZ,
                children: (0, aJ.jsx)(RJ.d, {
                  options: xJ.y.map((JJ => ({
                    value: JJ,
                    label: AJ(EJ.db[JJ])
                  }))),
                  value: yJ.sort,
                  onChange: JJ => {
                    PZ({
                      section: "explore",
                      sort: JJ.value
                    })
                  }
                })
              }), Object.keys(dJ).map((JJ => (0, aJ.jsx)(SJ.X, {
                active: yJ.section === JJ,
                onClick: () => {
                  PZ({
                    section: JJ
                  })
                },
                children: AJ(dJ[JJ])
              }, JJ)))]
            }), !SZ && (0, aJ.jsx)("div", {
              className: "ShaderPackBrowseDivider"
            }), !SZ && (0, aJ.jsxs)("div", {
              className: "ShaderPackBrowseSearch",
              children: [(0, aJ.jsx)("div", {
                className: "ShaderPackBrowseSearchIcon",
                children: (0, aJ.jsx)(FJ.e, {
                  name: "magnifying-glass"
                })
              }), (0, aJ.jsx)(tJ.d, {
                className: "ShaderPackBrowseSearchInput",
                placeholderText: AJ("shaderPackListing:searchPlaceholder"),
                maxLength: xJ.I,
                defaultValue: DJ,
                domRef: rJ,
                onValueChange: BJ,
                onEnter: xZ
              }), (0, aJ.jsx)(SJ.e, {
                onClick: xZ,
                children: AJ("general:search")
              })]
            }), !SZ && (0, aJ.jsxs)(SJ.X, {
              className: WJ()("ShaderPackBrowseFilterToggle", {
                Open: uJ
              }),
              pressed: uJ,
              onClick: () => {
                OJ(!uJ)
              },
              children: [AJ("shaderPackListing:filter"), " ", (0, aJ.jsx)(FJ.e, {
                name: uJ ? "angle-up" : "angle-down"
              })]
            }), (0, aJ.jsx)("div", {
              className: "ShaderPackBrowseSpace"
            }), wJ.featureFlags.settings.canUseShaderPacks && (0, aJ.jsxs)(SJ.o, {
              onClick: () => {
                bJ(EJ.ab)
              },
              children: [(0, aJ.jsx)(FJ.e, {
                name: "upload"
              }), " ", AJ("shaderPackListing:publish")]
            })]
          }), !SZ && uJ && (0, aJ.jsxs)("div", {
            className: "ShaderPackBrowseFeatures",
            children: [EJ.D.map((JJ => {
              const ZJ = (0, EJ.i)(yJ, JJ),
                cJ = AJ(EJ.P[JJ]);
              return (0, aJ.jsx)(SJ.X, {
                className: WJ()("ShaderPackBrowseFeature", {
                  Without: "without" === ZJ
                }),
                active: "with" === ZJ,
                pressed: null !== ZJ,
                onClick: () => {
                  KJ.current = !0, PZ((0, EJ.ib)(yJ, JJ))
                },
                children: (0, aJ.jsxs)("span", {
                  className: "ShaderPackBrowseFeatureLabel",
                  children: [(0, aJ.jsxs)("span", {
                    className: "ShaderPackBrowseFeatureReserve",
                    children: [(0, aJ.jsx)(FJ.e, {
                      name: "check"
                    }), " ", cJ]
                  }), (0, aJ.jsxs)("span", {
                    children: [null !== ZJ && (0, aJ.jsx)(FJ.e, {
                      name: "with" === ZJ ? "check" : "xmark"
                    }), " ", cJ]
                  })]
                })
              }, JJ)
            })), RZ && (0, aJ.jsx)(SJ.X, {
              className: WJ()("ShaderPackBrowseFeature", {
                Without: "without" === yJ.banned
              }),
              active: "with" === yJ.banned,
              pressed: null !== yJ.banned,
              onClick: () => {
                const JJ = "without" === yJ.banned && !KJ.current && (0, EJ.r)(yJ);
                PZ({
                  banned: (0, EJ.G)(yJ.banned),
                  ...JJ && {
                    withFeatures: [],
                    withoutFeatures: []
                  }
                })
              },
              children: (0, aJ.jsxs)("span", {
                className: "ShaderPackBrowseFeatureLabel",
                children: [(0, aJ.jsxs)("span", {
                  className: "ShaderPackBrowseFeatureReserve",
                  children: [(0, aJ.jsx)(FJ.e, {
                    name: "check"
                  }), " BANNED"]
                }), (0, aJ.jsxs)("span", {
                  children: [null !== yJ.banned && (0, aJ.jsx)(FJ.e, {
                    name: "with" === yJ.banned ? "check" : "xmark"
                  }), " BANNED"]
                })]
              })
            })]
          })]
        }), (!SZ || null !== FZ) && (0, aJ.jsx)("div", {
          className: "ShaderPackBrowseScenes",
          children: (0, aJ.jsx)(GJ.c, {
            selected: MJ,
            onSelect: YJ,
            imageUrl: JJ => null === FZ ? null : (0, xJ.l)(IJ.clientSideServerUrls.s3Url, FZ, JJ, "thumb")
          })
        }), (0, aJ.jsx)(QJ, {
          results: fJ,
          loading: UJ,
          failed: oJ,
          onRetry: () => {
            cZ((JJ => JJ + 1))
          },
          view: yJ,
          previewView: MJ
        }), "listing" === (null === fJ || void 0 === fJ ? void 0 : fJ.kind) && (0, aJ.jsx)(CJ.d, {
          className: "ShaderPackBrowsePagination",
          page: fJ.page.pageNumber,
          totalPages: fJ.page.totalPages,
          onSetPage: JJ => {
            NJ((ZJ => {
              (0, hJ.h)(ZJ, JJ)
            }))
          },
          getPageHref: function(JJ) {
            const ZJ = new URLSearchParams(lJ);
            (0, hJ.h)(ZJ, JJ);
            const cJ = ZJ.toString();
            return cJ ? `${HJ.pathname}?${cJ}` : HJ.pathname
          }
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const JJ in modules) Object.freeze(modules[JJ]);