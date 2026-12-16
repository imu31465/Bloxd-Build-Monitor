export const id = 184;
export const ids = [184];
export const modules = {
  9572: (ww, Pw, Uw) => {
    Uw.r(Pw), Uw.d(Pw, {
      default: () => Gw
    });
    var Fw = Uw(76),
      Dw = Uw(2030),
      uw = Uw(1390),
      jw = Uw.n(uw),
      pw = Uw(459),
      ow = Uw(7877),
      Lw = Uw(1853),
      Kw = Uw(2014),
      tw = Uw(7023),
      ew = Uw(1943),
      Qw = Uw(6524),
      hw = Uw(5241),
      Ew = Uw(7027),
      Zw = Uw(2289),
      gw = Uw(7016),
      Ww = Uw(1455),
      nw = Uw(1392),
      sw = Uw(1998),
      aw = Uw(1538),
      Aw = Uw(127),
      lw = Uw(1527),
      dw = Uw(1951),
      Hw = Uw(448),
      qw = Uw(7875),
      Mw = Uw(9579),
      mw = Uw(1597),
      fw = Uw(1428);

    function Bw(ww) {
      let {
        pack: Pw,
        view: Uw,
        favourite: Fw,
        notice: Dw
      } = ww;
      const {
        width: uw,
        height: pw
      } = ow.y.thumb, {
        live: tw
      } = Pw;
      return (0, fw.jsx)("div", {
        className: "ShaderPackCard",
        children: (0, fw.jsx)(mw.d, {
          level: 3,
          size: "medium",
          interactive: !0,
          surface: "raised",
          className: "ShaderPackCardTile",
          children: (0, fw.jsxs)("div", {
            className: "ShaderPackCardClip",
            children: [(0, fw.jsxs)(Kw.LinkPreserveSearch, {
              to: (0, qw.eb)(Pw.packId),
              className: "ShaderPackCardLink",
              children: [tw && (0, fw.jsx)("img", {
                className: "ShaderPackCardImage",
                src: (0, ow.z)(aw.clientSideServerUrls.s3Url, tw, Uw, "thumb"),
                width: uw,
                height: pw,
                loading: "lazy",
                alt: "",
                draggable: !1
              }), tw && (0, fw.jsx)(Mw.b, {
                item: tw
              }), !tw && (0, fw.jsx)("div", {
                className: "ShaderPackCardImage ShaderPackCardImagePending",
                children: (0, fw.jsx)(Lw.b, {
                  name: "hourglass"
                })
              }), (0, fw.jsxs)("div", {
                className: "ShaderPackCardText",
                children: [Dw && (0, fw.jsx)("div", {
                  className: jw()("ShaderPackCardNotice", {
                    Warning: "warning" === Dw.tone
                  }),
                  children: Dw.text
                }), (0, fw.jsx)("div", {
                  className: "ShaderPackCardName SmallTextBold",
                  children: Pw.name
                })]
              })]
            }), tw && (0, fw.jsxs)("div", {
              className: "ShaderPackCardStats",
              children: [(0, fw.jsxs)("div", {
                className: "ShaderPackCardUses SmallTextBold",
                children: [(0, fw.jsx)(Lw.b, {
                  name: "download"
                }), (0, Hw.O)(tw.downloads)]
              }), Fw && (0, fw.jsx)(ew.A, {
                onClick: Fw.onToggle,
                isLiked: !0 === Fw.isFavourite,
                isLoading: null === Fw.isFavourite
              })]
            })]
          })
        })
      })
    }
    var zw = Uw(9587);

    function Yw(ww) {
      let {
        results: Pw,
        loading: Uw,
        failed: Fw,
        onRetry: Dw,
        view: uw,
        previewView: pw
      } = ww;
      const {
        t: ow
      } = (0, lw.F)(), Lw = (0, zw.k)(), Kw = Date.now(), tw = null === Pw ? 0 : "owned" === Pw.kind ? Pw.packs.length : Pw.page.results.length;
      return (0, fw.jsxs)("div", {
        className: jw()("ShaderPackBrowseResults", {
          Loading: Uw && null !== Pw
        }),
        children: [Uw && null === Pw && (0, fw.jsx)("div", {
          className: "ShaderPackBrowseMessage",
          children: (0, fw.jsx)(dw.d, {})
        }), Fw && (0, fw.jsxs)("div", {
          className: "ShaderPackBrowseMessage",
          children: [ow("shaderPackListing:loadFailed"), (0, fw.jsx)(ew.g, {
            onClick: Dw,
            children: ow("general:tryAgain")
          })]
        }), "listing" === (null === Pw || void 0 === Pw ? void 0 : Pw.kind) && tw > 0 && (0, fw.jsx)("div", {
          className: "ShaderPackBrowseGrid",
          children: Pw.page.results.map((ww => (0, fw.jsx)(Bw, {
            pack: {
              packId: ww.packId,
              name: ww.name,
              live: ww
            },
            view: pw,
            favourite: {
              isFavourite: Lw.isFavourite(ww.packId),
              onToggle: () => {
                Lw.toggle(ww.packId)
              }
            }
          }, ww.packId)))
        }), "owned" === (null === Pw || void 0 === Pw ? void 0 : Pw.kind) && tw > 0 && (0, fw.jsx)("div", {
          className: "ShaderPackBrowseGrid",
          children: Pw.packs.map((ww => {
            var Pw;
            return (0, fw.jsx)(Bw, {
              pack: ww,
              view: pw,
              notice: ww.owner ? (0, qw.ab)(ww.owner, !(null === (Pw = ww.live) || void 0 === Pw || !Pw.renderId), Kw, ow)[0] : void 0
            }, ww.packId)
          }))
        }), null !== Pw && 0 === tw && (0, fw.jsx)("div", {
          className: "ShaderPackBrowseMessage",
          children: ow(Sw(uw))
        })]
      })
    }

    function Sw(ww) {
      return "mine" === ww.section ? "shaderPackListing:noOwnPacks" : (0, qw.y)(ww) ? "general:noResults" : "favourites" === ww.section ? "shaderPackListing:noFavourites" : "general:noResults"
    }
    var iw = Uw(9599);
    const kw = 24,
      xw = {
        favourites: "general:favourites",
        mine: "shaderPackListing:mine"
      };

    function Gw() {
      var ww, Pw, Uw, uw;
      const {
        t: dw
      } = (0, lw.F)(), Hw = (0, Kw.useNavigatePreserveSearch)(), Mw = (0, Dw.t)(), {
        userContext: mw,
        isUserContextUpdating: Bw
      } = (0, Ww.b)(), [Sw, Gw] = (0, zw.g)(), [vw, Cw] = (0, zw.e)(), yw = (0, Fw.useRef)(!1), [Rw, Ow] = (0, tw.o)(), Tw = (0, qw.J)(Rw), [Jw, Vw] = (0, Fw.useState)(null !== (ww = Tw.searchQuery) && void 0 !== ww ? ww : ""), rw = (0, Fw.useRef)(null), {
        searchQuery: Iw
      } = Tw;
      (0, Fw.useEffect)((() => {
        Vw(null !== Iw && void 0 !== Iw ? Iw : ""), rw.current && (rw.current.value = null !== Iw && void 0 !== Iw ? Iw : "")
      }), [Iw]);
      const [Xw, Nw] = (0, Fw.useState)(null), [bw, wP] = (0, Fw.useState)(!1), [PP, UP] = (0, Fw.useState)(!1), [FP, DP] = (0, Fw.useState)(0), uP = (0, Fw.useRef)(0), jP = JSON.stringify(Tw), pP = (0, qw.q)();

      function oP() {
        null !== pP ? (Hw(pP), nw.b.openPage(pw.p.SETTINGS, {
          openSettingsCategory: "me"
        })) : Hw("/")
      }

      function LP(ww) {
        Ow((Pw => {
          (0, qw.pb)(Pw, {
            ...Tw,
            pageNumber: 1,
            ...ww
          })
        }))
      }

      function KP() {
        const ww = Jw.trim() || null;
        LP({
          searchQuery: ww,
          ...null !== ww && !yw.current && (0, qw.r)(Tw) && {
            withFeatures: [],
            withoutFeatures: []
          }
        })
      }(0, gw.e)(oP), (0, zw.c)(), (0, Fw.useEffect)((() => {
        if (Bw) return;
        const ww = ++uP.current,
          Pw = JSON.parse(jP);
        wP(!0), UP(!1), async function(ww) {
          if ("mine" === ww.section) return {
            kind: "owned",
            packs: await sw.e.getOwnedShaderPacks(mw)
          };
          const Pw = "favourites" === ww.section,
            Uw = Pw && (0, qw.r)(ww),
            Fw = await sw.e.getShaderPacks(mw, {
              sort: Pw ? qw.h : ww.sort,
              features: Uw ? [] : ww.withFeatures,
              withoutFeatures: Uw ? [] : ww.withoutFeatures,
              searchQuery: ww.searchQuery,
              pageNumber: ww.pageNumber,
              pageSize: kw,
              onlyFavourites: Pw,
              banned: (0, qw.v)(mw) ? (0, qw.f)(ww.banned) : void 0
            });
          return {
            kind: "listing",
            page: Fw
          }
        }(Pw).then((Pw => {
          uP.current === ww && Nw(Pw)
        })).catch((Pw => {
          uP.current === ww && (console.error("Failed to get shader packs", Pw), Nw(null), UP(!0))
        })).finally((() => {
          uP.current === ww && wP(!1)
        }))
      }), [jP, mw, Bw, FP]);
      const [tP, eP] = (0, Fw.useState)(null), QP = null !== (Uw = null === (uw = ("listing" === (null === Xw || void 0 === Xw ? void 0 : Xw.kind) ? Xw.page.results : (null !== (Pw = null === Xw || void 0 === Xw ? void 0 : Xw.packs) && void 0 !== Pw ? Pw : []).flatMap((ww => ww.live ? [ww.live] : [])))[0]) || void 0 === uw ? void 0 : uw.baselineVersion) && void 0 !== Uw ? Uw : null;
      (0, Fw.useEffect)((() => {
        null !== QP && eP(QP)
      }), [QP]);
      const hP = "mine" === Tw.section,
        EP = (0, qw.v)(mw),
        ZP = ww => {
          "explore" !== Tw.section && (ww.stopPropagation(), ww.preventDefault(), LP({
            section: "explore"
          }))
        };
      return (0, fw.jsxs)("div", {
        className: "ShaderPackBrowse AnimFadeIn",
        children: [(0, fw.jsx)(Qw.b, {
          onClick: oP,
          children: dw(null === pP ? "homePage:backToGames" : "shaderPackListing:backToSettings")
        }), (0, fw.jsxs)("div", {
          className: "ShaderPackBrowseHeader",
          children: [(0, fw.jsxs)("div", {
            className: "ShaderPackBrowseHeaderRow",
            children: [(0, fw.jsx)("h1", {
              className: "VisuallyHidden",
              children: dw("shaderPackListing:title")
            }), (0, fw.jsxs)("div", {
              className: "ShaderPackBrowseTabs",
              children: [(0, fw.jsx)("div", {
                className: jw()("ShaderPackBrowseSort", {
                  Active: "explore" === Tw.section
                }),
                onMouseDownCapture: ZP,
                onTouchEndCapture: ZP,
                children: (0, fw.jsx)(hw.b, {
                  options: ow.A.map((ww => ({
                    value: ww,
                    label: dw(qw.jb[ww])
                  }))),
                  value: Tw.sort,
                  onChange: ww => {
                    LP({
                      section: "explore",
                      sort: ww.value
                    })
                  }
                })
              }), Object.keys(xw).map((ww => (0, fw.jsx)(ew.W, {
                active: Tw.section === ww,
                onClick: () => {
                  LP({
                    section: ww
                  })
                },
                children: dw(xw[ww])
              }, ww)))]
            }), !hP && (0, fw.jsx)("div", {
              className: "ShaderPackBrowseDivider"
            }), !hP && (0, fw.jsxs)("div", {
              className: "ShaderPackBrowseSearch",
              children: [(0, fw.jsx)("div", {
                className: "ShaderPackBrowseSearchIcon",
                children: (0, fw.jsx)(Lw.b, {
                  name: "magnifying-glass"
                })
              }), (0, fw.jsx)(Zw.e, {
                className: "ShaderPackBrowseSearchInput",
                placeholderText: dw("shaderPackListing:searchPlaceholder"),
                maxLength: ow.J,
                defaultValue: Jw,
                domRef: rw,
                onValueChange: Vw,
                onEnter: KP
              }), (0, fw.jsx)(ew.g, {
                onClick: KP,
                children: dw("general:search")
              })]
            }), !hP && (0, fw.jsxs)(ew.W, {
              className: jw()("ShaderPackBrowseFilterToggle", {
                Open: vw
              }),
              pressed: vw,
              onClick: () => {
                Cw(!vw)
              },
              children: [dw("shaderPackListing:filter"), " ", (0, fw.jsx)(Lw.b, {
                name: vw ? "angle-up" : "angle-down"
              })]
            }), (0, fw.jsx)("div", {
              className: "ShaderPackBrowseSpace"
            }), Aw.featureFlags.settings.canUseShaderPacks && (0, fw.jsxs)(ew.n, {
              onClick: () => {
                Hw(qw.ib)
              },
              children: [(0, fw.jsx)(Lw.b, {
                name: "upload"
              }), " ", dw("shaderPackListing:publish")]
            })]
          }), !hP && vw && (0, fw.jsxs)("div", {
            className: "ShaderPackBrowseFeatures",
            children: [qw.E.map((ww => {
              const Pw = (0, qw.l)(Tw, ww),
                Uw = dw(qw.Q[ww]);
              return (0, fw.jsx)(ew.W, {
                className: jw()("ShaderPackBrowseFeature", {
                  Without: "without" === Pw
                }),
                active: "with" === Pw,
                pressed: null !== Pw,
                onClick: () => {
                  yw.current = !0, LP((0, qw.mb)(Tw, ww))
                },
                children: (0, fw.jsxs)("span", {
                  className: "ShaderPackBrowseFeatureLabel",
                  children: [(0, fw.jsxs)("span", {
                    className: "ShaderPackBrowseFeatureReserve",
                    children: [(0, fw.jsx)(Lw.b, {
                      name: "check"
                    }), " ", Uw]
                  }), (0, fw.jsxs)("span", {
                    children: [null !== Pw && (0, fw.jsx)(Lw.b, {
                      name: "with" === Pw ? "check" : "xmark"
                    }), " ", Uw]
                  })]
                })
              }, ww)
            })), EP && (0, fw.jsx)(ew.W, {
              className: jw()("ShaderPackBrowseFeature", {
                Without: "without" === Tw.banned
              }),
              active: "with" === Tw.banned,
              pressed: null !== Tw.banned,
              onClick: () => {
                const ww = "without" === Tw.banned && !yw.current && (0, qw.r)(Tw);
                LP({
                  banned: (0, qw.F)(Tw.banned),
                  ...ww && {
                    withFeatures: [],
                    withoutFeatures: []
                  }
                })
              },
              children: (0, fw.jsxs)("span", {
                className: "ShaderPackBrowseFeatureLabel",
                children: [(0, fw.jsxs)("span", {
                  className: "ShaderPackBrowseFeatureReserve",
                  children: [(0, fw.jsx)(Lw.b, {
                    name: "check"
                  }), " BANNED"]
                }), (0, fw.jsxs)("span", {
                  children: [null !== Tw.banned && (0, fw.jsx)(Lw.b, {
                    name: "with" === Tw.banned ? "check" : "xmark"
                  }), " BANNED"]
                })]
              })
            })]
          })]
        }), (!hP || null !== tP) && (0, fw.jsx)("div", {
          className: "ShaderPackBrowseScenes",
          children: (0, fw.jsx)(iw.d, {
            selected: Sw,
            onSelect: Gw,
            imageUrl: ww => null === tP ? null : (0, ow.t)(aw.clientSideServerUrls.s3Url, tP, ww, "thumb")
          })
        }), (0, fw.jsx)(Yw, {
          results: Xw,
          loading: bw,
          failed: PP,
          onRetry: () => {
            DP((ww => ww + 1))
          },
          view: Tw,
          previewView: Sw
        }), "listing" === (null === Xw || void 0 === Xw ? void 0 : Xw.kind) && (0, fw.jsx)(Ew.b, {
          className: "ShaderPackBrowsePagination",
          page: Xw.page.pageNumber,
          totalPages: Xw.page.totalPages,
          onSetPage: ww => {
            Ow((Pw => {
              (0, tw.k)(Pw, ww)
            }))
          },
          getPageHref: function(ww) {
            const Pw = new URLSearchParams(Rw);
            (0, tw.k)(Pw, ww);
            const Uw = Pw.toString();
            return Uw ? `${Mw.pathname}?${Uw}` : Mw.pathname
          }
        })]
      })
    }
  },
  9579: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => pw
    });
    var Fw = Uw(1390),
      Dw = Uw.n(Fw),
      uw = Uw(1527),
      jw = Uw(1428);

    function pw(ww) {
      let {
        item: Pw,
        className: Uw
      } = ww;
      const {
        t: Fw
      } = (0, uw.F)();
      return null === Pw.renderId || Pw.previewsOutdated ? (0, jw.jsx)("div", {
        className: Dw()("ShaderPackPreviewsNotice", Uw),
        children: (0, jw.jsx)("span", {
          children: Fw(null === Pw.renderId ? "shaderPackListing:screenshotsNotGenerated" : "shaderPackListing:screenshotsNotRegenerated")
        })
      }) : null
    }
  },
  9599: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => Lw
    });
    var Fw = Uw(1390),
      Dw = Uw.n(Fw),
      uw = Uw(7877),
      jw = Uw(1527),
      pw = Uw(7875),
      ow = Uw(1428);

    function Lw(ww) {
      let {
        selected: Pw,
        onSelect: Uw,
        imageUrl: Fw
      } = ww;
      const {
        t: Lw
      } = (0, jw.F)();
      return (0, ow.jsx)("div", {
        className: "ShaderPackViewPicker",
        children: uw.G.map((ww => {
          const uw = Fw(ww);
          return (0, ow.jsxs)("button", {
            type: "button",
            "aria-pressed": ww === Pw,
            className: Dw()("ShaderPackViewOption", {
              Selected: ww === Pw
            }),
            onClick: () => {
              Uw(ww)
            },
            children: [null !== uw && (0, ow.jsx)("img", {
              src: uw,
              alt: "",
              loading: "lazy",
              draggable: !1
            }), (0, ow.jsx)("span", {
              className: "SmallTextBold",
              children: Lw(pw.kb[ww])
            })]
          }, ww)
        }))
      })
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);