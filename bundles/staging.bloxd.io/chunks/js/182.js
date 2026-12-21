export const id = 182;
export const ids = [182];
export const modules = {
  9919: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => Tk,
      f: () => ck
    });
    var rk = jk(5e3),
      Yk = jk(4070),
      Qk = jk(5147),
      wk = jk(1413);

    function Tk(kk) {
      let {
        item: Rk
      } = kk;
      if ("giftVoucher" === Rk.kind) {
        const kk = (0, rk.c)(Rk.pack);
        return null === kk ? null : (0, wk.jsx)("img", {
          className: "MetaInventoryItemArtPicture",
          src: kk,
          alt: "",
          draggable: !1
        })
      }
      const jk = function(kk) {
        switch (kk.kind) {
          case "xpBoost":
            return {
              kind: "xpBoost", multiplier: kk.multiplier
            };
          case "gameGold":
            return {
              kind: "gameCurrency", currency: kk.currency, amount: kk.amount
            };
          default:
            return null
        }
      }(Rk);
      return null === jk ? null : (0, wk.jsx)(Qk.b, {
        reward: jk
      })
    }

    function ck(kk, Rk) {
      switch (kk.kind) {
        case "giftVoucher":
          return {
            title: (0, Yk.e)(kk.pack), detail: Rk("metaInventory:voucherDetail")
          };
        case "xpBoost":
          return {
            title: Rk("metaInventory:xpBoostTitle", {
              multiplier: kk.multiplier
            }), detail: Rk("metaInventory:xpBoostDetail", {
              minutes: kk.minutes
            })
          };
        case "gameGold":
          return {
            title: Rk(`metaInventory:goldTitle_${kk.currency}`, {
              amount: kk.amount
            }), detail: Rk(`metaInventory:goldArrives_${kk.currency}`)
          }
      }
    }
  },
  9894: (kk, Rk, jk) => {
    jk.r(Rk), jk.d(Rk, {
      default: () => xk
    });
    jk(9898);
    var rk = jk(76),
      Yk = jk(787),
      Qk = jk(9901),
      wk = jk(1528),
      Tk = jk(2220),
      ck = jk(1867),
      yk = jk(1982),
      Uk = jk(2034),
      Ak = jk(1970),
      Ck = jk(6591),
      Ek = jk(9907),
      Gk = jk(1454),
      Lk = jk(6674),
      Dk = jk(1593),
      bk = jk(2205),
      Bk = jk(1828),
      Ik = jk(4070),
      dk = jk(5367),
      lk = jk(2307),
      Sk = jk(9919),
      qk = jk(5320),
      nk = jk(1413);

    function Kk(kk) {
      let {
        item: Rk,
        close: jk
      } = kk;
      const {
        t: Yk
      } = (0, wk.D)(), {
        userContext: Qk
      } = (0, Gk.d)(), {
        friends: yk
      } = (0, bk.k)(), Uk = (0, rk.useMemo)((() => (0, bk.e)(yk).slice(0, 5)), [yk]), [Ck, Ek] = (0, rk.useState)(""), [Lk, Bk] = (0, rk.useState)(null), [Kk, ak] = (0, rk.useState)(null), pk = (0, rk.useRef)(null), zk = async kk => {
        const rk = kk.trim();
        if ("" === rk || null !== Lk) return;
        Bk(rk), ak(null);
        const wk = await (0, qk.f)(Qk, Rk.id, rk);
        if (Bk(null), "gifted" === wk) return Tk.e.showMessage({
          translationKey: "metaInventory:gifted",
          params: {
            name: rk
          }
        }), void jk();
        ak(Yk(`metaInventory:giftError_${wk}`))
      };
      return (0, nk.jsxs)("div", {
        className: "PromptGenericPopup MetaInventoryGiftPopup",
        children: [(0, nk.jsxs)("div", {
          className: "MetaInventoryGiftPopupHead",
          children: [(0, nk.jsx)("div", {
            className: "MetaInventoryItemArt",
            children: (0, nk.jsx)(Sk.d, {
              item: Rk
            })
          }), (0, nk.jsxs)("div", {
            children: [(0, nk.jsx)("div", {
              className: "PromptGenericPopupTitle SmallTextBold",
              children: Yk("metaInventory:giftTitle", {
                name: (0, Ik.e)(Rk.pack)
              })
            }), (0, nk.jsx)("div", {
              className: "MetaInventoryItemDetail",
              children: Yk("metaInventory:giftFree")
            })]
          })]
        }), Uk.map((kk => kk.isError ? null : (0, nk.jsx)(dk.d, {
          playerSocialPreview: kk,
          isFriend: !0,
          hideFriendBadge: !0,
          opensProfileCard: !1,
          children: (0, nk.jsx)(Ak.d, {
            disabled: null !== Lk,
            loading: Lk === kk.name,
            onClick: () => {
              zk(kk.name)
            },
            children: Yk("metaInventory:gift")
          })
        }, kk.name))), (0, nk.jsxs)("div", {
          className: "MetaInventoryGiftPopupName",
          children: [(0, nk.jsx)(lk.d, {
            className: "MetaInventoryGiftPopupInput",
            domRef: pk,
            placeholderText: Yk("metaInventory:giftSearch"),
            maxLength: Dk.i,
            ariaLabel: Yk("metaInventory:giftSearch"),
            stopPropagation: !0,
            onValueChange: kk => {
              Ek(kk)
            },
            onEnter: () => {
              zk(Ck)
            }
          }), (0, nk.jsx)(Ak.d, {
            disabled: null !== Lk || "" === Ck.trim(),
            loading: null !== Lk && Lk === Ck.trim(),
            onClick: () => {
              zk(Ck)
            },
            children: Yk("metaInventory:gift")
          })]
        }), null !== Kk && (0, nk.jsxs)("div", {
          className: "MetaInventoryGiftPopupError SmallTextBold",
          children: [(0, nk.jsx)(ck.e, {
            name: "triangle-exclamation"
          }), " ", Kk]
        })]
      })
    }
    var ak = jk(5110);

    function pk(kk, Rk, jk) {
      if (null === kk.expiresAt) return Rk("metaInventory:noExpiry");
      if (kk.expiresAt <= jk) return Rk("metaInventory:expired");
      const rk = (0, ak.b)(Math.ceil((kk.expiresAt - jk) / 6e4));
      return "blockPass" === kk.source ? Rk("metaInventory:expiresWithSeason", {
        time: rk
      }) : Rk("metaInventory:expiresIn", {
        time: rk
      })
    }
    var zk = jk(9923);

    function Fk(kk) {
      let {
        item: Rk,
        busy: jk,
        onAct: rk
      } = kk;
      const {
        t: Yk
      } = (0, wk.D)(), Qk = () => {
        rk(Rk)
      };
      switch (Rk.kind) {
        case "xpBoost":
          return (0, nk.jsx)(Ak.j, {
            className: "MetaInventoryItemAction",
            disabled: jk,
            onClick: Qk,
            children: Yk("metaInventory:use")
          });
        case "giftVoucher":
        case "gameGold":
          return (0, nk.jsx)(Ak.d, {
            className: "MetaInventoryItemAction",
            disabled: jk,
            onClick: Qk,
            children: Yk("giftVoucher" === Rk.kind ? "metaInventory:gift" : "metaInventory:claim")
          })
      }
    }
    const Hk = new Set;

    function Zk(kk) {
      let {
        stack: Rk,
        busy: jk,
        newIds: Yk,
        onAct: Qk
      } = kk;
      const {
        t: Tk
      } = (0, wk.D)(), [ck, yk] = (0, rk.useState)(!1), [Uk] = Rk.items, Ck = Rk.items.some((kk => Yk.has(kk.id))), {
        title: Ek,
        detail: Gk
      } = (0, Sk.f)(Uk, Tk), Lk = () => {
        yk((kk => !kk))
      };
      return (0, nk.jsxs)("div", {
        className: "MetaInventoryItem",
        onClick: Lk,
        children: [Ck && (0, nk.jsx)("span", {
          className: "MetaInventoryItemNew",
          children: Tk("metaInventory:new")
        }), (0, nk.jsxs)("div", {
          className: "MetaInventoryItemArt",
          children: [(0, nk.jsx)(Sk.d, {
            item: Uk
          }), Rk.items.length > 1 && (0, nk.jsxs)("span", {
            className: "MetaInventoryItemCount SmallTextBold",
            children: ["\xd7", Rk.items.length]
          })]
        }), (0, nk.jsxs)("div", {
          ...(0, Ak.hb)(),
          "data-pad-focusable": !0,
          "aria-expanded": ck,
          className: "MetaInventoryItemText",
          onClick: kk => {
            kk.stopPropagation(), Lk()
          },
          children: [(0, nk.jsx)("div", {
            className: "MetaInventoryItemTitle",
            children: Ek
          }), (0, nk.jsx)("div", {
            className: "MetaInventoryItemDetail",
            children: Gk
          }), ck && (0, nk.jsx)("div", {
            className: "MetaInventoryItemDetail",
            children: pk(Uk, Tk, Date.now())
          })]
        }), (0, nk.jsx)("div", {
          className: "MetaInventoryItemActionSlot",
          onClick: kk => {
            kk.stopPropagation()
          },
          children: (0, nk.jsx)(Fk, {
            item: Uk,
            busy: jk,
            onAct: Qk
          })
        })]
      })
    }

    function tk(kk) {
      let {
        boost: Rk
      } = kk;
      const {
        t: jk
      } = (0, wk.D)();
      return (0, nk.jsx)("span", {
        className: "MetaInventorySectionNote",
        children: jk("metaInventory:running", {
          multiplier: Rk.multiplier,
          minutes: Math.max(1, Math.ceil(Rk.endsInMs / 6e4))
        })
      })
    }

    function Xk(kk) {
      let {
        title: Rk,
        stacks: jk,
        busy: rk,
        newIds: Yk,
        onAct: Qk,
        note: wk
      } = kk;
      return 0 === jk.length ? null : (0, nk.jsxs)("section", {
        className: "MetaInventorySection",
        children: [(0, nk.jsxs)("h2", {
          className: "MetaInventorySectionTitle SmallTextBold",
          children: [Rk, wk]
        }), (0, nk.jsx)("div", {
          className: "MetaInventoryGrid",
          children: jk.map((kk => (0, nk.jsx)(Zk, {
            stack: kk,
            busy: rk,
            newIds: Yk,
            onAct: Qk
          }, kk.key)))
        })]
      })
    }

    function xk() {
      const {
        t: kk
      } = (0, wk.D)(), Rk = (0, Uk.useNavigatePreserveSearch)(), {
        userContext: jk,
        isUserContextUpdating: Dk
      } = (0, Gk.d)(), bk = (0, qk.A)(jk), Ik = (0, qk.m)(), [dk, lk] = (0, rk.useState)(!1), Sk = (0, Ek.d)(), ak = (0, qk.x)();
      (0, rk.useEffect)((() => {
        ak && Rk((0, Yk.m)({
          name: jk.getPlayerName()
        }), {
          replace: !0
        })
      }), [ak, Rk, jk]);
      const [pk, Fk] = (0, rk.useState)(null);
      (0, rk.useEffect)((() => {
        Fk(null)
      }), [jk]), (0, rk.useEffect)((() => {
        if (null === bk || null !== pk) return;
        const kk = bk.items.filter((kk => kk.isNew));
        Fk(kk.length < bk.items.length ? new Set(kk.map((kk => kk.id))) : Hk), (0, qk.l)(jk, !0)
      }), [bk, pk, jk]);
      const Zk = async kk => {
        if ("giftVoucher" !== kk.kind) {
          if (lk(!0), "xpBoost" === kk.kind) {
            const Rk = await (0, qk.v)(jk, kk.id);
            Tk.e.showMessage("used" === Rk ? {
              translationKey: "metaInventory:boostOn",
              params: {
                minutes: String(kk.minutes)
              }
            } : {
              translationKey: `metaInventory:useError_${Rk}`
            })
          } else {
            const Rk = await (0, qk.e)(jk, kk.id);
            Tk.e.showMessage("claimed" === Rk ? {
              translationKey: `metaInventory:goldClaimed_${kk.currency}`,
              params: {
                amount: String(kk.amount)
              }
            } : {
              translationKey: `metaInventory:claimError_${Rk}`
            })
          }
          lk(!1)
        } else ! function(kk) {
          Bk.NotificationProvider.showCustomPopup({
            body: Rk => (0, nk.jsx)(Kk, {
              item: kk,
              close: Rk
            })
          })
        }(kk)
      }, xk = kk => {
        Zk(kk)
      }, Jk = null === bk ? [] : (0, zk.b)(bk.items), Nk = function() {
        for (var kk = arguments.length, Rk = new Array(kk), jk = 0; jk < kk; jk++) Rk[jk] = arguments[jk];
        return Jk.filter((kk => Rk.includes(kk.items[0].kind)))
      }, vk = null === bk && (!Ik || Dk), fk = null !== pk && void 0 !== pk ? pk : Hk;
      return (0, nk.jsxs)("div", {
        className: "MetaInventoryPage",
        children: [(0, nk.jsx)("div", {
          className: "MetaInventoryPageBackground",
          children: (0, nk.jsx)("div", {
            className: "MetaInventoryPageBackgroundTexture",
            style: {
              backgroundImage: `url(${Qk})`
            }
          })
        }), (0, nk.jsx)("div", {
          className: "MetaInventoryPageHeader",
          children: (0, nk.jsx)(Ck.b, {
            onClick: Sk,
            children: kk("general:back")
          })
        }), (0, nk.jsxs)("div", {
          className: "MetaInventoryPageBody",
          children: [(0, nk.jsxs)("h1", {
            className: "MetaInventoryPageTitle FullyFancyText",
            children: [(0, nk.jsx)(Lk.c, {}), kk("metaInventory:title")]
          }), vk && (0, nk.jsx)("div", {
            className: "MetaInventoryPageMessage",
            children: (0, nk.jsx)(yk.c, {})
          }), null === bk && !vk && (0, nk.jsxs)("div", {
            className: "MetaInventoryPageMessage",
            children: [(0, nk.jsx)(ck.e, {
              name: "face-dizzy"
            }), (0, nk.jsx)("div", {
              className: "MetaInventoryPageMessageText",
              children: kk("metaInventory:loadFailed")
            }), (0, nk.jsx)(Ak.d, {
              onClick: () => {
                (0, qk.s)(jk)
              },
              children: kk("general:tryAgain")
            })]
          }), null !== bk && 0 === Jk.length && (0, nk.jsxs)("div", {
            className: "MetaInventoryPageMessage",
            children: [(0, nk.jsx)(Lk.c, {
              className: "MetaInventoryPageEmptyIcon"
            }), (0, nk.jsx)("div", {
              className: "MetaInventoryPageMessageText",
              children: kk("metaInventory:empty")
            }), (0, nk.jsx)("div", {
              className: "MetaInventoryPageMessageNote",
              children: kk("metaInventory:emptyDetail")
            })]
          }), null !== bk && (0, nk.jsxs)("div", {
            className: "MetaInventorySections",
            children: [(0, nk.jsx)(Xk, {
              title: kk("metaInventory:boosts"),
              stacks: Nk("xpBoost"),
              busy: dk,
              newIds: fk,
              onAct: xk,
              note: null !== bk.runningBoost && (0, nk.jsx)(tk, {
                boost: bk.runningBoost
              })
            }), (0, nk.jsx)(Xk, {
              title: kk("metaInventory:toGift"),
              stacks: Nk("giftVoucher"),
              busy: dk,
              newIds: fk,
              onAct: xk
            }), (0, nk.jsx)(Xk, {
              title: kk("metaInventory:gold"),
              stacks: Nk("gameGold"),
              busy: dk,
              newIds: fk,
              onAct: xk
            })]
          })]
        })]
      })
    }
  },
  9923: (kk, Rk, jk) => {
    function rk(kk) {
      switch (kk.kind) {
        case "giftVoucher":
          return `voucher:${kk.pack}`;
        case "xpBoost":
          return `boost:${kk.multiplier}:${kk.minutes}`;
        case "gameGold":
          return `gold:${kk.currency}:${kk.amount}`
      }
    }

    function Yk(kk) {
      const Rk = new Map;
      for (const Yk of kk) {
        var jk;
        const kk = rk(Yk);
        Rk.set(kk, [...null !== (jk = Rk.get(kk)) && void 0 !== jk ? jk : [], Yk])
      }
      return [...Rk.entries()].map((kk => {
        let [Rk, jk] = kk;
        return {
          key: Rk,
          items: [...jk].sort(((kk, Rk) => {
            var jk, rk;
            return (null !== (jk = kk.expiresAt) && void 0 !== jk ? jk : 1 / 0) - (null !== (rk = Rk.expiresAt) && void 0 !== rk ? rk : 1 / 0) || kk.createdAt - Rk.createdAt
          }))
        }
      }))
    }
    jk.d(Rk, {
      b: () => Yk
    })
  },
  9916: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => Tk
    });
    var rk = jk(76),
      Yk = jk(2044),
      Qk = jk(2604),
      wk = jk(1386);

    function Tk() {
      const kk = (0, Yk.v)();
      (0, rk.useEffect)((() => {
        Qk.gameBridge.send("leaveGame", {
          reloadPath: null
        }), wk.g.close({
          gameState: "landingPage"
        })
      }), [kk.key])
    }
  },
  9907: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => ck
    });
    var rk = jk(787),
      Yk = jk(2034),
      Qk = jk(7022),
      wk = jk(9916),
      Tk = jk(1454);

    function ck() {
      let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
      const Rk = (0, Yk.useNavigatePreserveSearch)(),
        {
          userContext: jk
        } = (0, Tk.d)();
      (0, wk.e)();
      const ck = () => {
        const Qk = (0, Yk.getPreviousLocation)();
        null !== kk ? Rk(Qk === kk ? -1 : kk) : null === Qk || Qk.startsWith("/play") ? Rk((0, rk.m)({
          name: jk.getPlayerName()
        })) : Rk(-1)
      };
      return (0, Qk.e)(ck), ck
    }
  },
  9898: () => {},
  9901: kk => {
    kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAQ0lEQVR4nGOws7P7D8Kmpqb/NTU1wTQymwGbAhANwwzIOmAYxQRkCXNzczBGtgrFBGQFKFZgsxtuAi67YY5HMQGbAgCIxWSBYHJzHAAAAABJRU5ErkJggg=="
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);