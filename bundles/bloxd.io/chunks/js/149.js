export const id = 149;
export const ids = [149];
export const modules = {
  7760: (ee, Me, Pe) => {
    Pe.r(Me), Pe.d(Me, {
      default: () => Ve
    });
    var Be = Pe(59),
      fe = Pe(1780),
      Ee = Pe(1251),
      Ne = Pe.n(Ee),
      Qe = Pe(340),
      Fe = Pe(7765),
      ge = Pe(1585),
      Ue = Pe(1769),
      Ke = Pe(5541),
      ke = Pe(1702),
      ie = Pe(4564),
      de = Pe(5547),
      me = Pe(1951),
      Oe = Pe(5539),
      Re = Pe(1272),
      ue = Pe(24),
      Ze = Pe(1754),
      Se = Pe(1363),
      re = Pe(105),
      Ie = Pe(1355),
      De = Pe(1576),
      be = Pe(1394),
      ve = Pe(7763),
      ne = Pe(7770),
      Ae = Pe(1456);

    function ae(ee) {
      let {
        pack: Me,
        view: Pe,
        favourite: Be,
        notice: fe
      } = ee;
      const {
        width: Ee,
        height: Qe
      } = Fe.B.thumb, {
        live: Ke
      } = Me;
      return (0, Ae.jsx)("div", {
        className: "ShaderPackCard",
        children: (0, Ae.jsxs)("div", {
          className: "ShaderPackCardTile",
          children: [(0, Ae.jsxs)(Ue.LinkPreserveSearch, {
            to: (0, ve.X)(Me.packId),
            className: "ShaderPackCardLink",
            children: [Ke && (0, Ae.jsx)("img", {
              className: "ShaderPackCardImage",
              src: (0, Fe.D)(Se.clientSideServerUrls.s3Url, Ke, Pe, "thumb"),
              width: Ee,
              height: Qe,
              loading: "lazy",
              alt: "",
              draggable: !1
            }), Ke && (0, Ae.jsx)(ne.d, {
              item: Ke
            }), !Ke && (0, Ae.jsx)("div", {
              className: "ShaderPackCardImage ShaderPackCardImagePending",
              children: (0, Ae.jsx)(ge.c, {
                name: "hourglass"
              })
            }), (0, Ae.jsxs)("div", {
              className: "ShaderPackCardText",
              children: [fe && (0, Ae.jsx)("div", {
                className: Ne()("ShaderPackCardNotice", {
                  Warning: "warning" === fe.tone
                }),
                children: fe.text
              }), (0, Ae.jsx)("div", {
                className: "ShaderPackCardName SmallTextBold",
                children: Me.name
              })]
            })]
          }), Ke && (0, Ae.jsxs)("div", {
            className: "ShaderPackCardStats",
            children: [(0, Ae.jsxs)("div", {
              className: "ShaderPackCardUses SmallTextBold",
              children: [(0, Ae.jsx)(ge.c, {
                name: "download"
              }), (0, be.F)(Ke.downloads)]
            }), Be && (0, Ae.jsx)(ke.B, {
              onClick: Be.onToggle,
              isLiked: !0 === Be.isFavourite,
              isLoading: null === Be.isFavourite
            })]
          })]
        })
      })
    }
    var oe = Pe(7775);

    function we(ee) {
      let {
        results: Me,
        loading: Pe,
        failed: Be,
        onRetry: fe,
        view: Ee,
        previewView: Qe
      } = ee;
      const {
        t: Fe
      } = (0, Ie.A)(), ge = (0, oe.j)(), Ue = Date.now(), Ke = null === Me ? 0 : "owned" === Me.kind ? Me.packs.length : Me.page.results.length;
      return (0, Ae.jsxs)("div", {
        className: Ne()("ShaderPackBrowseResults", {
          Loading: Pe && null !== Me
        }),
        children: [Pe && null === Me && (0, Ae.jsx)("div", {
          className: "ShaderPackBrowseMessage",
          children: (0, Ae.jsx)(De.d, {})
        }), Be && (0, Ae.jsxs)("div", {
          className: "ShaderPackBrowseMessage",
          children: [Fe("shaderPackListing:loadFailed"), (0, Ae.jsx)(ke.h, {
            onClick: fe,
            children: Fe("general:tryAgain")
          })]
        }), "listing" === (null === Me || void 0 === Me ? void 0 : Me.kind) && Ke > 0 && (0, Ae.jsx)("div", {
          className: "ShaderPackBrowseGrid",
          children: Me.page.results.map((ee => (0, Ae.jsx)(ae, {
            pack: {
              packId: ee.packId,
              name: ee.name,
              live: ee
            },
            view: Qe,
            favourite: {
              isFavourite: ge.isFavourite(ee.packId),
              onToggle: () => {
                ge.toggle(ee.packId)
              }
            }
          }, ee.packId)))
        }), "owned" === (null === Me || void 0 === Me ? void 0 : Me.kind) && Ke > 0 && (0, Ae.jsx)("div", {
          className: "ShaderPackBrowseGrid",
          children: Me.packs.map((ee => {
            var Me;
            return (0, Ae.jsx)(ae, {
              pack: ee,
              view: Qe,
              notice: ee.owner ? (0, ve.V)(ee.owner, !(null === (Me = ee.live) || void 0 === Me || !Me.renderId), Ue, Fe)[0] : void 0
            }, ee.packId)
          }))
        }), null !== Me && 0 === Ke && (0, Ae.jsx)("div", {
          className: "ShaderPackBrowseMessage",
          children: Fe(Je(Ee))
        })]
      })
    }

    function Je(ee) {
      return "mine" === ee.section ? "shaderPackListing:noOwnPacks" : (0, ve.t)(ee) ? "general:noResults" : "favourites" === ee.section ? "shaderPackListing:noFavourites" : "general:noResults"
    }
    var Xe = Pe(7788);
    const le = 24,
      Ge = {
        favourites: "general:favourites",
        mine: "shaderPackListing:mine"
      };

    function Ve() {
      var ee, Me, Pe, Ee;
      const {
        t: De
      } = (0, Ie.A)(), be = (0, Ue.useNavigatePreserveSearch)(), ne = (0, fe.r)(), {
        userContext: ae,
        isUserContextUpdating: Je
      } = (0, Re.c)(), [Ve, ye] = (0, oe.g)(), [Le, Ce] = (0, oe.e)(), We = (0, Be.useRef)(!1), [Ye, Te] = (0, Ke.o)(), xe = (0, ve.C)(Ye), [He, qe] = (0, Be.useState)(null !== (ee = xe.searchQuery) && void 0 !== ee ? ee : ""), ze = (0, Be.useRef)(null), {
        searchQuery: pe
      } = xe;
      (0, Be.useEffect)((() => {
        qe(null !== pe && void 0 !== pe ? pe : ""), ze.current && (ze.current.value = null !== pe && void 0 !== pe ? pe : "")
      }), [pe]);
      const [ce, je] = (0, Be.useState)(null), [se, he] = (0, Be.useState)(!1), [te, eM] = (0, Be.useState)(!1), [MM, PM] = (0, Be.useState)(0), BM = (0, Be.useRef)(0), fM = JSON.stringify(xe), EM = (0, ve.n)();

      function NM() {
        null !== EM ? (be(EM), ue.d.set({
          openEverythingMenuName: Qe.r.SETTINGS,
          openSettingsCategory: "rd"
        })) : be("/")
      }

      function QM(ee) {
        Te((Me => {
          (0, ve.ib)(Me, {
            ...xe,
            pageNumber: 1,
            ...ee
          })
        }))
      }

      function FM() {
        const ee = He.trim() || null;
        QM({
          searchQuery: ee,
          ...null !== ee && !We.current && (0, ve.o)(xe) && {
            withFeatures: [],
            withoutFeatures: []
          }
        })
      }(0, Oe.d)(NM), (0, oe.c)(), (0, Be.useEffect)((() => {
        if (Je) return;
        const ee = ++BM.current,
          Me = JSON.parse(fM);
        he(!0), eM(!1), async function(ee) {
          if ("mine" === ee.section) return {
            kind: "owned",
            packs: await Ze.e.getOwnedShaderPacks(ae)
          };
          const Me = "favourites" === ee.section,
            Pe = Me && (0, ve.o)(ee),
            Be = await Ze.e.getShaderPacks(ae, {
              sort: Me ? ve.h : ee.sort,
              features: Pe ? [] : ee.withFeatures,
              withoutFeatures: Pe ? [] : ee.withoutFeatures,
              searchQuery: ee.searchQuery,
              pageNumber: ee.pageNumber,
              pageSize: le,
              onlyFavourites: Me,
              banned: (0, ve.r)(ae) ? (0, ve.d)(ee.banned) : void 0
            });
          return {
            kind: "listing",
            page: Be
          }
        }(Me).then((Me => {
          BM.current === ee && je(Me)
        })).catch((Me => {
          BM.current === ee && (console.error("Failed to get shader packs", Me), je(null), eM(!0))
        })).finally((() => {
          BM.current === ee && he(!1)
        }))
      }), [fM, ae, Je, MM]);
      const [gM, UM] = (0, Be.useState)(null), KM = null !== (Pe = null === (Ee = ("listing" === (null === ce || void 0 === ce ? void 0 : ce.kind) ? ce.page.results : (null !== (Me = null === ce || void 0 === ce ? void 0 : ce.packs) && void 0 !== Me ? Me : []).flatMap((ee => ee.live ? [ee.live] : [])))[0]) || void 0 === Ee ? void 0 : Ee.baselineVersion) && void 0 !== Pe ? Pe : null;
      (0, Be.useEffect)((() => {
        null !== KM && UM(KM)
      }), [KM]);
      const kM = "mine" === xe.section,
        iM = (0, ve.r)(ae),
        dM = ee => {
          "explore" !== xe.section && (ee.stopPropagation(), ee.preventDefault(), QM({
            section: "explore"
          }))
        };
      return (0, Ae.jsxs)("div", {
        className: "ShaderPackBrowse AnimFadeIn",
        children: [(0, Ae.jsx)(ke.e, {
          onClick: NM,
          children: De(null === EM ? "homePage:backToGames" : "shaderPackListing:backToSettings")
        }), (0, Ae.jsxs)("div", {
          className: "ShaderPackBrowseHeader",
          children: [(0, Ae.jsxs)("div", {
            className: "ShaderPackBrowseHeaderRow",
            children: [(0, Ae.jsx)("h1", {
              className: "VisuallyHidden",
              children: De("shaderPackListing:title")
            }), (0, Ae.jsxs)("div", {
              className: "ShaderPackBrowseTabs",
              children: [(0, Ae.jsx)("div", {
                className: Ne()("ShaderPackBrowseSort", {
                  Active: "explore" === xe.section
                }),
                onMouseDownCapture: dM,
                onTouchEndCapture: dM,
                children: (0, Ae.jsx)(ie.c, {
                  options: Fe.E.map((ee => ({
                    value: ee,
                    label: De(ve.ab[ee])
                  }))),
                  value: xe.sort,
                  onChange: ee => {
                    QM({
                      section: "explore",
                      sort: ee.value
                    })
                  }
                })
              }), Object.keys(Ge).map((ee => (0, Ae.jsx)(ke.S, {
                active: xe.section === ee,
                onClick: () => {
                  QM({
                    section: ee
                  })
                },
                children: De(Ge[ee])
              }, ee)))]
            }), !kM && (0, Ae.jsx)("div", {
              className: "ShaderPackBrowseDivider"
            }), !kM && (0, Ae.jsxs)("div", {
              className: "ShaderPackBrowseSearch",
              children: [(0, Ae.jsx)("div", {
                className: "ShaderPackBrowseSearchIcon",
                children: (0, Ae.jsx)(ge.c, {
                  name: "magnifying-glass"
                })
              }), (0, Ae.jsx)(me.d, {
                className: "ShaderPackBrowseSearchInput",
                placeholderText: De("shaderPackListing:searchPlaceholder"),
                maxLength: Fe.O,
                defaultValue: He,
                domRef: ze,
                onValueChange: qe,
                onEnter: FM
              }), (0, Ae.jsx)(ke.h, {
                onClick: FM,
                children: De("general:search")
              })]
            }), !kM && (0, Ae.jsxs)(ke.S, {
              className: Ne()("ShaderPackBrowseFilterToggle", {
                Open: Le
              }),
              pressed: Le,
              onClick: () => {
                Ce(!Le)
              },
              children: [De("shaderPackListing:filter"), " ", (0, Ae.jsx)(ge.c, {
                name: Le ? "angle-up" : "angle-down"
              })]
            }), (0, Ae.jsx)("div", {
              className: "ShaderPackBrowseSpace"
            }), re.featureFlags.settings.canUseShaderPacks && (0, Ae.jsxs)(ke.o, {
              onClick: () => {
                be(ve.Z)
              },
              children: [(0, Ae.jsx)(ge.c, {
                name: "upload"
              }), " ", De("shaderPackListing:publish")]
            })]
          }), !kM && Le && (0, Ae.jsxs)("div", {
            className: "ShaderPackBrowseFeatures",
            children: [ve.w.map((ee => {
              const Me = (0, ve.k)(xe, ee),
                Pe = De(ve.L[ee]);
              return (0, Ae.jsx)(ke.S, {
                className: Ne()("ShaderPackBrowseFeature", {
                  Without: "without" === Me
                }),
                active: "with" === Me,
                pressed: null !== Me,
                onClick: () => {
                  We.current = !0, QM((0, ve.gb)(xe, ee))
                },
                children: (0, Ae.jsxs)("span", {
                  className: "ShaderPackBrowseFeatureLabel",
                  children: [(0, Ae.jsxs)("span", {
                    className: "ShaderPackBrowseFeatureReserve",
                    children: [(0, Ae.jsx)(ge.c, {
                      name: "check"
                    }), " ", Pe]
                  }), (0, Ae.jsxs)("span", {
                    children: [null !== Me && (0, Ae.jsx)(ge.c, {
                      name: "with" === Me ? "check" : "xmark"
                    }), " ", Pe]
                  })]
                })
              }, ee)
            })), iM && (0, Ae.jsx)(ke.S, {
              className: Ne()("ShaderPackBrowseFeature", {
                Without: "without" === xe.banned
              }),
              active: "with" === xe.banned,
              pressed: null !== xe.banned,
              onClick: () => {
                const ee = "without" === xe.banned && !We.current && (0, ve.o)(xe);
                QM({
                  banned: (0, ve.y)(xe.banned),
                  ...ee && {
                    withFeatures: [],
                    withoutFeatures: []
                  }
                })
              },
              children: (0, Ae.jsxs)("span", {
                className: "ShaderPackBrowseFeatureLabel",
                children: [(0, Ae.jsxs)("span", {
                  className: "ShaderPackBrowseFeatureReserve",
                  children: [(0, Ae.jsx)(ge.c, {
                    name: "check"
                  }), " BANNED"]
                }), (0, Ae.jsxs)("span", {
                  children: [null !== xe.banned && (0, Ae.jsx)(ge.c, {
                    name: "with" === xe.banned ? "check" : "xmark"
                  }), " BANNED"]
                })]
              })
            })]
          })]
        }), (!kM || null !== gM) && (0, Ae.jsx)("div", {
          className: "ShaderPackBrowseScenes",
          children: (0, Ae.jsx)(Xe.e, {
            selected: Ve,
            onSelect: ye,
            imageUrl: ee => null === gM ? null : (0, Fe.u)(Se.clientSideServerUrls.s3Url, gM, ee, "thumb")
          })
        }), (0, Ae.jsx)(we, {
          results: ce,
          loading: se,
          failed: te,
          onRetry: () => {
            PM((ee => ee + 1))
          },
          view: xe,
          previewView: Ve
        }), "listing" === (null === ce || void 0 === ce ? void 0 : ce.kind) && (0, Ae.jsx)(de.e, {
          className: "ShaderPackBrowsePagination",
          page: ce.page.pageNumber,
          totalPages: ce.page.totalPages,
          onSetPage: ee => {
            Te((Me => {
              (0, Ke.n)(Me, ee)
            }))
          },
          getPageHref: function(ee) {
            const Me = new URLSearchParams(Ye);
            (0, Ke.n)(Me, ee);
            const Pe = Me.toString();
            return Pe ? `${ne.pathname}?${Pe}` : ne.pathname
          }
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);