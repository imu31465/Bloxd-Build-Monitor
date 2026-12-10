export const id = 156;
export const ids = [156];
export const modules = {
  8801: (ss, ws, Gs) => {
    Gs.r(ws), Gs.d(ws, {
      default: () => ts
    });
    var us = Gs(67),
      ns = Gs(1826),
      cs = Gs(1294),
      Es = Gs.n(cs),
      Ks = Gs(405),
      bs = Gs(8819),
      os = Gs(1656),
      Zs = Gs(1817),
      Us = Gs(6382),
      Ps = Gs(1733),
      xs = Gs(5450),
      qs = Gs(6389),
      ks = Gs(2034),
      Qs = Gs(6376),
      Ms = Gs(1311),
      ls = Gs(22),
      Cs = Gs(1798),
      ms = Gs(1396),
      gs = Gs(100),
      rs = Gs(1389),
      Ds = Gs(1749),
      ys = Gs(394),
      Fs = Gs(8810),
      zs = Gs(8824),
      Os = Gs(1481);

    function Is(ss) {
      let {
        pack: ws,
        view: Gs,
        favourite: us,
        notice: ns
      } = ss;
      const {
        width: cs,
        height: Ks
      } = bs.u.thumb, {
        live: Us
      } = ws;
      return (0, Os.jsx)("div", {
        className: "ShaderPackCard",
        children: (0, Os.jsxs)("div", {
          className: "ShaderPackCardTile",
          children: [(0, Os.jsxs)(Zs.LinkPreserveSearch, {
            to: (0, Fs.$)(ws.packId),
            className: "ShaderPackCardLink",
            children: [Us && (0, Os.jsx)("img", {
              className: "ShaderPackCardImage",
              src: (0, bs.v)(ms.clientSideServerUrls.s3Url, Us, Gs, "thumb"),
              width: cs,
              height: Ks,
              loading: "lazy",
              alt: "",
              draggable: !1
            }), Us && (0, Os.jsx)(zs.c, {
              item: Us
            }), !Us && (0, Os.jsx)("div", {
              className: "ShaderPackCardImage ShaderPackCardImagePending",
              children: (0, Os.jsx)(os.e, {
                name: "hourglass"
              })
            }), (0, Os.jsxs)("div", {
              className: "ShaderPackCardText",
              children: [ns && (0, Os.jsx)("div", {
                className: Es()("ShaderPackCardNotice", {
                  Warning: "warning" === ns.tone
                }),
                children: ns.text
              }), (0, Os.jsx)("div", {
                className: "ShaderPackCardName SmallTextBold",
                children: ws.name
              })]
            })]
          }), Us && (0, Os.jsxs)("div", {
            className: "ShaderPackCardStats",
            children: [(0, Os.jsxs)("div", {
              className: "ShaderPackCardUses SmallTextBold",
              children: [(0, Os.jsx)(os.e, {
                name: "download"
              }), (0, ys.I)(Us.downloads)]
            }), us && (0, Os.jsx)(Ps.z, {
              onClick: us.onToggle,
              isLiked: !0 === us.isFavourite,
              isLoading: null === us.isFavourite
            })]
          })]
        })
      })
    }
    var es = Gs(8831);

    function Bs(ss) {
      let {
        results: ws,
        loading: Gs,
        failed: us,
        onRetry: ns,
        view: cs,
        previewView: Ks
      } = ss;
      const {
        t: bs
      } = (0, rs.B)(), os = (0, es.k)(), Zs = Date.now(), Us = null === ws ? 0 : "owned" === ws.kind ? ws.packs.length : ws.page.results.length;
      return (0, Os.jsxs)("div", {
        className: Es()("ShaderPackBrowseResults", {
          Loading: Gs && null !== ws
        }),
        children: [Gs && null === ws && (0, Os.jsx)("div", {
          className: "ShaderPackBrowseMessage",
          children: (0, Os.jsx)(Ds.d, {})
        }), us && (0, Os.jsxs)("div", {
          className: "ShaderPackBrowseMessage",
          children: [bs("shaderPackListing:loadFailed"), (0, Os.jsx)(Ps.h, {
            onClick: ns,
            children: bs("general:tryAgain")
          })]
        }), "listing" === (null === ws || void 0 === ws ? void 0 : ws.kind) && Us > 0 && (0, Os.jsx)("div", {
          className: "ShaderPackBrowseGrid",
          children: ws.page.results.map((ss => (0, Os.jsx)(Is, {
            pack: {
              packId: ss.packId,
              name: ss.name,
              live: ss
            },
            view: Ks,
            favourite: {
              isFavourite: os.isFavourite(ss.packId),
              onToggle: () => {
                os.toggle(ss.packId)
              }
            }
          }, ss.packId)))
        }), "owned" === (null === ws || void 0 === ws ? void 0 : ws.kind) && Us > 0 && (0, Os.jsx)("div", {
          className: "ShaderPackBrowseGrid",
          children: ws.packs.map((ss => {
            var ws;
            return (0, Os.jsx)(Is, {
              pack: ss,
              view: Ks,
              notice: ss.owner ? (0, Fs.Y)(ss.owner, !(null === (ws = ss.live) || void 0 === ws || !ws.renderId), Zs, bs)[0] : void 0
            }, ss.packId)
          }))
        }), null !== ws && 0 === Us && (0, Os.jsx)("div", {
          className: "ShaderPackBrowseMessage",
          children: bs(Hs(cs))
        })]
      })
    }

    function Hs(ss) {
      return "mine" === ss.section ? "shaderPackListing:noOwnPacks" : (0, Fs.u)(ss) ? "general:noResults" : "favourites" === ss.section ? "shaderPackListing:noFavourites" : "general:noResults"
    }
    var Ts = Gs(8842);
    const hs = 24,
      Ss = {
        favourites: "general:favourites",
        mine: "shaderPackListing:mine"
      };

    function ts() {
      var ss, ws, Gs, cs;
      const {
        t: Ds
      } = (0, rs.B)(), ys = (0, Zs.useNavigatePreserveSearch)(), zs = (0, ns.p)(), {
        userContext: Is,
        isUserContextUpdating: Hs
      } = (0, Ms.d)(), [ts, Rs] = (0, es.i)(), [Ws, Vs] = (0, es.h)(), Ls = (0, us.useRef)(!1), [ps, vs] = (0, Us.m)(), Ys = (0, Fs.G)(ps), [as, fs] = (0, us.useState)(null !== (ss = Ys.searchQuery) && void 0 !== ss ? ss : ""), Ns = (0, us.useRef)(null), {
        searchQuery: Xs
      } = Ys;
      (0, us.useEffect)((() => {
        fs(null !== Xs && void 0 !== Xs ? Xs : ""), Ns.current && (Ns.current.value = null !== Xs && void 0 !== Xs ? Xs : "")
      }), [Xs]);
      const [As, ds] = (0, us.useState)(null), [is, sw] = (0, us.useState)(!1), [ww, Gw] = (0, us.useState)(!1), [uw, nw] = (0, us.useState)(0), Ew = (0, us.useRef)(0), Jw = JSON.stringify(Ys), Kw = (0, Fs.m)();

      function jw() {
        null !== Kw ? (ys(Kw), ls.e.set({
          openEverythingMenuName: Ks.u.SETTINGS,
          openSettingsCategory: "zP"
        })) : ys("/")
      }

      function bw(ss) {
        vs((ws => {
          (0, Fs.lb)(ws, {
            ...Ys,
            pageNumber: 1,
            ...ss
          })
        }))
      }

      function ow() {
        const ss = as.trim() || null;
        bw({
          searchQuery: ss,
          ...null !== ss && !Ls.current && (0, Fs.p)(Ys) && {
            withFeatures: [],
            withoutFeatures: []
          }
        })
      }(0, Qs.d)(jw), (0, es.d)(), (0, us.useEffect)((() => {
        if (Hs) return;
        const ss = ++Ew.current,
          ws = JSON.parse(Jw);
        sw(!0), Gw(!1), async function(ss) {
          if ("mine" === ss.section) return {
            kind: "owned",
            packs: await Cs.e.getOwnedShaderPacks(Is)
          };
          const ws = "favourites" === ss.section,
            Gs = ws && (0, Fs.p)(ss),
            us = await Cs.e.getShaderPacks(Is, {
              sort: ws ? Fs.f : ss.sort,
              features: Gs ? [] : ss.withFeatures,
              withoutFeatures: Gs ? [] : ss.withoutFeatures,
              searchQuery: ss.searchQuery,
              pageNumber: ss.pageNumber,
              pageSize: hs,
              onlyFavourites: ws,
              banned: (0, Fs.s)(Is) ? (0, Fs.b)(ss.banned) : void 0
            });
          return {
            kind: "listing",
            page: us
          }
        }(ws).then((ws => {
          Ew.current === ss && ds(ws)
        })).catch((ws => {
          Ew.current === ss && (console.error("Failed to get shader packs", ws), ds(null), Gw(!0))
        })).finally((() => {
          Ew.current === ss && sw(!1)
        }))
      }), [Jw, Is, Hs, uw]);
      const [Zw, Uw] = (0, us.useState)(null), Pw = null !== (Gs = null === (cs = ("listing" === (null === As || void 0 === As ? void 0 : As.kind) ? As.page.results : (null !== (ws = null === As || void 0 === As ? void 0 : As.packs) && void 0 !== ws ? ws : []).flatMap((ss => ss.live ? [ss.live] : [])))[0]) || void 0 === cs ? void 0 : cs.baselineVersion) && void 0 !== Gs ? Gs : null;
      (0, us.useEffect)((() => {
        null !== Pw && Uw(Pw)
      }), [Pw]);
      const xw = "mine" === Ys.section,
        qw = (0, Fs.s)(Is),
        kw = ss => {
          "explore" !== Ys.section && (ss.stopPropagation(), ss.preventDefault(), bw({
            section: "explore"
          }))
        };
      return (0, Os.jsxs)("div", {
        className: "ShaderPackBrowse AnimFadeIn",
        children: [(0, Os.jsx)(Ps.d, {
          onClick: jw,
          children: Ds(null === Kw ? "homePage:backToGames" : "shaderPackListing:backToSettings")
        }), (0, Os.jsxs)("div", {
          className: "ShaderPackBrowseHeader",
          children: [(0, Os.jsxs)("div", {
            className: "ShaderPackBrowseHeaderRow",
            children: [(0, Os.jsx)("h1", {
              className: "VisuallyHidden",
              children: Ds("shaderPackListing:title")
            }), (0, Os.jsxs)("div", {
              className: "ShaderPackBrowseTabs",
              children: [(0, Os.jsx)("div", {
                className: Es()("ShaderPackBrowseSort", {
                  Active: "explore" === Ys.section
                }),
                onMouseDownCapture: kw,
                onTouchEndCapture: kw,
                children: (0, Os.jsx)(xs.b, {
                  options: bs.y.map((ss => ({
                    value: ss,
                    label: Ds(Fs.cb[ss])
                  }))),
                  value: Ys.sort,
                  onChange: ss => {
                    bw({
                      section: "explore",
                      sort: ss.value
                    })
                  }
                })
              }), Object.keys(Ss).map((ss => (0, Os.jsx)(Ps.cb, {
                active: Ys.section === ss,
                onClick: () => {
                  bw({
                    section: ss
                  })
                },
                children: Ds(Ss[ss])
              }, ss)))]
            }), !xw && (0, Os.jsx)("div", {
              className: "ShaderPackBrowseDivider"
            }), !xw && (0, Os.jsxs)("div", {
              className: "ShaderPackBrowseSearch",
              children: [(0, Os.jsx)("div", {
                className: "ShaderPackBrowseSearchIcon",
                children: (0, Os.jsx)(os.e, {
                  name: "magnifying-glass"
                })
              }), (0, Os.jsx)(ks.c, {
                className: "ShaderPackBrowseSearchInput",
                placeholderText: Ds("shaderPackListing:searchPlaceholder"),
                maxLength: bs.J,
                defaultValue: as,
                domRef: Ns,
                onValueChange: fs,
                onEnter: ow
              }), (0, Os.jsx)(Ps.h, {
                onClick: ow,
                children: Ds("general:search")
              })]
            }), !xw && (0, Os.jsxs)(Ps.cb, {
              className: Es()("ShaderPackBrowseFilterToggle", {
                Open: Ws
              }),
              pressed: Ws,
              onClick: () => {
                Vs(!Ws)
              },
              children: [Ds("shaderPackListing:filter"), " ", (0, Os.jsx)(os.e, {
                name: Ws ? "angle-up" : "angle-down"
              })]
            }), (0, Os.jsx)("div", {
              className: "ShaderPackBrowseSpace"
            }), gs.featureFlags.settings.canUseShaderPacks && (0, Os.jsxs)(Ps.q, {
              onClick: () => {
                ys(Fs.bb)
              },
              children: [(0, Os.jsx)(os.e, {
                name: "upload"
              }), " ", Ds("shaderPackListing:publish")]
            })]
          }), !xw && Ws && (0, Os.jsxs)("div", {
            className: "ShaderPackBrowseFeatures",
            children: [Fs.A.map((ss => {
              const ws = (0, Fs.h)(Ys, ss),
                Gs = Ds(Fs.O[ss]);
              return (0, Os.jsx)(Ps.cb, {
                className: Es()("ShaderPackBrowseFeature", {
                  Without: "without" === ws
                }),
                active: "with" === ws,
                pressed: null !== ws,
                onClick: () => {
                  Ls.current = !0, bw((0, Fs.kb)(Ys, ss))
                },
                children: (0, Os.jsxs)("span", {
                  className: "ShaderPackBrowseFeatureLabel",
                  children: [(0, Os.jsxs)("span", {
                    className: "ShaderPackBrowseFeatureReserve",
                    children: [(0, Os.jsx)(os.e, {
                      name: "check"
                    }), " ", Gs]
                  }), (0, Os.jsxs)("span", {
                    children: [null !== ws && (0, Os.jsx)(os.e, {
                      name: "with" === ws ? "check" : "xmark"
                    }), " ", Gs]
                  })]
                })
              }, ss)
            })), qw && (0, Os.jsx)(Ps.cb, {
              className: Es()("ShaderPackBrowseFeature", {
                Without: "without" === Ys.banned
              }),
              active: "with" === Ys.banned,
              pressed: null !== Ys.banned,
              onClick: () => {
                const ss = "without" === Ys.banned && !Ls.current && (0, Fs.p)(Ys);
                bw({
                  banned: (0, Fs.E)(Ys.banned),
                  ...ss && {
                    withFeatures: [],
                    withoutFeatures: []
                  }
                })
              },
              children: (0, Os.jsxs)("span", {
                className: "ShaderPackBrowseFeatureLabel",
                children: [(0, Os.jsxs)("span", {
                  className: "ShaderPackBrowseFeatureReserve",
                  children: [(0, Os.jsx)(os.e, {
                    name: "check"
                  }), " BANNED"]
                }), (0, Os.jsxs)("span", {
                  children: [null !== Ys.banned && (0, Os.jsx)(os.e, {
                    name: "with" === Ys.banned ? "check" : "xmark"
                  }), " BANNED"]
                })]
              })
            })]
          })]
        }), (!xw || null !== Zw) && (0, Os.jsx)("div", {
          className: "ShaderPackBrowseScenes",
          children: (0, Os.jsx)(Ts.e, {
            selected: ts,
            onSelect: Rs,
            imageUrl: ss => null === Zw ? null : (0, bs.r)(ms.clientSideServerUrls.s3Url, Zw, ss, "thumb")
          })
        }), (0, Os.jsx)(Bs, {
          results: As,
          loading: is,
          failed: ww,
          onRetry: () => {
            nw((ss => ss + 1))
          },
          view: Ys,
          previewView: ts
        }), "listing" === (null === As || void 0 === As ? void 0 : As.kind) && (0, Os.jsx)(qs.b, {
          className: "ShaderPackBrowsePagination",
          page: As.page.pageNumber,
          totalPages: As.page.totalPages,
          onSetPage: ss => {
            vs((ws => {
              (0, Us.i)(ws, ss)
            }))
          },
          getPageHref: function(ss) {
            const ws = new URLSearchParams(ps);
            (0, Us.i)(ws, ss);
            const Gs = ws.toString();
            return Gs ? `${zs.pathname}?${Gs}` : zs.pathname
          }
        })]
      })
    }
  },
  8824: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => Ks
    });
    var us = Gs(1294),
      ns = Gs.n(us),
      cs = Gs(1389),
      Es = Gs(1481);

    function Ks(ss) {
      let {
        item: ws,
        className: Gs
      } = ss;
      const {
        t: us
      } = (0, cs.B)();
      return null === ws.renderId || ws.previewsOutdated ? (0, Es.jsx)("div", {
        className: ns()("ShaderPackPreviewsNotice", Gs),
        children: (0, Es.jsx)("span", {
          children: us(null === ws.renderId ? "shaderPackListing:screenshotsNotGenerated" : "shaderPackListing:screenshotsNotRegenerated")
        })
      }) : null
    }
  },
  8842: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => os
    });
    var us = Gs(1294),
      ns = Gs.n(us),
      cs = Gs(8819),
      Es = Gs(1389),
      Ks = Gs(8810),
      bs = Gs(1481);

    function os(ss) {
      let {
        selected: ws,
        onSelect: Gs,
        imageUrl: us
      } = ss;
      const {
        t: os
      } = (0, Es.B)();
      return (0, bs.jsx)("div", {
        className: "ShaderPackViewPicker",
        children: cs.E.map((ss => {
          const cs = us(ss);
          return (0, bs.jsxs)("button", {
            type: "button",
            "aria-pressed": ss === ws,
            className: ns()("ShaderPackViewOption", {
              Selected: ss === ws
            }),
            onClick: () => {
              Gs(ss)
            },
            children: [null !== cs && (0, bs.jsx)("img", {
              src: cs,
              alt: "",
              loading: "lazy",
              draggable: !1
            }), (0, bs.jsx)("span", {
              className: "SmallTextBold",
              children: os(Ks.gb[ss])
            })]
          }, ss)
        }))
      })
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);