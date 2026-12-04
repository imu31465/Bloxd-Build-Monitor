export const id = 150;
export const ids = [150];
export const modules = {
  8326: (ss, ds, xs) => {
    xs.r(ds), xs.d(ds, {
      default: () => As
    });
    var fs = xs(66),
      Bs = xs(1861),
      Gs = xs(1311),
      Ys = xs.n(Gs),
      Xs = xs(447),
      rs = xs(8337),
      Es = xs(1676),
      qs = xs(1852),
      Ns = xs(5963),
      Ks = xs(1774),
      ws = xs(5012),
      Ls = xs(5972),
      Vs = xs(2030),
      Fs = xs(5961),
      is = xs(1331),
      Os = xs(16),
      ps = xs(1831),
      us = xs(1429),
      gs = xs(117),
      es = xs(1418),
      Rs = xs(1787),
      Ss = xs(439),
      bs = xs(8329),
      Ws = xs(8343),
      cs = xs(1518);

    function Hs(ss) {
      let {
        pack: ds,
        view: xs,
        favourite: fs,
        notice: Bs
      } = ss;
      const {
        width: Gs,
        height: Xs
      } = rs.w.thumb, {
        live: Ns
      } = ds;
      return (0, cs.jsx)("div", {
        className: "ShaderPackCard",
        children: (0, cs.jsxs)("div", {
          className: "ShaderPackCardTile",
          children: [(0, cs.jsxs)(qs.LinkPreserveSearch, {
            to: (0, bs.$)(ds.packId),
            className: "ShaderPackCardLink",
            children: [Ns && (0, cs.jsx)("img", {
              className: "ShaderPackCardImage",
              src: (0, rs.A)(us.clientSideServerUrls.s3Url, Ns, xs, "thumb"),
              width: Gs,
              height: Xs,
              loading: "lazy",
              alt: "",
              draggable: !1
            }), Ns && (0, cs.jsx)(Ws.c, {
              item: Ns
            }), !Ns && (0, cs.jsx)("div", {
              className: "ShaderPackCardImage ShaderPackCardImagePending",
              children: (0, cs.jsx)(Es.e, {
                name: "hourglass"
              })
            }), (0, cs.jsxs)("div", {
              className: "ShaderPackCardText",
              children: [Bs && (0, cs.jsx)("div", {
                className: Ys()("ShaderPackCardNotice", {
                  Warning: "warning" === Bs.tone
                }),
                children: Bs.text
              }), (0, cs.jsx)("div", {
                className: "ShaderPackCardName SmallTextBold",
                children: ds.name
              })]
            })]
          }), Ns && (0, cs.jsxs)("div", {
            className: "ShaderPackCardStats",
            children: [(0, cs.jsxs)("div", {
              className: "ShaderPackCardUses SmallTextBold",
              children: [(0, cs.jsx)(Es.e, {
                name: "download"
              }), (0, Ss.M)(Ns.downloads)]
            }), fs && (0, cs.jsx)(Ks.A, {
              onClick: fs.onToggle,
              isLiked: !0 === fs.isFavourite,
              isLoading: null === fs.isFavourite
            })]
          })]
        })
      })
    }
    var vs = xs(8350);

    function Us(ss) {
      let {
        results: ds,
        loading: xs,
        failed: fs,
        onRetry: Bs,
        view: Gs,
        previewView: Xs
      } = ss;
      const {
        t: rs
      } = (0, es.I)(), Es = (0, vs.m)(), qs = Date.now(), Ns = null === ds ? 0 : "owned" === ds.kind ? ds.packs.length : ds.page.results.length;
      return (0, cs.jsxs)("div", {
        className: Ys()("ShaderPackBrowseResults", {
          Loading: xs && null !== ds
        }),
        children: [xs && null === ds && (0, cs.jsx)("div", {
          className: "ShaderPackBrowseMessage",
          children: (0, cs.jsx)(Rs.d, {})
        }), fs && (0, cs.jsxs)("div", {
          className: "ShaderPackBrowseMessage",
          children: [rs("shaderPackListing:loadFailed"), (0, cs.jsx)(Ks.e, {
            onClick: Bs,
            children: rs("general:tryAgain")
          })]
        }), "listing" === (null === ds || void 0 === ds ? void 0 : ds.kind) && Ns > 0 && (0, cs.jsx)("div", {
          className: "ShaderPackBrowseGrid",
          children: ds.page.results.map((ss => (0, cs.jsx)(Hs, {
            pack: {
              packId: ss.packId,
              name: ss.name,
              live: ss
            },
            view: Xs,
            favourite: {
              isFavourite: Es.isFavourite(ss.packId),
              onToggle: () => {
                Es.toggle(ss.packId)
              }
            }
          }, ss.packId)))
        }), "owned" === (null === ds || void 0 === ds ? void 0 : ds.kind) && Ns > 0 && (0, cs.jsx)("div", {
          className: "ShaderPackBrowseGrid",
          children: ds.packs.map((ss => {
            var ds;
            return (0, cs.jsx)(Hs, {
              pack: ss,
              view: Xs,
              notice: ss.owner ? (0, bs.Z)(ss.owner, !(null === (ds = ss.live) || void 0 === ds || !ds.renderId), qs, rs)[0] : void 0
            }, ss.packId)
          }))
        }), null !== ds && 0 === Ns && (0, cs.jsx)("div", {
          className: "ShaderPackBrowseMessage",
          children: rs(Ts(Gs))
        })]
      })
    }

    function Ts(ss) {
      return "mine" === ss.section ? "shaderPackListing:noOwnPacks" : (0, bs.v)(ss) ? "general:noResults" : "favourites" === ss.section ? "shaderPackListing:noFavourites" : "general:noResults"
    }
    var ys = xs(8365);
    const Zs = 24,
      Cs = {
        favourites: "general:favourites",
        mine: "shaderPackListing:mine"
      };

    function As() {
      var ss, ds, xs, Gs;
      const {
        t: Rs
      } = (0, es.I)(), Ss = (0, qs.useNavigatePreserveSearch)(), Ws = (0, Bs.v)(), {
        userContext: Hs,
        isUserContextUpdating: Ts
      } = (0, is.d)(), [As, zs] = (0, vs.i)(), [as, ls] = (0, vs.f)(), os = (0, fs.useRef)(!1), [ms, Is] = (0, Ns.m)(), Qs = (0, bs.G)(ms), [ks, Ps] = (0, fs.useState)(null !== (ss = Qs.searchQuery) && void 0 !== ss ? ss : ""), ns = (0, fs.useRef)(null), {
        searchQuery: Ms
      } = Qs;
      (0, fs.useEffect)((() => {
        Ps(null !== Ms && void 0 !== Ms ? Ms : ""), ns.current && (ns.current.value = null !== Ms && void 0 !== Ms ? Ms : "")
      }), [Ms]);
      const [ts, hs] = (0, fs.useState)(null), [Ds, sj] = (0, fs.useState)(!1), [jj, dj] = (0, fs.useState)(!1), [xj, fj] = (0, fs.useState)(0), Jj = (0, fs.useRef)(0), Bj = JSON.stringify(Qs), Gj = (0, bs.o)();

      function Yj() {
        null !== Gj ? (Ss(Gj), Os.c.set({
          openEverythingMenuName: Xs.u.SETTINGS,
          openSettingsCategory: "eK"
        })) : Ss("/")
      }

      function Xj(ss) {
        Is((ds => {
          (0, bs.hb)(ds, {
            ...Qs,
            pageNumber: 1,
            ...ss
          })
        }))
      }

      function rj() {
        const ss = ks.trim() || null;
        Xj({
          searchQuery: ss,
          ...null !== ss && !os.current && (0, bs.q)(Qs) && {
            withFeatures: [],
            withoutFeatures: []
          }
        })
      }(0, Fs.b)(Yj), (0, vs.b)(), (0, fs.useEffect)((() => {
        if (Ts) return;
        const ss = ++Jj.current,
          ds = JSON.parse(Bj);
        sj(!0), dj(!1), async function(ss) {
          if ("mine" === ss.section) return {
            kind: "owned",
            packs: await ps.b.getOwnedShaderPacks(Hs)
          };
          const ds = "favourites" === ss.section,
            xs = ds && (0, bs.q)(ss),
            fs = await ps.b.getShaderPacks(Hs, {
              sort: ds ? bs.h : ss.sort,
              features: xs ? [] : ss.withFeatures,
              withoutFeatures: xs ? [] : ss.withoutFeatures,
              searchQuery: ss.searchQuery,
              pageNumber: ss.pageNumber,
              pageSize: Zs,
              onlyFavourites: ds,
              banned: (0, bs.u)(Hs) ? (0, bs.d)(ss.banned) : void 0
            });
          return {
            kind: "listing",
            page: fs
          }
        }(ds).then((ds => {
          Jj.current === ss && hs(ds)
        })).catch((ds => {
          Jj.current === ss && (console.error("Failed to get shader packs", ds), hs(null), dj(!0))
        })).finally((() => {
          Jj.current === ss && sj(!1)
        }))
      }), [Bj, Hs, Ts, xj]);
      const [Ej, qj] = (0, fs.useState)(null), Nj = null !== (xs = null === (Gs = ("listing" === (null === ts || void 0 === ts ? void 0 : ts.kind) ? ts.page.results : (null !== (ds = null === ts || void 0 === ts ? void 0 : ts.packs) && void 0 !== ds ? ds : []).flatMap((ss => ss.live ? [ss.live] : [])))[0]) || void 0 === Gs ? void 0 : Gs.baselineVersion) && void 0 !== xs ? xs : null;
      (0, fs.useEffect)((() => {
        null !== Nj && qj(Nj)
      }), [Nj]);
      const Kj = "mine" === Qs.section,
        wj = (0, bs.u)(Hs),
        Lj = ss => {
          "explore" !== Qs.section && (ss.stopPropagation(), ss.preventDefault(), Xj({
            section: "explore"
          }))
        };
      return (0, cs.jsxs)("div", {
        className: "ShaderPackBrowse AnimFadeIn",
        children: [(0, cs.jsx)(Ks.d, {
          onClick: Yj,
          children: Rs(null === Gj ? "homePage:backToGames" : "shaderPackListing:backToSettings")
        }), (0, cs.jsxs)("div", {
          className: "ShaderPackBrowseHeader",
          children: [(0, cs.jsxs)("div", {
            className: "ShaderPackBrowseHeaderRow",
            children: [(0, cs.jsx)("h1", {
              className: "VisuallyHidden",
              children: Rs("shaderPackListing:title")
            }), (0, cs.jsxs)("div", {
              className: "ShaderPackBrowseTabs",
              children: [(0, cs.jsx)("div", {
                className: Ys()("ShaderPackBrowseSort", {
                  Active: "explore" === Qs.section
                }),
                onMouseDownCapture: Lj,
                onTouchEndCapture: Lj,
                children: (0, cs.jsx)(ws.d, {
                  options: rs.C.map((ss => ({
                    value: ss,
                    label: Rs(bs.db[ss])
                  }))),
                  value: Qs.sort,
                  onChange: ss => {
                    Xj({
                      section: "explore",
                      sort: ss.value
                    })
                  }
                })
              }), Object.keys(Cs).map((ss => (0, cs.jsx)(Ks.Z, {
                active: Qs.section === ss,
                onClick: () => {
                  Xj({
                    section: ss
                  })
                },
                children: Rs(Cs[ss])
              }, ss)))]
            }), !Kj && (0, cs.jsx)("div", {
              className: "ShaderPackBrowseDivider"
            }), !Kj && (0, cs.jsxs)("div", {
              className: "ShaderPackBrowseSearch",
              children: [(0, cs.jsx)("div", {
                className: "ShaderPackBrowseSearchIcon",
                children: (0, cs.jsx)(Es.e, {
                  name: "magnifying-glass"
                })
              }), (0, cs.jsx)(Vs.e, {
                className: "ShaderPackBrowseSearchInput",
                placeholderText: Rs("shaderPackListing:searchPlaceholder"),
                maxLength: rs.R,
                defaultValue: ks,
                domRef: ns,
                onValueChange: Ps,
                onEnter: rj
              }), (0, cs.jsx)(Ks.e, {
                onClick: rj,
                children: Rs("general:search")
              })]
            }), !Kj && (0, cs.jsxs)(Ks.Z, {
              className: Ys()("ShaderPackBrowseFilterToggle", {
                Open: as
              }),
              pressed: as,
              onClick: () => {
                ls(!as)
              },
              children: [Rs("shaderPackListing:filter"), " ", (0, cs.jsx)(Es.e, {
                name: as ? "angle-up" : "angle-down"
              })]
            }), (0, cs.jsx)("div", {
              className: "ShaderPackBrowseSpace"
            }), gs.featureFlags.settings.canUseShaderPacks && (0, cs.jsxs)(Ks.l, {
              onClick: () => {
                Ss(bs.cb)
              },
              children: [(0, cs.jsx)(Es.e, {
                name: "upload"
              }), " ", Rs("shaderPackListing:publish")]
            })]
          }), !Kj && as && (0, cs.jsxs)("div", {
            className: "ShaderPackBrowseFeatures",
            children: [bs.B.map((ss => {
              const ds = (0, bs.j)(Qs, ss),
                xs = Rs(bs.Q[ss]);
              return (0, cs.jsx)(Ks.Z, {
                className: Ys()("ShaderPackBrowseFeature", {
                  Without: "without" === ds
                }),
                active: "with" === ds,
                pressed: null !== ds,
                onClick: () => {
                  os.current = !0, Xj((0, bs.fb)(Qs, ss))
                },
                children: (0, cs.jsxs)("span", {
                  className: "ShaderPackBrowseFeatureLabel",
                  children: [(0, cs.jsxs)("span", {
                    className: "ShaderPackBrowseFeatureReserve",
                    children: [(0, cs.jsx)(Es.e, {
                      name: "check"
                    }), " ", xs]
                  }), (0, cs.jsxs)("span", {
                    children: [null !== ds && (0, cs.jsx)(Es.e, {
                      name: "with" === ds ? "check" : "xmark"
                    }), " ", xs]
                  })]
                })
              }, ss)
            })), wj && (0, cs.jsx)(Ks.Z, {
              className: Ys()("ShaderPackBrowseFeature", {
                Without: "without" === Qs.banned
              }),
              active: "with" === Qs.banned,
              pressed: null !== Qs.banned,
              onClick: () => {
                const ss = "without" === Qs.banned && !os.current && (0, bs.q)(Qs);
                Xj({
                  banned: (0, bs.D)(Qs.banned),
                  ...ss && {
                    withFeatures: [],
                    withoutFeatures: []
                  }
                })
              },
              children: (0, cs.jsxs)("span", {
                className: "ShaderPackBrowseFeatureLabel",
                children: [(0, cs.jsxs)("span", {
                  className: "ShaderPackBrowseFeatureReserve",
                  children: [(0, cs.jsx)(Es.e, {
                    name: "check"
                  }), " BANNED"]
                }), (0, cs.jsxs)("span", {
                  children: [null !== Qs.banned && (0, cs.jsx)(Es.e, {
                    name: "with" === Qs.banned ? "check" : "xmark"
                  }), " BANNED"]
                })]
              })
            })]
          })]
        }), (!Kj || null !== Ej) && (0, cs.jsx)("div", {
          className: "ShaderPackBrowseScenes",
          children: (0, cs.jsx)(ys.b, {
            selected: As,
            onSelect: zs,
            imageUrl: ss => null === Ej ? null : (0, rs.r)(us.clientSideServerUrls.s3Url, Ej, ss, "thumb")
          })
        }), (0, cs.jsx)(Us, {
          results: ts,
          loading: Ds,
          failed: jj,
          onRetry: () => {
            fj((ss => ss + 1))
          },
          view: Qs,
          previewView: As
        }), "listing" === (null === ts || void 0 === ts ? void 0 : ts.kind) && (0, cs.jsx)(Ls.d, {
          className: "ShaderPackBrowsePagination",
          page: ts.page.pageNumber,
          totalPages: ts.page.totalPages,
          onSetPage: ss => {
            Is((ds => {
              (0, Ns.j)(ds, ss)
            }))
          },
          getPageHref: function(ss) {
            const ds = new URLSearchParams(ms);
            (0, Ns.j)(ds, ss);
            const xs = ds.toString();
            return xs ? `${Ws.pathname}?${xs}` : Ws.pathname
          }
        })]
      })
    }
  },
  8343: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => Xs
    });
    var fs = xs(1311),
      Bs = xs.n(fs),
      Gs = xs(1418),
      Ys = xs(1518);

    function Xs(ss) {
      let {
        item: ds,
        className: xs
      } = ss;
      const {
        t: fs
      } = (0, Gs.I)();
      return null === ds.renderId || ds.previewsOutdated ? (0, Ys.jsx)("div", {
        className: Bs()("ShaderPackPreviewsNotice", xs),
        children: (0, Ys.jsx)("span", {
          children: fs(null === ds.renderId ? "shaderPackListing:screenshotsNotGenerated" : "shaderPackListing:screenshotsNotRegenerated")
        })
      }) : null
    }
  },
  8365: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => Es
    });
    var fs = xs(1311),
      Bs = xs.n(fs),
      Gs = xs(8337),
      Ys = xs(1418),
      Xs = xs(8329),
      rs = xs(1518);

    function Es(ss) {
      let {
        selected: ds,
        onSelect: xs,
        imageUrl: fs
      } = ss;
      const {
        t: Es
      } = (0, Ys.I)();
      return (0, rs.jsx)("div", {
        className: "ShaderPackViewPicker",
        children: Gs.M.map((ss => {
          const Gs = fs(ss);
          return (0, rs.jsxs)("button", {
            type: "button",
            "aria-pressed": ss === ds,
            className: Bs()("ShaderPackViewOption", {
              Selected: ss === ds
            }),
            onClick: () => {
              xs(ss)
            },
            children: [null !== Gs && (0, rs.jsx)("img", {
              src: Gs,
              alt: "",
              loading: "lazy",
              draggable: !1
            }), (0, rs.jsx)("span", {
              className: "SmallTextBold",
              children: Es(Xs.eb[ss])
            })]
          }, ss)
        }))
      })
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);