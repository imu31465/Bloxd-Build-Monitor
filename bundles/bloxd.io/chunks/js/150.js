export const id = 150;
export const ids = [150];
export const modules = {
  8477: (ss, Cs, ts) => {
    ts.r(Cs), ts.d(Cs, {
      default: () => Ls
    });
    var ks = ts(49),
      os = ts(1853),
      Es = ts(1325),
      Ps = ts.n(Es),
      Os = ts(392),
      zs = ts(8486),
      hs = ts(1679),
      ps = ts(1839),
      xs = ts(6004),
      Ds = ts(1766),
      qs = ts(5070),
      fs = ts(6006),
      Hs = ts(2025),
      Ts = ts(5995),
      Ms = ts(1343),
      ws = ts(12),
      Xs = ts(1824),
      As = ts(1438),
      Ss = ts(91),
      us = ts(1428),
      ns = ts(1778),
      vs = ts(380),
      ls = ts(8484),
      Vs = ts(8494),
      Gs = ts(1516);

    function as(ss) {
      let {
        pack: Cs,
        view: ts,
        favourite: ks,
        notice: os
      } = ss;
      const {
        width: Es,
        height: Os
      } = zs.x.thumb, {
        live: xs
      } = Cs;
      return (0, Gs.jsx)("div", {
        className: "ShaderPackCard",
        children: (0, Gs.jsxs)("div", {
          className: "ShaderPackCardTile",
          children: [(0, Gs.jsxs)(ps.LinkPreserveSearch, {
            to: (0, ls.S)(Cs.packId),
            className: "ShaderPackCardLink",
            children: [xs && (0, Gs.jsx)("img", {
              className: "ShaderPackCardImage",
              src: (0, zs.B)(As.clientSideServerUrls.s3Url, xs, ts, "thumb"),
              width: Es,
              height: Os,
              loading: "lazy",
              alt: "",
              draggable: !1
            }), xs && (0, Gs.jsx)(Vs.e, {
              item: xs
            }), !xs && (0, Gs.jsx)("div", {
              className: "ShaderPackCardImage ShaderPackCardImagePending",
              children: (0, Gs.jsx)(hs.c, {
                name: "hourglass"
              })
            }), (0, Gs.jsxs)("div", {
              className: "ShaderPackCardText",
              children: [os && (0, Gs.jsx)("div", {
                className: Ps()("ShaderPackCardNotice", {
                  Warning: "warning" === os.tone
                }),
                children: os.text
              }), (0, Gs.jsx)("div", {
                className: "ShaderPackCardName SmallTextBold",
                children: Cs.name
              })]
            })]
          }), xs && (0, Gs.jsxs)("div", {
            className: "ShaderPackCardStats",
            children: [(0, Gs.jsxs)("div", {
              className: "ShaderPackCardUses SmallTextBold",
              children: [(0, Gs.jsx)(hs.c, {
                name: "download"
              }), (0, vs.J)(xs.downloads)]
            }), ks && (0, Gs.jsx)(Ds.w, {
              onClick: ks.onToggle,
              isLiked: !0 === ks.isFavourite,
              isLoading: null === ks.isFavourite
            })]
          })]
        })
      })
    }
    var Fs = ts(8501);

    function Bs(ss) {
      let {
        results: Cs,
        loading: ts,
        failed: ks,
        onRetry: os,
        view: Es,
        previewView: Os
      } = ss;
      const {
        t: zs
      } = (0, us.F)(), hs = (0, Fs.k)(), ps = Date.now(), xs = null === Cs ? 0 : "owned" === Cs.kind ? Cs.packs.length : Cs.page.results.length;
      return (0, Gs.jsxs)("div", {
        className: Ps()("ShaderPackBrowseResults", {
          Loading: ts && null !== Cs
        }),
        children: [ts && null === Cs && (0, Gs.jsx)("div", {
          className: "ShaderPackBrowseMessage",
          children: (0, Gs.jsx)(ns.b, {})
        }), ks && (0, Gs.jsxs)("div", {
          className: "ShaderPackBrowseMessage",
          children: [zs("shaderPackListing:loadFailed"), (0, Gs.jsx)(Ds.c, {
            onClick: os,
            children: zs("general:tryAgain")
          })]
        }), "listing" === (null === Cs || void 0 === Cs ? void 0 : Cs.kind) && xs > 0 && (0, Gs.jsx)("div", {
          className: "ShaderPackBrowseGrid",
          children: Cs.page.results.map((ss => (0, Gs.jsx)(as, {
            pack: {
              packId: ss.packId,
              name: ss.name,
              live: ss
            },
            view: Os,
            favourite: {
              isFavourite: hs.isFavourite(ss.packId),
              onToggle: () => {
                hs.toggle(ss.packId)
              }
            }
          }, ss.packId)))
        }), "owned" === (null === Cs || void 0 === Cs ? void 0 : Cs.kind) && xs > 0 && (0, Gs.jsx)("div", {
          className: "ShaderPackBrowseGrid",
          children: Cs.packs.map((ss => {
            var Cs;
            return (0, Gs.jsx)(as, {
              pack: ss,
              view: Os,
              notice: ss.owner ? (0, ls.P)(ss.owner, !(null === (Cs = ss.live) || void 0 === Cs || !Cs.renderId), ps, zs)[0] : void 0
            }, ss.packId)
          }))
        }), null !== Cs && 0 === xs && (0, Gs.jsx)("div", {
          className: "ShaderPackBrowseMessage",
          children: zs(bs(Es))
        })]
      })
    }

    function bs(ss) {
      return "mine" === ss.section ? "shaderPackListing:noOwnPacks" : (0, ls.t)(ss) ? "general:noResults" : "favourites" === ss.section ? "shaderPackListing:noFavourites" : "general:noResults"
    }
    var cs = ts(8512);
    const Ks = 24,
      Rs = {
        favourites: "general:favourites",
        mine: "shaderPackListing:mine"
      };

    function Ls() {
      var ss, Cs, ts, Es;
      const {
        t: ns
      } = (0, us.F)(), vs = (0, ps.useNavigatePreserveSearch)(), Vs = (0, os.r)(), {
        userContext: as,
        isUserContextUpdating: bs
      } = (0, Ms.b)(), [Ls, gs] = (0, Fs.j)(), [Us, ys] = (0, Fs.f)(), Ws = (0, ks.useRef)(!1), [is, rs] = (0, xs.m)(), Zs = (0, ls.x)(is), [Qs, Is] = (0, ks.useState)(null !== (ss = Zs.searchQuery) && void 0 !== ss ? ss : ""), Ys = (0, ks.useRef)(null), {
        searchQuery: ds
      } = Zs;
      (0, ks.useEffect)((() => {
        Is(null !== ds && void 0 !== ds ? ds : ""), Ys.current && (Ys.current.value = null !== ds && void 0 !== ds ? ds : "")
      }), [ds]);
      const [es, Ns] = (0, ks.useState)(null), [ms, sC] = (0, ks.useState)(!1), [CC, tC] = (0, ks.useState)(!1), [kC, oC] = (0, ks.useState)(0), EC = (0, ks.useRef)(0), PC = JSON.stringify(Zs), OC = (0, ls.m)();

      function zC() {
        null !== OC ? (vs(OC), ws.c.set({
          openEverythingMenuName: Os.l.SETTINGS,
          openSettingsCategory: "Wf"
        })) : vs("/")
      }

      function hC(ss) {
        rs((Cs => {
          (0, ls.$)(Cs, {
            ...Zs,
            pageNumber: 1,
            ...ss
          })
        }))
      }

      function pC() {
        const ss = Qs.trim() || null;
        hC({
          searchQuery: ss,
          ...null !== ss && !Ws.current && (0, ls.o)(Zs) && {
            withFeatures: [],
            withoutFeatures: []
          }
        })
      }(0, Ts.d)(zC), (0, Fs.d)(), (0, ks.useEffect)((() => {
        if (bs) return;
        const ss = ++EC.current,
          Cs = JSON.parse(PC);
        sC(!0), tC(!1), async function(ss) {
          if ("mine" === ss.section) return {
            kind: "owned",
            packs: await Xs.e.getOwnedShaderPacks(as)
          };
          const Cs = "favourites" === ss.section,
            ts = Cs && (0, ls.o)(ss),
            ks = await Xs.e.getShaderPacks(as, {
              sort: Cs ? ls.c : ss.sort,
              features: ts ? [] : ss.withFeatures,
              withoutFeatures: ts ? [] : ss.withoutFeatures,
              searchQuery: ss.searchQuery,
              pageNumber: ss.pageNumber,
              pageSize: Ks,
              onlyFavourites: Cs,
              banned: (0, ls.r)(as) ? (0, ls.b)(ss.banned) : void 0
            });
          return {
            kind: "listing",
            page: ks
          }
        }(Cs).then((Cs => {
          EC.current === ss && Ns(Cs)
        })).catch((Cs => {
          EC.current === ss && (console.error("Failed to get shader packs", Cs), Ns(null), tC(!0))
        })).finally((() => {
          EC.current === ss && sC(!1)
        }))
      }), [PC, as, bs, kC]);
      const [xC, DC] = (0, ks.useState)(null), qC = null !== (ts = null === (Es = ("listing" === (null === es || void 0 === es ? void 0 : es.kind) ? es.page.results : (null !== (Cs = null === es || void 0 === es ? void 0 : es.packs) && void 0 !== Cs ? Cs : []).flatMap((ss => ss.live ? [ss.live] : [])))[0]) || void 0 === Es ? void 0 : Es.baselineVersion) && void 0 !== ts ? ts : null;
      (0, ks.useEffect)((() => {
        null !== qC && DC(qC)
      }), [qC]);
      const fC = "mine" === Zs.section,
        HC = (0, ls.r)(as),
        TC = ss => {
          "explore" !== Zs.section && (ss.stopPropagation(), ss.preventDefault(), hC({
            section: "explore"
          }))
        };
      return (0, Gs.jsxs)("div", {
        className: "ShaderPackBrowse AnimFadeIn",
        children: [(0, Gs.jsx)(Ds.b, {
          onClick: zC,
          children: ns(null === OC ? "homePage:backToGames" : "shaderPackListing:backToSettings")
        }), (0, Gs.jsxs)("div", {
          className: "ShaderPackBrowseHeader",
          children: [(0, Gs.jsxs)("div", {
            className: "ShaderPackBrowseHeaderRow",
            children: [(0, Gs.jsx)("h1", {
              className: "VisuallyHidden",
              children: ns("shaderPackListing:title")
            }), (0, Gs.jsxs)("div", {
              className: "ShaderPackBrowseTabs",
              children: [(0, Gs.jsx)("div", {
                className: Ps()("ShaderPackBrowseSort", {
                  Active: "explore" === Zs.section
                }),
                onMouseDownCapture: TC,
                onTouchEndCapture: TC,
                children: (0, Gs.jsx)(qs.b, {
                  options: zs.D.map((ss => ({
                    value: ss,
                    label: ns(ls.U[ss])
                  }))),
                  value: Zs.sort,
                  onChange: ss => {
                    hC({
                      section: "explore",
                      sort: ss.value
                    })
                  }
                })
              }), Object.keys(Rs).map((ss => (0, Gs.jsx)(Ds.P, {
                active: Zs.section === ss,
                onClick: () => {
                  hC({
                    section: ss
                  })
                },
                children: ns(Rs[ss])
              }, ss)))]
            }), !fC && (0, Gs.jsx)("div", {
              className: "ShaderPackBrowseDivider"
            }), !fC && (0, Gs.jsxs)("div", {
              className: "ShaderPackBrowseSearch",
              children: [(0, Gs.jsx)("div", {
                className: "ShaderPackBrowseSearchIcon",
                children: (0, Gs.jsx)(hs.c, {
                  name: "magnifying-glass"
                })
              }), (0, Gs.jsx)(Hs.c, {
                className: "ShaderPackBrowseSearchInput",
                placeholderText: ns("shaderPackListing:searchPlaceholder"),
                maxLength: zs.M,
                defaultValue: Qs,
                domRef: Ys,
                onValueChange: Is,
                onEnter: pC
              }), (0, Gs.jsx)(Ds.c, {
                onClick: pC,
                children: ns("general:search")
              })]
            }), !fC && (0, Gs.jsxs)(Ds.P, {
              className: Ps()("ShaderPackBrowseFilterToggle", {
                Open: Us
              }),
              pressed: Us,
              onClick: () => {
                ys(!Us)
              },
              children: [ns("shaderPackListing:filter"), " ", (0, Gs.jsx)(hs.c, {
                name: Us ? "angle-up" : "angle-down"
              })]
            }), (0, Gs.jsx)("div", {
              className: "ShaderPackBrowseSpace"
            }), Ss.featureFlags.settings.canUseShaderPacks && (0, Gs.jsxs)(Ds.h, {
              onClick: () => {
                vs(ls.T)
              },
              children: [(0, Gs.jsx)(hs.c, {
                name: "upload"
              }), " ", ns("shaderPackListing:publish")]
            })]
          }), !fC && Us && (0, Gs.jsxs)("div", {
            className: "ShaderPackBrowseFeatures",
            children: [ls.v.map((ss => {
              const Cs = (0, ls.e)(Zs, ss),
                ts = ns(ls.E[ss]);
              return (0, Gs.jsx)(Ds.P, {
                className: Ps()("ShaderPackBrowseFeature", {
                  Without: "without" === Cs
                }),
                active: "with" === Cs,
                pressed: null !== Cs,
                onClick: () => {
                  Ws.current = !0, hC((0, ls.Z)(Zs, ss))
                },
                children: (0, Gs.jsxs)("span", {
                  className: "ShaderPackBrowseFeatureLabel",
                  children: [(0, Gs.jsxs)("span", {
                    className: "ShaderPackBrowseFeatureReserve",
                    children: [(0, Gs.jsx)(hs.c, {
                      name: "check"
                    }), " ", ts]
                  }), (0, Gs.jsxs)("span", {
                    children: [null !== Cs && (0, Gs.jsx)(hs.c, {
                      name: "with" === Cs ? "check" : "xmark"
                    }), " ", ts]
                  })]
                })
              }, ss)
            })), HC && (0, Gs.jsx)(Ds.P, {
              className: Ps()("ShaderPackBrowseFeature", {
                Without: "without" === Zs.banned
              }),
              active: "with" === Zs.banned,
              pressed: null !== Zs.banned,
              onClick: () => {
                const ss = "without" === Zs.banned && !Ws.current && (0, ls.o)(Zs);
                hC({
                  banned: (0, ls.w)(Zs.banned),
                  ...ss && {
                    withFeatures: [],
                    withoutFeatures: []
                  }
                })
              },
              children: (0, Gs.jsxs)("span", {
                className: "ShaderPackBrowseFeatureLabel",
                children: [(0, Gs.jsxs)("span", {
                  className: "ShaderPackBrowseFeatureReserve",
                  children: [(0, Gs.jsx)(hs.c, {
                    name: "check"
                  }), " BANNED"]
                }), (0, Gs.jsxs)("span", {
                  children: [null !== Zs.banned && (0, Gs.jsx)(hs.c, {
                    name: "with" === Zs.banned ? "check" : "xmark"
                  }), " BANNED"]
                })]
              })
            })]
          })]
        }), (!fC || null !== xC) && (0, Gs.jsx)("div", {
          className: "ShaderPackBrowseScenes",
          children: (0, Gs.jsx)(cs.d, {
            selected: Ls,
            onSelect: gs,
            imageUrl: ss => null === xC ? null : (0, zs.s)(As.clientSideServerUrls.s3Url, xC, ss, "thumb")
          })
        }), (0, Gs.jsx)(Bs, {
          results: es,
          loading: ms,
          failed: CC,
          onRetry: () => {
            oC((ss => ss + 1))
          },
          view: Zs,
          previewView: Ls
        }), "listing" === (null === es || void 0 === es ? void 0 : es.kind) && (0, Gs.jsx)(fs.d, {
          className: "ShaderPackBrowsePagination",
          page: es.page.pageNumber,
          totalPages: es.page.totalPages,
          onSetPage: ss => {
            rs((Cs => {
              (0, xs.j)(Cs, ss)
            }))
          },
          getPageHref: function(ss) {
            const Cs = new URLSearchParams(is);
            (0, xs.j)(Cs, ss);
            const ts = Cs.toString();
            return ts ? `${Vs.pathname}?${ts}` : Vs.pathname
          }
        })]
      })
    }
  },
  8494: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => Os
    });
    var ks = ts(1325),
      os = ts.n(ks),
      Es = ts(1428),
      Ps = ts(1516);

    function Os(ss) {
      let {
        item: Cs,
        className: ts
      } = ss;
      const {
        t: ks
      } = (0, Es.F)();
      return null === Cs.renderId || Cs.previewsOutdated ? (0, Ps.jsx)("div", {
        className: os()("ShaderPackPreviewsNotice", ts),
        children: (0, Ps.jsx)("span", {
          children: ks(null === Cs.renderId ? "shaderPackListing:screenshotsNotGenerated" : "shaderPackListing:screenshotsNotRegenerated")
        })
      }) : null
    }
  },
  8512: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => hs
    });
    var ks = ts(1325),
      os = ts.n(ks),
      Es = ts(8486),
      Ps = ts(1428),
      Os = ts(8484),
      zs = ts(1516);

    function hs(ss) {
      let {
        selected: Cs,
        onSelect: ts,
        imageUrl: ks
      } = ss;
      const {
        t: hs
      } = (0, Ps.F)();
      return (0, zs.jsx)("div", {
        className: "ShaderPackViewPicker",
        children: Es.I.map((ss => {
          const Es = ks(ss);
          return (0, zs.jsxs)("button", {
            type: "button",
            "aria-pressed": ss === Cs,
            className: os()("ShaderPackViewOption", {
              Selected: ss === Cs
            }),
            onClick: () => {
              ts(ss)
            },
            children: [null !== Es && (0, zs.jsx)("img", {
              src: Es,
              alt: "",
              loading: "lazy",
              draggable: !1
            }), (0, zs.jsx)("span", {
              className: "SmallTextBold",
              children: hs(Os.V[ss])
            })]
          }, ss)
        }))
      })
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);