export const id = 168;
export const ids = [168];
export const modules = {
  8963: (xx, Ex, Hx) => {
    Hx.r(Ex), Hx.d(Ex, {
      default: () => lx
    });
    var Kx = Hx(76),
      rx = Hx(1857),
      vx = Hx(1311),
      Bx = Hx.n(vx),
      ox = Hx(452),
      fx = Hx(8978),
      cx = Hx(1700),
      Tx = Hx(1845),
      px = Hx(6455),
      hx = Hx(1772),
      Px = Hx(5038),
      Zx = Hx(6458),
      jx = Hx(2105),
      Yx = Hx(6449),
      Sx = Hx(1326),
      dx = Hx(25),
      Gx = Hx(1834),
      ux = Hx(1404),
      ax = Hx(113),
      Rx = Hx(1391),
      tx = Hx(1781),
      Ax = Hx(444),
      bx = Hx(8972),
      Qx = Hx(8986),
      nx = Hx(1475),
      wx = Hx(1482);

    function Dx(xx) {
      let {
        pack: Ex,
        view: Hx,
        favourite: Kx,
        notice: rx
      } = xx;
      const {
        width: vx,
        height: ox
      } = fx.w.thumb, {
        live: px
      } = Ex;
      return (0, wx.jsx)("div", {
        className: "ShaderPackCard",
        children: (0, wx.jsxs)(nx.b, {
          level: 3,
          size: "medium",
          interactive: !0,
          surface: "raised",
          className: "ShaderPackCardTile",
          children: [(0, wx.jsxs)(Tx.LinkPreserveSearch, {
            to: (0, bx.ib)(Ex.packId),
            className: "ShaderPackCardLink",
            children: [px && (0, wx.jsx)("img", {
              className: "ShaderPackCardImage",
              src: (0, fx.z)(ux.clientSideServerUrls.s3Url, px, Hx, "thumb"),
              width: vx,
              height: ox,
              loading: "lazy",
              alt: "",
              draggable: !1
            }), px && (0, wx.jsx)(Qx.e, {
              item: px
            }), !px && (0, wx.jsx)("div", {
              className: "ShaderPackCardImage ShaderPackCardImagePending",
              children: (0, wx.jsx)(cx.c, {
                name: "hourglass"
              })
            }), (0, wx.jsxs)("div", {
              className: "ShaderPackCardText",
              children: [rx && (0, wx.jsx)("div", {
                className: Bx()("ShaderPackCardNotice", {
                  Warning: "warning" === rx.tone
                }),
                children: rx.text
              }), (0, wx.jsx)("div", {
                className: "ShaderPackCardName SmallTextBold",
                children: Ex.name
              })]
            })]
          }), px && (0, wx.jsxs)("div", {
            className: "ShaderPackCardStats",
            children: [(0, wx.jsxs)("div", {
              className: "ShaderPackCardUses SmallTextBold",
              children: [(0, wx.jsx)(cx.c, {
                name: "download"
              }), (0, Ax.L)(px.downloads)]
            }), Kx && (0, wx.jsx)(hx.C, {
              onClick: Kx.onToggle,
              isLiked: !0 === Kx.isFavourite,
              isLoading: null === Kx.isFavourite
            })]
          })]
        })
      })
    }
    var Fx = Hx(8991);

    function Xx(xx) {
      let {
        results: Ex,
        loading: Hx,
        failed: Kx,
        onRetry: rx,
        view: vx,
        previewView: ox
      } = xx;
      const {
        t: fx
      } = (0, Rx.J)(), cx = (0, Fx.k)(), Tx = Date.now(), px = null === Ex ? 0 : "owned" === Ex.kind ? Ex.packs.length : Ex.page.results.length;
      return (0, wx.jsxs)("div", {
        className: Bx()("ShaderPackBrowseResults", {
          Loading: Hx && null !== Ex
        }),
        children: [Hx && null === Ex && (0, wx.jsx)("div", {
          className: "ShaderPackBrowseMessage",
          children: (0, wx.jsx)(tx.d, {})
        }), Kx && (0, wx.jsxs)("div", {
          className: "ShaderPackBrowseMessage",
          children: [fx("shaderPackListing:loadFailed"), (0, wx.jsx)(hx.f, {
            onClick: rx,
            children: fx("general:tryAgain")
          })]
        }), "listing" === (null === Ex || void 0 === Ex ? void 0 : Ex.kind) && px > 0 && (0, wx.jsx)("div", {
          className: "ShaderPackBrowseGrid",
          children: Ex.page.results.map((xx => (0, wx.jsx)(Dx, {
            pack: {
              packId: xx.packId,
              name: xx.name,
              live: xx
            },
            view: ox,
            favourite: {
              isFavourite: cx.isFavourite(xx.packId),
              onToggle: () => {
                cx.toggle(xx.packId)
              }
            }
          }, xx.packId)))
        }), "owned" === (null === Ex || void 0 === Ex ? void 0 : Ex.kind) && px > 0 && (0, wx.jsx)("div", {
          className: "ShaderPackBrowseGrid",
          children: Ex.packs.map((xx => {
            var Ex;
            return (0, wx.jsx)(Dx, {
              pack: xx,
              view: ox,
              notice: xx.owner ? (0, bx.eb)(xx.owner, !(null === (Ex = xx.live) || void 0 === Ex || !Ex.renderId), Tx, fx)[0] : void 0
            }, xx.packId)
          }))
        }), null !== Ex && 0 === px && (0, wx.jsx)("div", {
          className: "ShaderPackBrowseMessage",
          children: fx(qx(vx))
        })]
      })
    }

    function qx(xx) {
      return "mine" === xx.section ? "shaderPackListing:noOwnPacks" : (0, bx.z)(xx) ? "general:noResults" : "favourites" === xx.section ? "shaderPackListing:noFavourites" : "general:noResults"
    }
    var gx = Hx(9e3);
    const Vx = 24,
      Ix = {
        favourites: "general:favourites",
        mine: "shaderPackListing:mine"
      };

    function lx() {
      var xx, Ex, Hx, vx;
      const {
        t: tx
      } = (0, Rx.J)(), Ax = (0, Tx.useNavigatePreserveSearch)(), Qx = (0, rx.r)(), {
        userContext: nx,
        isUserContextUpdating: Dx
      } = (0, Sx.c)(), [qx, lx] = (0, Fx.i)(), [yx, Ux] = (0, Fx.h)(), kx = (0, Kx.useRef)(!1), [Mx, Jx] = (0, px.s)(), ex = (0, bx.N)(Mx), [mx, Lx] = (0, Kx.useState)(null !== (xx = ex.searchQuery) && void 0 !== xx ? xx : ""), Ox = (0, Kx.useRef)(null), {
        searchQuery: Wx
      } = ex;
      (0, Kx.useEffect)((() => {
        Lx(null !== Wx && void 0 !== Wx ? Wx : ""), Ox.current && (Ox.current.value = null !== Wx && void 0 !== Wx ? Wx : "")
      }), [Wx]);
      const [ix, zx] = (0, Kx.useState)(null), [Nx, Cx] = (0, Kx.useState)(!1), [sx, xE] = (0, Kx.useState)(!1), [EE, HE] = (0, Kx.useState)(0), KE = (0, Kx.useRef)(0), rE = JSON.stringify(ex), vE = (0, bx.r)();

      function BE() {
        null !== vE ? (Ax(vE), dx.d.set({
          openEverythingMenuName: ox.l.SETTINGS,
          openSettingsCategory: "qh"
        })) : Ax("/")
      }

      function oE(xx) {
        Jx((Ex => {
          (0, bx.wb)(Ex, {
            ...ex,
            pageNumber: 1,
            ...xx
          })
        }))
      }

      function fE() {
        const xx = mx.trim() || null;
        oE({
          searchQuery: xx,
          ...null !== xx && !kx.current && (0, bx.t)(ex) && {
            withFeatures: [],
            withoutFeatures: []
          }
        })
      }(0, Yx.e)(BE), (0, Fx.e)(), (0, Kx.useEffect)((() => {
        if (Dx) return;
        const xx = ++KE.current,
          Ex = JSON.parse(rE);
        Cx(!0), xE(!1), async function(xx) {
          if ("mine" === xx.section) return {
            kind: "owned",
            packs: await Gx.d.getOwnedShaderPacks(nx)
          };
          const Ex = "favourites" === xx.section,
            Hx = Ex && (0, bx.t)(xx),
            Kx = await Gx.d.getShaderPacks(nx, {
              sort: Ex ? bx.g : xx.sort,
              features: Hx ? [] : xx.withFeatures,
              withoutFeatures: Hx ? [] : xx.withoutFeatures,
              searchQuery: xx.searchQuery,
              pageNumber: xx.pageNumber,
              pageSize: Vx,
              onlyFavourites: Ex,
              banned: (0, bx.x)(nx) ? (0, bx.c)(xx.banned) : void 0
            });
          return {
            kind: "listing",
            page: Kx
          }
        }(Ex).then((Ex => {
          KE.current === xx && zx(Ex)
        })).catch((Ex => {
          KE.current === xx && (console.error("Failed to get shader packs", Ex), zx(null), xE(!0))
        })).finally((() => {
          KE.current === xx && Cx(!1)
        }))
      }), [rE, nx, Dx, EE]);
      const [cE, TE] = (0, Kx.useState)(null), pE = null !== (Hx = null === (vx = ("listing" === (null === ix || void 0 === ix ? void 0 : ix.kind) ? ix.page.results : (null !== (Ex = null === ix || void 0 === ix ? void 0 : ix.packs) && void 0 !== Ex ? Ex : []).flatMap((xx => xx.live ? [xx.live] : [])))[0]) || void 0 === vx ? void 0 : vx.baselineVersion) && void 0 !== Hx ? Hx : null;
      (0, Kx.useEffect)((() => {
        null !== pE && TE(pE)
      }), [pE]);
      const hE = "mine" === ex.section,
        PE = (0, bx.x)(nx),
        ZE = xx => {
          "explore" !== ex.section && (xx.stopPropagation(), xx.preventDefault(), oE({
            section: "explore"
          }))
        };
      return (0, wx.jsxs)("div", {
        className: "ShaderPackBrowse AnimFadeIn",
        children: [(0, wx.jsx)(hx.c, {
          onClick: BE,
          children: tx(null === vE ? "homePage:backToGames" : "shaderPackListing:backToSettings")
        }), (0, wx.jsxs)("div", {
          className: "ShaderPackBrowseHeader",
          children: [(0, wx.jsxs)("div", {
            className: "ShaderPackBrowseHeaderRow",
            children: [(0, wx.jsx)("h1", {
              className: "VisuallyHidden",
              children: tx("shaderPackListing:title")
            }), (0, wx.jsxs)("div", {
              className: "ShaderPackBrowseTabs",
              children: [(0, wx.jsx)("div", {
                className: Bx()("ShaderPackBrowseSort", {
                  Active: "explore" === ex.section
                }),
                onMouseDownCapture: ZE,
                onTouchEndCapture: ZE,
                children: (0, wx.jsx)(Px.d, {
                  options: fx.A.map((xx => ({
                    value: xx,
                    label: tx(bx.qb[xx])
                  }))),
                  value: ex.sort,
                  onChange: xx => {
                    oE({
                      section: "explore",
                      sort: xx.value
                    })
                  }
                })
              }), Object.keys(Ix).map((xx => (0, wx.jsx)(hx.ab, {
                active: ex.section === xx,
                onClick: () => {
                  oE({
                    section: xx
                  })
                },
                children: tx(Ix[xx])
              }, xx)))]
            }), !hE && (0, wx.jsx)("div", {
              className: "ShaderPackBrowseDivider"
            }), !hE && (0, wx.jsxs)("div", {
              className: "ShaderPackBrowseSearch",
              children: [(0, wx.jsx)("div", {
                className: "ShaderPackBrowseSearchIcon",
                children: (0, wx.jsx)(cx.c, {
                  name: "magnifying-glass"
                })
              }), (0, wx.jsx)(jx.b, {
                className: "ShaderPackBrowseSearchInput",
                placeholderText: tx("shaderPackListing:searchPlaceholder"),
                maxLength: fx.P,
                defaultValue: mx,
                domRef: Ox,
                onValueChange: Lx,
                onEnter: fE
              }), (0, wx.jsx)(hx.f, {
                onClick: fE,
                children: tx("general:search")
              })]
            }), !hE && (0, wx.jsxs)(hx.ab, {
              className: Bx()("ShaderPackBrowseFilterToggle", {
                Open: yx
              }),
              pressed: yx,
              onClick: () => {
                Ux(!yx)
              },
              children: [tx("shaderPackListing:filter"), " ", (0, wx.jsx)(cx.c, {
                name: yx ? "angle-up" : "angle-down"
              })]
            }), (0, wx.jsx)("div", {
              className: "ShaderPackBrowseSpace"
            }), ax.featureFlags.settings.canUseShaderPacks && (0, wx.jsxs)(hx.m, {
              onClick: () => {
                Ax(bx.mb)
              },
              children: [(0, wx.jsx)(cx.c, {
                name: "upload"
              }), " ", tx("shaderPackListing:publish")]
            })]
          }), !hE && yx && (0, wx.jsxs)("div", {
            className: "ShaderPackBrowseFeatures",
            children: [bx.G.map((xx => {
              const Ex = (0, bx.k)(ex, xx),
                Hx = tx(bx.Y[xx]);
              return (0, wx.jsx)(hx.ab, {
                className: Bx()("ShaderPackBrowseFeature", {
                  Without: "without" === Ex
                }),
                active: "with" === Ex,
                pressed: null !== Ex,
                onClick: () => {
                  kx.current = !0, oE((0, bx.ub)(ex, xx))
                },
                children: (0, wx.jsxs)("span", {
                  className: "ShaderPackBrowseFeatureLabel",
                  children: [(0, wx.jsxs)("span", {
                    className: "ShaderPackBrowseFeatureReserve",
                    children: [(0, wx.jsx)(cx.c, {
                      name: "check"
                    }), " ", Hx]
                  }), (0, wx.jsxs)("span", {
                    children: [null !== Ex && (0, wx.jsx)(cx.c, {
                      name: "with" === Ex ? "check" : "xmark"
                    }), " ", Hx]
                  })]
                })
              }, xx)
            })), PE && (0, wx.jsx)(hx.ab, {
              className: Bx()("ShaderPackBrowseFeature", {
                Without: "without" === ex.banned
              }),
              active: "with" === ex.banned,
              pressed: null !== ex.banned,
              onClick: () => {
                const xx = "without" === ex.banned && !kx.current && (0, bx.t)(ex);
                oE({
                  banned: (0, bx.K)(ex.banned),
                  ...xx && {
                    withFeatures: [],
                    withoutFeatures: []
                  }
                })
              },
              children: (0, wx.jsxs)("span", {
                className: "ShaderPackBrowseFeatureLabel",
                children: [(0, wx.jsxs)("span", {
                  className: "ShaderPackBrowseFeatureReserve",
                  children: [(0, wx.jsx)(cx.c, {
                    name: "check"
                  }), " BANNED"]
                }), (0, wx.jsxs)("span", {
                  children: [null !== ex.banned && (0, wx.jsx)(cx.c, {
                    name: "with" === ex.banned ? "check" : "xmark"
                  }), " BANNED"]
                })]
              })
            })]
          })]
        }), (!hE || null !== cE) && (0, wx.jsx)("div", {
          className: "ShaderPackBrowseScenes",
          children: (0, wx.jsx)(gx.e, {
            selected: qx,
            onSelect: lx,
            imageUrl: xx => null === cE ? null : (0, fx.s)(ux.clientSideServerUrls.s3Url, cE, xx, "thumb")
          })
        }), (0, wx.jsx)(Xx, {
          results: ix,
          loading: Nx,
          failed: sx,
          onRetry: () => {
            HE((xx => xx + 1))
          },
          view: ex,
          previewView: qx
        }), "listing" === (null === ix || void 0 === ix ? void 0 : ix.kind) && (0, wx.jsx)(Zx.d, {
          className: "ShaderPackBrowsePagination",
          page: ix.page.pageNumber,
          totalPages: ix.page.totalPages,
          onSetPage: xx => {
            Jx((Ex => {
              (0, px.o)(Ex, xx)
            }))
          },
          getPageHref: function(xx) {
            const Ex = new URLSearchParams(Mx);
            (0, px.o)(Ex, xx);
            const Hx = Ex.toString();
            return Hx ? `${Qx.pathname}?${Hx}` : Qx.pathname
          }
        })]
      })
    }
  },
  8986: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      e: () => ox
    });
    var Kx = Hx(1311),
      rx = Hx.n(Kx),
      vx = Hx(1391),
      Bx = Hx(1482);

    function ox(xx) {
      let {
        item: Ex,
        className: Hx
      } = xx;
      const {
        t: Kx
      } = (0, vx.J)();
      return null === Ex.renderId || Ex.previewsOutdated ? (0, Bx.jsx)("div", {
        className: rx()("ShaderPackPreviewsNotice", Hx),
        children: (0, Bx.jsx)("span", {
          children: Kx(null === Ex.renderId ? "shaderPackListing:screenshotsNotGenerated" : "shaderPackListing:screenshotsNotRegenerated")
        })
      }) : null
    }
  },
  9e3: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      e: () => cx
    });
    var Kx = Hx(1311),
      rx = Hx.n(Kx),
      vx = Hx(8978),
      Bx = Hx(1391),
      ox = Hx(8972),
      fx = Hx(1482);

    function cx(xx) {
      let {
        selected: Ex,
        onSelect: Hx,
        imageUrl: Kx
      } = xx;
      const {
        t: cx
      } = (0, Bx.J)();
      return (0, fx.jsx)("div", {
        className: "ShaderPackViewPicker",
        children: vx.K.map((xx => {
          const vx = Kx(xx);
          return (0, fx.jsxs)("button", {
            type: "button",
            "aria-pressed": xx === Ex,
            className: rx()("ShaderPackViewOption", {
              Selected: xx === Ex
            }),
            onClick: () => {
              Hx(xx)
            },
            children: [null !== vx && (0, fx.jsx)("img", {
              src: vx,
              alt: "",
              loading: "lazy",
              draggable: !1
            }), (0, fx.jsx)("span", {
              className: "SmallTextBold",
              children: cx(ox.tb[xx])
            })]
          }, xx)
        }))
      })
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);