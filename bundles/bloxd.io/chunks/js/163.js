export const id = 163;
export const ids = [163];
export const modules = {
  8680: (ff, tf, If) => {
    If.r(tf), If.d(tf, {
      default: () => yf
    });
    var bf = If(77),
      ef = If(1853),
      Lf = If(1293),
      nf = If.n(Lf),
      Ef = If(440),
      af = If(8693),
      df = If(1686),
      sf = If(1845),
      Df = If(6313),
      zf = If(1768),
      uf = If(5414),
      Xf = If(6316),
      of = If(2061),
      Cf = If(6308),
      wf = If(1299),
      Uf = If(22),
      Jf = If(1827),
      rf = If(1387),
      Tf = If(99),
      Of = If(1379),
      kf = If(1776),
      Kf = If(429),
      lf = If(8689),
      Bf = If(8699),
      Qf = If(1474);

    function Yf(ff) {
      let {
        pack: tf,
        view: If,
        favourite: bf,
        notice: ef
      } = ff;
      const {
        width: Lf,
        height: Ef
      } = af.C.thumb, {
        live: Df
      } = tf;
      return (0, Qf.jsx)("div", {
        className: "ShaderPackCard",
        children: (0, Qf.jsxs)("div", {
          className: "ShaderPackCardTile",
          children: [(0, Qf.jsxs)(sf.LinkPreserveSearch, {
            to: (0, lf._)(tf.packId),
            className: "ShaderPackCardLink",
            children: [Df && (0, Qf.jsx)("img", {
              className: "ShaderPackCardImage",
              src: (0, af.F)(rf.clientSideServerUrls.s3Url, Df, If, "thumb"),
              width: Lf,
              height: Ef,
              loading: "lazy",
              alt: "",
              draggable: !1
            }), Df && (0, Qf.jsx)(Bf.d, {
              item: Df
            }), !Df && (0, Qf.jsx)("div", {
              className: "ShaderPackCardImage ShaderPackCardImagePending",
              children: (0, Qf.jsx)(df.b, {
                name: "hourglass"
              })
            }), (0, Qf.jsxs)("div", {
              className: "ShaderPackCardText",
              children: [ef && (0, Qf.jsx)("div", {
                className: nf()("ShaderPackCardNotice", {
                  Warning: "warning" === ef.tone
                }),
                children: ef.text
              }), (0, Qf.jsx)("div", {
                className: "ShaderPackCardName SmallTextBold",
                children: tf.name
              })]
            })]
          }), Df && (0, Qf.jsxs)("div", {
            className: "ShaderPackCardStats",
            children: [(0, Qf.jsxs)("div", {
              className: "ShaderPackCardUses SmallTextBold",
              children: [(0, Qf.jsx)(df.b, {
                name: "download"
              }), (0, Kf.D)(Df.downloads)]
            }), bf && (0, Qf.jsx)(zf.F, {
              onClick: bf.onToggle,
              isLiked: !0 === bf.isFavourite,
              isLoading: null === bf.isFavourite
            })]
          })]
        })
      })
    }
    var Af = If(8705);

    function Sf(ff) {
      let {
        results: tf,
        loading: If,
        failed: bf,
        onRetry: ef,
        view: Lf,
        previewView: Ef
      } = ff;
      const {
        t: af
      } = (0, Of.B)(), df = (0, Af.h)(), sf = Date.now(), Df = null === tf ? 0 : "owned" === tf.kind ? tf.packs.length : tf.page.results.length;
      return (0, Qf.jsxs)("div", {
        className: nf()("ShaderPackBrowseResults", {
          Loading: If && null !== tf
        }),
        children: [If && null === tf && (0, Qf.jsx)("div", {
          className: "ShaderPackBrowseMessage",
          children: (0, Qf.jsx)(kf.d, {})
        }), bf && (0, Qf.jsxs)("div", {
          className: "ShaderPackBrowseMessage",
          children: [af("shaderPackListing:loadFailed"), (0, Qf.jsx)(zf.i, {
            onClick: ef,
            children: af("general:tryAgain")
          })]
        }), "listing" === (null === tf || void 0 === tf ? void 0 : tf.kind) && Df > 0 && (0, Qf.jsx)("div", {
          className: "ShaderPackBrowseGrid",
          children: tf.page.results.map((ff => (0, Qf.jsx)(Yf, {
            pack: {
              packId: ff.packId,
              name: ff.name,
              live: ff
            },
            view: Ef,
            favourite: {
              isFavourite: df.isFavourite(ff.packId),
              onToggle: () => {
                df.toggle(ff.packId)
              }
            }
          }, ff.packId)))
        }), "owned" === (null === tf || void 0 === tf ? void 0 : tf.kind) && Df > 0 && (0, Qf.jsx)("div", {
          className: "ShaderPackBrowseGrid",
          children: tf.packs.map((ff => {
            var tf;
            return (0, Qf.jsx)(Yf, {
              pack: ff,
              view: Ef,
              notice: ff.owner ? (0, lf.X)(ff.owner, !(null === (tf = ff.live) || void 0 === tf || !tf.renderId), sf, af)[0] : void 0
            }, ff.packId)
          }))
        }), null !== tf && 0 === Df && (0, Qf.jsx)("div", {
          className: "ShaderPackBrowseMessage",
          children: af(Vf(Lf))
        })]
      })
    }

    function Vf(ff) {
      return "mine" === ff.section ? "shaderPackListing:noOwnPacks" : (0, lf.B)(ff) ? "general:noResults" : "favourites" === ff.section ? "shaderPackListing:noFavourites" : "general:noResults"
    }
    var jf = If(8713);
    const Rf = 24,
      Pf = {
        favourites: "general:favourites",
        mine: "shaderPackListing:mine"
      };

    function yf() {
      var ff, tf, If, Lf;
      const {
        t: kf
      } = (0, Of.B)(), Kf = (0, sf.useNavigatePreserveSearch)(), Bf = (0, ef.p)(), {
        userContext: Yf,
        isUserContextUpdating: Vf
      } = (0, wf.c)(), [yf, mf] = (0, Af.g)(), [hf, vf] = (0, Af.f)(), Nf = (0, bf.useRef)(!1), [Gf, Zf] = (0, Df.l)(), xf = (0, lf.K)(Gf), [Mf, Wf] = (0, bf.useState)(null !== (ff = xf.searchQuery) && void 0 !== ff ? ff : ""), qf = (0, bf.useRef)(null), {
        searchQuery: gf
      } = xf;
      (0, bf.useEffect)((() => {
        Wf(null !== gf && void 0 !== gf ? gf : ""), qf.current && (qf.current.value = null !== gf && void 0 !== gf ? gf : "")
      }), [gf]);
      const [pf, Ff] = (0, bf.useState)(null), [Hf, ft] = (0, bf.useState)(!1), [tt, It] = (0, bf.useState)(!1), [bt, et] = (0, bf.useState)(0), Lt = (0, bf.useRef)(0), nt = JSON.stringify(xf), Et = (0, lf.q)();

      function dt() {
        null !== Et ? (Kf(Et), Uf.c.set({
          openEverythingMenuName: Ef.r.SETTINGS,
          openSettingsCategory: "yD"
        })) : Kf("/")
      }

      function ct(ff) {
        Zf((tf => {
          (0, lf.mb)(tf, {
            ...xf,
            pageNumber: 1,
            ...ff
          })
        }))
      }

      function st() {
        const ff = Mf.trim() || null;
        ct({
          searchQuery: ff,
          ...null !== ff && !Nf.current && (0, lf.u)(xf) && {
            withFeatures: [],
            withoutFeatures: []
          }
        })
      }(0, Cf.e)(dt), (0, Af.e)(), (0, bf.useEffect)((() => {
        if (Vf) return;
        const ff = ++Lt.current,
          tf = JSON.parse(nt);
        ft(!0), It(!1), async function(ff) {
          if ("mine" === ff.section) return {
            kind: "owned",
            packs: await Jf.d.getOwnedShaderPacks(Yf)
          };
          const tf = "favourites" === ff.section,
            If = tf && (0, lf.u)(ff),
            bf = await Jf.d.getShaderPacks(Yf, {
              sort: tf ? lf.g : ff.sort,
              features: If ? [] : ff.withFeatures,
              withoutFeatures: If ? [] : ff.withoutFeatures,
              searchQuery: ff.searchQuery,
              pageNumber: ff.pageNumber,
              pageSize: Rf,
              onlyFavourites: tf,
              banned: (0, lf.y)(Yf) ? (0, lf.d)(ff.banned) : void 0
            });
          return {
            kind: "listing",
            page: bf
          }
        }(tf).then((tf => {
          Lt.current === ff && Ff(tf)
        })).catch((tf => {
          Lt.current === ff && (console.error("Failed to get shader packs", tf), Ff(null), It(!0))
        })).finally((() => {
          Lt.current === ff && ft(!1)
        }))
      }), [nt, Yf, Vf, bt]);
      const [Dt, zt] = (0, bf.useState)(null), ut = null !== (If = null === (Lf = ("listing" === (null === pf || void 0 === pf ? void 0 : pf.kind) ? pf.page.results : (null !== (tf = null === pf || void 0 === pf ? void 0 : pf.packs) && void 0 !== tf ? tf : []).flatMap((ff => ff.live ? [ff.live] : [])))[0]) || void 0 === Lf ? void 0 : Lf.baselineVersion) && void 0 !== If ? If : null;
      (0, bf.useEffect)((() => {
        null !== ut && zt(ut)
      }), [ut]);
      const Xt = "mine" === xf.section,
        ot = (0, lf.y)(Yf),
        Ct = ff => {
          "explore" !== xf.section && (ff.stopPropagation(), ff.preventDefault(), ct({
            section: "explore"
          }))
        };
      return (0, Qf.jsxs)("div", {
        className: "ShaderPackBrowse AnimFadeIn",
        children: [(0, Qf.jsx)(zf.e, {
          onClick: dt,
          children: kf(null === Et ? "homePage:backToGames" : "shaderPackListing:backToSettings")
        }), (0, Qf.jsxs)("div", {
          className: "ShaderPackBrowseHeader",
          children: [(0, Qf.jsxs)("div", {
            className: "ShaderPackBrowseHeaderRow",
            children: [(0, Qf.jsx)("h1", {
              className: "VisuallyHidden",
              children: kf("shaderPackListing:title")
            }), (0, Qf.jsxs)("div", {
              className: "ShaderPackBrowseTabs",
              children: [(0, Qf.jsx)("div", {
                className: nf()("ShaderPackBrowseSort", {
                  Active: "explore" === xf.section
                }),
                onMouseDownCapture: Ct,
                onTouchEndCapture: Ct,
                children: (0, Qf.jsx)(uf.d, {
                  options: af.G.map((ff => ({
                    value: ff,
                    label: kf(lf.gb[ff])
                  }))),
                  value: xf.sort,
                  onChange: ff => {
                    ct({
                      section: "explore",
                      sort: ff.value
                    })
                  }
                })
              }), Object.keys(Pf).map((ff => (0, Qf.jsx)(zf.db, {
                active: xf.section === ff,
                onClick: () => {
                  ct({
                    section: ff
                  })
                },
                children: kf(Pf[ff])
              }, ff)))]
            }), !Xt && (0, Qf.jsx)("div", {
              className: "ShaderPackBrowseDivider"
            }), !Xt && (0, Qf.jsxs)("div", {
              className: "ShaderPackBrowseSearch",
              children: [(0, Qf.jsx)("div", {
                className: "ShaderPackBrowseSearchIcon",
                children: (0, Qf.jsx)(df.b, {
                  name: "magnifying-glass"
                })
              }), (0, Qf.jsx)(of.d, {
                className: "ShaderPackBrowseSearchInput",
                placeholderText: kf("shaderPackListing:searchPlaceholder"),
                maxLength: af.Q,
                defaultValue: Mf,
                domRef: qf,
                onValueChange: Wf,
                onEnter: st
              }), (0, Qf.jsx)(zf.i, {
                onClick: st,
                children: kf("general:search")
              })]
            }), !Xt && (0, Qf.jsxs)(zf.db, {
              className: nf()("ShaderPackBrowseFilterToggle", {
                Open: hf
              }),
              pressed: hf,
              onClick: () => {
                vf(!hf)
              },
              children: [kf("shaderPackListing:filter"), " ", (0, Qf.jsx)(df.b, {
                name: hf ? "angle-up" : "angle-down"
              })]
            }), (0, Qf.jsx)("div", {
              className: "ShaderPackBrowseSpace"
            }), Tf.featureFlags.settings.canUseShaderPacks && (0, Qf.jsxs)(zf.q, {
              onClick: () => {
                Kf(lf.cb)
              },
              children: [(0, Qf.jsx)(df.b, {
                name: "upload"
              }), " ", kf("shaderPackListing:publish")]
            })]
          }), !Xt && hf && (0, Qf.jsxs)("div", {
            className: "ShaderPackBrowseFeatures",
            children: [lf.D.map((ff => {
              const tf = (0, lf.j)(xf, ff),
                If = kf(lf.R[ff]);
              return (0, Qf.jsx)(zf.db, {
                className: nf()("ShaderPackBrowseFeature", {
                  Without: "without" === tf
                }),
                active: "with" === tf,
                pressed: null !== tf,
                onClick: () => {
                  Nf.current = !0, ct((0, lf.kb)(xf, ff))
                },
                children: (0, Qf.jsxs)("span", {
                  className: "ShaderPackBrowseFeatureLabel",
                  children: [(0, Qf.jsxs)("span", {
                    className: "ShaderPackBrowseFeatureReserve",
                    children: [(0, Qf.jsx)(df.b, {
                      name: "check"
                    }), " ", If]
                  }), (0, Qf.jsxs)("span", {
                    children: [null !== tf && (0, Qf.jsx)(df.b, {
                      name: "with" === tf ? "check" : "xmark"
                    }), " ", If]
                  })]
                })
              }, ff)
            })), ot && (0, Qf.jsx)(zf.db, {
              className: nf()("ShaderPackBrowseFeature", {
                Without: "without" === xf.banned
              }),
              active: "with" === xf.banned,
              pressed: null !== xf.banned,
              onClick: () => {
                const ff = "without" === xf.banned && !Nf.current && (0, lf.u)(xf);
                ct({
                  banned: (0, lf.G)(xf.banned),
                  ...ff && {
                    withFeatures: [],
                    withoutFeatures: []
                  }
                })
              },
              children: (0, Qf.jsxs)("span", {
                className: "ShaderPackBrowseFeatureLabel",
                children: [(0, Qf.jsxs)("span", {
                  className: "ShaderPackBrowseFeatureReserve",
                  children: [(0, Qf.jsx)(df.b, {
                    name: "check"
                  }), " BANNED"]
                }), (0, Qf.jsxs)("span", {
                  children: [null !== xf.banned && (0, Qf.jsx)(df.b, {
                    name: "with" === xf.banned ? "check" : "xmark"
                  }), " BANNED"]
                })]
              })
            })]
          })]
        }), (!Xt || null !== Dt) && (0, Qf.jsx)("div", {
          className: "ShaderPackBrowseScenes",
          children: (0, Qf.jsx)(jf.b, {
            selected: yf,
            onSelect: mf,
            imageUrl: ff => null === Dt ? null : (0, af.w)(rf.clientSideServerUrls.s3Url, Dt, ff, "thumb")
          })
        }), (0, Qf.jsx)(Sf, {
          results: pf,
          loading: Hf,
          failed: tt,
          onRetry: () => {
            et((ff => ff + 1))
          },
          view: xf,
          previewView: yf
        }), "listing" === (null === pf || void 0 === pf ? void 0 : pf.kind) && (0, Qf.jsx)(Xf.b, {
          className: "ShaderPackBrowsePagination",
          page: pf.page.pageNumber,
          totalPages: pf.page.totalPages,
          onSetPage: ff => {
            Zf((tf => {
              (0, Df.k)(tf, ff)
            }))
          },
          getPageHref: function(ff) {
            const tf = new URLSearchParams(Gf);
            (0, Df.k)(tf, ff);
            const If = tf.toString();
            return If ? `${Bf.pathname}?${If}` : Bf.pathname
          }
        })]
      })
    }
  },
  8699: (ff, tf, If) => {
    If.d(tf, {
      d: () => Ef
    });
    var bf = If(1293),
      ef = If.n(bf),
      Lf = If(1379),
      nf = If(1474);

    function Ef(ff) {
      let {
        item: tf,
        className: If
      } = ff;
      const {
        t: bf
      } = (0, Lf.B)();
      return null === tf.renderId || tf.previewsOutdated ? (0, nf.jsx)("div", {
        className: ef()("ShaderPackPreviewsNotice", If),
        children: (0, nf.jsx)("span", {
          children: bf(null === tf.renderId ? "shaderPackListing:screenshotsNotGenerated" : "shaderPackListing:screenshotsNotRegenerated")
        })
      }) : null
    }
  },
  8713: (ff, tf, If) => {
    If.d(tf, {
      b: () => df
    });
    var bf = If(1293),
      ef = If.n(bf),
      Lf = If(8693),
      nf = If(1379),
      Ef = If(8689),
      af = If(1474);

    function df(ff) {
      let {
        selected: tf,
        onSelect: If,
        imageUrl: bf
      } = ff;
      const {
        t: df
      } = (0, nf.B)();
      return (0, af.jsx)("div", {
        className: "ShaderPackViewPicker",
        children: Lf.L.map((ff => {
          const Lf = bf(ff);
          return (0, af.jsxs)("button", {
            type: "button",
            "aria-pressed": ff === tf,
            className: ef()("ShaderPackViewOption", {
              Selected: ff === tf
            }),
            onClick: () => {
              If(ff)
            },
            children: [null !== Lf && (0, af.jsx)("img", {
              src: Lf,
              alt: "",
              loading: "lazy",
              draggable: !1
            }), (0, af.jsx)("span", {
              className: "SmallTextBold",
              children: df(Ef.hb[ff])
            })]
          }, ff)
        }))
      })
    }
  }
};
Object.freeze(modules);
for (const ff in modules) Object.freeze(modules[ff]);