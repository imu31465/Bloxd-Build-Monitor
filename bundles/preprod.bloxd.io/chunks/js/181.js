export const id = 181;
export const ids = [181];
export const modules = {
  10787: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => ik,
      i: () => Gk
    });
    var Xk = Ck(5607),
      Sk = Ck(4274),
      Tk = Ck(5803),
      wk = Ck(1402);

    function ik(kk) {
      let {
        item: ek
      } = kk;
      if ("giftVoucher" === ek.kind) {
        const kk = (0, Xk.d)(ek.pack);
        return null === kk ? null : (0, wk.jsx)("img", {
          className: "MetaInventoryItemArtPicture",
          src: kk,
          alt: "",
          draggable: !1
        })
      }
      const Ck = function(kk) {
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
      }(ek);
      return null === Ck ? null : (0, wk.jsx)(Tk.b, {
        reward: Ck
      })
    }

    function Gk(kk, ek) {
      switch (kk.kind) {
        case "giftVoucher":
          return {
            title: (0, Sk.j)(kk.pack), detail: ek("metaInventory:voucherDetail")
          };
        case "xpBoost":
          return {
            title: ek("metaInventory:xpBoostTitle", {
              multiplier: kk.multiplier
            }), detail: ek("metaInventory:xpBoostDetail", {
              minutes: kk.minutes
            })
          };
        case "gameGold":
          return {
            title: ek(`metaInventory:goldTitle_${kk.currency}`, {
              amount: kk.amount
            }), detail: ek(`metaInventory:goldArrives_${kk.currency}`)
          }
      }
    }
  },
  10782: (kk, ek, Ck) => {
    Ck.r(ek), Ck.d(ek, {
      default: () => sk
    });
    Ck(10784);
    var Xk = Ck(1363),
      Sk = Ck.n(Xk),
      Tk = Ck(7963),
      wk = Ck(62),
      ik = Ck(753),
      Gk = Ck(7969),
      Vk = Ck(1510),
      Yk = Ck(2278),
      dk = Ck(1917),
      uk = Ck(2019),
      Kk = Ck(2079),
      Qk = Ck(2007),
      Jk = Ck(8035),
      Pk = Ck(1414),
      xk = Ck(7350),
      ck = Ck(1573),
      Ak = Ck(2261),
      yk = Ck(1874),
      Uk = Ck(4274),
      Rk = Ck(6028),
      lk = Ck(1618),
      pk = Ck(2391),
      nk = Ck(5908),
      fk = Ck(5912),
      Zk = Ck(10787),
      ak = Ck(5155),
      qk = Ck(1402);

    function bk(kk) {
      let {
        item: ek,
        close: Ck
      } = kk;
      const {
        t: Xk
      } = (0, Vk.D)(), {
        userContext: Sk
      } = (0, Pk.b)(), {
        friends: Tk
      } = (0, Ak.m)(), ik = (0, wk.useMemo)((() => (0, Ak.h)(Tk).slice(0, 5)), [Tk]), [Gk, uk] = (0, wk.useState)(""), [Kk, Jk] = (0, wk.useState)(null), [xk, yk] = (0, wk.useState)(null), bk = (0, wk.useRef)(null), rk = (0, fk.f)(), {
        suggestions: Mk,
        loaded: jk
      } = (0, fk.g)({
        selfName: Sk.getPlayerName(),
        max: rk ? void 0 : 0
      }), [Lk, zk] = (0, wk.useState)(null), {
        showPicker: hk,
        showChooseFriendLink: Dk,
        typeNameInstead: Ek,
        chooseFriendInstead: sk
      } = (0, fk.d)({
        pickerOn: rk,
        suggestions: Mk,
        loaded: jk,
        typedName: !1,
        friendChosen: !1,
        inputRef: bk
      }), Ik = async kk => {
        const Tk = kk.trim();
        if ("" === Tk || null !== Kk) return;
        Jk(Tk), yk(null);
        const wk = await (0, ak.e)(Sk, ek.id, Tk);
        if (Jk(null), "gifted" === wk) return Yk.i.showMessage({
          translationKey: "metaInventory:gifted",
          params: {
            name: Tk
          }
        }), void Ck();
        yk(Xk(`metaInventory:giftError_${wk}`))
      };
      return (0, qk.jsxs)("div", {
        className: "PromptGenericPopup MetaInventoryGiftPopup",
        children: [(0, qk.jsx)(lk.c, {
          children: Xk("metaInventory:giftTitle", {
            name: (0, Uk.j)(ek.pack)
          })
        }), (0, qk.jsxs)("div", {
          className: "MetaInventoryGiftPopupItem",
          children: [(0, qk.jsx)("div", {
            className: "MetaInventoryItemArt",
            children: (0, qk.jsx)(Zk.e, {
              item: ek
            })
          }), (0, qk.jsx)("div", {
            className: "MetaInventoryItemDetail",
            children: Xk("metaInventory:giftFree")
          })]
        }), hk && (0, qk.jsxs)("div", {
          className: "MetaInventoryGiftPopupName MetaInventoryGiftPopupNamePicker",
          children: [(0, qk.jsx)(nk.f, {
            className: "MetaInventoryGiftPopupPicker",
            suggestions: Mk,
            loaded: jk,
            chosenName: Lk,
            onChoose: kk => {
              zk(kk.name), yk(null)
            },
            onTypeNameInstead: () => {
              uk(""), yk(null), Ek()
            },
            disabled: null !== Kk
          }), (0, qk.jsx)(Qk.d, {
            disabled: null !== Kk || null === Lk,
            loading: null !== Kk && Kk === Lk,
            onClick: () => {
              null !== Lk && Ik(Lk)
            },
            children: Xk("metaInventory:gift")
          })]
        }), !rk && ik.length > 0 && (0, qk.jsx)("div", {
          className: "PlayerRows MetaInventoryGiftPopupFriends",
          children: ik.map((kk => kk.isError ? null : (0, qk.jsx)(Rk.g, {
            playerSocialPreview: kk,
            isFriend: !0,
            hideFriendBadge: !0,
            opensProfileCard: !1,
            children: (0, qk.jsx)(Qk.d, {
              disabled: null !== Kk,
              loading: Kk === kk.name,
              onClick: () => {
                Ik(kk.name)
              },
              children: Xk("metaInventory:gift")
            })
          }, kk.name)))
        }), !hk && (0, qk.jsxs)("div", {
          className: "MetaInventoryGiftPopupName",
          children: [(0, qk.jsx)(pk.c, {
            className: "MetaInventoryGiftPopupInput",
            domRef: bk,
            placeholderText: Xk("metaInventory:giftSearch"),
            maxLength: ck.g,
            ariaLabel: Xk("metaInventory:giftSearch"),
            stopPropagation: !0,
            onValueChange: kk => {
              uk(kk)
            },
            onEnter: () => {
              Ik(Gk)
            }
          }), (0, qk.jsx)(Qk.d, {
            disabled: null !== Kk || "" === Gk.trim(),
            loading: null !== Kk && Kk === Gk.trim(),
            onClick: () => {
              Ik(Gk)
            },
            children: Xk("metaInventory:gift")
          })]
        }), Dk && (0, qk.jsx)(nk.e, {
          disabled: null !== Kk,
          onClick: () => {
            uk(""), yk(null), sk()
          }
        }), null !== xk && (0, qk.jsxs)("div", {
          className: "MetaInventoryGiftPopupError SmallTextBold",
          children: [(0, qk.jsx)(dk.c, {
            name: "triangle-exclamation"
          }), " ", xk]
        })]
      })
    }
    var rk = Ck(5780);

    function Mk(kk, ek, Ck) {
      if (null === kk.expiresAt) return ek("metaInventory:noExpiry");
      if (kk.expiresAt <= Ck) return ek("metaInventory:expired");
      const Xk = (0, rk.e)(Math.ceil((kk.expiresAt - Ck) / 6e4));
      return "blockPass" === kk.source ? ek("metaInventory:expiresWithSeason", {
        time: Xk
      }) : ek("metaInventory:expiresIn", {
        time: Xk
      })
    }
    var jk = Ck(10795);

    function Lk(kk) {
      let {
        item: ek,
        busy: Ck,
        onAct: Xk
      } = kk;
      const {
        t: Sk
      } = (0, Vk.D)(), Tk = () => {
        Xk(ek)
      };
      switch (ek.kind) {
        case "xpBoost":
          return (0, qk.jsx)(Qk.i, {
            className: "MetaInventoryItemAction",
            disabled: Ck,
            onClick: Tk,
            children: Sk("metaInventory:use")
          });
        case "giftVoucher":
        case "gameGold":
          return (0, qk.jsx)(Qk.d, {
            className: "MetaInventoryItemAction",
            disabled: Ck,
            onClick: Tk,
            children: Sk("giftVoucher" === ek.kind ? "metaInventory:gift" : "metaInventory:claim")
          })
      }
    }
    const zk = new Set;

    function hk(kk) {
      let {
        stack: ek,
        busy: Ck,
        newIds: Xk,
        onAct: Sk
      } = kk;
      const {
        t: Tk
      } = (0, Vk.D)(), [ik, Gk] = (0, wk.useState)(!1), [Yk] = ek.items, dk = ek.items.some((kk => Xk.has(kk.id))), {
        title: uk,
        detail: Kk
      } = (0, Zk.i)(Yk, Tk), Jk = () => {
        Gk((kk => !kk))
      };
      return (0, qk.jsxs)("div", {
        className: "MetaInventoryItem",
        "data-click-sound": "on",
        onClick: Jk,
        children: [dk && (0, qk.jsx)("span", {
          className: "MetaInventoryItemNew",
          children: Tk("metaInventory:new")
        }), (0, qk.jsxs)("div", {
          className: "MetaInventoryItemArt",
          children: [(0, qk.jsx)(Zk.e, {
            item: Yk
          }), ek.items.length > 1 && (0, qk.jsxs)("span", {
            className: "MetaInventoryItemCount SmallTextBold",
            children: ["\xd7", ek.items.length]
          })]
        }), (0, qk.jsxs)("div", {
          ...(0, Qk.gb)(),
          "data-pad-focusable": !0,
          "aria-expanded": ik,
          className: "MetaInventoryItemText",
          onClick: kk => {
            kk.stopPropagation(), Jk()
          },
          children: [(0, qk.jsx)("div", {
            className: "MetaInventoryItemTitle",
            children: uk
          }), (0, qk.jsx)("div", {
            className: "MetaInventoryItemDetail",
            children: Kk
          }), ik && (0, qk.jsx)("div", {
            className: "MetaInventoryItemDetail",
            children: Mk(Yk, Tk, Date.now())
          })]
        }), (0, qk.jsx)("div", {
          className: "MetaInventoryItemActionSlot",
          "data-click-sound": "off",
          onClick: kk => {
            kk.stopPropagation()
          },
          children: (0, qk.jsx)(Lk, {
            item: Yk,
            busy: Ck,
            onAct: Sk
          })
        })]
      })
    }

    function Dk(kk) {
      let {
        boost: ek
      } = kk;
      const {
        t: Ck
      } = (0, Vk.D)();
      return (0, qk.jsx)("span", {
        className: "MetaInventorySectionNote",
        children: Ck("metaInventory:running", {
          multiplier: ek.multiplier,
          minutes: Math.max(1, Math.ceil(ek.endsInMs / 6e4))
        })
      })
    }

    function Ek(kk) {
      let {
        title: ek,
        stacks: Ck,
        busy: Xk,
        newIds: Sk,
        onAct: Tk,
        note: wk
      } = kk;
      return 0 === Ck.length ? null : (0, qk.jsxs)("section", {
        className: "MetaInventorySection",
        children: [(0, qk.jsxs)("h2", {
          className: "MetaInventorySectionTitle SmallTextBold",
          children: [ek, wk]
        }), (0, qk.jsx)("div", {
          className: "MetaInventoryGrid",
          children: Ck.map((kk => (0, qk.jsx)(hk, {
            stack: kk,
            busy: Xk,
            newIds: Sk,
            onAct: Tk
          }, kk.key)))
        })]
      })
    }

    function sk() {
      const {
        t: kk
      } = (0, Vk.D)(), ek = (0, Kk.useNavigatePreserveSearch)(), {
        userContext: Ck,
        isUserContextUpdating: Xk
      } = (0, Pk.b)(), ck = (0, ak.E)(Ck), Ak = (0, ak.l)(), [Uk, Rk] = (0, wk.useState)(!1), lk = (0, Jk.e)(), pk = (0, ak.A)();
      (0, wk.useEffect)((() => {
        pk && ek((0, ik.h)({
          name: Ck.getPlayerName()
        }), {
          replace: !0
        })
      }), [pk, ek, Ck]);
      const [nk, fk] = (0, wk.useState)(null);
      (0, wk.useEffect)((() => {
        fk(null)
      }), [Ck]), (0, wk.useEffect)((() => {
        if (null === ck || null !== nk) return;
        const kk = ck.items.filter((kk => kk.isNew));
        fk(kk.length < ck.items.length ? new Set(kk.map((kk => kk.id))) : zk), (0, ak.h)(Ck, !0)
      }), [ck, nk, Ck]);
      const Zk = async kk => {
        if ("giftVoucher" !== kk.kind) {
          if (Rk(!0), "xpBoost" === kk.kind) {
            const ek = await (0, ak.w)(Ck, kk.id);
            Yk.i.showMessage("used" === ek ? {
              translationKey: "metaInventory:boostOn",
              params: {
                minutes: String(kk.minutes)
              }
            } : {
              translationKey: `metaInventory:useError_${ek}`
            })
          } else {
            const ek = await (0, ak.c)(Ck, kk.id);
            Yk.i.showMessage("claimed" === ek ? {
              translationKey: `metaInventory:goldClaimed_${kk.currency}`,
              params: {
                amount: String(kk.amount)
              }
            } : {
              translationKey: `metaInventory:claimError_${ek}`
            })
          }
          Rk(!1)
        } else ! function(kk) {
          yk.NotificationProvider.showCustomPopup({
            body: ek => (0, qk.jsx)(bk, {
              item: kk,
              close: ek
            })
          })
        }(kk)
      }, rk = kk => {
        Zk(kk)
      }, Mk = null === ck ? [] : (0, jk.c)(ck.items), Lk = function() {
        for (var kk = arguments.length, ek = new Array(kk), Ck = 0; Ck < kk; Ck++) ek[Ck] = arguments[Ck];
        return Mk.filter((kk => ek.includes(kk.items[0].kind)))
      }, hk = null === ck && (!Ak || Xk), sk = null !== nk && void 0 !== nk ? nk : zk;
      return (0, qk.jsxs)("div", {
        className: Sk()("MetaInventoryPage", (0, Tk.o)()),
        children: [(0, qk.jsx)("div", {
          className: "MetaInventoryPageBackground",
          children: (0, qk.jsx)("div", {
            className: "MetaInventoryPageBackgroundTexture",
            style: {
              backgroundImage: `url(${Gk})`
            }
          })
        }), (0, qk.jsx)("div", {
          className: "MetaInventoryPageHeader",
          children: (0, qk.jsx)(Qk.b, {
            onClick: lk,
            children: kk("general:back")
          })
        }), (0, qk.jsxs)("div", {
          className: "MetaInventoryPageBody",
          children: [(0, qk.jsxs)("h1", {
            className: "MetaInventoryPageTitle FullyFancyText",
            children: [(0, qk.jsx)(xk.b, {}), kk("metaInventory:title")]
          }), hk && (0, qk.jsx)("div", {
            className: "MetaInventoryPageMessage",
            children: (0, qk.jsx)(uk.b, {})
          }), null === ck && !hk && (0, qk.jsxs)("div", {
            className: "MetaInventoryPageMessage",
            children: [(0, qk.jsx)(dk.c, {
              name: "face-dizzy"
            }), (0, qk.jsx)("div", {
              className: "MetaInventoryPageMessageText",
              children: kk("metaInventory:loadFailed")
            }), (0, qk.jsx)(Qk.d, {
              onClick: () => {
                (0, ak.s)(Ck)
              },
              children: kk("general:tryAgain")
            })]
          }), null !== ck && 0 === Mk.length && (0, qk.jsxs)("div", {
            className: "MetaInventoryPageMessage",
            children: [(0, qk.jsx)(xk.b, {
              className: "MetaInventoryPageEmptyIcon"
            }), (0, qk.jsx)("div", {
              className: "MetaInventoryPageMessageText",
              children: kk("metaInventory:empty")
            }), (0, qk.jsx)("div", {
              className: "MetaInventoryPageMessageNote",
              children: kk("metaInventory:emptyDetail")
            })]
          }), null !== ck && (0, qk.jsxs)("div", {
            className: "MetaInventorySections",
            children: [(0, qk.jsx)(Ek, {
              title: kk("metaInventory:boosts"),
              stacks: Lk("xpBoost"),
              busy: Uk,
              newIds: sk,
              onAct: rk,
              note: null !== ck.runningBoost && (0, qk.jsx)(Dk, {
                boost: ck.runningBoost
              })
            }), (0, qk.jsx)(Ek, {
              title: kk("metaInventory:toGift"),
              stacks: Lk("giftVoucher"),
              busy: Uk,
              newIds: sk,
              onAct: rk
            }), (0, qk.jsx)(Ek, {
              title: kk("metaInventory:gold"),
              stacks: Lk("gameGold"),
              busy: Uk,
              newIds: sk,
              onAct: rk
            })]
          })]
        })]
      })
    }
  },
  10795: (kk, ek, Ck) => {
    function Xk(kk) {
      switch (kk.kind) {
        case "giftVoucher":
          return `voucher:${kk.pack}`;
        case "xpBoost":
          return `boost:${kk.multiplier}:${kk.minutes}`;
        case "gameGold":
          return `gold:${kk.currency}:${kk.amount}`
      }
    }

    function Sk(kk) {
      const ek = new Map;
      for (const Sk of kk) {
        var Ck;
        const kk = Xk(Sk);
        ek.set(kk, [...null !== (Ck = ek.get(kk)) && void 0 !== Ck ? Ck : [], Sk])
      }
      return [...ek.entries()].map((kk => {
        let [ek, Ck] = kk;
        return {
          key: ek,
          items: [...Ck].sort(((kk, ek) => {
            var Ck, Xk;
            return (null !== (Ck = kk.expiresAt) && void 0 !== Ck ? Ck : 1 / 0) - (null !== (Xk = ek.expiresAt) && void 0 !== Xk ? Xk : 1 / 0) || kk.createdAt - ek.createdAt
          }))
        }
      }))
    }
    Ck.d(ek, {
      c: () => Sk
    })
  },
  10784: () => {}
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);