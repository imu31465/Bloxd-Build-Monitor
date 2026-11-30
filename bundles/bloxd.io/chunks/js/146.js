export const id = 146;
export const ids = [146];
export const modules = {
  7715: (ss, Qs, fs) => {
    fs.r(Qs), fs.d(Qs, {
      default: () => qs
    });
    var Ts = fs(53),
      ws = fs(1685),
      Ds = fs(1165),
      Ks = fs.n(Ds),
      ls = fs(340),
      Fs = fs(7725),
      vs = fs(1500),
      Us = fs(1672),
      Hs = fs(5610),
      as = fs(1602),
      Bs = fs(4549),
      Os = fs(5612),
      As = fs(1839),
      Ms = fs(5604),
      ys = fs(1183),
      es = fs(20),
      ns = fs(1653),
      Ns = fs(1272),
      cs = fs(101),
      Gs = fs(1260),
      Cs = fs(1491),
      ks = fs(1303),
      hs = fs(7722),
      Zs = fs(7730),
      Ls = fs(1357);

    function ds(ss) {
      let {
        pack: Qs,
        view: fs,
        favourite: Ts,
        notice: ws
      } = ss;
      const {
        width: Ds,
        height: ls
      } = Fs.q.thumb, {
        live: Hs
      } = Qs;
      return (0, Ls.jsx)("div", {
        className: "ShaderPackCard",
        children: (0, Ls.jsxs)("div", {
          className: "ShaderPackCardTile",
          children: [(0, Ls.jsxs)(Us.LinkPreserveSearch, {
            to: (0, hs.ib)(Qs.packId),
            className: "ShaderPackCardLink",
            children: [Hs && (0, Ls.jsx)("img", {
              className: "ShaderPackCardImage",
              src: (0, Fs.s)(Ns.clientSideServerUrls.s3Url, Hs, fs, "thumb"),
              width: Ds,
              height: ls,
              loading: "lazy",
              alt: "",
              draggable: !1
            }), Hs && (0, Ls.jsx)(Zs.c, {
              item: Hs
            }), !Hs && (0, Ls.jsx)("div", {
              className: "ShaderPackCardImage ShaderPackCardImagePending",
              children: (0, Ls.jsx)(vs.e, {
                name: "hourglass"
              })
            }), (0, Ls.jsxs)("div", {
              className: "ShaderPackCardText",
              children: [ws && (0, Ls.jsx)("div", {
                className: Ks()("ShaderPackCardNotice", {
                  Warning: "warning" === ws.tone
                }),
                children: ws.text
              }), (0, Ls.jsx)("div", {
                className: "ShaderPackCardName SmallTextBold",
                children: Qs.name
              })]
            })]
          }), Hs && (0, Ls.jsxs)("div", {
            className: "ShaderPackCardStats",
            children: [(0, Ls.jsxs)("div", {
              className: "ShaderPackCardUses SmallTextBold",
              children: [(0, Ls.jsx)(vs.e, {
                name: "download"
              }), (0, ks.R)(Hs.downloads)]
            }), Ts && (0, Ls.jsx)(as.A, {
              onClick: Ts.onToggle,
              isLiked: !0 === Ts.isFavourite,
              isLoading: null === Ts.isFavourite
            })]
          })]
        })
      })
    }
    var ts = fs(7733);

    function rs(ss) {
      let {
        results: Qs,
        loading: fs,
        failed: Ts,
        onRetry: ws,
        view: Ds,
        previewView: ls
      } = ss;
      const {
        t: Fs
      } = (0, Gs.D)(), vs = (0, ts.k)(), Us = Date.now(), Hs = null === Qs ? 0 : "owned" === Qs.kind ? Qs.packs.length : Qs.page.results.length;
      return (0, Ls.jsxs)("div", {
        className: Ks()("ShaderPackBrowseResults", {
          Loading: fs && null !== Qs
        }),
        children: [fs && null === Qs && (0, Ls.jsx)("div", {
          className: "ShaderPackBrowseMessage",
          children: (0, Ls.jsx)(Cs.c, {})
        }), Ts && (0, Ls.jsxs)("div", {
          className: "ShaderPackBrowseMessage",
          children: [Fs("shaderPackListing:loadFailed"), (0, Ls.jsx)(as.h, {
            onClick: ws,
            children: Fs("general:tryAgain")
          })]
        }), "listing" === (null === Qs || void 0 === Qs ? void 0 : Qs.kind) && Hs > 0 && (0, Ls.jsx)("div", {
          className: "ShaderPackBrowseGrid",
          children: Qs.page.results.map((ss => (0, Ls.jsx)(ds, {
            pack: {
              packId: ss.packId,
              name: ss.name,
              live: ss
            },
            view: ls,
            favourite: {
              isFavourite: vs.isFavourite(ss.packId),
              onToggle: () => {
                vs.toggle(ss.packId)
              }
            }
          }, ss.packId)))
        }), "owned" === (null === Qs || void 0 === Qs ? void 0 : Qs.kind) && Hs > 0 && (0, Ls.jsx)("div", {
          className: "ShaderPackBrowseGrid",
          children: Qs.packs.map((ss => {
            var Qs;
            return (0, Ls.jsx)(ds, {
              pack: ss,
              view: ls,
              notice: ss.owner ? (0, hs.eb)(ss.owner, !(null === (Qs = ss.live) || void 0 === Qs || !Qs.renderId), Us, Fs)[0] : void 0
            }, ss.packId)
          }))
        }), null !== Qs && 0 === Hs && (0, Ls.jsx)("div", {
          className: "ShaderPackBrowseMessage",
          children: Fs(us(Ds))
        })]
      })
    }

    function us(ss) {
      return "mine" === ss.section ? "shaderPackListing:noOwnPacks" : (0, hs.x)(ss) ? "general:noResults" : "favourites" === ss.section ? "shaderPackListing:noFavourites" : "general:noResults"
    }
    var Is = fs(7749);
    const ps = 24,
      xs = {
        favourites: "general:favourites",
        mine: "shaderPackListing:mine"
      };

    function qs() {
      var ss, Qs, fs, Ds;
      const {
        t: Cs
      } = (0, Gs.D)(), ks = (0, Us.useNavigatePreserveSearch)(), Zs = (0, ws.s)(), {
        userContext: ds,
        isUserContextUpdating: us
      } = (0, ys.e)(), [qs, ms] = (0, ts.h)(), [is, Vs] = (0, ts.e)(), Es = (0, Ts.useRef)(!1), [zs, Ys] = (0, Hs.l)(), gs = (0, hs.K)(zs), [bs, Ws] = (0, Ts.useState)(null !== (ss = gs.searchQuery) && void 0 !== ss ? ss : ""), Xs = (0, Ts.useRef)(null), {
        searchQuery: Rs
      } = gs;
      (0, Ts.useEffect)((() => {
        Ws(null !== Rs && void 0 !== Rs ? Rs : ""), Xs.current && (Xs.current.value = null !== Rs && void 0 !== Rs ? Rs : "")
      }), [Rs]);
      const [Ps, os] = (0, Ts.useState)(null), [Ss, sQ] = (0, Ts.useState)(!1), [QQ, fQ] = (0, Ts.useState)(!1), [TQ, wQ] = (0, Ts.useState)(0), DQ = (0, Ts.useRef)(0), KQ = JSON.stringify(gs), lQ = (0, hs.o)();

      function FQ() {
        null !== lQ ? (ks(lQ), es.d.set({
          openEverythingMenuName: ls.p.SETTINGS,
          openSettingsCategory: "UO"
        })) : ks("/")
      }

      function vQ(ss) {
        Ys((Qs => {
          (0, hs.tb)(Qs, {
            ...gs,
            pageNumber: 1,
            ...ss
          })
        }))
      }

      function UQ() {
        const ss = bs.trim() || null;
        vQ({
          searchQuery: ss,
          ...null !== ss && !Es.current && (0, hs.s)(gs) && {
            withFeatures: [],
            withoutFeatures: []
          }
        })
      }(0, Ms.e)(FQ), (0, ts.b)(), (0, Ts.useEffect)((() => {
        if (us) return;
        const ss = ++DQ.current,
          Qs = JSON.parse(KQ);
        sQ(!0), fQ(!1), async function(ss) {
          if ("mine" === ss.section) return {
            kind: "owned",
            packs: await ns.c.getOwnedShaderPacks(ds)
          };
          const Qs = "favourites" === ss.section,
            fs = Qs && (0, hs.s)(ss),
            Ts = await ns.c.getShaderPacks(ds, {
              sort: Qs ? hs.e : ss.sort,
              features: fs ? [] : ss.withFeatures,
              withoutFeatures: fs ? [] : ss.withoutFeatures,
              searchQuery: ss.searchQuery,
              pageNumber: ss.pageNumber,
              pageSize: ps,
              onlyFavourites: Qs,
              banned: (0, hs.t)(ds) ? (0, hs.b)(ss.banned) : void 0
            });
          return {
            kind: "listing",
            page: Ts
          }
        }(Qs).then((Qs => {
          DQ.current === ss && os(Qs)
        })).catch((Qs => {
          DQ.current === ss && (console.error("Failed to get shader packs", Qs), os(null), fQ(!0))
        })).finally((() => {
          DQ.current === ss && sQ(!1)
        }))
      }), [KQ, ds, us, TQ]);
      const [HQ, aQ] = (0, Ts.useState)(null), BQ = null !== (fs = null === (Ds = ("listing" === (null === Ps || void 0 === Ps ? void 0 : Ps.kind) ? Ps.page.results : (null !== (Qs = null === Ps || void 0 === Ps ? void 0 : Ps.packs) && void 0 !== Qs ? Qs : []).flatMap((ss => ss.live ? [ss.live] : [])))[0]) || void 0 === Ds ? void 0 : Ds.baselineVersion) && void 0 !== fs ? fs : null;
      (0, Ts.useEffect)((() => {
        null !== BQ && aQ(BQ)
      }), [BQ]);
      const OQ = "mine" === gs.section,
        AQ = (0, hs.t)(ds),
        MQ = ss => {
          "explore" !== gs.section && (ss.stopPropagation(), ss.preventDefault(), vQ({
            section: "explore"
          }))
        };
      return (0, Ls.jsxs)("div", {
        className: "ShaderPackBrowse AnimFadeIn",
        children: [(0, Ls.jsx)(as.e, {
          onClick: FQ,
          children: Cs(null === lQ ? "homePage:backToGames" : "shaderPackListing:backToSettings")
        }), (0, Ls.jsxs)("div", {
          className: "ShaderPackBrowseHeader",
          children: [(0, Ls.jsxs)("div", {
            className: "ShaderPackBrowseHeaderRow",
            children: [(0, Ls.jsx)("h1", {
              className: "VisuallyHidden",
              children: Cs("shaderPackListing:title")
            }), (0, Ls.jsxs)("div", {
              className: "ShaderPackBrowseTabs",
              children: [(0, Ls.jsx)("div", {
                className: Ks()("ShaderPackBrowseSort", {
                  Active: "explore" === gs.section
                }),
                onMouseDownCapture: MQ,
                onTouchEndCapture: MQ,
                children: (0, Ls.jsx)(Bs.d, {
                  options: Fs.v.map((ss => ({
                    value: ss,
                    label: Cs(hs.lb[ss])
                  }))),
                  value: gs.sort,
                  onChange: ss => {
                    vQ({
                      section: "explore",
                      sort: ss.value
                    })
                  }
                })
              }), Object.keys(xs).map((ss => (0, Ls.jsx)(as.P, {
                active: gs.section === ss,
                onClick: () => {
                  vQ({
                    section: ss
                  })
                },
                children: Cs(xs[ss])
              }, ss)))]
            }), !OQ && (0, Ls.jsx)("div", {
              className: "ShaderPackBrowseDivider"
            }), !OQ && (0, Ls.jsxs)("div", {
              className: "ShaderPackBrowseSearch",
              children: [(0, Ls.jsx)("div", {
                className: "ShaderPackBrowseSearchIcon",
                children: (0, Ls.jsx)(vs.e, {
                  name: "magnifying-glass"
                })
              }), (0, Ls.jsx)(As.e, {
                className: "ShaderPackBrowseSearchInput",
                placeholderText: Cs("shaderPackListing:searchPlaceholder"),
                maxLength: Fs.H,
                defaultValue: bs,
                domRef: Xs,
                onValueChange: Ws,
                onEnter: UQ
              }), (0, Ls.jsx)(as.h, {
                onClick: UQ,
                children: Cs("general:search")
              })]
            }), !OQ && (0, Ls.jsxs)(as.P, {
              className: Ks()("ShaderPackBrowseFilterToggle", {
                Open: is
              }),
              pressed: is,
              onClick: () => {
                Vs(!is)
              },
              children: [Cs("shaderPackListing:filter"), " ", (0, Ls.jsx)(vs.e, {
                name: is ? "angle-up" : "angle-down"
              })]
            }), (0, Ls.jsx)("div", {
              className: "ShaderPackBrowseSpace"
            }), cs.featureFlags.settings.canUseShaderPacks && (0, Ls.jsxs)(as.o, {
              onClick: () => {
                ks(hs.kb)
              },
              children: [(0, Ls.jsx)(vs.e, {
                name: "upload"
              }), " ", Cs("shaderPackListing:publish")]
            })]
          }), !OQ && is && (0, Ls.jsxs)("div", {
            className: "ShaderPackBrowseFeatures",
            children: [hs.D.map((ss => {
              const Qs = (0, hs.i)(gs, ss),
                fs = Cs(hs.S[ss]);
              return (0, Ls.jsx)(as.P, {
                className: Ks()("ShaderPackBrowseFeature", {
                  Without: "without" === Qs
                }),
                active: "with" === Qs,
                pressed: null !== Qs,
                onClick: () => {
                  Es.current = !0, vQ((0, hs.pb)(gs, ss))
                },
                children: (0, Ls.jsxs)("span", {
                  className: "ShaderPackBrowseFeatureLabel",
                  children: [(0, Ls.jsxs)("span", {
                    className: "ShaderPackBrowseFeatureReserve",
                    children: [(0, Ls.jsx)(vs.e, {
                      name: "check"
                    }), " ", fs]
                  }), (0, Ls.jsxs)("span", {
                    children: [null !== Qs && (0, Ls.jsx)(vs.e, {
                      name: "with" === Qs ? "check" : "xmark"
                    }), " ", fs]
                  })]
                })
              }, ss)
            })), AQ && (0, Ls.jsx)(as.P, {
              className: Ks()("ShaderPackBrowseFeature", {
                Without: "without" === gs.banned
              }),
              active: "with" === gs.banned,
              pressed: null !== gs.banned,
              onClick: () => {
                const ss = "without" === gs.banned && !Es.current && (0, hs.s)(gs);
                vQ({
                  banned: (0, hs.H)(gs.banned),
                  ...ss && {
                    withFeatures: [],
                    withoutFeatures: []
                  }
                })
              },
              children: (0, Ls.jsxs)("span", {
                className: "ShaderPackBrowseFeatureLabel",
                children: [(0, Ls.jsxs)("span", {
                  className: "ShaderPackBrowseFeatureReserve",
                  children: [(0, Ls.jsx)(vs.e, {
                    name: "check"
                  }), " BANNED"]
                }), (0, Ls.jsxs)("span", {
                  children: [null !== gs.banned && (0, Ls.jsx)(vs.e, {
                    name: "with" === gs.banned ? "check" : "xmark"
                  }), " BANNED"]
                })]
              })
            })]
          })]
        }), (!OQ || null !== HQ) && (0, Ls.jsx)("div", {
          className: "ShaderPackBrowseScenes",
          children: (0, Ls.jsx)(Is.b, {
            selected: qs,
            onSelect: ms,
            imageUrl: ss => null === HQ ? null : (0, Fs.o)(Ns.clientSideServerUrls.s3Url, HQ, ss, "thumb")
          })
        }), (0, Ls.jsx)(rs, {
          results: Ps,
          loading: Ss,
          failed: QQ,
          onRetry: () => {
            wQ((ss => ss + 1))
          },
          view: gs,
          previewView: qs
        }), "listing" === (null === Ps || void 0 === Ps ? void 0 : Ps.kind) && (0, Ls.jsx)(Os.b, {
          className: "ShaderPackBrowsePagination",
          page: Ps.page.pageNumber,
          totalPages: Ps.page.totalPages,
          onSetPage: ss => {
            Ys((Qs => {
              (0, Hs.i)(Qs, ss)
            }))
          },
          getPageHref: function(ss) {
            const Qs = new URLSearchParams(zs);
            (0, Hs.i)(Qs, ss);
            const fs = Qs.toString();
            return fs ? `${Zs.pathname}?${fs}` : Zs.pathname
          }
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);