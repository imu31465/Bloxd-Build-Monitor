export const id = 194;
export const ids = [194];
export const modules = {
  10169: (ee, Pe, Ne) => {
    Ne.r(Pe), Ne.d(Pe, {
      default: () => Ee
    });
    var Me = Ne(64),
      qe = Ne(2034),
      ye = Ne(1373),
      Ye = Ne.n(ye),
      te = Ne(449),
      le = Ne(7942),
      se = Ne(1874),
      Qe = Ne(2028),
      xe = Ne(7068),
      Re = Ne(1974),
      Le = Ne(6617),
      me = Ne(5255),
      he = Ne(7072),
      ue = Ne(2327),
      He = Ne(7061),
      Xe = Ne(1458),
      de = Ne(1381),
      Ve = Ne(2006),
      Fe = Ne(1541),
      Se = Ne(99),
      Ze = Ne(1535),
      je = Ne(1982),
      Ke = Ne(437),
      ze = Ne(7938),
      We = Ne(10177),
      ke = Ne(1623),
      De = Ne(1411);

    function Je(ee) {
      let {
        pack: Pe,
        view: Ne,
        favourite: Me,
        notice: qe
      } = ee;
      const {
        width: ye,
        height: te
      } = le.w.thumb, {
        live: xe
      } = Pe;
      return (0, De.jsx)("div", {
        className: "ShaderPackCard",
        children: (0, De.jsx)(ke.e, {
          level: 3,
          size: "medium",
          interactive: !0,
          surface: "raised",
          className: "ShaderPackCardTile",
          children: (0, De.jsxs)("div", {
            className: "ShaderPackCardClip",
            children: [(0, De.jsxs)(Qe.LinkPreserveSearch, {
              to: (0, ze.fb)(Pe.packId),
              className: "ShaderPackCardLink",
              children: [xe && (0, De.jsx)("img", {
                className: "ShaderPackCardImage",
                src: (0, le.z)(Fe.clientSideServerUrls.s3Url, xe, Ne, "thumb"),
                width: ye,
                height: te,
                loading: "lazy",
                alt: "",
                draggable: !1
              }), xe && (0, De.jsx)(We.e, {
                item: xe
              }), !xe && (0, De.jsx)("div", {
                className: "ShaderPackCardImage ShaderPackCardImagePending",
                children: (0, De.jsx)(se.b, {
                  name: "hourglass"
                })
              }), (0, De.jsxs)("div", {
                className: "ShaderPackCardText",
                children: [qe && (0, De.jsx)("div", {
                  className: Ye()("ShaderPackCardNotice", {
                    Warning: "warning" === qe.tone
                  }),
                  children: qe.text
                }), (0, De.jsx)("div", {
                  className: "ShaderPackCardName SmallTextBold",
                  children: Pe.name
                })]
              })]
            }), xe && (0, De.jsxs)("div", {
              className: "ShaderPackCardStats",
              children: [(0, De.jsxs)("div", {
                className: "ShaderPackCardUses SmallTextBold",
                children: [(0, De.jsx)(se.b, {
                  name: "download"
                }), (0, Ke.I)(xe.downloads)]
              }), Me && (0, De.jsx)(Re.x, {
                onClick: Me.onToggle,
                isLiked: !0 === Me.isFavourite,
                isLoading: null === Me.isFavourite
              })]
            })]
          })
        })
      })
    }
    var ve = Ne(10179);

    function pe(ee) {
      let {
        results: Pe,
        loading: Ne,
        failed: Me,
        onRetry: qe,
        view: ye,
        previewView: te
      } = ee;
      const {
        t: le
      } = (0, Ze.D)(), se = (0, ve.m)(), Qe = Date.now(), xe = null === Pe ? 0 : "owned" === Pe.kind ? Pe.packs.length : Pe.page.results.length;
      return (0, De.jsxs)("div", {
        className: Ye()("ShaderPackBrowseResults", {
          Loading: Ne && null !== Pe
        }),
        children: [Ne && null === Pe && (0, De.jsx)("div", {
          className: "ShaderPackBrowseMessage",
          children: (0, De.jsx)(je.b, {})
        }), Me && (0, De.jsxs)("div", {
          className: "ShaderPackBrowseMessage",
          children: [le("shaderPackListing:loadFailed"), (0, De.jsx)(Re.e, {
            onClick: qe,
            children: le("general:tryAgain")
          })]
        }), "listing" === (null === Pe || void 0 === Pe ? void 0 : Pe.kind) && xe > 0 && (0, De.jsx)("div", {
          className: "ShaderPackBrowseGrid",
          children: Pe.page.results.map((ee => (0, De.jsx)(Je, {
            pack: {
              packId: ee.packId,
              name: ee.name,
              live: ee
            },
            view: te,
            favourite: {
              isFavourite: se.isFavourite(ee.packId),
              onToggle: () => {
                se.toggle(ee.packId)
              }
            }
          }, ee.packId)))
        }), "owned" === (null === Pe || void 0 === Pe ? void 0 : Pe.kind) && xe > 0 && (0, De.jsx)("div", {
          className: "ShaderPackBrowseGrid",
          children: Pe.packs.map((ee => {
            var Pe;
            return (0, De.jsx)(Je, {
              pack: ee,
              view: te,
              notice: ee.owner ? (0, ze.bb)(ee.owner, !(null === (Pe = ee.live) || void 0 === Pe || !Pe.renderId), Qe, le)[0] : void 0
            }, ee.packId)
          }))
        }), null !== Pe && 0 === xe && (0, De.jsx)("div", {
          className: "ShaderPackBrowseMessage",
          children: le(Ae(ye))
        })]
      })
    }

    function Ae(ee) {
      return "mine" === ee.section ? "shaderPackListing:noOwnPacks" : (0, ze.A)(ee) ? "general:noResults" : "favourites" === ee.section ? "shaderPackListing:noFavourites" : "general:noResults"
    }
    var ne = Ne(10189);
    const Ue = 24,
      we = {
        favourites: "general:favourites",
        mine: "shaderPackListing:mine"
      };

    function Ee() {
      var ee, Pe, Ne, ye;
      const {
        t: je
      } = (0, Ze.D)(), Ke = (0, Qe.useNavigatePreserveSearch)(), We = (0, qe.s)(), {
        userContext: ke,
        isUserContextUpdating: Je
      } = (0, Xe.d)(), [Ae, Ee] = (0, ve.j)(), [Te, oe] = (0, ve.f)(), ge = (0, Me.useRef)(!1), [Ge, re] = (0, xe.m)(), Be = (0, ze.L)(Ge), [Ce, fe] = (0, Me.useState)(null !== (ee = Be.searchQuery) && void 0 !== ee ? ee : ""), Ie = (0, Me.useRef)(null), {
        searchQuery: ie
      } = Be;
      (0, Me.useEffect)((() => {
        fe(null !== ie && void 0 !== ie ? ie : ""), Ie.current && (Ie.current.value = null !== ie && void 0 !== ie ? ie : "")
      }), [ie]);
      const [Oe, ce] = (0, Me.useState)(null), [ae, be] = (0, Me.useState)(!1), [eP, PP] = (0, Me.useState)(!1), [NP, MP] = (0, Me.useState)(0), qP = (0, Me.useRef)(0), yP = JSON.stringify(Be), YP = (0, ze.r)();

      function tP() {
        null !== YP ? (Ke(YP), de.h.openPage(te.k.SETTINGS, {
          openSettingsCategory: "fR"
        })) : Ke("/")
      }

      function lP(ee) {
        re((Pe => {
          (0, ze.ub)(Pe, {
            ...Be,
            pageNumber: 1,
            ...ee
          })
        }))
      }

      function sP() {
        const ee = Ce.trim() || null;
        lP({
          searchQuery: ee,
          ...null !== ee && !ge.current && (0, ze.v)(Be) && {
            withFeatures: [],
            withoutFeatures: []
          }
        })
      }(0, He.c)(tP), (0, ve.b)(), (0, Me.useEffect)((() => {
        if (Je) return;
        const ee = ++qP.current,
          Pe = JSON.parse(yP);
        be(!0), PP(!1), async function(ee) {
          if ("mine" === ee.section) return {
            kind: "owned",
            packs: await Ve.c.getOwnedShaderPacks(ke)
          };
          const Pe = "favourites" === ee.section,
            Ne = Pe && (0, ze.v)(ee),
            Me = await Ve.c.getShaderPacks(ke, {
              sort: Pe ? ze.h : ee.sort,
              features: Ne ? [] : ee.withFeatures,
              withoutFeatures: Ne ? [] : ee.withoutFeatures,
              searchQuery: ee.searchQuery,
              pageNumber: ee.pageNumber,
              pageSize: Ue,
              onlyFavourites: Pe,
              banned: (0, ze.z)(ke) ? (0, ze.e)(ee.banned) : void 0
            });
          return {
            kind: "listing",
            page: Me
          }
        }(Pe).then((Pe => {
          qP.current === ee && ce(Pe)
        })).catch((Pe => {
          qP.current === ee && (console.error("Failed to get shader packs", Pe), ce(null), PP(!0))
        })).finally((() => {
          qP.current === ee && be(!1)
        }))
      }), [yP, ke, Je, NP]);
      const [QP, xP] = (0, Me.useState)(null), RP = null !== (Ne = null === (ye = ("listing" === (null === Oe || void 0 === Oe ? void 0 : Oe.kind) ? Oe.page.results : (null !== (Pe = null === Oe || void 0 === Oe ? void 0 : Oe.packs) && void 0 !== Pe ? Pe : []).flatMap((ee => ee.live ? [ee.live] : [])))[0]) || void 0 === ye ? void 0 : ye.baselineVersion) && void 0 !== Ne ? Ne : null;
      (0, Me.useEffect)((() => {
        null !== RP && xP(RP)
      }), [RP]);
      const LP = "mine" === Be.section,
        mP = (0, ze.z)(ke),
        hP = ee => {
          "explore" !== Be.section && (ee.stopPropagation(), ee.preventDefault(), lP({
            section: "explore"
          }))
        };
      return (0, De.jsxs)("div", {
        className: "ShaderPackBrowse AnimFadeIn",
        children: [(0, De.jsx)(Le.b, {
          onClick: tP,
          children: je(null === YP ? "homePage:backToGames" : "shaderPackListing:backToSettings")
        }), (0, De.jsxs)("div", {
          className: "ShaderPackBrowseHeader",
          children: [(0, De.jsxs)("div", {
            className: "ShaderPackBrowseHeaderRow",
            children: [(0, De.jsx)("h1", {
              className: "VisuallyHidden",
              children: je("shaderPackListing:title")
            }), (0, De.jsxs)("div", {
              className: "ShaderPackBrowseTabs",
              children: [(0, De.jsx)("div", {
                className: Ye()("ShaderPackBrowseSort", {
                  Active: "explore" === Be.section
                }),
                onMouseDownCapture: hP,
                onTouchEndCapture: hP,
                children: (0, De.jsx)(me.d, {
                  options: le.D.map((ee => ({
                    value: ee,
                    label: je(ze.nb[ee])
                  }))),
                  value: Be.sort,
                  onChange: ee => {
                    lP({
                      section: "explore",
                      sort: ee.value
                    })
                  }
                })
              }), Object.keys(we).map((ee => (0, De.jsx)(Re.Z, {
                active: Be.section === ee,
                onClick: () => {
                  lP({
                    section: ee
                  })
                },
                children: je(we[ee])
              }, ee)))]
            }), !LP && (0, De.jsx)("div", {
              className: "ShaderPackBrowseDivider"
            }), !LP && (0, De.jsxs)("div", {
              className: "ShaderPackBrowseSearch",
              children: [(0, De.jsx)("div", {
                className: "ShaderPackBrowseSearchIcon",
                children: (0, De.jsx)(se.b, {
                  name: "magnifying-glass"
                })
              }), (0, De.jsx)(ue.b, {
                className: "ShaderPackBrowseSearchInput",
                placeholderText: je("shaderPackListing:searchPlaceholder"),
                maxLength: le.M,
                defaultValue: Ce,
                domRef: Ie,
                onValueChange: fe,
                onEnter: sP
              }), (0, De.jsx)(Re.e, {
                onClick: sP,
                children: je("general:search")
              })]
            }), !LP && (0, De.jsxs)(Re.Z, {
              className: Ye()("ShaderPackBrowseFilterToggle", {
                Open: Te
              }),
              pressed: Te,
              onClick: () => {
                oe(!Te)
              },
              children: [je("shaderPackListing:filter"), " ", (0, De.jsx)(se.b, {
                name: Te ? "angle-up" : "angle-down"
              })]
            }), (0, De.jsx)("div", {
              className: "ShaderPackBrowseSpace"
            }), Se.featureFlags.settings.canUseShaderPacks && (0, De.jsxs)(Re.m, {
              onClick: () => {
                Ke(ze.jb)
              },
              children: [(0, De.jsx)(se.b, {
                name: "upload"
              }), " ", je("shaderPackListing:publish")]
            })]
          }), !LP && Te && (0, De.jsxs)("div", {
            className: "ShaderPackBrowseFeatures",
            children: [ze.F.map((ee => {
              const Pe = (0, ze.l)(Be, ee),
                Ne = je(ze.Q[ee]);
              return (0, De.jsx)(Re.Z, {
                className: Ye()("ShaderPackBrowseFeature", {
                  Without: "without" === Pe
                }),
                active: "with" === Pe,
                pressed: null !== Pe,
                onClick: () => {
                  ge.current = !0, lP((0, ze.tb)(Be, ee))
                },
                children: (0, De.jsxs)("span", {
                  className: "ShaderPackBrowseFeatureLabel",
                  children: [(0, De.jsxs)("span", {
                    className: "ShaderPackBrowseFeatureReserve",
                    children: [(0, De.jsx)(se.b, {
                      name: "check"
                    }), " ", Ne]
                  }), (0, De.jsxs)("span", {
                    children: [null !== Pe && (0, De.jsx)(se.b, {
                      name: "with" === Pe ? "check" : "xmark"
                    }), " ", Ne]
                  })]
                })
              }, ee)
            })), mP && (0, De.jsx)(Re.Z, {
              className: Ye()("ShaderPackBrowseFeature", {
                Without: "without" === Be.banned
              }),
              active: "with" === Be.banned,
              pressed: null !== Be.banned,
              onClick: () => {
                const ee = "without" === Be.banned && !ge.current && (0, ze.v)(Be);
                lP({
                  banned: (0, ze.H)(Be.banned),
                  ...ee && {
                    withFeatures: [],
                    withoutFeatures: []
                  }
                })
              },
              children: (0, De.jsxs)("span", {
                className: "ShaderPackBrowseFeatureLabel",
                children: [(0, De.jsxs)("span", {
                  className: "ShaderPackBrowseFeatureReserve",
                  children: [(0, De.jsx)(se.b, {
                    name: "check"
                  }), " BANNED"]
                }), (0, De.jsxs)("span", {
                  children: [null !== Be.banned && (0, De.jsx)(se.b, {
                    name: "with" === Be.banned ? "check" : "xmark"
                  }), " BANNED"]
                })]
              })
            })]
          })]
        }), (!LP || null !== QP) && (0, De.jsx)("div", {
          className: "ShaderPackBrowseScenes",
          children: (0, De.jsx)(ne.c, {
            selected: Ae,
            onSelect: Ee,
            imageUrl: ee => null === QP ? null : (0, le.r)(Fe.clientSideServerUrls.s3Url, QP, ee, "thumb")
          })
        }), (0, De.jsx)(pe, {
          results: Oe,
          loading: ae,
          failed: eP,
          onRetry: () => {
            MP((ee => ee + 1))
          },
          view: Be,
          previewView: Ae
        }), "listing" === (null === Oe || void 0 === Oe ? void 0 : Oe.kind) && (0, De.jsx)(he.c, {
          className: "ShaderPackBrowsePagination",
          page: Oe.page.pageNumber,
          totalPages: Oe.page.totalPages,
          onSetPage: ee => {
            re((Pe => {
              (0, xe.i)(Pe, ee)
            }))
          },
          getPageHref: function(ee) {
            const Pe = new URLSearchParams(Ge);
            (0, xe.i)(Pe, ee);
            const Ne = Pe.toString();
            return Ne ? `${We.pathname}?${Ne}` : We.pathname
          }
        })]
      })
    }
  },
  10177: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => te
    });
    var Me = Ne(1373),
      qe = Ne.n(Me),
      ye = Ne(1535),
      Ye = Ne(1411);

    function te(ee) {
      let {
        item: Pe,
        className: Ne
      } = ee;
      const {
        t: Me
      } = (0, ye.D)();
      return null === Pe.renderId || Pe.previewsOutdated ? (0, Ye.jsx)("div", {
        className: qe()("ShaderPackPreviewsNotice", Ne),
        children: (0, Ye.jsx)("span", {
          children: Me(null === Pe.renderId ? "shaderPackListing:screenshotsNotGenerated" : "shaderPackListing:screenshotsNotRegenerated")
        })
      }) : null
    }
  },
  10189: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => se
    });
    var Me = Ne(1373),
      qe = Ne.n(Me),
      ye = Ne(7942),
      Ye = Ne(1535),
      te = Ne(7938),
      le = Ne(1411);

    function se(ee) {
      let {
        selected: Pe,
        onSelect: Ne,
        imageUrl: Me
      } = ee;
      const {
        t: se
      } = (0, Ye.D)();
      return (0, le.jsx)("div", {
        className: "ShaderPackViewPicker",
        children: ye.J.map((ee => {
          const ye = Me(ee);
          return (0, le.jsxs)("button", {
            type: "button",
            "aria-pressed": ee === Pe,
            className: qe()("ShaderPackViewOption", {
              Selected: ee === Pe
            }),
            onClick: () => {
              Ne(ee)
            },
            children: [null !== ye && (0, le.jsx)("img", {
              src: ye,
              alt: "",
              loading: "lazy",
              draggable: !1
            }), (0, le.jsx)("span", {
              className: "SmallTextBold",
              children: se(te.pb[ee])
            })]
          }, ee)
        }))
      })
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);