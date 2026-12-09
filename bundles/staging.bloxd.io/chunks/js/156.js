export const id = 156;
export const ids = [156];
export const modules = {
  8576: (ee, Qe, je) => {
    je.r(Qe), je.d(Qe, {
      default: () => We
    });
    var le = je(69),
      Me = je(1863),
      ae = je(1315),
      Re = je.n(ae),
      ne = je(439),
      Ye = je(8588),
      re = je(1676),
      oe = je(1850),
      Ke = je(6190),
      ie = je(1768),
      Ae = je(5263),
      we = je(6199),
      fe = je(2052),
      Ne = je(6182),
      Pe = je(1333),
      me = je(20),
      pe = je(1837),
      ce = je(1426),
      ve = je(117),
      Se = je(1412),
      he = je(1782),
      Ge = je(430),
      Fe = je(8583),
      ge = je(8597),
      te = je(1515);

    function Be(ee) {
      let {
        pack: Qe,
        view: je,
        favourite: le,
        notice: Me
      } = ee;
      const {
        width: ae,
        height: ne
      } = Ye.u.thumb, {
        live: Ke
      } = Qe;
      return (0, te.jsx)("div", {
        className: "ShaderPackCard",
        children: (0, te.jsxs)("div", {
          className: "ShaderPackCardTile",
          children: [(0, te.jsxs)(oe.LinkPreserveSearch, {
            to: (0, Fe.ab)(Qe.packId),
            className: "ShaderPackCardLink",
            children: [Ke && (0, te.jsx)("img", {
              className: "ShaderPackCardImage",
              src: (0, Ye.y)(ce.clientSideServerUrls.s3Url, Ke, je, "thumb"),
              width: ae,
              height: ne,
              loading: "lazy",
              alt: "",
              draggable: !1
            }), Ke && (0, te.jsx)(ge.e, {
              item: Ke
            }), !Ke && (0, te.jsx)("div", {
              className: "ShaderPackCardImage ShaderPackCardImagePending",
              children: (0, te.jsx)(re.e, {
                name: "hourglass"
              })
            }), (0, te.jsxs)("div", {
              className: "ShaderPackCardText",
              children: [Me && (0, te.jsx)("div", {
                className: Re()("ShaderPackCardNotice", {
                  Warning: "warning" === Me.tone
                }),
                children: Me.text
              }), (0, te.jsx)("div", {
                className: "ShaderPackCardName SmallTextBold",
                children: Qe.name
              })]
            })]
          }), Ke && (0, te.jsxs)("div", {
            className: "ShaderPackCardStats",
            children: [(0, te.jsxs)("div", {
              className: "ShaderPackCardUses SmallTextBold",
              children: [(0, te.jsx)(re.e, {
                name: "download"
              }), (0, Ge.T)(Ke.downloads)]
            }), le && (0, te.jsx)(ie.F, {
              onClick: le.onToggle,
              isLiked: !0 === le.isFavourite,
              isLoading: null === le.isFavourite
            })]
          })]
        })
      })
    }
    var ze = je(8602);

    function Le(ee) {
      let {
        results: Qe,
        loading: je,
        failed: le,
        onRetry: Me,
        view: ae,
        previewView: ne
      } = ee;
      const {
        t: Ye
      } = (0, Se.F)(), re = (0, ze.n)(), oe = Date.now(), Ke = null === Qe ? 0 : "owned" === Qe.kind ? Qe.packs.length : Qe.page.results.length;
      return (0, te.jsxs)("div", {
        className: Re()("ShaderPackBrowseResults", {
          Loading: je && null !== Qe
        }),
        children: [je && null === Qe && (0, te.jsx)("div", {
          className: "ShaderPackBrowseMessage",
          children: (0, te.jsx)(he.d, {})
        }), le && (0, te.jsxs)("div", {
          className: "ShaderPackBrowseMessage",
          children: [Ye("shaderPackListing:loadFailed"), (0, te.jsx)(ie.i, {
            onClick: Me,
            children: Ye("general:tryAgain")
          })]
        }), "listing" === (null === Qe || void 0 === Qe ? void 0 : Qe.kind) && Ke > 0 && (0, te.jsx)("div", {
          className: "ShaderPackBrowseGrid",
          children: Qe.page.results.map((ee => (0, te.jsx)(Be, {
            pack: {
              packId: ee.packId,
              name: ee.name,
              live: ee
            },
            view: ne,
            favourite: {
              isFavourite: re.isFavourite(ee.packId),
              onToggle: () => {
                re.toggle(ee.packId)
              }
            }
          }, ee.packId)))
        }), "owned" === (null === Qe || void 0 === Qe ? void 0 : Qe.kind) && Ke > 0 && (0, te.jsx)("div", {
          className: "ShaderPackBrowseGrid",
          children: Qe.packs.map((ee => {
            var Qe;
            return (0, te.jsx)(Be, {
              pack: ee,
              view: ne,
              notice: ee.owner ? (0, Fe.Z)(ee.owner, !(null === (Qe = ee.live) || void 0 === Qe || !Qe.renderId), oe, Ye)[0] : void 0
            }, ee.packId)
          }))
        }), null !== Qe && 0 === Ke && (0, te.jsx)("div", {
          className: "ShaderPackBrowseMessage",
          children: Ye(Te(ae))
        })]
      })
    }

    function Te(ee) {
      return "mine" === ee.section ? "shaderPackListing:noOwnPacks" : (0, Fe.t)(ee) ? "general:noResults" : "favourites" === ee.section ? "shaderPackListing:noFavourites" : "general:noResults"
    }
    var Ue = je(8614);
    const qe = 24,
      Je = {
        favourites: "general:favourites",
        mine: "shaderPackListing:mine"
      };

    function We() {
      var ee, Qe, je, ae;
      const {
        t: he
      } = (0, Se.F)(), Ge = (0, oe.useNavigatePreserveSearch)(), ge = (0, Me.r)(), {
        userContext: Be,
        isUserContextUpdating: Te
      } = (0, Pe.c)(), [We, Ce] = (0, ze.k)(), [ye, Ie] = (0, ze.h)(), He = (0, le.useRef)(!1), [se, be] = (0, Ke.k)(), de = (0, Fe.H)(se), [ke, Oe] = (0, le.useState)(null !== (ee = de.searchQuery) && void 0 !== ee ? ee : ""), Xe = (0, le.useRef)(null), {
        searchQuery: xe
      } = de;
      (0, le.useEffect)((() => {
        Oe(null !== xe && void 0 !== xe ? xe : ""), Xe.current && (Xe.current.value = null !== xe && void 0 !== xe ? xe : "")
      }), [xe]);
      const [Ee, Ve] = (0, le.useState)(null), [ue, Ze] = (0, le.useState)(!1), [De, eQ] = (0, le.useState)(!1), [QQ, jQ] = (0, le.useState)(0), lQ = (0, le.useRef)(0), MQ = JSON.stringify(de), aQ = (0, Fe.l)();

      function RQ() {
        null !== aQ ? (Ge(aQ), me.d.set({
          openEverythingMenuName: ne.r.SETTINGS,
          openSettingsCategory: "Uw"
        })) : Ge("/")
      }

      function nQ(ee) {
        be((Qe => {
          (0, Fe.kb)(Qe, {
            ...de,
            pageNumber: 1,
            ...ee
          })
        }))
      }

      function YQ() {
        const ee = ke.trim() || null;
        nQ({
          searchQuery: ee,
          ...null !== ee && !He.current && (0, Fe.m)(de) && {
            withFeatures: [],
            withoutFeatures: []
          }
        })
      }(0, Ne.d)(RQ), (0, ze.d)(), (0, le.useEffect)((() => {
        if (Te) return;
        const ee = ++lQ.current,
          Qe = JSON.parse(MQ);
        Ze(!0), eQ(!1), async function(ee) {
          if ("mine" === ee.section) return {
            kind: "owned",
            packs: await pe.b.getOwnedShaderPacks(Be)
          };
          const Qe = "favourites" === ee.section,
            je = Qe && (0, Fe.m)(ee),
            le = await pe.b.getShaderPacks(Be, {
              sort: Qe ? Fe.g : ee.sort,
              features: je ? [] : ee.withFeatures,
              withoutFeatures: je ? [] : ee.withoutFeatures,
              searchQuery: ee.searchQuery,
              pageNumber: ee.pageNumber,
              pageSize: qe,
              onlyFavourites: Qe,
              banned: (0, Fe.p)(Be) ? (0, Fe.e)(ee.banned) : void 0
            });
          return {
            kind: "listing",
            page: le
          }
        }(Qe).then((Qe => {
          lQ.current === ee && Ve(Qe)
        })).catch((Qe => {
          lQ.current === ee && (console.error("Failed to get shader packs", Qe), Ve(null), eQ(!0))
        })).finally((() => {
          lQ.current === ee && Ze(!1)
        }))
      }), [MQ, Be, Te, QQ]);
      const [rQ, oQ] = (0, le.useState)(null), KQ = null !== (je = null === (ae = ("listing" === (null === Ee || void 0 === Ee ? void 0 : Ee.kind) ? Ee.page.results : (null !== (Qe = null === Ee || void 0 === Ee ? void 0 : Ee.packs) && void 0 !== Qe ? Qe : []).flatMap((ee => ee.live ? [ee.live] : [])))[0]) || void 0 === ae ? void 0 : ae.baselineVersion) && void 0 !== je ? je : null;
      (0, le.useEffect)((() => {
        null !== KQ && oQ(KQ)
      }), [KQ]);
      const iQ = "mine" === de.section,
        AQ = (0, Fe.p)(Be),
        wQ = ee => {
          "explore" !== de.section && (ee.stopPropagation(), ee.preventDefault(), nQ({
            section: "explore"
          }))
        };
      return (0, te.jsxs)("div", {
        className: "ShaderPackBrowse AnimFadeIn",
        children: [(0, te.jsx)(ie.e, {
          onClick: RQ,
          children: he(null === aQ ? "homePage:backToGames" : "shaderPackListing:backToSettings")
        }), (0, te.jsxs)("div", {
          className: "ShaderPackBrowseHeader",
          children: [(0, te.jsxs)("div", {
            className: "ShaderPackBrowseHeaderRow",
            children: [(0, te.jsx)("h1", {
              className: "VisuallyHidden",
              children: he("shaderPackListing:title")
            }), (0, te.jsxs)("div", {
              className: "ShaderPackBrowseTabs",
              children: [(0, te.jsx)("div", {
                className: Re()("ShaderPackBrowseSort", {
                  Active: "explore" === de.section
                }),
                onMouseDownCapture: wQ,
                onTouchEndCapture: wQ,
                children: (0, te.jsx)(Ae.c, {
                  options: Ye.B.map((ee => ({
                    value: ee,
                    label: he(Fe.fb[ee])
                  }))),
                  value: de.sort,
                  onChange: ee => {
                    nQ({
                      section: "explore",
                      sort: ee.value
                    })
                  }
                })
              }), Object.keys(Je).map((ee => (0, te.jsx)(ie.$, {
                active: de.section === ee,
                onClick: () => {
                  nQ({
                    section: ee
                  })
                },
                children: he(Je[ee])
              }, ee)))]
            }), !iQ && (0, te.jsx)("div", {
              className: "ShaderPackBrowseDivider"
            }), !iQ && (0, te.jsxs)("div", {
              className: "ShaderPackBrowseSearch",
              children: [(0, te.jsx)("div", {
                className: "ShaderPackBrowseSearchIcon",
                children: (0, te.jsx)(re.e, {
                  name: "magnifying-glass"
                })
              }), (0, te.jsx)(fe.b, {
                className: "ShaderPackBrowseSearchInput",
                placeholderText: he("shaderPackListing:searchPlaceholder"),
                maxLength: Ye.R,
                defaultValue: ke,
                domRef: Xe,
                onValueChange: Oe,
                onEnter: YQ
              }), (0, te.jsx)(ie.i, {
                onClick: YQ,
                children: he("general:search")
              })]
            }), !iQ && (0, te.jsxs)(ie.$, {
              className: Re()("ShaderPackBrowseFilterToggle", {
                Open: ye
              }),
              pressed: ye,
              onClick: () => {
                Ie(!ye)
              },
              children: [he("shaderPackListing:filter"), " ", (0, te.jsx)(re.e, {
                name: ye ? "angle-up" : "angle-down"
              })]
            }), (0, te.jsx)("div", {
              className: "ShaderPackBrowseSpace"
            }), ve.featureFlags.settings.canUseShaderPacks && (0, te.jsxs)(ie.t, {
              onClick: () => {
                Ge(Fe.cb)
              },
              children: [(0, te.jsx)(re.e, {
                name: "upload"
              }), " ", he("shaderPackListing:publish")]
            })]
          }), !iQ && ye && (0, te.jsxs)("div", {
            className: "ShaderPackBrowseFeatures",
            children: [Fe.A.map((ee => {
              const Qe = (0, Fe.i)(de, ee),
                je = he(Fe.O[ee]);
              return (0, te.jsx)(ie.$, {
                className: Re()("ShaderPackBrowseFeature", {
                  Without: "without" === Qe
                }),
                active: "with" === Qe,
                pressed: null !== Qe,
                onClick: () => {
                  He.current = !0, nQ((0, Fe.jb)(de, ee))
                },
                children: (0, te.jsxs)("span", {
                  className: "ShaderPackBrowseFeatureLabel",
                  children: [(0, te.jsxs)("span", {
                    className: "ShaderPackBrowseFeatureReserve",
                    children: [(0, te.jsx)(re.e, {
                      name: "check"
                    }), " ", je]
                  }), (0, te.jsxs)("span", {
                    children: [null !== Qe && (0, te.jsx)(re.e, {
                      name: "with" === Qe ? "check" : "xmark"
                    }), " ", je]
                  })]
                })
              }, ee)
            })), AQ && (0, te.jsx)(ie.$, {
              className: Re()("ShaderPackBrowseFeature", {
                Without: "without" === de.banned
              }),
              active: "with" === de.banned,
              pressed: null !== de.banned,
              onClick: () => {
                const ee = "without" === de.banned && !He.current && (0, Fe.m)(de);
                nQ({
                  banned: (0, Fe.E)(de.banned),
                  ...ee && {
                    withFeatures: [],
                    withoutFeatures: []
                  }
                })
              },
              children: (0, te.jsxs)("span", {
                className: "ShaderPackBrowseFeatureLabel",
                children: [(0, te.jsxs)("span", {
                  className: "ShaderPackBrowseFeatureReserve",
                  children: [(0, te.jsx)(re.e, {
                    name: "check"
                  }), " BANNED"]
                }), (0, te.jsxs)("span", {
                  children: [null !== de.banned && (0, te.jsx)(re.e, {
                    name: "with" === de.banned ? "check" : "xmark"
                  }), " BANNED"]
                })]
              })
            })]
          })]
        }), (!iQ || null !== rQ) && (0, te.jsx)("div", {
          className: "ShaderPackBrowseScenes",
          children: (0, te.jsx)(Ue.b, {
            selected: We,
            onSelect: Ce,
            imageUrl: ee => null === rQ ? null : (0, Ye.q)(ce.clientSideServerUrls.s3Url, rQ, ee, "thumb")
          })
        }), (0, te.jsx)(Le, {
          results: Ee,
          loading: ue,
          failed: De,
          onRetry: () => {
            jQ((ee => ee + 1))
          },
          view: de,
          previewView: We
        }), "listing" === (null === Ee || void 0 === Ee ? void 0 : Ee.kind) && (0, te.jsx)(we.e, {
          className: "ShaderPackBrowsePagination",
          page: Ee.page.pageNumber,
          totalPages: Ee.page.totalPages,
          onSetPage: ee => {
            be((Qe => {
              (0, Ke.i)(Qe, ee)
            }))
          },
          getPageHref: function(ee) {
            const Qe = new URLSearchParams(se);
            (0, Ke.i)(Qe, ee);
            const je = Qe.toString();
            return je ? `${ge.pathname}?${je}` : ge.pathname
          }
        })]
      })
    }
  },
  8597: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => ne
    });
    var le = je(1315),
      Me = je.n(le),
      ae = je(1412),
      Re = je(1515);

    function ne(ee) {
      let {
        item: Qe,
        className: je
      } = ee;
      const {
        t: le
      } = (0, ae.F)();
      return null === Qe.renderId || Qe.previewsOutdated ? (0, Re.jsx)("div", {
        className: Me()("ShaderPackPreviewsNotice", je),
        children: (0, Re.jsx)("span", {
          children: le(null === Qe.renderId ? "shaderPackListing:screenshotsNotGenerated" : "shaderPackListing:screenshotsNotRegenerated")
        })
      }) : null
    }
  },
  8614: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => re
    });
    var le = je(1315),
      Me = je.n(le),
      ae = je(8588),
      Re = je(1412),
      ne = je(8583),
      Ye = je(1515);

    function re(ee) {
      let {
        selected: Qe,
        onSelect: je,
        imageUrl: le
      } = ee;
      const {
        t: re
      } = (0, Re.F)();
      return (0, Ye.jsx)("div", {
        className: "ShaderPackViewPicker",
        children: ae.K.map((ee => {
          const ae = le(ee);
          return (0, Ye.jsxs)("button", {
            type: "button",
            "aria-pressed": ee === Qe,
            className: Me()("ShaderPackViewOption", {
              Selected: ee === Qe
            }),
            onClick: () => {
              je(ee)
            },
            children: [null !== ae && (0, Ye.jsx)("img", {
              src: ae,
              alt: "",
              loading: "lazy",
              draggable: !1
            }), (0, Ye.jsx)("span", {
              className: "SmallTextBold",
              children: re(ne.ib[ee])
            })]
          }, ee)
        }))
      })
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);