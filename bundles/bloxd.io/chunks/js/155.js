export const id = 155;
export const ids = [155];
export const modules = {
  8635: (xx, px, gx) => {
    gx.r(px), gx.d(px, {
      default: () => Qx
    });
    var Zx = gx(74),
      Px = gx(1855),
      Ux = gx(1352),
      bx = gx.n(Ux),
      Fx = gx(475),
      fx = gx(8645),
      zx = gx(1693),
      kx = gx(1844),
      sx = gx(6146),
      ax = gx(1770),
      wx = gx(5152),
      Nx = gx(6152),
      lx = gx(2074),
      Ix = gx(6142),
      cx = gx(1369),
      vx = gx(24),
      dx = gx(1834),
      Yx = gx(1444),
      qx = gx(110),
      hx = gx(1429),
      nx = gx(1780),
      ox = gx(462),
      Lx = gx(8642),
      Tx = gx(8649),
      Cx = gx(1526);

    function Hx(xx) {
      let {
        pack: px,
        view: gx,
        favourite: Zx,
        notice: Px
      } = xx;
      const {
        width: Ux,
        height: Fx
      } = fx.w.thumb, {
        live: sx
      } = px;
      return (0, Cx.jsx)("div", {
        className: "ShaderPackCard",
        children: (0, Cx.jsxs)("div", {
          className: "ShaderPackCardTile",
          children: [(0, Cx.jsxs)(kx.LinkPreserveSearch, {
            to: (0, Lx.bb)(px.packId),
            className: "ShaderPackCardLink",
            children: [sx && (0, Cx.jsx)("img", {
              className: "ShaderPackCardImage",
              src: (0, fx.x)(Yx.clientSideServerUrls.s3Url, sx, gx, "thumb"),
              width: Ux,
              height: Fx,
              loading: "lazy",
              alt: "",
              draggable: !1
            }), sx && (0, Cx.jsx)(Tx.d, {
              item: sx
            }), !sx && (0, Cx.jsx)("div", {
              className: "ShaderPackCardImage ShaderPackCardImagePending",
              children: (0, Cx.jsx)(zx.b, {
                name: "hourglass"
              })
            }), (0, Cx.jsxs)("div", {
              className: "ShaderPackCardText",
              children: [Px && (0, Cx.jsx)("div", {
                className: bx()("ShaderPackCardNotice", {
                  Warning: "warning" === Px.tone
                }),
                children: Px.text
              }), (0, Cx.jsx)("div", {
                className: "ShaderPackCardName SmallTextBold",
                children: px.name
              })]
            })]
          }), sx && (0, Cx.jsxs)("div", {
            className: "ShaderPackCardStats",
            children: [(0, Cx.jsxs)("div", {
              className: "ShaderPackCardUses SmallTextBold",
              children: [(0, Cx.jsx)(zx.b, {
                name: "download"
              }), (0, ox.S)(sx.downloads)]
            }), Zx && (0, Cx.jsx)(ax.y, {
              onClick: Zx.onToggle,
              isLiked: !0 === Zx.isFavourite,
              isLoading: null === Zx.isFavourite
            })]
          })]
        })
      })
    }
    var Bx = gx(8652);

    function ex(xx) {
      let {
        results: px,
        loading: gx,
        failed: Zx,
        onRetry: Px,
        view: Ux,
        previewView: Fx
      } = xx;
      const {
        t: fx
      } = (0, hx.D)(), zx = (0, Bx.j)(), kx = Date.now(), sx = null === px ? 0 : "owned" === px.kind ? px.packs.length : px.page.results.length;
      return (0, Cx.jsxs)("div", {
        className: bx()("ShaderPackBrowseResults", {
          Loading: gx && null !== px
        }),
        children: [gx && null === px && (0, Cx.jsx)("div", {
          className: "ShaderPackBrowseMessage",
          children: (0, Cx.jsx)(nx.e, {})
        }), Zx && (0, Cx.jsxs)("div", {
          className: "ShaderPackBrowseMessage",
          children: [fx("shaderPackListing:loadFailed"), (0, Cx.jsx)(ax.g, {
            onClick: Px,
            children: fx("general:tryAgain")
          })]
        }), "listing" === (null === px || void 0 === px ? void 0 : px.kind) && sx > 0 && (0, Cx.jsx)("div", {
          className: "ShaderPackBrowseGrid",
          children: px.page.results.map((xx => (0, Cx.jsx)(Hx, {
            pack: {
              packId: xx.packId,
              name: xx.name,
              live: xx
            },
            view: Fx,
            favourite: {
              isFavourite: zx.isFavourite(xx.packId),
              onToggle: () => {
                zx.toggle(xx.packId)
              }
            }
          }, xx.packId)))
        }), "owned" === (null === px || void 0 === px ? void 0 : px.kind) && sx > 0 && (0, Cx.jsx)("div", {
          className: "ShaderPackBrowseGrid",
          children: px.packs.map((xx => {
            var px;
            return (0, Cx.jsx)(Hx, {
              pack: xx,
              view: Fx,
              notice: xx.owner ? (0, Lx.ab)(xx.owner, !(null === (px = xx.live) || void 0 === px || !px.renderId), kx, fx)[0] : void 0
            }, xx.packId)
          }))
        }), null !== px && 0 === sx && (0, Cx.jsx)("div", {
          className: "ShaderPackBrowseMessage",
          children: fx(Xx(Ux))
        })]
      })
    }

    function Xx(xx) {
      return "mine" === xx.section ? "shaderPackListing:noOwnPacks" : (0, Lx.x)(xx) ? "general:noResults" : "favourites" === xx.section ? "shaderPackListing:noFavourites" : "general:noResults"
    }
    var yx = gx(8662);
    const Dx = 24,
      Jx = {
        favourites: "general:favourites",
        mine: "shaderPackListing:mine"
      };

    function Qx() {
      var xx, px, gx, Ux;
      const {
        t: nx
      } = (0, hx.D)(), ox = (0, kx.useNavigatePreserveSearch)(), Tx = (0, Px.t)(), {
        userContext: Hx,
        isUserContextUpdating: Xx
      } = (0, cx.c)(), [Qx, Kx] = (0, Bx.h)(), [Wx, tx] = (0, Bx.d)(), Ox = (0, Zx.useRef)(!1), [Vx, Mx] = (0, sx.l)(), Gx = (0, Lx.H)(Vx), [Sx, ux] = (0, Zx.useState)(null !== (xx = Gx.searchQuery) && void 0 !== xx ? xx : ""), ix = (0, Zx.useRef)(null), {
        searchQuery: rx
      } = Gx;
      (0, Zx.useEffect)((() => {
        ux(null !== rx && void 0 !== rx ? rx : ""), ix.current && (ix.current.value = null !== rx && void 0 !== rx ? rx : "")
      }), [rx]);
      const [mx, Ex] = (0, Zx.useState)(null), [jx, Rx] = (0, Zx.useState)(!1), [Ax, xp] = (0, Zx.useState)(!1), [pp, gp] = (0, Zx.useState)(0), Zp = (0, Zx.useRef)(0), Pp = JSON.stringify(Gx), Up = (0, Lx.o)();

      function bp() {
        null !== Up ? (ox(Up), vx.e.set({
          openEverythingMenuName: Fx.k.SETTINGS,
          openSettingsCategory: "LN"
        })) : ox("/")
      }

      function Fp(xx) {
        Mx((px => {
          (0, Lx.ob)(px, {
            ...Gx,
            pageNumber: 1,
            ...xx
          })
        }))
      }

      function fp() {
        const xx = Sx.trim() || null;
        Fp({
          searchQuery: xx,
          ...null !== xx && !Ox.current && (0, Lx.s)(Gx) && {
            withFeatures: [],
            withoutFeatures: []
          }
        })
      }(0, Ix.c)(bp), (0, Bx.b)(), (0, Zx.useEffect)((() => {
        if (Xx) return;
        const xx = ++Zp.current,
          px = JSON.parse(Pp);
        Rx(!0), xp(!1), async function(xx) {
          if ("mine" === xx.section) return {
            kind: "owned",
            packs: await dx.e.getOwnedShaderPacks(Hx)
          };
          const px = "favourites" === xx.section,
            gx = px && (0, Lx.s)(xx),
            Zx = await dx.e.getShaderPacks(Hx, {
              sort: px ? Lx.g : xx.sort,
              features: gx ? [] : xx.withFeatures,
              withoutFeatures: gx ? [] : xx.withoutFeatures,
              searchQuery: xx.searchQuery,
              pageNumber: xx.pageNumber,
              pageSize: Dx,
              onlyFavourites: px,
              banned: (0, Lx.v)(Hx) ? (0, Lx.e)(xx.banned) : void 0
            });
          return {
            kind: "listing",
            page: Zx
          }
        }(px).then((px => {
          Zp.current === xx && Ex(px)
        })).catch((px => {
          Zp.current === xx && (console.error("Failed to get shader packs", px), Ex(null), xp(!0))
        })).finally((() => {
          Zp.current === xx && Rx(!1)
        }))
      }), [Pp, Hx, Xx, pp]);
      const [zp, kp] = (0, Zx.useState)(null), sp = null !== (gx = null === (Ux = ("listing" === (null === mx || void 0 === mx ? void 0 : mx.kind) ? mx.page.results : (null !== (px = null === mx || void 0 === mx ? void 0 : mx.packs) && void 0 !== px ? px : []).flatMap((xx => xx.live ? [xx.live] : [])))[0]) || void 0 === Ux ? void 0 : Ux.baselineVersion) && void 0 !== gx ? gx : null;
      (0, Zx.useEffect)((() => {
        null !== sp && kp(sp)
      }), [sp]);
      const ap = "mine" === Gx.section,
        wp = (0, Lx.v)(Hx),
        Np = xx => {
          "explore" !== Gx.section && (xx.stopPropagation(), xx.preventDefault(), Fp({
            section: "explore"
          }))
        };
      return (0, Cx.jsxs)("div", {
        className: "ShaderPackBrowse AnimFadeIn",
        children: [(0, Cx.jsx)(ax.e, {
          onClick: bp,
          children: nx(null === Up ? "homePage:backToGames" : "shaderPackListing:backToSettings")
        }), (0, Cx.jsxs)("div", {
          className: "ShaderPackBrowseHeader",
          children: [(0, Cx.jsxs)("div", {
            className: "ShaderPackBrowseHeaderRow",
            children: [(0, Cx.jsx)("h1", {
              className: "VisuallyHidden",
              children: nx("shaderPackListing:title")
            }), (0, Cx.jsxs)("div", {
              className: "ShaderPackBrowseTabs",
              children: [(0, Cx.jsx)("div", {
                className: bx()("ShaderPackBrowseSort", {
                  Active: "explore" === Gx.section
                }),
                onMouseDownCapture: Np,
                onTouchEndCapture: Np,
                children: (0, Cx.jsx)(wx.e, {
                  options: fx.A.map((xx => ({
                    value: xx,
                    label: nx(Lx.fb[xx])
                  }))),
                  value: Gx.sort,
                  onChange: xx => {
                    Fp({
                      section: "explore",
                      sort: xx.value
                    })
                  }
                })
              }), Object.keys(Jx).map((xx => (0, Cx.jsx)(ax.S, {
                active: Gx.section === xx,
                onClick: () => {
                  Fp({
                    section: xx
                  })
                },
                children: nx(Jx[xx])
              }, xx)))]
            }), !ap && (0, Cx.jsx)("div", {
              className: "ShaderPackBrowseDivider"
            }), !ap && (0, Cx.jsxs)("div", {
              className: "ShaderPackBrowseSearch",
              children: [(0, Cx.jsx)("div", {
                className: "ShaderPackBrowseSearchIcon",
                children: (0, Cx.jsx)(zx.b, {
                  name: "magnifying-glass"
                })
              }), (0, Cx.jsx)(lx.d, {
                className: "ShaderPackBrowseSearchInput",
                placeholderText: nx("shaderPackListing:searchPlaceholder"),
                maxLength: fx.M,
                defaultValue: Sx,
                domRef: ix,
                onValueChange: ux,
                onEnter: fp
              }), (0, Cx.jsx)(ax.g, {
                onClick: fp,
                children: nx("general:search")
              })]
            }), !ap && (0, Cx.jsxs)(ax.S, {
              className: bx()("ShaderPackBrowseFilterToggle", {
                Open: Wx
              }),
              pressed: Wx,
              onClick: () => {
                tx(!Wx)
              },
              children: [nx("shaderPackListing:filter"), " ", (0, Cx.jsx)(zx.b, {
                name: Wx ? "angle-up" : "angle-down"
              })]
            }), (0, Cx.jsx)("div", {
              className: "ShaderPackBrowseSpace"
            }), qx.featureFlags.settings.canUseShaderPacks && (0, Cx.jsxs)(ax.p, {
              onClick: () => {
                ox(Lx.db)
              },
              children: [(0, Cx.jsx)(zx.b, {
                name: "upload"
              }), " ", nx("shaderPackListing:publish")]
            })]
          }), !ap && Wx && (0, Cx.jsxs)("div", {
            className: "ShaderPackBrowseFeatures",
            children: [Lx.B.map((xx => {
              const px = (0, Lx.h)(Gx, xx),
                gx = nx(Lx.S[xx]);
              return (0, Cx.jsx)(ax.S, {
                className: bx()("ShaderPackBrowseFeature", {
                  Without: "without" === px
                }),
                active: "with" === px,
                pressed: null !== px,
                onClick: () => {
                  Ox.current = !0, Fp((0, Lx.mb)(Gx, xx))
                },
                children: (0, Cx.jsxs)("span", {
                  className: "ShaderPackBrowseFeatureLabel",
                  children: [(0, Cx.jsxs)("span", {
                    className: "ShaderPackBrowseFeatureReserve",
                    children: [(0, Cx.jsx)(zx.b, {
                      name: "check"
                    }), " ", gx]
                  }), (0, Cx.jsxs)("span", {
                    children: [null !== px && (0, Cx.jsx)(zx.b, {
                      name: "with" === px ? "check" : "xmark"
                    }), " ", gx]
                  })]
                })
              }, xx)
            })), wp && (0, Cx.jsx)(ax.S, {
              className: bx()("ShaderPackBrowseFeature", {
                Without: "without" === Gx.banned
              }),
              active: "with" === Gx.banned,
              pressed: null !== Gx.banned,
              onClick: () => {
                const xx = "without" === Gx.banned && !Ox.current && (0, Lx.s)(Gx);
                Fp({
                  banned: (0, Lx.F)(Gx.banned),
                  ...xx && {
                    withFeatures: [],
                    withoutFeatures: []
                  }
                })
              },
              children: (0, Cx.jsxs)("span", {
                className: "ShaderPackBrowseFeatureLabel",
                children: [(0, Cx.jsxs)("span", {
                  className: "ShaderPackBrowseFeatureReserve",
                  children: [(0, Cx.jsx)(zx.b, {
                    name: "check"
                  }), " BANNED"]
                }), (0, Cx.jsxs)("span", {
                  children: [null !== Gx.banned && (0, Cx.jsx)(zx.b, {
                    name: "with" === Gx.banned ? "check" : "xmark"
                  }), " BANNED"]
                })]
              })
            })]
          })]
        }), (!ap || null !== zp) && (0, Cx.jsx)("div", {
          className: "ShaderPackBrowseScenes",
          children: (0, Cx.jsx)(yx.e, {
            selected: Qx,
            onSelect: Kx,
            imageUrl: xx => null === zp ? null : (0, fx.s)(Yx.clientSideServerUrls.s3Url, zp, xx, "thumb")
          })
        }), (0, Cx.jsx)(ex, {
          results: mx,
          loading: jx,
          failed: Ax,
          onRetry: () => {
            gp((xx => xx + 1))
          },
          view: Gx,
          previewView: Qx
        }), "listing" === (null === mx || void 0 === mx ? void 0 : mx.kind) && (0, Cx.jsx)(Nx.e, {
          className: "ShaderPackBrowsePagination",
          page: mx.page.pageNumber,
          totalPages: mx.page.totalPages,
          onSetPage: xx => {
            Mx((px => {
              (0, sx.j)(px, xx)
            }))
          },
          getPageHref: function(xx) {
            const px = new URLSearchParams(Vx);
            (0, sx.j)(px, xx);
            const gx = px.toString();
            return gx ? `${Tx.pathname}?${gx}` : Tx.pathname
          }
        })]
      })
    }
  },
  8649: (xx, px, gx) => {
    gx.d(px, {
      d: () => Fx
    });
    var Zx = gx(1352),
      Px = gx.n(Zx),
      Ux = gx(1429),
      bx = gx(1526);

    function Fx(xx) {
      let {
        item: px,
        className: gx
      } = xx;
      const {
        t: Zx
      } = (0, Ux.D)();
      return null === px.renderId || px.previewsOutdated ? (0, bx.jsx)("div", {
        className: Px()("ShaderPackPreviewsNotice", gx),
        children: (0, bx.jsx)("span", {
          children: Zx(null === px.renderId ? "shaderPackListing:screenshotsNotGenerated" : "shaderPackListing:screenshotsNotRegenerated")
        })
      }) : null
    }
  },
  8662: (xx, px, gx) => {
    gx.d(px, {
      e: () => zx
    });
    var Zx = gx(1352),
      Px = gx.n(Zx),
      Ux = gx(8645),
      bx = gx(1429),
      Fx = gx(8642),
      fx = gx(1526);

    function zx(xx) {
      let {
        selected: px,
        onSelect: gx,
        imageUrl: Zx
      } = xx;
      const {
        t: zx
      } = (0, bx.D)();
      return (0, fx.jsx)("div", {
        className: "ShaderPackViewPicker",
        children: Ux.G.map((xx => {
          const Ux = Zx(xx);
          return (0, fx.jsxs)("button", {
            type: "button",
            "aria-pressed": xx === px,
            className: Px()("ShaderPackViewOption", {
              Selected: xx === px
            }),
            onClick: () => {
              gx(xx)
            },
            children: [null !== Ux && (0, fx.jsx)("img", {
              src: Ux,
              alt: "",
              loading: "lazy",
              draggable: !1
            }), (0, fx.jsx)("span", {
              className: "SmallTextBold",
              children: zx(Fx.ib[xx])
            })]
          }, xx)
        }))
      })
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);