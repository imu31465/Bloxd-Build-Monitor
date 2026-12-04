export const id = 150;
export const ids = [150];
export const modules = {
  8367: (FF, cF, IF) => {
    IF.r(cF), IF.d(cF, {
      default: () => XF
    });
    var KF = IF(83),
      sF = IF(1786),
      AF = IF(1294),
      uF = IF.n(AF),
      iF = IF(440),
      bF = IF(8377),
      oF = IF(1625),
      rF = IF(1775),
      GF = IF(5886),
      kF = IF(1714),
      QF = IF(4942),
      YF = IF(5892),
      zF = IF(1955),
      BF = IF(5881),
      JF = IF(1316),
      SF = IF(26),
      VF = IF(1756),
      tF = IF(1400),
      RF = IF(120),
      pF = IF(1393),
      fF = IF(1722),
      MF = IF(432),
      eF = IF(8373),
      DF = IF(8382),
      LF = IF(1490);

    function CF(FF) {
      let {
        pack: cF,
        view: IF,
        favourite: KF,
        notice: sF
      } = FF;
      const {
        width: AF,
        height: iF
      } = bF.w.thumb, {
        live: GF
      } = cF;
      return (0, LF.jsx)("div", {
        className: "ShaderPackCard",
        children: (0, LF.jsxs)("div", {
          className: "ShaderPackCardTile",
          children: [(0, LF.jsxs)(rF.LinkPreserveSearch, {
            to: (0, eF.S)(cF.packId),
            className: "ShaderPackCardLink",
            children: [GF && (0, LF.jsx)("img", {
              className: "ShaderPackCardImage",
              src: (0, bF.z)(tF.clientSideServerUrls.s3Url, GF, IF, "thumb"),
              width: AF,
              height: iF,
              loading: "lazy",
              alt: "",
              draggable: !1
            }), GF && (0, LF.jsx)(DF.d, {
              item: GF
            }), !GF && (0, LF.jsx)("div", {
              className: "ShaderPackCardImage ShaderPackCardImagePending",
              children: (0, LF.jsx)(oF.b, {
                name: "hourglass"
              })
            }), (0, LF.jsxs)("div", {
              className: "ShaderPackCardText",
              children: [sF && (0, LF.jsx)("div", {
                className: uF()("ShaderPackCardNotice", {
                  Warning: "warning" === sF.tone
                }),
                children: sF.text
              }), (0, LF.jsx)("div", {
                className: "ShaderPackCardName SmallTextBold",
                children: cF.name
              })]
            })]
          }), GF && (0, LF.jsxs)("div", {
            className: "ShaderPackCardStats",
            children: [(0, LF.jsxs)("div", {
              className: "ShaderPackCardUses SmallTextBold",
              children: [(0, LF.jsx)(oF.b, {
                name: "download"
              }), (0, MF.N)(GF.downloads)]
            }), KF && (0, LF.jsx)(kF.v, {
              onClick: KF.onToggle,
              isLiked: !0 === KF.isFavourite,
              isLoading: null === KF.isFavourite
            })]
          })]
        })
      })
    }
    var xF = IF(8384);

    function aF(FF) {
      let {
        results: cF,
        loading: IF,
        failed: KF,
        onRetry: sF,
        view: AF,
        previewView: iF
      } = FF;
      const {
        t: bF
      } = (0, pF.F)(), oF = (0, xF.l)(), rF = Date.now(), GF = null === cF ? 0 : "owned" === cF.kind ? cF.packs.length : cF.page.results.length;
      return (0, LF.jsxs)("div", {
        className: uF()("ShaderPackBrowseResults", {
          Loading: IF && null !== cF
        }),
        children: [IF && null === cF && (0, LF.jsx)("div", {
          className: "ShaderPackBrowseMessage",
          children: (0, LF.jsx)(fF.b, {})
        }), KF && (0, LF.jsxs)("div", {
          className: "ShaderPackBrowseMessage",
          children: [bF("shaderPackListing:loadFailed"), (0, LF.jsx)(kF.e, {
            onClick: sF,
            children: bF("general:tryAgain")
          })]
        }), "listing" === (null === cF || void 0 === cF ? void 0 : cF.kind) && GF > 0 && (0, LF.jsx)("div", {
          className: "ShaderPackBrowseGrid",
          children: cF.page.results.map((FF => (0, LF.jsx)(CF, {
            pack: {
              packId: FF.packId,
              name: FF.name,
              live: FF
            },
            view: iF,
            favourite: {
              isFavourite: oF.isFavourite(FF.packId),
              onToggle: () => {
                oF.toggle(FF.packId)
              }
            }
          }, FF.packId)))
        }), "owned" === (null === cF || void 0 === cF ? void 0 : cF.kind) && GF > 0 && (0, LF.jsx)("div", {
          className: "ShaderPackBrowseGrid",
          children: cF.packs.map((FF => {
            var cF;
            return (0, LF.jsx)(CF, {
              pack: FF,
              view: iF,
              notice: FF.owner ? (0, eF.R)(FF.owner, !(null === (cF = FF.live) || void 0 === cF || !cF.renderId), rF, bF)[0] : void 0
            }, FF.packId)
          }))
        }), null !== cF && 0 === GF && (0, LF.jsx)("div", {
          className: "ShaderPackBrowseMessage",
          children: bF(qF(AF))
        })]
      })
    }

    function qF(FF) {
      return "mine" === FF.section ? "shaderPackListing:noOwnPacks" : (0, eF.s)(FF) ? "general:noResults" : "favourites" === FF.section ? "shaderPackListing:noFavourites" : "general:noResults"
    }
    var PF = IF(8396);
    const TF = 24,
      dF = {
        favourites: "general:favourites",
        mine: "shaderPackListing:mine"
      };

    function XF() {
      var FF, cF, IF, AF;
      const {
        t: fF
      } = (0, pF.F)(), MF = (0, rF.useNavigatePreserveSearch)(), DF = (0, sF.w)(), {
        userContext: CF,
        isUserContextUpdating: qF
      } = (0, JF.e)(), [XF, yF] = (0, xF.k)(), [lF, HF] = (0, xF.i)(), OF = (0, KF.useRef)(!1), [UF, hF] = (0, GF.o)(), mF = (0, eF.D)(UF), [nF, ZF] = (0, KF.useState)(null !== (FF = mF.searchQuery) && void 0 !== FF ? FF : ""), jF = (0, KF.useRef)(null), {
        searchQuery: NF
      } = mF;
      (0, KF.useEffect)((() => {
        ZF(null !== NF && void 0 !== NF ? NF : ""), jF.current && (jF.current.value = null !== NF && void 0 !== NF ? NF : "")
      }), [NF]);
      const [wF, EF] = (0, KF.useState)(null), [gF, WF] = (0, KF.useState)(!1), [vF, Fc] = (0, KF.useState)(!1), [cc, Ic] = (0, KF.useState)(0), Kc = (0, KF.useRef)(0), sc = JSON.stringify(mF), Ac = (0, eF.l)();

      function uc() {
        null !== Ac ? (MF(Ac), SF.c.set({
          openEverythingMenuName: iF.q.SETTINGS,
          openSettingsCategory: "xY"
        })) : MF("/")
      }

      function ic(FF) {
        hF((cF => {
          (0, eF.db)(cF, {
            ...mF,
            pageNumber: 1,
            ...FF
          })
        }))
      }

      function bc() {
        const FF = nF.trim() || null;
        ic({
          searchQuery: FF,
          ...null !== FF && !OF.current && (0, eF.o)(mF) && {
            withFeatures: [],
            withoutFeatures: []
          }
        })
      }(0, BF.b)(uc), (0, xF.e)(), (0, KF.useEffect)((() => {
        if (qF) return;
        const FF = ++Kc.current,
          cF = JSON.parse(sc);
        WF(!0), Fc(!1), async function(FF) {
          if ("mine" === FF.section) return {
            kind: "owned",
            packs: await VF.d.getOwnedShaderPacks(CF)
          };
          const cF = "favourites" === FF.section,
            IF = cF && (0, eF.o)(FF),
            KF = await VF.d.getShaderPacks(CF, {
              sort: cF ? eF.f : FF.sort,
              features: IF ? [] : FF.withFeatures,
              withoutFeatures: IF ? [] : FF.withoutFeatures,
              searchQuery: FF.searchQuery,
              pageNumber: FF.pageNumber,
              pageSize: TF,
              onlyFavourites: cF,
              banned: (0, eF.r)(CF) ? (0, eF.d)(FF.banned) : void 0
            });
          return {
            kind: "listing",
            page: KF
          }
        }(cF).then((cF => {
          Kc.current === FF && EF(cF)
        })).catch((cF => {
          Kc.current === FF && (console.error("Failed to get shader packs", cF), EF(null), Fc(!0))
        })).finally((() => {
          Kc.current === FF && WF(!1)
        }))
      }), [sc, CF, qF, cc]);
      const [oc, rc] = (0, KF.useState)(null), Gc = null !== (IF = null === (AF = ("listing" === (null === wF || void 0 === wF ? void 0 : wF.kind) ? wF.page.results : (null !== (cF = null === wF || void 0 === wF ? void 0 : wF.packs) && void 0 !== cF ? cF : []).flatMap((FF => FF.live ? [FF.live] : [])))[0]) || void 0 === AF ? void 0 : AF.baselineVersion) && void 0 !== IF ? IF : null;
      (0, KF.useEffect)((() => {
        null !== Gc && rc(Gc)
      }), [Gc]);
      const kc = "mine" === mF.section,
        Qc = (0, eF.r)(CF),
        Yc = FF => {
          "explore" !== mF.section && (FF.stopPropagation(), FF.preventDefault(), ic({
            section: "explore"
          }))
        };
      return (0, LF.jsxs)("div", {
        className: "ShaderPackBrowse AnimFadeIn",
        children: [(0, LF.jsx)(kF.d, {
          onClick: uc,
          children: fF(null === Ac ? "homePage:backToGames" : "shaderPackListing:backToSettings")
        }), (0, LF.jsxs)("div", {
          className: "ShaderPackBrowseHeader",
          children: [(0, LF.jsxs)("div", {
            className: "ShaderPackBrowseHeaderRow",
            children: [(0, LF.jsx)("h1", {
              className: "VisuallyHidden",
              children: fF("shaderPackListing:title")
            }), (0, LF.jsxs)("div", {
              className: "ShaderPackBrowseTabs",
              children: [(0, LF.jsx)("div", {
                className: uF()("ShaderPackBrowseSort", {
                  Active: "explore" === mF.section
                }),
                onMouseDownCapture: Yc,
                onTouchEndCapture: Yc,
                children: (0, LF.jsx)(QF.e, {
                  options: bF.B.map((FF => ({
                    value: FF,
                    label: fF(eF.X[FF])
                  }))),
                  value: mF.sort,
                  onChange: FF => {
                    ic({
                      section: "explore",
                      sort: FF.value
                    })
                  }
                })
              }), Object.keys(dF).map((FF => (0, LF.jsx)(kF.T, {
                active: mF.section === FF,
                onClick: () => {
                  ic({
                    section: FF
                  })
                },
                children: fF(dF[FF])
              }, FF)))]
            }), !kc && (0, LF.jsx)("div", {
              className: "ShaderPackBrowseDivider"
            }), !kc && (0, LF.jsxs)("div", {
              className: "ShaderPackBrowseSearch",
              children: [(0, LF.jsx)("div", {
                className: "ShaderPackBrowseSearchIcon",
                children: (0, LF.jsx)(oF.b, {
                  name: "magnifying-glass"
                })
              }), (0, LF.jsx)(zF.b, {
                className: "ShaderPackBrowseSearchInput",
                placeholderText: fF("shaderPackListing:searchPlaceholder"),
                maxLength: bF.Q,
                defaultValue: nF,
                domRef: jF,
                onValueChange: ZF,
                onEnter: bc
              }), (0, LF.jsx)(kF.e, {
                onClick: bc,
                children: fF("general:search")
              })]
            }), !kc && (0, LF.jsxs)(kF.T, {
              className: uF()("ShaderPackBrowseFilterToggle", {
                Open: lF
              }),
              pressed: lF,
              onClick: () => {
                HF(!lF)
              },
              children: [fF("shaderPackListing:filter"), " ", (0, LF.jsx)(oF.b, {
                name: lF ? "angle-up" : "angle-down"
              })]
            }), (0, LF.jsx)("div", {
              className: "ShaderPackBrowseSpace"
            }), RF.featureFlags.settings.canUseShaderPacks && (0, LF.jsxs)(kF.m, {
              onClick: () => {
                MF(eF.W)
              },
              children: [(0, LF.jsx)(oF.b, {
                name: "upload"
              }), " ", fF("shaderPackListing:publish")]
            })]
          }), !kc && lF && (0, LF.jsxs)("div", {
            className: "ShaderPackBrowseFeatures",
            children: [eF.y.map((FF => {
              const cF = (0, eF.i)(mF, FF),
                IF = fF(eF.H[FF]);
              return (0, LF.jsx)(kF.T, {
                className: uF()("ShaderPackBrowseFeature", {
                  Without: "without" === cF
                }),
                active: "with" === cF,
                pressed: null !== cF,
                onClick: () => {
                  OF.current = !0, ic((0, eF.ab)(mF, FF))
                },
                children: (0, LF.jsxs)("span", {
                  className: "ShaderPackBrowseFeatureLabel",
                  children: [(0, LF.jsxs)("span", {
                    className: "ShaderPackBrowseFeatureReserve",
                    children: [(0, LF.jsx)(oF.b, {
                      name: "check"
                    }), " ", IF]
                  }), (0, LF.jsxs)("span", {
                    children: [null !== cF && (0, LF.jsx)(oF.b, {
                      name: "with" === cF ? "check" : "xmark"
                    }), " ", IF]
                  })]
                })
              }, FF)
            })), Qc && (0, LF.jsx)(kF.T, {
              className: uF()("ShaderPackBrowseFeature", {
                Without: "without" === mF.banned
              }),
              active: "with" === mF.banned,
              pressed: null !== mF.banned,
              onClick: () => {
                const FF = "without" === mF.banned && !OF.current && (0, eF.o)(mF);
                ic({
                  banned: (0, eF.C)(mF.banned),
                  ...FF && {
                    withFeatures: [],
                    withoutFeatures: []
                  }
                })
              },
              children: (0, LF.jsxs)("span", {
                className: "ShaderPackBrowseFeatureLabel",
                children: [(0, LF.jsxs)("span", {
                  className: "ShaderPackBrowseFeatureReserve",
                  children: [(0, LF.jsx)(oF.b, {
                    name: "check"
                  }), " BANNED"]
                }), (0, LF.jsxs)("span", {
                  children: [null !== mF.banned && (0, LF.jsx)(oF.b, {
                    name: "with" === mF.banned ? "check" : "xmark"
                  }), " BANNED"]
                })]
              })
            })]
          })]
        }), (!kc || null !== oc) && (0, LF.jsx)("div", {
          className: "ShaderPackBrowseScenes",
          children: (0, LF.jsx)(PF.e, {
            selected: XF,
            onSelect: yF,
            imageUrl: FF => null === oc ? null : (0, bF.q)(tF.clientSideServerUrls.s3Url, oc, FF, "thumb")
          })
        }), (0, LF.jsx)(aF, {
          results: wF,
          loading: gF,
          failed: vF,
          onRetry: () => {
            Ic((FF => FF + 1))
          },
          view: mF,
          previewView: XF
        }), "listing" === (null === wF || void 0 === wF ? void 0 : wF.kind) && (0, LF.jsx)(YF.e, {
          className: "ShaderPackBrowsePagination",
          page: wF.page.pageNumber,
          totalPages: wF.page.totalPages,
          onSetPage: FF => {
            hF((cF => {
              (0, GF.l)(cF, FF)
            }))
          },
          getPageHref: function(FF) {
            const cF = new URLSearchParams(UF);
            (0, GF.l)(cF, FF);
            const IF = cF.toString();
            return IF ? `${DF.pathname}?${IF}` : DF.pathname
          }
        })]
      })
    }
  },
  8382: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => iF
    });
    var KF = IF(1294),
      sF = IF.n(KF),
      AF = IF(1393),
      uF = IF(1490);

    function iF(FF) {
      let {
        item: cF,
        className: IF
      } = FF;
      const {
        t: KF
      } = (0, AF.F)();
      return null === cF.renderId || cF.previewsOutdated ? (0, uF.jsx)("div", {
        className: sF()("ShaderPackPreviewsNotice", IF),
        children: (0, uF.jsx)("span", {
          children: KF(null === cF.renderId ? "shaderPackListing:screenshotsNotGenerated" : "shaderPackListing:screenshotsNotRegenerated")
        })
      }) : null
    }
  },
  8396: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => oF
    });
    var KF = IF(1294),
      sF = IF.n(KF),
      AF = IF(8377),
      uF = IF(1393),
      iF = IF(8373),
      bF = IF(1490);

    function oF(FF) {
      let {
        selected: cF,
        onSelect: IF,
        imageUrl: KF
      } = FF;
      const {
        t: oF
      } = (0, uF.F)();
      return (0, bF.jsx)("div", {
        className: "ShaderPackViewPicker",
        children: AF.L.map((FF => {
          const AF = KF(FF);
          return (0, bF.jsxs)("button", {
            type: "button",
            "aria-pressed": FF === cF,
            className: sF()("ShaderPackViewOption", {
              Selected: FF === cF
            }),
            onClick: () => {
              IF(FF)
            },
            children: [null !== AF && (0, bF.jsx)("img", {
              src: AF,
              alt: "",
              loading: "lazy",
              draggable: !1
            }), (0, bF.jsx)("span", {
              className: "SmallTextBold",
              children: oF(iF.Y[FF])
            })]
          }, FF)
        }))
      })
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);