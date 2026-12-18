export const id = 182;
export const ids = [182];
export const modules = {
  10018: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => te,
      f: () => le
    });
    var Me = Ne(4996),
      qe = Ne(4036),
      ye = Ne(5174),
      Ye = Ne(1411);

    function te(ee) {
      let {
        item: Pe
      } = ee;
      if ("giftVoucher" === Pe.kind) {
        const ee = (0, Me.c)(Pe.pack);
        return null === ee ? null : (0, Ye.jsx)("img", {
          className: "MetaInventoryItemArtPicture",
          src: ee,
          alt: "",
          draggable: !1
        })
      }
      const Ne = function(ee) {
        switch (ee.kind) {
          case "xpBoost":
            return {
              kind: "xpBoost", multiplier: ee.multiplier
            };
          case "gameGold":
            return {
              kind: "gameCurrency", currency: ee.currency, amount: ee.amount
            };
          default:
            return null
        }
      }(Pe);
      return null === Ne ? null : (0, Ye.jsx)(ye.d, {
        reward: Ne
      })
    }

    function le(ee, Pe) {
      switch (ee.kind) {
        case "giftVoucher":
          return {
            title: (0, qe.j)(ee.pack), detail: Pe("metaInventory:voucherDetail")
          };
        case "xpBoost":
          return {
            title: Pe("metaInventory:xpBoostTitle", {
              multiplier: ee.multiplier
            }), detail: Pe("metaInventory:xpBoostDetail", {
              minutes: ee.minutes
            })
          };
        case "gameGold":
          return {
            title: Pe(`metaInventory:goldTitle_${ee.currency}`, {
              amount: ee.amount
            }), detail: Pe(`metaInventory:goldArrives_${ee.currency}`)
          }
      }
    }
  },
  9992: (ee, Pe, Ne) => {
    Ne.r(Pe), Ne.d(Pe, {
      default: () => ne
    });
    Ne(9994);
    var Me = Ne(64),
      qe = Ne(783),
      ye = Ne(9998),
      Ye = Ne(1535),
      te = Ne(2225),
      le = Ne(1874),
      se = Ne(1982),
      Qe = Ne(2028),
      xe = Ne(1974),
      Re = Ne(6617),
      Le = Ne(10005),
      me = Ne(1458),
      he = Ne(6709),
      ue = Ne(1609),
      He = Ne(2212),
      Xe = Ne(1834),
      de = Ne(4036),
      Ve = Ne(5388),
      Fe = Ne(2327),
      Se = Ne(10018),
      Ze = Ne(5334),
      je = Ne(1411);

    function Ke(ee) {
      let {
        item: Pe,
        close: Ne
      } = ee;
      const {
        t: qe
      } = (0, Ye.D)(), {
        userContext: ye
      } = (0, me.d)(), {
        friends: se
      } = (0, He.q)(), Qe = (0, Me.useMemo)((() => (0, He.g)(se).slice(0, 5)), [se]), [Re, Le] = (0, Me.useState)(""), [he, Xe] = (0, Me.useState)(null), [Ke, ze] = (0, Me.useState)(null), We = (0, Me.useRef)(null), ke = async ee => {
        const Me = ee.trim();
        if ("" === Me || null !== he) return;
        Xe(Me), ze(null);
        const Ye = await (0, Ze.e)(ye, Pe.id, Me);
        if (Xe(null), "gifted" === Ye) return te.g.showMessage({
          translationKey: "metaInventory:gifted",
          params: {
            name: Me
          }
        }), void Ne();
        ze(qe(`metaInventory:giftError_${Ye}`))
      };
      return (0, je.jsxs)("div", {
        className: "PromptGenericPopup MetaInventoryGiftPopup",
        children: [(0, je.jsxs)("div", {
          className: "MetaInventoryGiftPopupHead",
          children: [(0, je.jsx)("div", {
            className: "MetaInventoryItemArt",
            children: (0, je.jsx)(Se.d, {
              item: Pe
            })
          }), (0, je.jsxs)("div", {
            children: [(0, je.jsx)("div", {
              className: "PromptGenericPopupTitle SmallTextBold",
              children: qe("metaInventory:giftTitle", {
                name: (0, de.j)(Pe.pack)
              })
            }), (0, je.jsx)("div", {
              className: "MetaInventoryItemDetail",
              children: qe("metaInventory:giftFree")
            })]
          })]
        }), Qe.map((ee => ee.isError ? null : (0, je.jsx)(Ve.i, {
          playerSocialPreview: ee,
          isFriend: !0,
          hideFriendBadge: !0,
          opensProfileCard: !1,
          children: (0, je.jsx)(xe.e, {
            disabled: null !== he,
            loading: he === ee.name,
            onClick: () => {
              ke(ee.name)
            },
            children: qe("metaInventory:gift")
          })
        }, ee.name))), (0, je.jsxs)("div", {
          className: "MetaInventoryGiftPopupName",
          children: [(0, je.jsx)(Fe.b, {
            className: "MetaInventoryGiftPopupInput",
            domRef: We,
            placeholderText: qe("metaInventory:giftSearch"),
            maxLength: ue.h,
            ariaLabel: qe("metaInventory:giftSearch"),
            stopPropagation: !0,
            onValueChange: ee => {
              Le(ee)
            },
            onEnter: () => {
              ke(Re)
            }
          }), (0, je.jsx)(xe.e, {
            disabled: null !== he || "" === Re.trim(),
            loading: null !== he && he === Re.trim(),
            onClick: () => {
              ke(Re)
            },
            children: qe("metaInventory:gift")
          })]
        }), null !== Ke && (0, je.jsxs)("div", {
          className: "MetaInventoryGiftPopupError SmallTextBold",
          children: [(0, je.jsx)(le.b, {
            name: "triangle-exclamation"
          }), " ", Ke]
        })]
      })
    }
    var ze = Ne(5113);

    function We(ee, Pe, Ne) {
      if (null === ee.expiresAt) return Pe("metaInventory:noExpiry");
      if (ee.expiresAt <= Ne) return Pe("metaInventory:expired");
      const Me = (0, ze.d)(Math.ceil((ee.expiresAt - Ne) / 6e4));
      return "blockPass" === ee.source ? Pe("metaInventory:expiresWithSeason", {
        time: Me
      }) : Pe("metaInventory:expiresIn", {
        time: Me
      })
    }
    var ke = Ne(10026);

    function De(ee) {
      let {
        item: Pe,
        busy: Ne,
        onAct: Me
      } = ee;
      const {
        t: qe
      } = (0, Ye.D)(), ye = () => {
        Me(Pe)
      };
      switch (Pe.kind) {
        case "xpBoost":
          return (0, je.jsx)(xe.m, {
            className: "MetaInventoryItemAction",
            disabled: Ne,
            onClick: ye,
            children: qe("metaInventory:use")
          });
        case "giftVoucher":
        case "gameGold":
          return (0, je.jsx)(xe.e, {
            className: "MetaInventoryItemAction",
            disabled: Ne,
            onClick: ye,
            children: qe("giftVoucher" === Pe.kind ? "metaInventory:gift" : "metaInventory:claim")
          })
      }
    }
    const Je = new Set;

    function ve(ee) {
      let {
        stack: Pe,
        busy: Ne,
        newIds: qe,
        onAct: ye
      } = ee;
      const {
        t: te
      } = (0, Ye.D)(), [le, se] = (0, Me.useState)(!1), [Qe] = Pe.items, Re = Pe.items.some((ee => qe.has(ee.id))), {
        title: Le,
        detail: me
      } = (0, Se.f)(Qe, te), he = () => {
        se((ee => !ee))
      };
      return (0, je.jsxs)("div", {
        className: "MetaInventoryItem",
        onClick: he,
        children: [Re && (0, je.jsx)("span", {
          className: "MetaInventoryItemNew",
          children: te("metaInventory:new")
        }), (0, je.jsxs)("div", {
          className: "MetaInventoryItemArt",
          children: [(0, je.jsx)(Se.d, {
            item: Qe
          }), Pe.items.length > 1 && (0, je.jsxs)("span", {
            className: "MetaInventoryItemCount SmallTextBold",
            children: ["\xd7", Pe.items.length]
          })]
        }), (0, je.jsxs)("div", {
          ...(0, xe.jb)(),
          "data-pad-focusable": !0,
          "aria-expanded": le,
          className: "MetaInventoryItemText",
          onClick: ee => {
            ee.stopPropagation(), he()
          },
          children: [(0, je.jsx)("div", {
            className: "MetaInventoryItemTitle",
            children: Le
          }), (0, je.jsx)("div", {
            className: "MetaInventoryItemDetail",
            children: me
          }), le && (0, je.jsx)("div", {
            className: "MetaInventoryItemDetail",
            children: We(Qe, te, Date.now())
          })]
        }), (0, je.jsx)("div", {
          className: "MetaInventoryItemActionSlot",
          onClick: ee => {
            ee.stopPropagation()
          },
          children: (0, je.jsx)(De, {
            item: Qe,
            busy: Ne,
            onAct: ye
          })
        })]
      })
    }

    function pe(ee) {
      let {
        boost: Pe
      } = ee;
      const {
        t: Ne
      } = (0, Ye.D)();
      return (0, je.jsx)("span", {
        className: "MetaInventorySectionNote",
        children: Ne("metaInventory:running", {
          multiplier: Pe.multiplier,
          minutes: Math.max(1, Math.ceil(Pe.endsInMs / 6e4))
        })
      })
    }

    function Ae(ee) {
      let {
        title: Pe,
        stacks: Ne,
        busy: Me,
        newIds: qe,
        onAct: ye,
        note: Ye
      } = ee;
      return 0 === Ne.length ? null : (0, je.jsxs)("section", {
        className: "MetaInventorySection",
        children: [(0, je.jsxs)("h2", {
          className: "MetaInventorySectionTitle SmallTextBold",
          children: [Pe, Ye]
        }), (0, je.jsx)("div", {
          className: "MetaInventoryGrid",
          children: Ne.map((ee => (0, je.jsx)(ve, {
            stack: ee,
            busy: Me,
            newIds: qe,
            onAct: ye
          }, ee.key)))
        })]
      })
    }

    function ne() {
      const {
        t: ee
      } = (0, Ye.D)(), Pe = (0, Qe.useNavigatePreserveSearch)(), {
        userContext: Ne,
        isUserContextUpdating: ue
      } = (0, me.d)(), He = (0, Ze.A)(Ne), de = (0, Ze.n)(), [Ve, Fe] = (0, Me.useState)(!1), Se = (0, Le.b)(), ze = (0, Ze.w)();
      (0, Me.useEffect)((() => {
        ze && Pe((0, qe.j)({
          name: Ne.getPlayerName()
        }), {
          replace: !0
        })
      }), [ze, Pe, Ne]);
      const [We, De] = (0, Me.useState)(null);
      (0, Me.useEffect)((() => {
        De(null)
      }), [Ne]), (0, Me.useEffect)((() => {
        if (null === He || null !== We) return;
        const ee = He.items.filter((ee => ee.isNew));
        De(ee.length < He.items.length ? new Set(ee.map((ee => ee.id))) : Je), (0, Ze.l)(Ne, !0)
      }), [He, We, Ne]);
      const ve = async ee => {
        if ("giftVoucher" !== ee.kind) {
          if (Fe(!0), "xpBoost" === ee.kind) {
            const Pe = await (0, Ze.u)(Ne, ee.id);
            te.g.showMessage("used" === Pe ? {
              translationKey: "metaInventory:boostOn",
              params: {
                minutes: String(ee.minutes)
              }
            } : {
              translationKey: `metaInventory:useError_${Pe}`
            })
          } else {
            const Pe = await (0, Ze.c)(Ne, ee.id);
            te.g.showMessage("claimed" === Pe ? {
              translationKey: `metaInventory:goldClaimed_${ee.currency}`,
              params: {
                amount: String(ee.amount)
              }
            } : {
              translationKey: `metaInventory:claimError_${Pe}`
            })
          }
          Fe(!1)
        } else ! function(ee) {
          Xe.NotificationProvider.showCustomPopup({
            body: Pe => (0, je.jsx)(Ke, {
              item: ee,
              close: Pe
            })
          })
        }(ee)
      }, ne = ee => {
        ve(ee)
      }, Ue = null === He ? [] : (0, ke.d)(He.items), we = function() {
        for (var ee = arguments.length, Pe = new Array(ee), Ne = 0; Ne < ee; Ne++) Pe[Ne] = arguments[Ne];
        return Ue.filter((ee => Pe.includes(ee.items[0].kind)))
      }, Ee = null === He && (!de || ue), Te = null !== We && void 0 !== We ? We : Je;
      return (0, je.jsxs)("div", {
        className: "MetaInventoryPage",
        children: [(0, je.jsx)("div", {
          className: "MetaInventoryPageBackground",
          children: (0, je.jsx)("div", {
            className: "MetaInventoryPageBackgroundTexture",
            style: {
              backgroundImage: `url(${ye})`
            }
          })
        }), (0, je.jsx)("div", {
          className: "MetaInventoryPageHeader",
          children: (0, je.jsx)(Re.b, {
            onClick: Se,
            children: ee("general:back")
          })
        }), (0, je.jsxs)("div", {
          className: "MetaInventoryPageBody",
          children: [(0, je.jsxs)("h1", {
            className: "MetaInventoryPageTitle FullyFancyText",
            children: [(0, je.jsx)(he.c, {}), ee("metaInventory:title")]
          }), Ee && (0, je.jsx)("div", {
            className: "MetaInventoryPageMessage",
            children: (0, je.jsx)(se.b, {})
          }), null === He && !Ee && (0, je.jsxs)("div", {
            className: "MetaInventoryPageMessage",
            children: [(0, je.jsx)(le.b, {
              name: "face-dizzy"
            }), (0, je.jsx)("div", {
              className: "MetaInventoryPageMessageText",
              children: ee("metaInventory:loadFailed")
            }), (0, je.jsx)(xe.e, {
              onClick: () => {
                (0, Ze.r)(Ne)
              },
              children: ee("general:tryAgain")
            })]
          }), null !== He && 0 === Ue.length && (0, je.jsxs)("div", {
            className: "MetaInventoryPageMessage",
            children: [(0, je.jsx)(he.c, {
              className: "MetaInventoryPageEmptyIcon"
            }), (0, je.jsx)("div", {
              className: "MetaInventoryPageMessageText",
              children: ee("metaInventory:empty")
            }), (0, je.jsx)("div", {
              className: "MetaInventoryPageMessageNote",
              children: ee("metaInventory:emptyDetail")
            })]
          }), null !== He && (0, je.jsxs)("div", {
            className: "MetaInventorySections",
            children: [(0, je.jsx)(Ae, {
              title: ee("metaInventory:boosts"),
              stacks: we("xpBoost"),
              busy: Ve,
              newIds: Te,
              onAct: ne,
              note: null !== He.runningBoost && (0, je.jsx)(pe, {
                boost: He.runningBoost
              })
            }), (0, je.jsx)(Ae, {
              title: ee("metaInventory:toGift"),
              stacks: we("giftVoucher"),
              busy: Ve,
              newIds: Te,
              onAct: ne
            }), (0, je.jsx)(Ae, {
              title: ee("metaInventory:gold"),
              stacks: we("gameGold"),
              busy: Ve,
              newIds: Te,
              onAct: ne
            })]
          })]
        })]
      })
    }
  },
  10026: (ee, Pe, Ne) => {
    function Me(ee) {
      switch (ee.kind) {
        case "giftVoucher":
          return `voucher:${ee.pack}`;
        case "xpBoost":
          return `boost:${ee.multiplier}:${ee.minutes}`;
        case "gameGold":
          return `gold:${ee.currency}:${ee.amount}`
      }
    }

    function qe(ee) {
      const Pe = new Map;
      for (const qe of ee) {
        var Ne;
        const ee = Me(qe);
        Pe.set(ee, [...null !== (Ne = Pe.get(ee)) && void 0 !== Ne ? Ne : [], qe])
      }
      return [...Pe.entries()].map((ee => {
        let [Pe, Ne] = ee;
        return {
          key: Pe,
          items: [...Ne].sort(((ee, Pe) => {
            var Ne, Me;
            return (null !== (Ne = ee.expiresAt) && void 0 !== Ne ? Ne : 1 / 0) - (null !== (Me = Pe.expiresAt) && void 0 !== Me ? Me : 1 / 0) || ee.createdAt - Pe.createdAt
          }))
        }
      }))
    }
    Ne.d(Pe, {
      d: () => qe
    })
  },
  10010: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => te
    });
    var Me = Ne(64),
      qe = Ne(2034),
      ye = Ne(2640),
      Ye = Ne(1381);

    function te() {
      const ee = (0, qe.s)();
      (0, Me.useEffect)((() => {
        ye.gameBridge.send("leaveGame", {
          reloadPath: null
        }), Ye.h.close({
          gameState: "landingPage"
        })
      }), [ee.key])
    }
  },
  10005: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      b: () => le
    });
    var Me = Ne(783),
      qe = Ne(2028),
      ye = Ne(7061),
      Ye = Ne(10010),
      te = Ne(1458);

    function le() {
      let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
      const Pe = (0, qe.useNavigatePreserveSearch)(),
        {
          userContext: Ne
        } = (0, te.d)();
      (0, Ye.e)();
      const le = () => {
        const ye = (0, qe.getPreviousLocation)();
        null !== ee ? Pe(ye === ee ? -1 : ee) : null === ye || ye.startsWith("/play") ? Pe((0, Me.j)({
          name: Ne.getPlayerName()
        })) : Pe(-1)
      };
      return (0, ye.c)(le), le
    }
  },
  9994: () => {},
  9998: ee => {
    ee.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAQ0lEQVR4nGOws7P7D8Kmpqb/NTU1wTQymwGbAhANwwzIOmAYxQRkCXNzczBGtgrFBGQFKFZgsxtuAi67YY5HMQGbAgCIxWSBYHJzHAAAAABJRU5ErkJggg=="
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);