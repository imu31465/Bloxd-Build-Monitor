export const id = 151;
export const ids = [151];
export const modules = {
  7517: (tt, jt, bt) => {
    bt.r(jt), bt.d(jt, {
      default: () => Gt
    });
    var dt = bt(44),
      qt = bt(1616),
      Kt = bt(1116),
      Wt = bt.n(Kt),
      Dt = bt(331),
      Qt = bt(7528),
      Ct = bt(1434),
      Jt = bt(1600),
      Vt = bt(5303),
      pt = bt(1545),
      It = bt(4357),
      Tt = bt(5305),
      nt = bt(1814),
      ot = bt(5295),
      rt = bt(1136),
      it = bt(16),
      Rt = bt(1590),
      zt = bt(1215),
      lt = bt(75),
      Bt = bt(1204),
      Yt = bt(1427),
      Nt = bt(1246),
      vt = bt(7522),
      Ot = bt(7530),
      St = bt(1317);

    function Mt(tt) {
      let {
        pack: jt,
        view: bt,
        favourite: dt,
        notice: qt
      } = tt;
      const {
        width: Kt,
        height: Dt
      } = Qt.x.thumb, {
        live: Vt
      } = jt;
      return (0, St.jsx)("div", {
        className: "ShaderPackCard",
        children: (0, St.jsxs)("div", {
          className: "ShaderPackCardTile",
          children: [(0, St.jsxs)(Jt.LinkPreserveSearch, {
            to: (0, vt.U)(jt.packId),
            className: "ShaderPackCardLink",
            children: [Vt && (0, St.jsx)("img", {
              className: "ShaderPackCardImage",
              src: (0, Qt.y)(zt.clientSideServerUrls.s3Url, Vt, bt, "thumb"),
              width: Kt,
              height: Dt,
              loading: "lazy",
              alt: "",
              draggable: !1
            }), Vt && (0, St.jsx)(Ot.b, {
              item: Vt
            }), !Vt && (0, St.jsx)("div", {
              className: "ShaderPackCardImage ShaderPackCardImagePending",
              children: (0, St.jsx)(Ct.d, {
                name: "hourglass"
              })
            }), (0, St.jsxs)("div", {
              className: "ShaderPackCardText",
              children: [qt && (0, St.jsx)("div", {
                className: Wt()("ShaderPackCardNotice", {
                  Warning: "warning" === qt.tone
                }),
                children: qt.text
              }), (0, St.jsx)("div", {
                className: "ShaderPackCardName SmallTextBold",
                children: jt.name
              })]
            })]
          }), Vt && (0, St.jsxs)("div", {
            className: "ShaderPackCardStats",
            children: [(0, St.jsxs)("div", {
              className: "ShaderPackCardUses SmallTextBold",
              children: [(0, St.jsx)(Ct.d, {
                name: "download"
              }), (0, Nt.N)(Vt.downloads)]
            }), dt && (0, St.jsx)(pt.w, {
              onClick: dt.onToggle,
              isLiked: !0 === dt.isFavourite,
              isLoading: null === dt.isFavourite
            })]
          })]
        })
      })
    }
    var Ht = bt(7532);

    function ct(tt) {
      let {
        results: jt,
        loading: bt,
        failed: dt,
        onRetry: qt,
        view: Kt,
        previewView: Dt
      } = tt;
      const {
        t: Qt
      } = (0, Bt.J)(), Ct = (0, Ht.h)(), Jt = Date.now(), Vt = null === jt ? 0 : "owned" === jt.kind ? jt.packs.length : jt.page.results.length;
      return (0, St.jsxs)("div", {
        className: Wt()("ShaderPackBrowseResults", {
          Loading: bt && null !== jt
        }),
        children: [bt && null === jt && (0, St.jsx)("div", {
          className: "ShaderPackBrowseMessage",
          children: (0, St.jsx)(Yt.b, {})
        }), dt && (0, St.jsxs)("div", {
          className: "ShaderPackBrowseMessage",
          children: [Qt("shaderPackListing:loadFailed"), (0, St.jsx)(pt.f, {
            onClick: qt,
            children: Qt("general:tryAgain")
          })]
        }), "listing" === (null === jt || void 0 === jt ? void 0 : jt.kind) && Vt > 0 && (0, St.jsx)("div", {
          className: "ShaderPackBrowseGrid",
          children: jt.page.results.map((tt => (0, St.jsx)(Mt, {
            pack: {
              packId: tt.packId,
              name: tt.name,
              live: tt
            },
            view: Dt,
            favourite: {
              isFavourite: Ct.isFavourite(tt.packId),
              onToggle: () => {
                Ct.toggle(tt.packId)
              }
            }
          }, tt.packId)))
        }), "owned" === (null === jt || void 0 === jt ? void 0 : jt.kind) && Vt > 0 && (0, St.jsx)("div", {
          className: "ShaderPackBrowseGrid",
          children: jt.packs.map((tt => {
            var jt;
            return (0, St.jsx)(Mt, {
              pack: tt,
              view: Dt,
              notice: tt.owner ? (0, vt.R)(tt.owner, !(null === (jt = tt.live) || void 0 === jt || !jt.renderId), Jt, Qt)[0] : void 0
            }, tt.packId)
          }))
        }), null !== jt && 0 === Vt && (0, St.jsx)("div", {
          className: "ShaderPackBrowseMessage",
          children: Qt(st(Kt))
        })]
      })
    }

    function st(tt) {
      return "mine" === tt.section ? "shaderPackListing:noOwnPacks" : (0, vt.v)(tt) ? "general:noResults" : "favourites" === tt.section ? "shaderPackListing:noFavourites" : "general:noResults"
    }
    var mt = bt(7543);
    const et = 24,
      Ut = {
        favourites: "general:favourites",
        mine: "shaderPackListing:mine"
      };

    function Gt() {
      var tt, jt, bt, Kt;
      const {
        t: Yt
      } = (0, Bt.J)(), Nt = (0, Jt.useNavigatePreserveSearch)(), Ot = (0, qt.r)(), {
        userContext: Mt,
        isUserContextUpdating: st
      } = (0, rt.d)(), [Gt, xt] = (0, Ht.f)(), [ht, Zt] = (0, Ht.d)(), Pt = (0, dt.useRef)(!1), [ut, gt] = (0, Vt.l)(), Xt = (0, vt.E)(ut), [Et, Ft] = (0, dt.useState)(null !== (tt = Xt.searchQuery) && void 0 !== tt ? tt : ""), yt = (0, dt.useRef)(null), {
        searchQuery: Lt
      } = Xt;
      (0, dt.useEffect)((() => {
        Ft(null !== Lt && void 0 !== Lt ? Lt : ""), yt.current && (yt.current.value = null !== Lt && void 0 !== Lt ? Lt : "")
      }), [Lt]);
      const [kt, ft] = (0, dt.useState)(null), [wt, At] = (0, dt.useState)(!1), [tj, jj] = (0, dt.useState)(!1), [bj, dj] = (0, dt.useState)(0), qj = (0, dt.useRef)(0), Kj = JSON.stringify(Xt), Wj = (0, vt.n)();

      function Dj() {
        null !== Wj ? (Nt(Wj), it.e.set({
          openEverythingMenuName: Dt.t.SETTINGS,
          openSettingsCategory: "JI"
        })) : Nt("/")
      }

      function aj(tt) {
        gt((jt => {
          (0, vt.fb)(jt, {
            ...Xt,
            pageNumber: 1,
            ...tt
          })
        }))
      }

      function Qj() {
        const tt = Et.trim() || null;
        aj({
          searchQuery: tt,
          ...null !== tt && !Pt.current && (0, vt.o)(Xt) && {
            withFeatures: [],
            withoutFeatures: []
          }
        })
      }(0, ot.b)(Dj), (0, Ht.b)(), (0, dt.useEffect)((() => {
        if (st) return;
        const tt = ++qj.current,
          jt = JSON.parse(Kj);
        At(!0), jj(!1), async function(tt) {
          if ("mine" === tt.section) return {
            kind: "owned",
            packs: await Rt.c.getOwnedShaderPacks(Mt)
          };
          const jt = "favourites" === tt.section,
            bt = jt && (0, vt.o)(tt),
            dt = await Rt.c.getShaderPacks(Mt, {
              sort: jt ? vt.f : tt.sort,
              features: bt ? [] : tt.withFeatures,
              withoutFeatures: bt ? [] : tt.withoutFeatures,
              searchQuery: tt.searchQuery,
              pageNumber: tt.pageNumber,
              pageSize: et,
              onlyFavourites: jt,
              banned: (0, vt.r)(Mt) ? (0, vt.e)(tt.banned) : void 0
            });
          return {
            kind: "listing",
            page: dt
          }
        }(jt).then((jt => {
          qj.current === tt && ft(jt)
        })).catch((jt => {
          qj.current === tt && (console.error("Failed to get shader packs", jt), ft(null), jj(!0))
        })).finally((() => {
          qj.current === tt && At(!1)
        }))
      }), [Kj, Mt, st, bj]);
      const [Cj, Jj] = (0, dt.useState)(null), Vj = null !== (bt = null === (Kt = ("listing" === (null === kt || void 0 === kt ? void 0 : kt.kind) ? kt.page.results : (null !== (jt = null === kt || void 0 === kt ? void 0 : kt.packs) && void 0 !== jt ? jt : []).flatMap((tt => tt.live ? [tt.live] : [])))[0]) || void 0 === Kt ? void 0 : Kt.baselineVersion) && void 0 !== bt ? bt : null;
      (0, dt.useEffect)((() => {
        null !== Vj && Jj(Vj)
      }), [Vj]);
      const pj = "mine" === Xt.section,
        Ij = (0, vt.r)(Mt),
        Tj = tt => {
          "explore" !== Xt.section && (tt.stopPropagation(), tt.preventDefault(), aj({
            section: "explore"
          }))
        };
      return (0, St.jsxs)("div", {
        className: "ShaderPackBrowse AnimFadeIn",
        children: [(0, St.jsx)(pt.d, {
          onClick: Dj,
          children: Yt(null === Wj ? "homePage:backToGames" : "shaderPackListing:backToSettings")
        }), (0, St.jsxs)("div", {
          className: "ShaderPackBrowseHeader",
          children: [(0, St.jsxs)("div", {
            className: "ShaderPackBrowseHeaderRow",
            children: [(0, St.jsx)("h1", {
              className: "VisuallyHidden",
              children: Yt("shaderPackListing:title")
            }), (0, St.jsxs)("div", {
              className: "ShaderPackBrowseTabs",
              children: [(0, St.jsx)("div", {
                className: Wt()("ShaderPackBrowseSort", {
                  Active: "explore" === Xt.section
                }),
                onMouseDownCapture: Tj,
                onTouchEndCapture: Tj,
                children: (0, St.jsx)(It.e, {
                  options: Qt.z.map((tt => ({
                    value: tt,
                    label: Yt(vt.Y[tt])
                  }))),
                  value: Xt.sort,
                  onChange: tt => {
                    aj({
                      section: "explore",
                      sort: tt.value
                    })
                  }
                })
              }), Object.keys(Ut).map((tt => (0, St.jsx)(pt.P, {
                active: Xt.section === tt,
                onClick: () => {
                  aj({
                    section: tt
                  })
                },
                children: Yt(Ut[tt])
              }, tt)))]
            }), !pj && (0, St.jsx)("div", {
              className: "ShaderPackBrowseDivider"
            }), !pj && (0, St.jsxs)("div", {
              className: "ShaderPackBrowseSearch",
              children: [(0, St.jsx)("div", {
                className: "ShaderPackBrowseSearchIcon",
                children: (0, St.jsx)(Ct.d, {
                  name: "magnifying-glass"
                })
              }), (0, St.jsx)(nt.c, {
                className: "ShaderPackBrowseSearchInput",
                placeholderText: Yt("shaderPackListing:searchPlaceholder"),
                maxLength: Qt.M,
                defaultValue: Et,
                domRef: yt,
                onValueChange: Ft,
                onEnter: Qj
              }), (0, St.jsx)(pt.f, {
                onClick: Qj,
                children: Yt("general:search")
              })]
            }), !pj && (0, St.jsxs)(pt.P, {
              className: Wt()("ShaderPackBrowseFilterToggle", {
                Open: ht
              }),
              pressed: ht,
              onClick: () => {
                Zt(!ht)
              },
              children: [Yt("shaderPackListing:filter"), " ", (0, St.jsx)(Ct.d, {
                name: ht ? "angle-up" : "angle-down"
              })]
            }), (0, St.jsx)("div", {
              className: "ShaderPackBrowseSpace"
            }), lt.featureFlags.settings.canUseShaderPacks && (0, St.jsxs)(pt.q, {
              onClick: () => {
                Nt(vt.X)
              },
              children: [(0, St.jsx)(Ct.d, {
                name: "upload"
              }), " ", Yt("shaderPackListing:publish")]
            })]
          }), !pj && ht && (0, St.jsxs)("div", {
            className: "ShaderPackBrowseFeatures",
            children: [vt.z.map((tt => {
              const jt = (0, vt.g)(Xt, tt),
                bt = Yt(vt.K[tt]);
              return (0, St.jsx)(pt.P, {
                className: Wt()("ShaderPackBrowseFeature", {
                  Without: "without" === jt
                }),
                active: "with" === jt,
                pressed: null !== jt,
                onClick: () => {
                  Pt.current = !0, aj((0, vt.db)(Xt, tt))
                },
                children: (0, St.jsxs)("span", {
                  className: "ShaderPackBrowseFeatureLabel",
                  children: [(0, St.jsxs)("span", {
                    className: "ShaderPackBrowseFeatureReserve",
                    children: [(0, St.jsx)(Ct.d, {
                      name: "check"
                    }), " ", bt]
                  }), (0, St.jsxs)("span", {
                    children: [null !== jt && (0, St.jsx)(Ct.d, {
                      name: "with" === jt ? "check" : "xmark"
                    }), " ", bt]
                  })]
                })
              }, tt)
            })), Ij && (0, St.jsx)(pt.P, {
              className: Wt()("ShaderPackBrowseFeature", {
                Without: "without" === Xt.banned
              }),
              active: "with" === Xt.banned,
              pressed: null !== Xt.banned,
              onClick: () => {
                const tt = "without" === Xt.banned && !Pt.current && (0, vt.o)(Xt);
                aj({
                  banned: (0, vt.B)(Xt.banned),
                  ...tt && {
                    withFeatures: [],
                    withoutFeatures: []
                  }
                })
              },
              children: (0, St.jsxs)("span", {
                className: "ShaderPackBrowseFeatureLabel",
                children: [(0, St.jsxs)("span", {
                  className: "ShaderPackBrowseFeatureReserve",
                  children: [(0, St.jsx)(Ct.d, {
                    name: "check"
                  }), " BANNED"]
                }), (0, St.jsxs)("span", {
                  children: [null !== Xt.banned && (0, St.jsx)(Ct.d, {
                    name: "with" === Xt.banned ? "check" : "xmark"
                  }), " BANNED"]
                })]
              })
            })]
          })]
        }), (!pj || null !== Cj) && (0, St.jsx)("div", {
          className: "ShaderPackBrowseScenes",
          children: (0, St.jsx)(mt.e, {
            selected: Gt,
            onSelect: xt,
            imageUrl: tt => null === Cj ? null : (0, Qt.s)(zt.clientSideServerUrls.s3Url, Cj, tt, "thumb")
          })
        }), (0, St.jsx)(ct, {
          results: kt,
          loading: wt,
          failed: tj,
          onRetry: () => {
            dj((tt => tt + 1))
          },
          view: Xt,
          previewView: Gt
        }), "listing" === (null === kt || void 0 === kt ? void 0 : kt.kind) && (0, St.jsx)(Tt.e, {
          className: "ShaderPackBrowsePagination",
          page: kt.page.pageNumber,
          totalPages: kt.page.totalPages,
          onSetPage: tt => {
            gt((jt => {
              (0, Vt.i)(jt, tt)
            }))
          },
          getPageHref: function(tt) {
            const jt = new URLSearchParams(ut);
            (0, Vt.i)(jt, tt);
            const bt = jt.toString();
            return bt ? `${Ot.pathname}?${bt}` : Ot.pathname
          }
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);