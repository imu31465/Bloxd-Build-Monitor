export const id = 146;
export const ids = [146];
export const modules = {
  7785: (CC, DC, lC) => {
    lC.r(DC), lC.d(DC, {
      default: () => eC
    });
    var oC = lC(81),
      aC = lC(1767),
      PC = lC(1214),
      AC = lC.n(PC),
      KC = lC(368),
      LC = lC(7801),
      vC = lC(1581),
      bC = lC(1763),
      cC = lC(5614),
      hC = lC(1700),
      kC = lC(4563),
      QC = lC(5622),
      rC = lC(1929),
      yC = lC(5609),
      iC = lC(1228),
      XC = lC(22),
      RC = lC(1750),
      EC = lC(1321),
      xC = lC(125),
      nC = lC(1312),
      wC = lC(1572),
      uC = lC(1355),
      jC = lC(7792),
      SC = lC(7803),
      BC = lC(1431);

    function sC(CC) {
      let {
        pack: DC,
        view: lC,
        favourite: oC,
        notice: aC
      } = CC;
      const {
        width: PC,
        height: KC
      } = LC.t.thumb, {
        live: cC
      } = DC;
      return (0, BC.jsx)("div", {
        className: "ShaderPackCard",
        children: (0, BC.jsxs)("div", {
          className: "ShaderPackCardTile",
          children: [(0, BC.jsxs)(bC.LinkPreserveSearch, {
            to: (0, jC.U)(DC.packId),
            className: "ShaderPackCardLink",
            children: [cC && (0, BC.jsx)("img", {
              className: "ShaderPackCardImage",
              src: (0, LC.v)(EC.clientSideServerUrls.s3Url, cC, lC, "thumb"),
              width: PC,
              height: KC,
              loading: "lazy",
              alt: "",
              draggable: !1
            }), cC && (0, BC.jsx)(SC.e, {
              item: cC
            }), !cC && (0, BC.jsx)("div", {
              className: "ShaderPackCardImage ShaderPackCardImagePending",
              children: (0, BC.jsx)(vC.b, {
                name: "hourglass"
              })
            }), (0, BC.jsxs)("div", {
              className: "ShaderPackCardText",
              children: [aC && (0, BC.jsx)("div", {
                className: AC()("ShaderPackCardNotice", {
                  Warning: "warning" === aC.tone
                }),
                children: aC.text
              }), (0, BC.jsx)("div", {
                className: "ShaderPackCardName SmallTextBold",
                children: DC.name
              })]
            })]
          }), cC && (0, BC.jsxs)("div", {
            className: "ShaderPackCardStats",
            children: [(0, BC.jsxs)("div", {
              className: "ShaderPackCardUses SmallTextBold",
              children: [(0, BC.jsx)(vC.b, {
                name: "download"
              }), (0, uC.I)(cC.downloads)]
            }), oC && (0, BC.jsx)(hC.t, {
              onClick: oC.onToggle,
              isLiked: !0 === oC.isFavourite,
              isLoading: null === oC.isFavourite
            })]
          })]
        })
      })
    }
    var ZC = lC(7808);

    function UC(CC) {
      let {
        results: DC,
        loading: lC,
        failed: oC,
        onRetry: aC,
        view: PC,
        previewView: KC
      } = CC;
      const {
        t: LC
      } = (0, nC.E)(), vC = (0, ZC.j)(), bC = Date.now(), cC = null === DC ? 0 : "owned" === DC.kind ? DC.packs.length : DC.page.results.length;
      return (0, BC.jsxs)("div", {
        className: AC()("ShaderPackBrowseResults", {
          Loading: lC && null !== DC
        }),
        children: [lC && null === DC && (0, BC.jsx)("div", {
          className: "ShaderPackBrowseMessage",
          children: (0, BC.jsx)(wC.e, {})
        }), oC && (0, BC.jsxs)("div", {
          className: "ShaderPackBrowseMessage",
          children: [LC("shaderPackListing:loadFailed"), (0, BC.jsx)(hC.f, {
            onClick: aC,
            children: LC("general:tryAgain")
          })]
        }), "listing" === (null === DC || void 0 === DC ? void 0 : DC.kind) && cC > 0 && (0, BC.jsx)("div", {
          className: "ShaderPackBrowseGrid",
          children: DC.page.results.map((CC => (0, BC.jsx)(sC, {
            pack: {
              packId: CC.packId,
              name: CC.name,
              live: CC
            },
            view: KC,
            favourite: {
              isFavourite: vC.isFavourite(CC.packId),
              onToggle: () => {
                vC.toggle(CC.packId)
              }
            }
          }, CC.packId)))
        }), "owned" === (null === DC || void 0 === DC ? void 0 : DC.kind) && cC > 0 && (0, BC.jsx)("div", {
          className: "ShaderPackBrowseGrid",
          children: DC.packs.map((CC => {
            var DC;
            return (0, BC.jsx)(sC, {
              pack: CC,
              view: KC,
              notice: CC.owner ? (0, jC.T)(CC.owner, !(null === (DC = CC.live) || void 0 === DC || !DC.renderId), bC, LC)[0] : void 0
            }, CC.packId)
          }))
        }), null !== DC && 0 === cC && (0, BC.jsx)("div", {
          className: "ShaderPackBrowseMessage",
          children: LC(TC(PC))
        })]
      })
    }

    function TC(CC) {
      return "mine" === CC.section ? "shaderPackListing:noOwnPacks" : (0, jC.t)(CC) ? "general:noResults" : "favourites" === CC.section ? "shaderPackListing:noFavourites" : "general:noResults"
    }
    var dC = lC(7819);
    const MC = 24,
      IC = {
        favourites: "general:favourites",
        mine: "shaderPackListing:mine"
      };

    function eC() {
      var CC, DC, lC, PC;
      const {
        t: wC
      } = (0, nC.E)(), uC = (0, bC.useNavigatePreserveSearch)(), SC = (0, aC.r)(), {
        userContext: sC,
        isUserContextUpdating: TC
      } = (0, iC.b)(), [eC, qC] = (0, ZC.i)(), [tC, FC] = (0, ZC.f)(), JC = (0, oC.useRef)(!1), [OC, VC] = (0, cC.m)(), HC = (0, jC.D)(OC), [WC, mC] = (0, oC.useState)(null !== (CC = HC.searchQuery) && void 0 !== CC ? CC : ""), fC = (0, oC.useRef)(null), {
        searchQuery: GC
      } = HC;
      (0, oC.useEffect)((() => {
        mC(null !== GC && void 0 !== GC ? GC : ""), fC.current && (fC.current.value = null !== GC && void 0 !== GC ? GC : "")
      }), [GC]);
      const [gC, zC] = (0, oC.useState)(null), [YC, NC] = (0, oC.useState)(!1), [pC, CD] = (0, oC.useState)(!1), [DD, lD] = (0, oC.useState)(0), oD = (0, oC.useRef)(0), aD = JSON.stringify(HC), PD = (0, jC.j)();

      function AD() {
        null !== PD ? (uC(PD), XC.e.set({
          openEverythingMenuName: KC.n.SETTINGS,
          openSettingsCategory: "yQ"
        })) : uC("/")
      }

      function KD(CC) {
        VC((DC => {
          (0, jC.ib)(DC, {
            ...HC,
            pageNumber: 1,
            ...CC
          })
        }))
      }

      function LD() {
        const CC = WC.trim() || null;
        KD({
          searchQuery: CC,
          ...null !== CC && !JC.current && (0, jC.n)(HC) && {
            withFeatures: [],
            withoutFeatures: []
          }
        })
      }(0, yC.e)(AD), (0, ZC.e)(), (0, oC.useEffect)((() => {
        if (TC) return;
        const CC = ++oD.current,
          DC = JSON.parse(aD);
        NC(!0), CD(!1), async function(CC) {
          if ("mine" === CC.section) return {
            kind: "owned",
            packs: await RC.e.getOwnedShaderPacks(sC)
          };
          const DC = "favourites" === CC.section,
            lC = DC && (0, jC.n)(CC),
            oC = await RC.e.getShaderPacks(sC, {
              sort: DC ? jC.e : CC.sort,
              features: lC ? [] : CC.withFeatures,
              withoutFeatures: lC ? [] : CC.withoutFeatures,
              searchQuery: CC.searchQuery,
              pageNumber: CC.pageNumber,
              pageSize: MC,
              onlyFavourites: DC,
              banned: (0, jC.r)(sC) ? (0, jC.d)(CC.banned) : void 0
            });
          return {
            kind: "listing",
            page: oC
          }
        }(DC).then((DC => {
          oD.current === CC && zC(DC)
        })).catch((DC => {
          oD.current === CC && (console.error("Failed to get shader packs", DC), zC(null), CD(!0))
        })).finally((() => {
          oD.current === CC && NC(!1)
        }))
      }), [aD, sC, TC, DD]);
      const [vD, bD] = (0, oC.useState)(null), cD = null !== (lC = null === (PC = ("listing" === (null === gC || void 0 === gC ? void 0 : gC.kind) ? gC.page.results : (null !== (DC = null === gC || void 0 === gC ? void 0 : gC.packs) && void 0 !== DC ? DC : []).flatMap((CC => CC.live ? [CC.live] : [])))[0]) || void 0 === PC ? void 0 : PC.baselineVersion) && void 0 !== lC ? lC : null;
      (0, oC.useEffect)((() => {
        null !== cD && bD(cD)
      }), [cD]);
      const hD = "mine" === HC.section,
        kD = (0, jC.r)(sC),
        QD = CC => {
          "explore" !== HC.section && (CC.stopPropagation(), CC.preventDefault(), KD({
            section: "explore"
          }))
        };
      return (0, BC.jsxs)("div", {
        className: "ShaderPackBrowse AnimFadeIn",
        children: [(0, BC.jsx)(hC.c, {
          onClick: AD,
          children: wC(null === PD ? "homePage:backToGames" : "shaderPackListing:backToSettings")
        }), (0, BC.jsxs)("div", {
          className: "ShaderPackBrowseHeader",
          children: [(0, BC.jsxs)("div", {
            className: "ShaderPackBrowseHeaderRow",
            children: [(0, BC.jsx)("h1", {
              className: "VisuallyHidden",
              children: wC("shaderPackListing:title")
            }), (0, BC.jsxs)("div", {
              className: "ShaderPackBrowseTabs",
              children: [(0, BC.jsx)("div", {
                className: AC()("ShaderPackBrowseSort", {
                  Active: "explore" === HC.section
                }),
                onMouseDownCapture: QD,
                onTouchEndCapture: QD,
                children: (0, BC.jsx)(kC.b, {
                  options: LC.z.map((CC => ({
                    value: CC,
                    label: wC(jC.ab[CC])
                  }))),
                  value: HC.sort,
                  onChange: CC => {
                    KD({
                      section: "explore",
                      sort: CC.value
                    })
                  }
                })
              }), Object.keys(IC).map((CC => (0, BC.jsx)(hC.P, {
                active: HC.section === CC,
                onClick: () => {
                  KD({
                    section: CC
                  })
                },
                children: wC(IC[CC])
              }, CC)))]
            }), !hD && (0, BC.jsx)("div", {
              className: "ShaderPackBrowseDivider"
            }), !hD && (0, BC.jsxs)("div", {
              className: "ShaderPackBrowseSearch",
              children: [(0, BC.jsx)("div", {
                className: "ShaderPackBrowseSearchIcon",
                children: (0, BC.jsx)(vC.b, {
                  name: "magnifying-glass"
                })
              }), (0, BC.jsx)(rC.c, {
                className: "ShaderPackBrowseSearchInput",
                placeholderText: wC("shaderPackListing:searchPlaceholder"),
                maxLength: LC.J,
                defaultValue: WC,
                domRef: fC,
                onValueChange: mC,
                onEnter: LD
              }), (0, BC.jsx)(hC.f, {
                onClick: LD,
                children: wC("general:search")
              })]
            }), !hD && (0, BC.jsxs)(hC.P, {
              className: AC()("ShaderPackBrowseFilterToggle", {
                Open: tC
              }),
              pressed: tC,
              onClick: () => {
                FC(!tC)
              },
              children: [wC("shaderPackListing:filter"), " ", (0, BC.jsx)(vC.b, {
                name: tC ? "angle-up" : "angle-down"
              })]
            }), (0, BC.jsx)("div", {
              className: "ShaderPackBrowseSpace"
            }), xC.featureFlags.settings.canUseShaderPacks && (0, BC.jsxs)(hC.k, {
              onClick: () => {
                uC(jC.Y)
              },
              children: [(0, BC.jsx)(vC.b, {
                name: "upload"
              }), " ", wC("shaderPackListing:publish")]
            })]
          }), !hD && tC && (0, BC.jsxs)("div", {
            className: "ShaderPackBrowseFeatures",
            children: [jC.A.map((CC => {
              const DC = (0, jC.g)(HC, CC),
                lC = wC(jC.I[CC]);
              return (0, BC.jsx)(hC.P, {
                className: AC()("ShaderPackBrowseFeature", {
                  Without: "without" === DC
                }),
                active: "with" === DC,
                pressed: null !== DC,
                onClick: () => {
                  JC.current = !0, KD((0, jC.gb)(HC, CC))
                },
                children: (0, BC.jsxs)("span", {
                  className: "ShaderPackBrowseFeatureLabel",
                  children: [(0, BC.jsxs)("span", {
                    className: "ShaderPackBrowseFeatureReserve",
                    children: [(0, BC.jsx)(vC.b, {
                      name: "check"
                    }), " ", lC]
                  }), (0, BC.jsxs)("span", {
                    children: [null !== DC && (0, BC.jsx)(vC.b, {
                      name: "with" === DC ? "check" : "xmark"
                    }), " ", lC]
                  })]
                })
              }, CC)
            })), kD && (0, BC.jsx)(hC.P, {
              className: AC()("ShaderPackBrowseFeature", {
                Without: "without" === HC.banned
              }),
              active: "with" === HC.banned,
              pressed: null !== HC.banned,
              onClick: () => {
                const CC = "without" === HC.banned && !JC.current && (0, jC.n)(HC);
                KD({
                  banned: (0, jC.B)(HC.banned),
                  ...CC && {
                    withFeatures: [],
                    withoutFeatures: []
                  }
                })
              },
              children: (0, BC.jsxs)("span", {
                className: "ShaderPackBrowseFeatureLabel",
                children: [(0, BC.jsxs)("span", {
                  className: "ShaderPackBrowseFeatureReserve",
                  children: [(0, BC.jsx)(vC.b, {
                    name: "check"
                  }), " BANNED"]
                }), (0, BC.jsxs)("span", {
                  children: [null !== HC.banned && (0, BC.jsx)(vC.b, {
                    name: "with" === HC.banned ? "check" : "xmark"
                  }), " BANNED"]
                })]
              })
            })]
          })]
        }), (!hD || null !== vD) && (0, BC.jsx)("div", {
          className: "ShaderPackBrowseScenes",
          children: (0, BC.jsx)(dC.c, {
            selected: eC,
            onSelect: qC,
            imageUrl: CC => null === vD ? null : (0, LC.q)(EC.clientSideServerUrls.s3Url, vD, CC, "thumb")
          })
        }), (0, BC.jsx)(UC, {
          results: gC,
          loading: YC,
          failed: pC,
          onRetry: () => {
            lD((CC => CC + 1))
          },
          view: HC,
          previewView: eC
        }), "listing" === (null === gC || void 0 === gC ? void 0 : gC.kind) && (0, BC.jsx)(QC.b, {
          className: "ShaderPackBrowsePagination",
          page: gC.page.pageNumber,
          totalPages: gC.page.totalPages,
          onSetPage: CC => {
            VC((DC => {
              (0, cC.l)(DC, CC)
            }))
          },
          getPageHref: function(CC) {
            const DC = new URLSearchParams(OC);
            (0, cC.l)(DC, CC);
            const lC = DC.toString();
            return lC ? `${SC.pathname}?${lC}` : SC.pathname
          }
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);