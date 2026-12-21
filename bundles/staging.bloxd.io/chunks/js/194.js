export const id = 194;
export const ids = [194];
export const modules = {
  10059: (kk, Rk, jk) => {
    jk.r(Rk), jk.d(Rk, {
      default: () => vk
    });
    var rk = jk(76),
      Yk = jk(2044),
      Qk = jk(1383),
      wk = jk.n(Qk),
      Tk = jk(460),
      ck = jk(7891),
      yk = jk(1867),
      Uk = jk(2034),
      Ak = jk(7029),
      Ck = jk(1970),
      Ek = jk(6591),
      Gk = jk(5237),
      Lk = jk(7035),
      Dk = jk(2307),
      bk = jk(7022),
      Bk = jk(1454),
      Ik = jk(1386),
      dk = jk(2015),
      lk = jk(1543),
      Sk = jk(117),
      qk = jk(1528),
      nk = jk(1982),
      Kk = jk(446),
      ak = jk(7887),
      pk = jk(10064),
      zk = jk(1606),
      Fk = jk(1413);

    function Hk(kk) {
      let {
        pack: Rk,
        view: jk,
        favourite: rk,
        notice: Yk
      } = kk;
      const {
        width: Qk,
        height: Tk
      } = ck.y.thumb, {
        live: Ak
      } = Rk;
      return (0, Fk.jsx)("div", {
        className: "ShaderPackCard",
        children: (0, Fk.jsx)(zk.b, {
          level: 3,
          size: "medium",
          interactive: !0,
          surface: "raised",
          className: "ShaderPackCardTile",
          children: (0, Fk.jsxs)("div", {
            className: "ShaderPackCardClip",
            children: [(0, Fk.jsxs)(Uk.LinkPreserveSearch, {
              to: (0, ak.$)(Rk.packId),
              className: "ShaderPackCardLink",
              children: [Ak && (0, Fk.jsx)("img", {
                className: "ShaderPackCardImage",
                src: (0, ck.C)(lk.clientSideServerUrls.s3Url, Ak, jk, "thumb"),
                width: Qk,
                height: Tk,
                loading: "lazy",
                alt: "",
                draggable: !1
              }), Ak && (0, Fk.jsx)(pk.d, {
                item: Ak
              }), !Ak && (0, Fk.jsx)("div", {
                className: "ShaderPackCardImage ShaderPackCardImagePending",
                children: (0, Fk.jsx)(yk.e, {
                  name: "hourglass"
                })
              }), (0, Fk.jsxs)("div", {
                className: "ShaderPackCardText",
                children: [Yk && (0, Fk.jsx)("div", {
                  className: wk()("ShaderPackCardNotice", {
                    Warning: "warning" === Yk.tone
                  }),
                  children: Yk.text
                }), (0, Fk.jsx)("div", {
                  className: "ShaderPackCardName SmallTextBold",
                  children: Rk.name
                })]
              })]
            }), Ak && (0, Fk.jsxs)("div", {
              className: "ShaderPackCardStats",
              children: [(0, Fk.jsxs)("div", {
                className: "ShaderPackCardUses SmallTextBold",
                children: [(0, Fk.jsx)(yk.e, {
                  name: "download"
                }), (0, Kk.N)(Ak.downloads)]
              }), rk && (0, Fk.jsx)(Ck.x, {
                onClick: rk.onToggle,
                isLiked: !0 === rk.isFavourite,
                isLoading: null === rk.isFavourite
              })]
            })]
          })
        })
      })
    }
    var Zk = jk(10068);

    function tk(kk) {
      let {
        results: Rk,
        loading: jk,
        failed: rk,
        onRetry: Yk,
        view: Qk,
        previewView: Tk
      } = kk;
      const {
        t: ck
      } = (0, qk.D)(), yk = (0, Zk.n)(), Uk = Date.now(), Ak = null === Rk ? 0 : "owned" === Rk.kind ? Rk.packs.length : Rk.page.results.length;
      return (0, Fk.jsxs)("div", {
        className: wk()("ShaderPackBrowseResults", {
          Loading: jk && null !== Rk
        }),
        children: [jk && null === Rk && (0, Fk.jsx)("div", {
          className: "ShaderPackBrowseMessage",
          children: (0, Fk.jsx)(nk.c, {})
        }), rk && (0, Fk.jsxs)("div", {
          className: "ShaderPackBrowseMessage",
          children: [ck("shaderPackListing:loadFailed"), (0, Fk.jsx)(Ck.d, {
            onClick: Yk,
            children: ck("general:tryAgain")
          })]
        }), "listing" === (null === Rk || void 0 === Rk ? void 0 : Rk.kind) && Ak > 0 && (0, Fk.jsx)("div", {
          className: "ShaderPackBrowseGrid",
          children: Rk.page.results.map((kk => (0, Fk.jsx)(Hk, {
            pack: {
              packId: kk.packId,
              name: kk.name,
              live: kk
            },
            view: Tk,
            favourite: {
              isFavourite: yk.isFavourite(kk.packId),
              onToggle: () => {
                yk.toggle(kk.packId)
              }
            }
          }, kk.packId)))
        }), "owned" === (null === Rk || void 0 === Rk ? void 0 : Rk.kind) && Ak > 0 && (0, Fk.jsx)("div", {
          className: "ShaderPackBrowseGrid",
          children: Rk.packs.map((kk => {
            var Rk;
            return (0, Fk.jsx)(Hk, {
              pack: kk,
              view: Tk,
              notice: kk.owner ? (0, ak._)(kk.owner, !(null === (Rk = kk.live) || void 0 === Rk || !Rk.renderId), Uk, ck)[0] : void 0
            }, kk.packId)
          }))
        }), null !== Rk && 0 === Ak && (0, Fk.jsx)("div", {
          className: "ShaderPackBrowseMessage",
          children: ck(Xk(Qk))
        })]
      })
    }

    function Xk(kk) {
      return "mine" === kk.section ? "shaderPackListing:noOwnPacks" : (0, ak.C)(kk) ? "general:noResults" : "favourites" === kk.section ? "shaderPackListing:noFavourites" : "general:noResults"
    }
    var xk = jk(10078);
    const Jk = 24,
      Nk = {
        favourites: "general:favourites",
        mine: "shaderPackListing:mine"
      };

    function vk() {
      var kk, Rk, jk, Qk;
      const {
        t: nk
      } = (0, qk.D)(), Kk = (0, Uk.useNavigatePreserveSearch)(), pk = (0, Yk.v)(), {
        userContext: zk,
        isUserContextUpdating: Hk
      } = (0, Bk.d)(), [Xk, vk] = (0, Zk.k)(), [fk, ik] = (0, Zk.i)(), Vk = (0, rk.useRef)(!1), [sk, uk] = (0, Ak.n)(), Pk = (0, ak.H)(sk), [mk, hk] = (0, rk.useState)(null !== (kk = Pk.searchQuery) && void 0 !== kk ? kk : ""), gk = (0, rk.useRef)(null), {
        searchQuery: ek
      } = Pk;
      (0, rk.useEffect)((() => {
        hk(null !== ek && void 0 !== ek ? ek : ""), gk.current && (gk.current.value = null !== ek && void 0 !== ek ? ek : "")
      }), [ek]);
      const [Wk, Ok] = (0, rk.useState)(null), [Mk, kR] = (0, rk.useState)(!1), [RR, jR] = (0, rk.useState)(!1), [rR, YR] = (0, rk.useState)(0), QR = (0, rk.useRef)(0), wR = JSON.stringify(Pk), TR = (0, ak.t)();

      function cR() {
        null !== TR ? (Kk(TR), Ik.g.openPage(Tk.r.SETTINGS, {
          openSettingsCategory: "ZC"
        })) : Kk("/")
      }

      function yR(kk) {
        uk((Rk => {
          (0, ak.jb)(Rk, {
            ...Pk,
            pageNumber: 1,
            ...kk
          })
        }))
      }

      function UR() {
        const kk = mk.trim() || null;
        yR({
          searchQuery: kk,
          ...null !== kk && !Vk.current && (0, ak.x)(Pk) && {
            withFeatures: [],
            withoutFeatures: []
          }
        })
      }(0, bk.e)(cR), (0, Zk.e)(), (0, rk.useEffect)((() => {
        if (Hk) return;
        const kk = ++QR.current,
          Rk = JSON.parse(wR);
        kR(!0), jR(!1), async function(kk) {
          if ("mine" === kk.section) return {
            kind: "owned",
            packs: await dk.d.getOwnedShaderPacks(zk)
          };
          const Rk = "favourites" === kk.section,
            jk = Rk && (0, ak.x)(kk),
            rk = await dk.d.getShaderPacks(zk, {
              sort: Rk ? ak.k : kk.sort,
              features: jk ? [] : kk.withFeatures,
              withoutFeatures: jk ? [] : kk.withoutFeatures,
              searchQuery: kk.searchQuery,
              pageNumber: kk.pageNumber,
              pageSize: Jk,
              onlyFavourites: Rk,
              banned: (0, ak.A)(zk) ? (0, ak.g)(kk.banned) : void 0
            });
          return {
            kind: "listing",
            page: rk
          }
        }(Rk).then((Rk => {
          QR.current === kk && Ok(Rk)
        })).catch((Rk => {
          QR.current === kk && (console.error("Failed to get shader packs", Rk), Ok(null), jR(!0))
        })).finally((() => {
          QR.current === kk && kR(!1)
        }))
      }), [wR, zk, Hk, rR]);
      const [AR, CR] = (0, rk.useState)(null), ER = null !== (jk = null === (Qk = ("listing" === (null === Wk || void 0 === Wk ? void 0 : Wk.kind) ? Wk.page.results : (null !== (Rk = null === Wk || void 0 === Wk ? void 0 : Wk.packs) && void 0 !== Rk ? Rk : []).flatMap((kk => kk.live ? [kk.live] : [])))[0]) || void 0 === Qk ? void 0 : Qk.baselineVersion) && void 0 !== jk ? jk : null;
      (0, rk.useEffect)((() => {
        null !== ER && CR(ER)
      }), [ER]);
      const GR = "mine" === Pk.section,
        LR = (0, ak.A)(zk),
        DR = kk => {
          "explore" !== Pk.section && (kk.stopPropagation(), kk.preventDefault(), yR({
            section: "explore"
          }))
        };
      return (0, Fk.jsxs)("div", {
        className: "ShaderPackBrowse AnimFadeIn",
        children: [(0, Fk.jsx)(Ek.b, {
          onClick: cR,
          children: nk(null === TR ? "homePage:backToGames" : "shaderPackListing:backToSettings")
        }), (0, Fk.jsxs)("div", {
          className: "ShaderPackBrowseHeader",
          children: [(0, Fk.jsxs)("div", {
            className: "ShaderPackBrowseHeaderRow",
            children: [(0, Fk.jsx)("h1", {
              className: "VisuallyHidden",
              children: nk("shaderPackListing:title")
            }), (0, Fk.jsxs)("div", {
              className: "ShaderPackBrowseTabs",
              children: [(0, Fk.jsx)("div", {
                className: wk()("ShaderPackBrowseSort", {
                  Active: "explore" === Pk.section
                }),
                onMouseDownCapture: DR,
                onTouchEndCapture: DR,
                children: (0, Fk.jsx)(Gk.c, {
                  options: ck.E.map((kk => ({
                    value: kk,
                    label: nk(ak.cb[kk])
                  }))),
                  value: Pk.sort,
                  onChange: kk => {
                    yR({
                      section: "explore",
                      sort: kk.value
                    })
                  }
                })
              }), Object.keys(Nk).map((kk => (0, Fk.jsx)(Ck._, {
                active: Pk.section === kk,
                onClick: () => {
                  yR({
                    section: kk
                  })
                },
                children: nk(Nk[kk])
              }, kk)))]
            }), !GR && (0, Fk.jsx)("div", {
              className: "ShaderPackBrowseDivider"
            }), !GR && (0, Fk.jsxs)("div", {
              className: "ShaderPackBrowseSearch",
              children: [(0, Fk.jsx)("div", {
                className: "ShaderPackBrowseSearchIcon",
                children: (0, Fk.jsx)(yk.e, {
                  name: "magnifying-glass"
                })
              }), (0, Fk.jsx)(Dk.d, {
                className: "ShaderPackBrowseSearchInput",
                placeholderText: nk("shaderPackListing:searchPlaceholder"),
                maxLength: ck.T,
                defaultValue: mk,
                domRef: gk,
                onValueChange: hk,
                onEnter: UR
              }), (0, Fk.jsx)(Ck.d, {
                onClick: UR,
                children: nk("general:search")
              })]
            }), !GR && (0, Fk.jsxs)(Ck._, {
              className: wk()("ShaderPackBrowseFilterToggle", {
                Open: fk
              }),
              pressed: fk,
              onClick: () => {
                ik(!fk)
              },
              children: [nk("shaderPackListing:filter"), " ", (0, Fk.jsx)(yk.e, {
                name: fk ? "angle-up" : "angle-down"
              })]
            }), (0, Fk.jsx)("div", {
              className: "ShaderPackBrowseSpace"
            }), Sk.featureFlags.settings.canUseShaderPacks && (0, Fk.jsxs)(Ck.j, {
              onClick: () => {
                Kk(ak.ab)
              },
              children: [(0, Fk.jsx)(yk.e, {
                name: "upload"
              }), " ", nk("shaderPackListing:publish")]
            })]
          }), !GR && fk && (0, Fk.jsxs)("div", {
            className: "ShaderPackBrowseFeatures",
            children: [ak.E.map((kk => {
              const Rk = (0, ak.m)(Pk, kk),
                jk = nk(ak.R[kk]);
              return (0, Fk.jsx)(Ck._, {
                className: wk()("ShaderPackBrowseFeature", {
                  Without: "without" === Rk
                }),
                active: "with" === Rk,
                pressed: null !== Rk,
                onClick: () => {
                  Vk.current = !0, yR((0, ak.fb)(Pk, kk))
                },
                children: (0, Fk.jsxs)("span", {
                  className: "ShaderPackBrowseFeatureLabel",
                  children: [(0, Fk.jsxs)("span", {
                    className: "ShaderPackBrowseFeatureReserve",
                    children: [(0, Fk.jsx)(yk.e, {
                      name: "check"
                    }), " ", jk]
                  }), (0, Fk.jsxs)("span", {
                    children: [null !== Rk && (0, Fk.jsx)(yk.e, {
                      name: "with" === Rk ? "check" : "xmark"
                    }), " ", jk]
                  })]
                })
              }, kk)
            })), LR && (0, Fk.jsx)(Ck._, {
              className: wk()("ShaderPackBrowseFeature", {
                Without: "without" === Pk.banned
              }),
              active: "with" === Pk.banned,
              pressed: null !== Pk.banned,
              onClick: () => {
                const kk = "without" === Pk.banned && !Vk.current && (0, ak.x)(Pk);
                yR({
                  banned: (0, ak.F)(Pk.banned),
                  ...kk && {
                    withFeatures: [],
                    withoutFeatures: []
                  }
                })
              },
              children: (0, Fk.jsxs)("span", {
                className: "ShaderPackBrowseFeatureLabel",
                children: [(0, Fk.jsxs)("span", {
                  className: "ShaderPackBrowseFeatureReserve",
                  children: [(0, Fk.jsx)(yk.e, {
                    name: "check"
                  }), " BANNED"]
                }), (0, Fk.jsxs)("span", {
                  children: [null !== Pk.banned && (0, Fk.jsx)(yk.e, {
                    name: "with" === Pk.banned ? "check" : "xmark"
                  }), " BANNED"]
                })]
              })
            })]
          })]
        }), (!GR || null !== AR) && (0, Fk.jsx)("div", {
          className: "ShaderPackBrowseScenes",
          children: (0, Fk.jsx)(xk.c, {
            selected: Xk,
            onSelect: vk,
            imageUrl: kk => null === AR ? null : (0, ck.t)(lk.clientSideServerUrls.s3Url, AR, kk, "thumb")
          })
        }), (0, Fk.jsx)(tk, {
          results: Wk,
          loading: Mk,
          failed: RR,
          onRetry: () => {
            YR((kk => kk + 1))
          },
          view: Pk,
          previewView: Xk
        }), "listing" === (null === Wk || void 0 === Wk ? void 0 : Wk.kind) && (0, Fk.jsx)(Lk.e, {
          className: "ShaderPackBrowsePagination",
          page: Wk.page.pageNumber,
          totalPages: Wk.page.totalPages,
          onSetPage: kk => {
            uk((Rk => {
              (0, Ak.l)(Rk, kk)
            }))
          },
          getPageHref: function(kk) {
            const Rk = new URLSearchParams(sk);
            (0, Ak.l)(Rk, kk);
            const jk = Rk.toString();
            return jk ? `${pk.pathname}?${jk}` : pk.pathname
          }
        })]
      })
    }
  },
  10064: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => Tk
    });
    var rk = jk(1383),
      Yk = jk.n(rk),
      Qk = jk(1528),
      wk = jk(1413);

    function Tk(kk) {
      let {
        item: Rk,
        className: jk
      } = kk;
      const {
        t: rk
      } = (0, Qk.D)();
      return null === Rk.renderId || Rk.previewsOutdated ? (0, wk.jsx)("div", {
        className: Yk()("ShaderPackPreviewsNotice", jk),
        children: (0, wk.jsx)("span", {
          children: rk(null === Rk.renderId ? "shaderPackListing:screenshotsNotGenerated" : "shaderPackListing:screenshotsNotRegenerated")
        })
      }) : null
    }
  },
  10078: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => yk
    });
    var rk = jk(1383),
      Yk = jk.n(rk),
      Qk = jk(7891),
      wk = jk(1528),
      Tk = jk(7887),
      ck = jk(1413);

    function yk(kk) {
      let {
        selected: Rk,
        onSelect: jk,
        imageUrl: rk
      } = kk;
      const {
        t: yk
      } = (0, wk.D)();
      return (0, ck.jsx)("div", {
        className: "ShaderPackViewPicker",
        children: Qk.L.map((kk => {
          const Qk = rk(kk);
          return (0, ck.jsxs)("button", {
            type: "button",
            "aria-pressed": kk === Rk,
            className: Yk()("ShaderPackViewOption", {
              Selected: kk === Rk
            }),
            onClick: () => {
              jk(kk)
            },
            children: [null !== Qk && (0, ck.jsx)("img", {
              src: Qk,
              alt: "",
              loading: "lazy",
              draggable: !1
            }), (0, ck.jsx)("span", {
              className: "SmallTextBold",
              children: yk(Tk.eb[kk])
            })]
          }, kk)
        }))
      })
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);