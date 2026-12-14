export const id = 169;
export const ids = [169];
export const modules = {
  9218: (pp, op, gp) => {
    gp.r(op), gp.d(op, {
      default: () => cp
    });
    var Zp = gp(64),
      Tp = gp(2030),
      zp = gp(1396),
      Op = gp.n(zp),
      Dp = gp(432),
      ap = gp(9230),
      Bp = gp(1875),
      Ip = gp(2023),
      lp = gp(6694),
      bp = gp(1954),
      jp = gp(5319),
      qp = gp(6697),
      Cp = gp(2279),
      ip = gp(6689),
      Up = gp(1437),
      rp = gp(1401),
      dp = gp(2011),
      Vp = gp(1531),
      vp = gp(106),
      Sp = gp(1521),
      Rp = gp(1962),
      Fp = gp(421),
      Ap = gp(9224),
      yp = gp(9233),
      sp = gp(1607),
      Jp = gp(1620);

    function Lp(pp) {
      let {
        pack: op,
        view: gp,
        favourite: Zp,
        notice: Tp
      } = pp;
      const {
        width: zp,
        height: Dp
      } = ap.t.thumb, {
        live: lp
      } = op;
      return (0, Jp.jsx)("div", {
        className: "ShaderPackCard",
        children: (0, Jp.jsxs)(sp.b, {
          level: 3,
          size: "medium",
          interactive: !0,
          surface: "raised",
          className: "ShaderPackCardTile",
          children: [(0, Jp.jsxs)(Ip.LinkPreserveSearch, {
            to: (0, Ap.T)(op.packId),
            className: "ShaderPackCardLink",
            children: [lp && (0, Jp.jsx)("img", {
              className: "ShaderPackCardImage",
              src: (0, ap.v)(Vp.clientSideServerUrls.s3Url, lp, gp, "thumb"),
              width: zp,
              height: Dp,
              loading: "lazy",
              alt: "",
              draggable: !1
            }), lp && (0, Jp.jsx)(yp.d, {
              item: lp
            }), !lp && (0, Jp.jsx)("div", {
              className: "ShaderPackCardImage ShaderPackCardImagePending",
              children: (0, Jp.jsx)(Bp.e, {
                name: "hourglass"
              })
            }), (0, Jp.jsxs)("div", {
              className: "ShaderPackCardText",
              children: [Tp && (0, Jp.jsx)("div", {
                className: Op()("ShaderPackCardNotice", {
                  Warning: "warning" === Tp.tone
                }),
                children: Tp.text
              }), (0, Jp.jsx)("div", {
                className: "ShaderPackCardName SmallTextBold",
                children: op.name
              })]
            })]
          }), lp && (0, Jp.jsxs)("div", {
            className: "ShaderPackCardStats",
            children: [(0, Jp.jsxs)("div", {
              className: "ShaderPackCardUses SmallTextBold",
              children: [(0, Jp.jsx)(Bp.e, {
                name: "download"
              }), (0, Fp.H)(lp.downloads)]
            }), Zp && (0, Jp.jsx)(bp.B, {
              onClick: Zp.onToggle,
              isLiked: !0 === Zp.isFavourite,
              isLoading: null === Zp.isFavourite
            })]
          })]
        })
      })
    }
    var kp = gp(9241);

    function Mp(pp) {
      let {
        results: op,
        loading: gp,
        failed: Zp,
        onRetry: Tp,
        view: zp,
        previewView: Dp
      } = pp;
      const {
        t: ap
      } = (0, Sp.D)(), Bp = (0, kp.n)(), Ip = Date.now(), lp = null === op ? 0 : "owned" === op.kind ? op.packs.length : op.page.results.length;
      return (0, Jp.jsxs)("div", {
        className: Op()("ShaderPackBrowseResults", {
          Loading: gp && null !== op
        }),
        children: [gp && null === op && (0, Jp.jsx)("div", {
          className: "ShaderPackBrowseMessage",
          children: (0, Jp.jsx)(Rp.d, {})
        }), Zp && (0, Jp.jsxs)("div", {
          className: "ShaderPackBrowseMessage",
          children: [ap("shaderPackListing:loadFailed"), (0, Jp.jsx)(bp.d, {
            onClick: Tp,
            children: ap("general:tryAgain")
          })]
        }), "listing" === (null === op || void 0 === op ? void 0 : op.kind) && lp > 0 && (0, Jp.jsx)("div", {
          className: "ShaderPackBrowseGrid",
          children: op.page.results.map((pp => (0, Jp.jsx)(Lp, {
            pack: {
              packId: pp.packId,
              name: pp.name,
              live: pp
            },
            view: Dp,
            favourite: {
              isFavourite: Bp.isFavourite(pp.packId),
              onToggle: () => {
                Bp.toggle(pp.packId)
              }
            }
          }, pp.packId)))
        }), "owned" === (null === op || void 0 === op ? void 0 : op.kind) && lp > 0 && (0, Jp.jsx)("div", {
          className: "ShaderPackBrowseGrid",
          children: op.packs.map((pp => {
            var op;
            return (0, Jp.jsx)(Lp, {
              pack: pp,
              view: Dp,
              notice: pp.owner ? (0, Ap.S)(pp.owner, !(null === (op = pp.live) || void 0 === op || !op.renderId), Ip, ap)[0] : void 0
            }, pp.packId)
          }))
        }), null !== op && 0 === lp && (0, Jp.jsx)("div", {
          className: "ShaderPackBrowseMessage",
          children: ap(np(zp))
        })]
      })
    }

    function np(pp) {
      return "mine" === pp.section ? "shaderPackListing:noOwnPacks" : (0, Ap.r)(pp) ? "general:noResults" : "favourites" === pp.section ? "shaderPackListing:noFavourites" : "general:noResults"
    }
    var Xp = gp(9258);
    const mp = 24,
      Wp = {
        favourites: "general:favourites",
        mine: "shaderPackListing:mine"
      };

    function cp() {
      var pp, op, gp, zp;
      const {
        t: Rp
      } = (0, Sp.D)(), Fp = (0, Ip.useNavigatePreserveSearch)(), yp = (0, Tp.r)(), {
        userContext: sp,
        isUserContextUpdating: Lp
      } = (0, Up.d)(), [np, cp] = (0, kp.j)(), [Gp, wp] = (0, kp.g)(), Pp = (0, Zp.useRef)(!1), [Hp, Yp] = (0, lp.i)(), xp = (0, Ap.C)(Hp), [Qp, Ep] = (0, Zp.useState)(null !== (pp = xp.searchQuery) && void 0 !== pp ? pp : ""), hp = (0, Zp.useRef)(null), {
        searchQuery: tp
      } = xp;
      (0, Zp.useEffect)((() => {
        Ep(null !== tp && void 0 !== tp ? tp : ""), hp.current && (hp.current.value = null !== tp && void 0 !== tp ? tp : "")
      }), [tp]);
      const [ep, fp] = (0, Zp.useState)(null), [Kp, Np] = (0, Zp.useState)(!1), [po, oo] = (0, Zp.useState)(!1), [go, Zo] = (0, Zp.useState)(0), To = (0, Zp.useRef)(0), zo = JSON.stringify(xp), Oo = (0, Ap.k)();

      function Do() {
        null !== Oo ? (Fp(Oo), rp.b.openPage(Dp.t.SETTINGS, {
          openSettingsCategory: "jb"
        })) : Fp("/")
      }

      function ao(pp) {
        Yp((op => {
          (0, Ap.cb)(op, {
            ...xp,
            pageNumber: 1,
            ...pp
          })
        }))
      }

      function Bo() {
        const pp = Qp.trim() || null;
        ao({
          searchQuery: pp,
          ...null !== pp && !Pp.current && (0, Ap.l)(xp) && {
            withFeatures: [],
            withoutFeatures: []
          }
        })
      }(0, ip.e)(Do), (0, kp.d)(), (0, Zp.useEffect)((() => {
        if (Lp) return;
        const pp = ++To.current,
          op = JSON.parse(zo);
        Np(!0), oo(!1), async function(pp) {
          if ("mine" === pp.section) return {
            kind: "owned",
            packs: await dp.d.getOwnedShaderPacks(sp)
          };
          const op = "favourites" === pp.section,
            gp = op && (0, Ap.l)(pp),
            Zp = await dp.d.getShaderPacks(sp, {
              sort: op ? Ap.f : pp.sort,
              features: gp ? [] : pp.withFeatures,
              withoutFeatures: gp ? [] : pp.withoutFeatures,
              searchQuery: pp.searchQuery,
              pageNumber: pp.pageNumber,
              pageSize: mp,
              onlyFavourites: op,
              banned: (0, Ap.p)(sp) ? (0, Ap.e)(pp.banned) : void 0
            });
          return {
            kind: "listing",
            page: Zp
          }
        }(op).then((op => {
          To.current === pp && fp(op)
        })).catch((op => {
          To.current === pp && (console.error("Failed to get shader packs", op), fp(null), oo(!0))
        })).finally((() => {
          To.current === pp && Np(!1)
        }))
      }), [zo, sp, Lp, go]);
      const [Io, bo] = (0, Zp.useState)(null), jo = null !== (gp = null === (zp = ("listing" === (null === ep || void 0 === ep ? void 0 : ep.kind) ? ep.page.results : (null !== (op = null === ep || void 0 === ep ? void 0 : ep.packs) && void 0 !== op ? op : []).flatMap((pp => pp.live ? [pp.live] : [])))[0]) || void 0 === zp ? void 0 : zp.baselineVersion) && void 0 !== gp ? gp : null;
      (0, Zp.useEffect)((() => {
        null !== jo && bo(jo)
      }), [jo]);
      const qo = "mine" === xp.section,
        Co = (0, Ap.p)(sp),
        io = pp => {
          "explore" !== xp.section && (pp.stopPropagation(), pp.preventDefault(), ao({
            section: "explore"
          }))
        };
      return (0, Jp.jsxs)("div", {
        className: "ShaderPackBrowse AnimFadeIn",
        children: [(0, Jp.jsx)(bp.b, {
          onClick: Do,
          children: Rp(null === Oo ? "homePage:backToGames" : "shaderPackListing:backToSettings")
        }), (0, Jp.jsxs)("div", {
          className: "ShaderPackBrowseHeader",
          children: [(0, Jp.jsxs)("div", {
            className: "ShaderPackBrowseHeaderRow",
            children: [(0, Jp.jsx)("h1", {
              className: "VisuallyHidden",
              children: Rp("shaderPackListing:title")
            }), (0, Jp.jsxs)("div", {
              className: "ShaderPackBrowseTabs",
              children: [(0, Jp.jsx)("div", {
                className: Op()("ShaderPackBrowseSort", {
                  Active: "explore" === xp.section
                }),
                onMouseDownCapture: io,
                onTouchEndCapture: io,
                children: (0, Jp.jsx)(jp.d, {
                  options: ap.w.map((pp => ({
                    value: pp,
                    label: Rp(Ap.W[pp])
                  }))),
                  value: xp.sort,
                  onChange: pp => {
                    ao({
                      section: "explore",
                      sort: pp.value
                    })
                  }
                })
              }), Object.keys(Wp).map((pp => (0, Jp.jsx)(bp.Y, {
                active: xp.section === pp,
                onClick: () => {
                  ao({
                    section: pp
                  })
                },
                children: Rp(Wp[pp])
              }, pp)))]
            }), !qo && (0, Jp.jsx)("div", {
              className: "ShaderPackBrowseDivider"
            }), !qo && (0, Jp.jsxs)("div", {
              className: "ShaderPackBrowseSearch",
              children: [(0, Jp.jsx)("div", {
                className: "ShaderPackBrowseSearchIcon",
                children: (0, Jp.jsx)(Bp.e, {
                  name: "magnifying-glass"
                })
              }), (0, Jp.jsx)(Cp.b, {
                className: "ShaderPackBrowseSearchInput",
                placeholderText: Rp("shaderPackListing:searchPlaceholder"),
                maxLength: ap.L,
                defaultValue: Qp,
                domRef: hp,
                onValueChange: Ep,
                onEnter: Bo
              }), (0, Jp.jsx)(bp.d, {
                onClick: Bo,
                children: Rp("general:search")
              })]
            }), !qo && (0, Jp.jsxs)(bp.Y, {
              className: Op()("ShaderPackBrowseFilterToggle", {
                Open: Gp
              }),
              pressed: Gp,
              onClick: () => {
                wp(!Gp)
              },
              children: [Rp("shaderPackListing:filter"), " ", (0, Jp.jsx)(Bp.e, {
                name: Gp ? "angle-up" : "angle-down"
              })]
            }), (0, Jp.jsx)("div", {
              className: "ShaderPackBrowseSpace"
            }), vp.featureFlags.settings.canUseShaderPacks && (0, Jp.jsxs)(bp.m, {
              onClick: () => {
                Fp(Ap.V)
              },
              children: [(0, Jp.jsx)(Bp.e, {
                name: "upload"
              }), " ", Rp("shaderPackListing:publish")]
            })]
          }), !qo && Gp && (0, Jp.jsxs)("div", {
            className: "ShaderPackBrowseFeatures",
            children: [Ap.x.map((pp => {
              const op = (0, Ap.g)(xp, pp),
                gp = Rp(Ap.H[pp]);
              return (0, Jp.jsx)(bp.Y, {
                className: Op()("ShaderPackBrowseFeature", {
                  Without: "without" === op
                }),
                active: "with" === op,
                pressed: null !== op,
                onClick: () => {
                  Pp.current = !0, ao((0, Ap.ab)(xp, pp))
                },
                children: (0, Jp.jsxs)("span", {
                  className: "ShaderPackBrowseFeatureLabel",
                  children: [(0, Jp.jsxs)("span", {
                    className: "ShaderPackBrowseFeatureReserve",
                    children: [(0, Jp.jsx)(Bp.e, {
                      name: "check"
                    }), " ", gp]
                  }), (0, Jp.jsxs)("span", {
                    children: [null !== op && (0, Jp.jsx)(Bp.e, {
                      name: "with" === op ? "check" : "xmark"
                    }), " ", gp]
                  })]
                })
              }, pp)
            })), Co && (0, Jp.jsx)(bp.Y, {
              className: Op()("ShaderPackBrowseFeature", {
                Without: "without" === xp.banned
              }),
              active: "with" === xp.banned,
              pressed: null !== xp.banned,
              onClick: () => {
                const pp = "without" === xp.banned && !Pp.current && (0, Ap.l)(xp);
                ao({
                  banned: (0, Ap.B)(xp.banned),
                  ...pp && {
                    withFeatures: [],
                    withoutFeatures: []
                  }
                })
              },
              children: (0, Jp.jsxs)("span", {
                className: "ShaderPackBrowseFeatureLabel",
                children: [(0, Jp.jsxs)("span", {
                  className: "ShaderPackBrowseFeatureReserve",
                  children: [(0, Jp.jsx)(Bp.e, {
                    name: "check"
                  }), " BANNED"]
                }), (0, Jp.jsxs)("span", {
                  children: [null !== xp.banned && (0, Jp.jsx)(Bp.e, {
                    name: "with" === xp.banned ? "check" : "xmark"
                  }), " BANNED"]
                })]
              })
            })]
          })]
        }), (!qo || null !== Io) && (0, Jp.jsx)("div", {
          className: "ShaderPackBrowseScenes",
          children: (0, Jp.jsx)(Xp.e, {
            selected: np,
            onSelect: cp,
            imageUrl: pp => null === Io ? null : (0, ap.q)(Vp.clientSideServerUrls.s3Url, Io, pp, "thumb")
          })
        }), (0, Jp.jsx)(Mp, {
          results: ep,
          loading: Kp,
          failed: po,
          onRetry: () => {
            Zo((pp => pp + 1))
          },
          view: xp,
          previewView: np
        }), "listing" === (null === ep || void 0 === ep ? void 0 : ep.kind) && (0, Jp.jsx)(qp.b, {
          className: "ShaderPackBrowsePagination",
          page: ep.page.pageNumber,
          totalPages: ep.page.totalPages,
          onSetPage: pp => {
            Yp((op => {
              (0, lp.h)(op, pp)
            }))
          },
          getPageHref: function(pp) {
            const op = new URLSearchParams(Hp);
            (0, lp.h)(op, pp);
            const gp = op.toString();
            return gp ? `${yp.pathname}?${gp}` : yp.pathname
          }
        })]
      })
    }
  },
  9233: (pp, op, gp) => {
    gp.d(op, {
      d: () => Dp
    });
    var Zp = gp(1396),
      Tp = gp.n(Zp),
      zp = gp(1521),
      Op = gp(1620);

    function Dp(pp) {
      let {
        item: op,
        className: gp
      } = pp;
      const {
        t: Zp
      } = (0, zp.D)();
      return null === op.renderId || op.previewsOutdated ? (0, Op.jsx)("div", {
        className: Tp()("ShaderPackPreviewsNotice", gp),
        children: (0, Op.jsx)("span", {
          children: Zp(null === op.renderId ? "shaderPackListing:screenshotsNotGenerated" : "shaderPackListing:screenshotsNotRegenerated")
        })
      }) : null
    }
  },
  9258: (pp, op, gp) => {
    gp.d(op, {
      e: () => Bp
    });
    var Zp = gp(1396),
      Tp = gp.n(Zp),
      zp = gp(9230),
      Op = gp(1521),
      Dp = gp(9224),
      ap = gp(1620);

    function Bp(pp) {
      let {
        selected: op,
        onSelect: gp,
        imageUrl: Zp
      } = pp;
      const {
        t: Bp
      } = (0, Op.D)();
      return (0, ap.jsx)("div", {
        className: "ShaderPackViewPicker",
        children: zp.F.map((pp => {
          const zp = Zp(pp);
          return (0, ap.jsxs)("button", {
            type: "button",
            "aria-pressed": pp === op,
            className: Tp()("ShaderPackViewOption", {
              Selected: pp === op
            }),
            onClick: () => {
              gp(pp)
            },
            children: [null !== zp && (0, ap.jsx)("img", {
              src: zp,
              alt: "",
              loading: "lazy",
              draggable: !1
            }), (0, ap.jsx)("span", {
              className: "SmallTextBold",
              children: Bp(Dp._[pp])
            })]
          }, pp)
        }))
      })
    }
  }
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);