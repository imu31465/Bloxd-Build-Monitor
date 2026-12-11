export const id = 160;
export const ids = [160];
export const modules = {
  8928: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      e: () => fx,
      f: () => cx
    });
    var Kx = Hx(4617),
      rx = Hx(3801),
      vx = Hx(3992),
      Bx = Hx(4752),
      ox = Hx(1482);

    function fx(xx) {
      let {
        item: Ex
      } = xx;
      if ("giftVoucher" === Ex.kind) {
        const xx = (0, Kx.e)(Ex.pack);
        return null === xx ? null : (0, ox.jsx)("img", {
          className: "MetaInventoryItemArtPicture",
          src: xx,
          alt: "",
          draggable: !1
        })
      }
      if ("giftDiscount" === Ex.kind) return (0, ox.jsx)(vx.f, {
        className: "MetaInventoryItemArtPicture"
      });
      const Hx = function(xx) {
        switch (xx.kind) {
          case "xpBoost":
            return {
              kind: "xpBoost", multiplier: xx.multiplier
            };
          case "gameGold":
            return {
              kind: "gameCurrency", currency: xx.currency, amount: xx.amount
            };
          default:
            return null
        }
      }(Ex);
      return null === Hx ? null : (0, ox.jsx)(Bx.d, {
        reward: Hx
      })
    }

    function cx(xx, Ex) {
      switch (xx.kind) {
        case "giftVoucher":
          return {
            title: (0, rx.h)(xx.pack), detail: Ex("metaInventory:voucherDetail")
          };
        case "xpBoost":
          return {
            title: Ex("metaInventory:xpBoostTitle", {
              multiplier: xx.multiplier
            }), detail: Ex("metaInventory:xpBoostDetail", {
              minutes: xx.minutes
            })
          };
        case "giftDiscount":
          return {
            title: Ex("metaInventory:discountTitle", {
              gems: xx.superGems
            }), detail: Ex("metaInventory:discountDetail")
          };
        case "gameGold":
          return {
            title: Ex(`metaInventory:goldTitle_${xx.currency}`, {
              amount: xx.amount
            }), detail: Ex(`metaInventory:goldArrives_${xx.currency}`)
          }
      }
    }
  },
  8913: (xx, Ex, Hx) => {
    Hx.r(Ex), Hx.d(Ex, {
      default: () => lx
    });
    Hx(8916);
    var Kx = Hx(76),
      rx = Hx(1857),
      vx = Hx(751),
      Bx = Hx(2437),
      ox = Hx(8921),
      fx = Hx(1391),
      cx = Hx(2011),
      Tx = Hx(1700),
      px = Hx(1781),
      hx = Hx(1845),
      Px = Hx(1772),
      Zx = Hx(6449),
      jx = Hx(1326),
      Yx = Hx(6127),
      Sx = Hx(1460),
      dx = Hx(2003),
      Gx = Hx(1662),
      ux = Hx(3801),
      ax = Hx(4944),
      Rx = Hx(2105),
      tx = Hx(8928),
      Ax = Hx(4902),
      bx = Hx(1482);

    function Qx(xx) {
      let {
        item: Ex,
        close: Hx
      } = xx;
      const {
        t: rx
      } = (0, fx.J)(), {
        userContext: vx
      } = (0, jx.c)(), {
        friends: Bx
      } = (0, dx.j)(), ox = (0, Kx.useMemo)((() => (0, dx.e)(Bx).slice(0, 5)), [Bx]), [px, hx] = (0, Kx.useState)(""), [Zx, Yx] = (0, Kx.useState)(null), [Gx, Qx] = (0, Kx.useState)(null), nx = (0, Kx.useRef)(null), wx = async xx => {
        const Kx = xx.trim();
        if ("" === Kx || null !== Zx) return;
        Yx(Kx), Qx(null);
        const Bx = await (0, Ax.h)(vx, Ex.id, Kx);
        if (Yx(null), "gifted" === Bx) return cx.l.showMessage({
          translationKey: "metaInventory:gifted",
          params: {
            name: Kx
          }
        }), void Hx();
        Qx(rx(`metaInventory:giftError_${Bx}`))
      };
      return (0, bx.jsxs)("div", {
        className: "PromptGenericPopup MetaInventoryGiftPopup",
        children: [(0, bx.jsxs)("div", {
          className: "MetaInventoryGiftPopupHead",
          children: [(0, bx.jsx)("div", {
            className: "MetaInventoryItemArt",
            children: (0, bx.jsx)(tx.e, {
              item: Ex
            })
          }), (0, bx.jsxs)("div", {
            children: [(0, bx.jsx)("div", {
              className: "PromptGenericPopupTitle SmallTextBold",
              children: rx("metaInventory:giftTitle", {
                name: (0, ux.h)(Ex.pack)
              })
            }), (0, bx.jsx)("div", {
              className: "MetaInventoryItemDetail",
              children: rx("metaInventory:giftFree")
            })]
          })]
        }), ox.map((xx => xx.isError ? null : (0, bx.jsx)(ax.e, {
          playerSocialPreview: xx,
          isFriend: !0,
          hideFriendBadge: !0,
          opensProfileCard: !1,
          children: (0, bx.jsx)(Px.f, {
            disabled: null !== Zx,
            loading: Zx === xx.name,
            onClick: () => {
              wx(xx.name)
            },
            children: rx("metaInventory:gift")
          })
        }, xx.name))), (0, bx.jsxs)("div", {
          className: "MetaInventoryGiftPopupName",
          children: [(0, bx.jsx)(Rx.b, {
            className: "MetaInventoryGiftPopupInput",
            domRef: nx,
            placeholderText: rx("metaInventory:giftSearch"),
            maxLength: Sx.g,
            ariaLabel: rx("metaInventory:giftSearch"),
            stopPropagation: !0,
            onValueChange: xx => {
              hx(xx)
            },
            onEnter: () => {
              wx(px)
            }
          }), (0, bx.jsx)(Px.f, {
            disabled: null !== Zx || "" === px.trim(),
            loading: null !== Zx && Zx === px.trim(),
            onClick: () => {
              wx(px)
            },
            children: rx("metaInventory:gift")
          })]
        }), null !== Gx && (0, bx.jsxs)("div", {
          className: "MetaInventoryGiftPopupError SmallTextBold",
          children: [(0, bx.jsx)(Tx.c, {
            name: "triangle-exclamation"
          }), " ", Gx]
        })]
      })
    }
    var nx = Hx(4714);

    function wx(xx, Ex, Hx) {
      if (null === xx.expiresAt) return Ex("metaInventory:noExpiry");
      if (xx.expiresAt <= Hx) return Ex("metaInventory:expired");
      const Kx = (0, nx.c)(Math.ceil((xx.expiresAt - Hx) / 6e4));
      return "blockPass" === xx.source ? Ex("metaInventory:expiresWithSeason", {
        time: Kx
      }) : Ex("metaInventory:expiresIn", {
        time: Kx
      })
    }
    var Dx = Hx(8935),
      Fx = Hx(8939);

    function Xx(xx) {
      let {
        item: Ex,
        busy: Hx,
        onAct: Kx
      } = xx;
      const {
        t: rx
      } = (0, fx.J)(), vx = () => {
        Kx(Ex)
      };
      switch (Ex.kind) {
        case "xpBoost":
          return (0, bx.jsx)(Px.m, {
            className: "MetaInventoryItemAction",
            disabled: Hx,
            onClick: vx,
            children: rx("metaInventory:use")
          });
        case "giftVoucher":
        case "gameGold":
          return (0, bx.jsx)(Px.f, {
            className: "MetaInventoryItemAction",
            disabled: Hx,
            onClick: vx,
            children: rx("giftVoucher" === Ex.kind ? "metaInventory:gift" : "metaInventory:claim")
          });
        case "giftDiscount":
          return null
      }
    }
    const qx = new Set;

    function gx(xx) {
      let {
        stack: Ex,
        busy: Hx,
        newIds: rx,
        onAct: vx
      } = xx;
      const {
        t: Bx
      } = (0, fx.J)(), [ox, cx] = (0, Kx.useState)(!1), [Tx] = Ex.items, px = Ex.items.some((xx => rx.has(xx.id))), {
        title: hx,
        detail: Zx
      } = (0, tx.f)(Tx, Bx), jx = () => {
        cx((xx => !xx))
      };
      return (0, bx.jsxs)("div", {
        className: "MetaInventoryItem",
        onClick: jx,
        children: [px && (0, bx.jsx)("span", {
          className: "MetaInventoryItemNew",
          children: Bx("metaInventory:new")
        }), (0, bx.jsxs)("div", {
          className: "MetaInventoryItemArt",
          children: [(0, bx.jsx)(tx.e, {
            item: Tx
          }), Ex.items.length > 1 && (0, bx.jsxs)("span", {
            className: "MetaInventoryItemCount SmallTextBold",
            children: ["\xd7", Ex.items.length]
          })]
        }), (0, bx.jsxs)("div", {
          ...(0, Px.hb)(),
          "data-pad-focusable": !0,
          "aria-expanded": ox,
          className: "MetaInventoryItemText",
          onClick: xx => {
            xx.stopPropagation(), jx()
          },
          children: [(0, bx.jsx)("div", {
            className: "MetaInventoryItemTitle",
            children: hx
          }), (0, bx.jsx)("div", {
            className: "MetaInventoryItemDetail",
            children: Zx
          }), ox && (0, bx.jsx)("div", {
            className: "MetaInventoryItemDetail",
            children: wx(Tx, Bx, Date.now())
          })]
        }), "giftDiscount" !== Tx.kind && (0, bx.jsx)("div", {
          className: "MetaInventoryItemActionSlot",
          onClick: xx => {
            xx.stopPropagation()
          },
          children: (0, bx.jsx)(Xx, {
            item: Tx,
            busy: Hx,
            onAct: vx
          })
        })]
      })
    }

    function Vx(xx) {
      let {
        boost: Ex
      } = xx;
      const {
        t: Hx
      } = (0, fx.J)();
      return (0, bx.jsx)("span", {
        className: "MetaInventorySectionNote",
        children: Hx("metaInventory:running", {
          multiplier: Ex.multiplier,
          minutes: Math.max(1, Math.ceil(Ex.endsInMs / 6e4))
        })
      })
    }

    function Ix(xx) {
      let {
        title: Ex,
        stacks: Hx,
        busy: Kx,
        newIds: rx,
        onAct: vx,
        note: Bx
      } = xx;
      return 0 === Hx.length ? null : (0, bx.jsxs)("section", {
        className: "MetaInventorySection",
        children: [(0, bx.jsxs)("h2", {
          className: "MetaInventorySectionTitle SmallTextBold",
          children: [Ex, Bx]
        }), (0, bx.jsx)("div", {
          className: "MetaInventoryGrid",
          children: Hx.map((xx => (0, bx.jsx)(gx, {
            stack: xx,
            busy: Kx,
            newIds: rx,
            onAct: vx
          }, xx.key)))
        })]
      })
    }

    function lx() {
      const {
        t: xx
      } = (0, fx.J)(), Ex = (0, hx.useNavigatePreserveSearch)(), Hx = (0, rx.r)(), {
        userContext: Sx,
        isUserContextUpdating: dx
      } = (0, jx.c)(), ux = (0, Ax.x)(Sx), ax = (0, Ax.m)(), [Rx, tx] = (0, Kx.useState)(!1);
      (0, Kx.useEffect)((() => {
        Bx.gameBridge.send("leaveGame", {
          reloadPath: null
        }), (0, Dx.c)()
      }), [Hx.key]);
      const nx = () => {
        const xx = (0, hx.getPreviousLocation)();
        null === xx || xx.startsWith("/play") ? Ex((0, vx.h)({
          name: Sx.getPlayerName()
        })) : Ex(-1)
      };
      (0, Zx.e)(nx);
      const wx = (0, Ax.s)();
      (0, Kx.useEffect)((() => {
        wx && Ex((0, vx.h)({
          name: Sx.getPlayerName()
        }), {
          replace: !0
        })
      }), [wx, Ex, Sx]);
      const [Xx, gx] = (0, Kx.useState)(null);
      (0, Kx.useEffect)((() => {
        gx(null)
      }), [Sx]), (0, Kx.useEffect)((() => {
        if (null === ux || null !== Xx) return;
        const xx = ux.items.filter((xx => xx.isNew));
        gx(xx.length < ux.items.length ? new Set(xx.map((xx => xx.id))) : qx), (0, Ax.k)(Sx, !0)
      }), [ux, Xx, Sx]);
      const lx = async xx => {
        if ("giftVoucher" !== xx.kind) {
          if ("giftDiscount" !== xx.kind) {
            if (tx(!0), "xpBoost" === xx.kind) {
              const Ex = await (0, Ax.p)(Sx, xx.id);
              cx.l.showMessage("used" === Ex ? {
                translationKey: "metaInventory:boostOn",
                params: {
                  minutes: String(xx.minutes)
                }
              } : {
                translationKey: `metaInventory:useError_${Ex}`
              })
            } else {
              const Ex = await (0, Ax.d)(Sx, xx.id);
              cx.l.showMessage("claimed" === Ex ? {
                translationKey: `metaInventory:goldClaimed_${xx.currency}`,
                params: {
                  amount: String(xx.amount)
                }
              } : {
                translationKey: `metaInventory:claimError_${Ex}`
              })
            }
            tx(!1)
          }
        } else ! function(xx) {
          Gx.NotificationProvider.showCustomPopup({
            body: Ex => (0, bx.jsx)(Qx, {
              item: xx,
              close: Ex
            })
          })
        }(xx)
      }, yx = xx => {
        lx(xx)
      }, Ux = null === ux ? [] : (0, Fx.d)(ux.items), kx = function() {
        for (var xx = arguments.length, Ex = new Array(xx), Hx = 0; Hx < xx; Hx++) Ex[Hx] = arguments[Hx];
        return Ux.filter((xx => Ex.includes(xx.items[0].kind)))
      }, Mx = null === ux && (!ax || dx), Jx = null !== Xx && void 0 !== Xx ? Xx : qx;
      return (0, bx.jsxs)("div", {
        className: "MetaInventoryPage",
        children: [(0, bx.jsx)("div", {
          className: "MetaInventoryPageBackground",
          children: (0, bx.jsx)("div", {
            className: "MetaInventoryPageBackgroundTexture",
            style: {
              backgroundImage: `url(${ox})`
            }
          })
        }), (0, bx.jsx)("div", {
          className: "MetaInventoryPageHeader",
          children: (0, bx.jsx)(Px.c, {
            onClick: nx,
            children: xx("general:back")
          })
        }), (0, bx.jsxs)("div", {
          className: "MetaInventoryPageBody",
          children: [(0, bx.jsxs)("h1", {
            className: "MetaInventoryPageTitle FullyFancyText",
            children: [(0, bx.jsx)(Yx.e, {}), xx("metaInventory:title")]
          }), Mx && (0, bx.jsx)("div", {
            className: "MetaInventoryPageMessage",
            children: (0, bx.jsx)(px.d, {})
          }), null === ux && !Mx && (0, bx.jsxs)("div", {
            className: "MetaInventoryPageMessage",
            children: [(0, bx.jsx)(Tx.c, {
              name: "face-dizzy"
            }), (0, bx.jsx)("div", {
              className: "MetaInventoryPageMessageText",
              children: xx("metaInventory:loadFailed")
            }), (0, bx.jsx)(Px.f, {
              onClick: () => {
                (0, Ax.n)(Sx)
              },
              children: xx("general:tryAgain")
            })]
          }), null !== ux && 0 === Ux.length && (0, bx.jsxs)("div", {
            className: "MetaInventoryPageMessage",
            children: [(0, bx.jsx)(Yx.e, {
              className: "MetaInventoryPageEmptyIcon"
            }), (0, bx.jsx)("div", {
              className: "MetaInventoryPageMessageText",
              children: xx("metaInventory:empty")
            }), (0, bx.jsx)("div", {
              className: "MetaInventoryPageMessageNote",
              children: xx("metaInventory:emptyDetail")
            })]
          }), null !== ux && (0, bx.jsxs)("div", {
            className: "MetaInventorySections",
            children: [(0, bx.jsx)(Ix, {
              title: xx("metaInventory:boosts"),
              stacks: kx("xpBoost"),
              busy: Rx,
              newIds: Jx,
              onAct: yx,
              note: null !== ux.runningBoost && (0, bx.jsx)(Vx, {
                boost: ux.runningBoost
              })
            }), (0, bx.jsx)(Ix, {
              title: xx("metaInventory:toGift"),
              stacks: kx("giftVoucher", "giftDiscount"),
              busy: Rx,
              newIds: Jx,
              onAct: yx
            }), (0, bx.jsx)(Ix, {
              title: xx("metaInventory:gold"),
              stacks: kx("gameGold"),
              busy: Rx,
              newIds: Jx,
              onAct: yx
            })]
          })]
        })]
      })
    }
  },
  8935: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      c: () => Bx,
      g: () => vx
    });
    var Kx = Hx(452),
      rx = Hx(25);

    function vx() {
      const {
        openEverythingMenuName: xx
      } = (0, rx.j)(["openEverythingMenuName"]), Ex = xx === Kx.l.SETTINGS;
      return {
        settingsOpen: Ex,
        otherMenuOpen: null !== xx && !Ex
      }
    }

    function Bx() {
      rx.d.set({
        gameState: "landingPage",
        openEverythingMenuName: null,
        openInGameMenuName: null
      })
    }
  },
  8939: (xx, Ex, Hx) => {
    function Kx(xx) {
      switch (xx.kind) {
        case "giftVoucher":
          return `voucher:${xx.pack}`;
        case "xpBoost":
          return `boost:${xx.multiplier}:${xx.minutes}`;
        case "giftDiscount":
          return `discount:${xx.superGems}`;
        case "gameGold":
          return `gold:${xx.currency}:${xx.amount}`
      }
    }

    function rx(xx) {
      const Ex = new Map;
      for (const rx of xx) {
        var Hx;
        const xx = Kx(rx);
        Ex.set(xx, [...null !== (Hx = Ex.get(xx)) && void 0 !== Hx ? Hx : [], rx])
      }
      return [...Ex.entries()].map((xx => {
        let [Ex, Hx] = xx;
        return {
          key: Ex,
          items: [...Hx].sort(((xx, Ex) => {
            var Hx, Kx;
            return (null !== (Hx = xx.expiresAt) && void 0 !== Hx ? Hx : 1 / 0) - (null !== (Kx = Ex.expiresAt) && void 0 !== Kx ? Kx : 1 / 0) || xx.createdAt - Ex.createdAt
          }))
        }
      }))
    }
    Hx.d(Ex, {
      d: () => rx
    })
  },
  8916: () => {},
  8921: xx => {
    xx.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAQ0lEQVR4nGOws7P7D8Kmpqb/NTU1wTQymwGbAhANwwzIOmAYxQRkCXNzczBGtgrFBGQFKFZgsxtuAi67YY5HMQGbAgCIxWSBYHJzHAAAAABJRU5ErkJggg=="
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);