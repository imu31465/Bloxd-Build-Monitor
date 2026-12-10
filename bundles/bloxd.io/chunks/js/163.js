export const id = 163;
export const ids = [163];
export const modules = {
  8775: (rr, Wr, or) => {
    or.r(Wr), or.d(Wr, {
      default: () => Gr
    });
    var mr = or(68),
      xr = or(1820),
      Vr = or(1247),
      Zr = or.n(Vr),
      dr = or(412),
      Rr = or(8783),
      gr = or(1644),
      Xr = or(1806),
      nr = or(6303),
      Sr = or(1733),
      Er = or(5452),
      Br = or(6309),
      Nr = or(2016),
      Ur = or(6299),
      zr = or(1267),
      Dr = or(20),
      pr = or(1793),
      Kr = or(1343),
      Lr = or(103),
      lr = or(1329),
      Qr = or(1743),
      Fr = or(400),
      ar = or(8778),
      Cr = or(8785),
      Ar = or(1425);

    function fr(rr) {
      let {
        pack: Wr,
        view: or,
        favourite: mr,
        notice: xr
      } = rr;
      const {
        width: Vr,
        height: dr
      } = Rr.v.thumb, {
        live: nr
      } = Wr;
      return (0, Ar.jsx)("div", {
        className: "ShaderPackCard",
        children: (0, Ar.jsxs)("div", {
          className: "ShaderPackCardTile",
          children: [(0, Ar.jsxs)(Xr.LinkPreserveSearch, {
            to: (0, ar.S)(Wr.packId),
            className: "ShaderPackCardLink",
            children: [nr && (0, Ar.jsx)("img", {
              className: "ShaderPackCardImage",
              src: (0, Rr.z)(Kr.clientSideServerUrls.s3Url, nr, or, "thumb"),
              width: Vr,
              height: dr,
              loading: "lazy",
              alt: "",
              draggable: !1
            }), nr && (0, Ar.jsx)(Cr.e, {
              item: nr
            }), !nr && (0, Ar.jsx)("div", {
              className: "ShaderPackCardImage ShaderPackCardImagePending",
              children: (0, Ar.jsx)(gr.e, {
                name: "hourglass"
              })
            }), (0, Ar.jsxs)("div", {
              className: "ShaderPackCardText",
              children: [xr && (0, Ar.jsx)("div", {
                className: Zr()("ShaderPackCardNotice", {
                  Warning: "warning" === xr.tone
                }),
                children: xr.text
              }), (0, Ar.jsx)("div", {
                className: "ShaderPackCardName SmallTextBold",
                children: Wr.name
              })]
            })]
          }), nr && (0, Ar.jsxs)("div", {
            className: "ShaderPackCardStats",
            children: [(0, Ar.jsxs)("div", {
              className: "ShaderPackCardUses SmallTextBold",
              children: [(0, Ar.jsx)(gr.e, {
                name: "download"
              }), (0, Fr.D)(nr.downloads)]
            }), mr && (0, Ar.jsx)(Sr.D, {
              onClick: mr.onToggle,
              isLiked: !0 === mr.isFavourite,
              isLoading: null === mr.isFavourite
            })]
          })]
        })
      })
    }
    var wr = or(8788);

    function Or(rr) {
      let {
        results: Wr,
        loading: or,
        failed: mr,
        onRetry: xr,
        view: Vr,
        previewView: dr
      } = rr;
      const {
        t: Rr
      } = (0, lr.v)(), gr = (0, wr.j)(), Xr = Date.now(), nr = null === Wr ? 0 : "owned" === Wr.kind ? Wr.packs.length : Wr.page.results.length;
      return (0, Ar.jsxs)("div", {
        className: Zr()("ShaderPackBrowseResults", {
          Loading: or && null !== Wr
        }),
        children: [or && null === Wr && (0, Ar.jsx)("div", {
          className: "ShaderPackBrowseMessage",
          children: (0, Ar.jsx)(Qr.d, {})
        }), mr && (0, Ar.jsxs)("div", {
          className: "ShaderPackBrowseMessage",
          children: [Rr("shaderPackListing:loadFailed"), (0, Ar.jsx)(Sr.e, {
            onClick: xr,
            children: Rr("general:tryAgain")
          })]
        }), "listing" === (null === Wr || void 0 === Wr ? void 0 : Wr.kind) && nr > 0 && (0, Ar.jsx)("div", {
          className: "ShaderPackBrowseGrid",
          children: Wr.page.results.map((rr => (0, Ar.jsx)(fr, {
            pack: {
              packId: rr.packId,
              name: rr.name,
              live: rr
            },
            view: dr,
            favourite: {
              isFavourite: gr.isFavourite(rr.packId),
              onToggle: () => {
                gr.toggle(rr.packId)
              }
            }
          }, rr.packId)))
        }), "owned" === (null === Wr || void 0 === Wr ? void 0 : Wr.kind) && nr > 0 && (0, Ar.jsx)("div", {
          className: "ShaderPackBrowseGrid",
          children: Wr.packs.map((rr => {
            var Wr;
            return (0, Ar.jsx)(fr, {
              pack: rr,
              view: dr,
              notice: rr.owner ? (0, ar.O)(rr.owner, !(null === (Wr = rr.live) || void 0 === Wr || !Wr.renderId), Xr, Rr)[0] : void 0
            }, rr.packId)
          }))
        }), null !== Wr && 0 === nr && (0, Ar.jsx)("div", {
          className: "ShaderPackBrowseMessage",
          children: Rr(kr(Vr))
        })]
      })
    }

    function kr(rr) {
      return "mine" === rr.section ? "shaderPackListing:noOwnPacks" : (0, ar.p)(rr) ? "general:noResults" : "favourites" === rr.section ? "shaderPackListing:noFavourites" : "general:noResults"
    }
    var hr = or(8797);
    const cr = 24,
      br = {
        favourites: "general:favourites",
        mine: "shaderPackListing:mine"
      };

    function Gr() {
      var rr, Wr, or, Vr;
      const {
        t: Qr
      } = (0, lr.v)(), Fr = (0, Xr.useNavigatePreserveSearch)(), Cr = (0, xr.n)(), {
        userContext: fr,
        isUserContextUpdating: kr
      } = (0, zr.d)(), [Gr, tr] = (0, wr.i)(), [er, Ir] = (0, wr.e)(), vr = (0, mr.useRef)(!1), [Mr, Jr] = (0, nr.r)(), qr = (0, ar.w)(Mr), [Hr, ur] = (0, mr.useState)(null !== (rr = qr.searchQuery) && void 0 !== rr ? rr : ""), Tr = (0, mr.useRef)(null), {
        searchQuery: Yr
      } = qr;
      (0, mr.useEffect)((() => {
        ur(null !== Yr && void 0 !== Yr ? Yr : ""), Tr.current && (Tr.current.value = null !== Yr && void 0 !== Yr ? Yr : "")
      }), [Yr]);
      const [sr, yr] = (0, mr.useState)(null), [ir, Pr] = (0, mr.useState)(!1), [jr, rW] = (0, mr.useState)(!1), [WW, oW] = (0, mr.useState)(0), mW = (0, mr.useRef)(0), xW = JSON.stringify(qr), VW = (0, ar.j)();

      function ZW() {
        null !== VW ? (Fr(VW), Dr.d.set({
          openEverythingMenuName: dr.o.SETTINGS,
          openSettingsCategory: "vS"
        })) : Fr("/")
      }

      function dW(rr) {
        Jr((Wr => {
          (0, ar.fb)(Wr, {
            ...qr,
            pageNumber: 1,
            ...rr
          })
        }))
      }

      function RW() {
        const rr = Hr.trim() || null;
        dW({
          searchQuery: rr,
          ...null !== rr && !vr.current && (0, ar.m)(qr) && {
            withFeatures: [],
            withoutFeatures: []
          }
        })
      }(0, Ur.c)(ZW), (0, wr.c)(), (0, mr.useEffect)((() => {
        if (kr) return;
        const rr = ++mW.current,
          Wr = JSON.parse(xW);
        Pr(!0), rW(!1), async function(rr) {
          if ("mine" === rr.section) return {
            kind: "owned",
            packs: await pr.e.getOwnedShaderPacks(fr)
          };
          const Wr = "favourites" === rr.section,
            or = Wr && (0, ar.m)(rr),
            mr = await pr.e.getShaderPacks(fr, {
              sort: Wr ? ar.e : rr.sort,
              features: or ? [] : rr.withFeatures,
              withoutFeatures: or ? [] : rr.withoutFeatures,
              searchQuery: rr.searchQuery,
              pageNumber: rr.pageNumber,
              pageSize: cr,
              onlyFavourites: Wr,
              banned: (0, ar.n)(fr) ? (0, ar.d)(rr.banned) : void 0
            });
          return {
            kind: "listing",
            page: mr
          }
        }(Wr).then((Wr => {
          mW.current === rr && yr(Wr)
        })).catch((Wr => {
          mW.current === rr && (console.error("Failed to get shader packs", Wr), yr(null), rW(!0))
        })).finally((() => {
          mW.current === rr && Pr(!1)
        }))
      }), [xW, fr, kr, WW]);
      const [gW, XW] = (0, mr.useState)(null), nW = null !== (or = null === (Vr = ("listing" === (null === sr || void 0 === sr ? void 0 : sr.kind) ? sr.page.results : (null !== (Wr = null === sr || void 0 === sr ? void 0 : sr.packs) && void 0 !== Wr ? Wr : []).flatMap((rr => rr.live ? [rr.live] : [])))[0]) || void 0 === Vr ? void 0 : Vr.baselineVersion) && void 0 !== or ? or : null;
      (0, mr.useEffect)((() => {
        null !== nW && XW(nW)
      }), [nW]);
      const SW = "mine" === qr.section,
        EW = (0, ar.n)(fr),
        BW = rr => {
          "explore" !== qr.section && (rr.stopPropagation(), rr.preventDefault(), dW({
            section: "explore"
          }))
        };
      return (0, Ar.jsxs)("div", {
        className: "ShaderPackBrowse AnimFadeIn",
        children: [(0, Ar.jsx)(Sr.b, {
          onClick: ZW,
          children: Qr(null === VW ? "homePage:backToGames" : "shaderPackListing:backToSettings")
        }), (0, Ar.jsxs)("div", {
          className: "ShaderPackBrowseHeader",
          children: [(0, Ar.jsxs)("div", {
            className: "ShaderPackBrowseHeaderRow",
            children: [(0, Ar.jsx)("h1", {
              className: "VisuallyHidden",
              children: Qr("shaderPackListing:title")
            }), (0, Ar.jsxs)("div", {
              className: "ShaderPackBrowseTabs",
              children: [(0, Ar.jsx)("div", {
                className: Zr()("ShaderPackBrowseSort", {
                  Active: "explore" === qr.section
                }),
                onMouseDownCapture: BW,
                onTouchEndCapture: BW,
                children: (0, Ar.jsx)(Er.e, {
                  options: Rr.C.map((rr => ({
                    value: rr,
                    label: Qr(ar.X[rr])
                  }))),
                  value: qr.sort,
                  onChange: rr => {
                    dW({
                      section: "explore",
                      sort: rr.value
                    })
                  }
                })
              }), Object.keys(br).map((rr => (0, Ar.jsx)(Sr.cb, {
                active: qr.section === rr,
                onClick: () => {
                  dW({
                    section: rr
                  })
                },
                children: Qr(br[rr])
              }, rr)))]
            }), !SW && (0, Ar.jsx)("div", {
              className: "ShaderPackBrowseDivider"
            }), !SW && (0, Ar.jsxs)("div", {
              className: "ShaderPackBrowseSearch",
              children: [(0, Ar.jsx)("div", {
                className: "ShaderPackBrowseSearchIcon",
                children: (0, Ar.jsx)(gr.e, {
                  name: "magnifying-glass"
                })
              }), (0, Ar.jsx)(Nr.e, {
                className: "ShaderPackBrowseSearchInput",
                placeholderText: Qr("shaderPackListing:searchPlaceholder"),
                maxLength: Rr.M,
                defaultValue: Hr,
                domRef: Tr,
                onValueChange: ur,
                onEnter: RW
              }), (0, Ar.jsx)(Sr.e, {
                onClick: RW,
                children: Qr("general:search")
              })]
            }), !SW && (0, Ar.jsxs)(Sr.cb, {
              className: Zr()("ShaderPackBrowseFilterToggle", {
                Open: er
              }),
              pressed: er,
              onClick: () => {
                Ir(!er)
              },
              children: [Qr("shaderPackListing:filter"), " ", (0, Ar.jsx)(gr.e, {
                name: er ? "angle-up" : "angle-down"
              })]
            }), (0, Ar.jsx)("div", {
              className: "ShaderPackBrowseSpace"
            }), Lr.featureFlags.settings.canUseShaderPacks && (0, Ar.jsxs)(Sr.n, {
              onClick: () => {
                Fr(ar.V)
              },
              children: [(0, Ar.jsx)(gr.e, {
                name: "upload"
              }), " ", Qr("shaderPackListing:publish")]
            })]
          }), !SW && er && (0, Ar.jsxs)("div", {
            className: "ShaderPackBrowseFeatures",
            children: [ar.u.map((rr => {
              const Wr = (0, ar.f)(qr, rr),
                or = Qr(ar.G[rr]);
              return (0, Ar.jsx)(Sr.cb, {
                className: Zr()("ShaderPackBrowseFeature", {
                  Without: "without" === Wr
                }),
                active: "with" === Wr,
                pressed: null !== Wr,
                onClick: () => {
                  vr.current = !0, dW((0, ar.cb)(qr, rr))
                },
                children: (0, Ar.jsxs)("span", {
                  className: "ShaderPackBrowseFeatureLabel",
                  children: [(0, Ar.jsxs)("span", {
                    className: "ShaderPackBrowseFeatureReserve",
                    children: [(0, Ar.jsx)(gr.e, {
                      name: "check"
                    }), " ", or]
                  }), (0, Ar.jsxs)("span", {
                    children: [null !== Wr && (0, Ar.jsx)(gr.e, {
                      name: "with" === Wr ? "check" : "xmark"
                    }), " ", or]
                  })]
                })
              }, rr)
            })), EW && (0, Ar.jsx)(Sr.cb, {
              className: Zr()("ShaderPackBrowseFeature", {
                Without: "without" === qr.banned
              }),
              active: "with" === qr.banned,
              pressed: null !== qr.banned,
              onClick: () => {
                const rr = "without" === qr.banned && !vr.current && (0, ar.m)(qr);
                dW({
                  banned: (0, ar.v)(qr.banned),
                  ...rr && {
                    withFeatures: [],
                    withoutFeatures: []
                  }
                })
              },
              children: (0, Ar.jsxs)("span", {
                className: "ShaderPackBrowseFeatureLabel",
                children: [(0, Ar.jsxs)("span", {
                  className: "ShaderPackBrowseFeatureReserve",
                  children: [(0, Ar.jsx)(gr.e, {
                    name: "check"
                  }), " BANNED"]
                }), (0, Ar.jsxs)("span", {
                  children: [null !== qr.banned && (0, Ar.jsx)(gr.e, {
                    name: "with" === qr.banned ? "check" : "xmark"
                  }), " BANNED"]
                })]
              })
            })]
          })]
        }), (!SW || null !== gW) && (0, Ar.jsx)("div", {
          className: "ShaderPackBrowseScenes",
          children: (0, Ar.jsx)(hr.e, {
            selected: Gr,
            onSelect: tr,
            imageUrl: rr => null === gW ? null : (0, Rr.q)(Kr.clientSideServerUrls.s3Url, gW, rr, "thumb")
          })
        }), (0, Ar.jsx)(Or, {
          results: sr,
          loading: ir,
          failed: jr,
          onRetry: () => {
            oW((rr => rr + 1))
          },
          view: qr,
          previewView: Gr
        }), "listing" === (null === sr || void 0 === sr ? void 0 : sr.kind) && (0, Ar.jsx)(Br.e, {
          className: "ShaderPackBrowsePagination",
          page: sr.page.pageNumber,
          totalPages: sr.page.totalPages,
          onSetPage: rr => {
            Jr((Wr => {
              (0, nr.o)(Wr, rr)
            }))
          },
          getPageHref: function(rr) {
            const Wr = new URLSearchParams(Mr);
            (0, nr.o)(Wr, rr);
            const or = Wr.toString();
            return or ? `${Cr.pathname}?${or}` : Cr.pathname
          }
        })]
      })
    }
  },
  8785: (rr, Wr, or) => {
    or.d(Wr, {
      e: () => dr
    });
    var mr = or(1247),
      xr = or.n(mr),
      Vr = or(1329),
      Zr = or(1425);

    function dr(rr) {
      let {
        item: Wr,
        className: or
      } = rr;
      const {
        t: mr
      } = (0, Vr.v)();
      return null === Wr.renderId || Wr.previewsOutdated ? (0, Zr.jsx)("div", {
        className: xr()("ShaderPackPreviewsNotice", or),
        children: (0, Zr.jsx)("span", {
          children: mr(null === Wr.renderId ? "shaderPackListing:screenshotsNotGenerated" : "shaderPackListing:screenshotsNotRegenerated")
        })
      }) : null
    }
  },
  8797: (rr, Wr, or) => {
    or.d(Wr, {
      e: () => gr
    });
    var mr = or(1247),
      xr = or.n(mr),
      Vr = or(8783),
      Zr = or(1329),
      dr = or(8778),
      Rr = or(1425);

    function gr(rr) {
      let {
        selected: Wr,
        onSelect: or,
        imageUrl: mr
      } = rr;
      const {
        t: gr
      } = (0, Zr.v)();
      return (0, Rr.jsx)("div", {
        className: "ShaderPackViewPicker",
        children: Vr.H.map((rr => {
          const Vr = mr(rr);
          return (0, Rr.jsxs)("button", {
            type: "button",
            "aria-pressed": rr === Wr,
            className: xr()("ShaderPackViewOption", {
              Selected: rr === Wr
            }),
            onClick: () => {
              or(rr)
            },
            children: [null !== Vr && (0, Rr.jsx)("img", {
              src: Vr,
              alt: "",
              loading: "lazy",
              draggable: !1
            }), (0, Rr.jsx)("span", {
              className: "SmallTextBold",
              children: gr(dr._[rr])
            })]
          }, rr)
        }))
      })
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);