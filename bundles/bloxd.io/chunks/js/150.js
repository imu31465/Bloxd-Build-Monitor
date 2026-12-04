export const id = 150;
export const ids = [150];
export const modules = {
  8266: (ss, Ms, qs) => {
    qs.r(Ms), qs.d(Ms, {
      default: () => Ts
    });
    var Ps = qs(60),
      as = qs(1867),
      Ys = qs(1345),
      bs = qs.n(Ys),
      gs = qs(436),
      vs = qs(8277),
      Fs = qs(1713),
      zs = qs(1855),
      Xs = qs(5900),
      ds = qs(1785),
      os = qs(4947),
      Bs = qs(5906),
      Os = qs(2052),
      is = qs(5894),
      Ds = qs(1368),
      ts = qs(25),
      Gs = qs(1831),
      Zs = qs(1480),
      Us = qs(90),
      Qs = qs(1467),
      Ws = qs(1796),
      Es = qs(422),
      cs = qs(8269),
      Ss = qs(8283),
      ps = qs(1552);

    function Hs(ss) {
      let {
        pack: Ms,
        view: qs,
        favourite: Ps,
        notice: as
      } = ss;
      const {
        width: Ys,
        height: gs
      } = vs.s.thumb, {
        live: Xs
      } = Ms;
      return (0, ps.jsx)("div", {
        className: "ShaderPackCard",
        children: (0, ps.jsxs)("div", {
          className: "ShaderPackCardTile",
          children: [(0, ps.jsxs)(zs.LinkPreserveSearch, {
            to: (0, cs.W)(Ms.packId),
            className: "ShaderPackCardLink",
            children: [Xs && (0, ps.jsx)("img", {
              className: "ShaderPackCardImage",
              src: (0, vs.t)(Zs.clientSideServerUrls.s3Url, Xs, qs, "thumb"),
              width: Ys,
              height: gs,
              loading: "lazy",
              alt: "",
              draggable: !1
            }), Xs && (0, ps.jsx)(Ss.b, {
              item: Xs
            }), !Xs && (0, ps.jsx)("div", {
              className: "ShaderPackCardImage ShaderPackCardImagePending",
              children: (0, ps.jsx)(Fs.c, {
                name: "hourglass"
              })
            }), (0, ps.jsxs)("div", {
              className: "ShaderPackCardText",
              children: [as && (0, ps.jsx)("div", {
                className: bs()("ShaderPackCardNotice", {
                  Warning: "warning" === as.tone
                }),
                children: as.text
              }), (0, ps.jsx)("div", {
                className: "ShaderPackCardName SmallTextBold",
                children: Ms.name
              })]
            })]
          }), Xs && (0, ps.jsxs)("div", {
            className: "ShaderPackCardStats",
            children: [(0, ps.jsxs)("div", {
              className: "ShaderPackCardUses SmallTextBold",
              children: [(0, ps.jsx)(Fs.c, {
                name: "download"
              }), (0, Es.T)(Xs.downloads)]
            }), Ps && (0, ps.jsx)(ds.w, {
              onClick: Ps.onToggle,
              isLiked: !0 === Ps.isFavourite,
              isLoading: null === Ps.isFavourite
            })]
          })]
        })
      })
    }
    var Ks = qs(8287);

    function ns(ss) {
      let {
        results: Ms,
        loading: qs,
        failed: Ps,
        onRetry: as,
        view: Ys,
        previewView: gs
      } = ss;
      const {
        t: vs
      } = (0, Qs.H)(), Fs = (0, Ks.h)(), zs = Date.now(), Xs = null === Ms ? 0 : "owned" === Ms.kind ? Ms.packs.length : Ms.page.results.length;
      return (0, ps.jsxs)("div", {
        className: bs()("ShaderPackBrowseResults", {
          Loading: qs && null !== Ms
        }),
        children: [qs && null === Ms && (0, ps.jsx)("div", {
          className: "ShaderPackBrowseMessage",
          children: (0, ps.jsx)(Ws.c, {})
        }), Ps && (0, ps.jsxs)("div", {
          className: "ShaderPackBrowseMessage",
          children: [vs("shaderPackListing:loadFailed"), (0, ps.jsx)(ds.c, {
            onClick: as,
            children: vs("general:tryAgain")
          })]
        }), "listing" === (null === Ms || void 0 === Ms ? void 0 : Ms.kind) && Xs > 0 && (0, ps.jsx)("div", {
          className: "ShaderPackBrowseGrid",
          children: Ms.page.results.map((ss => (0, ps.jsx)(Hs, {
            pack: {
              packId: ss.packId,
              name: ss.name,
              live: ss
            },
            view: gs,
            favourite: {
              isFavourite: Fs.isFavourite(ss.packId),
              onToggle: () => {
                Fs.toggle(ss.packId)
              }
            }
          }, ss.packId)))
        }), "owned" === (null === Ms || void 0 === Ms ? void 0 : Ms.kind) && Xs > 0 && (0, ps.jsx)("div", {
          className: "ShaderPackBrowseGrid",
          children: Ms.packs.map((ss => {
            var Ms;
            return (0, ps.jsx)(Hs, {
              pack: ss,
              view: gs,
              notice: ss.owner ? (0, cs.V)(ss.owner, !(null === (Ms = ss.live) || void 0 === Ms || !Ms.renderId), zs, vs)[0] : void 0
            }, ss.packId)
          }))
        }), null !== Ms && 0 === Xs && (0, ps.jsx)("div", {
          className: "ShaderPackBrowseMessage",
          children: vs(Is(Ys))
        })]
      })
    }

    function Is(ss) {
      return "mine" === ss.section ? "shaderPackListing:noOwnPacks" : (0, cs.u)(ss) ? "general:noResults" : "favourites" === ss.section ? "shaderPackListing:noFavourites" : "general:noResults"
    }
    var ks = qs(8291);
    const xs = 24,
      Ls = {
        favourites: "general:favourites",
        mine: "shaderPackListing:mine"
      };

    function Ts() {
      var ss, Ms, qs, Ys;
      const {
        t: Ws
      } = (0, Qs.H)(), Es = (0, zs.useNavigatePreserveSearch)(), Ss = (0, as.y)(), {
        userContext: Hs,
        isUserContextUpdating: Is
      } = (0, Ds.b)(), [Ts, ls] = (0, Ks.g)(), [As, fs] = (0, Ks.f)(), Rs = (0, Ps.useRef)(!1), [ys, Cs] = (0, Xs.n)(), es = (0, cs.H)(ys), [hs, Ns] = (0, Ps.useState)(null !== (ss = es.searchQuery) && void 0 !== ss ? ss : ""), us = (0, Ps.useRef)(null), {
        searchQuery: Vs
      } = es;
      (0, Ps.useEffect)((() => {
        Ns(null !== Vs && void 0 !== Vs ? Vs : ""), us.current && (us.current.value = null !== Vs && void 0 !== Vs ? Vs : "")
      }), [Vs]);
      const [ws, rs] = (0, Ps.useState)(null), [ms, sM] = (0, Ps.useState)(!1), [MM, qM] = (0, Ps.useState)(!1), [PM, aM] = (0, Ps.useState)(0), YM = (0, Ps.useRef)(0), bM = JSON.stringify(es), gM = (0, cs.k)();

      function vM() {
        null !== gM ? (Es(gM), ts.d.set({
          openEverythingMenuName: gs.q.SETTINGS,
          openSettingsCategory: "WB"
        })) : Es("/")
      }

      function FM(ss) {
        Cs((Ms => {
          (0, cs.db)(Ms, {
            ...es,
            pageNumber: 1,
            ...ss
          })
        }))
      }

      function zM() {
        const ss = hs.trim() || null;
        FM({
          searchQuery: ss,
          ...null !== ss && !Rs.current && (0, cs.o)(es) && {
            withFeatures: [],
            withoutFeatures: []
          }
        })
      }(0, is.b)(vM), (0, Ks.d)(), (0, Ps.useEffect)((() => {
        if (Is) return;
        const ss = ++YM.current,
          Ms = JSON.parse(bM);
        sM(!0), qM(!1), async function(ss) {
          if ("mine" === ss.section) return {
            kind: "owned",
            packs: await Gs.e.getOwnedShaderPacks(Hs)
          };
          const Ms = "favourites" === ss.section,
            qs = Ms && (0, cs.o)(ss),
            Ps = await Gs.e.getShaderPacks(Hs, {
              sort: Ms ? cs.d : ss.sort,
              features: qs ? [] : ss.withFeatures,
              withoutFeatures: qs ? [] : ss.withoutFeatures,
              searchQuery: ss.searchQuery,
              pageNumber: ss.pageNumber,
              pageSize: xs,
              onlyFavourites: Ms,
              banned: (0, cs.r)(Hs) ? (0, cs.c)(ss.banned) : void 0
            });
          return {
            kind: "listing",
            page: Ps
          }
        }(Ms).then((Ms => {
          YM.current === ss && rs(Ms)
        })).catch((Ms => {
          YM.current === ss && (console.error("Failed to get shader packs", Ms), rs(null), qM(!0))
        })).finally((() => {
          YM.current === ss && sM(!1)
        }))
      }), [bM, Hs, Is, PM]);
      const [XM, dM] = (0, Ps.useState)(null), oM = null !== (qs = null === (Ys = ("listing" === (null === ws || void 0 === ws ? void 0 : ws.kind) ? ws.page.results : (null !== (Ms = null === ws || void 0 === ws ? void 0 : ws.packs) && void 0 !== Ms ? Ms : []).flatMap((ss => ss.live ? [ss.live] : [])))[0]) || void 0 === Ys ? void 0 : Ys.baselineVersion) && void 0 !== qs ? qs : null;
      (0, Ps.useEffect)((() => {
        null !== oM && dM(oM)
      }), [oM]);
      const BM = "mine" === es.section,
        OM = (0, cs.r)(Hs),
        JM = ss => {
          "explore" !== es.section && (ss.stopPropagation(), ss.preventDefault(), FM({
            section: "explore"
          }))
        };
      return (0, ps.jsxs)("div", {
        className: "ShaderPackBrowse AnimFadeIn",
        children: [(0, ps.jsx)(ds.b, {
          onClick: vM,
          children: Ws(null === gM ? "homePage:backToGames" : "shaderPackListing:backToSettings")
        }), (0, ps.jsxs)("div", {
          className: "ShaderPackBrowseHeader",
          children: [(0, ps.jsxs)("div", {
            className: "ShaderPackBrowseHeaderRow",
            children: [(0, ps.jsx)("h1", {
              className: "VisuallyHidden",
              children: Ws("shaderPackListing:title")
            }), (0, ps.jsxs)("div", {
              className: "ShaderPackBrowseTabs",
              children: [(0, ps.jsx)("div", {
                className: bs()("ShaderPackBrowseSort", {
                  Active: "explore" === es.section
                }),
                onMouseDownCapture: JM,
                onTouchEndCapture: JM,
                children: (0, ps.jsx)(os.d, {
                  options: vs.x.map((ss => ({
                    value: ss,
                    label: Ws(cs.ab[ss])
                  }))),
                  value: es.sort,
                  onChange: ss => {
                    FM({
                      section: "explore",
                      sort: ss.value
                    })
                  }
                })
              }), Object.keys(Ls).map((ss => (0, ps.jsx)(ds.P, {
                active: es.section === ss,
                onClick: () => {
                  FM({
                    section: ss
                  })
                },
                children: Ws(Ls[ss])
              }, ss)))]
            }), !BM && (0, ps.jsx)("div", {
              className: "ShaderPackBrowseDivider"
            }), !BM && (0, ps.jsxs)("div", {
              className: "ShaderPackBrowseSearch",
              children: [(0, ps.jsx)("div", {
                className: "ShaderPackBrowseSearchIcon",
                children: (0, ps.jsx)(Fs.c, {
                  name: "magnifying-glass"
                })
              }), (0, ps.jsx)(Os.e, {
                className: "ShaderPackBrowseSearchInput",
                placeholderText: Ws("shaderPackListing:searchPlaceholder"),
                maxLength: vs.M,
                defaultValue: hs,
                domRef: us,
                onValueChange: Ns,
                onEnter: zM
              }), (0, ps.jsx)(ds.c, {
                onClick: zM,
                children: Ws("general:search")
              })]
            }), !BM && (0, ps.jsxs)(ds.P, {
              className: bs()("ShaderPackBrowseFilterToggle", {
                Open: As
              }),
              pressed: As,
              onClick: () => {
                fs(!As)
              },
              children: [Ws("shaderPackListing:filter"), " ", (0, ps.jsx)(Fs.c, {
                name: As ? "angle-up" : "angle-down"
              })]
            }), (0, ps.jsx)("div", {
              className: "ShaderPackBrowseSpace"
            }), Us.featureFlags.settings.canUseShaderPacks && (0, ps.jsxs)(ds.j, {
              onClick: () => {
                Es(cs.Y)
              },
              children: [(0, ps.jsx)(Fs.c, {
                name: "upload"
              }), " ", Ws("shaderPackListing:publish")]
            })]
          }), !BM && As && (0, ps.jsxs)("div", {
            className: "ShaderPackBrowseFeatures",
            children: [cs.B.map((ss => {
              const Ms = (0, cs.f)(es, ss),
                qs = Ws(cs.P[ss]);
              return (0, ps.jsx)(ds.P, {
                className: bs()("ShaderPackBrowseFeature", {
                  Without: "without" === Ms
                }),
                active: "with" === Ms,
                pressed: null !== Ms,
                onClick: () => {
                  Rs.current = !0, FM((0, cs.cb)(es, ss))
                },
                children: (0, ps.jsxs)("span", {
                  className: "ShaderPackBrowseFeatureLabel",
                  children: [(0, ps.jsxs)("span", {
                    className: "ShaderPackBrowseFeatureReserve",
                    children: [(0, ps.jsx)(Fs.c, {
                      name: "check"
                    }), " ", qs]
                  }), (0, ps.jsxs)("span", {
                    children: [null !== Ms && (0, ps.jsx)(Fs.c, {
                      name: "with" === Ms ? "check" : "xmark"
                    }), " ", qs]
                  })]
                })
              }, ss)
            })), OM && (0, ps.jsx)(ds.P, {
              className: bs()("ShaderPackBrowseFeature", {
                Without: "without" === es.banned
              }),
              active: "with" === es.banned,
              pressed: null !== es.banned,
              onClick: () => {
                const ss = "without" === es.banned && !Rs.current && (0, cs.o)(es);
                FM({
                  banned: (0, cs.E)(es.banned),
                  ...ss && {
                    withFeatures: [],
                    withoutFeatures: []
                  }
                })
              },
              children: (0, ps.jsxs)("span", {
                className: "ShaderPackBrowseFeatureLabel",
                children: [(0, ps.jsxs)("span", {
                  className: "ShaderPackBrowseFeatureReserve",
                  children: [(0, ps.jsx)(Fs.c, {
                    name: "check"
                  }), " BANNED"]
                }), (0, ps.jsxs)("span", {
                  children: [null !== es.banned && (0, ps.jsx)(Fs.c, {
                    name: "with" === es.banned ? "check" : "xmark"
                  }), " BANNED"]
                })]
              })
            })]
          })]
        }), (!BM || null !== XM) && (0, ps.jsx)("div", {
          className: "ShaderPackBrowseScenes",
          children: (0, ps.jsx)(ks.c, {
            selected: Ts,
            onSelect: ls,
            imageUrl: ss => null === XM ? null : (0, vs.q)(Zs.clientSideServerUrls.s3Url, XM, ss, "thumb")
          })
        }), (0, ps.jsx)(ns, {
          results: ws,
          loading: ms,
          failed: MM,
          onRetry: () => {
            aM((ss => ss + 1))
          },
          view: es,
          previewView: Ts
        }), "listing" === (null === ws || void 0 === ws ? void 0 : ws.kind) && (0, ps.jsx)(Bs.e, {
          className: "ShaderPackBrowsePagination",
          page: ws.page.pageNumber,
          totalPages: ws.page.totalPages,
          onSetPage: ss => {
            Cs((Ms => {
              (0, Xs.l)(Ms, ss)
            }))
          },
          getPageHref: function(ss) {
            const Ms = new URLSearchParams(ys);
            (0, Xs.l)(Ms, ss);
            const qs = Ms.toString();
            return qs ? `${Ss.pathname}?${qs}` : Ss.pathname
          }
        })]
      })
    }
  },
  8283: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => gs
    });
    var Ps = qs(1345),
      as = qs.n(Ps),
      Ys = qs(1467),
      bs = qs(1552);

    function gs(ss) {
      let {
        item: Ms,
        className: qs
      } = ss;
      const {
        t: Ps
      } = (0, Ys.H)();
      return null === Ms.renderId || Ms.previewsOutdated ? (0, bs.jsx)("div", {
        className: as()("ShaderPackPreviewsNotice", qs),
        children: (0, bs.jsx)("span", {
          children: Ps(null === Ms.renderId ? "shaderPackListing:screenshotsNotGenerated" : "shaderPackListing:screenshotsNotRegenerated")
        })
      }) : null
    }
  },
  8291: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => Fs
    });
    var Ps = qs(1345),
      as = qs.n(Ps),
      Ys = qs(8277),
      bs = qs(1467),
      gs = qs(8269),
      vs = qs(1552);

    function Fs(ss) {
      let {
        selected: Ms,
        onSelect: qs,
        imageUrl: Ps
      } = ss;
      const {
        t: Fs
      } = (0, bs.H)();
      return (0, vs.jsx)("div", {
        className: "ShaderPackViewPicker",
        children: Ys.G.map((ss => {
          const Ys = Ps(ss);
          return (0, vs.jsxs)("button", {
            type: "button",
            "aria-pressed": ss === Ms,
            className: as()("ShaderPackViewOption", {
              Selected: ss === Ms
            }),
            onClick: () => {
              qs(ss)
            },
            children: [null !== Ys && (0, vs.jsx)("img", {
              src: Ys,
              alt: "",
              loading: "lazy",
              draggable: !1
            }), (0, vs.jsx)("span", {
              className: "SmallTextBold",
              children: Fs(gs.bb[ss])
            })]
          }, ss)
        }))
      })
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);