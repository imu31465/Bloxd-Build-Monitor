export const id = 156;
export const ids = [156];
export const modules = {
  8940: (tt, pt, ht) => {
    ht.r(pt), ht.d(pt, {
      default: () => gt
    });
    var Lt = ht(64),
      Rt = ht(1857),
      At = ht(1330),
      bt = ht.n(At),
      Ut = ht(424),
      Gt = ht(8950),
      et = ht(1679),
      kt = ht(1847),
      mt = ht(6486),
      Tt = ht(1762),
      Ot = ht(5494),
      rt = ht(6489),
      ft = ht(2084),
      Kt = ht(6481),
      it = ht(1345),
      qt = ht(22),
      ot = ht(1823),
      It = ht(1429),
      Qt = ht(97),
      Yt = ht(1418),
      Bt = ht(1771),
      Dt = ht(417),
      Mt = ht(8947),
      Ct = ht(8956),
      jt = ht(1504);

    function lt(tt) {
      let {
        pack: pt,
        view: ht,
        favourite: Lt,
        notice: Rt
      } = tt;
      const {
        width: At,
        height: Ut
      } = Gt.t.thumb, {
        live: mt
      } = pt;
      return (0, jt.jsx)("div", {
        className: "ShaderPackCard",
        children: (0, jt.jsxs)("div", {
          className: "ShaderPackCardTile",
          children: [(0, jt.jsxs)(kt.LinkPreserveSearch, {
            to: (0, Mt.V)(pt.packId),
            className: "ShaderPackCardLink",
            children: [mt && (0, jt.jsx)("img", {
              className: "ShaderPackCardImage",
              src: (0, Gt.u)(It.clientSideServerUrls.s3Url, mt, ht, "thumb"),
              width: At,
              height: Ut,
              loading: "lazy",
              alt: "",
              draggable: !1
            }), mt && (0, jt.jsx)(Ct.e, {
              item: mt
            }), !mt && (0, jt.jsx)("div", {
              className: "ShaderPackCardImage ShaderPackCardImagePending",
              children: (0, jt.jsx)(et.e, {
                name: "hourglass"
              })
            }), (0, jt.jsxs)("div", {
              className: "ShaderPackCardText",
              children: [Rt && (0, jt.jsx)("div", {
                className: bt()("ShaderPackCardNotice", {
                  Warning: "warning" === Rt.tone
                }),
                children: Rt.text
              }), (0, jt.jsx)("div", {
                className: "ShaderPackCardName SmallTextBold",
                children: pt.name
              })]
            })]
          }), mt && (0, jt.jsxs)("div", {
            className: "ShaderPackCardStats",
            children: [(0, jt.jsxs)("div", {
              className: "ShaderPackCardUses SmallTextBold",
              children: [(0, jt.jsx)(et.e, {
                name: "download"
              }), (0, Dt.N)(mt.downloads)]
            }), Lt && (0, jt.jsx)(Tt.v, {
              onClick: Lt.onToggle,
              isLiked: !0 === Lt.isFavourite,
              isLoading: null === Lt.isFavourite
            })]
          })]
        })
      })
    }
    var Xt = ht(8959);

    function st(tt) {
      let {
        results: pt,
        loading: ht,
        failed: Lt,
        onRetry: Rt,
        view: At,
        previewView: Ut
      } = tt;
      const {
        t: Gt
      } = (0, Yt.A)(), et = (0, Xt.i)(), kt = Date.now(), mt = null === pt ? 0 : "owned" === pt.kind ? pt.packs.length : pt.page.results.length;
      return (0, jt.jsxs)("div", {
        className: bt()("ShaderPackBrowseResults", {
          Loading: ht && null !== pt
        }),
        children: [ht && null === pt && (0, jt.jsx)("div", {
          className: "ShaderPackBrowseMessage",
          children: (0, jt.jsx)(Bt.b, {})
        }), Lt && (0, jt.jsxs)("div", {
          className: "ShaderPackBrowseMessage",
          children: [Gt("shaderPackListing:loadFailed"), (0, jt.jsx)(Tt.e, {
            onClick: Rt,
            children: Gt("general:tryAgain")
          })]
        }), "listing" === (null === pt || void 0 === pt ? void 0 : pt.kind) && mt > 0 && (0, jt.jsx)("div", {
          className: "ShaderPackBrowseGrid",
          children: pt.page.results.map((tt => (0, jt.jsx)(lt, {
            pack: {
              packId: tt.packId,
              name: tt.name,
              live: tt
            },
            view: Ut,
            favourite: {
              isFavourite: et.isFavourite(tt.packId),
              onToggle: () => {
                et.toggle(tt.packId)
              }
            }
          }, tt.packId)))
        }), "owned" === (null === pt || void 0 === pt ? void 0 : pt.kind) && mt > 0 && (0, jt.jsx)("div", {
          className: "ShaderPackBrowseGrid",
          children: pt.packs.map((tt => {
            var pt;
            return (0, jt.jsx)(lt, {
              pack: tt,
              view: Ut,
              notice: tt.owner ? (0, Mt.R)(tt.owner, !(null === (pt = tt.live) || void 0 === pt || !pt.renderId), kt, Gt)[0] : void 0
            }, tt.packId)
          }))
        }), null !== pt && 0 === mt && (0, jt.jsx)("div", {
          className: "ShaderPackBrowseMessage",
          children: Gt(dt(At))
        })]
      })
    }

    function dt(tt) {
      return "mine" === tt.section ? "shaderPackListing:noOwnPacks" : (0, Mt.u)(tt) ? "general:noResults" : "favourites" === tt.section ? "shaderPackListing:noFavourites" : "general:noResults"
    }
    var Wt = ht(8965);
    const ut = 24,
      Pt = {
        favourites: "general:favourites",
        mine: "shaderPackListing:mine"
      };

    function gt() {
      var tt, pt, ht, At;
      const {
        t: Bt
      } = (0, Yt.A)(), Dt = (0, kt.useNavigatePreserveSearch)(), Ct = (0, Rt.p)(), {
        userContext: lt,
        isUserContextUpdating: dt
      } = (0, it.d)(), [gt, Ft] = (0, Xt.h)(), [nt, vt] = (0, Xt.f)(), Zt = (0, Lt.useRef)(!1), [yt, Nt] = (0, mt.l)(), wt = (0, Mt.z)(yt), [xt, Ht] = (0, Lt.useState)(null !== (tt = wt.searchQuery) && void 0 !== tt ? tt : ""), Vt = (0, Lt.useRef)(null), {
        searchQuery: ct
      } = wt;
      (0, Lt.useEffect)((() => {
        Ht(null !== ct && void 0 !== ct ? ct : ""), Vt.current && (Vt.current.value = null !== ct && void 0 !== ct ? ct : "")
      }), [ct]);
      const [zt, Et] = (0, Lt.useState)(null), [St, Jt] = (0, Lt.useState)(!1), [tp, pp] = (0, Lt.useState)(!1), [hp, Lp] = (0, Lt.useState)(0), Rp = (0, Lt.useRef)(0), Ap = JSON.stringify(wt), bp = (0, Mt.m)();

      function Up() {
        null !== bp ? (Dt(bp), qt.b.set({
          openEverythingMenuName: Ut.q.SETTINGS,
          openSettingsCategory: "Dr"
        })) : Dt("/")
      }

      function Gp(tt) {
        Nt((pt => {
          (0, Mt.ib)(pt, {
            ...wt,
            pageNumber: 1,
            ...tt
          })
        }))
      }

      function ep() {
        const tt = xt.trim() || null;
        Gp({
          searchQuery: tt,
          ...null !== tt && !Zt.current && (0, Mt.p)(wt) && {
            withFeatures: [],
            withoutFeatures: []
          }
        })
      }(0, Kt.c)(Up), (0, Xt.e)(), (0, Lt.useEffect)((() => {
        if (dt) return;
        const tt = ++Rp.current,
          pt = JSON.parse(Ap);
        Jt(!0), pp(!1), async function(tt) {
          if ("mine" === tt.section) return {
            kind: "owned",
            packs: await ot.d.getOwnedShaderPacks(lt)
          };
          const pt = "favourites" === tt.section,
            ht = pt && (0, Mt.p)(tt),
            Lt = await ot.d.getShaderPacks(lt, {
              sort: pt ? Mt.f : tt.sort,
              features: ht ? [] : tt.withFeatures,
              withoutFeatures: ht ? [] : tt.withoutFeatures,
              searchQuery: tt.searchQuery,
              pageNumber: tt.pageNumber,
              pageSize: ut,
              onlyFavourites: pt,
              banned: (0, Mt.t)(lt) ? (0, Mt.d)(tt.banned) : void 0
            });
          return {
            kind: "listing",
            page: Lt
          }
        }(pt).then((pt => {
          Rp.current === tt && Et(pt)
        })).catch((pt => {
          Rp.current === tt && (console.error("Failed to get shader packs", pt), Et(null), pp(!0))
        })).finally((() => {
          Rp.current === tt && Jt(!1)
        }))
      }), [Ap, lt, dt, hp]);
      const [kp, mp] = (0, Lt.useState)(null), Tp = null !== (ht = null === (At = ("listing" === (null === zt || void 0 === zt ? void 0 : zt.kind) ? zt.page.results : (null !== (pt = null === zt || void 0 === zt ? void 0 : zt.packs) && void 0 !== pt ? pt : []).flatMap((tt => tt.live ? [tt.live] : [])))[0]) || void 0 === At ? void 0 : At.baselineVersion) && void 0 !== ht ? ht : null;
      (0, Lt.useEffect)((() => {
        null !== Tp && mp(Tp)
      }), [Tp]);
      const Op = "mine" === wt.section,
        rp = (0, Mt.t)(lt),
        fp = tt => {
          "explore" !== wt.section && (tt.stopPropagation(), tt.preventDefault(), Gp({
            section: "explore"
          }))
        };
      return (0, jt.jsxs)("div", {
        className: "ShaderPackBrowse AnimFadeIn",
        children: [(0, jt.jsx)(Tt.c, {
          onClick: Up,
          children: Bt(null === bp ? "homePage:backToGames" : "shaderPackListing:backToSettings")
        }), (0, jt.jsxs)("div", {
          className: "ShaderPackBrowseHeader",
          children: [(0, jt.jsxs)("div", {
            className: "ShaderPackBrowseHeaderRow",
            children: [(0, jt.jsx)("h1", {
              className: "VisuallyHidden",
              children: Bt("shaderPackListing:title")
            }), (0, jt.jsxs)("div", {
              className: "ShaderPackBrowseTabs",
              children: [(0, jt.jsx)("div", {
                className: bt()("ShaderPackBrowseSort", {
                  Active: "explore" === wt.section
                }),
                onMouseDownCapture: fp,
                onTouchEndCapture: fp,
                children: (0, jt.jsx)(Ot.c, {
                  options: Gt.v.map((tt => ({
                    value: tt,
                    label: Bt(Mt._[tt])
                  }))),
                  value: wt.sort,
                  onChange: tt => {
                    Gp({
                      section: "explore",
                      sort: tt.value
                    })
                  }
                })
              }), Object.keys(Pt).map((tt => (0, jt.jsx)(Tt.S, {
                active: wt.section === tt,
                onClick: () => {
                  Gp({
                    section: tt
                  })
                },
                children: Bt(Pt[tt])
              }, tt)))]
            }), !Op && (0, jt.jsx)("div", {
              className: "ShaderPackBrowseDivider"
            }), !Op && (0, jt.jsxs)("div", {
              className: "ShaderPackBrowseSearch",
              children: [(0, jt.jsx)("div", {
                className: "ShaderPackBrowseSearchIcon",
                children: (0, jt.jsx)(et.e, {
                  name: "magnifying-glass"
                })
              }), (0, jt.jsx)(ft.b, {
                className: "ShaderPackBrowseSearchInput",
                placeholderText: Bt("shaderPackListing:searchPlaceholder"),
                maxLength: Gt.L,
                defaultValue: xt,
                domRef: Vt,
                onValueChange: Ht,
                onEnter: ep
              }), (0, jt.jsx)(Tt.e, {
                onClick: ep,
                children: Bt("general:search")
              })]
            }), !Op && (0, jt.jsxs)(Tt.S, {
              className: bt()("ShaderPackBrowseFilterToggle", {
                Open: nt
              }),
              pressed: nt,
              onClick: () => {
                vt(!nt)
              },
              children: [Bt("shaderPackListing:filter"), " ", (0, jt.jsx)(et.e, {
                name: nt ? "angle-up" : "angle-down"
              })]
            }), (0, jt.jsx)("div", {
              className: "ShaderPackBrowseSpace"
            }), Qt.featureFlags.settings.canUseShaderPacks && (0, jt.jsxs)(Tt.m, {
              onClick: () => {
                Dt(Mt.W)
              },
              children: [(0, jt.jsx)(et.e, {
                name: "upload"
              }), " ", Bt("shaderPackListing:publish")]
            })]
          }), !Op && nt && (0, jt.jsxs)("div", {
            className: "ShaderPackBrowseFeatures",
            children: [Mt.w.map((tt => {
              const pt = (0, Mt.h)(wt, tt),
                ht = Bt(Mt.I[tt]);
              return (0, jt.jsx)(Tt.S, {
                className: bt()("ShaderPackBrowseFeature", {
                  Without: "without" === pt
                }),
                active: "with" === pt,
                pressed: null !== pt,
                onClick: () => {
                  Zt.current = !0, Gp((0, Mt.fb)(wt, tt))
                },
                children: (0, jt.jsxs)("span", {
                  className: "ShaderPackBrowseFeatureLabel",
                  children: [(0, jt.jsxs)("span", {
                    className: "ShaderPackBrowseFeatureReserve",
                    children: [(0, jt.jsx)(et.e, {
                      name: "check"
                    }), " ", ht]
                  }), (0, jt.jsxs)("span", {
                    children: [null !== pt && (0, jt.jsx)(et.e, {
                      name: "with" === pt ? "check" : "xmark"
                    }), " ", ht]
                  })]
                })
              }, tt)
            })), rp && (0, jt.jsx)(Tt.S, {
              className: bt()("ShaderPackBrowseFeature", {
                Without: "without" === wt.banned
              }),
              active: "with" === wt.banned,
              pressed: null !== wt.banned,
              onClick: () => {
                const tt = "without" === wt.banned && !Zt.current && (0, Mt.p)(wt);
                Gp({
                  banned: (0, Mt.x)(wt.banned),
                  ...tt && {
                    withFeatures: [],
                    withoutFeatures: []
                  }
                })
              },
              children: (0, jt.jsxs)("span", {
                className: "ShaderPackBrowseFeatureLabel",
                children: [(0, jt.jsxs)("span", {
                  className: "ShaderPackBrowseFeatureReserve",
                  children: [(0, jt.jsx)(et.e, {
                    name: "check"
                  }), " BANNED"]
                }), (0, jt.jsxs)("span", {
                  children: [null !== wt.banned && (0, jt.jsx)(et.e, {
                    name: "with" === wt.banned ? "check" : "xmark"
                  }), " BANNED"]
                })]
              })
            })]
          })]
        }), (!Op || null !== kp) && (0, jt.jsx)("div", {
          className: "ShaderPackBrowseScenes",
          children: (0, jt.jsx)(Wt.e, {
            selected: gt,
            onSelect: Ft,
            imageUrl: tt => null === kp ? null : (0, Gt.q)(It.clientSideServerUrls.s3Url, kp, tt, "thumb")
          })
        }), (0, jt.jsx)(st, {
          results: zt,
          loading: St,
          failed: tp,
          onRetry: () => {
            Lp((tt => tt + 1))
          },
          view: wt,
          previewView: gt
        }), "listing" === (null === zt || void 0 === zt ? void 0 : zt.kind) && (0, jt.jsx)(rt.b, {
          className: "ShaderPackBrowsePagination",
          page: zt.page.pageNumber,
          totalPages: zt.page.totalPages,
          onSetPage: tt => {
            Nt((pt => {
              (0, mt.k)(pt, tt)
            }))
          },
          getPageHref: function(tt) {
            const pt = new URLSearchParams(yt);
            (0, mt.k)(pt, tt);
            const ht = pt.toString();
            return ht ? `${Ct.pathname}?${ht}` : Ct.pathname
          }
        })]
      })
    }
  },
  8956: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => Ut
    });
    var Lt = ht(1330),
      Rt = ht.n(Lt),
      At = ht(1418),
      bt = ht(1504);

    function Ut(tt) {
      let {
        item: pt,
        className: ht
      } = tt;
      const {
        t: Lt
      } = (0, At.A)();
      return null === pt.renderId || pt.previewsOutdated ? (0, bt.jsx)("div", {
        className: Rt()("ShaderPackPreviewsNotice", ht),
        children: (0, bt.jsx)("span", {
          children: Lt(null === pt.renderId ? "shaderPackListing:screenshotsNotGenerated" : "shaderPackListing:screenshotsNotRegenerated")
        })
      }) : null
    }
  },
  8965: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => et
    });
    var Lt = ht(1330),
      Rt = ht.n(Lt),
      At = ht(8950),
      bt = ht(1418),
      Ut = ht(8947),
      Gt = ht(1504);

    function et(tt) {
      let {
        selected: pt,
        onSelect: ht,
        imageUrl: Lt
      } = tt;
      const {
        t: et
      } = (0, bt.A)();
      return (0, Gt.jsx)("div", {
        className: "ShaderPackViewPicker",
        children: At.F.map((tt => {
          const At = Lt(tt);
          return (0, Gt.jsxs)("button", {
            type: "button",
            "aria-pressed": tt === pt,
            className: Rt()("ShaderPackViewOption", {
              Selected: tt === pt
            }),
            onClick: () => {
              ht(tt)
            },
            children: [null !== At && (0, Gt.jsx)("img", {
              src: At,
              alt: "",
              loading: "lazy",
              draggable: !1
            }), (0, Gt.jsx)("span", {
              className: "SmallTextBold",
              children: et(Ut.cb[tt])
            })]
          }, tt)
        }))
      })
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);