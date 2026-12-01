export const id = 149;
export const ids = [149];
export const modules = {
  7838: (rr, Lr, tr) => {
    tr.r(Lr), tr.d(Lr, {
      default: () => Jr
    });
    var pr = tr(72),
      sr = tr(1746),
      Kr = tr(1218),
      Cr = tr.n(Kr),
      br = tr(375),
      kr = tr(7848),
      Sr = tr(1554),
      Rr = tr(1735),
      Nr = tr(5704),
      yr = tr(1678),
      qr = tr(4672),
      Br = tr(5710),
      ar = tr(1920),
      er = tr(5700),
      Zr = tr(1239),
      vr = tr(26),
      wr = tr(1716),
      xr = tr(1330),
      jr = tr(107),
      gr = tr(1317),
      cr = tr(1548),
      lr = tr(1362),
      fr = tr(7840),
      ur = tr(7850),
      Hr = tr(1423);

    function Er(rr) {
      let {
        pack: Lr,
        view: tr,
        favourite: pr,
        notice: sr
      } = rr;
      const {
        width: Kr,
        height: br
      } = kr.u.thumb, {
        live: Nr
      } = Lr;
      return (0, Hr.jsx)("div", {
        className: "ShaderPackCard",
        children: (0, Hr.jsxs)("div", {
          className: "ShaderPackCardTile",
          children: [(0, Hr.jsxs)(Rr.LinkPreserveSearch, {
            to: (0, fr.Z)(Lr.packId),
            className: "ShaderPackCardLink",
            children: [Nr && (0, Hr.jsx)("img", {
              className: "ShaderPackCardImage",
              src: (0, kr.v)(xr.clientSideServerUrls.s3Url, Nr, tr, "thumb"),
              width: Kr,
              height: br,
              loading: "lazy",
              alt: "",
              draggable: !1
            }), Nr && (0, Hr.jsx)(ur.e, {
              item: Nr
            }), !Nr && (0, Hr.jsx)("div", {
              className: "ShaderPackCardImage ShaderPackCardImagePending",
              children: (0, Hr.jsx)(Sr.d, {
                name: "hourglass"
              })
            }), (0, Hr.jsxs)("div", {
              className: "ShaderPackCardText",
              children: [sr && (0, Hr.jsx)("div", {
                className: Cr()("ShaderPackCardNotice", {
                  Warning: "warning" === sr.tone
                }),
                children: sr.text
              }), (0, Hr.jsx)("div", {
                className: "ShaderPackCardName SmallTextBold",
                children: Lr.name
              })]
            })]
          }), Nr && (0, Hr.jsxs)("div", {
            className: "ShaderPackCardStats",
            children: [(0, Hr.jsxs)("div", {
              className: "ShaderPackCardUses SmallTextBold",
              children: [(0, Hr.jsx)(Sr.d, {
                name: "download"
              }), (0, lr.M)(Nr.downloads)]
            }), pr && (0, Hr.jsx)(yr.t, {
              onClick: pr.onToggle,
              isLiked: !0 === pr.isFavourite,
              isLoading: null === pr.isFavourite
            })]
          })]
        })
      })
    }
    var Yr = tr(7855);

    function Fr(rr) {
      let {
        results: Lr,
        loading: tr,
        failed: pr,
        onRetry: sr,
        view: Kr,
        previewView: br
      } = rr;
      const {
        t: kr
      } = (0, gr.z)(), Sr = (0, Yr.m)(), Rr = Date.now(), Nr = null === Lr ? 0 : "owned" === Lr.kind ? Lr.packs.length : Lr.page.results.length;
      return (0, Hr.jsxs)("div", {
        className: Cr()("ShaderPackBrowseResults", {
          Loading: tr && null !== Lr
        }),
        children: [tr && null === Lr && (0, Hr.jsx)("div", {
          className: "ShaderPackBrowseMessage",
          children: (0, Hr.jsx)(cr.e, {})
        }), pr && (0, Hr.jsxs)("div", {
          className: "ShaderPackBrowseMessage",
          children: [kr("shaderPackListing:loadFailed"), (0, Hr.jsx)(yr.d, {
            onClick: sr,
            children: kr("general:tryAgain")
          })]
        }), "listing" === (null === Lr || void 0 === Lr ? void 0 : Lr.kind) && Nr > 0 && (0, Hr.jsx)("div", {
          className: "ShaderPackBrowseGrid",
          children: Lr.page.results.map((rr => (0, Hr.jsx)(Er, {
            pack: {
              packId: rr.packId,
              name: rr.name,
              live: rr
            },
            view: br,
            favourite: {
              isFavourite: Sr.isFavourite(rr.packId),
              onToggle: () => {
                Sr.toggle(rr.packId)
              }
            }
          }, rr.packId)))
        }), "owned" === (null === Lr || void 0 === Lr ? void 0 : Lr.kind) && Nr > 0 && (0, Hr.jsx)("div", {
          className: "ShaderPackBrowseGrid",
          children: Lr.packs.map((rr => {
            var Lr;
            return (0, Hr.jsx)(Er, {
              pack: rr,
              view: br,
              notice: rr.owner ? (0, fr.V)(rr.owner, !(null === (Lr = rr.live) || void 0 === Lr || !Lr.renderId), Rr, kr)[0] : void 0
            }, rr.packId)
          }))
        }), null !== Lr && 0 === Nr && (0, Hr.jsx)("div", {
          className: "ShaderPackBrowseMessage",
          children: kr(ir(Kr))
        })]
      })
    }

    function ir(rr) {
      return "mine" === rr.section ? "shaderPackListing:noOwnPacks" : (0, fr.r)(rr) ? "general:noResults" : "favourites" === rr.section ? "shaderPackListing:noFavourites" : "general:noResults"
    }
    var nr = tr(7866);
    const Dr = 24,
      Tr = {
        favourites: "general:favourites",
        mine: "shaderPackListing:mine"
      };

    function Jr() {
      var rr, Lr, tr, Kr;
      const {
        t: cr
      } = (0, gr.z)(), lr = (0, Rr.useNavigatePreserveSearch)(), ur = (0, sr.p)(), {
        userContext: Er,
        isUserContextUpdating: ir
      } = (0, Zr.b)(), [Jr, Wr] = (0, Yr.i)(), [Pr, or] = (0, Yr.f)(), Or = (0, pr.useRef)(!1), [Ar, dr] = (0, Nr.n)(), Ir = (0, fr.B)(Ar), [Xr, Mr] = (0, pr.useState)(null !== (rr = Ir.searchQuery) && void 0 !== rr ? rr : ""), hr = (0, pr.useRef)(null), {
        searchQuery: mr
      } = Ir;
      (0, pr.useEffect)((() => {
        Mr(null !== mr && void 0 !== mr ? mr : ""), hr.current && (hr.current.value = null !== mr && void 0 !== mr ? mr : "")
      }), [mr]);
      const [Gr, Qr] = (0, pr.useState)(null), [Vr, zr] = (0, pr.useState)(!1), [Ur, rL] = (0, pr.useState)(!1), [LL, tL] = (0, pr.useState)(0), pL = (0, pr.useRef)(0), sL = JSON.stringify(Ir), KL = (0, fr.j)();

      function CL() {
        null !== KL ? (lr(KL), vr.d.set({
          openEverythingMenuName: br.o.SETTINGS,
          openSettingsCategory: "FB"
        })) : lr("/")
      }

      function bL(rr) {
        dr((Lr => {
          (0, fr.kb)(Lr, {
            ...Ir,
            pageNumber: 1,
            ...rr
          })
        }))
      }

      function kL() {
        const rr = Xr.trim() || null;
        bL({
          searchQuery: rr,
          ...null !== rr && !Or.current && (0, fr.m)(Ir) && {
            withFeatures: [],
            withoutFeatures: []
          }
        })
      }(0, er.b)(CL), (0, Yr.b)(), (0, pr.useEffect)((() => {
        if (ir) return;
        const rr = ++pL.current,
          Lr = JSON.parse(sL);
        zr(!0), rL(!1), async function(rr) {
          if ("mine" === rr.section) return {
            kind: "owned",
            packs: await wr.c.getOwnedShaderPacks(Er)
          };
          const Lr = "favourites" === rr.section,
            tr = Lr && (0, fr.m)(rr),
            pr = await wr.c.getShaderPacks(Er, {
              sort: Lr ? fr.d : rr.sort,
              features: tr ? [] : rr.withFeatures,
              withoutFeatures: tr ? [] : rr.withoutFeatures,
              searchQuery: rr.searchQuery,
              pageNumber: rr.pageNumber,
              pageSize: Dr,
              onlyFavourites: Lr,
              banned: (0, fr.p)(Er) ? (0, fr.c)(rr.banned) : void 0
            });
          return {
            kind: "listing",
            page: pr
          }
        }(Lr).then((Lr => {
          pL.current === rr && Qr(Lr)
        })).catch((Lr => {
          pL.current === rr && (console.error("Failed to get shader packs", Lr), Qr(null), rL(!0))
        })).finally((() => {
          pL.current === rr && zr(!1)
        }))
      }), [sL, Er, ir, LL]);
      const [SL, RL] = (0, pr.useState)(null), NL = null !== (tr = null === (Kr = ("listing" === (null === Gr || void 0 === Gr ? void 0 : Gr.kind) ? Gr.page.results : (null !== (Lr = null === Gr || void 0 === Gr ? void 0 : Gr.packs) && void 0 !== Lr ? Lr : []).flatMap((rr => rr.live ? [rr.live] : [])))[0]) || void 0 === Kr ? void 0 : Kr.baselineVersion) && void 0 !== tr ? tr : null;
      (0, pr.useEffect)((() => {
        null !== NL && RL(NL)
      }), [NL]);
      const yL = "mine" === Ir.section,
        qL = (0, fr.p)(Er),
        BL = rr => {
          "explore" !== Ir.section && (rr.stopPropagation(), rr.preventDefault(), bL({
            section: "explore"
          }))
        };
      return (0, Hr.jsxs)("div", {
        className: "ShaderPackBrowse AnimFadeIn",
        children: [(0, Hr.jsx)(yr.b, {
          onClick: CL,
          children: cr(null === KL ? "homePage:backToGames" : "shaderPackListing:backToSettings")
        }), (0, Hr.jsxs)("div", {
          className: "ShaderPackBrowseHeader",
          children: [(0, Hr.jsxs)("div", {
            className: "ShaderPackBrowseHeaderRow",
            children: [(0, Hr.jsx)("h1", {
              className: "VisuallyHidden",
              children: cr("shaderPackListing:title")
            }), (0, Hr.jsxs)("div", {
              className: "ShaderPackBrowseTabs",
              children: [(0, Hr.jsx)("div", {
                className: Cr()("ShaderPackBrowseSort", {
                  Active: "explore" === Ir.section
                }),
                onMouseDownCapture: BL,
                onTouchEndCapture: BL,
                children: (0, Hr.jsx)(qr.b, {
                  options: kr.y.map((rr => ({
                    value: rr,
                    label: cr(fr.$[rr])
                  }))),
                  value: Ir.sort,
                  onChange: rr => {
                    bL({
                      section: "explore",
                      sort: rr.value
                    })
                  }
                })
              }), Object.keys(Tr).map((rr => (0, Hr.jsx)(yr.I, {
                active: Ir.section === rr,
                onClick: () => {
                  bL({
                    section: rr
                  })
                },
                children: cr(Tr[rr])
              }, rr)))]
            }), !yL && (0, Hr.jsx)("div", {
              className: "ShaderPackBrowseDivider"
            }), !yL && (0, Hr.jsxs)("div", {
              className: "ShaderPackBrowseSearch",
              children: [(0, Hr.jsx)("div", {
                className: "ShaderPackBrowseSearchIcon",
                children: (0, Hr.jsx)(Sr.d, {
                  name: "magnifying-glass"
                })
              }), (0, Hr.jsx)(ar.b, {
                className: "ShaderPackBrowseSearchInput",
                placeholderText: cr("shaderPackListing:searchPlaceholder"),
                maxLength: kr.K,
                defaultValue: Xr,
                domRef: hr,
                onValueChange: Mr,
                onEnter: kL
              }), (0, Hr.jsx)(yr.d, {
                onClick: kL,
                children: cr("general:search")
              })]
            }), !yL && (0, Hr.jsxs)(yr.I, {
              className: Cr()("ShaderPackBrowseFilterToggle", {
                Open: Pr
              }),
              pressed: Pr,
              onClick: () => {
                or(!Pr)
              },
              children: [cr("shaderPackListing:filter"), " ", (0, Hr.jsx)(Sr.d, {
                name: Pr ? "angle-up" : "angle-down"
              })]
            }), (0, Hr.jsx)("div", {
              className: "ShaderPackBrowseSpace"
            }), jr.featureFlags.settings.canUseShaderPacks && (0, Hr.jsxs)(yr.j, {
              onClick: () => {
                lr(fr._)
              },
              children: [(0, Hr.jsx)(Sr.d, {
                name: "upload"
              }), " ", cr("shaderPackListing:publish")]
            })]
          }), !yL && Pr && (0, Hr.jsxs)("div", {
            className: "ShaderPackBrowseFeatures",
            children: [fr.w.map((rr => {
              const Lr = (0, fr.g)(Ir, rr),
                tr = cr(fr.I[rr]);
              return (0, Hr.jsx)(yr.I, {
                className: Cr()("ShaderPackBrowseFeature", {
                  Without: "without" === Lr
                }),
                active: "with" === Lr,
                pressed: null !== Lr,
                onClick: () => {
                  Or.current = !0, bL((0, fr.hb)(Ir, rr))
                },
                children: (0, Hr.jsxs)("span", {
                  className: "ShaderPackBrowseFeatureLabel",
                  children: [(0, Hr.jsxs)("span", {
                    className: "ShaderPackBrowseFeatureReserve",
                    children: [(0, Hr.jsx)(Sr.d, {
                      name: "check"
                    }), " ", tr]
                  }), (0, Hr.jsxs)("span", {
                    children: [null !== Lr && (0, Hr.jsx)(Sr.d, {
                      name: "with" === Lr ? "check" : "xmark"
                    }), " ", tr]
                  })]
                })
              }, rr)
            })), qL && (0, Hr.jsx)(yr.I, {
              className: Cr()("ShaderPackBrowseFeature", {
                Without: "without" === Ir.banned
              }),
              active: "with" === Ir.banned,
              pressed: null !== Ir.banned,
              onClick: () => {
                const rr = "without" === Ir.banned && !Or.current && (0, fr.m)(Ir);
                bL({
                  banned: (0, fr.A)(Ir.banned),
                  ...rr && {
                    withFeatures: [],
                    withoutFeatures: []
                  }
                })
              },
              children: (0, Hr.jsxs)("span", {
                className: "ShaderPackBrowseFeatureLabel",
                children: [(0, Hr.jsxs)("span", {
                  className: "ShaderPackBrowseFeatureReserve",
                  children: [(0, Hr.jsx)(Sr.d, {
                    name: "check"
                  }), " BANNED"]
                }), (0, Hr.jsxs)("span", {
                  children: [null !== Ir.banned && (0, Hr.jsx)(Sr.d, {
                    name: "with" === Ir.banned ? "check" : "xmark"
                  }), " BANNED"]
                })]
              })
            })]
          })]
        }), (!yL || null !== SL) && (0, Hr.jsx)("div", {
          className: "ShaderPackBrowseScenes",
          children: (0, Hr.jsx)(nr.b, {
            selected: Jr,
            onSelect: Wr,
            imageUrl: rr => null === SL ? null : (0, kr.o)(xr.clientSideServerUrls.s3Url, SL, rr, "thumb")
          })
        }), (0, Hr.jsx)(Fr, {
          results: Gr,
          loading: Vr,
          failed: Ur,
          onRetry: () => {
            tL((rr => rr + 1))
          },
          view: Ir,
          previewView: Jr
        }), "listing" === (null === Gr || void 0 === Gr ? void 0 : Gr.kind) && (0, Hr.jsx)(Br.d, {
          className: "ShaderPackBrowsePagination",
          page: Gr.page.pageNumber,
          totalPages: Gr.page.totalPages,
          onSetPage: rr => {
            dr((Lr => {
              (0, Nr.m)(Lr, rr)
            }))
          },
          getPageHref: function(rr) {
            const Lr = new URLSearchParams(Ar);
            (0, Nr.m)(Lr, rr);
            const tr = Lr.toString();
            return tr ? `${ur.pathname}?${tr}` : ur.pathname
          }
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);