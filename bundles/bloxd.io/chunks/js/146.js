export const id = 146;
export const ids = [146];
export const modules = {
  7876: (xx, Hx, Ox) => {
    Ox.r(Hx), Ox.d(Hx, {
      default: () => lx
    });
    var rx = Ox(64),
      Kx = Ox(1857),
      hx = Ox(1271),
      cx = Ox.n(hx),
      Jx = Ox(390),
      tx = Ox(7884),
      Sx = Ox(1641),
      Dx = Ox(1844),
      ox = Ox(5656),
      ix = Ox(1778),
      Xx = Ox(4623),
      Ix = Ox(5658),
      jx = Ox(2027),
      Nx = Ox(5654),
      Ax = Ox(1289),
      fx = Ox(17),
      Tx = Ox(1824),
      ax = Ox(1373),
      Px = Ox(99),
      zx = Ox(1360),
      Wx = Ox(1636),
      Yx = Ox(1399),
      Fx = Ox(7880),
      ux = Ox(7887),
      dx = Ox(1484);

    function Gx(xx) {
      let {
        pack: Hx,
        view: Ox,
        favourite: rx,
        notice: Kx
      } = xx;
      const {
        width: hx,
        height: Jx
      } = tx.s.thumb, {
        live: ox
      } = Hx;
      return (0, dx.jsx)("div", {
        className: "ShaderPackCard",
        children: (0, dx.jsxs)("div", {
          className: "ShaderPackCardTile",
          children: [(0, dx.jsxs)(Dx.LinkPreserveSearch, {
            to: (0, Fx.Z)(Hx.packId),
            className: "ShaderPackCardLink",
            children: [ox && (0, dx.jsx)("img", {
              className: "ShaderPackCardImage",
              src: (0, tx.v)(ax.clientSideServerUrls.s3Url, ox, Ox, "thumb"),
              width: hx,
              height: Jx,
              loading: "lazy",
              alt: "",
              draggable: !1
            }), ox && (0, dx.jsx)(ux.e, {
              item: ox
            }), !ox && (0, dx.jsx)("div", {
              className: "ShaderPackCardImage ShaderPackCardImagePending",
              children: (0, dx.jsx)(Sx.e, {
                name: "hourglass"
              })
            }), (0, dx.jsxs)("div", {
              className: "ShaderPackCardText",
              children: [Kx && (0, dx.jsx)("div", {
                className: cx()("ShaderPackCardNotice", {
                  Warning: "warning" === Kx.tone
                }),
                children: Kx.text
              }), (0, dx.jsx)("div", {
                className: "ShaderPackCardName SmallTextBold",
                children: Hx.name
              })]
            })]
          }), ox && (0, dx.jsxs)("div", {
            className: "ShaderPackCardStats",
            children: [(0, dx.jsxs)("div", {
              className: "ShaderPackCardUses SmallTextBold",
              children: [(0, dx.jsx)(Sx.e, {
                name: "download"
              }), (0, Yx.N)(ox.downloads)]
            }), rx && (0, dx.jsx)(ix.v, {
              onClick: rx.onToggle,
              isLiked: !0 === rx.isFavourite,
              isLoading: null === rx.isFavourite
            })]
          })]
        })
      })
    }
    var bx = Ox(7891);

    function Mx(xx) {
      let {
        results: Hx,
        loading: Ox,
        failed: rx,
        onRetry: Kx,
        view: hx,
        previewView: Jx
      } = xx;
      const {
        t: tx
      } = (0, zx.D)(), Sx = (0, bx.k)(), Dx = Date.now(), ox = null === Hx ? 0 : "owned" === Hx.kind ? Hx.packs.length : Hx.page.results.length;
      return (0, dx.jsxs)("div", {
        className: cx()("ShaderPackBrowseResults", {
          Loading: Ox && null !== Hx
        }),
        children: [Ox && null === Hx && (0, dx.jsx)("div", {
          className: "ShaderPackBrowseMessage",
          children: (0, dx.jsx)(Wx.c, {})
        }), rx && (0, dx.jsxs)("div", {
          className: "ShaderPackBrowseMessage",
          children: [tx("shaderPackListing:loadFailed"), (0, dx.jsx)(ix.g, {
            onClick: Kx,
            children: tx("general:tryAgain")
          })]
        }), "listing" === (null === Hx || void 0 === Hx ? void 0 : Hx.kind) && ox > 0 && (0, dx.jsx)("div", {
          className: "ShaderPackBrowseGrid",
          children: Hx.page.results.map((xx => (0, dx.jsx)(Gx, {
            pack: {
              packId: xx.packId,
              name: xx.name,
              live: xx
            },
            view: Jx,
            favourite: {
              isFavourite: Sx.isFavourite(xx.packId),
              onToggle: () => {
                Sx.toggle(xx.packId)
              }
            }
          }, xx.packId)))
        }), "owned" === (null === Hx || void 0 === Hx ? void 0 : Hx.kind) && ox > 0 && (0, dx.jsx)("div", {
          className: "ShaderPackBrowseGrid",
          children: Hx.packs.map((xx => {
            var Hx;
            return (0, dx.jsx)(Gx, {
              pack: xx,
              view: Jx,
              notice: xx.owner ? (0, Fx.X)(xx.owner, !(null === (Hx = xx.live) || void 0 === Hx || !Hx.renderId), Dx, tx)[0] : void 0
            }, xx.packId)
          }))
        }), null !== Hx && 0 === ox && (0, dx.jsx)("div", {
          className: "ShaderPackBrowseMessage",
          children: tx(Qx(hx))
        })]
      })
    }

    function Qx(xx) {
      return "mine" === xx.section ? "shaderPackListing:noOwnPacks" : (0, Fx.v)(xx) ? "general:noResults" : "favourites" === xx.section ? "shaderPackListing:noFavourites" : "general:noResults"
    }
    var mx = Ox(7903);
    const sx = 24,
      nx = {
        favourites: "general:favourites",
        mine: "shaderPackListing:mine"
      };

    function lx() {
      var xx, Hx, Ox, hx;
      const {
        t: Wx
      } = (0, zx.D)(), Yx = (0, Dx.useNavigatePreserveSearch)(), ux = (0, Kx.x)(), {
        userContext: Gx,
        isUserContextUpdating: Qx
      } = (0, Ax.b)(), [lx, ex] = (0, bx.j)(), [px, Ex] = (0, bx.h)(), Rx = (0, rx.useRef)(!1), [Ux, qx] = (0, ox.m)(), Lx = (0, Fx.F)(Ux), [Vx, wx] = (0, rx.useState)(null !== (xx = Lx.searchQuery) && void 0 !== xx ? xx : ""), Bx = (0, rx.useRef)(null), {
        searchQuery: Zx
      } = Lx;
      (0, rx.useEffect)((() => {
        wx(null !== Zx && void 0 !== Zx ? Zx : ""), Bx.current && (Bx.current.value = null !== Zx && void 0 !== Zx ? Zx : "")
      }), [Zx]);
      const [gx, Cx] = (0, rx.useState)(null), [kx, yx] = (0, rx.useState)(!1), [vx, xH] = (0, rx.useState)(!1), [HH, OH] = (0, rx.useState)(0), rH = (0, rx.useRef)(0), KH = JSON.stringify(Lx), hH = (0, Fx.m)();

      function cH() {
        null !== hH ? (Yx(hH), fx.b.set({
          openEverythingMenuName: Jx.m.SETTINGS,
          openSettingsCategory: "eI"
        })) : Yx("/")
      }

      function JH(xx) {
        qx((Hx => {
          (0, Fx.jb)(Hx, {
            ...Lx,
            pageNumber: 1,
            ...xx
          })
        }))
      }

      function tH() {
        const xx = Vx.trim() || null;
        JH({
          searchQuery: xx,
          ...null !== xx && !Rx.current && (0, Fx.q)(Lx) && {
            withFeatures: [],
            withoutFeatures: []
          }
        })
      }(0, Nx.c)(cH), (0, bx.e)(), (0, rx.useEffect)((() => {
        if (Qx) return;
        const xx = ++rH.current,
          Hx = JSON.parse(KH);
        yx(!0), xH(!1), async function(xx) {
          if ("mine" === xx.section) return {
            kind: "owned",
            packs: await Tx.b.getOwnedShaderPacks(Gx)
          };
          const Hx = "favourites" === xx.section,
            Ox = Hx && (0, Fx.q)(xx),
            rx = await Tx.b.getShaderPacks(Gx, {
              sort: Hx ? Fx.d : xx.sort,
              features: Ox ? [] : xx.withFeatures,
              withoutFeatures: Ox ? [] : xx.withoutFeatures,
              searchQuery: xx.searchQuery,
              pageNumber: xx.pageNumber,
              pageSize: sx,
              onlyFavourites: Hx,
              banned: (0, Fx.s)(Gx) ? (0, Fx.c)(xx.banned) : void 0
            });
          return {
            kind: "listing",
            page: rx
          }
        }(Hx).then((Hx => {
          rH.current === xx && Cx(Hx)
        })).catch((Hx => {
          rH.current === xx && (console.error("Failed to get shader packs", Hx), Cx(null), xH(!0))
        })).finally((() => {
          rH.current === xx && yx(!1)
        }))
      }), [KH, Gx, Qx, HH]);
      const [SH, DH] = (0, rx.useState)(null), oH = null !== (Ox = null === (hx = ("listing" === (null === gx || void 0 === gx ? void 0 : gx.kind) ? gx.page.results : (null !== (Hx = null === gx || void 0 === gx ? void 0 : gx.packs) && void 0 !== Hx ? Hx : []).flatMap((xx => xx.live ? [xx.live] : [])))[0]) || void 0 === hx ? void 0 : hx.baselineVersion) && void 0 !== Ox ? Ox : null;
      (0, rx.useEffect)((() => {
        null !== oH && DH(oH)
      }), [oH]);
      const iH = "mine" === Lx.section,
        XH = (0, Fx.s)(Gx),
        IH = xx => {
          "explore" !== Lx.section && (xx.stopPropagation(), xx.preventDefault(), JH({
            section: "explore"
          }))
        };
      return (0, dx.jsxs)("div", {
        className: "ShaderPackBrowse AnimFadeIn",
        children: [(0, dx.jsx)(ix.e, {
          onClick: cH,
          children: Wx(null === hH ? "homePage:backToGames" : "shaderPackListing:backToSettings")
        }), (0, dx.jsxs)("div", {
          className: "ShaderPackBrowseHeader",
          children: [(0, dx.jsxs)("div", {
            className: "ShaderPackBrowseHeaderRow",
            children: [(0, dx.jsx)("h1", {
              className: "VisuallyHidden",
              children: Wx("shaderPackListing:title")
            }), (0, dx.jsxs)("div", {
              className: "ShaderPackBrowseTabs",
              children: [(0, dx.jsx)("div", {
                className: cx()("ShaderPackBrowseSort", {
                  Active: "explore" === Lx.section
                }),
                onMouseDownCapture: IH,
                onTouchEndCapture: IH,
                children: (0, dx.jsx)(Xx.e, {
                  options: tx.x.map((xx => ({
                    value: xx,
                    label: Wx(Fx.db[xx])
                  }))),
                  value: Lx.sort,
                  onChange: xx => {
                    JH({
                      section: "explore",
                      sort: xx.value
                    })
                  }
                })
              }), Object.keys(nx).map((xx => (0, dx.jsx)(ix.R, {
                active: Lx.section === xx,
                onClick: () => {
                  JH({
                    section: xx
                  })
                },
                children: Wx(nx[xx])
              }, xx)))]
            }), !iH && (0, dx.jsx)("div", {
              className: "ShaderPackBrowseDivider"
            }), !iH && (0, dx.jsxs)("div", {
              className: "ShaderPackBrowseSearch",
              children: [(0, dx.jsx)("div", {
                className: "ShaderPackBrowseSearchIcon",
                children: (0, dx.jsx)(Sx.e, {
                  name: "magnifying-glass"
                })
              }), (0, dx.jsx)(jx.b, {
                className: "ShaderPackBrowseSearchInput",
                placeholderText: Wx("shaderPackListing:searchPlaceholder"),
                maxLength: tx.H,
                defaultValue: Vx,
                domRef: Bx,
                onValueChange: wx,
                onEnter: tH
              }), (0, dx.jsx)(ix.g, {
                onClick: tH,
                children: Wx("general:search")
              })]
            }), !iH && (0, dx.jsxs)(ix.R, {
              className: cx()("ShaderPackBrowseFilterToggle", {
                Open: px
              }),
              pressed: px,
              onClick: () => {
                Ex(!px)
              },
              children: [Wx("shaderPackListing:filter"), " ", (0, dx.jsx)(Sx.e, {
                name: px ? "angle-up" : "angle-down"
              })]
            }), (0, dx.jsx)("div", {
              className: "ShaderPackBrowseSpace"
            }), Px.featureFlags.settings.canUseShaderPacks && (0, dx.jsxs)(ix.l, {
              onClick: () => {
                Yx(Fx.ab)
              },
              children: [(0, dx.jsx)(Sx.e, {
                name: "upload"
              }), " ", Wx("shaderPackListing:publish")]
            })]
          }), !iH && px && (0, dx.jsxs)("div", {
            className: "ShaderPackBrowseFeatures",
            children: [Fx.z.map((xx => {
              const Hx = (0, Fx.e)(Lx, xx),
                Ox = Wx(Fx.Q[xx]);
              return (0, dx.jsx)(ix.R, {
                className: cx()("ShaderPackBrowseFeature", {
                  Without: "without" === Hx
                }),
                active: "with" === Hx,
                pressed: null !== Hx,
                onClick: () => {
                  Rx.current = !0, JH((0, Fx.gb)(Lx, xx))
                },
                children: (0, dx.jsxs)("span", {
                  className: "ShaderPackBrowseFeatureLabel",
                  children: [(0, dx.jsxs)("span", {
                    className: "ShaderPackBrowseFeatureReserve",
                    children: [(0, dx.jsx)(Sx.e, {
                      name: "check"
                    }), " ", Ox]
                  }), (0, dx.jsxs)("span", {
                    children: [null !== Hx && (0, dx.jsx)(Sx.e, {
                      name: "with" === Hx ? "check" : "xmark"
                    }), " ", Ox]
                  })]
                })
              }, xx)
            })), XH && (0, dx.jsx)(ix.R, {
              className: cx()("ShaderPackBrowseFeature", {
                Without: "without" === Lx.banned
              }),
              active: "with" === Lx.banned,
              pressed: null !== Lx.banned,
              onClick: () => {
                const xx = "without" === Lx.banned && !Rx.current && (0, Fx.q)(Lx);
                JH({
                  banned: (0, Fx.B)(Lx.banned),
                  ...xx && {
                    withFeatures: [],
                    withoutFeatures: []
                  }
                })
              },
              children: (0, dx.jsxs)("span", {
                className: "ShaderPackBrowseFeatureLabel",
                children: [(0, dx.jsxs)("span", {
                  className: "ShaderPackBrowseFeatureReserve",
                  children: [(0, dx.jsx)(Sx.e, {
                    name: "check"
                  }), " BANNED"]
                }), (0, dx.jsxs)("span", {
                  children: [null !== Lx.banned && (0, dx.jsx)(Sx.e, {
                    name: "with" === Lx.banned ? "check" : "xmark"
                  }), " BANNED"]
                })]
              })
            })]
          })]
        }), (!iH || null !== SH) && (0, dx.jsx)("div", {
          className: "ShaderPackBrowseScenes",
          children: (0, dx.jsx)(mx.b, {
            selected: lx,
            onSelect: ex,
            imageUrl: xx => null === SH ? null : (0, tx.o)(ax.clientSideServerUrls.s3Url, SH, xx, "thumb")
          })
        }), (0, dx.jsx)(Mx, {
          results: gx,
          loading: kx,
          failed: vx,
          onRetry: () => {
            OH((xx => xx + 1))
          },
          view: Lx,
          previewView: lx
        }), "listing" === (null === gx || void 0 === gx ? void 0 : gx.kind) && (0, dx.jsx)(Ix.b, {
          className: "ShaderPackBrowsePagination",
          page: gx.page.pageNumber,
          totalPages: gx.page.totalPages,
          onSetPage: xx => {
            qx((Hx => {
              (0, ox.k)(Hx, xx)
            }))
          },
          getPageHref: function(xx) {
            const Hx = new URLSearchParams(Ux);
            (0, ox.k)(Hx, xx);
            const Ox = Hx.toString();
            return Ox ? `${ux.pathname}?${Ox}` : ux.pathname
          }
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);