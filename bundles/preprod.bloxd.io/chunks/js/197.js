export const id = 197;
export const ids = [197];
export const modules = {
  11100: (kk, ek, Ck) => {
    Ck.r(ek), Ck.d(ek, {
      default: () => hk
    });
    var Xk = Ck(7963),
      Sk = Ck(62),
      Tk = Ck(2092),
      wk = Ck(1363),
      ik = Ck.n(wk),
      Gk = Ck(11114),
      Vk = Ck(1917),
      Yk = Ck(2079),
      dk = Ck(7741),
      uk = Ck(2007),
      Kk = Ck(5887),
      Qk = Ck(7747),
      Jk = Ck(2391),
      Pk = Ck(7735),
      xk = Ck(1414),
      ck = Ck(2058),
      Ak = Ck(1522),
      yk = Ck(116),
      Uk = Ck(1510),
      Rk = Ck(2019),
      lk = Ck(745),
      pk = Ck(11109),
      nk = Ck(11122),
      fk = Ck(1579),
      Zk = Ck(1402);

    function ak(kk) {
      let {
        pack: ek,
        view: Ck,
        favourite: Xk,
        notice: Sk
      } = kk;
      const {
        width: Tk,
        height: wk
      } = Gk.E.thumb, {
        live: dk
      } = ek;
      return (0, Zk.jsx)("div", {
        className: "ShaderPackCard",
        children: (0, Zk.jsx)(fk.e, {
          level: 3,
          size: "medium",
          interactive: !0,
          surface: "raised",
          className: "ShaderPackCardTile",
          children: (0, Zk.jsxs)("div", {
            className: "ShaderPackCardClip",
            children: [(0, Zk.jsxs)(Yk.LinkPreserveSearch, {
              to: (0, pk.Q)(ek.packId),
              className: "ShaderPackCardLink",
              children: [dk && (0, Zk.jsx)("img", {
                className: "ShaderPackCardImage",
                src: (0, Gk.H)(Ak.clientSideServerUrls.s3Url, dk, Ck, "thumb"),
                width: Tk,
                height: wk,
                loading: "lazy",
                alt: "",
                draggable: !1
              }), dk && (0, Zk.jsx)(nk.c, {
                item: dk
              }), !dk && (0, Zk.jsx)("div", {
                className: "ShaderPackCardImage ShaderPackCardImagePending",
                children: (0, Zk.jsx)(Vk.c, {
                  name: "hourglass"
                })
              }), (0, Zk.jsxs)("div", {
                className: "ShaderPackCardText",
                children: [Sk && (0, Zk.jsx)("div", {
                  className: ik()("ShaderPackCardNotice", {
                    Warning: "warning" === Sk.tone
                  }),
                  children: Sk.text
                }), (0, Zk.jsx)("div", {
                  className: "ShaderPackCardName SmallTextBold",
                  children: ek.name
                })]
              })]
            }), dk && (0, Zk.jsxs)("div", {
              className: "ShaderPackCardStats",
              children: [(0, Zk.jsxs)("div", {
                className: "ShaderPackCardUses SmallTextBold",
                children: [(0, Zk.jsx)(Vk.c, {
                  name: "download"
                }), (0, lk.K)(dk.downloads)]
              }), Xk && (0, Zk.jsx)(uk.w, {
                onClick: Xk.onToggle,
                isLiked: !0 === Xk.isFavourite,
                isLoading: null === Xk.isFavourite
              })]
            })]
          })
        })
      })
    }
    var qk = Ck(11128);

    function bk(kk) {
      let {
        results: ek,
        loading: Ck,
        failed: Xk,
        onRetry: Sk,
        view: Tk,
        previewView: wk
      } = kk;
      const {
        t: Gk
      } = (0, Uk.D)(), Vk = (0, qk.i)(), Yk = Date.now(), dk = null === ek ? 0 : "owned" === ek.kind ? ek.packs.length : ek.page.results.length;
      return (0, Zk.jsxs)("div", {
        className: ik()("ShaderPackBrowseResults", {
          Loading: Ck && null !== ek
        }),
        children: [Ck && null === ek && (0, Zk.jsx)("div", {
          className: "ShaderPackBrowseMessage",
          children: (0, Zk.jsx)(Rk.b, {})
        }), Xk && (0, Zk.jsxs)("div", {
          className: "ShaderPackBrowseMessage",
          children: [Gk("shaderPackListing:loadFailed"), (0, Zk.jsx)(uk.d, {
            onClick: Sk,
            children: Gk("general:tryAgain")
          })]
        }), "listing" === (null === ek || void 0 === ek ? void 0 : ek.kind) && dk > 0 && (0, Zk.jsx)("div", {
          className: "ShaderPackBrowseGrid",
          children: ek.page.results.map((kk => (0, Zk.jsx)(ak, {
            pack: {
              packId: kk.packId,
              name: kk.name,
              live: kk
            },
            view: wk,
            favourite: {
              isFavourite: Vk.isFavourite(kk.packId),
              onToggle: () => {
                Vk.toggle(kk.packId)
              }
            }
          }, kk.packId)))
        }), "owned" === (null === ek || void 0 === ek ? void 0 : ek.kind) && dk > 0 && (0, Zk.jsx)("div", {
          className: "ShaderPackBrowseGrid",
          children: ek.packs.map((kk => {
            var ek;
            return (0, Zk.jsx)(ak, {
              pack: kk,
              view: wk,
              notice: kk.owner ? (0, pk.P)(kk.owner, !(null === (ek = kk.live) || void 0 === ek || !ek.renderId), Yk, Gk)[0] : void 0
            }, kk.packId)
          }))
        }), null !== ek && 0 === dk && (0, Zk.jsx)("div", {
          className: "ShaderPackBrowseMessage",
          children: Gk(rk(Tk))
        })]
      })
    }

    function rk(kk) {
      return "mine" === kk.section ? "shaderPackListing:noOwnPacks" : (0, pk.s)(kk) ? "general:noResults" : "favourites" === kk.section ? "shaderPackListing:noFavourites" : "general:noResults"
    }
    var Mk = Ck(8025),
      jk = Ck(11135);
    const Lk = 24,
      zk = {
        favourites: "general:favourites",
        mine: "shaderPackListing:mine"
      };

    function hk() {
      var kk, ek, Ck, wk;
      const {
        t: Rk
      } = (0, Uk.D)(), lk = (0, Yk.useNavigatePreserveSearch)(), nk = (0, Tk.x)(), {
        userContext: fk,
        isUserContextUpdating: ak
      } = (0, xk.b)(), [rk, hk] = (0, qk.f)(), [Dk, Ek] = (0, qk.b)(), sk = (0, Sk.useRef)(!1), [Ik, tk] = (0, dk.o)(), Wk = (0, pk.B)(Ik), [Hk, vk] = (0, Sk.useState)(null !== (kk = Wk.searchQuery) && void 0 !== kk ? kk : ""), mk = (0, Sk.useRef)(null), {
        searchQuery: Ok
      } = Wk;
      (0, Sk.useEffect)((() => {
        vk(null !== Ok && void 0 !== Ok ? Ok : ""), mk.current && (mk.current.value = null !== Ok && void 0 !== Ok ? Ok : "")
      }), [Ok]);
      const [gk, Nk] = (0, Sk.useState)(null), [Bk, Fk] = (0, Sk.useState)(!1), [ke, ee] = (0, Sk.useState)(!1), [Ce, Xe] = (0, Sk.useState)(0), Se = (0, Sk.useRef)(0), oe = JSON.stringify(Wk), {
        label: Te,
        goBack: we
      } = (0, Mk.i)();

      function ie(kk) {
        tk((ek => {
          (0, pk._)(ek, {
            ...Wk,
            pageNumber: 1,
            ...kk
          })
        }))
      }

      function Ge() {
        const kk = Hk.trim() || null;
        ie({
          searchQuery: kk,
          ...null !== kk && !sk.current && (0, pk.k)(Wk) && {
            withFeatures: [],
            withoutFeatures: []
          }
        })
      }(0, Pk.c)(we), (0, Sk.useEffect)((() => {
        if (ak) return;
        const kk = ++Se.current,
          ek = JSON.parse(oe);
        Fk(!0), ee(!1), async function(kk) {
          if ("mine" === kk.section) return {
            kind: "owned",
            packs: await ck.c.getOwnedShaderPacks(fk)
          };
          const ek = "favourites" === kk.section,
            Ck = ek && (0, pk.k)(kk),
            Xk = await ck.c.getShaderPacks(fk, {
              sort: ek ? pk.g : kk.sort,
              features: Ck ? [] : kk.withFeatures,
              withoutFeatures: Ck ? [] : kk.withoutFeatures,
              searchQuery: kk.searchQuery,
              pageNumber: kk.pageNumber,
              pageSize: Lk,
              onlyFavourites: ek,
              banned: (0, pk.o)(fk) ? (0, pk.d)(kk.banned) : void 0
            });
          return {
            kind: "listing",
            page: Xk
          }
        }(ek).then((ek => {
          Se.current === kk && Nk(ek)
        })).catch((ek => {
          Se.current === kk && (console.error("Failed to get shader packs", ek), Nk(null), ee(!0))
        })).finally((() => {
          Se.current === kk && Fk(!1)
        }))
      }), [oe, fk, ak, Ce]);
      const [Ve, Ye] = (0, Sk.useState)(null), de = null !== (Ck = null === (wk = ("listing" === (null === gk || void 0 === gk ? void 0 : gk.kind) ? gk.page.results : (null !== (ek = null === gk || void 0 === gk ? void 0 : gk.packs) && void 0 !== ek ? ek : []).flatMap((kk => kk.live ? [kk.live] : [])))[0]) || void 0 === wk ? void 0 : wk.baselineVersion) && void 0 !== Ck ? Ck : null;
      (0, Sk.useEffect)((() => {
        null !== de && Ye(de)
      }), [de]);
      const ue = "mine" === Wk.section,
        Ke = (0, pk.o)(fk),
        Qe = kk => {
          "explore" !== Wk.section && (kk.stopPropagation(), kk.preventDefault(), ie({
            section: "explore"
          }))
        };
      return (0, Zk.jsxs)("div", {
        className: ik()("ShaderPackBrowse AnimFadeIn", (0, Xk.o)()),
        children: [(0, Zk.jsx)(uk.b, {
          onClick: we,
          children: Te
        }), (0, Zk.jsxs)("div", {
          className: "ShaderPackBrowseHeader",
          children: [(0, Zk.jsxs)("div", {
            className: "ShaderPackBrowseHeaderRow",
            children: [(0, Zk.jsx)("h1", {
              className: "VisuallyHidden",
              children: Rk("shaderPackListing:title")
            }), (0, Zk.jsxs)("div", {
              className: "ShaderPackBrowseTabs",
              children: [(0, Zk.jsx)("div", {
                className: ik()("ShaderPackBrowseSort", {
                  Active: "explore" === Wk.section
                }),
                onMouseDownCapture: Qe,
                onTouchEndCapture: Qe,
                children: (0, Zk.jsx)(Kk.c, {
                  options: Gk.L.map((kk => ({
                    value: kk,
                    label: Rk(pk.U[kk])
                  }))),
                  value: Wk.sort,
                  onChange: kk => {
                    ie({
                      section: "explore",
                      sort: kk.value
                    })
                  }
                })
              }), Object.keys(zk).map((kk => (0, Zk.jsx)(uk._, {
                active: Wk.section === kk,
                onClick: () => {
                  ie({
                    section: kk
                  })
                },
                children: Rk(zk[kk])
              }, kk)))]
            }), !ue && (0, Zk.jsx)("div", {
              className: "ShaderPackBrowseDivider"
            }), !ue && (0, Zk.jsxs)("div", {
              className: "ShaderPackBrowseSearch",
              children: [(0, Zk.jsx)("div", {
                className: "ShaderPackBrowseSearchIcon",
                children: (0, Zk.jsx)(Vk.c, {
                  name: "magnifying-glass"
                })
              }), (0, Zk.jsx)(Jk.c, {
                className: "ShaderPackBrowseSearchInput",
                placeholderText: Rk("shaderPackListing:searchPlaceholder"),
                maxLength: Gk.Y,
                defaultValue: Hk,
                domRef: mk,
                onValueChange: vk,
                onEnter: Ge
              }), (0, Zk.jsx)(uk.d, {
                onClick: Ge,
                children: Rk("general:search")
              })]
            }), !ue && (0, Zk.jsxs)(uk._, {
              className: ik()("ShaderPackBrowseFilterToggle", {
                Open: Dk
              }),
              pressed: Dk,
              onClick: () => {
                Ek(!Dk)
              },
              children: [Rk("shaderPackListing:filter"), " ", (0, Zk.jsx)(Vk.c, {
                name: Dk ? "angle-up" : "angle-down"
              })]
            }), (0, Zk.jsx)("div", {
              className: "ShaderPackBrowseSpace"
            }), yk.featureFlags.settings.canUseShaderPacks && (0, Zk.jsxs)(uk.i, {
              onClick: () => {
                lk(pk.T)
              },
              children: [(0, Zk.jsx)(Vk.c, {
                name: "upload"
              }), " ", Rk("shaderPackListing:publish")]
            })]
          }), !ue && Dk && (0, Zk.jsxs)("div", {
            className: "ShaderPackBrowseFeatures",
            children: [pk.w.map((kk => {
              const ek = (0, pk.i)(Wk, kk),
                Ck = Rk(pk.E[kk]);
              return (0, Zk.jsx)(uk._, {
                className: ik()("ShaderPackBrowseFeature", {
                  Without: "without" === ek
                }),
                active: "with" === ek,
                pressed: null !== ek,
                onClick: () => {
                  sk.current = !0, ie((0, pk.W)(Wk, kk))
                },
                children: (0, Zk.jsxs)("span", {
                  className: "ShaderPackBrowseFeatureLabel",
                  children: [(0, Zk.jsxs)("span", {
                    className: "ShaderPackBrowseFeatureReserve",
                    children: [(0, Zk.jsx)(Vk.c, {
                      name: "check"
                    }), " ", Ck]
                  }), (0, Zk.jsxs)("span", {
                    children: [null !== ek && (0, Zk.jsx)(Vk.c, {
                      name: "with" === ek ? "check" : "xmark"
                    }), " ", Ck]
                  })]
                })
              }, kk)
            })), Ke && (0, Zk.jsx)(uk._, {
              className: ik()("ShaderPackBrowseFeature", {
                Without: "without" === Wk.banned
              }),
              active: "with" === Wk.banned,
              pressed: null !== Wk.banned,
              onClick: () => {
                const kk = "without" === Wk.banned && !sk.current && (0, pk.k)(Wk);
                ie({
                  banned: (0, pk.x)(Wk.banned),
                  ...kk && {
                    withFeatures: [],
                    withoutFeatures: []
                  }
                })
              },
              children: (0, Zk.jsxs)("span", {
                className: "ShaderPackBrowseFeatureLabel",
                children: [(0, Zk.jsxs)("span", {
                  className: "ShaderPackBrowseFeatureReserve",
                  children: [(0, Zk.jsx)(Vk.c, {
                    name: "check"
                  }), " BANNED"]
                }), (0, Zk.jsxs)("span", {
                  children: [null !== Wk.banned && (0, Zk.jsx)(Vk.c, {
                    name: "with" === Wk.banned ? "check" : "xmark"
                  }), " BANNED"]
                })]
              })
            })]
          })]
        }), (!ue || null !== Ve) && (0, Zk.jsx)("div", {
          className: "ShaderPackBrowseScenes",
          children: (0, Zk.jsx)(jk.e, {
            selected: rk,
            onSelect: hk,
            imageUrl: kk => null === Ve ? null : (0, Gk.y)(Ak.clientSideServerUrls.s3Url, Ve, kk, "thumb")
          })
        }), (0, Zk.jsx)(bk, {
          results: gk,
          loading: Bk,
          failed: ke,
          onRetry: () => {
            Xe((kk => kk + 1))
          },
          view: Wk,
          previewView: rk
        }), "listing" === (null === gk || void 0 === gk ? void 0 : gk.kind) && (0, Zk.jsx)(Qk.b, {
          className: "ShaderPackBrowsePagination",
          page: gk.page.pageNumber,
          totalPages: gk.page.totalPages,
          onSetPage: kk => {
            tk((ek => {
              (0, dk.k)(ek, kk)
            }))
          },
          getPageHref: function(kk) {
            const ek = new URLSearchParams(Ik);
            (0, dk.k)(ek, kk);
            const Ck = ek.toString();
            return Ck ? `${nk.pathname}?${Ck}` : nk.pathname
          }
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);