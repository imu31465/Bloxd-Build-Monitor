export const id = 155;
export const ids = [155];
export const modules = {
  8560: (bb, Lb, Qb) => {
    Qb.r(Lb), Qb.d(Lb, {
      default: () => Ob
    });
    var Yb = Qb(73),
      Vb = Qb(1905),
      Hb = Qb(1385),
      Sb = Qb.n(Hb),
      rb = Qb(430),
      fb = Qb(8572),
      mb = Qb(1729),
      Ab = Qb(1889),
      Fb = Qb(6142),
      wb = Qb(1811),
      Xb = Qb(5169),
      Gb = Qb(6148),
      Tb = Qb(2100),
      kb = Qb(6135),
      ib = Qb(1400),
      ab = Qb(23),
      lb = Qb(1868),
      Nb = Qb(1484),
      sb = Qb(111),
      xb = Qb(1477),
      zb = Qb(1821),
      Pb = Qb(424),
      gb = Qb(8567),
      Jb = Qb(8581),
      eb = Qb(1569);

    function Kb(bb) {
      let {
        pack: Lb,
        view: Qb,
        favourite: Yb,
        notice: Vb
      } = bb;
      const {
        width: Hb,
        height: rb
      } = fb.w.thumb, {
        live: Fb
      } = Lb;
      return (0, eb.jsx)("div", {
        className: "ShaderPackCard",
        children: (0, eb.jsxs)("div", {
          className: "ShaderPackCardTile",
          children: [(0, eb.jsxs)(Ab.LinkPreserveSearch, {
            to: (0, gb.Y)(Lb.packId),
            className: "ShaderPackCardLink",
            children: [Fb && (0, eb.jsx)("img", {
              className: "ShaderPackCardImage",
              src: (0, fb.A)(Nb.clientSideServerUrls.s3Url, Fb, Qb, "thumb"),
              width: Hb,
              height: rb,
              loading: "lazy",
              alt: "",
              draggable: !1
            }), Fb && (0, eb.jsx)(Jb.e, {
              item: Fb
            }), !Fb && (0, eb.jsx)("div", {
              className: "ShaderPackCardImage ShaderPackCardImagePending",
              children: (0, eb.jsx)(mb.b, {
                name: "hourglass"
              })
            }), (0, eb.jsxs)("div", {
              className: "ShaderPackCardText",
              children: [Vb && (0, eb.jsx)("div", {
                className: Sb()("ShaderPackCardNotice", {
                  Warning: "warning" === Vb.tone
                }),
                children: Vb.text
              }), (0, eb.jsx)("div", {
                className: "ShaderPackCardName SmallTextBold",
                children: Lb.name
              })]
            })]
          }), Fb && (0, eb.jsxs)("div", {
            className: "ShaderPackCardStats",
            children: [(0, eb.jsxs)("div", {
              className: "ShaderPackCardUses SmallTextBold",
              children: [(0, eb.jsx)(mb.b, {
                name: "download"
              }), (0, Pb.N)(Fb.downloads)]
            }), Yb && (0, eb.jsx)(wb.B, {
              onClick: Yb.onToggle,
              isLiked: !0 === Yb.isFavourite,
              isLoading: null === Yb.isFavourite
            })]
          })]
        })
      })
    }
    var pb = Qb(8588);

    function Mb(bb) {
      let {
        results: Lb,
        loading: Qb,
        failed: Yb,
        onRetry: Vb,
        view: Hb,
        previewView: rb
      } = bb;
      const {
        t: fb
      } = (0, xb.F)(), mb = (0, pb.j)(), Ab = Date.now(), Fb = null === Lb ? 0 : "owned" === Lb.kind ? Lb.packs.length : Lb.page.results.length;
      return (0, eb.jsxs)("div", {
        className: Sb()("ShaderPackBrowseResults", {
          Loading: Qb && null !== Lb
        }),
        children: [Qb && null === Lb && (0, eb.jsx)("div", {
          className: "ShaderPackBrowseMessage",
          children: (0, eb.jsx)(zb.c, {})
        }), Yb && (0, eb.jsxs)("div", {
          className: "ShaderPackBrowseMessage",
          children: [fb("shaderPackListing:loadFailed"), (0, eb.jsx)(wb.e, {
            onClick: Vb,
            children: fb("general:tryAgain")
          })]
        }), "listing" === (null === Lb || void 0 === Lb ? void 0 : Lb.kind) && Fb > 0 && (0, eb.jsx)("div", {
          className: "ShaderPackBrowseGrid",
          children: Lb.page.results.map((bb => (0, eb.jsx)(Kb, {
            pack: {
              packId: bb.packId,
              name: bb.name,
              live: bb
            },
            view: rb,
            favourite: {
              isFavourite: mb.isFavourite(bb.packId),
              onToggle: () => {
                mb.toggle(bb.packId)
              }
            }
          }, bb.packId)))
        }), "owned" === (null === Lb || void 0 === Lb ? void 0 : Lb.kind) && Fb > 0 && (0, eb.jsx)("div", {
          className: "ShaderPackBrowseGrid",
          children: Lb.packs.map((bb => {
            var Lb;
            return (0, eb.jsx)(Kb, {
              pack: bb,
              view: rb,
              notice: bb.owner ? (0, gb.V)(bb.owner, !(null === (Lb = bb.live) || void 0 === Lb || !Lb.renderId), Ab, fb)[0] : void 0
            }, bb.packId)
          }))
        }), null !== Lb && 0 === Fb && (0, eb.jsx)("div", {
          className: "ShaderPackBrowseMessage",
          children: fb(ob(Hb))
        })]
      })
    }

    function ob(bb) {
      return "mine" === bb.section ? "shaderPackListing:noOwnPacks" : (0, gb.w)(bb) ? "general:noResults" : "favourites" === bb.section ? "shaderPackListing:noFavourites" : "general:noResults"
    }
    var jb = Qb(8597);
    const Ib = 24,
      Eb = {
        favourites: "general:favourites",
        mine: "shaderPackListing:mine"
      };

    function Ob() {
      var bb, Lb, Qb, Hb;
      const {
        t: zb
      } = (0, xb.F)(), Pb = (0, Ab.useNavigatePreserveSearch)(), Jb = (0, Vb.v)(), {
        userContext: Kb,
        isUserContextUpdating: ob
      } = (0, ib.e)(), [Ob, Bb] = (0, pb.i)(), [hb, tb] = (0, pb.f)(), Cb = (0, Yb.useRef)(!1), [qb, ub] = (0, Fb.k)(), cb = (0, gb.F)(qb), [yb, Wb] = (0, Yb.useState)(null !== (bb = cb.searchQuery) && void 0 !== bb ? bb : ""), Db = (0, Yb.useRef)(null), {
        searchQuery: Ub
      } = cb;
      (0, Yb.useEffect)((() => {
        Wb(null !== Ub && void 0 !== Ub ? Ub : ""), Db.current && (Db.current.value = null !== Ub && void 0 !== Ub ? Ub : "")
      }), [Ub]);
      const [Zb, nb] = (0, Yb.useState)(null), [vb, Rb] = (0, Yb.useState)(!1), [db, bL] = (0, Yb.useState)(!1), [LL, QL] = (0, Yb.useState)(0), YL = (0, Yb.useRef)(0), VL = JSON.stringify(cb), HL = (0, gb.p)();

      function SL() {
        null !== HL ? (Pb(HL), ab.c.set({
          openEverythingMenuName: rb.p.SETTINGS,
          openSettingsCategory: "FG"
        })) : Pb("/")
      }

      function rL(bb) {
        ub((Lb => {
          (0, gb.hb)(Lb, {
            ...cb,
            pageNumber: 1,
            ...bb
          })
        }))
      }

      function fL() {
        const bb = yb.trim() || null;
        rL({
          searchQuery: bb,
          ...null !== bb && !Cb.current && (0, gb.q)(cb) && {
            withFeatures: [],
            withoutFeatures: []
          }
        })
      }(0, kb.c)(SL), (0, pb.e)(), (0, Yb.useEffect)((() => {
        if (ob) return;
        const bb = ++YL.current,
          Lb = JSON.parse(VL);
        Rb(!0), bL(!1), async function(bb) {
          if ("mine" === bb.section) return {
            kind: "owned",
            packs: await lb.c.getOwnedShaderPacks(Kb)
          };
          const Lb = "favourites" === bb.section,
            Qb = Lb && (0, gb.q)(bb),
            Yb = await lb.c.getShaderPacks(Kb, {
              sort: Lb ? gb.f : bb.sort,
              features: Qb ? [] : bb.withFeatures,
              withoutFeatures: Qb ? [] : bb.withoutFeatures,
              searchQuery: bb.searchQuery,
              pageNumber: bb.pageNumber,
              pageSize: Ib,
              onlyFavourites: Lb,
              banned: (0, gb.s)(Kb) ? (0, gb.e)(bb.banned) : void 0
            });
          return {
            kind: "listing",
            page: Yb
          }
        }(Lb).then((Lb => {
          YL.current === bb && nb(Lb)
        })).catch((Lb => {
          YL.current === bb && (console.error("Failed to get shader packs", Lb), nb(null), bL(!0))
        })).finally((() => {
          YL.current === bb && Rb(!1)
        }))
      }), [VL, Kb, ob, LL]);
      const [mL, AL] = (0, Yb.useState)(null), FL = null !== (Qb = null === (Hb = ("listing" === (null === Zb || void 0 === Zb ? void 0 : Zb.kind) ? Zb.page.results : (null !== (Lb = null === Zb || void 0 === Zb ? void 0 : Zb.packs) && void 0 !== Lb ? Lb : []).flatMap((bb => bb.live ? [bb.live] : [])))[0]) || void 0 === Hb ? void 0 : Hb.baselineVersion) && void 0 !== Qb ? Qb : null;
      (0, Yb.useEffect)((() => {
        null !== FL && AL(FL)
      }), [FL]);
      const wL = "mine" === cb.section,
        XL = (0, gb.s)(Kb),
        GL = bb => {
          "explore" !== cb.section && (bb.stopPropagation(), bb.preventDefault(), rL({
            section: "explore"
          }))
        };
      return (0, eb.jsxs)("div", {
        className: "ShaderPackBrowse AnimFadeIn",
        children: [(0, eb.jsx)(wb.c, {
          onClick: SL,
          children: zb(null === HL ? "homePage:backToGames" : "shaderPackListing:backToSettings")
        }), (0, eb.jsxs)("div", {
          className: "ShaderPackBrowseHeader",
          children: [(0, eb.jsxs)("div", {
            className: "ShaderPackBrowseHeaderRow",
            children: [(0, eb.jsx)("h1", {
              className: "VisuallyHidden",
              children: zb("shaderPackListing:title")
            }), (0, eb.jsxs)("div", {
              className: "ShaderPackBrowseTabs",
              children: [(0, eb.jsx)("div", {
                className: Sb()("ShaderPackBrowseSort", {
                  Active: "explore" === cb.section
                }),
                onMouseDownCapture: GL,
                onTouchEndCapture: GL,
                children: (0, eb.jsx)(Xb.e, {
                  options: fb.D.map((bb => ({
                    value: bb,
                    label: zb(gb.bb[bb])
                  }))),
                  value: cb.sort,
                  onChange: bb => {
                    rL({
                      section: "explore",
                      sort: bb.value
                    })
                  }
                })
              }), Object.keys(Eb).map((bb => (0, eb.jsx)(wb.ab, {
                active: cb.section === bb,
                onClick: () => {
                  rL({
                    section: bb
                  })
                },
                children: zb(Eb[bb])
              }, bb)))]
            }), !wL && (0, eb.jsx)("div", {
              className: "ShaderPackBrowseDivider"
            }), !wL && (0, eb.jsxs)("div", {
              className: "ShaderPackBrowseSearch",
              children: [(0, eb.jsx)("div", {
                className: "ShaderPackBrowseSearchIcon",
                children: (0, eb.jsx)(mb.b, {
                  name: "magnifying-glass"
                })
              }), (0, eb.jsx)(Tb.d, {
                className: "ShaderPackBrowseSearchInput",
                placeholderText: zb("shaderPackListing:searchPlaceholder"),
                maxLength: fb.R,
                defaultValue: yb,
                domRef: Db,
                onValueChange: Wb,
                onEnter: fL
              }), (0, eb.jsx)(wb.e, {
                onClick: fL,
                children: zb("general:search")
              })]
            }), !wL && (0, eb.jsxs)(wb.ab, {
              className: Sb()("ShaderPackBrowseFilterToggle", {
                Open: hb
              }),
              pressed: hb,
              onClick: () => {
                tb(!hb)
              },
              children: [zb("shaderPackListing:filter"), " ", (0, eb.jsx)(mb.b, {
                name: hb ? "angle-up" : "angle-down"
              })]
            }), (0, eb.jsx)("div", {
              className: "ShaderPackBrowseSpace"
            }), sb.featureFlags.settings.canUseShaderPacks && (0, eb.jsxs)(wb.m, {
              onClick: () => {
                Pb(gb.Z)
              },
              children: [(0, eb.jsx)(mb.b, {
                name: "upload"
              }), " ", zb("shaderPackListing:publish")]
            })]
          }), !wL && hb && (0, eb.jsxs)("div", {
            className: "ShaderPackBrowseFeatures",
            children: [gb.B.map((bb => {
              const Lb = (0, gb.i)(cb, bb),
                Qb = zb(gb.M[bb]);
              return (0, eb.jsx)(wb.ab, {
                className: Sb()("ShaderPackBrowseFeature", {
                  Without: "without" === Lb
                }),
                active: "with" === Lb,
                pressed: null !== Lb,
                onClick: () => {
                  Cb.current = !0, rL((0, gb.gb)(cb, bb))
                },
                children: (0, eb.jsxs)("span", {
                  className: "ShaderPackBrowseFeatureLabel",
                  children: [(0, eb.jsxs)("span", {
                    className: "ShaderPackBrowseFeatureReserve",
                    children: [(0, eb.jsx)(mb.b, {
                      name: "check"
                    }), " ", Qb]
                  }), (0, eb.jsxs)("span", {
                    children: [null !== Lb && (0, eb.jsx)(mb.b, {
                      name: "with" === Lb ? "check" : "xmark"
                    }), " ", Qb]
                  })]
                })
              }, bb)
            })), XL && (0, eb.jsx)(wb.ab, {
              className: Sb()("ShaderPackBrowseFeature", {
                Without: "without" === cb.banned
              }),
              active: "with" === cb.banned,
              pressed: null !== cb.banned,
              onClick: () => {
                const bb = "without" === cb.banned && !Cb.current && (0, gb.q)(cb);
                rL({
                  banned: (0, gb.E)(cb.banned),
                  ...bb && {
                    withFeatures: [],
                    withoutFeatures: []
                  }
                })
              },
              children: (0, eb.jsxs)("span", {
                className: "ShaderPackBrowseFeatureLabel",
                children: [(0, eb.jsxs)("span", {
                  className: "ShaderPackBrowseFeatureReserve",
                  children: [(0, eb.jsx)(mb.b, {
                    name: "check"
                  }), " BANNED"]
                }), (0, eb.jsxs)("span", {
                  children: [null !== cb.banned && (0, eb.jsx)(mb.b, {
                    name: "with" === cb.banned ? "check" : "xmark"
                  }), " BANNED"]
                })]
              })
            })]
          })]
        }), (!wL || null !== mL) && (0, eb.jsx)("div", {
          className: "ShaderPackBrowseScenes",
          children: (0, eb.jsx)(jb.b, {
            selected: Ob,
            onSelect: Bb,
            imageUrl: bb => null === mL ? null : (0, fb.o)(Nb.clientSideServerUrls.s3Url, mL, bb, "thumb")
          })
        }), (0, eb.jsx)(Mb, {
          results: Zb,
          loading: vb,
          failed: db,
          onRetry: () => {
            QL((bb => bb + 1))
          },
          view: cb,
          previewView: Ob
        }), "listing" === (null === Zb || void 0 === Zb ? void 0 : Zb.kind) && (0, eb.jsx)(Gb.b, {
          className: "ShaderPackBrowsePagination",
          page: Zb.page.pageNumber,
          totalPages: Zb.page.totalPages,
          onSetPage: bb => {
            ub((Lb => {
              (0, Fb.j)(Lb, bb)
            }))
          },
          getPageHref: function(bb) {
            const Lb = new URLSearchParams(qb);
            (0, Fb.j)(Lb, bb);
            const Qb = Lb.toString();
            return Qb ? `${Jb.pathname}?${Qb}` : Jb.pathname
          }
        })]
      })
    }
  },
  8581: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => rb
    });
    var Yb = Qb(1385),
      Vb = Qb.n(Yb),
      Hb = Qb(1477),
      Sb = Qb(1569);

    function rb(bb) {
      let {
        item: Lb,
        className: Qb
      } = bb;
      const {
        t: Yb
      } = (0, Hb.F)();
      return null === Lb.renderId || Lb.previewsOutdated ? (0, Sb.jsx)("div", {
        className: Vb()("ShaderPackPreviewsNotice", Qb),
        children: (0, Sb.jsx)("span", {
          children: Yb(null === Lb.renderId ? "shaderPackListing:screenshotsNotGenerated" : "shaderPackListing:screenshotsNotRegenerated")
        })
      }) : null
    }
  },
  8597: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => mb
    });
    var Yb = Qb(1385),
      Vb = Qb.n(Yb),
      Hb = Qb(8572),
      Sb = Qb(1477),
      rb = Qb(8567),
      fb = Qb(1569);

    function mb(bb) {
      let {
        selected: Lb,
        onSelect: Qb,
        imageUrl: Yb
      } = bb;
      const {
        t: mb
      } = (0, Sb.F)();
      return (0, fb.jsx)("div", {
        className: "ShaderPackViewPicker",
        children: Hb.L.map((bb => {
          const Hb = Yb(bb);
          return (0, fb.jsxs)("button", {
            type: "button",
            "aria-pressed": bb === Lb,
            className: Vb()("ShaderPackViewOption", {
              Selected: bb === Lb
            }),
            onClick: () => {
              Qb(bb)
            },
            children: [null !== Hb && (0, fb.jsx)("img", {
              src: Hb,
              alt: "",
              loading: "lazy",
              draggable: !1
            }), (0, fb.jsx)("span", {
              className: "SmallTextBold",
              children: mb(rb.eb[bb])
            })]
          }, bb)
        }))
      })
    }
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);