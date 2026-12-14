export const id = 161;
export const ids = [161];
export const modules = {
  9174: (pp, op, gp) => {
    gp.d(op, {
      c: () => Dp,
      d: () => ap
    });
    var Zp = gp(4861),
      Tp = gp(4031),
      zp = gp(5030),
      Op = gp(1620);

    function Dp(pp) {
      let {
        item: op
      } = pp;
      if ("giftVoucher" === op.kind) {
        const pp = (0, Zp.e)(op.pack);
        return null === pp ? null : (0, Op.jsx)("img", {
          className: "MetaInventoryItemArtPicture",
          src: pp,
          alt: "",
          draggable: !1
        })
      }
      const gp = function(pp) {
        switch (pp.kind) {
          case "xpBoost":
            return {
              kind: "xpBoost", multiplier: pp.multiplier
            };
          case "gameGold":
            return {
              kind: "gameCurrency", currency: pp.currency, amount: pp.amount
            };
          default:
            return null
        }
      }(op);
      return null === gp ? null : (0, Op.jsx)(zp.c, {
        reward: gp
      })
    }

    function ap(pp, op) {
      switch (pp.kind) {
        case "giftVoucher":
          return {
            title: (0, Tp.k)(pp.pack), detail: op("metaInventory:voucherDetail")
          };
        case "xpBoost":
          return {
            title: op("metaInventory:xpBoostTitle", {
              multiplier: pp.multiplier
            }), detail: op("metaInventory:xpBoostDetail", {
              minutes: pp.minutes
            })
          };
        case "gameGold":
          return {
            title: op(`metaInventory:goldTitle_${pp.currency}`, {
              amount: pp.amount
            }), detail: op(`metaInventory:goldArrives_${pp.currency}`)
          }
      }
    }
  },
  9158: (pp, op, gp) => {
    gp.r(op), gp.d(op, {
      default: () => cp
    });
    gp(9166);
    var Zp = gp(64),
      Tp = gp(2030),
      zp = gp(804),
      Op = gp(2611),
      Dp = gp(9170),
      ap = gp(1521),
      Bp = gp(2167),
      Ip = gp(1875),
      lp = gp(1962),
      bp = gp(2023),
      jp = gp(1954),
      qp = gp(6689),
      Cp = gp(1437),
      ip = gp(6398),
      Up = gp(1597),
      rp = gp(2153),
      dp = gp(1840),
      Vp = gp(4031),
      vp = gp(5219),
      Sp = gp(2279),
      Rp = gp(9174),
      Fp = gp(5173),
      Ap = gp(1620);

    function yp(pp) {
      let {
        item: op,
        close: gp
      } = pp;
      const {
        t: Tp
      } = (0, ap.D)(), {
        userContext: zp
      } = (0, Cp.d)(), {
        friends: Op
      } = (0, rp.m)(), Dp = (0, Zp.useMemo)((() => (0, rp.h)(Op).slice(0, 5)), [Op]), [lp, bp] = (0, Zp.useState)(""), [qp, ip] = (0, Zp.useState)(null), [dp, yp] = (0, Zp.useState)(null), sp = (0, Zp.useRef)(null), Jp = async pp => {
        const Zp = pp.trim();
        if ("" === Zp || null !== qp) return;
        ip(Zp), yp(null);
        const Op = await (0, Fp.e)(zp, op.id, Zp);
        if (ip(null), "gifted" === Op) return Bp.i.showMessage({
          translationKey: "metaInventory:gifted",
          params: {
            name: Zp
          }
        }), void gp();
        yp(Tp(`metaInventory:giftError_${Op}`))
      };
      return (0, Ap.jsxs)("div", {
        className: "PromptGenericPopup MetaInventoryGiftPopup",
        children: [(0, Ap.jsxs)("div", {
          className: "MetaInventoryGiftPopupHead",
          children: [(0, Ap.jsx)("div", {
            className: "MetaInventoryItemArt",
            children: (0, Ap.jsx)(Rp.c, {
              item: op
            })
          }), (0, Ap.jsxs)("div", {
            children: [(0, Ap.jsx)("div", {
              className: "PromptGenericPopupTitle SmallTextBold",
              children: Tp("metaInventory:giftTitle", {
                name: (0, Vp.k)(op.pack)
              })
            }), (0, Ap.jsx)("div", {
              className: "MetaInventoryItemDetail",
              children: Tp("metaInventory:giftFree")
            })]
          })]
        }), Dp.map((pp => pp.isError ? null : (0, Ap.jsx)(vp.i, {
          playerSocialPreview: pp,
          isFriend: !0,
          hideFriendBadge: !0,
          opensProfileCard: !1,
          children: (0, Ap.jsx)(jp.d, {
            disabled: null !== qp,
            loading: qp === pp.name,
            onClick: () => {
              Jp(pp.name)
            },
            children: Tp("metaInventory:gift")
          })
        }, pp.name))), (0, Ap.jsxs)("div", {
          className: "MetaInventoryGiftPopupName",
          children: [(0, Ap.jsx)(Sp.b, {
            className: "MetaInventoryGiftPopupInput",
            domRef: sp,
            placeholderText: Tp("metaInventory:giftSearch"),
            maxLength: Up.i,
            ariaLabel: Tp("metaInventory:giftSearch"),
            stopPropagation: !0,
            onValueChange: pp => {
              bp(pp)
            },
            onEnter: () => {
              Jp(lp)
            }
          }), (0, Ap.jsx)(jp.d, {
            disabled: null !== qp || "" === lp.trim(),
            loading: null !== qp && qp === lp.trim(),
            onClick: () => {
              Jp(lp)
            },
            children: Tp("metaInventory:gift")
          })]
        }), null !== dp && (0, Ap.jsxs)("div", {
          className: "MetaInventoryGiftPopupError SmallTextBold",
          children: [(0, Ap.jsx)(Ip.e, {
            name: "triangle-exclamation"
          }), " ", dp]
        })]
      })
    }
    var sp = gp(4981);

    function Jp(pp, op, gp) {
      if (null === pp.expiresAt) return op("metaInventory:noExpiry");
      if (pp.expiresAt <= gp) return op("metaInventory:expired");
      const Zp = (0, sp.c)(Math.ceil((pp.expiresAt - gp) / 6e4));
      return "blockPass" === pp.source ? op("metaInventory:expiresWithSeason", {
        time: Zp
      }) : op("metaInventory:expiresIn", {
        time: Zp
      })
    }
    var Lp = gp(9181),
      kp = gp(9190);

    function Mp(pp) {
      let {
        item: op,
        busy: gp,
        onAct: Zp
      } = pp;
      const {
        t: Tp
      } = (0, ap.D)(), zp = () => {
        Zp(op)
      };
      switch (op.kind) {
        case "xpBoost":
          return (0, Ap.jsx)(jp.m, {
            className: "MetaInventoryItemAction",
            disabled: gp,
            onClick: zp,
            children: Tp("metaInventory:use")
          });
        case "giftVoucher":
        case "gameGold":
          return (0, Ap.jsx)(jp.d, {
            className: "MetaInventoryItemAction",
            disabled: gp,
            onClick: zp,
            children: Tp("giftVoucher" === op.kind ? "metaInventory:gift" : "metaInventory:claim")
          })
      }
    }
    const np = new Set;

    function Xp(pp) {
      let {
        stack: op,
        busy: gp,
        newIds: Tp,
        onAct: zp
      } = pp;
      const {
        t: Op
      } = (0, ap.D)(), [Dp, Bp] = (0, Zp.useState)(!1), [Ip] = op.items, lp = op.items.some((pp => Tp.has(pp.id))), {
        title: bp,
        detail: qp
      } = (0, Rp.d)(Ip, Op), Cp = () => {
        Bp((pp => !pp))
      };
      return (0, Ap.jsxs)("div", {
        className: "MetaInventoryItem",
        onClick: Cp,
        children: [lp && (0, Ap.jsx)("span", {
          className: "MetaInventoryItemNew",
          children: Op("metaInventory:new")
        }), (0, Ap.jsxs)("div", {
          className: "MetaInventoryItemArt",
          children: [(0, Ap.jsx)(Rp.c, {
            item: Ip
          }), op.items.length > 1 && (0, Ap.jsxs)("span", {
            className: "MetaInventoryItemCount SmallTextBold",
            children: ["\xd7", op.items.length]
          })]
        }), (0, Ap.jsxs)("div", {
          ...(0, jp.fb)(),
          "data-pad-focusable": !0,
          "aria-expanded": Dp,
          className: "MetaInventoryItemText",
          onClick: pp => {
            pp.stopPropagation(), Cp()
          },
          children: [(0, Ap.jsx)("div", {
            className: "MetaInventoryItemTitle",
            children: bp
          }), (0, Ap.jsx)("div", {
            className: "MetaInventoryItemDetail",
            children: qp
          }), Dp && (0, Ap.jsx)("div", {
            className: "MetaInventoryItemDetail",
            children: Jp(Ip, Op, Date.now())
          })]
        }), (0, Ap.jsx)("div", {
          className: "MetaInventoryItemActionSlot",
          onClick: pp => {
            pp.stopPropagation()
          },
          children: (0, Ap.jsx)(Mp, {
            item: Ip,
            busy: gp,
            onAct: zp
          })
        })]
      })
    }

    function mp(pp) {
      let {
        boost: op
      } = pp;
      const {
        t: gp
      } = (0, ap.D)();
      return (0, Ap.jsx)("span", {
        className: "MetaInventorySectionNote",
        children: gp("metaInventory:running", {
          multiplier: op.multiplier,
          minutes: Math.max(1, Math.ceil(op.endsInMs / 6e4))
        })
      })
    }

    function Wp(pp) {
      let {
        title: op,
        stacks: gp,
        busy: Zp,
        newIds: Tp,
        onAct: zp,
        note: Op
      } = pp;
      return 0 === gp.length ? null : (0, Ap.jsxs)("section", {
        className: "MetaInventorySection",
        children: [(0, Ap.jsxs)("h2", {
          className: "MetaInventorySectionTitle SmallTextBold",
          children: [op, Op]
        }), (0, Ap.jsx)("div", {
          className: "MetaInventoryGrid",
          children: gp.map((pp => (0, Ap.jsx)(Xp, {
            stack: pp,
            busy: Zp,
            newIds: Tp,
            onAct: zp
          }, pp.key)))
        })]
      })
    }

    function cp() {
      const {
        t: pp
      } = (0, ap.D)(), op = (0, bp.useNavigatePreserveSearch)(), gp = (0, Tp.r)(), {
        userContext: Up,
        isUserContextUpdating: rp
      } = (0, Cp.d)(), Vp = (0, Fp.F)(Up), vp = (0, Fp.m)(), [Sp, Rp] = (0, Zp.useState)(!1);
      (0, Zp.useEffect)((() => {
        Op.gameBridge.send("leaveGame", {
          reloadPath: null
        }), (0, Lp.e)()
      }), [gp.key]);
      const sp = () => {
        const pp = (0, bp.getPreviousLocation)();
        null === pp || pp.startsWith("/play") ? op((0, zp.i)({
          name: Up.getPlayerName()
        })) : op(-1)
      };
      (0, qp.e)(sp);
      const Jp = (0, Fp.A)();
      (0, Zp.useEffect)((() => {
        Jp && op((0, zp.i)({
          name: Up.getPlayerName()
        }), {
          replace: !0
        })
      }), [Jp, op, Up]);
      const [Mp, Xp] = (0, Zp.useState)(null);
      (0, Zp.useEffect)((() => {
        Xp(null)
      }), [Up]), (0, Zp.useEffect)((() => {
        if (null === Vp || null !== Mp) return;
        const pp = Vp.items.filter((pp => pp.isNew));
        Xp(pp.length < Vp.items.length ? new Set(pp.map((pp => pp.id))) : np), (0, Fp.k)(Up, !0)
      }), [Vp, Mp, Up]);
      const cp = async pp => {
        if ("giftVoucher" !== pp.kind) {
          if (Rp(!0), "xpBoost" === pp.kind) {
            const op = await (0, Fp.w)(Up, pp.id);
            Bp.i.showMessage("used" === op ? {
              translationKey: "metaInventory:boostOn",
              params: {
                minutes: String(pp.minutes)
              }
            } : {
              translationKey: `metaInventory:useError_${op}`
            })
          } else {
            const op = await (0, Fp.c)(Up, pp.id);
            Bp.i.showMessage("claimed" === op ? {
              translationKey: `metaInventory:goldClaimed_${pp.currency}`,
              params: {
                amount: String(pp.amount)
              }
            } : {
              translationKey: `metaInventory:claimError_${op}`
            })
          }
          Rp(!1)
        } else ! function(pp) {
          dp.NotificationProvider.showCustomPopup({
            body: op => (0, Ap.jsx)(yp, {
              item: pp,
              close: op
            })
          })
        }(pp)
      }, Gp = pp => {
        cp(pp)
      }, wp = null === Vp ? [] : (0, kp.c)(Vp.items), Pp = function() {
        for (var pp = arguments.length, op = new Array(pp), gp = 0; gp < pp; gp++) op[gp] = arguments[gp];
        return wp.filter((pp => op.includes(pp.items[0].kind)))
      }, Hp = null === Vp && (!vp || rp), Yp = null !== Mp && void 0 !== Mp ? Mp : np;
      return (0, Ap.jsxs)("div", {
        className: "MetaInventoryPage",
        children: [(0, Ap.jsx)("div", {
          className: "MetaInventoryPageBackground",
          children: (0, Ap.jsx)("div", {
            className: "MetaInventoryPageBackgroundTexture",
            style: {
              backgroundImage: `url(${Dp})`
            }
          })
        }), (0, Ap.jsx)("div", {
          className: "MetaInventoryPageHeader",
          children: (0, Ap.jsx)(jp.b, {
            onClick: sp,
            children: pp("general:back")
          })
        }), (0, Ap.jsxs)("div", {
          className: "MetaInventoryPageBody",
          children: [(0, Ap.jsxs)("h1", {
            className: "MetaInventoryPageTitle FullyFancyText",
            children: [(0, Ap.jsx)(ip.e, {}), pp("metaInventory:title")]
          }), Hp && (0, Ap.jsx)("div", {
            className: "MetaInventoryPageMessage",
            children: (0, Ap.jsx)(lp.d, {})
          }), null === Vp && !Hp && (0, Ap.jsxs)("div", {
            className: "MetaInventoryPageMessage",
            children: [(0, Ap.jsx)(Ip.e, {
              name: "face-dizzy"
            }), (0, Ap.jsx)("div", {
              className: "MetaInventoryPageMessageText",
              children: pp("metaInventory:loadFailed")
            }), (0, Ap.jsx)(jp.d, {
              onClick: () => {
                (0, Fp.s)(Up)
              },
              children: pp("general:tryAgain")
            })]
          }), null !== Vp && 0 === wp.length && (0, Ap.jsxs)("div", {
            className: "MetaInventoryPageMessage",
            children: [(0, Ap.jsx)(ip.e, {
              className: "MetaInventoryPageEmptyIcon"
            }), (0, Ap.jsx)("div", {
              className: "MetaInventoryPageMessageText",
              children: pp("metaInventory:empty")
            }), (0, Ap.jsx)("div", {
              className: "MetaInventoryPageMessageNote",
              children: pp("metaInventory:emptyDetail")
            })]
          }), null !== Vp && (0, Ap.jsxs)("div", {
            className: "MetaInventorySections",
            children: [(0, Ap.jsx)(Wp, {
              title: pp("metaInventory:boosts"),
              stacks: Pp("xpBoost"),
              busy: Sp,
              newIds: Yp,
              onAct: Gp,
              note: null !== Vp.runningBoost && (0, Ap.jsx)(mp, {
                boost: Vp.runningBoost
              })
            }), (0, Ap.jsx)(Wp, {
              title: pp("metaInventory:toGift"),
              stacks: Pp("giftVoucher"),
              busy: Sp,
              newIds: Yp,
              onAct: Gp
            }), (0, Ap.jsx)(Wp, {
              title: pp("metaInventory:gold"),
              stacks: Pp("gameGold"),
              busy: Sp,
              newIds: Yp,
              onAct: Gp
            })]
          })]
        })]
      })
    }
  },
  9181: (pp, op, gp) => {
    gp.d(op, {
      e: () => Ip,
      g: () => Bp
    });
    var Zp = gp(64),
      Tp = gp(432),
      zp = gp(1401),
      Op = gp(1415),
      Dp = gp(1840),
      ap = gp(5173);

    function Bp() {
      const pp = (0, zp.h)();
      if (function() {
          const [pp, op] = (0, Zp.useState)((() => Dp.NotificationProvider.hasPopup()));
          return (0, Zp.useEffect)((() => {
            const pp = () => {
              op(Dp.NotificationProvider.hasPopup())
            };
            return pp(), Dp.NotificationProvider.subscribePopupChanges(pp)
          }), []), pp
        }()) return "other";
      if (0 === pp.length) return null;
      if ((0, Op.o)(pp)) return "hub";
      const op = (0, Op.t)(pp);
      return op === Tp.t.SETTINGS ? "settings" : op === Tp.t.SEASON_PASS && (0, ap.J)() ? "blockPass" : "other"
    }

    function Ip() {
      zp.b.close({
        gameState: "landingPage"
      })
    }
  },
  9190: (pp, op, gp) => {
    function Zp(pp) {
      switch (pp.kind) {
        case "giftVoucher":
          return `voucher:${pp.pack}`;
        case "xpBoost":
          return `boost:${pp.multiplier}:${pp.minutes}`;
        case "gameGold":
          return `gold:${pp.currency}:${pp.amount}`
      }
    }

    function Tp(pp) {
      const op = new Map;
      for (const Tp of pp) {
        var gp;
        const pp = Zp(Tp);
        op.set(pp, [...null !== (gp = op.get(pp)) && void 0 !== gp ? gp : [], Tp])
      }
      return [...op.entries()].map((pp => {
        let [op, gp] = pp;
        return {
          key: op,
          items: [...gp].sort(((pp, op) => {
            var gp, Zp;
            return (null !== (gp = pp.expiresAt) && void 0 !== gp ? gp : 1 / 0) - (null !== (Zp = op.expiresAt) && void 0 !== Zp ? Zp : 1 / 0) || pp.createdAt - op.createdAt
          }))
        }
      }))
    }
    gp.d(op, {
      c: () => Tp
    })
  },
  9166: () => {},
  9170: pp => {
    pp.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAQ0lEQVR4nGOws7P7D8Kmpqb/NTU1wTQymwGbAhANwwzIOmAYxQRkCXNzczBGtgrFBGQFKFZgsxtuAi67YY5HMQGbAgCIxWSBYHJzHAAAAABJRU5ErkJggg=="
  }
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);