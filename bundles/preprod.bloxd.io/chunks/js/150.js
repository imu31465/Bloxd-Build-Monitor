export const id = 150;
export const ids = [150];
export const modules = {
  8312: (II, RI, sI) => {
    sI.r(RI), sI.d(RI, {
      default: () => iI
    });
    var WI = sI(73),
      QI = sI(1934),
      TI = sI(1368),
      eI = sI.n(TI),
      gI = sI(406),
      MI = sI(8325),
      OI = sI(1747),
      lI = sI(1918),
      AI = sI(6051),
      cI = sI(1829),
      zI = sI(5064),
      JI = sI(6056),
      qI = sI(2129),
      XI = sI(6045),
      wI = sI(1388),
      EI = sI(30),
      kI = sI(1895),
      bI = sI(1475),
      xI = sI(117),
      SI = sI(1468),
      HI = sI(1845),
      pI = sI(1498),
      vI = sI(8318),
      KI = sI(8334),
      rI = sI(1575);

    function dI(II) {
      let {
        pack: RI,
        view: sI,
        favourite: WI,
        notice: QI
      } = II;
      const {
        width: TI,
        height: gI
      } = MI.y.thumb, {
        live: AI
      } = RI;
      return (0, rI.jsx)("div", {
        className: "ShaderPackCard",
        children: (0, rI.jsxs)("div", {
          className: "ShaderPackCardTile",
          children: [(0, rI.jsxs)(lI.LinkPreserveSearch, {
            to: (0, vI.V)(RI.packId),
            className: "ShaderPackCardLink",
            children: [AI && (0, rI.jsx)("img", {
              className: "ShaderPackCardImage",
              src: (0, MI.A)(bI.clientSideServerUrls.s3Url, AI, sI, "thumb"),
              width: TI,
              height: gI,
              loading: "lazy",
              alt: "",
              draggable: !1
            }), AI && (0, rI.jsx)(KI.e, {
              item: AI
            }), !AI && (0, rI.jsx)("div", {
              className: "ShaderPackCardImage ShaderPackCardImagePending",
              children: (0, rI.jsx)(OI.b, {
                name: "hourglass"
              })
            }), (0, rI.jsxs)("div", {
              className: "ShaderPackCardText",
              children: [QI && (0, rI.jsx)("div", {
                className: eI()("ShaderPackCardNotice", {
                  Warning: "warning" === QI.tone
                }),
                children: QI.text
              }), (0, rI.jsx)("div", {
                className: "ShaderPackCardName SmallTextBold",
                children: RI.name
              })]
            })]
          }), AI && (0, rI.jsxs)("div", {
            className: "ShaderPackCardStats",
            children: [(0, rI.jsxs)("div", {
              className: "ShaderPackCardUses SmallTextBold",
              children: [(0, rI.jsx)(OI.b, {
                name: "download"
              }), (0, pI.Q)(AI.downloads)]
            }), WI && (0, rI.jsx)(cI.C, {
              onClick: WI.onToggle,
              isLiked: !0 === WI.isFavourite,
              isLoading: null === WI.isFavourite
            })]
          })]
        })
      })
    }
    var jI = sI(8340);

    function nI(II) {
      let {
        results: RI,
        loading: sI,
        failed: WI,
        onRetry: QI,
        view: TI,
        previewView: gI
      } = II;
      const {
        t: MI
      } = (0, SI.H)(), OI = (0, jI.h)(), lI = Date.now(), AI = null === RI ? 0 : "owned" === RI.kind ? RI.packs.length : RI.page.results.length;
      return (0, rI.jsxs)("div", {
        className: eI()("ShaderPackBrowseResults", {
          Loading: sI && null !== RI
        }),
        children: [sI && null === RI && (0, rI.jsx)("div", {
          className: "ShaderPackBrowseMessage",
          children: (0, rI.jsx)(HI.b, {})
        }), WI && (0, rI.jsxs)("div", {
          className: "ShaderPackBrowseMessage",
          children: [MI("shaderPackListing:loadFailed"), (0, rI.jsx)(cI.g, {
            onClick: QI,
            children: MI("general:tryAgain")
          })]
        }), "listing" === (null === RI || void 0 === RI ? void 0 : RI.kind) && AI > 0 && (0, rI.jsx)("div", {
          className: "ShaderPackBrowseGrid",
          children: RI.page.results.map((II => (0, rI.jsx)(dI, {
            pack: {
              packId: II.packId,
              name: II.name,
              live: II
            },
            view: gI,
            favourite: {
              isFavourite: OI.isFavourite(II.packId),
              onToggle: () => {
                OI.toggle(II.packId)
              }
            }
          }, II.packId)))
        }), "owned" === (null === RI || void 0 === RI ? void 0 : RI.kind) && AI > 0 && (0, rI.jsx)("div", {
          className: "ShaderPackBrowseGrid",
          children: RI.packs.map((II => {
            var RI;
            return (0, rI.jsx)(dI, {
              pack: II,
              view: gI,
              notice: II.owner ? (0, vI.T)(II.owner, !(null === (RI = II.live) || void 0 === RI || !RI.renderId), lI, MI)[0] : void 0
            }, II.packId)
          }))
        }), null !== RI && 0 === AI && (0, rI.jsx)("div", {
          className: "ShaderPackBrowseMessage",
          children: MI(ZI(TI))
        })]
      })
    }

    function ZI(II) {
      return "mine" === II.section ? "shaderPackListing:noOwnPacks" : (0, vI.q)(II) ? "general:noResults" : "favourites" === II.section ? "shaderPackListing:noFavourites" : "general:noResults"
    }
    var LI = sI(8352);
    const CI = 24,
      FI = {
        favourites: "general:favourites",
        mine: "shaderPackListing:mine"
      };

    function iI() {
      var II, RI, sI, TI;
      const {
        t: HI
      } = (0, SI.H)(), pI = (0, lI.useNavigatePreserveSearch)(), KI = (0, QI.w)(), {
        userContext: dI,
        isUserContextUpdating: ZI
      } = (0, wI.b)(), [iI, mI] = (0, jI.g)(), [VI, DI] = (0, jI.d)(), BI = (0, WI.useRef)(!1), [tI, fI] = (0, AI.o)(), YI = (0, vI.z)(tI), [UI, GI] = (0, WI.useState)(null !== (II = YI.searchQuery) && void 0 !== II ? II : ""), uI = (0, WI.useRef)(null), {
        searchQuery: NI
      } = YI;
      (0, WI.useEffect)((() => {
        GI(null !== NI && void 0 !== NI ? NI : ""), uI.current && (uI.current.value = null !== NI && void 0 !== NI ? NI : "")
      }), [NI]);
      const [aI, oI] = (0, WI.useState)(null), [PI, yI] = (0, WI.useState)(!1), [hI, IR] = (0, WI.useState)(!1), [RR, sR] = (0, WI.useState)(0), WR = (0, WI.useRef)(0), QR = JSON.stringify(YI), TR = (0, vI.i)();

      function eR() {
        null !== TR ? (pI(TR), EI.b.set({
          openEverythingMenuName: gI.p.SETTINGS,
          openSettingsCategory: "XJ"
        })) : pI("/")
      }

      function gR(II) {
        fI((RI => {
          (0, vI.hb)(RI, {
            ...YI,
            pageNumber: 1,
            ...II
          })
        }))
      }

      function MR() {
        const II = UI.trim() || null;
        gR({
          searchQuery: II,
          ...null !== II && !BI.current && (0, vI.j)(YI) && {
            withFeatures: [],
            withoutFeatures: []
          }
        })
      }(0, XI.b)(eR), (0, jI.b)(), (0, WI.useEffect)((() => {
        if (ZI) return;
        const II = ++WR.current,
          RI = JSON.parse(QR);
        yI(!0), IR(!1), async function(II) {
          if ("mine" === II.section) return {
            kind: "owned",
            packs: await kI.c.getOwnedShaderPacks(dI)
          };
          const RI = "favourites" === II.section,
            sI = RI && (0, vI.j)(II),
            WI = await kI.c.getShaderPacks(dI, {
              sort: RI ? vI.d : II.sort,
              features: sI ? [] : II.withFeatures,
              withoutFeatures: sI ? [] : II.withoutFeatures,
              searchQuery: II.searchQuery,
              pageNumber: II.pageNumber,
              pageSize: CI,
              onlyFavourites: RI,
              banned: (0, vI.n)(dI) ? (0, vI.c)(II.banned) : void 0
            });
          return {
            kind: "listing",
            page: WI
          }
        }(RI).then((RI => {
          WR.current === II && oI(RI)
        })).catch((RI => {
          WR.current === II && (console.error("Failed to get shader packs", RI), oI(null), IR(!0))
        })).finally((() => {
          WR.current === II && yI(!1)
        }))
      }), [QR, dI, ZI, RR]);
      const [OR, lR] = (0, WI.useState)(null), AR = null !== (sI = null === (TI = ("listing" === (null === aI || void 0 === aI ? void 0 : aI.kind) ? aI.page.results : (null !== (RI = null === aI || void 0 === aI ? void 0 : aI.packs) && void 0 !== RI ? RI : []).flatMap((II => II.live ? [II.live] : [])))[0]) || void 0 === TI ? void 0 : TI.baselineVersion) && void 0 !== sI ? sI : null;
      (0, WI.useEffect)((() => {
        null !== AR && lR(AR)
      }), [AR]);
      const cR = "mine" === YI.section,
        zR = (0, vI.n)(dI),
        JR = II => {
          "explore" !== YI.section && (II.stopPropagation(), II.preventDefault(), gR({
            section: "explore"
          }))
        };
      return (0, rI.jsxs)("div", {
        className: "ShaderPackBrowse AnimFadeIn",
        children: [(0, rI.jsx)(cI.c, {
          onClick: eR,
          children: HI(null === TR ? "homePage:backToGames" : "shaderPackListing:backToSettings")
        }), (0, rI.jsxs)("div", {
          className: "ShaderPackBrowseHeader",
          children: [(0, rI.jsxs)("div", {
            className: "ShaderPackBrowseHeaderRow",
            children: [(0, rI.jsx)("h1", {
              className: "VisuallyHidden",
              children: HI("shaderPackListing:title")
            }), (0, rI.jsxs)("div", {
              className: "ShaderPackBrowseTabs",
              children: [(0, rI.jsx)("div", {
                className: eI()("ShaderPackBrowseSort", {
                  Active: "explore" === YI.section
                }),
                onMouseDownCapture: JR,
                onTouchEndCapture: JR,
                children: (0, rI.jsx)(zI.b, {
                  options: MI.C.map((II => ({
                    value: II,
                    label: HI(vI.bb[II])
                  }))),
                  value: YI.sort,
                  onChange: II => {
                    gR({
                      section: "explore",
                      sort: II.value
                    })
                  }
                })
              }), Object.keys(FI).map((II => (0, rI.jsx)(cI.V, {
                active: YI.section === II,
                onClick: () => {
                  gR({
                    section: II
                  })
                },
                children: HI(FI[II])
              }, II)))]
            }), !cR && (0, rI.jsx)("div", {
              className: "ShaderPackBrowseDivider"
            }), !cR && (0, rI.jsxs)("div", {
              className: "ShaderPackBrowseSearch",
              children: [(0, rI.jsx)("div", {
                className: "ShaderPackBrowseSearchIcon",
                children: (0, rI.jsx)(OI.b, {
                  name: "magnifying-glass"
                })
              }), (0, rI.jsx)(qI.d, {
                className: "ShaderPackBrowseSearchInput",
                placeholderText: HI("shaderPackListing:searchPlaceholder"),
                maxLength: MI.O,
                defaultValue: UI,
                domRef: uI,
                onValueChange: GI,
                onEnter: MR
              }), (0, rI.jsx)(cI.g, {
                onClick: MR,
                children: HI("general:search")
              })]
            }), !cR && (0, rI.jsxs)(cI.V, {
              className: eI()("ShaderPackBrowseFilterToggle", {
                Open: VI
              }),
              pressed: VI,
              onClick: () => {
                DI(!VI)
              },
              children: [HI("shaderPackListing:filter"), " ", (0, rI.jsx)(OI.b, {
                name: VI ? "angle-up" : "angle-down"
              })]
            }), (0, rI.jsx)("div", {
              className: "ShaderPackBrowseSpace"
            }), xI.featureFlags.settings.canUseShaderPacks && (0, rI.jsxs)(cI.s, {
              onClick: () => {
                pI(vI.Z)
              },
              children: [(0, rI.jsx)(OI.b, {
                name: "upload"
              }), " ", HI("shaderPackListing:publish")]
            })]
          }), !cR && VI && (0, rI.jsxs)("div", {
            className: "ShaderPackBrowseFeatures",
            children: [vI.t.map((II => {
              const RI = (0, vI.f)(YI, II),
                sI = HI(vI.I[II]);
              return (0, rI.jsx)(cI.V, {
                className: eI()("ShaderPackBrowseFeature", {
                  Without: "without" === RI
                }),
                active: "with" === RI,
                pressed: null !== RI,
                onClick: () => {
                  BI.current = !0, gR((0, vI.db)(YI, II))
                },
                children: (0, rI.jsxs)("span", {
                  className: "ShaderPackBrowseFeatureLabel",
                  children: [(0, rI.jsxs)("span", {
                    className: "ShaderPackBrowseFeatureReserve",
                    children: [(0, rI.jsx)(OI.b, {
                      name: "check"
                    }), " ", sI]
                  }), (0, rI.jsxs)("span", {
                    children: [null !== RI && (0, rI.jsx)(OI.b, {
                      name: "with" === RI ? "check" : "xmark"
                    }), " ", sI]
                  })]
                })
              }, II)
            })), zR && (0, rI.jsx)(cI.V, {
              className: eI()("ShaderPackBrowseFeature", {
                Without: "without" === YI.banned
              }),
              active: "with" === YI.banned,
              pressed: null !== YI.banned,
              onClick: () => {
                const II = "without" === YI.banned && !BI.current && (0, vI.j)(YI);
                gR({
                  banned: (0, vI.v)(YI.banned),
                  ...II && {
                    withFeatures: [],
                    withoutFeatures: []
                  }
                })
              },
              children: (0, rI.jsxs)("span", {
                className: "ShaderPackBrowseFeatureLabel",
                children: [(0, rI.jsxs)("span", {
                  className: "ShaderPackBrowseFeatureReserve",
                  children: [(0, rI.jsx)(OI.b, {
                    name: "check"
                  }), " BANNED"]
                }), (0, rI.jsxs)("span", {
                  children: [null !== YI.banned && (0, rI.jsx)(OI.b, {
                    name: "with" === YI.banned ? "check" : "xmark"
                  }), " BANNED"]
                })]
              })
            })]
          })]
        }), (!cR || null !== OR) && (0, rI.jsx)("div", {
          className: "ShaderPackBrowseScenes",
          children: (0, rI.jsx)(LI.d, {
            selected: iI,
            onSelect: mI,
            imageUrl: II => null === OR ? null : (0, MI.v)(bI.clientSideServerUrls.s3Url, OR, II, "thumb")
          })
        }), (0, rI.jsx)(nI, {
          results: aI,
          loading: PI,
          failed: hI,
          onRetry: () => {
            sR((II => II + 1))
          },
          view: YI,
          previewView: iI
        }), "listing" === (null === aI || void 0 === aI ? void 0 : aI.kind) && (0, rI.jsx)(JI.d, {
          className: "ShaderPackBrowsePagination",
          page: aI.page.pageNumber,
          totalPages: aI.page.totalPages,
          onSetPage: II => {
            fI((RI => {
              (0, AI.l)(RI, II)
            }))
          },
          getPageHref: function(II) {
            const RI = new URLSearchParams(tI);
            (0, AI.l)(RI, II);
            const sI = RI.toString();
            return sI ? `${KI.pathname}?${sI}` : KI.pathname
          }
        })]
      })
    }
  },
  8334: (II, RI, sI) => {
    sI.d(RI, {
      e: () => gI
    });
    var WI = sI(1368),
      QI = sI.n(WI),
      TI = sI(1468),
      eI = sI(1575);

    function gI(II) {
      let {
        item: RI,
        className: sI
      } = II;
      const {
        t: WI
      } = (0, TI.H)();
      return null === RI.renderId || RI.previewsOutdated ? (0, eI.jsx)("div", {
        className: QI()("ShaderPackPreviewsNotice", sI),
        children: (0, eI.jsx)("span", {
          children: WI(null === RI.renderId ? "shaderPackListing:screenshotsNotGenerated" : "shaderPackListing:screenshotsNotRegenerated")
        })
      }) : null
    }
  },
  8352: (II, RI, sI) => {
    sI.d(RI, {
      d: () => OI
    });
    var WI = sI(1368),
      QI = sI.n(WI),
      TI = sI(8325),
      eI = sI(1468),
      gI = sI(8318),
      MI = sI(1575);

    function OI(II) {
      let {
        selected: RI,
        onSelect: sI,
        imageUrl: WI
      } = II;
      const {
        t: OI
      } = (0, eI.H)();
      return (0, MI.jsx)("div", {
        className: "ShaderPackViewPicker",
        children: TI.J.map((II => {
          const TI = WI(II);
          return (0, MI.jsxs)("button", {
            type: "button",
            "aria-pressed": II === RI,
            className: QI()("ShaderPackViewOption", {
              Selected: II === RI
            }),
            onClick: () => {
              sI(II)
            },
            children: [null !== TI && (0, MI.jsx)("img", {
              src: TI,
              alt: "",
              loading: "lazy",
              draggable: !1
            }), (0, MI.jsx)("span", {
              className: "SmallTextBold",
              children: OI(gI.cb[II])
            })]
          }, II)
        }))
      })
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);