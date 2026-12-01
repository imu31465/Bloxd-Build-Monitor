export const id = 149;
export const ids = [149];
export const modules = {
  7904: (FF, jF, pF) => {
    pF.r(jF), pF.d(jF, {
      default: () => VF
    });
    var HF = pF(51),
      oF = pF(1742),
      vF = pF(1233),
      WF = pF.n(vF),
      tF = pF(344),
      KF = pF(7917),
      zF = pF(1550),
      CF = pF(1730),
      qF = pF(5716),
      gF = pF(1665),
      iF = pF(4638),
      lF = pF(5723),
      sF = pF(1920),
      ZF = pF(5710),
      yF = pF(1247),
      JF = pF(20),
      RF = pF(1712),
      DF = pF(1324),
      hF = pF(84),
      bF = pF(1314),
      OF = pF(1545),
      YF = pF(1348),
      XF = pF(7911),
      QF = pF(7919),
      mF = pF(1429);

    function IF(FF) {
      let {
        pack: jF,
        view: pF,
        favourite: HF,
        notice: oF
      } = FF;
      const {
        width: vF,
        height: tF
      } = KF.t.thumb, {
        live: qF
      } = jF;
      return (0, mF.jsx)("div", {
        className: "ShaderPackCard",
        children: (0, mF.jsxs)("div", {
          className: "ShaderPackCardTile",
          children: [(0, mF.jsxs)(CF.LinkPreserveSearch, {
            to: (0, XF.U)(jF.packId),
            className: "ShaderPackCardLink",
            children: [qF && (0, mF.jsx)("img", {
              className: "ShaderPackCardImage",
              src: (0, KF.v)(DF.clientSideServerUrls.s3Url, qF, pF, "thumb"),
              width: vF,
              height: tF,
              loading: "lazy",
              alt: "",
              draggable: !1
            }), qF && (0, mF.jsx)(QF.c, {
              item: qF
            }), !qF && (0, mF.jsx)("div", {
              className: "ShaderPackCardImage ShaderPackCardImagePending",
              children: (0, mF.jsx)(zF.e, {
                name: "hourglass"
              })
            }), (0, mF.jsxs)("div", {
              className: "ShaderPackCardText",
              children: [oF && (0, mF.jsx)("div", {
                className: WF()("ShaderPackCardNotice", {
                  Warning: "warning" === oF.tone
                }),
                children: oF.text
              }), (0, mF.jsx)("div", {
                className: "ShaderPackCardName SmallTextBold",
                children: jF.name
              })]
            })]
          }), qF && (0, mF.jsxs)("div", {
            className: "ShaderPackCardStats",
            children: [(0, mF.jsxs)("div", {
              className: "ShaderPackCardUses SmallTextBold",
              children: [(0, mF.jsx)(zF.e, {
                name: "download"
              }), (0, YF.R)(qF.downloads)]
            }), HF && (0, mF.jsx)(gF.r, {
              onClick: HF.onToggle,
              isLiked: !0 === HF.isFavourite,
              isLoading: null === HF.isFavourite
            })]
          })]
        })
      })
    }
    var MF = pF(7925);

    function TF(FF) {
      let {
        results: jF,
        loading: pF,
        failed: HF,
        onRetry: oF,
        view: vF,
        previewView: tF
      } = FF;
      const {
        t: KF
      } = (0, bF.C)(), zF = (0, MF.p)(), CF = Date.now(), qF = null === jF ? 0 : "owned" === jF.kind ? jF.packs.length : jF.page.results.length;
      return (0, mF.jsxs)("div", {
        className: WF()("ShaderPackBrowseResults", {
          Loading: pF && null !== jF
        }),
        children: [pF && null === jF && (0, mF.jsx)("div", {
          className: "ShaderPackBrowseMessage",
          children: (0, mF.jsx)(OF.b, {})
        }), HF && (0, mF.jsxs)("div", {
          className: "ShaderPackBrowseMessage",
          children: [KF("shaderPackListing:loadFailed"), (0, mF.jsx)(gF.f, {
            onClick: oF,
            children: KF("general:tryAgain")
          })]
        }), "listing" === (null === jF || void 0 === jF ? void 0 : jF.kind) && qF > 0 && (0, mF.jsx)("div", {
          className: "ShaderPackBrowseGrid",
          children: jF.page.results.map((FF => (0, mF.jsx)(IF, {
            pack: {
              packId: FF.packId,
              name: FF.name,
              live: FF
            },
            view: tF,
            favourite: {
              isFavourite: zF.isFavourite(FF.packId),
              onToggle: () => {
                zF.toggle(FF.packId)
              }
            }
          }, FF.packId)))
        }), "owned" === (null === jF || void 0 === jF ? void 0 : jF.kind) && qF > 0 && (0, mF.jsx)("div", {
          className: "ShaderPackBrowseGrid",
          children: jF.packs.map((FF => {
            var jF;
            return (0, mF.jsx)(IF, {
              pack: FF,
              view: tF,
              notice: FF.owner ? (0, XF.S)(FF.owner, !(null === (jF = FF.live) || void 0 === jF || !jF.renderId), CF, KF)[0] : void 0
            }, FF.packId)
          }))
        }), null !== jF && 0 === qF && (0, mF.jsx)("div", {
          className: "ShaderPackBrowseMessage",
          children: KF(LF(vF))
        })]
      })
    }

    function LF(FF) {
      return "mine" === FF.section ? "shaderPackListing:noOwnPacks" : (0, XF.q)(FF) ? "general:noResults" : "favourites" === FF.section ? "shaderPackListing:noFavourites" : "general:noResults"
    }
    var xF = pF(7931);
    const fF = 24,
      aF = {
        favourites: "general:favourites",
        mine: "shaderPackListing:mine"
      };

    function VF() {
      var FF, jF, pF, vF;
      const {
        t: OF
      } = (0, bF.C)(), YF = (0, CF.useNavigatePreserveSearch)(), QF = (0, oF.q)(), {
        userContext: IF,
        isUserContextUpdating: LF
      } = (0, yF.c)(), [VF, EF] = (0, MF.l)(), [dF, nF] = (0, MF.i)(), BF = (0, HF.useRef)(!1), [AF, UF] = (0, qF.l)(), eF = (0, XF.A)(AF), [GF, SF] = (0, HF.useState)(null !== (FF = eF.searchQuery) && void 0 !== FF ? FF : ""), wF = (0, HF.useRef)(null), {
        searchQuery: cF
      } = eF;
      (0, HF.useEffect)((() => {
        SF(null !== cF && void 0 !== cF ? cF : ""), wF.current && (wF.current.value = null !== cF && void 0 !== cF ? cF : "")
      }), [cF]);
      const [uF, rF] = (0, HF.useState)(null), [kF, PF] = (0, HF.useState)(!1), [NF, Fj] = (0, HF.useState)(!1), [jj, pj] = (0, HF.useState)(0), Hj = (0, HF.useRef)(0), oj = JSON.stringify(eF), vj = (0, XF.k)();

      function Wj() {
        null !== vj ? (YF(vj), JF.e.set({
          openEverythingMenuName: tF.q.SETTINGS,
          openSettingsCategory: "Yl"
        })) : YF("/")
      }

      function tj(FF) {
        UF((jF => {
          (0, XF.kb)(jF, {
            ...eF,
            pageNumber: 1,
            ...FF
          })
        }))
      }

      function Kj() {
        const FF = GF.trim() || null;
        tj({
          searchQuery: FF,
          ...null !== FF && !BF.current && (0, XF.n)(eF) && {
            withFeatures: [],
            withoutFeatures: []
          }
        })
      }(0, ZF.b)(Wj), (0, MF.e)(), (0, HF.useEffect)((() => {
        if (LF) return;
        const FF = ++Hj.current,
          jF = JSON.parse(oj);
        PF(!0), Fj(!1), async function(FF) {
          if ("mine" === FF.section) return {
            kind: "owned",
            packs: await RF.e.getOwnedShaderPacks(IF)
          };
          const jF = "favourites" === FF.section,
            pF = jF && (0, XF.n)(FF),
            HF = await RF.e.getShaderPacks(IF, {
              sort: jF ? XF.h : FF.sort,
              features: pF ? [] : FF.withFeatures,
              withoutFeatures: pF ? [] : FF.withoutFeatures,
              searchQuery: FF.searchQuery,
              pageNumber: FF.pageNumber,
              pageSize: fF,
              onlyFavourites: jF,
              banned: (0, XF.p)(IF) ? (0, XF.d)(FF.banned) : void 0
            });
          return {
            kind: "listing",
            page: HF
          }
        }(jF).then((jF => {
          Hj.current === FF && rF(jF)
        })).catch((jF => {
          Hj.current === FF && (console.error("Failed to get shader packs", jF), rF(null), Fj(!0))
        })).finally((() => {
          Hj.current === FF && PF(!1)
        }))
      }), [oj, IF, LF, jj]);
      const [zj, Cj] = (0, HF.useState)(null), qj = null !== (pF = null === (vF = ("listing" === (null === uF || void 0 === uF ? void 0 : uF.kind) ? uF.page.results : (null !== (jF = null === uF || void 0 === uF ? void 0 : uF.packs) && void 0 !== jF ? jF : []).flatMap((FF => FF.live ? [FF.live] : [])))[0]) || void 0 === vF ? void 0 : vF.baselineVersion) && void 0 !== pF ? pF : null;
      (0, HF.useEffect)((() => {
        null !== qj && Cj(qj)
      }), [qj]);
      const gj = "mine" === eF.section,
        ij = (0, XF.p)(IF),
        lj = FF => {
          "explore" !== eF.section && (FF.stopPropagation(), FF.preventDefault(), tj({
            section: "explore"
          }))
        };
      return (0, mF.jsxs)("div", {
        className: "ShaderPackBrowse AnimFadeIn",
        children: [(0, mF.jsx)(gF.c, {
          onClick: Wj,
          children: OF(null === vj ? "homePage:backToGames" : "shaderPackListing:backToSettings")
        }), (0, mF.jsxs)("div", {
          className: "ShaderPackBrowseHeader",
          children: [(0, mF.jsxs)("div", {
            className: "ShaderPackBrowseHeaderRow",
            children: [(0, mF.jsx)("h1", {
              className: "VisuallyHidden",
              children: OF("shaderPackListing:title")
            }), (0, mF.jsxs)("div", {
              className: "ShaderPackBrowseTabs",
              children: [(0, mF.jsx)("div", {
                className: WF()("ShaderPackBrowseSort", {
                  Active: "explore" === eF.section
                }),
                onMouseDownCapture: lj,
                onTouchEndCapture: lj,
                children: (0, mF.jsx)(iF.e, {
                  options: KF.x.map((FF => ({
                    value: FF,
                    label: OF(XF.$[FF])
                  }))),
                  value: eF.sort,
                  onChange: FF => {
                    tj({
                      section: "explore",
                      sort: FF.value
                    })
                  }
                })
              }), Object.keys(aF).map((FF => (0, mF.jsx)(gF.O, {
                active: eF.section === FF,
                onClick: () => {
                  tj({
                    section: FF
                  })
                },
                children: OF(aF[FF])
              }, FF)))]
            }), !gj && (0, mF.jsx)("div", {
              className: "ShaderPackBrowseDivider"
            }), !gj && (0, mF.jsxs)("div", {
              className: "ShaderPackBrowseSearch",
              children: [(0, mF.jsx)("div", {
                className: "ShaderPackBrowseSearchIcon",
                children: (0, mF.jsx)(zF.e, {
                  name: "magnifying-glass"
                })
              }), (0, mF.jsx)(sF.e, {
                className: "ShaderPackBrowseSearchInput",
                placeholderText: OF("shaderPackListing:searchPlaceholder"),
                maxLength: KF.L,
                defaultValue: GF,
                domRef: wF,
                onValueChange: SF,
                onEnter: Kj
              }), (0, mF.jsx)(gF.f, {
                onClick: Kj,
                children: OF("general:search")
              })]
            }), !gj && (0, mF.jsxs)(gF.O, {
              className: WF()("ShaderPackBrowseFilterToggle", {
                Open: dF
              }),
              pressed: dF,
              onClick: () => {
                nF(!dF)
              },
              children: [OF("shaderPackListing:filter"), " ", (0, mF.jsx)(zF.e, {
                name: dF ? "angle-up" : "angle-down"
              })]
            }), (0, mF.jsx)("div", {
              className: "ShaderPackBrowseSpace"
            }), hF.featureFlags.settings.canUseShaderPacks && (0, mF.jsxs)(gF.l, {
              onClick: () => {
                YF(XF.X)
              },
              children: [(0, mF.jsx)(zF.e, {
                name: "upload"
              }), " ", OF("shaderPackListing:publish")]
            })]
          }), !gj && dF && (0, mF.jsxs)("div", {
            className: "ShaderPackBrowseFeatures",
            children: [XF.w.map((FF => {
              const jF = (0, XF.i)(eF, FF),
                pF = OF(XF.J[FF]);
              return (0, mF.jsx)(gF.O, {
                className: WF()("ShaderPackBrowseFeature", {
                  Without: "without" === jF
                }),
                active: "with" === jF,
                pressed: null !== jF,
                onClick: () => {
                  BF.current = !0, tj((0, XF.hb)(eF, FF))
                },
                children: (0, mF.jsxs)("span", {
                  className: "ShaderPackBrowseFeatureLabel",
                  children: [(0, mF.jsxs)("span", {
                    className: "ShaderPackBrowseFeatureReserve",
                    children: [(0, mF.jsx)(zF.e, {
                      name: "check"
                    }), " ", pF]
                  }), (0, mF.jsxs)("span", {
                    children: [null !== jF && (0, mF.jsx)(zF.e, {
                      name: "with" === jF ? "check" : "xmark"
                    }), " ", pF]
                  })]
                })
              }, FF)
            })), ij && (0, mF.jsx)(gF.O, {
              className: WF()("ShaderPackBrowseFeature", {
                Without: "without" === eF.banned
              }),
              active: "with" === eF.banned,
              pressed: null !== eF.banned,
              onClick: () => {
                const FF = "without" === eF.banned && !BF.current && (0, XF.n)(eF);
                tj({
                  banned: (0, XF.z)(eF.banned),
                  ...FF && {
                    withFeatures: [],
                    withoutFeatures: []
                  }
                })
              },
              children: (0, mF.jsxs)("span", {
                className: "ShaderPackBrowseFeatureLabel",
                children: [(0, mF.jsxs)("span", {
                  className: "ShaderPackBrowseFeatureReserve",
                  children: [(0, mF.jsx)(zF.e, {
                    name: "check"
                  }), " BANNED"]
                }), (0, mF.jsxs)("span", {
                  children: [null !== eF.banned && (0, mF.jsx)(zF.e, {
                    name: "with" === eF.banned ? "check" : "xmark"
                  }), " BANNED"]
                })]
              })
            })]
          })]
        }), (!gj || null !== zj) && (0, mF.jsx)("div", {
          className: "ShaderPackBrowseScenes",
          children: (0, mF.jsx)(xF.b, {
            selected: VF,
            onSelect: EF,
            imageUrl: FF => null === zj ? null : (0, KF.q)(DF.clientSideServerUrls.s3Url, zj, FF, "thumb")
          })
        }), (0, mF.jsx)(TF, {
          results: uF,
          loading: kF,
          failed: NF,
          onRetry: () => {
            pj((FF => FF + 1))
          },
          view: eF,
          previewView: VF
        }), "listing" === (null === uF || void 0 === uF ? void 0 : uF.kind) && (0, mF.jsx)(lF.c, {
          className: "ShaderPackBrowsePagination",
          page: uF.page.pageNumber,
          totalPages: uF.page.totalPages,
          onSetPage: FF => {
            UF((jF => {
              (0, qF.k)(jF, FF)
            }))
          },
          getPageHref: function(FF) {
            const jF = new URLSearchParams(AF);
            (0, qF.k)(jF, FF);
            const pF = jF.toString();
            return pF ? `${QF.pathname}?${pF}` : QF.pathname
          }
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);