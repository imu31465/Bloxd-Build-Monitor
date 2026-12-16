export const id = 184;
export const ids = [184];
export const modules = {
  9814: (II, JI, iI) => {
    iI.r(JI), iI.d(JI, {
      default: () => sI
    });
    var pI = iI(66),
      rI = iI(2089),
      mI = iI(1427),
      EI = iI.n(mI),
      gI = iI(453),
      wI = iI(7943),
      MI = iI(1908),
      uI = iI(2083),
      xI = iI(7121),
      kI = iI(2008),
      eI = iI(6638),
      PI = iI(5349),
      DI = iI(7125),
      LI = iI(2346),
      XI = iI(7113),
      HI = iI(1481),
      qI = iI(1429),
      hI = iI(2066),
      ZI = iI(1574),
      KI = iI(114),
      yI = iI(1566),
      cI = iI(2021),
      nI = iI(441),
      CI = iI(7938),
      FI = iI(9819),
      NI = iI(1639),
      AI = iI(1453);

    function VI(II) {
      let {
        pack: JI,
        view: iI,
        favourite: pI,
        notice: rI
      } = II;
      const {
        width: mI,
        height: gI
      } = wI.u.thumb, {
        live: xI
      } = JI;
      return (0, AI.jsx)("div", {
        className: "ShaderPackCard",
        children: (0, AI.jsx)(NI.d, {
          level: 3,
          size: "medium",
          interactive: !0,
          surface: "raised",
          className: "ShaderPackCardTile",
          children: (0, AI.jsxs)("div", {
            className: "ShaderPackCardClip",
            children: [(0, AI.jsxs)(uI.LinkPreserveSearch, {
              to: (0, CI.bb)(JI.packId),
              className: "ShaderPackCardLink",
              children: [xI && (0, AI.jsx)("img", {
                className: "ShaderPackCardImage",
                src: (0, wI.y)(ZI.clientSideServerUrls.s3Url, xI, iI, "thumb"),
                width: mI,
                height: gI,
                loading: "lazy",
                alt: "",
                draggable: !1
              }), xI && (0, AI.jsx)(FI.e, {
                item: xI
              }), !xI && (0, AI.jsx)("div", {
                className: "ShaderPackCardImage ShaderPackCardImagePending",
                children: (0, AI.jsx)(MI.d, {
                  name: "hourglass"
                })
              }), (0, AI.jsxs)("div", {
                className: "ShaderPackCardText",
                children: [rI && (0, AI.jsx)("div", {
                  className: EI()("ShaderPackCardNotice", {
                    Warning: "warning" === rI.tone
                  }),
                  children: rI.text
                }), (0, AI.jsx)("div", {
                  className: "ShaderPackCardName SmallTextBold",
                  children: JI.name
                })]
              })]
            }), xI && (0, AI.jsxs)("div", {
              className: "ShaderPackCardStats",
              children: [(0, AI.jsxs)("div", {
                className: "ShaderPackCardUses SmallTextBold",
                children: [(0, AI.jsx)(MI.d, {
                  name: "download"
                }), (0, nI.A)(xI.downloads)]
              }), pI && (0, AI.jsx)(kI.B, {
                onClick: pI.onToggle,
                isLiked: !0 === pI.isFavourite,
                isLoading: null === pI.isFavourite
              })]
            })]
          })
        })
      })
    }
    var bI = iI(9824);

    function WI(II) {
      let {
        results: JI,
        loading: iI,
        failed: pI,
        onRetry: rI,
        view: mI,
        previewView: gI
      } = II;
      const {
        t: wI
      } = (0, yI.D)(), MI = (0, bI.n)(), uI = Date.now(), xI = null === JI ? 0 : "owned" === JI.kind ? JI.packs.length : JI.page.results.length;
      return (0, AI.jsxs)("div", {
        className: EI()("ShaderPackBrowseResults", {
          Loading: iI && null !== JI
        }),
        children: [iI && null === JI && (0, AI.jsx)("div", {
          className: "ShaderPackBrowseMessage",
          children: (0, AI.jsx)(cI.d, {})
        }), pI && (0, AI.jsxs)("div", {
          className: "ShaderPackBrowseMessage",
          children: [wI("shaderPackListing:loadFailed"), (0, AI.jsx)(kI.g, {
            onClick: rI,
            children: wI("general:tryAgain")
          })]
        }), "listing" === (null === JI || void 0 === JI ? void 0 : JI.kind) && xI > 0 && (0, AI.jsx)("div", {
          className: "ShaderPackBrowseGrid",
          children: JI.page.results.map((II => (0, AI.jsx)(VI, {
            pack: {
              packId: II.packId,
              name: II.name,
              live: II
            },
            view: gI,
            favourite: {
              isFavourite: MI.isFavourite(II.packId),
              onToggle: () => {
                MI.toggle(II.packId)
              }
            }
          }, II.packId)))
        }), "owned" === (null === JI || void 0 === JI ? void 0 : JI.kind) && xI > 0 && (0, AI.jsx)("div", {
          className: "ShaderPackBrowseGrid",
          children: JI.packs.map((II => {
            var JI;
            return (0, AI.jsx)(VI, {
              pack: II,
              view: gI,
              notice: II.owner ? (0, CI._)(II.owner, !(null === (JI = II.live) || void 0 === JI || !JI.renderId), uI, wI)[0] : void 0
            }, II.packId)
          }))
        }), null !== JI && 0 === xI && (0, AI.jsx)("div", {
          className: "ShaderPackBrowseMessage",
          children: wI(GI(mI))
        })]
      })
    }

    function GI(II) {
      return "mine" === II.section ? "shaderPackListing:noOwnPacks" : (0, CI.A)(II) ? "general:noResults" : "favourites" === II.section ? "shaderPackListing:noFavourites" : "general:noResults"
    }
    var jI = iI(9830);
    const oI = 24,
      fI = {
        favourites: "general:favourites",
        mine: "shaderPackListing:mine"
      };

    function sI() {
      var II, JI, iI, mI;
      const {
        t: cI
      } = (0, yI.D)(), nI = (0, uI.useNavigatePreserveSearch)(), FI = (0, rI.r)(), {
        userContext: NI,
        isUserContextUpdating: VI
      } = (0, HI.b)(), [GI, sI] = (0, bI.l)(), [tI, SI] = (0, bI.i)(), TI = (0, pI.useRef)(!1), [dI, aI] = (0, xI.m)(), OI = (0, CI.H)(dI), [YI, RI] = (0, pI.useState)(null !== (II = OI.searchQuery) && void 0 !== II ? II : ""), QI = (0, pI.useRef)(null), {
        searchQuery: UI
      } = OI;
      (0, pI.useEffect)((() => {
        RI(null !== UI && void 0 !== UI ? UI : ""), QI.current && (QI.current.value = null !== UI && void 0 !== UI ? UI : "")
      }), [UI]);
      const [lI, vI] = (0, pI.useState)(null), [zI, BI] = (0, pI.useState)(!1), [IJ, JJ] = (0, pI.useState)(!1), [iJ, pJ] = (0, pI.useState)(0), rJ = (0, pI.useRef)(0), mJ = JSON.stringify(OI), EJ = (0, CI.p)();

      function gJ() {
        null !== EJ ? (nI(EJ), qI.b.openPage(gI.r.SETTINGS, {
          openSettingsCategory: "jk"
        })) : nI("/")
      }

      function wJ(II) {
        aI((JI => {
          (0, CI.kb)(JI, {
            ...OI,
            pageNumber: 1,
            ...II
          })
        }))
      }

      function MJ() {
        const II = YI.trim() || null;
        wJ({
          searchQuery: II,
          ...null !== II && !TI.current && (0, CI.t)(OI) && {
            withFeatures: [],
            withoutFeatures: []
          }
        })
      }(0, XI.b)(gJ), (0, bI.e)(), (0, pI.useEffect)((() => {
        if (VI) return;
        const II = ++rJ.current,
          JI = JSON.parse(mJ);
        BI(!0), JJ(!1), async function(II) {
          if ("mine" === II.section) return {
            kind: "owned",
            packs: await hI.e.getOwnedShaderPacks(NI)
          };
          const JI = "favourites" === II.section,
            iI = JI && (0, CI.t)(II),
            pI = await hI.e.getShaderPacks(NI, {
              sort: JI ? CI.h : II.sort,
              features: iI ? [] : II.withFeatures,
              withoutFeatures: iI ? [] : II.withoutFeatures,
              searchQuery: II.searchQuery,
              pageNumber: II.pageNumber,
              pageSize: oI,
              onlyFavourites: JI,
              banned: (0, CI.w)(NI) ? (0, CI.d)(II.banned) : void 0
            });
          return {
            kind: "listing",
            page: pI
          }
        }(JI).then((JI => {
          rJ.current === II && vI(JI)
        })).catch((JI => {
          rJ.current === II && (console.error("Failed to get shader packs", JI), vI(null), JJ(!0))
        })).finally((() => {
          rJ.current === II && BI(!1)
        }))
      }), [mJ, NI, VI, iJ]);
      const [uJ, xJ] = (0, pI.useState)(null), kJ = null !== (iI = null === (mI = ("listing" === (null === lI || void 0 === lI ? void 0 : lI.kind) ? lI.page.results : (null !== (JI = null === lI || void 0 === lI ? void 0 : lI.packs) && void 0 !== JI ? JI : []).flatMap((II => II.live ? [II.live] : [])))[0]) || void 0 === mI ? void 0 : mI.baselineVersion) && void 0 !== iI ? iI : null;
      (0, pI.useEffect)((() => {
        null !== kJ && xJ(kJ)
      }), [kJ]);
      const eJ = "mine" === OI.section,
        PJ = (0, CI.w)(NI),
        DJ = II => {
          "explore" !== OI.section && (II.stopPropagation(), II.preventDefault(), wJ({
            section: "explore"
          }))
        };
      return (0, AI.jsxs)("div", {
        className: "ShaderPackBrowse AnimFadeIn",
        children: [(0, AI.jsx)(eI.d, {
          onClick: gJ,
          children: cI(null === EJ ? "homePage:backToGames" : "shaderPackListing:backToSettings")
        }), (0, AI.jsxs)("div", {
          className: "ShaderPackBrowseHeader",
          children: [(0, AI.jsxs)("div", {
            className: "ShaderPackBrowseHeaderRow",
            children: [(0, AI.jsx)("h1", {
              className: "VisuallyHidden",
              children: cI("shaderPackListing:title")
            }), (0, AI.jsxs)("div", {
              className: "ShaderPackBrowseTabs",
              children: [(0, AI.jsx)("div", {
                className: EI()("ShaderPackBrowseSort", {
                  Active: "explore" === OI.section
                }),
                onMouseDownCapture: DJ,
                onTouchEndCapture: DJ,
                children: (0, AI.jsx)(PI.e, {
                  options: wI.B.map((II => ({
                    value: II,
                    label: cI(CI.fb[II])
                  }))),
                  value: OI.sort,
                  onChange: II => {
                    wJ({
                      section: "explore",
                      sort: II.value
                    })
                  }
                })
              }), Object.keys(fI).map((II => (0, AI.jsx)(kI.V, {
                active: OI.section === II,
                onClick: () => {
                  wJ({
                    section: II
                  })
                },
                children: cI(fI[II])
              }, II)))]
            }), !eJ && (0, AI.jsx)("div", {
              className: "ShaderPackBrowseDivider"
            }), !eJ && (0, AI.jsxs)("div", {
              className: "ShaderPackBrowseSearch",
              children: [(0, AI.jsx)("div", {
                className: "ShaderPackBrowseSearchIcon",
                children: (0, AI.jsx)(MI.d, {
                  name: "magnifying-glass"
                })
              }), (0, AI.jsx)(LI.e, {
                className: "ShaderPackBrowseSearchInput",
                placeholderText: cI("shaderPackListing:searchPlaceholder"),
                maxLength: wI.K,
                defaultValue: YI,
                domRef: QI,
                onValueChange: RI,
                onEnter: MJ
              }), (0, AI.jsx)(kI.g, {
                onClick: MJ,
                children: cI("general:search")
              })]
            }), !eJ && (0, AI.jsxs)(kI.V, {
              className: EI()("ShaderPackBrowseFilterToggle", {
                Open: tI
              }),
              pressed: tI,
              onClick: () => {
                SI(!tI)
              },
              children: [cI("shaderPackListing:filter"), " ", (0, AI.jsx)(MI.d, {
                name: tI ? "angle-up" : "angle-down"
              })]
            }), (0, AI.jsx)("div", {
              className: "ShaderPackBrowseSpace"
            }), KI.featureFlags.settings.canUseShaderPacks && (0, AI.jsxs)(kI.p, {
              onClick: () => {
                nI(CI.db)
              },
              children: [(0, AI.jsx)(MI.d, {
                name: "upload"
              }), " ", cI("shaderPackListing:publish")]
            })]
          }), !eJ && tI && (0, AI.jsxs)("div", {
            className: "ShaderPackBrowseFeatures",
            children: [CI.C.map((II => {
              const JI = (0, CI.j)(OI, II),
                iI = cI(CI.S[II]);
              return (0, AI.jsx)(kI.V, {
                className: EI()("ShaderPackBrowseFeature", {
                  Without: "without" === JI
                }),
                active: "with" === JI,
                pressed: null !== JI,
                onClick: () => {
                  TI.current = !0, wJ((0, CI.jb)(OI, II))
                },
                children: (0, AI.jsxs)("span", {
                  className: "ShaderPackBrowseFeatureLabel",
                  children: [(0, AI.jsxs)("span", {
                    className: "ShaderPackBrowseFeatureReserve",
                    children: [(0, AI.jsx)(MI.d, {
                      name: "check"
                    }), " ", iI]
                  }), (0, AI.jsxs)("span", {
                    children: [null !== JI && (0, AI.jsx)(MI.d, {
                      name: "with" === JI ? "check" : "xmark"
                    }), " ", iI]
                  })]
                })
              }, II)
            })), PJ && (0, AI.jsx)(kI.V, {
              className: EI()("ShaderPackBrowseFeature", {
                Without: "without" === OI.banned
              }),
              active: "with" === OI.banned,
              pressed: null !== OI.banned,
              onClick: () => {
                const II = "without" === OI.banned && !TI.current && (0, CI.t)(OI);
                wJ({
                  banned: (0, CI.E)(OI.banned),
                  ...II && {
                    withFeatures: [],
                    withoutFeatures: []
                  }
                })
              },
              children: (0, AI.jsxs)("span", {
                className: "ShaderPackBrowseFeatureLabel",
                children: [(0, AI.jsxs)("span", {
                  className: "ShaderPackBrowseFeatureReserve",
                  children: [(0, AI.jsx)(MI.d, {
                    name: "check"
                  }), " BANNED"]
                }), (0, AI.jsxs)("span", {
                  children: [null !== OI.banned && (0, AI.jsx)(MI.d, {
                    name: "with" === OI.banned ? "check" : "xmark"
                  }), " BANNED"]
                })]
              })
            })]
          })]
        }), (!eJ || null !== uJ) && (0, AI.jsx)("div", {
          className: "ShaderPackBrowseScenes",
          children: (0, AI.jsx)(jI.e, {
            selected: GI,
            onSelect: sI,
            imageUrl: II => null === uJ ? null : (0, wI.n)(ZI.clientSideServerUrls.s3Url, uJ, II, "thumb")
          })
        }), (0, AI.jsx)(WI, {
          results: lI,
          loading: zI,
          failed: IJ,
          onRetry: () => {
            pJ((II => II + 1))
          },
          view: OI,
          previewView: GI
        }), "listing" === (null === lI || void 0 === lI ? void 0 : lI.kind) && (0, AI.jsx)(DI.d, {
          className: "ShaderPackBrowsePagination",
          page: lI.page.pageNumber,
          totalPages: lI.page.totalPages,
          onSetPage: II => {
            aI((JI => {
              (0, xI.j)(JI, II)
            }))
          },
          getPageHref: function(II) {
            const JI = new URLSearchParams(dI);
            (0, xI.j)(JI, II);
            const iI = JI.toString();
            return iI ? `${FI.pathname}?${iI}` : FI.pathname
          }
        })]
      })
    }
  },
  9819: (II, JI, iI) => {
    iI.d(JI, {
      e: () => gI
    });
    var pI = iI(1427),
      rI = iI.n(pI),
      mI = iI(1566),
      EI = iI(1453);

    function gI(II) {
      let {
        item: JI,
        className: iI
      } = II;
      const {
        t: pI
      } = (0, mI.D)();
      return null === JI.renderId || JI.previewsOutdated ? (0, EI.jsx)("div", {
        className: rI()("ShaderPackPreviewsNotice", iI),
        children: (0, EI.jsx)("span", {
          children: pI(null === JI.renderId ? "shaderPackListing:screenshotsNotGenerated" : "shaderPackListing:screenshotsNotRegenerated")
        })
      }) : null
    }
  },
  9830: (II, JI, iI) => {
    iI.d(JI, {
      e: () => MI
    });
    var pI = iI(1427),
      rI = iI.n(pI),
      mI = iI(7943),
      EI = iI(1566),
      gI = iI(7938),
      wI = iI(1453);

    function MI(II) {
      let {
        selected: JI,
        onSelect: iI,
        imageUrl: pI
      } = II;
      const {
        t: MI
      } = (0, EI.D)();
      return (0, wI.jsx)("div", {
        className: "ShaderPackViewPicker",
        children: mI.G.map((II => {
          const mI = pI(II);
          return (0, wI.jsxs)("button", {
            type: "button",
            "aria-pressed": II === JI,
            className: rI()("ShaderPackViewOption", {
              Selected: II === JI
            }),
            onClick: () => {
              iI(II)
            },
            children: [null !== mI && (0, wI.jsx)("img", {
              src: mI,
              alt: "",
              loading: "lazy",
              draggable: !1
            }), (0, wI.jsx)("span", {
              className: "SmallTextBold",
              children: MI(gI.ib[II])
            })]
          }, II)
        }))
      })
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);